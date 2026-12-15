// Müller comes to work (src/sim/arrival.js), without a browser.
// node tools/bench/arrival.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

let a = 5 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { hooks } = await import('../../src/core/hooks.js');
const { CH, W, env } = await import('../../src/sim/state.js');
const { PLACES } = await import('../../src/sim/places.js');
const { CAB, HOUSE } = await import('../../src/sim/offstage.js');
const { BLOCKS } = await import('../../src/sim/blocks.js');
const { SCHED, stepFrame } = await import('../../src/sim/loop.js');
const { resetEveryday, stepEveryday } = await import('../../src/sim/everyday.js');
const A = await import('../../src/sim/arrival.js');
const stage = await import('../../src/stage.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); } };

const play = minutes => { stage.advance(minutes); for (let i = 0; i < 40000 && !stage.idle(); i++) stepFrame(0.05); };
/** A morning as src/embed.js begins it; every second one runs on from the last. */
function morning(flags = {}, dayIndex = 3, seed = 1) {
  hooks.everyday = dt => { stepEveryday(dt); A.stepArrival(); };
  A.resetArrival();
  stage.startDay({ dayIndex, storyFlags: flags });
  resetEveryday(seed);
  play(A.COMES_AT - env.time);
  A.beginArrival();
}
const atDesk = () => CH.mueller.visible && CH.mueller.sit && Math.abs(CH.mueller.x - PLACES.muellerSeat.x) < 2;
const seat = PLACES.muellerSeat;
/** Steps until he is at his desk; returns the seconds and what was seen on the way. */
function walkIn(clockInAt = 0, minute = 480) {
  const seen = { secs: 0, floors: [], twice: 0, cab: false, stairs: false, stampTime: null, jump: 0, behind: 0 };
  let x = null, floor = null, level = A.arrivalFloor();
  for (; seen.secs < 200 && A.ARRIVAL.on; seen.secs += 0.05) {
    if (seen.secs >= clockInAt) A.clockIn(minute);
    stepFrame(0.05);
    const h = HOUSE.mueller, c = CH.mueller, up = c.visible && !c.off;
    if (h.visible && up) seen.twice++;
    if (h.inCab) seen.cab = true;
    if (CAB.queue.findIndex(q => q.p === h) > 0) seen.behind++;
    if (h.state === 'stairs') seen.stairs = true;
    if (A.ARRIVAL.stamped !== null) seen.stampTime ??= { time: env.time, x: h.x, shows: A.ARRIVAL.minute };
    const at = up ? { floor: 'og2', x: c.x } : h.visible ? { floor: h.floor, x: h.x } : null;
    if (at) { if (floor === at.floor && x !== null && Math.abs(at.x - x) > 8) seen.jump++; floor = at.floor; x = at.x; if (seen.floors.at(-1) !== at.floor) seen.floors.push(at.floor); }
    const n = A.arrivalFloor(); if (Math.abs(n - level) > 0.2) seen.jump++; level = n;
  }
  return seen;
}

console.log('\nMüller comes to work');
morning();
const first = walkIn();
check('from the car park to his desk, through the ground floor and the lift, in under a minute and a half', () => {
  assert.ok(!A.ARRIVAL.on, 'he never arrives');
  assert.ok(atDesk(), `he ends at ${Math.round(CH.mueller.x)}, not at ${seat.x}`);
  assert.deepEqual(first.floors, ['eg', 'og2']);
  assert.ok(first.cab && !first.stairs);
  assert.ok(first.secs < 90, `${first.secs.toFixed(0)} s`);
});
check('nobody sees two of him, and neither he nor the camera jumps', () => { assert.equal(first.twice, 0); assert.equal(first.jump, 0); });
check('he stamps at the time clock, and the stage has reached eight by then', () => {
  assert.ok(Math.abs(first.stampTime.x - A.TIME_CLOCK.stand[0]) < 4, `he stamps at ${first.stampTime.x}`);
  assert.ok(first.stampTime.time < A.CLOCK_IN, 'it was eight before he stamped');
  assert.equal(env.time, A.CLOCK_IN);
  assert.ok(W.muellerPC, 'his computer is off');
});
check('his morning is struck from the day: at 8:30 he has not come out of the lift again', () => {
  assert.ok(SCHED.find(s => s.c === CH.mueller).i >= 1);
  let gone = 0;
  stage.advance(30);
  for (let i = 0; i < 4000 && !stage.idle(); i++) { stepFrame(0.05); if (CH.mueller.inElev || CH.mueller.off) gone++; }
  assert.equal(gone, 0);
});

morning();
// others have called the lift before him
for (const id of ['lena', 'torben']) CAB.queue.push({ p: HOUSE[id], from: 'og5', to: 'og4' });
const late = walkIn(40, 510);
check('his card waits for the morning screen, and the clock shows the minute the game says', () => {
  assert.ok(late.secs > 40 && atDesk(), `${late.secs.toFixed(0)} s`);
  assert.equal(late.stampTime.shows, 510);
});

check('the house waits for its lift, the player does not', () => assert.equal(late.behind, 0));

// going on before he is there: from every point of the way
const tries = [];
for (const after of [0, 1, 6, 11, 14, 16, 18, 20, 23, 30, 45]) {
  morning({}, 3, after + 2);
  for (let i = 0; i < after * 20 && A.ARRIVAL.on; i++) { if (i > 100) A.clockIn(); stepFrame(0.05); }
  A.settleArrival(stepFrame);
  tries.push([after, atDesk() && !A.ARRIVAL.on && env.time === A.CLOCK_IN && !HOUSE.mueller.visible && !CAB.riders.some(r => r.p === HOUSE.mueller)]);
}
check('whoever goes on early finds him at his desk all the same', () => assert.deepEqual(tries.filter(([, ok]) => !ok).map(([after]) => after), []));

morning({ path_elevator_markus: 2 }, 3);
const stairs = walkIn();
check('with the lift to be avoided he takes the stairs', () => { assert.ok(stairs.stairs && !stairs.cab, JSON.stringify(stairs)); assert.ok(atDesk()); assert.equal(stairs.jump, 0); });

check('the time clock hangs clear of the lift, and he stands free in front of it', () => {
  assert.ok(A.TIME_CLOCK.x >= 301 && A.TIME_CLOCK.x + 13 <= 315, 'the lift frame begins at 315, the wall ends at 300');
  const [x, y] = A.TIME_CLOCK.stand;
  for (const key of ['eg', 'eg.gala']) assert.ok(!(BLOCKS[key] || []).some(b => x > b[0] && x < b[1] && y > b[2] && y < b[3]), `${key}: something stands there`);
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
