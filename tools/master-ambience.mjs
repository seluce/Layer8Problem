/**
 * Puts the chosen room textures into the game (8.0): levels each take to
 * TEXTURE_LUFS, closes its loop, encodes it and names it by the checksum of
 * its bytes, then writes src/engine/ambience_files.js. Never edit that table
 * by hand.
 *
 * Usage: node tools/master-ambience.mjs --pick=office:1,canteen:2,...
 *                                       (npm run ambience:master -- ...)
 *   --pick=<id>:<take>[,..]  the take that won, per texture; a texture left
 *                            out keeps the file it has
 *   --drop=<id>[,..]         takes a texture out of the game again
 *   --from=<dir>             where the takes are (default ambience/takes/)
 *   --out=<dir>              a trial: files and table go there, the game's
 *                            are not touched
 *
 * No network and no key: ffmpeg (with libopus) and arithmetic, so it can be
 * run as often as an ear asks for it.
 *
 * WHY THE SEAM IS CROSSFADED. The provider makes the take as a loop, and Ogg
 * Opus keeps its length exact - but a seam that is a hair off clicks once
 * every twenty seconds for as long as the player watches. The last
 * SEAM_SECONDS are laid over the first and cut away: whatever the take
 * was, its end runs into its beginning.
 *
 * WHY -34 LUFS. A texture at level 1 is as loud as a bed at level 1
 * (ambience_voices.js BED_LUFS), so the stage's levels mean the same for
 * both and the mix of a room is the stage's numbers.
 */
import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, rmSync, renameSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { TEXTURE_LUFS, AMBIENCE_FILES } from '../src/engine/ambience_files.js';
import { AMBIENCE_TAKES, TAKES_DIR } from './make-ambience.mjs';

const ROOT = fileURLToPath(new URL('..', import.meta.url));
const SR = 48000, KBPS = 96;
export const SEAM_SECONDS = 0.25;
const arg = (name) => process.argv.find(a => a.startsWith(`--${name}=`))?.slice(name.length + 3);

function ffmpeg(argv, what) {
    const r = spawnSync('ffmpeg', ['-hide_banner', '-nostdin', ...argv], { maxBuffer: 1 << 30 });
    if (r.status !== 0) { console.error(`ffmpeg failed while ${what}:\n${r.stderr.toString().slice(-1500)}`); process.exit(1); }
    return r;
}
function decode(path) {
    const r = ffmpeg(['-v', 'error', '-i', path, '-f', 'f32le', '-ac', '2', '-ar', String(SR), '-'], `decoding ${path}`);
    return new Float32Array(r.stdout.buffer, r.stdout.byteOffset, r.stdout.byteLength / 4).slice();
}
function loudness(path, raw = false) {
    const input = raw ? ['-f', 'f32le', '-ac', '2', '-ar', String(SR), '-i', path] : ['-i', path];
    const r = ffmpeg(['-v', 'info', '-nostats', ...input, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-'], `measuring ${path}`);
    const m = r.stderr.toString().match(/I:\s+(-?[\d.]+) LUFS/g);
    if (!m) { console.error(`No loudness in ffmpeg's report for ${path}`); process.exit(1); }
    return parseFloat(m[m.length - 1].replace(/[^-\d.]/g, ''));
}

/** Interleaved stereo with its last `seconds` laid over its first, equal
 *  power, and cut off: played in a loop, the end runs into the beginning. */
export function closeLoop(x, seconds = SEAM_SECONDS) {
    const frames = x.length / 2, k = Math.min(Math.floor(seconds * SR), Math.floor(frames / 4));
    const out = x.slice(0, (frames - k) * 2);
    for (let i = 0; i < k; i++) {
        const u = (i + 0.5) / k, a = Math.sin(u * Math.PI / 2), b = Math.cos(u * Math.PI / 2);
        for (let c = 0; c < 2; c++) out[i * 2 + c] = x[i * 2 + c] * a + x[(frames - k + i) * 2 + c] * b;
    }
    return out;
}

function writeTable(path, files) {
    const rows = Object.keys(files).sort().map(id => `    ${id}: { file: '${files[id].file}', take: ${files[id].take}, lufs: ${files[id].lufs} },`);
    writeFileSync(path, `// The bought room textures (8.0): written by tools/master-ambience.mjs, never
// by hand. A texture the stage asks for (stage/src/render/ears.js TEXTURES)
// and that is missing here is not heard - the room plays its beds alone.
// Each file is levelled to TEXTURE_LUFS and named by the checksum of its
// bytes, like the music (music_files.js).
export const AMBIENCE_DIR = 'audio/ambience';
export const TEXTURE_LUFS = ${TEXTURE_LUFS};
export const AMBIENCE_FILES = {${rows.length ? `\n${rows.join('\n')}\n` : ''}};
`);
}

function main() {
    const picks = (arg('pick') ?? '').split(',').filter(Boolean).map(p => p.split(':'));
    const drops = (arg('drop') ?? '').split(',').filter(Boolean);
    const from = arg('from') ?? TAKES_DIR, trial = arg('out');
    const outDir = trial ?? `${ROOT}public/audio/ambience/`, table = trial ? `${trial}/ambience_files.js` : `${ROOT}src/engine/ambience_files.js`;
    const unknown = [...picks.map(p => p[0]), ...drops].filter(id => !AMBIENCE_TAKES[id]);
    if (unknown.length) { console.error(`No such texture: ${unknown.join(', ')}`); process.exit(1); }
    if (!picks.length && !drops.length) {
        console.log('Textures in the game:');
        for (const id of Object.keys(AMBIENCE_TAKES)) console.log(`  ${id.padEnd(9)} ${AMBIENCE_FILES[id] ? `take ${AMBIENCE_FILES[id].take}, ${AMBIENCE_FILES[id].file}` : '-'}`);
        console.log('\nPick takes with --pick=<id>:<take>,...');
        return;
    }
    mkdirSync(outDir, { recursive: true });
    const files = { ...AMBIENCE_FILES };
    for (const id of drops) delete files[id];
    for (const [id, take] of picks) {
        const src = `${from}${from.endsWith('/') ? '' : '/'}${id}.${take}.opus`;
        if (!existsSync(src)) { console.error(`No take ${src}`); process.exit(1); }
        const raw = `${outDir}/.${id}.f32`, tmp = `${outDir}/.${id}.opus`;
        const looped = closeLoop(decode(src));
        writeFileSync(raw, Buffer.from(looped.buffer, looped.byteOffset, looped.byteLength));
        const gain = TEXTURE_LUFS - loudness(raw, true);
        ffmpeg(['-v', 'error', '-y', '-f', 'f32le', '-ar', String(SR), '-ac', '2', '-i', raw, '-af', `volume=${gain.toFixed(2)}dB`,
            '-c:a', 'libopus', '-b:a', `${KBPS}k`, '-fflags', '+bitexact', '-flags:a', '+bitexact', '-map_metadata', '-1', tmp], `encoding ${id}`);
        rmSync(raw);
        const name = `${id}.${createHash('sha1').update(readFileSync(tmp)).digest('hex').slice(0, 8)}.opus`;
        renameSync(tmp, `${outDir}/${name}`);
        files[id] = { file: name, take: Number(take), lufs: +loudness(`${outDir}/${name}`).toFixed(1) };
        console.log(`${id.padEnd(9)} take ${take}: ${gain >= 0 ? '+' : ''}${gain.toFixed(1)} dB, ${files[id].lufs} LUFS, ${(looped.length / 2 / SR).toFixed(2)} s -> ${name}`);
    }
    // only the files the table names stay
    const keep = new Set(Object.values(files).map(f => f.file));
    for (const f of readdirSync(outDir)) if (/^\w+\.[0-9a-f]{8}\.opus$/.test(f) && !keep.has(f)) rmSync(`${outDir}/${f}`);
    writeTable(table, files);
    console.log(`\n${table.replace(ROOT, '')} written. Build, then commit docs/audio/ambience with it.`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main();
