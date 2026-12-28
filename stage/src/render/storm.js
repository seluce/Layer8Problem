import { rng } from '../core/util.js';
import { WW } from '../sim/world.js';
import { FLOORS, ROOMS, STREET_Y, X_LEFT, X_RIGHT, Y_BOTTOM, Y_TOP, drawnRooms, floorOfY, worldY } from '../sim/places.js';
import { env } from '../sim/state.js';
import { STORM, boltLight, darkIn, flashLight, outage, stormOn } from '../sim/storm.js';
import { drawBackground, CUT, IT_GLASS } from '../art/rooms.js';
import { GLASS, drawHouse, house } from '../art/building.js';
import { STOREYS } from '../art/floors.js';
import { lrect } from '../art/furniture.js';
import { MAST } from './roof.js';

// The thunderstorm in the picture (sim/storm.js says when and how bright). The
// darker sky, the darker town and the clouds are painted with the house
// (art/rooms.js skyOf); here is what lasts a blink: the flash in the clouds,
// the bolt, the light it throws into the rooms, and the dark after a strike.
//
// THE SKY IS CUT OUT, NOT REPAINTED. Painting the house takes some fifty
// milliseconds, far too long for a flash. So the house is painted once more
// as a storm draws up, with holes where sky is seen (CUT), and what is left
// open makes a sheet of the sky alone: behind the town, the window frames, the
// cactus on the sill and the lift's rails. A flash is that sheet put over the
// painted house, a bolt is painted once and trimmed by it, and both cost one
// call a picture. The sheets are let go with the storm.
//
// In the game only: the house asks for all of it through hooks, which
// src/embed.js sets.

const sheet = () => { const c = document.createElement('canvas'); c.width = X_RIGHT - X_LEFT; c.height = Y_BOTTOM - Y_TOP; return c; };
let sky = null, bolt = null, cutFor = null, boltOf = 0;
/** Before the house is painted again: `look` is what its picture hangs on but
 *  for the storm's own steps, which move nothing. */
export function stormCut(look) {
  if (!stormOn()) { sky = bolt = cutFor = null; return; }
  if (cutFor === look) return;
  cutFor = look; boltOf = 0;
  CUT.on = true;
  try { drawBackground(env.time); drawHouse(env.time); } finally { CUT.on = false; }
  sky ??= sheet(); bolt ??= sheet();
  const g = sky.getContext('2d');
  // what a flash divides by: the clouds come out brighter than the sky
  g.globalCompositeOperation = 'source-over'; g.fillStyle = '#757b92'; g.fillRect(0, 0, sky.width, sky.height);
  g.globalCompositeOperation = 'destination-out'; g.drawImage(house, 0, 0);
}
/** Belongs to the key the house is painted by. */
export const stormKey = () => STORM.step || '';

// ---------- the bolt ----------
/** Where the bolts come down behind the house: mostly past the IT floor's two
 *  windows, where the player looks from. */
const FALLS_AT = [783, 239, 783, 560, 239, 860, 420, 783, 120, 660];
/** The pixels of a bolt through `points`, top to bottom: [x, y, width]. */
export function boltPixels(points, seed, branches) {
  const r = rng(seed), px = [];
  const arm = (x, y, tx, ty, w, deep) => {
    while (y < ty) {
      const n = Math.min(ty - y, 3 + Math.floor(r() * 7)), dx = Math.round((tx - x) / (ty - y) * n + (ty - y > 12 ? (r() - 0.5) * 9 : 0));
      for (let i = 0; i <= n; i++) px.push([Math.round(x + dx * i / n), y + i, w]);
      x += dx; y += n;
      if (deep < 2 && r() < branches) arm(x, y, x + (r() - 0.5) * 130, Math.min(ty, y + 20 + r() * 55), 1, deep + 1);
    }
  };
  for (let i = 1; i < points.length; i++) arm(...points[i - 1], ...points[i], 2, 0);
  return px;
}
function paintBolt(f) {
  boltOf = f.n;
  const g = bolt.getContext('2d'), r = rng(f.n * 7919 + Math.round(STORM.from) * 31), wide = () => (r() - 0.5) * 90;
  const px = f.kind === 'strike'
    ? boltPixels([[MAST.x - 40 + r() * 30, Y_TOP], [MAST.x, worldY('roof', MAST.tip)]], f.n + 5, 0.24)
    : (at => boltPixels([[at + wide(), Y_TOP], [at + (r() - 0.5) * 22, worldY('og2', 77)], [at + wide(), STREET_Y - 92]], f.n + 11, 0.07))(FALLS_AT[Math.floor(r() * FALLS_AT.length)]);
  g.globalCompositeOperation = 'source-over'; g.clearRect(0, 0, bolt.width, bolt.height);
  const put = (dx, w, col) => { g.fillStyle = col; for (const [x, y, own] of px) g.fillRect(x - X_LEFT - dx, y - Y_TOP, own + w, 1); };
  put(4, 8, 'rgba(232,226,255,0.05)'); put(2, 4, 'rgba(224,218,255,0.14)'); put(1, 1, 'rgba(214,206,255,0.7)'); put(0, 0, '#ffffff');
  g.globalCompositeOperation = 'destination-in'; g.drawImage(sky, 0, 0);
}

/** The flash in the sky, over the painted house and under everything else: a
 *  stretch of it, from (sx, sy) on the house's canvas to (dx, dy) on `g`. */
export function stormSky(g, sx, sy, w, h, dx, dy) {
  const light = flashLight();
  if (!light || !sky) return;
  g.save();
  g.globalCompositeOperation = 'color-dodge'; g.globalAlpha = light; g.drawImage(sky, sx, sy, w, h, dx, dy, w, h);
  const seen = boltLight();
  if (seen) {
    if (boltOf !== STORM.flash.n) paintBolt(STORM.flash);
    g.globalCompositeOperation = 'source-over'; g.globalAlpha = seen; g.drawImage(bolt, sx, sy, w, h, dx, dy, w, h);
  }
  g.restore();
}

// ---------- its light in the house ----------
const panesOn = f => (f === 'og2' ? IT_GLASS : GLASS[f] ?? []).filter(q => !q.open);
/** What stands under the open sky, where the light falls on everything. */
const OPEN = { roof: [[X_LEFT, X_RIGHT]], eg: [[ROOMS.eg.find(r => r[0] === 'parking')[1], X_RIGHT]] };
/** Laid over the finished picture (render/live.js), where it only adds: a
 *  beam from each window down to the floor, and the roof and the car park lit
 *  as a whole. `g` in the output's pixels, `at` from world to there. */
export function stormLight(g, v, at, floors) {
  const light = flashLight() * (STORM.flash?.kind === 'strike' ? 0.36 : 0.28);
  if (!light) return;
  g.save(); g.globalCompositeOperation = 'lighter';
  for (const f of floors) {
    for (const [a, b] of OPEN[f] ?? []) {
      const [x0, y0] = at(a, worldY(f, f === 'roof' ? -60 : 44), v), [x1, y1] = at(b, worldY(f, 190), v);
      g.fillStyle = `rgba(150,168,230,${light * 0.42})`; g.fillRect(x0, y0, x1 - x0, y1 - y0);
    }
    for (const q of panesOn(f)) {
      if (q.x1 < v.x0 - 12 || q.x0 > v.x0 + v.vw + 12) continue;
      const P = [[q.x0, q.top], [q.x1, q.top], [q.x1, q.bottom], [q.x1 + 10, 186], [q.x0 - 10, 186], [q.x0, q.bottom]].map(([x, y]) => at(x, worldY(f, y), v));
      const fall = g.createLinearGradient(0, P[0][1], 0, P[3][1]);
      fall.addColorStop(0, `rgba(196,208,255,${light * 0.35})`); fall.addColorStop(0.35, `rgba(186,200,255,${light})`); fall.addColorStop(1, `rgba(170,188,255,${light * 0.18})`);
      g.fillStyle = fall; g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.fill();
    }
  }
  g.fillStyle = `rgba(150,168,230,${light * 0.12})`; g.fillRect(0, 0, g.canvas.width, g.canvas.height);
  g.restore();
}

// ---------- the dark after a strike ----------
/** How much light is gone where nothing glows; the car park has the day. */
export const OUT_DARK = 0.66;
const UP = f => FLOORS.length - 1 - FLOORS.indexOf(f);
const roomsOf = f => drawnRooms(f).map(([id, a, b], i) => [id, a, b, i]);
/** Whether a room's lamps are out just now. */
export const stormLampsOut = (f, room) => { if (outage() === null) return false; const i = drawnRooms(f).findIndex(r => r[0] === room); return i >= 0 && darkIn(UP(f), i) > 0.5; };
/** The dark over each room that has none of its lamps, through `fill(x0, y0,
 *  x1, y1, how)` in the world's numbers. */
export function stormDark(floors, fill) {
  if (outage() === null) return;
  for (const f of floors) {
    if (f === 'roof') continue;
    for (const [id, a, b, i] of roomsOf(f)) {
      const dark = darkIn(UP(f), i) * (id === 'parking' ? 0.06 : OUT_DARK);
      if (dark) fill(a, worldY(f, 18), b, worldY(f, 190), dark);
    }
  }
}
/** And what glows there all the same: the way out, the screens somebody left
 *  on, and the day in the windows. Lights as render/live.js has them. */
const SCREENS = { desk: [23, -26], standdesk: [17, -38] };
export function stormGlow(floors) {
  if (outage() === null) return [];
  const L = [];
  for (const f of floors) {
    if (f === 'roof') continue;
    const rooms = roomsOf(f), dark = x => { const r = rooms.find(([, a, b]) => x >= a && x < b); return r ? darkIn(UP(f), r[3]) : 0; };
    const add = (x, y, l) => { const k = dark(x); if (k > 0) L.push({ x, y: worldY(f, y), ...l, cut: l.cut * k, glow: l.glow * k }); };
    add(472, 58, { r: 34, cut: 0.62, glow: 0.24, c: '80,220,130' });
    for (const q of panesOn(f)) add((q.x0 + q.x1) / 2, (q.top + q.bottom) / 2, { r: 44, cut: 0.8, glow: 0.05, c: '190,205,240' });
    if (f !== 'og2') for (const it of STOREYS[f].items) if (SCREENS[it.k]) add(it.x + SCREENS[it.k][0], it.y + SCREENS[it.k][1], { r: 32, cut: 0.6, glow: 0.14, c: '150,190,255' });
  }
  return L;
}

// ---------- at the mast ----------
const SPARKS = Array.from({ length: 15 }, (_, i) => { const a = i * 2.399, s = 16 + (i * 37) % 26; return [Math.cos(a) * s, -Math.abs(Math.sin(a)) * s * 0.9 - 6, i % 3]; });
/** Sparks off GlobalCorp FM's mast when it is hit, among the roof's things. */
export function mastItems() {
  const age = outage();
  if (age === null || age > 1.6) return [];
  return [[998, () => {
    const { x, tip: y } = MAST;
    if (age < 0.4) { lrect(x - 2, y - 2, 5, 5, '#ffffff'); lrect(x - 5, y, 11, 1, '#fff3cf'); lrect(x, y - 5, 1, 11, '#fff3cf'); }
    for (const [vx, vy, k] of SPARKS) {
      const s = age * (0.8 + k * 0.15);
      if (s > 1.3) continue;
      lrect(Math.round(x + vx * s), Math.round(y + vy * s + 46 * s * s), s < 0.5 ? 2 : 1, 1, s < 0.4 ? '#fffbe0' : s < 0.85 ? '#ffc862' : '#c0602a');
    }
    // and a thread of smoke off the tip
    if (age > 0.5) for (let i = 0; i < 4; i++) { const k = (age - 0.5 + i * 0.25) % 1; lrect(Math.round(x + Math.sin((k + i) * 6) * 2), Math.round(y - 3 - k * 14), 2, 2, `rgba(150,158,176,${(0.5 * (1 - k)).toFixed(2)})`); }
  }]];
}
