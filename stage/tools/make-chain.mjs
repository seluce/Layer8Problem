// Writes src/traces/chain.js: for every story flag that has a trace line
// (src/traces/lines), which answers set it (`by`: the event and the option's
// index, or a call's or meeting's result) and which events follow from it
// (`then`: every event whose reqStory names it), in data order. Both trees
// carry the same ids, so the German one is read and the English one held
// against it.
//   node tools/make-chain.mjs          write the file
//   node tools/make-chain.mjs --check  only compare, exit 1 on a difference
import fs from 'fs';
const GAME = new URL('../../src/', import.meta.url);
const OUT = new URL('../src/traces/chain.js', import.meta.url);

export async function computeChain(flags, lang = 'de') {
  const { POOL_NAMES } = await import(new URL('data.js', GAME));
  const out = Object.fromEntries(flags.map(f => [f, { by: [], then: [] }]));
  for (const name of POOL_NAMES) {
    const list = (await import(new URL(`data/${lang}/data_${name}.js`, GAME)))[name];
    if (!Array.isArray(list)) continue;
    for (const ev of list) {
      for (const r of [].concat(ev.reqStory || [])) if (out[r]) out[r].then.push(ev.id);
      if (ev.nodes) { for (const [k, res] of Object.entries(ev.results || {})) if (out[res.next]) out[res.next].by.push([ev.id, k]); }
      else (ev.opts || []).forEach((o, i) => { if (out[o.next]) out[o.next].by.push([ev.id, i]); });
    }
  }
  return out;
}

export function chainSource(chain) {
  const rows = Object.entries(chain).map(([f, c]) => `  ${f}: { by: ${JSON.stringify(c.by).replace(/"/g, "'")}, then: ${JSON.stringify(c.then).replace(/"/g, "'")} },`);
  return `// Made by tools/make-chain.mjs from the game's data; do not edit by hand.
// For every flag with a trace line: the answers that set it (event, option
// index or result) and the events that follow from it.
export const CHAIN = {
${rows.join('\n')}
};
`;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { MARK_LINES } = await import('../src/traces/lines/index.js');
  const flags = Object.keys(MARK_LINES);
  const de = await computeChain(flags, 'de'), en = await computeChain(flags, 'en');
  if (JSON.stringify(de) !== JSON.stringify(en)) { console.error('the trees disagree on the chain'); process.exit(1); }
  const src = chainSource(de);
  if (process.argv.includes('--check')) {
    const now = fs.existsSync(OUT) ? fs.readFileSync(OUT, 'utf8') : '';
    if (now !== src) { console.error('src/traces/chain.js is out of date: node tools/make-chain.mjs'); process.exit(1); }
    console.log(`chain up to date (${flags.length} flags)`);
  } else { fs.writeFileSync(OUT, src); console.log(`wrote src/traces/chain.js (${flags.length} flags)`); }
}
