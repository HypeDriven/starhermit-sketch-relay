// Sketch Relay — "Pick your prompt": the Drawing pad deals a few prompts and
// the artist chooses one before drawing starts. Pure and deterministic.

export const CHOICE_COUNT = 3;

/**
 * The prompts offered on deal number `deal` (0, 1, 2 …): CHOICE_COUNT distinct
 * entries of `pool`, spread a third of the pool apart so a hand is not three
 * neighbours. Successive deals walk the whole pool and wrap.
 */
export function dealChoices(deal, pool, count = CHOICE_COUNT) {
  const n = pool.length;
  if (n === 0 || count <= 0) return [];
  const k = Math.min(count, n);
  const stride = Math.max(1, Math.floor(n / k));
  const start = ((Math.floor(deal) % n) + n) % n;
  const out = [];
  for (let i = 0; out.length < k && i < n * 2; i++) {
    const w = pool[(start + i * stride) % n];
    if (!out.includes(w)) out.push(w);
  }
  return out;
}

/** The chosen prompt when `index` selects one of the dealt choices; otherwise null. */
export function pickChoice(choices, index) {
  return Number.isInteger(index) && index >= 0 && index < choices.length ? choices[index] : null;
}
