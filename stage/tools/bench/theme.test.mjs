// What a theme week leaves standing in the house, and who waits about in it
// (src/sim/theme-left.js): every thing belongs to an answer of a chat and
// stands where that answer's played scene has put it, no two of a week lie
// over each other, nothing stands in the way of somebody's place, and outside
// such a week there is none of it.
// node tools/bench/theme.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';
import * as forms from './forms.mjs';

let a = 23 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {}, painted = [], saved = [];
let at = [0, 0], forForms = false;
const own = {
  fillRect(x, y, w, h) { if (forForms) { forms.painted.push({ x, y, w, h }); return; } painted.push([x + at[0], y + at[1], w, h, ctx.fillStyle]); },
  save() { saved.push([...at]); }, restore() { at = saved.pop() || [0, 0]; }, translate(x, y) { at = [at[0] + x, at[1] + y]; }
};
const ctx = fakeContext(own, { width: 8 });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop, appendChild: noop, remove: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { env } = await import('../../src/sim/state.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { GALA } = await import('../../src/sim/gala.js');
const { PLACES, roomAt } = await import('../../src/sim/places.js');
const { WAYS, blocksOn, inBlock } = await import('../../src/sim/ways.js');
const { hooks } = await import('../../src/core/hooks.js');
const { SHEETS } = await import('../../src/art/sprites.js');
const { PICS } = await import('../../src/art/pics.js');
const { EFFECTS } = await import('../../src/art/effects.js');
const { SITE_THINGS } = await import('../../src/art/site.js');
const { PAL } = await import('../../src/art/sprites.js');
const { asScript } = await import('../../src/art/leftovers.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { THEME, setTheme, themeChat } = await import('../../src/week/theme.js');
const { setDay, setGiven } = await import('../../src/week/calendar.js');
const L = await import('../../src/sim/theme-left.js');
const R = await import('../../src/render/theme-left.js');
const E = await import('../../src/embed.js');
const K = await import('../../src/render/pokes.js');
const { THEME_KINDS } = await import('../../src/render/pokes-theme.js');
const ST = await import('../../src/sim/state.js');
const M = await import('../../src/render/marks.js');
const MO = await import('../../src/sim/moments.js');
const LV = await import('../../src/render/live.js');
const SP = await import('../../src/sim/snowprints.js');
const { MAN, PATH, SNOW, stepSnow } = await import('../../src/sim/snow.js');
const { HEAP } = await import('../../src/sim/leaves.js');
const { wornAt } = await import('../../src/render/snow.js');
const { VAN } = await import('../../src/sim/goings.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { drawFloorLive, houseLights } = await import('../../src/render/house.js');
const { worldY } = await import('../../src/sim/places.js');
const { DOOR, EVENING, resetEvening } = await import('../../src/sim/evening.js');
const { CASES, THEME_IDS, THEMES } = await import('../../../src/engine/themes.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 24).join('\n        ')); } };
const FLOORS = ['roof', 'og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];
const chats = Object.fromEntries(await Promise.all(['de', 'en'].map(async l => [l, new Map(Object.values(await import(new URL(`../../../src/data/${l}/data_sidequests.js`, import.meta.url))).flat(3).filter(e => e?.theme).map(e => [e.id, e]))])));
const px = f => { painted.length = 0; at = [0, 0]; f(); const s = new Set(); for (const [x, y, w, h] of painted) for (let i = Math.round(x); i < x + w; i++) for (let j = Math.round(y); j < y + h; j++) s.add(`${i}:${j}`); return s; };
const all = Object.entries(L.THEME_LEFT).flatMap(([theme, list]) => list.map(q => ({ theme, q, name: `${theme} ${q.by.join('/')} ${q.p ?? q.k} ${q.floor} ${q.x}` })));

E.mountStage(el()); E.playStage(true); SHEETS.kept = false;
const start = (day, theme, answers = [], o = {}) => E.gameStage.startDay({ dayIndex: day, answers, storyFlags: {}, seen: [], mood: 'mood_normal_1', run: 1, month: 6, theme, ...o });
const week = (id, cast, o = {}) => ({ id, cast, guest: id === 'visit' ? cast[0] : null, audit: id === 'audit' ? ['cellar', 'roof', 'books', 'roof'] : [], ...o });
const answered = (id, list) => list.map(([c, k, ago = 0]) => ({ id: themeChat(id, c), k, ago }));

console.log('\nWhat the answers leave');
check('every thing belongs to an answer of a chat, in both trees', () => {
  const bad = all.filter(({ theme, q }) => ['de', 'en'].some(l => !chats[l].get(themeChat(theme, q.by[0]))?.results?.[q.by[1]]));
  assert.deepEqual(bad.map(b => b.name), []); assert.deepEqual(Object.keys(L.THEME_LEFT).sort(), [...THEME_IDS].sort());
});
check('everything has a painter and stands inside the house', () => {
  assert.deepEqual(all.filter(({ q }) => !(q.k === 'pic' ? PICS[q.p] : SITE_THINGS[q.k] ?? EFFECTS[q.k]) || !FLOORS.includes(q.floor) || q.x < 4 || q.x + q.w > 896).map(b => b.name), []);
});
check('it stands where the scene of its answer has put it', () => {
  // `later` and `day`-long company is the house's own, and so is a note on a wall
  const own = new Set(['warm/egon note', 'cuff/yellow cuffcase', 'biscuits/more finecookies', 'pool/roof steam', 'pool/cellar steam', 'clean/robot norbert', 'singing/markus singfish', 'singing/chantal singfish', 'lift/coins coinbox', 'plants/plastic plasticpalm', 'water/ration strokelist']);
  const bad = all.filter(({ q }) => !q.later && !own.has(`${q.by.join('/')} ${q.p ?? q.k}`)).filter(({ theme, q }) => {
    const row = STAGE_ACTS[themeChat(theme, q.by[0])], part = row?.after?.[q.by[1]];
    return !(part?.things ?? []).some(th => th.k === q.k && (q.k !== 'pic' || th.p === q.p) && th.floor === q.floor && Math.abs(th.x - q.x) <= 1 && Math.abs(th.y - q.y) <= 1);
  });
  assert.deepEqual(bad.map(b => b.name), []);
});
check('no two of one week lie over each other, however its cases go', () => {
  const drawn = all.map(b => ({ ...b, px: px(() => asScript(b.q.k, b.q, b.q.x, 3)) })), bad = [];
  // the steam, the crumbs and the sand are nobody's shape
  const soft = new Set(['steam', 'crumbs', 'sandheap', 'hens', 'cable']);
  for (const [i, m] of drawn.entries()) for (const n of drawn.slice(i + 1)) if (m.theme === n.theme && m.q.floor === n.q.floor && m.q.by[0] !== n.q.by[0] && m.q.gives !== n.q.by[0] && n.q.gives !== m.q.by[0] && !soft.has(m.q.k) && !soft.has(n.q.k)) {
    const both = [...m.px].filter(k => n.px.has(k)).length; if (both) bad.push(`${m.name} and ${n.name}: ${both}`);
  }
  assert.deepEqual(bad, []);
});
check('what is walked round leaves everybody\'s place free', () => {
  const bad = [];
  for (const { q, name } of all.filter(b => b.q.stands)) for (const [id, p] of Object.entries(PLACES)) if (p.floor === q.floor && p.x > q.x - 2 && p.x < q.x + q.w + 2 && p.y > q.y - 5 && p.y < q.y + 1) bad.push(`${name}: ${id} ${p.x},${p.y}`);
  assert.deepEqual(bad, []);
});

console.log('\nWhen it stands');
check('outside a theme week there is none of it, and nobody', () => {
  start(3, null, answered('audit', [['hens', 'roof', 1]])); assert.deepEqual([L.themeThings(), L.themeStays(), FLOORS.flatMap(f => R.themeItems(f, 1)), FLOORS.flatMap(f => L.themeBlocks(f))], [[], [], [], []]);
});
check('it comes with the answer and stays to the end of the week, or only for that day', () => {
  const cast = ['hens', 'pool', 'beach', 'gnomes'], on = (day, answers) => { start(day, week('audit', cast), answers); return L.themeThings().filter(q => q.by).map(q => q.by.join('/')); };
  assert.deepEqual(on(1, []), []); assert.deepEqual(on(1, answered('audit', [['hens', 'roof']])), ['hens/roof']); assert.deepEqual(on(5, answered('audit', [['hens', 'roof', 4], ['pool', 'cellar', 3]])), ['hens/roof', 'pool/cellar', 'pool/cellar']);
  start(2, week('visit', CASES && ['thermos', 'ladder', 'rule', 'cuff']), answered('visit', [['thermos', 'blue', 1]])); assert.deepEqual(L.themeThings(), []);
});
check('Herr Niemann has one more note every day, and a plant from the second on', () => {
  const n = ago => { start(1 + ago, week('audit', ['niemann', 'pool', 'beach', 'gnomes']), answered('audit', [['niemann', 'cellar', ago]])); return L.themeThings().map(q => q.p ?? q.k).filter(k => k === 'note' || k === 'cactus').length; };
  assert.deepEqual([0, 1, 2, 3].map(n), [2, 4, 5, 5]);
});
check('one carton fewer in the office for every one that has found somebody, none on Friday', () => {
  const cast = ['warm', 'heavy', 'ticking', 'mine'], n = (day, list) => { start(day, week('move', cast), answered('move', list)); return L.themeThings().filter(q => q.k === 'movebox' && !q.by && q.label !== '17').length; };
  assert.deepEqual([n(1, []), n(2, [['warm', 'egon', 1]]), n(3, [['warm', 'egon', 2], ['heavy', 'kevin', 1]]), n(4, [['warm', 'egon', 3], ['heavy', 'kevin', 2], ['ticking', 'boss', 1]]), n(5, [])], [4, 3, 2, 1, 0]);
});
check('a scene in the room clears it, one elsewhere does not, and the gala has the ground floor', () => {
  start(4, week('audit', ['pool', 'hens', 'beach', 'gnomes']), answered('audit', [['pool', 'cellar', 3], ['pinball', 'books', 2]]));
  const seen = f => R.themeItems(f, 1).length;
  try {
    assert.deepEqual([seen('ug'), seen('eg')], [2, 1]);
    SCENE.id = 'sq_x'; SCENE.at = 'fuseBox'; assert.deepEqual([seen('ug'), seen('eg'), L.themeBlocks('ug').length], [0, 1, 0]);
    SCENE.id = 'sq_y'; SCENE.at = 'racks'; assert.deepEqual([seen('ug'), seen('eg')], [2, 1]);
    SCENE.id = null; SCENE.at = null; GALA.on = true; assert.equal(seen('eg'), 0);
  } finally { SCENE.id = null; SCENE.at = null; GALA.on = false; }
});

console.log('\nWhat the sheet of the morning says stands there');
forForms = true; const FORMS = await forms.formsOn(FLOORS); forForms = false; ST.W.power = 0; start(1, null);
const sheets = Object.fromEntries(await Promise.all(['de', 'en'].map(async l => [l, (await import(new URL(`../../../src/data/${l}/data_weeks.js`, import.meta.url))).weeks])));
const told = (id, telling, day, list = [], o = {}) => { start(day, week(id, Object.keys(THEMES[id].cases).slice(0, 4), { telling, ...o }), answered(id, list)); return L.themeThings().filter(q => !q.by && (q.k !== 'movebox' || q.label === '17')); };
const roomsOf = list => [...new Set(list.map(q => `${q.floor}.${roomAt(q.floor, q.x + q.w / 2)}`))];
check('carton 17 stands every day where the sheet of that telling has it, in both trees', () => {
  // the sheet's own words, and the room they mean: a sheet rewritten wants a box moved
  const WORDS = [
    [[/im Flur/, /in the corridor/, 'og2.corridor'], [/im dritten Stock/, /on the third floor/, 'og3.corridor'], [/in der Kantine/, /in the canteen/, 'eg.canteen'], [/auf dem Dach/, /on the roof/, 'roof.roof'], [/vor der IT/, /outside the IT/, 'og2.corridor']],
    [[/wieder aufgetaucht/, /turned up again/, 'eg.reception'], [/im Keller.*feucht/, /in the cellar.*damp/, 'ug.corridor'], [/an einer Besprechung/, /attended a meeting/, 'og1.meeting'], [/auf dem Parkplatz von Dr\. Wichtig.*Strafzettel/, /in Dr Wichtig's parking space.*ticket/, 'eg.parking'], [/vor der IT.*klebt etwas/, /outside the IT.*stuck to it/, 'og2.corridor']]
  ];
  const bad = [];
  for (const [telling, days] of WORDS.entries()) for (const [i, [de, en, room]] of days.entries()) {
    for (const [l, re] of [['de', de], ['en', en]]) if (!re.test(sheets[l].move.seventeen[telling][i])) bad.push(`${l} ${telling}.${i}: ${sheets[l].move.seventeen[telling][i]}`);
    const list = told('move', telling, i + 1), at = roomsOf(list)[0]?.replace(/^roof\..*/, 'roof.roof'); if (list.length !== 1 || at !== room) bad.push(`${telling}.${i}: ${list.length} in ${at}, not ${room}`);
  }
  assert.deepEqual(bad, []);
  const [, two] = L.SEVENTEEN; assert.deepEqual(two.map(q => [!!q.wet, !!q.fined, !!q.noted]), [[false, false, false], [true, false, false], [false, false, false], [false, true, false], [false, false, true]]);
});
check('on Friday it waits where its chat has it, and is gone from there with the answer', () => {
  for (const [telling, chat] of [[0, 'end_1'], [1, 'end_2']]) {
    const [q] = told('move', telling, 5), own = STAGE_ACTS[themeChat('move', chat)].things.find(th => th.k === 'movebox'); assert.deepEqual([q.floor, q.x, q.y, q.label, q.depth], [own.floor, own.x, own.y, own.label, own.depth], `${chat}: it jumps as the chat opens`);
    for (const k of Object.keys(chats.de.get(themeChat('move', chat)).results)) assert.deepEqual(told('move', telling, 5, [[chat, k]]), [], `${chat}/${k}`);
    assert.equal(told('move', telling, 5, [[telling ? 'end_1' : 'end_2', 'leave']]).length, 1, 'the other telling\'s chat took it away');
  }
});
check('the carpet and the forty folders come with their sheet, in the one telling that has them', () => {
  const on = (id, telling) => [1, 2, 3, 4, 5].map(d => told(id, telling, d).length);
  assert.deepEqual([on('visit', 0), on('visit', 1), on('audit', 0), on('audit', 1), on('cuts', 0), on('cuts', 1)], [[0, 0, 4, 4, 4], [0, 0, 0, 0, 1], [0, 1, 1, 1, 1], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]);
  for (const [l, four, forty] of [['de', /vor allen vier Eing.ngen.*kurz/, /40 Ordner geliefert/], ['en', /all four entrances.*short/, /delivered 40 folders/]]) { assert.match(sheets[l].visit.days[0][2].text, four); assert.match(sheets[l].audit.days[0][1].text, forty); }
  assert.equal(L.CARPETS.length, 4); assert.equal(L.FORTY.flatMap(q => q.piles).reduce((n, k) => n + k, 0), 40); assert.deepEqual([roomsOf(L.FORTY), new Set(L.CARPETS.map(q => `${q.floor}${q.x}`)).size], [['og1.meeting'], 4]);
  // hardly a step long, and flat: everything stands on it
  assert.ok(L.CARPETS.every(q => q.w < 30 && q.depth < 10 && !q.stands));
});
check('the lectern stands in the foyer all of the second Friday, where the speech is given', () => {
  for (const [l, re] of [['de', /hat die Rede fertig.*Name einzusetzen/], ['en', /finished the speech.*name still has to go in/]]) assert.match(sheets[l].visit.days[1][4].text, re);
  const [q] = told('visit', 1, 5), own = STAGE_ACTS[themeChat('visit', 'end_2')], at = th => [th.k, th.floor, th.x, th.y, th.depth]; assert.deepEqual(roomsOf([q]), ['eg.reception']);
  const bad = [];
  for (const [name, things] of [['the opening', own.things], ...Object.entries(own.after).map(([k, p]) => [k, p.things])]) if (things.filter(th => th.k === q.k).length !== 1 || String(at(things.find(th => th.k === q.k))) !== String(at(q))) bad.push(name);
  assert.deepEqual(bad, [], 'it jumps, or is gone');
  for (const k of Object.keys(chats.de.get(themeChat('visit', 'end_2')).results)) assert.equal(told('visit', 1, 5, [['end_2', k]]).length, 1, `${k}: carried off after the speech`);
});
const SAID = [...L.SEVENTEEN.flat(), ...L.CARPETS, ...L.FORTY, ...L.LECTERN];
check('each of it has a painter, stays inside its room and where it is drawn', () => {
  const bad = [];
  for (const q of SAID) {
    const own = px(() => asScript(q.k, q, q.x, 3)), xs = [...own].map(k => Number(k.split(':')[0])), ys = [...own].map(k => Number(k.split(':')[1])), name = `${q.k} ${q.floor} ${q.x}`;
    if (!own.size || Math.min(...xs) < q.x - 1 || Math.max(...xs) > q.x + q.w || Math.max(...ys) > q.y + 8) bad.push(`${name}: ${Math.min(...xs)}-${Math.max(...xs)}`);
    // (outside the IT it stands in the door, as its chat has it)
    if (q.x !== 498 && roomAt(q.floor, q.x) !== roomAt(q.floor, q.x + q.w - 1)) bad.push(`${name}: in two rooms`);
  }
  assert.deepEqual(bad, []);
});
check('it leaves everybody\'s place, the week\'s own things and the snow\'s alone', () => {
  const bad = [], hits = (q, [x0, x1, y0, y1]) => q.x < x1 && q.x + q.w > x0 && q.y - 5 < y1 && q.y + 1 > y0;
  start(1, null);
  for (const q of SAID.filter(b => b.stands)) {
    // the boss's own place: his car has it on any other day, and nobody walks to it while the box is there
    for (const [id, p] of Object.entries(PLACES)) if (id !== 'parkingCeo' && p.floor === q.floor && p.x > q.x - 2 && p.x < q.x + q.w + 2 && p.y > q.y - 5 && p.y < q.y + 1) bad.push(`${q.floor} ${q.x}: ${id} ${p.x},${p.y}`);
    if (!q.fined) for (const b of blocksOn(q.floor)) if (hits(q, [b[0] + 5, b[1] - 5, b[2] + 2.5, b[3] - 2.5])) bad.push(`${q.floor} ${q.x}: in ${b}`);
    if (q.floor === 'eg') { if (q.y > PATH.to[1] - 8 && q.x < PATH.to[0] + 6 && q.x + q.w > 540) bad.push(`${q.x}: on Egon's path`); if (Math.abs(q.x + 12 - MAN.x) < 34 || Math.abs(q.x + 12 - HEAP.x) < 34) bad.push(`${q.x}: in the snowman or the leaves`); if (q.y > VAN.y - 8) bad.push(`${q.x}: in the van's lane`); }
  }
  const mine = [...L.SEVENTEEN.flat()].map(q => ({ q, px: px(() => asScript(q.k, q, q.x, 3)) })), moved = [...L.THEME_LEFT.move.filter(t => !/^end_/.test(t.by[0]) && !/steam|cable/.test(t.k)), ...L.pileOf(0)];
  for (const t of moved) { const own = px(() => asScript(t.k, t, t.x, 3)); for (const m of mine) if (m.q.floor === t.floor && [...m.px].some(k => own.has(k))) bad.push(`${t.by ?? 'pile'} ${t.k} over 17 at ${m.q.floor} ${m.q.x}`); }
  assert.deepEqual(bad, []);
});
check('where a decision has put something on the very spot it makes way, and only there', () => {
  // every thing a decision can leave, painted: what meets one of these by more than an edge is
  // named in its `yields`, or stands before it or behind, which is no harm
  const BESIDE = { 'movebox og2 440': ['donerRags'], 'movebox og1 614': [], 'movebox eg 104': ['gateOpen', 'gateNoted', 'gateTaped'], 'movebox eg 676': ['foodTruck'], 'movebox ug 430': ['deliveryTowers'], 'folderpile og1 603': ['koiBarrel', 'idleBeamer', 'waspCircles'],
    // (a note on the counter, and whoever speaks stands before it)
    'rostrum eg 432': ['fakeNote'] };
  const met = SAID.map(q => { const name = `${q.k} ${q.floor} ${q.x}`, own = px(() => asScript(q.k, q, q.x, 3)), by = new Set(); for (const o of FORMS) if (o.floor === q.floor) { let n = 0; for (const k of own) if (o.px.has(k)) n++; if (n > 20) by.add(o.thing ?? o.name); } return [name, q, [...by].sort()]; });
  assert.ok(FORMS.length > 200, `${FORMS.length}`);
  assert.deepEqual(met.flatMap(([name, q, by]) => by.filter(k => !q.yields.includes(k) && !BESIDE[name]?.includes(k)).map(k => `${name}: ${k}`)), [], 'two things on one spot');
  const all = new Set(FORMS.map(o => o.thing)); assert.deepEqual(met.flatMap(([name, q]) => q.yields.filter(k => !all.has(k)).map(k => `${name}: ${k}`)), [], 'makes way for what nobody leaves');
  const was = hooks.thingShown; start(1, null);
  try { for (const [name, q] of met) { hooks.thingShown = k => q.yields.includes(k); assert.equal(L.themeShown(q), !q.yields.length, name); hooks.thingShown = k => !q.yields.includes(k); assert.equal(L.themeShown(q), true, `${name}: for something that is not in its way`); } } finally { hooks.thingShown = was; }
  // through the game: the milk of two calls stands on Monday's place of it
  start(1, week('move', Object.keys(THEMES.move.cases).slice(0, 4), { telling: 1 }), [{ id: 'call_fridge_1', k: 1, ago: 0 }, { id: 'call_fridge_2a', k: 1, ago: 0 }]); assert.ok(hooks.thingShown('milkPallets')); assert.equal(R.themeItems('eg', 1).length, 0, 'the carton stands in the milk');
});
check('on the boss\'s place it stands instead of his car, and gives it back to a scene there', () => {
  const at = (telling, day) => { told('move', telling, day); return M.gonePieces().has('bossCar'); };
  assert.deepEqual([1, 2, 3, 4, 5].map(d => at(1, d)), [false, false, false, true, false]); assert.deepEqual([1, 2, 3, 4, 5].map(d => at(0, d)), [false, false, false, false, false]);
  const cat = MO.MOMENTS.find(m => m.id === 'cat'); told('move', 0, 4); env.time = 600; const calm = cat.ok(); told('move', 1, 4); env.time = 600;
  assert.deepEqual([calm, cat.ok()], [true, false], 'the cat climbs on a car that is not there');
  const box = () => R.themeItems('eg', 1).length, car = () => !M.gonePieces().has('bossCar');
  try { assert.deepEqual([box(), car()], [1, false]); SCENE.id = 'sq_x'; SCENE.at = 'parkingCeo'; assert.deepEqual([box(), car()], [0, true]); SCENE.id = 'sq_y'; SCENE.at = 'muellerSeat'; assert.deepEqual([box(), car()], [1, false]); } finally { SCENE.id = null; SCENE.at = null; }
  // a scene elsewhere on the car park has the room as well, and then he has parked as ever
  try { SCENE.id = 'sq_z'; SCENE.at = 'parking'; assert.deepEqual([box(), car()], [0, true], 'neither the box nor the car stands there'); } finally { SCENE.id = null; SCENE.at = null; }
  // and it was never there: no dry patch under it in the snow, no track out of it
  const tracks = () => { SNOW.kind = 'lies'; env.time = 480; stepSnow(); SP.layEarly(); let n = 0; for (let x = PLACES.parkingCeo.x + 26; x < PLACES.parkingCeo.x + 70; x += 2) for (let y = 130; y < 168; y++) n += SP.trodAt('eg', x, y) > 0.9 ? 1 : 0; return n; };
  // (told by whoever paints: asked for every pixel of the car park, the picture stood for half a second)
  assert.doesNotMatch(String(wornAt), /hooks/);
  const dry = () => { const { x, y } = PLACES.parkingCeo; let n = 0; for (let i = x - 30; i < x + 30; i += 2) n += wornAt(i, y - 3, L.boxParks()) === 1.3 ? 1 : 0; return n; };
  told('move', 0, 4); const his = tracks(), patch = dry(); told('move', 1, 4); assert.deepEqual([patch > 10, dry()], [true, 0], `a dry patch where no car has stood (${patch} with one)`); assert.deepEqual([his > 20, tracks()], [true, 0], `his car has left tracks it cannot have left (${his} with the car there)`);
});

console.log('\nThe week of cuts');
const lampsOf = f => (f === 'og2' ? LV.IT_LAMPS : STOREYS[f].lamps), LAMP = '255,244,214';
check('every second lamp of a row is off, and its light with it; outside the week they all burn', () => {
  const allOn = () => { for (const k of Object.keys(ST.W.lights)) ST.W.lights[k] = true; for (const k of Object.keys(ST.W.lightStart)) ST.W.lightStart[k] = 0; ST.W.flickOn = 1; };
  const burning = f => { env.time = 600; allOn(); const lit = f === 'og2' ? LV.lightsNow(1).filter(l => l.c === LAMP && l.r === 150).map(l => l.x) : houseLights({ x0: 0, y0: -2000, vw: 900, vh: 4000 }, 1).filter(l => l.c === LAMP && l.r === 150 && Math.round(l.y) === Math.round(worldY(f, 54))).map(l => l.x); return [...new Set(lit)].sort((p, q) => p - q); };
  const tubes = f => { painted.length = 0; at = [0, 0]; env.time = 600; allOn(); if (f === 'og2') LV.drawLive(1); else drawFloorLive(f, 1); return lampsOf(f).map(([x]) => painted.filter(([X, , w, h]) => X === x - 26 && w === 52 && h === 2).at(-1)?.[4]); };
  for (const f of FLOORS.filter(q => lampsOf(q).length)) {
    const all = lampsOf(f).map(l => l[0]);
    told('visit', 1, 2); const plain = burning(f); assert.deepEqual(plain, [...all].sort((p, q) => p - q), `${f}: not every lamp burns in another week`);
    told('cuts', 0, 2); const off = all.filter((x, i) => L.lampSaved(f, i)), now = burning(f);
    assert.deepEqual(now, all.filter(x => !off.includes(x)), `${f}: the light does not follow`); assert.ok(Math.abs((off.length + (f in L.LAMP_KEPT ? 1 : 0)) * 2 - all.length) <= 1, `${f}: ${off.length} of ${all.length}`);
    for (let i = 1; i < all.length; i++) if (![i, i - 1].includes(L.LAMP_KEPT[f])) assert.notEqual(L.lampSaved(f, i), L.lampSaved(f, i - 1), `${f}: two side by side`);
    assert.deepEqual(tubes(f), all.map(x => (off.includes(x) ? '#7d848f' : '#fffbe6')), `${f}: the tube is painted the other way`);
  }
});
check('the lamp Egon is at all week burns, so do Müller\'s, the boss\'s and the one in sales; the hall has all of its own', () => {
  told('cuts', 1, 2); const on = (f, x) => !L.lampSaved(f, lampsOf(f).findIndex(l => l[0] === x));
  assert.ok(on('og2', 412) && on('og2', 772) && on('og5', 772) && on('og1', 832) && on('ug', 412));
  // Frau Elster goes back to her switch in the evening: it has to do something
  told('cuts', 0, 2); const hers = () => houseLights({ x0: 0, y0: -2000, vw: 900, vh: 4000 }, 1).some(l => l.c === LAMP && l.r === 150 && l.x === 708 && Math.round(l.y) === Math.round(worldY('og1', 54)));
  env.time = 1030; EVENING.on = true; try { assert.deepEqual([false, true, false].map(on => { EVENING.hand.set(`og1:${DOOR.room}`, on); return hers(); }), [false, true, false], 'the switch at her door is dead'); } finally { resetEvening(); }
  assert.match(sheets.de.cuts.rule, /jede zweite Lampe/); assert.match(sheets.en.cuts.rule, /every other lamp/);
  try { GALA.on = true; assert.deepEqual(STOREYS.eg.lamps.map((l, i) => L.lampSaved('eg', i)), [false, false, false, false]); } finally { GALA.on = false; }
});

console.log('\nWhat a click finds of it');
// one of every kind: [theme, day, answers, id's front]
const POKED = [
  ['audit', [['hens', 'cellar', 1]], 'theme_hens_ug_778'], ['audit', [['hens', 'cellar', 1]], 'theme_hens_ug_825'], ['audit', [['hens', 'roof', 1]], 'theme_hens_roof'], ['audit', [['hens', 'books', 1]], 'theme_hens_og1'],
  ['audit', [['pinball', 'cellar', 1]], 'theme_pinball_ug'], ['audit', [['pinball', 'roof', 1]], 'theme_pinball_roof'], ['audit', [['pool', 'roof', 1]], 'theme_whirlpool_roof'], ['audit', [['gnomes', 'roof', 1]], 'theme_gnomes_roof'],
  ['move', [['singing', 'markus', 1]], 'theme_singfish_og3'], ['move', [['singing', 'chantal', 1]], 'theme_singfish_og1'], ['cuts', [['clean', 'robot', 1]], 'theme_norbert_og4']
];
const step = secs => ST.tickClock(secs), found = front => K.pokeables().find(th => th.id.startsWith(front));
const setUp = ([theme, list]) => { start(2, week(theme, [...new Set(list.map(q => q[0])), 'x', 'y', 'z']), answered(theme, list)); K.resetPokes(); step(30); };
check('the hens, the fish, the pinball machine, the pool, the gnomes and the robot answer it, and only while they stand there', () => {
  assert.deepEqual([...new Set(POKED.map(p => p[2].split('_')[1]))].sort(), Object.keys(THEME_KINDS).sort());
  for (const p of POKED) { setUp(p); const th = found(p[2]); assert.ok(th, p[2]); const [x0, y0, x1, y1] = th.box; assert.equal(K.thingAt(th.floor, (x0 + x1) / 2, (y0 + y1) / 2)?.kind, th.kind, p[2]); }
  start(2, null); assert.deepEqual(K.pokeables().filter(th => THEME_KINDS[th.kind]), []);
});
check('each of them is where it is drawn, the robot on his way included', () => {
  const bad = [];
  for (const p of POKED) for (let i = 0; i < 6; i++) {
    setUp(p); step(i * 1.7); const th = found(p[2]), [x0, y0, x1, y1] = th.box, own = px(() => R.themeItems(th.floor, ST.clock).forEach(([d, g]) => { if (d === (th.q.depth ?? th.q.y)) g(); }));
    const inside = [...own].filter(k => { const [x, y] = k.split(':').map(Number); return x >= x0 - 8 && x <= x1 + 8 && y >= y0 - 2 && y <= y1 + 8; }).length;
    if (inside < own.size * 0.9 || !own.size) bad.push(`${p[2]} ${inside} of ${own.size}`);
  }
  assert.deepEqual(bad, []);
});
check('every sound a kind names is heard, and no other', () => {
  const heard = {};
  for (const p of POKED) { setUp(p); const th = found(p[2]); for (let i = 0; i < 6; i++) { (heard[th.kind] ??= new Set()).add(K.pokeThing(th.id)); step(0.6); } }
  for (const [k, kind] of Object.entries(THEME_KINDS)) assert.deepEqual([...heard[k]].sort(), [...kind.sounds].sort(), k);
});
check('it moves the picture, runs its course and is gone, and writes nothing of the day', () => {
  const bad = [];
  for (const p of POKED) {
    setUp(p); const th = found(p[2]), at = secs => { const f = th.floor, t = ST.clock + secs; return [...px(() => { R.themeItems(f, t).forEach(([, g]) => g()); K.pokeItems(f, t).forEach(([, g]) => g()); })].sort().join(); };
    const day = JSON.stringify([ST.W, ST.env]), rest = K.pokeItems(th.floor, ST.clock).length;
    K.pokeThing(th.id); step(0.2); const poked = at(0), last = THEME_KINDS[th.kind].lasts, lasts = typeof last === 'function' ? last(K.pokedNow(th.id)) : last; const hot = ST.clock;
    K.resetPokes(); const calm = at(0); if (poked === calm) bad.push(`${p[2]} shows nothing`); assert.equal(ST.clock, hot);
    K.pokeThing(th.id); step(lasts + 0.05); if (K.pokeItems(th.floor, ST.clock).length !== rest) bad.push(`${p[2]} stays`);
    if (JSON.stringify([ST.W, ST.env]) !== day) bad.push(`${p[2]} changes the day`);
  }
  assert.deepEqual(bad, []);
});
check('the hen, the gnome and the fish move themselves, not only what is drawn over them', () => {
  const still = [];
  for (const p of POKED.filter(q => /hens|gnomes|singfish/.test(q[2]) && q[2] !== 'theme_hens_ug_825')) {
    setUp(p); const th = found(p[2]), own = () => { px(() => R.themeItems(th.floor, ST.clock).forEach(([, g]) => g())); return painted.join(' '); };
    // the mouth goes four times a second: look a few times
    const differs = [0.1, 0.13, 0.14].filter(s => { K.resetPokes(); K.pokeThing(th.id); step(s); const hot = own(); K.resetPokes(); return hot !== own(); });
    if (!differs.length) still.push(p[2]);
  }
  assert.deepEqual(still, []);
});
check('the third poke in a row: an egg, the cock on the roof, TILT', () => {
  const third = p => { setUp(p); const th = found(p[2]); let s; for (let i = 0; i < 3; i++) { s = K.pokeThing(th.id); step(0.6); } return [s, !!K.pokedNow(th.id).egg]; };
  assert.deepEqual([POKED[0], POKED[2], POKED[4]].map(third), [['cluck', true], ['crow', false], ['buzz', false]]);
});

console.log('\nWho is there');
const everywhere = [];
for (const [c, list] of Object.entries(L.WAITING)) for (const [i, [who, does]] of list.entries()) everywhere.push({ name: `waiting ${c}`, who, does, floor: 'eg', x: L.WAIT_AT[0][0] + i * 18, y: L.WAIT_AT[0][1] });
for (const [k, list] of Object.entries(L.STAYS)) for (const q of list) everywhere.push({ name: `stays ${k}`, ...q });
for (const [k, s] of Object.entries(L.SEARCH)) for (const id of ['nagel', 'weich']) for (const x of s[id]) everywhere.push({ name: `searches ${k}`, who: id, floor: s.floor, x, y: s.y });
check('every visitor of the week has a way of waiting, and a look', () => {
  assert.deepEqual(Object.keys(L.WAITING).sort(), [...Object.keys(THEMES.visit.cases)].sort()); assert.deepEqual(everywhere.filter(q => !PAL[q.who]).map(q => q.who), []);
});
check('wherever they stand is inside the house and out of the furniture', () => {
  start(1, null); const bad = everywhere.filter(q => !q.sit && (q.x < 10 || q.x > 890 || blocksOn(q.floor).some(b => inBlock(b, q.x, q.y)))); assert.deepEqual(bad.map(q => `${q.name} ${q.floor} ${q.x},${q.y}`), []);
});
check('who sits has a chair of that answer under them', () => {
  assert.deepEqual(everywhere.filter(q => q.sit && !L.THEME_LEFT.visit.some(t => `${t.by.join('/')}` === q.name.slice(6) && /chair/.test(t.p ?? t.k) && t.floor === q.floor && Math.abs(t.x + (t.k === 'pic' ? 6 : 0) - q.x) <= 1)).map(q => q.name), []);
});
check('a stay belongs to an answer the chat has', () => {
  assert.deepEqual(Object.keys(L.STAYS).filter(k => { const [c, b] = k.split('/'); const e = chats.de.get(themeChat('visit', c)); return !e || (b !== '*' && !e.results[b]); }), []);
});
check('the visitor waits in the foyer until the badge is given, and is gone from there after it', () => {
  const cast = ['thermos', 'ladder', 'rule', 'cuff'], who = (day, list, t = 540) => { start(day, week('visit', cast), answered('visit', list)); env.time = t; return L.themeStays().map(q => `${q.who}@${q.floor}`); };
  assert.deepEqual(who(1, []), ['trainspotter@eg']); assert.deepEqual(who(1, [['thermos', 'blue']]), ['trainspotter@og1']); assert.deepEqual(who(1, [['thermos', 'blue']], 940), []);
  assert.deepEqual(who(5, [['thermos', 'blue', 4]]).length, 4); assert.deepEqual(who(5, [['end_1', 'thermos_right']]), []);
  const second = list => { start(5, week('visit', cast, { telling: 1 }), answered('visit', list)); env.time = 540; return L.themeStays().length; }; assert.deepEqual([second([]), second([['end_2', 'rule_wrong']]), second([['end_1', 'rule_wrong']])], [4, 0, 4], 'the four of the second telling wait for its own question'); assert.deepEqual([who(5, [], 985).length, who(5, [], 990).length], [4, 0], 'whoever was never asked in stands there all evening');
});
check('the two look nowhere before the thing is hidden, then at today\'s place, and over what is there they stop', () => {
  const cast = ['hens', 'pool', 'beach', 'gnomes'], at = list => { start(1, week('audit', cast), answered('audit', list)); return L.themeStays(); };
  assert.deepEqual(at([]).map(q => q.floor), ['og1', 'og1']);
  const miss = at([['hens', 'roof']]); assert.deepEqual(miss.map(q => [q.floor, !!q.along]), [['ug', true], ['ug', true]]);
  const hit = at([['hens', 'cellar']]); assert.deepEqual(hit.map(q => [q.floor, !!q.along]), [['ug', false], ['ug', false]]);
});
check('over whatever they find they stand beside it, in the same room, and not on each other', () => {
  const bad = [];
  for (const c of Object.keys(THEMES.audit.cases)) for (const place of ['cellar', 'roof', 'books']) {
    start(1, week('audit', [c, 'x', 'y', 'z'], { audit: [place, place, place, place] }), answered('audit', [[c, place]]));
    const left = L.THEME_LEFT.audit.find(q => q.by[0] === c && q.by[1] === place), two = L.themeStays(); if (!left) continue;
    for (const p of two) if (p.x < 10 || p.x > 890 || roomAt(p.floor, p.x) !== roomAt(left.floor, left.x + 1) || (p.x > left.x && p.x < left.x + left.w)) bad.push(`${c}/${place} ${p.who} ${p.x}`);
    if (Math.abs(two[0].x - two[1].x) < 14) bad.push(`${c}/${place} together`);
  }
  assert.deepEqual(bad, []);
});
check('a whole week is played and drawn, the search goes on, and nobody is left over', () => {
  for (const id of THEME_IDS) for (let day = 1; day <= 5; day++) {
    const cast = Object.keys(THEMES[id].cases).slice(0, 4), done = cast.slice(0, day - 1).map((c, i) => [c, Object.keys(chats.de.get(themeChat(id, c)).results)[day % 3], day - 1 - i]);
    start(day, week(id, cast), answered(id, done)); const seen = new Set();
    for (let i = 0; i < 200; i++) { L.tickTheme(0.2); for (const p of Object.values(L.THEME_PEOPLE)) seen.add(`${p.id}${Math.round(p.x / 40)}`); if (i % 40 === 0) for (const f of FLOORS) for (const [, g] of R.themeItems(f, i / 5)) g(); }
    if (id === 'audit') assert.ok(seen.size >= 2); if (id === 'move' || id === 'cuts') assert.equal(seen.size, 0);
  }
  start(2, week('audit', ['hens', 'pool', 'beach', 'gnomes']), answered('audit', [['hens', 'cellar', 1], ['pool', 'cellar', 0]])); const xs = new Set(); for (let i = 0; i < 400; i++) { L.tickTheme(0.2); xs.add(Math.round(L.THEME_PEOPLE.nagel.x)); } assert.ok(xs.size > 60, `${xs.size}`);
  start(1, null); L.tickTheme(0.05); assert.deepEqual([...Object.keys(L.THEME_PEOPLE), ...L.themeStays()], []);
});

console.log(failures ? `\n${failures} failed` : '\nThe theme weeks are in order'); process.exit(failures ? 1 : 0);
