import { computed, DestroyRef, effect, inject, Injectable, signal } from '@angular/core';
import { PAINT_COLORS } from '../../../core/models/paint-color';
import { StorageService } from '../../../core/storage/storage.service';
import {
  BRUSH_SIZES,
  BrushSize,
  DrawTool,
  STAMP_SIZES,
  STAMPS,
  StampOption,
  Stroke,
} from '../models/drawing';

const DRAFT_KEY = 'studio:draft';
const MAX_STROKES = 240;
const MAX_HISTORY = 60;
const AUTOSAVE_DELAY = 250;

/**
 * Feature-scoped state for the free drawing studio.
 * Pure state: sounds, confetti and navigation stay in the presentation layer.
 */
@Injectable()
export class StudioStore {
  private readonly storage = inject(StorageService);

  private readonly initialStrokes = this.loadDraft();

  readonly strokes = signal<readonly Stroke[]>(this.initialStrokes);
  readonly tool = signal<DrawTool>('brush');
  readonly color = signal(PAINT_COLORS[0].value);
  readonly size = signal<BrushSize>('medium');
  readonly stamp = signal<StampOption>(STAMPS[0]);
  readonly stampPickerOpen = signal(false);

  private readonly past = signal<readonly (readonly Stroke[])[]>([]);
  private readonly future = signal<readonly (readonly Stroke[])[]>([]);

  readonly canUndo = computed(() => this.past().length > 0);
  readonly canRedo = computed(() => this.future().length > 0);
  readonly hasArtwork = computed(() => this.strokes().length > 0);

  /** Width in normalized units for the current tool and size. */
  readonly strokeWidth = computed(() => {
    const base = BRUSH_SIZES[this.size()];
    if (this.tool() === 'eraser') {
      return Math.min(0.09, base * 2.4);
    }
    if (this.tool() === 'stamp') {
      return STAMP_SIZES[this.size()];
    }
    return base;
  });

  constructor() {
    const destroyRef = inject(DestroyRef);
    let timer: ReturnType<typeof setTimeout> | null = null;

    // The draft survives navigation, reloads and accidental app closes. Writes
    // are debounced so a long scribble doesn't stringify the whole drawing on
    // every stroke; leaving the page flushes whatever is pending.
    effect(() => {
      const strokes = this.strokes();
      if (timer) {
        clearTimeout(timer);
      }
      timer = setTimeout(() => {
        timer = null;
        this.storage.write(DRAFT_KEY, strokes);
      }, AUTOSAVE_DELAY);
    });

    destroyRef.onDestroy(() => {
      if (timer) {
        clearTimeout(timer);
        timer = null;
      }
      this.storage.write(DRAFT_KEY, this.strokes());
    });
  }

  addStroke(stroke: Stroke): void {
    const next = [...this.strokes(), stroke].slice(-MAX_STROKES);
    this.commit(next);
  }

  undo(): boolean {
    const past = this.past();
    if (past.length === 0) {
      return false;
    }

    const previous = past[past.length - 1];
    this.past.set(past.slice(0, -1));
    this.future.update((future) => [this.strokes(), ...future].slice(0, MAX_HISTORY));
    this.strokes.set(previous);
    return true;
  }

  redo(): boolean {
    const future = this.future();
    if (future.length === 0) {
      return false;
    }

    const next = future[0];
    this.future.set(future.slice(1));
    this.past.update((past) => [...past, this.strokes()].slice(-MAX_HISTORY));
    this.strokes.set(next);
    return true;
  }

  clear(): boolean {
    if (!this.hasArtwork()) {
      return false;
    }
    this.commit([]);
    return true;
  }

  setTool(tool: DrawTool): void {
    this.tool.set(tool);
    this.stampPickerOpen.set(tool === 'stamp');
  }

  setColor(color: string): void {
    this.color.set(color);
    // The eraser has no color, so a colour tap means "go back to painting".
    // Stamps keep working with the freshly picked colour.
    if (this.tool() === 'eraser') {
      this.tool.set('brush');
    }
  }

  setSize(size: BrushSize): void {
    this.size.set(size);
  }

  setStamp(stamp: StampOption): void {
    this.stamp.set(stamp);
    this.tool.set('stamp');
    this.stampPickerOpen.set(false);
  }

  toggleStampPicker(): void {
    if (this.tool() !== 'stamp') {
      this.tool.set('stamp');
      this.stampPickerOpen.set(true);
      return;
    }
    this.stampPickerOpen.update((open) => !open);
  }

  private commit(next: readonly Stroke[]): void {
    this.past.update((past) => [...past, this.strokes()].slice(-MAX_HISTORY));
    this.future.set([]);
    this.strokes.set(next);
  }

  private loadDraft(): readonly Stroke[] {
    const draft = this.storage.read<unknown>(DRAFT_KEY, []);
    if (!Array.isArray(draft)) {
      return [];
    }

    return draft.filter((stroke): stroke is Stroke => {
      if (!stroke || typeof stroke !== 'object') {
        return false;
      }
      const candidate = stroke as Partial<Stroke>;
      return (
        typeof candidate.id === 'string' &&
        typeof candidate.color === 'string' &&
        typeof candidate.width === 'number' &&
        Array.isArray(candidate.points) &&
        candidate.points.every(
          (point) =>
            typeof point === 'object' &&
            point !== null &&
            typeof (point as { x?: unknown }).x === 'number' &&
            typeof (point as { y?: unknown }).y === 'number',
        )
      );
    });
  }
}
