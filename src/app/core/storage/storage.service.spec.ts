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
});
