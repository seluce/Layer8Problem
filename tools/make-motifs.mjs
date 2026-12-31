/**
 * Draws the pictures that stand beside a scene's text (src/engine/motifs.js).
 *
 *   node tools/make-motifs.mjs          writes public/assets/img/motifs/*.svg
 *
 * The rest of the icons under assets/img are drawings by hand; these are 120
 * small ones in the same manner - one dark line round everything, round
 * corners, a few flat colours - and they are kept as code, so that a colour
 * or the weight of the line is one change and not a hundred and twenty.
 * Vectors, because the pixel look shows them four times as large as the
 * classic one does.
 *
 * A new one: draw it here on the 64 grid, run this, name it in motifs.js.
 * The week suite holds the three together - a drawing nobody uses, a file
 * that no longer matches its code and a scene pointing nowhere all fail.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const OUT = new URL('../public/assets/img/motifs/', import.meta.url).pathname;

// --- the kit ---
const INK = '#141a24';
const C = { steel: '#94a3b8', slate: '#334155', pale: '#cbd5e1', white: '#f1f5f9', green: '#10b981', lime: '#4ade80', amber: '#f59e0b', gold: '#fbbf24', orange: '#d97706', brown: '#7c4a24', dark: '#4a2c17',
  red: '#ef4444', deep: '#b91c1c', pink: '#fb7185', rose: '#f43f5e', blue: '#3b82f6', sky: '#38bdf8', violet: '#8b5cf6', tan: '#d6a267', skin: '#f2c9a0' };
const r = (x, y, w, h, q, f, s = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${s === 2 ? '' : ` stroke-width="${s}"`}/>`;
const c = (x, y, q, f, s = 2) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}"${s === 2 ? '' : ` stroke-width="${s}"`}/>`;
const e = (x, y, a, b, f, s = 2) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}"${s === 2 ? '' : ` stroke-width="${s}"`}/>`;
const p = (d, f = 'none', s = 2) => `<path d="${d}" fill="${f}"${s === 2 ? '' : ` stroke-width="${s}"`}/>`;
/** a line of colour with the dark line round it */
const l = (d, f, w = 3) => `<path d="${d}" fill="none" stroke-width="${w + 4}"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
/** a mark without an outline */
const m = (d, f, w = 2) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
const dot = (x, y, q, f) => `<circle cx="${x}" cy="${y}" r="${q}" fill="${f}" stroke="none"/>`;
const flat = (x, y, w, h, q, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}" stroke="none"/>`;
const g = (t, ...a) => `<g transform="${t}">${a.join('')}</g>`;

/** The file a drawing becomes. */
export const svgOf = (parts) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><g stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${parts.join('')}</g></svg>\n`;

// --- the drawings ---
export const ART = {
  // the kitchen
  machine: [r(12, 8, 40, 48, 5, C.slate), r(17, 13, 30, 11, 2, INK), m('M21 18.5h9', C.lime), dot(42, 18.5, 2, C.red), r(26, 27, 12, 6, 1.5, C.steel), p('M22 41h20v5a7 7 0 0 1-7 7h-6a7 7 0 0 1-7-7z', C.white), p('M42 43h3a3 3 0 0 1 0 7h-4', 'none'), m('M32 34.5v5', C.brown, 2.5), m('M17 27v22', C.steel)],
  beans: [g('rotate(-28 24 34)', e(24, 34, 11, 16, C.brown), m('M24 20c-4 6 4 12 0 28', C.dark, 3)), g('rotate(24 43 38)', e(43, 38, 9, 13, C.brown), m('M43 27c-3 5 3 9 0 22', C.dark, 3))],
  spill: [p('M6 50c0-6 10-5 14-7s8-4 15-2 6 3 13 3 11 3 10 7-11 6-26 6S6 56 6 50z', C.brown), g('rotate(62 30 28)', p('M18 16h24v14a9 9 0 0 1-9 9h-6a9 9 0 0 1-9-9z', C.white), p('M42 20h4a5 5 0 0 1 0 11h-4', 'none'), e(30, 16, 12, 3.5, C.dark))],
  milk: [p('M18 22l6-10h16l6 10v34H18z', C.white), p('M24 12V7h16v5z', C.sky), p('M18 22h28', 'none'), p('M18 34h28v12H18z', C.sky), m('M25 40h14', C.white, 3)],
  fridge: [r(16, 6, 32, 52, 4, C.pale), p('M16 25h32', 'none'), m('M21 13v7M21 31v10', C.slate, 3), dot(40, 13, 2, C.red), m('M29 45h12M29 50h8', C.steel)],
  mould: [p('M18 26h28l-4 29a3 3 0 0 1-3 3H25a3 3 0 0 1-3-3z', C.white), p('M15 26c-3-8 4-10 6-9 0-7 8-9 11-5 4-5 11-2 10 4 5-1 9 5 6 10z', C.green), dot(25, 20, 2.2, C.lime), dot(36, 16, 2.6, C.lime), dot(43, 22, 1.8, C.lime), m('M26 36h12M27 42h10', C.pink, 3), c(28, 21.5, 0.8, INK, 1), c(35, 21.5, 0.8, INK, 1)],
  cake: [p('M8 34c0-3 3-5 6-5h36c3 0 6 2 6 5v18H8z', C.brown), p('M8 36c0-4 3-7 6-7h36c3 0 6 3 6 7-3 5-6 5-8 1-3 6-7 6-9 0-3 5-7 5-9 0-2 6-6 6-9 0-3 4-7 4-8-1-1 2-4 2-5 0z', C.pink), m('M12 46h40', C.dark), p('M5 52h54v4H5z', C.pale), l('M32 28V18', C.sky, 2.5), p('M32 8c4 4 4 8 0 9-4-1-4-5 0-9z', C.amber)],
  cookie: [c(32, 33, 22, C.tan), dot(24, 26, 3, C.dark), dot(38, 24, 2.6, C.dark), dot(42, 37, 3, C.dark), dot(29, 40, 3.2, C.dark), dot(20, 36, 2, C.dark), dot(35, 32, 1.8, C.dark)],
  fruit: [p('M10 34h44c0 12-9 20-22 20S10 46 10 34z', C.tan), m('M15 40h34M19 46h26', C.brown), c(23, 27, 8.5, C.red), c(39, 26, 9, C.lime), p('M27 30c4-12 18-19 26-15-4 2-7 14-18 18z', C.gold), p('M10 34h44', 'none'), l('M23 19l2-5', C.brown, 1.5)],
  piggy: [e(31, 34, 20, 15, C.pink), p('M48 28c5-1 8 1 9 5v5c-1 3-4 4-8 3', C.rose), dot(53, 34, 1.2, INK), dot(53, 38, 1.2, INK), p('M20 47h7v9h-7zM37 47h7v9h-7z', C.rose), p('M36 21l9-6v10z', C.rose), dot(42, 29, 1.8, INK), m('M24 24h10', INK, 3), l('M11 32c-5-1-5-7-1-7', C.rose, 1.5), c(29, 11, 6, C.gold)],
  note: [p('M12 12l36-3 4 32-12 13-24 2z', C.gold), p('M52 41l-13 1 1 12z', C.orange), m('M20 21l24-2M21 29l24-2M22 37l14-1', C.brown, 2.5)],
  notice: [r(11, 12, 42, 44, 3, C.white), r(16, 24, 32, 6, 1, C.red, 0), m('M18 37h28M18 43h28M18 49h16', C.steel, 2.5), c(32, 12, 4.5, C.red)],
  // the server room
  tangle: [l('M8 46c10-30 18-30 22-8s16 14 24-18', C.sky), l('M8 26c12 26 22 28 30 6s12-10 18 14', C.amber), l('M14 54c4-20 14-40 26-42', C.pink), r(4, 43, 9, 8, 1.5, C.slate), r(50, 13, 9, 8, 1.5, C.slate)],
  port: [r(8, 14, 48, 36, 4, C.slate), r(15, 21, 34, 22, 2, INK), p('M20 26h24v8h-5v4H25v-4h-5z', C.steel), m('M25 26v4M29 26v4M35 26v4M39 26v4', C.gold, 1.8), dot(13, 46, 1.6, C.lime), dot(51, 46, 1.6, C.red)],
  heat: [r(10, 12, 26, 44, 3, C.slate), r(14, 17, 18, 8, 1.5, INK), r(14, 29, 18, 8, 1.5, INK), r(14, 41, 18, 8, 1.5, INK), dot(18, 21, 1.8, C.red), dot(18, 33, 1.8, C.red), dot(18, 45, 1.8, C.red), p('M43 12a5 5 0 0 1 10 0v26a9 9 0 1 1-10 0z', C.white), dot(48, 45, 5.5, C.red), m('M48 42V18', C.red, 4)],
  cold: [m('M32 7v50M10.4 19.5l43.2 25M10.4 44.5l43.2-25', INK, 9), m('M32 7v50M10.4 19.5l43.2 25M10.4 44.5l43.2-25', C.sky, 5), m('M26 11l6 6 6-6M26 53l6-6 6 6', C.sky, 3.5), m('M12 27l7-3-1-8M52 27l-7-3 1-8M12 37l7 3-1 8M52 37l-7 3 1 8', C.sky, 3.5), dot(32, 32, 4, C.white)],
  fan: [c(32, 32, 25, C.slate), g('', ...[0, 90, 180, 270].map(a => g(`rotate(${a} 32 32)`, p('M32 32c-9-4-9-16-1-20 7 2 9 12 1 20z', C.steel)))), c(32, 32, 4.5, C.pale), dot(13, 13, 2, C.steel), dot(51, 13, 2, C.steel), dot(13, 51, 2, C.steel), dot(51, 51, 2, C.steel)],
  drip: [l('M6 14h26a8 8 0 0 1 8 8v4', C.steel, 7), r(33, 25, 14, 6, 1.5, C.pale), p('M40 34c5 6 6 9 6 11a6 6 0 0 1-12 0c0-2 1-5 6-11z', C.sky), p('M14 58c2-4 10-5 26-5s18 1 18 5z', C.sky), m('M37 45c0 2 1 3 2 3', C.white, 1.8)],
  battery: [r(10, 18, 44, 34, 4, C.slate), r(16, 11, 10, 7, 1.5, C.steel), r(38, 11, 10, 7, 1.5, C.steel), r(10, 26, 44, 16, 0, C.amber), p('M34 23l-9 13h6l-2 10 10-14h-7z', C.white)],
  lock: [p('M20 30v-9a12 12 0 0 1 24 0v9', 'none', 9), m('M20 30v-9a12 12 0 0 1 24 0v9', C.steel, 5), r(12, 29, 40, 28, 5, C.gold), dot(32, 40, 4, INK), m('M32 41v8', INK, 3.5)],
  door: [r(16, 6, 32, 52, 2, C.steel), r(21, 11, 22, 47, 1, C.slate), r(26, 17, 12, 12, 1, C.sky), dot(38, 39, 2.4, C.gold), m('M8 58h48', INK, 3)],
  safe: [r(8, 9, 48, 44, 4, C.steel), r(14, 15, 36, 32, 2, C.slate), c(32, 31, 10, C.pale), m('M32 21v4M32 37v4M22 31h4M38 31h4', INK), c(32, 31, 3, C.gold), r(12, 53, 8, 5, 1, C.slate), r(44, 53, 8, 5, 1, C.slate)],
  floppy: [p('M9 10h40l6 6v38H9z', C.blue), r(18, 10, 26, 15, 1, C.pale), r(35, 13, 5, 9, 1, C.slate), r(15, 32, 34, 22, 1, C.white), m('M20 38h24M20 44h24M20 50h14', C.steel, 2)],
  tape: [r(6, 14, 52, 36, 4, C.slate), r(12, 19, 40, 9, 1, C.white), c(22, 38, 6.5, C.pale), c(42, 38, 6.5, C.pale), dot(22, 38, 2.2, INK), dot(42, 38, 2.2, INK), m('M17 23.5h22', C.red, 2)],
  drive: [r(12, 6, 40, 52, 4, C.steel), c(32, 28, 15, C.pale), c(32, 28, 4, C.slate), l('M46 50L35 32', C.slate, 3), dot(17, 11, 1.4, INK), dot(47, 11, 1.4, INK), dot(17, 53, 1.4, INK), m('M20 51h12', C.lime, 2.5)],
  rat: [l('M12 46c-9 2-9 10 0 10', C.pink, 2), p('M10 48c0-14 10-22 23-20 3-6 10-6 11-1 7 3 12 9 14 15-2 4-7 6-12 6z', C.steel), c(36, 24, 6.5, C.pink), dot(47, 36, 2, INK), c(58, 42, 2, C.rose), p('M20 48h9M38 48h9', 'none', 4), m('M52 44l7 3M52 46l5 5', INK, 1.3)],
  raccoon: [p('M12 10l12 7M52 10l-12 7', 'none'), p('M11 9l14 6-10 12zM53 9L39 15l10 12z', C.slate), p('M32 13c13 0 21 9 21 19 0 12-11 22-21 24-10-2-21-12-21-24 0-10 8-19 21-19z', C.steel), p('M12 30c5-5 14-5 18 1l-4 9c-6 3-13-1-14-10zM52 30c-5-5-14-5-18 1l4 9c6 3 13-1 14-10z', C.slate), dot(23, 33, 2.8, C.white), dot(41, 33, 2.8, C.white), dot(23.5, 33, 1.4, INK), dot(40.5, 33, 1.4, INK), p('M28 46h8l-4 4.5z', INK)],
  tools: [r(6, 26, 52, 28, 4, C.red), p('M22 26v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6', 'none', 6), m('M22 26v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6', C.steel, 2.5), p('M6 38h52', 'none'), r(27, 34, 10, 9, 1.5, C.gold)],
  screws: [...[[17, 14, -18], [40, 10, 12], [30, 32, -4]].map(([x, y, a]) => g(`translate(${x} ${y}) rotate(${a})`, p('M-2.5 7h5v15L0 26l-2.5-4z', C.pale), m('M-2.5 11l5 2M-2.5 15l5 2M-2.5 19l5 2', C.slate, 1.5), r(-7, 0, 14, 7, 2.5, C.steel), m('M-3 3.5h6', INK, 2)))],
  smoke: [p('M14 38h36l-4 18a3 3 0 0 1-3 2H21a3 3 0 0 1-3-2z', C.slate), p('M11 33h42v6H11z', C.steel), l('M24 28c-6-6 5-9 0-17M34 28c-6-7 6-11 0-20M44 28c-5-5 4-8 0-14', C.pale, 3.5)],
  fire: [p('M33 5c3 10 17 16 17 33 0 12-8 20-18 20s-18-8-18-19c0-8 5-12 7-18 3 3 5 5 5 8 5-5 8-14 7-24z', C.red), p('M33 27c1 7 9 10 9 19 0 7-5 11-10 11s-10-4-10-10c0-5 4-8 5-11 2 1 3 3 3 5 2-3 4-8 3-14z', C.gold)],
  // the server room, continued
  extinguisher: [l('M36 14c12-2 16 6 14 16', C.slate, 2.5), r(18, 18, 24, 40, 8, C.red), r(25, 10, 10, 8, 1.5, C.steel), p('M22 9h18l-3-4H24z', C.slate), r(22, 30, 16, 14, 1.5, C.white), m('M26 35h8M26 39h8', C.red, 2), m('M23 24v2', C.white, 2.5)],
  puddle: [p('M4 48c0-7 11-6 17-9 6-4 16-3 21 0 6 4 18 2 18 10s-13 9-28 9S4 56 4 48z', C.sky), p('M32 6c8 10 10 14 10 19a10 10 0 0 1-20 0c0-5 2-9 10-19z', C.sky), m('M27 25c0 3 1.5 5 4 5', C.white, 2.5), m('M16 48c5-3 9-3 13-2M37 52c4 0 7-1 9-2', C.white, 2.5)],
  coin: [c(32, 32, 25, C.amber), c(32, 32, 18.5, C.gold), m('M27 21v22M27 21h8a5 5 0 0 1 0 10.5h-8M27 31.5h9.5a5.7 5.7 0 0 1 0 11.5H27M31 17v4M31 43v4', C.dark, 3.5)],
  warning: [p('M32 7L59 55H5z', C.gold, 3), m('M32 24v15', INK, 6), dot(32, 47, 3.4, INK)],
  update: [r(6, 11, 52, 42, 4, C.slate), p('M6 22h52', 'none'), dot(12, 16.5, 1.7, C.red), dot(18, 16.5, 1.7, C.gold), dot(24, 16.5, 1.7, C.lime), r(14, 38, 36, 8, 4, INK), flat(16, 40, 24, 4, 2, C.sky), m('M32 26v7M28.5 30l3.5 3.5 3.5-3.5', C.white, 2.5)],
  screen: [r(6, 9, 52, 36, 4, C.steel), r(11, 14, 42, 26, 2, INK), m('M16 20h12M16 26h20M16 32h9', C.lime, 2.5), dot(31, 32, 2, C.lime), r(26, 45, 12, 7, 0, C.steel), r(18, 52, 28, 5, 2, C.steel)],
  skull: [p('M32 7c14 0 23 9 23 21 0 7-3 11-7 14v8a3 3 0 0 1-3 3H19a3 3 0 0 1-3-3v-8c-4-3-7-7-7-14C9 16 18 7 32 7z', C.white), e(23, 30, 6, 6.5, INK), e(41, 30, 6, 6.5, INK), dot(24, 30, 2, C.red), dot(40, 30, 2, C.red), p('M32 35l3.5 6h-7z', INK), m('M26 45v7M32 45v7M38 45v7', INK, 2)],
  mail: [r(6, 14, 52, 38, 4, C.white), p('M7 17l25 19 25-19', 'none'), m('M9 49l16-15M55 49L39 34', C.steel), c(54, 15, 7, C.red), m('M54 11.5v4M54 18.5v0', C.white, 2.5)],
  folder: [p('M6 14a3 3 0 0 1 3-3h15l5 6h26a3 3 0 0 1 3 3v31a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z', C.orange), r(14, 14, 36, 20, 1, C.white), m('M20 20h22M20 25h14', C.steel), p('M6 26h52v25a3 3 0 0 1-3 3H9a3 3 0 0 1-3-3z', C.gold)],
  binder: [r(16, 6, 32, 52, 3, C.blue), r(22, 13, 20, 18, 1.5, C.white), m('M26 19h12M26 24h8', C.slate, 2.5), c(32, 45, 5.5, C.pale), dot(32, 45, 2, INK)],
  form: [r(12, 6, 36, 50, 3, C.white), m('M18 15h24M18 22h24M18 29h14', C.steel, 2.5), g('rotate(-14 39 44)', `<rect x="26" y="37" width="28" height="13" rx="2" fill="none" stroke="${C.red}" stroke-width="3"/>`, m('M31 43.5h18', C.red, 3))],
  clock: [c(32, 33, 24, C.white), m('M32 13v3M32 50v3M12 33h3M49 33h3', INK, 2.5), m('M32 33V20M32 33l9 6', INK, 3.5), dot(32, 33, 2.8, C.red)],
  bug: [l('M14 20l9 7M50 20l-9 7M9 36h13M55 36H42M14 53l9-8M50 53l-9-8', C.slate, 1.5), e(32, 38, 13, 18, C.red), c(32, 18, 7.5, C.slate), m('M32 21v34', INK, 2.5), dot(26, 33, 2.5, INK), dot(38, 33, 2.5, INK), dot(27, 44, 2.5, INK), dot(37, 44, 2.5, INK), m('M28 11l-4-5M36 11l4-5', INK, 2.5)],
  dust: [l('M44 6L30 32', C.brown, 3), p('M20 30l18 9-4 8-22-11z', C.red), p('M12 36l22 11-5 12C20 58 10 53 5 47z', C.gold), m('M14 43l-4 7M20 46l-4 9M26 49l-3 9', C.orange, 2), dot(47, 50, 4, C.steel), dot(54, 55, 3, C.steel), dot(42, 57, 2.5, C.steel)],
  lights: [m('M4 12c14 14 42 14 56 0', INK, 3), ...[[10, 17, C.red], [22, 23, C.gold], [34, 24, C.lime], [46, 21, C.sky], [56, 15, C.pink]].map(([x, y, f]) => p(`M${x - 3} ${y}h6c5 5 4 15-3 18-7-3-8-13-3-18z`, f))],
  camera: [r(6, 18, 52, 36, 5, C.slate), p('M21 18l4-7h14l4 7z', C.steel), c(32, 36, 12.5, C.pale), c(32, 36, 7, C.blue), dot(29.5, 33.5, 2, C.white), dot(50, 25, 2, C.red)],
  cctv: [r(6, 10, 8, 26, 2, C.steel), l('M14 23h10', C.steel, 4), g('rotate(14 38 28)', r(20, 17, 36, 18, 4, C.white), r(50, 20, 9, 12, 2, C.slate), dot(27, 26, 2.2, C.red)), m('M30 47l-6 9M40 49v9M50 47l6 9', C.red, 2.5)],
  play: [r(5, 12, 54, 40, 8, C.red), p('M26 22l17 10-17 10z', C.white)],
  // the office
  printer: [r(17, 6, 30, 18, 1.5, C.white), r(6, 22, 52, 24, 4, C.steel), r(15, 38, 34, 20, 1.5, C.white), m('M21 45h22M21 51h14', C.steel, 2.5), dot(49, 29, 2.3, C.red), m('M12 29h12', C.slate, 3)],
  shredder: [r(20, 5, 24, 18, 1, C.white), m('M25 11h14', C.steel), r(9, 20, 46, 13, 3, C.slate), dot(48, 26.5, 2, C.lime), p('M13 33h38l-3 25H16z', C.steel), m('M21 38v16M27 38v13M32 38v17M37 38v12M43 38v16', C.white, 3)],
  parcel: [p('M32 6l25 12v28L32 58 7 46V18z', C.tan), p('M7 18l25 12 25-12M32 30v28', 'none'), p('M18 12.5l25 12v9l5-2.4v-9L24 10z', C.pale), m('M12 40l8 4', C.brown, 2.5)],
  chair: [r(18, 5, 28, 28, 6, C.blue), r(13, 35, 38, 9, 4, C.blue), l('M32 46v8', C.steel, 3), l('M14 58l18-5 18 5', C.slate, 3), m('M24 12v10', C.sky, 3)],
  desk: [r(18, 9, 28, 20, 2, C.slate), r(22, 13, 20, 12, 1, C.sky), r(29, 29, 6, 5, 0, C.steel), r(4, 34, 56, 7, 2, C.tan), r(9, 41, 7, 17, 0, C.brown), r(38, 41, 17, 17, 1, C.brown), m('M44 49h5', C.gold, 2.5)],
  plant: [p('M32 38C20 36 13 26 14 15c11 1 18 9 18 23z', C.green), p('M32 38c12-2 19-12 18-23-11 1-18 9-18 23z', C.green), p('M32 38c-6-10-5-24 0-32 5 8 6 22 0 32z', C.lime), p('M17 38h30l-4 20H21z', C.orange), r(14, 36, 36, 7, 2, C.amber)],
  dog: [p('M16 14c-9 1-12 14-8 24 5 1 9-3 10-8zM48 14c9 1 12 14 8 24-5 1-9-3-10-8z', C.brown), p('M32 9c12 0 18 8 18 20 0 15-8 27-18 27S14 44 14 29C14 17 20 9 32 9z', C.tan), dot(24, 28, 2.8, INK), dot(40, 28, 2.8, INK), e(32, 41, 9.5, 8, C.white), p('M27 36h10l-5 5z', INK), p('M29 46h6v6a3 3 0 0 1-6 0z', C.pink)],
  wind: [l('M6 24h32c9 0 9-14 0-14-4 0-6 3-6 6', C.pale, 3), l('M6 36h44c10 0 10 15 0 15-4 0-7-3-7-6', C.sky, 3), l('M6 47h22c7 0 7 11 0 11', C.pale, 3)],
  thermostat: [c(32, 32, 25, C.white), c(32, 32, 16, C.slate), `<path d="M16 46a21 21 0 1 1 32 0" fill="none" stroke="${C.red}" stroke-width="3.5"/>`, `<path d="M16 46a21 21 0 0 1 3-30" fill="none" stroke="${C.sky}" stroke-width="3.5"/>`, m('M32 32l8-8', C.gold, 4)],
  elevator: [r(9, 6, 46, 52, 3, C.steel), r(15, 20, 17, 38, 0, C.pale), r(32, 20, 17, 38, 0, C.pale), r(22, 10, 20, 7, 1.5, INK), m('M28 15l2-3 2 3M34 12l2 3 2-3', C.red, 2)],
  key: [c(20, 22, 13, C.gold), c(20, 22, 5, 'none'), dot(20, 22, 4.5, '#2c3350'), p('M29 30l5-5 24 24v8h-8v-5h-5v-5h-5z', C.gold)],
  book: [p('M10 11a4 4 0 0 1 4-4h38v42H14a4 4 0 0 0-4 4z', C.green), p('M10 53a4 4 0 0 1 4-4h38v8H14a4 4 0 0 1-4-4z', C.white), m('M20 17h22M20 24h15', C.white, 3)],
  calendar: [r(8, 12, 48, 44, 4, C.white), p('M8 25V16a4 4 0 0 1 4-4h40a4 4 0 0 1 4 4v9z', C.red), l('M20 7v9M44 7v9', C.steel, 2), ...[0, 1, 2, 3].flatMap(i => [0, 1, 2].map(j => flat(14 + i * 9.5, 30 + j * 8, 6.5, 5, 1, i === 2 && j === 1 ? C.red : C.pale)))],
  chart: [r(6, 8, 52, 48, 3, C.white), r(14, 36, 8, 13, 0, C.sky), r(27, 28, 8, 21, 0, C.sky), r(40, 17, 8, 32, 0, C.green), m('M13 28l12-9 7 4 12-11', C.red, 3)],
  badge: [m('M22 4l10 14L42 4', INK, 7), m('M22 4l10 14L42 4', C.blue, 3.5), r(11, 18, 42, 38, 4, C.white), r(27, 15, 10, 6, 1.5, C.steel), c(24, 34, 6, C.skin), p('M14 49c0-10 20-10 20 0z', C.blue), m('M39 32h8M39 39h8M39 46h5', C.steel, 2.5)],
  parking: [r(9, 5, 46, 42, 6, C.blue), r(29, 47, 6, 12, 0, C.steel), m('M26 37V15h8a7 7 0 0 1 0 14h-8', C.white, 6)],
  car: [p('M8 40l5-3 7-14c1-2 3-3 5-3h15c2 0 4 1 5 3l7 14 5 3v12H8z', C.red), p('M20 35l5-10h14l5 10z', C.sky), r(11, 50, 9, 8, 2, C.slate), r(44, 50, 9, 8, 2, C.slate), dot(16, 43, 3, C.gold), dot(48, 43, 3, C.gold), m('M26 45h12', INK, 3)],
  digger: [l('M30 26L44 10l12 14', C.amber, 5), p('M49 24h11c1 8-3 13-10 14z', C.steel), r(10, 18, 20, 20, 3, C.amber), r(14, 22, 10, 9, 1, C.sky), r(6, 36, 34, 9, 2, C.amber), r(4, 46, 38, 12, 6, C.slate), dot(11, 52, 2.5, C.steel), dot(23, 52, 2.5, C.steel), dot(35, 52, 2.5, C.steel)],
  // on the telephone
  password: [r(5, 20, 54, 24, 5, C.white), ...[14, 25, 36].map(x => m(`M${x} 27v10M${x - 4} 29.5l8 5M${x + 4} 29.5l-8 5`, C.slate, 2.3)), m('M47 25v14', C.blue, 3)],
  disc: [c(32, 32, 25, C.pale), p('M32 7a25 25 0 0 1 22 13l-14 8a9 9 0 0 0-8-5z', C.sky), p('M32 57a25 25 0 0 1-22-13l14-8a9 9 0 0 0 8 5z', C.pink), c(32, 32, 9, C.white), c(32, 32, 3.5, C.slate)],
  globe: [c(32, 32, 25, C.blue), p('M20 11c8-3 14 0 13 6s-8 5-8 10-6 7-10 3-7-8-7-8 4-8 12-11zM38 32c7-3 15 0 18 3-1 8-6 14-11 17-6-3-4-8-7-11s-5-7 0-9z', C.green), `<circle cx="32" cy="32" r="25" fill="none"/>`],
  webcam: [c(32, 25, 19, C.slate), c(32, 25, 11, C.steel), c(32, 25, 6, INK), dot(29.5, 22.5, 2, C.white), dot(45, 13.5, 1.8, C.lime), p('M27 43h10v7h11v7H16v-7h11z', C.steel)],
  phone: [r(17, 4, 30, 56, 5, C.slate), r(21, 11, 22, 38, 1.5, C.sky), dot(32, 54.5, 2.3, C.pale), m('M28 7.5h8', C.steel), r(25, 17, 15, 9, 3, C.white), r(24, 31, 14, 9, 3, C.lime)],
  sheet: [r(6, 9, 52, 46, 3, C.white), p('M6 12a3 3 0 0 1 3-3h46a3 3 0 0 1 3 3v8H6z', C.green), m('M7 31h50M7 43h50M22 21v33M40 21v33', C.steel, 2), flat(24, 33, 14.5, 8.5, 0, C.gold)],
  headset: [p('M11 38v-6a21 21 0 0 1 42 0v6', 'none', 8), m('M11 38v-6a21 21 0 0 1 42 0v6', C.steel, 4), r(6, 33, 11, 18, 4, C.red), r(47, 33, 11, 18, 4, C.red), l('M52 51c0 6-6 7-14 7', C.steel, 2), r(29, 54, 10, 7, 3, C.slate)],
  mask: [p('M8 15c16 6 32 6 48 0 2 20-4 38-24 44C12 53 6 35 8 15z', C.violet), p('M15 29c5-5 11-4 14 2-5 4-11 3-14-2zM49 29c-5-5-11-4-14 2 5 4 11 3 14-2z', C.white), m('M22 43c6 6 14 6 20 0', INK, 3)],
  question: [r(6, 7, 52, 40, 8, C.sky), p('M20 46v12l13-12z', C.sky), m('M21 45.5h12', C.sky, 3), m('M25 20c0-9 15-9 15 0 0 6-7 6-7 12', INK, 5), dot(33, 39, 2.8, INK)],
  money: [r(5, 16, 54, 32, 3, C.green), r(10, 21, 44, 22, 2, C.lime), c(32, 32, 8, C.green), m('M36 28.5h-4a3.5 3.5 0 0 0 0 7h4M27 31h6M27 33.5h6', C.white, 1.8), dot(16, 32, 2, INK), dot(48, 32, 2, INK)],
  cloud: [p('M18 48C2 48 3 29 17 29c0-17 25-20 29-5 16-1 18 24 1 24z', C.white), m('M32 41V30M27 34.5l5-5 5 5', C.sky, 3.5)],
  robot: [m('M32 14V7', INK, 3), c(32, 6, 3, C.red), r(12, 14, 40, 32, 6, C.steel), r(18, 21, 28, 13, 5, INK), dot(26, 27.5, 3, C.lime), dot(38, 27.5, 3, C.lime), m('M24 40h16', INK, 3), r(6, 24, 6, 12, 2, C.slate), r(52, 24, 6, 12, 2, C.slate), p('M20 46h24v11H20z', C.slate)],
  eye: [p('M4 32c14-23 42-23 56 0-14 23-42 23-56 0z', C.white), c(32, 32, 12, C.sky), c(32, 32, 6, INK), dot(29, 29, 2.5, C.white)],
  // lunch
  tray: [r(4, 44, 56, 9, 4, C.steel), e(30, 40, 24, 8, C.white), p('M14 36c2-9 16-13 26-8 8 3 6 10-2 11-9 2-25 3-24-3z', C.tan), p('M38 34c4-5 11-3 11 2 0 3-6 4-9 3z', C.lime), p('M22 25l7-6 5 7z', C.gold)],
  pizza: [p('M6 18C20 6 44 6 58 18L32 59z', C.gold), p('M6 18C20 6 44 6 58 18l-4 6C42 14 22 14 10 24z', C.tan), dot(27, 28, 4, C.red), dot(40, 27, 3.5, C.red), dot(33, 40, 3.8, C.red)],
  sushi: [r(5, 30, 26, 22, 6, C.slate), e(18, 31, 13, 6.5, C.white), e(18, 31, 5, 2.5, C.pink), p('M35 39h24v10a3 3 0 0 1-3 3H38a3 3 0 0 1-3-3z', C.white), p('M32 39c1-10 26-12 29-1-3 5-26 6-29 1z', C.orange), m('M40 33l4 6M48 32l4 6', C.white, 2), l('M10 14L56 8M10 20l46-4', C.brown, 1)],
  doener: [p('M12 26h40L38 58H26z', C.white), p('M9 27c0-14 12-18 23-18s23 4 23 18z', C.tan), p('M10 27c3-6 7 0 10-3s6 3 10 0 6 3 10 0 7 3 14 3l-4 6H14z', C.lime), dot(24, 30, 3, C.red), dot(38, 30, 3, C.red), m('M24 38h16M27 45h10', C.red, 3)],
  burger: [p('M8 27c0-13 12-19 24-19s24 6 24 19z', C.amber), p('M6 30c4-5 8 2 13-1s7 3 13 0 8 3 13 0 9-2 13 1l-3 7H9z', C.lime), r(8, 36, 48, 9, 4, C.dark), p('M9 46h46c0 7-4 10-8 10H17c-4 0-8-3-8-10z', C.amber), m('M22 17h2M32 14h2M41 18h2', C.white, 2.5)],
  shoe: [p('M6 20c5 4 11 3 14-3l14 14 17 6c5 2 7 5 7 10H6z', C.sky), r(5, 45, 54, 8, 4, C.white), m('M26 23l-6 5M31 28l-6 5M37 32l-5 5', C.white, 3), m('M8 38h20', C.blue, 3)],
  dumbbell: [r(16, 28, 32, 8, 0, C.steel), r(9, 16, 10, 32, 3, C.red), r(45, 16, 10, 32, 3, C.red), r(4, 23, 6, 18, 2, C.slate), r(54, 23, 6, 18, 2, C.slate)],
  trolley: [l('M4 12h9l8 30h28', C.steel, 2.5), p('M15 18h44l-6 20H21z', C.sky), m('M29 19l2 18M40 19v18M50 19l-3 18M18 28h38', INK, 2), c(26, 52, 5, C.slate), c(46, 52, 5, C.slate)],
  wallet: [r(6, 16, 52, 38, 5, C.brown), p('M12 16L44 7l4 9z', C.green), p('M6 26h52', 'none'), r(38, 30, 22, 13, 4, C.orange), dot(46, 36.5, 2.8, C.gold)],
  pot: [l('M42 26L54 7', C.steel, 3), p('M9 28h46v20a8 8 0 0 1-8 8H17a8 8 0 0 1-8-8z', C.slate), e(32, 28, 23, 6.5, C.deep), dot(25, 27, 2.3, C.orange), dot(36, 29, 2.3, C.orange), dot(32, 26, 1.6, C.gold), r(2, 34, 8, 6, 2, C.steel), r(54, 34, 8, 6, 2, C.steel)],
  tupper: [p('M9 26h46l-4 29H13z', '#a9d6ea'), p('M14 36h36l-2.5 17h-31z', C.green), r(6, 17, 52, 10, 3, C.sky), dot(26, 44, 2.5, C.lime), dot(36, 41, 2, C.lime)],
  kicker: [c(32, 32, 25, C.white), p('M32 21l10 7-4 12H26l-4-12z', INK), m('M32 21V8M42 28l13-5M38 40l8 12M26 40l-8 12M22 28L9 23', INK, 2.5)],
  fish: [p('M44 32c5-7 9-10 15-11-3 7-3 15 0 22-6-1-10-4-15-11z', C.orange), p('M4 32c8-14 32-18 44 0C36 50 12 46 4 32z', C.orange), dot(15, 29, 2.3, INK), m('M25 22c4 6 4 14 0 20', INK, 2.5), m('M33 28h6M33 35h6', C.gold, 2.5)],
  can: [r(17, 9, 30, 48, 6, C.steel), p('M17 19h30v28H17z', C.green), p('M34 21L24 35h6l-2 10 11-14h-7z', C.gold), m('M25 11.5h14', C.white, 2.5)],
  sandwich: [p('M5 40L32 10l27 30z', C.tan), p('M7 40h50l-3 5H10z', C.lime), p('M10 45h44v5H10z', C.red), r(6, 49, 52, 8, 3, C.tan), m('M24 30l3-3M35 26l3 3M32 35h4', C.brown, 2.5)],
  chocolate: [p('M13 6h38v28H13z', C.dark), m('M26 7v27M38 7v27M14 20h36', C.brown, 2.5), p('M10 32l6-4 5 4 5-4 6 4 6-4 5 4 5-4 6 4v26H10z', C.red), m('M20 45h24', C.gold, 4)],
  sofa: [r(12, 12, 40, 28, 7, C.violet), r(4, 27, 12, 25, 5, C.violet), r(48, 27, 12, 25, 5, C.violet), r(13, 34, 38, 15, 4, '#a78bfa'), r(9, 51, 6, 7, 1, C.slate), r(49, 51, 6, 7, 1, C.slate), p('M32 35v13', 'none')],
  // people and situations
  crowd: [c(15, 23, 7, C.skin), c(49, 23, 7, C.skin), p('M3 50c0-24 24-24 24 0zM37 50c0-24 24-24 24 0z', C.steel), c(32, 20, 9, C.skin), p('M16 57c0-32 32-32 32 0z', C.blue)],
  gossip: [r(4, 8, 36, 26, 7, C.white), p('M12 33v11l11-11z', C.white), m('M13 32.5h9', C.white, 3), r(26, 26, 34, 24, 7, C.pink), p('M52 49v10L41 49z', C.pink), m('M42 48.5h9', C.pink, 3), m('M13 17h18M13 24h11', C.steel, 3), dot(36, 38, 2.3, INK), dot(43, 38, 2.3, INK), dot(50, 38, 2.3, INK)],
  shout: [p('M8 26h13L47 9v44L21 38H8z', C.red), p('M12 38h10l4 18h-9z', C.slate), r(5, 25, 8, 14, 2, C.steel), m('M53 20l6-5M54 31h7M53 42l6 5', C.gold, 3.5)],
  sleep: [m('M8 40h16L8 56h16', INK, 8), m('M8 40h16L8 56h16', C.sky, 4), m('M27 22h14L27 36h14', INK, 7), m('M27 22h14L27 36h14', C.sky, 3.5), m('M45 6h11L45 18h11', INK, 6), m('M45 6h11L45 18h11', C.sky, 3)],
  firstaid: [r(6, 18, 52, 38, 5, C.white), p('M22 18v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6', 'none', 6), m('M22 18v-6a4 4 0 0 1 4-4h12a4 4 0 0 1 4 4v6', C.steel, 2.5), p('M27 25h10v7h7v10h-7v7H27v-7h-7V32h7z', C.red)],
  handshake: [p('M4 20l12-5 8 6-9 20-11-3z', C.blue), p('M60 20l-12-5-8 6 9 20 11-3z', C.slate), p('M22 22l11-3 9 3 7 17c-3 5-6 4-7 3-1 5-5 5-7 3-2 4-6 3-7 1-5 2-7-1-8-4l-4-4z', C.skin), m('M33 25l-6 8c4 3 8 0 9-4l11 11', INK, 2.5)],
  heart: [p('M32 56C10 40 5 30 6 21 8 8 25 6 32 19 39 6 56 8 58 21c1 9-4 19-26 35z', C.rose), m('M15 20c1-4 4-6 8-5', C.white, 3.5)],
  trophy: [p('M18 9h28v15c0 10-6 16-14 16s-14-6-14-16z', C.gold), p('M18 14H8c0 10 4 15 11 16M46 14h10c0 10-4 15-11 16', 'none', 6), m('M18 14H8c0 10 4 15 11 16M46 14h10c0 10-4 15-11 16', C.amber, 2.5), r(28, 40, 8, 9, 0, C.amber), r(18, 49, 28, 8, 2, C.slate), m('M25 14v9', C.white, 3)],
  bulb: [p('M32 5c12 0 19 9 19 19 0 9-6 12-8 20H21c-2-8-8-11-8-20C13 14 20 5 32 5z', C.gold), r(21, 44, 22, 8, 2, C.steel), r(25, 52, 14, 7, 3, C.slate), m('M25 26l5 5v12M39 26l-5 5v12', C.orange, 2.5)],
  moon: [p('M42 7A26 26 0 1 0 57 42 21 21 0 0 1 42 7z', C.gold), m('M50 14v8M46 18h8', C.white, 2.5), dot(56, 30, 1.8, C.white)],
  usb: [r(7, 22, 34, 20, 4, C.slate), r(41, 25, 16, 14, 1, C.pale), dot(47, 29, 1.5, INK), dot(47, 35, 1.5, INK), m('M14 32h16', C.lime, 3.5), dot(35, 32, 2, C.red)],
  headphones: [p('M10 40v-8a22 22 0 0 1 44 0v8', 'none', 9), m('M10 40v-8a22 22 0 0 1 44 0v8', C.slate, 5), r(5, 35, 14, 22, 5, C.violet), r(45, 35, 14, 22, 5, C.violet), m('M10 41v10M54 41v10', '#a78bfa', 3)],
  glass: [p('M12 14h40l-4 40a4 4 0 0 1-4 4H20a4 4 0 0 1-4-4z', C.pale), p('M14.5 32h35L47 54a3 3 0 0 1-3 3H20a3 3 0 0 1-3-3z', C.amber), g('rotate(14 28 36)', r(21, 29, 13, 13, 2, C.white)), g('rotate(-12 41 42)', r(35, 37, 11, 11, 2, C.white))],
  smartplug: [r(14, 6, 36, 36, 8, C.white), dot(25, 23, 3.5, INK), dot(39, 23, 3.5, INK), p('M35 38L22 52h9l-4 10 15-15h-9z', C.gold), dot(32, 12, 1.8, C.lime)],
  stage: [r(8, 6, 48, 6, 2, C.slate), r(11, 12, 42, 28, 0, C.white), m('M18 20h18M18 27h26M18 34h12', C.steel, 2.5), l('M32 41v8M32 49L21 58M32 49l11 9', C.steel, 1.5), dot(46, 20, 3, C.red)],
  walk: [e(21, 22, 8, 12, C.sky), e(43, 34, 8, 12, C.pink), e(19, 42, 6, 5.5, C.sky), e(41, 54, 6, 5.5, C.pink)],
  aquarium: [r(5, 12, 54, 44, 4, C.sky), p('M5 20h54', 'none'), p('M20 36c5-8 16-8 21 0-5 8-16 8-21 0zM41 36l8-6v12z', C.orange), dot(27, 35, 1.7, INK), m('M50 13l-7 10 5 6-6 8', INK, 2), m('M12 55c0-7 4-6 3-12M17 55c0-4 3-5 2-9', C.green, 3)],
  police: [p('M32 5l22 8v16c0 15-9 24-22 30C19 53 10 44 10 29V13z', C.blue), p('M32 17l4.3 8.8 9.7 1.4-7 6.8 1.7 9.6L32 39l-8.7 4.6 1.7-9.6-7-6.8 9.7-1.4z', C.gold)],
  // what the rest needed
  paw: [e(32, 43, 15, 13, C.brown), e(12, 28, 6, 8, C.brown), e(25, 15, 6, 8.5, C.brown), e(41, 15, 6, 8.5, C.brown), e(53, 28, 6, 8, C.brown), dot(27, 41, 3, C.tan), dot(37, 41, 3, C.tan)],
  ram: [r(4, 19, 56, 22, 2, C.green), ...[10, 22, 34, 46].map(x => r(x, 24, 9, 10, 1, INK)), p('M8 41h48v6H36l-3-3-3 3H8z', C.gold), m('M14 42v4M20 42v4M26 42v4M40 42v4M46 42v4M51 42v4', C.orange, 1.8)],
  donut: [c(32, 33, 24, C.tan), p('M32 10c14 0 24 9 23 23-1 5-5 3-7 6s-5 6-9 5-5 4-9 3-6-5-10-5-5-4-8-5-3-5-3-7C10 18 19 10 32 10z', C.pink), c(32, 32, 7.5, '#2c3350'), m('M20 20l3 3M31 15v4M43 20l-3 3M48 31h-4M16 32h4M24 41l2-2M41 40l2 2', C.white, 2.5)],
  ball: [c(32, 32, 24, C.red), `<path d="M17 25c3-7 9-9 14-9" fill="none" stroke="${C.white}" stroke-width="4"/>`, m('M44 43c-3 4-7 6-12 6', C.deep, 3.5)],
  sugar: [p('M8 34l14-6 14 6v14l-14 7-14-7z', C.white), p('M8 34l14 6 14-6M22 40v15', 'none'), p('M29 18l14-6 14 6v14l-14 7-14-7z', C.white), p('M29 18l14 6 14-6M43 24v15', 'none'), dot(48, 50, 1.5, C.white), dot(54, 46, 1.5, C.white), dot(43, 54, 1.5, C.white), dot(17, 21, 1.5, C.white)],
  mug: [p('M42 24h7a8 8 0 0 1 0 17h-7', 'none', 7), m('M42 24h7a8 8 0 0 1 0 17h-7', C.sky, 3), p('M10 16h34v32a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z', C.sky), e(27, 16, 17, 4.5, C.dark), p('M27 44c-8-5-10-9-8-13 3-4 7-2 8 1 1-3 5-5 8-1 2 4 0 8-8 13z', C.white), m('M41 21l-3 7 3 5', INK, 1.5)],
  microwave: [r(4, 14, 56, 36, 4, C.steel), r(10, 20, 32, 24, 2, INK), p('M17 38h18l-3 4H20z', C.white), m('M21 33c-2-2 2-3 0-6M27 33c-2-2 2-3 0-6', C.orange, 2), r(46, 20, 10, 6, 1, INK), m('M48.5 23h5', C.lime, 2), dot(51, 33, 2.5, C.slate), dot(51, 41, 2.5, C.red), r(9, 50, 8, 4, 0, C.slate), r(47, 50, 8, 4, 0, C.slate)],
  music: [l('M22 46V14l30-6v32', C.violet, 4), p('M20 13l34-7v9l-34 7z', C.violet), e(16, 47, 9, 7, C.violet), e(46, 41, 9, 7, C.violet)],
  mettigel: [p('M5 45c0-16 12-24 27-24 15 0 27 9 27 24 0 5-4 7-8 7H16c-6 0-11-2-11-7z', C.pink), ...[[17, 28], [25, 21], [34, 19], [43, 21], [51, 28], [30, 30], [40, 31]].map(([x, y]) => p(`M${x} ${y}l-3-11 7 9z`, C.white)), dot(14, 41, 2.2, INK), c(5.5, 45, 2.5, INK, 1), r(3, 52, 58, 5, 2, C.pale)],
  wasp: [e(20, 17, 9, 13, C.pale), e(38, 15, 9, 13, C.pale), p('M12 38c0-9 9-13 19-13 12 0 21 6 26 13-5 7-14 13-26 13-10 0-19-4-19-13z', C.gold), m('M27 26v24M35 26v24M43 29v18', INK, 4.5), dot(18, 36, 2.3, INK), m('M15 27l-7-6M20 25l-3-8', INK, 2)],
  gamepad: [p('M17 18h30c9 0 14 12 14 25 0 9-9 9-13 1l-2-4H18l-2 4c-4 8-13 8-13-1 0-13 5-25 14-25z', C.slate), m('M20 25v10M15 30h10', C.white, 4), dot(44, 26, 2.8, C.red), dot(50, 31, 2.8, C.sky), dot(43, 35, 2.8, C.lime)],
  wifi: [m('M6 25c15-15 37-15 52 0M15 35c10-10 24-10 34 0M24 45c5-5 11-5 16 0', INK, 9), m('M6 25c15-15 37-15 52 0M15 35c10-10 24-10 34 0M24 45c5-5 11-5 16 0', C.sky, 5), c(32, 53, 4.5, C.sky)],
  toner: [r(5, 9, 12, 34, 2, C.sky), r(19, 9, 12, 34, 2, C.rose), r(33, 9, 12, 34, 2, C.gold), r(47, 9, 12, 34, 2, C.slate), r(3, 6, 58, 8, 2, C.steel), p('M25 47c4 5 5 7 5 9a5 5 0 0 1-10 0c0-2 1-4 5-9z', C.rose)],
  tears: [c(32, 32, 25, C.gold), m('M17 27l8-4M47 27l-8-4', INK, 3), dot(23, 32, 2.8, INK), dot(41, 32, 2.8, INK), m('M23 47c5-7 13-7 18 0', INK, 3.5), p('M47 35c5 6 6 9 6 11a5.5 5.5 0 0 1-11 0c0-2 1-5 5-11z', C.sky)],
  mouse: [l('M32 16c0-10 14-4 14-12', C.steel, 1.5), r(15, 14, 34, 46, 17, C.white), p('M15 34h34M32 14v20', 'none'), r(28, 20, 8, 11, 4, C.sky), m('M23 48c4 5 14 5 18 0', C.steel, 2.5)],
  // the excuses (engine/excuses.js)
  socket: [r(9, 9, 46, 46, 7, C.white), c(32, 32, 17, C.pale), dot(25, 32, 3.4, INK), dot(39, 32, 3.4, INK), p('M29 15h6v5h-6zM29 44h6v5h-6z', C.steel), m('M48 15v0', C.red, 4)],
  pane: [r(7, 6, 50, 48, 2, C.tan), flat(12, 11, 18, 17, 0, C.sky), flat(34, 11, 18, 17, 0, C.sky), flat(12, 32, 18, 17, 0, C.sky), flat(34, 32, 18, 17, 0, C.sky), m('M15 23l9-9M37 23l5-5M15 45l11-11', C.white, 3), g('rotate(-20 45 43)', r(35, 35, 20, 14, 5, C.gold), m('M40 40h10M40 44h7', C.orange, 2)), r(4, 53, 56, 6, 2, C.brown)],
  pigeon: [l('M29 50v8M37 50v8', C.orange, 1.5), p('M22 16c3-9 17-9 19 1 1 6 0 9 4 14 5 6 12 10 15 18-10 3-32 6-39-3-5-7-1-17 1-22z', C.steel), p('M34 34c9-2 17 5 20 13-9 3-20 1-24-4-2-4 0-8 4-9z', C.slate), p('M22 20c5 5 13 5 20 1 0 5 1 7 3 10-7 5-20 5-24-1 1-4 1-7 1-10z', C.green), p('M22 15l-9 4 9 2z', C.gold), c(29, 14, 3.6, C.red), dot(29, 14, 1.6, INK)],
  scrap: [p('M12 9l11 3 8-4 9 4 12-2-3 13 5 10-4 9 1 13-12-3-9 4-8-4-11 3 2-12-4-10 4-10z', C.white), m('M18 21c3-5 5 4 8 0s5 3 8-1 5 3 10 0', C.blue, 2.5), m('M19 31c4-4 5 3 9 0s4 3 7 0', C.blue, 2.5), m('M19 42c3-5 6 4 9-1s6 4 9-1 5 2 7 0', C.blue, 2.5)],
  rissole: [e(32, 43, 27, 11, C.white), e(32, 41, 20, 7, C.pale, 0), p('M14 33c0-12 10-18 20-17 11 1 18 7 17 16-1 8-10 11-19 11s-18-2-18-10z', C.brown), m('M22 27l5 9M31 24l5 11M40 25l4 8', C.dark, 3), m('M20 25c2-3 5-4 7-4', C.orange, 2.5), p('M45 45c3-4 9-4 10-1 1 4-5 5-10 1z', C.lime)],
  compass: [c(32, 32, 26, C.gold), c(32, 32, 20, C.white), m('M32 14v4M32 46v4M14 32h4M46 32h4', INK, 2.5), g('rotate(38 32 32)', p('M32 16l5.5 16h-11z', C.red), p('M32 48l5.5-16h-11z', C.slate)), dot(32, 32, 2.6, C.gold)],
  blind: [r(6, 5, 52, 8, 2, C.steel), p('M10 13h44v14L10 41z', C.sky), m('M10 20h44M10 27h44M10 34l22-7', C.blue, 2), p('M9 39l46-15 1.5 4.5-46 15z', C.pale), l('M50 13v36', C.white, 1), c(50, 52, 4, C.gold)],
  scissors: [g('rotate(24 32 30)', p('M29 4c4 6 6 14 5 32h-5z', C.pale)), g('rotate(-24 32 30)', p('M35 4c-4 6-6 14-5 32h5z', C.steel)), c(20, 48, 9, 'none', 7), c(44, 48, 9, 'none', 7), `<circle cx="20" cy="48" r="9" fill="none" stroke="${C.red}" stroke-width="4"/><circle cx="44" cy="48" r="9" fill="none" stroke="${C.red}" stroke-width="4"/>`, dot(32, 32, 2.6, INK)],
  noodles: [p('M6 32h52c0 14-9 24-20 25H26C15 56 6 46 6 32z', C.sky), p('M9 32c0-5 5-9 9-8 1-6 9-8 13-5 4-5 13-3 13 3 6-1 11 4 11 10z', C.gold), m('M16 30c0-5 7-5 7 0M27 29c0-7 9-7 9 0M40 30c0-5 7-5 7 0M22 24c3-3 6-3 8 0', C.orange, 2.5), dot(37, 23, 2.6, C.red), dot(20, 26, 2.2, C.lime), dot(46, 27, 2.2, C.lime), l('M46 24L58 6', C.steel, 2.5), m('M12 40c2 8 8 12 14 13', C.white, 2)],
  bolt: [p('M36 4L13 36h14l-6 24 30-35H36l8-21z', C.gold), m('M35 10L22 29', C.white, 2.5), m('M52 10l5-4M55 20h6M7 46l-4 4M10 54l-2 6', C.sky, 3)],
  tissue: [p('M20 30c-6-9 1-22 8-25 2 5 5 6 9 3 0 7 9 9 8 15-1 4-3 5-4 7z', C.white), r(6, 28, 52, 28, 4, C.sky), e(32, 31, 15, 3.6, INK, 0), p('M21 31c1-4 3-6 4-9 5 4 12 4 15 1 0 4 2 5 2 8z', C.white, 0), dot(16, 44, 3, C.white), dot(27, 49, 3, C.white), dot(38, 44, 3, C.white), dot(49, 49, 3, C.white)],
  tube: [r(4, 13, 56, 9, 2, C.steel), r(7, 22, 6, 9, 1.5, C.slate), r(51, 22, 6, 9, 1.5, C.slate), r(12, 23, 40, 8, 4, C.white), m('M17 27h30', C.gold, 2.5), m('M20 38l-4 7M32 38v9M44 38l4 7', C.gold, 3.5), m('M26 53c2-2 4-2 6 0s4 2 6 0', C.sky, 3)],
  ear: [p('M20 34c-5-10-2-28 14-28 14 0 20 12 15 24-3 7-9 8-11 15-2 8-6 13-12 13s-9-6-8-12c1-5 4-7 2-12z', C.skin), m('M26 27c-1-8 3-13 9-13 6 0 9 5 7 11-2 5-7 6-8 11', C.brown, 3), m('M29 36c4-1 5 3 3 6', C.brown, 3), m('M8 20c-3 6-3 13 0 19', C.sky, 3.5)],
  cushion: [p('M9 15c9 4 37 4 46 0 3 0 4 3 3 5-4 8-4 16 0 24 1 2 0 5-3 5-9-4-37-4-46 0-3 0-4-3-3-5 4-8 4-16 0-24-1-2 0-5 3-5z', C.rose), m('M17 24c10 4 20 4 30 0M17 40c10-4 20-4 30 0', C.pink, 3), dot(32, 32, 3, C.gold)],
  pen: [p('M7 47c12-9 14 7 22 0s8-5 12-2 8 2 15-3', 'none', 6), m('M7 47c12-9 14 7 22 0s8-5 12-2 8 2 15-3', C.blue, 3), g('rotate(38 40 22)', r(36, -2, 9, 26, 2, C.slate), r(36, 7, 9, 4, 0, C.gold), p('M36 24h9l-4.5 14z', C.pale), m('M40.5 28v5', INK, 1.5))],
  iron: [p('M6 50c0-14 10-22 24-22h22l6 22z', C.sky), p('M4 50h56v6H4z', C.pale), p('M27 28c0-9 5-13 12-13h12l3 13h-6l-1-6H39c-4 0-5 2-5 6z', C.slate), c(43, 39, 4, C.red), m('M14 43c3-5 8-7 13-7', C.white, 2.5), l('M54 18c5-2 4-9 0-12', C.steel, 1.5)],
  cooler: [p('M21 4h22v5l3 5v13H18V14l3-5z', C.sky), m('M23 14v9', C.white, 3), dot(37, 18, 2.4, C.white), dot(32, 11, 1.8, C.white), r(14, 27, 36, 32, 3, C.white), r(20, 33, 24, 13, 2, C.slate), r(24, 34, 5, 5, 1, C.blue), r(35, 34, 5, 5, 1, C.red), p('M23 40h7l-1 6h-5z', C.pale), m('M21 52h22', C.steel, 2.5)],
  jacket: [m('M32 12c0-4 6-4 6-8 0-3-5-4-7-1', INK, 3), p('M24 12l8 5 8-5 12 6 7 26-9 3-3-11v22H17V36l-3 11-9-3 7-26z', C.orange), p('M24 12l8 13 8-13-8 5z', C.dark), m('M32 26v32', INK, 2), dot(36, 34, 1.6, C.gold), dot(36, 44, 1.6, C.gold), m('M21 45h7M36 51h7', C.dark, 2.5)],
  punch: [p('M8 26c8-13 30-17 48-13v9c-14-2-30 2-38 13z', C.red), r(6, 38, 52, 12, 3, C.slate), r(18, 30, 7, 9, 1, C.steel), r(39, 26, 7, 13, 1, C.steel), m('M16 26c8-7 20-10 32-9', C.pink, 2.5), ...[[10, 57, C.white], [20, 59, C.gold], [30, 56, C.white], [41, 59, C.sky], [51, 56, C.white]].map(([x, y, f]) => c(x, y, 2.4, f, 1.2))],
  radiator: [r(3, 20, 58, 5, 2, C.steel), r(3, 47, 58, 5, 2, C.steel), ...[8, 18, 28, 38, 48].map(x => r(x, 13, 8, 44, 3.5, C.white)), c(57, 50, 5, C.red), m('M15 8c-2-2 2-3 0-5M31 8c-2-2 2-3 0-5M47 8c-2-2 2-3 0-5', C.sky, 2.5)],
  clip: [p('M22 20v26a10 10 0 0 0 20 0V16a7 7 0 0 0-14 0v28a3.5 3.5 0 0 0 7 0V22', 'none', 8), m('M22 20v26a10 10 0 0 0 20 0V16a7 7 0 0 0-14 0v28a3.5 3.5 0 0 0 7 0V22', C.sky, 4)],
  roll: [r(4, 8, 56, 5, 2, C.steel), p('M24 13h22a10 14 0 0 1 0 28H24z', C.white), p('M36 40v18l4-2 4 3 4-3 4 2V34', C.white), e(24, 27, 10, 14, C.white), e(24, 27, 4, 6, C.tan), m('M40 48h9', C.steel, 1.8)],
  soap: [r(20, 26, 26, 33, 6, C.pink), r(26, 18, 14, 8, 1.5, C.white), p('M30 18v-7H14v-5h22a4 4 0 0 1 4 4v8z', C.white), r(25, 36, 16, 13, 2, C.white), m('M29 42.5h8', C.rose, 2.5), c(12, 20, 4, C.sky, 1.5), c(8, 31, 5.5, C.sky, 1.5), c(14, 42, 3.2, C.sky, 1.5), dot(6.5, 29.5, 1.4, C.white)],
  pens: [...[[17, C.red], [26, C.gold], [35, C.sky], [44, C.lime]].map(([x, f]) => `<path d="M${x} 32V12l3.5-8 3.5 8v20z" fill="${f}"/>`), m('M18 12h5M27 12h5M36 12h5M45 12h5', INK, 1.6), p('M12 28h40l-3 30H15z', C.slate), m('M18 36h28', C.steel, 2.5)],
  // the photos of the chats (engine/chat.js, 8.2)
  throne: [p('M14 58V12l6-6 6 5 6-7 6 7 6-5 6 6v46z', C.gold), r(20, 14, 24, 22, 4, C.deep), c(32, 21, 7, C.skin), p('M20 44c0-19 24-19 24 0z', C.violet), r(12, 42, 40, 12, 3, C.deep), l('M10 34v24', C.gold, 4), l('M54 34v24', C.gold, 4), r(22, 32, 20, 15, 1, C.white), m('M25 36h14M25 40h6M25 43h6M34 40h5v3h-5z', C.slate, 1.6), m('M29 23c2 2 4 2 6 0', INK, 1.6), dot(29.5, 20, 1.1, INK), dot(34.5, 20, 1.1, INK), p('M25 15l3 2 4-5 4 5 3-2v-5H25z', C.gold, 1.6)],
  clay: [m('M15 25c-10-4-13 14 1 17M49 22c11 0 10 18-1 17', INK, 9), m('M15 25c-10-4-13 14 1 17M49 22c11 0 10 18-1 17', C.steel, 4.5), p('M16 20c3-6 30-9 33-1 3 9-3 13 0 22 1 9-6 13-17 13S13 51 15 42c2-8-3-14 1-22z', C.steel), e(32.5, 18, 15, 5, C.slate), dot(25, 31, 2, C.slate), dot(39, 29, 2.6, C.slate), m('M26 41c4 2 9 1 12-2', C.slate, 2.5), m('M20 27c-1 4 1 6 0 10', C.pale, 2.5), p('M6 55h52l-4 5H10z', C.white)],
  pipe: [p('M4 14h30a14 14 0 0 1 14 14v30H34V30a2 2 0 0 0-2-2H4z', C.steel), r(2, 10, 8, 22, 2, C.slate), r(30, 48, 22, 8, 2, C.slate), r(20, 10, 7, 22, 2, C.pale), m('M12 18h6M30 18h5c5 0 8 4 8 9v8', C.white, 2.5), dot(6, 15, 1.4, C.pale), dot(6, 27, 1.4, C.pale), dot(35, 52, 1.4, C.pale), dot(47, 52, 1.4, C.pale)],
  roof: [r(5, 5, 54, 54, 5, C.sky), p('M12 27c-5 0-5-8 1-8 0-7 11-8 12-1 6 0 6 9 0 9z', C.white), p('M38 18c-3 0-3-5 1-5 1-4 7-4 7 0 4 0 4 5 0 5z', C.white, 1.6), p('M5 43l30-7 24 6v12a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5z', C.slate), p('M5 43l30-7 24 6v5l-24-6-30 7z', C.steel), l('M47 40V25', C.pale, 2), m('M41 28h12M43 33h8', INK, 2)],
  chairs: [g('translate(-3 6) scale(.72)', r(12, 4, 22, 28, 4, C.brown), m('M19 9v18M27 9v18', C.tan, 2.5), r(8, 33, 32, 9, 3, C.tan), l('M12 44v18', C.brown, 3), l('M36 44v18', C.brown, 3)), g('translate(27 13) scale(.72)', r(12, 4, 22, 28, 4, C.brown), m('M19 9v18M27 9v18', C.tan, 2.5), r(8, 33, 32, 9, 3, C.tan), l('M12 44v18', C.brown, 3), l('M36 44v18', C.brown, 3))],
  bulbout: [p('M32 5c12 0 19 9 19 19 0 9-6 12-8 20H21c-2-8-8-11-8-20C13 14 20 5 32 5z', C.slate), r(21, 44, 22, 8, 2, C.steel), r(25, 52, 14, 7, 3, INK), m('M25 26l5 5v12M39 26l-3 3', C.steel, 2.5), m('M21 17c2-4 5-6 9-6', C.steel, 3)],
  mugs: [g('translate(22 -2) scale(.68)', p('M42 24h7a8 8 0 0 1 0 17h-7', 'none', 7), m('M42 24h7a8 8 0 0 1 0 17h-7', C.amber, 3), p('M10 16h34v32a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z', C.amber), e(27, 16, 17, 4.5, C.dark)), g('translate(-3 15) scale(.8)', p('M42 24h7a8 8 0 0 1 0 17h-7', 'none', 7), m('M42 24h7a8 8 0 0 1 0 17h-7', C.pale, 3), p('M10 16h34v32a8 8 0 0 1-8 8H18a8 8 0 0 1-8-8z', C.pale), e(27, 16, 17, 4.5, C.dark), m('M17 30h20', C.blue, 4)), m('M14 20c-3-4 3-6 0-11M23 20c-3-4 3-6 0-11', C.pale, 2.5)],
  mic: [r(22, 5, 20, 33, 10, C.steel), m('M27 14h10M27 20h10M27 26h10', C.slate, 2.5), m('M14 27c0 24 36 24 36 0', INK, 7), m('M14 27c0 24 36 24 36 0', C.red, 3), l('M32 46v9', C.red, 3), l('M21 57h22', C.red, 3)],
  // Stefan, the mascot of the first floor, for his personnel file (8.3)
  stone: [p('M9 50C3 39 9 25 20 18c10-7 25-5 32 5 7 9 9 20 3 27-5 6-41 6-46 0z', C.steel), m('M16 30c3-6 8-9 14-10', C.pale, 3), m('M41 46l7-3M14 44l5 2', C.slate, 2), c(25, 33, 6, C.white), c(41, 32, 6, C.white), dot(27, 35, 2.8, INK), dot(39, 30, 2.8, INK), m('M29 45c3 2 7 2 9 0', INK, 2.2)],
  // the theme weeks (8.3)
  thermos: [r(20, 16, 24, 42, 6, C.green), r(23, 5, 18, 12, 3, C.steel), r(20, 24, 24, 5, 0, C.steel), p('M44 32h5a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-5', 'none', 7), m('M44 32h5a5 5 0 0 1 5 5v6a5 5 0 0 1-5 5h-5', C.steel, 3), m('M26 35v16', C.lime, 3), r(5, 46, 13, 12, 2.5, C.pale), m('M9 41c-2-3 2-4 0-7M14 41c-2-3 2-4 0-7', C.pale, 2.5)],
  suitcase: [m('M25 20V7h14v13', INK, 7), m('M25 20V7h14v13', C.steel, 3), r(12, 18, 40, 35, 5, C.rose), m('M21 23v25M43 23v25', C.deep, 2.5), r(27, 31, 10, 7, 1.5, C.gold), c(19, 56, 4, C.slate), c(45, 56, 4, C.slate), dot(17, 24, 1.2, C.white)],
  clipboard: [r(11, 9, 42, 50, 4, C.brown), r(16, 15, 32, 39, 1, C.white), r(23, 5, 18, 10, 3, C.steel), dot(32, 8.5, 1.6, INK), m('M27 26h16M27 35h16M27 44h9', C.steel, 2.5), m('M19 26l2 2 3-4', C.green, 2.2), m('M19 35l2 2 3-4', C.green, 2.2), g('rotate(35 50 44)', r(47, 27, 6, 20, 1.5, C.gold), p('M47 47h6l-3 7z', C.tan))],
  knitting: [l('M50 6L22 40', C.steel, 2), l('M14 8l32 34', C.steel, 2), c(50, 6, 3, C.red), c(14, 7, 3, C.red), c(32, 40, 18, C.violet), m('M18 34c10-7 22-6 30 2M15 41c11-6 25-5 34 2M19 51c7-6 19-7 27-2', '#c4b5fd', 2.2), m('M26 24c-7 8-7 24 1 33M37 23c8 8 9 23 2 33', '#c4b5fd', 2.2), l('M47 50c6 5 10-2 13 6', C.violet, 1.8)],
  ladder: [l('M22 58L28 6', C.tan, 4), l('M44 58L38 6', C.tan, 4), l('M26 20h13', C.tan, 2.5), l('M25 30h15', C.tan, 2.5), l('M24 40h17', C.tan, 2.5), l('M23 50h20', C.tan, 2.5), l('M50 58L40 10', C.steel, 2)],
  rule: [g('translate(1 0)', p('M6 50L22 14l7 3-16 36z', C.gold), p('M22 14l7-2 14 34-7 3z', C.gold), p('M36 49l7 1L58 16l-7-3z', C.gold), c(25.5, 15, 3, C.steel), c(39.5, 48, 3, C.steel), m('M12 41l4 2M15 34l3 1.4M18 27l4 2M29 22l-3 1.2M32 30l-4 1.6M35 37l-3 1.2M45 38l4 2M48 31l3 1.4M51 24l4 2', INK, 1.5))],
  cuff: [r(6, 24, 34, 30, 4, C.brown), p('M16 24v-5a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v5', 'none', 5), m('M16 24v-5a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v5', C.steel, 2), r(18, 35, 10, 8, 1.5, C.gold), m('M30 17c4-8 10-8 13-3', C.steel, 3), m('M30 17c4-8 10-8 13-3', INK, 0.8), c(50, 20, 9, 'none', 7), `<circle cx="50" cy="20" r="9" fill="none" stroke="${C.steel}" stroke-width="3.5"/>`, r(38, 15, 6, 8, 1.5, C.pale)],
  hen: [p('M8 30c0 20 12 26 24 26 14 0 22-9 22-22 0-6-1-12-3-16l-9 1c-2 8-7 12-14 12-6 0-9-4-12-9-6 0-8 4-8 8z', C.white), p('M42 19c0-8 4-12 8-12s8 4 8 10-3 11-7 11-9-2-9-9z', C.white), p('M45 9c-1-5 3-5 4-2 1-4 5-3 4 0 3-2 5 1 3 4z', C.red), p('M57 16l6 2-6 3z', C.amber), p('M54 22c4 0 4 7 1 7-3 0-3-4-1-7z', C.red), dot(52, 15, 1.8, INK), p('M20 36c4 9 14 9 18 0-5 2-12 2-18 0z', C.pale), l('M28 56v5M36 56v5', C.amber, 1.5)],
  beachchair: [p('M10 28C10 12 20 6 32 6s22 6 22 22z', C.sky), m('M20 11v16M32 8v19M44 11v16', C.white, 4), p('M10 28h44v26H10z', C.tan), r(16, 28, 32, 12, 2, C.white), m('M22 29v10M30 29v10M38 29v10M46 29v10', C.sky, 3), r(8, 40, 48, 8, 3, C.white), m('M16 41v6M26 41v6M36 41v6M46 41v6', C.sky, 3), p('M4 58c4-6 12-3 18-5s12 2 18 0 16-1 20 5z', C.gold)],
  tub: [r(12, 18, 40, 40, 5, C.slate), r(10, 8, 44, 12, 4, C.steel), r(12, 28, 40, 19, 0, C.gold), m('M20 34c-1-3 3-4 4-1l2 2h12l2-2c1-3 5-2 4 1 3 1 2 4 0 4 0 3-4 3-4 1l-2-2H26l-2 2c0 2-4 2-4-1-2 0-3-3 0-4z', C.brown, 2.2), m('M16 11v6M22 11v6M28 11v6M34 11v6M40 11v6M46 11v6', C.slate, 1.8), m('M20 52h24', C.pale, 2.5)],
  envelope: [r(5, 14, 54, 34, 3, C.tan), p('M5 16l27 19 27-19', 'none'), m('M9 45l15-14M55 45L40 31', C.brown, 1.6), c(20, 50, 7, C.orange), c(34, 53, 7, C.orange), c(48, 50, 7, C.orange), m('M20 47v6M34 50v6M48 47v6', C.dark, 2.2)],
  pinball: [p('M14 6h36v12l-4 40H18l-4-40z', C.violet), p('M18 20h28l-3 34H21z', INK), r(14, 5, 36, 14, 3, C.red), m('M20 12h5M30 12h5M40 12h4', C.gold, 3.5), c(27, 28, 3.6, C.pink, 1.4), c(37, 31, 3.6, C.sky, 1.4), dot(32, 39, 2.4, C.white), m('M24 47l6 3M40 47l-6 3', C.gold, 3), r(9, 44, 7, 6, 2, C.lime), r(48, 44, 7, 6, 2, C.lime)],
  pool: [e(32, 44, 28, 14, C.blue), e(32, 34, 28, 12, C.blue), e(32, 34, 21, 7.5, C.sky), m('M17 34c4-3 7 2 11-1s7 2 10-1 6 2 9 0', C.white, 2), m('M6 44c8 8 44 8 52 0', C.white, 2.5), c(24, 31, 2.4, C.white, 1.2), c(40, 35, 2, C.white, 1.2), c(33, 28.5, 1.7, C.white, 1.2), m('M20 21c-4-5 4-7 0-13M32 19c-4-5 4-8 0-14M44 21c-4-5 4-7 0-13', C.pale, 3)],
  gnome: [p('M18 27C20 14 26 5 34 3c5 6 10 14 12 24z', C.red), p('M20 27h24v6c0 7-5 11-12 11s-12-4-12-11z', C.skin), p('M14 58c0-14 6-20 18-20s18 6 18 20z', C.blue), p('M20 33c3 3 6 1 12 1s9 2 12-1c1 11-5 19-12 19s-13-8-12-19z', C.white), dot(27, 30, 1.6, INK), dot(37, 30, 1.6, INK), c(32, 33.5, 2.8, C.pink, 1.4), r(18, 25, 28, 5, 2, C.deep), l('M55 22v34', C.brown, 2), p('M50 10h10v9a5 5 0 0 1-10 0z', C.steel)],
  box: [p('M6 24l26-9 26 9v26l-26 9-26-9z', C.tan), p('M6 24l26 9 26-9M32 33v26', 'none'), p('M6 24l26 9-7 8-25-9zM58 24l-26 9 7 8 25-9z', '#e6bd85'), p('M32 15l26 9-26 9L6 24z', C.dark), m('M41 46l10-4', C.brown, 2.5), p('M13 40l9 3v7l-9-3z', C.white, 1.5)],
  broom: [l('M52 6L30 34', C.brown, 3), p('M21 28l16 12-4 6L17 34z', C.red), p('M17 33l17 13c-3 8-9 11-15 13-6-2-13-8-15-14 6-1 11-5 13-12z', C.gold), m('M20 38c-2 6-5 9-9 11M25 42c-2 6-5 9-9 12M30 45c-2 6-4 8-8 12', C.orange, 2.2), dot(46, 54, 2.2, C.pale), dot(53, 58, 1.8, C.pale), dot(54, 49, 1.5, C.pale)],
  alarm: [c(18, 16, 8, C.gold), c(46, 16, 8, C.gold), l('M18 52l-5 7', C.slate, 2.5), l('M46 52l5 7', C.slate, 2.5), r(29, 5, 6, 8, 1.5, C.steel), c(32, 36, 21, C.red), c(32, 36, 15, C.white), m('M32 26v10l7 5', INK, 3), dot(32, 36, 2, C.red), m('M4 24l4 3M60 24l-4 3M3 33h4M61 33h-4', C.gold, 2.5)],
  mirror: [e(32, 27, 20, 24, C.gold), e(32, 27, 15, 19, C.sky), m('M24 32l10-15M30 38l11-16', C.white, 3.2), l('M32 51v6', C.gold, 3), r(20, 56, 24, 5, 2.5, C.gold), dot(32, 5.5, 2, C.white), dot(14.5, 17, 2, C.white), dot(49.5, 17, 2, C.white), dot(14.5, 38, 2, C.white), dot(49.5, 38, 2, C.white)],
};

if (process.argv[1] === new URL(import.meta.url).pathname) {
    mkdirSync(OUT, { recursive: true });
    for (const file of readdirSync(OUT)) if (!ART[file.replace(/\.svg$/, '')]) rmSync(join(OUT, file));
    for (const [name, parts] of Object.entries(ART)) writeFileSync(join(OUT, `${name}.svg`), svgOf(parts));
    console.log(`${Object.keys(ART).length} drawings written to public/assets/img/motifs/`);
}
