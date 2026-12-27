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
    // everything is told in two ways, and the second is a scene of its own
    const told = (id, i) => (i ? `${id}_${i + 1}` : id);
    const peace = Object.fromEntries(ids.filter(p => p !== who).flatMap(p => favours[p].peace.map((text, i) => [told(p, i), text])));
    favours[who].use.forEach((use, i) => {
      // Egon and Frau Elster come into a scene that is open already
      if (who === 'egon' || who === 'elster') return;
      add('favour', told(`favour_${who}`, i), who, use.text, { hook: use.hook, free: use.free });
      for (const [pal, text] of Object.entries(use.duo ?? {})) add('favour', told(`favour_${who}_${pal}`, i), who, text, { duo: use.r ?? text });
    });
    favours[who].bill.forEach((bill, i) => add('bill', told(`bill_${who}`, i), who, bill.text, { r: bill.r, r0: bill.r0, ...peace }));
  }
  return out;
}
