// What hangs on a wall must not answer a question the game has not asked yet.
//
// Four notes in the house carry what an event tells in passing and another one
// asks for later, without saying that the two belong together: the intern's
// password, the dials wired the wrong way round, the alarm's code, the
// cellar's. Up in plain sight from the first morning they gave the answer
// before the player had heard the question. So a note hangs there once the
// player has been told, and from then on it reminds them.
//
// The director page and the benches see every note (`all`); the game says what
// it knows, at the start of a day and with every event (src/embed.js).
export const KNOWN = { all: true, ids: new Set(), soon: [] };

// Who tells it: an event by its opening, or (`answer`) by one answer alone,
// which is known on the days after by its story flag, or else by the week's
// answers (week/calendar.js GIVEN). Two notes are put up by an answer itself:
// the second one on the dials ('ROT = KALT'), and Egon's with the cellar's new
// code, which takes the old one's place. Those hang once the hand is there
// that puts them up, `late` seconds into the answer.
export const LEARNT = {
  hamster: [{ id: 'call_intern_mom' }],
  blue: [{ id: 'srv_label_fail' }, { id: 'call_egon_blau', answer: 1, late: 2.6 }],
  red: [{ id: 'call_egon_blau', answer: 1, late: 3.2 }],
  alarm: [{ id: 'sq_alarm_fail_1', answer: 1, flag: 'path_alarm_escalation' }],
  // Egon tells it himself over a light (sq_janitor_talk, the first answer)
  cellar: [{ id: 'call_locked_in', answer: 1, flag: 'path_lena_keller' }, { id: 'sq_janitor_talk', answer: 0 }],
  cellarNew: [{ id: 'call_lena_keller', answer: 0, late: 2.2 }]
};

export const knows = what => KNOWN.all || KNOWN.ids.has(what);
/** The same for what takes another note's place: the page that shows them all
 *  (`all`) keeps the one that hung there first. */
export const told = what => !KNOWN.all && KNOWN.ids.has(what);
/** For whoever keeps a picture of the walls: another key, another picture. */
export const knownKey = () => (KNOWN.all ? '' : [...KNOWN.ids].sort().join());
/** A day begins: what the week has told so far. */
export function knownFrom(seen = [], flags = {}, answers = []) {
  const had = new Set(seen), got = new Map(answers.map(({ id, k }) => [id, k]));
  const told = l => (l.answer === undefined ? had.has(l.id) : l.flag in flags || got.get(l.id) === l.answer);
  KNOWN.ids = new Set(Object.keys(LEARNT).filter(k => LEARNT[k].some(told))); KNOWN.soon = [];
}
/** An event opens (`answer` left out) or is answered. */
export function learn(id, answer = null) {
  for (const [k, by] of Object.entries(LEARNT)) { const l = by.find(l => l.id === id && (l.answer ?? null) === answer); if (l?.late) KNOWN.soon.push({ k, in: l.late }); else if (l) KNOWN.ids.add(k); }
}
/** The seconds go by until a note hangs; without a number it hangs now. */
export function hangNotes(dt = Infinity) {
  for (const n of KNOWN.soon) if ((n.in -= dt) <= 0) KNOWN.ids.add(n.k);
  KNOWN.soon = KNOWN.soon.filter(n => n.in > 0);
}
