import {
  ChangeDetectionStrategy,
  Component,
  effect,
  ElementRef,
  inject,
  input,
} from '@angular/core';
import { StickerKind, stickerSvg } from '../data/stickers';

/** Inline authored SVG preview used by the sticker tray. */
@Component({
  selector: 'app-sticker-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: '',
  host: { '[attr.aria-hidden]': '"true"' },
  styles: `
    :host {
      display: block;
    }
  `,
})
export class StickerIcon {
  readonly kind = input.required<StickerKind>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  constructor() {
    effect(() => {
      const kind = this.kind();
      const host = this.host.nativeElement;
      const holder = document.createElement('div');
      // Authored, bundled sticker artwork — never user input.
      holder.innerHTML = stickerSvg(kind);
      const svg = holder.firstElementChild;
      if (svg) {
        svg.setAttribute('width', '100%');
        svg.setAttribute('height', '100%');
      }
      host.replaceChildren(...Array.from(holder.childNodes));
    });
  }
}
