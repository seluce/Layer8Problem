// The stage's own regression record. Runs the same 175 days as
// tools/identity/run.html in Node and holds each log, and a checksum of the
// world every 200 steps, against tools/bench/golden.json.
//
// The old prototype stays the reference only while the modules are meant to
// behave exactly like it. Once a change is MEANT to alter a day (a second
// floor, a new scene), that change goes in with --bless, and the diff of
// golden.json in the commit shows which days it touched.
//
// Every day is a process of its own and needs no other: PARTS of them (5
// unless told) run side by side.
//
//   node tools/bench/golden.mjs            compare
//   node tools/bench/golden.mjs --bless    write the record anew
import { execFile } from 'node:child_process';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { promisify } from 'node:util';
import { CASES as cases } from './cases.mjs';

const FILE = 'tools/bench/golden.json';
const bless = process.argv.includes('--bless');
const now = {}, open = [...cases], runs = promisify(execFile);
// in the order of the cases, whichever day is through first (--bless writes it)
for (const c of cases) now[c.key] = null;
await Promise.all(Array.from({ length: Math.max(1, +(process.env.PARTS ?? 5)) }, async () => {
  for (let c; (c = open.shift());) now[c.key] = JSON.parse((await runs(process.execPath, ['tools/bench/day.mjs', String(c.day), String(c.seed), c.flags, 'snaps'], { encoding: 'utf8', maxBuffer: 2 ** 26 })).stdout);
}));
const lines = Object.values(now).reduce((n, r) => n + r.log.length, 0);

if (bless || !existsSync(FILE)) {
  writeFileSync(FILE, JSON.stringify(now, null, 0).replace(/\],"/g, '],\n"').replace(/\},"/g, '},\n"') + '\n');
  console.log(`written: ${cases.length} days, ${lines} log lines`);
  process.exit(0);
}
const was = JSON.parse(readFileSync(FILE, 'utf8'));
const bad = [];
for (const c of cases) {
  const a = was[c.key], b = now[c.key];
  if (!a) { bad.push(`${c.key}: not in the record`); continue; }
  const i = a.log.findIndex((l, k) => JSON.stringify(l) !== JSON.stringify(b.log[k]));
  if (i >= 0 || a.log.length !== b.log.length) { const k = i >= 0 ? i : Math.min(a.log.length, b.log.length); bad.push(`${c.key}: log line ${k}\n    was ${JSON.stringify(a.log[k])}\n    now ${JSON.stringify(b.log[k])}`); continue; }
  const s = a.snaps.findIndex((x, k) => x !== b.snaps[k]);
  if (s >= 0 || a.snaps.length !== b.snaps.length) bad.push(`${c.key}: same log, world differs from snapshot ${s >= 0 ? s : Math.min(a.snaps.length, b.snaps.length)} on`);
}
for (const k of Object.keys(was)) if (!now[k]) bad.push(`${k}: in the record, no longer run`);
console.log(bad.length ? `${bad.length} of ${cases.length} days differ\n  ` + bad.slice(0, 12).join('\n  ') : `all ${cases.length} days as recorded (${lines} log lines)`);
process.exit(bad.length ? 1 : 0);
