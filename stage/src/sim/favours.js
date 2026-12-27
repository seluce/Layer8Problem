import { rng } from '../core/util.js';
import { CH, env } from './state.js';
import { HOUSE, goHome, leaving, outOfQueue } from './offstage.js';
import { OUTSIDE } from './places.js';
import { emote, run, takenHold } from './life.js';
import { SCENE } from './scene.js';
import { GALA } from './gala.js';
import { GOLF_CAR, sentOff } from './golfclub.js';

// What a favour or an open account leaves standing in the house for longer
// than its scene (the game's engine_favours.js, 8.1). The game says until
// which minute, src/stage.js values() hands it on:
//   golf   the boss is on the golf course: he and his red car are gone, he
//          looks in nowhere, and then he comes in at the door again
//   chair  his leather chair stands beside Müller's desk and he sits in it,
//          until he has seen enough; then he rolls it out before him
//   dots   Egon is taking stock: his red stickers are on Müller's things
// Looked at against the stage's own clock, and never while the scene that
// began it is still open: until that is over it is the scene's to show.
// The game's alone (hooks set in src/embed.js), so the recorded days never
// see any of it, and the dice are its own.

export const LASTING = { golf: 0, chair: 0, dots: 0, along: null, gone: null, away: false, sat: false, rolls: false };
/** Where the chair stands, left of Müller's own. */
export const HIS_CHAIR = { x: 658, y: 131 };
let dice = rng(0xfa40);
const between = (a, b) => a + dice() * (b - a);

export function lasting({ golf = 0, chair = 0, dots = 0, along = null } = {}) { Object.assign(LASTING, { golf, chair, dots, along }); }
export function resetLasting() { Object.assign(LASTING, { golf: 0, chair: 0, dots: 0, along: null, gone: null, away: false, sat: false, rolls: false }); dice = rng(0xfa40); }
const stands = (what, scene) => LASTING[what] > env.time && SCENE.id !== scene && SCENE.id !== `${scene}_2`;
/** The boss is out: he looks in nowhere (hooks.bossOut). */
export const bossOut = () => LASTING.golf > env.time;
/** Whoever went along to the golf course ('eine Stunde lang siehst du keinen
 *  von beiden'): the routine's lines wait for them (hooks.routineHeld). */
export const golfsAlong = c => bossOut() && LASTING.along === c.id;
export const stickersOn = () => stands('dots', 'bill_egon');
/** Where his chair is now, or null: beside Müller's, or rolling out. */
export function hisChair() {
  if (stands('chair', 'bill_wichtig')) return HIS_CHAIR;
  const c = CH.wichtig;
  return LASTING.rolls && c.visible && !c.off && !c.inElev ? { x: Math.round(c.x + c.dir * 17), y: c.y } : null;
}
/** Nobody comes to stand in his chair (sim/acts.js comeSpot). */
export const chairTaken = (floor, x) => floor === 'og2' && stands('chair', 'bill_wichtig') && Math.abs(x - HIS_CHAIR.x) < 18;

/** A while of watching somebody work, over and over. */
function watches() {
  const looks = [['pose', 'look', null], ['wait', between(6, 14)]], k = dice();
  if (k < 0.35) return [...looks, ['pose', 'idle', 'mug'], ['wait', 1.2], ['pose', 'drink', 'mug'], ['wait', 1.2], ['pose', 'idle', 'mug'], ['wait', between(3, 6)]];
  if (k < 0.6) return [...looks, ['pose', 'write', 'clipboard'], ['wait', between(3, 5)]];
  return [...looks, ['say', 1.8], ['do', () => { const m = CH.mueller; if (m.visible && !m.off && m.sit) emote(m, dice() < 0.5 ? 'sweat' : '...', 2.2); }], ['wait', 2]];
}
const goesOn = c => { if (LASTING.chair > env.time) c.act.steps.unshift(...watches(), ['do', goesOn]); };

/** Out of the house, from wherever they are; false while a lift or a stair
 *  has them, or they are gone already. */
function outOfHouse(id) {
  const w = HOUSE[id], c = CH[id];
  if (w.state === 'gone' || w.state === 'lift' || w.state === 'stairs' || c.inElev || c.act?.hold) return false;
  takenHold(c);
  Object.assign(c, { visible: false, off: true, atElev: false, act: null, path: [], arrive: null, sit: false });
  outOfQueue(w);
  Object.assign(w, { visible: false, state: 'gone', plan: [], path: [], wait: 0, sit: false });
  return true;
}
/** And in at the door again, unless their day is over by then. */
function backAtTheDoor(id, behind = 0) {
  const w = HOUSE[id];
  if (w.state === 'gone' && !leaving(w)) { Object.assign(w, { floor: 'eg', x: OUTSIDE.from + behind, y: 132, visible: true, state: 'free', dir: -1, pose: 'idle', prop: null }); w.plan = goHome(w); }
}

/** Every step, the leaps in the dark included. */
export function stepFavours() {
  const w = HOUSE.wichtig, c = CH.wichtig;
  if (GALA.on || SCENE.id || c.act?.hold) return;
  if (bossOut()) {
    if (HOUSE[LASTING.along] && outOfHouse(LASTING.along)) LASTING.gone = LASTING.along;
    if (!outOfHouse('wichtig')) return;
    if (GOLF_CAR.since === null) sentOff();
    LASTING.away = true;
  } else {
    if (LASTING.away) { LASTING.away = false; backAtTheDoor('wichtig'); }
    if (LASTING.gone) { const id = LASTING.gone; LASTING.gone = null; backAtTheDoor(id, 14); }
  }
  if (LASTING.chair > env.time) {
    if (c.act?.label === 'favour' && !c.off || w.state === 'lift' || w.state === 'stairs' || c.inElev) return;
    takenHold(c);
    outOfQueue(w);
    Object.assign(w, { visible: false, state: 'og2', plan: [], path: [], wait: 0, sit: false });
    Object.assign(c, { ...HIS_CHAIR, visible: true, off: false, atElev: false, dir: 1, act: null, path: [], arrive: null, sit: true, pose: 'look', prop: null });
    run(c, [['do', goesOn]], 'favour');
    LASTING.sat = true;
  } else if (LASTING.sat) {
    LASTING.sat = false;
    LASTING.rolls = c.visible && !c.off;
    if (LASTING.rolls) { c.act = null; run(c, [['stand'], ['prop', null], ['say', 1.4], ['wait', 1], ['go', 'elev'], ['elevIn']], 'favour'); }
  } else if (LASTING.rolls && c.off) LASTING.rolls = false;
}
