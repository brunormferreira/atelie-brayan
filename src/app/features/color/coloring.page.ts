import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
} from '@angular/core';
import { Title } from '@angular/platform-browser';
import { Router, RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { DialogService } from '../../core/dialog/dialog.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { PAINT_COLORS } from '../../core/models/paint-color';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { galleryErrorCopy } from '../gallery/gallery-error';
import { GalleryStore } from '../gallery/state/gallery.store';
import { ColoringArt, RegionTap } from './components/coloring-art';
import { ColorPalette } from '../../shared/color-palette/color-palette';
import { ColoringStore } from './state/coloring.store';

/** Avoids saving the same figure twice on a quick double tap. */
const SAVE_COOLDOWN = 700;
/** Matches the badge / ring / confetti timing in the page styles. */
const CHEER_MS = 2800;

@Component({
  selector: 'app-coloring-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SoundToggle, ColoringArt, ColorPalette],
  templateUrl: './coloring.page.html',
  styleUrl: './coloring.page.scss',
})
export class ColoringPage {
  readonly pageId = input.required<string>();

  protected readonly store = inject(ColoringStore);
  protected readonly colors = PAINT_COLORS;

  private readonly audio = inject(AudioService);
  private readonly dialog = inject(DialogService);
  private readonly feedback = inject(FeedbackService);
  private readonly gallery = inject(GalleryStore);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  private readonly art = viewChild(ColoringArt);
  protected readonly saving = signal(false);
  protected readonly celebrating = signal(false);

  private celebrated = false;
  private saveTimer: ReturnType<typeof setTimeout> | null = null;
  private cheerTimer: ReturnType<typeof setTimeout> | null = null;

  constructor() {
    inject(DestroyRef).onDestroy(() => {
      if (this.saveTimer) {
        clearTimeout(this.saveTimer);
      }
      if (this.cheerTimer) {
        clearTimeout(this.cheerTimer);
      }
    });

    effect(() => {
      const pageId = this.pageId();
      this.store.selectPage(pageId);

      const page = this.store.page();
      if (!page) {
        void this.router.navigate(['/color'], { replaceUrl: true });
        return;
      }

      this.celebrated = untracked(() => this.store.isComplete());
      untracked(() => this.stopCheer());
      this.title.setTitle(`${page.name} · Pinta, Brayan!`);
    });
  }

  protected playPage(): void {
    this.audio.play('page');
  }

  protected onRegion(tap: RegionTap): void {
    const step = this.store.paintedCount();
    const erasing = this.store.erasing();

    if (!this.store.tapRegion(tap.regionId)) {
      return;
    }

    if (erasing) {
      this.audio.play('undo');
      this.celebrated = false;
      this.stopCheer();
      return;
    }

    this.audio.play('fill', { step });
    this.feedback.sparkle(tap.x, tap.y, this.store.paletteColor());
    this.maybeCelebrate();
  }

  protected chooseColor(color: string): void {
    this.audio.play('select');
    this.store.setColor(color);
  }

  protected toggleEraser(): void {
    this.audio.play('tap');
    this.store.toggleEraser();
  }

  protected undo(): void {
    if (!this.store.undo()) {
      return;
    }
    this.audio.play('undo');
    this.celebrated = this.store.isComplete();
    if (!this.celebrated) {
      this.stopCheer();
    }
  }

  protected magic(): void {
    if (!this.store.magic()) {
      return;
    }

    this.audio.play('magic');
    this.audio.play('celebrate', { delay: 0.42 });
    this.celebrated = true;
    this.startCheer();
    this.feedback.celebrate('Mágica! Ficou tudo colorido!', ['🌈', '✨', '⭐', '🎨', '💜']);
  }

  protected async requestClear(): Promise<void> {
    if (this.store.paintedCount() === 0) {
      return;
    }

    const confirmed = await this.dialog.confirm({
      title: 'Recomeçar esta figura?',
      message: 'Todas as cores vão sair. Não tem problema: você pode desfazer!',
      emoji: '🎨',
      confirmLabel: 'Recomeçar',
      cancelLabel: 'Continuar',
      danger: true,
    });

    if (!confirmed) {
      return;
    }

    if (this.store.clearPage()) {
      this.audio.play('clear');
      this.celebrated = false;
      this.stopCheer();
      this.feedback.showToast('Pronto para recomeçar!', '🖍️');
    }
  }

  protected async save(): Promise<void> {
    if (this.saving() || this.store.paintedCount() === 0) {
      return;
    }

    this.saving.set(true);
    const image = await this.art()?.capture();

    if (!image) {
      this.saving.set(false);
      this.audio.play('error');
      const error = galleryErrorCopy('capture');
      this.feedback.showToast(error.message, error.emoji);
      return;
    }

    const result = await this.gallery.save({
      kind: 'coloring',
      image,
      title: this.store.page()?.name ?? 'Minha figura',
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

  private maybeCelebrate(): void {
    if (this.celebrated || !this.store.isComplete()) {
      return;
    }

    this.celebrated = true;
    this.audio.play('celebrate', { delay: 0.12 });
    this.startCheer();
    this.feedback.celebrate('Ficou lindo! Você completou!');
  }

  private startCheer(): void {
    if (this.cheerTimer) {
      clearTimeout(this.cheerTimer);
    }
    this.celebrating.set(true);
    this.cheerTimer = setTimeout(() => {
      this.cheerTimer = null;
      this.celebrating.set(false);
    }, CHEER_MS);
  }

  private stopCheer(): void {
    if (this.cheerTimer) {
      clearTimeout(this.cheerTimer);
      this.cheerTimer = null;
    }
    this.celebrating.set(false);
  }
}
