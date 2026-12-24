import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  HostListener,
  inject,
  viewChild,
} from '@angular/core';
import { focusInside, trapTabKey } from '../utils/focus';
import { AudioService } from '../audio/audio.service';
import { DialogService } from './dialog.service';

@Component({
  selector: 'app-confirm-dialog',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    @if (dialog.request(); as request) {
      <div class="scrim">
        <button
          type="button"
          class="scrim__backdrop"
          aria-label="Fechar"
          (click)="choose(false)"
        ></button>
        <div
          class="dialog"
          #panel
          tabindex="-1"
          role="alertdialog"
          aria-modal="true"
          [attr.aria-label]="request.title"
          (keydown)="onKeyDown($event)"
        >
          <span class="dialog__emoji" aria-hidden="true">{{ request.emoji ?? '🤔' }}</span>
          <h2>{{ request.title }}</h2>
          <p>{{ request.message }}</p>

          <div class="dialog__actions">
            <button type="button" class="btn btn--ghost" (click)="choose(false)">
              {{ request.cancelLabel ?? 'Voltar' }}
            </button>
            <button
              type="button"
              class="btn"
              [class.btn--coral]="request.danger"
              [class.btn--mint]="!request.danger"
              (click)="choose(true)"
            >
              {{ request.confirmLabel ?? 'Sim!' }}
            </button>
          </div>
        </div>
      </div>
    }
  `,
  styles: `
    .scrim {
      position: fixed;
      inset: 0;
      z-index: 130;
      display: grid;
      place-items: center;
      padding: max(20px, env(safe-area-inset-top)) max(20px, env(safe-area-inset-right))
        max(20px, env(safe-area-inset-bottom)) max(20px, env(safe-area-inset-left));
      background: rgba(51, 48, 77, 0.48);
      backdrop-filter: blur(5px);
      animation: fade-in 180ms ease both;
    }

    .scrim__backdrop {
      position: absolute;
      inset: 0;
      padding: 0;
      background: transparent;
      border: 0;
    }

    .dialog {
      position: relative;
      z-index: 1;
      display: flex;
      flex-direction: column;
      gap: 10px;
      align-items: center;
      width: min(100%, 430px);
      padding: 28px 26px 24px;
      text-align: center;
      background: var(--paper);
      border: 3px solid var(--ink);
      border-radius: 32px;
      box-shadow:
        0 14px 0 rgba(51, 48, 77, 0.18),
        0 40px 80px -30px rgba(51, 48, 77, 0.6);
      animation: dialog-in 320ms var(--ease-bounce) both;
    }

    .dialog__emoji {
      font-size: 3.2rem;
      line-height: 1;
    }

    h2 {
      font-size: 1.7rem;
    }

    p {
      max-width: 32ch;
      font-size: 1rem;
      font-weight: 600;
      color: var(--muted);
    }

    .dialog__actions {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 10px;
      width: 100%;
      margin-top: 12px;
    }

    .dialog__actions .btn {
      min-height: 58px;
      padding-inline: 12px;
      font-size: 1.05rem;
    }

    @keyframes fade-in {
      from {
        opacity: 0;
      }
    }

    @keyframes dialog-in {
      from {
        opacity: 0;
        transform: translateY(18px) scale(0.92);
      }
      to {
        opacity: 1;
        transform: none;
      }
    }
  `,
})
export class ConfirmDialog {
  protected readonly dialog = inject(DialogService);
  private readonly audio = inject(AudioService);

  private readonly panel = viewChild<ElementRef<HTMLElement>>('panel');
  private restoreFocus: HTMLElement | null = null;

  constructor() {
    effect(() => {
      const open = Boolean(this.dialog.request());

      if (open) {
        this.restoreFocus ??=
          document.activeElement instanceof HTMLElement ? document.activeElement : null;
        queueMicrotask(() => focusInside(this.panel()?.nativeElement ?? null));
        return;
      }

      if (this.restoreFocus) {
        const target = this.restoreFocus;
        this.restoreFocus = null;
        if (target.isConnected) {
          target.focus();
        }
      }
    });
  }

  @HostListener('document:keydown.escape', ['$event'])
  protected cancel(event?: Event): void {
    if (!this.dialog.request()) {
      return;
    }

    // Close only the topmost layer: keep page-level Escape handlers from
    // also closing a lightbox or the parents panel underneath.
    event?.stopImmediatePropagation();
    this.choose(false);
  }

  protected onKeyDown(event: KeyboardEvent): void {
    trapTabKey(event, this.panel()?.nativeElement ?? null);
  }

  protected choose(confirmed: boolean): void {
    this.audio.play(confirmed ? 'select' : 'tap');
    this.dialog.resolve(confirmed);
  }
}
