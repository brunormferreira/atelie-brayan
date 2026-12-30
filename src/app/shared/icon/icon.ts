import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export type IconName =
  | 'home'
  | 'brush'
  | 'palette'
  | 'frame'
  | 'shapes'
  | 'heart'
  | 'volume'
  | 'volumeOff'
  | 'undo'
  | 'redo'
  | 'trash'
  | 'save'
  | 'eraser'
  | 'sparkles'
  | 'stamp'
  | 'close'
  | 'arrowLeft'
  | 'arrowRight'
  | 'check'
  | 'download'
  | 'wand'
  | 'image'
  | 'info'
  | 'star'
  | 'smile'
  | 'plus'
  | 'minus'
  | 'rotate'
  | 'external';

/**
 * Tiny hand-drawn line icon set. Keeping the icons inline means zero extra
 * requests and consistent stroke styling everywhere.
 */
@Component({
  selector: 'app-icon',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      @switch (name()) {
        @case ('home') {
          <path d="M3 10.7 12 3l9 7.7" />
          <path d="M5.2 9.4V21h13.6V9.4" />
          <path d="M9.7 21v-6h4.6v6" />
        }
        @case ('brush') {
          <path d="M9.1 11.9 17.2 3.8a2.8 2.8 0 0 1 4 4l-8.1 8.1" />
          <path
            d="M7.1 14.9a3 3 0 0 0-3 3c0 1.3-2.5 1.5-2 2 1 1.1 2.5 2 4 2a4 4 0 0 0 4-4 3 3 0 0 0-3-3Z"
          />
        }
        @case ('palette') {
          <path
            d="M12 3a9 9 0 1 0 0 18c1.3 0 2-.8 2-1.8 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.4 0-1 .8-1.9 1.9-1.9h1.6a4.7 4.7 0 0 0 4.7-4.7C21 5.6 17 3 12 3Z"
          />
          <circle cx="7.4" cy="11" r="1" fill="currentColor" stroke="none" />
          <circle cx="9.4" cy="6.9" r="1" fill="currentColor" stroke="none" />
          <circle cx="14" cy="6.4" r="1" fill="currentColor" stroke="none" />
          <circle cx="17.2" cy="9.6" r="1" fill="currentColor" stroke="none" />
        }
        @case ('frame') {
          <rect x="3" y="4" width="18" height="16" rx="2.5" />
          <circle cx="8.8" cy="9.2" r="1.5" />
          <path d="m4 17 4.9-4.9 3.7 3.7 2.9-2.9L20 17.4" />
        }
        @case ('shapes') {
          <rect x="4" y="4" width="6.2" height="6.2" rx="1.4" />
          <circle cx="16.2" cy="7.1" r="3.1" />
          <path d="m7.2 13.6 3.7 6.4-7.4 0 3.7-6.4Z" />
          <rect x="13.4" y="13.4" width="6.6" height="6.6" rx="1.4" />
        }
        @case ('heart') {
          <path
            d="M12 20.3S4.4 15.6 4.4 10a4.6 4.6 0 0 1 7.6-3.4A4.6 4.6 0 0 1 19.6 10c0 5.6-7.6 10.3-7.6 10.3Z"
          />
        }
        @case ('volume') {
          <path d="M4 9.4v5.2h3.6l4.7 3.9V5.5L7.6 9.4H4Z" />
          <path d="M15.6 9.2a4 4 0 0 1 0 5.6" />
          <path d="M18.3 6.5a7.6 7.6 0 0 1 0 11" />
        }
        @case ('volumeOff') {
          <path d="M4 9.4v5.2h3.6l4.7 3.9V5.5L7.6 9.4H4Z" />
          <path d="m16 9.5 5 5" />
          <path d="m21 9.5-5 5" />
        }
        @case ('undo') {
          <path d="M8.8 6.4 4 11.2l4.8 4.8" />
          <path d="M4 11.2h9.4a5.8 5.8 0 0 1 5.8 5.8v1.4" />
        }
        @case ('redo') {
          <path d="m15.2 6.4 4.8 4.8-4.8 4.8" />
          <path d="M20 11.2h-9.4A5.8 5.8 0 0 0 4.8 17v1.4" />
        }
        @case ('trash') {
          <path d="M4 7h16" />
          <path d="M9.7 11v6M14.3 11v6" />
          <path d="m6.2 7 .9 13h9.8l.9-13" />
          <path d="M9 7V4.2h6V7" />
        }
        @case ('save') {
          <path d="M5 4h10.6L19 7.4V20H5V4Z" />
          <path d="M8.3 4v4.7h6.4V4" />
          <path d="M8.3 20v-6.2h7.4V20" />
        }
        @case ('eraser') {
          <path d="m3.8 16.4 8.9-8.9a2 2 0 0 1 2.8 0l3 3a2 2 0 0 1 0 2.8l-6.2 6.2H8l-4.2-3.1Z" />
          <path d="m12.8 7.4 5.8 5.8" />
          <path d="M13.2 20h6.8" />
        }
        @case ('sparkles') {
          <path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
          <path d="m19 15.8.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9.9-2.2Z" />
        }
        @case ('stamp') {
          <circle cx="12" cy="12" r="8.3" />
          <path d="m12 7.6 1.3 2.7 3 .4-2.2 2.1.6 3-2.7-1.4-2.6 1.4.5-3-2.2-2.1 3-.4L12 7.6Z" />
        }
        @case ('close') {
          <path d="m6.2 6.2 11.6 11.6" />
          <path d="M17.8 6.2 6.2 17.8" />
        }
        @case ('arrowLeft') {
          <path d="M19 12H5" />
          <path d="m11 6-6 6 6 6" />
        }
        @case ('arrowRight') {
          <path d="M5 12h14" />
          <path d="m13 6 6 6-6 6" />
        }
        @case ('check') {
          <path d="m4.8 12.3 4.6 4.6L19.2 6.8" />
        }
        @case ('download') {
          <path d="M12 4v10" />
          <path d="m8 10.2 4 4 4-4" />
          <path d="M4.2 19.5h15.6" />
        }
        @case ('wand') {
          <path d="m4 20 10.2-10.2" />
          <path d="m12 3.4.9 2.2 2.2.9-2.2.9-.9 2.2-.9-2.2-2.2-.9 2.2-.9L12 3.4Z" />
          <path d="m18.4 11.6.6 1.5 1.5.6-1.5.6-.6 1.5-.6-1.5-1.5-.6 1.5-.6.6-1.5Z" />
        }
        @case ('image') {
          <rect x="3" y="4.5" width="18" height="15" rx="2.5" />
          <circle cx="8.6" cy="9.4" r="1.4" />
          <path d="m4 17.2 4.7-4.7 3.6 3.6 3-3 4.7 4.7" />
        }
        @case ('info') {
          <circle cx="12" cy="12" r="8.6" />
          <path d="M12 11v5.3" />
          <path d="M12 7.8h.01" />
        }
        @case ('star') {
          <path
            d="m12 3.4 2.6 5.4 5.9.8-4.3 4.2 1 5.9-5.2-2.8-5.2 2.8 1-5.9-4.3-4.2 5.9-.8L12 3.4Z"
          />
        }
        @case ('smile') {
          <circle cx="12" cy="12" r="8.6" />
          <path d="M8.2 14c1 1.5 2.3 2.2 3.8 2.2s2.8-.7 3.8-2.2" />
          <path d="M9.2 9.4h.01M14.8 9.4h.01" />
        }
        @case ('plus') {
          <path d="M12 5v14" />
          <path d="M5 12h14" />
        }
        @case ('minus') {
          <path d="M5 12h14" />
        }
        @case ('rotate') {
          <path d="M20 5v5h-5" />
          <path d="M19.4 13a8 8 0 1 1-2.2-6.4L20 10" />
        }
        @case ('external') {
          <path d="M14 4h6v6" />
          <path d="M20 4 11 13" />
          <path d="M18 14.5V20H4V6h5.5" />
        }
      }
    </svg>
  `,
  styles: `
    :host {
      display: inline-flex;
      width: 24px;
      height: 24px;
    }

    svg {
      width: 100%;
      height: 100%;
    }
  `,
})
export class Icon {
  readonly name = input.required<IconName>();
}
