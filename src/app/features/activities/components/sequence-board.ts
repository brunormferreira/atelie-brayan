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
import {
  ChoiceChallenge,
  ChoiceOption,
  ChoiceRound,
  OrderChallenge,
  OrderPiece,
  PatternChallenge,
  SequenceChallenge,
  SequenceToken,
} from '../data/activities';

const WRONG_MS = 650;
const DRAG_THRESHOLD_PX = 8;
const ORDER_RANKS = [1, 2, 3] as const;
const ORDER_SLOT_LABELS = ['Menor', 'Médio', 'Maior'] as const;

interface DragView {
  readonly id: string;
  readonly kind: 'token' | 'piece';
  readonly text: string;
  readonly size?: OrderPiece['size'];
  readonly x: number;
  readonly y: number;
}

interface DragState {
  readonly pointerId: number | null;
  readonly kind: 'token' | 'piece';
  readonly token: SequenceToken | null;
  readonly piece: OrderPiece | null;
  readonly startX: number;
  readonly startY: number;
  readonly target: HTMLElement | null;
  active: boolean;
}

interface OrderSlotView {
  readonly rank: 1 | 2 | 3;
  readonly label: string;
  readonly piece: OrderPiece | null;
}

@Component({
  selector: 'app-sequence-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './sequence-board.html',
  styleUrl: './sequence-board.scss',
})
export class SequenceBoard {
  readonly challenge = input.required<SequenceChallenge>();
  readonly solved = output<void>();

  private readonly audio = inject(AudioService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly document = inject(DOCUMENT);

  protected readonly selectedId = signal<string | null>(null);
  protected readonly filledPattern = signal<SequenceToken | null>(null);
  protected readonly placedOrder = signal<ReadonlySet<string>>(new Set());
  protected readonly roundIndex = signal(0);
  protected readonly wrongId = signal<string | null>(null);
  protected readonly wrongSlot = signal<string | null>(null);
  protected readonly patternWrongCount = signal(0);
  protected readonly hoverSlot = signal<string | null>(null);
  protected readonly dragging = signal<DragView | null>(null);
  protected readonly feedback = signal('');
  protected readonly completed = signal(false);

  private dragState: DragState | null = null;
  private suppressClick = false;
  private suppressTimer: ReturnType<typeof setTimeout> | null = null;
  private wrongTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly pattern = computed<PatternChallenge | null>(() => {
    const challenge = this.challenge();
    return challenge.kind === 'pattern' ? challenge : null;
  });

  protected readonly order = computed<OrderChallenge | null>(() => {
    const challenge = this.challenge();
    return challenge.kind === 'order' ? challenge : null;
  });

  protected readonly choice = computed<ChoiceChallenge | null>(() => {
    const challenge = this.challenge();
    return challenge.kind === 'choice' ? challenge : null;
  });

  protected readonly patternSequenceLabel = computed(() => {
    const pattern = this.pattern();
    return pattern ? pattern.sequence.map((token) => token.label.toLowerCase()).join(', ') : '';
  });

  protected readonly patternSlotLabel = computed(() => {
    const filled = this.filledPattern();
    return filled
      ? `Espaço preenchido com ${filled.label.toLowerCase()}`
      : 'Espaço vazio: o que vem depois?';
  });

  protected readonly selectedPiece = computed<OrderPiece | null>(() => {
    const id = this.selectedId();
    return this.order()?.pieces.find((piece) => piece.id === id) ?? null;
  });

  protected readonly remainingPieces = computed<readonly OrderPiece[]>(() => {
    const placed = this.placedOrder();
    return (this.order()?.pieces ?? []).filter((piece) => !placed.has(piece.id));
  });

  protected readonly orderSlots = computed<readonly OrderSlotView[]>(() => {
    const placed = this.placedOrder();
    const pieces = this.order()?.pieces ?? [];
    return ORDER_RANKS.map((rank) => ({
      rank,
      label: ORDER_SLOT_LABELS[rank - 1] ?? '',
      piece: pieces.find((piece) => piece.rank === rank && placed.has(piece.id)) ?? null,
    }));
  });

  protected readonly rounds = computed<readonly ChoiceRound[]>(() => this.choice()?.rounds ?? []);

  protected readonly currentRound = computed<ChoiceRound | null>(() => {
    const rounds = this.rounds();
    if (rounds.length === 0) {
      return null;
    }
    return rounds[Math.min(this.roundIndex(), rounds.length - 1)] ?? null;
  });

  protected readonly roundNumber = computed(() =>
    Math.min(this.roundIndex() + 1, Math.max(1, this.rounds().length)),
  );

  protected readonly roundCount = computed(() => this.rounds().length);

  protected readonly status = computed(() => {
    if (this.feedback()) {
      return this.feedback();
    }
    if (this.completed()) {
      return 'Você conseguiu!';
    }
    if (this.pattern()) {
      return 'Toque na fruta que vem depois.';
    }
    if (this.order()) {
      return 'Escolha uma estrela e coloque no lugar certo, da menor para a maior.';
    }
    return this.currentRound()?.prompt ?? '';
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.clearWrongTimer();
      this.clearSuppressTimer();
    });
  }

  protected tokenText(token: SequenceToken): string {
    return token.kind === 'numeral' ? String(token.value) : token.emoji;
  }

  protected slotId(rank: number): string {
    return String(rank);
  }

  protected onTokenClick(token: SequenceToken): void {
    if (this.consumeSuppressedClick()) {
      return;
    }
    this.attemptPattern(token);
  }

  protected onPieceClick(piece: OrderPiece): void {
    if (this.consumeSuppressedClick()) {
      return;
    }
    if (this.completed() || this.placedOrder().has(piece.id)) {
      return;
    }

    this.clearWrong();
    if (this.selectedId() === piece.id) {
      this.selectedId.set(null);
      this.feedback.set('');
      this.audio.play('tap');
      return;
    }

    this.selectedId.set(piece.id);
    this.feedback.set('');
    this.audio.play('tap');
  }

  protected onOrderSlotClick(rank: 1 | 2 | 3): void {
    if (this.consumeSuppressedClick() || this.completed()) {
      return;
    }
    const piece = this.selectedPiece();
    if (!piece) {
      this.feedback.set('Primeiro toque em uma estrela para escolher.');
      this.audio.play('tap');
      return;
    }
    this.attemptOrder(piece, rank);
  }

  protected onChoiceClick(option: ChoiceOption): void {
    if (this.completed()) {
      return;
    }
    const round = this.currentRound();
    if (!round) {
      return;
    }

    this.clearWrong();
    if (option.id === round.answerId) {
      this.selectedId.set(null);
      this.audio.play('fill', { step: this.roundIndex() });
      if (this.roundIndex() + 1 >= this.rounds().length) {
        this.completed.set(true);
        this.feedback.set('Você conseguiu!');
        this.solved.emit();
      } else {
        this.feedback.set('');
        this.roundIndex.update((index) => index + 1);
      }
      return;
    }

    this.wrongId.set(option.id);
    this.feedback.set('Quase! Olhe com calma e tente de novo.');
    this.audio.play('tap');
    this.scheduleWrongClear();
  }

  protected onPiecePointerDown(event: PointerEvent, token: SequenceToken): void {
    if (this.completed() || this.filledPattern()) {
      return;
    }
    this.beginDrag(event, 'token', token, null);
  }

  protected onOrderPointerDown(event: PointerEvent, piece: OrderPiece): void {
    if (this.completed() || this.placedOrder().has(piece.id)) {
      return;
    }
    this.beginDrag(event, 'piece', null, piece);
  }

  protected onPiecePointerMove(event: PointerEvent): void {
    const state = this.dragState;
    if (!state || !this.samePointer(state, event)) {
      return;
    }

    if (!state.active) {
      const distance = Math.hypot(event.clientX - state.startX, event.clientY - state.startY);
      if (distance < DRAG_THRESHOLD_PX) {
        return;
      }
      const id = state.kind === 'token' ? state.token?.id : state.piece?.id;
      if (!id) {
        return;
      }
      state.active = true;
      if (state.kind === 'piece') {
        this.selectedId.set(id);
      }
      this.feedback.set('');
      this.dragging.set({
        id,
        kind: state.kind,
        text:
          state.kind === 'token' && state.token
            ? this.tokenText(state.token)
            : (state.piece?.emoji ?? ''),
        size: state.piece?.size,
        x: event.clientX,
        y: event.clientY,
      });
      this.audio.play('tap');
    } else {
      this.dragging.update((view) =>
        view ? { ...view, x: event.clientX, y: event.clientY } : view,
      );
    }

    this.hoverSlot.set(this.slotIdAt(event.clientX, event.clientY));
    event.preventDefault();
  }

  protected onPiecePointerUp(event: PointerEvent): void {
    const state = this.dragState;
    if (!state || !this.samePointer(state, event)) {
      return;
    }

    this.dragState = null;
    this.releaseCapture(state);
    this.dragging.set(null);
    this.hoverSlot.set(null);

    if (!state.active) {
      return;
    }

    // The browser fires a click right after the pointer is released; it should
    // not toggle the piece or close a slot the drop just resolved.
    this.suppressClick = true;
    this.clearSuppressTimer();
    this.suppressTimer = setTimeout(() => {
      this.suppressTimer = null;
      this.suppressClick = false;
    }, 350);

    const slotId = this.slotIdAt(event.clientX, event.clientY);
    if (state.kind === 'token' && state.token && slotId === 'pattern') {
      this.attemptPattern(state.token);
      return;
    }
    if (state.kind === 'piece' && state.piece && slotId !== null) {
      const rank = Number(slotId);
      if (rank === 1 || rank === 2 || rank === 3) {
        this.attemptOrder(state.piece, rank);
        return;
      }
    }

    if (state.kind === 'piece') {
      const id = state.piece?.id;
      if (id) {
        this.selectedId.set(id);
      }
      this.feedback.set('Solte a estrela em um dos lugares.');
      return;
    }

    this.selectedId.set(null);
    this.feedback.set('Solte no espaço vazio.');
  }

  protected onPiecePointerCancel(event: PointerEvent): void {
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
    this.hoverSlot.set(null);
  }

  private beginDrag(
    event: PointerEvent,
    kind: 'token' | 'piece',
    token: SequenceToken | null,
    piece: OrderPiece | null,
  ): void {
    if (event.pointerType === 'mouse' && event.button !== 0) {
      return;
    }

    this.suppressClick = false;
    const target = event.currentTarget as HTMLElement | null;
    const pointerId =
      typeof event.pointerId === 'number' && event.pointerId !== 0 ? event.pointerId : null;
    this.dragState = {
      pointerId,
      kind,
      token,
      piece,
      startX: event.clientX,
      startY: event.clientY,
      target,
      active: false,
    };

    if (target && pointerId !== null && typeof target.setPointerCapture === 'function') {
      try {
        target.setPointerCapture(pointerId);
      } catch {
        // Drag still works while the pointer stays over the piece.
      }
    }
  }

  private attemptPattern(token: SequenceToken): void {
    const pattern = this.pattern();
    if (!pattern || this.completed() || this.filledPattern()) {
      return;
    }

    this.clearWrong();
    if (token.id === pattern.answer.id) {
      this.selectedId.set(null);
      this.patternWrongCount.set(0);
      this.filledPattern.set(pattern.answer);
      this.feedback.set('Isso! A sequência ficou completa.');
      this.audio.play('fill', { step: 0 });
      this.completed.set(true);
      this.solved.emit();
      return;
    }

    this.selectedId.set(null);
    const attempts = this.patternWrongCount() + 1;
    this.patternWrongCount.set(attempts);
    this.wrongId.set(token.id);
    this.wrongSlot.set('pattern');
    this.feedback.set(
      attempts >= 2
        ? 'Quase! Olha a dica e tente de novo.'
        : `Quase! Olha: ${pattern.sequence.map((item) => item.label.toLowerCase()).join(', ')}.`,
    );
    this.audio.play('tap');
    this.scheduleWrongClear();
  }

  private attemptOrder(piece: OrderPiece, rank: number): void {
    const order = this.order();
    if (!order || this.completed() || this.placedOrder().has(piece.id)) {
      return;
    }

    this.clearWrong();
    if (piece.rank === rank) {
      this.selectedId.set(null);
      const next = new Set(this.placedOrder()).add(piece.id);
      this.placedOrder.set(next);
      this.audio.play('fill', { step: Math.max(0, next.size - 1) });
      if (next.size === order.pieces.length) {
        this.feedback.set('Pequena, média e grande! Você ordenou tudo.');
        this.completed.set(true);
        this.solved.emit();
      } else {
        this.feedback.set(`${piece.label} no lugar certo!`);
      }
      return;
    }

    this.selectedId.set(null);
    this.wrongId.set(piece.id);
    this.wrongSlot.set(String(rank));
    this.feedback.set('Quase! Esse não é o lugar dessa estrela. Tente de novo.');
    this.audio.play('tap');
    this.scheduleWrongClear();
  }

  private samePointer(state: DragState, event: PointerEvent): boolean {
    return state.pointerId === null || event.pointerId === state.pointerId;
  }

  private slotIdAt(clientX: number, clientY: number): string | null {
    if (typeof this.document.elementFromPoint !== 'function') {
      return null;
    }
    const element = this.document.elementFromPoint(clientX, clientY);
    const slot = element?.closest<HTMLElement>('[data-slot-id]');
    return slot?.dataset['slotId'] ?? null;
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
    this.wrongId.set(null);
    this.wrongSlot.set(null);
  }

  private scheduleWrongClear(): void {
    this.clearWrongTimer();
    this.wrongTimer = setTimeout(() => {
      this.wrongTimer = null;
      this.wrongId.set(null);
      this.wrongSlot.set(null);
    }, WRONG_MS);
  }

  private clearWrongTimer(): void {
    if (this.wrongTimer) {
      clearTimeout(this.wrongTimer);
      this.wrongTimer = null;
    }
  }
}
