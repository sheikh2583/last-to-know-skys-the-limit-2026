import { ROUNDS } from '../core/config.js';
import { pointAt } from '../core/path.js';
import { REVEAL } from './arena.js';
import { toSheet } from './frame.js';
import { byId, write } from './hud.js';
import { drawPip } from './pip.js';

/**
 * Pip's sign along the bottom: all through the practice round, and for a moment as each round of a
 * play opens, because each brings something new.
 */

/** Seconds under cloud before the practice round asks for the call. */
const ASK = 1.6;

/** The answer has been shown and it is up to the player to go on. @param {import('../core/view.js').View} view */
const practised = (view) => view.reveal !== null && view.phase === 'reveal' && view.reveal.clock >= REVEAL.verdict;

/**
 * @param {import('../core/view.js').View} view
 * @param {'play' | 'duel' | null} next what the practice is for
 * @returns {[string, string, import('./pip.js').Mood]} what to do, why, and how Pip looks saying it
 */
function lesson(view, next) {
  switch (view.phase) {
    case 'intro':
      return ["Hi, I'm Pip!", 'Let me show you. This one is free', 'hello'];
    case 'watch':
      return ['Follow the blue circle', 'See how fast it goes, and which way', 'point'];
    case 'closing':
      return ['Here come the clouds', 'It keeps moving underneath', 'wow'];
    case 'cover':
      if (view.clock < ASK) return ['Here come the clouds', 'It keeps moving underneath', 'wow'];
      return stuck(view)
        ? ['Try right here', 'Next time, count its steps in your head', 'point']
        : ['Where is it now? Tap!', 'Wait for up to 3 times the points', 'think'];
    case 'hold':
      return ['Locked in!', 'The crowd sees the answer before you do', 'think'];
    default: {
      if (!practised(view)) return ['There it is', 'The line shows how far off you were', 'point'];
      const near = view.reveal !== null && view.reveal.points > 0;
      return [
        near ? 'You got it!' : 'So close!',
        next === 'duel' ? 'Now both of you call the same runner'
          : near ? 'Six levels, three stars each. Ready?' : 'It had moved on. One more try?',
        near ? 'happy' : 'oops',
      ];
    }
  }
}

/** The time in practice has run out and there is still no call. @param {import('../core/view.js').View} view */
const stuck = (view) => view.phase === 'cover' && view.clock >= view.length;

/** What opens a level: its name, and what is new or at stake. @param {import('../core/view.js').View} view @returns {[string, string, import('./pip.js').Mood]} */
function opening(view) {
  const { name, tip } = ROUNDS[view.round];
  return [`Level ${view.round + 1}: ${name}`, tip ?? '', view.gold ? 'wow' : view.streak >= 2 ? 'happy' : 'point'];
}

/**
 * @param {import('../core/view.js').View | null} view
 * @param {{practice: boolean, next: 'play' | 'duel' | null, outfit: string, truth: import('../core/path.js').Point | null}} about
 *   truth: where the practice runner is, for whoever cannot say
 * @param {import('./frame.js').Placement} court
 */
export function drawCoach(view, { practice, next, outfit, truth }, court) {
  const coach = byId('coach');
  const ring = byId('ring');
  // The last round has a sign of its own, and a game for two says whose turn it is.
  const opens = view?.phase === 'intro' && !view.duel && view.weight === 1;
  coach.hidden = !view || !(practice || opens);
  const lost = view !== null && practice && stuck(view);
  ring.hidden = !view || !practice || !(view.phase === 'intro' || view.phase === 'watch' || lost);
  if (!view || coach.hidden) return;

  const [say, why, mood] = practice ? lesson(view, next) : opening(view);
  drawPip(byId('guide'), mood, outfit);
  write(byId('say'), say);
  write(byId('why'), why);
  const done = practice && practised(view);
  coach.classList.toggle('practice', practice);
  byId('skip-practice').hidden = !practice || done;
  byId('practise').hidden = !done;
  byId('go').hidden = !done;

  const runner = view.runners[0];
  const spot = lost ? truth : runner && pointAt(runner.path, runner.speed * (view.clock - runner.since));
  if (ring.hidden || !spot) return;
  const at = toSheet(court, spot);
  ring.style.left = `${at.x}px`;
  ring.style.top = `${at.y}px`;
}
