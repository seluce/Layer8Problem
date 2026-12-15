import { CH, W } from '../../sim/state.js';
import { age, has } from '../../week/calendar.js';
import { INK, lx } from '../../art/sprites.js';
import { ICONS } from '../../art/figures.js';
import { text3 } from '../../art/rooms.js';
import { rect } from '../live.js';

// what the coffee revolt leaves to see (event cof_revolte_1)
export const cof_revolte_1_draw = {
  display(X, Y, t) {
    if (W.power > 0) return;
    const rb = age('path_revolte_reboot');
    if (rb && rb <= 2 && Math.floor(t / 3) % 3 === 0) { rect(X - 1, Y - 1, 19, 9, '#0f1a14'); text3(lx, 'DBG', X + 3, Y + 1, '#f2c230'); }
    if (has('path_revolte_hammer')) {
      const m = CH.mueller;
      if (m.visible && Math.abs(m.x - 118) < 36) { rect(X - 1, Y - 1, 19, 9, '#0f1a14'); const g = ICONS.heart; for (let r = 0; r < 5; r++) for (let i = 0; i < 5; i++) if (g[r][i] === '1') rect(X + 6 + i, Y + 1 + r, 1, 1, '#ff5a7a'); }
      for (const [x, y] of [[2, 0], [3, 1], [4, 1], [5, 2], [6, 3], [8, 3], [9, 4], [10, 5], [11, 5], [12, 6], [7, 2], [6, 1]]) rect(X + x, Y + y, 1, 1, '#d6dde4');
    }
  },
  back(t) {
    const rv = age('path_revolte_buy');
    for (let i = 0; i < Math.min(3, rv); i++) { const x = 97 - i * 9; rect(x, 95, 8, 10, INK); rect(x + 1, 96, 6, 8, '#b88b5a'); rect(x + 1, 99, 6, 2, '#4caf50'); }
  },
};
