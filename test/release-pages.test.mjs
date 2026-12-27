import test from 'node:test';
import assert from 'node:assert/strict';
import { releaseProblems } from '../scripts/release-pages.mjs';
import { ASSETS, REPO } from '../src/data/site.js';

const files = Object.values(ASSETS);
const release = {
  version: '1.2.3', commit: 'e'.repeat(40), date: '1 December 2026', published: true, notarized: true,
  assets: Object.fromEntries(files.map((file, i) => [file, { bytes: 123 + i, sha256: String(i + 1).repeat(64) }])),
};
const version = '<span data-release="version">1.2.3</span>';
const url = (file) => `${REPO}/releases/download/v${release.version}/${file}`;
const home = version + ['hero', 'final'].map((spot) => `<a data-dl="${spot}" href="${url(ASSETS.mac)}">Mac</a>`).join('');
const tag = `v${release.version}`;
const notes = `${REPO}/releases/tag/${tag}`;
const sums = `${REPO}/releases/download/${tag}/SHA256SUMS`;
const metadata = `<a data-release="notes" href="${notes}">Notes</a><a href="${sums}">SHA256SUMS</a>`;
const download = version + metadata + files.map((file) =>
  `<div data-asset="${file}">${file === ASSETS.mac ? '<p data-signing>Signed</p>' : ''}<a href="${url(file)}">Download</a><code data-sha="${file}">${release.assets[file].sha256}</code></div>`,
).join('');

test('release metadata alone cannot open downloads', () => {
  assert.deepEqual(releaseProblems(release, home, download), []);
  for (const change of [{ published: false }, { notarized: false }, { date: '' }, { commit: '' }]) {
    assert.ok(releaseProblems({ ...release, ...change }, home, download).length);
  }
});

test('both pages must offer the current files with the checksum beside the right link', () => {
  const swapped = download.replaceAll(/[12]{64}/g, (sha) => sha.startsWith('1') ? '2'.repeat(64) : '1'.repeat(64));
  for (const [label, first, second] of [
    ['old version', home.replace('1.2.3', '1.2.2'), download],
    ['missing page', home, ''],
    ['disabled hero', home.replace(url(ASSETS.mac), '#'), download],
    ['missing file', home, download.replace(url(ASSETS.debArm), '#')],
    ['other checksum', home, swapped],
    ['no signing statement', home, download.replace('data-signing', '')],
  ]) assert.ok(releaseProblems(release, first, second).length, label);
});

test('an x64 link in the arm64 row sends the wrong package even with both checksums present', () => {
  const x64 = url(ASSETS.debX64);
  const arm = url(ASSETS.debArm);
  const crossed = download.replace(x64, '#swap').replace(arm, x64).replace('#swap', arm);
  assert.equal(releaseProblems(release, home, crossed).length, 2);
});

test('the notes and checksum file point to the same tag as the installers', () => {
  for (const link of [notes, sums]) {
    const stale = download.replace(link, link.replace(tag, 'v1.0.0'));
    assert.ok(releaseProblems(release, home, stale).length, link);
  }
  assert.ok(releaseProblems(release, home, download.replace(metadata, '')).length);
  const oldNotes = `<a href="${REPO}/releases/tag/v1.0.0" data-release="notes">Older notes</a>`;
  assert.ok(releaseProblems(release, home, download + oldNotes).length);
  assert.ok(releaseProblems(release, home, download.replaceAll('/download/' + tag, '/latest/download')).length);
});
