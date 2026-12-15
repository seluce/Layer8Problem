import { fx } from '../core/util.js';
import { worldY } from '../sim/places.js';
import { spawn } from '../sim/particles.js';
import { ACT, actExtras, actThings, thingMoves, thingX } from '../sim/acts.js';
import { HAIR, INK, PAL, TORSO, lx } from './sprites.js';
import { depthOf, drawChar, drawEmote } from './figures.js';
import { PATIO, lrect, patioPane, patioView } from './furniture.js';
import { env } from '../sim/state.js';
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
    th.ids.forEach((id, i) => drawInCab({ ...RIDER, sit: false, id, x: x + 5 + i * 9, y: bottom - 3 + i % 2, dir: i === 2 ? -1 : 1, pose: AT_THE_GLASS[(Math.floor(t * 0.9) + i * 2) % AT_THE_GLASS.length] }, t, x, top, w, bottom - top));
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
    const age = effectAge(th), lasts = th.lasts ?? 4;
    if (age > lasts) return;
    const f = Math.min(1, age * 3), thin = 1 - Math.max(0, age - lasts * 0.4) / (lasts * 0.6), r = (th.r ?? 26) * f;
    for (let i = 0; i < 26; i++) { const a = i * 2.4, d = r * Math.sqrt((i + 1) / 26), s = Math.round((5 + i % 4) * (0.5 + f / 2)); if ((i * 37 % 26) / 26 < thin) lrect(Math.round(x + Math.cos(a + t * 0.3) * d - s / 2), Math.round(th.y - 16 + Math.sin(a + t * 0.3) * d * 0.7 - s / 2 - age * 2), s, s, (th.cols || ['#f4f4ef', '#d6dadd'])[i % (th.cols?.length || 2)]); }
  },
  // thin smoke out of something, for as long as it stands there
  smoulder(th, x) { if (fx() < (th.much ?? 0.15)) spawn({ kind: 'smoke', x: x + (fx() - 0.5) * 6, y: worldY(th.floor, th.y), vx: (fx() - 0.5) * 8, vy: -16 - fx() * 8, life: 1.4 + fx() * 0.6 }); },
  // the lamp of the alarm on the wall: red, round and round
  alarm(th, x, t) { const on = Math.floor(t * 4) % 2; lrect(x, th.y - 6, 8, 6, INK); lrect(x + 1, th.y - 5, 6, 4, on ? '#ff4a3d' : '#7a1c16'); if (on) { lrect(x - 5, th.y - 4, 4, 1, '#ff8a7a'); lrect(x + 9, th.y - 4, 4, 1, '#ff8a7a'); lrect(x + 3, th.y, 2, 3, '#ff8a7a'); } },
  // dust of men at work; nothing of its own to see
  dust(th, x) { if (fx() < (th.much ?? 0.3)) spawn({ kind: 'puff', x: x + (fx() - 0.5) * (th.w ?? 10), y: worldY(th.floor, th.y - 2), vx: (fx() - 0.5) * 26, vy: -4 - fx() * 10, life: 0.7 + fx() * 0.6 }); },
  // a cable across the floor (`col`), and the strips of tape over it
  cable(th, x) {
    const { y, col = '#8a8f98', lit = '#c9cfd6' } = th;
    for (let i = 0; i < 46; i++) { const dy = y + Math.round(Math.sin(i / 5) * 2); lrect(x + i, dy + 2, 1, 1, 'rgba(0,0,0,0.25)'); lrect(x + i, dy, 1, 2, i % 9 === 0 ? lit : col); }
    if (th.taped) for (const d of [4, 18, 32]) for (let i = 0; i < 9; i++) { const dy = y - 4 + i; lrect(x + d + (i >> 1), dy, 8, 1, i === 0 || i === 8 ? '#6d7480' : i % 3 ? '#b4bac2' : '#9aa1ab'); }
  },
  box(th, x) { const { y } = th; lrect(x, y - 22, 28, 22, INK); lrect(x + 1, y - 21, 26, 20, '#c08a52'); lrect(x + 1, y - 15, 26, 2, '#9a6a3a'); lrect(x + 12, y - 21, 4, 20, '#d8b483'); lrect(x + 18, y - 9, 7, 6, '#f4f4ef'); }
};
const RIDER = { pose: 'idle', prop: null, path: [], walkT: 0, blink: 0, red: 0, bob: 0, lift: 0, sit: true, visible: true, emote: null, talk: 0 };
// who hammers on a pane, in turn
const AT_THE_GLASS = ['push', 'yell', 'shiver', 'push', 'reach', 'yell'];
/** Somebody behind a cab's glass: what of them shows inside it. */
function drawInCab(q, t, x, y, w, h) {
  lx.save(); lx.beginPath(); lx.rect(Math.round(x), Math.round(y), w, h); lx.clip();
  drawChar(q, t);
  lx.restore();
}

/** Everything the act has on this floor, by depth (render/live.js and
 *  render/house.js ask the hook). */
export function actItems(floor, t) {
  const items = [];
  for (const th of actThings(floor)) { const f = SITE_THINGS[th.k] ?? EFFECTS[th.k]; if (f) items.push([(th.depth ?? th.y) + 0.1, () => f(th, Math.round(thingX(th)), t, effectAge(th))]); }
  for (const p of actExtras(floor)) items.push([depthOf(p) + 0.2, () => { drawChar(p, t); }], [998, () => { if (p.emote && p.head) drawEmote(p.head[0], p.head[1], p.emote, p.emoteAge); }]);
  return items;
}
