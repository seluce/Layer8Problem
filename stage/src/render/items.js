import { INK } from '../art/sprites.js';
import { rect } from './live.js';
import { ITEMS } from '../sim/items.js';

// What flies off an item of the backpack while Müller uses it (sim/items.js):
// crumbs, the bubble wrap's flecks, the can's foam, the lettuce leaf, the
// orgone's sparks and its zap, and the stress ball on its way to his head.
// Only on the IT floor, where he uses them; hooks.itemItems, set by src/embed.js.
export const ITEM_DEPTH = 140;
function drawBits() {
  for (const b of ITEMS.bits) {
    const x = Math.round(b.x), y = Math.round(b.y), fade = b.age > b.life * 0.7;
    switch (b.kind) {
      case 'ball': rect(x - 2, y - 2, 4, 4, INK); rect(x - 1, y - 1, 2, 2, '#e0453a'); rect(x - 1, y - 1, 1, 1, '#f5a195'); break;
      case 'leaf': rect(x, y, 3, 1, b.col); rect(x + 1, y - 1, 1, 1, '#3f8a3a'); break;
      case 'zap': for (let i = 0; i < 4; i++) rect(x + (i % 2 ? 1 : -1), y - i * 2, 1, 2, b.col); rect(x - 2, y - 8, 1, 1, '#ffffff'); break;
      case 'spark': rect(x, y, 1, 1, fade ? '#e6d4fa' : b.col); if (!fade) { rect(x - 1, y, 1, 1, 'rgba(230,212,250,0.5)'); rect(x + 1, y, 1, 1, 'rgba(230,212,250,0.5)'); } break;
      default: if (!fade || Math.floor(b.age * 20) % 2) rect(x, y, 1, 1, b.col);
    }
  }
}
export function itemItems(floor) {
  return floor === 'og2' && ITEMS.bits.length ? [[ITEM_DEPTH, drawBits]] : [];
}
