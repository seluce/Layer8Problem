import { tx } from '../../core/text.js';
import { elevBroken, has } from '../../week/calendar.js';
import { SCENE } from '../../sim/scene.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { rect } from '../live.js';

// what the elevator leaves to see (event cof_elevator_stuck_1)
export const cof_elevator_stuck_1_draw = {
  back(t) {
    if (has('path_elevator_hero')) for (const [x, y] of [[332, 80], [333, 82], [332, 86], [334, 88], [333, 91]]) rect(x, y, 1, 2, '#e9ecef');
  },
  items(items, t) {
    // taped to the doors, so it goes in after the elevator is drawn; a scene
    // in the cabin opens them, and the sign goes aside with them
    if (elevBroken() && SCENE.at !== 'elevIn') items.push([111, () => { rect(318, 75, 31, 15, INK); rect(319, 76, 29, 13, '#f4f4ef'); text3(lx, tx('sign.out_of'), 322, 77, '#d94141'); text3(lx, tx('sign.order'), 320, 83, '#d94141'); }]);
  },
};
