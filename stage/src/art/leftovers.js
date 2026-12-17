import { hooks } from '../core/hooks.js';
import { INK, lx } from './sprites.js';
import { text3 } from './rooms.js';
import { SITE_THINGS } from './site.js';
import { EFFECTS } from './effects.js';
import { deskPhone, deskScreen, lrect, sitStandDesk } from './furniture.js';
import { PRINTER, box, matFort, noPrinter, note, printHub } from './pieces.js';

// ---------- what a scene brought into the house, or took out of it ----------
// The things of lines/days.js that nobody takes away before the evening, or
// for weeks: the cartons before the racks, the posters with Müller's face,
// the radiator Egon unscrewed. Drawn as everything in art/things.js is, and
// part of it; a file of their own because that one is long enough.
//
// Some are a piece of the house in another state: the printer's empty place,
// three racks less, a puddle where the aquarium was taped. Those `swaps`: they
// are no clutter, and the room's share (render/marks.js) does not count them.
// Where the piece itself is gone (`gone`, by the names pokes.js and the live
// layers know it by), what the floor painted there is painted over, for the
// printer and the racks stand in the floor's background.

// a thing as the scripts draw it (art/site.js, art/effects.js), there for
// good: only one that draws from its numbers alone, nothing that ages with
// the act or rolls the effects' dice
export const asScript = (k, th, x, t) => (SITE_THINGS[k] ?? EFFECTS[k])({ born: -1e9, ...th }, Math.round(x), t, 1e9);

// a strip of lights down both edges of each of the six racks, `cols` running
// through them, or all blue and breathing (`x3`: the third rack's edge, the
// middle of the row, as its line names it)
function rackStrips(x3, t, cols) {
  const x = x3 - 60;
  const gone = hooks.gonePieces?.() ?? new Set();
  for (let n = 0; n < 6; n++) {
    if (gone.has(`rack${n + 1}`)) continue;
    for (let k = 0; k < 9; k++) {
      const c = cols ? cols[(Math.floor(t * 1.4) + k + n * 2) % cols.length] : Math.sin(t * 1.3 + k * 0.7 + n) > -0.2 ? '#4a8cff' : '#2f5fc0';
      for (const dx of [1, 24]) lrect(x + n * 30 + dx, 68 + k * 5 + (k > 4 ? 1 : 0), 1, 4, c);
    }
    lrect(x + n * 30 - 1, 121, 28, 1, cols ? 'rgba(200,120,255,0.35)' : 'rgba(74,140,255,0.5)');
  }
}

export const LEFTOVERS = {
  // rolled away by the man in the grey coat: 'Die Blicke der Kollegen pendeln
  // zwischen dir und der leeren Stelle'
  noPrinter: {
    spots: ['printer'],
    layer: 'wall',
    swaps: true,
    gone: ['printer', 'paper'],
    draw() {
      noPrinter();
      const { x, w } = PRINTER;
      box(x + 20, 102, 6, 6, '#e9ecef'); lrect(x + 22, 104, 2, 2, INK);
      for (let i = 0; i < 18; i++) lrect(x + 20 - i, 109 + Math.round(Math.min(8, i * 0.9) + Math.sin(i * 0.8)), 1, 1, INK);
      lrect(x + 1, 119, 2, 2, INK); lrect(x + w - 6, 115, 3, 1, '#f4f4ef');
    },
  },
  // the hammer: its display black, its face split, plastic on the floor
  smashedPrinter: {
    spots: ['printer'],
    layer: 'wall',
    swaps: true,
    gone: ['printer', 'paper'],
    draw() {
      const { x } = PRINTER;
      lrect(x + 3, 98, 10, 5, '#0c0e12'); for (const [dx, dy] of [[5, 98], [6, 99], [7, 100], [6, 101], [9, 99], [10, 98]]) lrect(x + dx, dy, 1, 1, '#c9cfd6');
      for (const [dx, dy, w, h] of [[14, 91, 6, 4], [13, 95, 3, 2], [19, 94, 4, 3]]) lrect(x + dx, dy, w, h, INK);
      for (const [dx, dy] of [[15, 97], [16, 98], [16, 99], [17, 100], [18, 101], [18, 102], [19, 103], [21, 98], [22, 99], [23, 101]]) lrect(x + dx, dy, 1, 1, INK);
      for (const [dx, dy, c] of [[1, 122, '#b9c0c7'], [8, 123, '#2a3039'], [13, 122, '#d9dde2'], [20, 123, '#b9c0c7'], [26, 122, '#d9dde2'], [31, 123, '#b9c0c7']]) { lrect(x + dx, dy, 3, 2, INK); lrect(x + dx, dy, 2, 1, c); }
    },
  },
  printHub: { spots: ['printer'], layer: 'wall', swaps: true, gone: ['printer'], draw(x, y, t) { printHub(t, { paid: true }); } },
  printHubOff: { spots: ['printer'], layer: 'wall', swaps: true, gone: ['printer', 'paper'], draw(x, y, t) { printHub(t); note('sign.broken', PRINTER.x + 2, 105, '#c0392b'); } },
  // page after page of noughts and ones, ankle-deep from wall to wall
  blackPaper: {
    spots: ['paper'],
    layer: 'floor',
    cover: true,
    draw(x) {
      for (let i = 0; i < 46; i++) {
        const dx = (i * 37) % 92 - 34, dy = 123 + (i * 11) % 17, dark = i % 4;
        lrect(x + dx, dy, 8, 3, dark ? '#4a505a' : '#8a8f99'); lrect(x + dx + 1, dy, 6, 2, dark ? '#23262d' : '#f4f4ef');
        if (dark === 1) { lrect(x + dx + 2, dy, 1, 1, '#c9cfd6'); lrect(x + dx + 5, dy + 1, 1, 1, '#c9cfd6'); }
      }
    },
  },
  // the four posters of Müller and his döner, pink; or what is left of them
  // after he tore down those he could reach
  donerPosters: { spots: ['posters'], layer: 'wall', draw(x, y, t) { for (const [dx, dy] of [[16, -5], [44, 2]]) asScript('pic', { p: 'mocking', y: 84 + dy }, x + dx, t); } },
  donerPoster: { spots: ['poster'], layer: 'wall', draw(x, y, t) { asScript('pic', { p: 'mocking', y: 84 }, x, t); } },
  donerRags: {
    spots: ['posters'],
    layer: 'wall',
    draw(x, y, t) {
      asScript('pic', { p: 'mocking', y: 86 }, x + 44, t);
      // the corner that stayed under its tape
      lrect(x + 16, 67, 6, 5, INK); lrect(x + 17, 68, 4, 3, '#f49ac8'); lrect(x + 20, 70, 2, 2, '#c7ced6');
      for (let i = 0; i < 8; i++) { const dx = 18 + (i * 11) % 34, dy = 130 + (i * 3) % 7; lrect(x + dx, dy, 3, 2, i % 3 ? '#f49ac8' : '#f4f4ef'); lrect(x + dx + 2, dy + 1, 1, 1, '#c0577a'); }
    },
  },
  // 'Es sind 8 Grad in deinem Büro': two pipe ends, the pale patch where it
  // hung, and his note on the floor
  noRadiator: {
    spots: ['radiator'],
    layer: 'wall',
    swaps: true,
    draw(x) {
      lrect(x, 98, 40, 12, '#d9e2da'); lrect(x, 98, 40, 1, '#b9c4ba'); for (const dx of [3, 35]) { lrect(x + dx, 100, 2, 2, '#5c6474'); lrect(x + dx, 106, 2, 2, '#5c6474'); }
      for (const dx of [2, 37]) { lrect(x + dx, 108, 2, 5, '#9aa3ad'); lrect(x + dx - 1, 107, 4, 2, INK); }
      lrect(x + 14, 118, 9, 5, INK); lrect(x + 15, 118, 7, 4, '#f4f4ef'); lrect(x + 16, 119, 5, 1, '#8a8f99'); lrect(x + 16, 121, 3, 1, '#8a8f99');
    },
  },
  // three years of waste paper, shovelled aside as far as the wall
  wasteBags: { spots: ['bags'], layer: 'wall', cover: true, draw(x, y, t) { asScript('rubbish', { y: 121, w: 74, high: 34 }, x, t); for (const [dx, dy] of [[-8, 126], [12, 125], [33, 127], [58, 126]]) { lrect(x + dx, dy, 7, 3, '#c9cfd6'); lrect(x + dx, dy, 6, 2, '#f4f4ef'); } } },
  // fifty stinking rubber mats, an igloo round the monitor
  matFort: { spots: ['fort', 'keyboard', 'monitor', 'screen'], layer: 'item', depth: 0.6, draw(x, y, t) { matFort(x + 18, y - 15, t); } },
  // the desk for two thousand euros, at knee height since the hammer
  kneeDesk: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.5,
    replaces: 'sitStandDesk',
    draw(x, y, t) {
      const T = sitStandDesk(x, y, -6); deskPhone(x, y + 6); deskScreen(x, T);
      lrect(x + 4, T + 3, 8, 5, '#14161b'); if (Math.sin(t * 9) > 0.93) lrect(x + 6, T + 8, 1, 2, '#ffd75a');
      for (const [dx, dy] of [[0, 1], [12, 2], [47, 0]]) lrect(x + dx, y + dy, 2, 1, '#5c6474');
    },
  },
  // ---------- the kitchen ----------
  // the carton with the Christmas things, half unpacked, in July: before
  // the last of the counter's cupboards, where nobody has to get past it
  xmasBox: {
    spots: ['carton'],
    layer: 'wall',
    draw(x, y, t) {
      const Y = 122;
      lrect(x + 2, Y - 16, 5, 5, '#2f6b3a'); lrect(x + 3, Y - 16, 3, 1, '#3f8a4a'); lrect(x + 9, Y - 16, 5, 4, '#d94141'); lrect(x + 10, Y - 16, 2, 1, '#f2c230');
      box(x, Y - 13, 16, 13, '#c08a52'); lrect(x + 1, Y - 12, 14, 1, '#8a5f36'); lrect(x + 7, Y - 11, 2, 10, '#d8b483');
      for (let i = 0; i < 9; i++) lrect(x + 5 + i, Y - 13 + Math.round(Math.min(i, 9) * 1.1), 1, 1, '#2f6b3a');
      for (const [dx, dy, c] of [[6, -10, 0], [9, -6, 1], [12, -3, 2]]) lrect(x + dx, Y + dy, 2, 2, Math.floor(t * 2 + c) % 3 ? ['#ff5a4a', '#f2c230', '#5aa9ff'][c] : '#5c6474');
    },
  },
  // twenty minutes on an office chair: 'Die Kette hängt schief'
  xmasLights: {
    spots: ['lights'],
    layer: 'wall',
    draw(x, y, t) {
      for (let i = 0; i <= 62; i++) { const yy = 53 + Math.round(i * 0.2 + Math.sin(i / 62 * Math.PI) * 3 + Math.sin(i / 7) * 0.8); lrect(x + i, yy, 1, 1, '#2f6b3a'); if (i % 7 === 3) lrect(x + i, yy + 1, 2, 2, Math.floor(t * 1.6 + i) % 4 ? ['#ff5a4a', '#f2c230', '#5dff8a', '#5aa9ff'][(i / 7 | 0) % 4] : '#5c6474'); }
      for (const [dx, dy] of [[-1, 52], [61, 65]]) lrect(x + dx, dy, 3, 2, '#23262d');
    },
  },
  // 'Pilotprojekt KLARER KOPF', laminated, with three comments under it
  clearHead: {
    spots: ['pilot'],
    layer: 'wall',
    draw(x, y, t) {
      asScript('pic', { p: 'certificate', y: 70 }, x, t);
      lrect(x, 61, 11, 1, 'rgba(255,255,255,0.8)'); lrect(x + 1, 71, 6, 1, '#3b5bdb'); lrect(x + 4, 72, 6, 1, '#c0392b');
    },
  },
  // ---------- the server room ----------
  // three racks fewer: their outline on the floor, the cables that went into
  // them, and a number on the wall for each
  racksSeized: {
    spots: ['racks'],
    layer: 'wall',
    cover: true,
    swaps: true,
    gone: ['rack1', 'rack2', 'rack3'],
    draw(x, y, t) {
      lrect(x, 66, 86, 44, '#9aa3b0'); lrect(x, 106, 86, 1, '#838b97'); lrect(x, 110, 86, 2, '#838b97');
      for (let yy = 0; yy < 9; yy++) { const k = 1 - Math.max(0, 1 - yy / 7) * 0.22; lrect(x, 112 + yy, 86, 1, `rgb(${[185, 192, 199].map(v => Math.round(v * k)).join()})`); }
      for (let n = 0; n < 3; n++) {
        const L = x + n * 30;
        lrect(L, 113, 26, 1, '#7d848f'); lrect(L, 120, 26, 1, '#7d848f'); lrect(L, 113, 1, 8, '#7d848f'); lrect(L + 25, 113, 1, 8, '#7d848f'); lrect(L + 1, 114, 24, 6, 'rgba(244,246,248,0.35)');
        for (const [dx, h, c] of [[5, 30, '#3f7fd0'], [9, 38, '#f2c230'], [12, 26, '#3f7fd0'], [17, 34, '#8a8f98'], [20, 41, '#d94141']]) { for (let k = 0; k < h; k++) lrect(L + dx + Math.round(Math.sin(k / 9 + n + dx) * 1.4 + Math.sin(t * 0.8 + dx) * k / h * 0.6), 66 + k, 1, 1, c); lrect(L + dx - 1 + Math.round(Math.sin(h / 9 + n + dx) * 1.4), 66 + h, 3, 2, '#e9ecef'); }
        box(L + 9, 98, 8, 8, '#f6e27a'); text3(lx, String(n + 1), L + 11, 100, INK);
      }
    },
  },
  // pushed in here out of the corridor: 'Vier Wochen später stehst du immer
  // noch zwischen Kartons, wenn du an Rack 4 musst'
  cartonRow: {
    spots: ['cartons'],
    layer: 'item',
    stands: true,
    depth: 27,
    draw(x, y, t) { for (const dx of [-98, -74, 36, 60, 84, 108]) asScript('boxes', { y: 159 - dx / 2 % 2, n: 1 }, x + dx, t); },
  },
  // and more of them behind, before the cooling, where the treadmills come
  cartonsBehind: {
    spots: ['treadmills'],
    layer: 'item',
    stands: true,
    depth: 17,
    draw(x, y, t) { for (const dx of [-51, -27]) asScript('boxes', { y: 141, n: 1 }, x + dx, t); },
  },
  // Kevin's idea of a temperature display: every colour there is, or blue
  // and 0.1 degrees less
  rackParty: { spots: ['lights'], layer: 'wall', cover: true, swaps: true, draw(x, y, t) { rackStrips(x, t, ['#ff5a4a', '#f2a23a', '#f2e24a', '#5dff8a', '#5aa9ff', '#c07aff']); } },
  rackBlue: { spots: ['lights'], layer: 'wall', cover: true, swaps: true, draw(x, y, t) { rackStrips(x, t, null); } },
  // ---------- the board's floor ----------
  // four thousand euros and the rollers: it stands before his desk
  massageChair: { spots: ['massage'], layer: 'item', stands: true, depth: -9, draw(x, y, t) { asScript('massage', { y: 140 }, x, t); } },
  // 'Panzertape hält alles! Auch 500 Liter Wasserdruck (fürs Erste)'
  tankTaped: {
    spots: ['tank'],
    layer: 'wall',
    swaps: true,
    draw(x, y, t) {
      const L = x - 19;
      for (let i = 0; i < 36; i++) { lrect(L + 1 + i, 86 + Math.round(i * 0.36), 1, 4, '#a9b0b8'); lrect(L + 1 + i, 86 + Math.round(i * 0.36), 1, 1, '#d6dadd'); }
      for (let i = 0; i < 18; i++) lrect(L + 11 + i, 99 - i + (i > 14 ? 1 : 0), 4, 1, '#8f98a2');
      const k = (t * 0.6) % 1; lrect(L + 30, 100 + Math.round(k * k * 21), 1, 2, '#8fc7ee');
      asScript('puddle', { y: 124, w: 30, grows: 0.01 }, L + 22, t);
    },
  },
  // his own pullover in the puddle: 'Es reicht nicht. Der Teppich ist ruiniert'
  soakedRug: {
    spots: ['rug'],
    layer: 'floor',
    draw(x, y, t) {
      asScript('puddle', { y: 138, w: 104, grows: 0.01 }, x - 34, t);
      const L = x - 24;
      lrect(L, 137, 20, 4, INK); lrect(L + 1, 136, 17, 4, '#4d5a52'); lrect(L + 4, 135, 8, 2, '#5f6e64'); lrect(L - 4, 139, 6, 2, '#3d4842'); lrect(L + 18, 139, 7, 2, '#3d4842');
    },
  },
  // ---------- the entrance ----------
  // long-life milk the fridge ordered by itself, on pallets in the middle of
  // the reception
  milkPallets: {
    spots: ['pallets'],
    layer: 'item',
    stands: true,
    depth: 32,
    draw(x) {
      for (let p = 0; p < 2; p++) {
        const L = x + p * 27, Y = 160;
        lrect(L - 1, Y - 3, 26, 3, INK); for (const dx of [0, 10, 20]) lrect(L + dx, Y - 2, 4, 2, '#c08a52'); lrect(L, Y - 4, 24, 1, '#d8a468');
        for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const bx = L + c * 6, by = Y - 13 - r * 8; lrect(bx, by, 6, 9, INK); lrect(bx + 1, by + 1, 4, 7, '#f4f6f8'); lrect(bx + 1, by + 4, 4, 3, '#3b82c4'); lrect(bx + 2, by + 5, 2, 1, '#ffffff'); }
        lrect(L, Y - 21, 24, 17, 'rgba(230,240,248,0.22)'); lrect(L + 3, Y - 21, 1, 17, 'rgba(255,255,255,0.5)');
      }
    },
  },
};
