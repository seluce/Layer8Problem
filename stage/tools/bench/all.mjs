// Every bench of the stage, several at once, the longest first and at the
// lowest priority, so the operator's own programs always come before them.
// Run one after another they took three and a half hours, with eleven of the
// machine's twelve cores idle for most of it.
//
// node tools/bench/all.mjs [--slots=n] [--only=acts,seats] [--skip=golden]
//
// A bench that shares its work out itself (acts, seats, guestlives, golden and those with parts.mjs, lives, broken, film, storm, season, clutter, finds and topics: PARTS processes)
// takes as many slots as it starts processes and is told how many it got.
// A new bench is started only while the machine has MIN_FREE_MB to spare for
// it, and none may grow past HEAP_MB, so a runaway one dies on its own rather
// than taking the desktop down with it. Each bench's output goes to
// tools/work/bench/<name>.log, and how long each took to times.json beside
// it, which orders the next run. Exit code 1 if any bench fails.
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync, openSync, closeSync } from 'node:fs';
import { availableParallelism, freemem, setPriority } from 'node:os';
import { fileURLToPath } from 'node:url';

const HERE = fileURLToPath(new URL('.', import.meta.url));
const STAGE = fileURLToPath(new URL('../..', import.meta.url));
const OUT = `${STAGE}tools/work/bench/`;
const TIMES = `${OUT}times.json`;
const HEAP_MB = 3072, MIN_FREE_MB = 2500, LIMIT_S = 7200;
// the benches that share out their own work, and into how many processes
// beside themselves (each counts its own: seats runs PARTS + 1), and at most
// how many parts help one: guestlives has ten days, two to a process, lives ten parts of unequal length
const SHARES = { 'acts.test.mjs': n => n, 'seats.test.mjs': n => n + 1, 'guestlives.test.mjs': n => n, 'lives.test.mjs': n => n, 'golden.mjs': n => n, 'broken.test.mjs': n => n, 'film.test.mjs': n => n, 'comes.test.mjs': n => n, 'storm.test.mjs': n => n, 'season.test.mjs': n => n, 'clutter.test.mjs': n => n, 'finds.test.mjs': n => n, 'evening.test.mjs': n => n, 'cold.test.mjs': n => n, 'fly.test.mjs': n => n, 'topics.test.mjs': n => n };
const MOST = { 'guestlives.test.mjs': 5, 'lives.test.mjs': 5, 'golden.mjs': 6, 'broken.test.mjs': 5, 'film.test.mjs': 4, 'comes.test.mjs': 5, 'storm.test.mjs': 5, 'season.test.mjs': 5, 'clutter.test.mjs': 5, 'finds.test.mjs': 5, 'evening.test.mjs': 5, 'cold.test.mjs': 5, 'fly.test.mjs': 5, 'topics.test.mjs': 5 };
// the order of a first run, before times.json knows better
const FIRST = ['guestlives.test.mjs', 'acts.test.mjs', 'seats.test.mjs', 'comes.test.mjs', 'lives.test.mjs', 'broken.test.mjs', 'render-smoke.mjs', 'watch.test.mjs', 'golden.mjs', 'one-process.mjs'];

const arg = name => process.argv.find(x => x.startsWith(`--${name}=`))?.split('=')[1];
const list = name => arg(name)?.split(',').map(x => (x.endsWith('.mjs') ? x : existsSync(`${HERE}${x}.test.mjs`) ? `${x}.test.mjs` : `${x}.mjs`)) ?? null;
const SLOTS = +(arg('slots') ?? Math.max(1, availableParallelism() - 1));

const all = ['golden.mjs', 'one-process.mjs', 'render-smoke.mjs', ...readdirSync(HERE).filter(f => f.endsWith('.test.mjs')).sort()];
const only = list('only'), skip = list('skip') ?? [];
for (const f of [...(only ?? []), ...skip]) if (!all.includes(f)) { console.error(`no bench ${f}`); process.exit(2); }
const known = existsSync(TIMES) ? JSON.parse(readFileSync(TIMES, 'utf8')) : {};
const guess = f => known[f] ?? (FIRST.includes(f) ? 10000 - FIRST.indexOf(f) : 60);
const todo = all.filter(f => (!only || only.includes(f)) && !skip.includes(f)).sort((a, b) => guess(b) - guess(a));

// everything started from here inherits the priority, the shares' processes too
setPriority(19);
mkdirSync(OUT, { recursive: true });

const width = f => Math.max(1, Math.min(SHARES[f] ? SLOTS - 1 : 1, MOST[f] ?? 8));
const slotsOf = f => (SHARES[f] ? SHARES[f](width(f)) : 1);
const results = [], running = new Map();
let used = 0;
const started = Date.now();
const secs = ms => Math.round(ms / 1000);
const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

function start(f) {
  const parts = width(f), slots = slotsOf(f);
  const log = openSync(`${OUT}${f.replace(/\.mjs$/, '')}.log`, 'w');
  const child = spawn(process.execPath, [`${HERE}${f}`], {
    cwd: STAGE, stdio: ['ignore', log, log],
    env: { ...process.env, PARTS: String(parts), NODE_OPTIONS: `${process.env.NODE_OPTIONS ?? ''} --max-old-space-size=${HEAP_MB}`.trim() },
  });
  const t0 = Date.now(), timer = setTimeout(() => child.kill('SIGKILL'), LIMIT_S * 1000);
  used += slots;
  running.set(f, { child, slots });
  child.on('exit', (code, signal) => {
    clearTimeout(timer); closeSync(log);
    used -= slots; running.delete(f);
    const s = secs(Date.now() - t0), text = readFileSync(`${OUT}${f.replace(/\.mjs$/, '')}.log`, 'utf8').trimEnd().split('\n');
    const ok = code === 0;
    results.push({ f, ok, s, last: signal ? `killed (${signal})` : text.at(-1) ?? '' });
    console.log(`${ok ? '  ok  ' : '  FAIL'} ${f.padEnd(22)} ${clock(s).padStart(6)}   ${ok ? '' : (signal ? `killed (${signal})` : text.slice(-3).join(' | ')).slice(0, 160)}`);
    next();
  });
}

// the longest first; one that does not fit yet is passed over for those that
// do, so no slot stands idle while a share-out waits for room
let waiting = null;
function next() {
  for (let i = 0; i < todo.length;) {
    const f = todo[i], need = slotsOf(f);
    if (used && used + need > SLOTS) { i++; continue; }
    if (used && freemem() / 2 ** 20 < MIN_FREE_MB * Math.min(need, 2)) { waiting ??= setTimeout(() => { waiting = null; next(); }, 5000); break; }
    todo.splice(i, 1); start(f);
  }
  if (!todo.length && !running.size) finish();
}

function finish() {
  const failed = results.filter(r => !r.ok);
  for (const r of results) known[r.f] = r.s;
  writeFileSync(TIMES, JSON.stringify(known, null, 1) + '\n');
  console.log(`\n${results.length - failed.length} of ${results.length} benches passed in ${clock(secs(Date.now() - started))}${failed.length ? `; failed: ${failed.map(r => r.f).join(', ')}` : ''}`);
  console.log(`logs in ${OUT}`);
  process.exit(failed.length ? 1 : 0);
}

console.log(`${todo.length} benches, ${SLOTS} at once, at the lowest priority\n`);
next();
