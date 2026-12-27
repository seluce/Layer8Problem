import { thing } from './acts-kit.js';
import { GATE_AT } from '../art/ground-left.js';

// What the sidequests' scripts (src/staging/acts-errands*.js) share: the
// things that stand in more than one scene, at the place they stand.

/** A picture of art/pics.js, in the long form. */
export const pic = (p, floor, x, y, o = {}) => thing('pic', floor, x, y, { p, ...o });
/** What a phone or a laptop shows, close up beside Müller's desk: between it
 *  and Kevin's, the one stretch of the picture that nothing of the game covers. */
export const ZOOM_AT = { x: 607, y: 122 };
export const ZOOM = (s, o = {}) => thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { s, zoom: true, depth: 700, ...o });
/** The thermostat of the server room, on the cooling unit over its two dials,
 *  where the tape stays (traces/lines/sidequests.js path_temp_tape); `warm`,
 *  `taped`, `untaped` and `cools` are the second each begins. */
export const THERMO = (o = {}) => thing('thermostat', 'ug', 734, 105, { depth: 3, ...o });
/** Bello, the office dog: `does` sit, lie, run or pee. */
export const BELLO = (x, y, o = {}) => thing('bello', 'og2', x, y, { depth: y + 1, ...o });
/** Müller under his own desk: he sits at UNDER_DESK, and its top goes over his head. */
export const UNDER_DESK = '@713,141', OVERDESK = thing('overdesk', 'og2', 690, 132, { depth: 142 });
/** The same desk as it stands on any day, whatever a decision has made of it. */
export const LOWDESK = (shows, o = {}) => HIGHDESK({ upTo: 0, shows, ...o });
/** The sit-stand desk at east2, stuck at the top (`upTo` moves it). */
export const HIGHDESK = (o = {}) => thing('risingdesk', 'og3', 638, 132, { upTo: 30, secs: 0.01, replaces: 'sitStandDesk', depth: 133, ...o });
/** The laptop on top of it, out of reach. */
export const HIGHLAPTOP = (o = {}) => pic('laptop', 'og3', 662, 87, { depth: 134, ...o });
/** The canteen's new gate, which wants a smile. */
export const GATE = (o = {}) => thing('smilegate', 'eg', GATE_AT.x, GATE_AT.y, { depth: 139, ...o });
/** The Smart-Shredder 4000 by the old copier. */
export const SHREDDER = (o = {}) => thing('smartshredder', 'og3', 734, 124, { depth: 125, ...o });
/** What it has spat out. */
// Egon's site heater in the hall, in the place of the one that stays there after
export const HEATER = (o = {}) => thing('siteheater', 'eg', 462, 139, { depth: 139, replaces: 'path_door_egon', ...o });
// the way through to the shelves of the accounts, with a door in it: the store's
export const STOREDOOR = (o = {}) => thing('doorleaf', 'og1', 781, 147, { dir: -1, foot: 147, depth: 139, ...o });
export const DRIFT = thing('snippets', 'og3', 712, 140, { w: 44, n: 14, inks: ['#f4f4ef', '#dfe3e8', '#c9cfd6'], depth: 141 });
/** The printer that prints black, and its pages on the floor. */
export const BLACKPAGES = [thing('sheets', 'og2', 404, 124, { dir: 1, black: true, floorY: 140, depth: 126 })];
/** The boss's new massage chair; `on`, it shakes. */
export const MASSAGE = (x, y, o = {}) => thing('massage', 'og5', x, y, { depth: y + 1, ...o });
// Müller's Corsa in the boss's way, in its own blue
export const CORSA = (o = {}) => thing('car', 'eg', 680, 166, { col: '#4f81bd', depth: 166, ...o });
/** B-OSS 1, across two places: instead of the one a decision left standing
 *  there, and of Müller's car, whose place it has. */
export const SUV = (x, o = {}) => thing('suv', 'eg', x, 150, { depth: 150, replaces: 'muellerCar', ...o });
/** The archive shelf, held to the heating pipe with cable ties. */
export const TIEDSHELF = thing('tiedshelf', 'ug', 826, 124, { depth: 123 });
/** The hole drilled into the fire wall behind it. */
export const BOREHOLE = thing('borehole', 'ug', 846, 92, { depth: 1 });
/** Black powder on the floor, for `crumbs` (its `cols`). */
export const TONER = ['#14161b', '#2a2d33', '#3a3f48'];
/** The box marked „free to take“ in the corridor. */
export const FREEBOX = (o = {}) => thing('freebox', 'og2', 460, 141, { depth: 142, ...o });
/** An inflatable flamingo from Crazy Harry's; `small`, `grows`. */
export const FLAMINGO = (x, y, o = {}) => thing('flamingo', 'og2', x, y, { depth: y + 1, ...o });
/** The top drawer of the desk nobody sits at, a crack open; `took` 'tape' or
 *  'stick' `at` that second, `shut` from another on. */
export const DRAWER = (o = {}) => thing('deskdrawer', 'og3', 214, 132, { depth: 133, ...o });
/** The new copier, still in its box, man-high. */
export const BIGBOX = thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123 });
/** A live trap in the yard. */
export const TRAP = x => thing('trap', 'eg', x, 150, { depth: 151 });
