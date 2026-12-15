import { ROOM } from '../sim/places.js';
import { CH, PEOPLE, clock } from '../sim/state.js';
import { TR, has } from '../week/calendar.js';
import { emote } from '../sim/life.js';

// the coffee revolt (event cof_revolte_1)
export const cof_revolte_1 = {
  event: 'cof_revolte_1',
  scenes: [
    { t: 620, who: 'elster', flag: 'path_revolte_buy', a: 2, steps: [['stairsOut'], ['prop', 'paper'], ['go', 'coffee'], ['face', -1], ['pose', 'inspect'], ['note', 'trace.cof_revolte_1.invoice', 2], ['wait', 8], ['emote', 'anger', 2.5], ['prop', null], ['go', 'stairs'], ['stairsIn']] },
  ],
  tick(dt) {
    const m = CH.mueller;
    if (has('path_revolte_buy') && m.visible && Math.abs(m.x - 118) < 12 && clock - TR.heartAt > 60) { TR.heartAt = clock; for (const p of PEOPLE) if (p !== m && p.visible && ROOM(p.x) === 'kitchen') emote(p, 'heart', 2); }
  },
};
