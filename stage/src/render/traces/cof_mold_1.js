import { phase } from '../../sim/world.js';
import { env } from '../../sim/state.js';
import { TR, age } from '../../week/calendar.js';
import { INK } from '../../art/sprites.js';
import { drawEmote } from '../../art/figures.js';
import { rect } from '../live.js';

// what the mould leaves to see (event cof_mold_1)
export const cof_mold_1_draw = {
  back(t) {
    const mc = age('path_mold_civ'), ma = age('path_mold_ally'), mw = age('path_mold_war');
    const lvl = mc ? Math.min(3, mc) : ma ? 1 : mw === 1 ? 1 : mw >= 3 ? 0.5 : 0;
    if (lvl) {
      const g = 0.5 + 0.5 * Math.sin(t * 2.2), al = (0.35 + 0.4 * g) * Math.min(1, lvl), col = `rgba(120,255,120,${al})`;
      const top = lvl >= 2 ? 93 - (lvl - 1) * 6 : 93;
      rect(36, top, 1, 120 - top, col);
      if (lvl >= 2) rect(17, 120, 19, 1, col);
      if (lvl >= 3) rect(17, 80, 19, 1, col);
    }
    if (mc) {
      rect(19, 104, 12, 7, INK); rect(20, 105, 10, 5, '#f4f4ef'); rect(21, 106, 8, 1, '#d94141'); rect(21, 108, 6, 1, '#d94141');
      if (phase(env.time) !== 'day') for (let i = 0; i < 4; i++) rect(36, 96 + ((Math.floor(t * 3) + i * 7) % 24), 1, 1, '#f6d98a');
    }
    if (mc >= 3) { rect(29, 63, 1, 11, '#6b4a2f'); rect(30, 63, 5, 3, '#5dff6a'); rect(30, 64, 5, 1, '#3fbf5e'); }
    if (ma >= 2) for (let i = 0; i < Math.min(6, ma * 2); i++) { rect(19 + i * 2, 72 - (i % 2), 2, 2, INK); rect(19 + i * 2, 72 - (i % 2), 1, 1, '#f4f4ef'); }
    if (mw === 1) bottle(33, 80, false);
    if (mw >= 2) { bottle(33, 80, true); bottle(27, 74, true); bottle(21, 74, true); }
  },
  front(t) {
    if (TR.kitchenHeart > 0) drawEmote(27, 80, 'heart', 1);
  },
  lights(L, t) {
    const mc = age('path_mold_civ'), ma = age('path_mold_ally'), mw = age('path_mold_war');
    const lvl = mc ? Math.min(3, mc) : ma ? 1 : mw === 1 ? 1 : mw >= 3 ? 0.5 : 0;
    if (lvl) L.push({ x: 34, y: 104, r: 14 + 8 * lvl, cut: 0.45, glow: (0.18 + 0.06 * Math.sin(t * 2.2)) * Math.min(1, lvl), c: '120,255,120' });
  },
};

export function bottle(x, bottom, empty) { rect(x, bottom - 9, 4, 9, INK); rect(x + 1, bottom - 7, 2, 6, empty ? '#9fc3e6' : '#3b82c4'); rect(x + 1, bottom - 9, 2, 2, '#f4f4ef'); }
