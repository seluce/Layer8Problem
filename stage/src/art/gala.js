import { tx } from '../core/text.js';
import { GALA, GALA_STAFF } from '../sim/gala.js';
import { CX, INK, hexRgb, lx, mirror, put } from './sprites.js';
import { R, box, bx, text3 } from './rooms.js';
import { addItems, ashtray, lrect, plantAt } from './furniture.js';

// The ground floor on the evening of the Synergy Gala (sim/gala.js). What
// stands there comes from the 49 events: the bar with its tap, its fridge
// and the ficus beside it; the buffet with its tablecloth, the Mett hedgehog
// and the chocolate fountain, and the bowl that is only for management on
// its white carpet; the DJ with his PA under the screen of the boss's speech;
// the lit dance floor; a standing table and a pillar; the flickering neon in
// the foyer; the lounge's wing chairs in half-darkness; the canopy outside,
// the drizzle, the CFO's SUV and Egon's van.
//
// How it is dressed comes from them too: the game calls it the Synergy Gala
// and then the "GlobalCorp Sommerfeier" - the canteen as it is, with the
// works council's bunting, a paper banner and balloons, the ceiling lamps
// left on ("die grellen Lichter"), a blurred projector and a DJ in cheap
// sunglasses. A club and a gala with chandeliers were tried beside it and
// left out: the texts have neither (f6db727 still holds both).

export const GALA_DRESS = {
  lamps: ['canteen'], counter: '#b9c0c7', booth: '#5c6474', boothLine: '#9aa3ad', cloth: '#f4f4ef', clothFold: '#d6dadd',
  chair: '#7a5236', chairHi: '#9a6a46', banner: ['#f4f4ef', '#c0392b', '#c0392b'], floor: ['#d94141', '#f2c230', '#4f81bd', '#3f9a63'], floorSpeed: 1.1
};

// the hall's fixed points, in the ground floor's numbers
export const DANCE = { x0: 168, x1: 258, y0: 142, y1: 166, tw: 9, th: 4 };
export const SCREEN = { x: 175, y: 49, w: 76, h: 40 };
export const NEON_X = 396;
export const BACK_DOOR = { x: 526, y: 76, w: 14, h: 36 };

// ---------- painted once, into the storey ----------
export function bunting(x0, x1, cols) {
  const half = (x1 - x0) / 2;
  for (let x = x0; x < x1; x++) { const u = ((x - x0) % half) / half, sag = Math.round(Math.sin(u * Math.PI) * 5); R(x, 47 + sag, 1, 1, '#5c564c'); }
  for (let i = 0, x = x0 + 3; x < x1 - 4; x += 8, i++) {
    const u = ((x - x0) % half) / half, y = 48 + Math.round(Math.sin(u * Math.PI) * 5), c = cols[i % cols.length];
    for (let k = 0; k < 4; k++) R(x + k, y + k, 6 - 2 * k, 1, c);
  }
}
export function balloons(x, y, cols) {
  cols.forEach((c, i) => { const bx0 = x + (i % 2) * 6 - 3, by0 = y + Math.floor(i / 2) * 5 - (i % 2) * 2; R(bx0 + 1, by0, 4, 6, c); R(bx0, by0 + 1, 6, 4, c); R(bx0 + 1, by0 + 1, 1, 1, '#ffffff90'); R(bx0 + 3, by0 + 6, 1, 12 - i * 2, '#5c564c'); });
}
export function banner(x, y, w, s, [paper, ink, edge]) {
  box(x, y, w, 14, paper); R(x + 1, y + 1, w - 2, 1, edge); R(x + 1, y + 12, w - 2, 1, edge);
  let tw = 0; for (const ch of s) tw += ch === ' ' ? 3 : 4;
  bx.save(); bx.translate(x + Math.floor((w - tw * 2) / 2) + 1, y + 2); bx.scale(2, 2); text3(bx, s, 0, 0, ink); bx.restore();
}
export function backBar(x0, x1, wood) {
  box(x0, 64, x1 - x0, 28, wood); R(x0 + 2, 66, x1 - x0 - 4, 24, '#2a2420');
  const cols = ['#3f9a63', '#c0884a', '#d6dadd', '#8a2a2a', '#f2c230', '#4f81bd'];
  for (const sy of [77, 89]) { R(x0 + 1, sy, x1 - x0 - 2, 2, wood); for (let x = x0 + 4, i = 0; x < x1 - 4; x += 5, i++) { const h = 6 + (i * 7) % 4; R(x, sy - h, 3, h, INK); R(x + 1, sy - h + 1, 1, h - 2, cols[(i * 5 + sy) % cols.length]); R(x + 1, sy - h - 2, 1, 2, INK); } }
}
export function fridge(x) {
  box(x, 64, 30, 48, '#d6dadd'); box(x + 3, 67, 24, 37, '#2a3a48'); R(x + 4, 68, 22, 35, '#bfe6f5');
  for (const sy of [77, 87, 97]) { R(x + 4, sy, 22, 1, '#8fb3c4'); for (let k = 0; k < 5; k++) { R(x + 6 + k * 4, sy - 7, 2, 7, ['#3f9a63', '#c0884a', '#8a2a2a'][(k + sy) % 3]); R(x + 6 + k * 4, sy - 8, 2, 1, '#e9ecef'); } }
  R(x + 25, 76, 1, 10, '#9aa3ad'); R(x + 2, 106, 26, 4, '#9aa3ad');
}
export function hallPillar(x) {
  R(x, 44, 11, 68, '#d8d2c2'); R(x, 44, 1, 68, '#b8b2a1'); R(x + 10, 44, 1, 68, '#b8b2a1');
}

/** The evening's set, over the ground floor's shell. */
export function paintGala() {
  backBar(16, 96, '#8a6a46');
  fridge(100);
  banner(18, 47, 112, tx('sign.gala_banner'), GALA_DRESS.banner);
  plantAt(137);
  hallPillar(151);
  // the screen, rolled down over the window, and the projector under the ceiling
  box(SCREEN.x - 2, SCREEN.y - 2, SCREEN.w + 4, SCREEN.h + 4, '#3a3f4a'); R(SCREEN.x - 3, SCREEN.y - 3, SCREEN.w + 6, 2, '#5c6474');
  R(212, 44, 1, 4, INK); box(207, 47, 11, 5, '#e9ecef'); R(208, 50, 2, 1, '#5c6474');
  // the works council's bunting and balloons
  bunting(132, 300, ['#d94141', '#f2c230', '#4f81bd', '#3f9a63']);
  balloons(156, 80, ['#d94141', '#f2c230', '#4f81bd']); balloons(296, 78, ['#3f9a63', '#d94141', '#f2c230']);
  // the card at the bowl that is only for management, and its white carpet
  const lines = tx('sign.vip').split('|');
  box(256, 92, 44, 16, '#f4f4ef');
  lines.forEach((s, i) => { let w = 0; for (const ch of s) w += ch === ' ' ? 3 : 4; text3(bx, s, 278 - Math.floor(w / 2), 95 + i * 6, '#c0392b'); });
  R(281, 125, 19, 12, INK); R(282, 126, 17, 10, '#f4f4f6');
  // the foyer's neon tube, the lounge's floor lamp, the canopy outside
  R(NEON_X - 2, 45, 44, 2, '#9aa3ad');
  R(451, 72, 1, 49, INK); R(449, 120, 5, 1, INK); box(445, 66, 13, 8, '#e8c48a'); R(446, 72, 11, 1, '#c99a50');
  R(520, 54, 76, 5, INK); R(521, 55, 74, 3, '#5c6474'); R(521, 58, 74, 1, '#3a404d'); R(554, 59, 6, 3, '#4b5260'); R(555, 61, 4, 1, '#f6e27a');
  // under the canopy the house wall the smokers lean on, and in it the back
  // door (drawn live: propped open, or shut since outside_3)
  R(520, 59, 28, 53, '#b9b3a6'); R(547, 59, 1, 53, '#8f8a7f');
  for (let y = 66; y < 112; y += 8) R(520, y, 28, 1, '#aaa497');
  ashtray(580);
}

// ---------- the furniture, drawn with the people ----------
export let galaFurniture = null;
export function galaItems() {
  if (galaFurniture) return galaFurniture;
  const L = GALA_DRESS;
  galaFurniture = [
    { k: 'counter', x: 14, y: 134, w: 122, front: L.counter }, { k: 'beertap', x: 38, y: 134.1 },
    { k: 'speaker', x: 180, y: 121 }, { k: 'speaker', x: 234, y: 121 }, { k: 'djbooth', x: 193, y: 122, w: 40, face: L.booth, line: L.boothLine },
    { k: 'buffet', x: 236, y: 133, w: 44, cloth: L.cloth, fold: L.clothFold }, { k: 'vipbowl', x: 283, y: 132, cloth: L.cloth },
    { k: 'standtable', x: 149, y: 158, cloth: L.cloth },
    { k: 'chair', x: 420, y: 123.5 }, { k: 'reception', x: 385, y: 142 },
    { k: 'wingchair', x: 470, y: 133.5, dir: 1, col: L.chair, hi: L.chairHi }, { k: 'sidetable', x: 485, y: 136 }, { k: 'wingchair', x: 500, y: 131.5, dir: -1, col: L.chair, hi: L.chairHi },
    { k: 'canopypost', x: 524, y: 142 }, { k: 'canopypost', x: 591, y: 142 },
    { k: 'suv', x: 652, y: 150, body: '#1c1f26' }, { k: 'van', x: 760, y: 148, body: '#e9ecef', label: tx('sign.van') },
    { k: 'barrier', x: 884, y: 140 },
    { k: 'fence', x: 846, y: 109, w: 54 }
  ];
  return galaFurniture;
}
// the barkeeper and the DJ, as figures drawChar can draw
export const STAFF = GALA_STAFF.map(s => ({ ...s, pose: 'idle', path: [], walkT: 0, blink: 0, talk: 0, red: 0, bob: 0, lift: 0, prop: null, sit: false, visible: true, emote: null }));

addItems({
  beertap(it) {
    const { x, y } = it, top = y - 20;
    lrect(x, top - 10, 4, 10, INK); lrect(x + 1, top - 9, 2, 8, '#c9cfd6'); lrect(x - 2, top - 9, 2, 2, INK); lrect(x + 4, top - 9, 2, 2, INK);
    lrect(x - 3, top - 1, 10, 1, '#7d848f');
    for (const gx of [10, 15]) { lrect(x + gx, top - 6, 4, 6, INK); lrect(x + gx + 1, top - 5, 2, 4, '#f2c230'); lrect(x + gx + 1, top - 5, 2, 1, '#f4f4ef'); }
    lrect(x + 46, top - 8, 3, 8, INK); lrect(x + 47, top - 7, 1, 6, '#3f9a63'); lrect(x + 52, top - 4, 5, 4, INK); lrect(x + 53, top - 3, 3, 2, '#e0567a');
  },
  speaker(it) {
    const { x, y } = it, h = 30;
    lrect(x, y - h - 4, 12, h, INK); lrect(x + 1, y - h - 3, 10, h - 2, '#2a2d34');
    lrect(x + 3, y - h, 6, 6, '#16181d'); lrect(x + 4, y - h + 1, 4, 4, '#3a3e47'); lrect(x + 2, y - h + 10, 8, 8, '#16181d'); lrect(x + 4, y - h + 12, 4, 4, '#3a3e47');
    lrect(x + 5, y - 4, 2, 4, INK); lrect(x + 1, y - 1, 10, 1, INK);
  },
  djbooth(it) {
    const { x, y, w } = it, dark = GALA.dark;
    lrect(x - 1, y - 21, w + 2, 3, INK); lrect(x, y - 20, w, 1, '#4a4f5a');
    lrect(x, y - 18, w, 18, INK); lrect(x + 1, y - 17, w - 2, 16, it.face); lrect(x + 1, y - 9, w - 2, 1, dark ? '#3a3f4a' : it.line);
    lrect(x + 3, y - 23, 9, 2, INK); lrect(x + w - 12, y - 23, 9, 2, INK); lrect(x + 7, y - 23, 1, 1, '#9aa3ad'); lrect(x + w - 8, y - 23, 1, 1, '#9aa3ad');
    lrect(x + 15, y - 28, 10, 7, INK); lrect(x + 16, y - 27, 8, 5, dark ? '#1d2230' : '#9fd8f0');
    lrect(x + w - 3, y - 30, 1, 9, INK); lrect(x + w - 4, y - 31, 3, 2, '#3a3f4a');
  },
  buffet(it) {
    const { x, y, w, cloth, fold } = it, top = y - 15;
    lrect(x, top, w, 3, INK); lrect(x + 1, top + 1, w - 2, 1, cloth);
    lrect(x, top + 3, w, 12, INK); lrect(x + 1, top + 3, w - 2, 11, cloth); for (let fx0 = x + 5; fx0 < x + w - 2; fx0 += 7) lrect(fx0, top + 4, 1, 10, fold);
    // the Mett hedgehog with its onion spines and pretzel eyes
    lrect(x + 3, top - 4, 10, 4, INK); lrect(x + 4, top - 3, 8, 3, '#e3a0a0'); lrect(x + 2, top - 2, 2, 2, '#e3a0a0'); lrect(x + 2, top - 2, 1, 1, INK);
    for (let k = 0; k < 4; k++) lrect(x + 5 + k * 2, top - 5 - (k % 2), 1, 2, '#f4f4ef');
    // the chocolate fountain
    lrect(x + 16, top - 2, 9, 2, '#9aa3ad'); lrect(x + 20, top - 13, 1, 11, '#9aa3ad');
    lrect(x + 17, top - 7, 7, 1, '#6b3f22'); lrect(x + 18, top - 11, 5, 1, '#6b3f22'); lrect(x + 19, top - 13, 3, 1, '#6b3f22');
    lrect(x + 17, top - 6, 1, 3, '#5a3418'); lrect(x + 23, top - 6, 1, 3, '#5a3418'); lrect(x + 18, top - 10, 1, 3, '#5a3418'); lrect(x + 22, top - 10, 1, 3, '#5a3418');
    // the sausage platter, the scampi, the tofu salad nobody touches
    lrect(x + 27, top - 1, 8, 1, '#f4f4ef'); for (let k = 0; k < 3; k++) lrect(x + 28 + k * 2, top - 2, 2, 1, '#b8504a');
    lrect(x + 31, top - 3, 2, 1, '#f2843a'); lrect(x + 28, top - 3, 2, 1, '#f2843a');
    lrect(x + 37, top - 3, 6, 3, INK); lrect(x + 38, top - 3, 4, 2, '#8fbf6a'); lrect(x + 39, top - 4, 1, 1, '#f4f4ef');
  },
  vipbowl(it) {
    const { x, y } = it;
    lrect(x, y - 14, 15, 2, INK); lrect(x + 1, y - 13, 13, 1, it.cloth); lrect(x + 6, y - 12, 3, 11, INK); lrect(x + 3, y - 2, 9, 2, INK);
    lrect(x + 2, y - 18, 11, 4, INK); lrect(x + 3, y - 17, 9, 2, '#d4af37'); lrect(x + 4, y - 18, 2, 1, '#1a1e26'); lrect(x + 8, y - 18, 2, 1, '#e9ecef');
  },
  standtable(it) {
    const { x, y, cloth } = it;
    lrect(x - 7, y - 27, 15, 3, INK); lrect(x - 6, y - 26, 13, 1, cloth);
    lrect(x - 5, y - 24, 11, 4, INK); lrect(x - 4, y - 24, 9, 3, cloth); lrect(x - 2, y - 20, 5, 12, INK); lrect(x - 1, y - 20, 3, 12, cloth);
    lrect(x - 5, y - 8, 11, 8, INK); lrect(x - 4, y - 8, 9, 7, cloth); lrect(x - 3, y - 21, 1, 1, '#d6dadd');
    lrect(x - 4, y - 31, 3, 4, INK); lrect(x - 3, y - 30, 1, 3, '#f2c230');
  },
  wingchair(it) {
    const { x, y, col, hi } = it;
    mirror(x, it.dir < 0);
    put(x - 11, y - 30, 7, 23, INK); put(x - 10, y - 29, 5, 21, col); put(x - 11, y - 30, 10, 6, INK); put(x - 10, y - 29, 8, 4, col); put(x - 9, y - 28, 6, 1, hi);
    put(x - 10, y - 13, 17, 6, INK); put(x - 9, y - 12, 15, 4, col); put(x - 9, y - 12, 15, 1, hi);
    put(x - 7, y - 17, 13, 4, INK); put(x - 6, y - 16, 11, 2, hi);
    put(x - 9, y - 7, 2, 7, INK); put(x + 4, y - 7, 2, 7, INK);
    mirror(CX, false);
  },
  sidetable(it) {
    const { x, y } = it;
    lrect(x - 4, y - 13, 9, 2, INK); lrect(x - 3, y - 12, 7, 1, '#6b3f22'); lrect(x, y - 11, 1, 10, INK); lrect(x - 2, y - 1, 5, 1, INK);
    lrect(x - 2, y - 17, 3, 4, INK); lrect(x - 1, y - 16, 1, 3, '#c0884a');
  },
  canopypost(it) { lrect(it.x, 58, 3, it.y - 58, INK); lrect(it.x + 1, 58, 1, it.y - 58, '#7d848f'); },
  suv(it) {
    const { x, y, body } = it;
    // outside_6 backed into it: the tail light in pieces on the asphalt (below)
    lrect(x, y - 19, 78, 13, INK); lrect(x + 1, y - 18, 76, 11, body); lrect(x + 1, y - 12, 76, 1, '#3a3f4a');
    lrect(x + 10, y - 31, 58, 13, INK); lrect(x + 11, y - 30, 56, 12, body);
    for (const wx of [14, 32, 50]) { lrect(x + wx, y - 28, 15, 8, '#5c6a7a'); lrect(x + wx + 1, y - 28, 3, 2, '#8fa3b8'); }
    for (const wx of [10, 56]) { lrect(x + wx, y - 9, 13, 9, INK); lrect(x + wx + 4, y - 6, 5, 3, '#9aa3ad'); }
    lrect(x + 74, y - 16, 3, 3, '#f6e27a'); lrect(x + 1, y - 16, 3, 3, '#d94141');
    if (GALA.marks.suv === 'dented') {
      lrect(x, y - 18, 5, 6, INK); lrect(x + 1, y - 17, 3, 4, '#3a1a1a'); lrect(x + 2, y - 15, 1, 1, '#d94141');
      for (const [dx, dy] of [[-7, 0], [-5, -1], [-3, 0], [-1, -1], [2, 0]]) lrect(x + dx, y + dy, 1, 1, '#d9e6f0');
    }
  },
  // the fence of the grounds on the low wall at the back of the car park; it
  // draws the wall's top again, so whoever stands behind it is behind it
  fence(it) {
    const { x, w } = it;
    lrect(x, 104, w, 8, '#7d838b'); lrect(x, 104, w, 1, '#9aa0a8');
    for (let px = x; px < x + w; px++) for (let py = 87; py < 104; py++) if ((px + py) % 4 === 0 || (px - py + 400) % 4 === 0) lrect(px, py, 1, 1, '#8a929c');
    for (let px = x + 2; px < x + w; px += 17) lrect(px, 85, 2, 19, '#5c6474');
    lrect(x, 86, w, 1, '#5c6474');
  },
  van(it) {
    const { x, y, body, label } = it;
    lrect(x, y - 32, 62, 26, INK); lrect(x + 1, y - 31, 60, 24, body);
    lrect(x + 61, y - 24, 18, 18, INK); lrect(x + 62, y - 23, 16, 16, body); lrect(x + 64, y - 22, 12, 7, '#9fc6e0');
    lrect(x + 1, y - 13, 77, 2, '#c0884a');
    let w = 0; for (const ch of label) w += ch === ' ' ? 3 : 4;
    text3(lx, label, x + 31 - Math.floor(w / 2), y - 25, '#4a3a28');
    for (const wx of [8, 58]) { lrect(x + wx, y - 9, 12, 9, INK); lrect(x + wx + 4, y - 6, 4, 3, '#9aa3ad'); }
    lrect(x + 76, y - 12, 3, 3, '#f6e27a');
  }
}, { beertap: 1, speaker: 5, djbooth: 9, buffet: 9, vipbowl: 6, standtable: 5, wingchair: 7, sidetable: 4, canopypost: 2, suv: 18, fence: 1, van: 18 });

// ---------- what moves: the floor, the screen, the lights you can see ----------
export function neonOn(t) { return !GALA.dark && Math.sin(t * 13.1) + Math.sin(t * 5.3 + 1) > -1.4; }

export function drawGalaUnder(t) {
  const dark = GALA.dark, b = GALA.beat, L = GALA_DRESS;
  // the dance floor
  const { x0, x1, y0, y1, tw, th } = DANCE;
  for (let y = y0, j = 0; y < y1; y += th, j++) for (let x = x0, i = 0; x < x1; x += tw, i++) {
    const k = Math.floor(b * L.floorSpeed + i * 1.7 + j * 2.3), lit = (i + j + k) % 3 !== 0;
    lrect(x, y, tw - 1, th - 1, dark ? '#16181f' : lit ? L.floor[Math.abs(k + i * 3 + j) % L.floor.length] : '#3a3540');
  }
  lrect(x0 - 1, y0 - 1, x1 - x0 + 1, 1, INK); lrect(x0 - 1, y1 - 1, x1 - x0 + 1, 1, INK);
  // the screen with the boss's slide: it stays up all evening
  const { x, y, w, h } = SCREEN;
  if (dark) lrect(x, y, w, h, '#20242e');
  else {
    lrect(x, y, w, h, '#f4f4ef'); lrect(x + 4, y + 4, 40, 3, '#28365a'); lrect(x + 4, y + 9, 26, 1, '#9aa3ad');
    [10, 16, 13, 24].forEach((bh, i) => lrect(x + 8 + i * 12, y + h - 5 - bh, 7, bh, i === 3 ? '#c0392b' : '#4f81bd'));
    lrect(x + 6, y + h - 5, w - 12, 1, '#5c6474');
  }
  // the back door: a gap of warm light and a paper cup at its foot, or shut
  // with the cup on its side where it was kicked
  const D = BACK_DOOR;
  lrect(D.x - 1, D.y - 1, D.w + 2, D.h + 1, INK);
  if (GALA.marks.door === 'propped') {
    lrect(D.x, D.y, 3, D.h, dark ? '#2a2620' : '#f6d98a');
    lrect(D.x + 3, D.y, D.w - 3, D.h, '#5c6474'); lrect(D.x + 5, D.y + 4, D.w - 7, 12, '#2a3a48');
    lrect(D.x + 1, D.y + D.h - 3, 2, 3, '#f4f4ef');
  } else {
    lrect(D.x, D.y, D.w, D.h, '#5c6474'); lrect(D.x + 3, D.y + 4, D.w - 6, 12, '#2a3a48');
    lrect(D.x + D.w + 3, D.y + D.h - 2, 3, 2, '#f4f4ef'); lrect(D.x + D.w + 3, D.y + D.h - 2, 1, 2, '#cfd4d9');
  }
  lrect(D.x + D.w - 4, D.y + 18, 2, 1, '#9aa3ad');
  // the fridge goes dark with the power
  if (dark) lrect(104, 62, 22, 40, '#1d2a33');
  // the foyer's neon: it flickers, and with the power it is gone
  lrect(NEON_X, 47, 40, 2, neonOn(t) ? '#f4fbff' : '#6f757d');
  // the bunting's fairy lights
  if (!dark) for (let i = 0, xx = 134; xx < 298; xx += 12, i++) { const u = ((xx - 132) % 84) / 84; lrect(xx, 47 + Math.round(Math.sin(u * Math.PI) * 5), 1, 1, (i + Math.floor(t * 2)) % 2 ? '#fff3b0' : '#f2a23a'); }
  // the exit sign over the stairwell, the only light when the power goes
  if (dark) { lrect(464, 56, 17, 5, '#3dff8a'); }
}

// the drizzle outside, over the cars and the smokers' backs, not under the canopy
export function drawGalaOver(t) {
  for (let i = 0; i < 46; i++) {
    const x = 598 + (i * 37) % 300, y = 50 + Math.floor((t * (60 + (i % 5) * 9) + i * 17) % 96);
    lrect(x, y, 1, 3, '#9fb3c8a0');
  }
}

// ---------- the light pass ----------
export function galaLights(t) {
  const b = GALA.beat, L = GALA_DRESS, lamps = [];
  if (GALA.dark) { lamps.push({ x: 472, y: 58, r: 34, cut: 0.35, glow: 0.12, c: '90,255,140' }); return lamps; }
  lamps.push({ x: 213, y: 70, r: 70, cut: 0.55, glow: 0.05, c: '215,228,255' }, { x: 115, y: 84, r: 40, cut: 0.45, glow: 0.07, c: '170,230,255' },
    { x: 451, y: 74, r: 44, cut: 0.5, glow: 0.09, c: '255,196,130' }, { x: 557, y: 64, r: 58, cut: 0.62, glow: 0.07, c: '255,228,180' },
    { x: 864, y: 58, r: 110, cut: 0.62, glow: 0.06, c: '255,214,150' });
  if (GALA.marks.door === 'propped') lamps.push({ x: BACK_DOOR.x + 1, y: 96, r: 20, cut: 0.4, glow: 0.12, c: '255,214,150' });
  if (neonOn(t)) lamps.push({ x: NEON_X + 20, y: 50, r: 120, cut: 0.78, glow: 0.05, c: '236,246,255' });
  const fc = hexRgb(L.floor[Math.floor(b * L.floorSpeed) % L.floor.length]).join(',');
  // with the ceiling lamps dimmed for the slow song, the floor carries the room
  lamps.push({ x: 213, y: 156, r: GALA.dim ? 84 : 64, cut: 0.5, glow: GALA.dim ? 0.14 : 0.09, c: fc });
  for (let xx = 150; xx < 300; xx += 50) lamps.push({ x: xx, y: 50, r: 16, cut: 0.25, glow: 0.12, c: '255,214,120' });
  return lamps;
}

/** A ground-floor lamp at the gala: on in the hall, dimmed for the slow song
 *  (party_dance_5), and out with the power. */
export function galaLampOn(room) { return !GALA.dark && !GALA.dim && GALA_DRESS.lamps.includes(room); }
