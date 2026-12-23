import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { AudioService } from '../../../core/audio/audio.service';
import { PAINT_COLORS } from '../../../core/models/paint-color';
import { ColorPalette } from '../../../shared/color-palette/color-palette';
import { Icon, IconName } from '../../../shared/icon/icon';
import { BrushSize, DrawTool, STAMPS, StampOption } from '../models/drawing';
import { StudioStore } from '../state/studio.store';

interface ToolOption {
  readonly id: DrawTool;
  readonly label: string;
  readonly icon: IconName;
}

interface SizeOption {
  readonly id: BrushSize;
  readonly label: string;
  readonly dot: number;
}

const TOOLS: readonly ToolOption[] = [
  { id: 'brush', label: 'Pincel', icon: 'brush' },
  { id: 'rainbow', label: 'Arco-íris', icon: 'sparkles' },
  { id: 'stamp', label: 'Carimbo', icon: 'stamp' },
  { id: 'eraser', label: 'Borracha', icon: 'eraser' },
];

const SIZES: readonly SizeOption[] = [
  { id: 'small', label: 'Traço pequeno', dot: 8 },
  { id: 'medium', label: 'Traço médio', dot: 15 },
  { id: 'large', label: 'Traço grande', dot: 22 },
];

@Component({
  selector: 'app-paint-dock',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [ColorPalette, Icon],
  template: `
    <div class="dock">
      @if (store.stampPickerOpen()) {
        <div class="stamp-pop" role="group" aria-label="Escolha um carimbo">
          @for (stamp of stamps; track stamp.char) {
            <button
              type="button"
              class="stamp-btn"
              [class.stamp-btn--active]="store.stamp().char === stamp.char"
              [attr.aria-label]="stamp.name"
              [attr.aria-pressed]="store.stamp().char === stamp.char"
              (click)="chooseStamp(stamp)"
            >
              {{ stamp.char }}
            </button>
          }
        </div>
      }

      <app-color-palette
        [colors]="colors"
        [selected]="store.color()"
        (pick)="chooseColor($event)"
      />

      <div class="dock__row">
        <div class="tools" role="group" aria-label="Ferramentas de pintura">
          @for (tool of tools; track tool.id) {
            <button
              type="button"
              class="tool"
              [class.tool--active]="store.tool() === tool.id"
              [class.tool--brush]="tool.id === 'brush'"
              [class.tool--rainbow]="tool.id === 'rainbow'"
              [class.tool--stamp]="tool.id === 'stamp'"
              [class.tool--eraser]="tool.id === 'eraser'"
              [attr.aria-pressed]="store.tool() === tool.id"
              [attr.aria-label]="tool.label"
              (click)="chooseTool(tool.id)"
            >
              <app-icon [name]="tool.icon" />
              <span>{{ tool.label }}</span>
            </button>
          }

          <button
            type="button"
            class="tool tool--magic"
            aria-label="Limpar o quadro com mágica"
            title="Limpar o quadro com mágica"
            [disabled]="!store.hasArtwork() || clearing()"
            (click)="requestMagicClear()"
          >
            <app-icon name="wand" />
            <span>Limpar</span>
          </button>
        </div>

        <div class="sizes" role="group" aria-label="Tamanho do traço">
          @for (size of sizes; track size.id) {
            <button
              type="button"
              class="size"
              [class.size--active]="store.size() === size.id"
              [attr.aria-label]="size.label"
              [attr.aria-pressed]="store.size() === size.id"
              (click)="chooseSize(size.id)"
            >
              <span
                class="size__dot"
                [style.width.px]="size.dot"
                [style.height.px]="size.dot"
              ></span>
            </button>
          }
        </div>
      </div>
    </div>
  `,
  styles: `
    :host {
      display: block;
      width: min(100%, 1120px);
      margin-inline: auto;
    }

    .dock {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 8px;
      padding: 10px 14px calc(12px + env(safe-area-inset-bottom));
      background: rgba(255, 253, 249, 0.96);
      border: 2px solid rgba(51, 48, 77, 0.12);
      border-radius: 30px;
      box-shadow:
        0 10px 0 rgba(51, 48, 77, 0.08),
        0 24px 44px -26px rgba(51, 48, 77, 0.5);
      backdrop-filter: blur(12px);
    }

    .dock__row {
      display: grid;
      grid-template-columns: minmax(0, 1fr) auto;
      gap: 10px;
      align-items: center;
    }

    .tools {
      display: grid;
      grid-template-columns: repeat(5, minmax(0, 1fr));
      gap: 8px;
      min-width: 0;
    }

    .tool {
      display: flex;
      flex-direction: column;
      gap: 3px;
      align-items: center;
      justify-content: center;
      min-height: 58px;
      padding: 6px 4px;
      font-size: 0.75rem;
      font-weight: 800;
      color: var(--ink-soft);
      background: #fff;
      border: 2px solid rgba(51, 48, 77, 0.12);
      border-radius: 18px;
      box-shadow: 0 3px 0 rgba(51, 48, 77, 0.1);
      transition:
        transform 150ms var(--ease-bounce),
        box-shadow 150ms var(--ease-out),
        background-color 150ms ease;
    }

    .tool app-icon {
      width: 24px;
      height: 24px;
    }

    .tool span {
      line-height: 1.05;
    }

    .tool:active {
      transform: translateY(2px);
      box-shadow: 0 1px 0 rgba(51, 48, 77, 0.1);
    }

    .tool--active {
      color: var(--ink);
      border-color: var(--ink);
      box-shadow: 0 4px 0 rgba(51, 48, 77, 0.18);
      transform: translateY(-1px);
    }

    .tool--brush.tool--active {
      background: var(--sun);
    }
    .tool--rainbow.tool--active {
      background: var(--mint);
    }
    .tool--stamp.tool--active {
      background: var(--grape);
    }
    .tool--eraser.tool--active {
      background: var(--sky);
    }

    .tool--magic {
      color: var(--ink);
      background: linear-gradient(135deg, #fff1c9, #ffd9e0 55%, #d9ecff);
      border-color: rgba(51, 48, 77, 0.18);
    }

    .tool--magic app-icon {
      color: var(--grape-deep);
    }

    .tool--magic:disabled {
      opacity: 0.45;
      cursor: default;
      box-shadow: none;
      transform: none;
    }

    .sizes {
      display: flex;
      gap: 4px;
      align-items: center;
      justify-content: center;
      padding: 4px;
      background: rgba(51, 48, 77, 0.05);
      border-radius: 18px;
    }

    .size {
      display: grid;
      width: 44px;
      height: 44px;
      place-items: center;
      background: #fff;
      border: 2px solid transparent;
      border-radius: 13px;
      box-shadow: 0 2px 0 rgba(51, 48, 77, 0.08);
      transition:
        transform 140ms var(--ease-bounce),
        background-color 140ms ease;
    }

    .size:active {
      transform: scale(0.92);
    }

    .size--active {
      background: var(--cream-deep);
      border-color: var(--ink);
    }

    .size__dot {
      display: block;
      background: var(--ink);
      border-radius: 50%;
    }

    .stamp-pop {
      position: absolute;
      right: 14px;
      bottom: calc(100% + 10px);
      left: 14px;
      z-index: 5;
      display: grid;
      grid-template-columns: repeat(5, 1fr);
      gap: 6px;
      padding: 10px;
      background: var(--paper);
      border: 2px solid var(--ink);
      border-radius: 24px;
      box-shadow:
        0 8px 0 rgba(51, 48, 77, 0.14),
        0 20px 40px -18px rgba(51, 48, 77, 0.4);
      animation: stamp-in 220ms var(--ease-bounce) both;
    }

    .stamp-btn {
      display: grid;
      height: 50px;
      place-items: center;
      font-size: 1.6rem;
      background: var(--cream);
      border: 2px solid transparent;
      border-radius: 15px;
      transition:
        transform 140ms var(--ease-bounce),
        border-color 140ms ease;
    }

    .stamp-btn:hover {
      transform: scale(1.07);
    }

    .stamp-btn--active {
      background: var(--sun);
      border-color: var(--ink);
    }

    @keyframes stamp-in {
      from {
        opacity: 0;
        transform: translateY(10px) scale(0.96);
      }
    }

    @media (max-width: 640px) {
      .dock {
        gap: 4px;
        padding-inline: 10px;
        border-radius: 26px;
      }

      .dock__row {
        grid-template-columns: 1fr;
        gap: 6px;
      }

      .tools {
        gap: 4px;
      }

      .tool {
        min-height: 52px;
        padding-inline: 2px;
        font-size: 0.75rem;
      }

      .tool app-icon {
        width: 22px;
        height: 22px;
      }

      .sizes {
        justify-content: center;
      }
    }

    @media (max-height: 620px) and (orientation: landscape) {
      .dock {
        gap: 4px;
        height: 100%;
        padding-block: 6px;
        justify-content: center;
      }

      .dock__row {
        grid-template-columns: 1fr;
      }

      .tools {
        grid-template-columns: repeat(5, minmax(0, 1fr));
      }

      .tool {
        flex-direction: row;
        gap: 6px;
        min-height: 44px;
        font-size: 0.8rem;
      }

      .tool span {
        display: none;
      }

      .sizes {
        justify-content: center;
      }

      .stamp-pop {
        top: 50%;
        right: auto;
        bottom: auto;
        left: 50%;
        width: min(300px, calc(100vw - 24px));
        grid-template-columns: repeat(5, 1fr);
        translate: -50% -50%;
      }

      .stamp-btn {
        height: 44px;
        font-size: 1.35rem;
      }
    }
  `,
})
export class PaintDock {
  protected readonly store = inject(StudioStore);
  private readonly audio = inject(AudioService);

  readonly clearing = input<boolean>(false);
  readonly clear = output<void>();

  protected readonly colors = PAINT_COLORS;
  protected readonly tools = TOOLS;
  protected readonly sizes = SIZES;
  protected readonly stamps = STAMPS;

  protected requestMagicClear(): void {
    if (!this.store.hasArtwork() || this.clearing()) {
      return;
    }
    this.clear.emit();
  }

  protected chooseTool(tool: DrawTool): void {
    this.audio.play('select');
    if (tool === 'stamp') {
      this.store.toggleStampPicker();
      return;
    }
    this.store.setTool(tool);
  }

  protected chooseColor(color: string): void {
    this.audio.play('select');
    this.store.setColor(color);
  }

  protected chooseSize(size: BrushSize): void {
    this.audio.play('tap');
    this.store.setSize(size);
  }

  protected chooseStamp(stamp: StampOption): void {
    this.audio.play('stamp');
    this.store.setStamp(stamp);
  }
}
