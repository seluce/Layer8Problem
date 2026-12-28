// The evening of the house (src/sim/evening.js, src/render/evening.js),
// through the game's own entry: one room after another goes dark behind the
// time card, Frau Elster looks twice, Egon comes round with the torch and
// sales stays lit; and the start screen, which has the hour of whoever sits
// before it.
// node tools/bench/evening.test.mjs   (exit code 1 on a failure)
// The followed evenings are parts, each a process of its own (parts.mjs);
// --tables leaves them out.
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';
import { partsOf } from './parts.mjs';

let a = +(process.env.DICE ?? 9) >>> 0;   // DICE=<n> plays it with other dice
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, PEOPLE, W, env } = await import('../../src/sim/state.js');
const { DAYTIME, HOUSE, housePeople, leaving } = await import('../../src/sim/offstage.js');
const { FLOORS, drawnRooms, roomAt, worldY } = await import('../../src/sim/places.js');
const { GALA } = await import('../../src/sim/gala.js');
const { SCHED } = await import('../../src/sim/loop.js');
const { allGuests } = await import('../../src/sim/guests.js');
const { houseLampOn } = await import('../../src/render/house.js');
const { cam } = await import('../../src/render/live.js');
const V = await import('../../src/sim/evening.js');
const { BEAM, eveningGlow } = await import('../../src/render/evening.js');
const E = await import('../../src/embed.js');
const { EVENING } = V;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });

const { freshState } = await import('../../src/core/fresh.js');
const start = (day = 3, month = 1, run = 1) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: day, answers: [], storyFlags: {}, seen: [], mood: 'mood_normal_1', run, month }); };
/** Pictures as the player sees them, through the page's own clock. */
const see = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; const f = frame; frame = null; f?.(now); each(); } };
/** Every lamp there is, and whether it is on in the picture now. */
const LAMPS = FLOORS.filter(f => f !== 'roof').flatMap(f => drawnRooms(f).filter(r => r[0] !== 'parking').map(r => [f, r[0]]));
const lit = () => LAMPS.filter(([f, r]) => (f === 'og2' ? W.lights[r] : houseLampOn(f, r))).map(x => x.join(':'));
/** Who is in a room, seen by anybody: the house's, the IT floor's, guests. */
const whoIn = key => {
  const [f, r] = key.split(':'), here = p => p.visible && (p.floor ?? 'og2') === f && roomAt(f, p.x) === r;
  return [...housePeople().filter(p => p.state !== 'gone' && p.state !== 'out' && here(p) && !(p.id === 'egon' && EVENING.egon)), ...(f === 'og2' ? PEOPLE.filter(c => !c.off && here(c)) : []), ...allGuests().filter(g => g.round && here(g))].map(p => p.id);
};
/** Lit with nobody in it, but for the way to a room on that floor that has somebody. */
const alone = () => lit().filter(k => !whoIn(k).length && !(/corridor|reception/.test(k) && LAMPS.some(([f, r]) => k.startsWith(`${f}:`) && whoIn(`${f}:${r}`).length)));
const dusk = (day, month, run, at = 990) => { start(day, month, run); see(1); E.jumpStage(at - env.time); };

const tables = !process.argv.some(x => x.startsWith('--part='));
if (tables) {
  E.mountStage(el()); E.playStage(true);

  console.log('\nWhen there is one');
  check('a day at an end at half past four has an evening, and the game is told', () => { start(); env.time = 990; assert.equal(E.gameStage.endDay(), true); assert.ok(EVENING.on); assert.equal(env.lateUntil, V.EVENING_END); });
  check('a day lost at eleven has the house behind the card, and it works on', () => { start(); env.time = 660; assert.equal(E.gameStage.endDay(), true); assert.ok(!EVENING.on); assert.equal(V.eveningLamp('og1', 'accounts'), undefined); assert.equal(V.eveningDaytime('mueller'), undefined); assert.ok(!V.eveningHolds('egon')); });
  check('the gala has an evening of its own', () => { start(5); env.time = 990; GALA.on = true; try { assert.equal(E.gameStage.endDay(), false); assert.ok(!EVENING.on); } finally { GALA.on = false; } });
  check('the next day begins without any of it', () => { start(); env.time = 990; E.gameStage.endDay(); see(3); start(4); assert.ok(!EVENING.on); assert.equal(EVENING.last.size + EVENING.hand.size, 0); assert.ok(!env.lateUntil); assert.equal(V.torchOf(), null); });
  check('the clock runs faster, never so that it races, and in June as in December it is night within a minute and a half', () => {
    for (let m = 1; m <= 12; m++) { start(3, m); env.time = 990; E.gameStage.endDay(); assert.ok(EVENING.rush >= 2 && EVENING.rush <= 2.8, `${m}: ${EVENING.rush}`); }
  });

  console.log('\nThe lamps');
  check('no two neighbours go out together: how long a lamp outlasts the last one in a room hangs on the room', () => {
    start(); env.time = 990; E.gameStage.endDay(); EVENING.last.clear(); const out = {};
    for (let t = 0; t < 12; t += 0.25) { EVENING.t = t; for (const [f, r] of LAMPS) if (!houseLampOn(f, r)) out[`${f}:${r}`] ??= t; }
    const times = Object.values(out); assert.equal(times.length, LAMPS.length - 1); assert.ok(new Set(times).size >= 6, `${new Set(times).size}`); assert.ok(Math.min(...times) >= V.LINGER.least && Math.max(...times) <= V.LINGER.least + V.LINGER.spread + 0.25); assert.ok(!('og1:sales' in out));
  });
  check('a hand at the switch goes before all of it', () => { EVENING.t = 50; EVENING.hand.set('og1:accounts', true); assert.ok(V.eveningLit('og1', 'accounts')); EVENING.hand.set('og1:accounts', false); EVENING.last.set('og1:accounts', 50); assert.ok(!V.eveningLit('og1', 'accounts')); });

  console.log('\nThe torch');
  check('three lights, on ahead of him the way he looks, and only on a floor in the picture', () => {
    start(); env.time = 1060; E.gameStage.endDay(); const p = HOUSE.egon; Object.assign(p, { visible: true, state: 'free', floor: 'og3', x: 400, dir: -1 }); EVENING.egon = 'round';
    const l = eveningGlow(['og3', 'og2']); assert.equal(l.length, BEAM.length); assert.ok(l.every(g => g.x < p.x && g.y > worldY('og3', 0) && g.y < worldY('og3', 150))); assert.ok(l[0].x > l[1].x && l[1].x > l[2].x);
    assert.deepEqual(eveningGlow(['og5']), []); EVENING.egon = 'home'; assert.deepEqual(eveningGlow(['og3']), []);
  });
  check('his round goes to every floor above the ground, by the stairs, and out by the lift', () => { const plan = V.roundOf({ id: 'egon', floor: 'ug' }); assert.deepEqual(plan.filter(s => s[0] === 'ride').slice(0, 5).map(s => s[1]), ['og1', 'og2', 'og3', 'og4', 'og5']); assert.deepEqual(plan[0], ['hands', 'idle', 'torch']); });

  console.log('\nThe start screen');
  const front = (month, minute) => { freshState.dirty = true; const late = E.frontStage(month, minute); see(2); return late; };
  const inside = () => [...housePeople().filter(p => p.state !== 'gone' && p.state !== 'out').map(p => p.id), ...PEOPLE.filter(c => c.visible && !c.off).map(c => c.id)];
  check('without a minute it is the bright morning it was', () => { assert.equal(front(6), false); assert.ok(Math.abs(env.time - 545) < 2); assert.ok(inside().length > 8); });
  check('at one in the afternoon it is one in the afternoon, and everybody is in', () => { assert.equal(front(6, 780), false); assert.ok(Math.abs(env.time - 780) < 2, `${env.time}`); assert.ok(!EVENING.on); assert.ok(inside().length > 10, inside().join()); });
  check('at half past five only the boss and Egon are left', () => { assert.equal(front(11, 1050), true); assert.deepEqual([...new Set(inside())].sort(), ['egon', 'wichtig']); });
  check('at half past four whoever has not gone home is still where they are, the IT floor\'s own as well', () => { assert.equal(front(11, 988), true); const up = housePeople().filter(p => p.state === 'og2' && !leaving(p)); assert.ok(up.length, 'nobody is up there'); for (const p of up) assert.ok(CH[p.id].visible && !CH[p.id].off, p.id); });
  for (const [what, m] of [['at nine in the evening', 1260], ['at two in the morning', 130], ['a minute before midnight', 1439]])
    check(`${what} nobody of the house is in, nobody comes, and only sales is lit`, () => { for (const month of [1, 7]) { assert.equal(front(month, m), true); assert.deepEqual(inside(), []); see(25); assert.deepEqual(inside(), [], `month ${month}`); assert.deepEqual(alone(), ['og1:sales']); assert.ok(env.dark > 0.7); } });
  check('a minute there is a minute here, and it stops at midnight', () => { front(6, 780); const from = env.time; see(125); assert.ok(env.time - from >= 1.9 && env.time - from <= 3.1, `${env.time - from}`); front(6, 1439); see(130); assert.ok(env.time <= 1440); });
  check('what was due while the clock was put on is not made up for', () => { front(6, 1260); for (const s of SCHED) assert.ok(s.i >= s.list.filter(([t]) => t <= 1260).length, s.c.id); });
  check('and the day after it begins at half past seven, with nothing left of the night', () => { front(6, 1260); start(1, 6); assert.ok(env.time < 480 && !EVENING.on && !env.lateUntil); see(4); assert.ok(env.dark < 0.7); });
}

/** One evening, second by second: what goes off and on, who is where. */
function evening(day, month, run, secs) {
  dusk(day, month, run); const seen = { off: {}, on: [], dark: [], egon: [], early: [], camera: [], jump: 0, still: 0 };
  assert.equal(E.gameStage.endDay(), true); see(0.1); let was = lit(), y = cam.y; seen.first = was;
  for (let i = 0; i < secs * 4; i++) {
    see(0.25); const s = i / 4, here = lit();
    for (const k of was) if (!here.includes(k)) { (seen.off[k] ??= []).push(s); if (whoIn(k).length && k !== 'og1:accounts') seen.dark.push(`${k} ${whoIn(k)} ${s}`); }
    for (const k of here) if (!was.includes(k)) seen.on.push(`${k} ${s}`);
    const h = HOUSE.egon; if (!EVENING.egon && (h.state === 'gone' || h.state === 'out' || (h.state === 'free' && h.floor === 'eg' && h.x > 620))) seen.early.push(s);
    const p = V.torchOf(); if (p) seen.egon.push({ s, floor: p.floor, x: p.x, prop: p.prop, shown: p.visible, gap: Math.abs(cam.y - worldY(p.floor, 96)) });
    if (s > 6) seen.jump = Math.max(seen.jump, Math.abs(cam.y - y)); if (Math.abs(cam.y - y) < 0.01) seen.still++; y = cam.y; was = here;
  }
  seen.last = was; return seen;
}
const tell = (seen, { by }) => {
  check('it begins with the house lit, and ends with sales alone', () => { assert.ok(seen.first.length > 12, seen.first.join()); assert.deepEqual(alone(), ['og1:sales']); assert.ok(!seen.off['og1:sales']); });
  check('no lamp goes out over somebody\'s head', () => assert.deepEqual(seen.dark, []));
  check('one after another, not all at once', () => { const at = Object.values(seen.off).map(l => l[0]).sort((p, q) => p - q); assert.ok(at.at(-1) - at[0] > 25, `${at[0]} to ${at.at(-1)}`); const most = Math.max(...at.map(s => at.filter(q => q === s).length)); assert.ok(most <= 3, `${most} in one moment`); });
  check('Frau Elster puts hers off, on again to be sure, and off', () => { assert.equal(seen.off['og1:accounts']?.length, 2, JSON.stringify(seen.off['og1:accounts'])); assert.equal(seen.on.filter(k => k.startsWith('og1:accounts')).length, 1); });
  check('Egon does not set off for home before his round', () => assert.deepEqual(seen.early, []));
  check('Egon goes round with the torch in his hand, on all five floors above the ground, and is home by the end', () => {
    assert.ok(seen.egon.every(p => p.prop === 'torch'), JSON.stringify(seen.egon.find(p => p.prop !== 'torch'))); assert.deepEqual([...new Set(seen.egon.map(p => p.floor).filter(f => !['ug', 'eg'].includes(f)))], ['og1', 'og2', 'og3', 'og4', 'og5']);
    for (const [f, x] of Object.entries(V.TORCH_ROUND)) assert.ok(seen.egon.some(p => p.floor === f && Math.abs(p.x - x) < 4), f); assert.equal(EVENING.egon, 'home'); assert.equal(HOUSE.egon.state, 'gone'); assert.ok(seen.egon.at(-1).s < by, `${seen.egon.at(-1).s}`);
  });
  check('the camera glides and never leaps, and has him in the picture on his round', () => { assert.ok(seen.jump < 30, `${seen.jump}`); const up = seen.egon.filter(p => p.floor.startsWith('og')), far = up.filter(p => p.gap > 130).length; assert.ok(up.length > 150 && far < up.length * 0.15, `${far} of ${up.length}`); });
  check('everybody is gone, and it is night', () => { assert.ok(V.allGone()); assert.ok(env.dark > 0.75, `${env.dark}`); assert.ok(!W.muellerPC); });
};
await part('An evening in January', () => tell(evening(3, 1, 1, 170), { by: 165 }));
await part('An evening in July', () => tell(evening(4, 7, 2, 170), { by: 165 }));
await part('The Friday', () => tell(evening(5, 10, 3, 170), { by: 165 }));
await part('Another week\'s Monday', () => tell(evening(1, 4, 8, 170), { by: 165 }));
await part('Left alone for ten minutes', () => {
  dusk(2, 3, 5); E.gameStage.endDay(); see(600);
  check('the clock stands at its end, nobody has come back and nothing has gone on again', () => { assert.ok(env.time <= V.EVENING_END + 0.1); assert.ok(V.allGone()); assert.deepEqual(alone(), ['og1:sales']); });
  check('and the next morning is a morning', () => { start(3, 3, 5); see(3); assert.ok(env.time < 480); assert.ok(!EVENING.on); assert.equal(E.gameStage && V.torchOf(), null); });
});
failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
