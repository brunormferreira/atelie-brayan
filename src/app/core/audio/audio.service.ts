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

interface PlayOptions {
  readonly step?: number;
  readonly delay?: number;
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
  private baseDelay = 0;

  /** Call from the first pointer event so iOS happily unlocks audio. */
  unlock(): void {
    if (!this.settings.soundEnabled()) {
      return;
    }
    this.ensureContext();
  }

  play(name: SoundName, options: PlayOptions = {}): void {
    if (!this.settings.soundEnabled()) {
      return;
    }

    const context = this.ensureContext();
    if (!context) {
      return;
    }

    this.baseDelay = options.delay ?? 0;

    switch (name) {
      case 'tap':
        this.tone(520, 0.08, { type: 'sine', gain: 0.09, slideTo: 680 });
        this.tone(1040, 0.05, { type: 'triangle', gain: 0.035, delay: 0.015 });
        break;

      case 'select':
        [523.25, 783.99, 1046.5].forEach((frequency, index) => {
          this.tone(frequency, 0.12, {
            type: 'triangle',
            gain: 0.1,
            delay: index * 0.055,
          });
          this.tone(frequency * 2, 0.06, {
            type: 'sine',
            gain: 0.03,
            delay: index * 0.055 + 0.01,
          });
        });
        break;

      case 'fill': {
        // Each new region plays the next note of a pentatonic scale, so coloring
        // slowly turns into a tiny melody instead of random beeps.
        const step = Math.max(0, options.step ?? 0);
        const octave = Math.floor(step / PENTATONIC.length);
        const frequency = PENTATONIC[step % PENTATONIC.length] * (octave > 0 ? 1.5 : 1);
        this.tone(frequency, 0.34, {
          type: 'sine',
          gain: 0.2,
          slideTo: frequency * 1.015,
        });
        this.tone(frequency, 0.2, { type: 'triangle', gain: 0.07 });
        this.tone(frequency * 2, 0.18, { type: 'sine', gain: 0.055, delay: 0.01 });
        this.tone(frequency * 4, 0.08, { type: 'sine', gain: 0.02, delay: 0.012 });
        this.noise(0.035, { gain: 0.035, from: 5200, to: 1800 });
        break;
      }

      case 'stamp':
        this.tone(220, 0.16, { type: 'triangle', gain: 0.16, slideTo: 720 });
        this.tone(440, 0.12, { type: 'sine', gain: 0.06, delay: 0.01, slideTo: 1440 });
        this.noise(0.09, { gain: 0.05, from: 3200, to: 900 });
        break;

      case 'undo':
        this.tone(560, 0.15, { type: 'sine', gain: 0.12, slideTo: 340 });
        this.tone(280, 0.12, { type: 'triangle', gain: 0.05, delay: 0.04, slideTo: 200 });
        break;

      case 'redo':
        this.tone(320, 0.15, { type: 'sine', gain: 0.12, slideTo: 620 });
        this.tone(640, 0.1, { type: 'triangle', gain: 0.05, delay: 0.05 });
        break;

      case 'clear':
        this.noise(0.42, { gain: 0.1, from: 4200, to: 240 });
        this.tone(440, 0.2, { type: 'triangle', gain: 0.08, delay: 0.02, slideTo: 240 });
        this.tone(261.63, 0.28, { type: 'sine', gain: 0.09, delay: 0.16, slideTo: 150 });
        break;

      case 'save':
        [523.25, 659.25, 783.99, 1046.5, 1318.51].forEach((frequency, index) => {
          this.tone(frequency, 0.2, {
            type: 'triangle',
            gain: 0.12,
            delay: index * 0.07,
          });
          this.tone(frequency * 2, 0.1, {
            type: 'sine',
            gain: 0.03,
            delay: index * 0.07 + 0.01,
          });
        });
        this.noise(0.35, { gain: 0.025, from: 7000, to: 2600, delay: 0.12 });
        break;

      case 'celebrate': {
        // Short "ta-da-da-daa" fanfare followed by a bright held chord.
        const fanfare: readonly [frequency: number, delay: number, duration: number][] = [
          [523.25, 0.02, 0.16],
          [659.25, 0.15, 0.16],
          [783.99, 0.28, 0.18],
          [1046.5, 0.42, 0.32],
          [783.99, 0.76, 0.16],
          [1046.5, 0.88, 0.18],
          [1318.51, 1.01, 0.24],
        ];
        fanfare.forEach(([frequency, delay, duration]) => {
          this.tone(frequency, duration, {
            type: 'triangle',
            gain: 0.16,
            delay,
            slideTo: frequency * 1.01,
          });
          this.tone(frequency * 2, duration * 0.7, {
            type: 'sine',
            gain: 0.045,
            delay: delay + 0.01,
          });
        });

        // Bass gives the fanfare weight on tablet speakers.
        this.tone(130.81, 0.42, { type: 'triangle', gain: 0.15 });
        this.tone(261.63, 0.32, { type: 'sine', gain: 0.08 });
        this.tone(196, 0.42, { type: 'triangle', gain: 0.14, delay: 0.76 });

        // Final held chord with sparkles on top.
        [1046.5, 1318.51, 1567.98, 2093].forEach((frequency, index) => {
          const delay = 1.24 + index * 0.018;
          this.tone(frequency, 1.15, {
            type: 'triangle',
            gain: index === 0 ? 0.14 : 0.09,
            delay,
          });
          this.tone(frequency / 2, 0.9, { type: 'sine', gain: 0.04, delay });
        });
        this.tone(130.81, 1, { type: 'triangle', gain: 0.16, delay: 1.24 });
        this.tone(65.41, 0.7, { type: 'sine', gain: 0.1, delay: 1.24 });
        this.tone(95, 0.28, { type: 'sine', gain: 0.22, delay: 1.24, slideTo: 45 });

        [2093, 2637.02, 3135.96, 4186.01].forEach((frequency, index) => {
          this.tone(frequency, 0.2, {
            type: 'sine',
            gain: 0.045,
            delay: 1.34 + index * 0.065,
            slideTo: frequency * 1.03,
          });
        });
        this.noise(0.18, { gain: 0.06, from: 5000, to: 800 });
        this.noise(0.9, { gain: 0.04, from: 9000, to: 2600, delay: 1.22 });
        break;
      }

      case 'magic':
        [659.25, 783.99, 987.77, 1174.66, 1318.51, 1567.98, 1975.53].forEach((frequency, index) => {
          this.tone(frequency, 0.2, {
            type: 'sine',
            gain: 0.1,
            delay: index * 0.045,
            slideTo: frequency * 1.02,
          });
          this.tone(frequency * 2, 0.1, {
            type: 'triangle',
            gain: 0.03,
            delay: index * 0.045 + 0.01,
          });
        });
        this.noise(0.5, { gain: 0.035, from: 8000, to: 1600 });
        break;

      case 'error':
        this.tone(220, 0.15, { type: 'triangle', gain: 0.09, slideTo: 180 });
        this.tone(165, 0.18, { type: 'triangle', gain: 0.07, delay: 0.13 });
        break;

      case 'page':
        this.noise(0.24, { gain: 0.065, from: 1800, to: 5200 });
        this.tone(440, 0.12, { type: 'sine', gain: 0.06, slideTo: 720 });
        break;

      case 'toggle':
        this.tone(660, 0.08, { type: 'sine', gain: 0.1 });
        this.tone(990, 0.1, { type: 'triangle', gain: 0.07, delay: 0.065 });
        break;
    }

    this.baseDelay = 0;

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
        this.master.gain.value = 0.78;

        // Gentle compression keeps the fanfare loud and punchy without clipping.
        const compressor = this.context.createDynamicsCompressor();
        compressor.threshold.value = -16;
        compressor.knee.value = 18;
        compressor.ratio.value = 4;
        compressor.attack.value = 0.004;
        compressor.release.value = 0.22;

        this.master.connect(compressor);
        compressor.connect(this.context.destination);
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
    const start = context.currentTime + delay + this.baseDelay;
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
    const start = context.currentTime + delay + this.baseDelay;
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
