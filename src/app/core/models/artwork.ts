export type ArtworkKind = 'drawing' | 'coloring';

export interface Artwork {
  readonly id: string;
  readonly kind: ArtworkKind;
  /** Compressed data URL, ready to render in an <img>. */
  readonly image: string;
  readonly createdAt: number;
  readonly title: string;
}

export interface NewArtwork {
  readonly kind: ArtworkKind;
  readonly image: string;
  readonly title: string;
}

/** Rejects corrupted or outdated records before they reach the gallery. */
export function isArtwork(value: unknown): value is Artwork {
  if (!value || typeof value !== 'object') {
    return false;
  }

  const candidate = value as Partial<Record<keyof Artwork, unknown>>;
  return (
    typeof candidate.id === 'string' &&
    typeof candidate.image === 'string' &&
    typeof candidate.title === 'string' &&
    typeof candidate.createdAt === 'number' &&
    Number.isFinite(candidate.createdAt) &&
    (candidate.kind === 'drawing' || candidate.kind === 'coloring')
  );
}

/** Newest first, without mutating the input array. */
export function sortArtworks(artworks: readonly Artwork[]): Artwork[] {
  return [...artworks].sort((a, b) => b.createdAt - a.createdAt);
}
