// A day in the life of somebody of the house, as the player would see it
// following them (src/sim/lives.js): the time, the floor, the line under the
// picture whenever it changes, and what they did that nobody else does.
// Through the game's own entry, the way tools/bench/watch.test.mjs runs it.
//
//   node tools/life-of.mjs egon [--days=5] [--state=fresh|known|all] [--rep=60] [--seed=7] [--from=450] [--to=1000]
//
// --state  fresh: the first day in the house; known: ten days in; all: a
//          regular with every story the lives ask about seen and every badge
// --rep    how they stand with Müller, -100 to 100
// Prints in the language of the stage's German words.
import { readFileSync } from 'node:fs';

const arg = (name, def) => process.argv.find(a => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;
const who = process.argv[2] && !process.argv[2].startsWith('--') ? process.argv[2] : 'egon';
const days = Number(arg('days', 5)), state = arg('state', 'fresh'), rep = arg('rep', null), from = Number(arg('from', 450)), to = Number(arg('to', 1000));
let a = Number(arg('seed', 7)) >>> 0;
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

const { env } = await import('../src/sim/state.js');
const { tx } = await import('../src/core/text.js');
const { LIFE, doingOf } = await import('../src/sim/lives.js');
const { LIVES } = await import('../src/lives/index.js');
const { seen } = await import('../src/sim/everyday.js');
const { gameStage, mountStage, playStage, jumpStage, watchStage, LIFE_ASKS, stageLifeBook } = await import('../src/embed.js');
if (!LIVES[who]) { console.log(`No life for '${who}'. There are: ${Object.keys(LIVES).join(', ')}`); process.exit(1); }

const BADGES = JSON.parse(JSON.stringify([...readFileSync('../src/data/de/data_achievements.js', 'utf8').matchAll(/id: "(ach_\w+)"/g)].map(m => m[1])));
const career = state === 'all' ? { days: 40, weeks: 6, badges: BADGES.filter(b => LIFE_ASKS.includes(b)), seen: LIFE_ASKS.filter(x => !x.startsWith('ach_')) }
  : state === 'known' ? { days: 10, weeks: 2, badges: [], seen: [] } : { days: 0, weeks: 0, badges: [], seen: [] };
const clockOf = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60)).padStart(2, '0')}`;
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); each(); } };

mountStage(el());
playStage(true);
const total = new Map();
for (let d = 1; d <= days; d++) {
  gameStage.startDay({ dayIndex: d, career });
  if (rep !== null) gameStage.values({ rep: { [tx(`label.${who}`)]: Number(rep) } });
  jumpStage(from - env.time);
  console.log(`\n${tx(`label.${who}`)} - ${tx(`day.${['mon', 'tue', 'wed', 'thu', 'fri'][d - 1]}`)} (${state}${rep !== null ? `, rep ${rep}` : ''})`);
  let last = '';
  // followed all day: the stage runs ahead of a standing clock while the
  // player watches, 45 minutes at a time
  while (env.time < to) {
    watchStage(null); watchStage({ who });
    run(280, () => {
      const key = doingOf(who), w = seen(who), here = w ? w.floor : '-';
      const line = key ? `${tx(key)}` : '';
      if (line !== last) { if (line) console.log(`  ${clockOf(env.time)}  ${here.padEnd(4)}  ${line}`); last = line; }
    });
  }
  watchStage(null);
  for (const [, id, name] of LIFE.log) if (id === who) total.set(name, (total.get(name) ?? 0) + 1);
}
const book = stageLifeBook(who);
console.log(`\nIn ${days} days: ${total.size} of ${book.length} things of their own.`);
console.log('  ' + book.map(e => `${e.key.split('.').pop()} ${total.get(e.key.split('.').pop()) ?? 0}`).join(' · '));
const never = book.filter(e => !total.has(e.key.split('.').pop()));
if (never.length) console.log(`  never: ${never.map(e => `${e.key.split('.').pop()} (${e.kind})`).join(', ')}`);
