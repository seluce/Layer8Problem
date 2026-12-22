// The 175 recorded days one after another in ONE process, as the game plays
// a week on one page. Before each day the random stream is set back to the
// day's seed; then beginDay() (what startDay() calls) puts the world back. Every day after the first is a day
// without a reload: state that slipped through shows in its log or world.
//   node tools/bench/one-process.mjs     (exit code 1 on a difference)
import { readFileSync } from 'node:fs';

let a = 1, calls = 0;
const next = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
Math.random = () => { calls++; return next(); };
const { runDay } = await import('./run-day.mjs');
const { CASES, parseFlags } = await import('./cases.mjs');
const LOADED = calls;   // what loading the modules took from the stream

const was = JSON.parse(readFileSync('tools/bench/golden.json', 'utf8'));
const bad = [];
let lines = 0, moments = 0;
for (const [n, c] of CASES.entries()) {
  // a process of its own draws LOADED times while loading. Here the first day
  // finds them drawn; every later one draws them again in beginDay(). A new
  // draw while loading that beginDay() does not repeat shows as a difference.
  a = c.seed >>> 0; if (n === 0) for (let i = 0; i < LOADED; i++) next();
  const now = runDay(c.day, parseFlags(c.flags)), rec = was[c.key];
  lines += now.log.length; moments += now.moments;
  const i = rec.log.findIndex((l, k) => JSON.stringify(l) !== JSON.stringify(now.log[k]));
  const s = rec.snaps.findIndex((x, k) => x !== now.snaps[k]);
  if (i >= 0 || rec.log.length !== now.log.length) bad.push(`${c.key}: log line ${i}\n    was ${JSON.stringify(rec.log[i])}\n    now ${JSON.stringify(now.log[i])}`);
  else if (s >= 0) bad.push(`${c.key}: same log, world differs from snapshot ${s} on`);
}
if (bad.length) { console.log(`${bad.length} of ${CASES.length} days differ when played in one process (the first stands alone)`); for (const b of bad.slice(0, 8)) console.log('  ' + b); process.exit(1); }
console.log(`all ${CASES.length} days in one process as recorded (${lines} log lines, ${LOADED} draws while loading, ${moments} rare moments played along)`);
