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
export const KNOWN = { all: true, ids: new Set() };

// Who tells it: an event by its opening, or (`answer`) by one answer alone,
// which then leaves a story flag for the days after.
export const LEARNT = {
  hamster: { id: 'call_intern_mom' },
  blue: { id: 'srv_label_fail' },
  alarm: { id: 'sq_alarm_fail_1', answer: 1, flag: 'path_alarm_escalation' },
  cellar: { id: 'call_locked_in', answer: 1, flag: 'path_lena_keller' }
};

export const knows = what => KNOWN.all || KNOWN.ids.has(what);
/** For whoever keeps a picture of the walls: another key, another picture. */
export const knownKey = () => (KNOWN.all ? '' : [...KNOWN.ids].sort().join());
/** A day begins: what the week has told so far. */
export function knownFrom(seen = [], flags = {}) {
  const had = new Set(seen);
  KNOWN.ids = new Set(Object.keys(LEARNT).filter(k => { const l = LEARNT[k]; return l.flag ? l.flag in flags : had.has(l.id); }));
}
/** An event opens (`answer` left out) or is answered. */
export function learn(id, answer = null) {
  for (const [k, l] of Object.entries(LEARNT)) if (l.id === id && (l.answer ?? null) === answer) KNOWN.ids.add(k);
}
