// Parses every module under src/ and tools/bench/ as an ES module.
// `node --check` alone proves nothing here: without "type": "module" Node 22
// sees the import, decides the file is a module and stops without parsing it.
import { readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
const walk = d => readdirSync(d).flatMap(n => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : /\.m?js$/.test(n) ? [p] : []; });
const files = [...walk('src'), ...walk('tools/bench')];
let bad = 0;
for (const f of files) {
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  if (r.status !== 0) { bad++; console.log(`✗ ${f}\n${r.stderr.split('\n').slice(0, 4).join('\n')}`); }
}
console.log(bad ? `${bad} of ${files.length} files do not parse` : `all ${files.length} files parse`);
process.exit(bad ? 1 : 0);
