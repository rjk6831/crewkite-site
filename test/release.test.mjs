import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { facts, fill } from '../scripts/fill-release.mjs';
import { DL, REPO, url } from '../src/data/site.js';
import { RELEASE } from '../src/data/release.js';

const names = Object.keys(RELEASE.assets);
const commit = 'c'.repeat(40);
const sha = (i) => String(i + 1).repeat(64);
const sums = names.map((n, i) => `${sha(i)}  ${n}`).join('\n');
const release = (over = {}) => ({ tag_name: 'v9.9.9', published_at: '2026-12-31T23:30:00Z', assets: names.map((name, i) => ({ name, size: 1000 + i, digest: `sha256:${sha(i)}` })), ...over });

test('a published release fills in every fact and leaves no placeholder', async () => {
  const text = fill(await readFile(new URL('../src/data/release.js', import.meta.url), 'utf8'), facts(release(), sums, commit, names));
  const { RELEASE: made } = await import(`data:text/javascript,${encodeURIComponent(text)}`);
  assert.doesNotMatch(text, /RELEASE-DAY/);
  assert.equal(made.commit, commit);
  assert.equal(made.date, '31 December 2026');
  assert.deepEqual(names.map((n) => [made.assets[n].bytes, made.assets[n].sha256]), names.map((_, i) => [1000 + i, sha(i)]));
});

test('a draft, a missing file or a checksum that differs is refused', () => {
  assert.throws(() => facts(release({ draft: true }), sums, commit, names), /not published/);
  assert.throws(() => facts(release({ assets: release().assets.slice(1) }), sums, commit, names), /not in the release/);
  assert.throws(() => facts(release(), sums.replace(sha(0), sha(8)), commit, names), /disagree/);
});

test('the installer, checksum file and release notes all name the displayed tag', () => {
  const tag = `v${RELEASE.version}`;
  assert.equal(RELEASE.notesUrl, `${REPO}/releases/tag/${tag}`);
  assert.equal(`${DL}/SHA256SUMS`, `${REPO}/releases/download/${tag}/SHA256SUMS`);
  for (const file of names) assert.equal(url(file), `${REPO}/releases/download/${tag}/${file}`);
});
