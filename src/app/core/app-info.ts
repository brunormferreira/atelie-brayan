import { APP_VERSION } from './app-version.generated';

/**
 * Small, easily editable app metadata.
 * The version is generated from the release tag at build time.
 * Fill the links below to point the parents panel at your portfolio / repository.
 */
export const APP_INFO = {
  name: 'Pinta, Brayan!',
  version: APP_VERSION,
  author: 'Brayan’s family',
  repositoryUrl: 'https://github.com/brunormferreira/atelie-brayan',
  portfolioUrl: '',
} as const;
