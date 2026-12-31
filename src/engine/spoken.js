/**
 * What the narrator reads where the screen shows more than one string (7.1).
 *
 * A recording is filed under the checksum of its text, so the engine, which
 * hashes the text to find the file, and tools/voice-text.mjs, which records
 * it, have to put the pieces together the same way. They both call these.
 * Kept free of runes and of the data tree: the Node tools import this file
 * without the Svelte loader's help being needed for it.
 */

/**
 * A chapter of the chronicle as one piece: its paragraphs, a blank line
 * between them, markup and all - the hash is taken over what the book SHOWS,
 * and voice-text drops the tags on the way to the provider. The year and the
 * heading are not read: the button sits beside them, and a voice reading
 * "1899" is a guess between two ways of saying it.
 */
export function chapterNarration(chapter) {
    const parts = chapter?.paragraphs;
    if (!Array.isArray(parts) || !parts.length) return null;
    return parts.join('\n\n');
}

/**
 * What is read of the development talk while a sheet lies on the desk (8.3), as
 * a list: what Dr. Wichtig says on it, and on the first what he has heard about
 * Müller; on the form his reference and what there is instead of money. The
 * window shows its two lines out of here as well (TalkView).
 *
 * Not read: what he notes down, which is a hand on paper, and how the last
 * target went, which carries numbers.
 */
export function talkLines(talk, words) {
    if (!talk || !words) return [];
    const { step, cases, word, closing } = talk;
    if (step === 0) return [words.open[talk.open], word.who ? words[word.list][word.who][word.i] : words.first];
    if (step <= cases.length) return [words.cases[cases[step - 1].id].ask];
    if (step === cases.length + 1) return [words.aims[talk.aims]];
    if (!closing) return [];
    // signed, and the terminal has the last word
    return step > cases.length + 2 ? [words.after[closing.after]] : [words.verdicts[closing.key][closing.verdict], words.pay[closing.pay]];
}
