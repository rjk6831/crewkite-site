// The parts of the homepage that answer a click, against the built site in dist/, and the state each
// one is in without JavaScript or with reduced motion.
// Needs Playwright; the tests skip without it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { join, extname } from 'node:path';
import { RELEASE } from '../src/data/release.js';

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

test('with reduced motion a keyboard opens provider notes and answers without a transition', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    const durations = {};
    for (const selector of ['[data-prov-row]', '#faq details']) {
      const details = page.locator(selector).first();
      await details.locator('summary').press('Enter');
      assert.equal(await details.evaluate((el) => el.open), true);
      durations[selector] = await details.evaluate((el) => getComputedStyle(el, '::details-content').transitionDuration);
    }
    assert.deepEqual(durations, { '[data-prov-row]': '0s', '#faq details': '0s' });
  } finally { await close(); }
});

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

const planState = (sets) => sets.evaluate((el) => {
  const plan = el.querySelector('[data-plan]:not([hidden])');
  return {
    step: el.dataset.step,
    rows: [...plan.querySelectorAll('[data-lane]')].map((l) => [...l.querySelectorAll('.lane-track i')].map((i) => `${i.dataset.c}@${Math.round(i.style.getPropertyValue('--at'))}`).join(' ')),
    left: [...el.querySelectorAll('[data-kt]')].map((k) => k.textContent).join(' '),
    line: el.querySelector('[data-sets-line]').textContent,
  };
});

test('four lanes run at once on two sets and wait for each other on one', { skip: !chromium }, async () => {
  const { page, errors, close } = await open({ reducedMotion: 'reduce' });
  try {
    const sets = page.locator('[data-sets]');
    const run = sets.locator('[data-sets-go]');
    await run.click();
    assert.deepEqual(await planState(sets), { step: 'done', rows: ['a@0 a@29', 'o@0 o@29', 'a@0 a@29', 'o@0 o@29'], left: '69 52 60 46', line: 'Plan finished. Four lanes worked at once.' });
    for (const n of [3, 4]) await sets.getByRole('group', { name: `Account set for slice ${n}` }).getByText('Set 1').click();
    assert.equal(await sets.getAttribute('data-step'), 'ready');
    await run.click();
    const one = await planState(sets);
    assert.match(one.line, /Up to two lanes worked at once\. Lanes on the same account wait/);
    assert.equal(one.left, '57 40 72 58');
    await sets.getByRole('button', { name: 'Reset' }).click();
    assert.equal(await sets.locator('[data-plan=lanes] [value="2"]:checked').count(), 2);
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('a review runs beside the next build when the two roles are on different sets', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    const sets = page.locator('[data-sets]');
    await sets.getByRole('button', { name: 'A builder and a reviewer at the same time' }).click();
    assert.match((await planState(sets)).line, /Each review ran while the next slice was built/);
    await sets.getByRole('group', { name: 'Account set for reviewer' }).getByText('Set 1').click();
    await sets.locator('[data-sets-go]').click();
    assert.match((await planState(sets)).line, /took turns/);
  } finally { await close(); }
});

test('a lane at its usage stop opens its next step on Google and never on the other account', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    const sets = page.locator('[data-sets]');
    await sets.getByRole('button', { name: 'A usage stop moves one lane' }).click();
    const done = await planState(sets);
    assert.deepEqual(done.rows.map((r) => r.replace(/@\d+/g, '')), ['a g', 'o o', 'a a']);
    assert.equal(done.left, '69 1 72 46');
    assert.match(done.line, /Slice 1 ended on Google and kept its set/);
    assert.equal(await sets.locator('[data-plan=stop] [data-lane="1"] :checked').inputValue(), '1');
    assert.deepEqual(await sets.locator('[data-scene]').evaluateAll((all) => all.map((x) => x.querySelector('button').getAttribute('aria-pressed'))), ['false', 'false', 'true']);
  } finally { await close(); }
});

test('a kite slice names its provider, and a line runs from Gx to the Grok half', { skip: !chromium }, async () => {
  for (const width of [1440, 1024, 390, 340]) {
    const { page, errors, close } = await open({ reducedMotion: 'reduce', viewport: { width, height: 900 } });
    try {
      const prov = page.locator('[data-prov]');
      await prov.locator('.klive').evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
      await prov.locator('.l-line[d]').waitFor({ state: 'attached' });
      const off = await prov.evaluate((el) => {
        const mid = (r) => [r.left + r.width / 2, r.top + r.height / 2];
        const [from, to] = [...el.querySelectorAll('.l-knot')].map((k) => mid(k.getBoundingClientRect()));
        const tile = el.querySelector('[data-prov-row="x"] .fam').getBoundingClientRect();
        return { slice: document.elementsFromPoint(...from).map((n) => n.dataset.slice).find(Boolean), x: Math.abs(to[0] - mid(tile)[0]), y: Math.abs(to[1] - tile.top) };
      });
      assert.equal(off.slice, 'x', `${width}: the line starts on the Grok slice`);
      assert.ok(off.x < 2 && off.y < 6, `${width}: the line ends at the Grok tile`);
      assert.equal(await prov.locator('[data-nod].on').textContent(), 'G, O, A, L. Yes, we noticed.');
      await prov.locator('[data-slice=a]').hover();
      assert.match(await prov.locator('[data-nod].on').textContent(), /^A is Anthropic/);
      assert.equal(await prov.locator('[data-letter].lit').count(), 1);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), 0, `${width}: nothing runs off the side`);
      assert.deepEqual(errors, []);
    } finally { await close(); }
  }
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
    assert.match(await dialog.locator('img').getAttribute('src'), /-dark-2x\.webp\?v=[0-9a-f]{8}$/);
    assert.notEqual(await dialog.locator('img').getAttribute('alt'), '');
    await page.keyboard.press('Escape');
    assert.equal(await dialog.evaluate((d) => d.open), false);
  } finally { await close(); }
});

test('without JavaScript every setup part shows and no dead control does', { skip: !chromium }, async () => {
  const { page, close } = await open({ javaScriptEnabled: false });
  try {
    assert.equal(await page.locator('[data-panel]:visible').count(), 7);
    assert.equal(await page.locator('[role=tablist]:visible, [data-zoom]:visible, [data-bud-control]:visible, [data-sets-ctl]:visible, .scene-go:visible, .theme:visible').count(), 0);
    assert.equal(await page.locator('[data-sets]').getAttribute('data-step'), 'ready');
  } finally { await close(); }
});

test('a paused clip stays paused after it leaves the screen and comes back', { skip: !chromium }, async () => {
  const { page, errors, close } = await open({});
  try {
    const clip = page.locator('[data-clip="showcase"]');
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

test('the lead clip plays its longer cut in place and goes back to the loop', { skip: !chromium }, async () => {
  const { page, errors, close } = await open({});
  try {
    const clip = page.locator('[data-clip="showcase"]');
    const state = () => clip.locator('video').evaluate((v) => [v.getAttribute('src').split('?')[0], v.loop, v.controls]);
    await clip.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.waitForTimeout(400);
    assert.deepEqual(await state(), ['/media/showcase-dark.mp4', true, false]);
    await clip.getByRole('button', { name: 'Watch the longer cut' }).click();
    assert.deepEqual(await state(), ['/media/showcase-full-dark.mp4', false, true]);
    assert.equal(await clip.getByRole('button', { name: 'Pause' }).count(), 0);
    await clip.getByRole('button', { name: 'Back to the loop' }).click();
    assert.deepEqual(await state(), ['/media/showcase-dark.mp4', true, false]);
    assert.deepEqual(errors, []);
  } finally { await close(); }
});

test('with reduced motion a clip keeps its own controls and does not start', { skip: !chromium }, async () => {
  const { page, close } = await open({ reducedMotion: 'reduce' });
  try {
    const clip = page.locator('[data-clip="showcase"]');
    await clip.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);
    assert.deepEqual(await clip.locator('video:visible').evaluate((v) => [v.paused, v.controls]), [true, true]);
    assert.equal(await clip.locator('[data-clip-ctl]').isVisible(), false);
  } finally { await close(); }
});

test('both download rows pair the Mac preview and Linux version with their own instructions', { skip: !chromium }, async () => {
  const { page, close } = await open({ javaScriptEnabled: false });
  try {
    for (const section of ['.hero', '.final']) {
      const links = page.locator(section + ' .hero-cta a');
      assert.match(await links.nth(0).innerText(), /Mac 1\.4 preview/i);
      assert.equal(await links.nth(0).getAttribute('href'), '/download#mac-preview');
      assert.equal((await links.nth(1).innerText()).trim(), `Linux ${RELEASE.version} preview`);
      assert.equal(await links.nth(1).getAttribute('href'), '/download#linux');
    }
  } finally { await close(); }
});
