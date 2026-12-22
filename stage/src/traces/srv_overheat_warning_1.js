import { env, upW } from '../sim/state.js';
import { TR, age, cheapFan } from '../week/calendar.js';
import { emote, note } from '../sim/life.js';

// the heat (event srv_overheat_warning_1)
export const srv_overheat_warning_1 = {
  event: 'srv_overheat_warning_1',
  scenes: [
    { t: 516, who: 'elster', flag: 'path_overheat_ignore', steps: [['stairsOut'], ['go', 'itDoorOut'], ['face', 1], ['pose', 'yell'], ['say', 3], ['note', 'trace.srv_overheat_warning_1.berta_dead', 3], ['emote', 'anger', 3], ['wait', 8], ['pose', 'idle'], ['go', 'stairs'], ['stairsIn']] },
    { t: 520, who: 'markus', flag: 'path_overheat_ignore', steps: [['elevOut'], ['go', 'itDoorIn'], ['face', 1], ['pose', 'yell'], ['emote', 'anger', 3], ['wait', 7], ['go', 'elev'], ['elevIn']] },
    { t: 470, who: null, flag: 'path_overheat_ignore', a: 2, x: 860, text: 'trace.srv_overheat_warning_1.berta_ii' },
    { t: 636, who: 'wichtig', flag: 'path_overheat_dyson', steps: [['elevOut'], ['go', 'fanFront'], ['face', 1], ['pose', 'yell'], ['say', 2.5], ['do', w => { w.red = 0.8; w.holdRed = true; }], ['note', 'trace.srv_overheat_warning_1.dyson_back', 3], ['wait', 2], ['do', w => { TR.dysonGone = true; w.prop = 'fan'; }], ['pose', 'carry', 'fan'], ['go', 'elev'], ['do', w => { w.holdRed = false; }], ['elevIn']] },
    { t: 500, who: 'mueller', flag: 'path_overheat_dyson', a: 2, steps: [['stand'], ['go', 'fanSpot'], ['face', -1], ['pose', 'reach'], ['wait', 2], ['do', () => { TR.cheapFan = true; }], ['note', 'trace.srv_overheat_warning_1.cheap_fan', 2], ['go', 'muellerSeat'], ['sit', 1, 'type']] },
  ],
  morning() {
    const dy = age('path_overheat_dyson');
    if (dy >= 2) TR.dysonGone = true; else if (!dy) TR.dysonGone = false;
  },
  tick(dt) {
    if (TR.dysonGone && !cheapFan() && !TR.seen.hot && env.time > 700) { TR.seen.hot = true; note('trace.srv_overheat_warning_1.hot_again', 860, 2); }
    if (age('path_overheat_dyson') === 1 && !TR.dysonGone && upW.visible) { upW.red = 0.55; if (Math.random() < dt * 0.2) emote(upW, 'sweat', 1.4); }
  },
};
