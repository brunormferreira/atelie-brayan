import { Injectable } from '@angular/core';
import { Artwork, isArtwork, sortArtworks } from '../models/artwork';
import { StorageFailureReason, storageFailureReason } from './storage.service';

export const GALLERY_DATABASE_NAME = 'pinta-brayan-gallery';
const GALLERY_STORE_NAME = 'artworks';
const GALLERY_DATABASE_VERSION = 1;

/** IndexedDB failure mapped to the same reasons used by localStorage. */
export class GalleryDatabaseError extends Error {
  constructor(
    readonly reason: StorageFailureReason,
    cause?: unknown,
  ) {
    super(`Gallery database error (${reason})`, { cause });
    this.name = 'GalleryDatabaseError';
  }
}

/**
 * IndexedDB wrapper for the artwork gallery.
 * Keeps images out of the small localStorage quota and never throws raw DOM errors.
 */
@Injectable({ providedIn: 'root' })
export class GalleryDatabase {
  private connection: Promise<IDBDatabase> | null = null;

  async list(): Promise<Artwork[]> {
    try {
      const db = await this.open();
      const transaction = db.transaction(GALLERY_STORE_NAME, 'readonly');
      const done = transactionDone(transaction);
      const request = transaction.objectStore(GALLERY_STORE_NAME).getAll();
      const [stored] = await Promise.all([requestResult<unknown[]>(request), done]);
      return sortArtworks(Array.isArray(stored) ? stored.filter(isArtwork) : []);
    } catch (error) {
      throw toDatabaseError(error);
    }
  }

  /** Saves an artwork, optionally evicting older ids in the same atomic transaction. */
  async put(artwork: Artwork, evictIds: readonly string[] = []): Promise<void> {
    await this.write((store) => {
      for (const id of evictIds) {
        store.delete(id);
      }
      store.put(artwork);
    });
  }

  async putMany(artworks: readonly Artwork[]): Promise<void> {
    if (artworks.length === 0) {
      return;
    }

    await this.write((store) => {
      for (const artwork of artworks) {
        store.put(artwork);
      }
    });
  }

  async delete(id: string): Promise<void> {
    await this.write((store) => {
      store.delete(id);
    });
  }

  async clear(): Promise<void> {
    await this.write((store) => {
      store.clear();
    });
  }

  /** Closes the open connection and removes the whole gallery database. */
  async deleteDatabase(): Promise<void> {
    const pending = this.connection;
    this.connection = null;
    if (pending) {
      try {
        (await pending).close();
      } catch {
        // The database never opened; there is nothing to close.
      }
    }

    if (typeof indexedDB === 'undefined') {
      return;
    }

    await new Promise<void>((resolve, reject) => {
      const request = indexedDB.deleteDatabase(GALLERY_DATABASE_NAME);
      request.onsuccess = () => resolve();
      request.onerror = () => reject(toDatabaseError(request.error));
      request.onblocked = () => reject(new GalleryDatabaseError('unavailable'));
    });
  }

  private async write(action: (store: IDBObjectStore) => void): Promise<void> {
    try {
      const db = await this.open();
      const transaction = db.transaction(GALLERY_STORE_NAME, 'readwrite');
      const done = transactionDone(transaction);
      action(transaction.objectStore(GALLERY_STORE_NAME));
      await done;
    } catch (error) {
      throw toDatabaseError(error);
    }
  }

  private open(): Promise<IDBDatabase> {
    if (typeof indexedDB === 'undefined') {
      return Promise.reject(new GalleryDatabaseError('unavailable'));
    }

    if (this.connection) {
      return this.connection;
    }

    const connection = this.openConnection();
    this.connection = connection;
    connection.catch(() => {
      if (this.connection === connection) {
        this.connection = null;
      }
    });
    return connection;
  }

  private openConnection(): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
      let request: IDBOpenDBRequest;
      try {
        request = indexedDB.open(GALLERY_DATABASE_NAME, GALLERY_DATABASE_VERSION);
      } catch (error) {
        reject(toDatabaseError(error));
        return;
      }

      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(GALLERY_STORE_NAME)) {
          const store = db.createObjectStore(GALLERY_STORE_NAME, { keyPath: 'id' });
          store.createIndex('createdAt', 'createdAt');
        }
      };

      request.onsuccess = () => {
        const db = request.result;
        db.onversionchange = () => {
          db.close();
          this.connection = null;
        };
        resolve(db);
      };

      request.onerror = () => reject(toDatabaseError(request.error));
      request.onblocked = () => reject(new GalleryDatabaseError('unavailable'));
    });
  }
}

function requestResult<T>(request: IDBRequest<T>): Promise<T> {
  return new Promise((resolve, reject) => {
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error ?? new Error('IndexedDB request failed'));
  });
}

function transactionDone(transaction: IDBTransaction): Promise<void> {
  return new Promise((resolve, reject) => {
    transaction.oncomplete = () => resolve();
    transaction.onabort = () =>
      reject(transaction.error ?? new Error('IndexedDB transaction aborted'));
    transaction.onerror = () =>
      reject(transaction.error ?? new Error('IndexedDB transaction failed'));
  });
}

function toDatabaseError(error: unknown): GalleryDatabaseError {
  if (error instanceof GalleryDatabaseError) {
    return error;
  }

  return new GalleryDatabaseError(storageFailureReason(error), error);
}
