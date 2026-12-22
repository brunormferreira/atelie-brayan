import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { ColoringArt } from './components/coloring-art';
import { ColoringCategoryId } from './data/coloring-pages';
import { ColoringStore } from './state/coloring.store';

@Component({
  selector: 'app-coloring-picker-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, SoundToggle, ColoringArt],
  templateUrl: './coloring-picker.page.html',
  styleUrl: './coloring-picker.page.scss',
})
export class ColoringPickerPage {
  protected readonly store = inject(ColoringStore);
  private readonly audio = inject(AudioService);

  private readonly chosenCategory = signal<ColoringCategoryId | null>(null);

  /**
   * Opens on the first group that still has a figure to finish, so a child who
   * completed "Clássicos" lands straight on "Veículos".
   */
  protected readonly activeGroup = computed(() => {
    const groups = this.store.catalogGroups();
    const chosen = this.chosenCategory();
    const picked = chosen ? groups.find((group) => group.category.id === chosen) : undefined;
    return picked ?? groups.find((group) => !group.allComplete) ?? groups[0];
  });

  protected selectCategory(categoryId: ColoringCategoryId): void {
    if (this.activeGroup()?.category.id === categoryId) {
      return;
    }

    this.chosenCategory.set(categoryId);
    this.audio.play('select');
  }

  protected playPage(): void {
    this.audio.play('page');
  }
}
