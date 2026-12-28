import { hooks } from '../../core/hooks.js';
import { rng } from '../../core/util.js';
import { TR, age, given, has } from '../../week/calendar.js';
import { INK, PLANT } from '../../art/sprites.js';
import { line, rect } from '../live.js';

// what the ficus leaves to see (event sq_plant_1)
export const sq_plant_1_draw = {
  back(t) {
    const pd = age('path_plant_donut');
    if (pd >= 3 || (pd === 2 && TR.flyStrip)) { rect(515, 46, 1, 5, '#6b5a3a'); rect(513, 51, 5, 15, INK); rect(514, 51, 3, 14, '#e8c84a'); for (let i = 0; i < (pd >= 3 ? 9 : 3); i++) rect(514 + (i % 3), 53 + Math.floor(i * 1.4), 1, 1, '#1b1b1b'); }
  },
  items(items, t) {
    // in the game he is Hubert, whom the player can water (render/finds.js)
    items.push([126, () => hooks.hubert?.() || drawFicus(t)]);
  },
  front(t) {
    const pd = age('path_plant_donut');
    if (pd && !TR.ficusGone) for (let i = 0; i < 9 * Math.min(3, pd); i++) rect(Math.round(503 + Math.sin(t * 3.1 + i * 2.3) * (10 + i % 4) + Math.sin(t * 7 + i) * 3), Math.round(100 + Math.cos(t * 2.7 + i * 1.7) * (9 + i % 3)), 1, 1, '#2b2b2b');
  },
};

export function drawFicus(t) {
  const x = 503, y = 126;
  // Chantal's matcha in the pot (cof_chantal_tiktok_2a [0]): 'Der Ficus lässt
  // sofort die Blätter hängen', olive and hanging for the rest of the week;
  // the plastic one does not care
  const wilt = given('cof_chantal_tiktok_2a') === 0, G1 = wilt ? '#8c8a3c' : '#3f9a4a', G2 = wilt ? '#a9a24c' : '#5cc264';
  const leaf = (ax, ay, c) => { if (wilt) { rect(ax, ay + 1, 3, 4, INK); rect(ax + 1, ay + 2, 1, 3, c); } else { rect(ax, ay, 4, 3, INK); rect(ax + 1, ay, 2, 2, c); } };
  rect(x - 7, y - 9, 14, 9, INK); rect(x - 6, y - 8, 12, 7, '#b5653a'); rect(x - 6, y - 8, 12, 1, '#8a4a2a');
  const pi = age('path_plant_ignore');
  if (TR.ficusGone) {
    if (pi >= 4 || (pi === 3 && TR.plasticIn)) {
      // a plastic plant: the same shape, but too green and too even, with its price tag
      for (let r = 0; r < 10; r++) for (let i = 0; i < 12; i++) { const ch = PLANT[r][i]; if (ch === 'O') rect(x - 6 + i, y - 19 + r, 1, 1, INK); else if (ch === 'G' || ch === 'g') rect(x - 6 + i, y - 19 + r, 1, 1, '#4fd16e'); }
      rect(x + 4, y - 13, 3, 2, '#f4f4ef');
    }
    return;
  }
  if (pi) {
    rect(x, y - 34, 2, 26, '#6b4a2f');
    for (const [a, b, c2, d] of [[x - 6, y - 30, x, y - 24], [x + 7, y - 33, x + 1, y - 26], [x - 4, y - 38, x, y - 32]]) line(a, b, c2, d, '#6b4a2f');
    for (const lx0 of [x - 9, x - 4, x + 6, x + 10]) rect(lx0, y + 1, 2, 1, '#8a7a3a');
    return;
  }
  const pc = age('path_plant_coffee');
  if (pc) {
    rect(x - 1, y - 70, 3, 62, '#6b4a2f');
    const r = rng(5);
    for (let i = 0; i < 64; i++) { const ay = 46 + Math.floor(r() * 58), ax = (ay < 66 ? x - 13 : x - 20) + Math.floor(r() * (ay < 66 ? 30 : 38)); leaf(ax, ay, r() > 0.4 ? G1 : G2); }
    if (pc >= 2) {
      // along the ceiling and on towards IT
      rect(x + 2, 47, 40, 2, '#6b4a2f');
      const r2 = rng(6);
      for (let i = 0; i < 30; i++) { const ax = x + Math.floor(r2() * 44), ay = 46 + Math.floor(r2() * (ax > x + 26 ? 16 : 7)); leaf(ax, ay, r2() > 0.4 ? G1 : G2); }
    }
    if (pc >= 3) { const r3 = rng(11); for (let i = 0; i < 18; i++) { const ax = x - 12 + Math.floor(r3() * (pc >= 2 ? 52 : 28)), ay = 47 + Math.floor(r3() * 50); rect(ax, ay, 2, 2, r3() > 0.5 ? '#f6a6c8' : '#fff4f8'); rect(ax, ay, 1, 1, '#f2c230'); } }
    return;
  }
  rect(x, y - 30, 2, 22, '#6b4a2f');
  const r = rng(9);
  for (let i = 0; i < 16; i++) { const ax = x - 9 + Math.floor(r() * 18), ay = y - 34 + Math.floor(r() * 16); rect(ax, ay + (wilt ? 3 : 0), 3, 4, INK); rect(ax + 1, ay + 1 + (wilt ? 3 : 0), 1, 3, wilt ? '#a8963c' : '#5f7f3a'); }
  if (wilt) for (const [dx, dy] of [[-10, 1], [7, 2], [10, 0]]) rect(x + dx, y + dy, 2, 1, '#a8963c');
  if (!has('path_plant_donut')) { rect(x + 4, y - 22, 4, 4, INK); rect(x + 5, y - 21, 2, 2, '#f6e27a'); }
  else rect(x - 3, y - 9, 3, 1, '#f08fb8');
}
