export interface PaintColor {
  /** Friendly name used by screen readers and parents. */
  readonly name: string;
  readonly value: string;
}

/** A bright, high-contrast palette that works on cheap phone screens too. */
export const PAINT_COLORS: readonly PaintColor[] = [
  { name: 'Vermelho', value: '#ff5d6c' },
  { name: 'Laranja', value: '#ff9f43' },
  { name: 'Amarelo', value: '#ffd166' },
  { name: 'Verde', value: '#5dd66f' },
  { name: 'Verde-água', value: '#32d6b3' },
  { name: 'Azul', value: '#4d9bff' },
  { name: 'Azul-escuro', value: '#4267d8' },
  { name: 'Roxo', value: '#9b7bf7' },
  { name: 'Rosa', value: '#ff8fcf' },
  { name: 'Marrom', value: '#a9714b' },
  { name: 'Preto', value: '#33304d' },
  { name: 'Branco', value: '#ffffff' },
];

export const WHITE = '#ffffff';
