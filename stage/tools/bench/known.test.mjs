// What a wall may show before the player has been told (src/sim/known.js), and
// the rooms a text has empty (a staging line's `empty`, src/sim/scene.js), and
// who waits beside a scene instead of stopping in it (src/sim/aside.js),
// through the game's own entry and without a browser.
// node tools/bench/known.test.mjs [words of a check's name]   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { fakeContext } from './canvas.mjs';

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

const { KNOWN, LEARNT, knownKey, knows } = await import('../../src/sim/known.js');
const { CH, env } = await import('../../src/sim/state.js');
const { CAB, HOUSE, housePeople } = await import('../../src/sim/offstage.js');
const { walkersOn } = await import('../../src/sim/walkons.js');
const { SCENE, closeScene, openScene, shownInScene } = await import('../../src/sim/scene.js');
const { PLACES, drawnRooms, isSet, roomAt } = await import('../../src/sim/places.js');
const { STAGING, stagingFor } = await import('../../src/staging/index.js');
const { STAGE_LESSON } = await import('../../src/staging/acts-lesson.js');
const { stepAside } = await import('../../src/sim/aside.js');
const { drawChar } = await import('../../src/art/figures.js');
const { SHEETS, drawInto } = await import('../../src/art/sprites.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { paintInto } = await import('../../src/art/rooms.js');
const { noteText } = await import('../../src/art/furniture.js');

let failures = 0;
const only = process.argv[2] ? new RegExp(process.argv[2]) : null;
const check = (name, f) => { if (only && !only.test(name)) return; try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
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
  const late = Math.max(0, ...TELLERS.filter(([, o]) => o.id === l.id).map(([, o]) => o.late ?? 0));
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
  // what somebody puts up in the scene hangs once their hand has been there
  if (late) { assert.deepEqual(hanging(), [], 'before anybody has put it up'); run(late + 0.2); }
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
check('the scenes nobody may walk in on have their room to themselves', () => assert.deepEqual(['srv_awkward_1', 'sq_secret_meeting_1', 'sq_raum_phoenix_2b'].filter(id => !EMPTY.some(e => e.id === id)), []));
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
  const { x, y } = SCENE.people.find(e => e.id === 'kevin').spot, at = (dx, dy, path = [{ x: 0, y }]) => shownInScene({ id: 'gabi', x: x + dx, y: y + dy, path }, 'og2');
  assert.deepEqual([at(0, 8), at(0, -6), at(40, 8)], [0.3, 1, 1]);
  assert.deepEqual([at(0, 8, []), at(0, -6, []), at(40, 8, [])], [0, 1, 1], 'who stops there is no ghost');
  // it is the picture that counts: whoever steps aside to pass in front of
  // them is in front, and one of the scene its script has moved is where they are
  const aside = (dx, dy, ax, ay) => shownInScene({ id: 'gabi', x: x + dx, y: y + dy, ax, ay, path: [{ x: 0, y }] }, 'og2');
  assert.deepEqual([aside(0, 0, 0, 7), aside(0, 8, 0, -14), aside(-20, 8, 14, 0), aside(-20, 8, 0, 0)], [0.3, 1, 0.3, 1], 'whoever steps aside to pass covers them');
  const { kevin } = CH, was = kevin.x; kevin.x += 40;
  assert.deepEqual([at(40, 8), at(0, 8)], [0.3, 1], 'they are looked for where the scene put them');
  // but whoever stands passes nobody: one of the scene who walks along behind
  // the cook at the dispenser does not take the cook out of the picture
  const e = SCENE.people.find(e => e.id === 'kevin');
  assert.deepEqual([at(40, 8, []), at(0, 8, [])], [1, 0], 'somebody who stands vanishes as one of the scene walks past');
  e.walks = true; assert.equal(at(0, 8, []), 1, 'the place he has left hides somebody'); e.walks = false;
  kevin.x = was;
  closeScene();
});

console.log('\nWho means to stop among the people of a scene');
const { WAIT_BESIDE, sceneGroups } = await import('../../src/sim/aside.js');
const { EVERY, begin } = await import('../../src/sim/everyday.js');
// somebody with no part of their own on the IT floor, which would call them up
const one = () => HOUSE.clerk2, seenAt = p => p.x + (p.ax || 0);
/** What is painted of somebody, as if they stood at the middle of the floor. */
function painted(p) {
  const rects = [], c = new Proxy({}, { get: (o, k) => (k === 'fillRect' ? (x, y, w, h) => rects.push([x - Math.round(seenAt(p)), y, w, h, o.fillStyle]) : k in o ? o[k] : ctx[k]), set: (o, k, v) => { o[k] = v; return true; } });
  const kept = SHEETS.kept; SHEETS.kept = false; drawInto(c); drawChar(p, 1); drawInto(null); SHEETS.kept = kept;
  return JSON.stringify(rects);
}
/** Somebody of the house in the server room, with an errand at the very rack of the scene. */
function errand(x, y, steps) {
  gameStage.startDay({ dayIndex: 2 }); jumpStage(150); run(1);
  Object.assign(one(), { floor: 'ug', x, y, dir: 1, sit: false, pose: 'idle', prop: null, visible: true, state: 'free', path: [], wait: 0, plan: [], inCab: false, wc: false, ax: 0, ay: 0, onlooks: 0 });
  EVERY.talks.length = 0; EVERY.wc = null;
  for (const list of [CAB.queue, CAB.riders]) for (let k = list.length - 1; k >= 0; k--) if (list[k].p === one()) list.splice(k, 1);
  assert.ok(begin('clerk2', 'errand', steps, { p: one(), floor: 'ug', own: false }));
  openScene({ id: 'srv_coffee_cup_1', at: 'rackFront', cast: ['kevin'] });
}
const TO_RACK = [['go', 'rackFront'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', 5], ['hands', 'idle'], ['go', 'fuseBox'], ['wait', 60]];
check('who comes in on foot waits beside them on the side they come from, looks on, and is never one of them', () => {
  errand(545, 130, TO_RACK); run(0.1);
  const [[x0, x1]] = sceneGroups('ug'); let waited = 0, there = 0, most = 0, behind = 0, spot = null, before = seenAt(one());
  for (let i = 0; i < 400; i++) {
    run(0.05);
    const x = seenAt(one()); most = Math.max(most, Math.abs(x - before)); before = x;
    assert.ok(one().floor !== 'ug' || x <= x0 - WAIT_BESIDE + 0.01, `seen at ${Math.round(x)}, they stand from ${x0} to ${x1}`);
    if (!one().onlooks) continue;
    // he stands there, though his day has him walking on to the rack
    if (one().path.length) { behind++; const { onlooks, ...e } = one(); assert.ok(painted(one()) === painted({ ...e, path: [], pose: 'idle', dir: 1 }), 'walks on the spot'); }
    waited += 0.05; there = Math.max(there, one().x);
    // (a step further out when somebody stands there already)
    spot ??= x; assert.deepEqual([one().onlooks, shownInScene(one(), 'ug'), x], [1, 1, spot]);
  }
  assert.ok(behind > 10, `${behind} pictures`);
  assert.ok(waited > 5 && Math.abs(there - PLACES.rackFront.x) < 2, `waited ${waited.toFixed(1)} s, his day took him to ${Math.round(there)}`);
  assert.ok(x0 - spot >= 24, `only ${x0 - spot} pixels beside them`);
  assert.ok(most < 5, `moved ${most.toFixed(1)} pixels from one picture to the next`);
  assert.ok(!one().onlooks && Math.abs(one().ax) < 0.01 && one().x < x0 - WAIT_BESIDE, 'and is let go when he walks on');
  closeScene();
});
check('who stands there as it opens stands beside them from the first picture on', () => {
  errand(PLACES.rackFront.x - 8, PLACES.rackFront.y + 6, [['wait', 30]]); const [[x0, x1]] = sceneGroups('ug');
  run(0.1); // a picture is not drawn at every call
  for (let i = 0; i < 40; i++) { run(0.05); const x = seenAt(one()); assert.ok(x <= x0 - WAIT_BESIDE || x >= x1 + WAIT_BESIDE, `${x}`); assert.equal(shownInScene(one(), 'ug'), 1); }
  closeScene(); run(3);
  assert.deepEqual([!!one().onlooks, Math.abs(one().ax) <= 14], [false, true], 'and is where his day has him after it');
});
check('somebody in the way for whom there is no room beside them is not a ghost in front of them', () => {
  errand(PLACES.rackFront.x, PLACES.rackFront.y + 6, [['wait', 30]]);
  assert.equal(shownInScene({ ...one(), onlooks: 0 }, 'ug'), 0); closeScene();
});
check('who walks to a chair among them sits down in it', () => {
  gameStage.startDay({ dayIndex: 2 }); jumpStage(150); run(1);
  openScene({ id: 'nothing', at: 'muellerSeat', cast: [] });
  const m = PLACES.muellerSeat;
  assert.ok(sceneGroups('og2').length === 1 && !SCENE.people.some(e => e.id === 'kevin'));
  /** Whether somebody who comes in from the right with these steps before them is held beside the scene. */
  const held = after => {
    const p = { id: 'kevin', x: m.x + 40, y: m.y + 6, path: [{ x: m.x + 8, y: m.y }], sit: false, visible: true, ...after };
    let was = false; for (let i = 0; i < 24; i++) { p.x -= 1; stepAside(0.05, [['og2', [CH.mueller, p]]]); was ||= !!p.onlooks; } return was;
  };
  assert.deepEqual([held({ plan: [['wait', 4]] }), held({ plan: [['sit', 1, 'type']] }), held({ act: { steps: [['sit', 1, 'type']] } })], [true, false, false]);
  closeScene();
});
check('and who stands where his day has him by the time they are gone walks over to it, he does not slide', () => {
  errand(545, 130, [['go', 'rackFront'], ['wait', 60]]); run(8);
  assert.ok(one().onlooks && one().ax < -20, `${one().ax}`);
  // the scene goes in the open, without the dark of going on
  const e = { ...one(), onlooks: 0 }; closeScene(); let walked = 0; const legs = new Set();
  for (let i = 0; i < 40; i++) { const was = one().ax; run(0.05); if (Math.abs(was) > 14 && Math.abs(one().ax - was) > 0.4) { walked++; assert.equal(one().strolls, 1, `slides at ${Math.round(one().ax)}`); legs.add(painted({ ...e, strolls: 1, ax: one().ax })); } }
  assert.ok(walked > 3 && legs.size > 2, `${walked} pictures, ${legs.size} of them different`);
  assert.deepEqual([one().strolls, Math.abs(one().ax) <= 14], [0, true]);
});
check('in the dark of going on nobody has to walk over: they are there', () => {
  errand(545, 130, [['go', 'rackFront'], ['wait', 60]]); run(8);
  assert.ok(one().ax < -20); closeScene(); stepAside(0.05, [['ug', [one()]]], true);
  assert.deepEqual([one().onlooks, one().strolls, Math.abs(one().ax) <= 14], [0, 0, true]);
});
check('and with no scene nobody waits for one', () => { run(2); assert.deepEqual([...housePeople(), ...Object.values(CH)].filter(p => p.onlooks).map(p => p.id), []); });

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
