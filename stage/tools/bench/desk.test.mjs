// What Müller has found, at his desk (src/art/trophies.js), and the mugs his
// laziness leaves on it (src/sim/bars.js): every quest item of the game has
// its place, each paints something of its own, clear of the others and of
// everything a decision can leave on the IT floor, and a mug gives way only
// to what stands on the spot it names.
// node tools/bench/desk.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import fs from 'node:fs';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
const painted = [];
const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push({ x, y, w, h }); } }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let seed = 7 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { W, DESKS } = await import('../../src/sim/state.js');
const { setDay, setFlags } = await import('../../src/week/calendar.js');
const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const MK = await import('../../src/traces/marks.js');
const { THINGS } = await import('../../src/art/things.js');
const { takenAtSeat } = await import('../../src/render/marks.js');
const { TROPHIES, MUGS, drawMug } = await import('../../src/art/trophies.js');
const { PHONE_AT } = await import('../../src/art/furniture.js');
const { cupsFor } = await import('../../src/sim/bars.js');
const { values } = await import('../../src/stage.js');
const { hooks } = await import('../../src/core/hooks.js');
const { TRACE_DRAWING } = await import('../../src/render/traces.js');
Object.assign(hooks, TRACE_DRAWING);
const GAME = new URL('../../../src/', import.meta.url);

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, process.env.LONG ? 30 : 8).join('\n        ')); } };
const src = name => fs.readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const pixels = () => { const px = new Set(); for (const r of painted.splice(0)) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`${x}:${y}`); return px; };
const meet = (a, b) => [...a].some(k => b.has(k));
const desk = DESKS.find(d => d.owner === 'mueller');

// what each trophy and mug paints, at his desk
const TROPHY_PX = Object.fromEntries(Object.entries(TROPHIES).map(([id, tr]) => { painted.length = 0; tr.draw(desk.x, desk.y); return [id, pixels()]; }));
const MUG_PX = MUGS.map(m => { painted.length = 0; drawMug(desk.x, desk.y, m); return pixels(); });

// what a decision can leave on the IT floor: every form of every line in
// every state of its thing, and the IT floor's own drawings of the traces.
// A thing that `cover`s lies over the whole room on purpose (the powder).
const STATES = [{ live: true, age: 0, followed: false }, { live: false, age: 1, followed: false }, { live: false, age: 2, followed: false }, { live: false, age: 2, followed: true }];
const FORMS = [];
const formsOf = (name, l, list) => { for (const form of list.filter(Boolean)) { const a = MK.anchorOf(form); if (a.floor !== 'og2' || THINGS[form.thing].cover) continue; for (const t of [0, 0.37, 0.71]) for (const st of STATES) THINGS[form.thing].draw(a.x, a.y, t, st); FORMS.push({ name, at: form.at, spots: THINGS[form.thing].spots || [], px: pixels() }); } };
for (const [f, l] of Object.entries(MARK_LINES)) formsOf(f, l, [l.thing ? l : null, l.later?.thing ? l.later : null, l.also]);
for (const [f, l] of Object.entries(MARK_SCENES)) formsOf(f, l, [l]);
for (const [f, l] of Object.entries(MARK_DAYS)) formsOf(f, l, [l.thing ? l : null, l.also]);
const dir = new URL('../../src/render/traces/', import.meta.url);
W.power = 0;
for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'index.js')) {
  const name = f.slice(0, -3), draw = (await import(new URL(f, dir)))[`${name}_draw`];
  const flags = [...new Set([...fs.readFileSync(new URL(f, dir), 'utf8').matchAll(/'([a-z][a-z0-9]*_[a-z0-9_]+)'/g)].map(m => m[1]))];
  painted.length = 0;
  for (let age = 1; age <= 6; age++) {
    setDay(9); setFlags(Object.fromEntries(flags.map(f => [f, 10 - age])));
    for (const t of [0, 0.37, 0.71, 3.2, 6.4]) { draw.display?.(109, 88, t); draw.back?.(t); draw.front?.(t); const items = []; draw.items?.(items, t); for (const [, g] of items) g(); for (const d of DESKS) draw.desk?.(d, t); }
  }
  FORMS.push({ name: `traces/${name}`, at: null, spots: [], px: pixels() });
}
W.power = 1; setDay(1); setFlags({});

console.log('\nWhat he has found');
const TREES = { de: (await import(new URL('data/de/data_items.js', GAME))).items, en: (await import(new URL('data/en/data_items.js', GAME))).items };
check('every quest item of the game has its place at his desk, and nothing else has, in both trees', () => {
  for (const [lang, t] of Object.entries(TREES)) assert.deepEqual(Object.keys(t).filter(id => t[id].quest).sort(), Object.keys(TROPHIES).sort(), lang);
});
check('the stage keeps one switch for each of them, and the director page has them all at once', () => {
  assert.deepEqual(Object.keys(W.items).sort(), Object.keys(TROPHIES).sort());
  assert.match(src('ui/panel.js'), /trophies: \(\) => \{[^\n]*for \(const id of Object\.keys\(W\.items\)\)/);
  assert.match(fs.readFileSync(new URL('../../index.html', import.meta.url), 'utf8'), /data-toggle="trophies"/);
});
check('the stage takes the game\'s backpack by id', () => {
  values({ items: ['kevin_ram', 'donut'] });
  assert.deepEqual(Object.keys(W.items).filter(id => W.items[id]), ['kevin_ram']);
  values({ items: [] });
  assert.deepEqual(Object.keys(W.items).filter(id => W.items[id]), []);
  values({ l: 10 });
  assert.deepEqual(Object.keys(W.items).filter(id => W.items[id]), [], 'a call without the backpack forgets it');
});
check('each paints something of its own, at his desk, the window sill included', () => {
  for (const [id, px] of Object.entries(TROPHY_PX)) {
    assert.ok(px.size, `${id} paints nothing`);
    const out = [...px].filter(k => { const [x, y] = k.split(':').map(Number); return x < desk.x - 4 || x > desk.x + 122 || y < desk.y - 60 || y > desk.y - 14; });
    assert.deepEqual(out, [], `${id} paints away from his desk`);
  }
  const ids = Object.keys(TROPHY_PX);
  for (let i = 0; i < ids.length; i++) for (let j = i + 1; j < ids.length; j++) assert.ok(!meet(TROPHY_PX[ids[i]], TROPHY_PX[ids[j]]), `${ids[i]} and ${ids[j]} overlap`);
  for (const id of ids) MUG_PX.forEach((px, i) => assert.ok(!meet(TROPHY_PX[id], px), `${id} and mug ${i} overlap`));
});
check('the forms of the IT floor are read: the bench sees what it holds them against', () => {
  assert.ok(FORMS.length > 50, `${FORMS.length} forms`);
  assert.ok(FORMS.some(f => f.name === 'path_spill_clean') && FORMS.some(f => f.name.startsWith('traces/')), 'a kind of form is missing');
});
// what may stand over a trophy, and covers it whole while it does
const UNDER = {
  // the popcorn fire's catering box, on the radio for two days, drawn after it
  golden_stapler: ['traces/sq_fire_1'],
};
// and what is built round his monitor, for the one day: it stands before all
// of it, and its fumes drift past what hangs above
const ROUND = ['matFort'];
check('none stands where a decision can leave something, but what covers it whole while it stands', () => {
  const bad = [];
  for (const [id, px] of Object.entries(TROPHY_PX)) for (const f of FORMS) {
    if (!meet(px, f.px) || ROUND.includes(f.name)) continue;
    if (UNDER[id]?.includes(f.name)) { if (![...px].every(k => f.px.has(k))) bad.push(`${id} / ${f.name}, not covered whole`); }
    else bad.push(`${id} / ${f.name}`);
  }
  assert.deepEqual(bad, []);
  for (const [id, names] of Object.entries(UNDER)) for (const n of names) assert.ok(meet(TROPHY_PX[id], FORMS.find(f => f.name === n)?.px ?? new Set()), `${id} is no longer under ${n}`);
  for (const n of ROUND) assert.ok(MARK_DAYS[n] && !MARK_DAYS[n].days, `${n} is gone the next morning`);
  assert.match(src('render/live.js'), /drawTrophies\(d, W\.items, false\);[\s\S]*hooks\.traceDesk\?\.\(d, t\);/, 'the traces on the desk drawn before the trophies');
});

console.log('\nThe mugs');
check('three at most, one for each place', () => {
  assert.equal(Math.max(...[0, 40, 60, 80, 100].map(cupsFor)), MUGS.length);
});
check('they stand on the desk, left of the telephone, each in front of the last one\'s handle', () => {
  assert.ok(MUGS[0].dx >= 9, 'the first stands in the sippy cup\'s place');
  MUGS.slice(1).forEach((m, i) => assert.equal(m.dx, MUGS[i].dx + 5, `mug ${i + 1}`));
  assert.ok(MUGS.at(-1).dx + 5 < PHONE_AT[0], 'the last one\'s handle in the telephone');
});
check('a mug meets only what stands on a spot it gives way to, at his seat', () => {
  const bad = [];
  MUG_PX.forEach((px, i) => { for (const f of FORMS) if (meet(px, f.px) && !(f.at === 'muellerSeat' && f.spots.some(s => MUGS[i].yields.includes(s)))) bad.push(`mug ${i} / ${f.name}`); });
  assert.deepEqual(bad, []);
  // and the spots it names are spots of his desk
  const spots = new Set(FORMS.filter(f => f.at === 'muellerSeat').flatMap(f => f.spots));
  for (const m of MUGS) for (const s of m.yields) assert.ok(spots.has(s), `no thing at his seat uses the spot ${s}`);
});
check('his desk gives the spot up while such a thing stands there', () => {
  MK.markNewDay([]);
  assert.equal(takenAtSeat('muellerSeat', 'keyboard'), false);
  MK.MARKS.live.path_chewing_rude = true;
  assert.equal(takenAtSeat('muellerSeat', 'keyboard'), true);
  assert.equal(takenAtSeat('muellerSeat', 'monitor'), false);
  MK.markNewDay([]);
});
check('the desk draws them, the wall ones with the room and the mugs only where nothing stands', () => {
  const live = src('render/live.js');
  assert.match(live, /drawTrophies\(d, W\.items, false\);/);
  assert.match(live, /drawTrophies\(DESKS\.find\(d => d\.owner === 'mueller'\), W\.items, true\);/);
  assert.match(live, /for \(let i = 0; i < BARS\.cups; i\+\+\) if \(!MUGS\[i\]\.yields\.some\(s => takenAtSeat\('muellerSeat', s\)\)\) drawMug\(x, y, MUGS\[i\]\);/);
});

// Nobody of the house types into thin air (the operator, 18.12.2026: Egon
// typed on his workshop chair with neither desk nor computer). Who sits at
// home has a desk, a counter or a table in front of the chair - or the chair
// is a bare seat, where the picture puts something else in the hands.
const { STOREYS } = await import('../../src/art/floors.js');
const { PLACES } = await import('../../src/sim/places.js');
const { HOME, STANDS } = await import('../../src/sim/offstage.js');
const { BARE_SEATS, armsFor } = await import('../../src/art/figures.js');
const WORKTOPS = new Set(['desk', 'bossdesk', 'reception', 'counter', 'standdesk', 'table']);
const worktopAt = P => (STOREYS[P.floor]?.items ?? []).some(i => WORKTOPS.has(i.k) && Math.abs(i.x - P.x) <= 40 && Math.abs(i.y - P.y) <= 20);
check('who sits at home has a worktop before the chair, or the chair is a bare seat', () => {
  const bare = BARE_SEATS.map(s => s.place);
  const lost = Object.entries(HOME).filter(([id, place]) => !STANDS.has(id) && !worktopAt(PLACES[place]) && !bare.includes(place)).map(([id, place]) => `${id} at ${place}`);
  assert.deepEqual(lost, [], 'they type into thin air');
  const needless = bare.filter(place => worktopAt(PLACES[place]));
  assert.deepEqual(needless, [], 'a bare seat with a desk before it');
  assert.ok(Object.keys(HOME).length > 8 && bare.length >= 1);
});
check('at a bare seat the typist reads the paper and lays it in the lap, at a desk he types', () => {
  for (const { place, prop } of BARE_SEATS) {
    const P = PLACES[place], c = { sit: true, floor: P.floor, x: P.x, y: P.y, pose: 'type' };
    // the house seats them up to two pixels either side (measured 154 to 158 at 156)
    for (const dx of [-2, -1, 0, 1, 2]) assert.equal(armsFor({ ...c, x: P.x + dx }, 0.3, false).prop, prop, `${place}${dx ? ` ${dx > 0 ? '+' : ''}${dx}` : ''}: typing into the air`);
    assert.equal(armsFor({ ...c, pose: 'idle' }, 0.3, false).prop, prop, `${place}: the paper vanishes with the hands down`);
    assert.equal(armsFor({ ...c, pose: 'drink', prop: 'mug' }, 0.3, false).prop, 'mug', `${place}: what is in the hand gives way to the paper`);
    assert.equal(armsFor({ ...c, sit: false }, 0.3, false).prop ?? null, null, `${place}: standing there, a paper appears`);
    assert.equal(armsFor({ ...c, floor: P.floor === 'og2' ? 'og3' : 'og2' }, 0.3, false).prop ?? null, null, `${place}: the same spot upstairs reads too`);
  }
  const E = PLACES.elsterSeat;
  assert.equal(armsFor({ sit: true, floor: E.floor, x: E.x, y: E.y, pose: 'type' }, 0.3, false).prop ?? null, null, 'at her desk Frau Elster reads instead of typing');
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
