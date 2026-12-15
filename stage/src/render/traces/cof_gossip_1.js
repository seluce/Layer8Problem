import { tx } from '../../core/text.js';
import { has } from '../../week/calendar.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { rect } from '../live.js';

// what the gossip leaves to see (event cof_gossip_1)
export const cof_gossip_1_draw = {
  back(t) {
    if (has('path_gossip_caught')) { rect(397, 53, 35, 13, INK); rect(398, 54, 33, 11, '#28365a'); text3(lx, tx('sign.problem'), 400, 57, '#eaf2ff'); rect(400, 59, 30, 1, '#ff5a4a'); }
  },
};
