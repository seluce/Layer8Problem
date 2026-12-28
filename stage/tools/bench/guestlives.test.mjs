// The guests' own (src/lives/guests.js, run by src/sim/lives.js): what a
// guest's deed names is there - places, poses, things in the hand, who
// answers, the events, answers and spots it waits for - its hours are the
// guest's, its round is one of theirs; and through the game's own entry what
// they do comes when it should and not before, and nobody is left in the
// house for it.
// node tools/bench/guestlives.test.mjs [--static]   (exit code 1 on a failure)
//
// The ten played days (a fresh week, a regular's week) take most of the time
// and do not need each other: PARTS processes (5 unless told, 1 plays them
// here one after another) each play the days j with j % PARTS === i, as
// --share=i/PARTS, and hand them back as JSON; the checks run here.
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fakeContext } from './canvas.mjs';

const SHARE = process.argv.find(x => x.startsWith('--share='))?.slice(8).split('/').map(Number);
// a share speaks only its JSON
if (SHARE) console.log = () => {};

let a = 7 >>> 0;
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
const { PLACES, placeNamed } = await import('../../src/sim/places.js');
const { HOUSE, HOME } = await import('../../src/sim/offstage.js');
const { REACT_KINDS } = await import('../../src/sim/reactions.js');
const { WEATHER_KINDS } = await import('../../src/sim/weather.js');
const { WW } = await import('../../src/sim/world.js');
const { blocksOn, inBlock } = await import('../../src/sim/ways.js');
const G = await import('../../src/sim/guests.js');
const { GUEST_LIVES } = await import('../../src/lives/guests.js');
const { LIFE, AGAIN, NEAR, guestAtHome, guestRound, lifeTools, react } = await import('../../src/sim/lives.js');
const { kindOf, CONDITION_KEYS } = await import('../../src/sim/unlock.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { atLeisure } = await import('../../src/sim/everyday.js');
const { gameStage, mountStage, playStage, jumpStage, watchStage, LIFE_ASKS } = await import('../../src/embed.js');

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
check('the art and the game were read', () => assert.ok(POSES.size > 30 && PROPS.size > 100 && FACES.size > 12 && events.de.size > 1000 && flags.size > 100 && SPOTS.de.size > 50,
  `${POSES.size} ${PROPS.size} ${FACES.size} ${events.de.size} ${flags.size} ${SPOTS.de.size}`));

// every deed of every guest, with the steps it writes out
const KINDS = ['rituals', 'habits', 'meets', 'signs', 'rounds'];
const deeds = Object.entries(GUEST_LIVES).flatMap(([id, l]) => KINDS.flatMap(kind => (l[kind] ?? []).map(d => ({ id, kind, d, at: `${id}.${kind}.${d.name}` }))));
const kindOfDeed = Object.fromEntries(deeds.map(x => [`${x.id}:${x.d.name}`, x.kind]));
const tools = { ...lifeTools, spell: lo => lo, oneOf: list => list[0], chance: () => true, guestOn: () => true, vanComing: true };
const variants = d => typeof d.steps === 'function' ? [d.steps(tools), d.steps({ ...tools, oneOf: list => list.at(-1) })] : d.steps ? [d.steps] : [];
// the words of sim/guests.js deedSteps, ['react', who, steps], and ['until'],
// which the house's step runner they walk in knows (sim/offstage.js nextHouseStep)
const STEP_KINDS = new Set(['go', 'at', 'hands', 'sit', 'stand', 'smoke', 'face', 'wait', 'emote', 'say', 'do', 'until', 'react']);
const REACT_STEPS = new Set(['hands', 'face', 'wait', 'emote']);
const homeAt = id => { const r = G.ROUNDS[id]; if (!r.home) return null; const p = placeNamed(r.home[0]), o = r.home[3] || {}; return { floor: p.floor, x: p.x + (o.dx || 0), y: p.y + (o.dy || 0) }; };
const ownPlaces = [...Object.entries(G.ROUNDS).filter(([, r]) => r.home).map(([id]) => ({ id, ...homeAt(id) })), ...Object.entries(HOME).map(([id, name]) => ({ id, ...PLACES[name] }))];

console.log('\nWhat a guest\'s own names');
check('every guest with a life of their own is a guest, and every name is one of theirs alone', () => {
  const bad = [];
  for (const [id, l] of Object.entries(GUEST_LIVES)) {
    if (!G.ROUNDS[id]) { bad.push(`${id}: no guest of that name`); continue; }
    if (id === 'nightshift') bad.push('the night shift is in the house when nobody looks');
    const names = KINDS.flatMap(k => (l[k] ?? []).map(d => d.name));
    for (const n of names.filter((n, i) => names.indexOf(n) !== i)) bad.push(`${id}: ${n} twice`);
    for (const n of names.filter(n => !/^[a-z][a-z0-9_]*$/.test(n))) bad.push(`${id}: name ${n}`);
    for (const k of Object.keys(l)) if (![...KINDS, 'share'].includes(k)) bad.push(`${id}: ${k}, which nothing reads`);
    if (l.share !== undefined && !(l.share > 0 && l.share <= 1)) bad.push(`${id}: share ${l.share}`);
    // a visitor has no place to be at: only what joins a round, and rounds
    if (!G.ROUNDS[id].home) for (const k of ['rituals', 'habits', 'meets']) if (l[k]?.length) bad.push(`${id}: ${k} without a place to do them from`);
    if (G.ROUNDS[id].home && l.rounds?.length) bad.push(`${id}: rounds of their own beside a place (planGuests leaves them out)`);
  }
  assert.deepEqual(bad, []);
  assert.ok(deeds.length > 80, `only ${deeds.length} deeds read`);
  assert.ok(Object.keys(GUEST_LIVES).length >= 25, `only ${Object.keys(GUEST_LIVES).length} guests`);
});
check('every step is one the guests know, and every place, pose, thing and face is there', () => {
  const bad = [];
  for (const x of deeds) {
    if (x.d.place && !PLACES[x.d.place]) bad.push(`${x.at} place ${x.d.place}`);
    if (x.d.again !== undefined && !(x.d.again >= 10 && x.d.again <= 600)) bad.push(`${x.at} again ${x.d.again}`);
    if (x.d.w !== undefined && !(x.d.w > 0)) bad.push(`${x.at} weight ${x.d.w}`);
    if (x.d.p !== undefined && !(x.d.p > 0 && x.d.p <= 1)) bad.push(`${x.at} chance ${x.d.p}`);
    if (x.kind !== 'rounds' && !variants(x.d).length) bad.push(`${x.at} has no steps`);
    const look = (list, at) => {
      for (const st of list) {
        const [k, u, v] = st;
        if (!STEP_KINDS.has(k)) bad.push(`${at} step ${k}`);
        if (k === 'go' && !PLACES[u]) bad.push(`${at} goes to ${u}`);
        if (k === 'at' && !(Number.isFinite(u) && Number.isFinite(v))) bad.push(`${at} at ${u},${v}`);
        if ((k === 'hands' || k === 'sit') && !POSES.has(u)) bad.push(`${at} pose ${u}`);
        if ((k === 'hands' || k === 'sit') && st.length < 3) bad.push(`${at} ${k} ${u} without saying what is in the hand`);
        if ((k === 'hands' || k === 'sit') && typeof v === 'string' && !PROPS.has(v)) bad.push(`${at} holds ${v}`);
        if (k === 'emote' && !FACES.has(u)) bad.push(`${at} face ${u}`);
        if ((k === 'wait' || k === 'say' || k === 'smoke') && !(u > 0 && u <= 15)) bad.push(`${at} ${k} for ${u}`);
        if (k === 'face' && ![-1, 1].includes(u)) bad.push(`${at} faces ${u}`);
        if (k === 'react') {
          if (!HOUSE[u] && !CH[u] && !G.ROUNDS[u]) bad.push(`${at} answered by ${u}, who is nobody`);
          if (u === x.id) bad.push(`${at} answers itself`);
          if (!Array.isArray(v) || !v.length) bad.push(`${at} react without steps`);
          else for (const [r, q] of v) { if (!REACT_STEPS.has(r)) bad.push(`${at} ${u} answers with ${r}`); if (r === 'hands' && !POSES.has(q)) bad.push(`${at} ${u} pose ${q}`); if (r === 'emote' && !FACES.has(q)) bad.push(`${at} ${u} face ${q}`); }
        }
      }
    };
    for (const list of variants(x.d)) look(list, x.at);
    for (const s of x.d.stops ?? []) {
      if (!PLACES[s[0]]) bad.push(`${x.at} stops at ${s[0]}`);
      if (s[2] && !POSES.has(s[2])) bad.push(`${x.at} pose ${s[2]}`);
      if (s[3] && !PROPS.has(s[3])) bad.push(`${x.at} holds ${s[3]}`);
      if (s[4]?.emote && !FACES.has(s[4].emote)) bad.push(`${x.at} face ${s[4].emote}`);
      if (!(s[1] >= 3 && s[1] <= 25)) bad.push(`${x.at} ${s[0]} for ${s[1]}`);
    }
  }
  assert.deepEqual([...new Set(bad)], []);
});
check('every walk of a deed ends inside the house, out of what stands there and off anybody\'s own place', () => {
  const bad = [];
  for (const x of deeds) for (const list of [...variants(x.d), ...(x.d.stops ?? []).map(s => [['go', s[0], s[4]?.dx, s[4]?.dy]])]) for (const [k, u, dx = 0, dy = 0] of list) {
    if (k !== 'go' || !PLACES[u]) continue;
    const p = PLACES[u], gx = p.x + (dx || 0), gy = p.y + (dy || 0);
    if (gx < 14 || gx > WW - 14 || gy < 116 || gy > 152) bad.push(`${x.at} ${u} ${dx},${dy} is out of the house`);
    // a seat's own place is in its chair; a step beside it must not be
    if ((dx || dy) && blocksOn(p.floor).some(b => inBlock(b, gx, gy))) bad.push(`${x.at} ${u} ${dx},${dy} is inside something`);
    for (const o of ownPlaces) if (o.id !== x.id && o.floor === p.floor && Math.abs(o.x - gx) < 12 && Math.abs(o.y - gy) < 8) bad.push(`${x.at} ${u} ${dx},${dy} is ${o.id}'s place`);
  }
  assert.deepEqual([...new Set(bad)], []);
});
check('a sign joins one of the guest\'s rounds, after one of its stops', () => {
  const bad = [];
  for (const [id, l] of Object.entries(GUEST_LIVES)) for (const s of l.signs ?? []) {
    const own = Object.fromEntries((l.rounds ?? []).map(r => [r.name, r.stops]));
    const rounds = s.round === undefined ? [...G.ROUNDS[id].rounds.map(r => r.stops), ...Object.values(own)] : typeof s.round === 'string' ? [own[s.round]] : [G.ROUNDS[id].rounds[s.round]?.stops];
    if (rounds.some(r => !r)) { bad.push(`${id}.${s.name}: round ${s.round} is none of theirs`); continue; }
    if (s.after !== undefined && rounds.some(r => !(Number.isInteger(s.after) && s.after >= -1 && s.after < r.length))) bad.push(`${id}.${s.name}: after ${s.after}`);
  }
  for (const [id, l] of Object.entries(GUEST_LIVES)) for (const r of l.rounds ?? []) if (!(r.at >= 450 && r.at <= 1040 && r.stops?.length)) bad.push(`${id}.${r.name} at ${r.at}`);
  assert.deepEqual(bad, []);
});
check('a meeting is somebody of the house passing, or something that happens', () => {
  const bad = [];
  for (const [id, l] of Object.entries(GUEST_LIVES)) for (const m of l.meets ?? []) {
    if (!!m.who === !!m.when) bad.push(`${id}.${m.name}: ${m.who ? 'both' : 'neither'} who and when`);
    if (m.who && !HOUSE[m.who] && !CH[m.who]) bad.push(`${id}.${m.name}: ${m.who} is nobody of the house`);
    if (m.when && typeof m.when(tools) !== 'boolean') bad.push(`${id}.${m.name}: when says no yes or no`);
    if (m.near !== undefined && !(m.near > 0 && m.near <= 300)) bad.push(`${id}.${m.name}: near ${m.near}`);
  }
  assert.deepEqual(bad, []);
});

console.log('\nWhat a guest waits for');
const opens = deeds.map(x => [x.at, x.d.open]);
const each = (o, f) => { if (!o) return; if (Array.isArray(o)) return o.forEach(x => each(x, f)); f(o); each(o.any, f); each(o.not, f); };
check('every event is in both trees, every answer has its place, and a probe of its words is in that answer', () => {
  const bad = [];
  for (const [at, o] of opens) each(o, c => {
    for (const id of c.seen ?? []) for (const lang of ['de', 'en']) if (!events[lang].has(id)) bad.push(`${at} ${lang} ${id}`);
    for (const id of [c.given?.[0], c.answered].filter(Boolean)) for (const lang of ['de', 'en']) if (!events[lang].has(id)) bad.push(`${at} ${lang} ${id}`);
    if (c.given) {
      const [id, k, says] = c.given, opt = events.de.get(id)?.opts?.[k];
      if (!opt) bad.push(`${at} ${id} has no answer ${k}`);
      else if (!says) bad.push(`${at} ${id}/${k} names no word of its answer`);
      else if (!`${opt.t} ${opt.r}`.includes(says)) bad.push(`${at} ${id}/${k} does not say '${says}'`);
    }
  });
  assert.deepEqual(bad, []);
});
check('every flag is in the data, every badge an achievement, every spot on the air, and no key goes unread', () => {
  const bad = [];
  for (const [at, o] of opens) each(o, c => {
    if (c.flag && !flags.has(c.flag)) bad.push(`${at} flag ${c.flag}`);
    if (c.badge && !BADGES.has(c.badge)) bad.push(`${at} badge ${c.badge}`);
    if (c.heard) for (const lang of ['de', 'en']) if (!SPOTS[lang].has(c.heard)) bad.push(`${at} ${lang} spot ${c.heard}`);
    if (c.tier && !['known', 'familiar', 'regular'].includes(c.tier)) bad.push(`${at} tier ${c.tier}`);
    if (c.days && c.days.some(d => !(d >= 0 && d <= 4))) bad.push(`${at} days ${c.days}`);
    if (c.weather && c.weather.some(w => !WEATHER_KINDS.includes(w))) bad.push(`${at} weather ${c.weather}`);
    for (const k of Object.keys(c)) if (!CONDITION_KEYS.includes(k)) bad.push(`${at} key ${k}`);
    if (c.ago && !(c.given && c.ago.length === 2 && c.ago[0] >= 0 && c.ago[0] <= c.ago[1] && c.ago[1] <= 4)) bad.push(`${at} ago ${c.ago}`);
  });
  // and the deed's own keys: one open() never sees is not asked either
  const DEED_KEYS = ['name', 'at', 'days', 'open', 'place', 'w', 'again', 'when', 'leaves', 'steps', 'who', 'near', 'round', 'after', 'p', 'stops'];
  for (const x of deeds) for (const k of Object.keys(x.d)) if (!DEED_KEYS.includes(k)) bad.push(`${x.at} key ${k}`);
  for (const x of deeds) if (x.d.days && x.d.days.some(d => !(d >= 0 && d <= 4))) bad.push(`${x.at} days ${x.d.days}`);
  assert.deepEqual(bad, []);
});
check('the game hands over every event and badge a guest asks about (LIFE_ASKS)', () => {
  const want = new Set();
  for (const [, o] of opens) each(o, c => { for (const id of c.seen ?? []) want.add(id); if (c.badge) want.add(c.badge); });
  assert.deepEqual([...want].filter(x => !LIFE_ASKS.includes(x)), []);
});
check('a guest\'s deed keeps to their hours and their weekdays', () => {
  const bad = [];
  for (const [id, l] of Object.entries(GUEST_LIVES)) {
    const r = G.ROUNDS[id], days = r.days ?? [0, 1, 2, 3, 4];
    for (const kind of ['rituals', 'habits', 'meets']) for (const d of l[kind] ?? []) {
      if (d.days?.some(x => !days.includes(x))) bad.push(`${id}.${d.name} on ${d.days}, they come on ${days}`);
      if (kind === 'rituals' && !(d.at?.length === 2 && d.at[0] < d.at[1])) { bad.push(`${id}.${d.name}: no window`); continue; }
      if (!d.at) continue;
      // tickGuests asks nobody this near their going home (GUEST_MARGIN)
      if (d.at[0] < r.in || d.at[1] > (r.out ?? 1150) - 10 + (kind === 'rituals' ? 0 : 10)) bad.push(`${id}.${d.name} ${d.at} outside ${r.in}-${r.out}`);
      if (kind === 'rituals' && d.at[1] - d.at[0] < 8) bad.push(`${id}.${d.name}: a window of ${d.at[1] - d.at[0]} minutes is missed by a round`);
    }
    for (const d of [...(l.signs ?? []), ...(l.rounds ?? [])]) if (d.days?.some(x => !days.includes(x))) bad.push(`${id}.${d.name} on ${d.days}, they come on ${days}`);
    const rituals = l.rituals ?? [];
    for (let i = 0; i < rituals.length; i++) for (let j = i + 1; j < rituals.length; j++) {
      const p = rituals[i], q = rituals[j], sameDay = !p.days || !q.days || p.days.some(d => q.days.includes(d));
      if (sameDay && p.at[0] < q.at[1] && q.at[0] < p.at[1]) bad.push(`${id}: ${p.name} and ${q.name} at once`);
    }
  }
  assert.deepEqual(bad, []);
});

// ---------- the week, as the player watches it ----------
if (process.argv.includes('--static')) { console.log(failures ? `\n${failures} FAILED` : '\nall passed'); process.exit(failures ? 1 : 0); }
console.log('\nWhat they do, in the game');
mountStage(el());
playStage(true);
const CAREERS = {
  fresh: { days: 0, weeks: 0, badges: [], seen: [] },
  all: { days: 40, weeks: 6, badges: LIFE_ASKS.filter(x => x.startsWith('ach_')), seen: LIFE_ASKS.filter(x => !x.startsWith('ach_')) },
};
// a week that answered what the guests wait for: the first answer each asks
const ANSWERS = [], FLAGS = {};
for (const [, o] of opens) each(o, c => {
  if (c.given && !ANSWERS.some(x => x.id === c.given[0])) ANSWERS.push({ id: c.given[0], k: c.given[1], ago: c.ago?.[0] ?? 0 });
  if (c.answered && !ANSWERS.some(x => x.id === c.answered)) ANSWERS.push({ id: c.answered, k: 0, ago: 0 });
  if (c.flag) FLAGS[c.flag] = 1;
});
const guestLog = from => LIFE.log.slice(from).filter(([, id]) => GUEST_LIVES[id]);
/** One weekday watched from the morning to after the last guest has gone. */
function day(dayIndex, career, week = {}) {
  gameStage.startDay({ dayIndex, career, answers: week.answers ?? [], storyFlags: week.flags ?? {} });
  gameStage.values({ l: 20, a: 20, b: 20, rep: {} });
  jumpStage(Math.max(0, 455 - env.time));
  const rec = { got: [], left: [], back: [], out: [] };
  // whoever went home with a deed (`leaves`) stays gone for the day: once
  // through the door, they must not come in again. Looked at in every frame:
  // a guest let back in walks in the very next one, and their own evening
  // takes them home a few minutes later anyway - a look half an hour after
  // the deed missed a guest who had walked straight back in
  const leaving = {};
  let read = 0;
  const backIn = () => {
    for (; read < LIFE.log.length; read++) { const [, id, name] = LIFE.log[read]; if (GUEST_LIVES[id]?.rituals?.find(r => r.name === name)?.leaves) leaving[id] = { name }; }
    for (const [id, l] of Object.entries(leaving)) {
      const g = G.guestFigure(id);
      if (g.state === 'out') { if (!l.out) rec.out.push(id); l.out = true; }
      else if (l.out && g.round) { rec.back.push(`${id} after ${l.name}, ${Math.round(env.time)}`); delete leaving[id]; }
    }
  };
  // the log keeps its last 400 (sim/lives.js): a day of everybody is more,
  // so it is read and emptied after every stretch
  LIFE.log.length = 0;
  while (env.time < 1040) {
    watchStage(null); watchStage({ who: 'egon' }); run(280, backIn);
    rec.got.push(...guestLog(0).map(e => [...e, dayIndex - 1])); LIFE.log.length = 0; read = 0;
  }
  rec.left = G.allGuests().filter(g => g.round && g.walkOn !== 'nightshift').map(g => `${g.walkOn} ${g.floor} ${Math.round(g.x)} ${g.state} plan ${g.plan.length}`);
  watchStage(null);
  return rec;
}
const DAYS = [...[1, 2, 3, 4, 5].map(d => [d, CAREERS.fresh, {}]), ...[1, 2, 3, 4, 5].map(d => [d, CAREERS.all, { answers: ANSWERS, flags: FLAGS }])];
if (SHARE) {
  const [i, n] = SHARE;
  process.stdout.write(JSON.stringify(DAYS.flatMap((x, j) => (j % n === i ? [[j, day(...x)]] : []))), () => process.exit(0));
  await new Promise(() => {});
}
const PARTS = Math.max(1, Math.min(+(process.env.PARTS ?? 5), DAYS.length));
const played = Array(DAYS.length), broken = [];
if (PARTS === 1) DAYS.forEach((x, j) => { played[j] = day(...x); });
else {
  const shares = await Promise.all(Array.from({ length: PARTS }, (_, i) => new Promise(done => execFile(process.execPath, [fileURLToPath(import.meta.url), `--share=${i}/${PARTS}`], { maxBuffer: 1 << 28 }, (err, out) => {
    try { done(JSON.parse(out)); } catch { broken.push(`share ${i}/${PARTS}: ${err?.message?.split('\n')[0] ?? 'says nothing'}`); done([]); }
  }))));
  for (const [j, rec] of shares.flat()) played[j] = rec;
}
check(`the ten days were played${PARTS > 1 ? `, in ${PARTS} processes` : ''}`, () => {
  assert.deepEqual(broken, []);
  assert.deepEqual(DAYS.map((_, j) => j).filter(j => !played[j]), [], 'days nobody played');
});
const none = { got: [], left: [], back: [], out: [] };
const FRESH = played.slice(0, 5).map(r => r ?? none), ALL = played.slice(5).map(r => r ?? none);
const fresh = FRESH.flatMap(r => r.got), all = ALL.flatMap(r => r.got);
const deedOf = (id, name) => KINDS.flatMap(k => GUEST_LIVES[id]?.[k] ?? []).find(d => d.name === name);

check('for a fresh player no guest shows what the house has not let them show yet', () => {
  const bad = fresh.filter(([, id, name]) => kindOf(deedOf(id, name)?.open) !== 'always').map(([, id, name]) => `${id}.${name}`);
  assert.deepEqual([...new Set(bad)], []);
});
check('in a fresh week every guest shows something of their own', () => {
  const shown = new Set(fresh.map(([, id]) => id));
  assert.deepEqual(Object.keys(GUEST_LIVES).filter(id => !shown.has(id) && !G.ROUNDS[id].goneAfter && !G.ROUNDS[id].told), []);
});
check('a ritual begins inside its window and on its weekdays, once a day', () => {
  const bad = [];
  for (const list of [fresh, all]) {
    const once = new Set();
    for (const [, id, name, t, d] of list) {
      const r = GUEST_LIVES[id].rituals?.find(x => x.name === name);
      if (!r) continue;
      if (t < r.at[0] || t >= r.at[1] || (r.days && !r.days.includes(d))) bad.push(`${id}.${name} at ${Math.round(t)} on ${d}`);
      const k = `${id}.${name} ${d}`;
      if (once.has(k)) bad.push(`${id}.${name} twice on ${d}${list === all ? ', a regular' : ''}`);
      once.add(k);
    }
  }
  assert.deepEqual(bad, []);
  assert.ok([...fresh, ...all].some(([, id, name]) => GUEST_LIVES[id].rituals?.some(x => x.name === name)), 'no ritual at all');
});
check('nobody does a habit, a sign or a meeting again before its pause is over', () => {
  for (const list of [FRESH, ALL]) {
    const bad = [];
    for (const r of list) {
      const last = new Map();
      for (const [, id, name, t] of r.got) {
        if (kindOfDeed[`${id}:${name}`] === 'rituals') continue;
        const k = `${id}.${name}`, was = last.get(k);
        if (was != null && t - was < (deedOf(id, name).again ?? AGAIN)) bad.push(`${k} again after ${Math.round(t - was)} min`);
        last.set(k, t);
      }
    }
    assert.deepEqual(bad, [], list === FRESH ? 'a fresh player' : 'a regular');
  }
});
check('a regular with a week of answers sees what comes with time and with stories', () => {
  const locked = new Set(all.filter(([, id, name]) => kindOf(deedOf(id, name)?.open) !== 'always').map(([, id, name]) => `${id}.${name}`));
  assert.ok(locked.size >= 12, `only ${locked.size}: ${[...locked]}`);
  // the security firm's check at the exit is a round of its own (planGuests), on its Wednesday
  assert.ok(ALL[2].got.some(([, id, name]) => id === 'security' && name === 'torch'), 'the security firm came without its torch');
});
check('at the end of the day only the night shift is in the house: a deed keeps nobody', () => {
  assert.deepEqual([...FRESH, ...ALL].flatMap(r => r.left), []);
});
check('who goes home with a deed does not come back that day', () => {
  assert.deepEqual([...new Set([...FRESH, ...ALL].flatMap(r => r.back))], []);
  assert.ok(ALL.some(r => r.out.length), 'nobody went out through the door after a deed, so this proves nothing');
});
check('nothing starts in minutes nobody sees, and nothing of a guest\'s own under a scene', () => {
  gameStage.startDay({ dayIndex: 2, career: CAREERS.all, answers: ANSWERS, storyFlags: FLAGS });
  jumpStage(60); let mark = LIFE.log.length; jumpStage(300);
  assert.deepEqual(guestLog(mark), [], 'in a jump');
  watchStage({ who: 'egon' }); run(30); watchStage(null);
  gameStage.event('open', 'sq_janitor_talk', { pool: 'sidequests', char: 'Egon' });
  mark = LIFE.log.length;
  run(90);
  assert.ok(SCENE.id, 'the scene closed by itself');
  const own = guestLog(mark).filter(([, id, name]) => kindOfDeed[`${id}:${name}`] !== 'signs');
  gameStage.event('close', 'sq_janitor_talk');
  assert.deepEqual(own, []);
});
check('somebody near a guest answers, and nobody far away does', () => {
  gameStage.startDay({ dayIndex: 3, career: CAREERS.fresh });
  jumpStage(620 - env.time);
  let pair = null;
  for (let i = 0; i < 40 && !pair; i++) {
    run(3);
    for (const g of G.allGuests()) {
      if (!guestAtHome(g)) continue;
      const who = Object.keys(HOUSE).find(h => { const w = atLeisure(h); return w && !w.own && w.floor === g.floor && Math.abs(w.p.x - g.x) < NEAR && Math.abs(w.p.x - g.x) > 20; });
      if (who) { pair = [g, who]; break; }
    }
  }
  assert.ok(pair, 'no guest at home with somebody of the house near');
  const [g, who] = pair, w = atLeisure(who);
  // too far: moved for the question alone
  const x = g.x; g.x = w.p.x + (w.p.x > 400 ? -NEAR - 20 : NEAR + 20);
  assert.equal(react(g, who, [['emote', '!'], ['wait', 1]]), false, `${who} answered ${g.walkOn} from ${Math.round(Math.abs(w.p.x - g.x))} px`);
  g.x = x;
  assert.equal(react(g, who, [['emote', '!'], ['wait', 1]]), true, `${who} did not answer ${g.walkOn}`);
  assert.ok(HOUSE[who].plan.length || HOUSE[who].act, `${who} answers with nothing to do`);
});
check('a sign is joined to the round it names, and a round with none open goes on as it was', () => {
  gameStage.startDay({ dayIndex: 3, career: CAREERS.fresh });
  const g = G.guestFigure('courier'), task = { at: 585, stops: G.ROUNDS.courier.rounds[0].stops };
  const got = guestRound(g, task);
  assert.ok(got && got.after === 0 && got.steps.length, `courier's first round: ${JSON.stringify(got)}`);
  // Jörg's signs belong to his round of the racks, none to his coffee
  assert.equal(guestRound(G.guestFigure('joerg'), { at: 578, stops: G.ROUNDS.joerg.rounds[0].stops }), null, 'a sign joined a round it does not name');
  assert.ok(guestRound(G.guestFigure('joerg'), { at: 904, stops: G.ROUNDS.joerg.rounds[1].stops }), 'his own round of the racks found no sign');
  assert.equal(guestRound(G.guestFigure('nightshift'), { at: 1, stops: [] }), null);
});

{
  const { hooks } = await import('../../src/core/hooks.js');
  const { petLife } = await import('../../src/week/week.js');
  const { W } = await import('../../src/sim/state.js');
  const { DOG_FISH, petWants } = await import('../../src/sim/lives.js');
  check('the dog sits before the microwave while Bernd from sales warms his fish there', () => {
    const b = G.guestFigure('bernd'), d = CH.dog, w = CH.wichtig, m = PLACES.micro, keepB = { ...b }, keepD = { ...d, path: [...d.path] }, keepW = { ...w }, wasOn = LIFE.on, smell = W.smell;
    try {
      // his round to the IT floor's microwave is the one the wish reads
      const k = G.ROUNDS.bernd.rounds.findIndex(r => r.stops[0][0] === 'micro');
      assert.ok(k >= 0, 'Bernd has no round to the microwave');
      const at = G.ROUNDS.bernd.rounds[k].stops[0][4]?.dx ?? 0;
      LIFE.on = true;
      Object.assign(b, { visible: true, round: true, on: false, floor: 'og2', x: m.x + at, y: m.y, path: [] });
      assert.deepEqual(petWants(), [DOG_FISH.x, DOG_FISH.y, 'sit']);
      assert.deepEqual(hooks.petWants(), petWants(), 'the game does not hand the dog the lives\' wish (src/embed.js)');
      assert.ok(Math.abs(DOG_FISH.x - m.x) < 30 && placeNamed('micro').floor === 'og2', 'in front of the microwave');
      assert.equal((b.path = [{ x: 0, y: 0 }], petWants()), null, 'on his way'); b.path = [];
      assert.equal((b.x = m.x + 60, petWants()), null, 'elsewhere'); b.x = m.x + at;
      assert.equal((b.floor = 'og1', petWants()), null, 'on another floor'); b.floor = 'og2';
      // and the dog goes there - unless he is hiding from the boss
      Object.assign(d, { visible: true, off: false, x: 412, y: 134, path: [], pose: 'sleep', under: false, hiding: false });
      petLife(0.05);
      assert.ok(d.path.length && Math.abs(d.path.at(-1).x - DOG_FISH.x) < 2, `he goes ${JSON.stringify(d.path.at(-1))}`);
      // the boss on the floor (sim/state.js wichtigNear), the secret dog under
      // the desk, and no fish in the air (his own nose takes him past the boss)
      Object.assign(w, { visible: true, off: false, x: 600 }); W.smell = 0;
      Object.assign(d, { x: 716, y: 133, path: [], pose: 'sleep', under: true, hiding: true });
      petLife(0.05);
      assert.equal(d.path.length, 0, 'out from under the desk with the boss about');
      LIFE.on = false; Object.assign(d, { hiding: false, under: false, x: 412, path: [] });
      assert.equal(petWants(), null, 'outside the game');
    } finally { Object.assign(b, keepB); Object.assign(d, keepD); Object.assign(w, keepW); W.smell = smell; LIFE.on = wasOn; }
  });
  check('a call for Bernd turns both Bernds round: the one from sales and the dog', () => {
    const s = GUEST_LIVES.bernd.signs?.find(x => x.name === 'two_bernds');
    assert.ok(s, 'no sign');
    assert.deepEqual(s.open, { seen: ['sq_dog_found_2a'] }, 'the dog is called Bernd only on the secret way');
    assert.equal(G.ROUNDS.bernd.rounds[s.round].stops[0][0], 'micro', 'at his round to the microwave, where the dog sits');
    const steps = s.steps(lifeTools), dos = steps.filter(st => st[0] === 'do');
    assert.equal(dos.length, 2, 'a call, and the dog');
    const was = ['kevin', 'markus', 'chantal', 'dog'].map(id => ({ ...CH[id] }));
    try {
      for (const id of ['kevin', 'markus', 'chantal', 'dog']) Object.assign(CH[id], { visible: true, off: false, inElev: false, upstairs: false, emote: null });
      dos.forEach(st => st[1]({}));
      assert.deepEqual([CH.kevin.emote, CH.dog.emote], ['!', '?']);
      assert.ok(steps.some(st => st[0] === 'emote' && st[1] === '?'), 'Bernd turns round too');
      for (const id of ['kevin', 'markus', 'chantal', 'dog']) Object.assign(CH[id], { visible: false, emote: null });
      dos.forEach(st => st[1]({}));
      assert.deepEqual([CH.kevin.emote, CH.dog.emote], [null, null], 'nobody there, nobody calls');
    } finally { ['kevin', 'markus', 'chantal', 'dog'].forEach((id, i) => Object.assign(CH[id], was[i])); }
  });
}

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exitCode = failures ? 1 : 0;
