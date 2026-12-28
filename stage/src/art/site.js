import { fx } from '../core/util.js';
import { hooks } from '../core/hooks.js';
import { worldY } from '../sim/places.js';
import { spawn } from '../sim/particles.js';
import { ACT, actExtras, actThings, thingMoves, thingX } from '../sim/acts.js';
import { HAIR, INK, PAL, TORSO, lx } from './sprites.js';
import { depthOf, drawChar, drawEmote } from './figures.js';
import { ITEM_DRAW, PATIO, lrect, patioPane, patioView } from './furniture.js';
import { WC, signWidth, text3 } from './rooms.js';
import { tx } from '../core/text.js';
import { env } from '../sim/state.js';
import { GALA } from '../sim/gala.js';
import { phase } from '../sim/world.js';
import { look } from './cast.js';
import { dressVoices } from './voices.js';
import { EFFECTS, effectAge } from './effects.js';

// What an event brings with it and takes away again (src/staging/acts.js
// `things`): the excavator and the crater, the fire engine, the cloud out of
// the copier. Each is a painter that gets its own line of the table, the
// place it has reached (`x`, its left edge) and the seconds it has been
// there. Nothing here outlives the scene, so none of it is a trace
// (art/things.js) and nobody walks round it.

const HELMET = [
  '....OOOOOO.....',
  '..OOVVVVVVOO...',
  '.OVVVVvVVVVVO..',
  '.OVVVVvVVVVVO..',
  'OVVVVVvVVVVVVO.',
  'OvvvvvvvvvvvvvO',
  'OHh............',
  'OHh............'
];
// the helmet's own two colours; C and c are the vest's
const HELMETS = { foreman: ['#f4f4ef', '#c9cfd6'], digger1: ['#f6c945', '#c99a1c'], digger2: ['#f6c945', '#c99a1c'], digger3: ['#f6c945', '#c99a1c'] };
const SITE_HAIR = { foreman: '#8f8f88', digger1: '#3a2a1e', digger2: '#6b4a2f', digger3: '#1a1512' };
/** The men of the site: one cut, and the foreman's helmet white. */
export function dressSite() {
  if (PAL.foreman) return;
  TORSO.vest = ['.OOOOOOOO.', 'OcCYCCCYCO', 'OcCYCCCYCO', 'OcCYCCCYCO', 'OcCYCCCYCO', 'OYYYYYYYYO', 'OcCYCCCYCO', 'OcCYCCCYCO', 'OYYYYYYYYO', 'OccCcCCcCO', '.OOOOOOOO.'];
  for (const [id, [shell, brim]] of Object.entries(HELMETS)) {
    const h = SITE_HAIR[id], skin = id === 'digger2' ? { S: '#c98d62', s: '#a87048' } : {};
    look(id, { hair: { ox: 0, g: HELMET }, torso: 'vest', pal: { ...PAL.egon, ...skin, H: h, h, V: shell, v: brim, C: '#f2802b', c: '#c9611a', Y: '#e9ecb0', P: '#3f5578', p: '#31435f', K: '#6b4a2f', k: '#4a311d', arm: '#3f5578', armF: '#31435f' } });
  }
}

/** Who an emergency brings into the house: the one who films himself, and
 *  the two from the police. */
export function dressActs() {
  dressSite(); dressVoices();
  if (PAL.influencer) return;
  look('influencer', { hair: 'markus', torso: 'kevin', pal: { ...PAL.kevin, H: '#e9d27a', h: '#c9ad4a', R: '#ef5fa8', r: '#c93f86', W: '#ffffff', P: '#23262d', p: '#17181c', K: '#f4f4ef', k: '#c2c8d2', arm: '#ef5fa8', armF: '#c93f86' } });
  // the meetings: the boss of the department, the two consultants who are
  // women, and the one on his first day, in a suit he has yet to grow into
  look('chef', { hair: 'wichtig', torso: 'mueller', pal: { ...PAL.mueller, H: '#7a6a58', h: '#5c4f41', J: '#5a4a6a', j: '#463a54', W: '#f4f4ef', T: '#d9a441', P: '#3a3444', p: '#2b2633', arm: '#5a4a6a', armF: '#463a54' } });
  look('vogl', { hair: 'gabi', torso: 'elster', pal: { ...PAL.elster, H: '#23262d', h: '#15171c', J: '#4a5160', j: '#373d4a', W: '#f4f4ef', P: '#23262d', p: '#15171c', arm: '#4a5160', armF: '#373d4a' } });
  look('kienzle', { hair: 'elster', torso: 'elster', pal: { ...PAL.elster, H: '#d9b86a', h: '#b5954a', J: '#8a2f45', j: '#6b2335', W: '#f4f4ef', P: '#2f3540', p: '#22272f', arm: '#8a2f45', armF: '#6b2335' } });
  look('lohmann', { hair: 'mueller', torso: 'mueller', pal: { ...PAL.mueller, H: '#d9783a', h: '#b55c26', J: '#2b3a5c', j: '#1f2b45', W: '#f4f4ef', T: '#8fa9c9', P: '#2b3a5c', p: '#1f2b45', arm: '#2b3a5c', armF: '#1f2b45' } });
  look('officer', { hair: 'kevin', torso: 'mueller', pal: { ...PAL.mueller, H: '#3a2a1e', h: '#2a1e14', C: '#1f2f55', c: '#17233f', B: '#17233f', J: '#24365f', j: '#1a2847', W: '#cfe0f0', T: '#1a2847', P: '#1f2b45', p: '#17203a', K: '#15171c', k: '#0b0c10', arm: '#24365f', armF: '#1a2847' } });
}

/** A painter that faces either way: `w` is how long the thing is. */
const facing = (x, w, dir) => (dx, y, rw, h, col) => lrect(Math.round(dir < 0 ? x + w - dx - rw : x + dx), Math.round(y), rw, h, col);
/** A boom: a thick line of two, its ink under it. */
function beam(F, x0, y0, x1, y1, col, thick = 4) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  for (const [o, c] of [[1, INK], [0, col]]) for (let i = 0; i <= n; i++) F(Math.round(x0 + (x1 - x0) * i / n) - o, Math.round(y0 + (y1 - y0) * i / n) - o, thick + 2 * o, thick + 2 * o, c);
}
const wheel = (F, dx, y, turn) => { F(dx, y - 11, 11, 11, INK); F(dx + 3, y - 8, 5, 5, '#9aa3ad'); F(dx + 5 + Math.round(Math.cos(turn)), y - 6 + Math.round(Math.sin(turn)), 1, 1, INK); };

export const SITE_THINGS = {
  // the excavator, as big as a house: 92 long, its arm forward. `dig` works,
  // `rider` sits in the cab, `stuck` leans it into the hole
  excavator(th, x, t) {
    const { y, dir = 1 } = th, F = facing(x, 92, dir), k = th.dig ? Math.sin(t * 1.7) : th.stuck ? -0.6 : 0.35, sink = th.stuck ? 7 : 0, Y = y + sink;
    const yellow = '#f2b21c', dark = '#c98d10', lean = th.stuck ? 1 : 0;
    // the arm first: it stands on the far side of the cab
    const ex = 64 + Math.round(k * 3), ey = Y - 62 + Math.round(k * 5), bx = 82 - Math.round(k * 7), by = Y - 20 - Math.round(k * 15);
    beam(F, 44, Y - 30, ex, ey, yellow, 6); beam(F, ex, ey, bx, by, dark, 4);
    F(bx - 5, by + 2, 13, 10, INK); F(bx - 4, by + 3, 11, 7, '#8a8f98'); for (const d of [-4, 0, 4]) F(bx + d, by + 11, 2, 3, INK);
    // the tracks, the house on them, the counterweight, the cab
    F(2, Y - 14 - lean * 2, 52, 14, INK); F(4, Y - 12 - lean * 2, 48, 10, '#3a3f48');
    const run = thingMoves(th) ? Math.floor(t * 14) % 6 : 0;
    for (let i = 0; i < 8; i++) F(4 + (i * 6 + run) % 48, Y - 12 - lean * 2, 2, 10, '#23262d');
    for (const d of [8, 20, 32, 44]) { F(d, Y - 9 - lean * 2, 5, 5, '#8a8f98'); F(d + 2, Y - 7 - lean * 2, 1, 1, INK); }
    F(0, Y - 38 - lean * 3, 50, 23, INK); F(1, Y - 37 - lean * 3, 48, 21, yellow); F(1, Y - 20 - lean * 3, 48, 4, dark); F(1, Y - 37 - lean * 3, 12, 21, dark);
    for (let i = 0; i < 4; i++) F(3, Y - 34 - lean * 3 + i * 4, 8, 1, INK);
    F(26, Y - 60 - lean * 3, 25, 25, INK); F(27, Y - 59 - lean * 3, 23, 23, yellow); F(30, Y - 56 - lean * 3, 17, 16, '#9fc6e0'); F(30, Y - 56 - lean * 3, 4, 16, '#c4e0f0');
    if (th.rider) { const q = { ...RIDER, id: th.rider, x: Math.round(dir < 0 ? x + 92 - 38 : x + 38), y: Y - 24 - lean * 3, dir }; drawInCab(q, t, dir < 0 ? x + 92 - 47 : x + 30, Y - 56 - lean * 3, 17, 16); }
    F(14, Y - 42 - lean * 3, 4, 5, INK);
    if ((th.dig || thingMoves(th)) && fx() < 0.12) spawn({ kind: 'smoke', x: dir < 0 ? x + 76 : x + 16, y: worldY(th.floor, Y - 46), vx: (fx() - 0.5) * 6, vy: -14, life: 1.1 });
  },
  // three behind the canteen's glass door, out in the yard (its pane: furniture.js PATIO)
  smokers(th, x, t) {
    const { top, bottom, w } = PATIO;
    patioView(lrect, phase(env.time));
    // one to a pane, and the third crouching before the right one
    th.ids.forEach((id, i) => drawInCab({ ...RIDER, sit: i === 2, ground: i === 2 ? 'crouch' : null, id, x: x + [7, 21, 20][i], y: bottom + [-4, -5, 7][i], dir: i ? -1 : 1, pose: AT_THE_GLASS[(Math.floor(t * 0.9) + i * 2) % AT_THE_GLASS.length] }, t, x, top, w, bottom - top));
    patioPane(lrect, x); patioPane(lrect, x + 14);
    lrect(x + 8, top - 8, 12, 6, '#a9b0b8'); lrect(x + 8, top - 8, 12, 1, '#d6dadd');
  },
  // Egon's: a small one, 46 long
  minidigger(th, x, t) {
    const { y, dir = 1 } = th, F = facing(x, 46, dir), k = th.dig ? Math.sin(t * 2) : 0.2;
    beam(F, 24, y - 16, 33, y - 32 + Math.round(k * 3), '#e07b39', 3); beam(F, 33, y - 32 + Math.round(k * 3), 41 - Math.round(k * 3), y - 12 - Math.round(k * 6), '#b85f28', 2);
    F(37 - Math.round(k * 3), y - 10 - Math.round(k * 6), 8, 6, INK); F(38 - Math.round(k * 3), y - 9 - Math.round(k * 6), 6, 4, '#8a8f98');
    F(0, y - 8, 28, 8, INK); F(1, y - 7, 26, 6, '#3a3f48'); for (const d of [3, 11, 19]) F(d, y - 6, 4, 4, '#8a8f98');
    F(1, y - 20, 25, 13, INK); F(2, y - 19, 23, 11, '#e07b39'); F(2, y - 11, 23, 2, '#b85f28');
    F(7, y - 36, 2, 17, INK); F(22, y - 36, 2, 17, INK); F(5, y - 38, 21, 3, INK); F(6, y - 37, 19, 1, '#e07b39');
  },
  // the low loader that brought it: 132 long, its lamps turning
  lowloader(th, x, t) {
    const { y, dir = 1 } = th, F = facing(x, 132, dir), turn = thingMoves(th) ? thingX(th) / 4 * dir : 0;
    F(0, y - 15, 100, 6, INK); F(1, y - 14, 98, 4, '#c0392b'); for (let i = 0; i < 16; i++) F(2 + i * 6, y - 14, 3, 1, '#f4f4ef');
    F(94, y - 22, 38, 14, INK); F(102, y - 44, 30, 36, INK); F(103, y - 43, 28, 33, '#e9ecef'); F(112, y - 40, 18, 13, '#9fc6e0'); F(112, y - 40, 4, 13, '#c4e0f0'); F(103, y - 18, 28, 3, '#c0392b'); F(129, y - 16, 3, 4, '#f6e27a');
    const lit = Math.floor(t * 4) % 2; F(108, y - 48, 7, 4, INK); F(109, y - 47, 5, 2, lit ? '#ffb02e' : '#9a6410');
    for (const d of [6, 19, 32, 45, 98, 116]) wheel(F, d, y, turn);
    if (thingMoves(th) && fx() < 0.2) spawn({ kind: 'smoke', x: dir < 0 ? x + 34 : x + 98, y: worldY(th.floor, y - 46), vx: -dir * 14, vy: -10, life: 1.2 });
  },
  // the fire engine, 104 long
  fireengine(th, x, t) {
    const { y, dir = 1 } = th, F = facing(x, 104, dir), turn = thingMoves(th) ? thingX(th) / 4 * dir : 0, lit = Math.floor(t * 5) % 2;
    F(0, y - 40, 74, 32, INK); F(1, y - 39, 72, 30, '#c8281e'); F(1, y - 22, 72, 3, '#f4f4ef'); for (const d of [6, 24, 42]) { F(d, y - 36, 15, 12, INK); F(d + 1, y - 35, 13, 10, '#b9c0c8'); for (let i = 0; i < 3; i++) F(d + 1, y - 33 + i * 3, 13, 1, '#8f99a4'); }
    F(2, y - 45, 70, 2, INK); F(2, y - 43, 70, 1, '#c9cfd6'); for (let i = 0; i < 9; i++) F(4 + i * 8, y - 46, 1, 5, '#c9cfd6');
    F(73, y - 38, 31, 30, INK); F(74, y - 37, 29, 28, '#c8281e'); F(80, y - 34, 10, 12, '#9fc6e0'); F(92, y - 34, 10, 12, '#9fc6e0'); F(74, y - 14, 29, 3, '#f4f4ef'); F(101, y - 16, 3, 4, '#f6e27a');
    F(82, y - 42, 14, 4, INK); F(83, y - 41, 6, 2, lit ? '#5aa9ff' : '#1f3f7a'); F(89, y - 41, 6, 2, lit ? '#1f3f7a' : '#5aa9ff');
    for (const d of [12, 50, 84]) wheel(F, d, y, turn);
  },
  // a car, 66 long: `col`, on its roof a taxi's sign or the blue lights, and
  // in its windows whoever has got in: `heads` lists [who, dx, since when, until]
  car(th, x, t) {
    const { y, dir = 1, col = '#8a3a3a', roof } = th, F = facing(x, 66, dir), turn = thingMoves(th) ? thingX(th) / 4 * dir : 0, lit = Math.floor(t * 2) % 2;
    F(12, y - 30, 39, 13, INK); F(13, y - 29, 37, 12, col); F(16, y - 27, 14, 9, '#8fb3c8'); F(33, y - 27, 14, 9, '#8fb3c8'); F(17, y - 27, 4, 2, '#cfe3f0');
    for (const [who, dx, from = 0, to = Infinity] of th.heads ?? []) if (effectAge(th) >= from && effectAge(th) < to) { const p = PAL[who]; F(dx, y - 27, 6, 3, p.H); F(dx, y - 25, 2, 5, p.H); F(dx + 2, y - 25, 4, 5, p.S); F(dx + 5, y - 24, 1, 2, INK); F(dx, y - 20, 7, 2, p.J); }
    F(0, y - 19, 66, 14, INK); F(1, y - 18, 64, 12, col); F(1, y - 12, 64, 1, 'rgba(0,0,0,0.25)'); F(62, y - 16, 3, 4, '#f6e27a'); F(1, y - 16, 2, 4, '#d94141');
    if (roof === 'taxi') { F(25, y - 35, 13, 6, INK); F(26, y - 34, 11, 4, '#f6e27a'); }
    if (roof === 'police') { F(1, y - 15, 64, 3, '#2f5fa8'); F(25, y - 34, 14, 5, INK); F(26, y - 33, 6, 3, lit ? '#5aa9ff' : '#1f3f7a'); F(32, y - 33, 6, 3, lit ? '#1f3f7a' : '#5aa9ff'); }
    for (const d of [9, 46]) wheel(F, d, y, turn);
    hooks.snowRide?.('car', x, y, 66, dir);
  },
  // Müller's own, as it stands on its place (`replaces: 'muellerCar'` beside it)
  mycar(th, x) { ITEM_DRAW.car({ x, y: th.y, body: '#4f81bd' }); },
  // Kevin's lime two-seater, 38 long, freshly washed (call_diskret_3)
  smallcar(th, x) {
    const { y } = th, BODY = '#8cc63f', DARK = '#6a9a2c';
    lrect(x, y - 13, 38, 8, INK); lrect(x + 1, y - 12, 36, 6, BODY); lrect(x + 1, y - 7, 36, 1, DARK);
    lrect(x + 6, y - 24, 25, 12, INK); lrect(x + 7, y - 23, 23, 11, BODY); lrect(x + 9, y - 22, 8, 7, '#9fc6e0'); lrect(x + 19, y - 22, 9, 7, '#9fc6e0'); lrect(x + 18, y - 22, 1, 9, DARK);
    for (const wx of [3, 27]) { lrect(x + wx, y - 6, 8, 6, INK); lrect(x + wx + 3, y - 4, 2, 2, '#c9cfd6'); }
    lrect(x + 36, y - 11, 2, 2, '#f6e27a'); lrect(x, y - 11, 2, 2, '#d94141');
    lrect(x + 10, y - 23, 5, 1, '#ffffff'); lrect(x + 29, y - 12, 6, 1, '#d8f0b0'); lrect(x + 24, y - 23, 1, 1, '#ffffff');
    hooks.snowRide?.('small', x, y, 38, 1);
  },
  // a delivery van, 76 long, with whose it is on its side: the caretaker's, or
  // the parcel service's (`parcels`)
  van(th, x, t) {
    const { y, dir = 1, col = '#e9ecef', ink = '#4a3a28', stripe = '#c0884a' } = th, label = th.label ?? tx(th.parcels ? 'sign.parcels' : 'sign.van'), F = facing(x, 76, dir), turn = th.turn !== undefined ? th.turn * dir : thingMoves(th) ? thingX(th) / 4 * dir : 0;
    F(0, y - 37, 58, 31, INK); F(1, y - 36, 56, 29, col); F(57, y - 27, 19, 21, INK); F(58, y - 26, 17, 19, col); F(62, y - 24, 11, 8, '#9fc6e0');
    F(1, y - 13, 74, 2, stripe); F(73, y - 14, 3, 4, '#f6e27a'); F(0, y - 16, 2, 4, '#d94141');
    text3(lx, label, x + (dir < 0 ? 47 : 29) - Math.floor(signWidth(label) / 2), y - 28, ink);
    // the long scratch down its side, bare metal under it (sq_starthilfe_2c)
    // (`polish`: rubbed out from the left, from a second on and until another)
    const [from, to] = th.polish ?? [Infinity, 0], rubbed = Math.round(52 * Math.min(1, Math.max(0, (ACT.t - th.born - from) / (to - from))));
    if (th.scratched) for (let i = th.polish ? rubbed : 0; i < 52; i++) { const s = y - 15 - Math.round(i * 0.09) - (i % 17 > 12 ? 1 : 0); F(3 + i, s, 1, 1, '#4a3a38'); if (i % 11 < 8) F(3 + i, s - 1, 1, 1, '#a98f86'); }
    for (const d of [8, 56]) wheel(F, d, y, turn);
    hooks.snowRide?.('van', x, y, 76, dir);
  },
  // five centimetres of it, with a cone on either side
  pothole(th, x) { const { y } = th; lrect(x, y - 1, 5, 2, '#2a2d33'); lrect(x + 1, y - 1, 3, 1, '#14161b'); },
  cone(th, x) { const { y } = th; lrect(x, y - 2, 9, 2, INK); lrect(x + 2, y - 9, 5, 8, INK); lrect(x + 3, y - 8, 3, 7, '#f2802b'); lrect(x + 3, y - 6, 3, 2, '#f4f4ef'); lrect(x + 3, y - 10, 3, 2, INK); },
  // a drill that looks like a laser, on three legs, at work
  laser(th, x, t) {
    const { y } = th, hum = Math.round(Math.sin(t * 40));
    for (const d of [0, 8, 16]) lrect(x + d, y - 16, 2, 16, INK); lrect(x - 2, y - 30 + hum, 22, 14, INK); lrect(x - 1, y - 29 + hum, 20, 12, '#c9cfd6'); lrect(x + 2, y - 27 + hum, 6, 4, '#12321f'); lrect(x + 3, y - 26 + hum, 2 + Math.floor(t * 3) % 3, 1, '#5dff8a'); lrect(x + 12, y - 27 + hum, 4, 4, '#d94141');
    lrect(x + 7, y - 16 + hum, 5, 5, INK);
    if (Math.sin(t * 23) > -0.6) { lrect(x + 9, y - 11, 1, 11, '#ff5a4a'); lrect(x + 8, y - 1, 3, 1, '#ffd0a0'); if (fx() < 0.4) spawn({ kind: 'spark', x: x + 9, y: worldY(th.floor, y - 1), vx: (fx() - 0.5) * 60, vy: -20 - fx() * 30, life: 0.3 + fx() * 0.3 }); }
  },
  // what is left of the pavement: `w` wide, its edges broken
  crater(th, x) {
    const { y, w = 110 } = th;
    for (let i = 0; i < w; i += 3) { const e = Math.min(i, w - i) / w * 2, up = Math.round(2 + e * 5 + (i * 7 % 3)), low = Math.round(3 + e * 9 + (i * 5 % 4)); lrect(x + i, y - up, 3, up + low, '#3b3026'); lrect(x + i, y - up, 3, 1, '#8a8f98'); lrect(x + i, y - up + 1, 3, 2, '#241d17'); lrect(x + i, y + low - 1, 3, 1, '#6b5a45'); }
    for (const [d, e] of [[8, 9], [w - 14, 11], [w / 2 - 20, 14]]) { lrect(x + d, y + e, 7, 4, INK); lrect(x + d + 1, y + e, 5, 3, '#7d838b'); }
  },
  // the front edge of a hole something stands in
  craterlip(th, x) { const { y, w = 60 } = th; for (let i = 0; i < w; i += 3) { const h = 5 + (i * 7 % 3); lrect(x + i, y - h, 3, h + 3, '#4a3c2e'); lrect(x + i, y - h, 3, 1, '#6b5a45'); } },
  heap(th, x, t) { const { y, w = 34, grows = 0 } = th, f = grows ? Math.min(1, 0.25 + (ACT.t - th.born) / grows) : 1, h = Math.round(16 * f); for (let i = 0; i < h; i++) { const u = Math.round(w * (1 - i / h) ** 0.7); lrect(x + (w - u) / 2, y - i - 1, u, 1, i % 4 ? '#5e4b38' : '#4e3e2e'); } if (t && h > 6) lrect(x + w / 2 - 4, y - h + 4, 3, 2, '#6f9a4c'); },
  // the fibre, out of the earth, cut clean: two ends, light in them
  fibre(th, x, t) { const { y } = th, on = Math.sin(t * 7) > 0; for (const [d, s] of [[0, 1], [16, -1]]) { lrect(x + d, y - 4, 3, 4, INK); lrect(x + d + s, y - 7, 3, 4, INK); lrect(x + d + s + 1, y - 6, 1, 2, '#e07b39'); lrect(x + d + s + 1, y - 8, 1, 1, on ? '#7fd6ff' : '#2f6db5'); } lrect(x - 3, y - 1, 25, 2, '#3b3026'); },
  // the plate that shakes the house, with whoever walks behind it (`who`)
  plate(th, x, t) { const { y, dir = 1 } = th, F = facing(x, 26, dir), j = Math.round(Math.sin(t * 46)); F(8, y - 4 + j, 18, 4, INK); F(9, y - 12 + j, 14, 9, INK); F(10, y - 11 + j, 12, 7, '#e0a91a'); F(12, y - 15 + j, 7, 4, INK); beam(F, 2, y - 17 + j, 10, y - 9 + j, '#5c6474', 1); if (fx() < 0.25) spawn({ kind: 'smoke', x: x + 13, y: worldY(th.floor, y - 1), vx: (fx() - 0.5) * 24, vy: -5, life: 0.9 }); },
  // a cloud that bursts out and thins: `col`, seconds `lasts`
  cloud(th, x, t) {
    if (th.col && !th.cols) th = { ...th, cols: [th.col] };
    const age = effectAge(th), lasts = th.lasts ?? 4;
    if (age > lasts) return;
    const f = Math.min(1, age * 3), thin = 1 - Math.max(0, age - lasts * 0.4) / (lasts * 0.6), r = (th.r ?? 26) * f;
    for (let i = 0; i < 26; i++) { const a = i * 2.4, d = r * Math.sqrt((i + 1) / 26), s = Math.round(((th.grain ?? 5) + i % 4) * (0.5 + f / 2)); if ((i * 37 % 26) / 26 < thin) lrect(Math.round(x + Math.cos(a + t * 0.3) * d - s / 2), Math.round(th.y - 16 + Math.sin(a + t * 0.3) * d * 0.7 - s / 2 - age * 2), s, s, (th.cols || ['#f4f4ef', '#d6dadd'])[i % (th.cols?.length || 2)]); }
  },
  // thin smoke out of something, for as long as it stands there
  smoulder(th, x) { if (fx() < (th.much ?? 0.15)) spawn({ kind: 'smoke', x: x + (fx() - 0.5) * 6, y: worldY(th.floor, th.y), vx: (fx() - 0.5) * 8, vy: -16 - fx() * 8, life: 1.4 + fx() * 0.6 }); },
  // what the answer's own line will leave there (`p`, art/things.js): played
  // from the moment it is done, with `replaces` holding the line back till then
  trace(th, x, t) { hooks.drawTrace?.(th, x, t); },
  // the lamp of the alarm on the wall: red, round and round
  alarm(th, x, t) { const on = Math.floor(t * 4) % 2; lrect(x, th.y - 6, 8, 6, INK); lrect(x + 1, th.y - 5, 6, 4, on ? '#ff4a3d' : '#7a1c16'); if (on) { lrect(x - 5, th.y - 4, 4, 1, '#ff8a7a'); lrect(x + 9, th.y - 4, 4, 1, '#ff8a7a'); lrect(x + 3, th.y, 2, 3, '#ff8a7a'); } },
  // dust of men at work; nothing of its own to see
  dust(th, x) { if (fx() < (th.much ?? 0.3)) spawn({ kind: 'puff', x: x + (fx() - 0.5) * (th.w ?? 10), y: worldY(th.floor, th.y - 2), vx: (fx() - 0.5) * 26, vy: -4 - fx() * 10, life: 0.7 + fx() * 0.6 }); },
  // a cable across the floor (`col`), and the strips of tape over it; `flat`
  // it lies straight, as on a wall
  cable(th, x) {
    const { y, col = '#8a8f98', lit = '#c9cfd6', len = 46, cut } = th, hangs = i => y + (th.flat ? 0 : Math.round(Math.sin(i / 5) * 2));
    for (let i = 0; i < len; i++) { const dy = hangs(i); if (cut && Math.abs(i - (len >> 1)) < 4) continue; lrect(x + i, dy + 2, 1, 1, 'rgba(0,0,0,0.25)'); lrect(x + i, dy, 1, 2, i % 9 === 0 ? lit : col); }
    // `cut`: in two, both ends frayed
    if (cut) for (const s of [-1, 1]) for (const [a, b] of [[4, -2], [3, 0], [4, 2]]) lrect(x + (len >> 1) + s * a - (s < 0 ? 2 : 0), hangs(len >> 1) + b, 2, 1, lit);
    // `tied`: held together by cable ties, their ends sticking up
    if (th.tied) for (const [d, up] of [[-9, 3], [-3, 4], [3, 3], [9, 4]]) { const c = (len >> 1) + d; lrect(x + c - 1, hangs(c) - 1, 4, 4, INK); lrect(x + c, hangs(c) - 1, 2, 4, '#f4f6f8'); lrect(x + c + 1, hangs(c) - 1 - up, 1, up, '#f4f6f8'); }
    // `taped`: wound round and round until it is a silver lump, more than one on a long cable
    if (th.taped) for (let k = 0, n = Math.max(1, Math.round(len / 60)); k < n; k++) {
      const c = Math.round(len * (k + 0.5) / n), lx = x + c - 11, ly = hangs(c) - 4, rows = [[7, 7], [4, 14], [2, 18], [1, 20], [1, 20], [2, 18], [3, 15], [6, 8]];
      rows.forEach(([a, w], i) => lrect(lx + a - 1, ly + i - 1, w + 2, 3, INK));
      rows.forEach(([a, w], i) => lrect(lx + a, ly + i, w, 1, ['#f4f6f8', '#f4f6f8', '#dfe4e9', '#cfd5db', '#cfd5db', '#bcc4cc', '#a5adb7', '#8f99a4'][i]));
      for (const d of [4, 9, 14]) for (let i = 1; i < 7; i++) lrect(lx + d + (i >> 1), ly + i, 1, 1, '#7d8590');
    }
  },
  // somebody goes in at the IT floor's toilet (art/rooms.js WC): its door
  // open for a moment, then shut, the bolt red (srv_drink_2a)
  wcvisit(th) {
    const { x } = WC, age = effectAge(th), open = age < 1.2 ? Math.min(1, age / 0.35) : Math.max(0, 1 - (age - 1.2) / 0.35), leaf = Math.round(14 * (1 - open * 0.72));
    if (!open) { lrect(x + 12, 89, 2, 2, '#d94141'); return; }
    lrect(x + 2, 68, 14, 44, '#dfe9ee'); lrect(x + 2, 68, 14, 3, '#f7fbff'); for (let y = 76; y < 110; y += 6) lrect(x + 2, y, 14, 1, '#c3d2da'); lrect(x + 2, 108, 14, 4, '#93a4ad');
    lrect(x + 2, 68, leaf, 44, '#c9cfd6'); lrect(x + 2 + leaf, 68, 1, 44, '#8f99a4');
  },
  // a food truck, 96 long: somebody (`cook`) behind the hatch, its awning out
  foodtruck(th, x, t) {
    const { y, dir = 1, cook = 'hipster', body = '#4f9a6a', dark = '#3a7a52' } = th, F = facing(x, 96, dir);
    F(0, y - 48, 72, 40, INK); F(1, y - 47, 70, 38, body); F(1, y - 16, 70, 7, dark); F(8, y - 40, 40, 19, INK); F(9, y - 39, 38, 17, '#2a2622'); F(9, y - 39, 38, 2, '#f2c98a');
    // `shut`: after lunch, the shutter down over the hatch and nobody inside
    if (th.shut) { F(9, y - 39, 38, 17, '#a9b0b8'); for (let i = 0; i < 6; i++) F(9, y - 37 + i * 3, 38, 1, '#7d848f'); F(26, y - 24, 4, 2, INK); }
    else { const q = { ...RIDER, id: cook, sit: false, x: Math.round(dir < 0 ? x + 96 - 22 : x + 22), y: y - 8, dir: -dir, pose: Math.sin(t * 0.7) > 0 ? 'tinker' : 'idle' }; drawInCab(q, t, dir < 0 ? x + 96 - 47 : x + 9, y - 39, 38, 17); }
    F(6, y - 22, 44, 3, INK); F(7, y - 21, 42, 1, '#e9ecef');
    for (let i = 0; i < 8; i++) { F(4 + i * 6, y - 46, 6, 6, i % 2 ? '#f4f4ef' : '#e0453a'); F(4 + i * 6, y - 40, 6, 1, INK); }
    F(53, y - 41, 14, 20, INK); F(54, y - 40, 12, 18, '#f4f4ef'); F(55, y - 38, 10, 2, '#e0453a'); for (let i = 0; i < 4; i++) F(55, y - 34 + i * 3, 6 + i * 3 % 4, 1, '#8a929c');
    F(71, y - 40, 25, 32, INK); F(72, y - 39, 23, 30, body); F(76, y - 36, 17, 13, '#9fc6e0'); F(76, y - 36, 4, 13, '#c4e0f0'); F(72, y - 16, 23, 7, dark); F(93, y - 15, 3, 4, '#f6e27a');
    for (const d of [10, 52, 78]) wheel(F, d, y, 0);
  },
  // the hot dog man's barrow under its umbrella
  hotdogs(th, x, t) {
    const { y } = th;
    lrect(x + 20, y - 48, 2, 34, INK); for (let r = 0; r < 8; r++) for (let i = 0; i < 6; i++) { const w = 10 + r * 4; lrect(Math.round(x + 21 - w / 2 + i * w / 6), y - 52 + r, Math.ceil(w / 6), 1, i % 2 ? '#f4f4ef' : '#e0453a'); }
    lrect(x, y - 44, 42, 1, INK); lrect(x, y - 23, 42, 17, INK); lrect(x + 1, y - 22, 40, 15, '#f2c230'); lrect(x + 1, y - 10, 40, 3, '#b98a1c'); lrect(x + 8, y - 18, 26, 5, '#d9a25f'); lrect(x + 10, y - 19, 22, 3, '#b5572e'); lrect(x + 13, y - 18, 3, 1, '#f2c230'); lrect(x + 21, y - 18, 3, 1, '#f2c230');
    for (const d of [5, 28]) { lrect(x + d, y - 9, 9, 9, INK); lrect(x + d + 3, y - 6, 3, 3, '#9aa3ad'); }
    for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; lrect(x + 28 + i * 3, Math.round(y - 25 - k * 10), 2, 2, `rgba(236,241,246,${(0.5 * (1 - k)).toFixed(2)})`); }
  },
  // somebody in a parked car: what its windows show of them (`who`, x the car's)
  incar(th, x, t) {
    const { y, who = 'mueller', pose = 'sleep' } = th, q = { ...RIDER, id: who, x: x + (th.back ? 24 : 40), y: y + 3, dir: 1, pose };
    drawInCab(q, t, x + (th.back ? 18 : 35), y - 23, 15, 7);
  },
  box(th, x) { const { y } = th; lrect(x, y - 22, 28, 22, INK); lrect(x + 1, y - 21, 26, 20, '#c08a52'); lrect(x + 1, y - 15, 26, 2, '#9a6a3a'); lrect(x + 12, y - 21, 4, 20, '#d8b483'); lrect(x + 18, y - 9, 7, 6, '#f4f4ef'); }
};
const RIDER = { pose: 'idle', prop: null, path: [], walkT: 0, blink: 0, red: 0, bob: 0, lift: 0, sit: true, visible: true, emote: null, talk: 0, floor: 'glass' };
// who hammers on a pane, in turn
const AT_THE_GLASS = ['push', 'yell', 'shiver', 'push', 'reach', 'yell'];
/** Somebody behind a cab's glass: what of them shows inside it. */
function drawInCab(q, t, x, y, w, h) {
  lx.save(); lx.beginPath(); lx.rect(Math.round(x), Math.round(y), w, h); lx.clip();
  // made anew in every picture: `self` says that it is still the same one
  drawChar({ ...q, self: `${q.id} behind glass` }, t);
  lx.restore();
}

// The evening outside and in the lounge is lit for the picture's sake, as a
// film would: up to the scripts nobody could see who was standing there. And
// whoever holds up a telephone for a light has one.
const GALA_LIT = [[268, 100, 62], [312, 104, 58], [486, 92, 78], [556, 96, 84], [700, 108, 110], [804, 108, 110], [872, 100, 90]];
export function actLights(floor) {
  const held = [...ACT.players.map(a => [a.floor, a.p])].filter(([f, p]) => f === floor && p.visible && p.prop === 'torch').map(([, p]) => ({ x: p.x + 12 * p.dir, y: p.y - 18, r: 52, cut: 0.62, glow: 0.16, c: '226,238,255' }));
  if (floor !== 'eg' || !GALA.on || !ACT.id) return held;
  return GALA.dark ? held : [...held, ...GALA_LIT.map(([x, y, r]) => ({ x, y, r, cut: 0.6, glow: 0.04, c: '255,232,200' }))];
}

/** Everything the act has on this floor, by depth (render/live.js and
 *  render/house.js ask the hook). */
export function actItems(floor, t) {
  const items = [];
  for (const th of actThings(floor)) { const f = SITE_THINGS[th.k] ?? EFFECTS[th.k]; if (f) items.push([(th.depth ?? th.y) + 0.1, () => f(th, Math.round(thingX(th)), t, effectAge(th))]); }
  for (const p of actExtras(floor)) items.push([depthOf(p) + 0.2, () => { drawChar(p, t); }], [998, () => { if (p.emote && p.head) drawEmote(p.head[0], p.head[1], p.emote, p.emoteAge); }]);
  return items;
}
