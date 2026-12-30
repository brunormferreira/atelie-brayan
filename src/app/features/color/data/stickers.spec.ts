import {
  clampStickerPosition,
  clampStickerScale,
  findStickerDesign,
  isHexColor,
  isStickerKind,
  nextStickerColor,
  normalizeRotation,
  sanitizeSticker,
  sanitizeStickerColor,
  STICKER_BOX,
  STICKER_COLORS,
  STICKER_DESIGNS,
  STICKER_MARGIN,
  STICKER_MAX_SCALE,
  STICKER_MIN_SCALE,
  stickerSvg,
  StickerKind,
} from './stickers';

describe('sticker catalog', () => {
  it('ships eight unique authored designs that can be recolored', () => {
    expect(STICKER_DESIGNS).toHaveLength(8);
    expect(new Set(STICKER_DESIGNS.map((design) => design.kind)).size).toBe(8);
    expect(STICKER_DESIGNS.map((design) => design.kind)).toEqual([
      'olhos',
      'sorriso',
      'chapeu',
      'coroa',
      'estrela',
      'balao',
      'coracao',
      'flor',
    ]);

    for (const design of STICKER_DESIGNS) {
      expect(design.name.length).toBeGreaterThan(1);
      expect(isHexColor(design.defaultColor)).toBe(true);
      expect(design.art).toContain('currentColor');
      expect(design.art).not.toMatch(/<script|on\w+=|href=|xlink:href=/i);
    }
  });

  it('provides tray previews in a square 100x100 viewBox', () => {
    for (const design of STICKER_DESIGNS) {
      const svg = stickerSvg(design.kind);
      expect(svg).toContain('viewBox="0 0 100 100"');
      expect(svg).toContain('aria-hidden="true"');
      expect(svg).toContain(design.art.trim());
    }

    expect(stickerSvg('desconhecido' as StickerKind)).toBe('');
  });

  it('recognizes valid kinds and finds designs by kind', () => {
    expect(isStickerKind('estrela')).toBe(true);
    expect(isStickerKind('foguete')).toBe(false);
    expect(isStickerKind(42)).toBe(false);
    expect(findStickerDesign('coroa')?.name).toBe('Coroa');
    expect(findStickerDesign('nada')).toBeUndefined();
  });

  it('cycles through palette colors without ever offering white', () => {
    expect(STICKER_COLORS).toHaveLength(11);
    expect(STICKER_COLORS).not.toContain('#ffffff');
    expect(nextStickerColor('#ff5d6c')).toBe('#ff9f43');
    expect(nextStickerColor('#33304d')).toBe('#ff5d6c');
    expect(nextStickerColor('#ffffff')).toBe('#ff5d6c');
    expect(nextStickerColor('#123456')).toBe('#ff5d6c');
  });
});

describe('sticker helpers', () => {
  it('validates colors and falls back safely', () => {
    expect(isHexColor('#FF5D6C')).toBe(true);
    expect(isHexColor('#fff')).toBe(false);
    expect(isHexColor('red')).toBe(false);
    expect(isHexColor(null)).toBe(false);
    expect(sanitizeStickerColor('#AABBCC', '#ffd166')).toBe('#aabbcc');
    expect(sanitizeStickerColor('javascript:alert(1)', '#ffd166')).toBe('#ffd166');
    expect(sanitizeStickerColor(undefined, '#ffd166')).toBe('#ffd166');
  });

  it('keeps sticker centers reachable inside the artwork box', () => {
    expect(clampStickerPosition(-100)).toBe(STICKER_MARGIN);
    expect(clampStickerPosition(500)).toBe(STICKER_BOX - STICKER_MARGIN);
    expect(clampStickerPosition(123.6)).toBe(124);
    expect(clampStickerPosition(Number.NaN)).toBe(STICKER_BOX / 2);
  });

  it('clamps scale and normalizes rotation around the circle', () => {
    expect(clampStickerScale(0.1)).toBe(STICKER_MIN_SCALE);
    expect(clampStickerScale(9)).toBe(STICKER_MAX_SCALE);
    expect(clampStickerScale(1.234)).toBe(1.23);
    expect(clampStickerScale(Number.POSITIVE_INFINITY)).toBe(1);

    expect(normalizeRotation(0)).toBe(0);
    expect(normalizeRotation(-15)).toBe(345);
    expect(normalizeRotation(375)).toBe(15);
    expect(normalizeRotation(720)).toBe(0);
    expect(normalizeRotation(Number.NaN)).toBe(0);
  });

  it('sanitizes persisted stickers and rejects corrupted records', () => {
    expect(
      sanitizeSticker({
        id: 'stk-1',
        kind: 'estrela',
        x: -40,
        y: 999,
        scale: 99,
        rotation: -15,
        color: '#AABBCC',
      }),
    ).toEqual({
      id: 'stk-1',
      kind: 'estrela',
      x: STICKER_MARGIN,
      y: STICKER_BOX - STICKER_MARGIN,
      scale: STICKER_MAX_SCALE,
      rotation: 345,
      color: '#aabbcc',
    });

    expect(
      sanitizeSticker({
        id: 'stk-2',
        kind: 'balao',
        x: 120.4,
        y: 90.6,
        scale: 0.1,
        rotation: 30,
        color: 'not-a-color',
      }),
    ).toEqual({
      id: 'stk-2',
      kind: 'balao',
      x: 120,
      y: 91,
      scale: STICKER_MIN_SCALE,
      rotation: 30,
      color: '#ff8fcf',
    });

    const invalid = [
      null,
      'stk',
      [],
      {},
      { id: '', kind: 'estrela', x: 1, y: 2, scale: 1, rotation: 0, color: '#ffd166' },
      { id: 'x'.repeat(81), kind: 'estrela', x: 1, y: 2, scale: 1, rotation: 0 },
      { id: 'stk-3', kind: 'foguete', x: 1, y: 2, scale: 1, rotation: 0 },
      { id: 'stk-4', kind: 'estrela', x: '', y: 2, scale: 1, rotation: 0 },
      { id: 'stk-5', kind: 'estrela', x: Number.NaN, y: 2, scale: 1, rotation: 0 },
      { id: 'stk-6', kind: 'estrela', x: 1, y: 2, scale: null, rotation: 0 },
      { id: 'stk-7', kind: 'estrela', x: 1, y: 2, scale: 1, rotation: '0' },
    ];
    for (const candidate of invalid) {
      expect(sanitizeSticker(candidate)).toBeNull();
    }
  });
});
