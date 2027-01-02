import { HAIR, INK, PAL, put } from '../art/sprites.js';
import { clock } from '../sim/state.js';
import { isSick } from '../sim/cold.js';
import { GALA } from '../sim/gala.js';
import { DOORSTEP } from '../sim/tracks.js';
import { WEATHER } from '../sim/weather.js';
import { scarfIn } from './marks.js';

// Scarf and cap for whoever goes out in winter (01.01.2027): up to 8.2
// Chantal stood in the snow in her sandals. In the months it can snow in, on
// the roof and in the car park, and on the way there and back through the
// ground floor; off again with the floor, or where somebody has arrived. A cap
// sits on the head and never on the hair: what of the hair lies under it is
// left out for as long (`hairUnder`), so one cap fits curls, quiff and bun. In
// the game only, through hooks src/embed.js sets; kept beside the figures, for
// they are handed on and copied.

/** Who has a hat of their own on all day: a scarf is enough. Everybody with
 *  Kevin's cap as their helmet, hood or peaked cap, and the cook. */
export const ownHat = id => HAIR[id] === HAIR.kevin || id === 'koch';
/** [what is on the head, its colour, its second colour, the scarf's two]. The
 *  house's own have theirs, everybody else one of `SPARE` by their name. Frau
 *  Elster's is of fur because nothing else goes over her bun. */
export const WOOL = {
  mueller: ['bobble', '#2f5d8a', '#ece4d6', '#3d7a4a', '#ece4d6'], kevin: [null, null, null, '#2f2f38', '#5fd35f'],
  chantal: ['muffs', '#ffd3e6', '#f08fb8', '#f7f1f4', '#f08fb8'], elster: ['fur', '#7d6a58', '#a08c76', '#5c6b3a', '#d9c98a'],
  wichtig: ['fur', '#4a4038', '#6b5d50', '#8a2f2f', '#d8c9a0'], markus: ['beanie', '#23262d', '#c9a227', '#23262d', '#c9a227'],
  gabi: ['bobble', '#1f8a7a', '#f2c230', '#b8322c', '#ece4d6'], egon: ['beanie', '#a8472a', '#c9683f', '#39506a', '#8fb0cc'],
  lena: ['bobble', '#f2c230', '#ffffff', '#7a4a9a', '#f2c230'], koch: [null, null, null, '#c0392b', '#ffffff'],
  torben: ['beanie', '#3f8f86', '#7cc0b6', '#e0a91a', '#3b4250'], tobias: ['bobble', '#c0392b', '#ffffff', '#2f5f9e', '#ffffff'],
  clerk1: ['beanie', '#5c4a3a', '#8a7358', '#8a7358', '#5c4a3a'], clerk2: ['bobble', '#7a2f4a', '#f0b2c8', '#7a2f4a', '#f0b2c8'],
  hrclerk: ['bobble', '#8fb7e0', '#ffffff', '#e0506a', '#ffffff'], knitter: ['bobble', '#c0577a', '#8fd0c0', '#8fd0c0', '#c0577a'],
  cfo: ['fur', '#5c5f66', '#8a8e96', '#28365a', '#c9a227'], greyman: ['beanie', '#6a6f78', '#8a8f99', '#6a6f78', '#8a8f99'], fixer: ['beanie', '#1c1e24', '#3a3f48', '#1c1e24', '#3a3f48'],
  quietman: ['beanie', '#23262d', '#4a5060', '#3b4250', '#7d848f'], cuffman: ['beanie', '#28303c', '#5c6474', '#7a2f3a', '#d8c9a0'], sonntag: ['bobble', '#8a5a9a', '#e6d3ee', '#8a5a9a', '#e6d3ee']
};
export const SPARE = [
  ['bobble', '#2f5f9e', '#f4f4ef', '#c0392b', '#f4f4ef'], ['beanie', '#3b4250', '#7d848f', '#2f7a45', '#d8c9a0'], ['bobble', '#2f7a45', '#f2c230', '#2f5f9e', '#9fc6e0'],
  ['beanie', '#8a3b2e', '#c9683f', '#3b4250', '#c0392b'], ['bobble', '#e07b39', '#fff0d8', '#5c3b7a', '#e0c8f0'], ['beanie', '#28365a', '#5a73a8', '#b88a2f', '#28365a'],
  ['bobble', '#c0392b', '#f4f4ef', '#3b4250', '#f4f4ef'], ['beanie', '#b88a2f', '#e0c070', '#28365a', '#b88a2f'], ['bobble', '#5c6474', '#e07b39', '#e07b39', '#5c6474'],
  ['beanie', '#3f6a4a', '#7fa886', '#8a3b2e', '#d8c9a0'], ['bobble', '#4a3a6a', '#b8a0e0', '#b8a0e0', '#4a3a6a']
];
export const woolOf = id => WOOL[id] ?? SPARE[[...String(id)].reduce((n, q) => (n * 31 + q.charCodeAt(0)) % 9973, 7) % SPARE.length];

// Chantal's coat over the dress, tights and lined boots
const COATS = { chantal: { ...PAL.chantal, D: '#f4b6cf', d: '#d68bab', T: '#f4b6cf', Y: '#f4b6cf', arm: '#f4b6cf', armF: '#d68bab', P: '#4a3a52', p: '#3a2d42', K: '#a5744a', k: '#7d5433' } };

/** So long it stays on where somebody has arrived on the ground floor. */
const STAYS = 3;
const out = (floor, x) => floor === 'roof' || (floor === 'eg' && x > DOORSTEP);
const state = new WeakMap();
export const coldOut = () => WEATHER.winter && !WEATHER.warm && !GALA.on;
/** Whether `c` has their winter things on. */
export function wrapped(c) {
  if (!coldOut() || c.id === 'dog') return false;
  // drawn for a moment and known by a name alone: whoever rides past on a bike,
  // on no floor (render/street.js), or stands behind glass (art/site.js)
  if (c.self != null && typeof c.self !== 'object') return !c.floor || out(c.floor, c.x);
  const who = c.self ?? c, floor = who.floor ?? 'og2', goal = who.path?.[who.path.length - 1];
  let s = state.get(who); if (!s) state.set(who, s = { on: false, at: 0 });
  if (out(floor, who.x) || (floor === 'eg' && goal && goal.x > DOORSTEP)) { s.on = true; s.at = clock; }
  else if (floor !== 'eg' || who.sit) s.on = false;
  else if (s.on && goal) s.at = clock;
  else if (s.on && (clock - s.at > STAYS || clock < s.at)) s.on = false;
  return s.on;
}
/** What a scene, an item or the day has put on somebody goes before it. */
const dressed = c => !!(c.donned || c.itemWear || c.wear);
const hatted = c => !dressed(c) && !ownHat(c.id) && wrapped(c);

/** The last line of the head a cap covers, and the hair without what is above. */
export const BRIM = 4;
const under = new Map();
export function hairUnder(c) {
  const h = HAIR[c.id]; if (!h || !hatted(c) || woolOf(c.id)[0] === 'muffs') return h;
  let cut = under.get(c.id);
  if (!cut) { const gone = Math.max(0, BRIM + 1 - (h.oy || 0)); under.set(c.id, cut = { g: h.g.slice(gone), ox: h.ox, oy: (h.oy || 0) + gone }); }
  return cut;
}
export const coatOf = c => (COATS[c.id] && !dressed(c) && wrapped(c) ? COATS[c.id] : null);

const HATS = {
  bobble(hl, ht, col, band) { knit(hl, ht, col, band); put(hl + 5, ht - 5, 4, 1, INK); put(hl + 4, ht - 4, 6, 2, INK); put(hl + 5, ht - 4, 4, 2, band); },
  beanie(hl, ht, col, band) { knit(hl, ht, col, band); },
  // fur all round, and the flaps over the ears
  fur(hl, ht, col, light) {
    put(hl + 2, ht - 4, 10, 1, INK); put(hl, ht - 3, 14, 4, INK); put(hl + 2, ht - 3, 10, 1, col); put(hl + 1, ht - 2, 12, 3, col);
    put(hl - 1, ht + 1, 16, 4, INK); put(hl, ht + 1, 14, 3, light); put(hl, ht + 5, 5, 5, INK); put(hl + 1, ht + 4, 3, 5, light);
    for (const [x, y] of [[3, -2], [7, -1], [10, -2], [5, 0]]) put(hl + x, ht + y, 1, 1, light);
    for (const [x, y] of [[1, 3], [4, 2], [7, 3], [10, 2], [12, 3], [2, 6]]) put(hl + x, ht + y, 1, 1, col);
  },
  // over the crown and on the ear, the hair left as it is
  muffs(hl, ht, col, band) { put(hl + 4, ht - 2, 6, 1, INK); put(hl + 2, ht - 1, 10, 1, INK); put(hl + 4, ht - 1, 6, 1, band); put(hl + 2, ht, 2, 5, INK); put(hl + 3, ht, 1, 5, band); put(hl + 1, ht + 5, 5, 5, INK); put(hl + 2, ht + 5, 3, 5, INK); put(hl + 2, ht + 6, 3, 3, col); put(hl + 2, ht + 6, 1, 1, '#ffffff'); }
};
function knit(hl, ht, col, band) {
  put(hl + 4, ht - 2, 6, 1, INK); put(hl + 2, ht - 1, 10, 1, INK); put(hl + 4, ht - 1, 6, 1, col); put(hl + 1, ht, 12, 2, INK); put(hl + 2, ht, 10, 2, col);
  put(hl, ht + 2, 14, 3, INK); put(hl + 1, ht + 2, 12, 1, col); put(hl + 1, ht + 3, 12, 2, band); for (let i = 1; i < 12; i += 2) put(hl + 1 + i, ht + 3, 1, 2, col);
}
/** Drawn over a figure (render/marks.js deco), in its own numbers. */
export function winterWear(c, hl, ht, x, U) {
  if (dressed(c) || !wrapped(c)) return;
  const [hat, a, b, col, band] = woolOf(c.id);
  // (whoever has the cold has a scarf on already: render/cold.js)
  if (!isSick(c.id)) scarfIn(x, U, col, band);
  if (hat && !ownHat(c.id)) HATS[hat](hl, ht, a, b);
}
