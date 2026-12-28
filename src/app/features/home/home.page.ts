import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  DOCUMENT,
  effect,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_INFO } from '../../core/app-info';
import { AudioService } from '../../core/audio/audio.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { PwaService } from '../../core/pwa/pwa.service';
import { SettingsStore } from '../../core/state/settings.store';
import { Icon } from '../../shared/icon/icon';
import { Mascot } from '../../shared/mascot/mascot';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { COLORING_PAGE_COUNT } from '../color/data/coloring-categories';
import { TOTAL_CHALLENGES } from '../activities/data/activities';
import { ActivitiesStore } from '../activities/state/activities.store';
import { GalleryStore } from '../gallery/state/gallery.store';

/** Idle time on the home screen before a ready update applies itself. */
export const AUTO_UPDATE_DELAY_MS = 5000;

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Mascot, SoundToggle],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  protected readonly activities = inject(ActivitiesStore);
  protected readonly gallery = inject(GalleryStore);
  protected readonly pwa = inject(PwaService);
  protected readonly coloringCount = COLORING_PAGE_COUNT;
  protected readonly totalChallenges = TOTAL_CHALLENGES;
  protected readonly version = APP_INFO.version;

  private readonly settings = inject(SettingsStore);
  private readonly audio = inject(AudioService);
  private readonly feedback = inject(FeedbackService);
  private readonly document = inject(DOCUMENT);
  private readonly destroyRef = inject(DestroyRef);
  private readonly visible = signal(this.document.visibilityState !== 'hidden');
  private readonly idleTick = signal(0);

  constructor() {
    const win = this.document.defaultView;

    if (win) {
      win.addEventListener('pointerdown', this.onInteraction, { passive: true });
      win.addEventListener('keydown', this.onInteraction);
    }
    this.document.addEventListener('visibilitychange', this.onVisibilityChange);

    this.destroyRef.onDestroy(() => {
      win?.removeEventListener('pointerdown', this.onInteraction);
      win?.removeEventListener('keydown', this.onInteraction);
      this.document.removeEventListener('visibilitychange', this.onVisibilityChange);
    });

    effect((onCleanup) => {
      // Any touch or key press bumps the tick and restarts the idle countdown.
      this.idleTick();
      if (
        !this.pwa.updateReady() ||
        this.settings.parentsOpen() ||
        !this.visible() ||
        this.pwa.updating()
      ) {
        return;
      }

      const timer = setTimeout(() => {
        void this.autoApplyUpdate();
      }, AUTO_UPDATE_DELAY_MS);
      onCleanup(() => clearTimeout(timer));
    });
  }

  protected playPage(): void {
    this.audio.play('page');
  }

  protected openParents(): void {
    this.audio.play('tap');
    this.settings.openParents();
  }

  protected async applyUpdate(): Promise<void> {
    this.audio.play('tap');
    await this.runUpdate();
  }

  private async autoApplyUpdate(): Promise<void> {
    if (
      !this.pwa.updateReady() ||
      this.settings.parentsOpen() ||
      !this.visible() ||
      this.document.visibilityState === 'hidden'
    ) {
      return;
    }

    await this.runUpdate();
  }

  private async runUpdate(): Promise<void> {
    if (!this.pwa.updateReady() || this.pwa.updating()) {
      return;
    }

    const updated = await this.pwa.applyUpdate();
    if (!updated) {
      this.feedback.showToast('Não deu para atualizar agora', '🙈');
    }
  }

  private readonly onInteraction = (): void => {
    this.idleTick.update((tick) => tick + 1);
  };

  private readonly onVisibilityChange = (): void => {
    this.visible.set(this.document.visibilityState !== 'hidden');
  };
}
