// What always stands in the house because the events speak of it
// (src/art/fixtures.js): each has a place of its own, clear of the furniture,
// of what decisions leave behind and of what a scene puts there - or it says
// what it makes room for, and then it does.
// node tools/bench/fixtures.test.mjs   (exit code 1 on a failure; with
// --list it prints every thing of a scene that lies over a fixture)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that records what is painted on it, and where it lands
const noop = () => {}, painted = [], saved = [];
let at = [0, 0];
const own = {
  fillRect(x, y, w, h) { painted.push({ x: x + at[0], y: y + at[1], w, h, col: ctx.fillStyle }); },
  save() { saved.push([...at]); }, restore() { at = saved.pop() || [0, 0]; }, translate(x, y) { at = [at[0] + x, at[1] + y]; }
};
const ctx = fakeContext(own, { width: 8 });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, setAttribute: noop, appendChild: noop, remove: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { GALA } = await import('../../src/sim/gala.js');
const { WW } = await import('../../src/sim/world.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { drawItem } = await import('../../src/art/furniture.js');
const { galaItems } = await import('../../src/art/gala.js');
const { DECO } = await import('../../src/art/deco.js');
const { EFFECTS } = await import('../../src/art/effects.js');
const { SITE_THINGS } = await import('../../src/art/site.js');
const { THINGS } = await import('../../src/art/things.js');
const { FIXTURES, FIXTURE_LIST } = await import('../../src/art/fixtures.js');
const { FIXTURE_DEPTH, fixtureItems, fixturesOn } = await import('../../src/render/fixtures.js');
const { drawFloorLive } = await import('../../src/render/house.js');
const { render, setCam } = await import('../../src/render/live.js');
const { worldY } = await import('../../src/sim/places.js');
const { hooks } = await import('../../src/core/hooks.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { ACT, actThings } = await import('../../src/sim/acts.js');
const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const MK = await import('../../src/traces/marks.js');
const { anchorOf } = MK;
const { setGiven, setFlags, setDay } = await import('../../src/week/calendar.js');
const { MOMENTS } = await import('../../src/sim/moments.js');
const { LIFE } = await import('../../src/sim/lives.js');
const { MOMENT_DRAW } = await import('../../src/render/moments.js');
const { lang, setLang } = await import('../../src/core/text.js');
const { gameStage, mountStage, playStage, jumpStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 40).join('\n        ')); } };
const pixels = rects => { const px = new Set(); for (const r of rects) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`${x}:${y}`); return px; };
const record = draw => { painted.length = 0; at = [0, 0]; draw(); return painted.splice(0); };
/** How many of a fixture's pixels lie under these rectangles: a scene may paint a whole room. */
const under = (x, rects) => { let n = 0; for (const k of x.px) { const [px, py] = k.split(':').map(Number); if (rects.some(r => px >= Math.floor(r.x) && px < r.x + r.w && py >= Math.floor(r.y) && py < r.y + r.h)) n++; } return n; };
const common = (p, q) => { let n = 0; for (const k of p) if (q.has(k)) n++; return n; };
const run = secs => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); } };

// what each paints, at several moments; one of somebody's week (`week`) on the
// day and with the cue it stands with
const paints = x => { const px = new Set(); for (let t = 0; t < 9; t += 0.31) for (const k of pixels(record(() => x.draw(x.x, t)))) px.add(k); return px; };
const inWeek = (x, f) => { const [day, cue] = x.week, was = LIFE.on; LIFE.on = true; setDay(day ?? 0); LIFE.cues[cue] = env.time; try { return f(); } finally { LIFE.on = was; setDay(0); delete LIFE.cues[cue]; } };
const WEEKLY = FIXTURE_LIST.filter(x => x.week);
const outside = WEEKLY.map(x => [x.id, paints(x).size]);
for (const x of FIXTURE_LIST) x.px = x.week ? inWeek(x, () => paints(x)) : paints(x);
const named = kinds => FIXTURE_LIST.filter(x => x[kinds]).flatMap(x => x[kinds].map(k => ({ x, k })));
const parts = Object.entries(STAGE_ACTS).flatMap(([id, row]) => [[id, row], ...['nodes', 'after'].flatMap(w => Object.entries(row[w] || {}).map(([k, p]) => [`${id}/${k}`, p]))]);
const props = parts.flatMap(([id, p]) => (p.things || []).map(th => ({ id, th, kind: th.p ?? th.k })));
const FORMS = [
  ...Object.entries(MARK_LINES).flatMap(([f, l]) => [l.thing ? l : null, l.later?.thing ? l.later : null, l.also].filter(Boolean).map(form => ({ f, form }))),
  ...Object.entries(MARK_SCENES).map(([f, form]) => ({ f, form })),
  ...Object.entries(MARK_DAYS).flatMap(([f, l]) => [l.thing ? l : null, l.also].filter(Boolean).map(form => ({ f, form })))
];

console.log('\nEach for itself');
check('each has a name of its own, a floor of the house, and paints something on it', () => {
  assert.ok(FIXTURE_LIST.length >= 20, `${FIXTURE_LIST.length}`);
  assert.equal(new Set(FIXTURE_LIST.map(x => x.id)).size, FIXTURE_LIST.length);
  assert.deepEqual(Object.keys(FIXTURES).filter(f => !STOREYS[f] && f !== 'og2'), []);
  assert.deepEqual(FIXTURE_LIST.filter(x => x.px.size < 10 || [...x.px].some(k => { const [px, py] = k.split(':').map(Number); return px < 0 || px > WW || py < 40 || py > 126; })).map(x => x.id), []);
});
check('each paints where its `x` says, within a few pixels', () => {
  assert.deepEqual(FIXTURE_LIST.filter(x => { const xs = [...x.px].map(k => +k.split(':')[0]); return Math.min(...xs) < x.x - 16 || Math.min(...xs) > x.x + 4 || Math.max(...xs) > x.x + 44; }).map(x => x.id), []);
});
check('what somebody\'s week puts there is there on its day alone, and never outside the game', () => {
  assert.ok(WEEKLY.length >= 2, `${WEEKLY.length}`);
  assert.deepEqual(outside.filter(([, n]) => n), []);
  assert.deepEqual(WEEKLY.filter(x => x.week[0] !== null && inWeek({ week: [0, x.week[1]] }, () => paints(x)).size).map(x => x.id), [], 'there on Monday already');
});
check('they draw no die of the page, and paint the same at the same moment', () => {
  const was = Math.random; Math.random = () => { throw new Error('a die'); };
  try { for (const x of FIXTURE_LIST) assert.deepEqual(record(() => x.draw(x.x, 3.3)), record(() => x.draw(x.x, 3.3)), x.id); } finally { Math.random = was; }
});
check('no two stand in each other, but what stands on a desk may hide a part of one', () => {
  const bad = [];
  for (const [i, p] of FIXTURE_LIST.entries()) for (const q of FIXTURE_LIST.slice(i + 1)) if (p.floor === q.floor && !p.y === !q.y && common(p.px, q.px)) bad.push(`${p.id} and ${q.id}`);
  assert.deepEqual(bad, []);
});
// what hangs on the walls for the room's sake, and what a moment plays there;
// the fuse box's sparks fly where they like
check('nor on a picture on the wall, nor where a moment plays', () => {
  const bad = [];
  for (const [f, list] of Object.entries(DECO)) for (const [name, draw] of list) { const px = pixels(record(draw)); for (const x of FIXTURE_LIST.filter(q => q.floor === f)) { const n = common(x.px, px); if (n) bad.push(`${x.id} on ${name}: ${n}`); } }
  for (const m of MOMENTS.filter(q => q.id !== 'sparks')) { const px = new Set(); for (let s = 0; s <= m.dur; s += 0.1) for (const k of pixels(record(() => MOMENT_DRAW[m.id](s)))) px.add(k); for (const x of FIXTURE_LIST.filter(q => q.floor === m.floor)) { const n = common(x.px, px); if (n) bad.push(`${x.id} in ${m.id}: ${n}`); } }
  assert.deepEqual(bad, []);
});

console.log('\nWhat they make room for');
check('what a fixture is played by or gives way to is there: a scene\'s thing on its floor, or a trace\'s', () => {
  const onFloor = (f, k) => props.some(q => q.kind === k && q.th.floor === f), left = (f, k) => FORMS.some(q => q.form.thing === k && anchorOf(q.form).floor === f);
  assert.deepEqual(named('plays').filter(({ x, k }) => !onFloor(x.floor, k)).map(({ x, k }) => `${x.id} plays ${k}`), []);
  assert.deepEqual(named('gives').filter(({ x, k }) => !onFloor(x.floor, k) && !left(x.floor, k)).map(({ x, k }) => `${x.id} gives ${k}`), []);
});
const gives = (x, k) => [...x.plays ?? [], ...x.gives ?? []].includes(k);
const STATES = [{ live: true, age: 0, followed: false }, { live: false, age: 1, followed: false }, { live: false, age: 2, followed: false }, { live: false, age: 2, followed: true }];
// what stands in the room, lies on the floor or is piled up at a rack's side
// may hide a part of one (the fort in front of the UPS); what hangs on the
// wall may not hang in it
check('nothing a decision leaves behind hangs on one that does not say so', () => {
  const bad = [];
  for (const { f, form } of FORMS) {
    const th = THINGS[form.thing], { floor, x, y } = anchorOf(form);
    if (th.cover) continue;
    const px = new Set();
    for (const t of [0, 0.37, 0.71]) for (const st of STATES) for (const k of pixels(record(() => THINGS[form.thing].draw(x, y, t, st)))) px.add(k);
    for (const q of FIXTURE_LIST.filter(q => q.floor === floor)) { const n = common(q.px, px); if (n && th.layer === 'wall' && !th.spots?.includes('side') && !gives(q, form.thing)) bad.push(`${f} (${form.thing}) on ${q.id}: ${n}`); if (!n && gives(q, form.thing)) bad.push(`${q.id} gives way to ${form.thing} for nothing`); }
  }
  assert.deepEqual(bad, []);
});
// a scene may put something in front of one, since each stands against the
// wall; but what hides nearly all of one, or stands on the same worktop, would
// leave an edge of it looking out, so that one makes room. A scene's light,
// its water and a picture over the whole wall hide nothing, and these are
// large enough to be seen for what they are (looked at, 17.12.2026)
{
  const LARGE = ['foodtruck', 'fireengine', 'ringlight', 'box'], FULL = 'boss_delivery_block';
  const SHEET = new Set(['glow', 'slide', 'wind', 'sprinkler', 'fire', 'steam', 'frost', 'sheets', 'drip', 'lianas', 'rainbow', 'tune', 'stink']), over = [], bad = [];
  for (const { id, th, kind } of props) {
    const here = FIXTURE_LIST.filter(q => q.floor === th.floor); if (!here.length || typeof th.x !== 'number') continue;
    const draw = SITE_THINGS[th.k] ?? EFFECTS[th.k], rects = record(() => { try { draw({ born: -1e9, ...th }, Math.round(th.x), 1.3, 6); } catch { /* draws at somebody */ } });
    for (const q of here) {
      const n = under(q, rects), spot = q.spot && Math.abs(th.y - q.spot[2]) < 3 && th.x > q.spot[0] && th.x < q.spot[1];
      if (!n || gives(q, kind) || spot) continue;
      over.push(`${q.id} under ${id} ${kind}: ${n} of ${q.px.size}`);
      if (!SHEET.has(kind) && !LARGE.includes(kind) && !id.startsWith(FULL) && n > q.px.size * 0.75 && n < q.px.size) bad.push(over.at(-1));
      if (!SHEET.has(kind) && !LARGE.includes(kind) && q.spot && n > q.px.size * 0.2 && Math.abs(th.y - q.spot[2]) < 3) bad.push(over.at(-1));
    }
  }
  if (process.argv.includes('--list')) console.log(over.join('\n'));
  check('a scene\'s thing leaves no edge of one looking out, nor does it stand in one on the worktop', () => assert.deepEqual(bad, []));
}

console.log('\nWhile something takes its place');
const ids = f => fixturesOn(f).map(x => x.id);
env.deco = false;
check('on an ordinary day they all stand', () => assert.deepEqual(Object.keys(FIXTURES).flatMap(ids).sort(), FIXTURE_LIST.map(x => x.id).sort()));
check('the removal box goes with the answer that throws it out, and waits while the tree stands', () => {
  try {
    setGiven([{ id: 'sq_moving_box', k: 1 }]); assert.ok(ids('og2').includes('removalBox'));
    setGiven([{ id: 'sq_moving_box', k: 0 }]); assert.ok(!ids('og2').includes('removalBox')); setGiven([]);
    env.deco = true; assert.ok(!ids('og2').includes('removalBox'));
  } finally { setGiven([]); env.deco = false; }
});
// what Müller's answers and the lives put on two desks (rep_elster_nemesis_1,
// cof_ceo_maschine_2a), as the days go by
{
  const paint = id => { const x = FIXTURE_LIST.find(q => q.id === id); return record(() => x.draw(x.x, 0)); };
  const height = r => (r.length ? Math.max(...r.map(q => q.y + q.h)) - Math.min(...r.map(q => q.y)) : 0);
  const week = (answers, cues, f) => { const was = LIFE.on; LIFE.on = true; setGiven(answers); Object.assign(LIFE.cues, cues); try { return f(); } finally { LIFE.on = was; setGiven([]); for (const k of Object.keys(cues)) delete LIFE.cues[k]; } };
  const forms = (ago, k2) => week([{ id: 'rep_elster_nemesis_1', k: 1, ago }, ...(k2 === undefined ? [] : [{ id: 'rep_elster_nemesis_2c', k: k2 }])], {}, () => height(paint('elsterTray')));
  check('the forms 12-B on her desk are fewer every day, and one is left once they are written out in black', () => {
    const days = [0, 1, 2, 3, 4].map(d => forms(d));
    assert.ok(days.every((h, i) => !i || h < days[i - 1]), `${days}`);
    assert.equal(forms(1, 2), days[4], 'the pencil');
    const tray = height(paint('elsterTray'));
    assert.deepEqual([forms(1, 0), forms(1, 1), forms(0, 1)], [tray, tray, tray], 'eaten or wept over');
  });
  check('on Friday her desk is bare from the minute she has cleared it', () => assert.deepEqual([week([], { deskClear: 960 }, () => paint('elsterTray').length), week([{ id: 'rep_elster_nemesis_1', k: 1, ago: 1 }], { deskClear: 960 }, () => paint('elsterTray').length)], [0, 0]));
  check('the flask stands on the anteroom\'s desk until the boss takes it: Müller\'s from the next morning on, Gabi\'s once she has put it there', () => {
    const at = (t, answers, cues) => { const was = env.time; env.time = t; try { return week(answers, cues, () => paint('theUsual').length > 0); } finally { env.time = was; } };
    const mine = ago => [{ id: 'cof_ceo_maschine_2a', k: 0, ago }], hers = [{ id: 'cof_ceo_maschine_2a', k: 2, ago: 1 }];
    assert.deepEqual([at(500, mine(1), {}), at(700, mine(0), {}), at(600, mine(1), { flaskTaken: 575 }), at(500, hers, {}), at(560, hers, { flaskOut: 555 }), at(600, hers, { flaskOut: 555, flaskTaken: 575 }), at(560, [], {})],
      [true, false, false, false, true, false, false]);
  });
}
check('what stands on the worktop goes while a scene sets something down there', () => {
  const was = hooks.actThings, put = th => { hooks.actThings = () => [th]; return ids('og2').includes('piggy'); };
  try { assert.deepEqual([put({ k: 'pic', p: 'cookies', x: 95, y: 101 }), put({ k: 'pic', p: 'cookies', x: 60, y: 101 }), put({ k: 'sign', x: 95, y: 84 }), put({ k: 'pic', p: 'piggy', x: 60, y: 101 })], [false, true, true, false]); } finally { hooks.actThings = was; }
});
check('at the gala none stands in the evening\'s furniture, and the desk is in front of one as always', () => {
  const was = GALA.on; GALA.on = true;
  try {
    const px = new Set(); for (const it of galaItems().filter(q => q.k !== 'reception')) for (const k of pixels(record(() => drawItem(it, [])))) px.add(k);
    const here = ids('eg'), bad = FIXTURE_LIST.filter(x => here.includes(x.id) && !x.y && common(x.px, px)).map(x => `${x.id} ${common(x.px, px)}`);
    assert.deepEqual(bad, []);
    assert.ok(fixturesOn('eg').length < FIXTURES.eg.length);
  } finally { GALA.on = was; }
});

console.log('\nIn the game');
mountStage(el()); playStage(true);
check('the tree and the garland come with December, and the calendar shows the month', () => {
  // with minutes played in between: a day after that puts the world back first
  const at = month => { gameStage.startDay({ dayIndex: 2, month }); jumpStage(30); return [env.month, env.deco]; };
  assert.deepEqual([at(7), at(12), at(1)], [[7, false], [12, true], [1, false]]);
  env.month = 12;
});
gameStage.startDay({ dayIndex: 2 }); jumpStage(60); env.deco = false;
const { POOL_NAMES } = await import('../../../src/data.js'), poolOf = {};
for (const pool of POOL_NAMES) for (const e of [(await import(`../../../src/data/de/data_${pool}.js`))[pool]].flat()) if (e?.id) poolOf[e.id] = pool;
check('a scene that plays the thing has the fixture away as long as it does, and no longer', () => {
  const bad = []; let seen = 0;
  for (const { x, k } of named('plays')) {
    const scenes = [...new Set(props.filter(q => q.kind === k && q.th.floor === x.floor && STAGE_ACTS[q.id]).map(q => q.id))];
    for (const id of scenes) {
      gameStage.startDay({ dayIndex: 2 }); env.deco = false; jumpStage(60);
      const before = ids(x.floor).includes(x.id);
      gameStage.event('open', id, { pool: poolOf[id] }); run(2);
      const played = actThings(x.floor).some(th => (th.p ?? th.k) === k), during = ids(x.floor).includes(x.id);
      gameStage.event('close', id); run(1); const after = ids(x.floor).includes(x.id);
      if (!before || (played && during) || !after) bad.push(`${x.id} in ${id}: ${[before, played, during, after]}`);
      if (played) seen++;
    }
  }
  assert.deepEqual(bad, []);
  assert.ok(seen >= 8, `${seen} scenes play one`);
});
check('every floor draws its own, behind the people, the one on the desk among them', () => {
  const keep = FIXTURE_LIST.map(x => x.draw), hit = new Set(), list = Object.values(FIXTURES).flat(), was = list.map(x => x.draw);
  for (const x of list) x.draw = () => hit.add(x.id);
  try {
    gameStage.startDay({ dayIndex: 2 }); env.deco = false;
    for (const f of Object.keys(FIXTURES)) if (f === 'og2') { setCam(400, worldY('og2', 110), 1, 1, true); render(0); } else drawFloorLive(f, 0);
    assert.deepEqual(list.map(x => x.id).filter(id => !hit.has(id)), []);
    for (const f of Object.keys(FIXTURES)) for (const [d] of fixtureItems(f, 0)) assert.ok(d === FIXTURE_DEPTH || d > 100, `${f} ${d}`);
  } finally { list.forEach((x, i) => { x.draw = was[i]; }); void keep; }
});
check('the sign over the store fits the wall in both languages', () => {
  const was = lang(), x = FIXTURE_LIST.find(q => q.id === 'storeDoor');
  try { for (const l of ['de', 'en']) { setLang(l); const xs = [...pixels(record(() => x.draw(x.x, 0)))].map(k => +k.split(':')[0]); assert.ok(Math.min(...xs) >= 392 && Math.max(...xs) <= 444, `${l}: ${Math.min(...xs)} to ${Math.max(...xs)}`); } } finally { setLang(was); }
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
