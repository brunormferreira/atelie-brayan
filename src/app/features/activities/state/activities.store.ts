import { computed, inject, Injectable, signal } from '@angular/core';
import { StorageService } from '../../../core/storage/storage.service';
import {
  ACTIVITIES,
  ACTIVITY_IDS,
  ActivityChallenge,
  ActivityId,
  findActivity,
} from '../data/activities';

const PROGRESS_KEY = 'activities:progress';

export type CompletedByActivity = Readonly<Record<ActivityId, readonly string[]>>;

export interface ActivityProgress {
  readonly completed: number;
  readonly total: number;
  readonly allComplete: boolean;
}

@Injectable({ providedIn: 'root' })
export class ActivitiesStore {
  private readonly storage = inject(StorageService);
  private readonly initial = sanitizeProgress(this.storage.read<unknown>(PROGRESS_KEY, null));

  readonly completed = signal<CompletedByActivity>(this.initial);
  readonly totalActivities = ACTIVITIES.length;
  readonly totalCompleted = computed(() =>
    ACTIVITIES.reduce((total, activity) => total + this.progressFor(activity.id).completed, 0),
  );
  readonly completedActivities = computed(
    () => ACTIVITIES.filter((activity) => this.progressFor(activity.id).allComplete).length,
  );

  progressFor(activityId: ActivityId): ActivityProgress {
    const activity = findActivity(activityId);
    if (!activity) {
      return { completed: 0, total: 0, allComplete: false };
    }

    const done = new Set(this.completed()[activityId]);
    const completed = activity.challenges.filter((challenge) => done.has(challenge.id)).length;
    const total = activity.challenges.length;
    return { completed, total, allComplete: total > 0 && completed === total };
  }

  isChallengeDone(activityId: ActivityId, challengeId: string): boolean {
    return this.completed()[activityId].includes(challengeId);
  }

  /** First unfinished challenge of an activity, or the first one when all are done. */
  nextChallenge(activityId: ActivityId): ActivityChallenge | undefined {
    const activity = findActivity(activityId);
    if (!activity) {
      return undefined;
    }
    return (
      activity.challenges.find((challenge) => !this.isChallengeDone(activityId, challenge.id)) ??
      activity.challenges[0]
    );
  }

  /** Saves a finished challenge. Unknown or repeated ids are ignored. */
  complete(activityId: ActivityId, challengeId: string): boolean {
    const activity = findActivity(activityId);
    if (!activity || !activity.challenges.some((challenge) => challenge.id === challengeId)) {
      return false;
    }

    const current = this.completed();
    if (current[activityId].includes(challengeId)) {
      return false;
    }

    const next: CompletedByActivity = {
      ...current,
      [activityId]: [...current[activityId], challengeId],
    };
    this.completed.set(next);
    this.storage.write(PROGRESS_KEY, next);
    return true;
  }

  /** Clears every finished thinking challenge so the child can play again. */
  reset(): boolean {
    const current = this.completed();
    const hasProgress = ACTIVITIES.some((activity) => current[activity.id].length > 0);
    if (!hasProgress) {
      return false;
    }

    this.completed.set(emptyProgress());
    this.storage.remove(PROGRESS_KEY);
    return true;
  }
}

function emptyProgress(): CompletedByActivity {
  const result = {} as Record<ActivityId, string[]>;
  for (const id of ACTIVITY_IDS) {
    result[id] = [];
  }
  return result;
}

function sanitizeProgress(raw: unknown): CompletedByActivity {
  const result = emptyProgress() as Record<ActivityId, string[]>;

  if (typeof raw !== 'object' || raw === null) {
    return result;
  }

  const source = raw as Record<string, unknown>;
  for (const activity of ACTIVITIES) {
    const value = source[activity.id];
    if (!Array.isArray(value)) {
      continue;
    }

    const validIds = new Set(activity.challenges.map((challenge) => challenge.id));
    const seen = new Set<string>();
    for (const item of value) {
      if (typeof item === 'string' && validIds.has(item) && !seen.has(item)) {
        seen.add(item);
        result[activity.id].push(item);
      }
    }
  }

  return result;
}

export function isActivityId(value: string): value is ActivityId {
  return (ACTIVITY_IDS as readonly string[]).includes(value);
}
