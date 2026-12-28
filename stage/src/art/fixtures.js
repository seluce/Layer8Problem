import { hooks } from '../core/hooks.js';
import { tx } from '../core/text.js';
import { env } from '../sim/state.js';
import { GALA } from '../sim/gala.js';
import { DAY, GIVEN, given } from '../week/calendar.js';
import { INK, lx } from './sprites.js';
import { signWidth, text3 } from './rooms.js';
import { SNACK, cellarSky, lrect } from './furniture.js';
import { EFFECTS } from './effects.js';
import { AC_PIPE } from './rack-left.js';
import { MICRO } from '../sim/canteen.js';
import { LIFE } from '../sim/lives.js';
import { open } from '../sim/unlock.js';

/** The canteen's microwave: where it stands on the worktop behind the counter,
 *  and its window's colour switched off (render/pokes.js, pokes.test.mjs). */
export const MICROWAVE = { x: 104, top: 85, w: 24, h: 14, glass: '#26303b' };

// ---------- what the events count on being there ----------
// A UPS that has beeped for three days, the vent something scratches behind,
// the coffee fund's piggy bank, Gabi's portafilter: the texts speak of them as
// of things that have always stood there, and the house had them only while
// their event was played. They stand here, on every ordinary day.
//
// They are drawn live and not painted into the floor, because a scene may
// bring its own: pulled out, opened, on fire. `plays` names the props that are
// this very thing (sim/acts.js), `gives` those that only need its place, and
// the traces that do (traces/marks.js); `spot` is a place on a worktop, from x
// to x at that height, and whatever a scene sets down there has it (half the
// kitchen's scenes do). Meanwhile the fixture is not drawn (render/fixtures.js). Everything stands against the wall or on furniture,
// behind whoever passes: `stands` is for the walks (tools/make-blocks.mjs).
const pic = (p, x, y) => EFFECTS.pic({ p, y }, x, 0);
const box = (x, y, w, h, c) => { lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, c); };
const plate = (s, x, y, fill, ink) => { const w = signWidth(s) + 3; box(x, y, w, 9, fill); text3(lx, s, x + 2, y + 2, ink); };
/** How many of Müller's forms 12-B still wait on Frau Elster's desk: five on
 *  the day he filled them in (rep_elster_nemesis_1, 'Formular 12-B, dreifache
 *  Ausfertigung'), one fewer every day. Written out again in black, one is
 *  left, the pencil's (rep_elster_nemesis_2c, 'Budget für einen Bleistift');
 *  eaten or wept over, none is. */
export function formsLeft() {
  if (given('rep_elster_nemesis_1') !== 1) return 0;
  const again = given('rep_elster_nemesis_2c');
  return again == null ? Math.max(1, 5 - GIVEN.get('rep_elster_nemesis_1').ago) : again === 2 ? 1 : 0;
}
const bottle = (x, y) => { box(x, y, 6, 14, '#c0392b'); lrect(x + 1, y + 1, 1, 12, '#e0685a'); lrect(x + 1, y - 3, 4, 3, INK); lrect(x + 4, y - 2, 2, 1, INK); lrect(x + 1, y + 4, 4, 3, '#f4f4ef'); };

export const FIXTURES = {
  og2: [
    // one cabinet door of the counter is the dishwasher's
    { id: 'dishwasher', x: 61, plays: ['undersink'], draw(x) {
      lrect(x, 109, 23, 10, '#aab3bb'); lrect(x, 109, 23, 2, '#3b4250'); lrect(x + 1, 109, 2, 1, '#5dff8a'); lrect(x + 16, 109, 5, 1, '#9aa3ad');
      lrect(x + 4, 112, 15, 1, INK); lrect(x + 4, 113, 15, 1, '#e9edf0'); lrect(x + 22, 109, 1, 10, '#7d868f');
    } },
    // the coffee fund, on the counter left of the machine, with Gabi's tally
    // beside it: standing on the worktop (G.top, 105), where the mugs stand -
    // the right of the machine is 101 because the Raspberry Pi is under it.
    { id: 'piggy', x: 87, plays: ['piggy'], spot: [84, 106, 103], draw(x) { pic('piggy', x, 105); pic('paper', x + 11, 105); } },
    // the removal box of somebody who left in 2019, until Müller throws it out;
    // in December the tree has its place
    { id: 'removalBox', x: 301, stands: true, plays: ['removal'], off: () => env.deco || given('sq_moving_box') === 0, draw(x) { EFFECTS.removal({ y: 123 }, x); } },
    { id: 'firstaid', x: 366, plays: ['firstaid', 'firstaidopen'], draw(x) { box(x, 94, 13, 10, '#f4f4ef'); lrect(x + 1, 102, 11, 1, '#c9d0d6'); lrect(x + 5, 96, 3, 6, '#2f9e5b'); lrect(x + 4, 97, 5, 3, '#2f9e5b'); lrect(x + 5, 98, 3, 1, '#49c07a'); } },
    // Müller has it in his hand since the fire drill, the hook is empty
    { id: 'bottleIt', x: 493, plays: ['wallbottle'], off: () => given('sq_fire_drill_1') === 0, draw(x) { lrect(x + 1, 74, 4, 1, '#5c6474'); bottle(x, 78); } },
    { id: 'fireButton', x: 504, draw(x) { box(x, 78, 8, 8, '#c0392b'); lrect(x + 2, 80, 4, 4, '#f4f4ef'); lrect(x + 3, 81, 2, 2, INK); } },
    { id: 'binIt', x: 733, stands: true, plays: ['smokebin'], draw(x) { box(x, 111, 9, 11, '#5c6474'); lrect(x + 1, 112, 7, 1, '#7d848f'); lrect(x + 2, 109, 4, 3, '#f4f4ef'); lrect(x + 5, 110, 2, 2, '#d9dde2'); } },
    // set to five by Müller and to two by Egon
    { id: 'radiatorIt', x: 764, plays: ['radiatorgone'], gives: ['noRadiator'], draw(x) {
      box(x, 98, 40, 12, '#e4e8ea'); for (let i = 3; i < 38; i += 4) { lrect(x + i, 99, 1, 10, '#b3bbc2'); } lrect(x + 1, 99, 38, 1, '#ffffff');
      lrect(x + 2, 110, 1, 2, '#9aa3ad'); lrect(x + 37, 110, 1, 2, '#9aa3ad'); lrect(x + 40, 99, 3, 4, INK); lrect(x + 40, 100, 2, 2, '#d94141');
    } }
  ],
  og5: [
    // the boss's vision of the week (lives/wichtig.js, the game's only):
    // printed in colour on the anteroom's desk from Tuesday's half past ten
    // until he comes across it on Friday. `week`: a day (null: any) and a cue
    // it stands with, for the bench; outside the game it is not there at all
    { id: 'visionSheet', x: 184, y: 132.6, week: [1, 'visionOut'], draw(x) {
      if (!LIFE.on || !(DAY === 1 ? LIFE.cues.visionOut != null : DAY === 4 ? LIFE.cues.visionGone == null : DAY > 1)) return;
      box(x, 107, 9, 11, '#f4f4ef'); lrect(x + 1, 108, 7, 3, '#3b82c4'); lrect(x + 2, 113, 1, 4, '#2f9e5b'); lrect(x + 4, 115, 1, 2, '#e0a91a'); lrect(x + 6, 112, 1, 5, '#d94141');
    } },
    // the flask on the anteroom's desk until the boss takes it in passing
    // (lives/wichtig.js the_usual): Müller's stands there every morning, with
    // its label ('DAS ÜBLICHE - KALIBRIERT', cof_ceo_maschine_2a), Gabi's tea
    // from the minute she has set it down (lives/gabi.js tea)
    { id: 'theUsual', x: 176, y: 132.7, week: [null, 'flaskOut'], draw(x) {
      if (!LIFE.on || LIFE.cues.flaskTaken != null) return;
      const own = given('cof_ceo_maschine_2a') === 0 && (GIVEN.get('cof_ceo_maschine_2a').ago > 0 || env.time < 585);
      if (!own && LIFE.cues.flaskOut == null) return;
      lrect(x + 1, 105, 4, 3, INK); lrect(x + 2, 106, 2, 2, '#c9cfd6'); box(x, 108, 6, 10, '#3f7a4a'); lrect(x + 1, 109, 1, 7, '#6aa877'); if (own) lrect(x + 2, 111, 3, 3, '#f4f4ef');
    } },
    // the green can of the boss's son beside the bench, once he has set it
    // down (lives/guests.js junior); he leaves it there
    { id: 'sonCan', x: 88, week: [null, 'sonCan'], plays: ['greencan'], draw(x) { if (LIFE.on && LIFE.cues.sonCan != null) pic('greencan', x, 124); } },
    // and the consultant's synergy on the wall behind the big desk, from
    // Wednesday to Thursday, once Herr Brandt has been here: three circles,
    // and an arrow that comes back to where it began
    { id: 'synergySheet', x: 708, week: [2, 'synergy'], draw(x) {
      if (!LIFE.on || !(DAY === 2 ? LIFE.cues.synergy != null : DAY === 3 && open({ seen: ['sq_brandt_1'] }))) return;
      box(x, 72, 22, 26, '#f4f4ef'); lrect(x + 8, 71, 6, 2, '#e4d9a8');
      for (const [dx, dy, c] of [[4, 77, '#3b82c4'], [10, 77, '#d94141'], [7, 82, '#2f9e5b']]) { lrect(x + dx + 1, dy, 5, 1, c); lrect(x + dx + 1, dy + 6, 5, 1, c); lrect(x + dx, dy + 1, 1, 5, c); lrect(x + dx + 6, dy + 1, 1, 5, c); }
      lrect(x + 4, 94, 13, 1, INK); lrect(x + 17, 91, 1, 4, INK); lrect(x + 4, 91, 1, 3, INK); lrect(x + 3, 92, 3, 1, INK); lrect(x + 4, 91, 13, 1, INK);
    } }
  ],
  eg: [
    // the canteen's microwave on the worktop behind the counter (art/floors.js):
    // lit while the cook thaws the menu in it (sim/canteen.js), the frozen
    // block going round on its plate
    { id: 'microwave', x: MICROWAVE.x, off: () => GALA.on, gives: ['barfridge'], draw(x, t) {
      const { top, w, h, glass } = MICROWAVE, on = t < MICRO.until;
      box(x, top, w, h, '#e9ecef'); lrect(x + 1, top + 1, w - 2, 1, '#ffffff');
      lrect(x + 2, top + 2, 14, 10, on ? '#e9c46a' : glass);
      if (on) { const k = Math.floor(t * 3) % 6; lrect(x + 4 + (k < 3 ? k : 6 - k) * 2, top + 8, 5, 3, '#cfe9ff'); lrect(x + 3, top + 11, 12, 1, '#c9a14a'); }
      else lrect(x + 3, top + 3, 4, 1, '#3d4a5a');
      lrect(x + 17, top + 2, 5, 3, '#12321f'); if (on) lrect(x + 18, top + 3, 1 + Math.floor(t * 2) % 3, 1, '#5dff8a');
      lrect(x + 18, top + 7, 3, 3, '#9aa3ad'); lrect(x + 19, top + 8, 1, 1, INK);
    } },
    // the canteen's own, the one that works
    { id: 'snackEg', x: 185, stands: true, off: () => GALA.on, draw(x, t) {
      const T = SNACK.top, pack = ['#e0a91a', '#c0392b', '#3b82c4', '#2f9e5b', '#f08fb8', '#8a5a3a'];
      box(x, T, SNACK.w, SNACK.h, '#2f5f9e'); lrect(x + 1, T + 1, 22, 5, '#4f86c8'); lrect(x + 3, T + 2, 14, 2, '#f6e27a');
      box(x + 2, T + 7, 15, 27, '#3d5266');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const [dx, dy] = SNACK.coil(r, c); lrect(x + dx - 1, T + dy + 1, 3, 1, '#8fa2b4'); if ((r * 4 + c) % 7 !== 5) { lrect(x + dx, T + dy - 4, 2, 5, pack[(r * 5 + c) % 6]); lrect(x + dx, T + dy - 4, 2, 1, '#ffffff'); } }
      lrect(x + 3, T + 8, 1, 24, 'rgba(255,255,255,0.35)');
      lrect(x + 18, T + 9, 4, 4, '#12321f'); lrect(x + 19, T + 10, Math.floor(t * 1.2) % 4 ? 2 : 0, 1, '#5dff8a');
      for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) lrect(x + 19 + c * 2, T + 15 + r * 2, 1, 1, '#dfe6ee');
      lrect(x + 19, T + 23, 2, 4, INK); box(x + 3, T + 36, 13, 5, '#1d2a3a');
    } },
    // the best coffee machine of the house, polished, on a cupboard of her own
    { id: 'portafilter', x: 381, stands: true, draw(x, t) {
      box(x, 100, 18, 21, '#6b4a32'); lrect(x + 1, 101, 16, 2, '#8a6344'); lrect(x + 8, 104, 1, 16, '#4a3322');
      pic('espresso', x, 100); if (Math.floor(t * 0.5) % 5 === 0) { lrect(x + 5, 86 - Math.floor(t * 4 % 3), 1, 2, 'rgba(255,255,255,0.5)'); }
    } },
    // the label printer that prints nothing but stripes
    { id: 'labelPrinter', x: 387, y: 142.2, plays: ['printer'], gives: ['pastramiBag'], draw(x, t) { box(x, 111, 13, 9, '#d9dde2'); lrect(x + 1, 112, 11, 2, '#f1f3f5'); lrect(x + 3, 116, 7, 1, INK); lrect(x + 4, 117, 5, 3, '#f4f4ef'); lrect(x + 5, 117, 1, 3, INK); lrect(x + 7, 117, 1, 3, INK); lrect(x + 10, 113, 1, 1, Math.floor(t) % 3 ? '#5dff8a' : '#1f5a32'); } },
    // the waste paper, with more in it than fits
    { id: 'paperSkip', x: 622, stands: true, gives: ['boxes'], draw(x) {
      box(x, 100, 32, 18, '#2f5f9e'); lrect(x + 1, 101, 30, 2, '#4f86c8'); for (const dx of [8, 16, 24]) lrect(x + dx, 103, 1, 14, '#244b7c');
      lrect(x + 3, 118, 4, 3, INK); lrect(x + 25, 118, 4, 3, INK);
      lrect(x + 4, 96, 9, 4, INK); lrect(x + 5, 97, 7, 3, '#f4f4ef'); lrect(x + 14, 94, 11, 6, INK); lrect(x + 15, 95, 9, 5, '#c08a52'); lrect(x + 19, 95, 1, 5, '#d8a468');
      lrect(x + 12, 106, 8, 6, '#f4f4ef'); lrect(x + 13, 107, 6, 1, '#2f5f9e'); lrect(x + 13, 109, 5, 1, '#2f5f9e');
      hooks.snowCap?.(x, 32, 95, 6);
    } }
  ],
  ug: [
    // the store where the door fell shut behind Lena
    { id: 'storeDoor', x: 405, draw(x) {
      box(x, 64, 26, 48, '#848d96'); box(x + 3, 67, 20, 45, '#6f7a86'); lrect(x + 5, 69, 16, 41, '#7d8894'); lrect(x + 5, 88, 16, 1, '#5f6a75');
      lrect(x + 18, 89, 3, 2, '#2a3039'); box(x + 14, 78, 6, 8, '#3b4250'); for (let i = 0; i < 4; i++) lrect(x + 15 + (i % 2) * 2, 80 + (i >> 1) * 2, 1, 1, '#c9cfd6');
      const s = tx('sign.store'); plate(s, x + 13 - ((signWidth(s) + 3) >> 1), 54, '#f4f4ef', INK);
    } },
    // the alarm beside the server room's door, still whole
    { id: 'serverAlarm', x: 522, gives: ['smashedAlarm'], draw(x, t) {
      box(x + 1, 58, 9, 4, '#9aa3ad'); lrect(x + 2, 62, 7, 1, INK); lrect(x + 2, 63, 7, 5, INK); lrect(x + 3, 63, 5, 4, '#d63b2b'); lrect(x + 4, 63, 2, 1, '#ff8a7a'); lrect(x + 5, 68, 1, 10, '#5c6474');
      box(x + 1, 78, 9, 9, '#3b4250'); lrect(x + 2, 79, 7, 2, '#1c2a1e'); lrect(x + 3, 79, Math.floor(t * 0.5) % 2 ? 2 : 3, 1, '#5dff8a'); for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) lrect(x + 2 + c * 2, 82 + r * 2, 1, 1, '#c9cfd6');
    } },
    { id: 'vent', x: 654, plays: ['vent'], gives: ['ventTrap'], draw(x) { box(x, 40, 30, 16, '#8a96a8'); for (let i = 0; i < 4; i++) lrect(x + 3, 43 + i * 3, 24, 1, INK); } },
    // a strip of daylight, at the height of the car park's tyres
    { id: 'cellarWindow', x: 689, plays: ['windowopen'], gives: ['cellarOpen'], draw(x) {
      box(x, 50, 24, 12, '#8a929c'); cellarSky(x, 50);
      for (const dx of [6, 11, 16]) lrect(x + dx, 51, 1, 10, '#3b4250');
    } },
    // the cooling unit's condensate pipe, out over rack 6 (srv_leak_1 and what
    // comes of it, art/racks.js)
    { id: 'acPipe', x: AC_PIPE.x, plays: ['acpipe', 'udder'], gives: ['cocoon', 'bubbleBowl'], draw(x) { EFFECTS.acpipe({ y: AC_PIPE.y }, x); } },
    { id: 'bottleUg', x: 717, plays: ['firebottle'], draw(x) { lrect(x + 1, 72, 4, 1, '#5c6474'); bottle(x, 76); } },
    { id: 'ups', x: 713, plays: ['ups', 'bigbutton'], gives: ['thermostat'], draw(x, t) {
      box(x, 97, 14, 24, '#23262d'); lrect(x + 2, 99, 10, 5, '#16304a'); for (let i = 0; i < 4; i++) lrect(x + 3 + i * 2, 103 - i, 1, 1 + i, i < 3 || Math.floor(t * 0.8) % 2 ? '#5aa9ff' : '#2a4a6a');
      lrect(x + 11, 106, 1, 1, '#5dff8a'); for (let i = 0; i < 4; i++) lrect(x + 2, 109 + i * 3, 10, 1, '#3a404c');
    } }
  ],
  og1: [
    // Frau Elster's tray, with what is still to be checked; or the forms 12-B
    // Müller filled in, fewer every day. On Friday afternoon she clears the
    // desk, and nothing is left on it (lives/elster.js friday_desk). Under ten
    // years of server logs there is no room for it
    { id: 'elsterTray', x: 698, y: 132.7, gives: ['logStacks', 'photoframe'], draw(x) {
      if (LIFE.cues.deskClear != null) return;
      const n = formsLeft();
      for (let i = 0; i < n; i++) { const y = 115 - i * 3, dx = i % 2; lrect(x + dx, y, 8, 3, INK); lrect(x + dx + 1, y, 6, 2, '#f4f4ef'); lrect(x + dx + 1, y + 1, 6, 1, '#e3c6c6'); }
      if (n) { lrect(x + (n - 1) % 2 + 2, 115 - (n - 1) * 3, 2, 1, '#c0392b'); return; }
      lrect(x, 114, 9, 4, INK); lrect(x + 1, 115, 7, 2, '#7d868f'); lrect(x + 1, 112, 7, 2, '#f4f4ef'); lrect(x + 2, 111, 6, 1, '#e4d9a8');
    } },
    { id: 'projector', x: 587, plays: ['projector'], gives: ['idleBeamer'], draw(x) { lrect(x + 6, 44, 2, 6, '#5c6474'); box(x, 50, 14, 6, '#d9dde2'); lrect(x + 2, 52, 3, 2, '#5aa9ff'); lrect(x + 8, 52, 4, 1, '#9aa3ad'); } },
    { id: 'flipOg1', x: 524, stands: true, plays: ['flipboard'], draw(x) {
      for (const dx of [2, 8, 15]) lrect(x + dx, 80, 1, 41, '#5c6474'); box(x, 78, 18, 23, '#f4f4ef'); lrect(x + 1, 79, 16, 2, '#c9d0d6');
      // Chantal's motto of the week from Monday before lunch on, a heart and
      // a sun and not a word (lives/chantal.js motto, the game's only): the
      // sheet with the figures is turned over the back for it
      const heart = LIFE.on && (DAY > 0 || LIFE.cues.mottoHeart != null), sun = LIFE.on && (DAY > 0 || LIFE.cues.mottoSun != null);
      if (!heart) { lrect(x + 3, 84, 9, 1, '#3b6ea8'); lrect(x + 3, 87, 12, 1, '#3b6ea8'); lrect(x + 3, 92, 4, 5, '#2f9e5b'); lrect(x + 8, 90, 3, 7, '#e0a91a'); lrect(x + 12, 94, 3, 3, '#d94141'); return; }
      lrect(x + 3, 84, 2, 1, '#e0617a'); lrect(x + 6, 84, 2, 1, '#e0617a'); lrect(x + 2, 85, 7, 2, '#e0617a'); lrect(x + 3, 87, 5, 1, '#e0617a'); lrect(x + 4, 88, 3, 1, '#e0617a'); lrect(x + 5, 89, 1, 1, '#e0617a');
      if (!sun) return;
      lrect(x + 11, 91, 3, 5, '#e0a91a'); lrect(x + 10, 92, 5, 3, '#e0a91a'); for (const [dx, dy] of [[12, 89], [12, 97], [8, 93], [16, 93], [9, 90], [15, 90], [9, 96], [15, 96]]) lrect(x + dx, dy, 1, 1, '#e0a91a');
    } }
  ],
  og3: [
    // the ShredMaster 3000, until the smart one has its place
    { id: 'shredder', x: 737, stands: true, plays: ['smartshredder'], gives: ['boxes', 'newcopier'], draw(x) {
      box(x, 103, 17, 21, '#4a5160'); lrect(x + 1, 104, 1, 19, '#6a7384'); box(x + 3, 111, 11, 11, '#c9cfd6');
      for (let i = 0; i < 9; i++) lrect(x + 4 + i, 114 - (i * 5 % 3), 1, 7 + (i * 5 % 3), i % 3 ? '#f4f4ef' : '#aeb6bf');
      box(x - 1, 97, 19, 8, '#23262d'); lrect(x + 2, 100, 11, 1, '#0c0e12'); lrect(x + 2, 99, 11, 1, '#5c6474'); lrect(x + 15, 100, 1, 1, '#5dff8a'); lrect(x + 15, 102, 1, 1, '#d94141');
    } },
    // a bulb on its cable, since the renovation stopped: it has a loose contact
    { id: 'bulb', x: 848, draw(x, t) {
      const k = Math.floor(t * 9), on = (Math.imul(k, 2654435761) >>> 0) % 11 > 1 || t % 7 > 1.6;
      lrect(x, 44, 1, 12, INK); lrect(x - 1, 55, 3, 2, '#5c6474'); lrect(x - 1, 57, 3, 4, on ? '#fff3b8' : '#9a9484'); lrect(x, 61, 1, 1, on ? '#fff3b8' : '#7d786b');
      if (on) for (const r of [13, 10, 7, 4]) for (let dy = -r; dy <= r; dy++) { const w = Math.round(Math.sqrt(r * r - dy * dy)); lrect(x - w, 59 + dy, w * 2 + 1, 1, 'rgba(255,236,160,0.07)'); }
    } }
  ]
};
/** Every fixture by its id, with its floor. */
export const FIXTURE_LIST = Object.entries(FIXTURES).flatMap(([floor, list]) => list.map(x => ({ ...x, floor })));
