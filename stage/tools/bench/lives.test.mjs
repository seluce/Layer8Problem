// Everybody's own day (src/sim/lives.js, src/lives/): what a life names is
// there - places, poses, things in the hand, words in both languages, the
// events, answers, badges and spots it waits for - and, through the game's own
// entry, what it does comes when it should and not before.
// node tools/bench/lives.test.mjs [--static]   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let a = 5 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const grad = { addColorStop: noop };
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : /Gradient|Pattern/.test(String(k)) ? () => grad : k === 'measureText' ? () => ({ width: 10 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, env } = await import('../../src/sim/state.js');
const { PLACES, SP } = await import('../../src/sim/places.js');
const { DAYTIME, HOUSE, LUNCH } = await import('../../src/sim/offstage.js');
const { REACT_KINDS } = await import('../../src/sim/reactions.js');
const { ROUTINE } = await import('../../src/sim/life.js');
const { WEATHER_KINDS } = await import('../../src/sim/weather.js');
const { AT_DESK, atLeisure } = await import('../../src/sim/everyday.js');
const { LIVES } = await import('../../src/lives/index.js');
const { LIFE, AGAIN, doingOf, lifeDeed, lifeKey, lifeTools } = await import('../../src/sim/lives.js');
const G = await import('../../src/sim/goings.js');
const { kindOf, CONDITION_KEYS } = await import('../../src/sim/unlock.js');
const { de } = await import('../../src/text/de.js');
const { en } = await import('../../src/text/en.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { begin } = await import('../../src/sim/everyday.js');
const { gameStage, mountStage, playStage, jumpStage, watchStage, onStageObserved, LIFE_ASKS } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 16).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(); } };

// ---------- what the art and the game have ----------
const FIG = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
const POSES = new Set(['idle', ...[...FIG.slice(FIG.indexOf('export function armsFor'), FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1])]);
const PROPS = new Set([...FIG.slice(FIG.indexOf('export function prop('), FIG.indexOf('export function drawChar')).matchAll(/case '(\w+)'/g)].map(m => m[1]));
const FACES = new Set([...REACT_KINDS, ...[...FIG.slice(FIG.indexOf('export const ICONS'), FIG.indexOf('export const ICOL')).matchAll(/^\s+'?([^':\s]+)'?: \[/gm)].map(m => m[1])]);
const GAME = new URL('../../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const events = { de: new Map(), en: new Map() }, flags = new Set();
for (const lang of ['de', 'en']) for (const pool of POOL_NAMES) {
  const file = new URL(`data/${lang}/data_${pool}.js`, GAME);
  for (const e of [(await import(file))[pool]].flat()) if (e?.id) events[lang].set(e.id, e);
  for (const m of readFileSync(file, 'utf8').matchAll(/next: *["']([\w]+)["']/g)) flags.add(m[1]);
}
const ids = (file, re) => new Set([...readFileSync(new URL(file, GAME), 'utf8').matchAll(re)].map(m => m[1]));
const BADGES = ids('data/de/data_achievements.js', /id: *"(ach_\w+)"/g), SPOTS = { de: ids('data/de/data_radio.js', /id: *"(fm_\w+)"/g), en: ids('data/en/data_radio.js', /id: *"(fm_\w+)"/g) };
check('the art and the game were read', () => assert.ok(POSES.size > 30 && PROPS.size > 100 && FACES.size > 12 && events.de.size > 1000 && flags.size > 100 && BADGES.size > 20 && SPOTS.de.size > 50,
  `${POSES.size} ${PROPS.size} ${FACES.size} ${events.de.size} ${flags.size} ${BADGES.size} ${SPOTS.de.size}`));

// every deed of every life, with the steps it writes out
const KINDS = ['rituals', 'habits', 'visits'];
const deeds = Object.values(LIVES).flatMap(l => KINDS.flatMap(kind => (l[kind] ?? []).map(d => ({ id: l.id, kind, d, at: `${l.id}.${kind}.${d.name}` }))));
const tools = { ...lifeTools, spell: (lo) => lo, oneOf: list => list[0], chance: () => true, rain: false, time: 600 };
const written = (d, rain = false) => typeof d.steps === 'function' ? d.steps({ ...tools, rain }) : d.steps;
const STEP_KINDS = new Set(['go', 'at', 'hands', 'face', 'wait', 'emote', 'do', 'until', 'reads', 'wc', 'home', 'prop', 'stand', 'sit']);
const onIt = x => x.kind === 'visits' || x.d.where === 'og2';

console.log('\nWhat a life names');
check('every life belongs to somebody of the house, and every name is one of theirs alone', () => {
  for (const l of Object.values(LIVES)) {
    assert.ok(HOUSE[l.id] || CH[l.id], `${l.id}: nobody of that name`);
    const names = KINDS.flatMap(k => (l[k] ?? []).map(d => d.name));
    assert.deepEqual(names.filter((n, i) => names.indexOf(n) !== i), [], `${l.id}: a name twice`);
    assert.deepEqual(names.filter(n => !/^[a-z][a-z0-9_]*$/.test(n)), [], `${l.id}: a name the stage's words cannot key`);
  }
  assert.ok(deeds.length > 20, `only ${deeds.length} deeds read`);
});
check('every step is one the everyday knows, and every place is there - on the IT floor for a visit', () => {
  const bad = [];
  for (const x of deeds) for (const rain of [false, true]) {
    const where = onIt(x) ? SP : PLACES;
    if (x.d.place && !where[x.d.place]) bad.push(`${x.at} place ${x.d.place}`);
    // game minutes (sim/lives.js AGAIN): more than a day is seconds in disguise
    if (x.d.again !== undefined && !(x.d.again >= 10 && x.d.again <= 600)) bad.push(`${x.at} again ${x.d.again}`);
    for (const [k, u, v] of written(x.d, rain)) {
      if (!STEP_KINDS.has(k)) bad.push(`${x.at} step ${k}`);
      if (k === 'go' && !where[u]) bad.push(`${x.at} goes to ${u}`);
      if (k === 'at' && !(Number.isFinite(u) && Number.isFinite(v))) bad.push(`${x.at} at ${u},${v}`);
      if (k === 'hands' && !POSES.has(u)) bad.push(`${x.at} pose ${u}`);
      if ((k === 'hands' && typeof v === 'string' && !PROPS.has(v)) || (k === 'prop' && u && !PROPS.has(u))) bad.push(`${x.at} holds ${k === 'prop' ? u : v}`);
      if (k === 'emote' && !FACES.has(u)) bad.push(`${x.at} face ${u}`);
    }
  }
  // what a cup at the desk is, and what the everyday's desk deeds may be refused
  const desk = new Set(AT_DESK.map(x => x[0]));
  for (const l of Object.values(LIVES)) {
    if (l.cup && !PROPS.has(l.cup)) bad.push(`${l.id} cup ${l.cup}`);
    for (const r of l.refuses ?? []) if (!desk.has(r)) bad.push(`${l.id} refuses ${r}, which nobody does at a desk`);
  }
  assert.deepEqual([...new Set(bad)], []);
});
check('every deed has its line under the picture in both languages, and every line a deed', () => {
  const keys = new Set(deeds.map(x => lifeKey(x.id, x.d.name)));
  for (const t of [de, en]) {
    assert.deepEqual([...keys].filter(k => t[k] === undefined), [], t === de ? 'German' : 'English');
    assert.deepEqual(Object.keys(t).filter(k => k.startsWith('life.') && !keys.has(k)), [], `${t === de ? 'German' : 'English'}: a line no deed has`);
  }
});

check('the English lines call him Miller, as the English tree does', () => {
  assert.deepEqual(Object.entries(en).filter(([k, v]) => k.startsWith('life.') && /Müller/.test(v)).map(([k]) => k), []);
});

console.log('\nWhat a life waits for');
const opens = [...deeds.map(x => [x.at, x.d.open]), ...Object.values(LIVES).flatMap(l => [...(l.daytime ?? []).map((t, i) => [`${l.id}.daytime.${i}`, t.open]), [`${l.id}.holdVisits`, l.holdVisits]])];
const each = (o, f) => { if (!o) return; if (Array.isArray(o)) return o.forEach(x => each(x, f)); f(o); each(o.any, f); each(o.not, f); };
check('every event is in both trees, every answer has its place, and a probe of its words is in that answer', () => {
  const bad = [];
  for (const [at, o] of opens) each(o, c => {
    for (const id of c.seen ?? []) for (const lang of ['de', 'en']) if (!events[lang].has(id)) bad.push(`${at} ${lang} ${id}`);
    for (const id of [c.given?.[0], c.answered].filter(Boolean)) for (const lang of ['de', 'en']) if (!events[lang].has(id)) bad.push(`${at} ${lang} ${id}`);
    if (c.given) {
      const [id, k, says] = c.given, opt = events.de.get(id)?.opts?.[k];
      if (!opt) bad.push(`${at} ${id} has no answer ${k}`);
      else if (says && !`${opt.t} ${opt.r}`.includes(says)) bad.push(`${at} ${id}/${k} does not say '${says}'`);
    }
  });
  assert.deepEqual(bad, []);
});
check('every flag is in the data, every badge an achievement, every spot on the air in both trees', () => {
  const bad = [];
  for (const [at, o] of opens) each(o, c => {
    if (c.flag && !flags.has(c.flag)) bad.push(`${at} flag ${c.flag}`);
    if (c.badge && !BADGES.has(c.badge)) bad.push(`${at} badge ${c.badge}`);
    if (c.heard) for (const lang of ['de', 'en']) if (!SPOTS[lang].has(c.heard)) bad.push(`${at} ${lang} spot ${c.heard}`);
    if (c.tier && !['known', 'familiar', 'regular'].includes(c.tier)) bad.push(`${at} tier ${c.tier}`);
    if (c.regard && !['friendly', 'close', 'cool', 'hostile'].includes(c.regard)) bad.push(`${at} regard ${c.regard}`);
    if (c.days && c.days.some(d => !(d >= 0 && d <= 4))) bad.push(`${at} days ${c.days}`);
    if (c.weather && c.weather.some(w => !WEATHER_KINDS.includes(w))) bad.push(`${at} weather ${c.weather}`);
    // a key open() does not know is never asked: the deed is open for good
    for (const k of Object.keys(c)) if (!CONDITION_KEYS.includes(k)) bad.push(`${at} key ${k}`);
    if (c.ago && !(c.given && c.ago.length === 2 && c.ago[0] >= 0 && c.ago[0] <= c.ago[1] && c.ago[1] <= 4)) bad.push(`${at} ago ${c.ago}`);
  });
  for (const x of deeds) if (x.d.days && x.d.days.some(d => !(d >= 0 && d <= 4))) bad.push(`${x.at} days ${x.d.days}`);
  assert.deepEqual(bad, []);
});
check('the game hands over every event and badge a life asks about (LIFE_ASKS)', () => {
  // read here, not with sim/unlock.js asks(), which LIFE_ASKS is made with
  const want = new Set();
  for (const [, o] of opens) each(o, c => { for (const id of c.seen ?? []) want.add(id); if (c.badge) want.add(c.badge); });
  assert.deepEqual([...want].filter(x => !LIFE_ASKS.includes(x)), []);
  assert.ok(LIFE_ASKS.length > 2, `only ${LIFE_ASKS.length}`);
});
check('a ritual keeps to the hours its person is in the house, and to one at a time', () => {
  const bad = [];
  for (const l of Object.values(LIVES)) {
    // the hours the house gives them, or the latest arrival and the earliest
    // leaving their own life sets (sim/lives.js lifeDaytime); the IT floor's
    // own have no hours in the house, their routine brings them and takes
    // them home (Kevin: 8:32 and 16:50)
    const rituals = l.rituals ?? [], own = l.daytime ?? [], floor = (ROUTINE[l.id] ?? []).map(([t]) => t);
    const hours = DAYTIME[l.id]?.[0] != null ? DAYTIME[l.id] : floor.length ? [Math.min(...floor), Math.max(...floor)] : [480, 1050];
    const arrive = Math.max(hours[0], ...own.map(d => d.arrive ?? 0)), leave = Math.min(hours[1], ...own.map(d => d.leave ?? 1440));
    for (const r of rituals) {
      if (!(r.at?.length === 2 && r.at[0] < r.at[1])) { bad.push(`${l.id}.${r.name}: no window`); continue; }
      if (r.at[0] < arrive || r.at[1] > leave) bad.push(`${l.id}.${r.name} outside ${arrive}-${leave}`);
      if (LUNCH[l.id] && r.at[0] < LUNCH[l.id] + 40 && r.at[1] > LUNCH[l.id]) bad.push(`${l.id}.${r.name} at lunch`);
      // the IT floor's own day fetches them at fixed minutes (sim/life.js)
      for (const [t] of ROUTINE[l.id] ?? []) if (r.at[0] < t + 10 && r.at[1] > t - 10) bad.push(`${l.id}.${r.name} at the floor's ${t}`);
    }
    // nobody leaves before the IT floor's own day has fetched them for the last
    // time: its routine would bring them out of the lift after they had gone
    for (const d of own) for (const [t] of ROUTINE[l.id] ?? []) if (d.leave && d.leave <= t) bad.push(`${l.id} leaves at ${d.leave}, the floor wants them at ${t}`);
    for (let i = 0; i < rituals.length; i++) for (let j = i + 1; j < rituals.length; j++) {
      const p = rituals[i], q = rituals[j], sameDay = !p.days || !q.days || p.days.some(d => q.days.includes(d));
      if (sameDay && p.at[0] < q.at[1] && q.at[0] < p.at[1]) bad.push(`${l.id}: ${p.name} and ${q.name} at once`);
    }
  }
  assert.deepEqual(bad, []);
});

// ---------- the day, as the player watches it ----------
// (--static stops here: the tables alone, in seconds instead of minutes)
if (process.argv.includes('--static')) { console.log(failures ? `\n${failures} FAILED` : '\nall passed'); process.exit(failures ? 1 : 0); }
console.log('\nWhat they do, followed');
mountStage(el());
playStage(true);
const BADGE_ASKS = LIFE_ASKS.filter(x => x.startsWith('ach_'));
const CAREERS = {
  fresh: { days: 0, weeks: 0, badges: [], seen: [] },
  all: { days: 40, weeks: 6, badges: BADGE_ASKS, seen: LIFE_ASKS.filter(x => !x.startsWith('ach_')) },
};
const keyOf = (id, name) => lifeKey(id, name);
const startedIn = (from) => LIFE.log.slice(from);
/** One weekday followed through a few stretches of 45 minutes. */
function follow(who, dayIndex, career, stretches, rep = 0) {
  gameStage.startDay({ dayIndex, career });
  gameStage.values({ l: 20, a: 20, b: 20, rep: { [de[`label.${who}`]]: rep } });
  const got = [];
  for (const [from, until] of stretches) {
    jumpStage(Math.max(0, from - env.time));
    const mark = LIFE.log.length;
    while (env.time < until) { watchStage(null); watchStage({ who }); run(280); }
    got.push(...startedIn(mark).map(e => [...e, dayIndex - 1]));
  }
  watchStage(null);
  return got;
}
// from 8:25: Monday's round of checks begins at 8:30 and must not come on Tuesday
const STRETCHES = [[505, 640], [720, 790], [865, 925]];
// what everybody did while the camera followed Egon: the lives run whether
// or not anybody looks
const everyFresh = [];
for (let d = 1; d <= 3; d++) everyFresh.push(...follow('egon', d, CAREERS.fresh, STRETCHES));
const seenFresh = everyFresh.filter(([, id]) => id === 'egon');
check('on the first days Egon shows many things of his own, and nothing the house has not let him show yet', () => {
  const names = new Set(seenFresh.map(([, , name]) => name)), life = LIVES.egon;
  const locked = KINDS.flatMap(k => (life[k] ?? []).filter(d => kindOf(d.open) !== 'always')).map(d => d.name);
  assert.ok(names.size >= 8, `only ${names.size}: ${[...names]}`);
  assert.deepEqual([...names].filter(n => locked.includes(n)), []);
});
check('a ritual begins inside its window and on its weekdays, once a day', () => {
  const rituals = Object.fromEntries(LIVES.egon.rituals.map(r => [r.name, r]));
  const bad = seenFresh.filter(([, , name, t, day]) => rituals[name] && (t < rituals[name].at[0] || t >= rituals[name].at[1] || (rituals[name].days && !rituals[name].days.includes(day)))).map(([, , n, t, day]) => `${n} at ${t} on ${day}`);
  assert.deepEqual(bad, []);
  const twice = seenFresh.filter(([, , n, , day], i) => rituals[n] && seenFresh.findIndex(([, , m, , d]) => m === n && d === day) !== i);
  assert.deepEqual(twice, []);
  for (const n of ['breakfast', 'smoke', 'smoke_late', 'check_round']) assert.ok(seenFresh.some(([, , name]) => name === n), `${n} never came`);
});
const everyAll = [];
for (let d = 1; d <= 2; d++) everyAll.push(...follow('egon', d, CAREERS.all, [[700, 790]]));
const seenAll = everyAll.filter(([, id]) => id === 'egon');
check('a regular of the house sees what comes with time and with stories', () => {
  const names = new Set(seenAll.map(([, , name]) => name)), life = LIVES.egon;
  const later = KINDS.flatMap(k => (life[k] ?? []).filter(d => ['time', 'told'].includes(kindOf(d.open)))).map(d => d.name);
  assert.ok([...names].some(n => later.includes(n)), `none of ${later} in ${[...names]}`);
  // the nap: the training room after sq_raum_phoenix_2b, not on the first day
  assert.ok(names.has('nap'), 'no nap for a player who has met him there');
});
// ---------- everybody, in the same days ----------
const deedOf = (id, name) => KINDS.flatMap(k => LIVES[id]?.[k] ?? []).find(d => d.name === name);
const ritualOf = (id, name) => LIVES[id]?.rituals?.find(r => r.name === name);
function ritualSlips(list) {
  const bad = [], once = new Set();
  for (const [, id, name, t, day] of list) {
    const r = ritualOf(id, name);
    if (!r) continue;
    if (t < r.at[0] || t >= r.at[1] || (r.days && !r.days.includes(day))) bad.push(`${id}.${name} at ${Math.round(t)} on ${day}`);
    const k = `${id}.${name} on ${day}`;
    if (once.has(k)) bad.push(`${k} twice`);
    once.add(k);
  }
  return bad;
}
/** A habit or a visit again before its pause (sim/lives.js AGAIN) is over. */
function pauseSlips(list) {
  const last = new Map(), bad = [];
  for (const [, id, name, t, day] of list) {
    const d = deedOf(id, name);
    if (!d || ritualOf(id, name)) continue;
    const k = `${id}.${name} on ${day}`, was = last.get(k);
    if (was != null && t - was < (d.again ?? AGAIN)) bad.push(`${k} again after ${Math.round(t - was)} min`);
    last.set(k, t);
  }
  return bad;
}
check("everybody's rituals begin inside their window and on their weekdays, once a day", () => {
  assert.deepEqual(ritualSlips(everyFresh), [], 'a fresh player');
  assert.deepEqual(ritualSlips(everyAll), [], 'a regular');
});
check('nobody does a habit again before its pause is over', () => {
  assert.deepEqual(pauseSlips(everyFresh), [], 'a fresh player');
  assert.deepEqual(pauseSlips(everyAll), [], 'a regular');
});
check('for a fresh player nobody shows what the house has not let them show yet', () => {
  const bad = everyFresh.filter(([, id, name]) => kindOf(deedOf(id, name)?.open) !== 'always').map(([, id, name]) => `${id}.${name}`);
  assert.deepEqual([...new Set(bad)], []);
});
check('every life shows something of its own on the first days', () => {
  const shown = new Set(everyFresh.map(([, id]) => id));
  assert.deepEqual(Object.keys(LIVES).filter(id => !shown.has(id)), []);
});

check('nothing starts in minutes nobody sees', () => {
  gameStage.startDay({ dayIndex: 2, career: CAREERS.all });
  jumpStage(60); const mark = LIFE.log.length; jumpStage(300);
  assert.deepEqual(startedIn(mark), []);
});
/** Watched until the breakfast has begun: whatever he is doing at half past
 *  nine, he finishes it first. */
const untilBreakfast = (each = noop) => { for (let i = 0; i < 240 && doingOf('egon') !== keyOf('egon', 'breakfast'); i++) run(1, each); };
check('the line under the picture says what he is doing, and nothing once a scene has him', () => {
  try {
    gameStage.startDay({ dayIndex: 2, career: CAREERS.fresh });
    jumpStage(570 - env.time + 1);
    watchStage({ who: 'egon' });
    untilBreakfast();
    assert.equal(doingOf('egon'), keyOf('egon', 'breakfast'));
    gameStage.event('open', 'sq_janitor_talk', { pool: 'sidequests', char: 'Egon' });
    run(2);
    assert.ok(SCENE.id && doingOf('egon') === null, `still ${doingOf('egon')}`);
    gameStage.event('close', 'sq_janitor_talk');
    // and nothing once something else has given him a new plan
    gameStage.startDay({ dayIndex: 2, career: CAREERS.fresh });
    jumpStage(570 - env.time + 1);
    untilBreakfast();
    assert.ok(begin('egon', 'bench', [['wait', 30]]), 'no new plan given');
    assert.equal(doingOf('egon'), null, 'the breakfast outlives its plan');
  } finally { watchStage(null); }
});
check('what is watched is told to the game once, and only while the player looks', () => {
  // the picture outside watching shows the IT floor, where his visits are:
  // those are not watched, they happen to the player
  assert.match(readFileSync(new URL('../../src/embed.js', import.meta.url), 'utf8'), /if \(stageWatching\) stageObserve\(\);/, 'the stage observes without anybody watching');
  const told = [];
  onStageObserved(k => told.push(k));
  try {
    gameStage.startDay({ dayIndex: 2, career: { ...CAREERS.fresh, observed: [] } });
    jumpStage(570 - env.time + 1);
    untilBreakfast();
    run(2);
    assert.deepEqual(told, [], 'told without anybody looking');
    watchStage({ who: 'egon' });
    run(6);
    assert.ok(told.includes(keyOf('egon', 'breakfast')), `told ${told}`);
    run(10);
    assert.equal(told.filter(k => k === keyOf('egon', 'breakfast')).length, 1);
    watchStage(null);
    gameStage.startDay({ dayIndex: 2, career: { ...CAREERS.fresh, observed: [keyOf('egon', 'breakfast')] } });
    told.length = 0; jumpStage(570 - env.time + 1); watchStage({ who: 'egon' }); untilBreakfast(); run(6);
    assert.ok(!told.includes(keyOf('egon', 'breakfast')), 'told again what the archive has');
  } finally { watchStage(null); onStageObserved(null); }
});
check('a going that is due keeps its person: no habit takes him from his desk then', () => {
  // the pigeons are Egon's at noon (src/sim/goings.js feed): a habit that
  // came back every few minutes sent him about until the window had shut
  // a habit open in every respect, so the check does not hang on whether one
  // of his own happens to be open at that minute (the probe without the
  // guard found none and proved nothing)
  const { GOINGS, goingWants } = G;
  const own = LIVES.egon.habits;
  LIVES.egon.habits = [{ name: 'probe', steps: [['wait', 1]] }];
  try {
    gameStage.startDay({ dayIndex: 2, career: CAREERS.all });
    jumpStage(730 - env.time);
    for (let i = 0; i < 40 && !atLeisure('egon')?.p?.sit; i++) run(5);
    const w = atLeisure('egon');
    assert.ok(w && !w.own, `Egon is not at leisure by ${env.time}`);
    for (const k of Object.keys(GOINGS.next)) GOINGS.next[k] = 1e9;
    GOINGS.next.feed = 0;
    assert.equal(goingWants('egon'), true, 'the feeding is not wanted');
    assert.equal(goingWants('kevin'), false, 'Kevin is wanted for it');
    let taken = null;
    // what lifeDeed began, by its return: doingOf() only knows once a frame
    // has run the plan's first step
    for (let i = 0; i < 200 && !taken; i++) if (lifeDeed('egon', w)) taken = LIFE.log.at(-1)?.[2] ?? 'something';
    assert.equal(taken, null, 'a habit took him');
    // and with nothing due the same two hundred tries give him one
    GOINGS.next.feed = 1e9;
    assert.equal(goingWants('egon'), false, 'wanted with nothing due');
    let free = false;
    for (let i = 0; i < 200 && !free; i++) free = lifeDeed('egon', w);
    assert.ok(free, 'no habit with nothing due either, so the half above proves nothing');
  } finally { LIVES.egon.habits = own; }
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exitCode = failures ? 1 : 0;
