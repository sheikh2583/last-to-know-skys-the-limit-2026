import assert from 'node:assert/strict';
import { test } from 'node:test';
import { createLayout } from '../src/core/layout.js';
import { grow, levelOf, newGrowth, OUTFITS, parseGrowth, RANKS, rankOf, stepAfter, xpFor } from '../src/core/rewards.js';
import { rewardFor, starsFor } from '../src/core/scoring.js';

test('good calls in a row pay more each time, and a miss earns nothing whatever came before', () => {
  const call = { miss: 40, multiplier: 2, weight: 1, gold: false };
  assert.deepEqual([1, 2, 3, 6].map((run) => rewardFor({ ...call, run }).points), [200, 225, 250, 325]);
  assert.deepEqual(rewardFor({ ...call, miss: null, run: 0 }), { points: 0, stars: 0, bonuses: [] });
  assert.equal(rewardFor({ ...call, miss: 200, run: 0, gold: true }).points, 0);
});

test('every bonus shown is in the points', () => {
  const { points, bonuses, stars } = rewardFor({ miss: 5, multiplier: 3, weight: 2, run: 6, gold: false });
  assert.deepEqual(bonuses, [{ id: 'bullseye', points: 100 }, { id: 'streak', points: 125 }]);
  assert.equal(points, 600 + 100 + 125);
  assert.equal(stars, 3);
  assert.equal(rewardFor({ miss: 40, multiplier: 1, weight: 1, run: 1, gold: true }).points, 200);
});

test('stars follow how much of the most a call was worth', () => {
  assert.deepEqual([0, 0.1, 1.49, 1.5, 2.49, 2.5, 3].map(starsFor), [0, 1, 1, 2, 2, 3, 3]);
});

test('the golden level is one of the four in the middle, about as often each', () => {
  const seen = [0, 0, 0, 0, 0, 0];
  for (let seed = 0; seed < 4000; seed++) seen[createLayout(seed).gold ?? 0]++;
  assert.deepEqual([seen[0], seen[5]], [0, 0]);
  for (const count of seen.slice(1, 5)) assert.ok(count > 900 && count < 1100, String(seen));
});

test('ranks climb, and say how far the next one is', () => {
  assert.deepEqual(rankOf(0), { name: 'Rookie', next: 'Spotter', left: 500, along: 0 });
  assert.deepEqual(rankOf(1250), { name: 'Tracker', next: 'Navigator', left: 250, along: 0.5 });
  assert.equal(rankOf(99999).next, null);
  assert.deepEqual([...RANKS].sort((a, b) => a.from - b.from), RANKS);
});

test('Pip goes up a level at the right moment and wears the latest thing', () => {
  assert.deepEqual([levelOf(0).level, levelOf(99).level, levelOf(100).level, levelOf(100 + stepAfter(2)).level], [1, 1, 2, 3]);
  assert.equal(levelOf(0).outfit, '');
  for (const { level, id } of OUTFITS) {
    let xp = 0;
    for (let at = 1; at < level; at++) xp += stepAfter(at);
    assert.equal(levelOf(xp).outfit, id);
    assert.notEqual(levelOf(xp - 1).outfit, id);
  }
  assert.ok(xpFor(0, 0) > 0, 'even a bad play brings something');
});

test('days in a row count across months and years, and a gap starts again', () => {
  let growth = newGrowth();
  /** @type {number[]} */
  const days = [];
  for (const day of ['2027-12-30', '2027-12-31', '2027-12-31', '2028-01-01', '2028-02-28', '2028-02-29', '2028-03-01', '2028-03-03']) {
    growth = grow(growth, 10, day);
    days.push(growth.days);
  }
  assert.deepEqual(days, [1, 2, 2, 3, 1, 2, 3, 1]);
  assert.deepEqual([growth.xp, growth.plays], [80, 8]);
  assert.deepEqual(parseGrowth(JSON.stringify(growth)), growth);
});

test('whatever is stored, Pip starts somewhere sensible', () => {
  for (const text of [null, '', '{', 'null', '[]', '{"xp":-5,"plays":1,"day":"2027-01-01","days":1}', '{"xp":"9","plays":1,"day":"x","days":1}']) {
    assert.deepEqual(parseGrowth(text), newGrowth());
  }
});
