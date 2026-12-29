import { TestBed } from '@angular/core/testing';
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
});
