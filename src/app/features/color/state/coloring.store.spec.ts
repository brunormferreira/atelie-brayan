import { TestBed } from '@angular/core/testing';
import {
  STICKER_LIMIT,
  STICKER_MAX_SCALE,
  STICKER_MIN_SCALE,
} from '../data/stickers';
import { ColoringStore } from './coloring.store';

describe('ColoringStore', () => {
  let store: ColoringStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({ providers: [ColoringStore] });
    store = TestBed.inject(ColoringStore);
  });

  it('fills and undoes a region', () => {
    store.selectPage('peixe');
    expect(store.page()?.name).toBe('Peixinho');

    expect(store.fillRegion('corpo', '#ff5d6c')).toBe(true);
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');
    expect(store.canUndo()).toBe(true);

    expect(store.undo()).toBe(true);
    expect(store.currentFills()['corpo']).toBeUndefined();
  });

  it('ignores unknown regions and repeated colors', () => {
    store.selectPage('peixe');

    expect(store.fillRegion('nao-existe', '#ff5d6c')).toBe(false);
    store.fillRegion('corpo', '#ff5d6c');
    expect(store.fillRegion('corpo', '#ff5d6c')).toBe(false);
  });

  it('erases a region', () => {
    store.selectPage('peixe');
    store.fillRegion('corpo', '#ff5d6c');

    expect(store.eraseRegion('corpo')).toBe(true);
    expect(store.currentFills()['corpo']).toBeUndefined();
  });

  it('completes the page with magic and can start over', () => {
    store.selectPage('foguete');

    expect(store.magic()).toBe(true);
    expect(store.isComplete()).toBe(true);
    expect(store.progress()).toBe(100);

    expect(store.clearPage()).toBe(true);
    expect(store.isComplete()).toBe(false);
    expect(store.paintedCount()).toBe(0);
  });

  it('keeps progress per page', () => {
    store.selectPage('peixe');
    store.fillRegion('corpo', '#ff5d6c');

    store.selectPage('flor');
    expect(store.paintedCount()).toBe(0);

    store.selectPage('peixe');
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');
  });

  it('remembers the selected category while navigating between figures', () => {
    expect(store.selectedCategory()).toBeNull();

    store.selectCategory('veiculos');
    expect(store.selectedCategory()).toBe('veiculos');

    store.selectPage('trator');
    expect(store.selectedCategory()).toBe('veiculos');
  });

  it('groups the catalog by category with per-group progress', () => {
    const groups = store.catalogGroups();

    expect(groups.map((group) => group.category.id)).toEqual([
      'classicos',
      'veiculos',
      'herois',
      'dinossauros',
      'fundo-do-mar',
      'unicornios',
      'castelo',
      'fazenda',
      'espaco',
    ]);
    expect(groups.reduce((total, group) => total + group.total, 0)).toBe(store.catalog().length);
    expect(groups.map((group) => group.total)).toEqual([8, 8, 8, 8, 8, 8, 8, 8, 8]);
    expect(
      groups.every((group) =>
        group.items.every((item) => item.page.category === group.category.id),
      ),
    ).toBe(true);
    expect(
      groups.find((group) => group.category.id === 'veiculos')?.items.map((item) => item.page.id),
    ).toContain('trator');

    store.selectPage('trator');
    expect(store.magic()).toBe(true);

    const vehicles = store.catalogGroups().find((group) => group.category.id === 'veiculos');
    expect(vehicles?.complete).toBe(1);
    expect(vehicles?.allComplete).toBe(false);
    expect(vehicles?.items.find((item) => item.page.id === 'trator')?.complete).toBe(true);
  });

  it('undoes and redoes region fills', () => {
    store.selectPage('peixe');
    store.fillRegion('corpo', '#ff5d6c');
    store.fillRegion('corpo', '#4d9bff');

    expect(store.undo()).toBe(true);
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');

    expect(store.redo()).toBe(true);
    expect(store.currentFills()['corpo']).toBe('#4d9bff');

    expect(store.undo()).toBe(true);
    expect(store.undo()).toBe(true);
    expect(store.canUndo()).toBe(false);
    expect(store.undo()).toBe(false);
  });

  it('erases regions with the eraser and turns it off when a color is picked', () => {
    store.selectPage('peixe');
    store.fillRegion('corpo', '#ff5d6c');
    store.toggleEraser();
    expect(store.erasing()).toBe(true);

    expect(store.tapRegion('corpo')).toBe(true);
    expect(store.currentFills()['corpo']).toBeUndefined();

    expect(store.tapRegion('corpo')).toBe(false);
    store.setColor('#4d9bff');
    expect(store.erasing()).toBe(false);
    expect(store.paletteColorName()).toBe('Azul');
  });

  it('ignores unknown pages and invalid region operations', () => {
    store.selectPage('nao-existe');

    expect(store.page()).toBeNull();
    expect(store.paintedCount()).toBe(0);
    expect(store.progress()).toBe(0);
    expect(store.isComplete()).toBe(false);
    expect(store.fillRegion('corpo', '#ff5d6c')).toBe(false);
    expect(store.clearPage()).toBe(false);
    expect(store.magic()).toBe(false);
    expect(store.undo()).toBe(false);
    expect(store.redo()).toBe(false);
  });

  it('paints every region with palette colors and never white', () => {
    store.selectPage('peixe');
    const page = store.page();
    if (!page) {
      throw new Error('Figura "peixe" não carregada');
    }

    expect(store.magic()).toBe(true);

    const fills = store.currentFills();
    expect(Object.keys(fills).sort()).toEqual([...page.regionIds].sort());
    expect(Object.values(fills)).not.toContain('#ffffff');
    expect(store.progress()).toBe(100);
    expect(store.isComplete()).toBe(true);
  });

  it('restores valid fills from storage and ignores malformed entries', () => {
    localStorage.setItem(
      'pinta-brayan:v1:coloring:fills',
      JSON.stringify({
        peixe: { corpo: '#ff5d6c', invalida: 42 },
        quebrada: 'nao-e-objeto',
        lista: ['#ff5d6c'],
      }),
    );

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [ColoringStore] });

    const restored = TestBed.inject(ColoringStore);
    expect(restored.fillsFor('peixe')).toEqual({ corpo: '#ff5d6c' });
    expect(restored.fillsFor('quebrada')).toEqual({});
    expect(restored.fillsFor('lista')).toEqual({});
    expect(restored.catalogGroups()).toHaveLength(9);
  });

  it('adds stickers to the current page, selects them and persists them', () => {
    expect(store.addSticker('estrela')).toBeNull();

    store.selectPage('peixe');
    const first = store.addSticker('estrela');
    expect(first).toMatchObject({
      kind: 'estrela',
      x: 200,
      y: 186,
      scale: 1,
      rotation: 0,
      color: '#ffd166',
    });
    expect(store.currentStickers()).toHaveLength(1);
    expect(store.selectedSticker()?.id).toBe(first?.id);
    expect(store.stickerCount()).toBe(1);
    expect(store.hasContent()).toBe(true);
    expect(store.paintedCount()).toBe(0);

    const second = store.addSticker('coroa', { x: -10, y: 500, color: '#AABBCC' });
    expect(second).toMatchObject({
      kind: 'coroa',
      x: 14,
      y: 386,
      scale: 1,
      rotation: 0,
      color: '#aabbcc',
    });
    expect(store.selectedSticker()?.id).toBe(second?.id);

    TestBed.tick();
    const saved = JSON.parse(
      localStorage.getItem('pinta-brayan:v1:coloring:stickers') ?? 'null',
    ) as Record<string, unknown>;
    expect(saved['peixe']).toEqual(store.currentStickers());
  });

  it('caps the stickers per page and allows adding again after removing one', () => {
    store.selectPage('peixe');
    const added = Array.from({ length: STICKER_LIMIT }, () => store.addSticker('estrela'));
    expect(added.every(Boolean)).toBe(true);
    expect(store.stickerCount()).toBe(STICKER_LIMIT);

    expect(store.addSticker('coracao')).toBeNull();
    expect(store.stickerCount()).toBe(STICKER_LIMIT);

    const firstId = added[0]?.id;
    if (!firstId) {
      throw new Error('Adesivo de teste sem id');
    }
    expect(store.removeSticker(firstId)).toBe(true);
    expect(store.removeSticker('nao-existe')).toBe(false);
    expect(store.stickerCount()).toBe(STICKER_LIMIT - 1);
    expect(store.addSticker('coracao')).not.toBeNull();
    expect(store.stickerCount()).toBe(STICKER_LIMIT);

    store.selectSticker('nao-existe');
    expect(store.selectedSticker()).toBeNull();
  });

  it('coalesces a drag gesture into a single undo step and supports redo', () => {
    store.selectPage('peixe');
    const sticker = store.addSticker('balao');
    if (!sticker) {
      throw new Error('Adesivo de teste não criado');
    }

    expect(store.beginStickerDrag('nao-existe')).toBe(false);
    expect(store.endStickerDrag()).toBe(false);
    expect(store.dragSticker(sticker.id, 100, 100)).toBe(false);

    expect(store.beginStickerDrag(sticker.id)).toBe(true);
    expect(store.selectedStickerId()).toBe(sticker.id);
    expect(store.dragSticker(sticker.id, 100, 120)).toBe(true);
    expect(store.dragSticker(sticker.id, 140, 160)).toBe(true);
    expect(store.dragSticker(sticker.id, 140, 160)).toBe(false);
    expect(store.dragSticker(sticker.id, 999, -999)).toBe(true);
    expect(store.currentStickers()[0]).toMatchObject({ x: 386, y: 14 });
    expect(store.endStickerDrag()).toBe(true);

    // One undo puts the sticker back where it was added; the add is the next undo.
    expect(store.undo()).toBe(true);
    expect(store.currentStickers()[0]).toMatchObject({ x: sticker.x, y: sticker.y });
    expect(store.undo()).toBe(true);
    expect(store.currentStickers()).toHaveLength(0);

    expect(store.redo()).toBe(true);
    expect(store.currentStickers()[0]).toMatchObject({ x: sticker.x, y: sticker.y });
    expect(store.redo()).toBe(true);
    expect(store.currentStickers()[0]).toMatchObject({ x: 386, y: 14 });

    const noMove = store.addSticker('flor');
    if (!noMove) {
      throw new Error('Segundo adesivo não criado');
    }
    expect(store.beginStickerDrag(noMove.id)).toBe(true);
    expect(store.endStickerDrag()).toBe(false);
  });

  it('nudges, scales, rotates, recolors and cycles sticker colors within limits', () => {
    store.selectPage('peixe');
    const sticker = store.addSticker('estrela');
    if (!sticker) {
      throw new Error('Adesivo de teste não criado');
    }
    const id = sticker.id;

    expect(store.nudgeSticker(id, -1000, -1000)).toBe(true);
    expect(store.selectedSticker()).toMatchObject({ x: 14, y: 14 });
    expect(store.nudgeSticker(id, -10, 0)).toBe(false);
    expect(store.nudgeSticker(id, 20, 10)).toBe(true);
    expect(store.selectedSticker()).toMatchObject({ x: 34, y: 24 });

    expect(store.scaleStickerBy(id, -10)).toBe(true);
    expect(store.selectedSticker()?.scale).toBe(STICKER_MIN_SCALE);
    expect(store.scaleStickerBy(id, -0.2)).toBe(false);
    expect(store.scaleStickerBy(id, 10)).toBe(true);
    expect(store.selectedSticker()?.scale).toBe(STICKER_MAX_SCALE);
    expect(store.scaleStickerBy(id, 0.2)).toBe(false);

    expect(store.rotateSticker(id, 15)).toBe(true);
    expect(store.selectedSticker()?.rotation).toBe(15);
    expect(store.rotateSticker(id, -30)).toBe(true);
    expect(store.selectedSticker()?.rotation).toBe(345);
    expect(store.rotateSticker(id, 15)).toBe(true);
    expect(store.selectedSticker()?.rotation).toBe(0);

    expect(store.recolorSticker(id, 'invalida')).toBe(false);
    expect(store.recolorSticker(id, '#AABBCC')).toBe(true);
    expect(store.selectedSticker()?.color).toBe('#aabbcc');
    expect(store.recolorSticker(id, '#aabbcc')).toBe(false);

    expect(store.cycleStickerColor(id)).toBe(true);
    expect(store.selectedSticker()?.color).toBe('#ff5d6c');
    expect(store.cycleStickerColor(id)).toBe(true);
    expect(store.selectedSticker()?.color).toBe('#ff9f43');

    expect(store.rotateSticker('nao-existe', 15)).toBe(false);
    expect(store.nudgeSticker('nao-existe', 10, 0)).toBe(false);
  });

  it('shares one undo history between fills and stickers', () => {
    store.selectPage('peixe');
    expect(store.fillRegion('corpo', '#ff5d6c')).toBe(true);
    const sticker = store.addSticker('estrela');
    if (!sticker) {
      throw new Error('Adesivo de teste não criado');
    }
    expect(store.beginStickerDrag(sticker.id)).toBe(true);
    expect(store.dragSticker(sticker.id, 280, 220)).toBe(true);
    expect(store.endStickerDrag()).toBe(true);
    expect(store.fillRegion('corpo', '#4d9bff')).toBe(true);

    expect(store.undo()).toBe(true);
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');
    expect(store.currentStickers()[0]).toMatchObject({ x: 280, y: 220 });

    expect(store.undo()).toBe(true);
    expect(store.currentStickers()[0]).toMatchObject({ x: sticker.x, y: sticker.y });
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');

    expect(store.undo()).toBe(true);
    expect(store.currentStickers()).toHaveLength(0);
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');

    expect(store.undo()).toBe(true);
    expect(store.currentFills()).toEqual({});
    expect(store.canUndo()).toBe(false);

    expect(store.redo()).toBe(true);
    expect(store.redo()).toBe(true);
    expect(store.currentStickers()).toHaveLength(1);
    expect(store.currentFills()['corpo']).toBe('#ff5d6c');
    expect(store.redo()).toBe(true);
    expect(store.currentStickers()[0]).toMatchObject({ x: 280, y: 220 });
    expect(store.redo()).toBe(true);
    expect(store.currentFills()['corpo']).toBe('#4d9bff');
    expect(store.canRedo()).toBe(false);
  });

  it('keeps stickers through magic and clears and restores them with the page', () => {
    store.selectPage('foguete');
    const sticker = store.addSticker('coroa');
    if (!sticker) {
      throw new Error('Adesivo de teste não criado');
    }

    expect(store.magic()).toBe(true);
    expect(store.currentStickers()).toEqual([sticker]);
    expect(store.isComplete()).toBe(true);

    expect(store.clearPage()).toBe(true);
    expect(store.currentFills()).toEqual({});
    expect(store.currentStickers()).toEqual([]);
    expect(store.hasContent()).toBe(false);

    expect(store.undo()).toBe(true);
    expect(store.isComplete()).toBe(true);
    expect(store.currentStickers()).toEqual([sticker]);

    expect(store.undo()).toBe(true);
    expect(store.currentFills()).toEqual({});
    expect(store.currentStickers()).toEqual([sticker]);
  });

  it('keeps stickers per page and resets history when switching figures', () => {
    store.selectPage('peixe');
    const fishSticker = store.addSticker('estrela');
    expect(fishSticker).not.toBeNull();

    store.selectPage('flor');
    expect(store.currentStickers()).toEqual([]);
    expect(store.selectedSticker()).toBeNull();
    expect(store.canUndo()).toBe(false);
    expect(store.canRedo()).toBe(false);
    expect(store.fillRegion('corpo', '#ff5d6c')).toBe(false);
    expect(store.hasContent()).toBe(false);

    store.fillRegion('folha-1', '#5dd66f');
    const flowerSticker = store.addSticker('flor');
    expect(flowerSticker).not.toBeNull();
    expect(store.currentStickers()).toHaveLength(1);

    store.selectPage('peixe');
    expect(store.currentStickers()).toEqual([fishSticker]);
    expect(store.currentFills()).toEqual({});
    expect(store.canUndo()).toBe(false);
  });

  it('restores valid stickers from storage and drops malformed entries', () => {
    const raw = Array.from({ length: STICKER_LIMIT + 6 }, (_, index) => ({
      id: `stk-${index}`,
      kind: 'estrela',
      x: 100 + index,
      y: 100 + index,
      scale: 1,
      rotation: 0,
      color: '#ffd166',
    }));
    localStorage.setItem(
      'pinta-brayan:v1:coloring:stickers',
      JSON.stringify({
        peixe: [
          {
            id: 'stk-a',
            kind: 'estrela',
            x: 120,
            y: 130,
            scale: 1.2,
            rotation: 15,
            color: '#5DD66F',
          },
          { id: 'stk-a', kind: 'coroa', x: 50, y: 50, scale: 1, rotation: 0 },
          { id: 'stk-b', kind: 'foguete', x: 50, y: 50, scale: 1, rotation: 0 },
          'nao-e-adesivo',
          {
            id: 'stk-c',
            kind: 'flor',
            x: 999,
            y: -20,
            scale: 50,
            rotation: -15,
            color: 'invalida',
          },
        ],
        cheia: raw,
        quebrada: { nao: 'e-lista' },
        lista: 'tambem-nao',
      }),
    );

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({ providers: [ColoringStore] });
    const restored = TestBed.inject(ColoringStore);

    expect(restored.stickersFor('peixe')).toEqual([
      {
        id: 'stk-a',
        kind: 'estrela',
        x: 120,
        y: 130,
        scale: 1.2,
        rotation: 15,
        color: '#5dd66f',
      },
      {
        id: 'stk-c',
        kind: 'flor',
        x: 386,
        y: 14,
        scale: STICKER_MAX_SCALE,
        rotation: 345,
        color: '#ff8fcf',
      },
    ]);
    expect(restored.stickersFor('cheia')).toHaveLength(STICKER_LIMIT);
    expect(restored.stickersFor('quebrada')).toEqual([]);
    expect(restored.stickersFor('lista')).toEqual([]);
    expect(restored.fillsFor('peixe')).toEqual({});
  });
});
