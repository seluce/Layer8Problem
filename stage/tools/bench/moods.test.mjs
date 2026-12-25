// How people show what they feel (src/art/moods.js): every pose of feeling
// has several moves, everybody takes their own first, two beside each other
// never the same, and a sitter's hand never hangs below the seat. That two in
// a scene differ is looked at in every scene of the game by acts.test.mjs.
// node tools/bench/moods.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

const noop = () => {};
const painted = [];
const ctx = fakeContext({ fillRect: (x, y, w, h) => painted.push([x, y, w, h, ctx.fillStyle]) });
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = () => 1;
globalThis.cancelAnimationFrame = noop;

const M = await import('../../src/art/moods.js');
const { FACE_OF, ICONS, armsFor, drawChar } = await import('../../src/art/figures.js');
const { LEGS, PAL, SHEETS, drawInto } = await import('../../src/art/sprites.js');
const { CH } = await import('../../src/sim/state.js');
const { mountStage } = await import('../../src/embed.js');
const FIG = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const TABLES = [...Object.entries(M.POSE_MOVES).map(([k, t]) => [k, t, true]), ...Object.entries(M.MOOD_MOVES).map(([k, t]) => [k, t, false])];
const POSES = ['idle', ...new Set([...FIG.slice(FIG.indexOf('export function armsFor'), FIG.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1]))];
const somebody = (id, set = {}) => ({ ...CH[id] ?? CH.kevin, id, x: 100, y: 150, floor: 'og2', dir: 1, pose: 'idle', path: [], walkT: 0, bob: 0, lift: 0, sit: false, talk: 0, blink: 0, red: 0, emote: null, emoteAge: 0, gest: null, gestT: 0, mood: null, prop: null, visible: true, off: false, ...set });
/** What is painted for them at `t`, and which move it was. */
const shown = (c, t) => { painted.length = 0; drawInto(ctx); drawChar(c, t); drawInto(null); return JSON.stringify(painted); };
const moveNow = c => M.movesNow().find(([p]) => p === c)?.[1] ?? null;
const afresh = () => { M.resetMoves(); M.DONE.clear(); };

console.log('\nOnly the game');
const before = POSES.map(pose => shown(somebody('kevin', { pose }), 7.3));
check('the recorded pages show what they always did, and nobody is remembered', () => {
  assert.equal(M.MOODS.on, false);
  assert.deepEqual(M.movesNow(), []);
  assert.doesNotMatch(readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8'), /MOODS|moods\.js/);
});
mountStage(el());
// this bench reads what is painted, pixel by pixel (sheets.test.mjs has the other way)
SHEETS.kept = false;
check('the game has them', () => assert.equal(M.MOODS.on, true));
check('and changes nothing about a pose that feels nothing', () => {
  const changed = POSES.filter((pose, i) => { afresh(); return shown(somebody('kevin', { pose }), 7.3) !== before[i]; });
  assert.deepEqual(changed.filter(p => !M.POSE_MOVES[p]), []);
  assert.ok(changed.length >= 6, `only ${changed} look different`);
});

console.log('\nThe tables');
check('every pose of feeling is one art/figures.js has arms for, every mood a bubble or a scene\'s', () => {
  assert.deepEqual(Object.keys(M.POSE_MOVES).filter(k => !POSES.includes(k)), []);
  const lasting = FIG.match(/const MOOD_HANDS = \{([^}]+)\}/)[1].match(/'([^']+)'/g).map(s => s.slice(1, -1));
  assert.deepEqual(Object.keys(M.MOOD_MOVES).filter(k => !(k in ICONS) && !lasting.includes(k)), []);
  assert.deepEqual(lasting.filter(k => !M.MOOD_MOVES[k]), []);
  assert.deepEqual(Object.keys(FACE_OF).filter(k => ICONS[k] && FACE_OF[k] && k !== 'zzz' && !M.MOOD_MOVES[k]), [], 'a bubble with a face of its own and no move');
});
check('three moves and more each, and two are left to whoever sits, or holds something, or both', () => {
  const few = [];
  for (const [k, t, pose] of TABLES) {
    const all = Object.values(t), sits = all.filter(m => !m.up), holds = all.filter(m => !m.free);
    if (all.length < 3 || sits.length < 2) few.push(`${k} ${all.length} ${sits.length}`);
    // over a bubble nobody holds anything: the hands keep what they have
    if (pose && holds.filter(m => !m.up).length < 2) few.push(`${k} sitting with something in the hand`);
  }
  assert.deepEqual(few, []);
});
check('everybody\'s own ways are moves there are, for all eight of the house', () => {
  const bad = [];
  for (const [id, row] of Object.entries(M.STYLE)) { if (!PAL[id]) bad.push(id); for (const [k, list] of Object.entries(row)) { const t = M.POSE_MOVES[k] ?? M.MOOD_MOVES[k]; for (const n of list) if (!t?.[n]) bad.push(`${id} ${k} ${n}`); } }
  assert.deepEqual(bad, []);
  assert.deepEqual(['mueller', 'kevin', 'chantal', 'elster', 'markus', 'wichtig', 'egon', 'gabi'].filter(id => !M.STYLE[id]?.cheer || !M.STYLE[id]?.yell || !M.STYLE[id]?.anger || !M.STYLE[id]?.sad), []);
});
check('a move stays with the body: hands within an arm, the head on the neck, legs there are', () => {
  const bad = [];
  for (const [k, t] of TABLES) for (const [n, m] of Object.entries(t)) for (let s = 0; s < 8; s += 0.05) {
    const a = m.at(s), hands = [a.front, a.back].filter(Boolean);
    if (!a.front || hands.some(h => !h.every(Number.isInteger) || Math.hypot(...h) > 21)) bad.push(`${k} ${n} ${s.toFixed(2)} hand ${JSON.stringify(hands)}`);
    if (a.head && (!a.head.every(Number.isInteger) || Math.max(...a.head.map(Math.abs)) > 2)) bad.push(`${k} ${n} head ${a.head}`);
    if (a.legs && !LEGS[a.legs]) bad.push(`${k} ${n} legs ${a.legs}`);
    if ((a.hop ?? 0) < 0 || (a.hop ?? 0) > 6 || Math.abs(a.sink ?? 0) > 1) bad.push(`${k} ${n} hop ${a.hop} sink ${a.sink}`);
    if ((a.hop > 1 || a.turn) && !m.up && s > 0.3) bad.push(`${k} ${n} leaves the ground and is not marked`);
  }
  assert.deepEqual([...new Set(bad)].slice(0, 8), []);
});
check('no two moves of a kind look the same', () => {
  const twice = [];
  for (const [k, t, pose] of TABLES) {
    const seen = new Map();
    for (const n of Object.keys(t)) {
      const c = somebody('kevin', pose ? { pose: k } : { emote: k }), was = M.STYLE.kevin[k];
      M.STYLE.kevin[k] = [n]; M.ORDER.clear(); afresh();
      const film = [0, 0.1, 0.25, 0.4, 0.55, 0.7, 1, 1.4].map(s => shown(c, 20 + s)).join();
      if (moveNow(c)?.name !== n) twice.push(`${k} ${n} is not what is drawn`);
      if (seen.has(film)) twice.push(`${k} ${n} = ${seen.get(film)}`);
      seen.set(film, n);
      if (was) M.STYLE.kevin[k] = was; else delete M.STYLE.kevin[k];
    }
  }
  M.ORDER.clear(); assert.deepEqual(twice, []);
});

console.log('\nWho does which');
check('two beside each other never do the same, one far off or upstairs may', () => {
  const twins = [];
  for (const [k, , pose] of TABLES) for (const [a, b] of [['kevin', 'kevin'], ['mueller', 'egon'], ['wichtig', 'chantal']]) {
    const feel = pose ? { pose: k } : { emote: k }; afresh();
    for (let go = 0; go < 8; go++) {
      const p = somebody(a, feel), q = somebody(b, { ...feel, x: 124 });
      const t = 10 + go * 5; shown(p, t); shown(q, t);
      if (moveNow(p).move === moveNow(q).move) twins.push(`${k} ${a} ${b} ${moveNow(p).name}`);
    }
  }
  assert.deepEqual(twins, []);
  afresh(); const p = somebody('kevin', { pose: 'cheer' }), far = somebody('kevin', { pose: 'cheer', x: 700 }), up = somebody('kevin', { pose: 'cheer', floor: 'og3' });
  shown(p, 1); M.DONE.clear(); shown(far, 1); M.DONE.clear(); shown(up, 1);
  assert.deepEqual([moveNow(far).name, moveNow(up).name], [moveNow(p).name, moveNow(p).name], 'people who cannot see each other mind each other');
});
check('whoever a cut puts on another floor in the middle of a move minds who stands there', () => {
  // (Gabi still pointing at the reception, and the answer had her upstairs beside
  // Elster, who was pointing the same way: rep_gabi_simple_good_2b)
  afresh(); const p = somebody('gabi', { pose: 'point', floor: 'eg' }), q = somebody('gabi', { pose: 'point', floor: 'og1', x: 124 });
  shown(p, 1); M.DONE.clear(); shown(q, 1);
  assert.equal(moveNow(p).name, moveNow(q).name, 'they never were the same');
  p.floor = 'og1'; shown(q, 1.05); shown(p, 1.05);
  assert.notEqual(moveNow(p).name, moveNow(q).name);
  const now = moveNow(p).name; shown(q, 1.1); shown(p, 1.1); assert.equal(moveNow(p).name, now, 'begun anew in every picture');
});
check('a mirror shows the move and does not end it', () => {
  afresh(); const c = somebody('mueller', { emote: 'sweat', x: 100 }), copy = () => ({ ...c, self: c, mirrored: true, y: 120, emote: null });
  shown(c, 5); const first = moveNow(c).since;
  for (let i = 1; i < 10; i++) { shown(copy(), 5 + i / 20); assert.ok(moveNow(c), 'ended by the mirror'); shown(c, 5 + i / 20); }
  assert.equal(moveNow(c).since, first, 'begun anew');
  // his arms there are his arms here
  const arms = p => { shown(p, 5.5); return [p.nearArm[0][0], p.nearArm.at(-1)[0], p.nearArm.at(-1)[1] - p.nearArm[0][1]]; };
  assert.deepEqual(arms(copy()), arms(c));
});
check('in a crowd with more people than moves nobody has a twin beside them, and twins are out of step', () => {
  const bad = [], few = Object.values(M.POSE_MOVES.cheer).filter(m => !m.free).length; let twins = 0;
  for (const k of ['cheer', 'yell', 'cross']) for (let go = 0; go < 6; go++) {
    afresh(); const row = Array.from({ length: 9 }, (_, i) => somebody(['clerk1', 'kevin', 'lena', 'egon', 'gabi'][(i + go) % 5], { pose: k, prop: 'mug', shows: 'mug', x: 60 + i * 16 }));
    for (const c of row) shown(c, 5);
    row.forEach((c, i) => row.slice(i + 1).forEach((q, j) => { const a = moveNow(c), b = moveNow(q); if (a.move !== b.move) return; twins++; if (!j) bad.push(`${k} ${a.name} side by side`); if (a.since === b.since) bad.push(`${k} ${a.name} in step`); }));
  }
  assert.ok(few < 9 && twins > 0, 'no crowd'); assert.deepEqual(bad, []);
});
check('their own way first, and the next time another, until they have been through them all', () => {
  for (const id of Object.keys(M.STYLE)) for (const k of ['cheer', 'yell', 'cross']) {
    afresh(); const c = somebody(id), names = [], n = Object.keys(M.POSE_MOVES[k]).length;
    for (let i = 0; i < n; i++) { c.pose = k; shown(c, i * 3); shown(c, i * 3 + 0.05); names.push(moveNow(c).name); c.pose = 'idle'; shown(c, i * 3 + 0.1); }
    assert.equal(names[0], M.STYLE[id][k][0], `${id} ${k}`);
    assert.equal(new Set(names).size, n, `${id} ${k}: ${names}`);
  }
});
check('a move is seen through: the same one for as long as the feeling lasts', () => {
  afresh(); const c = somebody('egon', { pose: 'yell' }); shown(c, 0); const first = moveNow(c).name;
  for (let t = 0.05; t < 6; t += 0.05) { shown(c, t); assert.equal(moveNow(c).name, first, `changes at ${t}`); }
});
check('a new bubble of the same kind is a new move, an old one is not', () => {
  afresh(); const c = somebody('gabi', { emote: '!', emoteAge: 0 }); shown(c, 0); const first = moveNow(c).name;
  c.emoteAge = 1.5; shown(c, 0.4); assert.equal(moveNow(c).name, first);
  c.emoteAge = 0.05; shown(c, 0.45); assert.notEqual(moveNow(c).name, first);
});
check('somebody drawn as a copy, in the cabin, keeps their move', () => {
  afresh(); const c = somebody('kevin', { emote: 'anger' }), names = new Set();
  for (let t = 0; t < 2; t += 0.05) { shown({ ...c, self: c, x: 330 }, t); names.add(moveNow(c)?.name); }
  assert.equal(names.size, 1, [...names].join());
  assert.equal(M.movesNow().length, 1);
  let copies = 0;
  for (const dir of ['art', 'render']) for (const f of readdirSync(new URL(`../../src/${dir}/`, import.meta.url)).filter(n => n.endsWith('.js'))) for (const line of readFileSync(new URL(`../../src/${dir}/${f}`, import.meta.url), 'utf8').split('\n')) if (/drawChar\(\{/.test(line)) { copies++; assert.match(line, /drawChar\(\{[^}]*\bself\b/, `${f}: a copy that says not whose it is`); }
  assert.ok(copies >= 5, `only ${copies} copies found`);
});
check('hands that hold something keep it, and hands at work are left alone', () => {
  afresh();
  const both = [];
  for (const [k, t] of Object.entries(M.POSE_MOVES)) { afresh(); for (let go = 0; go <= Object.keys(t).length; go++) { const c = somebody('kevin', { pose: k, shows: 'mug', prop: 'mug' }); shown(c, go * 4); if (moveNow(c).move.free) both.push(`${k} ${moveNow(c).name}`); } }
  assert.deepEqual(both, [], 'a move for two free hands with a mug in one');
  for (const pose of ['type', 'phone', 'drink']) { afresh(); const w = somebody('kevin', { pose, emote: 'anger' }); shown(w, 0); assert.equal(moveNow(w), null, pose); }
  afresh(); const h = somebody('kevin', { emote: 'anger', prop: 'mug', shows: 'mug' }); shown(h, 0); assert.equal(moveNow(h), null, 'a bubble takes the mug out of the hand');
});

console.log('\nOn a chair');
const SEAT = 8;
check('no hand hangs below the seat, whatever they do', () => {
  const bad = [];
  for (const pose of POSES) for (const prop of [null, 'mug', 'phone', 'papers']) for (let t = 0; t < 4; t += 0.15) {
    const a = armsFor(somebody('kevin', { sit: true, pose, prop, y: 150 }), t, false);
    for (const k of ['front', 'back']) if (a[k]?.[1] >= SEAT) bad.push(`${pose} ${prop} ${k} ${a[k]}`);
  }
  assert.deepEqual([...new Set(bad)], []);
});
check('nor in any move, and nobody leaves the chair for joy', () => {
  // what a sitter is painted with, held against one with the hands in the lap:
  // nothing of an arm below the seat (the legs are the same in both)
  const bad = [];
  for (const [k, t, pose] of TABLES) for (const n of Object.keys(t).filter(n => !t[n].up)) {
    const c = somebody('kevin', { sit: true, ...(pose ? { pose: k } : { emote: k }) }), was = M.STYLE.kevin[k];
    M.STYLE.kevin[k] = [n]; M.ORDER.clear(); afresh();
    const low = list => JSON.parse(list).filter(([, y, , h]) => y + h > c.y - 3).map(r => r.slice(0, 4)).join(';');
    const rest = low(shown(somebody('kevin', { sit: true }), 0));
    for (let s = 0; s < 2.5; s += 0.1) { const now = low(shown(c, 30 + s)); if (now !== rest) { bad.push(`${k} ${n} ${s.toFixed(1)}`); break; } }
    if (moveNow(c)?.name !== n) bad.push(`${k} ${n} is not what is drawn`);
    if (was) M.STYLE.kevin[k] = was; else delete M.STYLE.kevin[k];
  }
  M.ORDER.clear(); assert.deepEqual(bad, []);
});

check('a sitter is never given a move that needs legs', () => {
  const up = [];
  for (const [k, t, pose] of TABLES) { afresh(); for (let go = 0; go < Object.keys(t).length + 1; go++) { const c = somebody('kevin', { sit: true, ...(pose ? { pose: k } : { emote: k }) }); shown(c, go * 4); if (moveNow(c).move.up) up.push(`${k} ${moveNow(c).name}`); } }
  assert.deepEqual(up, []);
});

// ---------- hands on the desk ----------
// A desk is drawn over whoever sits at it, its top as high as their shoulder:
// everybody who typed had their hands under the wood, and they showed again
// below it (the operator, 22.12.2026).
console.log('\nAt a desk');
const { DESK_SEATS, DESK_EDGE, DESK_TOP, SHOULDER, atDesk } = await import('../../src/art/figures.js');
const { PLACES } = await import('../../src/sim/places.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { DESKS } = await import('../../src/sim/state.js');
const { ITEM_DRAW } = await import('../../src/art/furniture.js');
const { drawDesk } = await import('../../src/render/live.js');
const deskItems = [...DESKS.map(d => ({ floor: 'og2', d, draw: () => drawDesk(d, 0) })), ...Object.entries(STOREYS).flatMap(([floor, s]) => (s.items ?? []).filter(i => i.k === 'desk').map(d => ({ floor, d, draw: () => ITEM_DRAW.desk(d, []) })))];
const deskAt = P => deskItems.find(({ floor, d }) => floor === P.floor && Math.abs(d.x - P.x) < 1 && Math.abs(d.y - P.y) < 2);
check('the seats with a desk are the ones a desk is drawn at', () => {
  assert.deepEqual(Object.keys(PLACES).filter(n => deskAt(PLACES[n])).filter(n => !DESK_SEATS.some(s => ['floor', 'x', 'y'].every(k => PLACES[s][k] === PLACES[n][k]))), [], 'a desk where the hands go through the wood');
  assert.deepEqual(DESK_SEATS.filter(n => !PLACES[n] || !deskAt(PLACES[n])), [], 'a seat without its desk');
  assert.ok(DESK_SEATS.length >= 13);
});
// the top edge of a desk beside the keyboard, and where its wood begins
const topOf = P => { painted.length = 0; drawInto(ctx); deskAt(P).draw(); drawInto(null); return Math.round(Math.min(...painted.filter(([x, , w]) => x <= P.x + 6 && x + w > P.x + 6).map(([, y]) => y))); };
const sitter = (name, set) => { const P = PLACES[name]; return somebody('kevin', { sit: true, floor: P.floor, x: P.x, y: P.y, ...set }); };
/** Skin painted below the desk's top, past its edge: a hand through the wood
 *  (a hand in the lap ends at the edge, a pixel past it at most). */
const through = (name, set, t, top) => { afresh(); shown(sitter(name, set), t); return painted.filter(([x, y, w, h, col]) => col === PAL.kevin.S && x + w > PLACES[name].x + DESK_EDGE + 1 && y + h > top); };
check('no hand of a sitter goes through the desk, whatever they do there and however they feel', () => {
  const bad = new Set();
  for (const name of DESK_SEATS) {
    const top = topOf(PLACES[name]);
    for (const pose of POSES.filter(p => p !== 'sleep')) for (const t of [0.05, 0.31, 0.77, 1.4]) if (through(name, { pose }, t, top).length) bad.add(`${pose} at ${name}`);
    for (const emote of Object.keys(M.MOOD_MOVES)) for (const t of [0.05, 0.31, 0.77, 1.4, 2.2]) if (through(name, { pose: 'type', emote, emoteT: 2, emoteAge: 0.4 }, t, top).length) bad.add(`${emote} at ${name}`);
  }
  assert.deepEqual([...bad], []);
});
check('who types has both hands on the keyboard, one and then the other', () => {
  for (const name of DESK_SEATS) {
    const top = topOf(PLACES[name]), sh = Math.round(PLACES[name].y) + 3 + SHOULDER.y, seen = { type: new Set(), typefast: new Set() };
    for (const pose of Object.keys(seen)) for (let t = 0; t < 1.2; t += 0.03) {
      const { front, back } = armsFor(sitter(name, { pose }), t, false);
      for (const [x, y] of [front, back]) assert.ok(x >= 8 && x <= 16 && sh + y + 2 <= top + 1 && sh + y + 5 >= top, `${pose} at ${name}: a hand at ${x}, ${sh + y}, the top at ${top}`);
      assert.ok(back[0] > front[0], `${pose} at ${name}: one hand on the other`);
      seen[pose].add(`${front[1]} ${back[1]}`);
    }
    for (const pose of Object.keys(seen)) assert.ok(seen[pose].size >= 2, `${pose} at ${name}: the hands lie still`);
  }
});
check('only there: on a bench, in the canteen or turned away the hands stay where they were', () => {
  const P = PLACES.lenaSeat;
  for (const set of [{ x: P.x + 20 }, { floor: 'eg' }, { dir: -1 }, { sit: false }, { ground: true }]) assert.ok(!atDesk(sitter('lenaSeat', set)), JSON.stringify(set));
  assert.ok(atDesk(sitter('lenaSeat', {})) && DESK_TOP < 0);
});

console.log(failures ? `\n${failures} failed` : '\nall moods checks ok');
process.exit(failures ? 1 : 0);
