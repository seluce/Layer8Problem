import { TR, age } from '../../week/calendar.js';
import { INK, put } from '../../art/sprites.js';
import { rect } from '../live.js';

// what the popcorn fire leaves to see (event sq_fire_1)
export const sq_fire_1_draw = {
  deco(c, x, Y, U, hl, ht) {
    const fr = age('path_fire_rain');
    if (c.id === 'wichtig' && fr && fr !== 2) { put(x - 5, U - 23, 11, 4, INK); put(x - 4, U - 22, 9, 2, '#c2304a'); put(x - 4, U - 21, 9, 1, '#2f6b3a'); put(x + 1, U - 20, 3, 6, INK); put(x + 2, U - 19, 1, 4, '#c2304a'); }
  },
  back(t) {
    const lo = age('path_fire_loot');
    if (lo >= 3 || (lo === 2 && TR.cateringNote)) { rect(383, 71, 10, 12, INK); rect(384, 72, 8, 10, '#fff6f0'); rect(385, 73, 6, 1, '#d94141'); for (const [y, w] of [[75, 5], [77, 6], [79, 4]]) rect(385, y, w, 1, '#8a8f99'); }
  },
  desk(d, t) {
    const x = d.x, y = d.y;
    if (d.owner !== 'mueller') return;
    const lo = age('path_fire_loot');
    if (lo && lo <= 2) { rect(x + 35, y - 25, 8, 3, INK); rect(x + 36, y - 24, 6, 1, '#c08a52'); for (const cx of [x + 18, x + 22, x + 27]) rect(cx, y - 15, 1, 1, '#a8743f'); }
  },
};
