import { ACTS_BOSSFIGHTS } from './acts-bossfights.js';
import { ACTS_CALLS } from './acts-calls.js';
import { ACTS_COFFEE } from './acts-coffee.js';
import { ACTS_LESSON } from './acts-lesson.js';
import { ACTS_SERVER } from './acts-server.js';
import { ACTS_SIDEQUESTS } from './acts-sidequests.js';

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
//   line    what the corner of the picture shows meanwhile
//   view    { x, z, y }: more of the room than the people in it need
//   blackout the IT floor without power until the player goes on, or, false,
//           the lights are back
//   shake   how hard the ground shakes, from 0
//   silent  nobody here makes conversation
export const STAGE_ACTS = { ...ACTS_BOSSFIGHTS, ...ACTS_CALLS, ...ACTS_COFFEE, ...ACTS_LESSON, ...ACTS_SERVER, ...ACTS_SIDEQUESTS };
