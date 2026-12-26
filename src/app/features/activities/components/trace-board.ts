import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  ElementRef,
  inject,
  input,
  output,
  signal,
  viewChild,
} from '@angular/core';
import { AudioService } from '../../../core/audio/audio.service';
import { Icon } from '../../../shared/icon/icon';
import { TraceChallenge } from '../data/activities';
import {
  advanceAlongPath,
  buildTrail,
  canStartTrace,
  pointAtLength,
  Point,
  slicePath,
  smoothPathPoints,
  touchToleranceFor,
} from '../utils/trace-path';

const AUTO_TICK_MS = 35;
const AUTO_STEPS = 36;
const COMPLETION_RATIO = 0.96;

function formatPoints(points: readonly Point[]): string {
  return points.map((point) => `${point.x},${point.y}`).join(' ');
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

@Component({
  selector: 'app-trace-board',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  templateUrl: './trace-board.html',
  styleUrl: './trace-board.scss',
})
export class TraceBoard {
  readonly challenge = input.required<TraceChallenge>();
  readonly solved = output<void>();

  private readonly audio = inject(AudioService);
  private readonly destroyRef = inject(DestroyRef);
  private readonly board = viewChild<ElementRef<HTMLElement>>('board');

  protected readonly progress = signal(0);
  protected readonly active = signal(false);
  protected readonly autoPlaying = signal(false);
  protected readonly completed = signal(false);
  protected readonly hint = signal('');

  private activePointerId: number | null = null;
  private autoTimer: ReturnType<typeof setTimeout> | null = null;

  protected readonly trail = computed(() =>
    buildTrail(smoothPathPoints(this.challenge().waypoints)),
  );

  protected readonly pointsAttr = computed(() => formatPoints(this.trail().points));

  protected readonly tracedPointsAttr = computed(() => {
    const trail = this.trail();
    return formatPoints(slicePath(trail.points, trail.lengths, this.progress()));
  });

  protected readonly tip = computed(() => {
    const trail = this.trail();
    return pointAtLength(trail.points, trail.lengths, this.progress());
  });

  protected readonly start = computed<Point>(() => this.trail().points[0] ?? { x: 0, y: 0 });

  protected readonly end = computed<Point>(() => {
    const points = this.trail().points;
    return points[points.length - 1] ?? { x: 100, y: 100 };
  });

  protected readonly status = computed(() => {
    if (this.completed()) {
      return 'Você chegou! Muito bem!';
    }
    if (this.autoPlaying()) {
      return 'Mostrando o caminho com calma…';
    }
    if (this.hint()) {
      return this.hint();
    }
    if (this.progress() > 0.5) {
      return 'Isso! Continue de onde parou.';
    }
    return 'Siga a linha com o dedinho até o fim.';
  });

  constructor() {
    this.destroyRef.onDestroy(() => this.clearAutoTimer());
  }

  protected onPointerDown(event: PointerEvent): void {
    if (this.completed() || this.autoPlaying() || this.active()) {
      return;
    }

    const point = this.toBoardPoint(event);
    if (!point) {
      return;
    }

    const trail = this.trail();
    const tolerance = this.toleranceForBoard();
    if (!canStartTrace(trail.points, trail.lengths, this.progress(), point, tolerance + 2)) {
      this.hint.set(
        this.progress() > 0
          ? 'Encoste na linha, pertinho de onde você parou.'
          : 'Comece na bolinha do amigo e siga a linha.',
      );
      this.audio.play('tap');
      return;
    }

    this.hint.set('');
    this.active.set(true);
    this.activePointerId =
      typeof event.pointerId === 'number' && event.pointerId !== 0 ? event.pointerId : null;

    const board = this.board()?.nativeElement;
    if (board && this.activePointerId !== null && typeof board.setPointerCapture === 'function') {
      try {
        board.setPointerCapture(this.activePointerId);
      } catch {
        // Pointer capture is a nice-to-have; tracing also works without it.
      }
    }

    this.audio.play('tap');
    event.preventDefault();
  }

  protected onPointerMove(event: PointerEvent): void {
    if (!this.active() || this.completed() || this.autoPlaying()) {
      return;
    }

    if (
      this.activePointerId !== null &&
      typeof event.pointerId === 'number' &&
      event.pointerId !== this.activePointerId
    ) {
      return;
    }

    const point = this.toBoardPoint(event);
    if (!point) {
      return;
    }

    const trail = this.trail();
    const tolerance = this.toleranceForBoard();
    const next = advanceAlongPath(trail.points, trail.lengths, this.progress(), point, {
      tolerance,
      lookahead: Math.max(24, tolerance * 2.2),
    });

    if (next > this.progress() + 0.0001) {
      this.hint.set('');
      this.progress.set(next);
      if (next >= trail.total * COMPLETION_RATIO) {
        this.finish();
      }
    }

    event.preventDefault();
  }

  protected onPointerUp(): void {
    if (!this.active()) {
      return;
    }

    this.active.set(false);
    const pointerId = this.activePointerId;
    this.activePointerId = null;
    const board = this.board()?.nativeElement;
    if (pointerId !== null && board && typeof board.releasePointerCapture === 'function') {
      try {
        board.releasePointerCapture(pointerId);
      } catch {
        // The capture may already have been released by the browser.
      }
    }
  }

  /** Friendly alternative for keyboard users or when tracing is tiring. */
  protected showPath(): void {
    if (this.completed() || this.autoPlaying()) {
      return;
    }

    this.clearAutoTimer();
    this.active.set(false);
    this.activePointerId = null;
    this.hint.set('');
    this.progress.set(0);

    if (prefersReducedMotion()) {
      this.finish();
      return;
    }

    this.autoPlaying.set(true);
    const total = this.trail().total;
    const step = Math.max(0.8, total / AUTO_STEPS);

    const tick = (): void => {
      this.autoTimer = setTimeout(() => {
        this.autoTimer = null;
        if (this.completed()) {
          return;
        }

        const next = Math.min(total, this.progress() + step);
        this.progress.set(next);
        if (next >= total - 0.001) {
          this.finish();
        } else {
          tick();
        }
      }, AUTO_TICK_MS);
    };

    tick();
  }

  private finish(): void {
    if (this.completed()) {
      return;
    }

    this.clearAutoTimer();
    this.progress.set(this.trail().total);
    this.active.set(false);
    this.activePointerId = null;
    this.autoPlaying.set(false);
    this.hint.set('');
    this.completed.set(true);
    this.solved.emit();
  }

  private toleranceForBoard(): number {
    const width = this.board()?.nativeElement.getBoundingClientRect().width ?? 0;
    return touchToleranceFor(width);
  }

  private toBoardPoint(event: PointerEvent): Point | null {
    const board = this.board()?.nativeElement;
    if (!board) {
      return null;
    }

    const rect = board.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) {
      return null;
    }

    const x = Math.min(100, Math.max(0, ((event.clientX - rect.left) / rect.width) * 100));
    const y = Math.min(100, Math.max(0, ((event.clientY - rect.top) / rect.height) * 100));
    return { x, y };
  }

  private clearAutoTimer(): void {
    if (this.autoTimer) {
      clearTimeout(this.autoTimer);
      this.autoTimer = null;
    }
  }
}
