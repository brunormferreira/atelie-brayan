import { StorageFailureReason } from '../../core/storage/storage.service';

export type GallerySaveError = 'capture' | StorageFailureReason;

export interface GalleryErrorCopy {
  readonly message: string;
  readonly emoji: string;
}

const ERROR_COPY: Record<GallerySaveError, GalleryErrorCopy> = {
  capture: {
    message: 'Não consegui preparar a imagem. Tente de novo.',
    emoji: '😅',
  },
  quota: {
    message: 'A galeria está cheia. Apague um desenho antigo.',
    emoji: '📦',
  },
  unavailable: {
    message: 'Não consegui guardar no aparelho. Tente de novo.',
    emoji: '😕',
  },
};

/** Friendly copy for every way a gallery save can fail. */
export function galleryErrorCopy(error: GallerySaveError): GalleryErrorCopy {
  return ERROR_COPY[error];
}
