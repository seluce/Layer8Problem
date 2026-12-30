// Who comes into a scene with an answer, or stands there from its start
// without being of its cast (src/staging/comes.js), and what the machines'
// displays say meanwhile: through the game's own entry, without a browser.
// node tools/bench/comes.test.mjs   (exit code 1 on a failure; the lines are
// played in as many processes as PARTS says, 5 if nothing does)
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';
import { fileURLToPath } from 'node:url';
import { excuseEvents } from './excuses.mjs';
import { favourEvents } from './favours.mjs';

/** '3/5' in a process that plays its share and says what it found. */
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

const { CH } = await import('../../src/sim/state.js');
const { HOUSE, AWAY } = await import('../../src/sim/offstage.js');
const { SCENE } = await import('../../src/sim/scene.js');
const { SETS, isSet, worldY } = await import('../../src/sim/places.js');
const { blocksOn, inBlock } = await import('../../src/sim/ways.js');
const { GESTURES, REACT_KINDS } = await import('../../src/sim/reactions.js');
const { ACT } = await import('../../src/sim/acts.js');
const { STAGE_ACTS } = await import('../../src/staging/acts.js');
const { COMES, HOW, comers } = await import('../../src/staging/comes.js');
const { DISPLAYS } = await import('../../src/staging/displays.js');
const { stagingFor } = await import('../../src/staging/index.js');
const { PAL } = await import('../../src/art/sprites.js');
const { armsFor, scriptedProp } = await import('../../src/art/figures.js');
const { FONT } = await import('../../src/art/rooms.js');
const { cam } = await import('../../src/render/live.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 24).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(i / 20); } };

const GAME = new URL('../../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const events = new Map(), english = new Map();
for (const [code, tree] of [['de', events], ['en', english]]) for (const pool of POOL_NAMES) for (const e of [(await import(new URL(`data/${code}/data_${pool}.js`, GAME)))[pool]].flat()) if (e?.id) tree.set(e.id, { pool, e });
for (const [code, tree] of [['de', events], ['en', english]]) for (const [id, row] of [...await favourEvents(code), ...await excuseEvents(code)]) tree.set(id, row);

mountStage(el());
playStage(true);
gameStage.startDay({ dayIndex: 3 });
jumpStage(150);

console.log('\nThe table');
const lines = Object.entries(COMES).flatMap(([id, row]) => Object.entries(row).map(([key, line]) => ({ id, key, line, at: `${id}/${key}`, who: comers(line) })));
const told = ({ id, key }) => { const e = events.get(id)?.e; return key === 'open' ? e?.text : e?.opts?.[+key]?.r; };
check('every line belongs to an event and one of its answers', () => assert.deepEqual(lines.filter(l => !told(l)).map(l => l.at), []));
check('everybody is of the house or has a figure, and does something HOW knows', () => assert.deepEqual(lines.flatMap(l => l.who.filter(w => !HOW[w.how] || (w.look ? !PAL[w.look] : !CH[w.id] && !HOUSE[w.id])).map(w => `${l.at} ${w.id} ${w.how}`)), []));
const NAMES = { kevin: /Kevin|Azubi/, gabi: /Gabi/, egon: /Egon|Hausmeister/, elster: /Elster/, markus: /Markus/, chantal: /Chantal/, wichtig: /Wichtig|Chef|CEO|Vorstand/ };
check('whoever of the house comes is named in that very text', () => assert.deepEqual(lines.flatMap(l => l.who.filter(w => !w.look && !NAMES[w.id]?.test(told(l) ?? '')).map(w => `${l.at} ${w.id}`)), []));
check('nobody comes who is there already', () => {
  const bad = lines.flatMap(l => { const { pool, e } = events.get(l.id), st = stagingFor(pool, l.id, { char: e.char, loc: e.loc }), row = STAGE_ACTS[l.id], part = row?.after?.[l.key];
    const here = new Set([...st.cast, ...st.walkOn, ...Object.keys({ ...row?.people, ...part?.people })]); return l.who.filter(w => here.has(w.look ?? w.id)).map(w => `${l.at} ${w.id}`); });
  assert.deepEqual(bad, []);
});
check('every word of HOW is used, and its steps are ones the stage draws', () => {
  const used = new Set(lines.flatMap(l => l.who.map(w => w.how))), bad = Object.keys(HOW).filter(h => !used.has(h));
  for (const l of lines) for (const w of l.who) for (const [k, u, v] of HOW[w.how].steps(w.prop)) {
    if (k === 'gest' && !GESTURES.includes(u)) bad.push(`${w.how} ${u}`);
    if (k === 'emote' && !REACT_KINDS.includes(u)) bad.push(`${w.how} ${u}`);
    if (k === 'pose' && typeof v === 'string') { const c = { pose: u, prop: v, shows: v }; if ((armsFor(c, 0.3, false).prop || scriptedProp(c)) !== v) bad.push(`${l.at} ${w.how} ${v}`); }
  }
  assert.deepEqual([...new Set(bad)], []);
});
check('a thing in the hand is asked for only where the word shows one', () => assert.deepEqual(lines.flatMap(l => l.who.filter(w => w.prop && !JSON.stringify(HOW[w.how].steps(w.prop)).includes(`"${w.prop}"`)).map(w => `${l.at} ${w.how}:${w.prop}`)), []));
check('and none of them comes without it where it needs one', () => assert.deepEqual(lines.flatMap(l => l.who.filter(w => !w.prop && ['takes', 'gives'].includes(w.how)).map(w => l.at)), []));

console.log('\nPlayed');
const open = id => { const { pool, e } = events.get(id); gameStage.event('open', id, { pool, char: e.char, loc: e.loc }); };
const errors = [], absent = [], unseen = [], inWood = [], close = [], lost = [], left = [], dumb = [], away = [], kept = [], played = [];
const found = { errors, absent, unseen, inWood, close, lost, left, dumb, away, kept, played };
function playShare([nr, of]) {
for (const l of lines.filter((l, i) => i % of === nr)) {
  try {
    played.push(l.at);
    open(l.id);
    run(l.key === 'open' ? 0.2 : 1.2);
    if (l.key !== 'open') gameStage.event('answer', l.id, { index: +l.key });
    const seen = new Set(), talked = new Set();
    run(0.1);
    for (const w of l.who) if (!w.look && AWAY.has(w.id)) away.push(`${l.at} ${w.id}`);
    for (const w of l.who) if (!ACT.players.find(a => a.id === w.id)) absent.push(`${l.at} ${w.id}`);
    if (l.key === 'open') for (const w of l.who) if (!HOW[w.how].off) { const a = ACT.players.find(p => p.id === w.id); if (a && Math.abs(a.p.x - a.goes) > 12) absent.push(`${l.at} ${w.id} is still on the way`); }
    run(11, t => {
      for (const w of l.who) {
        const a = ACT.players.find(p => p.id === w.id);
        if (!a) continue;
        if (a.p.visible && Math.abs(cam.x - a.p.x) < 190 / cam.z && Math.abs(cam.y - worldY(a.floor, 110)) < 60) seen.add(w.id);
        if (a.p.talk > 0) talked.add(w.id);
        if (a.p.x < 10 || a.p.x > (SETS[a.floor]?.w ?? 900) - 10 || !Number.isFinite(a.p.y)) lost.push(`${l.at} ${w.id}`);
        if (Math.abs(t - 8) < 0.04 && a.p.visible && !a.walking) {
          if (blocksOn(a.floor).some(b => inBlock(b, a.p.x, a.p.y))) inWood.push(`${l.at} ${w.id} ${Math.round(a.p.x)}/${Math.round(a.p.y)}`);
          for (const o of ACT.players) if (o !== a && o.floor === a.floor && o.p.visible && !o.walking && Math.abs(o.p.x - a.p.x) < 12 && Math.abs(o.p.y - a.p.y) < 8) close.push(`${l.at} ${w.id} in ${o.id}`);
        }
      }
    });
    for (const w of l.who) { if (!seen.has(w.id)) unseen.push(`${l.at} ${w.id}`); if (!HOW[w.how].mute && HOW[w.how].steps(w.prop).some(s => s[0] === 'say') && !talked.has(w.id)) dumb.push(`${l.at} ${w.id}`); }
    for (const w of l.who) if (HOW[w.how].off && ACT.players.find(p => p.id === w.id)?.p.visible && ACT.players.find(p => p.id === w.id).steps === null) left.push(`${l.at} ${w.id}`);
    leapStage(4, l.id); run(1.2);
    if (ACT.id || SCENE.id || ACT.players.length || Object.keys(ACT.shows).length) left.push(`${l.at} stands on`);
    run(0.3);
  } catch (e) { errors.push(`${l.at}: ${e.message}`); }
}
run(2);
kept.push(...Object.values(HOUSE).filter(p => p.state === 'scene').map(p => p.id));
}
if (SHARE) {
  playShare(SHARE);
  process.stdout.write(JSON.stringify(found), () => process.exit(0));
  await new Promise(() => {});
}
const PARTS = +(process.env.PARTS ?? 5);
for (const s of await Promise.all(Array.from({ length: PARTS }, (_, nr) => new Promise(done => execFile(process.execPath, [fileURLToPath(import.meta.url), `--share=${nr}/${PARTS}`], { maxBuffer: 1 << 26 }, (err, out) => {
  try { done(JSON.parse(out)); } catch { done({ errors: [`share ${nr}: ${err?.message ?? 'says nothing'}`] }); }
}))))) for (const k of Object.keys(found)) found[k].push(...(s[k] ?? []));
check('every line was played once', () => assert.deepEqual(played.sort(), lines.map(l => l.at).sort()));
check(`all ${lines.length} lines run and draw`, () => assert.deepEqual(errors.slice(0, 8), []));
check('everybody named is there, from the start under `open`', () => assert.deepEqual(absent.filter(s => !away.includes(s)), []));
check('and is seen in the picture', () => assert.deepEqual(unseen.filter(s => !away.includes(s)), []));
check('whoever has something to say says it', () => assert.deepEqual(dumb.filter(s => !away.includes(s)), []));
check('nobody stands in the furniture', () => assert.deepEqual(inWood, []));
check('nobody stands in somebody else', () => assert.deepEqual(close, []));
check('nobody leaves the house, and whoever goes is gone', () => assert.deepEqual([...new Set([...lost, ...left])], []));
check('they are in the house again after it', () => assert.deepEqual(kept, []));

console.log('\nThe displays');
check('what a display says stands in the text of its event, in both languages, in letters the display has', () => {
  const plain = s => s.toUpperCase().replace(/[^A-Z0-9ÄÖÜ]+/g, ' '), bad = [];
  for (const [id, row] of Object.entries(DISPLAYS)) for (const [k, part] of [['', row], ...Object.entries(row.after || {})]) for (const [code, tree] of [['de', events.get(id)?.e], ['en', english.get(id)?.e]]) {
    if (!tree || (k !== '' && !(tree.opts?.[+k] ?? tree.results?.[k] ?? (k === 'fail' && tree.fail)))) { bad.push(`${id}/${k} ${code}: no such answer`); continue; }
    for (const s of [part.coffee].flat().map(c => c?.[code]).filter(Boolean)) {
      const told = plain(`${tree.text} ${k === '' ? '' : (tree.opts?.[+k] ?? tree.results?.[k] ?? tree.fail).r}`);
      for (const words of s.split(' - ')) if (!told.includes(plain(words).trim())) bad.push(`${id}/${k} ${code}: ${words}`);
      for (const ch of s) if (!FONT[ch] && !'MW♥: '.includes(ch)) bad.push(`${id}/${k} ${code}: no letter ${ch}`);
    }
  }
  assert.deepEqual(bad, []);
});
const { coffeeShows } = await import('../../src/render/live.js');
const at = new Set();
for (const [id, row] of Object.entries(DISPLAYS)) { open(id); run(0.3); if (row.coffee) { const me = ACT.players.find(a => a.id === 'mueller'); if (Math.abs(me.p.x - 117) < 14 && !STAGE_ACTS[id]) at.add(id); } leapStage(3, id); run(1.2); }
check('nobody stands before the display the text has him read', () => assert.deepEqual([...at], []));
open('cof_disaster_1'); run(0.5); const before = coffeeShows(); gameStage.event('answer', 'cof_disaster_1', { index: 0 }); run(0.5); const after = coffeeShows(); leapStage(3, 'cof_disaster_1'); run(1.5);
check('an answer that mends the machine is seen on it', () => assert.deepEqual([before, after], ['text', 'ok']));
check('and after the scene it shows what the day has made of it', () => assert.deepEqual(ACT.shows, {}));

console.log('\nThe monitors');
const { DESK_PROGRAMS, FUN, PROGRAMS, PROGRAM_GLOW, programOn } = await import('../../src/art/screens.js');
const { lx } = await import('../../src/art/sprites.js');
check('every program named is one there is, and none is there for nothing', () => {
  const named = new Set([...Object.values(DESK_PROGRAMS).flat(), ...Object.values(DISPLAYS).flatMap(r => [r, ...Object.values(r.after ?? {})]).flatMap(a => [...[a.screen].flat().filter(v => typeof v !== 'number'), ...Object.values(a.desks ?? {})].flatMap(v => Array.isArray(v) ? [v[0], v[2]] : [v])).filter(Boolean), 'saver']);
  assert.deepEqual([...named, ...FUN, ...Object.keys(PROGRAM_GLOW)].filter(n => !PROGRAMS[n]), []);
  assert.deepEqual(Object.keys(PROGRAMS).filter(n => !named.has(n)), []);
});
check('each of them stays on its 18 by 14 pixels, on whole ones', () => {
  const bad = new Set(), real = lx.fillRect;
  let now = '';
  lx.fillRect = (x, y, w, h) => { if (x < 100 || y < 50 || x + w > 118 || y + h > 64 || [x, y, w, h].some(n => n !== Math.round(n))) bad.add(`${now} ${[x, y, w, h].map(n => +n.toFixed(2))}`); };
  try { for (const [n, f] of Object.entries(PROGRAMS)) { now = n; for (let t = 0; t < 40; t += 0.13) f(100, 50, t); } } finally { lx.fillRect = real; }
  assert.deepEqual([...bad].slice(0, 12), []);
});
check('a desk changes over the day, and shows the same at the same minute of it', () => {
  const still = [];
  for (const who of Object.keys(DESK_PROGRAMS)) for (let day = 0; day < 5; day++) {
    const hours = () => Array.from({ length: 60 }, (_, i) => programOn(who, 480 + i * 9, day)).join();
    if (hours() !== hours()) still.push(`${who} wavers`);
    if (new Set(hours().split(',')).size < 3) still.push(`${who} day ${day}`);
  }
  assert.deepEqual(still, []);
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
