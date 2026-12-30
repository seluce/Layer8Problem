// The excuses as the benches read events (src/staging/acts-excuses.js, the
// game's data_alibis.js): they lie in no pool, and nobody answers them.
const GAME = new URL('../../../src/', import.meta.url);

/** [id, { pool, e }] for a tree, 'de' or 'en'. */
export async function excuseEvents(code) {
  const { alibis } = await import(new URL(`data/${code}/data_alibis.js`, GAME));
  return Object.entries(alibis.tales).map(([id, tale]) => [`excuse_${id}`, { pool: 'excuse', e: { id: `excuse_${id}`, char: null, text: tale.done } }]);
}
