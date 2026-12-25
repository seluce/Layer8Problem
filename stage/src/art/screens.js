import { clock, env, wichtigNear } from '../sim/state.js';
import { deskShows } from '../sim/acts.js';
import { slotOf } from '../sim/places.js';
import { DAY } from '../week/calendar.js';
import { LIFE } from '../sim/lives.js';
import { INK, lx } from './sprites.js';
import { text3 } from './rooms.js';

// What is on the monitors of the house when no event has put anything there
// (the play test of 15.12.2026: "other things on Müller's monitor now and
// then, and on the others'"). Every program paints the 18 by 14 of a screen
// at x, y. Which one runs comes from whose desk it is and the minute alone
// (programOn): no state, no dice, so that a day looks the same twice. In the
// game only (src/embed.js): the recorded pages keep the two they were held
// against, Müller's log and Kevin's blocks, and the other desks stay dark.
export const PROGRAMS_LIVE = { on: false };
const p = (x, y, w, h, c) => { lx.fillStyle = c; lx.fillRect(x, y, w, h); };
const W18 = 18, H14 = 14;

/** Müller, as the staff directory has him: five by six. */
const face18 = (x, y) => { p(x, y, 5, 2, '#6b4a30'); p(x, y + 2, 5, 3, '#efc4a0'); p(x + 1, y + 3, 1, 1, INK); p(x + 3, y + 3, 1, 1, INK); p(x, y + 5, 5, 2, '#5c6b66'); };

export const PROGRAMS = {
  // the log of a server, green on black, a line at a time
  log(x, y, t) {
    p(x, y, W18, H14, '#0b1410');
    for (let r = 0; r < 6; r++) p(x + 1, y + 1 + r * 2, 3 + Math.floor((Math.sin(r * 3.1 + Math.floor(t * 2)) + 1) * 6), 1, '#4ade80');
    if (Math.floor(t * 2) % 2) p(x + 1, y + 12, 2, 1, '#4ade80');
  },
  // a script, indented and in colours; the cursor stands where he stopped thinking
  code(x, y, t) {
    p(x, y, W18, H14, '#1c1f2b'); p(x, y, 2, H14, '#2c313b');
    const rows = [[0, 5, '#c58af9'], [2, 8, '#7fe3ff'], [4, 6, '#f2c230'], [4, 9, '#9aa3ad'], [2, 4, '#c58af9'], [0, 7, '#5dff8a']], at = Math.floor(t / 3) % 6;
    rows.forEach(([dx, w, c], r) => { p(x + 3 + dx, y + 1 + r * 2, w, 1, c); if (r === at && Math.floor(t * 2) % 2) p(x + 3 + dx + w, y + 1 + r * 2, 1, 1, '#ffffff'); });
  },
  // monitoring: three curves, and one of them is the mail server
  graph(x, y, t) {
    p(x, y, W18, H14, '#0f1a24'); for (let r = 3; r < H14; r += 4) p(x, y + r, W18, 1, '#1f2b36');
    for (let i = 0; i < W18; i++) { const u = i + Math.floor(t * 2); p(x + i, y + 9 + Math.round(Math.sin(u * 0.7) * 1.6), 1, 1, '#5dff8a'); p(x + i, y + 4 + Math.round(Math.sin(u * 0.31) * 2 + Math.sin(u * 1.9)), 1, 1, u % 23 > 19 ? '#ff5a4a' : '#f2a23a'); }
  },
  // a spreadsheet: the one program that always looks like work
  sheet(x, y, t) {
    p(x, y, W18, H14, '#f4f6f7'); p(x, y, W18, 2, '#2f9e5b');
    for (let r = 3; r < H14; r += 2) p(x, y + r, W18, 1, '#c9d2da'); for (let c = 4; c < W18; c += 5) p(x + c, y + 2, 1, H14 - 2, '#c9d2da');
    const k = Math.floor(t / 2.4); if (PROGRAMS_LIVE.on) p(x + (k * 5 % 4) * 5, y + 4 + (k * 3 % 5) * 2, k * 5 % 4 === 3 ? 3 : 4, 1, '#2f5f9e');
  },
  // solitaire: three piles and a card on its way
  cards(x, y, t) {
    p(x, y, W18, H14, '#1f7a43');
    for (let c = 0; c < 4; c++) { const n = 1 + c % 3; for (let r = 0; r <= n; r++) p(x + 1 + c * 4, y + 5 + r * 2, 3, 3, r === n ? '#ffffff' : '#c9d2da'); p(x + 2 + c * 4, y + 6 + n * 2, 1, 1, c % 2 ? '#e0453a' : INK); }
    const k = t % 3; p(x + 1, y + 1, 3, 3, '#3b6ea8'); p(x + 6 + Math.round(Math.min(1, k) * 7), y + 1, 3, 3, '#ffffff'); p(x + 7 + Math.round(Math.min(1, k) * 7), y + 2, 1, 1, '#e0453a');
  },
  // minesweeper, and now and then the last field he opened
  mines(x, y, t) {
    p(x, y, W18, H14, '#9aa3ad'); const open = Math.floor(t / 1.6) % 14;
    for (let i = 0; i < 24; i++) { const c = i % 6, r = Math.floor(i / 6), o = (i * 7) % 24 < open + 5; p(x + c * 3, y + 1 + r * 3, 2, 2, o ? '#e9ecef' : '#5c6474'); if (o && i % 3 === 0) p(x + c * 3, y + 1 + r * 3, 1, 1, ['#2f5f9e', '#2f9e5b', '#e0453a'][i % 9 / 3]); }
    if (open === 13) p(x + 9, y + 7, 2, 2, '#e0453a');
  },
  // the news: a headline, a picture, two columns nobody reads
  news(x, y, t) {
    p(x, y, W18, H14, '#fbfbf6'); p(x, y, W18, 2, '#c0392b'); p(x + 1, y + 3, 12, 1, INK); p(x + 1, y + 5, 7, 5, ['#7fb6e6', '#e9c46a', '#8fbf8a'][Math.floor(t / 6) % 3]); p(x + 2, y + 8, 5, 2, '#5c6474');
    for (let r = 0; r < 4; r++) p(x + 10, y + 5 + r * 2, 7 - r % 2 * 2, 1, '#9aa3ad'); p(x + 1, y + 11, 8, 1, '#9aa3ad');
  },
  // a film in a small window
  video(x, y, t) {
    const k = Math.floor(t / 2.2) % 3; p(x, y, W18, H14, '#0c0f14'); p(x, y + 1, W18, 9, ['#24324a', '#6b3f22', '#1f4d34'][k]);
    p(x + 3 + Math.round(Math.sin(t * 1.4) * 2), y + 4, 3, 6, '#efc4a0'); p(x + 11 + Math.round(Math.cos(t) * 2), y + 5, 3, 5, '#d18a63');
    p(x + 1, y + 12, 16, 1, '#5c6474'); p(x + 1, y + 12, 1 + Math.floor(t * 0.4) % 16, 1, '#e0453a');
  },
  // the mails, one under the other, the new ones bold
  inbox(x, y, t) {
    p(x, y, W18, H14, '#f4f6f7'); p(x, y, 4, H14, '#3b6ea8');
    for (let r = 0; r < 5; r++) { const fresh = r < 1 + Math.floor(t / 9) % 3; p(x + 5, y + 1 + r * 3, 2, 1, fresh ? '#e0453a' : '#c9d2da'); p(x + 8, y + 1 + r * 3, 5 + (r * 5) % 5, 1, fresh ? INK : '#9aa3ad'); }
  },
  // a story with hearts going up it
  social(x, y, t) {
    p(x, y, W18, H14, '#2a1f33'); p(x + 5, y, 8, H14, '#f6c1d9'); p(x + 7, y + 3, 4, 4, '#efc4a0'); p(x + 6, y + 7, 6, 7, '#d0618f');
    for (let i = 0; i < 3; i++) { const k = (t * 0.5 + i / 3) % 1; p(x + 13 + i % 2 * 2, y + 12 - Math.round(k * 11), 2, 1, '#ff5a7a'); p(x + 13 + i % 2 * 2, y + 13 - Math.round(k * 11), 1, 1, '#ff5a7a'); }
  },
  // a poster that gets one colour more
  design(x, y, t) {
    p(x, y, W18, H14, '#3b4250'); p(x + 1, y + 1, 2, 12, '#24262c'); p(x + 5, y + 1, 11, 12, '#ffffff');
    const k = Math.floor(t / 2) % 5, cols = ['#f08fb8', '#f2c230', '#7fb6e6', '#8fbf8a', '#c58af9']; for (let i = 0; i <= k; i++) p(x + 6 + i % 2 * 4, y + 2 + Math.floor(i / 2) * 4, 4, 3, cols[i]);
    p(x + 7 + Math.round(Math.sin(t) * 3), y + 7 + Math.round(Math.cos(t * 0.7) * 3), 2, 2, INK);
  },
  // sales, as Markus shows them: steeper every time
  chart(x, y, t) {
    p(x, y, W18, H14, '#f4f6f7'); p(x + 1, y + 12, 16, 1, '#5c6474'); const up = Math.min(1, t % 5);
    for (let i = 0; i < 5; i++) { const h = Math.round((2 + i * 2) * up); p(x + 2 + i * 3, y + 12 - h, 2, h, i === 4 ? '#2f9e5b' : '#7fb6e6'); } p(x + 14, y + 1, 2, 1, '#e0453a');
  },
  // the car he has configured for himself
  car(x, y, t) {
    p(x, y, W18, H14, '#d9e1ea'); const c = ['#e0453a', '#f2c230', '#24324a', '#f4f4ef'][Math.floor(t / 3) % 4];
    p(x + 3, y + 6, 12, 3, c); p(x + 6, y + 4, 6, 2, c); p(x + 7, y + 4, 4, 2, '#7fb6e6'); p(x + 4, y + 8, 3, 3, INK); p(x + 11, y + 8, 3, 3, INK); p(x, y + 11, W18, 1, '#9aa3ad'); p(x + 5, y + 1, 8, 1, '#9aa3ad');
  },
  // a form with fields, and the one that is always missing
  form(x, y, t) {
    p(x, y, W18, H14, '#fbfbf6'); p(x + 1, y + 1, 9, 1, INK);
    for (let r = 0; r < 4; r++) { p(x + 1, y + 3 + r * 3, 4, 1, '#9aa3ad'); p(x + 6, y + 3 + r * 3, 11, 2, r === 2 && Math.floor(t * 1.5) % 2 ? '#f6b3ab' : '#e1e7ec'); if (r < 2) p(x + 7, y + 3 + r * 3, 6 + r * 2, 1, '#2f5f9e'); }
  },
  // his own: blocks, what he built, and the sun
  blocks(x, y, t) {
    p(x, y, W18, 6, '#7fb6e6'); p(x, y + 6, W18, 2, '#4caf50'); p(x, y + 8, W18, 6, '#8a5a3a');
    for (let i = 0; i < W18; i += 3) p(x + i, y + 9 + (i % 2), 1, 1, '#6a4128');
    p(x + 4 + Math.round(Math.sin(t * 2) * 3) + 4, y + 3, 2, 3, '#3b82c4'); p(x + 12, y + 2, 3, 3, '#f6e27a');
  },
  // the shooter: a corridor, and something at the end of it
  shooter(x, y, t) {
    p(x, y, W18, H14, '#2a1d14'); p(x + 5, y + 4, 8, 6, '#120c08'); p(x, y, W18, 3, '#3a2a1e'); p(x, y + 11, W18, 3, '#4a3a2a');
    const k = t % 2.4, s = 1 + Math.floor(k * 1.6); p(x + 9 - s + Math.round(Math.sin(t * 3) * 2), y + 8 - s, 2 * s, 2 * s, '#b3261e'); if (k > 2.1) p(x + 6, y + 3, 7, 7, '#ffd166');
    p(x + 8, y + 10, 3, 4, '#9aa3ad'); p(x + 9, y + 7, 1, 1, '#5dff8a');
  },
  // seven people in one window, all writing at once
  chatroom(x, y, t) { p(x, y, W18, H14, '#2c313b'); p(x, y, 4, H14, '#1c1f2b'); const k = Math.floor(t * 0.8); for (let r = 0; r < 5; r++) { p(x + 1, y + 1 + r * 3, 2, r < 4 ? 2 : 1, ['#f2c230', '#f08fb8', '#7fe3ff', '#5dff8a', '#f2802b'][(r + k) % 5]); p(x + 5, y + 1 + r * 3, 5 + ((r + k) * 5) % 7, 1, '#d9e1ea'); } },
  // locked: whoever sits here is elsewhere
  saver(x, y, t) { p(x, y, W18, H14, '#0c0f14'); const a = Math.abs(((t * 6) % 30) - 15), b = Math.abs(((t * 4) % 22) - 11); p(x + Math.round(a), y + Math.round(b), 3, 3, '#7f5af0'); },
  off(x, y) { p(x, y, W18, H14, '#0c0f14'); },

  // ---------- only where an event's text has them (staging/displays.js) ----------
  // signs raining down
  matrix(x, y, t) { p(x, y, W18, H14, '#04100a'); for (let c = 0; c < 9; c++) { const h = Math.floor(t * (4 + c * 5 % 4) + c * 7) % 20; for (let i = 0; i < 5; i++) if (h - i * 2 >= 0 && h - i * 2 < H14) p(x + c * 2, y + h - i * 2, 1, 1, i ? '#1f7a43' : '#d8ffe6'); } },
  // a terminal in red
  redterm(x, y, t) { p(x, y, W18, H14, '#170505'); for (let r = 0; r < 6; r++) p(x + 1, y + 1 + r * 2, 4 + ((r * 7 + Math.floor(t * 3)) % 12), 1, '#ff5a4a'); },
  // Kevin's new way to open a ticket: one button, large and red, that is
  // pressed all the time (data_favours kevin bill)
  button(x, y, t) {
    p(x, y, W18, H14, '#e1e8ee'); p(x, y, W18, 2, '#2f6fb0');
    const down = t % 1.3 < 0.25 ? 1 : 0;
    p(x + 5, y + 4, 8, 8, INK); p(x + 4, y + 5, 10, 6, INK); p(x + 5, y + 5 + down, 8, 6 - down, '#a8322a'); p(x + 6, y + 4 + down, 6, 5, '#e0453a'); p(x + 7, y + 5 + down, 2, 1, '#ff9a8a');
  },
  // Müller, version 2 (data_favours kevin): his photo, somebody's question on
  // the right, and always the same answer on the left
  chatbot(x, y, t) {
    p(x, y, W18, H14, '#e1e8ee'); p(x, y, W18, 2, '#2f6fb0'); face18(x + 1, y + 3);
    const k = t * 0.7 % 3, n = Math.floor(t * 0.7 / 3) % 3;
    if (k > 0.2) { p(x + 11 - n, y + 3, 6 + n, 3, '#9aa3ad'); p(x + 12 - n, y + 4, 4 + n, 1, '#ffffff'); }
    if (k > 1 && k < 1.6) for (let i = 0; i < 3; i++) p(x + 8 + i * 2, y + 9, 1, 1, Math.floor(t * 6) % 3 === i ? '#2f6fb0' : '#9aa3ad');
    if (k >= 1.6) { p(x + 7, y + 7, 10, 5, '#2f9e5b'); p(x + 8, y + 8, 8, 1, '#ffffff'); p(x + 8, y + 10, 5, 1, '#ffffff'); }
  },
  // and what it sends when somebody asks again: his own shrug, filmed
  botshrug(x, y, t) {
    p(x, y, W18, H14, '#1c1f2b'); p(x + 3, y + 1, 12, 12, '#c9b48f'); const u = Math.floor(t * 1.6) % 2;
    p(x + 7, y + 3, 4, 2, '#6b4a30'); p(x + 7, y + 4, 4, 3, '#efc4a0'); p(x + 6, y + 8, 6, 5, '#5c6b66'); p(x + 4, y + 8 - u * 2, 2, 3, '#5c6b66'); p(x + 12, y + 8 - u * 2, 2, 3, '#5c6b66'); p(x + 4, y + 7 - u * 2, 1, 1, '#efc4a0'); p(x + 13, y + 7 - u * 2, 1, 1, '#efc4a0');
    p(x + 1, y + 1, 1, 1, '#ff4a4a');
  },
  // the viewers vote: the red one or the grey one, and it is close
  vote(x, y, t) {
    p(x, y, W18, H14, '#2a1f33'); const a = 5 + Math.round(3 * Math.sin(t * 1.1)), b = 5 + Math.round(3 * Math.sin(t * 1.1 + 1.4));
    p(x + 3, y + 12 - a, 4, a, '#e0453a'); p(x + 9, y + 12 - b, 4, b, '#9aa3ad'); p(x + 2, y + 12, 12, 1, '#ffffff');
    for (let i = 0; i < 2; i++) { const k = (t * 0.6 + i / 2) % 1; p(x + 15, y + 12 - Math.round(k * 11), 2, 1, '#ff5a7a'); }
  },
  // nothing but a cursor, waiting
  cursor(x, y, t) { p(x, y, W18, H14, '#0b1410'); if (Math.floor(t * 1.6) % 2) p(x + 2, y + 2, 3, 4, '#5dff8a'); },
  // the picture on its head: the sheet's lines hang from below, its bar is at the foot
  upside(x, y) { p(x, y, W18, H14, '#e1e8ee'); p(x, y + 12, W18, 2, '#2f6fb0'); for (let r = 0; r < 4; r++) p(x + 16 - 10 - (r * 5 % 6), y + 9 - r * 2, 10 + (r * 5 % 6), 1, '#5c6474'); },
  // a bar that creeps, and does not get there
  progress(x, y, t) { p(x, y, W18, H14, '#1f4fbf'); p(x + 2, y + 4, 14, 1, '#c9d6f2'); p(x + 2, y + 7, 14, 3, '#0f2f7a'); p(x + 2, y + 7, 6 + Math.floor(t / 9) % 2, 3, '#5dff8a'); },
  // nothing open: three icons on a blue ground
  desktop(x, y) { p(x, y, W18, H14, '#3b7fb8'); p(x, y + 12, W18, 2, '#24324a'); for (const [i, c] of ['#f2c230', '#5dff8a', '#f4f4ef'].entries()) { p(x + 2, y + 1 + i * 4, 2, 2, c); p(x + 1, y + 3 + i * 4, 4, 1, '#c9d6f2'); } },
  // three pairs of shoes, and what they cost
  shop(x, y, t) { p(x, y, W18, H14, '#fbfbf6'); p(x, y, W18, 2, '#f2802b'); const k = Math.floor(t / 2.4); for (let i = 0; i < 3; i++) { const c = ['#d0618f', '#24324a', '#c0392b', '#f2c230', '#2f9e5b'][(i + k) % 5]; p(x + 1 + i * 6, y + 6, 4, 2, c); p(x + 1 + i * 6, y + 4, 1, 2, c); p(x + 1 + i * 6, y + 10, 3, 1, '#5c6474'); } },
  // a box in the middle with a red cross: refused
  refused(x, y, t) { p(x, y, W18, H14, '#2b4a6b'); p(x + 2, y + 3, 14, 8, '#e1e8ee'); p(x + 2, y + 3, 14, 2, '#c0392b'); p(x + 4, y + 7, 3, 2, '#d94141'); p(x + 8, y + 7, 6, 1, '#5c6474'); if (Math.floor(t * 1.4) % 2) p(x + 10, y + 9, 3, 1, '#2f6fb0'); },
  // window upon window, and every one of them wants something
  popups(x, y, t) { p(x, y, W18, H14, '#e1e8ee'); const n = 2 + Math.floor(t * 0.7) % 4, c = ['#f2c230', '#ef5fa8', '#5dff8a', '#f2802b', '#7f5af0']; for (let i = 0; i < n; i++) { const a = x + i * 3 % 10, b = y + i * 2; p(a, b, 8, 6, INK); p(a, b, 8, 1, '#2f6fb0'); p(a + 1, b + 2, 6, 3, c[i % 5]); } },
  bluescreen(x, y) { p(x, y, W18, H14, '#1f4fbf'); text3(lx, ':(', x + 2, y + 2, '#ffffff'); p(x + 2, y + 8, 4, 1, '#ffffff'); p(x + 2, y + 9, 1, 1, '#ffffff'); p(x + 2, y + 10, 12, 1, '#c9d6f2'); p(x + 2, y + 12, 9, 1, '#c9d6f2'); }
};

/** The light a program throws on the face before it, where it is not the
 *  green of a terminal; nothing at all from a screen that is off. */
const PAPER = '225,232,238';
export const PROGRAM_GLOW = { chatbot: PAPER, botshrug: '201,180,143', vote: '240,150,170', sheet: PAPER, news: PAPER, inbox: PAPER, chart: PAPER, car: PAPER, form: PAPER, design: PAPER, cards: '90,200,130', mines: '190,200,210', video: '150,170,210', social: '246,160,200', shooter: '230,140,90', chatroom: '140,150,180', blocks: '140,200,230', code: '130,170,220', saver: '110,90,200', redterm: '255,96,80', bluescreen: '110,150,255', upside: PAPER, shop: PAPER, popups: PAPER, refused: '150,180,210', progress: '110,150,255', desktop: '120,170,220', cursor: null, off: null };

/** Whose desk has what: the more often a name stands there, the more often
 *  it runs. `fun` is what nobody wants the boss to see. */
export const DESK_PROGRAMS = {
  mueller: ['log', 'log', 'code', 'graph', 'sheet', 'inbox', 'cards', 'news', 'mines'],
  kevin: ['blocks', 'blocks', 'shooter', 'video', 'chatroom', 'code'],
  lena: ['design', 'design', 'social', 'inbox', 'news'],
  chantal: ['social', 'social', 'design', 'video', 'inbox'],
  elster: ['sheet', 'sheet', 'form', 'sheet', 'inbox'],
  markus: ['chart', 'chart', 'car', 'inbox', 'news'],
  hrclerk: ['form', 'inbox', 'form', 'cards'],
  ante: ['inbox', 'form', 'news', 'sheet'],
  clerk1: ['sheet', 'inbox', 'mines', 'form'],
  clerk2: ['inbox', 'sheet', 'video', 'sheet'],
  open3: ['form', 'sheet', 'news', 'inbox'],
  east1: ['sheet', 'cards', 'inbox', 'graph'],
  // the colleague who is ill
  east2: ['off']
};
export const FUN = new Set(['cards', 'mines', 'news', 'video', 'social', 'blocks', 'shooter', 'chatroom', 'car']);
/** Minutes one program stays; everybody changes at a minute of their own. */
export const PROGRAM_STAYS = 19;
export function programOn(owner, minute, day = DAY) {
  if (!PROGRAMS_LIVE.on) return owner === 'kevin' ? 'blocks' : 'log';
  const list = DESK_PROGRAMS[owner] ?? ['sheet'], slot = Math.floor((minute + slotOf(owner, PROGRAM_STAYS)) / PROGRAM_STAYS);
  return list[slotOf(`${owner} ${day} ${slot}`, list.length)];
}
/** A monitor elsewhere in the house: what runs on it, work as soon as the
 *  boss is in the room, and locked while nobody sits there. */
export function houseScreen({ x: seat, prog }, x, y, people = []) {
  if (!PROGRAMS_LIVE.on) return;
  const boss = people.some(q => q.id === 'wichtig' && Math.abs(q.x - seat) < 170), someone = people.some(q => q.sit && Math.abs(q.x - seat) < 6);
  // Chantal's Friday 'analogue hour': switched off, demonstratively, for the
  // rest of the day (lives/chantal.js, the game's only)
  const dark = prog === 'east2' || (prog === 'chantal' && LIFE.cues.analogue != null);
  const runs = dark ? 'off' : someone ? programOn(prog, env.time) : 'saver', told = deskShows(prog);
  // what an event says is on it stays there, whoever comes in
  PROGRAMS[told ?? (boss && FUN.has(runs) ? 'sheet' : runs)](x, y, clock);
}
/** Müller's and Kevin's: the same key for the boss, and everybody on the IT
 *  floor knows it. */
export const deskProgram = owner => { const runs = programOn(owner, env.time); return wichtigNear() && FUN.has(runs) ? (owner === 'kevin' ? 'sheet' : 'log') : runs; };
