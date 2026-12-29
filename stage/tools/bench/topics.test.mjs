// What the talk is about, as a picture in a bubble (src/art/topics.js,
// src/sim/topics.js): every subject of a scene has one or is known to have
// none, one stands at a time and never beside a feeling, it covers nobody's
// face, and the house does not notice it.
// node tools/bench/topics.test.mjs [--all] [--none]   (exit code 1 on a failure;
// every sixth scene is played, all of them with --all, in as many processes as
// PARTS says, 5 if nothing does; --none names the scenes that showed nothing)
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fakeContext } from './canvas.mjs';

const SHARE = process.argv.find(x => x.startsWith('--share='))?.slice(8).split('/').map(Number);
let a = 11 >>> 0, drawn = 0;
const seed = n => { a = n >>> 0; };
Math.random = () => { drawn++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { TOPIC, TOPICS, TOPIC_PACE, ON_THEIR_MIND, ANYBODYS } = await import('../../src/sim/topics.js');
const TOPIC_AT_HOME = TOPICS.on;
const { NO_PICTURE, TOPICS_DRAWN, bubbleSize, pictureOf } = await import('../../src/art/topics.js');
const { PICS, INKS } = await import('../../src/art/pics.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { ACT } = await import('../../src/sim/acts.js');
const { CH } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { worldY } = await import('../../src/sim/places.js');
const { insetView, pip, view } = await import('../../src/render/live.js');
const { talkersOn } = await import('../../src/render/topics.js');
const { gameStage, mountStage, playStage, jumpStage, stageEdges } = await import('../../src/embed.js');
const GAME = new URL('../../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const { MOTIFS } = await import(new URL('engine/motifs.js', GAME));
const events = [];
for (const pool of POOL_NAMES) for (const e of [(await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]].flat()) if (e?.id && e.text !== undefined && !String(e.id).startsWith('tut_')) events.push({ pool, e });

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 24).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(); } };
mountStage(el()); stageEdges({ top: 20, right: 0, bottom: 90, left: 0 }); playStage(true);
gameStage.startDay({ dayIndex: 3 }); jumpStage(150);

const DAY = process.argv.find(x => x.startsWith('--day='))?.slice(6);
if (DAY) {
  TOPICS.on = DAY === 'on'; seed(5); drawn = 0; let told = 0;
  for (const id of ['cof_mold_1', 'sq_cake_1', 'call_kalt_1']) { const { pool, e } = events.find(x => x.e.id === id); gameStage.event('open', id, { pool, char: e.char ?? null, about: MOTIFS[id] }); run(8, () => { if (TOPIC.p) told++; }); gameStage.event('answer', id, { index: 0 }); run(4); gameStage.event('close', id); run(6); }
  process.stdout.write(JSON.stringify({ told, drawn, seen: [...Object.values(CH), ...Object.values(HOUSE)].map(p => [p.id, p.x, p.y, p.pose, p.talk]) })); process.exit(0);
}
if (SHARE) {
  const [k, n] = SHARE, found = { told: [], none: [], bad: [], faces: 0, wires: 0, insets: 0, stood: 0 };
  for (const [i, { pool, e }] of events.entries()) {
    if (i % n !== k) continue;
    const party = pool === 'party'; if (party) continue;
    seed([...e.id].reduce((s, x) => (s * 31 + x.charCodeAt(0)) >>> 0, 7));
    let was = null, since = 0, last = -99, at = 0, seen = 0, covers = false;
    const look = () => {
      at += 0.05;
      const { p, box } = TOPIC;
      if (p && p !== was) { seen++; since = at; if (at - last < 1) found.bad.push(`${e.id} two at once`); if (TOPIC.wire) found.wires++; }
      if (p) {
        if (p.emote) found.bad.push(`${e.id} over a feeling`);
        if (!p.visible) found.bad.push(`${e.id} over nobody`);
        if (at - since > TOPIC_PACE.most + 0.1) found.bad.push(`${e.id} stands ${(at - since).toFixed(1)}`);
        if (box) {
          found.stood++;
          const floor = p.floor ?? 'og2', [l, t, w, h] = box;
          for (const o of talkersOn(floor)) if (o !== p && o.head && l + 1 < o.head[0] + 5 && l + w - 1 > o.head[0] - 5 && t + h > o.head[1] + 2 && t < o.head[1] + 10) covers = true;
          if (SCENE.line?.floor === floor && floor !== SCENE.floor && pip.a >= 1) { found.insets++; const v = insetView(pip.line), Y = worldY(floor, t); if (l < v.x0 || l + w > v.x0 + v.vw || Y < v.y0 || Y + h > v.y0 + v.vh) found.bad.push(`${e.id} outside the corner ${[l - v.x0, Y - v.y0, w, h].map(Math.round)}`); }
        }
        last = at;
      }
      was = p;
    };
    gameStage.event('open', e.id, { pool, char: e.char ?? null, loc: e.loc ?? null, about: MOTIFS[e.id] ?? null });
    run(9, look);
    if (covers) found.faces++;
    if (e.opts?.length) { gameStage.event('answer', e.id, { index: 0, m: 5, l: 0, a: 0, b: 0 }); run(4, look); }
    if (pictureOf(MOTIFS[e.id])) found[seen ? 'told' : 'none'].push(e.id);
    gameStage.event('close', e.id); run(0.6);
  }
  found.bad = [...new Set(found.bad)];
  process.stdout.write(JSON.stringify(found)); process.exit(0);
}

console.log('\nThe pictures');
const motifs = [...new Set(Object.values(MOTIFS))], { OWN, SAME } = TOPICS_DRAWN;
check('every subject of a scene has a picture, or is on the list of those without', () => {
  assert.deepEqual(motifs.filter(m => !pictureOf(m) === !NO_PICTURE.includes(m)), []);
});
check('every picture is used, drawn in inks there are, whole, and small enough for a bubble', () => {
  const used = new Set([...motifs, ...Object.values(ON_THEIR_MIND).flat(), ...ANYBODYS]);
  assert.deepEqual([...Object.keys(OWN), ...Object.keys(SAME)].filter(k => !used.has(k)), []);
  assert.deepEqual(Object.entries(SAME).filter(([k, v]) => OWN[k] || !(PICS[v] ?? OWN[v])).map(([k]) => k), []);
  assert.deepEqual(Object.entries(OWN).filter(([, g]) => g.some(r => r.length !== g[0].length || [...r].some(c => c !== '.' && !INKS[c]))).map(([k]) => k), []);
  assert.deepEqual([...used].filter(m => pictureOf(m)).map(m => [m, ...bubbleSize(pictureOf(m))]).filter(([, w, h]) => w > 24 || h > 20), []);
});
check('what somebody has on their mind can be drawn, and they are somebody', () => {
  assert.deepEqual([...Object.values(ON_THEIR_MIND).flat(), ...ANYBODYS].filter(m => !pictureOf(m)), []);
  assert.deepEqual(Object.keys(ON_THEIR_MIND).filter(id => !CH[id] && !HOUSE[id]), []);
});

console.log('\nThe game, and nobody else');
check('it is off until the game draws, and the game hands over what a scene is about, in its film too', () => {
  assert.equal(TOPIC_AT_HOME, false); assert.equal(TOPICS.on, true);
  assert.doesNotMatch(readFileSync(new URL('../../src/main.js', import.meta.url), 'utf8'), /topics/i);
  for (const f of ['engine_stage.js', 'engine_film.js']) assert.match(readFileSync(new URL(`engine/${f}`, GAME), 'utf8'), /about: MOTIFS\[/, f);
});
const alone = (...args) => new Promise((yes, no) => execFile(process.execPath, [fileURLToPath(import.meta.url), ...args], { maxBuffer: 1 << 26 }, (err, out, text) => { try { yes(JSON.parse(out.slice(out.lastIndexOf('{"told"')))); } catch { no(new Error(`${err?.message} ${text.slice(-600)}`)); } }));
const PARTS = Math.max(1, +(process.env.PARTS ?? 5)), MOST = process.argv.includes('--all') ? 1 : 6;
const [withIt, without, ...parts] = await Promise.all([alone('--day=on'), alone('--day=off'), ...Array.from({ length: PARTS }, (_, k) => alone(`--share=${k * MOST}/${PARTS * MOST}`))]);
check('the house plays the same with it and without: no die, nobody anywhere else', () => {
  assert.ok(withIt.told > 0, 'nothing was shown'); assert.equal(without.told, 0); assert.equal(withIt.drawn, without.drawn); assert.deepEqual(withIt.seen, without.seen);
});
check('on an ordinary day somebody shows one now and then, and not all the time', () => {
  seed(9); gameStage.startDay({ dayIndex: 1, run: 'u' }); jumpStage(90); let n = 0, was = null; const who = new Set();
  run(240, () => { if (TOPIC.p && TOPIC.p !== was) { n++; who.add(TOPIC.p.id); } was = TOPIC.p; });
  assert.ok(n >= 2 && n <= 240 / TOPIC_PACE.day + 1, `${n} in four minutes`);
});

console.log('\nEvery scene');
const all = parts.reduce((s, p) => Object.fromEntries(Object.keys(p).map(k => [k, Array.isArray(p[k]) ? [...s[k], ...p[k]] : s[k] + p[k]])));
console.log(`      ${all.told.length} of ${all.told.length + all.none.length} scenes with a picture show it, ${all.wires} out of a receiver; ${all.faces} hide somebody's face for a moment`);
if (process.argv.includes('--none')) console.log(all.none.join(' '));
check('one at a time, never with a feeling, never longer than it says, and in the corner of a call wholly inside it', () => assert.deepEqual(all.bad.slice(0, 20), []));
check('most scenes in which somebody speaks show what it is about', () => assert.ok(all.told.length > (all.told.length + all.none.length) * 0.4, `${all.told.length} of ${all.told.length + all.none.length}`));
check('hardly any of them covers a face', () => assert.ok(all.faces < all.told.length * 0.04, `${all.faces}`));
console.log(failures ? `\n${failures} failed\n` : '\nThe topics are in order\n');
process.exit(failures ? 1 : 0);
