import { DOCUMENT, inject, Injectable } from '@angular/core';
import { SettingsStore } from '../state/settings.store';

/**
 * Optional Portuguese narration using the browser's SpeechSynthesis API.
 * It never throws and stays silent when the API, voices or sound are missing.
 */
@Injectable({ providedIn: 'root' })
export class SpeechService {
  private readonly document = inject(DOCUMENT);
  private readonly settings = inject(SettingsStore);

  get supported(): boolean {
    const win = this.document.defaultView;
    return (
      !!win &&
      typeof win.speechSynthesis?.speak === 'function' &&
      typeof win.SpeechSynthesisUtterance === 'function'
    );
  }

  speak(text: string): boolean {
    const content = text.trim();
    if (!content || !this.settings.soundEnabled()) {
      return false;
    }

    const win = this.document.defaultView;
    if (
      !win ||
      typeof win.speechSynthesis?.speak !== 'function' ||
      typeof win.SpeechSynthesisUtterance !== 'function'
    ) {
      return false;
    }

    try {
      const synth = win.speechSynthesis;
      synth.cancel();

      const utterance = new win.SpeechSynthesisUtterance(content);
      utterance.lang = 'pt-BR';
      utterance.rate = 0.9;
      utterance.pitch = 1.05;

      const voices = typeof synth.getVoices === 'function' ? synth.getVoices() : [];
      const voice =
        voices.find((item) => item.lang?.toLowerCase() === 'pt-br') ??
        voices.find((item) => item.lang?.toLowerCase().startsWith('pt'));
      if (voice) {
        utterance.voice = voice;
      }

      synth.speak(utterance);
      return true;
    } catch {
      // Some browsers reject speech without a voice or user gesture; stay calm.
      return false;
    }
  }

  cancel(): void {
    try {
      this.document.defaultView?.speechSynthesis?.cancel();
    } catch {
      // Nothing to cancel.
    }
  }
}
