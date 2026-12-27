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
  // the boss's own: green circles and the logo, connected to nothing
  allgreen(x, y, t) {
    p(x, y, W18, H14, '#10241a'); p(x + 1, y + 1, 4, 3, '#f2c230'); p(x + 2, y + 2, 2, 1, INK); p(x + 7, y + 2, 9, 1, '#d7f7e2');
    for (let i = 0; i < 6; i++) { const cx = x + 2 + i % 3 * 5, cy = y + 5 + Math.floor(i / 3) * 4, c = Math.floor(t * 1.5) % 6 === i ? '#b5ffd0' : '#3fd07a'; p(cx + 1, cy, 2, 3, c); p(cx, cy + 1, 4, 1, c); }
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
  // ---- the emergencies (data_bossfights) ----
  // the same, too fast to read a line of it
  flood(x, y, t) { p(x, y, W18, H14, '#170505'); const k = Math.floor(t * 16); for (let r = 0; r < 7; r++) { const w = 5 + ((r + k) * 7) % 12; p(x + 1, y + r * 2, w, 1, (r + k) % 5 ? '#ff5a4a' : '#ffb0a6'); p(x + 1 + w, y + r * 2, Math.min(3, 16 - w), 1, '#7a2018'); } },
  // the traffic, which knows one direction
  climb(x, y, t) {
    p(x, y, W18, H14, '#0f1a24'); for (let r = 3; r < H14; r += 4) p(x, y + r, W18, 1, '#1f2b36');
    for (let i = 0; i < W18; i++) { const h = Math.min(13, 1 + Math.round((i / 15) ** 2.4 * 12 + Math.abs(Math.sin(i * 1.7 + Math.floor(t * 5))) * 1.6)); p(x + i, y + H14 - h, 1, h, '#a8322a'); p(x + i, y + H14 - h, 1, 1, '#ff7a6a'); }
    if (Math.floor(t * 2) % 2) p(x + 2, y + 2, 5, 3, '#ff5a4a');
  },
  // a script that deletes, line by line, and its bar at eleven per cent
  purge(x, y, t) { p(x, y, W18, H14, '#14181f'); for (let r = 0; r < 4; r++) { const k = (r + Math.floor(t * 4)) * 5 % 9; p(x + 1, y + 1 + r * 2, 4 + k, 1, r === 3 ? '#ffffff' : '#ff5a4a'); } p(x + 1, y + 10, 16, 3, '#5c6474'); p(x + 2, y + 11, 14, 1, '#2c313b'); p(x + 2, y + 11, 2, 1, Math.floor(t * 3) % 2 ? '#ff5a4a' : '#ffb0a6'); },
  // everything back again: the bar full, and a tick
  restored(x, y) { p(x, y, W18, H14, '#0f2a1a'); for (const [i, h] of [[0, 5], [1, 6], [2, 7], [3, 6], [4, 5], [5, 4], [6, 3], [7, 2]]) p(x + 5 + i, y + h - 1, 1, 2, '#5dff8a'); p(x + 1, y + 10, 16, 3, '#2f9e5b'); p(x + 2, y + 11, 14, 1, '#5dff8a'); },
  // 404, and nothing under it
  notfound(x, y) { p(x, y, W18, H14, '#fbfbf6'); p(x, y, W18, 2, '#9aa3ad'); text3(lx, '404', x + 4, y + 4, '#d94141'); p(x + 3, y + 11, 12, 1, '#9aa3ad'); },
  // the skull all four hundred of them show
  skull(x, y, t) { p(x, y, W18, H14, '#2a0d10'); const c = Math.sin(t * 4.8) > -0.5 ? '#ff5a4a' : '#a8322a'; p(x + 5, y + 1, 8, 6, c); p(x + 4, y + 2, 10, 4, c); p(x + 6, y + 7, 6, 3, c); for (const dx of [6, 10]) p(x + dx, y + 3, 2, 2, '#2a0d10'); for (const dx of [7, 9, 11]) p(x + dx, y + 8, 1, 2, '#2a0d10'); p(x + 2, y + 12, 14, 1, '#ffd75a'); },
  // letters going out, one after the other, each in its envelope
  sending(x, y, t) { p(x, y, W18, H14, '#e1e8ee'); p(x, y, W18, 2, '#c0392b'); for (let i = 0; i < 3; i++) { const X = Math.round((t * 7 + i * 7) % 21) - 3, a = Math.max(0, X), b = Math.min(W18, X + 6); if (b > a) { p(x + a, y + 4, b - a, 5, INK); if (b - a > 2) p(x + a + 1, y + 5, b - a - 2, 3, '#ffffff'); } } p(x + 1, y + 11, 16, 1, '#9aa3ad'); p(x + 1, y + 11, 10, 1, '#c0392b'); },
  // somebody else's pointer on one's own desktop, opening one thing after the other
  remote(x, y, t) { PROGRAMS.desktop(x, y); const k = Math.floor(t / 1.8), f = t / 1.8 % 1, at = i => [[3, 2], [12, 6], [4, 8], [14, 2], [8, 9]][i % 5], [a, b] = at(k), [c, d] = at(k + 1), m = Math.min(1, f * 1.6); if (k % 3) { p(x + 6, y + 2, 9, 7, '#fbfbf6'); p(x + 6, y + 2, 9, 1, '#d94141'); p(x + 7, y + 5, k % 3 * 3, 1, '#5c6474'); } const X = x + Math.round(a + (c - a) * m), Y = y + Math.round(b + (d - b) * m); p(X, Y, 1, 3, '#1d2028'); p(X + 1, Y + 1, 1, 2, '#1d2028'); p(X + 2, Y + 2, 1, 1, '#1d2028'); },
  // a drive whose folders go, one after the other
  folders(x, y, t) { p(x, y, W18, H14, '#fbfbf6'); p(x, y, W18, 2, '#2f6fb0'); const n = 7 - Math.floor(t * 0.9) % 8; for (let i = 0; i < n; i++) { const X = x + 1 + i % 4 * 4, Y = y + 4 + Math.floor(i / 4) * 5; p(X, Y - 1, 2, 1, '#c9961c'); p(X, Y, 3, 3, i === n - 1 && Math.floor(t * 7) % 2 ? '#ff5a4a' : '#f2c230'); } },
  // and an empty one
  emptydrive(x, y) { p(x, y, W18, H14, '#fbfbf6'); p(x, y, W18, 2, '#2f6fb0'); p(x + 5, y + 7, 8, 1, '#c9d2da'); },
  // Kevin's new way to open a ticket: one button, large and red, that is
  // pressed all the time (data_favours kevin bill)
  button(x, y, t) {
    p(x, y, W18, H14, '#e1e8ee'); p(x, y, W18, 2, '#2f6fb0');
    const down = t % 1.3 < 0.25 ? 1 : 0;
    p(x + 5, y + 4, 8, 8, INK); p(x + 4, y + 5, 10, 6, INK); p(x + 5, y + 5 + down, 8, 6 - down, '#a8322a'); p(x + 6, y + 4 + down, 6, 5, '#e0453a'); p(x + 7, y + 5 + down, 2, 1, '#ff9a8a');
  },
  // the board's dashboard: one point, and it is green; asked for something
  // more dynamic, it blinks (rep_ceo_simple_good_2a)
  dot(x, y) {
    p(x, y, W18, H14, '#f4f4ef'); p(x + 5, y + 1, 8, 8, '#3fb968'); p(x + 4, y + 2, 10, 6, '#3fb968'); p(x + 6, y + 2, 2, 1, '#b8f5c8'); p(x + 3, y + 11, 12, 1, '#5c6474');
  },
  dotblink(x, y, t) {
    PROGRAMS.dot(x, y); if (Math.floor(t * 2.4) % 2) { p(x + 4, y + 1, 10, 8, '#f4f4ef'); p(x + 7, y + 3, 4, 4, '#c04aff'); }
  },
  // four lamps with a bar each, the third one yellow: the toner; and the
  // same with the warning set out of its reach (rep_ceo_simple_good_2b)
  lights(x, y, t, warns = true) {
    p(x, y, W18, H14, '#10161c');
    for (let r = 0; r < 4; r++) { const low = warns && r === 2, c = low ? '#f2c230' : '#3fb968'; if (!low || Math.floor(t * 2) % 2) p(x + 1, y + 1 + r * 3, 2, 2, c); p(x + 5, y + 1 + r * 3, low ? 4 : [11, 9, 10, 12][r], 2, c); }
  },
  lightsgreen(x, y, t) { PROGRAMS.lights(x, y, t, false); },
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
  // a meadow under the sun as wallpaper, the bar at its foot; on its head and
  // on its side it is what somebody rings up about (call_bildschirm_gedreht,
  // call_diskret_1)
  meadow(x, y) { p(x, y, W18, H14, '#7ec3f0'); p(x + 13, y + 2, 3, 3, '#f2c230'); p(x + 2, y + 3, 6, 1, '#ffffff'); p(x + 3, y + 2, 4, 1, '#ffffff'); p(x + 4, y + 8, 9, 1, '#4f9a3c'); p(x, y + 9, W18, 3, '#4f9a3c'); p(x, y + 12, W18, 2, '#24324a'); p(x + 1, y + 12, 2, 2, '#5aa9ff'); },
  upside(x, y) { p(x, y, W18, H14, '#7ec3f0'); p(x + 2, y + 9, 3, 3, '#f2c230'); p(x + 10, y + 10, 6, 1, '#ffffff'); p(x + 11, y + 11, 4, 1, '#ffffff'); p(x + 5, y + 5, 9, 1, '#4f9a3c'); p(x, y + 2, W18, 3, '#4f9a3c'); p(x, y, W18, 2, '#24324a'); p(x + 15, y, 2, 2, '#5aa9ff'); },
  sideways(x, y) { p(x, y, W18, H14, '#7ec3f0'); p(x + 13, y + 9, 3, 3, '#f2c230'); p(x + 13, y + 1, 1, 6, '#ffffff'); p(x + 14, y + 2, 1, 4, '#ffffff'); p(x + 6, y + 3, 1, 8, '#4f9a3c'); p(x + 2, y, 4, H14, '#4f9a3c'); p(x, y, 2, H14, '#24324a'); p(x, y + 1, 2, 2, '#5aa9ff'); },
  // a bar that creeps, and does not get there
  progress(x, y, t) { p(x, y, W18, H14, '#1f4fbf'); p(x + 2, y + 4, 14, 1, '#c9d6f2'); p(x + 2, y + 7, 14, 3, '#0f2f7a'); p(x + 2, y + 7, 6 + Math.floor(t / 9) % 2, 3, '#5dff8a'); },
  // nothing open: three icons on a blue ground
  desktop(x, y) { p(x, y, W18, H14, '#3b7fb8'); p(x, y + 12, W18, 2, '#24324a'); for (const [i, c] of ['#f2c230', '#5dff8a', '#f4f4ef'].entries()) { p(x + 2, y + 1 + i * 4, 2, 2, c); p(x + 1, y + 3 + i * 4, 4, 1, '#c9d6f2'); } },
  // three pairs of shoes, and what they cost
  shop(x, y, t) { p(x, y, W18, H14, '#fbfbf6'); p(x, y, W18, 2, '#f2802b'); const k = Math.floor(t / 2.4); for (let i = 0; i < 3; i++) { const c = ['#d0618f', '#24324a', '#c0392b', '#f2c230', '#2f9e5b'][(i + k) % 5]; p(x + 1 + i * 6, y + 6, 4, 2, c); p(x + 1 + i * 6, y + 4, 1, 2, c); p(x + 1 + i * 6, y + 10, 3, 1, '#5c6474'); } },
  // a box in the middle with a red cross: refused
  refused(x, y, t) { p(x, y, W18, H14, '#2b4a6b'); p(x + 2, y + 3, 14, 8, '#e1e8ee'); p(x + 2, y + 3, 14, 2, '#c0392b'); p(x + 4, y + 7, 3, 2, '#d94141'); p(x + 8, y + 7, 6, 1, '#5c6474'); if (Math.floor(t * 1.4) % 2) p(x + 10, y + 9, 3, 1, '#2f6fb0'); },
  // locked, and a field for the password, dot by dot
  login(x, y, t) { p(x, y, W18, H14, '#2b4a6b'); p(x + 7, y + 1, 4, 3, '#c9d2da'); p(x + 6, y + 4, 6, 3, '#c9d2da'); p(x + 2, y + 8, 14, 4, INK); p(x + 3, y + 9, 12, 2, '#ffffff'); const n = Math.floor(t * 1.6) % 6; for (let i = 0; i < n; i++) p(x + 4 + i * 2, y + 9, 1, 2, INK); },
  // and let in: a green box and a tick
  granted(x, y, t) { p(x, y, W18, H14, '#0f3a24'); p(x + 2, y + 2, 14, 10, '#2f9e5b'); for (const [a, b] of [[5, 7], [6, 8], [7, 9], [8, 8], [9, 7], [10, 6], [11, 5], [12, 4]]) p(x + a, y + b, 1, 2, '#ffffff'); if (Math.floor(t * 2) % 2) p(x + 2, y + 2, 14, 1, '#5dff8a'); },
  // window upon window, and every one of them wants something
  popups(x, y, t) { p(x, y, W18, H14, '#e1e8ee'); const n = 2 + Math.floor(t * 0.7) % 4, c = ['#f2c230', '#ef5fa8', '#5dff8a', '#f2802b', '#7f5af0']; for (let i = 0; i < n; i++) { const a = x + i * 3 % 10, b = y + i * 2; p(a, b, 8, 6, INK); p(a, b, 8, 1, '#2f6fb0'); p(a + 1, b + 2, 6, 3, c[i % 5]); } },
  bluescreen(x, y) { p(x, y, W18, H14, '#1f4fbf'); text3(lx, ':(', x + 2, y + 2, '#ffffff'); p(x + 2, y + 8, 4, 1, '#ffffff'); p(x + 2, y + 9, 1, 1, '#ffffff'); p(x + 2, y + 10, 12, 1, '#c9d6f2'); p(x + 2, y + 12, 9, 1, '#c9d6f2'); }
};

/** The light a program throws on the face before it, where it is not the
 *  green of a terminal; nothing at all from a screen that is off. */
const PAPER = '225,232,238';
export const PROGRAM_GLOW = { flood: '255,96,80', climb: '255,120,100', purge: '255,120,100', restored: '93,255,138', notfound: PAPER, skull: '255,96,80', sending: PAPER, remote: '120,180,235', folders: PAPER, emptydrive: PAPER, chatbot: PAPER, dot: PAPER, dotblink: PAPER, botshrug: '201,180,143', vote: '240,150,170', sheet: PAPER, news: PAPER, inbox: PAPER, chart: PAPER, allgreen: '90,220,140', lights: '90,220,140', lightsgreen: '90,220,140', car: PAPER, form: PAPER, design: PAPER, cards: '90,200,130', mines: '190,200,210', video: '150,170,210', social: '246,160,200', shooter: '230,140,90', chatroom: '140,150,180', blocks: '140,200,230', code: '130,170,220', saver: '110,90,200', redterm: '255,96,80', bluescreen: '110,150,255', meadow: '150,200,220', upside: '150,200,220', sideways: '150,200,220', shop: PAPER, popups: PAPER, refused: '150,180,210', progress: '110,150,255', desktop: '120,170,220', cursor: null, off: null };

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
  // the colleague who is ill, or whoever sits in for them (sim/guests.js)
  east2: ['form', 'news', 'sheet', 'inbox']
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
  const dark = (prog === 'east2' && !someone) || (prog === 'chantal' && LIFE.cues.analogue != null);
  const runs = dark ? 'off' : someone ? programOn(prog, env.time) : 'saver', told = deskShows(prog);
  // what an event says is on it stays there, whoever comes in
  PROGRAMS[told ?? (boss && FUN.has(runs) ? 'sheet' : runs)](x, y, clock);
}
/** Müller's and Kevin's: the same key for the boss, and everybody on the IT
 *  floor knows it. */
export const deskProgram = owner => { const runs = programOn(owner, env.time); return wichtigNear() && FUN.has(runs) ? (owner === 'kevin' ? 'sheet' : 'log') : runs; };
