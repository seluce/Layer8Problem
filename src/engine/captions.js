// ============================================================
//  THE STATION'S WORDS, A LINE AT A TIME
// ============================================================
//
//  GlobalCorp FM is the one thing in the game that is only heard. Its spots
//  run for up to a minute, which is a paragraph: too much for one line, and
//  unreadable as a running text. So the header shows what is being said as
//  subtitles do - cut into pieces that fit the line, each on while it is
//  spoken (components/RadioLine.svelte).
//
//  Nothing in a recording says when which word comes. The presenters speak
//  evenly, so the share of the letters is the share of the time, with a
//  breath counted at the end of a sentence, and the recording's own length
//  sets the pace. Held against the pauses in 343 recordings (22.12.2026):
//  nine sentence ends in ten within 0.8 seconds, the worst 2.0.

/** What a pause is worth in letters: a full stop, and a comma. */
const STOP = 7, COMMA = 3;
/** A point that ends no sentence: a title, an ordinal, a letter by itself. */
const NO_END = /(?:^|[\s("'„])(?:Dr|Mr|Mrs|Ms|Prof|Nr|No|ca|bzw|vs|St|\d+|[A-Za-zÄÖÜ])\.$/;

/** The sentences of `text`, their punctuation with them. */
export function sentencesOf(text) {
    const out = [];
    let held = '';
    for (const word of String(text ?? '').split(/\s+/).filter(Boolean)) {
        held += (held ? ' ' : '') + word;
        if (/[.!?…]["'“”»)]*$/.test(word) && !NO_END.test(held)) { out.push(held); held = ''; }
    }
    if (held) out.push(held);
    return out;
}

/**
 * One sentence that does not fit: into as many even parts as it takes, each
 * broken at the comma or colon nearest to its share, else between two words -
 * never between a title and its name.
 */
function split(sentence, max) {
    const parts = [];
    let rest = sentence;
    while (rest.length > max) {
        const aim = rest.length / Math.ceil(rest.length / max);
        let best = -1, worth = Infinity;
        for (let i = rest.indexOf(' '); i > 0 && i <= max; i = rest.indexOf(' ', i + 1)) {
            const head = rest.slice(0, i);
            const off = Math.abs(i - aim) - (/[,;:–-]$/.test(head) ? max * 0.3 : 0) + (NO_END.test(head) ? max * 2 : 0);
            if (off <= worth) { worth = off; best = i; }
        }
        // a word longer than the line: it stands alone, and the line cuts it
        if (best < 0) best = rest.indexOf(' ');
        if (best < 0) break;
        parts.push(rest.slice(0, best));
        rest = rest.slice(best + 1);
    }
    parts.push(rest);
    return parts;
}

const weight = (piece) => piece.length
    + STOP * (piece.match(/[.!?…](?=["'“”»)]*(\s|$))/g)?.length ?? 0)
    + COMMA * (piece.match(/[,;:–](?=\s|$)/g)?.length ?? 0);

/**
 * `text` in pieces of at most `max` letters: [{ text, from, to }], `from` and
 * `to` the share of the recording during which it is said. Short sentences
 * share a piece, so that none is gone before it is read.
 */
export function captionPieces(text, max) {
    const pieces = [];
    for (const s of sentencesOf(text)) {
        const last = pieces.at(-1);
        if (last && last.length + 1 + s.length <= max) pieces[pieces.length - 1] = `${last} ${s}`;
        else pieces.push(...split(s, max));
    }
    const all = pieces.reduce((sum, p) => sum + weight(p), 0) || 1;
    let at = 0;
    return pieces.map((p) => { const from = at / all; at += weight(p); return { text: p, from, to: at / all }; });
}

/** The piece that is being said once `done` of the recording has played. */
export function captionAt(pieces, done) {
    return (pieces.find(p => done < p.to) ?? pieces.at(-1))?.text ?? '';
}
