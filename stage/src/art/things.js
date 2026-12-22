import { rng } from '../core/util.js';
import { hooks } from '../core/hooks.js';
import { tx } from '../core/text.js';
import { INK, lx } from './sprites.js';
import { chair } from './figures.js';
import { signWidth, text3 } from './rooms.js';
import { RACK_THINGS } from './racks.js';
import { LEFTOVERS, asScript } from './leftovers.js';
import { MIND, PATIO, TABLE_LEGS, TABLE_LOOK, TABLE_W, armchair, armchairLights, deskPhone, deskScreen, lrect, mindCandle, mindSign, netCabinetOpen, patioPane, patioView, sitStandDesk, standTable } from './furniture.js';
import { env } from '../sim/state.js';
import { phase } from '../sim/world.js';
import { RAIL } from './ground-left.js';

// ---------- what a decision leaves behind (src/traces/marks.js) ----------
// Each thing is drawn at an anchor: the left edge of a rack where a line names
// one (`rack`), otherwise its place's x; `y` is the place's depth. `layer`
// says where it sits: on the wall or a rack (behind everybody), on the floor
// (under everybody's feet), or standing in the room (sorted with the people
// by depth). The floor of a room runs from y 121 at the wall forward. A
// thing that `cover`s (the extinguisher's powder over the room, the dust
// over a rack) lies under every other one, on the wall and on the floor
// alike: what overlaps it lies on it.
//
// A thing that `stands` is walked round, like the furniture: what of it
// stands up from the floor (tools/make-blocks.mjs reads it into
// src/sim/blocks.js THING_BLOCKS) is a block while the thing is shown
// (render/marks.js). What lies flat, hangs off a desk or is a piece of
// furniture in another state is walked over or is the furniture's already;
// tools/bench/ways.test.mjs names those and fails on one not yet decided.
//
// `yields` names the things that take its room in the text: while one of
// them stands, it is not drawn (render/marks.js shownThings).
//
// `spots` are the parts of its place a thing takes, so that two things share
// a place only where they do not lie on each other (render/marks.js; a line's
// `dx` makes a place of its own): on a
// rack the face's `top`, `mid` and `low` rows, its right `side`, the wall
// `above` it and the floor at its `foot`; `front` is the floor further out.
// A rack's face runs from y 66 to 121, its slots from x+3 to x+23. The
// server room has a suspended ceiling (tiles at y 40 to 44) and a lamp
// strip at y 47 over every two racks.

// scattered bits, laid out once per thing so they stay where they fell
export const strewn = (seed, n, f) => { const r = rng(seed), bits = []; for (let i = 0; i < n; i++) bits.push(f(r, i)); return bits; };
export const POWDER = strewn(41, 70, r => [Math.floor(r() * 200), 121 + Math.floor(r() * 18), 3 + Math.floor(r() * 9), 1, r()]);
export const DUSTED = strewn(43, 150, r => [Math.floor(r() * 6), 1 + Math.floor(r() * 24), 66 + Math.floor(54 * Math.sqrt(r()))]);
export const SHARDS = strewn(47, 70, r => { const u = r() * 2 - 1; return [Math.round(u * 16), -Math.round((1 - u * u) * 7 * r()), ['#5c6474', '#c9cfd6', '#2f7a4a', '#2a2f38', '#9aa3ad', '#b87333'][Math.floor(r() * 6)], 1 + Math.floor(r() * 3)]; });

// a rounded lump, row by row from the top: [half width, y offset]; ink round
// it, then the fill
export function lump(cx, y, rows, fill) {
  for (const [hw, dy] of rows) lrect(cx - hw - 1, y + dy - 1, hw * 2 + 2, 3, INK);
  for (const [hw, dy] of rows) lrect(cx - hw, y + dy, hw * 2, 1, fill);
}
// B-OSS 1, a fat SUV facing the barrier as the cars do, x the middle of the
// place it stands on and y the floor under its wheels; the plate on its
// tail. The left end is handed back
const suv = (x, y) => {
  const L = x - 52, BODY = '#2b3340';
  lrect(L, y - 21, 92, 14, INK); lrect(L + 1, y - 20, 90, 12, BODY); lrect(L + 1, y - 13, 90, 1, '#c9cfd6');
  lrect(L + 12, y - 34, 66, 14, INK); lrect(L + 13, y - 33, 64, 13, BODY); lrect(L + 14, y - 36, 62, 2, INK);
  for (const wx of [16, 36, 56]) { lrect(L + wx, y - 31, 17, 9, '#5c6a7a'); lrect(L + wx + 1, y - 31, 4, 2, '#8fa3b8'); }
  for (const wx of [10, 66]) { lrect(L + wx, y - 11, 16, 11, INK); lrect(L + wx + 5, y - 7, 6, 4, '#9aa3ad'); }
  lrect(L + 88, y - 19, 3, 4, '#f6e27a'); lrect(L + 1, y - 21, 2, 4, '#d94141');
  lrect(L + 3, y - 20, 30, 7, INK); lrect(L + 4, y - 19, 28, 5, '#f4f4ef'); text3(lx, 'B-OSS 1', L + 5, y - 19, INK);
  return L;
};

// the sliding door's guide rails where the manager pushed against the ties
// (sq_drafty_door_2a): the top one kinked, the floor one bowed up as the
// scene has it (art/errands.js bentrail)
function bentRail(L, top, t) {
  lrect(L + 4, top - 3, 10, 1, '#7d848f'); lrect(L + 6, top - 4, 6, 1, '#7d848f');
  asScript('bentrail', { y: RAIL.y }, RAIL.x, t);
}

export const THINGS = {
  // half a roll of silver tape round the yellow fibre where it broke, wound
  // thick in the middle and thinning out along the cable
  tapeLump: {
    spots: ['top'],
    layer: 'wall',
    draw(x) {
      lrect(x + 21, 66, 1, 18, '#e8c547'); lrect(x + 4, 85, 18, 1, '#e8c547'); lrect(x + 4, 86, 1, 4, '#e8c547');
      const cx = x + 13;
      lump(cx, 80, [[2, 0], [4, 1], [5, 2], [6, 3], [6, 4], [6, 5], [5, 6], [5, 7], [3, 8]], '#a9b0b8');
      for (const [dx, dy] of [[-4, 2], [-2, 1], [0, 3], [2, 2], [3, 5], [-3, 6], [1, 7]]) lrect(cx + dx, 80 + dy, 2, 1, '#d8dde1');
      for (const [dx, dy] of [[-5, 4], [-1, 5], [4, 3], [-2, 8], [3, 7]]) lrect(cx + dx, 80 + dy, 1, 1, '#7d858e');
      lrect(cx + 6, 84, 3, 1, '#a9b0b8'); lrect(cx - 8, 85, 3, 1, '#a9b0b8');
    },
  },
  // the extinguisher's powder: the floor of the server room white from wall to
  // wall, the racks capped and dusted, the air still hazy with it
  powder: {
    spots: ['dust'],
    layer: 'floor',
    cover: true,
    draw(x) {
      lrect(521, 44, 238, 77, 'rgba(250,250,246,0.16)');
      lrect(521, 121, 236, 14, 'rgba(250,250,246,0.82)');
      for (const [dx, y, w, h, a] of POWDER) lrect(521 + dx, y, w, h, `rgba(255,255,252,${0.5 + a * 0.5})`);
      for (let i = 0; i < 24; i++) lrect(521 + i * 10 + (i * 7) % 5, 135, 6 + (i * 3) % 5, 1, 'rgba(250,250,246,0.7)');
      for (let r = 0; r < 6; r++) {
        const rx = 536 + r * 30;
        lrect(rx, 65, 26, 2, '#f6f6f0'); lrect(rx, 117, 26, 3, 'rgba(246,246,240,0.85)');
        // drifts against the rack's foot, grey on their shaded side
        lrect(rx - 3, 121, 32, 3, '#fbfbf7'); lrect(rx - 1, 120, 28, 1, '#fbfbf7'); lrect(rx - 3, 124, 32, 1, '#d9dcd6');
      }
      for (const [rack, dx, y] of DUSTED) lrect(536 + rack * 30 + dx, y, 2, 1, 'rgba(246,246,240,0.85)');
    },
  },
  // a hammer's dent in a rack's door: the metal pushed in, the slot rows bent
  // into it, the paint scraped round its edge; in one answer under a blue
  // sticker ('Intel Inside'), which does not quite cover it
  dent: {
    spots: ['mid'],
    layer: 'wall',
    draw(x, y, t, m) {
      const cx = x + 13, cy = 93;
      lrect(cx - 5, cy - 3, 10, 6, '#15181d'); lrect(cx - 6, cy - 2, 12, 4, '#15181d');
      lrect(cx - 4, cy - 3, 8, 1, '#0a0b0e'); lrect(cx - 5, cy - 2, 2, 2, '#0a0b0e');
      lrect(cx - 3, cy + 2, 7, 1, '#5d6678'); lrect(cx + 4, cy, 1, 2, '#5d6678'); lrect(cx - 1, cy + 3, 4, 1, '#454c5a');
      lrect(cx - 3, cy - 1, 6, 1, '#2c313b'); lrect(cx - 2, cy, 4, 1, '#353b47');
      for (const [dx, dy, w] of [[-8, -4, 3], [6, -4, 2], [7, 3, 3], [-9, 2, 2], [-7, 4, 2]]) lrect(cx + dx, cy + dy, w, 1, '#7a8392');
      if (m?.how !== 1) return;
      lrect(cx - 6, cy - 4, 12, 8, '#f4f4ef'); lrect(cx - 5, cy - 3, 10, 6, '#2f5fa8');
      lrect(cx - 3, cy - 2, 6, 1, '#9fc6f0'); lrect(cx + 3, cy - 1, 1, 2, '#9fc6f0'); lrect(cx - 4, cy + 1, 6, 1, '#9fc6f0'); lrect(cx - 4, cy - 1, 1, 2, '#9fc6f0'); lrect(cx - 1, cy - 1, 2, 2, '#f4f4ef');
    },
  },
  // smashed hard drives in a heap on the floor: casings, platters, boards
  shards: {
    spots: ['front'],
    layer: 'floor',
    draw(x, y) {
      const base = y - 2;
      for (const [dx, dy, col, w] of SHARDS) lrect(x + dx - 1, base + dy - 1, w + 2, 3, INK);
      for (const [dx, dy, col, w] of SHARDS) lrect(x + dx, base + dy, w, 1, col);
      for (const [px, py] of [[-6, -4], [4, -3], [-11, -1]]) { lrect(x + px - 1, base + py - 1, 6, 4, INK); lrect(x + px, base + py, 4, 2, '#c9cfd6'); lrect(x + px + 1, base + py, 1, 1, '#f1f3f5'); }
      lrect(x + 9, base - 3, 5, 3, '#2f7a4a'); lrect(x + 10, base - 2, 1, 1, '#d4b24a');
    },
  },
  // the fed rat, sitting up at a rack's foot with a cockroach for Müller
  rat: {
    spots: ['foot'],
    layer: 'item',
    draw(x, y, t) {
      const rx = x + 4, ry = 121, flick = Math.sin(t * 5) > 0.6 ? 1 : 0, sniff = Math.sin(t * 9) > 0 ? 1 : 0;
      lrect(rx - 6, ry - 1 - flick, 5, 1, '#c9a0a0'); lrect(rx - 7, ry - 2 - flick, 1, 1, '#c9a0a0');
      lrect(rx - 1, ry - 6, 6, 6, INK); lrect(rx, ry - 5, 4, 5, '#7a7470'); lrect(rx + 1, ry - 2, 2, 2, '#9a948e');
      lrect(rx + 3, ry - 8, 4, 4, INK); lrect(rx + 4, ry - 7, 2, 2, '#7a7470'); lrect(rx + 4, ry - 9, 1, 1, '#d99a9a');
      lrect(rx + 6, ry - 6 + sniff, 1, 1, '#d99a9a'); lrect(rx + 5, ry - 7, 1, 1, '#0a0c10');
      lrect(rx + 9, ry - 1, 3, 1, '#5a3a20'); lrect(rx + 12, ry - 2, 1, 1, '#5a3a20');
    },
  },
  // cherry slushie from the machine hidden in the rack, run down out of a
  // slot into a sticky red pool at its foot, and the ants that found it,
  // filing up the rack's edge
  slush: {
    spots: ['low', 'foot'],
    layer: 'floor',
    draw(x, y, t) {
      // out of the slot wide, then in runs of uneven length down the door
      lrect(x + 3, 104, 10, 2, 'rgba(150,16,38,0.92)'); lrect(x + 4, 106, 8, 1, 'rgba(196,30,58,0.85)'); lrect(x + 5, 107, 6, 1, 'rgba(196,30,58,0.7)');
      for (const [dx, len] of [[4, 6], [6, 13], [8, 4], [10, 9]]) { lrect(x + dx, 108, 1, len, 'rgba(196,30,58,0.78)'); lrect(x + dx, 107 + len, 1, 1, 'rgba(230,60,90,0.9)'); }
      const drop = Math.floor(t * 1.3 % 1 * 13); lrect(x + 6, 108 + drop, 1, 1, 'rgba(255,120,150,0.95)');
      lrect(x - 1, 121, 22, 2, 'rgba(178,22,48,0.92)'); lrect(x + 2, 123, 16, 1, 'rgba(178,22,48,0.8)'); lrect(x + 4, 121, 6, 1, 'rgba(255,140,165,0.85)'); lrect(x + 13, 122, 2, 1, 'rgba(255,140,165,0.6)');
      for (let i = 0; i < 12; i++) { const k = (i / 12 + t * 0.05) % 1; lrect(x + 25 - (i % 2), Math.round(122 - k * 30), 1, 1, '#120e0b'); }
    },
  },
  // the old extinguisher put down for the night: red, dusty, the inspection
  // tag from another century, the hose hooked round its neck
  extinguisher: {
    spots: ['foot'],
    layer: 'item',
    stands: true,
    draw(x, y) {
      lrect(x - 4, y, 11, 1, 'rgba(0,0,0,0.22)');
      lrect(x - 3, y - 15, 7, 15, INK); lrect(x - 2, y - 14, 5, 13, '#c0392b'); lrect(x - 2, y - 14, 1, 13, '#e0604f'); lrect(x + 2, y - 14, 1, 13, '#8e2a20');
      lrect(x - 2, y - 9, 5, 3, '#f1efe4'); lrect(x - 1, y - 8, 3, 1, '#9aa3ad');
      lrect(x - 1, y - 18, 3, 3, INK); lrect(x - 2, y - 19, 6, 1, INK); lrect(x + 3, y - 18, 1, 1, INK);
      lrect(x - 4, y - 17, 1, 9, INK); lrect(x - 5, y - 9, 2, 2, INK);
      for (const [dx, dy] of [[-1, -13], [1, -5], [0, -3]]) lrect(x + dx, y + dy, 1, 1, 'rgba(230,226,214,0.55)');
    },
  },
  // cable ties binding one rack to the next, three bands with their tails cut
  // long; more of them in one answer of its follow-up ('Viel hilft viel')
  ties: {
    spots: ['side'],
    layer: 'wall',
    draw(x, at, t, m) {
      for (const y of m?.how === 2 ? [68, 72, 76, 95, 99, 103, 107, 113] : [76, 95, 113]) {
        lrect(x + 21, y, 15, 1, INK); lrect(x + 21, y - 1, 1, 3, INK); lrect(x + 35, y - 1, 1, 3, INK);
        lrect(x + 27, y - 1, 3, 3, INK); lrect(x + 28, y, 1, 1, '#4a4f5a'); lrect(x + 29, y + 2, 1, 3, INK);
      }
    },
  },

  // --- the server room, the second round (14.12.2026) ---
  // old server boxes stacked on the last rack up to the ceiling, and at the
  // row's end, by the cooling unit, a cave in them: Müller's fort. Once Kevin
  // has been (its follow-up), his sign hangs at the entrance and a blue LAN
  // cable runs in
  fort: {
    spots: ['above', 'side'],
    layer: 'wall',
    draw(x, y, t, m) {
      cartons(x - 1, x + 27);
      // the end of the row, floor to ceiling, with the way in
      for (let yy = 50; yy < 121; yy += 9) box2(x + 27, yy, 14, 9, yy % 2 ? 0 : 1);
      lrect(x + 29, 104, 10, 17, '#120f0c'); lrect(x + 30, 105, 8, 1, '#3a2c1e'); lrect(x + 31, 112, 4, 3, '#4a3a6a');
      if (m.followed) {
        lrect(x + 28, 94, 12, 8, INK); lrect(x + 29, 95, 10, 6, '#f4f4ef'); lrect(x + 30, 96, 5, 1, '#3b82c4'); lrect(x + 30, 98, 7, 1, '#3b82c4'); lrect(x + 36, 96, 2, 1, '#d94141');
        lrect(x + 26, 66, 1, 50, '#3b82c4'); lrect(x + 26, 115, 4, 1, '#3b82c4');
      }
    },
  },
  // the same stacks with RETURN slips stuck on at random: white labels with
  // a red line, as if it were a procedure
  returns: {
    spots: ['above', 'side'],
    layer: 'wall',
    draw(x) {
      cartons(x - 1, x + 27);
      for (let yy = 50; yy < 121; yy += 9) box2(x + 27, yy, 14, 9, yy % 2 ? 0 : 1);
      for (const [slipX, slipY] of [[x + 2, 53], [x + 15, 60], [x + 29, 61], [x + 31, 86], [x + 28, 104]]) { lrect(slipX, slipY, 7, 4, '#f4f4ef'); lrect(slipX + 1, slipY + 1, 5, 1, '#d94141'); lrect(slipX + 1, slipY + 2, 3, 1, '#9aa3ad'); }
    },
  },
  // the old extinguisher after an hour's audit: polished, the checklists and
  // tables laid out round it on the floor, a magnifying glass on top
  audit: {
    spots: ['foot'],
    layer: 'item',
    stands: true,
    draw(x, y) {
      const baseX = x + 9, baseY = 124;
      for (const [px, py, w] of [[-8, 1, 8], [-3, 3, 9], [6, 2, 8], [11, 0, 7], [2, 5, 8]]) { lrect(baseX + px - 1, baseY + py - 1, w + 2, 4, INK); lrect(baseX + px, baseY + py, w, 2, '#f4f4ef'); lrect(baseX + px + 1, baseY + py, w - 3, 1, '#9aa3ad'); }
      standingExtinguisher(baseX + 2, baseY, true);
      lrect(baseX + 12, baseY + 4, 3, 3, INK); lrect(baseX + 13, baseY + 5, 1, 1, '#bfe3ff'); lrect(baseX + 15, baseY + 6, 2, 1, INK);
    },
  },
  // the fibre bundle behind rack 3 taped to its side wall, silver strips
  // across it, a loop still hanging free; embalmed in one answer of its
  // follow-up
  cableTape: {
    spots: ['side'],
    layer: 'wall',
    draw(x, y, t, m) {
      for (const [dx, col] of [[26, '#e8a23a'], [27, '#e8c547'], [28, '#d97a2a']]) { lrect(x + dx, 70, 1, 38, col); lrect(x + dx - 1 + (dx - 26), 108, 1, 6, col); }
      lrect(x + 24, 108, 5, 1, '#e8a23a'); lrect(x + 23, 109, 2, 4, '#e8c547');
      for (const yy of m?.how === 2 ? [70, 74, 78, 82, 86, 90, 94, 98, 102, 106] : [76, 90, 102]) { lrect(x + 24, yy, 7, 3, INK); lrect(x + 25, yy + 1, 5, 1, '#c9cfd6'); }
    },
  },
  // the backup server under five centimetres of dust, and the smiley a finger
  // drew into it, grinning crookedly; refined to a zen garden in one answer of
  // its follow-up, the lines raked round it
  dustSmiley: {
    spots: ['top', 'mid', 'low'],
    layer: 'wall',
    cover: true,
    draw(x, y, t, m) {
      lrect(x + 1, 67, 24, 52, 'rgba(176,168,150,0.62)');
      for (let i = 0; i < 26; i++) lrect(x + (i * 7) % 24 + 1, 66 - (i % 3 === 0 ? 1 : 0), 2 + (i % 2), 1, 'rgba(196,188,170,0.9)');
      const cx = x + 13, cy = 92;
      for (const [dx, dy] of [[-5, -3], [-5, -2], [4, -3], [4, -2], [-6, 3], [-5, 4], [-4, 5], [-3, 5], [-2, 6], [-1, 6], [0, 6], [1, 6], [2, 5], [3, 5], [4, 4], [5, 4], [6, 2]]) lrect(cx + dx, cy + dy, 1, 1, '#22262e');
      if (m?.how !== 0) return;
      for (const r of [11, 15, 19, 23]) for (let i = 0; i < 40; i++) {
        const a = i / 40 * Math.PI * 2, dx = Math.round(Math.cos(a) * r), dy = Math.round(Math.sin(a) * r);
        if (dx > -12 && dx < 12 && dy > -25 && dy < 27) lrect(cx + dx, cy + dy, 1, 1, '#3a3f48');
      }
    },
  },
  // the switch's cables tidied: one thick bundle tied every few pixels, the
  // ports to be seen again, the colours in order
  tidyCables: {
    spots: ['top'],
    layer: 'wall',
    draw(x) {
      const cols = ['#e8c547', '#3b82c4', '#9aa3ad', '#e8c547', '#3b82c4', '#9aa3ad'];
      for (let i = 0; i < 6; i++) { lrect(x + 4 + i * 3, 73, 2, 2, '#0f1114'); lrect(x + 4 + i * 3, 75, 1, 3, cols[i]); lrect(x + 4 + i * 3 + (i < 3 ? 1 : -1) * 0, 78, 1, 1, cols[i]); }
      lrect(x + 4, 79, 17, 3, '#2a2f38'); for (let i = 0; i < 6; i++) lrect(x + 4 + i * 3, 79, 1, 3, cols[i]);
      lrect(x + 21, 79, 3, 3, '#2a2f38'); lrect(x + 23, 79, 3, 12, '#2a2f38'); for (const yy of [80, 85, 89]) lrect(x + 22, yy, 5, 1, INK);
      for (const xx of [8, 14, 19]) lrect(x + xx, 78, 1, 5, INK);
    },
  },
  // the ketchup on CPU 2 of rack 3: a thin red smear the day it went on, a
  // brown crust the morning after, and once the CPU has given up, lacquer
  // that ran down the front as if the rack had bled (srv_wlp_2, srv_wlp_3)
  ketchup: {
    spots: ['mid'],
    layer: 'wall',
    draw(x, y, t, m) {
      const k = m.live ? 0 : Math.min(m.age, 2), col = ['#c0392b', '#6e3b1f', '#5a1414'][k];
      lrect(x + 5, 90, 16, 5, INK); lrect(x + 6, 91, 14, 3, '#3a404c');
      lrect(x + 7, 91, 12, 2, col); if (k) lrect(x + 8, 92, 3, 1, '#8a5a32');
      if (k === 2) for (const [dx, len] of [[8, 9], [11, 5], [15, 12], [18, 6]]) { lrect(x + dx, 94, 1, len, '#5a1414'); lrect(x + dx, 93 + len, 1, 1, '#7a1f1f'); }
    },
  },
  // two bowls of ice from the tea kitchen pushed in between the servers,
  // sweating, the condensation running down the front in drops; in one answer
  // of its follow-up caught in a gutter of tape
  iceBowls: {
    spots: ['mid', 'low'],
    layer: 'wall',
    draw(x, y, t, m) {
      for (const bowlX of [x + 2, x + 11]) {
        // ice heaped over the rim, then the bowl narrowing to its foot
        for (const [dx, dy, c] of [[1, -3, '#bfe3ff'], [4, -4, '#ffffff'], [6, -3, '#d6f0ff'], [2, -2, '#ffffff'], [5, -2, '#bfe3ff']]) lrect(bowlX + dx, 88 + dy, 2, 2, c);
        lrect(bowlX - 1, 87, 11, 2, INK); lrect(bowlX, 87, 9, 1, '#f4f6f8');
        lrect(bowlX, 89, 9, 2, INK); lrect(bowlX + 1, 89, 7, 1, '#d9e2ea');
        lrect(bowlX + 1, 91, 7, 2, INK); lrect(bowlX + 2, 91, 5, 1, '#c4ced8');
        lrect(bowlX + 3, 93, 3, 1, INK);
      }
      // the drops fall clear of the rack's foot, where a rat may sit
      for (const [dx, n] of [[6, 0], [13, 1], [17, 2]]) {
        lrect(x + dx, 94, 1, 3 + n * 4, 'rgba(191,227,255,0.6)');
        if (n) { const d = Math.floor((t * 0.8 + n * 0.37) % 1 * 22); lrect(x + dx, 95 + d, 1, 2, 'rgba(225,245,255,0.95)'); }
      }
      // a gutter of tape under them, and down into a flower pot
      if (m?.how !== 0) return;
      for (let i = 0; i < 17; i++) { const yy = 101 + Math.round(i / 5); lrect(x + 2 + i, yy, 1, 4, '#8d939b'); lrect(x + 2 + i, yy, 1, 2, '#d6dadd'); }
      lrect(x + 18, 105, 2, 12, '#a9b0b8'); lrect(x + 18, 105, 1, 12, '#d6dadd');
      lrect(x + 17, 117, 4, 1, INK); lrect(x + 17, 118, 4, 3, '#b5633a');
    },
  },
  // the old ventilation hatch behind the rack, wrenched open: a dark hollow,
  // the flap hanging down, the founder's yellowed note still on it
  hatch: {
    spots: ['above'],
    layer: 'wall',
    draw(x) {
      lrect(x + 2, 46, 22, 18, INK); lrect(x + 3, 47, 20, 16, '#0b0c0f'); lrect(x + 4, 48, 6, 4, '#16181d');
      lrect(x + 2, 63, 22, 3, '#5c6474'); for (let i = 0; i < 4; i++) lrect(x + 4 + i * 5, 63, 3, 1, '#3b4250');
      lrect(x + 8, 64, 9, 5, '#e4d9a8'); lrect(x + 9, 65, 7, 1, '#8a7a50'); lrect(x + 9, 67, 5, 1, '#8a7a50');
    },
  },
  // the acid shock-frozen with CO2: a white lump on the grating at the UPS
  acidLump: {
    spots: ['foot'],
    layer: 'floor',
    draw(x) {
      lump(x + 13, 120, [[3, 0], [5, 1], [6, 2], [6, 3]], '#f1f4f6');
      lrect(x + 10, 121, 3, 1, '#ffffff'); lrect(x + 5, 124, 16, 1, 'rgba(200,220,230,0.5)');
    },
  },
  // cardboard thrown on the acid: soggy, eaten through at the edges, the
  // yellow puddle seeping out under it
  acidCardboard: {
    spots: ['foot'],
    layer: 'floor',
    draw(x, y, t) {
      lrect(x + 2, 122, 24, 3, 'rgba(214,196,60,0.75)'); lrect(x + 5, 125, 16, 1, 'rgba(214,196,60,0.6)');
      lrect(x + 4, 120, 16, 4, INK); lrect(x + 5, 121, 14, 2, '#a07a4a'); lrect(x + 9, 121, 3, 2, '#6a4a2a'); lrect(x + 15, 122, 2, 1, '#d6c43c');
      lrect(x + 12, 119, 9, 3, INK); lrect(x + 13, 120, 7, 1, '#b08a5a');
      const bub = Math.floor(t * 2.5) % 3; lrect(x + 22 - bub, 123, 1, 1, '#f0e27a');
    },
  },
  // the Windows 95 manual under the rack's front corner, pressed flat into
  // a brick of paper by half a ton of server
  manualBrick: {
    spots: ['foot'],
    layer: 'floor',
    draw(x) {
      lrect(x - 3, 119, 14, 4, INK); lrect(x - 2, 120, 12, 1, '#f1efe4'); lrect(x - 2, 121, 12, 1, '#3b6ec4'); lrect(x + 5, 120, 2, 1, '#d94141');
      lrect(x + 11, 121, 15, 1, '#0b0c0f');
    },
  },
  // a grey LAN cable thrown round the rack's top edge and pulled taut up
  // through a ceiling tile pushed aside, to the heating pipe above it
  lasso: {
    spots: ['above'],
    layer: 'wall',
    draw(x) {
      const x0 = x + 23, y0 = 65, x1 = x + 17, y1 = 43;
      lrect(x + 12, 40, 12, 4, '#1c2131'); lrect(x + 12, 40, 12, 1, '#0e1118'); lrect(x + 23, 39, 6, 2, '#d9dde0'); lrect(x + 23, 41, 6, 1, '#aab1b8');
      for (let i = 0; i <= 22; i++) { const k = i / 22; lrect(Math.round(x0 + (x1 - x0) * k), Math.round(y0 + (y1 - y0) * k), 1, 1, '#4b5260'); }
      lrect(x + 2, 65, 22, 1, '#4b5260'); lrect(x + 2, 65, 1, 4, '#4b5260'); lrect(x + 23, 65, 1, 4, '#4b5260');
    },
  },
  // the box of screws that went down: most fell through the grating, a few
  // are left lying on it, sharp side up
  screws: {
    spots: ['front'],
    layer: 'floor',
    draw(x, y) {
      for (const [dx, dy] of [[-14, 1], [-9, 4], [-5, 0], [-1, 6], [3, 2], [7, 5], [11, 1], [15, 3], [-11, 8], [9, 8]]) { lrect(x + dx, y + dy - 6, 2, 1, '#3b4250'); lrect(x + dx, y + dy - 5, 1, 1, '#1c2028'); lrect(x + dx + 1, y + dy - 6, 1, 1, '#e8ecf0'); }
      lrect(x + 18, y - 4, 7, 4, INK); lrect(x + 19, y - 3, 5, 2, '#a07a4a');
    },
  },
  // Egon's industrial fan from 1987, the size of a small car, on its trolley
  // by the door, turning: olive cage, dark inside, three pale blades
  bigFan: {
    spots: ['mid', 'low', 'foot'],
    layer: 'item',
    stands: true,
    draw(x, y, t) {
      const cx = x + 13, cy = y - 20, r = 14;
      lrect(cx - 15, y - 2, 29, 3, INK); lrect(cx - 14, y - 1, 27, 1, '#5c6474'); for (const wx of [-14, 10]) lrect(cx + wx, y + 1, 3, 2, INK);
      lrect(cx - 2, cy + r - 2, 5, y - cy - r + 1, INK); lrect(cx - 1, cy + r - 2, 3, y - cy - r + 1, '#6d7480');
      for (let dy = -r; dy <= r; dy++) { const hw = Math.round(Math.sqrt(r * r - dy * dy)); lrect(cx - hw - 1, cy + dy, hw * 2 + 3, 1, INK); }
      for (let dy = -r + 1; dy < r; dy++) { const hw = Math.round(Math.sqrt((r - 1) * (r - 1) - dy * dy)); lrect(cx - hw, cy + dy, hw * 2 + 1, 1, '#7d8a5c'); }
      for (let dy = -r + 3; dy < r - 2; dy++) { const hw = Math.round(Math.sqrt((r - 3) * (r - 3) - dy * dy)); lrect(cx - hw, cy + dy, hw * 2 + 1, 1, '#22262b'); }
      const spin = t * 9;
      for (let b = 0; b < 3; b++) {
        const k = spin + b * Math.PI * 2 / 3;
        for (let i = 2; i < r - 3; i++) for (const w of [-0.18, 0, 0.18]) lrect(Math.round(cx + Math.cos(k + w * (i / 6)) * i), Math.round(cy + Math.sin(k + w * (i / 6)) * i), 1, 1, w ? '#a9b096' : '#d6dccb');
      }
      lrect(cx - 2, cy - 2, 5, 5, INK); lrect(cx - 1, cy - 1, 3, 3, '#c9b25a');
      for (let i = -r + 4; i < r - 3; i += 4) lrect(cx + i, cy - r + 3, 1, (r - 3) * 2, 'rgba(160,170,130,0.35)');
      lrect(cx + 6, cy + r - 4, 7, 4, INK); lrect(cx + 7, cy + r - 3, 5, 2, '#e4d9a8'); lrect(cx + 8, cy + r - 2, 3, 1, '#8a7a50');
    },
  },
  // the canteen's new extinguisher by the door, with its inventory tag
  canteenExtinguisher: {
    spots: ['foot'],
    layer: 'item',
    // its inventory number, or the fresh one Müller makes up in one answer
    draw(x, y, t, m) { standingExtinguisher(x, 121, true); lrect(x - 1, 108, 5, 3, m?.how === 1 ? '#f5e663' : '#f4f4ef'); lrect(x, 109, 3, 1, m?.how === 1 ? '#c0392b' : '#3b4250'); },
  },
  // the old patch cable on Müller's desk, slung over its front edge (on top
  // the keyboard, the monitor's foot, the telephone and the radio leave no
  // room), the gnawed end with its copper showing. Drawn after the desk
  gnawedCable: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const cx = x + 32;
      lrect(cx - 4, y - 15, 8, 3, INK); lrect(cx - 3, y - 14, 6, 1, '#cfc9ab');
      lrect(cx + 1, y - 12, 3, 7, INK); lrect(cx + 2, y - 12, 1, 7, '#cfc9ab');
      lrect(cx - 1, y - 6, 4, 3, INK); lrect(cx, y - 5, 2, 1, '#cfc9ab');
      lrect(cx - 3, y - 5, 2, 1, '#d08a4a'); lrect(cx - 4, y - 5, 1, 1, '#cfc9ab');
    },
  },
  // dust, insulation wool and straw trickled out of the vent above rack 5
  // (art/fixtures.js) onto its top: a neat little heap the first morning, a nest by the second
  nestPile: {
    spots: ['above'],
    layer: 'wall',
    draw(x, y, t, m) {
      const big = m.age >= 2;
      lump(x + 13, big ? 59 : 62, big ? [[4, 0], [7, 2], [9, 4], [10, 6]] : [[3, 0], [5, 2], [6, 3]], '#d9c9a0');
      for (const [dx, dy, c] of [[-4, 3, '#e8b8c0'], [2, 2, '#c9a85a'], [5, 4, '#e8b8c0'], [-1, 5, '#a08a62']]) lrect(x + 13 + dx, (big ? 59 : 62) + dy - (big ? 0 : 1), 2, 1, c);
      const fall = Math.floor(t * 2 % 1 * 8); lrect(x + 12, 56 + fall, 1, 1, 'rgba(217,201,160,0.8)');
    },
  },

  // --- the server room's door, its people and the yard (14.12.2026) ---
  // the house draws the door edge-on in the partition at x 520, so what
  // happened to it lies in front of it
  // splinters of the door leaf all over the corridor floor: Müller broke
  // out from inside, so they flew outwards
  splinters: {
    spots: ['floor'],
    layer: 'floor',
    draw(x) {
      for (const [dx, dy, w, c] of SPLINTERS) lrect(x + dx, 122 + dy, w, 1, c);
      lrect(x - 9, 124, 8, 2, INK); lrect(x - 8, 124, 6, 1, '#c9a26a'); lrect(x + 3, 127, 6, 2, INK); lrect(x + 4, 127, 4, 1, '#b08a5a');
    },
  },
  // an office chair wedged into the open door, the corridor's light falling
  // past it onto the server room's floor
  wedgeChair: {
    spots: ['doorway'],
    layer: 'item',
    stands: true,
    draw(x, y) {
      lrect(x + 14, 122, 12, 3, 'rgba(255,246,214,0.32)'); lrect(x + 14, 125, 8, 1, 'rgba(255,246,214,0.2)');
      chair(x + 4, y, -1);
    },
  },
  // the alarm by the door after the hammer: the siren's red dome knocked
  // half off and hanging by one wire, the plaster cracked round its bracket,
  // the keypad below still asking for its code; a piece of Egon's new gaffa
  // over it in one answer ('Welches Loch?')
  smashedAlarm: {
    spots: ['wall'],
    layer: 'wall',
    draw(x, y, t, m) {
      for (const [dx, dy, w, h] of [[-2, -2, 1, 4], [-3, 2, 1, 3], [-4, -4, 1, 2], [11, -3, 1, 4], [12, 1, 1, 3], [13, -5, 1, 2], [2, -6, 1, 3], [7, -7, 1, 3], [-1, 6, 1, 2], [10, 6, 1, 2]]) lrect(x + dx, 60 + dy, w, h, '#4b5260');
      lrect(x + 1, 58, 9, 4, INK); lrect(x + 2, 59, 7, 2, '#9aa3ad');
      lrect(x + 7, 62, 1, 4, INK);
      lrect(x + 4, 66, 8, 6, INK); lrect(x + 5, 67, 6, 3, '#d63b2b'); lrect(x + 6, 67, 2, 1, '#ff8a7a'); lrect(x + 5, 70, 6, 1, '#8e2a20');
      lrect(x + 3, 62, 1, 2, '#d63b2b'); lrect(x + 1, 64, 2, 1, '#d63b2b');
      lrect(x + 1, 78, 9, 9, INK); lrect(x + 2, 79, 7, 2, '#1c2a1e'); lrect(x + 3, 79, Math.floor(t * 2) % 2 ? 3 : 0, 1, '#5dff8a');
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) lrect(x + 2 + c * 2, 82 + r * 2, 1, 1, '#c9cfd6');
      if (m?.how !== 0) return;
      for (const [dy, dx] of [[0, 0], [5, -1], [10, 1]]) { lrect(x - 4 + dx, 57 + dy, 20, 5, '#a9b0b8'); lrect(x - 4 + dx, 57 + dy, 20, 1, '#d6dadd'); lrect(x - 4 + dx, 61 + dy, 20, 1, '#8d939b'); }
    },
  },
  // the car jack Egon brought, cranked up under rack 2's front corner
  carJack: {
    spots: ['low', 'foot'],
    layer: 'item',
    draw(x, y) {
      const jx = x - 2;
      lrect(jx, 118, 12, 3, INK); lrect(jx + 1, 119, 10, 1, '#c0392b');
      for (let i = 0; i < 4; i++) { lrect(jx + 2 + i, 117 - i, 2, 1, INK); lrect(jx + 8 - i, 117 - i, 2, 1, INK); }
      for (let i = 0; i < 4; i++) { lrect(jx + 5 - i, 113 - i, 2, 1, INK); lrect(jx + 5 + i, 113 - i, 2, 1, INK); }
      lrect(jx + 2, 108, 9, 2, INK); lrect(jx + 3, 108, 7, 1, '#c0392b');
      lrect(jx + 11, 115, 6, 1, '#7d858e'); lrect(jx + 16, 114, 1, 3, INK);
    },
  },
  // the empty Glenfiddich between the racks, on its side, with two paper cups
  whisky: {
    spots: ['front'],
    layer: 'floor',
    draw(x) {
      lrect(x + 3, 129, 11, 4, INK); lrect(x + 4, 130, 9, 2, '#3f7a4a'); lrect(x + 6, 130, 4, 1, '#e8dcb0'); lrect(x + 14, 130, 3, 2, INK); lrect(x + 4, 130, 1, 1, '#8ac99a');
      lrect(x + 19, 127, 4, 4, INK); lrect(x + 20, 128, 2, 2, '#f4f4ef'); lrect(x + 25, 130, 5, 3, INK); lrect(x + 26, 131, 3, 1, '#f4f4ef');
    },
  },
  // Bernd's desk after security came: cleared, the red stapler still by the
  // telephone, the bin under it full of his things with a doughnut on top
  firedDesk: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      lrect(x + 34, y - 18, 7, 3, INK); lrect(x + 35, y - 17, 5, 1, '#d94141');
      const bx0 = x + 24, by0 = y - 10;
      lrect(bx0, by0, 11, 10, INK); lrect(bx0 + 1, by0 + 1, 9, 8, '#5c6474'); lrect(bx0 + 2, by0 + 1, 1, 8, '#6d7480');
      lrect(bx0 + 1, by0 - 2, 4, 3, '#f4f4ef'); lrect(bx0 + 7, by0 - 3, 3, 4, '#e8dcb0'); lrect(bx0 + 2, by0 - 1, 1, 1, '#9aa3ad');
      lrect(bx0 + 3, by0 - 4, 6, 3, INK); lrect(bx0 + 4, by0 - 4, 4, 1, '#f08fb8'); lrect(bx0 + 4, by0 - 3, 4, 1, '#c8935a'); lrect(bx0 + 5, by0 - 4, 1, 1, '#f4f4ef');
    },
  },
  // the black bin in the yard with the carton of hard drives jammed under its
  // lid; once Compliance has mailed, the drives lie across the yard
  binDrives: {
    spots: ['yard'],
    layer: 'item',
    stands: true,
    draw(x, y, t, m) {
      lrect(x - 7, y - 20, 15, 20, INK); lrect(x - 6, y - 19, 13, 18, '#22262b'); lrect(x - 5, y - 18, 1, 16, '#33383f');
      lrect(x - 6, y - 2, 3, 3, INK); lrect(x + 4, y - 2, 3, 3, INK);
      if (m.followed) {
        lrect(x - 8, y - 22, 17, 2, INK);
        for (const [dx, dy] of DRIVES) { lrect(x + dx, y + dy - 2, 5, 3, INK); lrect(x + dx + 1, y + dy - 1, 3, 1, '#9aa3ad'); }
      } else {
        lrect(x - 9, y - 27, 9, 3, INK); lrect(x - 8, y - 26, 7, 1, '#3a3f46');
        lrect(x - 5, y - 26, 12, 8, INK); lrect(x - 4, y - 25, 10, 6, '#b08a5a'); lrect(x - 3, y - 23, 8, 1, '#d94141');
        for (let i = 0; i < 3; i++) { lrect(x - 3 + i * 3, y - 28, 2, 3, INK); lrect(x - 3 + i * 3, y - 27, 1, 1, '#9aa3ad'); }
      }
    },
  },
  // the lorries queued on the road behind the car park, nothing to load
  // while the scanners are down: the one between the pillar and the lamp,
  // its wheels behind the low wall, its driver's elbow out of the window
  lorry: {
    spots: ['street'],
    layer: 'wall',
    draw(x) {
      const lx0 = x - 40, base = 104;
      lrect(lx0, base - 30, 58, 30, INK); lrect(lx0 + 1, base - 29, 56, 29, '#e6e8ea'); lrect(lx0 + 1, base - 29, 56, 2, '#f4f6f7'); lrect(lx0 + 5, base - 20, 30, 4, '#c0392b');
      lrect(lx0 + 58, base - 22, 20, 22, INK); lrect(lx0 + 59, base - 21, 18, 21, '#2f5f9e'); lrect(lx0 + 67, base - 19, 9, 7, '#bfe3ff'); lrect(lx0 + 77, base - 6, 1, 3, '#f2c230');
      lrect(lx0 + 64, base - 13, 4, 2, INK); lrect(lx0 + 65, base - 13, 2, 1, '#e0b48a');
      lrect(lx0, base - 30, 78, 30, 'rgba(206,222,236,0.18)');
    },
  },
  // Chantal's ring light on its tripod in the open-plan office, lit, the
  // telephone in its middle: where she went to film instead
  ringLight: {
    spots: ['floor'],
    layer: 'item',
    stands: true,
    draw(x, y) {
      lrect(x - 5, y - 1, 2, 1, INK); lrect(x + 4, y - 1, 2, 1, INK); lrect(x - 4, y - 4, 1, 3, INK); lrect(x + 4, y - 4, 1, 3, INK); lrect(x - 3, y - 6, 7, 2, INK);
      lrect(x, y - 30, 1, 25, INK);
      for (let a = 0; a < 40; a++) { const k = a / 40 * Math.PI * 2; lrect(Math.round(x + Math.cos(k) * 6), Math.round(y - 37 + Math.sin(k) * 6), 2, 2, INK); }
      for (let a = 0; a < 32; a++) { const k = a / 32 * Math.PI * 2; lrect(Math.round(x + Math.cos(k) * 5), Math.round(y - 37 + Math.sin(k) * 5), 1, 1, '#fffbe6'); }
      lrect(x - 1, y - 39, 3, 5, INK); lrect(x, y - 38, 1, 3, '#3b4250');
    },
  },

  // ---------- the IT floor's kitchen (the coffee pool) ----------
  // The machine stands on the counter from x 106 to 127 (top y 85, the
  // counter at 105), its display from 108 to 126 and 87 to 95; the old back
  // panel leans at 130 to 135, the microwave from 156 to 189 (top y 94), the
  // socket at 192. Things here are anchored at `coffee` (x 118) unless said.
  // Each scene takes its own part: the tank side (`tank`), the sheet on the
  // KAFFEE sign (`sign`), the machine's right side and the wall over it
  // (`right`), the floor at the counter's foot. The display is the revolt's
  // (render/traces/cof_revolte_1.js: the crack and the heart), and so is the
  // counter to the left, where the beans it bought stand for good.

  // half a roll of silver tape round the water tank, the machine's left half:
  // bands wound round and round below the display and up its left edge, a
  // mummy that did not come off, with a loose end hanging.
  // It keeps inside the machine's outline: left of it stand Kevin's
  // extinguisher and the revolt's beans, and the display is the revolt's
  tapedTank: {
    spots: ['tank'],
    layer: 'wall',
    // off with the front panel while Egon has the machine apart
    yields: ['machineApart'],
    draw(x) {
      const L = x - 12, EDGE = '#4a5058';
      for (const [dy, a, b] of [[97, 0, 9], [99, 0, 11], [101, 0, 8], [103, 0, 10], [87, 0, 0], [89, 0, 0], [92, 0, 0], [95, 0, 0]]) {
        lrect(L + a - 1, dy, 1, 2, EDGE); lrect(L + b + 1, dy, 1, 2, EDGE);
        lrect(L + a, dy, b - a + 1, 1, '#8f98a2'); lrect(L + a, dy + 1, b - a + 1, 1, '#646c76');
      }
      for (const [dx, dy] of [[1, 97], [5, 99], [8, 99], [2, 101], [6, 103], [0, 89]]) lrect(L + dx, dy, 2, 1, '#c4cad1');
      lrect(L - 3, 87, 2, 1, EDGE); lrect(L - 3, 88, 1, 2, '#8f98a2'); lrect(L - 4, 88, 1, 2, EDGE);
    },
  },
  // the power strip on the floor under the machine's left half, its far end
  // burnt black where the water reached it, a scorch on the floor round it,
  // still smoking; clear of the wet-floor sign of the spill (cof_spill_1)
  scorchedStrip: {
    spots: ['foot'],
    layer: 'floor',
    draw(x, y, t) {
      const L = x - 13;
      lrect(L + 7, 121, 10, 6, 'rgba(40,30,24,0.35)');
      lrect(L, 122, 15, 4, INK); lrect(L + 1, 123, 13, 2, '#e9ecef');
      for (let i = 0; i < 2; i++) lrect(L + 2 + i * 4, 123, 2, 1, '#5a6470');
      lrect(L + 9, 122, 6, 4, INK); lrect(L + 10, 123, 4, 2, '#1f1a17'); lrect(L + 10, 123, 1, 1, '#4a3a30');
      lrect(L + 14, 121, 1, 2, INK); lrect(L - 3, 124, 3, 1, INK);
      for (let i = 0; i < 3; i++) {
        const k = (t * 0.5 + i / 3) % 1, h = Math.round(k * 12), dx = Math.round(Math.sin(k * 5 + i) * 2);
        lrect(L + 10 + dx, 118 - h, 3, 2, `rgba(176,180,186,${(0.85 * (1 - k * 0.7)).toFixed(2)})`);
      }
    },
  },
  // over the machine, on the KAFFEE sign's right end: a printed screenshot
  // of Müller's face, crossed out in red, a line of print under it; the soot
  // of Kevin's burnt-out machine (cof_kevin_hack_1) climbs the sign's middle
  crossedFace: {
    spots: ['sign'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x + 11;
      lrect(L, 62, 15, 18, INK); lrect(L + 1, 63, 13, 16, '#f4f4ef');
      lrect(L + 3, 64, 9, 3, '#4a3424'); lrect(L + 3, 67, 9, 6, '#e8c4a0'); lrect(L + 2, 65, 1, 4, '#4a3424'); lrect(L + 12, 65, 1, 3, '#4a3424');
      lrect(L + 5, 69, 1, 1, INK); lrect(L + 9, 69, 1, 1, INK); lrect(L + 6, 71, 3, 1, '#a0645a');
      for (let i = 0; i < 9; i++) { lrect(L + 3 + i, 64 + i, 1, 1, '#d93030'); lrect(L + 11 - i, 64 + i, 1, 1, '#d93030'); }
      lrect(L + 2, 75, 11, 1, '#3a3f46'); lrect(L + 4, 77, 7, 1, '#3a3f46');
      lrect(L + 1, 62, 3, 1, 'rgba(230,232,220,0.8)'); lrect(L + 11, 62, 3, 1, 'rgba(230,232,220,0.8)');
      // the moustache he paints on it himself
      if (m?.how === 1) { lrect(L + 4, 71, 7, 1, '#1c1c22'); lrect(L + 3, 70, 2, 1, '#1c1c22'); lrect(L + 10, 70, 2, 1, '#1c1c22'); }
    },
  },
  // the salesman's chrome machine on trial, on the counter right of the
  // microwave where the socket is (at `micro`, moved along), its bean hopper
  // lit; on the day he fetches it, tipped back on a sack truck in front of
  // the counter, its display dark
  chromeMachine: {
    spots: ['beside'],
    layer: 'wall',
    stands: true,
    draw(x, y, t, m) {
      const L = x - 8;
      if (m.followed) {
        lrect(L + 1, 104, 2, 23, INK); lrect(L + 13, 104, 2, 23, INK); lrect(L + 1, 125, 14, 2, INK);
        lrect(L - 1, 124, 4, 4, INK); lrect(L, 125, 2, 2, '#5a6470');
        for (let r = 0; r < 18; r++) { const s = Math.floor(r / 6); lrect(L + 3 + s, 106 + r, 11, 1, r === 0 ? INK : r % 6 === 0 ? '#9aa3ad' : '#c9cfd6'); lrect(L + 2 + s, 106 + r, 1, 1, INK); lrect(L + 14 + s, 106 + r, 1, 1, INK); }
        lrect(L + 5, 109, 7, 4, '#1a2028');
        return;
      }
      lrect(L, 85, 16, 20, INK); lrect(L + 1, 86, 14, 18, '#c9cfd6'); lrect(L + 1, 86, 2, 18, '#eef1f4'); lrect(L + 13, 86, 2, 18, '#9aa3ad');
      lrect(L + 4, 81, 8, 5, INK); lrect(L + 5, 82, 6, 3, '#f2c27a'); lrect(L + 6, 83, 1, 1, '#6e3b1f'); lrect(L + 8, 84, 2, 1, '#6e3b1f');
      lrect(L + 4, 88, 8, 5, INK); lrect(L + 5, 89, 6, 3, '#7fe3ff'); lrect(L + 6, 90, 3, 1, '#eaffff');
      lrect(L + 6, 94, 4, 2, '#3a3f46'); lrect(L + 7, 96, 2, 2, '#3a3f46');
      lrect(L + 5, 99, 6, 5, INK); lrect(L + 6, 100, 4, 3, '#f1f1ea');
      lrect(L + 3, 103, 10, 1, '#6d7680');
    },
  },
  // the grinder: the side panel the slap shook loose, hanging askew off the
  // machine's right side on one screw and rattling with the pump; behind it
  // the gap shows the machine's insides; or shut again under two silver
  // strips of tape
  loosePanel: {
    spots: ['right'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x + 9, kick = Math.floor(t * 6) % 2;
      if (m?.how === 1) {
        lrect(L, 85, 3, 20, INK); lrect(L, 86, 2, 18, '#5a6270');
        for (const yy of [88, 98]) { lrect(L, yy, 6, 4, '#a9b0b8'); lrect(L, yy, 6, 1, '#e3e7ea'); lrect(L, yy + 3, 6, 1, '#7d858e'); }
        return;
      }
      lrect(L, 90, 1, 13, '#b87333'); lrect(L, 93, 1, 2, '#e9c46a');
      for (let r = 0; r < 19; r++) {
        const s = Math.floor(r / 4) + (r > 8 ? kick : 0);
        lrect(L + s, 86 + r, 1, 1, INK); lrect(L + 1 + s, 86 + r, 2, 1, r % 5 === 0 ? '#8a929a' : '#5a6270'); lrect(L + 3 + s, 86 + r, 1, 1, INK);
      }
      lrect(L + 1, 85, 3, 1, INK); lrect(L + 2, 87, 1, 1, '#d6dbe0');
    },
  },
  // unplugged, and a sign on the tiles beside it in Müller's hand
  defektSign: {
    spots: ['right'],
    layer: 'wall',
    draw(x) {
      const L = x + 11;
      lrect(L, 81, 28, 9, INK); lrect(L + 1, 82, 26, 7, '#f4f4ef');
      text3(lx, tx('sign.broken'), L + 2, 83, '#c0392b');
      lrect(L + 6, 80, 3, 2, 'rgba(230,232,220,0.85)'); lrect(L + 21, 80, 3, 2, 'rgba(230,232,220,0.85)');
      lrect(L - 2, 103, 3, 2, INK); lrect(L - 1, 103, 1, 1, '#9aa3ad'); lrect(L + 1, 104, 6, 1, INK);
    },
  },
  // the grinder burst: ground coffee up the tiles, over the sign and the
  // cabinets to the ceiling, thickest round the machine
  groundsBurst: {
    spots: ['spray'],
    layer: 'wall',
    cover: true,
    draw(x) {
      for (const [dx, dy, s, c] of GROUNDS) lrect(x + dx, 86 - dy, s, s, c);
      lrect(x - 13, 104, 26, 1, '#5a3a22'); lrect(x - 10, 103, 8, 1, '#6e4a2c'); lrect(x + 3, 103, 6, 1, '#6e4a2c');
      for (let i = 0; i < 9; i++) lrect(x - 30 + i * 7, 44, 3 + (i % 3), 1, '#5a3a22');
    },
  },
  // the Swiss chocolate nobody touched on the microwave (at `micro`): a bar
  // the first day, then melted over the edge and gone hard again
  chocolate: {
    spots: ['top'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x - 9;
      if (m.live || m.age < 2) {
        lrect(L, 90, 16, 4, INK); lrect(L + 1, 91, 14, 2, '#7a4fa0'); lrect(L + 1, 91, 14, 1, '#9a6fc0');
        lrect(L + 10, 91, 3, 2, '#d93030'); lrect(L + 11, 91, 1, 2, '#f4f4ef'); lrect(L + 3, 92, 5, 1, '#d4af37');
        return;
      }
      lrect(L - 1, 92, 18, 2, '#4a2a18'); lrect(L, 93, 16, 1, '#6e3b1f');
      for (const [dx, h] of [[1, 3], [4, 5], [8, 2], [12, 4], [15, 2]]) lrect(L + dx, 94, 2, h, '#5a3220');
      lrect(L + 5, 91, 7, 2, INK); lrect(L + 6, 91, 5, 1, '#7a4fa0');
    },
  },
  // ---- the machine's second round: what is left of the tiles, the front and
  // the floor. The tiles left of the machine up to the cabinets are the
  // notes' (x 79 to 97) and the filter notice's (62 to 76); right of the
  // panel and the DEFEKT sign, over the old back panel, Elster's note (138 to
  // 154); the machine's lower right below the green key the coin slot (121 to
  // 126). Kevin's soot over the machine and his extinguisher left of it are
  // his hack's (render/traces/cof_kevin_hack_1.js), so the shine twinkles
  // between them.

  // the post-it war: Müller's own with three red exclamation marks beside the
  // machine, and when the follow-up comes five more round it, on the tiles
  // and up on the cabinet door, each with its scribble
  noteWar: {
    spots: ['notes'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x - 39;
      const note = (nx, ny, w, col, edge, ink) => {
        lrect(nx, ny, w, 6, col); lrect(nx, ny + 5, w, 1, edge);
        for (const [dx, dy, n, c] of ink) lrect(nx + dx, ny + dy, n, 1, c);
      };
      if (m.followed) {
        note(L, 77, 6, '#f4f4ef', '#c9ccd0', [[1, 1, 4, '#5a6470'], [1, 3, 3, '#5a6470']]);
        note(L + 7, 73, 6, '#a5e07f', '#7fb85c', [[1, 1, 3, '#3a3f46'], [1, 3, 4, '#3a3f46']]);
        note(L + 3, 83, 6, '#f49ac1', '#d66f9c', [[1, 1, 4, '#3a3f46'], [1, 3, 2, '#3a3f46']]);
        note(L + 1, 89, 6, '#9fd8f2', '#6fb2d0', [[1, 1, 3, '#3a3f46'], [1, 3, 4, '#3a3f46']]);
        note(L + 9, 89, 6, '#f7b267', '#d48c45', [[1, 1, 4, '#3a3f46'], [1, 2, 4, '#3a3f46'], [1, 3, 2, '#3a3f46']]);
      }
      note(L + 11, 81, 7, '#f5e663', '#cdb83a', [[1, 1, 1, '#d93030'], [1, 2, 1, '#d93030'], [3, 1, 1, '#d93030'], [3, 2, 1, '#d93030'], [5, 1, 1, '#d93030'], [5, 2, 1, '#d93030'], [1, 4, 1, '#d93030'], [3, 4, 1, '#d93030'], [5, 4, 1, '#d93030']]);
      // their mistakes corrected in red, and one more note about it
      if (m.how !== 2) return;
      for (const [dx, dy, n] of [[1, 79, 4], [8, 75, 4], [4, 85, 4], [2, 91, 3], [10, 91, 4]]) lrect(L + dx, dy, n, 1, '#d93030');
      note(L + 14, 73, 7, '#f4f4ef', '#c9ccd0', [[1, 1, 5, '#d93030'], [1, 3, 4, '#d93030']]);
    },
  },
  // the notice after the broken key, taped up left of the machine: a red
  // head, a filter jug drawn on it and the lines of the text
  filterNotice: {
    spots: ['notice'],
    layer: 'wall',
    draw(x) {
      const L = x - 56;
      lrect(L, 81, 15, 13, INK); lrect(L + 1, 82, 13, 11, '#f4f4ef'); lrect(L + 1, 82, 13, 2, '#c0392b');
      lrect(L + 3, 85, 5, 1, INK); lrect(L + 3, 86, 5, 5, '#c8d4dc'); lrect(L + 3, 88, 5, 3, '#6e3b1f'); lrect(L + 2, 86, 1, 5, INK); lrect(L + 8, 86, 1, 5, INK); lrect(L + 3, 91, 5, 1, INK);
      lrect(L + 9, 87, 1, 3, INK);
      lrect(L + 10, 86, 3, 1, '#5a6470'); lrect(L + 10, 88, 3, 1, '#5a6470'); lrect(L + 10, 90, 2, 1, '#5a6470');
      lrect(L + 2, 80, 3, 2, 'rgba(230,232,220,0.85)'); lrect(L + 10, 80, 3, 2, 'rgba(230,232,220,0.85)');
    },
  },
  // Frau Elster's ration: two cups a day and the third crossed out in red,
  // a ruled head and her signature in blue, over the old back panel
  rationNote: {
    spots: ['ration'],
    layer: 'wall',
    draw(x) {
      const L = x + 20, cup = cx => { lrect(cx, 94, 3, 3, '#6e3b1f'); lrect(cx, 94, 3, 1, '#a0704a'); lrect(cx + 3, 95, 1, 1, '#6e3b1f'); };
      lrect(L, 90, 17, 10, INK); lrect(L + 1, 91, 15, 8, '#f4f4ef');
      lrect(L + 2, 92, 13, 1, '#3a3f46');
      cup(L + 2); cup(L + 7); cup(L + 12);
      for (let i = 0; i < 5; i++) { lrect(L + 11 + i, 93 + i, 1, 1, '#d93030'); lrect(L + 15 - i, 93 + i, 1, 1, '#d93030'); }
      lrect(L + 2, 98, 2, 1, '#3b5bdb'); lrect(L + 4, 97, 2, 1, '#3b5bdb'); lrect(L + 6, 98, 1, 1, '#3b5bdb');
      lrect(L + 6, 90, 5, 2, 'rgba(230,232,220,0.85)');
    },
  },
  // the coin slot on the machine's lower right, struck with a hammer: the
  // plate pushed in at its lower corner, a dark crease and a bright rim
  dentedSlot: {
    spots: ['coin'],
    layer: 'wall',
    // on the front panel, which Egon may have off
    yields: ['machineApart'],
    draw(x) {
      const L = x + 3;
      lrect(L, 98, 6, 6, INK); lrect(L + 1, 99, 4, 4, '#9aa3ad'); lrect(L + 1, 99, 4, 1, '#c4cad1'); lrect(L + 2, 99, 1, 3, INK);
      lrect(L + 3, 101, 2, 1, '#4a5058'); lrect(L + 4, 100, 1, 1, '#4a5058'); lrect(L + 3, 102, 2, 1, '#e3e7eb');
      lrect(L + 5, 102, 1, 2, '#2a3039');
    },
  },
  // descaled in 73 steps: it twinkles, at its top corner, over the cup and
  // on the drip tray, each star in its own time
  shine: {
    spots: ['shine'],
    layer: 'wall',
    draw(x, y, t) {
      const star = (sx, sy, k) => {
        const s = k < 0.35 ? 2 : k < 0.7 ? 1 : 0;
        lrect(sx, sy - s, 1, 2 * s + 1, '#ffffff'); lrect(sx - s, sy, 2 * s + 1, 1, '#ffffff'); lrect(sx, sy, 1, 1, '#fff6c8');
      };
      star(x - 16, 84, (t * 0.8) % 1); star(x - 7, 84, (t * 0.8 + 0.4) % 1); star(x + 2, 105, (t * 0.8 + 0.7) % 1);
    },
  },
  // 'Für alle?': the bar gone in seconds, its wrapper torn open and flat on
  // the microwave with the foil in a crumple, the post-it on the door below
  chocShared: {
    spots: ['top'],
    layer: 'wall',
    draw(x) {
      const L = x - 9;
      lrect(L, 92, 16, 2, '#7a4fa0'); lrect(L, 92, 16, 1, '#9a6fc0'); lrect(L + 12, 92, 2, 2, '#d93030'); lrect(L + 12, 92, 1, 1, '#f4f4ef');
      lrect(L + 3, 91, 6, 1, '#d4af37'); lrect(L + 4, 90, 3, 1, '#e8c95a'); lrect(L + 1, 91, 1, 1, '#5a3220'); lrect(L + 10, 91, 1, 1, '#5a3220');
      lrect(L, 96, 6, 6, '#f5e663'); lrect(L, 101, 6, 1, '#cdb83a');
      lrect(L + 2, 97, 2, 1, INK); lrect(L + 3, 98, 1, 1, INK); lrect(L + 2, 99, 1, 1, INK); lrect(L + 2, 101, 1, 1, '#3a3f46');
    },
  },
  // the smoothie knocked over in the meeting: a green puddle in front of the
  // microwave's right half, the cup on its side at its edge with the straw
  // still in; clear of the leg the kicked-in table throws (path_table_kick)
  // and of the salesman's sack truck
  smoothiePuddle: {
    spots: ['spill'],
    layer: 'floor',
    draw(x) {
      const X = x + 18;
      for (const [dx, dy, w] of [[-12, 0, 20], [-14, 1, 26], [-13, 2, 28], [-10, 3, 25], [-5, 4, 16], [-1, 5, 6]]) lrect(X + dx, 128 + dy, w, 1, 'rgba(126,196,72,0.9)');
      for (const [dx, dy] of [[15, 1], [-2, 6]]) lrect(X + dx, 128 + dy, 1, 1, 'rgba(126,196,72,0.9)');
      lrect(X - 13, 124, 7, 4, INK); lrect(X - 12, 125, 5, 2, '#f4f4ef'); lrect(X - 12, 126, 5, 1, '#9ed36a'); lrect(X - 14, 123, 3, 1, '#e0604f');
    },
  },
  // the bubble wrap Müller sat on the floor with: a sheet in front of the
  // counter, its bubbles whole and popped, one corner curled
  bubbleWrap: {
    spots: ['wrap'],
    layer: 'floor',
    draw(x) {
      const L = x - 20;
      lrect(L, 129, 12, 4, 'rgba(214,234,244,0.9)'); lrect(L, 129, 12, 1, '#b4cfdd'); lrect(L + 11, 128, 1, 1, '#b4cfdd');
      for (let i = 0; i < 5; i++) for (let j = 0; j < 2; j++) lrect(L + 1 + i * 2 + j, 130 + j, 1, 1, (i * 3 + j * 5) % 4 === 0 ? '#9fbccb' : '#ffffff');
    },
  },
  // ---- the coffee pool in the server room ----
  // the trial without caffeine, beaten in the basement: on top of the
  // cooling unit (at `cooling`, the unit from x 728 to 755, its top at y 74)
  // two spare parts crates, a French press behind them showing over the
  // lower one, and beside them the beans in a tin whose label says screws, of
  // which the stage writes the M4 that both trees' labels share. The gap
  // between the last rack and the unit is the end of Kevin's cardboard fort
  pressStash: {
    spots: ['top'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x - 14;
      // the sentence that praises IT for working without it, over the tin
      if (m?.how === 0) { lrect(L + 17, 51, 13, 11, INK); lrect(L + 18, 52, 11, 9, '#f4f4ef'); lrect(L + 19, 54, 9, 1, '#f5e663'); lrect(L + 19, 53, 8, 1, '#5a6470'); lrect(L + 19, 55, 9, 1, '#5a6470'); lrect(L + 19, 57, 9, 1, '#f5e663'); lrect(L + 19, 58, 6, 1, '#5a6470'); }
      lrect(L + 12, 53, 1, 2, INK); lrect(L + 9, 55, 7, 1, INK); lrect(L + 9, 56, 1, 8, '#8a929a'); lrect(L + 15, 56, 1, 8, '#8a929a');
      lrect(L + 10, 56, 5, 8, 'rgba(180,205,220,0.85)'); lrect(L + 10, 59, 5, 5, '#3a2414'); lrect(L + 12, 56, 1, 3, '#5a6270'); lrect(L + 16, 57, 1, 4, INK);
      const crate = (cx, cy, w, h, col) => {
        lrect(cx, cy, w, h, INK); lrect(cx + 1, cy + 1, w - 2, h - 2, col); lrect(cx + 1, cy + 1, w - 2, 1, 'rgba(255,255,255,0.18)');
        lrect(cx + Math.floor(w / 2) - 2, cy + 2, 4, 1, '#1c2028'); lrect(cx + 2, cy + h - 3, 3, 1, '#e3e7eb');
      };
      crate(L + 2, 63, 15, 11, '#3e5a7a'); crate(L + 1, 57, 9, 7, '#4f6a8a');
      // the font's M is an H at this size: this one is drawn wide
      lrect(L + 17, 65, 11, 9, INK); lrect(L + 18, 66, 9, 7, '#b9c0c7'); lrect(L + 18, 66, 9, 1, '#d6dbe0'); lrect(L + 18, 67, 9, 5, '#f4f4ef');
      for (const [dx, dy] of [[0, 0], [4, 0], [0, 1], [1, 1], [3, 1], [4, 1], [0, 2], [2, 2], [4, 2], [0, 3], [4, 3], [0, 4], [4, 4]]) lrect(L + 18 + dx, 67 + dy, 1, 1, INK);
      text3(lx, '4', L + 24, 67, INK);
    },
  },
  // the milk carton burst on the floor (at `milk`): a white flood with the
  // carton flat in it
  milkPuddle: {
    spots: ['floor'],
    layer: 'floor',
    draw(x) {
      for (const [dx, dy, w] of [[-14, 0, 24], [-18, 1, 33], [-19, 2, 37], [-17, 3, 36], [-12, 4, 30], [-15, 5, 22], [-6, 6, 14]]) lrect(x + dx, 124 + dy, w, 1, 'rgba(250,250,244,0.92)');
      for (const [dx, dy] of [[-22, 2], [20, 1], [19, 4], [-20, 6], [10, 8]]) lrect(x + dx, 124 + dy, 1, 1, 'rgba(250,250,244,0.9)');
      lrect(x - 4, 125, 8, 4, INK); lrect(x - 3, 126, 6, 2, '#f1f1ea'); lrect(x - 3, 126, 2, 2, '#3b82c4'); lrect(x + 2, 124, 3, 2, INK);
    },
  },
  // the sprinklers went off: the kitchen under water from the fridge to the
  // door, drops still falling from the head in the ceiling, and the smart
  // plug charred black in the socket by the microwave, soot up the tiles
  flood: {
    spots: ['wet'],
    layer: 'floor',
    cover: true,
    draw(x, y, t) {
      lrect(8, 121, 282, 27, 'rgba(96,150,200,0.34)');
      for (let i = 0; i < 18; i++) { const sx = 14 + ((i * 97) % 262), sy = 123 + ((i * 7) % 23); lrect(sx + Math.round(Math.sin(t * 2 + i) * 2), sy, 4 + (i % 4), 1, 'rgba(220,238,255,0.55)'); }
      lrect(147, 44, 7, 2, INK); lrect(149, 46, 3, 1, '#9aa3ad');
      for (let i = 0; i < 4; i++) { const k = (t * 0.9 + i / 4) % 1; lrect(146 + i * 3, 47 + Math.round(k * 74), 1, 2, 'rgba(170,210,240,0.8)'); }
      lrect(191, 97, 8, 6, INK); lrect(192, 98, 6, 4, '#1f1a17'); lrect(193, 99, 2, 1, '#4a3a30');
      for (let r = 0; r < 10; r++) lrect(193 - Math.floor(r / 4), 87 + r, 4, 1, `rgba(30,26,24,${(0.15 + r * 0.05).toFixed(2)})`);
    },
  },
  // the water cooler with its front panel off, its pipes bare, the panel on
  // the floor and the technician's toolbox open beside it (at `cooler`)
  coolerOpen: {
    spots: ['front'],
    layer: 'floor',
    draw(x) {
      const L = x - 11;
      lrect(L + 1, 101, 13, 19, '#2a3039'); lrect(L + 3, 103, 9, 1, '#b87333'); lrect(L + 3, 103, 1, 12, '#b87333'); lrect(L + 11, 103, 1, 9, '#b87333');
      lrect(L + 5, 107, 5, 1, '#b87333'); lrect(L + 5, 111, 6, 1, '#b87333'); lrect(L + 4, 114, 7, 5, '#3e4555'); lrect(L + 5, 115, 2, 1, '#6d7680');
      lrect(L - 2, 124, 17, 4, INK); lrect(L - 1, 125, 15, 2, '#d9dde2'); lrect(L, 125, 13, 1, '#b9c0c7');
      lrect(L + 17, 121, 12, 7, INK); lrect(L + 18, 122, 10, 5, '#c0392b'); lrect(L + 18, 122, 10, 1, '#e0604f');
      lrect(L + 19, 119, 8, 3, INK); lrect(L + 20, 120, 6, 1, '#9aa3ad');
      lrect(L + 21, 117, 1, 3, '#9aa3ad'); lrect(L + 24, 118, 3, 1, '#e9c46a');
    },
  },
  // ---------- the kitchen's standing table (cof_table_1) ----------
  // Each answer leaves the table changed. A thing that `replaces` it draws
  // the table whole, and the IT floor leaves its own out (render/marks.js);
  // they stand at its left end (KTABLE, x 139), its feet on y 138.

  // screwed into the floor: a steel angle at the foot of each front leg, the
  // bolts in the screed; after Egon's go at it, the screed cracked from one
  // foot and his crowbar left lying, the table the winner
  screwedTable: {
    spots: ['table'],
    layer: 'floor',
    draw(x, y, t, m) {
      const Y = 138;
      for (const dx of [2, TABLE_W - 5]) {
        lrect(x + dx - 2, Y - 2, 7, 3, INK); lrect(x + dx - 1, Y - 1, 5, 1, '#9aa3ad');
        lrect(x + dx - 1, Y - 2, 1, 1, '#d6dbe0'); lrect(x + dx + 3, Y - 2, 1, 1, '#d6dbe0');
      }
      if (m.followed) {
        for (const [dx, dy] of [[21, 1], [22, 1], [23, 2], [25, 2], [26, 3], [27, 3], [29, 4], [24, 2], [16, 1], [15, 2], [13, 2]]) lrect(x + dx, Y + dy, 1, 1, '#3a3f46');
        lrect(x + 3, Y + 5, 20, 2, INK); lrect(x + 4, Y + 5, 18, 1, '#c0392b'); lrect(x + 1, Y + 3, 3, 3, INK); lrect(x + 2, Y + 4, 1, 1, '#c0392b');
      }
    },
  },
  // a beer mat under the short leg; after Kevin's fix, the table sawn down to
  // sixty centimetres, the three legs' ends on the floor beside it
  coasterTable: {
    spots: ['table'],
    layer: 'item',
    depth: 2.5,
    replaces: 'ktable',
    // the cake's table (render/marks.js tableTop): whole, or sawn to 9
    top: m => 138 - (m.followed ? 9 : TABLE_LEGS) - 4,
    draw(x, y, t, m) {
      const Y = 138, L = TABLE_LOOK;
      if (!m.followed) {
        standTable(x, Y);
        lrect(x + TABLE_W - 8, Y - 1, 9, 2, INK); lrect(x + TABLE_W - 7, Y - 1, 2, 1, '#e8d4a8'); lrect(x + TABLE_W - 2, Y - 1, 2, 1, '#e8d4a8');
        return;
      }
      standTable(x, Y, 9);
      for (const [dx, dy] of [[25, 0], [28, 2], [23, 3]]) { lrect(x + dx, Y + dy - 1, 10, 2, INK); lrect(x + dx + 1, Y + dy - 1, 8, 1, L.hi); }
      for (const [dx, dy] of [[3, 1], [6, 2], [10, 1], [14, 2], [17, 1], [33, 4]]) lrect(x + dx, Y + dy, 1, 1, '#d9b98a');
    },
  },
  // kicked in: the left legs still stand, the top hangs from them to the
  // floor, the right front leg snapped and lying; after Chantal has made art
  // of it, red-and-white tape round it on two posts and her sign in front
  // (the left post clear of the spill's puddle, cof_spill_1)
  wreckedTable: {
    spots: ['table'],
    layer: 'item',
    depth: 2.5,
    replaces: 'ktable',
    draw(x, y, t, m) {
      const Y = 138, L = TABLE_LOOK;
      lrect(x + 4, Y - 19, 3, 15, INK); lrect(x + 5, Y - 19, 1, 14, L.leg);
      lrect(x + 2, Y - 19, 3, 19, INK); lrect(x + 3, Y - 19, 1, 18, L.hi);
      for (let i = 0; i < 9; i++) lrect(x + 4 + i, Y - 7 + Math.round(i * 0.6), 2, 2, INK);
      lrect(x + 15, Y - 5, 3, 5, INK); lrect(x + 16, Y - 4, 1, 4, L.hi); lrect(x + 15, Y - 6, 1, 1, INK); lrect(x + 17, Y - 7, 1, 2, INK);
      for (let i = 0; i < 24; i++) { const yy = Y - 23 + Math.round(i * 0.78); lrect(x + i, yy, 1, 4, INK); if (i > 0 && i < 23) { lrect(x + i, yy + 1, 1, 2, L.top); lrect(x + i, yy + 3, 1, 1, L.edge); } }
      lrect(x + 24, Y - 1, 15, 2, INK); lrect(x + 25, Y - 1, 13, 1, L.hi); lrect(x + 38, Y - 2, 1, 1, INK);
      for (const [dx, dy] of [[20, 1], [27, 2], [12, 1], [31, 3]]) lrect(x + dx, Y + dy, 1, 1, '#9aa3ad');
      if (!m.followed) return;
      for (const px of [x - 2, x + 33]) { lrect(px, Y - 15, 3, 16, INK); lrect(px + 1, Y - 14, 1, 14, '#e9ecef'); lrect(px - 1, Y, 5, 2, INK); }
      for (let i = 0; i < 36; i += 4) lrect(x + i, Y - 13, 4, 2, i % 8 ? '#f4f4ef' : '#d93030');
      lrect(x + 6, Y - 8, 13, 9, INK); lrect(x + 7, Y - 7, 11, 7, '#f4f4ef');
      lrect(x + 8, Y - 6, 9, 1, '#3a3f46'); lrect(x + 8, Y - 4, 7, 1, '#3a3f46'); lrect(x + 8, Y - 2, 8, 1, '#3a3f46');
      lrect(x + 8, Y + 1, 2, 3, INK); lrect(x + 15, Y + 1, 2, 3, INK);
    },
  },

  // ---- Müller's desk (at `muellerSeat`, x 690). The desk runs from x 695
  // to 733, its top at y 117; the monitor stands at 703 to 722 (y 98 to 113),
  // the keyboard at 698 to 707, the radio at 724 to 732; the filing cabinet
  // right of it from 742 to 757, its top at y 92 with the binders on it.
  // Each scene takes its own part: the desk's left end (the sippy cup), the
  // keyboard (Sabine's banana and the stress ball's foam, one scene), the
  // desk in front of the monitor (the invoices), the cabinet's top (the
  // cake). The radio's top is the fire's (render/traces/sq_fire_1.js), the
  // cable hanging from the desk the marten's (path_patch_neu).

  // a banana laid across Müller's keyboard; drawn after the desk
  banana: {
    spots: ['keyboard'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const L = x + 9, T = y - 20;
      lrect(L + 2, T, 7, 1, INK); lrect(L, T + 1, 11, 2, INK); lrect(L + 1, T + 3, 9, 1, INK);
      lrect(L + 2, T + 1, 7, 1, '#f2d33a'); lrect(L + 1, T + 2, 8, 1, '#e0b92a'); lrect(L + 3, T + 1, 3, 1, '#fbe77a');
      lrect(L + 9, T + 1, 2, 1, '#5a4a2a'); lrect(L, T + 2, 1, 1, '#3a2f1a');
    },
  },
  // the stress ball squeezed until it burst: red foam over the keyboard and
  // the desk round it, and a scrap of its skin
  foamCrumbs: {
    spots: ['keyboard'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const T = y - 20;
      for (const [dx, dy, w, c] of [[9, 3, 2, '#d93030'], [12, 2, 1, '#e8664f'], [14, 4, 2, '#d93030'], [17, 3, 1, '#e8664f'], [10, 1, 1, '#e8664f'], [19, 4, 1, '#d93030'], [15, 1, 1, '#d93030'], [18, 2, 1, '#e8664f']]) lrect(x + dx, T + dy, w, 1, c);
      lrect(x + 12, T + 4, 3, 1, '#a52a2a'); lrect(x + 13, T + 3, 1, 1, '#a52a2a');
    },
  },
  // the boss's parcel unpacked on the desk's left end: a child's sippy cup,
  // blue with a yellow lid, the one Müller holds in a scene (its pink
  // handles left off: the corner of the desk has room for the cup alone)
  sippyCup: {
    spots: ['deskLeft'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const L = x + 3, B = y - 16;
      lrect(L + 1, B - 5, 5, 6, INK); lrect(L + 2, B - 4, 3, 4, '#5aa9ff'); lrect(L + 2, B - 4, 3, 1, '#f2c230'); lrect(L + 3, B - 7, 1, 2, INK);
    },
  },
  // the invoices the boss left for the coffee: a pile in front of the
  // monitor, half the screen behind it, his post-it on the front
  invoicePile: {
    spots: ['monitor'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const L = x + 21, B = y - 16;
      lrect(L - 1, B - 18, 14, 19, INK); lrect(L, B - 17, 12, 17, '#f4f4ef');
      for (let r = 0; r < 8; r++) lrect(L + (r % 3 === 1 ? 1 : 0), B - 15 + r * 2, 11, 1, r % 2 ? '#c9ccd0' : '#dde0e3');
      lrect(L + 1, B - 19, 10, 1, INK); lrect(L + 2, B - 18, 8, 1, '#f4f4ef');
      lrect(L + 3, B - 13, 5, 4, '#f5e663'); lrect(L + 4, B - 12, 3, 1, '#3b5bdb'); lrect(L + 4, B - 10, 2, 1, '#3b5bdb');
    },
  },
  // the whole Black Forest cake carried off the side table, on top of the
  // filing cabinet: cream, three cherries, chocolate below, on its platter
  cakeStolen: {
    spots: ['cabinet'],
    layer: 'wall',
    draw(x) {
      const L = x + 51;
      lrect(L, 91, 17, 1, '#d6dbe0'); lrect(L, 92, 17, 1, '#9aa3ad');
      lrect(L + 2, 85, 13, 6, INK); lrect(L + 3, 86, 11, 4, '#5a3220'); lrect(L + 3, 88, 11, 1, '#e8dccb');
      lrect(L + 2, 83, 13, 2, '#f4efe6'); for (const d of [3, 7, 11]) lrect(L + d, 82, 2, 1, '#c0392b');
      lrect(L + 5, 87, 1, 1, '#3a2414'); lrect(L + 10, 89, 1, 1, '#3a2414');
    },
  },
  // Frau Elster's tearful note on the kitchen's wall by its doorway (at
  // `kdoor`; the pillar right of it is the lift's): who stole her chocolate,
  // in blue ink run where it got wet
  tearNote: {
    spots: ['note'],
    layer: 'wall',
    draw(x) {
      const L = x - 10;
      lrect(L, 81, 12, 13, INK); lrect(L + 1, 82, 10, 11, '#f4f4ef');
      for (const [dy, w] of [[2, 8], [4, 6], [6, 8], [8, 5]]) lrect(L + 2, 82 + dy, w, 1, '#3b5bdb');
      lrect(L + 3, 87, 2, 2, 'rgba(110,150,220,0.7)'); lrect(L + 7, 89, 2, 2, 'rgba(110,150,220,0.7)'); lrect(L + 8, 91, 1, 1, 'rgba(110,150,220,0.7)');
      lrect(L + 4, 80, 4, 2, 'rgba(230,232,220,0.85)');
    },
  },
  // Bernd's sugar stand in the corridor (at `ctrB`, where his scene is
  // staged): a moving box in front of the stairwell door, sugar sachets
  // heaped on it and the calculator he prices them with. Left of it, down to
  // x 469, the open water cooler of `path_worker_steal`.
  sugarStand: {
    spots: ['stand'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y) {
      const L = x + 31, B = y + 2;
      lrect(L, B - 12, 19, 13, INK); lrect(L + 1, B - 11, 17, 11, '#c89b5e'); lrect(L + 1, B - 8, 17, 1, '#a87d45'); lrect(L + 8, B - 11, 3, 4, '#ddc89a');
      for (const [dx, dy] of [[1, -15], [4, -15], [7, -15], [2, -17], [5, -17], [3, -19]]) { lrect(L + dx, B + dy, 3, 2, '#f4f4ef'); lrect(L + dx, B + dy + 1, 3, 1, '#7d9cc7'); }
      lrect(L + 11, B - 18, 6, 6, INK); lrect(L + 12, B - 17, 4, 1, '#9fd39a'); lrect(L + 12, B - 15, 1, 1, '#c9cfd6'); lrect(L + 14, B - 15, 1, 1, '#c9cfd6'); lrect(L + 12, B - 14, 1, 1, '#c9cfd6'); lrect(L + 14, B - 14, 1, 1, '#c9cfd6');
      lrect(L + 3, B - 5, 7, 1, '#2d5bd0'); lrect(L + 10, B - 5, 1, 1, INK);
    },
  },
  // ---- the side quests on the IT floor ----
  // Phoenix's post-it on Müller's monitor, the morning after the booking was
  // cancelled: on the screen's top left, the invoices keep its right
  phoenixNote: {
    spots: ['screen'],
    layer: 'item',
    depth: 0.6,
    // (on a screen that has been taken away nothing is stuck)
    yields: ['noMonitor'],
    draw(x, y) {
      const L = x + 14, T = y - 32;
      lrect(L, T, 6, 6, '#f5e663'); lrect(L, T + 5, 6, 1, '#d8c64a');
      lrect(L + 1, T + 1, 4, 1, INK); lrect(L + 1, T + 3, 3, 1, INK); lrect(L + 4, T + 4, 1, 1, INK);
    },
  },
  // the merger with the remainder-stock ramp: an inflatable flamingo and a
  // pallet of tinned sausage inside the IT door, under the whiteboard
  mergerJunk: {
    spots: ['floor'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y) {
      const B = y + 4, P = x - 12, F = x + 14;
      lrect(P, B - 3, 23, 3, INK); lrect(P + 1, B - 2, 21, 1, '#b08850'); for (const d of [1, 10, 19]) lrect(P + d, B - 1, 3, 1, '#8a6a3c');
      for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) {
        const cx = P + 1 + i * 4 + (r ? 1 : 0), cy = B - 8 - r * 5;
        if (r && i === 4) continue;
        lrect(cx, cy, 4, 5, INK); lrect(cx + 1, cy + 1, 2, 3, '#c9cfd6'); lrect(cx + 1, cy + 2, 2, 1, '#c0392b');
      }
      lrect(F + 2, B - 1, 1, 1, INK); lrect(F + 6, B - 1, 1, 1, INK); lrect(F + 3, B - 10, 1, 9, '#d9739f'); lrect(F + 5, B - 10, 1, 9, '#d9739f');
      lrect(F - 1, B - 18, 13, 9, INK); lrect(F, B - 17, 11, 7, '#f49ac8'); lrect(F + 1, B - 16, 5, 2, '#fbc4df'); lrect(F + 7, B - 12, 4, 2, '#d9739f');
      lrect(F + 8, B - 27, 4, 10, INK); lrect(F + 9, B - 26, 2, 9, '#f49ac8');
      lrect(F + 8, B - 30, 6, 4, INK); lrect(F + 9, B - 29, 4, 2, '#f49ac8'); lrect(F + 10, B - 29, 1, 1, INK);
      lrect(F + 13, B - 28, 3, 3, INK); lrect(F + 14, B - 27, 1, 1, '#f4f4ef');
    },
  },
  // what came of the parcel taped shut, in the corner by the filing
  // cabinet (left of it, x 735 to 744, the local printer of
  // render/traces/sq_printer_jam_1.js; right of it from 764 the fan): the glass trackpads thrown at the wall, or the fifty mouse
  // pads that smell of burnt tyres (one scene, one spot)
  glassHeap: {
    spots: ['corner'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const L = x + 56, B = y + 3;
      lrect(L + 2, B - 3, 15, 3, '#b8c7cf'); lrect(L + 5, B - 5, 9, 2, '#cfdde4'); lrect(L + 8, B - 6, 3, 1, '#e6f1f6');
      for (const [dx, dy, w, c] of [[3, -2, 2, '#f4fbff'], [9, -4, 1, '#ffffff'], [13, -2, 2, '#f4fbff'], [6, -3, 1, '#8aa0ab'], [11, -1, 3, '#8aa0ab'], [0, -1, 2, '#cfdde4'], [17, -1, 2, '#cfdde4']]) lrect(L + dx, B + dy, w, 1, c);
      lrect(L + 4, B - 4, 3, 2, '#2f7a3a'); lrect(L + 5, B - 4, 1, 1, '#d4b24a'); lrect(L + 12, B - 5, 4, 1, INK); lrect(L + 14, B - 4, 1, 2, '#7a8592');
    },
  },
  stinkBox: {
    spots: ['corner'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y, t) {
      const L = x + 56, B = y + 3;
      lrect(L + 1, B - 9, 16, 9, INK); lrect(L + 2, B - 8, 14, 7, '#c89b5e'); lrect(L + 2, B - 5, 14, 1, '#a87d45');
      lrect(L, B - 11, 5, 3, INK); lrect(L + 1, B - 10, 3, 1, '#d6ad70'); lrect(L + 13, B - 11, 5, 3, INK); lrect(L + 14, B - 10, 3, 1, '#d6ad70');
      for (let i = 0; i < 4; i++) lrect(L + 5, B - 9 - i, 8, 1, i % 2 ? '#2b2b2b' : '#e04f8a');
      const w = Math.floor(t * 3) % 2;
      for (const sx of [5, 9, 13]) for (let k = 0; k < 3; k++) lrect(L + sx + ((k + w + sx) % 2), B - 16 - k * 2, 1, 1, '#8fae4a');
    },
  },
  // the toner cartridge pierced with a house key, trickling black behind
  // Müller from his desk out to the corridor, along the floor's front edge
  // (y 138 and 139: Bernd's stand and the flamingo's pallet end above it)
  tonerTrail: {
    spots: ['trail'],
    layer: 'floor',
    draw(x, y) {
      for (let px = x - 82; px < x + 154; px += 3) {
        const k = (px * 7) % 11;
        if (k > 7) continue;
        lrect(px, y + 18 + (k % 2), k < 3 ? 2 : 1, 1, k < 5 ? '#1c1c1f' : '#45474d');
      }
    },
  },
  // the empty magenta cartridge Müller left standing by the corridor's
  // printers, left of the new copier still in its box (render/traces/
  // sq_kopierer_karton.js, x 360 to 385, down to the floor's edge); in its
  // follow-up somebody has trodden it flat and the magenta runs along the
  // corridor towards the lift and the kitchen
  magentaCartridge: {
    spots: ['cartridge'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y, t, m) {
      const L = x - 63, B = y + 16;
      if (!m?.followed) {
        lrect(L, B - 10, 6, 10, INK); lrect(L + 1, B - 9, 4, 8, '#7a8592'); lrect(L + 1, B - 7, 4, 3, '#d6338a'); lrect(L + 2, B - 10, 2, 1, '#c9cfd6');
        return;
      }
      lrect(L - 3, B - 5, 10, 5, INK); lrect(L - 2, B - 4, 8, 3, '#7a8592'); lrect(L + 1, B - 4, 3, 3, '#d6338a'); lrect(L - 2, B - 2, 3, 1, '#5a6470');
      for (const [dx, dy] of [[-5, -1], [-6, 0], [7, -1], [8, 0], [-4, -6]]) lrect(L + dx, B + dy, 2, 1, '#e36aa8');
      for (let i = 0; i < 6; i++) {
        const fx = L - 10 - i * 7, fy = B - 3 + (i % 2) * 2, c = i < 2 ? '#d6338a' : i < 4 ? '#e36aa8' : '#efa6cb';
        lrect(fx, fy, 3, 1, c); lrect(fx + 1, fy - 1, 1, 1, c);
      }
    },
  },
  // ---- the side quests on the other floors ----
  // the thermostat taped over: a slab of duct tape across both dials of the
  // server room's cooling unit (art/furniture.js coolingDials, x 734 to 750)
  thermoTape: {
    spots: ['dials'],
    layer: 'wall',
    draw(x, y) {
      const L = x - 10, T = y - 29;
      lrect(L, T, 22, 8, '#8d939b'); lrect(L + 1, T + 1, 20, 6, '#b9bec6'); lrect(L + 2, T + 2, 17, 1, '#d4d8de');
      for (const d of [4, 9, 15]) lrect(L + d, T + 1, 1, 6, '#a3a9b1');
      lrect(L - 1, T + 2, 1, 2, '#b9bec6'); lrect(L + 22, T + 4, 1, 3, '#b9bec6');
    },
  },
  // the archive's shelf dowelled into the fire wall: drill dust fanned out
  // on the floor at its foot (the right one of the two, x 812 to 864)
  drillDust: {
    spots: ['shelfFoot'],
    layer: 'floor',
    draw(x, y) {
      const L = x - 4, B = y - 2;
      lrect(L, B, 26, 1, '#c9c5bb'); lrect(L + 3, B + 1, 19, 1, '#d6d2c8'); lrect(L + 7, B + 2, 10, 1, '#c9c5bb');
      for (const [dx, dy] of [[-3, 1], [28, 0], [24, 2], [1, 3], [12, 4], [30, 2]]) lrect(L + dx, B + dy, 1, 1, '#bdb8ad');
      lrect(L + 10, B - 1, 5, 1, '#e4e0d4');
    },
  },
  // the post-it on the shelf's upright, 'VORSICHT! EINSTURZGEFAHR!'; in its
  // follow-up the TÜV has crossed the shelf out with red tape (the right one
  // of the two, art/floors.js: x 812 to 848, top at y 52)
  shelfWarning: {
    spots: ['shelfFront'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x - 8, T = y - 56;
      lrect(L, T, 7, 7, '#f5e663'); lrect(L, T + 6, 7, 1, '#d8c64a'); lrect(L + 3, T + 1, 1, 3, '#c0392b'); lrect(L + 3, T + 5, 1, 1, '#c0392b');
      if (!m?.followed) return;
      for (let i = 0; i <= 33; i++) {
        const c = Math.floor(i / 4) % 2 ? '#f4f4ef' : '#d94141', dy = Math.round(i * 60 / 33);
        lrect(L + 1 + i, T - 12 + dy, 2, 2, c); lrect(L + 34 - i, T - 12 + dy, 2, 2, c);
      }
    },
  },
  // the shelf lashed to the heating pipe under the ceiling with a dozen
  // cable ties, linked three to a chain because the pipe is out of reach:
  // the basement's brown pipe runs at y 35 (art/furniture.js ceiling), the
  // shelf's top is at y 52
  shelfTies: {
    spots: ['shelfTop'],
    layer: 'wall',
    draw(x, y) {
      for (const cx of [x - 6, x + 3, x + 13, x + 24]) for (let k = 0; k < 3; k++) {
        const ty = y - 89 + k * 6;
        lrect(cx, ty, 1, 6, '#e9ecef'); lrect(cx - 1, ty + 5, 3, 1, '#c9cfd6');
      }
    },
  },
  // the meeting room cordoned off for the biogas leak that was the onion
  // mett: two posts, red and white tape across the corridor, a warning sign
  bioCordon: {
    spots: ['cordon'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y) {
      const B = y, P1 = x - 70, P2 = x - 40;
      for (const px of [P1, P2]) { lrect(px - 2, B - 2, 6, 2, INK); lrect(px, B - 22, 2, 20, INK); for (let k = 0; k < 20; k += 5) lrect(px, B - 22 + k, 2, 3, k % 10 ? '#f4f4ef' : '#d94141'); }
      for (let i = 0; i <= P2 - P1; i += 2) lrect(P1 + i, B - 19 + Math.round(Math.sin(i / (P2 - P1) * Math.PI) * 2), 2, 1, Math.floor(i / 4) % 2 ? '#f4f4ef' : '#d94141');
      const S = (P1 + P2) / 2 - 4;
      lrect(S, B - 16, 9, 8, INK); lrect(S + 1, B - 15, 7, 6, '#f2c230'); lrect(S + 4, B - 14, 1, 3, INK); lrect(S + 4, B - 10, 1, 1, INK);
    },
  },
  // the shredder that coughed its fifty litres back into the room: snippets
  // ankle-deep in front of the old copier, while the scene is open
  shredSnow: {
    spots: ['floor'],
    layer: 'item',
    depth: 0.6,
    draw(x, y) {
      const L = x - 36, B = y + 14;
      for (let i = 0; i < 30; i++) {
        const w = 4 + ((i * 5) % 7), dy = Math.round(Math.sin(i / 29 * Math.PI) * 5);
        lrect(L + 4 + i * 2, B - dy - 1, w > 8 ? 3 : 2, dy + 1, i % 3 ? '#f4f4ef' : '#e2e4e8');
      }
      for (let i = 0; i < 46; i++) {
        const px = L + 3 + ((i * 37) % 81), py = B - 14 + ((i * 11) % 16);
        lrect(px, py, (i % 4) ? 1 : 2, 1, ['#f4f4ef', '#e9ecef', '#f5e663', '#cfe0f0'][i % 4]);
      }
    },
  },
  // the courier's bag left on the reception counter; by its follow-up it has
  // stood in the sun for hours, the grease through the paper, and it smells
  pastramiBag: {
    spots: ['counter'],
    layer: 'item',
    depth: 0.6,
    draw(x, y, t, m) {
      const L = x - 26, B = y - 22;
      lrect(L, B - 10, 9, 10, INK); lrect(L + 1, B - 9, 7, 9, '#d6b98a'); lrect(L + 1, B - 9, 7, 1, '#c4a472'); lrect(L + 2, B - 11, 5, 1, INK);
      if (!m?.followed) return;
      lrect(L + 2, B - 5, 3, 3, '#b38a4e'); lrect(L + 5, B - 3, 2, 2, '#b38a4e');
      const w = Math.floor(t * 3) % 2;
      for (const sx of [1, 4, 7]) for (let k = 0; k < 3; k++) lrect(L + sx + ((k + w + sx) % 2), B - 15 - k * 2, 1, 1, '#8fae4a');
    },
  },
  // Egon's red site heater, put in the hall instead of mending the door
  siteHeater: {
    spots: ['floor'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y, t) {
      const L = x - 10, B = y + 10;
      lrect(L, B - 14, 18, 12, INK); lrect(L + 1, B - 13, 16, 10, '#c0392b'); lrect(L + 1, B - 13, 16, 2, '#d9584a');
      lrect(L + 3, B - 10, 9, 6, '#2a2a2a'); const g = 0.5 + Math.sin(t * 9) * 0.5;
      for (let k = 0; k < 3; k++) lrect(L + 4, B - 9 + k * 2, 7, 1, g > 0.5 ? '#ff8a3c' : '#e5642a');
      lrect(L + 13, B - 10, 3, 2, '#2a2a2a'); lrect(L + 14, B - 7, 1, 1, '#5dff8a');
      lrect(L + 2, B - 2, 3, 2, INK); lrect(L + 13, B - 2, 3, 2, INK);
      lrect(L - 1, B - 16, 20, 2, INK); lrect(L + 1, B - 15, 16, 1, '#7d848f');
      for (let i = 0; i < 10; i++) lrect(L + 18 + i, B - 1, 1, 1, '#1c1c1f');
    },
  },
  // ---- the side quests, third group ----
  // the cake tray the sales floor has stripped while Chantal was talking
  // calories: on the kitchen table, cream and sprinkles stuck to it, until
  // the hunger brings Müller back to it (the table's top through
  // render/marks.js tableTop: none on a table kicked in)
  cakeTrayEmpty: {
    spots: ['tray'],
    layer: 'item',
    depth: 0.7,
    draw() {
      const top = hooks.tableTop?.();
      if (top == null) return;
      const L = 141, T = top - 2;
      lrect(L, T, 19, 2, INK); lrect(L + 1, T, 17, 1, '#b9bec6'); lrect(L - 1, T - 1, 2, 1, INK); lrect(L + 18, T - 1, 2, 1, INK);
      for (const [dx, w] of [[3, 3], [9, 2], [14, 2]]) lrect(L + dx, T - 1, w, 1, '#f4efe1');
      for (const [dx, c] of [[2, '#5a3a20'], [7, '#5a3a20'], [12, '#d94141'], [16, '#5a3a20'], [6, '#f2c230']]) lrect(L + dx, T - 1, 1, 1, c);
    },
  },
  // the measuring cable along the corridor's wall, taped down so it does not
  // move a millimetre: silver tape from the lift to the stairs' side, the
  // yellow cable showing at both ends (left of the copier's box and of the
  // magenta cartridge, art/things.js magentaCartridge)
  wallCableTape: {
    spots: ['wallFoot'],
    layer: 'floor',
    draw(x, y) {
      const L = x - 66, T = y - 9;
      lrect(L - 5, T + 1, 5, 1, '#f2c230'); lrect(L + 50, T + 1, 4, 1, '#f2c230');
      lrect(L, T, 50, 3, '#9aa0a8'); lrect(L, T, 50, 1, '#c9cfd6');
      for (let d = 6; d < 50; d += 9) lrect(L + d, T, 1, 3, '#b9bec6');
    },
  },
  // the boss's son's Paw Patrol stickers on the chair Müller saved and taped:
  // on its back and the seat's edge, for as long as it is his chair
  pawStickers: {
    spots: ['chairBack'],
    layer: 'item',
    depth: -0.3,
    // (on the chair that was taken, while another stands in its place)
    yields: ['woodChair', 'poshChair'],
    draw(x, y) {
      const L = x - 7, T = y - 22;
      lrect(L, T + 1, 2, 2, '#2f6fd0'); lrect(L, T + 1, 1, 1, '#d94141');
      lrect(L + 1, T + 5, 2, 2, '#d94141'); lrect(L + 2, T + 5, 1, 1, '#f2c230');
      lrect(L, T + 9, 2, 2, '#f2c230'); lrect(L + 1, T + 10, 1, 1, '#2f6fd0');
      lrect(L + 5, T + 12, 2, 1, '#3fae5a'); lrect(L + 9, T + 12, 1, 1, '#d94141');
    },
  },
  // the cables under Müller's desk, screwed and tied into one bundle along
  // the desk's underside and down beside its left leg (art: render/live.js
  // drawDesk, legs at x 697 and 728, the top's underside at y 121; the
  // gnawed cable of path_patch_neu hangs at x 718 to 726)
  cableOrder: {
    spots: ['underDesk'],
    layer: 'item',
    depth: 0.4,
    draw(x, y) {
      const L = x + 12, T = y - 10;
      lrect(L, T, 14, 2, '#1c1c1f'); lrect(L, T + 1, 14, 1, '#4a5263');
      lrect(L, T + 2, 2, 6, '#1c1c1f'); lrect(L + 1, T + 2, 1, 6, '#4a5263');
      for (let d = 3; d < 14; d += 4) lrect(L + d, T, 1, 2, '#e9ecef');
      for (const dy of [3, 6]) lrect(L, T + dy, 2, 1, '#e9ecef');
      lrect(L + 14, T, 1, 2, '#8a929c');
    },
  },
  // the extinguisher emptied on the smouldering bin: the IT office in
  // powder from the whiteboard to the window, the air hazy, the floor white,
  // the desks and the cabinet dusted, until the boss comes in sneezing
  officePowder: {
    spots: ['dust'],
    layer: 'floor',
    cover: true,
    draw() {
      // the cloud thins out towards both ends, ten pixels a step
      const cloud = (y, h, a) => {
        lrect(592, y, 196, h, `rgba(250,250,246,${a})`);
        for (let k = 0; k < 4; k++) { const b = `rgba(250,250,246,${(a * (k + 1) / 5).toFixed(3)})`; lrect(552 + k * 10, y, 10, h, b); lrect(818 - k * 10, y, 10, h, b); }
      };
      cloud(44, 77, 0.14); cloud(121, 19, 0.55);
      for (let i = 0; i < 30; i++) lrect(556 + i * 9 + (i * 7) % 5, 122 + (i * 5) % 17, 3 + (i * 3) % 4, 1, 'rgba(255,255,252,0.85)');
      for (const [x0, w, y0] of [[605, 38, 116], [695, 38, 116], [742, 16, 91], [613, 20, 95], [703, 20, 97]]) lrect(x0, y0, w, 1, 'rgba(250,250,246,0.9)');
      for (const [dx, dy] of [[640, 125], [660, 131], [672, 127], [735, 129], [752, 134], [690, 137]]) lrect(dx, dy, 6, 2, '#fbfbf7');
    },
  },
  // the toaster in office 312 under ten kilos of extinguisher powder, half
  // the desk with it and the carpet in front, until Egon finds it
  toasterPowder: {
    spots: ['deskTop'],
    layer: 'item',
    depth: 0.7,
    draw(x, y) {
      const D = x, T = y - 15;
      lrect(D + 27, T - 7, 14, 7, '#f4f4ef'); lrect(D + 29, T - 9, 9, 2, '#fbfbf7'); lrect(D + 31, T - 10, 5, 1, '#fbfbf7'); lrect(D + 27, T - 1, 14, 1, '#d9dcd6');
      lrect(D + 22, T - 1, 19, 1, '#f4f4ef'); lrect(D + 14, T - 19, 18, 1, 'rgba(250,250,246,0.9)');
      for (const [dx, h] of [[24, 3], [30, 5], [36, 2], [40, 4]]) lrect(D + dx, T + 3, 1, h, 'rgba(250,250,246,0.8)');
      lrect(D + 8, y + 1, 44, 6, 'rgba(250,250,246,0.6)'); lrect(D + 18, y + 2, 24, 3, '#f4f4ef');
      for (let i = 0; i < 14; i++) lrect(D + 2 + i * 5, y - 1 + (i * 3) % 9, 2, 1, '#fbfbf7');
    },
  },
  // ---- reputation and calls ----
  // Egon's yellow wet-floor sign before the IT office, for good, with a
  // stick figure on it falling on its nose that looks like Müller (in front
  // of the door, right of the ficus, whose floor is sq_plant_1's; the toner
  // trail runs below it at y 138)
  slipSign: {
    spots: ['sign'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y) {
      const L = x - 8, B = y + 16;
      lrect(L, B - 15, 10, 15, INK); lrect(L + 1, B - 14, 8, 13, '#f2c230'); lrect(L + 3, B - 16, 4, 1, INK);
      lrect(L - 1, B - 1, 2, 1, INK); lrect(L + 9, B - 1, 2, 1, INK);
      lrect(L + 5, B - 12, 2, 2, INK); lrect(L + 4, B - 10, 2, 1, INK); lrect(L + 3, B - 9, 2, 1, INK);
      lrect(L + 2, B - 8, 1, 2, INK); lrect(L + 5, B - 9, 2, 1, INK); lrect(L + 6, B - 8, 1, 2, INK);
      lrect(L + 2, B - 5, 6, 1, INK); lrect(L + 2, B - 3, 6, 1, '#c0392b');
    },
  },
  // Kevin's three monitors: two more beside his own, Fortnite on them, the
  // HDMI cable from Müller's second screen in one of them (behind his chair)
  kevinMonitors: {
    spots: ['monitors'],
    layer: 'item',
    depth: -0.7,
    draw(x, y, t) {
      for (const [L, c] of [[x + 1, '#3fae5a'], [x + 34, '#e5642a']]) {
        lrect(L, y - 30, 12, 10, INK); lrect(L + 1, y - 29, 10, 8, '#24324a');
        lrect(L + 1, y - 23, 10, 2, '#3f8a4a'); lrect(L + 2, y - 25, 2, 2, c); lrect(L + 5 + (Math.floor(t * 4) % 4), y - 27, 2, 2, '#f2c230');
        lrect(L + 5, y - 20, 2, 4, '#3b4250'); lrect(L + 3, y - 16, 6, 1, '#3b4250');
      }
    },
  },
  // Kevin's petition on the corridor's noticeboard, 'Müller muss weg', and
  // under it the names of most of the house (many thought it was for free
  // beer); while its scene is open, for Müller tears it down, Kevin takes it
  // down, or they nearly come to blows over it (art/rooms.js: the board at
  // x 362 to 393, y 70 to 92)
  petitionNote: {
    spots: ['pinned'],
    layer: 'wall',
    draw(x, y) {
      const L = x - 6, T = y - 47;
      lrect(L + 1, T + 1, 10, 13, '#c9cfd6'); lrect(L, T, 10, 13, '#fbfbf7');
      lrect(L + 1, T + 1, 8, 1, '#c0392b'); lrect(L + 1, T + 3, 6, 1, '#c0392b');
      for (let i = 0; i < 4; i++) lrect(L + 1 + (i % 2), T + 5 + i * 2, 7 - (i % 3), 1, '#2f5f9e');
      lrect(L + 4, T - 1, 1, 1, '#d94141');
    },
  },
  // three treadmills in the server room, belts running: the boss's agile
  // programming, for the rest of that day. In front of the cooling unit,
  // x 690 to 757 from y 124 down: the floor before the racks is the server
  // pool's (the jack, the hammered disk, the audit's extinguisher)
  treadmills: {
    spots: ['treadmills'],
    layer: 'item',
    stands: true,
    depth: 0.6,
    draw(x, y, t) {
      const B = y + 15, run = Math.floor(t * 12);
      for (const L of [x - 52, x - 29, x - 6]) {
        lrect(L, B - 3, 20, 3, INK); lrect(L + 1, B - 2, 18, 1, '#3b4250');
        for (let k = 0; k < 18; k += 4) lrect(L + 1 + ((k + run) % 18), B - 2, 1, 1, '#5c6474');
        lrect(L + 17, B - 12, 2, 9, INK); lrect(L + 11, B - 10, 7, 1, INK);
        lrect(L + 14, B - 15, 7, 4, INK); lrect(L + 15, B - 14, 5, 2, '#2a3039'); lrect(L + 16, B - 14, 2, 1, '#5dff8a');
      }
    },
  },
  // Chantal's revenge: fine pink glitter over Müller's desk, his chair and
  // the floor round his desk (the keyboard's row is the foam crumbs' of
  // path_chewing_ball). It never goes away entirely, so it stays
  glitterDesk: {
    spots: ['glitter'],
    layer: 'item',
    depth: 0.6,
    // (on the seat too, which is another chair for a day: sq_furniture_1)
    yields: ['woodChair', 'poshChair'],
    draw(x, y, t) {
      const tw = Math.floor(t * 3);
      const at = [[8, -14], [13, -13], [19, -14], [26, -13], [36, -14], [39, -13], [-5, -11], [-2, -11], [1, -11], [-6, -3], [0, -3],
        [-12, 2], [-7, 4], [-1, 3], [4, 5], [9, 2], [15, 4], [21, 3], [28, 5], [34, 2], [40, 4], [46, 3]];
      at.forEach(([dx, dy], i) => lrect(x + dx, y + dy, 1, 1, (i + tw) % 5 ? '#f49ac8' : '#ffe6f4'));
    },
  },
  // the boss's 'Hang in there' cat, stuck on the wall above the filing
  // cabinet while its scene is open: Müller tears it down in one answer,
  // and the cabinet's top holds the stolen cake (cakeStolen, y 82 to 92)
  catPoster: {
    spots: ['poster'],
    layer: 'wall',
    draw(x) {
      const L = x + 43, T = 58;
      lrect(L, T, 17, 22, INK); lrect(L + 1, T + 1, 15, 20, '#f4f4ef'); lrect(L + 2, T + 2, 13, 13, '#9fc6e0');
      lrect(L + 2, T + 4, 13, 1, '#6b5038'); lrect(L + 11, T + 3, 2, 1, '#3f8a4a');
      lrect(L + 6, T + 5, 1, 3, '#e5a050'); lrect(L + 9, T + 5, 1, 3, '#e5a050');
      lrect(L + 5, T + 8, 6, 4, '#e5a050'); lrect(L + 6, T + 12, 4, 2, '#e5a050'); lrect(L + 7, T + 12, 1, 1, INK); lrect(L + 9, T + 12, 1, 1, INK);
      lrect(L + 11, T + 10, 1, 3, '#e5a050');
      lrect(L + 3, T + 16, 11, 1, INK); lrect(L + 4, T + 18, 9, 1, INK);
    },
  },
  // five thousand pages of server logs on Frau Elster's desk and the floor
  // beside it, until she has read them all (og1, her desk from x 669 to 707)
  logStacks: {
    spots: ['stacks'],
    layer: 'item',
    stands: true,
    depth: 0.7,
    draw(x, y) {
      const stack = (L, B, w, h) => {
        lrect(L, B - h, w, h, INK); lrect(L + 1, B - h + 1, w - 2, h - 1, '#f4f4ef');
        for (let k = B - h + 3; k < B; k += 3) lrect(L + 1, k, w - 2, 1, '#c9cfd6');
      };
      stack(x + 6, y - 15, 8, 16); stack(x + 34, y - 15, 9, 20);
      stack(x - 20, y, 10, 22); stack(x + 46, y, 11, 14); stack(x + 58, y, 9, 8);
    },
  },
  // ---- stage pieces of their own (their openings: traces/lines/scenes.js) ----
  // the sick colleague's sit-stand desk, going up by itself: the keyboard at
  // chest height already, the motor humming (a pixel's shake), arrows up
  riserGoing: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.5,
    replaces: 'sitStandDesk',
    draw(x, y, t) {
      const lift = 9 + (Math.floor(t * 10) % 2), T = sitStandDesk(x, y, lift); deskPhone(x, y - lift);
      deskScreen(x, T); lrect(x + 7, T - 1, 9, 1, '#d6dadd');
      if (Math.floor(t * 3) % 2) for (const L of [x + 2, x + 46]) { lrect(L, T + 8, 1, 1, INK); lrect(L - 1, T + 9, 3, 1, INK); }
    },
  },
  // path_desk_unplug: stopped at 1.80 m with the plug pulled, Müller's
  // laptop up there out of reach, the cable and its plug on the floor
  // between the legs (the old copier's snow lies right of it); in its
  // follow-up pulled down with a cable, or given up on with a red note
  riserHigh: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.5,
    replaces: 'sitStandDesk',
    draw(x, y, t, m) {
      const T = sitStandDesk(x, y, 22); deskPhone(x, y - 22);
      deskScreen(x, T);
      if (m?.how !== 1) { lrect(x + 33, T - 2, 10, 2, INK); lrect(x + 34, T - 2, 8, 1, '#9aa3ad'); }
      if (m?.how === 2) { lrect(x + 13, T + 3, 15, 8, INK); lrect(x + 14, T + 4, 13, 6, '#f4f4ef'); lrect(x + 16, T + 5, 9, 1, '#c0392b'); lrect(x + 16, T + 7, 6, 1, '#c0392b'); }
      lrect(x + 11, y - 3, 1, 2, INK); lrect(x + 12, y - 1, 8, 1, INK); lrect(x + 20, y - 2, 3, 2, '#e9ecef'); lrect(x + 23, y - 2, 1, 1, '#9aa3ad');
    },
  },
  // path_desk_sit: right under the ceiling, the legs at full stretch. From
  // its follow-up on Kevin's gaming PC is up there ('The Tower'), its fans
  // running through the colours, with the ladder he came up by against the
  // front edge (taken away in one answer) and paper balls on the floor below
  riserCeiling: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.5,
    replaces: 'sitStandDesk',
    draw(x, y, t, m) {
      const T = sitStandDesk(x, y, 51); deskPhone(x, y - 51);
      if (!m?.followed) { deskScreen(x, T); return; }
      const ladder = m.how !== 0;
      lrect(x + 26, T - 15, 10, 15, INK); lrect(x + 27, T - 14, 8, 13, '#1c1f26');
      const rgb = ['#d94141', '#f2c230', '#3fae5a', '#3b82c4', '#a05cd0'];
      for (let k = 0; k < 3; k++) lrect(x + 29, T - 12 + k * 4, 4, 2, rgb[(Math.floor(t * 4) + k) % 5]);
      lrect(x + 10, T - 9, 12, 9, INK); lrect(x + 11, T - 8, 10, 7, '#2f5f9e');
      if (ladder) {
        for (const L of [x + 16, x + 23]) lrect(L, T + 3, 1, y - T - 3, '#9aa3ad');
        for (let r = T + 8; r < y; r += 7) lrect(x + 16, r, 8, 1, '#9aa3ad');
      }
      for (const [dx, dy] of [[-10, -2], [2, -2], [28, -2]]) lrect(x + dx, y + dy, 2, 2, '#f4f4ef');
    },
  },
  // path_desk_heavy: stuck halfway, the Windows 95 manual jammed against
  // the panel's 'down' key; from its follow-up on melted into it, the
  // plastic run down in drips, and declared art with a little plate, or
  // wound with tape so that nobody sees it
  riserHalf: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.5,
    replaces: 'sitStandDesk',
    draw(x, y, t, m) {
      const T = sitStandDesk(x, y, 8); deskPhone(x, y - 8);
      deskScreen(x, T);
      lrect(x + 1, T + 2, 10, 6, INK); lrect(x + 2, T + 3, 8, 4, '#f4f4ef');
      lrect(x + 3, T + 4, 2, 1, '#d94141'); lrect(x + 5, T + 4, 2, 1, '#3fae5a'); lrect(x + 3, T + 5, 2, 1, '#3b82c4'); lrect(x + 5, T + 5, 2, 1, '#f2c230');
      if (m?.followed) for (const [dx, h] of [[2, 3], [5, 5], [8, 2], [10, 4]]) lrect(x + dx, T + 8, 1, h, '#5c6474');
      if (m?.how === 1) { const s = tx('sign.art'), w = signWidth(s) + 4; lrect(x + 15, T + 3, w, 9, INK); lrect(x + 16, T + 4, w - 2, 7, '#f4f4ef'); text3(lx, s, x + 17, T + 5, INK); }
      if (m?.how === 2) for (let k = 0; k < 4; k++) { lrect(x + k * 3, T + 1, 2, 10, '#a9b0b8'); lrect(x + k * 3, T + 1, 1, 10, '#d6dadd'); }
    },
  },
  // the canteen's door to the courtyard stuck open: both panes run together
  // on the right, the cold coming in with a few leaves (anchor: its middle)
  patioOpen: {
    spots: ['door'],
    layer: 'wall',
    draw(x, y, t) {
      const L = x - 14;
      patioView(lrect, phase(env.time), L, L + 15); patioPane(lrect, L + 13); patioPane(lrect, L + 14);
      // the draught: wisps out of the gap along the wall, leaves over the floor
      for (let k = 0; k < 3; k++) { const s = (t * 22 + k * 15) % 44; lrect(L + 6 - s, 76 + k * 10, 7, 1, '#ffffffa0'); lrect(L + 2 - s, 77 + k * 10, 4, 1, '#ffffff60'); }
      for (let k = 0; k < 5; k++) {
        const s = (t * 16 + k * 13) % 60;
        lrect(L + 10 - s, 113 + (k % 3) * 2 + Math.round(Math.sin(t * 6 + k * 2) * 1.5), 3, 2, ['#b07a3a', '#8a6a2e', '#c99a4a'][k % 3]);
      }
    },
  },
  // path_door_zip: shut with cable ties across the seam; from its follow-up
  // on the guide rail is bent, where a manager pushed against them
  patioTied: {
    spots: ['door'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x - 14, { top } = PATIO;
      for (const dy of [8, 18, 28, 38]) { lrect(L + 11, top + dy, 6, 1, INK); lrect(L + 16, top + dy + 1, 1, 2, INK); }
      if (m?.followed) { bentRail(L, top, t); lrect(L + 9, top + 2, 1, 5, '#e8f0f4'); lrect(L + 10, top + 7, 1, 4, '#e8f0f4'); }
    },
  },
  // sq_drafty_door_2a, answer 1: the ties cut, the door 'kaputt UND offen' -
  // stuck open as it was before them, and the rails bent where the manager
  // pushed
  patioBent: {
    spots: ['door'],
    layer: 'wall',
    draw(x, y, t) { THINGS.patioOpen.draw(x, y, t); bentRail(x - 14, PATIO.top, t); },
  },
  // path_door_tape: a strip of tape over the motion sensor; from its follow-up
  // on three smokers outside behind the glass, hands on it, cigarettes lit
  sensorTaped: {
    spots: ['door'],
    layer: 'wall',
    draw(x, y, t, m) {
      const L = x - 14, { top } = PATIO;
      lrect(L + 8, top - 8, 12, 6, '#a9b0b8'); lrect(L + 8, top - 8, 12, 1, '#d6dadd');
      if (!m?.followed) return;
      for (const [dx, i] of [[3, 0], [11, 1], [19, 2]]) {
        const hx = L + dx, hy = top + 12 + (i % 2) * 2;
        lrect(hx, hy, 5, 5, '#4a5260'); lrect(hx - 1, hy + 5, 7, 14, '#4a5260');
        lrect(hx - 2, hy - 2 + (Math.floor(t * 4 + i) % 2), 2, 3, '#5a6470'); lrect(hx + 5, hy - 2 + (Math.floor(t * 4 + i + 1) % 2), 2, 3, '#5a6470');
        if (Math.floor(t * 2 + i) % 3) lrect(hx + 5, hy + 4, 1, 1, '#ff8a3a');
      }
    },
  },
  // The mindfulness corner by the third floor's network cabinet (MIND in
  // art/furniture.js). Its opening: the cabinet open, the lights fed from
  // its socket strip, the floor switch beside it dark.
  cornerSetUp: {
    spots: ['corner'],
    layer: 'wall',
    draw(x, y, t) {
      netCabinetOpen(lrect, false, t); armchair(lrect); mindSign(lrect);
      const c = MIND.cab;
      lrect(c + 6, 95, 1, 4, '#2f3a2f'); for (let k = 0; k < 11; k++) lrect(c + 6 + k, 99 + Math.round(k * 0.8), 2, 1, '#2f3a2f');
      armchairLights(lrect, true, t); mindCandle(lrect, t);
    },
  },
  // path_licht_deal: a multi-plug in the open cabinet feeds both, the switch
  // runs again; in its follow-up's scene the cabinet has become the floor's
  // socket: two chargers, a USB fan, a lava lamp, an e-bike battery. They
  // move out to a charging point in one answer, the lamp to Müller in another
  cornerPlug: {
    spots: ['corner'],
    layer: 'wall',
    draw(x, y, t, m) {
      netCabinetOpen(lrect, true, t); armchair(lrect); mindSign(lrect);
      const c = MIND.cab, T = MIND.top;
      lrect(c + 4, T + 22, 9, 3, INK); lrect(c + 5, T + 23, 7, 1, '#f4f4ef'); lrect(c + 6, T + 22, 1, 1, '#d94141');
      for (let k = 0; k < 6; k++) lrect(c + 11 + k, T + 25 + Math.round(k * 1.6), 1, 2, '#2f3a2f');
      armchairLights(lrect, true, t); mindCandle(lrect, t);
      if (!m?.followed || m.how === 0) return;
      for (const [dx, len] of [[5, 7], [8, 10]]) { lrect(c + dx, T + 25, 1, len, '#f4f4ef'); lrect(c + dx - 1, T + 25 + len, 3, 3, '#f4f4ef'); }
      // the lava lamp and the fan on top, the battery charging on the floor
      if (m.how !== 1) { lrect(c + 2, T - 10, 5, 10, INK); lrect(c + 3, T - 9, 3, 7, '#f0a35a'); lrect(c + 3, T - 8 + (Math.floor(t * 1.5) % 4), 2, 2, '#e0453a'); lrect(c + 2, T - 2, 5, 2, '#3b4250'); }
      lrect(c + 9, T - 6, 5, 6, INK); lrect(c + 10, T - 5, 3, 3, '#9ad5ff'); lrect(c + 10 + (Math.floor(t * 12) % 3), T - 4, 1, 1, '#3b4250'); lrect(c + 11, T - 1, 1, 1, INK);
      lrect(c - 1, 116, 8, 6, INK); lrect(c, 117, 6, 4, '#2b3038'); lrect(c + 1, 118, 1, 1, Math.floor(t * 2) % 2 ? '#3ad46a' : '#1f6e3a');
      lrect(c + 3, T + 25, 1, 19, '#2f3a2f');
    },
  },
  // path_licht_sauber: the lights run to the nearest office socket under
  // zip ties, the cabinet is locked; the corner stays, a fixture now
  cornerTidy: {
    spots: ['corner'],
    layer: 'wall',
    draw(x, y, t) {
      armchair(lrect); mindSign(lrect);
      const c = MIND.cab, T = MIND.top;
      lrect(c + 13, T + 11, 3, 4, '#c9a227'); lrect(c + 13, T + 9, 1, 2, '#9aa3ad'); lrect(c + 15, T + 9, 1, 2, '#9aa3ad'); lrect(c + 14, T + 8, 1, 1, '#9aa3ad');
      lrect(c + 12, 108, 5, 5, INK); lrect(c + 13, 109, 3, 3, '#f4f4ef'); lrect(c + 14, 110, 1, 1, '#4a4f5a');
      lrect(c + 15, 110, 3, 1, '#2f3a2f');
      armchairLights(lrect, true, t); mindCandle(lrect, t);
    },
  },
  // B-OSS 1 in the car park, standing over the line into a second place,
  // Müller's: the floor leaves his blue car out while it stands
  bossSuv: {
    spots: ['car'],
    layer: 'item',
    depth: -0.5,
    replaces: 'muellerCar',
    draw(x, y) { suv(x, y); },
  },
  // sq_parking_2_blocked: Müller's Corsa parked nose to nose in front of it,
  // across the way to the barrier
  suvBlocked: {
    spots: ['car'],
    layer: 'item',
    depth: -0.5,
    replaces: 'muellerCar',
    draw(x, y) {
      suv(x, y);
      const L = x + 44;
      lrect(L, y - 14, 54, 9, INK); lrect(L + 1, y - 13, 52, 7, '#4f81bd');
      lrect(L + 12, y - 22, 30, 9, INK); lrect(L + 13, y - 21, 28, 8, '#4f81bd'); lrect(L + 15, y - 20, 11, 6, '#9fc6e0'); lrect(L + 28, y - 20, 11, 6, '#9fc6e0');
      for (const wx of [7, 39]) { lrect(L + wx, y - 7, 9, 7, INK); lrect(L + wx + 3, y - 4, 3, 2, '#7d848f'); }
      lrect(L + 1, y - 12, 3, 3, '#f6e27a'); lrect(L + 51, y - 12, 2, 3, '#d94141');
    },
  },
  // call_diskret_3, answer 2: Kevin's small car on place 2, squeezed in
  // between the boss's and Müller's, freshly washed - a lime two-seater,
  // the sheen of the wash on its roof and bonnet, x the middle of it. B-OSS 1
  // stands across two places, and on its day place 2 is one of them
  kevinCar: {
    spots: ['car'],
    layer: 'item',
    stands: true,
    yields: ['bossSuv', 'suvBlocked', 'suvTaped'],
    draw(x, y) {
      const L = x - 19, BODY = '#8cc63f', DARK = '#6a9a2c';
      lrect(L, y - 13, 38, 8, INK); lrect(L + 1, y - 12, 36, 6, BODY); lrect(L + 1, y - 7, 36, 1, DARK);
      lrect(L + 6, y - 24, 25, 12, INK); lrect(L + 7, y - 23, 23, 11, BODY); lrect(L + 9, y - 22, 8, 7, '#9fc6e0'); lrect(L + 19, y - 22, 9, 7, '#9fc6e0'); lrect(L + 18, y - 22, 1, 9, DARK);
      for (const wx of [3, 27]) { lrect(L + wx, y - 6, 8, 6, INK); lrect(L + wx + 3, y - 4, 2, 2, '#c9cfd6'); }
      lrect(L + 36, y - 11, 2, 2, '#f6e27a'); lrect(L, y - 11, 2, 2, '#d94141');
      lrect(L + 10, y - 23, 5, 1, '#ffffff'); lrect(L + 29, y - 12, 6, 1, '#d8f0b0'); lrect(L + 24, y - 23, 1, 1, '#ffffff');
    },
  },
  // sq_parking_2_taped: the wiper taped down in a cross, a strip over every
  // door gap and handle, a wad round the exhaust
  suvTaped: {
    spots: ['car'],
    layer: 'item',
    depth: -0.5,
    replaces: 'muellerCar',
    draw(x, y) {
      const L = suv(x, y), TAPE = '#a9b0b8', HI = '#d6dadd';
      for (let k = 0; k < 7; k++) { lrect(L + 58 + k * 2, y - 31 + k, 2, 1, TAPE); lrect(L + 70 - k * 2, y - 31 + k, 2, 1, TAPE); }
      for (const dx of [33, 53, 73]) { lrect(dx + L, y - 34, 3, 26, TAPE); lrect(dx + L, y - 34, 1, 26, HI); }
      for (const dx of [26, 46, 66]) { lrect(L + dx, y - 18, 6, 3, TAPE); lrect(L + dx, y - 18, 6, 1, HI); }
      lrect(L - 3, y - 7, 6, 4, TAPE); lrect(L - 3, y - 7, 6, 1, HI);
    },
  },
  // The IT floor's rack (place `rack`, x 846 to 874). Its face belongs to
  // the heat's traces (the frost of the CO2, the glow without the fan), the
  // floor left of it to the fan and the floor in front to the leak's puddle
  // (render/traces), so these two keep to its sides.
  // Kevin took the lesson to heart: toilet rolls taped end to end out of the
  // rack's left side, a tube that blows the fans' air at the desks ('ein
  // angenehm kühler Luftzug direkt auf deinen Schreibtisch')
  fanRolls: {
    spots: ['left'],
    layer: 'wall',
    draw(x) {
      const L = x - 29, Y = 80;
      for (const dx of [0, 6, 12]) {
        lrect(L + dx + 1, Y, 5, 9, INK); lrect(L + dx, Y + 1, 7, 7, INK);
        lrect(L + dx + 1, Y + 1, 5, 7, '#f4f4ef'); lrect(L + dx + 1, Y + 1, 5, 1, '#ffffff'); lrect(L + dx + 1, Y + 6, 5, 1, '#d6d8d2');
        lrect(L + dx + 2, Y + 3, 3, 1, '#e3e5de');
      }
      for (const dx of [6, 12]) lrect(L + dx, Y - 1, 1, 11, '#9aa3ad');
      lrect(L - 1, Y + 2, 2, 5, INK); lrect(L, Y + 3, 1, 3, '#a5774a');
    },
  },
  // what Kevin left for Gunter behind the rack, peeking out at its right
  // side: a plate, a box of Belgian pralines and the note leaning on it
  goblinPlate: {
    spots: ['right'],
    layer: 'wall',
    draw(x) {
      const L = x + 17;
      lrect(L, 118, 7, 3, INK); lrect(L + 1, 119, 5, 1, '#f4f4ef');
      lrect(L, 114, 5, 5, INK); lrect(L + 1, 115, 3, 3, '#d4b24a'); lrect(L + 1, 115, 3, 1, '#f2d675'); lrect(L + 2, 116, 1, 2, '#6b3f24');
      lrect(L + 4, 111, 4, 8, INK); lrect(L + 5, 112, 2, 6, '#f4f4ef'); lrect(L + 5, 113, 2, 1, '#3b6ea8'); lrect(L + 5, 115, 1, 1, '#3b6ea8');
    },
  },
  // ---------- what an emergency or a lunch leaves (lines/bossfights.js, lunch.js, days.js) ----------
  // Some of it is drawn as the scene drew it (asScript, art/leftovers.js): what stands
  // after a scene is what the scene showed
  // the soot of the burnt rack, as the fire report's scene draws it
  // (srv_nach_brand): a layer on the rack's face, so what else stands on it
  // lies on the soot, as on the dust
  sootRack: {
    spots: ['soot'],
    layer: 'wall',
    cover: true,
    draw(x) { RACK_THINGS.sootmark({ y: 117 }, x); },
  },
  // the koi in the rain barrel in the meeting room, as srv_nach_kois has them,
  // and somebody's note on the wall beside it ('ist geregelt') in one answer;
  // in another the specialist comes in two weeks, and they eat more than
  // before: now and then one comes up and snaps at the surface
  koiBarrel: {
    spots: ['barrel'],
    layer: 'item',
    stands: true,
    depth: 2,
    draw(x, y, t, m) {
      if (m?.how === 1) { lrect(x + 4, 92, 13, 10, INK); lrect(x + 5, 93, 11, 8, '#f4f4ef'); lrect(x + 6, 94, 9, 1, '#3a3f46'); lrect(x + 6, 96, 7, 1, '#3a3f46'); lrect(x + 6, 98, 8, 1, '#3a3f46'); }
      RACK_THINGS.barrel({ y: y + 2 }, x, t);
      if (m?.how === 0) koiSnap(x, y - 25, t);
    },
  },
  // the boss's tank, empty: the water gone, the sand dry, the plants lying
  // down, and the crack across the front glass taped over (over the tank
  // the floor paints, art/furniture.js aquarium)
  emptyTank: {
    spots: ['tank'],
    layer: 'wall',
    draw(x) {
      const L = x - 19;
      lrect(L, 83, 38, 17, '#c9dbe2'); lrect(L, 83, 38, 1, '#e6f0f3'); lrect(L, 98, 38, 2, '#b4c7cf');
      lrect(L, 100, 38, 3, '#d4bf86'); for (const dx of [6, 15, 27, 33]) lrect(L + dx, 100, 2, 1, '#bba66e');
      lrect(L + 4, 99, 7, 1, '#2f9e5b'); lrect(L + 9, 98, 3, 1, '#3f9a63'); lrect(L + 28, 99, 8, 1, '#2f9e5b'); lrect(L + 27, 98, 2, 1, '#3f9a63');
      for (let i = 0; i < 26; i++) lrect(L + 6 + i, 86 + Math.round(i * 0.46), 1, 1, '#4a5058');
      for (const [dx, dy] of [[7, 86], [14, 89], [21, 92], [28, 95]]) { lrect(L + dx, dy - 1, 4, 3, '#8f98a2'); lrect(L + dx, dy - 1, 4, 1, '#c4cad1'); }
    },
  },
  // the courtyard after the mini digger: the trench along the front with the
  // fibre's ends, the digger beside it and its heap of earth, as the
  // emergency's scene has them (art/site.js)
  // Its place is the drive bin's (`yard`, lines/server.js path_hdd_trash):
  // the bin and its drives make way for the afternoon, so the drawing sits
  // six pixels right of the anchor, where the scene has the digger
  diggerSite: {
    spots: ['yard'],
    layer: 'item',
    stands: true,
    depth: 4,
    draw(ax, y, t) {
      const x = ax + 6;
      lrect(x - 44, y + 7, 42, 4, '#3b3026'); lrect(x - 44, y + 7, 42, 1, '#241d17'); lrect(x - 44, y + 10, 42, 1, '#6b5a45');
      asScript('fibre', { y: y + 8 }, x - 32, t);
      asScript('minidigger', { y: y + 4, dir: -1 }, x, t);
      asScript('heap', { y: y + 2, w: 26 }, x + 46, t);
    },
  },
  // the coffee machine with its plug pulled: a paper taped to the cupboard
  // with the cups, and the display dark, which the machine draws itself
  // (render/live.js coffeeDisplay asks hooks.coffeeUnplugged): the tiles
  // round the machine are full of what other mornings left there
  noCoffee: {
    spots: ['sign'],
    layer: 'wall',
    unplugs: true,
    draw(x) {
      const lines = tx('sign.no_coffee_today').split('|'), w = Math.max(...lines.map(signWidth)) + 4, L = x + 28;
      lrect(L, 64, w, 13, INK); lrect(L + 1, 65, w - 2, 11, '#f4f4ef');
      lines.forEach((s, i) => text3(lx, s, L + 2, 66 + i * 6, '#c0392b'));
      lrect(L + 2, 63, 3, 2, 'rgba(230,232,220,0.85)'); lrect(L + w - 5, 63, 3, 2, 'rgba(230,232,220,0.85)');
    },
  },
  // the pigeons that came in through the smashed window stayed: three on
  // the floor in front of racks three and four, pecking, their feathers
  // and what pigeons leave round them (the rack tops hold the room's sign,
  // a box of legacy and the marten)
  pigeonsIn: {
    spots: ['pigeons'],
    layer: 'floor',
    draw(x, y, t) {
      for (const [dx, dy] of [[-6, 145], [12, 141], [30, 146], [52, 142], [61, 146]]) { lrect(x + dx, dy, 2, 1, '#e9ecef'); lrect(x + dx + 2, dy, 1, 1, '#c9cfd6'); }
      for (const [dx, dy] of [[20, 145], [40, 140], [70, 144]]) { lrect(x + dx, dy, 3, 1, '#c9cfd6'); lrect(x + dx + 1, dy - 1, 1, 1, '#e9ecef'); }
      pigeon(x + 2, 143, t, 0, 1); pigeon(x + 24, 142, t, 1.7, -1); pigeon(x + 46, 145, t, 3.1, -1);
    },
  },
  // where the swollen battery went off outside: the paving burnt black in a
  // splash, its bits round it
  burnMark: {
    spots: ['burn'],
    layer: 'floor',
    draw(x) {
      const Y = 154;
      for (let i = -20; i <= 20; i++) { const h = Math.round(3 - Math.abs(i) / 8 + ((i * 7) & 1)); if (h > 0) lrect(x + i, Y - h, 1, h * 2, i % 3 ? '#1f1c1a' : '#2c2724'); }
      for (const [dx, dy, w] of [[-26, -1, 3], [24, 1, 2], [-14, 4, 2], [12, -4, 3], [30, -2, 2]]) lrect(x + dx, Y + dy, w, 1, '#2c2724');
      for (const [dx, dy] of [[-9, -2], [5, 1], [-2, 3]]) { lrect(x + dx, Y + dy, 3, 2, INK); lrect(x + dx + 1, Y + dy, 1, 1, '#d4c060'); }
    },
  },
  // Sabine's zucchini cake on the kitchen table, one small piece out of it:
  // the table holds it alone (render/marks.js tableTop), so Gabi brings
  // none that day and an empty tray waits for the day after
  zucchiniCake: {
    spots: ['tray'],
    yields: ['mettigel'],
    layer: 'item',
    depth: 0.7,
    fillsTable: true,
    draw() {
      const top = hooks.tableSurface?.();
      if (top == null) return;
      const L = 142, T = top - 2;
      lrect(L, T, 17, 2, INK); lrect(L + 1, T, 15, 1, '#e9ecef');
      lrect(L + 2, T - 6, 13, 6, INK); lrect(L + 3, T - 5, 11, 5, '#b98a52'); lrect(L + 3, T - 5, 11, 1, '#8a6a3a');
      for (const [dx, dy] of [[4, -3], [7, -2], [10, -4], [12, -2], [5, -1]]) lrect(L + dx, T + dy, 1, 1, '#5f8a3a');
      lrect(L + 12, T - 5, 2, 5, '#e9ecef'); lrect(L + 12, T - 5, 1, 5, '#d6c49a');
    },
  },
  // Blaschke's trap behind the shut grille of the air shaft, as the scene left
  // it (srv_marder_4, art/racks.js vent): 'Der geht heute Abend rein'
  ventTrap: {
    spots: ['vent'],
    layer: 'wall',
    draw(x, y, t) { asScript('vent', { y: 40, trap: true }, x, t); },
  },
  // the meeting nobody comes to: its screen runs on with the opening slide
  // (art/slides.js), and the twelve glasses stand on the table
  idleBeamer: {
    spots: ['screen'],
    layer: 'wall',
    draw(x, y, t) { asScript('slide', { s: 'start', y: 88 }, x - 22, t); },
  },
  idleGlasses: {
    spots: ['glasses'],
    layer: 'item',
    depth: 1,
    draw(x, y, t) { asScript('glasses', { y: 126 }, x - 23, t); },
  },
  // the handbook's pages as paper planes, down on the boss's parking space
  paperPlanes: {
    spots: ['planes'],
    layer: 'floor',
    draw(x) {
      for (const [dx, dy, dir] of [[-24, 146, 1], [-6, 152, -1], [8, 148, 1], [22, 155, -1], [-16, 157, 1]]) {
        const P = x + dx;
        lrect(P, dy, 7, 1, '#f4f4ef'); lrect(dir > 0 ? P + 1 : P + 3, dy - 1, 3, 1, '#d6dadd'); lrect(dir > 0 ? P + 5 : P, dy + 1, 2, 1, '#b9bec6');
        lrect(dir > 0 ? P + 6 : P, dy, 1, 1, '#c9cfd6');
      }
    },
  },
  // ---------- what the gala's evening leaves until the lights go (lines/days.js) ----------
  // the tap Kevin was let loose on, laughed at: the glass on the floor in
  // front of it and the foam round it (x: the counter's place)
  beerFoam: {
    spots: ['barTapFloor'],
    layer: 'floor',
    draw(x, y) {
      const X = x - 38, Y = y + 4;
      lrect(X + 1, Y - 1, 15, 1, '#c99a3c'); lrect(X, Y, 18, 2, '#d9ad4e'); lrect(X + 2, Y + 2, 13, 1, '#c99a3c');
      for (const [dx, dy, w] of [[2, -1, 3], [7, 0, 2], [12, -1, 3], [15, 1, 2], [4, 1, 2]]) lrect(X + dx, Y + dy, w, 1, '#f4efe1');
      // the glass on its side
      lrect(X + 19, Y - 2, 6, 4, INK); lrect(X + 20, Y - 1, 4, 2, '#e9e4d6'); lrect(X + 20, Y, 2, 1, '#d9ad4e');
    },
  },
  // the accountant's cocktail, knocked out of his hand: 'die klebrige Pfütze'
  bluePuddle: {
    spots: ['barFrontFloor'],
    layer: 'floor',
    draw(x, y) {
      const X = x + 36, Y = y + 14;
      lrect(X + 2, Y - 1, 10, 1, '#2f6fb3'); lrect(X, Y, 14, 2, '#3f86cf'); lrect(X + 3, Y + 2, 8, 1, '#2f6fb3');
      lrect(X + 3, Y, 3, 1, '#9fd0ff'); lrect(X + 15, Y + 1, 2, 1, '#3f86cf');
      // the cup, rolled away
      lrect(X - 6, Y - 2, 4, 3, INK); lrect(X - 5, Y - 1, 2, 1, '#f4f4ef');
    },
  },
  // Chantal's pink drink, left on the counter: the sparkler burnt down to
  // its wire, the three umbrellas still in it. Both of these stand left of
  // the barkeeper, where nobody of the evening stands in front of them
  pinkGlass: {
    spots: ['counterRight'],
    layer: 'item',
    depth: 0.3,
    draw(x, y) {
      const X = x - 14, top = y - 20;
      lrect(X, top - 7, 6, 7, INK); lrect(X + 1, top - 6, 4, 6, '#ff5fb3'); lrect(X + 1, top - 6, 4, 1, '#ffd1ea');
      for (const [dx, h, c] of [[0, 3, '#f2c230'], [3, 4, '#2fb3a0'], [5, 2, '#e0567a']]) { lrect(X + dx, top - 7 - h, 1, h, '#9aa3ad'); lrect(X + dx - 1, top - 8 - h, 3, 1, c); }
      lrect(X + 2, top - 13, 1, 6, '#5c6474');
    },
  },
  // the champagne on the boss's card: five bottles, empty, one on its side
  bubbly: {
    spots: ['counterEnd'],
    layer: 'item',
    depth: 0.3,
    draw(x, y) {
      const X = x - 58, top = y - 20;
      for (let i = 0; i < 4; i++) { const bx = X + i * 3; lrect(bx, top - 9, 3, 9, INK); lrect(bx + 1, top - 7, 1, 7, '#1f4d2e'); lrect(bx, top - 11, 3, 2, '#d4af37'); }
      lrect(X + 12, top - 3, 7, 3, INK); lrect(X + 13, top - 2, 3, 1, '#1f4d2e'); lrect(X + 16, top - 2, 2, 1, '#d4af37');
    },
  },
  // the chocolate fountain left to run: 'Als der Teppich endgültig ruiniert
  // ist': down the cloth and across the floor in front of the buffet
  chocoFlood: {
    spots: ['buffetFloor'],
    layer: 'item',
    depth: -7.5,
    draw(x, y) {
      const X = x - 10, top = y - 23;
      for (const [dx, h] of [[0, 9], [3, 12], [5, 6], [8, 11]]) lrect(X + dx, top, 2, h, '#5a3418');
      lrect(X - 8, y - 7, 26, 2, '#6b3f22'); lrect(X - 12, y - 5, 34, 2, '#5a3418'); lrect(X - 6, y - 3, 22, 1, '#6b3f22');
      lrect(X - 4, y - 6, 4, 1, '#8a5a34'); lrect(X + 9, y - 5, 3, 1, '#8a5a34');
    },
  },
  // the ketchup someone dropped by the buffet, stepped in, slipped in or
  // stepped round: it stays on the floor whatever was said
  ketchupSplat: {
    spots: ['buffetFront'],
    layer: 'floor',
    draw(x, y) {
      const X = x + 4, Y = y + 5;
      lrect(X + 1, Y - 1, 6, 1, '#b8261f'); lrect(X, Y, 8, 2, '#d0362b'); lrect(X + 2, Y + 2, 4, 1, '#b8261f');
      for (const [dx, dy] of [[10, 1], [14, 0], [18, 1]]) lrect(X + dx, Y + dy, 2, 1, '#b8261f');
      lrect(X - 3, Y - 1, 1, 1, '#d0362b'); lrect(X + 9, Y - 2, 1, 1, '#d0362b');
    },
  },
  // flushed: 'ergießt sich wie ein Wasserfall über den Rand auf die
  // Fliesen', and comes out under the washroom door into the foyer
  wcFlood: {
    spots: ['wcFloor'],
    layer: 'floor',
    draw(x, y, t) {
      const X = x - 12, Y = y - 9;
      lrect(X + 4, Y, 18, 1, '#8fb3c9'); lrect(X, Y + 1, 28, 2, '#a9c7d8'); lrect(X + 3, Y + 3, 20, 1, '#8fb3c9'); lrect(X + 26, Y + 3, 5, 1, '#a9c7d8');
      lrect(X + 7, Y + 1, 3, 1, '#f4f4ef'); lrect(X + 16, Y + 2, 2, 1, '#f4f4ef');
      if (Math.sin(t * 3) > 0.3) lrect(X + 12, Y + 1, 1, 1, '#e3f1f8');
    },
  },
  // what a scene brought into the house, or took out of it
  ...LEFTOVERS,
};

/** A koi snapping at the surface of the barrel at x (its left edge), the
 *  water's top at y: every few seconds, each time at another place along it,
 *  the orange mouth over the water and a ring round it as it goes down. */
export function koiSnap(x, y, t) {
  const n = Math.floor(t / 2.8), k = t / 2.8 - n;
  if (k > 0.3) return;
  const at = x + 5 + (n % 3) * 4;
  if (k < 0.18) { lrect(at, y - 2, 3, 2, '#f2802b'); lrect(at + 1, y - 2, 1, 1, '#14161b'); }
  else { lrect(at - 2, y, 7, 1, '#c9ecff'); lrect(at - 1, y - 1, 5, 1, '#9fd3e6'); }
}
// a stack of old server cartons on a rack, from x0 to x1, up to just under
// the lamp strip, each with its tape
export function cartons(x0, x1) {
  for (let yy = 52; yy < 66; yy += 7) for (let xx = x0 + ((yy / 7) % 2) * 6; xx < x1; xx += 13) box2(xx, yy, 13, 7, (xx + yy) % 3 === 0 ? 1 : 0);
}
export function box2(x, y, w, h, dark) {
  lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, dark ? '#9a7a4e' : '#b08a5a'); lrect(x + 1, y + 1, w - 2, 1, dark ? '#a8885a' : '#c49c6a');
  lrect(x + Math.floor(w / 2), y + 1, 1, h - 2, '#d8c8a0');
}
// a standing extinguisher, polished or not
export function standingExtinguisher(x, y, shine) {
  lrect(x - 3, y - 15, 7, 15, INK); lrect(x - 2, y - 14, 5, 13, '#c0392b'); lrect(x - 2, y - 14, 1, 13, shine ? '#ff8a7a' : '#e0604f'); lrect(x + 2, y - 14, 1, 13, '#8e2a20');
  lrect(x - 1, y - 18, 3, 3, INK); lrect(x - 2, y - 19, 6, 1, INK); lrect(x - 4, y - 17, 1, 9, INK);
  if (shine) lrect(x - 1, y - 12, 1, 3, '#ffffff');
}

// the splinters of the door, laid out once: [dx, dy, length, colour]
export const SPLINTERS = strewn(53, 26, r => [-14 + Math.floor(r() * 24), Math.floor(r() * 9), 1 + Math.floor(r() * 4), r() < 0.6 ? '#c9a26a' : '#8a6a3e']);
// the hard drives across the yard once the bin was gone through
export const DRIVES = [[-30, 2], [-21, 6], [-14, 1], [12, 3], [19, 7], [27, 2], [-26, 9], [34, 6]];
// the burst grinder's coffee, laid out once: [dx, height over the machine,
// size, colour], thick round it and thinning out towards the ceiling
export const GROUNDS = strewn(59, 150, r => {
  const h = Math.floor(42 * r() * r()), spread = 6 + h * 1.4;
  return [Math.round((r() * 2 - 1) * spread), h, r() < 0.15 ? 2 : 1, r() < 0.5 ? '#6e4a2c' : r() < 0.7 ? '#4a2f1c' : '#8a6040'];
});
// a pigeon standing on `y`, facing `dir`, its head going down to peck now
// and then (`ph` puts each at its own moment)
export function pigeon(x, y, t, ph, dir) {
  const peck = Math.sin(t * 1.3 + ph) > 0.72 ? 3 : 0, F = (dx, dy, w, h, c) => lrect(dir > 0 ? x + dx : x - dx - w + 1, y + dy, w, h, c);
  F(-5, -7, 10, 6, INK); F(-4, -6, 8, 4, '#8a929c'); F(-4, -3, 8, 1, '#6d7680'); F(-7, -6, 3, 3, INK); F(-6, -5, 2, 1, '#5c6474');
  F(2, -10 + peck, 5, 5, INK); F(3, -9 + peck, 3, 3, '#8a929c'); F(3, -7 + peck, 2, 1, '#5f9a7a'); F(5, -9 + peck, 1, 1, '#f2a23a'); F(7, -8 + peck, 1, 1, '#c9a06a');
  F(-1, -1, 1, 1, '#c0553a'); F(2, -1, 1, 1, '#c0553a');
}
