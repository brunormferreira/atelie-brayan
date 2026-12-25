import { ChangeDetectionStrategy, Component } from '@angular/core';

/** The palette mascot, shared by the home hero and the offline screen. */
@Component({
  selector: 'app-mascot',
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <svg viewBox="0 0 360 340" aria-hidden="true">
      <defs>
        <linearGradient id="palette-body" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fffefb" />
          <stop offset="1" stop-color="#fff0d4" />
        </linearGradient>
      </defs>

      <ellipse cx="178" cy="312" rx="112" ry="15" fill="#e7d3b5" opacity=".55" />

      <g transform="rotate(26 288 246)">
        <rect
          x="276"
          y="192"
          width="18"
          height="96"
          rx="9"
          fill="#ffd166"
          stroke="#33304d"
          stroke-width="6"
        />
        <rect
          x="272"
          y="280"
          width="26"
          height="28"
          rx="4"
          fill="#c3ccda"
          stroke="#33304d"
          stroke-width="5"
        />
        <path
          d="M271 306h28l-7 30h-14Z"
          fill="#63a4ff"
          stroke="#33304d"
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M277 318c4 6 8 9 12 9"
          fill="none"
          stroke="#33304d"
          stroke-width="3.5"
          stroke-linecap="round"
          opacity=".45"
        />
      </g>

      <path
        d="M176 36c82 0 144 55 144 126 0 50-36 73-71 84-17 5-25 17-25 32 0 13 8 21 8 34 0 22-19 35-42 35-80 0-154-67-154-176C36 90 94 36 176 36Z"
        fill="url(#palette-body)"
        stroke="#33304d"
        stroke-width="8"
        stroke-linejoin="round"
      />

      <g stroke="#33304d" stroke-width="4">
        <circle cx="96" cy="102" r="20" fill="#ff7a7a" />
        <circle cx="152" cy="74" r="19" fill="#ffd166" />
        <circle cx="212" cy="82" r="19" fill="#63a4ff" />
        <circle cx="262" cy="118" r="19" fill="#4ed6b8" />
        <circle cx="276" cy="176" r="19" fill="#a78bfa" />
      </g>

      <ellipse cx="92" cy="188" rx="29" ry="42" fill="#fff7ec" stroke="#33304d" stroke-width="8" />

      <ellipse cx="146" cy="188" rx="12" ry="14" fill="#33304d" />
      <ellipse cx="212" cy="188" rx="12" ry="14" fill="#33304d" />
      <circle cx="142" cy="183" r="4" fill="#fff" />
      <circle cx="208" cy="183" r="4" fill="#fff" />

      <path
        d="M152 224c8 13 19 19 33 19s25-6 33-19"
        fill="none"
        stroke="#33304d"
        stroke-width="8"
        stroke-linecap="round"
      />

      <circle cx="122" cy="219" r="11" fill="#ffb3c1" opacity=".85" />
      <circle cx="238" cy="219" r="11" fill="#ffb3c1" opacity=".85" />

      <g fill="none" stroke="#33304d" stroke-width="5" stroke-linecap="round">
        <path d="M236 236c4 10 4 20 0 30" opacity=".18" />
      </g>

      <g aria-hidden="true">
        <path
          d="M292 72l6 13 14 2-10 9 3 14-13-7-12 7 2-14-9-9 14-2Z"
          fill="#ffe08a"
          stroke="#33304d"
          stroke-width="5"
          stroke-linejoin="round"
        />
        <path
          d="M62 68l4 9 10 1-8 7 2 10-8-5-8 5 2-10-8-7 10-1Z"
          fill="#ffd1dc"
          stroke="#33304d"
          stroke-width="4"
          stroke-linejoin="round"
        />
        <circle cx="322" cy="130" r="7" fill="#4ed6b8" />
        <circle cx="44" cy="152" r="5" fill="#63a4ff" />
        <circle cx="82" cy="286" r="8" fill="#ffd166" />
      </g>
    </svg>
  `,
  styles: `
    :host {
      display: block;
    }

    svg {
      width: 100%;
      height: auto;
    }
  `,
})
export class Mascot {}
