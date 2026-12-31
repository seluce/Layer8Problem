import { ACTS_BOSSFIGHTS } from './acts-bossfights.js';
import { ACTS_CALLS } from './acts-calls.js';
import { ACTS_CHATS } from './acts-chats.js';
import { ACTS_AUDIT } from './acts-audit.js';
import { ACTS_CUTS } from './acts-cuts.js';
import { ACTS_MOVE } from './acts-move.js';
import { ACTS_VISIT } from './acts-visit.js';
import { ACTS_COFFEE } from './acts-coffee.js';
import { ACTS_ERRANDS } from './acts-errands.js';
import { ACTS_ERRANDS_MORE } from './acts-errands-more.js';
import { ACTS_LESSON } from './acts-lesson.js';
import { ACTS_LUNCH } from './acts-lunch.js';
import { ACTS_MEETINGS } from './acts-meetings.js';
import { ACTS_EXCUSES } from './acts-excuses.js';
import { ACTS_FAVOURS } from './acts-favours.js';
import { ACTS_KITCHEN } from './acts-kitchen.js';
import { ACTS_RACKS } from './acts-racks.js';
import { ACTS_RACKS_MORE } from './acts-racks-more.js';
import { ACTS_REPUTATION } from './acts-reputation.js';
import { ACTS_REST } from './acts-rest.js';
import { ACTS_PARTY } from './acts-party.js';
import { ACTS_PHONE } from './acts-phone.js';
import { ACTS_SERVER } from './acts-server.js';
import { ACTS_SIDEQUESTS } from './acts-sidequests.js';
import { ACTS_STORIES } from './acts-stories.js';
import { ACTS_TALK } from './acts-talk.js';

// What happens in a scene while the player reads it, event by event: what
// the text says somebody does, they do (sim/acts.js plays it). Every line was
// written from its event's German text, the opening and each answer, as the
// staging tables were. An event without a line still lives: whoever stands
// together talks in turns, whoever is alone looks about.
//
// A line, and each answer in its `after` (by the option's place in `opts`,
// or a result's name), may carry:
//   play    who does what, step by step (the words are in sim/acts.js)
//   people  somebody of the house who is not in the scene's cast comes into
//           it: { floor, x, y, dir, pose } by their id
//   extras  somebody brought in for this scene alone: { look, floor, x, y,
//           dir, pose, prop }; `talks` has them join the conversation,
//           `rings` makes them the one on the other end of the line; they,
//           and who `owns` a desk, have it to themselves meanwhile
//   things  what stands, drives or burns there (art/site.js, art/effects.js),
//           `late` seconds in and for `lasts`; an answer's replace the opening's
//   shots   the picture goes there for `secs`, `at` seconds from now, and back
//   line    what the corner of the picture shows meanwhile; `empty` leaves out
//           whoever is not of the scene
//   view    { x, z, y }: more of the room than the people in it need
//   blackout the IT floor without power until the player goes on, or, false,
//           the lights are back; { at }, the power goes that many seconds on
//   shake   how hard the ground shakes, from 0
//   silent  nobody here makes conversation
//   dress   how the washroom stands from now on (sim/places.js SET_DRESS)
//   dressed the same, but `[second, dress]` for each change on the way
//   enters  who comes into it on foot and settles an open account
//           (acts-favours.js PEACE), and where they stop (`stands`)
//   dark    the gala's power: true, or, false, it is back. Elsewhere a number,
//           how dark its floor gets (0.35 is a mood, 0 the light again), or
//           { floor: [at, secs, how] }, the lamps there out for a while
const TABLES = [ACTS_BOSSFIGHTS, ACTS_CALLS, ACTS_CHATS, ACTS_COFFEE, ACTS_ERRANDS, ACTS_ERRANDS_MORE, ACTS_EXCUSES, ACTS_FAVOURS, ACTS_KITCHEN, ACTS_LESSON, ACTS_LUNCH, ACTS_MEETINGS, ACTS_PARTY, ACTS_PHONE, ACTS_RACKS, ACTS_RACKS_MORE, ACTS_REPUTATION, ACTS_SERVER, ACTS_SIDEQUESTS, ACTS_STORIES, ACTS_VISIT, ACTS_AUDIT, ACTS_MOVE, ACTS_CUTS, ACTS_TALK, ACTS_REST];
export const STAGE_ACTS = {};
// a row that stands in two of them is one script, its answers from both
for (const rows of TABLES) for (const [id, row] of Object.entries(rows)) { const had = STAGE_ACTS[id]; STAGE_ACTS[id] = had ? { ...had, ...row, ...(had.nodes || row.nodes ? { nodes: { ...had.nodes, ...row.nodes } } : {}), after: { ...had.after, ...row.after } } : row; }
