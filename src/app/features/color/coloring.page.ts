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
import { ColoringArt, RegionTap, StickerCommand, StickerMove } from './components/coloring-art';
import { StickerIcon } from './components/sticker-icon';
import { ColorPalette } from '../../shared/color-palette/color-palette';
import { ColoringStore } from './state/coloring.store';
import {
  findStickerDesign,
  STICKER_DESIGNS,
  STICKER_MAX_SCALE,
  STICKER_MIN_SCALE,
  STICKER_ROTATE_STEP,
  STICKER_SCALE_STEP,
  StickerKind,
} from './data/stickers';

/** Avoids saving the same figure twice on a quick double tap. */
const SAVE_COOLDOWN = 700;
/** Matches the badge / ring / confetti timing in the page styles. */
const CHEER_MS = 2800;

@Component({
  selector: 'app-coloring-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SoundToggle, ColoringArt, ColorPalette, StickerIcon],
  templateUrl: './coloring.page.html',
  styleUrl: './coloring.page.scss',
})
export class ColoringPage {
  readonly pageId = input.required<string>();

  protected readonly store = inject(ColoringStore);
  protected readonly colors = PAINT_COLORS;
  protected readonly stickerDesigns = STICKER_DESIGNS;

  private readonly audio = inject(AudioService);
  private readonly dialog = inject(DialogService);
  private readonly feedback = inject(FeedbackService);
  private readonly gallery = inject(GalleryStore);
  private readonly router = inject(Router);
  private readonly title = inject(Title);

  private readonly art = viewChild(ColoringArt);
  protected readonly saving = signal(false);
  protected readonly celebrating = signal(false);
  protected readonly stickerMode = signal(false);
  protected readonly announcement = signal('');
  protected readonly canGrowSelected = computed(() => {
    const sticker = this.store.selectedSticker();
    return Boolean(sticker && sticker.scale < STICKER_MAX_SCALE - 0.001);
  });
  protected readonly canShrinkSelected = computed(() => {
    const sticker = this.store.selectedSticker();
    return Boolean(sticker && sticker.scale > STICKER_MIN_SCALE + 0.001);
  });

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
      untracked(() => {
        this.stopCheer();
        this.stickerMode.set(false);
        this.store.selectSticker(null);
        this.store.setEraser(false);
        this.announcement.set('');
      });
      this.title.setTitle(`${page.name} · Pinta, Brayan!`);
    });
  }

  protected playPage(): void {
    this.audio.play('page');
  }

  protected onRegion(tap: RegionTap): void {
    if (this.stickerMode()) {
      return;
    }

    this.store.selectSticker(null);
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

  protected openStickers(): void {
    this.audio.play('tap');
    this.stickerMode.set(true);
    this.store.setEraser(false);
  }

  protected openColors(): void {
    this.audio.play('tap');
    this.stickerMode.set(false);
    this.store.selectSticker(null);
    this.announcement.set('');
  }

  protected addSticker(kind: StickerKind): void {
    const design = findStickerDesign(kind);
    if (!design) {
      return;
    }

    const sticker = this.store.addSticker(kind);
    if (!sticker) {
      this.audio.play('tap');
      this.feedback.showToast('Essa figura já tem bastante adesivos!', '✨');
      return;
    }

    this.audio.play('stamp');
    this.announce(`${design.name} colado!`);
  }

  protected onStickerSelect(id: string): void {
    this.store.selectSticker(id);
  }

  protected onStickerGrab(id: string): void {
    this.store.selectSticker(id);
    this.store.beginStickerDrag(id);
  }

  protected onStickerDrag(move: StickerMove): void {
    this.store.dragSticker(move.id, move.x, move.y);
  }

  protected onStickerDrop(): void {
    if (this.store.endStickerDrag()) {
      this.announce('Adesivo movido');
    }
  }

  protected onStickerCommand(command: StickerCommand): void {
    switch (command.type) {
      case 'nudge':
        this.nudgeSticker(command.id, command.dx, command.dy);
        break;
      case 'grow':
        this.resizeSticker(command.id, STICKER_SCALE_STEP);
        break;
      case 'shrink':
        this.resizeSticker(command.id, -STICKER_SCALE_STEP);
        break;
      case 'rotate':
        this.rotateSticker(command.id, command.degrees);
        break;
      case 'remove':
        this.removeSticker(command.id);
        break;
    }
  }

  protected shrinkSelected(): void {
    const sticker = this.store.selectedSticker();
    if (sticker) {
      this.resizeSticker(sticker.id, -STICKER_SCALE_STEP);
    }
  }

  protected growSelected(): void {
    const sticker = this.store.selectedSticker();
    if (sticker) {
      this.resizeSticker(sticker.id, STICKER_SCALE_STEP);
    }
  }

  protected rotateSelected(): void {
    const sticker = this.store.selectedSticker();
    if (sticker) {
      this.rotateSticker(sticker.id, STICKER_ROTATE_STEP);
    }
  }

  protected cycleSelectedColor(): void {
    const sticker = this.store.selectedSticker();
    if (!sticker || !this.store.cycleStickerColor(sticker.id)) {
      return;
    }

    this.audio.play('tap');
    const updated = this.store.selectedSticker();
    const colorName = this.colors.find((color) => color.value === updated?.color)?.name;
    this.announce(`Cor do adesivo: ${colorName ?? 'nova'}`);
  }

  protected removeSelected(): void {
    const sticker = this.store.selectedSticker();
    if (sticker) {
      this.removeSticker(sticker.id);
    }
  }

  protected stickerCountLabel(): string {
    const count = this.store.stickerCount();
    return `${count} ${count === 1 ? 'adesivo' : 'adesivos'} na figura`;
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

  protected redo(): void {
    if (!this.store.redo()) {
      return;
    }
    this.audio.play('redo');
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
    if (!this.store.hasContent()) {
      return;
    }

    const confirmed = await this.dialog.confirm({
      title: 'Recomeçar esta figura?',
      message: 'Todas as cores e adesivos vão sair. Não tem problema: você pode desfazer!',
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
    if (this.saving() || !this.store.hasContent()) {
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

  private nudgeSticker(id: string, dx: number, dy: number): void {
    if (!this.store.nudgeSticker(id, dx, dy)) {
      return;
    }
    this.audio.play('tap');
    this.announce('Adesivo movido');
  }

  private resizeSticker(id: string, delta: number): void {
    if (!this.store.scaleStickerBy(id, delta)) {
      return;
    }
    this.audio.play('tap');
    this.announce(delta > 0 ? 'Adesivo maior' : 'Adesivo menor');
  }

  private rotateSticker(id: string, degrees: number): void {
    if (!this.store.rotateSticker(id, degrees)) {
      return;
    }
    this.audio.play('tap');
    this.announce('Adesivo girado');
  }

  private removeSticker(id: string): void {
    if (!this.store.removeSticker(id)) {
      return;
    }
    this.audio.play('undo');
    this.announce('Adesivo tirado');
  }

  private announce(message: string): void {
    this.announcement.set(message);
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
