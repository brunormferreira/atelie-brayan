import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  HostListener,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { DialogService } from '../../core/dialog/dialog.service';
import { FeedbackService } from '../../core/feedback/feedback.service';
import { Artwork } from '../../core/models/artwork';
import { downloadDataUrl } from '../../core/utils/download';
import { focusInside, trapTabKey } from '../../core/utils/focus';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { GalleryStore } from './state/gallery.store';

@Component({
  selector: 'app-gallery-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, RouterLink, Icon, SoundToggle],
  templateUrl: './gallery.page.html',
  styleUrl: './gallery.page.scss',
})
export class GalleryPage {
  protected readonly gallery = inject(GalleryStore);
  protected readonly selected = signal<Artwork | null>(null);

  private readonly audio = inject(AudioService);
  private readonly dialog = inject(DialogService);
  private readonly feedback = inject(FeedbackService);
  private readonly panel = viewChild<ElementRef<HTMLElement>>('lightbox');
  private restoreFocus: HTMLElement | null = null;

  constructor() {
    // Keep the page behind the lightbox from scrolling on touch devices and
    // move focus into the dialog so keyboard users land in the right place.
    effect((onCleanup) => {
      const open = Boolean(this.selected());

      if (!open) {
        return;
      }

      this.restoreFocus ??=
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      queueMicrotask(() => focusInside(this.panel()?.nativeElement ?? null));

      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      onCleanup(() => {
        document.body.style.overflow = previous;

        const target = this.restoreFocus;
        this.restoreFocus = null;
        if (target?.isConnected) {
          target.focus();
        }
      });
    });
  }

  @HostListener('document:keydown.escape')
  protected closeLightbox(): void {
    // A confirmation dialog on top handles Escape itself; don't close both.
    if (this.dialog.request()) {
      return;
    }

    if (this.selected()) {
      this.selected.set(null);
      this.audio.play('tap');
    }
  }

  protected onLightboxKeyDown(event: KeyboardEvent): void {
    trapTabKey(event, this.panel()?.nativeElement ?? null);
  }

  protected playPage(): void {
    this.audio.play('page');
  }

  protected open(artwork: Artwork): void {
    this.audio.play('select');
    this.selected.set(artwork);
  }

  protected download(artwork: Artwork, event?: Event): void {
    event?.stopPropagation();
    const date = new Date(artwork.createdAt).toISOString().slice(0, 10);
    downloadDataUrl(artwork.image, `pinta-brayan-${artwork.kind}-${date}.jpg`);
    this.audio.play('save');
    this.feedback.showToast('Imagem baixada!', '⬇️');
  }

  protected async remove(artwork: Artwork, event?: Event): Promise<void> {
    event?.stopPropagation();

    const confirmed = await this.dialog.confirm({
      title: 'Apagar este desenho?',
      message: `“${artwork.title}” vai sair da galeria para sempre.`,
      emoji: '🗑️',
      confirmLabel: 'Apagar',
      cancelLabel: 'Voltar',
      danger: true,
    });

    if (!confirmed) {
      return;
    }

    if (!(await this.gallery.remove(artwork.id))) {
      this.audio.play('error');
      this.feedback.showToast('Não consegui apagar agora. Tente de novo.', '😕');
      return;
    }

    if (this.selected()?.id === artwork.id) {
      this.selected.set(null);
    }
    this.audio.play('clear');
    this.feedback.showToast('Desenho apagado', '🧽');
  }

  protected kindLabel(artwork: Artwork): string {
    return artwork.kind === 'coloring' ? 'Figura colorida' : 'Quadro livre';
  }
}
