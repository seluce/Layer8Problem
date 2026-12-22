import { officeAlarm, onEg, onIt, onOg1, runTo, thing } from './acts-kit.js';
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
const TOASTER = thing('toaster', 'og3', 588, 120, { depth: 133 }), BOTTLE = thing('bottle', 'og3', 622, 146, { depth: 146 });

export const ACTS_SIDEQUESTS = {
  // the convoy has unloaded an excavator the size of a house, three
  // jackhammers and something like a laser, for a hole of five centimetres
  sq_noise_1: {
    things: [...AT_WORK, thing('lowloader', 'eg', 660, 176, { way: [[2.6, 660], [8.5, 960]] })],
    extras: CREW, play: CREW_PLAY, shake: 1, line: SITE_LINE,
    shots: [{ ...SITE, at: 1.6, secs: 6.5 }],
    after: {
      // he shouts from the window, and the foreman looks up
      0: { play: { mueller: [['face', 1], ['gest', 'yell', 2.6], ['say', 2.6], ['wait', 3.4], ['pose', 'cross']], foreman: [['pose', 'idle'], ['face', 1], ['wait', 2.2], ['emote', '?', 2.4], ['wait', 1.4], ['gest', 'shrug', 2], ['wait', 3], ['gest', 'yell', 2], ['say', 2], ['wait', 2]] }, shots: [{ ...SITE, z: 2, x: 590, at: 2.6, secs: 4 }] },
      // the headphones on, back to the desk, and the world ends softly
      1: { shake: 0.35, play: { mueller: [['gest', 'show', 1.6, 'headphones'], ['wait', 1.6], ['to', 690, 132], ['face', 1], ['sit'], ['pose', 'type']] } },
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
      0: { line: null, play: { mueller: [['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['to', 690, 132], ['face', 1], ['sit'], ['pose', 'type']] } },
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
      0: { play: { mueller: [['stand'], ['wait', 0.6], ['go', -90, 4]] } },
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
  sq_fire_2a: { after: { 0: { play: { egon: [['go', 4], ['pose', 'show', 'broom'], ['say', 1.8], ['pose', 'cross', null], ['wait', 3], ['gest', 'point', 1.6], ['wait', 3], ['again']], mueller: [['wait', 2.4], ['go', -46, 12], ['pose', 'sweep', 'broom'], ['wait', 2.4], ['go', -20, 12], ['pose', 'sweep', 'broom'], ['wait', 2.4], ['go', -66, 14], ['pose', 'sweep', 'broom'], ['wait', 2], ['again']] }, view: { x: 250, z: 1.8 } }, 1: { play: { mueller: [['pose', 'shiver'], ['wait', 1], ['speed', 18], ['to', 400, 128], ['pose', 'lean']], egon: [['wait', 1.4], ['face', 1], ['pose', 'yell'], ['say', 2.4], ['pose', 'cross']] } } } },
  sq_fire_2c: {
    play: { wichtig: [['pose', 'shiver'], ['wait', 4], ['face', 1], ['wait', 1], ['again']], mueller: [['pose', 'shiver'], ['wait', 2.4], ['pose', 'idle'], ['face', 1], ['wait', 1.4], ['face', -1], ['again']] },
    after: { 0: { play: { mueller: [['face', -1], ['gest', 'show', 1.6], ['wait', 1.8], ['pose', 'shiver']], wichtig: [['wait', 1.6], ['pose', 'cross'], ['gest', 'thumbs', 2]] } }, 1: { play: { wichtig: [['face', 1], ['wait', 2], ['face', -1], ['go', -14], ['pose', 'cross']], mueller: [['gest', 'point', 1.4], ['say', 1.4], ['wait', 2], ['pose', 'shrug']] } } }
  },
  // the alarm he leaned on, and who comes of it
  sq_alarm_fail_1: {
    things: officeAlarm(426), play: { egon: [['put', -90], ['speed', 64], ['pose', 'yell'], ['go', 0], ['face', 1], ['pose', 'yell'], ['say', 2.4], ['pose', 'cross'], ['wait', 2], ['pose', 'point'], ['say', 1.6], ['pose', 'cross']], mueller: [['emote', '!', 2], ['wait', 0.6], ['go', 8], ['face', -1], ['wait', 1.6], ['pose', 'shrug'], ['wait', 2], ['pose', 'idle']] },
    after: {
      0: { things: officeAlarm(426, { lasts: 4 }), play: { egon: [['to', 366, 124], ['face', -1], ['pose', 'type'], ['wait', 3], ['pose', 'idle'], ['face', 1], ['pose', 'cross']], mueller: [['go', 34], ['face', -1], ['wait', 2], ['go', 30], ['face', -1]] } },
      1: { things: officeAlarm(426, { lasts: 6 }), play: { mueller: runTo(472, 126, 74), egon: [['pose', 'yell'], ['say', 2.6], ['to', 366, 124], ['face', -1], ['pose', 'type'], ['wait', 2.4], ['pose', 'cross']] } }
    }
  },
  // six men in full gear with axes, and nothing to break
  sq_alarm_fail_2: {
    view: { x: 412, z: 1.7 }, people: { kevin: { floor: 'og2', x: 468, y: 136, dir: -1 } },
    extras: { man1: onIt('firefighter', 330, 130, { dir: 1, prop: 'hammer', talks: true, speed: 48 }), man2: onIt('firefighter', 318, 138, { dir: 1, prop: 'extinguisher', speed: 46 }), man3: onIt('firefighter', 306, 128, { dir: 1, prop: 'hammer', speed: 44 }) },
    play: { man1: [['to', 396, 130], ['pose', 'yell'], ['say', 2], ['pose', 'cross'], ['wait', 2], ['face', -1], ['wait', 1], ['face', 1], ['say', 2], ['wait', 2], ['again']], man2: [['wait', 0.6], ['to', 440, 144], ['face', -1], ['pose', 'look'], ['wait', 2.4], ['face', -1], ['wait', 1.6], ['again']], man3: [['wait', 1], ['to', 374, 146], ['pose', 'kick'], ['wait', 0.8], ['pose', 'idle'], ['wait', 3], ['again']], kevin: [['emote', 'sweat', 4], ['wait', 4], ['go', 10], ['face', -1], ['wait', 3], ['again']], mueller: [['face', -1], ['emote', '!', 2], ['wait', 3], ['pose', 'shrug'], ['wait', 2], ['pose', 'idle']] },
    after: {
      0: { play: { mueller: [['face', -1], ['gest', 'point', 2], ['say', 2], ['wait', 3], ['pose', 'cross']], man1: [['wait', 2], ['pose', 'thumbs'], ['say', 1.8], ['pose', 'idle'], ['face', -1], ['speed', 30], ['to', 330, 130], ['hide']], man2: [['wait', 3.4], ['speed', 30], ['to', 326, 136], ['hide']], man3: [['wait', 3], ['to', 316, 128], ['hide']] } },
      1: { play: { man1: [['pose', 'drink', 'mug'], ['wait', 3], ['say', 2], ['again']], man2: [['ground'], ['pose', 'drink', 'mug'], ['wait', 5], ['say', 2], ['again']], man3: [['to', 378, 146], ['face', 1], ['ground'], ['pose', 'drink', 'mug'], ['wait', 4], ['emote', 'note', 2], ['again']], mueller: [['gest', 'show', 1.6, 'mug'], ['wait', 2], ['pose', 'drink', 'mug']] } },
      2: { things: [thing('kickeddoor', 'og2', STAIR_DOOR.x, 112, { depth: 1, late: 2.6 })], play: { mueller: runTo(472, 126, 74), man1: [['wait', 1.6], ['to', 440, 128], ['face', 1], ['pose', 'kick'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.6], ['pose', 'kick'], ['wait', 1.6], ['pose', 'shrug']], man3: [['wait', 2], ['face', -1], ['pose', 'kick'], ['wait', 1], ['pose', 'idle']] } }
    }
  },
  // once a year, and the boss has the stopwatch
  sq_fire_drill_1: {
    things: officeAlarm(430), extras: { run1: onIt('clerk1', 360, 130, { dir: 1, speed: 40 }), run2: onIt('clerk2', 330, 136, { dir: 1, speed: 34 }), run3: onIt('hrclerk', 300, 132, { dir: 1, speed: 46 }) },
    play: { wichtig: [['go', 2, 12], ['face', -1], ['pose', 'yell', 'clipboard'], ['say', 2.4], ['pose', 'write', 'clipboard'], ['wait', 1.6], ['pose', 'point'], ['say', 1.4], ['pose', 'write', 'clipboard'], ['wait', 2], ['again']], run1: [['wait', 0.8], ...runTo(468, 118, 40)], run2: [['wait', 1.4], ...runTo(468, 120, 34)], run3: [['wait', 3], ...runTo(468, 118, 50)], mueller: [['face', -1], ['go', 24, 14], ['face', -1], ['pose', 'cross']] },
    after: { 0: { play: { mueller: [['go', 14, 16], ['face', -1], ['pose', 'cheer', 'extinguisher'], ['say', 2], ['pose', 'show', 'extinguisher'], ['wait', 3], ['pose', 'cheer', 'extinguisher']], wichtig: [['face', 1], ['emote', '?', 2], ['wait', 1.6], ['pose', 'write', 'clipboard']] } }, 2: { play: { mueller: [['wait', 0.6], ['speed', 18], ['go', 0, 2], ['hide']], wichtig: [['wait', 2], ['pose', 'write', 'clipboard']] } } }
  },
  // office 312: the toaster smokes, the extinguisher stands in the middle of the room
  sq_fire_ext_1: {
    view: { x: 590, z: 1.8 }, things: [TOASTER, thing('smoulder', 'og3', 594, 110, { much: 0.5 }), BOTTLE],
    play: { mueller: [['put', -28, 4], ['speed', 24], ['go', 6, 2], ['face', 1], ['emote', '?', 2], ['wait', 1.8], ['pose', 'scratch'], ['wait', 1.8], ['pose', 'idle'], ['go', 16, 4], ['face', 1], ['pose', 'inspect'], ['wait', 2.4], ['pose', 'idle'], ['go', 4, 4], ['face', 1], ['wait', 1], ['again']] },
    after: {
      0: { things: [TOASTER, thing('cloud', 'og3', 594, 116, { late: 2.6, lasts: 9, r: 36, depth: 700 })], play: { mueller: [['speed', 50], ['go', 66, 16], ['pose', 'wash'], ['wait', 0.5], ['face', -1], ['pose', 'push', 'extinguisher'], ['wait', 4.4], ['pose', 'cheer', null], ['wait', 2], ['pose', 'idle']] } },
      1: { things: [TOASTER, thing('smoulder', 'og3', 594, 110, { much: 0.3 })], play: { mueller: [['speed', 40], ['go', 66, 16], ['pose', 'wash'], ['wait', 0.5], ['pose', 'carry', 'extinguisher'], ['go', -66, 10], ['pose', 'reach', 'extinguisher'], ['wait', 1.2], ['pose', 'idle', null], ['face', 1], ['gest', 'thumbs', 2]] } },
      2: { things: [TOASTER, thing('smoulder', 'og3', 594, 110, { much: 0.3 })], play: { mueller: [['speed', 34], ['go', 66, 16], ['face', -1], ['wait', 0.5], ['face', 1], ['pose', 'wash'], ['wait', 0.8], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['speed', 60], ['go', -70, 10], ['hide']] } }
    }
  },

  // ---------- things on the ground, and things that give way ----------
  // the boss on his way, the eyes on his telephone
  sq_loose_cable: {
    things: [thing('cable', 'og2', 412, 146)], play: { wichtig: [['put', -26, 4], ['pose', 'phone', 'phone'], ['wait', 6], ['again']], mueller: [['go', 4, -4], ['face', 1], ['emote', '!', 2], ['wait', 1.4], ['face', -1], ['wait', 2], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['face', 1], ['again']] },
    after: {
      0: { things: [thing('cable', 'og2', 412, 146, { lasts: 1.2 })], play: { mueller: [['go', 20, 6], ['pose', 'wash'], ['wait', 0.9], ['pose', 'show', 'cable'], ['wait', 1.6], ['pose', 'idle', null], ['emote', 'note', 2]], wichtig: [['wait', 2.6], ['speed', 20], ['to', 456, 140]] } },
      1: { things: [thing('cable', 'og2', 412, 146)], play: { wichtig: [['wait', 0.6], ['speed', 18], ['to', 470, 144], ['hide']], mueller: [['face', -1], ['wait', 2.6], ['face', 1], ['wait', 2.4], ['pose', 'shrug']] } },
      2: { things: [thing('cable', 'og2', 412, 146, { lasts: 2.4 }), thing('cable', 'og2', 412, 146, { taped: true, late: 2.4 })], play: { mueller: [['go', 24, 8], ['pose', 'wash', 'tape'], ['wait', 2.6], ['pose', 'idle', null], ['go', 24, -4], ['face', -1], ['gest', 'thumbs', 2]], wichtig: [['wait', 5], ['speed', 20], ['to', 440, 148]] } }
    }
  },
  sq_loose_cable_2a: {
    things: [thing('cable', 'og2', 412, 146, { taped: true })], extras: { tech: onIt('technician', 446, 146, { dir: -1, pose: 'wash', talks: true }) },
    play: { tech: [['pose', 'wash'], ['wait', 1.6], ['pose', 'yell'], ['say', 1.8], ['pose', 'wash'], ['wait', 2.4], ['emote', 'anger', 2.4], ['again']], mueller: [['go', -14], ['face', 1], ['wait', 2], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 4], ['again']] },
    after: { 0: { things: [thing('cable', 'og2', 412, 146, { lasts: 4 })], play: { mueller: [['go', 14, 10], ['pose', 'wash'], ['wait', 4], ['pose', 'shrug']], tech: [['pose', 'wash'], ['wait', 4], ['pose', 'show', 'cable'], ['say', 2], ['wait', 2]] } }, 1: { things: [thing('cable', 'og2', 412, 146, { taped: true })], play: { mueller: [['gest', 'point', 2], ['say', 2], ['pose', 'cross']], tech: [['pose', 'idle'], ['emote', 'anger', 3], ['wait', 2.4], ['pose', 'wash'], ['wait', 1.6], ['pose', 'idle'], ['speed', 34], ['to', 470, 136], ['hide']] } } }
  },
  sq_shelf_1: {
    view: { x: 830, z: 1.9 }, play: { mueller: [['face', 1], ['emote', '!', 2], ['wait', 1.4], ['go', 12], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['go', -8], ['face', 1], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: { 0: { things: [thing('dust', 'ug', 846, 112, { w: 14, much: 0.5, lasts: 5 })], shake: 0.4, play: { mueller: [['go', 16], ['face', 1], ['pose', 'drill', 'jack'], ['wait', 5], ['pose', 'lean', null], ['emote', 'sweat', 2.4]] } }, 1: { play: { mueller: [['pose', 'write', 'paper'], ['wait', 1.4], ['go', 14], ['pose', 'reach', 'paper'], ['wait', 1], ['pose', 'idle', null], ['emote', 'note', 2], ['speed', 20], ['to', 752, 128]] } }, 2: { play: { mueller: [['go', 12], ['pose', 'reach', 'ties'], ['wait', 1], ['go', 20], ['pose', 'reach', 'ties'], ['wait', 1], ['go', 6], ['pose', 'push'], ['wait', 1], ['pose', 'cross', null]] } } }
  },
  // the intern carries what is bigger than the intern
  sq_package_help: {
    things: [], extras: { trainee: onIt('intern', 372, 132, { dir: -1, pose: 'carry', prop: 'box', talks: true, speed: 14 }) },
    play: { trainee: [['say', 2], ['emote', 'sweat', 2.4], ['go', 8], ['face', -1], ['wait', 1.2], ['say', 1.6], ['go', 0], ['face', -1], ['again']], mueller: [['face', 1], ['wait', 3], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['wait', 4], ['again']] },
    after: { 0: { play: { mueller: [['pose', 'cheer'], ['say', 2], ['wait', 1], ['pose', 'thumbs']], trainee: [['emote', '...', 2.4], ['wait', 2.4], ['speed', 9], ['to', 470, 130], ['hide']] } }, 1: { play: { trainee: [['wait', 0.8], ['pose', 'idle', null], ['emote', 'heart', 2.6], ['wait', 2], ['gest', 'thumbs', 2]], mueller: [['go', 14], ['pose', 'carry', 'box'], ['emote', 'sweat', 2], ['wait', 1], ['speed', 14], ['to', 336, 112], ['hide']] } } }
  },

  // ---------- at a desk and what comes to it ----------
  // a desk of its own will: it goes up, and up
  sq_desk_rise_1: {
    view: { x: 660, z: 1.8, y: 100 }, things: [thing('risingdesk', 'og3', 638, 132, { replaces: 'sitStandDesk' })], play: { mueller: [['go', 6, 4], ['face', 1], ['emote', '!', 2], ['pose', 'push'], ['wait', 1.2], ['pose', 'reach'], ['wait', 2], ['pose', 'scratch'], ['wait', 1.2], ['pose', 'reach'], ['wait', 2], ['again']] },
    after: {
      0: { things: [thing('risingdesk', 'og3', 638, 132, { replaces: 'sitStandDesk', secs: 0.01 }), thing('zap', 'og3', 700, 126, { lasts: 1.4, late: 1.6, depth: 160 })], play: { mueller: [['go', 18, 8], ['pose', 'wash'], ['wait', 2], ['go', 4, 6], ['face', 1], ['pose', 'show', 'cable'], ['wait', 2], ['pose', 'idle', null]] } },
      2: { things: [thing('risingdesk', 'og3', 638, 132, { replaces: 'sitStandDesk', upTo: 8, secs: 0.01 })], play: { mueller: [['pose', 'reach', 'manual'], ['wait', 0.8], ['pose', 'push', null], ['wait', 1], ['pose', 'idle'], ['emote', '?', 2], ['wait', 1], ['pose', 'push'], ['wait', 1.4], ['pose', 'shrug']] } }
    }
  },
  // the dog under the desk, and the boss in the door
  sq_dog_found_1: {
    things: [thing('dog', 'og2', 716, 146)], play: { wichtig: [['put', -70], ['speed', 60], ['go', 0], ['face', 1], ['emote', '!', 1.6], ['pose', 'yell'], ['say', 2.4], ['pose', 'point'], ['say', 2], ['pose', 'cross'], ['wait', 3]], mueller: [['wait', 1], ['pose', 'idle'], ['emote', '?', 2], ['wait', 2], ['face', -1], ['wait', 6]] },
    after: { 0: { things: [thing('dog', 'og2', 716, 146)], play: { mueller: [['face', -1], ['gest', 'show', 2], ['say', 2.4]], wichtig: [['wait', 2.6], ['pose', 'scratch'], ['wait', 2], ['pose', 'thumbs'], ['say', 1.6], ['pose', 'idle'], ['speed', 26], ['to', 560, 134]] } }, 1: { things: [thing('dog', 'og2', 716, 146)], shake: 0, play: { wichtig: [['emote', 'anger', 3], ['pose', 'yell'], ['say', 3.4], ['speed', 64], ['to', 534, 130], ['hide']], mueller: [['wait', 5], ['face', 1], ['pose', 'wash'], ['wait', 1.4], ['pose', 'type'], ['emote', 'heart', 2.6]] } } }
  },
  sq_dog_found_2a: { things: [thing('dog', 'og2', 716, 146)], after: { 1: { things: [thing('dog', 'og2', 716, 146)], play: { mueller: [['pose', 'show', 'donut'], ['wait', 1.2], ['pose', 'idle', null], ['emote', 'heart', 3], ['wait', 1], ['pose', 'type']] } } } },

  // ---------- printers ----------
  sq_printer_1: {
    view: { x: 424, z: 1.9 }, things: [thing('smoulder', 'og2', 412, 80, { much: 0.1 })], play: { mueller: [['go', -8], ['face', 1], ['emote', '?', 2], ['pose', 'inspect'], ['wait', 2], ['pose', 'idle'], ['go', -14], ['face', 1], ['emote', '!', 2], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: { 0: { play: { mueller: [['go', -8], ['face', 1], ['pose', 'call'], ['say', 1.4], ['wait', 1.6], ['emote', '?', 2], ['say', 1.6], ['wait', 1], ['go', -20], ['face', 1], ['pose', 'idle']] }, shake: 0.3 }, 1: { shake: 0, things: [thing('shards', 'og2', 418, 96, { late: 0.6, lasts: 7, depth: 140 }), thing('zap', 'og2', 416, 92, { late: 0.6, lasts: 1, depth: 127 })], play: { mueller: [['go', -8], ['face', 1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'cross']] } } }
  },
  // black pages of noughts and ones, and no end of them
  sq_printer_2b: {
    shake: 0.25, view: { x: 428, z: 1.8 }, things: [thing('sheets', 'og2', 426, 100, { black: true, floorY: 134, depth: 126 }), thing('sheets', 'og2', 402, 100, { black: true, dir: -1, floorY: 138, depth: 125 })], play: { mueller: [['go', -34, 4], ['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 2], ['go', -26, 4], ['face', 1], ['again']] },
    after: {
      0: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 134, depth: 126 })], extras: { taker: onIt('clerk2', 466, 136, { dir: -1, speed: 24 }) }, play: { mueller: [['pose', 'wash', 'paper'], ['wait', 1.6], ['go', 8, 6], ['face', 1], ['pose', 'show', 'paper'], ['wait', 2.4], ['pose', 'idle', null]], taker: [['wait', 1.4], ['go', -20], ['pose', 'thumbs'], ['say', 1.6], ['pose', 'look', 'paper']] } },
      1: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 134, depth: 126 }), thing('sheets', 'og2', 402, 100, { black: true, dir: -1, stopped: true, floorY: 138, depth: 125 })], play: { mueller: [['go', -14, -2], ['face', 1], ['pose', 'push', 'cable'], ['wait', 1.2], ['pose', 'idle', null], ['wait', 1.2], ['emote', 'sad', 2.4]] } }
    }
  },
  // an angry bunch of people, and nobody dares
  sq_printer_jam_1: {
    extras: { angry1: onIt('clerk1', 446, 132, { dir: -1, talks: true }), angry2: onIt('hrclerk', 466, 138, { dir: -1, talks: true }), angry3: onIt('clerk2', 384, 140, { dir: 1, talks: true }) },
    play: { angry1: [['pose', 'point'], ['say', 1.8], ['pose', 'cross'], ['wait', 3], ['again']], angry2: [['wait', 1.8], ['pose', 'yell'], ['say', 1.6], ['pose', 'cross'], ['wait', 2.6], ['again']], angry3: [['wait', 3.4], ['gest', 'shrug', 1.6], ['say', 1.6], ['pose', 'cross'], ['wait', 1.6], ['again']], mueller: [['wait', 2], ['face', -1], ['wait', 1], ['face', 1], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: {
      0: { things: [thing('cloud', 'og2', 418, 104, { late: 1.6, lasts: 4, r: 16, cols: ['#23262d', '#4a4f5a'], depth: 700 })], play: { mueller: [['go', -4], ['face', 1], ['pose', 'push'], ['wait', 2.6], ['pose', 'show', 'paper'], ['wait', 1.6], ['pose', 'idle', null]], angry1: [['pose', 'look'], ['wait', 3.4], ['pose', 'cheer']], angry2: [['pose', 'cross'], ['wait', 3.8], ['pose', 'thumbs']], angry3: [['pose', 'idle'], ['wait', 3.4], ['pose', 'cheer']] } },
      1: { play: { mueller: [['face', 1], ['pose', 'look', 'manual'], ['say', 3], ['gest', 'point', 1.6]], angry1: [['pose', 'idle'], ['wait', 1.4], ['go', 14], ['face', -1]], angry2: [['pose', 'idle'], ['wait', 1.2], ['go', 10], ['face', -1]], angry3: [['pose', 'idle'], ['wait', 1.6], ['go', -20], ['face', 1]] } },
      2: { play: { mueller: [['pose', 'reach', 'paper'], ['wait', 1.2], ['pose', 'cross', null]], angry1: [['emote', 'anger', 3], ['wait', 1.6], ['to', 474, 126], ['hide']], angry2: [['emote', 'sad', 3], ['wait', 2], ['to', 520, 134]], angry3: [['emote', 'anger', 3], ['wait', 1.4], ['to', 320, 134]] } }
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
      0: { things: [thing('cloud', 'og1', 874, 112, { late: 3, lasts: 6, r: 34, cols: ['#36a6cf', '#5cc3e6', '#2a7f9f'], depth: 700 })], play: { mueller: [['face', -1], ['speed', 22], ['to', 800, 144], ['wait', 1.4], ['face', 1], ['emote', 'note', 2.4]], elster: [['wait', 1], ['go', 10], ['face', 1], ['pose', 'push'], ['wait', 1], ['pose', 'yell'], ['say', 2.4], ['emote', 'anger', 3]] } },
      1: { things: [thing('cloud', 'og1', 878, 112, { late: 1, lasts: 8, r: 44, cols: ['#36a6cf', '#5cc3e6', '#2a7f9f'], depth: 700 })], play: { mueller: [['face', 1], ['pose', 'push'], ['wait', 1.4], ['pose', 'shrug'], ['wait', 2.6], ['pose', 'idle'], ['face', -1], ['emote', '...', 2], ['wait', 1.6], ['to', 812, 142]], elster: [['wait', 1.4], ['pose', 'cheer'], ['say', 1.6], ['emote', 'note', 2.4], ['pose', 'idle']] } }
    }
  },

  // ---------- people ----------
  // two department heads, forehead to forehead
  sq_boss_fight_hallway_1: {
    extras: { bjoern: onIt('neighbour', 458, 126, { dir: -1, talks: true }) }, silent: true, view: { x: 440, z: 2 },
    play: { markus: [['go', 12, 2], ['face', 1], ['pose', 'yell'], ['say', 1.8], ['pose', 'point'], ['wait', 1.4], ['again']], bjoern: [['wait', 1.8], ['go', -2], ['face', -1], ['pose', 'yell'], ['say', 1.6], ['pose', 'cross'], ['emote', 'anger', 2], ['wait', 0.4], ['again']], mueller: [['go', -48, 22], ['face', 1], ['emote', '...', 2], ['wait', 3], ['go', -38, 22], ['face', 1], ['wait', 1], ['go', -48, 22], ['face', 1], ['wait', 3], ['again']] },
    after: {
      0: { play: { mueller: [['go', -30, 10], ['face', 1], ['gest', 'show', 1.6], ['say', 1.6], ['wait', 1.4], ['speed', 56], ['go', -90, 8], ['face', 1], ['emote', 'sweat', 2.4]], markus: [['pose', 'idle'], ['wait', 2.4], ['face', -1], ['pose', 'yell'], ['say', 2], ['pose', 'cross']], bjoern: [['pose', 'idle'], ['wait', 2.4], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } },
      1: { play: { mueller: [['face', -1], ['to', 330, 128]] } },
      2: { play: { mueller: [['go', -10, 12], ['pose', 'show', 'ball'], ['wait', 2.6], ['pose', 'show', null], ['wait', 1], ['pose', 'idle'], ['go', 60, 10], ['hide']], markus: [['pose', 'idle'], ['wait', 1.4], ['pose', 'push', 'ball'], ['wait', 1.4], ['pose', 'idle', null], ['emote', '?', 2], ['wait', 2], ['face', 1]], bjoern: [['pose', 'idle'], ['wait', 3], ['pose', 'push', 'ball'], ['wait', 1.4], ['pose', 'idle', null], ['emote', '?', 2], ['wait', 1.6], ['face', 1]] } }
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
    things: [thing('seat', 'eg', 510, 134, { dir: -1, depth: 133.5 })], extras: { guard: onEg('security', 510, 134, { dir: -1, sit: true, pose: 'sleep' }), bringer: onEg('courier', 574, 140, { dir: -1, prop: 'box', pose: 'carry', talks: true }) },
    play: { bringer: [['pose', 'push'], ['wait', 0.8], ['pose', 'yell'], ['say', 1.4], ['pose', 'push'], ['wait', 0.8], ['pose', 'carry', 'box'], ['wait', 1.6], ['again']], mueller: [['face', -1], ['wait', 2], ['face', 1], ['emote', '?', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['again']] },
    after: {
      0: { play: { mueller: [['go', -12], ['face', -1], ['pose', 'show', 'can'], ['wait', 2], ['pose', 'idle', null], ['go', 4], ['face', 1]], guard: [['wait', 1.8], ['emote', '!', 2], ['stand'], ['pose', 'drink', 'can'], ['wait', 1.8], ['pose', 'idle', null], ['speed', 50], ['to', 552, 136], ['face', 1], ['pose', 'thumbs']], bringer: [['wait', 5], ['to', 566, 140], ['face', -1], ['pose', 'show', 'box'], ['wait', 2]] } },
      1: { play: { mueller: [['go', 14], ['face', 1], ['pose', 'write', 'paper'], ['wait', 1.8], ['pose', 'carry', 'box'], ['wait', 0.6], ['speed', 16], ['to', 440, 146]], bringer: [['pose', 'carry', 'box'], ['wait', 2], ['pose', 'idle', null], ['gest', 'thumbs', 1.4], ['wait', 1], ...runTo(700, 150, 50)] } },
      2: { play: { mueller: [['go', -8], ['face', -1], ['pose', 'yell'], ['say', 1.6], ['pose', 'cross']], guard: [['wait', 1], ['emote', '!', 2], ['stand'], ['speed', 60], ['go', -16], ['face', 1], ['pose', 'yell'], ['say', 2], ['speed', 26], ['to', 554, 136], ['face', 1], ['pose', 'push'], ['emote', 'anger', 3]] } }
    }
  },
  // a bag in his hand, and the courier is out again
  sq_wrong_delivery_1: {
    extras: { bringer: onEg('courier', 530, 136, { dir: -1, prop: 'bag', talks: true, speed: 50 }) }, play: { bringer: [['go', -14], ['pose', 'show', 'bag'], ['say', 1.4], ['pose', 'idle', null], ...runTo(700, 148, 56)], mueller: [['face', 1], ['wait', 2], ['pose', 'show', 'bag'], ['emote', '?', 2.4], ['wait', 3], ['pose', 'look', 'bag'], ['wait', 3]] },
    after: { 1: { view: { x: 460, z: 1.8 }, play: { mueller: [['pose', 'carry', 'bag'], ['to', 446, 146], ['face', -1], ['pose', 'push', 'bag'], ['wait', 0.8], ['pose', 'idle', null], ['wait', 0.4], ['to', 500, 140]] } }, 2: { play: { mueller: [['face', -1], ['wait', 0.6], ['face', 1], ['wait', 0.6], ['pose', 'carry', 'bag'], ['speed', 40], ['to', 366, 140], ['hide']] } } }
  },
  // an icy wind through the ground floor
  sq_drafty_door_1: {
    view: { x: 318, z: 1.6 }, things: [thing('wind', 'eg', 250, 138, { w: 170, dir: 1, snow: true, depth: 800 })], play: { mueller: [['pose', 'shiver'], ['wait', 4], ['pose', 'push'], ['wait', 1.4], ['pose', 'shiver'], ['wait', 3], ['again']] },
    extras: { cold1: onEg('clerk1', 342, 142, { dir: -1, pose: 'shiver' }), cold2: onEg('clerk2', 366, 138, { dir: -1, pose: 'shiver', talks: true }) },
    after: {
      0: { people: { egon: { floor: 'eg', x: 366, y: 148, dir: -1 } }, play: { egon: [['to', 300, 136], ['face', -1], ['pose', 'yell'], ['say', 1.6], ['pose', 'kick'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.6], ['pose', 'kick'], ['wait', 1], ['pose', 'shrug']], mueller: [['go', -6], ['face', 1], ['pose', 'shiver']] } },
      1: { things: [thing('wind', 'eg', 250, 138, { w: 170, dir: 1, snow: true, depth: 800, lasts: 2.6 })], play: { mueller: [['face', -1], ['pose', 'push', 'ties'], ['wait', 2.6], ['pose', 'cross', null]], cold1: [['wait', 3], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']], cold2: [['wait', 3.2], ['pose', 'thumbs'], ['wait', 2], ['pose', 'idle']] } },
      2: { things: [thing('wind', 'eg', 250, 138, { w: 170, dir: 1, snow: true, depth: 800, lasts: 1.8 })], play: { mueller: [['face', -1], ['pose', 'reach', 'tape'], ['wait', 1.8], ['pose', 'cross', null]], cold1: [['wait', 2.4], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']], cold2: [['wait', 2.6], ['pose', 'thumbs'], ['wait', 2], ['pose', 'idle']] } }
    }
  },
  // three smokers on the wrong side of the glass
  sq_drafty_door_2b: {
    things: [thing('smokers', 'eg', 263, 112, { ids: ['clerk1', 'cfo', 'hrclerk'], depth: 1 })],
    play: { mueller: [['go', 22], ['face', -1], ['emote', '?', 2], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: {
      0: { things: [thing('smokers', 'eg', 263, 112, { ids: ['clerk1', 'cfo', 'hrclerk'], depth: 1 })], play: { mueller: [['go', 22], ['face', -1], ['pose', 'wave'], ['wait', 2.4], ['pose', 'cheer'], ['say', 2], ['pose', 'wave']] } },
      1: {
        things: [thing('smokers', 'eg', 263, 112, { ids: ['clerk1', 'cfo', 'hrclerk'], depth: 1, lasts: 2.4 })],
        extras: { smoker1: onEg('clerk1', 277, 122, { dir: 1, speed: 46 }), smoker2: onEg('cfo', 277, 122, { dir: 1, speed: 46 }), smoker3: onEg('hrclerk', 277, 122, { dir: 1, speed: 46 }) },
        play: { mueller: [['go', 4], ['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['go', 12, 12], ['face', 1]], smoker1: [['hide'], ['wait', 2.4], ['show'], ['to', 330, 134], ['face', -1], ['pose', 'thumbs']], smoker2: [['hide'], ['wait', 3], ['show'], ['to', 352, 138], ['pose', 'shiver']], smoker3: [['hide'], ['wait', 3.6], ['show'], ['to', 308, 138], ['face', -1], ['emote', 'heart', 2.6]] }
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
    extras: { mat1: onOg1('clerk2', 196, 148, { dir: 1, ground: true }), mat2: onOg1('hrclerk', 290, 148, { dir: -1, ground: true }) }, silent: true,
    play: { chantal: [['ground'], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'reach'], ['wait', 1.2], ['again']], lena: [['ground'], ['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['again']], mat1: [['pose', 'cheer'], ['wait', 1.2], ['pose', 'reach'], ['wait', 1.2], ['again']], mat2: [['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['again']], mueller: [['emote', '!', 2], ['wait', 2], ['face', -1], ['wait', 1.2], ['face', 1], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'yell'], ['say', 2], ['pose', 'call'], ['wait', 2.4], ['pose', 'shrug']], chantal: [['wait', 1.6], ['pose', 'idle'], ['stand'], ['face', 1], ['pose', 'yell'], ['say', 2.4], ['pose', 'cross']] } },
      1: { play: { mueller: [['ground'], ['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['pose', 'reach'], ['wait', 1.2], ['pose', 'cheer'], ['wait', 1.2], ['emote', 'heart', 3], ['again']] } },
      2: { play: { mueller: [['pose', 'drink', 'chocolate'], ['wait', 8], ['again']] } }
    }
  },
  // the firm's plans on a bare disk, and the stairs are wet
  sq_fragile_drive_1: { play: { mueller: [['pose', 'carry', 'ram'], ['emote', 'sweat', 2.4], ['wait', 3], ['face', -1], ['wait', 1.2], ['face', 1], ['again']] }, after: { 0: { play: { mueller: [['pose', 'carry', 'ram'], ['speed', 5], ['go', 4, -4], ['emote', 'sweat', 3], ['wait', 4]] } }, 1: { play: { mueller: [['speed', 90], ['go', 6, 10], ['emote', '!', 1.4], ['go', 0, 2], ['hide'], ['wait', 1.4], ['show'], ['speed', 9], ['go', -20, 14], ['pose', 'lean'], ['emote', 'sweat', 3]] } }, 2: { play: { mueller: [['pose', 'carry', 'wrap'], ['wait', 1], ['go', 0, 2], ['ground'], ['emote', '!', 2], ['wait', 1.8], ['stand'], ['pose', 'cheer', 'wrap'], ['wait', 2]] } } } },
  // seven and a half million, and it is true
  sq_real_prince: {
    after: {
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
