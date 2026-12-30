/**
 * The papers of the noticeboard: `tone` in data_board.js is one of these, with
 * the ink of its heading. All of them are light, and the body on them is
 * slate-600 or darker (i18n.test.mjs). The pin and the tilt are nobody's
 * decision: they follow from the note's id, so a note hangs the same way every
 * time.
 */
export const TONES = {
    white:  { paper: '#ffffff', ink: '#1e293b' },
    cream:  { paper: '#fff4d9', ink: '#78350f' },
    yellow: { paper: '#fff0a3', ink: '#713f12' },
    pink:   { paper: '#fddceb', ink: '#9d174d' },
    lilac:  { paper: '#ece0ff', ink: '#5b21b6' },
    blue:   { paper: '#dcebff', ink: '#1e3a8a' },
    green:  { paper: '#daf6de', ink: '#166534' },
    grey:   { paper: '#e5e7eb', ink: '#0f172a' },
    red:    { paper: '#ffffff', ink: '#b91c1c' }
};
const PINS = ['#dc2626', '#2563eb', '#16a34a', '#ea8a0a', '#9333ea', '#0f172a', '#db2777'];
const TILTS = ['-1.5deg', '1deg', '-0.75deg', '1.75deg', '0deg', '-2deg', '0.75deg'];

const numberOf = (id) => { let n = 7; for (const c of id) n = (n * 31 + c.charCodeAt(0)) >>> 0; return n; };
/** How a note looks and hangs: { paper, ink, pin, tilt }. */
export function lookOf(note) {
    const n = numberOf(note.id);
    return { ...(TONES[note.tone] ?? TONES.white), pin: PINS[n % PINS.length], tilt: TILTS[(n >>> 7) % TILTS.length] };
}

/** What his own sheet takes up, empty or written, in the same lines. */
const SHEET = 17;
/**
 * Roughly how high a note is, in lines: enough to share them out over the
 * columns. A list counts with its buttons and a slip without what he read, so
 * a sheet weighs the same before and after he has done something with it.
 */
export function heightOf(note, up = {}) {
    if (!note || up.own) return SHEET;
    const lines = (text = '', wide = 34) => Math.ceil(text.length / wide) + (text.match(/<br>/g)?.length ?? 0);
    let n = 5 + lines(note.title, 26) + lines(note.body) + lines(note.sub) + (note.sign ? 1 : 0) + (note.scrawl ? 2 : 0) + (note.foot ? lines(note.foot, 48) + 1 : 0);
    for (const x of [...(note.items ?? []), ...(note.names ?? [])]) n += lines(x, 44);
    if (note.tabs) return n + 5 + lines(note.note, 48);
    if (note.opts) return n + 8;
    for (const r of (note.replies ?? []).slice(0, up.answers ?? 0)) n += lines(r[0]) + 3;
    return n;
}
