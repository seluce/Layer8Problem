import { CH, SPEED } from '../sim/state.js';
import { age, propFor } from '../week/calendar.js';

// the spill (event cof_spill_1)
export const cof_spill_1 = {
  event: 'cof_spill_1',
  scenes: [
    { t: 602, who: 'chantal', flag: 'path_spill_warn', steps: [['elevOut'], ['prop', 'paper'], ['go', 'behind'], ['face', 1], ['pose', 'point'], ['say', 2.5], ['note', 'trace.cof_spill_1.limp', 3], ['wait', 5], ['prop', 'iced'], ['go', 'elev'], ['elevIn']] },
  ],
  morning() {
    if (CH.mueller.prop === 'mug' || CH.mueller.prop === 'sippy') CH.mueller.prop = propFor(CH.mueller, 'mug');
    const sw = age('path_spill_warn');
    CH.chantal.speed = sw && sw <= 2 ? 19 : SPEED.chantal;
  },
};
