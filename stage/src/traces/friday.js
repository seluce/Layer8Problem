import { W } from '../sim/state.js';
import { DAY, TR, has } from '../week/calendar.js';
import { note } from '../sim/life.js';

// Friday
export const friday = {
  event: null,
  scenes: [
    { t: 560, who: 'gabi', flag: () => DAY === 4, steps: [['elevOut'], ['prop', 'paper'], ['go', 'board'], ['face', -1], ['pose', 'reach'], ['wait', 2], ['do', () => { TR.gala = true; }], ['note', 'trace.friday.poster', 2], ['prop', null], ['go', 'elev'], ['elevIn']] },
    { t: 870, who: 'elster', flag: () => DAY === 4, steps: [['stairsOut'], ['go', 'fridge'], ['face', -1], ['pose', 'inspect', 'clipboard'], ['note', 'trace.friday.fridge_purge', 2], ['wait', 6], ['do', c => { W.fridgeNotes = 0; if (has('path_mold_civ') || has('path_mold_ally')) note('trace.friday.fridge_purge_mould', c.x, 2, 'elster'); }], ['pose', 'carry', 'box'], ['go', 'bin'], ['wait', 2], ['pose', 'idle', null], ['go', 'stairs'], ['stairsIn']] },
    { t: 900, who: 'kevin', flag: () => DAY === 4, steps: [['stand'], ['note', 'trace.friday.kevin_early', 2], ['go', 'stairs'], ['stairsIn']] },
  ],
};
