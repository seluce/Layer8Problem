import { tx } from '../core/text.js';
import { CH, clock } from '../sim/state.js';
import { PLACES } from '../sim/places.js';
import { HOUSE } from '../sim/offstage.js';
import { emote } from '../sim/life.js';
import { elevBroken } from '../week/calendar.js';
import { INK, PLANT, PLANT_PAL, lx } from '../art/sprites.js';
import { MIND, kanbanCards, lrect } from '../art/furniture.js';
import { signWidth, text3 } from '../art/rooms.js';
import { shownThings } from './marks.js';
import { fixturesOn } from './fixtures.js';
import { drawCat } from './moments.js';
import { ROOM_114 } from './house.js';
import { blink, lerp, lineSays, lookAll, lookRound, playing, powerOut } from './poke-help.js';

// The rooms with nothing but a plant to poke (22.12.2026): the anteroom, five
// corridors, Torben's room, the IT office and marketing, and the lift's
// button on every floor it stops at. The same rules as render/pokes.js, which
// takes both tables from here: a picture and a sound's name, no die, nothing
// of the day. Painted by art/floors.js, art/rooms.js and art/deco.js at these
// places (pokes.test.mjs holds every box against its paint).

/** What stands on the wall there, for a picture that takes something off it. */
export const WALL = { anteroom: '#e2dccb', torben: '#c9e0dc', corridor: '#c7ced6' };
const BOARD = PLACES.torbenBoard.x - 26, FACE = PLACES.og5Portrait.x - 8;
const THINGS = [
  { id: 'antePainting', floor: 'og5', kind: 'painting', box: [112, 64, 142, 84], x: 112, y: 64 },
  { id: 'anteCabinet', floor: 'og5', kind: 'golfdrawer', box: [232, 80, 247, 121], x: 232 },
  { id: 'bossPortrait', floor: 'og5', kind: 'bossface', box: [FACE, 64, FACE + 16, 84], x: FACE, y: 64 },
  { id: 'visionPoster', floor: 'og5', kind: 'vision', box: [400, 56, 440, 68], x: 400, y: 56 },
  { id: 'employee', floor: 'og4', kind: 'employee', box: [374, 62, 396, 88], x: 374, y: 62 },
  { id: 'kanban', floor: 'og4', kind: 'kanban', box: [BOARD, 60, BOARD + 52, 90], x: BOARD, y: 60 },
  { id: 'failFast', floor: 'og4', kind: 'failfast', box: [812, 58, 856, 70], x: 812, y: 58 },
  { id: 'hoop', floor: 'og4', kind: 'hoop', box: [866, 54, 880, 68], x: 866, y: 54 },
  // the mindfulness corner opens the cabinet and hangs its lights in it (art/things.js)
  { id: 'netCabinet', floor: 'og3', kind: 'netcabinet', box: [MIND.cab, MIND.top, MIND.cab + MIND.w, MIND.top + MIND.h], x: MIND.cab, y: MIND.top, gives: ['cornerPlug', 'cornerSetUp'] },
  { id: 'bins', floor: 'og3', kind: 'bins', box: [400, 105, 421, 121], x: 400 },
  { id: 'whiteboard', floor: 'og2', kind: 'whiteboard', box: [534, 63, 586, 91], x: 534 },
  { id: 'ticketScreen', floor: 'og2', kind: 'tickets', box: [592, 58, 628, 73], x: 592 },
  { id: 'cableDrawer', floor: 'og2', kind: 'cables', box: [742, 92, 757, 121], x: 742 },
  { id: 'neonSign', floor: 'og1', kind: 'neon', box: [96, 58, 131, 69], x: 96, y: 58 },
  { id: 'softbox', floor: 'og1', kind: 'softbox', box: [118, 91, 132, 121], x: 119 },
  { id: 'room114', floor: 'og1', kind: 'knock', box: [ROOM_114.x, 55, ROOM_114.x + 26, 112], x: ROOM_114.x },
  { id: 'award', floor: 'og1', kind: 'award', box: [392, 62, 418, 80], x: 392, y: 62 },
];
/** The floors with the lift's panel beside its door (art/furniture.js liftFrame, art/rooms.js). */
export const LIFT_FLOORS = ['og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];

/** What of it stands today, on the floors `on` says yes to. */
export function roomThings(on) {
  const list = [], shown = new Set(shownThings().map(m => m.thing));
  for (const t of THINGS) if (on(t.floor) && !t.gives?.some(g => shown.has(g))) list.push(t);
  // off the wall for some days (art/leftovers.js noRadiator), the fixture knows
  const heat = on('og2') && fixturesOn('og2').find(x => x.id === 'radiatorIt');
  if (heat) list.push({ id: 'radiatorIt', kind: 'radiator', floor: 'og2', box: [heat.x, 98, heat.x + 43, 112], x: heat.x });
  for (const f of LIFT_FLOORS) if (on(f)) list.push({ id: `liftButton:${f}`, kind: 'liftbutton', floor: f, box: [353, 84, 358, 93], x: 353 });
  return list;
}
export function resetRooms() { ROOM_114.dark = 0; }

// ---------- helpers ----------
/** A box as the painters draw it, in the live picture. */
const box = (x, y, w, h, c) => { lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, c); };
/** How high above the floor something is `t` seconds after it was dropped from
 *  `h`: it falls, and hops twice. */
function hopsAt(t, h) {
  const fall = Math.sqrt(h / 160);
  if (t < fall) return h - 160 * t * t;
  let u = t - fall;
  for (const [top, dur] of [[h * 0.22, 0.36], [h * 0.07, 0.22]]) { if (u < dur) { const k = u / dur; return top * 4 * k * (1 - k); } u -= dur; }
  return 0;
}
/** The letters of a sign painted from `x0`: [x, letter, width] each. */
function lettersFrom(s, x0) { const out = []; let cx = x0; for (const ch of s) { const w = signWidth(ch); if (ch !== ' ') out.push([cx, ch, w - 1]); cx += w; } return out; }
/** The boss, if he is to be seen within `d` of `x` on the fifth floor. */
const bossNear = (x, d) => { const b = HOUSE.wichtig; return b?.visible && b.floor === 'og5' && !b.inCab && Math.abs(b.x - x) < d ? b : null; };

// the anteroom's landscape, column by column, so that it can hang askew
function landscape(x, y, dyAt) {
  for (let i = 0; i < 30; i++) {
    const X = x + i, Y = y + dyAt(i), edge = i === 0 || i === 29;
    lrect(X, Y, 1, 20, INK);
    if (edge) continue;
    lrect(X, Y + 1, 1, 18, '#c9a227');
    if (i > 1 && i < 28) lrect(X, Y + 2, 1, 16, '#7aa0b8');
    if (i > 4 && i < 25) lrect(X, Y + 8, 1, 8, '#5a7a4e');
  }
}
// who else was the employee of the month, in the frame's 18 by 22 from (x, y)
const EMPLOYEES = [
  // the printer: it has never been ill
  (x, y, a) => { lrect(x + 5, y + 5, 8, 5, '#f4f4ef'); box(x + 3, y + 9, 12, 10, '#d9dde2'); lrect(x + 5, y + 12, 5, 2, '#2a3039'); lrect(x + 12, y + 12, 1, 1, blink(a, 2) ? '#5dff8a' : '#2f9e5b'); },
  (x, y, a) => drawCat(x + 9, y + 19, 1, 0, true, Math.floor(a * 3) % 2),
  (x, y) => { for (let r = 0; r < PLANT.length; r++) for (let i = 0; i < PLANT[r].length; i++) { const c = PLANT_PAL[PLANT[r][i]]; if (c) lrect(x + 3 + i, y + 5 + r, 1, 1, c); } },
  // and the boss, by his own vote
  (x, y) => { lrect(x + 4, y + 2, 10, 10, '#efc4a0'); lrect(x + 4, y + 1, 10, 3, '#c9cbcf'); lrect(x + 6, y + 6, 1, 1, INK); lrect(x + 10, y + 6, 1, 1, INK); lrect(x + 7, y + 9, 4, 1, '#9b2c2c'); lrect(x + 3, y + 12, 12, 10, '#4a5160'); lrect(x + 8, y + 12, 2, 6, '#9b2c2c'); },
];
/** What the lift's display answers to whoever presses again and again. Machines speak English. */
const LIFT_WORDS = ['I HEARD YOU', 'STILL COMING', 'TAKE THE STAIRS'];
const CABLES = ['#d9534f', '#f2c230', '#3b82c4', '#e9ecef', '#2f9e5b', '#8a5a9e'];

export const ROOM_KINDS = {
  // ---- the fifth floor ----
  // the landscape hangs askew, to one side and to the other; the third time it
  // comes off its nail, and behind it is what is behind such pictures. Every
  // other safe stands open: a golf ball, on velvet
  painting: {
    lasts: p => p.sound === 'thud' ? 3.4 : 2.6,
    sounds: ['creak', 'thud'],
    poke(th, p) { const falls = p.n % 3 === 0; lookRound('og5', th.x + 15, falls ? '!' : '?'); return falls ? 'thud' : 'creak'; },
    draw(th, p, a) {
      const { x, y } = th;
      lrect(x, y, 30, 20, WALL.anteroom);
      if (p.sound === 'creak') {
        const k = a < 0.15 ? a / 0.15 : a > 2.2 ? Math.max(0, (2.6 - a) / 0.4) : 1;
        const lean = (p.n % 2 ? 1 : -1) * k * (4 + Math.sin(a * 13) * 2 * Math.max(0, 1 - a / 1.1));
        landscape(x, y, i => Math.round(lean * (i / 29 - 0.5)));
        return;
      }
      box(x + 5, y + 1, 20, 17, '#8a929c'); lrect(x + 6, y + 2, 18, 1, '#b5bcc4');
      if (p.n % 6 === 0) {
        lrect(x + 7, y + 4, 16, 12, '#23262d'); lrect(x + 11, y + 12, 9, 4, '#7a2436'); lrect(x + 12, y + 11, 7, 1, '#9b2c47');
        lrect(x + 14, y + 8, 3, 3, '#f4f4ef'); lrect(x + 16, y + 10, 1, 1, '#c9cbcf'); if (blink(a, 1.2)) lrect(x + 13, y + 7, 1, 1, '#fff6c0');
      } else {
        lrect(x + 7, y + 4, 16, 1, '#6d747e'); lrect(x + 7, y + 15, 16, 1, '#6d747e'); lrect(x + 11, y + 6, 7, 7, INK); lrect(x + 12, y + 7, 5, 5, '#c9cfd6');
        // the dial goes a notch and back, by itself
        const [dx, dy] = [[0, -2], [2, 0], [0, 2], [-2, 0]][Math.floor(a * 2) % 4]; lrect(x + 14, y + 9, 1, 1, INK); lrect(x + 14 + dx, y + 9 + dy, 1, 1, '#d94141');
        lrect(x + 20, y + 8, 2, 4, '#5c6474');
      }
      // the picture itself, leaning against the wall under it
      const k = Math.min(1, a / 0.34), hop = a > 0.34 && a < 0.5 ? 1 : 0;
      landscape(x, y, i => Math.round(k * k * 37) - hop + (k === 1 && i > 20 ? 1 : 0));
    },
  },
  // the tall cabinet: what is filed there is the boss's, and it rolls out
  golfdrawer: {
    lasts: 2.8,
    sounds: ['drawer'],
    poke(th, p) { lookRound('og5', th.x, p.n % 3 ? '...' : 'anger'); return 'drawer'; },
    draw(th, p, a) {
      const { x } = th, out = Math.min(1, a / 0.2, (2.8 - a) / 0.2);
      if (out > 0.4) { lrect(x + 1, 89, 13, 3, '#23262d'); box(x - 1, 91, 17, 8, '#b9c2ca'); lrect(x + 5, 94, 5, 1, '#6d7680'); lrect(x, 99, 15, 1, 'rgba(28,31,43,0.35)'); }
      const n = p.n % 3 ? 1 : 7;
      for (let i = 0; i < n; i++) {
        const t = a - 0.2 - i * 0.13;
        if (t < 0) continue;
        // out over the edge, down, two hops, and off to one side
        const dir = i % 3 === 2 ? 1 : -1, bx = Math.round(x + 5 + (i * 3) % 6 + dir * t * (15 + (i * 5) % 9)), by = Math.round(118 + i % 3 - hopsAt(t, 28));
        if (bx > 290) continue;
        lrect(bx, by, 3, 3, '#f4f4ef'); lrect(bx + 2, by + 2, 1, 1, '#b9bec6'); lrect(bx, by + 3, 3, 1, 'rgba(28,31,43,0.3)');
      }
    },
  },
  // the boss's portrait from 2011: it opens its eyes and winks, with a gleam;
  // poked on and on it has had enough. He himself never has enough of it
  bossface: {
    lasts: 2,
    sounds: ['bling', 'ahem'],
    poke(th, p) {
      const cross = p.streak >= 3, boss = bossNear(th.x, 140);
      if (boss) emote(boss, cross ? 'sweat' : 'heart', 1.8); else lookRound('og5', th.x, cross ? '!' : '?');
      return cross ? 'ahem' : 'bling';
    },
    draw(th, p, a) {
      const x = th.x + 5, y = th.y + 5, cross = p.sound === 'ahem';
      if (cross) {
        lrect(x, y + 1, 6, 5, '#e79a7c'); lrect(x, y + 1, 2, 1, INK); lrect(x + 4, y + 1, 2, 1, INK); lrect(x + 1, y + 2, 1, 1, INK); lrect(x + 4, y + 2, 1, 1, INK);
        lrect(x + 1, y + 4 + (blink(a, 4) && a < 0.9 ? 0 : 1), 4, 1, '#7a2020');
        return;
      }
      const wink = a > 0.5 && a < 1.05;
      lrect(x + 1, y + 2, 1, 1, INK); if (wink) lrect(x + 3, y + 2, 2, 1, '#a8744e'); else lrect(x + 4, y + 2, 1, 1, INK);
      lrect(x + 1, y + 4, 4, 1, '#9b2c2c'); lrect(x + 3, y + 4, 1, 1, '#f4f4ef');
      if (a < 0.5 || a > 1.3) return;
      const s = a < 0.95 ? 2 : 1, gx = x + 5, gy = y + 4;
      lrect(gx - s, gy, 2 * s + 1, 1, '#fff6c0'); lrect(gx, gy - s, 1, 2 * s + 1, '#fff6c0'); lrect(gx, gy, 1, 1, '#ffffff');
    },
  },
  // his vision goes out of focus, hunts, and comes back
  vision: {
    lasts: 2.6,
    sounds: ['focus'],
    poke(th) { lookRound('og5', th.x + 20, '?'); return 'focus'; },
    draw(th, p, a) {
      const { x, y } = th, s = tx('sign.vision'), at = x + Math.max(2, Math.floor((40 - signWidth(s) + 1) / 2));
      const off = Math.round(a < 0.25 ? a / 0.25 * 4 : 4 * Math.abs(Math.cos((a - 0.25) * 2.7)) * (1 - (a - 0.25) / 2.35));
      lrect(x + 1, y + 1, 38, 10, '#28365a');
      if (!off) { text3(lx, s, at, y + 3, '#f6d98a'); return; }
      lx.save(); lx.beginPath(); lx.rect(x + 1, y + 1, 38, 10); lx.clip();
      const pale = `rgba(246,217,138,${(0.52 - off * 0.05).toFixed(2)})`;
      text3(lx, s, at - off, y + 3, pale); text3(lx, s, at + off, y + 3, pale); if (off > 1) { text3(lx, s, at, y + 2, pale); text3(lx, s, at, y + 4, pale); }
      lx.restore();
    },
  },
  // ---- the fourth floor ----
  // the employee of the month: the photo is taken again, of somebody else
  employee: {
    lasts: 2.8,
    sounds: ['shutter'],
    // the moment in which he has eyes (render/moments.js) is his own
    poke(th, p) { if (playing('portrait')) return null; lookRound('og4', th.x + 11, p.n % EMPLOYEES.length ? '?' : 'heart'); return 'shutter'; },
    draw(th, p, a) {
      const x = th.x + 2, y = th.y + 2;
      lrect(x, y, 18, 22, a < 0.12 ? '#ffffff' : '#dfe8ee');
      if (a < 0.12) return;
      EMPLOYEES[(p.n - 1) % EMPLOYEES.length](x, y, a);
      if (a < 0.4) lrect(x, y, 18, 22, `rgba(255,255,255,${(0.9 * (1 - (a - 0.12) / 0.28)).toFixed(2)})`);
    },
    light: (th, p, a) => [a < 0.3 ? { x: th.x + 11, y: th.y + 12, r: 40, cut: 0.6, glow: 0.4 * (1 - a / 0.3), c: '255,255,255' } : null],
  },
  // Torben's board: a card makes it to the last column and is sent back; the
  // fourth one stays there, and that is a feeling
  kanban: {
    lasts: 3,
    sounds: ['rustle'],
    poke(th, p) { lookRound('og4', th.x + 26, p.n % 4 ? '...' : 'heart'); return 'rustle'; },
    draw(th, p, a) {
      const { x, y } = th, cards = kanbanCards(x, y), open = cards.filter(c => c[3] < 2), one = open[(p.n - 1) % open.length], stays = p.n % 4 === 0;
      lrect(x + 1, y + 1, 50, 28, '#f4f6f7'); for (const cx of [x + 17, x + 34]) lrect(cx, y + 2, 1, 26, '#c9d2da');
      for (const c of cards) if (c !== one) lrect(c[0], c[1], 4, 4, c[2]);
      const to = x + 42, k = a < 0.9 ? a / 0.9 : a < 1.9 || stays ? 1 : 1 - (a - 1.9) / 0.35, cx = Math.round(lerp(one[0], to, k)), cy = one[1] - (k > 0 && k < 1 ? 1 : 0);
      lrect(cx - 1, cy - 1, 6, 6, INK); lrect(cx, cy, 4, 4, one[2]);
      if (stays && a > 1 && a < 2.2) for (const [dx, dy] of [[-4, 0], [7, 1], [1, -4], [4, 7]]) if (blink(a + dx, 3)) lrect(cx + dx, cy + dy, 1, 1, '#e0a91a');
      if (!stays && a > 1.9 && a < 2.5) lrect(cx + 1, cy + 1, 2, 2, '#c0392b');
    },
  },
  // FAIL FAST: it is off the wall before anybody could have caught it, and up again
  failfast: {
    lasts: 1.9,
    sounds: ['paper'],
    poke(th, p) { lookRound('og4', th.x + 22, p.n % 3 ? '!' : 'idea'); return 'paper'; },
    draw(th, p, a) {
      const { x, y } = th, down = Math.min(1, a / 0.26), up = a < 1.45 ? 0 : Math.min(1, (a - 1.45) / 0.35);
      const drop = Math.round((down * down - up * (2 - up)) * 50), s = tx('sign.fail_fast');
      lrect(x, y, 44, 12, WALL.torben);
      box(x, y + drop, 44, 12, '#2f9e5b'); text3(lx, s, x + Math.max(2, Math.floor((44 - signWidth(s) + 1) / 2)), y + drop + 3, '#eafff1');
      const d = a - 0.26;
      if (d > 0 && d < 0.5) for (const [sx, dir] of [[x - 2, -1], [x + 44, 1]]) lrect(sx + dir * Math.round(d * 10), 117 - Math.round(d * 6), 2, 2, `rgba(220,214,198,${(0.8 * (1 - d / 0.5)).toFixed(2)})`);
    },
  },
  // his hoop: a crumpled idea flies at it, and every third goes in
  hoop: {
    lasts: 2.2,
    sounds: ['rim', 'swish'],
    poke(th, p) { const sinks = p.n % 3 === 0; lookRound('og4', th.x - 30, sinks ? 'heart' : '...'); return sinks ? 'swish' : 'rim'; },
    draw(th, p, a) {
      const { x, y } = th, sinks = p.sound === 'swish', T = 0.55, from = [x - 62, y + 48], to = sinks ? [x + 6, y + 7] : [x + 1, y + 7];
      let bx, by;
      if (a < T) { const k = a / T; bx = lerp(from[0], to[0], k); by = lerp(from[1], to[1], k) - 26 * 4 * k * (1 - k) * 0.8; }
      else {
        const t = a - T, h = 118 - to[1];
        bx = sinks ? to[0] + Math.min(1, t) * 2 : to[0] - t * (p.n % 2 ? 22 : 34); by = 118 - hopsAt(sinks ? Math.max(0, t - 0.12) : t, h);
        // the net gives, the rim shakes
        if (sinks && t < 0.35) { lrect(x + 4, y + 13, 1, 3, '#7d848f'); lrect(x + 9, y + 13, 1, 3, '#7d848f'); lrect(x + 6, y + 15, 2, 1, '#7d848f'); }
        if (!sinks && t < 0.3) lrect(x + 2, y + 9 + (blink(t, 14) ? 1 : 0), 10, 1, '#ff9a4a');
      }
      bx = Math.round(bx); by = Math.round(by);
      lrect(bx - 1, by - 1, 5, 5, INK); lrect(bx, by, 3, 3, '#f4f4ef'); lrect(bx + 1, by + 1, 1, 1, '#b9bec6');
    },
  },
  // ---- the third floor ----
  // the floor's network cabinet: its lights go out, red, and come back one by
  // one, and everybody on the floor has noticed
  netcabinet: {
    lasts: 3,
    sounds: ['outage'],
    poke() { lookAll('og3', '?'); return 'outage'; },
    draw(th, p, a) {
      const { x, y } = th;
      lrect(x + 3, y + 10, 10, 4, '#161a22');
      for (let i = 0; i < 5; i++) {
        const back = a > 1.8 + i * 0.2;
        lrect(x + 4 + i * 2, y + 11, 1, 1, a < 0.5 ? '#2a2e36' : back ? (blink(a + i * 0.3, 3) ? '#5dff8a' : '#2f9e5b') : blink(a, 2) ? '#ff4d4d' : '#5a1a1a');
      }
    },
    light: (th, p, a) => [a > 0.5 && a < 1.8 && blink(a, 2) ? { x: th.x + 8, y: th.y + 12, r: 16, cut: 0.4, glow: 0.3, c: '255,80,70' } : null],
  },
  // two bins, two colours, one bag: what is in the green one moves over into
  // the blue one, and back. The third time somebody looks out
  bins: {
    lasts: 1.8,
    sounds: ['rustle', 'squeak'],
    poke(th, p) { const who = p.n % 3 === 0; lookRound('og3', th.x + 10, who ? '!' : '?'); return who ? 'squeak' : 'rustle'; },
    draw(th, p, a) {
      const X = [th.x, th.x + 12], lid = (i, up) => { lrect(X[i] + 1, 106, 7, 2, WALL.corridor); lrect(X[i] + 1, 106 - up, 7, 2, i ? '#3b82c4' : '#2f9e5b'); };
      if (p.sound === 'squeak') {
        const i = (p.n / 3) % 2, up = a < 0.2 || a > 1.6 ? 1 : 4;
        lid(i, up); if (up < 4) return;
        lrect(X[i] + 1, 104, 7, 5, '#0c0d10');
        if (!(a > 0.8 && a < 0.92)) { const g = a < 0.7 ? 0 : a < 1.2 ? 1 : 0; lrect(X[i] + 2 + g, 105, 1, 2, '#ffe9a8'); lrect(X[i] + 5 + g, 105, 1, 2, '#ffe9a8'); }
        return;
      }
      const from = p.n % 2 ? 0 : 1, to = 1 - from, k = (a - 0.2) / 0.75;
      lid(from, a < 0.5 ? 3 : 0); lid(to, a > 0.55 && a < 1.1 ? 3 : 0);
      if (k < 0 || k > 1) return;
      const bx = Math.round(lerp(X[from] + 3, X[to] + 3, k)), by = Math.round(105 - 15 * 4 * k * (1 - k));
      lrect(bx - 1, by - 1, 5, 5, INK); lrect(bx, by, 3, 3, '#f4f4ef'); lrect(bx + (blink(a, 6) ? 0 : 2), by + 1, 1, 1, '#b9bec6');
    },
  },
  // ---- the IT office ----
  // the whiteboard says what it says. Somebody has wiped a letter of it, and
  // it is written again, underlined twice
  whiteboard: {
    lasts: 3,
    sounds: ['squeak'],
    poke(th) {
      const m = CH.mueller;
      if (m.visible && !m.off && !m.inElev && !m.upstairs && m.x > 520) emote(m, 'anger', 1.8); else lookRound('og2', th.x + 26, '!');
      return 'squeak';
    },
    draw(th, p, a) {
      const all = lettersFrom(tx('sign.hands_off'), th.x + 4), [cx, ch, w] = all[((p.n - 1) * 4) % all.length], y = 80;
      if (a < 1.7) {
        const k = Math.min(1, a / 0.3), len = Math.min(Math.round(k * 9), 584 - cx - w);
        lrect(cx, y, w, 5, '#f4f6f7'); if (k < 1) text3(lx, ch, cx, y, 'rgba(217,65,65,0.5)');
        for (const [dy, al] of [[1, 0.3], [2, 0.42], [3, 0.26]]) lrect(cx + dy - 1, y + dy, w + len, 1, `rgba(217,65,65,${al})`);
        return;
      }
      // written over, darker than the rest, and a second line under it
      lrect(cx, y, w, 5, '#f4f6f7'); text3(lx, ch, cx, y, '#a81f1f');
      lrect(th.x + 4, 88, Math.round(Math.min(1, (a - 1.9) / 0.4) * 40), a > 1.9 ? 1 : 0, '#d94141');
    },
  },
  // the ticket display: a poke is a ticket. The fifth is one closed
  tickets: {
    lasts: 2.2,
    sounds: ['beep', 'chime', 'dead'],
    poke(th, p) {
      if (powerOut()) return 'dead';
      const done = p.n % 5 === 0;
      lookRound('og2', th.x + 18, done ? 'heart' : p.streak >= 3 ? 'sweat' : '...');
      return done ? 'chime' : 'beep';
    },
    draw(th, p, a) {
      if (p.sound === 'dead') return;
      const { x } = th, done = p.sound === 'chime';
      lrect(x + 1, 59, 34, 13, '#1a1e26'); text3(lx, 'TICKETS', x + 2, 60, '#7fe3ff');
      if (done) text3(lx, 'CLOSED 1', x + 2, 66, '#5dff8a'); else if (blink(a, 1.6)) text3(lx, `NEW ${Math.min(99, p.streak)}`, x + 2, 66, '#ff6b5a');
    },
  },
  // the drawer every IT has: whatever is taken out of it, the rest comes along
  cables: {
    lasts: 3,
    sounds: ['drawer'],
    poke(th, p) { lookRound('og2', th.x, p.n % 3 ? '...' : 'anger'); return 'drawer'; },
    draw(th, p, a) {
      const { x } = th, out = Math.min(1, a / 0.2, (3 - a) / 0.2);
      if (out < 0.4) return;
      lrect(x + 1, 101, 13, 3, '#23262d');
      // the tangle swells up out of it, a loop at a time
      const grown = Math.min(1, (a - 0.15) / 0.8, (3 - a) / 0.4), n = Math.max(0, Math.round(grown * 7));
      for (let i = 0; i < n; i++) {
        // a loop of cable: a flat ring with its shadow under it, wider than the drawer it came from
        const cx = x + 1 + (i * 5 + p.n * 3) % 13, cy = 99 - (i * 4) % 9, r = 3 + i % 3, c = CABLES[(i + p.n) % CABLES.length], px = [];
        for (let s = 0; s < 20; s++) { const g = s / 20 * Math.PI * 2; px.push([Math.round(cx + Math.cos(g) * r), Math.round(cy + Math.sin(g) * (r - 1))]); }
        for (const [X, Y] of px) lrect(X, Y + 1, 1, 1, 'rgba(28,31,43,0.55)');
        for (const [X, Y] of px) lrect(X, Y, 1, 1, c);
      }
      box(x - 1, 103, 17, 8, '#b9c2ca'); lrect(x + 5, 106, 5, 1, '#6d7680'); lrect(x, 111, 15, 1, 'rgba(28,31,43,0.35)');
      if (grown < 0.6) return;
      // and one end hangs down over the front, a plug or, by its tail, a mouse
      const sw = Math.round(Math.sin(a * 5) * 2 * Math.max(0.3, 1 - a / 3)), c = CABLES[p.n % CABLES.length];
      for (let i = 0; i < 9; i++) lrect(x + 2 + Math.round(sw * i / 9), 103 + i, 1, 1, c);
      if (p.n % 3) { lrect(x + 1 + sw, 112, 3, 3, INK); lrect(x + 1 + sw, 115, 1, 1, '#c9a227'); lrect(x + 3 + sw, 115, 1, 1, '#c9a227'); }
      else { lrect(x + sw, 112, 5, 7, INK); lrect(x + 1 + sw, 113, 3, 5, '#e9ecef'); lrect(x + 2 + sw, 113, 1, 2, '#7d8792'); }
    },
  },
  // the radiator: five is Müller's, two is Egon's, and it knocks either way
  radiator: {
    lasts: 2.8,
    sounds: ['pipes'],
    poke(th, p) { lookRound('og2', th.x + 20, p.n % 2 ? 'sweat' : '...'); return 'pipes'; },
    draw(th, p, a) {
      const { x } = th, hot = p.n % 2 === 1, up = Math.min(2, Math.floor(a * 12));
      lrect(x + 40, 100, 2, 2, blink(a, 4) && a < 0.6 ? '#ffb3ad' : hot ? '#ff4d4d' : '#5aa9ff');
      box(x + 37, 88 - up, 9, 9, hot ? '#5a1a1a' : '#16304a'); text3(lx, hot ? '5' : '2', x + 40, 90 - up, hot ? '#ff8a6a' : '#9fd3ff');
      for (let i = 0; i < 8; i++) {
        const k = (a * (hot ? 0.8 : 0.4) + i / 8 + (i % 3) * 0.13) % 1, al = (1 - k * 0.8) * Math.min(1, a / 0.3, (2.8 - a) / 0.5);
        if (al < 0.03) continue;
        // heat goes up in waves; what is left of it at two comes down as cold
        const X = x + 2 + i * 5 + Math.round(Math.sin(k * 7 + i) * 1.4);
        if (hot) { const Y = Math.round(94 - k * 20); lrect(X, Y, 1, 2, `rgba(217,65,30,${al.toFixed(2)})`); lrect(X + 1, Y + 2, 1, 2, `rgba(224,112,42,${al.toFixed(2)})`); }
        else { const Y = Math.round(100 + k * 14); lrect(X - 1, Y, 3, 1, `rgba(59,130,196,${al.toFixed(2)})`); lrect(X, Y - 1, 1, 3, `rgba(59,130,196,${al.toFixed(2)})`); }
      }
      // the knocks go through it from end to end
      for (const t0 of [0, 0.24, 0.62]) if (a > t0 && a < t0 + 0.12) for (let i = 4; i < 38; i += 8) lrect(x + i, 99, 1, 10, '#ffffff');
    },
    light: (th, p, a) => [p.n % 2 ? { x: th.x + 20, y: 100, r: 30, cut: 0.35, glow: 0.12 * Math.min(1, a / 0.3, (2.8 - a) / 0.5), c: '255,150,90' } : null],
  },
  // ---- the first floor ----
  // the neon sign loses a letter, two of them, and then all but a word of its own
  neon: {
    lasts: p => p.word ? 3.6 : 2.2,
    sounds: ['zap'],
    // the moment in which it goes half dark (render/moments.js) plays by itself
    poke(th, p) {
      if (playing('mindset')) return null;
      p.word = p.streak >= 3 || p.n % 4 === 0;
      lookRound('og1', th.x + 17, p.word ? '!' : '?');
      return 'zap';
    },
    draw(th, p, a) {
      const all = lettersFrom(tx('sign.mindset'), th.x + 3), y = th.y + 3, left = tx('sign.mindset_left'), end = p.word ? 3.6 : 2.2;
      let lit;
      if (p.word) { let i = 0; lit = all.map(([, ch]) => { if (ch === left[i]) { i++; return true; } return false; }); }
      else { const out = new Set(Array.from({ length: Math.min(2, p.streak) }, (_, i) => ((p.n + i) * 3) % all.length)); lit = all.map((_, i) => !out.has(i)); }
      const wild = a < 0.45 || a > end - 0.35;
      lrect(th.x + 1, th.y + 1, 33, 9, '#2a1f33');
      all.forEach(([cx, ch], i) => { const on = wild ? Math.floor(a * 26 + i * 5) % 3 !== 0 : lit[i]; text3(lx, ch, cx, y, on ? (p.word && !wild ? '#ff9ae4' : '#ff6bd5') : '#4a3350'); });
      if (a < 0.4) for (let i = 0; i < 4; i++) if (blink(a + i * 0.06, 9)) lrect(th.x + 4 + (i * 11) % 30, th.y + 12 + Math.round(a * 20) + i % 3, 1, 1, '#fff6c0');
    },
  },
  // Lena's softbox goes off, and whoever stands nearest is ready for it; the
  // third in a row was one too many for its bulb
  softbox: {
    lasts: p => p.sound === 'zap' ? 2 : 0.9,
    sounds: ['shutter', 'zap'],
    poke(th, p) { const burnt = p.streak % 3 === 0; lookRound('og1', th.x + 6, burnt ? '!' : 'heart'); return burnt ? 'zap' : 'shutter'; },
    draw(th, p, a) {
      const { x } = th;
      if (p.sound === 'zap') {
        lrect(x + 1, 93, 10, 5, a < 0.12 ? '#ffffff' : '#8a8478'); lrect(x + 4, 94, 4, 2, '#3b3a36');
        for (const t0 of [0.1, 0.4, 0.7]) { const k = (a - t0) / 1.2; if (k < 0 || k > 1) continue; const s = 2 + Math.round(k * 3); lrect(x + 5 - (s >> 1) + Math.round(Math.sin(k * 5 + t0 * 4) * 2), 91 - s - Math.round(k * 14), s, s, `rgba(90,96,108,${(0.75 * (1 - k)).toFixed(2)})`); }
        return;
      }
      const k = 1 - a / 0.9;
      lrect(x + 1, 93, 10, 5, '#ffffff');
      if (a < 0.3) for (const [dx, dy, w, h] of [[-9, 95, 7, 1], [14, 95, 7, 1], [5, 82, 1, 8], [-4, 86, 2, 2], [14, 86, 2, 2], [-4, 102, 2, 2], [14, 102, 2, 2]]) lrect(x + dx, dy, w, h, '#fffbe6');
      for (const r of [22, 15, 9]) lrect(x + 6 - r, 95 - Math.round(r * 0.7), r * 2, Math.round(r * 1.4), `rgba(255,255,250,${(0.22 * k).toFixed(3)})`);
    },
    light: (th, p, a) => [p.sound === 'shutter' ? { x: th.x + 6, y: 95, r: 110, cut: 0.9, glow: 0.5 * Math.max(0, 1 - a / 0.5), c: '255,255,250' } : null],
  },
  // room 1.14, which nobody booked: a knock, and the light goes out. Knocked
  // at again, somebody looks through the glass
  knock: {
    lasts: 3.8,
    sounds: ['knock'],
    poke(th) { ROOM_114.dark = clock + 3.8; lookRound('og1', th.x + 13, '?'); return 'knock'; },
    draw(th, p, a) {
      const { x } = th;
      for (const t0 of [0, 0.18, 0.36]) if (a > t0 && a < t0 + 0.12) for (const [dx, dy] of [[13, 80], [17, 80], [15, 78], [15, 82]]) lrect(x + dx, dy, 1, 1, '#6b5836');
      if (p.streak < 2 || a < 0.9 || a > 2.9 || (a > 1.9 && a < 2.02)) return;
      lrect(x + 7, 78, 1, 1, '#f4f4ef'); lrect(x + 9, 78, 1, 1, '#f4f4ef');
    },
  },
  // the framed award: its golden seal comes off, and under it is the place it was for
  award: {
    lasts: 2.4,
    sounds: ['tink'],
    poke(th) { lookRound('og1', th.x + 13, '...'); return 'tink'; },
    draw(th, p, a) {
      const { x, y } = th, h = 118 - (y + 7);
      lrect(x + 10, y + 7, 6, 6, '#f4f4ef'); text3(lx, '2', x + 11, y + 8, '#7d848f');
      const sx = Math.round(x + 10 + a * (p.n % 2 ? 9 : -9)), sy = Math.round(118 - hopsAt(a, h));
      lrect(sx, sy - 1, 6, 6, '#a8862e'); lrect(sx + 1, sy, 4, 4, blink(a, 3) ? '#f0d77a' : '#c9a227');
    },
  },
  // the lift's button, on every floor: it lights up, and it does not come any
  // faster. Pressed again and again, it says so. While the lift is out of
  // order (week/calendar.js elevBroken), it is dead
  liftbutton: {
    lasts: p => p.sound === 'buzz' ? 4 : 1.8,
    sounds: ['beep', 'buzz', 'dead'],
    poke: (th, p) => elevBroken() ? 'dead' : p.streak >= 3 ? 'buzz' : 'beep',
    draw(th, p, a) {
      const { x } = th;
      if (p.sound === 'dead') { if (blink(a, 1.5)) lineSays('ERR', 324, 54, 18, '#ff4d4d', 0); else lrect(324, 54, 18, 5, '#1a1e26'); return; }
      lrect(x + 1, 86 + (p.n % 2 ? 3 : 0), 3, 2, p.sound === 'buzz' ? (blink(a, 4) ? '#ff4d4d' : '#5a1a1a') : '#f2a23a');
      if (p.sound === 'buzz') lineSays(LIFT_WORDS[p.streak % LIFT_WORDS.length], 324, 54, 18, '#f2a23a', a);
    },
    light: (th, p, a) => [p.sound === 'dead' ? null : { x: th.x + 2, y: 88, r: 9, cut: 0.3, glow: 0.2 * Math.min(1, ((p.sound === 'buzz' ? 4 : 1.8) - a) / 0.4), c: p.sound === 'buzz' ? '255,90,74' : '255,180,80' }],
  },
};
