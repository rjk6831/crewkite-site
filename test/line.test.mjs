// The line's planned parts: none may read as shipped before its release, and the reader holds the
// Accept and Merge gates in the figure. The page tests need Playwright and the built site.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { ARCS, HOOKED, PARTS, RUNS, STATIONS, reached } from '../src/data/line.js';
import { RELEASE } from '../src/data/release.js';

let chromium;
try { ({ chromium } = await import('playwright')); } catch { /* skipped below */ }
const dist = new URL('../dist', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2' };

test('versions compare by number', () => {
  assert.equal(reached('1.2.0', '1.1.9'), false);
  assert.equal(reached('1.2.0', '1.2.0'), true);
  assert.equal(reached('1.2.0', '1.10.0'), true);
});

test('a part reads as shipped only once its release is out and its words are checked', () => {
  for (const p of PARTS) assert.equal(p.on, p.checked && reached(p.ships, RELEASE.version), p.id);
});

test('every run uses real stations and never passes Accept or Merge without waiting', () => {
  const ids = [...STATIONS.map((s) => s.id), ...ARCS.map((a) => a.id), ...HOOKED.map((id) => `hook-${id}`)];
  for (const { id, steps } of RUNS) steps.forEach(([station, state], i) => {
    assert.ok(ids.includes(station), `${id}: ${station}`);
    if (state === 'pass' && ['accept', 'merge'].includes(station)) assert.ok(steps.slice(0, i).some((x) => x[0] === station && x[1] === 'wait'), id);
    if (id === 'loop') assert.ok(station !== 'merge' && !(station === 'accept' && state === 'pass'), 'a loop never accepts or merges');
    if (station === 'check') assert.equal(steps[i - 1][0], 'hook-check', `${id}: a hook starts the checks`);
  });
});

test('the change waits at Accept and at Merge, and a check that keeps failing holds it', { skip: !chromium }, async () => {
  const browser = await chromium.launch();
  const server = createServer(async (req, res) => {
    const p = new URL(req.url, 'http://x').pathname;
    const file = p === '/' ? 'index.html' : p.slice(1);
    try { const body = await readFile(join(dist, file)); res.setHeader('content-type', TYPES[extname(file)] || 'application/octet-stream'); res.end(body); } catch { res.statusCode = 404; res.end(); }
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  try {
    const page = await (await browser.newContext({ reducedMotion: 'reduce' })).newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`);
    const line = page.locator('[data-line]');
    const state = () => line.locator('[data-st]').evaluateAll((all) => all.map((s) => s.dataset.s || '-').join(' '));
    const go = line.locator('[data-line-go]');
    await line.getByRole('button', { name: 'The review finds a bug' }).click();
    assert.equal(await state(), 'pass pass pass pass wait -');
    assert.equal(await go.textContent(), 'Accept');
    await go.click();
    assert.equal(await state(), 'pass pass pass pass pass wait');
    await go.click();
    assert.equal(await state(), 'pass pass pass pass pass pass');
    await line.getByRole('button', { name: 'A check keeps failing' }).click();
    assert.equal(await state(), 'pass pass held - - -');
    assert.equal(await go.textContent(), 'Run again');
    await line.getByRole('button', { name: 'A loop starts the runs' }).click();
    assert.equal(await state(), 'pass pass pass pass ready -');
    assert.equal(await line.locator('[data-arc=loop]').getAttribute('data-on'), 'held');
  } finally { await browser.close(); server.close(); }
});
