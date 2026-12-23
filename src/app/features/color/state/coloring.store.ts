import { computed, effect, inject, Injectable, signal } from '@angular/core';
import { PAINT_COLORS } from '../../../core/models/paint-color';
import { StorageService } from '../../../core/storage/storage.service';
import {
  COLORING_CATEGORIES,
  COLORING_PAGES,
  ColoringCategory,
  ColoringCategoryId,
  ColoringPage,
  findColoringPage,
} from '../data/coloring-pages';

type PageFills = Readonly<Record<string, string>>;
type FillsByPage = Readonly<Record<string, PageFills>>;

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

interface Snapshot {
  readonly pageId: string;
  readonly before: PageFills;
  readonly after: PageFills;
}

const FILLS_KEY = 'coloring:fills';
const MAX_HISTORY = 50;

/**
 * State for the coloring book. Each page keeps its own fills, so a child can
 * hop between drawings without losing progress.
 */
@Injectable()
export class ColoringStore {
  private readonly storage = inject(StorageService);

  readonly fills = signal<FillsByPage>(this.loadFills());
  readonly pageId = signal<string | null>(null);
  readonly paletteColor = signal(PAINT_COLORS[0].value);
  readonly paletteColorName = computed(() => {
    const color = PAINT_COLORS.find((item) => item.value === this.paletteColor());
    return color?.name ?? 'Personalizada';
  });
  readonly erasing = signal(false);
  readonly selectedCategory = signal<ColoringCategoryId | null>(null);

  private readonly past = signal<readonly Snapshot[]>([]);
  private readonly future = signal<readonly Snapshot[]>([]);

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

  readonly paintedCount = computed(() => {
    const page = this.page();
    if (!page) {
      return 0;
    }
    const fills = this.currentFills();
    return page.regionIds.filter((regionId) => Boolean(fills[regionId])).length;
  });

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
  }

  fillsFor(pageId: string): PageFills {
    return this.fills()[pageId] ?? {};
  }

  /** Keeps the chosen group while the child navigates between figures. */
  selectCategory(categoryId: ColoringCategoryId): void {
    this.selectedCategory.set(categoryId);
  }

  selectPage(pageId: string): void {
    if (this.pageId() === pageId) {
      return;
    }

    this.pageId.set(findColoringPage(pageId) ? pageId : null);
    this.past.set([]);
    this.future.set([]);
    this.erasing.set(false);
  }

  setColor(color: string): void {
    this.paletteColor.set(color);
    this.erasing.set(false);
  }

  toggleEraser(): void {
    this.erasing.update((erasing) => !erasing);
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

    const before = this.currentFills();
    if (before[regionId] === color) {
      return false;
    }

    this.commit({
      pageId: page.id,
      before,
      after: { ...before, [regionId]: color },
    });
    return true;
  }

  eraseRegion(regionId: string): boolean {
    const page = this.page();
    const before = this.currentFills();
    if (!page?.regionIds.includes(regionId) || !before[regionId]) {
      return false;
    }

    const after = { ...before };
    delete after[regionId];

    this.commit({ pageId: page.id, before, after });
    return true;
  }

  clearPage(): boolean {
    const page = this.page();
    if (!page || this.paintedCount() === 0) {
      return false;
    }

    this.commit({ pageId: page.id, before: this.currentFills(), after: {} });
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
    const after: Record<string, string> = {};
    page.regionIds.forEach((regionId, index) => {
      after[regionId] = shuffled[index % shuffled.length];
    });

    this.commit({ pageId: page.id, before: this.currentFills(), after });
    return true;
  }

  undo(): boolean {
    const past = this.past();
    const page = this.page();
    const snapshot = past.at(-1);
    if (!page || !snapshot) {
      return false;
    }

    this.past.set(past.slice(0, -1));
    this.future.update((future) => [snapshot, ...future].slice(0, MAX_HISTORY));
    this.applySnapshot(snapshot.pageId, snapshot.before);
    return true;
  }

  redo(): boolean {
    const future = this.future();
    const page = this.page();
    if (!page || future.length === 0) {
      return false;
    }

    const snapshot = future[0];
    this.future.set(future.slice(1));
    this.past.update((past) => [...past, snapshot].slice(-MAX_HISTORY));
    this.applySnapshot(snapshot.pageId, snapshot.after);
    return true;
  }

  private commit(snapshot: Snapshot): void {
    this.past.update((past) => [...past, snapshot].slice(-MAX_HISTORY));
    this.future.set([]);
    this.applySnapshot(snapshot.pageId, snapshot.after);
  }

  private applySnapshot(pageId: string, pageFills: PageFills): void {
    this.fills.update((fills) => ({ ...fills, [pageId]: pageFills }));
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
}
