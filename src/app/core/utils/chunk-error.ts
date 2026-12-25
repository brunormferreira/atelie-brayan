const CHUNK_ERROR_PATTERN =
  /ChunkLoadError|Loading chunk|dynamically imported module|module script failed|Importing a module script failed/i;

/**
 * Browser errors vary for a lazy chunk that could not be fetched (offline,
 * stale deploy, blocked request). They all mean the same thing to the child.
 */
export function isChunkLoadError(error: unknown): boolean {
  if (typeof error === 'string') {
    return CHUNK_ERROR_PATTERN.test(error);
  }

  if (error instanceof Error) {
    return CHUNK_ERROR_PATTERN.test(`${error.name} ${error.message}`);
  }

  if (typeof error === 'object' && error !== null) {
    const candidate = error as { readonly name?: unknown; readonly message?: unknown };
    return CHUNK_ERROR_PATTERN.test(
      `${String(candidate.name ?? '')} ${String(candidate.message ?? '')}`,
    );
  }

  return false;
}
