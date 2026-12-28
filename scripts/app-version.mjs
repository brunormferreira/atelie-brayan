#!/usr/bin/env node
import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const SEMVER_PATTERN =
  /^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)(?:-((?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*)(?:\.(?:0|[1-9]\d*|\d*[A-Za-z-][0-9A-Za-z-]*))*))?$/;

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const GENERATED_FILE = resolve(ROOT, 'src/app/core/app-version.generated.ts');

/** Accepts `v1.2.3` (and prerelease tags like `v1.2.3-beta.1`) and returns `1.2.3...`. */
export function parseVersionTag(tag) {
  if (typeof tag !== 'string' || !tag.startsWith('v')) {
    return null;
  }

  const version = tag.slice(1);
  return SEMVER_PATTERN.test(version) ? version : null;
}

function normalizeVersion(value) {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  if (trimmed.startsWith('v')) {
    return parseVersionTag(trimmed);
  }
  return SEMVER_PATTERN.test(trimmed) ? trimmed : null;
}

function defaultGit(args, cwd) {
  try {
    return execFileSync('git', args, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
    }).trim();
  } catch {
    return '';
  }
}

/**
 * Resolves the app version. Priority:
 * 1. `APP_VERSION` env var (explicit override for local tests/builds).
 * 2. Tag ref running in GitHub Actions (`GITHUB_REF_TYPE=tag`).
 * 3. Exact git tag on HEAD (`v*`).
 * 4. Most recent git tag reachable from HEAD (`v*`).
 * 5. `package.json` version (fallback when there is no tag history).
 */
export function resolveVersion({
  env = {},
  cwd = ROOT,
  git = defaultGit,
  packageVersion = readPackageVersion(cwd),
} = {}) {
  if (env.APP_VERSION) {
    const version = normalizeVersion(env.APP_VERSION);
    if (!version) {
      throw new Error(`APP_VERSION inválido: "${env.APP_VERSION}". Use o formato X.Y.Z ou vX.Y.Z.`);
    }
    return { version, source: 'APP_VERSION' };
  }

  if (env.GITHUB_REF_TYPE === 'tag' && env.GITHUB_REF_NAME) {
    const version = parseVersionTag(env.GITHUB_REF_NAME);
    if (!version) {
      throw new Error(
        `A tag "${env.GITHUB_REF_NAME}" não segue o padrão vX.Y.Z (ex.: v1.6.0). Ajuste a tag antes de publicar.`,
      );
    }
    return { version, source: 'tag do GitHub' };
  }

  const exactTag = git(['describe', '--tags', '--exact-match', '--match', 'v*', 'HEAD'], cwd);
  if (exactTag) {
    const version = parseVersionTag(exactTag);
    if (!version) {
      throw new Error(
        `A tag "${exactTag}" no commit atual não segue o padrão vX.Y.Z (ex.: v1.6.0).`,
      );
    }
    return { version, source: 'tag exata do commit' };
  }

  const nearestTag = git(['describe', '--tags', '--abbrev=0', '--match', 'v*'], cwd);
  if (nearestTag) {
    const version = parseVersionTag(nearestTag);
    if (version) {
      return { version, source: 'tag mais recente' };
    }
  }

  const fallback = normalizeVersion(packageVersion ?? '');
  if (fallback) {
    return { version: fallback, source: 'package.json (sem tags v* no repositório)' };
  }

  throw new Error('Não foi possível resolver a versão do app a partir de uma tag vX.Y.Z.');
}

function readPackageVersion(cwd) {
  const packageFile = resolve(cwd, 'package.json');
  if (!existsSync(packageFile)) {
    return null;
  }

  try {
    const parsed = JSON.parse(readFileSync(packageFile, 'utf8'));
    return typeof parsed.version === 'string' ? parsed.version : null;
  } catch {
    return null;
  }
}

export function renderVersionFile(version) {
  return [
    '// Arquivo gerado por scripts/app-version.mjs a partir da tag de release.',
    '// Não edite à mão: rode `npm run version:generate` ou use os scripts do npm.',
    `export const APP_VERSION = '${version}';`,
    '',
  ].join('\n');
}

function main() {
  const { version, source } = resolveVersion({ env: process.env });
  const content = renderVersionFile(version);

  if (!existsSync(GENERATED_FILE) || readFileSync(GENERATED_FILE, 'utf8') !== content) {
    writeFileSync(GENERATED_FILE, content);
  }

  console.log(`Versão do app: ${version} (${source})`);
}

if (process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href) {
  main();
}
