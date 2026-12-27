import { hooks } from '../core/hooks.js';
import { keepFresh, onFresh } from '../core/fresh.js';
import { PLACES, ROOM } from '../sim/places.js';
import { CH, PEOPLE, W, env, wichtigNear } from '../sim/state.js';
import { BOX, TR, age, has, wichtigAway } from './calendar.js';
import { busy, emote, note, routeTo, run } from '../sim/life.js';
import { TRACES, XSCHED } from '../traces/index.js';
import { MARK_LINES } from '../traces/lines/index.js';
import { markOn } from '../traces/marks.js';

export function applyTraces() {
  for (const t of TRACES) t.morning?.();
  hooks.syncHist?.();
}

// ---------- extra appearances; `a` is the age of the flag they need (default: yesterday),
// `unless` says that an answer has put an end to them ----------
export function ageOk(a, spec) {
  if (!a) return false;
  if (spec === undefined) return a === 1;
  if (typeof spec === 'number') return a === spec;
  if (Array.isArray(spec)) return spec.includes(a);
  return a >= parseInt(spec, 10);
}
export function xschedule() {
  for (const x of XSCHED) {
    if (x.done || env.time < x.t) continue;
    if (x.unless?.()) { x.done = true; continue; }
    if (env.time - x.t > 120) { x.done = true; continue; }
    if (!(typeof x.flag === 'function' ? x.flag() : ageOk(age(x.flag), x.a))) continue;
    if (!x.who) { x.done = true; x.ran = env.time; note(x.text, x.x, x.w || 1); continue; }
    if (x.who === 'wichtig' && wichtigAway()) { x.done = true; continue; }
    const c = CH[x.who];
    if (busy(c) || c.inElev || c.atElev) continue;
    if (x.who === 'mueller' && !c.visible) continue;
    x.done = true; x.ran = env.time;
    run(c, x.steps, 'trace');
  }
}
// ---------- kept waiting on the IT floor by a trace line ----------
// A line with `lurks` (src/traces/lines) is for a person of the floor's own
// script (CH), whom a line cannot move the way a guest's `waits` does: at
// their hours in LURK they come up, stand at the line's spot for LURK_MIN
// minutes of the game or until the line ends, and go back down. Gabi beside
// the fridge, Frau Elster at the machine. An hour that has gone by more than
// LURK_LATE minutes is let go, and so is one that comes less than LURK_GAP
// after the line began: she has just been down from the scene.
export const LURK = { gabi: { at: [545, 690, 965], way: 'elev' }, elster: { at: [605, 845], way: 'stairs' } };
export const LURK_MIN = 20, LURK_LATE = 45, LURK_GAP = 30;
// in real seconds: how long a lurk stands while the game's clock does not move
export const LURK_CAP = 240;
export const LURKS = Object.entries(MARK_LINES).filter(([, l]) => l.lurks).map(([flag, l]) => ({ flag, who: l.who, spot: l.lurks }));
// the day's: which hours are had, and when each line was first seen standing
export const LURKED = { done: {}, since: {} };
onFresh(() => { LURKED.done = {}; LURKED.since = {}; });
export function lurkSteps(flag, way, [place, pose, inHand, o = {}]) {
  const p = PLACES[place];
  let till = 0;
  return [[`${way}Out`], ['go', [p.x + (o.dx || 0), p.y + (o.dy || 0)]], ['face', o.dir || 1], ['pose', pose, inHand], ['do', () => { till = env.time + LURK_MIN; }],
    ['until', () => !markOn(flag) || env.time >= till, LURK_CAP], ['pose', 'idle', null], ['go', way], [`${way}In`]];
}
export function lurkSchedule() {
  for (const { flag, who, spot } of LURKS) {
    const hours = LURK[who], on = markOn(flag);
    if (!hours) continue;
    if (on) LURKED.since[flag] ??= env.time;
    for (const t of hours.at) {
      const key = `${flag}:${t}`;
      if (LURKED.done[key] || env.time < t) continue;
      if (env.time - t > LURK_LATE) { LURKED.done[key] = true; continue; }
      if (!on) continue;
      if (t < LURKED.since[flag] + LURK_GAP) { LURKED.done[key] = true; continue; }
      const c = CH[who];
      if (busy(c) || c.inElev || c.atElev) continue;
      LURKED.done[key] = true;
      run(c, lurkSteps(flag, hours.way, spot), 'lurk');
    }
  }
}
/** The minute somebody is next called up by one of the lines above, or by
 *  Chantal for her gossip (sim/life.js summonGabi), none of which stands in
 *  the routine: Gabi vanished from her chair at the reception and stood in the
 *  lift upstairs in the same picture. With it the house sends them up in time
 *  (sim/offstage.js nextCall). The game's alone (hooks.nextSummons). */
export function nextSummons(id) {
  const t = env.time, at = [];
  for (const x of XSCHED) if (x.who === id && !x.done && x.t > t - 20 && !x.unless?.() && !(id === 'wichtig' && wichtigAway()) && (typeof x.flag === 'function' ? x.flag() : ageOk(age(x.flag), x.a))) at.push(x.t);
  for (const { flag, who } of LURKS) if (who === id && LURK[who] && markOn(flag)) for (const h of LURK[who].at) if (h > t - 20 && !LURKED.done[`${flag}:${h}`] && h >= (LURKED.since[flag] ?? t) + LURK_GAP) at.push(h);
  if (id === 'gabi' && !hooks.lifeHolds?.('gabi') && !hooks.keptAt?.('gabi', GOSSIP_AT)) {
    const c = CH.chantal, on = c.act?.label === 'gossip';
    if (on ? CH.gabi.off && !W.gossip : t < GOSSIP_AT) at.push(on ? t : GOSSIP_AT);
  }
  // still to come up, though the minute has struck: any moment now
  return at.length ? Math.max(t + 0.5, Math.min(...at)) : Infinity;
}
/** Chantal's line at the cooler (sim/life.js ROUTINE). */
export const GOSSIP_AT = 830;

// ---------- behaviour over the day ----------
export function traceUpdate(dt) { for (const t of TRACES) t.tick?.(dt); }

// ---------- Bernd ----------
export const PET = { next: 20 };
export function petGo(x, y, pose, then) { const d = CH.dog; d.pose = 'walk'; d.under = false; d.path = routeTo(d, x, y).map(([px, py]) => ({ x: px, y: py })); d.arrive = () => { d.pose = pose; if (then) then(d); }; }
export function petLife(dt) {
  const d = CH.dog;
  if (d.off || !d.visible) return;
  const secret = has('path_dog_secret');
  if (secret && wichtigNear() && !d.hiding) { d.hiding = true; petGo(716, 133, 'sleep', x => { x.under = true; }); if (!TR.seen.hide) { TR.seen.hide = true; note('pet.hides', 716, 2, 'dog'); } return; }
  if (!wichtigNear()) d.hiding = false;
  // what the game's lives ask of him (sim/lives.js petWants; never on the recorded days)
  const want = d.hiding ? null : hooks.petWants?.(d);
  if (want) { if (!d.path.length && (Math.abs(d.x - want[0]) > 1 || d.pose !== want[2])) petGo(...want); return; }
  if (W.smell > 0 && !d.path.length && ROOM(d.x) !== 'kitchen') { petGo(186, 129, 'sit'); if (!TR.seen.fish) { TR.seen.fish = true; note('pet.fish', 186, 2, 'dog'); } return; }
  PET.next -= dt;
  if (PET.next > 0 || d.path.length || d.hiding) return;
  PET.next = 18 + Math.random() * 24;
  const home = secret ? [716, 133] : [412, 134];
  const spots = [home, home, [586, 137], [784, 136], [447, 133], [BOX.x + 30, BOX.y]];
  const k = CH.kevin;
  if (k.visible && k.sit) spots.push([586, 137], [586, 137]);
  const [x, y] = spots[Math.floor(Math.random() * spots.length)];
  const atHome = x === home[0];
  petGo(x, y, atHome ? 'sleep' : 'sit', dd => {
    dd.under = atHome && secret;
    if (!atHome) { const near = PEOPLE.find(p => p.visible && Math.abs(p.x - dd.x) < 26); if (near && Math.random() < 0.6) { emote(near, 'heart', 2); if (Math.random() < 0.3) note('pet.petted', dd.x, 1, 'dog', { name: `name.${near.id}` }); } }
  });
}
keepFresh(PET);
onFresh(() => { for (const x of XSCHED) { delete x.done; delete x.ran; } });
