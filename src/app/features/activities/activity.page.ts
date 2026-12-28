import {
  ChangeDetectionStrategy,
  Component,
  computed,
  DestroyRef,
  effect,
  inject,
  input,
  signal,
  untracked,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { SpeechService } from '../../core/audio/speech.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { MatchBoard } from './components/match-board';
import { NumbersBoard } from './components/numbers-board';
import { SequenceBoard } from './components/sequence-board';
import { SortBoard } from './components/sort-board';
import { TraceBoard } from './components/trace-board';
import {
  findActivity,
  MatchChallenge,
  NumberPuzzle,
  SequenceChallenge,
  SortChallenge,
  TraceChallenge,
} from './data/activities';
import { ActivitiesStore } from './state/activities.store';

interface StepView {
  readonly id: string;
  readonly number: number;
  readonly title: string;
  readonly active: boolean;
  readonly done: boolean;
}

@Component({
  selector: 'app-activity-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    RouterLink,
    Icon,
    SoundToggle,
    MatchBoard,
    NumbersBoard,
    SequenceBoard,
    SortBoard,
    TraceBoard,
  ],
  templateUrl: './activity.page.html',
  styleUrl: './activity.page.scss',
})
export class ActivityPage {
  readonly activityId = input.required<string>();
  readonly challengeId = input<string>();

  protected readonly store = inject(ActivitiesStore);
  protected readonly activity = computed(() => findActivity(this.activityId()));

  protected readonly challenge = computed(() => {
    const activity = this.activity();
    if (!activity) {
      return null;
    }

    const requested = this.challengeId();
    if (requested) {
      return activity.challenges.find((item) => item.id === requested) ?? null;
    }

    return (
      activity.challenges.find((item) => !this.store.isChallengeDone(activity.id, item.id)) ??
      activity.challenges[0] ??
      null
    );
  });

  protected readonly steps = computed<readonly StepView[]>(() => {
    const activity = this.activity();
    if (!activity) {
      return [];
    }

    const currentId = this.challenge()?.id;
    return activity.challenges.map((item, index) => ({
      id: item.id,
      number: index + 1,
      title: item.title,
      active: item.id === currentId,
      done: this.store.isChallengeDone(activity.id, item.id),
    }));
  });

  protected readonly currentStep = computed(
    () => this.steps().find((step) => step.active)?.number ?? 1,
  );

  protected readonly nextChallenge = computed(() => {
    const activity = this.activity();
    const current = this.challenge();
    if (!activity || !current) {
      return null;
    }

    const index = activity.challenges.findIndex((item) => item.id === current.id);
    return index >= 0 ? (activity.challenges[index + 1] ?? null) : null;
  });

  protected readonly solvedNow = signal(false);
  private readonly attempts = signal<readonly number[]>([0]);

  /** Changes whenever the board should be recreated (new challenge or replay). */
  private readonly runKey = computed(
    () => `${this.challenge()?.id ?? 'none'}:${this.attempts()[0] ?? 0}`,
  );
  protected readonly currentRun = computed<readonly string[]>(() => [this.runKey()]);

  protected readonly matchChallenge = computed<MatchChallenge | null>(() => {
    const activity = this.activity();
    const challenge = this.challenge();
    if (activity?.type !== 'match' || !challenge || !('pairs' in challenge)) {
      return null;
    }
    return challenge;
  });

  protected readonly numberPuzzle = computed<NumberPuzzle | null>(() => {
    const activity = this.activity();
    const challenge = this.challenge();
    if (activity?.type !== 'numbers' || !challenge || !('points' in challenge)) {
      return null;
    }
    return challenge;
  });

  protected readonly traceChallenge = computed<TraceChallenge | null>(() => {
    const activity = this.activity();
    const challenge = this.challenge();
    if (activity?.type !== 'trace' || !challenge || !('waypoints' in challenge)) {
      return null;
    }
    return challenge;
  });

  protected readonly sortChallenge = computed<SortChallenge | null>(() => {
    const activity = this.activity();
    const challenge = this.challenge();
    if (activity?.type !== 'sort' || !challenge || !('bins' in challenge)) {
      return null;
    }
    return challenge;
  });

  protected readonly sequenceChallenge = computed<SequenceChallenge | null>(() => {
    const activity = this.activity();
    const challenge = this.challenge();
    if (activity?.type !== 'sequences' || !challenge || !('icon' in challenge)) {
      return null;
    }
    return challenge;
  });

  protected readonly challengeIcon = computed(() => {
    const activity = this.activity();
    const challenge = this.challenge();
    if (!activity || !challenge) {
      return '';
    }
    const icon = (challenge as { readonly icon?: string }).icon;
    return icon ?? activity.emoji;
  });

  private readonly audio = inject(AudioService);
  private readonly speech = inject(SpeechService);
  protected readonly speechSupported = this.speech.supported;
  private readonly feedback = inject(FeedbackService);
  private readonly router = inject(Router);
  private readonly title = inject(Title);
  private readonly destroyRef = inject(DestroyRef);

  constructor() {
    this.destroyRef.onDestroy(() => this.speech.cancel());

    effect(() => {
      const activity = findActivity(this.activityId());
      const requested = this.challengeId();

      if (!activity) {
        untracked(() => void this.router.navigate(['/atividades'], { replaceUrl: true }));
        return;
      }

      if (!requested) {
        const chosen = untracked(
          () =>
            activity.challenges.find((item) => !this.store.isChallengeDone(activity.id, item.id)) ??
            activity.challenges[0],
        );
        if (chosen) {
          untracked(
            () =>
              void this.router.navigate(['/atividades', activity.id, chosen.id], {
                replaceUrl: true,
              }),
          );
        } else {
          untracked(() => void this.router.navigate(['/atividades'], { replaceUrl: true }));
        }
        return;
      }

      const challenge = activity.challenges.find((item) => item.id === requested);
      if (!challenge) {
        untracked(
          () => void this.router.navigate(['/atividades', activity.id], { replaceUrl: true }),
        );
        return;
      }

      untracked(() => {
        this.solvedNow.set(false);
        this.attempts.set([0]);
        this.speech.cancel();
      });
      this.title.setTitle(`${challenge.title} · Pinta, Brayan!`);
    });
  }

  protected playPage(): void {
    this.audio.play('page');
  }

  protected speakPrompt(): void {
    const challenge = this.challenge();
    if (!challenge) {
      return;
    }
    this.speech.speak(challenge.prompt);
  }

  protected onSolved(): void {
    const activity = this.activity();
    const challenge = this.challenge();
    if (!activity || !challenge) {
      return;
    }

    this.store.complete(activity.id, challenge.id);
    this.solvedNow.set(true);
    this.audio.play('celebrate', { delay: 0.1 });
    this.feedback.celebrate(challenge.success, [activity.emoji, '✨', '⭐', '💛']);
  }

  protected restart(): void {
    this.audio.play('tap');
    this.solvedNow.set(false);
    this.attempts.update(([attempt]) => [attempt + 1]);
  }
}
