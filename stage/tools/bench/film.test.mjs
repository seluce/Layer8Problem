// The day's film (src/film.js), through the game's own entry and without a
// browser: what is shown is the day that was played, every cut is on the bar,
// the camera stays with its scene, and wherever it is left the evening comes.
// node tools/bench/film.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

let a = 7 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const rects = [], ctx = fakeContext({ fillRect(x, y, w, h) { if (rects.on) rects.push([x, y, w, h, this.fillStyle]); } });
const el = () => ({ width: 1280, height: 720, clientWidth: 1280, clientHeight: 720, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 1280, height: 720 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;
// the film goes by the wall clock; here that is the frames'
performance.now = () => now;

const { gameStage, jumpStage, mountStage, playFilm, playStage, rollFilm, skipFilm, stageMinute, stagePlays } = await import('../../src/embed.js');
const { FILM, FILM_BAR, FILM_EDGE, filmBars, filmPush, filmShots } = await import('../../src/film.js');
const { cam, fade, frame: edges, out, view } = await import('../../src/render/live.js');
const { director } = await import('../../src/render/camera.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { floorOfY, worldY } = await import('../../src/sim/places.js');
const { marksOn } = await import('../../src/traces/marks.js');

let failures = 0;
const only = process.argv[2] ? new RegExp(process.argv[2]) : null;
const check = (name, f) => { if (only && !only.test(name)) return; try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };

mountStage(el()); playStage(true);
const scene = (id, pool, k, minute, pick = null, next = null) => ({ id, minute, pick, next, step: k === 'fail' ? 'fail' : 'answer', open: { pool, char: null, loc: null }, info: { index: k, m: 5, l: 0, a: 0, b: 0, rep: null, loot: false, item: null } });
const START = { dayIndex: 3, answers: [], storyFlags: {}, seen: [], mood: null, run: 'day1', month: 3 };
const day = (...picks) => ({ start: START, scenes: [scene('cof_sugar_1', 'coffee', 0, 500), scene('srv_awkward_1', 'server', 2, 565), scene('boss_fire', 'bossfights', 0, 785), scene('boss_excavator_1', 'bossfights', 0, 890)].map(s => ({ ...s, pick: picks.includes(s.id) ? 'good' : null })) });
const BOTH = ['srv_awkward_1', 'boss_excavator_1'];
const step = () => { now += 20; frame(now); };
/** Plays a film and writes down every frame of it; `leave` skips it there. */
function play(d, { leave = null, tail = 30, each = noop } = {}) {
  const log = [], told = [];
  gameStage.startDay(START); step();
  playFilm(d, info => { told.push({ ...info, at: now }); if (info.kind === 'ready') rollFilm(); });
  for (let i = 0; i < 1500 && !told.some(x => x.kind === 'end'); i++) {
    step();
    log.push({ at: now, dark: fade.v >= 1, x: cam.x, y: cam.y, z: cam.z, shot: told.findLast(x => x.kind !== 'ready')?.kind ?? null, id: SCENE.id, minute: stageMinute(), near: cam.z * filmPush() });
    each(log.at(-1));
    if (leave && leave(told, i)) { skipFilm(); break; }
  }
  for (let i = 0; i < tail; i++) step();
  return { log, told, roll: told.find(x => x.kind === 'ready')?.at };
}

check('A film is cut to the bar, and the dark falls just before a cut', () => {
  const { log, told, roll } = play(day(...BOTH));
  assert.deepEqual(told.map(x => x.kind), ['ready', 'title', 'scene', 'scene', 'left', 'end']);
  assert.deepEqual(told.filter(x => x.kind === 'scene').map(x => x.id), BOTH, 'other scenes than those picked');
  assert.equal(told[0].bars, 6.5);
  const cuts = told.slice(1).map(x => (x.at - roll) / 1000 / FILM_BAR);
  [0, 1, 2.5, 4.5, 6.5].forEach((bar, i) => assert.ok(Math.abs(cuts[i] - bar) < 0.03, `${told[i + 1].kind} begins at bar ${cuts[i].toFixed(2)} instead of ${bar}`));
  for (const x of told.slice(2, -1)) {
    const before = log.filter(f => f.at < x.at && f.at >= x.at - FILM_BAR * 1000 / 8 + 40);
    assert.ok(before.length > 5 && before.every(f => f.dark), `the work before "${x.kind}" is seen`);
    assert.ok(!log.find(f => f.at === x.at).dark, `"${x.kind}" begins in the dark`);
  }
  const seen = log.filter(f => f.shot === 'scene' && !f.dark);
  assert.ok(seen.filter((f, i) => i && f.near === seen[i - 1].near).length < 4, 'the picture stands still in between: the film goes at half the pictures');
  // over the noon the house has five hours to go, and that takes a quarter
  const night = kind => { const x = told.findLast(y => y.kind === kind); return log.filter(f => f.dark && f.at < x.at && f.at > x.at - 1000).length; };
  assert.ok(night('scene') > 24, `the house has five hours to go in ${night('scene') * 20} ms`);
  assert.ok(night('left') < 16, 'the dark is long where the way is short');
  const lit = log.filter(f => f.dark && f.at > roll).length;
  assert.ok(lit <= 4 * 14, `${lit} frames of the film are dark`);
});

check('Every scene is seen at its minute, and the camera stays with it', () => {
  // somebody's day grows loud on another floor, which takes the camera on any other day
  const { log, told } = play(day(...BOTH), { each: f => { if (f.shot === 'scene') director.offer(90, 3, '', 'kevin'); } });
  told.filter(x => x.kind === 'scene').forEach((x, i, all) => {
    const until = (all[i + 1] ?? told.find(y => y.kind === 'left')).at, seen = log.filter(f => f.at >= x.at && f.at < until && !f.dark);
    const minute = day().scenes.find(s => s.id === x.id).minute;
    assert.ok(seen.every(f => f.id === x.id), `${x.id} is shut while it is on the screen`);
    assert.ok(Math.abs(seen[0].minute - minute) <= 6, `${x.id} is played at ${seen[0].minute} instead of ${minute}`);
    const floors = new Set(seen.map(f => floorOfY(f.y))), xs = seen.map(f => f.x);
    assert.equal(floors.size, 1, `${x.id}: the camera leaves the floor`);
    assert.ok(Math.max(...xs) - Math.min(...xs) < 60, `${x.id}: the camera wanders ${Math.round(Math.max(...xs) - Math.min(...xs))} pixels off`);
    assert.ok(seen.at(-1).near > seen[0].near * 1.05, `${x.id}: the picture does not come nearer (${seen[0].near.toFixed(2)} to ${seen.at(-1).near.toFixed(2)})`);
  });
});

check('What is left is a thing of the day, and its scene is named', () => {
  const { told } = play(day(...BOTH));
  const left = told.find(x => x.kind === 'left');
  assert.equal(left.id, 'boss_fire', 'not the one trace that neither scene has shown');
  assert.ok(marksOn().some(m => m.live && m.thing), 'nothing stands in the house in the evening');
  assert.ok(!SCENE.id, 'the last scene still stands in the evening');
  // a line of the week's flags: the follow-up the answer names
  const note = { start: START, scenes: [scene('srv_awkward_1', 'server', 2, 565, 'good'), scene('cof_empty_1', 'coffee', 0, 700, null, 'path_empty_note')] };
  assert.equal(play(note).told.find(x => x.kind === 'left').id, 'cof_empty_1', 'a thing a later day will come back to has no scene');
  // the same day without its two emergencies leaves nothing behind
  const calm = day('srv_awkward_1'); calm.scenes = calm.scenes.slice(1, 2);
  assert.equal(play(calm).told.find(x => x.kind === 'left').id, null);
  assert.ok(!marksOn().some(m => m.live && m.thing && !m.keeps && /boss/.test(m.flag)), 'a trace of a scene that was never played');
  // what stood there in the morning already is no picture of this day
  const older = play({ ...calm, start: { ...START, storyFlags: { path_empty_note: 1 } } });
  assert.ok(marksOn().some(m => !m.live && m.thing && m.at && m.flag === 'path_empty_note'), 'the older thing does not stand, so nothing was checked');
  assert.equal(older.told.find(x => x.kind === 'left').id, null, 'an older thing was put down to a scene of today');
});

check('One scene alone has more time, and the film is shorter', () => {
  const shots = filmShots(day('boss_fire').scenes);
  assert.deepEqual(shots.map(s => [s.kind, s.bars]), [['title', 1], ['scene', 2.5], ['left', 2]]);
  assert.equal(shots[1].scene.id, 'boss_fire');
  assert.equal(filmBars(shots), 5.5);
});

check('The lights go out floor by floor, and the IT room stays lit', () => {
  play(day(...BOTH));
  rects.length = 0; rects.on = true; step(); rects.on = false;
  const v = view(), dark = rects.filter(r => String(r[4]).startsWith('rgba(6,8,18,0.8')).map(([x, y, w, h]) => ({ x: v.x0 + x / v.s, y: v.y0 + y / v.s, w: w / v.s, h: h / v.s }));
  assert.equal(dark.length, 7, `${dark.length} floors are dark`);
  const covered = (x, y) => dark.some(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  for (const f of ['og5', 'og4', 'og3', 'og1', 'eg', 'ug']) assert.ok(covered(450, worldY(f, 100)) && covered(880, worldY(f, 100)), `${f} is lit`);
  assert.ok(covered(150, worldY('og2', 100)), 'the kitchen is lit');
  assert.ok(!covered(700, worldY('og2', 100)), 'Müller\'s light is out as well');
  assert.ok(v.y0 < worldY('og3', 60) && v.y0 + v.vh > worldY('og1', 60), 'the house is not in the picture');
});

check('Left at any place it is evening, once, and with everything the day has left', () => {
  const marks = () => marksOn().filter(m => m.live && m.thing).map(m => m.flag).sort();
  play(day(...BOTH)); const whole = marks();
  assert.ok(whole.length, 'the day leaves nothing');
  const at = kind => told => told.some(x => x.kind === kind);
  for (const [where, leave] of [['before the first picture', () => true], ['in the title', at('title')], ['in a scene', at('scene')], ['in the dark', told => at('scene')(told) && fade.v >= 1], ['at the end', at('left')]]) {
    const { told } = play(day(...BOTH), { leave });
    assert.equal(told.filter(x => x.kind === 'end').length, 1, `${where}: the end is told ${told.filter(x => x.kind === 'end').length} times`);
    assert.deepEqual(marks(), whole, `${where}: the house is another`);
    assert.ok(stageMinute() >= 990, `${where}: it is ${stageMinute()}`);
    assert.ok(!FILM.on && FILM.over && fade.v < 1 && cam.z < 0.4, `${where}: the house is not seen from afar`);
    skipFilm(); assert.equal(told.filter(x => x.kind === 'end').length, 1);
  }
});

check('The bars leave a scene room, and the next day has nothing of the film', () => {
  const heights = new Set();
  gameStage.startDay(START); step();
  playFilm(day(...BOTH), info => { if (info.kind === 'ready') rollFilm(); if (info.kind === 'scene') heights.add('scene'); });
  while (!heights.has('scene')) step();
  step();
  assert.ok(Math.abs(edges.top - FILM_EDGE.bar * out.height) < 1 && Math.abs(edges.bottom - (FILM_EDGE.bar + FILM_EDGE.caption) * out.height) < 1, 'the scene lies under the bars');
  skipFilm();
  gameStage.startDay(START); for (let i = 0; i < 40; i++) step();
  assert.ok(!FILM.on && !FILM.over && FILM.dark === null, 'the new day is dark');
  assert.ok(cam.z > 0.4, 'the camera still stands far off');
  gameStage.event('open', 'boss_fire', { pool: 'bossfights' }); jumpStage(0);
  for (let i = 0; i < 40; i++) step();
  assert.equal(SCENE.id, 'boss_fire');
  assert.ok(director.staged && cam.z > 0.6, 'the scene of the new day has no camera');
});

check('What is acted out is known by the answer', () => {
  assert.equal(stagePlays('boss_fire', 0), 2);
  assert.equal(stagePlays('nobody_knows', 0), 0);
});

console.log(failures ? `\n${failures} FAILED` : '\nAll good.');
process.exit(failures ? 1 : 0);
