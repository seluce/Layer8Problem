// The weather outside (src/sim/weather.js), in a fresh process: a day's own
// sky, read without a die; the game's words about it, which win; the seeded
// pages, which keep the clear one; and that the simulation never notices it.
// The pictures are render-smoke's. The mood ids are held against the game's
// own data, in the repository's src/.
// node tools/bench/weather.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

let seed = 17 >>> 0, draws = 0;
Math.random = () => { draws++; seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, W } = await import('../../src/sim/state.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { log } = await import('../../src/sim/life.js');
const O = await import('../../src/sim/offstage.js');
const Wx = await import('../../src/sim/weather.js');
const { STAGING, stagingFor } = await import('../../src/staging/index.js');
const { openScene, closeScene } = await import('../../src/sim/scene.js');
const stage = await import('../../src/stage.js');
const { SKIES, WEATHER, WEATHER_KINDS, WEATHER_SHARE, WEATHER_MOODS, weatherOfDay, beginWeather, weatherSays } = Wx;

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 6).join(' | ')); } };
const day = (d, more = {}) => { stage.startDay({ dayIndex: d + 1, storyFlags: {}, ...more }); stage.endDay(); };

// what the game says, by id, and nothing else: each scene was read in full
const SAID = {
  rain: ['lunch_jogging', 'lunch_slow_delivery', 'sq_fire_1', 'sq_fire_2c', 'srv_wlp_4', 'party_outside_3'],
  clear: ['lunch_rooftop', 'sq_wrong_delivery_2c', 'rep_egon_filler_bad_1', 'sq_fotos_2b'],
  snow: ['sq_window_2b']
};
const rows = Object.entries(STAGING).flatMap(([pool, t]) => Object.entries(t).map(([id, r]) => ({ pool, id, r })));

check('the kinds are three, and the shares add up to twenty days', () => {
  assert.deepEqual(WEATHER_KINDS, ['clear', 'cloudy', 'rain']);
  assert.equal(Object.values(WEATHER_SHARE).reduce((a, b) => a + b, 0), 20);
});
check('a day\'s own weather: half clear, three in ten cloudy, one in five rain', () => {
  const n = { clear: 0, cloudy: 0, rain: 0 }, N = 5000;
  for (let run = 0; run < N / 5; run++) for (let d = 0; d < 5; d++) n[weatherOfDay(d, run)]++;
  // the literal shares, not the constant: a changed constant is a change to see
  for (const [k, want] of [['clear', 0.5], ['cloudy', 0.3], ['rain', 0.2]]) assert.ok(Math.abs(n[k] / N - want) < 0.03, `${k}: ${n[k] / N}`);
});
check('the same day of the same run has the same weather; another run, another', () => {
  for (let d = 0; d < 5; d++) assert.equal(weatherOfDay(d, 'w1'), weatherOfDay(d, 'w1'));
  const weeks = new Set(Array.from({ length: 40 }, (_, run) => [0, 1, 2, 3, 4].map(d => weatherOfDay(d, run)).join()));
  assert.ok(weeks.size > 20, `only ${weeks.size} different weeks in 40 runs`);
  // and within a run, the days differ: not one sky for the week
  const runs = Array.from({ length: 40 }, (_, run) => new Set([0, 1, 2, 3, 4].map(d => weatherOfDay(d, run))).size);
  assert.ok(runs.filter(k => k > 1).length > 30, `weeks with one weather only: ${runs.filter(k => k === 1).length} of 40`);
});
check('no die: neither the page\'s nor the house\'s', () => {
  const before = draws; O.resetHouse(); const fresh = O.houseRng();
  O.resetHouse();
  for (let run = 0; run < 50; run++) for (let d = 0; d < 5; d++) { weatherOfDay(d, run); WEATHER.mood = null; beginWeather(d); weatherSays('rain'); weatherSays('dry'); }
  assert.equal(draws, before + 0);
  assert.equal(O.houseRng(), fresh);
});

check('a morning mood that names the weather wins', () => {
  for (const [mood, kind] of Object.entries(WEATHER_MOODS)) {
    for (let run = 0; run < 30; run++) {
      day(run % 5, { mood, run });
      if (kind === 'dry') assert.notEqual(WEATHER.now, 'rain', `${mood} in run ${run}`);
      else assert.equal(WEATHER.now, kind, `${mood} in run ${run}`);
    }
  }
});
check('"es regnet nicht" only takes the rain away: a cloudy day stays cloudy', () => {
  const runs = Array.from({ length: 60 }, (_, run) => run);
  const rainy = runs.find(run => weatherOfDay(2, run) === 'rain'), cloudy = runs.find(run => weatherOfDay(2, run) === 'cloudy'), clear = runs.find(run => weatherOfDay(2, run) === 'clear');
  day(2, { mood: 'mood_normal_3', run: rainy }); assert.equal(WEATHER.now, 'cloudy');
  day(2, { mood: 'mood_normal_3', run: cloudy }); assert.equal(WEATHER.now, 'cloudy');
  day(2, { mood: 'mood_normal_3', run: clear }); assert.equal(WEATHER.now, 'clear');
});
check('a mood that says nothing, or none, leaves the day its own', () => {
  for (let run = 0; run < 20; run++) {
    day(1, { mood: 'mood_lazy_1', run }); assert.equal(WEATHER.now, weatherOfDay(1, run));
    day(1, { run }); assert.equal(WEATHER.now, weatherOfDay(1, run));
  }
});
check('the next day forgets the mood of the last', () => {
  day(0, { mood: 'mood_normal_46', run: 4 }); assert.equal(WEATHER.now, 'rain');
  day(1, { run: 4 }); assert.equal(WEATHER.now, weatherOfDay(1, 4));
});

check('the scenes that name the weather carry it, and no other does', () => {
  const carried = Object.fromEntries(rows.filter(({ r }) => r.weather).map(({ id, r }) => [id, r.weather]));
  // the two in summer have any snow gone, and leave the sky alone
  for (const id of ['lunch_mettigel', 'cof_advent_july']) { assert.equal(carried[id], 'warm', id); delete carried[id]; }
  const want = Object.fromEntries(Object.entries(SAID).flatMap(([k, ids]) => ids.map(id => [id, k])));
  assert.deepEqual(carried, want);
});
check('every weather a row names is one the stage knows', () => {
  assert.deepEqual(rows.filter(({ r }) => r.weather && !SKIES.includes(r.weather) && !['dry', 'warm'].includes(r.weather)).map(({ id, r }) => `${id}: ${r.weather}`), []);
});
check('a scene that names the weather makes it so, from its opening on', () => {
  for (const [kind, ids] of Object.entries(SAID)) for (const id of ids) {
    const { pool } = rows.find(x => x.id === id);
    for (const before of WEATHER_KINDS) {
      WEATHER.now = before;
      assert.ok(openScene({ ...stagingFor(pool, id), id }), `${id} did not open`);
      assert.equal(WEATHER.now, kind, `${id} under ${before}`);
      closeScene(); assert.equal(WEATHER.now, kind, `${id}: the weather went with the scene`);
    }
  }
});
check('...through the stage\'s own call too', () => {
  day(3, { run: 'x' }); WEATHER.now = 'clear';
  stage.event('open', 'sq_fire_1', { pool: 'sidequests' }); assert.equal(WEATHER.now, 'rain');
  stage.event('close', 'sq_fire_1', { pool: 'sidequests' });
  stage.event('open', 'lunch_rooftop', { pool: 'lunch' }); assert.equal(WEATHER.now, 'clear');
  stage.event('close', 'lunch_rooftop', { pool: 'lunch' });
});
check('a scene that says nothing leaves the sky as it is', () => {
  for (const before of WEATHER_KINDS) { WEATHER.now = before; openScene({ ...stagingFor('lunch', 'lunch_desk'), id: 'lunch_desk' }); assert.equal(WEATHER.now, before); closeScene(); }
});
check('dry turns rain to cloud and leaves the rest', () => {
  for (const [from, to] of [['rain', 'cloudy'], ['cloudy', 'cloudy'], ['clear', 'clear'], ['snow', 'cloudy']]) { WEATHER.now = from; weatherSays('dry'); assert.equal(WEATHER.now, to); }
  for (const [from, to] of [['snow', 'clear'], ['rain', 'rain'], ['cloudy', 'cloudy']]) { WEATHER.now = from; WEATHER.warm = false; weatherSays('warm'); assert.deepEqual([WEATHER.now, WEATHER.warm], [to, true]); }
  WEATHER.now = 'clear'; weatherSays('fog'); weatherSays(null); assert.equal(WEATHER.now, 'clear');
});

check('on the seeded pages the sky is the clear one, whatever is said', () => {
  WEATHER.fixed = true;
  try {
    for (let run = 0; run < 20; run++) { day(run % 5, { mood: 'mood_normal_46', run }); assert.equal(WEATHER.now, 'clear'); }
    openScene({ ...stagingFor('sidequests', 'sq_fire_1'), id: 'sq_fire_1' }); assert.equal(WEATHER.now, 'clear'); closeScene();
    weatherSays('rain'); assert.equal(WEATHER.now, 'clear');
  } finally { WEATHER.fixed = false; }
  const main = readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8');
  assert.ok(/WEATHER\.fixed = SEEDED;[\s\S]*setUpDay\(\{ day: PAGE_DAY/.test(main), 'main.js does not fix the weather before the page\'s day begins');
  assert.ok(main.includes('beginWeather(); };'), 'the page\'s new day does not begin its weather');
});

// the simulation under every sky: the same log, the same world
const record = (kind, secs = 900) => {
  seed = 5;
  day(2, { run: 'same' });
  WEATHER.fixed = true; WEATHER.now = kind;
  const lines = log.length;
  for (let i = 0; i < secs * 10; i++) stepFrame(0.1);
  WEATHER.fixed = false;
  return JSON.stringify({ log: log.slice(lines).map(l => [l.key ?? l.text, l.t ?? l.time]), W, time: env.time });
};
// the first day a process plays differs from the next under any sky, so all
// others are held against a day that is not the first
record('clear');
check('the simulation is the same under any sky', () => {
  const clear = record('clear'), cloudy = record('cloudy'), rain = record('rain'), snow = record('snow');
  assert.equal(cloudy, clear); assert.equal(rain, clear); assert.equal(snow, clear);
});

// the moods it names are the game's, in both trees
const GAME = new URL('../../../src/', import.meta.url);
if (existsSync(GAME)) {
  const moods = {};
  for (const lang of ['de', 'en']) moods[lang] = (await import(new URL(`data/${lang}/data_moods.js`, GAME))).moods;
  check('every mood that names the weather is a mood of the game, in both trees', () => {
    for (const lang of ['de', 'en']) assert.deepEqual(Object.keys(WEATHER_MOODS).filter(id => !moods[lang].some(m => m.id === id)), [], lang);
  });
  // four of eight were missing up to 8.1: pouring rain at the bus stop under a clear sky
  const SAYS = {
    de: /regne|regen|niesel|schnei|schnee|gewitter|himmel|die sonne|das wetter/i,
    en: /\brain|drizzl|pouring|snow|thunder|\bsky\b|\bthe sun\b|the weather is/i
  };
  check('every morning whose text speaks of the sky has its weather, in both trees', () => {
    for (const lang of ['de', 'en']) {
      const said = moods[lang].filter(m => SAYS[lang].test(`${m.title}: ${m.text}`)).map(m => m.id);
      assert.deepEqual(said.sort(), Object.keys(WEATHER_MOODS).sort(), lang);
    }
  });
} else { console.log('  FAIL the game\'s src/ is not where the stage expects it: the moods were not held against it'); failures++; }

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
