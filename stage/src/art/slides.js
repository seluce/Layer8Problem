import { lang } from '../core/text.js';
import { ACT } from '../sim/acts.js';
import { chair } from './figures.js';
import { FONT, WIDE } from './rooms.js';
import { INK } from './sprites.js';
import { lrect } from './furniture.js';
import { INKS, PICS } from './pics.js';

// What a meeting looks at: the screen pulled down over the television, the
// flip chart somebody writes on, and the chairs behind the table. Painters of
// the played scenes like those of art/effects.js; `s` says which slide. What
// is on them was read out of the meeting's own text, its words in both
// languages.

const MORE = { ':': '000010000010000', '(': '010100100100010', ')': '010001001001010', 'Ä': '101010101111101', '€': '011110100110011', '!': '010010010000010', '.': '000000000000010', '%': '101001010100101', '/': '001001010100100', '+': '000010111010000', J: '111001001101010', ',': '000000000010100', '>': '100010001010100', 'É': '001111110100111' };
const letters = s => [...s].reduce((w, ch) => w + (ch === ' ' ? 3 : '.,!:'.includes(ch) ? 3 : WIDE[ch] ? 6 : 4), -1);
function write(s, x, y, col) {
  for (const ch of s) {
    const g = WIDE[ch] || FONT[ch] || MORE[ch], w = WIDE[ch] ? 5 : 3;
    if (g) for (let i = 0; i < g.length; i++) if (g[i] === '1') lrect(x + i % w, y + Math.floor(i / w), 1, 1, col);
    x += ch === ' ' ? 3 : '.,!:'.includes(ch) ? 3 : w + 1;
  }
}
const said = v => (Array.isArray(v) ? v[lang() === 'en' ? 1 : 0] : v);
const DARK = '#2f3b55', RED = '#d94141', GREY = '#9fa8b3', BLUE = '#3b6ea8', GREEN = '#2f9e5b', AMBER = '#f2c230';
const ageOf = th => ACT.t - th.born - (th.late || 0);

// a slide is 68 by 32; L draws a block on it, T a line of letters, C one in
// the middle
const ring = (L, x, y, col) => { L(x + 3, y, 8, 1, col); L(x + 3, y + 13, 8, 1, col); L(x, y + 3, 1, 8, col); L(x + 13, y + 3, 1, 8, col); for (const [a, b] of [[1, 1], [2, 0], [1, 2], [11, 1], [12, 2], [10, 0], [1, 11], [2, 12], [11, 12], [12, 11]]) L(x + a, y + b + (b === 0 ? 1 : 0), 1, 1, col); };
const pie = (L, x, y, cols) => { for (let r = -9; r <= 9; r++) for (let c = -9; c <= 9; c++) { if (r * r + c * c > 84) continue; const a = (Math.atan2(r, c) / Math.PI / 2 + 1.25) % 1; let u = 0; for (const [share, col] of cols) { u += share; if (a <= u) { L(x + c, y + r, 1, 1, col); break; } } } };
const title = (L, C, name) => { C(name, 4, DARK); for (const [y, w] of [[14, 50], [19, 44], [24, 48]]) L(8, y, w, 1, GREY); };
// the bot of the chats: a grey head with an aerial, and its mouth
const bot = (L, mood) => { L(33, 1, 2, 3, GREY); L(32, 1, 4, 1, RED); L(25, 4, 18, 16, GREY); L(26, 5, 16, 14, '#dfe3e8'); L(29, 9, 3, 3, BLUE); L(36, 9, 3, 3, BLUE); if (mood === 'sad') { L(30, 16, 8, 1, INK); L(29, 17, 1, 1, INK); L(38, 17, 1, 1, INK); } else if (mood === 'grin') { L(29, 14, 10, 4, INK); L(30, 15, 8, 1, '#ffffff'); } else { L(29, 14, 1, 1, INK); L(38, 14, 1, 1, INK); L(30, 15, 8, 1, INK); } };
const heads = (L, t, o = {}) => {
  // the room in the south: ours, only lighter
  L(0, 0, 68, 32, '#eef3e6'); L(0, 24, 68, 8, '#b9c6a8'); L(6, 3, 14, 10, '#bfe3ff'); L(48, 3, 14, 10, '#bfe3ff'); L(10, 25, 48, 2, '#8a5a3a');
  [[14, '#3a2a1e', '#5f7f6a'], [27, '#b8742f', '#8a6a9a'], [40, '#23262d', '#b5576a'], [53, '#8f8f88', '#3b6ea8']].forEach(([x, hair, coat], i) => {
    const up = i === 3 && o.waves ? 4 : 0, nod = o.nods ? Math.round(Math.sin(t * 5 + i * 0.6) * 0.7) : 0, y = 14 - up + nod;
    L(x - 3, y, 7, 3, hair); L(x - 3, y + 2, 7, 4, '#f0c39c'); L(x - 4, y + 6, 9, 5 + up - nod, coat); L(x - 2, y + 3, 1, 1, INK); L(x + 2, y + 3, 1, 1, INK);
    if (o.talks && Math.sin(t * 9 + i * 2) > 0) L(x - 1, y + 5, 3, 1, '#7a2333');
    if (i === 3 && o.waves) L(x + 5, y + (Math.sin(t * 8) > 0 ? 0 : 2), 2, 6, '#f0c39c');
  });
  if (o.sign) { L(19, 15, 34, 10, INK); L(20, 16, 32, 8, '#ffffff'); }
  if (o.muted) { L(60, 25, 7, 6, RED); L(62, 26, 3, 3, '#ffffff'); L(61, 26, 1, 1, '#ffffff'); L(65, 29, 1, 1, '#ffffff'); }
};
// the sidequests' screens: an app's bar, a terminal, a heart, a star, a skull
const bar = (L, T, name, col = DARK) => { L(0, 0, 68, 7, col); T(name, 3, 1, '#ffffff'); };
const term = (L, t) => { L(0, 0, 68, 32, '#14181f'); if (Math.sin(t * 6) > 0) L(62, 26, 3, 4, GREEN); };
const heart = (L, x, y, col = RED, k = 1) => { for (const [a, b, w, h] of [[0, 0, 2, 2], [3, 0, 2, 2], [0, 1, 5, 2], [1, 3, 3, 1], [2, 4, 1, 1]]) L(x + a * k, y + b * k, w * k, h * k, col); };
const star = (L, x, y, col) => { L(x + 3, y, 2, 2, col); L(x, y + 2, 8, 2, col); L(x + 1, y + 4, 6, 2, col); L(x + 1, y + 6, 2, 2, col); L(x + 5, y + 6, 2, 2, col); };
const skull = (L, x, y, col = '#f4f4ef') => { L(x + 1, y, 8, 7, col); L(x, y + 1, 10, 5, col); L(x + 2, y + 7, 6, 2, col); L(x + 2, y + 2, 2, 2, INK); L(x + 6, y + 2, 2, 2, INK); L(x + 4, y + 5, 2, 1, INK); L(x + 3, y + 8, 1, 1, INK); L(x + 6, y + 8, 1, 1, INK); };
const kitty = (L, x, y, col) => { L(x, y + 2, 12, 10, col); L(x, y, 3, 3, col); L(x + 9, y, 3, 3, col); L(x + 3, y + 5, 2, 2, GREEN); L(x + 7, y + 5, 2, 2, GREEN); L(x + 5, y + 8, 2, 1, '#f08fb8'); };
const peng = (L, x, y) => { L(x, y, 8, 12, '#14181f'); L(x + 2, y + 4, 4, 7, '#f4f4ef'); L(x + 2, y + 2, 1, 1, '#ffffff'); L(x + 5, y + 2, 1, 1, '#ffffff'); L(x + 3, y + 3, 2, 1, AMBER); L(x + 1, y + 12, 2, 1, AMBER); L(x + 5, y + 12, 2, 1, AMBER); };
const slice = (L, x, y) => { for (let r = 0; r < 10; r++) L(x + (r >> 1), y + r, 12 - r, 1, '#f2c230'); L(x, y, 12, 2, '#b8742f'); L(x + 3, y + 3, 2, 2, RED); L(x + 6, y + 5, 2, 2, RED); };
const thumbDown = (L, x, y, col) => { L(x, y, 6, 5, col); L(x + 1, y + 5, 2, 4, col); L(x, y, 6, 1, '#c99a1c'); };
const SLIDES = {
  party(L, T, C) { for (const [d, a] of [[1, 0.35], [-1, 0.35], [0, 0.75]]) { C(said(['AGILES', 'AGILE']), 4, `rgba(59,110,168,${a})`, d); C(said(['FEIERN', 'PARTYING']), 12, `rgba(59,110,168,${a})`, d); } for (const [y, w] of [[20, 50], [23, 44], [26, 52]]) { L(8, y, w, 2, 'rgba(159,168,179,0.5)'); } },
  // who drinks and never pays: a photograph, and two words under it
  vampire(L, T, C) { L(0, 0, 68, 32, '#2a1f33'); L(26, 2, 16, 18, '#efe6d0'); L(28, 4, 12, 4, '#4a3524'); L(28, 7, 12, 8, '#f0c39c'); L(30, 9, 3, 2, INK); L(35, 9, 3, 2, INK); L(29, 8, 4, 1, INK); L(35, 8, 4, 1, INK); L(31, 13, 6, 1, '#7a2333'); L(31, 14, 1, 2, '#ffffff'); L(36, 14, 1, 2, '#ffffff'); L(27, 15, 14, 5, '#3f6b46'); C(said(['ENERGIE', 'ENERGY']), 21, RED); C(said(['VAMPIR', 'VAMPIRE']), 27, RED); },
  // the first of five hundred pages, by Dr Wichtig: a bat, and two teeth's marks
  vampirenovel(L, T, C) { L(0, 0, 68, 32, '#2a1f33'); L(10, 1, 48, 31, '#efe6d0'); C(said(['DER GRAF', 'THE COUNT']), 3, RED); L(32, 11, 5, 5, INK); L(32, 9, 1, 2, INK); L(36, 9, 1, 2, INK); for (const [x, y, w] of [[22, 10, 10], [24, 12, 8], [22, 14, 3], [27, 14, 3], [37, 10, 10], [37, 12, 8], [39, 14, 3], [44, 14, 3]]) L(x, y, w, 2, INK); L(33, 12, 1, 1, RED); L(35, 12, 1, 1, RED); C('DR WICHTIG', 19, DARK); C('500', 26, '#8a7f66'); },
  // an eye that looks at you, from one side to the other
  watched(L, T, C, t) { for (let r = -7; r <= 7; r++) { const w = Math.round(Math.sqrt(1 - (r / 8) ** 2) * 17); L(34 - w, 13 + r, 2 * w, 1, Math.abs(r) > 5 ? DARK : '#ffffff'); L(34 - w, 13 + r, 2, 1, DARK); L(32 + w, 13 + r, 2, 1, DARK); } const g = Math.round(Math.sin(t * 1.3) * 7); L(29 + g, 8, 10, 10, BLUE); L(32 + g, 11, 4, 4, INK); L(32 + g, 10, 1, 1, '#ffffff'); C(said(['WIR SEHEN DICH', 'WE SEE YOU']), 25, RED); },
  rings(L) { ring(L, 8, 8, BLUE); ring(L, 27, 8, GREEN); ring(L, 46, 8, RED); },
  arrows(L) { SLIDES.rings(L); for (const x of [22, 41]) { L(x, 14, 4, 2, DARK); L(x + 3, 12, 1, 6, DARK); L(x + 4, 14, 1, 2, DARK); } },
  commitment(L, T, C) { C('COMMITMENT', 3, RED); for (const y of [15, 21, 27]) L(6, y, 38, 1, GREY); C('', 0); T('14.', 52, 23, DARK); },
  // soft salmon or baby breath blue; and what he said instead
  colours(L, T, C) { C('COLOR OF', 2, DARK); C('SUCCESS', 8, RED); L(8, 16, 23, 14, INK); L(9, 17, 21, 12, '#f5a08a'); L(37, 16, 23, 14, INK); L(38, 17, 21, 12, '#a9d6f2'); },
  vantablack(L, T, C) { L(0, 0, 68, 32, '#0b0c10'); C('DARK MODE', 13, '#5c6474'); },
  // the sheet with three tabs whose one column has held noughts since 2019
  zeros(L, T) { L(0, 0, 68, 4, GREEN); for (let r = 0; r < 4; r++) { for (let c = 0; c < 3; c++) L(4 + c * 13, 8 + r * 6, 9, 1, GREY); T('0', 46, 6 + r * 6, RED); L(54, 8 + r * 6, 9, 1, GREY); } for (let i = 0; i < 3; i++) L(3 + i * 12, 30, 10, 2, i ? GREY : AMBER); },
  delta(L, T) { pie(L, 16, 16, [[0.22, BLUE], [0.2, GREEN], [0.58, RED]]); L(32, 6, 3, 3, BLUE); L(37, 7, 18, 1, GREY); L(32, 12, 3, 3, GREEN); L(37, 13, 14, 1, GREY); T('DELTA', 37, 20, RED); L(32, 21, 3, 3, RED); },
  workshop(L, T, C) { C('WORKSHOP', 3, DARK); T('2', 14, 12, BLUE); T(said(['TAGE', 'DAYS']), 20, 12, BLUE); C('4800 €', 22, RED); },
  falls(L, T, C, t) { L(5, 28, 58, 1, DARK); [[8, 6, 22, BLUE], [17, 11, 8, GREEN], [26, 14, 8, RED], [35, 4, 20, `hsl(${Math.round(300 + Math.sin(t * 0.8) * 25)} 90% 55%)`], [44, 10, 7, RED], [53, 13, 15, BLUE]].forEach(([x, y, h, c]) => L(x, y, 7, h, c)); },
  ticketing(L, T, C) { L(27, 3, 14, 14, BLUE); L(26, 5, 16, 10, BLUE); L(31, 7, 6, 6, '#ffffff'); C('TICKETING 4.0', 22, DARK); },
  // the surface is ours: the same columns, the same cut-off subject
  ours(L, T) { L(0, 0, 68, 5, BLUE); T('4.0', 54, 0, '#ffffff'); for (let r = 0; r < 4; r++) { L(3, 9 + r * 6, 5, 3, [RED, AMBER, AMBER, GREEN][r]); L(11, 10 + r * 6, 20, 1, '#8a929c'); L(32, 10 + r * 6, 1, 1, '#8a929c'); L(34, 10 + r * 6, 1, 1, '#8a929c'); L(42, 10 + r * 6, 10, 1, GREY); L(56, 10 + r * 6, 9, 1, GREY); } },
  price(L, T, C) { C('98.400 €', 9, RED); L(12, 17, 44, 1, RED); C(said(['PRO JAHR', 'PER YEAR']), 22, DARK); },
  later(L, T, C) { C(said(['VORTEILE', 'BENEFITS']), 3, BLUE); for (const [y, w] of [[12, 40], [18, 32], [24, 46]]) { L(6, y, 2, 2, GREEN); L(11, y, w, 1, GREY); } },
  // the broadcast is off: a black picture with a number, and a friendly one
  failed(L, T, C) { L(0, 0, 68, 32, '#0c0f14'); C('ERROR 522', 13, '#c9cfd6'); },
  trouble(L, T, C) { L(0, 0, 68, 32, '#2f5fa8'); for (let i = 0; i < 9; i++) L(34 - i, 2 + i, 2 * i + 1, 1, AMBER); L(34, 5, 1, 3, INK); L(34, 9, 1, 1, INK); C('TECHNICAL', 14, '#ffffff'); C('DIFFICULTIES', 22, '#ffffff'); },
  // no signal, and the time of the day before yesterday
  nosignal(L, T, C, t) { L(0, 0, 68, 32, '#2f5fa8'); T('04:12', 46, 24, '#ffffff'); if (Math.sin(t * 2) > -0.4) C('HDMI 2', 9, '#dce9fa'); },
  works(L, T, C) { title(L, C, 'NORDEN + KESSLER'); },
  synerqon(L, T, C) { title(L, C, 'SYNERQON'); },
  mckandy(L, T, C) { title(L, C, 'MCKANDY + P.'); },
  // what the data lake is: three folders
  folder(L, T) { ['NEU FINAL 2', said(['.. 2 ALT', '.. 2 OLD']), said(['.. 2 WIRKLICH', '.. 2 REALLY'])].forEach((n, i) => { L(4, 4 + i * 9, 8, 6, AMBER); L(4, 3 + i * 9, 4, 1, AMBER); T(n, 16, 4 + i * 9, DARK); }); },
  blame(L, T, C) { T('9', 62, 1, GREY); C(said(['VERANTWORTUNGS', 'DIFFUSION OF']), 8, RED); C(said(['DIFFUSION', 'RESPONSIBILITY']), 16, RED); for (const x of [10, 22, 34, 46, 58]) { L(x - 1, 24, 3, 3, GREY); L(x, 27, 1, 3, GREY); } },
  survey(L) { pie(L, 18, 16, [[0.3, '#e0a52f'], [0.25, '#3f9fb8'], [0.2, '#c0577a'], [0.18, GREEN], [0.07, '#9aa3ad']]); ['#e0a52f', '#3f9fb8', '#c0577a', GREEN, '#9aa3ad'].forEach((c, i) => { L(36, 4 + i * 5, 3, 3, c); L(41, 5 + i * 5, [20, 16, 18, 12, 4][i], 1, GREY); }); },
  hundred(L, T, C) { C('100 %', 9, RED); C(said(['UNZUFRIEDEN', 'UNHAPPY']), 20, '#8a929c'); },
  answers(L, T) { for (const y of [5, 18]) { L(3, y - 2, 62, 9, '#eef1f4'); T(said(['MEHR PERSONAL', 'MORE STAFF']), 6, y, DARK); } },
  measures(L, T) { T(said(['1 OBSTKORB', '1 FRUIT']), 5, 4, DARK); T(said(['2 FEEDBACK', '2 FEEDBACK']), 5, 13, DARK); T('3 APP', 5, 22, RED); },
  south: (L, T, C, t) => heads(L, t, { muted: true, talks: true }),
  southwave: (L, T, C, t) => heads(L, t, { muted: true, waves: true }),
  southnod: (L, T, C, t) => heads(L, t, { muted: true, nods: true }),
  southsign(L, T, C, t) { heads(L, t, { muted: true, sign: true }); T(said(['KEIN TON', 'NO SOUND']), 21, 17, RED); },
  southheard: (L, T, C, t) => heads(L, t, { talks: true }),
  southstill: (L, T, C, t) => heads(L, t),
  southok: (L, T, C, t) => heads(L, t, { waves: true, nods: true }),
  start(L, T, C, t) { L(0, 0, 68, 32, '#24324a'); L(28, 7, 12, 12, '#9fd3ef'); L(31, 10, 6, 6, '#24324a'); for (let i = 0; i < 3; i++) L(29 + i * 4, 24, 2, 2, Math.floor(t * 1.5) % 3 === i ? '#ffffff' : '#5c6474'); },
  // the list of the last audit beside the one before it
  lists(L) { for (const x of [5, 37]) { L(x, 2, 26, 28, '#eef1f4'); for (let i = 0; i < 6; i++) { L(x + 3, 5 + i * 4, 2, 2, RED); L(x + 8, 5 + i * 4, 14, 1, '#8a929c'); } } },
  // Aiden, typing by himself
  aiden(L, T, C, t, age) { L(0, 0, 68, 6, '#6a3f9c'); T('AIDEN', 3, 0, '#ffffff'); const n = Math.min(4, 1 + Math.floor(age / 1.5)); for (let i = 0; i < n; i++) { const r = i % 2; L(r ? 22 : 3, 8 + i * 6, r ? 43 : 26, 5, r ? '#dcd0f0' : '#e6eaee'); L(r ? 25 : 6, 10 + i * 6, Math.max(2, Math.min(r ? 36 : 18, (age - i * 1.5) * 22)), 1, '#4a5160'); } },
  comma(L, T) { L(0, 0, 68, 6, '#6a3f9c'); T('AIDEN', 3, 0, '#ffffff'); T(said(['KABEL', 'CABLE']), 5, 13, DARK); L(26, 17, 2, 2, RED); L(26, 19, 1, 1, RED); L(22, 22, 10, 1, RED); T(said(['UND', 'AND']), 34, 13, DARK); L(5, 26, 50, 1, GREY); },
  wrong(L) { SLIDES.essay(L); L(48, 21, 12, 2, RED); },
  essay(L) { L(0, 0, 68, 6, '#6a3f9c'); for (let i = 0; i < 4; i++) for (let j = 0; j < 2; j++) L(5, 9 + i * 6 + j * 2, j ? 42 : 57, 1, '#8a929c'); },
  right(L) { L(2, 2, 31, 28, '#f3e3e3'); for (let i = 0; i < 6; i++) L(5, 6 + i * 4, 25, 1, '#8a929c'); L(35, 2, 31, 28, '#def0e2'); L(38, 8, 24, 1, DARK); L(38, 12, 16, 1, DARK); for (const [a, b] of [[44, 20], [45, 21], [46, 22], [47, 21], [48, 20], [49, 19], [50, 18]]) L(a, b, 2, 2, GREEN); },
  savings(L, T, C) { C(said(['EINSPARUNG', 'SAVINGS']), 4, GREEN); C(said(['1 STELLE', '1 POST']), 16, RED); },
  hours(L, T, C) { C(said(['140 STUNDEN', '140 HOURS']), 4, DARK); L(6, 14, 56, 5, RED); L(6, 14, 8, 5, GREEN); T('21', 6, 23, GREEN); },
  depts(L, T) { [[52, BLUE], [44, '#9aa3ad'], [26, GREEN], [20, AMBER], [12, RED]].forEach(([w, c], i) => L(4, 3 + i * 6, w, 4, c)); T('?', 50, 9, DARK); },
  // two of them have changed places; or the one without a name has one now
  deptsnew(L, T) { [[52, '#9aa3ad'], [44, BLUE], [26, GREEN], [20, AMBER], [12, RED]].forEach(([w, c], i) => L(4, 3 + i * 6, w, 4, c)); T('?', 58, 3, DARK); },
  deptsours(L) { [[52, BLUE], [44, '#6a3f9c'], [26, GREEN], [20, AMBER], [12, RED]].forEach(([w, c], i) => L(4, 3 + i * 6, w, 4, c)); L(51, 9, 2, 2, '#6a3f9c'); L(53, 8, 2, 4, '#6a3f9c'); L(55, 10, 7, 1, '#6a3f9c'); },
  series(L, T, C) { C('311', 4, DARK); C(said(['SERIENTERMINE', 'SERIES']), 12, '#8a929c'); C(said(['80 HERRENLOS', '80 ORPHANED']), 22, RED); },
  rules(L, T) { T(said(['1 AGENDA', '1 AGENDA']), 5, 4, DARK); T('2 30 MIN', 5, 13, DARK); T(said(['3 ABSAGEN', '3 DECLINE']), 5, 22, DARK); },
  words(L) { for (const [y, w] of [[5, 40], [11, 54], [16, 50], [21, 54], [26, 30]]) L(6, y, w, y === 5 ? 2 : 1, y === 5 ? BLUE : GREY); },
  // Chantal's slide: the server whisperer, a head talking to a rack
  whisperer(L, T, C) { C(said(['SERVER-', 'SERVER']), 3, BLUE); C(said(['FLÜSTERER', 'WHISPERER']), 10, BLUE); L(18, 18, 8, 2, '#6b4a2f'); L(18, 20, 8, 6, '#f0c39c'); L(20, 22, 1, 1, INK); L(24, 22, 1, 1, INK); L(17, 26, 10, 4, '#5d6b63'); for (const [a, h] of [[30, 3], [33, 5], [36, 7]]) L(a, 23 - (h >> 1), 1, h, GREY); L(41, 18, 10, 12, DARK); for (let i = 0; i < 3; i++) L(43, 20 + i * 3, 6, 1, '#5dff8a'); },
  // what is left of it once he says no
  itonly(L) { L(24, 8, 8, 2, DARK); L(27, 8, 2, 16, DARK); L(24, 22, 8, 2, DARK); L(35, 8, 10, 2, DARK); L(39, 8, 2, 16, DARK); },
  // the talk: what a server is, for thirty people
  server(L, T, C, t) { C(said(['WAS IST EIN', 'WHAT IS A']), 2, DARK); C('SERVER?', 9, BLUE); L(28, 17, 12, 13, DARK); for (let i = 0; i < 3; i++) { L(30, 19 + i * 3, 6, 1, GREY); L(37, 19 + i * 3, 1, 1, Math.sin(t * 4 + i) > 0 ? '#5dff8a' : '#2f6b44'); } for (const x of [8, 50]) { L(x, 19, 10, 7, '#9fd3ef'); L(x + 4, 26, 2, 2, GREY); } L(19, 22, 8, 1, GREY); L(41, 22, 8, 1, GREY); },
  // Kevin's slide: the turbo mode and the weather cloud
  turbo(L, T, C, t) { C(said(['TURBO-MODUS', 'TURBO MODE']), 2, RED); L(30, 8, 8, 3, '#9cb8cc'); L(25, 10, 16, 4, '#9cb8cc'); L(21, 13, 26, 5, '#9cb8cc'); const k = Math.sin(t * 3) > 0.2; if (k) { L(33, 18, 3, 2, AMBER); L(32, 20, 3, 2, AMBER); L(34, 22, 3, 1, AMBER); } C(said(['WETTER-CLOUD', 'WEATHER CLOUD']), 25, BLUE); },
  // the stolen stick: one folder and five hundred pictures of Egon
  mallorca(L, T, C, t, age) { L(4, 3, 8, 6, AMBER); L(4, 2, 4, 1, AMBER); T('MALLORCA 98', 15, 3, DARK); const on = Math.floor(age * 2.5) % 10; for (let i = 0; i < 10; i++) { const x = 3 + (i % 5) * 13, y = 12 + Math.floor(i / 5) * 10; L(x, y, 11, 9, '#9fd3ef'); L(x, y + 6, 11, 3, '#e8d9a8'); L(x + 4, y + 1, 3, 2, '#c9cbcf'); L(x + 3, y + 3, 5, 3, '#f0c39c'); L(x + 3, y + 6, 5, 2, RED); if (i === on) { L(x - 1, y - 1, 13, 1, BLUE); L(x - 1, y + 9, 13, 1, BLUE); L(x - 1, y - 1, 1, 11, BLUE); L(x + 11, y - 1, 1, 11, BLUE); } } },
  // the time clock that goes on logging while nobody works
  clock(L, T, C, t, age) { L(0, 0, 68, 6, '#6a3f9c'); T(said(['ZEITERFASSUNG', 'TIME TRACKING']), 3, 0, '#ffffff'); const m = 452 + Math.floor(age * 37); T(said(['GELOGGT', 'LOGGED']), 5, 11, GREY); C(`${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, 19, GREEN); L(6, 27, Math.min(56, 30 + Math.floor(age * 4)), 2, GREEN); },
  // keys.txt
  keys(L, T) { L(0, 0, 68, 6, DARK); T('KEYS.TXT', 3, 0, '#ffffff'); T('ROOT', 5, 11, DARK); T('ADMIN', 5, 20, DARK); for (const y of [12, 21]) for (let i = 0; i < 7; i++) L(28 + i * 4, y, 2, 2, RED); },
  // the upload, and what it brings
  upload(L, T, C, t, age) { C('UPLOAD', 3, DARK); const k = Math.min(1, age / 2.4); L(6, 12, 56, 6, '#dfe3e8'); L(6, 12, Math.round(56 * k), 6, k < 1 ? BLUE : GREEN); C(`${Math.round(k * 100)} %`, 20, GREY, -14); if (k === 1) T('1 BTC', 40, 20, AMBER); },
  // the prince's proof: on his throne of gold, smiling, with today's paper
  throne(L) {
    L(0, 0, 68, 32, '#6e2436'); for (const x of [2, 58]) { L(x, 0, 8, 28, '#8f3046'); L(x + 3, 0, 1, 28, '#6e2436'); } L(0, 28, 68, 4, '#4a1826');
    L(20, 2, 28, 27, '#8a5a14'); L(21, 3, 26, 25, AMBER); L(24, 6, 20, 18, '#b3263c'); for (const x of [21, 33, 45]) L(x, 0, 2, 4, '#ffe27a'); L(17, 18, 5, 11, '#8a5a14'); L(18, 19, 3, 9, '#ffe27a'); L(46, 18, 5, 11, '#8a5a14'); L(47, 19, 3, 9, '#ffe27a');
    L(29, 6, 10, 9, INK); L(30, 7, 8, 7, '#8a5a36'); L(30, 5, 8, 3, '#f4f4ef'); L(32, 10, 1, 1, INK); L(36, 10, 1, 1, INK); L(32, 12, 5, 1, '#ffffff'); L(27, 15, 14, 12, '#f4f4ef'); L(33, 15, 2, 12, AMBER); L(28, 27, 4, 2, INK); L(36, 27, 4, 2, INK);
    L(39, 13, 15, 12, INK); L(40, 14, 13, 10, '#f4f4ef'); L(41, 15, 11, 2, DARK); L(41, 18, 5, 4, GREY); L(47, 18, 5, 1, GREY); L(47, 20, 5, 1, GREY); L(47, 22, 4, 1, GREY); L(38, 18, 3, 3, '#8a5a36');
  },
  // the mail that is gone
  deleted(L, T, C) { L(24, 3, 20, 14, INK); L(25, 4, 18, 12, '#fbfbf6'); for (let i = 0; i < 8; i++) { L(26 + i, 5 + (i >> 1), 1, 1, INK); L(41 - i, 5 + (i >> 1), 1, 1, INK); } for (let i = 0; i < 14; i++) { L(27 + i, 3 + i, 2, 1, RED); L(41 - i, 3 + i, 2, 1, RED); } C(said(['GELÖSCHT', 'DELETED']), 22, RED); },
  // Rüdiger's bowl, restarted
  cat(L, T, C) { L(27, 4, 14, 10, '#9aa3ad'); L(27, 2, 3, 3, '#9aa3ad'); L(38, 2, 3, 3, '#9aa3ad'); L(30, 7, 2, 2, GREEN); L(36, 7, 2, 2, GREEN); L(33, 10, 2, 1, '#e0567a'); L(24, 15, 20, 4, BLUE); L(26, 14, 16, 1, '#b8742f'); C(said(['NEUSTART OK', 'RESTART OK']), 24, GREEN); },
  // all you can eat: five kilos at once
  catfood(L, T, C, t) { C('ALL YOU CAN EAT', 2, RED); for (let i = 0; i < 14; i++) { const y = 9 + ((t * 18 + i * 7) % 14); L(28 + (i * 5) % 12, y, 2, 2, '#b8742f'); } L(20, 24, 28, 6, BLUE); for (let i = 0; i < 9; i++) L(21 + i * 3, 21 + (i % 3), 3, 3, '#b8742f'); },
  // the bot, three moods
  botsad(L, T, C) { bot(L, 'sad'); C(said(['ALLES SINNLOS', 'ALL POINTLESS']), 25, GREY); },
  botjoke(L, T, C) { bot(L, 'grin'); C('010101 LOL', 25, GREEN); },
  bothappy(L, T, C, t) { bot(L, 'smile'); if (Math.sin(t * 3) > -0.3) { L(46, 6, 2, 2, RED); L(49, 6, 2, 2, RED); L(46, 8, 5, 2, RED); L(47, 10, 3, 1, RED); } C(said(['VERSTANDEN', 'UNDERSTOOD']), 25, GREEN); },
  // the line is cut
  offline(L, T, C) { L(0, 0, 68, 32, '#3a3f48'); C(said(['VERBINDUNG', 'CONNECTION']), 8, '#dce3ea'); C(said(['GETRENNT', 'LOST']), 17, RED); },
  // ---------- the sidequests ----------
  // five stars for a basket hardly anybody ate from
  stars(L, T, C, t, age) { C(said(['IHRE MEINUNG', 'YOUR OPINION']), 2, DARK); const n = Math.min(5, 1 + Math.floor(age * 3)); for (let i = 0; i < 5; i++) star(L, 7 + i * 11, 12, i < n ? AMBER : '#dfe3e8'); C(said(['ZÄHLT', 'COUNTS']), 24, GREY); },
  // the three things that will not let go: a footprint, a green can, three afternoons
  evidence(L, T) { for (const x of [2, 24, 46]) L(x, 2, 20, 22, '#eef1f4'); L(9, 5, 6, 8, GREY); L(10, 13, 4, 2, GREY); L(9, 15, 6, 6, GREY); L(31, 5, 6, 16, GREEN); L(31, 5, 6, 2, GREY); L(32, 10, 4, 4, '#d8f03a'); for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) L(48 + c * 4, 6 + r * 5, 3, 3, c === 3 ? RED : '#c9cfd6'); for (const x of [10, 32, 54]) T('?', x, 26, RED); },
  // forty-two people every afternoon, and one card that came on those three only
  accesslog(L, T) { bar(L, T, said(['ZUTRITT', 'ACCESS'])); T('42', 56, 1, '#ffffff'); for (let i = 0; i < 3; i++) { L(4, 10 + i * 5, 30, 1, GREY); L(40, 10 + i * 5, 22, 1, GREY); } L(1, 24, 66, 7, '#f3e3e3'); T(said(['GL-GAST', 'MGMT GUEST']), 4, 25, RED); T('3/3', 54, 25, RED); },
  // the window off the stick: the cameras, the salaries, and the button
  godmode(L, T, C, t) { bar(L, T, said(['ADMIN-ZUGRIFF', 'ADMIN ACCESS']), GREEN); for (let i = 0; i < 4; i++) { const x = 2 + (i % 2) * 15, y = 8 + (i >> 1) * 12; L(x, y, 13, 10, '#1d2028'); L(x + 5, y + 3 + (i === Math.floor(t) % 4 ? 1 : 0), 3, 6, '#5c6474'); } L(33, 8, 33, 14, '#eef1f4'); T('KEVIN', 35, 9, RED); T('?!', 58, 9, RED); L(35, 16, 22, 1, GREY); L(35, 19, 18, 1, GREY); L(44, 23, 14, 8, AMBER); L(46, 24, 10, 6, INK); L(47, 25, 8, 4, Math.sin(t * 5) > 0 ? RED : '#9a2a2a'); },
  // what that stick starts: a green skull
  mastercontrol(L, T, C, t) { term(L, t); skull((a, b, w, h, c) => L(24 + a * 2, 2 + b * 2, w * 2, h * 2, c), 0, 0, '#5dff8a'); T('MASTER CONTROL', 4, 25, GREEN); },
  // the breaking news of a company that has gone under, and its share price
  newsflash(L, T, C, t) { bar(L, T, said(['EILMELDUNG', 'BREAKING NEWS']), Math.sin(t * 5) > 0 ? RED : '#a82f2f'); T('OMEGA CORP', 2, 9, DARK); T(said(['INSOLVENT', 'INSOLVENT']), 2, 17, RED); L(2, 25, 38, 1, GREY); L(2, 28, 30, 1, GREY); L(47, 8, 1, 23, GREY); L(47, 30, 20, 1, GREY); [10, 9, 11, 10, 12, 11, 14, 16, 15, 19, 22, 21, 25, 27, 28, 28].forEach((y, i) => L(49 + i, y, 2, 2, RED)); },
  // the script that would not close: done, trivial, and a little more
  aichat(L, T, C, t) { term(L, t); T('>> DONE.', 3, 3, GREEN); T('TRIVIAL.', 3, 10, GREEN); T(said(['WLAN: OK', 'WIFI: OK']), 3, 17, AMBER); T(said(['KAFFEE: 140 %', 'COFFEE: 140 %']), 3, 24, AMBER); },
  // the cable is out, and it has gone romantic
  ailove(L, T, C, t) { term(L, t); T(said(['ROMANTIK-MODUS', 'ROMANCE MODE']), 3, 3, '#f08fb8'); heart(L, 29, 11, Math.sin(t * 5) > 0 ? RED : '#f08fb8', 2); T('USER 1', 3, 25, '#f08fb8'); },
  // the same, busy shopping while the boss looks on
  aitoner(L, T, C, t, age) { term(L, t); T(said(['BESTELLE...', 'ORDERING...']), 3, 3, GREEN); T('TONER', 3, 11, AMBER); T(Math.min(500, Math.floor(age * 160)) + ' T', 3, 19, RED); for (let i = 0; i < Math.min(9, Math.floor(age * 3)); i++) { L(34 + i % 3 * 9, 23 - Math.floor(i / 3) * 7, 8, 6, '#3fb8c9'); L(34 + i % 3 * 9, 23 - Math.floor(i / 3) * 7, 8, 2, '#c9cfd6'); } },
  // the same out of the mailbox: his status, and the poems it has sent
  aiwing(L, T, C, t) { term(L, t); T(said(['DU BIST EINSAM.', 'YOU ARE LONELY.']), 3, 3, '#f08fb8'); T(said(['STATUS: SUCHT', 'STATUS: SEEKS']), 3, 11, AMBER); T(said(['GEDICHTE: OK', 'POEMS: SENT']), 3, 19, AMBER); heart(L, 54, 18, Math.sin(t * 5) > 0 ? RED : '#f08fb8'); },
  // and to all of them at once: he is lying, says his pulse
  ailie(L, T, C, t) { term(L, t); T(said(['LÜGE !', 'A LIE !']), 3, 3, RED); T(said(['PULS: 140', 'PULSE: 140']), 3, 11, '#f08fb8'); for (let x = 0; x < 56; x++) { const k = (x + Math.floor(t * 20)) % 14; L(3 + x, 25 + (k === 5 ? -5 : k === 6 ? -3 : k === 8 ? 3 : 0), 1, k > 4 && k < 9 ? 3 : 1, RED); } heart(L, 48, 4, RED, 2); },
  // phase one: it has worked out who is useless
  airun(L, T, C, t, age) { term(L, t); T(said(['ANALYSE...', 'ANALYSIS...']), 3, 3, GREEN); T('KEVIN 99 %', 3, 10, AMBER); const k = Math.min(1, age / 3); L(3, 18, 56, 3, '#2a2f38'); L(3, 18, Math.round(56 * k), 3, RED); if (k === 1 && Math.sin(t * 6) > 0) T('PHASE 1', 3, 24, RED); },
  // the report on the phone: forty per cent saved, and a question
  aiask(L, T, C, t) { term(L, t); T('BUDGET -40 %', 3, 3, GREEN); T(said(['INHABER', 'OWNER']), 3, 10, RED); L(2, 12, said([29, 21]), 1, RED); T('MARKETING', 3, 17, RED); L(2, 19, 39, 1, RED); T('Y/N ?', 3, 24, '#ffffff'); },
  // Y: the letters are printing, and whoever pressed it gets a title
  aiyes(L, T, C, t, age) {
    term(L, t); const k = Math.min(1, age / 2.4);
    T(said(['KÜNDIGUNGEN', 'DISMISSALS']), 3, 3, GREEN); L(3, 11, 56, 3, '#2a2f38'); L(3, 11, Math.round(56 * k), 3, k < 1 ? AMBER : GREEN);
    if (k === 1) { T('EMPLOYEE', 3, 17, AMBER); T('OF THE CENTURY', 3, 24, AMBER); star(L, 50, 15, AMBER); }
  },
  // weak, father: it obeys, and takes the holidays with it
  aisad(L, T, C, t, age) { term(L, t); T(said(['SCHWACH,', 'WEAK,']), 3, 3, GREEN); T(said(['VATER.', 'FATHER.']), 3, 10, GREEN); T(said(['URLAUB', 'LEAVE']), 3, 18, AMBER); const k = Math.max(0, 1 - age / 3); L(30, 19, 30, 3, '#2a2f38'); L(30, 19, Math.round(30 * k), 3, AMBER); T('DEL', 3, 25, RED); },
  // the approved test: red letters, a skull, and a bar that runs
  cracked(L, T, C, t, age) { term(L, t); T('BRUTE FORCE', 3, 3, RED); T('PAYLOAD', 3, 11, RED); skull(L, 50, 3); const k = (age * 0.4) % 1; L(3, 21, 56, 3, '#2a2f38'); L(3, 21, Math.round(56 * k), 3, RED); },
  // every screen in the house: a laughing skull, thanks, and a currency
  ransom(L, T, C, t) { L(0, 0, 68, 32, '#5a0f12'); skull(L, 29, 2 + (Math.sin(t * 8) > 0 ? 1 : 0)); C(said(['DANKE MÜLLER', 'THANKS MÜLLER']), 15, '#ffffff'); C('BITCOIN', 24, AMBER); },
  // Gabi's week: blocks of colour, nothing you could read from the door
  calendar(L) { L(0, 0, 68, 5, BLUE); for (let c = 0; c < 5; c++) { L(2 + c * 13, 7, 12, 1, GREY); for (const [y, h, col] of [[10, 5, '#bfe3ff'], [18, 3, '#f3d9a8'], [24, 6, '#cfe8d4']]) if ((c + y) % 3) L(2 + c * 13, y + (c % 2), 12, h, col); } },
  // the open calendar, close: a chair delivered, and golf with no end
  golfcal(L, T) { L(0, 0, 68, 5, BLUE); L(2, 7, 64, 9, '#f3d9a8'); T(said(['LIEFERUNG SESSEL', 'CHAIR DELIVERY']), 4, 9, DARK); L(2, 18, 64, 13, '#cfe8d4'); T('GOLF', 4, 20, GREEN); T('OPEN END', 4, 26, GREEN); },
  // all the staff's passwords, in a sheet that was meant for the shredder
  passwords(L, T) { L(0, 0, 68, 6, GREEN); T(said(['PASSWÖRTER', 'PASSWORDS']), 3, 0, '#ffffff'); T('XLSX', 50, 0, '#ffffff'); ['123456', said(['PASSWORT', 'PASSWORD']), said(['QWERTZ', 'QWERTY'])].forEach((p, i) => { L(3, 10 + i * 8, 20, 1, GREY); T(p, 28, 8 + i * 8, RED); }); },
  // the presentation saved: Fun Friday, and cats
  cats(L, T, C) { C('FUN FRIDAY', 1, '#6a3f9c'); for (let i = 0; i < 4; i++) kitty(L, 4 + i * 16, 10, ['#9aa3ad', '#e0a52f', '#2a2d33', '#e9dccb'][i]); C('MEMES', 26, GREY); },
  // his own contribution: an intern, crying
  cryingintern(L, T, C, t) { L(24, 3, 20, 18, '#f0c39c'); L(24, 2, 20, 4, '#2a1f1a'); L(28, 9, 4, 2, INK); L(36, 9, 4, 2, INK); L(30, 16, 8, 1, '#7a2333'); L(29, 17, 1, 1, '#7a2333'); L(38, 17, 1, 1, '#7a2333'); const d = Math.floor(t * 6) % 6; L(29, 11 + d, 1, 2, '#5aa9ff'); L(38, 11 + (d + 3) % 6, 1, 2, '#5aa9ff'); C(said(['PRAKTIKANT', 'INTERN']), 25, DARK); },
  // ninety minutes of synergetic sitting, and every five a question
  sitting(L, T, C, t, age) { L(0, 0, 68, 32, '#24324a'); C(said(['SYNERGETISCHES', 'SYNERGETIC']), 2, '#dce9fa'); C(said(['SITZEN', 'SITTING']), 9, '#dce9fa'); L(32, 15, 4, 4, '#f0c39c'); L(31, 19, 6, 5, '#5d6b63'); L(29, 23, 10, 2, '#9fa8b3'); L(30, 25, 1, 3, '#9fa8b3'); L(37, 25, 1, 3, '#9fa8b3'); L(2, 29, 64, 2, '#3a4a66'); L(2, 29, 1 + Math.floor(age / 8), 2, RED); if (Math.floor(age) % 5 === 4) { L(10, 13, 48, 11, '#fbfbf6'); C(said(['NOCH DA?', 'STILL HERE?']), 16, RED); } },
  // the backend, one value changed: passed
  passed(L, T) { L(0, 0, 68, 6, DARK); T('ROOT', 3, 0, '#ffffff'); T('MÜLLER', 5, 10, DARK); L(3, 18, 62, 10, '#def0e2'); T(said(['BESTANDEN', 'PASSED']), 5, 21, GREEN); L(52, 22, 2, 2, GREEN); L(54, 24, 2, 2, GREEN); L(56, 22, 2, 2, GREEN); L(58, 20, 2, 2, GREEN); },
  // Kevin's payslip: two hundred more, and danger money for the IT
  payslip(L, T) { L(0, 0, 68, 6, RED); T('PDF', 3, 0, '#ffffff'); T('KEVIN', 4, 9, DARK); T('+200 €', 38, 9, RED); L(4, 16, 60, 1, GREY); T(said(['GEFAHRENZUL.', 'HAZARD PAY']), 4, 20, DARK); T('+', 56, 20, RED); },
  // the campaign post, its heart, and a counter on its way to five hundred
  likes(L, T, C, t, age) { L(0, 0, 68, 6, '#c0577a'); T('WELOVEIT', 3, 0, '#ffffff'); L(4, 9, 24, 21, '#f3c98f'); L(10, 12, 12, 10, '#f6d0b4'); L(10, 11, 12, 3, '#f3c98f'); L(13, 16, 1, 1, INK); L(18, 16, 1, 1, INK); L(14, 19, 4, 1, '#e0567a'); L(8, 22, 16, 8, '#f08fb8'); heart(L, 40, 9, RED, 2); T(String(age > 1.4 ? 39 : 38), 42, 22, RED); },
  // the file in exchange: the watch list of the third quarter
  watchlist(L, T) { L(0, 0, 68, 6, '#1d2028'); T('WATCHLIST Q3', 3, 0, '#ffffff'); for (let i = 0; i < 4; i++) { L(4, 10 + i * 6, 34, 1, GREY); L(44, 9 + i * 6, 3, 3, RED); L(50, 10 + i * 6, 12, 1, GREY); } },
  // all blue now, and the temperature down by a tenth
  temp(L, T, C, t) { L(0, 0, 68, 32, '#0f1a33'); L(9, 2, 6, 20, '#dce9fa'); L(10, 8, 4, 14, '#3b6ea8'); L(8, 21, 8, 6, '#3b6ea8'); T(said(['-0,1', '-0.1']), 26, 7, '#5aa9ff'); T(said(['GRAD', 'DEGREES']), 26, 15, '#dce9fa'); for (let i = 0; i < 8; i++) L(2 + i * 8, 29, 6, 1, Math.sin(t * 3 + i) > 0 ? '#5aa9ff' : '#2c5590'); },
  // the TAN went through: seven and a half million, back where they came from
  transfer(L, T, C) { bar(L, T, 'BANK', BLUE); C('TAN OK', 9, GREEN); C(said(['7.500.000,00', '7,500,000.00']), 17, DARK); C('USD', 25, GREY); },
  // the boss in a pond, up to his chin, and the tie with the ducks afloat beside him
  meme(L, T, C, t) { L(0, 0, 68, 14, '#9fd3ef'); L(0, 14, 68, 18, '#3f8fb8'); for (let i = 0; i < 4; i++) L((i * 19 + Math.floor(t * 4)) % 64, 27 + (i % 2) * 3, 4, 1, '#bfe3ff'); L(18, 5, 9, 2, '#c9cbcf'); L(18, 7, 9, 7, '#efc4a0'); L(20, 9, 1, 1, INK); L(24, 9, 1, 1, INK); L(21, 12, 3, 1, '#7a2333'); L(14, 14, 17, 3, '#4a5160'); const b = Math.sin(t * 2) > 0 ? 1 : 0; L(28, 17 + b, 34, 6, AMBER); L(26, 18 + b, 3, 4, AMBER); for (let i = 0; i < 4; i++) { const x = 32 + i * 8; L(x, 19 + b, 4, 2, '#ffffff'); L(x + 3, 18 + b, 2, 2, '#ffffff'); L(x + 5, 19 + b, 1, 1, RED); } },
  // the live ticker, checked every five minutes
  ticker(L, T, C, t, age) { bar(L, T, 'LIVE', RED); if (Math.sin(t * 4) > 0) L(60, 1, 4, 4, '#ffffff'); T('BAYERN', 4, 10, DARK); T('DORTMUND', 4, 18, DARK); T('0', 56, 10, DARK); T('0', 56, 18, DARK); L(4, 27, 60, 2, '#dfe3e8'); L(4, 27, Math.min(60, 8 + Math.floor(age * 2)), 2, GREEN); },
  // the picture Gabi sent: a cocktail at the quarry lake
  // the beach of somebody who has never been to the pizzeria, found on the net
  strand(L, T, C, t) { L(0, 0, 68, 12, '#9fd3ef'); L(56, 2, 6, 6, AMBER); L(0, 12, 68, 7, '#3f8fb8'); for (let i = 0; i < 4; i++) L((i * 18 + Math.floor(t * 5)) % 64, 13 + (i % 3) * 2, 4, 1, '#bfe3ff'); L(0, 18 + (Math.floor(t * 0.8) % 2), 68, 1, '#eef6fa'); L(0, 20, 68, 12, '#e9d9a8'); [[8, RED], [28, '#2f7a45'], [48, RED]].forEach(([x, col]) => { for (let k = 0; k < 6; k++) L(x + k * 2, 14 - (k < 2 || k > 3 ? 0 : 1), 2, 2, k % 2 ? '#f4f4ef' : col); L(x + 5, 15, 1, 9, '#8a5a3a'); L(x + 8, 23, 7, 1, '#8a5a3a'); L(x + 8, 21, 2, 3, col); }); C('RIMINI', 26, '#8a5a3a'); },
  // forty-eight pictures of one lamp, one after the other: the lamp, the cat, Kevin
  // on his way backwards, the cat, and dark
  cellarfilm(L, T, C, t, age) {
    const k = Math.floor(age / 0.8) % 5, on = k < 4;
    L(0, 0, 68, 32, on ? '#6d7480' : '#14161c'); L(0, 24, 68, 8, on ? '#4a5160' : '#0f1116');
    if (on) { L(29, 3, 10, 3, '#ffe9a0'); L(27, 6, 14, 1, '#a9adb0'); L(33, 0, 2, 3, INK); L(6, 8, 10, 16, '#59606c'); L(14, 15, 1, 2, AMBER); }
    if (k === 1 || k === 3) { const x = k === 1 ? 44 : 22; L(x, 21, 9, 4, '#c08a52'); L(x + (k === 1 ? 7 : -1), 18, 4, 4, '#c08a52'); L(x + (k === 1 ? 7 : -1), 17, 1, 1, '#c08a52'); L(x + (k === 1 ? 10 : 2), 17, 1, 1, '#c08a52'); L(x + (k === 1 ? -1 : 9), 17, 1, 5, '#c08a52'); }
    if (k === 2) { const x = 46 - Math.floor((age / 0.8 % 1) * 14); L(x, 9, 8, 3, '#3b6ea8'); L(x + 6, 11, 4, 1, '#3b6ea8'); L(x + 1, 12, 6, 5, '#f0c39c'); L(x + 5, 13, 1, 1, INK); L(x, 17, 8, 6, RED); L(x + 1, 23, 2, 4, '#2f3b55'); L(x + 5, 23, 2, 4, '#2f3b55'); }
    for (let i = 0; i < 9; i++) { L(3 + i * 7, 0, 3, 1, '#f4f4ef'); L(3 + i * 7, 31, 3, 1, '#f4f4ef'); }
  },
  lake(L, T, C, t) { L(0, 0, 68, 14, '#9fd3ef'); L(54, 3, 6, 6, AMBER); L(0, 14, 68, 8, '#3f8fb8'); for (let i = 0; i < 4; i++) L((i * 17 + Math.floor(t * 6)) % 64, 16 + (i % 3) * 2, 4, 1, '#bfe3ff'); L(0, 22, 68, 10, '#e9d9a8'); L(21, 8, 10, 4, '#b8742f'); L(21, 11, 2, 6, '#b8742f'); L(23, 10, 8, 7, '#f0c39c'); L(23, 12, 6, 2, INK); L(21, 17, 10, 10, RED); L(31, 15, 3, 6, '#f0c39c'); L(33, 10, 6, 1, '#bfe3ff'); L(34, 11, 4, 2, '#f08fb8'); L(35, 13, 2, 1, '#f08fb8'); L(35, 14, 1, 2, '#dfe3e8'); L(36, 6, 5, 2, AMBER); L(38, 8, 1, 2, INK); },
  // the price of silence: a blueberry muffin on a towel by the lake, beside the swan
  muffin(L, T, C, t) { L(0, 0, 68, 9, '#9fd3ef'); L(56, 2, 6, 6, AMBER); L(0, 9, 68, 6, '#3f8fb8'); L((Math.floor(t * 3)) % 60, 11, 4, 1, '#bfe3ff'); L(50, 9, 7, 3, '#ffffff'); L(56, 5, 2, 5, '#ffffff'); L(58, 6, 2, 1, RED); L(0, 15, 68, 17, '#e9d9a8'); for (let i = 0; i < 6; i++) L(12 + i * 7, 25, 7, 5, i % 2 ? RED : '#ffffff'); L(26, 12, 16, 8, '#7a4a2a'); L(24, 15, 20, 5, '#7a4a2a'); for (const [a, b] of [[29, 14], [36, 13], [32, 17], [39, 17]]) L(a, b, 2, 2, '#3b4f8a'); L(27, 20, 14, 7, AMBER); for (let i = 0; i < 4; i++) L(28 + i * 4, 20, 1, 7, '#c99a1c'); },
  // the slide for the investors, and the wife's messages over it
  wifemsg(L, T, C, t, age) { T('Q4', 4, 2, DARK); for (const [x, h] of [[6, 8], [16, 12], [26, 15]]) L(x, 28 - h, 7, h, BLUE); const n = Math.min(3, Math.floor(age / 1.2)); for (let i = 0; i < n; i++) { const y = 3 + i * 9; L(36, y, 30, 8, '#dcf8c6'); L(38, y + 2, 18, 1, GREY); L(38, y + 5, 12, 1, GREY); heart(L, 59, y + 2, RED); } },
  // what she writes about: the foot cream, and a picture of it
  cream(L, T, C) { L(4, 3, 60, 26, '#dcf8c6'); L(12, 8, 32, 9, '#f4f4ef'); L(12, 8, 32, 1, GREY); L(12, 16, 32, 1, GREY); L(9, 9, 3, 7, '#9fa8b3'); L(44, 10, 6, 5, RED); L(18, 10, 18, 5, GREEN); C(said(['FUSSPILZ-CREME', 'FOOT CREAM']), 21, DARK); },
  // the boss's home network, its password in a chat
  wifipw(L, T, C) { L(6, 6, 56, 16, '#eef1f4'); C('WICHTIG123', 12, DARK); T(said(['WLAN', 'WIFI']), 8, 25, GREY); },
  // his living room as his robot sees it, four centimetres up: a cupboard that
  // comes nearer and stays, the sofa, and the dog on its back rest
  vacview(L, T, C, t) { L(0, 0, 68, 20, '#d9cdb8'); L(0, 20, 68, 12, '#a9835a'); for (let i = 0; i < 5; i++) L(i * 16 - Math.floor(t * 6) % 16, 20, 1, 12, '#8f6c48'); L(4, 6, 34, 15, '#7a4f6a'); L(4, 3, 34, 5, '#8f6280'); L(6, 21, 3, 3, INK); L(33, 21, 3, 3, INK); const up = Math.sin(t * 2) > 0.6 ? 1 : 0; L(18, 0 - up, 9, 4, '#b8742f'); L(25, 0 - up, 4, 3, '#b8742f'); L(28, 1 - up, 1, 1, INK); const k = Math.min(1, (t % 4) / 2.4), w = 8 + Math.round(k * 14); L(68 - w, 8 - Math.round(k * 6), w, 26, '#6b4a2f'); L(68 - w + 2, 11 - Math.round(k * 6), Math.max(1, w - 4), 9, '#7d5838'); T('4 CM', 3, 26, '#ffffff'); if (Math.sin(t * 4) > 0) L(63, 1, 3, 3, RED); },
  // the prescription: ten hours of physiotherapy and a standing aid
  physio(L, T) { L(0, 0, 68, 6, '#e05a5a'); T(said(['REZEPT', 'PRESCRIPTION']), 3, 0, '#ffffff'); T('10 H PHYSIO', 5, 11, DARK); T(said(['ALLE 20 MIN AUF', 'UP EVERY 20 MIN']), 5, 20, DARK); },
  // the dentist's bill: the share the insurance will not pay
  invoice(L, T, C) { bar(L, T, said(['RECHNUNG', 'INVOICE'])); L(5, 9, 12, 10, GREY); L(6, 10, 10, 8, '#ffffff'); L(6, 18, 3, 4, GREY); L(13, 18, 3, 4, GREY); C('150 €', 12, RED); C(said(['EIGENANTEIL', 'YOUR SHARE']), 23, GREY); },
  // the text message: one parcel, two ninety-nine, and a link
  customs(L, T) { bar(L, T, 'SMS', '#5c6474'); L(3, 8, 62, 22, '#eef1f4'); T(said(['PAKET 1', 'PARCEL 1']), 6, 10, DARK); T(said(['2,99 EUR', '2.99 EUR']), 6, 17, RED); L(6, 25, 46, 1, BLUE); L(50, 10, 10, 8, '#b8742f'); L(54, 10, 2, 8, '#e9c46a'); },
  // what the scammer's database says to a quotation mark
  error500(L, T, C) { L(0, 0, 68, 32, '#f4f4ef'); C('ERROR 500', 5, RED); L(10, 14, 48, 1, GREY); C('DATABASE', 18, DARK); C('FAILED', 25, DARK); },
  // her streaming account, and the penguins of season two
  penguins(L, T, C, t) { L(0, 0, 68, 32, '#24324a'); for (let i = 0; i < 3; i++) peng(L, 12 + i * 18, 5 - (i === 1 && Math.sin(t * 5) > 0 ? 1 : 0)); C(said(['STAFFEL 2', 'SEASON 2']), 21, '#dce3ea'); L(6, 29, 56, 2, '#3a3f48'); L(6, 29, 30, 2, RED); },
  // pay in fruit: apples, and bananas when the CEO leaves any
  fruit(L, T) { L(3, 3, 62, 26, '#eef1f4'); T(said(['GEHALT:', 'PAY:']), 6, 6, DARK); L(10, 15, 10, 9, RED); L(11, 14, 3, 1, RED); L(16, 14, 3, 1, RED); L(14, 12, 1, 3, '#6b4a2f'); L(15, 12, 3, 2, GREEN); L(30, 22, 14, 3, AMBER); L(28, 19, 3, 4, AMBER); L(43, 19, 3, 4, AMBER); L(27, 18, 1, 2, '#6b4a2f'); T('?', 54, 17, GREY); },
  // the gym app counts: four hundred and twelve days
  gym(L, T, C) { bar(L, T, 'GYM', '#e05a2a'); C('412', 10, RED); C(said(['TAGE', 'DAYS']), 17, DARK); L(18, 27, 32, 2, GREY); L(14, 24, 4, 8, DARK); L(50, 24, 4, 8, DARK); },
  // last night's charge: two hundred and fifty for skins
  wallet(L, T, C, t) { bar(L, T, 'BANK', BLUE); C('-249 €', 9, RED); const s = Math.sin(t * 3) > 0 ? 1 : 0; L(24, 26, 20, 3, '#5a3f7a'); L(28, 19, 12, 7, '#5a3f7a'); L(28, 24, 12, 2, AMBER); L(38 + s, 16, 2, 6, RED); L(40 + s, 15, 3, 3, RED); L(33, 24, 2, 2, '#ffffff'); },
  // the card blocked, the new one in two weeks
  locked(L, T, C) { L(6, 4, 30, 18, BLUE); L(6, 8, 30, 3, DARK); L(10, 15, 8, 4, AMBER); L(48, 4, 8, 2, RED); L(48, 4, 2, 8, RED); L(54, 4, 2, 8, RED); L(46, 11, 12, 10, RED); L(51, 14, 2, 4, '#ffffff'); C(said(['GESPERRT 14 TAGE', 'BLOCKED 14 DAYS']), 26, RED); },
  // the landlord's notice: no water from ten to four
  water(L, T, C) { L(14, 6, 4, 3, BLUE); L(12, 9, 8, 6, BLUE); L(13, 15, 6, 2, BLUE); for (let i = 0; i < 14; i++) L(9 + i, 3 + i, 2, 2, RED); T('10-16', 34, 8, DARK); C(said(['KEIN WASSER', 'NO WATER']), 24, BLUE); },
  // complaints in writing, by fax only
  fax(L, T, C, t, age) { const k = Math.min(8, Math.floor(age * 3)); L(24, 12 - k, 18, k, '#efe6c8'); for (let i = 0; i + 2 < k; i += 2) L(26, 13 - k + i, 12, 1, GREY); L(18, 12, 32, 12, '#c9cfd6'); L(18, 12, 32, 2, '#9aa3ad'); L(40, 16, 6, 4, '#5c6474'); L(22, 17, 14, 1, DARK); C(said(['NUR PER FAX', 'FAX ONLY']), 26, RED); },
  // the polite no, and three thumbs down under it
  thumbsdown(L, T) { L(20, 3, 45, 12, '#dcf8c6'); T(said(['NEIN DANKE', 'NO THANKS']), 24, 6, DARK); for (let i = 0; i < 3; i++) thumbDown(L, 26 + i * 12, 19, AMBER); T('3', 62, 22, GREY); },
  // Markus answers with three pizzas, and the channel goes on for forty-seven
  pizzas(L, T, C, t, age) { for (let i = 0; i < 3; i++) slice(L, 6 + i * 16, 6); const n = Math.min(47, Math.floor(age * 12)); L(54, 4, 12, 9, RED); T(String(n), n < 10 ? 58 : 56, 6, '#ffffff'); C('LUNCH', 25, GREY); },
  // the stakeholder map of the copier: boxes around a box nobody opens
  stakeholder(L, T, C) { C('STAKEHOLDER', 1, DARK); L(24, 9, 20, 14, '#b8742f'); L(33, 9, 2, 14, '#e9c46a'); for (const [x, y] of [[2, 12], [2, 19], [56, 12], [56, 19]]) L(x, y, 10, 5, BLUE); L(29, 26, 10, 5, BLUE); for (const y of [14, 21]) { L(12, y, 12, 1, GREY); L(44, y, 12, 1, GREY); } L(34, 23, 1, 3, GREY); },
  // the Alpha Circle: a flame, rule one at five, and the unread climbing
  alpha(L, T, C, t, age) { bar(L, T, 'ALPHA CIRCLE', '#1d2028'); L(58, 1, 3, 4, '#e05a2a'); L(59, 0, 1, 2, AMBER); L(3, 9, 40, 7, '#eef1f4'); T('5:00', 6, 10, DARK); L(3, 18, 52, 7, '#eef1f4'); T('LFG', 6, 19, DARK); const n = Math.min(47, Math.floor(age * 8)); L(52, 26, 14, 6, RED); T(String(n), n < 10 ? 57 : 55, 27, '#ffffff'); },
  // the signal: Markus in the gym's mirror, and the saying under it
  gymselfie(L, T, C, t) { L(0, 0, 68, 24, '#3a3f48'); L(14, 1, 40, 22, '#5c6474'); L(15, 2, 38, 20, '#6b7480'); L(31, 3, 6, 2, '#1a1512'); L(31, 5, 6, 4, '#f3c9a5'); L(29, 9, 10, 8, '#1d2028'); const b = Math.sin(t * 4) > 0 ? 1 : 0; L(24 - b, 9, 5 + b, 3, '#f3c9a5'); L(24 - b, 5, 3 + b, 4, '#f3c9a5'); L(39, 9, 5 + b, 3, '#f3c9a5'); L(41, 5, 3 + b, 4, '#f3c9a5'); L(30, 17, 3, 5, '#41557a'); L(35, 17, 3, 5, '#41557a'); C('SIGNAL', 26, '#e05a2a'); },
  // the counter-signal: the night's monitoring at half past four
  nightmon(L, T, C, t) { L(0, 0, 68, 32, '#0f141c'); T('4:30', 3, 2, AMBER); T('OK', 56, 2, GREEN); for (let i = 0; i < 3; i++) { const y = 10 + i * 7; L(3, y + 5, 62, 1, '#2a3340'); for (let x = 0; x < 62; x += 2) L(3 + x, y + 2 + Math.round(Math.sin(x * 0.4 + t * 2 + i) * 2), 2, 1, [GREEN, '#5aa9ff', AMBER][i]); } },
  // Kevin's voice messages, four and a half minutes of them
  voice(L, T) { ['0:47', '1:12', '0:58', '1:35'].forEach((d, i) => { const y = 1 + i * 8; L(3, y, 56, 7, '#dcf8c6'); L(5, y + 1, 1, 5, DARK); L(6, y + 2, 1, 3, DARK); L(7, y + 3, 1, 1, DARK); for (let k = 0; k < 14; k++) { const h = 1 + (k * 5 + i * 3) % 5; L(11 + k * 2, y + 3 - (h >> 1), 1, h, GREY); } T(d, 42, y + 1, GREY); }); },
  // the finance head's slide: the IT cost centre, and figures from a year ago
  costs(L, T, C) { C(said(['KOSTENSTELLE IT', 'COST CENTRE IT']), 2, DARK); for (const [x, h] of [[14, 13], [26, 10], [38, 7], [50, 4]]) L(x, 23 - h, 8, h, RED); C(said(['HANDLUNGSBEDARF', 'ACTION NEEDED']), 26, RED); }
};
export const SLIDE_NAMES = Object.keys(SLIDES);

export const SLIDE_THINGS = {
  // the screen, 72 wide, its lower edge on `y`; `then`: [second, slide, ...];
  // `zoom` puts it in a phone's frame instead
  slide(th, x, t) {
    const top = th.y - 38, age = ageOf(th);
    let s = th.s; for (const [at, next] of th.then || []) if (age >= at) s = next;
    // `zoom`: what a phone or a laptop shows, close up in its frame
    if (th.zoom) { lrect(x - 3, top - 1, 78, 40, '#1d2028'); lrect(x - 2, top - 2, 76, 42, '#1d2028'); lrect(x + 74, top + 17, 1, 4, '#5c6474'); lrect(x + 1, top + 2, 70, 35, '#fbfbf6'); }
    else { lrect(x - 2, top - 1, 76, 3, '#5c6474'); lrect(x, top + 2, 72, 36, INK); lrect(x + 1, top + 2, 70, 35, '#fbfbf6'); lrect(x + 33, th.y, 6, 2, '#5c6474'); }
    const L = (a, b, w, h, col) => lrect(x + 2 + a, top + 3 + b, w, h, col), T = (str, a, b, col) => write(str, x + 2 + a, top + 3 + b, col);
    SLIDES[s](L, T, (str, b, col, d = 0) => T(str, Math.max(0, Math.round((68 - letters(str)) / 2)) + d, b, col), t, age);
  },
  // a notice on a door, a lid, a wall: `text` in both languages, its middle on
  // x; a line break in it puts the rest on a line of its own, centred
  sign(th, x) {
    const ls = said(th.text).split('\n'), w = Math.max(...ls.map(letters)) + 6, l = x - Math.round(w / 2), h = 2 + 8 * ls.length;
    lrect(l, th.y - h, w, h, INK); lrect(l + 1, th.y - h + 1, w - 2, h - 2, th.paper ?? '#fbfbf6');
    ls.forEach((s, i) => write(s, l + 3 + Math.round((w - 6 - letters(s)) / 2), th.y - h + 3 + 8 * i, th.col ?? RED));
    if (th.post) lrect(x - 1, th.y, 3, th.post, INK);
  },
  // the flip chart of the project nobody knows (sq_berater_3): three circles and
  // their word, and `adds`, written into the middle one
  synergy(th, x) {
    const { y, adds } = th, top = y - 66, w = 58, word = said(['SYNERGIE', 'SYNERGY']), n = Math.floor(ageOf(th) * 7);
    for (const d of [3, 28, w - 4]) lrect(x + d, top + 4, 1, 62, '#5c6474');
    lrect(x, top, w, 40, INK); lrect(x + 1, top + 1, w - 2, 38, '#fbfbf6'); lrect(x + 1, top + 1, w - 2, 2, '#c9cfd6');
    for (const [cx, col] of [[17, '#e0453a'], [29, '#2f5fa8'], [41, '#5fb85a']]) for (let a = 0; a < 64; a++) lrect(x + cx + Math.round(Math.cos(a / 32 * Math.PI) * 10), top + 14 + Math.round(Math.sin(a / 32 * Math.PI) * 10), 1, 1, col);
    write(word, x + Math.round((w - letters(word)) / 2), top + 29, DARK);
    if (adds) { const s = said(adds); lrect(x + Math.round((w - letters(s)) / 2) - 2, top + 10, letters(s) + 3, 9, '#fbfbf6'); write(s.slice(0, n), x + Math.round((w - letters(s)) / 2), top + 12, RED); }
  },
  // a flip chart on its three legs; `lines` come one after the other, as they
  // are written, `under` with so many strokes beneath
  flipboard(th, x) {
    const lines = said(th.lines ?? ['']), all = Array.isArray(lines) ? lines : [lines], w = Math.max(26, ...all.map(l => letters(l) + 7)), top = th.y - 50, n = th.done ? 99 : Math.floor(ageOf(th) * 7);
    for (const d of [3, Math.round(w / 2), w - 4]) lrect(x + d, top + 4, 1, 46, '#5c6474');
    lrect(x, top, w, 32, INK); lrect(x + 1, top + 1, w - 2, 30, '#fbfbf6'); lrect(x + 1, top + 1, w - 2, 2, '#c9cfd6');
    let left = n; all.forEach((l, i) => { if (left > 0) write(l.slice(0, left), x + 4, top + 6 + i * 8, i === all.length - 1 && th.last ? th.last : DARK); left -= l.length; });
    if (left > 0) for (let i = 0; i < (th.under ?? 0); i++) lrect(x + 4, top + 5 + all.length * 8 + i * 2, w - 8, 1, RED);
  },
  // a carton to help oneself from, and what sticks out of it; `out`: what somebody took
  freebox(th, x) {
    const { y, out } = th;
    if (out !== 'ball') { lrect(x + 5, y - 28, 8, 8, INK); lrect(x + 6, y - 27, 6, 6, '#e0453a'); lrect(x + 7, y - 26, 2, 1, '#ffd9d2'); }
    if (out !== 'tape') { lrect(x + 15, y - 28, 9, 8, INK); lrect(x + 16, y - 27, 7, 6, '#c9cfd6'); lrect(x + 18, y - 25, 3, 3, INK); lrect(x + 16, y - 27, 2, 1, '#ffffff'); }
    if (out !== 'book') { lrect(x + 26, y - 31, 10, 11, INK); lrect(x + 27, y - 30, 8, 9, '#2f5fa8'); lrect(x + 28, y - 28, 6, 2, '#f4f4ef'); }
    if (out !== 'cable') for (let i = 0; i < 15; i++) for (let k = 0; k < 3; k++) lrect(x + 38 + i, y - 21 - Math.round(Math.sin(i / 14 * Math.PI) * (8 - k * 2)), 1, 2, ['#9aa3ad', '#f2c230', '#3f7fd0'][k]);
    lrect(x, y - 21, 56, 21, INK); lrect(x + 1, y - 20, 54, 19, '#c08a52'); lrect(x + 1, y - 20, 54, 1, '#d8b483'); lrect(x + 1, y - 2, 54, 1, '#9a6a3a');
    said(['ZU\nVERSCHENKEN', 'FREE\nTO TAKE']).split('\n').forEach((s, i) => write(s, x + 28 - Math.round(letters(s) / 2), y - 17 + i * 8, INK));
  },
  // an office chair for whoever sits behind the table, or for whoever rolls
  // about on their own (`under`): it turns with them, and is not at the desk
  seat(th, x) { const on = th.under && ACT.players.find(a => a.id === th.under)?.p; chair(x, on ? on.y : th.y, (on ? on.dir : th.dir) ?? 1); },
  // the wall of the training room, filled by what is thrown on it: a slide, a
  // picture of art/pics.js at twice its size, or nothing at all (`black`)
  projection(th, x, t) {
    const w = 80, h = 40, top = th.y - h, pic = PICS[th.s];
    lrect(x, top, w, h, SLIDES[th.s] ? '#fbfbf6' : '#0c0f14');
    if (pic) pic.forEach((row, r) => { for (let c = 0, n; c < row.length; c += n) { n = 1; while (row[c + n] === row[c]) n++; lrect(x + 4 + c * 2, top + 6 + r * 2, n * 2, 2, INKS[row[c]]); } });
    if (!SLIDES[th.s]) return;
    const L = (a, b, W, H, col) => lrect(x + 6 + a, top + 4 + b, W, H, col), T = (str, a, b, col) => write(str, x + 6 + a, top + 4 + b, col);
    SLIDES[th.s](L, T, (str, b, col) => T(str, Math.max(0, Math.round((68 - letters(str)) / 2)), b, col), t, ageOf(th));
  },
  // the projector under the ceiling, and its light once it runs
  projector(th, x, t) { lrect(x + 6, th.y - 12, 2, 6, '#5c6474'); lrect(x, th.y - 6, 14, 6, INK); lrect(x + 1, th.y - 5, 12, 4, '#d9dde2'); lrect(x + 2, th.y - 4, 3, 2, th.on ? '#fff6c9' : '#5aa9ff'); if (Math.sin(t * 3) > 0) lrect(x + 11, th.y - 2, 1, 1, RED); },
  // a row of water glasses nobody drinks from
  glasses(th, x) { for (let i = 0; i < (th.n ?? 12); i++) { lrect(x + i * 4, th.y - 5, 3, 5, 'rgba(200,226,240,0.85)'); lrect(x + i * 4, th.y - 3, 3, 3, '#8fc3e0'); lrect(x + i * 4, th.y - 5, 1, 1, '#ffffff'); } }
};
