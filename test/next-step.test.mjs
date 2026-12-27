// The "Who takes the next step?" example in Safety, against the built site in dist/. It is radio
// buttons and CSS, so every check here also runs with scripts off.
// Needs Playwright; the test skips without it.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

let chromium;
try { ({ chromium } = await import('playwright')); } catch { /* skipped below */ }
const page = async () => (await readFile(new URL('../dist/index.html', import.meta.url), 'utf8'));

test('one choice shows what follows, by keyboard, with no script and at a fixed height', { skip: !chromium }, async () => {
  const html = await page();
  const browser = await chromium.launch();
  try {
    for (const javaScriptEnabled of [true, false]) for (const width of [320, 390, 1440]) {
      const p = await (await browser.newContext({ viewport: { width, height: 900 }, javaScriptEnabled, reducedMotion: 'reduce' })).newPage();
      await p.route('**/*', (r) => (r.request().url() === 'http://site.test/' ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort()));
      await p.goto('http://site.test/');
      const box = p.locator('#next-step');
      const at = `${width}, scripts ${javaScriptEnabled}`;
      const shown = async () => [await box.locator('[data-next=stay]').isVisible(), await box.locator('[data-next=move]').isVisible()];
      assert.match(await box.locator('.tag').first().innerText(), /simulation/i, at);
      assert.deepEqual(await shown(), [true, false], at);
      const tall = (await box.boundingBox()).height;
      await box.getByRole('radio', { name: 'Anthropic keeps going' }).focus();
      await p.keyboard.press('ArrowDown');
      assert.equal(await box.getByRole('radio', { name: 'OpenAI takes over' }).isChecked(), true, at);
      assert.deepEqual(await shown(), [false, true], at);
      assert.equal((await box.boundingBox()).height, tall, `${at}: the height stays`);
      await box.getByText('Anthropic keeps going', { exact: true }).click();
      assert.deepEqual(await shown(), [true, false], at);
      const wide = await box.evaluate((el) => [...el.querySelectorAll('*')].filter((x) => !x.closest('.sr') && x.getBoundingClientRect().right > el.getBoundingClientRect().right + 1).length);
      assert.equal(wide, 0, `${at}: nothing runs past the card`);
    }
  } finally { await browser.close(); }
});

test('a browser without :has() shows both outcomes and keeps the focus ring', { skip: !chromium }, async () => {
  const html = (await page()).replaceAll(':has(', ':no-has(');
  const browser = await chromium.launch();
  try {
    const p = await (await browser.newContext({ viewport: { width: 390, height: 900 } })).newPage();
    await p.route('**/*', (r) => (r.request().url() === 'http://site.test/' ? r.fulfill({ contentType: 'text/html', body: html }) : r.abort()));
    await p.goto('http://site.test/');
    const box = p.locator('#next-step');
    const [a, b] = [await box.locator('[data-next=stay]').boundingBox(), await box.locator('[data-next=move]').boundingBox()];
    assert.ok(b.y >= a.y + a.height, 'one outcome under the other');
    await box.getByRole('radio', { name: 'Anthropic keeps going' }).focus();
    await p.keyboard.press('ArrowDown');
    const ring = await box.getByRole('radio', { name: 'OpenAI takes over' }).evaluate((el) => { const c = getComputedStyle(el); return [el.matches(':focus-visible'), c.outlineStyle, parseFloat(c.outlineWidth)]; });
    assert.equal(ring[0], true);
    assert.notEqual(ring[1], 'none');
    assert.ok(ring[2] > 0);
  } finally { await browser.close(); }
});
