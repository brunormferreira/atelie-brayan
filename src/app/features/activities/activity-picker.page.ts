import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { DialogService } from '../../core/dialog/dialog.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { ACTIVITIES, TOTAL_CHALLENGES } from './data/activities';
import { ActivitiesStore } from './state/activities.store';

@Component({
  selector: 'app-activity-picker-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SoundToggle],
  templateUrl: './activity-picker.page.html',
  styleUrl: './activity-picker.page.scss',
})
export class ActivityPickerPage {
  protected readonly store = inject(ActivitiesStore);
  protected readonly totalChallenges = TOTAL_CHALLENGES;
  protected readonly cards = computed(() =>
    ACTIVITIES.map((activity) => {
      const target = this.store.nextChallenge(activity.id) ?? activity.challenges[0];
      return {
        activity,
        progress: this.store.progressFor(activity.id),
        targetId: target?.id ?? '',
      };
    }),
  );

  protected readonly hasProgress = computed(() => this.store.totalCompleted() > 0);

  private readonly audio = inject(AudioService);
  private readonly dialog = inject(DialogService);
  private readonly feedback = inject(FeedbackService);

  protected playPage(): void {
    this.audio.play('page');
  }

  protected async resetProgress(): Promise<void> {
    if (!this.hasProgress()) {
      return;
    }

    const confirmed = await this.dialog.confirm({
      title: 'Recomeçar as brincadeiras?',
      message:
        'Os desafios de pensar voltam ao começo para você brincar de novo. Seus desenhos e as cores das figuras continuam guardados.',
      emoji: '🔄',
      confirmLabel: 'Recomeçar',
      cancelLabel: 'Continuar',
    });

    if (!confirmed) {
      return;
    }

    if (this.store.reset()) {
      this.audio.play('clear');
      this.feedback.showToast('Pronto para brincar de novo!', '🔄');
    }
  }

  protected percent(completed: number, total: number): number {
    return total > 0 ? (completed / total) * 100 : 0;
  }
}
