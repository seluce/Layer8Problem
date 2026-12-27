import { onIt, onUg, roomLight, runTo, thing } from './acts-kit.js';
import { AC_PIPE, COON_IN } from '../art/rack-left.js';
import { DENT, DRIP, GREEN, RED } from './server-things.js';

// The server room's events that are played (src/staging/acts.js says how a
// line is read). The racks stand from 536 to 712, 26 wide and 30 apart;
// Müller at `rackFront` (640) has the one at 656 before him.

const YELLOW = { col: '#d9a520', lit: '#ffe08a' }, FIBRE = thing('cable', 'ug', 646, 142, YELLOW);
// the room's door in the passage at x 516, shut and swung out into the corridor
const WOOD = { col: '#a9825a', lit: '#c9a26a' }, SHUT = thing('doorleaf', 'ug', 516, 146, { ...WOOD, is: 'shut', depth: 147 }), OPENED = thing('doorleaf', 'ug', 516, 146, { ...WOOD, is: 'open', dir: -1, depth: 124 });
// the house's own siren by that door (art/fixtures.js) goes off
const SIREN = [thing('alarm', 'ug', 524, 68, { depth: 1 }), roomLight('255,60,40', 0.16)];
// rack 4 once more in front of whoever has crawled under it, and rack 5 under
// five centimetres of dust
const UNDER = thing('tilt', 'ug', 626, 121, { from: 0, to: 0, depth: 127 }), DUSTED = thing('trace', 'ug', 656, 124, { p: 'dustSmiley', bare: true, depth: 126 }), HOTLED = (o = {}) => RED(660, { y: 79, h: 12, depth: 127, ...o });
// the main server's socket, taken for a telephone
const TAKEN = o => thing('takensocket', 'ug', 684, 142, { depth: 143, ...o });
const ROBOT = [['pose', 'cheer'], ['go', 6], ['face', -1], ['pose', 'point'], ['wait', 0.5], ['go', -6], ['face', 1], ['pose', 'reach'], ['wait', 0.5], ['again']];

export const ACTS_SERVER = {
  // everything is red, and Kevin knows why: turbo mode
  srv_ceo_visit: {
    play: { wichtig: [['pose', 'point'], ['say', 2.4], ['pose', 'cross'], ['wait', 3], ['again']] },
    after: {
      0: {
        people: { kevin: { floor: 'ug', x: 534, y: 130, dir: 1 } }, view: { x: 612, z: 1.8 },
        play: { kevin: [['speed', 44], ['to', 586, 130], ['face', 1], ['pose', 'point'], ['say', 2.8], ['gest', 'cheer', 1.4], ['say', 2], ['pose', 'idle'], ['wait', 2], ['gest', 'thumbs', 1.6], ['wait', 3]], wichtig: [['pose', 'idle'], ['wait', 1.2], ['face', 'kevin'], ['face', -1], ['wait', 4], ['gest', 'cheer', 1.6], ['say', 1.8]], mueller: [['wait', 4], ['emote', 'sweat', 2.6], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle']] }
      },
      1: { play: { mueller: [['face', 1], ['pose', 'push'], ['wait', 0.5], ['pose', 'idle'], ['wait', 0.4], ['pose', 'push'], ['wait', 0.5], ['pose', 'idle'], ['wait', 0.4], ['pose', 'push'], ['wait', 0.5], ['pose', 'idle'], ['face', 'wichtig'], ['say', 1]], wichtig: [['pose', 'idle'], ['wait', 3.2], ['gest', 'thumbs', 1.8], ['say', 2]] } }
    }
  },
  // a crunch underfoot, and half the network is gone
  srv_cable_1: {
    view: { x: 650, z: 1.9, y: 108 }, things: [FIBRE, thing('zap', 'ug', 690, 138, { depth: 150, lasts: 2 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, col: '#ff5a4a', hz: 1.2, depth: 123 })], play: { mueller: [['put', -20, 4], ['go', 8, 8], ['emote', '!', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['go', 0, 6], ['face', 1], ['wait', 1], ['again']] },
    after: {
      0: { things: [thing('cable', 'ug', 646, 142, { ...YELLOW, lasts: 3.4, replaces: 'path_cable_fix' }), thing('cable', 'ug', 646, 142, { ...YELLOW, taped: true, late: 3.4 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, col: '#ff5a4a', hz: 1.2, depth: 123, lasts: 3.4 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, depth: 123, late: 3.4, hz: 0.5 })], play: { mueller: [['go', 12, 12], ['face', 1], ['crawl'], ['pose', 'wash', 'tape'], ['wait', 2.8], ['stand'], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [FIBRE, thing('beat', 'ug', 662, 84, { w: 14, h: 24, col: '#ff5a4a', hz: 1.2, depth: 123, lasts: 2.6 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, depth: 123, late: 2.6, hz: 0.5 })], play: { mueller: [['go', 10], ['face', 1], ['pose', 'push'], ['wait', 1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['emote', 'sweat', 2], ['go', 0], ['face', 1]] } },
      2: { things: [FIBRE, thing('beat', 'ug', 662, 84, { w: 14, h: 24, col: '#ff5a4a', hz: 1.2, depth: 123 })], view: { x: 630, z: 1.8, y: 108 }, play: { mueller: [['face', -1], ['speed', 70], ['to', 552, 127], ['face', 1], ['crouch'], ['wait', 0.6], ['emote', 'sweat', 3]] } }
    }
  },
  // teeth on glass fibre
  srv_rat_1: {
    things: [thing('rat', 'ug', 668, 126, { way: [[2.5, 668], [3.6, 696], [6.5, 696], [7.4, 660]], depth: 124, lasts: 9 })], play: { mueller: [['emote', '?', 2], ['go', 6], ['face', 1], ['pose', 'inspect'], ['wait', 2.4], ['pose', 'idle'], ['go', -4], ['face', 1], ['emote', '!', 1.6], ['wait', 2], ['again']] },
    after: {
      0: { things: [thing('rat', 'ug', 700, 136, { way: [[2.2, 700], [3.2, 668], [4, 668], [5, 712]], dir: -1, late: 2, lasts: 3.2 })], play: { mueller: [['go', 14, 2], ['pose', 'wash', 'donut'], ['wait', 1.2], ['pose', 'idle', null], ['go', -16], ['face', 1], ['wait', 3], ['gest', 'thumbs', 2]] } },
      2: { shake: 0, things: [thing('rat', 'ug', 676, 130, { way: [[0.8, 676], [1.8, 752]], late: 0.7, lasts: 1.2 })], play: { mueller: [['go', 8], ['face', 1], ['pose', 'kick'], ['wait', 1], ['pose', 'idle'], ['wait', 2], ['pose', 'cross']] } }
    }
  },
  // sixteen degrees, and no handle on the inside
  srv_cold_1: {
    things: [roomLight('120,180,255', 0.14, { steady: true }), thing('wind', 'ug', 560, 132, { w: 190, paper: 0, depth: 800 }), SHUT], view: { x: 590, z: 1.7 }, people: { mueller: { floor: 'ug', x: 535, y: 129, dir: -1 } },
    play: { mueller: [['to', 535, 129], ['face', -1], ['pose', 'push'], ['wait', 1.2], ['pose', 'yell'], ['say', 1.4], ['pose', 'shiver'], ['wait', 3], ['again']] },
    after: {
      0: { view: { x: 630, z: 1.8 }, things: [roomLight('120,180,255', 0.1, { steady: true }), thing('glow', 'ug', 664, 92, { w: 34, h: 40, col: '255,140,60', a: 0.4, depth: 123 }), SHUT], play: { mueller: [['speed', 50], ['to', 676, 126], ['face', 1], ['ground'], ['pose', 'sleep'], ['emote', 'zzz', 6]] } },
      1: { things: [{ ...SHUT, lasts: 1.3 }, { ...OPENED, smashed: true, late: 1.3 }, thing('shards', 'ug', 514, 108, { late: 1.3, floorY: 130, inks: ['#c9a26a', '#8a6a3e'], depth: 140 }), thing('trace', 'ug', 494, 126, { p: 'splinters', late: 1.8, depth: 100, replaces: 'path_cold_break' })], play: { mueller: [['to', 535, 129], ['face', -1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'cheer', 'hammer'], ['wait', 1.6], ['pose', 'idle', null], ['to', 486, 131]] } },
      2: { things: [roomLight('120,180,255', 0.2, { steady: true }), thing('wind', 'ug', 560, 132, { w: 190, paper: 0, depth: 800 }), { ...SHUT, lasts: 4.2 }, { ...OPENED, late: 4.2 }], people: { egon: { floor: 'ug', x: 466, y: 130, dir: 1 } }, play: { mueller: [['pose', 'call'], ['say', 2], ['pose', 'shiver', null]], egon: [['pose', 'call'], ['wait', 1.2], ['pose', 'idle', null], ['to', 502, 131], ['face', 1], ['pose', 'push', 'key'], ['wait', 1.8], ['pose', 'shrug', null], ['say', 1.4], ['pose', 'idle']] } }
    }
  },
  // red, sticky and sweet
  srv_red_1: {
    view: { x: 664, z: 1.9, y: 108 }, things: [thing('puddle', 'ug', 698, 136, { w: 50, grows: 12, col: '190,30,45', depth: 100 })], play: { mueller: [['emote', '?', 2], ['go', 28], ['face', 1], ['pose', 'inspect'], ['wait', 2.4], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['go', 18], ['face', 1], ['again']] },
    after: {
      0: { things: [thing('puddle', 'ug', 698, 136, { w: 50, col: '190,30,45', depth: 100, lasts: 3.4 })], play: { mueller: [['go', 34, 6], ['face', 1], ['crawl'], ['pose', 'wash', 'hanky'], ['wait', 2.8], ['stand'], ['pose', 'idle', null], ['emote', 'note', 2]] } },
      1: { things: [thing('puddle', 'ug', 698, 136, { w: 50, col: '190,30,45', depth: 100 }), thing('trace', 'ug', 686, 124, { p: 'slush', late: 2.2, depth: 123, replaces: 'path_red_taste' })], play: { mueller: [['go', 36, 6], ['face', 1], ['kneel'], ['pose', 'wash'], ['wait', 1], ['pose', 'drink'], ['wait', 1], ['emote', 'heart', 2.4], ['stand'], ['pose', 'reach', 'slushie'], ['wait', 0.7], ['loop'], ['pose', 'drink', 'slushie'], ['wait', 1.6], ['pose', 'idle', 'slushie'], ['wait', 1.2], ['again']] } },
      2: { view: { x: 610, z: 1.6, y: 104 }, things: [thing('puddle', 'ug', 698, 136, { w: 50, col: '190,30,45', depth: 100 }), ...SIREN.map(th => ({ ...th, late: 2.4 }))], play: { mueller: [['speed', 74], ['to', 537, 129], ['face', -1], ['pose', 'push'], ['wait', 0.6], ['pose', 'yell'], ['say', 1.2], ...runTo(420, 130, 70)] } }
    }
  },
  // he sits on the main switch and chews
  srv_raccoon_1: {
    things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y), OPENED], view: { x: 560, z: 2, y: 108 }, play: { mueller: [['face', 1], ['emote', '!', 2], ['wait', 2], ['go', 10], ['face', 1], ['pose', 'point'], ['say', 1], ['emote', '...', 2], ['pose', 'idle'], ['go', 4], ['face', 1], ['wait', 2.4], ['again']] },
    after: {
      0: { things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y, { lasts: 2.5 }), thing('raccoon', 'ug', 566, 137, { late: 2.5, walks: true, way: [[2.5, 566], [4.8, 460]], depth: 137 }), thing('pic', 'ug', 520, 138, { p: 'donut1', late: 1.7, way: [[1.7, 520], [2.3, 446]], depth: 138 }), { ...OPENED, lasts: 4.7 }, { ...SHUT, late: 4.7 }], view: { x: 526, z: 1.8, y: 108 }, play: { mueller: [['face', -1], ['pose', 'show', 'donut'], ['wait', 1.5], ['pose', 'point', null], ['wait', 0.5], ['pose', 'idle'], ['go', 20, -1], ['face', -1], ['wait', 1.2], ['to', 535, 129], ['face', -1], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['emote', 'sweat', 2]] } },
      1: { things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y, { replaces: 'path_raccoon_ignore' }), { ...OPENED, lasts: 1.9 }, { ...SHUT, late: 1.9 }], view: { x: 526, z: 1.8, y: 108 }, play: { mueller: [['to', 502, 131], ['face', 1], ['pose', 'push'], ['wait', 1], ['pose', 'push', 'key'], ['wait', 1], ['pose', 'idle', null], ['emote', 'note', 3], ['speed', 20], ['to', 430, 130]] } },
      2: { things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y, { lasts: 1 }), thing('raccoon', 'ug', 566, 138, { late: 1, walks: true, way: [[1, 566], [3.6, 440]], depth: 138 }), { ...DENT, late: 1, replaces: 'path_raccoon_fight' }, thing('zap', 'ug', 578, 104, { late: 1, lasts: 1, depth: 125 }), OPENED], view: { x: 548, z: 1.8, y: 108 }, play: { mueller: [['go', 14], ['face', 1], ['pose', 'kick', 'hammer'], ['wait', 1.6], ['pose', 'idle', 'hammer'], ['face', -1], ['emote', 'anger', 2.4], ['wait', 1], ['pose', 'cross', null]] } }
    }
  },
  // a screw is missing, and rack 5 hums along
  srv_loose_rack_1: {
    shake: 0.5, play: { mueller: [['face', 1], ['emote', '!', 2], ['go', 10], ['pose', 'push'], ['wait', 1.8], ['pose', 'idle'], ['pose', 'inspect'], ['wait', 1.6], ['pose', 'idle'], ['go', 0], ['face', 1], ['again']] },
    after: { 0: { shake: 0, things: [thing('trace', 'ug', 626, 124, { p: 'ties', late: 1.4, depth: 123, replaces: 'path_rack_zip' })], play: { mueller: [['go', -2], ['face', 1], ['pose', 'reach', 'ties'], ['wait', 1.2], ['pose', 'push', 'ties'], ['wait', 1.2], ['pose', 'idle', null], ['go', -18], ['face', 1], ['pose', 'cross']] } }, 1: { shake: 0.5, play: { mueller: [['face', -1], ['emote', 'note', 4], ['wait', 1], ['speed', 18], ['to', 560, 130]] } }, 2: { shake: 0, play: { mueller: [['go', -2, -4], ['face', 1], ['crawl'], ['pose', 'tinker'], ['wait', 3.4], ['stand'], ['pose', 'cheer', null], ['wait', 1.6], ['pose', 'idle']] } } }
  },
  // drip, drip, into the fifty-thousand-euro switch
  srv_leak_1: {
    view: { x: 716, z: 1.9 }, things: [DRIP()], play: { mueller: [['go', -16], ['face', -1], ['emote', '!', 2], ['wait', 2], ['pose', 'reach'], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['again']] },
    after: {
      0: { things: [DRIP({ lasts: 2.8 }), thing('boxes', 'ug', 706, 128, { n: 1, depth: 128 }), thing('pic', 'ug', 707, 112, { p: 'crate', depth: 128 }), thing('acpipe', 'ug', AC_PIPE.x, AC_PIPE.y, { wound: true, depth: 111, late: 2.8 })], play: { mueller: [['go', -26, -20], ['face', -1], ['loop'], ['pose', 'raise', 'tape'], ['wait', 2.4], ['pose', 'idle', null], ['gest', 'thumbs', 2], ['wait', 20], ['again']] } },
      1: { things: [DRIP({ y: 122, depth: 136 }), thing('bucket', 'ug', 691, 134)], play: { mueller: [['go', -16], ['face', -1], ['wait', 4], ['pose', 'cross'], ['emote', '...', 2.4], ['wait', 4], ['again']] } },
      2: { things: [DRIP({ lasts: 1.2 }), thing('boxes', 'ug', 706, 128, { n: 1, depth: 128 }), thing('pic', 'ug', 707, 112, { p: 'crate', depth: 128 }), thing('acpipe', 'ug', AC_PIPE.x, AC_PIPE.y, { broken: true, depth: 111, late: 1.2 }), thing('jet', 'ug', 700, 74, { to: 682, fall: 52, late: 1.2, depth: 125 }), thing('puddle', 'ug', 684, 137, { w: 110, grows: 6, late: 1.6, depth: 100 }), thing('zap', 'ug', 692, 104, { late: 2.6, lasts: 2.4, depth: 126 })], play: { mueller: [['go', -26, -20], ['face', -1], ['pose', 'raise', 'hammer'], ['wait', 0.8], ['emote', '!', 2.4], ['wait', 0.4], ['speed', 60], ['go', 10], ['face', -1], ['pose', 'shrug', null]] } }
    }
  },
  // he needed a socket, and the boss tears the door open
  srv_consultant_fail_1: {
    things: [thing('dead', 'ug', 536, 121, { n: 6 }), TAKEN()], view: { x: 654, z: 2, y: 112 }, play: { wichtig: [['put', -76], ['speed', 56], ['go', 0], ['face', 1], ['pose', 'yell'], ['say', 2.4], ['pose', 'cross'], ['wait', 3], ['pose', 'point'], ['say', 1.6], ['pose', 'cross']], consultant: [['put', 14], ['face', -1], ['pose', 'look', 'phone'], ['wait', 4], ['gest', 'shrug', 1.4], ['wait', 1], ['again']] },
    after: {
      0: {
        things: [TAKEN({ lasts: 2.2 }), TAKEN({ late: 2.2, back: true }), thing('zap', 'ug', 684, 122, { late: 2.2, lasts: 1.6, depth: 150 }), thing('smoulder', 'ug', 668, 96, { late: 3 }), thing('dead', 'ug', 536, 121, { n: 6, lasts: 2.4 })],
        play: { mueller: [['speed', 60], ['to', 711, 141], ['face', -1], ['kneel'], ['pose', 'push', null], ['wait', 1.4], ['stand'], ['pose', 'cross', null], ['emote', 'note', 3]], consultant: [['pose', 'look', 'phone'], ['wait', 2.2], ['emote', '!', 1.2], ['pose', 'chat', 'phone'], ['wait', 2], ['say', 1.4], ['again']] }
      },
      1: { play: { mueller: [['face', 1], ['pose', 'yell'], ['say', 2.6], ['pose', 'point'], ['say', 1.2], ['pose', 'cross']], wichtig: [['emote', 'sweat', 2.4], ['wait', 3], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } }
    }
  },
  // every lamp in four-four time
  srv_disco_led_1: {
    things: [thing('beat', 'ug', 541, 73, { n: 6, w: 17, hz: 2 })], view: { x: 630, z: 1.7 }, play: { mueller: [['emote', '?', 2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['face', -1], ['wait', 1], ['face', 1], ['again']] },
    after: {
      0: { people: { wichtig: { floor: 'ug', x: 520, y: 128, dir: 1 } }, things: [thing('beat', 'ug', 541, 73, { n: 6, w: 17, hz: 2 })], play: { mueller: ROBOT, wichtig: [['wait', 3.4], ['to', 566, 130], ['face', 1], ['emote', '?', 2.6], ['wait', 1.6], ['say', 1.6], ['pose', 'cross']] } },
      1: { things: [thing('beat', 'ug', 541, 73, { n: 6, w: 17, hz: 2, lasts: 1.2 }), thing('dead', 'ug', 536, 121, { n: 6, late: 1.2, lasts: 2.4 })], play: { mueller: [['go', 10], ['pose', 'push', 'cable'], ['wait', 1], ['pose', 'idle', null], ['wait', 2.6], ['pose', 'cross']] } },
      2: { things: [thing('beat', 'ug', 541, 73, { n: 6, w: 17, hz: 2, lasts: 4 })], play: { mueller: [['pose', 'look', 'manual'], ['wait', 3], ['pose', 'push', null], ['wait', 1], ['pose', 'idle'], ['gest', 'thumbs', 2]] } }
    }
  },
  srv_ac_failure_1: {
    things: [roomLight('255,110,40', 0.16, { steady: true })], view: { x: 690, z: 1.7 }, play: { mueller: [['emote', 'sweat', 2.4], ['wait', 2.4], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['go', -14], ['pose', 'scratch'], ['wait', 1.6], ['go', 0], ['face', 1], ['again']] },
    after: {
      0: { things: [roomLight('255,110,40', 0.16, { steady: true, lasts: 3 }), roomLight('255,110,40', 0.05, { steady: true, late: 3 }), thing('trace', 'ug', 626, 124, { p: 'iceBowls', late: 3, depth: 124, replaces: 'path_ac_ice' }), thing('puddle', 'ug', 640, 136, { w: 56, grows: 10, late: 4, depth: 100 })], play: { mueller: [['pose', 'carry', 'bucket'], ['speed', 48], ['go', -84, 3], ['face', -1], ['pose', 'push', 'bucket'], ['wait', 1.2], ['pose', 'idle', null], ['go', -62, 4], ['face', -1], ['gest', 'thumbs', 2]] } },
      1: { things: [roomLight('255,110,40', 0.16, { steady: true, lasts: 4 }), roomLight('255,110,40', 0.07, { steady: true, late: 4 }), thing('wind', 'ug', 520, 132, { w: 220, dir: 1, paper: 0, late: 4, depth: 800 }), { ...SHUT, lasts: 3.4 }, { ...OPENED, late: 3.4 }, thing('trace', 'ug', 507, 126, { p: 'wedgeChair', late: 4, depth: 126, replaces: 'path_ac_door' })], view: { x: 630, z: 1.5 }, play: { mueller: [['speed', 62], ['to', 537, 128], ['face', -1], ['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['go', -180, 4], ['face', -1], ['wait', 0.6], ['gest', 'thumbs', 1.6]] } },
      2: { things: [roomLight('255,110,40', 0.15, { steady: true }), thing('wind', 'ug', 700, 124, { w: 34, paper: 0, late: 3, depth: 800 })], play: { mueller: [['face', -1], ['pose', 'tinker'], ['wait', 3], ['loop'], ['pose', 'show', 'fan'], ['wait', 4], ['emote', 'sweat', 2.4], ['wait', 2.4], ['again']] } }
    }
  },
  // a hundred and twenty decibels
  srv_alarm_stuck_1: {
    things: SIREN, view: { x: 552, z: 2, y: 97 }, play: { mueller: [['emote', '!', 2], ['pose', 'scratch'], ['wait', 1.6], ['face', -1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'idle'], ['face', 1], ['pose', 'yell'], ['wait', 1.2], ['again']] },
    after: { 0: { things: SIREN.map(th => ({ ...th, lasts: 1.8 })), play: { mueller: [['face', -1], ['pose', 'reach'], ['wait', 0.4], ['pose', 'push'], ['wait', 0.3], ['pose', 'reach'], ['wait', 0.4], ['pose', 'push'], ['wait', 0.3], ['pose', 'reach'], ['wait', 0.4], ['pose', 'idle'], ['wait', 0.6], ['pose', 'cheer'], ['wait', 1.8], ['pose', 'idle']] } }, 1: { things: [...SIREN.map(th => ({ ...th, lasts: 0.9 })), thing('trace', 'ug', 522, 124, { p: 'smashedAlarm', late: 0.9, depth: 1, replaces: 'path_alarm_smashed' }), thing('shards', 'ug', 526, 70, { late: 0.9, floorY: 130, inks: ['#d63b2b', '#c9cfd6'], spread: 3, depth: 140 })], play: { mueller: [['face', -1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'idle', null], ['go', 14], ['face', -1], ['wait', 0.6], ['pose', 'shrug']] } }, 2: { play: { mueller: runTo(400, 130, 72) } }, 3: { things: [SIREN[0], roomLight('255,60,40', 0.3)], play: { mueller: [['face', -1], ['pose', 'reach'], ['wait', 0.4], ['pose', 'push'], ['wait', 0.4], ['pose', 'reach'], ['wait', 0.4], ['emote', '!', 2], ['pose', 'yell'], ['wait', 1.6], ['pose', 'scratch'], ['wait', 2], ['go', 8], ['go', 0], ['again']] } } }
  },
  // it eats its way through the raised floor
  srv_acid_1: {
    things: [thing('battery', 'ug', 662, 130), thing('puddle', 'ug', 676, 137, { w: 60, grows: 14, col: '205,215,70', depth: 101 }), thing('smoulder', 'ug', 682, 136, { much: 0.5 })], play: { mueller: [['emote', '!', 2], ['go', -8], ['face', 1], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['go', -2], ['face', 1], ['again']] },
    after: {
      0: { things: [thing('battery', 'ug', 662, 130), thing('cloud', 'ug', 680, 130, { late: 0.5, lasts: 6, r: 30, cols: ['#eaf6ff', '#cfe6f5', '#ffffff'], depth: 700 }), thing('puddle', 'ug', 676, 137, { w: 50, col: '240,248,255', depth: 101 })], play: { mueller: [['face', 1], ['pose', 'push', 'extinguisher'], ['wait', 3], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [thing('battery', 'ug', 662, 130), thing('puddle', 'ug', 676, 137, { w: 60, col: '205,215,70', depth: 101 }), thing('smoulder', 'ug', 682, 136, { much: 0.3 }), thing('boxes', 'ug', 684, 141, { n: 1, late: 1.4 })], play: { mueller: [['pose', 'carry', 'box'], ['go', 10, 6], ['pose', 'wash', null], ['wait', 1.4], ['emote', 'anger', 2], ['go', -8, 2], ['face', 1], ['pose', 'shiver']] } },
      2: { people: { egon: { floor: 'ug', x: 540, y: 134, dir: 1 } }, play: { mueller: [['go', 4], ['face', -1], ['pose', 'point'], ['wait', 1.4], ['pose', 'idle']], egon: [['to', 622, 136], ['face', 1], ['pose', 'yell'], ['say', 3], ['pose', 'cross'], ['wait', 1], ['pose', 'sweep', 'broom'], ['wait', 4], ['pose', 'yell', null], ['say', 2], ['pose', 'cross']] } }
    }
  },
  // half a ton, and it leans
  srv_rack_slip_1: {
    shake: 0.35, view: { x: 584, z: 1.9 }, people: { mueller: { floor: 'ug', x: 550, y: 132, dir: 1 } }, things: [thing('tilt', 'ug', 566, 122, { secs: 60, to: 9, depth: 124 })], play: { mueller: [['emote', '!', 2], ['go', 4], ['face', 1], ['pose', 'push'], ['wait', 2.4], ['pose', 'reach'], ['wait', 1.4], ['again']] },
    after: {
      0: { shake: 0, things: [thing('tilt', 'ug', 566, 122, { from: 4, to: 4, depth: 124 }), thing('trace', 'ug', 566, 124, { p: 'manualBrick', late: 1.4, depth: 126, replaces: 'path_rack_manual' })], play: { mueller: [['go', 0], ['face', 1], ['pose', 'show', 'manual'], ['wait', 0.5], ['crouch'], ['pose', 'push', 'manual'], ['wait', 0.8], ['pose', 'push', null], ['wait', 0.5], ['stand'], ['pose', 'idle'], ['emote', 'sweat', 2], ['go', -8], ['face', 1], ['pose', 'cross']] } },
      1: { shake: 0.2, people: { egon: { floor: 'ug', x: 480, y: 136, dir: 1 } }, things: [thing('tilt', 'ug', 566, 122, { from: 4, to: 4, depth: 124 }), thing('trace', 'ug', 566, 124, { p: 'carJack', late: 5.3, depth: 126, replaces: 'path_rack_hold' })], play: { mueller: [['go', 4], ['face', 1], ['pose', 'push'], ['emote', 'sweat', 5], ['wait', 6], ['pose', 'idle'], ['go', -14], ['face', 1], ['pose', 'scratch'], ['emote', 'sad', 2]], egon: [['pose', 'carry', 'carjack'], ['wait', 1.6], ['speed', 46], ['to', 586, 138], ['face', -1], ['kneel'], ['pose', 'push', 'carjack'], ['wait', 1.3], ['pose', 'tinker', 'crowbar'], ['wait', 2], ['stand'], ['pose', 'thumbs', null]] } },
      2: { shake: 0, view: { x: 590, z: 1.6, y: 83 }, things: [thing('tilt', 'ug', 566, 122, { from: 4, to: 3, secs: 2, depth: 124 }), thing('trace', 'ug', 566, 124, { p: 'lasso', late: 1.2, depth: 126, replaces: 'path_rack_cable' })], play: { mueller: [['go', 0, -4], ['face', 1], ['pose', 'raise', 'cable'], ['wait', 1.2], ['pose', 'push', 'cable'], ['wait', 2], ['pose', 'idle', null], ['go', -8, -4], ['face', 1], ['pose', 'cross']] } }
    }
  },
  // a full cup on the grille of the core router
  srv_coffee_cup_1: {
    things: [thing('mugs', 'ug', 664, 112, { depth: 124 })], play: { mueller: [['emote', '!', 2.2], ['wait', 1.6], ['go', 6], ['face', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['go', 0], ['face', 1], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: { 0: { things: [thing('mugs', 'ug', 664, 112, { depth: 124, lasts: 5.4 })], play: { mueller: [['pose', 'kick'], ['wait', 0.8], ['pose', 'yell'], ['say', 2], ['pose', 'kick'], ['wait', 0.8], ['go', 8], ['face', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'carry', 'mug']] } }, 1: { things: [thing('mugs', 'ug', 664, 112, { depth: 124, lasts: 1.2 })], play: { mueller: [['go', 8], ['face', 1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'drink', 'mug'], ['wait', 4]] } }, 2: { things: [thing('mugs', 'ug', 664, 112, { depth: 124, lasts: 3.4 })], play: { mueller: [['speed', 6], ['go', 8], ['face', 1], ['pose', 'reach'], ['emote', 'sweat', 3], ['wait', 2], ['pose', 'carry', 'mug'], ['go', -4], ['emote', 'heart', 2]] } } }
  },
  // the azubi is stuck under rack 4
  srv_awkward_1: {
    things: [UNDER], view: { x: 632, z: 1.9, y: 108 }, play: { kevin: [['put', -6, -9], ['face', 1], ['crawl'], ['pose', 'reach'], ['loop'], ['say', 1.8], ['wait', 1.6], ['emote', 'sweat', 2.4], ['wait', 2], ['again']], mueller: [['go', -1, -1], ['face', -1], ['crouch'], ['loop'], ['pose', 'push'], ['wait', 2], ['pose', 'idle'], ['wait', 1], ['pose', 'push'], ['say', 1.4], ['again']] },
    after: {
      0: { things: [UNDER, { ...SHUT, lasts: 2.4 }, { ...OPENED, late: 2.4, lasts: 3.4 }, { ...SHUT, late: 5.8 }], people: { elster: { floor: 'ug', x: 498, y: 131, dir: 1 } }, play: { kevin: [['pose', 'reach'], ['emote', 'sweat', 3], ['say', 2], ['wait', 1], ['emote', '!', 2]], mueller: [['pose', 'push'], ['emote', 'sweat', 2.2], ['wait', 4], ['stand'], ['face', -1], ['pose', 'shrug']], elster: [['wait', 2.4], ['to', 526, 131], ['face', 1], ['emote', '!', 2], ['pose', 'cheer'], ['wait', 1], ['pose', 'idle'], ['say', 1.2], ['speed', 60], ['to', 470, 130], ['hide']] }, view: { x: 594, z: 1.7, y: 108 } },
      1: { things: [UNDER, thing('dead', 'ug', 626, 121, { late: 1.8, lasts: 2.4, depth: 128 })], play: { mueller: [['stand'], ['go', 18, -2], ['face', -1], ['pose', 'push', 'usb'], ['wait', 1.4], ['pose', 'idle', null], ['face', -1], ['wait', 2.4], ['gest', 'thumbs', 1.6]], kevin: [['wait', 2.4], ['pose', 'idle'], ['stand'], ['go', -18, 0], ['face', 1], ['pose', 'cheer'], ['wait', 1.6], ['pose', 'idle']] } },
      2: { play: { mueller: [['stand'], ['go', 14, 4], ['face', -1], ['loop'], ['pose', 'phoneup', 'phone'], ['wait', 2], ['emote', 'note', 2.4], ['wait', 3], ['again']], kevin: [['pose', 'reach'], ['loop'], ['say', 2], ['emote', 'sad', 4], ['wait', 3], ['again']] } }
    }
  },
  // a ring light between the racks
  srv_reel: {
    things: [thing('ringlight', 'ug', 654, 138)], play: { chantal: [['pose', 'selfie', 'phone'], ['wait', 1.6], ['pose', 'point'], ['say', 2.4], ['gest', 'show', 1.6], ['say', 1.6], ['pose', 'selfie', 'phone'], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [], play: { mueller: [['go', 12, 4], ['face', -1], ['loop'], ['pose', 'show', 'ringlight'], ['wait', 5], ['emote', '...', 2], ['again']], chantal: [['go', -8], ['face', 1], ['pose', 'cheer', null], ['wait', 1.4], ['pose', 'selfie', 'phone'], ['say', 1.8], ['wait', 1], ['again']] } },
      1: { things: [thing('ringlight', 'ug', 654, 138, { lasts: 3.4 })], play: { chantal: [['pose', 'cross', null], ['say', 1.4], ['emote', '...', 2], ['pose', 'idle'], ['speed', 36], ['go', 26, 8], ['face', 1], ['pose', 'reach'], ['wait', 0.5], ['pose', 'idle', 'ringlight'], ['to', 420, 134]], mueller: [['face', -1], ['wait', 2.6], ['face', 1], ['wait', 2], ['face', -1], ['gest', 'shrug', 1.6]] } },
      2: { things: [thing('ringlight', 'ug', 690, 138)], play: { mueller: [['go', 12], ['face', 1], ['gest', 'point', 2.4], ['say', 2.6], ['face', -1], ['gest', 'show', 2], ['say', 2.6], ['wait', 1], ['again']], chantal: [['face', 1], ['pose', 'idle', null], ['go', 6], ['face', 1], ['loop'], ['pose', 'look'], ['wait', 4], ['emote', 'heart', 2.6], ['pose', 'idle'], ['wait', 2], ['again']] } }
    }
  },
  srv_dust_disaster_1: {
    view: { x: 650, z: 1.8, y: 100 }, things: [DUSTED, HOTLED()], play: { mueller: [['go', 6], ['face', 1], ['pose', 'inspect'], ['wait', 2], ['pose', 'idle'], ['emote', '...', 2], ['wait', 1], ['go', 0], ['face', 1], ['again']] },
    after: { 0: { things: [{ ...DUSTED, lasts: 1.6 }, HOTLED({ lasts: 3.4 }), GREEN(660, { depth: 127, late: 3.4 }), thing('cloud', 'ug', 664, 118, { late: 0.6, lasts: 8, r: 46, cols: ['#8a8680', '#a5a19a', '#6f6b66'], depth: 700 })], play: { mueller: [['pose', 'push', 'can'], ['wait', 3], ['pose', 'shiver', null], ['wait', 1.4], ['pose', 'idle'], ['go', -14], ['face', 1], ['emote', 'sweat', 2]] } }, 1: { things: [{ ...DUSTED, lasts: 2.4 }, { ...DUSTED, bare: false, late: 2.4, replaces: 'srv_dust_2b' }, HOTLED()], play: { mueller: [['go', 12, -4], ['face', 1], ['pose', 'wash', null], ['wait', 2.4], ['pose', 'idle', null], ['go', 0], ['face', 1], ['emote', 'heart', 2.4]] } } }
  },
  // the dials on the wall, and the note over them: he stands beside it, or he
  // covers what the text reads out
  srv_label_fail: {
    play: { mueller: [['put', -26, 2], ['face', 1], ['pose', 'inspect'], ['wait', 2.6], ['pose', 'scratch'], ['wait', 1.8], ['pose', 'idle'], ['emote', '?', 2], ['wait', 2], ['again']] },
    after: { 0: { play: { mueller: [['gest', 'shrug', 1.4], ['wait', 1.6], ['speed', 30], ['go', -110]] } }, 1: { play: { mueller: [['go', -14, 2], ['face', 1], ['pose', 'tinker'], ['wait', 3], ['pose', 'idle'], ['emote', '!', 2]] } } }
  },
  // in tears between the warm racks, with a bottle
  srv_bernd_1: {
    play: { bernd: [['huddle'], ['pose', 'drink', 'bottle'], ['wait', 1.6], ['pose', 'idle', 'bottle'], ['say', 2.6], ['emote', 'sad', 3], ['wait', 2], ['again']] },
    after: {
      0: { play: { bernd: [['wait', 1.6], ['pose', 'drink', 'can'], ['wait', 1.6], ['emote', '!', 1.6], ['stand'], ['pose', 'cheer', null], ['say', 1.6], ['speed', 80], ['go', -60], ['go', 10], ['go', -60], ['go', 0], ['pose', 'cheer']], mueller: [['gest', 'show', 1.6, 'can'], ['wait', 3], ['emote', 'sweat', 2]] } },
      1: { play: { mueller: [['ground'], ['pose', 'drink', 'bottle'], ['wait', 2], ['pose', 'idle', null], ['say', 2.4], ['wait', 3], ['again']], bernd: [['pose', 'drink', 'bottle'], ['wait', 1.4], ['pose', 'idle', 'bottle'], ['wait', 2.6], ['say', 2.4], ['emote', 'heart', 2.4], ['again']] } }
    }
  }
};
