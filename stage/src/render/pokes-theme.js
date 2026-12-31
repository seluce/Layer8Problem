import { clock } from '../sim/state.js';
import { HOUSE } from '../sim/offstage.js';
import { emote } from '../sim/life.js';
import { themeShown, themeThings } from '../sim/theme-left.js';
import { INK, lx } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { signWidth, text3 } from '../art/rooms.js';
import { henAt } from '../art/theme-things.js';
import { blink, lookAll, lookRound, pokedNow } from './poke-help.js';
import { drivesAt } from './theme-left.js';

// What the theme weeks have standing about (sim/theme-left.js) answers a click
// as well, while it stands there: the hens, the fish, Gabi's pinball machine,
// Kevin's pool, sixty of the boss and the robot. The rules are those of
// render/pokes.js; what hops or sings is drawn by the thing itself, which asks
// themeLook() below, or there would be two of it.

/** What a click finds of each, `[left, up, right]` from its place on the floor. */
const REACH = {
  hens: q => [0, q.sits ? 9 : 14, q.w ?? 60], singfish: () => [0, 13, 30], pinball: () => [-2, 47, 29],
  whirlpool: () => [0, 18, 50], gnomes: q => [0, 15 + ((q.rows ?? 1) - 1) * 6, q.w], norbert: () => [0, 7, 16]
};
const idOf = q => `theme_${q.k}_${q.floor}_${q.x}`;
/** Everything of the week a click finds, on the floors `on` names. */
export const themePokes = on => themeThings().filter(q => REACH[q.k] && on(q.floor) && themeShown(q)).map(q => {
  const [l, up, r] = REACH[q.k](q), x = q.drives ? drivesAt(q.drives, clock) : q.x;
  return { id: idOf(q), kind: q.k, floor: q.floor, box: [x + l, q.y - up, x + r, q.y], x, y: q.y, q };
});

const HOPS = 0.5, SINGS = 3.4, EGG = 5;
const many = q => (q.n ?? 6) * (q.k === 'gnomes' ? q.rows ?? 1 : 1);
/** The one that hops with this poke, the next one every time. */
const nth = (q, p) => (p.n - 1) % many(q);
/** What a poke changes of the thing's own picture (render/theme-left.js). */
export function themeLook(q) {
  const p = REACH[q.k] ? pokedNow(idOf(q)) : null, a = p ? clock - p.at : Infinity;
  if (q.k === 'singfish') return a < SINGS ? { quiet: false } : null;
  if ((q.k !== 'hens' && q.k !== 'gnomes') || a >= HOPS) return null;
  const k = a / HOPS;
  // the cock crows with both feet on the ground
  return p.sound === 'crow' ? null : { hop: { i: nth(q, p), up: Math.round((q.sits ? 2 : q.k === 'hens' ? 7 : 5) * 4 * k * (1 - k)) } };
}

/** A machine's word on a little sign over it, as the time clock has one. */
function sign(s, cx, top, a, col = '#5dff8a', bg = '#12321f') {
  const w = signWidth(s) + 3, L = Math.round(cx - w / 2), y = top - 8 - Math.min(3, Math.floor(a * 12));
  lrect(L, y - 1, w, 9, INK); lrect(L + 1, y, w - 2, 7, bg); text3(lx, s, L + 2, y + 1, col);
}
/** Three quavers one after the other out of (x, y), as from the DJ's desk. */
function notes(x, y, a, col) {
  for (const [dx, t0] of [[0, 0], [6, 0.8], [-3, 1.6]]) {
    const k = (a - t0) / 1.6;
    if (k < 0 || k > 1) continue;
    const nx = x + dx + Math.round(Math.sin(k * 6) * 2), ny = y - Math.round(k * 18);
    lrect(nx - 1, ny - 6, 6, 9, 'rgba(26,30,38,0.55)'); lrect(nx, ny, 3, 2, col); lrect(nx + 2, ny - 5, 1, 6, col); lrect(nx + 2, ny - 5, 2, 1, col);
  }
}

export const THEME_KINDS = {
  // one of them flutters up and loses a feather; the third time in a row there
  // is an egg, and where the cock is, he crows, which the boss takes for a message
  hens: {
    lasts: p => (p.egg ? EGG : 1.3),
    sounds: ['cluck', 'crow'],
    poke(th, p) {
      if (p.streak % 3) return 'cluck';
      if (!th.q.cock) { p.egg = true; return 'cluck'; }
      const boss = HOUSE.wichtig;
      if (boss?.visible) emote(boss, '?', 1.8);
      return 'crow';
    },
    draw(th, p, a, t) {
      const { q } = th;
      if (p.sound === 'crow') { const [x, y] = henAt(q, q.x, t, (q.n ?? 4) - 1); if (a < 1.2) for (let i = 0; i < 3; i++) if (a * 4 > i) lrect(x + 12 + i * 3, y - 11 - i, 1, 3 + i * 2, '#f2c230'); return; }
      const [x, y] = henAt(q, q.x, p.at, nth(q, p));
      if (p.egg) { const s = a < 0.5 ? Math.floor(a * 12) % 2 : 0; lrect(x - 4 + s, y - 4, 4, 4, INK); lrect(x - 3 + s, y - 5, 2, 1, INK); lrect(x - 3 + s, y - 4, 2, 3, '#fbf3e2'); }
      for (const [i, dx] of [[0, -2], [1, 9]]) { const b = a - i * 0.12; if (b > 0 && b < 1.1) lrect(Math.round(x + dx + Math.sin(b * 7 + i) * 2), Math.round(y - 13 + b * 11), 2, 1, '#ffffff'); }
    }
  },
  // he sings whoever clicks him a verse; the third in a row, and the floor has had enough
  singfish: {
    lasts: SINGS,
    sounds: ['fishsong'],
    poke(th, p) { if (p.streak === 3) lookAll(th.floor, 'anger'); return 'fishsong'; },
    draw(th, p, a) { notes(th.x + 4, th.y - 12, a, '#ffd84a'); }
  },
  // it rings and counts; whoever goes at it a third time has tilted it
  pinball: {
    lasts: 1.8,
    sounds: ['bling', 'buzz'],
    poke: (th, p) => (p.streak % 3 ? 'bling' : 'buzz'),
    draw(th, p, a) {
      const tilt = p.sound === 'buzz', cx = th.x + 13, top = th.box[1] + (th.q.tarp ? 0 : 3);
      sign(tilt ? 'TILT' : String(p.n * 1500), cx, top, a, tilt ? '#ff6b5b' : '#ffd84a', tilt ? '#3a1414' : '#23262d');
      if (!tilt && blink(a, 5)) for (const dx of [-4, 29]) lrect(th.x + dx, th.y - 26, 1, 6, '#f2c230');
    }
  },
  // it bubbles harder, and with the fifth poke it goes over the rim
  whirlpool: {
    lasts: 1.7,
    sounds: ['bubble', 'glug'],
    poke(th, p) { if (p.streak < 5) return 'bubble'; lookRound(th.floor, th.x + 25, '!'); return 'glug'; },
    draw(th, p, a) {
      const over = p.sound === 'glug', top = th.y - 17;
      for (let i = 0; i < (over ? 12 : 7); i++) {
        const k = (a - i * 0.09) / 0.8;
        if (k < 0 || k > 1) continue;
        const x = th.x + 6 + (i * 17 + p.n * 5) % 38, y = Math.round(top - Math.sin(k * Math.PI) * (over ? 13 : 7));
        lrect(x, y, 2, 2, '#e9f6fd'); lrect(x, y + 2, 2, 1, '#8fc7ee');
      }
      if (over && a > 0.4) for (const x of [th.x + 3, th.x + 45]) lrect(x, th.y - 13, 2, Math.min(13, Math.round((a - 0.4) * 22)), '#8fe0ee');
    }
  },
  // one of the sixty hops, another one every time; somebody looks round for the boss
  gnomes: {
    lasts: HOPS,
    sounds: ['clink'],
    poke(th, p) { if (p.streak % 4 === 0) lookRound(th.floor, th.x + 20, '!'); return 'clink'; },
    draw() {}
  },
  // the robot says it is sorry; from the third time on it no longer is
  norbert: {
    lasts: 1.6,
    sounds: ['beep'],
    draw(th, p, a) { sign(p.streak < 3 ? 'SORRY' : p.streak < 5 ? 'SORRY?' : 'NO', th.x + 8, th.box[1], a); }
  }
};
