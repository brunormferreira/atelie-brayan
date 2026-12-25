import { isChunkLoadError } from './chunk-error';

describe('isChunkLoadError', () => {
  it('recognizes the messages browsers use for failed lazy chunks', () => {
    expect(isChunkLoadError(new Error('Loading chunk 12 failed.'))).toBe(true);
    expect(isChunkLoadError(new Error('Failed to fetch dynamically imported module: /x.js'))).toBe(
      true,
    );
    expect(isChunkLoadError(new TypeError('error loading dynamically imported module'))).toBe(true);
    expect(isChunkLoadError(new Error('Importing a module script failed.'))).toBe(true);
    expect(isChunkLoadError({ name: 'ChunkLoadError', message: 'timeout' })).toBe(true);
    expect(isChunkLoadError('Loading chunk 7 failed')).toBe(true);
  });

  it('ignores unrelated errors and empty values', () => {
    expect(isChunkLoadError(new Error('Nada encontrado'))).toBe(false);
    expect(isChunkLoadError(new Error('Failed to fetch'))).toBe(false);
    expect(isChunkLoadError({ message: 'erro qualquer' })).toBe(false);
    expect(isChunkLoadError(null)).toBe(false);
    expect(isChunkLoadError(undefined)).toBe(false);
    expect(isChunkLoadError(42)).toBe(false);
  });
});
