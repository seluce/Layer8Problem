import { W, env } from '../sim/state.js';
import { TR, age, bucketOn, taped } from '../week/calendar.js';
import { sparks } from '../sim/particles.js';
import { note } from '../sim/life.js';

// the leak (event srv_leak_1)
export const srv_leak_1 = {
  event: 'srv_leak_1',
  scenes: [
    { t: 470, who: null, flag: 'path_leak_tape', a: 2, x: 858, text: 'trace.srv_leak_1.bubble_grown' },
    { t: 612, who: 'mueller', flag: 'path_leak_bucket', a: [1, 2], steps: [['stand'], ['go', 'pipe'], ['face', 1], ['pose', 'reach'], ['wait', 3], ['do', () => { TR.leak = 0; }], ['do', c => note(age('path_leak_bucket') === 1 ? 'trace.srv_leak_1.empty_one' : 'trace.srv_leak_1.empty_both', c.x, 1, 'mueller')], ['go', 'muellerSeat'], ['sit', 1, 'type']] },
    { t: 840, who: 'mueller', flag: 'path_leak_bucket', a: 2, steps: [['stand'], ['go', 'pipe'], ['face', 1], ['pose', 'reach'], ['wait', 3], ['do', () => { TR.leak = 0; TR.puddle = 0; }], ['note', 'trace.srv_leak_1.empty_again', 1], ['go', 'muellerSeat'], ['sit', 1, 'type']] },
    { t: 600, who: 'egon', flag: 'path_leak_bucket', a: 3, steps: [['stairsOut'], ['go', 'pipe'], ['face', 1], ['pose', 'reach'], ['note', 'trace.srv_leak_1.egon_tapes', 2], ['wait', 6], ['do', () => { TR.bucketTaped = true; TR.tapedAt = env.time; TR.leak = 0; TR.puddle = 0; }], ['emote', 'idea', 1.5], ['go', 'stairs'], ['stairsIn']] },
    { t: 470, who: null, flag: 'path_leak_hammer', a: '3+', x: 858, text: 'trace.srv_leak_1.water_off' },
  ],
  tick(dt) {
    const ba = age('path_leak_bucket'), ta = age('path_leak_tape');
    if (bucketOn()) {
      TR.leak = Math.min(1, TR.leak + dt / (ba === 2 ? 220 : 300));
      if (TR.leak >= 1) { TR.puddle = Math.min(1, TR.puddle + dt / (ba === 2 ? 500 : 200)); if (!TR.seen.overflow) { TR.seen.overflow = true; note(ba === 2 ? 'trace.srv_leak_1.overflow_upper' : 'trace.srv_leak_1.overflow', 860, 3); } }
    }
    if (taped()) {
      const old = ta >= 3 || ba >= 4, since = ta || ba >= 4 ? 450 : (TR.tapedAt || env.time);
      let u;
      if (ta === 2) {
        u = TR.burst ? 1 + (env.time - TR.burstAt) / 120 : 5 + (env.time - 450) / 60;
        if (!TR.burst && u >= 10) { TR.burst = true; TR.burstAt = env.time; TR.puddle = 1; TR.splash = 1.6; W.flash = 0.25; W.flashAt = [860, 60]; note('trace.srv_leak_1.bubble_bursts', 858, 3); u = 1; }
      } else u = 2 + (env.time - since) / (old ? 140 : 70);
      TR.udder = Math.max(0, Math.min(ta === 2 && !TR.burst ? 10 : 9, u));
      if (ta !== 2 && TR.udder > 7 && !TR.seen.udder) { TR.seen.udder = true; note('trace.srv_leak_1.udder', 858, 2); }
    }
    TR.splash = Math.max(0, TR.splash - dt);
    const ha = age('path_leak_hammer');
    if (ha && ha <= 2 && Math.random() < dt * 0.3) sparks(4, 0.3, 860, 78);
  },
};
