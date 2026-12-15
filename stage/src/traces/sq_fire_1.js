import { CH, upW } from '../sim/state.js';
import { TR, age, wichtigAway } from '../week/calendar.js';
import { ROUTINE, emote, note } from '../sim/life.js';

// the popcorn fire (event sq_fire_1)
export const sq_fire_1 = {
  event: 'sq_fire_1',
  scenes: [
    { t: 535, who: 'egon', flag: 'path_fire_hero', steps: [['stairsOut'], ['go', 'kitchenDoorway'], ['face', -1], ['pose', 'inspect'], ['note', 'trace.sq_fire_1.powder_finger', 3], ['wait', 5], ['emote', 'anger', 2], ['go', 'stairs'], ['stairsIn']] },
    { t: 470, who: null, flag: 'path_fire_hero', a: 2, x: 150, text: 'trace.sq_fire_1.powder_left' },
    { t: 645, who: 'gabi', flag: 'path_fire_loot', steps: [['elevOut'], ['go', 'behind'], ['face', 1], ['emote', '?', 2.5], ['say', 2], ['note', 'trace.sq_fire_1.catering_asks', 2], ['wait', 4], ['go', 'elev'], ['elevIn']] },
    { t: 610, who: 'gabi', flag: 'path_fire_loot', a: 2, steps: [['elevOut'], ['prop', 'paper'], ['go', 'board'], ['face', -1], ['pose', 'reach'], ['wait', 2], ['do', () => { TR.cateringNote = true; }], ['note', 'trace.sq_fire_1.catering_note', 2], ['prop', null], ['go', 'elev'], ['elevIn']] },
    { t: 545, who: 'gabi', flag: 'path_fire_rain', a: 2, steps: [['elevOut'], ['go', 'behind'], ['face', 1], ['say', 2.5], ['emote', '!', 2], ['note', 'trace.sq_fire_1.boss_ill', 3], ['wait', 4], ['go', 'elev'], ['elevIn']] },
  ],
  tick(dt) {
    const fr = age('path_fire_rain');
    if (fr && fr !== 2) {
      TR.sneeze -= dt;
      const w = CH.wichtig.visible && !CH.wichtig.off ? CH.wichtig : upW.visible ? upW : null;
      if (w && TR.sneeze <= 0) {
        TR.sneeze = (fr === 1 ? 30 : 70) + Math.random() * (fr === 1 ? 30 : 60); w.jump = 0.3; emote(w, '!', 1);
        if (!TR.seen.sneeze) { TR.seen.sneeze = true; note(fr === 1 ? 'trace.sq_fire_1.boss_scarf' : 'trace.sq_fire_1.boss_back', w.x, 1, w.upstairs ? null : 'wichtig'); }
      }
    }
  },
};

// the boss stays home while he is ill
for (const entry of ROUTINE.wichtig) { const orig = entry[1]; entry[1] = c => (wichtigAway() ? null : orig(c)); }
