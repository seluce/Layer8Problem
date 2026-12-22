// The game's everyday between two scenes (src/sim/everyday.js) and who gives
// way to whom (src/sim/aside.js), without a browser.
// node tools/bench/everyday.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { hooks } = await import('../../src/core/hooks.js');
const { CH, chars, env } = await import('../../src/sim/state.js');
const { FLOORS, PLACES } = await import('../../src/sim/places.js');
const { CAB, HOUSE, housePeople, ride } = await import('../../src/sim/offstage.js');
const { walkersOn } = await import('../../src/sim/walkons.js');
const { WAYS, WALL, FRONT, blocksOn, inBlock } = await import('../../src/sim/ways.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { stepAside } = await import('../../src/sim/aside.js');
const { EVERY, heldNow, resetEveryday, seen, stepEveryday } = await import('../../src/sim/everyday.js');
const stage = await import('../../src/stage.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); } };

WAYS.wc = true;
const FRAME = 1 / 30;
const crowd = () => FLOORS.map(f => [f, [...(f === 'og2' ? chars.filter(c => c.id !== 'dog' && c.visible && !c.off && !c.inElev && !c.upstairs && !c.wc) : []),
  ...housePeople().filter(p => p.visible && p.floor === f && !p.inCab && !p.wc && (f !== 'og2' || p.extra)), ...walkersOn(f)]]);

// how often two who are up are seen in one another, with and without giving way
const where = {};
const met = { pairs: 0, inside: 0, insideOld: 0, off: 0, into: 0 };
function frame(dt = FRAME) {
  stepFrame(dt);
  const all = crowd();
  stepAside(dt, all);
  for (const [floor, people] of all) {
    const list = blocksOn(floor);
    for (const p of people) if (p.ay && !inBlock(list.find(b => inBlock(b, p.x, p.y)) ?? [0, 0, 0, 0], p.x, p.y) && (p.y + p.ay < Math.min(WALL, p.y) - 0.01 || p.y + p.ay > Math.max(FRONT, p.y) + 0.01)) met.off++;
    for (const p of people) if (p.ay && !p.sit && list.some(b => inBlock(b, p.x, p.y + p.ay)) && !list.some(b => inBlock(b, p.x, p.y))) met.into++;
    for (let i = 0; i < people.length; i++) for (let j = i + 1; j < people.length; j++) {
      const p = people[i], q = people[j];
      if (p.sit || q.sit || Math.abs(p.x - q.x) > 20) continue;
      met.pairs++;
      if (Math.abs(p.x - q.x) < 8 && Math.abs(p.y - q.y) < 4) met.insideOld++;
      if (Math.abs(p.x + p.ax - q.x - q.ax) < 8 && Math.abs(p.y + p.ay - q.y - q.ay) < 4) { met.inside++; if (process.argv.includes('--where')) { const k = `${floor} ${[p, q].map(o => (o.path.length ? 'walks' : 'stands') + (heldNow(o) ? '!' : '')).sort().join('/')} x${Math.round(p.x / 20) * 20} y${Math.round(p.y)}/${Math.round(q.y)}`; where[k] = (where[k] ?? 0) + 1; } }
    }
  }
}
const stuck = {};                    // how long somebody has stood about with nothing to do
let longest = [0, ''];
// one of the house invisible on the IT floor with nothing to do: neither the
// simulation's nor out of the lift (an extra up for coffee lost its plan
// there and stood by the lift until lunch, which `seen` cannot see)
const lost = {}, upThere = new Set();
let lostMost = [0, ''];
const run = secs => { for (let i = 0; i < Math.round(secs / FRAME); i++) { frame(); for (const id of Object.keys(HOUSE)) {
  const h = HOUSE[id], hc = CH[id];
  const gone = h.floor === 'og2' && !h.visible && h.state === 'free' && !h.plan.length && !h.path.length && !(h.wait > 0) && !(hc && !hc.off && hc.visible);
  lost[id] = gone ? (lost[id] ?? 0) + FRAME : 0;
  if (lost[id] > lostMost[0]) lostMost = [lost[id], `${id} at ${Math.round(h.x)}, ${Math.round(env.time)}`];
  if (h.extra && h.visible && h.floor === 'og2') upThere.add(id);
  const w = seen(id), p = w?.p;
  const idles = p && !heldNow(p) && !p.sit && !p.path.length && !EVERY.talks.some(t => t.a === p || t.b === p) && id !== 'koch' && id !== 'torben';
  stuck[id] = idles ? (stuck[id] ?? 0) + FRAME : 0;
  if (stuck[id] > longest[0]) longest = [stuck[id], `${id} ${w.floor} ${Math.round(p.x)} ${p.pose}`];
} } };

function day(seed) {
  hooks.everyday = stepEveryday;
  stage.startDay({ dayIndex: 3 });
  resetEveryday(seed);
  stage.advance(40);
  while (!stage.idle()) frame(0.05);
}

day(1);
const seats = () => Object.keys(HOUSE).map(id => { const w = seen(id); return w ? `${id}:${w.p.pose}:${w.p.sit}:${Math.round(w.p.x)}` : id; }).join();
const t0 = env.time, pictures = new Set();
stage.advance(120); while (!stage.idle()) frame(0.05);
const t1 = env.time;
for (let i = 0; i < 60; i++) { run(4); pictures.add(seats()); }
check('the clock stands meanwhile', () => { assert.ok(t1 > t0); assert.equal(env.time, t1); });
check('four minutes of standing clock are never the same picture twice', () => assert.ok(pictures.size > 55, `${pictures.size} of 60`));
const names = new Set(EVERY.log.map(([, id, n]) => n)), doers = new Set(EVERY.log.map(([, id]) => id));
check('everybody in the house does something, and not the same', () => { assert.ok(doers.size >= 12, [...doers].join()); assert.ok(names.size >= 18, `${names.size}: ${[...names].join()}`); });
check('some are up the stairs or the lift to the IT floor', () => assert.ok(EVERY.log.filter(([, , n]) => n.startsWith('visit:') || n.startsWith('up:')).length >= 4));
check('people talk with one another', () => assert.ok(EVERY.log.some(([, , n]) => n === 'dropBy')));
const phones = id => EVERY.log.filter(([, who, n]) => who === id && ['phone', 'visit:phone', 'stroll', 'bench'].includes(n)).length;
check('Kevin has his phone out far more often than Frau Elster', () => assert.ok(phones('kevin') + phones('chantal') > 3 * (phones('elster') + phones('egon')), `${phones('kevin')} ${phones('chantal')} ${phones('elster')}`));
check('and the next day is another one', () => { resetEveryday(5); const was = [EVERY.nextVisit]; resetEveryday(6); assert.notDeepEqual([EVERY.nextVisit], was); });

// a whole day the way it is played: answers, scenes, mails in between
day(3); longest = [0, ''];
const scenes = [['coffee', 'cof_note'], ['server', 'srv_coffee'], ['calls', 'call_anydesk'], ['sidequests', 'sq_noise_1']];
let wc = 0, n = 0;
while (env.time < 985) {
  run(14); wc += !!EVERY.wc;
  const [pool, id] = scenes[n++ % scenes.length];
  stage.event('open', id, { pool, char: null }); run(8);
  const held = CH.mueller.act?.hold;
  if (!held) { failures++; console.log('  FAIL Müller is not in the scene', id); }
  stage.event('answer', id, { index: 0, m: 12, l: 0, a: 0, b: 0 }); run(4);
  stage.event('close', id); stage.advance(12 + (n % 3) * 8); while (!stage.idle()) frame(0.05);
}
check('nobody is left standing about', () => assert.ok(longest[0] < 45, `${longest[0].toFixed(0)} s: ${longest[1]}`));
check('whoever goes up on an errand of their own comes out of the lift and is seen there', () => {
  const went = new Set(EVERY.log.filter(([, , n]) => n.startsWith('up:')).map(([, id]) => id));
  assert.ok(lostMost[0] < 5, `${lostMost[0].toFixed(0)} s invisible and idle: ${lostMost[1]}`);
  assert.ok(went.size >= 2 && [...went].filter(id => upThere.has(id)).length >= 2, `went up ${[...went]}, seen up there ${[...upThere]}`);
});
check('somebody went to the toilet', () => assert.ok(wc > 0));
check('and nobody is in there for good', () => { EVERY.next = Object.fromEntries(Object.keys(HOUSE).map(id => [id, 1e9])); EVERY.nextVisit = 1e9; run(70); assert.equal(EVERY.wc, null); assert.ok(![...chars, ...housePeople()].some(p => p.wc)); });
check('people who meet give way', () => assert.ok(met.inside < met.insideOld * 0.15 && met.insideOld > 100, `${met.inside} of ${met.insideOld} frames in ${met.pairs}`));
check('and never into the wall or out of the picture', () => assert.equal(met.off, 0));
check('nor into a desk', () => assert.ok(met.into < met.pairs * 0.01, `${met.into} of ${met.pairs}`));
const late = [];
for (let seed = 1; seed <= 6; seed++) {
  day(seed); stage.advance(400); while (!stage.idle()) frame(0.05);
  // the last scene of the day has Müller out of the house
  stage.event('open', 'sq_noise_1', { pool: 'sidequests', char: null }); run(2);
  stage.event('answer', 'sq_noise_1', { index: 0, m: 12, l: 0, a: 0, b: 0 }); run(1);
  stage.event('close', 'sq_noise_1'); stage.endDay();
  for (let i = 0; i < 6000; i++) frame(0.05);
  late.push(...Object.keys(HOUSE).filter(id => seen(id)).map(id => `${id} on day ${seed}`));
}
check('in the evening the house is empty', () => assert.deepEqual(late, []));
// back from a scene after the routine had sent them home, which it does once
day(4); stage.advance(120); stage.endDay();
while (env.time < 1060) frame(0.05);
Object.assign(CH.mueller, { act: null, path: [], arrive: null, untilF: null, actWait: 0, sit: true, pose: 'type', x: 690, y: 132, visible: true, off: false, inElev: false, atElev: false });
for (let i = 0; i < 1200; i++) frame(0.05);
check('who comes back late goes home as well', () => assert.ok(CH.mueller.off));
// whoever a scene or a walk has left on their feet with nothing to do
day(4); stage.advance(120); while (!stage.idle()) frame(0.05);
EVERY.next.mueller = 0;
Object.assign(CH.mueller, { act: null, path: [], arrive: null, untilF: null, actWait: 0, sit: false, pose: 'idle', x: 640, y: 130, visible: true, off: false, wc: false });
run(20);
check('who stands about goes back to the desk', () => assert.ok(EVERY.log.some(([, id, n]) => id === 'mueller' && n === 'home')));
// a scene let the boss go while he stood in the queue for the lift: he went
// back to his desk and sat down, and the cabin, when its doors opened on his
// floor, took him in from his chair and set him down seated in the next
// floor's corridor
day(4); stage.advance(120); while (!stage.idle()) frame(0.05);
const boss = HOUSE.wichtig, ceo = PLACES.ceoSeat;
Object.assign(boss, { floor: ceo.floor, x: ceo.x, y: ceo.y, visible: true, sit: false, pose: 'idle', plan: [], path: [], wait: 0, state: 'free', inCab: false });
EVERY.next.wichtig = 1e9;
ride(boss, 'eg');
Object.assign(boss, { state: 'free', sit: true, pose: 'type', wait: 600 });
let tookHim = false;
for (let i = 0; i < 60 * 30 && !tookHim; i++) { frame(); tookHim = boss.inCab; }
check('the lift takes nobody in who has gone back to their desk', () => assert.ok(!tookHim && boss.sit && !CAB.queue.some(q => q.p === boss)));
console.log(`       two in one another: ${met.insideOld} frames without giving way, ${met.inside} with`);

if (process.argv.includes('--where')) console.log(Object.entries(where).sort((x, y) => y[1] - x[1]).slice(0, 25).map(([k, v]) => `       ${v}  ${k}`).join('\n'));
console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
