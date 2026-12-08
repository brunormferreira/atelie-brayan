import { Injectable } from '@angular/core';

const PREFIX = 'pinta-brayan:v1:';

/**
 * Thin, exception-safe wrapper around localStorage.
 * Private mode / quota / disabled storage should never break the app.
 */
@Injectable({ providedIn: 'root' })
export class StorageService {
  read<T>(key: string, fallback: T): T {
    try {
      const raw = localStorage.getItem(PREFIX + key);
      if (raw === null) {
        return fallback;
      }
      return JSON.parse(raw) as T;
    } catch {
      return fallback;
    }
  }

  write(key: string, value: unknown): boolean {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return true;
    } catch {
      return false;
    }
  }

  remove(key: string): void {
    try {
      localStorage.removeItem(PREFIX + key);
    } catch {
      // Ignore storage failures.
    }
  }

  /** Removes every key owned by this app and nothing else. */
  clearAppData(): void {
    try {
      for (let index = localStorage.length - 1; index >= 0; index -= 1) {
        const key = localStorage.key(index);
        if (key?.startsWith(PREFIX)) {
          localStorage.removeItem(key);
        }
      }
    } catch {
      // Ignore storage failures.
    }
  }
}
