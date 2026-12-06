import test from 'node:test';
import assert from 'node:assert/strict';
import { hasLocalDisclosure } from '../scripts/local-disclosure.mjs';

test('release disclosure states the measured Local limit', () => {
  const disclosure = 'Local model benchmarking is ongoing. On our multi-file coding task, CrewKite has not yet demonstrated repeatable end-to-end completion with the tested 20B model at 8K context.';
  assert.equal(hasLocalDisclosure(`<p>${disclosure}</p>`), true);
  assert.equal(hasLocalDisclosure('<p>Local benchmarking is ongoing.</p>'), false);
});
