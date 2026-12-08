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
