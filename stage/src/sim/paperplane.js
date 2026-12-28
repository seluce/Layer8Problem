import { onFresh } from '../core/fresh.js';
import { hooks } from '../core/hooks.js';
import { DAY } from '../week/calendar.js';
import { CH, env } from './state.js';
import { HOUSE } from './offstage.js';
import { PLACES } from './places.js';
import { emote } from './life.js';
import { GALA } from './gala.js';

// The sheet from the data protection training, folded: on Monday Kevin throws
// it from his desk and it stays in the lamp over the IT office (lives/kevin.js
// paper_plane). On Wednesday Egon, who is up here with his ladder anyway, does
// not reach it (lives/egon.js LAMP_WEEK). On Friday Kevin gets it out, and it
// sails through the window and comes down on the boss's car.
//
// In the game only (src/embed.js), read off the weekday and the minute: what
// nobody saw has happened once it is due. The one that starts now and then
// from Kevin's desk and flies off (sim/life.js GAGS) is another sheet.

/** Until when Kevin has thrown it on Monday, and got it out on Friday. */
export const PLANE_DUE = { up: 758, down: 752 };
/** Its ways through the air: points by equal shares of `secs`, on a floor. */
export const FLIGHTS = {
  up: { floor: 'og2', secs: 3, points: [[610, 92], [638, 86], [668, 74], [680, 58], [660, 50], [640, 58], [612, 48]], then: 'lamp' },
  out: { floor: 'og2', secs: 2.8, points: [[612, 48], [634, 62], [664, 78], [700, 72], [744, 66], [789, 78]], then: 'gap' },
  // behind the wall, past the first floor's window
  gap: { floor: null, secs: 0.9, points: [], then: 'down' },
  down: { floor: 'eg', secs: 2.8, points: [[792, 46], [768, 70], [728, 78], [690, 92], [668, 108], [683, 119]], then: 'car' }
};
/** Where it lies: in the lamp, on the roof of the boss's car (off the car's
 *  own left and foot), or on the asphalt when that was out. */
export const PLANE_LIES = { lamp: { floor: 'og2', x: 612, y: 48 }, car: { dx: 28, dy: -31 }, ground: { floor: 'eg', x: 684, y: 146 } };
/** Egon's ladder under the lamp, behind Kevin's desk, and how high he goes. */
export const LADDER_IT = { x: 640, y: 118, top: 74, up: 22 };

/** `at` where it lies, null before Monday's throw; `fly` { way, t } while it is
 *  in the air; `ladder` while Egon's stands there; `noticed` by the boss. */
export const PLANE = {};
export function resetPlane() { Object.assign(PLANE, { at: null, fly: null, ladder: false, noticed: false }); }
resetPlane(); onFresh(resetPlane);
export function beginPlane() { resetPlane(); if (DAY > 0) PLANE.at = 'lamp'; }

/** On his roof, or on the ground if there is no car to land on. */
const lands = () => (hooks.gonePieces?.().has('bossCar') || GALA.on ? 'ground' : 'car');
export const throwPlane = () => { if (!PLANE.at) PLANE.fly = { way: 'up', t: 0 }; };
export const freePlane = () => { if (PLANE.at === 'lamp') Object.assign(PLANE, { at: null, fly: { way: 'out', t: 0 } }); };
export const planeUp = () => PLANE.at === 'lamp';
export const planeDown = () => PLANE.at === 'car' || PLANE.at === 'ground';
export function ladderInIT(on) { PLANE.ladder = on; }
/** Only while he is there: whatever takes him away, he has it with him. */
export const ladderStands = () => PLANE.ladder && CH.egon.visible && !CH.egon.off && Math.abs(CH.egon.x - LADDER_IT.x) < 9;

/** Every step of the day, in a leap as well. */
export function stepPlane() {
  const P = PLANE;
  if (P.fly) return;
  if (DAY === 0 && !P.at && env.time >= PLANE_DUE.up) P.at = 'lamp';
  if (DAY === 4 && P.at === 'lamp' && env.time >= PLANE_DUE.down) P.at = lands();
}
/** The frame the player sees; `scene` while one is open: then it is where it goes. */
export function tickPlane(dt, scene) {
  const P = PLANE;
  if (P.fly) {
    P.fly.t += dt;
    if (scene) P.fly.t = Infinity;
    while (P.fly && P.fly.t >= FLIGHTS[P.fly.way].secs) {
      const { then } = FLIGHTS[P.fly.way], over = P.fly.t - FLIGHTS[P.fly.way].secs;
      if (FLIGHTS[then]) P.fly = { way: then, t: over }; else Object.assign(P, { fly: null, at: then === 'car' ? lands() : then });
    }
    return;
  }
  // he comes past his car, and there is a data protection training on it
  const boss = HOUSE.wichtig;
  if (!P.noticed && !scene && planeDown() && boss?.visible && boss.floor === 'eg' && Math.abs(boss.x - PLACES.parkingCeo.x) < 48) { P.noticed = true; emote(boss, '?', 2.4); }
}
/** The film shows the day as it was: nothing in the air. */
export function planeStill() { if (PLANE.fly) tickPlane(0, true); }
/** Where it is on its way, `flip` when it goes to the left, `far` when it is
 *  about to be gone; null while nobody can see it. */
export function planeInAir() {
  if (!PLANE.fly) return null;
  const { way, t } = PLANE.fly, { floor, secs, points: q } = FLIGHTS[way];
  if (!floor) return null;
  const at = k => {
    const n = q.length - 1, i = Math.min(n - 1, Math.floor(k * n)), u = k * n - i, [a, b, c, d] = [q[Math.max(0, i - 1)], q[i], q[i + 1], q[Math.min(n, i + 2)]];
    return [0, 1].map(j => 0.5 * (2 * b[j] + (c[j] - a[j]) * u + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * u * u + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * u * u * u));
  };
  const k = Math.max(0, Math.min(1, t / secs)), [x, y] = at(k), [nx] = at(Math.min(1, k + 0.02)), [px] = at(Math.max(0, k - 0.02));
  return { floor, x: Math.round(x), y: Math.round(y), flip: nx < px, far: (way === 'out' && k > 0.88) || (way === 'down' && k < 0.12) };
}
