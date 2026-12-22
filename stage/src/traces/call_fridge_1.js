import { W } from '../sim/state.js';
import { TR } from '../week/calendar.js';

// the fridge (event call_fridge_1)
export const call_fridge_1 = {
  event: 'call_fridge_1',
  scenes: [
    { t: 540, who: 'egon', flag: 'path_fridge_angry', a: 2, steps: [['stairsOut'], ['go', 'fridgeMop'], ['face', -1], ['pose', 'wash'], ['note', 'trace.call_fridge_1.mop', 2], ['wait', 8], ['do', () => { TR.mopped = true; }], ['pose', 'idle'], ['go', 'stairs'], ['stairsIn']] },
    { t: 556, who: 'egon', flag: 'path_fridge_wifi', steps: [['stairsOut'], ['go', 'milk'], ['face', 1], ['pose', 'inspect'], ['note', 'trace.call_fridge_1.milk_one', 2], ['wait', 4], ['emote', 'anger', 2], ['go', 'stairs'], ['stairsIn']] },
    { t: 556, who: 'egon', flag: 'path_fridge_wifi', a: 2, steps: [['stairsOut'], ['go', 'milk'], ['face', 1], ['pose', 'inspect'], ['note', 'trace.call_fridge_1.milk_two', 2], ['wait', 4], ['emote', 'anger', 2], ['go', 'stairs'], ['stairsIn']] },
    { t: 556, who: 'egon', flag: 'path_fridge_wifi', a: '3+', steps: [['stairsOut'], ['go', 'milk'], ['face', 1], ['pose', 'inspect'], ['note', 'trace.call_fridge_1.wifi_off', 2], ['wait', 4], ['emote', '...', 2], ['go', 'stairs'], ['stairsIn']] },
    { t: 572, who: 'wichtig', flag: 'path_fridge_angry', steps: [['elevOut'], ['go', 'fridge'], ['face', -1], ['pose', 'look'], ['wait', 2], ['prop', 'ice'], ['pose', 'inspect'], ['note', 'trace.call_fridge_1.carpaccio', 3], ['emote', 'anger', 2.5], ['wait', 3], ['go', 'elev'], ['elevIn']] },
    { t: 600, who: 'elster', flag: 'path_fridge_clean', steps: [['stairsOut'], ['go', 'fridge'], ['face', -1], ['pose', 'inspect', null], ['note', 'trace.call_fridge_1.soy', 2], ['do', () => { W.fridgeNotes = Math.min(5, W.fridgeNotes + 1); TR.redNote = true; }], ['emote', 'anger', 2.5], ['go', 'stairs'], ['stairsIn']] },
  ],
};
