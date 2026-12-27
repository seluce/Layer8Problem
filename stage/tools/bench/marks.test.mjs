// What decisions leave behind (src/traces/marks.js): every trace line names a
// flag an answer of the game sets, a place and a thing or a person the stage
// can draw; a line stands from the answer until the follow-up's scene has
// closed, and on later mornings while the follow-up has not been played.
// node tools/bench/marks.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import fs from 'node:fs';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
const painted = [];
const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push({ x, y, w, h, col: ctx.fillStyle }); } }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let seed = 7 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { CH } = await import('../../src/sim/state.js');
const { GIVEN, setDay, setFlags, setGiven } = await import('../../src/week/calendar.js');
const { freshen, freshState } = await import('../../src/core/fresh.js');
const { PLACES } = await import('../../src/sim/places.js');
const { GALA } = await import('../../src/sim/gala.js');
const { HOUSE, EXTRA_IDS } = await import('../../src/sim/offstage.js');
const { WALKONS } = await import('../../src/sim/walkons.js');
const { MARK_LINES, MARK_POOLS, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const { CHAIN } = await import('../../src/traces/chain.js');
const MK = await import('../../src/traces/marks.js');
const { stepMarks } = await import('../../src/sim/marked.js');
const { THINGS } = await import('../../src/art/things.js');
const { NOT_AT_GALA, WEARS, TONES, PIECES: GONE_PIECES, gonePieces, markItems, marks_draw, shownThings, spotsOf, morningLook, MORNING_LOOK } = await import('../../src/render/marks.js');
const { anchorOf } = MK;
const { director } = await import('../../src/render/camera.js');
const { env, S } = await import('../../src/sim/state.js');
const { RACK_X } = await import('../../src/art/floors.js');
const { PRESSED, heldBy, armsFor } = await import('../../src/art/figures.js');
const stage = await import('../../src/stage.js');
const { computeChain, chainSource } = await import('../make-chain.mjs');
const { stepFrame } = await import('../../src/sim/loop.js');
const { render, setCam, fade } = await import('../../src/render/live.js');
const { worldY } = await import('../../src/sim/places.js');
// the page installs the drawing of the traces (src/main.js); the bench does it here
const { hooks } = await import('../../src/core/hooks.js');
const { TRACE_DRAWING } = await import('../../src/render/traces.js');
Object.assign(hooks, TRACE_DRAWING);

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, process.env.LONG ? 30 : 1).join(' | ')); } };
const reset = () => { setGiven([]); MK.markNewDay([]); setFlags({}); };
// a line standing as it would after its answer: live, or for one that comes
// `from` a later morning, on that morning
const show = f => { const n = MARK_LINES[f].from; if (n) { setDay(n); setFlags({ [f]: 1 }); } else MK.MARKS.live[f] = true; };
const FLAGS = Object.keys(MARK_LINES);

// ---------- the lines ----------
const de = await computeChain(FLAGS, 'de'), en = await computeChain(FLAGS, 'en');
check('src/traces/chain.js is what tools/make-chain.mjs makes of both trees', () => {
  assert.deepEqual(de, en);
  assert.equal(fs.readFileSync(new URL('../../src/traces/chain.js', import.meta.url), 'utf8'), chainSource(de));
});
check('every line names a flag that an answer of the game sets', () => assert.deepEqual(FLAGS.filter(f => !CHAIN[f]?.by.length), []));
// a thing named twice in the table is not refused: the object keeps the
// second and the first line drawing it draws somebody else's thing. The
// corridor's cable tape took the name of rack 3's and stood on four other
// lines' pixels before an overlap check happened to see it
check('no thing is named twice in art/things.js or art/leftovers.js', () => {
  const names = [['things', 'THINGS'], ['leftovers', 'LEFTOVERS']].flatMap(([file, table]) => {
    const src = fs.readFileSync(new URL(`../../src/art/${file}.js`, import.meta.url), 'utf8');
    return [...src.slice(src.indexOf(`export const ${table} = {`)).matchAll(/^  ([A-Za-z]\w*): \{/gm)].map(m => m[1]);
  });
  assert.deepEqual(names.filter((n, i) => names.indexOf(n) !== i), []);
  assert.equal(names.length, Object.keys(THINGS).length, 'every thing in the table is found in the source');
});
check('no flag has a line in two pools', () => {
  const n = Object.values(MARK_POOLS).reduce((k, t) => k + Object.keys(t).length, 0);
  assert.equal(n, FLAGS.length);
});
check('no line for a flag a hand-made trace already plays or draws', () => {
  // both halves: the drawing of path_overheat_co2 (the frosted Berta) lives
  // in render/traces alone
  const own = new Set();
  for (const d of ['../../src/traces/', '../../src/render/traces/']) {
    const dir = new URL(d, import.meta.url);
    for (const f of fs.readdirSync(dir)) if (f.endsWith('.js') && !['marks.js', 'chain.js', 'index.js'].includes(f)) for (const m of fs.readFileSync(new URL(f, dir), 'utf8').matchAll(/'([a-z0-9_]+)'/g)) own.add(m[1]);
  }
  assert.ok(own.has('path_overheat_co2'));
  assert.deepEqual(FLAGS.filter(f => own.has(f)), []);
});
const KEYS = new Set(['thing', 'at', 'rack', 'dx', 'who', 'wears', 'carries', 'waits', 'lurks', 'keeps', 'days', 'later', 'after', 'from', 'until', 'also', 'closed', 'fate']);
const { LURK } = await import('../../src/week/week.js');
const { ROUNDS } = await import('../../src/sim/guests.js');
const { placeNamed } = await import('../../src/sim/places.js');
const LATER = new Set(['thing', 'at', 'rack', 'dx']);
const FIG = fs.readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
const PROP_BODY = FIG.slice(FIG.indexOf('export function prop(kind'), FIG.indexOf('\n}\n', FIG.indexOf('export function prop(kind')));
const PROP_CASES = [...PROP_BODY.matchAll(/case '([a-zA-Z]+)':/g)].map(m => m[1]);
const PROPS = new Set(PROP_CASES);
// the poses a guest's stop may name (tools/bench/guests.test.mjs reads them the same way)
const ARMS = new Set(['idle', ...[...FIG.slice(FIG.indexOf('export function armsFor'), FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1])]);
check('every thing for the hand is drawn once: a second case of the same name is never reached', () => assert.deepEqual(PROP_CASES.filter((k, i) => PROP_CASES.indexOf(k) !== i), []));
const PEOPLE = id => (!!CH[id] && id !== 'dog') || EXTRA_IDS.includes(id) || !!WALKONS[id];
check('every line is a thing at a place or something about a person, and the stage can draw it', () => {
  const bad = [];
  for (const [f, l] of Object.entries(MARK_LINES)) {
    for (const k of Object.keys(l)) if (!KEYS.has(k)) bad.push(`${f}: key ${k}`);
    if (!!l.thing === !!l.who) bad.push(`${f}: a thing or a person, one of them`);
    if (l.thing) {
      if (!THINGS[l.thing]) bad.push(`${f}: no thing ${l.thing}`);
      if (!PLACES[l.at]) bad.push(`${f}: no place ${l.at}`);
      if (l.rack !== undefined && !(PLACES[l.at]?.floor === 'ug' && Number.isInteger(l.rack) && l.rack >= 1 && l.rack <= RACK_X.length)) bad.push(`${f}: rack ${l.rack}`);
    }
    if (l.who) {
      if (!PEOPLE(l.who)) bad.push(`${f}: nobody ${l.who}`);
      if ([l.wears, l.carries, l.waits, l.lurks].filter(Boolean).length !== 1) bad.push(`${f}: wears, carries, waits or lurks, one of them`);
      if (l.lurks) {
        // a spot on the IT floor: [place, pose, in the hand, { dx, dy, dir }]
        const [place, pose, inHand, o = {}] = l.lurks;
        if (!LURK[l.who]) bad.push(`${f}: only a person of the IT floor's script with hours in LURK lurks (week/week.js), not ${l.who}`);
        if (placeNamed(place)?.floor !== 'og2') bad.push(`${f}: no place ${place} on the IT floor`);
        if (!ARMS.has(pose)) bad.push(`${f}: no pose ${pose}`);
        if (inHand !== null && !PROPS.has(inHand)) bad.push(`${f}: cannot hold ${inHand}`);
        if (Object.keys(o).some(k => !['dx', 'dy', 'dir'].includes(k))) bad.push(`${f}: lurks ${Object.keys(o)}`);
      }
      if (l.waits) {
        // a stop like a guest's home: [place, pose, in the hand, { dx, dy, dir, sit }]
        const [place, pose, inHand, o = {}] = l.waits;
        if (!ROUNDS[l.who]?.home) bad.push(`${f}: only a guest of the house waits somewhere (sim/guests.js), not ${l.who}`);
        if (!placeNamed(place)) bad.push(`${f}: no place ${place}`);
        if (!ARMS.has(pose)) bad.push(`${f}: no pose ${pose}`);
        if (inHand !== null && !PROPS.has(inHand)) bad.push(`${f}: cannot hold ${inHand}`);
        if (Object.keys(o).some(k => !['dx', 'dy', 'dir', 'sit'].includes(k))) bad.push(`${f}: waits ${Object.keys(o)}`);
      }
      if (l.wears && !WEARS[l.wears]) bad.push(`${f}: cannot wear ${l.wears}`);
      if (l.carries && !PROPS.has(l.carries)) bad.push(`${f}: cannot carry ${l.carries}`);
    }
    if (l.days !== undefined && !(Number.isInteger(l.days) && l.days >= 0 && l.days <= MK.DAYS)) bad.push(`${f}: days ${l.days}`);
    if (l.later !== undefined) {
      if (!l.who) bad.push(`${f}: later is for a person's line`);
      // a thing at a place, or what the same person wears or carries instead
      if (l.later.thing) {
        for (const k of Object.keys(l.later)) if (!LATER.has(k)) bad.push(`${f}: later.${k}`);
        if (!THINGS[l.later.thing] || !PLACES[l.later.at]) bad.push(`${f}: later is a thing at a place`);
      } else {
        if (Object.keys(l.later).length !== 1 || !(WEARS[l.later.wears] || PROPS.has(l.later.carries))) bad.push(`${f}: later is a thing at a place, or one thing worn or carried`);
      }
    }
    if (l.also !== undefined) {
      if (!l.thing) bad.push(`${f}: also is a second thing for a thing's line`);
      for (const k of Object.keys(l.also)) if (!LATER.has(k)) bad.push(`${f}: also.${k}`);
      if (!THINGS[l.also.thing] || !PLACES[l.also.at]) bad.push(`${f}: also is a thing at a place`);
    }
    if (l.keeps !== undefined && l.keeps !== true) bad.push(`${f}: keeps is true or absent`);
    if (l.after !== undefined && (![true, 'scene'].includes(l.after) || !CHAIN[f]?.then.length || l.from || l.until)) bad.push(`${f}: after is true or 'scene', has a follow-up, and goes without from and until`);
    if (l.after === 'scene' && l.keeps) bad.push(`${f}: what stands for the scene alone does not keep`);
    if (l.from !== undefined && !(Number.isInteger(l.from) && l.from >= 1 && l.from <= (l.days ?? MK.DAYS))) bad.push(`${f}: from ${l.from}`);
    if (l.until !== undefined && !(Array.isArray(l.until) && l.until.length && l.until.every(id => CHAIN[f]?.then.includes(id)))) bad.push(`${f}: until names follow-ups of its flag`);
  }
  assert.deepEqual(bad, []);
});

// what an opening shows (lines/scenes.js): a thing at a place, keyed by an
// event the chain knows (it sets a flag with a line, or follows from one), or
// by one whose day's line takes the same thing over once it has closed
// (`closed`: the machine Egon has apart from the opening on)
check('what an opening shows is a thing at a place, for an event of the chain or of a day\'s line that takes it over', () => {
  const bad = [], events = new Set(Object.values(CHAIN).flatMap(c => [...c.by.map(([id]) => id), ...c.then]));
  for (const [id, s] of Object.entries(MARK_SCENES)) {
    if (Object.keys(s).some(k => !['thing', 'at', 'dx'].includes(k))) bad.push(`${id}: keys ${Object.keys(s)}`);
    if (!THINGS[s.thing]) bad.push(`${id}: no thing ${s.thing}`);
    if (!PLACES[s.at]) bad.push(`${id}: no place ${s.at}`);
    const takenOver = Object.values(MARK_DAYS).some(d => d.closed && d.thing === s.thing && d.at === s.at && (d.dx || 0) === (s.dx || 0) && d.by.some(([e]) => e === id));
    if (!events.has(id) && !takenOver) bad.push(`${id}: no event of the chain, nor a day's line that takes its thing over`);
  }
  assert.ok(Object.keys(MARK_SCENES).length, 'the bench has an opening that shows something');
  assert.deepEqual(bad, []);
});

// ---------- the day's lines (lines/days.js) ----------
// An answer's line for the rest of its day: no flag, so the chain does not
// know it, and its answers are named in the line itself. A misspelt event or
// a result that is not there is a line that never stands, at 0 failures
const EVENTS = {}, POOL_OF = {};
{
  const { POOL_NAMES } = await import('../../../src/data.js');
  for (const name of POOL_NAMES) { const list = (await import(`../../../src/data/de/data_${name}.js`))[name]; if (Array.isArray(list)) for (const ev of list) { EVENTS[ev.id] = ev; POOL_OF[ev.id] = name; } }
}
const DAY_KEYS = new Set(['by', 'thing', 'at', 'rack', 'dx', 'also', 'who', 'wears', 'does', 'days', 'closed', 'from', 'untilScene', 'wait', 'minutes']);
const answers = ev => ev.nodes ? Object.keys(ev.results || {}) : (ev.opts || []).map((o, i) => i);
check('every day\'s line names answers the game has, and is a thing at a place or something a person does or wears', () => {
  const bad = [];
  for (const [f, l] of Object.entries(MARK_DAYS)) {
    for (const k of Object.keys(l)) if (!DAY_KEYS.has(k)) bad.push(`${f}: key ${k}`);
    if (FLAGS.includes(f)) bad.push(`${f}: named like a flag's line`);
    if (!Array.isArray(l.by) || !l.by.length) bad.push(`${f}: by names at least one answer`);
    for (const [id, k] of l.by || []) {
      const ev = EVENTS[id];
      if (!ev) bad.push(`${f}: no event ${id}`);
      else if (k !== '*' && !answers(ev).includes(k)) bad.push(`${f}: ${id} has no answer ${JSON.stringify(k)}`);
    }
    if (!!l.thing === !!l.who) bad.push(`${f}: a thing or a person, one of them`);
    if (l.days !== undefined && !(Number.isInteger(l.days) && l.days >= 1 && l.days <= MK.DAYS)) bad.push(`${f}: days ${l.days}`);
    // only the next morning: it needs mornings to stand on, and is a thing's
    if (l.from !== undefined && !(l.from === 1 && l.days >= 1 && l.thing && !l.closed)) bad.push(`${f}: from ${l.from}`);
    // put right by the next scene there: no later mornings
    if (l.untilScene !== undefined && !(l.untilScene === true && l.thing && l.days === undefined && l.from === undefined)) bad.push(`${f}: untilScene`);
    // minutes after the answer, on its own day: a thing's, and not 'closed',
    // which already waits for the scene
    if (l.wait !== undefined && !(Number.isInteger(l.wait) && l.wait > 0 && l.wait < 480 && l.thing && !l.closed && l.from === undefined)) bad.push(`${f}: wait ${l.wait}`);
    if (l.thing) {
      if (!THINGS[l.thing] || !PLACES[l.at]) bad.push(`${f}: a thing at a place`);
      if (l.rack !== undefined && !(PLACES[l.at]?.floor === 'ug' && Number.isInteger(l.rack) && l.rack >= 1 && l.rack <= RACK_X.length)) bad.push(`${f}: rack ${l.rack}`);
      if (l.also && (!THINGS[l.also.thing] || !PLACES[l.also.at] || Object.keys(l.also).some(k => !LATER.has(k)))) bad.push(`${f}: also is a thing at a place`);
    }
    if (l.who) {
      if (!PEOPLE(l.who)) bad.push(`${f}: nobody ${l.who}`);
      if (!!l.wears === !!l.does) bad.push(`${f}: wears or does, one of them`);
      if (l.wears && !WEARS[l.wears]) bad.push(`${f}: cannot wear ${l.wears}`);
      if (l.also) bad.push(`${f}: also is for a thing's line`);
      // what is worn may wait for the scene that puts it on; a deed may not
      if (l.days !== undefined || (l.closed !== undefined && !l.wears)) bad.push(`${f}: days are for a thing's line, closed for a thing's or what is worn`);
    }
  }
  assert.ok(Object.keys(MARK_DAYS).length, 'the bench has a day\'s line');
  assert.deepEqual(bad, []);
});
// both directions: a line's deed nobody asks for is never done, and a name
// asked for in the house's code (sim/noticing.js, sim/everyday.js) that no
// line carries never comes
check('what the house does about the day asks for lines that are there, and every line\'s deed is asked for', () => {
  const src = ['../../src/sim/noticing.js', '../../src/sim/everyday.js'].map(f => fs.readFileSync(new URL(f, import.meta.url), 'utf8')).join('\n');
  const asked = [...src.matchAll(/doing\('(\w+)', '(\w+)'\)/g)].map(m => [m[1], m[2]]), named = [...src.matchAll(/dayOn\('(\w+)'\)/g)].map(m => m[1]);
  const bad = [];
  for (const [who, does] of asked) if (!Object.values(MARK_DAYS).some(l => l.who === who && l.does === does)) bad.push(`doing('${who}', '${does}'): no line`);
  for (const n of named) if (!MARK_DAYS[n]) bad.push(`dayOn('${n}'): no line`);
  for (const [f, l] of Object.entries(MARK_DAYS)) if (l.does && !asked.some(([w, d]) => w === l.who && d === l.does)) bad.push(`${f}: nobody asks for ${l.who} doing ${l.does}`);
  assert.ok(asked.length && named.length);
  assert.deepEqual(bad, []);
});
{
  const cake = 'zucchini', [cakeEv] = MARK_DAYS[cake].by[0];
  const both = Object.entries(MARK_DAYS).find(([, l]) => l.by.length > 1 && l.by.every(([, k]) => k !== '*'));
  const [bothName, bothLine] = both, [ev1, k1] = bothLine.by[0], [ev2, k2] = bothLine.by[1];
  const other = answers(EVENTS[ev1]).find(k => k !== k1);
  reset(); env.time = 700;
  check('a day\'s line is not there before its answer', () => assert.equal(MK.dayOn(bothName), null));
  MK.markAnswer(ev1, typeof other === 'string' ? { result: other } : { index: other });
  check('nor after another answer of the same event', () => assert.equal(MK.dayOn(bothName), null));
  MK.markAnswer(ev1, typeof k1 === 'string' ? { result: k1 } : { index: k1 });
  check('it stands from its answer on, with the minute', () => assert.equal(MK.dayOn(bothName), 700));
  env.time = 760; MK.markAnswer(ev2, typeof k2 === 'string' ? { result: k2 } : { index: k2 });
  check('and a second answer that sets it keeps the first minute', () => assert.equal(MK.dayOn(bothName), 700));
  check('`*` is every answer of its event', () => {
    const missed = [];
    for (const k of answers(EVENTS[cakeEv])) { reset(); MK.markAnswer(cakeEv, typeof k === 'string' ? { result: k } : { index: k }); if (MK.dayOn(cake) == null) missed.push(k); }
    assert.ok(answers(EVENTS[cakeEv]).length > 1); assert.deepEqual(missed, []);
  });
  reset(); MK.markAnswer(cakeEv, { index: 0 });
  check('a thing\'s line stands among the marks, as fresh as today\'s answers', () => assert.deepEqual(MK.marksOn().filter(m => m.flag === cake).map(m => [m.thing, m.live, m.day]), [[MARK_DAYS[cake].thing, true, true]]));
  const doer = Object.entries(MARK_DAYS).find(([, l]) => l.does), [dn, dl] = doer;
  reset(); env.time = 640; MK.markAnswer(dl.by[0][0], typeof dl.by[0][1] === 'string' ? { result: dl.by[0][1] } : { index: dl.by[0][1] === '*' ? 0 : dl.by[0][1] });
  check('what somebody does is no mark: it is asked for by name, with its minute', () => {
    assert.equal(MK.marksOn().some(m => m.flag === dn), false);
    assert.equal(MK.doing(dl.who, dl.does), 640);
    assert.equal(MK.doing(dl.who, 'nothing at all'), null);
  });
  MK.markNewDay([]);
  check('a new day clears every day\'s line', () => assert.deepEqual([MK.dayOn(cake), MK.doing(dl.who, dl.does), Object.keys(MK.MARKS.today).length], [null, null, 0]));
  env.time = 450;
}

// ---------- what each answer of the follow-up makes of it (`fate`) ----------
// A word for an answer that is not there, or one that says what would happen
// anyway, is a line somebody believes and nobody sees
const FATED = FLAGS.filter(f => MARK_LINES[f].fate);
const asInfo = k => (typeof k === 'string' ? { result: k } : { index: k });
// what would become of the line without the word: 'stays' keeps it for the
// mornings after, 'evening' for the day, 'ends' takes it with the scene
const usual = l => (l.keeps ? 'stays' : l.after === true ? 'evening' : 'ends');
check('every fate is for an answer of a follow-up that decides about the line, and says what would not happen anyway', () => {
  const bad = [];
  for (const f of FATED) for (const [id, by] of Object.entries(MARK_LINES[f].fate)) {
    const l = MARK_LINES[f];
    if (!MK.enders(f).includes(id)) { bad.push(`${f}: ${id} does not end it`); continue; }
    for (const [k, word] of Object.entries(by)) {
      if (!answers(EVENTS[id]).map(String).includes(k)) bad.push(`${f}: ${id} has no answer ${k}`);
      if (!['gone', 'ends', 'evening', 'stays'].includes(word)) bad.push(`${f}: ${word}`);
      if (word === usual(l)) bad.push(`${f}: ${id} ${k} is '${word}' without saying so`);
      if (word === 'stays' && MK.daysOf(l) < 1) bad.push(`${f}: ${id} ${k} stays for a line that has no morning after`);
    }
  }
  assert.ok(FATED.length > 60, `${FATED.length}`);
  assert.deepEqual(bad, []);
});
// every line through every answer of every follow-up that decides about it:
// while the scene is open, once it has closed, the same day taken up again
// from the save, and the next morning
check('every answer leaves of every line what its fate says, through the day, a reload and the night', () => {
  const bad = [], stands = { gone: [false, false, false], ends: [true, false, false], evening: [true, true, false], stays: [true, true, true] };
  let n = 0;
  for (const f of FLAGS) for (const id of MK.enders(f)) for (const k of answers(EVENTS[id])) {
    const l = MARK_LINES[f], word = l.fate?.[id]?.[k] ?? usual(l), [ev, at] = CHAIN[f].by[0];
    // a line that starts on a later morning is answered about then
    const day = l.from ?? 0, flags = { [f]: day ? 1 : undefined };
    reset(); setDay(day); if (day) setFlags(flags); else { MK.markOpen(ev); MK.markAnswer(ev, asInfo(at)); MK.markClose(ev); }
    MK.markOpen(id); const before = MK.markOn(f);
    MK.markAnswer(id, asInfo(k)); const open = MK.markOn(f);
    MK.markClose(id); const closed = MK.markOn(f);
    const today = [...GIVEN].map(([e, g]) => ({ id: e, k: g.k, ago: g.ago })), again = day ? flags : { [f]: 1 };
    reset(); setDay(day); setFlags(again); setGiven(today); MK.markNewDay([ev, id]); const reloaded = MK.markOn(f);
    reset(); setDay(day + 1); setFlags({ [f]: 1 }); setGiven(today.map(a => ({ ...a, ago: 1 }))); MK.markNewDay([ev, id]); const morning = MK.markOn(f);
    // the day the line has no morning left is over for it whatever was said
    const [o, c, m] = stands[word], last = MK.daysOf(l) < day + 1;
    const want = [true, o, c, c, m && !last], got = [before, open, closed, reloaded, morning];
    if (String(want) !== String(got)) bad.push(`${f} ${id} ${k} (${word}): ${got} and not ${want}`);
    n++;
  }
  reset(); setDay(0);
  assert.ok(n > 200, `${n}`);
  assert.deepEqual(bad, []);
});
check('what somebody does about an answer is not done again when the day is taken up', () => {
  const [name, l] = Object.entries(MARK_DAYS).find(([, d]) => d.does), [id, k] = l.by[0], thing = Object.entries(MARK_DAYS).find(([, d]) => d.thing), [tid, tk] = thing[1].by[0];
  reset(); setGiven([{ id, k: k === '*' ? answers(EVENTS[id])[0] : k, ago: 0 }, { id: tid, k: tk === '*' ? answers(EVENTS[tid])[0] : tk, ago: 0 }]); MK.markNewDay([id, tid]);
  assert.deepEqual([MK.dayOn(name), MK.dayOn(thing[0]) != null], [null, true]);
  // and nothing of it is yesterday's
  setGiven([{ id: tid, k: tk === '*' ? answers(EVENTS[tid])[0] : tk, ago: 1 }]); MK.markNewDay([tid]);
  assert.equal(MK.dayOn(thing[0]), null); reset();
});
// an emergency run out of its clock has no answer, but it was played
check('an event that ran out is played, and answers nothing', () => {
  reset(); const f = plainLine(), [id, at] = CHAIN[f].by[0];
  setGiven([{ id, k: 'fail', ago: 0 }]); MK.markNewDay([id]);
  assert.deepEqual([MK.markOn(f), MK.played(id), typeof at], [false, true, typeof at]);
  // nor a day's line that stands after every answer
  const [name, l] = Object.entries(MARK_DAYS).find(([, d]) => d.thing && d.by[0][1] === '*');
  setGiven([{ id: l.by[0][0], k: 'fail', ago: 0 }]); MK.markNewDay([]);
  assert.equal(MK.dayOn(name), null); reset();
});
// a drawing that has a look of its own for an answer needs the line to stand
// after it, or nobody ever sees it
check('a drawing\'s look for an answer is one that can be seen', () => {
  const bad = [], looks = [];
  for (const f of FLAGS) {
    const l = MARK_LINES[f]; if (!l.thing) continue;
    const said = [...new Set([...String(THINGS[l.thing].draw).matchAll(/how (?:===|!==) (\d+)/g)].map(m => +m[1]))];
    for (const k of said) { looks.push(`${f} ${k}`); if (!MK.enders(f).some(id => answers(EVENTS[id]).includes(k))) bad.push(`${f}: no answer ${k}`); for (const id of MK.enders(f)) if (['gone', 'ends'].includes(l.fate?.[id]?.[k] ?? usual(l))) bad.push(`${f}: ${k} of ${id}`); }
  }
  assert.ok(looks.length >= 18, `${looks.length}`);
  assert.deepEqual(bad, []);
});
function plainLine() { return FLAGS.find(f => !MARK_LINES[f].after && !MARK_LINES[f].from && MARK_LINES[f].thing); }

// ---------- when a line stands ----------
const pick = (keeps) => FLAGS.find(f => !!MARK_LINES[f].keeps === keeps && CHAIN[f].then.length);
const plain = pick(false), kept = pick(true);
check('the bench has a line that keeps and one that does not', () => assert.ok(plain && kept));
reset();
check('nothing stands before its answer', () => assert.deepEqual(FLAGS.filter(MK.markOn), []));
const [ev, at] = CHAIN[plain].by[0];
MK.markAnswer(ev, { index: typeof at === 'number' ? at + 1 : 'res_other' });
check('another answer of the same event leaves nothing', () => assert.equal(MK.markOn(plain), false));
MK.markAnswer(ev, typeof at === 'number' ? { index: at } : { result: at });
check('the answer sets it standing at once', () => assert.equal(MK.markOn(plain), true));
MK.markClose(ev);
check('it stays when its own scene closes', () => assert.equal(MK.markOn(plain), true));
MK.markClose(CHAIN[plain].then[0]);
check('and goes when the scene that follows from it has closed', () => assert.equal(MK.markOn(plain), false));
const [kev, kat] = CHAIN[kept].by[0];
MK.markAnswer(kev, typeof kat === 'number' ? { index: kat } : { result: kat }); MK.markClose(CHAIN[kept].then[0]);
check('a line that keeps stays after the follow-up', () => assert.equal(MK.markOn(kept), true));

// on a later morning, from the flag's age
reset(); setDay(2); setFlags({ [plain]: 2, [kept]: 1 });
check('the next morning it stands from the flag', () => assert.deepEqual([MK.markOn(plain), MK.markOn(kept)], [true, true]));
MK.MARKS.seen = [CHAIN[plain].then[0], CHAIN[kept].then[0]];
check('unless the follow-up was played on an earlier day; what keeps stays', () => assert.deepEqual([MK.markOn(plain), MK.markOn(kept)], [false, true]));
reset(); setDay(4); setFlags({ [plain]: 1 });
check(`by default it stands all week: ${MK.DAYS} mornings after Monday is Friday`, () => assert.equal(MK.markOn(plain), true));
MARK_LINES[plain].days = 1; setDay(2); setFlags({ [plain]: 1 });
check('a line with fewer days is gone after them', () => assert.equal(MK.markOn(plain), false));
delete MARK_LINES[plain].days;
reset(); setDay(1); setFlags({ [plain]: true });
check('outside a week (the day mode) a flag brings no morning', () => assert.equal(MK.markOn(plain), false));
reset(); MK.MARKS.live[plain] = true; MK.MARKS.ended[kept] = true; freshState.dirty = true; freshen();
check('a new day forgets what stood and ended on the last one', () => assert.deepEqual([MK.MARKS.live, MK.MARKS.ended], [{}, {}]));

// what an opening shows stands while its scene is open, and an answer's
// thing on its spot takes over from it (B-OSS 1: 0 blocks it in, 1 tapes
// it, 2 leaves a note and sets no flag)
{
  const id = 'sq_parking_1', on = () => shownThings().map(m => m.flag).filter(f => f === id || f.startsWith('sq_parking_2'));
  reset();
  check('nothing of an opening stands before its scene', () => assert.deepEqual(on(), []));
  MK.markOpen(id);
  check('it stands while its scene is open', () => assert.deepEqual(on(), [id]));
  MK.markAnswer(id, { index: 1 });
  check('an answer whose line takes its spot takes over from it', () => assert.deepEqual(on(), ['sq_parking_2_taped']));
  reset(); MK.markOpen(id); MK.markAnswer(id, { index: 2 });
  check('after an answer that sets no flag it stands on', () => assert.deepEqual(on(), [id]));
  MK.markClose(id);
  check('until its scene closes', () => assert.deepEqual(on(), []));
  MK.markOpen(id); MK.markNewDay([]);
  check('and a new day has no scene open', () => assert.deepEqual(on(), []));
  reset();
}

// ---------- through the stage's door ----------
reset();
stage.startDay({ dayIndex: 2, storyFlags: {}, seen: [] });
const answerOf = f => { const [e, k] = CHAIN[f].by[0]; return [e, typeof k === 'number' ? { pool: 'server', index: k } : { pool: 'server', result: k }]; };
{
  const [e, info] = answerOf(plain);
  stage.event('open', e, { pool: 'server' }); stage.event('answer', e, info);
  check('stage.event(answer) stands the line up', () => assert.equal(MK.markOn(plain), true));
  stage.advance(5);
  const next = CHAIN[plain].then[0];
  stage.event('open', next, { pool: 'server' });
  check('it is there in the follow-up\'s scene', () => assert.equal(MK.markOn(plain), true));
  stage.advance(5);
  check('and gone once the player goes on from it', () => assert.equal(MK.markOn(plain), false));
}
{
  // a line that waits for its follow-up: the stage's open is what starts it
  const f = FLAGS.find(x => MARK_LINES[x].after), [e, info] = answerOf(f), next = CHAIN[f].then[0];
  stage.event('open', e, { pool: 'server' }); stage.event('answer', e, info); stage.advance(5);
  check('stage.event(open) of the follow-up stands an `after` line up', () => {
    assert.equal(MK.markOn(f), false);
    stage.event('open', next, { pool: 'server' }); assert.equal(MK.markOn(f), true);
    stage.advance(5); assert.equal(MK.markOn(f), true);
  });
}
stage.startDay({ dayIndex: 3, storyFlags: { [plain]: 2 }, seen: [CHAIN[plain].then[0]] });
check('startDay hands the played events over', () => assert.equal(MK.markOn(plain), false));
stage.startDay({ dayIndex: 3, storyFlags: { [plain]: 2 }, seen: [] });
check('and without them the morning shows it', () => assert.equal(MK.markOn(plain), true));
MK.MARKS.ended[plain] = true; stage.startDay({ dayIndex: 3, storyFlags: { [plain]: 2 }, seen: [] });
check('startDay forgets what ended yesterday even if no step of a day ran between', () => assert.equal(MK.markOn(plain), true));

// ---------- the lines among each other ----------
// Two lines of the same scene are answers that exclude each other and may
// share a spot. Lines of different scenes can stand on the same morning, and
// one of them would hide the other without a sound (render/marks.js), so the
// room is laid out to keep them apart.
// every form a thing stands in, with the scenes it belongs to: a line's own
// and its `later` by the events that set its flag, and what an opening shows
// by that opening
// A day's line (lines/days.js) is the exception: it is what the player has
// just done, it comes first, and it is gone in the evening, so it may take
// the spot of a flag's line for the afternoon (the zucchini cake on the
// table where an empty tray stands, the digger where the drive bin is) -
// never another day's line's, and never one that stays for good, which is
// always there
const FORMS = [
  ...Object.entries(MARK_LINES).flatMap(([f, l]) => [l.thing ? l : null, l.later?.thing ? l.later : null, l.also].filter(Boolean).map(form => ({ f, scenes: CHAIN[f].by.map(([id]) => id), form, keeps: !!l.keeps }))),
  ...Object.entries(MARK_SCENES).map(([id, form]) => ({ f: id, scenes: [id], form, keeps: true })),
  ...Object.entries(MARK_DAYS).flatMap(([f, l]) => [l.thing ? l : null, l.also].filter(Boolean).map(form => ({ f, scenes: l.by.map(([id]) => id), form, day: true }))),
];
const shareSpot = (a, b) => spotsOf(a.form).some(k => spotsOf(b.form).includes(k));
const dayOver = (a, b) => a.day !== b.day && !a.keeps && !b.keeps;
// nor do two meet whose scenes follow from two answers of one and the same
// event: the printer taken away and the PrintHub where it was smashed
// (over the whole game's answers: not every flag on the way has a line)
const NEXTS = Object.values(EVENTS).flatMap(ev => ev.nodes ? Object.entries(ev.results || {}).map(([k, r]) => [r.next, ev.id, k]) : (ev.opts || []).map((o, i) => [o.next, ev.id, i])).filter(([f]) => f);
const chosen = id => [].concat(EVENTS[id]?.reqStory || []).flatMap(f => NEXTS.filter(([g]) => g === f).map(([, ev, k]) => `${ev}:${k}`));
const either = (x, y) => { const p = chosen(x), q = chosen(y); return p.length && q.length && p.every(i => q.every(j => i !== j && i.split(':')[0] === j.split(':')[0])); };
const follows = (x, y) => chosen(x).some(c => c.split(':')[0] === y);
// or of which one is over with the scene that brings the other
const overWith = (a, b) => MARK_LINES[a.f] && !a.keeps && b.scenes.every(id => MK.enders(a.f).includes(id) && !Object.values(MARK_LINES[a.f].fate?.[id] ?? {}).length);
// and an opening is over before what follows from its answer
const opened = (a, b) => MARK_SCENES[a.f] && b.scenes.every(id => follows(id, a.f));
// nor do two meet of which one is left by an answer of an event and the
// other by scenes that follow another answer of it: the mindfulness corner
// tidied for good and the corner rebuilt off the mains (sq_lichterkette)
const byOf = it => MARK_DAYS[it.f]?.by ?? CHAIN[it.f]?.by ?? [];
const branch = (a, b) => {
  const by = byOf(a), ev = by[0]?.[0];
  return !!ev && by.every(([e]) => e === ev) && b.scenes.every(id => chosen(id).length > 0 && chosen(id).every(c => { const [e, k] = c.split(':'); return e === ev && !by.some(([, j]) => String(j) === k); }));
};
// a piece of the house that is gone takes what is on it along
const hides = (a, b) => { const g = THINGS[a.form.thing].gone; if (!g || !b.form.rack) return false; reset(); for (const f of [a.f, b.f]) MARK_DAYS[f] ? (MK.MARKS.today[f] = 700) : (MK.MARKS.live[f] = true); const on = shownThings().map(m => m.flag); reset(); return on.includes(a.f) && !on.includes(b.f); };
// and one gives way to the other (`yields`: Kevin's car to B-OSS 1)
const yields = (a, b) => !!THINGS[a.form.thing].yields?.includes(b.form.thing);
// and two states of one room that the next scene there puts right
// (lines/days.js `untilScene`): each one's scene is that next scene for the
// other, so they never stand together - the paper on the machine out of
// order and the one over the display after the descaling
const { STAGING, stagingFor, ownPlace } = await import('../../src/staging/index.js');
const { roomAt } = await import('../../src/sim/places.js');
const roomOfLine = l => { const a = anchorOf(l); return `${a.floor}:${roomAt(a.floor, a.x)}`; };
const placeOf = id => stagingFor(POOL_OF[id], id, EVENTS[id]).at;
const roomOf = at => `${PLACES[at].floor}:${roomAt(PLACES[at].floor, PLACES[at].x)}`;
const putRightThere = it => MARK_DAYS[it.f]?.untilScene && it.scenes.every(id => roomOf(placeOf(id)) === roomOfLine(MARK_DAYS[it.f]));
const oneRoom = (a, b) => putRightThere(a) && putRightThere(b) && roomOfLine(MARK_DAYS[a.f]) === roomOfLine(MARK_DAYS[b.f]);
const apart = (a, b) => a.scenes.every(x => b.scenes.every(y => x === y || either(x, y))) || oneRoom(a, b) || [[a, b], [b, a]].some(([p, q]) => overWith(p, q) || opened(p, q) || branch(p, q) || hides(p, q) || yields(p, q));
check('two of a day\'s lines on one spot: the later answer stands there, the earlier waits', () => {
  const [a, b] = ['kevinRackPc', 'portGrave'], on = () => shownThings().map(m => m.flag).filter(f => f === a || f === b);
  assert.ok(MARK_DAYS[a] && MARK_DAYS[b] && shareSpot({ form: MARK_DAYS[a] }, { form: MARK_DAYS[b] }), 'the bench has two that share a spot');
  const answered = (x, y) => {
    const [p, q] = [MARK_DAYS[x].by[0], MARK_DAYS[y].by[0]];
    setGiven([{ id: p[0], k: p[1], ago: 1 }, { id: q[0], k: q[1], ago: 2 }]); MK.markNewDay([p[0], q[0]]);
  };
  try {
    reset(); answered(a, b); assert.deepEqual(on(), [a]);
    reset(); answered(b, a); assert.deepEqual(on(), [b]);
  } finally { reset(); }
});
check('a thing gives way to the things it names, and to nothing else', () => {
  const bad = [];
  for (const [k, th] of Object.entries(THINGS)) for (const y of th.yields ?? []) if (!THINGS[y] || y === k) bad.push(`${k} yields to ${y}`);
  assert.deepEqual(bad, []);
  const car = MARK_DAYS.kevinCar, suv = Object.keys(MARK_LINES).find(f => MARK_LINES[f].thing === 'suvBlocked');
  assert.ok(car && suv, 'the bench has the car and the SUV');
  const on = () => shownThings().map(m => m.flag).filter(f => f === 'kevinCar' || f === suv).sort();
  try {
    // the morning after the answer, as the line has it
    const after = () => { setGiven([{ id: car.by[0][0], k: car.by[0][1], ago: 1 }]); MK.markNewDay([car.by[0][0]]); };
    reset(); after(); assert.deepEqual(on(), ['kevinCar']);
    MK.MARKS.live[suv] = true; assert.deepEqual(on(), [suv]);
    reset(); MK.MARKS.live[suv] = true; assert.deepEqual(on(), [suv]);
  } finally { reset(); }
});
// two of a day's lines may share a spot as well: the later answer stands
// there, the earlier waits until it is gone (rack 5, before which nearly
// every scene of the server room plays, cannot hang all they leave at once)
const bothDays = (a, b) => !!(a.day && b.day);
const mayShare = (a, b) => (dayOver(a, b) || bothDays(a, b)) && shareSpot(a, b);
check('lines of different scenes never share a spot', () => {
  const owner = {}, bad = [];
  for (const it of FORMS) {
    for (const k of spotsOf(it.form)) {
      for (const o of owner[k] || []) if (!o.scenes.some(id => it.scenes.includes(id)) && !apart(o, it) && !dayOver(o, it) && !bothDays(o, it)) bad.push(`${k}: ${o.f} and ${it.f}`);
      (owner[k] ||= []).push(it);
    }
  }
  assert.deepEqual(bad, []);
});

// and the spots are laid out right: what two lines of different scenes draw
// does not overlap, pixel for pixel, at three moments of their motion and in
// every state a thing draws: the bar of chocolate the first day and melted
// after, the one post-it and the six once the follow-up has come. A thing
// that covers (the powder, the dust) lies under the others by design
const STATES = [{ live: true, age: 0, followed: false }, { live: false, age: 1, followed: false }, { live: false, age: 2, followed: false }, { live: false, age: 2, followed: true }];
const pixelsOf = (form, f) => {
  const a = anchorOf(form), px = new Set();
  // and as each answer of its follow-up leaves it
  const how = MARK_LINES[f] ? [...new Set(MK.enders(f).flatMap(id => answers(EVENTS[id])))].map(k => ({ live: true, age: 0, followed: true, how: k })) : [];
  for (const t of [0, 0.37, 0.71]) for (const st of [...STATES, ...how]) {
    painted.length = 0; THINGS[form.thing].draw(a.x, a.y, t, st);
    for (const r of painted) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`${a.floor}:${x}:${y}`);
  }
  return px;
};
check('nor do they draw over each other', () => {
  const drawn = [], bad = [];
  for (const it of FORMS) if (!THINGS[it.form.thing].cover) drawn.push({ ...it, px: pixelsOf(it.form, it.f) });
  for (const [i, a] of drawn.entries()) for (const b of drawn.slice(i + 1)) {
    // two that share a spot are never drawn together (render/marks.js)
    if (a.scenes.some(id => b.scenes.includes(id)) || apart(a, b) || mayShare(a, b)) continue;
    const n = [...a.px].filter(k => b.px.has(k)).length;
    if (n) bad.push(`${a.f} and ${b.f}: ${n} pixels`);
  }
  assert.deepEqual(bad, []);
});
// nor on what a hand-made trace paints on the IT floor (render/traces): the
// revolt's beans stand left of the machine for good, and the first place of
// the salesman's chrome machine stood on them without any check seeing it.
// Each trace file is painted through its hooks at the ages its flags can
// have, less what it paints with no flag set; a line of the same scene may
// lie on its own trace
const { W } = await import('../../src/sim/state.js');
const { DESKS } = await import('../../src/sim/state.js');
const HAND = [];
{
  const dir = new URL('../../src/render/traces/', import.meta.url), power = W.power;
  W.power = 0;
  const paintHand = (draw, flags, age, screen = false) => {
    const px = new Set();
    setDay(9); setFlags(Object.fromEntries(flags.map(f => [f, 10 - age])));
    for (const t of [0, 0.37, 0.71, 3.2, 6.4]) {
      painted.length = 0;
      draw.display?.(109, 88, t);
      if (screen) { for (const r of painted) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`og2:${x}:${y}`); continue; }
      draw.back?.(t); draw.front?.(t);
      const items = []; draw.items?.(items, t); for (const [, f] of items) f();
      for (const d of DESKS) draw.desk?.(d, t);
      for (const r of painted) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) px.add(`og2:${x}:${y}`);
    }
    return px;
  };
  for (const f of fs.readdirSync(dir).filter(f => f.endsWith('.js') && f !== 'index.js')) {
    const name = f.slice(0, -3), draw = (await import(new URL(f, dir)))[`${name}_draw`];
    const flags = [...new Set([...fs.readFileSync(new URL(f, dir), 'utf8').matchAll(/'([a-z][a-z0-9]*_[a-z0-9_]+)'/g)].map(m => m[1]))];
    const bare = paintHand(draw, [], 1), px = new Set(), left = new Set(), screen = new Set(), was = hooks.gonePieces;
    for (let age = 1; age <= 6; age++) for (const k of paintHand(draw, flags, age)) if (!bare.has(k)) px.add(k);
    // what it shows on the machine's display, which a pulled plug leaves dark
    for (let age = 1; age <= 6; age++) for (const k of paintHand(draw, flags, age, true)) screen.add(k);
    // and what of it is left where the printer is gone
    hooks.gonePieces = () => new Set(['printer']);
    for (let age = 1; age <= 6; age++) for (const k of paintHand(draw, flags, age)) if (!bare.has(k)) left.add(k);
    hooks.gonePieces = was;
    HAND.push({ name, px, left, screen });
    // and what it paints with no flag set at all: the new copier's box stands
    // in the corridor until somebody builds it, and a line behind it is gone
    if (bare.size) HAND.push({ name, px: bare, bare: true });
  }
  W.power = power; setDay(0); setFlags({});
}
// (the fort of mats is built round what stands on his desk, for the one day)
const ROUND = ['matFort'];
check('nor on what a hand-made trace paints on the IT floor', () => {
  assert.ok(HAND.find(h => h.name === 'cof_revolte_1')?.px.size > 200, 'the revolt\'s beans are seen');
  const bad = [];
  for (const { f, scenes, form } of FORMS) {
    if (THINGS[form.thing].cover || ROUND.includes(f) || anchorOf(form).floor !== 'og2') continue;
    const px = pixelsOf(form, f);
    for (const h of HAND) if (!scenes.includes(h.name)) { const n = [...px].filter(k => (THINGS[form.thing].gone?.includes('printer') && h.left || h.px).has(k) && !(THINGS[form.thing].unplugs && h.screen?.has(k))).length; if (n) bad.push(`${f} on ${h.name}${h.bare ? ' (with no flag set)' : ''}: ${n} pixels`); }
  }
  assert.deepEqual(bad, []);
});
// which holds because the display paints nothing of a trace while the plug
// is out (render/live.js coffeeDisplay): what covers it there is no clash
const { coffeeDisplay } = await import('../../src/render/live.js');
check('a thing that pulls the plug has the display dark, with nothing of a trace on it', () => {
  const was = { un: hooks.coffeeUnplugged, tr: hooks.traceDisplay, power: W.power };
  let asked = 0;
  try {
    W.power = 0; hooks.traceDisplay = () => { asked++; };
    hooks.coffeeUnplugged = () => false; coffeeDisplay(0.37);
    assert.equal(asked, 1, 'a working display shows the traces');
    hooks.coffeeUnplugged = () => true; coffeeDisplay(0.37);
    assert.equal(asked, 1, 'an unplugged one shows none');
    assert.ok(HAND.some(h => h.screen.size), 'the bench has a trace that shows something on the display');
  } finally { hooks.coffeeUnplugged = was.un; hooks.traceDisplay = was.tr; W.power = was.power; }
});
// A state of a piece the player's actions use lasts till the next scene in
// its room (lines/days.js `untilScene`), for that scene has the machine
// running: every thing that unplugs it is such a day's line, and never a
// flag's, which would stand on into later mornings
check('a state of the coffee machine is a day\'s line that the next scene in its room ends', () => {
  const bad = [];
  for (const [f, l] of Object.entries(MARK_LINES)) if (THINGS[l.thing]?.unplugs || THINGS[l.later?.thing]?.unplugs) bad.push(`${f}: a flag's line`);
  for (const [f, l] of Object.entries(MARK_DAYS)) if ((THINGS[l.thing]?.unplugs || THINGS[l.also?.thing]?.unplugs) && !l.untilScene) bad.push(`${f}: not untilScene`);
  assert.deepEqual(bad, []);
});
// a day taken up in the middle goes through its answers again, and only the
// scene's own line says where it played (stage.js hands ownPlace over)
const STATE_ROOMS = new Set(Object.values(MARK_DAYS).filter(l => l.untilScene).map(roomOfLine));
check('every scene in the room of such a state names its own place', () => {
  const bad = [];
  for (const id of Object.keys(EVENTS)) if (POOL_OF[id] in STAGING && STATE_ROOMS.has(roomOf(placeOf(id))) && ownPlace(id) !== placeOf(id)) bad.push(id);
  assert.ok(STATE_ROOMS.size, 'the bench has a state');
  assert.deepEqual(bad, []);
});
{
  const name = 'descaleSign', [ev, k] = MARK_DAYS[name].by[0], room = roomOfLine(MARK_DAYS[name]);
  const kitchen = Object.keys(STAGING.coffee).find(id => id !== ev && roomOf(placeOf(id)) === room);
  const away = Object.keys(EVENTS).find(id => POOL_OF[id] === 'calls' && roomOf(placeOf(id)) !== room);
  const on = () => MK.marksOn().some(m => m.flag === name);
  const play = (id, kk) => { stage.event('open', id, { pool: POOL_OF[id], char: EVENTS[id].char ?? null }); stage.event('answer', id, asInfo(kk)); stage.advance(5); };
  check('the next scene in its room puts a state right, a scene elsewhere does not', () => {
    stage.startDay({ dayIndex: 2, seen: [] });
    play(ev, k);
    assert.ok(on(), 'it does not stand after its answer');
    play(away, answers(EVENTS[away])[0]);
    assert.ok(on(), `a scene in another room (${away}) put it right`);
    stage.event('open', kitchen, { pool: 'coffee' });
    assert.ok(!on(), `the next scene in its room (${kitchen}) finds it standing`);
    stage.advance(5);
    assert.ok(!on(), 'it comes back once that scene has closed');
  });
  check('a day taken up in the middle knows which came first', () => {
    const kk = answers(EVENTS[kitchen])[0];
    stage.startDay({ dayIndex: 2, seen: [], answers: [{ id: ev, k, ago: 0 }, { id: kitchen, k: kk, ago: 0 }] });
    assert.ok(!on(), 'a reload brings it back');
    stage.startDay({ dayIndex: 2, seen: [], answers: [{ id: kitchen, k: kk, ago: 0 }, { id: ev, k, ago: 0 }] });
    assert.ok(on(), 'a scene before its answer ended it');
  });
  reset();
}

// a thing may draw a piece of furniture in its own state (`replaces`): the
// kitchen's standing table sawn down or kicked in. The floor then leaves its
// own out, and only while the thing is shown
const { ITEM_DRAW, addItems } = await import('../../src/art/furniture.js');
// the gala adds its furniture through addItems, which refuses a name already
// taken: Object.assign put the gala's standing table in the kitchen
check('a second drawing under a name already taken is refused', () => assert.throws(() => addItems({ desk() {} }, { desk: 1 }), /drawn twice/));
const { KTABLE } = await import('../../src/sim/state.js');
const LIVE_SRC = fs.readFileSync(new URL('../../src/render/live.js', import.meta.url), 'utf8');
const { STOREYS } = await import('../../src/art/floors.js');
// the IT floor tags its table in render/live.js, the other floors their
// items in art/floors.js; a thing stands where the piece it replaces stands
const PIECES = Object.entries(STOREYS).flatMap(([fl, s]) => (Array.isArray(s.items) ? s.items : []).filter(i => i.piece).map(i => ({ fl, ...i })));
check('what replaces a piece of furniture names one the floor tags, and stands where it stands', () => {
  const bad = [];
  for (const { f, form } of FORMS) {
    const r = THINGS[form.thing].replaces;
    if (!r) continue;
    const a = anchorOf(form), it = PIECES.find(i => i.piece === r);
    if (r === 'ktable') {
      if (!LIVE_SRC.includes(`piece: '${r}'`)) bad.push(`${f}: nothing on the floor is tagged ${r}`);
      if (a.x !== KTABLE.x) bad.push(`${f}: at x ${a.x}, the table at ${KTABLE.x}`);
    } else if (!it) bad.push(`${f}: nothing on the floor is tagged ${r}`);
    else if (it.fl !== a.floor || Math.abs(a.x - it.x) > 40) bad.push(`${f}: at ${a.floor} ${a.x}, the ${r} at ${it.fl} ${it.x}`);
  }
  assert.ok(FORMS.some(({ form }) => THINGS[form.thing].replaces && anchorOf(form).floor !== 'og2'), 'the bench has a thing that replaces off the IT floor');
  assert.deepEqual(bad, []);
});
check('the floor leaves out the table a trace draws in its own state, and only then', () => {
  const keep = ITEM_DRAW.kitchentable; let n = 0;
  ITEM_DRAW.kitchentable = it => { n++; keep(it); };
  const count = f => { reset(); if (f) show(f); stepMarks(); n = 0; setCam(150, worldY('og2', 110), 2.4, 2.5, true); render(0); return n; };
  try {
    assert.deepEqual([count(null) > 0, count('path_table_kick'), count('path_table_coaster'), count('path_table_screw') > 0], [true, 0, 0, true]);
  } finally { ITEM_DRAW.kitchentable = keep; reset(); }
});
// and so does another floor: the sick colleague's desk on the third, Müller's
// car in the car park, for an answer's line and for an opening alike
check('another floor leaves out its piece the same way, and only then', () => {
  const keepDesk = ITEM_DRAW.desk, keepCar = ITEM_DRAW.car; let n = 0;
  ITEM_DRAW.desk = (it, p) => { if (it.piece === 'sitStandDesk') n++; keepDesk(it, p); };
  ITEM_DRAW.car = (it, p) => { if (it.piece === 'muellerCar') n++; keepCar(it, p); };
  const count = (fl, x, f) => { reset(); if (f) MARK_SCENES[f] ? MK.markOpen(f) : show(f); stepMarks(); setCam(x, worldY(fl, 110), 2.4, 2.5, true); n = 0; render(0); return n; };
  try {
    assert.deepEqual([count('og3', 660, null) > 0, count('og3', 660, 'path_desk_sit'), count('og3', 660, 'sq_desk_rise_1'), count('eg', 800, null) > 0, count('eg', 800, 'sq_parking_2_taped'), count('eg', 800, 'sq_parking_1')],
      [true, 0, 0, true, 0, 0]);
  } finally { ITEM_DRAW.desk = keepDesk; ITEM_DRAW.car = keepCar; reset(); }
});
// a script that plays the thing itself says so, and the line's own drawing
// waits meanwhile: by the line's flag, in a scene that flag leads to, or by a
// piece of furniture both stand for
await import('../../src/sim/acts.js'); const { STAGE_ACTS: SCRIPTS } = await import('../../src/staging/acts.js');
const played = v => (Array.isArray(v) ? v.flatMap(played) : v && typeof v === 'object' ? [...(v.replaces ? [v.replaces] : []), ...Object.values(v).flatMap(played)] : []);
// or the line the answer itself sets, in that answer's branch alone: its
// thing moves there before it stands (the wasp flies in, stings and
// circles), and the line waits for the scene to close as a day line that is
// `closed` does
const setsIt = (id, a, r) => Object.entries(a.after ?? {}).every(([k, b]) => !played(b).includes(r) || CHAIN[r].by.some(([e, n]) => e === id && String(n) === k))
  && !played({ ...a, after: null }).includes(r) && Object.entries(a.after ?? {}).some(([, b]) => played(b).includes(r));
check('what a script\'s thing replaces is a line its scene follows from or its answer sets, or a piece of furniture', () => {
  const bad = [], flags = new Set(), pieces = new Set([...PIECES.map(i => i.piece), 'ktable']);
  for (const [id, a] of Object.entries(SCRIPTS)) for (const r of new Set(played(a))) {
    if (pieces.has(r)) continue;
    flags.add(r);
    // what the scene's own opening stands there with (lines/scenes.js) is its own to take over
    if (MARK_SCENES[r]?.thing) { if (r !== id) bad.push(`${id}: ${r} is another scene's`); continue; }
    if (!MARK_LINES[r]?.thing && !MARK_LINES[r]?.who) bad.push(`${id}: ${r} is no line and no piece`);
    else if (!CHAIN[r].then.includes(id) && !setsIt(id, a, r)) bad.push(`${id}: ${r} does not lead there`);
  }
  assert.ok(flags.size >= 5, `${[...flags]}`);
  assert.deepEqual(bad, []);
});
check('a line waits while the scene plays its thing, and while it plays the piece both stand for', () => {
  const was = hooks.actReplaces, drawn = f => { const fl = anchorOf(MARK_LINES[f]).floor; return markItems(fl, 0).length; };
  try {
    for (const [f, r] of [['path_rat_feed', 'path_rat_feed'], ['path_desk_sit', 'sitStandDesk']]) {
      reset(); show(f); hooks.actReplaces = () => []; assert.equal(drawn(f), 1, f);
      hooks.actReplaces = () => [r]; assert.equal(drawn(f), 0, `${f} while ${r} is played`);
    }
  } finally { hooks.actReplaces = was; reset(); }
});
// Gabi's cake (render/live.js) stands on whatever table stands that day,
// and the gag that brings it waits while none does (render/marks.js tableTop)
const { GAGS } = await import('../../src/sim/life.js');
check("Gabi's cake stands on the table's top, sawn down or not, and she brings none to a table kicked in", () => {
  const cake = GAGS.find(g => g.id === 'cake'), was = [W.cake, env.time, CH.gabi.off];
  const icing = (f, after) => {
    reset(); if (f) show(f); if (after) MK.markOpen(CHAIN[f].then[0]); stepMarks();
    // whether she would bring one to this table, before hers stands on it
    Object.assign(W, { cake: 0 }); env.time = 900; CH.gabi.off = true;
    const brings = cake.ok();
    Object.assign(W, { cake: 899 });
    painted.length = 0; setCam(150, worldY('og2', 110), 2.4, 2.5, true); render(0);
    const ys = painted.filter(r => r.col === '#f08fb8' && r.x >= KTABLE.x && r.x < KTABLE.x + 22 && r.y > 95 && r.y < 135).map(r => r.y);
    return [ys.length ? Math.max(...ys) : null, brings];
  };
  try {
    assert.deepEqual([icing(null), icing('path_table_coaster'), icing('path_table_coaster', true), icing('path_table_screw'), icing('path_table_kick')],
      [[108, true], [108, true], [118, true], [108, true], [null, false]]);
    // and none while a cake stands (the radio's, sim/noticing.js), at a free table
    reset(); stepMarks(); Object.assign(W, { cake: 0 }); env.time = 900; CH.gabi.off = true;
    assert.equal(cake.ok(), true, 'at a free table');
    W.cake = 899; assert.equal(cake.ok(), false, 'a second cake');
    // nor while the fruit basket fills the table (FIT IM BETRIEB): hers
    // would be drawn into it
    reset(); show('sq_obstkorb_steht'); stepMarks(); Object.assign(W, { cake: 0 }); env.time = 900; CH.gabi.off = true;
    assert.equal(cake.ok(), false, 'at the fruit basket');
  } finally { [W.cake, env.time, CH.gabi.off] = was; reset(); }
});
check('a day line that waits comes that many minutes after its answer, and at once on a restored day', () => {
  const was = env.time;
  try {
    for (const [name, d] of Object.entries(MARK_DAYS)) {
      if (!d.wait) continue;
      const [id, k] = d.by[0], key = k === '*' ? answers(EVENTS[id])[0] : k, info = typeof key === 'string' ? { result: key } : { index: key };
      const on = () => MK.marksOn().some(m => m.flag === name);
      reset(); env.time = 600; MK.markAnswer(id, info);
      assert.equal(on(), false, `${name}: there at once`);
      env.time = 600 + d.wait - 1; assert.equal(on(), false, `${name}: there a minute early`);
      env.time = 600 + d.wait; assert.equal(on(), true, `${name}: not there after ${d.wait} minutes`);
      reset(); setGiven([{ id, k: key, ago: 0 }]); env.time = 610; MK.markNewDay([]);
      assert.equal(on(), true, `${name}: waits again on a restored day`);
    }
  } finally { env.time = was; reset(); }
});
// and one that stands for so many minutes (lines/days.js `minutes`: the
// monitor turned for two hours, until somebody comes by and asks) is gone
// then, and on a restored day, which does not know when it was answered
check('a day line with minutes goes that many minutes after its answer, and is gone on a restored day', () => {
  const was = env.time;
  let n = 0;
  try {
    for (const [name, d] of Object.entries(MARK_DAYS)) {
      if (!d.minutes) continue;
      n++;
      const [id, k] = d.by[0], key = k === '*' ? answers(EVENTS[id])[0] : k, info = typeof key === 'string' ? { result: key } : { index: key };
      const on = () => MK.marksOn().some(m => m.flag === name), end = 600 + (d.wait ?? 0) + d.minutes;
      reset(); env.time = 600; MK.markAnswer(id, info);
      env.time = end - 1; assert.equal(on(), true, `${name}: gone a minute early`);
      env.time = end; assert.equal(on(), false, `${name}: still there after ${d.minutes} minutes`);
      reset(); setGiven([{ id, k: key, ago: 0 }]); env.time = 610; MK.markNewDay([]);
      assert.equal(on(), false, `${name}: there on a restored day`);
    }
  } finally { env.time = was; reset(); }
  assert.ok(n, 'the bench has a line with minutes');
});
check('what covers is drawn first', () => {
  const f = FLAGS.find(x => THINGS[MARK_LINES[x].thing]?.cover);
  reset(); show(f); assert.ok(markItems(anchorOf(MARK_LINES[f]).floor, 0).every(([d]) => d < 0));
});

// the IT floor is drawn in two passes (render/live.js): what lies under the
// people first, then the rest among them; a cover put there must not fall
// between the two
check('on the IT floor the cover and the wall come before the people, the cover first', () => {
  const spare = { _c1: { thing: 'powder', at: 'muellerSeat' }, _c2: { thing: 'gnawedCable', at: 'muellerSeat' }, _c3: { thing: 'dent', at: 'muellerSeat' } };
  const names = ['powder', 'gnawedCable', 'dent'], drawn = [], keep = {};
  Object.assign(MARK_LINES, spare);
  for (const k of names) { keep[k] = THINGS[k].draw; THINGS[k].draw = () => drawn.push(k); }
  try {
    reset(); for (const k of Object.keys(spare)) MK.MARKS.live[k] = true;
    const all = markItems('og2', 0).length, later = [];
    marks_draw.back(0); const back = [...drawn];
    marks_draw.items(later, 0); for (const [, draw] of later) draw();
    assert.deepEqual([all, back, drawn.slice(back.length)], [3, ['powder', 'dent'], ['gnawedCable']]);
  } finally { for (const k of Object.keys(spare)) delete MARK_LINES[k]; for (const k of names) THINGS[k].draw = keep[k]; }
});

// ---------- after, from, until ----------
{
  // a real flag with two follow-ups, its line rewritten for each case
  const f = FLAGS.find(x => CHAIN[x].then.length >= 2) || null;
  check('the bench has a line with two follow-ups to try these on', () => assert.ok(f, 'none yet'));
  if (f) {
    const keep = { ...MARK_LINES[f] }, [ev, at] = CHAIN[f].by[0], [one, two] = CHAIN[f].then;
    const answer = () => MK.markAnswer(ev, typeof at === 'number' ? { index: at } : { result: at });
    const as = spec => { for (const k of Object.keys(MARK_LINES[f])) delete MARK_LINES[f][k]; Object.assign(MARK_LINES[f], spec); };
    try {
      as({ thing: 'rat', at: 'racks', rack: 4, after: true });
      reset(); answer();
      check('`after`: nothing with the answer', () => assert.equal(MK.markOn(f), false));
      MK.markOpen(one);
      check('it stands when the follow-up opens', () => assert.equal(MK.markOn(f), true));
      MK.markClose(one);
      check('and stays when it closes: it has only begun', () => assert.equal(MK.markOn(f), true));
      reset(); setDay(1); setFlags({ [f]: 1 }); MK.MARKS.seen = [one];
      check('the day after, only if it keeps', () => assert.equal(MK.markOn(f), false));
      as({ thing: 'rat', at: 'racks', rack: 4, after: true, keeps: true });
      check('and with `keeps` it does', () => assert.equal(MK.markOn(f), true));
      MK.MARKS.seen = [];
      check('but not before the follow-up was played', () => assert.equal(MK.markOn(f), false));

      as({ thing: 'rat', at: 'racks', rack: 4, after: 'scene' });
      reset(); answer();
      check('`after: \'scene\'`: nothing with the answer either', () => assert.equal(MK.markOn(f), false));
      MK.markOpen(one);
      check('it stands while the follow-up is open', () => assert.equal(MK.markOn(f), true));
      MK.markClose(one);
      check('and goes with it: its answers decide what becomes of it', () => assert.equal(MK.markOn(f), false));
      reset(); setDay(1); setFlags({ [f]: 1 });
      check('nor is it there on a later morning', () => assert.equal(MK.markOn(f), false));

      as({ thing: 'rat', at: 'racks', rack: 4, from: 1 });
      reset(); answer();
      check('`from`: nothing on the day of the answer', () => assert.equal(MK.markOn(f), false));
      setDay(1); setFlags({ [f]: 1 });
      check('it stands from that morning on', () => assert.equal(MK.markOn(f), true));

      as({ thing: 'rat', at: 'racks', rack: 4, until: [two] });
      reset(); answer(); MK.markOpen(one); MK.markClose(one);
      check('`until`: another follow-up closing does not end it', () => assert.equal(MK.markOn(f), true));
      MK.markOpen(two); MK.markClose(two);
      check('the one it names does', () => assert.equal(MK.markOn(f), false));
      reset(); setDay(1); setFlags({ [f]: 1 }); MK.MARKS.seen = [one];
      check('and on a later morning the same', () => assert.equal(MK.markOn(f), true));
      MK.MARKS.seen = [one, two];
      check('and once that one was played too, it is gone', () => assert.equal(MK.markOn(f), false));

      as(keep); reset(); answer();
      check('a thing is told whether its follow-up has been played', () => {
        assert.equal(MK.marksOn().find(m => m.flag === f).followed, false);
        MK.markOpen(one); assert.equal(MK.marksOn().find(m => m.flag === f)?.followed ?? true, true);
      });
      reset(); setDay(1); setFlags({ [f]: 1 }); MK.MARKS.seen = [];
      check('and a new day forgets what opened yesterday', () => assert.deepEqual(MK.MARKS.opened, []));
    } finally { as(keep); reset(); }
  }
}

// ---------- the carton in the corridor ----------
// Nothing draws the copier's box from a line: it stands there from the first
// morning until somebody puts the machine together, in its own scene or in one
// that followed (week/calendar.js boxBuilt), and nobody sets up a stool at it
// or asks for a form after that
{
  const { boxBuilt } = await import('../../src/week/calendar.js');
  const { sq_kopierer_karton_draw: draw } = await import('../../src/render/traces/sq_kopierer_karton.js');
  const { XSCHED } = await import('../../src/traces/index.js');
  const CARDBOARD = '#c08a52', paintBox = () => { painted.length = 0; const items = []; draw.items(items, 0); for (const [, f] of items) f(); draw.back?.(0); return painted.map(r => r.col); };
  const cases = [
    ['sq_kopierer_karton', 1, 0, true], ['sq_kopierer_karton', 0, 0, false], ['sq_kopierer_karton', 2, 0, false],
    ['sq_kopierer_karton_2b', 2, 0, true], ['sq_kopierer_karton_2b', 0, 0, false],
    // told to have it done by the morning: the box stands until then
    ['sq_kopierer_karton_2b', 1, 0, false], ['sq_kopierer_karton_2b', 1, 1, true],
    ['sq_kopierer_karton_2c', 1, 0, true], ['sq_kopierer_karton_2c', 0, 0, false],
  ];
  check('the copier is out of its box after the answers that put it together, and at once', () => {
    const bad = [];
    for (const [id, k, ago, built] of cases) {
      assert.ok(answers(EVENTS[id]).includes(k), `${id} ${k}`);
      reset(); setDay(3); setFlags({ path_karton_kult: 1 }); setGiven([{ id, k, ago }]);
      if (boxBuilt() !== built) bad.push(`${id} ${k} ${ago} days ago: ${boxBuilt()}`);
      if (paintBox().includes(CARDBOARD) === built) bad.push(`${id} ${k} ${ago} days ago: the box drawn ${!built}`);
    }
    reset(); setDay(3); setFlags({ path_karton_aufbau: 2 });
    assert.ok(boxBuilt() && !paintBox().includes(CARDBOARD), 'by its flag on the days after');
    reset(); assert.ok(!boxBuilt() && paintBox().includes(CARDBOARD), 'a new week');
    assert.deepEqual(bad, []);
  });
  check('and what people do at the box is over with it', () => {
    const at = XSCHED.filter(x => /^path_karton_(kult|prozess)$/.test(x.flag));
    assert.ok(at.length >= 4, `${at.length}`);
    reset(); setGiven([{ id: 'sq_kopierer_karton_2c', k: 1, ago: 0 }]); assert.deepEqual(at.filter(x => !x.unless?.()).length, 0);
    reset(); assert.deepEqual(at.filter(x => x.unless()).length, 0);
  });
  reset(); setDay(0);
}

// ---------- a person's part, and what stays of it ----------
{
  const L = MARK_LINES, f = 'path_ext_loot', spec = L[f];
  reset(); MK.MARKS.live[f] = true;
  check('a person carries it on the day of the answer', () => assert.equal(MK.marksOn().find(m => m.flag === f)?.carries, 'extinguisher'));
  reset(); setDay(1); setFlags({ [f]: 1 });
  check('and the morning after, the line\'s `later` stands instead', () => {
    const m = MK.marksOn().find(x => x.flag === f);
    assert.deepEqual([m?.thing, m?.at, m?.carries], ['extinguisher', 'muellerSeat', undefined]);
  });
  const later = spec.later; delete spec.later;
  check('without `later` a person\'s part is over with the day', () => assert.equal(MK.markOn(f), false));
  spec.later = later;
  reset(); setDay(1); setFlags({ found_headphones_2: 1 });
  check('unless the line gives it days: the found headphones are worn the next day', () => assert.equal(MK.markOn('found_headphones_2'), true));
  reset(); MK.MARKS.live.found_headphones_2 = true; MK.MARKS.live.path_usv_ignore = true;
  check('a person wears one thing at a time', () => assert.equal(MK.marksOn().filter(m => m.who === 'mueller' && m.wears).length, 1));
}

// ---------- a room stays a room ----------
// four lines of their own on the server room's racks, to fill it past its limit
const SPARE = { _w1: { thing: 'tapeLump', at: 'racks', rack: 3 }, _w2: { thing: 'tapeLump', at: 'racks', rack: 5 }, _w3: { thing: 'dent', at: 'racks', rack: 6 }, _f1: { thing: 'rat', at: 'racks', rack: 1 }, _s1: { thing: 'slush', at: 'racks', rack: 1 } };
const withSpare = f => { Object.assign(MARK_LINES, SPARE); try { return f(); } finally { for (const k of Object.keys(SPARE)) delete MARK_LINES[k]; } };
const shown = () => shownThings().map(m => m.flag);
reset(); MK.MARKS.live.path_rat_feed = true; MK.MARKS.live.path_rack_zip = true;
check('a rat at a rack\'s foot and ties on its side are both there: another layer, another spot', () => assert.deepEqual(shown().sort(), ['path_rack_zip', 'path_rat_feed']));
check(`a room shows at most ${MK.ROOM_MARKS} things`, () => withSpare(() => {
  reset(); for (const k of ['_w1', '_w2', '_w3', '_f1']) MK.MARKS.live[k] = true;
  assert.equal(shown().length, MK.ROOM_MARKS);
}));
check('what the player has just done comes before what is older', () => withSpare(() => {
  reset(); setDay(3); setFlags({ _w1: 1, _w2: 2, _w3: 2 }); MK.MARKS.live._f1 = true;
  assert.deepEqual(shown(), ['_f1', '_w2', '_w3']);
}));
check('what stays for good is always there, over and above the room\'s three', () => withSpare(() => {
  reset(); setDay(3); setFlags({ _w1: 2, _w2: 2, _w3: 2, path_cable_fix: 1, path_raccoon_fight: 1 });
  const r = shown();
  assert.deepEqual([r.includes('path_cable_fix'), r.includes('path_raccoon_fight'), r.length], [true, true, MK.ROOM_MARKS + 2]);
}));
check('also when the room\'s three were there first', () => withSpare(() => {
  reset(); setDay(3); setFlags({ path_cable_fix: 1, path_raccoon_fight: 1 }); for (const k of ['_w1', '_w2', '_w3']) MK.MARKS.live[k] = true;
  assert.deepEqual(shown().sort(), ['_w1', '_w2', '_w3', 'path_cable_fix', 'path_raccoon_fight']);
}));
check('a thing needs every spot it takes: the slush runs out where the rat sits', () => withSpare(() => {
  reset(); MK.MARKS.live._f1 = true; MK.MARKS.live._s1 = true;
  assert.deepEqual(shown(), ['_f1']);
}));
check('and holds its spot against what is newer', () => withSpare(() => {
  reset(); setDay(3); setFlags({ path_cable_fix: 1, _w1: 2 }); SPARE._w1.rack = 1; const r = shown(); SPARE._w1.rack = 3;
  assert.deepEqual(r, ['path_cable_fix']);
}));
check('two things on one spot and layer: only the newer', () => withSpare(() => {
  reset(); setDay(3); setFlags({ path_cable_fix: 1 }); MK.MARKS.live._w1 = true;
  SPARE._w1.rack = 1; const r = shown(); SPARE._w1.rack = 3;
  assert.deepEqual(r, ['_w1']);
}));
// the gala's hall: whatever the evening's answers leave all stays, and fills
// the room's share for what earlier days left there
const GALA_LINES = Object.keys(MARK_DAYS).filter(f => MARK_DAYS[f].thing && MARK_DAYS[f].by.every(([id]) => id.startsWith('party_')));
check('every mess the evening leaves in the hall stands, however many, and the older give way', () => withSpare(() => {
  const hall = GALA_LINES.filter(f => anchorOf(MARK_DAYS[f]).floor === 'eg' && anchorOf(MARK_DAYS[f]).x < 300);
  assert.ok(hall.length > MK.ROOM_MARKS, `${hall.length} of the evening's lines in the hall`);
  const old = { _h1: { thing: 'tapeLump', at: 'counter', dx: -50 } };
  Object.assign(MARK_LINES, old);
  try {
    reset(); setDay(3); setFlags({ _h1: 1 });
    assert.deepEqual(shown(), ['_h1'], 'a line of two days ago in the hall');
    for (const f of hall) MK.MARKS.today[f] = 1100;
    const r = shown();
    assert.deepEqual(hall.filter(f => !r.includes(f)), [], 'left out');
    assert.ok(!r.includes('_h1'), 'the older line where the room is full');
  } finally { delete MARK_LINES._h1; reset(); }
}));
check('what stands in the way of the evening\'s set is cleared for it, and back the next morning', () => withSpare(() => {
  assert.deepEqual([...NOT_AT_GALA].filter(t => !THINGS[t]), [], 'no thing of that name');
  for (const f of ['digger', 'milk', 'parcelTower', 'muellerCarTwo']) {
    const l = MARK_DAYS[f]; assert.ok(NOT_AT_GALA.has(l.thing), `${f}: ${l.thing}`);
    reset(); setDay(4); MK.MARKS.today[f] = 600; const by = shownThings().some(m => m.thing === l.thing);
    GALA.on = true; const at = shownThings().some(m => m.thing === l.thing); GALA.on = false;
    assert.deepEqual([by, at], [true, false], f);
  }
  reset();
}));
// and clear of the evening's own furniture (art/gala.js): the tap and its
// glasses on the counter, the buffet, the bowl for management, the reception.
// The chocolate runs down the buffet's cloth, and that is all that may touch
const { galaItems } = await import('../../src/art/gala.js');
const { drawItem } = await import('../../src/art/furniture.js');
const RUNS_DOWN = { galaChoco: ['buffet'] };
check('what the evening leaves stands clear of the gala\'s furniture, but the chocolate on the buffet\'s cloth', () => {
  const bad = [], px = list => { const set = new Set(); for (const r of list) for (let x = Math.floor(r.x); x < r.x + r.w; x++) for (let y = Math.floor(r.y); y < r.y + r.h; y++) set.add(`${x}:${y}`); return set; };
  const furniture = galaItems().map(it => { painted.length = 0; drawItem(it); return { k: it.k, px: px(painted) }; });
  for (const f of GALA_LINES) {
    const l = MARK_DAYS[f], a = anchorOf(l);
    painted.length = 0; for (const t of [0, 0.37, 0.71]) THINGS[l.thing].draw(a.x, a.y, t, { live: true, age: 0, followed: false });
    const own = px(painted);
    for (const it of furniture) if ([...own].some(k => it.px.has(k)) && !RUNS_DOWN[f]?.includes(it.k)) bad.push(`${f} / ${it.k}`);
  }
  assert.ok(GALA_LINES.length >= 7 && furniture.length > 10, 'the bench sees what it holds them against');
  assert.deepEqual(bad, []);
});
check('a room\'s limit is its own: the rooms of other floors are not counted', () => withSpare(() => {
  reset(); setDay(1); setFlags({ path_ext_loot: 1 }); for (const k of ['_w1', '_w2', '_w3']) MK.MARKS.live[k] = true;
  assert.ok(shown().includes('path_ext_loot'));
}));

// ---------- what stands for days without a flag, and the house in another state ----------
const LONG = Object.keys(MARK_DAYS).filter(f => MARK_DAYS[f].days), BRIEF = Object.keys(MARK_DAYS).filter(f => (MARK_DAYS[f].thing || MARK_DAYS[f].wears) && !MARK_DAYS[f].days);
const keyOf = l => { const [id, k] = l.by[0]; return [id, k === '*' ? answers(EVENTS[id])[0] : k]; };
// a line that waits (`wait`), as if its minutes had passed since the answer
const waited = f => { const w = MARK_DAYS[f]?.wait; if (w && MK.MARKS.today[f] != null) MK.MARKS.today[f] = env.time - w; };
check('a day line with `days` stands on so many mornings after its answer, and no line without', () => {
  assert.ok(LONG.length > 10 && BRIEF.length > 10, `${LONG.length} for days, ${BRIEF.length} for the one`);
  const bad = [];
  for (const f of [...LONG, ...BRIEF]) {
    const l = MARK_DAYS[f], [id, k] = keyOf(l), last = l.days ?? 0;
    reset(); MK.markAnswer(id, asInfo(k)); waited(f); const today = MK.marksOn().find(m => m.flag === f);
    const later = [1, 2, 3, 4, 5].map(ago => { reset(); setGiven([{ id, k, ago }]); MK.markNewDay([id]); const m = MK.marksOn().find(q => q.flag === f); return m ? `${m.age}${m.live ? ' live' : ''}` : '-'; });
    // `from: 1`: the text has it come the next morning, so not on the answer's day
    if (l.from ? today : !today?.live || today.age !== 0) bad.push(`${f}: ${l.from ? 'there on the answer\'s day' : 'not there at once'}`);
    if (String(later) !== String([1, 2, 3, 4, 5].map(n => (n <= last ? `${n}` : '-')))) bad.push(`${f}: ${later}`);
  }
  reset(); assert.deepEqual(bad, []);
});
check('what its own scene plays stands there once that has closed, the rest from the answer on', () => {
  const bad = [];
  for (const f of [...LONG, ...BRIEF]) {
    const [id, k] = keyOf(MARK_DAYS[f]), on = () => MK.marksOn().some(m => m.flag === f);
    reset(); MK.markOpen(id); MK.markAnswer(id, asInfo(k)); waited(f); const open = on(); MK.markClose(id); const closed = on(); MK.markOpen('cof_x'); const next = on();
    const from = !!MARK_DAYS[f].from;
    if (String([open, closed, next]) !== String([!MARK_DAYS[f].closed && !from, !from, !from])) bad.push(`${f}: ${[open, closed, next]}`);
  }
  // a flag's line says so the same way: the cool pack after the shoulder has hit the door
  const own = FLAGS.filter(f => MARK_LINES[f].closed);
  for (const f of own) {
    const [id, k] = CHAIN[f].by[0], on = () => MK.marksOn().some(m => m.flag === f);
    reset(); MK.markOpen(id); MK.markAnswer(id, asInfo(k)); const open = on(); MK.markClose(id); if (open || !on()) bad.push(`${f}: ${[open, on()]}`);
  }
  reset(); assert.ok(own.length && Object.values(MARK_DAYS).filter(l => l.closed).length > 5); assert.deepEqual(bad, []);
});
check('another answer of the same event leaves it neither today nor tomorrow', () => {
  const f = LONG.find(q => MARK_DAYS[q].by.length === 1 && MARK_DAYS[q].by[0][1] !== '*'), [id, k] = keyOf(MARK_DAYS[f]), other = answers(EVENTS[id]).find(q => q !== k);
  reset(); MK.markAnswer(id, asInfo(other)); assert.equal(MK.dayAge(f), null);
  reset(); setGiven([{ id, k: other, ago: 1 }]); MK.markNewDay([id]); assert.equal(MK.dayAge(f), null); reset();
});
check('of what was answered today the last comes first, and the first gives way when the room is full', () => withSpare(() => {
  reset(); for (const [i, k] of ['_w2', '_w1', '_w3', '_f1'].entries()) { MK.MARKS.live[k] = true; MK.MARKS.nth[k] = i + 1; }
  assert.deepEqual(shown(), ['_f1', '_w3', '_w1']);
  // and the answers count themselves, the flag lines and the day lines in one row
  reset(); const [a, b] = [MARK_DAYS.cartons, MARK_DAYS.pigeons].map(keyOf), [ev, at] = CHAIN.path_rat_feed.by[0];
  MK.markAnswer(...[a[0], asInfo(a[1])]); MK.markAnswer(ev, asInfo(at)); MK.markAnswer(b[0], asInfo(b[1]));
  assert.ok(MK.MARKS.nth.cartons < MK.MARKS.nth.path_rat_feed && MK.MARKS.nth.path_rat_feed < MK.MARKS.nth.pigeons, JSON.stringify(MK.MARKS.nth));
  // a day taken up again has them in the same order, the next one has none
  const was = { ...MK.MARKS.nth }; MK.markNewDay([]); assert.deepEqual(MK.MARKS.nth, was);
  setGiven([]); MK.markNewDay([]); assert.deepEqual(MK.MARKS.nth, {}); reset();
}));
check('what a day\'s line leaves counts like the rest and gives way like the rest', () => withSpare(() => {
  reset(); MK.MARKS.today.cartons = 700; for (const [i, k] of ['cartons', '_w1', '_w2', '_w3'].entries()) { if (i) MK.MARKS.live[k] = true; MK.MARKS.nth[k] = i + 1; }
  assert.deepEqual(shown(), ['_w3', '_w2', '_w1']);
  MK.MARKS.nth.cartons = 9; const r = shown(); assert.ok(r.includes('cartons') && !r.includes('_w1'), String(r)); reset();
}));
check('a piece of the house in another state is no clutter: it is not counted', () => withSpare(() => {
  reset(); MK.MARKS.today.racksParty = 700; MK.MARKS.nth.racksParty = 9; for (const k of ['_w1', '_w2', '_w3']) MK.MARKS.live[k] = true;
  assert.deepEqual(shown().sort(), ['_w1', '_w2', '_w3', 'racksParty']); reset();
}));
check('what `gone` names is a piece the house knows, and the thing for it stands where the piece was', () => {
  const bad = [];
  for (const f of Object.keys(MARK_DAYS).concat(FLAGS)) {
    const l = MARK_DAYS[f] ?? MARK_LINES[f], g = THINGS[l.thing]?.gone; if (!g) continue;
    const a = anchorOf(l);
    for (const p of g.filter(q => q !== 'paper')) if (GONE_PIECES[p]?.floor !== a.floor) bad.push(`${f}: ${p}`);
    if (!THINGS[l.thing].swaps) bad.push(`${f}: gone and not \`swaps\``);
  }
  assert.deepEqual(bad, []);
});
check('with the racks gone goes what was on them, and what lies before them or hangs on another stays', () => withSpare(() => {
  reset(); MK.MARKS.today.racksSeized = 700; for (const k of ['_f1', '_w2', 'path_cable_fix']) MK.MARKS.live[k] = true;
  const r = shown(); assert.ok(r.includes('racksSeized') && r.includes('_w2') && !r.includes('_f1'), String(r));
  assert.deepEqual([...gonePieces()].sort(), ['rack1', 'rack2', 'rack3']);
  delete MK.MARKS.today.racksSeized; assert.ok(shown().includes('_f1')); assert.equal(gonePieces().size, 0); reset();
}));
const { SCENE } = await import('../../src/sim/scene.js');
check('a scene that plays at the piece has it back until it closes, and one elsewhere does not', () => {
  reset(); MK.MARKS.today.racksSeized = 700; MK.MARKS.today.printerGone = 700;
  const was = { id: SCENE.id, at: SCENE.at }, acts = hooks.actThings;
  try {
    hooks.actThings = () => [];
    Object.assign(SCENE, { id: 'srv_x', at: 'racks' }); assert.deepEqual([...gonePieces()].sort(), ['paper', 'printer']);
    SCENE.at = 'cooling'; assert.ok(!gonePieces().has('rack1'), 'gone again while the scene is open');
    Object.assign(SCENE, { id: 'sq_x', at: 'coffee' }); assert.equal(gonePieces().size, 5);
    hooks.actThings = f => (f === 'og2' ? [{ x: 410 }] : []); assert.ok(!gonePieces().has('printer') && gonePieces().has('rack1'), 'a thing of the scene at the printer');
    Object.assign(SCENE, { id: 'sq_y', at: 'coffee' }); hooks.actThings = f => (f === 'og2' ? [{ x: 600, gone: ['printer'] }] : []); delete MK.MARKS.today.printerGone;
    assert.ok(gonePieces().has('printer'), 'the scene that takes it away');
  } finally { Object.assign(SCENE, was); hooks.actThings = acts; reset(); }
});
const { drawFloorLive, houseLights } = await import('../../src/render/house.js');
const { drawLive, lightsNow } = await import('../../src/render/live.js');
const { pokeables } = await import('../../src/render/pokes.js');
check('nothing live is left where the piece was: no lamp, no light, nothing to poke', () => {
  reset();
  // a rack's lamps: two in each of its eight rows (its cables hang in some of them)
  const lamps = () => { painted.length = 0; drawFloorLive('ug', 1); return RACK_X.slice(0, 3).filter(x => [18, 21].every(dx => [73, 79, 85, 91, 97, 103, 109, 115].every(y => painted.some(r => r.x === x + dx && r.y === y && r.w === 1 && r.h === 1)))).length; };
  const printer = () => { painted.length = 0; drawLive(1); return painted.filter(r => r.x === 402 && r.y === 99 && r.w === 2).length; };
  const glow = list => list.filter(l => RACK_X.slice(0, 3).some(x => l.x === x + 13) && l.r === 24).length, wide = { y0: worldY('ug', 18), vh: 170 };
  const all = () => [lamps() > 0, printer() > 0, glow(houseLights(wide, 1)) > 0, lightsNow(1).some(l => l.x === 402), ['printer', 'rack1', 'rack2', 'rack3'].every(id => pokeables().some(p => p.id === id))];
  assert.deepEqual(all(), [true, true, true, true, true]);
  MK.MARKS.today.racksSeized = 700; MK.MARKS.today.printerGone = 700;
  assert.deepEqual(all(), [false, false, false, false, false]);
  assert.ok(!['printer', 'rack1', 'rack2', 'rack3'].some(id => pokeables().some(p => p.id === id)) && pokeables().some(p => p.id === 'rack4')); reset();
});
check('a monitor taken away takes its frame, its glow and the RAM on it along; a chair swapped is not drawn under the other', () => {
  reset();
  const d = { x: 690, y: 132 }, before = { pc: W.muellerPC, items: W.items };
  const all = () => {
    painted.length = 0; drawLive(1);
    return [painted.some(r => r.x === d.x + 13 && r.y === d.y - 34 && r.w === 20 && r.h === 16), painted.some(r => r.x === d.x + 13 && r.y === d.y - 38 && r.w === 9),
      painted.some(r => r.y === d.y - 11 && r.w === 11 && r.h === 3 && Math.abs(r.x - d.x) < 10), lightsNow(1).some(l => l.x === d.x + 23)];
  };
  W.muellerPC = true; W.items = { ...W.items, kevin_ram: 1 };
  assert.deepEqual(all(), [true, true, true, true]);
  MK.MARKS.today.noMonitor = 700; MK.MARKS.today.woodChair = 700;
  assert.deepEqual(all(), [false, false, false, false]);
  W.muellerPC = before.pc; W.items = before.items; reset();
});

// ---------- drawings that follow their line ----------
const paint = (thing, m) => { painted.length = 0; THINGS[thing].draw(600, 124, 0, { live: false, age: 1, followed: false, ...m }); return JSON.stringify(painted); };
check('the ketchup is red, then a crust, then as if the rack had bled', () => {
  const p = [paint('ketchup', { live: true, age: 0 }), paint('ketchup', { age: 1 }), paint('ketchup', { age: 2 })];
  assert.equal(new Set(p).size, 3);
});
check('Kevin\'s sign hangs at the fort once he has found it', () => assert.notEqual(paint('fort', { followed: true }), paint('fort', { followed: false })));
check('the marten\'s heap grows by the second morning', () => assert.notEqual(paint('nestPile', { age: 2 }), paint('nestPile', { age: 1 })));
check('every drawing that takes its line shows a difference in it', () => {
  const states = [{ live: true, age: 0 }, { age: 1 }, { age: 2 }, { age: 3 }, { followed: true }, ...[0, 1, 2].map(how => ({ followed: true, how }))];
  const bad = Object.keys(THINGS).filter(k => THINGS[k].draw.length >= 4 && new Set(states.map(m => paint(k, m))).size < 2);
  assert.deepEqual(bad, []);
});

// ---------- the morning's look ----------
// setDay counts from 0: day 1 is Tuesday, and a flag of Monday (1) is a night old
reset(); setDay(1); setFlags({ path_rat_feed: 1, path_cable_fix: 1, path_ext_loot: 1 });
check('the morning looks at what yesterday left, off the IT floor, first in the drawing\'s order', () => assert.equal(morningLook()?.flag, 'path_cable_fix'));
setFlags({ path_rat_feed: 1 });
check('framed at the middle of its rack', () => assert.equal(morningLook().x, anchorOf(MARK_LINES.path_rat_feed).x + 13));
setFlags({ path_rat_feed: 1, path_cable_fix: 1, path_red_taste: 1 });
check('with all of yesterday\'s things in the room in the picture', () => {
  const l = morningLook(), xs = ['path_cable_fix', 'path_rat_feed', 'path_red_taste'].map(f => anchorOf(MARK_LINES[f]).x + 13), half = 160 / l.lookZ;
  assert.ok(xs.every(x => Math.abs(x - l.x) <= half - 20), `${xs} from ${l.x} at ${l.lookZ}`);
});
setFlags({ path_rat_feed: 1 });
setDay(2); setFlags({ path_rat_feed: 1 });
check('not at what is older', () => assert.equal(morningLook(), null));
reset(); MK.MARKS.live.path_rat_feed = true;
check('nor at what the player has just done', () => assert.equal(morningLook(), null));
reset(); setDay(1); setFlags({ path_ext_loot: 1 });
check('nor at what stands on the IT floor', () => assert.equal(morningLook(), null));
{
  reset(); setDay(1); setFlags({ path_rat_feed: 1 });
  // the stage's scenes above left a cut half done: nothing between the camera and its look
  director.on = true; S.mode = 'life'; director.hold = 0; director.glanceIn = 0; fade.dir = 0; fade.v = 0; env.time = MORNING_LOOK.until - 30;
  director.idle(0.016);
  check('the camera goes there once the director is free, and once a day', () => {
    assert.deepEqual([MK.MARKS.looked, director.focus.startsWith('ug:')], [true, true]);
    assert.equal(morningLook(), null);
  });
  // each try from a camera at rest: the look before started a cut, and a
  // camera mid-cut refuses any look, which would pass these for the wrong reason
  reset(); setDay(1); setFlags({ path_rat_feed: 1 }); fade.dir = 0; director.hold = 3; director.idle(0.016);
  check('a scene holding the camera keeps it waiting', () => assert.equal(MK.MARKS.looked, false));
  fade.dir = 0; director.hold = 0; env.time = MORNING_LOOK.until + 1; director.idle(0.016);
  check(`and after ${MORNING_LOOK.until / 60}:00 it is no news any more`, () => assert.equal(MK.MARKS.looked, false));
  fade.dir = 0; director.hold = 0; env.time = MORNING_LOOK.until - 1; director.idle(0.016);
  check('the same camera at rest before then does look: the two above are the clock and the scene', () => assert.equal(MK.MARKS.looked, true));
  director.on = false; env.time = 450;
}

// ---------- people ----------
{
  const w = FLAGS.find(f => MARK_LINES[f].wears);
  MK.markNewDay([]); MK.MARKS.live[w] = true; stepFrame(1 / 60);
  check('the stage\'s frame dresses people by the lines', () => assert.equal(CH[MARK_LINES[w].who].wear, MARK_LINES[w].wears));
  MK.markNewDay([]); stepFrame(1 / 60);
}
const worn = FLAGS.find(f => MARK_LINES[f].wears), held = FLAGS.find(f => MARK_LINES[f].carries);
reset(); MK.MARKS.live[worn] = true; MK.MARKS.live[held] = true; stepMarks();
const wid = MARK_LINES[worn].who, hid = MARK_LINES[held].who;
check('who wears or carries something does so on every figure of theirs', () => {
  for (const c of [CH[wid], HOUSE[wid]].filter(Boolean)) assert.equal(c.wear, MARK_LINES[worn].wears);
  for (const c of [CH[hid], HOUSE[hid]].filter(Boolean)) assert.equal(c.carry, MARK_LINES[held].carries);
});
check('and nobody else', () => assert.deepEqual(Object.values(CH).filter(c => c.id !== wid && c.id !== hid && (c.wear || c.carry)).map(c => c.id), []));
reset(); stepMarks();
check('when the line goes, so does what it put on them', () => assert.deepEqual([CH[wid].wear, CH[hid].carry], [null, null]));
// wearing, carrying and waiting somewhere are three things: a line of one
// kind never takes the place of a line of another (render/marks.js keeps one
// of each a person has). Nobody has two kinds yet, so one is lent for it
{
  const w = FLAGS.find(f => MARK_LINES[f].waits), c = FLAGS.find(f => MARK_LINES[f].carries), lent = { ...MARK_LINES[c] };
  MARK_LINES[c].who = MARK_LINES[w].who;
  try {
    reset(); MK.MARKS.live[w] = true; MK.MARKS.live[c] = true;
    check('who waits somewhere can carry something too: neither line hides the other', () => assert.deepEqual(MK.marksOn().filter(m => m.who === MARK_LINES[w].who).map(m => m.flag).sort(), [w, c].sort()));
  } finally { Object.assign(MARK_LINES[c], lent); reset(); }
}

check('what is pressed to the body is held up there, standing, sitting and walking', () => {
  for (const sit of [false, true]) {
    const c = { ...CH.mueller, prop: 'mug', carry: 'coolpack', gestT: 0, pose: 'idle', path: [], sit };
    assert.deepEqual([armsFor(c, 0, false).front, armsFor(c, 0, true).front, armsFor(c, 0, true).prop], [PRESSED.coolpack.front, PRESSED.coolpack.front, 'coolpack']);
  }
});
check('what a line has somebody carry is in the hand over a routine\'s mug, standing and walking', () => {
  const c = { ...CH.mueller, prop: 'mug', carry: 'extinguisher', gestT: 0, pose: 'idle', path: [] };
  assert.deepEqual([heldBy(c), armsFor(c, 0, false).prop, armsFor(c, 0, true).prop], ['extinguisher', 'extinguisher', 'extinguisher']);
  c.carry = null;
  assert.deepEqual([heldBy(c), armsFor(c, 0, true).prop], ['mug', 'mug']);
});

// ---------- drawing ----------
// a line stood up as after its answer, an opening's thing by its scene, a
// day's line by its minute
const stand = f => MARK_SCENES[f] ? MK.markOpen(f) : MARK_DAYS[f] ? (MK.MARKS.today[f] = MARK_DAYS[f].wait ? env.time - MARK_DAYS[f].wait : 700) : show(f);
const specOf = f => MARK_LINES[f] || MARK_SCENES[f] || MARK_DAYS[f];
const STANDING = [...FLAGS.filter(f => MARK_LINES[f].thing), ...Object.keys(MARK_SCENES), ...Object.keys(MARK_DAYS).filter(f => MARK_DAYS[f].thing)];
// every part on its own floor, painting round its own place: a second thing
// once took the first's `dx` along and stood beside the boss's tank instead
// of in it, at 0 failures, because this looked at the first part alone
check('each thing is drawn on its own floor only, and paints where it stands', () => {
  const bad = [], floors = ['og2', 'ug', 'eg', 'og1', 'og3', 'og4', 'og5', 'roof'];
  for (const f of STANDING) {
    reset(); stand(f);
    const parts = [specOf(f), specOf(f).also].filter(Boolean).map(anchorOf);
    for (const fl of floors) if (markItems(fl, 0).length !== parts.filter(a => a.floor === fl).length) bad.push(`${f}: ${fl}`);
    for (const [i, a] of parts.entries()) {
      painted.length = 0;
      const items = markItems(a.floor, 0), mine = items[parts.slice(0, i).filter(b => b.floor === a.floor).length];
      if (!mine) continue;
      mine[1]();
      // by where the rects begin, and by area: one wide rect of water is one rect
      const near = painted.filter(p => Math.abs(p.x - a.x) < 140);
      const all = painted.reduce((n, r) => n + r.w * r.h, 0);
      const area = painted.reduce((n, r) => n + Math.max(0, Math.min(r.x + r.w, a.x + 140) - Math.max(r.x, a.x - 140)) * r.h, 0);
      if (!painted.length || near.length < painted.length * 0.9 || area < all * 0.9) bad.push(`${f}${i ? ' (also)' : ''}: ${painted.length} rects, ${near.length} near x ${a.x}, ${Math.round(area / all * 100)} % of the area`);
    }
  }
  reset();
  assert.deepEqual(bad, [], bad.join(' | '));
});

// the second thing's place, exactly: the check above allows a thing 140
// pixels round its place, and a `dx` carried over is a few dozen
check('a second thing stands at its own place, whatever the first one\'s', () => {
  const bad = [];
  for (const f of STANDING.filter(f => specOf(f).also)) {
    reset(); stand(f);
    const part = shownThings().find(m => m.part === 1 && m.flag === f), want = anchorOf(specOf(f).also);
    if (!part || part.a.floor !== want.floor || part.a.x !== want.x) bad.push(`${f}: ${part ? `${part.a.floor} ${part.a.x}` : 'not shown'}, not ${want.floor} ${want.x}`);
  }
  reset();
  assert.ok(STANDING.filter(f => specOf(f).also).length >= 2, 'the bench has lines with a second thing');
  assert.deepEqual(bad, []);
});
// what a trace draws as a scene drew it names a drawing of the scenes
const { SITE_THINGS } = await import('../../src/art/site.js'), { EFFECTS } = await import('../../src/art/effects.js');
check('what a trace borrows from the scenes\' drawings is there to borrow', () => {
  const src = fs.readFileSync(new URL('../../src/art/things.js', import.meta.url), 'utf8');
  const keys = [...src.matchAll(/asScript\('(\w+)'/g)].map(m => m[1]);
  assert.ok(keys.length);
  assert.deepEqual(keys.filter(k => typeof (SITE_THINGS[k] ?? EFFECTS[k]) !== 'function'), []);
});
// through the house's own drawing: a frame with the line paints more than one
// without; a tone of the skin paints as much, in other colours
const frame = (floor, x) => { setCam(x, worldY(floor, 100), 2.4, 2.5, true); render(0); painted.length = 0; render(0); return { n: painted.length, look: painted.map(r => `${r.x},${r.y},${r.w},${r.h},${r.col}`).join(';') }; };
const GIVES_WAY = new Set((await import('../../src/art/fixtures.js')).FIXTURE_LIST.flatMap(x => x.gives ?? []));
check('the house draws every thing on its floor, and what people wear and carry', () => {
  const bad = [];
  for (const f of [...FLAGS.filter(f => MARK_LINES[f].thing || MARK_LINES[f].wears || MARK_LINES[f].carries), ...Object.keys(MARK_SCENES), ...Object.keys(MARK_DAYS).filter(f => !MARK_DAYS[f].does)]) {
    const l = specOf(f), a = l.thing ? anchorOf(l) : null;
    reset(); stepMarks();
    // at 7:30 nobody is in yet: the person stands in the picture for the frame
    const c = l.who ? CH[l.who] : null, was = c?.visible;
    if (c) c.visible = true;
    const fl = a ? a.floor : 'og2', x = a ? a.x : c.x;
    // one that pulls the coffee machine's plug against a frame with the plug
    // out as well: the display going dark paints fewer, and is not the thing
    const plug = hooks.coffeeUnplugged;
    if (THINGS[l.thing]?.unplugs) hooks.coffeeUnplugged = () => true;
    const bare = frame(fl, x);
    hooks.coffeeUnplugged = plug;
    stand(f); stepMarks();
    const marked = frame(fl, x);
    if (c) c.visible = was;
    // a tone of the skin, or a thing drawn in place of a piece of furniture
    // or of a fixture that makes room for it, by the look
    if (TONES[l.wears] || THINGS[l.thing]?.replaces || GIVES_WAY.has(l.thing) ? marked.look === bare.look : marked.n <= bare.n) bad.push(`${f}: ${bare.n} -> ${marked.n}`);
  }
  reset(); stepMarks();
  assert.deepEqual(bad, [], bad.join(' | '));
});
// what is worn is painted ON the figure: a count of rects cannot tell, since
// a rect at NaN is a rect too (the stain needs the body's x and U from the
// figure; handed the head's alone it painted nowhere at 0 failures)
const { drawChar } = await import('../../src/art/figures.js');
const { GAITS } = await import('../../src/render/marks.js');
check('what a line has somebody wear is painted on them, standing and sitting', () => {
  const bad = [];
  for (const f of [...FLAGS.filter(f => MARK_LINES[f].wears), ...Object.keys(MARK_DAYS).filter(f => MARK_DAYS[f].wears)]) {
    const l = specOf(f), c = CH[l.who] || HOUSE[l.who];
    // a wear that is a gait of its own (render/marks.js GAITS names it as
    // itself) is drawn by the steps and the stoop, not painted on: the
    // gait checks further down hold it
    if (GAITS[l.wears] === l.wears) continue;
    if (!c) { bad.push(`${f}: no figure for ${l.who}`); continue; }
    const was = { visible: c.visible, wear: c.wear, sit: c.sit };
    for (const sit of [false, true]) {
      Object.assign(c, { visible: true, sit });
      const rects = wear => { c.wear = wear; painted.length = 0; drawChar(c, 0); return painted.map(r => `${r.x},${r.y},${r.w},${r.h},${r.col}`); };
      const bare = new Set(rects(null)), extra = rects(l.wears).filter(k => !bare.has(k)).map(k => k.split(',').slice(0, 4).map(Number));
      const off = extra.filter(([x, y, w, h]) => ![x, y, w, h].every(Number.isFinite) || x < c.x - 12 || x + w > c.x + 12 || y < c.y - 40 || y + h > c.y);
      if (!extra.length || off.length) bad.push(`${f}${sit ? ' sitting' : ''}: ${extra.length} rects, ${off.length} off the figure`);
    }
    Object.assign(c, was);
  }
  assert.deepEqual(bad, [], bad.join(' | '));
});
// what is worn in the legs: the morning after the run Müller walks in short
// steps (art/figures.js stiffFrame) and slower between scenes, never in one
{
  const { GAIT_PACE } = await import('../../src/sim/marked.js');
  const FIG = await import('../../src/art/figures.js'), { stiffFrame, walkFrame, STIFF_STEPS } = FIG;
  const { putStride } = await import('../../src/core/stride.js');
  const gaited = FLAGS.filter(f => GAIT_PACE[MARK_LINES[f].later?.wears]);
  check('a line\'s later form may be how somebody walks, and that is worn the morning after', () => {
    assert.ok(gaited.length, 'the bench has a line that leaves a gait');
    for (const f of gaited) {
      reset(); setDay(1); setFlags({ [f]: 1 }); stepMarks();
      const c = CH[MARK_LINES[f].who];
      assert.deepEqual([c.gait, c.pace], [MARK_LINES[f].later.wears, GAIT_PACE[MARK_LINES[f].later.wears]]);
    }
    reset(); stepMarks();
    assert.equal(Object.values(CH).some(c => c.gait || c.pace), false);
  });
  // a gait that steps like another (marked.js GAIT_OF): Chantal's wrapped
  // ankle has the stiff legs and a pace of its own, from her day's line
  check('a day\'s line can be how somebody walks: the limp steps stiff, at its own pace', () => {
    const limping = Object.keys(MARK_DAYS).filter(f => MARK_DAYS[f].wears === 'limp');
    assert.ok(limping.length, 'the bench has a day line that limps');
    for (const f of limping) {
      reset(); MK.MARKS.today[f] = 700; stepMarks();
      assert.deepEqual([CH[MARK_DAYS[f].who].gait, CH[MARK_DAYS[f].who].pace], ['stiff', GAIT_PACE.limp], f);
    }
  });
  // the bent back (sq_chair_2b, sq_fragile_drive_1): short steps, a pace of
  // its own and the head bowed forward, walking and standing, never sitting
  check('a bent back steps short, slower, with the head bowed, and sits as ever', () => {
    const { stepsStiff } = FIG;
    const bent = Object.keys(MARK_DAYS).filter(f => MARK_DAYS[f].wears === 'bent');
    assert.ok(bent.length, 'the bench has a day line that bends a back');
    for (const f of bent) {
      reset(); MK.MARKS.today[f] = 700; stepMarks();
      const c = CH[MARK_DAYS[f].who];
      assert.deepEqual([c.gait, c.pace, stepsStiff(c)], ['bent', GAIT_PACE.bent, true], f);
      // facing right, the head is the highest and the furthest forward
      const edge = (gait, sit) => { painted.length = 0; drawChar({ ...c, visible: true, sit, gait, wear: null, pose: 'idle', dir: 1 }, 0); return [painted.reduce((m, r) => Math.min(m, r.y), Infinity), painted.reduce((m, r) => Math.max(m, r.x + r.w), -Infinity)]; };
      const [[bt, bf], [ut, uf]] = [edge('bent', false), edge(null, false)];
      assert.ok(bt - ut >= 2 && bf - uf >= 2, `${f}: the head is not bowed (${bt - ut} down, ${bf - uf} forward)`);
      assert.deepEqual(edge('bent', true), edge(null, true), `${f}: the stoop is drawn sitting`);
    }
  });
  check('the stiff step keeps to the short frames, not the stride', () => {
    const c = { ...CH.mueller, path: [{ x: 0, y: 0 }] }, seen = new Set(), free = new Set();
    for (let n = 0; n < 64; n += 0.5) { putStride(c, n); seen.add(stiffFrame(c)); free.add(walkFrame(c)); }
    assert.ok([...seen].every(k => STIFF_STEPS.includes(k)) && seen.size > 2, [...seen].join());
    assert.notDeepEqual([...seen].sort(), [...free].sort());
  });
  check('and the pace slows the walk between scenes, not in one', () => {
    const src = ['../../src/sim/loop.js', '../../src/sim/offstage.js'].map(f => fs.readFileSync(new URL(f, import.meta.url), 'utf8'));
    assert.ok(src.every(t => /\.pace && !\w+\.act \? \w+\.pace : 1/.test(t)));
  });
}
check('and what a line leaves for the mornings after', () => {
  const bad = [];
  for (const f of FLAGS.filter(f => MARK_LINES[f].later?.thing)) {
    const a = anchorOf(MARK_LINES[f].later);
    reset(); stepMarks(); const bare = frame(a.floor, a.x);
    setDay(1); setFlags({ [f]: 1 }); stepMarks(); const marked = frame(a.floor, a.x);
    if (marked.n <= bare.n) bad.push(`${f}: ${bare.n} -> ${marked.n}`);
  }
  reset(); stepMarks();
  assert.deepEqual(bad, [], bad.join(' | '));
});

// the corner bench under the kitchen window is drawn where make-blocks.mjs
// says it stands, both pieces
const { KBENCH } = await import('../../src/sim/state.js');
const { BENCH_LOOK } = await import('../../src/art/furniture.js');
const { BLOCKS } = await import('../../src/sim/blocks.js');
check('the corner bench is drawn where it stands in the way, back and arm', () => {
  reset(); stepMarks(); painted.length = 0; setCam(240, worldY('og2', 110), 2.4, 2.5, true); render(0);
  const cushion = painted.filter(r => r.col === BENCH_LOOK.cushion);
  const found = KBENCH.map(b => BLOCKS.og2.find(k => k[0] === b.x && k[3] === b.y + 0.5)).map(k => k && cushion.some(r => r.x >= k[0] && r.x + r.w <= k[1]));
  assert.deepEqual(found, KBENCH.map(() => true));
});
// last, because it runs the house: the gag that brings the cake puts it down
// at the end of the table, facing it, and W.cake keeps that minute
const { update } = await import('../../src/sim/loop.js');
check('Gabi puts her cake down at the table, facing it, and the cake keeps the minute', () => {
  const cake = GAGS.find(g => g.id === 'cake');
  reset(); W.cake = 0; env.time = 860; env.paused = false; CH.gabi.off = true;
  cake.f();
  for (let i = 0; i < 20000 && !W.cake; i++) update(0.05);
  const g = CH.gabi;
  // the clock stands here (the stage holds it for the game), so the minute is 860
  assert.deepEqual([W.cake, g.dir, Math.round(g.x), Math.round(g.y)], [env.time, -1, PLACES.ktable.x, PLACES.ktable.y]);
});

// srv_marder_4, answer 0: 'Falle in die Lüftung, Zwieback rein, Gitter zu.
// Der geht heute Abend rein' - the scene shuts the grille on the empty cage,
// and the day line goes on with it where the scene drew it
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { VENT } = await import('../../src/staging/server-things.js');
check('the marten trap stands behind the grille where its scene shut it, empty, until the evening', () => {
  const line = MARK_DAYS.ventTrap, v = VENT(), a = MK.anchorOf(line);
  assert.deepEqual([line.by, line.closed, line.days, a.floor, a.x], [[['srv_marder_4', 0]], true, undefined, v.floor, v.x]);
  const shut = STAGE_ACTS.srv_marder_4.after[0].things.filter(th => th.k === 'vent' && !th.lasts);
  assert.deepEqual(shut.map(th => [th.x, th.y, !!th.trap]), [[v.x, v.y, true]], 'the scene ends on the trap behind the grille');
  // what the line draws is the scene's own vent, at the scene's height
  assert.ok(String(THINGS.ventTrap.draw).includes(`y: ${v.y}, trap: true`), String(THINGS.ventTrap.draw));
});


// ---------- the lines kept for a frame (core/frame.js) ----------
console.log('\nThe lines kept for a frame');
const { framed } = await import('../../src/core/frame.js');
const { recount } = await import('../../src/week/calendar.js');
{
  // a line with a thing that its answer starts and its follow-up's close ends
  const plain = Object.keys(MARK_LINES).find(f => { const l = MARK_LINES[f], c = CHAIN[f]; return l.thing && !l.after && !l.from && !l.keeps && !l.fate && !l.days && c?.by?.length && c.then?.length; });
  const [ev, k] = CHAIN[plain].by[0], follow = CHAIN[plain].then[0];
  const opening = Object.keys(MARK_SCENES).find(id => !MARK_LINES[id]);
  const later = Object.keys(MARK_DAYS).find(n => { const d = MARK_DAYS[n]; return d.days >= 1 && !d.does && !d.from && !d.wait && d.by[0][1] !== '*'; });
  const stands = () => { reset(); setDay(1); MK.markAnswer(ev, { result: k }); };
  const WRITES = {
    markAnswer: [() => { reset(); setDay(1); }, () => MK.markAnswer(ev, { result: k })],
    markOpen: [stands, () => MK.markOpen(opening)],
    markClose: [stands, () => MK.markClose(follow)],
    // the new day knows the follow-up as played, so the morning's line is over
    markNewDay: [() => { reset(); setDay(1); setFlags({ [plain]: 1 }); }, () => MK.markNewDay([follow])],
    setGiven: [() => { reset(); setDay(1); }, () => setGiven([{ id: MARK_DAYS[later].by[0][0], k: MARK_DAYS[later].by[0][1], ago: 1 }])],
    setFlags: [() => { reset(); setDay(1); }, () => setFlags({ [plain]: 1 })],
    recount: [() => { reset(); setDay(1); setFlags({ [plain]: 1 }); }, () => { setDay(4 + 3); recount(); }],
    freshen: [stands, () => { freshState.dirty = true; freshen(); }],
  };
  const json = () => JSON.stringify(MK.marksOn());
  check('a frame keeps its answer: asked twice, it is the same list', () => {
    stands();
    framed(() => assert.equal(MK.marksOn(), MK.marksOn()));
    assert.notEqual(MK.marksOn(), MK.marksOn(), 'kept outside a frame too');
  });
  for (const [name, [before, write]] of Object.entries(WRITES)) check(`inside a frame, ${name} is seen at once`, () => {
    before();
    const [was, now] = framed(() => { const a = json(); write(); return [a, json()]; });
    assert.notEqual(was, now, `${name} changes nothing here: the check sees nothing`);
    assert.equal(now, json(), `${name}: the frame kept what stood before it`);
  });
  check('inside a frame, the clock moving on is seen at once', () => {
    // a day's line that comes some minutes after its answer
    const name = Object.keys(MARK_DAYS).find(n => { const d = MARK_DAYS[n]; return d.wait && !d.does && !d.from; }), d = MARK_DAYS[name];
    const [id, k] = d.by[0], was = env.time;
    reset(); setDay(1); env.time = 600; MK.markAnswer(id, { result: k === '*' ? 0 : k });
    try {
      const [before, after] = framed(() => { const a = json(); env.time = 600 + d.wait; return [a, json()]; });
      assert.notEqual(before, after, `${name} stands before its minutes: the check sees nothing`);
      assert.equal(after, json(), 'the frame kept what stood before the clock moved');
    } finally { env.time = was; }
  });
  check('outside a frame a hand-written state is seen at once', () => {
    stands();
    const a = json(); MK.MARKS.ended[plain] = true;
    assert.notEqual(a, json());
  });
  reset();
}

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
