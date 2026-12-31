// What a theme week leaves standing in the house, and who waits about in it
// (src/sim/theme-left.js): every thing belongs to an answer of a chat and
// stands where that answer's played scene has put it, no two of a week lie
// over each other, nothing stands in the way of somebody's place, and outside
// such a week there is none of it.
// node tools/bench/theme.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

let a = 23 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {}, painted = [], saved = [];
let at = [0, 0];
const own = {
  fillRect(x, y, w, h) { painted.push([x + at[0], y + at[1], w, h, ctx.fillStyle]); },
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
  const cast = ['hens', 'pool', 'beach', 'gnomes'], on = (day, answers) => { start(day, week('audit', cast), answers); return L.themeThings().map(q => q.by.join('/')); };
  assert.deepEqual(on(1, []), []); assert.deepEqual(on(1, answered('audit', [['hens', 'roof']])), ['hens/roof']); assert.deepEqual(on(5, answered('audit', [['hens', 'roof', 4], ['pool', 'cellar', 3]])), ['hens/roof', 'pool/cellar', 'pool/cellar']);
  start(2, week('visit', CASES && ['thermos', 'ladder', 'rule', 'cuff']), answered('visit', [['thermos', 'blue', 1]])); assert.deepEqual(L.themeThings(), []);
});
check('Herr Niemann has one more note every day, and a plant from the second on', () => {
  const n = ago => { start(1 + ago, week('audit', ['niemann', 'pool', 'beach', 'gnomes']), answered('audit', [['niemann', 'cellar', ago]])); return L.themeThings().map(q => q.p ?? q.k).filter(k => k === 'note' || k === 'cactus').length; };
  assert.deepEqual([0, 1, 2, 3].map(n), [2, 4, 5, 5]);
});
check('one carton fewer in the office for every one that has found somebody, none on Friday', () => {
  const cast = ['warm', 'heavy', 'ticking', 'mine'], n = (day, list) => { start(day, week('move', cast), answered('move', list)); return L.themeThings().filter(q => q.k === 'movebox' && !q.by).length; };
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
