import { TR, age, given } from '../../week/calendar.js';
import { INK, lx } from '../../art/sprites.js';
import { text3 } from '../../art/rooms.js';
import { rect } from '../live.js';
import { ACT } from '../../sim/acts.js';

// The display hammered in (call_fridge_2c, answer 1): 'Das Ding piept
// traurig und taut langsam ab.' Dark and cracked in the frame where it
// counted down, for the rest of the week; the ice gives way to the thaw. In
// its own scene not before the hammer lands (staging/acts-calls.js).
const HAMMERED = 5.6;
function smashedDisplay() {
  rect(19, 84, 15, 7, INK); rect(20, 85, 13, 5, '#1a1f26');
  for (const [x, y] of [[23, 85], [24, 86], [25, 87], [26, 87], [27, 88], [28, 89], [25, 88], [24, 89], [29, 86], [30, 85]]) rect(x, y, 1, 1, '#c9d0d6');
  rect(21, 91, 1, 1, '#c9d0d6'); rect(31, 91, 1, 1, '#c9d0d6');
}
// what the fridge leaves to see (event call_fridge_1)
export const call_fridge_1_draw = {
  back(t) {
    const fa = age('path_fridge_angry'), smashed = given('call_fridge_2c') === 1 && !(ACT.id === 'call_fridge_2c' && ACT.t - ACT.shown < HAMMERED);
    if (smashed) {
      if (fa === 1 || fa === 2) { rect(17, 80, 19, 40, 'rgba(120,185,235,0.12)'); for (const x of [20, 27, 33]) { const f = (t * 1.2 + x * 0.37) % 1; rect(x, 119 + Math.round(f * 3), 1, 1, '#9fd3ef'); } }
      smashedDisplay();
    } else if (fa === 1) {
      rect(17, 80, 19, 40, 'rgba(120,185,235,0.28)');
      for (let y = 81; y < 120; y += 3) for (let x = 17 + (y % 2 ? 2 : 0); x < 36; x += 4) rect(x, y, 1, 1, '#9fd2f2');
      for (const [x, h] of [[18, 3], [21, 5], [25, 2], [29, 4], [33, 3]]) { rect(x, 93, 1, h, '#8cc6ec'); rect(x, 93, 1, 1, '#ffffff'); }
      rect(19, 84, 15, 7, INK); rect(20, 87, 2, 1, '#ff5a4a'); text3(lx, '20', 23, 85, '#ff5a4a');
    } else if (fa === 2) {
      rect(17, 80, 19, 40, 'rgba(120,185,235,0.12)');
      for (const x of [20, 27, 33]) { const f = (t * 1.2 + x * 0.37) % 1; rect(x, 119 + Math.round(f * 3), 1, 1, '#9fd3ef'); }
      rect(19, 84, 15, 7, INK); rect(21, 87, 2, 1, '#ff5a4a'); text3(lx, '2', 25, 85, '#ff5a4a');
    }
    if (age('path_fridge_clean') === 1 && Math.floor(t * 1.5) % 3 === 0) for (const [x, y] of [[20, 86], [32, 101], [24, 113]]) { rect(x, y - 1, 1, 3, '#ffffff'); rect(x - 1, y, 3, 1, '#ffffff'); }
    if (TR.redNote) { rect(26, 112, 6, 6, INK); rect(27, 113, 4, 4, '#ff8a7a'); rect(27, 114, 4, 1, '#9a2a2a'); }
  },
  items(items, t) {
    const wf = age('path_fridge_wifi');
    if (wf) items.push([129, () => {
      rect(236, 125, 24, 4, INK); rect(237, 126, 22, 2, '#a87a48');
      for (let r = 3 - 3 * Math.min(3, wf); r < 3; r++) for (let c = 0; c < 3; c++) { const bx2 = 237 + c * 7, by2 = 106 + r * 6; rect(bx2, by2, 7, 7, INK); rect(bx2 + 1, by2 + 1, 5, 5, '#f4f4ef'); rect(bx2 + 1, by2 + 3, 5, 1, '#3b82c4'); }
    }]);
    const fa = age('path_fridge_angry');
    if (fa === 2) items.push([125, () => { const w = TR.mopped ? 12 : 30; rect(14, 122, w, 2, 'rgba(120,180,255,0.5)'); rect(16, 124, w - 4, 1, 'rgba(120,180,255,0.35)'); }]);
  },
};
