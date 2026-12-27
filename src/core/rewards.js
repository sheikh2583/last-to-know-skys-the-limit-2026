/**
 * What a play earns besides its score: a rank with the next one in sight, and food for Pip, who grows with every play
 * on this computer whoever plays it. None of it changes the score or the leaderboard.
 */

/** From lowest to highest. @type {readonly {name: string, from: number}[]} */
export const RANKS = Object.freeze([
  { name: 'Rookie', from: 0 },
  { name: 'Spotter', from: 500 },
  { name: 'Tracker', from: 1000 },
  { name: 'Navigator', from: 1500 },
  { name: 'Ace', from: 2000 },
  { name: 'Legend', from: 2500 },
]);

/**
 * @param {number} score
 * @returns {{name: string, next: string | null, left: number, along: number}} along: 0 to 1 of the way to the next rank
 */
export function rankOf(score) {
  const at = RANKS.findLastIndex(({ from }) => score >= from);
  const next = RANKS[at + 1];
  const { name, from } = RANKS[at];
  return next
    ? { name, next: next.name, left: next.from - score, along: (score - from) / (next.from - from) }
    : { name, next: null, left: 0, along: 1 };
}

/** @typedef {{xp: number, plays: number, day: string, days: number}} Growth days: played in a row, up to `day` */

/** What Pip wears from each level on. */
export const OUTFITS = Object.freeze([
  { level: 2, id: 'cap', name: 'a cap' },
  { level: 3, id: 'scarf', name: 'a scarf' },
  { level: 5, id: 'phones', name: 'headphones' },
  { level: 7, id: 'party', name: 'a party hat' },
  { level: 10, id: 'crown', name: 'a crown' },
]);

/** @returns {Growth} */
export function newGrowth() {
  return { xp: 0, plays: 0, day: '', days: 0 };
}

/** What it takes to get from a level to the next. @param {number} level */
export const stepAfter = (level) => 100 + 60 * (level - 1);

/**
 * @param {number} xp
 * @returns {{level: number, along: number, left: number, outfit: string, next: {level: number, name: string} | null}}
 */
export function levelOf(xp) {
  let level = 1;
  let rest = xp;
  while (rest >= stepAfter(level)) rest -= stepAfter(level++);
  const worn = OUTFITS.findLast((one) => one.level <= level);
  const next = OUTFITS.find((one) => one.level > level);
  return {
    level, along: rest / stepAfter(level), left: stepAfter(level) - rest,
    outfit: worn?.id ?? '', next: next ? { level: next.level, name: next.name } : null,
  };
}

/** Everybody who finishes brings something; a good play brings more. @param {number} score @param {number} stars */
export const xpFor = (score, stars) => 40 + Math.round(Math.max(0, score) / 10) + 5 * stars;

/** The day before one written YYYY-MM-DD. @param {string} day */
function dayBefore(day) {
  const [year, month, date] = day.split('-').map(Number);
  if (date > 1) return `${day.slice(0, 8)}${String(date - 1).padStart(2, '0')}`;
  const [y, m] = month > 1 ? [year, month - 1] : [year - 1, 12];
  const leap = (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
  const last = [31, leap ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][m - 1];
  return `${y}-${String(m).padStart(2, '0')}-${last}`;
}

/**
 * @param {Growth} growth
 * @param {number} xp
 * @param {string} day YYYY-MM-DD
 * @returns {Growth}
 */
export function grow(growth, xp, day) {
  const days = growth.day === day ? growth.days : growth.day === dayBefore(day) ? growth.days + 1 : 1;
  return { xp: growth.xp + xp, plays: growth.plays + 1, day, days };
}

/** Reads what was stored; anything odd starts afresh. @param {string | null} text @returns {Growth} */
export function parseGrowth(text) {
  try {
    const { xp, plays, day, days } = JSON.parse(text ?? '');
    const whole = [xp, plays, days].every((n) => Number.isInteger(n) && n >= 0 && n < 1e8);
    return whole && /^\d{4}-\d\d-\d\d$/.test(day) ? { xp, plays, day, days } : newGrowth();
  } catch {
    return newGrowth();
  }
}
