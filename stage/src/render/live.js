import { hooks } from '../core/hooks.js';
import { DETAIL, FRAME, framed } from '../core/frame.js';
import { hhmm } from '../core/util.js';
import { lang } from '../core/text.js';
import { WW, phase } from '../sim/world.js';
import { ST, X_LEFT, X_RIGHT, Y_BOTTOM, Y_TOP, isSet, roomAt, setAt, setBounds, worldY } from '../sim/places.js';
import { CH, DESKS, KBENCH, KTABLE, W, chars, clock, dialTime, env, inbox, motes, parts, vals, wichtigNear } from '../sim/state.js';
import { WEATHER, WEATHER_DIM } from '../sim/weather.js';
import { STORM, STORM_DIM, rainHard } from '../sim/storm.js';
import { snowLevel } from '../sim/snow.js';
import { seasonKey } from '../sim/season.js';
import { CAB, cabOpenAt, housePeople } from '../sim/offstage.js';
import { walkersOn } from '../sim/walkons.js';
import { GALA } from '../sim/gala.js';
import { GUEST_DOORS, guestsIn } from '../sim/guests.js';
import { SCENE, shownInScene } from '../sim/scene.js';
import { ACT, coffeeTold, deskShows, monitorShows } from '../sim/acts.js';
import { knownKey, knows } from '../sim/known.js';
import { wcBusy, wcDoorOpen } from '../sim/everyday.js';
import { INK, SHEETS, faintly, lx } from '../art/sprites.js';
import { chair, depthOf, drawChar, drawEmote, inFront, onCall } from '../art/figures.js';
import { FONT, IT_GLASS, WC, bg, drawBackground, signWidth, text3 } from '../art/rooms.js';
import { PHONE_AT, deskPhone, drawItem, tableCake } from '../art/furniture.js';
import { PROGRAMS, PROGRAMS_LIVE, PROGRAM_GLOW, deskProgram } from '../art/screens.js';
import { P } from '../art/floors.js';
import { drawHouse } from '../art/building.js';
import { tableTop, takenAtSeat } from './marks.js';
import { fixtureItems } from './fixtures.js';
import { MUGS, drawMug, drawTrophies } from '../art/trophies.js';
import { BARS } from '../sim/bars.js';
import { drawWorld, floorsIn, houseLampOn, houseLights, liftSign, streakOnGlass, wo } from './house.js';
import { dogPeekItems } from './animals.js';
import { LIFE } from '../sim/lives.js';
import { DAY } from '../week/calendar.js';
import { LEAN } from '../lives/egon.js';
import { drawSet, setLights, so } from './sets.js';
import { bloom, glossFloor, onFeet } from './gloss.js';
import { itemShade } from '../art/shade.js';
import { LIVED, SILL_PIGEON, coolerGulp, freshCoffee, pigeonLook, pigeonStares, steamOff } from '../art/lived.js';
import { drawPigeonFront } from './moments.js';

// ---------- live world, particles, camera, light ----------
FONT['#'] = '101111101111101';
// The canvas drawn on: the director page's own #out, or the one the game hands
// over through attach() (src/embed.js). The game's page has no #out, so until
// then there is nothing to draw on and resize() waits.
export let out = document.getElementById('out'), ox = out?.getContext('2d');
export const mid = document.createElement('canvas'), mx = mid.getContext('2d');
export const lm = document.createElement('canvas'), lmx = lm.getContext('2d');
export function attach(canvas) { out = canvas; ox = canvas.getContext('2d'); resize(); }

export function resize() {
  if (!out) return;
  const r = out.getBoundingClientRect(), dpr = Math.min(2, window.devicePixelRatio || 1, DETAIL.wide / Math.max(1, r.width));
  out.width = Math.max(320, Math.round(r.width * dpr)); out.height = Math.max(180, Math.round(r.height * dpr));
  lm.width = Math.ceil(out.width / 2); lm.height = Math.ceil(out.height / 2);
}
window.addEventListener('resize', resize);

// `ride` is the part of a pixel the camera gives way to the walker it follows
// (render/camera.js rideWith); the glide itself is x, y and z
export const cam = { x: 160, y: 100, z: 1, ride: 0 }, camT = { x: 160, y: 100, z: 1, k: 2.5 };
export function setCam(x, y, z, k = 2.5, snap = false) { Object.assign(camT, { x, y, z, k }); if (snap) Object.assign(cam, { x, y, z }); }
export const BUILDING = { x0: X_LEFT, y0: Y_TOP, x1: X_RIGHT, y1: Y_BOTTOM };
// In the game the picture fills the window, whatever its shape, and the
// interface stands on it: `frame` is how much of each edge it covers, in
// canvas pixels. The camera then means the middle of what is left free, so a
// card along the foot lifts the scene instead of covering it, and it comes
// only as near as 320 by 180 of the world, divided by the zoom, still go into
// the free part (FIT: in height a little less, floor and ceiling are what
// goes first). Off - the director's page, the benches - the picture is the
// 16:9 it always was.
export const frame = { on: false, top: 0, right: 0, bottom: 0, left: 0 };
export const FIT = 0.9;
const EARTH = 20;                     // rows of bare earth at the foot of the house
function frameView() {
  const fw = Math.max(80, out.width - frame.left - frame.right), fh = Math.max(60, out.height - frame.top - frame.bottom);
  const set = setAt(cam.y), b = set ? setBounds(set) : BUILDING;
  // never so far back that the picture is wider than the house and its street
  const s = Math.max(set ? 0 : out.width / (b.x1 - b.x0), Math.min(fw * cam.z / 320, fh * cam.z / (180 * FIT)));
  const vw = out.width / s, vh = out.height / s;
  // What a card covers along the foot may lie outside the world: below the
  // basement there is more earth (render). Nothing else may, for neither the
  // bar at the top nor the phone covers the whole edge it stands at.
  const along = (c, lead, free, size, lo, hi) => (free >= hi - lo ? (lo + hi) / 2 - lead - free / 2 : Math.max(lo - lead, Math.min(hi - lead - free, c - lead - free / 2)));
  const aside = along(cam.x + cam.ride, frame.left / s, fw / s, vw, b.x0, b.x1);
  const x0 = set ? aside : Math.max(b.x0, Math.min(b.x1 - vw, aside));
  const down = along(cam.y, frame.top / s, fh / s, vh, b.y0, b.y1);
  const y0 = set ? down : Math.max(b.y0, down);
  return { x0, y0, vw, vh, s, set, b };
}
export function view() {
  if (frame.on) return frameView();
  const vw = 320 / cam.z, vh = 180 / cam.z;
  // the world is the whole building, or the set the camera was cut to (a
  // room below it that no view of the house reaches); a view wider than
  // it is centred on it
  const set = setAt(cam.y), b = set ? setBounds(set) : BUILDING;
  const BW = b.x1 - b.x0, BH = b.y1 - b.y0;
  const x0 = vw >= BW ? b.x0 + (BW - vw) / 2 : Math.max(b.x0, Math.min(b.x1 - vw, cam.x + cam.ride - vw / 2));
  const y0 = vh >= BH ? b.y0 + (BH - vh) / 2 : Math.max(b.y0, Math.min(b.y1 - vh, cam.y - vh / 2));
  return { x0, y0, vw, vh, s: out.width / vw, set, b };
}
export const toOut = (x, y, v) => [(x - v.x0) * v.s, (y - v.y0) * v.s];
/** The square a light paints, around (X, Y) with half side R on a canvas at
 *  `k` times the out canvas, cut to the light's `box` (world numbers) if it
 *  has one: the street's head lamps stay in the car park's open back. Null
 *  when nothing of it is left. */
export function lightRect(l, X, Y, R, v, k = 1) {
  if (!l.box) return [X - R, Y - R, 2 * R, 2 * R];
  const [bx0, by0] = toOut(l.box[0], l.box[1], v), [bx1, by1] = toOut(l.box[2], l.box[3], v);
  const a = Math.max(X - R, bx0 * k), b = Math.max(Y - R, by0 * k), c = Math.min(X + R, bx1 * k), d = Math.min(Y + R, by1 * k);
  return c > a && d > b ? [a, b, c - a, d - b] : null;
}
export function rect(x, y, w, h, c) { lx.fillStyle = c; lx.fillRect(x, y, w, h); }
export function line(x0, y0, x1, y1, col) {
  const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0), 1);
  lx.fillStyle = col;
  for (let i = 0; i <= n; i++) lx.fillRect(Math.round(x0 + (x1 - x0) * i / n), Math.round(y0 + (y1 - y0) * i / n), 1, 1);
}
export const AFTER_HOURS = 1020;
/** The IT floor's row of lamps, as the other floors have theirs (art/floors.js). */
export const IT_LAMPS = [[150, 'kitchen'], [412, 'corridor'], [602, 'it'], [772, 'it']];
export function lampOn(room) {
  if (hooks.stormLampsOut?.('og2', room)) return false;
  if (W.power > 0) return false;
  // the cleaning man switches it on where he works, after everybody has gone
  // (sim/guests.js); by day a room that is dark is dark for a reason
  if (!W.lights[room]) return env.time >= AFTER_HOURS && guestsIn('og2', room).length > 0;
  if (W.lightStart[room] > 0) return Math.floor(W.lightStart[room] * 14) % 3 !== 0;
  if (room === 'corridor' && W.flicker) return W.flickOn > 0;
  return true;
}

/** What the machine shows: what the scene's text says (staging/displays.js),
 *  or what the day has made of it. */
export const coffeeShows = () => { const told = coffeeTold(); return told?.like ?? (told ? 'text' : W.coffee); };
/** A text on its 17 pixels: standing if it fits, else running through. */
function coffeeText({ de, en, col, blink }, X, Y, t) {
  const s = lang() === 'en' ? en : de, w = signWidth(s) - 1;
  rect(X - 1, Y - 1, 19, 9, '#0b0f12');
  if (blink && t % 1.2 > 0.9) return;
  lx.save(); lx.beginPath(); lx.rect(X, Y, 17, 7); lx.clip();
  text3(lx, s, w <= 17 ? X + Math.floor((17 - w) / 2) : X + 17 - Math.floor((t * 14) % (w + 22)), Y + 1, col);
  lx.restore();
}
/** The crack a hammer left in it, on the day of the blow and after (traces/cof_revolte_1.js). */
export const crackOn = (X, Y) => { for (const [x, y] of [[2, 0], [3, 1], [4, 1], [5, 2], [6, 3], [8, 3], [9, 4], [10, 5], [11, 5], [12, 6], [7, 2], [6, 1]]) rect(X + x, Y + y, 1, 1, '#d6dde4'); };
export function coffeeDisplay(t) {
  const X = 109, Y = 88, state = coffeeShows();
  if (W.power > 0) return;
  // its plug pulled for the day (art/things.js noCoffee): dark, whatever it showed
  if (hooks.coffeeUnplugged?.()) { rect(X - 1, Y - 1, 19, 9, '#07090c'); return; }
  if (state === 'text') { coffeeText(coffeeTold(), X, Y, t); return; }
  if (state === 'doom') {
    if (Math.floor(t / 1.4) % 2 === 0) text3(lx, 'DOOM', X, Y + 1, '#e0443a');
    else for (let x = 0; x < 17; x++) {
      const h = 1 + Math.floor((Math.sin(x * 1.7 + t * 9) + Math.sin(x * 0.6 - t * 5)) * 1.3 + 2.5);
      for (let y = 0; y < h; y++) rect(X + x, Y + 6 - y, 1, 1, y > h - 2 ? '#ffd166' : y > h - 4 ? '#f77f3a' : '#b3261e');
    }
  } else if (state === 'btc') {
    text3(lx, 'BTC', X, Y + 1, '#f7931a');
    for (let i = 0; i < 5; i++) { const h = 1 + ((i * 2 + Math.floor(t * 5)) % 6); rect(X + 12 + i, Y + 7 - h, 1, h, '#5dff8a'); }
  } else if (state === 'safe') text3(lx, 'SAFE', X + 1, Y + 1, '#5dff8a');
  else if (state === 'empty') { if (Math.floor(t * 2) % 2) text3(lx, 'FILL', X + 1, Y + 1, '#ff6b5a'); }
  else if (state === 'bsod') { rect(X - 1, Y - 1, 19, 9, '#1f4fbf'); if (Math.floor(t / 2) % 2) text3(lx, '404', X + 3, Y + 1, '#ffffff'); else for (const [dx, dy, h] of [[6, 1, 1], [6, 4, 1], [10, 1, 1], [9, 2, 3], [10, 5, 1]]) rect(X + dx, Y + dy, 1, h, '#ffffff'); }
  else if (state === 'melt') {
    rect(X - 1, Y - 1, 19, 9, '#2a0806');
    for (let x = 0; x < 17; x++) { const h = 2 + Math.floor((Math.sin(x * 1.3 + t * 11) + Math.sin(x * 0.7 - t * 6)) * 1.4 + 2.5); for (let y = 0; y < h; y++) rect(X + x, Y + 6 - y, 1, 1, y > h - 2 ? '#ffd166' : '#ff5a2a'); }
  }
  else if (state === 'dead') rect(X - 1, Y - 1, 19, 9, '#07090c');
  else { text3(lx, 'OK', X + 5, Y + 1, '#5dff8a'); if (state === 'cracked') crackOn(X, Y); }
  hooks.traceDisplay?.(X, Y, t);
}

// What Müller's screen shows instead of the log while he reads something:
// the scene's medium (sim/scene.js MEDIA), or the mail the game has open
// (stage.js mail()). Each paints the 18 by 14 of the screen at x, y.
export const SCREENS = {
  // the mail client: an envelope, and a red dot while the mail is new
  mail(x, y, w, h, t) {
    rect(x, y, w, h, '#dfe6ee'); rect(x, y, w, 2, '#3b6ea8');
    rect(x + 3, y + 4, 12, 8, INK); rect(x + 4, y + 5, 10, 6, '#fbfbf6');
    for (let i = 0; i < 5; i++) { rect(x + 4 + i, y + 5 + i, 1, 1, '#8a94a3'); rect(x + 13 - i, y + 5 + i, 1, 1, '#8a94a3'); }
    if (Math.floor(t * 2) % 2) rect(x + 14, y + 3, 3, 3, '#e0453a');
  },
  // the ticket queue: a mark by urgency, a line of text, one row picked out
  tickets(x, y, w, h, t) {
    rect(x, y, w, h, '#101821'); rect(x, y, w, 2, '#f2a23a');
    const picked = Math.floor(t / 1.5) % 5;
    for (let r = 0; r < 5; r++) { const yy = y + 3 + r * 2; rect(x + 1, yy, 1, 1, ['#ff6b5a', '#f2a23a', '#f2a23a', '#5dff8a', '#7fe3ff'][r]); rect(x + 3, yy, 7 + (r * 5) % 8, 1, r === picked ? '#ffffff' : '#7d8794'); }
  },
  // an alert nobody asked for: the screen flashes behind a warning sign
  alert(x, y, w, h, t) {
    rect(x, y, w, h, Math.floor(t * 3) % 2 ? '#b3261e' : '#4a0d0a');
    for (let i = 0; i < 6; i++) rect(x + 8 - i, y + 2 + i, 2 + 2 * i, 1, '#ffd45e');
    rect(x + 8, y + 4, 2, 2, INK); rect(x + 8, y + 7, 2, 1, INK);
    rect(x + 3, y + 10, 12, 1, '#ffffff'); rect(x + 5, y + 12, 8, 1, '#ffffff');
  },
  // the calendar: a month of boxes, and the appointment the text is about
  calendar(x, y, w, h, t) {
    rect(x, y, w, h, '#f4f6f7'); rect(x, y, w, 3, '#c1304b');
    for (let c = 0; c < 4; c++) for (let r = 0; r < 3; r++) rect(x + 1 + c * 4, y + 4 + r * 3, 3, 2, c === 2 && r === 1 ? (Math.floor(t * 1.5) % 2 ? '#e0453a' : '#f2a23a') : '#c9d2da');
  }
};
// a scene that has him read something has the machine on, whatever the hour
export const muellerScreenOn = () => W.muellerPC || !!SCREENS[SCENE.medium] || !!ACT.shows.screen;
export const screenShows = () => (monitorShows() ?? (SCREENS[SCENE.medium] ? SCENE.medium : inbox.mail ? 'mail' : null));
// the light each of them throws on his face (lightsNow)
export const SCREEN_GLOW = { mail: '205,222,245', tickets: '242,190,120', alert: '255,96,80', calendar: '235,225,225' };

const deskGlow = owner => { if (owner === 'kevin' && !PROGRAMS_LIVE.on) return wichtigNear() ? '120,230,150' : '120,200,140'; const runs = (owner === 'mueller' && screenShows()) || deskProgram(owner), c = SCREEN_GLOW[runs] ?? PROGRAM_GLOW[runs]; return c === undefined ? '120,230,150' : c; };

export function screen(d, t) {
  const x = d.x + 14, y = d.y - 33, w = 18, h = 14;
  const kevin = d.owner === 'kevin';
  const on = kevin ? W.kevinPC : muellerScreenOn();
  if (!on || W.power > 0) { rect(x, y, w, h, '#0c0f14'); return; }
  if (kevin) {
    const k = CH.kevin;
    PROGRAMS[deskShows('kevin') ?? (k.pose === 'sleep' || !k.visible ? 'saver' : deskProgram('kevin'))](x, y, t);
    return;
  }
  const shows = screenShows();
  if (shows) return SCREENS[shows] ? SCREENS[shows](x, y, w, h, t) : PROGRAMS[shows](x, y, t);
  if (W.catKeys) { rect(x, y, w, h, '#0b1410'); for (let r = 0; r < 3; r++) text3(lx, 'SSSS', x + 1, y + 1 + r * 5 - (r === 2 ? 1 : 0), '#5dff8a'); return; }
  PROGRAMS[deskProgram('mueller')](x, y, t);
  if (W.found.intranet) { rect(x + w - 5, y + 1, 4, 3, '#3b82c4'); rect(x + w - 4, y + 2, 2, 1, '#ffffff'); }
}

/** A desk's handset is off its set while somebody at that desk has it at
 *  the ear, and its lamp blinks over a call Müller did not take. */
export const handsetUp = d => chars.some(c => c.visible && !c.inElev && !c.upstairs && onCall(c) && c.x > d.x - 28 && c.x < d.x + 6 && Math.abs(c.y - d.y) < 8);
export const phoneLamp = (d, t) => d.owner === 'mueller' && SCENE.medium === 'missed' && Math.floor(t * 3) % 2 === 0;

/** The ladder against the wall between the noticeboard and the copier, its
 *  head a little further left than its feet. */
function leaningLadder() {
  const { x, y, top } = LEAN, h = y - top;
  for (let r = 0; r < h; r++) {
    const yy = top + r, s = Math.round((h - r) / h * 3);
    rect(x - s, yy, 2, 1, INK); rect(x - s, yy, 1, 1, '#c9a14a'); rect(x + 7 - s, yy, 2, 1, INK); rect(x + 7 - s, yy, 1, 1, '#c9a14a');
    if (r % 5 === 3) rect(x + 1 - s, yy, 6, 1, '#c9a14a');
  }
}
/** The old fan Kevin took apart on Tuesday, whole again on his monitor from
 *  Wednesday (lives/kevin.js fan_whole): it turns, and stands
 *  still while the power is out. */
export const kevinFanUp = () => LIFE.on && (DAY > 2 || (DAY === 2 && LIFE.cues.fanUp != null));
function kevinFan(x, y, t) {
  rect(x + 3, y + 8, 3, 2, INK); rect(x + 1, y + 10, 7, 1, INK);
  rect(x + 1, y, 7, 1, INK); rect(x + 1, y + 8, 7, 1, INK); rect(x, y + 1, 1, 7, INK); rect(x + 8, y + 1, 1, 7, INK); rect(x + 1, y + 1, 7, 7, '#c9cfd6');
  if (W.power <= 0 && Math.floor(t * 9) % 2) { rect(x + 2, y + 2, 2, 2, '#7a8592'); rect(x + 5, y + 5, 2, 2, '#7a8592'); rect(x + 5, y + 2, 2, 2, '#9aa4b0'); rect(x + 2, y + 5, 2, 2, '#9aa4b0'); }
  else { rect(x + 4, y + 1, 1, 7, '#7a8592'); rect(x + 1, y + 4, 7, 1, '#7a8592'); }
  rect(x + 4, y + 4, 1, 1, INK);
}
export function drawDesk(d, t) {
  const x = d.x, y = d.y;
  if (LIVED.on) itemShade({ k: 'desk', x, y });
  rect(x + 5, y - 15, 38, 4, INK); rect(x + 6, y - 14, 36, 2, '#b08a5e'); rect(x + 6, y - 12, 36, 1, '#8a6a46');
  rect(x + 7, y - 11, 3, 11, INK); rect(x + 8, y - 11, 1, 10, '#6b5038'); rect(x + 38, y - 11, 3, 11, INK); rect(x + 39, y - 11, 1, 10, '#6b5038');
  // his monitor may have been taken away for the day (render/marks.js PIECES)
  const noScreen = d.owner === 'mueller' && hooks.gonePieces?.().has('monitor');
  if (!noScreen) { rect(x + 21, y - 19, 4, 4, '#3b4250'); rect(x + 17, y - 16, 12, 1, '#3b4250'); rect(x + 13, y - 34, 20, 16, INK); screen(d, t); }
  // the notes and the pad of the day, in the game (render/desk.js), before
  // whatever stands on the desk
  hooks.deskOwn?.(d);
  rect(x + 8, y - 16, 9, 1, '#d6dadd');
  // Kevin's telephone is under the pizza box for as long as there is one
  if (!(d.owner === 'kevin' && W.pizza)) deskPhone(x, y, handsetUp(d), phoneLamp(d, t));
  if (d.owner === 'kevin') {
    if (kevinFanUp()) kevinFan(x + 18, y - 45, t);
    if (W.pizza) { rect(x + 22, y - 18, 12, 3, INK); rect(x + 23, y - 17, 10, 1, '#c0884a'); }
    for (let i = 0; i < Math.min(W.cans, 9); i++) { const cx = x + 34 + (i % 3) * 3, cy = y - 19 - Math.floor(i / 3) * 4; rect(cx, cy, 3, 4, INK); rect(cx + 1, cy + 1, 1, 2, '#5fd35f'); }
  } else {
    rect(x + 34, y - 22, 8, 7, INK); rect(x + 35, y - 21, 6, 5, '#7a3b2a'); rect(x + 36, y - 20, 2, 2, '#d6dadd');
    // his coffee steams while he sits at it and it is fresh (art/lived.js)
    const at = CH[d.owner];
    if (LIVED.on && at?.visible && at.sit && Math.abs(at.x - x) < 4 && freshCoffee(d.owner)) steamOff(x + 37, y - 22, t);
    if (W.radio > 0) rect(x + 35, y - 22, 6, 1, Math.floor(t * 4) % 2 ? '#ff5a4a' : '#7a3b2a');
    // what he has found and keeps at hand, and the mugs his laziness leaves
    drawTrophies(d, W.items, false);
    for (let i = 0; i < BARS.cups; i++) if (!MUGS[i].yields.some(s => takenAtSeat('muellerSeat', s))) drawMug(x, y, MUGS[i]);
  }
  hooks.traceDesk?.(d, t);
}

/** How far the IT floor's lift stands open: a scene in the cabin opens it,
 *  whatever the lift is doing. For a guest (sim/guests.js) the house's cab
 *  opens it: the simulation's lift, which draws these doors, never carries
 *  him. In the game it does so for the house's own as well: they came out
 *  through the shut doors. */
export const cabinOpen = () => (SCENE.at === 'elevIn' ? 1 : Math.max(W.elev.open, CAB.guest || (LIVED.on && CAB.own) ? cabOpenAt('og2') : 0));

export function elevator(t) {
  const e = W.elev;
  // in the game it tells where the cabin is, as on every other floor; the
  // simulation's own lift, which only ever comes up here, is on its way to 2
  if (SCENE.at === 'elevIn') text3(lx, '2', 331, 54, '#f2a23a'); // stuck
  else if (LIVED.on && !(e.moving > 0) && !(e.open > 0)) liftSign();
  else text3(lx, String(e.moving > 0 && !LIVED.on ? (Math.floor(t * 3) % 4) : 2), 331, 54, '#f2a23a');
  if (e.moving > 0) { rect(336, 55, 3, 1, '#f2a23a'); rect(337, 54, 1, 1, '#f2a23a'); }
  const open = cabinOpen();
  if (open > 0) { rect(318, 64, 30, 48, '#ddd5b9'); rect(318, 64, 30, 3, '#f4efd8'); rect(320, 92, 26, 1, '#9aa3ad'); rect(318, 108, 30, 4, '#8a8f99'); }
  for (const c of chars) if (c.inElev && c.visible) drawChar(c, t);
  const w = Math.round(15 * (1 - open));
  if (w > 0) { rect(318, 64, w, 48, '#b3bcc6'); rect(318 + w - 1, 64, 1, 48, '#8f99a4'); rect(348 - w, 64, w, 48, '#b3bcc6'); rect(348 - w, 64, 1, 48, '#8f99a4'); }
}

/** The toilet's door (art/rooms.js WC): the bolt red while somebody is in
 *  there, the leaf swung in while they go through. */
export function wcDoorNow() {
  const { x } = WC, open = wcDoorOpen();
  if (open > 0) {
    const leaf = Math.round(14 * (1 - open * 0.72));
    rect(x + 2, 68, 14, 44, '#dfe9ee'); rect(x + 2, 68, 14, 3, '#f7fbff'); for (let y = 76; y < 110; y += 6) rect(x + 2, y, 14, 1, '#c3d2da'); rect(x + 2, 108, 14, 4, '#93a4ad');
    rect(x + 2, 68, leaf, 44, '#c9cfd6'); rect(x + 2 + leaf, 68, 1, 44, '#8f99a4');
  } else rect(x + 12, 89, 2, 2, wcBusy() ? '#d94141' : '#3f9a63');
}

/** Who a scene brings up from the house or on from outside (sim/scene.js):
 *  on the IT floor they are drawn with its own people. */
export const itGuests = () => [...housePeople().filter(p => p.extra && p.visible && p.floor === 'og2'), ...walkersOn('og2')];

export function drawLive(t) {
  lx.drawImage(bg, 0, 0);
  hooks.stormSky?.(lx, -X_LEFT, 18 - Y_TOP, WW, ST, 0, 18);
  for (const [i, [x, room]] of IT_LAMPS.entries()) rect(x - 26, 47, 52, 2, lampOn(room) && !hooks.lampSaved?.('og2', i) ? '#fffbe6' : '#7d848f');
  if (env.deco) for (let x = 6, i = 0; x < WW; x += 12, i++) rect(x, 46 + Math.round(Math.sin(x / 9) * 1.2 + 1), 1, 1, ['#ff5a4a', '#f2c230', '#5dff8a', '#5aa9ff'][(i + Math.floor(t * 1.5)) % 4]);
  rect(39, 79, 60, 1, W.lights.kitchen ? '#fff1c2' : '#9aa1a8'); rect(151, 79, 60, 1, W.lights.kitchen ? '#fff1c2' : '#9aa1a8');
  const m = dialTime() % 60, h = (dialTime() / 60) % 12, am = m / 60 * Math.PI * 2 - Math.PI / 2, ah = h / 12 * Math.PI * 2 - Math.PI / 2;
  line(125, 55, Math.round(125 + Math.cos(am) * 4), Math.round(55 + Math.sin(am) * 4), INK);
  line(125, 55, Math.round(125 + Math.cos(ah) * 2.5), Math.round(55 + Math.sin(ah) * 2.5), '#7a3b2a');
  coffeeDisplay(t);
  // the water cooler's bottle gulps now and then (art/lived.js)
  coolerGulp(t);
  // and a pigeon stares in through the window while laziness is high: a
  // little faint behind the glass, the cross bar showing through at its eyes
  if (pigeonStares(vals.l, phase(env.time))) {
    const [shut, tilt] = pigeonLook(t);
    faintly(SILL_PIGEON.glass, () => drawPigeonFront(SILL_PIGEON.x, SILL_PIGEON.y, false, shut, tilt));
  }
  if (W.piOn) rect(146, 102, 1, 1, Math.floor(t * 3) % 2 ? '#ff4d4d' : '#5dff8a');
  rect(33, 83, 1, 1, W.fridgeOff ? '#3a3f46' : (Math.floor(t * 0.7) % 2 ? '#5dff8a' : '#2f9e5b'));
  // (after a strike of lightning it has lost the time and blinks: sim/storm.js)
  if (W.power <= 0 && !(hooks.stormLampsOut?.('og2', 'kitchen') || (hooks.clockLost?.() && t % 1 > 0.6))) text3(lx, hooks.clockLost?.() ? '00:00' : hhmm(dialTime()), 171, 96, '#5dff8a');
  if (W.cables) {
    for (const [col, y0, x1] of [['#d9534f', 91, 139], ['#f2c230', 94, 141], ['#3b82c4', 97, 143]])
      for (let i = 0; i <= 14; i++) { const u = i / 14; rect(Math.round(128 + (x1 - 128) * u), Math.round(y0 + (101 - y0) * u + Math.sin(u * Math.PI) * 2), 1, 1, col); }
    line(148, 104, 193, 104, '#e9ecef'); line(193, 104, 195, 101, '#e9ecef');
  }
  for (let i = 0; i < W.fridgeNotes; i++) { const [nx, ny] = [[20, 82], [27, 84], [22, 88], [18, 110], [28, 113]][i]; rect(nx, ny, 5, 5, INK); rect(nx + 1, ny + 1, 3, 3, i === 0 && W.fridgeOff ? '#ff8a7a' : '#f6e27a'); rect(nx + 1, ny + 2, 3, 1, '#9a8a3a'); }
  for (let i = 0; i < Math.min(W.dishes, 8); i++) { const dx = 47 + (i % 4) * 5, dy = 101 - Math.floor(i / 4) * 4; rect(dx, dy, 5, 4, INK); rect(dx + 1, dy + 1, 3, 2, ['#f1f1ea', '#d9534f', '#4a8fd1', '#f2c230'][i % 4]); }
  if (W.pigeon > 0) { const b = Math.floor(t * 3) % 2; rect(229, 85 - b, 7, 5, INK); rect(230, 86 - b, 5, 3, '#9aa3ad'); rect(234, 84 - b, 3, 3, INK); rect(235, 85 - b, 1, 1, '#c9cfd6'); rect(237, 86 - b, 1, 1, '#f2a23a'); }
  // the rain down the kitchen's window and Müller's, behind the cactus on the sill
  if (env.rain || WEATHER.now === 'rain') for (const q of IT_GLASS) for (let i = 0; i < Math.round(16 * rainHard()); i++) streakOnGlass(q, q.x0 + (i * 37) % 40, Math.floor(73 + ((t * (14 + (i % 5) * 4) + i * 13) % 15)), 2, rect);
  hooks.snowAtIT?.(t, rect);
  // corridor
  if (W.stairs > 0 || GUEST_DOORS.stairs > 0) { rect(461, 67, 24, 45, '#2a3340'); rect(485, 66, 4, 46, '#7f9a8c'); }
  if (hooks.gonePieces?.().has('printer')) { /* the place is empty, or another one stands there */ } else {
  rect(402, 99, 2, 2, W.printer === 'jam' ? (Math.floor(t * 4) % 2 ? '#ff4d4d' : '#5a1a1a') : W.printer === 'printing' ? (Math.floor(t * 6) % 2 ? '#f2c230' : '#7a5a10') : '#5dff8a');
  if (W.printer === 'printing') { const n = Math.floor(t * 4) % 4; rect(416, 101 - n, 10, n + 1, '#f4f4ef'); }
  if (W.printer === 'jam') { rect(415, 95, 9, 6, INK); rect(416, 96, 7, 4, '#f4f4ef'); rect(417, 97, 4, 1, '#8a8f99'); }
  }
  if (W.power <= 0) {
    text3(lx, 'TICKETS', 594, 60, '#7fe3ff');
    if (Math.floor(clock / 3) % 2) text3(lx, knows('alarm') ? '#4711' : '#0815', 594, 66, '#f2a23a'); else text3(lx, 'OPEN ' + (W.hideTickets ? '?' : Math.round(vals.tickets)), 594, 66, !W.hideTickets && Math.round(vals.tickets) > 6 ? '#ff6b5a' : '#7fe3ff');
    for (let y = 77; y < 116; y += 6) { rect(864, y, 1, 1, Math.sin(t * 7 + y) > 0 ? '#5dff8a' : '#1f5a32'); rect(867, y, 1, 1, Math.sin(t * 5 + y * 3) > 0.3 ? '#f2a23a' : '#5a3a10'); }
  }
  if (W.coat) { rect(822, 71, 7, 20, INK); rect(823, 72, 5, 18, '#7a6650'); rect(824, 74, 3, 1, '#5a4a38'); }
  // what he has found and hung up or put on the sill (art/trophies.js)
  drawTrophies(DESKS.find(d => d.owner === 'mueller'), W.items, true);
  if (WC.on) wcDoorNow();
  // what always stands there, as long as nothing takes its place (art/fixtures.js)
  for (const [, draw] of fixtureItems('og2', t)) draw();
  hooks.traceBack?.(t);
  elevator(t);
  // everything that stands on the floor, by depth
  const items = [];
  // a scene whose text has the room empty has it empty (sim/scene.js)
  const shown = p => shownInScene(p, 'og2');
  for (const c of chars) if (c.visible && !c.inElev && !c.upstairs && shown(c) > 0) items.push([depthOf(c) + inFront(c) + (c.under ? -2 : 0), () => faintly(shown(c), () => drawChar(c, t))]);
  const guests = itGuests().filter(p => shown(p) > 0);
  glossFloor('og2', [...chars, ...guests, ...(hooks.actExtras?.('og2') ?? [])].filter(p => onFeet(p) && shown(p) >= 1), t);
  for (const p of guests) items.push([depthOf(p) + inFront(p), () => faintly(shown(p), () => drawChar(p, t))]);
  // the chair turns with whoever sits in it
  // (Müller's may be another one today, drawn as a trace: render/marks.js PIECES)
  const chairGone = hooks.gonePieces?.().has('muellerChair');
  for (const d of DESKS) { if (!(d.owner === 'mueller' && chairGone) && !ACT.things.some(th => th.under === d.owner)) items.push([d.y - 0.5, () => { const dir = chars.find(c => c.visible && c.sit && Math.abs(c.x - d.x) < 4)?.dir ?? 1; if (LIVED.on) itemShade({ k: 'chair', x: d.x, y: d.y, dir }); chair(d.x, d.y, dir); }]); items.push([d.y + 0.5, () => drawDesk(d, t)]); }
  // a trace may draw the table in its own state and take this one out (render/marks.js)
  items.push(Object.assign([KTABLE.y + 0.5, () => drawItem(KTABLE)], { piece: 'ktable' }));
  // Gabi's cake, on whatever table stands there today (render/marks.js)
  if (W.cake) { const top = tableTop(); if (top !== null) items.push([KTABLE.y + 0.6, () => tableCake(KTABLE.x, top)]); }
  // the corner bench under the window, back and arm sorted on their own
  for (const b of KBENCH) items.push([b.y + 0.5, () => drawItem(b)]);
  // Egon's ladder, leant against the wall for tomorrow (lives/egon.js LAMP_WEEK, the game's only)
  if (LIFE.cues.ladderLeans != null && !W.ladder) items.push([LEAN.y - 0.5, leaningLadder]);
  if (W.ladder) items.push([129.5, () => { for (const x of [403, 411]) { rect(x, 100, 2, 30, INK); rect(x, 101, 1, 28, '#c9a14a'); } for (let y = 104; y < 130; y += 5) rect(404, y, 8, 1, '#c9a14a'); }]);
  hooks.traceItems?.(items, t);
  // what an event brings with it for as long as it stands (art/site.js)
  items.push(...(hooks.actItems?.('og2', t) ?? []));
  // and what the player poked while looking around (render/pokes.js)
  items.push(...(hooks.pokeItems?.('og2', t) ?? []));
  // and what flies off an item of the backpack in his hands (render/items.js)
  items.push(...(hooks.itemItems?.('og2', t) ?? []));
  // the boss's chair and Egon's stickers (render/favours.js), in the game alone
  items.push(...(hooks.favourItems?.() ?? []));
  // the last wet soles out of the lift, and a mopped patch (render/tracks.js)
  items.push(...(hooks.trackItems?.('og2') ?? []));
  // the fan of the summer between the two desks (render/season.js)
  items.push(...(hooks.fanItems?.('og2', t) ?? []));
  // the baskets, and what is thrown at the one between the two (render/desk.js)
  items.push(...(hooks.deskItems?.('og2', t) ?? []));
  // the paper plane in the lamp, the rubber duck, water on its way (render/finds.js)
  items.push(...(hooks.findItems?.('og2', t) ?? []));
  // what a theme week leaves standing (render/theme-left.js)
  items.push(...(hooks.themeItems?.('og2', t) ?? []));
  // the secret dog looking out from under Müller's desk (render/animals.js)
  items.push(...dogPeekItems(t));
  items.sort((a, b) => a[0] - b[0]).forEach(i => i[1]());
  lx.save(); lx.beginPath(); lx.rect(0, 0, WW, 18); lx.clip();
  for (const c of chars) if (c.upstairs && c.visible) drawChar(c, t);
  lx.restore();
  if (W.plane) { const p = W.plane; rect(Math.round(p.x), Math.round(p.y), 4, 1, '#f4f4ef'); rect(Math.round(p.x) + 1, Math.round(p.y) - 1, 2, 1, '#d6dadd'); }
  hooks.traceFront?.(t);
  for (const c of [...chars, ...guests]) if (c.visible && c.emote && c.head && shown(c) >= 1) drawEmote(c.head[0], c.head[1], c.emote, c.emoteAge || 0);
  if (W.radio > 0 && Math.floor(t * 2) % 2) drawEmote(728, 98, 'note', 1);
  hooks.topicOver?.('og2');
}

export function drawSoft(v, late) {
  for (const p of parts) {
    if (p.kind === 'spark' || (p.kind === 'puff' || p.kind === 'smell') !== !!late) continue;
    const f = p.age / p.life, [X, Y] = toOut(p.x, p.y, v);
    if (p.kind === 'smell') {
      ox.strokeStyle = `rgba(140,200,90,${0.7 * (1 - f)})`; ox.lineWidth = Math.max(1.5, v.s * 0.7); ox.beginPath();
      for (let i = 0; i <= 8; i++) { const yy = Y - i * v.s * 1.2, xx = X + Math.sin(i * 0.9 + p.age * 4) * v.s * 1.6; i ? ox.lineTo(xx, yy) : ox.moveTo(xx, yy); }
      ox.stroke(); continue;
    }
    const r = (p.kind === 'smoke' ? 3 + f * 9 : 2 + f * 6) * v.s;
    const a = (p.kind === 'smoke' ? 0.32 : p.kind === 'puff' ? 0.5 : 0.2) * (1 - f);
    const col = p.kind === 'smoke' ? '90,96,108' : '245,248,255';
    const g = ox.createRadialGradient(X, Y, 0, X, Y, r);
    g.addColorStop(0, `rgba(${col},${a})`); g.addColorStop(1, `rgba(${col},0)`);
    ox.fillStyle = g; ox.fillRect(X - r, Y - r, 2 * r, 2 * r);
  }
}
export function drawSparks(v) {
  for (const p of parts) {
    if (p.kind !== 'spark') continue;
    const f = p.age / p.life, [X, Y] = toOut(p.x, p.y, v), s = Math.max(2, v.s * 0.9);
    ox.fillStyle = `rgba(255,${Math.round(230 - f * 120)},${Math.round(150 - f * 120)},${1 - f})`;
    ox.fillRect(X - s / 2, Y - s / 2, s, s);
  }
}

export function shafts() {
  const ph = phase(env.time);
  // no sun through the window in the rain, and only a trace of it under cloud
  if (ph === 'night' || env.time < 600 || WEATHER.now === 'rain') return [];
  const sun = WEATHER.now === 'cloudy' || WEATHER.now === 'snow' ? 0.35 : 1;
  const sh = Math.max(0, Math.min(1, (env.time - 600) / 350)) * 40;
  return [0, 544].map(dx => ph === 'day'
    ? { P: [[219 + dx, 88], [259 + dx, 88], [216 - sh + dx, 186], [164 - sh + dx, 186]], floor: [[184 - sh + dx, 150], [224 - sh + dx, 150], [216 - sh + dx, 184], [168 - sh + dx, 184]], col: '255,244,210', a: 0.13 * sun, dx }
    : { P: [[219 + dx, 88], [259 + dx, 88], [150 + dx, 172], [92 + dx, 172]], floor: [[122 + dx, 150], [170 + dx, 150], [150 + dx, 172], [98 + dx, 172]], col: '255,158,92', a: 0.2 * sun, dx });
}
export function quadPt(P, u, w) {
  const top = [P[0][0] + (P[1][0] - P[0][0]) * w, P[0][1] + (P[1][1] - P[0][1]) * w];
  const bot = [P[3][0] + (P[2][0] - P[3][0]) * w, P[3][1] + (P[2][1] - P[3][1]) * w];
  return [top[0] + (bot[0] - top[0]) * u, top[1] + (bot[1] - top[1]) * u];
}
export function poly(P, v) { ox.beginPath(); P.forEach(([x, y], i) => { const [X, Y] = toOut(x, y, v); i ? ox.lineTo(X, Y) : ox.moveTo(X, Y); }); ox.closePath(); }

/** Somebody in front of a thing on the IT floor's wall, who would catch its light. */
const someoneAt = (x, r) => [...chars, ...housePeople().filter(p => p.floor === 'og2'), ...walkersOn('og2'), ...(hooks.actExtras?.('og2') ?? [])].some(c => c.visible && !c.inElev && !c.upstairs && Math.abs(c.x + (c.ax || 0) - x) < r);
export function lightsNow(t) {
  const ph = phase(env.time), L = [];
  // after a strike of lightning nothing in the kitchen has power, and the
  // windows' daylight is render/storm.js's: this wide it lit the floor above
  const out = room => !!hooks.stormLampsOut?.('og2', room);
  for (const [i, [x, room]] of IT_LAMPS.entries()) if (lampOn(room) && !hooks.lampSaved?.('og2', i)) L.push({ x, y: 54, r: 150, cut: 0.9, glow: 0.07, c: '255,244,214' });
  if (W.lights.kitchen && W.power <= 0 && !out('kitchen')) L.push({ x: 70, y: 84, r: 56, cut: 0.72, glow: 0.1, c: '255,232,170' }, { x: 180, y: 84, r: 50, cut: 0.72, glow: 0.1, c: '255,232,170' });
  if (W.power <= 0) {
    for (const d of DESKS) if (phoneLamp(d, t)) L.push({ x: d.x + PHONE_AT[0] + 4, y: d.y + PHONE_AT[1], r: 9, cut: 0.3, glow: 0.55, c: '255,70,60' });
    for (const d of DESKS) if (d.owner === 'kevin' ? W.kevinPC : muellerScreenOn() && !hooks.gonePieces?.().has('monitor')) { const c = deskGlow(d.owner); if (c) L.push({ x: d.x + 23, y: d.y - 26, r: 36, cut: 0.6, glow: 0.18, c }); }
    const state = hooks.coffeeUnplugged?.() ? 'dead' : coffeeShows(), dc = state === 'text' ? coffeeTold().col.match(/\w\w/g).map(h => parseInt(h, 16)).join() : state === 'doom' || state === 'melt' ? '255,92,60' : state === 'btc' ? '247,147,26' : state === 'empty' ? '255,90,80' : state === 'bsod' ? '90,140,255' : '93,255,138';
    if (state === 'melt') L.push({ x: 117, y: 95, r: 70, cut: 0.6, glow: 0.22 + Math.sin(t * 3) * 0.04, c: '255,70,40' });
    if (state !== 'dead' && !out('kitchen')) L.push({ x: 117, y: 91, r: 34, cut: 0.5, glow: 0.18, c: dc });
    // (its lamp lies on the worktop; it painted whoever stood there green and red)
    if (W.piOn && !(LIVED.on && someoneAt(146, 14))) L.push({ x: 146, y: 102, r: 8, cut: 0.4, glow: 0.4, c: Math.floor(t * 3) % 2 ? '255,77,77' : '93,255,138' });
    if (!out('kitchen') && !(LIVED.on && someoneAt(180, 14))) L.push({ x: 180, y: 98, r: 13, cut: 0.4, glow: 0.16, c: '93,255,138' });
    L.push({ x: 610, y: 65, r: 30, cut: 0.5, glow: 0.16, c: '127,227,255' });
    L.push({ x: 860, y: 95, r: 26, cut: 0.45, glow: 0.16, c: '93,255,138' });
    if (!hooks.gonePieces?.().has('printer')) L.push({ x: 402, y: 100, r: 6, cut: 0.25, glow: W.printer === 'jam' ? 0.3 : 0.1, c: W.printer === 'jam' ? '255,77,77' : '93,255,138' });
  }
  if (!W.fridgeOff) L.push({ x: 33, y: 83, r: 6, cut: 0.3, glow: 0.3, c: '93,255,138' });
  L.push({ x: 472, y: 58, r: 30, cut: 0.6, glow: 0.22, c: '80,220,130' });
  if (W.elev.open > 0) L.push({ x: 333, y: 86, r: 46 * W.elev.open, cut: 0.85, glow: 0.12, c: '255,240,200' });
  if (W.stairs > 0) L.push({ x: 473, y: 92, r: 34, cut: 0.5, glow: 0.05, c: '220,230,255' });
  if (W.radio > 0) L.push({ x: 728, y: 110, r: 14, cut: 0.4, glow: 0.25, c: '255,90,74' });
  for (const dx of [0, 544]) {
    if (ph === 'night') L.push({ x: 239 + dx, y: 78, r: 60, cut: 0.4, glow: 0.07, c: '150,170,255' });
    if (out(dx ? 'it' : 'kitchen')) continue;
    if (ph === 'evening') L.push({ x: 239 + dx, y: 76, r: 74, cut: 0.6, glow: 0.12, c: '255,170,110' });
    if (ph === 'day') L.push({ x: 239 + dx, y: 76, r: 110, cut: 0.85, glow: 0.04, c: '255,250,235' });
  }
  hooks.traceLights?.(L, t);
  if (W.flash > 0.02) L.push({ x: W.flashAt[0], y: W.flashAt[1], r: 56, cut: 0.9 * W.flash, glow: 0.55 * W.flash, c: '255,220,150' });
  return L;
}

/** The colour laid over the picture by day and at dusk: warm under a clear
 *  sky, cooler and flatter under cloud and in the rain. */
export const TINT = {
  clear: { day: 'rgba(255,240,220,0.12)', evening: 'rgba(255,150,90,0.32)' },
  cloudy: { day: 'rgba(225,232,240,0.12)', evening: 'rgba(220,150,130,0.22)' },
  rain: { day: 'rgba(190,206,228,0.16)', evening: 'rgba(150,150,180,0.22)' },
  snow: { day: 'rgba(216,228,244,0.14)', evening: 'rgba(178,156,176,0.24)' }
};
/** The dark of the hour, and a grey day's on top of it (sim/weather.js). */
// from this radius on a light is a room's lamp or its window, not something that glows in it
const LAMP_R = 60;
export const darkNow = () => env.dark + (phase(env.time) === 'night' ? 0 : (WEATHER_DIM[WEATHER.now] || 0) + STORM_DIM * STORM.level);

// The IT floor is painted on a canvas of its own before the picture of the
// house takes it over, which in the recorded pages happens every time. In the
// game only for a picture that has the floor in it: the big one, or the
// corner of a telephone call (drawInset), and once for both.
let itOf = 0;
function itFloor(t, v) {
  if (itOf === FRAME.n || (SHEETS.kept && (v.set || !floorsIn(v).includes('og2')))) return;
  itOf = FRAME.n;
  drawLive(t);
}

export function render(t) { return framed(picture, t); }
function picture(t) {
  // the signs on the walls are words, so the language belongs in the key too
  // and the gala, which repaints the ground floor
  const key = phase(env.time) + env.deco + env.month + lang() + (GALA.on ? 'gala' : '') + (snowLevel() || '') + WEATHER.now + seasonKey() + knownKey();
  const sky = key + (hooks.stormKey?.() ?? '');
  if (env.bgKey !== sky) { hooks.stormCut?.(key); drawBackground(env.time); drawHouse(env.time); env.bgKey = sky; }
  const v = view(), b = v.b;
  itFloor(t, v);
  if (v.set) drawSet(v.set, t); else drawWorld(t, v);
  const src = v.set ? so : wo;
  const sx0 = Math.max(b.x0, Math.floor(v.x0)), sy0 = Math.max(b.y0, Math.floor(v.y0));
  const sx1 = Math.min(b.x1, Math.ceil(v.x0 + v.vw) + 1), sy1 = Math.min(b.y1, Math.ceil(v.y0 + v.vh) + 1);
  const iw = sx1 - sx0, ih = sy1 - sy0, Kp = Math.max(1, Math.min(4, Math.ceil(v.s)));
  if (mid.width < iw * Kp || mid.height < ih * Kp) { mid.width = Math.max(mid.width, iw * Kp); mid.height = Math.max(mid.height, ih * Kp); }
  mx.imageSmoothingEnabled = false;
  mx.drawImage(src, sx0 - b.x0, sy0 - b.y0, iw, ih, 0, 0, iw * Kp, ih * Kp);
  bloom(mx, iw * Kp, ih * Kp, src, [sx0 - b.x0, sy0 - b.y0, iw, ih]);
  ox.globalCompositeOperation = 'source-over'; ox.globalAlpha = 1; ox.filter = 'none';
  ox.fillStyle = '#0d1222'; ox.fillRect(0, 0, out.width, out.height);
  ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = 'high';
  ox.drawImage(mid, 0, 0, iw * Kp, ih * Kp, (sx0 - v.x0) * v.s, (sy0 - v.y0) * v.s, iw * v.s, ih * v.s);
  // a card along the foot lifts a scene in the basement: more of the earth
  // under it, the last rows of the house again and again
  const deeper = frame.on && !v.set && v.y0 + v.vh > Y_BOTTOM;
  if (deeper) {
    ox.imageSmoothingEnabled = false;
    for (let y = Y_BOTTOM; y < v.y0 + v.vh; y += EARTH) ox.drawImage(wo, sx0 - b.x0, Y_BOTTOM - EARTH - b.y0, iw, EARTH, (sx0 - v.x0) * v.s, (y - v.y0) * v.s, iw * v.s, EARTH * v.s + 1);
    ox.imageSmoothingEnabled = true;
  }
  drawSoft(v);

  // a scene that has the lamps out (sim/acts.js actDark): they give no light,
  // whatever else glows there does
  const mid2 = v.y0 + v.vh / 2, gloom = hooks.actDark?.(v.set || floorsIn(v).find(f => mid2 >= worldY(f, 18) && mid2 < worldY(f, 190))) ?? 0;
  const all = [...lightsNow(t), ...houseLights(v, t), ...(v.set ? setLights(v.set, t) : [...(hooks.stormGlow?.(floorsIn(v)) ?? []), ...(hooks.eveningGlow?.(floorsIn(v)) ?? [])])], margin = 160;
  const L = gloom ? all.map(l => (l.r >= LAMP_R ? { ...l, cut: l.cut * (1 - gloom), glow: l.glow * (1 - gloom) } : l)) : all;
  lmx.globalCompositeOperation = 'source-over'; lmx.clearRect(0, 0, lm.width, lm.height);
  lmx.fillStyle = `rgba(6,9,24,${1 - (1 - darkNow()) * (1 - gloom)})`;
  const [wx0, wy0] = v.set ? toOut(b.x0, b.y0, v) : toOut(-6, worldY('roof', 112), v), [wx1, wy1] = v.set ? toOut(b.x1, b.y1, v) : toOut(WW + 6, deeper ? v.y0 + v.vh : Y_BOTTOM, v);
  lmx.fillRect(wx0 / 2, wy0 / 2, (wx1 - wx0) / 2, (wy1 - wy0) / 2);
  // the rooms that have no light since the mast was hit (render/storm.js)
  if (!v.set) hooks.stormDark?.(floorsIn(v), (x0, y0, x1, y1, how) => { const [X0, Y0] = toOut(x0, y0, v), [X1, Y1] = toOut(x1, y1, v); lmx.fillStyle = `rgba(6,9,24,${how})`; lmx.fillRect(X0 / 2, Y0 / 2, (X1 - X0) / 2, (Y1 - Y0) / 2); });
  lmx.globalCompositeOperation = 'destination-out';
  const vis = l => l.x + l.r > v.x0 - margin && l.x - l.r < v.x0 + v.vw + margin && l.y + l.r > v.y0 - margin && l.y - l.r < v.y0 + v.vh + margin;
  for (const l of L) {
    if (!vis(l)) continue;
    const [X, Y] = toOut(l.x, l.y, v), Rr = l.r * v.s / 2, x = X / 2, y = Y / 2;
    const g = lmx.createRadialGradient(x, y, 0, x, y, Rr);
    g.addColorStop(0, `rgba(0,0,0,${l.cut})`); g.addColorStop(0.45, `rgba(0,0,0,${l.cut * 0.6})`); g.addColorStop(1, 'rgba(0,0,0,0)');
    const r = lightRect(l, x, y, Rr, v, 0.5);
    if (r) { lmx.fillStyle = g; lmx.fillRect(...r); }
  }
  ox.drawImage(lm, 0, 0, out.width, out.height);
  ox.globalCompositeOperation = 'lighter';
  for (const l of L) {
    if (!vis(l)) continue;
    const [X, Y] = toOut(l.x, l.y, v), Rr = l.r * v.s * 0.6;
    const g = ox.createRadialGradient(X, Y, 0, X, Y, Rr);
    g.addColorStop(0, `rgba(${l.c},${l.glow})`); g.addColorStop(1, `rgba(${l.c},0)`);
    const r = lightRect(l, X, Y, Rr, v);
    if (r) { ox.fillStyle = g; ox.fillRect(...r); }
  }
  // (in the game every window lets its own in, the house's other nine too: render/sun.js)
  if (hooks.sunLight) { if (!v.set) hooks.sunLight(ox, v, toOut, floorsIn(v), env.time, t); } else for (const q of shafts()) {
    const [ax, ay] = toOut(239 + q.dx, 88, v), [bx2, by2] = toOut(190 + q.dx, 186, v);
    const g = ox.createLinearGradient(ax, ay, bx2, by2);
    g.addColorStop(0, `rgba(${q.col},${q.a})`); g.addColorStop(1, `rgba(${q.col},0.02)`);
    ox.fillStyle = g; poly(q.P, v); ox.fill();
    ox.fillStyle = `rgba(${q.col},${q.a * 0.7})`; poly(q.floor, v); ox.fill();
    for (const m of motes) {
      if (m.win !== (q.dx ? 1 : 0)) continue;
      const [wx, wy] = quadPt(q.P, m.u, m.w), [X, Y] = toOut(wx, wy, v);
      const a = 0.35 + 0.35 * Math.sin(t * 1.3 + m.ph), r = Math.max(1.2, v.s * 0.35);
      ox.fillStyle = `rgba(255,248,225,${a * (1 - m.u * 0.6)})`; ox.beginPath(); ox.arc(X, Y, r, 0, Math.PI * 2); ox.fill();
    }
  }
  if (!v.set) hooks.stormLight?.(ox, v, toOut, floorsIn(v));
  drawSparks(v);
  drawSoft(v, true);
  const ph = phase(env.time);
  ox.globalCompositeOperation = ph === 'night' ? 'multiply' : 'soft-light';
  ox.fillStyle = ph === 'night' ? 'rgba(120,138,210,0.45)' : (TINT[WEATHER.now] || TINT.clear)[ph];
  ox.fillRect(0, 0, out.width, out.height);
  ox.globalCompositeOperation = 'source-over';
  const Wd = out.width, Hd = out.height, vg = ox.createRadialGradient(Wd / 2, Hd / 2, Hd * 0.45, Wd / 2, Hd / 2, Wd * 0.62);
  vg.addColorStop(0, 'rgba(4,6,16,0)'); vg.addColorStop(1, 'rgba(4,6,16,0.45)');
  ox.fillStyle = vg; ox.fillRect(0, 0, Wd, Hd);
  // drunk, the picture sways (render/drunk.js); the call's corner holds still
  hooks.drunkPicture?.(ox, out, t);
  // the floors that go dark at the end of the day's film (film.js)
  hooks.filmPicture?.(v);
  drawInset(v, t);
  // a still of the week's film, the corner included
  hooks.filmStill?.(v);
  if (fade.v > 0) { ox.fillStyle = `rgba(0,0,0,${fade.v})`; ox.fillRect(0, 0, Wd, Hd); }
}

// ---------- the other end of the line ----------
// While a scene has somebody on the line who is not in the picture (sim/
// scene.js SCENE.line), the corner shows them: a second, small picture of
// the house, the way a film splits its frame for a telephone call. It comes
// with the cut and goes a moment after the scene.
//   w h    what it shows of the world, in world pixels
//   share  how much of the picture's width it takes
//   rise   how far above the feet it begins; lead: how far ahead of the
//          person its middle lies (they sit with the desk to their right)
// `corner`: which corner of the picture it sits in, t or b and l or r
export const INSET = { w: 84, h: 52, share: 0.25, pad: 0.02, rise: 45, lead: 12, ease: 0.25, corner: 'tr' };
export const pip = { line: null, a: 0, t: 0 };
export function insetView(l) {
  // a line may ask for a wider look (`w`): the picture stays as big, the world in it gets smaller
  const w = l.w ?? INSET.w, k = w / INSET.w;
  const x0 = Math.max(X_LEFT, Math.min(X_RIGHT - w, l.x + (l.people ? INSET.lead : 0) - w / 2));
  return { x0, y0: worldY(l.floor, l.y) - INSET.rise * k, vw: w, vh: INSET.h * k, s: out.width * INSET.share / w, set: null, b: BUILDING };
}
/** Whether the picture holds them already; then the corner stays empty. */
export function inPicture(v, l) {
  const Y = worldY(l.floor, l.y);
  return !v.set && l.x - l.span / 2 > v.x0 + 10 && l.x + l.span / 2 < v.x0 + v.vw - 10 && Y - 30 > v.y0 && Y < v.y0 + v.vh;
}
export const insetLit = l => (l.floor === 'og2' ? lampOn(roomAt('og2', l.x)) : houseLampOn(l.floor, roomAt(l.floor, l.x)));
export function drawInset(v, t) {
  const dt = Math.max(0, Math.min(0.1, t - pip.t)), l = SCENE.line;
  pip.t = t;
  // not before the cut has brought the picture to the scene
  const want = !!l && !isSet(l.floor) && !v.set && fade.dir <= 0 && !inPicture(v, l);
  if (want) pip.line = l;
  // what the dark covers is gone when the picture comes back: over a still,
  // whose clock stands, the corner of the last call never faded (film.js)
  else if (fade.v >= 1) pip.a = 0;
  pip.a = Math.max(0, Math.min(1, pip.a + (want ? dt : -dt) / INSET.ease));
  if (pip.a <= 0 || !pip.line) return;
  const pv = insetView(pip.line), b = pv.b;
  itFloor(t, pv);
  drawWorld(t, pv);
  const K = Math.max(1, Math.min(4, Math.ceil(pv.s)));
  const sx = Math.floor(pv.x0), sy = Math.floor(pv.y0), iw = Math.ceil(pv.vw) + 1, ih = Math.ceil(pv.vh) + 1;
  if (mid.width < iw * K || mid.height < ih * K) { mid.width = Math.max(mid.width, iw * K); mid.height = Math.max(mid.height, ih * K); }
  mx.imageSmoothingEnabled = false;
  mx.drawImage(wo, sx - b.x0, sy - b.y0, iw, ih, 0, 0, iw * K, ih * K);
  const pw = Math.round(pv.vw * pv.s), ph = Math.round(pv.vh * pv.s), pad = Math.round(out.width * INSET.pad);
  const X = INSET.corner[1] === 'l' ? frame.left + pad : out.width - frame.right - pad - pw, Y = INSET.corner[0] === 'b' ? out.height - frame.bottom - pad - ph : frame.top + pad;
  const edge = Math.max(2, Math.round(out.width / 420));
  ox.save();
  ox.globalCompositeOperation = 'source-over'; ox.globalAlpha = pip.a;
  ox.fillStyle = INK; ox.fillRect(X - 2 * edge, Y - 2 * edge, pw + 4 * edge, ph + 4 * edge);
  ox.fillStyle = '#e9e4d6'; ox.fillRect(X - edge, Y - edge, pw + 2 * edge, ph + 2 * edge);
  ox.beginPath(); ox.rect(X, Y, pw, ph); ox.clip();
  ox.imageSmoothingEnabled = true; ox.imageSmoothingQuality = 'high';
  ox.drawImage(mid, 0, 0, iw * K, ih * K, X - (pv.x0 - sx) * pv.s, Y - (pv.y0 - sy) * pv.s, iw * pv.s, ih * pv.s);
  // its own light: the room's lamp, or the dark of the hour
  ox.fillStyle = `rgba(6,9,24,${1 - (1 - darkNow() * (insetLit(pip.line) ? 0.2 : 0.8)) * (1 - (hooks.actDark?.(pip.line.floor) ?? 0))})`; ox.fillRect(X, Y, pw, ph);
  ox.restore();
}

// a cut: the picture dips to black, the callback moves the camera (or the
// scene) unseen. `out` and `in` are its two halves in seconds; a cut that
// passes time (src/embed.js leapStage) is slower than one that changes place.
// A cut that must not be lost (`keep`: the leap, which closes the scene) is
// not overwritten by another asked for while the picture goes dark: a shot
// that ended in that moment took its place, and the scene stood on.
export const CUT = { out: 0.12, in: 0.22 };
export const fade = { v: 0, dir: 0, cb: null, keep: false, ...CUT };
export function cut(f, pace = CUT, keep = false) {
  if (fade.dir > 0 && fade.keep && !keep) return;
  Object.assign(fade, { dir: 1, cb: f, out: pace.out, in: pace.in, keep });
}
