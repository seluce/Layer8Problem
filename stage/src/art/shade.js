import { lx } from './sprites.js';

// The shadow under what stands on the floor (01.01.2027). People had theirs
// from the start, the furniture had none and hung a little over the carpet.
// In the game only (art/lived.js LIVED): the recorded pages keep their pixels.

/** From where to where each item touches the floor, from its own x; a table's
 *  end is its width (`w`). An item without a line here throws none: what
 *  stands at the wall, and what is as flat as its shadow. */
export const FEET = {
  desk: [5, 43], chair: [-9, 7], bossdesk: [-3, 59], table: [1, -1], counter: [0, 0], reception: [0, 70], car: [5, 66],
  beanbag: [0, 20], copier: [0, 32], standdesk: [7, 27], kitchentable: [1, 21], sawhorse: [1, 26], cornerbench: [1, 34], cornerbencharm: [0, 13], barrier: [-1, 9]
};
const FAINT = 'rgba(16,20,36,0.13)', DARK = 'rgba(16,20,36,0.25)';
/** Dark along the feet, fainter behind and before them. */
export function shadeUnder(x0, x1, y) {
  lx.fillStyle = FAINT; lx.fillRect(x0 + 1, y - 2, x1 - x0 - 2, 2); lx.fillRect(x0, y + 1, x1 - x0, 1);
  lx.fillStyle = DARK; lx.fillRect(x0 - 1, y, x1 - x0 + 2, 1);
}
/** The one of an item of the floors (art/furniture.js ITEM_DRAW). */
export function itemShade(it) {
  const f = FEET[it.k]; if (!f) return;
  // (a chair turned round stands the other way about)
  if (it.k === 'chair' && it.dir < 0) { shadeUnder(Math.round(it.x) - f[1], Math.round(it.x) - f[0], Math.floor(it.y)); return; }
  const wide = it.k === 'table' ? it.w ?? 50 : it.k === 'counter' ? it.w : 0;
  shadeUnder(Math.round(it.x) + f[0], Math.round(it.x) + wide + f[1], Math.floor(it.y));
}
