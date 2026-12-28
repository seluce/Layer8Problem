// The snow (src/sim/snow.js, src/sim/snowprints.js, src/render/snow.js),
// through the game's own entry: the winter's alone and never against the
// morning's words, its course through a day, Egon's path, the snowman of the
// lunch break, who leaves what in it, and what it costs a picture.
// node tools/bench/snow.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = +(process.env.DICE ?? 9) >>> 0, draws = 0;   // DICE=<n> plays it with other dice
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const made = [];
const el = () => {
  const e = { width: 640, height: 360, clientWidth: 640, style: {}, calls: { rect: 0, clear: 0, image: 0, put: 0 }, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, appendChild: noop };
  const ctx = fakeContext({ fillRect: () => { e.calls.rect++; }, clearRect: () => { e.calls.clear++; }, drawImage: () => { e.calls.image++; }, putImageData: () => { e.calls.put++; } });
  ctx.canvas = e; e.getContext = () => ctx; made.push(e);
  return e;
};
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { GALA } = await import('../../src/sim/gala.js');
const Wx = await import('../../src/sim/weather.js');
const S = await import('../../src/sim/snow.js');
const P = await import('../../src/sim/snowprints.js');
const T = await import('../../src/sim/tracks.js');
const A = await import('../../src/art/snow.js');
const R = await import('../../src/render/snow.js');
const { hooks } = await import('../../src/core/hooks.js');
const { freshState } = await import('../../src/core/fresh.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { doingOf, tickLives } = await import('../../src/sim/lives.js');
const { COMING } = await import('../../src/sim/coming.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { STAGING } = await import('../../src/staging/index.js');
const { thingBlocks } = await import('../../src/render/marks.js');
const { WAYS } = await import('../../src/sim/ways.js');
const { THING_BLOCKS } = await import('../../src/sim/blocks.js');
const { MAKERS } = await import('../../src/lives/snowman.js');
const { drawInto } = await import('../../src/art/sprites.js');
const K = await import('../../src/render/pokes.js');
const { SKY_WEATHER, CITY_WEATHER, ROOF_SNOW } = await import('../../src/art/rooms.js');
const E = await import('../../src/embed.js');
const stage = await import('../../src/stage.js');
const { SNOW, MAN, PATH, COURSE } = S, { WEATHER } = Wx;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
/** The first day of a run whose snow takes that course on its own. */
const dayOf = (kind, from = 1) => {
  for (let run = from; run < from + 900; run++) for (let d = 0; d < 5; d++) { Object.assign(WEATHER, { winter: true, run, mood: null, fixed: false }); Wx.beginWeather(d); if (S.snowDay(d) === kind) return { run, dayIndex: d + 1 }; }
  throw new Error(`no day of ${kind}`);
};
// a day of the game has always had a step before the next one begins (core/fresh.js)
const start = (o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: 1, answers: [], storyFlags: {}, seen: [], mood: null, run: 1, month: 1, ...o }); };
const begin = (kind, o = {}) => start({ ...dayOf(kind), ...o });
const go = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); tickLives(0.05); each(); } };
const till = (m, each) => { while (env.time < m) { stage.advance(Math.min(4, m - env.time)); go(14, each); } };
const morning = (kind, o, each) => { begin(kind, o); E.arriveStage(); go(22, each); E.stageClockIn(480, o?.mood ?? null); go(14, each); };
/** The clock alone, for what only reads the clock. */
const clockTo = m => { while (env.time < m) { env.time = Math.min(m, env.time + 1); S.stepSnow(); } };
E.mountStage(el()); E.playStage(true);

// ---------- when ----------
console.log('\nWhen it snows');
check('in December, January and February, and only if the game says which month it is', () => {
  assert.deepEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, undefined].filter(Wx.isWinter), [1, 2, 12]);
  for (const month of [undefined, 3, 7, 11]) for (let run = 0; run < 30; run++) { start({ ...dayOf('again'), run, dayIndex: run % 5 + 1, month }); assert.deepEqual([SNOW.kind, SNOW.depth, WEATHER.now === 'snow'], [null, 0, false], `month ${month}, run ${run}`); }
  begin('again'); assert.equal(SNOW.kind, 'again');
  start({ month: undefined }); assert.equal(WEATHER.winter, false, 'the next day without a month still has the winter');
});
check('about half of the winter\'s days have some, and a snowman every third or fourth', () => {
  let n = 0, some = 0, man = 0; WEATHER.winter = true;
  for (let run = 0; run < 600; run++) for (let d = 0; d < 5; d++) { Object.assign(WEATHER, { run, mood: null }); Wx.beginWeather(d); const k = S.snowDay(d); n++; if (k) some++; if (k && S.onCourse(COURSE[k], MAN.asks) >= MAN.needs) man++; }
  assert.ok(some / n > 0.4 && some / n < 0.62, `${(some / n).toFixed(2)} of the days`); assert.ok(man / n > 0.22 && man / n < 0.42, `${(man / n).toFixed(2)} with a snowman`);
});
check('read off the day, without a die', () => { const before = draws, one = JSON.stringify(dayOf('again')); dayOf('thaw'); assert.equal(JSON.stringify(dayOf('again')), one); assert.equal(draws, before); });
check('the morning\'s word goes first: rain melts it, and out of a dry or a named sky none falls', () => {
  let lay = 0;
  for (const [mood, says] of Object.entries(Wx.WEATHER_MOODS)) for (let run = 1; run < 60; run++) {
    start({ run, dayIndex: run % 5 + 1, mood, month: 2 });
    assert.notEqual(WEATHER.now, 'snow', `${mood} in run ${run}`); assert.equal(SNOW.falls, 0);
    if (says !== 'dry') assert.equal(WEATHER.now, says);
    if (SNOW.kind) lay++;
    clockTo(780);
    if (says === 'rain') assert.equal(SNOW.depth, 0, `${mood}, run ${run}: ${SNOW.kind} still lies at one`);
  }
  assert.ok(lay > 100, `it lay on ${lay} of them`);
});
check('and when the morning screen brings its mood late, the snow is asked again', () => {
  begin('first'); assert.equal(WEATHER.now, 'snow'); E.arriveStage(); E.stageClockIn(480, 'mood_normal_56'); assert.deepEqual([WEATHER.now, SNOW.falls], ['rain', 0]);
});

// ---------- the day's course ----------
console.log('\nHow it lies');
check('it comes and goes without a jump, on every kind of day', () => {
  for (const [kind, points] of Object.entries(COURSE)) for (let m = 420; m < 1150; m++) assert.ok(Math.abs(S.onCourse(points, m + 1) - S.onCourse(points, m)) < 0.03, `${kind} at ${m}`);
  for (const k of Object.keys(COURSE)) if (S.FALLS[k]) for (let m = 420; m < 1150; m++) assert.ok(Math.abs(S.onCourse(S.FALLS[k], m + 1) - S.onCourse(S.FALLS[k], m)) < 0.03, `${k} falls at ${m}`);
});
check('icing sugar on the first morning and a blanket by noon; after two days of it three deep, with icicles', () => {
  begin('first'); assert.ok(A.lookOf(S.snowStep()).grains && S.snowLies()); clockTo(740); assert.ok(!A.lookOf(S.snowStep()).grains && SNOW.depth >= 1.9 && SNOW.depth < 2.25, `${SNOW.depth}`);
  begin('again'); const l = A.lookOf(S.snowStep()); assert.deepEqual([l.cap, l.ice, l.drift], [5, true, 7]);
});
check('a day taken up at two has the snow it had at two', () => {
  for (const kind of Object.keys(COURSE)) { begin(kind); clockTo(840); const one = [SNOW.depth.toFixed(3), SNOW.falls.toFixed(3), SNOW.path, SNOW.man.built]; for (const anew of [false, true]) { begin(kind); env.time = 840; if (anew) S.beginSnow(); S.stepSnow(); assert.deepEqual([SNOW.depth.toFixed(3), SNOW.falls.toFixed(3), SNOW.path, SNOW.man.built], one, `${kind} ${anew}`); } }
});
check('a scene in the rain takes it off for the rest of the day, a dry one only stops it', () => {
  begin('first'); clockTo(700); Wx.weatherSays('rain'); clockTo(720); assert.ok(SNOW.falls === 0 && SNOW.depth > 1 && SNOW.depth < 1.8, `${SNOW.depth}`); clockTo(840); assert.equal(SNOW.depth, 0);
  begin('first'); clockTo(560); const d = SNOW.depth; Wx.weatherSays('dry'); clockTo(760); assert.ok(SNOW.falls === 0 && SNOW.depth <= d + 0.01, `${d} grew to ${SNOW.depth} out of a dry sky`);
});
check('28 degrees in a text, and there is none: the mail, the sandwich in midsummer', () => {
  begin('again'); stage.mail('arrive', 'mail_temperature_1'); S.stepSnow(); assert.deepEqual([SNOW.depth, WEATHER.now], [0, 'clear']); clockTo(MAN.done + 8); assert.equal(S.snowmanNow(), null);
  begin('again'); assert.equal(STAGING.lunch.lunch_mettigel.weather, 'warm'); Wx.weatherSays('warm'); S.stepSnow(); assert.equal(SNOW.depth, 0);
  for (const lang of ['de', 'en']) { const tree = f => readFileSync(new URL(`../../../src/data/${lang}/${f}`, import.meta.url), 'utf8'); for (const id of Object.keys(Wx.WEATHER_MAILS)) assert.ok(tree('data_emails.js').includes(id), id); }
});
check('and none at the gala', () => { begin('again'); GALA.on = true; S.stepSnow(); assert.deepEqual([SNOW.depth, SNOW.falls, S.snowmanNow()], [0, 0, null]); assert.deepEqual(R.snowItems('eg', [], 1), []); GALA.on = false; });
check('on the start screen it lies in winter, and the tree stands in December alone', () => {
  E.frontStage(1); assert.deepEqual([SNOW.kind, env.deco, S.snowLies()], ['lies', false, true]); E.frontStage(12); assert.equal(env.deco, true); E.frontStage(7); assert.deepEqual([SNOW.kind, env.deco], [null, false]);
  assert.match(readFileSync(new URL('../../../src/engine/engine_stage.js', import.meta.url), 'utf8'), /frontStage\?\.\(new Date\(\)\.getMonth\(\) \+ 1\)/);
});

// ---------- in it ----------
console.log('\nWho walks in it');
const by = {}; let onIt = 0, held = 0, both = 0;
const looks = () => { for (const f in P.PRINTS.floors) for (const q of P.PRINTS.floors[f].list) if (q.n > onIt) (by[q.shoe] ??= []).push(q); onIt = P.PRINTS.n; if (P.shovelTaken()) held++; if (P.shovelTaken() && R.snowItems('eg', [], 1).some(i => i[0] === 123)) both++; };
morning('again', {}, looks); till(498, looks);
const shovelled = [SNOW.path, held];
check('before anybody comes: the cat, two pairs of feet, the boss\'s wheels, and birds on the roof', () => {
  begin('lies'); const eg = P.printsOf('eg'), roof = P.printsOf('roof');
  assert.ok(eg.list.filter(q => q.shoe === 'paw').length > 30 && roof.list.every(q => q.shoe === 'claw') && roof.list.length > 20); assert.ok(P.trodAt('eg', 860, 165) > 0.9, 'no wheels');
  const one = JSON.stringify(eg.list); begin('lies'); assert.equal(JSON.stringify(P.printsOf('eg').list), one, 'other prints for the same day');
});
check('whoever comes in leaves the print of their own shoe, on the car park and not on the street', () => {
  assert.ok(Object.keys(by).length >= 5, Object.keys(by).join()); const all = Object.values(by).flat(); assert.ok(all.length > 300, `${all.length}`);
  assert.deepEqual(all.filter(q => q.shoe !== 'claw' && (q.y < P.GROUND_Y[0] || q.y >= P.GROUND_Y[1] || (q.x <= P.GROUND.eg[0] && q.shoe !== 'claw'))), []);
});
check('where many have walked it is trodden down, and what falls covers it again', () => {
  begin('again'); for (let i = 0; i < 12; i++) P.printInSnow('eg', { x: 800, y: 150, dir: 1, shoe: 'plain' }); const k = P.trodAt('eg', 800, 150); assert.ok(k > 0.7, `${k}`);
  const f = P.printsOf('eg'); assert.ok(f.list.filter(q => q.x === 800 && q.y === 150).length <= 2, 'all twelve kept');
  for (let i = 0; i < 40; i++) { env.time++; S.stepSnow(); P.stepPrints(); } assert.deepEqual([P.trodAt('eg', 800, 150), f.list.length], [0, 0]);
});
check('no more of them than a floor keeps, however many walk', () => { begin('lies'); for (let i = 0; i < 3000; i++) P.printInSnow('eg', { x: 530 + i * 7 % 420, y: 116 + Math.floor(i / 60) % 20 * 3, dir: 1, shoe: 'boot' }); const l = P.printsOf('eg').list; assert.equal(l.length, P.PRINT_PACE.most); assert.equal(l.at(-1).n, P.PRINTS.n, 'the oldest stayed and the newest went'); });
check('it goes with the snow', () => { begin('lies'); assert.ok(P.PRINTS.n > 0); Wx.weatherSays('warm'); S.stepSnow(); P.stepPrints(); assert.deepEqual([P.PRINTS.n, Object.keys(P.PRINTS.floors).length], [0, 0]); });
check('out of the snow they bring water into the house, and hardly any mud', () => {
  const inside = (T.TRACKS.floors.eg?.prints ?? []); morning('lies'); const l = T.TRACKS.floors.eg?.prints ?? inside;
  assert.ok(l.length > 60, `${l.length} prints`); assert.ok(l.reduce((s, q) => s + q.mud, 0) / l.length < 0.12, 'mud as in the rain'); assert.ok(l.some(q => q.wet > 0.5));
});

// ---------- Egon ----------
console.log('\nThe path');
check('Egon shovels it in the morning, to its end, with the shovel that stood by the door', () => { assert.equal(shovelled[0], 1); assert.ok(shovelled[1] > 60, `${shovelled[1]} steps with it in his hands`); assert.equal(both, 0, 'one in his hands and one by the door'); });
check('what the blade has passed is clear, step by step, and nobody leaves a print on it', () => {
  begin('again'); assert.equal(SNOW.shovel, true); let last = 0, jumps = 0;
  const e = HOUSE.egon; Object.assign(e, { floor: 'eg', visible: true, dir: 1, prop: 'snowshovel' });
  for (let x = 534; x <= PATH.to[0]; x++) { Object.assign(e, { x, y: S.pathY(x) }); P.stepPrints(); if (SNOW.path - last > 0.25) jumps++; assert.ok(SNOW.path >= last && S.pathEnd() <= x + 16); last = SNOW.path; }
  assert.deepEqual([SNOW.path, jumps], [1, 0]); const n = P.printsOf('eg').list.length; P.printInSnow('eg', { x: 580, y: Math.round(S.pathY(580)), dir: 1, shoe: 'boot' }); assert.equal(P.printsOf('eg').list.length, n);
  e.prop = null;
});
check('nobody shovels where there is little, and where nobody saw it, it is done by ten', () => {
  for (const kind of ['first', 'lies', 'rest', 'thaw']) { begin(kind); assert.ok(!S.toShovel(), kind); clockTo(700); assert.equal(SNOW.path, 0, kind); }
  begin('again'); clockTo(PATH.done - 1); assert.equal(SNOW.path, 0); clockTo(PATH.done); assert.equal(SNOW.path, 1);
});

// ---------- the snowman ----------
console.log('\nThe snowman');
const saw = [], stood = {}, inIt = [];
morning('again', {}); till(MAN.asks - 2); const kindThen = S.manKind();
till(MAN.asks + 30, () => {
  if (SNOW.man.built !== (saw.at(-1) ?? 0)) saw.push(SNOW.man.built);
  for (const id of ['lena', 'torben']) if (doingOf(id) === `life.${id}.snowman` && HOUSE[id].floor === 'eg') { stood[id] = true; const p = HOUSE[id]; if (SNOW.man.built && Math.abs(p.x - MAN.x) < 9 && p.y > MAN.y - 5 && p.y < MAN.y + 2) inIt.push(`${id} ${p.x.toFixed(0)},${p.y.toFixed(0)}`); }
});
check('Lena and Torben build him together, step by step, and neither stands in him', () => { assert.deepEqual(saw, [1, 2, 3, 4, 5]); assert.deepEqual(stood, { lena: true, torben: true }); assert.deepEqual([...new Set(inIt)], []); });
check('whoever finds the other missing builds him alone', () => {
  for (const id of ['lena', 'torben']) {
    morning('liesDeep'); till(MAN.asks - 4); const o = HOUSE[id === 'lena' ? 'torben' : 'lena'], got = []; const away = () => Object.assign(o, { state: 'gone', visible: false, plan: [], path: [] });
    away(); till(MAN.asks + 46, () => { away(); if (SNOW.man.built !== (got.at(-1) ?? 0)) got.push(SNOW.man.built); });
    assert.equal(SNOW.man.built, MAN.steps, `${id} got to ${SNOW.man.built}`); assert.ok(doingOf(o.id) !== `life.${o.id}.snowman`);
  }
});
check('poked, he wobbles and answers, and there is nothing to poke before he is finished', () => {
  begin('again'); clockTo(700); assert.equal(K.pokeThing('snowman'), null); clockTo(MAN.done + 8); assert.equal(K.thingAt('eg', MAN.x, MAN.y - 12)?.id, 'snowman'); assert.equal(K.pokeThing('snowman'), 'thump');
  for (const [, draw] of K.pokeItems('eg', K.pokedNow('snowman').at + 0.3)) draw(); assert.equal(K.pokeItems('eg', K.pokedNow('snowman').at + 0.3).length, 1);
});
check('three of them in turn, another one each snow day', () => {
  const week = [0, 1, 2, 3, 4].map(d => S.manKind(d, 3)); assert.ok(week.every((k, i) => !i || k !== week[i - 1]), week.join()); assert.equal(new Set(week).size, 3); assert.ok(S.MEN.includes(kindThen)); assert.ok(S.MEN.includes(S.manKind(1, 'w1')) && S.MEN.includes(S.manKind(1, null)));
});
check('he melts through the afternoon to a puddle, and after two days of snow half of him stays', () => {
  const run = kind => { begin(kind); clockTo(PATH.done); const l = []; for (let m = MAN.done; m <= 990; m += 6) { clockTo(m); l.push(S.snowmanNow()?.m); } return l; };
  const first = run('first'), again = run('again'); assert.equal(first[0], 1); assert.equal(first.at(-1), 0); assert.ok(first.every((v, i) => !i || v <= first[i - 1])); assert.ok(again.at(-1) >= 0.4, `${again.at(-1)}`);
});
check('on a day with little there is none, and none before noon', () => { for (const kind of ['rest', 'thaw', 'lies']) { begin(kind); clockTo(900); assert.equal(S.snowmanNow(), null, kind); } begin('again'); clockTo(700); assert.equal(S.snowmanNow(), null); });
check('people walk round him, and he steps aside for a scene at his place', () => {
  begin('again'); clockTo(MAN.done + 8); const b = thingBlocks('eg').find(([x0, x1]) => x0 < MAN.x && x1 > MAN.x); assert.ok(b, 'nothing in the way'); for (const m of Object.values(MAKERS)) assert.ok(m.x < b[0] - 4 || m.x > b[1] + 4);
  assert.ok(R.manShown()); Object.assign(SCENE, { id: 'x', at: 'parkingTwo', floor: 'eg' }); assert.equal(R.manShown(), null); assert.ok(!thingBlocks('eg').some(([x0, x1]) => x0 < MAN.x && x1 > MAN.x)); Object.assign(SCENE, { id: null, at: null, floor: null }); assert.ok(R.manShown());
});
check('where a car has his place there is none, and where the ground is dug up nobody shovels', () => {
  const given = (id, k) => ({ answers: [{ id, k, ago: 1 }] });
  for (const [id, k] of [['call_diskret_3', 1], ['call_diskret_3', 2]]) { begin('again', given(id, k)); assert.ok(hooks.placeTwoTaken(), `${id} ${k}: the place is free`); assert.equal(S.manToday(), false); clockTo(MAN.done + 8); assert.equal(R.manShown(), null, `${id} ${k}: he stands in the car`); }
  begin('again'); assert.equal(hooks.placeTwoTaken(), false); assert.equal(S.manToday(), true); clockTo(MAN.done + 8); assert.ok(R.manShown()); const was = hooks.placeTwoTaken; try { hooks.placeTwoTaken = () => true; assert.equal(R.manShown(), null); } finally { hooks.placeTwoTaken = was; }
  begin('again'); assert.ok(S.toShovel()); const things = WAYS.things; try { WAYS.things = f => (f === 'eg' ? THING_BLOCKS['diggerSite@eg:entrance@44'] : []); assert.equal(S.toShovel(), false); clockTo(PATH.done + 8); assert.equal(SNOW.path, 0, 'a path through the hole'); } finally { WAYS.things = things; }
  // every other thing that stands on the car park leaves both alone
  for (const [k, l] of Object.entries(THING_BLOCKS)) if (k.includes('@eg:') && !/^digger/.test(k)) { WAYS.things = () => l; try { assert.equal(S.pathTaken(), false, k); } finally { WAYS.things = things; } }
});
check('each of the three is painted at every step and as he melts, and stays in his place', () => {
  const seen = new Set();
  for (const kind of S.MEN) for (const [built, m] of [[1, 1], [2, 1], [3, 1], [4, 1], [5, 1], [5, 0.7], [5, 0.4], [5, 0.1], [5, 0]]) { const px = []; A.snowman((x, y, w, h, c) => { assert.ok(w > 0 && h > 0, `${kind} ${built} ${m}: ${w} by ${h}`); px.push([x, y, w, h, c]); }, 100, 100, kind, built, m); assert.ok(px.length); assert.ok(px.every(([x, y, w, h]) => x >= 74 && x + w <= 126 && y >= 58 && y + h <= 105), `${kind} ${built} ${m}`); seen.add(JSON.stringify(px)); }
  assert.ok(seen.size >= 20, `${seen.size} pictures`);
});

// ---------- and the others ----------
console.log('\nThe house in winter');
check('nobody comes by bicycle in it', () => {
  let bikes = 0; for (let run = 1; run < 200; run++) { start({ run, dayIndex: run % 5 + 1, mood: null, month: 3 }); if (COMING.way === 'bike') bikes++; } assert.ok(bikes > 0, 'nobody ever does');
  for (let run = 1; run < 200; run++) { start({ run, dayIndex: run % 5 + 1, month: 1 }); if (S.snowLies() || WEATHER.now === 'snow') assert.notEqual(COMING.way, 'bike', `run ${run}`); }
});
check('his line under the picture has its words, and so has theirs', () => { for (const l of ['de', 'en']) for (const k of ['life.egon.snow', 'life.lena.snowman', 'life.torben.snowman']) assert.ok(src(`text/${l}.js`).includes(`'${k}'`), `${l} ${k}`); });

// ---------- the picture ----------
console.log('\nThe picture');
check('what lies is painted once and put down whole: again only for another quarter of a step, or fresh prints', () => {
  begin('lies'); made.length = 0; R.snowGround(['eg']); const [base, prints] = made; assert.equal(made.length, 2, `${made.length} canvases`); assert.ok(base.calls.put === 1 && base.calls.rect > 200 && prints.calls.rect > 100, JSON.stringify([base.calls, prints.calls]));
  const was = JSON.stringify([base.calls, prints.calls]); for (let i = 0; i < 30; i++) R.snowGround(['eg']); assert.equal(JSON.stringify([base.calls, prints.calls]), was, 'painted again for nothing');
  P.printInSnow('eg', { x: 950, y: 121, dir: 1, shoe: 'boot' }); const n = prints.calls.rect; R.snowGround(['eg']); assert.ok(prints.calls.rect > n && prints.calls.rect < n + 16 && prints.calls.clear <= 1, JSON.stringify(prints.calls));
  const c = base.calls.put; SNOW.depth -= 0.5; R.snowGround(['eg']); assert.equal(base.calls.put, c + 1); assert.equal(made.length, 2);
});
check('the falling snow is a handful of calls, however thick', () => {
  begin('again'); const page = el(); drawInto(page.getContext('2d'));
  R.snowOpen({ x0: -60, y0: -700, vw: 1000, vh: 1300 }, 4); assert.ok(page.calls.rect >= 3 && page.calls.rect <= 3 * R.LAYERS.length && R.LAYERS.length <= 4, `${page.calls.rect} calls`);
  page.calls.rect = 0; clockTo(1000); R.snowOpen({ x0: -60, y0: -700, vw: 1000, vh: 1300 }, 4); assert.equal(page.calls.rect, 0, 'it falls when it has stopped');
});
check('and the thinner it falls, the fewer of its layers are there', () => {
  begin('again'); const page = el(); drawInto(page.getContext('2d')); const layers = falls => { SNOW.falls = falls; page.calls.rect = 0; R.snowFalling(0, 100, 0, 100, 4); return page.calls.rect; };
  const l = [0.1, ...R.LAYERS.map(q => q.from + 0.05)].map(layers); assert.equal(l.at(-1), R.LAYERS.length); assert.ok(l[0] >= 1 && l[0] < R.LAYERS.length, `${l}`); assert.deepEqual(l, [...l].sort((x, y) => x - y));
});
check('without snow the house is painted under the key it always had, and with it under one of its own', () => {
  assert.match(src('render/live.js'), /\(snowLevel\(\) \|\| ''\) \+ WEATHER\.now/); start({ month: 7 }); assert.equal(S.snowLevel(), 0); begin('first'); assert.equal(S.snowLevel(), 1); clockTo(740); assert.equal(S.snowLevel(), 2);
});
check('its sky is there at every hour, in the windows and beside the house, and over the floors', () => {
  for (const ph of ['day', 'evening', 'night']) { const all = [SKY_WEATHER.snow[ph], CITY_WEATHER.snow[ph], ROOF_SNOW[ph]]; assert.deepEqual(all.map(l => l?.length), [4, 2, 2], ph); assert.ok(all.flat().every(c => /^#[0-9a-f]{6}$/.test(c)), ph); assert.notEqual(all.join(), [SKY_WEATHER.cloudy[ph], CITY_WEATHER.cloudy[ph], ROOF_SNOW[ph]].join()); }
  assert.match(src('render/live.js'), /snow: \{ day: 'rgba/); assert.ok(Wx.WEATHER_DIM.snow < Wx.WEATHER_DIM.cloudy);
});
check('the page and the house ask for it by the names the game sets, and the clock comes before the feet', () => {
  const page = src('embed.js'), asked = new Set(['render/house.js', 'render/live.js', 'render/marks.js', 'render/street.js', 'art/furniture.js', 'art/site.js', 'art/fixtures.js'].flatMap(f => [...src(f).matchAll(/hooks\.(snow\w+)/g)].map(m => m[1])));
  assert.deepEqual([...asked].sort(), ['snowAtIT', 'snowBlocks', 'snowCap', 'snowCar', 'snowGround', 'snowItems', 'snowOpen', 'snowRide']);
  assert.deepEqual([...asked].filter(n => typeof hooks[n] !== 'function'), []); assert.match(page, /stepSnow\(\); stepTracks\(\); stepPrints\(\); \};/);
  for (const f of asked) for (const o of ['main.js']) assert.ok(!src(o).includes(f), `${f} on the director page`);
});
check('every floor\'s items can be drawn, in every depth and under every sky', () => {
  for (const kind of Object.keys(COURSE)) { begin(kind); for (const m of [500, 780, 990]) { clockTo(m); for (const f of ['roof', 'og5', 'og3', 'og2', 'og1', 'eg', 'ug']) for (const [d, draw] of R.snowItems(f, [{ id: 'egon', x: 600, y: 130, dir: 1, visible: true }], 3.3)) { assert.ok(Number.isFinite(d)); draw(); } R.snowGround(['roof', 'eg']); R.snowOpen({ x0: -60, y0: -700, vw: 1000, vh: 1300 }, 4); R.snowAtIT(4, noop); R.snowCar(655, 150, '#4f81bd', 1); R.snowRide('bus', 600, 100, 112, -1); R.snowCap(600, 30, 95, 3); } }
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
