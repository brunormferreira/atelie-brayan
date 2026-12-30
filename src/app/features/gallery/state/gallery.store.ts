import { computed, inject, Injectable, signal } from '@angular/core';
import { Artwork, isArtwork, NewArtwork, sortArtworks } from '../../../core/models/artwork';
import { GalleryDatabase, GalleryDatabaseError } from '../../../core/storage/gallery-database';
import { StorageFailureReason, StorageService } from '../../../core/storage/storage.service';
import { createId } from '../../../core/utils/id';

/** Legacy key kept only to migrate old galleries and as a fallback when IndexedDB is unavailable. */
const GALLERY_KEY = 'gallery:items';
const LEGACY_MAX_ITEMS = 12;

export type GallerySaveResult =
  | {
      readonly saved: true;
      /** Older pieces removed by the legacy 12-piece limit or tight browser storage. */
      readonly dropped: number;
    }
  | { readonly saved: false; readonly reason: StorageFailureReason };

type GalleryBackend = 'indexeddb' | 'local';

/**
 * Saved artwork lives entirely on the device, never on a server.
 * IndexedDB is the main backend; localStorage is only the safe fallback.
 */
@Injectable({ providedIn: 'root' })
export class GalleryStore {
  private readonly storage = inject(StorageService);
  private readonly database = inject(GalleryDatabase);

  readonly items = signal<readonly Artwork[]>([]);
  readonly count = computed(() => this.items().length);
  readonly isEmpty = computed(() => this.items().length === 0);
  readonly loaded = signal(false);

  /** Resolves when the initial load and legacy migration finish. */
  readonly ready: Promise<void>;

  private backend: GalleryBackend = 'indexeddb';
  private queue: Promise<unknown> = Promise.resolve();
  private lastCreatedAt = 0;

  constructor() {
    this.ready = this.hydrate();
  }

  save(input: NewArtwork): Promise<GallerySaveResult> {
    return this.enqueue(async () => {
      await this.ready;
      const newest = this.items()[0]?.createdAt ?? 0;
      this.lastCreatedAt = Math.max(Date.now(), this.lastCreatedAt + 1, newest + 1);
      const artwork: Artwork = {
        id: createId('art'),
        kind: input.kind,
        image: input.image,
        title: input.title,
        createdAt: this.lastCreatedAt,
      };

      return this.backend === 'indexeddb'
        ? this.saveToDatabase(artwork)
        : this.saveToLocalStorage(artwork);
    });
  }

  remove(id: string): Promise<boolean> {
    return this.enqueue(async () => {
      await this.ready;
      const next = this.items().filter((artwork) => artwork.id !== id);

      if (this.backend === 'indexeddb') {
        try {
          await this.database.delete(id);
        } catch {
          return false;
        }
      } else if (!this.storage.write(GALLERY_KEY, next)) {
        return false;
      }

      this.items.set(next);
      return true;
    });
  }

  clear(): Promise<void> {
    return this.enqueue(async () => {
      await this.ready;
      if (this.backend === 'indexeddb') {
        try {
          await this.database.clear();
        } catch {
          // The in-memory gallery still clears; the next load will retry.
        }
        this.storage.remove(GALLERY_KEY);
      } else {
        this.storage.write(GALLERY_KEY, []);
      }
      this.items.set([]);
    });
  }

  private async hydrate(): Promise<void> {
    const legacy = this.readLegacy();

    try {
      const stored = await this.database.list();
      if (legacy.length === 0) {
        this.items.set(stored);
        return;
      }

      const merged = mergeArtworks(stored, legacy);
      try {
        await this.database.putMany(legacy);
      } catch {
        // Could not move the old gallery to IndexedDB; keep the legacy copy working.
        this.backend = 'local';
        this.items.set(merged);
        return;
      }

      this.storage.remove(GALLERY_KEY);
      this.items.set(merged);
    } catch {
      this.backend = 'local';
      this.items.set(legacy);
    } finally {
      this.loaded.set(true);
    }
  }

  private async saveToDatabase(artwork: Artwork): Promise<GallerySaveResult> {
    const existing = this.items();

    // If the browser quota is full, try evicting the oldest pieces in the same
    // atomic transaction. A failed attempt leaves the gallery untouched.
    for (let dropped = 0; dropped <= existing.length; dropped += 1) {
      const remaining = existing.slice(0, existing.length - dropped);
      const evicted = existing.slice(existing.length - dropped).map((item) => item.id);

      try {
        await this.database.put(artwork, evicted);
        this.items.set(sortArtworks([artwork, ...remaining]));
        return { saved: true, dropped };
      } catch (error) {
        const reason = error instanceof GalleryDatabaseError ? error.reason : 'unavailable';
        if (reason !== 'quota') {
          return { saved: false, reason };
        }
      }
    }

    return { saved: false, reason: 'quota' };
  }

  private saveToLocalStorage(artwork: Artwork): GallerySaveResult {
    const current = this.items();
    const next = [artwork, ...current].slice(0, LEGACY_MAX_ITEMS);

    // Same graceful degradation as before for browsers without IndexedDB.
    let failure: StorageFailureReason = 'unavailable';
    for (let keep = next.length; keep >= 1; keep = keep > 2 ? Math.ceil(keep / 2) : keep - 1) {
      const candidate = next.slice(0, keep);
      const write = this.storage.writeResult(GALLERY_KEY, candidate);
      if (write.ok) {
        this.items.set(candidate);
        return { saved: true, dropped: current.length + 1 - keep };
      }
      failure = write.reason;
    }

    return { saved: false, reason: failure };
  }

  private readLegacy(): readonly Artwork[] {
    const stored = this.storage.read<unknown>(GALLERY_KEY, []);
    return Array.isArray(stored) ? stored.filter(isArtwork) : [];
  }

  private enqueue<T>(task: () => Promise<T>): Promise<T> {
    const run = this.queue.then(task);
    this.queue = run.then(
      () => undefined,
      () => undefined,
    );
    return run;
  }
}

function mergeArtworks(stored: readonly Artwork[], legacy: readonly Artwork[]): readonly Artwork[] {
  const byId = new Map<string, Artwork>();
  for (const artwork of [...stored, ...legacy]) {
    byId.set(artwork.id, artwork);
  }
  return sortArtworks([...byId.values()]);
}
