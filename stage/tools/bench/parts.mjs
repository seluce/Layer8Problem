// The followed days of a bench, shared out: each part() is a process of its
// own, PARTS of them (5 unless told) side by side and each from the same
// dice, so what a part sees does not hang on which ran before it. The bench
// itself plays none of them: it runs its tables, starts itself once per part
// with --part=<name>, and prints what they say in their order.
//
//   const { part, playParts } = partsOf(import.meta.url, { reset, mount });
//   await part('a name', () => { check(...); });     // sync or async
//   failures += await playParts();                   // after the last part
//
// `reset` puts the bench's count of failures back to nothing (the tables are
// the caller's), `mount` starts the stage. A part speaks only of itself; one
// that dies, or comes back without having checked anything, is a failure.
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

export const PART = process.argv.find(x => x.startsWith('--part='))?.slice(7);
const say = console.log;
if (PART) console.log = () => {};

export function partsOf(url, { reset, mount }) {
  const names = [];
  let played = false;
  if (PART) mount();
  async function part(name, f) {
    names.push(name);
    if (name !== PART) return;
    reset(); played = true; console.log = say;
    await f();
    console.log = () => {};
  }
  /** Called with the bench's own count of failures: a part ends here. */
  async function playParts(failures) {
    if (PART) {
      if (!played) say(`  FAIL no part called ${PART}: ${names.join(', ')}`);
      process.exit(played && !failures ? 0 : 1);
    }
    const open = [...names], told = {};
    await Promise.all(Array.from({ length: Math.max(1, Math.min(+(process.env.PARTS ?? 5), names.length)) }, async () => {
      for (let name; (name = open.shift());) {
        const from = Date.now();
        told[name] = await new Promise(done => execFile(process.execPath, [fileURLToPath(url), `--part=${name}`], { maxBuffer: 2 ** 26 }, (err, out, errs) => done({ err, out, errs, s: Math.round((Date.now() - from) / 1000) })));
      }
    }));
    let bad = 0;
    for (const name of names) {
      const { err, out, errs, s } = told[name], here = out.match(/^  FAIL /gm)?.length ?? 0;
      console.log(`\n${name} (${s} s)`);
      process.stdout.write(out);
      bad += here;
      if (!here && (err || !/^  ok   /m.test(out))) { bad++; console.log(`  FAIL ${name} did not finish: ${(errs || err?.message || 'it checked nothing').trim().split('\n').slice(-6).join(' | ')}`); }
    }
    return bad;
  }
  return { part, playParts };
}
