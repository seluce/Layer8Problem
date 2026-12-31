import { REP_NAMES } from '../sim/reactions.js';
import { STAGE_LUNCH } from './lunch.js';
import { STAGE_BOSSFIGHTS } from './bossfights.js';
import { STAGE_MEETINGS } from './meetings.js';
import { STAGE_PARTY } from './party.js';
import { STAGE_SIDEQUESTS } from './sidequests.js';
import { STAGE_COFFEE } from './coffee.js';
import { STAGE_SERVER } from './server.js';
import { STAGE_CALLS } from './calls.js';
import { STAGE_REPUTATION } from './reputation.js';
import { STAGE_LESSON } from './acts-lesson.js';
import { STAGE_FAVOURS } from './acts-favours.js';
import { STAGE_EXCUSES } from './acts-excuses.js';
import { STAGE_TALK } from './acts-talk.js';
import { withFeels } from './faces.js';

// Where an event plays and who is in it (PLAN.md, step 3).
//
// One line per event, in src/staging/<pool>.js, written only once the event
// has been read in full: the opening, every option, every result.
//   at     a place from sim/places.js
//   cast   stage ids of the people in the scene besides Müller
//   react  faces per option index: { 1: 'heart' } or { 1: { kevin: 'anger' } };
//          'sad' is a face with no bubble over it (art/figures.js QUIET_FACES)
//   mood   how the opening says somebody in the scene looks while it is read:
//          { gabi: 'sad' }, a face of art/figures.js FACES, worn until the
//          scene goes and under any bubble an answer brings
//   walkOn who the text brings on for the scene alone (sim/walkons.js WALKONS)
//   dress  how a set's room stands for the scene (sim/places.js SET_DRESS)
//   medium what Müller holds or reads (sim/scene.js MEDIA): the handset, his
//          own telephone, a mail, the tickets, an alert, the calendar
//   caller who is on the other end of the line, seen where they are:
//          'kevin' at his own place, { egon: 'cooling' } somewhere else,
//          { markus: ['meetingTable', 'idle', -1] } with what their hands do
//          and which way they face; 'sit' for the hands seats them there
//   far    who else the text shows away from Müller, written the same way;
//          'beside' is the visitor's spot next to the caller
//   empty  the text has the room empty: nobody is seen in it but the scene's
//          own people (true: the room it plays in; or the rooms, by id)
//   inset  a place the text looks at with nobody there (the fridge that calls)
//   weather what the text says it is like outside, from the scene on:
//          'rain', 'clear', 'cloudy', or 'dry' for not raining (sim/weather.js)
// Until an event has its line, its pool's default stands, so every event of
// the game plays somewhere from the first day on. tools/stage-coverage.mjs
// counts how many lines each pool has.

// A pool is named as the game names it (POOL_NAMES in its data.js).
export const POOL_PLACE = {
  coffee: 'coffee', server: 'racks', calls: 'muellerSeat', lunch: 'canteenTable1',
  sidequests: 'muellerSeat', reputation: 'muellerSeat', bossfights: 'muellerSeat', meetings: 'meetingTable', party: 'galaFloor'
};
// A pool whose events come over the telephone: Müller takes them at his
// place with the handset, and the event's person is on the other end of the
// line, never in the room. Who that is and where they stand is the line's to
// say (`caller`), because the game's `char` is whose standing the event
// moves, which is not always who rings: the boss's son calls under his
// father's name, the fire brigade under Kevin's.
export const POOL_MEDIUM = { calls: 'call' };
// a person's own story plays where that person works, until its line says otherwise
export const CHAR_HOME = {
  kevin: 'kevinSeat', chantal: 'chantalSeat', egon: 'workbench', wichtig: 'ceoSeat', elster: 'elsterSeat', markus: 'markusSeat', gabi: 'receptionDesk',
  hrclerk: 'hrSeat'
};
// The game's `char` names beyond the colleagues `rep` moves: Sabine from HR
// is the house's HR clerk. Everybody else an event names is not on the stage
// (the consultants, the player), and tools/bench/staging.test.mjs makes a new
// name in the data a decision rather than an event that quietly plays alone.
export const CHAR_EXTRA = { Sabine: 'hrclerk' };
export const CHAR_OFFSTAGE = [
  'PLAYER', 'Herr Lohmann', 'Herr Lohmann (Synerqon)', 'Herr Berger (Synerqon)', 'Herr Brandtner (Synerqon)', 'Frau Vogl (Synerqon)',
  'Herr Petersen (McKandy)', 'Herr Petersen (McKandy & Partner)', 'Herr Sobotka (Norden & Kessler)', 'Frau Kienzle (Norden & Kessler)'
];
// The gala is in the canteen, made a hall: the dance floor in its middle,
// bar and buffet at the edge, the lounge in the foyer, outside through the
// entrance, the toilet behind the wall (music_cues.js in the game hears them
// that way): the washroom, a set behind the WC door. The game validates
// nothing about `loc`, so the stage holds the six against its data
// (tools/bench/staging.test.mjs).
export const GALA_PLACE = { dance: 'galaFloor', bar: 'counter', buffet: 'galaBuffet', lounge: 'galaLounge', outside: 'entrance', toilet: 'washMid' };

// a pool's lines, as the game names the pool
export const STAGING = { lunch: STAGE_LUNCH, bossfights: STAGE_BOSSFIGHTS, meetings: STAGE_MEETINGS, party: STAGE_PARTY, sidequests: STAGE_SIDEQUESTS, coffee: STAGE_COFFEE, server: STAGE_SERVER, calls: STAGE_CALLS, reputation: STAGE_REPUTATION };

/** Where an event plays by its own line, or null. A day taken up in the
 *  middle finds through this which of its scenes put a state of the house
 *  right (traces/marks.js `untilScene`); every scene in such a room names
 *  its place (tools/bench/marks.test.mjs). */
export function ownPlace(id) {
  for (const table of Object.values(STAGING)) if (table[id]?.at) return table[id].at;
  return (STAGE_LESSON[id] ?? STAGE_FAVOURS[id] ?? STAGE_EXCUSES[id] ?? STAGE_TALK[id])?.at ?? null;
}

/** A line's `caller` or `far` as a list of { id, at, pose, dir }: `at` null
 *  is the person's own place, `pose` null and `dir` 0 what the scene gives. */
export function elsewhere(v) {
  if (!v) return [];
  if (typeof v === 'string') return [{ id: v, at: null, pose: null, dir: 0 }];
  return Object.entries(v).map(([id, w]) => { const [standsAt, pose, dir] = Array.isArray(w) ? w : [w]; return { id, at: standsAt || null, pose: pose || null, dir: dir || 0 }; });
}

/** The staging of one event: its own line, else where its person works,
 *  else its gala station, else the pool's default. */
export function stagingFor(pool, id, { char = null, loc = null } = {}) {
  const own = STAGING[pool]?.[id] ?? STAGE_LESSON[id] ?? STAGE_FAVOURS[id] ?? STAGE_EXCUSES[id] ?? STAGE_TALK[id];
  // over the telephone the event's person is not in the room
  const person = pool in POOL_MEDIUM ? null : REP_NAMES[char] || CHAR_EXTRA[char] || null;
  // at the gala the station comes first: Markus at the bar is not in his office
  const place = own?.at || (loc && GALA_PLACE[loc]) || (person && CHAR_HOME[person]) || POOL_PLACE[pool] || 'muellerSeat';
  const cast = own?.cast || (person ? [person] : []);
  const medium = own && 'medium' in own ? own.medium : POOL_MEDIUM[pool] || null;
  return { at: place, cast, sits: own?.sits || [], react: withFeels(id, own?.react), dark: !!own?.dark, dim: !!own?.dim, blackout: !!own?.blackout, marks: own?.marks || null, walkOn: own?.walkOn || [], dress: own?.dress || null, away: own?.away || [], showOut: own?.showOut || null, inHand: own?.inHand || [], empty: own?.empty || null,
    medium, caller: elsewhere(own?.caller)[0] || null, far: elsewhere(own?.far), inset: own?.inset || null, weather: own?.weather || null, mood: own?.mood || null, own: !!own };
}
