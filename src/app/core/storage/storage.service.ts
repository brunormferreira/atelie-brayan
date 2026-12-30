import { Injectable } from '@angular/core';

const PREFIX = 'pinta-brayan:v1:';

export type StorageFailureReason = 'quota' | 'unavailable';

export type StorageWriteResult =
  { readonly ok: true } | { readonly ok: false; readonly reason: StorageFailureReason };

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

  writeResult(key: string, value: unknown): StorageWriteResult {
    try {
      localStorage.setItem(PREFIX + key, JSON.stringify(value));
      return { ok: true };
    } catch (error) {
      return { ok: false, reason: storageFailureReason(error) };
    }
  }

  write(key: string, value: unknown): boolean {
    return this.writeResult(key, value).ok;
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

export function storageFailureReason(error: unknown): StorageFailureReason {
  return isQuotaError(error) ? 'quota' : 'unavailable';
}

function isQuotaError(error: unknown): boolean {
  if (typeof error !== 'object' || error === null) {
    return false;
  }

  const candidate = error as { readonly name?: unknown; readonly code?: unknown };
  return (
    candidate.name === 'QuotaExceededError' ||
    candidate.name === 'QUOTA_EXCEEDED_ERR' ||
    candidate.name === 'NS_ERROR_DOM_QUOTA_REACHED' ||
    candidate.code === 22 ||
    candidate.code === 1014
  );
}
