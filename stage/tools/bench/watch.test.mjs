// Looking around: the camera goes along with whoever is followed, through the
// lift, up the stairs and to the toilet's door, and nobody walks out to the
// edge of the car park only to turn round. Through the game's own entry.
// node tools/bench/watch.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that draws nothing, and frames that come when they are asked for
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, env } = await import('../../src/sim/state.js');
const { CAB, HOUSE } = await import('../../src/sim/offstage.js');
const { FLOORS, LIFT_A, floorOfY, worldY } = await import('../../src/sim/places.js');
const { walkersOn } = await import('../../src/sim/walkons.js');
const { cam } = await import('../../src/render/live.js');
const { arriveStage, gameStage, leapStage, mountStage, playStage, stageClockIn, jumpStage, onStageView, stageHouse, watchStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 24).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(i / 20); } };

mountStage(el());
playStage(true);
let view = null;
onStageView(v => { view = v; });
const PEOPLE = ['mueller', 'kevin', 'chantal', 'elster', 'markus', 'gabi', 'egon', 'wichtig'];
const SAYS = ['lift', 'stairs', 'wc', 'out'];

// Going on closes the scene in the dark, and that dark refused the cut: the
// bar named the room asked for, and the picture stayed in the car park.
check('looking around in the very dark of going on goes where it was asked to', () => {
  for (const after of ['morning', 'event']) for (const wait of [0, 0.1, 0.4]) {
    gameStage.startDay({ dayIndex: 1 }); arriveStage(); run(2); stageClockIn(480);
    if (after === 'event') { leapStage(0); run(2); gameStage.event('open', 'lunch_ceo_table', { pool: 'lunch' }); run(2); leapStage(15, 'lunch_ceo_table'); } else leapStage(0);
    run(wait);
    watchStage({ floor: 'og3', room: 'open_plan_east' });
    run(3);
    assert.equal(floorOfY(cam.y), 'og3', `${wait} s after the ${after} the picture stays on ${floorOfY(cam.y)}`);
    watchStage(null); run(2);
    assert.equal(floorOfY(cam.y), 'og2', 'and home again');
  }
});

// everybody is followed for two minutes at four hours of the day, on three days
const gone = [], behind = [], words = new Set(), odd = new Set();
let hidden = 0, shown = 0, rides = 0;
const longest = { queue: 0, door: 0 };
// the car park: whoever turns round on it, and where
const turns = {}, last = {};
const park = () => { const here = new Set(); for (const [id, p] of [...Object.entries(HOUSE), ...walkersOn('eg').map(g => [g.walkOn ?? g.id, g])]) {
  here.add(id);
  const on = p.visible && p.floor === 'eg' && p.x > 560, l = last[id];
  if (on && l) { if (p.x > l.x + 0.01) l.out = true; if (p.x < l.x - 0.01) { if (l.out && l.from < 560) turns[`${id} ${Math.round(p.x / 10) * 10}`] = (turns[`${id} ${Math.round(p.x / 10) * 10}`] ?? 0) + 1; l.out = false; } l.x = p.x; }
  else last[id] = { x: p.x, from: p.x, out: false };
} for (const id of Object.keys(last)) if (!here.has(id)) delete last[id]; };
for (const dayIndex of [1, 3, 5]) {
  gameStage.startDay({ dayIndex });
  for (const minute of [60, 150, 130, 120]) {
    jumpStage(minute); for (const id of Object.keys(last)) delete last[id];
    run(1, park);
    for (const who of PEOPLE) {
      watchStage({ who });
      run(1.5, park);
      let away = 0, far = 0;
      run(60, t => {
        park();
        const w = view?.watching;
        if (w?.who !== who) return;
        if (w.lost) { hidden++; words.add(w.lost); if (!SAYS.includes(w.lost)) odd.add(w.lost); } else shown++;
        // (a ride with a stop on the way is no door: the camera is along)
        away = w.lost && w.lost !== 'out' && w.lost !== 'wc' && !HOUSE[who]?.inCab ? away + 0.05 : 0;
        // in the queue for the cab is waiting, not lost: how long depends on
        // who else rides (19.8 s on the committed house with another seed),
        // so it has a limit of its own; behind a door and in no queue is lost
        const queued = CAB.queue.some(q => q.p === HOUSE[who]);
        if (queued) longest.queue = Math.max(longest.queue, away); else longest.door = Math.max(longest.door, away);
        if (away > (queued ? 45 : 14)) gone.push(`${who} ${w.lost} ${Math.round(env.time)} ${HOUSE[who]?.state}${queued ? ' queued' : ''}`);
        // in the cabin: the camera is with it
        const p = HOUSE[who], c = CH[who];
        if (p?.inCab && !(c?.visible && !c.off)) { rides++; const y = worldY(FLOORS[Math.round(CAB.pos)], 110); far = Math.abs(cam.x - LIFT_A) > 60 || Math.abs(cam.y - y) > 150 ? far + 0.05 : 0; }
        else if (!w.lost) { const at = c?.visible && !c.off ? c : p; const y = worldY(at === c ? 'og2' : p.floor, 110); far = Math.abs(cam.x - Math.max(60, Math.min(840, at.x))) > 120 || Math.abs(cam.y - y) > 90 ? far + 0.05 : 0; }
        else far = 0;
        if (far > 2.5) behind.push(`${who} ${w.lost ?? 'seen'} ${Math.round(env.time)}`);
      });
    }
    watchStage(null); run(1.5);
  }
}
const some = list => [...new Set(list)].slice(0, 12);

// the gala's hall between two stations: the evening is downstairs, the hub's
// scene lends the camera while the player looks round, and gets it back
gameStage.startDay({ dayIndex: 5 });
jumpStage(540);
gameStage.event('open', 'party_start', { pool: 'party', char: 'Dr. Wichtig' }); run(2);
gameStage.event('close', 'party_start');
gameStage.event('open', 'party_hub', { pool: 'party' }); run(3);
const hub = [cam.x, cam.y, cam.z], hubTime = env.time;
check('at the gala the house is the ground floor, and the hall can be looked round', () => {
  assert.deepEqual(stageHouse().map(f => f.floor), ['eg']);
  watchStage({ who: 'kevin' }); run(4);
  assert.equal(view?.watching?.who, 'kevin');
  assert.ok(Math.abs(cam.x - HOUSE.kevin.x) < 120, `${cam.x} ${HOUSE.kevin.x}`);
  const along = [cam.x, cam.z];
  watchStage({ auto: true }); run(30);
  assert.ok(Math.abs(cam.x - along[0]) > 2 || Math.abs(cam.z - along[1]) > 0.02, 'the tour stood still: the hub kept the camera');
  assert.ok(Math.abs(env.time - hubTime) < 1, `the evening's clock ran while the hub stood: ${hubTime} ${env.time}`);
});
check('back from looking round, the picture is the hub\'s again', () => {
  watchStage(null); run(4);
  assert.ok(Math.abs(cam.x - hub[0]) < 2 && Math.abs(cam.y - hub[1]) < 2 && Math.abs(cam.z - hub[2]) < 0.02, `${[cam.x, cam.y, cam.z]} ${hub}`);
});
gameStage.event('close', 'party_hub');
console.log(`  ${(hidden / 20 / 60).toFixed(1)} of ${((hidden + shown) / 20 / 60).toFixed(0)} minutes behind a door; the lines: ${[...words].join(', ')}; ${Math.round(rides / 20)} s in the cabin`);
console.log(`  longest behind a door: ${longest.door.toFixed(1)} s in no queue, ${longest.queue.toFixed(1)} s in the queue for the cab`);
check('nobody who is followed stays behind a lift\'s or the stairs\' door', () => assert.deepEqual(some(gone), []));
check('the camera is with them, in the cabin as on the floor', () => assert.deepEqual(some(behind), []));
check('rides were seen at all', () => assert.ok(rides > 40, `${rides}`));
check('every line there is has its words in the game', () => assert.deepEqual([...odd], []));
check('nobody walks out onto the car park and turns round at its edge', () => assert.deepEqual(Object.entries(turns).filter(([k]) => +k.split(' ')[1] > 850), []));
console.log('  turned round out there:', JSON.stringify(turns));

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
