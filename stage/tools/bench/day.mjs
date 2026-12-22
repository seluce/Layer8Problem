// One stage day in Node, stepped like tools/identity/run.html, printed as JSON.
// node tools/bench/day.mjs <day 0-4> <seed> [flag:dayIndex,...] [snaps]
// With `snaps` it prints { log, snaps }: a checksum of the world every 200 steps as well.
// The demo pages and this script must produce the same log for the same seed:
// that proves the simulation does not depend on the page or the drawing.
const [day = '1', seed = '1', flagArg = '', mode = ''] = process.argv.slice(2);
let a = (+seed) >>> 0;
Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const { runDay } = await import('./run-day.mjs');
const { parseFlags } = await import('./cases.mjs');
const r = runDay(+day, parseFlags(flagArg));
console.log(JSON.stringify(mode === 'snaps' ? r : r.log));
