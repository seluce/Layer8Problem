import { clock } from '../sim/state.js';
import { FLY, flyLeaves, flySeen } from '../sim/fly.js';
import { lrect } from '../art/furniture.js';
import { sash } from './finds.js';

// The fly in the picture (sim/fly.js): four pixels, wings in the air, and what
// a click finds of her. In the game only, through hooks src/embed.js sets.

/** The last places she has been at, for the thread she draws behind her. */
const TRAIL = { n: 9, pts: [], at: 0 };
export function drawFly(x, y, flies, beat) {
  lrect(x, y, 3, 2, '#14161d'); lrect(x + 3, y, 1, 1, '#a8382f');
  if (!flies) { lrect(x, y - 1, 2, 1, '#b9cbdb'); return; }
  if (beat) { lrect(x - 1, y - 2, 2, 2, '#cfe0ee'); lrect(x + 2, y - 2, 2, 2, '#e6f0f8'); } else { lrect(x - 1, y + 1, 2, 1, '#cfe0ee'); lrect(x + 2, y + 1, 2, 1, '#e6f0f8'); }
}
/** On floor `f`, as [depth, draw]. */
export function flyItems(f, t) {
  if (!flySeen(f)) return [];
  const items = [], flies = FLY.mode === 'air', x = Math.round(FLY.x) - 1, y = Math.round(FLY.y) - 1;
  if (flies && clock - TRAIL.at > 0.045) { TRAIL.at = clock; TRAIL.pts.push([x + 1, y + 1]); if (TRAIL.pts.length > TRAIL.n) TRAIL.pts.shift(); }
  if (!flies || Math.hypot((TRAIL.pts[0]?.[0] ?? x) - x, (TRAIL.pts[0]?.[1] ?? y) - y) > 60) TRAIL.pts.length = 0;
  const tail = TRAIL.pts.slice(0, -1);
  if (tail.length) items.push([705, () => tail.forEach(([a, b], i) => { if (i % 2) lrect(a, b, 1, 1, i > tail.length / 2 ? '#6b7482' : '#9aa3ad'); })]);
  items.push([706, () => drawFly(x, y, flies, Math.floor(t * 24) % 2 === 0)]);
  if (flyLeaves()) items.push([2, sash]);
  return items;
}
/** For render/pokes.js: she is small, so a click near her will do. */
export function flyThing(on) {
  if (!FLY.mode || !flySeen(FLY.floor) || !on(FLY.floor)) return [];
  const x = Math.round(FLY.x), y = Math.round(FLY.y);
  return [{ id: 'fly', kind: 'fly', floor: FLY.floor, box: [x - 6, y - 6, x + 7, y + 6], x }];
}
