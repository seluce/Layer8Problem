import { hooks } from '../core/hooks.js';
import { DESKS, clock } from '../sim/state.js';
import { GALA } from '../sim/gala.js';
import { WEATHER } from '../sim/weather.js';
import { BASKETS, DESK, FALLS, FLIES, MISSED, ROLLS, basketLevel, basketThere, hitsOf, missedNow, ringsNow } from '../sim/desk.js';
import { LEVELS, NOTE_SPOTS, OLD_NOTE, PAD, drawBall, drawBasket, drawNote, drawPad, drawRing, drawTally } from '../art/desk.js';
import { fixturesOn } from './fixtures.js';
import { pokedNow } from './pokes.js';

// What a day leaves on a desk (sim/desk.js), in the picture: the notes round
// Müller's monitor and the pad with the rings, drawn with his desk; the
// baskets, what lies beside the IT office's and what is on its way there; the
// count on the whiteboard; and the ring on two papers that once lay under his
// cup, wherever they hang now. In the game only, through hooks src/embed.js
// sets.

const desk = DESKS.find(d => d.owner === 'mueller');

// ---------- his desk ----------
/** What a click finds of the notes: his monitor, and what hangs round it. */
export const MONITOR_BOX = [desk.x + 10, desk.y - 37, desk.x + 36, desk.y - 16];
/** What a decision left on the edge of the desk, by the thing's name: no pad
 *  hangs over it (tools/bench/clutter.test.mjs). Whatever stands on the desk is
 *  drawn after the notes, and before them, as it would stand. */
export const PAD_YIELDS = ['biteMark', 'gnawedCable', 'cableOrder'];
const shows = names => names.some(k => hooks.thingShown?.(k));
/** The morning screens that say something about the notes (data_moods.js):
 *  another that has hung there for years, one that has slipped under the desk
 *  and one nobody has signed. */
export const MOOD_NOTES = {
  mood_normal_11: { dx: 27, dy: -20, c: 'old', g: 0 },
  mood_normal_51: { dx: 20, dy: -3, c: 'yellow', g: 1 },
  mood_radar_8: { dx: 19, dy: -20, c: 'blue', g: 1 }
};
/** The notes to be seen now, each with its place. */
export function notesShown() {
  if (hooks.gonePieces?.().has('monitor')) return [];
  return [OLD_NOTE, ...(MOOD_NOTES[WEATHER.mood] ? [MOOD_NOTES[WEATHER.mood]] : []), ...NOTE_SPOTS.slice(0, DESK.notes ?? 0)];
}
/** The one a poke has loosened, and how long ago (render/pokes.js): the last
 *  one stuck on first, the old one under the screen after all the others. */
const loose = notes => { const p = pokedNow('postits'); return p && clock - p.at < FALLS.back ? { i: notes.length - 1 - (p.n - 1) % notes.length, a: clock - p.at } : null; };
export function deskOwn(d) {
  if (d.owner !== 'mueller') return;
  const { x, y } = d, rings = ringsNow();
  if (rings && !shows(PAD_YIELDS)) drawPad(x, y, rings);
  const notes = notesShown(), off = loose(notes);
  notes.forEach((n, i) => {
    if (off?.i !== i) { drawNote(n, x + n.dx, y + n.dy); return; }
    const k = Math.min(1, off.a / FALLS.down), to = Math.max(n.dy, -18);
    drawNote(n, x + n.dx + (k < 1 ? Math.round(Math.sin(off.a * 11) * 2 * (1 - k)) : 0), Math.round(y + n.dy + (to - n.dy) * k * k));
  });
}

// ---------- the baskets and what flies ----------
export const levelOf = id => Math.round(basketLevel(id) * LEVELS);
const HAND = { mueller: { x: 697, y: 97 }, kevin: { x: 607, y: 95 } }, SCRAP = { mueller: 'note', kevin: 'can' };
/** Where the ball is `t` seconds after it has left the hand: into the basket,
 *  or down beside it and on for a hand's breadth. */
export function flight({ who, hit, at }, t) {
  const from = HAND[who], b = BASKETS.it, goal = hit ? { x: b.x, y: b.y - 9 } : MISSED[at];
  const k = Math.min(1, t / FLIES), lands = hit ? goal.x : goal.x + Math.sign(from.x - goal.x) * 6;
  if (k < 1) return { x: Math.round(from.x + (lands - from.x) * k), y: Math.round(from.y + (goal.y - from.y) * k - 26 * 4 * k * (1 - k) * 0.5) };
  const r = Math.min(1, (t - FLIES) / ROLLS);
  return { x: Math.round(lands + (goal.x - lands) * r), y: Math.round(goal.y - 5 * 4 * r * (1 - r) * 0.7) };
}
/** Papers with a ring on them: the plan of the way out on the corridor's
 *  noticeboard wall, and the sheet in Torben's workshop. */
export const RINGED = [{ floor: 'og2', x: 384, y: 84, g: 1 }, { floor: 'og1', x: 534, y: 82, g: 2, on: 'flipOg1' }];
export function deskItems(f, t) {
  const items = [];
  for (const [id, b] of Object.entries(BASKETS)) if (b.floor === f && basketThere(id)) items.push([b.depth, () => drawBasket(b.x, b.y, b.fill, levelOf(id), { wide: b.wide, rim: b.rim ?? 'grey' })]);
  if (!GALA.on) for (const r of RINGED) if (r.floor === f && (!r.on || fixturesOn(f).some(x => x.id === r.on))) items.push([1, () => drawRing(r.x, r.y, r.g)]);
  if (f !== 'og2') return items;
  if (basketThere('it')) for (const s of missedNow()) items.push([MISSED[s.at].y, () => drawBall(MISSED[s.at].x, MISSED[s.at].y, SCRAP[s.who], true, s.who === 'kevin' ? 1 : 0)]);
  if (DESK.fly) { const { x, y } = flight(DESK.fly, DESK.fly.t), low = DESK.fly.t >= FLIES; items.push([DESK.fly.hit ? BASKETS.it.y - 0.1 : low ? y : 200, () => drawBall(x, y, SCRAP[DESK.fly.who], false, Math.floor(DESK.fly.t * 9))]); }
  const k = hitsOf('kevin'), m = hitsOf('mueller');
  if (k || m) items.push([1, () => drawTally(k, m)]);
  return items;
}
