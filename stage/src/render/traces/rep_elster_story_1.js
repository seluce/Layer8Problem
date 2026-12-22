import { W } from '../../sim/state.js';
import { TR, age, stickers } from '../../week/calendar.js';
import { INK } from '../../art/sprites.js';
import { rect } from '../live.js';

// what Frau Elster leaves to see (event rep_elster_story_1)
export const rep_elster_story_1_draw = {
  back(t) {
    if (stickers()) { sticker(122, 99); sticker(424, 92); sticker(866, 115); sticker(29, 115); }
    if (age('path_elster_cat') >= 2) { rect(690, 84, 9, 9, INK); rect(691, 85, 7, 7, '#f4f4ef'); rect(692, 88, 5, 3, '#e08a3a'); rect(692, 87, 1, 1, '#e08a3a'); rect(696, 87, 1, 1, '#e08a3a'); rect(694, 84, 1, 1, '#d94141'); }
  },
  desk(d, t) {
    const x = d.x, y = d.y;
    if (stickers()) sticker(x + 30, y - 14);
    if (d.owner !== 'mueller') return;
    if (TR.frame) { rect(x + 4, y - 24, 8, 9, INK); rect(x + 5, y - 23, 6, 6, TR.frame === 'fixed' ? '#f4e6d0' : (Math.floor(t * 6) % 2 ? '#9aa3ad' : '#5b6472')); if (TR.frame === 'fixed') { rect(x + 6, y - 21, 4, 3, '#e08a3a'); rect(x + 6, y - 22, 1, 1, '#e08a3a'); rect(x + 9, y - 22, 1, 1, '#e08a3a'); } }
    if (TR.cake && age('path_elster_frame') === 2) { rect(x + 3, y - 17, 10, 2, INK); rect(x + 4, y - 17, 8, 1, '#f4f4ef'); rect(x + 5, y - 22, 6, 5, INK); rect(x + 6, y - 21, 4, 3, '#c9925a'); rect(x + 6, y - 20, 4, 1, '#6b4a2f'); }
  },
  lights(L, t) {
    if (TR.frame && W.power <= 0) L.push({ x: 698, y: 112, r: 10, cut: 0.4, glow: 0.2, c: TR.frame === 'fixed' ? '255,170,90' : '170,180,200' });
  },
};

export function sticker(x, y) { rect(x, y, 5, 3, INK); rect(x + 1, y + 1, 3, 1, '#f4f4ef'); }
