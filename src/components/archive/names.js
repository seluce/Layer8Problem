/**
 * Where a long name may break on a label (8.1).
 *
 * The labels in the archive are as narrow as the thing above them, and
 * `hyphens: auto` needs a dictionary the desktop build does not ship. Every
 * word of twelve letters and more in the names of the finds and the
 * achievements stands here; week-flow.test.mjs fails on one that does not.
 */
const BREAKS = [
    // de
    'Luftpolster|folie', 'Schrauben|dreher', 'Feuer|löscher', 'General|schlüssel', 'Arbeits|vertrag', 'Firmen|chronik',
    'Wochen|endlich', 'Drahtseil|akt', 'Katzen|flüsterer', 'Rudel|bildung',
    // en
    'exting|uisher', 'Palpi|tations', 'employ|ment',
];
const WORDS = new Map(BREAKS.map(word => [word.replace('|', ''), word.replace('|', '\u00ad')]));

/** Words this long do not fit a label in one piece. */
export const LONG = 12;
export const wordsOf = (name) => name.split(/[ -]/);
export const breakable = (word) => WORDS.has(word);
/** The name as it stands on a label: with its breaks, and 'Dr. W.' in one piece. */
export const label = (name) => name.replace(/[^ -]+/g, word => WORDS.get(word) ?? word).replace(/\. (?=\w+\.)/g, '.\u00a0');
