import { alarmAt, onIt, onUg, roomLight, runTo, thing } from './acts-kit.js';
import { COON_IN } from '../art/rack-left.js';

// The server room's events that are played (src/staging/acts.js says how a
// line is read). The racks stand from 536 to 712, 26 wide and 30 apart;
// Müller at `rackFront` (640) has the one at 656 before him.

const YELLOW = { col: '#d9a520', lit: '#ffe08a' }, FIBRE = thing('cable', 'ug', 646, 142, YELLOW);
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
    things: [FIBRE, thing('zap', 'ug', 690, 138, { depth: 150, lasts: 2 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, col: '#ff5a4a', hz: 1.2, depth: 123 })], play: { mueller: [['put', -20, 4], ['go', 8, 8], ['emote', '!', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['go', 0, 6], ['face', 1], ['wait', 1], ['again']] },
    after: {
      0: { things: [thing('cable', 'ug', 646, 142, { ...YELLOW, lasts: 3 }), thing('cable', 'ug', 646, 142, { ...YELLOW, taped: true, late: 3 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, depth: 123, late: 3, hz: 0.5 })], play: { mueller: [['go', 6, 10], ['pose', 'wash', 'tape'], ['wait', 3], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [FIBRE, thing('beat', 'ug', 662, 84, { w: 14, h: 24, col: '#ff5a4a', hz: 1.2, depth: 123, lasts: 2.6 }), thing('beat', 'ug', 662, 84, { w: 14, h: 24, depth: 123, late: 2.6, hz: 0.5 })], play: { mueller: [['go', 14], ['face', 1], ['pose', 'push'], ['wait', 1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['emote', 'sweat', 2], ['go', 4], ['face', 1]] } },
      2: { things: [FIBRE], play: { mueller: [['face', -1], ['speed', 70], ['to', 552, 127], ['pose', 'lean'], ['wait', 1], ['emote', 'sweat', 3]] } }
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
    things: [roomLight('120,180,255', 0.14, { steady: true }), thing('wind', 'ug', 560, 132, { w: 190, paper: 0, depth: 800 })], view: { x: 600, z: 1.7 },
    play: { mueller: [['to', 556, 127], ['face', -1], ['pose', 'push'], ['wait', 1.2], ['pose', 'yell'], ['say', 1.4], ['pose', 'shiver'], ['wait', 3], ['again']] },
    after: {
      0: { view: { x: 640, z: 1.9 }, things: [], play: { mueller: [['to', 676, 126], ['face', 1], ['ground'], ['pose', 'sleep'], ['emote', 'zzz', 6]] } },
      1: { things: [thing('shards', 'ug', 538, 96, { late: 1, floorY: 132, depth: 140 })], play: { mueller: [['to', 556, 127], ['face', -1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'cheer', 'hammer'], ['wait', 1.6], ['pose', 'idle', null], ['to', 512, 128]] } },
      2: { people: { egon: { floor: 'ug', x: 470, y: 130, dir: 1 } }, play: { mueller: [['pose', 'call'], ['say', 2], ['pose', 'shiver', null]], egon: [['wait', 4], ['to', 520, 130], ['face', 1], ['pose', 'push', 'key'], ['wait', 1.6], ['pose', 'shrug', null]] } }
    }
  },
  // red, sticky and sweet
  srv_red_1: {
    things: [thing('puddle', 'ug', 676, 137, { w: 56, grows: 12, col: '190,30,45', depth: 100 })], play: { mueller: [['emote', '?', 2], ['go', 10], ['face', 1], ['pose', 'inspect'], ['wait', 2.4], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['go', 0], ['face', 1], ['again']] },
    after: {
      0: { things: [thing('puddle', 'ug', 676, 137, { w: 56, col: '190,30,45', depth: 100, lasts: 3.4 })], play: { mueller: [['go', 22, 4], ['pose', 'wash', 'paper'], ['wait', 3.4], ['pose', 'idle', null], ['emote', 'note', 2]] } },
      1: { things: [thing('puddle', 'ug', 676, 137, { w: 56, col: '190,30,45', depth: 100 })], play: { mueller: [['go', 20, 4], ['pose', 'wash'], ['wait', 1.4], ['pose', 'reach'], ['wait', 1], ['emote', 'heart', 2.4], ['wait', 1.4], ['pose', 'drink', 'smoothie'], ['wait', 4]] } },
      2: { things: [thing('puddle', 'ug', 676, 137, { w: 56, col: '190,30,45', depth: 100 }), ...alarmAt(600)], play: { mueller: [['pose', 'push'], ['wait', 0.8], ['pose', 'yell'], ['say', 1.4], ...runTo(420, 130, 70)] } }
    }
  },
  // he sits on the main switch and chews
  srv_raccoon_1: {
    things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y)], view: { x: 564, z: 2.1, y: 110 }, play: { mueller: [['face', 1], ['emote', '!', 2], ['wait', 2], ['go', 10], ['face', 1], ['pose', 'point'], ['say', 1], ['emote', '...', 2], ['pose', 'idle'], ['go', -2], ['face', 1], ['wait', 2.4], ['again']] },
    after: {
      0: { things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y, { lasts: 1.8 }), thing('raccoon', 'ug', 566, 136, { late: 1.8, walks: true, way: [[1.8, 566], [6, 452]], lasts: 4.4 })], view: { x: 530, z: 1.8, y: 108 }, play: { mueller: [['face', -1], ['pose', 'reach', 'donut'], ['wait', 0.8], ['pose', 'idle', null], ['go', 18, -2], ['face', -1], ['wait', 4.4], ['pose', 'push'], ['wait', 0.8], ['pose', 'cross']] } },
      1: { things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y)], play: { mueller: [['go', -14], ['face', 1], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['emote', 'note', 3], ['speed', 20], ['to', 430, 130]] } },
      2: { things: [thing('raccoon', 'ug', COON_IN.x, COON_IN.y, { lasts: 1 }), thing('raccoon', 'ug', 580, 138, { late: 1, walks: true, dir: 1, way: [[1, 580], [3.4, 700]], lasts: 2.4 }), thing('zap', 'ug', 578, 104, { late: 1, lasts: 1, depth: 124 })], view: { x: 600, z: 1.8, y: 108 }, play: { mueller: [['go', 18], ['face', 1], ['pose', 'kick', 'hammer'], ['wait', 1.6], ['pose', 'idle', null], ['emote', 'anger', 2.4], ['pose', 'cross']] } }
    }
  },
  // a screw is missing, and rack 5 hums along
  srv_loose_rack_1: {
    shake: 0.5, play: { mueller: [['face', 1], ['emote', '!', 2], ['go', 10], ['pose', 'push'], ['wait', 1.8], ['pose', 'idle'], ['pose', 'inspect'], ['wait', 1.6], ['pose', 'idle'], ['go', 0], ['face', 1], ['again']] },
    after: { 0: { shake: 0, play: { mueller: [['go', 4], ['pose', 'reach', 'ties'], ['wait', 1.2], ['go', 18], ['face', 1], ['pose', 'push', 'ties'], ['wait', 1.2], ['pose', 'cross', null]] } }, 1: { shake: 0.5, play: { mueller: [['face', -1], ['emote', 'note', 4], ['wait', 1], ['speed', 18], ['to', 560, 130]] } }, 2: { shake: 0, play: { mueller: [['go', 14], ['pose', 'tinker'], ['wait', 4], ['pose', 'cheer', null], ['wait', 1.6], ['pose', 'idle']] } } }
  },
  // drip, drip, into the fifty-thousand-euro switch
  srv_leak_1: {
    view: { x: 722, z: 1.9 }, things: [thing('drip', 'ug', 698, 92, { every: 1.5, depth: 124 })], play: { mueller: [['go', -18], ['face', -1], ['emote', '!', 2], ['wait', 2], ['pose', 'reach'], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['again']] },
    after: {
      0: { things: [thing('drip', 'ug', 698, 92, { every: 1.5, depth: 124, lasts: 2.8 })], play: { mueller: [['go', -32], ['pose', 'reach', 'tape'], ['wait', 2.8], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [thing('drip', 'ug', 698, 122, { every: 1.5, depth: 136 }), thing('bucket', 'ug', 691, 134)], play: { mueller: [['go', -24], ['face', -1], ['wait', 4], ['pose', 'cross'], ['emote', '...', 2.4], ['wait', 4], ['again']] } },
      2: { things: [thing('jet', 'ug', 698, 58, { to: 672, fall: 60, late: 1, depth: 124 }), thing('puddle', 'ug', 680, 137, { w: 130, grows: 6, late: 1.4, depth: 100 }), thing('zap', 'ug', 674, 112, { late: 2.6, lasts: 2.4, depth: 125 })], play: { mueller: [['go', -30], ['pose', 'reach', 'hammer'], ['wait', 0.8], ['emote', '!', 2.4], ['speed', 60], ['go', 14], ['face', -1], ['pose', 'shrug', null]] } }
    }
  },
  // he needed a socket, and the boss tears the door open
  srv_consultant_fail_1: {
    things: [thing('dead', 'ug', 536, 121, { n: 6 })], view: { x: 630, z: 1.8, y: 108 }, play: { wichtig: [['put', -76], ['speed', 56], ['go', 0], ['face', 1], ['pose', 'yell'], ['say', 2.4], ['pose', 'cross'], ['wait', 3], ['pose', 'point'], ['say', 1.6], ['pose', 'cross']], consultant: [['pose', 'phone', 'phone'], ['wait', 4], ['gest', 'shrug', 1.4], ['wait', 1], ['again']] },
    after: { 0: { things: [thing('zap', 'ug', 664, 116, { late: 0.6, lasts: 1.6, depth: 124 }), thing('dead', 'ug', 536, 121, { n: 6, lasts: 2 })], play: { mueller: [['face', 1], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'cross']] } }, 1: { things: [thing('dead', 'ug', 536, 121, { n: 6 })], play: { mueller: [['pose', 'yell'], ['say', 2.6], ['pose', 'point'], ['say', 1.2], ['pose', 'cross']], wichtig: [['wait', 3], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } } }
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
    things: [roomLight('255,110,40', 0.18)], view: { x: 690, z: 1.7 }, play: { mueller: [['emote', 'sweat', 2.4], ['wait', 2.4], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['go', -14], ['pose', 'scratch'], ['wait', 1.6], ['go', 0], ['face', 1], ['again']] },
    after: {
      0: { things: [thing('bucket', 'ug', 664, 132, { full: true, late: 2.4 }), thing('bucket', 'ug', 694, 132, { full: true, late: 5 }), thing('puddle', 'ug', 690, 138, { w: 70, grows: 12, late: 5, depth: 100 })], play: { mueller: [['pose', 'carry', 'bucket'], ['go', -62, 4], ['pose', 'wash', null], ['wait', 0.8], ['pose', 'carry', 'bucket'], ['go', -32, 4], ['pose', 'wash', null], ['wait', 0.8], ['pose', 'idle'], ['go', 0], ['gest', 'thumbs', 2]] } },
      1: { things: [thing('wind', 'ug', 520, 132, { w: 220, dir: 1, paper: 0, late: 3, depth: 800 })], view: { x: 630, z: 1.5 }, play: { mueller: [['speed', 48], ['to', 556, 127], ['face', -1], ['pose', 'push'], ['wait', 1.2], ['face', 1], ['pose', 'lean']] } },
      2: { things: [thing('wind', 'ug', 700, 124, { w: 34, paper: 0, late: 3, depth: 800 })], play: { mueller: [['face', -1], ['pose', 'tinker'], ['wait', 3], ['pose', 'show', 'fan'], ['wait', 4], ['pose', 'shrug', null]] } }
    }
  },
  // a hundred and twenty decibels
  srv_alarm_stuck_1: {
    things: alarmAt(552), view: { x: 552, z: 2, y: 108 }, play: { mueller: [['emote', '!', 2], ['pose', 'scratch'], ['wait', 1.6], ['face', -1], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['face', 1], ['pose', 'yell'], ['wait', 1.2], ['again']] },
    after: { 0: { things: alarmAt(552).map(th => ({ ...th, lasts: 1.8 })), play: { mueller: [['face', -1], ['pose', 'type'], ['wait', 1.8], ['pose', 'idle'], ['wait', 0.6], ['pose', 'cheer'], ['wait', 1.8], ['pose', 'idle']] } }, 1: { things: [...alarmAt(552).map(th => ({ ...th, lasts: 1 })), thing('shards', 'ug', 520, 100, { late: 0.9, floorY: 134, depth: 140 })], play: { mueller: [['face', -1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'shrug']] } }, 2: { play: { mueller: runTo(400, 130, 72) } }, 3: { play: { mueller: [['face', -1], ['pose', 'type'], ['wait', 1.2], ['emote', '!', 2], ['pose', 'scratch'], ['wait', 2], ['go', 8], ['go', 0], ['again']] } } }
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
    shake: 0.35, things: [thing('tilt', 'ug', 656, 122, { secs: 60, to: 9, depth: 124 })], play: { mueller: [['emote', '!', 2], ['go', 4], ['face', 1], ['pose', 'push'], ['wait', 2.4], ['pose', 'reach'], ['wait', 1.4], ['again']] },
    after: {
      0: { shake: 0, things: [thing('tilt', 'ug', 656, 122, { from: 4, to: 4, depth: 124 })], play: { mueller: [['go', 4], ['pose', 'kick', 'manual'], ['wait', 1], ['pose', 'idle', null], ['emote', 'sweat', 2], ['wait', 1], ['pose', 'cross']] } },
      1: { shake: 0.2, people: { egon: { floor: 'ug', x: 520, y: 130, dir: 1 } }, things: [thing('tilt', 'ug', 656, 122, { from: 4, to: 4, depth: 124 })], play: { mueller: [['go', 6], ['face', 1], ['pose', 'push'], ['emote', 'sweat', 5]], egon: [['wait', 5], ['to', 612, 130], ['face', 1], ['pose', 'push', 'hammer'], ['wait', 4], ['pose', 'thumbs', null]] } },
      2: { shake: 0, things: [thing('tilt', 'ug', 656, 122, { from: 4, to: 3, secs: 2, depth: 124 }), thing('cable', 'ug', 664, 80, { late: 1.2, depth: 126 })], play: { mueller: [['pose', 'cheer', 'cable'], ['wait', 1.2], ['pose', 'push', 'cable'], ['wait', 2], ['pose', 'cross', null]] } }
    }
  },
  // a full cup on the grille of the core router
  srv_coffee_cup_1: {
    things: [thing('mugs', 'ug', 664, 112, { depth: 124 })], play: { mueller: [['emote', '!', 2.2], ['wait', 1.6], ['go', 6], ['face', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['go', 0], ['face', 1], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: { 0: { things: [thing('mugs', 'ug', 664, 112, { depth: 124, lasts: 5.4 })], play: { mueller: [['pose', 'kick'], ['wait', 0.8], ['pose', 'yell'], ['say', 2], ['pose', 'kick'], ['wait', 0.8], ['go', 8], ['face', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'carry', 'mug']] } }, 1: { things: [thing('mugs', 'ug', 664, 112, { depth: 124, lasts: 1.2 })], play: { mueller: [['go', 8], ['face', 1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'drink', 'mug'], ['wait', 4]] } }, 2: { things: [thing('mugs', 'ug', 664, 112, { depth: 124, lasts: 3.4 })], play: { mueller: [['speed', 6], ['go', 8], ['face', 1], ['pose', 'reach'], ['emote', 'sweat', 3], ['wait', 2], ['pose', 'carry', 'mug'], ['go', -4], ['emote', 'heart', 2]] } } }
  },
  // the azubi is stuck under rack 4
  srv_awkward_1: {
    play: { kevin: [['go', 12, -4], ['face', 1], ['crawl'], ['pose', 'reach'], ['say', 1.8], ['wait', 1.6], ['emote', 'sweat', 2.4], ['wait', 2], ['again']], mueller: [['go', 14, 2], ['face', -1], ['pose', 'push'], ['wait', 2], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'push'], ['wait', 2], ['again']] },
    after: {
      0: { people: { elster: { floor: 'ug', x: 520, y: 128, dir: 1 } }, play: { mueller: [['pose', 'push'], ['wait', 2.4], ['emote', 'sweat', 2], ['wait', 2], ['face', -1], ['pose', 'shrug']], elster: [['wait', 2.6], ['to', 566, 128], ['face', 1], ['emote', '!', 2], ['wait', 1.4], ['say', 1.4], ...runTo(470, 128, 60)] }, view: { x: 600, z: 1.8, y: 108 } },
      1: { things: [thing('dead', 'ug', 626, 121, { late: 1.4, lasts: 2.4 })], play: { mueller: [['face', 1], ['pose', 'type', 'laptop'], ['wait', 2], ['pose', 'idle', null], ['face', -1]], kevin: [['wait', 2.4], ['pose', 'idle'], ['stand'], ['go', -6, 2], ['pose', 'cheer'], ['wait', 1.6], ['pose', 'idle']] } },
      2: { play: { mueller: [['face', -1], ['pose', 'phoneup', 'phone'], ['wait', 2], ['emote', 'note', 2.4], ['wait', 3], ['again']], kevin: [['pose', 'reach'], ['say', 2], ['emote', 'sad', 4], ['wait', 3], ['again']] } }
    }
  },
  // a ring light between the racks
  srv_reel: {
    things: [thing('ringlight', 'ug', 654, 138)], play: { chantal: [['pose', 'selfie', 'phone'], ['wait', 1.6], ['pose', 'point'], ['say', 2.4], ['gest', 'show', 1.6], ['say', 1.6], ['pose', 'selfie', 'phone'], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [], play: { mueller: [['go', 12, 4], ['face', -1], ['pose', 'show', 'lights'], ['wait', 5], ['emote', '...', 2], ['again']], chantal: [['go', -4], ['face', 1], ['pose', 'cheer', null], ['wait', 1.4], ['pose', 'selfie', 'phone'], ['say', 1.8], ['wait', 1], ['again']] } },
      1: { things: [thing('ringlight', 'ug', 654, 138, { lasts: 3 })], play: { chantal: [['pose', 'cross', null], ['say', 1.8], ['emote', '...', 2], ['wait', 0.6], ['pose', 'carry', 'lights'], ['to', 420, 132]] } },
      2: { things: [], play: { mueller: [['face', 1], ['gest', 'point', 2.4], ['say', 2.6], ['go', 14], ['gest', 'show', 2], ['say', 2.6], ['wait', 1], ['go', 0], ['again']], chantal: [['pose', 'look', null], ['wait', 4], ['emote', 'heart', 2.6], ['pose', 'idle'], ['wait', 2], ['go', 6], ['again']] } }
    }
  },
  srv_dust_disaster_1: {
    things: [thing('dust', 'ug', 668, 100, { w: 22, much: 0.2 })], play: { mueller: [['go', 6], ['face', 1], ['pose', 'inspect'], ['wait', 2], ['pose', 'idle'], ['emote', '...', 2], ['wait', 1], ['go', 0], ['face', 1], ['again']] },
    after: { 0: { things: [thing('cloud', 'ug', 664, 118, { late: 0.6, lasts: 8, r: 46, cols: ['#8a8680', '#a5a19a', '#6f6b66'], depth: 700 })], play: { mueller: [['pose', 'push', 'can'], ['wait', 3], ['pose', 'shiver', null], ['wait', 1.4], ['pose', 'idle'], ['go', -14], ['face', 1], ['emote', 'sweat', 2]] } }, 1: { play: { mueller: [['go', 10], ['face', 1], ['pose', 'write'], ['wait', 2.4], ['pose', 'idle'], ['go', 2], ['face', 1], ['emote', 'heart', 2.4]] } } }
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
