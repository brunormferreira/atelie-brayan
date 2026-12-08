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
});
