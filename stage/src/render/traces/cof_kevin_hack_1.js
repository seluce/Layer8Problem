import { rng } from '../../core/util.js';
import { TR, age } from '../../week/calendar.js';
import { INK } from '../../art/sprites.js';
import { rect } from '../live.js';

// what the coffee machine after Kevin leaves to see (event cof_kevin_hack_1)
export const cof_kevin_hack_1_draw = {
  back(t) {
    const kh = age('path_kevin_hack_help'), ki = age('path_kevin_hack_ignore');
    if (kh === 2) {
      for (const [x, y, w, h, a] of SOOT) rect(x, y, w, h, `rgba(24,20,18,${a})`);
      rect(97, 90, 7, 15, INK); rect(98, 91, 5, 13, '#b9c2cb'); rect(98, 91, 5, 2, '#d94141'); rect(99, 95, 1, 7, '#e6ebef');
    }
    if (kh >= 3) { rect(112, 81, 4, 3, '#d94141'); rect(119, 81, 4, 3, '#d94141'); rect(116, 82, 3, 2, '#ff6b5a'); rect(117, 84, 1, 3, '#d94141'); }
    if (ki === 2 && TR.postit) { rect(121, 97, 6, 6, INK); rect(122, 98, 4, 4, '#f6e27a'); rect(122, 100, 4, 1, '#9a8a3a'); }
  },
};

// ---------- drawing: each layer asks every trace in turn ----------
// soot above the burnt-out coffee machine: blotches, thinner the higher they go
export const SOOT = (() => { const r = rng(31), p = []; for (let i = 0; i < 46; i++) { const up = r(), y = Math.round(84 - up * 16), half = Math.round(11 - up * 7); p.push([117 - half + Math.floor(r() * half * 2), y, 1 + Math.floor(r() * 3), 1 + Math.floor(r() * 2), +(0.5 - up * 0.38).toFixed(2)]); } return p; })();
