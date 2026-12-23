import { galleryErrorCopy } from './gallery-error';

describe('galleryErrorCopy', () => {
  it('gives distinct copy for capture, quota and storage failures', () => {
    const capture = galleryErrorCopy('capture');
    const quota = galleryErrorCopy('quota');
    const unavailable = galleryErrorCopy('unavailable');

    expect(capture.message).toContain('imagem');
    expect(quota.message).toContain('cheia');
    expect(unavailable.message).toContain('aparelho');
    expect(new Set([capture.message, quota.message, unavailable.message]).size).toBe(3);
  });
});
