import { hooks } from '../core/hooks.js';
import { keepFresh, onFresh } from '../core/fresh.js';
import { hhmm } from '../core/util.js';
import { tx } from '../core/text.js';
import { phase } from './world.js';
import { ROOM, SP } from './places.js';
import { CH, PEOPLE, S, W, clock, env, memo, timers, vals } from './state.js';
import { DAY, TR, age, elevBroken, gossipAtBox, propFor, useStairs } from '../week/calendar.js';
import { puff } from './particles.js';
import { outOfOrderRun } from './broken.js';

// ---------- the life of the floor ----------
export function later(s, f) { timers.push({ at: clock + s, f }); }
export const log = [];

// spots: where things happen. y is the floor line the feet stand on.
export const at = (c, sp, r = 6) => Math.hypot(c.x - SP[sp][0], c.y - SP[sp][1]) < r;
export function routeTo(c, x, y) {
  const pts = [], door = [[300, 118], [520, 120]];
  const from = c.x, to = x, lane = (a, b) => [Math.min(a, b), Math.max(a, b)];
  const [lo2, hi2] = lane(from, to);
  for (const [dx, dy] of from < to ? door : door.slice().reverse()) if (dx > lo2 && dx < hi2) pts.push([dx, dy + (Math.random() - 0.5) * 4]);
  pts.push([x, y]);
  return pts;
}
export function go(c, sp, then, jitter = 0) {
  const [x, y] = Array.isArray(sp) ? sp : SP[sp];
  c.sit = false; c.pose = 'idle';
  c.path = routeTo(c, x + (Math.random() - 0.5) * jitter, y + (Math.random() - 0.5) * jitter * 0.4).map(([px, py]) => ({ x: px, y: py }));
  // in the game, round Müller's place while his aggro is high (sim/bars.js)
  hooks.berth?.(c);
  c.arrive = then || null;
}
export function emote(c, kind, s = 2.2) { c.emote = kind; c.emoteAge = 0; c.emoteT = s; if (c.emoteReal) c.emoteReal = false; }
export function say(c, s = 1.6) { c.talk = s; }
/** What each of them says to being poked: a click on the figure. */
export const POKE = { mueller: 'sweat', kevin: 'idea', chantal: 'heart', elster: 'anger', markus: 'money', gabi: '!', egon: '...', wichtig: '?', dog: 'heart' };
// a log line keeps its key and values; `text` words it in the language of the moment
export function note(key, x, weight = 1, who = null, vars = null) {
  const e = { time: env.time, key, vars, x, weight, who, get text() { return tx(this.key, this.vars); } };
  log.unshift(e);
  if (log.length > 80) log.pop();
  hooks.offer?.(x, weight, e.text, who);
  hooks.renderLog?.();
}

// a little planner: an activity is a list of steps; a step is [action, ...args]
export function run(c, steps, label) {
  // held in an event's scene (sim/scene.js): nothing else may take them
  if (c.act?.hold) return false;
  steps = steps.slice();
  if (useStairs(c)) steps = steps.map(st => st[0] === 'elevOut' ? ['stairsOut'] : st[0] === 'elevIn' ? ['stairsIn'] : st[0] === 'go' && st[1] === 'elev' ? ['go', 'stairs'] : st);
  // what is out of order (sim/broken.js): not for a trace or a scene, which
  // play their text, nor for the everyday's, which has asked already
  if (label !== 'trace' && label !== 'scene' && label !== 'everyday') steps = outOfOrderRun(c, steps);
  const arrival = steps[0] && (steps[0][0] === 'elevOut' || steps[0][0] === 'stairsOut');
  if (arrival && !c.off) steps.shift();
  else if (!arrival && c.off) return false;
  c.act = { steps, label, i: 0 };
  c.actWait = 0;
  nextStep(c);
  return true;
}
export function busy(c) { return !!c.act || c.path.length > 0; }
export function nextStep(c) {
  if (!c.act || c.act.hold) return;
  const st = c.act.steps.shift();
  if (!st) { c.act = null; return; }
  // the step under way, for a scene that takes them out of it (sim/scene.js)
  c.act.cur = st;
  const [k, ...a] = st;
  const cont = () => nextStep(c);
  switch (k) {
    case 'go': go(c, a[0], cont, a[1] || 0); break;
    case 'pose': c.pose = a[0]; if (a[1] !== undefined) c.prop = propFor(c, a[1]); cont(); break;
    case 'prop': c.prop = propFor(c, a[0]); cont(); break;
    case 'face': c.dir = a[0]; cont(); break;
    case 'wait': c.actWait = a[0] * (0.8 + Math.random() * 0.4); c.actCont = cont; break;
    case 'until': c.untilF = a[0]; c.untilT = a[1]; c.actCont = cont; break;
    case 'emote': emote(c, a[0], a[1]); cont(); break;
    case 'say': say(c, a[0] || 1.6); cont(); break;
    case 'sit': c.sit = true; c.dir = a[0] || 1; c.pose = a[1] || 'type'; cont(); break;
    case 'stand': c.sit = false; c.pose = 'idle'; cont(); break;
    case 'do': a[0](c); cont(); break;
    case 'lift': c.liftT = a[0]; c.actWait = Math.abs(a[0] - (c.lift || 0)) / 40 + 0.1; c.actCont = cont; break;
    case 'note': note(a[0], c.x, a[1] || 1, c.id); cont(); break;
    case 'hide': c.visible = false; c.off = true; cont(); break;
    case 'elevIn': elevatorRide(c, 'in', cont); break;
    case 'elevOut': elevatorRide(c, 'out', cont); break;
    case 'stairsIn': stairsRide(c, 'in', cont); break;
    case 'stairsOut': stairsRide(c, 'out', cont); break;
    default: cont();
  }
}

// arriving and leaving: the elevator doors and the stair door
const HOLDS = new WeakMap();          // how often a scene has taken hold of them
export const takenHold = c => { HOLDS.set(c, (HOLDS.get(c) ?? 0) + 1); };
export function elevatorRide(c, dir, done) {
  const e = W.elev;
  if (dir === 'in' && !c.atElev) { c.path = [{ x: SP.elev[0] + (Math.random() - 0.5) * 6, y: SP.elev[1] + 3 }]; c.arrive = () => { c.atElev = true; c.dir = -1; c.pose = 'idle'; elevatorRide(c, dir, done); }; return; }
  c.atElev = false;
  e.moving = Math.max(e.moving, 1.4);
  // A scene may take hold of them while the doors are at it: from then on the
  // lift only shuts. It used to walk whoever had just come into the next
  // scene back into the cabin.
  const held = HOLDS.get(c), go = (s, f) => later(s, () => { if (HOLDS.get(c) === held) f(); else { e.moving = 0; e.want = 0; } });
  go(1.4, () => {
    e.moving = 0; e.open = 0.01; e.want = 1;
    if (dir === 'out') {
      Object.assign(c, { x: SP.elevIn[0], y: SP.elevIn[1], visible: true, off: false, inElev: true, dir: 1, sit: false });
      go(0.9, () => { c.inElev = false; c.path = [{ x: SP.elev[0], y: SP.elev[1] + 4 }]; c.arrive = () => { later(1.2, () => { e.want = 0; }); done(); }; });
    } else {
      c.path = [{ x: SP.elev[0], y: SP.elev[1] }]; c.arrive = () => {
        go(0.5, () => { c.inElev = true; c.path = [{ x: SP.elevIn[0], y: SP.elevIn[1] }]; c.arrive = () => { c.dir = 1; go(0.6, () => { e.want = 0; go(0.8, () => { c.visible = false; c.off = true; c.inElev = false; e.moving = 1.4; done(); }); }); }; });
      };
    }
  });
}
export function stairsRide(c, dir, done) {
  W.stairsWant = 1;
  if (dir === 'out') {
    Object.assign(c, { x: SP.stairsIn[0], y: SP.stairsIn[1], visible: true, off: false, inElev: false, dir: -1, sit: false });
    c.path = [{ x: SP.stairs[0], y: SP.stairs[1] + 4 }]; c.arrive = () => { W.stairsWant = 0; done(); };
  } else {
    c.path = [{ x: SP.stairs[0], y: SP.stairs[1] }, { x: SP.stairsIn[0], y: SP.stairsIn[1] }];
    c.arrive = () => { c.visible = false; c.off = true; W.stairsWant = 0; done(); };
  }
}

/** The boss looks in on the IT only at a radar over this, by the minute of his
 *  line. In the game he does not set out for a line that would come to nothing
 *  (hooks.noCall, sim/offstage.js nextCall). */
export const LOOKS_IN = { 760: 45, 925: 70 };
// (not while a favour of his has him on the golf course: hooks.bossOut, sim/favours.js)
export const looksIn = at => vals.b > LOOKS_IN[at] && !hooks.bossOut?.();
// ---------- what each of them does with a Monday ----------
export const ROUTINE = {
  mueller: [
    [482, c => run(c, [['elevOut'], ['note', 'routine.mueller.arrives'], ['go', 'coffee', 4], ['face', -1], ['pose', 'idle'], ['wait', 2.5], ['prop', 'mug'], ['go', 'itdoor'], ['do', () => { W.lights.it = true; W.lightStart.it = 0.5; }], ['go', 'behind'], ['until', () => !seatTaken(), 90], ['go', 'muellerSeat'], ['sit', 1, 'type'], ['do', () => { W.muellerPC = true; }]], 'arrive')],
    [650, c => run(c, [['stand'], ['go', 'printer2'], ['face', -1], ['pose', 'look'], ['wait', 4], ['go', 'muellerSeat'], ['sit', 1, 'type']], 'stretch')],
    [720, c => run(c, [['stand'], ['note', 'routine.mueller.lunch', 1], ['go', 'micro'], ['face', 1], ['pose', 'look'], ['wait', 5], ['prop', 'bag'], ['go', 'ktable'], ['pose', 'idle'], ['wait', 12], ['go', 'muellerSeat'], ['sit', 1, 'type']], 'lunch')],
    [905, c => run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['wait', 3], ['do', () => { W.dishes++; }], ['prop', 'mug'], ['go', 'muellerSeat'], ['sit', 1, 'type']], 'coffee2')],
    [1050, c => run(c, [['stand'], ['note', 'routine.mueller.leaves', 1], ['prop', null], ['go', 'elev'], ['elevIn']], 'leave')]
  ],
  kevin: [
    [512, c => run(c, [['stairsOut'], ['do', c2 => note('routine.kevin.late', c2.x, 2, 'kevin', { time: hhmm(env.time) })], ['emote', 'sweat'], ['go', 'kevinSeat'], ['sit', 1, 'type'], ['do', () => { W.kevinPC = true; }]], 'arrive')],
    [560, c => kevinCoffee(c)],
    [640, c => run(c, [['prop', 'can'], ['pose', 'drink'], ['wait', 2], ['do', () => { W.cans++; }], ['prop', null], ['pose', 'type']], 'can')],
    [745, c => run(c, [['stand'], ['go', 'micro'], ['face', 1], ['pose', 'look'], ['wait', 4], ['do', () => { W.dishes++; }], ['go', 'kevinSeat'], ['sit', 1, 'type'], ['do', () => { W.pizza = true; }]], 'lunch')],
    [800, c => { if (vals.l > 55) run(c, [['pose', 'sleep'], ['emote', 'zzz', 5], ['note', 'routine.kevin.nap', 2], ['wait', 26], ['pose', 'type'], ['emote', '!', 1]], 'nap'); }],
    [870, c => run(c, [['prop', 'can'], ['pose', 'drink'], ['wait', 2], ['do', () => { W.cans++; }], ['prop', null], ['pose', 'type']], 'can')],
    [1010, c => run(c, [['stand'], ['do', c2 => note('routine.kevin.leaves', c2.x, 1, 'kevin', { time: hhmm(env.time) })], ['go', 'stairs'], ['stairsIn']], 'leave')]
  ],
  chantal: [
    [535, c => run(c, [['elevOut'], ['prop', 'iced'], ['note', 'routine.chantal.arrives', 1], ['go', 'board'], ['face', -1], ['pose', 'selfie'], ['wait', 3], ['emote', 'heart'], ['pose', 'idle'], ['go', 'elev'], ['elevIn']], 'arrive')],
    [660, c => run(c, [['elevOut'], ['prop', 'iced'], ['go', 'queue', 6], ['face', 1], ['pose', 'idle'], ['note', 'routine.chantal.ticket', 2], ['do', () => { vals.tickets++; }], ['say', 2], ['wait', 6], ['go', 'elev'], ['elevIn']], 'ticket')],
    [830, c => run(c, [['elevOut'], ['prop', 'iced'], ['go', 'gossip'], ['face', 1], ['pose', 'idle'], ['do', () => summonGabi()], ['until', () => gabiAtCooler(), 14], ['do', () => gossip(c)]], 'gossip')]
  ],
  elster: [
    [520, c => run(c, [['stairsOut'], ['go', 'fridge'], ['face', -1], ['pose', 'inspect', 'clipboard'], ['note', 'routine.elster.fridge', 2], ['wait', 4], ['do', () => { W.fridgeNotes = Math.min(5, W.fridgeNotes + 1); }], ['pose', 'write', 'clipboard'], ['wait', 2], ['do', c2 => note(W.fridgeOff ? 'routine.elster.red_note' : 'routine.elster.yoghurt', c2.x, 2, 'elster')], ['emote', 'anger'], ['go', 'stairs'], ['stairsIn']], 'fridge')],
    [700, c => run(c, [['stairsOut'], ['go', 'bin'], ['face', -1], ['pose', 'inspect', null], ['wait', 3], ['emote', '!'], ['note', 'routine.elster.pizza_box', 2], ['go', 'sink'], ['face', -1], ['pose', 'wash'], ['do', () => { W.dishes = Math.max(0, W.dishes - 3); }], ['wait', 6], ['pose', 'idle'], ['go', 'stairs'], ['stairsIn']], 'bin')],
    [935, c => run(c, [['stairsOut'], ['go', 'fridge'], ['face', -1], ['pose', 'inspect', 'clipboard'], ['wait', 3], ['do', () => { W.fridgeNotes = Math.min(5, W.fridgeNotes + 1); }], ['pose', 'write', 'clipboard'], ['wait', 2], ['emote', 'anger'], ['go', 'stairs'], ['stairsIn']], 'fridge2')]
  ],
  markus: [
    [545, c => run(c, [['elevOut'], ['prop', 'phone'], ['pose', 'phone'], ['note', 'routine.markus.arrives', 1], ['go', 'printer'], ['face', 1], ['pose', 'idle'], ['do', () => { W.printer = 'printing'; W.printT = 4; }], ['wait', 4], ['do', () => printerJam(c)]], 'print')],
    [790, c => run(c, [['elevOut'], ['prop', 'phone'], ['go', 'ctrB'], ['pose', 'yell'], ['say', 3], ['note', 'routine.markus.yells', 2], ['do', () => { vals.a = Math.min(100, vals.a + 3); }], ['wait', 5], ['pose', 'phone'], ['go', 'elev'], ['elevIn']], 'yell')],
    [960, c => run(c, [['elevOut'], ['go', 'printer'], ['face', 1], ['do', () => { W.printer = 'printing'; W.printT = 3; }], ['wait', 3], ['do', () => printerJam(c)]], 'print2')]
  ],
  gabi: [
    [600, c => run(c, [['elevOut'], ['prop', 'mail'], ['go', 'behind'], ['face', 1], ['say', 1.5], ['note', 'routine.gabi.post', 1], ['prop', null], ['wait', 2], ['go', 'elev'], ['elevIn']], 'mail')],
    [880, c => run(c, [['elevOut'], ['prop', 'pinkbox'], ['note', 'routine.gabi.parcel', 2], ['go', 'board'], ['face', 1], ['wait', 2], ['emote', '?'], ['go', 'elev'], ['elevIn']], 'parcel')],
  ],
  egon: [
    [462, c => run(c, [['stairsOut'], ['note', 'routine.egon.unlocks', 1], ['do', () => { W.lights.corridor = true; W.lightStart.corridor = 0.7; }], ['go', 'kdoor'], ['do', () => { W.lights.kitchen = true; W.lightStart.kitchen = 0.6; }], ['wait', 2], ['go', 'stairs'], ['stairsIn']], 'open')],
    [610, c => run(c, [['stairsOut'], ['note', 'routine.egon.ladder', 2], ['do', () => { W.ladder = true; }], ['go', 'ladder'], ['face', 1], ['lift', 13], ['pose', 'reach'], ['wait', 7], ['do', () => { W.flicker = false; W.flickOn = 1; }], ['emote', 'idea', 1.5], ['pose', 'thumbs'], ['wait', 1.5], ['lift', 0], ['do', () => { W.ladder = false; }], ['note', 'routine.egon.lamp_fixed', 1], ['go', 'stairs'], ['stairsIn']], 'lamp')],
    [690, c => run(c, [['stairsOut'], ['go', 'rack'], ['face', 1], ['pose', 'inspect', null], ['note', 'routine.egon.rack', 1], ['wait', 5], ['emote', '...'], ['go', 'stairs'], ['stairsIn']], 'rack')],
    [985, c => run(c, [['stairsOut'], ['go', 'bin'], ['face', -1], ['pose', 'carry', 'box'], ['note', 'routine.egon.bins', 1], ['go', 'stairs'], ['stairsIn']], 'trash')],
    [1075, c => run(c, [['stairsOut'], ['go', 'printer2'], ['note', 'routine.egon.round', 1], ['do', () => lightsOut()], ['go', 'stairs'], ['stairsIn']], 'round')]
  ],
  wichtig: [
    [760, c => { if (looksIn(760)) run(c, [['elevOut'], ['prop', 'phone'], ['pose', 'phoneup'], ['note', 'routine.wichtig.comes_down', 3], ['go', 'behind'], ['face', -1], ['pose', 'look', 'folder'], ['emote', '?'], ['wait', 7], ['pose', 'phoneup', 'phone'], ['go', 'elev'], ['elevIn']], 'inspect'); }],
    [925, c => { if (looksIn(925)) run(c, [['elevOut'], ['prop', 'folder'], ['note', 'routine.wichtig.meeting', 3], ['go', 'queue'], ['pose', 'look'], ['wait', 5], ['go', 'elev'], ['elevIn']], 'hunt'); }]
  ]
};

export function summonGabi() {
  const g = CH.gabi;
  // not out of a meeting downstairs (the vendor kept at the door: a ritual
  // that keeps her, sim/lives.js lifeHolds and keptAt, the game's only);
  // Chantal then gossips on her own
  if (busy(g) || !g.off || hooks.lifeHolds?.('gabi') || hooks.keptAt?.('gabi', env.time)) return;
  run(g, [['elevOut'], ['go', [SP.gossip[0] + 17, SP.gossip[1] + 2]], ['face', -1], ['pose', 'idle']], 'gossip');
}
export function gabiAtCooler() { const g = CH.gabi; return g.visible && !g.off && !g.path.length && Math.abs(g.x - SP.gossip[0] - 17) < 8; }
export function gossip(c) {
  const g = CH.gabi, both = gabiAtCooler();
  c.dir = 1;
  if (both) {
    g.dir = -1; emote(c, '...', 3); say(c, 2); later(1.8, () => { say(g, 2); emote(g, '!', 2); });
    note(gossipAtBox() ? 'routine.gossip.at_box' : 'routine.gossip.at_cooler', c.x + 8, 2);
  } else { c.pose = 'selfie'; c.prop = 'phone'; note('routine.gossip.alone', c.x, 1); }
  W.gossip = { c, g: both ? g : null, end: clock + 10 };
}
export function endGossip(scatter) {
  const G2 = W.gossip; if (!G2) return;
  W.gossip = null;
  const ps = [G2.c, G2.g].filter(Boolean);
  ps.forEach((p, i) => {
    if (scatter) emote(p, '!', 1.2);
    p.act = null; p.actWait = 0; p.untilF = null;
    later(scatter ? 0.3 + i * 0.4 : i * 1.6, () => run(p, [['pose', 'idle', p.id === 'chantal' ? 'iced' : null], ['go', 'elev'], ['elevIn']], 'leave'));
  });
  if (scatter) note('routine.gossip.scattered', 440, 2);
}
export function printerJam(c) {
  // no printer there today, or one that wants a subscription (render/marks.js):
  // a look, and off again; the one that is paid for prints
  const gone = hooks.gonePieces?.();
  if (gone?.has('printer')) {
    W.printer = 'ok';
    if (gone.has('paper')) run(c, [['emote', '?'], ['pose', 'look'], ['wait', 2.2], ['pose', 'cross'], ['emote', 'anger'], ['wait', 1.8], ['go', 'elev'], ['elevIn']], 'noprint');
    else run(c, [['pose', 'thumbs'], ['wait', 1.5], ['go', 'elev'], ['elevIn']], 'printed');
    return;
  }
  W.printer = 'jam';
  run(c, [['emote', 'anger'], ['pose', 'kick'], ['do', () => { puff(c); W.flash = 0.3; W.flashAt = [413, 100]; }], ['note', 'routine.printer.kick', 3], ['wait', 1.6], ['pose', 'yell'], ['wait', 1.4], ['do', () => { vals.tickets++; vals.a = Math.min(100, vals.a + 2); }], ['note', 'routine.printer.ticket', 1], ['go', 'elev'], ['elevIn']], 'jam');
  later(14, () => { if (W.printer === 'jam' && !busy(CH.mueller) && CH.mueller.sit) fixPrinter(); });
}
export function fixPrinter() {
  // it was jammed, and has been taken away since
  if (hooks.gonePieces?.().has('printer')) { W.printer = 'ok'; return; }
  const m = CH.mueller;
  run(m, [['stand'], ['note', 'routine.printer.taken', 2], ['go', 'printer'], ['face', 1], ['pose', 'tinker'], ['wait', 6], ['do', () => { W.printer = 'ok'; vals.tickets = Math.max(0, vals.tickets - 1); }], ['pose', 'thumbs'], ['emote', 'idea', 1.5], ['wait', 1.4], ['go', 'muellerSeat'], ['sit', 1, 'type']], 'fix');
}
export function lightsOut() {
  for (const [room, people] of [['kitchen', 0], ['corridor', 0]]) W.lights[room] = PEOPLE.some(p => p.visible && ROOM(p.x) === room && p.id !== 'egon') || people;
  W.lights.it = PEOPLE.some(p => p.visible && ROOM(p.x) === 'it');
}

// ---------- rare moments ----------
/** Somebody downstairs has an errand up here nobody planned: in the game they
 *  come up for it the way anybody does (hooks.callUp, sim/everyday.js), and
 *  are not gone from the roof's bench and in the stairwell in one picture. */
const callUp = (id, steps, label) => (hooks.callUp ? hooks.callUp(id, steps, label) : run(CH[id], steps, label));
export const GAGS = [
  { id: 'pigeon', w: 3, ok: () => phase(env.time) === 'day', f() { W.pigeon = 22; note('random.pigeon', 242, 2); } },
  { id: 'plane', w: 2, ok: () => CH.kevin.visible && CH.kevin.sit, f() { W.plane = { x: 600, y: 98, vx: 34, vy: -5, t: 0 }; note('random.plane', 640, 2); } },
  { id: 'empty', w: 2, ok: () => !W.elev.moving && !elevBroken(), f() { W.elev.moving = 1.2; later(1.2, () => { W.elev.moving = 0; W.elev.want = 1; later(2.6, () => { W.elev.want = 0; }); }); note('random.empty_lift', 333, 2); } },
  { id: 'power', w: 1, ok: () => true, f() { W.power = 1.3; for (const p of PEOPLE) if (p.visible) later(0.4 + Math.random() * 0.6, () => emote(p, '!', 1.4)); note('random.power', 450, 3); } },
  { id: 'fish', w: 1, ok: () => env.time > 700 && env.time < 820, f() { W.smell = 18; W.fish = 1; note('random.fish', 172, 2); } },
  { id: 'sneeze', w: 2, ok: () => PEOPLE.some(p => p.visible && !busy(p)), f() { const p = PEOPLE.filter(p => p.visible && !busy(p))[0]; p.jump = 0.3; emote(p, '!', 1); say(p, 0.4); note('random.sneeze', p.x, 1, null, { name: `name.${p.id}` }); } },
  { id: 'water', w: 2, ok: () => CH.egon.off && env.time < 1000 && (hooks.mayComeUp?.('egon') ?? true), f() { callUp('egon', [['stairsOut'], ['go', 'plasticPlant'], ['face', 1], ['pose', 'inspect', null], ['note', 'random.water', 3], ['wait', 4], ['go', 'stairs'], ['stairsIn']], 'water'); } },
  { id: 'cake', w: 1, ok: () => env.time > 840 && env.time < 940 && CH.gabi.off && !W.cake && hooks.tableTop?.() !== null && (hooks.mayComeUp?.('gabi') ?? true), f() { callUp('gabi', [['elevOut'], ['prop', 'cake'], ['note', 'random.cake', 3], ['go', 'ktable'], ['face', -1], ['pose', 'idle'], ['do', () => { W.cake = env.time; for (const p of PEOPLE) if (p.visible && p.sit) later(1 + Math.random() * 3, () => emote(p, 'heart', 2)); }], ['prop', null], ['wait', 5], ['go', 'elev'], ['elevIn']], 'cake'); } }
];
export const gagLast = {};
export let nextGag = 40;
onFresh(() => { nextGag = 40; });
export function rollGag() {
  const pool = GAGS.filter(g => g.ok() && (clock - (gagLast[g.id] ?? -999)) > 240);
  if (!pool.length) return;
  let r = Math.random() * pool.reduce((s, g) => s + g.w, 0);
  for (const g of pool) { if ((r -= g.w) <= 0) { gagLast[g.id] = clock; g.f(); return; } }
}

export function kevinCoffee(c) {
  const back = [['pose', 'idle'], ['go', 'kevinSeat'], ['sit', 1, 'type']];
  const s = age('path_kevin_hack_stop'), h = age('path_kevin_hack_help'), i = age('path_kevin_hack_ignore');
  if (DAY === 0 || !(s || h || i))
    return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'tinker'], ['do', () => { TR.mondayHack = true; W.cables = true; W.piOn = true; W.coffee = memo.safe ? 'safe' : memo.btc ? 'btc' : 'doom'; }], ['note', 'trace.cof_kevin_hack_1.tinker', 3], ['wait', 18], ...back], 'hack');
  if (s === 1) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'cross'], ['emote', '...', 3], ['note', 'trace.cof_kevin_hack_1.safe_mode', 2], ['wait', 7], ['do', k => { if (CH.mueller.visible && ROOM(CH.mueller.x) === 'kitchen') emote(k, 'anger', 1.6); }], ...back], 'sulk');
  if (s === 2) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['prop', 'mug'], ['pose', 'cheer'], ['note', 'trace.cof_kevin_hack_1.doom', 2], ['wait', 5], ['prop', null], ...back], 'innocent');
  if (h === 1) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'cheer'], ['emote', 'money', 2.4], ['note', 'trace.cof_kevin_hack_1.glow', 3], ['wait', 6], ...back], 'melt');
  if (h === 2) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'look'], ['emote', '...', 3], ['note', 'trace.cof_kevin_hack_1.burnt', 2], ['wait', 6], ['prop', 'mug'], ['wait', 2], ['prop', null], ...back], 'mourn');
  if (h >= 3) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'look'], ['note', 'trace.cof_kevin_hack_1.new_machine', 2], ['emote', 'idea', 1.6], ['wait', 4], ['emote', '...', 1.6], ...back], 'tempted');
  if (i === 1) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'shrug'], ['emote', '?', 3], ['note', 'trace.cof_kevin_hack_1.bluescreen', 3], ['wait', 9], ...back], 'bsod');
  if (i === 2 && !TR.coffeeFixed) return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['pose', 'reach'], ['wait', 2], ['do', () => { TR.postit = true; }], ['note', 'trace.cof_kevin_hack_1.still_blue', 2], ['pose', 'shrug'], ['wait', 4], ...back], 'postit');
  return run(c, [['stand'], ['go', 'coffee'], ['face', -1], ['wait', 3], ['prop', 'mug'], ['go', 'kevinSeat'], ['sit', 1, 'type'], ['prop', null]], 'coffee');
}
export function seatTaken() { return PEOPLE.some(p => p !== CH.mueller && p.visible && p.sit && Math.abs(p.x - SP.muellerSeat[0]) < 4); }

export function setPrinterJam(f) { printerJam = f; }
export function gagTick(dt) {
  nextGag -= dt;
  if (nextGag <= 0 && S.mode === 'life') { nextGag = 50 + Math.random() * 60; rollGag(); }
}
keepFresh(log, gagLast);
