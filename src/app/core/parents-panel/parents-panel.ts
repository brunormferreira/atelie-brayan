import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  HostListener,
  inject,
  viewChild,
} from '@angular/core';
import { APP_INFO } from '../app-info';
import { AudioService } from '../audio/audio.service';
import { DialogService } from '../dialog/dialog.service';
import { FeedbackService } from '../feedback/feedback.service';
import { PAGE_RELOAD, PwaService } from '../pwa/pwa.service';
import { SettingsStore } from '../state/settings.store';
import { GalleryDatabase } from '../storage/gallery-database';
import { StorageService } from '../storage/storage.service';
import { focusInside, trapTabKey } from '../utils/focus';
import { Icon } from '../../shared/icon/icon';
import { SoundToggle } from '../../shared/sound-toggle/sound-toggle';

@Component({
  selector: 'app-parents-panel',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [Icon, SoundToggle],
  template: `
    @if (settings.parentsOpen()) {
      <div class="parents-scrim">
        <button
          type="button"
          class="parents-scrim__backdrop"
          aria-label="Fechar"
          (click)="close()"
        ></button>
        <section
          class="parents"
          #panel
          tabindex="-1"
          role="dialog"
          aria-modal="true"
          aria-labelledby="parents-title"
          (keydown)="onKeyDown($event)"
        >
          <header class="parents__header">
            <span class="parents__badge">
              <app-icon name="heart" />
              Para os pais
            </span>
            <button type="button" class="parents__close" aria-label="Fechar" (click)="close()">
              <app-icon name="close" />
            </button>
          </header>

          <h2 id="parents-title">Um ateliê seguro para pequenos artistas</h2>
          <p class="parents__lead">
            Sem anúncios, sem login e sem servidor. Tudo o que o Brayan cria fica guardado neste
            aparelho, do jeitinho que ele deixou.
          </p>

          @if (pwa.updateReady()) {
            <div class="parents__update" role="status">
              <span class="parents__update-copy">
                <app-icon name="sparkles" />
                Tem uma versão novinha pronta!
              </span>
              <button
                type="button"
                class="parents__update-btn"
                [disabled]="pwa.updating()"
                (click)="applyUpdate()"
              >
                {{ pwa.updating() ? 'Atualizando…' : 'Atualizar agora' }}
              </button>
            </div>
          }

          <div class="parents__grid">
            <section class="parents__card">
              <h3><span aria-hidden="true">🖍️</span> Como funciona</h3>
              <ul>
                <li>
                  <strong>Quadro livre:</strong> desenhe com o dedo ou o mouse e escolha pincel,
                  arco-íris, carimbos e borracha.
                </li>
                <li>
                  <strong>Colorir:</strong> toque em cada parte da figura. Cada cor toca uma nota
                  musical.
                </li>
                <li>
                  <strong>Brincar de pensar:</strong> ligue pares, ligue números de 1 a 5 para
                  formar desenhos, siga caminhos com o dedo, conte, classifique e complete
                  sequências.
                </li>
                <li>
                  <strong>Galeria:</strong> salve as obras, veja em tela cheia e baixe como imagem.
                </li>
                <li>
                  <strong>Autosave:</strong> o quadro livre é salvo sozinho enquanto a criança
                  pinta.
                </li>
              </ul>
            </section>

            <section class="parents__card">
              <h3><span aria-hidden="true">🔊</span> Som</h3>
              <p>Os sons são sintetizados no próprio navegador — sem arquivos externos.</p>
              <app-sound-toggle [showLabel]="true" />
            </section>

            <section class="parents__card">
              <h3><span aria-hidden="true">💾</span> No aparelho</h3>
              <p>
                Desenhos, progresso e preferências ficam guardados só neste aparelho. Sem internet,
                o app continua funcionando depois da primeira visita.
              </p>
              @if (pwa.installed()) {
                <p class="parents__status">
                  <app-icon name="check" />
                  Instalado na tela inicial
                </p>
              } @else if (pwa.canInstall()) {
                <button type="button" class="parents__install" (click)="install()">
                  <app-icon name="download" />
                  Instalar na tela inicial
                </button>
              } @else {
                <p class="parents__hint">{{ pwa.installHint() }}</p>
              }
              @if (!pwa.online()) {
                <p class="parents__status parents__status--offline" role="status">
                  Sem internet agora — o app continua funcionando.
                </p>
              }
              <button type="button" class="parents__danger" (click)="resetData()">
                <app-icon name="trash" />
                Apagar todos os dados do app
              </button>
            </section>

            <section class="parents__card">
              <h3><span aria-hidden="true">🧡</span> Sobre o projeto</h3>
              <p>
                Feito para o Brayan com Angular 22, signals e Web Audio. Interface pensada para
                crianças de 3 anos: botões grandes, alto contraste e zero letrinhas miúdas.
              </p>
              <div class="parents__tags">
                <span>Angular 22</span>
                <span>Signals</span>
                <span>Web Audio</span>
                <span>PWA offline</span>
              </div>

              @if (info.repositoryUrl || info.portfolioUrl) {
                <div class="parents__links">
                  @if (info.repositoryUrl) {
                    <a [href]="info.repositoryUrl" target="_blank" rel="noopener noreferrer">
                      Código no GitHub
                      <app-icon name="external" />
                    </a>
                  }
                  @if (info.portfolioUrl) {
                    <a [href]="info.portfolioUrl" target="_blank" rel="noopener noreferrer">
                      Portfólio
                      <app-icon name="external" />
                    </a>
                  }
                </div>
              }
            </section>
          </div>

          <footer class="parents__footer">
            <span>Pinta, Brayan! v{{ info.version }}</span>
            <span aria-hidden="true">•</span>
            <span>Feito com carinho</span>
          </footer>
        </section>
      </div>
    }
  `,
  styles: `
    .parents-scrim {
      position: fixed;
      inset: 0;
      z-index: 115;
      display: grid;
      padding: max(14px, env(safe-area-inset-top)) max(14px, env(safe-area-inset-right))
        max(14px, env(safe-area-inset-bottom)) max(14px, env(safe-area-inset-left));
      overflow: auto;
      place-items: center;
      background: rgba(51, 48, 77, 0.5);
      backdrop-filter: blur(6px);
      animation: fade-in 180ms ease both;
    }

    .parents-scrim__backdrop {
      position: absolute;
      inset: 0;
      padding: 0;
      background: transparent;
      border: 0;
    }

    .parents {
      position: relative;
      z-index: 1;
      width: min(100%, 680px);
      max-height: 90dvh;
      padding: 20px clamp(18px, 3vw, 28px) 18px;
      overflow: auto;
      background: var(--paper);
      border: 3px solid var(--ink);
      border-radius: 32px;
      box-shadow:
        0 14px 0 rgba(51, 48, 77, 0.18),
        0 50px 100px -40px rgba(0, 0, 0, 0.65);
      animation: panel-in 320ms var(--ease-bounce) both;
      user-select: text;
    }

    .parents__header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-bottom: 14px;
    }

    .parents__badge {
      display: inline-flex;
      gap: 6px;
      align-items: center;
      padding: 6px 12px;
      font-size: 0.75rem;
      font-weight: 900;
      color: var(--coral-deep);
      text-transform: uppercase;
      letter-spacing: 0.12em;
      background: #fff0f2;
      border-radius: 999px;
    }

    .parents__badge app-icon {
      width: 14px;
      height: 14px;
    }

    .parents__close {
      display: grid;
      width: 44px;
      height: 44px;
      place-items: center;
      background: rgba(51, 48, 77, 0.06);
      border-radius: 14px;
    }

    .parents__close app-icon {
      width: 20px;
      height: 20px;
    }

    h2 {
      font-size: clamp(1.6rem, 3.4vw, 2.05rem);
      line-height: 1.02;
    }

    .parents__lead {
      max-width: 56ch;
      margin-top: 8px;
      font-size: 0.9rem;
      font-weight: 600;
      color: var(--muted);
    }

    .parents__update {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      align-items: center;
      justify-content: space-between;
      padding: 10px 12px 10px 14px;
      margin-top: 14px;
      background: #fff8df;
      border: 1px solid #f0d58c;
      border-radius: 18px;
    }

    .parents__update-copy {
      display: inline-flex;
      gap: 7px;
      align-items: center;
      font-size: 0.8rem;
      font-weight: 800;
      color: var(--ink);
    }

    .parents__update-copy app-icon {
      width: 17px;
      height: 17px;
    }

    .parents__update-btn {
      min-height: 44px;
      padding: 0 16px;
      font-size: 0.8rem;
      font-weight: 900;
      color: var(--ink);
      background: var(--sun);
      border: 2px solid var(--ink);
      border-radius: 14px;
      box-shadow: 0 3px 0 rgba(51, 48, 77, 0.16);
    }

    .parents__update-btn:disabled {
      cursor: default;
      opacity: 0.6;
    }

    .parents__grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      margin-top: 18px;
    }

    .parents__card {
      padding: 14px;
      background: var(--cream);
      border: 1px solid rgba(51, 48, 77, 0.08);
      border-radius: 20px;
    }

    .parents__card h3 {
      display: flex;
      gap: 6px;
      align-items: center;
      font-family: var(--font-display);
      font-size: 1rem;
      font-weight: 800;
    }

    .parents__card p {
      margin-top: 6px;
      font-size: 0.78rem;
      font-weight: 600;
      line-height: 1.5;
      color: var(--ink-soft);
    }

    .parents__card ul {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-top: 8px;
      font-size: 0.76rem;
      font-weight: 600;
      line-height: 1.45;
      color: var(--ink-soft);
    }

    .parents__card li {
      position: relative;
      padding-left: 13px;
    }

    .parents__card li::before {
      position: absolute;
      top: 0.5em;
      left: 0;
      width: 5px;
      height: 5px;
      background: var(--sun-deep);
      border-radius: 50%;
      content: '';
    }

    .parents__card strong {
      color: var(--ink);
    }

    .parents__card app-sound-toggle {
      margin-top: 10px;
    }

    .parents__install {
      display: inline-flex;
      gap: 7px;
      align-items: center;
      min-height: 44px;
      padding: 8px 14px;
      margin-top: 10px;
      font-size: 0.8rem;
      font-weight: 900;
      color: var(--ink);
      background: var(--sun);
      border: 2px solid var(--ink);
      border-radius: 14px;
      box-shadow: 0 3px 0 rgba(51, 48, 77, 0.16);
    }

    .parents__install app-icon {
      width: 17px;
      height: 17px;
    }

    .parents__card p.parents__hint {
      font-size: 0.76rem;
      color: var(--muted);
    }

    .parents__card p.parents__status {
      display: flex;
      gap: 6px;
      align-items: center;
      font-size: 0.78rem;
      font-weight: 800;
      color: #146356;
    }

    .parents__status app-icon {
      flex: 0 0 auto;
      width: 16px;
      height: 16px;
    }

    .parents__card p.parents__status--offline {
      color: var(--ink-soft);
    }

    .parents__danger {
      display: inline-flex;
      gap: 7px;
      align-items: center;
      min-height: 44px;
      padding: 6px 12px;
      margin-top: 10px;
      font-size: 0.78rem;
      font-weight: 800;
      color: var(--coral-deep);
      background: #fff;
      border: 1px solid #ffc8ce;
      border-radius: 12px;
    }

    .parents__danger app-icon {
      width: 16px;
      height: 16px;
    }

    .parents__tags {
      display: flex;
      flex-wrap: wrap;
      gap: 5px;
      margin-top: 10px;
    }

    .parents__tags span {
      padding: 4px 8px;
      font-size: 0.75rem;
      font-weight: 900;
      color: var(--ink-soft);
      background: #fff;
      border: 1px solid rgba(51, 48, 77, 0.09);
      border-radius: 999px;
    }

    .parents__links {
      display: flex;
      flex-wrap: wrap;
      gap: 10px;
      margin-top: 12px;
    }

    .parents__links a {
      display: inline-flex;
      gap: 4px;
      align-items: center;
      min-height: 44px;
      padding-inline: 4px;
      font-size: 0.78rem;
      font-weight: 900;
      color: var(--sky-deep);
      text-decoration: underline;
      text-underline-offset: 3px;
    }

    .parents__links app-icon {
      width: 13px;
      height: 13px;
    }

    .parents__footer {
      display: flex;
      gap: 7px;
      align-items: center;
      justify-content: center;
      margin-top: 18px;
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--muted);
    }

    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }

    @keyframes panel-in {
      from {
        opacity: 0;
        transform: translateY(18px) scale(0.97);
      }
    }

    @media (max-width: 620px) {
      .parents__grid {
        grid-template-columns: 1fr;
      }

      .parents {
        max-height: 94dvh;
      }
    }
  `,
})
export class ParentsPanel {
  protected readonly settings = inject(SettingsStore);
  protected readonly pwa = inject(PwaService);
  protected readonly info = APP_INFO;

  private readonly audio = inject(AudioService);
  private readonly dialog = inject(DialogService);
  private readonly feedback = inject(FeedbackService);
  private readonly storage = inject(StorageService);
  private readonly galleryDatabase = inject(GalleryDatabase);
  private readonly reload = inject(PAGE_RELOAD);

  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private restoreFocus: HTMLElement | null = null;

  constructor() {
    effect((onCleanup) => {
      if (typeof document === 'undefined') {
        return;
      }

      const open = this.settings.parentsOpen();
      if (!open) {
        return;
      }

      this.pwa.checkForUpdate();
      this.restoreFocus ??=
        document.activeElement instanceof HTMLElement ? document.activeElement : null;
      queueMicrotask(() => focusInside(this.panel()?.nativeElement ?? null));

      const previous = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      onCleanup(() => {
        document.body.style.overflow = previous;

        const target = this.restoreFocus;
        this.restoreFocus = null;
        if (target?.isConnected) {
          target.focus();
        }
      });
    });
  }

  protected onKeyDown(event: KeyboardEvent): void {
    trapTabKey(event, this.panel()?.nativeElement ?? null);
  }

  protected async install(): Promise<void> {
    this.audio.play('tap');
    const outcome = await this.pwa.install();
    if (outcome === 'accepted') {
      this.feedback.showToast('App instalado!', '📲');
    }
  }

  protected async applyUpdate(): Promise<void> {
    this.audio.play('tap');
    const updated = await this.pwa.applyUpdate();
    if (!updated) {
      this.feedback.showToast('Não deu para atualizar agora', '🙈');
    }
  }

  @HostListener('document:keydown.escape')
  protected close(): void {
    // A confirmation dialog on top handles Escape itself; don't close both.
    if (!this.settings.parentsOpen() || this.dialog.request()) {
      return;
    }
    this.audio.play('tap');
    this.settings.closeParents();
  }

  protected async resetData(): Promise<void> {
    const confirmed = await this.dialog.confirm({
      title: 'Apagar tudo?',
      message:
        'Todos os desenhos, o quadro em andamento, o progresso das figuras e das atividades, as preferências e o cache offline serão apagados deste aparelho. Se estiver sem internet, o app só abre de novo quando a conexão voltar.',
      emoji: '🧹',
      confirmLabel: 'Apagar tudo',
      cancelLabel: 'Cancelar',
      danger: true,
    });

    if (!confirmed) {
      return;
    }

    this.storage.clearAppData();
    await Promise.allSettled([this.galleryDatabase.deleteDatabase(), this.pwa.clearOfflineData()]);
    this.reload();
  }
}
