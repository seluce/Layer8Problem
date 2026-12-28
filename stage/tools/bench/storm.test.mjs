// The thunderstorm (src/sim/storm.js, src/sim/shelter.js, src/render/storm.js),
// through the game's own entry: on which days it comes and never against the
// morning's words, its course, that nobody is flashed at, the one strike and
// the dark after it, what the house does, and what a flash costs a picture.
// Five parts, each a process of its own (parts.mjs).
// node tools/bench/storm.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { partsOf } from './parts.mjs';

let a = +(process.env.DICE ?? 9) >>> 0, draws = 0;   // DICE=<n> plays it with other dice
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const colours = new Set();
const el = () => {
  const e = { width: 640, height: 360, clientWidth: 640, style: {}, calls: { rect: 0, clear: 0, image: 0 }, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, appendChild: noop, dataset: {} };
  const ctx = fakeContext({ fillRect() { e.calls.rect++; colours.add(ctx.fillStyle); }, clearRect: () => { e.calls.clear++; }, drawImage: () => { e.calls.image++; } });
  ctx.canvas = e; e.getContext = () => ctx;
  return e;
};
let raf = noop, now = 0, calm = false;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.matchMedia = globalThis.window.matchMedia = () => ({ get matches() { return calm; }, addEventListener: noop });
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { raf = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { env, CH, W } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { FLOORS, PLACES, drawnRooms, placeNamed } = await import('../../src/sim/places.js');
const Wx = await import('../../src/sim/weather.js');
const S = await import('../../src/sim/storm.js');
const H = await import('../../src/sim/shelter.js');
const B = await import('../../src/sim/broken.js');
const R = await import('../../src/render/storm.js');
const Rooms = await import('../../src/art/rooms.js');
const { house, GLASS } = await import('../../src/art/building.js');
const { hooks } = await import('../../src/core/hooks.js');
const { freshState } = await import('../../src/core/fresh.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { doingOf, keptAt } = await import('../../src/sim/lives.js');
const { MOMENTS } = await import('../../src/sim/moments.js');
const { houseLampOn } = await import('../../src/render/house.js');
const { cam, lampOn, lightsNow } = await import('../../src/render/live.js');
const { idle } = await import('../../src/stage.js');
const { director } = await import('../../src/render/camera.js');
const { SKY_SOUNDS } = await import('../../../src/engine/engine_audio.js');
const E = await import('../../src/embed.js');
const { STORM, OUTAGE } = S, { WEATHER } = Wx;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const RAINY = 'mood_normal_1', QUIET = { answers: [], storyFlags: {}, seen: [] };
const start = (o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: 1, ...QUIET, mood: RAINY, run: 1, month: 7, ...o }); };
/** The first day from `from` on with a storm, and one that strikes or does not. */
const dayWith = (strikes = null, month = 7, from = 1, mood = RAINY) => {
  for (let run = from; run < from + 900; run++) for (let d = 1; d <= 5; d++) { start({ run, dayIndex: d, month, mood }); if (STORM.from !== null && (strikes === null || STORM.strikes === strikes)) return { run, dayIndex: d, month, mood }; }
  throw new Error('no such day');
};
/** Seconds of the page in frames, and what `each` sees after every one; true ends it. */
const play = (secs, each = noop) => { for (let i = 0; i < Math.round(secs * 25); i++) { now += 40; raf(now); if (each() === true) return; } };
/** Into the day, with everybody in it: to the middle of its storm, or to minute `at` counted from its beginning. */
const into = (day, o = {}, at = null) => { start({ ...day, ...o }); E.jumpStage((at === null ? mid() : STORM.from + at) - E.stageMinute()); const rests = () => idle() && Math.abs(cam.z - E.STAGE_HOME.z) < 0.01; play(1); play(12, rests); assert.ok(rests(), 'the picture does not rest'); };
const mid = () => Math.round((STORM.from + STORM.until) / 2);
const heard = []; E.onStageSound(n => heard.push(n));
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });
const seen = (secs, o = {}) => { const l = []; let last = null; play(secs, () => { if (STORM.flash && STORM.flash !== last) { last = STORM.flash; l.push({ ...last, t: STORM.clock, near: STORM.near, scene: !!SCENE.id }); } o.each?.(); }); return l; };
let strikeDay = null, calmDay = null;
const days = () => { strikeDay = dayWith(true); calmDay = dayWith(false); };

await part('When it comes', () => {
days();
const plan = (o, runs = 120) => { const l = []; for (let run = 1; run <= runs; run++) for (let d = 1; d <= 5; d++) { start({ run, dayIndex: d, ...o }); l.push([WEATHER.now, STORM.from, STORM.until, STORM.strikes]); } return l; };
const july = plan({}), january = plan({ month: 1 }, 60);
check('on some of the days that begin with rain, mostly in summer, and only if the game says which month it is', () => {
  const share = l => { const wet = l.filter(q => q[0] === 'rain'); assert.ok(wet.length > 20, `${wet.length} wet days`); return wet.filter(q => q[1] !== null).length / wet.length; };
  assert.ok(share(july) > 0.55 && share(july) < 0.85, `${share(july)}`); assert.ok(share(january) < 0.3, `${share(january)}`);
  assert.deepEqual(july.filter(q => q[0] !== 'rain' && q[1] !== null), []);
  assert.ok(plan({ month: undefined }, 60).every(q => q[1] === null), 'a storm without a month');
  assert.equal(S.STORM_SHARE.length, 12); assert.equal(Math.max(...S.STORM_SHARE), S.STORM_SHARE[6]);
});
check('never against the morning: not in a drizzle, not in mid-November, and not in the sun', () => {
  for (const mood of Object.keys(S.STORM_MOODS)) { const l = plan({ mood }, 40); assert.ok(l.every(q => q[0] === 'rain' && q[1] === null), mood); }
  for (const [mood, sky] of Object.entries(Wx.WEATHER_MOODS)) if (sky !== 'rain') assert.ok(plan({ mood }, 12).every(q => q[1] === null), mood);
  const prose = Object.fromEntries(['de', 'en'].map(l => [l, readFileSync(new URL(`../../../src/data/${l}/data_moods.js`, import.meta.url), 'utf8')]));
  for (const mood of Object.keys(S.STORM_MOODS)) for (const l of ['de', 'en']) assert.ok(prose[l].includes(mood), `${mood} is no mood`);
});
check('it begins after noon, is over well before the evening, and the same day has the same one', () => {
  const l = july.filter(q => q[1] !== null);
  assert.ok(l.every(q => q[1] >= S.STORM_TIMES.from && q[2] <= 985 && q[2] - q[1] >= S.STORM_TIMES.long), JSON.stringify(l.find(q => q[2] > 985)));
  assert.ok(new Set(l.map(q => q[1])).size > 40, 'always at the same minute');
  const s = l.filter(q => q[3]).length / l.length; assert.ok(s > 0.45 && s < 0.75, `${s} of them strike`);
  assert.deepEqual(plan({}, 12), july.slice(0, 60));
});
check('it draws no die of the page', () => { start(); const n = draws; for (let i = 0; i < 200; i++) { S.beginStorm(); S.flashNow(); S.tickStorm(0.5); } S.resetStorm(); assert.equal(draws, n); });
check('it draws up, stands over the town and goes, by the clock alone', () => {
  const day = dayWith(); start(day); const { from, until } = STORM;
  let was = 0, top = 0;
  for (let m = from - 5; m <= until + 5; m++) { env.time = m; S.stepStorm(); assert.ok(Math.abs(STORM.level - was) < 0.1, `a jump at ${m}`); was = STORM.level; top = Math.max(top, STORM.near); if (m <= from || m >= until) assert.deepEqual([STORM.level, STORM.near, STORM.step], [0, 0, 0], `${m}`); }
  assert.equal(top, 1); env.time = mid(); S.stepStorm(); const then = [STORM.level, STORM.near];
  start(day); env.time = mid(); S.stepStorm(); assert.deepEqual([STORM.level, STORM.near], then, 'a day taken up has another');
});
check('the morning\'s mood is asked once it is known', () => { start({ ...calmDay, mood: null }); E.stageClockIn(480, 'mood_aggro_1'); assert.equal(STORM.from, null); start({ ...calmDay, mood: null }); E.stageClockIn(480, RAINY); assert.ok(STORM.from !== null); });
check('a scene with another sky ends it', () => {
  into(dayWith()); assert.ok(S.stormOn()); Wx.weatherSays('clear'); S.stepStorm(); assert.equal(S.stormOn(), false); play(20); assert.equal(STORM.flash, null);
});
});

await part('A flash', () => {
days();
check('brightens the picture twice and no more, whatever kind it is', () => {
  for (const [kind, c] of Object.entries(S.GLEAM)) { const l = c.map(q => q[1]); assert.equal(l.filter((v, i) => v > (l[i - 1] ?? 0) && v > (l[i + 1] ?? 0)).length, 2, kind); assert.ok(c.at(-1)[0] <= 1.4 && l.at(-1) === 0 && Math.max(...l) <= 1, kind); assert.ok(S.THUNDER[kind]); }
});
check('and never sooner than nine seconds after the last, a strike four', () => { assert.ok(Object.entries(S.FLASH_GAP).every(([k, g]) => k === 'scene' || g[0] >= 9), JSON.stringify(S.FLASH_GAP)); assert.ok(S.STRIKE_CLEAR >= 4); });
check('they come seconds apart, more of them when it is near, and in a scene fewer', () => {
  const day = dayWith(false); into(day); const near = seen(120); assert.ok(near.length >= 6 && near.length <= 14, `${near.length} in two minutes`); assert.ok(near.every(f => f.kind === 'bolt'), JSON.stringify(near.map(f => f.kind)));
  for (let i = 1; i < near.length; i++) assert.ok(near[i].t - near[i - 1].t >= 8.9, `${near[i].t - near[i - 1].t}`);
  into(day, {}, 6); const far = seen(20); assert.ok(far.length >= 1 && far.every(f => f.kind === 'sheet'), JSON.stringify(far));
  into(day); E.gameStage.event('open', 'sq_smoke_2a'); play(4); assert.ok(SCENE.id); const read = seen(120); assert.ok(read.length >= 2 && read.length <= near.length - 2, `${read.length} in a scene, ${near.length} without`);
});
check('the thunder comes after it, the sooner the nearer, by names the game has', () => {
  assert.deepEqual(Object.values(S.THUNDER).sort(), [...SKY_SOUNDS].sort());
  const after = (kind, near) => { S.resetStorm(); STORM.near = near; S.flashNow(kind); return STORM.thunder[0][0] - STORM.clock; };
  assert.ok(after('sheet', 0) > 3 && after('bolt', 0.5) > after('bolt', 1) + 0.5 && after('bolt', 1) > 0.5 && after('strike', 1) < 0.1);
  into(dayWith(false)); heard.length = 0; const l = seen(60); assert.ok(heard.length >= l.length - 1 && heard.length <= l.length + 1 && heard.every(n => n === 'thunder'), `${heard} for ${l.length}`);
});
check('whoever wants less motion sees none, hears the thunder, and the dark comes and goes softly', () => {
  calm = true;
  try {
    into(dayWith(false)); heard.length = 0; let light = 0; const l = seen(40, { each: () => { light = Math.max(light, S.flashLight(), S.boltLight()); } }); assert.ok(l.length > 1 && heard.length > 0); assert.equal(light, 0);
    S.flashNow('strike'); let was = 0; play(8, () => { const k = S.darkIn(3, 1); assert.ok(Math.abs(k - was) < 0.09, `${was} to ${k}`); was = k; });
  } finally { calm = false; }
});
check('none in a leap, and the film has none', () => {
  into(dayWith(false)); STORM.next = 0; const n = STORM.n; assert.match(src('embed.js'), /if \(stageLeap \|\| FILM\.on \|\| stageFront !== null\) return;\n {2}const flash = tickStorm/);
  S.flashNow('strike'); STORM.n = n; STORM.next = 0; E.leapStage(1); assert.equal(S.outage(), null, 'the dark goes with it'); raf(now += 16); assert.equal(STORM.n, n); assert.equal(STORM.flash, null);
});
});

await part('The strike', () => {
days();
check('once in a storm at most, and in some never', () => {
  into(strikeDay); assert.equal(seen(150).filter(f => f.kind === 'strike').length, 1); into(calmDay); assert.equal(seen(90).filter(f => f.kind === 'strike').length, 0);
});
check('soon after the picture has come to rest, never in a scene, with the station on air or somebody on the roof', () => {
  into(strikeDay); STORM.n = 0; assert.ok(!seen(8).some(f => f.kind === 'strike'), 'the first of the day'); STORM.n = 2; const l = seen(8); assert.ok(l.some(f => f.kind === 'strike'), 'not in eight seconds of rest');
  for (const [name, on, off, each] of [
    ['a scene', () => E.gameStage.event('open', 'sq_smoke_2a'), () => E.gameStage.event('close', 'sq_smoke_2a')],
    ['on air', () => { W.radio = 1; }, () => { W.radio = 0; }],
    ['the roof', noop, noop, () => Object.assign(HOUSE.egon, { floor: 'roof', x: 450, y: 126, visible: true, inCab: false, path: [], plan: [] })]
  ]) { into(strikeDay); STORM.rest = 0; STORM.n = 2; on(); each?.(); assert.equal(seen(20, { each }).filter(f => f.kind === 'strike').length, 0, name); off(); }
});
check('the house goes dark, and comes back from the basement up, room by room, all of it', () => {
  into(calmDay); play(5); S.flashNow('strike'); let was = 0; play(0.6, () => { const k = S.darkIn(3, 1); assert.ok(k >= was, 'it flickers'); was = k; });
  for (const f of FLOORS) if (f !== 'roof') for (const [id] of drawnRooms(f)) assert.ok(R.stormLampsOut(f, id), `${f} ${id} has light`);
  assert.equal(lampOn('it'), false); assert.equal(houseLampOn('og1', 'accounts'), false);
  const back = {}; play(9, () => { const k = S.darkIn(3, 1); assert.ok(k <= was, 'it flickers'); was = k; for (const f of FLOORS) if (f !== 'roof') for (const [id] of drawnRooms(f)) if (!R.stormLampsOut(f, id)) back[`${f}:${id}`] ??= S.STORM.clock; else delete back[`${f}:${id}`]; });
  const first = f => Math.min(...drawnRooms(f).map(([id]) => back[`${f}:${id}`])), order = FLOORS.filter(f => f !== 'roof').map(first);
  assert.ok(order.every(Number.isFinite), JSON.stringify(back)); assert.ok(order.every((t, i) => !i || t < order[i - 1] - 0.2), `not from the bottom up: ${order}`);
  assert.equal(new Set(drawnRooms('og2').map(([id]) => back[`og2:${id}`])).size, 3, 'a floor at once'); assert.equal(S.outage(), null); assert.equal(R.stormGlow(FLOORS).length, 0);
});
check('an event that opens has its light at once', () => { into(calmDay); S.flashNow('strike'); play(0.6); assert.ok(R.stormLampsOut('og2', 'it')); E.gameStage.event('open', 'sq_smoke_2a'); assert.equal(R.stormLampsOut('og2', 'it'), false); assert.equal(STORM.thunder.length, 0); assert.equal(hooks.clockLost(), false, 'the clock blinks in a scene'); play(1); });
check('what glows in the dark is the way out, the screens and the windows', () => {
  into(calmDay); S.flashNow('strike'); play(0.6);
  const l = R.stormGlow(FLOORS); assert.ok(l.length > 20 && l.every(q => q.r > 0 && q.cut > 0 && q.cut < 1 && /^\d+,\d+,\d+$/.test(q.c) && Number.isFinite(q.x + q.y)));
  const dark = []; R.stormDark(FLOORS, (x0, y0, x1, y1, how) => { assert.ok(x1 > x0 && y1 > y0 && how > 0 && how < 1); dark.push(how); }); assert.equal(dark.length, FLOORS.filter(f => f !== 'roof').flatMap(drawnRooms).length); assert.ok(Math.min(...dark) < 0.1, 'the car park as dark as a room');
});
check('and nothing in the kitchen that hangs on the socket does, nor the daylight of a lit room', () => {
  // the coffee machine, the worktop's lamps, the two windows (render/live.js lightsNow)
  const lit = () => { const l = lightsNow(1), at = (x, y) => l.some(q => q.x === x && q.y === y); return [at(117, 91), at(180, 98), at(70, 84), l.some(q => q.x === 239 && q.r >= 60), l.some(q => q.x === 783 && q.r >= 60)]; };
  into(calmDay); W.lights.kitchen = true; assert.deepEqual(lit(), [true, true, true, true, true], 'nothing glows before it either');
  S.flashNow('strike'); play(0.6); W.lights.kitchen = true; assert.deepEqual(lit(), [false, false, false, false, false]);
});
});

await part('What the house does', () => {
days();
check('the first bolt has nearly everybody look up, the later ones one or two', () => {
  into(calmDay); play(3); H.resetShelter(); const n = () => H.SHELTER.log.length; S.flashNow('bolt'); H.startled(STORM.flash); play(2); const all = n(), of = H.windowed(); assert.ok(all >= 5 && all >= of * 0.6, `${all} of ${of}`);
  const l = []; for (let i = 0; i < 10; i++) { const was = n(); S.flashNow('bolt'); H.startled(STORM.flash); play(4); l.push(n() - was); } assert.ok(Math.max(...l) <= 4 && l.some(k => k > 0), `${l}`);
  S.flashNow('sheet'); const was = H.SHELTER.later.length; H.startled(STORM.flash); assert.equal(H.SHELTER.later.length, was, 'startled by one far off');
});
check('and nobody in a scene does', () => { into(calmDay); E.gameStage.event('open', 'sq_smoke_2a'); play(3); H.resetShelter(); S.flashNow('bolt'); H.startled(STORM.flash); assert.equal(H.SHELTER.later.length, 0); play(3); assert.equal(H.SHELTER.log.length, 0); assert.equal(H.SHELTER.seen, false, 'the first one was missed for good'); });
check('after the dark somebody has lost a file, and goes on with the day', () => {
  let who = null; for (const from of [1, 40, 80]) { into(dayWith(false, 7, from)); play(4); S.flashNow('strike'); H.startled(STORM.flash); play(9); who = H.SHELTER.lost; if (who) break; }
  assert.ok(who, 'nobody'); const p = HOUSE[who] ?? CH[who]; assert.ok(p, who); play(25); assert.ok(!p.act?.hold);
});
check('the dog lies under the desk from the first bolt until it is over, if he lives here', () => {
  into(calmDay, { storyFlags: { path_dog_secret: true }, seen: ['sq_dog_found_1'] }); const d = CH.dog; Object.assign(d, { visible: true, off: false, path: [], pose: 'sit', x: 412, y: 134 });
  H.resetShelter(); assert.equal(H.dogHides(), null); S.flashNow('bolt'); H.startled(STORM.flash); play(14); assert.deepEqual([Math.round(d.x), d.pose, d.under], [H.UNDER_DESK[0], 'sleep', true]);
  STORM.level = 0; assert.equal(H.dogHides(), null); assert.match(src('week/week.js'), /petGo\(716, 133, 'sleep'/, 'it is not his hiding place any more');
});
check('Egon sees to the fuse, the kitchen\'s clock blinks until then, and not for ever', () => {
  // a day on which nobody is expecting him just then
  for (let from = 1; from === 1 || keptAt('egon'); from += 20) into(dayWith(false, 7, from));
  play(4); S.flashNow('strike'); assert.equal(hooks.clockLost(), false, 'without power it blinks'); let there = false; play(7); assert.equal(hooks.clockLost(), true, 'it runs on');
  play(150, () => { if (JSON.stringify(doingOf('egon') ?? '').includes('outage')) there = true; return STORM.mended; }); assert.ok(there, 'he does not go'); assert.ok(STORM.mended, 'he does nothing there'); assert.equal(hooks.clockLost(), false);
  STORM.mended = false; STORM.struck = env.time - OUTAGE.clock - 1; assert.equal(hooks.clockLost(), false);
  for (const l of ['de', 'en']) assert.ok(src(`text/${l}.js`).includes("'life.egon.outage'"), l);
});
check('a day begun in the middle of a scene has the camera at home', () => { into(calmDay); E.gameStage.event('open', 'sq_smoke_2a'); play(2); assert.ok(director.staged); start(calmDay); assert.equal(director.staged, false); });
check('nobody goes out on the roof under it, and the birds stay away', () => {
  into(calmDay); const stop = ['smokers', 9, 'idle', 'cigarette', { dx: -8, smokes: true }], at = B.outOfOrderStop(stop); assert.notEqual(placeNamed(at[0]).floor, 'roof'); assert.ok(!at[4].smokes);
  assert.ok(MOMENTS.filter(m => m.floor === 'roof').length >= 3 && MOMENTS.filter(m => m.floor === 'roof').every(m => !m.ok()), 'a pigeon in the storm');
  start(calmDay); assert.equal(B.outOfOrderStop(stop), stop); assert.ok(PLACES.og5Portrait);
});
});

await part('The picture', () => {
days();
check('every painter leaves the sky open, and nobody paints the hole', () => {
  into(calmDay); colours.clear(); const was = house.calls.clear; R.stormCut('another look'); assert.ok(house.calls.clear > was + 3, 'nothing left open'); assert.equal(Rooms.CUT.on, false);
  assert.ok(!colours.has(Rooms.HOLE), 'a painter that does not know the hole');
  // colours nothing else in the house has, so a painter that asks past skyOf() is seen
  const { sky, cloud } = Rooms.STORM_LOOK, was2 = [sky.day, cloud.day, sky.evening, cloud.evening], odd = ['#fa0001', '#fa0002', '#fa0003', '#fa0004']; Object.assign(sky, { day: odd, evening: odd }); Object.assign(cloud, { day: odd.slice(0, 2), evening: odd.slice(2) });
  try { colours.clear(); R.stormCut('a third'); assert.deepEqual([...colours].filter(c => odd.includes(c)), [], 'sky in the cut-out'); } finally { [sky.day, cloud.day, sky.evening, cloud.evening] = was2; }
});
check('the cut-out is painted once a look, and let go with the storm', () => {
  into(calmDay); const was = house.calls.rect; R.stormCut('a'); const once = house.calls.rect; assert.ok(once > was); R.stormCut('a'); assert.equal(house.calls.rect, once); STORM.level = 0; R.stormCut('a'); STORM.level = 1; const g = el().getContext('2d'); S.flashNow('bolt'); STORM.clock += 0.06; R.stormSky(g, 0, 0, 9, 9, 0, 0); assert.equal(g.canvas.calls.image, 0, 'the sheets are still there');
});
check('a flash paints nothing of the house again', () => {
  into(calmDay); play(3); STORM.next = 99; const was = house.calls.rect; S.flashNow('bolt'); play(1.2); S.flashNow('strike'); play(8); assert.equal(house.calls.rect, was);
});
check('the sky darkens in steps, the light of the house with it, and in the evening too', () => {
  start(calmDay); const steps = new Set(), skies = new Set(); for (let m = STORM.from - 2; m < STORM.until + 2; m++) { env.time = m; S.stepStorm(); steps.add(R.stormKey()); skies.add(Rooms.skyOf('day').join()); } assert.equal(steps.size, S.STORM_STEPS + 1); assert.equal(skies.size, S.STORM_STEPS + 1);
  STORM.step = S.STORM_STEPS; for (const ph of ['day', 'evening']) { assert.deepEqual([Rooms.skyOf(ph).length, Rooms.cityOf(ph).length], [4, 2]); assert.ok([...Rooms.skyOf(ph), ...Rooms.cityOf(ph)].every(c => /^(#[0-9a-f]{6}|rgb\([\d, ]+\))$/.test(c)), Rooms.skyOf(ph)[0]); }
  assert.match(src('render/live.js'), /STORM_DIM \* STORM\.level/);
});
check('a bolt runs from the top down, its light falls through every window that has glass', () => {
  for (let i = 1; i < 40; i++) { const px = R.boltPixels([[100, 0], [140, 90], [80, 200]], i, 0.1); assert.ok(px.length > 200 && px.length < 4000, `${px.length}`); assert.equal(Math.min(...px.map(q => q[1])), 0); assert.equal(Math.max(...px.map(q => q[1])), 200); assert.ok(px.some(([x, y]) => y === 90 && x === 140)); }
  assert.ok(Object.values(GLASS).flat().filter(q => !q.open).length >= 6);
});
check('the page and the house ask for it by the names the game sets, and only the game does', () => {
  const asked = new Set(['render/house.js', 'render/live.js'].flatMap(f => [...src(f).matchAll(/hooks\.(storm\w+|mastItems|clockLost)/g)].map(m => m[1])));
  assert.deepEqual([...asked].sort(), ['clockLost', 'mastItems', 'stormCut', 'stormDark', 'stormGlow', 'stormKey', 'stormLampsOut', 'stormLight', 'stormSky']); assert.deepEqual([...asked].filter(n => typeof hooks[n] !== 'function'), []);
  assert.ok(![...asked].some(f => src('main.js').includes(f)));
});
});

failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
