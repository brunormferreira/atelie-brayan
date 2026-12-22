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
import { ColoringPage } from '../data/coloring-pages';

const COLOR_NAMES = new Map(PAINT_COLORS.map((color) => [color.value.toLowerCase(), color.name]));

const REGION_POP_MS = 420;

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

      host.querySelectorAll<SVGElement>('[data-region]').forEach((element) => {
        const regionId = element.getAttribute('data-region');
        if (!regionId) {
          return;
        }

        const fill = fills[regionId];
        element.setAttribute('fill', fill ?? WHITE);

        if (!interactive) {
          // Previews live inside a link; they must not become nested targets.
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

    const target = (event.target as Element | null)?.closest<SVGElement>('[data-region]');
    if (!target) {
      return;
    }

    this.activate(target, event.clientX, event.clientY);
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (!this.interactive() || (event.key !== 'Enter' && event.key !== ' ')) {
      return;
    }

    const target = (event.target as Element | null)?.closest<SVGElement>('[data-region]');
    if (!target) {
      return;
    }

    event.preventDefault();
    this.activate(target);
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
