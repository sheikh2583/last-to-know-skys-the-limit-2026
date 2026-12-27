import { FIELD } from './config.js';
import { Random } from './random.js';
import { advance, phaseLength } from './session.js';

/**
 * The practice round before a play: one slow runner on a nearly straight lane. Nothing in it can be too late, and
 * nothing is scored. It is an ordinary session of one round, so it looks and feels like the game it teaches.
 */

/** @type {import('./config.js').RoundSpec} */
const SPEC = Object.freeze({
  hint: 'Follow the blue circle', speed: 84, cover: 6.2, runners: 1, turn: false, glimpse: false, weight: 1,
});

/** How much slower the opening goes by, so there is time to read. */
const UNHURRIED = 0.55;

/**
 * The runner crosses the upper part of the court from its left edge, which leaves the lower part, and on an upright
 * phone the far end, free for the explanation.
 * @param {number} seed
 * @returns {import('./layout.js').Layout}
 */
export function createPracticeLayout(seed) {
  const random = new Random(seed ^ 0x9ac7);
  const lane = [
    { x: FIELD.left, y: random.between(340, 600) },
    { x: FIELD.right, y: random.between(340, 600) },
  ];
  return {
    seed,
    rounds: [{ spec: SPEC, runners: [{ kind: 0, speed: SPEC.speed, start: 70, lane, tower: null }], target: 0, glimpseAt: null }],
  };
}

/**
 * Moves time on, but never past the player: the clouds wait for a call, and the answer stays up until they go on.
 * @param {import('./session.js').Session} state
 * @param {number} seconds
 * @param {{crowd?: boolean}} [options]
 * @returns {import('./session.js').Session}
 */
export function advancePractice(state, seconds, options) {
  let next = state;
  let left = seconds;
  while (left > 0) {
    const waits = next.phase === 'cover' || next.phase === 'reveal';
    const rate = next.phase === 'intro' ? UNHURRIED : 1;
    const room = phaseLength(next) - next.clock;
    if (left * rate < room) return { ...next, clock: next.clock + left * rate };
    if (waits) return { ...next, clock: phaseLength(next) };
    left -= room / rate;
    next = advance(next, room, options);
  }
  return next;
}
