import { officeAlarm, onEg, onIt, onOg1, runTo, thing } from './acts-kit.js';
import { pic, ZOOM } from './errand-things.js';
import { STAIR_DOOR } from '../art/it-left.js';

// Sidequests that are played (src/staging/acts.js says how a line is read).
//
// The building site lies before the entrance, on the ground floor's asphalt
// between the door (540) and the boss's car (655).

// ---------- the pothole (sq_noise) ----------
const SITE = { floor: 'eg', x: 600, y: 116, z: 1.4 };
const SITE_LINE = { floor: 'eg', x: 604, y: 156, w: 132 };
const HOLE = [thing('pothole', 'eg', 616, 157, { depth: 130 }), thing('cone', 'eg', 600, 168), thing('cone', 'eg', 650, 168)];
const DRILLING = [['pose', 'drill', 'jack'], ['wait', 3], ['pose', 'idle', null], ['wait', 0.7], ['again']];
const CREW = {
  digger1: onEg('digger1', 598, 157, { dir: 1, pose: 'drill', prop: 'jack' }),
  digger2: onEg('digger2', 638, 156, { dir: -1, pose: 'drill', prop: 'jack' }),
  digger3: onEg('digger3', 634, 166, { dir: -1, pose: 'drill', prop: 'jack' }),
  foreman: onEg('foreman', 572, 160, { dir: 1, prop: 'clipboard' })
};
const CREW_PLAY = { digger1: [['wait', 2.2], ...DRILLING], digger2: DRILLING, digger3: [['wait', 1], ...DRILLING], foreman: [['gest', 'point', 1.6], ['say', 1.8], ['wait', 1.4], ['gest', 'yell', 1.6], ['say', 1.6], ['wait', 2.4], ['again']] };
const AT_WORK = [...HOLE, thing('excavator', 'eg', 516, 138, { dig: true }), thing('laser', 'eg', 607, 146), thing('dust', 'eg', 618, 158, { w: 34, much: 0.35 })];

// office 312 after the toast: on the desk, and in the middle of the room
const TOASTER = thing('toaster', 'og3', 588, 120, { depth: 133 }), BOTTLE = o => thing('bottle', 'og3', 622, 146, { depth: 146, ...o });
// its hook out in the corridor, and Müller fetching it
const HOOK = o => thing('wallbottle', 'og3', 506, 80, { depth: 1, ...o }), FETCH = [['speed', 84], ['go', 74, 15], ['face', 1], ['pose', 'wash'], ['wait', 0.6], ['pose', 'show', 'extinguisher'], ['wait', 0.5]];

// the colleague's desk with a will of its own (sitStandDesk's top lies 15 over
// its foot, whoever sits on it has the feet 12 below), and the ride on it
const DESK = o => thing('risingdesk', 'og3', 638, 132, { replaces: 'sitStandDesk', ...o });
const ride = (from, to) => [['sit'], ['face', -1], ['pose', 'idle'], ...Array.from({ length: Math.round((to - from) * 5) }, (_, i) => [['put', 8, -3 - Math.round(8 + 43 * (from + 0.5 + i / 5) / 5)], ['wait', 0.2]]).flat()];
// a slice of salami, from Müller's hand down to the dog, and where it lay
const SALAMI = [[112, 1.3, 0.12], [122, 1.42, 0.12], [133, 1.54, 0.1], [147, 1.64, 1.5]].map(([y, late, lasts]) => thing('pic', 'og2', 701, y, { p: 'salami', depth: 149, late, lasts })).concat(thing('pic', 'og2', 712, 126, { p: 'heart', depth: 149, late: 3.2, lasts: 2.4, hop: 3 }));
// the kitchen after the powder: floor, worktop, table, bench
const WHITE = o => [thing('dusted', 'og2', 30, 160, { w: 266, h: 37, depth: 1, ...o }), thing('powder', 'og2', 106, 105, { w: 92, depth: 110 }), thing('powder', 'og2', 140, 117, { w: 20, depth: 139 }), thing('powder', 'og2', 228, 113, { w: 28, depth: 128 })];
// the keypad beside the fire button, and the code typed on it
const KEYPAD = thing('pic', 'og2', 514, 95, { p: 'keypad', depth: 1 }), TAPS = Array.from({ length: 4 }, () => [['pose', 'reach'], ['wait', 0.3], ['pose', 'push'], ['wait', 0.2]]).flat();
const SMOKERS = o => thing('smokers', 'eg', 263, 112, { ids: ['clerk1', 'cfo', 'hrclerk'], depth: 1, ...o });
// the back entrance: the guard's place with his crossword and his coffee, the
// glass door, and the parcel the courier has put down to hammer on it
const GUARDPOST = [thing('seat', 'eg', 511, 134, { dir: -1, depth: 133.5 }), pic('paper', 'eg', 485, 108, { depth: 131 }), pic('mug', 'eg', 493, 108, { depth: 131 })];
const BACKDOOR = then => thing('doorleaf', 'eg', 518, 148, { is: 'shut', dir: 1, depth: 136, then }), DROPPED = o => pic('parcel', 'eg', 552, 146, { depth: 146, ...o });
// the corridor ankle-deep in black pages, and the stack on the copier
const PAPER = o => [thing('paperfloor', 'og2', 390, 154, { w: 128, h: 30, depth: 1 }), thing('paperstack', 'og2', 399, 90, { w: 30, high: 44, black: true, depth: 125, ...o })];
// the lost LAN cable, a tug at it on one's knees, and the archive's shelf
// full of toner on its way over
const LANCABLE = o => thing('cable', 'og2', 412, 146, o), TUG = [['pose', 'push'], ['wait', 0.35], ['pose', 'carry'], ['wait', 0.25]];
const TONERSHELF = o => thing('tonershelf', 'ug', 812, 121, { depth: 121.5, ...o });
// the copier's display, red and in a panic
const BLINK = o => thing('blinker', 'og2', 401, 98, { w: 10, h: 5, depth: 125, ...o });

export const ACTS_SIDEQUESTS = {
  // the convoy has unloaded an excavator the size of a house, three
  // jackhammers and something like a laser, for a hole of five centimetres
  sq_noise_1: {
    things: [...AT_WORK, thing('lowloader', 'eg', 660, 176, { way: [[2.6, 660], [8.5, 960]] })],
    extras: CREW, play: CREW_PLAY, shake: 1, line: SITE_LINE,
    shots: [{ ...SITE, at: 1.6, secs: 6.5 }],
    after: {
      // he shouts from the window, and the foreman looks up
      0: { play: { mueller: [['face', 1], ['gest', 'yell', 2.6], ['say', 2.6], ['wait', 3.4], ['pose', 'cross']], foreman: [['pose', 'idle'], ['face', 1], ['wait', 2.2], ['emote', '?', 2.4], ['wait', 1.4], ['gest', 'shrug', 2], ['wait', 3], ['gest', 'yell', 2], ['say', 2], ['wait', 2]] }, shots: [{ ...SITE, z: 1.8, x: 590, y: 122, at: 2.6, secs: 4 }] },
      // the headphones on, back to the desk, and the world ends softly
      1: { view: { x: 716, z: 1.9 }, shake: 0.35, play: { mueller: [['speed', 70], ['to', 690, 132], ['face', 1], ['sit'], ['pose', 'show', 'headphones'], ['wait', 1.2], ['wear', 'headphones'], ['pose', 'idle', null], ['wait', 0.6], ['pose', 'type']] } },
      2: { shake: 0.6, play: { mueller: [['face', 1], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 2], ['pose', 'cross']] } }
    }
  },
  // silence, and a crater with the excavator in it
  sq_noise_2a: {
    things: [thing('crater', 'eg', 530, 152, { w: 122, depth: 120 }), thing('excavator', 'eg', 536, 148, { stuck: true }), thing('craterlip', 'eg', 540, 160, { w: 74 }), thing('cone', 'eg', 645, 172)],
    extras: { digger1: onEg('digger1', 640, 170, { dir: -1, pose: 'scratch' }), digger2: onEg('digger2', 556, 176, { dir: 1, pose: 'idle' }), foreman: onEg('foreman', 622, 176, { dir: -1, prop: 'clipboard' }) },
    play: { digger1: [['pose', 'scratch'], ['wait', 3], ['pose', 'idle'], ['wait', 1.4], ['again']], digger2: [['pose', 'cross'], ['wait', 4], ['gest', 'shrug', 1.6], ['wait', 3], ['again']], foreman: [['wait', 1.5], ['gest', 'point', 1.8], ['wait', 4], ['face', 1], ['wait', 1.6], ['face', -1], ['again']] },
    line: SITE_LINE, shots: [{ ...SITE, x: 592, at: 1.8, secs: 6 }],
    after: {
      0: { line: null, view: { x: 740, z: 1.8 }, dark: 0.5, things: [thing('blinddown', 'og2', 763, 88, { depth: 1, late: 0.5 })], play: { mueller: [['pose', 'reach'], ['wait', 1.7], ['pose', 'idle'], ['speed', 50], ['to', 690, 132], ['face', 1], ['sit'], ['pose', 'type']] } },
      1: { play: { mueller: [['face', 1], ['pose', 'phoneup'], ['wait', 3], ['face', -1], ['pose', 'idle', null], ['wait', 1], ['gest', 'shrug', 2]] } }
    }
  },
  // the plate that shakes the house: his teeth chatter, nobody can type
  sq_noise_2b: {
    things: [...HOLE, thing('plate', 'eg', 560, 160, { way: [[0, 560], [5, 616], [10, 560], [15, 616], [20, 560], [25, 616], [30, 560]] }), thing('excavator', 'eg', 516, 138), thing('dust', 'eg', 600, 160, { w: 60, much: 0.3 })],
    extras: { digger1: onEg('digger1', 548, 161, { dir: 1, pose: 'push', speed: 11.2 }), digger2: onEg('digger2', 640, 158, { dir: -1 }), foreman: onEg('foreman', 634, 170, { dir: -1, prop: 'clipboard' }) },
    play: { digger1: [['go', 56], ['go', 0], ['again']], foreman: [['gest', 'thumbs', 2], ['wait', 5], ['again']] },
    shake: 2.2, line: SITE_LINE, shots: [{ ...SITE, at: 2.4, secs: 4.5 }],
    after: {
      // off to the kitchen, where only the water in the glass trembles
      0: {
        line: null, shake: 0.2, shots: [{ floor: 'og2', x: 178, y: 112, z: 1.9, at: 1.7, empty: true }],
        things: [thing('waterglass', 'og2', 150, 116, { depth: 139, shakes: true })], extras: { me: onIt('mueller', 168, 137, { dir: -1, hidden: true }), boss: onIt('wichtig', 268, 138, { dir: -1, hidden: true }) },
        play: { mueller: [['stand'], ['wait', 0.2], ['speed', 70], ['to', 588, 140], ['hide']], me: [['wait', 1.6], ['show'], ['emote', 'sweat', 2], ['wait', 2.2], ['face', 1], ['wait', 1.4], ['pose', 'nod'], ['wait', 1.4], ['pose', 'idle'], ['wait', 1], ['face', -1], ['wait', 2], ['face', 1]], boss: [['wait', 2.3], ['show'], ['speed', 44], ['to', 198, 138], ['pose', 'point'], ['say', 1.4], ['pose', 'idle'], ['emote', '?', 2.4], ['wait', 2.4], ['pose', 'cross']] }
      },
      1: { play: { mueller: [['pose', 'type'], ['wait', 4], ['pose', 'lean']] } }
    }
  },
  // the foreman roars back, cheerfully: there is budget left for this year
  sq_noise_2c: {
    things: AT_WORK, extras: CREW,
    play: { ...CREW_PLAY, foreman: [['face', 1], ['gest', 'yell', 3], ['say', 3], ['wait', 3.4], ['gest', 'cheer', 1.6], ['wait', 1.8], ['gest', 'point', 1.8], ['say', 2], ['wait', 2.4], ['again']] },
    shake: 0.8, line: SITE_LINE, shots: [{ ...SITE, x: 586, z: 1.8, at: 1.2, secs: 6 }],
    after: {
      // down he goes, and digs up the front garden; the boss at the window
      0: {
        things: [thing('excavator', 'eg', 530, 146, { dig: true, rider: 'mueller', way: [[0, 530], [7, 552], [14, 534], [21, 560], [28, 530]] }), thing('heap', 'eg', 622, 152, { grows: 9, w: 40 }), thing('crater', 'eg', 594, 160, { w: 46, depth: 121 }), thing('dust', 'eg', 616, 158, { w: 30, much: 0.4 })],
        people: { wichtig: { floor: 'og2', x: 790, y: 124, dir: 1 } }, shake: 1,
        play: { mueller: [['hide']], digger1: [['pose', 'idle', null], ['go', 48, 14], ['face', -1], ['pose', 'cheer'], ['wait', 2], ['pose', 'cross']], digger2: [['pose', 'idle', null], ['go', 32, 16], ['face', -1], ['pose', 'cross']], digger3: [['hide']], foreman: [['pose', 'idle'], ['go', -30, 12], ['face', 1], ['gest', 'thumbs', 3]], wichtig: [['wait', 6.4], ['emote', '!', 2], ['wait', 2], ['pose', 'cross'], ['emote', '...', 3]] },
        line: SITE_LINE, shots: [{ ...SITE, x: 588, z: 1.5, at: 0.5, secs: 6 }]
      },
      1: { shake: 0.4, play: { mueller: [['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['wait', 0.6], ['face', -1], ['gest', 'shrug', 2]] } }
    }
  },

  // ---------- fire, real and not ----------
  // burnt popcorn: smoke out of the microwave, and everybody runs for the stairs
  sq_fire_1: {
    view: { x: 246, z: 1.6 }, things: [thing('smoulder', 'og2', 190, 92, { much: 0.7 }), ...officeAlarm(300)],
    extras: { run1: onIt('clerk1', 214, 136, { dir: 1, speed: 58 }), run2: onIt('clerk2', 190, 140, { dir: 1, speed: 66 }), run3: onIt('hrclerk', 166, 134, { dir: 1, speed: 52 }) },
    play: { run1: [['wait', 0.6], ['emote', '!', 2], ...runTo(470, 130, 58)], run2: [['wait', 1.8], ...runTo(470, 138, 66)], run3: [['wait', 1], ['pose', 'yell'], ['say', 1.2], ['pose', 'idle'], ...runTo(470, 130, 52)], mueller: [['face', -1], ['emote', '?', 2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 3], ['again']] },
    after: {
      0: { view: { x: 220, z: 1.6 }, things: [thing('cloud', 'og2', 190, 112, { late: 2.4, lasts: 9, r: 52, depth: 700 }), thing('cloud', 'og2', 226, 116, { late: 3, lasts: 9, r: 44, depth: 701 })], play: { mueller: [['pose', 'kick'], ['wait', 0.7], ['speed', 60], ['pose', 'push', 'extinguisher'], ['to', 232, 130], ['face', -1], ['pose', 'push', 'extinguisher'], ['say', 2], ['wait', 2], ['pose', 'cheer', null], ['wait', 2], ['pose', 'idle']] } },
      2: {
        things: [thing('fireengine', 'eg', 545, 140)], extras: { outMe: onEg('mueller', 612, 164, { dir: -1 }), out1: onEg('clerk1', 580, 160, { dir: 1 }), out2: onEg('hrclerk', 638, 166, { dir: -1 }) },
        play: { mueller: [['hide']], outMe: [['pose', 'shiver']], out1: [['pose', 'shiver'], ['wait', 5], ['say', 1.6], ['again']], out2: [['pose', 'cross'], ['wait', 4], ['face', 1], ['wait', 1.6], ['face', -1], ['again']] }, shots: [{ floor: 'eg', x: 608, y: 118, z: 1.5, at: 0.2 }]
      }
    }
  },
  sq_fire_2a: {
    view: { x: 212, z: 1.7 }, things: WHITE(),
    play: { egon: [['put', -58, 18], ['face', -1], ['go', -100, 19], ['pose', 'push'], ['speed', 8], ['glide', -103], ['glide', -98], ['pose', 'show'], ['wait', 1.2], ['pose', 'idle'], ['face', 1], ['emote', 'anger', 2.4], ['pose', 'cross'], ['wait', 3.4], ['face', -1], ['loop'], ['pose', 'push'], ['glide', -103], ['glide', -98], ['pose', 'show'], ['wait', 1.2], ['face', 1], ['pose', 'cross'], ['wait', 4], ['face', -1], ['again']], mueller: [['face', -1], ['wait', 3], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['wait', 2], ['emote', 'sweat', 2], ['wait', 3], ['again']] },
    after: {
      // the broom into his hand, and he sweeps himself a way back to the door
      0: { things: WHITE({ swept: [3, 6, 176, 70] }), play: { egon: [['face', 1], ['pose', 'yell'], ['say', 1], ['pose', 'show', 'broom'], ['wait', 1.3], ['pose', 'cross', null], ['wait', 3], ['gest', 'point', 1.6], ['say', 1], ['wait', 3], ['again']], mueller: [['pose', 'cheer'], ['wait', 0.5], ['pose', 'idle'], ['speed', 80], ['to', 268, 139], ['to', 202, 140], ['face', -1], ['pose', 'push', 'broom'], ['wait', 0.5], ['face', 1], ['pose', 'sweep', 'broom'], ['speed', 13], ['glide', -14], ['emote', 'sweat', 2.4], ['face', -1], ['wait', 1.4], ['pose', 'idle', 'broom']] } },
      1: { things: WHITE(), play: { mueller: [['pose', 'shiver'], ['emote', 'sweat', 2], ['wait', 1], ['speed', 20], ['to', 304, 134], ['pose', 'shiver'], ['wait', 0.6], ['speed', 26], ['to', 354, 128], ['hide']], egon: [['face', 1], ['wait', 1.2], ['speed', 40], ['to', 214, 138], ['pose', 'yell'], ['say', 2.4], ['emote', 'anger', 3], ['pose', 'cross']] } }
    }
  },
  sq_fire_2c: {
    play: { wichtig: [['pose', 'shiver'], ['wait', 4], ['face', 1], ['wait', 1], ['again']], mueller: [['pose', 'shiver'], ['wait', 2.4], ['pose', 'idle'], ['face', 1], ['wait', 1.4], ['face', -1], ['again']] },
    after: { 0: { play: { mueller: [['face', 'wichtig'], ['wait', 0.4], ['wear', 'shirtsleeves'], ['pose', 'show', 'suitjacket'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 0.6], ['pose', 'shiver'], ['emote', 'sweat', 2.4], ['wait', 4], ['face', -1], ['wait', 1], ['face', 1]], wichtig: [['face', 'mueller'], ['pose', 'shiver'], ['wait', 1.4], ['pose', 'reach'], ['wait', 0.4], ['pose', 'idle'], ['wear', 'jacket'], ['wait', 0.4], ['say', 1.4], ['gest', 'thumbs', 2], ['pose', 'cross']] } }, 1: { play: { wichtig: [['face', -1], ['pose', 'idle'], ['wait', 2.2], ['say', 0.9], ['wait', 0.3], ['go', 6], ['face', 1], ['pose', 'cross']], mueller: [['gest', 'point', 1.4], ['say', 1.4], ['wait', 2.4], ['pose', 'shrug']] } } }
  },
  // the alarm he leaned on, and who comes of it
  sq_alarm_fail_1: {
    view: { x: 456, z: 1.8 }, things: [...officeAlarm(426, { late: 0.8 }), KEYPAD],
    play: { mueller: [['put', 85, -14], ['face', -1], ['pose', 'cross'], ['wait', 0.8], ['emote', '!', 2], ['pose', 'idle'], ['go', 72, -8], ['face', 1], ['wait', 1.2], ['face', -1], ['pose', 'shrug'], ['wait', 2], ['pose', 'idle']], egon: [['put', -62, 4], ['wait', 1], ['speed', 70], ['pose', 'yell'], ['to', 458, 134], ['face', 1], ['pose', 'yell'], ['say', 2.4], ['emote', 'anger', 2], ['pose', 'cross'], ['wait', 2], ['pose', 'point'], ['say', 1.6], ['pose', 'cross']] },
    after: {
      // his back to Müller, his front to the keypad beside the button
      0: { things: [...officeAlarm(426, { lasts: 4.6 }), KEYPAD], play: { egon: [['gest', 'point', 1], ['say', 1], ['wait', 0.4], ['speed', 60], ['to', 499, 127], ['face', 1], ...TAPS, ['pose', 'idle'], ['wait', 1], ['face', -1], ['pose', 'cross']], mueller: [['wait', 0.6], ['speed', 60], ['to', 474, 144], ['to', 440, 138], ['face', 1], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle']] } },
      1: { things: [...officeAlarm(426, { lasts: 5.4 }), KEYPAD], play: { mueller: [['emote', 'sweat', 1.4], ['speed', 84], ['to', 470, 148], ['to', 326, 150], ['hide']], egon: [['wait', 0.5], ['face', -1], ['pose', 'yell'], ['say', 2], ['emote', 'anger', 2], ['speed', 60], ['to', 499, 127], ['face', 1], ...TAPS, ['pose', 'cross']] } }
    }
  },
  // six men in full gear with axes, and nothing to break
  sq_alarm_fail_2: {
    view: { x: 412, z: 1.7 }, people: { kevin: { floor: 'og2', x: 468, y: 136, dir: -1 } },
    extras: { man1: onIt('firefighter', 330, 130, { dir: 1, prop: 'hammer', talks: true, speed: 48 }), man2: onIt('firefighter', 318, 138, { dir: 1, prop: 'extinguisher', speed: 46 }), man3: onIt('firefighter', 306, 128, { dir: 1, prop: 'hammer', speed: 44 }) },
    play: { man1: [['to', 396, 130], ['pose', 'yell'], ['say', 2], ['pose', 'cross'], ['wait', 2], ['face', -1], ['wait', 1], ['face', 1], ['say', 2], ['wait', 2], ['again']], man2: [['wait', 0.6], ['to', 440, 144], ['face', -1], ['pose', 'look'], ['wait', 2.4], ['face', -1], ['wait', 1.6], ['again']], man3: [['wait', 1], ['to', 374, 146], ['pose', 'kick'], ['wait', 0.8], ['pose', 'idle'], ['wait', 3], ['again']], kevin: [['emote', 'sweat', 4], ['wait', 4], ['go', 10], ['face', -1], ['wait', 3], ['again']], mueller: [['face', -1], ['emote', '!', 2], ['wait', 3], ['pose', 'shrug'], ['wait', 2], ['pose', 'idle']] },
    after: {
      0: { play: { mueller: [['face', -1], ['gest', 'point', 1.6], ['say', 1.6], ['wait', 1.8], ['face', 1], ['wait', 1.6], ['pose', 'cross']], man1: [['wait', 1.2], ['pose', 'thumbs'], ['say', 1.4], ['pose', 'idle'], ['face', -1], ['speed', 60], ['to', 330, 130], ['hide']], man2: [['wait', 1.6], ['speed', 66], ['to', 392, 147], ['to', 326, 136], ['hide']], man3: [['wait', 1.4], ['speed', 60], ['to', 316, 128], ['hide']], boss: [['wait', 3], ['show'], ['speed', 52], ['to', 440, 138], ['face', -1], ['say', 1.8], ['gest', 'thumbs', 2.4], ['emote', 'heart', 2]] }, extras: { boss: onIt('wichtig', 540, 134, { dir: -1, hidden: true }) } },
      1: { play: { man1: [['pose', 'drink', 'mug'], ['wait', 3], ['say', 2], ['again']], man2: [['ground'], ['pose', 'drink', 'mug'], ['wait', 5], ['say', 2], ['again']], man3: [['to', 378, 146], ['face', 1], ['ground'], ['pose', 'drink', 'mug'], ['wait', 4], ['emote', 'note', 2], ['again']], mueller: [['gest', 'show', 1.6, 'mug'], ['wait', 2], ['pose', 'drink', 'mug']] } },
      2: { things: [thing('kickeddoor', 'og2', STAIR_DOOR.x, 112, { depth: 1, late: 2.6 })], play: { mueller: runTo(472, 126, 74), man1: [['wait', 1.6], ['to', 440, 128], ['face', 1], ['pose', 'kick'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.6], ['pose', 'kick'], ['wait', 1.6], ['pose', 'shrug']], man3: [['wait', 2], ['face', -1], ['pose', 'kick'], ['wait', 1], ['pose', 'idle']] } }
    }
  },
  // once a year, and the boss has the stopwatch
  sq_fire_drill_1: {
    things: officeAlarm(430), extras: { run1: onIt('clerk1', 360, 130, { dir: 1, speed: 40 }), run2: onIt('clerk2', 330, 136, { dir: 1, speed: 34 }), run3: onIt('hrclerk', 300, 132, { dir: 1, speed: 46 }) },
    play: { wichtig: [['go', 2, 12], ['face', -1], ['pose', 'yell', 'clipboard'], ['say', 2.4], ['pose', 'write', 'clipboard'], ['wait', 1.6], ['pose', 'point'], ['say', 1.4], ['pose', 'write', 'clipboard'], ['wait', 2], ['again']], run1: [['wait', 0.8], ...runTo(468, 118, 40)], run2: [['wait', 1.4], ...runTo(468, 120, 34)], run3: [['wait', 3], ...runTo(468, 118, 50)], mueller: [['face', -1], ['go', 24, 14], ['face', -1], ['pose', 'cross']] },
    after: { 0: { things: [...officeAlarm(430), thing('wallbottle', 'og2', 493, 78, { lasts: 1.1, replaces: 'path_fire_marshal', gives: 1.1 })], play: { mueller: [['speed', 60], ['go', 10, 8], ['face', 1], ['pose', 'reach', null], ['wait', 0.8], ['pose', 'show', 'extinguisher'], ['go', 14, 16], ['face', -1], ['pose', 'cheer', 'extinguisher'], ['say', 2], ['pose', 'show', 'extinguisher'], ['wait', 3], ['pose', 'cheer', 'extinguisher']], wichtig: [['face', 1], ['emote', '?', 2], ['wait', 1.6], ['pose', 'write', 'clipboard']] } }, 2: { play: { mueller: [['wait', 0.6], ['speed', 18], ['go', 0, 2], ['hide']], wichtig: [['wait', 2], ['pose', 'write', 'clipboard']] } } }
  },
  // office 312: the toaster smokes, the extinguisher stands in the middle of the room
  sq_fire_ext_1: {
    view: { x: 586, z: 1.7, y: 106 }, things: [TOASTER, thing('smoulder', 'og3', 594, 110, { much: 0.5 }), BOTTLE(), HOOK({ bare: true })],
    play: { mueller: [['put', -28, 4], ['speed', 24], ['go', 6, 2], ['face', 1], ['emote', '?', 2], ['wait', 1.8], ['pose', 'scratch'], ['wait', 1.8], ['pose', 'idle'], ['go', 16, 4], ['face', 1], ['pose', 'inspect'], ['wait', 2.4], ['pose', 'idle'], ['go', 4, 4], ['face', 1], ['wait', 1], ['again']] },
    after: {
      0: { things: [TOASTER, BOTTLE({ lasts: 1.5 }), HOOK({ bare: true }), thing('smoulder', 'og3', 594, 110, { much: 0.5, lasts: 3 }), thing('later', 'og3', 594, 120, { replaces: 'path_sq_ext_spray', gives: 3.6 }), thing('cloud', 'og3', 594, 116, { late: 2.6, lasts: 9, r: 36, depth: 700 })], play: { mueller: [...FETCH, ['go', 90, 12], ['face', -1], ['pose', 'push', 'extinguisher'], ['wait', 4.4], ['pose', 'cheer', 'extinguisher'], ['wait', 2], ['pose', 'idle']] } },
      1: { things: [TOASTER, BOTTLE({ lasts: 1.5 }), HOOK({ bare: true, lasts: 3.8 }), HOOK({ late: 3.8 }), thing('smoulder', 'og3', 594, 110, { much: 0.3 })], play: { mueller: [...FETCH, ['pose', 'idle', 'extinguisher'], ['to', 519, 127], ['face', -1], ['pose', 'reach', 'extinguisher'], ['wait', 0.8], ['pose', 'idle', null], ['wait', 0.4], ['gest', 'thumbs', 2]] } },
      2: { things: [TOASTER, BOTTLE({ lasts: 1.5 }), HOOK({ bare: true }), thing('smoulder', 'og3', 594, 110, { much: 0.3 })], play: { mueller: [['gest', 'thumbs', 0.01], ...FETCH, ['face', -1], ['wait', 0.5], ['face', 1], ['wait', 0.5], ['pose', 'push', 'rucksack'], ['wait', 0.9], ['pose', 'idle', 'rucksack'], ['emote', 'sweat', 2], ['speed', 66], ['to', 446, 132], ['hide']] } }
    }
  },

  // ---------- things on the ground, and things that give way ----------
  // the boss on his way, the eyes on his telephone
  sq_loose_cable: {
    view: { x: 414, z: 1.8, y: 110 }, things: [LANCABLE()], play: { wichtig: [['put', -26, 4], ['pose', 'phone', 'phone'], ['wait', 6], ['again']], mueller: [['go', 4, -4], ['face', 1], ['emote', '!', 2], ['wait', 1.4], ['face', -1], ['wait', 2], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['face', 1], ['again']] },
    after: {
      0: { things: [LANCABLE({ lasts: 1.2 })], play: { mueller: [['go', 20, 6], ['pose', 'wash'], ['wait', 0.9], ['pose', 'show', 'cable'], ['wait', 1.6], ['pose', 'idle', null], ['emote', 'note', 2]], wichtig: [['wait', 2.6], ['speed', 20], ['to', 456, 140]] } },
      // up on this side, down on the other, the eyes on the phone
      1: { things: [LANCABLE()], play: { wichtig: [['wait', 0.4], ['speed', 26], ['to', 408, 144], ['to', 420, 143], ['wait', 0.15], ['speed', 20], ['to', 424, 138], ['to', 431, 138], ['to', 437, 152], ['wait', 0.3], ['speed', 26], ['to', 546, 152], ['hide']], mueller: [['go', -8, -8], ['face', 1], ['wait', 2.8], ['pose', 'reach'], ['wait', 0.8], ['pose', 'shrug'], ['wait', 1.2], ['pose', 'idle'], ['emote', 'sad', 2]] } },
      2: { things: [LANCABLE({ lasts: 2.4, replaces: 'path_cable_stuck' }), LANCABLE({ taped: true, late: 2.4, replaces: 'path_cable_stuck' })], play: { mueller: [['go', 24, 6], ['kneel'], ['pose', 'push', 'tape'], ['wait', 2.4], ['stand'], ['pose', 'idle', null], ['go', 24, -4], ['face', -1], ['gest', 'thumbs', 2]], wichtig: [['wait', 5], ['speed', 20], ['to', 440, 148]] } }
    }
  },
  sq_loose_cable_2a: {
    view: { x: 424, z: 1.9, y: 112 }, things: [LANCABLE({ taped: true, replaces: 'path_cable_stuck' })], extras: { tech: onIt('technician', 470, 145, { dir: -1, pose: 'push', talks: true }) },
    play: { tech: [['knees'], ...TUG, ...TUG, ['pose', 'yell'], ['say', 1.8], ['wait', 0.4], ...TUG, ['emote', 'anger', 2.4], ['wait', 0.8], ['again']], mueller: [['go', -10], ['face', 1], ['wait', 2], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 4], ['again']] },
    after: {
      0: { things: [LANCABLE({ taped: true, lasts: 4.4, replaces: 'path_cable_stuck' })], play: { mueller: [['go', -14, 8], ['face', 1], ['knees'], ...[0, 1, 2].flatMap(() => [['pose', 'push', 'boxcutter'], ['wait', 0.45], ['pose', 'carry', 'boxcutter'], ['wait', 0.25]]), ['stand'], ['pose', 'shrug', null]], tech: [...TUG, ...TUG, ['wait', 0.4], ['stand'], ['pose', 'show', 'greycable'], ['say', 2], ['pose', 'shrug'], ['wait', 1.4], ['pose', 'idle']] } },
      1: { things: [LANCABLE({ taped: true, replaces: 'path_cable_stuck' })], play: { mueller: [['gest', 'point', 1.6], ['say', 1.6], ['go', 26, -8], ['face', -1], ['pose', 'cross']], tech: [['pose', 'idle'], ['emote', 'anger', 3], ['wait', 1.6], ['pose', 'push', 'boxcutter'], ['wait', 0.9], ['stand'], ['speed', 60], ['to', 428, 150], ['to', 400, 146], ['face', 1], ['knees'], ['pose', 'push', 'boxcutter'], ['wait', 0.9], ['stand'], ['pose', 'idle', null], ['emote', 'anger', 2], ['speed', 40], ['to', 548, 150], ['hide']] } }
    }
  },
  sq_shelf_1: {
    view: { x: 830, z: 1.9 }, things: [TONERSHELF()], play: { mueller: [['put', -34], ['face', 1], ['emote', '!', 2], ['wait', 1.4], ['go', -20], ['pose', 'reach'], ['wait', 0.8], ['pose', 'shiver'], ['wait', 0.6], ['pose', 'idle'], ['go', -34], ['face', 1], ['pose', 'scratch'], ['wait', 1.8], ['pose', 'idle'], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [TONERSHELF({ upright: [1.6, 2.6], replaces: 'path_shelf_bauamt', gives: 1.6 }), thing('dust', 'ug', 811, 110, { w: 10, much: 0.5, late: 0.8, lasts: 4 })], shake: 0.4, play: { mueller: [['go', -20], ['face', 1], ['pose', 'push', 'drill'], ['wait', 4.4], ['pose', 'idle', null], ['emote', 'sweat', 2.4], ['go', -34], ['face', 1], ['pose', 'lean'], ['wait', 1.6], ['pose', 'cross']] } },
      1: { things: [TONERSHELF({ note: 2.4, replaces: 'path_shelf_a38' })], play: { mueller: [['go', -21], ['face', 1], ['pose', 'write', 'paper'], ['wait', 1.4], ['pose', 'reach', 'paper'], ['wait', 0.6], ['pose', 'reach', null], ['wait', 0.4], ['pose', 'idle'], ['emote', 'note', 2], ['wait', 0.6], ['speed', 24], ['to', 690, 130], ['hide']] } },
      2: { things: [TONERSHELF({ ties: [2.2, 3.1, 4], replaces: 'path_shelf_iso' })], play: { mueller: [['speed', 62], ['to', 842, 132], ['to', 874, 127], ['face', -1], ...[0, 1, 2].flatMap(() => [['pose', 'reach', 'ties'], ['wait', 0.6], ['pose', 'push', 'ties'], ['wait', 0.3]]), ['pose', 'push', null], ['wait', 0.8], ['pose', 'cross']] } }
    }
  },
  // the intern carries what is bigger than the intern
  sq_package_help: {
    view: { x: 372, z: 1.9 }, extras: { trainee: onIt('intern', 423, 143, { dir: -1, pose: 'carry', prop: 'bigparcel', talks: true, speed: 10 }) },
    play: { trainee: [['say', 2], ['emote', 'sweat', 2.4], ['glide', -5], ['glide', -2], ['glide', -6], ['wait', 0.8], ['say', 1.6], ['glide', 0], ['glide', -3], ['wait', 0.6], ['again']], mueller: [['face', 1], ['wait', 3], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['wait', 4], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'cheer'], ['say', 2], ['wait', 1], ['pose', 'thumbs']], trainee: [['emote', '...', 2.4], ['wait', 2.4], ['speed', 9], ['to', 476, 132], ['hide']] } },
      // down the stairs with it to the first floor, where the door flies open and shut again
      1: {
        shots: [{ floor: 'og1', x: 318, y: 112, z: 2, at: 2.7 }], things: [thing('doorleaf', 'og1', 297, 146, { is: 'shut', dir: -1, depth: 131, then: [[4, 'open'], [7.2, 'shut']] })],
        extras: { me: onOg1('mueller', 384, 136, { dir: -1, prop: 'bigparcel', pose: 'carry', speed: 30 }), marketing: onOg1('chantal', 250, 136, { dir: 1 }) },
        play: {
          trainee: [['wait', 0.9], ['pose', 'idle', null], ['emote', 'heart', 2.6], ['wait', 1], ['gest', 'thumbs', 2]],
          mueller: [['speed', 60], ['to', 402, 146], ['pose', 'carry', 'bigparcel'], ['emote', 'sweat', 2], ['wait', 0.4], ['face', 1], ['speed', 46], ['to', 462, 132], ['to', 474, 122], ['hide']],
          me: [['wait', 2.4], ['to', 324, 136], ['emote', 'sweat', 1.2], ['wait', 3.2], ['emote', '...', 2], ['wait', 1.2], ['emote', 'anger', 3]],
          marketing: [['wait', 3], ['speed', 50], ['to', 288, 136], ['pose', 'yell'], ['say', 1.4], ['emote', 'anger', 2], ['pose', 'point'], ['say', 1.2], ['wait', 0.4], ['pose', 'idle'], ['speed', 34], ['to', 240, 136]]
        }
      }
    }
  },

  // ---------- at a desk and what comes to it ----------
  // a desk of its own will: it goes up, and up
  sq_desk_rise_1: {
    view: { x: 660, z: 1.8, y: 100 }, things: [DESK({ upTo: 8, secs: 10 })], play: { mueller: [['go', 6, 4], ['face', 1], ['emote', '!', 2], ['pose', 'push'], ['wait', 1.2], ['pose', 'reach'], ['wait', 2], ['pose', 'scratch'], ['wait', 1.2], ['pose', 'reach'], ['wait', 2], ['again']] },
    after: {
      0: { things: [DESK({ from: 8, secs: 2.2, stops: true }), thing('cutcable', 'og3', 690, 133, { late: 2.2 }), thing('zap', 'og3', 696, 124, { lasts: 0.8, late: 2.2, depth: 160 })], play: { mueller: [['gest', 'thumbs', 0.01], ['speed', 90], ['go', 8], ['face', 1], ['crawl'], ['pose', 'push', null], ['speed', 24], ['glide', 32], ['wait', 0.4], ['pose', 'push', 'cable'], ['wait', 0.6], ['glide', 12], ['stand'], ['speed', 50], ['go', 2, 6], ['face', 1], ['pose', 'show', 'cable'], ['emote', '?', 2], ['wait', 2], ['gest', 'thumbs', 2]] } },
      // up he goes with it: the desk's rise, step by step, and down in a jump
      1: { view: { x: 660, z: 1.6, y: 92 }, things: [DESK({ from: 8, upTo: 51, secs: 5, stops: true, depth: 60 })], play: { mueller: [['go', 8, 4], ['face', -1], ['pose', 'push'], ['wait', 0.2], ...ride(0.6, 5), ['emote', '!', 1.4], ['pose', 'shiver'], ['wait', 0.6], ['stand'], ['pose', 'cheer'], ['speed', 120], ...[[3, -54], [-2, -52], [-7, -44], [-11, -30], [-15, -13]].flatMap(([x, y]) => [['put', x, y], ['wait', 0.07]]), ['put', -18, 5], ['speed', 40], ['crouch'], ['wait', 0.5], ['stand'], ['face', 1], ['emote', 'sweat', 2.4], ['pose', 'look'], ['wait', 1.6], ['pose', 'shrug']] } },
      2: { things: [DESK({ from: 8, upTo: 8, secs: 0.01, book: 1.1 })], play: { mueller: [['pose', 'cheer', 'manual'], ['wait', 0.7], ['pose', 'kick', 'manual'], ['wait', 0.4], ['pose', 'push', null], ['wait', 0.8], ['go', -8, 6], ['face', 1], ['pose', 'idle'], ['emote', '?', 2], ['wait', 1.4], ['pose', 'shrug']] } }
    }
  },
  // the dog under the desk, and the boss in the door
  sq_dog_found_1: {
    things: [thing('dog', 'og2', 716, 146)], play: { wichtig: [['put', -70], ['speed', 60], ['go', 0], ['face', 1], ['emote', '!', 1.6], ['pose', 'yell'], ['say', 2.4], ['pose', 'point'], ['say', 2], ['pose', 'cross'], ['wait', 3]], mueller: [['wait', 1], ['pose', 'idle'], ['emote', '?', 2], ['wait', 2], ['face', -1], ['wait', 6]] },
    after: { 0: { things: [thing('dog', 'og2', 716, 146)], play: { mueller: [['face', -1], ['gest', 'show', 2], ['say', 2.4]], wichtig: [['wait', 2.6], ['pose', 'scratch'], ['wait', 2], ['pose', 'thumbs'], ['say', 1.6], ['pose', 'idle'], ['speed', 26], ['to', 560, 134]] } }, 1: { things: [thing('dog', 'og2', 716, 146)], shake: 0, play: { wichtig: [['emote', 'anger', 3], ['pose', 'yell'], ['say', 3.4], ['speed', 64], ['to', 534, 130], ['hide']], mueller: [['wait', 5], ['face', 1], ['pose', 'wash'], ['wait', 1.4], ['pose', 'type'], ['emote', 'heart', 2.6]] } } }
  },
  sq_dog_found_2a: { things: [thing('dog', 'og2', 716, 146)], after: { 1: { things: [thing('dog', 'og2', 716, 146), ...SALAMI], play: { mueller: [['pose', 'show', 'pizza'], ['wait', 1.1], ['pose', 'reach', 'pizza'], ['wait', 1.4], ['pose', 'drink', 'pizza'], ['emote', 'heart', 3], ['wait', 1.8], ['pose', 'type', null]] } } } },

  // ---------- printers ----------
  sq_printer_1: {
    view: { x: 416, z: 2 }, things: [thing('smoulder', 'og2', 412, 80, { much: 0.1 }), BLINK()], play: { mueller: [['go', -20, 4], ['face', 1], ['emote', '!', 2], ['wait', 1.8], ['pose', 'scratch'], ['wait', 1.4], ['crouch'], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['emote', '?', 2], ['wait', 1.4], ['stand'], ['pose', 'cross'], ['wait', 1.6], ['pose', 'idle'], ['again']] },
    after: {
      0: { things: [BLINK()], play: { mueller: [['go', -20, 4], ['face', 1], ['pose', 'push'], ['wait', 0.5], ['pose', 'call'], ['say', 1.4], ['wait', 1.6], ['emote', '?', 2], ['say', 1.6], ['wait', 1], ['pose', 'idle'], ['go', -24, 6], ['face', 1], ['emote', 'sweat', 2]] }, shake: 0.3 },
      1: { shake: 0, things: [BLINK({ lasts: 0.7 }), thing('smashedprinter', 'og2', 398, 121, { depth: 1, late: 0.7, gone: ['printer', 'paper'] }), thing('shards', 'og2', 418, 96, { late: 0.7, lasts: 7, depth: 140 }), thing('zap', 'og2', 412, 92, { late: 0.7, lasts: 1, depth: 127 })], play: { mueller: [['go', -20, 4], ['face', 1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'cross']] } }
    }
  },
  // black pages of noughts and ones, and no end of them
  sq_printer_2b: {
    shake: 0.25, view: { x: 430, z: 1.8 }, things: [...PAPER(), thing('sheets', 'og2', 426, 100, { black: true, floorY: 134, depth: 126 }), thing('sheets', 'og2', 402, 100, { black: true, dir: -1, floorY: 138, depth: 125 })], play: { mueller: [['put', 32, 6], ['face', -1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 2], ['go', 40, 6], ['face', -1], ['wait', 1.4], ['go', 32, 6], ['face', -1], ['again']] },
    after: {
      0: { shake: 0, things: PAPER({ late: -9 }), extras: { taker: onIt('clerk2', 508, 136, { dir: -1, speed: 40 }) }, play: { mueller: [['crouch'], ['pose', 'push', 'papers'], ['wait', 1.2], ['stand'], ['go', 42, 8], ['face', 1], ['pose', 'show', 'papers'], ['say', 1], ['wait', 1.6], ['pose', 'idle', null], ['wait', 1], ['emote', 'note', 2]], taker: [['wait', 0.8], ['to', 474, 136], ['wait', 1], ['pose', 'reach'], ['wait', 0.5], ['pose', 'show', 'papers'], ['emote', 'heart', 2], ['wait', 1.6], ['pose', 'look', 'papers']] } },
      1: { shake: 0, things: [...PAPER({ late: -9 }), thing('sheets', 'og2', 426, 100, { black: true, floorY: 134, depth: 126, lasts: 1.4 })], play: { mueller: [['go', 20, 2], ['face', -1], ['crouch'], ['pose', 'push', null], ['wait', 0.7], ['stand'], ['pose', 'show', 'cable'], ['wait', 1.6], ['pose', 'idle', null], ['go', 34, 8], ['face', -1], ['emote', 'sad', 2.4]] } }
    }
  },
  // an angry bunch of people, and nobody dares
  sq_printer_jam_1: {
    extras: { angry1: onIt('clerk1', 446, 132, { dir: -1, talks: true }), angry2: onIt('hrclerk', 466, 138, { dir: -1, talks: true }), angry3: onIt('clerk2', 395, 143, { dir: 1, talks: true }) },
    play: { angry1: [['pose', 'point'], ['say', 1.8], ['pose', 'cross'], ['wait', 3], ['again']], angry2: [['wait', 1.8], ['pose', 'yell'], ['say', 1.6], ['pose', 'cross'], ['wait', 2.6], ['again']], angry3: [['wait', 3.4], ['gest', 'shrug', 1.6], ['say', 1.6], ['pose', 'cross'], ['wait', 1.6], ['again']], mueller: [['wait', 2], ['face', -1], ['wait', 1], ['face', 1], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: {
      0: { things: [thing('cloud', 'og2', 418, 104, { late: 1.6, lasts: 4, r: 16, cols: ['#23262d', '#4a4f5a'], depth: 700 })], play: { mueller: [['go', -4], ['face', 1], ['pose', 'push'], ['wait', 2.6], ['pose', 'show', 'paper'], ['wait', 1.6], ['pose', 'idle', null]], angry1: [['pose', 'look'], ['wait', 3.4], ['pose', 'cheer']], angry2: [['pose', 'cross'], ['wait', 3.8], ['pose', 'thumbs']], angry3: [['pose', 'idle'], ['wait', 3.4], ['pose', 'cheer']] } },
      1: { play: { mueller: [['face', 1], ['pose', 'look', 'manual'], ['say', 3], ['gest', 'point', 1.6]], angry1: [['pose', 'idle'], ['wait', 1.4], ['go', 14], ['face', -1]], angry2: [['pose', 'idle'], ['wait', 1.2], ['go', 10], ['face', -1]], angry3: [['pose', 'idle'], ['wait', 1.6], ['go', -20], ['face', 1]] } },
      2: { things: [thing('sign', 'og2', 413, 112, { text: ['DEFEKT', 'BROKEN'], col: '#c0392b', depth: 125, late: 1.1 })], play: { mueller: [['face', 1], ['pose', 'reach', 'paper'], ['wait', 1.1], ['pose', 'idle', null], ['go', 26, 5], ['face', -1], ['wait', 0.4], ['pose', 'cross']], angry1: [['emote', 'anger', 3], ['wait', 1.6], ['to', 474, 126], ['hide']], angry2: [['emote', 'sad', 3], ['wait', 2], ['to', 520, 134]], angry3: [['emote', 'anger', 3], ['wait', 1.4], ['to', 320, 134]] } }
    }
  },
  // he has to sign, and there is no cable
  sq_cable_hunt_1: {
    play: { wichtig: [['pose', 'yell'], ['say', 2.4], ['pose', 'point'], ['say', 1.6], ['pose', 'push'], ['wait', 0.8], ['pose', 'cross'], ['wait', 1.4], ['again']], mueller: [['face', 1], ['pose', 'inspect'], ['wait', 2.4], ['pose', 'idle'], ['face', -1], ['emote', 'sweat', 2], ['wait', 2], ['face', 1], ['pose', 'reach'], ['wait', 1.2], ['again']] },
    after: {
      1: { view: { x: 500, z: 1.3 }, play: { mueller: [['speed', 54], ['to', 612, 140], ['face', -1], ['pose', 'push'], ['wait', 0.8], ['pose', 'carry', 'cable'], ['go', 0], ['face', 1], ['pose', 'push', 'cable'], ['wait', 1], ['pose', 'idle', null], ['gest', 'thumbs', 2]], wichtig: [['pose', 'cross'], ['wait', 9], ['pose', 'write', 'paper'], ['wait', 1.6], ['pose', 'cheer', null]] } },
      2: { play: { mueller: [['face', -1], ['gest', 'shrug', 2.4], ['say', 1.6]], wichtig: [['wait', 1.6], ['pose', 'yell'], ['say', 2.6], ['pose', 'write', 'paper'], ['wait', 1.6], ['emote', 'anger', 3], ['pose', 'idle', null], ['speed', 60], ['to', 318, 128], ['hide']] } }
    }
  },
  // the old machine, the white costume, and a step back
  sq_toner_trap: {
    play: { elster: [['go', 0, 4], ['gest', 'point', 1.8], ['say', 2.2], ['wait', 1], ['go', -22, 6], ['face', 1], ['pose', 'cross'], ['wait', 5], ['say', 1.4], ['wait', 3]], mueller: [['wait', 2], ['face', 1], ['pose', 'inspect'], ['wait', 2], ['pose', 'idle'], ['face', -1], ['wait', 1.4], ['face', 1], ['wait', 2], ['again']] },
    after: {
      0: { things: [thing('later', 'og1', 874, 124, { replaces: 'path_toner_dodge', gives: 3.4 }), thing('cloud', 'og1', 874, 112, { late: 3, lasts: 6, r: 34, cols: ['#36a6cf', '#5cc3e6', '#2a7f9f'], depth: 700 })], play: { mueller: [['face', -1], ['speed', 22], ['to', 800, 144], ['wait', 1.4], ['face', 1], ['emote', 'note', 2.4]], elster: [['wait', 1], ['go', 10], ['face', 1], ['pose', 'push'], ['wait', 1], ['pose', 'yell'], ['say', 2.4], ['emote', 'anger', 3]] } },
      1: { things: [thing('cloud', 'og1', 878, 112, { late: 1, lasts: 8, r: 44, cols: ['#36a6cf', '#5cc3e6', '#2a7f9f'], depth: 700 })], play: { mueller: [['face', 1], ['pose', 'push'], ['wait', 1.4], ['pose', 'shrug'], ['wait', 2.6], ['pose', 'idle'], ['face', -1], ['emote', '...', 2], ['wait', 1.6], ['to', 812, 142]], elster: [['wait', 1.4], ['pose', 'cheer'], ['say', 1.6], ['emote', 'note', 2.4], ['pose', 'idle']] } }
    }
  },

  // ---------- people ----------
  // two department heads, forehead to forehead
  sq_boss_fight_hallway_1: {
    extras: { bjoern: onIt('neighbour', 458, 126, { dir: -1, talks: true }) }, silent: true, view: { x: 440, z: 2, y: 108 },
    play: { markus: [['go', 12, 2], ['face', 1], ['pose', 'yell'], ['say', 1.8], ['pose', 'point'], ['wait', 1.4], ['again']], bjoern: [['wait', 1.8], ['go', -2], ['face', -1], ['pose', 'yell'], ['say', 1.6], ['pose', 'cross'], ['emote', 'anger', 2], ['wait', 0.4], ['again']], mueller: [['go', -48, 22], ['face', 1], ['emote', '...', 2], ['wait', 3], ['go', -38, 22], ['face', 1], ['wait', 1], ['go', -48, 22], ['face', 1], ['wait', 3], ['again']] },
    after: {
      0: { play: { mueller: [['go', -30, 10], ['face', 1], ['gest', 'show', 1.6], ['say', 1.6], ['wait', 0.9], ['pose', 'shiver'], ['wait', 0.5], ['pose', 'idle'], ['speed', 60], ['to', 446, 146], ['emote', 'sweat', 2.4], ['to', 566, 138], ['hide']], markus: [['pose', 'idle'], ['wait', 2.4], ['face', -1], ['pose', 'yell'], ['say', 2], ['pose', 'cross']], bjoern: [['pose', 'idle'], ['wait', 2.4], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } },
      1: { play: { mueller: [['face', -1], ['to', 316, 126], ['hide']] } },
      // between the two of them with the ball: one squeezes it, then the other
      2: { play: {
        mueller: [['speed', 58], ['go', 3, 5], ['face', -1], ['pose', 'push', 'ball'], ['wait', 0.6], ['pose', 'idle', null], ['wait', 1.6], ['pose', 'show', 'ball'], ['wait', 0.3], ['face', 1], ['pose', 'push', 'ball'], ['wait', 0.4], ['pose', 'idle', null], ['wait', 1.8], ['pose', 'show', 'ball'], ['wait', 0.4], ['speed', 34], ['to', 474, 140], ['to', 566, 136], ['hide']],
        markus: [['pose', 'idle'], ['go', -6, 2], ['face', 1], ['wait', 1.2], ['pose', 'push', 'ball'], ['wait', 0.5], ['pose', 'show', 'ball'], ['wait', 0.8], ['pose', 'idle', null], ['emote', '?', 2.4], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.2], ['pose', 'idle']],
        bjoern: [['pose', 'idle'], ['go', 18], ['face', -1], ['wait', 3.6], ['pose', 'push', 'ball'], ['wait', 0.5], ['pose', 'show', 'ball'], ['wait', 0.8], ['pose', 'idle', null], ['emote', '?', 2.4], ['wait', 1.4], ['face', 1]]
      } }
    }
  },
  // in tears on the stairs
  sq_crying_intern_1: {
    extras: { trainee: onIt('intern', 496, 128, { dir: -1, ground: 'huddle', talks: true }) }, play: { trainee: [['emote', 'sad', 4], ['wait', 3], ['say', 2.4], ['wait', 2], ['again']], mueller: [['go', 4, 12], ['face', 1], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 4], ['again']] },
    after: {
      0: { people: { kevin: { floor: 'og2', x: 528, y: 130, dir: -1, pose: 'cross' } }, play: { mueller: [['pose', 'show', 'chocolate'], ['wait', 2], ['pose', 'idle', null], ['wait', 2], ['gest', 'thumbs', 2]], trainee: [['wait', 1.6], ['pose', 'drink', 'chocolate'], ['wait', 3], ['emote', 'heart', 2.6]] } },
      1: { play: { mueller: [['ground'], ['pose', 'type', 'laptop'], ['wait', 5], ['stand'], ['pose', 'cheer', null], ['wait', 2], ['pose', 'idle']], trainee: [['stand'], ['wait', 4], ['pose', 'cheer'], ['emote', 'heart', 3]] } },
      2: { play: { mueller: [['go', 12, 12], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['say', 2.4], ['wait', 1], ['to', 420, 134]], trainee: [['wait', 2], ['emote', 'sad', 6], ['pose', 'shiver']] } }
    }
  },
  // a guard asleep, and a courier hammering at the glass
  sq_sleeping_guard_1: {
    view: { x: 516, z: 2, y: 110 }, things: [...GUARDPOST, BACKDOOR(), DROPPED()], extras: { guard: onEg('security', 511, 134, { dir: -1, sit: true, pose: 'sleep' }), bringer: onEg('courier', 539, 140, { dir: -1, pose: 'push', talks: true }) },
    play: { bringer: [...[0, 1, 2].flatMap(() => [['pose', 'push'], ['wait', 0.25], ['pose', 'reach'], ['wait', 0.25]]), ['pose', 'yell'], ['say', 1.4], ['emote', 'anger', 1.6], ['wait', 0.6], ['again']], mueller: [['put', -64, 8], ['face', 1], ['wait', 1.4], ['emote', '?', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['wait', 1], ['again']] },
    after: {
      // the can hisses open at his ear: he empties it, and the door is open
      0: { things: [...GUARDPOST, BACKDOOR([[4.2, 'open']]), DROPPED({ lasts: 4.4 })], play: { mueller: [['go', -50, 8], ['face', 1], ['pose', 'reach', 'can'], ['wait', 1.1], ['pose', 'idle', null], ['go', -66, 9], ['face', 1], ['wait', 1], ['pose', 'thumbs']], guard: [['wait', 0.9], ['emote', '!', 1.4], ['wait', 0.4], ['pose', 'drink', 'can'], ['wait', 1.5], ['stand'], ['pose', 'idle', null], ['speed', 60], ['to', 508, 141], ['face', 1], ['pose', 'push'], ['wait', 0.8], ['go', -15, 7], ['face', 1], ['pose', 'cheer'], ['wait', 1.4], ['pose', 'thumbs']], bringer: [['pose', 'yell'], ['say', 1], ['pose', 'idle'], ['wait', 3.4], ['pose', 'carry', 'box'], ['to', 527, 142], ['pose', 'push', 'box']] } },
      // out to him, a name on the form, and past the sleeper with the heavy thing
      1: { things: [...GUARDPOST, BACKDOOR([[1, 'open']]), DROPPED({ lasts: 2.6 })], play: { mueller: [['speed', 60], ['to', 504, 148], ['to', 510, 147], ['pose', 'push'], ['wait', 0.3], ['pose', 'idle'], ['to', 527, 146], ['face', 1], ['pose', 'write', 'paper'], ['wait', 1.2], ['pose', 'idle', null], ['wait', 0.6], ['pose', 'carry', 'box'], ['emote', 'sweat', 2.6], ['wait', 0.3], ['speed', 17], ['to', 430, 148]], bringer: [['pose', 'idle'], ['wait', 1], ['go', 8], ['face', -1], ['wait', 1], ['pose', 'carry', 'box'], ['wait', 1.4], ['pose', 'idle', null], ['gest', 'thumbs', 1.2], ['wait', 0.8], ...runTo(700, 150, 50)] } },
      2: { things: [thing('seat', 'eg', 511, 134, { dir: -1, depth: 133.5 }), pic('paper', 'eg', 485, 108, { depth: 131, lasts: 0.8 }), pic('mug', 'eg', 493, 108, { depth: 131, lasts: 0.8 }), pic('spill', 'eg', 478, 146, { depth: 134.6, late: 0.8 }), BACKDOOR([[5, 'open']]), DROPPED()], shake: 0.3, play: { mueller: [['pose', 'yell'], ['say', 1], ['wait', 1], ['go', -74, 8], ['face', 1], ['pose', 'cross']], guard: [['wait', 0.5], ['emote', '!', 1.4], ['pose', 'cheer'], ['wait', 0.3], ['speed', 160], ['go', -9, 9], ['face', -1], ['ground'], ['wait', 1.4], ['stand'], ['face', -1], ['pose', 'yell'], ['emote', 'anger', 3], ['say', 1], ['wait', 0.2], ['pose', 'idle'], ['speed', 40], ['to', 509, 142], ['face', 1], ['pose', 'push'], ['wait', 0.8], ['face', -1], ['pose', 'yell'], ['say', 1.6], ['pose', 'cross']], bringer: [['pose', 'yell'], ['say', 1], ['wait', 1], ['pose', 'idle']] } }
    }
  },
  // a bag in his hand, and the courier is out again
  sq_wrong_delivery_1: {
    extras: { bringer: onEg('courier', 530, 136, { dir: -1, prop: 'paperbag', talks: true, speed: 50 }) }, play: { bringer: [['go', -14], ['pose', 'show', 'paperbag'], ['say', 1.4], ['pose', 'idle', null], ...runTo(700, 148, 56)], mueller: [['face', 1], ['wait', 2], ['pose', 'show', 'paperbag'], ['emote', '?', 2.4], ['wait', 3], ['pose', 'look', 'paperbag'], ['wait', 3]] },
    after: { 1: { view: { x: 446, z: 1.8 }, things: [thing('later', 'eg', 420, 142, { replaces: 'path_delivery_leave', gives: 2.6 })], play: { mueller: [['speed', 60], ['pose', 'idle', 'paperbag'], ['to', 405, 149], ['face', -1], ['pose', 'push', 'paperbag'], ['wait', 0.7], ['pose', 'idle', null], ['wait', 0.6], ['speed', 30], ['to', 500, 142]] } } }
  },
  // an icy wind through the ground floor
  sq_drafty_door_1: {
    view: { x: 318, z: 1.6 }, things: [thing('wind', 'eg', 250, 138, { w: 170, dir: 1, snow: true, depth: 800 })], play: { mueller: [['pose', 'shiver'], ['wait', 4], ['pose', 'push'], ['wait', 1.4], ['pose', 'shiver'], ['wait', 3], ['again']] },
    extras: { cold1: onEg('clerk1', 342, 142, { dir: -1, pose: 'shiver' }), cold2: onEg('clerk2', 366, 138, { dir: -1, pose: 'shiver', talks: true }) },
    after: {
      0: { people: { egon: { floor: 'eg', x: 366, y: 148, dir: -1 } }, play: { egon: [['speed', 60], ['to', 301, 124], ['face', -1], ['pose', 'yell'], ['say', 1.2], ['emote', 'anger', 2], ['pose', 'kick'], ['wait', 0.7], ['pose', 'idle'], ['wait', 0.5], ['pose', 'kick'], ['wait', 0.8], ['pose', 'yell'], ['say', 1], ['pose', 'shrug']], mueller: [['go', 24, 14], ['face', -1], ['pose', 'shiver']] } },
      1: { things: [thing('wind', 'eg', 250, 138, { w: 170, dir: 1, snow: true, depth: 800, lasts: 2.6 })], play: { mueller: [['go', -3], ['face', -1], ['pose', 'push', 'ties'], ['wait', 1.2], ['pose', 'reach', 'ties'], ['wait', 1.2], ['pose', 'cross', null]], cold1: [['wait', 3], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']], cold2: [['wait', 3.2], ['pose', 'thumbs'], ['wait', 2], ['pose', 'idle']] } },
      2: { things: [thing('wind', 'eg', 250, 138, { w: 170, dir: 1, snow: true, depth: 800, lasts: 1.8 })], play: { mueller: [['go', -4], ['face', -1], ['pose', 'reach', 'tape'], ['wait', 1.6], ['pose', 'cross', null]], cold1: [['wait', 2.4], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']], cold2: [['wait', 2.6], ['pose', 'thumbs'], ['wait', 2], ['pose', 'idle']] } }
    }
  },
  // three smokers on the wrong side of the glass
  sq_drafty_door_2b: {
    view: { x: 292, z: 1.9, y: 100 }, things: [SMOKERS()],
    play: { mueller: [['go', 6, 2], ['face', -1], ['emote', '?', 2], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: {
      0: { things: [SMOKERS()], play: { mueller: [['go', 6, 2], ['face', -1], ['pose', 'wave'], ['wait', 2.4], ['pose', 'cheer'], ['say', 2], ['pose', 'wave']] } },
      1: {
        things: [SMOKERS({ lasts: 2.4 })],
        extras: { smoker1: onEg('clerk1', 277, 122, { dir: 1, speed: 46 }), smoker2: onEg('cfo', 277, 122, { dir: 1, speed: 46 }), smoker3: onEg('hrclerk', 277, 122, { dir: 1, speed: 46 }) },
        play: { mueller: [['go', -4], ['face', -1], ['pose', 'reach'], ['wait', 1.6], ['pose', 'idle'], ['go', 14, 16], ['face', 1]], smoker1: [['hide'], ['wait', 2.4], ['show'], ['to', 376, 138], ['face', -1], ['pose', 'thumbs']], smoker2: [['hide'], ['wait', 3], ['show'], ['to', 354, 136], ['face', -1], ['pose', 'shiver']], smoker3: [['hide'], ['wait', 3.6], ['show'], ['to', 334, 140], ['face', -1], ['emote', 'heart', 2.6]] }
      }
    }
  },
  // his own name on the list at the noticeboard
  sq_ersthelfer_1: {
    view: { x: 400, z: 2, y: 102 }, play: { mueller: [['go', -10, -6], ['face', -1], ['emote', '?', 2], ['wait', 2.4], ['pose', 'reach'], ['wait', 1.2], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: { 0: { play: { mueller: [['pose', 'write', 'paper'], ['wait', 3], ['pose', 'look', 'paper'], ['wait', 1.4], ['emote', 'anger', 2.4], ['wait', 3], ['again']] } }, 2: { play: { mueller: [['pose', 'shrug'], ['wait', 1.4], ['pose', 'idle'], ['speed', 24], ['to', 470, 126]] } } }
  },
  // half a department on the floor, and it twitches
  sq_workout_1: {
    view: { x: 252, z: 2, y: 115 }, extras: { mat1: onOg1('clerk2', 196, 148, { dir: 1, ground: true }), mat2: onOg1('hrclerk', 288, 150, { dir: -1, ground: true }) }, silent: true,
    play: { chantal: [['ground'], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'reach'], ['wait', 1.2], ['again']], lena: [['ground'], ['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['again']], mat1: [['pose', 'cheer'], ['wait', 1.2], ['pose', 'reach'], ['wait', 1.2], ['again']], mat2: [['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['again']], mueller: [['put', 66, -8], ['face', -1], ['emote', '!', 2], ['wait', 2], ['pose', 'shiver'], ['wait', 1], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['wait', 1.4], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'yell'], ['say', 1.6], ['pose', 'call'], ['wait', 2], ['pose', 'shrug', null]], chantal: [['wait', 1.6], ['pose', 'idle'], ['stand'], ['face', 1], ['go', 44, -8], ['pose', 'yell'], ['emote', 'anger', 2.4], ['say', 2.4], ['pose', 'cross']] } },
      1: { play: { mueller: [['speed', 60], ['to', 302, 154], ['to', 246, 152], ['face', 1], ['ground'], ['loop'], ['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['emote', 'heart', 3], ['again']] } },
      2: { play: { mueller: [['put', 62, -6], ['face', -1], ['pose', 'cross'], ['wait', 1], ['loop'], ['pose', 'drink', 'chocolate'], ['wait', 1.4], ['pose', 'cross', null], ['wait', 1.8], ['again']] } }
    }
  },
  // the firm's plans on a bare disk, and the stairs are wet
  sq_fragile_drive_1: {
    view: { x: 473, z: 2, y: 99 }, play: { mueller: [['pose', 'carry', 'harddisk'], ['emote', 'sweat', 2.4], ['wait', 3], ['face', -1], ['wait', 1.2], ['face', 1], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'carry', 'harddisk'], ['speed', 5], ['go', 4, -4], ['emote', 'sweat', 3], ['wait', 4]] } },
      1: { play: { mueller: [['speed', 90], ['go', 6, 10], ['emote', '!', 1.4], ['go', 0, 2], ['hide'], ['wait', 1.4], ['show'], ['pose', 'carry', 'harddisk'], ['speed', 9], ['go', -20, 14], ['pose', 'show', 'harddisk'], ['emote', 'sweat', 3]] } },
      2: { play: { mueller: [['pose', 'carry', 'wrap'], ['wait', 1], ['go', 0, 2], ['ground'], ['emote', '!', 2], ['wait', 1.8], ['stand'], ['pose', 'cheer', 'wrap'], ['wait', 2]] } }
    }
  },
  // seven and a half million, and it is true
  sq_real_prince: {
    play: { mueller: [['pose', 'look', 'phone'], ['emote', '?', 1.8], ['wait', 1.6], ['pose', 'scratch', 'phone'], ['wait', 1.2], ['pose', 'chat', 'phone'], ['wait', 1.6], ['again']] },
    nodes: {
      reply_joke: { play: { mueller: [['pose', 'chat', 'phone'], ['wait', 1], ['pose', 'cheer', 'phone'], ['wait', 0.8], ['pose', 'look', 'phone'], ['wait', 1.8], ['emote', '...', 1.6], ['wait', 1.2], ['again']] } },
      photo: { things: [ZOOM('throne')], play: { mueller: [['pose', 'look', 'phone'], ['emote', '!', 1.8], ['wait', 2], ['pose', 'scratch', 'phone'], ['wait', 1.4], ['again']] } }
    },
    after: {
      delete: { things: [ZOOM('deleted', { late: 0.5, lasts: 3 })], play: { mueller: [['pose', 'push', 'phone'], ['wait', 0.6], ['pose', 'shrug', null], ['wait', 1.4], ['pose', 'type']] } },
      chicken: { things: [ZOOM('offline', { late: 0.5, lasts: 3 })], play: { mueller: [['pose', 'push', 'phone'], ['wait', 0.6], ['pose', 'look', 'phone'], ['wait', 1.4], ['pose', 'idle', null], ['emote', 'sad', 2], ['wait', 1.4], ['pose', 'type']] } },
      send_iban: {
        holds: 11,
        view: { x: 634, z: 1.55, y: 104 }, things: [thing('banknotes', 'og2', 548, 134, { w: 178, late: 1.8, depth: 700 })],
        people: { kevin: { floor: 'og2', x: 600, y: 130, dir: 1, sit: true, pose: 'type' } },
        play: {
          mueller: [['pose', 'look', 'phone'], ['emote', '!', 1.6], ['wait', 1.4], ['emote', 'money', 3], ['stand'], ['pose', 'cheer'], ['say', 2], ['speed', 74], ['pose', 'cheer'], ['to', 560, 140], ['face', 1], ['pose', 'yell'], ['say', 1.2], ['pose', 'cheer'], ['to', 712, 144], ['face', -1], ['speed', 22], ['pose', 'point'], ['glide', -70], ['pose', 'cheer'], ['say', 1.6], ['face', 1], ['wait', 0.3], ['face', -1], ['wait', 0.3], ['face', 1], ['emote', 'money', 3], ['pose', 'reach'], ['wait', 0.6], ['pose', 'cheer'], ['wait', 0.6], ['speed', 74], ['to', 580, 146], ['face', 1], ['wait', 0.4], ['to', 700, 142], ['face', -1], ['speed', 22], ['again']],
          kevin: [['wait', 2.4], ['emote', '?', 2], ['stand'], ['go', -6, 4], ['face', 1], ['wait', 3], ['emote', '!', 2], ['pose', 'phoneup', 'phone'], ['wait', 4], ['pose', 'cheer', null], ['say', 1.6], ['pose', 'idle'], ['wait', 3], ['again']]
        }
      }
    }
  }
};
