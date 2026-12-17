// Müller drunk in the pixel look (src/render/drunk.js): after the whisky or
// the rum cake the picture sways and sees double, Müller staggers and
// hiccups, and nothing else of the house moves. All of it is drawn off the
// clock: no die, nothing written to the world, and only the game sets the
// hooks, so the recorded days never see it.
// node tools/bench/drunk.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
const painted = [], images = [];
const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push({ x, y, w, h, col: ctx.fillStyle }); }, drawImage(...a) { images.push(a); } }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 640, height: 360, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };

let draws = 0;
const realRandom = Math.random;
Math.random = () => { draws++; return realRandom(); };

const SP = await import('../../src/art/sprites.js');
const F = await import('../../src/art/figures.js');
const D = await import('../../src/render/drunk.js');
const { hooks } = await import('../../src/core/hooks.js');
const { CH, W } = await import('../../src/sim/state.js');
const stage = await import('../../src/stage.js');
SP.drawInto(ctx);
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 4).join(' | ')); } };

/** Everything painted for one figure at (100, 100) at the time `t`. */
const draw = (id, t, set = {}) => {
  painted.length = 0;
  F.drawChar({ ...CH[id], x: 100, y: 100, dir: 1, pose: 'idle', path: [], walkT: 0, bob: 0, lift: 0, sit: false, talk: 0, blink: 0, red: 0, emote: null, gest: null, gestT: 0, shades: false, sticker: false, visible: true, off: false, ...set }, t);
  return JSON.stringify(painted);
};
/** The game's wiring, as mountStage sets it, for the length of `f`. */
const wired = f => {
  Object.assign(hooks, { drunkX: D.staggerX, drunkChar: D.hiccup, drunkPicture: D.swayPicture });
  try { return f(); } finally { delete hooks.drunkX; delete hooks.drunkChar; delete hooks.drunkPicture; }
};
const drunk = (v, shake = true) => { D.DRUNK.v = v; D.DRUNK.shake = shake; };
const TIMES = Array.from({ length: 60 }, (_, i) => i * 0.37);
const bubbles = list => list.filter(p => String(p.col).startsWith('rgba(96,140,176'));
const PEOPLE = Object.keys(CH).filter(id => id !== 'dog');

check('sober, the hooks change nothing about anybody', () => {
  drunk(0);
  for (const id of PEOPLE) for (const t of [0.2, 3.1, 9.4]) assert.equal(wired(() => draw(id, t)), draw(id, t), `${id} at ${t}`);
});

check('drunk, Müller alone staggers and hiccups; the others are drawn as ever', () => {
  drunk(1);
  for (const id of PEOPLE.filter(id => id !== 'mueller')) for (const t of [0.2, 3.1]) assert.equal(wired(() => draw(id, t)), draw(id, t), id);
  assert.ok(TIMES.some(t => wired(() => draw('mueller', t)) !== draw('mueller', t)), 'Müller is drawn as if sober');
});

check('he leans at most three pixels off his feet, both ways, and less as it wears off', () => {
  const leans = v => { drunk(v); return TIMES.map(t => D.staggerX({ id: 'mueller' }, t)); };
  const full = leans(1), half = leans(0.3);
  assert.ok(Math.max(...full.map(Math.abs)) <= 3, `${Math.max(...full)}`);
  assert.ok(full.some(x => x > 0) && full.some(x => x < 0), 'he leans one way only');
  assert.ok(Math.max(...half.map(Math.abs)) < Math.max(...full.map(Math.abs)), 'it does not wear off');
  assert.deepEqual(leans(0).filter(x => x !== 0), []);
});

check('a hiccup comes every few seconds, its bubbles rise on the side he faces, then nothing', () => {
  drunk(1);
  const at = (t, dir) => { painted.length = 0; D.hiccup({ id: 'mueller', head: [100, 67], dir }, t); return bubbles(painted); };
  const { every, rise } = D.HICCUP;
  assert.ok(every >= 3 && every <= 8 && rise < every / 2, `every ${every} s, rising ${rise} s`);
  assert.ok(at(every * 3 + 0.3, 1).length > 0, 'no bubbles in a hiccup');
  assert.equal(at(every * 3 + rise + 0.3, 1).length, 0, 'the bubbles hang on between hiccups');
  for (const dir of [1, -1]) {
    const xs = at(every + 0.5, dir).map(p => p.x - 100);
    assert.ok(xs.length && xs.every(x => Math.sign(x) === dir), `facing ${dir}, bubbles at ${xs}`);
  }
  // they rise: the first bubble higher a moment later
  const y0 = Math.min(...at(every + 0.1, 1).map(p => p.y)), y1 = Math.min(...at(every + 0.8, 1).map(p => p.y));
  assert.ok(y1 < y0, `${y0} -> ${y1}`);
  drunk(0);
  assert.equal(at(every + 0.3, 1).length, 0, 'a sober man hiccups');
});

check('the picture sways only while he is drunk and the screen may shake', () => {
  const out = el();
  const sway = (v, shake) => { drunk(v, shake); images.length = 0; D.swayPicture(ctx, out, 2.5); return images.length; };
  assert.equal(sway(1, true), 3, 'the copy, the picture and its double');
  assert.equal(sway(1, false), 0, 'with the screen shake switched off, the picture sways anyway');
  assert.equal(sway(0, true), 0, 'a sober picture sways');
});

check('nothing of it draws a die or writes the world', () => {
  const before = JSON.stringify(W);
  draws = 0;
  drunk(1);
  wired(() => { for (const t of TIMES) { draw('mueller', t); draw('kevin', t); D.swayPicture(ctx, el(), t); } });
  assert.equal(draws, 0, `${draws} dice drawn`);
  assert.equal(JSON.stringify(W), before, 'the world changed');
  const own = src('render/drunk.js');
  assert.doesNotMatch(own, /Math\.random|\bfx\b|from '\.\.\/sim\//, 'render/drunk.js reaches into the simulation');
  // the simulation is told without a canvas: the benches load stage.js bare
  assert.doesNotMatch(src('core/drunk.js'), /^import /m, 'core/drunk.js loads something');
  assert.doesNotMatch(src('stage.js'), /from '\.\/render\//, 'stage.js loads a drawing module, and every bench without a canvas dies');
});

check('the game tells the stage how drunk, and the setting; nothing else does', () => {
  drunk(0, true);
  stage.values({ drunk: 0.4, shake: false });
  assert.deepEqual({ ...D.DRUNK }, { v: 0.4, shake: false });
  stage.values({ drunk: 7 });
  assert.equal(D.DRUNK.v, 1, 'more than drunk');
  stage.values({ l: 10 });
  assert.deepEqual({ ...D.DRUNK }, { v: 1, shake: false }, 'values without the two forget them');
  drunk(0, true);
  // only the game's mount sets the hooks, and a day starts sober
  const embed = src('embed.js'), mount = embed.slice(embed.indexOf('export function mountStage'), embed.indexOf('\n}\n', embed.indexOf('export function mountStage')));
  for (const k of ['drunkX: staggerX', 'drunkChar: hiccup', 'drunkPicture:']) assert.ok(mount.includes(k), `mountStage does not set ${k}`);
  assert.match(mount, /drunkPicture: \([^)]*\) => stageCalm\?\.matches \|\|/, 'the picture sways for whoever asked their system for calm');
  assert.match(embed, /startDay: landed\(\(\.\.\.a\) => \{ DRUNK\.v = 0;/, 'a day starts drunk');
  const others = ['stage.js', 'sim/loop.js', 'render/camera.js'].filter(n => /hooks\.drunk\w+ =/.test(src(n)));
  assert.deepEqual(others, [], 'set elsewhere too');
});

check('the hooks are called where a figure and the picture are finished', () => {
  const fig = src('art/figures.js'), live = src('render/live.js');
  assert.match(fig, /c\.x \+ \(c\.ax \|\| 0\) \+ \(hooks\.drunkX\?\.\(c, t\) \?\? 0\)/, 'Müller no longer leans');
  assert.match(fig, /mirror\(CX, false\);\n(?: *\/\/.*\n)* *hooks\.drunkChar\?\.\(c, t\);\n\}/, 'the hiccup is not drawn after the figure, outside its mirror');
  const end = live.slice(live.indexOf('export function render('));
  assert.ok(end.indexOf('hooks.drunkPicture?.(ox, out, t)') > end.indexOf('ox.fillStyle = vg') && end.indexOf('hooks.drunkPicture?.(ox, out, t)') < end.indexOf('drawInset(v, t)'),
    'the picture sways somewhere else than between the vignette and the call\'s corner');
});

Math.random = realRandom;
console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
