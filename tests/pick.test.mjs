// Sketch Relay — "Pick your prompt" tests.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { CHOICE_COUNT, dealChoices, pickChoice } from '../src/pick.js';
import { WORDS_BY_PLAYER } from '../src/rules.js';

const POOL = WORDS_BY_PLAYER.flat();

test('a deal offers three distinct prompts from the pool', () => {
  for (let d = 0; d < 80; d++) {
    const c = dealChoices(d, POOL);
    assert.equal(c.length, CHOICE_COUNT);
    assert.equal(new Set(c).size, CHOICE_COUNT);
    for (const w of c) assert.ok(POOL.includes(w));
  }
});

test('deals are deterministic, begin with the first prompt, and walk the pool', () => {
  assert.deepEqual(dealChoices(0, POOL), dealChoices(0, POOL));
  assert.equal(dealChoices(0, POOL)[0], 'apple');
  assert.equal(dealChoices(1, POOL)[0], 'bridge');
  assert.equal(new Set(Array.from({ length: POOL.length }, (_, d) => dealChoices(d, POOL)[0])).size, POOL.length);
  assert.deepEqual(dealChoices(POOL.length, POOL), dealChoices(0, POOL));
});

test('small pools and bad input are safe', () => {
  assert.deepEqual(dealChoices(0, []), []);
  assert.deepEqual(dealChoices(5, ['a', 'b']).sort(), ['a', 'b']);
  assert.equal(dealChoices(-1, POOL).length, CHOICE_COUNT);
});

test('picking selects only a dealt choice', () => {
  const c = dealChoices(0, POOL);
  assert.equal(pickChoice(c, 1), c[1]);
  assert.equal(pickChoice(c, 3), null);
  assert.equal(pickChoice(c, -1), null);
  assert.equal(pickChoice(c, 0.5), null);
});
