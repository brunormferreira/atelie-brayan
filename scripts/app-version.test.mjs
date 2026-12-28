import assert from 'node:assert/strict';
import test from 'node:test';
import { parseVersionTag, renderVersionFile, resolveVersion } from './app-version.mjs';

test('parseVersionTag accepts v-prefixed semantic versions', () => {
  assert.equal(parseVersionTag('v1.6.0'), '1.6.0');
  assert.equal(parseVersionTag('v2.0.1-beta.1'), '2.0.1-beta.1');
  assert.equal(parseVersionTag('v0.1.0'), '0.1.0');
});

test('parseVersionTag rejects tags outside the vX.Y.Z pattern', () => {
  for (const tag of ['1.6.0', 'v1.6', 'v1', 'v01.2.3', 'v1.2.3+build', 'release-1.6.0', '', null]) {
    assert.equal(parseVersionTag(tag), null, `tag should be invalid: ${String(tag)}`);
  }
});

test('resolveVersion prefers an explicit APP_VERSION override', () => {
  const result = resolveVersion({
    env: { APP_VERSION: 'v1.7.0', GITHUB_REF_TYPE: 'tag', GITHUB_REF_NAME: 'v9.9.9' },
    git: () => 'v8.8.8',
    packageVersion: '1.0.0',
  });

  assert.deepEqual(result, { version: '1.7.0', source: 'APP_VERSION' });
});

test('resolveVersion rejects invalid explicit overrides', () => {
  assert.throws(() => resolveVersion({ env: { APP_VERSION: '1.7' } }), /APP_VERSION inválido/);
});

test('resolveVersion uses the tag ref from GitHub Actions', () => {
  const result = resolveVersion({
    env: { GITHUB_REF_TYPE: 'tag', GITHUB_REF_NAME: 'v1.6.0' },
    git: () => 'v1.5.0',
  });

  assert.deepEqual(result, { version: '1.6.0', source: 'tag do GitHub' });
});

test('resolveVersion fails clearly when a pushed tag is not semantic', () => {
  assert.throws(
    () => resolveVersion({ env: { GITHUB_REF_TYPE: 'tag', GITHUB_REF_NAME: 'v1.6' } }),
    /não segue o padrão vX\.Y\.Z/,
  );
});

test('resolveVersion reads the exact tag on HEAD, then the nearest tag', () => {
  const exact = resolveVersion({
    env: {},
    git: (args) => (args.includes('--exact-match') ? 'v1.6.0' : 'v1.5.0'),
  });
  assert.deepEqual(exact, { version: '1.6.0', source: 'tag exata do commit' });

  const nearest = resolveVersion({
    env: {},
    git: (args) => (args.includes('--exact-match') ? '' : 'v1.5.0'),
  });
  assert.deepEqual(nearest, { version: '1.5.0', source: 'tag mais recente' });
});

test('resolveVersion rejects a malformed exact v* tag on HEAD', () => {
  assert.throws(
    () => resolveVersion({ env: {}, git: () => 'v1.6' }),
    /não segue o padrão vX\.Y\.Z/,
  );
});

test('resolveVersion falls back to package.json when there are no tags', () => {
  const result = resolveVersion({ env: {}, git: () => '', packageVersion: '1.5.0' });
  assert.equal(result.version, '1.5.0');
  assert.match(result.source, /package\.json/);
});

test('resolveVersion fails when no source is available', () => {
  assert.throws(
    () => resolveVersion({ env: {}, git: () => '', packageVersion: 'not-a-version' }),
    /Não foi possível resolver a versão/,
  );
});

test('renderVersionFile emits the generated TypeScript module', () => {
  assert.equal(
    renderVersionFile('1.6.0'),
    [
      '// Arquivo gerado por scripts/app-version.mjs a partir da tag de release.',
      '// Não edite à mão: rode `npm run version:generate` ou use os scripts do npm.',
      "export const APP_VERSION = '1.6.0';",
      '',
    ].join('\n'),
  );
});
