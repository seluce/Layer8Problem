import { DESK, DOWN, EVACUATED, alarmAt, both, downWith, goes, onEg, onIt, onOg1, onUg, rings, ringsAt, roomLight, runTo, thing, toRouter } from './acts-kit.js';
import { ARCHIVE_LOCK, ARCHIVE_PANE, LOANER } from '../art/basement-left.js';
import { BURST, COOLANT, NEON, STAIN, TILE, VALVE } from '../art/rack-left.js';
import { TONER, TONER_PRINTS } from '../art/ground-left.js';
import { HEATERS, HEATER_Y, PASSWORD_NOTE, PRINT_RUN, ROUTERS, WALL_HOLE } from '../art/third-left.js';
import { MEET_ARM } from '../art/first-left.js';
import { WRECK } from '../art/it-left.js';
import { MEETING_SEATS } from '../sim/places.js';

// The calls, all 175 of them, each written from its German text. Whoever of
// the stage's people rings has a place of their own (staging/calls.js); the
// users of the house, who were nothing but a voice, have a face and a desk
// here (art/voices.js), and the corner of the picture shows what they say
// they are doing. Where the answer has Müller go there, he gets up and the
// picture goes with him. Whoever rings from outside the house - hotlines,
// the grandmother, the auditor, the boss in his tunnel - stays a voice, and
// the scene is his: his face, his hands, his monitor (displays.js).

// ---------- his end ----------
const sigh = downWith(['emote', '...', 2.4]), cross = downWith(['emote', 'anger', 2.4], ['gest', 'cross', 1.6]), sweats = downWith(['emote', 'sweat', 2.8]), oops = downWith(['emote', '!', 2], ['wait', 1.4], ['emote', 'sweat', 2.4]);
const pleased = [['pose', 'idle'], ['emote', 'note', 2.4], ['wait', 1], ['pose', 'lean'], ['wait', 5], ['pose', 'type']], works = [['pose', 'idle'], ['wait', 0.7], ['pose', 'type'], ['wait', 6], ['emote', 'idea', 2]], guilty = downWith(['emote', 'sad', 3], ['wait', 1]);
/** The handset as far from the ear as the arm goes, for `s` seconds. */
const earful = (s = 3) => [['gest', 'callaway', s], ['emote', 'sweat', 2.2], ['wait', s], ['wait', 0.4]];
/** He talks and talks, the cord round his finger and then a hand at his brow,
 *  and puts the handset down in the end. */
const explains = (n, ...end) => [...Array.from({ length: n }, (_, i) => [...(i % 2 ? [['gest', 'callcord', 3]] : []), ['say', 2.4], ...(i && i % 2 === 0 ? [['gest', 'callbrow', 1.2]] : []), ['wait', 1.2]]).flat(), ...(end.length ? end : sigh)];
/** Seen to with the handset between ear and shoulder, both hands on the keys. */
const onTheKeys = (secs, ...then) => [['gest', 'callclamp', secs], ['wait', 1.4], ...then];
/** A ticket, a note: he writes it down with the handset back on the hook. */
const notes = [['pose', 'idle'], ['wait', 0.6], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'type', null]];
const headphones = [['pose', 'idle'], ['gest', 'show', 1.2, 'headphones'], ['wait', 1.2], ['wear', 'headphones'], ['pose', 'lean']];

// ---------- the other end ----------
const slams = [['pose', 'idle'], ['emote', 'anger', 2.8], ['gest', 'yell', 1.2], ['wait', 1.8], ['pose', 'cross'], ['wait', 4], ['pose', 'type']], glad = [['emote', 'heart', 2.6], ['say', 1.6], ...DOWN], cries = [['emote', 'sad', 3], ['wait', 1.6], ['pose', 'idle'], ['wait', 3.4], ['emote', 'sad', 3]];
const alarmed = [['emote', '!', 2], ['say', 2.6], ['emote', 'sweat', 2.6]], angry = [['emote', 'anger', 2.6], ['say', 2.8]], puzzled = [['emote', '?', 2.4], ['say', 2.6]];
/** Whoever sat there gets up to make room, and watches. */
const stepsAside = (x, y = 141, ...then) => [['pose', 'idle'], ['stand'], ['to', x, y], ['face', -1], ['wait', 2], ...then];
const watches = [['pose', 'idle'], ['wait', 3], ['gest', 'shrug', 1.4], ['wait', 3], ['emote', 'heart', 2.4]];

// ---------- where he goes ----------
const toOpen = (steps, o) => goes('og3', 170, 140, steps, { cx: 198, ...o }), toEast = (steps, o) => goes('og3', 614, 140, steps, { cx: 640, ...o });
/** To the computer beside the third desk of the open plan, and down to it. */
const CASE = (o = {}) => thing('phoenix', 'og3', 165, 140, { clean: true, depth: 140, ...o }), OPEN3 = { ...DESK.open3, people: 1, empty: true };
const toCase = (steps, o) => goes('og3', 153, 142, [['face', 1], ['crouch'], ...steps], { cx: 182, line: OPEN3, ...o });
const toDesk = (at, steps, o) => goes('og1', { elster: 640, markus: 786, chantal: 126 }[at], 140, steps, { cx: { elster: 664, markus: 812, chantal: 152 }[at], ...o });
const toGabi = (steps, o) => goes('eg', 392, 150, steps, { cx: 414, ...o }), toEgon = (x, steps, o) => goes('ug', x, 138, steps, { cx: x + 14, ...o });
/** Frau Elster's marble cake set down on a stool between the racks, after
 *  `late` seconds or until `lasts`. */
const CAKE_DOWN = (o = {}) => [thing('pic', 'ug', 597, 127, { p: 'stool', depth: 121 }), thing('pic', 'ug', 599, 110, { p: 'loaf', depth: 122, ...o })];
/** The red line of the store's scanner across Wuttke's desk, at these seconds. */
const SCANS = (...at) => at.map(late => thing('scanray', 'og3', 209, 108, { depth: 142, late, lasts: 0.9 }));
/** The laptop of Kevin's mother, put down on a stool at the reception. */
const MAMAS_LAPTOP = [thing('pic', 'eg', 470, 150, { p: 'stool', depth: 150 }), thing('pic', 'eg', 471, 133, { p: 'laptop', depth: 150.2 })];
/** The goods in the store, and its computer on a box, updating. */
const STORE = (o = {}) => [thing('boxes', 'ug', 782, 139, { n: 3, high: 3 }), thing('boxes', 'ug', 808, 140, { n: 1, high: 1 }), thing('storepc', 'ug', 808, 123, { depth: 141, ...o })];
/** Frau Plomp's computer at the end of her desk, its drive under tape. */
const PLOMPS = (o = {}) => thing('pic', 'og3', 241, 131, { p: 'tapedcase', depth: 134, ...o });
/** The old copier's lamp under its lid, while a page is read. */
const SCAN_LIGHT = thing('glow', 'og3', 701, 95, { w: 30, h: 6, col: '60,255,130', a: 1.4, depth: 130 });
/** The training room's projector on its trolley, and after `late` seconds its
 *  light and the slide on the board. */
const BEAMER = thing('pic', 'og4', 592, 131, { p: 'beamer', depth: 131 });
const BEAMS = late => [thing('slide', 'og4', 565, 97, { s: 'falls', depth: 2, late }), thing('glow', 'og4', 588, 107, { w: 5, h: 5, col: '255,240,170', a: 1, steady: true, depth: 132, late })];
/** Four on the meeting room's four chairs, `g1` to `g4`. */
const roundAt = (floor, looks) => Object.fromEntries(looks.map((look, i) => { const [x, y, dir] = MEETING_SEATS[i]; return [`g${i + 1}`, { look, floor, x, y, dir, sit: true }]; }));
/** Kevin sits two desks away: he walks over, and Kevin makes room. */
const atKevins = (steps, kevin = [], o = {}) => ({ silent: true, play: { mueller: [['pose', 'idle'], ['wait', 0.5], ['stand'], ['to', 588, 139], ['to', 600, 131], ['face', 1], ['sit'], ...steps], kevin: [['pose', 'idle'], ['wait', 0.8], ['stand'], ['to', 574, 138], ['face', 1], ...kevin] }, view: { x: 618, z: 2.1, y: 110 }, ...o });
const PRINTER = (led, o = {}) => thing('printer', 'eg', 388, 121, { led, depth: 142.1, ...o });
/** Two grey boxes alike in front of the counter: the big printer, and the
 *  shredder with its paper all over the floor. */
const GREYBOXES = [thing('pic', 'eg', 340, 139, { p: 'greyprinter', depth: 140 }), thing('pic', 'eg', 363, 139, { p: 'greyshredder', depth: 140 }), thing('snippets', 'eg', 350, 149, { w: 42 })];
// the toner come down over the counter and the floor (call_sekretary_2b)
const TONED = (o = {}) => thing('toner', 'eg', TONER.x, TONER.y, { ...TONER, depth: 134, ...o });
/** Purchasing's routers in tinfoil (art/third-left.js): Herr Aluhut's, and the
 *  two his colleagues wrapped after him. */
const FOILS = ROUTERS.map(r => thing('foil', 'og3', r.x, r.y, { depth: 134, w: r.w, h: r.h }));
/** The same three, each out of its foil from that second on. */
const UNWRAPPED = (...at) => FOILS.flatMap((f, i) => [{ ...f, ...(i ? {} : { replaces: 'path_aluhut_folie' }), lasts: at[i] }, thing('pic', 'og3', f.x + 1, f.y - 1, { p: 'router', depth: 134, late: at[i] })]);
/** Kevin at his own desk, where the answer has him in it and the opening has
 *  not: he may be anywhere in the house. */
const KEVIN = { kevin: { floor: 'og2', x: 600, y: 130, dir: 1, sit: true, pose: 'type' } };
/** The window over the third desk of the open plan, its leaf out. */
const OPENPANE = (o = {}) => thing('casement', 'og3', 212, 92, { depth: 3, ...o });
/** The button nobody is to touch, on the racks beside Kevin, and the red it goes
 *  off with `at` seconds on. */
const REDBUTTON = [thing('bigbutton', 'ug', 648, 91, { depth: 125 }), thing('sign', 'ug', 681, 107, { text: 'DO NOT\nTOUCH', depth: 125 })], FLASHED = at => thing('glow', 'ug', 600, 18, { w: 110, h: 172, col: '255,60,40', a: 0.22, depth: 900, late: at });
/** Two racks' worth of extinguishing gas, for as long as it is read. */
const GAS = [roomLight('225,238,245', 0.34, { steady: true }), ...[[594, 0], [650, 0.5], [610, 3], [700, 4.5], [580, 7], [660, 9]].map(([x, late]) => thing('cloud', 'ug', x, 132, { r: 46, lasts: 7, late, col: '#e6eef4', depth: 150 }))];

export const ACTS_CALLS = {
  // a black screen, and the plug; or the cable, and something burns
  call_meyer_1: { ...rings('meyer', 'open3', [...alarmed, ['say', 1.6]]), nodes: {
    ask_on: { play: { caller: [['emote', 'anger', 2.2], ['say', 2], ['emote', '!', 1.8], ['pose', 'idle'], ['stand'], ['to', 212, 138], ['face', 1], ['crouch'], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'idle', null], ['stand'], ['home'], ['emote', 'sweat', 2.2], ['say', 1.4]] } },
    check_cable: { line: { ...OPEN3, y: 141 }, things: [thing('stink', 'og3', 234, 132, { w: 24, col: '236,240,244', late: 4.6, depth: 150 })], play: { caller: [['say', 1.4], ['pose', 'idle'], ['stand'], ['to', 198, 146], ['face', 1], ['crawl'], ['glide', 22], ['wait', 0.8], ['emote', 'anger', 2.4], ['say', 1], ['wait', 1.8], ['emote', '?', 2.2], ['say', 1.6]] } }
  }, after: {
    res_solved: both([['emote', '...', 1.6], ...DOWN], sigh),
    res_fire: both([['emote', '!', 2], ['pose', 'idle'], ['stand'], ['speed', 46], ['to', 178, 139], ['face', 1], ['pose', 'yell'], ['say', 2], ['pose', 'shiver']], oops, { holds: 8, things: [thing('zap', 'og3', 222, 120, { depth: 134, lasts: 3 }), thing('smoulder', 'og3', 222, 120, { much: 0.4 }), thing('fire', 'og3', 214, 130, { w: 16, h: 9, depth: 134, late: 1 })] })
  } },
  call_meyer_2: { play: { egon: [...angry, ['gest', 'shrug', 1.6]] }, after: {
    truth: both(null, downWith(['emote', 'note', 2]), { holds: 8, line: { floor: 'og3', x: 190, y: 132 }, extras: { meyer: { look: 'meyer', ...DESK.open3, sit: true, owns: true }, talks: { look: 'egon', floor: 'og3', x: 250, y: 140, dir: -1, prop: 'box' } }, play: { egon: [['pose', 'idle'], ['hide']], talks: [['wait', 1.2], ['to', 222, 140], ['pose', 'point', null], ['say', 5], ['gest', 'show', 1.4], ['say', 5]], meyer: [['emote', 'sweat', 2.6], ['wait', 4], ['emote', '...', 2.6]] } }),
    lie: both(null, [['pose', 'idle'], ['emote', 'sweat', 2], ['wait', 2.4], ['pose', 'show', 'chocolate'], ['wait', 3], ['pose', 'type', null]], { holds: 7, play: { egon: [['emote', 'anger', 2.4], ['pose', 'write', 'clipboard'], ['wait', 5], ['pose', 'idle', 'clipboard']] } })
  } },
  call_kevin: { play: { kevin: [['emote', 'sweat', 2.6], ['say', 2.8], ['emote', '?', 2]] }, after: {
    0: both(null, [['pose', 'yell'], ['emote', 'anger', 2.6], ['say', 3], ['pose', 'idle'], ['wait', 1], ['pose', 'type']], { play: { kevin: [['emote', '!', 1.6], ['wait', 1.8], ...cries] } }),
    1: both(null, [['pose', 'point'], ['say', 2.4], ...sigh], { play: { kevin: [['emote', 'sad', 2.6], ['pose', 'idle'], ['wait', 2], ['pose', 'type'], ['wait', 4], ['emote', 'sweat', 2.4]] } }),
    2: atKevins([['pose', 'type'], ['emote', '...', 3], ['wait', 7], ['emote', 'sweat', 2]], [['wait', 6], ['emote', '?', 2], ['say', 2.2]])
  } },
  // the boss at the airport: a voice, and a loud one
  call_ceo: { play: { mueller: earful(3.4) }, after: {
    0: both(null, [['say', 2.4], ['emote', 'sweat', 2], ['wait', 2], ...pleased]),
    1: both(null, [['pose', 'push', 'ball'], ['wait', 4], ['say', 0.6], ['wait', 4], ['say', 0.6], ['wait', 4], ['pose', 'idle', null], ['emote', 'note', 2], ['wait', 1], ['pose', 'type']]),
    2: both(null, [...earful(5), ['emote', '...', 2], ['wait', 2], ...sigh])
  } },
  call_markus: { play: { markus: [...angry, ['emote', 'anger', 2.6], ['say', 3]], mueller: earful() }, after: {
    0: goes('og1', 856, 138, [['face', 1], ['pose', 'push', 'tape'], ['wait', 4], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]], { cx: 846, line: { floor: 'og1', x: 846, y: 132, w: 104, empty: true }, play: { markus: [['pose', 'idle'], ['stand'], ['to', 830, 143], ['face', 1], ['pose', 'cross'], ['wait', 5], ['emote', '...', 2]] } }),
    1: both(null, sigh, { line: { floor: 'og1', x: 846, y: 132, w: 104, empty: true }, play: { markus: [['pose', 'idle'], ['stand'], ['to', 854, 137], ['face', 1], ['pose', 'reach'], ['wait', 2], ['pose', 'show', 'paper'], ['wait', 1.6], ['face', -1], ['emote', 'anger', 2.4], ['pose', 'point', null], ['say', 2]] } }),
    2: both(null, [['say', 2], ['wait', 2], ...cross], { play: { markus: [['wait', 2], ['emote', '?', 1.6], ['wait', 1.6], ...slams] } })
  } },
  // the reception's printer, dying
  call_sekretary_1: { things: [PRINTER('#ff6b5a', { shakes: true }), thing('smoulder', 'eg', 398, 108, { much: 0.1 })], play: { gabi: [['pose', 'yell'], ['emote', 'anger', 2.6], ['say', 2.8], ['pose', 'call'], ['say', 2]], mueller: earful() }, after: {
    0: both(null, explains(3), { play: { gabi: [['emote', '...', 2.4], ['wait', 4], ['emote', 'anger', 2.6], ['pose', 'cross']] } }),
    1: toGabi([['pose', 'show', 'donut'], ['wait', 1.8], ['pose', 'idle', null]], { hand: 'donut', play: { gabi: [['pose', 'idle'], ['emote', 'anger', 2], ['wait', 5.6], ['pose', 'drink', 'donut'], ['wait', 4], ['pose', 'idle', null], ['emote', 'heart', 2.4]] } }),
    // beside the counter's end, where the printer stands
    2: goes('eg', 376, 132, [['face', 1], ['pose', 'tinker'], ['wait', 3], ['pose', 'show', 'clip'], ['wait', 1.4], ['pose', 'show', 'candy'], ['wait', 1.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.6], ['wait', 1.6], ['emote', '?', 2]], { cx: 404, play: { gabi: [['pose', 'cross'], ['wait', 7], ['emote', '...', 2]] }, things: [PRINTER('#ff6b5a', { shakes: true, lasts: 5 }), PRINTER('#ff6b5a', { late: 5, blinks: true })] })
  } },
  call_sekretary_2a: { things: [PRINTER('#ff4a3d', { blinks: true })], play: { mueller: [['wait', 1], ['to', 376, 133], ['face', 1], ['pose', 'inspect'], ['wait', 1.8], ['emote', '!', 1.4], ['wait', 1.2], ['pose', 'look', 'paper'], ['emote', '?', 2.4], ['wait', 3], ['pose', 'idle', null]], gabi: [['pose', 'cross'], ['wait', 3], ['gest', 'shrug', 1.4]] }, after: {
    0: { play: { mueller: [['to', 376, 133], ['face', 1], ['pose', 'push', 'clip'], ['wait', 2], ['pose', 'push', 'tape'], ['wait', 2], ['pose', 'reach', 'clip'], ['wait', 3], ['emote', '...', 2]], gabi: [['wait', 2], ['emote', '?', 2.4], ['say', 2], ['gest', 'shrug', 1.6]] } },
    1: { things: [PRINTER('#ff4a3d', { blinks: true, lasts: 2.6 }), PRINTER('#5dff8a', { late: 2.6, feeds: true }), thing('sheets', 'eg', 392, 112, { late: 3, dir: -1, floorY: 152, depth: 160 })], play: { mueller: [['to', 376, 133], ['face', 1], ['pose', 'push', 'cable'], ['wait', 2.4], ['pose', 'cheer', null], ['wait', 1.6], ['pose', 'idle']], gabi: [['wait', 3], ['emote', '!', 1.6], ['wait', 1.6], ['emote', 'heart', 2.6], ['gest', 'cheer', 1.6]] } },
    // through the house after Chantal, and back
    2: { people: { chantal: { floor: 'og1', x: 152, y: 136, dir: -1 } }, extras: { me: onOg1('mueller', 60, 140, { speed: 60 }) }, shots: [{ floor: 'og1', x: 140, y: 112, z: 2, at: 1.6, secs: 5 }], things: [PRINTER(null, { late: 6 }), PRINTER('#ff4a3d', { blinks: true, lasts: 6 })],
      play: { mueller: [['speed', 70], ['to', 330, 150], ['hide'], ['wait', 6], ['show'], ['speed', 46], ['to', 376, 142], ['face', 1], ['emote', '...', 2.4]], me: [['wait', 1.2], ['to', 128, 138], ['pose', 'yell'], ['emote', 'anger', 2], ['say', 2]], chantal: [['wait', 3], ['emote', 'anger', 2.4], ['pose', 'show', 'cable'], ['say', 2]], gabi: [['wait', 8], ['pose', 'show', 'cable'], ['gest', 'shrug', 1.6], ['say', 1.6]] } }
  } },
  call_sekretary_2b: { things: [PRINTER(null), thing('cloud', 'eg', 408, 132, { r: 34, late: 2.2, lasts: 6, col: '#23262d', depth: 160 }), TONED({ late: 3.4 })], play: { gabi: [['emote', 'anger', 2], ['pose', 'push', 'toner'], ['wait', 1.2], ['go', 3], ['go', -3], ['wait', 1.4], ['pose', 'idle', null], ['wear', 'soot'], ['emote', '!', 2]], mueller: [['wear', 'clean'], ['wait', 2.8], ['wear', 'soot'], ['emote', '...', 2.4]] }, after: {
    0: { things: [PRINTER(null), TONED({ lasts: 4 }), TONED({ smeared: true, late: 4 })], play: { mueller: [['pose', 'wash', 'paper'], ['wait', 3], ['go', -12], ['pose', 'wash', 'paper'], ['wait', 3], ['home'], ['again']], gabi: [['pose', 'wash', 'paper'], ['wait', 5], ['emote', 'note', 2], ['wait', 4], ['again']] } },
    1: { things: [PRINTER(null), TONED()], extras: { guard: onEg('security', 500, 150, { dir: -1, speed: 40 }) }, play: { gabi: [...cries, ['pose', 'yell'], ['emote', 'anger', 2]], guard: [['wait', 1.6], ['to', 446, 150], ['pose', 'point'], ['say', 1.6], ['pose', 'idle'], ['wait', 0.6], ['to', 530, 150]], mueller: [['wait', 6], ['speed', 36], ['to', 514, 154], ['emote', 'sad', 2]] } },
    2: { things: [PRINTER(null), TONED(), thing('tracks', 'eg', TONER_PRINTS.x, TONER_PRINTS.y, { ...TONER_PRINTS, col: 'rgba(14,15,19,0.75)', late: 1.6, depth: 134 })], play: { mueller: [['emote', 'sweat', 2], ['speed', 70], ['to', 258, 150], ['hide']], gabi: [['pose', 'yell', 'toner'], ['wait', 0.8], ['pose', 'yell', null], ['say', 2], ['emote', 'anger', 2.4]] } }
  } },
  // neon green, from the ceiling
  call_egon: { line: { floor: 'ug', x: 704, y: 132, w: 100 }, things: [thing('drip', 'ug', 716, 136, { col: '#6dff4a', every: 0.9 }), thing('puddle', 'ug', 716, 137, { w: 26, col: '110,255,74', grows: 12 })], play: { egon: [['pose', 'call'], ['emote', '?', 2.4], ['say', 2.6]] }, after: {
    0: both(null, oops, { things: [thing('drip', 'ug', NEON.drip.x, NEON.drip.y, { col: NEON.col, every: 0.4 }), thing('puddle', 'ug', NEON.puddle.x, NEON.puddle.y, { w: NEON.puddle.w, col: NEON.pool, grows: 6 }), thing('zap', 'ug', 706, 100, { depth: 124, late: 1.6, lasts: 5 }), thing('smoulder', 'ug', NEON.burnt.x, NEON.burnt.y, { late: 2 }), thing('scorch', 'ug', NEON.burnt.x, NEON.burnt.y, { depth: 124, late: 2 })], play: { egon: [['wait', 1.6], ['emote', '!', 2], ['gest', 'shrug', 1.6]] } }),
    // high enough to have the ceiling in it
    1: goes('ug', 712, 138, [['face', 1], ['pose', 'reach'], ['wait', 1.4], ['emote', '!', 1.6], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.6], ['speed', 62], ['to', 560, 140]], { cx: 690, shots: [{ floor: 'ug', x: 700, y: 91, z: 1.3, at: 1.5, secs: 5.5 }, { floor: 'eg', x: 170, y: 120, z: 2, at: 7.4 }],
      extras: { azubi: onEg('azubi', 196, 152, { dir: -1, pose: 'drink', prop: 'can' }), up: onEg('mueller', 70, 152, { speed: 46 }) }, things: [thing('drip', 'ug', NEON.drip.x, NEON.drip.y, { col: NEON.col, lasts: 5 }), thing('puddle', 'ug', 716, 137, { w: 30, col: NEON.pool }), thing('tilehole', 'ug', TILE.x, 44, { ...TILE, depth: 2, late: 4.4 }), thing('puddle', 'eg', STAIN.x, STAIN.y, { w: STAIN.w, col: NEON.pool })],
      play: { egon: [['pose', 'idle', null], ['to', 752, 138], ['face', -1], ['pose', 'point'], ['wait', 3], ['pose', 'idle'], ['emote', '!', 1.8]], up: [['wait', 7.2], ['to', 166, 152], ['pose', 'point'], ['say', 2]], azubi: [['wait', 9.6], ['emote', '!', 1.6], ['pose', 'shrug'], ['emote', 'sweat', 2.4]] } })
  } },
  call_vip_1: { play: { mueller: earful(4) }, nodes: {
    hangup: both(null, [['pose', 'idle'], ['emote', '!', 1.4], ['wait', 1.8], ['emote', 'sweat', 2], ['wait', 1.8], ['emote', 'heart', 2.4], ['pose', 'lean']]),
    ask_who: { play: { mueller: [['emote', '!', 1.8], ...earful(3)] } }
  }, after: {
    res_hangup: both(null, downWith(['emote', 'sweat', 3], ['wait', 2], ['pose', 'lean'], ['wait', 2])), res_sorry: both(null, [['say', 2], ['emote', 'sweat', 2.4], ['say', 2], ...sweats])
  } },
  call_vip_2: { play: { mueller: [['emote', '!', 2], ['wait', 1], ...earful(2.4)] }, after: {
    res_tunnel: both(null, [['say', 1], ...sweats]), res_respect: both(null, [['emote', 'heart', 2.2], ['pose', 'idle'], ['wait', 1], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'type', null]])
  } },
  call_chantal: { play: { chantal: [['emote', '?', 1.8], ['say', 2], ['emote', 'anger', 2.4], ['say', 2.4]] }, after: {
    0: both(null, sweats, { play: { chantal: [['emote', 'heart', 2.6], ['pose', 'idle'], ['wait', 0.8], ['pose', 'type'], ['wait', 5], ['emote', 'money', 2]] } }),
    1: both(null, [...explains(3, ['wait', 0.4]), ['pose', 'idle'], ['emote', 'note', 2], ['wait', 1], ['pose', 'type']], { play: { chantal: [['wait', 5], ...slams] } }),
    2: both(null, [['say', 2], ['wait', 1.4], ['pose', 'idle'], ['pose', 'cross'], ['emote', 'note', 2.4], ['wait', 3], ['pose', 'type']], { play: { chantal: [['wait', 1.6], ['emote', '!', 2], ['wait', 1.2], ['emote', 'sweat', 2.6], ['say', 1], ...DOWN] } })
  } },
  // somebody in accounts wants to brew beer
  call_sec: { extras: { caller: { look: 'clerk1', ...DESK.clerk1, sit: true, pose: 'type', owns: true } }, line: { ...DESK.clerk1, people: 1 }, play: { mueller: [['emote', '!', 2], ['wait', 3], ['pose', 'idle'], ['wait', 2], ['pose', 'type']], caller: [['wait', 2], ['emote', 'note', 2], ['wait', 3], ['emote', '?', 2]] }, after: {
    0: both([['wait', 1.4], ['emote', '!', 1.6], ['wait', 1], ['pose', 'call'], ['emote', 'anger', 2.6], ['say', 3], ['wait', 1.6], ['say', 2]], [['wait', 4.4], ['pose', 'call'], ['wait', 3], ['say', 1.4], ['wait', 2], ['pose', 'idle'], ['wait', 0.6], ['pose', 'type']]),
    1: both([['wait', 1], ['emote', 'heart', 2.4], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'type']], [['wait', 2], ['emote', 'sweat', 2]])
  } },
  call_kevin2: { play: { kevin: [['emote', 'sweat', 2.6], ['say', 2.8]] }, after: {
    0: both(null, works, { play: { kevin: [['wait', 4], ['emote', 'heart', 2.6], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'type']] } }),
    1: atKevins([['pose', 'type'], ['wait', 4], ['emote', '...', 2.4], ['wait', 4], ['emote', '...', 2.4]], [['to', 580, 138], ['face', 1], ['wait', 3], ['emote', '?', 2], ['say', 1.4], ['wait', 4], ['emote', 'sweat', 2], ['say', 1.4]])
  } },
  call_drno: { ...rings('quanta', 'east2', [['emote', '!', 2], ['say', 2.6], ['emote', 'anger', 2]]), after: {
    0: both([['emote', 'anger', 2.4], ['say', 2.6], ['pose', 'idle'], ['pose', 'cross']], [['say', 3], ['wait', 2], ...sigh]),
    1: both([['wait', 1], ['emote', 'note', 2.4], ['pose', 'idle'], ['wait', 0.8], ['pose', 'lean']], [['pose', 'idle'], ['wait', 0.6], ['pose', 'type'], ['wait', 2], ['emote', 'note', 2]])
  } },
  call_schmidt: { play: { mueller: [['wait', 0.6], ...earful(2.6), ['emote', '?', 2]] }, after: {
    0: both(null, [['say', 1], ['pose', 'idle'], ['gest', 'shrug', 1.6], ['wait', 1.6], ['pose', 'type']]),
    1: both(null, [['pose', 'look', 'paper'], ['say', 4], ['wait', 1.4], ['emote', 'heart', 2.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'type']]),
    2: both(null, [['say', 1.6], ...onTheKeys(6, ['wait', 2.4], ['emote', 'sweat', 2.4], ['wait', 2.6]), ...earful(2.6), ['pose', 'idle'], ['pose', 'type']])
  } },
  // Herr Aluhut in purchasing, and the foil
  call_aluhut: { ...rings('aluhut', 'east1', [['face', -1], ['wait', 0.8], ['face', 1], ['say', 2.6], ['emote', '!', 2], ['face', -1], ['wait', 0.8], ['face', 1], ['say', 2]]), after: {
    0: both([['emote', 'anger', 2.4], ['say', 2], ...slams], explains(2)),
    1: both([['emote', 'heart', 2.4], ['say', 1.4], ['pose', 'idle'], ['wait', 1], ['pose', 'reach'], ['wait', 1.6], ['hide']], pleased, { line: { floor: 'og3', x: 572, y: 127 }, extras: { foiled: { look: 'foilhat', ...DESK.east1, sit: true, hidden: true } }, play: { foiled: [['wait', 6.2], ['show'], ['emote', 'note', 2.4], ['wait', 1], ['pose', 'lean']] } }),
    2: both([['emote', '!', 2], ['pose', 'yell'], ['wait', 1.4], ['stand'], ['to', 576, 138], ['face', 1], ['pose', 'push', 'cable'], ['wait', 1.6], ['pose', 'show', 'cable'], ['emote', 'sweat', 2.6]], [['say', 2.4], ['wait', 2], ['emote', '!', 1.6], ...DOWN], { things: [thing('zap', 'og3', 606, 122, { depth: 134, late: 4, lasts: 1.6 })] })
  } },
  // the grandmother: her voice alone, until she is at the fuse box
  call_grandma_1: { play: { mueller: [['emote', 'heart', 2], ['wait', 2], ['say', 1.4]] }, after: {
    restart: both(null, [['wait', 1], ['gest', 'calldoodle', 6], ['wait', 2.4], ['emote', '...', 2.6], ['wait', 4], ['gest', 'calldrum', 2.4], ['wait', 2.4], ['emote', 'zzz', 2.6], ['wait', 2], ['emote', '!', 1.4], ...DOWN], { holds: 8 }),
    pull_plug: { blackout: true, holds: 7, play: { mueller: [['wait', 0.6], ['emote', '!', 2], ['pose', 'idle'], ['wait', 1.6], ['emote', '?', 2.4], ['face', -1], ['wait', 1.4], ['face', 1], ['emote', 'sweat', 2.4]] } },
    res_bad_grandson: both(null, guilty)
  } },
  call_grandma_2: { extras: { oma: onUg('oma', 434, 138, { dir: -1, speed: 18 }) }, line: { floor: 'ug', x: 410, y: 124, w: 96 }, play: { egon: [...angry], oma: [['wait', 2], ['pose', 'wave'], ['wait', 1.8], ['pose', 'idle'], ['wait', 3], ['face', 1], ['to', 476, 138]] }, after: {
    lie_hacker: both(null, downWith(['emote', 'note', 2]), { holds: 8, play: { egon: [['emote', '!', 2], ['pose', 'idle'], ['wait', 1], ['pose', 'show', 'broom'], ['wait', 1.4], ['to', 424, 136], ['wait', 1], ['to', 380, 136], ['wait', 1], ['again']] } }),
    truth_oma: both(null, downWith(['emote', 'heart', 2.4]), { holds: 6, blackout: false, play: { egon: [['emote', 'note', 2.4], ['say', 2], ['face', -1], ['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['gest', 'thumbs', 1.6]] } })
  } },
  call_auditor: { play: { mueller: [['wait', 2], ['emote', 'sweat', 2.6], ['gest', 'callbrow', 2.6], ['wait', 3], ['gest', 'callcord', 4], ['wait', 4]] }, after: {
    0: both(null, [['pose', 'show', 'donut'], ['say', 2], ['wait', 2], ['emote', 'note', 2], ['pose', 'drink', 'donut'], ['wait', 3], ['pose', 'type', null]]),
    1: both(null, [['say', 1.4], ['gest', 'callcord', 2.4], ['wait', 2.4], ['emote', 'sweat', 2.6], ['wait', 1.6], ...sweats]),
    2: both(null, [['say', 2], ['pose', 'write', 'paper'], ['wait', 5], ['emote', 'money', 2.6], ['pose', 'idle', null], ['wait', 1], ['emote', 'sad', 2.6], ['pose', 'type']]),
    3: both(null, [['pose', 'idle'], ['emote', '!', 1.6], ['wait', 0.6], ['pose', 'type'], ['wait', 3], ['emote', 'sweat', 2.6], ['face', -1], ['wait', 1], ['face', 1]])
  } },
  call_lena: { after: {
    0: both(null, [['pose', 'idle'], ['wait', 2], ['emote', '...', 2], ['pose', 'drink', 'mug'], ['wait', 4], ['pose', 'type', null]], { play: { lena: cries } }),
    1: both(null, [['say', 1.4], ['pose', 'idle'], ['pose', 'type'], ['wait', 6], ['emote', 'idea', 2]], { play: { lena: [['wait', 6.6], ['emote', '!', 1.6], ['wait', 1.4], ['emote', 'heart', 2.6], ['pose', 'cheer'], ['wait', 1.8], ['pose', 'type']] } }),
    2: both(null, [['say', 2.4], ['wait', 1], ...sweats], { play: { lena: [['wait', 2.4], ['emote', 'idea', 1.6], ['pose', 'idle'], ['stand'], ['to', 76, 140], ['pose', 'yell'], ['say', 2], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'idle']] } })
  } },
  // the boss's son; whoever shouts at him has the father on the stairs (comes.js)
  call_junior: { play: { mueller: [['wait', 1.2], ...earful(2.4), ['emote', '...', 2.4]] }, after: {
    0: both(null, [['say', 4], ['wait', 1.4], ...pleased]), 1: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 5], ['emote', '!', 2], ['wait', 1.6], ['emote', 'sweat', 2.6]]), 2: both(null, [['pose', 'yell'], ['emote', 'anger', 2], ['say', 2.6], ['pose', 'idle'], ['emote', 'sweat', 2.6]])
  } },
  // the office has locked its own doors
  call_skynet: { extras: { out1: onIt('clerk1', 268, 124, { dir: 1, owns: true }), out2: onIt('clerk2', 300, 128, { dir: -1, owns: true }) }, line: { floor: 'og2', x: 284, y: 122 }, play: { mueller: [['emote', '!', 2], ['wait', 3], ['face', -1], ['wait', 1.4], ['face', 1]], out1: [['pose', 'push'], ['wait', 2.4], ['pose', 'yell'], ['say', 1.6], ['again']], out2: [['pose', 'shiver'], ['wait', 4], ['gest', 'cross', 1.6], ['wait', 2], ['again']] }, after: {
    0: { play: { mueller: [['pose', 'look', 'manual'], ['wait', 4], ['emote', 'zzz', 2.4], ['wait', 4], ['emote', '...', 2], ['wait', 2], ['again']], out1: [['pose', 'cross'], ['emote', 'anger', 2.4], ['wait', 4], ['again']], out2: [['pose', 'shiver'], ['wait', 5], ['emote', 'anger', 2], ['again']] } },
    1: { blackout: true, play: { mueller: [['pose', 'idle'], ['stand'], ['to', 716, 140], ['pose', 'push', 'cable'], ['wait', 1.6], ['pose', 'show', 'cable']], out1: [['wait', 3.4], ['pose', 'cheer'], ['wait', 1], ...runTo(246, 130)], out2: [['wait', 3.6], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']] } },
    2: { ...toRouter(['pose', 'kick', 'hammer'], ['wait', 3.4], ['pose', 'cheer', 'hammer'], ['wait', 3], ['pose', 'idle', null]), things: [thing('zap', 'og2', 866, 106, { depth: 124, late: 3.4, lasts: 4 }), thing('serverWreck', 'og2', WRECK.x, WRECK.y, { depth: 122, late: 3.6 }), thing('smoulder', 'og2', 864, 100, { late: 5 })] }
  } },
  call_phish: { after: {
    0: both(null, [['emote', '?', 2], ['say', 2], ['wait', 1.6], ['pose', 'inspect'], ['wait', 2], ['pose', 'call'], ['say', 2.4], ['wait', 1.6], ['emote', 'note', 2], ...pleased]),
    1: both(null, [['pose', 'show', 'handset'], ['emote', 'note', 1.6], ['pose', 'drink', 'key'], ['wait', 2], ['pose', 'idle', null], ['gest', 'cheer', 1.4], ['wait', 1.4], ['pose', 'type']]),
    2: both(null, [['pose', 'show', 'card'], ['say', 4], ['wait', 1.4], ['emote', 'money', 2], ['pose', 'idle', null], ['wait', 1], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 3]])
  } },
  // a man among jackhammers: the building site on the third floor
  call_deaf: { ...ringsAt('foreman', 'og3', 812, 138, 'phone', [['pose', 'yell', 'phone'], ['say', 2.8], ['pose', 'phone', 'phone'], ['emote', '?', 2], ['wait', 1.4], ['pose', 'yell', 'phone'], ['say', 2.6], ['pose', 'phone', 'phone']], { w: 96, extras: { d1: { look: 'digger1', floor: 'og3', x: 842, y: 144, dir: 1, pose: 'drill', prop: 'jack' }, d2: { look: 'digger2', floor: 'og3', x: 782, y: 146, dir: -1, pose: 'drill', prop: 'jack' } }, things: [thing('dust', 'og3', 850, 146, { much: 0.4 }), thing('dust', 'og3', 774, 148, { much: 0.4 })] }), after: {
    0: both(null, [['wear', 'headphones'], ['pose', 'yell'], ['say', 2.6], ['wait', 1], ['pose', 'yell'], ['say', 2.6], ['wait', 1], ['emote', 'sweat', 2], ['again']]),
    1: both(null, [...headphones, ['wait', 4], ['emote', 'note', 2.4]]), 2: both([['pose', 'yell', 'phone'], ['say', 3], ['emote', '?', 1.8], ['wait', 1.6], ['again']], pleased)
  } },
  // a disc in the cooling slit
  // her computer stands on the floor beside her, the CD in its slots
  call_cd_stuck: { ...rings('jansen', 'open3', [...puzzled, ['face', -1], ['emote', 'sweat', 2], ['wait', 1.6], ['say', 1.6], ['face', 1]], { things: [CASE({ cd: true })] }), after: {
    0: toCase([['pose', 'tinker'], ['wait', 1.8], ['pose', 'push'], ['wait', 1.2], ['stand'], ['to', 146, 139], ['face', 1], ['pose', 'cheer', 'cd'], ['emote', 'note', 2.4], ['wait', 2.4], ['pose', 'show', 'cd']], { things: [CASE({ cd: true, lasts: 5 }), thing('opencase', 'og3', 163, 140, { empty: true, depth: 140, late: 5 })], play: { caller: stepsAside(214, 142, ['wait', 3], ['emote', 'heart', 2.4]) } }),
    1: toCase([['pose', 'push', 'tape'], ['wait', 1], ['pose', 'push', 'pen'], ['wait', 1.8], ['stand'], ['pose', 'cheer', 'cd'], ['wait', 2.4], ['pose', 'show', 'cd']], { hand: 'tape', things: [CASE({ cd: true, lasts: 6 }), CASE({ late: 6 })], play: { caller: stepsAside(214, 142, ['wait', 4], ['gest', 'cheer', 1.4]) } }),
    2: both(DOWN, [...works, ['emote', 'sweat', 2]])
  } },
  // the other Müller, his cable, and what he does to it
  call_loose_contact_1: { ...rings('namesake', 'clerk2', [['emote', '?', 2], ['say', 2.4], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'call', null], ['say', 2]]), after: {
    0: both([['emote', 'heart', 2], ['say', 1.6], ['pose', 'idle'], ['wait', 1], ['pose', 'show', 'cable'], ['emote', '?', 2]], sweats),
    1: both([['pose', 'push', 'tape'], ['wait', 3.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.6], ['wait', 2], ['pose', 'type']], [['say', 1.4], ['wait', 3], ...pleased]),
    2: both([['pose', 'idle'], ['stand'], ['to', 138, 139], ['face', 1], ['pose', 'push', 'ties'], ['wait', 3.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]], [['say', 1.6], ['wait', 3], ...DOWN])
  } },
  // ... and the wall comes with the socket
  call_loose_contact_2a: { ...rings('namesake', 'clerk2', [...alarmed, ['say', 1.6]], { things: [thing('wallhole', 'og3', WALL_HOLE.x, WALL_HOLE.y, { floorY: WALL_HOLE.floorY, depth: 1 }), thing('dust', 'og3', 174, 128, { much: 0.15 })], line: { floor: 'og3', x: 146, y: 132, w: 140 } }), after: {
    0: both([['say', 1], ['pose', 'idle'], ['stand'], ['to', 178, 138], ['face', 1], ['pose', 'reach', 'frame'], ['wait', 2], ['pose', 'idle', null], ['wait', 1], ['gest', 'thumbs', 1.6]], [['say', 1.4], ['wait', 4], ...pleased], { things: [thing('wallhole', 'og3', WALL_HOLE.x, WALL_HOLE.y, { floorY: WALL_HOLE.floorY, depth: 1, lasts: 5.4 }), thing('wallhole', 'og3', WALL_HOLE.x, WALL_HOLE.y + 2, { floorY: WALL_HOLE.floorY, cat: true, late: 5.2, depth: 1 })] }),
    1: both([['pose', 'idle'], ['wait', 3], ['emote', 'sweat', 2.4]], notes, { people: { egon: { floor: 'og3', x: 250, y: 140, dir: -1 } }, play: { egon: [['wait', 2], ['to', 188, 139], ['emote', '!', 1.6], ['wait', 1.6], ['pose', 'cross'], ['emote', 'anger', 2.8]] } }),
    2: both([['emote', '!', 1.8], ['pose', 'yell'], ['wait', 0.8], ...runTo(266, 141, 74)], [['say', 1.2], ['wait', 2], ['emote', 'note', 2], ...pleased])
  } },
  call_loose_contact_2b: { ...rings('namesake', 'clerk2', [['emote', 'sweat', 2.4], ['say', 2.2], ['pose', 'show', 'cable'], ['wait', 2.2], ['pose', 'call', null], ['say', 1.6]]), after: {
    0: both([['pose', 'push', 'cable'], ['wait', 4], ['emote', '?', 2], ['wait', 4], ['emote', '!', 1.6], ['pose', 'cheer', null], ['wait', 1.4], ['pose', 'type']], explains(4, ...pleased)),
    1: both([['emote', 'idea', 1.8], ['pose', 'wash', 'cable'], ['wait', 3], ['emote', '?', 2.4], ['pose', 'call', null], ['say', 2]], [['say', 1.4], ['wait', 5], ['emote', 'sweat', 2.4], ['wait', 2], ...sigh]),
    2: both([['emote', 'sad', 2.4], ['wait', 1.4], ...DOWN], works)
  } },
  call_pw_lost: { after: {
    0: both(null, [['say', 1.6], ['wait', 2], ['say', 1.8], ['wait', 1], ['emote', 'sweat', 2.6], ['wait', 2], ...sweats], { play: { wichtig: [['wait', 2], ['gest', 'shrug', 1.2], ['wait', 2], ['emote', '...', 2.4], ['wait', 2], ['emote', 'anger', 2.8], ['pose', 'yell'], ['say', 2], ['pose', 'idle']] } }),
    1: both(null, [['pose', 'push', 'usb'], ['wait', 2], ['pose', 'type', null], ['wait', 2.4], ['emote', 'idea', 2]], { play: { wichtig: [['wait', 5], ['emote', '!', 2], ['wait', 1.4], ['gest', 'thumbs', 1.6], ['wait', 1.6], ['pose', 'idle']] } }),
    2: both(null, works, { play: { wichtig: [['wait', 4], ['emote', 'heart', 2.2], ['gest', 'thumbs', 1.6], ['wait', 1.4], ['pose', 'idle']] } })
  } },
  // the screen in the meeting room bows to the table
  call_monitor_arm: { things: [thing('arm', 'og1', MEET_ARM.x, MEET_ARM.y, { depth: 139 })], extras: { speaker: onOg1('gossip1', 609, 125, { dir: -1, pose: 'point' }), sits: onOg1('tobias', 550, 139, { dir: 1, sit: true, owns: true }) }, line: { floor: 'og1', x: 580, y: 136, w: 92, empty: true }, play: { speaker: [['say', 2.4], ['pose', 'look'], ['emote', '?', 2], ['wait', 1.6], ['pose', 'point'], ['again']], sits: [['wait', 3], ['emote', 'note', 2]] }, after: {
    // between the table and the wall, at the pole
    0: goes('og1', 564, 127, [['face', 1], ['pose', 'tinker'], ['wait', 2.4], ['pose', 'idle'], ['gest', 'thumbs', 1.4]], { from: -50, cx: 580, line: { floor: 'og1', x: 580, y: 136, w: 92, empty: true }, things: [thing('arm', 'og1', MEET_ARM.x, MEET_ARM.y, { depth: 139, lasts: 4.6 }), thing('arm', 'og1', MEET_ARM.x, MEET_ARM.y, { depth: 139, holds: true, late: 4.6 })] }),
    1: goes('og1', 564, 127, [['face', 1], ['pose', 'show', 'manual'], ['wait', 1.2], ['pose', 'push', 'manual'], ['wait', 2], ['pose', 'idle', null], ['emote', 'note', 2.4]], { from: -50, cx: 580, line: { floor: 'og1', x: 580, y: 136, w: 92, empty: true }, hand: 'manual', things: [thing('arm', 'og1', MEET_ARM.x, MEET_ARM.y, { depth: 139, lasts: 5.4 }), thing('arm', 'og1', MEET_ARM.x, MEET_ARM.y, { depth: 139, holds: true, late: 5.4 }), thing('pic', 'og1', MEET_ARM.x + 7, MEET_ARM.y - 20, { p: 'manual', depth: 140, late: 5.4 })] }),
    2: both(null, [['say', 2.4], ['gest', 'show', 1.4], ...pleased], { play: { speaker: [['pose', 'look'], ['wait', 1.2], ['wear', 'bent'], ['pose', 'point'], ['say', 2.4], ['wait', 1], ['pose', 'look'], ['wait', 1.4], ['pose', 'point'], ['say', 2]] } })
  } },
  // the copier shakes the floor
  call_printer_noise: { shake: 0.25, extras: { a1: onIt('meyer', 452, 136, { dir: -1 }), a2: onIt('sonntag', 470, 140, { dir: -1, owns: true }) }, line: { floor: 'og2', x: 432, y: 132, w: 96 }, play: { a1: [['pose', 'shiver'], ['wait', 4], ['emote', '!', 2], ['again']], a2: [['pose', 'cross'], ['wait', 3], ['emote', 'sweat', 2], ['wait', 2], ['again']] }, after: {
    0: both(null, [['say', 2], ['wait', 2], ['say', 1.4], ...sigh], { people: { elster: { floor: 'og2', x: 446, y: 132, dir: -1 } }, play: { a1: [['hide']], elster: [['wear', 'headphones'], ['pose', 'look', 'folder'], ['wait', 6], ['pose', 'idle', 'folder']], a2: [['wear', 'headphones'], ['pose', 'idle']] } }),
    1: { line: null, silent: true, shots: [{ floor: 'og2', x: 440, y: 112, z: 2, at: 1.4 }], play: { mueller: [['pose', 'idle'], ['wait', 0.4], ['stand'], ['speed', 84], ['to', 436, 137], ['face', -1], ['pose', 'kick'], ['wait', 1], ['pose', 'idle'], ['wait', 0.6], ['gest', 'thumbs', 1.6]], a1: [['wait', 5.4], ['emote', '!', 1.4], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']], a2: [['wait', 5.6], ['pose', 'cheer'], ['wait', 2.4], ['pose', 'idle']] }, shake: 0.12 },
    2: { line: null, silent: true, shake: 0.08, shots: [{ floor: 'og2', x: 440, y: 112, z: 2, at: 1.4 }], play: { mueller: [['pose', 'idle', 'tape'], ['wait', 0.4], ['stand'], ['speed', 84], ['to', 434, 137], ['face', -1], ['pose', 'push', 'tape'], ['wait', 4], ['pose', 'idle', null], ['gest', 'shrug', 1.6]], a1: [['wait', 7], ['emote', 'note', 2]], a2: [['wait', 7], ['gest', 'thumbs', 1.4]] } }
  } },
  // the milling machine, in the basement: disk two
  call_cnc: { ...ringsAt('technician', 'ug', 224, 140, 'phone', [['emote', '!', 2], ['say', 2.6], ['emote', 'sweat', 2.6], ['face', 1], ['wait', 1], ['face', -1], ['say', 2]], { dir: -1, w: 112, line: { floor: 'ug', x: 184, y: 134, w: 112 }, things: [thing('mill', 'ug', 140, 140)] }), after: {
    0: toEgon(126, [['face', 1], ['pose', 'push', 'usb'], ['wait', 2.4], ['pose', 'idle', null], ['gest', 'cheer', 1.6]], { cx: 176, things: [thing('mill', 'ug', 140, 140, { lasts: 5 }), thing('mill', 'ug', 140, 140, { runs: true, late: 5 })], play: { caller: [['pose', 'idle', null], ['wait', 5], ['emote', 'heart', 2.4], ['pose', 'cheer'], ['wait', 1.6], ['pose', 'idle']] } }),
    1: toEgon(126, [['face', 1], ['pose', 'look', 'manual'], ['wait', 3.4], ['emote', 'idea', 2], ['pose', 'show', 'paper'], ['wait', 1.4], ['pose', 'push', 'paper'], ['wait', 1], ['pose', 'cheer', null]], { cx: 176, hand: 'manual', things: [thing('mill', 'ug', 140, 140, { lasts: 8.4 }), thing('mill', 'ug', 140, 140, { runs: true, late: 8.4 })], play: { caller: [['pose', 'idle', null], ['wait', 8.6], ['emote', 'heart', 2.4]] } }),
    2: both([['wait', 1], ['pose', 'idle', null], ['emote', '!', 2], ['pose', 'yell'], ['wait', 1], ['speed', 60], ['to', 262, 142], ['face', -1], ['pose', 'shiver'], ['emote', 'sweat', 2.6]], [['say', 1], ['wait', 1.6], ['emote', '!', 2], ['pose', 'show', 'handset'], ['wait', 2], ...oops], { things: [thing('mill', 'ug', 140, 140, { wreck: true }), thing('smoulder', 'ug', 162, 116, { much: 0.5 })] })
  } },
  // spaghetti under the new colleague's table
  call_cable_chaos: { ...rings('newbie', 'open3', [['emote', '!', 1.8], ['say', 1.8], ['emote', 'sweat', 2]], { things: [thing('cable', 'og3', 200, 129, { depth: 134 }), thing('cable', 'og3', 192, 133, { col: '#3f7fd0', lit: '#8fb8ea', depth: 135 }), thing('cable', 'og3', 206, 136, { col: '#f2802b', lit: '#ffc08a', depth: 136 })] }), after: {
    0: toOpen([['face', 1], ['pose', 'push', 'tape'], ['wait', 5], ['pose', 'idle', null], ['gest', 'shrug', 1.6]], { things: [thing('cable', 'og3', 200, 129, { depth: 134, taped: true, late: 4 }), thing('cable', 'og3', 200, 129, { depth: 134, lasts: 4 })], play: { caller: watches } }),
    1: toOpen([['face', 1], ['pose', 'point'], ['say', 3], ['gest', 'show', 1.4], ['say', 3], ['emote', '...', 2.6]], { play: { caller: [['pose', 'idle'], ['wait', 4], ['emote', 'note', 1.6], ['wait', 4], ['emote', '!', 1.8], ['gest', 'shrug', 1.6]] }, things: [thing('cable', 'og3', 200, 129, { depth: 134 }), thing('cable', 'og3', 192, 133, { col: '#3f7fd0', lit: '#8fb8ea', depth: 135 }), thing('zap', 'og3', 226, 124, { late: 8.4, lasts: 1.4, depth: 135 })] }),
    2: toOpen([['face', 1], ['pose', 'push', 'ties'], ['wait', 5], ['pose', 'phoneup', 'phone'], ['wait', 2.4], ['pose', 'idle', null], ['emote', 'heart', 2.4]], { things: [thing('cable', 'og3', 200, 129, { depth: 134, lasts: 4 }), thing('cable', 'og3', 192, 133, { col: '#3f7fd0', lit: '#8fb8ea', depth: 135, lasts: 5.4 })], play: { caller: watches } })
  } },
  // Werner, over the Atlantic
  call_werner_tablet: { play: { mueller: earful(4) }, after: {
    0: both(null, [...headphones, ['wait', 4], ['say', 0.6], ['wait', 4], ['say', 1], ['wait', 4], ['say', 0.6]]), 1: both(null, [['pose', 'look', 'manual'], ['say', 5], ['wait', 1.6], ['say', 4], ['emote', 'note', 2], ['pose', 'idle', null], ['wait', 1], ['pose', 'type']]),
    2: both(null, [['say', 2.4], ...earful(1.8), ['emote', '...', 2], ['say', 2.4], ['gest', 'callbrow', 2.4], ['wait', 2.6], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 2], ['pose', 'type']]), 3: both(null, [['say', 1.4], ['wait', 2.4], ...guilty])
  } },
  call_tonie_kid: { play: { mueller: [['emote', '!', 1.6], ['wait', 1], ...earful(3), ['say', 1], ['emote', '?', 2]] }, after: {
    0: both(null, [['pose', 'idle'], ['stand'], ['go', -13, 8], ['face', 1], ['pose', 'kick'], ['wait', 1.2], ['pose', 'push'], ['wait', 0.8], ['pose', 'kick'], ['wait', 1.4], ['pose', 'idle'], ['emote', 'sweat', 2.4]]),
    1: both(null, [['gest', 'callchest', 1.2], ['face', -1], ['wait', 0.8], ['face', 1], ['wait', 0.5], ['say', 2.6], ['emote', 'note', 2.2], ...pleased]), 2: both(null, [['pose', 'idle'], ['pose', 'cross'], ['wait', 3], ['pose', 'type']])
  } },
  call_silence_creepy: { play: { mueller: [['emote', '?', 2.4], ['wait', 3], ['emote', '...', 2.4]] }, after: {
    hello: both(null, [['pose', 'show', 'handset'], ['emote', '?', 2.2], ['wait', 3], ...DOWN]), res_weird: both(null, [['pose', 'show', 'handset'], ['wait', 4.4], ['emote', 'sweat', 2.2], ['wait', 1], ...DOWN], { holds: 6 })
  } },
  // the printer in the corridor has gone up, and the boss wants the word for it
  call_boss_wording: { line: { floor: 'og2', x: 412, y: 127, w: 92 }, things: [thing('smoulder', 'og2', 412, 92, { much: 0.6 }), thing('cloud', 'og2', 412, 108, { r: 34, lasts: 9, cols: ['#3a3f48', '#23262d'], depth: 122 }), thing('toner', 'og2', 412, 133, { w: 54, depth: 110 })], play: { wichtig: [['emote', 'anger', 2], ['say', 2.4], ['face', -1], ['pose', 'point'], ['wait', 1.2], ['pose', 'phone', 'phone'], ['say', 2]] }, after: {
    0: both(null, pleased, { play: { wichtig: [['emote', 'heart', 2], ['say', 2], ['pose', 'cheer', null], ['wait', 1.8], ['pose', 'idle'], ['gest', 'thumbs', 1.6]] } }),
    1: both(null, sigh, { play: { wichtig: [['pose', 'idle', null], ['emote', '...', 2.4], ['say', 2.4], ['to', 392, 134], ['say', 2], ['to', 430, 134], ['again']] } }),
    2: both(null, [...earful(3.4), ...sweats], { play: { wichtig: [['pose', 'yell', 'phone'], ['emote', 'anger', 2.8], ['say', 3.2], ['pose', 'idle', null], ['wait', 0.8], ['pose', 'cross']] } })
  } },
  // ten below zero, and two colours that lie
  call_climate_emergency: { line: { floor: 'ug', x: 708, y: 130, w: 120 }, things: [thing('frost', 'ug', 660, 130, { w: 98, depth: 2 })], play: { egon: [['pose', 'shiver'], ['wait', 1.6], ['pose', 'phone', 'phone'], ['say', 2.6], ['emote', '?', 2]] }, after: {
    0: both(null, oops, { things: [thing('dead', 'ug', 656, 0, { n: 2, depth: 2 })], play: { egon: [['emote', 'anger', 2.4], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'show', 'cable'], ['wait', 2], ['pose', 'idle', null], ['gest', 'shrug', 1.6]] } }),
    1: both(null, oops, { things: [thing('frost', 'ug', BURST.rime.x, BURST.rime.y, { w: BURST.rime.w, depth: 2 }), thing('wind', 'ug', 650, 134, { w: 110, snow: true, paper: 0, depth: 150 }), thing('jet', 'ug', 740, 88, { to: 700, fall: 30, late: 2, depth: 150 }), thing('shards', 'ug', BURST.x, BURST.y, { late: 2, floorY: BURST.floorY, inks: ['#c9cfd6', '#8a96a8'], depth: 150 }), thing('icicles', 'ug', BURST.ice.x, BURST.ice.y, { w: BURST.ice.w, late: 2.4, depth: 150 })], play: { egon: [['pose', 'push'], ['wait', 1.6], ['emote', '!', 2], ['wear', 'polar'], ['pose', 'shiver'], ['speed', 14], ['go', -20, 6], ['face', 1], ['pose', 'shiver']] } }),
    2: both(null, pleased, { things: [roomLight('255,170,90', 0.14, { steady: true }), thing('wind', 'ug', 660, 134, { w: 90, paper: 0, depth: 150 })], play: { egon: [['emote', '?', 1.8], ['wait', 1.4], ['pose', 'push'], ['wait', 1.6], ['pose', 'idle'], ['emote', '!', 1.6], ['wait', 1.4], ['emote', 'heart', 2.4], ['pose', 'cheer'], ['wait', 1.6], ['pose', 'idle']] } })
  } },
  // shut in the archive, in the dark
  call_locked_in: { things: [thing('glow', 'ug', 762, 18, { w: 138, h: 172, col: '4,6,16', a: 0.5, steady: true, depth: 900 }), thing('rat', 'ug', 846, 130, { way: [[1, 846], [3, 872], [6, 872], [8, 840]], dir: 1 })], play: { lena: [['pose', 'shiver'], ['wait', 2], ['emote', '!', 2], ['pose', 'phone', 'phone'], ['say', 2.6], ['emote', 'sad', 2.4]] }, after: {
    // from the server room's side, at the lock on the door frame
    0: goes('ug', 744, 130, [['face', 1], ['pose', 'push'], ['wait', 1.2], ['pose', 'tinker', 'driver'], ['wait', 2.6], ['pose', 'idle', null], ['gest', 'show', 1.4]], { from: -60, cx: 790, things: [...alarmAt(772), thing('glow', 'ug', 762, 18, { w: 138, h: 172, col: '4,6,16', a: 0.3, steady: true, depth: 900 })], play: { lena: [['emote', 'sad', 3], ['pose', 'shiver'], ['wait', 6.4], ['pose', 'idle', null], ['speed', 46], ['to', 772, 134], ['face', -1], ['emote', 'sad', 3], ['say', 1.4]] } }),
    1: both(null, [['say', 1], ['wait', 1.6], ['emote', 'heart', 2.4], ...pleased], { things: [], line: { floor: 'ug', x: 800, y: 130, w: 100 }, play: { lena: [['face', -1], ['pose', 'push'], ['wait', 1.4], ['emote', '!', 1.4], ['pose', 'cheer', null], ['emote', 'heart', 2.4], ['wait', 1.4], ...runTo(766, 138, 56)] } }),
    2: both(null, [['wait', 4], ['emote', 'money', 2.4], ...sweats], { line: { floor: 'ug', x: 800, y: 130, w: 110 }, extras: { fire1: onUg('firefighter', 744, 140, { dir: 1, speed: 46 }) }, things: [thing('shards', 'ug', ARCHIVE_PANE.x, ARCHIVE_PANE.y, { ...ARCHIVE_PANE, late: 1.6, depth: 150 }), thing('pried', 'ug', ARCHIVE_LOCK.x, ARCHIVE_LOCK.y, { ...ARCHIVE_LOCK, depth: 2, late: 1.6 })], play: { fire1: [['pose', 'kick', 'hammer'], ['wait', 1.8], ['pose', 'idle', null], ['to', 794, 140], ['gest', 'thumbs', 1.6]], lena: [['wait', 2], ['emote', '!', 1.6], ['pose', 'idle', null], ['wait', 2], ['emote', 'sweat', 2.4]] } })
  } },
  // the red button, on the racks beside Kevin, and the red it goes off with
  call_kevin_button_1: { things: REDBUTTON, line: { floor: 'ug', x: 654, y: 132, w: 92, empty: true }, play: { kevin: [['emote', '?', 2], ['say', 2.2], ['face', 1], ['pose', 'reach'], ['wait', 1.2], ['pose', 'phone', 'phone'], ['say', 1.6]] }, nodes: {
    // his hands up, and his back to it
    scream: { play: { mueller: [['pose', 'yell', 'handset'], ['emote', 'anger', 2], ['wait', 1.4], ['pose', 'call', null], ['wait', 3.4], ['emote', '!', 2]], kevin: [['pose', 'cheer', null], ['emote', '!', 1.6], ['wait', 1.4], ['pose', 'phone', 'phone'], ['to', 652, 130], ['face', -1], ['say', 1.4], ['emote', '!', 2], ['go', 4], ['face', 1]] }, things: [...REDBUTTON, FLASHED(5)] },
    sarcasm: { play: { mueller: [['say', 1], ['wait', 3], ['emote', '!', 2]], kevin: [['emote', 'heart', 1.8], ['say', 1.4], ['face', 1], ['pose', 'reach', null], ['wait', 0.8], ['go', 4], ['emote', 'note', 2]] }, things: [...REDBUTTON, FLASHED(2.6)] }
  }, after: {
    res_panic: both(null, [['pose', 'yell'], ['emote', '!', 2], ['say', 1.6], ['pose', 'idle'], ['stand'], ['emote', 'sweat', 2.6]], { holds: 8, things: [...alarmAt(600), ...REDBUTTON], play: { kevin: [['emote', '!', 2], ['wait', 1.6], ['gest', 'shrug', 1.4], ['say', 1.8]] } }),
    res_disaster: both(null, [['emote', '!', 2], ['say', 1], ['pose', 'idle'], ['stand'], ['wait', 1], ['emote', 'sweat', 2.6]], { holds: 8, things: [...GAS, ...REDBUTTON], line: { floor: 'ug', x: 646, y: 130, w: 112, empty: true }, play: { kevin: [['pose', 'reach', null], ['wait', 1], ['emote', '!', 1.6], ['pose', 'cheer'], ['say', 1.6], ['wait', 2], ['pose', 'phoneup', 'phone']] } })
  } },
  call_kevin_button_2: { things: alarmAt(600), play: { kevin: [['wait', 1], ['emote', 'sweat', 2.4], ['gest', 'shrug', 1.6], ['wait', 1.6], ['again']] }, after: {
    truth: both(null, [['say', 1.6], ['wait', 2], ['emote', 'money', 2.2], ['wait', 2], ...sigh], { holds: 7 }), lie: { ...EVACUATED, holds: 10 }
  } },
  call_kevin_button_3: { things: GAS, line: { floor: 'ug', x: 640, y: 130, w: 112 }, play: { kevin: [['pose', 'selfie', 'phone'], ['wait', 3], ['emote', 'note', 2], ['face', -1], ['wait', 2.4], ['face', 1], ['pose', 'phoneup', 'phone'], ['wait', 3], ['again']] }, nodes: {
    rescue: toEgon(612, [['pose', 'yell'], ['say', 1.2], ['pose', 'reach'], ['wait', 0.6], ['pose', 'idle'], ['speed', 40], ['to', 480, 138], ['face', 1], ['pose', 'cross'], ['emote', 'anger', 2.4]], { holds: 11, from: -100, shots: [{ floor: 'ug', x: 612, y: 112, z: 2, at: 1.5, secs: 5 }, { floor: 'ug', x: 452, y: 112, z: 2, at: 6.6 }], things: GAS, extras: { on1: onUg('meyer', 410, 138, { dir: 1 }), on2: onUg('sonntag', 392, 142, { dir: 1, owns: true }), on3: onUg('clerk1', 428, 144, { dir: 1, owns: true }) }, play: { kevin: [['wait', 4.2], ['emote', '!', 1.6], ['speed', 40], ['to', 504, 139], ['face', -1], ['pose', 'phoneup', 'phone']], on1: [['wait', 7], ['emote', '!', 2], ['say', 1.4]], on2: [['wait', 8], ['pose', 'cross']], on3: [['wait', 7.6], ['emote', '?', 2]] } }),
    refund: { things: GAS, play: { mueller: [['say', 1.2], ['emote', '?', 1.8], ['wait', 1.8], ['emote', '...', 2.2]] } }, cover: { things: GAS, play: { mueller: [['say', 1.6], ['wait', 2.4], ['emote', '...', 1.8], ['wait', 1], ['emote', 'sweat', 2.4]] } }
  }, after: {
    // back upstairs: the bill on his table, Kevin with his film
    res_rescue: { silent: true, holds: 6, line: null, shots: [], things: [], extras: { back: onIt('kevin', 566, 136, { dir: 1 }) }, play: { mueller: [['show'], ['home'], ['pose', 'idle'], ['wait', 1], ['pose', 'look', 'paper'], ['emote', 'money', 2.4], ['wait', 3], ['pose', 'idle', null], ['emote', 'sad', 2.4]], back: [['wait', 1], ['to', 664, 138], ['pose', 'show', 'phone'], ['emote', 'note', 2.2], ['say', 2.4], ['wait', 1], ['pose', 'phoneup']] } },
    res_refund: both(null, [['say', 1], ['emote', 'money', 2.4], ['wait', 2], ...guilty], { holds: 6 }), res_cover: both(null, [['say', 1.4], ['pose', 'idle'], ['wait', 1], ['pose', 'type'], ['emote', 'sweat', 2.8]], { holds: 6 })
  } },
  // Gabi has had no sugar
  call_gabi_sugar: { play: { gabi: [['emote', 'sweat', 2.6], ['say', 1.6], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'call'], ['say', 1.4], ['emote', '...', 2]] }, after: {
    0: both(null, pleased, { play: { gabi: [['pose', 'look', 'folder'], ['wait', 2.4], ['emote', '!', 1.6], ['pose', 'drink', 'chocolate'], ['wait', 4], ['emote', 'heart', 2.6], ['pose', 'idle', null]] } }),
    1: toGabi([['pose', 'show', 'donut'], ['wait', 2.4], ['pose', 'idle', null], ['emote', '...', 2]], { hand: 'donut', play: { gabi: [['pose', 'idle'], ['emote', 'sweat', 2], ['wait', 5], ['pose', 'drink', 'donut'], ['wait', 4], ['pose', 'idle', null], ['emote', 'heart', 2.4]] } }),
    2: both(null, [['gest', 'shrug', 1.4], ...DOWN, ['wait', 5], ['emote', 'sad', 2.6]], { line: { floor: 'eg', x: 440, y: 140, w: 104 }, extras: { medic: onEg('medic', 530, 150, { dir: -1, speed: 50, prop: 'box' }) }, play: { gabi: [['pose', 'idle'], ['emote', 'anger', 1.6], ['wait', 2], ['emote', '...', 2], ['to', 470, 142], ['ground'], ['pose', 'sleep']], medic: [['wait', 7], ['to', 490, 148], ['pose', 'inspect', null], ['wait', 3], ['pose', 'tinker']] } })
  } },
  call_canteen_fix: { things: [thing('printer', 'eg', 92, 114, { led: '#ff6b5a', blinks: true, depth: 150 })], play: { koch: [...angry, ['pose', 'push'], ['wait', 1], ['pose', 'phone', 'phone'], ['say', 2]] }, after: {
    0: both(null, pleased, { things: [thing('printer', 'eg', 92, 114, { led: '#ff6b5a', depth: 150, lasts: 3 }), thing('printer', 'eg', 92, 114, { feeds: true, depth: 150, late: 3 })], play: { koch: [['emote', 'heart', 2.6], ['say', 1.8], ['pose', 'push', null], ['wait', 1.4], ['pose', 'cheer'], ['wait', 1.6], ['pose', 'idle']] } }),
    1: goes('eg', 128, 152, [['pose', 'cross'], ['wait', 4], ['face', 1], ['wait', 1.4], ['face', -1], ['emote', '...', 2.4], ['wait', 3], ['emote', 'sweat', 2]], { from: 70, cx: 104, play: { koch: [['emote', 'anger', 2.8], ['pose', 'yell', null], ['say', 2], ['face', -1], ['pose', 'cross']] } }),
    2: both(null, [...DOWN, ['wait', 4], ['emote', 'sad', 2]], { play: { koch: [['wait', 1], ['emote', '?', 1.6], ['wait', 1.4], ['emote', 'anger', 2.6], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'cross', null]] } })
  } },
  call_elster_excel: { after: {
    0: both(null, [['say', 1.4], ['wait', 3], ...pleased], { play: { elster: [['pose', 'push'], ['wait', 1.6], ['emote', '!', 1.6], ['pose', 'call'], ['say', 1.4], ['emote', 'heart', 2.2], ['wait', 1.4], ['pose', 'idle'], ['emote', '?', 2.4]] } }),
    1: both(null, [['say', 1.4], ['wait', 1.6], ...guilty], { play: { elster: cries } }),
    2: both(null, [['say', 2.6], ['wait', 2], ['emote', 'heart', 2], ...DOWN], { play: { elster: [['wait', 2], ['emote', '!', 1.6], ['wait', 1.4], ['emote', 'heart', 2.6], ['say', 2.6], ['pose', 'show', 'frame'], ['wait', 3], ['pose', 'type', null]] } })
  } },
  // the manager by the window on the top floor, and what he really wants
  call_manager_stress: { ...rings('manager', 'ante', [...angry, ['emote', 'sweat', 2.6], ['say', 2]]), after: {
    0: both([['emote', 'sad', 2.8], ['say', 1.6], ['wait', 2], ...DOWN], [['pose', 'cross'], ['wait', 2], ['emote', '...', 2], ['pose', 'type']]),
    1: both([['pose', 'idle'], ['wait', 1], ['emote', 'note', 2.6], ['stand'], ['to', 122, 144], ['pose', 'cheer'], ['go', 8, 10], ['face', -1], ['wait', 0.5], ['go', -24, 12], ['face', 1], ['wait', 0.5], ['emote', 'note', 1.6], ['again']], [['pose', 'idle'], ['pose', 'type'], ['wait', 2], ['emote', '?', 2]], { line: { floor: 'og5', x: 140, y: 132, w: 100 } }),
    2: both([['pose', 'yell'], ['emote', 'anger', 3], ['say', 3], ['emote', 'anger', 2.4], ['wait', 1], ...slams], [...earful(5), ...DOWN])
  } },
  call_boss_pocket: { play: { mueller: [['emote', '?', 2], ['wait', 3], ['emote', 'idea', 2.4]] }, after: {
    0: both(null, [['pose', 'yell'], ['say', 1], ['wait', 1.4], ['emote', '!', 2], ...earful(2), ...sweats]), 1: both(null, [['wait', 2], ['pose', 'idle'], ['wait', 0.6], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'lean', null], ['emote', 'note', 2.4]]), 2: both(null, [...DOWN, ['wait', 1], ['emote', '...', 2]])
  } },
  // the intern talks to his mother, and Müller with them
  call_intern_mom: { play: { tobias: [['say', 2.4], ['wait', 1.4], ['emote', 'heart', 2.2], ['say', 2.4]], mueller: [['emote', '?', 2], ['wait', 3], ['emote', '...', 2]] }, after: {
    0: both(null, [['wait', 1], ['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'type', null]]), 1: both(null, [['pose', 'idle'], ['emote', 'note', 2.6], ['gest', 'cheer', 1.6], ['wait', 2.4], ['pose', 'type']], { play: { tobias: [['wait', 0.8], ['emote', '!', 1.8], ['pose', 'idle'], ['wait', 1], ['say', 1.4], ...runTo(286, 141, 70)] } })
  } },
  call_budget_cut: { ...rings('cfo', 'ante', [...angry, ['say', 2.4]]), after: {
    0: both([['emote', '!', 2], ['wait', 1.6], ['emote', 'sweat', 2.8], ['say', 1.4], ['emote', 'money', 2], ...DOWN], [['say', 1.8], ['wait', 2], ...pleased]),
    1: both([['emote', 'anger', 2.8], ['pose', 'idle'], ['pose', 'write', 'clipboard'], ['wait', 4], ['pose', 'type', null]], [['pose', 'yell'], ['emote', 'anger', 2.4], ['say', 2.6], ...cross]),
    2: both(DOWN, [['pose', 'idle'], ['pose', 'type'], ['wait', 7], ['emote', 'sweat', 2.4], ['face', -1], ['wait', 2], ['face', 1]], { extras: { c1: onIt('gossip2', 556, 138, { dir: 1, hidden: true }), c2: onIt('juergen', 556, 142, { dir: 1, hidden: true }) }, view: { x: 660, z: 1.9, y: 110 }, play: { c1: [['wait', 4], ['show'], ['to', 636, 140], ['pose', 'cross'], ['emote', 'anger', 2.6]], c2: [['wait', 4.6], ['show'], ['to', 614, 144], ['pose', 'cross'], ['wait', 2], ['emote', 'anger', 2.6]] } }),
    3: both([['emote', 'note', 2.4], ['say', 1.4], ['pose', 'idle'], ['pose', 'lean']], [['say', 2], ['emote', 'sad', 2.6], ['pose', 'idle'], ['wait', 1], ['pose', 'drink', 'glass'], ['wait', 3], ['pose', 'type', null]])
  } },
  // Frau Plomp's cup holder
  call_cup_holder: { ...rings('plomp', 'open3', [['emote', 'anger', 2], ['say', 2], ['pose', 'show', 'mug'], ['wait', 2], ['pose', 'call', null], ['say', 1.8]], { things: [CASE({ tray: 'broken' })] }), after: {
    0: both([['wait', 3], ['emote', 'anger', 2.6], ['say', 2], ['pose', 'idle'], ['pose', 'cross']], explains(2)),
    1: goes('og3', 153, 142, [['face', 1], ['pose', 'push', 'tape'], ['wait', 3], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]], { cx: 182, line: OPEN3, hand: 'tape', things: [CASE({ tray: 'broken', lasts: 5 }), CASE({ tray: 'taped', late: 5 })], play: { caller: [['pose', 'idle'], ['wait', 8], ['emote', 'heart', 2.4], ['pose', 'drink', 'mug'], ['wait', 3], ['pose', 'idle', 'mug']] } }),
    2: both([['emote', '?', 2], ['wait', 1.6], ['pose', 'show', 'handset'], ['wait', 2.4], ['pose', 'idle', null], ['emote', 'anger', 2]], pleased)
  } },
  call_internet_deleted: { ...rings('panik', 'clerk1', [['pose', 'yell'], ...alarmed, ['pose', 'call'], ['say', 2]]), after: {
    0: both([['wait', 3], ['emote', '!', 1.4], ['wait', 1], ['emote', 'heart', 2.8], ['say', 1.6], ...DOWN], works), 1: both([['emote', '!', 2], ['wait', 1.4], ['emote', 'money', 2.2], ['wait', 1.6], ['emote', 'sweat', 2.8]], [['say', 2], ['wait', 2], ['emote', 'note', 2], ...pleased]),
    2: both([['wait', 4], ['emote', '...', 2.4], ['wait', 2], ['pose', 'sleep'], ['emote', 'zzz', 4], ['wait', 5], ['emote', 'zzz', 4]], [['pose', 'look', 'manual'], ['say', 5], ['wait', 1], ['say', 4], ['wait', 1], ['pose', 'idle', null], ['wait', 1], ['pose', 'type']])
  } },
  // the boss in the tunnel
  call_boss_tunnel: { play: { mueller: [['emote', '?', 2], ['wait', 0.8], ['gest', 'callaway', 2.4], ['wait', 2.8], ['say', 0.6], ['emote', '?', 2]] }, after: {
    0: both(null, [['pose', 'yell'], ['say', 1.4], ['wait', 1.4], ...sigh]), 1: both(null, [['say', 1.2], ['wait', 1.6], ['emote', '?', 2], ['wait', 1], ['pose', 'idle'], ['wait', 2], ['pose', 'type'], ['wait', 2], ['emote', '!', 2]]), 2: both(null, pleased)
  } },
  // Kevin has rung Microsoft
  // Kevin's handset goes from hand to hand
  call_kevin_microsoft: { play: { kevin: [['face', -1], ['pose', 'show', 'handset'], ['say', 1.6], ['wait', 1], ['pose', 'idle', null], ['emote', '?', 2], ['wait', 3], ['gest', 'shrug', 1.4]], mueller: [['face', 1], ['wait', 2], ['pose', 'reach'], ['wait', 0.6], ['pose', 'call'], ['wait', 1.4], ['emote', '?', 2], ['wait', 2.4], ['emote', '...', 2]] }, after: {
    0: { silent: true, play: { kevin: [['pose', 'type', null], ['wait', 3], ['emote', '!', 2], ['pose', 'idle'], ['wait', 1], ['emote', 'sweat', 2.6]], mueller: [['pose', 'idle', null], ['gest', 'shrug', 1.4], ['wait', 3.4], ['emote', '!', 2], ['pose', 'scratch'], ['wait', 2], ['emote', 'sweat', 2.6]] } },
    1: { silent: true, play: { kevin: [['pose', 'idle', null], ['wait', 2.4], ['emote', '?', 2.4]], mueller: [['pose', 'yell', 'handset'], ['say', 2], ['emote', 'anger', 2], ['pose', 'idle', null], ['wait', 1], ['pose', 'cross']] } },
    2: { silent: true, play: { kevin: [['face', -1], ['wait', 0.8], ['pose', 'call'], ['face', 1], ['wait', 1.4], ['pose', 'push', null], ['wait', 1.4], ['pose', 'idle'], ['wait', 2], ['pose', 'type'], ['emote', 'note', 2.2]], mueller: [['pose', 'show', 'handset'], ['wait', 0.8], ['pose', 'idle', null], ['wait', 1], ['pose', 'cross'], ['wait', 5], ['emote', '...', 2]] } }
  } },
  // the lamp on the keyboard
  call_password_caps_1: { ...rings('clerk1', 'clerk1', [['pose', 'kick'], ['emote', 'anger', 2.4], ['wait', 2], ['pose', 'call'], ['say', 2.2], ['pose', 'kick'], ['wait', 1.6], ['pose', 'call']]), after: {
    0: both([['pose', 'kick'], ['wait', 1.8], ['emote', 'anger', 2], ['pose', 'idle'], ['wait', 1], ['again']], [['pose', 'drink', 'mug'], ['wait', 3], ['pose', 'call', null], ['say', 1], ['wait', 1], ['again']]),
    1: both([['emote', '...', 2], ['wait', 1.8], ['emote', '!', 1.6], ['say', 1], ...DOWN], [['wait', 2.4], ...notes]),
    2: both([['say', 1], ['pose', 'idle'], ['wait', 1], ['pose', 'reach', 'paper'], ['wait', 1.4], ['pose', 'type', null]], cross, { things: [thing('note', 'og3', 53, 104, { col: '#f2e27a', depth: 140, late: 4 })] })
  } },
  call_password_caps_2: { ...rings('clerk1', 'clerk1', [...angry, ['pose', 'wash'], ['wait', 1.6], ['pose', 'call'], ['say', 1.8]]), after: {
    0: both([['wait', 3], ['emote', 'anger', 2], ['pose', 'idle'], ['pose', 'push'], ['wait', 1.2], ['pose', 'cross']], explains(2)), 1: both([['wait', 2], ['pose', 'wash'], ['wait', 1.6], ['emote', 'heart', 2.4], ['pose', 'call'], ['say', 1.4], ...DOWN], [['pose', 'inspect'], ['wait', 1.4], ['say', 0.6], ['wait', 2], ['emote', 'note', 2.2], ...pleased]),
    2: both(slams, [['say', 1], ['pose', 'show', 'handset'], ['wait', 1.6], ['pose', 'idle', null], ['pose', 'cross'], ['wait', 2], ['pose', 'type']])
  } },
  // it squeaks, in time with the pages
  call_mouse_in_printer: { things: [PRINTER('#5dff8a', { feeds: true })], play: { gabi: [['face', -1], ['emote', '?', 2.2], ['say', 2.2], ['wait', 1], ['emote', '!', 1.6]] }, after: {
    0: toGabi([['pose', 'show', 'hammer'], ['emote', 'anger', 2], ['wait', 2.4], ['pose', 'cross', null]], { hand: 'hammer', things: [PRINTER('#5dff8a', { feeds: true, lasts: 5 }), PRINTER('#5dff8a', { late: 5 })], play: { gabi: [['pose', 'idle'], ['wait', 6], ['emote', 'note', 2.2]] } }),
    1: toGabi([['pose', 'reach'], ['wait', 1.6], ['pose', 'push'], ['wait', 1.2]], { things: [PRINTER('#5dff8a'), thing('rat', 'eg', 600, 156, { dir: 1, late: 8, way: [[8.6, 600], [11, 680]] })], shots: [{ floor: 'eg', x: 414, y: 112, z: 2, at: 1.5, secs: 5 }, { floor: 'eg', x: 610, y: 118, z: 2, at: 6.6 }], extras: { out: onEg('mueller', 540, 152, { dir: 1, speed: 34 }) }, play: { out: [['wait', 6], ['to', 586, 152], ['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['pose', 'wave'], ['wait', 2], ['pose', 'idle']], gabi: [['pose', 'idle'], ['wait', 4.6], ['emote', 'heart', 2.4]] } }),
    2: both(null, [...DOWN, ['wait', 4], ['emote', '...', 2.2]], { things: [PRINTER('#5dff8a', { feeds: true, lasts: 4 }), PRINTER('#ff6b5a', { late: 4 })], play: { gabi: [['wait', 4], ['pose', 'show', 'paper'], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.4], ['pose', 'idle', null]] } })
  } },
  call_scam_microsoft: { nodes: {
    troll: { play: { mueller: [['say', 2], ['emote', 'note', 1.8], ['wait', 1.4], ['say', 2.4], ['gest', 'calldoodle', 4], ['wait', 4.4], ['emote', '...', 2], ['gest', 'callchest', 1.6], ['emote', 'note', 1.6], ['wait', 2], ['again']] } }
  }, after: {
    res_fun: both(null, [['emote', 'note', 2], ['pose', 'idle'], ['gest', 'cheer', 1.6], ['wait', 2], ['pose', 'lean'], ['emote', 'heart', 2]], { holds: 5 }),
    rage: { holds: 7, silent: true, people: KEVIN, play: { mueller: [['pose', 'yell', 'handset'], ['emote', 'anger', 2.6], ['say', 3.2], ['pose', 'idle', null], ['wait', 1.4], ['pose', 'type']], kevin: [['wait', 1], ['emote', '!', 1.4], ['wait', 1.2], ['wear', 'headphones']] } }
  } },
  call_waiting_hell: { play: { mueller: [['gest', 'calldoodle', 5], ['emote', '...', 2.4], ['wait', 5.4], ['gest', 'calldrum', 3], ['emote', 'anger', 2.2], ['wait', 3.4], ['gest', 'callaway', 2], ['wait', 2.4], ['gest', 'callcord', 4], ['wait', 4.4], ['again']] }, after: {
    0: both(null, [['wait', 3], ['emote', 'anger', 2.4], ['wait', 2], ['emote', '!', 1.4], ['pose', 'idle'], ['wait', 1], ['pose', 'sleep'], ['emote', 'anger', 2.6]]), 1: both(null, [['pose', 'yell', 'handset'], ['emote', 'anger', 2.4], ['say', 2.4], ['pose', 'idle', null], ['emote', 'sweat', 2.4]]), 2: both(null, [['pose', 'push', 'wrap'], ['wait', 4], ['emote', 'note', 2.4], ['wait', 3], ['again']])
  } },
  // the mouse blinks in Morse, the printer reads minds
  call_aluhut_1: { ...rings('aluhut', 'east1', [['face', -1], ['wait', 0.8], ['face', 1], ['say', 2.4], ['pose', 'inspect'], ['emote', '!', 2], ['wait', 1.6], ['pose', 'call'], ['say', 1.8]]), after: {
    0: both([['emote', '!', 1.6], ['say', 3], ['wait', 1], ['say', 3], ['emote', 'anger', 2], ['again']], [['wait', 4], ['emote', '...', 2.6], ['wait', 3], ['emote', 'zzz', 2.6], ['wait', 3], ['emote', 'sad', 2.4]]),
    1: both([['emote', 'heart', 2.4], ['say', 1.6], ['face', -1], ['wait', 0.8], ['face', 1], ['gest', 'thumbs', 1.6], ['wait', 1.6], ...DOWN], [['say', 1.4], ['wait', 1.6], ...pleased])
  } },
  call_aluhut_2: { ...rings('aluhut', 'east1', [['pose', 'look', 'paper'], ['emote', '!', 2], ['wait', 2.4], ['pose', 'call', null], ['say', 2.4]], { things: [thing('printer', 'og3', 606, 117, { feeds: true, depth: 134 })], line: { floor: 'og3', x: 578, y: 134, w: 104, empty: true } }), after: {
    0: both([['pose', 'yell'], ['emote', 'anger', 2.8], ['say', 3], ...slams], [['say', 0.8], ...earful(3.4), ...sigh]),
    1: both([['emote', 'idea', 2], ['say', 1.4], ['pose', 'idle'], ['wait', 0.8], ['hide']], [['say', 1.2], ['wait', 2], ...pleased], { extras: { foiled: { look: 'foilhat', ...DESK.east1, sit: true, hidden: true } }, play: { foiled: [['wait', 4], ['show'], ['gest', 'thumbs', 1.8], ['emote', 'note', 2.4], ['wait', 1.4], ['pose', 'lean']] } })
  } },
  // Erna, the closed internet and the letter in the tray
  call_erna_1: { ...rings('erna', 'open3', [...puzzled, ['emote', 'sad', 2]]), after: {
    0: toOpen([['face', 1], ['pose', 'push'], ['wait', 2.4], ['pose', 'idle'], ['gest', 'thumbs', 1.4], ['wait', 2.6], ['pose', 'drink', 'chocolate']], { play: { caller: [['pose', 'idle'], ['wait', 5.4], ['emote', 'heart', 2.6], ['pose', 'show', 'chocolate'], ['wait', 2.4], ['pose', 'idle', null]] } }),
    1: both([['pose', 'wash'], ['wait', 1.4], ['emote', '?', 2], ['pose', 'call'], ['say', 1.6], ['wait', 1.4], ['again']], [['say', 2], ['wait', 2], ['emote', '...', 2], ['say', 2], ['wait', 1.4], ['pose', 'sleep'], ['emote', 'anger', 2.4]])
  } },
  call_erna_2: { ...rings('erna', 'open3', [['emote', '!', 1.8], ['say', 1.8], ['pose', 'push', 'mail'], ['wait', 2], ['emote', '?', 2], ['pose', 'call', null], ['say', 1.8]], { things: [thing('printer', 'og3', 222, 117, { led: '#ff6b5a', blinks: true, depth: 134 })] }), after: {
    0: both([['wait', 1.4], ['emote', 'note', 2.6], ['gest', 'cheer', 1.2], ['wait', 1.6], ...DOWN], [['say', 1.4], ['wait', 1.4], ...pleased]), 1: both([['wait', 4], ['emote', 'idea', 1.8], ['wait', 1], ['emote', 'note', 2.6], ['say', 1.4], ...DOWN], explains(2, ['emote', 'note', 2.6], ['gest', 'cheer', 1.4], ['wait', 1.4], ...DOWN))
  } },
  // he rings himself, from later
  call_time_1: { play: { mueller: [['emote', '?', 2.2], ['wait', 1], ['gest', 'callaway', 2], ['wait', 2.4], ['emote', '!', 2]] }, after: {
    0: both(null, [['say', 1], ['wait', 1.6], ['emote', '!', 1.8], ['pose', 'show', 'handset'], ['wait', 3], ...DOWN]), 1: both(null, [['pose', 'idle'], ['face', -1], ['wait', 1.4], ['face', 1], ['emote', '?', 2], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'type', null]])
  } },
  call_time_2: { play: { mueller: [['emote', '!', 2], ['wait', 2.4], ['emote', '...', 2.4]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 1.4], ['pose', 'lean'], ['emote', 'note', 2.4]]),
    1: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 1.4], ['emote', '!', 2], ['pose', 'idle'], ['wait', 1.4], ['pose', 'yell'], ['wait', 1], ['pose', 'type'], ['emote', 'sweat', 3]], { line: { floor: 'ug', x: 640, y: 128, w: 96 }, things: [thing('fire', 'ug', 628, 118, { w: 26, h: 16, depth: 130, late: 2 }), thing('smoulder', 'ug', 640, 92, { much: 0.6, late: 2 }), thing('sootmark', 'ug', 626, 117, { depth: 124, late: 2.6 })] })
  } },
  call_recruit_1: { play: { mueller: [['emote', '?', 2], ['wait', 2], ...earful(2)] }, nodes: {
    no_english: { play: { mueller: [['say', 1], ['wait', 1.4], ['emote', '!', 1.6], ['wait', 1.4], ['emote', 'money', 2.4]] } },
    yes_job: { play: { mueller: [['say', 1.2], ['emote', 'heart', 1.8], ['wait', 1.6], ['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.4], ['pose', 'call', null], ['emote', 'sweat', 2]] } },
    loyal: { play: { mueller: [['say', 1.4], ['wait', 1.4], ['emote', '?', 1.6], ['wait', 1], ['pose', 'show', 'handset'], ['wait', 1.6], ['pose', 'idle', null], ['emote', '...', 2]] } }
  }, after: {
    res_money: both(null, [['say', 1], ['emote', 'money', 2.4], ['wait', 1.6], ...pleased]), res_hacker: both(null, [['say', 1.4], ['pose', 'idle'], ['pose', 'lean'], ['wait', 2.4], ['emote', '?', 2.4], ['pose', 'idle'], ['face', -1], ['wait', 1.2], ['face', 1], ['pose', 'type']], { holds: 5 }),
    res_printer: both(null, [['say', 1.4], ['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.8], ...sigh]), res_nothing: both(null, [['pose', 'idle'], ['gest', 'shrug', 1.6], ['wait', 1.4], ['pose', 'drink', 'mug'], ['wait', 3], ['pose', 'type', null]])
  } },
  call_fbi_1: { play: { mueller: [['wait', 1], ['emote', '!', 2], ['wait', 1.6], ['gest', 'callchest', 2], ['face', -1], ['wait', 1], ['face', 1], ['wait', 1.2], ['emote', 'sweat', 2.8]] }, after: {
    joke: both(null, [['emote', 'sweat', 2.4], ['say', 1.4], ['pose', 'idle'], ['wait', 1], ['pose', 'type'], ['wait', 3], ['emote', '...', 2.6]], { holds: 5 }), paranoid: both(null, [['pose', 'idle'], ['emote', '!', 1.6], ['pose', 'inspect', 'card'], ['wait', 1.6], ['pose', 'drink', 'card'], ['wait', 3], ['pose', 'idle', null], ['emote', 'sad', 2.6]], { holds: 7 })
  } },
  // fifteen boxes, downstairs
  call_pizza_wrong: { ...ringsAt('courier', 'eg', 478, 144, 'phone', [...puzzled, ['face', 1], ['wait', 1], ['face', -1], ['say', 1.6]], { w: 96, things: [thing('pizzas', 'eg', 494, 146, { n: 8 }), thing('pizzas', 'eg', 516, 148, { n: 7 })], line: { floor: 'eg', x: 496, y: 134, w: 96, empty: true } }), nodes: {
    // down the stairs to him, and the boxes over
    steal_pizza: goes('eg', 450, 147, [['face', 1], ['emote', 'heart', 1.8], ['say', 1.2], ['wait', 1], ['pose', 'push'], ['wait', 0.6], ['pose', 'carry', 'pizzaboxes'], ['wait', 1], ['emote', 'note', 2]], { from: -76, cx: 486, line: { floor: 'eg', x: 496, y: 134, w: 96, empty: true }, play: { caller: [['pose', 'idle', null], ['emote', 'sweat', 2.4], ['wait', 1], ['face', -1], ['wait', 0.8], ['pose', 'show', 'paper'], ['say', 1.8], ['wait', 0.4], ['face', 1], ['pose', 'push', null], ['wait', 0.5], ['pose', 'carry', 'pizzaboxes'], ['face', -1], ['wait', 1], ['pose', 'idle', null], ['emote', 'sweat', 2.4]] }, things: [thing('pizzas', 'eg', 494, 146, { n: 8, lasts: 4.4 }), thing('pizzas', 'eg', 494, 146, { n: 3, late: 4.4 }), thing('pizzas', 'eg', 516, 148, { n: 7 })] })
  }, after: {
    // in two goes, as many as he can carry
    res_honest: both([['emote', 'anger', 2.6], ['say', 1.2], ['pose', 'push', null], ['wait', 0.8], ['pose', 'carry', 'pizzaboxes'], ['speed', 40], ['to', 480, 152], ['to', 566, 152], ['hide'], ['wait', 1], ['pose', 'idle', null], ['show'], ['to', 502, 152], ['face', 1], ['pose', 'push'], ['wait', 0.8], ['pose', 'carry', 'pizzaboxes'], ['emote', 'anger', 2], ['to', 566, 152], ['hide']], [['pose', 'idle'], ['wait', 1], ['emote', 'sad', 2.6], ['pose', 'type']], { holds: 11, line: { floor: 'eg', x: 504, y: 140, w: 108, empty: true }, things: [thing('pizzas', 'eg', 494, 146, { n: 8, lasts: 2.2 }), thing('pizzas', 'eg', 494, 146, { n: 3, late: 2.2, lasts: 6.6 }), thing('pizzas', 'eg', 516, 148, { n: 7, lasts: 8.8 })] }),
    res_food_coma: { holds: 10, silent: true, line: null, things: [thing('pizzas', 'og2', 642, 138, { n: 6 }), thing('pizzas', 'og2', 666, 141, { n: 5 })], people: KEVIN, extras: { e1: onIt('clerk1', 626, 142, { pose: 'drink', prop: 'pizza', dir: 1, owns: true }), e2: onIt('gossip2', 734, 142, { pose: 'cheer', dir: -1 }) }, view: { x: 664, z: 2, y: 110 }, play: { mueller: [['pose', 'cheer', null], ['wait', 1.4], ['pose', 'drink', 'pizza'], ['wait', 3], ['pose', 'sleep', null], ['emote', 'zzz', 4], ['wait', 4], ['emote', 'zzz', 4]], kevin: [['wait', 1], ['pose', 'cheer'], ['wait', 1], ['pose', 'drink', 'pizza'], ['wait', 4], ['emote', 'heart', 2]], e1: [['wait', 2], ['emote', 'heart', 2.4]], e2: [['wait', 1.6], ['pose', 'drink', 'pizza'], ['wait', 3], ['gest', 'thumbs', 1.4]] } }
  } },
  // Frau Jablonski in purchasing
  call_pw_reset_grind: { ...rings('jablonski', 'east2', alarmed), after: {
    0: both([['wait', 1], ['emote', '!', 1.6], ['wait', 1], ['emote', 'heart', 2.6], ['say', 2], ...DOWN], [['say', 1.4], ['wait', 2.4], ...pleased]), 1: both([['pose', 'type'], ['wait', 3], ['emote', '?', 2], ['wait', 2], ['again']], [['say', 2], ['wait', 1], ['say', 2], ['emote', '...', 2], ['wait', 1], ['say', 2], ['wait', 1], ...sigh]), 2: both([['emote', 'sad', 2.4], ['say', 1.4], ['wait', 1], ['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.6], ['pose', 'idle', null]], pleased)
  } },
  call_excel_hell: { ...rings('wuttke', 'open3', [...angry, ['say', 2.4]]), after: {
    0: both([['emote', 'idea', 1.8], ['say', 1], ['pose', 'idle'], ['pose', 'lean'], ['wait', 4], ['emote', 'note', 2]], [['say', 1.4], ['wait', 1], ...pleased]), 1: both([['wait', 3], ['emote', '?', 2], ['wait', 3], ['emote', '?', 2], ['wait', 4], ['emote', '!', 1.6], ...DOWN], explains(4, ['emote', 'sad', 2.4], ...DOWN)), 2: both(slams, [['say', 1], ['wait', 1.4], ['pose', 'show', 'handset'], ['wait', 1.6], ...DOWN])
  } },
  call_nato_1: { ...rings('jablonski', 'east2', [['pose', 'look', 'paper'], ['say', 2], ['emote', '?', 2], ['say', 2], ['pose', 'call', null], ['say', 1.4]], { play: { mueller: [['gest', 'calldoodle', 3.4], ['wait', 3.4], ['emote', '...', 2.4], ['gest', 'callbrow', 2.4], ['wait', 3], ['gest', 'calldoodle', 4], ['wait', 2], ['emote', '...', 2.4], ['wait', 2]] } }), after: {
    res_nato_teach: both([['wait', 4], ['emote', 'anger', 2.4], ['say', 1.4], ...DOWN], explains(3, ...DOWN), { holds: 6 }), res_nato_suffer: both([['say', 3], ['wait', 1], ['say', 3], ...DOWN], [['emote', '...', 2.4], ['wait', 3], ['emote', 'anger', 2.4], ['wait', 2], ['pose', 'sleep']], { holds: 6 }),
    res_nato_reset: both([['emote', '?', 2], ['pose', 'idle'], ['pose', 'type']], cross), res_nato_hangup: both([['pose', 'show', 'handset'], ['emote', '?', 2.4], ['wait', 2], ['pose', 'idle', null]], [['pose', 'idle'], ['emote', 'sad', 2.8], ['wait', 1.4], ['pose', 'sleep']])
  } },
  // the manager looks for a key
  call_any_key_1: { ...rings('manager', 'ante', [['pose', 'inspect'], ['emote', '?', 2], ['wait', 1.6], ['pose', 'kick'], ['wait', 1.4], ['pose', 'call'], ['emote', 'anger', 2], ['say', 2.6]]), after: {
    0: both([['wait', 1], ['pose', 'kick'], ['wait', 0.6], ['pose', 'idle'], ['emote', '!', 1.8], ['wait', 1], ['pose', 'call'], ['say', 2], ...DOWN], [['say', 1.2], ['wait', 3], ...sigh]), 1: both([['emote', '!', 1.6], ['emote', 'anger', 2.6], ['say', 3], ['pose', 'idle'], ['pose', 'cross']], [['say', 1.4], ['wait', 2], ['emote', 'note', 2], ...pleased, ['emote', 'money', 2]]), 2: both([['wait', 2.4], ['emote', '!', 1.6], ...DOWN], [['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['emote', 'sad', 2.4], ['wait', 1], ['pose', 'type']])
  } },
  // close all windows, please
  call_physical_window_1: { ...rings('schulze', 'open3', [...puzzled, ['emote', 'anger', 2]], { line: { floor: 'og3', x: 214, y: 126, w: 122, empty: true }, things: [OPENPANE()] }), nodes: {
    // the handset down, over to the glass, and back
    window_closed: { things: [OPENPANE({ lasts: 3.4 })], play: { caller: [['pose', 'idle'], ['stand'], ['speed', 40], ['to', 250, 135], ['face', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['wait', 0.4], ['home'], ['pose', 'call'], ['say', 1.8], ['emote', 'sweat', 2.4], ['wait', 1.4], ['emote', '?', 2]], mueller: [['wait', 1], ['emote', '?', 2], ['wait', 1.4], ['pose', 'show', 'handset'], ['emote', '!', 2], ['wait', 1.4], ['pose', 'call', null]] } }
  }, after: {
    res_remote_fix: both([['wait', 3], ['emote', 'heart', 2.2], ...DOWN], works, { holds: 5 }), res_facepalm: both([['emote', '?', 2.4], ['wait', 2], ['emote', '!', 1.6], ['wait', 1], ['emote', 'sweat', 2]], [['pose', 'idle'], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'call'], ['say', 3], ['wait', 1], ['say', 2], ...DOWN], { holds: 6, things: [] }),
    res_troll_window: both([['pose', 'idle'], ['emote', 'sweat', 2.6], ['wait', 1.4], ['pose', 'wave', 'paper'], ['wait', 3], ['emote', 'sweat', 2.6], ['wait', 1], ['again']], pleased, { holds: 7, things: [], line: { floor: 'og3', x: 218, y: 130, w: 100, empty: true } })
  } },
  // a hologram, for Herr Tanaka
  call_markus_ambush_1: { extras: { tanaka: onOg1('consultant', 549, 139, { dir: 1, sit: true, owns: true }), inv1: onOg1('cfo', 611, 139, { dir: -1, sit: true, owns: true }), inv2: onOg1('lady', 628, 144, { dir: -1 }) }, line: { floor: 'og1', x: 584, y: 136, w: 112, empty: true }, play: { markus: [['say', 2.8], ['gest', 'show', 1.6], ['say', 2.4], ['emote', '?', 2]], tanaka: [['wait', 4], ['pose', 'cross'], ['wait', 3], ['pose', 'idle']], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, [['say', 2], ['wait', 2], ['pose', 'idle'], ['wait', 1], ['emote', 'sweat', 3], ['pose', 'type']], { play: { markus: [['pose', 'cheer', null], ['emote', 'heart', 2.4], ['wait', 1.6], ['pose', 'idle'], ['say', 2]], tanaka: [['wait', 2], ['gest', 'thumbs', 1.8], ['emote', 'money', 2.2]], inv1: [['wait', 2.4], ['gest', 'cheer', 1.4]], inv2: [['wait', 3], ['gest', 'cheer', 1.4]] } }),
    1: both(null, [['say', 2], ['wait', 2], ...earful(2.4), ...DOWN], { play: { tanaka: [['wait', 1.4], ['emote', '...', 2], ['stand'], ['to', 516, 146], ['hide']], markus: [['wait', 1], ['emote', '!', 1.8], ['wait', 2], ['pose', 'yell', null], ['emote', 'anger', 2.6], ['say', 2.4]], inv1: [['wait', 1], ['emote', '?', 2]], inv2: [['wait', 3], ['to', 656, 146], ['hide']] } }),
    2: both(null, [['say', 2.4], ['wait', 2], ...pleased], { play: { markus: [['emote', 'sweat', 2.4], ['wait', 3], ['emote', 'heart', 2.2], ['gest', 'thumbs', 1.6]], tanaka: [['wait', 2], ['emote', 'note', 2.4], ['say', 1.8]], inv1: [['wait', 3], ['gest', 'cheer', 1.2]] } })
  } },
  // forty minutes of spirit animals
  call_chantal_hostage_1: { things: [thing('stink', 'og4', 762, 91, { w: 8, col: '88,96,112', depth: 170 })], line: { floor: 'og4', x: 760, y: 130, w: 110, empty: true }, play: { torben: [['pose', 'show', 'incense'], ['say', 3], ['wait', 1.4], ['say', 3], ['emote', 'note', 2], ['wait', 1.6], ['again']], chantal: [['emote', 'sweat', 2.4], ['say', 2], ['emote', 'sad', 2.4]] }, after: {
    0: { ...EVACUATED, extras: { ...EVACUATED.extras, out2: onEg('chantal', 576, 168, { dir: 1, owns: true }) }, play: { ...EVACUATED.play, chantal: [['hide']], torben: [['hide']], out2: [['emote', 'heart', 2.6], ['pose', 'cheer'], ['wait', 2], ['pose', 'phoneup', 'phone'], ['wait', 4], ['again']] } },
    1: both(null, pleased, { play: { chantal: [['emote', 'sad', 3], ['pose', 'idle', null], ['wait', 2], ['emote', '...', 2.6]] } }),
    2: both(null, [['pose', 'idle'], ['pose', 'phone', 'phone'], ['pose', 'yell', 'phone'], ['emote', '!', 2], ['say', 2], ['pose', 'idle', null], ['emote', 'note', 2], ['wait', 1], ['pose', 'type']], { line: { floor: 'og4', x: 760, y: 130, w: 110 }, play: { chantal: [['wait', 2.4], ['emote', '!', 1.4], ['stand'], ['pose', 'yell', null], ['say', 1.4], ...runTo(706, 142, 70)], torben: [['wait', 5], ['emote', '?', 2.4], ['gest', 'shrug', 1.6]] } })
  } },
  // the pointer that is none
  call_boss_laser_1: { things: [thing('glow', 'og1', 584, 66, { w: 2, h: 2, col: '255,40,30', a: 1, steady: true, depth: 3 })], extras: { i1: onOg1('cfo', 549, 139, { dir: 1, sit: true, owns: true }), i2: onOg1('consultant', 611, 139, { dir: -1, sit: true, owns: true }) }, line: { floor: 'og1', x: 582, y: 132, w: 104, empty: true }, play: { wichtig: [['emote', 'anger', 2.4], ['say', 2.6], ['pose', 'push', 'key'], ['wait', 2], ['pose', 'phone', 'phone'], ['say', 2]], i1: [['wait', 4], ['emote', '...', 2]], i2: [['wait', 2], ['emote', '?', 2]] }, after: {
    0: both(null, [['say', 1.6], ['wait', 3], ...pleased], { things: [], play: { wichtig: [['emote', '...', 2], ['wait', 1.8], ['emote', '!', 1.6], ['pose', 'idle', null], ['wait', 1], ['face', -1], ['say', 1.2], ['face', 1], ['pose', 'point'], ['say', 2]] } }),
    1: both(null, [['say', 1], ['wait', 2], ...earful(4), ...sweats], { things: [], play: { wichtig: [['pose', 'push', null], ['wait', 1.4], ['emote', '!', 2], ['wait', 1], ['pose', 'yell'], ['emote', 'anger', 2.8], ['say', 3]], i1: [['wait', 3], ['emote', '...', 2]], i2: [['wait', 4], ['gest', 'shrug', 1.4]] } }),
    2: both(null, [['pose', 'wash'], ['wait', 3], ['emote', '?', 2], ['wait', 2], ['pose', 'push'], ['wait', 1], ['emote', 'sweat', 2], ['again']], { play: { wichtig: [['pose', 'point'], ['say', 2], ['pose', 'yell', 'phone'], ['say', 1.2], ['wait', 1], ['again']], i1: [['wait', 6], ['gest', 'thumbs', 1.4]] } })
  } },
  // ten minutes left of the budget
  call_elster_budget_trap_1: { play: { elster: [['say', 2.8], ['face', 1], ['say', 2.4], ['pose', 'look', 'folder'], ['wait', 2], ['pose', 'call', null]], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 4], ['emote', 'idea', 2], ['wait', 2], ['emote', 'sweat', 2]], { play: { elster: [['wait', 4], ['emote', '!', 2], ['wait', 1], ['pose', 'call'], ['emote', 'anger', 2.4], ['say', 3]] } }),
    1: both(null, pleased, { play: { elster: [['say', 1.6], ['emote', 'note', 2], ...DOWN] } }),
    2: toDesk('elster', [['pose', 'reach'], ['wait', 0.8], ['pose', 'write', 'paper'], ['wait', 2.4], ['pose', 'cheer', 'paper'], ['emote', 'sweat', 3], ['wait', 2], ['pose', 'idle', null]], { play: { elster: [['pose', 'look', 'paper'], ['wait', 3], ['emote', '!', 1.8], ['pose', 'idle', null], ['wait', 4], ['gest', 'shrug', 1.4]] } })
  } },
  // a jet across the server room
  call_egon_cooling_trap_1: { things: [thing('jet', 'ug', VALVE.x + 1, VALVE.y, { to: 668, fall: 12, depth: 150 }), thing('puddle', 'ug', COOLANT.x, COOLANT.y, { w: COOLANT.w - 10, grows: 10 })], line: { floor: 'ug', x: 716, y: 130, w: 140 }, play: { egon: [['pose', 'yell', 'phone'], ['emote', '!', 2], ['say', 3], ['pose', 'phone', 'phone'], ['say', 2.4]], mueller: earful(3) }, after: {
    0: both(null, oops, { things: [thing('puddle', 'ug', COOLANT.x, COOLANT.y, { w: COOLANT.w }), ...alarmAt(600), thing('dead', 'ug', 656, 0, { n: 2, late: 3, depth: 2 })], play: { egon: [['pose', 'push', null], ['wait', 2], ['pose', 'idle'], ['gest', 'thumbs', 1.8], ['wait', 1.6], ['emote', 'sweat', 2]] } }),
    1: goes('ug', 560, 138, [['pose', 'push'], ['wait', 1.2], ['to', 592, 138], ['pose', 'push'], ['wait', 1.2], ['to', 624, 138], ['pose', 'push'], ['wait', 1.2], ['emote', 'sweat', 2.4], ['to', 654, 138], ['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['emote', 'sweat', 2.6]], { from: -50, cx: 648, z: 1.6, things: [thing('jet', 'ug', VALVE.x + 1, VALVE.y, { to: 688, fall: 12, depth: 150 }), thing('puddle', 'ug', COOLANT.x, COOLANT.y, { w: COOLANT.w, grows: 4 }), ...[[536, 2, 3.6], [596, 1, 6], [626, 1, 8.4], [656, 2, 11]].map(([x, n, late]) => thing('dead', 'ug', x, 0, { n, late, depth: 124 }))], play: { egon: [['pose', 'shiver', null], ['emote', '!', 2], ['wait', 3], ['pose', 'yell'], ['say', 1.4], ['again']] } }),
    2: both(null, [['wait', 4], ['emote', '!', 2], ['pose', 'idle'], ['stand'], ['emote', 'sweat', 3]], { things: [thing('puddle', 'ug', COOLANT.x, COOLANT.y, { w: COOLANT.w }), thing('tapedvalve', 'ug', VALVE.x, VALVE.y, { depth: 150, late: 2 }), thing('zap', 'ug', VALVE.scorch.x, VALVE.scorch.y, { late: 4, lasts: 6, depth: 150 }), thing('scorch', 'ug', VALVE.scorch.x, VALVE.scorch.y, { depth: 124, late: 4.4 }), thing('jet', 'ug', VALVE.x + 1, VALVE.y, { to: 660, fall: 12, late: 4, depth: 150 })], play: { egon: [['emote', 'anger', 2], ['pose', 'push', 'tape'], ['wait', 3.4], ['emote', '!', 2], ['pose', 'cheer', null], ['speed', 70], ['to', 716, 144], ['pose', 'shiver']] }, blackout: { at: 4.8 }, dark: { ug: [4.8, 99] } })
  } },
  call_gabi_gossip_1: { play: { gabi: [['face', -1], ['wait', 0.6], ['face', 1], ['say', 2.6], ['emote', 'sweat', 2.4], ['say', 2]] }, after: {
    0: both(null, [['pose', 'chat', 'phone'], ['wait', 2.4], ['say', 2], ['emote', '...', 2.4], ['wait', 2], ['say', 2], ['again']], { play: { gabi: [['wait', 3], ['emote', '!', 1.6], ['pose', 'call'], ['wait', 2], ['emote', 'note', 2]] } }),
    1: both(null, [...DOWN, ['wait', 6], ['emote', 'sweat', 2.6]], { line: { floor: 'eg', x: 440, y: 136, w: 104 }, extras: { lady: onEg('lady', 516, 148, { dir: -1 }) }, play: { gabi: [['emote', 'anger', 2], ['pose', 'idle'], ['wait', 3], ['say', 1.8], ['wait', 1], ['emote', '!', 2]], lady: [['wait', 1], ['to', 456, 150], ['wait', 4.6], ['emote', 'sad', 3], ['speed', 64], ['to', 530, 150]] } }),
    2: both(null, [...works, ['wait', 3], ['emote', '!', 2], ['emote', 'sweat', 2.6]], { line: { floor: 'eg', x: 440, y: 136, w: 104 }, extras: { lady: onEg('lady', 516, 148, { dir: -1 }) }, play: { gabi: [['emote', 'heart', 2], ['pose', 'idle'], ['wait', 5], ['say', 2], ['emote', 'note', 2]], lady: [['wait', 1.6], ['to', 456, 150], ['wait', 3.4], ['emote', 'note', 2.4], ['say', 2]] } })
  } },
  // the domain, the card, the casino
  call_domain_1: { play: { mueller: [['wait', 2], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.4]] }, after: {
    0: both(null, [['pose', 'show', 'card'], ['wait', 2], ['pose', 'push', null], ['wait', 2], ['emote', 'note', 2.4], ...pleased]), 1: both(null, [['say', 2.4], ['wait', 1.4], ['emote', 'anger', 2], ['say', 2.6], ['wait', 1.4], ['say', 2], ['pose', 'idle'], ['pose', 'sleep'], ['emote', '...', 2.4]]), 2: both(null, [['pose', 'idle'], ['gest', 'shrug', 1.6], ['wait', 1.4], ['pose', 'lean']])
  } },
  call_domain_2a: { play: { mueller: [['emote', '!', 2], ['wait', 2.4], ['gest', 'callbrow', 3], ['emote', 'sweat', 2.8], ['wait', 3.2]] }, after: {
    0: both(null, [['pose', 'idle'], ['emote', '!', 1.6], ['wait', 1], ['emote', 'sweat', 3], ['face', -1], ['wait', 1.4], ['face', 1], ['pose', 'type']]), 1: both(null, [['say', 2], ['wait', 2.4], ['emote', 'note', 2], ...pleased])
  } },
  call_domain_2b: { play: { mueller: [['wait', 1.4], ['emote', 'heart', 1.8], ['wait', 2], ['gest', 'callbrow', 2.6], ['emote', 'money', 2.2], ['wait', 2.8]] }, after: { 0: both(null, [['say', 1], ['emote', 'money', 2.2], ...sigh]), 1: both(null, [['pose', 'yell', 'handset'], ['emote', 'anger', 2.4], ['say', 2.6], ['wait', 1], ['pose', 'idle', null], ['wait', 1], ['emote', '!', 2], ['pose', 'type'], ['emote', 'sweat', 2.6]]) } },
  call_domain_2c: { play: { mueller: earful(4) }, after: { 0: both(null, [['say', 1.4], ...earful(3), ['emote', 'money', 2.2], ...sweats]), 1: both(null, [['emote', 'sweat', 1.8], ['say', 2.6], ['wait', 2], ['emote', 'note', 2.4], ...pleased]) } },
  // the fridge rings
  call_fridge_1: { play: { mueller: [['emote', '?', 2.4], ['wait', 2], ['pose', 'show', 'handset'], ['wait', 2], ['pose', 'call', null]] }, line: { floor: 'og2', x: 34, y: 118, w: 72 }, things: [thing('fridgetalks', 'og2', 19, 84, { depth: 108 }), thing('glow', 'og2', 14, 79, { w: 25, h: 17, col: '110,200,255', a: 0.35, depth: 108 })], after: {
    0: both(null, [['say', 1.4], ['emote', 'note', 2], ['pose', 'idle'], ['gest', 'cheer', 1], ['wait', 1.4], ['pose', 'type']]), 1: both(null, [['pose', 'look', 'paper'], ['say', 3.4], ['wait', 1.4], ['emote', 'heart', 2.2], ['pose', 'idle', null], ['wait', 1], ['pose', 'type']]),
    2: { line: null, silent: true, extras: { me: onIt('mueller', 130, 136, { dir: -1, speed: 46 }) }, shots: [{ floor: 'og2', x: 64, y: 112, z: 2, at: 1.5 }], play: { mueller: [['pose', 'idle'], ['wait', 0.4], ...runTo(560, 134)], me: [['wait', 1.4], ['to', 46, 129], ['face', -1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'wash', 'towel'], ['wait', 5], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]] }, things: [thing('fridgetalks', 'og2', 19, 84, { depth: 108 }), thing('fridgeopen', 'og2', 17, 120, { depth: 124, late: 3.8 })] }
  } },
  // ... and has bought milk
  call_fridge_2a: { things: [thing('boxes', 'eg', 566, 146, { n: 12, high: 3 })], line: { floor: 'eg', x: 560, y: 134, w: 112, empty: true }, play: { egon: [['emote', 'anger', 2.6], ['say', 2.8], ['face', 1], ['pose', 'point'], ['wait', 1.4], ['pose', 'phone', 'phone'], ['say', 2]] }, after: {
    0: both(null, pleased, { line: { floor: 'eg', x: 592, y: 154, w: 136, empty: true }, extras: { m1: onEg('clerk1', 620, 160, { dir: -1, owns: true }), m2: onEg('gossip1', 596, 164, { dir: 1 }), m3: onEg('tobias', 644, 162, { dir: -1, owns: true }) }, play: { egon: [['pose', 'idle', null], ['wait', 1], ['pose', 'drink', 'mug'], ['wait', 4], ['emote', 'heart', 2]], m1: [['pose', 'drink', 'mug'], ['wait', 3], ['emote', 'note', 2]], m2: [['wait', 1], ['pose', 'drink', 'mug'], ['wait', 4], ['emote', 'heart', 2]], m3: [['pose', 'cheer', 'mug'], ['wait', 1.6], ['pose', 'drink', 'mug']] } }),
    1: both(null, [['say', 2.4], ['wait', 1], ...sweats], { play: { egon: [['emote', '!', 2], ['wait', 1.4], ['face', 1], ['wait', 1], ['face', -1], ['gest', 'shrug', 1.6]] } })
  } },
  call_fridge_2b: { play: { elster: [['say', 2.4], ['emote', 'sad', 2], ['say', 2]] }, after: { 0: both(null, [['say', 1.2], ['wait', 2], ...sweats], { play: { elster: [['wait', 1], ...slams] } }), 1: both(null, [['say', 1.6], ['wait', 1.6], ...pleased], { play: { elster: [['wait', 1.4], ['emote', '...', 2.4], ['gest', 'shrug', 1.4], ['wait', 1.4], ...DOWN] } }) } },
  call_fridge_2c: { things: [thing('frost', 'og2', 22, 130, { w: 48, depth: 130 })], play: { wichtig: [['emote', 'sad', 2.4], ['say', 2], ['pose', 'show', 'iced'], ['wait', 2], ['pose', 'phone', 'phone'], ['emote', 'anger', 2], ['say', 2]] }, after: {
    0: both(null, [['say', 1.2], ['wait', 2], ...earful(2.4), ...sweats], { play: { wichtig: [['emote', '...', 2], ['wait', 1.8], ['emote', 'anger', 2.8], ['pose', 'yell', 'phone'], ['say', 2.6], ['pose', 'idle', null], ['pose', 'cross']] } }),
    1: { line: null, silent: true, extras: { me: onIt('mueller', 160, 138, { dir: -1, speed: 46, prop: 'hammer' }) }, shots: [{ floor: 'og2', x: 72, y: 112, z: 2, at: 1.5 }], things: [thing('frost', 'og2', 22, 130, { w: 48, depth: 130, lasts: 8 }), thing('zap', 'og2', 27, 90, { late: 5.6, lasts: 2, depth: 130 }), thing('shards', 'og2', 27, 90, { late: 5.6, floorY: 130, depth: 140 }), thing('puddle', 'og2', 40, 131, { w: 34, grows: 5, late: 7 })], play: { mueller: [['pose', 'idle'], ['wait', 0.4], ...runTo(560, 134)], wichtig: [['pose', 'idle', null], ['wait', 1], ['to', 92, 132], ['face', -1], ['wait', 5], ['emote', 'note', 2], ['gest', 'thumbs', 1.8]], me: [['wait', 2.4], ['to', 48, 134], ['face', -1], ['pose', 'kick', 'hammer'], ['wait', 2], ['pose', 'idle', 'hammer']] } }
  } },
  // Chantal, two likes, and what helps against it
  call_chantal_breakdown_1: { play: { chantal: [['pose', 'yell', 'handset'], ['emote', 'sad', 2.4], ['say', 2.2], ['pose', 'shiver'], ['wait', 1.6], ['pose', 'call', null], ['emote', 'sweat', 2.4], ['say', 2.4]], mueller: earful(3) }, after: {
    0: both(null, [['say', 1], ['wait', 1.6], ...earful(2.4), ...DOWN], { play: { chantal: [['wait', 1.4], ['pose', 'yell'], ['emote', 'anger', 2.8], ['say', 2.6], ...slams] } }),
    1: toDesk('chantal', [['pose', 'show', 'wrap'], ['wait', 1.6], ['pose', 'idle', null], ['wait', 6], ['emote', 'idea', 2]], { hand: 'wrap', play: { chantal: [['pose', 'idle'], ['emote', 'sad', 2.4], ['wait', 3.4], ['pose', 'push', 'wrap'], ['wait', 3], ['emote', '...', 2.4], ['wait', 3], ['emote', 'heart', 2.6]] } }),
    2: both(null, [['emote', '...', 2.4], ['wait', 4], ['say', 0.8], ['wait', 3], ['pose', 'sleep'], ['emote', 'zzz', 2.6], ['wait', 4], ['pose', 'call'], ['say', 0.8], ['wait', 2], ...sweats], { play: { chantal: [['say', 3], ['wait', 1], ['say', 3], ['emote', 'anger', 2], ['say', 3], ['wait', 1], ['emote', 'heart', 2.6], ...DOWN] } })
  } },
  call_chantal_breakdown_2a: { play: { chantal: [['pose', 'shiver', 'handset'], ['wait', 1.4], ['say', 2], ['pose', 'show', 'wrap'], ['wait', 2], ['pose', 'shiver', 'handset'], ['emote', 'sad', 2.4], ['say', 2]] }, after: {
    0: both(null, pleased, { line: { floor: 'ug', x: 646, y: 132, w: 104, empty: true }, people: { chantal: { floor: 'ug', x: 652, y: 139, dir: -1 }, wichtig: { floor: 'ug', x: 712, y: 139, dir: -1 } }, things: [thing('boxes', 'ug', 594, 136, { n: 4, high: 2 })], play: { chantal: [['pose', 'push', 'wrap'], ['wait', 4], ['emote', 'heart', 2.4], ['wait', 4], ['again']], wichtig: [['wait', 2.4], ['to', 682, 139], ['emote', 'note', 2], ['gest', 'thumbs', 1.8], ['say', 2]] } }),
    1: both(null, [['say', 1.4], ['wait', 2], ...sigh], { play: { chantal: [['wait', 1.4], ['emote', 'sad', 2.8], ['pose', 'shiver', null], ['wait', 2.4], ['pose', 'idle'], ['pose', 'type']] } })
  } },
  call_chantal_breakdown_2b: { play: { chantal: [['emote', 'heart', 2.4], ['say', 2.8], ['gest', 'cheer', 1.2], ['say', 1.6]], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.4]] }, after: {
    0: { play: { mueller: [['pose', 'lean', 'handset'], ['wait', 4], ['say', 0.8], ['wait', 5], ['emote', '...', 2.4], ['wait', 3], ['again']], chantal: [['say', 3], ['wait', 1], ['emote', 'sad', 2], ['say', 3], ['again']], wichtig: [['wait', 4], ['emote', '?', 2], ['to', 150, 136], ['emote', 'anger', 2.4], ['wait', 2], ['to', 320, 136], ['again']] }, people: { wichtig: { floor: 'og1', x: 320, y: 136, dir: -1 } } },
    1: both(null, [['say', 1.4], ['wait', 2], ...sigh], { play: { chantal: [['wait', 1.4], ['emote', '!', 1.4], ['say', 1.4], ...cries] } })
  } },
  // ... and Sabine from HR, with Chantal in tears beside her
  call_chantal_breakdown_2c: { line: { floor: 'og4', x: 90, y: 132, empty: true }, play: { hrclerk: [['say', 2.6], ['face', 1], ['emote', '...', 2], ['face', -1], ['say', 2]], chantal: [['emote', 'sad', 3], ['pose', 'shiver'], ['wait', 2], ['emote', 'sad', 3], ['again']] }, after: {
    // past Sabine to the one in tears, and into her hand
    0: goes('og4', 50, 141, [['face', 1], ['pose', 'push', 'bread'], ['wait', 1.6], ['pose', 'idle', null], ['wait', 0.4], ['to', 38, 141], ['face', 1], ['emote', 'sweat', 2.4]], { from: 100, cx: 90, hand: 'bread', line: { floor: 'og4', x: 90, y: 132, empty: true }, play: { hrclerk: [['pose', 'idle'], ['wait', 7], ['gest', 'thumbs', 1.4]], chantal: [['wait', 3.4], ['face', -1], ['emote', '...', 1.4], ['wait', 1.8], ['pose', 'drink', 'bread'], ['wait', 1.8], ['pose', 'drink', 'bread1'], ['wait', 1.6], ['pose', 'drink', 'bread2'], ['wait', 1.2], ['pose', 'idle', null], ['pose', 'point'], ['say', 2]] } }),
    1: both(null, [['say', 2], ['wait', 2], ...sweats], { play: { hrclerk: [['emote', '?', 2.4], ['wait', 1.6], ['pose', 'write', 'folder'], ['wait', 4], ['pose', 'idle', null], ['pose', 'type']], chantal: [['wait', 2], ['emote', 'anger', 2.6], ['pose', 'cross']] } })
  } },
  call_workout_2b: { play: { hrclerk: [['emote', 'anger', 2], ['say', 2.6], ['pose', 'look', 'folder'], ['wait', 2], ['pose', 'call', null], ['say', 2]], mueller: [['wait', 3], ['emote', 'sweat', 2.6]] }, after: {
    res_safe: both(null, sigh, { play: { hrclerk: [['emote', '...', 2.4], ['pose', 'write', 'folder'], ['wait', 3], ['pose', 'type', null]] } }), res_fail: both(null, [...DOWN, ['emote', '!', 2], ['wait', 1.6], ['emote', 'sweat', 2.6]], { play: { hrclerk: [['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.4], ['emote', 'anger', 2.4], ['pose', 'write', 'folder']] } })
  } },
  // icing on a lens
  call_dance_2c: { play: { mueller: [['emote', '!', 2], ...earful(3), ['emote', 'sweat', 2.4]] }, after: {
    res_hangup: both(null, [...DOWN, ['wait', 1], ['emote', 'sweat', 2.6]], { holds: 5, people: { wichtig: { floor: 'og5', x: 792, y: 132, dir: -1 } }, line: { floor: 'og5', x: 776, y: 132 }, play: { wichtig: [['pose', 'look', 'paper'], ['wait', 2], ['emote', '!', 1.8], ['wait', 1.4], ['emote', 'anger', 2.6], ['pose', 'yell', 'paper'], ['say', 2]] } }),
    res_lie: both(null, [['say', 0.6], ['pose', 'show', 'handset'], ['wait', 2], ...sweats])
  } },
  call_awkward_2c: { play: { hrclerk: [['pose', 'look', 'folder'], ['say', 2.6], ['emote', '...', 2], ['say', 2], ['pose', 'call', null]], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 1.6], ['emote', 'sweat', 2.4]] }, after: {
    res_hr_seminar: both(null, sigh, { play: { hrclerk: [['pose', 'write', 'folder'], ['wait', 4], ['pose', 'type', null]] } }), res_hr_boss: both(null, sweats, { play: { hrclerk: [['emote', 'anger', 2.2], ['pose', 'write', 'folder'], ['wait', 2.4], ['pose', 'idle', 'folder'], ['stand'], ['speed', 34], ['to', 170, 142]] }, holds: 5 })
  } },
  // Wuttke's new mouse goes BEEP
  // the mouse is the store's barcode scanner, and he scans what he is told to
  call_ergonomic_mouse_1: { ...rings('wuttke', 'open3', [...angry, ['pose', 'look', 'scanner'], ['wait', 1.2], ['emote', '!', 1.4], ['say', 2.2]], { things: SCANS(3.4, 5, 6.6, 8.2, 9.8) }), nodes: {
    wuttke_truth: { things: [], play: { caller: [['pose', 'look', 'scanner'], ['emote', '...', 2], ['wait', 1.4], ['pose', 'push', 'box'], ['wait', 1.2], ['pose', 'call', null], ['emote', 'sweat', 2]] } },
    wuttke_troll: { things: [thing('pic', 'og3', 213, 118, { p: 'beans', depth: 141 }), ...SCANS(0.6, 2.4, 4.2).map(s => ({ ...s, to: 6, down: 7 }))], play: { caller: [['pose', 'look', 'scanner'], ['wait', 0.8], ['emote', '!', 1.6], ['say', 2]] } },
    wuttke_troll_deep: { things: [thing('pic', 'og3', 213, 118, { p: 'stapler', depth: 141 }), ...SCANS(0.6, 2.4, 4.2).map(s => ({ ...s, to: 6, down: 8 }))], play: { caller: [['pose', 'look', 'scanner'], ['wait', 0.8], ['emote', 'heart', 2], ['say', 2.4]] } }
  }, after: {
    res_wuttke_solved: both([['emote', 'sweat', 2.4], ['pose', 'idle'], ['wait', 0.8], ['pose', 'carry', 'box'], ['wait', 2], ['pose', 'type', null]], [['pose', 'idle'], ['emote', '...', 2], ['wait', 1], ['pose', 'drink', 'mug'], ['wait', 2.4], ['pose', 'lean', null]], { things: [] }),
    res_wuttke_mad: both([['pose', 'yell', 'scanner'], ['emote', 'anger', 2.8], ['say', 2], ['pose', 'idle', null], ...slams], [...earful(2.4), ['emote', 'note', 2.2], ...DOWN], { things: [] }),
    res_wuttke_fun: both([['pose', 'look', 'scanner'], ['wait', 1.6], ['emote', '!', 1.4], ['wait', 1.4], ['pose', 'show', 'scanner'], ['wait', 1.2], ['pose', 'look', 'scanner'], ['wait', 1.6], ['emote', 'heart', 2], ['again']], [['pose', 'idle'], ['gest', 'cheer', 1.4], ['emote', 'note', 2.6], ['wait', 2], ['pose', 'lean']], { things: SCANS(0.4, 2.2, 5.4, 7) })
  } },
  // Markus at the customer's, twelve people looking at him
  call_markus_demo: { play: { mueller: [['emote', '!', 2], ['wait', 2], ['say', 1.4], ['emote', 'sweat', 2.4]] }, after: {
    res_quickfix: both(null, [...onTheKeys(4, ['wait', 2.4]), ['emote', 'note', 2.2], ['pose', 'idle'], ['wait', 0.6], ['pose', 'lean']]), res_repair: both(null, [...onTheKeys(7, ['wait', 2], ['emote', 'sweat', 2], ['wait', 3]), ['emote', 'idea', 2]], { holds: 5 }),
    res_shotgun: both(null, [...onTheKeys(4.4, ['wait', 2.8]), ['pose', 'idle'], ['pose', 'type'], ['wait', 1], ['emote', '...', 2.4]]), res_describe: both(null, [['say', 2.4], ['emote', '?', 2], ['wait', 1.4], ['say', 1.6], ['emote', 'idea', 2], ...DOWN], { holds: 5 })
  } },
  call_markus_demo_2a: { play: { mueller: [['wait', 1], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.6]] }, after: {
    0: { play: { mueller: [['pose', 'look', 'manual'], ['wait', 3], ['pose', 'type', null], ['wait', 4], ['emote', 'sweat', 2], ['wait', 3], ['emote', 'note', 2.4]] } },
    1: { people: { markus: { floor: 'og1', x: 806, y: 132, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'og1', x: 806, y: 132, people: 1 }, play: { mueller: [['pose', 'type'], ['wait', 2], ['pose', 'lean'], ['emote', 'note', 2]], markus: [['wait', 3], ['emote', '?', 2.4], ['wait', 2], ['emote', 'anger', 2.8]] } },
    2: toRouter(['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'show', 'cable'], ['wait', 2], ['pose', 'idle', null], ['gest', 'shrug', 1.6])
  } },
  // ... and how he tells it afterwards
  call_markus_demo_2b: { play: { markus: [['say', 2.4], ['gest', 'yell', 1], ['pose', 'show', 'phone'], ['say', 2], ['gest', 'cheer', 1.4], ['pose', 'idle', null], ['again']], mueller: [['wait', 3], ['emote', '...', 2.4]] }, after: {
    0: { play: { mueller: [['gest', 'point', 1.4], ['say', 1.6], ['wait', 3], ['emote', '...', 2]], markus: [['wait', 1.4], ['emote', '!', 1.6], ['wait', 1], ['emote', 'sad', 2.6], ['pose', 'cross'], ['say', 1.8], ['wait', 1], ['pose', 'idle'], ['speed', 26], ['go', 60, 4]] } },
    1: { play: { markus: [['emote', 'note', 2], ['gest', 'cheer', 1.4], ['say', 2], ['pose', 'show', 'bottle'], ['wait', 2.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]], mueller: [['pose', 'lean'], ['emote', 'note', 2], ['wait', 4], ['gest', 'thumbs', 1.2]] } },
    2: { play: { mueller: [['pose', 'type'], ['wait', 2], ['pose', 'write', 'clipboard'], ['wait', 5], ['pose', 'type', null]], markus: [['emote', '?', 2], ['wait', 2], ['gest', 'shrug', 1.6], ['wait', 1], ['emote', 'note', 2]] } }
  } },
  call_markus_demo_2c: { play: { mueller: [['wait', 1], ['emote', '!', 2], ['wait', 1.6], ['emote', 'sweat', 2.4]] }, after: {
    0: { people: KEVIN, line: { floor: 'og3', x: 190, y: 132, w: 96 }, extras: { inv: { look: 'kevin', floor: 'og3', x: 146, y: 140, dir: 1, speed: 30, prop: 'clipboard' } }, play: { kevin: [['pose', 'idle', 'clipboard'], ['hide']], inv: [['pose', 'write', 'clipboard'], ['wait', 2], ['to', 200, 140], ['pose', 'inspect', 'clipboard'], ['wait', 1.6], ['emote', '!', 1.6], ['pose', 'write', 'clipboard'], ['wait', 2], ['to', 240, 142], ['pose', 'inspect', 'clipboard'], ['wait', 1.4], ['emote', '!', 1.6]], mueller: [['pose', 'point'], ['wait', 1], ['pose', 'type']] } },
    1: { play: { mueller: [['pose', 'type'], ['wait', 4], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'type', null], ['emote', 'idea', 2]] } },
    2: { play: { mueller: [['pose', 'type'], ['wait', 3], ['pose', 'lean'], ['emote', 'note', 2.4], ['wait', 2], ['emote', 'sweat', 2]] } }
  } },
  // caller number thirty-eight
  call_hotline_queue: { play: { mueller: [['wait', 2], ['emote', 'sad', 2.4], ['wait', 2.6], ['gest', 'callbrow', 2], ['wait', 2.4], ['gest', 'calldrum', 3], ['emote', '...', 2.4], ['wait', 3.2]] }, after: {
    0: both(null, [['pose', 'lean', 'handset'], ['emote', 'note', 2], ['wait', 5], ['emote', 'note', 2], ['wait', 5], ['pose', 'call', null], ['emote', '!', 1.6], ['say', 1.4], ['emote', 'heart', 2.4]]), 1: both(null, [...DOWN, ['pose', 'lean'], ['emote', 'note', 2]]), 2: both(null, [...DOWN, ['wait', 4], ['pose', 'lean'], ['emote', '...', 2.4]])
  } },
  call_hotline_queue_2a: { play: { mueller: [['emote', '!', 1.6], ['wait', 1.4], ['say', 1], ['emote', 'heart', 2.4]] }, after: {
    0: both(null, [['say', 1], ['pose', 'idle'], ['wait', 0.6], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'show', 'paper'], ['wait', 1.6], ['pose', 'type', null], ['wait', 1], ['emote', 'sad', 2.4]]),
    1: both(null, [['say', 1.4], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'idle', null], ['emote', '...', 2], ['pose', 'type']]),
    2: both(null, [['say', 0.8], ['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'show', 'paper'], ['emote', 'heart', 2.2], ['wait', 1.4], ['face', -1], ['wait', 0.8], ['face', 1], ['pose', 'push', null], ['wait', 1], ['pose', 'type']])
  } },
  call_hotline_queue_2b: { play: { wichtig: [['say', 3], ['gest', 'show', 1.4], ['say', 2], ['emote', '?', 2]], mueller: [['wait', 1], ['emote', '!', 2], ['pose', 'show', 'phone'], ['wait', 2], ['emote', 'sweat', 2.6]] }, after: {
    0: { play: { mueller: [['pose', 'idle', null], ['pose', 'lean'], ['wait', 4], ['emote', 'zzz', 2.4], ['wait', 4], ['emote', '...', 2.4]], wichtig: [['say', 3], ['gest', 'point', 1.2], ['say', 3], ['wait', 1], ['gest', 'show', 1.4], ['say', 3], ['again']] } },
    1: { play: { mueller: [['pose', 'phone', 'phone'], ['say', 2], ['pose', 'show', 'phone'], ['say', 2.4], ['wait', 1], ['say', 2], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]], wichtig: [['emote', '!', 1.6], ['wait', 2], ['pose', 'cross'], ['wait', 4], ['emote', 'heart', 2.4], ['say', 1]] } },
    2: { play: { mueller: [['pose', 'phone', 'phone'], ['say', 1.4], ['wait', 2], ['say', 2], ['wait', 3], ['emote', 'note', 2], ['pose', 'idle', null]], wichtig: [['wait', 1], ['emote', '...', 2.4], ['pose', 'cross'], ['wait', 4], ['emote', 'anger', 2.4]] } }
  } },
  // dead, at fourteen hundred sharp
  call_hotline_queue_2c: { people: { markus: { floor: 'og2', x: 318, y: 132, dir: 1 } }, play: { markus: [['pose', 'yell'], ['emote', 'anger', 2.6], ['say', 3], ['wait', 1], ['again']], mueller: [['emote', '!', 1.8], ['wait', 2], ['emote', 'sweat', 2.6]] }, line: { floor: 'og2', x: 318, y: 132 }, after: {
    0: { ...toRouter(['pose', 'push', 'phone'], ['wait', 3], ['pose', 'idle', null], ['gest', 'thumbs', 1.6], ['emote', 'sweat', 2.2]), play: { ...toRouter(['pose', 'push', 'phone'], ['wait', 3], ['pose', 'idle', null], ['gest', 'thumbs', 1.6], ['emote', 'sweat', 2.2]).play, markus: [['wait', 4], ['emote', '...', 2]] }, line: null },
    1: { people: { elster: { floor: 'og1', x: 664, y: 132, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'og1', x: 664, y: 132, people: 1 }, play: { markus: [['emote', '...', 2], ['to', 246, 132], ['hide']], mueller: [['pose', 'type'], ['wait', 3], ['emote', 'note', 2]], elster: [['wait', 3], ['emote', '?', 2.4], ['pose', 'look', 'folder'], ['wait', 2], ['emote', 'anger', 2.2]] } },
    2: { play: { markus: [['pose', 'yell'], ['say', 2], ['wait', 1.4], ['again']], mueller: [['pose', 'call'], ['wait', 3], ['emote', 'sad', 2.6], ['wait', 3], ['emote', '...', 2.4], ['again']] } }
  } },
  // the boss's son, the second and third time
  call_junior_2a: { play: { mueller: [['emote', 'sweat', 2.4], ['wait', 1], ...earful(2.4)] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 4], ['emote', 'idea', 2], ['wait', 2], ['emote', '?', 2.2]]),
    1: { people: KEVIN, play: { mueller: [['pose', 'idle'], ['pose', 'point'], ['say', 1.8], ['pose', 'lean'], ['wait', 6], ['emote', 'sweat', 2.4]], kevin: [['wait', 1], ['emote', '?', 1.6], ['pose', 'call'], ['say', 2], ['emote', 'note', 2], ['say', 3], ['pose', 'idle'], ['pose', 'type'], ['emote', 'anger', 2]] } },
    2: both(null, [['pose', 'type', 'handset'], ['wait', 2], ...earful(3.4), ...DOWN, ['emote', 'note', 2]])
  } },
  call_junior_2b: { play: { wichtig: [['pose', 'cross'], ['say', 2.6], ['wait', 1.4], ['pose', 'idle'], ['say', 2]], mueller: [['wait', 3], ['emote', '!', 1.8], ['wait', 1.4], ['emote', 'sweat', 2.6]] }, after: {
    0: { play: { mueller: [['say', 2], ['pose', 'cross'], ['emote', 'note', 2]], wichtig: [['wait', 1.6], ['emote', '...', 3], ['wait', 2], ['emote', 'anger', 2.6], ['say', 2]] } },
    1: { play: { mueller: [['say', 3], ['gest', 'show', 1.4], ['say', 2], ['wait', 2], ['emote', '?', 2]], wichtig: [['wait', 3], ['emote', '...', 2], ['wait', 2], ['say', 2.2], ['gest', 'thumbs', 1.4]] } },
    2: { play: { mueller: [['emote', 'sweat', 2.8], ['say', 2], ['gest', 'shrug', 1.4], ['say', 2], ['wait', 1.4], ['emote', '!', 1.8]], wichtig: [['wait', 3], ['pose', 'cross'], ['emote', '?', 2], ['wait', 2], ['say', 2]] } }
  } },
  call_junior_2c: { play: { wichtig: [['emote', 'anger', 2], ['say', 2.6], ['gest', 'show', 1.4], ['say', 2]], mueller: [['wait', 2], ['emote', '!', 1.8], ['wait', 2], ['emote', 'sweat', 2.6]] }, after: {
    0: { play: { mueller: [['gest', 'shrug', 1.4], ['say', 2.4], ['wait', 1], ['emote', 'sweat', 2]], wichtig: [['wait', 3], ['pose', 'cross'], ['wait', 2], ['emote', 'note', 1.6], ['wait', 1], ['pose', 'idle'], ['speed', 22], ['go', -70, 4]] } },
    1: { play: { mueller: [['say', 1.6], ['gest', 'thumbs', 1.4], ['wait', 2], ['emote', 'sweat', 2.2]], wichtig: [['wait', 2], ['emote', 'heart', 2], ['gest', 'thumbs', 1.4], ['pose', 'write', 'clipboard'], ['wait', 3], ['pose', 'idle', null]] } },
    2: { play: { mueller: [['pose', 'write', 'paper'], ['wait', 2.4], ['pose', 'show', 'paper'], ['say', 3], ['wait', 1], ['pose', 'idle', null]], wichtig: [['wait', 3], ['pose', 'inspect'], ['wait', 2], ['pose', 'idle'], ['emote', 'money', 2.2], ['gest', 'thumbs', 1.6]] } }
  } },
  call_boss_tunnel_2a: { play: { mueller: [['wait', 1], ['emote', '?', 2], ['wait', 1.4], ['emote', '!', 2], ['wait', 1], ['emote', 'sad', 2.6]] }, after: {
    0: goes('og5', 712, 140, [['say', 2.4], ['gest', 'shrug', 1.4], ['wait', 1.6], ['say', 2], ['emote', '...', 2.4]], { cx: 736, play: { wichtig: [['wait', 4], ['emote', 'anger', 2.2], ['say', 2], ['pose', 'cross'], ['wait', 3], ['gest', 'shrug', 1.4]] }, people: { wichtig: { floor: 'og5', x: 748, y: 126, dir: -1, sit: true } } }),
    1: toEgon(126, [['face', 1], ['pose', 'push', 'cable'], ['wait', 2.4], ['pose', 'push', 'tape'], ['wait', 3], ['emote', '...', 2.4]], { cx: 152, play: { egon: [['pose', 'idle'], ['pose', 'show', 'cable'], ['say', 1.6], ['wait', 3], ['gest', 'thumbs', 1.4]] }, people: { egon: { floor: 'ug', x: 162, y: 134, dir: -1 } } }),
    2: toDesk('elster', [['say', 2], ['wait', 4], ['emote', 'heart', 2.4]], { people: { elster: { floor: 'og1', x: 664, y: 132, dir: 1, sit: true } }, play: { elster: [['pose', 'look', 'paper'], ['wait', 3], ['pose', 'idle', 'paper'], ['wait', 0.6], ['pose', 'look', 'paper'], ['wait', 3], ['emote', 'note', 2.4], ['pose', 'point', null], ['say', 2]] } })
  } },
  call_boss_tunnel_2b: { play: { mueller: [['wait', 1.4], ['pose', 'show', 'handset'], ['emote', '?', 2.2], ['wait', 1.6], ['pose', 'call', null], ['emote', '...', 2]] }, after: {
    0: both(null, [['say', 1.2], ['wait', 1.4], ['pose', 'idle'], ['emote', 'sweat', 2.6], ['wait', 1], ['pose', 'write', 'paper'], ['wait', 5], ['pose', 'type', null]]), 1: both(null, [['say', 1.6], ...works]), 2: both(null, [...DOWN, ['wait', 4], ['pose', 'call'], ['wait', 1], ...earful(2), ['emote', '!', 2], ...DOWN])
  } },
  // ticket 4711, fourteen attachments
  call_elster_excel_2a: { line: { floor: 'og1', x: 664, y: 132, people: 1 }, people: { elster: { floor: 'og1', x: 664, y: 132, dir: 1, sit: true, pose: 'type' } }, play: { elster: [['wait', 2], ['pose', 'look', 'folder'], ['wait', 3], ['pose', 'type', null]], mueller: [['wait', 2], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.4]] }, after: {
    0: { people: KEVIN, extras: { helper: { look: 'kevin', floor: 'og1', x: 600, y: 140, dir: 1, prop: 'box', speed: 34 } }, play: { mueller: [['pose', 'point'], ['say', 1.2], ['pose', 'type']], kevin: [['pose', 'idle', 'box'], ['hide'], ['wait', 12], ['show'], ['pose', 'show', 'cake'], ['say', 2]], helper: [['wait', 1], ['to', 640, 140], ['pose', 'tinker', null], ['wait', 3], ['pose', 'idle'], ['say', 2], ['emote', 'heart', 2]], elster: [['pose', 'idle'], ['wait', 4], ['pose', 'show', 'frame'], ['say', 2], ['emote', 'heart', 2.4], ['wait', 1], ['pose', 'show', 'cake'], ['wait', 1.4], ['pose', 'idle', null]] } },
    1: { play: { mueller: [['pose', 'type'], ['wait', 5], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'type', null], ['emote', '?', 2]], elster: [['wait', 6], ['emote', '...', 2], ['wait', 1], ['gest', 'thumbs', 1.4], ['pose', 'type']] } },
    2: { play: { mueller: [['pose', 'push'], ['wait', 0.8], ['pose', 'lean'], ['wait', 4], ['emote', '!', 2], ['pose', 'type'], ['emote', 'sweat', 2.4]], elster: [['wait', 1.6], ['emote', 'anger', 2.4], ['pose', 'phoneup', 'phone'], ['wait', 1.6], ['pose', 'type', null], ['wait', 2], ['pose', 'phoneup', 'phone'], ['wait', 1.4], ['pose', 'type', null]] } }
  } },
  // a marble cake between the racks
  call_elster_excel_2b: { things: CAKE_DOWN({ late: 4 }), play: { elster: [['pose', 'show', 'loaf'], ['say', 2.4], ['wait', 0.6], ['face', -1], ['pose', 'carry', 'loaf'], ['wait', 0.8], ['pose', 'idle', null], ['wait', 0.4], ['face', 'mueller'], ['emote', '...', 2.4]], mueller: [['emote', '?', 1.8], ['wait', 2.4], ['emote', 'heart', 2]] }, after: {
    0: { things: CAKE_DOWN(), play: { elster: [['pose', 'idle', 'marble'], ['wait', 0.8], ['pose', 'drink', 'marble'], ['wait', 1], ['pose', 'idle', 'marble'], ['say', 3], ['emote', 'heart', 2], ['say', 2.6]], mueller: [['pose', 'drink', 'marble'], ['wait', 1.4], ['pose', 'idle', 'marble'], ['wait', 1.6], ['pose', 'drink', 'marble'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 2], ['emote', '...', 2]] } },
    1: { things: CAKE_DOWN({ lasts: 2.4 }), play: { mueller: [['say', 1.4], ['wait', 0.6], ['pose', 'idle', 'marble'], ['wait', 1.6], ['pose', 'drink', 'marble'], ['wait', 2], ['pose', 'idle', 'marble'], ['emote', 'sad', 2.6]], elster: [['wait', 0.6], ['pose', 'reach', 'marble'], ['wait', 1.2], ['pose', 'idle', null], ['face', -1], ['wait', 0.5], ['pose', 'carry', 'loaf'], ['wait', 0.6], ['speed', 34], ['to', 524, 135], ['hide']] } },
    2: { things: CAKE_DOWN(), play: { elster: [['emote', 'heart', 2.6], ['pose', 'show', 'phone'], ['say', 2.6], ['wait', 1.4], ['say', 2.6], ['emote', 'heart', 2.4], ['again']], mueller: [['pose', 'inspect'], ['wait', 4], ['pose', 'idle'], ['emote', '...', 2], ['wait', 3], ['gest', 'thumbs', 1.4], ['again']] } }
  } },
  // the same voice again, offended this time
  call_phish_2a: { play: { mueller: [['emote', '!', 1.8], ['wait', 2], ...earful(2.4)] }, after: {
    0: both(null, [['say', 1], ...works, ['gest', 'thumbs', 1.4]]),
    1: both(null, pleased, { people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true, pose: 'call' } }, line: { floor: 'eg', x: 420, y: 124, people: 1 }, play: { gabi: [['emote', 'note', 2], ['say', 2], ['pose', 'yell', 'handset'], ['say', 1.6], ['pose', 'call', null], ['emote', 'note', 2.4], ['again']] } }),
    2: both(null, [...DOWN, ['wait', 3], ['emote', '?', 2], ['wait', 2], ['emote', '...', 2]], { extras: { caller: { look: 'clerk1', ...DESK.clerk1, sit: true, pose: 'call', prop: 'handset', owns: true } }, line: { ...DESK.clerk1, people: 1 }, play: { caller: [['wait', 2], ['emote', '?', 2], ['say', 1.6], ['wait', 1], ['pose', 'type', null], ['wait', 2], ['emote', 'note', 2]] } })
  } },
  // the appointment is only called »Klärung«
  call_phish_2b: { play: { mueller: [['wait', 1], ['emote', 'sweat', 2.8], ['wait', 3], ['emote', 'sad', 2.6]] }, after: {
    0: goes('og1', 520, 142, [['pose', 'show', 'paper'], ['say', 3], ['wait', 1], ['say', 2], ['pose', 'idle', null], ['emote', 'sweat', 2.6]], { cx: 566, people: { wichtig: { floor: 'og1', x: 611, y: 139, dir: -1, sit: true }, elster: { floor: 'og1', x: 549, y: 139, dir: 1, sit: true } }, play: { wichtig: [['pose', 'cross'], ['wait', 8], ['emote', '...', 2.2], ['say', 1.6]], elster: [['wait', 4], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'idle', null]] } }),
    1: goes('og1', 520, 142, [['say', 2], ['gest', 'shrug', 1.4], ['say', 1.6], ['wait', 1.4], ['emote', '!', 1.8], ['wait', 1], ['emote', 'sweat', 2.8]], { cx: 566, people: { wichtig: { floor: 'og1', x: 611, y: 139, dir: -1, sit: true }, elster: { floor: 'og1', x: 549, y: 139, dir: 1, sit: true } }, play: { elster: [['pose', 'cross'], ['wait', 6.6], ['pose', 'show', 'paper'], ['wait', 1.4], ['pose', 'cross', null]], wichtig: [['wait', 9], ['emote', '?', 1.8], ['pose', 'inspect'], ['wait', 1.4], ['pose', 'idle'], ['emote', 'anger', 2.6]] } }),
    2: toDesk('elster', [['emote', 'sweat', 2], ['say', 2.4], ['wait', 6], ['emote', 'heart', 2.4]], { people: { elster: { floor: 'og1', x: 664, y: 132, dir: 1, sit: true } }, play: { elster: [['wait', 5], ['emote', '...', 2], ['pose', 'call'], ['say', 2.4], ['wait', 2], ['say', 1.4], ['pose', 'idle'], ['pose', 'point'], ['say', 1.6]] } })
  } },
  // ---------- traps: voices from outside ----------
  call_falle_umfrage: { play: { mueller: [['emote', '?', 2.2], ['wait', 3], ['gest', 'callcord', 4], ['wait', 4], ['emote', '...', 2.4]] }, after: {
    0: both(null, explains(4, ['emote', 'note', 2], ...DOWN, ['wait', 2], ['emote', 'sweat', 2.4])), 1: both(null, [['say', 1], ['wait', 0.8], ...DOWN]), 2: both(null, [['say', 0.6], ['wait', 0.8], ['gest', 'thumbs', 1], ['say', 0.6], ['wait', 0.8], ['gest', 'thumbs', 1], ['say', 0.6], ...pleased])
  } },
  // a beamer, for all anybody knew
  call_falle_vorstand: { play: { mueller: [['wait', 1], ['pose', 'look', 'phone'], ['emote', '!', 2], ['wait', 3], ['emote', 'sweat', 2.6], ['wait', 2], ['pose', 'idle', 'phone']] }, after: {
    0: { people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true, pose: 'call' } }, line: { floor: 'eg', x: 420, y: 124, people: 1 }, play: { mueller: [['pose', 'call', null], ['say', 1.4], ['wait', 3], ['emote', 'idea', 2], ...DOWN], gabi: [['wait', 1.8], ['face', -1], ['wait', 0.6], ['face', 1], ['say', 2.4], ['emote', 'note', 2], ...DOWN] } },
    1: { people: { wichtig: { floor: 'og4', x: 250, y: 126, dir: 1 } }, extras: { b1: { look: 'cfo', floor: 'og4', x: 212, y: 144, dir: 1 }, b2: { look: 'lady', floor: 'og4', x: 288, y: 144, dir: -1 }, b3: { look: 'consultant', floor: 'og4', x: 224, y: 128, dir: 1 }, b4: { look: 'manager', floor: 'og4', x: 278, y: 128, dir: -1 } }, line: { floor: 'og4', x: 250, y: 136, w: 112 },
      play: { mueller: [['pose', 'call', null], ['say', 2.4], ['wait', 1], ['emote', '!', 2], ['emote', 'sweat', 2.6], ['say', 0.8], ...DOWN], wichtig: [['wait', 2.4], ['emote', 'anger', 2.4], ['pose', 'cross']], b1: [['wait', 1.4], ['emote', '?', 2]], b2: [['wait', 2], ['emote', '?', 2]], b3: [['wait', 3], ['gest', 'shrug', 1.4]], b4: [['wait', 1.8], ['emote', '...', 2.4]] } },
    2: { play: { mueller: [['pose', 'look', 'phone'], ['wait', 2], ['emote', 'sad', 2], ['pose', 'idle', 'phone'], ['wait', 1.6], ['emote', 'heart', 2], ['wait', 2], ['emote', 'sweat', 2.4], ['wait', 2], ['pose', 'call', null], ['wait', 1.4], ['emote', '...', 2.4], ...DOWN] } }
  } },
  // Frau Brandt, the customer and a black picture
  call_kamera_schwarz: { ...rings('brandt', 'open3', [['emote', 'sweat', 2.4], ['say', 2.6], ['pose', 'inspect'], ['wait', 1.4], ['pose', 'call'], ['say', 1.6]]), after: {
    0: both([['wait', 2], ['pose', 'push'], ['wait', 1.2], ['emote', '!', 1.6], ['pose', 'idle'], ['emote', 'sweat', 2.2], ['wait', 1], ['pose', 'type']], [['say', 1.4], ['wait', 2.4], ...pleased]),
    1: both([['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.4], ['pose', 'type', null], ['emote', 'anger', 2.6]], [['say', 1], ...DOWN]),
    2: both([['wait', 2], ['pose', 'point'], ['emote', '?', 2], ['wait', 1.4], ['pose', 'call'], ['say', 1.6], ['pose', 'point'], ['wait', 1.4], ['pose', 'call'], ['say', 1.6], ['emote', 'sad', 2.4]], explains(4)),
    3: both([['wait', 3], ['pose', 'idle'], ['pose', 'push'], ['wait', 1], ['emote', '!', 2], ['pose', 'yell'], ['wait', 1], ['emote', 'sweat', 2.8]], [['say', 1.4], ['pose', 'idle'], ['pose', 'type'], ['wait', 3.4], ['emote', '!', 2], ['pose', 'scratch'], ['wait', 1.6], ['emote', 'sweat', 2.4]])
  } },
  // ... and the folder everybody has seen
  call_brandt_screenshare: { ...rings('brandt', 'open3', [['say', 2.8], ['emote', '...', 2.6], ['say', 2]], { play: { mueller: [['wait', 3], ['emote', 'sweat', 2.6]] } }), after: {
    0: both([['wait', 2], ['emote', 'heart', 2], ['say', 1], ...DOWN], [['say', 1], ['wait', 2], ['pose', 'idle'], ['wait', 2], ['pose', 'show', 'chocolate'], ['emote', 'note', 2.4], ['wait', 2], ['pose', 'type', null]]),
    1: both([['emote', '!', 1.4], ['wait', 0.8], ['pose', 'idle'], ['wait', 1], ['pose', 'type'], ['emote', 'anger', 2]], [['say', 1.4], ['wait', 1.4], ['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.6], ...DOWN]), 2: both([['emote', 'heart', 1.8], ['say', 1], ...DOWN], [['say', 2], ...works])
  } },
  // the warehouse has forgotten to clock out
  call_zeiterfassung: { ...ringsAt('logistics', 'ug', 800, 138, 'phone', [['say', 2.6], ['gest', 'shrug', 1.4], ['pose', 'phone', 'phone'], ['say', 2]], { dir: -1, w: 96 }), after: {
    0: both([['wait', 2], ['emote', 'anger', 2.4], ['say', 1.6], ['pose', 'idle', null], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'idle', null]], [['say', 1.8], ['wait', 2.4], ...DOWN]), 1: both([['wait', 3], ['emote', 'heart', 2.2], ['pose', 'cheer', 'phone'], ['wait', 1.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]], [['pose', 'idle'], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.4], ['pose', 'push'], ['wait', 0.8], ['pose', 'lean']]),
    2: toEgon(772, [['face', 1], ['pose', 'point'], ['say', 2], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'idle', null], ['say', 2]], { from: -70, cx: 788, play: { caller: [['pose', 'idle', null], ['wait', 4], ['pose', 'write', 'clipboard'], ['wait', 6], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]] } }),
    3: both([['emote', 'note', 2], ['pose', 'idle', null], ['hide']], [['say', 1], ['pose', 'idle'], ['pose', 'push'], ['wait', 1], ['pose', 'type'], ['wait', 4], ['pose', 'drink', 'mug'], ['wait', 3], ['pose', 'inspect', 'donut'], ['emote', '...', 2.4]], { line: null, extras: { brings: onIt('logistics', 556, 140, { dir: 1, hidden: true, speed: 44, prop: 'donut' }) }, view: { x: 662, z: 1.9, y: 110 }, play: { brings: [['wait', 2.4], ['show'], ['to', 656, 139], ['pose', 'show', 'donut'], ['wait', 2.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.2], ['to', 560, 141], ['hide']] } })
  } },
  // one account with full rights, and who reads the log
  call_zeit_revision: { play: { elster: [['pose', 'look', 'folder'], ['say', 2.4], ['wait', 2], ['pose', 'call', null], ['say', 2.2]], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 1], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, [['say', 1.6], ['wait', 2], ...sigh], { play: { elster: [['wait', 2], ['say', 1.6], ['emote', 'note', 2], ...DOWN] } }), 1: both(null, [['say', 2.4], ['pose', 'idle'], ['pose', 'type'], ['wait', 4], ['emote', 'sweat', 2]], { play: { elster: [['wait', 3], ['emote', '...', 1.8], ['pose', 'write', 'folder'], ['wait', 3], ['gest', 'thumbs', 1.4], ['pose', 'type', null]] } }),
    2: both(null, [['say', 2], ['wait', 3], ['emote', 'sweat', 2.8], ...DOWN], { play: { elster: [['wait', 2], ['emote', '...', 3], ['wait', 3], ['say', 1], ['pose', 'idle'], ['pose', 'carry', 'folder'], ['wait', 2], ['pose', 'type', null]] } })
  } },
  // he hears himself, twice
  call_headset_echo: { ...rings('echo', 'east2', [['pose', 'call'], ['say', 2], ['emote', '!', 1.6], ['wait', 0.6], ['pose', 'yell'], ['say', 2], ['pose', 'call'], ['emote', 'sweat', 2]], { things: [thing('pic', 'og3', 674, 117, { p: 'phone', depth: 140 })], play: { mueller: earful(2.6) } }), nodes: {
    geraet: { things: [], play: { caller: [['pose', 'show', 'phone'], ['say', 2.4], ['emote', '?', 2], ['pose', 'idle', 'phone'], ['wait', 2], ['pose', 'show', 'phone'], ['say', 2]] } },
    headset: { play: { caller: [['pose', 'call'], ['emote', 'heart', 2.2], ['gest', 'thumbs', 1.4], ['say', 2.6]], mueller: [['wait', 2], ['emote', '...', 2.4]] } },
    ruhig: { play: { mueller: [['pose', 'show', 'headphones'], ['wait', 1.2], ['wear', 'headphones'], ['pose', 'lean', null], ['wait', 3], ['emote', 'note', 2.4]], caller: [['pose', 'call'], ['say', 3], ['wait', 1], ['emote', '!', 1.8], ['pose', 'look', 'phone'], ['wait', 2.4], ['pose', 'show', 'phone'], ['say', 2]] } }
  }, after: {
    res_handy: both([['pose', 'look', 'phone'], ['wait', 1.4], ['emote', 'idea', 1.8], ['pose', 'push', 'phone'], ['wait', 1], ['pose', 'call', null], ['emote', 'heart', 2], ...DOWN], sigh, { things: [] }), res_zuhoeren: both([['say', 2], ['wait', 0.6], ['say', 2], ['emote', '?', 2], ['again']], [['pose', 'lean', 'handset'], ['emote', 'note', 2.6], ['wait', 4], ['again']]),
    res_bestellung: both(glad, notes), res_einkauf: both([['emote', '...', 2.4], ['wait', 1.4], ...DOWN], cross), res_ruhig: both([['wait', 1], ['emote', '!', 1.6], ['pose', 'push', 'phone'], ['wait', 1], ['pose', 'type', null]], [['pose', 'idle'], ['wear', 'headphones'], ['pose', 'lean'], ['wait', 3], ['emote', 'note', 2.2]], { things: [] })
  } },
  // just your password, quickly
  call_lizenz_admin: { ...rings('clerk2', 'east1', [...puzzled, ['emote', 'heart', 2]]), after: {
    0: both([['emote', 'note', 2], ['pose', 'idle'], ['pose', 'type'], ['wait', 3], ['emote', '!', 1.6], ['wait', 1.4], ['emote', '?', 2.2]], [['say', 0.8], ...pleased]), 1: both([['pose', 'idle'], ['wait', 3], ['pose', 'lean'], ['wait', 2], ['emote', 'heart', 2.2]], [['pose', 'idle'], ['pose', 'type'], ['wait', 2], ['emote', '!', 1.6], ['wait', 4], ['pose', 'call'], ['say', 1.4], ...DOWN]),
    2: both([['say', 1.4], ['wait', 0.6], ['say', 1.4], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'reach', null], ['wait', 1], ['pose', 'type']], [['say', 1.4], ['wait', 1.4], ['emote', '!', 2], ['pose', 'show', 'handset'], ['wait', 1.6], ...sweats], { things: [thing('note', 'og3', PASSWORD_NOTE.x, PASSWORD_NOTE.y, { col: '#f2e27a', depth: 140, late: 6.4 })] }),
    3: both([['emote', 'anger', 2], ['wait', 2], ['gest', 'shrug', 1.4], ...DOWN], [['say', 2], ...notes])
  } },
  // the solar wind is in the papers now
  call_ceo_sonnenwind: { play: { wichtig: [['emote', 'note', 2], ['say', 2.8], ['gest', 'show', 1.4], ['say', 2]], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 1.6], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'show', 'paper'], ['wait', 1.6], ['pose', 'type', null]], { play: { wichtig: [['pose', 'idle'], ['wait', 5], ['pose', 'carry', 'paper'], ['wait', 2], ['emote', 'heart', 2], ['pose', 'idle', null], ['pose', 'type']] } }),
    1: both(null, [['say', 2.4], ['wait', 2], ['emote', 'sweat', 2.8], ['wait', 2], ...DOWN], { play: { wichtig: [['wait', 2.6], ['emote', '...', 2.2], ['wait', 1], ['emote', 'anger', 2.4], ['say', 2.2], ...DOWN] } }),
    2: { silent: true, line: { floor: 'eg', x: 456, y: 134, w: 104 }, people: { ...KEVIN, wichtig: { floor: 'eg', x: 520, y: 148, dir: -1, prop: 'paper' } }, play: { mueller: [['pose', 'idle'], ['pose', 'point'], ['say', 1.6], ['pose', 'type']], kevin: [['wait', 1], ['emote', 'heart', 2.2], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'type']], wichtig: [['wait', 3], ['to', 472, 150], ['pose', 'push', 'paper'], ['wait', 1.6], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]] } }
  } },
  // forty-two euros, at the copy shop
  call_markus_papier: { play: { markus: [['pose', 'show', 'paper'], ['say', 2.6], ['emote', 'money', 2.2], ['pose', 'call', null], ['say', 2]] }, after: {
    0: both(null, [['say', 1.4], ['pose', 'idle'], ['wait', 1], ['pose', 'call'], ['say', 2], ['wait', 1.6], ['emote', 'note', 2], ...DOWN], { play: { markus: [['emote', '!', 1.8], ['wait', 1], ['emote', 'sweat', 2.4], ...DOWN] } }),
    // (Markus stands on the printer's far side, so that Bernd makes room to the left)
    1: goes('og1', 862, 135, [['face', 1], ['pose', 'push'], ['wait', 2.4], ['pose', 'show', 'paper'], ['wait', 1.6], ['pose', 'idle', null]], { cx: 846, play: { markus: [['pose', 'idle', null], ['stand'], ['speed', 44], ['to', 888, 141], ['face', -1], ['wait', 3.4], ['gest', 'thumbs', 1.4], ['say', 1.6]] } }),
    2: both(null, [['wait', 2], ['emote', '...', 2.6], ['wait', 1], ...DOWN], { play: { markus: [['wait', 2], ['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 4], ['emote', 'money', 2], ['pose', 'type', null]] } }),
    3: both(null, [['say', 1.8], ['wait', 1.4], ...earful(2), ['pose', 'call'], ['wait', 1], ...sigh], { play: { markus: [['wait', 1.8], ['pose', 'yell'], ['emote', 'anger', 2.2], ['say', 2.2], ['pose', 'call'], ['say', 1], ['emote', '...', 2], ['gest', 'shrug', 1.4]] } })
  } },
  // the box it dripped into, blow-dried
  call_egon_switch: { things: [thing('wind', 'ug', 690, 126, { w: 26, paper: 0, depth: 150 })], play: { egon: [['pose', 'push', 'fan'], ['wait', 2.4], ['pose', 'phone', 'phone'], ['say', 2.4], ['emote', 'note', 2]], mueller: [['wait', 2], ['emote', '!', 2], ['wait', 1], ['emote', 'sweat', 2.2]] }, after: {
    0: both(null, [['say', 1.4], ['wait', 4], ...sigh], { play: { egon: [['wait', 1.4], ['emote', '...', 3], ['wait', 2.6], ['emote', '?', 2], ['gest', 'shrug', 1.6]] } }), 1: both(null, pleased, { play: { egon: [['emote', 'heart', 2.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.8]] }, things: [thing('zap', 'ug', 690, 104, { late: 7, lasts: 1.2, depth: 124 })] }),
    2: toEgon(648, [['face', 1], ['pose', 'tinker'], ['wait', 3], ['pose', 'push', 'box'], ['wait', 1.2], ['pose', 'idle', null], ['gest', 'thumbs', 1.2]], { cx: 668, play: { egon: [['pose', 'idle', null], ['to', 694, 137], ['face', -1], ['wait', 6], ['pose', 'show', 'frame'], ['emote', 'heart', 2.4], ['wait', 2], ['pose', 'idle', 'frame']] }, things: [] })
  } },
  // Gabi is back, and nobody had answered
  call_gabi_kollaps: { play: { gabi: [['say', 2], ['wait', 1.4], ['emote', '...', 2.4], ['wait', 1], ['say', 2]], mueller: [['wait', 4], ['emote', 'sad', 2.8]] }, after: {
    0: both(null, [['say', 2], ['emote', 'sad', 2.4], ['wait', 1], ...DOWN], { play: { gabi: [['wait', 2.6], ['emote', 'heart', 2.2], ['pose', 'show', 'chocolate'], ['wait', 2.6], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]] } }),
    1: toGabi([['pose', 'show', 'chocolate'], ['wait', 1.2], ['pose', 'push', null], ['wait', 0.6], ['pose', 'idle'], ['wait', 1.4], ['speed', 28], ['to', 286, 152], ['hide']], { hand: 'chocolate', things: [thing('pic', 'eg', 405, 125, { p: 'chocbar', depth: 143, late: 4.3, lasts: 3.2 })],
      play: { gabi: [['pose', 'idle', null], ['wait', 2.4], ['face', -1], ['wait', 5], ['pose', 'show', 'chocolate'], ['emote', 'heart', 2.4], ['wait', 2.4], ['pose', 'drink', 'chocolate'], ['wait', 1.4], ['pose', 'idle', null]] } }),
    2: both(null, [['say', 1.4], ['wait', 1.4], ...DOWN, ['wait', 1], ['pose', 'call'], ['wait', 1], ['emote', '...', 2], ['pose', 'idle'], ['wait', 1], ['pose', 'call'], ['emote', 'sad', 2.2]], { play: { gabi: [['emote', 'anger', 2.4], ...DOWN, ['wait', 2], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['wait', 0.8], ['pose', 'push'], ['emote', 'note', 2], ['pose', 'type']] } })
  } },
  // at home, where the vacuum cleaner was
  call_vpn_privat: { play: { mueller: [['emote', '?', 2], ['wait', 3], ['emote', '...', 2.4], ['gest', 'calldrum', 3], ['wait', 3.2]] }, after: {
    0: both(null, [['say', 1], ['wait', 2], ['emote', 'note', 2.2], ...pleased]), 1: both(null, [['pose', 'look', 'phone'], ['say', 2.4], ['wait', 2], ['pose', 'idle', null], ['wait', 2], ['pose', 'look', 'phone'], ['emote', 'sad', 2.4], ['wait', 1.6], ['pose', 'type', null]]),
    2: both(null, explains(3)), 3: both(null, explains(4, ['emote', '!', 1.8], ['wait', 1.2], ...sigh))
  } },
  // everything is there twice, on the same disk
  call_kevin_backup: { play: { kevin: [['pose', 'cheer'], ['emote', 'heart', 2.4], ['wait', 1], ['pose', 'call'], ['say', 2.8], ['emote', 'note', 2]], mueller: [['emote', 'note', 1.8], ['wait', 3], ['emote', '?', 2]] }, after: {
    0: both(null, [['say', 1], ['wait', 1.6], ['emote', '!', 1.6], ['wait', 1], ...explains(2)], { play: { kevin: [['wait', 1.2], ['say', 2], ['wait', 3], ['emote', '!', 1.6], ['wait', 1.4], ['emote', 'sweat', 2.4]] } }), 1: both(null, [['say', 1], ['gest', 'thumbs', 1.4], ...DOWN], { play: { kevin: [['wait', 1], ['emote', 'heart', 2.6], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'type']] } }),
    2: atKevins([['pose', 'type'], ['wait', 4], ['pose', 'point'], ['say', 2.4], ['pose', 'type'], ['wait', 3], ['emote', 'idea', 2]], [['wait', 3], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'idle', null], ['emote', 'note', 2], ['gest', 'thumbs', 1.4]]),
    3: both(null, [['say', 1.4], ...sigh], { play: { kevin: [['wait', 1.4], ['emote', 'sad', 2.6], ['say', 1.4], ['pose', 'idle'], ['wait', 0.6], ['pose', 'type'], ['wait', 2], ['emote', '?', 2]] } })
  } },
  // Bartels, external data protection coordination
  call_falle_datenschutz: { play: { mueller: [['wait', 2], ['emote', '?', 2.2], ['wait', 2], ['emote', '...', 2]] }, after: {
    0: both(null, [['say', 1.4], ...pleased], { people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true, pose: 'call' } }, line: { floor: 'eg', x: 420, y: 124, people: 1 }, play: { gabi: [['wait', 1.4], ['say', 1.2], ['pose', 'point'], ['emote', 'anger', 2], ['wait', 1], ...DOWN] } }),
    1: both(null, [['say', 2], ['wait', 1.2], ['emote', 'note', 2], ...DOWN]), 2: both(null, [['say', 1], ['wait', 2], ['emote', '?', 2], ['wait', 1], ['say', 1], ['wait', 1.6], ['pose', 'idle'], ['gest', 'shrug', 1.4], ['pose', 'type']]), 3: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 4], ['pose', 'push'], ['wait', 0.8], ['pose', 'lean'], ['emote', 'note', 2]])
  } },
  // anonymous, with names
  call_chantal_umfrage: { play: { chantal: [['emote', 'heart', 2], ['say', 2.8], ['wait', 1.4], ['emote', 'note', 1.6], ['say', 2]], mueller: [['wait', 5], ['emote', '?', 2.2]] }, after: {
    0: both(null, works, { play: { chantal: [['wait', 5], ['pose', 'look', 'paper'], ['say', 1.6], ['emote', '?', 2.4], ['wait', 1.4], ['pose', 'idle', null]] } }), 1: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 4], ['emote', 'sweat', 2.2]], { play: { chantal: [['wait', 3], ['emote', 'heart', 2.4], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'type']] } }),
    2: both(null, [['say', 1], ...pleased], { line: { floor: 'eg', x: 516, y: 134, w: 104 }, things: [thing('boxes', 'eg', 500, 146, { n: 1, high: 1 })], people: { chantal: { floor: 'eg', x: 486, y: 148, dir: 1 } }, extras: { votes: onEg('erna', 560, 150, { dir: -1, prop: 'paper', speed: 20 }) }, play: { chantal: [['pose', 'cross'], ['emote', '...', 2.4], ['wait', 5], ['emote', 'sad', 2.4]], votes: [['wait', 1.4], ['to', 526, 150], ['pose', 'push', 'paper'], ['wait', 1.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.4], ['to', 576, 152]] } }),
    3: both(null, explains(3), { play: { chantal: [['wait', 4], ['emote', '?', 2], ['say', 1.8], ['wait', 2], ['emote', 'sad', 2.6], ...DOWN] } })
  } },
  // the queue in the kitchen
  call_chef_kaffeetrick: { extras: { q2: onIt('clerk2', 135, 125, { dir: -1 }), q3: onIt('gossip1', 152, 125, { dir: -1 }), q4: onIt('juergen', 192, 126, { dir: -1 }) }, line: { floor: 'og2', x: 150, y: 126, w: 112 }, play: { chantal: [['face', -1], ['wait', 1], ['say', 2.6], ['emote', '?', 2]], q2: [['wait', 1.4], ['pose', 'cross'], ['wait', 5], ['pose', 'idle'], ['wait', 2], ['again']], q3: [['wait', 2], ['emote', '...', 2], ['wait', 3], ['again']], q4: [['pose', 'cross'], ['wait', 4], ['emote', 'anger', 2], ['again']] }, after: {
    0: both(null, pleased, { play: { q3: [['wait', 1], ['emote', 'idea', 2], ['face', 1], ['say', 2]], q4: [['wait', 3], ['emote', 'money', 2], ['gest', 'cheer', 1.4]] } }), 1: both(null, explains(1), { play: { chantal: [['emote', '!', 1.6], ['pose', 'drink', 'mug'], ['wait', 2], ['emote', 'heart', 2.4], ['pose', 'chat', 'phone'], ['wait', 3], ['pose', 'idle', null]], q3: [['wait', 6], ['pose', 'look', 'phone'], ['emote', '!', 2]], q4: [['wait', 6.6], ['pose', 'look', 'phone'], ['emote', 'idea', 2]] } }),
    2: both(null, [['say', 1], ...sweats], { play: { chantal: [['emote', '!', 2], ['pose', 'cheer', null], ['wait', 1.4], ['pose', 'idle'], ['face', -1], ['say', 2]], q3: [['wait', 2.4], ['face', 1], ['wait', 1.4], ['emote', '!', 2], ['say', 1.4], ['face', -1], ['say', 1.4]], q2: [['wait', 5.6], ['face', 1], ['emote', '!', 2]] } }), 3: both(null, pleased, { play: { chantal: [['emote', 'note', 2.6], ['gest', 'cheer', 1.4], ['wait', 1], ['pose', 'idle', null]], q2: [['wait', 2.4], ['gest', 'shrug', 1.4], ['to', 146, 142], ['to', 296, 134], ['hide']], q3: [['wait', 4], ['gest', 'shrug', 1.4], ['to', 296, 134], ['hide']], q4: [['wait', 1.4], ['gest', 'shrug', 1.4], ['to', 296, 134], ['hide']] } })
  } },
  // the hamster's name
  call_puschel: { play: { tobias: [['emote', '?', 2], ['say', 2.6], ['emote', 'sweat', 2.2]], mueller: [['wait', 3], ['emote', '...', 2.4]] }, after: {
    0: both(null, [['gest', 'shrug', 1.2], ['say', 1], ...works], { play: { tobias: [['wait', 5], ['emote', 'heart', 2], ...DOWN] } }), 1: both(null, [['pose', 'type', 'handset'], ['wait', 4], ['emote', '...', 2.4], ...DOWN], { play: { tobias: [['wait', 3], ['pose', 'type', 'handset'], ['say', 2.4], ['emote', 'note', 2], ...DOWN] } }),
    2: both(null, explains(3, ['emote', 'note', 2], ...DOWN), { play: { tobias: [['wait', 3], ['emote', '!', 1.4], ['wait', 3], ['pose', 'write', 'paper'], ['wait', 2], ['pose', 'type', null], ['gest', 'thumbs', 1.4]] } }),
    3: goes('og3', 128, 142, [['to', 112, 132], ['face', 1], ['sit'], ['pose', 'type'], ['wait', 2.4], ['pose', 'point'], ['say', 1.6], ['pose', 'type']], { from: 70, cx: 134, play: { tobias: [['pose', 'idle', null], ['wait', 0.4], ['stand'], ['speed', 40], ['to', 90, 140], ['face', 1], ['wait', 4.2], ['emote', '!', 2.2], ['pose', 'scratch'], ['wait', 1.4], ['emote', 'sweat', 2.6], ['pose', 'idle']] } })
  } },
  // 0000
  call_lena_keller: { play: { lena: [['emote', 'heart', 2], ['say', 2], ['emote', '?', 2], ['say', 1.6]] }, after: {
    0: both(null, [['say', 1], ...works], { line: { floor: 'ug', x: 500, y: 126, w: 104 }, people: { egon: { floor: 'ug', x: 488, y: 128, dir: 1, pose: 'idle', prop: 'paper' } }, play: { egon: [['wait', 0.6], ['pose', 'reach', 'paper'], ['wait', 1.6], ['pose', 'push', null], ['wait', 1.2], ['pose', 'idle'], ['go', -8, 6], ['face', 1], ['pose', 'inspect'], ['wait', 1.6], ['pose', 'idle'], ['gest', 'thumbs', 1.6]] } }),
    1: both(null, [['say', 0.8], ['pose', 'idle'], ['pose', 'lean'], ['emote', 'note', 2.4]], { play: { lena: [['wait', 1], ['emote', '!', 1.6], ['wait', 1], ['emote', 'heart', 2.2], ...DOWN] } }), 2: both(null, [['say', 1.4], ['gest', 'shrug', 1.4], ['wait', 1], ['emote', 'note', 2], ...DOWN], { play: { lena: [['wait', 1.6], ['emote', 'note', 2.6], ['gest', 'cheer', 1.4], ['say', 1.4], ...DOWN] } })
  } },
  // three mice in the yard
  call_maus_hof: { line: { floor: 'eg', x: 628, y: 156, w: 104 }, people: { egon: { floor: 'eg', x: 608, y: 150, dir: 1, pose: 'phone', prop: 'phone' } }, things: [thing('rat', 'eg', 636, 158, { dir: -1 }), thing('rat', 'eg', 654, 162, { dir: -1, way: [[2, 654], [4, 640], [7, 640], [9, 660]] }), thing('rat', 'eg', 668, 156, { dir: 1 })], play: { egon: [['pose', 'inspect', 'phone'], ['wait', 1.6], ['pose', 'phone', 'phone'], ['say', 2.8], ['emote', '?', 2]] }, after: {
    0: both(null, [['say', 1], ...sigh], { people: { elster: { floor: 'eg', x: 560, y: 150, dir: 1, prop: 'folder' } }, play: { egon: [['emote', '...', 2.4], ['wait', 1.6], ['emote', 'heart', 1.8], ['say', 1.2], ['wait', 1.4], ['face', -1], ['gest', 'shrug', 1.4]], elster: [['wait', 3], ['to', 588, 151], ['emote', 'anger', 2.2], ['say', 1.6], ['pose', 'write', 'folder'], ['wait', 3], ['pose', 'idle', 'folder']] } }),
    1: goes('eg', 586, 154, [['face', 1], ['pose', 'push', 'box'], ['wait', 2], ['pose', 'idle', null], ['wait', 3], ['emote', '...', 2.4], ['wait', 2], ['emote', 'zzz', 2.4]], { from: -40, cx: 616, hand: 'box', things: [thing('pic', 'eg', 598, 155, { p: 'livetrap', late: 3.4, depth: 156 }), thing('pic', 'eg', 642, 151, { p: 'livetrap', late: 1.6, depth: 152 }), thing('rat', 'eg', 672, 155, { dir: -1 }), thing('rat', 'eg', 690, 153, { dir: 1 })], play: { egon: [['pose', 'idle', null], ['to', 630, 150], ['pose', 'push'], ['wait', 1.6], ['pose', 'idle'], ['face', -1], ['wait', 1.4], ['say', 3], ['gest', 'show', 1.4], ['say', 3], ['gest', 'point', 1.2], ['say', 3]] } }),
    2: both(null, pleased, { things: [], line: { floor: 'og2', x: 414, y: 132, w: 92 }, extras: { flap: { look: 'egon', floor: 'og2', x: 392, y: 134, dir: 1 } }, play: { flap: [['pose', 'tinker', null], ['wait', 4], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['gest', 'thumbs', 1.6]] } }),
    3: both(null, [['say', 1], ['wait', 1.4], ['pose', 'show', 'handset'], ['emote', 'sweat', 2.4], ['wait', 1.6], ...DOWN], { play: { egon: [['wait', 1.4], ['emote', '...', 2], ['pose', 'idle', null], ['wait', 1], ['pose', 'cross']] } })
  } },
  // four hundred and twelve pages, singly
  call_scanner_riesig: { ...ringsAt('petzold', 'og3', 692, 138, 'phone', [...puzzled, ['face', 1], ['pose', 'inspect', 'phone'], ['wait', 1.4], ['face', -1], ['pose', 'phone', 'phone'], ['say', 1.6]], { dir: -1, w: 96, line: { floor: 'og3', x: 706, y: 132, w: 92, empty: true }, things: [SCAN_LIGHT] }), after: {
    0: both([['wait', 4], ['face', 1], ['pose', 'push', null], ['wait', 1.4], ['emote', 'note', 2], ['face', -1], ['gest', 'shrug', 1.6]], works), 1: both([['pose', 'look', 'folder'], ['say', 2], ['wait', 1.4], ['emote', '...', 3.4], ['wait', 2], ['pose', 'idle', 'folder']], [['say', 1], ['wait', 3], ['emote', '...', 3.4], ['wait', 3], ...DOWN]),
    2: both([['wait', 3], ['emote', 'heart', 2], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]], works), 3: both([['pose', 'idle', null], ['face', 1], ['pose', 'cross'], ['wait', 6], ['emote', '...', 2.4]], [['say', 1.2], ...DOWN], { extras: { waits: { look: 'meyer', floor: 'og3', x: 668, y: 142, dir: 1 } }, play: { waits: [['wait', 1], ['pose', 'cross', 'paper'], ['wait', 4], ['emote', 'anger', 2.4]] } })
  } },
  // he starts in ten minutes
  call_neuer_kollege: { ...ringsAt('gossip1', 'og3', 170, 139, 'phone', [...alarmed, ['say', 2]], { line: { floor: 'og3', x: 192, y: 132, w: 96 } }), after: {
    0: both([['pose', 'idle', null], ['emote', 'heart', 2], ['wait', 2], ['gest', 'show', 1.4]], [['say', 1], ...pleased], { extras: { fresh: { look: 'newbie', floor: 'og3', x: 250, y: 140, dir: -1, owns: true } }, play: { fresh: [['wait', 1], ['to', DESK.open3.x, 133], ['face', 1], ['sit'], ['pose', 'type'], ['wait', 2], ['emote', 'note', 2]] } }),
    1: both([['emote', '?', 2], ['say', 1.4], ['wait', 1.4], ['gest', 'shrug', 1.6], ['pose', 'phone', 'phone'], ['say', 1.6]], [['say', 1], ['pose', 'type', 'handset'], ['wait', 4], ['emote', '!', 1.8], ...sigh]),
    2: both([['wait', 4], ['pose', 'idle', null], ['gest', 'shrug', 1.4], ['say', 1]], explains(3), { extras: { fresh: { look: 'newbie', floor: 'og3', x: 260, y: 140, dir: -1, prop: 'bag' } }, play: { fresh: [['wait', 4], ['to', 226, 140], ['face', -1], ['emote', '?', 2.4], ['wait', 2], ['gest', 'shrug', 1.4]] } }),
    3: both([['pose', 'idle', null], ['wait', 2], ['emote', 'heart', 2]], works, { people: KEVIN, extras: { fresh: { look: 'newbie', ...DESK.open3, sit: true, owns: true, hidden: true }, brings: { look: 'kevin', floor: 'og3', x: 260, y: 141, dir: -1, prop: 'laptop', speed: 40 } }, play: { kevin: [['hide']], fresh: [['wait', 1], ['show'], ['emote', '?', 1.6], ['wait', 4], ['pose', 'type'], ['emote', 'note', 2]], brings: [['wait', 3], ['to', 222, 141], ['pose', 'push', 'laptop'], ['wait', 1], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]] } })
  } },
  // the workshop is about digitalisation
  call_beamer_workshop: { people: { chantal: { floor: 'og4', x: 579, y: 126, dir: 1, pose: 'phone', prop: 'phone' }, clerk1: { floor: 'og4', x: 660, y: 142, dir: -1, sit: true, pose: 'idle' } }, extras: { seat2: { look: 'consultant', floor: 'og4', x: 684, y: 142, dir: -1, sit: true }, seat3: { look: 'gossip2', floor: 'og4', x: 672, y: 152, dir: -1, sit: true } }, things: [BEAMER], line: { floor: 'og4', x: 632, y: 138, w: 126 }, play: { chantal: [['face', 1], ['pose', 'push'], ['wait', 1.4], ['pose', 'phone', 'phone'], ['emote', '!', 2], ['say', 2.6]], seat2: [['wait', 3], ['say', 1.6], ['pose', 'cross']], seat3: [['wait', 5], ['emote', '...', 2]] }, after: {
    0: goes('og4', 618, 131, [['face', -1], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.3], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.8], ['face', 1], ['wait', 1], ['emote', 'sweat', 2.6]], { from: 70, cx: 632, things: [BEAMER, ...BEAMS(4.4)], play: { chantal: [['pose', 'idle', null], ['wait', 4.8], ['emote', 'heart', 2.2], ['pose', 'point'], ['say', 2], ['pose', 'cheer']], seat2: [['wait', 6.4], ['gest', 'cheer', 1.6]], seat3: [['wait', 6.8], ['gest', 'cheer', 1.6]] } }),
    1: both(null, explains(4, ['emote', '?', 2], ...DOWN), { play: { chantal: [['face', 1], ['pose', 'look', 'phone'], ['emote', '?', 1.2], ['wait', 1.4], ['emote', 'anger', 1.6], ['pose', 'push', null], ['wait', 0.9], ['pose', 'idle'], ['wait', 0.5], ['pose', 'push'], ['wait', 0.8], ['emote', '!', 2], ['pose', 'idle']] }, things: [BEAMER, ...BEAMS(4.2)] }),
    2: goes('og4', 618, 131, [['face', -1], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 0.8], ['speed', 48], ['to', 740, 131]], { from: 70, cx: 632, hand: 'cable', things: [BEAMER, ...BEAMS(4.5)], play: { chantal: [['pose', 'idle', null], ['wait', 4.9], ['emote', 'heart', 2.2], ['gest', 'cheer', 1.4]] } }),
    3: both(null, [['pose', 'yell'], ['say', 1.4], ['emote', 'note', 2.4], ...DOWN], { play: { chantal: [['wait', 1.4], ['emote', 'anger', 2.8], ['pose', 'cross', null]], seat2: [['wait', 1.4], ['emote', 'note', 2], ['gest', 'cheer', 1.2]], seat3: [['wait', 1.8], ['emote', 'note', 2], ['gest', 'cheer', 1.2]], clerk1: [['wait', 1.6], ['emote', 'note', 2]] } })
  } },
  // ---------- the office, floor by floor ----------
  call_signatur_weg: { ...rings('clerk2', 'east1', [...alarmed, ['say', 1.4]]), after: {
    0: both([['emote', 'anger', 2.2], ['pose', 'idle'], ['wait', 1], ['pose', 'type']], [['say', 1], ...DOWN]), 1: both([['wait', 3], ['emote', 'heart', 2], ['pose', 'inspect'], ['wait', 1.4], ['emote', '...', 2.4], ['pose', 'type']], works),
    2: both([['wait', 3], ['emote', 'sweat', 2.4], ['say', 1.6], ['wait', 2], ['pose', 'type'], ['emote', 'note', 2]], [['say', 1], ['wait', 1.4], ['say', 1], ['wait', 2], ['pose', 'type', 'handset'], ['wait', 2], ...DOWN]), 3: both([['pose', 'type'], ['wait', 4], ['pose', 'inspect'], ['emote', 'heart', 2.6], ['wait', 2], ['gest', 'cheer', 1.2], ['pose', 'type']], pleased)
  } },
  call_falle_werkstudent: { play: { mueller: [['wait', 2], ['emote', '?', 2.2], ['wait', 2.4], ['emote', '...', 2]] }, after: {
    0: both(null, [['pose', 'idle'], ['wait', 0.6], ['pose', 'call'], ['say', 1.6], ['wait', 3], ['emote', '!', 1.8], ...notes], { people: { chantal: { floor: 'og1', x: 152, y: 132, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'og1', x: 152, y: 132, people: 1 }, play: { chantal: [['wait', 1.4], ['pose', 'call'], ['emote', '?', 2], ['say', 1.4], ['gest', 'shrug', 1.6], ...DOWN] } }),
    1: both(null, [['say', 1.2], ...DOWN, ['wait', 4], ['emote', '...', 2]], { people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'eg', x: 452, y: 134, w: 104 }, play: { gabi: [['wait', 3], ['pose', 'inspect'], ['emote', '?', 2], ['wait', 1.6], ['gest', 'shrug', 1.6], ['pose', 'type']] } }),
    2: both(null, [['pose', 'type', 'handset'], ['wait', 2], ['say', 2], ['emote', 'note', 2], ...DOWN]), 3: both(null, [['say', 1], ['wait', 2.4], ['say', 0.8], ['wait', 1], ['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.4], ...DOWN])
  } },
  // just after nine, for the third time
  call_heizluefter: { play: { egon: [['pose', 'push'], ['wait', 1.4], ['pose', 'phone', 'phone'], ['emote', 'anger', 2], ['say', 2.6], ['face', 1], ['wait', 1], ['face', -1], ['say', 2]] }, things: [thing('zap', 'ug', 396, 100, { lasts: 1.4, depth: 124 })], after: {
    0: both(null, [['say', 1.4], ['wait', 1.6], ...DOWN], { play: { egon: [['wait', 1.4], ['emote', 'anger', 2.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'idle', null]] } }),
    1: both(null, [['say', 1], ...pleased], { line: { floor: 'og3', x: 132, y: 138, w: 190 }, people: { egon: { floor: 'og3', x: 80, y: 144, dir: -1, pose: 'inspect' } }, things: HEATERS.map(x => thing('heater', 'og3', x, HEATER_Y, { depth: 133 })), play: { egon: [['wait', 1.2], ['emote', '!', 1.4], ['pose', 'idle'], ['to', 162, 144], ['face', -1], ['pose', 'inspect'], ['wait', 1], ['emote', '!', 1.4], ['pose', 'idle'], ['go', 8], ['face', 1], ['pose', 'point'], ['say', 1.4], ['emote', 'anger', 2.4], ['pose', 'cross']] } }),
    2: toEgon(372, [['face', 1], ['pose', 'tinker'], ['wait', 3], ['pose', 'look', 'paper'], ['wait', 2], ['pose', 'tinker', null], ['wait', 3], ['emote', 'idea', 2]], { cx: 396, play: { egon: [['pose', 'idle', null], ['to', 414, 138], ['face', -1], ['wait', 3], ['say', 2.4], ['wait', 2], ['say', 2.4], ['emote', 'note', 2]] } })
  } },
  // »Abstimmung«, every Tuesday at two, for seventeen people
  call_kalender_geist: { ...rings('gossip1', 'east1', [...puzzled, ['pose', 'push'], ['wait', 0.8], ['pose', 'call'], ['emote', 'sweat', 2]]), after: {
    0: both([['wait', 2], ['emote', 'heart', 2], ...DOWN], [['pose', 'push'], ['wait', 0.8], ['pose', 'lean'], ['wait', 1], ['emote', '...', 2]]),
    1: both([['pose', 'type', null]], [['pose', 'idle'], ['pose', 'type'], ['wait', 5], ['emote', '?', 2]], { line: { floor: 'og1', x: 580, y: 136, w: 104, empty: true }, extras: roundAt('og1', ['wuttke', 'petzold', 'schulze', 'jansen']), play: { g1: [['say', 2], ['wait', 2], ['again']], g2: [['pose', 'cross'], ['wait', 3], ['pose', 'idle'], ['gest', 'thumbs', 1.4], ['again']], g3: [['wait', 2], ['emote', '?', 2], ['wait', 3], ['again']], g4: [['wait', 4], ['say', 1.8], ['again']] } }),
    2: both([['hide']], [['say', 0.8], ...pleased], { line: { floor: 'og1', x: 580, y: 136, w: 104, empty: true }, extras: { alone: { look: 'gossip1', floor: 'og1', x: 624, y: 143, dir: -1 } }, play: { alone: [['face', 1], ['wait', 1.4], ['face', -1], ['emote', '?', 2.4], ['wait', 2], ['emote', '...', 2], ['pose', 'write', 'clipboard'], ['wait', 5], ['pose', 'idle', 'clipboard']] } }),
    3: both([['wait', 4], ['emote', '!', 1.6], ['wait', 1], ['gest', 'shrug', 1.4], ...DOWN], [['pose', 'type', 'handset'], ['wait', 3], ['emote', 'idea', 2], ['say', 1.4], ...notes])
  } },
  // a visitor who needs the right network
  call_wlan_gast: { line: { floor: 'eg', x: 432, y: 134, w: 96 }, play: { gabi: [['say', 2.6], ['face', -1], ['wait', 0.8], ['face', 1], ['gest', 'shrug', 1.4]], vendor: [['put', 32, 4], ['face', -1], ['wait', 3], ['pose', 'look', 'laptop'], ['emote', 'anger', 2], ['say', 1.6], ['pose', 'idle', 'laptop']] }, after: {
    0: both(null, [['say', 1.4], ...pleased], { play: { gabi: [['wait', 1], ['say', 1.4], ...DOWN], vendor: [['wait', 2], ['pose', 'look', 'laptop'], ['wait', 2.4], ['emote', 'heart', 2], ['gest', 'thumbs', 1.4]] } }),
    1: both(null, [['say', 1], ...pleased], { play: { gabi: [['pose', 'idle'], ['emote', 'note', 2], ['say', 1.6], ['pose', 'point'], ['wait', 1.4], ['pose', 'cross']], vendor: [['wait', 2], ['emote', 'anger', 2.6], ['say', 1.6], ['wait', 1], ['speed', 30], ['to', 560, 150]] } }),
    2: both(null, [['pose', 'look', 'paper'], ['say', 2.4], ['pose', 'idle', null], ['wait', 0.6], ['pose', 'type']], { play: { gabi: [['wait', 1.4], ['pose', 'write', 'paper'], ['wait', 2], ['pose', 'show', 'paper'], ['wait', 1.4], ['pose', 'type', null]], vendor: [['wait', 4], ['pose', 'look', 'laptop'], ['wait', 1.6], ['emote', '...', 2]] } }),
    3: both(null, [['say', 1], ['wait', 1.6], ['say', 1.4], ...pleased], { play: { vendor: [['wait', 1.6], ['say', 1.6], ['wait', 2], ['pose', 'show', 'usb'], ['wait', 1.6], ['pose', 'idle', 'laptop'], ['gest', 'thumbs', 1.4]], gabi: [['wait', 3], ['gest', 'thumbs', 1.4], ...DOWN] } })
  } },
  // Werner, administrator of two hundred and fourteen neighbours
  call_werner_blind: { play: { mueller: earful(4) }, after: {
    0: both(null, [['say', 1.2], ...earful(2.4), ...sigh]), 1: both(null, [['say', 1.4], ['wait', 1.6], ['pose', 'show', 'handset'], ['emote', 'note', 2.6], ['wait', 1.6], ['pose', 'call', null], ['say', 1.2], ['emote', 'heart', 2.2], ...DOWN]),
    2: both(null, [...headphones, ['wait', 4], ['say', 0.6], ['wait', 4], ['say', 0.6], ['emote', 'note', 2]]), 3: both(null, explains(4, ['emote', 'sweat', 2], ...DOWN))
  } },
  // the one opening there is, under tape
  call_plomp_tape: { ...rings('plomp', 'open3', [['emote', 'heart', 2], ['say', 1.8], ['pose', 'show', 'cd'], ['wait', 2], ['pose', 'call', null], ['emote', '?', 2], ['say', 1.4]], { things: [PLOMPS()], line: { floor: 'og3', x: 224, y: 136, w: 104 } }), after: {
    0: goes('og3', 268, 136, [['face', -1], ['pose', 'push'], ['wait', 1.2], ['pose', 'show', 'tape'], ['wait', 1.6], ['pose', 'point', null], ['say', 2]], { from: 70, cx: 226, things: [PLOMPS({ lasts: 4 }), PLOMPS({ p: 'opencase', late: 4 })], play: { caller: [['pose', 'idle'], ['wait', 4.6], ['emote', '!', 1.8], ['wait', 2], ['emote', 'sad', 2.8], ['pose', 'cross']] } }),
    1: both([['pose', 'idle'], ['wait', 3], ['stand'], ['to', 660, 140], ['face', 1], ['pose', 'push'], ['wait', 1.2], ['pose', 'carry', 'paper'], ['emote', 'heart', 2.4]], [['pose', 'idle'], ['pose', 'push', 'usb'], ['wait', 1.4], ['pose', 'type', null]], { line: { floor: 'og3', x: 696, y: 132, w: 104 }, things: [thing('sheets', 'og3', 700, 100, { late: 3, dir: -1, floorY: 142, depth: 150 }), thing('printstack', 'og3', PRINT_RUN.x, PRINT_RUN.y, { tray: PRINT_RUN.tray, late: 4, depth: 128 })], play: { caller: [['pose', 'idle'], ['stand'], ['speed', 160], ['to', 690, 139], ['speed', 26], ['face', 1], ['pose', 'push'], ['wait', 2], ['pose', 'carry', 'paper'], ['emote', 'heart', 2.4]] } }),
    2: both([['pose', 'idle', 'cd'], ['stand'], ['speed', 60], ['to', 200, 141], ['to', 266, 139], ['face', -1], ['pose', 'inspect', 'cd'], ['wait', 0.8], ['pose', 'idle', null], ['wait', 1.2], ['emote', '?', 2.4], ['wait', 2], ['gest', 'shrug', 1.6]], [['say', 0.8], ['wait', 2], ['emote', '...', 2.2], ...DOWN], { line: { floor: 'og3', x: 224, y: 136, w: 104, empty: true }, things: [PLOMPS(), thing('pic', 'og3', 244, 114, { p: 'cd', late: 2.6, depth: 134.2 })] })
  } },
  // Detlef approves invoices again
  call_bernd_rechner: { play: { elster: [['pose', 'look', 'paper'], ['say', 2.6], ['wait', 1], ['pose', 'call', null], ['say', 1.6]], mueller: [['wait', 3], ['emote', '!', 2], ['wait', 1], ['emote', 'sweat', 2.4]] }, after: {
    0: both(null, works, { play: { elster: [['wait', 5], ['pose', 'write', 'folder'], ['wait', 3], ['gest', 'thumbs', 1.4], ['pose', 'type', null]] } }),
    1: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 2.4], ['pose', 'lean']], { line: { ...DESK.open3, people: 1 }, extras: { fresh: { look: 'newbie', ...DESK.open3, sit: true, pose: 'type', owns: true } }, play: { fresh: [['wait', 3], ['pose', 'push'], ['wait', 0.8], ['emote', '?', 2.2], ['pose', 'push'], ['wait', 1], ['gest', 'shrug', 1.4], ['pose', 'type']] } }),
    2: both(null, [['say', 1.8], ['wait', 2.4], ...sweats], { play: { elster: [['wait', 2], ['emote', '...', 2.6], ['say', 2.4], ['pose', 'idle'], ['wait', 1], ['pose', 'carry', 'folder']] } }), 3: both(null, [['say', 1.4], ['wait', 4], ['emote', '!', 1.8], ['wait', 1], ['emote', 'sweat', 2.2], ...DOWN], { play: { elster: [['wait', 1.6], ['pose', 'look', 'folder'], ['say', 2], ['wait', 1], ['say', 1.6], ['emote', '...', 2], ['pose', 'type', null]] } })
  } },
  call_geistertermin: { ...rings('gossip1', 'east1', [['emote', 'sweat', 2.2], ['say', 2.8], ['gest', 'shrug', 1.4], ['say', 1.6]]), after: {
    0: both([['wait', 4], ['emote', '...', 2], ['gest', 'shrug', 1.4], ...DOWN], works),
    1: goes('og1', 526, 142, [['face', 1], ['pose', 'cross'], ['wait', 4], ['emote', 'zzz', 2.6], ['wait', 4], ['emote', '...', 2]], { cx: 576, extras: roundAt('og1', ['wuttke', 'petzold', 'schulze', 'jansen']), play: { g1: [['wait', 2], ['say', 3], ['wait', 4], ['again']], g2: [['wait', 5], ['pose', 'drink', 'mug'], ['wait', 2], ['pose', 'idle', null], ['say', 2], ['again']], g3: [['wait', 8], ['gest', 'thumbs', 1.4], ['say', 2], ['again']], g4: [['wait', 3], ['pose', 'cross'], ['wait', 5], ['pose', 'idle'], ['say', 1.8], ['again']] } }),
    2: both(DOWN, pleased)
  } },
  // the only valid version is in a folder
  call_petzold_handbuch: { ...ringsAt('petzold', 'og3', 692, 138, 'look', [['pose', 'look', 'folder'], ['say', 2.6], ['emote', 'note', 2], ['say', 2]], { dir: -1, w: 92, line: { floor: 'og3', x: 706, y: 132, w: 92, empty: true } }), after: {
    0: both([['wait', 3], ['emote', 'heart', 2.2], ['say', 1], ['wait', 2], ['emote', '...', 3], ['pose', 'idle', 'folder']], explains(3)), 1: both([['pose', 'idle', 'folder'], ['face', 1], ['pose', 'push', 'paper'], ['wait', 2], ['pose', 'push', 'paper'], ['wait', 2], ['face', -1], ['pose', 'idle', 'folder'], ['gest', 'shrug', 1.6]], pleased, { things: [SCAN_LIGHT] }),
    2: both([['emote', 'heart', 2.4], ['pose', 'carry', 'folder'], ['wait', 2], ['gest', 'thumbs', 1.4]], [['say', 1.2], ...pleased]), 3: toEast([['face', 1], ['pose', 'look', 'paper'], ['say', 2], ['wait', 1], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'look', 'paper'], ['emote', 'sweat', 2], ['again']], { cx: 650, play: { caller: [['to', 662, 139], ['face', -1], ['pose', 'look', 'folder'], ['say', 2], ['wait', 3], ['pose', 'point', 'folder'], ['say', 2], ['again']] } })
  } },
  // upside down, with glass cleaner
  call_bildschirm_gedreht: { ...rings('clerk1', 'clerk1', [['pose', 'inspect'], ['emote', '!', 2], ['wait', 1.4], ['pose', 'call'], ['say', 2.2], ['emote', '?', 2]]), after: {
    0: both([['pose', 'show', 'glassspray'], ['wait', 2], ['pose', 'wash', 'glassspray'], ['wait', 2], ['pose', 'call', null], ['gest', 'shrug', 1.4]], [['say', 1], ['wait', 2], ['emote', '!', 1.8], ...sweats]), 1: both([['pose', 'push'], ['wait', 1], ['emote', '!', 1.6], ['pose', 'idle'], ['emote', '...', 2], ['pose', 'type']], [['say', 1.4], ...pleased]),
    2: goes('og3', 46, 144, [['to', 30, 132], ['face', 1], ['sit'], ['pose', 'type'], ['wait', 2.6], ['pose', 'idle'], ['stand'], ['to', 44, 145], ['speed', 30], ['to', 104, 146], ['emote', '...', 2], ['wait', 2]], { from: 64, cx: 92, play: { caller: [['pose', 'idle'], ['stand'], ['speed', 46], ['to', 46, 139], ['to', 84, 138], ['face', -1], ['wait', 2.6], ['emote', 'heart', 2.2], ['gest', 'thumbs', 1.4]], a1: [['wait', 7.4], ['to', 130, 144], ['face', -1], ['pose', 'wave'], ['wait', 1.4], ['pose', 'idle'], ['say', 1.8]], a2: [['wait', 9], ['to', 152, 147], ['pose', 'wave'], ['wait', 1.4], ['pose', 'idle'], ['say', 1.8]] }, extras: { a1: { look: 'gossip2', floor: 'og3', x: 196, y: 144, dir: -1 }, a2: { look: 'juergen', floor: 'og3', x: 218, y: 147, dir: -1 } } }),
    3: both([['pose', 'idle'], ['wait', 0.6], ['pose', 'push'], ['wait', 2], ['emote', 'note', 2], ['pose', 'type']], [['say', 1], ['wait', 1], ...pleased], { things: [thing('turneddesk', 'og3', DESK.clerk1.x, DESK.clerk1.y + 0.5, { replaces: 'openDesk1', late: 1.2, depth: 132.5 })], extras: { asks: { look: 'sonntag', floor: 'og3', x: 110, y: 142, dir: -1, hidden: true } }, play: { asks: [['wait', 6], ['show'], ['to', 84, 142], ['pose', 'cross'], ['emote', '?', 2.6], ['wait', 1], ['say', 1.4]] } })
  } },
  // five mice without batteries
  call_maus_akku: { play: { kevin: [['pose', 'show', 'box'], ['say', 2.6], ['wait', 1], ['emote', 'sad', 2.2], ['pose', 'call', null]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 3], ['emote', 'money', 2]], { people: { elster: { floor: 'og1', x: 664, y: 132, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'og1', x: 664, y: 132, people: 1 }, play: { elster: [['wait', 3], ['pose', 'look', 'paper'], ['wait', 2], ['emote', '?', 2], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'type', null]] } }),
    1: atKevins([['stand'], ['pose', 'tinker'], ['wait', 3], ['pose', 'show', 'cable'], ['wait', 1.4], ['pose', 'idle', null], ['emote', 'idea', 2], ['pose', 'tinker'], ['wait', 3]], [['wait', 3], ['pose', 'carry', 'box'], ['wait', 3], ['pose', 'idle', null], ['emote', '!', 1.6], ['gest', 'cheer', 1.2]], { things: [thing('boxes', 'og2', 632, 141, { n: 3, high: 2, late: 3 })] }),
    2: both(null, [['say', 0.8], ...DOWN], { play: { kevin: [['pose', 'idle'], ['stand'], ['pose', 'carry', 'box'], ['to', 560, 139], ['pose', 'push', 'box'], ['wait', 1], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]] } }),
    3: both(null, [['say', 1], ['wait', 3], ...pleased], { play: { kevin: [['pose', 'tinker'], ['wait', 3], ['emote', '!', 1.6], ['pose', 'cheer'], ['wait', 1.4], ['emote', 'heart', 2.4], ['pose', 'type']] } })
  } },
  // yellow, while she reads a contract
  call_teams_immer_gelb: { ...rings('gossip2', 'east2', [['pose', 'look', 'folder'], ['wait', 1.4], ['say', 2.4], ['emote', 'sweat', 2], ['pose', 'call', null], ['say', 1.6]]), after: {
    0: both([['wait', 3], ['emote', 'heart', 2], ['pose', 'look', 'folder']], works), 1: both([['wait', 3], ['pose', 'look', 'folder'], ['emote', 'note', 2.4]], [['pose', 'idle'], ['pose', 'type'], ['wait', 4], ['emote', 'note', 2]]),
    2: goes('og3', 582, 142, [['say', 2.4], ['gest', 'show', 1.4], ['say', 2], ['wait', 2], ['emote', '...', 2.2], ['gest', 'shrug', 1.6]], { from: -60, cx: 614, extras: { head: { look: 'manager', floor: 'og3', x: 610, y: 142, dir: -1 } }, play: { caller: [['pose', 'look', 'folder']], head: [['pose', 'cross'], ['wait', 6], ['gest', 'thumbs', 1], ['emote', '?', 2], ['say', 1.8]] } }), 3: both([['wait', 1], ['say', 1], ['pose', 'push', 'driver'], ['wait', 1.4], ['pose', 'look', 'folder']], sigh)
  } },
  // his own number on the display
  call_falle_rueckruf: { play: { mueller: [['emote', '?', 2.2], ['wait', 1], ['pose', 'inspect'], ['wait', 1.4], ['pose', 'call'], ['emote', '...', 2]] }, after: {
    0: both(null, [['say', 2], ['emote', 'note', 2], ['wait', 2], ['say', 2.4], ['pose', 'lean', 'handset'], ['wait', 4], ['emote', 'note', 2], ['again']]), 1: both(null, [['pose', 'push'], ['wait', 0.8], ['pose', 'call'], ['say', 1], ['pose', 'idle'], ['wait', 4], ['emote', '?', 2.4], ['wait', 2], ['pose', 'type']]),
    2: both(null, [['say', 1.2], ['wait', 2], ['say', 1.2], ['wait', 1], ['pose', 'show', 'handset'], ['emote', '?', 2], ['wait', 1.4], ...DOWN]), 3: both(null, [...DOWN, ['wait', 0.6], ['pose', 'call'], ['say', 1.6], ...DOWN], { people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'eg', x: 428, y: 134, w: 92 }, things: [thing('note', 'eg', 440, 121, { col: '#f4f4ef', big: true, depth: 150, late: 8.4 })], play: { gabi: [['wait', 2], ['pose', 'call'], ['emote', 'anger', 2], ['wait', 1.4], ['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 2.4], ['pose', 'reach', null], ['wait', 1], ['pose', 'idle'], ['gest', 'thumbs', 1.4]] } })
  } },
  // confetti, out of the box beside the printer
  call_drucker_konfetti: { line: { floor: 'eg', x: 392, y: 146, w: 104 }, things: GREYBOXES, play: { gabi: [['face', -1], ['emote', '?', 2.2], ['say', 2], ['pose', 'show', 'paper'], ['wait', 1.8], ['pose', 'call', null], ['say', 1.4]] }, after: {
    0: both(null, [['say', 1], ...DOWN], { play: { gabi: [['pose', 'idle'], ['wait', 1], ['to', 396, 151], ['face', -1], ['pose', 'push', 'bag'], ['wait', 2], ['to', 386, 152], ['pose', 'push', 'bag'], ['wait', 2], ['again']] } }), 1: both(null, [['say', 1], ['wait', 1.6], ['emote', 'note', 2.6], ['gest', 'cheer', 1.4], ...DOWN], { play: { gabi: [['wait', 1.2], ['pose', 'point'], ['say', 1.4], ['wait', 1], ['emote', '!', 1.4], ['emote', 'note', 2.6], ['pose', 'idle'], ['gest', 'cheer', 1.4]] } }),
    2: toGabi([['to', 396, 146], ['face', -1], ['pose', 'inspect'], ['wait', 2], ['emote', '...', 2.4], ['wait', 1], ['face', 1], ['gest', 'shrug', 1.6]], { cx: 394, play: { gabi: [['pose', 'idle'], ['wait', 5], ['pose', 'point'], ['say', 2], ['emote', '?', 2]] } })
  } },
  // a scanned CV, six hundred dpi
  call_lena_bewerbung: { play: { lena: [['pose', 'show', 'paper'], ['say', 2.4], ['pose', 'call', null], ['emote', 'sweat', 2.2], ['say', 1.8]] }, after: {
    0: both(null, [['say', 0.8], ['wait', 2], ['pose', 'show', 'handset'], ['emote', '...', 3], ['wait', 2], ...DOWN], { play: { lena: [['wait', 1], ['emote', 'heart', 2.4], ['say', 1.6], ...DOWN] } }), 1: both(null, [['say', 1], ...DOWN, ['wait', 1], ['emote', 'sad', 2]], { play: { lena: [['wait', 1.2], ['emote', 'sad', 2.6], ['say', 1], ['pose', 'idle'], ['wait', 2], ['pose', 'carry', 'paper']] } }),
    2: both(null, works, { play: { lena: [['wait', 5], ['emote', '!', 1.4], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'call'], ['say', 0.8], ['emote', 'heart', 2.6], ['say', 0.8], ['say', 0.8], ...DOWN] } }), 3: both(null, explains(3, ['emote', 'note', 2], ...DOWN), { play: { lena: [['wait', 3], ['emote', '?', 2], ['wait', 3], ['emote', 'idea', 2], ['pose', 'type'], ['wait', 2], ['pose', 'cheer'], ['wait', 1], ['pose', 'type']] } })
  } },
  // do not switch off, and the lorry in the yard
  call_update_mittag: { ...ringsAt('logistics', 'ug', 842, 138, 'phone', [['emote', 'anger', 2], ['say', 2.6], ['pose', 'point'], ['wait', 1.2], ['pose', 'phone', 'phone'], ['say', 1.8]], { dir: -1, line: { floor: 'ug', x: 836, y: 132, w: 104 }, things: STORE() }), after: {
    0: both([['pose', 'idle', null], ['face', 1], ['pose', 'write', 'clipboard'], ['wait', 4], ['go', 8], ['pose', 'write', 'clipboard'], ['wait', 4], ['pose', 'idle', 'clipboard'], ['gest', 'thumbs', 1.4]], [['say', 1], ...pleased]), 1: both([['pose', 'cross', null], ['wait', 4], ['emote', '...', 2.4], ['wait', 4], ['emote', 'anger', 2.4], ['again']], [['pose', 'idle'], ['pose', 'inspect'], ['wait', 1.4], ['pose', 'lean'], ['emote', '...', 2], ['wait', 3], ['again']]),
    2: goes('ug', 856, 123, [['face', 1], ['pose', 'push', 'laptop'], ['wait', 1.3], ['pose', 'inspect', null], ['wait', 0.7], ['pose', 'push'], ['wait', 0.7], ['pose', 'inspect'], ['wait', 0.8], ['pose', 'idle'], ['to', 886, 138], ['face', -1], ['wait', 1], ['gest', 'thumbs', 1.4]], { cx: 826, hand: 'laptop', things: [...STORE(), thing('pic', 'ug', LOANER.x, LOANER.y, { p: 'laptop', late: 4.65, depth: 108 })], play: { caller: [['pose', 'idle', null], ['to', 835, 142], ['face', 1], ['wait', 6.8], ['to', 855, 124], ['face', 1], ['pose', 'inspect'], ['wait', 1.4], ['emote', 'heart', 2], ['pose', 'push'], ['wait', 0.6], ['pose', 'inspect']] } }),
    3: both([['pose', 'push', 'cable'], ['wait', 1], ['pose', 'show', 'cable'], ['wait', 1.4], ['emote', '?', 2], ['wait', 1.6], ['emote', '!', 2], ['pose', 'phone', 'phone'], ['say', 1.6]], [['say', 0.8], ['wait', 4], ['emote', '!', 1.8], ...sweats], { things: STORE({ off: 1 }) })
  } },
  // reinstalled, and Fortnite runs
  call_kevin_formatiert: { play: { kevin: [['pose', 'cheer'], ['wait', 1], ['pose', 'call'], ['say', 2], ['wait', 1.4], ['emote', 'sweat', 2], ['say', 2], ['emote', 'note', 2]], mueller: [['wait', 4], ['emote', '...', 2.4]] }, after: {
    0: both(null, [['say', 1], ['wait', 2.4], ['emote', '!', 2], ['pose', 'scratch'], ['wait', 1.4], ['emote', 'sweat', 2.4], ['pose', 'type']], { play: { kevin: [['wait', 1], ['say', 2], ['emote', '?', 2], ['gest', 'shrug', 1.4]] } }),
    1: atKevins([['pose', 'push', 'usb'], ['wait', 1.4], ['pose', 'type', null], ['wait', 4], ['say', 1.4], ['pose', 'type'], ['wait', 3], ['say', 1.4], ['pose', 'type']], [['wait', 4], ['emote', '?', 2], ['say', 1.4], ['wait', 3], ['emote', '?', 2], ['say', 1.4]]), 2: both(null, [['say', 0.8], ...pleased], { play: { kevin: [['emote', 'heart', 2.2], ['pose', 'type'], ['wait', 3], ['pose', 'cheer'], ['wait', 1], ['pose', 'type']] } }),
    3: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 1.6], ['pose', 'lean']], { play: { kevin: [['pose', 'look', 'paper'], ['wait', 2], ['pose', 'type', null], ['wait', 3], ['emote', 'sweat', 2], ['wait', 2], ['emote', 'heart', 2], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'type']] } })
  } },
  // Kevin's mother, with the photographs of 2009
  call_kevin_gerettet: { line: { floor: 'eg', x: 448, y: 134, w: 104 }, extras: { mama: onEg('mama', 484, 149, { dir: -1, prop: 'laptop' }) }, play: { kevin: [['emote', 'heart', 2], ['say', 2], ['wait', 1.2], ['say', 1.8], ['emote', 'sweat', 2]], mama: [['wait', 3], ['pose', 'look', 'laptop'], ['wait', 1.6], ['emote', 'sad', 2.4], ['pose', 'idle', 'laptop']] }, after: {
    0: goes('eg', 430, 154, [['face', 1], ['pose', 'cross'], ['wait', 5], ['emote', 'note', 2], ['gest', 'thumbs', 1.4]], { cx: 462, things: MAMAS_LAPTOP, extras: { son: onEg('kevin', 378, 151, { dir: 1, speed: 46 }) }, play: { kevin: [['pose', 'idle'], ...runTo(560, 138)], son: [['wait', 1.3], ['to', 457, 151], ['face', 1], ['pose', 'tinker'], ['wait', 4], ['emote', '!', 1.6], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'idle']], mama: [['pose', 'idle', null], ['to', 500, 151], ['face', -1], ['wait', 7], ['emote', 'heart', 2.8], ['say', 1.6]] } }),
    1: both(null, [...DOWN, ['wait', 4], ['emote', 'sad', 2.4]], { extras: { son: onEg('kevin', 400, 152, { dir: 1, speed: 40 }) }, play: { kevin: [['pose', 'idle'], ...runTo(560, 138)], son: [['wait', 1.4], ['to', 462, 152], ['gest', 'shrug', 1.4], ['say', 1.4], ['emote', 'sad', 2.8], ['wait', 3], ['speed', 18], ['to', 400, 152]], mama: [['wait', 5], ['emote', 'sad', 2.4], ['speed', 22], ['to', 566, 152]] } }),
    2: goes('eg', 457, 151, [['face', 1], ['pose', 'tinker'], ['wait', 3], ['pose', 'show', 'cable'], ['wait', 1], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]], { cx: 460, things: MAMAS_LAPTOP, play: { mama: [['pose', 'idle', null], ['to', 500, 151], ['face', -1], ['wait', 7], ['emote', 'heart', 2.6], ['wait', 1.4], ['emote', 'sad', 2.4]], gabi: [['wait', 8], ['emote', 'heart', 2.4], ['pose', 'chat', 'phone']] }, people: { gabi: { floor: 'eg', x: 440, y: 124, dir: 1 } } }),
    3: both(null, [...explains(2), ['emote', 'sad', 2.4]], { play: { kevin: [['wait', 3], ['emote', '!', 1.4], ['wait', 2], ['emote', 'sad', 2.8], ['pose', 'idle'], ['pose', 'scratch']], mama: [['wait', 6], ['pose', 'look', 'phone'], ['emote', 'sad', 2.4], ['wait', 1], ['pose', 'idle', 'laptop']] } })
  } },
  call_chantal_schach: { play: { chantal: [['emote', 'sweat', 2.2], ['say', 2.2], ['wait', 1.4], ['say', 1.6]], mueller: [['wait', 2], ['pose', 'lean', 'handset'], ['emote', '...', 2]] }, after: {
    0: both(null, [['pose', 'call'], ['say', 2.4], ['wait', 3], ...DOWN], { play: { chantal: [['wait', 2.4], ['emote', '...', 3], ['wait', 1.4], ['say', 1.4], ['emote', 'sad', 2], ...DOWN] } }), 1: both(null, [['say', 1], ['wait', 2], ['emote', 'note', 2], ...pleased], { play: { chantal: [['wait', 1.4], ['emote', 'note', 2.6], ['gest', 'cheer', 1.2], ['say', 1.4], ...DOWN] } }),
    2: both(null, [['say', 1.6], ['wait', 1.6], ['gest', 'thumbs', 1.2], ...pleased], { play: { chantal: [['wait', 1.8], ['emote', '!', 1.4], ['say', 1], ['gest', 'thumbs', 1.4], ['pose', 'idle'], ['pose', 'cross'], ['wait', 2], ['pose', 'type']] } })
  } },
  // the fourth one today whom Chantal has sent
  call_chantal_offen: { ...rings('jablonski', 'east2', [['emote', 'heart', 2], ['say', 2.2], ['emote', '?', 2]], { extras: { next: { look: 'gossip1', ...DESK.east1, sit: true, pose: 'call', prop: 'handset', owns: true } }, line: { floor: 'og3', x: 610, y: 132, w: 124 }, play: { mueller: [['wait', 2], ['emote', '...', 2.4]], next: [['wait', 4], ['emote', '?', 2], ['say', 1.4], ['again']] } }), after: {
    0: both([['emote', 'heart', 2.2], ['pose', 'type', null], ['wait', 3], ['emote', 'money', 2]], works, { play: { next: [['emote', 'heart', 2.2], ['pose', 'type', null], ['wait', 4], ['emote', 'money', 2]] } }), 1: both([['wait', 3], ['emote', 'heart', 2], ...DOWN], [['pose', 'look', 'paper'], ['wait', 2], ['say', 1.2], ['wait', 1], ['pose', 'look', 'paper'], ['wait', 2], ['say', 1.2], ...sigh], { play: { next: [['wait', 8], ['emote', 'anger', 2.8], ['pose', 'idle', null], ['pose', 'cross']] } }),
    2: both([['pose', 'look', 'phone'], ['wait', 3], ['emote', '...', 2], ['pose', 'type', null]], [['say', 1.4], ...pleased], { people: { chantal: { floor: 'og1', x: 152, y: 132, dir: 1, sit: true, pose: 'type' } }, line: { floor: 'og1', x: 152, y: 132, people: 1 }, play: { next: [['pose', 'type', null]], chantal: [['wait', 1.4], ['emote', '!', 1.6], ['pose', 'type'], ['wait', 3], ['emote', 'note', 2], ['gest', 'thumbs', 1.4]] } }),
    3: both([['wait', 3], ['emote', 'anger', 2.6], ['say', 1.8], ...slams], [...works, ['wait', 1], ['pose', 'call'], ...earful(2.4), ...DOWN], { play: { next: [['wait', 4], ['emote', 'anger', 2.4], ['say', 1.8], ...slams] } })
  } },
  // three routers in foil
  call_aluhut_folie: { ...rings('foilhat', 'east1', [['emote', 'heart', 2.2], ['say', 2.4], ['gest', 'cheer', 1.4], ['say', 1.6]], { things: [{ ...FOILS[0], replaces: 'path_aluhut_folie' }, FOILS[1], FOILS[2]], line: { floor: 'og3', x: 640, y: 127, w: 190 } }), after: {
    0: both([['emote', 'heart', 1.8], ['pose', 'idle'], ['stand'], ['speed', 46], ['to', 610, 136], ['to', 593, 122], ['face', -1], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['face', 1], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['to', 708, 127], ['face', 1], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['gest', 'thumbs', 1.4]], [['say', 1.6], ...pleased], { line: { floor: 'og3', x: 640, y: 127, w: 190, empty: true }, things: UNWRAPPED(3.8, 5.2, 9.2) }),
    1: toEast([['face', -1], ['pose', 'show', 'headphones'], ['wait', 2], ['pose', 'idle', null], ['wait', 2], ['emote', 'note', 2]], { hand: 'headphones', cx: 616, play: { caller: [['pose', 'idle'], ['wait', 4.4], ['emote', 'heart', 2.2], ['wear', 'headphones'], ['wait', 1], ['pose', 'lean']] } }),
    2: goes('og3', 612, 138, [['speed', 46], ['to', 593, 122], ['face', -1], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['face', 1], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['to', 708, 127], ['face', 1], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle']], { from: 60, cx: 640, things: UNWRAPPED(4.6, 6, 10), play: { caller: [['pose', 'idle'], ['stand'], ['to', 556, 140], ['face', 1], ['wait', 3], ['emote', '!', 2], ['gest', 'thumbs', 1.6], ['wait', 2], ['emote', '...', 2]] } }),
    3: both([['wait', 3], ['emote', '!', 1.4], ['pose', 'yell'], ['say', 1.4], ['pose', 'idle'], ['emote', 'heart', 2.2], ['gest', 'thumbs', 1.6]], explains(2, ['emote', '?', 2], ...DOWN))
  } },
  // the auditor has made a note of it
  call_audit_testserver: { play: { mueller: [['wait', 2], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.8]] }, after: {
    0: both(null, [['pose', 'idle'], ['wait', 0.6], ['pose', 'call'], ['say', 1.4], ['wait', 4], ['emote', 'heart', 2], ...DOWN], { people: { elster: { floor: 'og1', x: 726, y: 136, dir: 1 } }, line: { floor: 'og1', x: 742, y: 132, w: 92 }, play: { elster: [['pose', 'reach', 'folder'], ['wait', 1.6], ['pose', 'look', 'folder'], ['wait', 3], ['go', 10], ['pose', 'reach', 'folder'], ['wait', 1.4], ['pose', 'look', 'folder'], ['wait', 2], ['emote', '!', 1.8], ['gest', 'thumbs', 1.4]] } }),
    1: both(null, [['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 4], ['emote', 'sweat', 2], ['pose', 'type', null], ['wait', 4], ['emote', 'zzz', 2.4], ['again']]), 2: both(null, [['say', 2], ['wait', 2], ['emote', 'sad', 2], ['say', 1], ...DOWN]), 3: both(null, [['pose', 'idle'], ['gest', 'shrug', 1.4], ['pose', 'lean'], ['wait', 5], ['emote', 'sweat', 2.4]])
  } },
  // the mill runs, and has four sisters
  call_cnc_emulator: { ...ringsAt('technician', 'ug', 224, 140, 'phone', [['emote', 'heart', 2], ['say', 2.6], ['gest', 'thumbs', 1.4], ['pose', 'phone', 'phone'], ['say', 2]], { dir: -1, line: { floor: 'ug', x: 184, y: 134, w: 112 }, things: [thing('mill', 'ug', 140, 140, { runs: true })] }), after: {
    0: both([['wait', 4], ['emote', 'heart', 2], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]], [['say', 1], ['pose', 'idle'], ['pose', 'push', 'usb'], ['wait', 1.4], ['pose', 'write', 'usb'], ['wait', 1.4], ['pose', 'push', 'usb'], ['wait', 1.4], ['pose', 'show', 'usb'], ['wait', 1.4], ['pose', 'type', null]]), 1: both([['wait', 4], ['pose', 'look', 'phone'], ['emote', 'note', 2], ['pose', 'idle', null]], works),
    2: both([['wait', 2], ['emote', 'anger', 2.4], ['say', 1.4], ['pose', 'idle', null], ['pose', 'cross']], explains(2)),
    3: toEgon(126, [['face', 1], ['pose', 'push'], ['wait', 1.2], ['pose', 'show', 'usb'], ['wait', 1], ['pose', 'idle', 'usb'], ['speed', 40], ['to', 60, 144]], { cx: 176, things: [thing('mill', 'ug', 140, 140, { runs: true, lasts: 7 }), thing('mill', 'ug', 140, 140, { late: 7 }), thing('smoulder', 'ug', 162, 116, { much: 0.15, late: 7 })], play: { caller: [['pose', 'idle', null], ['wait', 5], ['emote', '?', 1.8], ['wait', 1.4], ['emote', '!', 2], ['pose', 'yell'], ['say', 1.8], ['pose', 'cross'], ['emote', 'anger', 2.4]] } })
  } },
  // blue is warm, and somebody laughed about it
  call_egon_blau: { play: { egon: [['say', 2.6], ['face', 1], ['pose', 'point'], ['wait', 1.4], ['pose', 'phone', 'phone'], ['face', -1], ['emote', 'money', 2], ['say', 1.8]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 3], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'type', null], ['gest', 'thumbs', 1.2]], { play: { egon: [['wait', 4], ['emote', 'heart', 2.2], ['pose', 'idle', null], ['gest', 'cheer', 1.6]] } }),
    1: goes('ug', 723, 131, [['face', 1], ['pose', 'push', 'paper'], ['wait', 1.5], ['pose', 'push', null], ['wait', 0.7], ['pose', 'idle'], ['go', -12, 6], ['face', 1], ['wait', 0.8], ['gest', 'thumbs', 1.4]], { from: -6, cx: 742, play: { egon: [['pose', 'idle', null], ['speed', 60], ['to', 767, 124], ['face', -1], ['pose', 'reach', 'paper'], ['wait', 1.7], ['pose', 'reach', null], ['wait', 1.7], ['pose', 'idle'], ['to', 772, 137], ['face', -1], ['emote', 'heart', 2]] } }),
    2: both(null, [['gest', 'shrug', 1.4], ['say', 0.8], ...DOWN], { play: { egon: [['gest', 'shrug', 1.6], ['wait', 1], ['pose', 'idle', null], ['speed', 20], ['to', 690, 140]] } })
  } },
  // anonymous, out of a department of one
  call_umfrage_folge: { play: { wichtig: [['pose', 'look', 'paper'], ['say', 2.4], ['wait', 1.4], ['pose', 'call', null], ['say', 2], ['emote', 'note', 2]], mueller: [['wait', 2], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, explains(4), { play: { wichtig: [['wait', 3], ['say', 0.8], ['wait', 3], ['say', 0.8], ['wait', 2], ['pose', 'write', 'paper'], ['wait', 2], ['pose', 'type', null]] } }), 1: both(null, [['say', 2], ['wait', 2], ['say', 2], ['emote', 'sweat', 2], ['wait', 2], ['again']], { play: { wichtig: [['wait', 2], ['say', 2], ['wait', 2], ['emote', 'note', 1.6], ['say', 2], ['again']] } }),
    2: both(null, [['say', 1.2], ['wait', 1], ['emote', 'sweat', 2.8], ['wait', 2], ...DOWN], { play: { wichtig: [['wait', 2], ['emote', '...', 3], ['wait', 1], ...DOWN] } }), 3: both(null, [['say', 1.2], ['wait', 3], ['emote', '...', 2], ['wait', 1], ['pose', 'show', 'handset'], ['wait', 1.4], ...DOWN], { play: { wichtig: [['wait', 1.2], ['emote', 'sweat', 2.4], ['gest', 'show', 1.4], ['say', 2], ...DOWN] } })
  } },
  // currywurst, through the ventilation
  call_wlp_geruch: { line: { floor: 'og1', x: 768, y: 133, w: 128 }, things: [thing('vent', 'og1', 783, 86, { depth: 2 }), thing('stink', 'og1', 784, 88, { w: 30, depth: 3 })], play: { sonntag: [['pose', 'scratch'], ['wait', 1.2], ['pose', 'phone', 'phone'], ['say', 2.4], ['emote', '?', 2], ['say', 1.4]], mueller: [['wait', 3], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, [['say', 1.2], ['wait', 1.4], ['say', 0.8], ...DOWN], { play: { sonntag: [['wait', 1.4], ['say', 1], ['wait', 1], ['pose', 'write', 'folder'], ['wait', 4], ['pose', 'idle', null]] } }), 1: both(null, [['say', 1], ['wait', 2.4], ['say', 0.8], ['wait', 1], ['pose', 'show', 'handset'], ...DOWN], { play: { sonntag: [['wait', 1], ['emote', '...', 2], ['say', 1.2], ['wait', 1.4], ['emote', 'anger', 2.2], ['pose', 'idle', null], ['pose', 'cross']] } }),
    2: both(null, [['say', 1.4], ['wait', 1.4], ...pleased], { play: { sonntag: [['wait', 1.6], ['emote', 'heart', 2.2], ['say', 1], ['pose', 'idle', null], ['gest', 'thumbs', 1.4]] } })
  } },
  // the slow days
  call_deka_stimmung: { play: { gabi: [['face', -1], ['wait', 0.8], ['face', 1], ['say', 2.6], ['emote', 'zzz', 2.4], ['wait', 1], ['say', 1.6]], mueller: [['wait', 3], ['emote', 'zzz', 2.4]] }, after: {
    0: both(null, [['say', 1.2], ['wait', 4], ['pose', 'show', 'handset'], ['emote', '!', 1.8], ['wait', 1], ...DOWN], { play: { gabi: [['wait', 1.2], ['emote', '...', 2], ['say', 0.8], ['pose', 'idle'], ['wait', 1.6], ['pose', 'yell'], ['emote', 'anger', 2.4], ['say', 2.6], ['wait', 1], ['say', 2]] } }), 1: both(null, [['say', 4], ['wait', 1], ['say', 3], ['emote', 'note', 2], ...DOWN], { play: { gabi: [['wait', 2.4], ['emote', 'note', 2.6], ['gest', 'cheer', 1.4], ['wait', 1], ['pose', 'shiver'], ['wait', 1.4], ['pose', 'call'], ['emote', 'heart', 2]] } }),
    2: both(null, [['say', 1], ...pleased], { play: { gabi: [['wait', 1], ['emote', 'idea', 1.8], ['pose', 'idle'], ['pose', 'write', 'clipboard'], ['wait', 4], ['pose', 'inspect', 'clipboard'], ['wait', 1.4], ['pose', 'write', 'clipboard'], ['wait', 3], ['again']] } })
  } },
  // a friend of the firm, on the top floor
  call_diskret_1: { play: { mueller: [['emote', '?', 2.2], ['wait', 2], ['face', -1], ['wait', 1], ['face', 1], ['say', 0.8]] }, after: {
    0: both(null, [['say', 1.2], ['wait', 4], ['emote', '...', 2.4], ['wait', 1], ['pose', 'show', 'handset'], ['wait', 1.4], ...sweats]),
    1: goes('og5', 136, 143, [['to', 150, 132], ['face', 1], ['sit'], ['pose', 'type'], ['wait', 1.8], ['pose', 'idle'], ['stand'], ['to', 134, 142], ['face', 1], ['wait', 1], ['gest', 'thumbs', 1.2]], { cx: 166, extras: { friend: { look: 'vicechef', floor: 'og5', x: 208, y: 140, dir: -1 } }, play: { friend: [['pose', 'cross'], ['wait', 5], ['pose', 'idle'], ['emote', 'note', 1.8], ['gest', 'thumbs', 1.4], ['say', 1.4]] } }),
    2: both(null, [['face', -1], ['wait', 0.5], ['face', 1], ['say', 1.4], ['wait', 1.4], ['say', 1.4], ['emote', 'sweat', 2], ['wait', 1.4], ['say', 1.4], ['wait', 1], ['pose', 'show', 'handset'], ['emote', '?', 1.8], ['wait', 1], ...DOWN])
  } },
  call_diskret_2: { play: { mueller: [['emote', '!', 1.8], ['wait', 2.4], ['emote', '...', 2.4], ['face', -1], ['wait', 1], ['face', 1]] }, after: {
    0: goes('og5', 136, 143, [['to', 150, 132], ['face', 1], ['sit'], ['pose', 'type'], ['wait', 2.2], ['pose', 'idle'], ['stand'], ['to', 136, 143], ['to', 70, 143], ['emote', 'sweat', 2.4]], { cx: 124, extras: { friend: { look: 'vicechef', floor: 'og5', x: 208, y: 140, dir: -1, pose: 'phone', prop: 'phone' }, pa: { look: 'lady', floor: 'og5', x: 44, y: 141, dir: 1 } }, play: { friend: [['wait', 3.8], ['pose', 'point', 'phone'], ['wait', 1.6], ['pose', 'phone', 'phone'], ['say', 2.4]], pa: [['pose', 'look', 'folder'], ['wait', 6], ['pose', 'cross', null], ['emote', '...', 2.6]] } }),
    1: both(null, [['say', 1.4], ['wait', 4], ['emote', 'note', 2], ['pose', 'idle'], ['wait', 1], ['pose', 'lean']]), 2: both(null, [['pose', 'idle'], ['pose', 'point'], ['say', 1.4], ['pose', 'type']])
  } },
  // bay two, until further notice
  call_diskret_3: { play: { mueller: [['pose', 'inspect', 'card'], ['emote', '?', 2.2], ['wait', 2.4], ['pose', 'show', 'card'], ['emote', '!', 2], ['wait', 2]] }, after: {
    0: { play: { mueller: [['pose', 'idle', 'card'], ['stand'], ['to', 716, 140], ['pose', 'push', 'card'], ['wait', 1.2], ['pose', 'idle', null], ['wait', 1], ['home']] } },
    1: goes('eg', 728, 154, [['face', 1], ['pose', 'idle'], ['wait', 1], ['gest', 'thumbs', 0.8], ['wait', 1.4], ['emote', 'sweat', 2], ['pose', 'wave'], ['wait', 1.2], ['pose', 'idle']], { from: -40, cx: 752, people: { wichtig: { floor: 'eg', x: 790, y: 152, dir: -1 } }, play: { wichtig: [['wait', 3], ['to', 756, 153], ['pose', 'wave'], ['wait', 1.2], ['pose', 'idle'], ['say', 1.4]] } }),
    2: { line: { floor: 'eg', x: 760, y: 147, w: 116 }, holds: 12, things: [thing('smallcar', 'eg', 726, 150, { depth: 150, way: [[5.6, 560], [8, 726]] })], extras: { proud: onEg('kevin', 770, 155, { dir: 1, hidden: true }) }, people: { ...KEVIN, wichtig: { floor: 'eg', x: 804, y: 155, dir: -1 } }, play: { mueller: [['face', -1], ['pose', 'show', 'card'], ['wait', 2.7], ['pose', 'idle', null], ['wait', 1], ['face', 1], ['emote', 'note', 2]], kevin: [['pose', 'idle'], ['stand'], ['to', 664, 140], ['face', 1], ['pose', 'push'], ['wait', 0.4], ['pose', 'show', 'card'], ['emote', '!', 1.2], ['wait', 0.8], ['pose', 'idle', 'card'], ...runTo(560, 138)], wichtig: [['wait', 8.4], ['emote', '?', 1.8], ['wait', 0.8], ['pose', 'wave'], ['wait', 1.2], ['pose', 'idle']], proud: [['wait', 8.6], ['show'], ['wait', 2.6], ['pose', 'wave'], ['wait', 1.6], ['pose', 'idle'], ['emote', 'note', 2]] } }
  } },
  // Brandt, the other one: he sells, without full stops
  call_kalt_1: { play: { mueller: [['emote', '...', 2.4], ['wait', 1.6], ['gest', 'callaway', 2.4], ['wait', 3], ['gest', 'calldrum', 3], ['wait', 3.4], ['gest', 'calldoodle', 6], ['wait', 4], ['emote', 'zzz', 2.4], ['wait', 2.4]] }, after: {
    0: both(null, [['say', 1], ['wait', 1.6], ...DOWN]), 1: both(null, [['say', 1.2], ['wait', 1.4], ['emote', 'note', 2], ...pleased]), 2: both(null, [['say', 0.8], ['gest', 'calldoodle', 2.4], ['wait', 2.4], ['pose', 'idle'], ['wait', 1.4], ['pose', 'type'], ['emote', '...', 2]])
  } },
  // ticket 108, seven years old
  call_grabowski_1: { play: { mueller: [['emote', '?', 2], ['wait', 3], ['emote', '...', 2]] }, after: {
    0: both(null, [['pose', 'type', 'handset'], ['wait', 2.4], ['emote', '!', 2], ['wait', 2.6], ['pose', 'look', 'paper'], ['emote', 'heart', 2.2], ['wait', 2], ['pose', 'type', null]]), 1: both(null, [['say', 1], ['wait', 2], ['pose', 'show', 'handset'], ['wait', 1], ...guilty]), 2: both(null, [['say', 0.8], ['pose', 'lean', 'handset'], ['wait', 4], ['emote', 'note', 2], ['wait', 4], ['emote', 'heart', 2], ['say', 0.8], ...DOWN])
  } },
  call_grabowski_2: { play: { mueller: [['pose', 'look', 'paper'], ['wait', 3], ['pose', 'idle', null], ['pose', 'inspect'], ['emote', '!', 1.8], ['wait', 1.4], ['emote', '...', 2.4]] }, after: {
    0: { play: { mueller: [['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 2], ['pose', 'lean'], ['emote', '...', 2]] } }, 1: { play: { mueller: [['pose', 'push'], ['wait', 0.8], ['pose', 'show', 'paper'], ['emote', 'note', 2], ['wait', 1.4], ['pose', 'call', null], ['say', 1.4], ['wait', 3.4], ['emote', 'heart', 2.6], ['wait', 1], ['pose', 'idle'], ['pose', 'lean']] } }
  } },
  // telephone tennis with the south
  call_tennis_1: { play: { mueller: [['pose', 'look', 'paper'], ['wait', 2], ['pose', 'call', null], ['wait', 3], ['say', 0.8], ['emote', '...', 2]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'push', 'paper'], ['wait', 1], ['pose', 'idle', null], ['gest', 'shrug', 1.2], ['pose', 'type']]), 1: both(null, [['say', 1.2], ...DOWN, ['wait', 1], ['emote', '...', 2]]), 2: both(null, [['say', 0.8], ['pose', 'idle'], ['wait', 1.4], ['pose', 'call'], ['wait', 1.4], ['pose', 'idle'], ['wait', 1.4], ['pose', 'call'], ['wait', 1.4], ['emote', '?', 2], ['say', 0.8], ...sigh])
  } },
  call_tennis_2: { play: { mueller: [['pose', 'look', 'paper'], ['emote', '...', 2], ['wait', 1.4], ['pose', 'call', null], ['wait', 3], ['emote', 'sad', 2.2]] }, after: {
    0: both(null, [['pose', 'idle'], ['pose', 'type'], ['wait', 3], ['pose', 'idle'], ['wait', 1], ['emote', '!', 1.6], ['wait', 0.8], ['emote', '...', 2]]), 1: both(null, [['say', 1], ['wait', 1.6], ['emote', 'sweat', 2], ['gest', 'shrug', 1.4], ...DOWN]), 2: both(null, [['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 4], ['pose', 'show', 'mail'], ['emote', 'note', 2], ['wait', 1.6], ['pose', 'type', null]])
  } },
  call_tennis_3: { play: { mueller: [['emote', '!', 2], ['wait', 2.4], ['emote', 'heart', 2], ['wait', 1.4], ['pose', 'look', 'paper'], ['emote', '?', 2.2], ['wait', 1.6], ['pose', 'call', null]] }, after: {
    0: both(null, [['say', 1.4], ['emote', '?', 1.8], ['wait', 1], ['say', 1.4], ['emote', '?', 1.8], ['wait', 1], ['emote', 'note', 2.6], ['gest', 'cheer', 1.2], ...DOWN]), 1: both(null, [['say', 0.8], ['wait', 1], ['pose', 'idle'], ['pose', 'push', 'paper'], ['wait', 0.8], ['pose', 'lean', null], ['emote', 'note', 2]])
  } },
  // one tray against everything with a bar code
  call_orgone_hotline: { nodes: { hangup: { play: { mueller: [['pose', 'show', 'handset'], ['wait', 2.6], ['emote', '?', 1.8], ['pose', 'idle', null]] } }, redial: { play: { mueller: [['pose', 'call'], ['wait', 1.4], ['say', 1.2]] } } }, play: { wichtig: [['speed', 18], ['go', -46, 4], ['emote', '?', 1.8], ['wait', 1.4], ['go', -30], ['pose', 'cross']], mueller: [['emote', 'sweat', 2], ['wait', 2], ['say', 0.8]] }, after: {
    res_order: both(null, [['say', 1.2], ['wait', 1], ['emote', '?', 1.8], ['say', 0.6], ...DOWN], { holds: 5, play: { wichtig: [['pose', 'idle'], ['wait', 1.6], ['gest', 'thumbs', 1.6], ['emote', 'heart', 2], ['speed', 22], ['go', -60, 4]] } }), res_mock: both(null, [['say', 0.8], ['wait', 1.4], ['emote', '!', 1.8], ['pose', 'show', 'handset'], ['wait', 1.6], ...DOWN]), res_hangup: both(null, [['pose', 'idle'], ['wait', 1], ['pose', 'type']])
  } },
  call_orgone_invoice: { play: { elster: [['pose', 'look', 'paper'], ['say', 2.8], ['emote', 'money', 2], ['pose', 'call', null], ['say', 1.8]], mueller: [['wait', 3], ['emote', 'sweat', 2.6]] }, after: {
    0: both(null, [['say', 1.2], ['wait', 1.6], ['pose', 'idle'], ['wait', 3], ['pose', 'look', 'paper'], ['emote', '...', 2.4], ['wait', 1.6], ['pose', 'type', null]], { play: { elster: [['wait', 1.4], ['say', 1.4], ['pose', 'idle'], ['pose', 'write', 'paper'], ['wait', 3], ['pose', 'type', null]] } }), 1: both(null, [['say', 1], ['emote', 'sad', 2], ['wait', 2], ['emote', 'money', 2], ...DOWN], { play: { elster: [['wait', 1.4], ['emote', '...', 2], ['say', 1.2], ['pose', 'idle'], ['pose', 'write', 'folder'], ['wait', 4], ['pose', 'type', null]] } }),
    2: both(null, [['say', 0.8], ['gest', 'shrug', 1.2], ['wait', 2], ...sweats], { play: { elster: [['wait', 1], ['pose', 'show', 'paper'], ['say', 1.2], ['wait', 1], ['pose', 'push', 'paper'], ['wait', 1], ['pose', 'type', null]] } })
  } },
  call_orgone_callback: { play: { mueller: [['wait', 1], ['emote', '!', 2], ['wait', 1.4], ['pose', 'show', 'handset'], ['emote', '?', 2.2], ['wait', 1.4], ['pose', 'call', null]] }, after: {
    0: both(null, [['say', 1], ['wait', 1.4], ['emote', 'anger', 2], ['say', 1], ['wait', 1.4], ['emote', 'anger', 2], ['say', 1], ...sigh]), 1: both(null, [['say', 1], ['emote', 'note', 2], ...pleased]), 2: both(null, [['say', 1], ['wait', 1.4], ['pose', 'show', 'handset'], ['wait', 1], ...DOWN])
  } }
};
