import { WH, WW } from '../sim/world.js';

'use strict';
export const HEAD = [
"....OOOOOO....",
"..OOSSSSSSOO..",
".OSSSSSSSSSSO.",
".OSSSSSSSSSSO.",
"OSSSSSSSSSSSSO",
"OSSSSSSSSSSSSO",
"OSSssSSSESSESO",
"OSSssSSSESSESO",
"OSSssSSSSSSSsO",
"OSSSSSSSSSSSSO",
".OSSSSSSSSMMSO",
".OsSSSSSSSSSO.",
"..OOsSSSSSOO..",
"....OOOOOO....",
];
export const HAIR = {
  mueller: { ox: 0, g: [
"....OOOOOO....",
"..OOHHHHHHOO..",
".OHHHHHHHHHHO.",
"OHHHhHHHHHHHHO",
"OHHhHHHHHhHHHO",
"OHhHHh...HHHO.",
"OHh...........",
"OHh...........",
"OHh...........",
] },
  kevin: { ox: -4, g: [
"........OOOOOO....",
"......OOCCCCCCOO..",
".....OCCCCCCCCCCO.",
"....OCCCCCCCCCCCCO",
"OOOOOCCCCcCCCCCCCO",
"OBBBBcccccccccccHO",
".OOOOHh.........HO",
".....Hh...........",
".....Hh...........",
] },
  chantal: { ox: 0, g: [
"....OOOOOO....",
"..OOHHHHHHOO..",
".OHHHHHHHHHHO.",
"OHHHHhHHHHHHHO",
"OHHHhHHHHHhHHO",
"OHHhhHHhh..HHO",
"OHHh........HO",
"OQQh........QO",
"OQQq........qO",
"OQQq..........",
"OQQq..........",
] }
};
export const HAIRBACK = { chantal: [
".OQQQO",
"OQQQqO",
"OQQQqO",
"OQQqqO",
"OQQqqO",
"OQQqqO",
"OQQqO.",
"OQQqO.",
".OQO..",
"..O...",
] };
export const TORSO = {
  mueller: [
".OOOOOOOO.",
"OJJJJJWTWO",
"OjJJJJWTWO",
"OjJJJJJTJO",
"OjJJJJJTJO",
"OjJJJJJTJO",
"OjJJJJJJJO",
"OjJJJJJOJO",
"OjJJJJJJJO",
"OjjjjjjjjO",
".OOOOOOOO.",
],
  kevin: [
".OOOOOOOO.",
"OrRRRRWRWO",
"OrRRRRWRWO",
"OrRRRRRRRO",
"OrRRRRRRRO",
"OrRRRRRRRO",
"OrROOOOOOO",
"OrROrRRRRO",
"OrROrrrrrO",
"OrrrrrrrrO",
".OOOOOOOO.",
],
  chantal: [
".OOOOOOOO.",
"OdDDDDDDDO",
"OdDTDDDYDO",
"OdDDDYDDDO",
"OdDDDDDTDO",
"OdTDDDDDDO",
"OdDDDYDDDO",
"OdDDDDDTDO",
"OdDTDDDDDO",
"OdDDDDYDDO",
"OdDDDDDDDO",
]
};
export const HOOD = [".OOO.", "OrrRO", "OrRRO", "OrRRO", ".OOO."];
export const SKIRT = [
"OdDDDTDDDDDO",
"OdDDDDDDYDDO",
"OdDYDDDDDDDO",
"OdDDDDDTDDDO",
"OddddddddddO",
".OOOOOOOOOO.",
];
export const LEGS = {
  stand: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"...OppPPPPO...",
"...OppPPPO....",
"...OppPPPO....",
"...OppPPPO....",
"...OppPPPO....",
"...OppPPPO....",
"...OkkKKKKO...",
"...OkkKKKKKO..",
"....OOOOOOO...",
],
  // The walk, to the right: sixteen frames, one pixel of ground each. A foot
  // that is down goes back one column a frame, which is what the body
  // travels in a frame (art/figures.js walkFrame), so it stays exactly where
  // it was put down. Drawn row by row and outlined by a small script; the
  // near leg is the lighter one.
  w0: [   // contact, the near leg in front
"...OPPPPPPO...",
"...OpPPPPPO...",
"...OpOPPPO....",
"..OppOOPPPO...",
"..OppO.OPPPO..",
".OppO..OPPPO..",
".OppO...OPPPO.",
".OppO...OPPPO.",
".OkkkO..OKKKKO",
".OkkkO..OKKKKO",
"..OOO....OOOO.",
],
  w1: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"...OpOPPPO....",
"..OppOOPPPO...",
"..OppOOPPPO...",
".OppO..OPPPO..",
".OppO..OPPPO..",
".OkkkO.OPPPO..",
".OkkkO.OKKKKO.",
"..OOO..OKKKKO.",
"........OOOO..",
],
  w2: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"...OpOPPPO....",
"...OpOPPPO....",
"..OppOOPPPO...",
"..OppOOPPPO...",
".OppO.OPPPO...",
".OkkkOOPPPO...",
".OkkkOOKKKKO..",
"..OOO.OKKKKO..",
".......OOOO...",
],
  w3: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"...OOPPPO.....",
"...OpOPPPO....",
"..OppOPPPO....",
".OppOOPPPO....",
".OkkkOPPPO....",
".OkkkOPPPO....",
"..OOOOKKKKO...",
".....OKKKKO...",
"......OOOO....",
],
  w4: [   // passing: the far foot trails behind, raised
"...OPPPPPPO...",
"...OpPPPPPO...",
"...OOPPPO.....",
"...OOPPPO.....",
"...OOPPPO.....",
"..OpOPPPO.....",
"..OkOPPPO.....",
"..OkOPPPO.....",
"...OOKKKKO....",
"....OKKKKO....",
".....OOOO.....",
],
  w5: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"....OPPPO.....",
"....OPPPO.....",
"...OPPPO......",
"...OPPPOO.....",
"...OPPPOO.....",
"...OKKKKO.....",
"...OKKKKO.....",
"....OOOO......",
],
  w6: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"....OPPPOO....",
"...OPPPOpO....",
"...OPPPOppO...",
"..OPPPOOppO...",
"..OPPPOOkkkO..",
"..OKKKKOkkkO..",
"..OKKKKOOOO...",
"...OOOO.......",
],
  w7: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"...OPPPOpO....",
"...OPPPOppO...",
"..OPPPO.OppO..",
"..OPPPO..OppO.",
".OPPPO...OkkkO",
".OKKKKO..OkkkO",
".OKKKKO...OOO.",
"..OOOO........",
],
  w8: [   // contact, the far leg in front
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"...OPPPOpO....",
"..OPPPOOppO...",
".OPPPO..OppO..",
".OPPPO..OppO..",
"OPPPO....OppO.",
"OKKKKO...OkkkO",
"OKKKKO...OkkkO",
".OOOO.....OOO.",
],
  w9: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"...OPPPOpO....",
"..OPPPOOppO...",
".OPPPO.OppO...",
"OPPPO...OppO..",
"OKKKKO..OppO..",
"OKKKKO..OkkkO.",
".OOOO...OkkkO.",
".........OOO..",
],
  w10: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"...OPPPOpO....",
"..OPPPOppO....",
".OPPPO.OppO...",
"OPPPO..OppO...",
"OKKKKO.OppO...",
"OKKKKO.OkkkO..",
".OOOO..OkkkO..",
"........OOO...",
],
  w11: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"...OPPPOO.....",
"..OPPPOppO....",
".OPPPOOppO....",
"OKKKKOOppO....",
"OKKKKOOppO....",
".OOOO.OkkkO...",
"......OkkkO...",
".......OOO....",
],
  w12: [   // passing: the near foot trails behind, raised
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"....OPPPO.....",
"...OPPPOO.....",
"..OPPPOpO.....",
".OKKKKOpO.....",
".OKKKKOpO.....",
"..OOOOkkkO....",
".....OkkkO....",
"......OOO.....",
],
  w13: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OPPPO.....",
"....OPPPO.....",
"....OPPPO.....",
"...OPPPO......",
"...OKKKKO.....",
"...OKKKKO.....",
"....OOOOO.....",
"....OkkkO.....",
".....OOO......",
],
  w14: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OOPPPO....",
"....OOPPPO....",
"...OppOPPPO...",
"...OppOPPPO...",
"...OppOPPPO...",
"...OppOKKKKO..",
"...OkkOKKKKO..",
"...OkkkOOOO...",
"....OOO.......",
],
  w15: [
"...OPPPPPPO...",
"...OpPPPPPO...",
"....OOPPPO....",
"...OppOPPPO...",
"...OppOOPPPO..",
"..OppO.OPPPO..",
"..OppO..OPPPO.",
"..OppO..OKKKKO",
"..OkkkO.OKKKKO",
"..OkkkO..OOOO.",
"...OOO........",
],
  // the wide stance of a kick
  kick: [
"...OPPPPPPO...",
"..OPPPPPPpO...",
"..OPPPPOppO...",
".OPPPPOOppO...",
".OPPPO..OppO..",
"OPPPO...OpppO.",
"OPPPO....OppO.",
"OPPPO....OppO.",
"OKKKO....OkkkO",
"OKKKKO...OkkkO",
".OOOO....OOOO.",
]
};
export const WALK = Array.from({ length: 16 }, (_, i) => 'w' + i);
export const PLANT = [
"....OOO.....",
"..OOGGGOO...",
".OGGgGGGGO..",
"OGGgGGGgGGO.",
"OGgGGGgGGGO.",
".OGGgGGGGGGO",
"OGGGGgGGgGO.",
"OGgGGGGGGO..",
".OOGGgGGOO..",
"...OOGOO....",
"....OKKO....",
"...OKKKKO...",
"...OKkKKO...",
"...OKkKKO...",
"....OOOO....",
];
export const PLANT_PAL = { O: '#1c1f2b', G: '#3f9a63', g: '#276749', K: '#c2621a', k: '#92400e' };
export const INK = '#1c1f2b';
export const PAL = {
  mueller: { O: INK, S: '#f1c6a0', s: '#d4a07c', E: INK, M: '#8a3b2e', H: '#6b4a2f', h: '#4a311d', J: '#5d6b63', j: '#47534c', W: '#f1f1ea', T: '#2f3833', P: '#4f5c55', p: '#3b4640', K: '#2a2420', k: '#1a1512', arm: '#5d6b63', armF: '#47534c' },
  kevin: { O: INK, S: '#f3c9a5', s: '#d6a582', E: INK, M: '#8a3b2e', H: '#7a4b2a', h: '#57341b', C: '#2f5f9e', c: '#23497c', B: '#1a355c', R: '#c8352b', r: '#9a261e', W: '#f1f5f9', P: '#41557a', p: '#33435f', K: '#eef2f7', k: '#c2c8d2', arm: '#c8352b', armF: '#9a261e' },
  chantal: { O: INK, S: '#f6d0b4', s: '#e0ae8e', E: INK, M: '#e0567a', H: '#f3c98f', h: '#dca866', Q: '#f08fb8', q: '#d8679a', D: '#f2907a', d: '#d26d58', T: '#2bb5a8', Y: '#f7d06b', P: '#f6d0b4', p: '#e0ae8e', K: '#f472b6', k: '#d24f93', arm: '#f6d0b4', armF: '#e0ae8e' }
};

HAIR.wichtig = { ox: 0, g: [
"....OOOOOO....",
"..OOHHHHHHOO..",
".OHhHHHHHHHHO.",
"OHhHHHHHHHHHO.",
"OHhhHHHHHHHO..",
"OHh...........",
"OHh...........",
"OH............",
"..............",
"..............",
"..............",
".........hhh..",
"..........h...",
] };
TORSO.wichtig = [
".OOOOOOOO.",
"OJJJJJWTWO",
"OjJIJJWTWO",
"OjJIJJJTJO",
"OjJIJJJTJO",
"OjJIJJJTJO",
"OjJIJJJJJO",
"OjJIJJJOJO",
"OjJIJJJJJO",
"OjjjjjjjjO",
".OOOOOOOO.",
];
// the tie is dark blue, the model the item 'tie' copies (sq_brandtuer_1); red
// was Markus's, and on fourteen pixels the two suits were one
PAL.wichtig = { O: INK, S: '#efc4a0', s: '#d29f7c', E: INK, M: '#8a3b2e', H: '#c9cbcf', h: '#a0a3a8', J: '#4a5160', j: '#373d4a', I: '#606879', W: '#f1f1ea', T: '#1f3566', P: '#3a404d', p: '#2c313b', K: '#15171c', k: '#0b0c10', arm: '#4a5160', armF: '#373d4a' };

export const lo = document.createElement('canvas'); lo.width = WW; lo.height = WH;
export const loCtx = lo.getContext('2d');
// Everything a figure draws goes to lx: the IT floor's canvas, or for a moment
// the world canvas of another floor (drawInto). An ES module's binding is
// live, so every module that imported lx sees the switch.
export let lx = loCtx;
export function drawInto(ctx) { lx = ctx || loCtx; }

export function hexRgb(h) { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; }
export function mix(a, b, t) {
  const A = hexRgb(a), B = hexRgb(b);
  return '#' + A.map((v, i) => Math.round(v * (1 - t) + B[i] * t).toString(16).padStart(2, '0')).join('');
}

// Mirror state for the figure being drawn: every pixel goes through put().
export let CX = 0, FL = false;
export function put(x, y, w, h, col) { lx.fillStyle = col; lx.fillRect(FL ? 2 * CX - x - w : x, y, w, h); }
export function grid(g, pal, left, top, tint) {
  for (let r = 0; r < g.length; r++) {
    const row = g[r];
    for (let i = 0; i < row.length; i++) {
      const ch = row[i];
      if (ch === '.') continue;
      let col = pal[ch];
      if (!col) continue;
      if (tint) col = tint(ch, col);
      put(left + i, top + r, 1, 1, col);
    }
  }
}

export function mirror(x, flip) { CX = x; FL = flip; }

/** Draws somebody only so far there: a scene's empty room (sim/scene.js). */
export function faintly(much, draw) { if (much >= 1) { draw(); return; } lx.globalAlpha = much; draw(); lx.globalAlpha = 1; }
