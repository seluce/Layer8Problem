import { fx } from '../../core/util.js';
import { BOX, TR, age, boxBuilt } from '../../week/calendar.js';
import { LIFE } from '../../sim/lives.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { line, rect } from '../live.js';

// the accounts' birthday round on Thursdays (src/lives/k1.js), by the cues
// its four leave in LIFE.cues, the game's only: the marble cake right of the
// plant, two candles while lit, then three pieces, taken one by one
const candlesLit = () => LIFE.cues.k1Candles != null && LIFE.cues.k1Cut == null;
function birthdayCake(x, top, t) {
  const c = LIFE.cues;
  if (c.k1Cake == null) return;
  rect(x - 1, top - 1, 11, 1, INK); rect(x, top - 2, 9, 1, '#f4f4ef');
  if (c.k1Cut == null) {
    rect(x, top - 7, 9, 5, INK); rect(x + 1, top - 6, 7, 3, '#d9b27a'); rect(x + 2, top - 5, 2, 1, '#6a4428'); rect(x + 5, top - 6, 1, 2, '#6a4428');
    if (candlesLit()) for (const [cx, col] of [[x + 2, '#f4f4ef'], [x + 6, '#f08fb8']]) { rect(cx, top - 10, 1, 3, col); rect(cx, top - 11, 1, 1, Math.floor(t * 7 + cx) % 2 ? '#ffd24a' : '#ff8a3a'); }
    return;
  }
  const left = 3 - ['k1Piece1', 'k1Piece2', 'k1Piece3'].filter(k => c[k] != null).length;
  for (let i = 3 - left; i < 3; i++) { rect(x + 3 * i, top - 7, 3, 5, INK); rect(x + 1 + 3 * i, top - 6, 2, 3, '#d9b27a'); rect(x + 1 + 3 * i, top - 5, 1, 1, '#6a4428'); }
}

// what the box leaves to see (event sq_kopierer_karton)
export const sq_kopierer_karton_draw = {
  items(items, t) {
    const built = boxBuilt(), ka = built ? 0 : age('path_karton_kult'), kp = age('path_karton_prozess');
    if (!built) items.push([BOX.y, () => {
      const { x, w, y, h } = BOX;
      rect(x, y - h, w, h, INK); rect(x + 1, y - h + 1, w - 2, h - 2, '#c08a52'); rect(x + 1, y - h + 1, w - 2, 2, '#d8a468'); rect(x + w / 2 - 1, y - h + 1, 2, h - 2, '#a87a48');
      line(x + 4, y - h + 9, x + 6, y - h + 6, '#5a3a20'); line(x + 6, y - h + 6, x + 8, y - h + 9, '#5a3a20');
      if (ka) {
        rect(x + 3, y - 16, 12, 9, INK); rect(x + 4, y - 15, 10, 7, '#f4f4ef'); text3(lx, 'K1', x + 5, y - 14, '#2f5f9e');
        rect(x + 3, y - h - 1, 5, 1, '#3a2a20'); rect(x + 15, y - h - 1, 5, 1, '#3a2a20');
        rect(x + 9, y - h - 6, 7, 6, INK); rect(x + 10, y - h - 5, 5, 4, '#b5653a'); rect(x + 10, y - h - 12, 2, 7, '#3f8a4a'); rect(x + 13, y - h - 10, 2, 5, '#3f8a4a'); rect(x + 8, y - h - 9, 2, 3, '#3f8a4a');
        birthdayCake(x + 17, y - h, t);
      } else rect(x + 17, y - h - 5, 5, 5, INK), rect(x + 18, y - h - 4, 3, 3, '#f1f1ea');
      if (kp) {
        rect(x + 3, y - 14, 18, 7, INK); rect(x + 4, y - 13, 16, 5, '#f4f4ef'); for (let i = 0; i < 14; i += 2) rect(x + 5 + i, y - 12, 1, 3, INK); rect(x + 16, y - 20, 6, 6, '#d94141');
        const extra = Math.max(0, kp - 2) + (TR.formAdded ? 1 : 0);
        for (const [fx, fy] of [[x + 2, y - 29], [x + 12, y - 29], [x + 2, y - 21]].slice(0, extra)) { rect(fx, fy, 9, 8, INK); rect(fx + 1, fy + 1, 7, 6, '#f4f4ef'); rect(fx + 2, fy + 2, 5, 1, '#3b82c4'); rect(fx + 2, fy + 4, 4, 1, '#8a8f99'); }
      }
    }]);
    else items.push([BOX.y, () => { const { x, w, y } = BOX; rect(x, y - 28, w, 28, INK); rect(x + 1, y - 27, w - 2, 26, '#d9dde2'); rect(x + 1, y - 27, w - 2, 5, '#b9c0c7'); rect(x + 4, y - 20, 8, 4, '#2a3039'); rect(x + 5, y - 19, 1, 1, '#5dff8a'); rect(x + 2, y - 12, w - 4, 1, '#8f98a2'); }]);
    if (ka >= 3 || (ka === 2 && TR.stool)) items.push([BOX.y + 0.3, () => { rect(389, 125, 9, 3, INK); rect(390, 126, 7, 1, '#d94141'); rect(390, 128, 1, 13, INK); rect(396, 128, 1, 13, INK); rect(390, 135, 7, 1, INK); }]);
    if (ka >= 4 || (ka === 3 && TR.lights)) items.push([BOX.y + 0.4, () => {
      for (let i = 0; i <= 31; i++) rect(362 + i, 93 + Math.round(Math.sin(i / 31 * Math.PI) * 3), 1, 1, '#2a2a2a');
      for (let i = 0; i <= 28; i += 4) rect(362 + i, 94 + Math.round(Math.sin(i / 31 * Math.PI) * 3), 2, 2, ['#ff5a4a', '#f2c230', '#5dff8a', '#5aa9ff'][(i / 4 + Math.floor(t * 2)) % 4]);
    }]);
  },
  lights(L, t) {
    const ka = boxBuilt() ? 0 : age('path_karton_kult');
    if (ka && candlesLit()) L.push({ x: BOX.x + 21, y: BOX.y - BOX.h - 10, r: 10, cut: 0.5, glow: 0.25, c: '255,190,110' });
    if (ka >= 4 || (ka === 3 && TR.lights)) L.push({ x: 377, y: 96, r: 22, cut: 0.45, glow: 0.2, c: '255,200,120' });
  },
};
