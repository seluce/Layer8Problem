// Everybody's own day (src/sim/lives.js, src/lives/): what a life names is
// there - places, poses, things in the hand, words in both languages, the
// events, answers, badges and spots it waits for - and, through the game's own
// entry, what it does comes when it should and not before.
// node tools/bench/lives.test.mjs [--static] [--part=<name>]   (exit code 1 on a failure)
//
// The followed days take nearly all of the time and do not need each other:
// every part() below is a process of its own (parts.mjs), and --part=<name>
// plays that one alone.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { partsOf } from './parts.mjs';

let a = +(process.env.DICE ?? 5) >>> 0;   // DICE=<n> plays it with other dice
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
const { SKIES } = await import('../../src/sim/weather.js');
const { AT_DESK, EVERY, WALKERS_MOST, atLeisure, spotFree, walkersOnFloor } = await import('../../src/sim/everyday.js');
const { LIVES } = await import('../../src/lives/index.js');
const { LIFE, AGAIN, doingOf, lifeDeed, lifeHolds, lifeKey, lifeTools, routineWeeks } = await import('../../src/sim/lives.js');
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
const KINDS = ['rituals', 'habits', 'visits', 'trips', 'counter'];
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
    if (c.weather && c.weather.some(w => !SKIES.includes(w))) bad.push(`${at} weather ${c.weather}`);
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
    // time: its routine would bring them out of the lift after they had gone -
    // unless their week leaves that line out on every day they leave early
    // (Markus on Friday, routineWeek)
    const leftOut = (t, d) => !!d.open?.days && d.open.days.every(day => routineWeeks(l.id).some(w => w.at === t && w.days[day]?.(tools).length === 0));
    for (const d of own) for (const [t] of ROUTINE[l.id] ?? []) if (d.leave && d.leave <= t && !leftOut(t, d)) bad.push(`${l.id} leaves at ${d.leave}, the floor wants them at ${t}`);
    // two of one day at once only where one's `not` is the other's condition
    // (the printer duel before the boss's rage and after it)
    const implies = (q, c) => Object.entries(c).every(([k, v]) => (k === 'days' ? !!q.days && q.days.every(d => v.includes(d)) : JSON.stringify(q.open?.[k]) === JSON.stringify(v)));
    // and the snowman and the heap of leaves, which no day has both of (below)
    const seasons = (p, q) => [p.name, q.name].sort().join() === 'leaves,snowman';
    const apart = (p, q) => seasons(p, q) || (p.open?.not && implies(q, p.open.not)) || (q.open?.not && implies(p, q.open.not));
    for (let i = 0; i < rituals.length; i++) for (let j = i + 1; j < rituals.length; j++) {
      const p = rituals[i], q = rituals[j], sameDay = !p.days || !q.days || p.days.some(d => q.days.includes(d));
      if (sameDay && p.at[0] < q.at[1] && q.at[0] < p.at[1] && !apart(p, q)) bad.push(`${l.id}: ${p.name} and ${q.name} at once`);
    }
  }
  assert.deepEqual(bad, []);
});

// what a weekday is about does not hang on the dice: a ritual of one or two
// days with a short window keeps its person, or a visit begun just before it
// outlasts it (Markus' second printer duel, Dr. Wichtig's vision printed)
const SHORT = 30;
check('a ritual of one or two weekdays with a window of half an hour or less keeps its person', () => {
  const loose = Object.values(LIVES).flatMap(l => (l.rituals ?? []).filter(r => r.at && r.days?.length <= 2 && r.at[1] - r.at[0] <= SHORT && !r.keeps).map(r => `${l.id}.${r.name} ${r.at}`));
  assert.deepEqual(loose, []);
});

// a guest has no `keeps`: whoever a kept ritual counts on is named in its
// `awaits`, and no errand of their round falls into it
const GUEST_LIVES = (await import('../../src/lives/guests.js')).GUEST_LIVES;
check('a ritual that keeps its person and asks a guest for an answer awaits them, and none of their rounds is due then', () => {
  const bad = [];
  let named = 0;
  for (const l of Object.values(LIVES)) for (const r of l.rituals ?? []) {
    const asked = new Set((JSON.stringify(typeof r.steps === 'function' ? r.steps(tools) : r.steps).match(/\["react","\w+"/g) ?? []).map(m => m.slice(10, -1)).filter(id => ROUNDS[id]));
    if (r.keeps) for (const id of asked) if (!r.awaits?.includes(id)) bad.push(`${l.id}.${r.name} asks ${id} and does not await them`);
    for (const id of r.awaits ?? []) {
      named++;
      // asked by the ritual itself, or come for a deed of the same name
      const comes = GUEST_LIVES[id]?.rituals?.some(q => q.name === r.name && q.when && q.at[0] >= r.at[0] && q.at[0] < r.at[1]);
      if (!r.keeps || !(asked.has(id) || comes)) bad.push(`${l.id}.${r.name} awaits ${id} for nothing`);
      for (const q of ROUNDS[id]?.rounds ?? []) if ((!q.days || !r.days || q.days.some(d => r.days.includes(d))) && q.at > r.at[0] - 20 && q.at < r.at[1] + 10) bad.push(`${id} is on an errand at ${q.at}, ${l.id}.${r.name} is at ${r.at}`);
    }
  }
  assert.deepEqual(bad, []);
  assert.ok(named >= 3, `only ${named} named`);
});

// ---------- the day, as the player watches it ----------
// (--static stops here: the tables alone, in seconds instead of minutes)
if (process.argv.includes('--static')) { console.log(failures ? `\n${failures} FAILED` : '\nall passed'); process.exit(failures ? 1 : 0); }
console.log('\nWhat they do, followed');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { mountStage(el()); playStage(true); } });
const BADGE_ASKS = LIFE_ASKS.filter(x => x.startsWith('ach_'));
const CAREERS = {
  fresh: { days: 0, weeks: 0, badges: [], seen: [] },
  all: { days: 40, weeks: 6, badges: BADGE_ASKS, seen: LIFE_ASKS.filter(x => !x.startsWith('ach_')) },
};
const keyOf = (id, name) => lifeKey(id, name);
const startedIn = (from) => LIFE.log.slice(from);
/** What began from a minute of the day on: by the minute, not by the log's
 *  length, which keeps its last 400 only (and a new day empties it). */
const startedSince = minute => LIFE.log.filter(e => e[3] >= minute - 1);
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
await part('the first days', () => {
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
check("everybody's rituals begin inside their window and on their weekdays, once a day", () => assert.deepEqual(ritualSlips(everyFresh), []));
check('nobody does a habit again before its pause is over', () => assert.deepEqual(pauseSlips(everyFresh), []));
check('for a fresh player nobody shows what the house has not let them show yet', () => {
  const bad = everyFresh.filter(([, id, name]) => kindOf(deedOf(id, name)?.open) !== 'always').map(([, id, name]) => `${id}.${name}`);
  assert.deepEqual([...new Set(bad)], []);
});
check('every life shows something of its own on the first days', () => {
  const shown = new Set(everyFresh.map(([, id]) => id));
  assert.deepEqual(Object.keys(LIVES).filter(id => !shown.has(id)), []);
});
});
await part('a regular', () => {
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
check("everybody's rituals begin inside their window and on their weekdays, once a day, in a regular week", () => assert.deepEqual(ritualSlips(everyAll), []));
check('nobody does a habit again before its pause is over, in a regular week', () => assert.deepEqual(pauseSlips(everyAll), []));
});
await part('watched', () => {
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
});

// the week's encounters (stage/EIGENLEBEN.md §8): who comes to Egon on
// which weekday, and that the other one answers. Followed from the morning,
// in the stage's own dice: a ritual that keeps its person has to come
await part("Egon's encounters", async () => {
  const answered = (who, from) => EVERY.log.some(([c, id, name]) => c >= from && id === who && name === 'meet');
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  // Egon at work while his guest stands there: his knocks beside Blaschke at
  // the fuse box, his nods beside the old admin at the workbench. Which of
  // their signs they draw is their dice; that the two meet is the ritual's
  const beside = (guest, place, pose) => { const e = seen('egon'), o = guestFigure(guest), q = PLACES[place];
    return !!e && !!o && o.visible && o.floor === q.floor && !o.path.length && Math.abs(o.x - q.x) < 60 && e.floor === q.floor && Math.abs(e.p.x - q.x) < 60 && e.p.pose === pose; };
  const days = {};
  for (const [day, ...stretches] of [[2, [480, 560], [800, 850]], [5, [530, 660]]]) {
    gameStage.startDay({ dayIndex: day, career: CAREERS.all, answers: day === 5 ? [{ id: 'srv_fremder_stick_2c', k: 1, ago: 2 }] : [] });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(Math.max(0, stretches[0][0] - 10 - env.time));
    const from = env.time, clock = EVERY.clock, met = new Set();
    for (const stretch of stretches) { jumpStage(Math.max(0, stretch[0] - 10 - env.time)); while (env.time < stretch[1]) { watchStage(null); watchStage({ who: 'egon' }); run(60, () => {
      for (const id of ['gabi', 'egon']) if (answered(id, clock)) met.add(id);
      if (beside('blaschke', 'fuseBox', 'push')) met.add('blaschke');
      if (beside('oldadmin', 'workbench', 'nod')) met.add('oldadmin');
      if (beside('carpenter', 'workbench', 'nod')) met.add('carpenter');
    }); } }
    watchStage(null);
    days[day] = { names: startedSince(from).map(([, id, name]) => `${id}:${name}`), met };
  }
  check('Tuesdays Blaschke at the fuse box and the carpenter at the workbench', () => {
    const { names, met } = days[2];
    for (const n of ['egon:blaschke', 'carpenter:real_wood']) assert.ok(names.includes(n), `${n} never came: ${names.join(' ')}`);
    assert.ok(met.has('blaschke'), 'Egon did not knock while Blaschke stood at the fuse box');
    assert.ok(met.has('carpenter'), 'and did not nod to the carpenter');
  });
  // Gabi does answer: the box waits until she is back and free (t.there)
  check('Fridays the box goes up to Gabi, who answers, and the old admin talks shop at the workbench', () => {
    const { names, met } = days[5];
    for (const n of ['egon:box_to_gabi', 'egon:shop_talk']) assert.ok(names.includes(n), `${n} never came: ${names.join(' ')}`);
    assert.ok(met.has('gabi'), 'Gabi did not answer the box');
    assert.ok(met.has('oldadmin'), 'Egon did not nod while the old admin stood at the workbench');
    assert.ok(!names.includes('egon:smoke'), 'he smoked on a Friday morning, with the old admin due');
  });
});

// Gabi's week (lives/gabi.js): Monday Chantal with the weekend's photos,
// Tuesday the vendor kept at the door and the heavy parcel ducked, Wednesday
// the courier asked for a word, Thursday lunch at the counter, Friday the
// weekend wished and gone at 16:55. Followed from shortly before, in the
// stage's own dice
await part("Gabi's week", async () => {
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  const days = {};
  const SENT_ON = [{ id: 'rep_gabi_filler_good_1', k: 1, ago: 1 }];
  for (const [day, stretch] of [[1, [570, 640]], [2, [800, 860]], [3, [570, 600]], [4, [745, 800]], [5, [980, 1030]]]) {
    gameStage.startDay({ dayIndex: day, career: CAREERS.all, answers: day === 2 ? SENT_ON : [] });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(Math.max(0, stretch[0] - env.time));
    const from = env.time, got = { photos: false, biscuit: false, clue: false, ducked: false, raised: false, canteen: false, gone: null, outFront: false, shown: false };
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
    days[day] = { names: startedSince(from).map(([, id, name]) => `${id}:${name}`), ...got };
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
    // looked up, not named: the one named here came to keep her one day
    const loose = LIVES.gabi.rituals.find(r => !r.keeps);
    assert.ok(loose, 'every ritual of hers keeps her, and the half above proves nothing');
    p.doing = lifeKey('gabi', loose.name);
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
});

// Elster's week (lives/elster.js): Tuesday Holger's toner, Wednesday the
// sparkling wine looked for, Thursday the birthday round at box K1 with Gabi,
// Frau Sonntag and Holger (lives/k1.js), Friday upright until the deadline at
// twelve and lunch at her desk. Followed from shortly before, in the stage's
// own dice; Thursday with the box made the meeting point on Monday
await part("Elster's week", async () => {
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  const { K1_AT, K1_CUES } = await import('../../src/lives/k1.js');
  const near = (o, place, d) => { const q = PLACES[place]; return !!o && o.visible && o.floor === q.floor && !o.path.length && Math.abs(o.x - q.x) < d; };
  const days = {};
  for (const [day, stretch, storyFlags = {}] of [[2, [590, 645]], [3, [630, 700]], [4, [815, 875], { path_karton_kult: 1 }], [5, [700, 760]]]) {
    gameStage.startDay({ dayIndex: day, career: CAREERS.all, storyFlags });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(Math.max(0, stretch[0] - env.time));
    const from = env.time, got = { cues: {}, handed: false, printer: false, fridge: false, ruler: false, guards: false, cleared: false, ducked: false, watch: false, red: null, eats: false, canteen: false };
    while (env.time < stretch[1]) { watchStage(null); watchStage({ who: 'elster' }); run(60, () => {
      const e = seen('elster'), g = seen('gabi'), h = guestFigure('holger');
      // Tuesday: the cartridge handed over while he stands at her desk, then at the printer with it
      if (e?.p.prop === 'toner' && e.p.pose === 'push' && near(h, 'elsterSeat', 40)) got.handed = true;
      if (h?.prop === 'toner' && near(h, 'markusPrinter', 40)) got.printer = true;
      // Wednesday: in the IT floor's kitchen, at the fridge
      if (e?.own && e.floor === 'og2' && !e.p.path.length && Math.abs(e.p.x - SP.fridge[0]) < 30) got.fridge = true;
      // Thursday: the cues in the order they come, the ruler at the box, Gabi
      // keeping it, the plate gone again, and Gabi down in time for the heavy parcel
      for (const k of K1_CUES) if (LIFE.cues[k] != null && got.cues[k] === undefined) got.cues[k] = env.time;
      if (e?.floor === 'og2' && e.p.prop === 'ruler' && e.p.pose === 'tinker' && Math.abs(e.p.x - K1_AT.elster[0]) < 10) got.ruler = true;
      if (g?.floor === 'og2' && g.p.pose === 'cross' && Math.abs(g.p.x - K1_AT.gabi[0]) < 10) got.guards = true;
      if (got.cues.k1Cake !== undefined && LIFE.cues.k1Cake == null) got.cleared = true;
      if (g?.floor === 'eg' && g.p.ground === 'huddle' && near(guestFigure('courier'), 'receptionDesk', 64)) got.ducked = true;
      // Friday: the watch, the red pen, the box of lunch at the desk, and no canteen
      if (e?.p.prop === 'watch') got.watch = true;
      if (e?.p.prop === 'redpen' && got.red === null) got.red = env.time;
      if (e?.p.prop === 'tupper' && e.p.pose === 'drink' && near(e.p, 'elsterSeat', 12)) got.eats = true;
      if (HOUSE.elster.lunchDone) got.canteen = true;
    }); }
    watchStage(null);
    days[day] = { names: startedSince(from).map(([, id, name]) => `${id}:${name}`), ...got };
  }
  const came = (day, list) => { for (const n of list) assert.ok(days[day].names.includes(n), `${n} never came: ${days[day].names.join(' ')}`); };
  check('Elster: Tuesday Holger brings a receipt, she hands him a toner, and he takes it to the printer', () => {
    came(2, ['holger:toner', 'elster:toner']);
    assert.ok(days[2].handed, 'the cartridge handed to nobody');
    assert.ok(days[2].printer, 'Holger never stood at the sales printer with it');
  });
  check('Elster: Wednesday she looks in the IT floor\'s fridge for the hump-day fizz', () => {
    came(3, ['elster:sparkling']);
    assert.ok(days[3].fridge, 'not at the fridge upstairs');
  });
  check('Elster: Thursday the birthday round at box K1: the cake, the candles at two, the ruler, Holger\'s two pieces, the plate away, and Gabi down for the heavy parcel', () => {
    const d = days[4], c = d.cues;
    came(4, ['gabi:birthday', 'elster:birthday', 'sonntag:birthday', 'holger:birthday']);
    for (const k of K1_CUES) assert.ok(c[k] !== undefined, `${k} never came: ${JSON.stringify(c)}`);
    assert.ok(c.k1Cake <= c.k1Candles && c.k1Candles <= c.k1Cut && c.k1Cut <= c.k1Piece1 && c.k1Piece1 <= c.k1Piece2 && c.k1Piece2 <= c.k1Piece3, `out of order: ${JSON.stringify(c)}`);
    assert.ok(c.k1Candles >= 839, `the candles lit at ${c.k1Candles}, before two`);
    assert.ok(d.guards, 'Gabi did not keep the box');
    assert.ok(d.ruler, 'no ruler laid on at the box');
    assert.ok(d.cleared, 'the plate never taken away');
    assert.ok(d.ducked, 'Gabi was not down behind the counter for the heavy parcel');
  });
  check('Elster: Friday upright until twelve, the red pen at one past, and lunch at her desk', () => {
    came(5, ['elster:deadline', 'elster:desk_lunch']);
    assert.ok(days[5].watch, 'no look at the watch');
    assert.ok(days[5].red !== null && days[5].red >= 721, `the red pen at ${days[5].red}`);
    assert.ok(days[5].eats, 'no lunch at her desk');
    assert.ok(!days[5].canteen, 'she went to the canteen');
  });
  // while a ritual that keeps her is close, the everyday fills every pause
  // with a desk deed (sim/everyday.js decide): another ritual that is due
  // must be begun by lifeDeed itself, or tickLives finds her free for it
  // only at its window's end (the airing at 9:58, Holger at her desk at ten)
  check('Elster: with the toner close, the airing that is due goes before a desk deed', () => {
    gameStage.startDay({ dayIndex: 2, career: CAREERS.all });
    jumpStage(588 - env.time);
    // the airing held back meanwhile, and the IT floor with room for her
    // and at the window (upToIt refuses a visit while four walk there): what is asked is only
    // whether lifeDeed begins it, not whether the floor is quiet
    LIFE.done['elster:airing'] = 0;
    const free = () => atLeisure('elster')?.p?.sit && !atLeisure('elster').own && walkersOnFloor() + EVERY.visits.length < WALKERS_MOST && spotFree('kwin', 'elster', false);
    for (let i = 0; i < 1200 && !free() && env.time < 597; i++) run(0.25);
    assert.ok(free(), `Elster not at leisure at her desk with room upstairs before the airing's end (${env.time})`);
    delete LIFE.done['elster:airing'];
    const mark = LIFE.log.length;
    assert.ok(lifeDeed('elster', atLeisure('elster')), 'lifeDeed began nothing');
    assert.deepEqual(startedIn(mark).map(([, id, name]) => `${id}:${name}`), ['elster:airing']);
  });
  // four who walk there already: a visit waits, an appointment does not
  check('Elster: a full IT floor holds up a visit, not the birthday round', () => {
    const asked = (day, minute, storyFlags = {}) => {
      gameStage.startDay({ dayIndex: day, career: CAREERS.all, storyFlags });
      jumpStage(minute - env.time);
      for (let i = 0; i < 400 && !(atLeisure('elster')?.p?.sit && !atLeisure('elster').own); i++) run(0.25);
      const mark = LIFE.log.length, there = EVERY.visits;
      EVERY.visits = Array.from({ length: WALKERS_MOST }, () => ({ id: 'nobody' }));
      try { lifeDeed('elster', atLeisure('elster')); } finally { EVERY.visits = there; }
      return startedIn(mark).map(([, id, name]) => `${id}:${name}`);
    };
    assert.deepEqual(asked(4, 828, { path_karton_kult: 1 }), ['elster:birthday']);
    assert.deepEqual(asked(2, 588), []);
  });
  // the box's drawing reads the cues by name (render/traces/sq_kopierer_karton.js):
  // a cue renamed on one side is a cake that never shows
  check('the box\'s drawing reads every cue the birthday round leaves', () => {
    const src = readFileSync(new URL('../../src/render/traces/sq_kopierer_karton.js', import.meta.url), 'utf8');
    assert.deepEqual(K1_CUES.filter(k => !src.includes(k)), []);
  });
});

// Markus' week (lives/markus.js): Monday the weekend asked after at Müller's
// desk, Tuesday the printer-leasing man Gabi sent up, Wednesday the second
// printer duel, Thursday the last schnitzel and the bell for it, Friday the
// two meetings and home by half past three, without the floor's printer at four
await part("Markus' week", async () => {
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  const { log, run: runFloor } = await import('../../src/sim/life.js');
  const near = (o, place, d) => { const q = PLACES[place]; return !!o && o.visible && o.floor === q.floor && !o.path.length && Math.abs(o.x - q.x) < d; };
  // Müller, the player's figure, kept at his desk or in the kitchen for the
  // Monday line: whether he is there at 9:05 is his own day's dice
  const HOLD = { mon: [['go', 'muellerSeat'], ['face', 1], ['sit', 1, 'type'], ['wait', 240]], monAway: [['go', 'kwin'], ['face', -1], ['pose', 'drink', 'mug'], ['wait', 240]] };
  const SENT = [{ id: 'rep_gabi_filler_good_1', k: 1, ago: 0 }];
  const days = {};
  for (const [tag, day, career, stretch, answers = []] of [['mon', 1, CAREERS.fresh, [535, 570]], ['monAway', 1, CAREERS.fresh, [535, 570]], ['tue', 2, CAREERS.all, [790, 884], SENT], ['wed', 3, CAREERS.fresh, [890, 918]], ['wedAfter', 3, CAREERS.all, [890, 918]],
    ['thu', 4, CAREERS.fresh, [716, 830]], ['fri', 5, CAREERS.fresh, [830, 975]]]) {
    gameStage.startDay({ dayIndex: day, career, answers });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(Math.max(0, stretch[0] - env.time));
    if (HOLD[tag]) assert.ok(runFloor(CH.mueller, HOLD[tag], 'bench'), 'Müller could not be kept');
    const from = env.time, lines = log[0] ?? null, got = { asksNobody: false, pitched: false, upstairs: false, out: false, mullerSighs: false, schnitzel: false, cookCrossed: false, cheers: false, gone: null, at4: false };
    while (env.time < stretch[1]) { watchStage(null); watchStage({ who: 'markus' }); run(60, () => {
      const m = seen('markus'), v = guestFigure('vendor'), k = seen('koch');
      if (CH.mueller?.emote === '...' && CH.markus?.visible && !CH.markus.off && Math.abs(CH.markus.x - CH.mueller.x) < 50) got.mullerSighs = true;
      if (CH.markus?.emote === '?' && CH.markus.visible && !CH.markus.off && Math.abs(CH.markus.x - SP.behind[0]) < 12) got.asksNobody = true;
      if (near(v, 'markusSeat', 50)) got.upstairs = true;
      if (got.upstairs && LIFE.cues.pitchBack != null && m && !m.own && m.p.pose === 'point') got.pitched = true;
      if (got.upstairs && v && !v.visible) got.out = true;
      if (m?.p.prop === 'schnitzel') got.schnitzel = true;
      if (m?.floor === 'eg' && m.p.doing === 'life.markus.schnitzel' && k?.p.pose === 'cross' && Math.abs(k.p.x - m.p.x) < 90) got.cookCrossed = true;
      if (m && !m.own && m.p.pose === 'cheer' && Math.abs(m.p.x - 846) < 12) got.cheers = true;
      if (got.gone === null && HOUSE.markus.state === 'gone') got.gone = env.time;
      if (env.time >= 958 && CH.markus?.visible && !CH.markus.off) got.at4 = true;
    }); }
    watchStage(null);
    const notes = []; for (const e of log) { if (e === lines) break; if (e.key.startsWith('routine.markus.')) notes.unshift(e.key.slice('routine.markus.'.length)); }
    days[tag] = { names: startedSince(from).filter(([, id]) => id === 'markus').map(([, , name]) => name), notes, ...got };
  }
  check('Markus: Monday out of the lift he asks Müller about the weekend, and Müller sighs; with Müller away, an empty chair is asked nothing', () => {
    const d = days.mon, a = days.monAway;
    assert.ok(d.notes.includes('weekend') && !d.notes.includes('arrives'), `the lines: ${d.notes.join(' ')}`);
    assert.ok(d.mullerSighs, 'no sigh from Müller');
    assert.ok(!a.notes.includes('weekend') && !a.mullerSighs && a.asksNobody, JSON.stringify({ notes: a.notes, sighs: a.mullerSighs, asksNobody: a.asksNobody }));
  });
  check('Markus: Tuesday the man Gabi sent up meets him, both pitch, and the man gives up and goes; no stair call that day', () => {
    const d = days.tue;
    assert.ok(d.names.includes('vendor'), `vendor never came: ${d.names.join(' ')}`);
    assert.ok(!d.names.includes('stair_call'), 'the stair call as well');
    assert.ok(d.upstairs && d.pitched && d.out, JSON.stringify(d));
  });
  check('Markus: Wednesday the second printer duel, and once he has seen the boss lose to it, his back to it', () => {
    assert.ok(days.wed.names.includes('printer_again') && !days.wed.names.includes('printer_back'), days.wed.names.join(' '));
    assert.ok(days.wedAfter.names.includes('printer_back') && !days.wedAfter.names.includes('printer_again'), days.wedAfter.names.join(' '));
  });
  check('Markus: Thursday the last schnitzel at the counter, the cook\'s arms crossed, and the bell for it', () => {
    const d = days.thu;
    assert.ok(d.names.includes('schnitzel') && d.names.includes('schnitzel_bell'), d.names.join(' '));
    assert.ok(d.schnitzel, 'no schnitzel in his hands');
    assert.ok(d.cookCrossed, 'the cook did not cross his arms');
    assert.ok(d.cheers, 'no cheer at the bell');
  });
  check('Markus: Friday the two meetings, home by half past three, and the floor\'s printer at four without him', () => {
    const d = days.fri;
    assert.ok(d.names.includes('two_meetings') && !d.names.includes('solitaire'), d.names.join(' '));
    // off at half past three, once an errand he is on is done; from his chair to
    // the gate it is eight minutes, more with a queue at the lift. 938 to 946.5
    // over eight sets of dice: at 945 the check was one on luck
    assert.ok(d.gone !== null && d.gone < 950, `gone at ${d.gone}`);
    assert.ok(!d.at4, 'up on the IT floor at four');
  });
});

// Chantal's week (lives/chantal.js): Monday the motto on the flipchart,
// Tuesday the feel-good round with the one apple, Wednesday the smoothies and
// the floor pilates with Lena, Thursday the circle in the lunch break
// (lives/circle.js), Friday the tech talk with Kevin and the analogue hour
await part("Chantal's week", async () => {
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  const { log } = await import('../../src/sim/life.js');
  const { CIRCLE_AT, CIRCLE_CUES } = await import('../../src/lives/circle.js');
  const TALK = [{ id: 'sq_kevin_voice_2a', k: 1, ago: 0 }];
  const onChair = id => { const w = seen(id), [x] = CIRCLE_AT[id]; return !!w && w.floor === 'og1' && w.p.sit && !w.p.path.length && Math.abs(w.p.x - x) < 4; };
  const days = {};
  // (from well before a ritual that keeps its person: while the stage jumps
  // nothing is kept, and Lena began her errand upstairs on the way there)
  for (const [tag, day, career, stretches, answers = []] of [['mon', 1, CAREERS.fresh, [[684, 735]]], ['tue', 2, CAREERS.fresh, [[604, 650], [684, 730]]], ['wed', 3, CAREERS.all, [[604, 668], [856, 905]]], ['wedFresh', 3, CAREERS.fresh, [[856, 890]]],
    ['thu', 4, CAREERS.fresh, [[710, 800]]], ['thuAll', 4, CAREERS.all, [[710, 780]]], ['fri', 5, CAREERS.all, [[822, 866], [896, 930]], TALK], ['friFresh', 5, CAREERS.fresh, [[822, 850]]]]) {
    gameStage.startDay({ dayIndex: day, career, answers });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    const got = { names: [], notes: [], heart: null, sun: null, apple: false, grabs: false, round: false, legs: false, hipster: false, three: false, two: false, torben: false, tears: false, photo: false, late: null, talk: false, away: false, gabiUp: false, dark: null };
    for (const [a, b] of stretches) {
      jumpStage(Math.max(0, a - env.time));
      const from = env.time, lines = log[0] ?? null;
      while (env.time < b) { watchStage(null); watchStage({ who: 'chantal' }); run(60, () => {
        const c = seen('chantal'), l = seen('lena'), k = CH.kevin, bernd = guestFigure('bernd'), n = guestFigure('newbie'), h = guestFigure('hipster');
        if (c?.p.prop === 'apple' && c.floor === 'og1') { got.apple = true; if (n?.pose === 'reach') got.grabs = true; }
        if (c?.p.prop === 'smoothie' && l?.p.prop === 'smoothie' && c.floor === l.floor && Math.abs(c.p.x - l.p.x) < 40) got.round = true;
        if (c?.p.ground && l?.p.ground && c.p.sit && l.p.sit && c.floor === 'og1' && l.floor === 'og1' && Math.abs(c.p.x - 246) < 60) { got.legs = true; }
        if (c?.p.ground && h?.pose === 'cheer') got.hipster = true;
        const t = onChair('torben'); if (onChair('chantal') && onChair('lena')) { got.two = true; if (t) got.three = true; } if (t) got.torben = true;
        if (LIFE.cues.praiseBernd != null && bernd?.prop === 'hanky' && bernd.floor === 'og1' && Math.abs(bernd.x - 636) < 8) { got.tears = true; if (c?.p.pose === 'phoneup') got.photo = true; }
        if (LIFE.cues.circleOver != null && got.late === null && c?.floor === 'eg' && c.p.x < 300) got.late = env.time;
        // while he talks into it, never his back to her (a glance in the middle
        // of the talk turned a wrong start round, and the check saw nothing)
        if (LIFE.cues.techTalkKevin != null && LIFE.cues.techTalkOver == null && k?.visible && !k.off && !k.path.length && k.pose === 'show') {
          if (CH.chantal?.prop === 'mic' && CH.chantal.dir === 1 && Math.abs(k.x - CH.chantal.x) < 45 && k.dir === -1) got.talk = true; else got.away = true;
        }
        if (CH.gabi?.visible && !CH.gabi.off && CH.gabi.act?.label === 'gossip') got.gabiUp = true;
      }); }
      watchStage(null);
      got.names.push(...startedSince(from).map(([, id, name]) => `${id}:${name}`));
      for (const e of log) { if (e === lines) break; if (/^routine\.(chantal|gossip)/.test(e.key)) got.notes.unshift(e.key.slice(8)); }
    }
    days[tag] = Object.assign(got, { heart: LIFE.cues.mottoHeart ?? null, sun: LIFE.cues.mottoSun ?? null, dark: LIFE.cues.analogue ?? null });
  }
  const mine = d => d.names.filter(n => n.startsWith('chantal:')).join(' ');
  check('Chantal: Monday the motto on the flipchart, first the heart and then the sun', () => {
    const d = days.mon;
    assert.ok(d.names.includes('chantal:motto'), mine(d));
    assert.ok(d.heart !== null && d.sun > d.heart, `heart ${d.heart}, sun ${d.sun}`);
  });
  check('Chantal: Tuesday the feel-good round with one apple, the new man reaching for it, and she eats it', () => {
    const d = days.tue;
    assert.ok(d.names.includes('chantal:brainstorm') && d.names.includes('chantal:feelgood') && !d.names.includes('chantal:smoothie'), mine(d));
    assert.ok(d.apple && d.grabs, JSON.stringify(d));
  });
  check('Chantal: Wednesday the smoothies with Lena, and the pilates once the player has seen it, the hipster trying an arm', () => {
    const d = days.wed;
    assert.ok(d.round && !d.names.includes('chantal:brainstorm'), `no round: ${mine(d)}`);
    assert.ok(d.names.includes('chantal:pilates') && d.names.includes('lena:pilates') && d.legs, `no pilates: ${mine(d)}`);
    assert.ok(d.hipster, 'the hipster did not try');
    assert.ok(!days.wedFresh.names.some(n => n.endsWith(':pilates')), 'pilates before the event has told of it');
  });
  check('Chantal: Thursday the circle in the lunch break, on the three free chairs, Bernd in tears, and lunch afterwards', () => {
    const d = days.thu, q = days.thuAll;
    assert.ok(d.three, `not the three of them: ${d.names.filter(n => n.endsWith(':circle')).join(' ')}`);
    assert.ok(d.tears && d.photo, `Bernd: tears ${d.tears}, photo ${d.photo}`);
    assert.ok(d.late !== null && d.late > 735, `lunch at ${d.late}`);
    assert.ok(q.two && !q.torben, `after his soul animal Torben is not asked: two ${q.two}, Torben ${q.torben}`);
  });
  check('Chantal: Friday the tech talk with Kevin instead of the gossip, and the monitor off in the analogue hour', () => {
    const d = days.fri, f = days.friFresh;
    assert.ok(d.talk && !d.away && d.notes.includes('chantal.tech_talk') && !d.gabiUp, JSON.stringify({ talk: d.talk, away: d.away, notes: d.notes, gabiUp: d.gabiUp }));
    assert.ok(d.names.includes('chantal:analogue_hour') && d.dark !== null, mine(d));
    // with Gabi or without her: whether she can come up is her own day's dice
    assert.ok(f.notes.some(n => n.startsWith('gossip.')) && !f.talk && !f.notes.includes('chantal.tech_talk'), `without the answer: ${f.notes.join(' ')}`);
  });
  check('every cue of the circle is set by one and waited for by another, and the pictures read theirs', () => {
    const src = f => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
    const lives = ['chantal', 'lena', 'torben', 'guests'].map(n => src(`lives/${n}.js`)).join('\n');
    for (const c of CIRCLE_CUES) assert.ok(lives.includes(`t.cue('${c}')`) && lives.includes(`t.cued('${c}')`), c);
    assert.ok(src('art/fixtures.js').includes('cues.mottoHeart') && src('art/fixtures.js').includes('cues.mottoSun') && src('art/screens.js').includes('cues.analogue'));
  });
});

/** One day followed through every [from, to] with the camera on `who`;
 *  `look` sees them at every step of it, and the names of all that began in
 *  it come back. */
const { seen: seenNow } = await import('../../src/sim/everyday.js');
function followDay(who, dayIndex, career, stretches, look, { answers = [], rep = {} } = {}) {
  gameStage.startDay({ dayIndex, career, answers });
  gameStage.values({ l: 20, a: 20, b: 20, rep });
  const names = [];
  for (const [from, to] of stretches) {
    jumpStage(Math.max(0, from - env.time));
    const since = env.time;
    while (env.time < to) { watchStage(null); watchStage({ who }); run(60, () => look(seenNow(who))); }
    watchStage(null);
    names.push(...startedSince(since).map(([, id, name]) => `${id}:${name}`));
  }
  return names;
}

// Somebody keeping an appointment is not talked to by whoever comes past
// (hooks.appointment): Müller stands beside Chantal at her microphone while
// she waits for Kevin, who is kept at his desk
await part('an appointment', async () => {
  const { run: runFloor } = await import('../../src/sim/life.js');
  const { talking } = await import('../../src/sim/everyday.js');
  gameStage.startDay({ dayIndex: 5, career: CAREERS.all, answers: [{ id: 'sq_kevin_voice_2a', k: 1, ago: 0 }] });
  gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
  jumpStage(826 - env.time);
  assert.ok(runFloor(CH.kevin, [['go', 'kevinSeat'], ['face', 1], ['sit', 1, 'type'], ['wait', 400]], 'bench'), 'Kevin could not be kept');
  let beside = 0, turned = 0, talked = 0, sent = false;
  const waits = () => LIFE.cues.techTalk != null && CH.chantal.visible && !CH.chantal.off && !CH.chantal.path.length && Math.abs(CH.chantal.x - 458) < 4;
  while (env.time < 845) { watchStage(null); watchStage({ who: 'chantal' }); run(30, () => {
    if (!waits()) return;
    if (!sent) sent = runFloor(CH.mueller, [['go', [486, 131]], ['face', -1], ['pose', 'idle'], ['wait', 400]], 'bench');
    if (CH.mueller.path.length || Math.abs(CH.mueller.x - 486) > 4) return;
    beside++; if (CH.chantal.dir !== 1) turned++; if (talking(CH.chantal)) talked++;
  }); }
  watchStage(null);
  check('nobody coming past talks to somebody who keeps an appointment, nor turns them round', () => {
    assert.ok(beside > 200, `Müller stood beside her for ${beside} frames`);
    assert.deepEqual([turned, talked], [0, 0]);
  });
});

// Whom a ritual awaits begins nothing of their own before it and answers
// nobody else (`awaits`): the new man was asking Frau Elster something while
// Chantal held up the one apple he reaches for
await part('awaited', async () => {
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { awaitedBy, react } = await import('../../src/sim/lives.js');
  const round = LIVES.chantal.rituals.find(r => r.name === 'feelgood'), life = GUEST_LIVES.newbie, was = [round.awaits, life.share];
  const got = {};
  life.share = 1;     // he would begin something whenever he may
  for (const on of [true, false]) {
    round.awaits = on ? ['newbie'] : [];
    gameStage.startDay({ dayIndex: 2, career: CAREERS.fresh });
    gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
    jumpStage(680 - env.time);
    let began = 0, others = null, hers = null;
    while (env.time < 689) { watchStage(null); watchStage({ who: 'chantal' }); run(6); }
    began = LIFE.log.filter(([, id, name, t]) => id === 'newbie' && t >= 679 && life.habits.some(h => h.name === name)).length;
    const g = guestFigure('newbie');
    if (on) {
      const by = awaitedBy('newbie');
      others = react({ id: 'lena', floor: g.floor, x: g.x + 20 }, 'newbie', [['wait', 1]]);
      hers = react({ id: 'chantal', floor: g.floor, x: g.x + 20 }, 'newbie', [['wait', 1]]);
      got.by = by;
    }
    got[on] = { began, others, hers };
  }
  watchStage(null);
  [round.awaits, life.share] = was;
  check('whoever is awaited begins nothing before it and answers nobody but the one who waits', () => {
    assert.equal(got.by, 'chantal');
    assert.deepEqual(got.true, { began: 0, others: false, hers: true });
    assert.ok(got.false.began > 0, 'and without it he begins something: the measure sees it');
  });
});

// Dr. Wichtig's week (lives/wichtig.js), the vision of the week: Monday an
// idea, Tuesday it is printed in colour and Elster whispers at his portrait,
// Wednesday a putt for Chantal's reel, Thursday it is carried round (or a
// gemba walk) and Kevin calls him Doc, Friday it is forgotten and Markus lets
// him win. Every day a part of its own: none needs another
{
  const { GOINGS, GREEN, HANDICAP, golfHole } = G;
  const { guestFigure } = await import('../../src/sim/guests.js');
  const { seen } = await import('../../src/sim/everyday.js');
  const at = (id, place, d = 30) => { const w = seen(id), q = PLACES[place]; return !!w && w.p.visible !== false && w.floor === q.floor && !w.p.path.length && Math.abs(w.p.x - q.x) < d; };
  const day = (...a) => followDay('wichtig', ...a);
  const his = names => names.filter(n => n.startsWith('wichtig:')).join(' ');
  await part('Dr. Wichtig: Monday', () => {
    let sheet = false;
    const names = day(1, CAREERS.fresh, [[626, 662]], w => { if (w?.p.prop === 'paper' && w.p.pose === 'push' && at('wichtig', 'anteDesk', 60) && w.p.x > PLACES.anteDesk.x + 40) sheet = true; });
    check('Dr. Wichtig: Monday the vision, thought of at the window, written down and handed in', () => {
      assert.ok(names.includes('wichtig:vision') && sheet, `${his(names)}, handed in ${sheet}`);
      assert.equal(LIFE.cues.visionOut, undefined, 'printed on Monday already');
    });
  });
  await part('Dr. Wichtig: Tuesday', () => {
    const played = rep => {
      const got = { print: false, both: false, folder: false, nod: false, down: false };
      got.names = day(2, CAREERS.fresh, [[626, 682]], w => {
        if (w?.p.prop === 'vision' && at('wichtig', 'anteDesk', 40)) got.print = true;
        const e = seen('elster');
        if (!at('wichtig', 'og5Portrait') || !at('elster', 'og5Portrait')) return;
        got.both = true;
        if (e.p.pose === 'show' && e.p.prop === 'folder' && e.p.dir === -1 && w.p.dir === 1) got.folder = true;
        if (got.folder && w.p.pose === 'nod') got.nod = true;
        if (got.folder && w.p.pose === 'point') got.down = true;
      }, { rep });
      return { ...got, out: LIFE.cues.visionOut ?? null, over: LIFE.cues.whisperOver ?? null };
    };
    const d = played({}), cold = played({ [de['label.elster']]: -45 });
    check('Dr. Wichtig: Tuesday the vision printed in colour, and the whispering with Elster at his portrait', () => {
      assert.ok(d.print && d.out !== null, `no print: ${his(d.names)}`);
      assert.ok(d.both && d.folder && d.nod && d.over !== null, JSON.stringify({ ...d, names: his(d.names) }));
      assert.ok(!d.down, 'the IT pointed at though nobody minds it');
      assert.ok(cold.folder && cold.down, `Elster has had enough of the IT, and nobody points: ${JSON.stringify({ ...cold, names: his(cold.names) })}`);
    });
  });
  await part('Dr. Wichtig: Wednesday', () => {
    let reel = null;
    const got = { takes: new Set(), films: false, short: null, cheer: false, thumbs: false, sunk: false };
    const names = day(3, CAREERS.all, [[860, 926]], w => {
      const c = seen('chantal'), golf = GOINGS.golf;
      if (golf?.film) {
        reel = golf;
        got.takes.add(golf.putts); if (golf.ball?.sunk) got.sunk = true;
        if (golf.putts === 3 && golf.lying.length === 3) got.short = golfHole() - golf.lying[2];
        if (c?.p.pose === 'phoneup' && at('chantal', 'ceoGolf', 50) && c.p.dir === -1 && golf.ball) got.films = true;
        if (got.short !== null && w?.p.pose === 'cheer') got.cheer = true;
      }
      if (got.cheer && c?.p.pose === 'thumbs' && c.floor === 'og5') got.thumbs = true;
    });
    check('Dr. Wichtig: Wednesday the putt for the reel, three takes, and the last ball just short of the hole', () => {
      assert.ok(names.includes('wichtig:reel') && names.includes('chantal:reel'), `no reel: ${his(names)} | ${names.filter(n => n.startsWith('chantal:'))}`);
      assert.ok([1, 2, 3].every(n => got.takes.has(n)) && !got.takes.has(4) && !got.sunk, `takes ${[...got.takes]}, one went in ${got.sunk}`);
      assert.ok(got.films && got.cheer && got.thumbs && got.short > 3 && got.short < 14, JSON.stringify({ ...got, takes: 3 }));
      // that round, not any: free again, he may well begin one for himself
      assert.ok(reel && GOINGS.golf !== reel, 'the green is never given back');
    });
    check('Dr. Wichtig: Wednesday the synergy goes up once Herr Brandt has been here', () => assert.ok(names.includes('wichtig:synergy') && LIFE.cues.synergy != null, his(names)));
  });
  // Wednesday at half past three he drives to the golf club (sim/golfclub.js)
  await part('Dr. Wichtig: the golf club', async () => {
    const { WEATHER } = await import('../../src/sim/weather.js');
    const { gonePieces, replacedPieces } = await import('../../src/render/marks.js');
    const { golfItems } = await import('../../src/render/golfclub.js');
    const { golfCarAt, golfCarOut } = await import('../../src/sim/golfclub.js');
    const { X_RIGHT } = await import('../../src/sim/places.js');
    const cat = (await import('../../src/sim/moments.js')).MOMENTS.find(m => m.id === 'cat');
    const drive = (d, weather, answers = []) => {
      const got = { bag: false, moving: 0, early: false, last: 0 };
      day(d, CAREERS.fresh, [[926, 976]], w => {
        WEATHER.now = weather;
        const p = HOUSE.wichtig;
        if (p.visible && p.floor === 'eg' && p.prop === 'golfbag' && !p.path.length && Math.abs(p.x - 640) < 4) got.bag = true;
        if (gonePieces().has('bossCar') && p.visible) got.early = true;
        if (golfItems('eg').length) { got.moving++; got.last = Math.round(PLACES.parkingCeo.x - 35 + golfCarAt().dx); }
      }, { answers });
      return { ...got, gone: HOUSE.wichtig.state === 'gone', out: golfCarOut() && gonePieces().has('bossCar') && replacedPieces().has('bossCar') };
    };
    const no = { bag: false, early: false, gone: false, out: false, moving: 0, last: 0 };
    const wet = drive(3, 'rain'), thursday = drive(4, 'clear'), son = drive(3, 'clear', [{ id: 'sq_wc_fall_3', k: 0, ago: 0 }]), dry = drive(3, 'clear');
    check('Dr. Wichtig: on a dry Wednesday to the golf club, the bag into the boot and the car out of its place', () => {
      assert.ok(dry.bag && dry.gone && dry.out && !dry.early, JSON.stringify(dry));
      assert.ok(dry.moving > 20 && dry.moving < 400, `on its way for ${dry.moving} pictures`);
      assert.equal(golfItems('eg').length, 0, 'still in the picture');
      assert.ok(dry.last > X_RIGHT - 12, `on a wide window it vanishes at ${dry.last}, and the picture goes to ${X_RIGHT}`);
    });
    check('Dr. Wichtig: not in the rain, not on a Thursday, not on the day his son waits for him', () => assert.deepEqual([wet, thursday, son], [no, no, no]));
    check('Dr. Wichtig: a scene that wants him has him back, and the car', () => {
      gameStage.startDay({ dayIndex: 3, career: CAREERS.fresh });
      day(3, CAREERS.fresh, [[926, 976]], () => { WEATHER.now = 'clear'; });
      assert.ok(gonePieces().has('bossCar'), 'he never left');
      assert.ok(!cat.ok(), 'the cat comes to sit on a car that is not there');
      gameStage.event('open', 'cof_boss_1', { pool: 'coffee' }); run(2);
      gameStage.event('close', 'cof_boss_1'); run(5);
      assert.ok(HOUSE.wichtig.state !== 'gone' && !gonePieces().has('bossCar') && !golfItems('eg').length, HOUSE.wichtig.state);
      assert.ok(cat.ok(), 'and never again');
      // and when he goes home later, the car is there as on any other day
      const keep = HOUSE.wichtig.state; HOUSE.wichtig.state = 'gone';
      try { assert.ok(!gonePieces().has('bossCar'), 'home for the night, and the car vanishes'); } finally { HOUSE.wichtig.state = keep; }
    });
    check('Dr. Wichtig: met after he has driven off, his son waits for nobody, unless Müller fetches him', () => {
      const met = k => {
        day(3, CAREERS.fresh, [[926, 976]], () => { WEATHER.now = 'clear'; });
        assert.ok(golfCarOut(), 'he never left');
        gameStage.event('open', 'sq_wc_fall_3', { pool: 'sidequests' }); run(3); gameStage.event('answer', 'sq_wc_fall_3', { index: k }); run(3);
        gameStage.event('close', 'sq_wc_fall_3'); run(5);
        const j = guestFigure('junior');
        return [!!j.round && j.visible && j.floor === 'og5', golfCarOut()];
      };
      assert.deepEqual([met(0), met(2)], [[false, true], [true, false]]);
    });
  });
  // At 15:25 he looks in on the IT, but only at a radar over 70: at any other
  // he set out all the same, turned round in front of the lift up there, and
  // the homework and the golf club were over
  await part('Dr. Wichtig: called up for nothing', () => {
    const upstairs = (b, later = b) => {
      const got = { away: 0, waits: 0, looks: 0 };
      // three days on which nothing of his own takes him up there as well; and
      // a radar that falls does so once he is on his way, well before he is due
      for (let n = 0, days = 0; days < 3 && n < 18; n++) {
        const dayIndex = [1, 2, 4][n % 3], had = { away: 0, waits: 0, looks: 0 };
        gameStage.startDay({ dayIndex, career: CAREERS.fresh }); gameStage.values({ l: 20, a: 20, b, rep: {} });
        jumpStage(870 - env.time);
        let own = !CH.wichtig.off || HOUSE.wichtig.floor === 'og2' || HOUSE.wichtig.state === 'up', fell = later === b;
        for (let m = 870; m < 990; m++) {
          jumpStage(1); const { state, floor } = HOUSE.wichtig;
          own ||= EVERY.visits.some(v => v.id === 'wichtig');
          if (!fell && !own && m < 918 && HOUSE.wichtig.plan.some(st => st[0] === 'hide' && st[1] === 'up')) { gameStage.values({ b: later }); fell = true; }
          if (!CH.wichtig.off) had.looks++; else if (state === 'up' || floor === 'og2') had.away++;
          if (CH.wichtig.off && state === 'up') had.waits++;
        }
        if (own || !fell) continue;
        days++; for (const k in got) got[k] += had[k];
      }
      return got;
    };
    const calm = upstairs(20), seen = upstairs(90), over = upstairs(90, 20);
    check('Dr. Wichtig: he sets out for the IT only when he will look in on it', () => {
      assert.deepEqual(calm, { away: 0, waits: 0, looks: 0 }, `at a low radar: ${JSON.stringify(calm)}`);
      assert.ok(seen.looks > 9, `at a high one he does not come: ${JSON.stringify(seen)}`);
      // the radar falls with him on his way: up, round in front of the lift, and down
      assert.ok(over.away && !over.looks, `due up there, and he does not set out: ${JSON.stringify(over)}`);
      assert.ok(over.waits < 9, `he waits up there for nothing: ${JSON.stringify(over)}`);
    });
  });
  // his son waits on the bench (sq_wc_fall_3), and at a quarter to four he asks
  await part('Dr. Wichtig: the homework', () => {
    const seen3 = { ...CAREERS.fresh, seen: ['sq_wc_fall_3'] };
    const asked = (d, career) => {
      const got = { sat: false, can: false, shrug: false, apart: Infinity };
      got.names = day(d, career, [[884, 890], [930, 962]], w => {
        const j = guestFigure('junior');
        if (!j.visible || !j.round) return;
        if (j.sit && j.floor === 'og5' && !j.path.length) got.sat = true;
        if (at('wichtig', 'anteBench', 70)) { got.apart = Math.min(got.apart, Math.abs(w.p.x - j.x)); if (j.pose === 'shrug' && w.p.dir === -1 && w.p.pose === 'point') got.shrug = true; }
      });
      return { ...got, can: LIFE.cues.sonCan != null };
    };
    const tue = asked(2, seen3), wed = asked(3, seen3), never = asked(2, CAREERS.fresh);
    check('Dr. Wichtig: his son on the bench with a green can, asked about the homework, and a shrug', () => {
      assert.ok(tue.names.includes('wichtig:homework') && tue.sat && tue.can && tue.shrug, JSON.stringify({ ...tue, names: his(tue.names) }));
      assert.ok(tue.apart > 30, `${tue.apart} pixels apart`);
    });
    check('Dr. Wichtig: the son is not there on a Wednesday, nor before anybody has met him', () => assert.deepEqual([wed, never].map(x => [x.sat, x.can, x.names.includes('wichtig:homework')]), [[false, false, false], [false, false, false]]));
    check('Dr. Wichtig: met today he stays on the bench, whatever the weekday, but not once he is down in the server room', () => {
      const met = k => {
        gameStage.startDay({ dayIndex: 3, career: CAREERS.fresh }); gameStage.values({ l: 20, a: 20, b: 20, rep: {} }); jumpStage(860 - env.time);
        const j = guestFigure('junior'), before = !!j.round;
        gameStage.event('open', 'sq_wc_fall_3', { pool: 'sidequests' }); run(3); gameStage.event('answer', 'sq_wc_fall_3', { index: k }); run(3);
        const during = !!j.round; gameStage.event('close', 'sq_wc_fall_3'); run(2);
        return [before, during, !!j.round && j.visible && j.sit && j.floor === 'og5', LIFE.cues.sonCan != null];
      };
      assert.deepEqual([met(0), met(1)], [[false, false, true, true], [false, false, false, false]]);
    });
  });
  await part('Dr. Wichtig: Thursday', () => {
    const got = { shows: false, shrug: false };
    const names = day(4, CAREERS.fresh, [[628, 670]], w => {
      if (w?.floor === 'og3' && w.p.prop === 'vision') got.shows = true;
      if (got.shows && seen('clerk2')?.p.pose === 'shrug') got.shrug = true;
    });
    check('Dr. Wichtig: Thursday the vision carried round the third floor, and nobody knows what it is', () => {
      assert.ok(names.includes('wichtig:vision_tour') && !names.includes('wichtig:gemba') && got.shows && got.shrug, `${his(names)} ${JSON.stringify(got)}`);
    });
  });
  await part('Dr. Wichtig: Thursday, a regular', () => {
    const got = { behind: false, points: false, touches: false, thumbs: false };
    const names = day(4, CAREERS.all, [[628, 662], [838, 868]], w => {
      if (w?.floor === 'og3' && w.p.prop === 'clipboard' && w.p.pose === 'write') got.behind = true;
      const c = CH.wichtig, k = CH.kevin;
      if (c.visible && !c.off && c.prop === 'driver' && Math.abs(c.x - 578) < 6) {
        if (k.pose === 'point') got.points = true;
        if (got.points && c.pose === 'reach') got.touches = true;
        if (got.touches && k.pose === 'thumbs' && c.pose === 'cheer') got.thumbs = true;
      }
    }, { answers: [{ id: 'sq_gemba_walk_2c', k: 0, ago: 1 }] });
    check('Dr. Wichtig: Thursday the gemba walk instead, once he has read the book', () => assert.ok(names.includes('wichtig:gemba') && !names.includes('wichtig:vision_tour') && got.behind, `${his(names)} ${JSON.stringify(got)}`));
    check('Dr. Wichtig: Thursday at two the hour at the patch panel, Kevin points, he touches the cable and cheers', () => assert.ok(names.includes('wichtig:doc') && got.thumbs, `${his(names)} ${JSON.stringify(got)}`));
  });
  await part('Dr. Wichtig: Friday', () => {
    let won = null;
    const got = { sheet: false, markus: null, shrug: false, sunk: false, cheer: false, claps: false, putts: 0 };
    const names = day(5, CAREERS.fresh, [[626, 694]], w => {
      const m = seen('markus'), golf = GOINGS.golf;
      if (w?.p.prop === 'vision' && w.p.pose === 'shrug') got.sheet = true;
      if (!golf?.sure) { if (got.cheer && m?.p.pose === 'clap') got.claps = true; return; }
      won = golf;
      if (golf.lying.length) got.markus = golfHole() - golf.lying[0];
      if (got.markus !== null && m?.p.pose === 'shrug') got.shrug = true;
      got.putts = golf.putts; if (golf.ball?.sunk) got.sunk = true;
      if (golf.holed && w?.p.pose === 'cheer') got.cheer = true;
      if (got.cheer && m?.p.pose === 'clap') got.claps = true;
    });
    check('Dr. Wichtig: Friday the vision is forgotten, and its back is free', () => assert.ok(names.includes('wichtig:vision_forgotten') && got.sheet && LIFE.cues.visionGone != null, `${his(names)} ${got.sheet}`));
    check('Dr. Wichtig: Friday Markus putts just short and shrugs, and the boss wins with one', () => {
      assert.ok(names.includes('wichtig:golf_markus') && names.includes('markus:golf'), `no game: ${his(names)} | ${names.filter(n => n.startsWith('markus:'))}`);
      assert.ok(got.markus > 3 && got.markus < 14 && got.shrug && got.sunk && got.putts === 1 && got.cheer && got.claps, JSON.stringify(got));
      assert.ok(won && GOINGS.golf !== won, 'the green is never given back');
    });
    check('his handicap gets better with the week, and the sheets read the cues that are set', () => {
      for (let i = 1; i < 5; i++) for (const k of [0, 1]) assert.ok(HANDICAP[i][k] > HANDICAP[i - 1][k], `${i}`);
      const src = f => readFileSync(new URL(`../../src/${f}`, import.meta.url), 'utf8');
      for (const cue of ['visionOut', 'visionGone', 'synergy']) assert.ok(src('art/fixtures.js').includes(`cues.${cue}`) && src('lives/wichtig.js').includes(`t.cue('${cue}')`), cue);
    });
  });
}

// Kevin's week (lives/kevin.js): Monday the weekend told at Müller's desk,
// Tuesday an old fan in pieces, Wednesday it runs and a screw is left over,
// Thursday tonight's stream set up, Friday the backpack on his knees
{
  const { kevinFanUp } = await import('../../src/render/live.js');
  const day = (...a) => followDay('kevin', ...a);
  const his = names => names.filter(n => n.startsWith('kevin:')).join(' ');
  const home = p => Math.abs(p.x - PLACES.kevinSeat.x) < 12 && p.sit;
  await part('Kevin: Monday', () => {
    const got = { shows: 0, listener: 0, dots: false };
    const names = day(1, CAREERS.fresh, [[568, 640]], w => {
      const m = CH.mueller;
      if (w?.p.prop !== 'phone' || w.p.pose !== 'show' || Math.abs(w.p.x - PLACES.behind.x) > 14) return;
      got.shows++; if (m.sit && m.visible && Math.abs(m.x - PLACES.muellerSeat.x) < 12) got.listener++;
      if (m.emote === '...') got.dots = true;
    });
    check('Kevin: Monday the weekend, told to Müller and never to an empty chair', () => assert.ok(names.includes('kevin:weekend_story') && got.shows > 20 && got.listener === got.shows && got.dots, `${his(names)} ${JSON.stringify(got)}`));
  });
  await part('Kevin: Tuesday', () => {
    const got = { fan: false, driver: false, screw: false };
    const names = day(2, CAREERS.fresh, [[684, 716]], w => { if (w && home(w.p)) { if (w.p.prop === 'fan') got.fan = true; if (w.p.prop === 'driver' && w.p.pose === 'tinker') got.driver = true; if (w.p.prop === 'screw') got.screw = true; } });
    check('Kevin: Tuesday the fan taken apart at his desk, and none on his monitor yet', () => { assert.ok(names.includes('kevin:fan_apart') && got.fan && got.driver && got.screw, `${his(names)} ${JSON.stringify(got)}`); assert.equal(kevinFanUp(), false); });
  });
  await part('Kevin: Wednesday', () => {
    let before = null, screw = false;
    const names = day(3, CAREERS.fresh, [[684, 716]], w => { before ??= kevinFanUp(); if (w && home(w.p) && w.p.prop === 'screw' && kevinFanUp()) screw = true; });
    check('Kevin: Wednesday the fan runs on his monitor, and one screw is left over', () => {
      assert.ok(names.includes('kevin:fan_whole') && screw, `${his(names)} ${screw}`);
      assert.deepEqual([before, kevinFanUp()], [false, true], 'up before it was whole, or never');
    });
  });
  await part('Kevin: Thursday', () => {
    const got = { wave: 0, on: 0 };
    let fan = null;
    const names = day(4, CAREERS.fresh, [[892, 926]], w => { fan ??= kevinFanUp(); if (w && home(w.p) && w.p.prop === 'headphones') { got.on++; if (w.p.pose === 'wave') got.wave++; } });
    check('Kevin: Thursday the stream set up with a wave to nobody, and the fan still there', () => { assert.ok(names.includes('kevin:stream') && got.on > 40 && got.wave > 10, `${his(names)} ${JSON.stringify(got)}`); assert.equal(fan, true); });
  });
  await part('Kevin: Friday', () => {
    let lap = 0;
    const names = day(5, CAREERS.fresh, [[888, 922]], w => { if (w && home(w.p) && w.p.prop === 'rucksack') lap++; });
    check('Kevin: Friday the backpack on his knees two hours early', () => assert.ok(names.includes('kevin:countdown_early') && lap > 60, `${his(names)} ${lap}`));
  });
}

// Egon's corridor lamp as a week (lives/egon.js LAMP_WEEK): the recorded days
// fix it every morning, the game's week takes till Thursday
await part("the routine's weeks", async () => {
  const { W } = await import('../../src/sim/state.js');
  const { log } = await import('../../src/sim/life.js');
  const { LAMP_WEEK, LAMP_MORNING, LEAN } = await import('../../src/lives/egon.js');
  const { lifeRoutine } = await import('../../src/sim/lives.js');
  const LIFE_SRC = readFileSync(new URL('../../src/sim/life.js', import.meta.url), 'utf8');
  const FLOOR_STEPS = new Set([...LIFE_SRC.slice(LIFE_SRC.indexOf('export function nextStep'), LIFE_SRC.indexOf('// arriving and leaving')).matchAll(/case '(\w+)'/g)].map(m => m[1]));
  check('every week of a routine line is written in the floor\'s own words, at a line of the floor\'s routine, with its lines in both languages', () => {
    assert.ok(FLOOR_STEPS.has('stairsOut') && FLOOR_STEPS.has('lift') && FLOOR_STEPS.size > 15, [...FLOOR_STEPS].join(' '));
    const bad = [], weeks = Object.keys(LIVES).flatMap(id => routineWeeks(id).map(w => [id, w]));
    assert.ok(weeks.some(([id]) => id === 'egon') && weeks.some(([id]) => id === 'markus'), weeks.map(([id, w]) => `${id}.${w.name}`).join(' '));
    for (const [id, w] of weeks) {
      if (!ROUTINE[id]?.some(([t]) => t === w.at)) bad.push(`${id} has no routine line at ${w.at}`);
      if (!(w.days.length >= 1 && w.days.length <= 5)) bad.push(`${id}.${w.name}: ${w.days.length} weekdays`);
      if (LAMP_WEEK[id] === w) assert.equal(w.days.length, 5, 'the lamp has a step list for every weekday');
      w.days.forEach((f, d) => {
        if (typeof f !== 'function') { bad.push(`${id}.${w.name}: day ${d} is no list`); return; }
        // a line of its own only after an answer (Chantal's tech talk) is null
        // before it: asked with every answer there can be
        const lists = [null, 0, 1, 2, 3].map(k => f({ ...tools, given: () => k })).filter(Boolean);
        if (!lists.length) { bad.push(`${id}.${w.name}: day ${d} never has a list`); return; }
        for (const [k, a, b] of lists.flat()) {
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
      { d: 3, leansAtDawn: false, flicker: true, leans: true, ladder: false, lines: 'lamp_plane lamp_ladder', evening: true },
      { d: 4, leansAtDawn: true, flicker: false, leans: false, ladder: false, lines: 'lamp_climbs lamp_fixed', evening: false },
      { d: 5, leansAtDawn: false, flicker: true, leans: false, ladder: false, lines: 'lamp_again', evening: true },
    ]);
  });
  check('outside the game the routine keeps its recorded line', () => {
    const was = LIFE.on;
    try { LIFE.on = false; assert.equal(lifeRoutine(CH.egon, 610), null); LIFE.on = true; assert.equal(typeof lifeRoutine(CH.egon, 610), 'function'); assert.equal(lifeRoutine(CH.egon, 690), null); }
    finally { LIFE.on = was; }
  });
});

// Off the IT floor for a while (lives/<id>.js `trips`, sim/lives.js startTrip):
// down the stairs, the house's figure walks it, and back up to the desk
await part('trips', async () => {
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
   *  as `on` says, every chance taken: followed from `from` until he is back,
   *  or to `until`. */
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
      while (env.time < until && !seen.back) { watchStage(null); watchStage({ who: 'kevin' }); run(140, each); }
      // and home: the last one comes back
      for (let i = 0; i < 6 && LIFE.trip; i++) { watchStage(null); watchStage({ who: 'kevin' }); run(60, each); }
    } finally { TRIP.chance = chance; watchStage(null); }
    const went = LIFE.log.slice(mark).filter(([, id, name]) => id === 'kevin' && (name === 'club' || name === 'car'));
    return { went, seen };
  }
  // he has to be at leisure with no line of the floor's close, and the
  // carpenter, who works beside the machine for most of a morning, elsewhere:
  // he has as long as the game gives him (lives/kevin.js trips)
  const club = tripDay(2, ['club'], [600, 975]), car = tripDay(3, ['car'], [765, 800]);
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
});

failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exitCode = failures ? 1 : 0;
