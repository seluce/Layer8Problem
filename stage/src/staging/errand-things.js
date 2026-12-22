import { thing } from './acts-kit.js';
import { GATE_AT } from '../art/ground-left.js';

// What the sidequests' scripts (src/staging/acts-errands*.js) share: the
// things that stand in more than one scene, at the place they stand.

/** A picture of art/pics.js, in the long form. */
export const pic = (p, floor, x, y, o = {}) => thing('pic', floor, x, y, { p, ...o });
/** What a phone or a laptop shows, close up beside Müller's desk. */
export const ZOOM = (s, o = {}) => thing('slide', 'og2', 636, 96, { s, zoom: true, depth: 700, ...o });
/** The thermostat of the server room's anteroom; `warm`, `taped`, `untaped`
 *  and `cools` are the second each begins. */
export const THERMO = (o = {}) => thing('thermostat', 'ug', 706, 104, { depth: 3, ...o });
/** Bello, the office dog: `does` sit, lie, run or pee. */
export const BELLO = (x, y, o = {}) => thing('bello', 'og2', x, y, { depth: y + 1, ...o });
/** The sit-stand desk at east2, stuck at the top (`upTo` moves it). */
export const HIGHDESK = (o = {}) => thing('risingdesk', 'og3', 638, 132, { upTo: 30, secs: 0.01, replaces: 'sitStandDesk', depth: 133, ...o });
/** The laptop on top of it, out of reach. */
export const HIGHLAPTOP = (o = {}) => pic('laptop', 'og3', 662, 87, { depth: 134, ...o });
/** The canteen's new gate, which wants a smile. */
export const GATE = (o = {}) => thing('smilegate', 'eg', GATE_AT.x, GATE_AT.y, { depth: 139, ...o });
/** The Smart-Shredder 4000 by the old copier. */
export const SHREDDER = (o = {}) => thing('smartshredder', 'og3', 734, 124, { depth: 125, ...o });
/** What it has spat out. */
export const DRIFT = thing('snippets', 'og3', 712, 140, { w: 44, n: 14, inks: ['#f4f4ef', '#dfe3e8', '#c9cfd6'], depth: 141 });
/** The printer that prints black, and its pages on the floor. */
export const BLACKPAGES = [thing('sheets', 'og2', 404, 124, { dir: 1, black: true, floorY: 140, depth: 126 })];
/** The boss's new massage chair; `on`, it shakes. */
export const MASSAGE = (x, y, o = {}) => thing('massage', 'og5', x, y, { depth: y + 1, ...o });
/** B-OSS 1, across two places. */
export const SUV = (x, o = {}) => thing('suv', 'eg', x, 150, { depth: 150, ...o });
/** The archive shelf, held to the heating pipe with cable ties. */
export const TIEDSHELF = thing('tiedshelf', 'ug', 826, 124, { depth: 123 });
/** The hole drilled into the fire wall behind it. */
export const BOREHOLE = thing('borehole', 'ug', 846, 92, { depth: 1 });
/** The box marked „free to take“ in the corridor. */
export const FREEBOX = [thing('boxes', 'og2', 456, 141, { n: 1, high: 1, depth: 141 }), thing('cablepile', 'og2', 460, 125, { w: 14, depth: 142 }), thing('sign', 'og2', 467, 136, { text: ['ZU VERSCHENKEN', 'FREE TO TAKE'], paper: '#f4f4ef', col: '#23262d', depth: 143 })];
/** An inflatable flamingo from Crazy Harry's; `small`, `grows`. */
export const FLAMINGO = (x, y, o = {}) => thing('flamingo', 'og2', x, y, { depth: y + 1, ...o });
/** The new copier, still in its box, man-high. */
export const BIGBOX = thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123 });
/** Chantal's mindfulness corner: the armchair, the sign, the candle. */
export const MINDCORNER = [thing('seat', 'og3', 372, 132, { dir: 1, depth: 131 }), thing('sign', 'og3', 384, 100, { text: ['ACHTSAMKEITS-ECKE', 'MINDFULNESS CORNER'], col: '#7a4fa8', depth: 1 }), 'candle@og3:356,132,133'];
/** A live trap in the yard. */
export const TRAP = x => thing('trap', 'eg', x, 150, { depth: 151 });
