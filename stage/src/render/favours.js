import { STICKERS, leatherChair, sticker } from '../art/favour-things.js';
import { DESKS } from '../sim/state.js';
import { hisChair, stickersOn } from '../sim/favours.js';
import { gonePieces } from './marks.js';

// What a favour or an open account leaves on the IT floor (sim/favours.js),
// for render/live.js to sort in with everything that stands there
// (hooks.favourItems, set in src/embed.js).
export function favourItems() {
  const items = [], chair = hisChair();
  if (chair) items.push([chair.y - 1, () => leatherChair(chair.x, chair.y)]);
  if (stickersOn()) {
    const d = DESKS.find(q => q.owner === 'mueller'), at = STICKERS.slice(gonePieces().has('monitor') ? 1 : 0);
    items.push([d.y + 0.7, () => { for (const [dx, dy] of at) sticker(d.x + dx, d.y + dy); }]);
  }
  return items;
}
