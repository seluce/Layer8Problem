import { drawnRooms } from '../sim/places.js';
import { lx } from '../art/sprites.js';
import { drawChar } from '../art/figures.js';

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
let strip = null, sx = null, fades = null;

/** The floor `f` as it has been painted so far, wall and furniture's backs,
 *  turned over onto its shining rooms, and `people` who stand there. `dx`,
 *  `dy`: where the floor's own numbers begin on the canvas. */
export function glossFloor(f, people, t, dx = 0, dy = 0) {
  if (!GLOSS.on) return;
  for (const [room, a, b] of drawnRooms(f)) {
    if (!SHINY[f]?.includes(room)) continue;
    const w = b - a;
    if (!strip) { strip = document.createElement('canvas'); sx = strip.getContext('2d'); }
    if (strip.width < w) { strip.width = w; strip.height = DEEP; fades = null; }
    if (!fades) { fades = sx.createLinearGradient(0, 0, 0, DEEP); for (let k = 0; k <= 4; k++) fades.addColorStop(k / 4, `rgba(0,0,0,${(1 - k / 4) ** 1.3})`); }
    sx.setTransform(1, 0, 0, -1, 0, DEEP); sx.globalCompositeOperation = 'copy';
    sx.drawImage(lx.canvas, a - dx, WALL_FOOT - DEEP + dy, w, DEEP, 0, 0, w, DEEP);
    sx.setTransform(1, 0, 0, 1, 0, 0); sx.globalCompositeOperation = 'destination-in';
    sx.fillStyle = fades; sx.fillRect(0, 0, w, DEEP);
    lx.save(); lx.beginPath(); lx.rect(a, WALL_FOOT, w, FLOOR_DEEP); lx.clip();
    lx.globalAlpha = GLOSS.floor; lx.drawImage(strip, 0, 0, w, DEEP, a, WALL_FOOT, w, DEEP);
    lx.globalAlpha = GLOSS.floor * 1.1;
    for (const p of people) {
      if (p.x < a - 12 || p.x > b + 12) continue;
      const y = Math.round(p.y) + 1;
      lx.save(); lx.translate(0, 2 * y); lx.scale(1, -1); drawChar(p, t); lx.restore();
    }
    lx.restore();
  }
}
/** Whoever is on their feet: a chair and its desk stand in the way. */
export const onFeet = p => p.visible && !p.sit && !p.inElev && !p.upstairs && !p.wc;

// the picture at a quarter, an eighth and so on, each half of the one before
const LEVELS = [4, 8, 16, 32].map(k => ({ k, c: null, x: null }));
/** What is bright on `out` glows over it. */
export function bloom(ox, out) {
  if (!GLOSS.on) return;
  for (const l of LEVELS) {
    if (!l.c) { l.c = document.createElement('canvas'); l.x = l.c.getContext('2d'); }
    const w = Math.max(1, Math.ceil(out.width / l.k)), h = Math.max(1, Math.ceil(out.height / l.k));
    if (l.c.width !== w || l.c.height !== h) { l.c.width = w; l.c.height = h; }
    l.x.imageSmoothingEnabled = true;
  }
  const first = LEVELS[0], small = (l, from) => { l.x.globalCompositeOperation = 'copy'; l.x.drawImage(from, 0, 0, l.c.width, l.c.height); };
  small(first, out);
  // multiplied by itself three times over: only what is bright is left
  first.x.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 3; i++) first.x.drawImage(first.c, 0, 0);
  for (let i = 1; i < LEVELS.length; i++) small(LEVELS[i], LEVELS[i - 1].c);
  for (let i = LEVELS.length - 1; i > 1; i--) {
    const l = LEVELS[i - 1];
    l.x.globalCompositeOperation = 'source-over'; l.x.globalAlpha = 0.5; l.x.drawImage(LEVELS[i].c, 0, 0, l.c.width, l.c.height); l.x.globalAlpha = 1;
  }
  const smooth = ox.imageSmoothingEnabled;
  ox.imageSmoothingEnabled = true; ox.globalCompositeOperation = 'lighter'; ox.globalAlpha = GLOSS.bloom;
  ox.drawImage(LEVELS[1].c, 0, 0, out.width, out.height);
  ox.globalAlpha = 1; ox.globalCompositeOperation = 'source-over'; ox.imageSmoothingEnabled = smooth;
}
