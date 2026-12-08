import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AudioService } from './core/audio/audio.service';
import { ConfirmDialog } from './core/dialog/confirm-dialog';
import { FeedbackLayer } from './core/feedback/feedback-layer';
import { ParentsPanel } from './core/parents-panel/parents-panel';

@Component({
  selector: 'app-root',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [RouterOutlet, FeedbackLayer, ConfirmDialog, ParentsPanel],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  host: {
    '(pointerdown)': 'unlockAudio()',
  },
})
export class App {
  private readonly audio = inject(AudioService);

  /** Browsers only allow audio after a gesture; this is the earliest one. */
  protected unlockAudio(): void {
    this.audio.unlock();
  }
}
