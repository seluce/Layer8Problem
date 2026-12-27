import { keepFresh, onFresh } from '../core/fresh.js';
import { CH, env } from './state.js';
import { WAYS } from './ways.js';
import { applyPhase } from './loop.js';
import { setSun } from './world.js';
import { AWAY, CAB, HOUSE } from './offstage.js';

// The Synergy Gala (the game's party pool): from 17:00 to 23:00 the ground
// floor is the party and the whole house is at it. The canteen is the hall
// (the bar at the counter, the DJ under the screen, the buffet by the right
// wall, the dance floor in front), the foyer is the hub with the lounge by
// the stairwell, outside is the canopy at the entrance. At 23:00 every one
// of the five finales opens with the power going (`dark`).
//
// Like a scene, the gala takes the people out of both routines: the IT
// floor's figures are hidden and held, the house's people stand at their
// spot with the state 'gala', which the house looks away from. A scene
// during the gala gives them back to their spot instead of to their day.

// What an evening's scene leaves behind for the rest of it, as its opening
// text tells it (a staging line's `marks`, first value the evening's start):
// outside_3 lets the back door fall shut that the smokers had propped open
// with a paper cup, outside_6 sees a car back into the CFO's SUV.
export const GALA_MARKS = { door: ['propped', 'shut'], suv: ['whole', 'dented'] };
export const freshMarks = () => Object.fromEntries(Object.entries(GALA_MARKS).map(([k, v]) => [k, v[0]]));
export const GALA = { on: false, dark: false, dim: false, beat: 0, marks: freshMarks() };
export const GALA_START = 1020, GALA_END = 1380;

// where everybody spends the evening, from the events that name them:
// Kevin and Markus at the bar, Egon and Frau Elster at the buffet, the
// boss by the bowl that is only for management, Chantal on the dance
// floor, Gabi on the lounge sofa; the others where a party puts them.
// [x, y, facing] on the ground floor.
export const GALA_SPOTS = {
  mueller: [318, 146, -1],
  kevin: [98, 142, 1], markus: [118, 143, -1],
  egon: [229, 137, 1], elster: [274, 151, -1], wichtig: [296, 139, -1],
  chantal: [204, 156, 1], lena: [226, 160, -1], tobias: [186, 152, 1],
  torben: [140, 152, 1], hrclerk: [158, 153, -1],
  gabi: [500, 132, -1],
  clerk1: [548, 134, 1], clerk2: [564, 135, -1]
};
export const GALA_SEATED = new Set(['gabi']);
export const GALA_DANCERS = new Set(['chantal', 'lena', 'tobias']);
// the two the texts bring from outside: the barkeeper behind the counter,
// the DJ with his sunglasses behind his desk. Not people of the house:
// they belong to the evening and are drawn with it.
export const GALA_STAFF = [
  { id: 'barkeeper', x: 74, y: 118, dir: 1 },
  { id: 'dj', x: 213, y: 114, dir: 1, shades: true }
];

/** A scene's marks go on the evening (the staging test refuses one that is
 *  not in GALA_MARKS, so none arrives here). */
export function markGala(marks) { Object.assign(GALA.marks, marks); }

export const galaAct = () => ({ steps: [], label: 'gala', i: 0, hold: true });

export function galaSpot(id) { return GALA.on ? GALA_SPOTS[id] || null : null; }

export function standAtGala(id) {
  const p = HOUSE[id], c = CH[id], [x, y, dir] = GALA_SPOTS[id];
  if (!p || AWAY.has(id)) return;
  for (const list of [CAB.queue, CAB.riders]) for (let i = list.length - 1; i >= 0; i--) if (list[i].p === p) list.splice(i, 1);
  Object.assign(p, { floor: 'eg', x, y, dir, sit: GALA_SEATED.has(id), pose: 'idle', visible: true, state: 'gala', plan: [], path: [], wait: 0, inCab: false, bob: 0, faceTo: null });
  if (c) Object.assign(c, { visible: false, off: true, path: [], arrive: null, untilF: null, actWait: 0, actCont: null, act: galaAct() });
}

/** The evening begins: everybody down to the party. */
export function startGala() {
  if (GALA.on) return false;
  Object.assign(GALA, { on: true, dark: false, dim: false, beat: 0, marks: freshMarks() }); WAYS.gala = true;
  env.lateUntil = GALA_END;
  for (const id of Object.keys(GALA_SPOTS)) standAtGala(id);
  // party_start: Chantal sticks a 'Hello my name is' on Müller's forehead on
  // his way out, and it stays there all evening (the morning's resetHouse()
  // builds him anew without it)
  HOUSE.mueller.sticker = true;
  return true;
}

/** The party's first event: the house goes down to it, and the clock to
 *  17:00 if it is not there yet (the game sets it there for the party). */
export function enterGala() {
  const fresh = startGala();
  // dark in every month: the town's lights are half the evening's picture
  setSun();
  if (fresh && env.time < GALA_START) { env.time = env.target = GALA_START; applyPhase(); }
  return fresh;
}

/** The evening is over: everybody goes home. */
export function endGala() {
  if (!GALA.on) return;
  Object.assign(GALA, { on: false, dark: false, dim: false }); WAYS.gala = false;
  env.lateUntil = 0;
  HOUSE.mueller.sticker = false;
  for (const id of Object.keys(GALA_SPOTS)) {
    const p = HOUSE[id], c = CH[id];
    if (p && (p.state === 'gala' || p.state === 'galaBack')) Object.assign(p, { state: 'out', visible: false, sit: false, bob: 0, faceTo: null, path: [], plan: [] });
    if (c?.act?.label === 'gala') c.act = null;
  }
}

/** Each step: whoever walked back from a scene takes their spot again, and
 *  the dancers dance (in the dark too). The evening's end needs no step:
 *  env is fresh each day, so `lateUntil` goes with the rest of it. */
export function stepGala(dt) {
  if (!GALA.on) return;
  GALA.beat += dt;
  for (const [id, [, , dir]] of Object.entries(GALA_SPOTS)) {
    const p = HOUSE[id];
    if (!p || (p.state !== 'gala' && p.state !== 'galaBack')) continue;
    if (p.path.length) continue;
    if (p.state === 'galaBack') Object.assign(p, { state: 'gala', dir, sit: GALA_SEATED.has(id), pose: 'idle', faceTo: null });
    // stepped aside for a scene: watching it
    if (p.faceTo != null) { p.dir = p.faceTo >= p.x ? 1 : -1; continue; }
    if (GALA_DANCERS.has(id)) {
      // two steps to the beat, a turn every four bars
      const b = GALA.beat * 2.1 + id.length;
      p.bob = Math.sin(b * Math.PI) > 0.2 ? -1 : 0;
      p.dir = Math.floor(b / 8) % 2 ? -dir : dir;
    }
  }
}
keepFresh(GALA);
// the hall's furniture goes with it: the week's film begins new days after a gala
onFresh(() => { WAYS.gala = false; });
