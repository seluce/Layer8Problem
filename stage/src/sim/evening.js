import { hooks } from '../core/hooks.js';
import { onFresh } from '../core/fresh.js';
import { STAIRWELL, roomAt, slotOf } from './places.js';
import { CH, PEOPLE, W, env } from './state.js';
import { phase } from './world.js';
import { DAYTIME, HOME, HOUSE, goOut, homePlace, housePeople, leaving, offTheLift, outOfQueue } from './offstage.js';
import { allGuests, vanish } from './guests.js';
import { run, takenHold } from './life.js';

// The evening of the house (the game's only, src/embed.js gameStage.endDay):
// what goes on behind the time card once Müller has clocked off.
//
// He packs up and goes first. Then one after another leaves, and a moment after
// the last one is out of a room its lamp goes out. Frau Elster looks twice
// whether hers is off. When nearly everybody has gone, Egon climbs through the
// house with his torch, and leaves the light in sales alone like everybody
// else: they all think Markus is still at it.
//
// Nothing here is drawn from a die: how long a room waits is a hash of its
// name, everything else follows from who is where.

/** From this minute on a day that ends has an evening. A day lost at eleven has
 *  none: the house works on behind the card. */
export const EVENING_FROM = 985;
export const EVENING = {
  on: false, t: 0,          // seconds of the stage since it began
  last: new Map(),          // floor:room -> when it was needed last
  hand: new Map(),          // floor:room -> put on or off by somebody at the switch
  dark: null, rush: 1,
  elster: false,            // has been back to look
  egon: null                // null (waits in his workshop), 'round', 'home'
};
/** How long a room's lamp outlasts the last one in it, in seconds, and how
 *  much later it may be by the room: they never go out all at once. */
export const LINGER = { least: 1.6, spread: 7 };
/** When Egon begins his round at the latest: only the boss is still up there. */
export const ROUND_BY = 1060;
/** Where the clock of the evening stops: the guard in the server room is there
 *  by then, and it is dark in June as well. */
export const EVENING_END = 1230;

const key = (f, room) => `${f}:${room}`;
const lingers = k => LINGER.least + slotOf(`evening:${k}`, 8) / 7 * LINGER.spread;

export function resetEvening() { Object.assign(EVENING, { on: false, t: 0, dark: null, rush: 1, elster: false, egon: null }); EVENING.last.clear(); EVENING.hand.clear(); }
onFresh(resetEvening);

/** The day is over. Whether it has an evening (EVENING_FROM). */
export function beginEvening() {
  resetEvening();
  if (env.time < EVENING_FROM) return false;
  EVENING.on = true;
  EVENING.dark = env.dark;
  env.lateUntil = EVENING_END;
  // in winter it is dark in twenty minutes, in June not before half past seven:
  // the clock goes at the pace that brings the night within a minute or so
  let night = env.time; while (night < EVENING_END - 10 && phase(night) !== 'night') night += 5;
  EVENING.rush = Math.max(2, Math.min(2.8, (night - env.time) / 70));
  const m = CH.mueller;
  if (m.visible && !m.off) run(m, [['stand'], ['prop', null], ['do', () => { W.muellerPC = false; }], ['wait', 0.8], ['go', 'elev'], ['elevIn']], 'leave');
  return true;
}

/** When somebody goes, on such an evening (hooks.daytime): Müller and Kevin
 *  straight home and not to the canteen first, Egon when everybody else has. */
export function eveningDaytime(id) {
  if (!EVENING.on) return undefined;
  if (id === 'mueller') return [null, EVENING_FROM];
  if (id === 'kevin') return [null, EVENING_FROM];
  if (id === 'egon') return [DAYTIME.egon[0], EVENING.egon === 'home' ? 0 : Infinity];
  return undefined;
}

/** The IT floor's own last line of the day has Egon put its lights out at a
 *  quarter to six; on such an evening he comes by with the torch instead
 *  (hooks.routineHeld and hooks.noCall). His bins at 16:25 he still does. */
export const eveningHolds = id => EVENING.on && id === 'egon' && env.time > 1000;

const inHouse = p => p.state !== 'gone' && p.state !== 'out';
/** Everybody but Egon is out of the house, the IT floor's own as well. */
export const allGone = () => housePeople().every(p => p.id === 'egon' || !inHouse(p) || (!DAYTIME[p.id]?.[0] && CH[p.id]?.off && p.state === 'og2'))
  && PEOPLE.every(c => c.id === 'egon' || c.off || !c.visible);

/** Whether a room has its light: the hand at the switch says so first, then
 *  whether anybody needs it or has only just left. (Sales burns round the clock
 *  as it is, render/house.js.) */
export function eveningLit(f, room) {
  const k = key(f, room), hand = EVENING.hand.get(k);
  return hand ?? EVENING.t - (EVENING.last.get(k) ?? 0) < lingers(k);
}
/** For the lamps (hooks.eveningLamp, render/house.js and render/live.js):
 *  undefined as long as there is no evening, and the hours of the day decide. */
export const eveningLamp = (f, room) => (EVENING.on ? eveningLit(f, room) : undefined);

const need = (f, room) => EVENING.last.set(key(f, room), EVENING.t);
function whoNeedsLight() {
  const torch = p => p.id === 'egon' && EVENING.egon;
  for (const p of housePeople()) {
    if (torch(p) || !inHouse(p)) continue;
    // their own room waits for them as long as they have not gone for the day
    if (HOME[p.id] && !leaving(p)) { const h = homePlace(p); need(h.floor, roomAt(h.floor, h.x)); }
    if (p.visible && p.floor && p.floor !== 'roof') need(p.floor, roomAt(p.floor, p.x));
  }
  for (const c of PEOPLE) if (c.visible && !c.off) need('og2', roomAt('og2', c.x));
  for (const g of allGuests()) if (g.round && g.visible) need(g.floor, roomAt(g.floor, g.x));
  // the way to the lift stays lit while a room on that floor is, and the
  // hall downstairs until the last one has gone through it
  for (const f of ['og5', 'og4', 'og3', 'og2', 'og1', 'ug']) if (WAYS_OF[f].some(r => EVENING.t - (EVENING.last.get(key(f, r)) ?? 0) < lingers(key(f, r)))) need(f, 'corridor');
  if (!allGone()) need('eg', 'reception');
}
const WAYS_OF = { og5: ['anteroom', 'ceo'], og4: ['hr', 'works_council', 'training', 'torben'], og3: ['open_plan', 'open_plan_east'], og2: ['kitchen', 'it'], og1: ['marketing', 'meeting', 'accounts'], ug: ['server'] };

// ---------- Frau Elster looks twice ----------
/** From her desk to the door, the light off, a few steps, and was it off? */
export const DOOR = { x: 634, y: 124, room: 'accounts' };
function elsterLooks(p) {
  const k = key('og1', DOOR.room), light = on => ['do', () => { EVENING.hand.set(k, on); }];
  EVENING.elster = true;
  p.path = []; Object.assign(p, { sit: false, pose: 'idle' });
  const at = [['walk', DOOR.x + 14, DOOR.y], ['face', 1], ['hands', 'reach'], ['wait', 0.5], ['hands', 'idle']];
  p.plan = [...at, light(false), ['walk', DOOR.x - 46, DOOR.y], ['face', 1], ['emote', '?'], ['wait', 1.4],
    ...at, light(true), ['hands', 'look'], ['wait', 1.6], ['hands', 'reach'], ['wait', 0.4], ['hands', 'idle'], light(false), ['wait', 0.9],
    ...goOut({ ...p, x: DOOR.x + 14, y: DOOR.y })];
}

// ---------- Egon's round ----------
/** How far he goes on each floor, from the stairwell and back to it: a look
 *  down the corridor, and on the first floor on into the accounts, from where
 *  the light in sales is seen. */
export const TORCH_ROUND = { og1: 700, og2: 536, og3: 404, og4: 540, og5: 396 };
export function roundOf(p) {
  const plan = [['hands', 'idle', 'torch'], ['walk', STAIRWELL, 114]];
  for (const [f, x] of Object.entries(TORCH_ROUND)) {
    plan.push(...(p.floor === f ? [] : [['ride', f]]), ['walk', x, 125], ['wait', 1.1]);
    if (f === 'og1') plan.push(['face', 1], ['emote', '...'], ['wait', 2]);
    if (f !== 'og5') plan.push(['walk', STAIRWELL, 114]);
  }
  return [...plan, ...goOut({ id: p.id, floor: 'og5' })];
}

/** With every step of the house (hooks.everyday). */
export function stepEvening(dt) {
  if (!EVENING.on) return;
  const E = EVENING;
  E.t += dt;
  // the clock ahead of the seconds, and no lamp of the sky's switched off with it
  env.time = Math.min(env.lateUntil || EVENING_END, env.time + dt * (E.rush - 1));
  const sky = phase(env.time), to = sky === 'day' ? 0.1 : sky === 'evening' ? 0.42 : 0.8;
  E.dark += Math.sign(to - E.dark) * Math.min(Math.abs(to - E.dark), dt * 0.035);
  env.dark = E.dark;
  const elster = HOUSE.elster, egon = HOUSE.egon;
  if (!E.elster && elster.state === 'free' && leaving(elster) && elster.floor === 'og1' && roomAt('og1', elster.x) === DOOR.room) elsterLooks(elster);
  if (!E.egon && egon.state === 'free' && !hooks.sceneHides?.('egon') && CH.egon.off && (allGone() || env.time >= ROUND_BY)) {
    E.egon = 'round';
    outOfQueue(egon); egon.path = []; egon.wait = 0; Object.assign(egon, { sit: false, pose: 'idle' });
    egon.plan = roundOf(egon);
  }
  if (E.egon === 'round' && egon.state === 'gone') E.egon = 'home';
  whoNeedsLight();
  for (const r of ['kitchen', 'corridor', 'it']) W.lights[r] = eveningLit('og2', r);
}

/** What the torch lights, for render/evening.js: where Egon stands and which
 *  way he looks, or null. */
export function torchOf() {
  const p = HOUSE.egon;
  return EVENING.on && EVENING.egon === 'round' && p.visible && p.state !== 'gone' ? p : null;
}

// ---------- the start screen, by the hour of whoever sits before it ----------
/** Who has gone by this minute is gone, and nobody was seen going: the evening
 *  or the night as it stands. The clock keeps the pace it is given. */
export function eveningLater() {
  resetEvening();
  const night = env.time < DAYTIME.egon[0] || env.time >= ROUND_BY + 70;
  // (long enough that no room still has its light from before)
  Object.assign(EVENING, { on: true, t: 1000, dark: env.dark, elster: true, egon: night ? 'home' : null });
  for (const c of PEOPLE) {
    const p = HOUSE[c.id];
    if (!night && p && !leaving(p)) continue;
    takenHold(c);                    // (what the timers of a ride would still have them do)
    Object.assign(c, { visible: false, off: true, path: [], act: null, actCont: null, actWait: 0, untilF: null, arrive: null, inElev: false, atElev: false });
  }
  for (const p of housePeople()) if (night || leaving(p)) { offTheLift(p); Object.assign(p, { state: 'gone', visible: false, plan: [], path: [], wait: 0, sit: false }); }
  // (whoever of the guests is due comes in again by the door)
  for (const g of allGuests()) if (g.round) vanish(g);
  W.muellerPC = W.kevinPC = false;
  stepEvening(0);
}
