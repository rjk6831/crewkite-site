// The parts of the homepage that answer a click, against the built site in dist/, and the state each
// one is in without JavaScript or with reduced motion.
// Needs Playwright; the tests skip without it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';

let chromium;
try { ({ chromium } = await import('playwright')); } catch { /* skipped below */ }
const dist = new URL('../dist', import.meta.url).pathname;
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.png': 'image/png', '.mp4': 'video/mp4', '.webm': 'video/webm' };

async function open(options, path = '/') {
  const server = createServer(async (req, res) => {
    const p = new URL(req.url, 'http://x').pathname;
    const file = p === '/' ? 'index.html' : p.slice(1);
    try {
      const body = await readFile(join(dist, file));
      res.setHeader('content-type', TYPES[extname(file)] || 'application/octet-stream');
      res.end(body);
    } catch { res.statusCode = 404; res.end(); }
  });
  await new Promise((ok) => server.listen(0, '127.0.0.1', ok));
  const browser = await chromium.launch();
  const page = await (await browser.newContext({ viewport: { width: 1440, height: 900 }, colorScheme: 'dark', ...options })).newPage();
  const errors = [];
  page.on('pageerror', (e) => errors.push(String(e)));
  await page.goto(`http://127.0.0.1:${server.address().port}${path}`);
  return { page, errors, close: async () => { await browser.close(); server.close(); } };
}
const openPanels = (page) => page.$$eval('[data-panel]', (all) => all.filter((p) => !p.hasAttribute('hidden')).map((p) => p.id));

test('setup tabs follow a click, the arrow keys and a link to a panel', { skip: !chromium }, async () => {
  const { page, errors, close } = await open({ reducedMotion: 'reduce' }, '/#hooks');
  try {
    assert.deepEqual(await openPanels(page), ['hooks']);
    await page.getByRole('tab', { name: 'Loops' }).click();
    assert.deepEqual(await openPanels(page), ['loops']);
    await page.keyboard.press('ArrowRight');
    assert.deepEqual(await openPanels(page), ['graphs']);
    await page.keyboard.press('End');
    assert.deepEqual(await openPanels(page), ['results']);
    await page.keyboard.press('ArrowRight');
    assert.deepEqual(await openPanels(page), ['harness']);
    assert.equal(await page.locator('[data-tabs] [role=tab][tabindex="0"]').count(), 1);
    await page.evaluate(() => { location.hash = 'recipes'; });
    await page.waitForFunction(() => !document.getElementById('recipes').hasAttribute('hidden'));
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('work reaches set 2 only after Continue on set 2', { skip: !chromium }, async () => {
  const { page, close } = await open({});
  try {
    const sets = page.locator('[data-sets]');
    await sets.scrollIntoViewIfNeeded();
    await page.waitForFunction(() => document.querySelector('[data-sets]').dataset.step === 'paused', null, { timeout: 8000 });
    assert.deepEqual(await sets.locator('[data-kt^=s1]').allTextContents(), ['0', '0']);
    await page.waitForTimeout(600);
    assert.equal(await sets.getAttribute('data-step'), 'paused');
    await sets.getByRole('button', { name: 'Continue on set 2' }).click();
    assert.equal(await sets.getAttribute('data-step'), 'two');
    assert.match(await sets.getByRole('status').textContent(), /You chose set 2/);
  } finally { await close(); }
});

test('the budget turns amber at 80% and refuses the next turn at the limit', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    const bud = page.locator('[data-bud]');
    const at = async (cents) => {
      await bud.locator('input').evaluate((el, v) => { el.value = v; el.dispatchEvent(new Event('input')); }, cents);
      return [await bud.getAttribute('data-state'), await bud.locator('[data-bud-msg]').textContent()];
    };
    assert.equal((await at(3990))[0], 'under');
    assert.equal((await at(4000))[0], 'warn');
    const [state, text] = await at(5000);
    assert.equal(state, 'over');
    assert.match(text, /refused before it is sent/);
  } finally { await close(); }
});

test('a picture opens larger and closes with Escape', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    await page.locator('#providers [data-zoom]').first().click();
    const dialog = page.locator('[data-zoom-dialog]');
    assert.equal(await dialog.evaluate((d) => d.open), true);
    assert.match(await dialog.locator('img').getAttribute('src'), /-dark-2x\.webp$/);
    assert.notEqual(await dialog.locator('img').getAttribute('alt'), '');
    await page.keyboard.press('Escape');
    assert.equal(await dialog.evaluate((d) => d.open), false);
  } finally { await close(); }
});

test('without JavaScript every setup part shows and no dead control does', { skip: !chromium }, async () => {
  const { page, close } = await open({ javaScriptEnabled: false });
  try {
    assert.equal(await page.locator('[data-panel]:visible').count(), 7);
    assert.equal(await page.locator('[role=tablist]:visible, [data-zoom]:visible, [data-bud-control]:visible, [data-sets-go]:visible, .theme:visible').count(), 0);
    assert.equal(await page.locator('[data-sets]').getAttribute('data-step'), 'paused');
  } finally { await close(); }
});

test('a paused clip stays paused after it leaves the screen and comes back', { skip: !chromium }, async () => {
  const { page, errors, close } = await open({});
  try {
    const clip = page.locator('[data-clip="permission-gate"]');
    const paused = () => clip.locator('video:visible').evaluate((v) => v.paused);
    const inView = async () => { await clip.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' })); await page.waitForTimeout(400); };
    await inView();
    assert.equal(await paused(), false);
    await clip.getByRole('button', { name: 'Pause' }).click();
    await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(200);
    await inView();
    assert.equal(await paused(), true);
    await clip.getByRole('button', { name: 'Play' }).click();
    assert.equal(await paused(), false);
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('with reduced motion a clip keeps its own controls and does not start', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    const clip = page.locator('[data-clip="permission-gate"]');
    await clip.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    assert.deepEqual(await clip.locator('video:visible').evaluate((v) => [v.paused, v.controls]), [true, true]);
    assert.equal(await clip.locator('[data-clip-ctl]').isVisible(), false);
  } finally { await close(); }
});
