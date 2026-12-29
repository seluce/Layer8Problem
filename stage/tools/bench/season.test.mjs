// The time of the year (src/sim/season.js, src/sim/leaves.js, src/sim/fans.js,
// src/render/season.js, src/lives/leaves.js), through the game's own entry:
// what the trees wear and that the texts go first, what lies on the car park,
// Egon's heap and the three things that become of it, the fans of the summer,
// and what all of it costs a picture.
// node tools/bench/season.test.mjs   (exit code 1 on a failure)
// The followed days are parts, each a process of its own (parts.mjs);
// --tables plays none of them.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { partsOf } from './parts.mjs';

let a = +(process.env.DICE ?? 9) >>> 0, draws = 0;   // DICE=<n> plays it with other dice
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const made = [];
const el = () => {
  const e = { width: 640, height: 360, clientWidth: 640, style: {}, calls: { rect: 0, clear: 0, image: 0, put: 0 }, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, appendChild: noop };
  const ctx = fakeContext({ fillRect: () => { e.calls.rect++; }, clearRect: () => { e.calls.clear++; }, drawImage: () => { e.calls.image++; }, putImageData: () => { e.calls.put++; } });
  ctx.canvas = e; e.getContext = () => ctx; made.push(e);
  return e;
};
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const { W, env } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { GALA } = await import('../../src/sim/gala.js');
const Wx = await import('../../src/sim/weather.js');
const Y = await import('../../src/sim/season.js');
const L = await import('../../src/sim/leaves.js');
const F = await import('../../src/sim/fans.js');
const R = await import('../../src/render/season.js');
const T = await import('../../src/art/trees.js');
const A = await import('../../src/art/leaves.js');
const K = await import('../../src/render/pokes.js');
const { manToday, onCourse, snowLies } = await import('../../src/sim/snow.js');
const { MOMENTS } = await import('../../src/sim/moments.js');
const { golfCarOut } = await import('../../src/sim/golfclub.js');
const { DOORSTEP } = await import('../../src/sim/tracks.js');
const { X_RIGHT } = await import('../../src/sim/places.js');
const { hooks } = await import('../../src/core/hooks.js');
const { freshState } = await import('../../src/core/fresh.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { doingOf, tickLives } = await import('../../src/sim/lives.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { STAGING } = await import('../../src/staging/index.js');
const { thingBlocks } = await import('../../src/render/marks.js');
const { THINGS } = await import('../../src/art/things.js');
const { drawInto } = await import('../../src/art/sprites.js');
const E = await import('../../src/embed.js');
const stage = await import('../../src/stage.js');
const { LEAVES, HEAP } = L, { FANS } = F, { WEATHER } = Wx;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const { part, playParts } = partsOf(import.meta.url, { reset: () => { failures = 0; }, mount: () => { E.mountStage(el()); E.playStage(true); } });

const start = (month, o = {}) => { freshState.dirty = true; return E.gameStage.startDay({ dayIndex: 1, answers: [], storyFlags: {}, seen: [], mood: null, run: 1, month, ...o }); };
/** The first dry day of a run on which the heap ends that way. */
const dayOf = (fate, { month = 10, dayIndex = null, from = 1 } = {}) => {
  for (let run = from; run < from + 900; run++) for (const d of dayIndex ? [dayIndex] : [1, 2, 4, 5]) { start(month, { run, dayIndex: d }); if (WEATHER.now !== 'rain' && L.heapDay() && L.fateOf() === fate) return { run, dayIndex: d }; }
  throw new Error(`no dry day of ${fate}`);
};
const go = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { stepFrame(0.05); tickLives(0.05); each(); } };
const till = (m, each, by = 4) => { while (env.time < m) { stage.advance(Math.min(by, m - env.time)); go(3.5 * by, each); } };
const morning = (month, o, each) => { start(month, o); E.arriveStage(); go(22, each); E.stageClockIn(480, o?.mood ?? null); go(14, each); };
/** The clock alone, for what only reads the clock. */
const clockTo = m => { while (env.time < m) { env.time = Math.min(m, env.time + 1); L.stepLeaves(); F.stepFans(); } };
const inScene = (o, f) => { Object.assign(SCENE, o); try { f(); } finally { Object.assign(SCENE, { id: null, at: null, floor: null }); } };
const MONTHS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], FLOORS = ['roof', 'og5', 'og3', 'og2', 'og1', 'eg', 'ug'];

const tables = !process.argv.some(x => x.startsWith('--part='));
if (tables) {
  E.mountStage(el()); E.playStage(true);
  // ---------- which time of the year ----------
  console.log('\nThe time of the year');
  check('only if the game says which month it is: else no tree, no leaf, no fan', () => {
    start(undefined); assert.deepEqual([Y.treeLook(), Y.monthNow(), Y.seasonKey(), L.litter(), F.fansStand(), L.heapDay()], [null, null, '', null, false, false]);
    clockTo(900); assert.deepEqual([LEAVES.round, LEAVES.heap, ...FLOORS.flatMap(f => [...R.leafItems(f, [], 1), ...R.fanItems(f, 1)])], [0, 0]);
    inScene({ id: 'sq_window_1' }, () => assert.deepEqual([Y.treeLook(), Y.monthNow()], [null, null], 'a scene brings trees where there are none'));
    start(10); assert.equal(Y.treeLook(), 'gold'); start(undefined); assert.equal(Y.treeLook(), null, 'the next day still has October');
  });
  check('bare, in bud, in blossom, green, gold and bare again, and each of them is painted', () => {
    assert.deepEqual(MONTHS.map(m => { start(m); return Y.treeLook(); }), ['bare', 'bare', 'buds', 'blossom', 'fresh', 'green', 'green', 'green', 'turning', 'gold', 'last', 'bare']);
    const pics = new Set();
    for (const look of Y.LOOKS) { const px = []; T.paintTrees((x, y, w, h, c) => { assert.ok(w > 0 && h > 0 && y >= T.TREE_AIR.top - 1 && y + h <= T.TREE_AIR.foot + 1, `${look}: ${y} ${h}`); px.push([x, y, w, h, c]); }, look, 'day', { sky: 'clear', dark: 0, snow: 0 }); assert.ok(px.length > 60, look); pics.add(JSON.stringify(px)); }
    assert.equal(pics.size, Y.LOOKS.length); assert.equal(new Set(MONTHS.map(m => { start(m); return Y.seasonKey(); })).size, 12);
  });
  check('the morning\'s "Mitte November" is November in every month', () => { for (const m of MONTHS) { start(m, { mood: 'mood_normal_46' }); assert.deepEqual([Y.monthOfDay(), Y.treeLook(), F.fansStand()], [11, 'last', false], `month ${m}`); } });
  check('a scene that names its month has it while it stands, and then the day goes on', () => {
    start(1); for (const [id, month] of Object.entries(Y.SCENE_MONTH)) { inScene({ id }, () => assert.equal(Y.treeLook(), Y.YEAR[month - 1], id)); assert.equal(Y.treeLook(), 'bare'); }
  });
  check('28 degrees in a text, and nothing is bare; nor on the evening of the summer party', () => {
    start(11); WEATHER.warm = true; assert.deepEqual([Y.treeLook(), L.litter()], ['green', null]); WEATHER.warm = false; assert.equal(Y.treeLook(), 'last');
    GALA.on = true; try { assert.deepEqual([Y.treeLook(), L.litter(), R.leafItems('eg', [], 1).length], ['green', null, 0]); start(7); GALA.on = true; assert.equal(FLOORS.flatMap(f => R.fanItems(f, 1)).length, 0); } finally { GALA.on = false; }
  });

  // ---------- against the texts ----------
  console.log('\nAgainst the texts');
  const staged = Object.assign({}, ...Object.values(STAGING)), text = {};
  for (const lang of ['de', 'en']) {
    const dir = new URL(`../../../src/data/${lang}/`, import.meta.url), all = (text[lang] = {}), met = new Set();
    const walk = o => { if (!o || typeof o !== 'object' || met.has(o)) return; met.add(o); if (typeof o.id === 'string' && typeof o.text === 'string') all[o.id] ??= o.text.replace(/<[^>]+>/g, ''); for (const v of Object.values(o)) walk(v); };
    for (const f of readdirSync(dir)) if (f.endsWith('.js')) walk({ ...await import(new URL(f, dir)) });
  }
  const NAMES = { de: ['januar', 'februar', 'märz', 'april', 'mai', 'juni', 'juli|hochsommer', 'august', 'september', 'oktober', 'november', 'dezember'], en: ['january', 'february', 'march', 'april', 'may', 'june', 'july|midsummer|height of summer|high summer', 'august', 'september', 'october', 'november', 'december'] };
  const SAYS = { de: n => new RegExp(`\\b(es ist|wir haben)( (mitte|anfang|ende))? (${n})\\b|^(mitte|anfang|ende) (${n})\\b`, 'im'), en: n => new RegExp(`\\bit is (the )?((middle|start|end) of )?(${n})\\b|^(mid|early|late)[ -](${n})\\b`, 'im') };
  check('every text that says which month it is has it out there too, in both trees', () => {
    for (const lang of ['de', 'en']) {
      const said = ids => Object.fromEntries(ids.flatMap(id => { const m = NAMES[lang].findIndex(n => SAYS[lang](n).test(text[lang][id] ?? '')); return m < 0 ? [] : [[id, m + 1]]; }));
      assert.deepEqual(said(Object.keys(staged)), Object.fromEntries(Object.keys(staged).filter(id => Y.SCENE_MONTH[id]).map(id => [id, Y.SCENE_MONTH[id]])), lang);
      assert.deepEqual(said(Object.keys(text[lang]).filter(id => id.startsWith('mood_'))), Y.MOOD_MONTH, lang);
    }
  });
  check('and where a scene says it is summer, no snow lies', () => { for (const [id, m] of Object.entries(Y.SCENE_MONTH)) assert.equal(staged[id].weather, m > 4 && m < 10 ? 'warm' : staged[id].weather, id); });
  // cold in a server room, in a drink or in somebody's voice: read, and no matter to a fan
  const COLD_ELSEWHERE = ['boss_frost', 'call_climate_emergency', 'cof_kevin_hack_2a', 'cof_egon_fix_2a', 'cof_descale_absurd_1', 'lunch_rooftop', 'party_outside_1', 'party_outside_5', 'rep_egon_story_2a', 'rep_markus_nemesis_2c', 'rep_chantal_bad_1', 'srv_cold_1', 'srv_label_fail', 'sq_fire_2c', 'sq_wrong_delivery_2b', 'sq_smoke_2b', 'cof_spill_1', 'lunch_microwave_queue', 'party_lounge_3', 'call_fbi_1', 'sq_manual_read_1', 'srv_puppe_2', 'srv_chor_2c'];
  const COLD = /\bfrier|\bfröst|\bkalt|\beiskalte[rn]? wind|heizlüfter|winterjacke|atem sieht|\b(?:1?\d|zwei|sechs|acht|zehn) grad\b|zieht es/i, COLD_MOOD = /klimaanlage|\bkalt|fröst|frier|heizung/i;
  // cold sweat, a cold chair, cold smoke; a train heated to forty degrees; the server room
  const NOT_COLD = ['mood_radar_1', 'mood_lazy_10', 'mood_normal_20', 'mood_normal_47', 'mood_bonus_3'];
  check('every scene that has it cold in the house turns the fans off, and so does a morning', () => {
    const said = Object.keys(staged).filter(id => COLD.test(text.de[id] ?? ''));
    assert.deepEqual(said.filter(id => !F.COLD_SCENES.includes(id) && !COLD_ELSEWHERE.includes(id)), [], 'read these: is it cold in the offices?');
    assert.deepEqual(F.COLD_SCENES.filter(id => !staged[id] || !text.de[id] || !text.en[id]), []); assert.deepEqual(F.COLD_MOODS.filter(id => !text.de[id] || !text.en[id]), []);
    assert.deepEqual(Object.keys(text.de).filter(id => id.startsWith('mood_') && COLD_MOOD.test(text.de[id]) && !NOT_COLD.includes(id)).sort(), [...F.COLD_MOODS].sort());
  });

  // ---------- what lies there ----------
  console.log('\nWhat the trees let fall');
  check('petals in April, leaves from September to November, nothing else', () => {
    assert.deepEqual(MONTHS.map(m => { start(m); clockTo(720); return L.litter()?.kind ?? null; }), [null, null, null, 'petals', null, null, null, null, 'leaves', 'leaves', 'leaves', null]);
  });
  check('it gets more through the day without a jump, and a day taken up at two has what it had at two', () => {
    for (const [m, [, points]] of Object.entries(L.LITTER)) { start(+m); let last = L.litter(420).n; for (let t = 420; t < 1100; t++) { const { n } = L.litter(t); assert.ok(n >= last && n - last <= L.LEAF_STEP && n <= L.MOST_LEAVES, `${m} at ${t}: ${last} to ${n}`); last = n; } assert.ok(last <= onCourse(points, 1100) + L.LEAF_STEP); }
    const hit = dayOf('wind'); clockTo(840); const one = JSON.stringify([L.litter(), LEAVES.heap, LEAVES.round, LEAVES.burst?.by]); start(10, hit); env.time = 840; L.stepLeaves(); L.stepLeaves(); assert.equal(JSON.stringify([L.litter(), LEAVES.heap, LEAVES.round, LEAVES.burst?.by]), one);
  });
  check('they lie on the car park, by the wall and about the pillars most of all, and never in one', () => {
    start(10); const l = R.spotsToday(); assert.equal(l.length, L.MOST_LEAVES);
    assert.deepEqual(l.filter(q => q.x <= DOORSTEP || q.x >= X_RIGHT || q.y < 112 || q.y > 185), []); assert.deepEqual(l.filter(q => q.y < 122 && ((q.x >= 595 && q.x < 608) || (q.x >= 755 && q.x < 768))), []);
    const near = l.filter(q => q.y < 122).length / l.length; assert.ok(near > 0.3 && near < 0.62, `${near.toFixed(2)} at the wall`);
    const one = JSON.stringify(l); start(4, { run: 2 }); assert.notEqual(JSON.stringify(R.spotsToday()), one); start(11); assert.equal(JSON.stringify(R.spotsToday()), one);
  });
  check('under snow there is nothing of it to be seen', () => { start(10); clockTo(700); assert.ok(L.litter()); Wx.weatherSays('snow'); stepFrame(0.05); if (snowLies()) assert.equal(L.litter(), null); });
  check('no day has both the heap and the snowman (tools/bench/lives.test.mjs lets the two share an hour)', () => {
    let man = 0, heap = 0;
    for (const m of MONTHS) for (let run = 1; run <= 40; run++) for (const mood of [null, 'mood_normal_46']) for (const says of [null, 'snow']) {
      start(m, { run, mood }); if (says) { Wx.weatherSays(says); stepFrame(0.05); }
      if (manToday()) man++; if (L.heapDay()) heap++; assert.ok(!(manToday() && L.heapDay()), `month ${m}, run ${run}`);
    }
    assert.ok(man > 20 && heap > 20, `${man} and ${heap}`);
  });
  check('those on their way down come out of a crown and land where they may, on this side or behind the wall', () => {
    let far = 0, n = 0;
    for (let j = 0; j < 24; j++) for (let t = 0; t < 60; t += 0.7) { const q = R.falling(j, t); n++; if (q.behind) far++; assert.ok(q.y >= 40 && q.y <= q.land && q.land <= (q.behind ? 110 : 178), `${j} at ${t}: ${q.y} of ${q.land}`); assert.ok(q.x > 430 && q.x < 912, `${q.x}`); }
    assert.ok(far / n > 0.2 && far / n < 0.5, `${far / n}`);
  });
  check('one of them lands on the boss on a morning in three, and is gone by lunch', () => {
    let some = 0; for (let run = 1; run <= 300; run++) { start(10, { run }); if (L.leafOn('wichtig')) some++; } assert.ok(some > 70 && some < 130, `${some} of 300`);
    for (let run = 1; run < 30; run++) { start(6, { run }); assert.equal(L.leafOn('wichtig'), false); start(10, { run }); clockTo(750); assert.equal(L.leafOn('wichtig'), false); }
  });

  // ---------- the heap ----------
  console.log('\nThe heap');
  check('in October and November, when it is dry and nobody\'s car stands there', () => {
    for (const m of MONTHS) for (let run = 1; run < 25; run++) { start(m, { run }); assert.equal(L.heapDay(), [10, 11].includes(m) && WEATHER.now !== 'rain', `month ${m}, run ${run}`); assert.equal(L.toSweep(), L.heapDay()); }
    const hit = dayOf('wind'); start(10, { ...hit, answers: [{ id: 'call_diskret_3', k: 1, ago: 1 }] }); assert.ok(hooks.placeTwoTaken()); assert.equal(L.heapDay(), false); clockTo(760); assert.deepEqual([LEAVES.round, R.heapShown()], [0, false]);
  });
  check('unseen it lies there by twenty to twelve, is scattered by ten to two and swept up once more, not twice', () => {
    for (const fate of L.FATES) {
      dayOf(fate); clockTo(HEAP.done - 1); assert.deepEqual([LEAVES.round, LEAVES.heap], [0, 0]); clockTo(HEAP.done); assert.deepEqual([LEAVES.round, LEAVES.heap], [1, 1], fate);
      clockTo(HEAP.over - 1); assert.equal(LEAVES.burst, null); clockTo(HEAP.over); assert.deepEqual([LEAVES.heap, LEAVES.burst.by, L.toSweepAgain()], [0, fate, true]);
      clockTo(HEAP.twice); assert.deepEqual([LEAVES.round, LEAVES.heap, LEAVES.burst, L.toSweepAgain(), L.toSweep()], [2, 1, null, false, false]); clockTo(1020); assert.deepEqual([LEAVES.round, LEAVES.heap], [2, 1], fate);
      L.burst('golf'); assert.equal(L.toSweepAgain(), false, 'a third time'); clockTo(1060); assert.deepEqual([LEAVES.round, LEAVES.heap], [2, 0]);
    }
  });
  check('Lena, the cat and the wind have it in turn, read off the day without a die', () => {
    const n = {}, before = draws; for (let run = 1; run <= 1000; run++) { WEATHER.run = run; const f = L.fateOf(); n[f] = (n[f] ?? 0) + 1; assert.ok(L.fateFrom() >= HEAP.from && L.fateFrom() < HEAP.over - 20); }
    assert.ok(Math.abs(n.lena - 400) < 70 && Math.abs(n.cat - 300) < 70 && Math.abs(n.wind - 300) < 70, JSON.stringify(n)); assert.equal(draws, before);
  });
  check('people walk round it, and it steps aside for a scene at its place', () => {
    dayOf('wind'); const over = () => thingBlocks('eg').some(([x0, x1, y0, y1]) => x0 < HEAP.x && x1 > HEAP.x && y0 < HEAP.y && y1 >= HEAP.y);
    assert.equal(over(), false); clockTo(HEAP.done); assert.equal(over(), true); assert.ok(R.heapShown());
    inScene({ id: 'x', at: 'parkingTwo', floor: 'eg' }, () => { assert.equal(R.heapShown(), false); assert.equal(over(), false); }); assert.equal(over(), true);
  });
  check('what the broom has passed is clean, on either side, and only of what had fallen by then', () => {
    dayOf('wind'); clockTo(560); const y = HEAP.lane, n = L.litter().n;
    assert.equal(R.sweptAt(600, y, 0), false); L.sweptTo('west', 650); assert.deepEqual([R.sweptAt(600, y, 0), R.sweptAt(660, y, 0), R.sweptAt(840, y, 0), R.sweptAt(600, 118, 0), R.sweptAt(600, y, n)], [true, false, false, false, false]);
    assert.ok(LEAVES.heap > 0.2 && LEAVES.heap < 0.5 && LEAVES.round === 0, `${LEAVES.heap}`); L.sweptTo('west', HEAP.west[1]); assert.equal(LEAVES.round, 0); L.sweptTo('east', 820); assert.equal(R.sweptAt(840, y, 0), true); L.sweptTo('east', HEAP.east[1]);
    assert.deepEqual([LEAVES.round, LEAVES.heap], [1, 1]); L.sweptTo('west', 600); assert.deepEqual([LEAVES.round, LEAVES.heap], [1, 1], 'swept to pieces'); assert.equal(R.sweptAt(600, y, 0), true);
  });
  check('scattered, it lies on the asphalt, and farther off the harder it was hit', () => {
    const far = {}; for (const by of ['lena', 'cat', 'wind', 'golf']) { const l = Array.from({ length: R.SCATTER }, (_, i) => R.scatterAt(i, by)); assert.deepEqual(l.filter(q => q.x < DOORSTEP || q.x > X_RIGHT || q.y < 118 || q.y > 184), [], by); far[by] = l.reduce((s, q) => s + Math.abs(q.x - HEAP.x), 0) / l.length; }
    assert.ok(far.cat < far.lena && far.lena < far.wind, JSON.stringify(far));
  });
  check('the wind and the cat only for somebody who looks: in a frame, not in a scene, and never two cats', () => {
    dayOf('wind'); clockTo(HEAP.from + 70); L.tickLeaves(0.05, true); assert.equal(LEAVES.gust, null); L.tickLeaves(0.05, false); assert.ok(LEAVES.gust); for (let i = 0; i < 100; i++) L.tickLeaves(0.05, false); assert.deepEqual([LEAVES.gust, LEAVES.burst.by, LEAVES.heap], [null, 'wind', 0]);
    dayOf('cat'); clockTo(HEAP.from + 70); L.tickLeaves(0.05, false); assert.ok(L.catInLeaves()); for (const id of ['cat', 'cat_in']) { const { ok } = MOMENTS.find(m => m.id === id), c = LEAVES.cat; if (id === 'cat_in') WEATHER.now = 'rain'; assert.equal(ok(), false, id); LEAVES.cat = null; assert.equal(ok(), true, `${id} without her in it`); LEAVES.cat = c; WEATHER.now = 'clear'; }
    clockTo(HEAP.over + 5); assert.equal(LEAVES.burst, null, 'scattered under her'); for (let i = 0; i < 20 * 26; i++) L.tickLeaves(0.05, false); assert.deepEqual([L.catInLeaves(), LEAVES.burst.by], [false, 'cat']);
    dayOf('cat'); clockTo(HEAP.from + 70); L.tickLeaves(0.05, false); L.tickLeaves(0.05, true); assert.deepEqual([L.catInLeaves(), LEAVES.burst.by], [false, 'cat'], 'a scene opens with her in it');
  });

  // ---------- the fans ----------
  console.log('\nThe fans');
  const fansNow = () => FLOORS.flatMap(f => R.fanItems(f, 1).map(() => f));
  check('from June to August, one each for the IT, marketing and the boss, and by day they turn', () => {
    for (const m of MONTHS) { start(m, { run: 3, mood: 'mood_normal_1' }); assert.deepEqual(fansNow(), [6, 7, 8].includes(m) ? ['og5', 'og2', 'og1'] : [], `month ${m}`); }
    start(7); WEATHER.now = 'clear'; for (const [m, on] of [[500, false], [F.FAN_HOURS[0], true], [800, true], [F.FAN_HOURS[1], false]]) { env.time = m; assert.equal(F.fansTurn(), on, `${m}`); }
  });
  check('not in the rain, not on a morning with a draught, and not after a scene that has it cold', () => {
    start(7); env.time = 700; WEATHER.now = 'rain'; assert.equal(F.fansTurn(), false); WEATHER.now = 'clear'; assert.ok(F.fansTurn());
    for (const mood of F.COLD_MOODS) { start(7, { mood }); WEATHER.now = 'clear'; env.time = 700; assert.equal(F.fansTurn(), false, mood); }
    for (const id of F.COLD_SCENES) { start(7); WEATHER.now = 'clear'; env.time = 700; inScene({ id }, () => F.stepFans()); assert.equal(F.fansTurn(), false, id); } start(7); assert.equal(FANS.cold, false);
  });
  check('they give way to what a decision has put there, and the boss\'s is where an answer took it', () => {
    const given = (...l) => start(7, { mood: 'mood_normal_1', dayIndex: 3, answers: l.map(([id, k]) => ({ id, k, ago: 1 })) });
    given(['srv_overheat_warning_1', 0]); assert.ok(F.fanThere('boss')); given(['srv_overheat_warning_1', 1]); assert.equal(F.fanThere('boss'), false); given(['srv_overheat_warning_1', 1], ['srv_overheat_warning_2b', 1]); assert.ok(F.fanThere('boss')); given(['srv_overheat_warning_1', 1], ['srv_overheat_warning_2b', 0]); assert.equal(F.fanThere('boss'), false);
    start(7); assert.deepEqual([...F.IN_ITS_PLACE, 'fanLane', 'massageChair'].filter(k => !THINGS[k]), []); const was = hooks.thingShown; try { for (const k of F.IN_ITS_PLACE) { hooks.thingShown = n => n === k; assert.deepEqual(['it', 'marketing', 'boss'].map(F.fanThere), [false, true, true], k); } hooks.thingShown = n => n === 'fanLane'; assert.deepEqual(fansNow(), []); } finally { hooks.thingShown = was; }
  });
  check('the one between the desks looks at either in turn, until somebody turns it, and not for ever', () => {
    start(7); let l = 0, r = 0; for (let t = 0; t < 60; t += 0.2) { const h = F.headAt(t); if (h < -0.6) l++; if (h > 0.6) r++; } assert.ok(l > 60 && r > 60, `${l} ${r}`);
    F.turnFan(-1); go(1); assert.equal(F.headAt(), -1); F.turnFan(1); go(1); assert.equal(F.headAt(), 1); go(100); assert.equal(FANS.it, 0);
  });

  // ---------- poked ----------
  console.log('\nPoked');
  check('a tree is shaken, the heap rustles and a fan runs at full tilt, each only when it is there', () => {
    start(undefined); for (const id of ['tree_old', 'leafHeap', 'fan_it']) assert.equal(K.pokeThing(id), null, id);
    dayOf('wind'); clockTo(HEAP.done); for (const t of T.TREES) assert.equal(K.thingAt('eg', t.x, t.cy - 8)?.id, `tree_${t.id}`); assert.equal(K.pokeThing('tree_old'), 'rustle'); assert.equal(K.thingAt('eg', HEAP.x, HEAP.y - 4)?.id, 'leafHeap'); assert.equal(K.pokeThing('leafHeap'), 'rustle');
    const drawn = id => { const at = K.pokedNow(id).at; for (let a = 0.05; a < 4; a += 0.3) for (const [d, draw] of FLOORS.flatMap(f => K.pokeItems(f, at + a))) { assert.ok(Number.isFinite(d)); draw(); } };
    drawn('tree_old'); drawn('leafHeap'); clockTo(HEAP.over); assert.equal(K.pokeThing('leafHeap'), null);
    start(7); WEATHER.now = 'rain'; for (const id of ['it', 'marketing', 'boss']) { assert.equal(K.pokeThing(`fan_${id}`), 'hvac', id); drawn(`fan_${id}`); }
    for (const m of MONTHS) { start(m); for (let i = 0; i < 4; i++) { assert.equal(K.pokeThing('tree_old'), 'rustle'); drawn('tree_old'); } }
  });

  // ---------- the picture ----------
  console.log('\nThe picture');
  check('what lies is painted once and put down whole, and again only for a few more or a stroke of the broom', () => {
    dayOf('wind'); clockTo(560); made.length = 0; R.leafGround(['eg']); const [sheet] = made, count = () => sheet.calls.rect; assert.equal(made.length, 1); assert.ok(count() > 200 && count() < 1400, `${count()}`);
    let was = count(); for (let i = 0; i < 30; i++) R.leafGround(['eg']); assert.equal(count(), was, 'painted again for nothing'); L.sweptTo('west', 700); R.leafGround(['eg']); assert.ok(count() > was);
    was = count(); R.leafGround(['og2']); start(7); R.leafGround(['eg']); assert.deepEqual([count(), made.length], [was, 1]);
  });
  check('in the air, about the shoes and over the heap it is some hundred calls at most', () => {
    dayOf('wind'); clockTo(HEAP.done); const page = el(); drawInto(page.getContext('2d'));
    const people = Array.from({ length: 6 }, (_, i) => ({ id: 'egon', x: 560 + i * 50, y: 130, dir: 1, visible: true, path: [{ x: 1, y: 1 }] })), paint = t => { page.calls.rect = page.calls.image = 0; for (const [, draw] of R.leafItems('eg', people, t)) draw(); return page.calls.rect + page.calls.image; };
    let most = 0; for (let t = 0; t < 20; t += 0.5) most = Math.max(most, paint(t)); assert.ok(most > 20 && most < 140, `${most}`);
    L.burst('lena'); most = 0; for (let i = 0; i < 24; i++) { go(0.05); most = Math.max(most, paint(i)); } assert.ok(most > 100 && most < 340, `${most} while it flies`);
  });
  check('every floor\'s items can be drawn, in every month, under every sky, with the cat in it at every moment', () => {
    const before = draws, was = JSON.stringify(W);
    for (const m of MONTHS) for (const sky of ['clear', 'rain']) { start(m); WEATHER.now = sky; const d0 = draws; for (const t of [500, 720, 990]) { env.time = t; R.leafGround(['eg']); for (const f of FLOORS) for (const [d, draw] of [...R.leafItems(f, [{ id: 'egon', x: 600, y: 130, dir: 1, visible: true, path: [1] }], 3.3), ...R.fanItems(f, 3.3)]) { assert.ok(Number.isFinite(d)); draw(); } } assert.equal(draws, d0, 'a die of the page'); }
    dayOf('cat'); clockTo(HEAP.done); for (let t = 0; t < 25; t += 0.1) { LEAVES.cat = { t }; for (const [d, draw] of R.leafItems('eg', [], t)) { assert.ok(Number.isFinite(d)); draw(); } } LEAVES.cat = null;
    for (const look of ['leaf', 'heap']) for (let i = 0; i <= 10; i++) { const put = (x, y, w, h) => assert.ok(w > 0 && h > 0); if (look === 'leaf') A.leaf(put, 0, 0, '#fff', i % 3, i % 2 > 0); else A.leafHeap(put, HEAP.w, HEAP.h, i / 10); }
    assert.ok(before <= draws && was.length > 0);
  });
  check('the page and the house ask for it by the names the game sets, and only the game sets them', () => {
    const asked = new Set(['render/house.js', 'render/live.js', 'render/marks.js', 'sim/moments.js'].flatMap(f => [...src(f).matchAll(/hooks\.(leaf\w+|fanItems|catInLeaves)/g)].map(m => m[1])));
    assert.deepEqual([...asked].sort(), ['catInLeaves', 'fanItems', 'leafGround', 'leafHair', 'leafItems', 'leafStands']); assert.deepEqual([...asked].filter(n => typeof hooks[n] !== 'function'), []); for (const n of asked) assert.ok(!src('main.js').includes(n), `${n} on the director page`);
    assert.match(src('embed.js'), /stepLeaves\(\); stepFans\(\);/); assert.match(src('embed.js'), /beginLeaves\(\); applyPhase\(\)/); assert.match(src('render/live.js'), /seasonKey\(\)/); assert.match(src('art/rooms.js'), /sign\.month\.\$\{monthNow\(\)/);
  });
  check('every line under the picture has its words', () => { for (const l of ['de', 'en']) for (const k of ['egon.leaves', 'egon.leaves_again', 'lena.leaves', 'lena.blossom', 'torben.leaves', 'kevin.fan_mine', 'chantal.breeze', 'wichtig.breeze']) assert.ok(src(`text/${l}.js`).includes(`'life.${k}'`), `${l} ${k}`); });
}

if (process.argv.includes('--tables')) process.exit(failures ? 1 : 0);

// ---------- followed ----------
const HERE = id => { const p = HOUSE[id]; return p.visible && p.floor === 'eg' ? p : null; };
await part('Egon sweeps', () => {
  const hit = dayOf('wind'), seen = [], inIt = []; let broom = 0, last = { west: null, east: null }, back = 0;
  morning(10, hit); till(HEAP.done - 1, () => {
    if (LEAVES.heap !== (seen.at(-1) ?? 0)) seen.push(LEAVES.heap);
    if (doingOf('egon') !== 'life.egon.leaves') return;
    const p = HERE('egon'); if (p?.prop === 'broom' && p.pose === 'sweep') broom++;
    if (p && LEAVES.heap > 0.4 && Math.abs(p.x - HEAP.x) < 12 && Math.abs(p.y - HEAP.y) < 3) inIt.push(`${p.x | 0},${p.y | 0}`);
    if (LEAVES.west !== null && last.west !== null && LEAVES.west < last.west) back++; last = { west: LEAVES.west, east: LEAVES.east };
  });
  check('the heap grows stroke by stroke from both sides, the broom in his hands, and he does not stand in it', () => {
    assert.ok(seen.length >= 8 && seen.at(-1) === 1 && seen.every((v, i) => !i || v > seen[i - 1]), seen.map(v => v.toFixed(2)).join()); assert.ok(broom > 200, `${broom}`); assert.deepEqual([[...new Set(inIt)], back, LEAVES.round], [[], 0, 1]);
  });
  check('and he goes home afterwards', () => { till(env.time + 12); assert.ok(HOUSE.egon.floor !== 'eg' || doingOf('egon') !== 'life.egon.leaves', `${HOUSE.egon.floor} ${doingOf('egon')}`); });
});
await part('Egon once more', () => {
  const hit = dayOf('wind'), said = new Set(); let lastLeaf = false;
  start(10, hit); E.arriveStage(); go(22); E.stageClockIn(480, null); till(HEAP.again - 10); assert.ok(LEAVES.burst || !LEAVES.heap);
  till(HEAP.twice - 1, () => { if (doingOf('egon') === 'life.egon.leaves_again') { said.add(HOUSE.egon.emote); if (LEAVES.last !== null) lastLeaf = true; } });
  check('in the afternoon he finds it scattered, is angry, and does it again; then one more leaf comes down', () => { assert.deepEqual([LEAVES.round, LEAVES.heap], [2, 1]); assert.ok(said.has('anger') && said.has('!'), [...said].join()); assert.ok(lastLeaf); });
});
const leapDay = (each, by) => { const hit = dayOf('lena'); morning(10, hit); till(775); each(); till(HEAP.over + 6, each, by); };
await part('Lena leaps', () => {
  let high = 0, films = false, took = null, sat = false; const hair = new Set();
  leapDay(() => { const p = HOUSE.lena; if (LEAVES.up) { took ??= p.x; high = Math.max(high, p.lift); } if (doingOf('torben') === 'life.torben.leaves' && HERE('torben')?.pose === 'phoneup') films = true; if (p.ground === 'huddle' && Math.abs(p.x - HEAP.x) < 12) sat = true; for (const id of ['lena', 'torben']) if (L.leafOn(id)) hair.add(id); });
  check('a run, a leap, and she sits in it with her arms up, while Torben films', () => { assert.ok(took !== null && took < HEAP.x - 20, `from ${took}`); assert.ok(high > 8 && high <= L.LEAP.high, `${high}`); assert.ok(sat && films, `${sat} ${films}`); assert.equal(LEAVES.burst.by, 'lena'); assert.ok(LEAVES.burst.clock > 0, 'nobody saw it'); });
  check('both go in with a leaf in their hair, and she is back on her feet', () => { assert.deepEqual([...hair].sort(), ['lena', 'torben']); assert.deepEqual([HOUSE.lena.lift || 0, LEAVES.up], [0, null]); till(HEAP.over + 90); assert.deepEqual([L.leafOn('lena'), L.leafOn('torben')], [false, false]); });
});
for (const id of ['lena', 'torben']) await part(`${id} without the other`, () => {
  const away = () => Object.assign(HOUSE[id === 'lena' ? 'torben' : 'lena'], { state: 'gone', visible: false, plan: [], path: [] }); let on = 0;
  // minute by minute: what a longer step does with the other goes unseen
  leapDay(() => { away(); if (doingOf(id) === `life.${id}.leaves`) on++; }, 1);
  check(`${id} alone: the heap is gone all the same, and nobody waits for ever`, () => { assert.equal(LEAVES.burst?.by, 'lena'); assert.equal(LEAVES.burst.clock > 0, id === 'lena'); assert.ok(on > 20 && on < 20 * 180, `${on / 20} s`); assert.notEqual(doingOf(id), `life.${id}.leaves`); });
});
await part('taken out of the air', () => {
  let done = false, left = null; leapDay(() => { if (LEAVES.up && !done && HOUSE.lena.lift > 4) { done = true; HOUSE.lena.visible = false; go(0.05); left = HOUSE.lena.lift; HOUSE.lena.visible = true; } });
  check('a scene that takes her in mid-leap does not leave her hanging there', () => { assert.ok(done, 'she never leapt'); assert.equal(left, 0); assert.deepEqual([HOUSE.lena.lift || 0, LEAVES.up], [0, null]); });
});
await part('the golf club', () => {
  const hit = dayOf('wind', { dayIndex: 3 }); let through = false; morning(10, hit); till(HEAP.twice - 2); clockTo(0);
  till(985, () => { if (LEAVES.burst?.by === 'golf') through = golfCarOut() || through; });
  check('on a Wednesday the boss drives through it', () => assert.ok(through, `${LEAVES.round} ${LEAVES.heap} ${JSON.stringify(LEAVES.burst)} ${golfCarOut()}`));
});
await part('the fan', () => {
  // three days of a week: whoever is busy for the whole of a window has another
  const did = new Set(), all = []; let byHand = 0;
  for (const dayIndex of [4, 1, 5]) {
    start(7, { mood: 'mood_normal_1', dayIndex }); E.arriveStage(); go(22); E.stageClockIn(480, 'mood_normal_1'); WEATHER.now = 'clear'; go(4); E.jumpStage(630 - E.stageMinute()); go(4); WEATHER.now = 'clear';
    const ways = []; all.push(ways); till(744, () => { if (FANS.it !== (ways.at(-1) ?? 0)) { ways.push(FANS.it); if (!FANS.it && doingOf('kevin') === 'life.kevin.fan_mine') byHand++; } for (const id of ['kevin', 'chantal', 'wichtig']) { const d = doingOf(id); if (/fan_mine|breeze/.test(d ?? '')) did.add(d); } });
  }
  check('Kevin turns it to himself, and in the end it swings again', () => { assert.ok(did.has('life.kevin.fan_mine'), [...did].join()); for (const ways of all.filter(l => l.length)) { assert.equal(ways[0], -1); assert.equal(ways.at(-1), 0); } assert.ok(byHand, 'only because its time was up'); });
  check('Chantal has the wind in her hair and the boss his arms spread', () => { assert.ok(did.has('life.chantal.breeze') && did.has('life.wichtig.breeze'), [...did].join()); });
});
await part('the blossom', () => {
  let shot = false; for (let run = 1; ; run++) { start(4, { run }); if (WEATHER.now !== 'rain') { morning(4, { run }); break; } }
  till(705, () => { if (doingOf('lena') === 'life.lena.blossom' && HERE('lena')) shot = true; });
  check('Lena takes pictures of it in April, and a petal comes in with her', () => { assert.ok(shot); assert.ok(L.leafOn('lena')); });
});

failures += await playParts(failures);
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
