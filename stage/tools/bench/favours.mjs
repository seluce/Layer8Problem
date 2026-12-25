// The favours and the open accounts as the benches read events: they lie in
// no pool (src/staging/acts-favours.js, the game's data_favours.js), so what
// can come of each of them is put together here from the prose itself.
const GAME = new URL('../../../src/', import.meta.url);
const { NAME_OF } = await import(new URL('engine/favours.js', GAME));

/** [id, { pool, e }] for a tree, 'de' or 'en'. */
export async function favourEvents(code) {
  const { favours } = await import(new URL(`data/${code}/data_favours.js`, GAME)), out = [], ids = Object.keys(NAME_OF);
  const add = (pool, id, who, text, results) => out.push([id, { pool, e: { id, char: NAME_OF[who], text, results: Object.fromEntries(Object.entries(results).filter(([, r]) => r).map(([k, r]) => [k, { txt: r }])) } }]);
  for (const who of ids) {
    const { use, bill } = favours[who];
    // Egon and Frau Elster come into a scene that is open already
    if (who !== 'egon' && who !== 'elster') {
      add('favour', `favour_${who}`, who, use.text, { hook: use.hook, free: use.free });
      for (const [pal, text] of Object.entries(use.duo ?? {})) add('favour', `favour_${who}_${pal}`, who, text, { duo: use.r ?? text });
    }
    add('bill', `bill_${who}`, who, bill.text, { r: bill.r, r0: bill.r0, ...Object.fromEntries(ids.filter(p => p !== who).map(p => [p, favours[p].peace])) });
  }
  return out;
}
