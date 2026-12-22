import { CH, PEOPLE } from '../sim/state.js';
import { TR, age } from '../week/calendar.js';
import { spawn } from '../sim/particles.js';
import { emote, note } from '../sim/life.js';

// the mould (event cof_mold_1)
export const cof_mold_1 = {
  event: 'cof_mold_1',
  scenes: [
    { t: 470, who: null, flag: 'path_mold_civ', a: '3+', x: 30, text: 'trace.cof_mold_1.flag' },
    { t: 470, who: null, flag: 'path_mold_war', a: 2, x: 30, text: 'trace.cof_mold_1.disinfected' },
    { t: 640, who: null, flag: 'path_mold_war', a: '3+', x: 30, text: 'trace.cof_mold_1.back' },
  ],
  tick(dt) {
    const m = CH.mueller, ma = age('path_mold_ally');
    TR.kitchenHeart = Math.max(0, TR.kitchenHeart - dt);
    if (ma && m.visible && m.x < 70 && TR.kitchenHeart <= 0 && Math.random() < dt) { TR.kitchenHeart = 2.2; if (!TR.seen.ally) { TR.seen.ally = true; note(ma === 1 ? 'trace.cof_mold_1.master' : 'trace.cof_mold_1.more_sugar', 30, 2); } }
    if (age('path_mold_war') === 1) for (const p of PEOPLE) if (p.visible && p.pose === 'inspect' && Math.abs(p.x - 42) < 8 && !p.spored) { p.spored = true; for (let i = 0; i < 10; i++) spawn({ kind: 'puff', x: 30 + Math.random() * 8, y: 96 + Math.random() * 8, vx: 8 + Math.random() * 12, vy: -4 - Math.random() * 6, life: 1.4 }); emote(p, '!', 1.5); note('trace.cof_mold_1.spores', 42, 2, p.id, { name: `name.${p.id}` }); }
  },
};
