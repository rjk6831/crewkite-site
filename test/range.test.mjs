import test from 'node:test';
import assert from 'node:assert/strict';
import { ranged } from '../worker/range.js';

const file = () => new Response('0123456789', { headers: { 'content-type': 'video/mp4', etag: '"a"' } });
const ask = (range, more = {}) => ranged(file(), new Headers({ ...(range && { range }), ...more }));

test('a range request gets only the bytes it asked for', async () => {
  for (const [range, body, where] of [['bytes=0-1', '01', '0-1'], ['bytes=4-', '456789', '4-9'], ['bytes=-3', '789', '7-9'], ['bytes=8-99', '89', '8-9']]) {
    const res = await ask(range);
    assert.equal(res.status, 206);
    assert.equal(res.headers.get('content-range'), `bytes ${where}/10`);
    assert.equal(res.headers.get('content-type'), 'video/mp4');
    assert.equal(await res.text(), body);
  }
});

test('a range past the end is refused, and anything else gets the whole file', async () => {
  const past = await ask('bytes=10-');
  assert.equal(past.status, 416);
  assert.equal(past.headers.get('content-range'), 'bytes */10');
  for (const res of [await ask(), await ask('bytes=0-1,4-5'), await ask('bytes=0-1', { 'if-range': '"b"' })]) {
    assert.equal(res.status, 200);
    assert.equal(await res.text(), '0123456789');
  }
});
