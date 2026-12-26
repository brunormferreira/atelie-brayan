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
import { NumberPuzzle } from '../data/activities';
import type { Point } from '../utils/trace-path';

const FIRST_STEP_DELAY_MS = 300;
const NEXT_STEP_DELAY_MS = 430;
const WRONG_MS = 620;
const LAST_NUMBER = 5;

function formatPoints(points: readonly Point[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(' ');
}

@Component({
  selector: 'app-numbers-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './numbers-board.html',
  styleUrl: './numbers-board.scss',
})
export class NumbersBoard {
  readonly puzzle = input.required<NumberPuzzle>();
  readonly solved = output<void>();

  private readonly audio = inject(AudioService);
  private readonly destroyRef = inject(DestroyRef);

  protected readonly connected = signal<readonly number[]>([]);
  protected readonly wrong = signal<number | null>(null);
  protected readonly autoPlaying = signal(false);
  protected readonly completed = signal(false);

  private wrongTimer: ReturnType<typeof setTimeout> | null = null;
  private autoTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly pointsAttr = computed(() => formatPoints(this.puzzle().points));

  protected readonly connectedPointsAttr = computed(() => {
    const allPoints = this.puzzle().points;
    const points = this.connected()
      .map((number) => allPoints[number - 1])
      .filter((point): point is Point => point !== undefined);

    if (this.completed() && allPoints[0]) {
      points.push(allPoints[0]);
    }
    return formatPoints(points);
  });

  protected readonly nextNumber = computed(() =>
    Math.min(this.connected().length + 1, LAST_NUMBER),
  );

  protected readonly status = computed(() => {
    if (this.completed()) {
      return 'Pronto! Você ligou de 1 a 5.';
    }

    const next = this.nextNumber();
    const wrong = this.wrong();
    if (wrong !== null) {
      return this.connected().length === 0
        ? `Esse é o ${wrong}. Comece pelo 1.`
        : `Esse é o ${wrong}. Agora procure o ${next}.`;
    }

    return this.connected().length === 0
      ? 'Toque no número 1 para começar.'
      : `Agora toque no número ${next}.`;
  });

  constructor() {
    this.destroyRef.onDestroy(() => {
      this.clearWrongTimer();
      this.clearAutoTimer();
    });
  }

  protected isConnected(number: number): boolean {
    return this.connected().includes(number);
  }

  protected isNext(number: number): boolean {
    return (
      !this.completed() &&
      !this.autoPlaying() &&
      number === this.nextNumber() &&
      !this.isConnected(number)
    );
  }

  protected tap(number: number): void {
    if (this.completed() || this.autoPlaying() || this.isConnected(number)) {
      return;
    }

    if (number === this.nextNumber()) {
      this.clearWrongTimer();
      this.wrong.set(null);
      const previous = this.connected();
      this.connected.set([...previous, number]);
      this.audio.play('fill', { step: previous.length });

      if (number === LAST_NUMBER) {
        this.finish();
      }
      return;
    }

    this.wrong.set(number);
    this.audio.play('tap');
    this.clearWrongTimer();
    this.wrongTimer = setTimeout(() => {
      this.wrongTimer = null;
      this.wrong.set(null);
    }, WRONG_MS);
  }

  /** Shows the sequence 1 → 5 step by step and finishes the drawing. */
  protected showPath(): void {
    if (this.completed() || this.autoPlaying()) {
      return;
    }

    this.clearWrongTimer();
    this.wrong.set(null);
    this.clearAutoTimer();
    this.connected.set([]);
    this.autoPlaying.set(true);
    this.audio.play('tap');

    const showStep = (number: number): void => {
      this.autoTimer = setTimeout(
        () => {
          this.autoTimer = null;
          if (this.completed()) {
            return;
          }

          this.connected.update((list) => [...list, number]);
          this.audio.play('fill', { step: number - 1 });

          if (number === LAST_NUMBER) {
            this.finish();
          } else {
            showStep(number + 1);
          }
        },
        number === 1 ? FIRST_STEP_DELAY_MS : NEXT_STEP_DELAY_MS,
      );
    };

    showStep(1);
  }

  private finish(): void {
    if (this.completed()) {
      return;
    }

    this.clearAutoTimer();
    this.clearWrongTimer();
    this.wrong.set(null);
    this.autoPlaying.set(false);
    this.connected.set([1, 2, 3, 4, 5]);
    this.completed.set(true);
    this.solved.emit();
  }

  private clearWrongTimer(): void {
    if (this.wrongTimer) {
      clearTimeout(this.wrongTimer);
      this.wrongTimer = null;
    }
  }

  private clearAutoTimer(): void {
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
  }
}
