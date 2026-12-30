import { PAINT_COLORS } from '../../../core/models/paint-color';

export type StickerKind =
  'olhos' | 'sorriso' | 'chapeu' | 'coroa' | 'estrela' | 'balao' | 'coracao' | 'flor';

export interface StickerDesign {
  readonly kind: StickerKind;
  readonly name: string;
  /** Primary color used when the sticker is first placed. */
  readonly defaultColor: string;
  /**
   * Inner SVG markup drawn in a 100 x 100 box. Primary shapes use
   * `currentColor`, so the child can recolor the sticker with the palette.
   */
  readonly art: string;
}

export interface PlacedSticker {
  readonly id: string;
  readonly kind: StickerKind;
  /** Center in artwork units (the figures use a 400 x 400 viewBox). */
  readonly x: number;
  readonly y: number;
  /** Base size is 100 artwork units, so 1 means 25% of the figure. */
  readonly scale: number;
  /** Rotation in degrees around the center. */
  readonly rotation: number;
  readonly color: string;
}

/** The authored artwork grid shared by all coloring pages. */
export const STICKER_BOX = 400;
export const STICKER_MIN_SCALE = 0.6;
export const STICKER_MAX_SCALE = 2.4;
export const STICKER_SCALE_STEP = 0.2;
export const STICKER_ROTATE_STEP = 15;
export const STICKER_NUDGE = 10;
export const STICKER_LIMIT = 24;
/** Keeps the sticker's center far enough inside the paper to be reachable. */
export const STICKER_MARGIN = 14;

/** Colors a child can cycle through; white would hide the sticker. */
export const STICKER_COLORS: readonly string[] = PAINT_COLORS.filter(
  (color) => color.value.toLowerCase() !== '#ffffff',
).map((color) => color.value);

export const STICKER_DESIGNS: readonly StickerDesign[] = [
  {
    kind: 'olhos',
    name: 'Olhos',
    defaultColor: '#4d9bff',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <ellipse cx="30" cy="52" rx="20" ry="24" fill="#ffffff" />
        <ellipse cx="70" cy="52" rx="20" ry="24" fill="#ffffff" />
        <circle cx="32" cy="55" r="10" fill="currentColor" />
        <circle cx="68" cy="55" r="10" fill="currentColor" />
        <circle cx="32" cy="55" r="4.5" fill="#33304d" stroke="none" />
        <circle cx="68" cy="55" r="4.5" fill="#33304d" stroke="none" />
        <circle cx="28.5" cy="51" r="3" fill="#ffffff" stroke="none" />
        <circle cx="64.5" cy="51" r="3" fill="#ffffff" stroke="none" />
      </g>
    `,
  },
  {
    kind: 'sorriso',
    name: 'Sorriso',
    defaultColor: '#ff5d6c',
    art: `
      <g stroke="#33304d" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M18 38c10 10 54 10 64 0-3 28-15 42-32 42S21 66 18 38Z"
          fill="currentColor"
          stroke-width="4.5"
        />
        <path d="M25 45c13 4 37 4 50 0" fill="none" stroke="#ffffff" stroke-width="4" />
      </g>
    `,
  },
  {
    kind: 'chapeu',
    name: 'Chapéu',
    defaultColor: '#9b7bf7',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 12 83 78H17L50 12Z" fill="currentColor" />
        <path
          d="M36 42c9 4 19 4 28 0M28 60c13 6 31 6 44 0"
          fill="none"
          stroke="#ffffff"
          stroke-width="5"
        />
        <circle cx="50" cy="10" r="7" fill="#ffd166" />
        <path d="M13 81h74" fill="none" />
      </g>
    `,
  },
  {
    kind: 'coroa',
    name: 'Coroa',
    defaultColor: '#ffd166',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M14 72 10 28l22 18L50 14l18 32 22-18-4 44H14Z"
          fill="currentColor"
        />
        <path d="M16 72h68v13H16Z" fill="currentColor" />
        <circle cx="50" cy="79" r="4.5" fill="#ff5d6c" stroke-width="3" />
        <circle cx="32" cy="79" r="3.5" fill="#4d9bff" stroke-width="3" />
        <circle cx="68" cy="79" r="3.5" fill="#5dd66f" stroke-width="3" />
        <circle cx="50" cy="14" r="5" fill="currentColor" stroke-width="3.5" />
      </g>
    `,
  },
  {
    kind: 'estrela',
    name: 'Estrela',
    defaultColor: '#ffd166',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="m50 9 12.2 24.7 27.3 4-19.8 19.2 4.7 27.2L50 70.9 25.6 84.1l4.7-27.2L10.5 37.7l27.3-4L50 9Z"
          fill="currentColor"
        />
        <path
          d="M35 32c3-4 6-7 9-9"
          fill="none"
          stroke="#ffffff"
          stroke-width="5"
          opacity="0.85"
        />
      </g>
    `,
  },
  {
    kind: 'balao',
    name: 'Balão',
    defaultColor: '#ff8fcf',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M50 9c-18 0-31 14-31 33 0 15 9 27 21 32l10 5 10-5c12-5 21-17 21-32 0-19-13-33-31-33Z"
          fill="currentColor"
        />
        <path d="M50 79c0 6 8 10 8 16" fill="none" stroke-width="4" />
        <path d="m50 78 7 8-7 6-7-6 7-8Z" fill="currentColor" stroke-width="4" />
        <path
          d="M33 32c2-7 7-12 13-14"
          fill="none"
          stroke="#ffffff"
          stroke-width="5"
          opacity="0.9"
        />
      </g>
    `,
  },
  {
    kind: 'coracao',
    name: 'Coração',
    defaultColor: '#ff5d6c',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path
          d="M50 86S12 62 12 34c0-12 9-21 21-21 8 0 14 4 17 10 3-6 9-10 17-10 12 0 21 9 21 21 0 28-38 52-38 52Z"
          fill="currentColor"
        />
        <path
          d="M27 28c4-5 10-6 15-3"
          fill="none"
          stroke="#ffffff"
          stroke-width="5"
          opacity="0.9"
        />
      </g>
    `,
  },
  {
    kind: 'flor',
    name: 'Flor',
    defaultColor: '#ff8fcf',
    art: `
      <g stroke="#33304d" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">
        <path d="M50 50c0 14 0 25-2 35" fill="none" stroke-width="7" />
        <path d="M50 50c0 14 0 25-2 35" fill="none" stroke="#5dd66f" stroke-width="4" />
        <path d="M48 73c-10-1-16 4-18 11 10 1 16-3 18-11Z" fill="#5dd66f" stroke-width="4" />
        <circle cx="50" cy="23" r="13" fill="currentColor" />
        <circle cx="65" cy="34" r="13" fill="currentColor" />
        <circle cx="59" cy="51" r="13" fill="currentColor" />
        <circle cx="41" cy="51" r="13" fill="currentColor" />
        <circle cx="35" cy="34" r="13" fill="currentColor" />
        <circle cx="50" cy="39" r="11" fill="#ffd166" />
      </g>
    `,
  },
];

const DESIGNS_BY_KIND = new Map(STICKER_DESIGNS.map((design) => [design.kind, design]));
const COLOR_PATTERN = /^#[0-9a-f]{6}$/i;

export function findStickerDesign(kind: string): StickerDesign | undefined {
  return DESIGNS_BY_KIND.get(kind as StickerKind);
}

export function isStickerKind(value: unknown): value is StickerKind {
  return typeof value === 'string' && DESIGNS_BY_KIND.has(value as StickerKind);
}

/** Full inline SVG used by tray previews. */
export function stickerSvg(kind: StickerKind): string {
  const design = DESIGNS_BY_KIND.get(kind);
  if (!design) {
    return '';
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true" focusable="false">${design.art}</svg>`;
}

export function isHexColor(value: unknown): value is string {
  return typeof value === 'string' && COLOR_PATTERN.test(value);
}

export function sanitizeStickerColor(value: unknown, fallback: string): string {
  return isHexColor(value) ? value.toLowerCase() : fallback;
}

export function clampStickerPosition(value: number): number {
  if (!Number.isFinite(value)) {
    return STICKER_BOX / 2;
  }
  return Math.min(STICKER_BOX - STICKER_MARGIN, Math.max(STICKER_MARGIN, Math.round(value)));
}

export function clampStickerScale(value: number): number {
  if (!Number.isFinite(value)) {
    return 1;
  }
  const bounded = Math.min(STICKER_MAX_SCALE, Math.max(STICKER_MIN_SCALE, value));
  return Math.round(bounded * 100) / 100;
}

export function normalizeRotation(value: number): number {
  if (!Number.isFinite(value)) {
    return 0;
  }
  const normalized = value % 360;
  return normalized < 0 ? normalized + 360 : normalized;
}

/** Next palette color, wrapping around. */
export function nextStickerColor(current: string): string {
  const index = STICKER_COLORS.findIndex((color) => color.toLowerCase() === current.toLowerCase());
  return STICKER_COLORS[(index + 1) % STICKER_COLORS.length] ?? STICKER_COLORS[0] ?? '#ffd166';
}

/** Restores a persisted sticker, rejecting corrupted records. */
export function sanitizeSticker(value: unknown): PlacedSticker | null {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return null;
  }

  const candidate = value as Partial<Record<keyof PlacedSticker, unknown>>;
  if (typeof candidate.id !== 'string' || candidate.id.length === 0 || candidate.id.length > 80) {
    return null;
  }
  if (!isStickerKind(candidate.kind)) {
    return null;
  }
  if (
    typeof candidate.x !== 'number' ||
    !Number.isFinite(candidate.x) ||
    typeof candidate.y !== 'number' ||
    !Number.isFinite(candidate.y) ||
    typeof candidate.scale !== 'number' ||
    !Number.isFinite(candidate.scale) ||
    typeof candidate.rotation !== 'number' ||
    !Number.isFinite(candidate.rotation)
  ) {
    return null;
  }

  const design = DESIGNS_BY_KIND.get(candidate.kind);
  if (!design) {
    return null;
  }

  return {
    id: candidate.id,
    kind: candidate.kind,
    x: clampStickerPosition(candidate.x),
    y: clampStickerPosition(candidate.y),
    scale: clampStickerScale(candidate.scale),
    rotation: normalizeRotation(candidate.rotation),
    color: sanitizeStickerColor(candidate.color, design.defaultColor),
  };
}
