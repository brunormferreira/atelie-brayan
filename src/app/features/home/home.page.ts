import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_INFO } from '../../core/app-info';
import { AudioService } from '../../core/audio/audio.service';
import { SettingsStore } from '../../core/state/settings.store';
import { Icon } from '../../shared/icon/icon';
import { Mascot } from '../../shared/mascot/mascot';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';
import { COLORING_PAGES } from '../color/data/coloring-pages';
import { GalleryStore } from '../gallery/state/gallery.store';

@Component({
  selector: 'app-home-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterLink, Icon, Mascot, SoundToggle],
  templateUrl: './home.page.html',
  styleUrl: './home.page.scss',
})
export class HomePage {
  protected readonly gallery = inject(GalleryStore);
  protected readonly coloringCount = COLORING_PAGES.length;
  protected readonly version = APP_INFO.version;

  private readonly settings = inject(SettingsStore);
  private readonly audio = inject(AudioService);

  protected playPage(): void {
    this.audio.play('page');
  }

  protected openParents(): void {
    this.audio.play('tap');
    this.settings.openParents();
  }
}
