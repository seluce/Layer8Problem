/**
 * What a chat on the phone is made of (8.2).
 *
 * Up to 8.1 a node of a chat was one `text`, and one bubble on the phone:
 * "Markus: '...'" and "Steve_Hustle: '...'" stood in it one after the other,
 * "[System: ...]" in the middle, and what Müller had written himself came out
 * of Markus' mouth. A node carries its messages one by one now (`msgs`), and
 * the phone shows them as they come in.
 *
 * A message is a small object with one of these keys, which says what it is:
 *
 *   text    somebody writes. `who` names them where there is more than one
 *   pic     a photo: the name of a drawing (assets/img/motifs) or `@` and
 *           a colleague's portrait, and in `text` what is on it
 *   poll    a vote: its question, and in `bars` each choice with its votes
 *   voice   a voice message, by its length ('0:47')
 *   file    a file, by its name
 *   me      Müller writes, without being asked
 *   sys     what the app says ("Du hast die Gruppe verlassen")
 *   told    the narrator: what happens beside the phone
 *
 * Whatever somebody else sends may carry `re`, the reactions under it. A
 * result may have `msgs` too: what comes back before its `txt` is told.
 *
 * No runes and no imports: the linter and the tests read this file too.
 */
export const LINE_KINDS = ['pic', 'poll', 'voice', 'file', 'me', 'sys', 'told', 'text'];
export const kindOf = (line) => LINE_KINDS.find(k => typeof line?.[k] === 'string') ?? null;

const THEIRS = new Set(['pic', 'poll', 'voice', 'file', 'text']);
/** Whether somebody at the other end sent it: only then do the dots bounce. */
export const isTheirs = (line) => THEIRS.has(kindOf(line));

/** The words of a message, and of a whole node, for whoever measures prose. */
export const lineWords = (line) => (kindOf(line) === 'pic' ? line.text ?? ''
    : [line[kindOf(line)] ?? '', ...(line.bars ?? []).map(([choice]) => choice)].join(' '));
export const nodeWords = (node) => node?.text ?? (node?.msgs ?? []).map(lineWords).join('\n');

/**
 * No errand is a chat when the one before it was one: a third of them are, and
 * drawn freely they came two and three in a row. What is owed waits for the
 * next errand then. With nothing else left there are chats all the same.
 */
export function notTwoChats(pool, chatLast) {
    const rest = chatLast ? pool.filter(ev => ev.kind !== 'phone') : pool;
    return rest.length ? rest : pool;
}

/** How long a message is on its way: longer ones are typed longer, and what
 *  nobody types leaves room to read the one before. */
export const onItsWay = (line, before) => (isTheirs(line)
    ? Math.min(1900, 650 + 16 * lineWords(line).length)
    : Math.min(1700, 500 + 9 * lineWords(before ?? {}).length));

/**
 * What Müller sends when he takes an answer. What stands in square brackets is
 * done and not written ("[Gruppe verlassen]"), alone or beside a message:
 * "[Nutzerin blockieren] Genau das würde ein HR-Spion sagen..."
 */
export function sentForm(caption) {
    const s = String(caption ?? '').trim();
    const deeds = [];
    const text = s.replace(/^\[([^\]]*)\]|\[([^\]]*)\]$/g, (all, a, b) => { deeds.push((a ?? b).replace(/^System: /, '')); return ''; }).trim();
    return { text, deed: deeds.join(' ') };
}
