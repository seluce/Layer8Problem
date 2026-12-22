import { age } from '../../week/calendar.js';
import { INK, put } from '../../art/sprites.js';
import { line, rect } from '../live.js';

// what the spill leaves to see (event cof_spill_1)
export const cof_spill_1_draw = {
  deco(c, x, Y, U, hl, ht) {
    const sw = age('path_spill_warn');
    if (c.id === 'chantal' && sw && sw <= 2 && !c.sit) { put(x - 4, Y - 4, 4, 2, INK); put(x - 3, Y - 4, 3, 1, '#f4f4ef'); }
  },
  items(items, t) {
    const sw = age('path_spill_warn');
    if (sw) items.push([130, () => {
      if (sw === 1) rect(110, 128, 26, 3, 'rgba(110,70,40,0.35)');
      line(122, 130, 125, 120, INK); line(128, 130, 125, 120, INK); rect(123, 122, 5, 5, '#f4f4ef'); rect(125, 123, 1, 2, '#d94141'); rect(125, 126, 1, 1, '#d94141');
      if (sw >= 3) { rect(123, 115, 5, 5, INK); rect(124, 116, 3, 3, '#f4f4ef'); rect(124, 116, 3, 1, '#7a3b2a'); }
    }]);
  },
};
