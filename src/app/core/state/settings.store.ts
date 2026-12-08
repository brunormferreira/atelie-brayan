import { computed, inject, Injectable, signal } from '@angular/core';
import { StorageService } from '../storage/storage.service';

const SOUND_KEY = 'settings:sound';

/** Device-level preferences shared by every feature. */
@Injectable({ providedIn: 'root' })
export class SettingsStore {
  private readonly storage = inject(StorageService);

  private readonly initialSound = this.storage.read<unknown>(SOUND_KEY, true);

  readonly soundEnabled = signal(typeof this.initialSound === 'boolean' ? this.initialSound : true);
  readonly parentsOpen = signal(false);
  readonly soundLabel = computed(() => (this.soundEnabled() ? 'Som ligado' : 'Som desligado'));

  toggleSound(): boolean {
    const next = !this.soundEnabled();
    this.soundEnabled.set(next);
    this.storage.write(SOUND_KEY, next);
    return next;
  }

  openParents(): void {
    this.parentsOpen.set(true);
  }

  closeParents(): void {
    this.parentsOpen.set(false);
  }
}
