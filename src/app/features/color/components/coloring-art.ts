import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  ElementRef,
  inject,
  input,
  output,
  viewChild,
} from '@angular/core';
import { PAINT_COLORS, WHITE } from '../../../core/models/paint-color';
import { svgToDataUrl } from '../../../core/utils/svg';
import { BACKGROUND_REGION_ID, ColoringPage } from '../data/coloring-pages';

const COLOR_NAMES = new Map(PAINT_COLORS.map((color) => [color.value.toLowerCase(), color.name]));

const REGION_POP_MS = 420;
const SVG_NS = 'http://www.w3.org/2000/svg';

/** Mixes a hex color towards white. `white` is how much white wins (0 to 1). */
function mixWithWhite(hex: string, white: number): string {
  const clean = hex.replace('#', '');
  const full = clean.length === 3 ? clean.replace(/./g, (char) => char + char) : clean;
  const channels = [0, 2, 4].map((index) => Number.parseInt(full.slice(index, index + 2), 16));

  return `#${channels
    .map((channel) =>
      Math.round(channel * (1 - white) + 255 * white)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
}

function paperGradientId(page: ColoringPage): string {
  return `pinta-papel-${page.id}`;
}

/**
 * Adds a soft gradient made from the figure accent. It gives every sheet its
 * own pastel sky without taking a paintable region away from the child.
 */
function addPaperGradient(svg: SVGSVGElement, page: ColoringPage): void {
  const id = paperGradientId(page);
  if (svg.querySelector(`#${id}`)) {
    return;
  }

  const gradient = document.createElementNS(SVG_NS, 'linearGradient');
  gradient.setAttribute('id', id);
  gradient.setAttribute('x1', '0');
  gradient.setAttribute('y1', '0');
  gradient.setAttribute('x2', '0.35');
  gradient.setAttribute('y2', '1');

  for (const [offset, white] of [
    ['0', 0.68],
    ['1', 0.9],
  ] as const) {
    const stop = document.createElementNS(SVG_NS, 'stop');
    stop.setAttribute('offset', offset);
    stop.setAttribute('stop-color', mixWithWhite(page.accent, white));
    gradient.append(stop);
  }

  const defs = document.createElementNS(SVG_NS, 'defs');
  defs.append(gradient);
  svg.prepend(defs);
}

export interface RegionTap {
  readonly regionId: string;
  /** Viewport coordinates of the tap, used for the sparkle burst. */
  readonly x: number;
  readonly y: number;
}

/** Turns `barbatana-cima` into a label a screen reader can read out loud. */
function describeRegion(regionId: string, fill: string | undefined): string {
  const name = regionId.replace(/[-_]+/g, ' ').replace(/^\p{L}/u, (letter) => letter.toUpperCase());

  if (!fill) {
    return `${name}, sem cor`;
  }

  return `${name}, ${COLOR_NAMES.get(fill.toLowerCase()) ?? 'colorido'}`;
}

/**
 * Renders one of the authored SVG pages and paints region fills directly into
 * the SVG. Keeping the DOM imperative here avoids fragile per-region bindings
 * while still letting the Angular store be the single source of truth.
 */
@Component({
  selector: 'app-coloring-art',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div
      #host
      class="coloring-art"
      [class.coloring-art--static]="!interactive()"
      role="group"
      [attr.aria-label]="'Colorir: ' + page().name"
      (pointerdown)="onPointerDown($event)"
      (keydown)="onKeyDown($event)"
    ></div>
  `,
  styles: `
    :host {
      display: block;
      width: 100%;
      height: 100%;
    }

    .coloring-art {
      width: 100%;
      height: 100%;
      touch-action: manipulation;
    }
  `,
})
export class ColoringArt {
  readonly page = input.required<ColoringPage>();
  readonly fills = input<Readonly<Record<string, string>>>({});
  readonly interactive = input(true);
  readonly regionTap = output<RegionTap>();

  private readonly host = viewChild<ElementRef<HTMLDivElement>>('host');
  private readonly tapTimers = new Map<SVGElement, ReturnType<typeof setTimeout>>();

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.tapTimers.forEach((timer) => clearTimeout(timer));
      this.tapTimers.clear();
    });

    effect(() => {
      const host = this.host()?.nativeElement;
      const page = this.page();
      const fills = this.fills();
      const interactive = this.interactive();

      if (!host) {
        return;
      }

      if (host.dataset['pageId'] !== page.id) {
        // Page art is static, authored markup bundled with the app — never user input.
        // Assigning straight to the DOM bypasses Angular's sanitizer; wrapping the
        // markup in SafeValue would stringify to its warning text instead.
        host.innerHTML = page.svg;
        host.dataset['pageId'] = page.id;
      }

      const svg = host.querySelector('svg');
      if (svg) {
        addPaperGradient(svg, page);
      }

      const paper = `url(#${paperGradientId(page)})`;

      host.querySelectorAll<SVGElement>('[data-region]').forEach((element) => {
        const regionId = element.getAttribute('data-region');
        if (!regionId) {
          return;
        }

        const isBackground = regionId === BACKGROUND_REGION_ID;
        const fill = fills[regionId];
        // The pastel paper is not paintable, so it always keeps the gradient.
        element.setAttribute('fill', isBackground ? paper : (fill ?? WHITE));

        if (isBackground || !interactive) {
          // Previews live inside a link; the background is never a paint target.
          if (isBackground) {
            element.setAttribute('pointer-events', 'none');
          }
          element.removeAttribute('tabindex');
          element.removeAttribute('role');
          element.removeAttribute('aria-label');
          return;
        }

        element.setAttribute('tabindex', '0');
        element.setAttribute('role', 'button');
        element.setAttribute('aria-label', describeRegion(regionId, fill));
      });
    });
  }

  async capture(): Promise<string | null> {
    const svg = this.host()?.nativeElement.querySelector('svg');
    if (!svg) {
      return null;
    }

    try {
      return await svgToDataUrl(svg, { size: 1200, type: 'image/jpeg', quality: 0.9 });
    } catch {
      return null;
    }
  }

  protected onPointerDown(event: PointerEvent): void {
    if (!this.interactive() || event.button > 0) {
      return;
    }

    const target = this.regionTarget(event.target);
    if (!target) {
      return;
    }

    this.activate(target, event.clientX, event.clientY);
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (!this.interactive() || (event.key !== 'Enter' && event.key !== ' ')) {
      return;
    }

    const target = this.regionTarget(event.target);
    if (!target) {
      return;
    }

    event.preventDefault();
    this.activate(target);
  }

  private regionTarget(target: EventTarget | null): SVGElement | null {
    if (!(target instanceof Element)) {
      return null;
    }
    const region = target.closest<SVGElement>('[data-region]');
    if (!region || region.getAttribute('data-region') === BACKGROUND_REGION_ID) {
      return null;
    }
    return region;
  }

  private activate(target: SVGElement, pointerX?: number, pointerY?: number): void {
    const regionId = target.getAttribute('data-region');
    if (!regionId) {
      return;
    }

    const bounds = target.getBoundingClientRect();
    const x = pointerX ?? bounds.left + bounds.width / 2;
    const y = pointerY ?? bounds.top + bounds.height / 2;

    const running = this.tapTimers.get(target);
    if (running) {
      clearTimeout(running);
    }
    this.tapTimers.set(
      target,
      setTimeout(() => {
        target.classList.remove('is-tapped');
        this.tapTimers.delete(target);
      }, REGION_POP_MS),
    );

    // Restart the pop animation on a quick second tap of the same region.
    target.classList.remove('is-tapped');
    void target.getBoundingClientRect();
    target.classList.add('is-tapped');

    this.regionTap.emit({ regionId, x, y });
  }
}
