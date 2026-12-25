import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { Icon } from '../../shared/icon/icon';
import { Mascot } from '../../shared/mascot/mascot';
import { PwaService } from '../pwa/pwa.service';

/**
 * Friendly fallback when a lazy part of the app cannot be loaded (offline
 * without cache, or a stale deploy). It lives in the initial bundle so it is
 * always available.
 */
@Component({
  selector: 'app-offline-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, Mascot],
  template: `
    <main class="offline">
      <div class="offline__bg" aria-hidden="true">
        <span class="offline__blob offline__blob--sun"></span>
        <span class="offline__blob offline__blob--mint"></span>
        <span class="offline__shape offline__shape--one">☁️</span>
        <span class="offline__shape offline__shape--two">✨</span>
      </div>

      <section class="offline__card" aria-labelledby="offline-title">
        <p class="offline__eyebrow"><span aria-hidden="true">📡</span> Sem internet</p>
        <app-mascot class="offline__mascot" />
        <h1 id="offline-title">Opa, a internet deu uma pausa!</h1>
        <p class="offline__text">
          O Pinta, Brayan! não conseguiu abrir essa parte agora. Seus desenhos continuam guardados
          neste aparelho.
        </p>
        <p class="offline__status" role="status">
          @if (pwa.online()) {
            A conexão voltou. É só tentar de novo!
          } @else {
            Assim que a internet voltar, é só tentar de novo.
          }
        </p>
        <button type="button" class="btn btn--sun offline__retry" (click)="retry()">
          <app-icon name="redo" />
          Tentar de novo
        </button>
      </section>
    </main>
  `,
  styles: `
    .offline {
      position: relative;
      display: grid;
      min-height: 100dvh;
      padding: max(18px, env(safe-area-inset-top)) max(16px, env(safe-area-inset-right))
        max(18px, env(safe-area-inset-bottom)) max(16px, env(safe-area-inset-left));
      overflow: hidden;
      place-items: center;
      background:
        radial-gradient(circle at 8% -4%, rgba(255, 209, 102, 0.4), transparent 34%),
        radial-gradient(circle at 96% 96%, rgba(78, 214, 184, 0.22), transparent 38%), var(--cream);
    }

    .offline__bg {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }

    .offline__blob {
      position: absolute;
      border-radius: 50%;
      filter: blur(4px);
    }

    .offline__blob--sun {
      top: -90px;
      left: -80px;
      width: 240px;
      height: 240px;
      background: rgba(255, 209, 102, 0.3);
    }

    .offline__blob--mint {
      right: -110px;
      bottom: -80px;
      width: 280px;
      height: 280px;
      background: rgba(78, 214, 184, 0.22);
    }

    .offline__shape {
      position: absolute;
      font-size: 1.7rem;
      opacity: 0.55;
    }

    .offline__shape--one {
      top: 10%;
      right: 12%;
    }

    .offline__shape--two {
      bottom: 12%;
      left: 10%;
    }

    .offline__card {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      align-items: center;
      width: min(100%, 520px);
      padding: clamp(22px, 4vw, 36px) clamp(20px, 4vw, 36px);
      text-align: center;
      background: var(--paper);
      border: 3px solid var(--ink);
      border-radius: 32px;
      box-shadow:
        0 12px 0 rgba(51, 48, 77, 0.14),
        0 44px 80px -36px rgba(51, 48, 77, 0.5);
    }

    .offline__eyebrow {
      display: inline-flex;
      gap: 6px;
      align-items: center;
      padding: 6px 12px;
      font-size: 0.78rem;
      font-weight: 900;
      color: var(--ink-soft);
      text-transform: uppercase;
      letter-spacing: 0.1em;
      background: var(--cream-deep);
      border-radius: 999px;
    }

    .offline__mascot {
      width: min(62vw, 220px);
      filter: drop-shadow(0 16px 22px rgba(51, 48, 77, 0.16));
    }

    h1 {
      font-size: clamp(1.45rem, 4vw, 2rem);
      line-height: 1.05;
    }

    .offline__text {
      max-width: 42ch;
      font-size: 0.92rem;
      font-weight: 600;
      line-height: 1.5;
      color: var(--ink-soft);
    }

    .offline__status {
      font-size: 0.82rem;
      font-weight: 800;
      color: var(--sky-deep);
    }

    .offline__retry {
      margin-top: 8px;
    }

    @media (max-height: 560px) {
      .offline__shape {
        display: none;
      }

      .offline__mascot {
        width: min(36vh, 150px);
      }

      .offline__card {
        gap: 6px;
        padding: 18px 22px;
      }
    }
  `,
})
export class OfflinePage {
  protected readonly pwa = inject(PwaService);
  private readonly router = inject(Router);

  protected retry(): void {
    void this.router.navigateByUrl('/');
  }
}
