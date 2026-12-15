import { W } from '../sim/state.js';
import { DAY, TR, age } from '../week/calendar.js';
import { note } from '../sim/life.js';

// the coffee machine after Kevin (event cof_kevin_hack_1)
export const cof_kevin_hack_1 = {
  event: 'cof_kevin_hack_1',
  scenes: [
    { t: 468, who: 'kevin', flag: 'path_kevin_hack_stop', a: 2, steps: [['stairsOut'], ['go', 'coffee'], ['face', -1], ['pose', 'tinker'], ['note', 'trace.cof_kevin_hack_1.early', 3], ['wait', 8], ['do', () => { TR.rehack = true; W.cables = W.piOn = true; W.coffee = 'doom'; }], ['emote', 'money', 1.5], ['go', 'stairs'], ['stairsIn']] },
    { t: 585, who: 'egon', flag: 'path_kevin_hack_ignore', a: 2, steps: [['stairsOut'], ['go', 'coffee'], ['face', -1], ['pose', 'reach'], ['wait', 3], ['do', () => { TR.coffeeFixed = true; W.coffee = 'ok'; }], ['emote', 'idea', 1.5], ['do', c => note(TR.postit ? 'trace.cof_kevin_hack_1.egon_reboot_postit' : 'trace.cof_kevin_hack_1.egon_reboot', c.x, 2, 'egon')], ['go', 'stairs'], ['stairsIn']] },
  ],
  morning() {
    if (DAY >= 1) {
      const s = age('path_kevin_hack_stop'), h = age('path_kevin_hack_help'), i = age('path_kevin_hack_ignore');
      if (s) { W.cables = W.piOn = s >= 3 || !!TR.rehack; W.coffee = W.cables ? 'doom' : 'safe'; }
      else {
        if (!TR.mondayHack) W.cables = W.piOn = false;
        W.coffee = h ? (h === 1 ? 'melt' : h === 2 ? 'dead' : 'ok') : i ? (i === 1 || (i === 2 && !TR.coffeeFixed) ? 'bsod' : 'ok') : W.cables ? W.coffee : 'ok';
      }
      W.fridgeOff = h === 1;
      W.smoke = h === 1 ? 9999 : 0;
    }
  },
};
