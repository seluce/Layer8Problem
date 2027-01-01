import { fx } from '../core/util.js';
import { worldY } from '../sim/places.js';
import { spawn } from '../sim/particles.js';
import { ACT } from '../sim/acts.js';
import { INK } from './sprites.js';
import { HANDSET } from './figures.js';
import { env } from '../sim/state.js';
import { phase } from '../sim/world.js';
import { WEATHER } from '../sim/weather.js';
import { KICKED_BITS } from './basement-left.js';
import { INKS, PICS, picSize } from './pics.js';
import { SLIDE_THINGS } from './slides.js';
import { PROGRAMS } from './screens.js';
import { RACK_THINGS } from './racks.js';
import { ERRAND_THINGS } from './errands.js';
import { FAVOUR_THINGS } from './favour-things.js';
import { THEME_THINGS } from './theme-things.js';
import { armchair, armchairLights, cellarSky, deskPhone, deskScreen, lrect, mindCandle, mindSign, netCabinetOpen, openFridge, rollTube, sitStandDesk, wreckedTable } from './furniture.js';
import { ROOF_SNOW, cityOf, skyOf } from './rooms.js';
import { snowLevel } from '../sim/snow.js';
import { treeLook } from '../sim/season.js';
import { town } from './town.js';

// Fire, water, smoke and broken glass: what a played scene (src/staging/acts.js)
// has happen in a room, as painters like those of the building site
// (art/site.js). `th` is the line of the table, `x` and th.y where it is, `t`
// the clock and `age` the seconds since it began.
//
// Nothing large flashes: a glow swells and fades slowly (GLOW_BEAT), so that
// no emergency is a strobe for somebody who cannot have one.

export const GLOW_BEAT = 2.4;
const ageOf = th => ACT.t - th.born - (th.late || 0);
const drop = (th, x, y, o) => spawn({ x, y: worldY(th.floor, y), ...o });
// `aged`: so many seconds of it have already been seen before this answer
const spread = (th, age) => (th.grows ? Math.min(1, (age + (th.aged ?? 0)) / th.grows) : 1);

/** A lamp between two blinks: dimmed, since black is a rack without power. */
const dimmed = hex => `#${[1, 3, 5].map(i => Math.round(parseInt(hex.slice(i, i + 2), 16) * 0.45).toString(16).padStart(2, '0')).join('')}`;

/** Drops flying off where water hits: back to `dir`, in small arcs. */
function splash(x, y, t, dir, col = '#8fc7ee', light = '#d6ecfa') { for (let i = 0; i < 9; i++) { const k = (t * 2.1 + i / 9) % 1, out = (i * 5 % 7 - 2) * 3.2; lrect(Math.round(x + dir * out * k), Math.round(y - Math.sin(k * 3.1) * (5 + i * 3 % 8)), i % 3 ? 1 : 2, 2, i % 2 ? light : col); } }

// how long a shredder's strips go on falling
const SHREDS = 2.6;
/** Light over a part of the picture, `a` in its middle: in four steps with cut
 *  corners, each a quarter of it. Half a floor and more is lit to the edge. */
export function softly(x, y, w, h, col, a) {
  if (w >= 160) { lrect(x, y, w, h, `rgba(${col},${a.toFixed(3)})`); return; }
  const by = Math.max(1, Math.round(Math.min(w, h) * 0.1)), c = `rgba(${col},${(a / 4).toFixed(3)})`;
  for (let k = 0; k < 4; k++) { const X = x + k * by, Y = y + k * by, W2 = w - 2 * k * by, H2 = h - 2 * k * by, q = Math.min(by, Math.floor(H2 / 4), Math.floor(W2 / 4)); if (W2 < 3 || H2 < 3) break; lrect(X + q, Y, W2 - 2 * q, q, c); lrect(X, Y + q, W2, H2 - 2 * q, c); lrect(X + q, Y + H2 - q, W2 - 2 * q, q, c); }
}

export const EFFECTS = {
  ...SLIDE_THINGS, ...RACK_THINGS, ...ERRAND_THINGS, ...FAVOUR_THINGS, ...THEME_THINGS,
  // a small thing out of the table in art/pics.js, its lowest row on `y`;
  // `flip` has it face the other way, `hop` bounce, `big` doubles its pixels
  pic(th, x, t) {
    const rows = PICS[th.p], [w, h] = picSize(th.p), k = th.big ? 2 : 1, up = th.hop ? Math.round(Math.abs(Math.sin(t * th.hop)) * 3) : 0, top = Math.round(th.y) - h * k - up;
    rows.forEach((row, r) => { for (let c = 0, n; c < row.length; c += n) { n = 1; const ch = row[c]; while (row[c + n] === ch) n++; if (ch !== '.') lrect(x + (th.flip ? w - c - n : c) * k, top + r * k, n * k, k, INKS[ch]); } });
  },
  // sour milk, a forgotten jacket: what cannot be seen, rising
  stink(th, x, t) { const { y, w = 18 } = th; for (let i = 0; i < Math.max(2, Math.round(w / 8)); i++) { const px = x + i * 8 + 2; for (let k = 0; k < 14; k++) { const a = 0.75 * (1 - k / 14); lrect(Math.round(px + Math.sin(k * 0.7 + t * 2.4 + i) * 2), Math.round(y - k - (t * 4 + i * 3) % 4), 1, 1, `rgba(${th.col ?? '150,176,70'},${a.toFixed(2)})`); } } },
  // something so clean it glitters
  sparkle(th, x, t) { const { y, w = 24, h = 20 } = th; for (let i = 0; i < 6; i++) { const k = (t * 0.8 + i / 6) % 1, s = k < 0.5 ? Math.round(k * 4) : Math.round((1 - k) * 4), px = x + (i * 17 + Math.floor(t * 0.8 + i / 6) * 11) % w, py = y + (i * 7 + Math.floor(t * 0.8 + i / 6) * 5) % h; lrect(px - s, py, 2 * s + 1, 1, '#ffffff'); lrect(px, py - s, 1, 2 * s + 1, '#ffffff'); } },
  // one coin in the air, turning, and one after the other into the pig
  coinflip(th, x, t, age) { const k = Math.min(1, age / 1.5), up = Math.round(Math.sin(k * Math.PI) * 30), w = k < 1 ? 1 + Math.round(Math.abs(Math.cos(age * 16)) * 4) : 5; lrect(Math.round(x - w / 2), th.y - up - 5, w, 5, '#b98a1c'); lrect(Math.round(x - w / 2), th.y - up - 5, Math.max(1, w - 1), 4, '#f2c230'); },
  // the smart fridge's display, lit, a voice running over it; it stands where
  // its traces draw it (render/traces/call_fridge_1.js)
  fridgetalks(th, x, t) {
    lrect(19, 84, 15, 7, INK); lrect(20, 85, 13, 5, '#12394a');
    const loud = Math.sin(t * 1.9) + Math.sin(t * 3.1) > -0.7;
    for (let i = 0; i < 6; i++) { const h = loud ? 1 + Math.round(Math.abs(Math.sin(t * 9 + i * 1.7)) * 4) : 1; lrect(21 + i * 2, 87 - (h >> 1), 1, h, '#7fe6ff'); }
  },
  // the kitchen's fridge, open; `bare` with nothing in it
  fridgeopen(th, x, t) { openFridge(!(th.dark || (th.blinks && Math.floor(t * 1.3) % 2)), th.bare); },
  // the kitchen's microwave at work: the light in its window and what turns
  // in there (`has`), or its plug pulled out of the wall (`off`)
  microwave(th, x, t) {
    if (th.off) { lrect(170, 95, 19, 6, '#0d1611'); lrect(193, 97, 4, 4, '#3a414c'); lrect(188, 101, 2, 4, INK); lrect(188, 104, 9, 1, INK); lrect(196, 102, 4, 3, INK); lrect(197, 103, 2, 1, '#c9cfd6'); return; }
    const turn = Math.sin(t * 1.4) > 0; lrect(159, 96, 9, 7, '#f6d79a'); lrect(160, 102, 7, 1, '#c9cfd6');
    if (th.has === 'fish') { lrect(turn ? 160 : 162, 98, 5, 3, '#7d8894'); lrect(turn ? 165 : 160, 97, 2, 1, '#7d8894'); lrect(turn ? 165 : 161, 98, 1, 3, '#7d8894'); lrect(turn ? 165 : 160, 101, 2, 1, '#7d8894'); lrect(turn ? 161 : 165, 98, 1, 1, INK); }
    else if (th.has) { lrect(161, 97, 6, 5, '#8fc7de'); lrect(162, 97, 4, 1, '#ffffff'); lrect(turn ? 161 : 164, 99, 2, 1, '#ffffff'); lrect(turn ? 160 : 167, 100, 1, 1, '#e9dcc0'); }
  },
  // the bar's fridge at the gala with its door open to the left (art/gala.js fridge)
  barfridge(th, x, t) { const { y } = th; lrect(x + 4, y - 44, 22, 35, 'rgba(255,255,255,0.35)'); lrect(x - 9, y - 50, 12, 52, INK); lrect(x - 8, y - 48, 10, 48, '#c9cfd6'); lrect(x - 6, y - 45, 6, 36, '#8fb3c4'); lrect(x - 8, y - 6, 10, 2, '#9aa3ad'); for (let i = 0; i < 4; i++) { const k = (t * 0.5 + i / 4) % 1; lrect(x + 5 + i * 5, Math.round(y - 9 + k * 10), 4, 2, `rgba(235,246,252,${(0.6 * (1 - k)).toFixed(2)})`); } },
  // the back door by the reception standing open, the hall's light in it (art/gala.js BACK_DOOR)
  backdoor(th, x) { const { y } = th; lrect(x - 1, y - 37, 16, 37, INK); lrect(x, y - 36, 14, 36, '#f6d98a'); lrect(x + 2, y - 30, 10, 30, '#ffe9b0'); lrect(x - 7, y - 38, 7, 41, INK); lrect(x - 6, y - 36, 5, 37, '#5c6474'); lrect(x - 5, y - 32, 3, 11, '#2a3a48'); lrect(x - 1, y, 16, 2, 'rgba(246,217,138,0.4)'); },
  // the leaf of a door in a wall seen from its edge (cutWall): `is` shut, across
  // the way through; ajar; open, swung in to the side `dir` (`smashed` with a
  // hole beaten through it); or 'nopane', shut with its pane out, so that one
  // climbs through. `then` as a slide has it
  doorleaf(th, x, t, age) {
    const { dir = 1, col = '#8f9aa6', lit = '#c2cbd4', foot = 146, smashed } = th; let is = th.is ?? 'shut';
    for (const [at, next] of th.then || []) if (age >= at) is = next;
    if (is === 'nopane') { for (const [a, b] of [[84, 93], [120, foot]]) { lrect(x, a, 6, b - a, INK); lrect(x + 1, a + 1, 4, b - a - 2, col); lrect(x + 1, a + 1, 1, b - a - 2, lit); } for (const [dx, dy, h] of [[1, 93, 3], [3, 93, 5], [4, 93, 2], [1, 116, 4], [2, 118, 2], [4, 115, 5]]) lrect(x + dx, dy, 1, h, '#bfe0f2'); return; }
    if (is === 'shut') { lrect(x, 84, 6, foot - 84, INK); lrect(x + 1, 85, 4, foot - 86, col); lrect(x + 1, 85, 1, foot - 86, lit); lrect(x + 2, 95, 2, 16, '#bfe0f2'); lrect(x + (dir > 0 ? 0 : 4), 116, 2, 4, '#e0a91a'); return; }
    const w = is === 'ajar' ? 8 : 18;
    for (let i = 0; i < w; i++) {
      const X = dir > 0 ? x + 6 + i : x - 1 - i, top = 84 - Math.round(i / 9), low = 121 + Math.round(i / 2.6), edge = i === 0 || i === w - 1;
      if (smashed && i > 2 && i < 14) { const a = top + 9 + i * 7 % 5, b = low - 12 - i * 5 % 7; lrect(X, top, 1, a - top, INK); lrect(X, top + 1, 1, a - top - 2, col); lrect(X, b, 1, low - b, INK); lrect(X, b + 1, 1, low - b - 2, col); continue; }
      lrect(X, top, 1, low - top, INK); if (edge) continue;
      lrect(X, top + 1, 1, low - top - 2, i === 1 ? lit : col); if (i > w * 0.25 && i < w * 0.75) lrect(X, top + 10, 1, 15, '#bfe0f2');
      if (i === w - 3 || (w > 9 && i === w - 4)) lrect(X, top + 32, 1, 2, '#e0a91a');
    }
  },
  coinrain(th, x, t) { for (let i = 0; i < 6; i++) { const k = (t * 1.1 + i * 0.37) % 1, dx = (i * 5 + Math.floor(t * 1.1 + i * 0.37) * 3) % 15 - 8; if (k < 0.8) { const Y = Math.round(th.y - 20 + (k / 0.8) ** 2 * 20); lrect(x + dx, Y, 4, 4, '#8a5a14'); lrect(x + dx, Y, 3, 3, '#f2c230'); lrect(x + dx, Y, 1, 1, '#fff2b0'); } } },
  crumbs(th, x) { const { y, w = 24, cols = ['#c08a52', '#9a6a3a', '#e9dcc0'] } = th; for (let i = 0; i < w / 2; i++) lrect(x + i * 13 % w, y - 1 - i % 2, 1 + i % 2, 1, cols[i % 3]); },
  // a cable fixed to the floor under signal-red tape, three strips of it
  redtaped(th, x) {
    const { y, w = 46 } = th;
    for (let i = 0; i < w; i++) { lrect(x + i, y, 1, 1, '#8a8f98'); lrect(x + i, y + 1, 1, 1, 'rgba(0,0,0,0.25)'); }
    for (const d of [3, Math.round(w / 2) - 5, w - 13]) { lrect(x + d, y - 2, 10, 4, '#e0453a'); lrect(x + d, y - 2, 10, 1, '#ff7a6a'); lrect(x + d + 3, y - 2, 1, 4, '#b3261e'); }
  },
  // red and white tape from one post to the other
  tape(th, x) { const { y, w = 40 } = th; for (const px of [x, x + w]) { lrect(px, y - 26, 2, 26, INK); lrect(px - 2, y - 1, 6, 2, INK); } for (let i = 0; i < w - 2; i += 4) { const dip = Math.round(Math.sin(i / w * Math.PI) * 3); lrect(x + 2 + i, y - 23 + dip, 4, 3, i % 8 ? '#f4f4ef' : '#e0453a'); } },
  // the kicked-in table as a work of art, behind tape and with its sign
  wrecktable(th, x) { wreckedTable(x, true); },
  // toilet rolls on the front of a rack, one to a unit
  rolls(th, x) { rollTube(x, th.y); },
  // the pot plant somebody can crouch behind
  ficus(th, x, t) {
    const { y } = th, sway = Math.round(Math.sin(t * 1.3) * 0.6), leaf = i => { const a = i * 2.4, r = Math.sqrt((i + 0.5) / 34); return [x + 9 + Math.round(Math.cos(a) * r * 13) + (i % 3 ? sway : 0), y - 34 + Math.round(Math.sin(a) * r * 15)]; };
    lrect(x + 5, y - 11, 14, 11, INK); lrect(x + 6, y - 10, 12, 9, '#b5633a'); lrect(x + 6, y - 10, 12, 2, '#c97a4d'); lrect(x + 11, y - 26, 2, 15, '#6b3f24');
    for (let i = 34; i--;) { const [px, py] = leaf(i); lrect(px - 1, py - 1, 7, 5, '#1f4a30'); }
    for (let i = 34; i--;) { const [px, py] = leaf(i); lrect(px, py, 5, 2, ['#3f8a4f', '#5fb85a', '#2f7a45', '#4a9a50'][i * 7 % 4]); lrect(px + 1, py + 2, 3, 1, '#2f7a45'); }
  },
  // sacks of sugar, and whoever rules from them
  // (`down`, the reams as they lie once it has been stormed)
  throne(th, x) {
    const { y } = th;
    if (th.down) { for (const [dx, dy] of [[-30, 6], [-8, 11], [4, 5], [-14, 2], [20, 1]]) { lrect(x + dx, y - dy, 17, 5, INK); lrect(x + dx + 1, y - dy + 1, 15, 3, '#f1eee4'); lrect(x + dx + 1, y - dy + 3, 15, 1, '#cfc9b8'); lrect(x + dx + 5, y - dy + 2, 6, 1, '#5aa9ff'); } return; }
    for (const [dx, dy] of [[0, 0], [17, 0], [34, 0], [0, 9], [34, 9], [34, 18], [34, 27]]) { lrect(x + dx - 25, y - dy - 10, 17, 10, INK); lrect(x + dx - 24, y - dy - 9, 15, 8, '#f1eee4'); lrect(x + dx - 24, y - dy - 2, 15, 1, '#cfc9b8'); lrect(x + dx - 20, y - dy - 6, 7, 2, '#5aa9ff'); }
  },
  // what became of the yoghurt: roofs, lit windows, and people of a sort
  // (`inside`, the vegetable compartment full of them)
  village(th, x, t) {
    const { y, prays } = th;
    if (th.inside) {
      for (const [dx, h, c] of [[0, 7, '#e0453a'], [6, 9, '#9b6ad0'], [13, 7, '#f2802b']]) { lrect(x + dx + 1, y - h + 3, 4, h - 3, '#e8c95a'); lrect(x + dx + 1, y - h + 5, 1, 1, '#b98a1c'); lrect(x + dx, y - h, 6, 3, INK); lrect(x + dx + 1, y - h + 1, 4, 1, c); lrect(x + dx + 3, y - h + 4, 1, 2, Math.sin(t * 1.7 + dx) > -0.6 ? '#fff3c0' : '#6b3f24'); }
      for (let i = 0; i < 4; i++) { const bow = prays && Math.sin(t * 3) > 0 ? 1 : 0, px = x + Math.round(prays ? 1 + i * 5 : ((i * 5 + t * (i % 2 ? 3 : -2)) % 19 + 19) % 19); lrect(px, y - 2 + bow, 1, 2 - bow, '#2f7a45'); lrect(px - bow, y - 3 + bow, 1 + bow, 1, '#5fb85a'); }
      return;
    }
    for (const [dx, h, c] of [[0, 9, '#e0453a'], [10, 13, '#9b6ad0'], [21, 8, '#f2802b']]) { lrect(x + dx + 2, y - h + 4, 5, h - 4, '#f1eee4'); lrect(x + dx, y - h, 9, 4, INK); lrect(x + dx + 1, y - h + 1, 7, 2, c); lrect(x + dx + 2, y - h + 1, 1, 1, '#ffffff'); lrect(x + dx + 4, y - h + 6, 2, 2, Math.sin(t * 1.7 + dx) > -0.6 ? '#ffd75a' : '#6b3f24'); }
    for (let i = 0; i < 5; i++) { const bow = prays ? (Math.sin(t * 3) > 0 ? 1 : 0) : 0, px = x + Math.round(prays ? 2 + i * 6 : (i * 13 + t * (i % 2 ? 4 : -3) + 60) % 30); lrect(px, y - 3 + bow, 1, 3 - bow, '#8fd06a'); lrect(px - (bow ? 1 : 0), y - 4 + bow, 2, 1, '#5fb85a'); }
  },
  // the machine the board has: fourteen buttons and a display that asks for a language
  bigmachine(th, x, t) {
    const { y } = th;
    lrect(x - 2, y - 4, 44, 4, INK); for (let i = 0; i < 4; i++) lrect(x + i * 11, y - 3, 8, 2, '#c08a52');
    lrect(x + 2, y - 42, 36, 38, INK); lrect(x + 3, y - 41, 34, 36, '#aab3bc'); lrect(x + 3, y - 41, 3, 36, '#dde3e8'); lrect(x + 8, y - 38, 14, 10, INK); lrect(x + 9, y - 37, 12, 8, ['#2f5fa8', '#2f7a45', '#a8322a', '#b98a1c'][Math.floor(t / 1.2) % 4]); lrect(x + 11, y - 34, 8, 1, '#ffffff'); lrect(x + 11, y - 32, 5, 1, '#ffffff');
    for (let i = 0; i < 14; i++) lrect(x + 24 + i % 4 * 3, y - 38 + Math.floor(i / 4) * 3, 2, 2, i === Math.floor(t * 3) % 14 ? '#5dff8a' : '#3a414c');
    lrect(x + 10, y - 24, 20, 4, INK); lrect(x + 13, y - 20, 2, 3, INK); lrect(x + 24, y - 20, 2, 3, INK); lrect(x + 8, y - 10, 24, 2, INK);
  },
  // the one on approval, chrome and lit from inside; on its trolley, tilted and dark
  chromer(th, x, t) {
    const { y, cart } = th, lean = r => (cart ? Math.round(r * 0.28) : 0), up = cart ? 7 : 0;
    for (let r = 0; r < 34; r++) { const dx = x + lean(r); lrect(dx, y - up - r - 1, 22, 1, r === 0 || r === 33 ? INK : '#c9d2da'); lrect(dx, y - up - r - 1, 1, 1, INK); lrect(dx + 21, y - up - r - 1, 1, 1, INK); if (r % 33) lrect(dx + 2, y - up - r - 1, 2, 1, '#ffffff'); if (r > 20 && r < 30) lrect(dx + 6, y - up - r - 1, 11, 1, cart ? '#23262d' : '#2f7a45'); if (r > 4 && r < 15) lrect(dx + 6, y - up - r - 1, 11, 1, INK); }
    if (!cart) { lrect(x + 8, y - 27, 7, 1, '#b8f5c8'); lrect(x + 8, y - 25, 4, 1, '#b8f5c8'); for (let i = 0; i < 3; i++) lrect(x + 7 + i * 4, y - 40 + Math.round(Math.sin(t * 2 + i)), 2, 1, '#ffe9a8'); lrect(x + 10, y - 8, 4, 4, '#f4f4ef'); }
    else { for (let r = 0; r < 44; r++) lrect(x - 3 + Math.round(r * 0.28), y - 4 - r, 2, 1, '#d94141'); lrect(x - 4, y - 6, 24, 2, '#d94141'); lrect(x - 4, y - 5, 6, 5, INK); lrect(x - 2, y - 3, 2, 1, '#9aa3ad'); }
  },
  // the light somebody sees around somebody else
  aura(th, x, t) { const { y } = th; for (const [r, c] of [[21, '155,106,208'], [18, '90,169,255'], [15, '143,224,170']]) { const a = 0.26 + 0.12 * Math.sin(t * 1.8 + r); for (let i = 0; i < 40; i++) { const g = i / 40 * Math.PI * 2, rr = r + Math.sin(t * 2 + i * 0.9); lrect(Math.round(x + Math.cos(g) * rr * 0.8), Math.round(y - 20 + Math.sin(g) * rr * 1.25), 2, 2, `rgba(${c},${a.toFixed(2)})`); } } },
  // a table in the corridor, for somebody who has set up shop
  desk(th, x) { const { y, w = 34 } = th; lrect(x, y - 16, w, 4, INK); lrect(x + 1, y - 15, w - 2, 2, '#c9a77a'); for (const px of [x + 2, x + w - 5]) lrect(px, y - 12, 3, 12, INK); },
  // an office desk's top and legs once more (furniture.js desk), over whoever sits under it
  overdesk(th, x) { const { y } = th; lrect(x + 5, y - 15, 38, 4, INK); lrect(x + 6, y - 14, 36, 2, '#b08a5e'); lrect(x + 6, y - 12, 36, 1, '#8a6a46'); for (const d of [7, 38]) { lrect(x + d, y - 11, 3, 11, INK); lrect(x + d + 1, y - 11, 1, 10, '#6b5038'); } },
  // wet soles across a clean floor, or soles out of something (`col`)
  tracks(th, x) { const { y, w = 80, col = 'rgba(74,81,96,0.6)' } = th; for (let i = 0; i < w / 9; i++) { lrect(x + w - i * 9, y - 2 + i % 2 * 3, 5, 2, col); lrect(x + w - i * 9 + 6, y - 2 + i % 2 * 3, 2, 2, col); } },
  // the black toner come down on the floor, `w` wide round x: a fine dust
  // with darker grains; `smeared`, wiped about into broad streaks
  toner(th, x) {
    const { y, w = 70, smeared, dust = 'rgba(20,22,27,0.32)', grain = 'rgba(14,15,19,0.7)' } = th, L = x - Math.round(w / 2);
    for (let i = 0; i < w; i += 2) { const d = Math.abs(i - w / 2) / (w / 2), h = Math.max(1, Math.round(5 * (1 - d * d))); lrect(L + i, y - h, 2, h * 2, dust); }
    for (let i = 0; i < 13; i++) lrect(L + 3 + (i * 23) % (w - 6), y - 4 + (i * 7) % 8, 1, 1, grain);
    if (!smeared) return;
    for (const [dx, dy, len] of [[4, -3, 26], [18, 1, 34], [8, 4, 22], [36, -1, 24]]) { lrect(L + dx, y + dy, len, 2, 'rgba(14,15,19,0.55)'); lrect(L + dx + len, y + dy, 3, 1, 'rgba(14,15,19,0.35)'); }
  },
  // the first open-plan desk with its monitor turned on the stand, on its
  // side and upside down: the taskbar at the top, a window's title bar under
  // it (call_bildschirm_gedreht); the phone in its cradle
  turneddesk(th, x) {
    const { y, screen = '#24324a' } = th;
    lrect(x + 5, y - 15, 38, 4, INK); lrect(x + 6, y - 14, 36, 2, '#b08a5e'); lrect(x + 6, y - 12, 36, 1, '#8a6a46');
    lrect(x + 7, y - 11, 3, 11, INK); lrect(x + 8, y - 11, 1, 10, '#6b5038'); lrect(x + 38, y - 11, 3, 11, INK); lrect(x + 39, y - 11, 1, 10, '#6b5038');
    lrect(x + 21, y - 19, 4, 4, '#3b4250'); lrect(x + 17, y - 16, 12, 1, '#3b4250');
    lrect(x + 15, y - 38, 16, 20, INK); lrect(x + 16, y - 37, 14, 18, screen);
    lrect(x + 16, y - 37, 14, 2, '#3b4250'); lrect(x + 27, y - 37, 2, 2, '#5aa9ff');
    lrect(x + 18, y - 32, 10, 9, '#c9cfd6'); lrect(x + 18, y - 24, 10, 2, '#2f5f9e'); lrect(x + 19, y - 27, 6, 1, '#6d7480'); lrect(x + 21, y - 29, 6, 1, '#6d7480');
    lrect(x + 8, y - 16, 9, 1, '#d6dadd');
    deskPhone(x, y);
  },
  // power strips beside the fan heaters under the west desks, one each, a
  // strip of masking tape with a word on it (sq_westfluegel_heizung): `xs`
  // the heaters' left edges, `y` the floor; the strips lie a row in front of
  // the desks, clear of their legs and of what stands under them
  strips(th) {
    const { y, xs } = th;
    for (const hx of xs) {
      lrect(hx + 12, y - 3, 1, 4, INK); lrect(hx + 12, y, 2, 1, INK);
      lrect(hx + 14, y - 1, 12, 4, INK); lrect(hx + 15, y, 10, 2, '#e9ecef');
      for (const d of [19, 22]) lrect(hx + d, y, 1, 1, '#3b4250');
      lrect(hx + 15, y, 3, 2, '#f2e27a'); lrect(hx + 16, y + 1, 1, 1, '#2f3b55'); lrect(hx + 24, y, 1, 1, '#d94141');
    }
  },
  // the mindfulness corner (MIND, art/furniture.js) with the switch running
  // again from the second `on`, and its string of lights taken off with that
  // (sq_lichterkette); `shut`: until then the cabinet stands open and feeds the
  // string, which goes dark as it is locked (sq_lichterkette_2b)
  mindcorner(th, x, t, age) {
    const { on = 0, shut = Infinity } = th, back = age >= on, open = age < shut;
    if (open) netCabinetOpen(lrect, back, t);
    armchair(lrect); mindSign(lrect);
    if (!back || shut < Infinity) armchairLights(lrect, open, t);
    mindCandle(lrect, t);
  },
  // the third floor's official charging point: a strip of sockets on the
  // wall, and on the shelf under it everything that moved over
  // (sq_lichterkette_2b)
  chargepoint(th, x, t, age) {
    const { y } = th, W = 50;
    lrect(x + 4, y - 18, W - 8, 5, INK); lrect(x + 5, y - 17, W - 10, 3, '#f4f4ef'); for (let i = 0; i < 6; i++) lrect(x + 7 + i * 6, y - 16, 2, 1, INK); lrect(x + W - 8, y - 16, 2, 1, '#3ad46a');
    lrect(x, y - 2, W, 3, INK); lrect(x + 1, y - 2, W - 2, 1, '#a8825a');
    if (age < 1.2) return;
    for (const [i, at] of [[0, 4], [1, 11]]) { lrect(x + 7 + i * 6, y - 13, 1, 4, '#3b4250'); lrect(x + at, y - 9, 5, 7, INK); lrect(x + at + 1, y - 8, 3, 5, i ? '#9ad5ff' : '#8ee0a0'); }
    if (age < 2) return;
    lrect(x + 20, y - 13, 1, 4, '#3b4250'); lrect(x + 18, y - 9, 6, 6, INK); lrect(x + 19, y - 8, 4, 4, '#9ad5ff'); lrect(x + 19 + (Math.floor(t * 12) % 3), y - 7, 1, 2, '#3b4250'); lrect(x + 20, y - 3, 2, 1, INK);
    lrect(x + 26, y - 13, 1, 3, '#3b4250'); lrect(x + 28, y - 11, 5, 9, INK); lrect(x + 29, y - 10, 3, 6, '#f0a35a'); lrect(x + 29, y - 9 + (Math.floor(t * 1.5) % 4), 2, 2, '#e0453a');
    lrect(x + 37, y - 13, 1, 5, '#3b4250'); lrect(x + 36, y - 8, 11, 6, INK); lrect(x + 37, y - 7, 9, 4, '#2b3038'); lrect(x + 38, y - 6, 2, 1, Math.floor(t * 2) % 2 ? '#3ad46a' : '#1f6e3a');
  },
  // a lava lamp, its blobs rising and sinking in the orange, a faint glow
  // round it (sq_lichterkette_2b)
  lavalamp(th, x, t) {
    const { y } = th;
    lrect(x - 2, y - 14, 10, 14, 'rgba(240,163,90,0.14)');
    lrect(x + 1, y - 13, 4, 1, INK); lrect(x, y - 12, 6, 8, INK); lrect(x + 1, y - 11, 4, 6, '#f0a35a');
    lrect(x + 1, y - 10 + (Math.floor(t * 1.5) % 4), 2, 2, '#e0453a'); lrect(x + 3, y - 7 - (Math.floor(t * 1.1) % 3), 1, 2, '#e0453a');
    lrect(x, y - 4, 6, 4, INK); lrect(x + 1, y - 3, 4, 2, '#3b4250');
  },
  // the copier printing four hundred pages: a page at a time out of its
  // side tray (`tray`, the tray's x and y), the stack on the floor beside it
  // with the left edge on x
  printstack(th, x, t) {
    const { y, tray } = th;
    lrect(x - 1, y - 16, 14, 16, INK);
    for (let r = 0; r < 15; r++) lrect(x + (r % 4 === 1 ? 1 : 0), y - 15 + r, 12, 1, r % 2 ? '#dfe3e8' : '#f4f4ef');
    lrect(x + 2, y - 11, 8, 1, '#9aa3ad'); lrect(x + 3, y - 5, 7, 1, '#9aa3ad');
    lrect(tray.x - 5, tray.y, 6, 1, INK); lrect(tray.x - 4, tray.y - 2, 5, 2, '#f4f4ef');
    const k = (t * 0.7) % 1;
    lrect(tray.x - Math.round(k * 7), tray.y - 3, 6, 1, '#f4f4ef');
  },
  // a router on a bracket on the wall, its lamps blinking: out of the foil
  // and away from the desks (sq_alufolie_einkauf)
  // the three heaters of the west wing on one power strip (sq_westfluegel_heizung):
  // a lead from each of `xs`, unplugged at the second `gone` names, and the air
  // over the strip shimmering as long as two are left on it
  hotstrip(th, x, t, age) {
    const { y, xs, gone = [] } = th, on = xs.filter((_, i) => !(age >= (gone[i] ?? Infinity)));
    on.forEach((hx, i) => { const a = Math.min(hx + 12, x + 8), b = Math.max(hx, x + 8), ly = y - 1 - i; lrect(a, ly, b - a, 1, ['#e8872a', '#f4f4ef', '#14161b'][xs.indexOf(hx)]); lrect(hx > x ? hx : hx + 11, y - 7, 1, 7 - i, ['#e8872a', '#f4f4ef', '#14161b'][xs.indexOf(hx)]); });
    lrect(x, y - 4, 22, 5, INK); lrect(x + 1, y - 3, 20, 3, on.length > 1 ? '#f0b7a0' : '#e9ecef'); for (let i = 0; i < 3; i++) lrect(x + 3 + i * 5, y - 2, 3, 1, '#3b4250'); lrect(x + 18, y - 2, 2, 1, on.length ? '#ff5a3a' : '#5a2226');
    if (on.length > 1) for (let i = 0; i < 3; i++) for (let k = 0; k < 7; k++) lrect(Math.round(x + 4 + i * 6 + Math.sin(k * 0.9 + t * 4 + i) * 1.5), y - 6 - k, 1, 1, `rgba(255,120,60,${(0.75 - k * 0.1).toFixed(2)})`);
  },
  wallrouter(th, x, t) {
    const { y } = th;
    lrect(x - 1, y, 12, 2, INK); lrect(x, y, 10, 1, '#9aa3ad'); lrect(x + 1, y + 2, 1, 2, INK); lrect(x + 8, y + 2, 1, 2, INK);
    lrect(x, y - 4, 10, 4, INK); lrect(x + 1, y - 3, 8, 2, '#e9ecef'); lrect(x + 2, y - 7, 1, 3, INK); lrect(x + 7, y - 7, 1, 3, INK);
    for (let i = 0; i < 3; i++) lrect(x + 2 + i * 2, y - 2, 1, 1, Math.floor(t * 3 + i + x) % 3 ? '#3ad46a' : '#1f6e3a');
  },
  // an orange extension cable across the floor, its plug at the end
  lead(th, x) { const { y, w = 120 } = th; for (let i = 0; i < w; i++) lrect(x + i, y + Math.round(Math.sin(i / w * Math.PI) * 2), 1, 1, i % 14 < 1 ? '#b8621a' : '#e8862a'); lrect(x + w, y - 1, 3, 3, INK); lrect(x + w, y, 2, 1, '#f4f4ef'); },
  // sheets pinned to the wall in a row, `n` of them, `y` under their feet;
  // the last one with a line marked yellow (srv_nach_rollback: what he will
  // do differently next time)
  pinned(th, x) {
    const { y, n = 4 } = th;
    for (let i = 0; i < n; i++) {
      const L = x + i * 9, T = y - 10;
      lrect(L, T, 7, 10, INK); lrect(L + 1, T + 1, 5, 8, '#f4f4ef');
      for (const [dy, w] of [[2, 4], [4, 5], [6, 3], [8, 4]]) lrect(L + 1, T + dy, w, 1, i === n - 1 && dy === 6 ? '#f2d64a' : '#a9aeb6');
      lrect(L + 3, T - 1, 1, 2, '#d94141');
    }
  },
  // a network cable torn out of its socket at the foot of the wall and cut
  // through: the stub out of the socket with its copper showing, the rest on
  // the floor at `y` with the plug still on it (rep_ceo_nemesis_2a)
  cutcable(th, x) {
    const { y } = th;
    lrect(x, 104, 6, 6, INK); lrect(x + 1, 105, 4, 4, '#f4f4ef'); lrect(x + 2, 107, 2, 2, '#5c6474');
    lrect(x + 2, 110, 2, 5, '#3f7fd0'); lrect(x + 2, 110, 1, 5, '#2f5f9e');
    lrect(x + 1, 115, 1, 1, '#d9902a'); lrect(x + 3, 115, 1, 2, '#b87333'); lrect(x + 2, 116, 1, 1, '#d9902a');
    for (let i = 0; i < 14; i++) lrect(x - 16 + i, y + (i > 4 && i < 10 ? 1 : 0), 1, 1, i % 5 === 0 ? '#2f5f9e' : '#3f7fd0');
    lrect(x - 2, y - 1, 1, 1, '#d9902a'); lrect(x - 2, y + 1, 1, 1, '#b87333');
    lrect(x - 19, y - 1, 3, 3, INK); lrect(x - 18, y, 2, 1, '#c9e8f7');
  },
  // the same socket with the cable just torn out: the plate hanging by one
  // screw, the bare ends out of the hole, and while it is `live` sparks fly
  // from them; `mended`, the cable is in it again
  tornsocket(th, x, t) {
    const { y } = th;
    if (th.mended) { lrect(x, y, 6, 6, INK); lrect(x + 1, y + 1, 4, 4, '#f4f4ef'); lrect(x + 2, y + 2, 2, 5, '#3f7fd0'); for (const [dx, dy, w, h] of [[2, 7, 1, 8], [3, 14, 7, 1]]) lrect(x + dx, y + dy, w, h, '#3f7fd0'); return; }
    lrect(x, y, 6, 6, INK); lrect(x + 1, y + 1, 4, 4, '#3a3f48'); lrect(x + 4, y + 5, 5, 6, INK); lrect(x + 5, y + 6, 3, 4, '#f4f4ef'); lrect(x + 6, y + 7, 1, 2, '#5c6474');
    lrect(x + 1, y + 3, 1, 5, '#3f7fd0'); lrect(x, y + 8, 1, 2, '#d9902a'); lrect(x + 2, y + 3, 1, 3, '#3f7fd0'); lrect(x + 2, y + 6, 1, 2, '#b87333');
    const beat = Math.floor(t * 9);
    if (!th.live || beat % 7 > 3) return;
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + beat * 1.3, r = 3 + (i * 5 + beat * 3) % 9, px = Math.round(x + 1 + Math.cos(a) * r), py = Math.round(y + 7 + Math.sin(a) * r * 0.8); lrect(px, py, i % 3 ? 1 : 2, 1, i % 2 ? '#fff3a8' : '#ffd23f'); if (i % 3 === 0) lrect(px, py - 1, 1, 3, '#ffffff'); }
    lrect(x - 1, y + 6, 4, 3, '#ffffff');
  },
  // where the monitor stood: its two cables out of the wall behind the desk,
  // hanging loose, one with its plug (rep_markus_nemesis_2a); `y` the desk's
  nomonitor(th, x) {
    const { y } = th, L = x + 11, T = y - 34;
    lrect(L, T, 9, 5, INK); lrect(L + 1, T + 1, 7, 3, '#e9ecef'); lrect(L + 2, T + 2, 2, 1, '#5c6474'); lrect(L + 5, T + 2, 2, 1, '#5c6474');
    for (let r = 0; r < 5; r++) lrect(L + 2 + (r > 2 ? 1 : 0), T + 5 + r, 1, 1, '#2a2f38');
    lrect(L + 3, T + 10, 1, 1, '#b87333');
    for (let r = 0; r < 3; r++) lrect(L + 6, T + 5 + r, 1, 1, '#2a2f38');
    lrect(L + 5, T + 8, 3, 2, '#5c6474'); lrect(L + 6, T + 10, 1, 1, '#c9cfd6');
  },
  // the stairwell's fire door kicked in: it stands open into the stairwell,
  // dented, a boot's print on it; the lock's plate torn off the frame,
  // flakes of paint on the floor (sq_alarm_fail_2); `x` the frame's left edge
  kickeddoor(th, x) {
    lrect(x + 3, 67, 24, 45, '#2a3340');
    for (let i = 0; i < 18; i++) lrect(x + 4 + i, 104 - i, 1, 1, '#465366');
    for (let i = 0; i < 6; i++) lrect(x + 26 - i, 68 + i + (i > 3 ? 1 : 0), 1, 42 - i - (i > 3 ? 1 : 0), i ? '#7f9a8c' : '#5f7a6c');
    for (const [dx, dy] of [[2, 30], [3, 31], [2, 32]]) lrect(x + 26 - dx, 66 + dy, 1, 1, '#4f6a5c');
    lrect(x + 22, 93, 2, 4, '#4f6a5c'); lrect(x + 21, 97, 3, 2, '#4f6a5c');
    lrect(x, 86, 2, 7, '#c9cfd6'); lrect(x + 1, 93, 1, 3, '#9aa3ad'); lrect(x + 2, 88, 1, 2, '#e9ecef');
    for (let i = 0; i < 7; i++) lrect(x + 6 + (i * 9) % 20, 113 + (i % 3), 2, 1, i % 2 ? '#8fab9c' : '#c9cfd6');
  },
  // a worn wooden chair from the nineties where the office chair was: a back
  // of two slats, one of them split, four legs (sq_furniture_1); at its seat
  woodchair(th, x) {
    const { y } = th, W = '#9a6a3e', D = '#6b4426';
    lrect(x - 9, y - 25, 4, 25, INK); lrect(x - 8, y - 24, 2, 23, W);
    for (const dy of [21, 15]) { lrect(x - 6, y - dy, 4, 3, INK); lrect(x - 6, y - dy + 1, 3, 1, dy === 15 ? D : W); }
    lrect(x - 8, y - 11, 13, 3, INK); lrect(x - 7, y - 10, 11, 1, W);
    lrect(x + 2, y - 8, 3, 8, INK); lrect(x + 3, y - 8, 1, 7, D); lrect(x - 2, y - 8, 1, 6, D);
    lrect(x - 4, y - 18, 1, 1, '#3a2614');
  },
  // the marketing's leather chair, high-backed, red, on chrome (sq_furniture_1)
  poshchair(th, x) {
    const { y } = th, L = '#8a2f24', H = '#b44a3a';
    lrect(x - 11, y - 31, 7, 22, INK); lrect(x - 10, y - 30, 5, 20, L); lrect(x - 10, y - 30, 5, 1, H);
    for (const dy of [26, 20, 14]) lrect(x - 8, y - dy, 1, 1, '#4a1610');
    lrect(x - 9, y - 12, 15, 4, INK); lrect(x - 8, y - 11, 13, 2, L); lrect(x - 8, y - 11, 13, 1, H);
    lrect(x - 6, y - 16, 8, 2, INK); lrect(x - 5, y - 16, 6, 1, '#5c6474');
    lrect(x - 2, y - 8, 2, 5, '#c9cfd6'); lrect(x - 8, y - 3, 14, 1, '#c9cfd6'); for (const dx of [-8, -2, 4]) lrect(x + dx, y - 2, 2, 2, INK);
  },
  // the paper mountain after the fire: charred, black and grey and wet,
  // heaped at the wall, and the soot above it (rep_egon_nemesis_2b)
  charred(th, x) {
    const { y } = th;
    for (let r = 0; r < 26; r++) {
      const w = 10 + Math.round(r * 1.4), c = x + 24 + Math.round(Math.sin(r / 4) * 2), a = 0.4 - r * 0.014;
      lrect(c - Math.round(w / 2), y - 10 - r, w, 1, `rgba(28,26,24,${(a * 0.55).toFixed(3)})`);
      lrect(c - Math.round(w / 4), y - 10 - r, Math.round(w / 2), 1, `rgba(28,26,24,${(a * 0.7).toFixed(3)})`);
    }
    for (let r = 0; r < 9; r++) {
      const w = 46 - r * 5, L = x + 24 - Math.round(w / 2) + (r % 2);
      lrect(L, y - r, w, 1, r ? INK : '#14161b');
      for (let k = 1; k < w - 1; k += 3) lrect(L + k, y - r, 2, 1, ['#2a2a2a', '#4a4a4a', '#3a332c', '#5c5c5c', '#6b6b6b'][(k + r * 2) % 5]);
    }
    for (const [dx, dy, c] of [[8, -2, '#8a6a46'], [16, -5, '#f4f4ef'], [30, -3, '#b88a52'], [21, -7, '#d6dadd'], [36, -1, '#8a6a46'], [12, -1, '#c9cfd6']]) lrect(x + dx, y + dy, 2, 1, c);
    for (let i = 0; i < 14; i++) lrect(x + 2 + (i * 11) % 46, y + 2 + (i % 3), 3, 1, 'rgba(90,110,130,0.55)');
  },
  // a desk turned sweet shop: bars stacked on the keyboard, a box of
  // biscuits before the monitor's foot with a bar on it, sweets between
  // (cof_sticky_2a); `y`
  // the desk's, and the sippy cup at its left edge and the mug at its right
  // are left standing
  sweets(th, x) {
    const { y } = th, F = y - 15;
    for (const [dx, dy] of [[10, 0], [11, -4]]) EFFECTS.pic({ p: 'chocolate', y: F + dy }, x + dx);
    EFFECTS.pic({ p: 'cookies', y: F }, x + 21);
    EFFECTS.pic({ p: 'chocolate', y: F - 5, flip: true }, x + 22);
    for (const [dx, c] of [[9, '#d94141'], [20, '#f2c230'], [12, '#3f7fd0'], [33, '#3fae5a']]) lrect(x + dx, F - 1, 1, 1, c);
  },
  // Egon's box tipped out over a desk: paper, a cable, banana skins and
  // batteries along its top (rep_egon_nemesis_2c); `y` the desk's
  junk(th, x) {
    const { y } = th, F = y - 15;
    for (let i = 0; i < 18; i++) lrect(x + 10 + (i * 7) % 28, F - 1 - (i % 3), 2 + (i * 5) % 3, 1, ['#f4f4ef', '#2a2f38', '#9aa3ad', '#d6dadd', '#5c6474', '#c9a14a'][i % 6]);
    EFFECTS.pic({ p: 'banana', y: F - 2 }, x + 13);
    EFFECTS.pic({ p: 'banana', y: F, flip: true }, x + 27);
    EFFECTS.pic({ p: 'cable', y: F - 1 }, x + 18);
    for (const [dx, dy] of [[10, 0], [21, 0], [30, -1]]) EFFECTS.pic({ p: 'battery', y: F + dy }, x + dx);
  },
  // the two planks off a door, beside it: one down on the floor, one leant
  // against the wall, the nails still in them
  beamdown(th, x) {
    const { y, w = 40 } = th;
    lrect(x, y - 3, w, 3, INK); lrect(x + 1, y - 2, w - 2, 1, '#b5844a');
    for (let i = 4; i < w - 2; i += 11) lrect(x + i, y - 2, 1, 1, '#8a6238');
    for (const [dx, h] of [[9, 2], [31, 2]]) lrect(x + dx, y - 3 - h, 1, h, '#c9cfd6');
    for (let i = 0; i < 26; i++) { const px = x + 15 + Math.floor(i / 3); lrect(px, y - 4 - i, 4, 1, INK); lrect(px + 1, y - 4 - i, 2, 1, i % 9 === 4 ? '#8a6238' : '#b5844a'); }
    lrect(x + 25, y - 26, 2, 1, '#c9cfd6'); lrect(x + 22, y - 13, 2, 1, '#c9cfd6');
  },
  // a door in a cut wall forced at its lock: the plate bent out of it, the
  // edge gouged where the bar went in above and below; `side` 1 has it
  // forced from the right
  pried(th, x) {
    const { y } = th, e = th.side === 1 ? x + 7 : x, o = (dx, w) => th.side === 1 ? e - dx - w + 1 : e + dx;
    lrect(o(-4, 5), y + 3, 5, 7, INK); lrect(o(-3, 3), y + 4, 3, 5, '#9aa3ad'); lrect(o(-3, 1), y + 4, 1, 1, '#d6dadd'); lrect(o(-2, 1), y + 6, 1, 1, '#2a2f38');
    for (const dy of [-7, 15]) { lrect(o(0, 3), y + dy, 3, 2, INK); lrect(o(1, 2), y + dy + 2, 2, 1, '#5c6474'); }
    lrect(o(1, 2), y + 1, 2, 11, '#5c6474'); lrect(o(3, 1), y + 3, 1, 6, '#d6dadd');
  },
  // a lock struck with a hammer: the plate dented round the cylinder, and
  // the handle hanging off it at a slant
  dentlock(th, x) {
    const { y } = th;
    lrect(x, y + 3, 1, 7, '#7d8894'); lrect(x + 1, y + 4, 2, 5, '#6f7a86'); lrect(x + 1, y + 3, 2, 1, '#4f5866'); lrect(x + 3, y + 5, 1, 3, '#5c6474');
    lrect(x - 3, y + 1, 4, 11, INK); lrect(x - 2, y + 2, 2, 9, '#7d8894'); lrect(x - 2, y + 6, 2, 2, '#2a2f38'); lrect(x - 2, y + 3, 1, 1, '#e1e8ee');
    lrect(x - 5, y + 3, 2, 3, INK);
    for (let i = 0; i < 5; i++) { lrect(x - 6 - i, y + 5 + i, 2, 2, INK); lrect(x - 6 - i, y + 5 + i, 1, 1, '#c9cfd6'); }
    lrect(x - 12, y + 9, 2, 3, INK);
  },
  // a door kicked in: its splinters on the floor behind it
  kickedin(th, x) {
    const { y } = th;
    for (const [dx, dy, w, c] of KICKED_BITS) lrect(x + dx, y + dy, w, 1, c ? '#8a6a3e' : '#c9a26a');
    lrect(x + 9, y + 3, 9, 2, INK); lrect(x + 10, y + 3, 7, 1, '#c9a26a');
  },
  // the crack across the pane of the boss's tank, a finger wide (art/furniture.js
  // aquarium); `dry`, in so many seconds the water is out of it
  tankcrack(th, x, t, age) {
    if (th.dry) { const low = Math.round(17 * Math.min(1, age / th.dry)); lrect(x + 1, 83, 38, low, '#cfe4ea'); if (low < 17) lrect(x + 1, 83 + low, 38, 1, '#9fd3e6'); }
    const way = [[3, 85], [10, 87], [14, 91], [21, 92], [25, 96], [35, 98]];
    for (let k = 1; k < way.length; k++) for (let [a, b] = way[k - 1], i = a; i <= way[k][0]; i++) { const cy = Math.round(b + (way[k][1] - b) * (i - a) / (way[k][0] - a)); lrect(x + i, cy, 1, 1, '#eaf6ff'); lrect(x + i, cy + 1, 1, 1, '#0f2430'); }
    for (const [dx, dy, s, n] of [[14, 90, -1, 4], [21, 93, 1, 5], [25, 95, -1, 6]]) for (let i = 0; i < n; i++) lrect(x + dx + i, dy + s * i, 1, 1, '#eaf6ff');
  },
  // a heating or a water pipe, along the wall (`w`) or down it (`h`), with the
  // `hole` so far along it, or the tape over that
  pipe(th, x) {
    const { y, w, h, hole, taped } = th, n = w ?? h, at = (a, b, l, q, c) => (w ? lrect(x + a, y + b, l, q, c) : lrect(x + b, y + a, q, l, c));
    at(0, 0, n, 6, INK); at(0, 1, n, 4, '#a8663f'); at(0, 1, n, 1, '#dba077');
    for (let k = 4; k < n - 4; k += 36) { at(k, -1, 4, 8, INK); at(k + 1, 0, 2, 6, '#8a8f98'); }
    if (taped) { at(hole - 6, -1, 13, 8, INK); at(hole - 5, 0, 11, 6, '#b8c0c8'); for (let i = 0; i < 11; i += 3) at(hole - 5 + i, 0, 1, 6, '#8f98a2'); }
    else if (hole !== undefined) { at(hole - 3, 2, 7, 4, INK); at(hole - 1, 1, 2, 1, INK); }
  },
  // rusty water down a wall, and what gathers of it at the lower end
  runs(th, x, t, age) {
    const { y, h = 26, w = 14 } = th, long = Math.min(h, Math.round(age * 16));
    for (const [dx, s, ww] of [[3, 0.6, 1], [6, 1, 2], [10, 0.8, 1]]) for (let k = 0; k < long * s; k++) lrect(x + dx + Math.round(Math.sin(k / 4 + dx) * 1.2), y + k, ww, 1, (k + dx * 2 - Math.floor(t * 18)) % 11 > -4 && (k + dx * 2 - Math.floor(t * 18)) % 11 < 0 ? '#c07a48' : '#7a4a2c');
    if (long === h) { const g = Math.min(w, 2 + Math.round((age - h / 16) * 3)); for (const [d, dy] of [[4, 0], [0, 1], [2, 2], [6, 3]]) if (g > d) lrect(x + 7 - Math.round((g - d) / 2), y + h + dy - 1, g - d, 1, dy ? '#7a4a2c' : '#c07a48'); }
  },
  // the lectern in the training room, the projector's plug at its side
  lectern(th, x) {
    const { y } = th; lrect(x + 1, y - 22, 14, 22, INK); lrect(x + 2, y - 21, 12, 20, '#8a5a34'); lrect(x + 2, y - 21, 2, 20, '#a87345'); lrect(x - 1, y - 27, 18, 6, INK); lrect(x, y - 26, 16, 3, '#b98a5c'); lrect(x + 3, y - 28, 9, 2, '#f4f4ef');
    lrect(x + 13, y - 34, 1, 7, INK); lrect(x + 11, y - 36, 3, 3, INK); lrect(x + 15, y - 13, 5, 5, INK); lrect(x + 16, y - 12, 3, 3, '#2f6fb0'); lrect(x + 20, y - 11, 2, 1, INK); lrect(x + 21, y - 10, 1, 10, INK);
  },
  // the low one in the foyer, so that whoever speaks can be seen over it; from
  // `wedged` seconds on a page lies under its left foot (sq_visit_end_2)
  rostrum(th, x, t, age) {
    const { y } = th; lrect(x + 1, y - 16, 14, 16, INK); lrect(x + 2, y - 15, 12, 14, '#8a5a34'); lrect(x + 2, y - 15, 2, 14, '#a87345'); lrect(x - 1, y - 21, 18, 6, INK); lrect(x, y - 20, 16, 3, '#b98a5c'); lrect(x + 3, y - 22, 9, 2, '#f4f4ef');
    lrect(x + 15, y - 27, 1, 6, INK); lrect(x + 14, y - 29, 3, 3, INK);
    if (age >= th.wedged) lrect(x - 3, y - 1, 8, 1, '#f4f4ef');
  },
  // what is thrown onto the big screen of the training room, inside its frame
  // (boss_vga_fail): the address, the same gone purple, black, or in turns
  beamed(th, x, t, age) {
    let is = th.is ?? 'address'; for (const [at, next] of th.then || []) if (age >= at) is = next;
    if (is === 'flicker') { const k = Math.floor(t * 7); is = ['address', 'black', 'purple', 'black', 'address'][k * 7 % 5]; }
    const { y } = th, [paper, dark, mid, light] = is === 'purple' ? ['#a04ad8', '#4a1478', '#7a2ab0', '#d08cf4'] : ['#fbfbf6', '#28365a', '#2f9e5b', '#c9cfd6'];
    if (is === 'black') { lrect(x, y, 80, 42, '#08090d'); return; }
    lrect(x, y, 80, 42, paper); lrect(x, y, 80, 6, dark); lrect(x + 4, y + 10, 26, 2, light); lrect(x + 4, y + 15, 20, 2, light); lrect(x + 4, y + 20, 23, 2, light);
    for (let i = 0; i < 5; i++) lrect(x + 38 + i * 8, y + 36 - 5 - i * 4, 6, 5 + i * 4, mid);
    lrect(x + 36, y + 36, 42, 1, dark);
    if (is === 'purple') for (let i = 0; i < 4; i++) lrect(x, y + (i * 11 + Math.floor(t * 14)) % 42, 80, 1, '#e6b8ff');
  },
  // the cellar window flung open into the room: nothing between the room
  // and the car park, the sash standing out beside the frame; `smashed`, what
  // is left of the pane in its frame
  windowopen(th, x) {
    lrect(x, 50, 24, 12, INK); lrect(x + 1, 51, 22, 10, '#8a929c'); cellarSky(x, 50);
    if (th.smashed) { for (const [dx, dy, w, h] of [[2, 52, 4, 1], [2, 53, 2, 3], [9, 52, 3, 2], [10, 54, 1, 2], [17, 52, 5, 1], [20, 53, 2, 4], [2, 59, 3, 1], [6, 58, 2, 2], [13, 59, 4, 1], [14, 57, 1, 2], [21, 58, 1, 2]]) lrect(x + dx, dy, w, h, '#eaf6ff'); return; }
    lrect(x + 23, 48, 6, 16, INK); lrect(x + 24, 49, 4, 14, '#8a929c'); lrect(x + 25, 50, 2, 12, phase(env.time) === 'day' ? '#9fc4dc' : '#3b4a66'); lrect(x + 25, 55, 2, 1, '#3b4250');
  },
  // the right half of the office window flung open: nothing between the room
  // and the town, its sash standing out into the room (rep_gabi_nemesis_2a)
  sashopen(th, x) {
    const { y } = th, ph = phase(env.time), grey = WEATHER.now !== 'clear';
    lrect(x, y, 21, 25, INK); lrect(x + 1, y + 1, 19, 14, ph === 'night' ? '#1d2740' : ph === 'evening' ? '#c99a7c' : grey ? '#a5b1bb' : '#a9d3ec'); lrect(x + 1, y + 15, 19, 9, ph === 'day' ? '#74869a' : '#2a3346');
    for (const [dx, h] of [[2, 6], [7, 9], [13, 5]]) lrect(x + dx, y + 15 - h, 5, h, ph === 'day' ? '#74869a' : '#2a3346');
    lrect(x + 20, y - 3, 10, 32, INK); lrect(x + 21, y - 2, 8, 30, '#eef1f3'); lrect(x + 23, y, 4, 26, ph === 'day' ? '#bfd4e0' : '#3b4a66'); lrect(x + 23, y + 12, 4, 1, '#e1e6e9'); lrect(x + 27, y + 13, 1, 3, '#9aa5ad');
  },
  // the window of the IT torn open (art/rooms.js drawWindow, its glass at `x`):
  // the town without a pane before it, a sash swung in on either side, and the
  // snow coming in
  officewindow(th, x, t) {
    const { y } = th, ph = phase(env.time), sky = skyOf(ph);
    for (let r = 0; r < 22; r++) lrect(x, y + r, 40, 1, sky[Math.min(sky.length - 1, Math.floor(r / 22 * sky.length))]);
    town(lrect, { x, y, w: 40, h: 22 }, { floor: 'og2', x: x + 20 }, { ph, city: cityOf(ph), sky, snow: snowLevel() && ROOF_SNOW[ph], trees: treeLook() });
    for (let i = 0; i < 12; i++) { const k = (t * 0.45 + i / 12) % 1; lrect(x + 38 - Math.round(k * 24 + i * 7 % 15), y + Math.round(k * 20), 1 + i % 2, 1 + i % 2, '#ffffff'); }
    for (const l of [x - 11, x + 41]) { lrect(l, y - 7, 10, 36, INK); lrect(l + 1, y - 6, 8, 34, '#eef1f3'); lrect(l + 3, y - 3, 4, 28, '#b9d4e4'); lrect(l + 4, y - 1, 1, 9, '#e6f4fc'); }
    lrect(x - 4, y + 10, 1, 4, '#9aa5ad'); lrect(x + 43, y + 10, 1, 4, '#9aa5ad');
  },
  // a window of the upper floors (windowAt), its right sash swung into the
  // room and the draught that comes in by it; x its left edge, y under its sill
  casement(th, x, t) {
    const y = th.y - 30, L = x + 24, T = y + 3;
    lrect(L, T, 22, 1, INK); lrect(L, T + 24, 22, 1, INK); lrect(L, T, 1, 25, INK); lrect(L + 21, T, 1, 25, INK);
    lrect(x + 45, y - 2, 10, 34, INK); lrect(x + 46, y - 1, 8, 32, '#eef1f3'); lrect(x + 48, y + 2, 4, 26, phase(env.time) === 'day' ? '#9fc4dc' : '#3b4a66'); lrect(x + 47, y + 14, 1, 3, '#9aa5ad');
    for (let i = 0; i < 4; i++) { const k = (t * 0.5 + i / 4) % 1; lrect(Math.round(L + 12 - k * 34), Math.round(T + 8 + i * 5 + k * 9), 7, 1, `rgba(236,242,246,${(0.8 * (1 - k)).toFixed(2)})`); }
  },
  // duct tape torn off a cable in strips and dropped, the sticky side up in
  // places (srv_cable_2a)
  tapeshreds(th, x) {
    const { y } = th;
    for (const [dx, dy, w, s] of [[0, 0, 7, 0], [9, -1, 5, 1], [16, 0, 8, 0], [5, -2, 3, 1], [26, -1, 4, 1]]) { lrect(x + dx - 1, y + dy - 1, w + 2, 3, INK); lrect(x + dx, y + dy, w, 1, s ? '#d8d2b8' : '#b4bac2'); }
    lrect(x + 2, y, 3, 1, '#dde3e8'); lrect(x + 18, y, 3, 1, '#dde3e8');
  },
  // a gutter of duct tape along the floor, the condensate running down it
  // into a bucket (boss_frost)
  gutter(th, x, t) {
    const { y, w } = th, k = Math.floor(t * 8) % 6;
    lrect(x, y - 3, w, 4, INK); lrect(x + 1, y - 2, w - 2, 2, '#b4bac2'); lrect(x + 1, y - 2, w - 2, 1, '#dde3e8');
    for (let i = k; i < w - 3; i += 6) lrect(x + w - 3 - i, y - 1, 2, 1, '#8fc7ee');
  },
  // a black blot where something burnt, its soot a little way up
  scorch(th, x) { const { y } = th; for (let i = 0; i < 9; i++) { const h = 3 + (i * 5) % 6; lrect(x - 4 + i, y - h, 1, h + 2, 'rgba(18,18,22,0.6)'); } lrect(x - 2, y, 5, 2, '#14161b'); },
  // the hole a ceiling tile leaves, `w` wide
  tilehole(th, x) { const { w = 16 } = th; lrect(x, 44, w, 3, '#14161b'); lrect(x + 2, 46, w - 4, 1, '#2c313b'); },
  // a pipe going up with three bands of tape round it, two shreds hanging off
  tapedvalve(th, x) {
    const { y } = th;
    lrect(x - 1, y - 12, 5, 22, INK); lrect(x, y - 12, 3, 21, '#7d848f');
    for (const d of [-4, 0, 4]) { lrect(x - 3, y + d - 1, 9, 3, INK); lrect(x - 2, y + d, 7, 1, '#c9cfd6'); }
    for (const [dx, dy, h] of [[6, 2, 5], [-4, 3, 4]]) lrect(x + dx, y + dy, 1, h, '#8a96a8');
  },
  // a switch gone soft in the heat, hanging out of its rack in drops
  meltedswitch(th, x) {
    const { y } = th;
    lrect(x - 1, y - 6, 18, 6, INK); lrect(x, y - 5, 16, 4, '#3a3f46');
    for (const [dx, h] of [[2, 4], [6, 7], [11, 3], [14, 5]]) { lrect(x + dx - 1, y, 3, h, INK); lrect(x + dx, y, 1, h - 1, '#4a5160'); }
  },
  // what a fire leaves on a rig (`w` wide): its frame charred, ash run down
  // its fans, and the black at its foot
  rigsoot(th, x) {
    const { y, w = 38 } = th;
    lrect(x + 1, y - 25, w - 2, 1, '#3a2a20'); lrect(x + 1, y - 2, w - 2, 1, '#3a2a20');
    for (let i = 0; i < w; i += 2) if ((i * 7) % 5 < 3) lrect(x + i, y - 26, 2, 1, INK);
    for (let i = 0; i < 3; i++) for (let j = 0; j < 4; j++) lrect(x + 5 + i * 10 + j * 2, y - 21 + (j * 3) % 4, 1, 4 + (i + j) % 3, 'rgba(170,170,165,0.55)');
    lrect(x - 4, y, w + 8, 2, 'rgba(18,18,22,0.6)');
  },
  // icicles off an edge at `y`, `w` wide from `x`, and the rime along it
  icicles(th, x) { const { y, w = 24 } = th; lrect(x, y, w, 1, 'rgba(240,248,255,0.95)'); for (let i = 1; i < w; i += 3) lrect(x + i, y + 1, 1, 2 + (i * 7) % 6, 'rgba(225,240,250,0.9)'); },
  // a plank across a door
  beam(th, x) { const { y, w = 40 } = th; for (const [dy, sl] of [[0, 1], [16, -1]]) for (let i = 0; i < w; i++) { const py = y + dy + Math.round((i - w / 2) * 0.12 * sl); lrect(x + i, py, 1, 6, INK); lrect(x + i, py + 1, 1, 4, i % 11 === 3 ? '#8a6238' : '#b5844a'); if (i === 3 || i === w - 4) lrect(x + i, py + 2, 1, 1, '#e1e8ee'); } },
  // what nobody has taken out for a week, `w` wide and `high`
  rubbish(th, x, t, age) {
    const { y, w = 90, high = 30, shrinks } = th, k = shrinks ? Math.max(0, 1 - age / shrinks) : 1;
    for (let i = 0; i < w / 13; i++) { const mid = 1 - Math.abs(i / (w / 13 - 1) * 2 - 1) * 0.55, rows = Math.max(shrinks && k < 0.15 ? 0 : 1, Math.round(high * mid * k / 12)); for (let r = 0; r < rows; r++) { const bx = x + i * 13 + (r * 5 + i * 3) % 6, by = y - r * 11, c = ['#2c3340', '#3a414c', '#2c3340', '#34506a'][(i + r) % 4]; lrect(bx + 1, by - 13, 15, 13, INK); lrect(bx, by - 10, 17, 9, INK); lrect(bx + 2, by - 12, 13, 11, c); lrect(bx + 4, by - 11, 2, 5, 'rgba(255,255,255,0.22)'); lrect(bx + 7, by - 16, 3, 4, INK); } if ((i + 1) % 3 === 0 && rows) { lrect(x + i * 13 + 4, y - rows * 11 - 5, 7, 3, '#f2c230'); lrect(x + i * 13 + 8, y - rows * 11 - 8, 2, 4, '#c9cfd6'); } }
  },
  // the small fan on a desk
  tablefan(th, x, t) { const { y, off } = th; lrect(x + 2, y - 2, 9, 2, INK); lrect(x + 6, y - 7, 1, 5, INK); lrect(x, y - 19, 13, 13, INK); lrect(x + 1, y - 18, 11, 11, '#dbe6ee'); const a = off ? 0.5 : t * 22; for (let k = 0; k < 3; k++) for (let r = 1; r < 5; r++) lrect(x + 6 + Math.round(Math.cos(a + k * 2.09) * r), y - 13 + Math.round(Math.sin(a + k * 2.09) * r), 1, 1, '#5aa9ff'); lrect(x + 6, y - 13, 1, 1, INK); },
  // the belt runs when it is switched on, and the handlebar has a display
  treadmill(th, x, t) { const { y, runs } = th, s = runs ? Math.floor(t * 34) % 6 : 0; lrect(x - 22, y - 2, 44, 6, INK); lrect(x - 21, y - 1, 42, 2, '#3a414c'); for (let i = 0; i < 7; i++) lrect(x - 21 + (i * 6 + 6 - s) % 42, y - 1, 2, 2, '#6a7482'); lrect(x - 21, y + 2, 42, 1, '#c9cfd6'); lrect(x + 17, y - 30, 3, 28, INK); lrect(x + 18, y - 29, 1, 27, '#9aa3ad'); lrect(x + 11, y - 34, 13, 7, INK); lrect(x + 12, y - 33, 11, 5, runs ? '#123a24' : '#2c3340'); if (runs) { lrect(x + 14, y - 32, 1, 3, '#5dff8a'); lrect(x + 17, y - 32, 3, 3, '#5dff8a'); lrect(x + 18, y - 31, 1, 1, '#123a24'); } lrect(x + 8, y - 24, 10, 2, INK); },
  // cables nobody has rolled up: something to land in
  cablepile(th, x) { const { y, w = 34 } = th, cols = ['#f2c230', '#3f7fd0', '#8a8f98', '#d94141', '#5c6474', '#5fb85a']; for (let i = 0; i < w; i++) for (let k = 0; k < 3; k++) { const h = Math.round(Math.sin(i / w * Math.PI) * (7 - k * 2)); lrect(x + i, y - h - 1, 1, 2, (i + k) % 9 ? cols[(Math.floor(i / 7) + k * 2) % 6] : INK); } },
  // what somebody holds up for the boss to see, drawn large: traffic lights
  // and not one of them green, the running code, the green dot, the bar that loads
  demo(th, x, t, age) {
    const { y, show } = th; lrect(x - 2, y - 36, 60, 38, INK); lrect(x, y - 34, 56, 34, '#10161c'); lrect(x + 24, y + 2, 8, 3, INK);
    if (show === 'lamps') for (const [i, c] of ['#e0453a', '#f2c230', '#e0453a'].entries()) { const on = i === 1 || Math.sin(t * 7 + i) > -0.3; lrect(x + 5 + i * 17, y - 27, 12, 12, on ? c : '#4a2226'); lrect(x + 7 + i * 17, y - 25, 3, 2, on ? '#ffffff' : '#4a2226'); lrect(x + 4 + i * 17, y - 11, 14, 2, '#5a6472'); lrect(x + 4 + i * 17, y - 7, 9, 2, '#5a6472'); }
    if (show === 'matrix') for (let i = 0; i < 18; i++) { const h = (t * (9 + i % 5 * 3) + i * 17) % 46 - 8; for (let k = 0; k < 6; k++) { const py = y - 34 + Math.floor(h) - k * 3; if (py >= y - 34 && py < y - 1) lrect(x + 1 + i * 3, py, 2, 2, k ? `rgba(63,185,104,${(1 - k / 6).toFixed(2)})` : '#d6ffe0'); } }
    if (show === 'dot') { for (let r = -11; r <= 11; r++) { const w = Math.round(Math.sqrt(1 - (r / 11.5) ** 2) * 11); lrect(x + 28 - w, y - 20 + r, 2 * w, 1, '#3fb968'); } lrect(x + 21, y - 27, 5, 3, '#b8f5c8'); lrect(x + 10, y - 5, 36, 2, '#8a929c'); }
    if (show === 'bar') { const k = age % 4 / 4; lrect(x + 5, y - 18, 46, 8, '#c9cfd6'); lrect(x + 6, y - 17, 44, 6, '#10161c'); lrect(x + 6, y - 17, Math.round(44 * Math.min(0.94, k * 1.1)), 6, Math.sin(t * 9) > 0 ? '#ff5fb0' : '#5aa9ff'); for (let i = 0; i < 3; i++) if (age * 3 % 4 > i) lrect(x + 38 + i * 4, y - 24, 2, 2, '#f4f4ef'); lrect(x + 5, y - 25, 30, 3, '#8a929c'); }
  },
  // a red dot: on a forehead, or let loose on a wall
  reddot(th, x, t) { const { y, w = 0, h = 0 } = th, px = Math.round(x + Math.sin(t * 5.3) * w / 2 + Math.sin(t * 2.1) * w / 3), py = Math.round(y + Math.cos(t * 4.1) * h / 2); lrect(px - 1, py, 4, 2, 'rgba(255,60,60,0.45)'); lrect(px, py - 1, 2, 4, 'rgba(255,60,60,0.45)'); lrect(px, py, 2, 2, '#ff4a4a'); },
  // a racing car with two buttons, in every colour at once
  racemouse(th, x, t) { const { y, off } = th, c = off ? '#4a5160' : ['#ff3b5c', '#f2c230', '#5dff8a', '#5aa9ff', '#c04aff'][Math.floor(t * 7) % 5]; if (!off) { lrect(x - 4, y - 12, 24, 13, 'rgba(255,255,255,0.12)'); lrect(x - 2, y - 1, 20, 1, c); } lrect(x, y - 6, 16, 5, INK); lrect(x + 4, y - 9, 8, 4, INK); lrect(x + 1, y - 5, 14, 3, c); lrect(x + 5, y - 8, 6, 2, off ? '#2c3340' : '#cfe9f7'); lrect(x + 2, y - 3, 4, 3, INK); lrect(x + 10, y - 3, 4, 3, INK); if (off) { lrect(x + 16, y - 3, 3, 1, '#3a414c'); lrect(x + 21, y - 2, 4, 1, '#3a414c'); } },
  // Rüdiger, if the frame works
  photoframe(th, x, t) { const { y, off } = th; lrect(x, y - 17, 21, 17, INK); lrect(x + 1, y - 16, 19, 15, '#b98a1c'); lrect(x + 3, y - 14, 15, 11, off ? '#10161c' : '#8fc7ee'); if (off) { if (Math.sin(t * 5) > 0.4) lrect(x + 15, y - 5, 2, 1, '#e0453a'); return; } lrect(x + 5, y - 9, 11, 6, '#f4f4ef'); lrect(x + 6, y - 12, 2, 3, '#f4f4ef'); lrect(x + 11, y - 12, 2, 3, '#f4f4ef'); lrect(x + 6, y - 11, 7, 5, '#f4f4ef'); lrect(x + 7, y - 9, 1, 1, INK); lrect(x + 11, y - 9, 1, 1, INK); lrect(x + 9, y - 8, 1, 1, '#c0577a'); lrect(x + 15, y - 7 - Math.round(Math.sin(t * 2) + 1), 1, 4, '#f4f4ef'); },
  // a cupboard of the kitchen with its doors open, seen edge-on: on the wall
  // two shelves of `mugs`, or `low`, the one under the sink
  opencupboard(th, x) {
    const { y, w, h, doors = 1, mugs, low } = th, one = Math.floor(w / doors);
    lrect(x, y - h, w, h, INK); lrect(x + 1, y - h + 1, w - 2, h - 2, '#3a464e'); lrect(x + 1, y - h + 1, w - 2, 1, '#2a333a');
    if (mugs) for (const [r, dy] of [[0, h - 9], [1, 1]]) {
      lrect(x + 1, y - dy - 1, w - 2, 1, '#8fa6ae');
      for (let i = 0; i < Math.floor((w - 8) / 7); i++) { const X = x + 6 + i * 7, c = ['#f4f4ef', '#d9534f', '#f4f4ef', '#4a8fd1', '#f2c230', '#f4f4ef', '#5fb38a'][(i * 3 + r * 2) % 7]; lrect(X, y - dy - 6, 4, 5, c); lrect(X, y - dy - 6, 4, 1, '#1c2028'); lrect(X + 4, y - dy - 4, 1, 2, c); }
    }
    for (let i = 0; i < doors; i++) { const X = x + i * one; lrect(X - 1, y - h - 1, 4, h + 3, INK); lrect(X, y - h, 2, h + 1, low ? '#7896a0' : '#89a8b1'); }
  },
  // a filing cupboard, higher than some can reach; `open` has its third drawer so far out
  cupboard(th, x) { const { y, open } = th; lrect(x - 13, y - 58, 34, 58, INK); lrect(x - 12, y - 57, 32, 55, '#8a96a8'); lrect(x - 12, y - 57, 2, 55, '#b8c2ca'); for (let i = 0; i < 4; i++) { lrect(x - 12, y - 44 + i * 14, 32, 1, INK); lrect(x + 1, y - 51 + i * 14, 6, 2, INK); }
    if (!open) return;
    lrect(x - 12, y - 30, 32, open + 1, '#14161b'); for (let i = 0; i < 10; i++) lrect(x - 11 + i * 3, y - 31 + i * 5 % 3, 2, open + 1, ['#e9dcc0', '#f4f4ef', '#c0392b', '#c9a46a'][i * 3 % 4]);
    lrect(x - 14, y - 29 + open, 36, 14, INK); lrect(x - 13, y - 28 + open, 34, 12, '#9aa6b8'); lrect(x - 13, y - 28 + open, 34, 1, '#c9d2da'); lrect(x + 1, y - 23 + open, 6, 2, INK);
  },
  // five thousand pages, growing
  paperstack(th, x, t, age) { const { y, w = 60, high = 40, black } = th; for (let i = 0; i < w / 15; i++) { const h = Math.round(Math.min(1, age / 2.6) * high * (1 - Math.abs(i - 1.4) * 0.22)); for (let r = 0; r < h; r++) lrect(x + i * 15 + (Math.floor(r / 5) * 3 + i) % 3, y - r, 13, 1, r % 5 ? (black ? '#23262d' : '#f4f4ef') : (black ? '#7d8693' : '#b8c2ca')); lrect(x + i * 15, y, 14, 1, INK); } },
  // pages all over the floor, `w` wide and `h` deep up to y, black ones and a few white
  paperfloor(th, x) { const { y, w, h = 24 } = th; for (let r = 0; r < h - 4; r += 4) for (let i = 0; i < w / 9; i++) { const px = x + (i * 9 + r * 5 + i * i * 3) % (w - 9), py = y - h + r + i * 5 % 4, white = (i * 3 + r) % 11 === 0; lrect(px, py, 9, 4, white ? '#8a8f99' : '#5c6474'); lrect(px + 1, py, 7, 3, white ? '#f4f4ef' : '#23262d'); if (!white) lrect(px + 2, py + 1, 4, 1, '#4c5361'); } },
  // a telephone that does not stop; `side`, its strokes on one side only
  ringing(th, x, t) { const { y, gap = 4, side } = th, on = t * 1.4 % 1 < 0.6; if (on) for (let i = 1; i < 4; i++) for (const s of side ? [side] : [-1, 1]) lrect(x + s * (i * gap + (Math.sin(t * 40) > 0 ? 1 : 0)), y - i * 2, 1, 3 + i, '#f2c230'); },
  // the same on a desk (deskPhone, art/furniture.js; x and y are the set's own):
  // its lamp red and the handset hopping, unless somebody has it at the ear (`lifted`)
  deskring(th, x, t) {
    const { y, lifted } = th;
    if (t * 1.4 % 1 >= 0.6) return;
    const hop = Math.sin(t * 40) > 0 ? 1 : 0;
    lrect(x + 3, y, 3, 1, '#ff4a3d');
    if (hop && !lifted) { lrect(x, y - 4, 7, 2, INK); lrect(x + 1, y - 3, 5, 1, HANDSET); }
    for (const i of [1, 2]) for (const s of [x - 1 - i * 2 - hop, x + 7 + i * 2 - 1 + hop]) lrect(s, y - 2 - i, 1, 2 + i * 2, '#f2c230');
  },
  // and the one that only blinks
  blinklamp(th, x, t) { const { y } = th, on = t * 1.6 % 1 < 0.5; lrect(x, y - 4, 12, 4, INK); lrect(x + 1, y - 3, 10, 2, '#4a5160'); lrect(x + 8, y - 3, 2, 2, on ? '#ff4a4a' : '#5a2226'); if (on) lrect(x + 6, y - 6, 6, 6, 'rgba(255,74,74,0.28)'); },
  // everything that stood near the door, now in front of it
  barricade(th, x) { const { y } = th; for (const [dx, dy, w, h, c] of [[0, 0, 26, 22, '#8a96a8'], [3, 22, 22, 17, '#c08a52'], [24, 0, 14, 14, '#4d6a8a'], [22, 14, 15, 12, '#b57f48']]) { lrect(x + dx, y - dy - h, w, h, INK); lrect(x + dx + 1, y - dy - h + 1, w - 2, h - 2, c); lrect(x + dx + 2, y - dy - Math.round(h / 2), w - 4, 1, 'rgba(0,0,0,0.3)'); } for (let i = 0; i < 24; i++) lrect(x + 2 + i, y - 40 - Math.round(i / 3), 2, 2, i % 6 ? '#8a6238' : INK); },
  // the hollow behind the cistern: bare brick, a lamp, and room for one
  hideout(th, x, t) { const { y, w = 56 } = th; lrect(x, y - 58, w, 58, INK); lrect(x + 2, y - 56, w - 4, 54, '#4a3d3a'); for (let r = 0; r < 9; r++) for (let i = 0; i < w / 10 - 1; i++) lrect(x + 3 + i * 10 + r % 2 * 4, y - 55 + r * 6, 8, 4, (i + r) % 4 ? '#5c4a44' : '#66524a'); lrect(x + 2, y - 4, w - 4, 2, '#2c2522'); lrect(x + w / 2, y - 56, 1, 8, INK); const g = Math.sin(t * 3) > -0.96; lrect(x + w / 2 - 2, y - 48, 5, 5, g ? '#ffe9a8' : '#8a7a58'); if (g) { lrect(x + w / 2 - 12, y - 46, 25, 42, 'rgba(255,220,140,0.10)'); lrect(x + w / 2 - 7, y - 46, 15, 42, 'rgba(255,220,140,0.10)'); } for (let i = 0; i < 4; i++) { lrect(x + 5, y - 7 - i * 3, 11, 3, INK); lrect(x + 6, y - 6 - i * 3, 9, 1, ['#e0453a', '#5aa9ff', '#f2c230', '#5fb85a'][i]); } },
  // a cat on a branch, and what she has to say about it
  poster(th, x, t, age) { const { y } = th, drop = age < 0.3 ? 2 : 0; lrect(x, y + drop, 30, 38, INK); lrect(x + 1, y + 1 + drop, 28, 36, '#8fc7ee'); lrect(x + 1, y + 8 + drop, 28, 3, '#6b3f24'); lrect(x + 11, y + 6 + drop, 2, 6, '#b5633a'); lrect(x + 17, y + 6 + drop, 2, 6, '#b5633a'); const s = Math.round(Math.sin(t * 1.6)); lrect(x + 10, y + 12 + drop, 10, 7, '#d98a4a'); lrect(x + 10, y + 10 + drop, 2, 2, '#d98a4a'); lrect(x + 18, y + 10 + drop, 2, 2, '#d98a4a'); lrect(x + 12, y + 14 + drop, 2, 2, INK); lrect(x + 16, y + 14 + drop, 2, 2, INK); lrect(x + 14, y + 17 + drop, 2, 1, '#c0577a'); lrect(x + 11 + s, y + 19 + drop, 8, 8, '#d98a4a'); lrect(x + 12 + s, y + 27 + drop, 2, 3, '#b5633a'); lrect(x + 16 + s, y + 27 + drop, 2, 3, '#b5633a'); lrect(x + 1, y + 31 + drop, 28, 6, '#f4f4ef'); lrect(x + 4, y + 33 + drop, 8, 2, INK); lrect(x + 14, y + 33 + drop, 3, 2, INK); lrect(x + 19, y + 33 + drop, 7, 2, INK); },
  // the little box on the wall with the numbers everybody argues about;
  // `warm`, `cools`, `taped` and `untaped` are the second each begins
  thermostat(th, x, t, age) { const { y, warm, cools, taped, untaped } = th, past = s => s !== undefined && age >= s, up = past(warm) && !past(cools); lrect(x, y - 14, 18, 14, INK); lrect(x + 1, y - 13, 16, 12, '#e9e4d6'); lrect(x + 3, y - 11, 12, 6, '#1d2a22'); const c = up ? '#ffb04a' : '#8fe0ee', n = up ? 4 : 1; for (let i = 0; i < 5; i++) lrect(x + 4 + i * 2, y - 7 - (i <= n ? i % 3 + 1 : 0), 1, i <= n ? i % 3 + 2 : 1, c); lrect(x + 4, y - 4, 3, 2, '#5aa9ff'); lrect(x + 11, y - 4, 3, 2, '#e0453a');
    if (past(taped) && !past(untaped)) for (const [dx, dy, w] of [[-4, -10, 26], [-3, -5, 24]]) { lrect(x + dx, y + dy, w, 4, '#6d7480'); lrect(x + dx + 1, y + dy, w - 2, 3, '#b4bac2'); for (let i = 3; i < w - 2; i += 4) lrect(x + dx + i, y + dy, 1, 3, '#9aa1ab'); }
    if (past(untaped)) { lrect(x - 2, y - 9, 3, 2, '#b4bac2'); lrect(x + 17, y - 4, 3, 2, '#b4bac2'); } },
  // music in the air, over the speakers
  tune(th, x, t) {
    const { y, w = 60 } = th;
    for (let i = 0; i < 6; i++) { const k = (t * 0.28 + i / 6) % 1, px = Math.round(x + (i % 2 ? w : 0) + (i * 7 % 9) + Math.sin(t * 2 + i) * 3), py = Math.round(y - k * 26), a = (0.9 * (1 - k)).toFixed(2), c = `rgba(${['246,226,122', '244,154,200', '143,224,238'][i % 3]},${a})`; lrect(px + 2, py - 5, 1, 6, c); lrect(px, py, 3, 2, c); if (i % 2) lrect(px + 3, py - 5, 2, 2, c); }
  },
  // beer that is nearly all froth: it heaps up on the counter and runs down it
  foam(th, x, t, since) {
    const age = since + (th.aged ?? 0), { y, w = 20, falls = 17, col: [c, hi, edge] = ['#f4f4ef', '#ffffff', '#f6dc8a'] } = th, g = Math.min(1, age / 2.6);
    for (let i = 0; i < w; i += 3) { const h = Math.round((3 + (i * 7 % 5)) * g); lrect(x + i, y - h, 4, h, c); lrect(x + i + 1, y - h - (Math.floor(t * 4 + i) % 3 ? 0 : 1), 2, 1, hi); }
    for (const [d, s, far] of [[2, 1, 0.7], [6, 0.8, 1], [11, 0.6, 0.5], [14, 0.5, 0.85]]) { const h = Math.round(falls * far * Math.max(0, Math.min(1, (age - 1) * s))); lrect(x + d, y, 2, h, c); lrect(x + d, y + h - 1, 2, 1, edge); }
  },
  // what flies at a buffet once words are not enough, over `w` and back
  food(th, x, t) { const { y, w = 40 } = th; for (let i = 0; i < 7; i++) { const k = (t * 0.9 + i / 7) % 1, f = i % 2 ? k : 1 - k, px = Math.round(x + f * w), py = Math.round(y - Math.sin(k * Math.PI) * (14 + i % 3 * 5)); lrect(px, py, 3, 3, INK); lrect(px + 1, py + 1, i % 3 ? 2 : 1, 1, ['#8fbf6a', '#b8504a', '#f4f4ef'][i % 3]); } },
  // a carpet somebody will have to pay for
  rug(th, x) { const { y, w = 60 } = th; lrect(x + 2, y - 5, w - 4, 1, '#cfc9b8'); lrect(x, y - 4, w, 9, '#cfc9b8'); lrect(x + 1, y - 3, w - 2, 7, '#f1eee4'); for (let i = 0; i < w; i += 3) { lrect(x + i, y + 5, 1, 1, '#cfc9b8'); } },
  // the red dot of a laser pointer somebody else has
  dot(th, x, t) { const { y, w = 60, h = 24 } = th, px = Math.round(x + w * (0.5 + 0.5 * Math.sin(t * 2.3) * Math.cos(t * 0.7))), py = Math.round(y + h * (0.5 + 0.5 * Math.sin(t * 3.1))); lrect(px, py, 2, 2, '#ff3a3a'); lrect(px - 1, py, 4, 1, 'rgba(255,58,58,0.4)'); },
  // a hand scanner's light, `to` pixels on from its nose and `down`: a fan,
  // and the red stripe on whatever it reads
  scanray(th, x, t) { const { y, to = 11, down = 2 } = th; if (Math.floor(t * 12) % 5 === 4) return; for (let i = 0; i < to; i++) { const h = 1 + Math.round(i / to * 6); lrect(x + i, y - 1 + Math.round(i / to * down) - (h >> 1), 1, h, 'rgba(255,70,60,0.35)'); } lrect(x + to, y - 5 + down, 1, 8, '#ff2f2a'); },
  // flames on top of something, `w` wide and `h` high
  fire(th, x, t) {
    const { y, w = 24, h = 16 } = th;
    for (let i = 0; i < w; i += 2) {
      const k = Math.abs(Math.sin(t * 7 + i * 1.7) + Math.sin(t * 11.3 + i * 0.9)) / 2, u = 1 - Math.abs(i - w / 2) / w, p = Math.round(h * (0.35 + 0.65 * k) * u);
      lrect(x + i, y - p, 2, p, '#e0452a'); lrect(x + i, y - Math.round(p * 0.7), 2, Math.round(p * 0.7), '#f2802b'); lrect(x + i, y - Math.round(p * 0.35), 2, Math.round(p * 0.35), '#ffd75a');
    }
    if (fx() < 0.35) drop(th, x + fx() * w, y - h, { kind: 'smoke', vx: (fx() - 0.5) * 8, vy: -16, life: 1.6 });
    if (fx() < 0.1) drop(th, x + fx() * w, y - h / 2, { kind: 'spark', vx: (fx() - 0.5) * 30, vy: -30, life: 0.6 });
  },
  // light over a part of a room: `col` as three numbers, `a` at its strongest
  // (a whole room's to its walls; less than that in steps, or it is a pane of
  // coloured glass hanging in the air)
  glow(th, x, t) { const { y, w, h, col, a = 0.2, steady } = th; softly(x, y, w, h, col, a * (steady ? 1 : 0.55 + 0.45 * Math.sin(t * GLOW_BEAT))); },
  // a jet out of a pipe, from (x, y) to `to`, falling `fall` on the way
  jet(th, x, t) {
    const { y, to, fall = 10, col = '#8fc7ee', light = '#d6ecfa' } = th, n = Math.abs(to - x), s = Math.sign(to - x);
    for (let i = 0; i < n; i += 2) { const yy = Math.round(y + (i / n) ** 2 * fall + Math.sin(t * 20 + i / 3) * 0.6); lrect(x + i * s, yy, 2, 3, (i + Math.floor(t * 30) * 2) % 10 < 4 ? light : col); }
    splash(to, y + fall, t, -s, col, light);
  },
  // a stream straight down from y to `to`, thick enough to splatter there,
  // the farther the more `wild`; `gleam` lights its left edge on dark ground
  pour(th, x, t) {
    const { y, to, w = 2, col = '#4a2f1c', light = '#8a5f3c', gleam = null, wild = 1 } = th;
    for (let yy = y; yy < to; yy++) lrect(x, yy, w, 1, (yy + 60 - Math.floor(t * 26) % 60) % 5 < 2 ? light : col);
    if (gleam) lrect(x, y, 1, to - y, gleam);
    for (let i = 0; i < 7; i++) { const k = (t * 2.2 + i / 7) % 1; lrect(Math.round(x + (i % 2 ? 1 : -1) * k * (4 + i * 3 % 6) * wild), Math.round(to - Math.sin(k * 3.1) * (3 + i % 4) * wild), 1 + i % 2 + (wild > 1), wild > 1 ? 2 : 1, col); }
  },
  // hot steam out of a seam, up and to `dir`
  steam(th, x, t) {
    const { y, dir = 1, much = 0.5, col = '236,241,246' } = th, n = Math.max(3, Math.round(much * 14));
    for (let i = 0; i < n; i++) { const k = (t * 0.9 + i / n + (i * 7 % 5) / 11) % 1, r = Math.round(2 + k * 6); lrect(Math.round(x + dir * k * (12 + i * 5 % 17) - r / 2), Math.round(y - k * (16 + i * 11 % 15) - r / 2), r, r, `rgba(${col},${(0.5 * (1 - k)).toFixed(2)})`); }
  },
  // a pool that spreads on the floor
  puddle(th, x, t, age) {
    // `thick`: milk or a smoothie, not water
    const { y, w = 60, col = '110,170,215', thick } = th, u = Math.max(4, Math.round(w * spread(th, age)));
    for (const [k, dy, hh, a] of [[1, 0, 3, 0.42], [0.86, -2, 2, 0.36], [0.8, 3, 2, 0.36], [0.5, 5, 1, 0.3]]) lrect(Math.round(x - u * k / 2), y + dy, Math.round(u * k), hh, `rgba(${col},${thick ? 0.88 : a})`);
    lrect(Math.round(x - u / 4 + Math.sin(t) * 3), y, Math.round(u / 5), 1, 'rgba(255,255,255,0.45)');
  },
  // coffee out of the spout from `top` into the cup at y
  spout(th, x, t) { const { y, top, col = '#6b4a2f', light = '#a57a4a' } = th; lrect(x, top, 2, y - top, col); lrect(x, top + Math.floor(t * 14) % Math.max(1, y - top), 1, 1, light); },
  // a drop from the ceiling every `every` seconds, and its ring below
  drip(th, x, t, age) {
    const { y, top = 48, every = 1.1, col = '#8fc7ee', fall = 0.55 } = th, k = age % every;
    if (k < fall) lrect(x, Math.round(top + (y - top) * (k / fall) ** 2), 1, 3, col);
    else if (k < fall + 0.3) { const r = Math.round((k - fall) * 22); lrect(x - r, y, 2, 1, col); lrect(x + r, y, 2, 1, col); lrect(x - 1, y - 2, 1, 1, col); }
    lrect(x - 1, top - 1, 3, 2, col);
  },
  // the sprinklers: `w` of the room under water from the ceiling
  sprinkler(th, x, t) { const { y, w } = th; for (let i = 0; i < w / 4; i++) { const k = (t * 1.9 + (i * 37 % 29) / 29) % 1; lrect(x + i * 4 + (i * 7 % 3), Math.round(50 + (y - 50) * k), 1, 5, i % 3 ? 'rgba(150,200,235,0.7)' : 'rgba(225,240,250,0.8)'); } for (let i = 20; i < w; i += 60) { lrect(x + i, 46, 5, 3, INK); lrect(x + i + 1, 48, 3, 2, '#c9cfd6'); } },
  // sheets out of a printer, flying, and the pile they make
  sheets(th, x, t, age) {
    const { y, dir = 1, black = false, floorY = 130 } = th, page = black ? '#23262d' : '#f4f4ef', edge = black ? '#5c6474' : '#8a8f99';
    if (!th.stopped) for (let i = 0; i < 4; i++) { const k = (t * 0.9 + i / 4) % 1, px = x + dir * k * (26 + i * 5), py = y - Math.sin(k * 2.6) * 18 + k * k * (floorY - y + 10); lrect(Math.round(px), Math.round(py), 7, 5, edge); lrect(Math.round(px) + 1, Math.round(py) + 1, 5, 3, page); }
    const n = Math.min(14, 3 + Math.floor(age * 0.8));
    for (let i = 0; i < n; i++) { const px = x + dir * (14 + (i * 13 % 26)) - (i % 2) * 5, py = floorY + (i * 5 % 9) - Math.floor(i / 5); lrect(px, py, 8, 3, edge); lrect(px + 1, py, 6, 2, page); }
  },
  // the blind of an IT window (x where its glass begins, y its foot), let down
  blinddown(th, x, t, age) { const n = Math.min(8, 1 + Math.floor(age * 9)); for (let i = 0; i < n; i++) { const Y = th.y - 16 + i * 2; lrect(x, Y, 40, 1, '#dfe4e7'); lrect(x, Y + 1, 40, 1, '#aab4bb'); } lrect(x, th.y - 16 + n * 2, 40, 1, '#8b969e'); lrect(x + 36, th.y - 10, 1, 14, '#c9cfd6'); },
  // a floor under a white layer, `w` wide and `h` deep up to y, thinner at its
  // edges; `swept`: [from the first second on, for so many seconds, from this far
  // in, so wide] somebody clears it from the left
  dusted(th, x, t, age) {
    const { y, w, h = 30, swept: [at, secs, from, wide] = [1e9, 1, 0, 0] } = th, k = Math.round(wide * Math.max(0, Math.min(1, (age - at) / secs)));
    const lay = (a, b, W, H, col) => { const cut = Math.max(a, Math.min(a + W, from)), end = Math.max(cut, Math.min(a + W, from + k)); if (cut > a) lrect(x + a, y - h + b, cut - a, H, col); if (a + W > end) lrect(x + end, y - h + b, a + W - end, H, col); };
    for (let i = 0; i < 4; i++) lay(i * 4, i * 2, w - i * 8, h - i * 2, 'rgba(246,247,245,0.16)');
    for (let i = 0; i < w * h / 34; i++) { const dx = i * 37 % (w - 7), dy = (i * 13 + i * i * 5) % (h - 2); if (k < 1 || dx + 7 < from || dx > from + k) lrect(x + dx, y - h + dy, 4 + i % 4, 1 + i % 2, i % 3 ? '#fbfbf7' : '#dde2e5'); }
  },
  // glass that bursts out of (x, y) and lies there
  // `spread` how far they fly, `rows` how deep they land, `inks` of what
  shards(th, x, t, since) { const age = since + (th.aged ?? 0); const [a, b] = th.inks ?? ['#cfe6f5', '#9fc6e0']; for (let i = 0; i < 16; i++) { const vx = (i * 29 % 17 - 8) * (th.spread ?? 5), vy = -20 - (i * 13 % 11) * 5, land = (th.floorY ?? 130) + i % (th.rows ?? 5), py = Math.min(land, th.y - (i * 7 % 20) + vy * age + 130 * age * age), fell = py >= land, k = fell ? Math.min(age, 0.9) : age; lrect(Math.round(x + vx * k), Math.round(py), i % 3 ? 2 : 3, i % 2 ? 2 : 1, i % 2 ? a : b); } },
  // the window on to the next room, and its blind: pulled down once the thing
  // is there, slat by slat (rep_elster_story_2b)
  // the same one after he has pulled at it: neither up nor down but askew (excuse_blind)
  blindaskew(th, x) { for (let c = 0; c < 10; c++) { const dy = Math.round(c * 1.5); for (let i = 0; i < 6; i++) { lrect(x + c * 4, th.y - 16 + i * 2 + dy, 4, 1, '#dfe4e7'); lrect(x + c * 4, th.y - 15 + i * 2 + dy, 4, 1, '#aab4bb'); } lrect(x + c * 4, th.y - 4 + dy, 4, 1, '#8b969e'); } lrect(x + 36, th.y + 11, 1, 10, '#c9cfd6'); },
  blinds(th, x, t, age) {
    const { y, w = 46, h = 28 } = th, down = Math.round(Math.min(1, age / 1.1) * (h - 4) / 3);
    lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, '#d6dbe0'); lrect(x + 2, y + 2, w - 4, h - 4, '#8fb4cc'); lrect(x + Math.round(w / 2), y + 2, 1, h - 4, '#d6dbe0');
    for (let i = 0; i < down; i++) { lrect(x + 2, y + 2 + i * 3, w - 4, 2, '#f4f1e4'); lrect(x + 2, y + 4 + i * 3, w - 4, 1, '#b9b09a'); }
    lrect(x + 2, y + 2 + down * 3, w - 4, 1, '#8a7f68'); lrect(x + w - 5, y + 2, 1, down * 3 + 4, '#5c6474'); lrect(x - 1, y + h, w + 2, 1, INK);
  },
  // spat from (x, y) down to the left or right (`to`) onto a shoe, where it
  // stays and glistens (rep_ceo_nemesis_2b); or thrown out of a mug, in `col`
  spit(th, x, t, age) {
    const { col = '#cfe9f5' } = th, k = Math.min(1, age / 0.35), px = Math.round(x + (th.to - x) * k), py = Math.round(th.y + (th.floorY - th.y) * k * k);
    if (k < 1) { lrect(px, py, 3, 2, col); lrect(px - 2, py - 1, 1, 1, th.col ? col : '#ffffff'); return; }
    if (th.col) { lrect(th.to, th.floorY, 3, 3, col); return; }
    lrect(th.to - 2, th.floorY - 1, 6, 2, col); lrect(th.to - 1, th.floorY - 2, 3, 1, '#ffffff'); if (Math.floor(t * 3) % 2) lrect(th.to + 2, th.floorY - 1, 1, 1, '#ffffff');
  },
  // something that sparks, now and then (`inks` on a light wall)
  zap(th, x, t) {
    const [hi, lo] = th.inks ?? ['#dff3ff', '#7fd6ff'];
    const on = Math.sin(t * 5 + x) + Math.sin(t * 8.3) > 0.9;
    if (!on) return;
    for (let i = 0, px = x, py = th.y; i < 4; i++) { const nx = px + Math.round((fx() - 0.5) * 8), ny = py + 3; lrect(Math.min(px, nx), py, Math.abs(nx - px) + 1, 1, hi); lrect(nx, py, 1, 3, lo); px = nx; py = ny; }
    if (fx() < 0.5) drop(th, x, th.y, { kind: 'spark', vx: (fx() - 0.5) * 70, vy: -20 - fx() * 40, life: 0.3 + fx() * 0.4 });
  },
  // the open carton of Christmas things in July, and the chain of lights that
  // hangs crooked over the window; both stay (art/leftovers.js)
  xmasbox(th, x, t) {
    const { y } = th;
    lrect(x + 3, y - 21, 8, 9, INK); lrect(x + 4, y - 20, 6, 8, '#2f6b3a'); lrect(x + 5, y - 20, 4, 2, '#3f8a4a'); lrect(x + 6, y - 23, 2, 3, '#f2c230');
    lrect(x + 12, y - 19, 7, 7, INK); lrect(x + 13, y - 18, 5, 5, '#d94141'); lrect(x + 14, y - 17, 1, 1, '#ffb3a8'); lrect(x + 15, y - 21, 1, 2, '#f2c230');
    lrect(x - 4, y - 14, 5, 3, INK); lrect(x - 3, y - 13, 4, 1, '#d2a56d'); lrect(x + 23, y - 14, 5, 3, INK); lrect(x + 23, y - 13, 4, 1, '#d2a56d');
    lrect(x, y - 13, 24, 13, INK); lrect(x + 1, y - 12, 22, 11, '#c08a52'); lrect(x + 1, y - 12, 22, 1, '#8a5f36'); lrect(x + 11, y - 11, 2, 10, '#d8b483');
    for (let i = 0; i < 14; i++) lrect(x + 7 + i, y - 13 + Math.round(i * 0.6 + Math.sin(i / 3)), 1, 1, '#2f6b3a');
    for (const [dx, dy, c] of [[8, -11, 0], [12, -8, 1], [16, -5, 2], [20, -4, 0]]) lrect(x + dx, y + dy, 2, 2, Math.floor(t * 2 + dx) % 3 ? ['#ff5a4a', '#f2c230', '#5aa9ff'][c] : '#5c6474');
  },
  xmaslights(th, x, t) {
    const { y } = th;
    for (let i = 0; i <= 62; i++) { const yy = y + Math.round(i * 0.2 + Math.sin(i / 62 * Math.PI) * 3 + Math.sin(i / 7) * 0.8); lrect(x + i, yy, 1, 1, '#2f6b3a'); if (i % 7 === 3) lrect(x + i, yy + 1, 2, 2, Math.floor(t * 1.6 + i) % 4 ? ['#ff5a4a', '#f2c230', '#5dff8a', '#5aa9ff'][(i / 7 | 0) % 4] : '#5c6474'); }
    for (const [dx, dy] of [[-1, -1], [61, 12]]) lrect(x + dx, y + dy, 3, 2, '#23262d');
  },
  // the removal box of somebody who left in 2019, a yellowed note on it
  removal(th, x) {
    const { y } = th; lrect(x, y - 13, 14, 13, INK); lrect(x + 1, y - 12, 12, 11, '#b98a55'); lrect(x + 1, y - 12, 12, 2, '#d2a56d'); lrect(x + 6, y - 12, 2, 11, '#9c7040');
    lrect(x + 2, y - 8, 8, 5, '#efe2a8'); lrect(x + 3, y - 7, 6, 1, '#c0392b'); lrect(x + 3, y - 5, 4, 1, '#5c6474');
  },
  // cartons, `n` of them in stacks of `high`
  boxes(th, x) { const { y, n = 9, high = 3 } = th; for (let i = 0; i < n; i++) { const c = Math.floor(i / high), r = i % high, bx = x + c * 23 + (i * 5 % 3), by = y - r * 17; lrect(bx, by - 17, 22, 17, INK); lrect(bx + 1, by - 16, 20, 15, i % 2 ? '#c08a52' : '#b57f48'); lrect(bx + 1, by - 11, 20, 1, '#9a6a3a'); lrect(bx + 9, by - 16, 3, 15, '#d8b483'); lrect(bx + 14, by - 7, 5, 4, '#f4f4ef'); } },
  // the wall where the IT office's radiator hung: two pipe ends, the pale
  // patch, and Egon's note on the floor
  radiatorgone(th, x) {
    lrect(x, 98, 40, 12, '#d9e2da'); lrect(x, 98, 40, 1, '#b9c4ba'); for (const dx of [3, 35]) { lrect(x + dx, 100, 2, 2, '#5c6474'); lrect(x + dx, 106, 2, 2, '#5c6474'); }
    for (const dx of [2, 37]) { lrect(x + dx, 108, 2, 5, '#9aa3ad'); lrect(x + dx - 1, 107, 4, 2, INK); }
    lrect(x + 14, 118, 9, 5, INK); lrect(x + 15, 118, 7, 4, '#f4f4ef'); lrect(x + 16, 119, 5, 1, '#8a8f99'); lrect(x + 16, 121, 3, 1, '#8a8f99');
  },
  // the cupboard under the kitchen's sink, both doors open: the trap in it
  undersink(th, x) {
    lrect(x, 109, 28, 13, INK); lrect(x + 1, 110, 26, 11, '#10161c'); lrect(x + 12, 110, 3, 5, '#c9cfd6'); lrect(x + 12, 114, 8, 3, '#9aa3ad'); lrect(x + 18, 110, 3, 6, '#c9cfd6'); lrect(x + 19, 110, 8, 1, '#5c6474');
    for (const dx of [-5, 28]) { lrect(x + dx, 108, 5, 16, INK); lrect(x + dx + 1, 109, 3, 14, '#5b8a8e'); lrect(x + dx + 1, 109, 3, 1, '#8fb8ba'); }
  },
  bucket(th, x, t) { const { y, full } = th; lrect(x, y - 13, 15, 13, INK); lrect(x + 1, y - 12, 13, 11, '#8a96a8'); lrect(x + 2, y - 12, 2, 11, '#b8c2ca'); lrect(x, y - 13, 15, 2, INK); if (full) { lrect(x + 1, y - 13, 13, 2, '#8fc7ee'); lrect(x + 3 + Math.round(Math.sin(t * 3) * 2), y - 13, 4, 1, '#d6ecfa'); } },
  // cables hanging from the ceiling like creepers
  lianas(th, x, t) { const { w = 90 } = th, cols = ['#f2c230', '#3f7fd0', '#8a8f98', '#d94141', '#5c6474']; for (let i = 0; i < w / 6; i++) { const long = 22 + (i * 17 % 31), px = x + i * 6; for (let k = 0; k < long; k++) lrect(Math.round(px + Math.sin(k / 7 + i + Math.sin(t * 0.8 + i) * 0.3) * 3), 47 + k, 1, 1, cols[i % 5]); lrect(Math.round(px + Math.sin(long / 7 + i) * 3) - 1, 47 + long, 3, 3, INK); } },
  // all the lights of a rack (or of `n` side by side) in the same beat
  beat(th, x, t) { const { y = 73, n = 1, step = 30, w = 14, h = 42, col = '#5dff8a' } = th, on = Math.sin(t * Math.PI * 2 * (th.hz ?? 1)) > 0, lamp = on ? col : dimmed(col), amber = on ? '#f2a23a' : dimmed('#f2a23a'); for (let r = 0; r < n; r++) for (let yy = 0; yy < h; yy += 6) for (let d = 0; d < w; d += 3) lrect(x + r * step + d, y + yy, 2, 1, (yy / 6 + d) % 4 ? lamp : amber); },
  // a small display that blinks, and its light on what is around it
  blinker(th, x, t) { const { y, w = 6, h = 5, hz = 3, col = '255,77,77' } = th; if (Math.floor(t * hz * 2) % 2) { softly(x - 9, y - 9, w + 18, h + 18, col, 0.35); lrect(x, y, w, h, `rgb(${col})`); lrect(x + 2, y + 2, w - 4, 1, '#ffffff'); } else lrect(x, y, w, h, '#3a1214'); },
  // nothing yet: what the answer leaves (`replaces` its flag) stands only once
  // somebody has put it there (`gives`, sim/acts.js actReplaces)
  later() {},
  // racks without a light
  dead(th, x) { const { n = 1, step = 30 } = th; for (let r = 0; r < n; r++) for (let yy = 73; yy < 116; yy += 6) lrect(x + r * step + 17, yy, 6, 1, '#14161b'); },
  // a screen pulled out of a rack: a skull and its countdown, a bar that runs,
  // or the folders on somebody's stick
  // (it runs down as the scene goes on and not to nothing; `wipes`, it stands,
  // and that many seconds on the skull goes a line at a time; `out`, it is up)
  screen(th, x, t, age) {
    const { y, show = 'skull', wipes, out } = th, left = out ? 0 : Math.max(3, 20 - Math.floor((wipes === undefined ? ACT.t : ACT.t - age) * 0.7));
    if (show === 'files') { lrect(x, y, 26, 20, INK); lrect(x + 1, y + 1, 24, 18, '#e3e6ea'); lrect(x + 1, y + 1, 24, 3, '#3f7fd0'); for (let i = 0; i < 6; i++) { const px = x + 3 + i % 3 * 8, py = y + 6 + (i > 2 ? 7 : 0); lrect(px, py, 3, 1, '#d9a520'); lrect(px, py + 1, 5, 3, '#f2c230'); lrect(px, py + 5, 5, 1, '#5c6474'); } return; }
    lrect(x, y, 26, 20, INK); lrect(x + 1, y + 1, 24, 18, show === 'skull' ? '#2a0d10' : '#0d1a12');
    if (show === 'skull') { const c = out || Math.sin(t * GLOW_BEAT * 2) > -0.5 ? '#ff5a4a' : '#a8322a'; lrect(x + 8, y + 3, 10, 7, c); lrect(x + 10, y + 10, 6, 3, c); lrect(x + 10, y + 5, 2, 3, '#2a0d10'); lrect(x + 14, y + 5, 2, 3, '#2a0d10'); lrect(x + 12, y + 11, 1, 2, '#2a0d10'); lrect(x + 14, y + 11, 1, 2, '#2a0d10'); lrect(x + 3, y + 15, 20, 2, '#4a1a1c'); lrect(x + 3, y + 15, left, 2, '#ffd75a');
      if (age > wipes) { const gone = Math.min(18, Math.floor((age - wipes) * 9)); lrect(x + 1, y + 1, 24, gone, '#14161b'); if (gone > 17 && Math.floor(t * 1.6) % 2) lrect(x + 3, y + 3, 3, 4, '#5dff8a'); } }
    else { const k = Math.min(1, 0.11 + (ACT.t - th.born) / 60); lrect(x + 3, y + 7, 20, 5, '#1f5a32'); lrect(x + 4, y + 8, Math.round(18 * k), 3, '#ff5a4a'); for (let i = 0; i < 3; i++) lrect(x + 3, y + 2 + i * 2 - (i > 1 ? 1 : 0), 6 + (i * 5 + Math.floor(t * 3)) % 12, 1, '#5dff8a'); }
  },
  // the battery that has blown up like a balloon, breathing
  battery(th, x, t) { const { y } = th, k = Math.round(1 + Math.sin(t * 3)); lrect(x - k, y - 20 - k, 26 + 2 * k, 20 + k, INK); lrect(x + 1 - k, y - 19 - k, 24 + 2 * k, 18 + k, '#4a5160'); lrect(x + 4 - k, y - 15 - k, 18 + 2 * k, 9 + k, '#5c6474'); lrect(x + 4, y - 23 - k, 4, 4, '#d94141'); lrect(x + 18, y - 23 - k, 4, 4, '#3f7fd0'); lrect(x + 8, y - 12, 10, 5, '#f2c230'); lrect(x + 12, y - 12, 2, 3, INK); if (th.taped) for (const d of [3, 11, 19]) lrect(x + d - k, y - 19 - k, 4, 18 + k, '#8a96a8'); else if (fx() < 0.3) drop(th, x + 24, y - 14, { kind: 'smoke', vx: 12 + fx() * 10, vy: -10, life: 1 }); },
  // rime on everything, and its glitter
  frost(th, x, t) { const { y, w = 200 } = th; for (let i = 0; i < w; i += 4) { const r = i * 37 % 23, up = r < 6 ? 5 + r : r % 4; lrect(x + i, 121 - up, 4, up + 1, `rgba(235,246,255,${r < 6 ? 0.55 : 0.8})`); if (r % 3 === 0) lrect(x + i + r % 4, y + (i * 11 % 19) - 5, 3 + r % 5, 1, 'rgba(225,240,250,0.55)'); if (Math.sin(t * 2 + i) > 0.96) lrect(x + i, 70 + (i * 13 % 44), 2, 2, '#ffffff'); } },
  // the emergency generator, running: it shakes, and smokes
  generator(th, x, t) { const { y } = th, j = th.off ? 0 : Math.round(Math.sin(t * 40)); lrect(x, y - 30 + j, 52, 27, INK); lrect(x + 1, y - 29 + j, 50, 25, '#4f7a52'); lrect(x + 3, y - 26 + j, 20, 18, '#3c5f40'); for (let i = 0; i < 5; i++) lrect(x + 5, y - 24 + i * 3 + j, 16, 1, INK); lrect(x + 28, y - 26 + j, 19, 11, '#23262d'); lrect(x + 30, y - 24 + j, 6, 6, '#e9e4d6'); lrect(x + 33, y - 23 + j, 1, 3, '#d94141'); lrect(x + 40, y - 23 + j, 4, 2, th.off ? '#7a1c16' : '#5dff8a'); lrect(x + 4, y - 3, 8, 3, INK); lrect(x + 40, y - 3, 8, 3, INK); lrect(x + 6, y - 42 + j, 4, 13, INK); lrect(x + 7, y - 41 + j, 2, 12, '#8a8f98'); if (!th.off && fx() < 0.35) drop(th, x + 8, y - 43, { kind: 'smoke', vx: 4 + fx() * 8, vy: -18, life: 1.5 }); },
  // the board's carp, on the carpet or in a bucket
  koi(th, x, t) { const { n = 3, y, still } = th; for (let i = 0; i < n; i++) { const hop = still ? 0 : Math.max(0, Math.sin(t * 6 + i * 2)) * 5, px = x + i * 15, py = Math.round(y - 3 - hop), c = ['#f2802b', '#f4f4ef', '#e0453a'][i % 3]; lrect(px, py, 9, 4, INK); lrect(px + 1, py + 1, 6, 2, c); lrect(px + 8, py - 1 + (still ? 0 : Math.round(Math.sin(t * 14 + i))), 2, 5, c); lrect(px + 2, py + 1, 1, 1, INK); } },
  // a raccoon on the switch, chewing
  raccoon(th, x, t) { const { walks } = th, b = Math.floor(t * 4) % 2, y = th.y - (walks ? Math.floor(t * 8) % 2 : 8); if (!walks) { lrect(x - 8, th.y - 8, 36, 8, INK); lrect(x - 7, th.y - 7, 34, 6, '#2c313b'); for (let i = 0; i < 7; i++) lrect(x - 4 + i * 4, th.y - 5, 2, 2, (i + Math.floor(t * 3)) % 3 ? '#5dff8a' : '#f2a23a'); } lrect(x + 12, y - 8, 10, 5, INK); for (let i = 0; i < 4; i++) lrect(x + 13 + i * 2, y - 7, 2, 3, i % 2 ? '#4a3a30' : '#c9b49a'); lrect(x, y - 11, 14, 11, INK); lrect(x + 1, y - 10, 12, 9, '#6f5a4a'); lrect(x + 1, y - 10, 12, 3, '#8f7660'); lrect(x + 3, y - 3, 7, 2, '#b39c82'); lrect(x - 4, y - 14 + b, 10, 9, INK); lrect(x - 3, y - 13 + b, 8, 7, '#e6dccb'); lrect(x - 3, y - 13 + b, 8, 2, '#8f7660'); lrect(x - 3, y - 11 + b, 8, 2, '#2a2d33'); lrect(x - 2, y - 11 + b, 1, 1, '#ffe9a8'); lrect(x + 2, y - 11 + b, 1, 1, '#ffe9a8'); lrect(x - 4, y - 15 + b, 3, 2, INK); lrect(x + 3, y - 15 + b, 3, 2, INK); if (!walks) for (let i = 0; i < 7; i++) lrect(x - 8 + i, y - 5 + (i % 2), 1, 1, '#f2c230'); },
  // the stray under the desk: it wags, and looks up
  dog(th, x, t) { const { y } = th, w = Math.floor(t * 9) % 2; lrect(x, y - 9, 15, 7, INK); lrect(x + 1, y - 8, 13, 5, '#b98a58'); lrect(x + 1, y - 4, 13, 1, '#e9d9bd'); for (const d of [1, 5, 9, 12]) { lrect(x + d, y - 3, 3, 3, INK); lrect(x + d + 1, y - 3, 1, 2, '#b98a58'); } lrect(x - 6, y - 14, 10, 9, INK); lrect(x - 5, y - 13, 8, 7, '#b98a58'); lrect(x - 8, y - 10, 4, 4, INK); lrect(x - 7, y - 9, 3, 2, '#e9d9bd'); lrect(x - 8, y - 10, 1, 1, '#111'); lrect(x - 3, y - 11, 1, 2, INK); lrect(x + 1, y - 14, 3, 6, '#7a5632'); lrect(x + 14, y - 12 - w, 2, 5, INK); lrect(x + 15 + w, y - 14 - w, 2, 3, INK); },
  // a rack that leans: `to` pixels at its top, in `secs`
  tilt(th, x, t, age) { const { y, from = 0, to = 6, secs = 10 } = th, lean = from + (to - from) * Math.min(1, age / secs); for (let r = 0; r < 55; r++) { const px = Math.round(x - lean * r / 55), yy = y - r, row = (r - 5) % 6; lrect(px, yy, 26, 1, INK); if (r > 1 && r < 54) lrect(px + 1, yy, 24, 1, '#22262e'); if (r > 4 && r < 50 && row < 4) { lrect(px + 3, yy, 20, 1, '#2c313b'); if (row === 2) { lrect(px + 4, yy, 10, 1, '#4a5263'); lrect(px + 18, yy, 1, 1, Math.sin(t * 6 + r) > 0 ? '#5dff8a' : '#14161b'); lrect(px + 21, yy, 1, 1, '#f2a23a'); } } } },
  // a cup where none belongs, and its steam
  mugs(th, x, t) { const { y } = th; lrect(x - 4, y, 18, 2, '#8a8f98'); lrect(x, y - 8, 9, 8, INK); lrect(x + 1, y - 7, 7, 6, '#f4f4ef'); lrect(x + 1, y - 7, 7, 1, '#6b4a2f'); lrect(x + 9, y - 6, 2, 4, INK); for (let i = 0; i < 3; i++) lrect(x + 2 + i * 2 + Math.round(Math.sin(t * 2 + i)), y - 12 - (t * 5 + i * 3) % 6, 1, 2, 'rgba(240,244,248,0.6)'); },
  // a fire extinguisher on its hook
  wallbottle(th, x) { const { y } = th; if (th.bare) { lrect(x, y - 5, 6, 3, INK); lrect(x + 1, y - 4, 4, 1, '#d94141'); lrect(x + 2, y + 9, 2, 2, INK); return; } lrect(x + 1, y - 4, 4, 1, '#5c6474'); lrect(x, y, 6, 14, INK); lrect(x + 1, y + 1, 4, 12, '#c0392b'); lrect(x + 1, y + 1, 1, 12, '#e0685a'); lrect(x + 1, y - 3, 4, 3, INK); lrect(x + 4, y - 2, 2, 1, INK); lrect(x + 1, y + 4, 4, 3, '#f4f4ef'); },
  // a fire extinguisher left standing, and the toaster it was for: forbidden, and past it
  bottle(th, x) { const { y } = th; lrect(x, y - 17, 8, 17, INK); lrect(x + 1, y - 16, 6, 15, '#c0392b'); lrect(x + 1, y - 16, 2, 15, '#e0584a'); lrect(x + 1, y - 10, 6, 4, '#f4f4ef'); lrect(x + 2, y - 20, 4, 4, INK); lrect(x + 5, y - 21, 4, 2, INK); lrect(x - 2, y - 16, 2, 9, INK); lrect(x - 1, y - 18, 3, 2, INK); },
  toaster(th, x, t) { const { y } = th; lrect(x, y - 7, 13, 7, INK); lrect(x + 1, y - 6, 11, 5, '#4a4d55'); lrect(x + 2, y - 6, 4, 2, '#1c1f2b'); lrect(x + 7, y - 4, 4, 2, '#1c1f2b'); lrect(x + 2, y - 10, 10, 3, INK); lrect(x + 3, y - 9, 8, 1, '#6b6f78'); lrect(x + 4, y - 2, 5, 1, '#e8b53a'); if (Math.sin(t * 5) > 0.2) lrect(x + 4, y - 4, 1, 1, '#ff7a3a'); },
  // a box of doughnuts, its lid up, `n` of them left of six
  donuts(th, x) { const { y, n = 3 } = th; lrect(x, y - 13, 18, 8, INK); lrect(x + 1, y - 12, 16, 6, '#f7d3e2'); lrect(x + 4, y - 10, 10, 1, '#d0618f'); lrect(x, y - 6, 18, 6, INK); lrect(x + 1, y - 5, 16, 4, '#e8e2d4'); for (let i = 0; i < n; i++) { const c = ['#f49ac8', '#8a5a3a', '#f4e3b0'][i % 3]; lrect(x + 2 + i * 5, y - 7, 4, 4, INK); lrect(x + 2 + i * 5, y - 7, 4, 3, c); lrect(x + 3 + i * 5, y - 6, 1, 1, '#5a3a24'); } },
  // the horse-head fiddle of the throat singers, stood upright: `x` its middle
  fiddle(th, x) {
    const { y } = th; lrect(x - 1, y - 34, 3, 24, INK); lrect(x, y - 33, 1, 22, '#8a5a2c'); lrect(x - 1, y - 39, 5, 6, INK); lrect(x, y - 38, 3, 4, '#c98a4a'); lrect(x + 3, y - 36, 2, 3, INK); lrect(x - 4, y - 33, 3, 2, INK); lrect(x + 2, y - 30, 3, 2, INK);
    lrect(x - 5, y - 14, 11, 14, INK); lrect(x - 6, y - 7, 13, 7, INK); lrect(x - 4, y - 13, 9, 12, '#c0702e'); lrect(x - 5, y - 6, 11, 5, '#c0702e'); lrect(x - 4, y - 13, 9, 1, '#e09a4e'); lrect(x, y - 13, 1, 10, '#f4efe1'); lrect(x - 3, y - 9, 1, 4, INK); lrect(x + 3, y - 9, 1, 4, INK); lrect(x - 2, y - 3, 5, 1, INK);
  },
  // a ring of light on its stand
  ringlight(th, x) { const { y } = th; lrect(x + 5, y - 34, 2, 30, INK); lrect(x, y - 3, 12, 2, INK); for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; lrect(Math.round(x + 5 + Math.cos(a) * 8), Math.round(y - 42 + Math.sin(a) * 8), 3, 3, INK); } for (let i = 0; i < 20; i++) { const a = i / 20 * Math.PI * 2; lrect(Math.round(x + 5 + Math.cos(a) * 8), Math.round(y - 42 + Math.sin(a) * 8), 2, 2, '#fff6dc'); } for (const [d, e] of [[0, 8], [3, 4], [8, 0]]) lrect(x - 8 + d, y - 56 + e, 28 - 2 * d, 28 - 2 * e, 'rgba(255,246,214,0.07)'); },
  // a rat, quick along the floor
  rat(th, x, t) { const { y, dir = 1 } = th, r = Math.floor(t * 12) % 2; lrect(x, y - 5, 10, 5, INK); lrect(x + 1, y - 4, 8, 3, '#7a6a5c'); lrect(dir > 0 ? x + 8 : x - 2, y - 6, 4, 4, INK); lrect(dir > 0 ? x + 9 : x - 1, y - 5, 2, 2, '#8f7f70'); for (let i = 0; i < 6; i++) lrect(dir > 0 ? x - i : x + 10 + i, y - 2 + (i + r) % 2, 1, 1, '#c98d8d'); },
  // a desk of its own will, on its way to the ceiling; `shows` a program (art/screens.js)
  // (`from` where, `stops` at the end of it; `book`: from that second on the
  // manual sits jammed on its panel, as art/things.js riserHalf has it)
  risingdesk(th, x, t, age) { const { y, from = 0, upTo = 22, secs = 14, book } = th, lift = Math.round(from + (upTo - from) * Math.min(1, age / secs)) + (age < secs || (secs > 1 && !th.stops) ? Math.floor(t * 10) % 2 : 0), top = sitStandDesk(x, y, lift); deskPhone(x, y - lift); deskScreen(x, top); if (th.shows) PROGRAMS[th.shows](x + 14, top - 18, t); lrect(x + 33, top - 2, 10, 2, INK); lrect(x + 34, top - 2, 8, 1, '#9aa3ad'); if (age >= book) { lrect(x + 1, top + 2, 10, 6, INK); lrect(x + 2, top + 3, 8, 4, '#3b6ec4'); lrect(x + 3, top + 4, 5, 2, '#f1efe4'); } },
  // banknotes, coming down over `w` and lying where they fall
  banknotes(th, x, t, age) {
    const { y, w = 160, n = 26 } = th, note = (px, py, k) => { lrect(px, py, 7, 4, '#1f5a32'); lrect(px + 1, py + 1, 5, 2, k % 2 ? '#8fd6a0' : '#5fb877'); lrect(px + 3, py + 1, 1, 2, '#e9f6ec'); };
    const lies = Math.min(n, Math.floor(age * 4)); for (let i = 0; i < lies; i++) note(Math.round(x + (i * 61 % w)), y + (i * 7 % 13), i);
    for (let i = 0; i < n; i++) { const k = (age * 0.34 + (i * 37 % 29) / 29) % 1; if (age * 0.34 + (i * 37 % 29) / 29 < 1) continue; note(Math.round(x + (i * 43 % w) + Math.sin(t * 3 + i) * 5), Math.round(50 + (y - 50) * k), i); }
  },
  // coloured paper, coming down over `w`; `blocks` for the stones of a toy
  confetti(th, x, t, age) {
    const { y, w = 120, n = 36, top = 46, blocks, inks } = th, cols = inks ?? ['#e0453a', '#f2c230', '#5aa9ff', '#5fb85a', '#f49ac8', '#f4f4ef'], a = blocks ? 4 : 2, b = blocks ? 3 : 1;
    for (let i = 0; i < n; i++) { const k = age * 0.42 + (i * 37 % 29) / 29, on = k % 1, px = Math.round(x + i * 47 % w + Math.sin(t * 3 + i) * (blocks ? 1 : 4)); if (k < 1 && i % 3) { if (age < 0.2) continue; } lrect(px, Math.round(top + (y - top) * on), a, b, cols[i % cols.length]); }
    for (let i = 0; i < Math.min(n, age * 5); i++) lrect(Math.round(x + i * 53 % w), y + i * 5 % 7, a, b, cols[i % cols.length]);
  },
  // what a shredder leaves: strips lying over `w`, and more on their way out
  snippets(th, x, t, age) { const { y, w = 40, n = 24, inks: c = ['#f4f4ef', '#e1e8ee', '#f2e27a', '#ffffff'] } = th; for (let i = 0; i < n; i++) lrect(Math.round(x + i * 37 % w), y - (i * 5 % 7), 2 + i % 2, 1, c[i % 4]); if (age < SHREDS) for (let i = 0; i < 6; i++) { const k = (age * 0.7 + i / 6) % 1; lrect(Math.round(x + w * 0.5 + Math.sin(i * 2.4) * k * w * 0.5), Math.round(y - 22 + k * 22 - Math.sin(k * Math.PI) * 10), 2, 1, c[i % 4]); } },
  // wind through the room: streaks, and paper in it
  wind(th, x, t) { const { y, w = 120, dir = -1, snow } = th; for (let i = 0; i < 9; i++) { const k = (t * 0.8 + i / 9) % 1, px = Math.round(dir < 0 ? x + w - k * w : x + k * w), py = y - 70 + (i * 23 % 62); lrect(px, py, 9, 1, 'rgba(235,245,255,0.55)'); }
    if (snow) for (let i = 0; i < 18; i++) { const k = (t * 0.45 + i / 18) % 1, px = Math.round(dir < 0 ? x + w - k * w : x + k * w), py = y - 64 + (i * 29 % 40) + Math.round(k * 22 + Math.sin(t * 2 + i) * 2); lrect(px, py + 1, 2, 2, 'rgba(110,130,155,0.55)'); lrect(px, py, 2, 2, '#ffffff'); }
    for (let i = 0; i < (th.paper ?? 0); i++) { const k = (t * 0.55 + i / 2) % 1; lrect(Math.round(dir < 0 ? x + w - k * w : x + k * w), Math.round(y - 30 - Math.sin(k * 9) * 12), 7, 5, '#8a8f99'); lrect(Math.round(dir < 0 ? x + w - k * w : x + k * w) + 1, Math.round(y - 30 - Math.sin(k * 9) * 12) + 1, 5, 3, '#f4f4ef'); } },
  // ---------- at the other end of the line (src/staging/acts-calls.js) ----------
  // a hole where the socket was, the socket hanging out of it by its wires;
  // `cat` has last year's calendar over it, crooked
  wallhole(th, x) {
    const { y, cat } = th;
    if (cat) { lrect(x - 2, y - 2, 22, 27, INK); lrect(x - 1, y - 1, 20, 25, '#f4f4ef'); lrect(x, y, 18, 13, '#8fc7ee'); lrect(x + 5, y + 4, 8, 8, '#e08a3a'); lrect(x + 5, y + 2, 2, 3, '#e08a3a'); lrect(x + 11, y + 2, 2, 3, '#e08a3a'); lrect(x + 7, y + 6, 1, 1, INK); lrect(x + 10, y + 6, 1, 1, INK); for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) lrect(x + c * 3, y + 15 + r * 3, 2, 2, (r + c) % 5 ? '#b8bec6' : '#d94141'); return; }
    for (let r = 0; r < 18; r++) { const w = 15 + (r * 7 % 5) - Math.abs(r - 9); lrect(x + 9 - Math.round(w / 2), y + r, w, 1, '#3a2e26'); lrect(x + 9 - Math.round(w / 2), y + r, 1, 1, '#b5572e'); lrect(x + 9 + Math.round(w / 2) - 1, y + r, 1, 1, '#b5572e'); }
    lrect(x + 8, y + 9, 1, 11, '#f2802b'); lrect(x + 10, y + 9, 1, 12, '#3f7fd0'); lrect(x + 5, y + 19, 10, 9, INK); lrect(x + 6, y + 20, 8, 7, '#f4f4ef'); lrect(x + 8, y + 22, 4, 3, INK);
    for (let i = 0; i < 6; i++) lrect(x - 4 + i * 5 + (i * 3 % 4), th.floorY ?? y + 48, 3, 2, i % 2 ? '#b5572e' : '#d6d0c2');
  },
  // a place in the wall filled with plaster, still wet: 26 wide, with the
  // trowel's strokes and what ran down from it (sq_phone_egon_cable)
  plastered(th, x) {
    const { y } = th, rows = [[4, 15], [2, 21], [1, 24], [0, 25], [1, 25], [0, 26], [1, 24], [0, 25], [2, 23], [1, 24], [3, 21], [5, 16]];
    rows.forEach(([l, w], r) => { lrect(x + l - 1, y + r, w + 2, 1, '#8f887a'); lrect(x + l, y + r, w, 1, '#efeadd'); });
    for (const [dx, dy, w] of [[5, 2, 8], [15, 3, 7], [3, 6, 11], [17, 7, 6], [8, 9, 12]]) lrect(x + dx, y + dy, w, 1, '#c9c2b2');
    for (const [dx, h] of [[6, 5], [14, 8], [19, 3]]) lrect(x + dx, y + rows.length, 1, h, '#efeadd');
  },
  // the waste-paper bin of the IT smouldering: the rim aglow until it is `out`,
  // and nothing left once somebody has `taken` it away (sq_smoke_1)
  smokebin(th, x, t, age) {
    const { y, out = Infinity, taken = Infinity } = th;
    if (age >= taken) return;
    lrect(x, y - 11, 9, 11, INK); lrect(x + 1, y - 10, 7, 9, '#5c6474'); lrect(x + 1, y - 10, 7, 1, '#7d848f');
    lrect(x + 2, y - 12, 5, 2, '#2a2522'); if (age < out) for (let i = 0; i < 4; i++) lrect(x + 2 + i, y - 12 + (i & 1), 1, 1, Math.sin(t * 5 + i * 2) > 0 ? '#ff8a3a' : '#c0392b');
  },
  // a drawer under a desk's top, pulled out: duct tape, a USB stick and dextrose
  // in it (sq_empty_desk)
  deskdrawer(th, x, t, age) {
    const { y, took, at = 0, shut = Infinity } = th, there = what => took !== what || age < at;
    if (age >= shut) { lrect(x, y - 11, 18, 6, INK); lrect(x + 1, y - 10, 16, 4, '#a8825a'); lrect(x + 7, y - 9, 4, 1, '#3b4250'); return; }
    lrect(x, y - 11, 18, 12, INK); lrect(x + 1, y - 10, 16, 5, '#3a2e22');
    if (there('tape')) { lrect(x + 2, y - 10, 5, 5, '#c9cfd6'); lrect(x + 3, y - 9, 3, 3, '#8a929c'); lrect(x + 4, y - 8, 1, 1, '#3a2e22'); }
    if (there('stick')) { lrect(x + 8, y - 8, 3, 2, '#3f7fd0'); lrect(x + 11, y - 8, 1, 2, '#e9ecef'); }
    lrect(x + 13, y - 10, 3, 5, '#f4f4ef'); lrect(x + 13, y - 8, 3, 2, '#e0453a');
    lrect(x + 1, y - 5, 16, 5, '#a8825a'); lrect(x + 1, y - 5, 16, 1, '#c9a27a'); lrect(x + 7, y - 3, 4, 1, '#3b4250');
  },
  // a paper plane, out over the railing and down to the car park
  glider(th, x, t, age) { const k = age * 34, py = Math.round(th.y + Math.sin(age * 2.2) * 5 + age * age * 1.2), px = Math.round(x + k); lrect(px, py, 10, 3, INK); lrect(px + 1, py + 1, 8, 1, '#f4f4ef'); lrect(px + 1, py - 2, 5, 2, INK); lrect(px + 2, py - 1, 3, 1, '#e1e8ee'); },
  // tinfoil, crumpled round something `w` by `h`: it glitters
  foil(th, x, t) { const { y, w = 16, h = 8 } = th; lrect(x, y - h, w, h, INK); for (let r = 1; r < h - 1; r++) for (let c = 1; c < w - 1; c++) lrect(x + c, y - h + r, 1, 1, ['#e9eef2', '#b8c2ca', '#cfd6dd', '#98a3ad'][(r * 5 + c * 3 + (r * c % 3)) % 4]); const g = Math.floor(t * 1.5) % (w - 4); lrect(x + 2 + g, y - h + 2, 2, 1, '#ffffff'); lrect(x + 3, y - h - 2, 4, 2, '#b8c2ca'); },
  // flat boxes out of the oven, `n` of them, and what rises from them
  pizzas(th, x, t) { const { y, n = 6 } = th; for (let i = 0; i < n; i++) { const b = y - i * 4, d = i * 5 % 3; lrect(x + d, b - 4, 24, 4, INK); lrect(x + d + 1, b - 3, 22, 2, '#e9dcc0'); lrect(x + d + 9, b - 3, 5, 1, '#c0392b'); } for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; lrect(Math.round(x + 6 + i * 6 + Math.sin(t * 2 + i) * 1.5), Math.round(y - n * 4 - 3 - k * 10), 1, 2, `rgba(255,255,255,${(0.5 * (1 - k)).toFixed(2)})`); } },
  // a sheet on a wall or a door: `col` the paper, `big` a notice
  note(th, x) { const { y, col = '#f4f4ef', big } = th, w = big ? 15 : 8, h = big ? 18 : 8; lrect(x, y, w, h, 'rgba(20,22,27,0.35)'); lrect(x - 1, y - 1, w, h, col); if (big) lrect(x + 1, y + 1, w - 5, 2, '#c0392b'); for (let r = big ? 5 : 2; r < h - 2; r += 3) lrect(x + 1, y + r, w - 4 - (r * 5 % 4), 1, '#5c6474'); },
  // a fan heater under a desk, its wire red hot
  heater(th, x, t) { const { y } = th, a = 0.6 + 0.4 * Math.sin(t * GLOW_BEAT + x); lrect(x, y - 12, 12, 12, INK); lrect(x + 1, y - 11, 10, 10, '#d6dadd'); lrect(x + 2, y - 10, 8, 7, '#2a2d33'); for (let r = 0; r < 3; r++) lrect(x + 3, y - 9 + r * 2, 6, 1, `rgba(255,110,60,${a.toFixed(2)})`); lrect(x + 8, y - 2, 2, 1, '#d94141'); },
  // a small printer on a desk or a counter: `led` its lamp, `feeds` a page,
  // `shakes` for one in its death throes
  printer(th, x, t) { const { y, led = '#5dff8a', feeds, shakes } = th, j = shakes ? Math.round(Math.sin(t * 38)) : 0; lrect(x + j, y - 11, 20, 11, INK); lrect(x + 1 + j, y - 10, 18, 9, '#c9cfd6'); lrect(x + 1 + j, y - 10, 18, 2, '#e9ecef'); lrect(x + 4 + j, y - 4, 12, 2, '#3a3f48'); lrect(x + 5 + j, y - 15, 10, 5, '#f4f4ef'); if (led && (!th.blinks || Math.floor(t * 2) % 2)) lrect(x + 15 + j, y - 7, 2, 1, led); if (feeds) { const k = Math.floor(t * 5) % 7; lrect(x + 5 + j, y - 3, 10, 1 + k, '#f4f4ef'); } },
  // the third floor's new copier out of its box, as the week has it later on
  // (render/traces/sq_kopierer_karton.js); `runs`, or from the second `feeds`
  // on, a page comes out at its side
  newcopier(th, x, t, age) {
    const { y } = th, runs = th.runs || age >= th.feeds;
    lrect(x, y - 30, 26, 30, INK); lrect(x + 1, y - 29, 24, 28, '#d9dde2'); lrect(x + 1, y - 29, 24, 5, '#b9c0c7'); lrect(x + 3, y - 22, 9, 5, '#2a3039');
    for (const d of [14, 7]) { lrect(x + 1, y - d, 24, 1, '#8f98a2'); lrect(x + 10, y - d + 2, 6, 1, '#8f98a2'); }
    lrect(x + 4, y - 21, 2, 1, runs ? '#5dff8a' : '#5a2226'); if (runs) { lrect(x + 4, y - 19, 1 + Math.floor(t * 4) % 6, 1, '#5dff8a'); lrect(x + 14, y - 18, 9, 1, INK); lrect(x + 15, y - 17, 7, 1 + Math.floor(t * 6) % 6, '#ffffff'); }
  },
  // the store's computer in the middle of an update, its bar at 41 per cent;
  // black from `off` seconds on, once somebody has pulled the plug
  storepc(th, x, t, age) { const { y, off = 1e9 } = th, on = age < off; lrect(x + 8, y - 4, 6, 3, '#5c6474'); lrect(x + 4, y - 2, 14, 2, INK); lrect(x, y - 20, 22, 17, INK); lrect(x + 1, y - 19, 20, 15, on ? '#1f4fbf' : '#0c0f14'); if (!on) return; for (let i = 0; i < 4; i++) lrect(x + 7 + i * 2, y - 17, 1, 1, Math.floor(t * 3) % 4 === i ? '#ffffff' : '#6f93e0'); lrect(x + 4, y - 14, 14, 1, '#c9d6f2'); lrect(x + 3, y - 11, 16, 4, '#0f2f7a'); lrect(x + 3, y - 11, 7, 4, '#5dff8a'); },
  // a screen on a jointed arm that sinks, and starts again: `holds` it up
  arm(th, x, t, age) { const { y, holds } = th, low = holds ? 0 : Math.min(17, (age % 11) * 1.9), b = Math.round(y - 44 + low); lrect(x + 12, y - 22, 3, 22, INK); lrect(x + 6, y - 1, 15, 2, INK); lrect(x + 12, b + 8, 3, Math.max(2, y - 20 - b), '#8a8f98'); lrect(x, b, 27, 18, INK); lrect(x + 1, b + 1, 25, 16, '#e1e8ee'); lrect(x + 3, b + 3, 12, 2, '#2f6fb0'); for (let i = 0; i < 4; i++) lrect(x + 4 + i * 5, b + 14 - i * 2, 3, 2 + i * 2, '#2f9e5b'); },
  // the milling machine from the last century, its green screen asking for
  // disk two; `runs` mills, `wreck` has gone through its own table
  // a server knocked out of a rack by a hammer, lying askew on the floor:
  // the lid buckled where it hit, the front cracked, a drive caddy, a RAM
  // stick and screws round it (call_skynet; art/it-left.js WRECK)
  serverWreck(th, x) {
    const { y } = th, L = x - 13;
    lrect(L, y - 6, 26, 6, INK); lrect(L + 1, y - 5, 24, 4, '#7d8696'); lrect(L + 1, y - 5, 24, 1, '#a7b0bc');
    lrect(L + 22, y - 8, 4, 2, INK); lrect(L + 23, y - 7, 2, 1, '#a7b0bc');
    lrect(L + 9, y - 6, 7, 2, INK); lrect(L + 10, y - 5, 5, 1, '#2c313b');
    for (let i = 0; i < 6; i++) lrect(L + 12 + i, y - 4 + (i & 1), 1, 1, INK);
    lrect(L + 3, y - 3, 5, 1, '#2c313b'); lrect(L + 19, y - 3, 4, 1, '#2c313b'); lrect(L + 21, y - 3, 1, 1, '#5a1a10');
    lrect(L + 29, y - 3, 6, 3, INK); lrect(L + 30, y - 2, 4, 1, '#8a93a0');
    lrect(L - 4, y - 2, 6, 2, INK); lrect(L - 3, y - 2, 4, 1, '#2f9e5b'); lrect(L - 2, y - 1, 2, 1, '#d4b24a');
    for (const [dx, dy] of [[4, 0], [27, -1], [17, 0], [37, 0]]) lrect(L + dx, y + dy, 1, 1, '#c9cfd6');
  },
  mill(th, x, t) {
    const { y, runs, wreck } = th, j = runs ? Math.round(Math.sin(t * 34)) : 0, down = wreck ? 9 : runs ? 4 + Math.round(Math.sin(t * 2) * 2) : 0;
    lrect(x, y - 12, 56, 12, INK); lrect(x + 1, y - 11, 54, 10, '#5d7a6a'); lrect(x + 1, y - 11, 54, 2, '#7f9a8a');
    lrect(x + 34, y - 50, 13, 39, INK); lrect(x + 35, y - 49, 11, 37, '#6b8a78'); lrect(x + 12, y - 50, 24, 13, INK); lrect(x + 13, y - 49, 23, 11, '#7f9a8a');
    lrect(x + 16, y - 37 + j, 9, 8 + down, INK); lrect(x + 17, y - 37 + j, 7, 7 + down, '#b8c2ca'); lrect(x + 20, y - 29 + down + j, 2, 6, '#e9eef2');
    lrect(x + 6, y - 17, 27, 5, INK); lrect(x + 7, y - 16, 25, 3, '#9aa3ad'); if (wreck) { lrect(x + 17, y - 17, 8, 5, '#14161b'); lrect(x + 14, y - 18, 3, 2, '#9aa3ad'); lrect(x + 26, y - 19, 4, 2, '#9aa3ad'); }
    lrect(x + 49, y - 40, 18, 16, INK); lrect(x + 50, y - 39, 16, 12, '#04140c'); lrect(x + 56, y - 24, 3, 13, INK);
    if (wreck) { lrect(x + 52, y - 36, 12, 1, '#ff5a4a'); lrect(x + 52, y - 33, 8, 1, '#ff5a4a'); }
    else if (runs) for (let r = 0; r < 4; r++) lrect(x + 52, y - 37 + r * 3, 4 + ((r * 5 + Math.floor(t * 4)) % 9), 1, '#5dff8a');
    else { lrect(x + 52, y - 37, 9, 1, '#5dff8a'); if (Math.floor(t * 1.6) % 2) { lrect(x + 52, y - 33, 5, 3, '#5dff8a'); lrect(x + 59, y - 33, 2, 1, '#5dff8a'); lrect(x + 60, y - 32, 1, 1, '#5dff8a'); lrect(x + 59, y - 31, 2, 1, '#5dff8a'); } }
    if ((runs || wreck) && fx() < (wreck ? 0.5 : 0.25)) drop(th, x + 21, y - 18, { kind: 'spark', vx: (fx() - 0.5) * 50, vy: -20 - fx() * 24, life: 0.5 });
  }
};
export const effectAge = ageOf;
