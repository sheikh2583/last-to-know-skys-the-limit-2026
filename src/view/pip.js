/**
 * Pip, the lookout: a round bird who shows newcomers the game, reacts to every call and grows with every play on this
 * computer. Drawn here from plain shapes in the game's own colours.
 */

/** @typedef {'hello' | 'point' | 'think' | 'wow' | 'happy' | 'oops'} Mood */

const INK = '#2a1a4a';
const LINE = `stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round"`;

/** Eyes: where the pupils look, or a line for a shut one. @type {Record<Mood, string>} */
const EYES = {
  hello: '<circle cx="84" cy="100" r="8"/><circle cx="126" cy="100" r="8"/>',
  point: '<circle cx="90" cy="98" r="8"/><circle cx="132" cy="98" r="8"/>',
  think: '<circle cx="86" cy="90" r="8"/><circle cx="128" cy="90" r="8"/>',
  wow: '<circle cx="82" cy="98" r="11"/><circle cx="126" cy="98" r="11"/>',
  happy: '',
  oops: '<circle cx="82" cy="106" r="6"/><circle cx="126" cy="106" r="6"/>',
};

/** @type {Record<Mood, string>} */
const BEAKS = {
  hello: '<path d="M90 122H122L106 144Z"/>',
  point: '<path d="M90 122H122L106 142Z"/>',
  think: '<path d="M94 124H118L106 138Z"/>',
  wow: '<path d="M88 120H124L106 156Z"/><path d="M97 128H115L106 146Z" fill="#c22f4e" stroke="none"/>',
  happy: '<path d="M86 118H126L106 154Z"/><path d="M96 127H116L106 145Z" fill="#c22f4e" stroke="none"/>',
  oops: '<path d="M92 134L106 122L120 134Z"/>',
};

/** Left wing, right wing. @type {Record<Mood, [string, string]>} */
const WINGS = {
  hello: ['M42 128C18 136 14 160 26 172C42 168 52 156 54 144', 'M166 118C190 106 198 84 190 68C172 72 160 90 158 106'],
  point: ['M42 128C18 136 14 160 26 172C42 168 52 156 54 144', 'M162 122C186 112 200 108 212 112C206 130 184 142 164 142'],
  think: ['M42 128C18 136 14 160 26 172C42 168 52 156 54 144', 'M168 138C176 160 158 172 140 164C140 150 150 142 160 134'],
  wow: ['M46 118C22 106 14 84 22 68C40 72 52 90 54 106', 'M166 118C190 106 198 84 190 68C172 72 160 90 158 106'],
  happy: ['M46 118C22 106 14 84 22 68C40 72 52 90 54 106', 'M166 118C190 106 198 84 190 68C172 72 160 90 158 106'],
  oops: ['M44 134C28 148 30 172 42 184C54 174 58 160 56 148', 'M168 134C184 148 182 172 170 184C158 174 154 160 156 148'],
};

/** @type {Record<string, string>} */
const OUTFITS = {
  cap: `<path d="M62 58C64 26 148 26 150 58Z" fill="#2350e8" ${LINE}/><path d="M140 58H186C184 46 164 42 148 46Z" fill="#1a3cb4" ${LINE}/>`,
  scarf: `<path d="M50 158C80 178 132 178 162 158L166 176C130 198 82 198 46 176Z" fill="#c22f4e" ${LINE}/><path d="M136 184L146 222L168 214L156 176Z" fill="#c22f4e" ${LINE}/>`,
  phones: `<path d="M44 104C40 18 172 18 168 104" fill="none" stroke="${INK}" stroke-width="15" stroke-linecap="round"/><rect x="28" y="88" width="24" height="42" rx="10" fill="#00875c" ${LINE}/><rect x="160" y="88" width="24" height="42" rx="10" fill="#00875c" ${LINE}/>`,
  party: `<path d="M74 54L112 -8L142 52Z" fill="#f4600c" ${LINE}/><path d="M87 34L131 30" stroke="#fffaf4" stroke-width="9"/><circle cx="112" cy="-8" r="11" fill="#fffaf4" ${LINE}/>`,
  crown: `<path d="M62 56L56 10L84 32L106 0L128 32L156 10L150 56Z" fill="#fffaf4" ${LINE}/><circle cx="106" cy="40" r="7" fill="#c22f4e"/>`,
};

/**
 * @param {Mood} mood
 * @param {string} [outfit] id of what it wears, from core/rewards.js
 */
export function pipSvg(mood, outfit = '') {
  const [left, right] = WINGS[mood];
  const eyes = mood === 'happy'
    ? `<path d="M70 102Q84 84 98 102M112 102Q126 84 140 102" fill="none" ${LINE}/>`
    : `<g class="blink"><circle cx="84" cy="98" r="21" fill="#fffaf4" ${LINE}/><circle cx="126" cy="98" r="21" fill="#fffaf4" ${LINE}/><g fill="${INK}">${EYES[mood]}</g></g>`;
  return `<svg class="pip" data-mood="${mood}" aria-hidden="true" viewBox="0 -22 220 262"><g class="bob">`
    + `<path d="M84 214V230M72 232H94M128 214V230M118 232H140" fill="none" stroke="#f4600c" stroke-width="9" stroke-linecap="round"/>`
    + `<path d="M96 50C84 34 90 22 100 18C100 28 106 30 112 22C120 32 116 44 112 50Z" fill="#ffc42e" ${LINE}/>`
    + `<path d="M106 44C152 44 176 82 176 132C176 186 148 216 106 216C64 216 36 186 36 132C36 82 60 44 106 44Z" fill="#ffc42e" ${LINE}/>`
    + '<path d="M106 134C136 134 150 152 148 174C146 198 128 208 106 208C84 208 66 198 64 174C62 152 76 134 106 134Z" fill="#fffaf4"/>'
    + `<g fill="#d98a12" ${LINE}><path class="wing" d="${left}"/><path class="wing right" d="${right}"/></g>`
    + `${eyes}<g fill="#f4600c" ${LINE}>${BEAKS[mood]}</g>${mood === 'oops' ? '<path d="M168 60C176 74 172 82 164 82C156 82 154 72 168 60Z" fill="#fffaf4" stroke="#2a1a4a" stroke-width="5"/>' : ''}`
    + `${OUTFITS[outfit] ?? ''}</g></svg>`;
}

/**
 * @param {HTMLElement} element
 * @param {Mood} mood
 * @param {string} [outfit]
 */
export function drawPip(element, mood, outfit = '') {
  const key = `${mood}/${outfit}`;
  if (element.dataset.pip === key) return;
  element.dataset.pip = key;
  element.innerHTML = pipSvg(mood, outfit);
}

const STAR = 'M50 6L63 36L95 39L71 61L78 93L50 76L22 93L29 61L5 39L37 36Z';

/** Three stars, so many of them won. @param {number} won */
export function starsSvg(won) {
  return [0, 1, 2].map((i) => `<svg class="star${i < won ? ' won' : ''}" aria-hidden="true" viewBox="0 0 100 100"><path d="${STAR}" stroke-width="9" stroke-linejoin="round"/></svg>`).join('');
}
