// What a wall may show before the player has been told (src/sim/known.js), and
// the rooms a text has empty (a staging line's `empty`, src/sim/scene.js),
// through the game's own entry and without a browser.
// node tools/bench/known.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

let a = 7 >>> 0;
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

const { KNOWN, LEARNT, knownKey, knows } = await import('../../src/sim/known.js');
const { CH, env } = await import('../../src/sim/state.js');
const { housePeople } = await import('../../src/sim/offstage.js');
const { walkersOn } = await import('../../src/sim/walkons.js');
const { SCENE, closeScene, openScene, shownInScene } = await import('../../src/sim/scene.js');
const { PLACES, drawnRooms, isSet, roomAt } = await import('../../src/sim/places.js');
const { STAGING, stagingFor } = await import('../../src/staging/index.js');
const { STAGE_LESSON } = await import('../../src/staging/acts-lesson.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { paintInto } = await import('../../src/art/rooms.js');
const { noteText } = await import('../../src/art/furniture.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
const run = secs => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); } };

const GAME = new URL('../../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const events = new Map();
for (const pool of POOL_NAMES) for (const e of [(await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]].flat()) if (e?.id) events.set(e.id, { pool, e });

/** Whether a floor, painted now, has `word` written on a wall in the ink of a note. */
function written(floor, word) {
  const rects = [], c = new Proxy({}, { get: (o, k) => (k === 'fillRect' ? (x, y, w, h) => rects.push([x, y, w, h, o.fillStyle]) : k in o ? o[k] : ctx[k]), set: (o, k, v) => { o[k] = v; return true; } });
  paintInto(c); STOREYS[floor].paint('day'); paintInto(null);
  const px = new Set(rects.filter(([, , w, h, col]) => w === 1 && h === 1 && col === '#1c1f2b').map(([x, y]) => `${x},${y}`));
  const g = []; noteText((x, y) => g.push([x, y]), word, 0, 0, '');
  return [...px].some(k => { const [x, y] = k.split(',').map(Number); return g.every(([p, q]) => px.has(`${x - g[0][0] + p},${y - g[0][1] + q}`)); });
}
const NOTES = { hamster: ['og3', 'Puschel'], blue: ['ug', '=WARM'], alarm: ['eg', '4711'], cellar: ['ug', '0000'], red: ['ug', '=KALT'], cellarNew: ['ug', '1234'] };
// the word the event's own text has for it
const TOLD = { hamster: /Puschel123/, blue: /BLAU heizt/, alarm: /4-7-1-1/, cellar: /0000/, red: /'ROT = KALT'/, cellarNew: /auf 1234.*Aushang hängt neben der Tür/ };
// a second teller may have other words for it
const ALSO = { 'blue call_egon_blau': /'BLAU = WARM'/, 'cellar sq_janitor_talk': /0-0-0-0/ };
// what takes another note's place: the page that shows them all keeps the first
const INSTEAD = { cellarNew: 'cellar' };
const TELLERS = Object.entries(LEARNT).flatMap(([k, by]) => by.map(l => [k, l]));

console.log('\nThe notes on the walls');
check('every note has an event that tells it, with the answer and the flag the table names', () => {
  assert.deepEqual(Object.keys(LEARNT).sort(), Object.keys(NOTES).sort());
  for (const [k, l] of TELLERS) {
    const e = events.get(l.id)?.e; assert.ok(e, `${k}: no event ${l.id}`);
    const said = l.answer === undefined ? e.text : `${e.opts[l.answer].t} ${e.opts[l.answer].r}`;
    assert.match(said, ALSO[`${k} ${l.id}`] ?? TOLD[k], `${k}: ${l.id} does not tell it there`);
    assert.equal(l.flag, l.answer === undefined ? undefined : e.opts[l.answer].next, `${k}: its flag`);
  }
});
check('the page of the house shows them all', () => { assert.equal(KNOWN.all, true); for (const [k, [f, w]] of Object.entries(NOTES)) assert.equal(written(f, w), !INSTEAD[k], k); });

const { gameStage, mountStage, playStage, jumpStage } = await import('../../src/embed.js');
mountStage(el()); playStage(true);
const hanging = () => Object.entries(NOTES).filter(([, [f, w]]) => written(f, w)).map(([k]) => k).sort();
check('a new week has none of them up', () => { gameStage.startDay({ dayIndex: 1 }); assert.deepEqual(hanging(), []); });
for (const [k, l] of TELLERS) check(`${k} hangs there once ${l.id} has told it, and not before`, () => {
  // one answer may put up two notes: the one on the blue dial and the one on the red
  const up = TELLERS.filter(([, o]) => o.id === l.id && o.answer === l.answer).map(([n]) => n).sort();
  gameStage.startDay({ dayIndex: 2 }); run(0.5); const key = env.bgKey;
  const e = events.get(l.id);
  gameStage.event('open', l.id, { pool: e.pool, char: e.e.char });
  if (l.answer !== undefined) {
    assert.deepEqual(hanging(), [], 'already while the question is open');
    gameStage.event('answer', l.id, { index: l.answer === 0 ? 1 : 0, m: 5 });
    assert.deepEqual(hanging(), [], 'after another answer');
    gameStage.startDay({ dayIndex: 2 }); gameStage.event('open', l.id, { pool: e.pool, char: e.e.char });
    gameStage.event('answer', l.id, { index: l.answer, m: 5 });
  }
  assert.deepEqual(hanging(), up);
  // the walls are kept as one picture: it has to be painted anew
  run(0.2); assert.notEqual(env.bgKey, key); assert.ok(env.bgKey.endsWith(knownKey()));
  gameStage.event('close', l.id);
  // and it is still there the next morning, from what the game has saved
  gameStage.startDay({ dayIndex: 3, seen: l.flag ? [] : [l.id], storyFlags: l.flag ? { [l.flag]: 2 } : {}, answers: l.answer === undefined || l.flag ? [] : [{ id: l.id, k: l.answer, ago: 1 }] });
  assert.deepEqual(hanging(), up, 'the next day');
  // the event alone, answered otherwise, has not told it
  if (l.answer !== undefined) { gameStage.startDay({ dayIndex: 3, seen: [l.id], answers: [{ id: l.id, k: l.answer === 0 ? 1 : 0, ago: 1 }] }); assert.ok(!knows(k)); }
});
check('the cellar\'s new code hangs where the old one was, and that one is gone', () => {
  const [{ flag }] = LEARNT.cellar, [{ id, answer }] = LEARNT.cellarNew, day = answers => gameStage.startDay({ dayIndex: 3, storyFlags: { [flag]: 2 }, answers });
  day([]); assert.deepEqual(hanging(), ['cellar']);
  day([{ id, k: answer, ago: 1 }]); assert.deepEqual(hanging(), ['cellarNew']);
});

console.log('\nRooms a text has empty');
const EMPTY = Object.entries(STAGING).flatMap(([pool, t]) => Object.entries(t).filter(([, l]) => l.empty).map(([id, l]) => ({ pool, id, l }))).concat(Object.entries(STAGE_LESSON).filter(([, l]) => l.empty).map(([id, l]) => ({ pool: 'sidequests', id, l })));
check('a line names rooms of the floor it plays on, or means its own', () => {
  assert.ok(EMPTY.length >= 12, `${EMPTY.length}`);
  const bad = EMPTY.filter(({ pool, id, l }) => { const at = PLACES[stagingFor(pool, id).at]; return l.empty !== true && !(isSet(at.floor) ? [] : l.empty).every(r => drawnRooms(at.floor).some(([n]) => n === r)); });
  assert.deepEqual(bad.map(b => b.id), []);
});
/** Who of the house is in the picture on `floor` between two walls, whether
 *  the scene put them there or not. */
const inside = (floor, rooms) => [...(floor === 'og2' ? Object.values(CH).filter(c => c.visible && !c.inElev && !c.upstairs && !c.off) : []), ...housePeople().filter(p => p.visible && p.floor === floor), ...walkersOn(floor)]
  .filter(p => rooms.some(([, x0, x1]) => p.x > x0 && p.x < x1));
let hidden = 0;
for (const { pool, id, l } of EMPTY) check(`${id}: nobody but its own people`, () => {
  const st = stagingFor(pool, id), at = PLACES[st.at];
  for (const minutes of [40, 130, 250, 330]) {
    gameStage.startDay({ dayIndex: 2 }); jumpStage(minutes);
    gameStage.event('open', id, { pool }); run(1);
    if (isSet(at.floor)) { assert.deepEqual(SCENE.empty, []); continue; }
    const rooms = drawnRooms(at.floor).filter(([n]) => (l.empty === true ? n === roomAt(at.floor, at.x) : l.empty.includes(n)));
    const own = new Set(['mueller', ...st.cast, ...SCENE.people.map(e => e.id)]);
    for (let k = 0; k < 8; k++) {
      run(1);
      // whoever came in within the last moments is still fading
      const seen = inside(at.floor, rooms).filter(p => !own.has(p.id) && !st.walkOn.includes(p.walkOn));
      hidden += seen.length;
      for (const p of seen) { const was = shownInScene(p, at.floor); if (was > 0) { run(0.4); if (p.x > rooms[0][1] && p.x < rooms.at(-1)[2]) assert.equal(shownInScene(p, at.floor), 0, `${p.id} at ${Math.round(p.x)} after ${minutes} minutes`); } }
      for (const p of SCENE.people) assert.equal(shownInScene(p, at.floor), 1);
    }
    gameStage.event('answer', id, { index: 0, m: 5 }); run(0.5); gameStage.event('close', id);
    assert.deepEqual(SCENE.empty, [], 'the room stays empty after the scene');
  }
});
check('and there was somebody to leave out', () => assert.ok(hidden > 20, `${hidden}`));
check('whoever the scene is about is seen, whoever else is in the room is not', () => {
  gameStage.startDay({ dayIndex: 2 }); jumpStage(150);
  openScene({ id: 'nothing', at: 'coffee', cast: ['kevin'], empty: true });
  const other = Object.values(CH).find(c => !['mueller', 'kevin', 'dog'].includes(c.id));
  for (const c of [CH.kevin, other]) Object.assign(c, { x: PLACES.coffee.x + 20 });
  assert.deepEqual([CH.mueller, CH.kevin, other].map(c => shownInScene({ ...c, x: PLACES.coffee.x + 20 }, 'og2')), [1, 1, 0]);
  closeScene();
});
check('a scene without it hides nobody', () => {
  gameStage.startDay({ dayIndex: 2 }); jumpStage(150); gameStage.event('open', 'cof_note', { pool: 'coffee' }); run(1);
  for (const p of [...Object.values(CH), ...housePeople()]) assert.equal(shownInScene(p, p.floor ?? 'og2'), 1, p.id);
});

console.log('\nThe people a script brings, and the ones who walk by');
check('whoever a script has somebody play is not in the picture a second time', () => {
  gameStage.startDay({ dayIndex: 2 }); jumpStage(150); gameStage.event('open', 'cof_elster_razzia_2b', { pool: 'coffee' }); run(0.5);
  gameStage.event('answer', 'cof_elster_razzia_2b', { index: 1 }); run(0.5);
  const real = housePeople().find(p => p.id === 'elster');
  assert.deepEqual(['og2', 'ug'].map(f => shownInScene({ ...real }, f)), [0, 1]);
  gameStage.event('close', 'cof_elster_razzia_2b'); run(1);
  assert.equal(shownInScene({ ...real }, 'og2'), 1, 'and is there again after it');
});
check('who crosses in front of the people the text is about stays half there, who passes behind or beside them whole', () => {
  gameStage.startDay({ dayIndex: 2 }); jumpStage(150);
  openScene({ id: 'nothing', at: 'coffee', cast: ['kevin'] });
  const { x, y } = SCENE.people.find(e => e.id === 'kevin').spot, at = (dx, dy) => shownInScene({ id: 'gabi', x: x + dx, y: y + dy }, 'og2');
  assert.deepEqual([at(0, 8), at(0, -6), at(40, 8)], [0.3, 1, 1]);
  closeScene();
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
