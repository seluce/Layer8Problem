// Everybody's own day (src/sim/lives.js, src/lives/): what a life names is
// there - places, poses, things in the hand, words in both languages, the
// events, answers, badges and spots it waits for - and, through the game's own
// entry, what it does comes when it should and not before.
// node tools/bench/lives.test.mjs [--static]   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 5 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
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
const { ROUNDS } = await import('../../src/sim/guests.js');
const { REACT_KINDS } = await import('../../src/sim/reactions.js');
const { ROUTINE } = await import('../../src/sim/life.js');
const { WEATHER_KINDS } = await import('../../src/sim/weather.js');
const { AT_DESK, EVERY, atLeisure } = await import('../../src/sim/everyday.js');
const { LIVES } = await import('../../src/lives/index.js');
const { LIFE, AGAIN, doingOf, lifeDeed, lifeHolds, lifeKey, lifeTools } = await import('../../src/sim/lives.js');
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
const KINDS = ['rituals', 'habits', 'visits', 'trips'];
const deeds = Object.values(LIVES).flatMap(l => KINDS.flatMap(kind => (l[kind] ?? []).map(d => ({ id: l.id, kind, d, at: `${l.id}.${kind}.${d.name}` }))));
const tools = { ...lifeTools, spell: (lo) => lo, oneOf: list => list[0], chance: () => true, rain: false, time: 600 };
const written = (d, rain = false) => typeof d.steps === 'function' ? d.steps({ ...tools, rain }) : d.steps;
const STEP_KINDS = new Set(['go', 'at', 'hands', 'face', 'wait', 'emote', 'do', 'until', 'reads', 'wc', 'home', 'prop', 'stand', 'sit', 'react']);
// ['react', who, steps]: somebody near answers, in these words only (sim/lives.js react)
const REACT_STEPS = new Set(['hands', 'face', 'wait', 'emote']);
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
      if (k === 'react') {
        if (!HOUSE[u] && !CH[u] && !ROUNDS[u]) bad.push(`${x.at} answered by ${u}, who is nobody`);
        if (u === x.id) bad.push(`${x.at} answers itself`);
        if (!Array.isArray(v) || !v.length) bad.push(`${x.at} react without steps`);
        else for (const [r, q] of v) { if (!REACT_STEPS.has(r)) bad.push(`${x.at} ${u} answers with ${r}`); if (r === 'hands' && !POSES.has(q)) bad.push(`${x.at} ${u} pose ${q}`); if (r === 'emote' && !FACES.has(q)) bad.push(`${x.at} ${u} face ${q}`); }
      }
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
    // a day of their own counts on the ritual's weekdays only (Gabi leaves
    // at 16:55 on Fridays); any other condition is taken as holding
    const onDays = (o, days) => !o?.days || !days || days.some(d => o.days.includes(d));
    const hoursOn = r => { const mine = own.filter(d => onDays(d.open, r.days)); return [Math.max(hours[0], ...mine.map(d => d.arrive ?? 0)), Math.min(hours[1], ...mine.map(d => d.leave ?? 1440))]; };
    // the canteen left out on every one of the ritual's weekdays (noLunch)
    const noLunch = r => !!r.days && (l.noLunch ?? []).some(x => Object.keys(x.open ?? {}).join() === 'days' && r.days.every(d => x.open.days.includes(d)));
    for (const r of rituals) {
      if (!(r.at?.length === 2 && r.at[0] < r.at[1])) { bad.push(`${l.id}.${r.name}: no window`); continue; }
      const [arrive, leave] = hoursOn(r);
      if (r.at[0] < arrive || r.at[1] > leave) bad.push(`${l.id}.${r.name} outside ${arrive}-${leave}`);
      if (LUNCH[l.id] && r.at[0] < LUNCH[l.id] + 40 && r.at[1] > LUNCH[l.id] && !noLunch(r)) bad.push(`${l.id}.${r.name} at lunch`);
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

check('a ritual that keeps its person: no habit takes him while it is due and has not been, the ritual itself does', () => {
  // Blaschke's Tuesday (lives/egon.js): a habit begun at 8:05 kept Egon away
  // from the fuse box until the window had shut; the same open probe habit
  // as above, so the check does not hang on his own being open
  const own = LIVES.egon.habits;
  LIVES.egon.habits = [{ name: 'probe', steps: [['wait', 1]] }];
  try {
    gameStage.startDay({ dayIndex: 2, career: CAREERS.all });
    jumpStage(470 - env.time);
    for (let i = 0; i < 40 && !atLeisure('egon')?.p?.sit; i++) run(1);
    const w = atLeisure('egon');
    assert.ok(w && !w.own, `Egon is not at leisure by ${env.time}`);
    env.time = 488;
    assert.equal(LIFE.done['egon:blaschke'], undefined, 'Blaschke has been already');
    let taken = null;
    for (let i = 0; i < 200 && !taken; i++) if (lifeDeed('egon', w)) taken = LIFE.log.at(-1)?.[2] ?? 'something';
    // the everyday's asking begins the ritual at once (keptNow), never the habit
    assert.equal(taken, 'blaschke', taken ? 'a habit took him' : 'the ritual was not begun');
    // once it has been, the same tries give him one
    LIFE.done['egon:blaschke'] = 488;
    let free = false;
    for (let i = 0; i < 200 && !free; i++) free = lifeDeed('egon', w);
    assert.ok(free, 'no habit once it has been, so the half above proves nothing');
  } finally { LIVES.egon.habits = own; }
});

// the week's encounters (stage/EIGENLEBEN.md §8): who comes to Egon on
// which weekday, and that the other one answers. Followed from the morning,
// in the stage's own dice: a ritual that keeps its person has to come
{
  const answered = (who, from) => EVERY.log.some(([c, id, name]) => c >= from && id === who && name === 'meet');
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  // Egon at work while his guest stands there: his knocks beside Blaschke at
  // the fuse box, his nods beside the old admin at the workbench. Which of
  // their signs they draw is their dice; that the two meet is the ritual's
  const beside = (guest, place, pose) => { const e = seen('egon'), o = guestFigure(guest), q = PLACES[place];
    return !!e && !!o && o.visible && o.floor === q.floor && !o.path.length && Math.abs(o.x - q.x) < 60 && e.floor === q.floor && Math.abs(e.p.x - q.x) < 60 && e.p.pose === pose; };
  const days = {};
  for (const [day, stretch] of [[2, [480, 620]], [5, [530, 660]]]) {
    gameStage.startDay({ dayIndex: day, career: CAREERS.all, answers: day === 5 ? [{ id: 'srv_fremder_stick_2c', k: 1, ago: 2 }] : [] });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(Math.max(0, stretch[0] - 10 - env.time));
    const mark = LIFE.log.length, clock = EVERY.clock, met = new Set();
    while (env.time < stretch[1]) { watchStage(null); watchStage({ who: 'egon' }); run(60, () => {
      for (const id of ['gabi', 'egon']) if (answered(id, clock)) met.add(id);
      if (beside('blaschke', 'fuseBox', 'push')) met.add('blaschke');
      if (beside('oldadmin', 'workbench', 'nod')) met.add('oldadmin');
    }); }
    watchStage(null);
    days[day] = { names: startedIn(mark).map(([, id, name]) => `${id}:${name}`), met };
  }
  // whether Egon nods back to the carpenter is his own dice: busy at his
  // desk, he does not (guestlives holds that whoever is free answers)
  check('Tuesdays Blaschke at the fuse box and the carpenter at the workbench', () => {
    const { names, met } = days[2];
    for (const n of ['egon:blaschke', 'carpenter:real_wood']) assert.ok(names.includes(n), `${n} never came: ${names.join(' ')}`);
    assert.ok(met.has('blaschke'), 'Egon did not knock while Blaschke stood at the fuse box');
  });
  // Gabi does answer: the box waits until she is back and free (t.there)
  check('Fridays the box goes up to Gabi, who answers, and the old admin talks shop at the workbench', () => {
    const { names, met } = days[5];
    for (const n of ['egon:box_to_gabi', 'egon:shop_talk']) assert.ok(names.includes(n), `${n} never came: ${names.join(' ')}`);
    assert.ok(met.has('gabi'), 'Gabi did not answer the box');
    assert.ok(met.has('oldadmin'), 'Egon did not nod while the old admin stood at the workbench');
    assert.ok(!names.includes('egon:smoke'), 'he smoked on a Friday morning, with the old admin due');
  });
}

// Gabi's week (lives/gabi.js): Monday Chantal with the weekend's photos,
// Tuesday the vendor kept at the door and the heavy parcel ducked, Wednesday
// the courier asked for a word, Thursday lunch at the counter, Friday the
// weekend wished and gone at 16:55. Followed from shortly before, in the
// stage's own dice
{
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  const days = {};
  const SENT_ON = [{ id: 'rep_gabi_filler_good_1', k: 1, ago: 1 }];
  for (const [day, stretch] of [[1, [570, 640]], [2, [800, 860]], [3, [570, 600]], [4, [745, 800]], [5, [980, 1030]]]) {
    gameStage.startDay({ dayIndex: day, career: CAREERS.all, answers: day === 2 ? SENT_ON : [] });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(Math.max(0, stretch[0] - env.time));
    const mark = LIFE.log.length, got = { photos: false, biscuit: false, clue: false, ducked: false, raised: false, canteen: false, gone: null, outFront: false, shown: false };
    while (env.time < stretch[1]) { watchStage(null); watchStage({ who: 'gabi' }); run(60, () => {
      const g = seen('gabi'), c = guestFigure('courier'), ch = seen('chantal');
      const courier = c?.visible && c.floor === 'eg' && !c.path.length && Math.abs(c.x - 420) < 64;
      if (g?.p.pose === 'lean' && ch?.floor === 'eg' && Math.abs(ch.p.x - 420) < 56) got.photos = true;
      // and Chantal holds the phone out while Gabi is at it, not after
      if (ch?.floor === 'eg' && ch.p.pose === 'show' && ch.p.prop === 'phone' && doingOf('gabi') === lifeKey('gabi', 'photos')) got.shown = true;
      if (courier && g?.p.prop === 'cookie') got.biscuit = true;
      if (courier && g?.p.prop === 'paper') got.clue = true;
      if (courier && g?.p.ground === 'huddle') got.ducked = true;
      // down and up again behind the counter, never round the front of it
      if (HOUSE.gabi.doing === lifeKey('gabi', 'duck') && g?.floor === 'eg' && g.p.x > 380 && g.p.x < 460 && g.p.y > 132) got.outFront = true;
      if (g?.p.pose === 'raise') got.raised = true;
      if (HOUSE.gabi.lunchDone) got.canteen = true;
      // on her way out: the house's way home ends in ['hide', 'gone'], and the
      // walk to the car park may take a few of the watched game minutes
      // (not merely out of sight: in the lift she is that too)
      if (got.gone === null && env.time > 990 && (HOUSE.gabi.state === 'gone' || HOUSE.gabi.plan.some(st => st[0] === 'hide' && st[1] === 'gone'))) got.gone = env.time;
    }); }
    watchStage(null);
    days[day] = { names: startedIn(mark).map(([, id, name]) => `${id}:${name}`), ...got };
  }
  const came = (day, list) => { for (const n of list) assert.ok(days[day].names.includes(n), `${n} never came: ${days[day].names.join(' ')}`); };
  check('Gabi: Monday Chantal comes down with the weekend on her phone, and Gabi leans over to it', () => {
    came(1, ['gabi:photos', 'chantal:weekend', 'gabi:biscuit']);
    assert.ok(days[1].photos, 'Gabi did not lean over while Chantal stood there');
    assert.ok(days[1].shown, 'Chantal held the phone out to nobody (t.doing)');
    assert.ok(days[1].biscuit, 'no biscuit while the courier stood at the counter');
  });
  check('Gabi: Tuesday the vendor kept at the door and sent up to sales, the heavy parcel ducked', () => {
    came(2, ['gabi:doorkeeper', 'gabi:duck']);
    assert.ok(days[2].raised, 'she did not point him upstairs (rep_gabi_filler_good_1, answer 1)');
    assert.ok(days[2].ducked, 'she was not down behind the counter while the courier stood there');
    assert.ok(!days[2].outFront, 'she went round the front of the counter to duck behind it');
  });
  check('Gabi: Wednesday the courier is asked for a word, no biscuit', () => {
    came(3, ['gabi:clue']);
    assert.ok(days[3].clue, 'the crossword not held out while the courier stood at the counter');
    assert.ok(!days[3].names.includes('gabi:biscuit'), 'the biscuit on her crossword day');
  });
  check('Gabi: Thursday lunch at the counter, not in the canteen', () => {
    came(4, ['gabi:counter_lunch']);
    assert.ok(!days[4].canteen, 'she went to the canteen');
  });
  check('Gabi: Friday the weekend wished, and on her way out before five', () => {
    came(5, ['gabi:weekend']);
    assert.ok(!days[5].names.includes('gabi:closing'), 'the weekday closing on a Friday');
    assert.ok(days[5].gone !== null && days[5].gone < 1020, `still there at ${days[5].gone}`);
  });
  // the IT floor's gossip at 13:50 (sim/life.js summonGabi) must not call her
  // up out of a ritual that keeps her downstairs (hooks.lifeHolds)
  check('the gossip upstairs does not call Gabi away from a ritual that keeps her (lifeHolds)', () => {
    gameStage.startDay({ dayIndex: 2, career: CAREERS.all });
    jumpStage(900 - env.time);
    for (let i = 0; i < 600 && !(atLeisure('gabi')?.p?.sit && !atLeisure('gabi').own); i++) run(0.5);
    const p = HOUSE.gabi, plan = [['wait', 99]];
    Object.assign(p, { plan, doing: lifeKey('gabi', 'doorkeeper'), doingOf: plan });
    assert.ok(lifeHolds('gabi'), 'the vendor at the door does not hold her');
    p.doing = lifeKey('gabi', 'counter_lunch');
    assert.ok(!lifeHolds('gabi'), 'a ritual that does not keep her holds her as well, so the half above proves nothing');
    p.doing = null; p.plan = [];
  });
  // her chair stands behind the reception counter: the house's lane point,
  // moved out in front of it, took her round its end and back before nearly
  // every deed (seventeen times in eighty minutes, sim/offstage.js walkTo)
  check('Gabi goes to her chair behind the counter, never round the front of it', () => {
    gameStage.startDay({ dayIndex: 3, career: CAREERS.all });
    jumpStage(900 - env.time);
    // first at her chair and free, or the house's own plan for her takes over
    for (let i = 0; i < 600 && !(atLeisure('gabi')?.p?.sit && !atLeisure('gabi').own); i++) run(0.5);
    assert.ok(atLeisure('gabi') && !atLeisure('gabi').own, `Gabi is not at leisure by ${env.time}`);
    const g = HOUSE.gabi, front = {};
    for (const [name, x, y] of [['from the lift', 337, 120], ['from her chair', 421, 124], ['from the menu board', 160, 124]]) {
      Object.assign(g, { floor: 'eg', x, y, visible: true, sit: false, pose: 'idle', state: 'free', plan: [['walk', 420, 124], ['sit', 1]], path: [], wait: 0 });
      let most = y;
      for (let i = 0; i < 1200 && (g.plan.length || g.path.length); i++) run(0.05, () => { most = Math.max(most, g.y); });
      assert.ok(Math.abs(g.x - 420) < 4 && g.sit, `${name}: she did not sit down (${Math.round(g.x)}, ${Math.round(g.y)})`);
      front[name] = most;
    }
    for (const [name, most] of Object.entries(front)) assert.ok(most < 130, `${name} she went out to y ${most.toFixed(0)}, in front of the counter (from 130)`);
  });
}

// Egon's corridor lamp as a week (lives/egon.js LAMP_WEEK): the recorded days
// fix it every morning, the game's week takes till Thursday
{
  const { W } = await import('../../src/sim/state.js');
  const { log } = await import('../../src/sim/life.js');
  const { LAMP_WEEK, LAMP_MORNING, LEAN } = await import('../../src/lives/egon.js');
  const { lifeRoutine } = await import('../../src/sim/lives.js');
  const LIFE_SRC = readFileSync(new URL('../../src/sim/life.js', import.meta.url), 'utf8');
  const FLOOR_STEPS = new Set([...LIFE_SRC.slice(LIFE_SRC.indexOf('export function nextStep'), LIFE_SRC.indexOf('// arriving and leaving')).matchAll(/case '(\w+)'/g)].map(m => m[1]));
  check('the lamp\'s week is written in the floor\'s own words, at a line of the floor\'s routine, with its lines in both languages', () => {
    assert.ok(FLOOR_STEPS.has('stairsOut') && FLOOR_STEPS.has('lift') && FLOOR_STEPS.size > 15, [...FLOOR_STEPS].join(' '));
    const bad = [];
    for (const [id, w] of Object.entries(LAMP_WEEK)) {
      if (!ROUTINE[id]?.some(([t]) => t === w.at)) bad.push(`${id} has no routine line at ${w.at}`);
      assert.equal(w.days.length, 5, 'a step list for every weekday');
      w.days.forEach((f, d) => {
        for (const [k, a, b] of f(tools)) {
          if (!FLOOR_STEPS.has(k)) bad.push(`${d} step ${k}`);
          if (k === 'go' && typeof a === 'string' && !SP[a] && !PLACES[a]) bad.push(`${d} place ${a}`);
          if (k === 'pose' && !POSES.has(a)) bad.push(`${d} pose ${a}`);
          if ((k === 'pose' && b) || (k === 'prop' && a)) { const p = k === 'prop' ? a : b; if (!PROPS.has(p)) bad.push(`${d} prop ${p}`); }
          if (k === 'emote' && !FACES.has(a)) bad.push(`${d} face ${a}`);
          if (k === 'note' && (!de[a] || !en[a])) bad.push(`${d} line ${a}`);
        }
      });
    }
    for (const [id, days] of Object.entries(LAMP_MORNING)) if (!LAMP_WEEK[id]) bad.push(`${id} stands something in the morning without a week`);
    assert.deepEqual(bad, []);
    // between the noticeboard and the copier, off the ways
    assert.ok(LEAN.x > 380 && LEAN.x < 400 && LEAN.y < 124, JSON.stringify(LEAN));
  });
  check('Egon\'s corridor lamp: looked at, written down, the ladder, fixed for good, and flickering again', () => {
    const got = [];
    for (let d = 1; d <= 5; d++) {
      gameStage.startDay({ dayIndex: d, career: CAREERS.fresh });
      gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
      const leansAtDawn = LIFE.cues.ladderLeans != null;
      jumpStage(Math.max(0, 600 - env.time));
      const mark = log.length ? log[0] : null;
      while (env.time < 660) { watchStage(null); watchStage({ who: 'egon' }); run(280); }
      const lines = []; for (const e of log) { if (e === mark) break; if (e.key.startsWith('routine.egon.lamp') || e.key === 'routine.egon.ladder') lines.unshift(e.key.slice('routine.egon.'.length)); }
      const noon = { flicker: W.flicker, leans: LIFE.cues.ladderLeans != null, ladder: W.ladder };
      jumpStage(1000 - env.time);
      got.push({ d, leansAtDawn, ...noon, lines: lines.join(' '), evening: W.flicker });
      watchStage(null);
    }
    assert.deepEqual(got, [
      { d: 1, leansAtDawn: false, flicker: true, leans: false, ladder: false, lines: 'lamp_look', evening: true },
      { d: 2, leansAtDawn: false, flicker: true, leans: false, ladder: false, lines: 'lamp_note', evening: true },
      { d: 3, leansAtDawn: false, flicker: true, leans: true, ladder: false, lines: 'lamp_ladder', evening: true },
      { d: 4, leansAtDawn: true, flicker: false, leans: false, ladder: false, lines: 'lamp_climbs lamp_fixed', evening: false },
      { d: 5, leansAtDawn: false, flicker: true, leans: false, ladder: false, lines: 'lamp_again', evening: true },
    ]);
  });
  check('outside the game the routine keeps its recorded line', () => {
    const was = LIFE.on;
    try { LIFE.on = false; assert.equal(lifeRoutine(CH.egon, 610), null); LIFE.on = true; assert.equal(typeof lifeRoutine(CH.egon, 610), 'function'); assert.equal(lifeRoutine(CH.egon, 690), null); }
    finally { LIFE.on = was; }
  });
}

// Off the IT floor for a while (lives/<id>.js `trips`, sim/lives.js startTrip):
// down the stairs, the house's figure walks it, and back up to the desk
console.log('\nOff the IT floor for a while');
{
  const { TRIP, routineHeld } = await import('../../src/sim/lives.js');
  const { SCHED, schedule } = await import('../../src/sim/loop.js');
  const LIFE_SRC = readFileSync(new URL('../../src/sim/life.js', import.meta.url), 'utf8');
  const FLOOR_STEPS = new Set([...LIFE_SRC.slice(LIFE_SRC.indexOf('export function nextStep'), LIFE_SRC.indexOf('// arriving and leaving')).matchAll(/case '(\w+)'/g)].map(m => m[1]));
  const trips = Object.values(LIVES).flatMap(l => (l.trips ?? []).map(d => ({ id: l.id, d, at: `${l.id}.trips.${d.name}` })));
  check('a trip is one of the IT floor\'s own, to a place on the floor it names, never with the radar up, and back in the floor\'s words', () => {
    assert.ok(trips.length >= 2, `${trips.length} trips`);
    const bad = [];
    for (const { id, d, at } of trips) {
      if (!CH[id]) bad.push(`${at}: not of the IT floor`);
      const q = PLACES[d.place];
      if (!q || q.floor !== d.floor || d.floor === 'og2') bad.push(`${at}: ${d.place} is not on ${d.floor}`);
      // the boss's radar: the line in stage/EIGENLEBEN.md, held in the trip's own condition
      if (d.open?.vals?.b?.[0] !== '<=' || !(d.open.vals.b[1] <= 60)) bad.push(`${at}: goes with the radar up`);
      if (!(d.often > 0 && d.often <= 1)) bad.push(`${at}: often ${d.often}`);
      if (!(d.at?.length === 2 && d.at[0] < d.at[1])) bad.push(`${at}: hours ${d.at}`);
      for (const [k, u, v] of typeof d.back === 'function' ? d.back(tools) : d.back ?? []) {
        if (!STEP_KINDS.has(k) && !FLOOR_STEPS.has(k)) bad.push(`${at} back step ${k}`);
        if (k === 'go' && !SP[u]) bad.push(`${at} back goes to ${u}`);
        if (k === 'hands' && !POSES.has(u)) bad.push(`${at} back pose ${u}`);
        if ((k === 'hands' && typeof v === 'string' && !PROPS.has(v)) || (k === 'prop' && u && !PROPS.has(u))) bad.push(`${at} back holds ${k === 'prop' ? u : v}`);
      }
    }
    assert.deepEqual(bad, []);
  });

  /** A weekday with Kevin's trips open and the day's share of them rolled
   *  as `on` says, every chance taken: followed from `from` to `until`. */
  function tripDay(d, on, [from, until], b = 20) {
    gameStage.startDay({ dayIndex: d, career: CAREERS.all, answers: [{ id: 'call_diskret_3', k: 2, ago: d > 1 ? 1 : 0 }] });
    gameStage.values({ l: 20, a: 20, b, rep: {} });
    Object.assign(LIFE.today, { 'kevin:club': on.includes('club'), 'kevin:car': on.includes('car') });
    const seen = { club: false, crouch: false, car: false, wash: false, heldOff: true, back: 0, offFloor: false };
    let away = null;
    const each = () => {
      const c = CH.kevin, p = HOUSE.kevin, tr = LIFE.trip;
      if (tr) { away ??= tr.d.name; if (c.off && !routineHeld(c)) seen.heldOff = false; if (c.off) seen.offFloor = true; }
      if (p.visible && p.floor === 'og3' && Math.abs(p.x - PLACES.snackFront.x) < 6) { seen.club = true; if (p.ground === 'crouch') seen.crouch = true; }
      if (p.visible && p.floor === 'eg' && Math.abs(p.x - PLACES.parkingTwo.x) < 24 && p.y > 154) { seen.car = true; if (p.pose === 'wash' && p.prop === 'towel') seen.wash = true; }
      if (!tr && away && c.visible && !c.off) { seen.back++; away = null; }
    };
    const mark = LIFE.log.length, chance = TRIP.chance;
    try {
      TRIP.chance = 1;
      jumpStage(Math.max(0, from - env.time));
      while (env.time < until) { watchStage(null); watchStage({ who: 'kevin' }); run(140, each); }
      // and home: the last one comes back
      for (let i = 0; i < 6 && LIFE.trip; i++) { watchStage(null); watchStage({ who: 'kevin' }); run(60, each); }
    } finally { TRIP.chance = chance; watchStage(null); }
    const went = LIFE.log.slice(mark).filter(([, id, name]) => id === 'kevin' && (name === 'club' || name === 'car'));
    return { went, seen };
  }
  const club = tripDay(2, ['club'], [600, 660]), car = tripDay(3, ['car'], [765, 800]);
  check('Kevin goes to the Club, crouches at C4, and comes back up to his desk', () => {
    assert.deepEqual(club.went.map(e => e[2]), ['club'], JSON.stringify(club.went));
    assert.ok(club.seen.offFloor && club.seen.club && club.seen.crouch && club.seen.back === 1, JSON.stringify(club.seen));
  });
  check('the day after the permit he polishes his car on place 2, and comes back up', () => {
    assert.deepEqual(car.went.map(e => e[2]), ['car'], JSON.stringify(car.went));
    assert.ok(car.seen.offFloor && car.seen.car && car.seen.wash && car.seen.back === 1, JSON.stringify(car.seen));
    // on the answer's own day the car is not there yet
    assert.deepEqual(tripDay(1, ['car'], [765, 800]).went, []);
  });
  check('the routine waits while he is off the floor, in both trips', () => {
    for (const x of [club, car]) assert.ok(x.seen.heldOff, 'a routine line free to run while he was away');
  });
  // asked directly: the run's two trips lie hours apart and would never meet the gap
  const w = { p: CH.kevin, floor: 'og2', own: true };
  /** At 13:00 on a Thursday, both trips open and rolled in, every chance taken. */
  function atOne() {
    gameStage.startDay({ dayIndex: 4, career: CAREERS.all, answers: [{ id: 'call_diskret_3', k: 2, ago: 1 }] });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(780 - env.time);
    Object.assign(LIFE.today, { 'kevin:club': true, 'kevin:car': true });
    // at his desk with nothing on: where 13:00 finds him is the dice's, and
    // busy, on his way or at the lift the routine waits anyway (a probe that
    // moved the dice had the line 'not run once he was back')
    Object.assign(CH.kevin, { act: null, path: [], inElev: false, atElev: false }); LIFE.trip = null;
  }
  check('one trip an hour at most', () => {
    const chance = TRIP.chance;
    try {
      TRIP.chance = 1; atOne();
      LIFE.lastTrip = env.time - TRIP.gap + 5; lifeDeed('kevin', w);
      assert.equal(LIFE.trip, null, 'a trip within the hour');
      LIFE.lastTrip = env.time - TRIP.gap - 1; CH.kevin.act = null; lifeDeed('kevin', w);
      assert.ok(LIFE.trip, 'no trip after the hour');
    } finally { TRIP.chance = chance; LIFE.trip = null; CH.kevin.act = null; }
  });
  check('the routine\'s line waits for the trip, and runs once he is back (sim/loop.js schedule)', () => {
    atOne();
    const s = SCHED.find(q => q.c.id === 'kevin'), at = s.list.findIndex(([t]) => t === 800);
    assert.ok(at >= 0, 'his line at 13:20');
    s.i = at; env.time = 801; CH.kevin.act = null;
    LIFE.trip = { id: 'kevin', d: LIVES.kevin.trips[0], state: 'away', since: LIFE.clock };
    schedule(); assert.equal(s.i, at, 'the line ran while he was away');
    LIFE.trip = null; schedule(); assert.equal(s.i, at + 1, 'the line did not run once he was back');
  });
  check('a trip happens on its share of the days, rolled once a day', () => {
    // no chance taken, so no trip starts and every ask comes to the roll
    const chance = TRIP.chance;
    try {
      TRIP.chance = 0;
      gameStage.startDay({ dayIndex: 2, career: CAREERS.all, answers: [] });
      jumpStage(600 - env.time);
      const got = [];
      for (let i = 0; i < 40; i++) { CH.kevin.act = null; LIFE.lastTrip = -1e9; lifeDeed('kevin', w); got.push(LIFE.today['kevin:club']); }
      assert.equal(LIFE.trip, null, 'a trip without its chance');
      assert.equal(typeof got[0], 'boolean', 'the club was rolled');
      assert.deepEqual([...new Set(got)], [got[0]], 'rolled again the same day');
    } finally { TRIP.chance = chance; CH.kevin.act = null; LIFE.trip = null; }
  });
  check('no trip with the boss\'s radar over 60', () => {
    assert.deepEqual(tripDay(5, ['club', 'car'], [600, 700], 80).went, []);
  });
}

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exitCode = failures ? 1 : 0;
