import { Point } from '../../../core/models/geometry';

export type { Point };

export type DrawTool = 'brush' | 'rainbow' | 'eraser' | 'stamp';
export type BrushSize = 'small' | 'medium' | 'large';

export interface Stroke {
  readonly id: string;
  readonly tool: DrawTool;
  /** CSS color for regular brushes. Rainbow ignores it and derives its hues. */
  readonly color: string;
  /** Width normalized against the smallest canvas dimension (0–1). */
  readonly width: number;
  /** Points are normalized 0–1, so resizing never distorts the artwork. */
  readonly points: readonly Point[];
  readonly hue?: number;
  readonly stamp?: string;
  readonly rotation?: number;
}

export interface StampOption {
  readonly char: string;
  readonly name: string;
}

export const BRUSH_SIZES: Record<BrushSize, number> = {
  small: 0.012,
  medium: 0.022,
  large: 0.036,
};

export const STAMP_SIZES: Record<BrushSize, number> = {
  small: 0.1,
  medium: 0.15,
  large: 0.21,
};

export const STAMPS: readonly StampOption[] = [
  { char: '⭐', name: 'Estrela' },
  { char: '❤️', name: 'Coração' },
  { char: '🦋', name: 'Borboleta' },
  { char: '🌸', name: 'Flor' },
  { char: '🐟', name: 'Peixinho' },
  { char: '🚀', name: 'Foguete' },
  { char: '🍓', name: 'Morango' },
  { char: '🌈', name: 'Arco-íris' },
  { char: '🐱', name: 'Gatinho' },
  { char: '⚽', name: 'Bola' },
];
