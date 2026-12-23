import { computed, inject, Injectable, signal } from '@angular/core';
import { Artwork, NewArtwork } from '../../../core/models/artwork';
import { StorageFailureReason, StorageService } from '../../../core/storage/storage.service';
import { createId } from '../../../core/utils/id';

const GALLERY_KEY = 'gallery:items';
const MAX_ITEMS = 12;

export type GallerySaveResult =
  | {
      readonly saved: true;
      /** Older pieces removed by the 12-piece limit or tight browser storage. */
      readonly dropped: number;
    }
  | { readonly saved: false; readonly reason: StorageFailureReason };

/** Saved artwork lives entirely on the device, never on a server. */
@Injectable({ providedIn: 'root' })
export class GalleryStore {
  private readonly storage = inject(StorageService);

  readonly items = signal<readonly Artwork[]>(this.load());
  readonly count = computed(() => this.items().length);
  readonly isEmpty = computed(() => this.items().length === 0);

  save(input: NewArtwork): GallerySaveResult {
    const artwork: Artwork = {
      id: createId('art'),
      kind: input.kind,
      image: input.image,
      title: input.title,
      createdAt: Date.now(),
    };

    const current = this.items();
    const next = [artwork, ...current].slice(0, MAX_ITEMS);

    // If the browser quota is full, gracefully drop the oldest pieces — but
    // report how many left so the UI can tell the family what happened.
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

  remove(id: string): void {
    const next = this.items().filter((artwork) => artwork.id !== id);
    this.items.set(next);
    this.storage.write(GALLERY_KEY, next);
  }

  clear(): void {
    this.items.set([]);
    this.storage.write(GALLERY_KEY, []);
  }

  private load(): readonly Artwork[] {
    const stored = this.storage.read<unknown>(GALLERY_KEY, []);
    if (!Array.isArray(stored)) {
      return [];
    }

    return stored
      .filter((item): item is Artwork => {
        if (!item || typeof item !== 'object') {
          return false;
        }
        const candidate = item as Partial<Artwork>;
        return (
          typeof candidate.id === 'string' &&
          typeof candidate.image === 'string' &&
          typeof candidate.createdAt === 'number' &&
          (candidate.kind === 'drawing' || candidate.kind === 'coloring')
        );
      })
      .slice(0, MAX_ITEMS);
  }
}
