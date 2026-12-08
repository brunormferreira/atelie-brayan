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

    expect(result.saved).toBe(true);
    expect(result.dropped).toBe(0);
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

  it('reports how many older pieces were dropped when storage is full', () => {
    for (const title of ['Um', 'Dois', 'Três']) {
      store.save(artwork(title));
    }

    // Pretend the browser only has room for the two newest pieces.
    const storage = TestBed.inject(StorageService);
    vi.spyOn(storage, 'write').mockImplementation((_key, value) =>
      Array.isArray(value) ? value.length <= 2 : true,
    );

    const result = store.save(artwork('Quatro'));

    expect(result.saved).toBe(true);
    expect(result.dropped).toBe(2);
    expect(store.count()).toBe(2);
    expect(store.items()[0].title).toBe('Quatro');
  });

  it('reports failure when nothing fits in storage', () => {
    const storage = TestBed.inject(StorageService);
    vi.spyOn(storage, 'write').mockReturnValue(false);

    const result = store.save(artwork('Sem espaço'));

    expect(result.saved).toBe(false);
    expect(store.isEmpty()).toBe(true);
  });
});
