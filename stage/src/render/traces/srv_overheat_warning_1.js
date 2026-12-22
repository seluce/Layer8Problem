import { TR, age, cheapFan } from '../../week/calendar.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { line, rect } from '../live.js';

// what the heat leaves to see (event srv_overheat_warning_1)
export const srv_overheat_warning_1_draw = {
  back(t) {
    const co = age('path_overheat_co2');
    if (co && co <= 2) for (let y = 72; y < 120; y += co === 1 ? 3 : 7) for (let x = 848 + (y % 2); x < 873; x += co === 1 ? 4 : 9) rect(x, y, 1, 1, 'rgba(230,245,255,0.9)');
    if (TR.dysonGone) { const al = cheapFan() ? 0.28 : 0.55; for (let y = 76; y < 116; y += 6) rect(849, y, 22, 1, `rgba(255,${80 + Math.floor(Math.sin(t * 5 + y) * 40)},40,${al})`); }
    const oi = age('path_overheat_ignore');
    if (oi === 1) for (let y = 76; y < 116; y += 6) rect(863, y, 6, 4, '#2c313b');
    if (oi >= 2) { rect(849, 105, 13, 7, INK); rect(850, 106, 11, 5, '#f4f4ef'); text3(lx, 'II', 853, 106, '#d94141'); }
  },
  items(items, t) {
    const dy = age('path_overheat_dyson');
    if (dy === 1 && !TR.dysonGone) items.push([128, () => { rect(828, 125, 9, 3, INK); rect(831, 116, 3, 10, INK); rect(828, 104, 9, 13, INK); rect(829, 105, 7, 11, '#c9cfd6'); rect(831, 107, 3, 7, INK); rect(830, 106, 1, 1, '#e8a0c8'); }]);
    if (cheapFan()) items.push([128, () => {
      rect(829, 125, 10, 3, INK); rect(833, 116, 2, 10, INK);
      rect(828, 105, 12, 12, INK); rect(829, 106, 10, 10, '#e6ebef');
      const a = t * 14; for (const k of [0, Math.PI / 2, Math.PI, Math.PI * 1.5]) line(834, 111, Math.round(834 + Math.cos(a + k) * 4), Math.round(111 + Math.sin(a + k) * 4), '#7aa7d6');
      rect(833, 110, 2, 2, INK);
    }]);
  },
  front(t) {
    if (age('path_overheat_dyson') === 1 && !TR.dysonGone) for (let i = 0; i < 3; i++) rect(838 + ((Math.floor(t * 30) + i * 4) % 10), 108 + i * 3, 2, 1, 'rgba(255,255,255,0.6)');
  },
  lights(L, t) {
    const oi = age('path_overheat_ignore');
    if (TR.dysonGone || oi === 1) L.push({ x: 860, y: 96, r: 40, cut: 0.4, glow: TR.dysonGone && cheapFan() ? 0.08 : 0.16, c: '255,90,40' });
    if (oi === 1) { const k = L.findIndex(l => l.x === 860 && l.y === 95); if (k >= 0) L.splice(k, 1); }
  },
};
