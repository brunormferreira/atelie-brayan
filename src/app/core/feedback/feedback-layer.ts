import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FeedbackService } from './feedback.service';

@Component({
  selector: 'app-feedback-layer',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="toast-zone" aria-live="polite" aria-atomic="true">
      @if (feedback.toast(); as toast) {
        <div class="toast" role="status" [class.toast--leaving]="feedback.toastLeaving()">
          <span class="toast__emoji" aria-hidden="true">{{ toast.emoji }}</span>
          <span>{{ toast.message }}</span>
        </div>
      }
    </div>

    <div class="confetti-zone" aria-hidden="true">
      @for (burst of feedback.bursts(); track burst.id) {
        @for (particle of burst.particles; track particle.id) {
          <span
            class="confetti"
            [style.--dx]="particle.dx + 'px'"
            [style.--dy]="particle.dy + 'px'"
            [style.--rot]="particle.rotate + 'deg'"
            [style.animation-delay]="particle.delay + 'ms'"
            [style.animation-duration]="particle.duration + 'ms'"
            [style.font-size.px]="particle.size * 18"
          >
            {{ particle.char }}
          </span>
        }
      }
    </div>
  `,
  styles: `
    :host {
      position: fixed;
      inset: 0;
      z-index: 120;
      pointer-events: none;
    }

    .toast-zone {
      position: absolute;
      top: max(14px, env(safe-area-inset-top));
      left: 50%;
      display: flex;
      justify-content: center;
      width: min(92vw, 420px);
      transform: translateX(-50%);
    }

    .toast {
      display: flex;
      gap: 10px;
      align-items: center;
      padding: 12px 22px;
      font-family: var(--font-display);
      font-size: 1.1rem;
      font-weight: 800;
      color: var(--ink);
      background: var(--paper);
      border: 2px solid var(--ink);
      border-radius: 999px;
      box-shadow: 0 8px 0 rgba(51, 48, 77, 0.16);
      animation: toast-in 320ms var(--ease-bounce) both;
    }

    .toast__emoji {
      font-size: 1.35rem;
      line-height: 1;
    }

    .confetti-zone {
      position: absolute;
      inset: 0;
      overflow: hidden;
    }

    .confetti {
      position: absolute;
      top: 58%;
      left: 50%;
      line-height: 1;
      opacity: 0;
      animation-name: confetti-fly;
      animation-timing-function: cubic-bezier(0.18, 0.72, 0.32, 1);
      animation-fill-mode: forwards;
      will-change: transform, opacity;
    }

    @keyframes toast-in {
      from {
        opacity: 0;
        transform: translateY(-16px) scale(0.88);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }

    .toast--leaving {
      animation: toast-out 180ms ease both;
    }

    @keyframes toast-out {
      to {
        opacity: 0;
        transform: translateY(-10px) scale(0.94);
      }
    }

    @keyframes confetti-fly {
      0% {
        opacity: 0;
        transform: translate(-50%, -50%) scale(0.4) rotate(0deg);
      }
      12% {
        opacity: 1;
      }
      100% {
        opacity: 0;
        transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.1)
          rotate(var(--rot));
      }
    }
  `,
})
export class FeedbackLayer {
  protected readonly feedback = inject(FeedbackService);
}
