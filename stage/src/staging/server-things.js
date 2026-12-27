import { thing } from './acts-kit.js';
import { AC_PIPE, BUBBLE, BUMP, CISCO, DRIP_AT, KEVIN_PC, KNOCK, PANEL_AT, RIG_AT } from '../art/rack-left.js';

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
// a server pulled out of the rack before him, what stands on it at y 103
export const SLEDGE = thing('sledge', 'ug', 655, 105, { depth: 123 });
export const YELLOW = { col: '#d9a520', lit: '#ffe08a' };
export const LOOSE = thing('cable', 'ug', 646, 142, YELLOW), TAPED = thing('cable', 'ug', 646, 142, { ...YELLOW, taped: true });
// the same as Müller's own mending of it, which stands on rack 1 between the scenes
export const TAPED_IT = { ...TAPED, replaces: 'path_cable_fix' };
export const HOLE = thing('openfloor', 'ug', 664, 142, { depth: 101 }), PIT = { ...HOLE, x: 668 };
export const CASE = thing('pic', 'ug', 664, 141, { p: 'toolcase', depth: 141 }), CASE_L = { ...CASE, x: 588 };
export const RETURNS = [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124, replaces: 'path_sleep_label' }), thing('sign', 'ug', 681, 92, { text: ['RÜCKSENDUNG', 'RETURN'], depth: 126 })];
export const FORT = thing('boxes', 'ug', 656, 134, { n: 6, high: 3, depth: 134, replaces: 'path_sleep_fort' });
// what is stuck beside the toolbox and to Egon's switches (srv_wlp_1, srv_egon_foehn)
export const REORDER = thing('note', 'ug', 688, 133, { col: '#f2e27a', depth: 142 });
export const NOTE_EGON = (o = {}) => thing('sign', 'ug', 669, 122, { text: ['GE-\nWARTET', 'SER-\nVICED'], col: '#b5763a', depth: 126, ...o });
export const CAB = [thing('cupboard', 'ug', 672, 134, { depth: 125, open: 4 }), thing('note', 'ug', 668, 80, { big: true, depth: 126 })];
// what the cooling unit's pipe drips into the switch below it, its end broken
// off, and the sockets the water makes for (srv_leak_1 and what comes of it)
export const DRIP = (o = {}) => thing('drip', 'ug', 700, 96, { top: 68, every: 1.5, depth: 124, ...o });
export const BROKEN = thing('acpipe', 'ug', AC_PIPE.x, AC_PIPE.y, { broken: true, depth: 124 });
// the same pipe with its drop over rack 5 (srv_falle_tape)
export const DRIP_PIPE = (o = {}) => thing('acpipe', 'ug', DRIP_AT.pipe, AC_PIPE.y, { depth: 125, ...o });
export const SOCKETS = thing('powerstrip', 'ug', 738, 129, { depth: 140 });
export const FUSES = thing('powerstrip', 'ug', 800, 126, { depth: 140 });
export const POLISHER = thing('polisher', 'ug', 632, 134, { depth: 134 }), TITAN = thing('titan', 'ug', 660, 140, { depth: 140 });
export const SPLAT = thing('puddle', 'ug', 618, 140, { w: 76, col: '120,84,40', depth: 100 });
// what has run out of the can, on the floor under Müller's chair (srv_drink_2b)
export const STICKY = (o = {}) => thing('puddle', 'og2', 700, 140, { w: 22, col: '120,220,120', depth: 100, ...o });
export const POWDER = thing('powder', 'ug', 588, 141, { w: 160, depth: 101 }), POWDER_IT = { ...POWDER, replaces: 'path_ext_trap' };
// drawn by what the slushie left, over the floor and up the rack (srv_red_2a)
export const ANTS = [thing('ants', 'ug', 654, 138, { w: 30, depth: 139, replaces: 'path_red_taste' }), thing('ants', 'ug', 658, 92, { w: 20, up: 26, depth: 124, replaces: 'path_red_taste' })];
export const COON = x => thing('raccoon', 'ug', x, 141, { walks: true, depth: 141 });
export const RAT = ({ chews, ...o } = {}) => thing('rat', 'ug', CISCO.x, CISCO.y, { depth: 141, ...(chews ? { dir: -1 } : {}), ...o });
export const RIG = thing('rig', 'ug', RIG_AT.x, RIG_AT.y, { depth: 140 }), TABLE = ug('oldtable', 654, 141, 140);
export const SPAREDESK = ({ at = 652, ...o } = {}) => thing('sparedesk', 'ug', at, 141, { depth: 139, keep: 24, ...o });
export const CABINET = ug('toolcabinet', 656, 138, 125), UPS = ug('ups', 660, 140, 140), BIGFAN = thing('bigfan', 'ug', 760, 143, { depth: 143 });
export const VENT = ug('vent', 654, 40, 78), NEST = ug('nest', 730, 66, 110);
// the picture that holds what hangs over the racks as well as the feet before them
export const UP = { x: 650, z: 1.5, y: 90 };
// the ladder under whoever has something to do up there (Müller at ^12,-30), and
// what comes down out of the grille onto the top of the rack
export const CLIMB = thing('rungs', 'ug', 646, 141, { depth: 100 });
// the same one longer, up to the grille itself (^12,-48)
export const CLIMB_UP = { ...CLIMB, high: 74, depth: 80 };
export const PILE = (o = {}) => thing('nestpile', 'ug', 670, 67, { depth: 126, replaces: 'srv_marder_ignoriert', ...o }), STRAW = (o = {}) => thing('straw', 'ug', 660, 56, { to: 12, depth: 127, ...o });

// on the racks
export const DENT = thing('dent', 'ug', KNOCK.x, KNOCK.y, { depth: 124 }), DENT2 = thing('dent', 'ug', BUMP.x, BUMP.y, { depth: 124, replaces: 'path_raccoon_fight' }), LEANING = thing('tilt', 'ug', 656, 121, { from: 3, to: 5, secs: 20, depth: 124 });
export const SMILEYDUST = thing('dustart', 'ug', 660, 90, { depth: 125, replaces: 'srv_dust_2b' }), SOOTMARK = thing('sootmark', 'ug', 656, 117, { depth: 124, bay: true });
// the rack after the fire: no lamp in it, soot, and an empty place
export const BURNT = (...more) => [thing('dead', 'ug', 656, 0, { depth: 123 }), SOOTMARK, ...more];
export const OLDNOTE = thing('note', 'ug', 664, 84, { big: true, col: '#e9dca0', depth: 124 });
export const PORT42 = thing('warnlabel', 'ug', 658, 80, { crooked: true, depth: 125 });
export const BERTA = thing('sign', 'ug', 660, 66, { text: ['BERTA', 'BERTA'], col: '#f4f4ef', paper: '#2f5fa8', depth: 127 });
export const TAPEDRIVE = ug('tapedrive', 660, 84, 125), FANRACK = thing('fanrack', 'ug', 657, 74, { depth: 125 }), FANRACK_IT = { ...FANRACK, replaces: 'path_cable_tape' };
// what security left of Bernd's desk (srv_bernd_2b)
export const BIN = thing('pic', 'og3', 183, 139, { p: 'fullbin', replaces: 'path_bernd_snitch' });
export const FIBRES = ({ near, ...o } = {}) => thing('fibres', 'ug', 660, 72, { depth: 127, ...o });
export const SPAGHETTI = ug('spaghetti', 640, 64, 126), HATCH = ug('hatch', 656, 78, 125), PHOENIX = ug('phoenix', 786, 130, 126);
// the cabinet's sign and its forms (srv_tool_desk)
export const WZ4 = thing('sign', 'ug', 602, 90, { text: ['FORMULAR WZ-4', 'FORM WZ-4'], col: '#c0392b', depth: 124 });
export const FORMS = thing('formstand', 'ug', 598, 138, { depth: 125 });
// the manual under the rack that leans, a brick of paper by now (srv_rack_slip_2b)
export const PRESSED = thing('pic', 'ug', 658, 126, { p: 'brick', depth: 125, replaces: 'path_rack_manual' });
export const ACID = thing('battery', 'ug', 662, 130), ICEACID = (o = {}) => thing('pic', 'ug', 654, 140, { p: 'acidice', depth: 140, ...o });
export const LOOSERAIL = thing('rail', 'ug', 657, 84, { depth: 125 }), COUNTDOWN = ug('countdown', 658, 80, 125);
export const OLDBOTTLE = thing('pic', 'ug', 664, 112, { p: 'oldbottle', depth: 125 });
export const PANEL = ug('patchpanel', PANEL_AT.x, PANEL_AT.y, 125), STICK = ug('stick', 658, 84, 125), TUNE = (o = {}) => thing('tune', 'ug', 660, 106, { w: 16, depth: 700, ...o }), ODDBOX = ug('oddbox', 657, 82, 125), GAMINGPC = ug('gamingpc', KEVIN_PC.x, KEVIN_PC.y, 125);
export const SWITCHES = ug('switches', 657, 74, 125), COOLER = ug('cooler', 655, 74, 125), ROUTER = ({ wiped, ...o } = {}) => thing('pic', 'ug', 662, 84, { p: wiped ? 'blankrouter' : 'router', depth: 125, ...o });

// elsewhere down there
// the server room's door, standing open into the corridor
export const LEAF = (o = {}) => thing('doorleaf', 'ug', 516, 130, { dir: -1, is: 'open', ...o });
export const SECRET = thing('secret', 'ug', 846, 126, { depth: 2 }), BUTTON = thing('bigbutton', 'ug', 712, 92, { depth: 3 }), BUTTONNOTE = thing('note', 'ug', 716, 112, { col: '#f2e27a', depth: 3 });
export const UDDER = ug('udder', BUBBLE.x, BUBBLE.y, 138), CASSETTES = ug('cassettes', 812, 78, 110);

// who is at the other end of a mail or a call
export const DESKS = { elster: { floor: 'og1', x: 672, y: 130 }, chantal: { floor: 'og1', x: 158, y: 130 }, markus: { floor: 'og1', x: 806, y: 130 }, clerk1: { floor: 'og3', x: 40, y: 130 } };
export const CHAIR = { floor: 'og5', x: 740, y: 130 };
