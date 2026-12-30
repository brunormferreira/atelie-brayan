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
import {
  findStickerDesign,
  PlacedSticker,
  STICKER_BOX,
  STICKER_NUDGE,
  STICKER_ROTATE_STEP,
  stickerSvg,
} from '../data/stickers';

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

export interface StickerMove {
  readonly id: string;
  readonly x: number;
  readonly y: number;
}

export type StickerCommand =
  | { readonly type: 'nudge'; readonly id: string; readonly dx: number; readonly dy: number }
  | { readonly type: 'grow'; readonly id: string }
  | { readonly type: 'shrink'; readonly id: string }
  | { readonly type: 'rotate'; readonly id: string; readonly degrees: number }
  | { readonly type: 'remove'; readonly id: string };

/** Turns `barbatana-cima` into a label a screen reader can read out loud. */
function describeRegion(regionId: string, fill: string | undefined): string {
  const name = regionId.replace(/[-_]+/g, ' ').replace(/^\p{L}/u, (letter) => letter.toUpperCase());

  if (!fill) {
    return `${name}, sem cor`;
  }

  return `${name}, ${COLOR_NAMES.get(fill.toLowerCase()) ?? 'colorido'}`;
}

function stickerTransform(sticker: PlacedSticker): string {
  return `translate(${sticker.x} ${sticker.y}) rotate(${sticker.rotation}) scale(${sticker.scale})`;
}

function describeSticker(sticker: PlacedSticker): string {
  return `Adesivo ${findStickerDesign(sticker.kind)?.name ?? sticker.kind}`;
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
      (pointermove)="onPointerMove($event)"
      (pointerup)="onPointerUp($event)"
      (pointercancel)="onPointerUp($event)"
      (keydown)="onKeyDown($event)"
      (focusin)="onFocusIn($event)"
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
  readonly stickers = input<readonly PlacedSticker[]>([]);
  readonly selectedStickerId = input<string | null>(null);
  readonly interactive = input(true);
  /** When false, region taps only paint if this is true (stickers mode turns it off). */
  readonly paintEnabled = input(true);
  /** Stickers stay visible but only receive pointers/keys while editing them. */
  readonly stickersInteractive = input(true);
  readonly regionTap = output<RegionTap>();
  readonly stickerSelect = output<string>();
  readonly stickerGrab = output<string>();
  readonly stickerDrag = output<StickerMove>();
  readonly stickerDrop = output<void>();
  readonly stickerCommand = output<StickerCommand>();

  private readonly host = viewChild<ElementRef<HTMLDivElement>>('host');
  private readonly tapTimers = new Map<SVGElement, ReturnType<typeof setTimeout>>();
  private readonly stickerNodes = new Map<string, SVGGElement>();
  private drag: {
    readonly pointerId: number;
    readonly stickerId: string;
    /** Keeps the sticker from jumping under the finger when grabbed off-center. */
    readonly offsetX: number;
    readonly offsetY: number;
  } | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      this.tapTimers.forEach((timer) => clearTimeout(timer));
      this.tapTimers.clear();
      this.stickerNodes.clear();
      this.drag = null;
    });

    effect(() => {
      const host = this.host()?.nativeElement;
      const page = this.page();
      const fills = this.fills();
      const stickers = this.stickers();
      const selectedStickerId = this.selectedStickerId();
      const interactive = this.interactive();
      const paintEnabled = this.paintEnabled();
      const stickersInteractive = this.stickersInteractive();

      if (!host) {
        return;
      }

      if (host.dataset['pageId'] !== page.id) {
        // Page art is static, authored markup bundled with the app — never user input.
        // Assigning straight to the DOM bypasses Angular's sanitizer; wrapping the
        // markup in SafeValue would stringify to its warning text instead.
        host.innerHTML = page.svg;
        host.dataset['pageId'] = page.id;
        this.stickerNodes.clear();
      }

      const svg = host.querySelector('svg');
      if (!svg) {
        return;
      }

      addPaperGradient(svg, page);

      const paper = `url(#${paperGradientId(page)})`;
      const regionsInteractive = interactive && paintEnabled;

      host.querySelectorAll<SVGElement>('[data-region]').forEach((element) => {
        const regionId = element.getAttribute('data-region');
        if (!regionId) {
          return;
        }

        const fill = fills[regionId];
        element.setAttribute('fill', fill ?? (regionId === 'fundo' ? paper : WHITE));

        if (!regionsInteractive) {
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

      this.syncStickerLayer(svg, stickers, selectedStickerId, interactive && stickersInteractive);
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
    if (!this.interactive() || event.button > 0 || this.drag) {
      return;
    }

    const host = this.host()?.nativeElement;
    if (!host) {
      return;
    }

    const stickerElement = this.stickerTarget(event.target, host);
    if (stickerElement && this.stickersInteractive()) {
      const stickerId = stickerElement.getAttribute('data-sticker-id');
      if (!stickerId) {
        return;
      }

      event.preventDefault();
      stickerElement.focus({ preventScroll: true });
      this.stickerSelect.emit(stickerId);
      this.stickerGrab.emit(stickerId);

      const pointer = this.artPoint(event.clientX, event.clientY);
      const sticker = this.stickers().find((item) => item.id === stickerId);
      this.drag = {
        pointerId: event.pointerId,
        stickerId,
        offsetX: pointer && sticker ? sticker.x - pointer.x : 0,
        offsetY: pointer && sticker ? sticker.y - pointer.y : 0,
      };
      if (typeof host.setPointerCapture === 'function') {
        try {
          host.setPointerCapture(event.pointerId);
        } catch {
          // Pointer capture is a nice-to-have; dragging still works inside the paper.
        }
      }
      return;
    }

    if (!this.paintEnabled()) {
      return;
    }

    const target = this.regionTarget(event.target);
    if (!target) {
      return;
    }

    this.activate(target, event.clientX, event.clientY);
  }

  protected onPointerMove(event: PointerEvent): void {
    const drag = this.drag;
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }

    const point = this.artPoint(event.clientX, event.clientY);
    if (!point) {
      return;
    }

    event.preventDefault();
    this.stickerDrag.emit({
      id: drag.stickerId,
      x: point.x + drag.offsetX,
      y: point.y + drag.offsetY,
    });
  }

  protected onPointerUp(event: PointerEvent): void {
    const drag = this.drag;
    if (!drag || event.pointerId !== drag.pointerId) {
      return;
    }

    this.drag = null;
    const host = this.host()?.nativeElement;
    if (host && typeof host.releasePointerCapture === 'function') {
      try {
        if (!host.hasPointerCapture || host.hasPointerCapture(event.pointerId)) {
          host.releasePointerCapture(event.pointerId);
        }
      } catch {
        // The capture may already have been released by the browser.
      }
    }
    this.stickerDrop.emit();
  }

  protected onFocusIn(event: FocusEvent): void {
    if (!this.interactive() || !this.stickersInteractive()) {
      return;
    }

    const host = this.host()?.nativeElement;
    const target = event.target;
    if (!host || !(target instanceof Element)) {
      return;
    }

    const stickerElement = this.stickerTarget(target, host);
    const stickerId = stickerElement?.getAttribute('data-sticker-id');
    if (stickerId) {
      this.stickerSelect.emit(stickerId);
    }
  }

  protected onKeyDown(event: KeyboardEvent): void {
    if (!this.interactive()) {
      return;
    }

    const host = this.host()?.nativeElement;
    const target = event.target;
    if (!host || !(target instanceof Element)) {
      return;
    }

    if (this.stickersInteractive()) {
      const stickerId = this.stickerTarget(target, host)?.getAttribute('data-sticker-id');
      if (stickerId) {
        const command = stickerCommandForKey(event, stickerId);
        if (command) {
          event.preventDefault();
          this.stickerCommand.emit(command);
        }
        return;
      }
    }

    if (!this.paintEnabled() || (event.key !== 'Enter' && event.key !== ' ')) {
      return;
    }

    const region = this.regionTarget(target);
    if (!region) {
      return;
    }

    event.preventDefault();
    this.activate(region);
  }

  private syncStickerLayer(
    svg: SVGSVGElement,
    stickers: readonly PlacedSticker[],
    selectedStickerId: string | null,
    editable: boolean,
  ): void {
    let layer = svg.querySelector<SVGGElement>('g[data-sticker-layer]');
    if (!layer) {
      if (stickers.length === 0) {
        this.stickerNodes.clear();
        return;
      }
      layer = document.createElementNS(SVG_NS, 'g');
      layer.setAttribute('data-sticker-layer', '');
      svg.appendChild(layer);
      this.stickerNodes.clear();
    }

    const wanted = new Set(stickers.map((sticker) => sticker.id));
    for (const [id, node] of this.stickerNodes) {
      if (!wanted.has(id)) {
        node.remove();
        this.stickerNodes.delete(id);
      }
    }

    for (const sticker of stickers) {
      let node = this.stickerNodes.get(sticker.id);
      if (!node) {
        node = this.createStickerNode(sticker);
        layer.appendChild(node);
        this.stickerNodes.set(sticker.id, node);
      }

      node.setAttribute('transform', stickerTransform(sticker));
      node.setAttribute('color', sticker.color);
      node.style.color = sticker.color;
      node.setAttribute('pointer-events', editable ? 'auto' : 'none');
      const hit = node.querySelector<SVGCircleElement>('.sticker-hit');
      hit?.setAttribute('pointer-events', editable ? 'all' : 'none');

      node.classList.toggle('is-selected', editable && sticker.id === selectedStickerId);

      if (editable) {
        node.setAttribute('tabindex', '0');
        node.setAttribute('role', 'button');
        node.setAttribute('aria-label', describeSticker(sticker));
      } else {
        node.removeAttribute('tabindex');
        node.removeAttribute('role');
        node.removeAttribute('aria-label');
      }
    }
  }

  private createStickerNode(sticker: PlacedSticker): SVGGElement {
    const group = document.createElementNS(SVG_NS, 'g');
    group.setAttribute('data-sticker-id', sticker.id);
    group.setAttribute('data-sticker-kind', sticker.kind);

    const hit = document.createElementNS(SVG_NS, 'circle');
    hit.setAttribute('class', 'sticker-hit');
    hit.setAttribute('cx', '0');
    hit.setAttribute('cy', '0');
    hit.setAttribute('r', '54');
    hit.setAttribute('fill', WHITE);
    hit.setAttribute('fill-opacity', '0');
    hit.setAttribute('pointer-events', 'all');
    group.appendChild(hit);

    const holder = document.createElement('div');
    holder.innerHTML = stickerSvg(sticker.kind);
    const art = holder.firstElementChild;
    if (art) {
      art.setAttribute('x', '-50');
      art.setAttribute('y', '-50');
      art.setAttribute('width', '100');
      art.setAttribute('height', '100');
      art.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      group.appendChild(art);
    }

    return group;
  }

  private stickerTarget(target: EventTarget | null, host: HTMLElement): SVGElement | null {
    if (!(target instanceof Element) || !host.contains(target)) {
      return null;
    }
    return target.closest<SVGElement>('[data-sticker-id]');
  }

  private regionTarget(target: EventTarget | null): SVGElement | null {
    if (!(target instanceof Element)) {
      return null;
    }
    return target.closest<SVGElement>('[data-region]');
  }

  private artPoint(clientX: number, clientY: number): { x: number; y: number } | null {
    const host = this.host()?.nativeElement;
    const svg = host?.querySelector('svg');
    const rect = (svg ?? host)?.getBoundingClientRect();
    if (!rect || rect.width <= 0 || rect.height <= 0) {
      return null;
    }

    return {
      x: ((clientX - rect.left) / rect.width) * STICKER_BOX,
      y: ((clientY - rect.top) / rect.height) * STICKER_BOX,
    };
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

function stickerCommandForKey(event: KeyboardEvent, id: string): StickerCommand | null {
  switch (event.key) {
    case 'ArrowLeft':
      return { type: 'nudge', id, dx: -STICKER_NUDGE, dy: 0 };
    case 'ArrowRight':
      return { type: 'nudge', id, dx: STICKER_NUDGE, dy: 0 };
    case 'ArrowUp':
      return { type: 'nudge', id, dx: 0, dy: -STICKER_NUDGE };
    case 'ArrowDown':
      return { type: 'nudge', id, dx: 0, dy: STICKER_NUDGE };
    case '+':
    case '=':
      return { type: 'grow', id };
    case '-':
    case '_':
      return { type: 'shrink', id };
    case 'r':
    case 'R':
      return {
        type: 'rotate',
        id,
        degrees: event.shiftKey ? -STICKER_ROTATE_STEP : STICKER_ROTATE_STEP,
      };
    case 'Delete':
    case 'Backspace':
      return { type: 'remove', id };
    default:
      return null;
  }
}
