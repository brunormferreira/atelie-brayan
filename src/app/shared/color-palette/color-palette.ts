import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { PaintColor } from '../../core/models/paint-color';

@Component({
  selector: 'app-color-palette',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="swatches" role="group" aria-label="Escolha uma cor">
      @for (color of colors(); track color.value) {
        <button
          type="button"
          class="swatch"
          [style.--swatch]="color.value"
          [attr.aria-label]="color.name"
          [attr.aria-pressed]="color.value === selected()"
          (click)="pick.emit(color.value)"
        ></button>
      }
    </div>
  `,
  styles: `
    :host {
      display: block;
      min-width: 0;
    }
  `,
})
export class ColorPalette {
  readonly colors = input.required<readonly PaintColor[]>();
  readonly selected = input.required<string>();
  readonly pick = output<string>();
}
