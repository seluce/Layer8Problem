/**
 * Draws the pictures of the achievements and the items, of the two copies in
 * the vending machine and of the three days to choose from.
 *
 *   node tools/make-pictures.mjs          writes public/assets/img/{achievements,items,vending,difficulty}/*.svg
 *
 * Until 8.1 they were comic drawings from version 2, made one by one: hard to
 * tell apart at 40 pixels, with German words in eleven of them and two real
 * trademarks. These are drawn in the manner of the icons and of
 * make-motifs.mjs - one dark line round everything, a few flat colours -, and
 * each was thought out from what the game says about the thing.
 *
 * Three rules. No words: a picture is the same in both languages. Nobody's
 * trademark. And it has to be told at 40 pixels, so one idea a picture.
 *
 * An achievement sits on a shield, and the ground says what it is about: blue
 * the working day, violet the week, green the colleagues and the story, red
 * and gold the gala. A new one is drawn here on the 256 grid; the week suite
 * holds the files against this code and against both trees.
 */
import { mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const IMG = new URL('../public/assets/img/', import.meta.url).pathname;

// --- the kit ---
const INK = '#141a24';
const C = { steel: '#94a3b8', slate: '#475569', night: '#334155', pale: '#cbd5e1', white: '#f1f5f9', green: '#22c55e', deepgreen: '#15803d', lime: '#4ade80', amber: '#f59e0b', gold: '#facc15', dullgold: '#ca8a04',
  orange: '#f97316', brown: '#92400e', dark: '#4a2c17', wood: '#b45309', tan: '#d6a267', red: '#ef4444', deep: '#b91c1c', pink: '#fb7185', rose: '#f43f5e', blue: '#3b82f6', navy: '#1e3a8a', sky: '#38bdf8',
  violet: '#8b5cf6', skin: '#f2c9a0', skindark: '#dba573', teal: '#0d9488' };
/** half the difference between a line and the dark line round it; thicker on a shield, which shows everything smaller */
let O = 9;
const sw = (w) => (w === undefined ? '' : ` stroke-width="${w}"`);
const n = (v) => Math.round(v * 100) / 100;
const p = (d, f = 'none', w) => `<path d="${d}" fill="${f}"${sw(w)}/>`;
const r = (x, y, w, h, q, f, s) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${f}"${sw(s)}/>`;
const c = (x, y, q, f, w, ry) => `<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${ry ?? q}" fill="${f}"${sw(w)}/>`;
/** a line of colour with the dark line round it */
const l = (d, f, w = 12) => `<path d="${d}" fill="none" stroke-width="${n(w + 2 * O)}"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
/** marks without an outline: a line, a face, a dot, a box */
const m = (d, f = INK, w = 8) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}"/>`;
const f = (d, fill, o) => `<path d="${d}" fill="${fill}" stroke="none"${o ? ` fill-opacity="${o}"` : ''}/>`;
const dot = (x, y, q, fill, ry, o) => `<ellipse cx="${x}" cy="${y}" rx="${q}" ry="${ry ?? q}" fill="${fill}" stroke="none"${o ? ` fill-opacity="${o}"` : ''}/>`;
const box = (x, y, w, h, q, fill, o) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${q}" fill="${fill}" stroke="none"${o ? ` fill-opacity="${o}"` : ''}/>`;
const g = (t, ...a) => `<g transform="${t}">${a.flat().join('')}</g>`;
/** something moved, turned and made smaller, with a line as heavy as everywhere else */
const at = (x, y, s, turn, draw) => {
    const keep = O; O = keep / s;
    const inner = [draw()].flat(9).join(''); const w = n(O); O = keep;
    return `<g transform="translate(${x} ${y})${turn ? ` rotate(${turn})` : ''} scale(${s})" stroke-width="${w}">${inner}</g>`;
};
let clips = 0;
/** what of `parts` lies inside the outline `d`: shade, stripes, a pattern */
const within = (d, ...parts) => { const id = `k${++clips}`; return `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${parts.flat(9).join('')}</g>`; };
/** a body with something on it, and the line drawn last, so that nothing on it covers the line */
const body = (d, fill, ...on) => p(d, fill) + within(d, ...on) + p(d);
const SHADE = '#0b1220';

// --- what several of them share ---
const star = (x, y, q, k = 0.46, z = 5) => 'M' + Array.from({ length: 2 * z }, (_, i) => { const a = i * Math.PI / z, u = i % 2 ? q * k : q; return `${n(x + u * Math.sin(a))} ${n(y - u * Math.cos(a))}`; }).join('L') + 'Z';
const spark = (x, y, s, fill = C.gold) => p(`M${x} ${y - s} Q${n(x + s * .16)} ${n(y - s * .16)} ${x + s} ${y} Q${n(x + s * .16)} ${n(y + s * .16)} ${x} ${y + s} Q${n(x - s * .16)} ${n(y + s * .16)} ${x - s} ${y} Q${n(x - s * .16)} ${n(y - s * .16)} ${x} ${y - s}Z`, fill, n(O * .75));
const HEART = 'M0 44 C-62 2 -56 -42 -28 -42 C-12 -42 -3 -32 0 -24 C3 -32 12 -42 28 -42 C56 -42 62 2 0 44Z';
const TICKET = 'M-62 -36 H62 V-13 A13 13 0 0 0 62 13 V36 H-62 V13 A13 13 0 0 0 -62 -13Z';
const ticket = (fill, dark) => [body(TICKET, fill, box(-70, 14, 140, 30, 0, dark)), m('M22 -28 V28', INK, 5).replace('/>', ' stroke-dasharray="7 9"/>')];
const CROWN = 'M-56 30 L-66 -28 L-34 -6 L0 -42 L34 -6 L66 -28 L56 30Z';
const crown = () => [body(CROWN, C.gold, box(-70, 14, 140, 20, 0, C.dullgold)), dot(0, 4, 7, C.red), dot(-32, 8, 5, C.sky), dot(32, 8, 5, C.sky)];
const key = (tone, dim) => [body('M-11 24 H11 V118 H-11Z M11 78 H36 V94 H11Z M11 102 H28 V118 H11Z', tone, box(1, 0, 12, 130, 0, dim)), body('M30 0 a30 28 0 1 0 -60 0 a30 28 0 1 0 60 0Z', tone, box(4, -40, 40, 80, 0, dim, '.8')), c(0, -4, 11, C.night)];
const FLOPPY = 'M-60 -54 a8 8 0 0 1 8 -8 H40 L62 -40 V54 a8 8 0 0 1 -8 8 H-52 a8 8 0 0 1 -8 -8Z';
const floppy = (fill) => [p(FLOPPY, fill), r(-30, -62, 56, 40, 3, C.pale), box(4, -54, 12, 24, 2, INK), r(-40, 2, 80, 60, 4, C.white), m('M-24 22 H24 M-24 40 H10', C.steel, 7)];
/** Rüdiger, content or as Frau Elster's photograph has him */
const cat = (killer) => [
    p('M-84 -26 L-94 -104 L-34 -72Z M84 -26 L94 -104 L34 -72Z', C.amber), f('M-76 -48 L-80 -82 L-54 -66Z M76 -48 L80 -82 L54 -66Z', C.pink),
    p(killer ? 'M0 -80 L16 -92 L22 -76 C62 -72 90 -42 96 -6 L112 6 L98 18 L110 36 L92 42 L98 62 L76 64 C56 86 30 94 0 94 C-30 94 -56 86 -76 64 L-98 62 L-92 42 L-110 36 L-98 18 L-112 6 L-96 -6 C-90 -42 -62 -72 -22 -76 L-16 -92Z'
        : 'M0 -78 C60 -78 98 -42 98 10 C98 62 60 94 0 94 C-60 94 -98 62 -98 10 C-98 -42 -60 -78 0 -78Z', C.orange),
    f('M-14 -74 H14 L7 -38 H-7Z M-46 -66 L-28 -72 L-24 -42Z M46 -66 L28 -72 L24 -42Z', '#c2410c'),
    dot(0, 56, 50, '#ffedd5', 34),
    killer ? [dot(-38, 4, 25, '#fef9c3'), dot(38, 4, 25, '#fef9c3'), dot(-34, 6, 6, INK), dot(34, 6, 6, INK), m('M-70 -30 L-16 -12 M70 -30 L16 -12', INK, 13), m('M-22 66 C-10 56 10 56 22 66', INK, 7), f('M-16 61 L-11 74 L-6 59Z', C.white)]
        : [m('M-58 10 C-50 -8 -28 -8 -20 10 M58 10 C50 -8 28 -8 20 10', INK, 10), m('M0 44 V54 M0 54 C-6 66 -20 66 -27 58 M0 54 C6 66 20 66 27 58', INK, 7), dot(-66, 34, 13, C.pink, 8, '.7'), dot(66, 34, 13, C.pink, 8, '.7')],
    f('M-14 30 H14 L0 46Z', C.rose), m('M-70 46 L-116 38 M-70 60 L-112 68 M70 46 L116 38 M70 60 L112 68', '#fff7ed', 5)];
const EYES = (x = 17, y = 4, q = 6) => dot(-x, y, q, INK) + dot(x, y, q, INK);
/** heads and shoulders, from the portraits: who it is is told by hair, hat and collar */
const BUST = 'M-80 170 V124 C-80 76 -46 58 0 58 C46 58 80 76 80 124 V170Z';
const FACE = 'M-42 -22 C-42 -62 42 -62 42 -22 V14 C42 44 22 60 0 60 C-22 60 -42 44 -42 14Z';
const who = {
    mueller: (mood = 'M-14 34 C-6 30 6 30 14 34') => [body(BUST, '#5b7a68', f('M-28 50 L0 128 L28 50Z', C.white), f('M-9 70 H9 L13 116 L0 130 L-13 116Z', C.night)), p(FACE, C.skin),
        p('M-48 -10 C-58 -62 -26 -86 8 -80 C46 -78 58 -46 48 -10 L40 -30 C22 -34 4 -40 -8 -50 C-14 -38 -28 -32 -38 -28Z', C.brown), EYES(), m('M-27 -13 L-11 -15 M27 -13 L11 -15', C.dark, 6), m(mood, INK, 6)],
    kevin: (mood = 'M-16 28 C-8 42 8 42 16 28') => [body(BUST, C.red, f('M-30 60 C-20 84 20 84 30 60Z', C.deep), m('M-16 82 V104 M16 82 V104', C.white, 6)), p(FACE, C.skin), f('M-42 -20 V6 L-34 -14Z M42 -20 V6 L34 -14Z', C.dark),
        body('M-50 -14 C-56 -70 -28 -90 0 -90 C28 -90 56 -70 50 -14 C24 -28 -24 -28 -50 -14Z', C.blue, f('M10 -96 C50 -90 58 -40 50 -10 L30 -22 C36 -50 30 -80 10 -96Z', '#2563eb')), EYES(17, 6), m(mood, INK, 6)],
    chantal: (mood = 'M-14 34 C-6 42 6 42 14 34') => [body('M-62 92 C-82 20 -66 -88 0 -88 C66 -88 82 20 62 92 C40 104 -40 104 -62 92Z', C.pink, f('M20 -100 C90 -80 90 60 40 120 H90 V-100Z', C.rose, '.6')), body(BUST, '#2dd4bf', f('M-22 50 L0 88 L22 50Z', C.skin)), p(FACE, C.skin),
        body('M-46 0 C-52 -58 -26 -76 4 -74 C40 -72 52 -44 46 0 C40 -28 24 -42 2 -50 C-14 -36 -40 -28 -46 0Z', '#fcd34d'), EYES(17, 5), m('M-28 -4 L-22 -1 M28 -4 L22 -1', INK, 5), m(mood, C.rose, 8)],
    wichtig: (mood = 'M-12 32 C-4 36 8 36 16 30') => [body(BUST, C.navy, m('M-62 60 V180 M-44 60 V180 M44 60 V180 M62 60 V180', '#93a9dd', 4), f('M-28 50 L0 128 L28 50Z', C.white), f('M-9 70 H9 L13 116 L0 130 L-13 116Z', C.steel)), p(FACE, C.skin), f('M-42 6 C-30 24 -20 20 0 20 C20 20 30 24 42 6 V16 C42 46 22 62 0 62 C-22 62 -42 46 -42 16Z', C.pale), p(FACE),
        p('M-47 -8 C-60 -56 -30 -78 6 -76 C48 -76 58 -44 47 -8 L40 -28 C20 -36 -16 -40 -40 -26Z', C.pale), EYES(), m('M-28 -10 L-10 -14 M28 -14 L10 -12', C.slate, 7), m(mood, INK, 6)]
};

// --- the shield ---
const GROUND = { day: '#24344f', week: '#432f70', team: '#17544a', gala: '#6b1d36' };
const GROUNDLINE = 'M128 31 C160 31 188 35 213 43 V124 C213 172 179 207 128 226 C77 207 43 172 43 124 V43 C68 35 96 31 128 31Z';
/** `stands`: somebody's bust or a hill ends at the ground's edge below and may look over it above */
const shield = (kind, motif, stands) => {
    const [light, dim] = kind === 'gala' ? [C.gold, C.dullgold] : [C.pale, C.steel];
    O = 9;
    const rim = body('M128 9 C164 9 202 15 235 26 V124 C235 185 192 226 128 248 C64 226 21 185 21 124 V26 C54 15 92 9 128 9Z', light, box(128, 0, 128, 256, 0, dim));
    const ground = body(GROUNDLINE, GROUND[kind], f('M30 20 H222 V70 L58 200 C44 180 30 150 30 124Z', '#ffffff', '.07'));
    O = 6.6;
    const drawn = at(128, 126, .72, 0, () => g('translate(-128 -128)', motif()));
    return [rim, ground, stands ? within(`M-20 -20 H276 V124 H213 C213 172 179 207 128 226 C77 207 43 172 43 124 H-20Z`, drawn) + p('M213 124 C213 172 179 207 128 226 C77 207 43 172 43 124') : drawn];
};

// --- the achievements, each on the ground of what it is about ---
const ACHIEVEMENTS = {
    // five days, counted the way one counts them in a cell
    ach_week: ['week', () => [r(42, 36, 172, 172, 16, C.white), body('M42 90 V52 a16 16 0 0 1 16 -16 H198 a16 16 0 0 1 16 16 V90Z', C.green, box(128, 20, 100, 80, 0, C.deepgreen, '.5')), l('M86 20 V52 M170 20 V52', C.pale, 8),
        m('M84 114 V182 M110 114 V182 M136 114 V182 M162 114 V182', INK, 13), m('M66 178 L186 118', C.red, 15)]],
    // no valve, no warning: iron, and dressed for the office
    ach_week_iron: ['week', () => [body('M112 178 H144 L152 204 L144 262 L128 278 L112 262 L104 204Z', C.red, box(128, 170, 40, 120, 0, C.deep)), p('M122 24 C112 -14 150 -38 206 -20 C190 -10 184 2 188 14 C168 8 150 14 142 30Z', C.red),
        body('M128 18 C188 18 210 62 210 110 V146 C210 178 176 198 128 204 C80 198 46 178 46 146 V110 C46 62 68 18 128 18Z', C.pale, box(128, 0, 120, 220, 0, C.steel)), p('M44 92 L128 108 L212 92 V126 L128 144 L44 126Z', C.slate), f('M58 104 L116 114 V126 L58 114Z M198 104 L140 114 V126 L198 114Z', INK),
        l('M128 22 V92', C.white, 7), dot(104, 164, 6, INK), dot(104, 184, 6, INK), dot(82, 158, 6, INK), dot(152, 164, 6, INK), dot(152, 184, 6, INK), dot(174, 158, 6, INK)]],
    // the queue on Friday evening
    ach_week_clean: ['week', () => [spark(128, 40, 36), spark(186, 22, 19), spark(74, 26, 16), l('M70 100 C88 176 168 176 186 100', C.red, 20), [68, 188].map((x) => [c(x, 208, 36, C.dullgold, undefined, 13), r(x - 11, 88, 22, 116, 4, C.gold), c(x, 82, 20, C.gold), dot(x - 6, 76, 5, '#fef9c3')])]],
    // nothing has been in this mug all day, and somebody has moved in
    ach_ascetic: ['day', () => [l('M176 122 h16 a30 30 0 0 1 0 60 h-20', C.white, 16), body('M44 100 H180 V182 C180 212 162 226 136 226 H88 C62 226 44 212 44 182Z', C.white, box(142, 90, 50, 150, 0, C.pale)), c(112, 100, 68, C.night, undefined, 21),
        m('M52 98 L172 102 M70 86 L156 115 M112 80 V120 M70 115 L156 86', C.pale, 4), m('M84 92 C96 98 128 98 142 92 M84 109 C96 103 128 103 142 109', C.pale, 4), m('M112 -34 V40', C.pale, 5),
        m('M94 50 L72 36 L62 48 M92 60 L68 62 L60 76 M130 50 L152 36 L162 48 M132 60 L156 62 L164 76', INK, 8), c(112, 56, 24, C.violet), dot(104, 54, 7, C.white), dot(120, 54, 7, C.white), dot(105, 56, 3.500, INK), dot(119, 56, 3.500, INK)]],
    // eight cups; the heart has opinions
    ach_coffee: ['day', () => [m('M4 74 C-8 92 14 104 2 124 M252 74 C264 92 242 104 254 124', C.sky, 10), at(128, 112, 2.300, 0, () => [body(HEART, C.red, f('M10 -50 C70 -60 70 10 -4 52 C40 10 44 -30 10 -50Z', C.deep))]), c(90, 92, 33, C.white), c(166, 92, 33, C.white), dot(92, 94, 6, INK), dot(164, 94, 6, INK),
        p('M92 140 H164 L156 164 H100Z', C.white, 9), m('M116 142 V162 M140 142 V162', INK, 6), l('M164 196 h8 a17 17 0 0 1 0 34 h-10', C.sky, 10), body('M92 184 H164 V224 C164 240 154 248 142 248 H114 C102 248 92 240 92 224Z', C.sky, box(86, 180, 84, 14, 0, C.dark))]],
    // seen, and gone
    ach_ignore: ['day', () => [body('M40 214 V112 C40 58 78 20 128 20 C178 20 216 58 216 112 V214 L187 192 L157 218 L128 194 L99 218 L69 192Z', C.white, f('M150 0 C240 30 230 120 216 230 H172 C190 160 196 70 150 0Z', C.pale)),
        p('M58 84 H198 L192 106 C188 124 146 124 142 104 L138 96 H118 L114 104 C110 124 68 124 64 106Z', INK), m('M78 94 L92 94 M156 94 L170 94', C.steel, 7), r(82, 140, 92, 62, 7, C.gold), m('M88 146 L128 178 L168 146', INK, 9), c(174, 140, 17, C.red)]],
    // the goblin is in the backpack already
    ach_hoarder: ['day', () => [p('M84 72 L2 26 L68 118Z M172 72 L254 26 L188 118Z', C.lime), f('M70 78 L30 52 L66 100Z M186 78 L226 52 L190 100Z', C.pink), body('M128 22 C176 22 194 60 194 92 C194 132 166 150 128 150 C90 150 62 132 62 92 C62 60 80 22 128 22Z', C.lime, box(140, 0, 80, 160, 0, C.green, '.6')),
        c(100, 82, 19, C.gold, 8), c(156, 82, 19, C.gold, 8), dot(103, 84, 6, INK), dot(153, 84, 6, INK), m('M76 58 L112 68 M180 58 L144 68', INK, 9), p('M94 112 C112 124 144 124 162 112 C158 136 98 136 94 112Z', C.dark, 7), f('M106 117 L112 130 L118 119Z M138 119 L144 130 L150 117Z', C.white),
        body('M48 138 H208 V206 C208 232 190 246 164 246 H92 C66 246 48 232 48 206Z', C.amber, box(40, 130, 180, 26, 0, C.wood)), r(92, 180, 72, 50, 10, C.wood), r(116, 170, 24, 22, 5, C.white, 8), [78, 178].map((x) => [r(x - 22, 126, 20, 34, 10, C.lime), r(x, 126, 20, 34, 10, C.lime)])]],
    // the desk is just high enough
    ach_lazy: ['day', () => [m('M190 22 H222 L190 58 H222 M160 -8 H180 L160 14 H180', C.sky, 10), body('M128 34 C186 34 212 74 212 118 C212 164 176 190 128 190 C80 190 44 164 44 118 C44 74 70 34 128 34Z', '#a8825f', f('M160 20 C230 50 230 160 150 200 C196 150 200 80 160 20Z', '#86643f')), m('M112 36 C108 22 116 16 122 12 M128 34 V8 M142 36 C148 24 142 18 138 14', INK, 8),
        dot(128, 126, 62, '#ead7bd', 48), g('rotate(22 92 118)', dot(92, 118, 32, C.dark, 15)), g('rotate(-22 164 118)', dot(164, 118, 32, C.dark, 15)), m('M78 118 C86 128 100 128 106 120 M178 118 C170 128 156 128 150 120', '#ead7bd', 7), c(128, 132, 13, C.dark, 0, 9), m('M106 152 C116 162 140 162 150 152', INK, 7),
        r(30, 196, 196, 26, 8, C.wood), [[40, 168], [146, 168]].map(([x, y]) => [r(x, y, 70, 40, 20, '#a8825f'), m(`M${x + 20} ${y + 28} V${y + 46} M${x + 35} ${y + 28} V${y + 46} M${x + 50} ${y + 28} V${y + 46}`, C.white, 7)])]],
    // one more stupid call
    ach_rage: ['day', () => [m('M196 28 L216 16 M204 48 L230 50 M184 10 L190 -12', C.orange, 9), l('M128 70 C128 34 150 30 172 34', '#fcd34d', 8), p(star(178, 32, 24, .5, 8), C.gold), c(128, 156, 82, C.red), within('M46 156 a82 82 0 0 0 164 0 a82 82 0 0 0 -164 0Z', f('M150 60 C250 90 230 240 120 246 C190 210 200 120 150 60Z', C.deep)),
        body('M34 96 C30 48 226 48 222 96 L216 118 H168 L162 92 H94 L88 118 H40Z', C.night, f('M40 82 C60 58 196 58 216 82 L214 72 C190 44 66 44 42 72Z', C.steel)), m('M66 128 L106 142 M190 128 L150 142', INK, 13), c(128, 174, 40, C.white),
        Array.from({ length: 8 }, (_, i) => dot(n(128 + 25 * Math.sin(i * .785)), n(174 - 25 * Math.cos(i * .785)), 6.500, C.night)), dot(128, 174, 8, C.red)]],
    // a pocket knife for people without a workshop
    ach_macgyver: ['day', () => [at(128, 150, 1, -16, () => [g('rotate(-62 -62 0)', body('M-76 0 V-104 L-66 -124 H-58 L-48 -104 V0Z', C.pale, box(-62, -130, 20, 140, 0, C.steel))), g('rotate(-14 -20 0)', p('M-32 0 V-76 H-8 V0Z', C.steel), p('M-34 -76 L-28 -122 H-12 L-6 -76Z', C.pale)), g('rotate(30 34 0)', r(20, -80, 28, 84, 3, C.pale), r(12, -118, 44, 44, 4, C.steel), box(20, -108, 9, 12, 1, INK), box(38, -108, 9, 12, 1, INK)),
        g('rotate(74 66 0)', l('M66 -6 V-74 C66 -104 98 -104 98 -76 V-44', C.pale, 9)), body('M-86 -36 H86 a36 36 0 0 1 0 72 H-86 a36 36 0 0 1 0 -72Z', C.red, box(-130, 8, 260, 40, 0, C.deep)), p('M8 -28 L-22 6 H-4 L-10 30 L22 -6 H4Z', C.gold, 8), dot(-88, 0, 9, C.white), dot(88, 0, 9, C.white)])]],
    // the prince has paid
    ach_rich: ['day', () => [body('M98 84 C58 116 34 158 40 194 C46 226 82 236 128 236 C174 236 210 226 216 194 C222 158 198 116 158 84Z', '#e0b36a', f('M158 80 C230 130 240 220 150 244 C196 200 194 130 158 80Z', '#b98642')), m('M154 142 C148 126 108 126 108 148 C108 172 154 158 152 184 C150 206 112 204 104 188 M130 118 V214', '#14532d', 13), r(84, 72, 88, 24, 11, C.red), at(128, 38, 1, 0, crown)]],
    // root
    ach_hacker: ['day', () => [body('M128 4 C194 4 222 54 222 118 C222 150 236 170 246 200 V280 H10 V200 C20 170 34 150 34 118 C34 54 62 4 128 4Z', C.violet, f('M150 0 C250 40 230 160 262 280 H170 C200 180 210 80 150 0Z', '#6d28d9')), body('M128 38 C174 38 194 76 194 118 C194 164 166 196 128 196 C90 196 62 164 62 118 C62 76 82 38 128 38Z', '#0b1220', f('M60 30 H200 V74 L60 150Z', '#ffffff', '.06')),
        m('M88 90 L116 114 L88 138', C.lime, 16), m('M128 142 H168', C.lime, 16), l('M98 200 V238 M158 200 V230', C.white, 7)], true],
    // whoever wears the tie like that has other plans
    ach_ninja: ['day', () => [c(124, 130, 92, C.slate), within('M32 130 a92 92 0 0 0 184 0 a92 92 0 0 0 -184 0Z', f('M150 20 C240 60 230 210 130 230 C190 180 196 90 150 20Z', C.night)), p('M46 118 C88 104 160 104 202 118 C208 146 198 162 182 164 C150 154 98 154 66 164 C50 162 40 146 46 118Z', C.skin), m('M70 120 L104 132 M178 120 L144 132', INK, 10), dot(90, 142, 9, INK), dot(158, 142, 9, INK),
        body('M36 76 C88 56 160 56 212 76 L216 104 C164 84 84 84 32 104Z', C.red, m('M66 50 L46 116 M106 44 L90 108 M150 44 L134 108 M190 50 L178 116', '#fecaca', 9)),
        body('M208 100 L236 96 L262 168 L250 198 L222 184Z', C.red, m('M206 150 L252 116 M214 186 L262 150', '#fecaca', 9)), p('M200 78 L230 74 L238 100 L210 108Z', C.deep)]],
    // even the duck has let go
    ach_zen: ['day', () => [c(128, 218, 74, C.slate, undefined, 19), c(128, 184, 60, C.steel, undefined, 18), c(128, 152, 46, C.pale, undefined, 16), body('M60 84 C62 62 78 66 88 78 C98 88 112 82 122 78 H176 C196 92 192 140 154 142 H102 C74 140 56 112 60 84Z', C.gold, f('M50 118 C90 136 160 136 200 110 V150 H50Z', C.amber)), c(150, 52, 37, C.gold), p('M182 46 L214 56 L184 70Z', C.orange), m('M140 50 C146 60 158 60 164 50', INK, 8), m('M96 106 C108 118 128 116 134 102', C.dullgold, 8),
        m('M40 60 C30 48 48 40 38 26 M222 112 C232 100 214 92 224 78', C.sky, 8)]],
    // the teacher's apple has done its homework
    ach_workaholic: ['day', () => [l('M130 62 C128 40 134 26 146 14', C.brown, 9), p('M144 38 C160 10 194 10 206 20 C196 44 166 52 144 38Z', C.green), body('M128 66 C108 48 62 48 42 86 C22 124 46 200 92 224 C108 232 118 220 128 220 C138 220 148 232 164 224 C210 200 234 124 214 86 C194 48 148 48 128 66Z', C.red, f('M170 40 C240 80 230 210 140 240 C196 190 206 110 170 40Z', C.deep)),
        c(84, 122, 36, '#e0f2fe', 13), c(172, 122, 36, '#e0f2fe', 13), m('M118 116 C124 108 132 108 138 116', INK, 13), box(120, 100, 16, 22, 3, C.white), dot(92, 126, 9, INK), dot(164, 126, 9, INK), m('M96 178 C112 194 144 194 160 178', INK, 10)]],
    // nine open tickets on a rope
    ach_risk: ['day', () => [l('M-8 200 Q128 232 264 200', C.tan, 10), l('M2 150 L254 104', C.gold, 9), l('M104 150 L96 212 M150 146 L162 212', C.night, 9), at(128, 96, 1.420, -8, () => [body(TICKET, C.violet, box(-70, 16, 140, 30, 0, '#6d28d9')), c(-20, -6, 15, C.white), c(20, -6, 15, C.white), dot(-17, -1, 6, INK), dot(23, -1, 6, INK), m('M-12 25 C-4 17 6 17 14 25', INK, 6)]), p('M226 6 C240 28 244 34 238 46 C232 56 216 54 212 42 C210 30 218 22 226 6Z', C.sky)]],
    // done: on the spike with them
    ach_clean: ['day', () => [spark(26, 74, 24), spark(232, 64, 28), c(128, 226, 66, C.slate, undefined, 17), l('M128 212 V-4', C.pale, 9), at(128, 170, 1.250, 7, () => ticket('#6d28d9', '#4c1d95')), at(128, 82, 1.250, -8, () => ticket('#a78bfa', C.violet)), l('M128 74 V-4', C.pale, 9), l('M76 126 l30 32 l58 -72', C.lime, 20)]],
    // 90 and 90, and he is dancing
    ach_survivor: ['day', () => [m('M70 74 C62 44 36 42 30 66 M186 74 C194 44 220 42 226 66', C.orange, 13), dot(28, 88, 9, C.gold), dot(228, 88, 9, C.gold), dot(52, 30, 8, C.orange), dot(206, 28, 8, C.orange), body('M-20 280 L88 132 H168 L276 280Z', '#7c4a24', f('M150 120 L280 290 H176Z', C.dark), f('M88 128 H168 L176 146 C168 172 158 150 150 166 C144 200 130 196 126 168 C120 152 112 184 104 176 C96 164 92 150 80 150Z', C.orange), f('M100 128 H156 C152 148 140 140 134 154 C126 148 112 150 100 128Z', C.gold)),
        l('M116 96 L104 134 M140 96 L154 124 L146 138', C.night, 12), l('M112 66 L76 50 L84 18 M144 66 L182 58 L188 24', C.white, 11), body('M106 56 H150 L146 102 H110Z', C.white, f('M122 50 H134 L138 92 L128 100 L118 92Z', C.red)), c(128, 30, 25, C.skin), p('M102 26 C98 -6 158 -10 154 26 C146 14 130 16 120 8 C116 18 110 20 102 26Z', C.brown), dot(120, 34, 4, INK), dot(137, 34, 4, INK)], true],
    // Kevin has graduated, cap and all
    ach_mentor: ['team', () => at(128, 140, 1.150, 0, () => [who.kevin(), body('M0 -128 L84 -96 L0 -64 L-84 -96Z', C.night, f('M0 -128 L84 -96 L0 -96Z', C.slate)), l('M0 -96 L66 -86 V-46', C.gold, 6), c(66, -38, 9, C.gold)]), true],
    // marketing and IT, crossed like swords
    ach_ally: ['team', () => [spark(128, 26, 22), at(128, 128, 1, 45, () => [r(-20, -4, 40, 118, 17, C.blue), m('M-7 16 V94 M8 16 V94', '#1d4ed8', 7), r(-13, -96, 26, 92, 3, C.pale), p('M-13 -96 L-18 -118 H18 L13 -96Z', C.steel)]),
        at(128, 128, 1, -45, () => [r(-15, 0, 30, 112, 14, C.pale), p('M15 56 H34 C50 56 50 90 34 90 H15', 'none'), r(-26, -30, 52, 36, 8, C.white), body('M-26 -26 L-54 -110 C-30 -122 30 -122 54 -110 L26 -26Z', C.pink, f('M0 -130 H70 L26 -20 H0Z', C.rose)), c(0, -110, 55, '#fecdd3', undefined, 15)])]],
    // Gabi, off duty
    ach_rockstar: ['team', () => [m('M36 60 L20 44 M28 92 L6 90 M222 60 L238 44 M230 92 L252 90', C.gold, 10), r(78, 14, 32, 122, 16, C.skin), r(154, 34, 30, 106, 15, C.skin), body('M78 108 H184 V156 C184 186 164 202 132 202 C98 202 78 186 78 156Z', C.skin, box(160, 90, 40, 120, 0, C.skindark)), r(106, 84, 28, 58, 14, C.skin), r(131, 86, 28, 56, 14, C.skin), p('M70 132 C60 146 72 172 96 170 H128 C144 170 144 146 128 146 H104 C100 130 80 122 70 132Z', C.skin),
        p('M84 32 C84 14 104 14 104 32 V40 H84Z M160 50 C160 34 178 34 178 50 V58 H160Z', C.red, 7), p('M80 198 L88 178 L100 196 L114 176 L130 196 L146 176 L160 196 L174 178 L182 198Z', C.gold), r(74, 194, 114, 42, 8, C.night), m('M94 215 H98 M120 215 H124 M146 215 H150 M168 215 H172', C.pale, 13)]],
    // every door in the house
    ach_keymaster: ['team', () => [m('M210 44 L238 28 M216 86 L248 82', C.gold, 11), r(52, 10, 142, 216, 8, C.slate), box(66, 26, 114, 200, 3, '#fde68a'), box(66, 26, 114, 70, 3, '#fef9c3'), body('M58 16 L134 46 V252 L58 224Z', C.blue, f('M58 16 L78 24 V240 L58 224Z', '#1d4ed8'), p('M90 62 L120 74 V122 L90 112Z', '#2563eb')), c(116, 160, 10, C.gold), at(196, 122, 1.060, -24, () => key(C.gold, C.dullgold))]],
    // money never sleeps, and it wears sunglasses indoors
    ach_closer: ['team', () => [at(92, 66, 1, -14, () => [r(-34, -44, 68, 80, 6, C.green), c(0, -8, 17, C.lime, 7)]), at(164, 66, 1, 12, () => [r(-34, -44, 68, 80, 6, C.green), c(0, -8, 17, C.lime, 7)]), l('M96 92 V74 C96 62 104 58 112 58 H144 C152 58 160 62 160 74 V92', C.dark, 11), body('M52 88 H204 C216 88 222 94 222 106 V196 C222 212 214 220 200 220 H56 C42 220 34 212 34 196 V106 C34 94 40 88 52 88Z', C.wood, box(30, 176, 200, 60, 0, C.brown)),
        p('M44 116 H212 L206 142 C200 164 150 164 144 138 H112 C106 164 56 164 50 142Z', INK), m('M66 126 L82 146 M80 126 L92 142 M158 126 L174 146 M172 126 L184 142', C.steel, 6), m('M104 184 C120 196 148 194 158 178', INK, 10), m('M128 88 V104', C.gold, 16)]],
    // Rüdiger, for once
    ach_cat_whisperer: ['team', () => [at(122, 140, .980, 0, () => cat(false)), at(208, 40, .720, 14, () => p(HEART, C.rose)), at(168, 8, .380, -10, () => p(HEART, C.pink))]],
    // now you know what they pray to
    ach_lore: ['team', () => [m('M128 -6 V-24 M70 10 L58 -8 M186 10 L198 -8', C.gold, 9), `<ellipse cx="128" cy="26" rx="50" ry="14" fill="none" stroke-width="${28}"/><ellipse cx="128" cy="26" rx="50" ry="14" fill="none" stroke="${C.gold}" stroke-width="9"/>`, at(128, 126, 1.080, 0, () => floppy(C.blue)),
        [30, 226].map((x) => [r(x - 14, 128, 28, 66, 5, '#fef3c7'), f(`M${x - 14} 136 h12 v16 a6 6 0 0 1 -12 0Z`, '#fde68a'), p(`M${x} 78 C${x + 20} 102 ${x + 14} 122 ${x} 122 C${x - 14} 122 ${x - 20} 102 ${x} 78Z`, C.orange), f(`M${x} 98 C${x + 8} 108 ${x + 6} 116 ${x} 116 C${x - 6} 116 ${x - 8} 108 ${x} 98Z`, C.gold)]), body('M40 196 H216 L196 226 H60Z', C.steel, box(30, 212, 200, 20, 0, C.slate))]],
    // he signed
    ach_wolf: ['team', () => [body('M10 290 V232 C20 190 76 178 128 178 C180 178 236 190 246 232 V290Z', C.navy, f('M84 170 L128 256 L172 170Z', C.white), f('M114 190 H142 L150 240 L128 262 L106 240Z', C.red)), p('M52 96 L42 4 L104 48Z M204 96 L214 4 L152 48Z', C.slate), f('M62 66 L58 30 L84 48Z M194 66 L198 30 L172 48Z', C.pink),
        body('M128 34 C182 34 214 68 216 106 L236 128 L206 138 C196 164 168 200 128 204 C88 200 60 164 50 138 L20 128 L40 106 C42 68 74 34 128 34Z', C.steel, f('M20 128 C70 116 100 130 128 160 C156 130 186 116 236 128 L200 210 H56Z', C.white), f('M118 30 H138 L132 84 H124Z', C.slate)), p('M68 96 L112 114 C104 128 80 124 68 96Z M188 96 L144 114 C152 128 176 124 188 96Z', C.gold, 8), dot(98, 113, 5, INK), dot(158, 113, 5, INK), p('M108 148 H148 L128 170Z', INK), m('M128 168 V178 M96 176 C110 190 146 190 160 176', INK, 8), f('M106 181 L112 196 L119 185Z M150 181 L144 196 L137 185Z', C.white)], true],
    // whatever it does, it is not his department
    ach_department: ['team', () => [m('M36 132 L14 122 M46 104 L28 86 M220 132 L242 122 M210 104 L228 86', C.gold, 10), body('M70 176 C70 126 186 126 186 176Z', C.red, f('M140 130 C190 130 200 180 180 190 H150Z', C.deep)), body('M54 172 H202 C212 172 216 178 216 186 V214 C216 224 210 228 202 228 H54 C46 228 40 224 40 214 V186 C40 178 44 172 54 172Z', C.gold, m('M30 240 L90 160 M78 240 L138 160 M126 240 L186 160 M174 240 L234 160', INK, 17)),
        r(98, -28, 82, 50, 6, '#5b7a68'), r(92, 4, 94, 24, 8, C.white), body('M96 26 H180 V72 C180 96 160 104 140 104 H120 C104 104 96 92 96 76Z', C.skin, m('M150 74 V108 M164 70 V100', C.skindark, 6)), r(106, 62, 32, 82, 16, C.skin), m('M116 128 H128', C.skindark, 7)]],
    // seven of them, one from everybody
    ach_favours: ['team', () => [[C.red, C.pink, C.steel, C.green, C.orange, C.blue, C.violet].map((tone, i) => g(`rotate(${(i - 3) * 13.500} 128 236)`, body('M98 10 H158 V74 a11 11 0 0 0 0 22 V168 H98 V96 a11 11 0 0 0 0 -22Z', C.gold, box(90, 0, 80, 40, 0, tone)))), p(star(128, 86, 27), C.white), at(128, 200, 1.050, 0, () => [r(-48, -30, 96, 46, 20, C.skin), m('M-24 -14 V10 M0 -14 V10 M24 -14 V10', C.skindark, 7), r(-38, 12, 76, 34, 7, C.white)])]],
    // a staff meeting, if you ask the works council
    ach_trio: ['team', () => [at(56, 114, .840, -6, () => who.kevin()), at(192, 116, .780, 4, () => who.chantal()), at(128, 146, 1.040, 0, () => who.mueller('M-18 28 C-8 44 8 44 18 28'))], true],
    // the photograph from his badge
    ach_hated: ['team', () => [at(128, 122, 1, -5, () => [r(-84, -104, 168, 208, 7, C.white), within('M-66 -86 H66 V50 H-66Z', box(-66, -86, 132, 136, 0, C.sky), at(0, -8, .900, 0, () => who.mueller('M-14 38 C-6 28 6 28 14 38'))), p('M-66 -86 H66 V50 H-66Z', 'none', 8)]),
        [[70, 36, -146, C.gold], [186, 40, -34, C.red], [182, 164, 30, C.lime]].map(([x, y, a, tone]) => at(x, y, .860, a, () => [l('M0 0 H26', C.pale, 5), r(20, -9, 34, 18, 5, C.steel), p('M52 0 L66 -24 H98 L86 0 L98 24 H66Z', tone), m('M58 0 H86', INK, 6)]))]],
    // the folder of a theme week, a tab for each of the four
    ach_themes: ['week', () => [[[C.red, 58], [C.gold, 98], [C.green, 138], [C.sky, 178]].map(([tone, y]) => r(176, y, 50, 32, 7, tone)),
        body('M40 40 H178 a12 12 0 0 1 12 12 V216 a12 12 0 0 1 -12 12 H40 a12 12 0 0 1 -12 -12 V52 a12 12 0 0 1 12 -12Z', C.tan, box(28, 40, 32, 190, 0, C.wood)),
        c(44, 78, 8, C.pale, 5), c(44, 190, 8, C.pale, 5), p(star(124, 136, 50), C.white)]],
    // his photograph is the only one in the house without a filter
    ach_files: ['team', () => [at(128, 128, 1, 6, () => p('M-92 -84 H-30 L-14 -64 H92 V92 H-92Z', C.wood)), at(128, 132, 1, -4, () => [r(-84, -70, 168, 160, 6, C.white), m('M-62 66 H62', C.steel, 9)]),
        at(130, 118, 1, -4, () => [r(-62, -58, 124, 104, 5, C.sky), p('M-46 38 C-60 6 -38 -30 -4 -34 C34 -36 56 0 46 38 C30 46 -30 46 -46 38Z', C.steel), c(-14, -2, 13, C.white, 6), c(22, -4, 13, C.white, 6), dot(-10, 1, 6, INK), dot(18, -7, 6, INK), m('M-6 24 C2 30 12 30 18 23', INK, 6)]),
        at(196, 52, .8, 24, () => m('M-8 -30 V26 a14 14 0 0 0 28 0 V-22 a9 9 0 0 0 -18 0 V20', C.pale, 9))]],
    // he was there; he remembers most of it
    ach_party: ['gala', () => [m('M20 96 L6 84 M236 96 L250 84 M34 190 L18 202 M222 190 L238 202', C.gold, 10), c(128, 146, 86, C.gold), within('M42 146 a86 86 0 0 0 172 0 a86 86 0 0 0 -172 0Z', f('M150 50 C250 80 240 240 110 240 C190 210 200 110 150 50Z', C.dullgold), m('M128 50 V240 M90 54 C56 110 56 182 90 238 M166 54 C200 110 200 182 166 238 M36 112 H220 M36 146 H220 M36 180 H220', C.brown, 6), box(98, 118, 24, 22, 2, '#fef9c3'), box(70, 152, 20, 22, 2, '#fef9c3'), box(136, 186, 22, 18, 2, '#fef9c3')), c(128, 146, 86, 'none'),
        at(118, 60, 1, -12, () => [body('M-46 18 L0 -88 L46 18 C20 30 -20 30 -46 18Z', C.pink, m('M-60 -8 L40 -46 M-60 30 L60 -14', C.white, 13)), c(0, -88, 15, C.sky)]), box(34, 40, 17, 11, 2, C.sky), box(196, 34, 17, 11, 2, C.lime), box(214, 62, 11, 17, 2, C.pink), box(22, 64, 11, 17, 2, C.gold)]]
};

// --- the items ---
const sheet = (...on) => at(128, 128, 1, -5, () => [p('M-84 -112 H40 L84 -68 V112 H-84Z', C.white), p('M40 -112 V-68 H84Z', C.pale), on]);
const ITEMS = {
    // the password is what it looks like
    wifi_note: () => at(128, 128, 1, -5, () => [body('M-92 -96 H92 V44 L44 96 H-92Z', '#fde047', box(-100, -100, 200, 26, 0, C.gold)), p('M44 96 V44 H92Z', C.dullgold), m('M-46 -28 C-20 -56 20 -56 46 -28 M-26 -8 C-10 -24 10 -24 26 -8', '#1d4ed8', 13), dot(0, 12, 9, '#1d4ed8'),
        g('translate(-14 6) scale(.900)', m('M-74 46 L-62 38 V74 M-44 46 C-42 34 -22 36 -24 50 C-26 60 -40 66 -44 74 H-22 M-8 38 H12 L0 53 C18 52 16 76 0 74 C-6 74 -10 70 -11 66 M42 74 V38 L26 62 H48', INK, 9))]),
    // three weeks after the meeting
    donut: () => { const wave = Array.from({ length: 48 }, (_, i) => { const a = i * Math.PI / 24, q = 86 + 7 * Math.sin(7 * a) + 3 * Math.sin(3 * a); return `${n(128 + q * Math.cos(a))} ${n(128 + q * .96 * Math.sin(a))}`; }).join('L'), hole = 'M158 130 a30 27 0 1 0 -60 0 a30 27 0 1 0 60 0Z';
        return [`<g fill-rule="evenodd">${p('M230 132 a102 100 0 1 0 -204 0 a102 100 0 1 0 204 0Z' + hole, '#dda15e')}${p(`M${wave}Z${hole}`, C.pink)}</g>`, m('M58 96 C66 74 82 62 100 56', '#fecdd3', 10), [[92, 88, 30, C.white], [140, 66, -40, C.gold], [178, 92, 60, C.sky], [186, 142, 10, C.white], [66, 134, 80, C.lime], [84, 176, -30, C.gold], [138, 194, 20, C.sky], [166, 176, -60, C.lime]].map(([x, y, a, tone]) => g(`rotate(${a} ${x} ${y})`, box(x - 9, y - 4, 18, 8, 4, tone))),
            m('M196 62 L176 74 L184 88 L164 104 M118 212 L112 190 L122 178', INK, 7), g('rotate(-24 214 40)', c(204, 26, 12, '#e0f2fe', 6, 8), c(224, 26, 12, '#e0f2fe', 6, 8), c(214, 40, 14, C.night, 7, 11), dot(207, 40, 4, C.red), dot(221, 40, 4, C.red))]; },
    energy: () => [body('M70 46 C70 30 90 22 128 22 C166 22 186 30 186 46 L194 64 V204 L182 226 C176 236 156 240 128 240 C100 240 80 236 74 226 L62 204 V64Z', C.violet, box(156, 0, 60, 256, 0, '#6d28d9'), box(50, 40, 170, 30, 0, C.pale), box(50, 200, 170, 60, 0, C.pale), box(156, 200, 60, 60, 0, C.steel), box(156, 40, 60, 30, 0, C.steel)), m('M66 72 H190 M66 199 H190', INK, 8), c(128, 41, 51, C.white, undefined, 15), m('M114 41 h26', C.slate, 9), m('M80 90 V182', '#c4b5fd', 9), p('M146 82 L92 146 H122 L108 192 L166 124 H134Z', C.gold)],
    // whoever is in there can start packing
    secret_list: () => at(128, 122, .940, 6, () => [p('M20 96 V132 L36 118 L52 132 V96Z', C.red), body('M-70 -112 H70 a12 12 0 0 1 12 12 V100 a12 12 0 0 1 -12 12 H-70 a12 12 0 0 1 -12 -12 V-100 a12 12 0 0 1 12 -12Z', C.night, box(-90, -120, 40, 240, 0, '#1e293b')), m('M-50 -110 V110', INK, 7), r(-28, -76, 90, 104, 6, C.white), dot(17, -44, 18, C.steel), f('M-17 18 C-17 -10 0 -20 17 -20 C34 -20 51 -10 51 18Z', C.steel), m('M-14 -64 L48 14 M48 -64 L-14 14', C.red, 14), m('M-26 54 H60 M-26 78 H34', C.steel, 9)]),
    // written on a napkin, in anger: tickets, fires, servers
    arg_list_1: () => at(128, 128, 1, -6, () => [body('M-104 -92 C-90 -104 -72 -94 -56 -100 C-30 -108 -10 -96 14 -102 C44 -108 78 -96 102 -100 C110 -70 98 -40 104 -8 C110 28 98 60 104 98 C70 108 40 96 10 102 C-24 108 -62 96 -100 102 C-108 64 -96 30 -102 -6 C-108 -40 -98 -66 -104 -92Z', C.white, m('M-86 -80 H86 V82 H-86Z', '#bfdbfe', 6), `<ellipse cx="66" cy="68" rx="42" ry="40" fill="none" stroke="${C.tan}" stroke-width="9" stroke-opacity=".7"/>`),
        at(-42, -48, .460, 0, () => ticket(C.violet, '#6d28d9')), p('M-42 -22 C-22 -4 -22 22 -42 24 C-62 22 -64 2 -52 -6 C-50 2 -44 0 -42 -22Z', C.orange, 7), r(-66, 38, 48, 18, 4, C.slate, 7), r(-66, 58, 48, 18, 4, C.slate, 7), dot(-54, 47, 4, C.lime), dot(-54, 67, 4, C.lime), [-48, 4, 56].map((y) => m(`M10 ${y} l16 17 l30 -36`, C.green, 15))]),
    // and what the apprentice gets
    arg_list_2: () => sheet(at(-16, -38, 1, 0, () => [body('M-48 24 C-50 -26 -26 -44 2 -44 C32 -44 52 -24 52 14 L80 20 C88 32 78 40 64 40 H-40 C-48 40 -50 32 -48 24Z', C.blue, box(-60, 16, 160, 30, 0, '#1d4ed8')), dot(2, -44, 7, INK)]), m('M-60 28 H-2 M-60 54 H-18 M-60 80 H-10', C.steel, 10), c(42, 66, 42, C.gold), m('M60 48 C36 34 18 50 20 68 C22 88 42 94 60 82 M8 60 H46 M8 74 H44', C.brown, 9)),
    // two have gone already
    bubble_wrap: () => at(128, 128, 1, -7, () => [body('M-100 -100 H100 V84 L84 100 L68 86 L52 100 L36 86 L20 100 L4 86 L-12 100 L-28 86 L-44 100 L-60 86 L-76 100 L-100 86Z', '#7dd3fc', box(40, -110, 80, 230, 0, C.sky, '.45')), [0, 1, 2, 3].flatMap((i) => [0, 1, 2, 3].map((j) => { const x = -69 + i * 46, y = -69 + j * 44; return (i === 2 && j === 1) || (i === 1 && j === 2) ? m(`M${x - 11} ${y - 9} L${x + 9} ${y + 11} M${x + 12} ${y - 9} L${x - 7} ${y + 6} M${x - 14} ${y + 6} L${x - 5} ${y + 2}`, '#0369a1', 6) : c(x, y, 18, '#e0f2fe', 6) + m(`M${x - 8} ${y - 1} C${x - 8} ${y - 7} ${x - 3} ${y - 9} ${x + 1} ${y - 9}`, '#ffffff', 5); }))]),
    // it was Markus's
    sandwich: () => [l('M128 74 V26', C.tan, 6), p('M128 14 L176 28 L128 44Z', C.red), body('M26 176 H230 C234 212 214 226 190 226 H66 C42 226 22 212 26 176Z', '#d9964a', box(20, 204, 220, 30, 0, '#b8742c')), p('M22 170 C34 192 50 164 66 180 C82 196 96 166 112 180 C128 194 144 166 160 180 C176 194 192 166 206 180 C220 192 232 180 234 166 L226 154 H30Z', C.lime), r(32, 142, 192, 22, 10, C.pink), p('M26 144 H230 L204 144 L176 172 L146 144Z', '#fde047'),
        body('M24 142 C16 92 62 66 128 66 C194 66 240 92 232 142 C232 150 226 152 220 152 H36 C30 152 24 150 24 142Z', '#e7ab5e', f('M150 50 C250 60 250 170 200 170 C224 120 200 80 150 50Z', '#c9853b')), m('M70 120 L88 92 M112 114 L130 84 M156 116 L174 88', '#fbe3bd', 11)],
    chocolate: () => at(128, 128, .960, 14, () => [body('M-62 -112 H62 V20 H-62Z', '#6b3a1c', m('M-20 -116 V20 M22 -116 V20 M-66 -72 H66 M-66 -30 H66', '#3f1f0d', 8), m('M-54 -100 H-32 M-12 -100 H10 M30 -100 H52 M-54 -58 H-32 M-12 -58 H10 M30 -58 H52', '#a0622f', 7)), p('M-74 4 L-58 -14 L-40 6 L-20 -16 L0 4 L20 -16 L40 6 L58 -14 L74 4 V34 H-74Z', C.pale), body('M-72 26 H72 V106 a8 8 0 0 1 -8 8 H-64 a8 8 0 0 1 -8 -8Z', C.red, box(26, 0, 60, 130, 0, C.deep)), p('M-28 70 C-28 44 0 40 28 44 C34 72 14 92 -8 92 C-22 92 -28 82 -28 70Z', C.gold, 8), m('M-18 86 C-8 72 6 62 18 54', C.brown, 6)]),
    admin_pw: () => [r(16, 22, 192, 144, 14, C.steel), r(34, 40, 156, 108, 6, '#0b2a1c', 8), m('M54 64 L74 80 L54 96', C.lime, 12), m('M84 98 H114', C.lime, 12), [0, 1, 2, 3].map((i) => f(star(62 + i * 25, 126, 11, .42), '#bbf7d0')), body('M90 166 H134 L142 200 H82Z', C.slate), r(56, 196, 112, 22, 8, C.steel), at(186, 178, .820, -40, () => [body('M-15 -20 H15 V88 H-15Z M15 40 H42 V60 H15Z M15 70 H34 V88 H15Z', C.gold, box(2, -30, 14, 130, 0, C.dullgold)), body('M46 -52 a46 46 0 1 0 -92 0 a46 46 0 1 0 92 0Z', C.gold, f('M10 -100 C60 -80 50 -10 0 -4 C30 -30 34 -70 10 -100Z', C.dullgold)), c(0, -58, 16, C.slate)])],
    // Cat 7, and in need a whip
    cable: () => [l('M128 34 C196 34 232 66 232 104 C232 146 186 170 128 170 C70 170 24 146 24 104 C24 66 60 34 128 34Z', C.blue, 15), l('M128 66 C176 66 204 84 204 110 C204 140 170 158 128 158 C86 158 52 140 52 110 C52 84 80 66 128 66Z', C.blue, 15), l('M34 134 C40 172 60 186 82 200 M222 134 C216 172 196 186 174 200', C.blue, 15), m('M58 60 C74 48 94 42 112 40 M76 84 C90 76 106 72 122 72', '#93c5fd', 6), r(112, 22, 32, 62, 8, C.night),
        [[94, 206, -46], [162, 206, 46]].map(([x, y, a]) => at(x, y, 1, a, () => [r(-13, -22, 26, 22, 4, C.steel), r(-24, -6, 48, 52, 6, C.white), box(-11, 4, 22, 14, 2, C.steel), m('M-14 32 V42 M-5 32 V42 M5 32 V42 M14 32 V42', C.dullgold, 6)]))],
    // the strongest force known
    tape: () => [body('M112 206 H226 L216 218 L228 230 L216 244 H112Z', C.steel, box(100, 226, 140, 30, 0, C.slate)), `<g fill-rule="evenodd">${p('M208 116 a92 92 0 1 0 -184 0 a92 92 0 1 0 184 0Z M156 116 a40 40 0 1 0 -80 0 a40 40 0 1 0 80 0Z', C.steel)}${f('M130 24 C250 40 240 210 116 212 C180 190 200 70 130 24Z', C.slate, '.7')}${p('M170 116 a54 54 0 1 0 -108 0 a54 54 0 1 0 108 0Z M156 116 a40 40 0 1 0 -80 0 a40 40 0 1 0 80 0Z', C.tan, 7)}</g>`, m('M42 108 C44 72 68 46 100 40', C.white, 9), m('M190 134 C184 160 168 180 146 188', C.night, 5)],
    screw: () => [at(116, 116, 1, 42, () => [r(-13, 0, 26, 104, 3, C.pale), p('M-13 104 H13 L6 134 H-6Z', C.steel), m('M0 108 V128', INK, 5), box(2, 6, 9, 94, 0, C.steel), body('M-30 -106 a20 20 0 0 1 20 -14 H10 a20 20 0 0 1 20 14 L26 -56 L32 -10 a12 12 0 0 1 -12 14 H-20 a12 12 0 0 1 -12 -14 L-26 -56Z', C.red, box(8, -130, 40, 150, 0, C.deep), m('M-12 -96 V-16 M6 -96 V-16', C.gold, 8))]), at(206, 196, 1, 24, () => [p('M-9 0 H9 V34 L0 50 L-9 34Z', C.pale), m('M-9 12 L9 20 M-9 26 L9 34', INK, 5), body('M-28 0 C-28 -32 28 -32 28 0Z', C.steel), m('M-9 -11 H9 M0 -19 V-4', INK, 6)])],
    // it whimpers for help
    stressball: () => [m('M10 88 L28 96 M4 128 H24 M246 88 L228 96 M252 128 H232', C.white, 9), body('M128 40 C168 40 196 50 206 78 C196 96 200 108 218 122 C230 166 196 218 128 218 C60 218 26 166 38 122 C56 108 60 96 50 78 C60 50 88 40 128 40Z', C.red, f('M150 20 C260 60 260 230 110 230 C190 200 210 100 150 20Z', C.deep)), m('M78 68 C88 58 100 56 112 56', '#fecaca', 11), c(96, 126, 24, C.white, 8), c(160, 126, 24, C.white, 8), dot(98, 130, 14, INK), dot(158, 130, 14, INK), dot(103, 124, 5, '#fff'), dot(163, 124, 5, '#fff'), m('M74 96 L104 88 M182 96 L152 88', INK, 9), m('M106 178 C112 168 120 178 128 170 C136 178 144 168 150 178', INK, 9)],
    // the holy book; also holds up a monitor
    manual: () => at(128, 128, 1, 5, () => [body('M-86 -100 a14 14 0 0 1 14 -14 H72 a14 14 0 0 1 14 14 V112 H-70 a16 16 0 0 1 -16 -16Z', C.teal, box(-90, -120, 26, 230, 0, '#0f766e')), body('M-70 80 H86 V112 H-70 a16 16 0 0 1 0 -32Z', C.white, m('M-66 91 H86 M-66 101 H86', C.steel, 4)), r(-44, -88, 108, 86, 4, C.pale, 8), box(-40, -84, 100, 18, 0, C.navy), box(44, -81, 12, 12, 1, C.pale), box(-34, -58, 88, 48, 0, C.white), p('M-14 -56 V-14 L-3 -24 L5 -6 L15 -11 L7 -28 H21Z', C.white, 6),
        m('M-6 26 C-10 8 -38 10 -36 30 C-34 48 -8 44 -6 26 C-4 46 -10 62 -28 62 M54 12 H22 L20 34 C36 24 58 32 54 50 C50 66 26 66 18 54', C.white, 12)]),
    // scripts, viruses and pictures of cats
    usb_stick: () => at(128, 128, 1, 45, () => [r(-30, -124, 60, 62, 4, C.pale), box(-17, -108, 12, 16, 1, INK), box(6, -108, 12, 16, 1, INK), body('M-44 -66 H44 a10 10 0 0 1 10 10 V88 a30 30 0 0 1 -30 30 H-24 a30 30 0 0 1 -30 -30 V-56 a10 10 0 0 1 10 -10Z', C.blue, box(16, -80, 50, 210, 0, '#1d4ed8')), c(0, 20, 38, C.white), m('M-13 9 C-24 24 -14 40 0 40 C14 40 24 24 13 9 M0 0 V20', C.red, 9), dot(0, -42, 8, C.lime), r(-12, 78, 24, 14, 7, INK, 0)]),
    fire_ext: () => [l('M150 56 C204 54 214 92 204 140', C.night, 10), p('M188 136 H220 L226 176 H182Z', C.night), body('M70 106 C70 78 92 68 120 68 C148 68 170 78 170 106 V222 a16 16 0 0 1 -16 16 H86 a16 16 0 0 1 -16 -16Z', C.red, box(132, 60, 60, 190, 0, C.deep)), m('M86 104 V200', '#fca5a5', 9), r(100, 44, 40, 28, 4, C.slate), l('M104 40 L58 22 M104 48 L62 56', C.pale, 9), c(136, 36, 17, C.white, 8), m('M136 38 L144 28', C.red, 6), r(84, 122, 72, 72, 6, C.white, 8), f('M120 130 C146 154 144 186 120 187 C96 186 94 160 106 148 C108 158 118 154 120 130Z', C.orange), f('M121 160 C132 170 130 182 120 182 C110 182 109 170 121 160Z', C.gold)],
    // somebody wrote what it does on it
    hammer: () => at(126, 138, .920, 38, () => [body('M-15 -40 H15 L20 112 a10 10 0 0 1 -10 10 H-10 a10 10 0 0 1 -10 -10Z', C.wood, box(3, -50, 30, 190, 0, C.brown)), body('M-19 58 H19 L21 100 H-21Z', C.gold, box(3, 50, 30, 60, 0, C.dullgold)), body('M-78 -102 H44 L92 -78 V-60 L44 -40 H-78Z', C.pale, box(-90, -66, 200, 40, 0, C.steel)), r(-98, -110, 34, 78, 7, C.steel), m('M16 -84 A19 19 0 1 0 19 -62', C.red, 9), f('M6 -92 L30 -90 L20 -70Z', C.red)]),
    // black, UV-proof, and the hard currency of IT
    zip_ties: () => { const strap = (d) => [l(d, C.slate, 17), m(d, INK, 13).replace('/>', ' stroke-dasharray="3 10" stroke-linecap="butt" stroke-opacity=".6"/>')], head = (x, y, a) => at(x, y, 1, a, () => [r(-21, -20, 42, 40, 7, C.night), box(-10, -9, 20, 18, 3, INK), m('M-13 -13 H4', C.steel, 5)]);
        return [strap('M36 150 L150 36'), head(32, 154, -45), strap('M56 208 L222 42'), head(50, 214, -45), strap('M176 150 C132 158 136 222 182 224 C232 224 236 156 196 148 L230 128'), head(184, 150, -20)]; },
    headphones: () => [l('M46 156 C32 64 84 26 128 26 C172 26 224 64 210 156', C.slate, 24), m('M62 84 C78 50 102 38 128 38', C.pale, 8), [[20, 0], [176, 1]].map(([x, k]) => [r(k ? 162 : 66, 136, 28, 84, 13, '#1e293b'), body(`M${x + 22} 124 h16 a22 22 0 0 1 22 22 v62 a22 22 0 0 1 -22 22 h-16 a22 22 0 0 1 -22 -22 v-62 a22 22 0 0 1 22 -22Z`, C.night, box(x + (k ? 32 : 0), 110, 28, 130, 0, k ? '#1e293b' : C.slate)), c(x + 30, 177, 15, C.sky, 8)])],
    // a mouse mat, three cable ties, and a remarkable likeness
    voodoo_doll: () => [p('M94 140 L42 162 C28 170 34 194 50 192 L98 180Z M162 140 L214 162 C228 170 222 194 206 192 L158 180Z', '#e2c594'), body('M88 200 H122 V230 a12 12 0 0 1 -12 12 H100 a12 12 0 0 1 -12 -12Z M134 200 H168 V230 a12 12 0 0 1 -12 12 H146 a12 12 0 0 1 -12 -12Z', '#1e293b'), body('M88 128 H168 L178 210 H78Z', '#2b3f63', m('M94 120 V220 M112 120 V220 M144 120 V220 M162 120 V220', '#8da2c8', 4), f('M108 124 H148 L128 164Z', C.white)), body('M119 140 H137 L144 186 L128 202 L112 186Z', C.blue, m('M104 170 L150 146 M106 194 L152 170', C.white, 7)),
        body('M190 78 C190 116 164 136 128 136 C92 136 66 116 66 78 C66 40 92 20 128 20 C164 20 190 40 190 78Z', '#ecd3a6', f('M150 10 C210 40 200 130 140 142 C180 110 180 50 150 10Z', '#cfae78')), p('M66 74 C58 22 104 6 134 10 C180 8 200 40 190 74 C182 56 170 48 154 46 C126 52 92 44 80 54 C74 60 70 66 66 74Z', C.steel), c(104, 82, 13, C.white, 7), dot(100, 82, 3, INK), dot(108, 82, 3, INK), m('M142 72 l20 20 M162 72 l-20 20', INK, 8), m('M100 114 H156 M112 107 V121 M128 107 V121 M144 107 V121', INK, 6), l('M206 48 L170 66', C.pale, 5), c(212, 44, 14, C.red), l('M214 222 L160 186', C.pale, 5), c(220, 226, 13, C.gold)],
    // amber resin, a copper coil, a crystal; it says so on the leaflet
    orgone_accumulator: () => [m('M58 52 C48 38 66 30 56 14 M128 40 C118 26 138 18 128 2 M198 52 C188 38 208 30 198 14', '#c4b5fd', 9), body('M54 76 H202 C212 76 218 80 222 90 L244 194 C246 208 238 216 226 216 H30 C18 216 10 208 12 194 L34 90 C38 80 44 76 54 76Z', '#d97706', f('M0 190 H256 V230 H0Z', C.brown), f('M60 90 H196 L216 176 H40Z', C.amber)), m('M128 138 C136 130 150 138 146 148 C140 162 108 160 106 144 C104 124 142 116 162 128 C186 144 168 176 128 176 C84 176 70 148 84 126 C96 106 134 100 164 104', '#7c2d12', 15), m('M128 138 C136 130 150 138 146 148 C140 162 108 160 106 144 C104 124 142 116 162 128 C186 144 168 176 128 176 C84 176 70 148 84 126 C96 106 134 100 164 104', '#fb923c', 7), body('M190 130 L206 96 L222 130 L214 168 H198Z', '#c4b5fd', f('M206 90 L230 130 L214 172 H206Z', C.violet))],
    // it hangs behind the door, tied already
    tie: () => { const D = 'M104 92 H152 L176 196 L128 246 L80 196Z'; return at(0, 12, .950, 0, () => at(6, 0, 1, 0, () => [r(98, -2, 60, 24, 6, C.steel), l('M128 18 V32', C.steel, 10), l('M128 36 C76 40 74 70 108 88 M128 36 C180 40 182 70 148 88', '#1e3a8a', 13), body(D, '#1e40af', m('M60 150 L190 70 M60 194 L200 108 M60 238 L200 152 M80 270 L200 196', '#bfdbfe', 11), f('M128 80 H190 V256 H128Z', SHADE, '.18')), body('M96 66 H160 L148 104 H108Z', '#1d4ed8', m('M96 104 L150 62', '#bfdbfe', 10))])); },
    // Prince Abubakar's; the limit is an illusion
    black_card: () => at(128, 128, 1, -8, () => [body('M-96 -72 H96 a18 18 0 0 1 18 18 V54 a18 18 0 0 1 -18 18 H-96 a18 18 0 0 1 -18 -18 V-54 a18 18 0 0 1 18 -18Z', C.night, f('M-120 -80 H120 V-46 L-120 28Z', '#ffffff', '.1')), `<rect x="-100" y="-58" width="200" height="116" rx="9" fill="none" stroke="${C.dullgold}" stroke-width="5"/>`, r(-82, -36, 48, 38, 7, C.gold, 7), m('M-82 -17 H-34 M-58 -36 V2', C.brown, 4), m('M-80 24 H-52 M-36 24 H-8 M8 24 H36 M52 24 H80', C.white, 10), m('M-80 43 H-18', C.steel, 7), at(58, -22, .560, 0, crown)]),
    // it brings luck; it no longer brings anything else
    kevin_ram: () => [m('M182 40 C170 26 192 16 180 0 M208 52 C198 40 216 30 206 16', C.pale, 9), at(128, 144, .950, -18, () => [body('M-116 -44 H116 V-8 a8 8 0 0 0 0 16 V44 H20 V32 H6 V44 H-116 V8 a8 8 0 0 0 0 -16Z', '#10b981', box(-120, 22, 240, 30, 0, C.gold), m('M-104 26 V46 M-88 26 V46 M-72 26 V46 M-56 26 V46 M-40 26 V46 M-24 26 V46 M-8 26 V46 M34 26 V46 M50 26 V46 M66 26 V46 M82 26 V46 M98 26 V46', C.brown, 5), dot(82, -26, 44, '#1c1917', 34, '.55')), [-98, -50, 46].map((x) => r(x, -30, 38, 38, 4, INK, 0)), box(86, -30, 24, 38, 4, INK), m('M62 -20 L74 -8 L66 2', C.orange, 5), at(16, -10, .800, 18, () => [m('M0 8 C2 26 8 34 16 40', '#166534', 9), [0, 90, 180, 270].map((a) => g(`rotate(${a})`, p('M0 0 C-26 -10 -20 -36 0 -26 C20 -36 26 -10 0 0Z', C.lime, 7)))])])],
    // out of the marketing budget, and of no use whatever
    golden_stapler: () => [spark(216, 44, 24, '#fef9c3'), spark(182, 18, 13, '#fef9c3'), body('M20 196 H232 a10 10 0 0 1 10 10 V218 a10 10 0 0 1 -10 10 H20 a10 10 0 0 1 -10 -10 V206 a10 10 0 0 1 10 -10Z', C.dullgold, box(0, 214, 256, 20, 0, C.brown)), r(182, 182, 40, 18, 4, C.pale), p('M22 196 V150 H74 V196Z', C.dullgold), body('M38 150 L220 138 V166 L60 176Z', C.steel), body('M18 152 C12 112 40 90 78 88 L206 92 C230 94 240 112 238 132 L234 146 L46 164 C28 166 20 162 18 152Z', C.gold, f('M0 140 L250 122 V170 H0Z', C.dullgold)), m('M50 110 C66 102 96 102 128 104', '#fef9c3', 11), c(54, 146, 10, C.white, 7)],
    // side A and side B
    mixtape: () => at(128, 128, 1, -8, () => [body('M-102 -76 H102 a14 14 0 0 1 14 14 V62 a14 14 0 0 1 -14 14 H-102 a14 14 0 0 1 -14 -14 V-62 a14 14 0 0 1 14 -14Z', '#1e293b', box(-120, 40, 240, 40, 0, '#0f172a')), body('M-96 -56 H96 V32 H-96Z', C.red, f('M-100 40 V-6 L-84 -30 L-70 -4 L-52 -40 L-34 -2 L-14 -34 L4 -4 L22 -42 L42 -2 L60 -32 L76 -4 L90 -28 L100 -10 V40Z', C.orange), f('M-100 40 V14 L-80 -4 L-60 16 L-38 -8 L-14 16 L10 -8 L34 16 L58 -6 L80 14 L100 -2 V40Z', C.gold)), r(-62, -22, 124, 42, 21, C.night), [-36, 36].map((x) => [c(x, -1, 15, C.white, 7), m(`M${x} -12 V-6 M${x} 4 V10 M${x - 11} -1 H${x - 5} M${x + 5} -1 H${x + 11}`, INK, 5)]), p('M-58 76 L-46 46 H46 L58 76Z', C.slate), dot(-26, 62, 5, INK), dot(26, 62, 5, INK), dot(-104, -64, 4, C.steel), dot(104, -64, 4, C.steel)]),
    // the look of a killer
    cat_pic: () => at(128, 128, 1, 5, () => [r(-98, -116, 196, 232, 8, C.white), within('M-80 -98 H80 V58 H-80Z', box(-80, -98, 160, 156, 0, '#2dd4bf'), at(0, -4, .800, 0, () => cat(true))), p('M-80 -98 H80 V58 H-80Z', 'none', 8), at(0, 87, .420, 0, () => p(HEART, C.red))]),
    // officially he does not have them
    master_key: () => at(128, 124, .940, 0, () => [`<circle cx="0" cy="-60" r="46" fill="none" stroke-width="${n(11 + 2 * O)}"/><circle cx="0" cy="-60" r="46" fill="none" stroke="${C.pale}" stroke-width="11"/>`, at(-42, -14, 1, 32, () => key(C.steel, C.slate)), at(42, -14, 1, -32, () => key('#d97706', C.brown)), at(0, -8, 1.060, 0, () => key(C.gold, C.dullgold)), m('M-34 -82 C-26 -94 -14 -100 0 -100', C.white, 6)]),
    // older than Kevin
    scotch_bottle: () => [r(106, 6, 44, 34, 7, C.dark), body('M104 38 H152 V74 C152 92 194 96 194 130 V226 a16 16 0 0 1 -16 16 H78 a16 16 0 0 1 -16 -16 V130 C62 96 104 92 104 74Z', '#e2e8f0', f('M50 112 H210 V256 H50Z', C.amber), f('M150 30 H210 V256 H160 V120Z', C.wood, '.55')), m('M80 134 V214', '#fde68a', 9), p('M100 52 H156 V74 H100Z', C.red), r(88, 134, 80, 74, 6, '#fef3c7'), m('M98 146 H158 M98 197 H158', C.dullgold, 5), m('M103 160 H121 L111 170 C126 169 125 188 111 187 C106 187 102 184 101 181 M150 173 C150 156 134 156 134 173 C134 190 150 190 150 173Z', C.dark, 7)],
    // still wet with somebody's tears
    contract: () => sheet(m('M-60 -80 H14 M-60 -54 H-14', C.steel, 10), l('M-46 14 L-8 -24 L16 -2 L54 -44', C.green, 13), p('M34 -60 L72 -62 L68 -24Z', C.green), m('M-60 72 C-52 44 -40 48 -44 70 C-46 88 -30 66 -20 62 C-12 60 -18 80 -4 72', '#1d4ed8', 7), m('M-62 92 H10', INK, 6), p('M30 74 L22 124 L46 108 L66 126 L64 74Z', C.deep), p(star(48, 66, 34, .800, 10), C.red), f(star(48, 66, 16), C.gold)),
    // since 1899; smiling not allowed
    corp_chronicles: () => at(126, 128, 1, 4, () => [body('M-86 -96 a18 18 0 0 1 18 -18 H86 V112 H-68 a18 18 0 0 1 -18 -18Z', '#991b1b', box(-90, -120, 30, 240, 0, '#7f1d1d')), body('M-68 80 H86 V112 H-68 a16 16 0 0 1 0 -32Z', '#fde9c4', m('M-64 91 H86 M-64 101 H86', C.tan, 4)), p('M52 -114 H86 V-80Z M52 80 H86 V46Z', C.gold), `<circle cx="16" cy="-18" r="47" fill="none" stroke="${C.gold}" stroke-width="7"/>`, at(16, -18, .480, 0, () => floppy(C.gold)), r(70, -34, 32, 32, 6, C.gold), dot(86, -18, 5, INK)]),
    // he is naming his firstborn after you
    prince_letter: () => at(128, 140, 1, -4, () => [r(-110, -66, 220, 150, 10, '#fef3c7'), m('M-104 78 L-32 14 M104 78 L32 14', '#dcc08a', 8), body('M-106 -62 L0 34 L106 -62Z', '#fde68a', f('M-110 -70 H110 L96 -50 H-96Z', C.violet)), at(0, 24, .900, 0, () => [p(HEART, C.red), f('M-30 -26 C-18 -36 -8 -30 -4 -22 C-18 -26 -26 -16 -28 -6 C-36 -12 -36 -20 -30 -26Z', '#fca5a5')]), at(0, -94, .860, 0, crown)])
};

// --- the two copies in the vending machine ---
const VENDING = {
    // Dr. Wichtig's magazine, and who is on the cover
    magazine: () => at(128, 128, 1, 5, () => [p('M-78 -106 H98 V118 H-78Z', C.pale), body('M-90 -114 H86 V110 H-90Z', C.navy, box(-90, -114, 14, 230, 0, '#172554'), at(8, 18, .960, 0, () => who.wichtig())), box(-62, -100, 132, 20, 3, C.gold), m('M-60 -66 H-38 M-60 -50 H-44', C.white, 7), p(star(64, -46, 17), C.red, 6)]),
    // Chantal's blog, on paper
    printout: () => at(128, 128, 1, -4, () => [g('rotate(7)', p('M-80 -108 H84 V112 H-80Z', C.pale)), p('M-84 -112 H80 V108 H-84Z', C.white), m('M-70 -88 L-50 -100', C.slate, 7), m('M-46 -76 H50', C.slate, 14), m('M-60 -44 H58 M-60 -22 H40 M-60 0 H24', C.steel, 8), at(30, 66, .660, 0, () => [p('M0 40 C-60 40 -74 8 -70 -8 C-48 -10 -30 0 -18 14 C-30 -14 -20 -40 0 -54 C20 -40 30 -14 18 14 C30 0 48 -10 70 -8 C74 8 60 40 0 40Z', C.pink), p('M0 40 C-24 20 -24 -24 0 -54 C24 -24 24 20 0 40Z', '#fecdd3')])])
};

// --- a day's difficulty: Friday, Wednesday, Monday, told by the weather and the dots ---
const cloud = (tone) => p('M-52 30 C-80 30 -80 -8 -52 -8 C-50 -40 -8 -48 6 -24 C30 -40 60 -18 50 4 C74 8 70 30 48 30Z', tone);
const day = (turn, tone, dark, done, sky, on = []) => at(128, 128, .960, turn, () => [r(-100, -108, 200, 216, 14, C.white), body('M-100 -56 V-94 a14 14 0 0 1 14 -14 H86 a14 14 0 0 1 14 14 V-56Z', tone, box(20, -120, 90, 80, 0, dark, '.6')), dot(-50, -82, 11, INK), dot(50, -82, 11, INK), sky, on, [0, 1, 2, 3, 4].map((i) => c(-64 + 32 * i, 82, 10, i < done ? tone : C.white, 6))]);
const DIFFICULTY = {
    day_easy: () => day(4, C.green, C.deepgreen, 5, [m(Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M${n(46 * Math.cos(a))} ${n(6 + 46 * Math.sin(a))} L${n(56 * Math.cos(a))} ${n(6 + 56 * Math.sin(a))}`; }).join(' '), C.amber, 9), c(0, 6, 32, C.gold), EYES(11, 2, 4), m('M-13 14 C-6 24 6 24 13 14', INK, 6)]),
    day_normal: () => day(-2, C.blue, '#1d4ed8', 3, at(0, 10, 1.050, 0, () => [cloud(C.pale), EYES(13, 6, 4), m('M-10 18 H10', INK, 6)])),
    day_hard: () => day(-6, C.red, C.deep, 1, [at(0, -2, 1.050, 0, () => [cloud(C.steel), EYES(13, 8, 4), m('M-24 -4 L-8 1 M24 -4 L8 1 M-10 22 C-4 16 4 16 10 22', INK, 6)]), p('M8 32 L-14 58 H2 L-6 80 L26 50 H10 L18 32Z', C.gold, 7)], `<ellipse cx="72" cy="46" rx="24" ry="22" fill="none" stroke="${C.wood}" stroke-width="7" stroke-opacity=".75"/>`)
};

/** The file a drawing becomes. With a size of its own: a canvas squeezes a picture that names none. */
const svgOf = (draw) => { clips = 0; O = 9; return `<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256" viewBox="0 0 256 256"><g stroke="${INK}" stroke-width="9" stroke-linejoin="round" stroke-linecap="round">${[draw()].flat(9).join('')}</g></svg>\n`; };
/** folder -> id -> file */
export const PICTURES = {
    achievements: Object.fromEntries(Object.entries(ACHIEVEMENTS).map(([id, [kind, draw, stands]]) => [id, svgOf(() => shield(kind, draw, stands))])),
    ...Object.fromEntries(Object.entries({ items: ITEMS, vending: VENDING, difficulty: DIFFICULTY }).map(([folder, all]) => [folder, Object.fromEntries(Object.entries(all).map(([id, draw]) => [id, svgOf(draw)]))]))
};

if (process.argv[1]?.endsWith('make-pictures.mjs')) for (const [folder, files] of Object.entries(PICTURES)) {
    const out = join(IMG, folder);
    mkdirSync(out, { recursive: true });
    for (const name of readdirSync(out)) if (name.endsWith('.svg') && !files[name.slice(0, -4)]) rmSync(join(out, name));
    for (const [id, svg] of Object.entries(files)) writeFileSync(join(out, `${id}.svg`), svg);
    console.log(`${folder}: ${Object.keys(files).length} pictures`);
}
