import { MARKS_COFFEE } from './coffee.js';
import { MARKS_SERVER } from './server.js';
import { MARKS_SIDEQUESTS } from './sidequests.js';
import { MARKS_REPUTATION } from './reputation.js';
import { MARKS_CALLS } from './calls.js';
import { MARKS_BOSSFIGHTS } from './bossfights.js';
import { MARKS_LUNCH } from './lunch.js';
import { MARK_SCENES } from './scenes.js';
import { MARK_DAYS, MARK_GALA } from './days.js';

// Every pool's trace lines in one table, by story flag (src/traces/marks.js).
// A flag belongs to one pool, so no two tables share a key; the marks bench
// holds that.
export const MARK_POOLS = { coffee: MARKS_COFFEE, server: MARKS_SERVER, sidequests: MARKS_SIDEQUESTS, reputation: MARKS_REPUTATION, calls: MARKS_CALLS, bossfights: MARKS_BOSSFIGHTS, lunch: MARKS_LUNCH };
export const MARK_LINES = Object.assign({}, ...Object.values(MARK_POOLS));
// what an opening shows while its scene is open, by the event, and what an
// answer leaves for the rest of its day, by a name of its own
export { MARK_SCENES, MARK_DAYS, MARK_GALA };
