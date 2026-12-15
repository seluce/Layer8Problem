// Draws the pixel interface's font: src/assets/fonts/globalcorp-pixel-*.woff.
//
//   node tools/make-pixel-font.mjs           writes both weights
//   node tools/make-pixel-font.mjs --sheet   also prints every glyph
//
// The letters are our own, drawn below as rows of # and . - no font of
// anybody's is in them, so there is no licence to ship. They go with the
// pixel stage (stage/): its signs are painted in a 3 by 5 alphabet that is
// fine for KAFFEE on a wall and too small for a sentence's worth of capitals,
// so the interface has one of 5 by 7 with small letters.
//
// One em is eight pixels of the drawing: at 1rem (16 px) a drawn pixel is two
// on the screen, at 1.5rem three, at 2rem four. Sizes between blur a little
// at the edges, which the two larger text sizes of the settings accept.
//
// The heavy weight is the regular one laid over itself a pixel to the right,
// which is how a bold face was made on machines that drew like this. M and W
// close up that way and have a drawing of their own (HEAVY).
//
// WOFF and not WOFF2: node can write it with nothing but zlib, and the two
// files together are smaller than one portrait.
import { deflateSync } from 'node:zlib';
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const UNIT = 100, EM = 8 * UNIT, ASCENT = 9, DESCENT = 2;

// Seven rows from the top of a capital to the base line; more rows hang below
// it. `^` in front of a name's rows adds an accent above (DOTS).
const G = {
    A: '.###. #...# #...# ##### #...# #...# #...#',
    B: '####. #...# #...# ####. #...# #...# ####.',
    C: '.###. #...# #.... #.... #.... #...# .###.',
    D: '####. #...# #...# #...# #...# #...# ####.',
    E: '#### #... #... ###. #... #... ####',
    F: '#### #... #... ###. #... #... #...',
    // square on the right, or a heavy EG reads E6
    G: '.#### #.... #.... #..## #...# #...# .####',
    H: '#...# #...# #...# ##### #...# #...# #...#',
    I: '### .#. .#. .#. .#. .#. ###',
    J: '..## ...# ...# ...# ...# #..# .##.',
    K: '#...# #..#. #.#.. ##... #.#.. #..#. #...#',
    L: '#... #... #... #... #... #... ####',
    M: '#...# ##.## #.#.# #.#.# #...# #...# #...#',
    N: '#...# ##..# ##..# #.#.# #..## #..## #...#',
    O: '.###. #...# #...# #...# #...# #...# .###.',
    P: '####. #...# #...# ####. #.... #.... #....',
    Q: '.###. #...# #...# #...# #.#.# #..#. .##.#',
    R: '####. #...# #...# ####. #.#.. #..#. #...#',
    S: '.#### #.... #.... .###. ....# ....# ####.',
    T: '##### ..#.. ..#.. ..#.. ..#.. ..#.. ..#..',
    U: '#...# #...# #...# #...# #...# #...# .###.',
    V: '#...# #...# #...# #...# #...# .#.#. ..#..',
    W: '#...# #...# #...# #.#.# #.#.# ##.## #...#',
    X: '#...# #...# .#.#. ..#.. .#.#. #...# #...#',
    Y: '#...# #...# .#.#. ..#.. ..#.. ..#.. ..#..',
    Z: '##### ....# ...#. ..#.. .#... #.... #####',
    a: '..... ..... .###. ....# .#### #...# .####',
    b: '#.... #.... ####. #...# #...# #...# ####.',
    c: '.... .... .### #... #... #... .###',
    d: '....# ....# .#### #...# #...# #...# .####',
    e: '..... ..... .###. #...# ##### #.... .###.',
    f: '..## .#.. #### .#.. .#.. .#.. .#..',
    g: '..... ..... .#### #...# #...# #...# .#### ....# .###.',
    h: '#.... #.... ####. #...# #...# #...# #...#',
    i: '# . # # # # #',
    j: '..# ... ..# ..# ..# ..# ..# #.# .#.',
    k: '#... #... #..# #.#. ##.. #.#. #..#',
    l: '#. #. #. #. #. #. .#',
    m: '..... ..... ##.#. #.#.# #.#.# #.#.# #.#.#',
    n: '..... ..... ####. #...# #...# #...# #...#',
    o: '..... ..... .###. #...# #...# #...# .###.',
    p: '..... ..... ####. #...# #...# #...# ####. #.... #....',
    q: '..... ..... .#### #...# #...# #...# .#### ....# ....#',
    r: '.... .... #.## ##.. #... #... #...',
    s: '..... ..... .#### #.... .###. ....# ####.',
    t: '.#.. .#.. #### .#.. .#.. .#.. ..##',
    u: '..... ..... #...# #...# #...# #...# .####',
    v: '..... ..... #...# #...# #...# .#.#. ..#..',
    w: '..... ..... #...# #...# #.#.# #.#.# .#.#.',
    x: '..... ..... #...# .#.#. ..#.. .#.#. #...#',
    y: '..... ..... #...# #...# #...# #...# .#### ....# .###.',
    z: '.... .... #### ...# .##. #... ####',
    'ß': '.##. #..# #..# #.#. #..# #..# #.#.',
    0: '.###. #...# #..## #.#.# ##..# #...# .###.',
    1: '.#. ##. .#. .#. .#. .#. ###',
    2: '.###. #...# ....# ...#. ..#.. .#... #####',
    3: '.###. #...# ....# ..##. ....# #...# .###.',
    4: '...#. ..##. .#.#. #..#. ##### ...#. ...#.',
    5: '##### #.... ####. ....# ....# #...# .###.',
    6: '.###. #.... #.... ####. #...# #...# .###.',
    7: '##### ....# ...#. ..#.. .#... .#... .#...',
    8: '.###. #...# #...# .###. #...# #...# .###.',
    9: '.###. #...# #...# .#### ....# ....# .###.',
    '.': '. . . . . . #',
    ',': '.. .. .. .. .. .# .# #.',
    ':': '. . # . . # .',
    ';': '.. .. .# .. .. .# .# #.',
    '!': '# # # # # . #',
    '?': '.###. #...# ....# ...#. ..#.. ..... ..#..',
    "'": '# # . . . . .',
    '"': '#.# #.# ... ... ... ... ...',
    '„': '... ... ... ... ... #.# #.# #.#',
    '“': '#.# #.# ... ... ... ... ...',
    '”': '#.# #.# ... ... ... ... ...',
    '’': '# # . . . . .',
    '-': '... ... ... ### ... ... ...',
    '−': '... ... ... ### ... ... ...',
    '–': '.... .... .... #### .... .... ....',
    '…': '..... ..... ..... ..... ..... ..... #.#.#',
    '_': '.... .... .... .... .... .... ####',
    '+': '..... ..... ..#.. ..#.. ##### ..#.. ..#..',
    '=': '.... .... #### .... #### .... ....',
    '/': '....# ....# ...#. ..#.. .#... #.... #....',
    '\\': '#.... #.... .#... ..#.. ...#. ....# ....#',
    '%': '##..# ##..# ...#. ..#.. .#... #..## #..##',
    '&': '.##.. #..#. #.#.. .#... #.#.# #..#. .##.#',
    '#': '.#.#. .#.#. ##### .#.#. ##### .#.#. .#.#.',
    '*': '..... ..#.. #.#.# .###. #.#.# ..#.. .....',
    '(': '..# .#. #.. #.. #.. .#. ..#',
    ')': '#.. .#. ..# ..# ..# .#. #..',
    '[': '### #.. #.. #.. #.. #.. ###',
    ']': '### ..# ..# ..# ..# ..# ###',
    '<': '...# ..#. .#.. #... .#.. ..#. ...#',
    '>': '#... .#.. ..#. ...# ..#. .#.. #...',
    '|': '# # # # # # # # #',
    '@': '.###. #...# #.### #.#.# #.##. #.... .###.',
    '€': '..### .#... ####. .#... ####. .#... ..###',
    '↑': '..#.. .###. #.#.# ..#.. ..#.. ..#.. ..#..',
    '↓': '..#.. ..#.. ..#.. ..#.. #.#.# .###. ..#..',
    '←': '..... ..#.. .#... ##### .#... ..#.. .....',
    '→': '..... ..#.. ...#. ##### ...#. ..#.. .....',
    '×': '..... #...# .#.#. ..#.. .#.#. #...# .....',
    '·': '. . . # . . .',
};
const HEAVY = {
    M: '##...## ###.### ####### ##.#.## ##...## ##...## ##...##',
    W: '##...## ##...## ##...## ##.#.## ####### ###.### ##...##',
    N: '##..## ###.## ###.## ###### ##.### ##.### ##..##',
    m: '....... ....... ######. ##.#.## ##.#.## ##.#.## ##.#.##',
    w: '....... ....... ##...## ##...## ##.#.## ##.#.## .#####.',
    K: '##..## ##.##. ####.. ###... ####.. ##.##. ##..##',
    0: '.####. ##..## ##.### ###### ###.## ##..## .####.',
    '#': '.##.##. .##.##. ####### .##.##. ####### .##.##. .##.##.',
    '%': '##....# ##...## ....##. ...##.. ..##... ##...## #....##',
    '"': '##.## ##.## ..... ..... ..... ..... .....',
    '\u201c': '##.## ##.## ..... ..... ..... ..... .....',
    '\u201d': '##.## ##.## ..... ..... ..... ..... .....',
    '\u201e': '..... ..... ..... ..... ..... ##.## ##.## .#.#.',
    '\u2026': '........ ........ ........ ........ ........ ........ ##.##.##',
    '*': '....... .#.#.#. ..###.. ####### ..###.. .#.#.#. .......',
};
const DOTS = { 'Ä': 'A', 'Ö': 'O', 'Ü': 'U', 'ä': 'a', 'ö': 'o', 'ü': 'u' };

const rows = s => s.split(' ').map(r => [...r].map(c => c === '#'));
const heavier = r => r.map(line => Array.from({ length: line.length + 1 }, (_, i) => !!(line[i] || line[i - 1])));

/** A glyph as [x, y] pixels, y counted up from the base line. */
function pixels(ch, heavy) {
    const base = DOTS[ch] ?? ch;
    const art = heavy ? (HEAVY[base] ? rows(HEAVY[base]) : heavier(rows(G[base]))) : rows(G[base]);
    const w = Math.max(...art.map(r => r.length));
    const on = [];
    art.forEach((line, i) => line.forEach((p, x) => { if (p) on.push([x, 6 - i]); }));
    if (DOTS[ch]) {
        // over a capital with a row of air, over a small letter likewise
        const y = base === base.toUpperCase() ? 8 : 6, l = Math.floor((w - 1) / 2) - 1, r = w - 1 - l;
        for (const x of heavy ? [l - 1, l, r, r + 1] : [l, r]) on.push([x, y]);
    }
    return { w, on };
}

// Runs of pixels in a row become one box each; overlapping outlines are
// avoided by that, and nonzero filling needs no more.
function contours({ on }) {
    const byRow = new Map();
    for (const [x, y] of on) byRow.set(y, [...(byRow.get(y) ?? []), x]);
    const out = [];
    for (const [y, xs] of byRow) {
        xs.sort((a, b) => a - b);
        let from = xs[0], last = xs[0];
        const push = () => out.push([from, y, last + 1, y + 1]);
        for (const x of xs.slice(1)) { if (x !== last + 1) { push(); from = x; } last = x; }
        push();
    }
    return out;
}

const u16 = n => { const b = Buffer.alloc(2); b.writeUInt16BE(n & 0xffff); return b; };
const i16 = n => { const b = Buffer.alloc(2); b.writeInt16BE(n); return b; };
const u32 = n => { const b = Buffer.alloc(4); b.writeUInt32BE(n >>> 0); return b; };
const pad4 = b => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4)]);

function glyf(boxes) {
    if (!boxes.length) return Buffer.alloc(0);
    const X = boxes.flatMap(b => [b[0], b[2]]), Y = boxes.flatMap(b => [b[1], b[3]]);
    const pts = boxes.flatMap(([x0, y0, x1, y1]) => [[x0, y0], [x0, y1], [x1, y1], [x1, y0]]).map(p => p.map(n => n * UNIT));
    let px = 0, py = 0;
    const xs = [], ys = [];
    for (const [x, y] of pts) { xs.push(i16(x - px)); ys.push(i16(y - py)); px = x; py = y; }
    return pad4(Buffer.concat([
        i16(boxes.length), i16(Math.min(...X) * UNIT), i16(Math.min(...Y) * UNIT), i16(Math.max(...X) * UNIT), i16(Math.max(...Y) * UNIT),
        ...boxes.map((_, i) => u16(i * 4 + 3)), u16(0),
        Buffer.alloc(pts.length, 1), ...xs, ...ys,
    ]));
}

function build(heavy) {
    const chars = [' ', ' ', ...Object.keys(G), ...Object.keys(DOTS)].map(c => [c.codePointAt(0), c]).sort((a, b) => a[0] - b[0]);
    // glyph 0 stands for a letter the font has not got; the browser asks the
    // next font in the list and never shows it
    const glyphs = [{ adv: 4, boxes: [] }, ...chars.map(([, c]) => {
        if (c === ' ' || c === ' ') return { adv: 4, boxes: [] };
        const p = pixels(c, heavy);
        return { adv: p.w + 1, boxes: contours(p) };
    })];
    const bodies = glyphs.map(g => glyf(g.boxes));
    const offsets = [0]; for (const b of bodies) offsets.push(offsets.at(-1) + b.length);

    const segs = [];
    chars.forEach(([code], i) => { const s = segs.at(-1); if (s && s.end === code - 1) s.end = code; else segs.push({ start: code, end: code, gid: i + 1 }); });
    segs.push({ start: 0xffff, end: 0xffff, gid: 0 });
    const n = segs.length, pow = 2 ** Math.floor(Math.log2(n));
    const sub = Buffer.concat([
        u16(4), u16(16 + n * 8), u16(0), u16(n * 2), u16(pow * 2), u16(Math.log2(pow)), u16((n - pow) * 2),
        ...segs.map(s => u16(s.end)), u16(0), ...segs.map(s => u16(s.start)),
        ...segs.map(s => u16(s.start === 0xffff ? 1 : s.gid - s.start)), ...segs.map(() => u16(0)),
    ]);
    const weight = heavy ? 700 : 400, style = heavy ? 'Bold' : 'Regular', family = 'GlobalCorp Pixel';
    const names = [[1, family], [2, style], [3, `${family} ${style}`], [4, `${family} ${style}`], [5, 'Version 1.0'], [6, `GlobalCorpPixel-${style}`]];
    const strings = names.map(([, s]) => Buffer.from(s, 'utf16le').swap16());
    let at = 0;
    const name = Buffer.concat([u16(0), u16(names.length), u16(6 + names.length * 12),
        ...names.map(([id], i) => { const b = Buffer.concat([u16(3), u16(1), u16(0x409), u16(id), u16(strings[i].length), u16(at)]); at += strings[i].length; return b; }), ...strings]);
    const maxAdv = Math.max(...glyphs.map(g => g.adv)) * UNIT;
    const maxBoxes = Math.max(...glyphs.map(g => g.boxes.length));
    const tables = {
        'OS/2': Buffer.concat([u16(4), i16(5 * UNIT), u16(weight), u16(5), u16(0), ...Array(10).fill(i16(0)), i16(0), Buffer.alloc(10), u32(1), u32(0), u32(0), u32(0), Buffer.from('L8P '),
            u16(heavy ? 0x20 : 0x40), u16(0x20), u16(0xfffd), i16(ASCENT * UNIT), i16(-DESCENT * UNIT), i16(0), u16(ASCENT * UNIT), u16(DESCENT * UNIT), u32(1), u32(0), i16(5 * UNIT), i16(7 * UNIT), u16(0), u16(32), u16(1)]),
        cmap: Buffer.concat([u16(0), u16(1), u16(3), u16(1), u32(12), sub]),
        glyf: Buffer.concat(bodies),
        head: Buffer.concat([u32(0x10000), u32(0x10000), u32(0), u32(0x5f0f3cf5), u16(3), u16(EM), Buffer.alloc(16), i16(0), i16(-DESCENT * UNIT), i16(maxAdv), i16(ASCENT * UNIT), u16(heavy ? 1 : 0), u16(8), i16(2), i16(1), i16(0)]),
        hhea: Buffer.concat([u32(0x10000), i16(ASCENT * UNIT), i16(-DESCENT * UNIT), i16(0), u16(maxAdv), i16(0), i16(0), i16(maxAdv), i16(1), i16(0), i16(0), Buffer.alloc(8), i16(0), u16(glyphs.length)]),
        hmtx: Buffer.concat(glyphs.map(g => Buffer.concat([u16(g.adv * UNIT), i16(g.boxes.length ? Math.min(...g.boxes.map(b => b[0])) * UNIT : 0)]))),
        loca: Buffer.concat(offsets.map(u32)),
        maxp: Buffer.concat([u32(0x10000), u16(glyphs.length), u16(maxBoxes * 4), u16(maxBoxes), u16(0), u16(0), u16(1), ...Array(8).fill(u16(0))]),
        name,
        post: Buffer.concat([u32(0x30000), u32(0), i16(-UNIT), i16(UNIT), u32(0), Buffer.alloc(16)]),
    };
    const sum = b => { const p = pad4(b); let s = 0; for (let i = 0; i < p.length; i += 4) s = (s + p.readUInt32BE(i)) >>> 0; return s; };
    const tags = Object.keys(tables).sort();
    const sfntSize = 12 + 16 * tags.length + tags.reduce((s, t) => s + pad4(tables[t]).length, 0);
    // head's checkSumAdjustment stays 0: browsers do not read it, and filling
    // it would take the uncompressed font this file never writes
    let pos = 44 + 20 * tags.length;
    const dir = [], data = [];
    for (const t of tags) {
        const raw = tables[t], z = deflateSync(raw, { level: 9 }), body = z.length < raw.length ? z : raw;
        dir.push(Buffer.concat([Buffer.from(t), u32(pos), u32(body.length), u32(raw.length), u32(sum(raw))]));
        data.push(pad4(body)); pos += pad4(body).length;
    }
    return Buffer.concat([Buffer.from('wOFF'), u32(0x10000), u32(pos), u16(tags.length), u16(0), u32(sfntSize), u16(1), u16(0), ...Array(5).fill(u32(0)), ...dir, ...data]);
}

// every row of a glyph as wide as the others, or the drawing has a typo in it
for (const [set, art] of [['G', G], ['HEAVY', HEAVY]]) for (const [ch, s] of Object.entries(art)) {
    const r = s.split(' ');
    if (r.length < 7 || new Set(r.map(x => x.length)).size !== 1) throw new Error(`${set} ${ch}: rows of different length, or fewer than seven`);
}
for (const heavy of [false, true]) {
    const file = new URL(`../src/assets/fonts/globalcorp-pixel-${heavy ? 'bold' : 'regular'}.woff`, import.meta.url), font = build(heavy);
    writeFileSync(file, font);
    console.log(`${fileURLToPath(file)}  ${font.length} bytes`);
}
if (process.argv.includes('--sheet')) for (const ch of [...Object.keys(G), ...Object.keys(DOTS)]) {
    const { w, on } = pixels(ch, true), has = new Set(on.map(p => p.join()));
    console.log(`\n${ch}`); for (let y = 8; y >= -2; y--) { const l = Array.from({ length: w }, (_, x) => has.has(`${x},${y}`) ? '##' : '  ').join(''); if (l.trim()) console.log(l); }
}
