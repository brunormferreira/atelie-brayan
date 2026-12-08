import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { AudioService } from '../../core/audio/audio.service';
import { SettingsStore } from '../../core/state/settings.store';
import { Icon } from '../icon/icon';

@Component({
  selector: 'app-sound-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon],
  template: `
    <button
      type="button"
      class="sound-btn"
      [class.sound-btn--on]="settings.soundEnabled()"
      [class.sound-btn--compact]="compact()"
      [attr.aria-label]="settings.soundEnabled() ? 'Desligar som' : 'Ligar som'"
      [attr.aria-pressed]="settings.soundEnabled()"
      (click)="toggle()"
    >
      <app-icon [name]="settings.soundEnabled() ? 'volume' : 'volumeOff'" />
      @if (showLabel()) {
        <span>{{ settings.soundLabel() }}</span>
      }
    </button>
  `,
  styles: `
    :host {
      display: inline-flex;
    }

    .sound-btn {
      display: inline-flex;
      gap: 8px;
      align-items: center;
      justify-content: center;
      width: 52px;
      height: 52px;
      color: var(--ink);
      background: var(--paper);
      border: 2px solid rgba(51, 48, 77, 0.16);
      border-radius: 18px;
      box-shadow: 0 4px 0 rgba(51, 48, 77, 0.12);
      transition:
        transform 140ms var(--ease-bounce),
        background-color 160ms ease,
        box-shadow 160ms ease;
    }

    .sound-btn app-icon {
      width: 24px;
      height: 24px;
    }

    .sound-btn--on {
      background: var(--sun);
    }

    .sound-btn:active {
      transform: translateY(3px);
      box-shadow: 0 1px 0 rgba(51, 48, 77, 0.12);
    }

    .sound-btn--compact {
      width: 44px;
      height: 44px;
      border-radius: 15px;
    }

    .sound-btn:has(span) {
      width: auto;
      height: 48px;
      padding: 0 16px;
      font-size: 0.85rem;
      font-weight: 800;
      border-radius: 999px;
    }

    .sound-btn span {
      white-space: nowrap;
    }
  `,
})
export class SoundToggle {
  protected readonly settings = inject(SettingsStore);
  private readonly audio = inject(AudioService);

  readonly showLabel = input(false);
  readonly compact = input(false);

  protected toggle(): void {
    const enabling = !this.settings.soundEnabled();

    if (!enabling) {
      // Play the confirmation while audio is still enabled.
      this.audio.play('toggle');
      this.settings.toggleSound();
      return;
    }

    this.settings.toggleSound();
    this.audio.play('toggle');
  }
}
