import { tx } from '../core/text.js';
import { INK, lx } from './sprites.js';
import { signWidth, text3 } from './rooms.js';
import { lrect } from './furniture.js';

// ---------- what a scene shows and an answer leaves exactly so ----------
// Drawn by the scene that brings it (art/errands.js) and by the trace that
// stands there afterwards (art/leftovers.js): one drawing for both, or the
// new printer would be another one the moment the scene closes.

export const box = (x, y, w, h, c) => { lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, c); };
/** A piece of paper with a word from the text tree on it (`|` breaks the line). */
export const note = (key, x, y, ink, paper = '#f4f4ef') => { const lines = tx(key).split('|'), w = Math.max(...lines.map(signWidth)) + 3; box(x, y, w, lines.length * 6 + 3, paper); lines.forEach((s, i) => text3(lx, s, x + 2, y + 2 + i * 6, ink)); return w; };

// the corridor's wall and floor where the printer stands (art/rooms.js), the
// floor row by row as drawFloor has it, paler where nobody has walked since
export const PRINTER = { x: 398, w: 31, top: 90 };
export function noPrinter() {
  const { x, w, top } = PRINTER;
  lrect(x, top, w, 20, '#c7ced6'); lrect(x, 110, w, 2, '#98a1ab');
  for (let yy = 0; yy < 10; yy++) { const c = yy < 3 ? [143, 151, 141] : [152, 160, 150], k = 1 - Math.max(0, 1 - yy / 7) * 0.22; lrect(x, 112 + yy, w, 1, `rgb(${c.map(v => Math.round(v * k)).join()})`); }
  lrect(x + 1, 113, w - 2, 8, 'rgba(240,244,236,0.28)');
}
// the PrintHub 360 AI, no button on it and one enormous screen: it asks for
// a subscription, or prints for one
export function printHub(t, { paid = false } = {}) {
  noPrinter();
  const { x } = PRINTER, T = 80;
  box(x + 1, T, 29, 42, '#f4f6f8'); lrect(x + 2, T + 1, 27, 2, '#ffffff'); lrect(x + 27, T + 3, 2, 37, '#dfe3e8'); lrect(x + 2, T + 40, 27, 1, '#b9c0c7');
  box(x + 4, T + 4, 22, 19, paid ? '#1f4a33' : '#20304a');
  if (paid) { for (const [dx, dy] of [[8, 13], [9, 14], [10, 15], [11, 14], [12, 13], [13, 12], [14, 11], [15, 10], [16, 9]]) lrect(x + dx + 2, T + dy, 2, 2, '#5dff8a'); }
  else {
    text3(lx, '19', x + 6, T + 7, '#f2c230'); lrect(x + 14, T + 11, 1, 2, '#f2c230'); text3(lx, '99', x + 16, T + 7, '#f2c230'); lrect(x + 6, T + 14, 16, 1, '#9fc6e0'); lrect(x + 6, T + 16, 11, 1, '#9fc6e0');
    box(x + 8, T + 18, 14, 4, Math.floor(t * 1.5) % 2 ? '#5aa9ff' : '#3b6ea8');
  }
  lrect(x + 6, T + 28, 18, 2, '#3b4250'); if (paid) { lrect(x + 8, T + 29, 14, 4, '#f4f4ef'); lrect(x + 10, T + 31, 9, 1, '#9aa3ad'); }
  lrect(x + 13, T + 36, 5, 1, '#5aa9ff');
}

// the fifty rubber mats piled up round a monitor whose desk's top is at y T:
// two walls and a roof of mats, and the smell rising off them
export function matFort(x, T, t) {
  const mat = (mx, my, w, i) => { lrect(mx, my - 2, w, 3, INK); lrect(mx + 1, my - 1, w - 2, 1, ['#e04f8a', '#3a3f48', '#5a6170'][i % 3]); };
  for (let i = 0; i < 9; i++) { mat(x - 9 + (i % 2), T - i * 2, 8, i); mat(x + 18 + (i % 2), T - i * 2, 6, i + 1); }
  for (let i = 0; i < 4; i++) mat(x - 8 + i * 4, T - 18 - i * 2, 33 - i * 8, i);
  const w = Math.floor(t * 3) % 2;
  for (const sx of [-5, 8, 21]) for (let k = 0; k < 4; k++) lrect(x + sx + ((k + w + sx + 8) % 2), T - 28 - k * 2, 1, 1, '#8fae4a');
}
