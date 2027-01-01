// The stage without a browser: the game clock, the catch-up and the mail hooks.
// node tools/bench/stage.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

let a = 7 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, CH, inbox, COFFEE_STATES } = await import('../../src/sim/state.js');
const state = await import('../../src/sim/state.js');
const { log } = await import('../../src/sim/life.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { AGE, DAY } = await import('../../src/week/calendar.js');
const cal = await import('../../src/week/calendar.js');
const stage = await import('../../src/stage.js');

const FRAME = 1 / 60;
const run = secs => { for (let i = 0; i < Math.round(secs / FRAME); i++) stepFrame(FRAME); };
let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); } };

// Wednesday, with the bucket under the leak since Monday and the plant fed on Tuesday
stage.startDay({ dayIndex: 3, storyFlags: { path_leak_bucket: 1, path_plant_coffee: 2, path_fire_rain: 3, path_dog_secret: true } });

check('the day is Wednesday', () => assert.equal(cal.DAY, 2));
check('ages count nights: Monday flag is 2, Tuesday flag is 1', () => {
  assert.equal(AGE.get('path_leak_bucket'), 2);
  assert.equal(AGE.get('path_plant_coffee'), 1);
});
check('a flag set today leaves no trace yet', () => assert.equal(AGE.has('path_fire_rain'), false));
check('a flag outside a week (true) leaves no trace', () => assert.equal(AGE.has('path_dog_secret'), false));
check('the morning line is in the log', () => assert.match(log[0].text, /^Mittwoch, 7:30/));

const lines0 = log.length, t0 = env.time;
run(60);
check('idle: a minute of real time moves the clock not at all', () => assert.equal(env.time, t0));
check('idle: no scene, no rare moment writes to the log', () => assert.equal(log.length, lines0));
check('idle: stage.idle() says so', () => assert.equal(stage.idle(), true));

stage.advance(30);
check('advance: the clock does not jump', () => assert.equal(env.time, t0));
run(1.9);
check('catch-up: after 1.9 s the half hour is not over', () => assert.ok(env.time < t0 + 30, `time ${env.time}`));
run(0.6);
check('catch-up: thirty minutes take 2.35 s (1.6 s + 1.5 s per hour, 2 to 4 s)', () => assert.equal(env.time, t0 + 30));
check('catch-up: the morning happened (people came in)', () => assert.ok(log.length > lines0, `${log.length} lines`));
const lines1 = log.length;
run(30);
check('after the catch-up the clock stands again', () => assert.equal(env.time, t0 + 30));
check('and nothing new is written while it stands', () => assert.equal(log.length, lines1));

stage.advance(15); run(1); stage.advance(15);
check('a second answer during a catch-up adds to the target', () => assert.equal(env.target, t0 + 60));
run(5);
check('both answers played: an hour in total', () => assert.equal(env.time, t0 + 60));

check('advance(0) and nonsense change nothing', () => { stage.advance(0); stage.advance(-5); stage.advance(NaN); assert.equal(env.target, t0 + 60); });
run(60);
check('idle for another minute: still no rare moment', () => assert.equal(env.time, t0 + 60));
stage.advance(9999); run(5);
check('the clock stops at the end of the stage day', () => assert.equal(env.time, stage.STAGE_END));

// the next day of the week, on the same page: everything as after a reload
stage.startDay({ dayIndex: 4, storyFlags: { path_leak_bucket: 1 } });
check('a second startDay begins at 7:30 again, the clock standing', () => { assert.equal(env.time, 450); assert.equal(env.target, 450); assert.equal(env.clock, 'game'); });
check('and the log holds only the new morning', () => { assert.equal(log.length, 1); assert.match(log[0].text, /^Donnerstag, 7:30/); });
check('nobody is left over from yesterday', () => assert.deepEqual(Object.values(CH).filter(c => c.visible).map(c => c.id), []));
stage.advance(60); run(4);
check('and the day runs from there', () => assert.equal(env.time, 510));

// mails: the game's ids only
const k = CH.kevin;
Object.assign(k, { visible: true, off: false, emote: null });
stage.mail('arrive', 'mail_bet_1', 'kevin_private');
check('a mail arrives: the stage knows who sent it', () => assert.deepEqual(inbox.mail, { id: 'mail_bet_1', src: { cast: 'kevin' }, step: 'arrive' }));
stage.mail('answer', 'mail_bet_1', 'kevin_private');
check('answered: the sender reacts', () => { assert.equal(inbox.mail.step, 'answer'); assert.equal(k.emote, 'idea'); });
stage.mail('close', 'mail_bet_1', 'kevin_private');
check('closed: the inbox is empty', () => assert.equal(inbox.mail, null));
stage.mail('arrive', 'mail_fridge_1', 'kitchen');
check('a mail id overrides its sender: the fridge, not "the kitchen"', () => assert.deepEqual(inbox.mail.src, { device: 'fridge' }));
stage.mail('arrive', 'mail_ceo_scam_1', 'ceo_impostor');
check('an unknown sender only drops the envelope', () => assert.deepEqual(inbox.mail.src, {}));
check('a step for another mail does not touch the open one', () => { stage.mail('expire', 'mail_other', 'boss'); assert.equal(inbox.mail.step, 'arrive'); });

// places: a scene names a place, and a misspelt name walks to undefined
const { ROOM, SP, PLACES, ROOMS, FLOORS, SETS, SET_IDS, WASHROOM, Y_BOTTOM, drawnRooms, placeNamed, LIFT_A, LIFT_B, LIFT_B_STOPS, STAIRWELL, FLOOR_Y, ST, STREET_Y, worldY, floorOfY, setAt, cabinX } = await import('../../src/sim/places.js');
const { readFileSync, readdirSync } = await import('node:fs');
const path = await import('node:path');
check('rooms on the IT floor come from the table, as the old formula had them', () => {
  const old = x => x < 300 ? 'kitchen' : x < 520 ? 'corridor' : 'it';
  for (let x = -100; x <= 1100; x += 0.25) assert.equal(ROOM(x), old(x), `x = ${x}`);
});
check('every floor and every set has rooms, every place a known floor or set', () => {
  assert.deepEqual(Object.keys(ROOMS).sort(), [...FLOORS, ...SET_IDS].sort());
  for (const [id, p] of Object.entries(PLACES)) assert.ok(FLOORS.includes(p.floor) || SET_IDS.includes(p.floor), id);
});
check('a set is one room as wide as itself, in a band of its own below the building', () => {
  let last = Y_BOTTOM;
  for (const id of SET_IDS) {
    assert.deepEqual(ROOMS[id], [[id, 0, SETS[id].w]], id);
    assert.ok(worldY(id, 18) > last, `${id} overlaps what is above it`); last = worldY(id, 190);
    for (const y of [19, 128, 189]) assert.deepEqual([floorOfY(worldY(id, y)), setAt(worldY(id, y))], [id, id], `${id} at ${y}`);
  }
  for (const f of FLOORS) assert.equal(setAt(worldY(f, 128)), null, f);
});
check('the washroom\'s things stand inside it, left to right, the cabins clear of the window', () => {
  const W = WASHROOM, w = SETS.washroom.w, [mx, mw] = W.mirror, right = W.cabin0 + W.cabins * W.cabinW + 3;
  const order = [8, W.door, W.door + 18, mx, W.sinks[0], W.sinks[1] + 22, mx + mw, W.towels, W.towels + 12, W.window, W.window + 22, W.cabin0, right, w - 8];
  assert.deepEqual(order.filter((x, i) => i && x < order[i - 1]), [], order.join(' '));
  for (const id of ['washIn1', 'washIn2', 'washIn3']) assert.equal(PLACES[id].x, cabinX(+id.slice(-1) - 1), id);
});
check('every floor is covered from 0 to 900 by its rooms, without a gap or an overlap', () => {
  for (const f of FLOORS) {
    const d = drawnRooms(f); let x = 0;
    for (const [id, a, b] of d) { assert.equal(a, x, `${f}.${id} starts at ${a}, the room before ends at ${x}`); assert.ok(b > a, `${f}.${id}`); x = b; }
    assert.equal(x, 900, `${f} ends at ${x}`);
    const ids = ROOMS[f].map(r => Array.isArray(r) ? r[0] : r);
    assert.equal(new Set(ids).size, ids.length, `${f}: a room id twice`);
  }
});
check('lift A and the stairs stand in the same room on every floor, lift B outside', () => {
  for (const f of FLOORS) {
    const d = drawnRooms(f), at = x => d.find(([, a, b]) => x >= a && x < b)?.[0];
    assert.equal(at(LIFT_A), at(STAIRWELL), `${f}: lift A and the stairs in different rooms`);
    assert.equal(at(LIFT_B), undefined, `${f}: lift B stands inside the building`);
  }
  for (const f of LIFT_B_STOPS) assert.ok(FLOORS.includes(f), f);
  assert.ok(!LIFT_B_STOPS.includes('og2') && !LIFT_B_STOPS.includes('ug'), 'lift B has no door on the IT floor and no basement');
});
check('the floors stack without gaps in one world, the IT floor at 0', () => {
  assert.equal(FLOOR_Y.og2, 0);
  for (let i = 1; i < FLOORS.length; i++) assert.equal(FLOOR_Y[FLOORS[i]] - FLOOR_Y[FLOORS[i - 1]], ST, FLOORS[i]);
  for (const f of FLOORS) { assert.equal(floorOfY(worldY(f, 128)), f, f); assert.equal(floorOfY(worldY(f, 19)), f, `${f} slab`); }
  assert.ok(STREET_Y > worldY('eg', 128) && STREET_Y < worldY('ug', 60), 'the street runs between the ground floor and the basement');
});
check('every place a scene walks to exists', () => {
  // all of src/: the traces carry most of the scenes since 1d
  const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(`${d}/${e.name}`) : e.name.endsWith('.js') ? [`${d}/${e.name}`] : []);
  const missing = []; let seen = 0;
  // the house's own errands (sim/goings.js) and what it does about the day
  // (sim/noticing.js) go through planTo, on any floor
  // and so does a life (src/lives/): which of its walks are the IT floor's
  // alone, tools/bench/lives.test.mjs holds
  const anyFloor = f => f === 'src/sim/goings.js' || f === 'src/sim/noticing.js' || f.startsWith('src/lives/');
  for (const f of walk('src')) for (const m of readFileSync(f, 'utf8').matchAll(/\['go', '(\w+)'/g)) { seen++; if (!(anyFloor(f) ? PLACES : SP)[m[1]]) missing.push(`${f}: ${m[1]}`); }
  assert.deepEqual(missing, []);
  assert.ok(seen > 100, `only ${seen} walks found: is the pattern still right?`);
});
check('a room spot and a door can be named like a place', () => {
  assert.deepEqual(placeNamed('ug.server'), { floor: 'ug', x: 640, y: 128 });
  assert.deepEqual(placeNamed('og5.liftB'), { floor: 'og5', x: LIFT_B, y: 114 });
  assert.equal(placeNamed('fridge').floor, 'og2');
  assert.equal(placeNamed('og2.nowhere'), undefined);
});

// modules: one that only registers itself on the hooks is never loaded if nothing imports it,
// and the identity pages import every module themselves, so only this sees it
// `stop` names files whose imports are not followed: the director page's own
const reached = (roots, stop = () => false) => {
  const { dirname, join, normalize } = path;
  const seen = new Set(), todo = [...roots];
  while (todo.length) { const f = normalize(todo.pop()); if (seen.has(f)) continue; seen.add(f); if (stop(f)) continue;
    for (const m of readFileSync(f, 'utf8').matchAll(/^import[^'"]*['"]([^'"]+)['"]/gm)) todo.push(join(dirname(f), m[1])); }
  return seen;
};
check('every module is reached from main.js, stage.js or embed.js', () => {
  const { join } = path;
  const all = (function walk(d) { return readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.js') ? [join(d, e.name)] : []); })('src');
  const seen = reached(['src/main.js', 'src/stage.js', 'src/embed.js']);
  assert.deepEqual(all.filter(f => !seen.has(f)), []);
});
// The game loads embed.js and the director page main.js. A drawing that only
// registers itself is drawn only where it is imported - render/traces.js once
// was nowhere - so whatever the page reaches, the game must reach too, all but
// the page's own controls (ui/, scene/) and main.js itself.
check('the game\'s entry reaches every module the director page draws with', () => {
  const controls = f => f.startsWith('src/ui/') || f.startsWith('src/scene/');
  const game = reached(['src/embed.js']), page = reached(['src/main.js'], controls);
  assert.ok(page.size > 60, `the page reaches only ${page.size} modules: is the walk still right?`);
  assert.deepEqual([...page].filter(f => f !== 'src/main.js' && !controls(f) && !game.has(f)), []);
});

// texts: the stage writes keys; a key that is missing shows up as the key itself, at 0 errors
const { de } = await import('../../src/text/de.js');
const { en } = await import('../../src/text/en.js');
const { DAY_IDS } = await import('../../src/week/calendar.js');
const AREAS = ['routine', 'random', 'world', 'pet', 'trace', 'sign', 'morning', 'day', 'name', 'label', 'room', 'poke', 'where', 'cold'];
const BUILT = ['morning', 'day', 'name', 'label', 'room', 'floor', 'life'];   // keys put together at runtime from an id (life: tools/bench/lives.test.mjs)
const srcFiles = (function walk(d) { return readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (e.name === 'text' ? [] : walk(`${d}/${e.name}`)) : e.name.endsWith('.js') ? [`${d}/${e.name}`] : []); })('src');
const used = new Map();
for (const f of srcFiles) for (const m of readFileSync(f, 'utf8').matchAll(/'((?:[a-z]+)\.[a-z0-9_.]+)'/g)) if (AREAS.includes(m[1].split('.')[0])) used.set(m[1], f);
const holes = s => [...s.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(',');
check('every key the code names is in the German tree', () => {
  assert.deepEqual([...used].filter(([k]) => de[k] === undefined).map(([k, f]) => `${f}: ${k}`), []);
  assert.ok(used.size > 120, `only ${used.size} keys found: is the pattern still right?`);
});
check('both trees carry the same keys and the same {holes}', () => {
  assert.deepEqual(Object.keys(en).filter(k => de[k] === undefined), [], 'only in English');
  assert.deepEqual(Object.keys(de).filter(k => en[k] === undefined), [], 'only in German');
  assert.deepEqual(Object.keys(de).filter(k => holes(de[k]) !== holes(en[k])), [], 'holes differ');
});
check('no key stands twice in a tree (the later one wins, and nothing says so)', () => {
  // an object literal takes a repeated key without a word: the gala's banner
  // once took sign.gala, and Friday's poster upstairs read SYNERGY-GALA
  for (const f of ['src/text/de.js', 'src/text/en.js']) {
    const keys = [...readFileSync(f, 'utf8').matchAll(/^\s*'([a-z]+\.[a-z0-9_.]+)':/gm)].map(m => m[1]);
    assert.deepEqual(keys.filter((k, i) => keys.indexOf(k) !== i), [], f);
    assert.ok(keys.length > 150, `${f}: only ${keys.length} keys read: is the pattern still right?`);
  }
});
// the wall calendar's month, put together where it is painted
const MONTHS = srcFiles.some(f => readFileSync(f, 'utf8').includes('`sign.month.${')) ? Array.from({ length: 12 }, (_, i) => `sign.month.${i + 1}`) : [];
check('no text is left that nothing writes', () => {
  const runtime = new Set([...FLOORS.map(f => `where.${f}`), ...COFFEE_STATES.map(s => `poke.coffee_${s}`), ...MONTHS]);
  assert.deepEqual(Object.keys(de).filter(k => !BUILT.includes(k.split('.')[0]) && !runtime.has(k) && !used.has(k)), []);
});
check('every figure, weekday and room has its words', () => {
  const want = [...Object.keys(CH).flatMap(id => [`name.${id}`, `label.${id}`]), ...DAY_IDS.flatMap(d => [`day.${d}`, `morning.${d}`]),
    ...Object.values(ROOMS).flat().map(r => `room.${Array.isArray(r) ? r[0] : r}`), ...FLOORS.flatMap(f => [`floor.${f}`, `where.${f}`]),
    ...COFFEE_STATES.map(s => `poke.coffee_${s}`), ...MONTHS];
  assert.deepEqual(want.filter(k => de[k] === undefined), []);
  // two buttons side by side with one name: the roof had it, and the third floor
  for (const [l, words] of Object.entries({ de, en })) for (const [f, rooms] of Object.entries(ROOMS)) {
    const names = rooms.map(r => words[`room.${Array.isArray(r) ? r[0] : r}`]);
    assert.deepEqual(names.filter((n, i) => names.indexOf(n) !== i), [], `${l} ${f}`);
  }
});

check('every state the code gives the coffee machine is a known one', () => {
  const set = new Set();
  // src/staging names the game's pool `coffee` and its place: not the machine
  for (const f of srcFiles.filter(f => !f.includes('/staging/'))) for (const m of readFileSync(f, 'utf8').matchAll(/coffee(?: ===? |: )'([a-z]+)'/g)) set.add(m[1]);
  // what is painted on its display, whatever an event writes there (src/staging/displays.js);
  // a text and the crack in it are an event's alone, the machine is never in them
  for (const m of readFileSync(srcFiles.find(f => f.endsWith('/render/live.js')), 'utf8').matchAll(/\bstate === '([a-z]+)'/g)) if (!['text', 'cracked'].includes(m[1])) set.add(m[1]);
  assert.ok(set.size >= 6, `only ${set.size} found: is the pattern still right?`);
  assert.deepEqual([...set].filter(s => !COFFEE_STATES.includes(s)), []);
});

// GlobalCorp FM: the game says when the station is on air, the radio on
// Müller's desk shows it, and nothing else moves
check('the station on air lights the radio on Müller\'s desk, and off puts it out', () => {
  const { W } = state, lines = log.length, t = env.time;
  stage.radio(true); assert.equal(W.radio, 1);
  stage.radio(true); assert.equal(W.radio, 1);
  stage.radio(false); assert.equal(W.radio, 0);
  stage.radio(1); stage.radio(0); assert.equal(W.radio, 0);
  assert.equal(log.length, lines); assert.equal(env.time, t);
});

// The numbers are the game's: the stage's own routines count along (Chantal
// hands in a ticket), and the board would say something else than the bar.
check('the board counts the game\'s tickets, whatever the routines add', () => {
  const { W, vals } = state;
  const before = vals.tickets;
  stage.keepValues(); assert.equal(vals.tickets, before, 'kept a number nobody has given');
  stage.values({ l: 10, a: 20, b: 30, tickets: 3, hideTickets: true });
  vals.tickets++; vals.a += 2;
  stage.keepValues();
  assert.deepEqual([vals.l, vals.a, vals.b, vals.tickets], [10, 20, 30, 3]);
  assert.equal(W.hideTickets, true);
  stage.values({ tickets: 4 }); assert.equal(vals.tickets, 4); assert.equal(W.hideTickets, true, 'a number given alone shows the count again');
  stage.values({ hideTickets: false }); assert.equal(W.hideTickets, false); assert.equal(vals.tickets, 4);
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
