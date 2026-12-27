import { hooks } from '../core/hooks.js';
import { PLACES, slotOf } from '../sim/places.js';
import { CH, DESKS, env } from '../sim/state.js';
import { phase } from '../sim/world.js';
import { WEATHER } from '../sim/weather.js';
import { GALA } from '../sim/gala.js';
import { GOINGS } from '../sim/goings.js';
import { CAT_AT_DOOR, momentNow } from '../sim/moments.js';
import { LIFE } from '../sim/lives.js';
import { PATIO, lrect, patioPane, patioView } from '../art/furniture.js';
import { LIVED } from '../art/lived.js';
import { INK, lx } from '../art/sprites.js';
import { drawCat, drawCatLow, drawFish, drawPigeon, facingRect, momentHop } from './moments.js';
import { shownThings } from './marks.js';

// The animals of the house as they answer the people in it (stage/EIGENLEBEN.md
// Part D): the boss's koi come to the glass when somebody sits at his desk,
// and the pigeons on the roof's railing fly up when somebody comes out to
// smoke. Only drawn, in the game alone (art/lived.js LIVED), and read off who
// stands where and the clock, never off a die: nothing here moves a person,
// and nothing of it is kept beyond the picture.
//
// Each keeps a little memory of its own between two frames, which is all a
// flight or a drift needs. A floor nobody has looked at for a moment is not
// played catching up: the next look finds the animals where they would be.

/** Seconds of the stage after which a floor counts as not looked at. */
const GAP = 2;

// ---------- the koi come to the glass ----------
// The two painted koi (art/furniture.js aquarium) swim to the near end of the
// tank, noses to the glass, while somebody sits at the boss's desk, and drift
// back when the chair is empty. Not while the tank stands empty
// (path_boss_kois) or one of them is out jumping (sim/moments.js fish).
/** Where each koi is painted and where it waits at the glass, from the tank's
 *  left edge; how fast they go (a share of the way a second); the water. */
export const KOI = { orange: [[12, 91], [31, 89]], white: [[24, 95], [29, 93]], ease: 0.35, water: '#3d6f8f' };
export const koi = { k: 0, seen: null };
/** Whether somebody sits at the boss's desk among `people`. */
export const atBossDesk = people => people.some(p => p.sit && Math.abs(p.x - PLACES.ceoSeat.x) < 6 && Math.abs(p.y - PLACES.ceoSeat.y) < 8);
export const tankEmpty = () => shownThings().some(m => m.thing === 'emptyTank');
hooks.tankEmpty = tankEmpty;
/** What the koi add to the boss's floor (render/house.js), `people` on it. */
export function koiItems(people, t) {
  if (!LIVED.on || GALA.on) return [];
  if (tankEmpty() || momentNow()?.[0].id === 'fish') { Object.assign(koi, { k: 0, seen: t }); return []; }
  const want = atBossDesk(people) ? 1 : 0;
  if (koi.seen === null || t - koi.seen > GAP || t < koi.seen) koi.k = want;
  else koi.k = Math.max(0, Math.min(1, koi.k + (want ? 1 : -1) * (t - koi.seen) * KOI.ease));
  koi.seen = t;
  if (koi.k <= 0) return [];
  return [[0.6, () => drawKoi(PLACES.ceoAquarium.x - 20, koi.k, t)]];
}
/** The white koi with its orange head, `dir` the way it faces. */
export function drawKoiWhite(sx, sy, dir) { lrect(sx, sy, 4, 2, '#f4f4ef'); lrect(dir > 0 ? sx + 4 : sx - 1, sy, 1, 2, '#e0702a'); }
function drawKoi(x0, k, t) {
  const e = k * k * (3 - 2 * k), there = k >= 1;
  // the painted two leave their places
  lrect(x0 + 12, 91, 5, 2, KOI.water); lrect(x0 + 23, 95, 5, 2, KOI.water);
  const at = ([[ax, ay], [bx, by]], j) => [
    x0 + Math.round(ax + (bx - ax) * e) + (there && Math.floor(t * 1.5 + j * 1.7) % 3 === 0 ? 1 : 0),
    Math.round(ay + (by - ay) * e) - (there && Math.sin(t * 1.1 + j * 2) > 0.6 ? 1 : 0)];
  const [ox, oy] = at(KOI.orange, 0); drawFish(ox, oy, 1);
  const [wx, wy] = at(KOI.white, 1); drawKoiWhite(wx, wy, e > 0.3 ? 1 : -1);
}

// ---------- the pigeons on the railing ----------
// Three sit on the railing beside the smokers' place through the day and fly
// up when somebody comes out there - Bernd and Jürgen at their cigarette,
// mid-morning and mid-afternoon (sim/guests.js), or whoever else - and come
// back once the roof has been empty a while. Not in the rain or the dark, and
// not while Egon feeds the flock on the deck (sim/goings.js feed): then they
// are down there with the others.
/** Where they sit (art/floors.js roof: the railing from 500 to 596, its top
 *  at 96), how near somebody comes before they go, how many game minutes of an
 *  empty roof bring them back, and the seconds of a flight. */
export const PERCH = { xs: [514, 531, 556], y: 96, near: 150, back: 12, fly: 1.8 };
export const perch = { st: null, t0: 0, empty: null, seen: null };
const perchMid = () => (PERCH.xs[0] + PERCH.xs.at(-1)) / 2;
/** Whether the pigeons would sit there at all just now. */
export const perchWanted = () => phase(env.time) === 'day' && WEATHER.now !== 'rain' && !GOINGS.feed;
/** What the pigeons add to the roof (render/house.js), `people` on it. */
export function perchItems(people, t) {
  if (!LIVED.on || GALA.on) return [];
  const wanted = perchWanted(), near = people.some(p => Math.abs(p.x - perchMid()) < PERCH.near);
  if (perch.st === null || perch.seen === null || t - perch.seen > GAP || t < perch.seen) Object.assign(perch, { st: wanted && !near ? 'sit' : 'away', empty: null });
  perch.seen = t;
  if (!wanted) { Object.assign(perch, { st: 'away', empty: null }); return []; }
  if (near && (perch.st === 'sit' || perch.st === 'in')) Object.assign(perch, { st: 'off', t0: t });
  else if (perch.st === 'off' && t - perch.t0 > PERCH.fly + 0.6) Object.assign(perch, { st: 'away', empty: null });
  else if (perch.st === 'away') {
    if (near) perch.empty = null; else perch.empty ??= env.time;
    if (perch.empty !== null && env.time - perch.empty >= PERCH.back) Object.assign(perch, { st: 'in', t0: t });
  } else if (perch.st === 'in' && t - perch.t0 > PERCH.fly + 0.6) perch.st = 'sit';
  if (perch.st === 'away') return [];
  return [[0.6, () => drawPerch(t)]];
}
function drawPerch(t) {
  PERCH.xs.forEach((x, i) => {
    const wing = Math.floor(t * 10 + i) % 2 + 1, sky = [x + 150 + i * 30, 8 - i * 6];
    if (perch.st === 'sit') {
      // now and then one turns round, or pecks at the rail
      const look = slotOf(`perch${i}:${Math.floor(t / 2.5 + i * 0.7)}`, 4);
      return drawPigeon(x, PERCH.y, look === 0 ? 1 : -1, 0, look === 3 && t % 2.5 < 0.4);
    }
    const k = (t - perch.t0 - i * 0.2) / PERCH.fly;
    if (perch.st === 'off') {
      if (k < 0) return drawPigeon(x, PERCH.y, -1, 0, false);
      if (k > 1) return;
      const [hx, hy] = momentHop(x, PERCH.y, sky[0], sky[1], 10, k);
      return drawPigeon(Math.round(hx), Math.round(hy), 1, wing, false);
    }
    if (k < 0) return;
    if (k > 1) return drawPigeon(x, PERCH.y, -1, 0, false);
    const [hx, hy] = momentHop(sky[0], sky[1], x, PERCH.y, -10, k);
    drawPigeon(Math.round(hx), Math.round(hy), -1, wing, false);
  });
}

// ---------- the house cat at the patio door ----------
// From ten past two she sits outside the canteen's patio door
// (art/furniture.js PATIO), behind the glass, until Herr Löffel has put the
// saucer out (src/lives/koch.js cat_bowl, by its cues in LIFE.cues); then she
// eats, washes and goes, and the empty saucer stays out. Not in the rain -
// she is under the boss's car then (render/moments.js) - and when nobody has
// come by half past two she gives up. The moment of the car park keeps out
// of these minutes (sim/moments.js CAT_AT_DOOR): there is one cat.
/** Where she sits and the saucer stands, outside on the terrace (its floor
 *  from y 104), and the game minutes she eats, washes and walks off. */
export const CAT_DOOR = { x: 284, bowl: 268, feet: 108, eat: 6, wash: 3, off: 1.5 };
/** What she is doing at minute `m` and whether the saucer is out, by the cues. */
export function catAtDoor(m = env.time, cues = LIFE.cues) {
  if (!LIVED.on || GALA.on || WEATHER.now === 'rain') return { cat: null, bowl: false, open: false };
  const put = cues.catBowl ?? null, open = cues.patioOpen != null && !(cues.patioShut >= cues.patioOpen);
  let cat = null;
  if (put === null) cat = m >= CAT_AT_DOOR.from && m < CAT_AT_DOOR.until ? 'wait' : null;
  else {
    const a = m - put, { eat, wash, off } = CAT_DOOR;
    cat = a < 0 ? 'wait' : a < eat ? 'eat' : a < eat + wash ? 'wash' : a < eat + wash + off ? 'off' : null;
  }
  return { cat, bowl: put !== null, open, put };
}
function catDoorItems(t) {
  const now = catAtDoor();
  if (!now.cat && !now.bowl && !now.open) return [];
  return [[0.6, () => drawCatDoor(now, t)]];
}
function drawCatDoor({ cat, bowl, open, put }, t) {
  const { x, w, top, bottom } = PATIO, { feet } = CAT_DOOR, flick = Math.floor(t * 2) % 3 === 0 ? 1 : 0, step = Math.floor(t * 6) % 2;
  // the left pane slid over the right one while he kneels in the doorway
  if (open) patioView(lrect, phase(env.time), x, x + 15);
  // what is outside is seen through the door alone
  lx.save(); lx.beginPath(); lx.rect(x, top, w, bottom - top); lx.clip();
  if (bowl) {
    const b = CAT_DOOR.bowl, full = env.time - put < CAT_DOOR.eat * 0.7;
    lrect(b, feet - 2, 9, 2, '#f4f4ef'); lrect(b + 1, feet, 7, 1, '#c9cfd6');
    if (full) lrect(b + 2, feet - 3, 5, 1, '#8a5a3a');
  }
  if (cat === 'wait') drawCat(CAT_DOOR.x, feet, -1, 0, true, flick);
  else if (cat === 'eat') drawCatLow(CAT_DOOR.bowl + 11, feet, -1, 0, flick);
  else if (cat === 'wash') drawCat(CAT_DOOR.bowl + 12, feet, Math.floor(t / 1.6) % 2 ? 1 : -1, 0, true, flick);
  else if (cat === 'off') {
    const k = (env.time - put - CAT_DOOR.eat - CAT_DOOR.wash) / CAT_DOOR.off;
    drawCat(Math.round(CAT_DOOR.bowl + 12 + k * (x + 34 - CAT_DOOR.bowl)), feet, 1, step, false, 0);
  }
  lx.restore();
  // and the panes in front of her
  if (open) { patioPane(lrect, x + 13); patioPane(lrect, x + 14); } else { patioPane(lrect, x); patioPane(lrect, x + 14); }
}

// ---------- the dog's head under Müller's desk ----------
// On the secret way (path_dog_secret) the dog sleeps under Müller's desk
// (week/week.js petLife). While Müller sits at it, the head comes up now and
// then and looks out from under the top, and goes down again. The IT floor's
// picture asks for it (render/live.js drawLive).
/** A peek is a window of so many seconds in two, from and to. */
export const PEEK = { every: 16, from: 5, to: 8.2 };
const muellerDesk = () => DESKS.find(q => q.owner === 'mueller');
export function dogPeeks(t) {
  const d = CH.dog, m = CH.mueller, desk = muellerDesk();
  if (!LIVED.on || !d?.visible || d.off || !d.under || d.pose !== 'sleep' || d.path.length) return false;
  if (!m?.visible || !m.sit || Math.abs(m.x - desk.x) > 4) return false;
  const k = Math.floor(t / PEEK.every), a = t - k * PEEK.every;
  return slotOf(`peek${k}`, 2) === 0 && a >= PEEK.from && a < PEEK.to;
}
export function dogPeekItems(t) {
  if (!dogPeeks(t)) return [];
  const d = CH.dog;
  return [[muellerDesk().y + 0.7, () => drawDogHead(Math.round(d.x), Math.round(d.y), d.dir)]];
}
/** The head of the sitting dog (art/figures.js drawDog) raised over the
 *  curled-up one, just under the desk's top. */
function drawDogHead(x, y, dir) {
  const r = facingRect(x, y, dir), B = '#a8743f', b = '#7d5228', Wh = '#efe6d0';
  r(2, -12, 8, 8, INK); r(3, -11, 6, 6, B); r(2, -11, 2, 6, b);
  r(8, -8, 4, 4, INK); r(9, -7, 2, 2, Wh); r(11, -8, 1, 1, INK);
  r(6, -9, 1, 1, INK);
}

/** Everything of this file on floor `f`: `people` are whoever stands on it. */
export function animalItems(f, people, t) {
  if (f === 'og5') return koiItems(people, t);
  if (f === 'roof') return perchItems(people, t);
  if (f === 'eg') return catDoorItems(t);
  return [];
}
