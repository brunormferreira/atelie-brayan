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
            [class.confetti--piece]="particle.shape !== 'emoji'"
            [class.confetti--ribbon]="particle.shape === 'ribbon'"
            [class.confetti--dot]="particle.shape === 'dot'"
            [style.left]="particle.originX"
            [style.top]="particle.originY"
            [style.--dx]="particle.dx + 'px'"
            [style.--dy]="particle.dy + 'px'"
            [style.--drop]="particle.drop + 'px'"
            [style.--rot]="particle.rotate + 'deg'"
            [style.--piece]="particle.color"
            [style.animation-delay]="particle.delay + 'ms'"
            [style.animation-duration]="particle.duration + 'ms'"
            [style.width.px]="particle.shape === 'emoji' ? null : particle.size"
            [style.height.px]="
              particle.shape === 'emoji'
                ? null
                : particle.shape === 'ribbon'
                  ? particle.size * 2.3
                  : particle.size
            "
            [style.font-size.px]="particle.shape === 'emoji' ? particle.size * 18 : null"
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
      width: min(
        calc(100vw - 24px - env(safe-area-inset-left) - env(safe-area-inset-right)),
        420px
      );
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
      line-height: 1;
      opacity: 0;
      animation-name: confetti-fly;
      animation-timing-function: linear;
      animation-fill-mode: forwards;
      will-change: transform, opacity;
    }

    .confetti--piece {
      display: block;
      background: var(--piece);
      border-radius: 3px;
      box-shadow: inset 0 -2px 0 rgba(51, 48, 77, 0.14);
    }

    .confetti--ribbon {
      border-radius: 999px;
    }

    .confetti--dot {
      border-radius: 50%;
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
        transform: translate(-50%, -50%) scale(0.35) rotate(0deg);
        animation-timing-function: cubic-bezier(0.16, 0.72, 0.3, 1);
      }
      9% {
        opacity: 1;
        animation-timing-function: cubic-bezier(0.16, 0.72, 0.3, 1);
      }
      46% {
        opacity: 1;
        transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--dy))) scale(1.05)
          rotate(calc(var(--rot) * 0.55));
        animation-timing-function: cubic-bezier(0.45, 0.05, 0.75, 0.5);
      }
      100% {
        opacity: 0;
        transform: translate(calc(-50% + var(--dx)), calc(-50% + var(--drop))) scale(0.85)
          rotate(var(--rot));
      }
    }
  `,
})
export class FeedbackLayer {
  protected readonly feedback = inject(FeedbackService);
}
