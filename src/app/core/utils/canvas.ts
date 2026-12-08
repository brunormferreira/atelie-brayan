export interface CanvasExportOptions {
  readonly maxSize?: number;
  readonly type?: 'image/png' | 'image/jpeg';
  readonly quality?: number;
  readonly background?: string;
}

/**
 * Exports a canvas as a compressed data URL, capped to `maxSize` on the longest
 * edge so gallery saves never blow up localStorage.
 */
export function canvasToDataUrl(
  canvas: HTMLCanvasElement,
  options: CanvasExportOptions = {},
): string {
  const { maxSize = 1200, type = 'image/jpeg', quality = 0.86, background = '#ffffff' } = options;
  const scale = Math.min(1, maxSize / Math.max(canvas.width, canvas.height, 1));
  const width = Math.max(1, Math.round(canvas.width * scale));
  const height = Math.max(1, Math.round(canvas.height * scale));

  const output = document.createElement('canvas');
  output.width = width;
  output.height = height;

  const context = output.getContext('2d');
  if (!context) {
    return canvas.toDataURL(type, quality);
  }

  if (type === 'image/jpeg' || background) {
    context.fillStyle = background;
    context.fillRect(0, 0, width, height);
  }

  context.imageSmoothingEnabled = true;
  context.imageSmoothingQuality = 'high';
  context.drawImage(canvas, 0, 0, width, height);

  return output.toDataURL(type, quality);
}
