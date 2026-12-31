/**
 * The development talk (8.3) as both simulators play it: one answer for their
 * apply(), put together from src/engine/talk.js, so a number changed there is
 * changed here as well. Which articles lie on the desk makes no difference to
 * the bars, only whom he can name for them - drawn here as often as the portal
 * has something about each.
 */
import { NAME_OF } from '../src/engine/favours.js';
import { CASES_A_TALK, MET, MISSED, NAMED, STANCES, TALK_FROM, TALK_MINUTES, TALK_UNTIL, givesFor } from '../src/engine/talk.js';

/** The first way on past two o'clock is the walk upstairs, once on such a day. */
export const talkCalls = (s) => !!s.talkDay && s.time >= TALK_FROM && s.time <= TALK_UNTIL;

/** `pick(options, s)` is how this player chooses. Every other target is met; the first talk has none to look back on. */
export function talkAnswer(s, pick) {
    s.talkDay = false;
    const out = { m: TALK_MINUTES, a: 0, b: 0, rep: {} }, names = Object.values(NAMED), asked = new Set();
    while (asked.size < CASES_A_TALK) asked.add(names[Math.floor(Math.random() * names.length)]);
    for (const who of asked) {
        const { a, b, rep } = pick(STANCES.map(stance => givesFor(stance, who)), s);
        out.a += a; out.b += b;
        if (rep) out.rep[NAME_OF[who]] = rep;
    }
    if (Math.random() < 0.85) out.b += (Math.random() < 0.5 ? MET : MISSED).b;
    return out;
}
