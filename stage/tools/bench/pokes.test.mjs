// What a thing of the house does when the player pokes it while looking
// around (src/render/pokes.js): it answers only then, a person in front of it
// comes first, every sound it names is one the game plays, it stands where
// its floor paints it, and none of it draws a die or reaches the day.
// node tools/bench/pokes.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 23 >>> 0, draws = 0;
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that keeps what is painted on it, colour and all, and frames that
// come when they are asked for
const noop = () => {};
const painted = [];
const ctx = fakeContext({ fillStyle: '', fillRect(x, y, w, h) { painted.push({ x, y, w, h, c: String(this.fillStyle) }); } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360, left: 0, top: 0 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { hooks } = await import('../../src/core/hooks.js');
const ST = await import('../../src/sim/state.js');
const { DESKS } = ST, { deskItems, deskOwn } = await import('../../src/render/desk.js'), { findItems, hubert } = await import('../../src/render/finds.js');
const { CH, W, env, tickClock } = ST;
const { roomAt, worldY } = await import('../../src/sim/places.js');
const { GALA } = await import('../../src/sim/gala.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { MOMENTS, momentState } = await import('../../src/sim/moments.js');
const MK = await import('../../src/traces/marks.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { PLANT_PAL } = await import('../../src/art/sprites.js');
const { drawBackground, paintInto } = await import('../../src/art/rooms.js');
const P = await import('../../src/render/pokes.js');
const R = await import('../../src/render/roof.js');
const PL = await import('../../src/sim/places.js');
const GO = await import('../../src/sim/goings.js');
const GU = await import('../../src/sim/guests.js');
const { INK, SHEETS } = await import('../../src/art/sprites.js');
const { PLANTS, SIGN } = await import('../../src/art/building.js');
const { SNACK, ITEM_DRAW, ADDER } = await import('../../src/art/furniture.js');
const { HANDSET } = await import('../../src/art/figures.js');
const { DECO } = await import('../../src/art/deco.js');
const { FIXTURES, MICROWAVE } = await import('../../src/art/fixtures.js');
const { KNOWN } = await import('../../src/sim/known.js');
const { KINDS, LIGHTS_FOR, STREAK_GAP, pokeItems, pokeLights, pokeThing, pokeables, pokedNow, resetPokes, thingAt } = P;
const PR = await import('../../src/render/pokes-rooms.js');
const CAL = await import('../../src/week/calendar.js');
const { drawFloorLive, houseLights } = await import('../../src/render/house.js');
const { G } = await import('../../src/art/rooms.js');
const { ICONS } = await import('../../src/art/figures.js');
const { de } = await import('../../src/text/de.js');
const { en } = await import('../../src/text/en.js');
const { view } = await import('../../src/render/live.js');
const { gameStage, mountStage, playStage, stageHit, watchStage } = await import('../../src/embed.js');
const { STAGE_SOUNDS, VENDING_SOUNDS } = await import('../../../src/engine/engine_audio.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 16).join(' | ')); } };
const run = secs => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); } };
const pass = secs => tickClock(secs);
const quiet = () => { pass(STREAK_GAP + 20); };
const lastsOf = (th, p) => typeof KINDS[th.kind].lasts === 'function' ? KINDS[th.kind].lasts(p) : KINDS[th.kind].lasts;

mountStage(el());
playStage(true);
// a morning on which Müller comes by car (src/sim/coming.js), or it is not
// there to poke; the duck found on five days and Hubert watered already
// (src/sim/duck.js, src/sim/hubert.js), or there is less of them to hear
gameStage.startDay({ dayIndex: 2, storyFlags: {}, mood: 'mood_normal_2', career: { days: 3, weeks: 1, badges: [], seen: [], observed: [], day: 10, watered: [10], ducks: [1, 2, 3, 4, 5] } });
run(4);
const ALL = pokeables();
// the gala's hall is there on its evening only; poked with the evening on
GALA.on = true;
const HALL = pokeables('eg').filter(t => !ALL.some(a => a.id === t.id));
GALA.on = false;
ALL.push(...HALL);
const inHall = th => HALL.includes(th);
// and what has its time of the year (src/sim/snow.js, src/sim/season.js): the
// kinds are held here, the pokes themselves in snow.test.mjs, season.test.mjs
// and fly.test.mjs; and what only a theme week has, in theme.test.mjs
const SEASONAL = ['snowman', 'tree', 'leafheap', 'fan', 'fly', 'hens', 'singfish', 'pinball', 'whirlpool', 'gnomes', 'norbert'];
// what a person answers with, not a thing: whoever has a cold (cold.test.mjs)
const FROM_PEOPLE = ['sneeze'];
// the day as it stands before anything is poked: nothing below may change it
const snap = () => JSON.stringify({ W, env, S: ST.S, vals: ST.vals });
const DAY_BEFORE = snap();

check('the house has its things to poke, on the floors the stage draws', () => {
  const kinds = new Set(ALL.map(t => t.kind));
  assert.deepEqual([...kinds, ...SEASONAL].sort(), Object.keys(KINDS).sort(), 'a kind with nothing of it in the house, or a thing of no kind');
  assert.equal(ALL.filter(t => t.kind === 'rack').length + 1, 6, 'six racks, the last one H.A.L.G.E.R.D.\'s');
  assert.ok(ALL.filter(t => t.kind === 'plant').length >= 6, 'the plants of the floors');
  assert.equal(new Set(ALL.map(t => t.id)).size, ALL.length, 'two things under one id');
});

check('every sound a thing can answer with is one the game plays, and the game has none for nothing', () => {
  const game = new Set([...VENDING_SOUNDS, ...STAGE_SOUNDS]), named = new Set();
  for (const [kind, k] of Object.entries(KINDS)) for (const s of k.sounds) { assert.ok(game.has(s), `${kind} answers with "${s}", which src/engine/engine_audio.js does not play`); named.add(s); }
  assert.deepEqual(STAGE_SOUNDS.filter(s => !named.has(s) && !FROM_PEOPLE.includes(s)), [], 'a sound of STAGE_VOICES no thing answers with');
});

check('whoever looks round at a poke does so with a bubble there is', () => {
  const bad = [];
  let n = 0;
  for (const f of ['pokes', 'pokes-rooms', 'pokes-theme']) for (const [, call, kind] of readFileSync(new URL(`../../src/render/${f}.js`, import.meta.url), 'utf8').matchAll(/\b(lookRound|lookAll|emote)\((?:[^()]|\([^()]*\))*?'([^']+)'(?:, [\d.]+)?\)/g)) { if (kind === 'og2' || kind === 'eg') continue; n++; if (!ICONS[kind]) bad.push(`${f} ${call} ${kind}`); }
  assert.ok(n > 8, `${n} bubbles found`); assert.deepEqual(bad, []);
});

// every thing poked in every state it knows, many times over
const STATES = [
  () => {},
  () => { W.power = 5; },
  () => { W.printer = 'jam'; },
  () => { W.fridgeOff = true; },
  () => { hooks.coffeeUnplugged = () => true; },
  () => { CAL.AGE.set('path_elevator_tech', 1); },
];
const heard = {};
const keep = { power: W.power, printer: W.printer, fridgeOff: W.fridgeOff, unplugged: hooks.coffeeUnplugged };
const restore = () => { W.power = keep.power; W.printer = keep.printer; W.fridgeOff = keep.fridgeOff; hooks.coffeeUnplugged = keep.unplugged; CAL.AGE.delete('path_elevator_tech'); };
check('a thing answers only with the sounds its kind names, and every one of them comes', () => {
  for (const set of STATES) {
    set();
    for (const th of ALL) {
      GALA.on = inHall(th);
      resetPokes(); quiet();
      for (let i = 0; i < 8; i++) { const s = pokeThing(th.id); pass(0.2); (heard[th.kind] ??= new Set()).add(s); }
      quiet();
      for (let i = 0; i < 4; i++) { (heard[th.kind] ??= new Set()).add(pokeThing(th.id)); quiet(); }
      GALA.on = false;
    }
    restore();
  }
  for (const [kind, k] of Object.entries(KINDS)) {
    if (SEASONAL.includes(kind)) continue;
    assert.deepEqual([...heard[kind]].filter(s => !k.sounds.includes(s)), [], `${kind} answered with a sound it does not name`);
    assert.deepEqual(k.sounds.filter(s => !heard[kind].has(s)), [], `${kind} names a sound it never answers with`);
  }
});

check('the fifth poke of the cooler gulps, the third of the boss\'s car sets off its alarm, the time clock wants a card', () => {
  resetPokes(); quiet();
  const run5 = id => Array.from({ length: 5 }, () => { const s = pokeThing(id); pass(0.4); return s; });
  assert.deepEqual(run5('cooler'), ['bubble', 'bubble', 'bubble', 'bubble', 'glug']);
  quiet(); assert.deepEqual(run5('bossCar').slice(0, 3), ['horn', 'horn', 'alarm']);
  quiet(); assert.deepEqual(run5('timeclock').slice(0, 2), ['beep', 'buzz']);
  quiet(); assert.equal(pokeThing('cooler'), 'bubble', 'a pause ends the run');
});

check('Müller\'s headlights come on with a poke, stay on, and go off with the next', () => {
  resetPokes(); quiet();
  pokeThing('muellerCar'); const th = ALL.find(t => t.id === 'muellerCar');
  assert.equal(pokedNow('muellerCar').lights, true);
  pass(LIGHTS_FOR - 1); assert.ok(pokeLights('eg', ST.clock).length, 'the light stands');
  pokeThing('muellerCar'); assert.equal(pokedNow('muellerCar').lights, false, 'the second poke turns them off');
  pass(2); assert.equal(pokeLights('eg', ST.clock).length, 0);
  pass(LIGHTS_FOR); pokeThing('muellerCar'); assert.equal(pokedNow('muellerCar').lights, true, 'long after, a poke turns them on again');
  assert.ok(th);
});

check('every poke runs its course and is gone', () => {
  for (const th of ALL) {
    GALA.on = inHall(th);
    resetPokes(); quiet();
    pokeThing(th.id);
    const p = pokedNow(th.id);
    assert.ok(pokeItems(th.floor, ST.clock + 0.05).length, `${th.id} shows nothing when poked`);
    assert.equal(pokeItems(th.floor, ST.clock + lastsOf(th, p) + 0.01).length, 0, `${th.id} is still there after ${lastsOf(th, p)} s`);
    assert.ok(pokeItems(th.floor, ST.clock + 0.05).every(([depth]) => depth > th.box[3] && depth < th.box[3] + 1), `${th.id} sorts in front of itself and behind whoever passes`);
  }
  GALA.on = false;
});

check('a poke draws no die, and nothing of the day changes', () => {
  const d0 = draws;
  for (const th of ALL) {
    GALA.on = inHall(th);
    resetPokes(); quiet();
    for (let i = 0; i < 6; i++) { pokeThing(th.id); pass(0.3); }
    const p = pokedNow(th.id);
    for (let s = 0; s <= lastsOf(th, p) + 0.2; s += 0.1) { for (const [, draw] of pokeItems(th.floor, p.at + s)) draw(); pokeLights(th.floor, p.at + s); }
  }
  GALA.on = false;
  assert.equal(draws - d0, 0, 'Math.random was asked');
  // a person looking round has a bubble; the world itself is as it was
  // before the first poke of this bench
  assert.equal(snap(), DAY_BEFORE);
});

check('a moment of the floor\'s own is not poked over: the copier coughing, the koi jumping', () => {
  for (const id of ['copier', 'fish']) {
    const m = MOMENTS.find(x => x.id === id);
    Object.assign(momentState, { now: m, start: momentState.clock - 0.5 });
    assert.equal(pokeThing(id === 'fish' ? 'aquarium' : 'copier'), null, `poked over the moment ${id}`);
    Object.assign(momentState, { now: null });
  }
  quiet(); assert.equal(pokeThing('aquarium'), 'glass');
  // the pigeons sit on the second machine of the roof, and only on that one
  const birds = MOMENTS.find(x => x.id === 'pigeons');
  Object.assign(momentState, { now: birds, start: momentState.clock - 0.5 });
  resetPokes(); quiet();
  assert.equal(pokeThing('hvac186'), null, 'the fan started under the pigeons');
  assert.equal(pokeThing('hvac110'), 'hvac', 'the pigeons stopped the other machine too');
  Object.assign(momentState, { now: null });
  quiet(); assert.equal(pokeThing('hvac186'), 'hvac');
});

check('the boss\'s empty tank startles nobody, and the gala and B-OSS 1 take the cars away', () => {
  resetPokes(); quiet();
  MK.MARKS.live.path_boss_kois = true;
  pokeThing('aquarium'); painted.length = 0;
  for (const [, draw] of pokeItems('og5', ST.clock + 0.3)) draw();
  assert.equal(painted.length, 0, 'fish in the empty tank');
  delete MK.MARKS.live.path_boss_kois;
  const actReplaces = hooks.actReplaces;
  hooks.actReplaces = () => ['muellerCar'];
  assert.deepEqual(pokeables('eg').filter(t => t.kind === 'car' || t.kind === 'bossCar').map(t => t.id), ['bossCar']);
  hooks.actReplaces = actReplaces;
  GALA.on = true;
  assert.deepEqual(pokeables('eg').filter(t => /car|plant/i.test(t.kind)).map(t => t.id), [], 'the gala\'s evening has other cars and no plants of the day');
  GALA.on = false;
  assert.deepEqual(pokeables('eg').filter(inHall), [], 'the gala\'s hall stands on a working day');
  // the bowl is management's: the boss is the one who looks round
  GALA.on = true; resetPokes(); quiet();
  // (somebody else stands nearer, so that it is the boss and not the nearest)
  const boss = HOUSE.wichtig, near = HOUSE.kevin, keep = [boss, near].map(q => ({ q, was: { visible: q.visible, floor: q.floor, x: q.x, emote: q.emote, inCab: q.inCab } }));
  Object.assign(boss, { visible: true, floor: 'eg', x: 380, emote: null, inCab: false });
  Object.assign(near, { visible: true, floor: 'eg', x: 286, emote: null, inCab: false });
  pokeThing('galaBowl');
  assert.ok(boss.emote && !near.emote, 'the boss did not look round at the management bowl');
  for (const { q, was } of keep) Object.assign(q, was);
  GALA.on = false; resetPokes(); quiet();
});

check('things stand inside one room of their floor and in nobody else\'s box', () => {
  for (const th of ALL) {
    const [x0, , x1] = th.box;
    assert.equal(roomAt(th.floor, x0), roomAt(th.floor, x1 - 1), `${th.id} straddles two rooms`);
  }
  for (const a of ALL) for (const b of ALL) {
    if (a === b || a.floor !== b.floor) continue;
    const over = a.box[0] < b.box[2] && b.box[0] < a.box[2] && a.box[1] < b.box[3] && b.box[1] < a.box[3];
    assert.ok(!over, `${a.id} and ${b.id} overlap`);
  }
});

check('each thing of the IT floor stands where art/rooms.js paints it', () => {
  painted.length = 0; paintInto(ctx); drawBackground(600); paintInto(null);
  // the radiator is a fixture, drawn live, and the lift's panel is a small thing
  for (const x of FIXTURES.og2) if (x.id === 'radiatorIt') x.draw(x.x, 0);
  // and so are the basket between the desks and the notes round the monitor,
  // painted anew here and not put down as the sheets they are kept as
  const kept = SHEETS.kept; SHEETS.kept = false;
  for (const [, g] of deskItems('og2', 0)) g();
  deskOwn(DESKS.find(d => d.owner === 'mueller'));
  // and Hubert, the plane in the lamp, the ducklings and, some weeks, the duck
  hubert(); for (const [, g] of findItems('og2', 0)) g();
  SHEETS.kept = kept;
  const LEAST = { liftbutton: 21, basket: 1, postits: 1, hubert: 1, paperplane: 1, duck: 1, ducklings: 1 };
  const COLOUR = { fridge: '#e6eaed', coffee: '#2c313c', printer: '#d9dde2', cooler: '#9fd3ef', whiteboard: '#f4f6f7', ticketScreen: '#1a1e26', cableDrawer: '#a7b0b8', radiatorIt: '#e4e8ea', 'liftButton:og2': '#c9cfd6', basket_it: '#a9b1ba', postits: '#d9cda0', hubert: '#3f9a4a', paperplane: '#f7f7f2', duck: '#f6cf3c', ducklings: '#f6cf3c' };
  for (const th of pokeables('og2')) {
    const [x0, y0, x1, y1] = th.box, c = COLOUR[th.id];
    assert.ok(c, `${th.id} has no colour to be found by`);
    assert.ok(painted.some(r => r.c === c && r.w * r.h >= (LEAST[th.kind] ?? 60) && r.x >= x0 && r.y >= y0 && r.x + r.w <= x1 && r.y + r.h <= y1), `${th.id} is not painted inside ${th.box}`);
  }
});

check('each thing of the roof stands where art/floors.js paints it', () => {
  painted.length = 0; paintInto(ctx); STOREYS.roof.paint('day'); paintInto(null);
  const inside = (th, r) => r.x >= th.box[0] && r.y >= th.box[1] && r.x + r.w <= th.box[2] && r.y + r.h <= th.box[3];
  const FOUND = {
    mast: (th, r) => r.c === '#d94141' && r.w === 1 && r.h === 1 && r.y === th.box[1],
    hvac: (th, r) => r.c === '#9aa3ad' && r.w * r.h >= 600,
    ashtray: (th, r) => r.c === '#9aa3ad' && r.w >= 5 && r.h >= 3 && r.w * r.h < 60,
  };
  const roof = pokeables('roof').filter(t => t.kind !== 'plant');
  assert.deepEqual(roof.map(t => t.kind).sort(), ['ashtray', 'hvac', 'hvac', 'mast']);
  for (const th of roof) assert.ok(painted.some(r => FOUND[th.kind](th, r) && inside(th, r)), `${th.id} is not painted inside ${th.box}`);
});

check('the old snack machine stands where art/floors.js paints it, and C4 where its coils are', () => {
  painted.length = 0; paintInto(ctx); STOREYS.og3.paint('day'); paintInto(null);
  const th = pokeables('og3').find(t => t.kind === 'snack'), [x0, y0, x1, y1] = th.box;
  assert.ok(painted.some(r => r.c === '#c9433b' && r.x === x0 + 1 && r.y === y0 + 1 && r.x + r.w === x1 - 1 && r.y + r.h === y1 - 1), `the cabinet is not painted at ${th.box}`);
  const [cx, cy] = SNACK.coil(2, 3);
  assert.ok(painted.some(r => r.c === '#1f2430' && r.x === x0 + cx && r.y === y0 + cy - 2), 'nothing lies at the back of C4 where the poke slides it');
});

// the rooms that had nothing to poke (the operator, 18.12.2026): each thing by
// a colour its floor, its decoration, its fixture or its desk paints inside
// the box, so that moving one without the other fails here
check('each thing of the rooms that had nothing to poke stands where it is painted', () => {
  const FOUND = {
    radio: r => r.c === '#3b4250' && r.w === 6 && r.h === 4,
    pegboard: r => r.c === '#c9a46a' && r.w * r.h >= 1500,
    dartboard: r => r.c === '#e8d9b0' && r.w === 7 && r.h === 7,
    fuseBox: r => r.c === '#7d848f' && r.w === 18 && r.h === 22,
    storeKeypad: r => r.c === '#3b4250' && r.w === 4 && r.h === 6,
    archiveLadder: r => r.c === '#c9a14a' && r.h === 43,
    familySign: r => r.c === '#f4f4ef' && r.w === 70 && r.h === 10,
    councilBoard: r => r.c === '#b88b5a' && r.w === 29 && r.h === 20,
    trainingBoard: r => r.c === '#f4f4ef' && r.w === 80 && r.h === 42,
    meetingTV: r => r.c === '#24324a' && r.w === 36 && r.h === 18,
    addingMachine: r => r.c === ADDER.body && r.w === 11 && r.h === 6,
    salesChart: r => r.c === '#2f9e5b' && r.w === 4,
    dealBell: r => r.c === '#c9a227' && r.w === 6 && r.h === 4,
    deskPhone: r => r.c === HANDSET && r.w === 5 && r.h === 1,
    microwave: r => r.c === MICROWAVE.glass && r.w === 14 && r.h === 10,
  };
  const quiet = pokeables().filter(t => FOUND[t.id]);
  assert.deepEqual(quiet.map(t => t.id).sort(), Object.keys(FOUND).sort(), 'a thing of the quiet rooms is missing');
  for (const f of new Set(quiet.map(t => t.floor))) {
    painted.length = 0; paintInto(ctx); STOREYS[f].paint('day'); paintInto(null);
    for (const [, draw] of DECO[f] || []) draw();
    for (const x of FIXTURES[f] || []) x.draw(x.x, 0);
    for (const it of STOREYS[f].items.filter(i => i.k === 'desk')) ITEM_DRAW.desk(it, []);
    for (const th of quiet.filter(t => t.floor === f)) {
      const [x0, y0, x1, y1] = th.box;
      assert.ok(painted.some(r => FOUND[th.id](r) && r.x >= x0 && r.y >= y0 && r.x + r.w <= x1 && r.y + r.h <= y1), `${th.id} is not painted inside ${th.box}`);
    }
  }
});

// the anteroom, the corridors, Torben's room, the IT office and marketing had
// nothing but a plant (22.12.2026, render/pokes-rooms.js)
check('every room the house draws has a thing of its own to poke, beside plants and the lift\'s button', () => {
  const bare = PL.FLOORS.flatMap(f => PL.drawnRooms(f).map(([room]) => [f, room])).filter(([f, room]) => !ALL.some(t => t.floor === f && !['plant', 'liftbutton'].includes(t.kind) && !inHall(t) && roomAt(f, (t.box[0] + t.box[2]) / 2) === room));
  assert.deepEqual(bare, []);
});

check('each thing of render/pokes-rooms.js stands where it is painted, and the wall behind it is the room\'s', () => {
  const is = (c, w, h) => r => r.c === c && r.w === w && r.h === h;
  const FOUND = {
    antePainting: [is('#c9a227', 28, 18)], anteCabinet: [is('#a7b0b8', 13, 39)], bossPortrait: [is('#2c3e50', 12, 16)], visionPoster: [is('#28365a', 38, 10)],
    employee: [is('#f4f4ef', 18, 22)], kanban: [is('#f4f6f7', 50, 28)], failFast: [is('#2f9e5b', 42, 10)], hoop: [is('#e07020', 10, 1)],
    netCabinet: [is('#5a6270', 14, 26)], bins: [is('#2f9e5b', 7, 2), is('#3b82c4', 7, 2)],
    neonSign: [is('#2a1f33', 33, 9)], softbox: [is('#f4f4ef', 10, 5)], room114: [is('#c6ae86', 16, 41)], award: [is('#c9a227', 6, 6)],
  };
  const things = ALL.filter(t => PR.ROOM_KINDS[t.kind] && t.floor !== 'og2');
  const lifts = things.filter(t => t.kind === 'liftbutton');
  assert.deepEqual(things.filter(t => t.kind !== 'liftbutton').map(t => t.id).sort(), Object.keys(FOUND).sort());
  assert.deepEqual(lifts.map(t => t.floor).sort(), PL.FLOORS.filter(f => f !== 'roof' && f !== 'og2').sort(), 'a floor of the lift without its button');
  for (const f of new Set(things.map(t => t.floor))) {
    painted.length = 0; paintInto(ctx); STOREYS[f].paint('day'); paintInto(null);
    for (const [, draw] of DECO[f] || []) draw();
    for (const th of things.filter(t => t.floor === f)) {
      const [x0, y0, x1, y1] = th.box, inside = q => q.x >= x0 && q.y >= y0 && q.x + q.w <= x1 && q.y + q.h <= y1;
      for (const found of FOUND[th.id] ?? [is('#c9cfd6', 3, 7)]) assert.ok(painted.some(q => found(q) && inside(q)), `${th.id} is not painted inside ${th.box}`);
      // what comes off the wall leaves the wall's own colour behind
      const wall = { antePainting: 'anteroom', failFast: 'torben', bins: 'corridor' }[th.id];
      if (wall) assert.ok(painted.some(q => q.c === PR.WALL[wall] && q.h === G.base - G.ceil && q.x <= x0 && q.x + q.w >= x1), `${th.id}: the wall there is not ${PR.WALL[wall]}`);
    }
  }
});

check('the lift\'s button is dead while the lift is out of order, and says something from the third press on', () => {
  resetPokes(); quiet();
  const three = () => [0, 1, 2].map(() => { const s = pokeThing('liftButton:og4'); pass(0.3); return s; });
  assert.deepEqual(three(), ['beep', 'beep', 'buzz']);
  quiet(); CAL.AGE.set('path_elevator_tech', 1);
  assert.ok(CAL.elevBroken(), 'the lift is not out of order');
  assert.deepEqual(three(), ['dead', 'dead', 'dead']);
  CAL.AGE.delete('path_elevator_tech');
  quiet(); assert.equal(pokeThing('liftButton:og4'), 'beep', 'repaired, and still dead');
});

check('what a decision has taken or opened is not there to poke, and a moment on the wall is not poked over', () => {
  const there = id => pokeables().some(t => t.id === id);
  assert.ok(there('netCabinet') && there('radiatorIt'));
  for (const flag of ['path_licht_deal']) { MK.MARKS.live[flag] = true; assert.ok(!there('netCabinet'), `${flag}: the shut cabinet is poked while the open one stands there`); delete MK.MARKS.live[flag]; }
  MK.MARKS.today.noRadiator = env.time; assert.ok(!there('radiatorIt'), 'the radiator is off the wall'); delete MK.MARKS.today.noRadiator;
  assert.ok(there('netCabinet') && there('radiatorIt'), 'not back again');
  for (const [moment, id] of [['portrait', 'employee'], ['mindset', 'neonSign']]) {
    Object.assign(momentState, { now: MOMENTS.find(m => m.id === moment), start: momentState.clock - 0.5 });
    resetPokes(); assert.equal(pokeThing(id), null, `poked over the moment ${moment}`);
    Object.assign(momentState, { now: null }); quiet(); assert.ok(pokeThing(id), id);
  }
});

check('knocked at, the light in room 1.14 goes out, under the door as well, and comes back', () => {
  const wide = { y0: worldY('og1', 18), vh: 170 };
  const lit = () => { painted.length = 0; drawFloorLive('og1', ST.clock); return [painted.some(q => q.c === '#f1dfa0'), houseLights(wide, ST.clock).some(l => l.c === '255,226,150')]; };
  resetPokes(); quiet(); assert.deepEqual(lit(), [true, true]);
  assert.equal(pokeThing('room114'), 'knock'); pass(0.5); assert.deepEqual(lit(), [false, false], 'a knock, and it stays on');
  pass(lastsOf(ALL.find(t => t.id === 'room114'), pokedNow('room114'))); assert.deepEqual(lit(), [true, true], 'it never comes back');
  pokeThing('room114'); resetPokes(); assert.deepEqual(lit(), [true, true], 'a new day begins in the dark');
});

check('the neon sign loses letters, and from the third poke on only its word is lit, in both languages', () => {
  for (const [lang, tree] of [['de', de], ['en', en]]) {
    const word = tree['sign.mindset_left']; let i = 0;
    for (const ch of tree['sign.mindset']) if (ch === word[i]) i++;
    assert.ok(i === word.length && word.length < tree['sign.mindset'].length, `${lang}: ${word} does not stand in ${tree['sign.mindset']}`);
  }
  resetPokes(); quiet();
  const words = [0, 1, 2].map(() => { pokeThing('neonSign'); const { word } = pokedNow('neonSign'); pass(0.3); return word; });
  assert.deepEqual(words, [false, false, true]);
});

check('the boss likes his portrait, and whoever else is near only looks round', () => {
  const boss = HOUSE.wichtig, near = HOUSE.elster, was = [boss, near].map(q => ({ q, was: { visible: q.visible, floor: q.floor, x: q.x, emote: q.emote, inCab: q.inCab } }));
  const at = (q, x) => Object.assign(q, { visible: true, floor: 'og5', x, emote: null, inCab: false });
  resetPokes(); quiet(); at(boss, 470); at(near, 395);
  pokeThing('bossPortrait'); assert.ok(boss.emote === 'heart' && !near.emote, `the boss ${boss.emote}, Elster ${near.emote}`);
  quiet(); at(near, 395); Object.assign(boss, { floor: 'og1', emote: null });
  pokeThing('bossPortrait'); assert.ok(near.emote && !boss.emote, 'nobody looked round');
  for (const { q, was: w } of was) Object.assign(q, w); resetPokes(); quiet();
});

check('the store\'s keypad opens with the code the player has been told, and with no other', () => {
  const keep = { all: KNOWN.all, ids: KNOWN.ids };
  const three = () => { resetPokes(); quiet(); return [0, 1, 2].map(() => { pokeThing('storeKeypad'); const { code, word } = pokedNow('storeKeypad'); pass(0.3); return `${code} ${word}`; }); };
  KNOWN.all = false; KNOWN.ids = new Set();
  const guessed = three();
  assert.deepEqual(guessed.map(s => s.split(' ')[1]), ['DENIED', 'DENIED', 'LOCKED'], 'not told, the keypad opened');
  assert.ok(guessed.every(s => !s.startsWith('0000')), `the old code typed before anybody told it: ${guessed}`);
  KNOWN.ids = new Set(['cellar']);
  assert.deepEqual(three(), ['0000 OPEN', '0000 OPEN', '0000 OPEN'], 'Lena\'s 0000');
  KNOWN.ids = new Set(['cellar', 'cellarNew']);
  assert.deepEqual(three(), ['1234 OPEN', '1234 OPEN', '1234 OPEN'], 'Egon\'s new code');
  KNOWN.all = true; KNOWN.ids = new Set();
  assert.deepEqual(three()[0], '0000 OPEN', 'the page that shows everything keeps the first code');
  Object.assign(KNOWN, keep);
});

check('the radio loses its station, the microwave cooks an egg, the third time in a row', () => {
  resetPokes(); quiet();
  const run4 = id => Array.from({ length: 4 }, () => { const s = pokeThing(id); pass(0.4); return s; });
  assert.deepEqual(run4('radio'), ['tune', 'tune', 'static', 'static']);
  quiet(); assert.deepEqual(run4('microwave'), ['ping', 'ping', 'thump', 'ping']);
  quiet(); assert.equal(pokeThing('radio'), 'tune', 'a pause brings the station back');
  GALA.on = true;
  assert.equal(pokeables('eg').some(t => t.id === 'microwave'), false, 'the microwave stands in the gala\'s hall');
  GALA.on = false;
});

check('whoever sits on a bench has its seat under him: Egon on the roof, the visitor, the anteroom', () => {
  const { BENCH, placeNamed } = PL, ante = placeNamed('anteBench');
  const dys = Object.values(GU.ROUNDS).flatMap(r => r.rounds.flatMap(v => v.stops)).filter(st => st[0] === 'anteBench' && st[4]?.sit).map(st => st[4].dy || 0);
  assert.ok(dys.length, 'nobody sits in the anteroom');
  const sitters = [['roof', GO.FEED.bench.x, GO.FEED.bench.y], ['eg', GO.VISIT_BENCH, BENCH.sit], ...dys.map(dy => ['og5', ante.x, ante.y + dy])];
  // the thighs of a sitting figure, above its feet (art/figures.js)
  const fig = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
  const thigh = Number(fig.slice(fig.indexOf('} else if (c.sit) {')).match(/put\(x - 4, Y - (\d+), 11, 5, INK\)/)[1]);
  for (const [f, x, y] of sitters) {
    painted.length = 0; paintInto(ctx); STOREYS[f].paint('day'); paintInto(null);
    assert.ok(painted.some(r => r.c === INK && r.h === 3 && r.y === BENCH.seat && r.x <= x - 4 && r.x + r.w >= x + 7), `no bench seat under ${x} on ${f}`);
    assert.equal(y - thigh, BENCH.seat, `on ${f} the thighs are at ${y - thigh}, the seat at ${BENCH.seat}`);
  }
});

check('every plant a floor paints can be poked, and every plant to poke is painted', () => {
  const POT = PLANT_PAL.K;
  for (const [f, storey] of Object.entries(STOREYS)) {
    if (f === 'og2') continue;
    painted.length = 0; paintInto(ctx); storey.paint('day'); paintInto(null);
    const pots = painted.filter(r => r.c === POT && r.w === 1 && r.h === 1), plants = pokeables(f).filter(t => t.kind === 'plant');
    for (const r of pots) assert.ok(plants.some(t => r.x >= t.box[0] && r.x < t.box[2] && r.y >= t.box[1] && r.y < t.box[3]), `a pot at ${r.x},${r.y} on ${f} that is no plant to poke`);
    for (const t of plants) assert.ok(pots.some(r => r.x >= t.box[0] && r.x < t.box[2] && r.y >= t.box[1] && r.y < t.box[3]), `${t.id} has no pot painted`);
  }
  assert.ok(Object.keys(PLANTS).length >= 5, 'the floors were painted');
});

// the click, through the game's own entry: the camera over the kitchen,
// and the point on the screen the cooler stands at
const onScreen = (f, x, y) => { const v = view(); return [(x - v.x0) * v.s, (worldY(f, y) - v.y0) * v.s]; };
check('a thing answers only while the player looks around, and a person in front of it comes first', () => {
  watchStage({ floor: 'og2', room: 'corridor' });
  run(4);
  const [cx, cy] = onScreen('og2', 446, 104);
  assert.equal(stageHit(cx, cy)?.thing, 'cooler', 'the cooler is not found while watching');
  assert.equal(thingAt('og2', 446, 104)?.id, 'cooler');
  const k = CH.kevin, was = { x: k.x, y: k.y, visible: k.visible, inElev: k.inElev, off: k.off };
  Object.assign(k, { x: 446, y: 124, visible: true, inElev: false, off: false });
  const [px, py] = onScreen('og2', 446, 112);
  assert.equal(stageHit(px, py)?.who, 'kevin', 'the cooler came before Kevin standing in front of it');
  Object.assign(k, was);
  watchStage(null);
  run(4);
  const [hx, hy] = onScreen('og2', 446, 104);
  const home = stageHit(hx, hy);
  assert.ok(home && !home.thing, `outside watching the click found ${JSON.stringify(home)}`);
});

check('looking round the roof, the sign above it is in the picture', () => {
  for (const room of ['roof_west', 'smokers', 'roof_east']) {
    watchStage({ floor: 'roof', room }); run(4);
    const v = view(), top = worldY('roof', SIGN.y);
    assert.ok(top >= v.y0, `${room}: the sign's top at ${top}, the picture from ${Math.round(v.y0)}`);
    assert.ok(worldY('roof', 121) <= v.y0 + 360 / v.s, `${room}: the deck is cut off`);
  }
  watchStage(null); run(4);
});

// the sign and the aerial (src/render/roof.js): what they show follows the
// clock and the radio, and they draw no die
check('the sign is lit from dusk to dawn only, one letter of it now and then out', () => {
  const at = m => { env.time = m; painted.length = 0; for (const [, draw] of R.roofItems(ST.clock)) draw(); return painted.filter(r => r.c === R.SIGN_FLICKER.lit || r.c === R.SIGN_FLICKER.dead).length; };
  const keep = env.time;
  assert.equal(at(720), 0, 'lit at noon');
  assert.ok(at(1080) > 0 && at(450) > 0, 'dark in the evening or at dawn');
  let out = 0, all = 0;
  for (let t = 0; t < 600; t += 0.1) { all++; if (R.letterOut(t)) out++; }
  assert.ok(out > 0 && out < all * 0.5, `out ${out} of ${all}: it is to be lit, mostly`);
  env.time = keep;
});
check('the aerial sends while a spot is on air, and only then', () => {
  const rings = () => { painted.length = 0; for (const [, draw] of R.roofItems(ST.clock)) draw(); return painted.filter(r => r.y < R.MAST.tip + 2 && Math.abs(r.x - R.MAST.x) > 3 && Math.abs(r.x - R.MAST.x) < 40).length; };
  const keep = W.radio, d0 = draws;
  W.radio = 0; assert.equal(rings(), 0, 'rings with the radio off');
  W.radio = 1; assert.ok(rings() > 0, 'no rings on air');
  W.radio = keep;
  GALA.on = false;
  assert.equal(draws - d0, 0, 'Math.random was asked');
});

check('the game plays the sound and does nothing else with the click', () => {
  const src = readFileSync(new URL('../../../src/engine/engine_stage.js', import.meta.url), 'utf8');
  const line = src.split('\n').find(l => l.includes('hit.thing'));
  assert.ok(line, 'the click never asks for a thing');
  assert.match(line, /pokeStageThing\(hit\.thing\)/);
  assert.match(line, /this\.playAudio\(sound\)/);
  assert.match(line, /return;\s*\}\s*$/, 'the click goes on after the poke, to the camera');
  assert.ok(src.indexOf('hit.thing') < src.indexOf('this.stageWatch(hit.who'), 'the camera moves before the thing answers');
});

// last, because it begins days of its own
check('a rack an answer has shut down says nothing but a click, and a screen behind the projection is not there to poke', () => {
  const day = answers => { gameStage.startDay({ dayIndex: 2, storyFlags: {}, mood: 'mood_normal_2', answers }); run(1); resetPokes(); quiet(); };
  const racks = () => pokeables().filter(t => t.kind === 'rack').sort((a, b) => a.x - b.x).map(t => { quiet(); return pokeThing(t.id); });
  day([{ id: 'srv_gabi_tipp_2b', k: 1 }]);
  const one = racks();
  assert.equal(one.filter(s => s === 'dead').length, 1, one.join());
  day([{ id: 'call_climate_emergency', k: 0 }]);
  assert.equal(racks().filter(s => s === 'dead').length + 1, 2, 'the last of the two is H.A.L.G.E.R.D.\'s own');
  assert.ok(pokeables().some(t => t.id === 'meetingTV'));
  day([]);
  assert.ok(racks().every(s => s === 'servers'));
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
