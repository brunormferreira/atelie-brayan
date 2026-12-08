import { inject, Injectable } from '@angular/core';
import { SettingsStore } from '../state/settings.store';

export type SoundName =
  | 'tap'
  | 'select'
  | 'fill'
  | 'stamp'
  | 'undo'
  | 'redo'
  | 'clear'
  | 'save'
  | 'celebrate'
  | 'magic'
  | 'error'
  | 'page'
  | 'toggle';

interface ToneOptions {
  readonly type?: OscillatorType;
  readonly gain?: number;
  readonly delay?: number;
  readonly slideTo?: number;
  readonly attack?: number;
}

interface NoiseOptions {
  readonly gain?: number;
  readonly delay?: number;
  readonly from?: number;
  readonly to?: number;
}

const PENTATONIC = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25];

/**
 * All sounds are synthesized live with the Web Audio API: no audio files, no
 * latency, tiny bundle. The context is only created after a real user gesture.
 */
@Injectable({ providedIn: 'root' })
export class AudioService {
  private readonly settings = inject(SettingsStore);
  private context: AudioContext | null = null;
  private master: GainNode | null = null;

  /** Call from the first pointer event so iOS happily unlocks audio. */
  unlock(): void {
    if (!this.settings.soundEnabled()) {
      return;
    }
    this.ensureContext();
  }

  play(name: SoundName, options: { step?: number } = {}): void {
    if (!this.settings.soundEnabled()) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    switch (name) {
      case 'tap':
        this.tone(520, 0.07, { type: 'sine', gain: 0.07, slideTo: 640 });
        break;

      case 'select':
        this.tone(523.25, 0.08, { type: 'sine', gain: 0.08 });
        this.tone(783.99, 0.12, { type: 'sine', gain: 0.08, delay: 0.07 });
        break;

      case 'fill': {
        // Each new region plays the next note of a pentatonic scale, so coloring
        // slowly turns into a tiny melody instead of random beeps.
        const step = Math.max(0, options.step ?? 0);
        const octave = Math.floor(step / PENTATONIC.length);
        const frequency = PENTATONIC[step % PENTATONIC.length] * (octave > 0 ? 1.5 : 1);
        this.tone(frequency, 0.22, {
          type: 'sine',
          gain: 0.13,
          slideTo: frequency * 1.02,
        });
        this.tone(frequency * 2, 0.1, { type: 'triangle', gain: 0.025, delay: 0.01 });
        break;
      }

      case 'stamp':
        this.tone(240, 0.13, { type: 'triangle', gain: 0.11, slideTo: 720 });
        this.noise(0.08, { gain: 0.025, from: 2600, to: 900 });
        break;

      case 'undo':
        this.tone(520, 0.13, { type: 'sine', gain: 0.09, slideTo: 330 });
        break;

      case 'redo':
        this.tone(330, 0.13, { type: 'sine', gain: 0.09, slideTo: 520 });
        break;

      case 'clear':
        this.noise(0.32, { gain: 0.06, from: 3200, to: 260 });
        this.tone(392, 0.16, { type: 'sine', gain: 0.07, delay: 0.03, slideTo: 260 });
        this.tone(261.63, 0.2, { type: 'sine', gain: 0.06, delay: 0.14, slideTo: 180 });
        break;

      case 'save':
        [523.25, 659.25, 783.99, 1046.5].forEach((frequency, index) => {
          this.tone(frequency, 0.16, {
            type: 'triangle',
            gain: 0.09,
            delay: index * 0.075,
          });
        });
        break;

      case 'celebrate':
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((frequency, index) => {
          this.tone(frequency, 0.3, {
            type: 'triangle',
            gain: 0.095,
            delay: index * 0.09,
          });
          this.tone(frequency * 2, 0.16, {
            type: 'sine',
            gain: 0.02,
            delay: index * 0.09 + 0.02,
          });
        });
        this.noise(0.5, { gain: 0.02, from: 7000, to: 2400, delay: 0.2 });
        break;

      case 'magic':
        [659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98].forEach((frequency, index) => {
          this.tone(frequency, 0.15, {
            type: 'sine',
            gain: 0.07,
            delay: index * 0.045,
            slideTo: frequency * 1.015,
          });
        });
        this.noise(0.4, { gain: 0.018, from: 6000, to: 1800 });
        break;

      case 'error':
        this.tone(196, 0.14, { type: 'triangle', gain: 0.06, slideTo: 165 });
        this.tone(165, 0.16, { type: 'triangle', gain: 0.05, delay: 0.12 });
        break;

      case 'page':
        this.noise(0.22, { gain: 0.045, from: 1800, to: 4600 });
        this.tone(440, 0.1, { type: 'sine', gain: 0.04, slideTo: 660 });
        break;

      case 'toggle':
        this.tone(660, 0.07, { type: 'sine', gain: 0.07 });
        this.tone(880, 0.09, { type: 'sine', gain: 0.06, delay: 0.06 });
        break;
    }

    // A ticking context is harmless, but resuming keeps Safari responsive.
    if (context.state === 'suspended') {
      void context.resume();
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') {
      return null;
    }

    if (!this.context) {
      const AudioContextConstructor =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;

      if (!AudioContextConstructor) {
        return null;
      }

      try {
        this.context = new AudioContextConstructor();
        this.master = this.context.createGain();
        this.master.gain.value = 0.55;
        this.master.connect(this.context.destination);
      } catch {
        return null;
      }
    }

    if (this.context.state === 'suspended') {
      void this.context.resume();
    }

    return this.context;
  }

  private tone(frequency: number, duration: number, options: ToneOptions = {}): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master) {
      return;
    }

    const { type = 'sine', gain = 0.1, delay = 0, slideTo, attack = 0.012 } = options;
    const start = context.currentTime + delay;
    const end = start + duration;

    const oscillator = context.createOscillator();
    const envelope = context.createGain();

    oscillator.type = type;
    oscillator.frequency.setValueAtTime(Math.max(20, frequency), start);
    if (slideTo) {
      oscillator.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), end);
    }

    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), start + attack);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);

    oscillator.connect(envelope);
    envelope.connect(master);
    oscillator.start(start);
    oscillator.stop(end + 0.03);
  }

  private noise(duration: number, options: NoiseOptions = {}): void {
    const context = this.context;
    const master = this.master;
    if (!context || !master) {
      return;
    }

    const { gain = 0.05, delay = 0, from = 2400, to = 500 } = options;
    const start = context.currentTime + delay;
    const end = start + duration;
    const frameCount = Math.max(1, Math.floor(context.sampleRate * duration));

    const buffer = context.createBuffer(1, frameCount, context.sampleRate);
    const data = buffer.getChannelData(0);
    for (let index = 0; index < frameCount; index += 1) {
      data[index] = Math.random() * 2 - 1;
    }

    const source = context.createBufferSource();
    source.buffer = buffer;

    const filter = context.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(Math.max(40, from), start);
    filter.frequency.exponentialRampToValueAtTime(Math.max(40, to), end);

    const envelope = context.createGain();
    envelope.gain.setValueAtTime(0.0001, start);
    envelope.gain.exponentialRampToValueAtTime(Math.max(0.0001, gain), start + 0.02);
    envelope.gain.exponentialRampToValueAtTime(0.0001, end);

    source.connect(filter);
    filter.connect(envelope);
    envelope.connect(master);
    source.start(start);
    source.stop(end + 0.02);
  }
}
