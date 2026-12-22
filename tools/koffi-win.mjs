// The Windows build's half of koffi, which is how the game talks to Steam.
// node tools/koffi-win.mjs   (npm run build:win runs it first)
//
// koffi keeps its native file in a package per system, and npm installs only
// the one for the computer it runs on. Built on Linux, the Windows game
// carried the Linux file alone: it started, found no Steam, and gave neither
// achievements nor leaderboards - with nothing but a line in a console nobody
// sees. This fetches the Windows package that package-lock.json names, holds
// it against the checksum written there, and puts its file into build/koffi/.
// electron-builder copies that to resources/koffi (package.json, win.
// extraResources), one of the places koffi looks.
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, copyFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NAME = 'node_modules/@koromix/koffi-win32-x64', OUT = join(ROOT, 'build/koffi'), FILE = join(OUT, 'win32_x64/koffi.node'), STAMP = join(OUT, 'version.txt');
const fail = why => { console.error(`❌ ${why}`); process.exit(1); };

const { packages } = JSON.parse(readFileSync(join(ROOT, 'package-lock.json'), 'utf8'));
const { version, resolved, integrity } = packages[NAME] ?? fail(`package-lock.json has no ${NAME}`);
const installed = JSON.parse(readFileSync(join(ROOT, 'node_modules/koffi/package.json'), 'utf8')).version;
if (installed !== version) fail(`koffi is ${installed} here and its Windows half ${version} in package-lock.json: run npm install`);
if (existsSync(FILE) && existsSync(STAMP) && readFileSync(STAMP, 'utf8') === integrity) { console.log(`✅ koffi ${version} for Windows is there`); process.exit(0); }

if (new URL(resolved).origin !== 'https://registry.npmjs.org') fail(`${resolved} is not npm's registry`);
const answer = await fetch(resolved).catch(e => fail(`${resolved}: ${e.message}`));
if (!answer.ok) fail(`${resolved}: ${answer.status}`);
const packed = Buffer.from(await answer.arrayBuffer()), [kind, sum] = integrity.split('-');
if (createHash(kind).update(packed).digest('base64') !== sum) fail(`${resolved} is not what package-lock.json names: nothing kept`);

const dir = mkdtempSync(join(tmpdir(), 'koffi-win-'));
try {
  writeFileSync(join(dir, 'package.tgz'), packed);
  execFileSync('tar', ['-xzf', 'package.tgz', 'package/win32_x64/koffi.node'], { cwd: dir });
  mkdirSync(dirname(FILE), { recursive: true });
  copyFileSync(join(dir, 'package/win32_x64/koffi.node'), FILE);
  writeFileSync(STAMP, integrity);
} finally { rmSync(dir, { recursive: true, force: true }); }
console.log(`✅ koffi ${version} for Windows fetched (${Math.round(packed.length / 1024)} KiB)`);
