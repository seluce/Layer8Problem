// The played scenes (src/sim/acts.js, src/staging/acts*.js), through the
// game's own entry and without a browser: every script is run from its
// opening into each of its answers, and drawn.
// node tools/bench/acts.test.mjs ['call_|sq_noise']   (exit code 1 on a failure;
// with the beginnings of ids only those are played. The playing is shared out
// to as many processes as PARTS says, 8 if nothing does)
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { fakeContext } from './canvas.mjs';
import { excuseEvents } from './excuses.mjs';
import { favourEvents } from './favours.mjs';

/** '3/8' in a process that plays its share and says what it found. */
const SHARE = process.argv.find(x => x.startsWith('--share='))?.slice(8).split('/').map(Number);
if (SHARE) console.log = () => {};

let a = 11 >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a canvas that draws nothing, and frames that come when they are asked for
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop }, append: noop });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { CH, HELD } = await import('../../src/sim/state.js');
const { HOUSE, AWAY } = await import('../../src/sim/offstage.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { WALKERS, WALKONS } = await import('../../src/sim/walkons.js');
const { FLOORS, PLACES, PLACE_ROWS, SETS, isSet, worldY } = await import('../../src/sim/places.js');
const { WW } = await import('../../src/sim/world.js');
const { OUTSIDE, X_RIGHT } = await import('../../src/sim/places.js');
const { NEAR, movesNow } = await import('../../src/art/moods.js');
const { BOX } = await import('../../src/week/calendar.js');
const { hooks } = await import('../../src/core/hooks.js');
const { GESTURES, REACT_KINDS } = await import('../../src/sim/reactions.js');
const { ACT, ACTS, actExtras, actThings, deskShows, openAct, thingX } = await import('../../src/sim/acts.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { ALONG, HELPS, PEACE } = await import('../../src/staging/acts-favours.js');
const { IN_HAND } = await import('../../src/art/inhand.js');
const { COMES, comers } = await import('../../src/staging/comes.js');
const { STAGING, stagingFor } = await import('../../src/staging/index.js');
const { SITE_THINGS } = await import('../../src/art/site.js');
const { EFFECTS } = await import('../../src/art/effects.js');
const themeLeft = await import('../../src/sim/theme-left.js');
const { SLIDE_NAMES } = await import('../../src/art/slides.js');
const { INKS, PICS } = await import('../../src/art/pics.js');
const { PAL } = await import('../../src/art/sprites.js');
const { WEARS } = await import('../../src/render/marks.js');
const { LOWS, armsFor, depthOf, inFront, inOtherHand, scriptedProp } = await import('../../src/art/figures.js');
const { STOREYS } = await import('../../src/art/floors.js');
const { cam, cut, insetView } = await import('../../src/render/live.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 60).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(i / 20); } };

const GAME = new URL('../../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const events = new Map();
for (const pool of POOL_NAMES) for (const e of [(await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]].flat()) if (e?.id) events.set(e.id, { pool, e });
// the development talk, in no pool either (src/engine/engine_talk.js)
for (const e of (await import(new URL('data/de/data_talk.js', GAME))).talk.evening) events.set(e.id, { pool: 'talk', e: { char: 'Dr. Wichtig', ...e } });
// the tutorial's, which belong to no pool: each under the button it explains
for (const e of (await import(new URL('data/de/data_tutorial.js', GAME))).tutorial) events.set(e.id, { pool: { sidequest: 'sidequests' }[e.type] ?? e.type, e });
for (const [id, row] of [...await favourEvents('de'), ...await excuseEvents('de')]) events.set(id, row);

console.log('\nNobody plays until the game says so');
check('without ACTS.on a scene is set and not played', () => { SCENE.id = 'sq_noise_1'; openAct('sq_noise_1'); assert.equal(ACT.id, null); SCENE.id = null; });

mountStage(el());
playStage(true);
gameStage.startDay({ dayIndex: 3 });
jumpStage(150);

console.log('\nThe scripts');
const lines = Object.entries(STAGE_ACTS);
const parts = lines.flatMap(([id, row]) => [[id, '', row], ...['nodes', 'after'].flatMap(w => Object.entries(row[w] || {}).map(([k, p]) => [id, `/${k}`, p]))]);
const steps = parts.flatMap(([id, k, p]) => Object.entries(p.play || {}).flatMap(([who, list]) => list.map((st, i) => ({ at: `${id}${k} ${who}[${i}]`, st, id, who, p }))));
check('every script belongs to an event of the game', () => assert.deepEqual(lines.filter(([id]) => !events.has(id)).map(([id]) => id), []));
check('every answer it has a part for is one the event gives', () => {
  const bad = lines.flatMap(([id, row]) => { const e = events.get(id)?.e; return Object.keys(row.after || {}).filter(k => !(k === 'fail' ? e?.fail : e?.opts ? e.opts[+k] : e?.results?.[k])).map(k => `${id}/${k}`); });
  bad.push(...lines.flatMap(([id, row]) => Object.keys(row.nodes || {}).filter(k => !events.get(id)?.e.nodes?.[k]).map(k => `${id}/${k}`)));
  assert.deepEqual(bad, []);
});
const WORDS = { glide: ['number'], lift: ['number'], roll: ['number'], go: ['number', 'number?'], to: ['number', 'number'], put: ['number', 'number?'], home: [], face: ['any'], sit: [], ground: [], huddle: [], crouch: [], kneel: [], knees: [], crawl: [], bent: [], lie: [], feetup: [], stand: [], hide: [], show: [], pose: ['string', 'any?'], gest: ['string', 'number?', 'string?'], speed: ['number'], say: ['number'], emote: ['string', 'number?'], wait: ['number'], wear: ['any?'], loop: [], again: [] };
check('every step is a word with its numbers', () => {
  const ok = (v, want) => (want.endsWith('?') && v === undefined) || want.startsWith('any') || typeof v === want.replace('?', '');
  assert.deepEqual(steps.filter(({ st: [k, ...v] }) => !WORDS[k] || v.length > WORDS[k].length || WORDS[k].some((w, i) => !ok(v[i], w))).map(s => `${s.at} ${JSON.stringify(s.st)}`), []);
});
const figures = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
const poses = new Set(['idle', ...[...figures.slice(figures.indexOf('export function armsFor'), figures.indexOf('export const HANDSET')).matchAll(/case '(\w+)'/g)].map(m => m[1])]);
const props = new Set([...figures.slice(figures.indexOf('export function prop(')).matchAll(/case '(\w+)'/g)].map(m => m[1]).concat(Object.keys(IN_HAND)));
// who comes into a scene for a favour has steps of their own (src/staging/acts-favours.js)
const helping = [...['egon', 'elster'].flatMap(id => [0, 1].flatMap(i => [...[true, false].map(hook => [`help ${id}/${i}`, HELPS[id][i]({ prop: 'tape', hook })]), [`along ${id}/${i}`, ALONG[id][i]()]])), ...Object.entries(PEACE).map(([k, f]) => [`peace ${k}`, f()])].flatMap(([at, list]) => list.map((st, i) => ({ at: `${at}[${i}]`, st })));
check('every pose, gesture, face and thing in a hand is drawn', () => {
  const bad = [...steps, ...helping].flatMap(({ at, st: [k, u, v, w] }) => [
    k === 'pose' && !poses.has(u) && `${at} pose ${u}`, k === 'pose' && typeof v === 'string' && !props.has(v) && `${at} holds ${v}`,
    k === 'gest' && !GESTURES.includes(u) && `${at} gesture ${u}`, k === 'gest' && w && !props.has(w) && `${at} shows ${w}`, k === 'emote' && !REACT_KINDS.includes(u) && `${at} face ${u}`, k === 'wear' && u && !WEARS[u] && `${at} wears ${u}`].filter(Boolean));
  for (const [id, k, p] of parts) for (const [who, x] of Object.entries({ ...p.extras, ...p.people })) if ((x.pose && !poses.has(x.pose)) || (x.prop && !props.has(x.prop))) bad.push(`${id}${k} ${who}`);
  assert.deepEqual(bad, []);
});
check('what a script puts into a hand is seen there, whatever the pose', () => {
  const bad = [...steps, ...helping].filter(({ st: [k, u, v] }) => k === 'pose' && typeof v === 'string').filter(({ st: [, u, v] }) => { const c = { pose: u, prop: v, shows: v }; return (armsFor(c, 0.3, false).prop || scriptedProp(c)) !== v && inOtherHand(c) !== v; });
  assert.deepEqual(bad.map(s => `${s.at} ${s.st}`), []);
});
check('who plays is in the scene: Müller, its cast, or somebody the script brings', () => {
  const bad = new Set();
  for (const { id, who, p, at } of steps) {
    const { pool, e } = events.get(id), st = stagingFor(pool, id, { char: e.char, loc: e.loc }), row = STAGE_ACTS[id];
    const there = new Set(['mueller', ...st.cast, ...st.walkOn, ...(st.caller ? [st.caller.id] : []), ...st.far.map(f => f.id), ...Object.keys({ ...row.extras, ...row.people, ...p.extras, ...p.people, ...Object.assign({}, ...Object.values(row.nodes || {}).flatMap(n => [n.extras, n.people])) }), ...(COMES[id]?.open ? comers(COMES[id].open).map(c => c.id) : []), ...Object.values(st.showOut || {}).flat()]);
    if (!there.has(who)) bad.add(at.replace(/\[.*/, ''));
  }
  assert.deepEqual([...bad], []);
});
check('every extra has a figure, every person is one of the house, every thing a painter', () => {
  const bad = parts.flatMap(([id, k, p]) => [...Object.entries(p.extras || {}).filter(([, x]) => !PAL[x.look]).map(([who, x]) => `${id}${k} ${who}: ${x.look}`),
    ...Object.keys(p.people || {}).filter(who => !CH[who] && !HOUSE[who]).map(who => `${id}${k} ${who}`), ...(p.things || []).filter(th => !SITE_THINGS[th.k] && !EFFECTS[th.k]).map(th => `${id}${k} ${th.k}`)]);
  assert.deepEqual(bad, []);
});
check('every painter is used, and no name stands twice', () => {
  // a theme week puts things down that no script knows: the short carpets, the forty folders
  const { CARPETS, FORTY } = themeLeft, used = new Set([...parts.flatMap(([, , p]) => p.things || []), ...CARPETS, ...FORTY].map(th => th.k));
  assert.deepEqual([...Object.keys(SITE_THINGS), ...Object.keys(EFFECTS)].filter((k, i, all) => !used.has(k) || all.indexOf(k) !== i), []);
});
check('every slide and every small picture a script names is drawn, and none is left over', () => {
  const all = parts.flatMap(([, , p]) => p.things || []), slides = new Set(all.filter(th => th.k === 'slide' || (th.k === 'projection' && SLIDE_NAMES.includes(th.s))).flatMap(th => [th.s, ...(th.then || []).map(([, s]) => s)])), pics = new Set(all.filter(th => th.k === 'pic').map(th => th.p));
  assert.deepEqual([[...slides].filter(s => !SLIDE_NAMES.includes(s)), SLIDE_NAMES.filter(s => !slides.has(s)), [...pics].filter(p => !PICS[p])], [[], [], []]);
  assert.deepEqual(Object.entries(PICS).filter(([, rows]) => rows.some(r => [...r].some(c => c !== '.' && !INKS[c]))).map(([p]) => p), []);
});
check('everything is on a floor of the house, inside it', () => {
  const bad = parts.flatMap(([id, k, p]) => [...Object.values({ ...p.extras, ...p.people }), ...(p.things || []), ...(p.shots || []), ...(p.line ? [p.line] : []), ...(p.view ? [{ floor: 'ug', ...p.view }] : [])].filter(o => !(FLOORS.includes(o.floor) || isSet(o.floor)) || !(o.x >= 0 && o.x <= (SETS[o.floor]?.w ?? WW))).map(o => `${id}${k} ${o.k ?? o.look ?? 'shot'} ${o.floor} ${o.x}`));
  assert.deepEqual(bad, []);
});
check('nothing stands after a list starts over: it would never be played', () => {
  assert.deepEqual(steps.filter(({ p, who, st }) => st[0] === 'again' && p.play[who].at(-1) !== st).map(s => s.at), []);
});
check('a list that starts over takes time on the way', () => {
  const bad = parts.flatMap(([id, k, p]) => Object.entries(p.play || {}).map(([who, l]) => [who, l.slice(l.findIndex(s => s[0] === 'loop') + 1)]).filter(([, l]) => l.some(s => s[0] === 'again') && !l.some(s => ['wait', 'say'].includes(s[0])) && new Set(l.filter(s => ['go', 'to'].includes(s[0])).map(String)).size < 2).map(([who]) => `${id}${k} ${who}`));
  assert.deepEqual(bad, []);
});

// what the opening brought stays for the answer: named again, two of them stand
// there under one name, and the steps go to the first
check('nobody is brought twice under one name', () => {
  const bad = lines.flatMap(([id, row]) => { const there = Object.keys(row.extras || {}); return ['nodes', 'after'].flatMap(w => Object.entries(row[w] || {}).flatMap(([k, p]) => Object.keys(p.extras || {}).filter(who => there.includes(who)).map(who => `${id}/${k} ${who}`))); });
  assert.deepEqual(bad, []);
});
check('whoever walks in by a corner and sits down does so once, and not over and over', () => {
  const bad = parts.flatMap(([id, k, p]) => Object.entries(p.play || {}).filter(([, l]) => l.some(s => s[0] === 'again') && !l.some(s => s[0] === 'loop') && l.some(s => s[0] === 'sit') && new Set(l.filter(s => ['go', 'to'].includes(s[0])).map(String)).size > 1).map(([who]) => `${id}${k} ${who}`));
  assert.deepEqual(bad, []);
});
check('whoever goes out and comes back does so once: only the evening\'s guests come and go, put to where they come from', () => {
  const again = l => l.slice(l.findIndex(s => s[0] === 'loop') + 1);
  const bad = parts.flatMap(([id, k, p]) => Object.entries(p.play || {}).filter(([, l]) => l.at(-1)?.[0] === 'again' && again(l).some(s => s[0] === 'hide') && !again(l).some(s => s[0] === 'put')).map(([who]) => `${id}${k} ${who}`));
  assert.deepEqual(bad, []);
});
check('an answer does not wait for somebody the opening has not let in yet: the player may be quicker', () => {
  const bad = lines.flatMap(([id, row]) => Object.entries(row.extras || {}).filter(([who, x]) => x.hidden || row.play?.[who]?.slice(0, row.play[who].findIndex(s => ['wait', 'say', 'go', 'to'].includes(s[0]))).some(s => s[0] === 'hide')).flatMap(([who]) => Object.entries(row.after || {}).filter(([, p]) => p.play?.[who] && !p.extras?.[who] && !p.play[who].some(s => s[0] === 'show' || s[0] === 'hide')).map(([k]) => `${id}/${k} ${who}`)));
  assert.deepEqual(bad, []);
});
check('a script names where it plays: a place with one spot, not a row of them', () => {
  const rows = lines.filter(([id, r]) => (r.things || r.extras) && PLACE_ROWS[stagingFor(events.get(id).pool, id, events.get(id).e).at]);
  assert.deepEqual(rows.map(([id]) => id), []);
});

/** What flies, sprays or hangs in the air in front of somebody. */
const IN_THE_AIR = ['jet', 'zap', 'shards', 'stink', 'tune', 'coinrain'];
check('what stands on the kitchen\'s worktop, or hangs on its wall, is behind whoever stands in front of it', () => {
  // (the depth is where its foot is on the floor: up to 8.0 the machine's red
  // light lay over Müller's face, and the chocolate on his head)
  const bad = parts.flatMap(([id, k, p]) => (p.things || []).filter(th => th.floor === 'og2' && th.x < 212 && th.y <= 106 && (th.depth ?? th.y) >= 122 && (th.depth ?? th.y) < 138 && !IN_THE_AIR.includes(th.k)).map(th => `${id}${k} ${th.k} ${th.x},${th.y} ${th.depth}`));
  assert.deepEqual([...new Set(bad)], []);
});

check('whoever a script sends out past the car park goes out of the picture and is gone', () => {
  const bad = [];
  for (const { at, st, who, p } of steps) if (st[0] === 'to' && st[1] > WW - 10) { const list = p.play[who], next = list[list.indexOf(st) + 1]; if (st[1] < X_RIGHT + 14 || next?.[0] !== 'hide') bad.push(`${at} ${st} ${next}`); }
  assert.deepEqual(bad, []);
});

console.log('\nPlayed from beginning to end');
const open = id => { const { pool, e } = events.get(id); gameStage.event('open', id, { pool, char: e.char, loc: e.loc }); };
const lost = [], jumps = [], errors = [], stuck = [], unseen = [], behind = [], absent = [], same = [], flicker = [], lit = [];
/** Looked for from one shot of a scene to the next: what stands on a floor
 *  the camera visits has to be in one of its pictures. */
const TALL = { boxes: 40, pizzas: 24, rat: 4, puddle: 3, drip: 10, snippets: 20, wallhole: -18, beamed: -42 };
const inCorner = (line, q, x) => {
  const v = insetView(line), y = worldY(q.floor, q.y()) - v.y0;
  return y - Math.min(0, q.tall) > 4 && y - Math.max(0, q.tall) * 0.6 < v.vh && [x, x + q.w / 2, x + q.w, x + q.wide, x - q.r].some(u => u > v.x0 - 2 && u < v.x0 + v.vw + 2);
};
function picture(what, secs, part) {
  const want = [...(part?.things || []).filter(th => !['glow', 'alarm', 'dust', 'smoulder'].includes(th.k)).map((th, i) => ({ n: `${th.k}${i}`, floor: th.floor, at: () => { const q = ACT.things.find(u => u.k === th.k && u.x === th.x); return q ? thingX(q) : th.x; }, w: th.w ?? (th.n ?? 0) * (th.step ?? 30), y: () => th.y || 100, tall: TALL[th.k] ?? 14, wide: 16, r: (th.r ?? 0) * 0.6 })),
    ...Object.entries(part?.extras || {}).map(([id, x]) => ({ n: id, floor: x.floor, at: () => ACT.players.find(a => a.id === id)?.p.x ?? x.x, w: 0, y: () => ACT.players.find(a => a.id === id)?.p.y ?? x.y, tall: 26, wide: 0, r: 0 })),
    // somebody of the house a part puts somewhere: there, and not where they were
    ...Object.entries(part?.people || {}).filter(([id]) => !part.play?.[id]?.some(([k]) => k === 'hide')).map(([id, x]) => ({ n: id, floor: x.floor, at: () => { const a = ACT.players.find(a => a.id === id); return a?.p.visible && a.floor === x.floor ? a.p.x : -999; }, w: 0, y: () => ACT.players.find(a => a.id === id)?.p.y ?? x.y, tall: 26, wide: 0, r: 0 }))];
  for (const who of Object.keys(part?.play || {})) if (!ACT.players.some(a => a.id === who) && !AWAY.has(who)) absent.push(`${what} ${who}`);
  const seen = new Set(), step = watch(what), hid = new Map(), shown = new Map();
  run(secs, () => {
    step();
    const line = SCENE.line;
    for (const q of want) { const x = q.at(), half = 400 / 4.2 * 2.3 / cam.z * 0.5 * 1.9 + 4; if ((Math.abs(cam.x - x) < half || Math.abs(cam.x - x - q.w) < half || Math.abs(cam.x - x - q.w / 2) < half) && Math.abs(cam.y - worldY(q.floor, 110)) < 40) seen.add(q.n); if (line && line.floor === q.floor && inCorner(line, q, x)) seen.add(q.n); }
    // what the phone shows hangs in the air beside the desk (ZOOM), over
    // whoever has come to stand there: they are in the picture and not seen
    const zoom = actThings('og2').some(th => th.k === 'slide' && th.zoom);
    for (const id of new Set([...Object.keys(part?.extras || {}), ...Object.keys(part?.people || {})])) { const p = ACT.players.find(a => a.id === id); if (!p?.p.visible || p.floor !== 'og2' || p.p.sit || Math.abs(cam.y - worldY('og2', 110)) > 40) continue; shown.set(id, (shown.get(id) ?? 0) + 1); if (zoom && p.p.x > 603 && p.p.x < 686) hid.set(id, (hid.get(id) ?? 0) + 1); }
  });
  for (const q of want) if (!seen.has(q.n)) unseen.push(`${what} ${q.n}`);
  for (const [id, n] of hid) if (n > shown.get(id) / 2) behind.push(`${what} ${id}`);
}
// whoever stands on a ladder may be as high up as it reaches, and nobody else
const onRungs = (p, floor) => actThings(floor).some(th => th.k === 'rungs' && Math.abs(p.x - thingX(th) - 6) < 4 && p.y >= th.y - (th.high ?? 56));
const all = () => [...ACT.players.filter(p => p.p.visible).map(p => [p.id, p.p, p.floor])];
function watch(what) {
  const last = new Map(), begun = new Map(); let had = new Map();
  return () => {
    for (const [id, p, floor] of all()) {
      if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || p.x < 10 || p.x > (floor === 'eg' ? OUTSIDE.to + 2 : (SETS[floor]?.w ?? WW) - 10) || (p.y < (ACT.things.some(th => th.k === 'risingdesk') ? 60 : 100) && !onRungs(p, floor)) || p.y > 186) lost.push(`${what} ${id} ${Math.round(p.x)}/${Math.round(p.y)}`);
      // gone for a second or more they were somewhere else, and may come back there
      const [q, then] = last.get(id) ?? [];
      if (q && ACT.t - then < 1 && Math.abs(p.x - q) > p.speed * 0.05 + 1.5) jumps.push(`${what} ${id} ${Math.round(q)} -> ${Math.round(p.x)}`);
      last.set(id, [p.x, ACT.t]);
    }
    // two beside each other who feel the same do not do the same (src/art/moods.js)
    const now = movesNow(), at = Math.max(...now.map(([, d]) => d.seen));
    // and nobody begins anew in every picture, as somebody made up for the drawing did
    // (told apart by figure: two investors in one scene go by one name)
    const on = now.filter(([, d]) => d.seen === at), anew = new Map();
    for (const [p, d] of on) if (had.get(p) !== d.since) anew.set(`${p.id ?? p}@${d.floor}`, d.kind);
    for (const id of begun.keys()) if (!anew.has(id)) begun.delete(id);
    for (const [id, kind] of anew) { const n = (begun.get(id) ?? 0) + 1; begun.set(id, n); if (n === 4) flicker.push(`${what} ${id} ${kind}`); }
    had = new Map(on.map(([p, d]) => [p, d.since]));
    for (const [i, [p, d]] of now.entries()) for (const [q, o] of now.slice(i + 1)) if (d.seen === at && o.seen === at && d.move === o.move && d.floor === o.floor && Math.abs(d.x - o.x) < NEAR * 0.6) { const said = `${what} ${p.id ?? p} ${q.id ?? q} ${d.kind}/${d.name} ${Math.round(Math.abs(d.x - o.x))}`; if (!same.includes(said)) same.push(said); }
    // a light belongs to what shines: it does not lie over the face of whoever
    // stands there (one that fills the room, from depth 600 on, may)
    for (const floor of FLOORS) for (const th of actThings(floor)) if (th.k === 'glow' && th.depth < 600) for (const [id, p, on] of all()) {
      if (on !== floor || !p.head || depthOf(p) + 0.1 > th.depth) continue;
      const [hx, ht] = p.head, x = thingX(th), w = Math.min(x + th.w, hx + 5) - Math.max(x, hx - 5), h = Math.min(th.y + th.h, ht + 13) - Math.max(th.y, ht + 1);
      if (w > 1 && h > 1) lit.push(`${what} ${id}`);
    }
    for (const floor of FLOORS) for (const th of actThings(floor)) if (!Number.isFinite(thingX(th))) lost.push(`${what} ${th.k}`);
  };
}
/** Every way through a chain, from its first step to an ending: the steps on
 *  the way that have a part, and the ending. Anything else has its answers. */
function ways(id, row) {
  const { e } = events.get(id), keys = Object.keys(row.after || {});
  if (!row.nodes) return keys.length ? keys.map(k => [[], k]) : [[[], null]];
  const out = [], walk = (n, via) => { for (const o of e.nodes[n].opts) if (e.nodes[o.next]) { if (!via.includes(o.next)) walk(o.next, [...via, o.next]); } else out.push([via, o.next]); };
  walk(e.startNode ?? 'root', []);
  return out;
}
const played = new Set(), found = { lost, jumps, errors, stuck, unseen, behind, absent, same, flicker, lit };
const only = process.argv[2]?.startsWith('--') ? '' : process.argv[2] ?? '';
function playShare([nr, of]) {
for (const [i, [id, row]] of lines.filter(([n]) => new RegExp(`^(${only})`).test(n)).filter((l, i) => i % of === nr).entries()) {
  // every answer passes minutes: without a new morning now and then whoever
  // rings would be at home by the time their call comes, or at a customer's
  if (i % 12 === 0 || AWAY.size) { gameStage.startDay({ dayIndex: 3 }); jumpStage(150); }
  for (const [via, k] of ways(id, row)) {
    try {
      open(id); run(0.4); picture(id, via.length ? 5 : 9, row); for (const n of via) { played.add(`${id}/${n}`); gameStage.event('node', id, { node: n }); run(0.1); picture(`${id}/${n}`, 8, row.nodes[n]); }
      if (k !== null) { gameStage.event(k === 'fail' ? 'fail' : 'answer', id, Number.isNaN(+k) ? { result: k } : { index: +k }); played.add(`${id}/${k}`); run(0.1); picture(`${id}/${k}`, 11, row.after?.[k]); for (const p of ACT.players) if (p.walking && !p.p.path.length) stuck.push(`${id}/${k} ${p.id}`); }
      leapStage(5, id); run(1.2);
      if (ACT.id || SCENE.id || ACT.players.length) stuck.push(`${id}/${k} stands on`);
      run(0.5);
    } catch (e) { errors.push(`${id}/${k}: ${e.message}`); }
  }
}
}
if (SHARE) {
  playShare(SHARE);
  process.stdout.write(JSON.stringify({ ...found, played: [...played] }), () => process.exit(0));
  await new Promise(() => {});
}
const PARTS = +(process.env.PARTS ?? 8);
const shares = await Promise.all(Array.from({ length: PARTS }, (_, nr) => new Promise(done => execFile(process.execPath, [fileURLToPath(import.meta.url), only, `--share=${nr}/${PARTS}`], { maxBuffer: 1 << 26 }, (err, out) => {
  try { done(JSON.parse(out)); } catch { done({ errors: [`share ${nr}: ${err?.message ?? 'says nothing'}`] }); }
}))));
for (const s of shares) { for (const k of Object.keys(found)) found[k].push(...(s[k] ?? [])); for (const k of s.played ?? []) played.add(k); }
gameStage.startDay({ dayIndex: 3 }); jumpStage(150);
check(`all ${lines.length} scripts and their ${parts.length - lines.length} answers run and draw`, () => assert.deepEqual(errors.slice(0, 8), []));
check('nobody leaves the house, or the ground', () => assert.deepEqual([...new Set(lost.map(s => s.split(' ').slice(0, 2).join(' ')))], []));
check('nobody jumps from one place to another in sight', () => assert.deepEqual([...new Set(jumps)].slice(0, 12), []));
check('what is played is in the picture: every thing and everybody brought in, opening and answer', () => assert.deepEqual([...new Set(unseen)], []));
check('whoever comes is not behind what the phone shows', () => assert.deepEqual([...new Set(behind)], []));
check('whoever a part has steps for is there by then, on every way through a chain', () => assert.deepEqual([...new Set(absent)], []));
check('two beside each other who feel the same show it in ways of their own', () => assert.deepEqual([...new Set(same)].slice(0, 20), []));
check('and nobody begins theirs anew in every picture', () => assert.deepEqual([[...new Set(flicker)].length, [...new Set(flicker)].slice(0, 20)], [0, []]));
check('no light lies over somebody\'s face', () => assert.deepEqual([...new Set(lit)], []));
check('every act ends with its scene', () => assert.deepEqual(stuck, []));

console.log('\nWhat a scene leaves behind');
const before = () => JSON.stringify([CH.mueller.speed, CH.kevin.speed, HOUSE.wichtig.speed, HOUSE.egon.speed]);
const speeds = before();
open('boss_tiktok'); run(3); gameStage.event('answer', 'boss_tiktok', { index: 2 }); run(4); leapStage(5, 'boss_tiktok'); run(1.5);
check('speeds, hands and voices are as they were', () => { assert.equal(before(), speeds); assert.ok([...Object.values(CH), ...Object.values(HOUSE)].every(c => !(c.talk > 60))); });
open('boss_fire'); run(2); gameStage.event('answer', 'boss_fire', { index: 0 }); run(3);
check('who is out on the asphalt is not in the basement', () => { assert.equal(HOUSE.mueller.visible, false); assert.ok(actExtras('eg').some(p => p.id === 'mueller')); });
leapStage(10, 'boss_fire'); run(1.5);
check('and is seen again after it', () => assert.ok(CH.mueller.visible || HOUSE.mueller.visible || HOUSE.mueller.inCab || HOUSE.mueller.state === 'stairs' || HOUSE.mueller.state === 'up'));
open('boss_water_leak'); run(1); gameStage.event('fail', 'boss_water_leak'); run(1);
const dark = HELD.power; leapStage(5, 'boss_water_leak'); run(1.5);
check('a power cut lasts as long as its scene', () => { assert.equal(dark, true); assert.equal(HELD.power, false); });
// one who is never a guest of the house: a guest's voice is the house's
open('cof_ball_2a'); run(6); leapStage(5, 'cof_ball_2a'); run(1.5);
check('a walk-on has his voice back', () => assert.equal(WALKERS.vendor.talk, WALKONS.vendor.talk));

// a shot that ends while the picture goes dark for the leap asks for a cut of
// its own; it used to take the leap's place, and the scene stood on
open('sq_fire_drill_2a'); run(0.4); gameStage.event('answer', 'sq_fire_drill_2a', { index: 0 }); run(0.1);
leapStage(5, 'sq_fire_drill_2a'); cut(() => {}); run(1.5);
check('a cut asked for while the leap goes dark does not take its place', () => assert.deepEqual([ACT.id, SCENE.id], [null, null]));
run(0.5);

console.log('\nOn the telephone');
gameStage.startDay({ dayIndex: 3 }); jumpStage(150);
open('call_maus_hof'); run(1.5);
check('who rings from somewhere else than their desk is there', () => assert.deepEqual([HOUSE.egon.floor, Math.round(HOUSE.egon.x)], ['eg', 608]));
leapStage(5, 'call_maus_hof'); run(1.5);
const meier = HOUSE.clerk1, sits = () => meier.sit && meier.floor === 'og3' && meier.visible && !meier.path.length;
for (let i = 0; i < 60 && !sits(); i++) jumpStage(4);
const there = sits();
open('call_internet_deleted'); run(2);
const desk = actExtras('og3').find(x => x.claims), told = [deskShows('clerk1')];
check('whoever sits at the desk of somebody else has it to themselves', () => assert.deepEqual([there, desk.gave?.has(meier)], [true, true], 'its owner is drawn with them'));
gameStage.event('answer', 'call_internet_deleted', { index: 0 }); run(0.5); told.push(deskShows('clerk1')); run(4); told.push(deskShows('clerk1'));
leapStage(5, 'call_internet_deleted'); run(1.5); told.push(deskShows('clerk1'));
check('their monitor shows what they ring about, is mended on the way, and is theirs no longer after it', () => assert.deepEqual(told, ['desktop', 'desktop', 'news', undefined]));
open('call_markus_demo'); run(1); leapStage(5, 'call_markus_demo'); run(1.5);
open('call_markus_demo_2a'); run(1); gameStage.event('answer', 'call_markus_demo_2a', { index: 1 }); run(1);
check('who was sent home and is in a later answer is back for it', () => assert.deepEqual([AWAY.has('markus'), HOUSE.markus.visible, SCENE.line?.floor], [false, true, 'og1']));
leapStage(5, 'call_markus_demo_2a'); run(1.5);
open('call_grandma_1'); run(1); gameStage.event('answer', 'call_grandma_1', { result: 'pull_plug' }); run(1);
const out = HELD.power; leapStage(5, 'call_grandma_1'); run(1.5);
open('call_grandma_2'); run(1); const still = HELD.power; gameStage.event('answer', 'call_grandma_2', { result: 'truth_oma' }); run(1);
check('an answer has the lights out, another has them back', () => assert.deepEqual([out, still, HELD.power], [true, true, false]));
leapStage(5, 'call_grandma_2'); run(1.5);
open('call_scam_microsoft'); run(1); gameStage.event('answer', 'call_scam_microsoft', { result: 'rage' }); run(6);
const worn = CH.kevin.donned; leapStage(5, 'call_scam_microsoft'); run(1.5);
check('what somebody puts on in a scene comes off with it', () => assert.deepEqual([worn, CH.kevin.donned ?? null], ['headphones', null]));

console.log('\nWithout a script');
// every sidequest is played now: the two scenes below are taken off their
// scripts for the check and given them back after it
const unplay = id => { const row = STAGE_ACTS[id]; delete STAGE_ACTS[id]; return () => { if (row) STAGE_ACTS[id] = row; }; };
const plain = [...events].find(([id, { pool }]) => pool === 'sidequests' && STAGING.sidequests[id]?.cast?.length === 1 && STAGING.sidequests[id].at === 'muellerSeat')[0];
const replayPlain = unplay(plain);
const spoke = new Map(); let both = 0, silence = 0;
open(plain); run(1);
run(60, () => { const t = ACT.players.filter(p => p.p.talk > 0).map(p => p.id); if (t.length > 1) both++; if (!t.length) silence++; t.forEach(id => spoke.set(id, (spoke.get(id) || 0) + 1)); });
check(`two who stand together talk in turns (${plain})`, () => { assert.equal(both, 0); assert.equal(spoke.size, 2, [...spoke.keys()].join()); assert.ok([...spoke.values()].every(n => n > 60)); assert.ok(silence > 60 && silence < 800, `${silence}`); });
leapStage(5, plain); run(1.5); replayPlain();
open('call_werner_blind'); run(1); spoke.clear(); both = 0;
run(60, () => { const t = ACT.players.filter(p => p.p.talk > 0).map(p => p.id); if (t.length > 1) both++; t.forEach(id => spoke.set(id, 1)); });
check('a caller nobody sees: Müller says his piece and listens', () => { assert.equal(both, 0); assert.ok(spoke.has('mueller')); });
leapStage(5, 'call_werner_blind'); run(1.5);
const rung = [...events].find(([id, { pool }]) => pool === 'calls' && typeof STAGING.calls[id]?.caller === 'string')[0];
open(rung); run(1); spoke.clear(); both = 0;
run(60, () => { const t = ACT.players.filter(p => p.p.talk > 0).map(p => p.id); if (t.length > 1) both++; t.forEach(id => spoke.set(id, (spoke.get(id) || 0) + 1)); });
check(`a caller who is seen: one speaks and the other listens (${rung})`, () => { assert.equal(both, 0); assert.equal(spoke.size, 2); assert.ok([...spoke.values()].every(n => n > 60)); });
leapStage(5, rung); run(1.5);
const alone = [...events].find(([id, { pool }]) => pool === 'sidequests' && STAGING.sidequests[id]?.at === 'ctrB' && !STAGING.sidequests[id].cast?.length && !STAGING.sidequests[id].walkOn)[0];
const replayAlone = unplay(alone);
open(alone); run(1);
const seen = new Set(), xs = new Set(), m0 = ACT.players.find(p => p.id === 'mueller');
run(60, () => { seen.add(m0.p.dir); xs.add(Math.round(m0.p.x)); });
check(`whoever is alone looks about, and paces a little (${alone})`, () => { assert.equal(seen.size, 2); assert.ok(Math.max(...xs) - Math.min(...xs) >= 8 && Math.max(...xs) - Math.min(...xs) <= 62, `${Math.min(...xs)}..${Math.max(...xs)}`); });
leapStage(5, alone); run(1.5); replayAlone();

console.log('\nThe ground and the picture');
open('boss_generator_test'); run(4);
const y0 = cam.y; let moved = 0; run(1, () => { if (cam.y !== y0) moved++; });
check('the shaking is the picture\'s, the camera keeps its place', () => { assert.ok(ACT.shake > 0); assert.equal(moved, 0); });
leapStage(5, 'boss_generator_test'); run(1.5);
open('sq_noise_1'); run(3.2);
check('the picture goes out to the site, and comes back', () => { assert.ok(Math.abs(cam.x - 600) < 30, `${cam.x}`); run(7); assert.ok(Math.abs(cam.x - 790) < 30, `${cam.x}`); });
gameStage.event('answer', 'sq_noise_1', { index: 1 }); run(9);
check('with the headphones on he sits at his desk again', () => { assert.ok(CH.mueller.sit); assert.equal(Math.round(CH.mueller.x), 690); assert.ok(['type', 'lean', 'idle'].includes(CH.mueller.pose), CH.mueller.pose); });

leapStage(5, 'sq_noise_1'); run(1.5);
open('sq_usb_1'); run(3); gameStage.event('answer', 'sq_usb_1', { index: 2 }); run(16);
check('and stays where it is while nobody is where the scene stands: he has gone down with the stick', () => assert.deepEqual([ACT.shot?.floor, Math.abs(cam.x - 440) < 30], ['eg', true], `${ACT.shot?.floor} ${cam.x}`));
leapStage(5, 'sq_usb_1'); run(1.5);

open('sq_boss_fight_hallway_1'); run(1.5);
hooks.offer(870, 3, '', 'egon'); run(2);
check('a loud line of the day does not take the picture from a scene', () => assert.ok(Math.abs(cam.x - 440) < 30, `${cam.x}`));
run(700);
check('a scene nobody answers for ten minutes keeps its picture', () => assert.ok(Math.abs(cam.x - 440) < 2 && Math.abs(cam.z - 2) < 0.05, `${cam.x} ${cam.z}`));
leapStage(5, 'sq_boss_fight_hallway_1'); run(1.5);

open('sq_shredder_puzzle_1'); run(2);
check('Frau Elster kneels in front of the shredder, and nobody on the floor is drawn behind what stands on the same line', () => {
  const e = HOUSE.elster, copier = STOREYS.og3.items.find(it => it.k === 'copier');
  const shredder = actThings('og3').find(th => th.k === 'smartshredder');
  for (const y of [copier.y, shredder.depth]) assert.ok(e.ground && depthOf(e) + inFront(e) > y, `${e.ground} ${depthOf(e) + inFront(e)} ${y}`);
  assert.ok(inFront({ sit: true, ground: true }) > 0);
  assert.equal(inFront({ sit: true }), 0);
  assert.equal(e.ground, 'knees', 'the text has her kneeling');
});
leapStage(5, 'sq_shredder_puzzle_1'); run(1.5);

// how somebody is down on the floor is the text's: every way of it is a word
// of the scripts, used somewhere, and it reaches the figure
check('every way down on the floor is a word of the scripts and used in one', () => {
  const dir = new URL('../../src/staging/', import.meta.url);
  const said = readdirSync(dir).filter(f => f.startsWith('acts')).map(f => readFileSync(new URL(f, dir), 'utf8')).join('\n');
  for (const w of LOWS) assert.ok(new RegExp(`['\\s]${w}['\\s]`).test(said), `nobody is ever down on the floor as "${w}"`);
});
open('srv_cold_2b'); run(2);
check('a way down reaches the figure, and the end of the scene gets it up', () => {
  assert.equal(HOUSE.egon.ground, 'kneel', 'Egon kneels at the lock');
  leapStage(5, 'srv_cold_2b'); run(1.5);
  assert.ok(!HOUSE.egon.ground, 'and is up again after it');
});

open('srv_bernd_1'); run(1); gameStage.event('answer', 'srv_bernd_1', { index: 1 }); run(4);
const down = HOUSE.mueller.ground; leapStage(5, 'srv_bernd_1'); run(1.5);
check('whoever sat down on the floor is up again after it', () => { assert.equal(down, true); assert.ok(!HOUSE.mueller.ground && !Object.values(WALKERS).some(w => w.ground)); });
open('srv_red_1'); run(1); HOUSE.mueller.red = 0.5; run(3);
check('anger leaves a face on every floor', () => assert.equal(HOUSE.mueller.red, 0));
leapStage(5, 'srv_red_1'); run(1.5);

// the carton in the corridor reaches up to a grown man's chest
const hidden = Object.values(STAGING).flatMap(pool => Object.entries(pool)).filter(([, s]) => s.at && PLACES[s.at]?.floor === 'og2').filter(([, s]) => { const { x, y } = PLACES[s.at]; return y < BOX.y && x > BOX.x && x < BOX.x + BOX.w; }).map(([id, s]) => `${id} ${s.at}`);
check('no scene stands behind the carton in the corridor', () => assert.deepEqual(hidden, []));

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
