import { PX_PER_METRE, SCORING, TIMING } from './config.js';

/** @typedef {'dead-on' | 'close' | 'wide' | 'lost' | 'late'} GradeId */

/**
 * Climbs while the clouds are down. When the clouds part it drops to the start and climbs again from the
 * moment they close: a look at the runner is worth having, so it has a price.
 * @param {number} held seconds since the clouds closed
 * @param {number | null} [glimpseAt] when this round's glimpse opens, on the same clock
 */
export function multiplierAt(held, glimpseAt = null) {
  const climbing = glimpseAt !== null && held >= glimpseAt ? held - glimpseAt - TIMING.glimpse : held;
  const f = Math.min(1, Math.max(0, climbing / SCORING.multiplierTime));
  return SCORING.multiplierStart + (SCORING.multiplierEnd - SCORING.multiplierStart) * f;
}

/** 1 within the full radius, 0 beyond the zero radius, a straight line between. @param {number} miss */
export function closenessAt(miss) {
  return Math.min(1, Math.max(0, (SCORING.zero - miss) / (SCORING.zero - SCORING.full)));
}

/**
 * Closeness times multiplier, and a flat bonus for a call that is dead on.
 * @param {number} miss px
 * @param {number} multiplier
 * @param {number} weight
 */
export function pointsFor(miss, multiplier, weight) {
  const bonus = miss <= SCORING.deadOn ? SCORING.bonus : 0;
  return Math.round((SCORING.base * closenessAt(miss) * multiplier + bonus) * weight);
}

/**
 * @param {number | null} miss px, or null when no call was made
 * @returns {{id: GradeId, word: string}}
 */
export function gradeFor(miss) {
  if (miss === null) return { id: 'late', word: 'Too late' };
  if (miss <= SCORING.deadOn) return { id: 'dead-on', word: 'Dead on' };
  if (miss <= SCORING.full) return { id: 'close', word: 'Close' };
  if (miss < SCORING.zero) return { id: 'wide', word: 'Wide' };
  return { id: 'lost', word: 'Lost them' };
}

/** @typedef {{id: 'bullseye' | 'streak' | 'gold', points: number}} Bonus */

/** Stars for one call, from what it scored before any bonus. @param {number} worth closeness times multiplier, 0 to 3 */
export const starsFor = (worth) => (worth >= 2.5 ? 3 : worth >= 1.5 ? 2 : worth > 0 ? 1 : 0);

/**
 * Everything one call earns in a game for one.
 * @param {{miss: number | null, multiplier: number, weight: number, run: number, gold: boolean}} call
 *   run: good calls in a row, this one included; gold: this is the golden level
 * @returns {{points: number, stars: number, bonuses: Bonus[]}}
 */
export function rewardFor({ miss, multiplier, weight, run, gold }) {
  if (miss === null) return { points: 0, stars: 0, bonuses: [] };
  const plain = pointsFor(miss, multiplier, weight);
  /** @type {Bonus[]} */
  const extra = [
    ...(run >= 2 ? [{ id: /** @type {const} */ ('streak'), points: SCORING.streakStep * (run - 1) }] : []),
    ...(gold && plain > 0 ? [{ id: /** @type {const} */ ('gold'), points: SCORING.gold }] : []),
  ];
  return {
    points: extra.reduce((sum, { points }) => sum + points, plain),
    stars: starsFor(closenessAt(miss) * multiplier),
    // The bullseye is part of the plain points already; it is listed so the player sees it.
    bonuses: [...(miss <= SCORING.deadOn ? [{ id: /** @type {const} */ ('bullseye'), points: SCORING.bonus * weight }] : []), ...extra],
  };
}

/**
 * Calls in a row, up to the last one, that were Close or better.
 * @param {readonly {grade: {id: GradeId}}[]} results
 */
export function streakOf(results) {
  let run = 0;
  for (const { grade } of results) run = grade.id === 'dead-on' || grade.id === 'close' ? run + 1 : 0;
  return run;
}

/** @param {number} px */
export function toMetres(px) {
  return px / PX_PER_METRE;
}

/**
 * @param {number} px
 * @returns {string} for example "3.2 m"
 */
export function formatMetres(px) {
  return `${toMetres(px).toFixed(1)} m`;
}
