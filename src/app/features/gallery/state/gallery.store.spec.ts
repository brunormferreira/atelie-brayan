import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { StorageService } from '../../../core/storage/storage.service';
import { GalleryStore } from './gallery.store';

function artwork(title: string) {
  return { kind: 'drawing' as const, image: 'data:image/jpeg;base64,abc', title };
}

describe('GalleryStore', () => {
  let store: GalleryStore;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    store = TestBed.inject(GalleryStore);
  });

  it('saves and removes artworks', () => {
    const result = store.save(artwork('Meu quadro'));

    expect(result).toEqual({ saved: true, dropped: 0 });
    expect(store.count()).toBe(1);
    expect(store.items()[0].title).toBe('Meu quadro');

    store.remove(store.items()[0].id);
    expect(store.isEmpty()).toBe(true);
  });

  it('persists items between store instances', () => {
    store.save(artwork('Peixinho'));

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    const restored = TestBed.inject(GalleryStore);
    expect(restored.count()).toBe(1);
    expect(restored.items()[0].title).toBe('Peixinho');
  });

  it('counts the oldest piece dropped when the 12-item limit is reached', () => {
    for (let index = 1; index <= 12; index += 1) {
      store.save(artwork(`Obra ${index}`));
    }

    const result = store.save(artwork('Obra 13'));

    expect(result).toEqual({ saved: true, dropped: 1 });
    expect(store.count()).toBe(12);
    expect(store.items()[0].title).toBe('Obra 13');
    expect(store.items().some((item) => item.title === 'Obra 1')).toBe(false);
  });

  it('reports how many older pieces were dropped when storage is full', () => {
    for (const title of ['Um', 'Dois', 'Três']) {
      store.save(artwork(title));
    }

    // Pretend the browser only has room for the two newest pieces.
    const storage = TestBed.inject(StorageService);
    vi.spyOn(storage, 'writeResult').mockImplementation((_key, value) =>
      Array.isArray(value) && value.length <= 2 ? { ok: true } : { ok: false, reason: 'quota' },
    );

    const result = store.save(artwork('Quatro'));

    expect(result).toEqual({ saved: true, dropped: 2 });
    expect(store.count()).toBe(2);
    expect(store.items()[0].title).toBe('Quatro');
  });

  it('reports failure when the storage quota is full', () => {
    const storage = TestBed.inject(StorageService);
    vi.spyOn(storage, 'writeResult').mockReturnValue({ ok: false, reason: 'quota' });

    const result = store.save(artwork('Sem espaço'));

    expect(result).toEqual({ saved: false, reason: 'quota' });
    expect(store.isEmpty()).toBe(true);
  });

  it('reports storage failure separately from quota', () => {
    const storage = TestBed.inject(StorageService);
    vi.spyOn(storage, 'writeResult').mockReturnValue({ ok: false, reason: 'unavailable' });

    const result = store.save(artwork('Sem acesso'));

    expect(result).toEqual({ saved: false, reason: 'unavailable' });
    expect(store.isEmpty()).toBe(true);
  });

  it('clears all artworks and persists the empty gallery', () => {
    store.save(artwork('Um'));
    store.save(artwork('Dois'));
    expect(store.count()).toBe(2);

    store.clear();
    expect(store.isEmpty()).toBe(true);

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});
    expect(TestBed.inject(GalleryStore).count()).toBe(0);
  });

  it('ignores malformed items when loading the gallery', () => {
    localStorage.setItem(
      'pinta-brayan:v1:gallery:items',
      JSON.stringify([
        { id: 'broken' },
        {
          id: 'art_ok',
          kind: 'coloring',
          image: 'data:image/jpeg;base64,abc',
          title: 'Peixinho',
          createdAt: 1,
        },
        {
          id: 'art_kind',
          kind: 'outro',
          image: 'data:image/jpeg;base64,abc',
          title: 'Inválida',
          createdAt: 2,
        },
      ]),
    );

    TestBed.resetTestingModule();
    TestBed.configureTestingModule({});

    const restored = TestBed.inject(GalleryStore);
    expect(restored.count()).toBe(1);
    expect(restored.items()[0].id).toBe('art_ok');
    expect(restored.items()[0].title).toBe('Peixinho');
  });
});
