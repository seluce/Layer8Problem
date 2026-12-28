import { INK, lx, put } from './sprites.js';
import { lrect } from './furniture.js';
import { signWidth, text3 } from './rooms.js';

// What a cold looks like (sim/cold.js, render/cold.js): the nose, the scarf,
// the sneeze, a box of tissues and what has come out of it, Frau Elster's line
// on the floor and Gabi's tea.

/** On the face, in the figure's own numbers: `put` turns it with them. */
export const drawNose = (hl, ht) => { put(hl + 11, ht + 7, 2, 2, '#d9483c'); };
const DROPS = [[1, 0], [3, -1], [4, 1], [6, -2], [7, 1], [9, -1], [10, 2], [12, 0], [14, -2], [15, 2], [17, 0], [19, -1]];
/** The spray from a mouth at (x, y), `k` 0 to 1 of its way: it goes out and
 *  thins. In front of everything, or a screen swallows it. */
export function drawSpray(x, y, dir, k) {
  DROPS.forEach(([dx, dy], i) => { const far = dx / 19, w = i < 5 ? 2 : 1; if (far <= k * 1.5 && far >= (k - 0.5) * 1.5) lrect(dir > 0 ? x + dx : x - dx - w + 1, y + dy + Math.round(k * 2), w, 1, i % 3 ? '#9fd0ec' : '#eaf6fc'); });
}
/** Everybody's own scarf: wool, and a band. */
export const SCARVES = { kevin: ['#4f8a4a', '#e6d9a8'], chantal: ['#c9578f', '#f4dbe8'], lena: ['#d9a03a', '#f6ecd2'], markus: ['#3f6fb0', '#dbe6f2'], wichtig: ['#7a3440', '#d8c7b0'] };

export function drawTissues(x, y) {
  lrect(x, y - 5, 9, 5, INK); lrect(x + 1, y - 4, 7, 3, '#6fb0d8'); lrect(x + 1, y - 2, 7, 1, '#4f90ba');
  lrect(x + 3, y - 8, 4, 3, INK); lrect(x + 3, y - 7, 3, 3, '#f7f7f2'); lrect(x + 5, y - 8, 1, 1, '#f7f7f2');
}
/** Crumpled, on the floor, with no line round it: with one it read as a socket. */
export function drawHanky(x, y) { lrect(x, y + 2, 5, 1, 'rgba(20,22,34,.28)'); lrect(x, y, 5, 2, '#f4f4ef'); lrect(x + 1, y - 1, 2, 1, '#f4f4ef'); lrect(x + 3, y, 1, 1, '#c3cad2'); lrect(x, y + 1, 2, 1, '#d5dae0'); lrect(x + 4, y - 1, 1, 1, '#ffffff'); }
/** The line, as many pieces of it as are stuck down: it runs with the floor. */
export function drawLine(x, y, pieces) { for (let i = 0; i < pieces; i++) lrect(x - Math.round(i * 0.6), y + i * 6, 3, 6, i % 2 ? INK : '#f2c230'); }
export function drawTea(x, y, t, hot) {
  lrect(x, y - 5, 6, 5, INK); lrect(x + 1, y - 4, 4, 3, '#d98a3a'); lrect(x + 1, y - 4, 4, 1, '#f0c078'); lrect(x + 5, y - 4, 2, 3, INK);
  if (!hot) return;
  for (let i = 0; i < 3; i++) { const k = (t * 0.45 + i / 3 + x * 0.13) % 1; lrect(x + 2 + Math.round(Math.sin((k + x) * 5)), y - 7 - Math.round(k * 9), 1, 2, k < 0.6 ? '#e8edf2' : '#d2d9e2'); }
}
/** What Müller says, over his head at (x, y) or, from another floor, out of
 *  the ceiling (`from` -1) or the floor (1): there it has its tail. */
export function drawSaying(words, x, y, from = 0) {
  const w = signWidth(words) + 3, h = 9, x0 = Math.round(x - w / 2), y0 = Math.round(y - h);
  lrect(x0, y0 - 1, w, h + 2, INK); lrect(x0 - 1, y0, w + 2, h, INK); lrect(x0, y0, w, h, '#fffdf4');
  text3(lx, words, x0 + 2, y0 + 2, '#2a2f3d');
  const tail = from < 0 ? [[-2, 4], [-3, 2]] : [[h, 4], [h + 1, 2]];
  tail.forEach(([dy, n]) => { lrect(Math.round(x) - n / 2 - 1, y0 + dy, n + 2, 1, INK); lrect(Math.round(x) - n / 2, y0 + dy, n, 1, '#fffdf4'); });
  if (from < 0) lrect(Math.round(x) - 2, y0 - 1, 4, 1, '#fffdf4'); else lrect(Math.round(x) - 2, y0 + h, 4, 1, '#fffdf4');
}
