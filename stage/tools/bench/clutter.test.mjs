// What a day leaves on the desks (src/sim/desk.js, src/art/desk.js,
// src/render/desk.js): the notes on Müller's monitor, the rings of his
// coffees, everybody's waste paper, the throws at the basket he shares with
// Kevin and Egon's round, through the game's own entry; that it all stays
// small, and clear of what a decision leaves there.
// node tools/bench/clutter.test.mjs   (exit code 1 on a failure)
// The followed days are parts, each a process of its own (parts.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { formsOn, meet, painted, pixels } from './forms.mjs';
import { partsOf } from './parts.mjs';

let a = +(process.env.DICE ?? 9) >>> 0, draws = 0;   // DICE=<n> plays it with other dice
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
let ink = null, inks = null;
const ctx = fakeContext({ set fillStyle(c) { ink = c; }, get fillStyle() { return ink; }, fillRect(x, y, w, h) { painted.push({ x, y, w, h }); inks?.push([x, y, w, h, ink]); if (painted.length > 4e5) painted.length = 0; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { CH, DESKS, W, env, vals } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { STANDING } = await import('../../src/sim/reactions.js');
const { ROUTINE } = await import('../../src/sim/life.js');
const D = await import('../../src/sim/desk.js');
const A = await import('../../src/art/desk.js');
const R = await import('../../src/render/desk.js');
const K = await import('../../src/render/pokes.js');
const T = await import('../../src/art/trophies.js');
const { FIXTURES } = await import('../../src/art/fixtures.js');
const { THINGS } = await import('../../src/art/things.js');
const { drawBackground, paintInto } = await import('../../src/art/rooms.js');
const { hooks } = await import('../../src/core/hooks.js');
const { freshState } = await import('../../src/core/fresh.js');
const { SHEETS } = await import('../../src/art/sprites.js');
const { TRACE_DRAWING } = await import('../../src/render/traces.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { doingOf, fromTheChair, tickLives } = await import('../../src/sim/lives.js');
const { PLACES } = await import('../../src/sim/places.js');
const E = await import('../../src/embed.js');
const stage = await import('../../src/stage.js');
const { DESK } = D;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });

const start = (o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: 2, answers: [], storyFlags: {}, seen: [], mood: 'mood_normal_1', run: 1, month: 3, ...o }); };
const tells = tickets => E.gameStage.values({ tickets, l: 20, a: 20, b: 20, items: [], rep: {} });
const go = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); tickLives(0.05); D.tickDesk(0.05, { scene: !!SCENE.id, act: fromTheChair }); stage.keepValues(); each(); } };
const till = (m, each, by = 4) => { while (env.time < m) { stage.advance(Math.min(by, m - env.time)); go(3.5 * by, each); } };
const morning = (o, tickets = 4) => { start(o); E.arriveStage(); tells(tickets); go(22); E.stageClockIn(480, o?.mood ?? 'mood_normal_1'); go(14); };
const clockTo = m => { while (env.time < m) { env.time = Math.min(m, env.time + 1); D.stepDesk(); } };
/** On until Müller sits at his desk with nothing before him. */
const seated = (id = 'mueller') => { for (let i = 0; i < 600; i++) { const c = CH[id]; if (c.visible && !c.off && c.sit && !c.act && Math.abs(c.x - PLACES[`${id}Seat`].x) < 4) return true; go(0.5); } return false; };
const desk = DESKS.find(d => d.owner === 'mueller');
const px = f => { painted.length = 0; f(); return pixels(); };
const FLOORS = ['og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];

const tables = !process.argv.some(x => x.startsWith('--part='));
if (tables) {
  // every drawing is painted anew here, or only its first one would be seen
  E.mountStage(el()); E.playStage(true); Object.assign(hooks, TRACE_DRAWING); SHEETS.kept = false;
  console.log('\nThe notes');
  check('one for every open ticket, up to six, beside the one that has hung there for years', () => {
    for (const [n, want] of [[0, 0], [1, 1], [4, 4], [6, 6], [10, 6]]) { start(); tells(n); D.tickDesk(0, { scene: false, act: () => false }); assert.equal(DESK.notes, want); assert.equal(R.notesShown().length, want + 1, `${n} tickets`); }
    assert.equal(D.MOST.notes, A.NOTE_SPOTS.length);
  });
  check('with the tickets hidden from the player they give nothing away', () => {
    const seen = new Set(); try { for (const n of [2, 9, 0]) { start(); tells(n); W.hideTickets = true; D.tickDesk(0, { scene: false, act: () => false }); seen.add(DESK.notes); tells(5); W.hideTickets = true; D.deskStill(); seen.add(DESK.notes); } } finally { W.hideTickets = false; } assert.equal(seen.size, 1, [...seen].join());
  });
  check('no monitor, no note', () => {
    start(); tells(6); D.deskStill();
    const gone = hooks.gonePieces; hooks.gonePieces = () => new Set(['monitor']); try { assert.equal(R.notesShown().length, 0); } finally { hooks.gonePieces = gone; }
  });
  for (const lang of ['de', 'en']) {
    const { moods } = await import(new URL(`../../../src/data/${lang}/data_moods.js`, import.meta.url)), list = Object.values(moods).flat();
    check(`the morning screens that speak of a note have theirs (${lang})`, () => { for (const id of Object.keys(R.MOOD_NOTES)) assert.match(list.find(m => m.id === id)?.text ?? '', /post-its?|sticky/i, id); for (const m of list) if (/post-its?\b|sticky note/i.test(m.text)) assert.ok(R.MOOD_NOTES[m.id], m.id); });
  }

  console.log('\nThe rings');
  check('one for every coffee fetched today, three at most, and none for yesterday\'s', () => {
    const of = (...agos) => { start({ answers: agos.map((ago, i) => ({ id: `cof_x${i}`, k: 0, ago })) }); return D.ringsNow(); };
    assert.deepEqual([of(), of(0), of(1, 1), of(0, 1, 0), of(0, 0, 0, 0, 0)], [0, 1, 0, 2, 3]);
    start({ answers: [{ id: 'srv_x', k: 0, ago: 0 }] }); assert.equal(D.ringsNow(), 0);
  });
  for (const lang of ['de', 'en']) {
    const pool = Object.values(await import(new URL(`../../../src/data/${lang}/data_coffee.js`, import.meta.url))).flat(3).filter(e => e?.id);
    check(`every coffee of the game counts (${lang})`, () => { assert.ok(pool.length > 200); assert.deepEqual(pool.filter(e => !e.id.startsWith('cof_')).map(e => e.id), []); });
  }
  check('no pad before the first coffee, and it carries as many rings as he has had', () => {
    const drawn = n => { start({ answers: Array.from({ length: n }, (_, i) => ({ id: `cof_x${i}`, k: 0, ago: 0 })) }); return px(() => R.deskOwn(desk)).size; };
    const none = drawn(0); assert.ok(drawn(1) > none + 100, `${none} ${drawn(1)}`);
    const inksOf = n => { inks = []; A.drawPad(0, 0, n); const s = new Set(inks.map(i => i[4])); inks = null; return s.size; }; assert.deepEqual([1, 2, 3].map(n => inksOf(n) - inksOf(0)), [1, 2, 3]);
  });

  console.log('\nThe baskets');
  check('empty in the morning, and fuller by the hour', () => {
    start(); for (const id of Object.keys(D.BASKETS)) { env.time = 480; let last = D.basketLevel(id); assert.ok(last < 0.1, id); for (let m = 510; m < D.EMPTIED.from; m += 30) { env.time = m; const v = D.basketLevel(id); assert.ok(v >= last && v <= 1, `${id} ${m}`); last = v; } assert.ok(last > 0.3, `${id} ${last}`); }
  });
  check('Egon has emptied the IT office\'s by the evening, the others wait for the night', () => {
    start(); clockTo(D.EMPTIED.by - 1); const before = D.basketLevel('it'), lena = D.basketLevel('lena'); assert.ok(before > 0.7, `${before}`); clockTo(D.EMPTIED.by + 1); assert.ok(D.basketLevel('it') < 0.05); assert.ok(D.basketLevel('lena') >= lena); assert.equal(D.missedNow().length, 0);
  });
  check('but not while he and Müller are at odds: it stays, and was half full to begin with', () => {
    start(); STANDING.egon = -40; try { env.time = 480; assert.ok(D.basketLevel('it') > 0.3); clockTo(1000); assert.ok(D.basketLevel('it') > 0.9); assert.equal(DESK.emptied, null); } finally { STANDING.egon = 0; }
  });
  check('every desk with somebody at it has one, inside the house and clear of its neighbour', () => {
    for (const [id, b] of Object.entries(D.BASKETS)) { assert.ok(FLOORS.includes(b.floor), id); for (const s of b.fill) assert.ok(A.SCRAPS[s], `${id} ${s}`); assert.ok(A.RIMS[b.rim ?? 'grey'], id); }
    const all = Object.entries(D.BASKETS); for (const [i, x] of all) for (const [j, y] of all) assert.ok(i === j || x.floor !== y.floor || Math.abs(x.x - y.x) >= 10, `${i} ${j}`);
  });
  check('a scene that has something of its own there has the room', () => {
    start(); assert.ok(D.basketThere('it')); const was = hooks.actThings; hooks.actThings = () => [{ k: 'pic', x: 652, y: 132 }]; try { assert.ok(!D.basketThere('it')); assert.ok(D.basketThere('lena')); } finally { hooks.actThings = was; }
  });

  check('a new day begins with nothing of the last one', () => {
    start(); DESK.shots.push({ who: 'mueller', hit: true, at: null }); Object.assign(DESK, { cans: 3, emptied: 950, notes: 5, swept: 1, binned: 1 }); start(); assert.deepEqual([DESK.shots.length, DESK.cans, DESK.emptied, DESK.notes, DESK.swept, DESK.binned], [0, 0, null, null, 0, 0]);
  });

  console.log('\nThe throws');
  const days = Array.from({ length: 60 }, (_, i) => i + 1);
  check('Kevin\'s three come at other minutes on other days, and never into a line of his', () => {
    const seen = new Set(); for (const run of days) { start({ run }); const k = D.kevinThrows(); seen.add(k.join()); assert.ok(k.every((m, i) => !i || m > k[i - 1])); for (const m of k) for (const [at] of ROUTINE.kevin) assert.ok(m < at - 5 || m > at + 5, `${m} at ${at}`); } assert.ok(seen.size > 50, `${seen.size}`);
  });
  check('both hit and both miss, Kevin more often than Müller, and two at most lie on the floor, each at a place of its own', () => {
    const n = { kevin: [0, 0], mueller: [0, 0] };
    for (const run of days) { start({ run }); for (const who of ['kevin', 'mueller', 'mueller', 'kevin', 'mueller', 'mueller', 'kevin']) { const s = D.aimed(who); n[who][s.hit ? 0 : 1]++; DESK.shots.push(s); const lies = D.missedNow().map(q => q.at); assert.ok(lies.length <= D.MOST.missed && new Set(lies).size === lies.length, lies.join()); } }
    const share = ([h, m]) => h / (h + m); assert.ok(n.kevin[1] > 20 && n.mueller[1] > 20, JSON.stringify(n)); start(); const first = who => days.filter(run => { start({ run }); return D.aimed(who).hit; }).length; assert.ok(first('kevin') > first('mueller'), `${first('kevin')} ${first('mueller')} ${share(n.kevin)}`);
  });
  check('a ball leaves the hand, stays above the floor and ends in the basket or where it then lies', () => {
    for (const who of ['kevin', 'mueller']) for (const at of [null, 'kevin', 'mueller']) {
      const s = { who, hit: !at, at }, end = D.FLIES + (at ? D.ROLLS : 0), b = D.BASKETS.it; let last = R.flight(s, 0); assert.ok(Math.abs(last.x - PLACES[`${who}Seat`].x) < 10 && last.y < 100);
      for (let t = 0; t <= end; t += 0.05) { const q = R.flight(s, t); assert.ok(q.y > 60 && q.y <= 135, `${who} ${at} ${t} ${q.y}`); assert.ok(Math.abs(q.x - last.x) < 8, `${who} ${at} ${t} jumps`); last = q; }
      const [y0, yh, y1] = [0, 0.5, 0.999].map(k => R.flight(s, D.FLIES * k).y); assert.ok(yh < (y0 + y1) / 2 - 8, `${who} ${at} throws no arc`);
      last = R.flight(s, end); if (at) assert.deepEqual(last, { x: D.MISSED[at].x, y: D.MISSED[at].y }); else assert.ok(Math.abs(last.x - b.x) <= 1 && last.y < b.y && last.y > b.y - 12);
    }
  });
  check('the whiteboard counts what went in, five at most, in its free line', () => {
    start(); assert.deepEqual([D.hitsOf('kevin'), D.hitsOf('mueller')], [0, 0]); for (let i = 0; i < 7; i++) DESK.shots.push({ who: 'kevin', hit: true, at: null }); DESK.shots.push({ who: 'mueller', hit: false, at: 'mueller' }); assert.deepEqual([D.hitsOf('kevin'), D.hitsOf('mueller')], [5, 0]);
    inks = []; paintInto(ctx); drawBackground(600); paintInto(null); const board = inks; inks = null;
    const words = new Set(board.filter(([x, y, w, h, c]) => x >= 535 && x < 585 && y >= 64 && y < 90 && w * h < 60 && c !== '#f4f6f7').flatMap(([x, y, w, h]) => Array.from({ length: w * h }, (_, i) => `${x + i % w}:${y + Math.floor(i / w)}`)));
    assert.ok(words.size > 80, `${words.size}`); const t = px(() => A.drawTally(5, 5)); assert.ok(t.size > 20); assert.ok(!meet(t, words), 'over the writing'); for (const k of t) { const [x, y] = k.split(':').map(Number); assert.ok(x > 535 && x < 584 && y > 72 && y < 80, k); }
    assert.equal(px(() => A.drawTally(0, 0)).size, 0, 'letters before anybody has hit');
  });

  console.log('\nClear of everything else');
  const FORMS = await formsOn(['og1', 'og2', 'og3', 'og4', 'og5'], { covers: true }), x = desk.x, y = desk.y;
  // what covers the whole room, or is built round his monitor, lies over it all
  const OVER = ['officePowder', 'matFort'];
  // drawn after the notes, and before them as it would stand: on the desk
  const BEFORE = ['invoicePile', 'foamCrumbs', 'banana', 'sweetShop', 'egonJunk', 'toyLambo', 'orgoneTray', 'monitorBook', 'glitterDesk', 'wasteBags'];
  const MINE = [...[...A.NOTE_SPOTS, A.OLD_NOTE, ...Object.values(R.MOOD_NOTES)].map((n, i) => [`note ${i}`, 'og2', () => A.drawNote(n, x + n.dx, y + n.dy), [...BEFORE, 'noMonitor', 'traces/sq_fire_1', 'traces/sq_dog_found_1']]),
    ['the pad', 'og2', () => A.drawPad(x, y, 3), [...BEFORE, ...R.PAD_YIELDS]], ['the count', 'og2', () => A.drawTally(5, 5), []],
    ...Object.entries(D.BASKETS).map(([id, b]) => [`basket ${id}`, b.floor, () => A.drawBasket(b.x, b.y, b.fill, A.LEVELS, { wide: b.wide }), D.BASKET_YIELDS[id] ?? []]),
    ...Object.entries(D.MISSED).map(([k, q]) => [`missed ${k}`, 'og2', () => A.drawBall(q.x, q.y, 'note', true), []]),
    ...R.RINGED.map(r => [`ring ${r.floor}`, r.floor, () => A.drawRing(r.x, r.y, r.g), r.on ? ['flipSymptom', 'flipDuty'] : []])].map(([n, f, g, ok]) => [n, f, px(g), ok]);
  const met = MINE.map(([n, f, p, ok]) => [n, ok, [...new Set(FORMS.filter(o => o.floor === f && meet(p, o.px)).map(o => o.thing ?? o.name))].filter(k => !OVER.includes(k))]);
  check('it meets nothing a decision leaves but what it makes way for, or what stands before it', () => { assert.ok(FORMS.length > 150, `${FORMS.length}`); assert.deepEqual(met.flatMap(([n, ok, names]) => names.filter(k => !ok.includes(k)).map(k => `${n}: ${k}`)), []); });
  check('a sheet turned over on the flip chart takes the ring with it', () => { const ring = MINE.find(m => m[0] === 'ring og1')[2]; for (const k of ['flipSymptom', 'flipDuty']) for (const o of FORMS.filter(f => f.thing === k)) assert.ok([...ring].every(q => o.px.has(q)), k); });
  check('and it makes way for nothing that is not in its way', () => {
    for (const [id, names] of Object.entries(D.BASKET_YIELDS)) for (const k of names) { assert.ok(THINGS[k], k); assert.ok(met.find(m => m[0] === `basket ${id}`)[2].includes(k), `${id}: ${k}`); }
    for (const k of R.PAD_YIELDS) assert.ok(met.find(m => m[0] === 'the pad')[2].includes(k), k);
  });
  check('a basket and the pad are gone while such a thing stands there', () => {
    start({ answers: [{ id: 'cof_x', k: 0, ago: 0 }] }); const was = hooks.thingShown; try {
      const one = k => { hooks.thingShown = n => n === k; }; const pad = () => px(() => R.deskOwn(desk)).size; hooks.thingShown = () => false; const all = pad();
      for (const [id, names] of Object.entries(D.BASKET_YIELDS)) for (const k of names) { one(k); assert.ok(!D.basketThere(id), `${id} ${k}`); assert.ok(!K.pokeables(D.BASKETS[id].floor).some(t => t.id === `basket_${id}`)); } for (const k of R.PAD_YIELDS) { one(k); assert.ok(pad() < all, k); }
    } finally { hooks.thingShown = was; }
  });
  check('no note hides what Müller has found, and the mugs stand before them', () => {
    const trophies = Object.entries(T.TROPHIES).map(([id, t]) => [id, px(() => t.draw(x, y))]);
    for (const n of [...A.NOTE_SPOTS, A.OLD_NOTE, ...Object.values(R.MOOD_NOTES)]) { const p = px(() => A.drawNote(n, x + n.dx, y + n.dy)); assert.deepEqual(trophies.filter(([, q]) => meet(p, q)).map(([id]) => id), [], `${n.dx},${n.dy}`); }
    assert.match(src('render/live.js'), /hooks\.deskOwn\?\.\(d\);[\s\S]*drawTrophies\(d, W\.items, false\);[\s\S]*drawMug\([\s\S]*hooks\.traceDesk\?\.\(d, t\);/);
  });
  check('all of it hangs on two hooks that only the game sets, and draws no die', () => {
    const asked = new Set(['render/house.js', 'render/live.js'].flatMap(f => [...src(f).matchAll(/hooks\.(desk\w+)/g)].map(m => m[1]))); assert.deepEqual([...asked].sort(), ['deskItems', 'deskOwn']); assert.match(src('embed.js'), /deskItems, deskOwn, /);
    assert.doesNotMatch(src('main.js'), /sim\/desk|render\/desk/); start(); tells(5); const d0 = draws; for (const m of [500, 720, 990]) { env.time = m; D.stepDesk(); D.tickDesk(0.05, { scene: false, act: () => false }); for (const f of FLOORS) for (const [, g] of R.deskItems(f, 1)) g(); R.deskOwn(desk); } assert.equal(draws, d0);
    for (const f of ['sim/desk.js', 'render/desk.js', 'art/desk.js']) assert.doesNotMatch(src(f), /Math\.random|houseRng/);
  });
  check('a click on the basket makes what is in it hop, one on the monitor loosens a note, which hangs again', () => {
    start(); tells(4); D.deskStill(); env.time = 800; const things = K.pokeables('og2'), b = things.find(t => t.id === 'basket_it'), n = things.find(t => t.id === 'postits'); assert.ok(b && n); assert.equal(K.thingAt('og2', b.x, b.y - 4)?.id, 'basket_it'); assert.equal(K.thingAt('og2', desk.x + 20, desk.y - 28)?.id, 'postits');
    const y0 = () => { inks = []; R.deskOwn(desk); const l = inks; inks = null; return l.filter(i => i[4] === A.NOTE_COLOURS[A.NOTE_SPOTS[3].c].y).map(i => i[1]).reduce((a, b) => Math.max(a, b), 0); };
    const hangs = y0(); stage.keepValues(); K.pokeThing('postits'); go(0.8); const falls = y0(); go(2.5); assert.ok(falls > hangs + 4 && y0() === hangs, `${hangs} ${falls} ${y0()}`);
    for (const f of FLOORS) for (const t of K.pokeables(f).filter(t => t.kind === 'basket')) assert.equal(K.thingAt(f, t.x, t.y - 2)?.id, t.id);
  });
}

await part('a ticket solved', () => {
  morning(null, 4); E.jumpStage(610 - E.stageMinute()); go(2); assert.ok(seated()); const before = DESK.shots.filter(s => s.who === 'mueller').length;
  tells(3); let paper = 0, flew = 0, low = false; go(30, () => { if (CH.mueller.prop === 'paper') paper++; if (DESK.fly?.who === 'mueller') flew++; if (DESK.fly && DESK.notes === 4) low = true; });
  check('Müller takes a note off, crumples it and throws it at the basket, once', () => { assert.equal(DESK.notes, 3); assert.ok(paper > 8, `${paper}`); assert.ok(flew > 10 && flew < 40, `${flew}`); assert.ok(!low, 'thrown before it was off'); assert.equal(DESK.shots.filter(s => s.who === 'mueller').length, before + 1); });
  check('and he is back at his work', () => assert.ok(seated()));
  tells(5); let wrote = false; go(16, () => { if (CH.mueller.pose === 'write') wrote = true; });
  check('two new tickets are written down and stuck on, and nothing is thrown for them', () => { assert.equal(DESK.notes, 5); assert.ok(wrote); assert.equal(DESK.shots.filter(s => s.who === 'mueller').length, before + 1); });
});
await part('a scene', () => {
  morning(null, 5); E.jumpStage(610 - E.stageMinute()); go(2); assert.ok(seated()); let mid = false;
  tells(4); for (let i = 0; i < 800 && !DESK.fly; i++) go(0.05); mid = !!DESK.fly; Object.assign(SCENE, { id: 'x' }); const n = DESK.shots.length; D.tickDesk(0.05, { scene: true, act: fromTheChair });
  check('one that opens with the ball in the air ends its flight', () => { assert.ok(mid, 'never thrown'); assert.equal(DESK.fly, null); assert.equal(DESK.shots.length, n + 1); });
  const notes = DESK.notes; tells(1); for (let i = 0; i < 900; i++) D.tickDesk(0.05, { scene: true, act: () => { throw new Error('asked'); } }); check('while it stands nothing happens at the desk', () => assert.equal(DESK.notes, notes)); Object.assign(SCENE, { id: null });
});
await part('nobody at the desk', () => {
  morning(null, 5); const n = DESK.shots.length; tells(2); let t = 0; while (DESK.notes !== 2 && t < 60) { stepFrame(0.05); D.tickDesk(0.05, { scene: false, act: () => false }); stage.keepValues(); t += 0.05; }
  check('the note is gone after a while all the same', () => { assert.ok(t > 15 && t < 40, `${t}`); assert.equal(DESK.shots.length, n + 1); });
});
await part('Kevin throws', () => {
  let flew = 0, thumbs = 0; const at = []; for (const run of [1, 2]) { morning({ run }, 3); let n = 0; till(935, () => { const k = DESK.shots.filter(s => s.who === 'kevin').length; if (k > n) { n = k; at.push([run, env.time]); } if (DESK.fly?.who === 'kevin') flew++; }); assert.equal(DESK.cans, 3); }
  check('three times a day, most of them to be seen', () => { assert.equal(at.length, 6); assert.ok(flew > 4 * 14, `${flew} frames`); });
});
await part('Egon comes', () => {
  let bag = 0, held = 0, came = 0, first = 0; for (const run of [1, 2, 3]) { morning({ run }, 3); till(D.EMPTIED.from - 6); DESK.shots.push({ who: 'mueller', hit: false, at: D.missedNow().some(s => s.at === 'mueller') ? 'kevin' : 'mueller' }); let seen = false, up = false; till(D.EMPTIED.by - 1, () => { if (doingOf('egon') !== 'life.egon.basket') return; seen = true; const c = CH.egon; if (c.visible && c.prop === 'binbag') bag++; if (c.ground === 'crouch') held++; if (DESK.emptied === null && !D.missedNow().length) up = true; }); if (up) first++; if (seen && DESK.emptied) { came++; assert.ok(D.basketLevel('it') < 0.15); assert.equal(D.missedNow().length, 0); } }
  check('with the bag, picks up what lies beside the basket and empties it', () => { assert.ok(came >= 2, `${came} of 3`); assert.ok(bag > 60 && held > 20 && first === came, `${bag} ${held} ${first}`); });
});
await part('Egon on strike', () => {
  let looked = 0, bag = 0; for (const run of [1, 2]) { start({ run }); E.arriveStage(); E.gameStage.values({ tickets: 3, rep: { Egon: -45 } }); go(22); E.stageClockIn(480, null); go(14); till(D.EMPTIED.by + 2, () => { if (doingOf('egon') !== 'life.egon.basket') return; if (CH.egon.visible) { if (CH.egon.pose === 'cross') looked++; if (CH.egon.prop === 'binbag') bag++; } }); assert.equal(DESK.emptied, null); assert.ok(D.basketLevel('it') > 0.9); }
  check('at odds with Müller he looks at it, his arms crossed, and leaves it', () => { assert.ok(looked > 20, `${looked}`); assert.equal(bag, 0); });
});
await part('taken up again', () => {
  morning(null, 3); till(900); const played = DESK.shots.filter(s => s.who === 'kevin').map(s => s.hit); start(); E.arriveStage(); tells(3); go(22); E.stageClockIn(480, 'mood_normal_1'); E.jumpStage(900 - E.stageMinute()); go(1); const taken = DESK.shots.filter(s => s.who === 'kevin').map(s => s.hit);
  check('a day taken up in the afternoon has what the played one has', () => { assert.ok(taken.length >= 2); assert.deepEqual(taken, played.slice(0, taken.length)); });
});

failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
