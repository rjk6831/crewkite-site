import { test } from 'node:test';
import assert from 'node:assert/strict';
import { macPreviewProblems } from '../scripts/release-pages.mjs';
import { ASSETS, REPO } from '../src/data/site.js';
import { RELEASE } from '../src/data/release.js';

test('the Mac preview keeps its own tag and hash when the stable file has the same name', () => {
  const tag = 'v1.4.0-mac.1';
  const url = REPO + '/releases/download/' + tag + '/' + ASSETS.mac;
  const digest = 'f'.repeat(64);
  const page = '<section id="mac-preview"><a href="' + url + '">Mac</a><code data-astro-cid-test>' + digest +
    '</code><button data-copy="' + digest + '">Copy</button></section>';
  const preview = { tag, sha256: digest };
  assert.deepEqual(macPreviewProblems(preview, page), []);
  for (const wrong of [
    page.replace(tag, 'v' + RELEASE.version),
    page.replaceAll(digest, RELEASE.assets[ASSETS.mac].sha256),
    page.replace('data-copy=', 'data-copy-sha='),
    page.replace('<a ', '<a data-dl="hero" '),
    page.replace('<code ', '<code data-sha="' + ASSETS.mac + '" '),
    page.replace(digest, RELEASE.assets[ASSETS.mac].sha256),
    page.replace('</code>', '</code><code>' + digest + '</code>'),
    page.replace('mac-preview', 'macos'),
  ]) assert.ok(macPreviewProblems(preview, wrong).length);
});
