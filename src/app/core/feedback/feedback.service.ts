import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  readonly id: number;
  readonly message: string;
  readonly emoji: string;
}

type ConfettiShape = 'emoji' | 'ribbon' | 'dot';

interface ConfettiParticle {
  readonly id: number;
  /** Emoji glyph, or empty for paper confetti pieces. */
  readonly char: string;
  readonly color: string;
  readonly shape: ConfettiShape;
  /** CSS position of the launch point (percentages for pops, pixels for taps). */
  readonly originX: string;
  readonly originY: string;
  readonly dx: number;
  readonly dy: number;
  /** Vertical position at the end of the fall, relative to the launch point. */
  readonly drop: number;
  readonly rotate: number;
  readonly delay: number;
  readonly duration: number;
  readonly size: number;
}

interface ConfettiBurst {
  readonly id: number;
  readonly particles: readonly ConfettiParticle[];
}

const PARTY_EMOJIS = ['⭐', '💛', '💙', '💚', '🌈', '✨', '🎉', '💗', '🎈', '☀️'];
const PARTY_COLORS = [
  '#ff7a7a',
  '#ff9f43',
  '#ffd166',
  '#5dd66f',
  '#32d6b3',
  '#4d9bff',
  '#9b7bf7',
  '#ff8fcf',
];
const SPARKLE_EMOJIS = ['✨', '⭐', '💫', '🌟'];

/** Lightweight, dependency-free celebrations and toasts. */
@Injectable({ providedIn: 'root' })
export class FeedbackService {
  readonly bursts = signal<readonly ConfettiBurst[]>([]);
  readonly toast = signal<ToastMessage | null>(null);
  readonly toastLeaving = signal(false);

  private sequence = 0;
  private toastTimer: ReturnType<typeof setTimeout> | null = null;
  private exitTimer: ReturnType<typeof setTimeout> | null = null;

  celebrate(message = 'Uhuu! Ficou lindo!', emojis: readonly string[] = PARTY_EMOJIS): void {
    // Respect the system preference: skip the particles, keep the message.
    if (!prefersReducedMotion()) {
      this.launchParty(emojis);
    }

    this.showToast(message, '🎉');
  }

  /** Tiny burst right where the child tapped a region, in the chosen color. */
  sparkle(x: number, y: number, color: string): void {
    if (prefersReducedMotion()) {
      return;
    }

    const burstId = ++this.sequence;
    const count = 8;
    const sparkColor = color.toLowerCase() === '#ffffff' ? '#ffd166' : color;
    const particles: ConfettiParticle[] = Array.from({ length: count }, (_, index) => {
      const emoji = index % 3 !== 0;
      const angle = (Math.PI * 2 * index) / count + Math.random() * 0.35;
      const power = 28 + Math.random() * 30;
      const dy = Math.sin(angle) * power - 14;

      return {
        id: index,
        char: emoji ? (SPARKLE_EMOJIS[index % SPARKLE_EMOJIS.length] ?? '✨') : '',
        color: sparkColor,
        shape: emoji ? 'emoji' : 'dot',
        originX: `${x}px`,
        originY: `${y}px`,
        dx: Math.cos(angle) * power,
        dy,
        drop: dy + 30,
        rotate: Math.round((Math.random() - 0.5) * 360),
        delay: 0,
        duration: 560 + Math.round(Math.random() * 260),
        size: emoji ? 0.7 + Math.random() * 0.4 : 5 + Math.random() * 4,
      };
    });

    this.bursts.update((bursts) => [...bursts, { id: burstId, particles }]);
    this.scheduleRemoval(burstId, 1100);
  }

  showToast(message: string, emoji = '✨'): void {
    this.clearTimers();
    this.toastLeaving.set(false);
    this.toast.set({ id: ++this.sequence, message, emoji });

    this.toastTimer = setTimeout(() => {
      this.toastTimer = null;
      this.toastLeaving.set(true);

      this.exitTimer = setTimeout(() => {
        this.exitTimer = null;
        this.toast.set(null);
        this.toastLeaving.set(false);
      }, 180);
    }, 2100);
  }

  private launchParty(emojis: readonly string[]): void {
    const viewportWidth = typeof window !== 'undefined' ? window.innerWidth : 1280;
    const viewportHeight = typeof window !== 'undefined' ? window.innerHeight : 800;
    const burstId = ++this.sequence;
    const particles: ConfettiParticle[] = [];
    let particleId = 0;

    const emojiAt = (index: number, offset = 0): string =>
      emojis[(index + offset) % emojis.length] ?? PARTY_EMOJIS[index % PARTY_EMOJIS.length] ?? '⭐';

    for (let index = 0; index < 26; index += 1) {
      // A wide fan popping up from the middle of the screen.
      const emoji = index % 3 !== 0;
      const angle = -Math.PI * (0.12 + Math.random() * 0.76);
      const power = viewportHeight * (0.3 + Math.random() * 0.48);
      const dy = Math.sin(angle) * power;

      particles.push({
        id: ++particleId,
        char: emoji ? emojiAt(index) : '',
        color: PARTY_COLORS[index % PARTY_COLORS.length] ?? '#ffd166',
        shape: emoji ? 'emoji' : index % 2 === 0 ? 'ribbon' : 'dot',
        originX: `${42 + Math.random() * 16}%`,
        originY: `${56 + Math.random() * 10}%`,
        dx: Math.cos(angle) * power * 0.8,
        dy,
        drop: viewportHeight * (0.25 + Math.random() * 0.4),
        rotate: Math.round((Math.random() - 0.5) * 900),
        delay: Math.round(Math.random() * 140),
        duration: 1500 + Math.round(Math.random() * 900),
        size: emoji ? 0.9 + Math.random() * 1.1 : 7 + Math.random() * 6,
      });
    }

    // Two corner cannons shoot confetti up and across the whole screen.
    const cannons = [
      { x: 4, dir: 1 },
      { x: 96, dir: -1 },
    ] as const;
    for (const cannon of cannons) {
      for (let index = 0; index < 14; index += 1) {
        const emoji = index % 4 === 0;
        const angle = 0.15 + Math.random() * 0.85;
        const power = viewportHeight * (0.4 + Math.random() * 0.45);

        particles.push({
          id: ++particleId,
          char: emoji ? emojiAt(index, 3) : '',
          color:
            PARTY_COLORS[(index + (cannon.dir > 0 ? 0 : 4)) % PARTY_COLORS.length] ?? '#ffd166',
          shape: emoji ? 'emoji' : index % 2 === 0 ? 'ribbon' : 'dot',
          originX: `${cannon.x}%`,
          originY: '94%',
          dx: cannon.dir * Math.cos(angle) * power,
          dy: -Math.sin(angle) * power,
          drop: viewportHeight * (0.25 + Math.random() * 0.45),
          rotate: Math.round((Math.random() - 0.5) * 900),
          delay: 30 + Math.round(Math.random() * 160),
          duration: 1600 + Math.round(Math.random() * 900),
          size: emoji ? 0.9 + Math.random() * 1 : 7 + Math.random() * 6,
        });
      }
    }

    // A gentle rain from the top keeps the party going everywhere.
    for (let index = 0; index < 16; index += 1) {
      const emoji = index % 3 === 0;

      particles.push({
        id: ++particleId,
        char: emoji ? emojiAt(index, 5) : '',
        color: PARTY_COLORS[(index + 2) % PARTY_COLORS.length] ?? '#ffd166',
        shape: emoji ? 'emoji' : index % 2 === 0 ? 'ribbon' : 'dot',
        originX: `${4 + Math.random() * 92}%`,
        originY: '-6%',
        dx: (Math.random() - 0.5) * viewportWidth * 0.18,
        dy: viewportHeight * (0.12 + Math.random() * 0.18),
        drop: viewportHeight * (1.15 + Math.random() * 0.2),
        rotate: Math.round((Math.random() - 0.5) * 720),
        delay: Math.round(Math.random() * 500),
        duration: 1700 + Math.round(Math.random() * 900),
        size: emoji ? 0.95 + Math.random() * 0.9 : 7 + Math.random() * 6,
      });
    }

    this.bursts.update((bursts) => [...bursts, { id: burstId, particles }]);
    this.scheduleRemoval(burstId, 3600);
  }

  private scheduleRemoval(id: number, delay: number): void {
    setTimeout(() => {
      this.bursts.update((bursts) => bursts.filter((burst) => burst.id !== id));
    }, delay);
  }

  private clearTimers(): void {
    if (this.toastTimer) {
      clearTimeout(this.toastTimer);
      this.toastTimer = null;
    }
    if (this.exitTimer) {
      clearTimeout(this.exitTimer);
      this.exitTimer = null;
    }
  }
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}
