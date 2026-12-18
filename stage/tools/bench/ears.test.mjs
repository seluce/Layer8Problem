// What the picture sounds like (src/render/ears.js): every room of the house
// has a sound, a picture is weighted by what it shows, the night, the rain,
// the gala and the basement's tube change it, the street is heard where it is,
// and nothing of it draws a die. The game's side (src/engine/engine_ambience.js
// in the repository) is the week suite's.
// node tools/bench/ears.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let a = 23 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = new Proxy({}, { get: (o, k) => (k in o ? o[k] : k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : /Gradient|Pattern/.test(String(k)) ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 10 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };

const { env } = await import('../../src/sim/state.js');
const { FLOORS, ROOMS, drawnRooms, worldY, SKY_H } = await import('../../src/sim/places.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const stage = await import('../../src/stage.js');
const { WEATHER } = await import('../../src/sim/weather.js');
const { GALA } = await import('../../src/sim/gala.js');
const { LIVED, TUBE, tubeOut } = await import('../../src/art/lived.js');
const S = await import('../../src/render/street.js');
const E = await import('../../src/render/ears.js');
const { BEDS, TEXTURES, ROOM_SOUND, ROOM_KIND, earsOf, peopleOn } = E;
const embedSrc = readFileSync(new URL('../../src/embed.js', import.meta.url), 'utf-8');
const engineSrc = readFileSync(new URL('../../../src/engine/engine_ambience.js', import.meta.url), 'utf-8');
const voicesSrc = readFileSync(new URL('../../../src/engine/ambience_voices.js', import.meta.url), 'utf-8');
const { AMBIENCE_TAKES } = await import('../../../tools/make-ambience.mjs');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 8).join(' | ')); } };
const noDice = f => { const real = Math.random; Math.random = () => { throw new Error('a die was drawn'); }; try { return f(); } finally { Math.random = real; } };
/** A picture of one floor from x0 to x1, as tall as the storey. */
const shot = (f, x0, x1) => ({ x0, vw: x1 - x0, y0: worldY(f, f === 'roof' ? 18 - SKY_H : 18), vh: 190 - 18 + (f === 'roof' ? SKY_H : 0) });
const near = (x, y, msg) => assert.ok(Math.abs(x - y) < 1e-9, `${msg}: ${x} against ${y}`);

stage.startDay({ dayIndex: 2, storyFlags: {} });
stage.advance(600 - env.time); for (let i = 0; i < 40000 && !stage.idle(); i++) stepFrame(0.05);

check('every room of every floor and of the washroom sounds like something, and nothing else does', () => {
  for (const f of [...FLOORS, 'washroom']) {
    const rooms = drawnRooms(f).map(r => r[0]);
    assert.deepEqual(Object.keys(ROOM_KIND[f] ?? {}).sort(), rooms.sort(), `${f}: the rooms and their sounds differ`);
    for (const r of rooms) assert.ok(ROOM_SOUND[ROOM_KIND[f][r]], `${f} ${r}: no sound for ${ROOM_KIND[f][r]}`);
  }
  assert.deepEqual(Object.keys(ROOM_KIND).sort(), [...FLOORS, 'washroom'].sort());
  for (const [kind, s] of Object.entries(ROOM_SOUND)) for (const [k, v] of Object.entries(s)) {
    if (k === 'texture') assert.ok(TEXTURES.includes(v), `${kind}: no such texture ${v}`);
    else if (k !== 'crowd') assert.ok(BEDS.includes(k) && v > 0 && v <= 1, `${kind}: ${k} ${v}`);
  }
});
check('the game makes every bed and plays every texture the stage names, and no other', () => {
  const list = (src, name) => JSON.parse(src.match(new RegExp(`export const ${name} = (\\[[^\\]]*\\]);`))[1].replace(/'/g, '"'));
  assert.deepEqual(list(voicesSrc, 'AMBIENCE_BEDS'), BEDS);
  assert.deepEqual(list(engineSrc, 'AMBIENCE_TEXTURES'), TEXTURES);
  assert.deepEqual(Object.keys(AMBIENCE_TAKES), TEXTURES, 'the provider is asked for other rooms than the stage plays');
  assert.ok(/stageEars = \(\) => earsOf\(view\(\), clock\)/.test(embedSrc), 'the game cannot ask the stage');
  assert.ok(/const stageCrowd = \(\) => FLOORS\.map\(f => \[f, peopleOn\(f\)\]\);/.test(embedSrc), 'the crowd that gives way is another list');
});
check('a picture of one room is that room, as loud as the storey fills it', () => {
  env.time = 600; WEATHER.now = 'clear';
  const e = earsOf(shot('ug', 540, 740), 0);
  for (const b of BEDS) near(e.beds[b], ROOM_SOUND.server[b] ?? 0, `the server room's ${b}`);
  const roof = earsOf({ ...shot('roof', 320, 580), y0: worldY('roof', 18), vh: 172 }, 0);
  near(roof.beds.wind, 1, 'the roof without its sky');
});
check('three rooms in a picture are no louder than one: each counts by its share', () => {
  env.time = 600; WEATHER.now = 'rain';
  for (const f of FLOORS) for (let x0 = -64; x0 < 900; x0 += 37) {
    const e = earsOf(shot(f, x0, x0 + 260), 0);
    for (const b of BEDS) assert.ok(e.beds[b] <= 1 + 1e-9, `${f} from ${x0}: ${b} ${e.beds[b]}`);
    for (const x of TEXTURES) assert.ok(e.textures[x] <= 1 + 1e-9, `${f} from ${x0}: ${x} ${e.textures[x]}`);
  }
  // the whole house at once is a blend, not a sum
  const all = earsOf({ x0: 0, vw: 900, y0: worldY('roof', 18 - SKY_H), vh: worldY('ug', 190) - worldY('roof', 18 - SKY_H) }, 0);
  for (const b of BEDS) assert.ok(all.beds[b] < 1, `the house: ${b} ${all.beds[b]}`);
  WEATHER.now = 'clear';
});
check('rain on the roof and the car park, a little at the windows, none in the basement', () => {
  env.time = 600;
  WEATHER.now = 'clear'; assert.equal(earsOf(shot('roof', 320, 580), 0).beds.rain, 0);
  WEATHER.now = 'rain';
  const roof = earsOf(shot('roof', 320, 580), 0).beds.rain, park = earsOf(shot('eg', 560, 880), 0).beds.rain;
  const office = earsOf(shot('og3', 20, 280), 0).beds.rain, cellar = earsOf(shot('ug', 20, 280), 0).beds.rain;
  assert.ok(roof > park && park > office && office > 0 && cellar === 0, `roof ${roof}, car park ${park}, office ${office}, workshop ${cellar}`);
  WEATHER.now = 'clear';
});
check('at night the town is quieter and an empty office is silent of people', () => {
  env.time = 600; const day = earsOf(shot('eg', 560, 880), 0).beds.traffic;
  env.time = 1300; const night = earsOf(shot('eg', 560, 880), 0).beds.traffic;
  near(night, day * E.NIGHT_TRAFFIC, 'the town at night');
  assert.ok(earsOf(shot('roof', 320, 580), 0).textures.roof < earsOf(shot('roof', 320, 580), 0).beds.wind, 'the roof at night');
  env.time = 600;
});
check('a texture is as full as the room is: people against its crowd', () => {
  env.time = 600;
  let tried = 0;
  for (const f of FLOORS) for (const [room, x0, x1] of drawnRooms(f)) {
    const sound = ROOM_SOUND[ROOM_KIND[f][room]];
    if (!sound.texture || !sound.crowd) continue;
    const here = peopleOn(f).filter(p => p.x >= x0 && p.x < x1).length, e = earsOf(shot(f, x0, x1), 0);
    near(e.textures[sound.texture], Math.min(1, here / sound.crowd), `${f} ${room} with ${here}`);
    tried++;
  }
  assert.ok(tried >= 15, `${tried} rooms`);
  assert.ok(peopleOn('og2').length > 0 && FLOORS.some(f => f !== 'og2' && peopleOn(f).length > 0), 'nobody in the house at ten');
});
check('at the gala the hall is the band\'s, and the car park its own', () => {
  env.time = 1200; GALA.on = true;
  try {
    const hall = earsOf(shot('eg', 20, 280), 0);
    near(hall.beds.fridge, 0, 'the hall\'s fridge'); near(hall.textures.canteen, 0, 'the canteen\'s voices');
    assert.ok(earsOf(shot('eg', 560, 880), 0).beds.traffic > 0);
  } finally { GALA.on = false; env.time = 600; }
});
check('the basement\'s tube buzzes while it is lit and stops while it is out', () => {
  let out = 0; while (!tubeOut(out)) out += 0.05;
  let lit = out; while (tubeOut(lit)) lit += 0.05;
  const v = shot('ug', TUBE.x - 80, TUBE.x + 80);
  assert.ok(earsOf(v, lit).beds.buzz > 0); near(earsOf(v, out).beds.buzz, 0, 'the buzz with the tube out');
  near(earsOf(shot('og2', TUBE.x - 80, TUBE.x + 80), out).beds.buzz, 0, 'a buzz upstairs');
});
check('the street is heard where it goes by: panned, fading past the edge, toward or away', () => {
  LIVED.on = true;
  try {
    env.time = 500;
    const v = shot('eg', 520, 900), mid = 710;
    let seen = 0;
    for (let t = 0; t < 600; t += 0.5) {
      const ps = S.passers(t), e = earsOf(v, t);
      for (const p of ps) {
        const cx = p.x + p.long / 2, c = e.cars.find(x => x.slot === (p.dir < 0 ? 0 : 1));
        assert.ok(c && c.kind === p.kind, `lane of ${p.key} is silent`);
        assert.equal(Math.sign(c.pan), Math.sign(Math.round(cx - mid)) || Math.sign(c.pan));
        assert.equal(c.toward, Math.sign(mid - cx) === p.dir);
        if (cx >= v.x0 && cx <= v.x0 + v.vw) near(c.level, E.CAR_LOUD[p.kind], `${p.kind} in the picture`);
        else assert.ok(c.level < E.CAR_LOUD[p.kind], `${p.kind} past the edge as loud as in the picture`);
        seen++;
      }
      assert.equal(e.cars.length, ps.length);
    }
    assert.ok(seen > 100, `${seen} passers heard`);
    // a picture beside the car park hears them fade, one upstairs not at all
    let t = 0; while (!S.passers(t).some(p => p.kind === 'bus' && p.x > 760)) t += 0.25;
    const left = earsOf(shot('eg', 300, 520), t).cars.find(c => c.kind === 'bus');
    assert.ok(!left || left.level < E.CAR_LOUD.bus, 'the bus as loud from the reception as in front of it');
    assert.deepEqual(earsOf(shot('og2', 520, 900), t).cars, []);
  } finally { LIVED.on = false; }
});
check('listening draws no die', () => {
  LIVED.on = true;
  try { noDice(() => { for (const f of FLOORS) earsOf(shot(f, 0, 900), 17.3); }); } finally { LIVED.on = false; }
});
check('the set is heard as itself', () => {
  const e = earsOf({ x0: 0, vw: 221, y0: worldY('washroom', 18), vh: 172, set: 'washroom' }, 0);
  near(e.beds.air, ROOM_SOUND.washroom.air, 'the washroom\'s air');
  assert.ok(Object.keys(ROOMS).includes('washroom'));
});

if (failures) { console.log(`\n${failures} failed`); process.exit(1); }
console.log('\nall passed');
process.exit(0);
