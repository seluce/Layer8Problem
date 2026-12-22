import { TR } from '../week/calendar.js';

// the elevator (event cof_elevator_stuck_1)
export const cof_elevator_stuck_1 = {
  event: 'cof_elevator_stuck_1',
  scenes: [
    { t: 478, who: 'markus', flag: 'path_elevator_markus', steps: [['elevOut'], ['prop', 'phone'], ['go', 'elevWait'], ['face', -1], ['pose', 'look'], ['note', 'trace.cof_elevator_stuck_1.markus_waits', 2], ['wait', 12], ['emote', '?', 2], ['go', 'elev'], ['elevIn']] },
    { t: 540, who: 'egon', flag: 'path_elevator_tech', a: 3, steps: [['stairsOut'], ['go', 'elevPanel'], ['face', -1], ['pose', 'tinker'], ['note', 'trace.cof_elevator_stuck_1.egon_repairs', 2], ['wait', 14], ['do', () => { TR.elevFixed = true; }], ['emote', 'idea', 1.5], ['note', 'trace.cof_elevator_stuck_1.running_again', 2], ['go', 'stairs'], ['stairsIn']] },
  ],
};
