import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  inject,
  input,
  output,
  signal,
} from '@angular/core';
import { AudioService } from '../../../core/audio/audio.service';
import { Icon } from '../../../shared/icon/icon';
import { MatchCardContent, MatchChallenge, MatchPair } from '../data/activities';

type MatchMode = 'pairs' | 'count';
type CardSide = 'left' | 'right';
type CardKind = MatchCardContent['kind'];

interface CardView {
  readonly key: string;
  readonly pairId: string;
  readonly side: CardSide;
  readonly kind: CardKind;
  readonly label: string;
  readonly ariaLabel: string;
  readonly emoji: string;
  readonly swatch: string;
  readonly numeral: number;
  readonly repeat: readonly number[];
  readonly showLabel: boolean;
}

interface Selection {
  readonly key: string;
  readonly pairId: string;
}

interface LineView {
  readonly id: string;
  readonly d: string;
  readonly color: string;
}

interface ColumnView {
  readonly side: CardSide;
  readonly cards: readonly CardView[];
}

const MISMATCH_MS = 650;

@Component({
  selector: 'app-match-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './match-board.html',
  styleUrl: './match-board.scss',
})
export class MatchBoard {
  readonly challenge = input.required<MatchChallenge>();
  readonly mode = input<MatchMode>('pairs');
  readonly solved = output<void>();

  private readonly audio = inject(AudioService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly selection = signal<Selection | null>(null);
  protected readonly matched = signal<ReadonlySet<string>>(new Set());
  protected readonly wrongKeys = signal<ReadonlySet<string>>(new Set());
  protected readonly feedback = signal('');

  private wrongTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly leftCards = computed<readonly CardView[]>(() => {
    const pairs = this.challenge().pairs;
    return pairs.map((pair, row) => this.toCard(pair, row, 'left', pair.left));
  });

  protected readonly rightCards = computed<readonly CardView[]>(() => {
    const pairs = this.challenge().pairs;
    return this.challenge()
      .rightOrder.map((pairIndex, row) => {
        const pair = pairs[pairIndex];
        return pair ? this.toCard(pair, row, 'right', pair.right) : null;
      })
      .filter((card): card is CardView => card !== null);
  });

  protected readonly columns = computed<readonly ColumnView[]>(() => [
    { side: 'left', cards: this.leftCards() },
    { side: 'right', cards: this.rightCards() },
  ]);

  protected readonly selectedKey = computed(() => this.selection()?.key ?? null);

  /** Curved lines drawn between the two columns for every matched pair. */
  protected readonly lines = computed<readonly LineView[]>(() => {
    const pairs = this.challenge().pairs;
    const order = this.challenge().rightOrder;
    const matched = this.matched();
    const count = Math.max(1, pairs.length);

    return pairs.flatMap((pair, leftIndex) => {
      if (!matched.has(pair.id)) {
        return [];
      }
      const rightIndex = order.indexOf(leftIndex);
      if (rightIndex < 0) {
        return [];
      }
      const fromY = ((leftIndex + 0.5) / count) * 100;
      const toY = ((rightIndex + 0.5) / count) * 100;
      return [
        {
          id: pair.id,
          color: pair.color,
          d: `M 20 ${fromY} C 42 ${fromY}, 58 ${toY}, 80 ${toY}`,
        },
      ];
    });
  });

  protected readonly defaultFeedback = computed(() =>
    this.mode() === 'count'
      ? 'Conte os grupinhos e ligue cada um ao número certo.'
      : 'Toque em uma figura e depois no par dela.',
  );

  constructor() {
    this.destroyRef.onDestroy(() => this.clearWrongTimer());
  }

  protected isMatched(pairId: string): boolean {
    return this.matched().has(pairId);
  }

  protected select(card: CardView): void {
    if (this.matched().has(card.pairId)) {
      return;
    }

    if (this.wrongTimer || this.wrongKeys().size > 0) {
      this.clearWrongTimer();
      this.wrongKeys.set(new Set());
    }

    const current = this.selection();
    if (!current) {
      this.selection.set({ key: card.key, pairId: card.pairId });
      this.feedback.set(
        this.mode() === 'count'
          ? 'Agora toque no número que combina.'
          : 'Agora toque no que combina.',
      );
      this.audio.play('tap');
      return;
    }

    if (current.key === card.key) {
      this.selection.set(null);
      this.feedback.set('');
      this.audio.play('tap');
      return;
    }

    const pairs = this.challenge().pairs;
    const pair = pairs.find((item) => item.id === card.pairId);
    if (!pair) {
      return;
    }

    if (current.pairId === card.pairId) {
      this.clearWrongTimer();
      this.wrongKeys.set(new Set());
      this.selection.set(null);
      this.matched.update((matched) => new Set(matched).add(pair.id));
      this.feedback.set(this.matchMessage(pair));
      this.audio.play('fill', { step: Math.max(0, this.matched().size - 1) });

      if (this.matched().size === pairs.length) {
        this.feedback.set('Você completou todos os pares!');
        this.solved.emit();
      }
      return;
    }

    // Mistakes are part of trying: nothing is lost, the cards just wiggle and
    // the child can choose again.
    this.selection.set(null);
    this.wrongKeys.set(new Set([current.key, card.key]));
    this.feedback.set(
      this.mode() === 'count'
        ? 'Quase! Esse número não combina. Tente de novo.'
        : 'Quase! Esse não é o par. Tente de novo.',
    );
    this.audio.play('tap');
    this.clearWrongTimer();
    this.wrongTimer = setTimeout(() => {
      this.wrongTimer = null;
      this.wrongKeys.set(new Set());
    }, MISMATCH_MS);
  }

  private matchMessage(pair: MatchPair): string {
    const left = pair.left.label;
    const right = pair.right.label.toLowerCase();
    return this.mode() === 'count' ? `${left} com o ${right}!` : `${left} combina com ${right}!`;
  }

  private toCard(
    pair: MatchPair,
    row: number,
    side: CardSide,
    content: MatchCardContent,
  ): CardView {
    const isCount = this.mode() === 'count';
    const count = content.kind === 'count' ? content.count : 0;
    return {
      key: `${pair.id}:${side}:${row}`,
      pairId: pair.id,
      side,
      kind: content.kind,
      label: content.label,
      ariaLabel: content.kind === 'count' ? `Grupo com ${content.label}` : content.label,
      emoji: content.kind === 'emoji' || content.kind === 'count' ? content.emoji : '',
      swatch: content.kind === 'swatch' ? content.color : '',
      numeral: content.kind === 'numeral' ? content.numeral : 0,
      repeat: Array.from({ length: count }, (_, index) => index),
      showLabel: !isCount,
    };
  }

  private clearWrongTimer(): void {
    if (this.wrongTimer) {
      clearTimeout(this.wrongTimer);
      this.wrongTimer = null;
    }
  }
}
