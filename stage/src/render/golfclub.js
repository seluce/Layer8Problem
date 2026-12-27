import { PLACES, X_RIGHT } from '../sim/places.js';
import { golfCarAt, golfCarOut } from '../sim/golfclub.js';
import { ITEM_DRAW, lrect } from '../art/furniture.js';
import { gonePieces } from './marks.js';

// The boss's car on its way to the golf club (sim/golfclub.js), for the house
// to sort in among the furniture of the car park (hooks.golfItems, src/embed.js).
export const BOSS_RED = '#c0392b';
const HIS = PLACES.parkingCeo, LEFT = HIS.x - 35;

export function golfItems(floor) {
  // a scene at his place has the car back where its text has it
  if (floor !== 'eg' || !golfCarOut() || !gonePieces().has('bossCar')) return [];
  const { dx, dy, lamps } = golfCarAt(), x = Math.round(LEFT + dx), y = Math.round(HIS.y + dy);
  // out of the picture, which goes on past the wall (sim/places.js OUTSIDE)
  if (x > X_RIGHT) return [];
  return [[y, () => {
    ITEM_DRAW.car({ x, y, body: BOSS_RED });
    if (lamps) { lrect(x + 67, y - 14, 6, 5, 'rgba(255,240,170,0.5)'); lrect(x + 66, y - 13, 3, 3, '#fffbe0'); }
  }]];
}
