import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AudioService } from '../../core/audio/audio.service';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { ColoringArt } from './components/coloring-art';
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

  protected playPage(): void {
    this.audio.play('page');
  }
}
