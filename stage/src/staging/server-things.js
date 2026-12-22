import { thing } from './acts-kit.js';
import { BUBBLE, BUMP, CISCO, KEVIN_PC, PANEL_AT, RIG_AT } from '../art/rack-left.js';

// What several scripts of the server room stand around (src/staging/
// acts-racks.js and acts-racks-more.js). The rack before Müller is the one at
// x 656; `o` is when it comes, how long it stays, and what has become of it.

const ug = (k, x, y, depth) => (o = {}) => thing(k, 'ug', x, y, { ...(depth ? { depth } : {}), ...o });
const pic = (p, x, y, depth) => (o = {}) => thing('pic', 'ug', x, y, { p, depth, ...o });

// lamps on the front of the rack that stands at `x`, or thereabouts
const lamps = col => (x, o = {}) => thing('beat', 'ug', x + 2, 84, { w: 14, h: 24, hz: col ? 1.2 : 0.5, ...(col ? { col } : {}), depth: 123, ...o });
export const RED = lamps('#ff5a4a'), GREEN = lamps(null);
export const DARK6 = (o = {}) => thing('dead', 'ug', 536, 0, { n: 6, depth: 124, ...o });
export const HOT = [thing('glow', 'ug', 654, 58, { w: 32, h: 62, col: '255,90,40', a: 0.32, depth: 126 }), RED(660, { hz: 4 })];

// the floor
export const YELLOW = { col: '#d9a520', lit: '#ffe08a' };
export const LOOSE = thing('cable', 'ug', 646, 142, YELLOW), TAPED = thing('cable', 'ug', 646, 142, { ...YELLOW, taped: true });
export const HOLE = thing('openfloor', 'ug', 664, 142, { depth: 101 });
export const CASE = thing('pic', 'ug', 664, 141, { p: 'toolcase', depth: 141 }), CASE_L = { ...CASE, x: 588 };
export const FORT = thing('boxes', 'ug', 656, 134, { n: 6, high: 3, depth: 134 });
export const CAB = [thing('cupboard', 'ug', 672, 134, { depth: 125 }), thing('note', 'ug', 668, 92, { big: true, depth: 126 })];
export const FUSES = thing('powerstrip', 'ug', 800, 126, { depth: 140 });
export const POLISHER = thing('polisher', 'ug', 590, 141, { depth: 141 }), TITAN = thing('titan', 'ug', 660, 140, { depth: 140 });
export const SPLAT = thing('puddle', 'ug', 618, 140, { w: 76, col: '120,84,40', depth: 100 });
export const POWDER = thing('powder', 'ug', 628, 141, { w: 84, depth: 127 });
export const COON = x => thing('raccoon', 'ug', x, 141, { walks: true, depth: 141 });
export const RAT = ({ chews, ...o } = {}) => thing('rat', 'ug', CISCO.x, CISCO.y, { depth: 141, ...(chews ? { dir: -1 } : {}), ...o });
export const RIG = thing('rig', 'ug', RIG_AT.x, RIG_AT.y, { depth: 140 }), TABLE = ug('oldtable', 654, 141, 140);
export const SPAREDESK = ({ at = 652, ...o } = {}) => thing('sparedesk', 'ug', at, 141, { depth: 139, ...o });
export const CABINET = ug('toolcabinet', 656, 138, 125), UPS = ug('ups', 660, 140, 140), BIGFAN = thing('bigfan', 'ug', 760, 143, { depth: 143 });
export const VENT = ug('vent', 654, 40, 125), NEST = ug('nest', 730, 66, 110);

// on the racks
export const DENT = thing('dent', 'ug', BUMP.x, BUMP.y, { depth: 124 }), DENT2 = { ...DENT, replaces: 'path_raccoon_fight' }, LEANING = thing('tilt', 'ug', 656, 121, { from: 3, to: 5, secs: 20, depth: 124 });
export const SMILEYDUST = thing('dustart', 'ug', 660, 90, { depth: 125, replaces: 'srv_dust_2b' }), SOOTMARK = thing('sootmark', 'ug', 656, 117, { depth: 124 });
export const OLDNOTE = thing('note', 'ug', 664, 84, { big: true, col: '#e9dca0', depth: 124 });
export const PORT42 = thing('warnlabel', 'ug', 658, 80, { crooked: true, depth: 125 });
export const BERTA = thing('sign', 'ug', 660, 66, { text: ['BERTA', 'BERTA'], col: '#f4f4ef', paper: '#2f5fa8', depth: 127 });
export const TAPEDRIVE = ug('tapedrive', 660, 84, 125), FANRACK = thing('fanrack', 'ug', 657, 74, { depth: 125 });
export const FIBRES = ({ near, ...o } = {}) => thing('fibres', 'ug', 660, 72, { depth: 127, ...o });
export const SPAGHETTI = ug('spaghetti', 640, 64, 126), HATCH = ug('hatch', 656, 78, 125), PHOENIX = ug('phoenix', 786, 130, 126);
export const ACID = thing('battery', 'ug', 662, 130), ICEACID = (o = {}) => thing('pic', 'ug', 654, 140, { p: 'acidice', depth: 140, ...o });
export const LOOSERAIL = thing('rail', 'ug', 657, 84, { depth: 125 }), COUNTDOWN = ug('countdown', 658, 80, 125);
export const OLDBOTTLE = thing('pic', 'ug', 664, 112, { p: 'oldbottle', depth: 125 });
export const PANEL = ug('patchpanel', PANEL_AT.x, PANEL_AT.y, 125), STICK = ug('stick', 658, 84, 125), ODDBOX = ug('oddbox', 657, 82, 125), GAMINGPC = ug('gamingpc', KEVIN_PC.x, KEVIN_PC.y, 125);
export const SWITCHES = ug('switches', 657, 74, 125), COOLER = ug('cooler', 655, 74, 125), ROUTER = ({ wiped, ...o } = {}) => thing('pic', 'ug', 662, 84, { p: wiped ? 'blankrouter' : 'router', depth: 125, ...o });

// elsewhere down there
export const SECRET = thing('secret', 'ug', 846, 126, { depth: 2 }), BUTTON = thing('bigbutton', 'ug', 772, 100, { depth: 3 });
export const UDDER = ug('udder', BUBBLE.x, BUBBLE.y, 138), CASSETTES = ug('cassettes', 812, 78, 110);

// who is at the other end of a mail or a call
export const DESKS = { elster: { floor: 'og1', x: 672, y: 130 }, chantal: { floor: 'og1', x: 158, y: 130 }, markus: { floor: 'og1', x: 806, y: 130 }, clerk1: { floor: 'og3', x: 40, y: 130 } };
export const CHAIR = { floor: 'og5', x: 740, y: 130 };
