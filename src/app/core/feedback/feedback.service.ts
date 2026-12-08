import { Injectable, signal } from '@angular/core';

export interface ToastMessage {
  readonly id: number;
  readonly message: string;
  readonly emoji: string;
}

interface ConfettiParticle {
  readonly id: number;
  readonly char: string;
  readonly dx: number;
  readonly dy: number;
  readonly rotate: number;
  readonly delay: number;
  readonly duration: number;
  readonly size: number;
}

interface ConfettiBurst {
  readonly id: number;
  readonly particles: readonly ConfettiParticle[];
}

const PARTY_EMOJIS = ['⭐', '💛', '💙', '💚', '🌈', '✨', '🎉', '🩷', '🎈', '☀️'];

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
      const burstId = ++this.sequence;
      const particles: ConfettiParticle[] = Array.from({ length: 24 }, (_, index) => ({
        id: index,
        char: emojis[index % emojis.length] ?? '⭐',
        dx: Math.round((Math.random() - 0.5) * 640),
        dy: Math.round(-120 - Math.random() * 460),
        rotate: Math.round((Math.random() - 0.5) * 700),
        delay: Math.round(Math.random() * 180),
        duration: 1300 + Math.round(Math.random() * 900),
        size: 1.1 + Math.random() * 1.35,
      }));

      this.bursts.update((bursts) => [...bursts, { id: burstId, particles }]);

      setTimeout(() => {
        this.bursts.update((bursts) => bursts.filter((burst) => burst.id !== burstId));
      }, 2800);
    }

    this.showToast(message, '🎉');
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
