import { TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { StorageService } from './storage.service';

describe('StorageService', () => {
  let service: StorageService;

  beforeEach(() => {
    localStorage.clear();
    TestBed.configureTestingModule({});
    service = TestBed.inject(StorageService);
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('writes values with the app prefix', () => {
    expect(service.write('gallery:items', [1])).toBe(true);
    expect(localStorage.getItem('pinta-brayan:v1:gallery:items')).toBe('[1]');
  });

  it('reports quota when the browser rejects a write for space', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Sem espaço', 'QuotaExceededError');
    });

    expect(service.writeResult('gallery:items', [])).toEqual({
      ok: false,
      reason: 'quota',
    });
    expect(service.write('gallery:items', [])).toBe(false);
  });

  it('reports storage failure for other write errors', () => {
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new DOMException('Bloqueado', 'SecurityError');
    });

    expect(service.writeResult('gallery:items', [])).toEqual({
      ok: false,
      reason: 'unavailable',
    });
  });

  it('reads stored values with fallbacks and clears only app data', () => {
    localStorage.setItem('outro-app', 'fica');
    localStorage.setItem('pinta-brayan:v1:broken', '{oops');
    service.write('one', { ok: true });
    service.write('two', [1, 2]);

    expect(service.read<unknown>('one', null)).toEqual({ ok: true });
    expect(service.read('missing', 'fallback')).toBe('fallback');
    expect(service.read('broken', 'fallback')).toBe('fallback');

    service.clearAppData();
    expect(localStorage.getItem('outro-app')).toBe('fica');
    expect(service.read<unknown>('one', null)).toBeNull();
    expect(service.read<unknown>('two', null)).toBeNull();
  });

  it('returns the fallback when storage cannot be read', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new DOMException('Bloqueado', 'SecurityError');
    });

    expect(service.read('any', 'fallback')).toBe('fallback');
  });
});
