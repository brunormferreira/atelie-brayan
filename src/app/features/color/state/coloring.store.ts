import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { PAINT_COLORS } from '../../../core/models/paint-color';
import { StorageService } from '../../../core/storage/storage.service';
import { createId } from '../../../core/utils/id';
import {
  COLORING_CATEGORIES,
  COLORING_PAGES,
  ColoringCategory,
  ColoringCategoryId,
  ColoringPage,
  findColoringPage,
} from '../data/coloring-pages';
import {
  clampStickerPosition,
  clampStickerScale,
  findStickerDesign,
  nextStickerColor,
  normalizeRotation,
  PlacedSticker,
  sanitizeSticker,
  sanitizeStickerColor,
  STICKER_LIMIT,
  StickerKind,
} from '../data/stickers';

type PageFills = Readonly<Record<string, string>>;
type FillsByPage = Readonly<Record<string, PageFills>>;
type PageStickers = readonly PlacedSticker[];
type StickersByPage = Readonly<Record<string, PageStickers>>;

export interface CatalogItem {
  readonly page: ColoringPage;
  readonly painted: number;
  readonly complete: boolean;
}

export interface CatalogGroup {
  readonly category: ColoringCategory;
  readonly items: readonly CatalogItem[];
  /** Number of pages in the group. */
  readonly total: number;
  /** Number of pages already fully painted. */
  readonly complete: number;
  readonly allComplete: boolean;
}

interface PageState {
  readonly fills: PageFills;
  readonly stickers: PageStickers;
}

interface Snapshot {
  readonly pageId: string;
  readonly before: PageState;
  readonly after: PageState;
}

const FILLS_KEY = 'coloring:fills';
const STICKERS_KEY = 'coloring:stickers';
const MAX_HISTORY = 50;

/** Slightly offset spots so freshly added stickers do not stack perfectly. */
const STICKER_SPOTS: readonly (readonly [number, number])[] = [
  [200, 186],
  [240, 160],
  [158, 172],
  [228, 224],
  [166, 220],
  [258, 198],
  [142, 214],
  [202, 140],
];

/**
 * State for the coloring book. Each page keeps its own fills and stickers, so
 * a child can hop between drawings without losing progress.
 */
@Injectable()
export class ColoringStore {
  private readonly storage = inject(StorageService);

  readonly fills = signal<FillsByPage>(this.loadFills());
  readonly stickers = signal<StickersByPage>(this.loadStickers());
  readonly pageId = signal<string | null>(null);
  readonly paletteColor = signal(PAINT_COLORS[0].value);
  readonly paletteColorName = computed(() => {
    const color = PAINT_COLORS.find((item) => item.value === this.paletteColor());
    return color?.name ?? 'Personalizada';
  });
  readonly erasing = signal(false);
  readonly selectedCategory = signal<ColoringCategoryId | null>(null);
  readonly selectedStickerId = signal<string | null>(null);

  private readonly past = signal<readonly Snapshot[]>([]);
  private readonly future = signal<readonly Snapshot[]>([]);
  private dragOrigin: { readonly pageId: string; readonly before: PageState } | null = null;

  readonly page = computed<ColoringPage | null>(() => {
    const id = this.pageId();
    return id ? (findColoringPage(id) ?? null) : null;
  });

  readonly currentFills = computed<PageFills>(() => {
    const id = this.pageId();
    if (!id) {
      return {};
    }
    return this.fills()[id] ?? {};
  });

  readonly currentStickers = computed<PageStickers>(() => {
    const id = this.pageId();
    if (!id) {
      return [];
    }
    return this.stickers()[id] ?? [];
  });

  readonly stickerCount = computed(() => this.currentStickers().length);

  readonly selectedSticker = computed<PlacedSticker | null>(() => {
    const id = this.selectedStickerId();
    if (!id) {
      return null;
    }
    return this.currentStickers().find((sticker) => sticker.id === id) ?? null;
  });

  readonly paintedCount = computed(() => {
    const page = this.page();
    if (!page) {
      return 0;
    }
    const fills = this.currentFills();
    return page.regionIds.filter((regionId) => Boolean(fills[regionId])).length;
  });

  readonly hasContent = computed(() => this.paintedCount() > 0 || this.stickerCount() > 0);

  readonly progress = computed(() => {
    const page = this.page();
    if (!page?.regionCount) {
      return 0;
    }
    return Math.round((this.paintedCount() / page.regionCount) * 100);
  });

  readonly isComplete = computed(() => {
    const page = this.page();
    if (!page?.regionCount) {
      return false;
    }
    return this.paintedCount() >= page.regionCount;
  });

  readonly canUndo = computed(() => this.past().length > 0);
  readonly canRedo = computed(() => this.future().length > 0);

  readonly catalog = computed<readonly CatalogItem[]>(() =>
    COLORING_PAGES.map((page) => {
      const fills = this.fills()[page.id] ?? {};
      const painted = page.regionIds.filter((regionId) => Boolean(fills[regionId])).length;
      return {
        page,
        painted,
        complete: page.regionCount > 0 && painted >= page.regionCount,
      };
    }),
  );

  /** Catalog split into the picker groups, in display order. */
  readonly catalogGroups = computed<readonly CatalogGroup[]>(() => {
    const catalog = this.catalog();
    return COLORING_CATEGORIES.map((category) => {
      const items = catalog.filter((item) => item.page.category === category.id);
      const complete = items.filter((item) => item.complete).length;
      return {
        category,
        items,
        total: items.length,
        complete,
        allComplete: items.length > 0 && complete === items.length,
      };
    }).filter((group) => group.total > 0);
  });

  constructor() {
    effect(() => {
      this.storage.write(FILLS_KEY, this.fills());
    });
    effect(() => {
      this.storage.write(STICKERS_KEY, this.stickers());
    });
  }

  fillsFor(pageId: string): PageFills {
    return this.fills()[pageId] ?? {};
  }

  stickersFor(pageId: string): PageStickers {
    return this.stickers()[pageId] ?? [];
  }

  /** Keeps the chosen group while the child navigates between figures. */
  selectCategory(categoryId: ColoringCategoryId): void {
    this.selectedCategory.set(categoryId);
  }

  selectPage(pageId: string): void {
    if (this.pageId() === pageId) {
      return;
    }

    this.endStickerDrag();
    this.pageId.set(findColoringPage(pageId) ? pageId : null);
    this.past.set([]);
    this.future.set([]);
    this.erasing.set(false);
    this.selectedStickerId.set(null);
  }

  setColor(color: string): void {
    this.paletteColor.set(color);
    this.erasing.set(false);
  }

  setEraser(enabled: boolean): void {
    this.erasing.set(enabled);
  }

  toggleEraser(): void {
    this.setEraser(!this.erasing());
  }

  /** Applies the active color (or eraser) to one region. */
  tapRegion(regionId: string): boolean {
    if (this.erasing()) {
      return this.eraseRegion(regionId);
    }
    return this.fillRegion(regionId, this.paletteColor());
  }

  fillRegion(regionId: string, color: string): boolean {
    const page = this.page();
    if (!page?.regionIds.includes(regionId)) {
      return false;
    }

    const before = this.currentState(page.id);
    if (before.fills[regionId] === color) {
      return false;
    }

    this.commit(page.id, before, {
      ...before,
      fills: { ...before.fills, [regionId]: color },
    });
    return true;
  }

  eraseRegion(regionId: string): boolean {
    const page = this.page();
    if (!page?.regionIds.includes(regionId)) {
      return false;
    }

    const before = this.currentState(page.id);
    if (!before.fills[regionId]) {
      return false;
    }

    const fills = { ...before.fills };
    delete fills[regionId];
    this.commit(page.id, before, { ...before, fills });
    return true;
  }

  clearPage(): boolean {
    const page = this.page();
    if (!page || !this.hasContent()) {
      return false;
    }

    const before = this.currentState(page.id);
    this.commit(page.id, before, { fills: {}, stickers: [] });
    return true;
  }

  /** Paints every region with a shuffled palette — pure toddler joy. */
  magic(): boolean {
    const page = this.page();
    if (!page) {
      return false;
    }

    const colors = PAINT_COLORS.filter((color) => color.value !== '#ffffff').map(
      (color) => color.value,
    );
    const shuffled = this.shuffle([...colors, ...colors]);
    const fills: Record<string, string> = {};
    page.regionIds.forEach((regionId, index) => {
      fills[regionId] = shuffled[index % shuffled.length];
    });

    const before = this.currentState(page.id);
    this.commit(page.id, before, { ...before, fills });
    return true;
  }

  selectSticker(id: string | null): void {
    if (id === null) {
      this.selectedStickerId.set(null);
      return;
    }
    this.selectedStickerId.set(
      this.currentStickers().some((sticker) => sticker.id === id) ? id : null,
    );
  }

  addSticker(
    kind: StickerKind,
    options: { readonly x?: number; readonly y?: number; readonly color?: string } = {},
  ): PlacedSticker | null {
    const page = this.page();
    const design = findStickerDesign(kind);
    if (!page || !design) {
      return null;
    }

    const before = this.currentState(page.id);
    if (before.stickers.length >= STICKER_LIMIT) {
      return null;
    }

    const spot = STICKER_SPOTS[before.stickers.length % STICKER_SPOTS.length] ?? [200, 186];
    const sticker: PlacedSticker = {
      id: createId('stk'),
      kind,
      x: clampStickerPosition(options.x ?? spot[0]),
      y: clampStickerPosition(options.y ?? spot[1]),
      scale: 1,
      rotation: 0,
      color: sanitizeStickerColor(options.color, design.defaultColor),
    };

    this.commit(page.id, before, {
      ...before,
      stickers: [...before.stickers, sticker],
    });
    this.selectedStickerId.set(sticker.id);
    return sticker;
  }

  /**
   * Starts a drag gesture. Movement is previewed without creating history
   * entries; `endStickerDrag` records a single undo step if anything moved.
   */
  beginStickerDrag(id: string): boolean {
    const page = this.page();
    if (!page || !this.currentStickers().some((sticker) => sticker.id === id)) {
      return false;
    }

    this.selectedStickerId.set(id);
    this.dragOrigin = { pageId: page.id, before: this.currentState(page.id) };
    return true;
  }

  dragSticker(id: string, x: number, y: number): boolean {
    const origin = this.dragOrigin;
    if (!origin || this.pageId() !== origin.pageId) {
      return false;
    }

    const current = this.stickersFor(origin.pageId);
    const index = current.findIndex((sticker) => sticker.id === id);
    if (index < 0) {
      return false;
    }

    const nextX = clampStickerPosition(x);
    const nextY = clampStickerPosition(y);
    const existing = current[index];
    if (!existing || (existing.x === nextX && existing.y === nextY)) {
      return false;
    }

    const next = current.map((sticker, position) =>
      position === index ? { ...sticker, x: nextX, y: nextY } : sticker,
    );
    this.stickers.update((stickers) => ({ ...stickers, [origin.pageId]: next }));
    return true;
  }

  endStickerDrag(): boolean {
    const origin = this.dragOrigin;
    if (!origin) {
      return false;
    }

    this.dragOrigin = null;
    if (this.pageId() !== origin.pageId) {
      return false;
    }

    const after = this.currentState(origin.pageId);
    if (sameState(origin.before, after)) {
      return false;
    }

    this.past.update((past) =>
      [...past, { pageId: origin.pageId, before: origin.before, after }].slice(-MAX_HISTORY),
    );
    this.future.set([]);
    return true;
  }

  moveSticker(id: string, x: number, y: number): boolean {
    return this.updateSticker(id, (sticker) => ({
      ...sticker,
      x: clampStickerPosition(x),
      y: clampStickerPosition(y),
    }));
  }

  nudgeSticker(id: string, dx: number, dy: number): boolean {
    return this.updateSticker(id, (sticker) => ({
      ...sticker,
      x: clampStickerPosition(sticker.x + dx),
      y: clampStickerPosition(sticker.y + dy),
    }));
  }

  scaleStickerBy(id: string, delta: number): boolean {
    return this.updateSticker(id, (sticker) => ({
      ...sticker,
      scale: clampStickerScale(sticker.scale + delta),
    }));
  }

  rotateSticker(id: string, degrees: number): boolean {
    return this.updateSticker(id, (sticker) => ({
      ...sticker,
      rotation: normalizeRotation(sticker.rotation + degrees),
    }));
  }

  recolorSticker(id: string, color: string): boolean {
    return this.updateSticker(id, (sticker) => ({
      ...sticker,
      color: sanitizeStickerColor(color, sticker.color),
    }));
  }

  cycleStickerColor(id: string): boolean {
    return this.updateSticker(id, (sticker) => ({
      ...sticker,
      color: nextStickerColor(sticker.color),
    }));
  }

  removeSticker(id: string): boolean {
    const page = this.page();
    if (!page) {
      return false;
    }

    const before = this.currentState(page.id);
    if (!before.stickers.some((sticker) => sticker.id === id)) {
      return false;
    }

    this.commit(page.id, before, {
      ...before,
      stickers: before.stickers.filter((sticker) => sticker.id !== id),
    });
    return true;
  }

  undo(): boolean {
    const past = this.past();
    const page = this.page();
    const snapshot = past.at(-1);
    if (!page || !snapshot) {
      return false;
    }

    this.dragOrigin = null;
    this.past.set(past.slice(0, -1));
    this.future.update((future) => [snapshot, ...future].slice(0, MAX_HISTORY));
    this.applyState(snapshot.pageId, snapshot.before);
    return true;
  }

  redo(): boolean {
    const future = this.future();
    const page = this.page();
    if (!page || future.length === 0) {
      return false;
    }

    this.dragOrigin = null;
    const snapshot = future[0];
    if (!snapshot) {
      return false;
    }
    this.future.set(future.slice(1));
    this.past.update((past) => [...past, snapshot].slice(-MAX_HISTORY));
    this.applyState(snapshot.pageId, snapshot.after);
    return true;
  }

  private updateSticker(id: string, update: (sticker: PlacedSticker) => PlacedSticker): boolean {
    const page = this.page();
    if (!page) {
      return false;
    }

    const before = this.currentState(page.id);
    const index = before.stickers.findIndex((sticker) => sticker.id === id);
    const existing = index >= 0 ? before.stickers[index] : undefined;
    if (!existing) {
      return false;
    }

    const updated = update(existing);
    if (sameSticker(existing, updated)) {
      return false;
    }

    const stickers = before.stickers.map((sticker, position) =>
      position === index ? updated : sticker,
    );
    this.commit(page.id, before, { ...before, stickers });
    return true;
  }

  private commit(pageId: string, before: PageState, after: PageState): void {
    if (sameState(before, after)) {
      return;
    }
    this.past.update((past) => [...past, { pageId, before, after }].slice(-MAX_HISTORY));
    this.future.set([]);
    this.applyState(pageId, after);
  }

  private applyState(pageId: string, state: PageState): void {
    this.fills.update((fills) => ({ ...fills, [pageId]: state.fills }));
    this.stickers.update((stickers) => ({ ...stickers, [pageId]: state.stickers }));

    const selected = this.selectedStickerId();
    if (selected && !state.stickers.some((sticker) => sticker.id === selected)) {
      this.selectedStickerId.set(null);
    }
  }

  private currentState(pageId: string): PageState {
    return {
      fills: this.fills()[pageId] ?? {},
      stickers: this.stickers()[pageId] ?? [],
    };
  }

  /** Fisher–Yates: `.sort(() => Math.random() - 0.5)` is biased. */
  private shuffle<T>(items: T[]): T[] {
    for (let index = items.length - 1; index > 0; index -= 1) {
      const swapWith = Math.floor(Math.random() * (index + 1));
      [items[index], items[swapWith]] = [items[swapWith], items[index]];
    }
    return items;
  }

  private loadFills(): FillsByPage {
    const stored = this.storage.read<unknown>(FILLS_KEY, {});
    if (!stored || typeof stored !== 'object' || Array.isArray(stored)) {
      return {};
    }

    const result: Record<string, Record<string, string>> = {};
    for (const [pageId, fills] of Object.entries(stored as Record<string, unknown>)) {
      if (!fills || typeof fills !== 'object' || Array.isArray(fills)) {
        continue;
      }
      const clean: Record<string, string> = {};
      for (const [regionId, color] of Object.entries(fills as Record<string, unknown>)) {
        if (typeof color === 'string') {
          clean[regionId] = color;
        }
      }
      result[pageId] = clean;
    }
    return result;
  }

  private loadStickers(): StickersByPage {
    const stored = this.storage.read<unknown>(STICKERS_KEY, {});
    if (!stored || typeof stored !== 'object' || Array.isArray(stored)) {
      return {};
    }

    const result: Record<string, PageStickers> = {};
    for (const [pageId, rawStickers] of Object.entries(stored as Record<string, unknown>)) {
      if (!Array.isArray(rawStickers)) {
        continue;
      }
      const clean: PlacedSticker[] = [];
      const seenIds = new Set<string>();
      for (const raw of rawStickers) {
        if (clean.length >= STICKER_LIMIT) {
          break;
        }
        const sticker = sanitizeSticker(raw);
        if (!sticker || seenIds.has(sticker.id)) {
          continue;
        }
        seenIds.add(sticker.id);
        clean.push(sticker);
      }
      result[pageId] = clean;
    }
    return result;
  }
}

function sameSticker(first: PlacedSticker, second: PlacedSticker): boolean {
  return (
    first.id === second.id &&
    first.kind === second.kind &&
    first.x === second.x &&
    first.y === second.y &&
    first.scale === second.scale &&
    first.rotation === second.rotation &&
    first.color === second.color
  );
}

function sameState(first: PageState, second: PageState): boolean {
  if (first.fills !== second.fills) {
    const firstKeys = Object.keys(first.fills);
    const secondKeys = Object.keys(second.fills);
    if (firstKeys.length !== secondKeys.length) {
      return false;
    }
    if (firstKeys.some((key) => first.fills[key] !== second.fills[key])) {
      return false;
    }
  }

  if (first.stickers.length !== second.stickers.length) {
    return false;
  }
  return first.stickers.every((sticker, index) => {
    const other = second.stickers[index];
    return Boolean(other) && sameSticker(sticker, other);
  });
}
