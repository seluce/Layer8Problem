// The film of a day and of a week (src/film.js), through the game's own entry
// and without a browser: what is shown is what was played, every cut is on the
// bar, the camera stays with its scene, the cast stands on free floor, and
// wherever the film is left the evening comes.
// node tools/bench/film.test.mjs   (exit code 1 on a failure; five processes
// side by side, parts.mjs)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';
import { partsOf } from './parts.mjs';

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
const { CAST_AT, CAST_BARS, CAST_HOLDS, CAST_POSES, FILM, FILM_BAR, FILM_EDGE, SLOW, filmBars, filmPush, filmShots } = await import('../../src/film.js');
const { cam, fade, frame: edges, out, pip, view } = await import('../../src/render/live.js');
const { director } = await import('../../src/render/camera.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { floorOfY, worldY } = await import('../../src/sim/places.js');
const { marksOn } = await import('../../src/traces/marks.js');
const { STANDING, reactState } = await import('../../src/sim/reactions.js');
const { CH, W, vals } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { THEME_PEOPLE } = await import('../../src/sim/theme-left.js');
const { GALA, GALA_SPOTS, startGala } = await import('../../src/sim/gala.js');
const { WAYS, blocksOn, inBlock } = await import('../../src/sim/ways.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };

const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { mountStage(el()); playStage(true); } });
const scene = (id, pool, k, minute, pick = null, next = null) => ({ id, minute, pick, next, step: k === 'fail' ? 'fail' : 'answer', open: { pool, char: null, loc: null }, info: { index: k, m: 5, l: 0, a: 0, b: 0, rep: null, loot: false, item: null } });
const START = { dayIndex: 3, answers: [], storyFlags: {}, seen: [], mood: null, run: 'day1', month: 3 };
const day = (...picks) => ({ start: START, scenes: [scene('cof_sugar_1', 'coffee', 0, 500), scene('srv_awkward_1', 'server', 2, 565), scene('boss_fire', 'bossfights', 0, 785), scene('boss_excavator_1', 'bossfights', 0, 890)].map(s => ({ ...s, pick: picks.includes(s.id) ? 'good' : null })) });
const BOTH = ['srv_awkward_1', 'boss_excavator_1'];
const step = () => { now += 20; frame(now); };
/** Plays a film and writes down every frame of it; `leave` skips it there. */
function play(d, { leave = null, tail = 30, each = noop } = {}) {
  const log = [], told = [];
  gameStage.startDay(START); step();
  playFilm(d.days ? d : { days: [d] }, info => { told.push({ ...info, at: now }); if (info.kind === 'ready') rollFilm(); });
  for (let i = 0; i < 3500 && !told.some(x => x.kind === 'end'); i++) {
    step();
    log.push({ at: now, dark: fade.v >= 1, x: cam.x, y: cam.y, z: cam.z, shot: told.findLast(x => x.kind !== 'ready')?.kind ?? null, id: SCENE.id, day: FILM.n, minute: stageMinute(), near: cam.z * filmPush() });
    each(log.at(-1));
    if (leave && leave(told, i)) { skipFilm(); break; }
  }
  for (let i = 0; i < tail; i++) step();
  return { log, told, roll: told.find(x => x.kind === 'ready')?.at };
}

await part('a day', () => {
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
  const shots = filmShots({ days: [day('boss_fire')] });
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
  playFilm({ days: [day(...BOTH)] }, info => { if (info.kind === 'ready') rollFilm(); if (info.kind === 'scene') heights.add('scene'); });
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
});

// ------------------------------------------------------------ the week
const NAMES = { Chantal: -95, 'Dr. Wichtig': -34, Markus: -12, 'Frau Elster': 8, Egon: 31, Kevin: 72, Gabi: 95 };
const WEEK = [
  [scene('cof_sugar_1', 'coffee', 0, 500, 'okay'), scene('cof_empty_1', 'coffee', 0, 700, null, 'path_empty_note')],
  [scene('boss_printer_rage', 'bossfights', 1, 640, 'bad')],
  [scene('cof_descaling_1', 'coffee', 0, 505), scene('boss_excavator_1', 'bossfights', 0, 890, 'bad')],
  [scene('sq_cake_1', 'sidequests', 0, 530, 'good')],
  [scene('boss_flood', 'bossfights', 1, 660, 'bad'), scene('sq_bday_1', 'sidequests', 0, 900)]
];
WEEK[2][1].slow = true;
/** The week as the game hands it over: every day as it began, with what had
 *  been answered before it. */
const HELPED = ['Kevin', 'Egon', 'Chantal'];
function week({ lost = false, gala = false, pages = 2 } = {}) {
  const days = (lost ? WEEK.slice(0, 3) : WEEK).map((scenes, n) => {
    const before = WEEK.slice(0, n).flatMap((d, on) => d.map(s => ({ id: s.id, k: s.info.index, ago: n - on })));
    return { scenes, values: { l: 0, a: 10 * n, b: 0, tickets: n }, start: { ...START, dayIndex: n + 1, run: 'week7', answers: before, seen: before.map(x => x.id), storyFlags: n ? { path_empty_note: 1 } : {} } };
  });
  if (gala) days.push({ ...days.at(-1), gala: true, scenes: [{ ...scene('party_start', 'party', 0, 1021), open: { pool: 'party', char: null, loc: null } }] });
  const cast = lost ? [] : [...Object.entries(NAMES).map(([name, like]) => ({ name, like })), { name: null, like: 0 }];
  // those who did him a favour, one of whom cannot stand him any more
  for (const who of cast) if (HELPED.includes(who.name)) who.helped = true;
  return { days, week: { lost, cast, pages: lost ? 1 : pages } };
}
const shown = () => Object.keys(CAST_AT).filter(id => HOUSE[id]?.visible || CH[id]?.visible);
const cutsOf = (told, roll) => told.slice(1).map(x => (x.at - roll) / 1000 / FILM_BAR);

await part('a week', () => {
check('A week is a moment of every day, the cast and the credits, all of it on the bar', () => {
  const { log, told, roll } = play(week());
  assert.deepEqual(told.map(x => x.kind), ['ready', 'title', 'scene', 'scene', 'slow', 'scene', 'scene', ...Array(8).fill('cast'), 'credits', 'credits', 'end']);
  assert.equal(told[0].bars, 25);
  // name, role and standing are some forty letters: two seconds to read them
  assert.ok(CAST_BARS * FILM_BAR >= 2, `the cast has ${(CAST_BARS * FILM_BAR).toFixed(1)} seconds each`);
  assert.deepEqual(told.filter(x => x.id).map(x => x.id), ['cof_sugar_1', 'boss_printer_rage', 'boss_excavator_1', 'sq_cake_1', 'boss_flood']);
  cutsOf(told, roll).forEach((bar, i) => { const due = [0, 2, 4, 6, 9, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 23, 25][i]; assert.ok(Math.abs(bar - due) < 0.03, `${told[i + 1].kind} begins at bar ${bar.toFixed(2)} instead of ${due}`); });
  // another day: its words on the cut, its picture with the next beat
  for (const x of told.filter((y, i) => ['scene', 'slow'].includes(y.kind) || (y.kind !== told[i - 1]?.kind && ['cast', 'credits'].includes(y.kind)))) {
    const from = log.filter(f => f.at >= x.at && f.at < x.at + FILM_BAR * 1000 / 2), lit = from.findIndex(f => !f.dark) * 20 / 1000 / FILM_BAR;
    assert.ok(lit > 0.2 && lit < 0.28, `"${x.id ?? x.kind}" is dark for ${lit.toFixed(2)} bars`);
    assert.ok(from.slice(from.findIndex(f => !f.dark)).every(f => !f.dark), `"${x.id ?? x.kind}" flickers`);
  }
  // the words stand before the house goes to work, which takes half a second
  told.filter(x => x.id).slice(1).forEach((x, n) => { const i = log.findIndex(f => f.at === x.at); assert.deepEqual([log[i].day, log[i + 1].day], [n, n + 1], `the words to "${x.id}" wait for the house`); });
  for (const x of told.filter((y, i) => y.kind === 'cast' && told[i - 1].kind === 'cast')) assert.ok(!log.find(f => f.at === x.at).dark, 'a cut in the dark within the cast');
});

check('Whoever helped has a page of the credits, and the house goes on going dark beside it', () => {
  const { told, log } = play(week({ pages: 3 }));
  assert.equal(told[0].bars, 27);
  const credits = told.filter(x => x.kind === 'credits'); assert.deepEqual(credits.map(x => x.page), [0, 1, 2]);
  const z = credits.map(x => log.find(f => f.at > x.at + 1500 && !f.dark)?.z); assert.ok(z.every(Boolean) && z[0] > z[1] && z[1] > z[2], `the picture jumps between the pages: ${z}`);
});

check('Every day of the week is the one it was, with what stood there from before', () => {
  const days = {};
  play(week(), { each: f => { if ((f.shot === 'scene' || f.shot === 'slow') && !f.dark && !days[f.id]) days[f.id] = { minute: f.minute, floor: floorOfY(f.y), old: marksOn().filter(m => !m.live && m.thing).map(m => m.flag), index: FILM.n, aggro: vals.a }; } });
  const first = { cof_sugar_1: 500, boss_printer_rage: 640, boss_excavator_1: 890, sq_cake_1: 530, boss_flood: 660 };
  Object.entries(first).forEach(([id, minute], n) => {
    assert.equal(days[id].index, n, `${id} is played on day ${days[id].index + 1}`);
    assert.ok(Math.abs(days[id].minute - minute) <= 6, `${id} is played at ${days[id].minute}`);
    assert.equal(days[id].aggro, 10 * n, `${id}: he is as angry as on another day`);
  });
  assert.ok(!days.cof_sugar_1.old.includes('path_empty_note'), 'Monday has what Monday was yet to bring');
  for (const id of ['boss_printer_rage', 'sq_cake_1']) assert.ok(days[id].old.includes('path_empty_note'), `${id}: what Monday left is gone`);
});

check('The worst of the week goes in slow motion, and a still does not move', () => {
  const speed = { scene: [], slow: [], cast: [], halt: [], credits: [] };
  let was = null;
  const each = f => { const c = reactState.clock; if (was && was.shot === f.shot && !f.dark && !was.dark && speed[f.shot]) speed[f.shot].push((c - was.c) / 0.02); was = { ...f, c }; };
  play(week(), { each }); was = null; play(week({ lost: true }), { each });
  const mean = list => list.reduce((x, y) => x + y, 0) / list.length;
  assert.ok(Math.abs(mean(speed.scene) - 1) < 0.05, `a scene goes at ${mean(speed.scene).toFixed(2)}`);
  assert.ok(Math.abs(mean(speed.slow) - SLOW) < 0.03, `slow motion goes at ${mean(speed.slow).toFixed(2)}`);
  assert.ok(speed.cast.length && speed.cast.every(x => x === 0) && speed.halt.length && speed.halt.every(x => x === 0), 'the house goes on behind a still');
  assert.ok(Math.abs(mean(speed.credits) - 1) < 0.05, 'the house stands still beside the credits');
});

});

await part('what the days have', () => {
check('He sits at his desk in the light from the first answer on, and the desk is the one he has now', () => {
  const RING = id => scene(id, 'calls', 0, 480, 'good');
  gameStage.startDay(START); step();
  gameStage.values({ hideTickets: true, items: ['golden_stapler'], found: { board: true }, rep: { Egon: 80 } });
  for (const [what, scenes] of [['the first answer', [RING('call_puschel')]], ['after a coffee', [scene('cof_sugar_1', 'coffee', 0, 480), { ...RING('call_puschel'), minute: 495 }]]]) {
    let all = 0, dark = 0; const desk = new Set();
    playFilm({ days: [{ start: START, scenes }] }, info => { if (info.kind === 'ready') rollFilm(); if (info.kind === 'end') all = -all; });
    for (let i = 0; i < 1200 && all >= 0; i++) { step(); if (SCENE.id === 'call_puschel' && fade.v < 1) { all++; if (!W.lights.it || !W.muellerPC) dark++; desk.add(JSON.stringify([W.hideTickets, W.items.golden_stapler, W.found.board, STANDING.egon])); } }
    assert.ok(all < -100, `${what}: seen in ${-all} pictures`);
    assert.equal(dark, 0, `${what}: ${dark} pictures of a dark room`);
    assert.deepEqual([...desk], ['[true,true,true,80]'], `${what}: the desk of somebody else`);
  }
  // what he has found by Friday did not stand there on Monday
  const had = [];
  play(week(), { each: f => { if (f.shot === 'scene' && !f.dark) had[f.day] ??= [W.items.golden_stapler, W.hideTickets]; } });
  assert.deepEqual([had[0], had[4]], [[false, true], [true, true]]);
});

check('The corner of a call is gone with the call', () => {
  // over a still, whose clock stands: the last answer of a week that was lost
  const reel = week({ lost: true });
  reel.days[2].scenes = [{ ...scene('call_puschel', 'calls', 0, 890, 'bad'), slow: true }];
  let during = 0; const after = [];
  play(reel, { each: f => { if (f.shot === 'slow' && !f.dark) during = Math.max(during, pip.a); if (f.shot === 'credits' && !f.dark) after.push(pip.a); } });
  assert.ok(during > 0.9, 'whoever rings was never in the picture');
  assert.ok(after.length && Math.max(...after) === 0, `the corner stands over the credits at ${Math.max(...after)}`);
});

check('After a gala the days of the film have their own furniture again', () => {
  gameStage.startDay(START); jumpStage(600); startGala(1025); step();
  assert.ok(WAYS.gala, 'the gala did not dress the ground floor');
  const seen = new Set();
  play(week(), { each: f => { if (f.shot === 'scene' && !f.dark) seen.add(WAYS.gala); } });
  assert.deepEqual([...seen], [false]);
});
});

await part('the cast', () => {
check('The cast stands apart from the house, each once, and the house gets everybody back', () => {
  for (const gala of [false, true]) {
    const seen = [], blend = new Set(), { globalCompositeOperation: kept } = ctx;
    Object.defineProperty(ctx, 'globalCompositeOperation', { configurable: true, get: () => 'source-over', set: v => { if (FILM.on && FILM.grey) blend.add(v); } });
    let after = null, lent = null;
    try {
      play(week({ gala }), { each: f => {
        if (f.shot === 'cast' && !f.dark) {
          const c = FILM.who; if (seen.at(-1)?.id !== c.id) seen.push({ id: c.id, c: { ...c }, x: f.x, y: f.y });
          lent ??= FILM.hidden.filter(([, visible]) => visible).map(([x]) => x.id); assert.deepEqual(shown(), [], 'somebody of the cast stands there twice'); assert.equal(GALA.on, gala, 'the cast stands on the wrong evening');
        }
        if (f.shot === 'credits' && !f.dark) after ??= shown();
      } });
    } finally { Object.defineProperty(ctx, 'globalCompositeOperation', { configurable: true, writable: true, value: kept }); }
    assert.deepEqual(seen.map(x => x.id), ['chantal', 'wichtig', 'markus', 'elster', 'egon', 'kevin', 'gabi', 'mueller'], 'not in the order they were handed over');
    assert.ok(blend.has('saturation'), 'the picture behind them is not grey');
    // after the gala the film goes back to the afternoon, where others are in
    assert.ok(lent.length > 1 && after.includes('mueller'), 'nobody was in the house');
    if (!gala) assert.deepEqual(lent.filter(id => !after.includes(id)), [], 'somebody of the cast is still gone');
    for (const { id, c, x, y } of seen) {
      const at = gala ? ['eg', ...GALA_SPOTS[id]] : CAST_AT[id];
      assert.deepEqual([c.floor, c.x, c.y, c.sit], [at[0], at[1], at[2], false], `${id} stands elsewhere`);
      // to the left of their name, all of them at the same place in the picture
      assert.ok(Math.abs(x - c.x - 28) <= 1 && Math.abs(y - worldY(c.floor, c.y - 19)) < 1, `${id} is not beside their name`);
      const does = CAST_POSES.find(p => (NAMES[Object.keys(NAMES).find(n => ({ Chantal: 'chantal', 'Dr. Wichtig': 'wichtig', Markus: 'markus', 'Frau Elster': 'elster', Egon: 'egon', Kevin: 'kevin', Gabi: 'gabi' })[n] === id)] ?? 0) >= p.min);
      const holds = ['kevin', 'egon'].includes(id) ? CAST_HOLDS[id] : null;
      assert.deepEqual([c.pose, c.prop], [holds ? 'raise' : does.pose, holds], `${id} does not do what they think`);
      assert.equal(c.dir, does.away ? -1 : 1, `${id} turns the wrong way`);
    }
  }
  // on an ordinary evening their places are free floor
  gameStage.startDay(START);
  for (const [id, [floor, x, y]] of Object.entries(CAST_AT)) assert.ok(!blocksOn(floor).some(b => inBlock(b, x, y)), `${id} stands in the furniture`);
});

check('The visitors of a theme week are not in a picture they have left hours ago', () => {
  // Friday's moment is from before their chat, and a still steps nobody: they stood behind Gabi
  const theme = { id: 'visit', telling: 0, cast: ['thermos', 'ladder', 'rule', 'cuff'], guest: 'rule', audit: [] }, w = week();
  for (const d of w.days) d.start.theme = theme;
  w.days[4].scenes = [scene('boss_flood', 'bossfights', 1, 560, 'bad'), scene('sq_visit_end_1', 'sidequests', 0, 700)];
  const there = { scene: 0, cast: 0, n: 0 };
  play(w, { each: f => { if (f.dark) return; const n = Object.keys(THEME_PEOPLE).length; if (f.shot === 'cast') { there.n++; there.cast += n; } else if (f.day === 4 && f.minute < 700) there.scene = Math.max(there.scene, n); } });
  assert.ok(there.scene === 4 && there.n > 100, `${JSON.stringify(there)}: nobody waited there on that Friday`);
  assert.equal(there.cast, 0, 'they wait there still');
});

check('A lost week halts at its last answer, and he has gone', () => {
  const still = new Set(); let there = null;
  const { told, roll } = play(week({ lost: true }), { each: f => { if (f.shot === 'halt') still.add(`${f.x.toFixed(1)} ${f.id}`); if (f.shot === 'credits' && !f.dark) there = shown().includes('mueller') || there; } });
  assert.deepEqual(told.map(x => x.kind), ['ready', 'title', 'scene', 'scene', 'slow', 'halt', 'credits', 'end']);
  cutsOf(told, roll).forEach((bar, i) => assert.ok(Math.abs(bar - [0, 2, 4, 6, 9, 10, 13][i]) < 0.03, `${told[i + 1].kind} begins at bar ${bar.toFixed(2)}`));
  assert.equal([...still][0].split(' ')[1], 'boss_excavator_1', 'the still is of another scene');
  assert.ok(!there && !shown().includes('mueller'), 'he still sits there');
  gameStage.startDay(START); step(); step();
  assert.ok(!FILM.gone, 'he is gone from the next day as well');
  // whoever got through sits at his desk, in the light
  let desk = 0, all = 0;
  play(week(), { each: f => { if (f.shot === 'credits' && !f.dark) { all++; if (CH.mueller.visible && Math.abs(CH.mueller.x - 690) < 8) desk++; } } });
  assert.ok(desk / all > 0.9, `he sits there in ${desk} of ${all} pictures`);
});

check('Beside the credits a floor goes dark on every beat, first those in the picture', () => {
  const dark = [];
  play(week(), { each: f => { if (f.shot === 'credits' && !f.dark) dark.push(FILM.dark); } });
  assert.ok(dark[0] <= 0.2 && dark.every((d, i) => !i || d >= dark[i - 1]), 'the lights come on again');
  assert.deepEqual(FILM.order.slice(0, 3), ['og3', 'og1', 'og2']);
  assert.deepEqual([...FILM.order].sort(), ['eg', 'og1', 'og2', 'og3', 'og4', 'og5', 'ug']);
  assert.ok(FILM.dark > 1, 'a floor is lit in the end');
});

});

await part('left early', () => {
check('A week left at any place ends in the same evening', () => {
  const state = () => JSON.stringify([marksOn().filter(m => m.live && m.thing).map(m => m.flag).sort(), shown().includes('mueller'), FILM.gone]);
  for (const lost of [false, true]) {
    play(week({ lost })); const whole = state();
    const at = (kind, n = 1) => told => told.filter(x => x.kind === kind).length >= n;
    for (const [where, leave] of [['in the title', at('title')], ['in the first scene', at('scene')], ['in the slow one', at('slow')], ...(lost ? [['in the still', at('halt')]] : [['in the cast', at('cast', 3)], ['on the last page', at('credits', 2)]])]) {
      const { told } = play(week({ lost }), { leave });
      assert.equal(told.filter(x => x.kind === 'end').length, 1, `${where}: the end is told more than once`);
      assert.equal(state(), whole, `${where}: the house is another`);
      assert.ok(!FILM.on && FILM.over && !FILM.hidden && fade.v < 1 && cam.z < 0.4, `${where}: the house is not seen from afar`);
      assert.equal(FILM.n, lost ? 2 : 4, `${where}: it is day ${FILM.n + 1}`);
    }
  }
  play(week({ gala: true }), { leave: told => told.filter(x => x.kind === 'cast').length > 2 });
  assert.ok(!GALA.on && FILM.n === 4 && stageMinute() < 1020, 'left in the hall, the film ends in it');
});

});

failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nAll good.');
process.exit(failures ? 1 : 0);
