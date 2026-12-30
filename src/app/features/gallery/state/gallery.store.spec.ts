import 'fake-indexeddb/auto';
import { TestBed } from '@angular/core/testing';
import { IDBFactory } from 'fake-indexeddb';
import { vi } from 'vitest';
import { Artwork } from '../../../core/models/artwork';
import { GalleryDatabase, GalleryDatabaseError } from '../../../core/storage/gallery-database';
import { StorageService } from '../../../core/storage/storage.service';
import { GalleryStore } from './gallery.store';

const LEGACY_KEY = 'pinta-brayan:v1:gallery:items';

function storedArtwork(id: string, title: string, createdAt: number): Artwork {
  return {
    id,
    kind: 'drawing',
    image: 'data:image/jpeg;base64,abc',
    title,
    createdAt,
  };
}

function newArtwork(title: string) {
  return { kind: 'drawing' as const, image: 'data:image/jpeg;base64,abc', title };
}

function createStore(): { store: GalleryStore; database: GalleryDatabase } {
  TestBed.resetTestingModule();
  TestBed.configureTestingModule({});
  const store = TestBed.inject(GalleryStore);
  return { store, database: TestBed.inject(GalleryDatabase) };
}

describe('GalleryStore', () => {
  beforeEach(() => {
    vi.stubGlobal('indexedDB', new IDBFactory());
    localStorage.clear();
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('saves and removes artworks', async () => {
    const { store } = createStore();
    await store.ready;

    const result = await store.save(newArtwork('Meu quadro'));

    expect(result).toEqual({ saved: true, dropped: 0 });
    expect(store.count()).toBe(1);
    expect(store.items()[0].title).toBe('Meu quadro');

    expect(await store.remove(store.items()[0].id)).toBe(true);
    expect(store.isEmpty()).toBe(true);
  });

  it('persists items between store instances', async () => {
    const { store } = createStore();
    await store.ready;
    await store.save(newArtwork('Peixinho'));

    const { store: restored } = createStore();
    await restored.ready;

    expect(restored.count()).toBe(1);
    expect(restored.items()[0].title).toBe('Peixinho');
  });

  it('keeps more than 12 artworks in IndexedDB', async () => {
    const { store } = createStore();
    await store.ready;

    for (let index = 1; index <= 15; index += 1) {
      await store.save(newArtwork(`Obra ${index}`));
    }

    expect(store.count()).toBe(15);
    expect(store.items()[0].title).toBe('Obra 15');
    expect(store.items().some((item) => item.title === 'Obra 1')).toBe(true);

    const { store: restored } = createStore();
    await restored.ready;
    expect(restored.count()).toBe(15);
  });

  it('migrates legacy localStorage artworks once and drops malformed items', async () => {
    localStorage.setItem(
      LEGACY_KEY,
      JSON.stringify([
        { id: 'broken' },
        storedArtwork('art_um', 'Um', 1),
        {
          id: 'art_kind',
          kind: 'outro',
          image: 'data:image/jpeg;base64,abc',
          title: 'Inválida',
          createdAt: 2,
        },
        storedArtwork('art_dois', 'Dois', 3),
      ]),
    );

    const { store } = createStore();
    await store.ready;

    expect(store.items().map((item) => item.title)).toEqual(['Dois', 'Um']);
    expect(localStorage.getItem(LEGACY_KEY)).toBeNull();

    const { store: restored } = createStore();
    await restored.ready;
    expect(restored.items().map((item) => item.title)).toEqual(['Dois', 'Um']);
  });

  it('falls back to localStorage when IndexedDB is unavailable', async () => {
    vi.stubGlobal('indexedDB', undefined);
    localStorage.setItem(LEGACY_KEY, JSON.stringify([storedArtwork('art_old', 'Antigo', 1)]));

    const { store } = createStore();
    await store.ready;

    expect(store.count()).toBe(1);
    expect(store.items()[0].title).toBe('Antigo');
    expect(localStorage.getItem(LEGACY_KEY)).not.toBeNull();

    expect(await store.save(newArtwork('Novo'))).toEqual({ saved: true, dropped: 0 });
    expect(store.count()).toBe(2);
    expect(JSON.parse(localStorage.getItem(LEGACY_KEY) ?? '[]')).toHaveLength(2);
  });

  it('drops older pieces progressively when the localStorage fallback is full', async () => {
    vi.stubGlobal('indexedDB', undefined);
    const { store } = createStore();
    await store.ready;

    for (const title of ['Um', 'Dois', 'Três']) {
      await store.save(newArtwork(title));
    }

    // Pretend the browser only has room for the two newest pieces.
    const storage = TestBed.inject(StorageService);
    vi.spyOn(storage, 'writeResult').mockImplementation((_key, value) =>
      Array.isArray(value) && value.length <= 2 ? { ok: true } : { ok: false, reason: 'quota' },
    );

    const result = await store.save(newArtwork('Quatro'));

    expect(result).toEqual({ saved: true, dropped: 2 });
    expect(store.count()).toBe(2);
    expect(store.items()[0].title).toBe('Quatro');
  });

  it('reports localStorage fallback failures separately from quota', async () => {
    vi.stubGlobal('indexedDB', undefined);
    const { store } = createStore();
    await store.ready;

    const storage = TestBed.inject(StorageService);
    const write = vi.spyOn(storage, 'writeResult');
    write.mockReturnValue({ ok: false, reason: 'quota' });
    expect(await store.save(newArtwork('Sem espaço'))).toEqual({ saved: false, reason: 'quota' });

    write.mockReturnValue({ ok: false, reason: 'unavailable' });
    expect(await store.save(newArtwork('Sem acesso'))).toEqual({
      saved: false,
      reason: 'unavailable',
    });
    expect(store.isEmpty()).toBe(true);
  });

  it('evicts the oldest artwork in the same transaction when IndexedDB is full', async () => {
    const { store, database } = createStore();
    await store.ready;
    for (const title of ['Um', 'Dois', 'Três']) {
      await store.save(newArtwork(title));
    }

    const put = database.put.bind(database);
    let failOnce = true;
    vi.spyOn(database, 'put').mockImplementation(async (artwork, evictIds = []) => {
      if (failOnce) {
        failOnce = false;
        throw new GalleryDatabaseError('quota');
      }
      return put(artwork, evictIds);
    });

    const result = await store.save(newArtwork('Quatro'));

    expect(result).toEqual({ saved: true, dropped: 1 });
    expect(store.items().map((item) => item.title)).toEqual(['Quatro', 'Três', 'Dois']);

    const { store: restored } = createStore();
    await restored.ready;
    expect(restored.items().map((item) => item.title)).toEqual(['Quatro', 'Três', 'Dois']);
  });

  it('reports quota failure and preserves the gallery when nothing fits', async () => {
    const { store, database } = createStore();
    await store.ready;
    await store.save(newArtwork('Um'));

    vi.spyOn(database, 'put').mockRejectedValue(new GalleryDatabaseError('quota'));
    const result = await store.save(newArtwork('Dois'));

    expect(result).toEqual({ saved: false, reason: 'quota' });
    expect(store.items().map((item) => item.title)).toEqual(['Um']);

    const { store: restored } = createStore();
    await restored.ready;
    expect(restored.items().map((item) => item.title)).toEqual(['Um']);
  });

  it('reports IndexedDB unavailable when saving', async () => {
    const { store, database } = createStore();
    await store.ready;

    vi.spyOn(database, 'put').mockRejectedValue(new GalleryDatabaseError('unavailable'));
    expect(await store.save(newArtwork('Sem acesso'))).toEqual({
      saved: false,
      reason: 'unavailable',
    });
    expect(store.isEmpty()).toBe(true);
  });

  it('keeps the artwork when IndexedDB refuses to remove it', async () => {
    const { store, database } = createStore();
    await store.ready;
    await store.save(newArtwork('Um'));

    vi.spyOn(database, 'delete').mockRejectedValue(new GalleryDatabaseError('unavailable'));
    expect(await store.remove(store.items()[0].id)).toBe(false);
    expect(store.count()).toBe(1);
  });

  it('clears all artworks and persists the empty gallery', async () => {
    const { store } = createStore();
    await store.ready;
    await store.save(newArtwork('Um'));
    await store.save(newArtwork('Dois'));
    expect(store.count()).toBe(2);

    await store.clear();
    expect(store.isEmpty()).toBe(true);

    const { store: restored } = createStore();
    await restored.ready;
    expect(restored.count()).toBe(0);
  });
});
