import { worldY } from '../sim/places.js';
import { torchOf } from '../sim/evening.js';

// What Egon's torch lights on his round (sim/evening.js): a patch on the floor
// and the wall ahead of him, brightest near the hand, and a little on himself.
export const BEAM = [
  { ahead: 16, y: 104, r: 26, cut: 0.7, glow: 0.05 },
  { ahead: 44, y: 106, r: 44, cut: 0.86, glow: 0.1 },
  { ahead: 78, y: 110, r: 56, cut: 0.66, glow: 0.06 }
];
/** The torch among the lights of the picture (hooks.eveningGlow, render/live.js). */
export function eveningGlow(floors) {
  const p = torchOf();
  if (!p || !floors.includes(p.floor)) return [];
  return BEAM.map(b => ({ x: p.x + p.dir * b.ahead, y: worldY(p.floor, b.y), r: b.r, cut: b.cut, glow: b.glow, c: '255,240,190' }));
}
