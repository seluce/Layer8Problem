import { TR, age, bucketOn, has, taped } from '../../week/calendar.js';
import { INK } from '../../art/sprites.js';
import { line, rect } from '../live.js';

// what the leak leaves to see (event srv_leak_1)
export const srv_leak_1_draw = {
  back(t) {
    // the pipe in the ceiling void; above the rack a tile is out where the water comes down
    rect(780, 29, 120, 4, INK); rect(780, 30, 120, 2, '#c98a4b'); rect(780, 30, 120, 1, '#e0a868');
    const ta = age('path_leak_tape'), ba = age('path_leak_bucket'), ha = age('path_leak_hammer');
    if (ta || ba || ha) {
      rect(847, 40, 22, 4, '#1c2131'); rect(846, 44, 2, 5, '#c4cad0'); rect(846, 44, 1, 5, '#aab1b8');
      rect(856, 32, 5, 14, INK); rect(857, 32, 3, 14, '#c98a4b'); rect(855, 45, 7, 3, INK); rect(856, 45, 5, 2, '#a86f38');
    }
    if (taped()) {
      const thick = ta >= 3 || ba >= 4;
      if (thick) { rect(851, 37, 15, 11, INK); rect(852, 38, 13, 9, '#9aa3ad'); rect(852, 40, 13, 1, '#868f99'); rect(852, 43, 13, 1, '#868f99'); }
      else { rect(853, 39, 11, 8, INK); rect(854, 40, 9, 6, '#9aa3ad'); rect(854, 42, 9, 1, '#868f99'); }
      const u = Math.round(TR.udder); rect(857 - Math.floor(u / 2), 47, 4 + u, 3 + u, INK); rect(858 - Math.floor(u / 2), 47, 2 + u, 2 + u, '#b9c2cb');
    }
    if (bucketOn() || ha) rect(857, 48, 3, 1, '#1b1f27');
    if (bucketOn()) {
      // a blue plastic bucket on top of the rack, its handle up
      line(853, 61, 856, 57, INK); line(856, 57, 862, 57, INK); line(862, 57, 865, 61, INK);
      rect(851, 61, 16, 2, INK); rect(852, 63, 14, 8, INK); rect(853, 63, 12, 7, '#3b6fb0'); rect(853, 63, 12, 1, '#5d8fd0'); rect(856, 66, 6, 1, '#2c568c');
      if (TR.leak > 0.6) rect(852, 61, 14, 1, '#9fd3ef');
      if (TR.leak >= 1) { rect(866, 62, 1, ba === 2 ? 50 : 59, 'rgba(120,180,255,0.75)'); rect(851, 62, 1, 9, 'rgba(120,180,255,0.75)'); }
    }
    if (ha && ha <= 2) { rect(857, 48, 3, 22, 'rgba(130,190,255,0.75)'); rect(846, 70, 28, 2, 'rgba(130,190,255,0.6)'); rect(873, 72, 2, 48, 'rgba(130,190,255,0.5)'); }
    if (ha >= 3) { rect(847, 66, 26, 5, INK); rect(848, 67, 24, 3, '#d9534f'); for (let x = 850; x < 872; x += 4) rect(x, 67, 2, 3, '#f4f4ef'); }
  },
  items(items, t) {
    if (bucketOn() && age('path_leak_bucket') === 2) items.push([121.5, () => { rect(858, 111, 16, 2, INK); rect(859, 113, 14, 8, INK); rect(860, 113, 12, 7, '#d94141'); rect(860, 113, 12, 1, '#ff7a6a'); if (TR.leak >= 1) rect(860, 112, 12, 1, '#9fd3ef'); }]);
    const pd = has('path_leak_hammer') && age('path_leak_hammer') <= 2 ? 1 : TR.puddle;
    if (pd > 0) items.push([120, () => { const w2 = Math.round(10 + pd * 46); rect(860 - w2 / 2, 121, w2, 2, 'rgba(120,180,255,0.5)'); rect(860 - w2 / 2 + 3, 123, w2 - 6, 1, 'rgba(120,180,255,0.35)'); }]);
  },
  front(t) {
    if (bucketOn() && TR.leak < 1) { const f = (t * 1.4) % 1; rect(858, Math.round(49 + f * 12), 1, 2, '#9fd3ef'); }
    if (age('path_leak_hammer') >= 3) { const f = (t * 0.9) % 1; rect(858, Math.round(49 + f * 16), 1, 2, '#9fd3ef'); }
    if (TR.splash > 0) { const a = Math.min(1, TR.splash); rect(846, 48, 28, 73, `rgba(120,180,255,${0.55 * a})`); for (let i = 0; i < 12; i++) rect(846 + ((i * 7 + Math.floor(t * 40)) % 28), 50 + ((i * 13 + Math.floor(t * 60)) % 70), 1, 3, `rgba(230,245,255,${a})`); }
  },
};
