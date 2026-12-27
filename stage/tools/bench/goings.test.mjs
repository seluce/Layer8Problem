// What goes on in the house between two scenes (src/sim/goings.js, drawn by
// src/render/goings.js): the parcel van, Gabi's signature and her corner,
// Egon's round with the parcels, the boss on his green, a visitor. Only the
// game wires it; a scene has the last word over it.
// node tools/bench/goings.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 23 >>> 0, draws = 0;
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const rects = [];
let counting = false;
const ctx = fakeContext({ fillRect: (...r) => { if (counting) rects.push(r); } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { PLACES } = await import('../../src/sim/places.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { hooks } = await import('../../src/core/hooks.js');
const G = await import('../../src/sim/goings.js');
const { TODAY } = await import('../../src/sim/guests.js');
const { armsFor, scriptedProp } = await import('../../src/art/figures.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');
const { drawFloorLive } = await import('../../src/render/house.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); if (each(i / 20) === true) return true; } return false; };
const until = (secs, f) => run(secs, () => !!f());
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const GAME = new URL('../../../src/', import.meta.url);
const events = new Map();
for (const pool of ['sidequests', 'coffee', 'lunch']) for (const e of (await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]) events.set(e.id, { pool, e });
const open = id => { const { pool, e } = events.get(id); gameStage.event('open', id, { pool, char: e.char, loc: e.loc }); };
/** A fresh morning at half past ten, nothing due but what a check asks for. */
const morning = () => { gameStage.startDay({ dayIndex: 3 }); jumpStage(150); for (const k of Object.keys(G.GOINGS.next)) G.GOINGS.next[k] = 1e9; run(2); };
// whoever it needs has to be at their desk first: the routine has Gabi on
// the IT floor at ten, for one
const NEEDS = { post: ['gabi'], visit: ['gabi'], golf: ['wichtig'] };
const ask = k => {
  // a visitor needs somebody to visit as well
  const there = () => NEEDS[k].every(id => G.atDesk(id)) && (k !== 'visit' || G.HOSTS.some(id => G.atDesk(id)));
  for (let i = 0; i < 16 && !until(40, there); i++) jumpStage(15);
  assert.ok(there(), `${NEEDS[k]} not at the desk by ${env.time}`);
  G.GOINGS.next[k] = 0;
};
const seated = id => { const p = HOUSE[id], seat = PLACES[{ gabi: 'gabiSeat', egon: 'egonSeat', wichtig: 'ceoSeat' }[id] ?? id]; return p.sit && Math.abs(p.x - seat.x) < 4 && Math.abs(p.y - seat.y) < 4 && !p.plan.length; };
/** Nobody of its own leaps across the floor between two frames. */
const jumps = [];
const watchSteps = () => { const last = new Map(); return () => { for (const p of [G.POSTMAN, G.VISITOR]) { if (p.state !== 'free' || !p.visible) { last.delete(p); continue; } const q = last.get(p); if (q && q.floor === p.floor && Math.hypot(p.x - q.x, p.y - q.y) > p.speed * 0.05 + 1.5) jumps.push(`${p.id} ${Math.round(q.x)} -> ${Math.round(p.x)}`); last.set(p, { x: p.x, y: p.y, floor: p.floor }); } }; };
/** What is in a hand is seen in it. */
const unseen = new Set();
const handsShow = () => { for (const p of [G.POSTMAN, G.VISITOR, HOUSE.gabi, HOUSE.egon, HOUSE.wichtig]) if (p.visible && p.prop && (p.going || p === G.POSTMAN || p === G.VISITOR || p.plan.length)) { const c = { ...p, shows: p.prop }; if ((armsFor(c, 0.3, false).prop || scriptedProp(c)) !== p.prop) unseen.add(`${p.id} ${p.pose}/${p.prop}`); } };

mountStage(el());
playStage(true);

console.log('\nOnly the game');
check('the director page never wires it: only the game\'s everyday steps it, and only the game draws it', () => {
  assert.match(src('embed.js'), /hooks\.everyday = dt => \{[^}]*stepGoings\(dt\)/);
  assert.match(src('embed.js'), /goingItems/);
  assert.doesNotMatch(src('main.js'), /goings/);
  assert.doesNotMatch(src('stage.js'), /goings/);
});
morning();
check('a morning starts with nothing of it in the house', () => assert.deepEqual([G.GOINGS.post, G.GOINGS.visit, G.GOINGS.golf, G.POSTMAN.state, G.VISITOR.state, G.GOINGS.pile, G.GOINGS.corner], [null, null, null, 'out', 'out', 0, 0]));

console.log('\nThe parcel van');
const step = watchSteps(), each = () => { step(); handsShow(); };
ask('post');
let wrote = false, vanXs = [];
until(5, () => G.GOINGS.post);
const post = G.GOINGS.post;
check('it comes while Gabi is at her desk, with two to four parcels', () => { assert.ok(post); assert.ok(post.n >= 2 && post.n <= 4); });
until(60, () => { each(); if (HOUSE.gabi.pose === 'write' && HOUSE.gabi.prop === 'pen') wrote = true; if (G.GOINGS.post?.van) vanXs.push([G.GOINGS.post.van.step, G.GOINGS.post.van.x]); return !G.GOINGS.post; });
check('it backs up to the door and drives off forward', () => {
  const into = vanXs.filter(([s]) => s === 'in').map(([, x]) => x), off = vanXs.filter(([s]) => s === 'out').map(([, x]) => x);
  assert.ok(into.length > 20 && off.length > 20, `${into.length} ${off.length}`);
  assert.ok(into.every((x, i) => !i || x <= into[i - 1]) && off.every((x, i) => !i || x >= off[i - 1]));
  assert.equal(Math.round(Math.min(...vanXs.map(([, x]) => x))), G.VAN.stop);
});
check('the parcel man brings them to the desk, Gabi signs, and he goes', () => { assert.ok(post.atDesk && post.signed && post.left); assert.ok(wrote); assert.equal(G.POSTMAN.state, 'out'); });
check('the parcels lie before the desk until Gabi takes them to her corner', () => {
  assert.equal(G.GOINGS.pile, post.n);
  // she takes them once she is back at her desk with nothing to do: the
  // clock goes on a quarter of an hour at a time until she is
  const stacked = () => { each(); return G.GOINGS.corner === post.n && seated('gabi'); };
  for (let i = 0; i < 16 && !until(40, stacked); i++) jumpStage(15);
  assert.ok(stacked(), `pile ${G.GOINGS.pile} corner ${G.GOINGS.corner} at ${env.time}`);
  assert.equal(G.GOINGS.pile, 0);
});
console.log('\nEgon takes them round');
// Egon is a busy man, and at ten the routine has him upstairs: the clock goes
// on a quarter of an hour at a time until he is down in his workshop
const { atLeisure, EVERY } = await import('../../src/sim/everyday.js');
check('Egon fetches them from the corner and puts one down at each desk, then goes home', () => {
  for (let i = 0; i < 16 && !G.GOINGS.round; i++) {
    if (until(30, () => { const w = atLeisure('egon'); if (w && !w.own) G.GOINGS.next.round = 0; return G.GOINGS.round; })) break;
    jumpStage(15);
  }
  assert.ok(G.GOINGS.round, `no round by ${env.time}`);
  const n = G.GOINGS.round.take.length;
  assert.ok(until(240, () => { each(); return !G.GOINGS.round && !HOUSE.egon.plan.length; }), 'Egon is still on his way');
  assert.equal(G.GOINGS.dropped.length, n);
  assert.equal(G.GOINGS.corner, post.n - n);
  assert.equal(new Set(G.GOINGS.dropped.map(d => d.who)).size, n);
  assert.equal(HOUSE.egon.prop, null);
});

console.log('\nThe boss on his green');
morning();
ask('golf');
let putter = false, rolled = new Set();
check('he takes the putter, the ball rolls along the mat, and he sits down again with the balls picked up', () => {
  assert.ok(until(60, () => G.GOINGS.golf), 'no golf');
  const golf = G.GOINGS.golf;
  assert.ok(until(90, () => { each(); if (HOUSE.wichtig.prop === 'putter' && Math.abs(HOUSE.wichtig.x - G.GREEN.tee) < 3) putter = true; if (golf.ball) rolled.add(Math.round(golf.ball.x)); return !G.GOINGS.golf && seated('wichtig'); }), 'still on the green');
  assert.ok(putter);
  assert.ok(rolled.size > 10 && Math.min(...rolled) >= G.GREEN.ball && Math.max(...rolled) <= G.GREEN.end, [...rolled].join());
  assert.ok(golf.putts >= 1 && golf.putts <= 3);
  assert.deepEqual(golf.lying, []);
  assert.equal(HOUSE.wichtig.prop, null);
});

console.log('\nA visitor');
check('the boss is not visited by his son while his son sits on the bench upstairs', () => {
  assert.ok(until(120, () => G.visitHosts().includes('wichtig') && G.visitHosts().length > 1), 'the boss is never at his desk');
  try { TODAY.junior = { tasks: [] }; assert.ok(!G.visitHosts().includes('wichtig') && G.visitHosts().length > 0, `${G.visitHosts()}`); } finally { delete TODAY.junior; }
});
morning();
ask('visit');
let atGabi = false, onBench = false, met = false, upstairs = false, host = null;
check('at the desk, on the bench, fetched by the host, upstairs at the desk, and out again', () => {
  assert.ok(until(90, () => G.GOINGS.visit), 'nobody comes');
  const v = G.GOINGS.visit; host = v.host;
  const home = PLACES[{ lena: 'lenaSeat', chantal: 'chantalSeat', markus: 'markusSeat', elster: 'elsterSeat', tobias: 'openSeat2', clerk2: 'eastSeat1', hrclerk: 'hrSeat', torben: 'torbenDesk', wichtig: 'ceoSeat' }[host]];
  assert.ok(until(240, () => {
    each();
    const p = G.VISITOR;
    if (v.step === 'asking' && p.floor === 'eg' && Math.abs(p.x - 466) < 3) atGabi = true;
    if (p.sit && p.floor === 'eg') onBench = true;
    if (v.step === 'greet' && HOUSE[host].floor === 'eg') met = true;
    if (v.step === 'there' && p.floor === home.floor && Math.abs(p.x - v.stand.x) < 4) upstairs = true;
    return !G.GOINGS.visit && p.state === 'out';
  }), `still at ${v.step}`);
  assert.deepEqual([atGabi, onBench, met, upstairs], [true, true, true, true]);
  // done with the visit: nothing left to do, or on to the next thing of the
  // day (a coffee in the kitchen two floors down outlasts the forty seconds)
  const last = () => EVERY.log.findLast(([, id]) => id === host)?.[2];
  assert.ok(until(40, () => !HOUSE[host].plan.length || last() !== 'visitor'), `${host} is still busy`);
});

console.log('\nEgon and the pigeons');
const { WEATHER } = await import('../../src/sim/weather.js');
const { HOME } = await import('../../src/sim/offstage.js');
/** Noon, the sky clear, and no day he stays in: Egon goes up once he is free.
 *  At 12:10, early in the window (12:52 to 13:20, G.GOING_DAY): Egon has a
 *  day of his own (src/lives/egon.js), and the tries four minutes apart
 *  have to fall inside it. At 13:15 there was room for one. */
const noon = (sky = 'clear') => {
  morning(); jumpStage(130); run(1);
  WEATHER.now = sky; G.FEED.skips = 0;
  for (let i = 0; i < 16 && !G.GOINGS.feed && !G.GOINGS.count.feed; i++) {
    if (until(30, () => { const w = atLeisure('egon'); if (w && !w.own) G.GOINGS.next.feed = 0; return G.GOINGS.feed || G.GOINGS.count.feed; })) break;
    jumpStage(4);
  }
};
const SKIPS = G.FEED.skips;
noon();
let egonSat = false, crumbsMost = 0, landed = false, pecked = false, flewOff = false, highest = 0, inArea = true;
check('at noon Egon sits down on the roof bench with his sandwich and throws the crusts', () => {
  assert.ok(G.GOINGS.feed, `no feeding by ${env.time}`);
  const feed = G.GOINGS.feed, egon = HOUSE.egon, [ax0, ax1, ay0, ay1] = G.FEED.area;
  assert.ok(until(240, () => {
    each();
    if (egon.floor === 'roof' && egon.sit && Math.abs(egon.x - G.FEED.bench.x) < 4 && egon.prop === 'bread') egonSat = true;
    crumbsMost = Math.max(crumbsMost, feed.crumbs.length);
    for (const b of feed.birds) {
      if (b.t < 0) continue;
      if (b.st === 'walk' || b.st === 'peck') { landed = true; if (b.x < ax0 - 14 || b.x > ax1 + 14 || b.y < ay0 || b.y > ay1) inArea = false; }
      if (b.st === 'peck' && b.wait <= 0.06) pecked = true;
      if (b.st === 'off') { flewOff = true; highest = Math.max(highest, b.up); }
    }
    return !G.GOINGS.feed && !egon.plan.length;
  }), `still at it: ${feed.birds.length} birds, Egon on ${egon.floor}`);
  assert.deepEqual([egonSat, crumbsMost > 0, landed, pecked, flewOff], [true, true, true, true, true]);
});
check('the pigeons walk the deck before the bench, and fly off up out of the picture', () => {
  assert.ok(inArea, 'a pigeon walked off the deck');
  assert.ok(highest >= G.BIRD.high * 0.8, `the highest went ${Math.round(highest)} up`);
});
check('he goes home again with his hands empty', () => {
  const seat = PLACES[HOME.egon];
  assert.ok(until(120, () => egonSat && HOUSE.egon.floor === seat.floor && Math.abs(HOUSE.egon.x - seat.x) < 4), `Egon on ${HOUSE.egon.floor} at ${Math.round(HOUSE.egon.x)}`);
  assert.equal(HOUSE.egon.prop, null);
});
check('the house draws the crumbs and the pigeons on the roof', () => {
  noon(); until(120, () => G.GOINGS.feed?.birds.filter(b => b.st === 'walk' || b.st === 'peck').length >= 2);
  assert.ok(G.GOINGS.feed?.crumbs.length, 'no crumbs to draw');
  counting = true;
  rects.length = 0; drawFloorLive('roof', 3); const withIt = rects.length;
  const keep = hooks.goingItems; hooks.goingItems = null;
  rects.length = 0; drawFloorLive('roof', 3); const without = rects.length;
  hooks.goingItems = keep; counting = false;
  assert.ok(withIt > without + 12, `${withIt} against ${without}`);
});
check('a scene on the roof sends him down and the pigeons off in the cut', () => {
  open('lunch_rooftop'); run(0.5);
  const seat = PLACES[HOME.egon];
  assert.equal(G.GOINGS.feed, null);
  assert.ok(HOUSE.egon.floor !== 'roof' || HOUSE.egon.state !== 'free', `Egon is still on the roof at ${Math.round(HOUSE.egon.x)}`);
  leapStage(5, 'lunch_rooftop'); run(1.5);
  assert.ok(until(60, () => HOUSE.egon.floor === seat.floor), 'Egon never got home');
});
check('in the rain he stays in, and that is the day\'s feeding', () => {
  noon('rain');
  assert.equal(G.GOINGS.feed, null);
  assert.equal(G.GOINGS.count.feed, 1);
});
check('on his way up, a scene on the roof sends him back to his seat', () => {
  noon();
  assert.ok(G.GOINGS.feed && HOUSE.egon.floor !== 'roof', `Egon already on ${HOUSE.egon.floor}`);
  open('lunch_rooftop'); run(0.5);
  leapStage(5, 'lunch_rooftop'); run(1.5);
  const seat = PLACES[HOME.egon];
  let onRoof = false;
  assert.ok(until(90, () => { if (HOUSE.egon.floor === 'roof' && HOUSE.egon.visible) onRoof = true; return HOUSE.egon.floor === seat.floor && !HOUSE.egon.plan.length; }), `Egon on ${HOUSE.egon.floor}`);
  assert.equal(onRoof, false, 'he went up all the same');
});
G.FEED.skips = SKIPS; WEATHER.now = 'clear';

console.log('\nThe scene has the last word');
morning();
ask('post');
until(12, () => G.POSTMAN.state === 'free');
check('nothing begins while a scene stands', () => {
  open('cof_note'); run(0.5);
  for (const k of ['golf', 'visit']) G.GOINGS.next[k] = 0;
  run(6);
  assert.deepEqual([G.GOINGS.golf, G.GOINGS.visit], [null, null]);
});
check('a scene on another floor leaves the van at the door', () => assert.ok(G.GOINGS.post && G.POSTMAN.state === 'free'));
leapStage(5, 'cof_note'); run(1.5);
for (const k of Object.keys(G.GOINGS.next)) G.GOINGS.next[k] = 1e9;
check('a scene on its floor winds it up in the cut, and Gabi is not left waiting', () => {
  open('sq_gabi_pc'); run(0.5);
  assert.deepEqual([G.GOINGS.post, G.POSTMAN.state], [null, 'out']);
  leapStage(5, 'sq_gabi_pc'); run(1.5);
  assert.ok(until(60, () => !HOUSE.gabi.plan.length), 'Gabi still waits');
});
check('the end of the day leaves nobody of its own in the house', () => {
  morning(); ask('visit'); until(90, () => G.VISITOR.state === 'free' && G.GOINGS.visit);
  assert.ok(G.GOINGS.visit && G.VISITOR.state === 'free', 'nobody came');
  gameStage.endDay(); run(1);
  assert.deepEqual([G.GOINGS.visit, G.VISITOR.state, G.POSTMAN.state], [null, 'out', 'out']);
});
check('nor any pigeon of Egon\'s', () => {
  noon(); until(120, () => G.GOINGS.feed?.birds.length);
  assert.ok(G.GOINGS.feed?.birds.length, 'no pigeons came');
  gameStage.endDay(); run(1);
  assert.equal(G.GOINGS.feed, null);
});

console.log('\nWhat is seen');
check('nobody of its own leaps across a floor', () => assert.deepEqual(jumps, []));
check('what anybody holds in it is seen in the hand', () => assert.deepEqual([...unseen], []));
check('the house draws the van, the parcels and the parcel man', () => {
  morning(); ask('post'); until(20, () => G.POSTMAN.state === 'free' && G.POSTMAN.x < 520);
  G.GOINGS.corner = 3;
  counting = true;
  rects.length = 0; drawFloorLive('eg', 3); const withIt = rects.length;
  const keep = hooks.goingItems; hooks.goingItems = null;
  rects.length = 0; drawFloorLive('eg', 3); const without = rects.length;
  hooks.goingItems = keep; counting = false;
  assert.ok(withIt > without + 40, `${withIt} against ${without}`);
});
check('with nothing due it rolls no dice of the game', () => {
  morning(); const n = draws; G.stepGoings(0.05); G.stepGoings(0.05); assert.equal(draws, n);
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
