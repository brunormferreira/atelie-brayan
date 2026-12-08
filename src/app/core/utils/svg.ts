/**
 * Renders an inline SVG element to a compressed raster data URL.
 * All painting-page styles are presentation attributes, so the clone keeps its
 * colors without needing external CSS during serialization.
 */
export async function svgToDataUrl(
  svg: SVGSVGElement,
  options: {
    size?: number;
    type?: 'image/png' | 'image/jpeg';
    quality?: number;
    background?: string;
  } = {},
): Promise<string> {
  const { size = 1200, type = 'image/jpeg', quality = 0.9, background = '#ffffff' } = options;

  const clone = svg.cloneNode(true) as SVGSVGElement;
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('width', String(size));
  clone.setAttribute('height', String(size));

  const markup = new XMLSerializer().serializeToString(clone);
  const source = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(markup)}`;

  const image = new Image();
  image.decoding = 'async';

  await new Promise<void>((resolve, reject) => {
    image.onload = () => resolve();
    image.onerror = () => reject(new Error('Não foi possível gerar a imagem.'));
    image.src = source;
  });

  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const context = canvas.getContext('2d');
  if (!context) {
    throw new Error('Canvas indisponível.');
  }

  context.fillStyle = background;
  context.fillRect(0, 0, size, size);
  context.drawImage(image, 0, 0, size, size);

  return canvas.toDataURL(type, quality);
}
