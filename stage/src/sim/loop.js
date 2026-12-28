import { hooks } from '../core/hooks.js';
import { freshState, onFresh } from '../core/fresh.js';
import { framed } from '../core/frame.js';
import { fx } from '../core/util.js';
import { countStride, endStride } from '../core/stride.js';
import { WW, phase } from './world.js';
import { ROOM } from './places.js';
import { CH, HELD, PEOPLE, S, W, chars, clock, env, keepTimers, tickClock, timers, upW, vals, wichtigNear } from './state.js';
import { onWay } from './ways.js';
import { DAY, DAY_IDS, wichtigAway } from '../week/calendar.js';
import { puff, sparks, spawn, stepParts } from './particles.js';
import { ROUTINE, busy, emote, endGossip, fixPrinter, gagTick, later, note } from './life.js';
import { lurkSchedule, petLife, traceUpdate, xschedule } from '../week/week.js';

export const SCHED = Object.entries(ROUTINE).map(([id, list]) => ({ c: CH[id], list: list.slice().sort((a, b) => a[0] - b[0]), i: 0 }));
export function schedule() {
  for (const s of SCHED) {
    while (s.i < s.list.length && s.list[s.i][0] <= env.time) {
      const c = s.c, [t, f] = s.list[s.i], lastOne = s.i === s.list.length - 1;
      if (env.time - t > 90 && !lastOne) { s.i++; continue; }
      // and waits while a life has taken them off the floor (sim/lives.js routineHeld, the game's only)
      if (busy(c) || c.inElev || c.atElev || hooks.routineHeld?.(c)) break;
      // a life may play a line of its own in its place (sim/lives.js lifeRoutine, the game's only)
      s.i++; (hooks.routineFor?.(c, t) ?? f)(c);
      break;
    }
  }
  xschedule();
  lurkSchedule();
}

/** The clock was put on, not played (src/embed.js stageHour): what was due
 *  meanwhile has been, the last line of a day as well, which schedule() makes
 *  up for however late it is. */
export function passSchedule() { for (const s of SCHED) while (s.i < s.list.length && s.list[s.i][0] <= env.time) s.i++; }

// ---------- stepping ----------
export function stepChar(c, dt) {
  if (c.path.length) {
    if (!c.path[0].way) onWay(c, 'og2');
    const p = c.path[0], dx = p.x - c.x, dy = p.y - c.y, d = Math.hypot(dx, dy), st = c.speed * dt * (c.pace && !c.act ? c.pace : 1);
    if (Math.abs(dx) > 0.5) c.dir = dx > 0 ? 1 : -1;
    const fromX = c.x, fromY = c.y;
    if (d <= st) { c.x = p.x; c.y = p.y; c.path.shift(); if (!c.path.length && c.arrive) { const f = c.arrive; c.arrive = null; f(); } }
    else { c.x += dx / d * st; c.y += dy / d * st; }
    countStride(c, fromX, fromY);
    c.walkT += dt;
  } else { c.walkT = 0; endStride(c); }
  if (c.liftT !== undefined && c.lift !== c.liftT) { const s = (c.id === 'cat' ? 90 : 40) * dt; c.lift = Math.abs(c.liftT - c.lift) <= s ? c.liftT : c.lift + Math.sign(c.liftT - c.lift) * s; }
  if (c.untilF) { c.untilT -= dt; if (c.untilF() || c.untilT <= 0) { c.untilF = null; const f = c.actCont; c.actCont = null; if (f) f(); } }
  if (c.actWait > 0) { c.actWait -= dt; if (c.actWait <= 0) { c.actWait = 0; const f = c.actCont; c.actCont = null; if (f) f(); } }
  c.blinkAt -= dt;
  if (c.blinkAt <= 0) { c.blink = 0.12; c.blinkAt = 2.5 + Math.random() * 3.5; }
  if (c.blink > 0) c.blink -= dt;
  if (c.talk > 0) c.talk -= dt;
  if (c.emoteT > 0 && !c.emoteReal) { c.emoteT -= dt; c.emoteAge += dt; if (c.emoteT <= 0) c.emote = null; }
  if (c.red > 0 && !c.holdRed) c.red = Math.max(0, c.red - dt * 0.3);
  if (c.jump > 0) { c.jump -= dt; c.bob = -Math.abs(Math.sin(c.jump * 10)) * 3; } else c.bob = 0;
}

export let nextBoss, nextSteam, nextSmoke, nextSpark, nextSmell, nextMood, wasNear;
export function loopStart() { nextBoss = 12; nextSteam = 0; nextSmoke = 0; nextSpark = 1; nextSmell = 0; nextMood = 15; wasNear = false; for (const s of SCHED) s.i = 0; }
loopStart();
export function applyPhase() { const ph = phase(env.time); env.dark = ph === 'day' ? 0.1 : ph === 'evening' ? 0.42 : 0.8; }
export function update(dt) {
  freshState.dirty = true;
  tickClock(dt);
  const due = timers.filter(x => clock >= x.at);
  keepTimers(x => clock < x.at);
  due.forEach(x => x.f());
  if (S.mode === 'life') {
    const before = env.time;
    // the clock stops at 19:10, or later on an evening that goes on (the gala: env.lateUntil)
    const end = env.lateUntil || 1150;
    env.time = env.clock === 'game' ? Math.max(env.time, Math.min(end, env.target, env.time + dt)) : Math.min(end, env.time + dt);
    if (phase(before) !== phase(env.time)) applyPhase();
    schedule();
    if (env.time >= 1150 && !S.over) { S.over = true; note('world.day_over', 700, 2, null, { day: `day.${DAY_IDS[DAY]}` }); hooks.dayOver?.(); }
  }
  if (S.lapse) {
    S.lapse.t += dt;
    const f = Math.min(1, S.lapse.t / S.lapse.dur), e = f < 0.5 ? 2 * f * f : 1 - Math.pow(-2 * f + 2, 2) / 2;
    env.time = S.lapse.from + (S.lapse.to - S.lapse.from) * e;
    if (f >= 1) { S.lapse = null; applyPhase(); }
  }
  chars.forEach(c => stepChar(c, dt));
  // the rest of the house, if the page or the game wired it (it only reads what happens here)
  hooks.house?.(dt);
  hooks.guests?.(dt);
  // what people do between two appointments, only in the game (sim/everyday.js)
  hooks.everyday?.(dt);
  hooks.scene?.(dt);
  hooks.gala?.(dt);
  stepParts(dt);
  // machines
  const e = W.elev;
  e.moving = Math.max(0, e.moving - dt);
  e.open = Math.max(0, Math.min(1, e.open + Math.sign((e.want || 0) - e.open) * dt * 1.6));
  W.stairs = Math.max(0, Math.min(1, W.stairs + Math.sign((W.stairsWant || 0) - W.stairs) * dt * 3));
  for (const r in W.lightStart) W.lightStart[r] = Math.max(0, W.lightStart[r] - dt);
  W.flash = Math.max(0, W.flash - dt * 3);
  W.power = HELD.power ? Math.max(W.power, 1) : Math.max(0, W.power - dt);
  W.pigeon = Math.max(0, W.pigeon - dt);
  W.smell = Math.max(0, W.smell - dt);
  W.smoke = Math.max(0, W.smoke - dt);
  if (W.printT > 0) W.printT -= dt;
  if (W.flicker) { W.flickT = (W.flickT || 0) - dt; if (W.flickT <= 0) { W.flickOn = W.flickOn ? 0 : 1; W.flickT = W.flickOn ? (Math.random() < 0.35 ? 0.08 : 2 + Math.random() * 5) : 0.04 + Math.random() * 0.12; } }
  if (!W.flicker && !W.flickerBack && env.time > 905) { W.flicker = true; W.flickerBack = true; note('world.flicker_again', 412, 1); }
  if (W.plane) { const p = W.plane; p.t += dt; p.x += p.vx * dt; p.y += (p.vy + p.t * 6) * dt; if (p.y > 128 || p.t > 6) { W.plane = null; } }
  // lights follow people once the day is over
  if (env.time > 1060 && Math.floor(clock * 2) !== Math.floor((clock - dt) * 2)) {
    for (const r of ['kitchen', 'corridor', 'it']) if (W.lights[r] && !PEOPLE.some(p => p.visible && !p.off && ROOM(p.x) === r)) { if (env.time > 1080 && hooks.eveningLamp?.('og2', r) === undefined) W.lights[r] = false; }
  }
  // the boss walks the floor above, more often the higher the radar
  nextBoss -= dt;
  if (nextBoss <= 0 && !upW.visible && CH.wichtig.off && !wichtigAway() && !hooks.bossOut?.()) {
    nextBoss = Math.max(8, 34 - vals.b / 3.5) * (0.7 + Math.random() * 0.6);
    if (env.time > 480 && env.time < 1060) {
      const ltr = Math.random() < 0.5;
      Object.assign(upW, { visible: true, x: ltr ? -12 : WW + 12, y: 17, pose: 'look' });
      if (vals.b > 70) upW.path = [{ x: 690, y: 17 }], upW.arrive = () => { upW.dir = ltr ? 1 : -1; later(3.5, () => { upW.path = [{ x: ltr ? WW + 12 : -12, y: 17 }]; upW.arrive = () => { upW.visible = false; }; }); };
      else { upW.path = [{ x: ltr ? WW + 12 : -12, y: 17 }]; upW.arrive = () => { upW.visible = false; }; }
    }
  }
  // the boss on our floor changes what people do
  const near = wichtigNear();
  if (near && !wasNear) {
    const k = CH.kevin;
    if (k.visible && !k.off && ROOM(k.x) === 'it') { emote(k, '!', 1.4); if (k.pose === 'sleep') k.pose = 'type'; note('world.kevin_excel', 620, 2, 'kevin'); }
  }
  wasNear = near;
  const w = CH.wichtig;
  if (W.gossip && ((w.visible && !w.off && Math.abs(w.x - 447) < 110) || clock > W.gossip.end)) endGossip(w.visible && !w.off && Math.abs(w.x - 447) < 110);
  // the state shows on Müller
  const m = CH.mueller;
  if (S.mode === 'life' && m.visible && !m.holdRed) m.red = Math.max(m.red, Math.max(0, (vals.a - 55) / 45) * 0.9);
  nextMood -= dt;
  if (nextMood <= 0 && S.mode === 'life') {
    nextMood = 14 + Math.random() * 10;
    if (m.visible && m.sit && !m.act) {
      if (vals.l > 70 && Math.random() < 0.6) { m.pose = 'sleep'; emote(m, 'zzz', 5); later(6, () => { if (m.pose === 'sleep') m.pose = 'type'; }); }
      else if (vals.tickets > 8) emote(m, 'sweat', 2.4);
      else if (vals.a > 80) { emote(m, 'anger', 2); puff(m); }
    }
    if (W.printer === 'jam' && m.visible && m.sit && !m.act && Math.random() < 0.5) fixPrinter();
  }
  // Bernd, yesterday's traces and the rare moments
  petLife(dt);
  traceUpdate(dt);
  if (!standing()) gagTick(dt);
  // particles
  if (CH.kevin.pose === 'tinker' && W.cables && ROOM(CH.kevin.x) === 'kitchen') { nextSpark -= dt; if (nextSpark <= 0) { nextSpark = 1.4 + fx() * 2.8; sparks(5 + Math.floor(fx() * 7), 0.45); } }
  nextSteam -= dt;
  if (nextSteam <= 0) { nextSteam = 0.45; for (const c of PEOPLE) if (c.visible && c.prop === 'mug' && !c.sit && c.mug) spawn({ kind: 'steam', x: c.mug[0], y: c.mug[1], vx: 0, vy: -7, life: 1.6 }); }
  if (W.smoke > 0 && !hooks.coffeeUnplugged?.()) { nextSmoke -= dt; if (nextSmoke <= 0) { nextSmoke = 0.16; spawn({ kind: 'smoke', x: 108 + fx() * 16, y: 85, vx: (fx() - 0.5) * 4, vy: -9 - fx() * 5, life: 2.4 }); } }
  if (W.smell > 0) { nextSmell -= dt; if (nextSmell <= 0) { nextSmell = 0.7; spawn({ kind: 'smell', x: 166 + fx() * 16, y: 94, vx: (fx() - 0.5) * 6, vy: -6, life: 2.2 }); } }
}

// the game's clock stands: no rare moment rolls, no scheduled scene starts
export function standing() { return env.clock === 'game' && env.time >= env.target; }

// One real frame of `dt` seconds, in steps of at most 0.05 s of stage time.
export function stepFrame(dt) { return framed(frameStep, dt); }
function frameStep(dt) {
  hooks.react?.(env.paused ? 0 : dt);
  // what people wear and carry while a trace stands (sim/marked.js)
  hooks.marks?.();
  // the other floors' rare moments run in real seconds too (sim/moments.js)
  hooks.moments?.(env.paused ? 0 : dt);
  const rate = env.clock === 'game' ? (env.time < env.target ? env.ff : 1) : env.speed;
  const sim = env.paused ? 0 : dt * rate, n = Math.max(1, Math.ceil(sim / 0.05));
  if (sim > 0) for (let i = 0; i < n; i++) update(sim / n);
}
onFresh(loopStart);
