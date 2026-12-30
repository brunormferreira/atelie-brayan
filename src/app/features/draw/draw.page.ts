import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { DialogService } from '../../core/dialog/dialog.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { galleryErrorCopy } from '../gallery/gallery-error';
import { GalleryStore } from '../gallery/state/gallery.store';
import { PaintCanvas } from './components/paint-canvas';
import { PaintDock } from './components/paint-dock';
import { StudioStore } from './state/studio.store';

/** Keep the button locked briefly after saving so a double tap can't save twice. */
const SAVE_COOLDOWN = 700;

@Component({
  selector: 'app-draw-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SoundToggle, PaintCanvas, PaintDock],
  providers: [StudioStore],
  templateUrl: './draw.page.html',
  styleUrl: './draw.page.scss',
})
export class DrawPage {
  protected readonly store = inject(StudioStore);
  private readonly audio = inject(AudioService);
  private readonly dialog = inject(DialogService);
  private readonly feedback = inject(FeedbackService);
  private readonly gallery = inject(GalleryStore);

  private readonly canvas = viewChild(PaintCanvas);

  protected readonly saving = signal(false);
  protected readonly clearing = signal(false);

  private saveTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.saveTimer) {
        clearTimeout(this.saveTimer);
      }
    });
  }

  protected playPage(): void {
    this.audio.play('page');
  }

  protected undo(): void {
    if (this.clearing()) {
      return;
    }
    if (this.store.undo()) {
      this.audio.play('undo');
    }
  }

  protected redo(): void {
    if (this.clearing()) {
      return;
    }
    if (this.store.redo()) {
      this.audio.play('redo');
    }
  }

  protected async requestClear(): Promise<void> {
    if (!this.store.hasArtwork() || this.clearing()) {
      return;
    }

    const confirmed = await this.dialog.confirm({
      title: 'Apagar o quadro?',
      message: 'Tudo o que está desenhado vai sair da tela. Não tem problema: você pode desfazer!',
      emoji: '🧽',
      confirmLabel: 'Apagar',
      cancelLabel: 'Continuar',
      danger: true,
    });

    if (!confirmed || !this.store.hasArtwork()) {
      return;
    }

    await this.runClearSweep();
  }

  /** The dock's magic-clear button sweeps right away — no extra dialog. */
  protected async clearWithMagic(): Promise<void> {
    if (!this.store.hasArtwork() || this.clearing()) {
      return;
    }

    await this.runClearSweep();
  }

  private async runClearSweep(): Promise<void> {
    this.clearing.set(true);
    this.audio.play('clear');

    try {
      await this.canvas()?.sweepClear();
      if (this.store.hasArtwork()) {
        this.store.clear();
      }
    } finally {
      this.clearing.set(false);
    }

    this.feedback.showToast('Quadro limpinho!', '🧽');
  }

  protected async save(): Promise<void> {
    if (this.saving() || this.clearing()) {
      return;
    }

    if (!this.store.hasArtwork()) {
      this.audio.play('error');
      this.feedback.showToast('Pinte algo primeiro!', '🖍️');
      return;
    }

    this.saving.set(true);
    const image = this.canvas()?.capture();
    if (!image) {
      this.saving.set(false);
      this.audio.play('error');
      const error = galleryErrorCopy('capture');
      this.feedback.showToast(error.message, error.emoji);
      return;
    }

    const result = await this.gallery.save({
      kind: 'drawing',
      image,
      title: 'Meu quadro',
    });

    if (result.saved) {
      this.audio.play('save');
      this.feedback.celebrate('Guardado na galeria!');
      if (result.dropped > 0) {
        this.feedback.showToast(
          `Guardado! ${result.dropped} ${
            result.dropped === 1 ? 'obra antiga saiu' : 'obras antigas saíram'
          } para liberar espaço.`,
          '📦',
        );
      }

      // Hold the button briefly so a double tap can't save twice.
      this.saveTimer = setTimeout(() => {
        this.saveTimer = null;
        this.saving.set(false);
      }, SAVE_COOLDOWN);
      return;
    }

    this.saving.set(false);
    this.audio.play('error');
    const error = galleryErrorCopy(result.reason);
    this.feedback.showToast(error.message, error.emoji);
  }
}
