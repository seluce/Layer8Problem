import { hooks } from '../core/hooks.js';
import { CH } from './state.js';
import { FLOORS } from './places.js';
import { STORM, THUNDER, backAt, stormOn } from './storm.js';
import { WEATHER, weatherHash } from './weather.js';
import { DAY } from '../week/calendar.js';
import { atLeisure, begin, heldNow, onFloor } from './everyday.js';
import { GALA } from './gala.js';
import { SCENE } from './scene.js';

// What the house does about a thunderstorm (sim/storm.js). The first bolt over
// the town has everybody look up, whoever sits by a window or not; after that
// it is one or two of them, now and then. The dog goes under Müller's desk
// and stays there until it has passed. When the mast is hit and the lights go
// out, everybody stops; and once they are back on, somebody has lost a file.
//
// Nobody goes out on the roof meanwhile (sim/broken.js), and Egon sees to the
// fuse box afterwards (lives/egon.js).
//
// Like the goings it lives on the frames the player sees (tickShelter), in the
// game alone, and draws no die: a hash of the day and the flash decides. What
// it shows is a bubble over somebody's head, or an errand of the everyday's
// (begin), so a scene takes its people out of it as out of every other.

/** `later`: [the storm's second, what]; `seen`: whether the house has been
 *  startled by a bolt today. */
export const SHELTER = { later: [], seen: false, lost: null, log: [] };
export function resetShelter() { Object.assign(SHELTER, { later: [], seen: false, lost: null, log: [] }); }

const roll = (what, n) => weatherHash(`shelter:${what}:${WEATHER.run}:${DAY}:${STORM.n}`) % n;
const bubble = (p, kind, s) => { p.emote = kind; p.emoteT = s; p.emoteAge = 0; p.emoteReal = false; };
/** Whoever can be startled: seen, in no scene, nothing over their head yet. */
const awake = floors => floors.flatMap(f => onFloor(f)).filter(({ p }) => !heldNow(p) && !(p.emoteT > 0));
const INDOORS = FLOORS.filter(f => f !== 'roof');
/** In the basement there is no window: a flash is not seen, a strike is. */
const WINDOWED = INDOORS.filter(f => f !== 'ug');
/** How many stand or sit where one can be seen. */
export const windowed = () => WINDOWED.reduce((n, f) => n + onFloor(f).length, 0);
const inSecs = (s, f) => SHELTER.later.push([STORM.clock + s, f]);
const startle = (list, kinds, first, spread) => list.forEach(({ id, p }, i) => inSecs(first + (roll(`${id}:${i}`, 100) / 100) * spread, () => { if (p.visible && !heldNow(p) && !SCENE.id && !(p.emoteT > 0)) { bubble(p, kinds[roll(id, kinds.length)], 1.5); SHELTER.log.push([STORM.n, id]); } }));

/** Somebody at a desk of the house with nothing else on: the one whose file is
 *  gone. Nobody of the IT, who save. */
const WRITERS = ['clerk1', 'clerk2', 'elster', 'hrclerk', 'chantal', 'lena', 'markus', 'gabi'];
const LAMENT = [['wait', 0.8], ['emote', '?'], ['wait', 1.6], ['hands', 'yell', null], ['emote', 'anger'], ['wait', 2.6], ['hands', 'cross', null], ['wait', 1.4], ['emote', 'sweat'], ['wait', 2], ['home']];
function losesFile() {
  const w = WRITERS.map((id, i) => WRITERS[(i + roll('file', WRITERS.length)) % WRITERS.length]).map(id => [id, atLeisure(id)]).find(([, w]) => w && !w.own && w.p.sit);
  if (!w || !begin(w[0], 'lost_file', LAMENT, w[1])) return;
  SHELTER.lost = w[0];
}

/** A flash has begun (sim/storm.js tickStorm). */
export function startled(flash) {
  if (SCENE.id || GALA.on) return;
  if (flash.kind === 'strike') {
    startle(awake(INDOORS), ['!'], 0.2, 0.4);
    inSecs(2, () => startle(awake(INDOORS), ['?', '...', '?', 'sweat'], 0, 0.8));
    const up = FLOORS.length - 1;
    inSecs(backAt(up, 5) + 0.6, losesFile);
    return;
  }
  if (flash.kind !== 'bolt') return;
  const all = awake(WINDOWED);
  if (!SHELTER.seen) { SHELTER.seen = true; startle(all, ['!'], 0.25, 0.6); return; }
  const n = roll('how many', 3);
  startle(all.filter((_, i) => (i + STORM.n) % Math.max(1, Math.ceil(all.length / Math.max(1, n))) === 0).slice(0, n), ['!', '...', 'sweat', '!'], 0.4, 1);
}
/** A frame of it: what was to happen a moment after the flash. */
export function tickShelter() {
  for (const it of SHELTER.later.filter(([at]) => at <= STORM.clock)) { SHELTER.later.splice(SHELTER.later.indexOf(it), 1); it[1](); }
}
/** A scene opens or the minutes pass: nobody is startled any more. */
export function endShelter() { SHELTER.later.length = 0; }

/** Under Müller's desk, where the dog goes when the boss comes as well
 *  (week/week.js petLife), from the first bolt until the storm has gone. For
 *  hooks.petWants. */
export const UNDER_DESK = [716, 133, 'sleep', d => { d.under = true; }];
export const dogHides = () => (stormOn() && SHELTER.seen && CH.dog ? UNDER_DESK : null);
