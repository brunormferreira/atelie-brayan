import 'fake-indexeddb/auto';
import { TestBed } from '@angular/core/testing';
import { IDBFactory } from 'fake-indexeddb';
import { vi } from 'vitest';
import { Artwork } from '../models/artwork';
import { GalleryDatabase } from './gallery-database';

function artwork(id: string, createdAt: number): Artwork {
  return {
    id,
    kind: 'drawing',
    image: 'data:image/jpeg;base64,abc',
    title: `Obra ${id}`,
    createdAt,
  };
}

describe('GalleryDatabase', () => {
  let database: GalleryDatabase;

  beforeEach(() => {
    vi.stubGlobal('indexedDB', new IDBFactory());
    TestBed.configureTestingModule({});
    database = TestBed.inject(GalleryDatabase);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('stores artworks newest first and ignores malformed records', async () => {
    await database.put(artwork('old', 1));
    await database.put(artwork('new', 3));
    await database.put({ id: 'broken' } as Artwork);

    const list = await database.list();

    expect(list.map((item) => item.id)).toEqual(['new', 'old']);
  });

  it('stores many artworks and atomically replaces evicted ids', async () => {
    await database.putMany([artwork('one', 1), artwork('two', 2)]);
    await database.put(artwork('three', 3), ['one']);

    const list = await database.list();

    expect(list.map((item) => item.id)).toEqual(['three', 'two']);
  });

  it('removes individual artworks and clears everything', async () => {
    await database.putMany([artwork('one', 1), artwork('two', 2)]);

    await database.delete('one');
    expect((await database.list()).map((item) => item.id)).toEqual(['two']);

    await database.clear();
    expect(await database.list()).toEqual([]);
  });

  it('deletes the whole database and reopens it empty', async () => {
    await database.put(artwork('one', 1));

    await database.deleteDatabase();

    expect(await database.list()).toEqual([]);
  });

  it('reports unavailable instead of throwing raw errors when IndexedDB is missing', async () => {
    vi.stubGlobal('indexedDB', undefined);

    await expect(database.list()).rejects.toMatchObject({ reason: 'unavailable' });
    await expect(database.deleteDatabase()).resolves.toBeUndefined();
  });
});
