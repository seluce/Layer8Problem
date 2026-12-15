import { tx } from '../../core/text.js';
import { TR } from '../../week/calendar.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { rect } from '../live.js';

// what Friday leaves to see
export const friday_draw = {
  back(t) {
    if (TR.gala) { rect(363, 70, 19, 16, INK); rect(364, 71, 17, 14, '#1f2a55'); text3(lx, tx('sign.gala'), 365, 73, '#f2c230'); text3(lx, '19', 369, 79, '#f4f4ef'); rect(366, 80, 1, 1, '#f2c230'); rect(378, 81, 1, 1, '#f2c230'); }
  },
};
