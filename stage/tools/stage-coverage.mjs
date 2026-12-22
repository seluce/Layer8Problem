// How far the staging has come: per pool, how many events have their own
// line (read in full) and how many still play at the pool's default.
// node tools/stage-coverage.mjs
const { STAGING, POOL_PLACE } = await import('../src/staging/index.js');
const GAME = new URL('../../src/', import.meta.url);
const { POOL_NAMES } = await import(new URL('data.js', GAME));
let all = 0, read = 0;
console.log('pool         read / events');
for (const pool of Object.keys(POOL_PLACE).filter(p => POOL_NAMES.includes(p))) {
  const evs = (await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool];
  const n = evs.filter(e => STAGING[pool]?.[e.id]).length;
  all += evs.length; read += n;
  console.log(`${pool.padEnd(12)} ${String(n).padStart(4)} / ${String(evs.length).padEnd(5)} ${'#'.repeat(Math.round(20 * n / evs.length)).padEnd(20, '.')}`);
}
console.log(`${'all'.padEnd(12)} ${String(read).padStart(4)} / ${all}`);
