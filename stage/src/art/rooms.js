import { rng } from '../core/util.js';
import { tx } from '../core/text.js';
import { WH, WW, phase } from '../sim/world.js';
import { env } from '../sim/state.js';
import { WEATHER } from '../sim/weather.js';
import { snowLevel } from '../sim/snow.js';
import { monthNow, treeLook } from '../sim/season.js';
import { STORM, STORM_STEPS } from '../sim/storm.js';
import { n1 } from './snow.js';
import { INK, PLANT, PLANT_PAL, mix } from './sprites.js';
import { town } from './town.js';

// ---------- the kitchen, drawn once per time-of-day into bg ----------
export const FONT = {
  A: '010101111101101', B: '110101110101110', C: '011100100100011', D: '110101101101110', E: '111100110100111',
  F: '111100110100100', G: '011100101101011', H: '101101111101101', I: '111010010010111', J: '001001001101010', K: '101101110101101',
  L: '100100100100111', M: '101111111101101', N: '110101101101101', O: '010101101101010', P: '110101110100100',
  R: '110101110101101', S: '011100010001110', T: '111010010010010', U: '101101101101111', X: '101101010101101', Y: '101101010010010', V: '101101101101010', W: '101101111111101', Z: '111001010100111',
  0: '111101101101111', 1: '010110010010111', 2: '111001111100111', 3: '111001111001111', 4: '101101111001001',
  '-': '000000111000000', '?': '111001010000010', 'Ü': '101000101101111', 'Ö': '101000111101111', 'Ä': '101010101111101', Q: '111101101111001',
  5: '111100111001111', 6: '111100111101111', 7: '111001001001001', 8: '111101111101111', 9: '111101111001111', '%': '101001010100101'
};
// M and W have five columns: in three they were one pixel away from an H, and
// "=WARM" on the heating read "=HARM".
export const WIDE = { M: '1000111011101011000110001', W: '1000110001101011010101010', '♥': '0101011111111110111000100' };
/** What a sign's letters take, with the gap after the last one. */
export const signWidth = s => [...s].reduce((w, ch) => w + (ch === ' ' ? 3 : ch === ':' ? 2 : WIDE[ch] ? 6 : 4), 0);
export function text3(ctx, s, x, y, col) {
  ctx.fillStyle = col;
  let cx = x;
  for (const ch of s) {
    if (ch === ' ') { cx += 3; continue; }
    if (WIDE[ch]) { if (ch === '♥') ctx.fillStyle = '#ff5a7a'; for (let i = 0; i < 25; i++) if (WIDE[ch][i] === '1') ctx.fillRect(cx + (i % 5), y + Math.floor(i / 5), 1, 1); ctx.fillStyle = col; cx += 6; continue; }
    if (ch === ':') { ctx.fillRect(cx, y + 1, 1, 1); ctx.fillRect(cx, y + 3, 1, 1); cx += 2; continue; }
    const g = FONT[ch];
    if (!g) { cx += 4; continue; }
    for (let i = 0; i < 15; i++) if (g[i] === '1') ctx.fillRect(cx + (i % 3), y + Math.floor(i / 3), 1, 1);
    cx += 4;
  }
  return cx;
}
export const bg = document.createElement('canvas'); bg.width = WW; bg.height = WH;
export const bgCtx = bg.getContext('2d');
// R, box and the floor and window painters draw into bx: the IT floor's
// background, or another floor's while it is painted (paintInto).
export let bx = bgCtx;
export function paintInto(ctx) { bx = ctx || bgCtx; }
export function R(x, y, w, h, col) {
  if (CUT.on && col === HOLE) bx.clearRect(x, y, w, h); else { bx.fillStyle = col; bx.fillRect(x, y, w, h); }
  if (PANES.length) overGlass(x, y, w, h);
}
/** With `on`, the painters leave the sky and its clouds out: holes in the
 *  picture wherever sky is seen, behind the town, the frames and whatever
 *  stands before a window. render/storm.js paints the house that way once a
 *  storm, for its flashes to be seen in the sky alone. */
export const CUT = { on: false };
export const HOLE = '#010203';
export function box(x, y, w, h, fill) { R(x, y, w, h, INK); R(x + 1, y + 1, w - 2, h - 2, fill); }

export const BAYER = [[0, 2], [3, 1]];
export const SKY = {
  day: ['#6fa8dc', '#8cbde6', '#a9d0ee', '#c9e3f4'],
  evening: ['#4b4a8a', '#a2608e', '#e98a6a', '#f6c27a'],
  night: ['#0b1028', '#111a3a', '#18234a', '#223058']
};
export const CITY = { day: ['#8fa6bf', '#7d95b0'], evening: ['#4a3d66', '#3a3157'], night: ['#121830', '#0d1226'] };
// the same hours under cloud and in rain (sim/weather.js): greyer and lower,
// and at night no stars; a clear day is the sky above, unchanged
export const SKY_WEATHER = {
  cloudy: {
    day: ['#8d9db0', '#a0aebd', '#b5c0cb', '#c9d1d9'],
    evening: ['#4a4862', '#6f5f78', '#957b80', '#b0968a'],
    night: ['#10142a', '#161c32', '#1d2439', '#252c42']
  },
  rain: {
    day: ['#5f6a78', '#6c7785', '#7b8692', '#8c96a1'],
    evening: ['#363848', '#4a4a5a', '#5d5a66', '#706a72'],
    night: ['#0c0f1e', '#121628', '#181d30', '#1f2537']
  },
  snow: {
    day: ['#9fb0c4', '#b3c1d0', '#c8d2dd', '#dfe6ed'],
    evening: ['#4e4f6c', '#726a88', '#9a8798', '#b9a6ab'],
    night: ['#141a32', '#1c233d', '#252e4a', '#303a57']
  }
};
export const CITY_WEATHER = {
  cloudy: { day: ['#8593a2', '#768595'], evening: ['#43405a', '#36344c'], night: ['#121830', '#0d1226'] },
  rain: { day: ['#6d7885', '#616c79'], evening: ['#38394a', '#2e2f3f'], night: ['#10152a', '#0c1022'] },
  snow: { day: ['#93a2b4', '#8494a8'], evening: ['#4b4966', '#3d3b57'], night: ['#161d38', '#10172e'] }
};
/** The clouds' body and underside, by weather and hour. */
export const CLOUD = {
  cloudy: { day: ['#d6dce2', '#b9c3cc'], evening: ['#a08690', '#7d6a78'], night: ['#2a3046', '#20263a'] },
  rain: { day: ['#7a8591', '#66707c'], evening: ['#57545f', '#47454f'], night: ['#1d2233', '#171b2a'] },
  snow: { day: ['#e3e9ef', '#c6d1dc'], evening: ['#a9929e', '#877688'], night: ['#333b57', '#283049'] }
};
/** Snow on the town's roofs, and the shade of it: they are painted with the
 *  picture of the house, whose light is the hour's. */
export const ROOF_SNOW = { day: ['#eef4f9', '#d3dde8'], evening: ['#b4afca', '#938eac'], night: ['#5f6d94', '#4c587c'] };
/** The same under a thunderstorm at its darkest (sim/storm.js); it is
 *  painted in STORM_STEPS steps from the rain's. By night none comes. */
export const STORM_LOOK = {
  sky: { day: ['#333b4a', '#404959', '#4e5766', '#626a76'], evening: ['#23263a', '#2f3145', '#3d3c4c', '#4d4a56'] },
  city: { day: ['#3b4452', '#323a47'], evening: ['#282a3b', '#212333'] },
  cloud: { day: ['#4a5362', '#3a4250'], evening: ['#3a3947', '#2e2e3c'] }
};
const inStorm = (what, ph, calm) => { const dark = STORM.step && STORM_LOOK[what][ph]; return dark ? calm.map((c, i) => mix(c, dark[i], STORM.step / STORM_STEPS)) : calm; };
export const skyOf = ph => (CUT.on ? [HOLE, HOLE, HOLE, HOLE] : inStorm('sky', ph, SKY_WEATHER[WEATHER.now]?.[ph] || SKY[ph]));
export const cityOf = ph => inStorm('city', ph, CITY_WEATHER[WEATHER.now]?.[ph] || CITY[ph]);
/** A bank of clouds between x0 and x1, top and bottom, through any painter. */
export function clouds(paint, x0, x1, top, bottom, ph, seed = 1) {
  const own = CLOUD[WEATHER.now]?.[ph];
  if (!own) return;
  const c = CUT.on ? [HOLE, HOLE] : inStorm('cloud', ph, own);
  // nothing reaches past the bank's edges: in a window, that is the frame
  const clip = (x, y, w, h, col) => { const a = Math.max(x, x0), b = Math.min(x + w, x1), t = Math.max(y, top), u = Math.min(y + h, bottom); if (b > a && u > t) paint(a, t, b - a, u - t, col); };
  const r = rng(seed), n = Math.max(2, Math.round((x1 - x0) * (bottom - top) / 2600));
  for (let i = 0; i < n; i++) {
    const w = 8 + Math.floor(r() * Math.min(46, (x1 - x0) * 0.6)), h = 2 + Math.floor(r() * Math.min(5, (bottom - top) / 3)), cx = x0 - 4 + Math.floor(r() * (x1 - x0)), cy = top + 2 + Math.floor(r() * Math.max(1, bottom - top - h - 4));
    clip(cx, cy + 1, w, h, c[1]); clip(cx + 2, cy, w - 4, h, c[0]);
    clip(cx + Math.floor(w * 0.25), cy - 2, Math.floor(w * 0.35), 2, c[0]);
  }
}
/** The glass the floors' painters lay out (windowAt, skyWall), collected
 *  while a floor is painted (art/building.js GLASS): the rain runs down it.
 *  Whatever is painted over a pane after its glass stands inside, in front
 *  of it - the frame, the blind, the cactus on the sill, a cabinet before the
 *  window - and goes into the pane's `over`: the rain runs behind it. */
export const PANES = [];
/** The IT floor's two panes, as drawBackground laid them out. */
export const IT_GLASS = [];
function overGlass(x, y, w, h) {
  const m = bx.getTransform?.(), X = x + (m?.e ?? 0), Y = y + (m?.f ?? 0);
  for (const q of PANES) if (!q.open && X < q.x1 && X + w > q.x0 && Y < q.bottom && Y + h > q.top) q.over.push([Math.max(X, q.x0), Math.max(Y, q.top), Math.min(X + w, q.x1), Math.min(Y + h, q.bottom)]);
}
/** Whether a pixel of a pane is out of the rain's sight: something inside
 *  stands in front of the glass there. */
export const behindPane = (q, x, y) => !!q.over?.some(([x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1);
/** A copy of the panes laid out so far, which ends the collecting. */
export function takePanes() { const got = PANES.map(q => ({ ...q, over: [...(q.over || [])] })); PANES.length = 0; return got; }
// room geometry, chibi scale: a figure is 34 px, the door 46, the counter 16
export const G = { ceil: 44, base: 112, top: 105, front: 109, kick: 119, foot: 121 };

// ox: where the painter has moved the window to, for the pane it lays out;
// it and the floor decide what of the town is seen through it
export function drawWindow(ph, cactus = true, ox = 0, floor = 'og2') {
  const gx = 219, gy = 66, gw = 40, gh = 22, sky = skyOf(ph);
  for (let y = 0; y < gh; y++) {
    const f = y / gh * (sky.length - 1), i = Math.floor(f), fr = f - i;
    for (let x = 0; x < gw; x++) R(gx + x, gy + y, 1, 1, sky[(fr * 4 > BAYER[y & 1][x & 1] + 0.5) ? Math.min(i + 1, sky.length - 1) : i]);
  }
  const r = rng(7);
  if (WEATHER.now !== 'clear') clouds(R, gx, gx + gw, gy + 1, gy + 12, ph, 7);
  else if (ph === 'night') { for (let i = 0; i < 10; i++) R(gx + Math.floor(r() * gw), gy + 7 + Math.floor(r() * 8), 1, 1, r() > 0.5 ? '#e8ecff' : '#9aa6d8'); R(gx + 29, gy + 8, 3, 3, '#f3f0d8'); }
  // the town, as this window shows it (art/town.js)
  town(R, { x: gx, y: gy, w: gw, h: gh, ...(floor === 'eg' && { foot: gy + gh }) }, { floor, x: gx + gw / 2 + ox }, { ph, city: cityOf(ph), sky, snow: snowLevel() && ROOF_SNOW[ph], trees: treeLook() });
  // and what lies on the sill outside, blown into the corners of the panes
  if (snowLevel()) for (let x = 0; x < gw; x++) { const n = snowLevel() - 1 + (Math.min(x % 20, 19 - x % 20) < 3 ? 1 : 0) + (n1(x + gx + ox, 3, 5) > 0.6 ? 1 : 0); if (n) { R(gx + x, gy + gh - n, 1, n, ROOF_SNOW[ph][0]); if (n > 1) R(gx + x, gy + gh - 1, 1, 1, ROOF_SNOW[ph][1]); } }
  if (ph === 'day') for (let i = 0; i < 9; i++) { R(gx + 3 + i, gy + 20 - i, 1, 1, 'rgba(255,255,255,0.35)'); R(gx + 22 + i, gy + 20 - i, 1, 1, 'rgba(255,255,255,0.22)'); }
  // the glass is done: from here on, what is painted stands in front of it
  PANES.push({ x0: gx + ox, x1: gx + gw + ox, top: gy, bottom: gy + gh, over: [] });
  R(216, 63, 47, 3, '#eef1f3'); R(216, 88, 47, 2, '#eef1f3'); R(216, 63, 3, 27, '#eef1f3'); R(259, 63, 3, 27, '#eef1f3');
  R(238, 66, 2, 22, '#e1e6e9'); R(219, 77, 40, 1, '#e1e6e9');
  R(215, 62, 49, 1, INK); R(215, 62, 1, 29, INK); R(262, 62, 1, 29, INK);
  for (let y = 66; y < 72; y += 2) { R(219, y, 40, 1, '#dfe4e7'); R(219, y + 1, 40, 1, '#c4ccd1'); }
  R(218, 72, 42, 1, '#b9c2c8'); R(239, 73, 1, 4, '#9aa5ad');
  R(213, 90, 53, 2, '#e6eaec'); R(213, 92, 53, 1, '#b8c0c5');
  if (cactus) box(249, 85, 6, 6, '#b5653a'); if (cactus) { R(251, 80, 2, 6, '#6f7f4e'); R(250, 82, 1, 2, '#6f7f4e'); R(253, 81, 1, 2, '#6f7f4e'); }
}

export function drawFloor() {
  const fh = WH - G.base, img = bx.createImageData(WW, fh), d = img.data, hr = rng(3);
  const KA = [140, 152, 164], KB = [124, 136, 150], CA = [152, 160, 150], CB = [143, 151, 141], IA = [98, 112, 130], IB = [91, 104, 122];
  for (let yy = 0; yy < fh; yy++) {
    const dz = G.base + yy - 20, v = 1900 / dz;
    for (let x = 0; x < WW; x++) {
      let base, speck = 0.03;
      if (x < 300) base = ((Math.floor((x - 150) * 8 / dz) + Math.floor(v)) & 1) ? KA : KB;
      else if (x < 520) base = (Math.floor(v * 0.7) & 1) ? CA : CB;
      else { base = ((Math.floor((x - 712) * 16 / dz) + Math.floor(v * 2)) & 1) ? IA : IB; speck = 0.14; }
      let k = 1 - Math.max(0, 1 - yy / 7) * 0.22;
      if (yy >= 9 && yy < 13 && x >= 14 && x < 212) k *= 0.8;
      if ((x >= 296 && x < 304) || (x >= 516 && x < 524)) k *= 0.86;
      if (hr() < speck) k *= 0.93;
      const o = (yy * WW + x) * 4;
      d[o] = base[0] * k; d[o + 1] = base[1] * k; d[o + 2] = base[2] * k; d[o + 3] = 255;
    }
  }
  bx.putImageData(img, 0, G.base);
}

export function corridorAndIT(ph) {
  R(304, G.ceil, 212, G.base - G.ceil, '#c7ced6'); R(304, G.ceil, 212, 2, '#a7b0ba'); R(304, G.base - 2, 212, 2, '#98a1ab');
  R(524, G.ceil, WW - 524, G.base - G.ceil, '#cad5cd'); R(524, G.ceil, WW - 524, 2, '#a9b4ac'); R(524, G.base - 2, WW - 524, 2, '#99a49c');
  for (const px of [296, 516]) { R(px, G.ceil, 8, G.base - G.ceil, '#a3abb5'); R(px, G.ceil, 1, G.base - G.ceil, INK); R(px + 7, G.ceil, 1, G.base - G.ceil, INK); R(px + 1, G.base - 3, 6, 3, '#8a929c'); }
  box(526, 55, 13, 8, '#2f5f9e'); text3(bx, 'IT', 529, 56, '#eaf2ff');
  // elevator: frame and shaft; doors and cabin are live
  box(315, 61, 36, 51, '#9aa4ae'); R(318, 64, 30, 48, '#1d2230');
  box(323, 53, 20, 7, '#1a1e26');
  box(353, 84, 5, 9, '#c9cfd6'); R(354, 86, 3, 2, '#9aa3ad'); R(354, 89, 3, 2, '#9aa3ad');
  // noticeboard
  box(362, 70, 31, 22, '#b88b5a'); R(363, 71, 29, 1, '#d2a774');
  box(365, 73, 7, 8, '#f6e27a'); box(374, 72, 8, 9, '#f4f4ef'); box(384, 74, 7, 7, '#f08fb8'); box(367, 83, 9, 6, '#bfe3ff'); box(379, 83, 11, 7, '#f4f4ef');
  for (const [x, y, w] of [[366, 75, 5], [366, 77, 4], [375, 74, 6], [375, 76, 5], [375, 78, 6], [380, 85, 8], [380, 87, 6]]) R(x, y, w, 1, '#8a8f99');
  for (const [x, y, c] of [[368, 72, '#d94141'], [377, 71, '#3b82c4'], [387, 73, '#2f9e5b'], [371, 82, '#f2c230'], [384, 82, '#d94141']]) R(x, y, 1, 1, c);
  // poster above the printer
  box(397, 53, 35, 13, '#28365a'); text3(bx, tx('sign.synergy'), 399, 57, '#f6d98a');
  // printer on the floor
  box(398, 90, 31, 31, '#d9dde2'); R(399, 91, 29, 4, '#b9c0c7'); R(399, 95, 29, 1, '#8f98a2');
  R(401, 98, 10, 5, '#2a3039'); R(415, 100, 12, 2, '#8f98a2');
  R(400, 106, 27, 1, '#b0b8bf'); R(400, 113, 27, 1, '#b0b8bf'); R(410, 109, 6, 1, '#7d8792'); R(410, 116, 6, 1, '#7d8792');
  R(398, 120, 31, 2, '#2f3b44');
  // water cooler
  box(436, 98, 15, 23, '#d9dde2'); R(437, 99, 13, 2, '#b9c0c7'); R(440, 104, 2, 2, '#3b82c4'); R(445, 104, 2, 2, '#d94141');
  box(438, 82, 11, 17, '#9fd3ef'); R(439, 83, 9, 4, '#c9e8f7'); R(441, 79, 5, 4, '#3b82c4');
  R(452, 101, 3, 6, '#e9ecef');
  // stairwell door and its exit sign
  box(458, 64, 30, 48, '#9aa4ae'); box(461, 67, 24, 45, '#7f9a8c'); R(463, 69, 20, 41, '#8fab9c'); R(480, 89, 3, 2, '#c9cfd6'); box(468, 72, 10, 9, '#c9e8f7');
  box(463, 55, 19, 7, '#2f9e5b'); text3(bx, 'EXIT', 465, 56, '#eafff1');
  // lamp housings
  for (const x of [380, 570, 740]) { R(x, 44, 64, 2, '#5c6474'); R(x + 4, 46, 56, 1, '#9aa3ad'); }
  // IT: whiteboard, ticket screen, filing cabinet, window, rack, coat stand
  box(534, 63, 52, 28, '#f4f6f7'); R(535, 90, 50, 2, '#9aa3ad');
  text3(bx, 'SRV', 538, 67, '#3b6ea8'); R(537, 66, 14, 1, '#3b6ea8'); R(537, 72, 14, 1, '#3b6ea8'); R(537, 66, 1, 7, '#3b6ea8'); R(550, 66, 1, 7, '#3b6ea8');
  R(552, 69, 8, 1, '#3b6ea8'); R(558, 68, 1, 3, '#3b6ea8'); text3(bx, tx('sign.wifi'), 562, 67, '#3b6ea8');
  text3(bx, tx('sign.hands_off'), 538, 80, '#d94141'); R(538, 86, 40, 1, '#d94141');
  box(592, 58, 36, 15, '#1a1e26');
  box(652, 61, 52, 19, '#f6f1e4'); R(653, 62, 50, 1, '#ffffff'); text3(bx, tx('sign.no_coffee'), 656, 64, '#7a3b2a'); text3(bx, tx('sign.no_support'), 654, 71, '#d94141');
  box(711, 60, 17, 20, '#f4f4ef'); R(712, 61, 15, 7, '#d94141'); { const m = tx(`sign.month.${monthNow() ?? env.month}`); text3(bx, m, 712 + Math.floor((16 - signWidth(m)) / 2), 62, '#ffffff'); }
  for (let i = 0; i < 12; i++) R(715 + (i % 4) * 3, 70 + Math.floor(i / 4) * 3, 1, 1, '#8a8f99');
  R(717, 73, 3, 1, '#d94141'); R(716, 72, 1, 3, '#d94141'); R(720, 72, 1, 3, '#d94141'); R(717, 75, 3, 1, '#d94141');
  R(600, G.base - 3, 246, 1, '#3a4250');
  box(742, 92, 15, 29, '#a7b0b8'); R(743, 100, 13, 1, '#8a939c'); R(743, 109, 13, 1, '#8a939c'); R(748, 95, 3, 1, '#6d7680'); R(748, 104, 3, 1, '#6d7680'); R(748, 113, 3, 1, '#6d7680');
  box(743, 85, 4, 8, '#d94141'); box(747, 85, 4, 8, '#3b82c4'); box(751, 86, 4, 7, '#f2c230');
  bx.save(); bx.translate(544, 0); drawWindow(ph, false, 544); bx.restore();
  R(826, 68, 2, 52, '#6b4a2f'); R(822, 68, 10, 2, '#6b4a2f'); R(823, 118, 8, 2, '#4a311d');
  box(846, 70, 28, 51, '#22262e'); R(848, 72, 24, 1, '#3a404c');
  for (let y = 76; y < 116; y += 6) { R(849, y, 22, 4, '#2c313b'); R(850, y + 1, 12, 1, '#4a5263'); }
  R(846, 119, 28, 2, '#111317');
  grid0(PLANT, PLANT_PAL, 882, 104);
}

// The IT floor's toilet, beside the kitchen where the pipes are: the house had
// one on the ground floor and nobody up here ever went (the second play test).
// Only in the game (src/embed.js sets it before the first picture), so that the
// director page goes on showing the floor the old pages are held against; the
// little tree makes room for the door and stands by the lift then.
export const WC = { on: false, x: 271 };
export function drawWc() {
  const { x } = WC;
  box(x, 66, 18, 46, '#9aa4ae'); box(x + 2, 68, 14, 44, '#c9cfd6'); R(x + 4, 70, 10, 40, '#d6dadd'); R(x + 5, 106, 8, 3, '#b3bcc6');
  box(x + 2, 55, 14, 9, '#28365a'); text3(bx, 'WC', x + 4, 57, '#f4f4ef');
}

export function decoration() {
  // December: a garland along the ceiling edge (its bulbs are live), a small tree by the stairs
  for (let x = 2; x < WW; x += 2) R(x, 45 + Math.round(Math.sin(x / 9) * 1.2 + 1), 1, 1, '#2f6b3a');
  const treeX = WC.on ? 310 : 280, treeY = 121;
  R(treeX - 1, treeY - 3, 3, 3, '#6b4a2f');
  for (let i = 0; i < 6; i++) { const w = 3 + i * 2; R(treeX - Math.floor(w / 2), treeY - 20 + i * 3, w, 3, i % 2 ? '#2f6b3a' : '#3f8a4a'); }
  R(treeX, treeY - 22, 1, 2, '#f2c230'); R(treeX - 1, treeY - 21, 3, 1, '#f2c230');
}

export function drawBackground(time) {
  const ph = phase(time);
  PANES.length = 0;
  drawFloor();
  // the floor above: its lower part, its slab, our ceiling void
  R(0, 0, WW, 18, '#a9b5c4'); R(0, 15, WW, 3, '#8794a5');
  for (const [x0, x1] of [[28, 84], [196, 252]]) { R(x0, 3, x1 - x0, 3, '#7a6a58'); R(x0 + 2, 6, 2, 10, '#4b5260'); R(x1 - 4, 6, 2, 10, '#4b5260'); R(x0 + 6, 6, x1 - x0 - 12, 5, '#8e9bab'); }
  R(110, 9, 10, 2, '#2f3542'); R(114, 11, 2, 4, '#2f3542'); R(110, 15, 10, 1, '#2f3542');
  box(144, 6, 8, 10, '#b5653a'); R(145, 1, 6, 5, '#3f9a63');
  R(0, 18, WW, 8, '#7d828c');
  for (let x = -8; x < WW; x += 5) for (let i = 0; i < 6; i++) R(x + i, 19 + i, 1, 1, '#6e737d');
  R(0, 18, WW, 1, '#5d626c'); R(0, 25, WW, 1, '#5d626c');
  R(0, 26, WW, 14, '#1c2131');
  R(0, 28, WW, 7, '#59616f'); R(0, 28, WW, 1, '#6f7886'); R(0, 34, WW, 1, '#454c59');
  for (let x = 18; x < WW; x += 40) R(x, 28, 1, 7, '#3e4552');
  R(0, 37, WW, 1, '#3b4250'); for (let x = 0; x < WW; x += 7) R(x, 36, 3, 1, ['#d9534f', '#f2c230', '#3b82c4'][(x / 7) % 3 | 0]);
  R(0, 38, WW, 1, '#a33a3a'); for (let x = 30; x < WW; x += 60) R(x, 38, 1, 3, '#a33a3a');
  R(0, 40, WW, 4, '#d9dde0'); for (let x = 0; x < WW; x += 20) R(x, 40, 1, 4, '#b8bec4'); R(0, 43, WW, 1, '#aab1b8');
  for (const [x0, x1] of [[330, 386], [560, 616], [700, 756], [820, 876]]) { R(x0, 3, x1 - x0, 3, '#7a6a58'); R(x0 + 2, 6, 2, 10, '#4b5260'); R(x1 - 4, 6, 2, 10, '#4b5260'); R(x0 + 6, 6, x1 - x0 - 12, 5, '#8e9bab'); }
  // walls
  R(0, G.ceil, WW, G.base - G.ceil, '#cdd6c9'); R(0, G.ceil, WW, 2, '#aab4a6'); R(0, G.base - 2, WW, 2, '#9aa596');
  R(0, G.ceil, 7, G.base - G.ceil, '#b3beae'); R(7, G.ceil, 1, G.base - G.ceil, '#a1ac9c');
  for (let y = 80; y < G.top; y++) for (let x = 36; x < 212; x++) R(x, y, 1, 1, (y - 80) % 5 === 4 || (x - 36 + ((Math.floor((y - 80) / 5) & 1) * 2)) % 5 === 4 ? '#c3cbcf' : '#e2e7e9');
  for (const [x0, x1] of [[38, 100], [150, 212]]) {
    box(x0, 62, x1 - x0, 18, '#6d8c95'); R(x0 + 1, 77, x1 - x0 - 2, 2, '#55727b');
    for (let x = x0 + 20; x < x1 - 4; x += 20) R(x, 63, 1, 16, '#4c6870');
    for (let x = x0 + 8; x < x1 - 4; x += 20) R(x, 75, 3, 1, '#c9d0d5');
  }
  for (let a = 0; a < 36; a++) { const ang = a / 36 * Math.PI * 2; R(Math.round(125 + Math.cos(ang) * 6), Math.round(55 + Math.sin(ang) * 6), 1, 1, INK); }
  for (let y = -5; y <= 5; y++) for (let x = -5; x <= 5; x++) if (x * x + y * y <= 27) R(125 + x, 55 + y, 1, 1, '#f4f4ef');
  for (let i = 0; i < 4; i++) { const ang = i / 4 * Math.PI * 2; R(Math.round(125 + Math.cos(ang) * 4), Math.round(55 + Math.sin(ang) * 4), 1, 1, '#8a929a'); }
  box(111, 66, 28, 11, '#f4efe1'); R(116, 65, 3, 2, '#e9d98a'); R(131, 65, 3, 2, '#e9d98a');
  text3(bx, tx('sign.coffee'), 114, 69, '#7a3b2a');
  // fridge
  box(16, 80, 21, 41, '#e6eaed'); R(34, 81, 2, 39, '#c8d0d6'); R(17, 81, 17, 1, '#f7f9fa');
  R(17, 92, 19, 1, INK); R(17, 93, 19, 1, '#c8d0d6');
  R(31, 84, 2, 6, '#8e9aa3'); R(31, 96, 2, 12, '#8e9aa3');
  box(19, 97, 6, 7, '#f6e27a'); R(20, 99, 4, 1, '#9a8a3a'); R(20, 101, 3, 1, '#9a8a3a');
  box(24, 106, 7, 6, '#f4f4ef'); R(25, 107, 5, 4, '#e8a35c'); R(26, 108, 2, 2, '#5a4030');
  R(21, 95, 2, 2, '#e04b4b'); R(27, 103, 2, 2, '#3b82c4'); R(20, 84, 2, 2, '#4caf6a'); R(26, 87, 2, 2, '#f2c230');
  box(18, 74, 15, 7, '#b88b5a'); R(19, 76, 13, 1, '#9a7046');
  // counter
  R(36, G.top, 176, 4, '#d8d0bf'); R(36, G.front - 1, 176, 1, '#b5ab98'); R(36, G.top - 1, 176, 1, INK);
  box(36, G.front, 176, G.kick - G.front + 1, '#5d7c86'); R(36, G.kick, 176, 2, '#2f3b44');
  for (let x = 60; x < 210; x += 24) R(x, G.front + 1, 1, G.kick - G.front - 1, '#46616a');
  for (let x = 45; x < 210; x += 24) R(x, G.front + 2, 3, 1, '#c9d0d5');
  // sink, faucet, mugs, sponge
  R(46, G.top, 28, 2, '#8f9aa3'); R(48, G.top + 1, 24, 1, '#6f7a84');
  R(59, 97, 2, 8, '#aeb8c0'); R(59, 96, 6, 2, '#aeb8c0'); R(64, 97, 1, 2, '#aeb8c0'); R(58, 96, 1, 9, INK); R(58, 95, 8, 1, INK);
  box(76, 100, 5, 5, '#d9534f'); box(81, 101, 4, 4, '#f1f1ea'); box(78, 96, 5, 5, '#4a8fd1');
  R(68, 102, 5, 3, '#c9d64a'); R(68, 104, 5, 1, '#5b9a3a');
  // coffee machine; its back panel leans beside it
  box(106, 85, 22, 20, '#2c313c'); R(107, 86, 20, 1, '#3e4555');
  box(108, 87, 19, 9, '#0f1a14');
  for (const [x, c] of [[110, '#e05b4b'], [115, '#e9c46a'], [120, '#5fb38a']]) { R(x, 97, 3, 1, c); R(x, 98, 3, 1, '#1b1f27'); }
  R(111, 99, 13, 5, '#161a22'); R(116, 99, 3, 1, '#9aa3ad');
  R(109, 103, 17, 1, '#9aa3ad'); R(109, 104, 17, 1, '#6d7680');
  box(114, 100, 5, 4, '#f1f1ea');
  box(130, 89, 6, 16, '#4a5263'); R(131, 90, 1, 1, '#9aa3ad'); R(134, 90, 1, 1, '#9aa3ad'); R(131, 103, 1, 1, '#9aa3ad'); R(134, 103, 1, 1, '#9aa3ad');
  // raspberry pi, socket
  box(137, 101, 11, 4, '#2f8f4e'); R(139, 102, 2, 2, '#1a1d22'); R(142, 102, 2, 1, '#1a1d22'); R(144, 102, 2, 2, '#c0c6cc');
  box(192, 96, 6, 6, '#f4f4ef'); R(194, 98, 1, 1, INK); R(196, 98, 1, 1, INK);
  // microwave
  box(156, 94, 34, 11, '#d4d9dc'); box(158, 95, 11, 9, '#2a3039'); R(159, 96, 4, 1, '#4a5463');
  R(170, 95, 19, 9, '#c3c9cd'); R(170, 95, 19, 6, '#0d1611'); R(173, 102, 2, 1, '#9aa3ad'); R(178, 102, 2, 1, '#9aa3ad');
  drawWindow(ph);
  corridorAndIT(ph);
  // lamp housing (the tube is live)
  R(118, 44, 64, 2, '#5c6474'); R(122, 46, 56, 1, '#9aa3ad');
  // bin by the counter end, plant by the door
  box(212, 108, 11, 13, '#5a6470'); R(213, 109, 9, 1, '#7b8693');
  R(213, 105, 4, 4, '#e9dcc3'); R(216, 104, 3, 5, '#d9534f'); R(218, 106, 4, 3, '#f1f1ea');

  if (WC.on) drawWc();
  if (env.deco) decoration(); else if (!WC.on) grid0(PLANT, PLANT_PAL, 264, 104);
  IT_GLASS.splice(0, IT_GLASS.length, ...takePanes());
}
export function grid0(g, pal, left, top) {
  for (let r = 0; r < g.length; r++) for (let i = 0; i < g[r].length; i++) { const col = pal[g[r][i]]; if (col) R(left + i, top + r, 1, 1, col); }
}
