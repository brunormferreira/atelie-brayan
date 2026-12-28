import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  DOCUMENT,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { AudioService } from '../../../core/audio/audio.service';
import { SortBin, SortChallenge, SortItem } from '../data/activities';

const WRONG_MS = 650;
const DRAG_THRESHOLD_PX = 8;

interface DragView {
  readonly id: string;
  readonly emoji: string;
  readonly x: number;
  readonly y: number;
  readonly size?: SortItem['size'];
}

interface DragState {
  readonly pointerId: number | null;
  readonly item: SortItem;
  readonly startX: number;
  readonly startY: number;
  readonly target: HTMLElement | null;
  active: boolean;
}

interface BinView extends SortBin {
  readonly placed: readonly SortItem[];
}

@Component({
  selector: 'app-sort-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sort-board.html',
  styleUrl: './sort-board.scss',
})
export class SortBoard {
  readonly challenge = input.required<SortChallenge>();
  readonly solved = output<void>();

  private readonly audio = inject(AudioService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  protected readonly placed = signal<ReadonlySet<string>>(new Set());
  protected readonly selectedId = signal<string | null>(null);
  protected readonly wrongItemId = signal<string | null>(null);
  protected readonly wrongBinId = signal<string | null>(null);
  protected readonly hoverBinId = signal<string | null>(null);
  protected readonly dragging = signal<DragView | null>(null);
  protected readonly feedback = signal('');

  private dragState: DragState | null = null;
  private suppressClick = false;
  private suppressTimer: ReturnType<typeof setTimeout> | null = null;
  private wrongTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly remainingItems = computed(() => {
    const placed = this.placed();
    return this.challenge().items.filter((item) => !placed.has(item.id));
  });

  protected readonly bins = computed<readonly BinView[]>(() => {
    const placed = this.placed();
    const items = this.challenge().items;
    return this.challenge().bins.map((bin) => ({
      ...bin,
      placed: items.filter((item) => item.binId === bin.id && placed.has(item.id)),
    }));
  });

  protected readonly selectedItem = computed(
    () => this.challenge().items.find((item) => item.id === this.selectedId()) ?? null,
  );

  protected readonly status = computed(() => {
    if (this.feedback()) {
      return this.feedback();
    }
    const selected = this.selectedItem();
    if (selected) {
      return `Onde vai ${selected.label.toLowerCase()}? Toque no pote certo.`;
    }
    return 'Toque em uma coisa e depois no pote certo. Ou arraste até lá.';
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.clearWrongTimer();
      this.clearSuppressTimer();
    });
  }

  protected onItemClick(item: SortItem): void {
    if (this.consumeSuppressedClick()) {
      return;
    }
    if (this.placed().has(item.id)) {
      return;
    }

    this.clearWrong();
    if (this.selectedId() === item.id) {
      this.selectedId.set(null);
      this.feedback.set('');
      this.audio.play('tap');
      return;
    }

    this.selectedId.set(item.id);
    this.feedback.set('');
    this.audio.play('tap');
  }

  protected onBinClick(bin: SortBin): void {
    if (this.consumeSuppressedClick()) {
      return;
    }
    const selected = this.selectedItem();
    if (!selected) {
      this.feedback.set('Primeiro toque em uma coisa para escolher.');
      this.audio.play('tap');
      return;
    }
    this.attemptPlace(selected, bin);
  }

  protected onItemPointerDown(event: PointerEvent, item: SortItem): void {
    if (this.placed().has(item.id)) {
      return;
    }
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    this.suppressClick = false;
    const target = event.currentTarget as HTMLElement | null;
    const pointerId =
      typeof event.pointerId === 'number' && event.pointerId !== 0 ? event.pointerId : null;
    this.dragState = {
      pointerId,
      item,
      startX: event.clientX,
      startY: event.clientY,
      target,
      active: false,
    };

    if (target && pointerId !== null && typeof target.setPointerCapture === 'function') {
      try {
        target.setPointerCapture(pointerId);
      } catch {
        // Drag still works while the pointer stays over the item.
      }
    }
  }

  protected onItemPointerMove(event: PointerEvent): void {
    const state = this.dragState;
    if (!state || !this.samePointer(state, event)) {
      return;
    }

    if (!state.active) {
      const distance = Math.hypot(event.clientX - state.startX, event.clientY - state.startY);
      if (distance < DRAG_THRESHOLD_PX) {
        return;
      }
      state.active = true;
      this.selectedId.set(state.item.id);
      this.feedback.set('');
      this.dragging.set({
        id: state.item.id,
        emoji: state.item.emoji,
        x: event.clientX,
        y: event.clientY,
        size: state.item.size,
      });
      this.audio.play('tap');
    } else {
      this.dragging.update((view) =>
        view ? { ...view, x: event.clientX, y: event.clientY } : view,
      );
    }

    this.hoverBinId.set(this.binIdAt(event.clientX, event.clientY));
    event.preventDefault();
  }

  protected onItemPointerUp(event: PointerEvent): void {
    const state = this.dragState;
    if (!state || !this.samePointer(state, event)) {
      return;
    }

    this.dragState = null;
    this.releaseCapture(state);
    this.dragging.set(null);
    this.hoverBinId.set(null);

    if (!state.active) {
      return;
    }

    // The browser fires a click right after the pointer is released; it should
    // not toggle the selection or hit a pocket that the drop just resolved.
    this.suppressClick = true;
    this.clearSuppressTimer();
    this.suppressTimer = setTimeout(() => {
      this.suppressTimer = null;
      this.suppressClick = false;
    }, 350);

    const binId = this.binIdAt(event.clientX, event.clientY);
    const bin = this.challenge().bins.find((item) => item.id === binId);
    if (bin) {
      this.attemptPlace(state.item, bin);
      return;
    }

    this.selectedId.set(state.item.id);
    this.feedback.set('Solte em cima de um pote para guardar.');
  }

  protected onItemPointerCancel(event: PointerEvent): void {
    const state = this.dragState;
    if (!state) {
      return;
    }
    if (state.pointerId !== null && typeof event.pointerId === 'number') {
      if (event.pointerId !== state.pointerId) {
        return;
      }
    }

    this.dragState = null;
    this.releaseCapture(state);
    this.dragging.set(null);
    this.hoverBinId.set(null);
  }

  private attemptPlace(item: SortItem, bin: SortBin): void {
    if (this.placed().has(item.id)) {
      return;
    }

    if (item.binId === bin.id) {
      this.clearWrong();
      this.selectedId.set(null);
      this.placed.update((placed) => new Set(placed).add(item.id));
      this.feedback.set(`Tudo certo! ${item.label} está no pote ${bin.label}.`);
      this.audio.play('fill', { step: Math.max(0, this.placed().size - 1) });

      if (this.placed().size === this.challenge().items.length) {
        this.feedback.set('Você guardou tudo direitinho!');
        this.solved.emit();
      }
      return;
    }

    // A wrong pocket is part of trying: the item gently wiggles in place and
    // the child can choose another pocket, with no error sound or lost progress.
    this.selectedId.set(null);
    this.wrongItemId.set(item.id);
    this.wrongBinId.set(bin.id);
    this.feedback.set('Quase! Esse não é o pote certo. Tente de novo.');
    this.audio.play('tap');
    this.clearWrongTimer();
    this.wrongTimer = setTimeout(() => {
      this.wrongTimer = null;
      this.wrongItemId.set(null);
      this.wrongBinId.set(null);
    }, WRONG_MS);
  }

  private samePointer(state: DragState, event: PointerEvent): boolean {
    return state.pointerId === null || event.pointerId === state.pointerId;
  }

  private binIdAt(clientX: number, clientY: number): string | null {
    if (typeof this.document.elementFromPoint !== 'function') {
      return null;
    }
    const element = this.document.elementFromPoint(clientX, clientY);
    const bin = element?.closest<HTMLElement>('[data-bin-id]');
    return bin?.dataset['binId'] ?? null;
  }

  private releaseCapture(state: DragState): void {
    if (!state.target || state.pointerId === null) {
      return;
    }
    if (typeof state.target.releasePointerCapture !== 'function') {
      return;
    }
    try {
      state.target.releasePointerCapture(state.pointerId);
    } catch {
      // The browser may have released the capture already.
    }
  }

  private consumeSuppressedClick(): boolean {
    if (!this.suppressClick) {
      return false;
    }
    this.suppressClick = false;
    this.clearSuppressTimer();
    return true;
  }

  private clearSuppressTimer(): void {
    if (this.suppressTimer) {
      clearTimeout(this.suppressTimer);
      this.suppressTimer = null;
    }
  }

  private clearWrong(): void {
    this.clearWrongTimer();
    this.wrongItemId.set(null);
    this.wrongBinId.set(null);
  }

  private clearWrongTimer(): void {
    if (this.wrongTimer) {
      clearTimeout(this.wrongTimer);
      this.wrongTimer = null;
    }
  }
}
