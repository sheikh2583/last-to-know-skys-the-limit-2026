import { formatMetres } from '../core/scoring.js';
import { REVEAL } from './arena.js';
import { clearestSpot, courtOn, toSheet } from './frame.js';
import { byId, formatScore, write } from './hud.js';
import { drawPip, starsSvg } from './pip.js';

/** @type {Record<import('../core/scoring.js').GradeId, import('./pip.js').Mood>} */
const MOODS = { 'dead-on': 'wow', close: 'happy', wide: 'think', lost: 'oops', late: 'oops' };

/** @param {import('../core/view.js').RevealView} reveal */
const nameBonus = ({ streak }) => ({ bullseye: 'Bullseye', streak: `${streak} in a row`, gold: 'Golden level' });

/** What Pip wears, once the window knows. */
let outfit = '';
/** @param {string} id */
export const dressPip = (id) => { outfit = id; };

/**
 * How the call went, shown once the replay has run. It is placed where it covers least of the replay, and a great call
 * looks nothing like a miss.
 * @param {import('../core/view.js').View | null} view
 * @param {import('./frame.js').Placement} court where the court is, in the units of the sign's own surroundings
 * @param {number} [below] height to leave free at the bottom, for another sign
 */
export function drawVerdict(view, court, below = 0) {
  const reveal = view?.reveal ?? null;
  const verdict = byId('verdict');
  if (!view || !reveal || reveal.clock < REVEAL.verdict) {
    verdict.hidden = true;
    delete verdict.dataset.placed;
    return;
  }
  verdict.hidden = false;
  verdict.dataset.grade = reveal.grade.id;
  write(byId('grade'), reveal.grade.word, 21);
  write(byId('points'), reveal.points ? `+${formatScore(reveal.points)}` : 'No points');
  write(byId('detail'), reveal.miss === null
    ? 'The clouds cleared first'
    : `${formatMetres(reveal.miss)} off at ${reveal.multiplier.toFixed(1)}\u00d7${view.weight === 2 && reveal.points ? ', doubled' : ''}`);
  drawPip(byId('cheer'), MOODS[reveal.grade.id], outfit);
  const stars = byId('stars');
  if (stars.dataset.won !== `${view.round}/${reveal.stars}`) {
    stars.dataset.won = `${view.round}/${reveal.stars}`;
    stars.setAttribute('aria-label', `${reveal.stars} of 3 stars`);
    stars.innerHTML = starsSvg(reveal.stars);
  }
  const bonuses = byId('bonuses');
  bonuses.hidden = !reveal.bonuses.length;
  const chips = reveal.bonuses.map(({ id, points }) => ({ id, says: `${nameBonus(reveal)[id]} +${points}` }));
  const said = chips.map(({ says }) => says).join();
  if (bonuses.dataset.said !== said) {
    bonuses.dataset.said = said;
    bonuses.replaceChildren(...chips.map(({ id, says }) => {
      const chip = document.createElement('div');
      chip.className = `chip ${id}`;
      write(chip, says);
      return chip;
    }));
  }

  const key = [view.round, court.scale, court.x, court.y, court.turned].join();
  if (verdict.dataset.placed === key) return;
  verdict.dataset.placed = key;
  const named = reveal.runners.find(({ kind }) => kind === reveal.target);
  const points = [
    { at: reveal.truth, matters: 9 },
    ...(reveal.call ? [{ at: reveal.call, matters: 6 }] : []),
    ...view.towers.map((at) => ({ at, matters: 2 })),
    ...(named?.trail ?? []).map((at) => ({ at, matters: 3 })),
  ].map(({ at, matters }) => ({ ...toSheet(court, at), matters }));
  const area = courtOn(court, 14);
  const spot = clearestSpot(
    { width: verdict.offsetWidth, height: verdict.offsetHeight },
    { ...area, bottom: area.bottom - below },
    points,
  );
  verdict.style.left = `${spot.x}px`;
  verdict.style.top = `${spot.y}px`;
}
