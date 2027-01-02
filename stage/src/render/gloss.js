import { drawnRooms } from '../sim/places.js';
import { drawInto, lx } from '../art/sprites.js';
import { depthOf, drawChar } from '../art/figures.js';

// Light on the picture: a floor that shines gives back the wall and whoever
// stands on it, and what is bright spills a little over its edges. Both at
// the subtle setting the operator chose (15.12.2026). In the game only
// (src/embed.js): the recorded pages are held against a house without them.
export const GLOSS = { on: false, floor: 0.17, bloom: 0.38 };

// tiles, stone and lino; carpet, planks and concrete give nothing back
export const SHINY = { og5: ['ceo'], og4: ['corridor'], og3: ['corridor'], og2: ['kitchen', 'corridor'], og1: ['marketing', 'corridor'], eg: ['canteen', 'reception'], ug: ['server'] };
// where the wall meets the floor, how far up it is given back, and how far
// down the floor reaches
const WALL_FOOT = 113, DEEP = 46, FLOOR_DEEP = 74;
// What the wall gives back is copied off it ten times a second and not in every
// picture: each copy has the whole canvas under it set aside first, and the
// reflections were a fifth of what the stage costs (22.12.2026). Whoever
// walks over the floor is given back in every picture, as before.
export const STRIP = { every: 0.1 };
const strips = new Map();

function stripOf(key, a, w, t, dx, dy) {
  let q = strips.get(key);
  if (!q) {
    const c = document.createElement('canvas'), x = c.getContext('2d'), fades = x.createLinearGradient(0, 0, 0, DEEP);
    c.width = w; c.height = DEEP;
    for (let k = 0; k <= 4; k++) fades.addColorStop(k / 4, `rgba(0,0,0,${(1 - k / 4) ** 1.3})`);
    // each a little later than the last, so that they do not all fall into one picture
    strips.set(key, q = { c, x, fades, at: -Infinity, every: STRIP.every * (1 + strips.size * 0.07) });
  }
  // not looked at for a while, or the clock set back: afresh at once
  if (t - q.at < (STRIP.every && q.every) && t >= q.at) return q.c;
  q.at = t;
  q.x.setTransform(1, 0, 0, -1, 0, DEEP); q.x.globalCompositeOperation = 'copy';
  q.x.drawImage(lx.canvas, a - dx, WALL_FOOT - DEEP + dy, w, DEEP, 0, 0, w, DEEP);
  q.x.setTransform(1, 0, 0, 1, 0, 0); q.x.globalCompositeOperation = 'destination-in';
  q.x.fillStyle = q.fades; q.x.fillRect(0, 0, w, DEEP);
  return q.c;
}

// Whoever stands there is given back from the soles up, and less the further
// down the floor it lies. Up to 8.2 a figure was turned over as strong at the
// hair as at the shoes, and since a head is the largest and lightest of it,
// pale heads hung in the kitchen's tiles (01.01.2027). Everybody is painted
// once, as before, side by side into a strip of cells, the strip is faded in
// one go, and each cell is put down under its owner.
export const CELL = { w: 64, h: 28 }, FADES = [[0, 1], [0.25, 0.82], [0.5, 0.5], [0.75, 0.18], [1, 0]];
const MIRROR = { c: null, x: null, goes: null, for: 0 };
function mirrored(people, t) {
  const m = MIRROR, wide = CELL.w * people.length;
  if (!m.c) { m.c = document.createElement('canvas'); m.x = m.c.getContext('2d'); }
  if (m.for < wide) {
    // (a canvas made wider is empty, and its gradient is a new one's)
    m.for = m.c.width = wide; m.c.height = CELL.h; m.goes = m.x.createLinearGradient(0, 0, 0, CELL.h);
    for (const [k, left] of FADES) m.goes.addColorStop(k, `rgba(0,0,0,${1 - left})`);
  } else m.x.clearRect(0, 0, wide, CELL.h);
  const was = lx; drawInto(m.x);
  try {
    people.forEach((p, i) => {
      m.x.save(); m.x.beginPath(); m.x.rect(i * CELL.w, 0, CELL.w, CELL.h); m.x.clip();
      m.x.translate(i * CELL.w + CELL.w / 2 - Math.round(p.x), Math.round(depthOf(p)) + 1); m.x.scale(1, -1); drawChar(p, t); m.x.restore();
    });
  } finally { drawInto(was); }
  m.x.save(); m.x.globalCompositeOperation = 'destination-out'; m.x.fillStyle = m.goes; m.x.fillRect(0, 0, wide, CELL.h); m.x.restore();
  return m.c;
}

/** The floor `f` as it has been painted so far, wall and furniture's backs,
 *  turned over onto its shining rooms, and `people` who stand there. `dx`,
 *  `dy`: where the floor's own numbers begin on the canvas. */
export function glossFloor(f, people, t, dx = 0, dy = 0) {
  if (!GLOSS.on) return;
  for (const [room, a, b] of drawnRooms(f)) {
    if (!SHINY[f]?.includes(room)) continue;
    const w = b - a;
    const strip = stripOf(`${f} ${room}`, a, w, t, dx, dy);
    lx.save(); lx.beginPath(); lx.rect(a, WALL_FOOT, w, FLOOR_DEEP); lx.clip();
    lx.globalAlpha = GLOSS.floor; lx.drawImage(strip, 0, 0, w, DEEP, a, WALL_FOOT, w, DEEP);
    const there = people.filter(p => p.visible && p.x >= a - 12 && p.x <= b + 12);
    if (there.length) {
      const feet = mirrored(there, t);
      lx.globalAlpha = GLOSS.floor * 1.5;
      there.forEach((p, k) => lx.drawImage(feet, k * CELL.w, 0, CELL.w, CELL.h, Math.round(p.x) - CELL.w / 2, Math.round(depthOf(p)) + 1, CELL.w, CELL.h));
    }
    lx.restore();
  }
}
/** Whoever is on their feet: a chair and its desk stand in the way. */
export const onFeet = p => p.visible && !p.sit && !p.inElev && !p.upstairs && !p.wc;

// The glow goes onto the world while it is still small: taken from its own
// pixels and laid on before the picture is blown up to the window. Laid over
// the finished picture it cost 5 ms a frame at 4K and a third more time
// without a graphics card (15.12.2026).
export const GLOW_WIDE = 400;
const LEVELS = [1, 2, 4, 8].map(k => ({ k, c: null, x: null }));
/** What is bright in `src` (`from`: its x, y, w, h there) glows on `x2`,
 *  where the same piece of the world lies `w` by `h` from the corner. */
export function bloom(x2, w, h, src, from) {
  if (!GLOSS.on || w < 1 || h < 1) return;
  for (const l of LEVELS) {
    if (!l.c) { l.c = document.createElement('canvas'); l.x = l.c.getContext('2d'); }
    const lw = Math.ceil(GLOW_WIDE / l.k), lh = Math.max(1, Math.ceil(GLOW_WIDE * h / w / l.k));
    if (l.c.width !== lw || l.c.height !== lh) { l.c.width = lw; l.c.height = lh; }
    l.x.imageSmoothingEnabled = true;
  }
  const { c, x } = LEVELS[0];
  x.globalCompositeOperation = 'copy'; x.drawImage(src, ...from, 0, 0, c.width, c.height);
  // multiplied by itself three times over: only what is bright is left
  x.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 3; i++) x.drawImage(c, 0, 0);
  for (let i = 1; i < LEVELS.length; i++) { const l = LEVELS[i]; l.x.globalCompositeOperation = 'copy'; l.x.drawImage(LEVELS[i - 1].c, 0, 0, l.c.width, l.c.height); }
  for (let i = LEVELS.length - 1; i > 1; i--) {
    const l = LEVELS[i - 1];
    l.x.globalCompositeOperation = 'source-over'; l.x.globalAlpha = 0.5; l.x.drawImage(LEVELS[i].c, 0, 0, l.c.width, l.c.height); l.x.globalAlpha = 1;
  }
  const smooth = x2.imageSmoothingEnabled;
  x2.imageSmoothingEnabled = true; x2.globalCompositeOperation = 'lighter'; x2.globalAlpha = GLOSS.bloom;
  x2.drawImage(LEVELS[1].c, 0, 0, w, h);
  x2.globalAlpha = 1; x2.globalCompositeOperation = 'source-over'; x2.imageSmoothingEnabled = smooth;
}
