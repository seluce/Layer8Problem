import { EVACUATED, alarmAt, onEg, onIt, onUg, roomLight, runTo, thing, toRouter } from './acts-kit.js';
import { DOOR_PANE } from '../art/basement-left.js';
import { FROST_BUCKET, FROST_GUTTER, FROST_TRAIL, LEAK_BUCKET, LEAK_DEAD, TOWERS, UPS_BATTERY } from '../art/rack-left.js';
import { POWDER } from './server-things.js';

// Emergencies that are played (src/staging/acts.js says how a line is read).
// Each from its German text, the opening, the answers and the `fail`. Six
// of the 38 have no line: they happen on a screen or on the telephone.
//
// In the basement the racks stand from 536 to 712, 26 wide and 30 apart;
// Müller at `rackFront` (640) has the one at 656 before him.

const HOT = roomLight('255,110,40', 0.2);
const WORRY = [['wait', 1.2], ['emote', 'sweat', 2.2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.8], ['pose', 'idle'], ['wait', 2.5], ['again']];
const TINKER = [['pose', 'tinker'], ['wait', 4], ['pose', 'idle', null], ['gest', 'thumbs', 2]];

export const ACTS_BOSSFIGHTS = {
  boss_ransomware: {
    things: [thing('screen', 'ug', 656, 94, { depth: 122 })], play: { mueller: [['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'type'], ['wait', 3], ['pose', 'scratch'], ['wait', 1.5], ['again']] },
    after: {
      0: { things: [thing('screen', 'ug', 656, 94, { depth: 122, lasts: 2.2 })], play: { mueller: [['pose', 'type'], ['wait', 2.4], ['pose', 'idle'], ['wait', 1], ['pose', 'cross']] } },
      1: { things: [thing('dead', 'ug', 656, 121), thing('zap', 'ug', 668, 110, { depth: 123, lasts: 1.2 })], play: { mueller: [['go', 6], ['pose', 'push'], ['wait', 0.8], ['go', 0], ['face', 1], ['pose', 'scratch']] } }
    }
  },
  // the top of the rack is on fire, and the smoke has not reached the detector
  boss_fire: {
    things: [thing('fire', 'ug', 655, 88, { w: 28, h: 26, depth: 124 }), HOT],
    view: { x: 648 },
    play: { mueller: [['emote', '!', 2], ['go', -16], ['face', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['go', -26], ['face', 1], ['wait', 0.8], ['go', -16], ['face', 1], ['wait', 1], ['again']] },
    after: {
      0: EVACUATED,
      1: {
        things: [thing('fire', 'ug', 655, 88, { w: 28, h: 20, depth: 124, lasts: 2.4 }), thing('cloud', 'ug', 668, 96, { late: 0.8, lasts: 6, r: 30, depth: 700 })],
        play: { mueller: [['pose', 'push', 'extinguisher'], ['go', 2], ['face', 1], ['wait', 3.4], ['pose', 'idle', null], ['wait', 0.4], ['emote', 'sweat', 2], ['go', -18], ['face', 1]] }
      },
      fail: { things: [thing('sprinkler', 'ug', 530, 130, { w: 230, depth: 800 }), thing('puddle', 'ug', 640, 138, { w: 190, grows: 9, depth: 100 }), thing('dead', 'ug', 536, 121, { n: 6 })], play: { mueller: [['pose', 'shrug'], ['wait', 2.5], ['pose', 'shiver']] } }
    }
  },
  boss_ddos: {
    play: { mueller: [['pose', 'type'], ['wait', 3], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'type'], ['wait', 2], ['emote', 'sweat', 2], ['again']] },
    after: { 0: toRouter(['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 1], ['gest', 'shrug', 2]) }
  },
  // forty degrees, and silence where the cooling should be
  boss_heat: {
    things: [HOT], play: { mueller: [['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 2.4], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: {
      0: { view: { x: 730, z: 1.8 }, things: [thing('shards', 'ug', 742, 84, { late: 0.6, depth: 124 }), thing('wind', 'ug', 650, 132, { w: 130, late: 1.2, paper: 0, depth: 800 })], play: { mueller: [['pose', 'kick'], ['wait', 1], ['pose', 'idle'], ['wait', 0.6], ['gest', 'cheer', 2]] } },
      1: { view: { x: 670, z: 1.4 }, things: [thing('dead', 'ug', 536, 121, { n: 6 })], play: { mueller: [['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['face', -1], ['wait', 1.4], ['face', 1], ['wait', 1], ['pose', 'cross']] } },
      fail: { view: { x: 670, z: 1.4 }, things: [thing('dead', 'ug', 536, 121, { n: 6 }), thing('smoulder', 'ug', 610, 66, { much: 0.5, depth: 122 }), thing('smoulder', 'ug', 670, 66, { much: 0.5, depth: 122 }), ...alarmAt(700)], play: { mueller: [['emote', '!', 2], ['go', -20], ['pose', 'scratch']] } }
    }
  },
  // Kevin stands very straight and says nothing
  boss_db_purge: {
    silent: true, play: { kevin: [['stand'], ['pose', 'idle'], ['wait', 1.4], ['emote', 'sweat', 3], ['wait', 6], ['again']], mueller: [['wait', 1.4], ['emote', '!', 2], ['wait', 1], ['go', 4], ['pose', 'point'], ['say', 1.6], ['pose', 'idle'], ['wait', 3], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['wait', 4]] },
    after: {
      0: { play: { mueller: [['pose', 'tinker'], ['wait', 3.4], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { play: { mueller: [['pose', 'type'], ['wait', 3.4], ['pose', 'cheer'], ['wait', 1.8], ['pose', 'cross']] } },
      2: { blackout: true, things: [thing('zap', 'og2', 622, 120, { depth: 140, lasts: 2 })], shake: 0, play: { mueller: [['go', 8], ['pose', 'push'], ['wait', 1], ['go', -4], ['face', 1], ['pose', 'idle']] } }
    }
  },
  // he films himself between the racks, and his hand is on the main switch
  boss_tiktok: {
    extras: { influencer: onUg('influencer', 676, 130, { dir: -1, pose: 'selfie', prop: 'phone', talks: true, speed: 60 }) },
    play: { influencer: [['say', 2.6], ['pose', 'reach'], ['wait', 1.4], ['pose', 'selfie', 'phone'], ['say', 2], ['gest', 'cheer', 1.4], ['wait', 1.4], ['again']], mueller: [['emote', '!', 2], ['wait', 1.2], ['go', 8], ['pose', 'point'], ['say', 1.6], ['pose', 'idle'], ['wait', 4], ['again']] },
    after: {
      0: { extras: { guard: onUg('security', 560, 130, { dir: 1, speed: 44 }) }, play: { mueller: [['go', 14], ['pose', 'push', 'ties'], ['wait', 1.4], ['go', -6], ['face', 1], ['pose', 'cross', null]], influencer: [['wait', 0.8], ['pose', 'shiver', null], ['emote', 'anger', 3], ['wait', 3], ['say', 2], ['wait', 2], ['again']], guard: [['wait', 1.4], ['go', 48], ['face', 1], ['pose', 'cross']] } },
      1: { things: [thing('cloud', 'ug', 682, 126, { late: 0.4, lasts: 7, r: 34, depth: 700 }), { ...POWDER, late: 0.8 }], play: { mueller: [['pose', 'push', 'extinguisher'], ['wait', 3], ['pose', 'idle', null], ['gest', 'cheer', 2]], influencer: [['pose', 'idle', null], ['emote', '!', 1.4], ['wait', 1.6], ...runTo(870, 134, 80)] } },
      2: { things: [thing('shards', 'ug', 690, 108, { late: 0.5, lasts: 8, depth: 140 })], play: { mueller: [['speed', 90], ['go', 22], ['pose', 'push'], ['wait', 0.7], ['pose', 'cross'], ['emote', 'anger', 3]], influencer: [['wait', 0.3], ['pose', 'shrug', null], ['go', 22], ['face', -1], ['emote', 'sad', 4], ['wait', 1.4], ['pose', 'yell'], ['say', 2], ['wait', 1.6], ['pose', 'cross']] } },
      fail: { things: [thing('dead', 'ug', 536, 121, { n: 6, late: 1 })], play: { influencer: [['pose', 'reach', null], ['wait', 1], ['face', -1], ['pose', 'selfie', 'phone'], ['say', 3], ['gest', 'cheer', 2]], mueller: [['wait', 1.4], ['pose', 'scratch'], ['wait', 2], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } }
    }
  },
  // it has blown up like a balloon, and hisses
  boss_ups_battery: {
    view: { x: 652, z: 2, y: 110 }, things: [thing('battery', 'ug', UPS_BATTERY.x, UPS_BATTERY.y)], play: { mueller: [['go', -16], ['face', 1], ['emote', 'sweat', 2.4], ['wait', 2], ['go', 0], ['face', 1], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 1], ['again']] },
    after: {
      // through the shut window with it, and it goes off on the car park
      0: {
        things: [thing('shards', 'eg', 606, 70, { depth: 900 }), thing('cloud', 'eg', 606, 158, { late: 1.2, lasts: 6, r: 44, cols: ['#f2802b', '#5c6474', '#8a8f99', '#ffd75a'], depth: 700 }), thing('cloud', 'eg', 596, 150, { late: 1.8, lasts: 7, r: 54, cols: ['#5c6474', '#8a8f99'], depth: 699 }), thing('glow', 'eg', 520, 18, { w: 380, h: 172, col: '255,150,60', a: 0.3, late: 1.2, lasts: 2.2, steady: true, depth: 800 })],
        extras: { passer: onEg('clerk1', 552, 150, { dir: 1, speed: 60 }) }, play: { mueller: [['pose', 'cheer'], ['wait', 1], ['pose', 'cross']], passer: [['wait', 1.2], ['emote', '!', 2], ['go', -24], ['face', 1], ['pose', 'scratch']] },
        shots: [{ floor: 'eg', x: 596, y: 114, z: 1.6, at: 0.7, secs: 6 }]
      },
      1: { things: [thing('battery', 'ug', UPS_BATTERY.x, UPS_BATTERY.y, { taped: true, late: 2.4 }), thing('battery', 'ug', UPS_BATTERY.x, UPS_BATTERY.y, { lasts: 2.4 })], play: { mueller: [['face', 1], ['pose', 'push', 'tape'], ['wait', 2.6], ['pose', 'idle', null], ['wait', 0.6], ['go', -8], ['face', 1], ['pose', 'cross']] } },
      fail: { things: [thing('battery', 'ug', UPS_BATTERY.x, UPS_BATTERY.y), thing('puddle', 'ug', 668, 138, { w: 110, grows: 7, col: '200,210,70', depth: 101 }), thing('smoulder', 'ug', 684, 134, { much: 0.6 })], play: { mueller: [['emote', '!', 2], ['go', -26], ['face', 1], ['pose', 'scratch']] } }
    }
  },
  // the fire doors shut, and the room loses its air
  boss_skynet_lock: {
    view: { x: 598, z: 1.5 }, things: [...alarmAt(560), thing('steam', 'ug', 600, 50, { dir: 1, much: 0.3, depth: 800 }), thing('steam', 'ug', 690, 50, { dir: -1, much: 0.3, depth: 800 })],
    play: { mueller: [['emote', '!', 2], ['speed', 50], ['to', 556, 127], ['face', -1], ['pose', 'push'], ['wait', 1.6], ['pose', 'yell'], ['say', 1.6], ['pose', 'push'], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [thing('shards', 'ug', DOOR_PANE.x, DOOR_PANE.y, { late: 1, depth: 140 })], play: { mueller: [['to', 556, 127], ['face', -1], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 0.6], ['to', 512, 128], ['gest', 'cheer', 2.4]] } },
      1: { things: [thing('shards', 'ug', DOOR_PANE.x, DOOR_PANE.y, { late: 0.8, depth: 140 })], play: { mueller: [['to', 560, 127], ['speed', 90], ['to', 546, 127], ['wear', 'armCut'], ['emote', 'anger', 3], ['wait', 0.8], ['speed', 26], ['to', 512, 128], ['pose', 'cross']] } },
      2: { play: { mueller: [['to', 556, 127], ['face', -1], ['pose', 'tinker'], ['wait', 3], ['pose', 'idle', null], ['to', 512, 128], ['gest', 'cheer', 2.4]] } }
    }
  },
  // the machine shakes on its counter and blows steam
  boss_coffee_crisis: {
    shake: 0.8, view: { x: 122, z: 2, y: 108 }, things: [thing('steam', 'og2', 112, 92, { dir: 1, much: 0.7, depth: 130 }), thing('steam', 'og2', 108, 88, { dir: -1, much: 0.4, depth: 130 })],
    play: { mueller: [['emote', '!', 1.8], ['go', 18], ['face', -1], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['go', 6], ['face', -1], ['pose', 'reach'], ['wait', 0.7], ['pose', 'idle'], ['again']] },
    after: {
      0: { shake: 0, things: [thing('steam', 'og2', 112, 86, { dir: 1, much: 1, lasts: 2.5, depth: 130 })], extras: { fan1: onIt('clerk1', 206, 134, { dir: -1, speed: 40 }), fan2: onIt('clerk2', 226, 138, { dir: -1, speed: 40 }) }, play: { mueller: [['go', 4], ['face', -1], ['pose', 'reach'], ['wait', 2.6], ['face', 1], ['pose', 'cheer'], ['wait', 2.4], ['pose', 'cross']], fan1: [['wait', 1.6], ['go', -24], ['pose', 'cheer'], ['wait', 3], ['pose', 'idle']], fan2: [['wait', 1.4], ['go', -22], ['pose', 'cheer'], ['wait', 4], ['gest', 'thumbs', 2]] } },
      1: { shake: 0, things: [thing('steam', 'og2', 112, 92, { dir: 1, much: 0.3, lasts: 4, depth: 130 })], play: { mueller: [['pose', 'push'], ['wait', 0.7], ...runTo(288, 126, 70)] }, extras: { late1: onIt('clerk2', 176, 140, { dir: -1, speed: 34 }) } },
      fail: { shake: 1.2, things: [thing('cloud', 'og2', 112, 108, { r: 60, lasts: 8, cols: ['#4a3020', '#6b4a2f', '#8a6a4a'], depth: 800 }), thing('puddle', 'og2', 126, 134, { w: 120, grows: 4, col: '90,55,30', depth: 100 })], play: { mueller: [['go', 24], ['face', -1], ['pose', 'shrug']] } }
    }
  },
  // hundreds of black pages, and smoke out of the tray
  boss_printer_rage: {
    shake: 0.3, view: { x: 428, z: 1.8 }, things: [thing('sheets', 'og2', 426, 100, { black: true, dir: 1, floorY: 132, depth: 126 }), thing('smoulder', 'og2', 412, 78, { much: 0.4, depth: 125 })],
    play: { mueller: [['go', -10], ['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.8], ['pose', 'kick'], ['wait', 0.6], ['pose', 'idle'], ['wait', 1.6], ['again']] },
    after: {
      0: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 132, depth: 126 })], play: { mueller: [['go', -14], ['face', 1], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1], ['emote', 'sweat', 2]] } },
      1: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 132, depth: 126 }), thing('zap', 'og2', 414, 92, { lasts: 0.8, depth: 127 })], play: { mueller: [['go', -8], ['face', 1], ['pose', 'kick', 'hammer'], ['wait', 1.2], ['pose', 'idle', null], ['wait', 1.2], ['gest', 'cheer', 2]] } },
      2: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 132, depth: 126 }), thing('cloud', 'og2', 412, 104, { r: 14, lasts: 3, late: 0.8, cols: ['#23262d', '#4a4f5a'], depth: 700 })], play: { mueller: [['go', -6], ['face', 1], ['pose', 'push'], ['wait', 1.4], ['wear', 'ink'], ['emote', 'anger', 3], ['go', -16], ['face', 1], ['pose', 'shiver']] } },
      3: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, floorY: 132, lasts: 4, depth: 126 }), thing('sheets', 'og2', 426, 100, { black: true, stopped: true, late: 4, floorY: 132, depth: 126 })], play: { mueller: [['gest', 'show', 1.4, 'headphones'], ['wait', 1.6], ['pose', 'push'], ['wait', 2.6], ['pose', 'show', 'paper'], ['wait', 2], ['pose', 'idle', null]] } },
      fail: { shake: 0.8, things: [thing('cloud', 'og2', 412, 104, { r: 40, lasts: 6, cols: ['#23262d', '#4a4f5a', '#f2802b'], depth: 700 }), thing('sprinkler', 'og2', 310, 132, { w: 180, late: 1.2, depth: 800 }), thing('puddle', 'og2', 410, 138, { w: 150, grows: 8, late: 1.6, depth: 100 })], play: { mueller: [['go', -24], ['face', 1], ['pose', 'shiver']] } }
    }
  },
  // the inspector is on his way along the corridor; the cables hang like creepers
  boss_cable_mess: {
    view: { x: 612, z: 1.6, y: 102 }, things: [thing('lianas', 'ug', 566, 120, { w: 150, depth: 500 })], extras: { inspector: onUg('auditor', 440, 130, { dir: 1, prop: 'clipboard', speed: 17 }) },
    play: { inspector: [['go', 70], ['wait', 1.6], ['pose', 'look'], ['wait', 2.4], ['pose', 'idle']], mueller: [['emote', '!', 1.8], ['pose', 'reach'], ['wait', 1.4], ['go', -34], ['pose', 'reach'], ['wait', 1.2], ['go', 18], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['emote', 'sweat', 2], ['again']] },
    after: {
      0: { things: [thing('lianas', 'ug', 566, 120, { w: 150, lasts: 2, depth: 500 })], play: { mueller: [['speed', 70], ['go', -30], ['pose', 'reach', 'ties'], ['wait', 0.7], ['go', 20], ['pose', 'reach', 'ties'], ['wait', 0.7], ['go', 0], ['pose', 'idle', null], ['face', -1], ['wait', 2], ['gest', 'shrug', 1.6]], inspector: [['wait', 1.6], ['to', 592, 130], ['face', 1], ['pose', 'look'], ['wait', 2], ['pose', 'thumbs'], ['say', 2], ['pose', 'idle']] } },
      1: { things: [], play: { mueller: [['go', 12], ['face', 1], ['pose', 'push'], ['wait', 2], ['face', -1], ['pose', 'lean'], ['emote', 'note', 2.6]], inspector: [['wait', 1.6], ['to', 592, 130], ['emote', '?', 2.4], ['wait', 2.4], ['face', -1], ['wait', 0.6], ['to', 470, 130]] } },
      2: { things: alarmAt(600), play: { mueller: [['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['face', -1], ['wait', 1], ['emote', 'note', 2.6]], inspector: [['emote', '!', 1.6], ['wait', 0.8], ['speed', 60], ['to', 380, 130], ['hide']] } }
    }
  },
  // hot water straight across the kitchen, at the power strip
  boss_water_leak: {
    view: { x: 112, z: 1.8 }, things: [thing('jet', 'og2', 70, 96, { to: 158, fall: 16, depth: 123 }), thing('zap', 'og2', 158, 112, { depth: 124 }), thing('puddle', 'og2', 120, 133, { w: 130, grows: 14, depth: 100 })],
    play: { mueller: [['emote', '!', 2], ['go', -8], ['pose', 'shiver'], ['wait', 1.4], ['pose', 'reach'], ['wait', 1], ['go', 6, 4], ['face', 1], ['pose', 'point'], ['wait', 1.2], ['pose', 'idle'], ['again']] },
    after: {
      0: { things: [thing('drip', 'og2', 78, 130, { top: 98, every: 0.7, depth: 123 }), thing('puddle', 'og2', 120, 133, { w: 130, depth: 100 })], play: { mueller: [['go', 8], ['face', 1], ['pose', 'push'], ['wait', 4], ['emote', 'anger', 3], ['wait', 5], ['again']] } },
      1: { things: [thing('jet', 'og2', 70, 96, { to: 112, fall: 22, depth: 123 }), thing('bucket', 'og2', 106, 130, { full: true }), thing('puddle', 'og2', 118, 134, { w: 160, grows: 5, depth: 100 }), thing('zap', 'og2', 158, 112, { late: 2.4, lasts: 2, depth: 124 })], play: { mueller: [['go', 26, 4], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 1.2], ['emote', '!', 2], ['go', 4], ['face', 1], ['pose', 'scratch']] } },
      2: { things: [thing('jet', 'og2', 70, 96, { to: 110, fall: 22, lasts: 2, depth: 123 }), thing('drip', 'og2', 71, 104, { top: 98, every: 2.2, late: 2, depth: 123 }), thing('puddle', 'og2', 120, 133, { w: 130, depth: 100 })], play: { mueller: [['go', 8], ['face', 1], ['pose', 'push', 'tape'], ['wait', 2.4], ['pose', 'idle', null], ['wait', 0.6], ['gest', 'thumbs', 2]] } },
      fail: { blackout: true, things: [thing('zap', 'og2', 158, 112, { depth: 124, lasts: 3 }), thing('puddle', 'og2', 120, 133, { w: 160, depth: 100 })], play: { mueller: [['pose', 'shrug'], ['wait', 2], ['pose', 'scratch']] } }
    }
  },
  // the picture turns purple, then black, and the boss looks at him alone
  boss_vga_fail: {
    view: { x: 596, z: 1.9 }, things: [thing('glow', 'og4', 556, 50, { w: 90, h: 60, col: '150,60,220', a: 0.4, lasts: 6, depth: 100 }), thing('glow', 'og4', 556, 50, { w: 90, h: 60, col: '0,0,0', a: 0.6, steady: true, late: 6, depth: 100 })],
    play: { wichtig: [['gest', 'show', 2.4], ['say', 3.4], ['gest', 'point', 1.6], ['say', 3], ['wait', 1.4], ['again']], mueller: [['wait', 2], ['emote', 'sweat', 2.4], ['wait', 3], ['go', -6], ['wait', 1], ['go', 0], ['wait', 1], ['again']] },
    after: {
      0: { things: [thing('glow', 'og4', 556, 50, { w: 90, h: 60, col: '150,60,220', a: 0.45, depth: 100 })], play: { mueller: [['pose', 'reach', 'cable'], ['wait', 5], ['pose', 'shrug', null]] } },
      1: { things: [thing('glow', 'og4', 556, 50, { w: 90, h: 60, col: '0,0,0', a: 0.6, steady: true, lasts: 2.6, depth: 100 })], play: { mueller: [['pose', 'tinker'], ['wait', 2.8], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      2: { things: [], play: { mueller: [['pose', 'reach', 'cable'], ['wait', 6], ['emote', 'sweat', 2], ['again']] } }
    }
  },
  boss_audit: {
    extras: { inspector: onUg('auditor', 616, 132, { dir: 1, prop: 'clipboard', talks: true }) }, play: { inspector: [['say', 2], ['pose', 'look'], ['wait', 2.4], ['pose', 'idle'], ['gest', 'point', 1.6], ['say', 1.6]], mueller: [['face', -1], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['face', 1], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['face', -1], ['gest', 'shrug', 1.8]] },
    after: {
      0: { play: { mueller: [['face', -1], ['gest', 'show', 2, 'manual'], ['wait', 2.6], ['pose', 'cross']], inspector: [['wait', 1], ['pose', 'look', 'manual'], ['wait', 3.4], ['gest', 'thumbs', 1.6], ['say', 2], ['pose', 'idle', 'clipboard']] } },
      1: { play: { mueller: [['gest', 'show', 1.6, 'mug'], ['say', 1.6], ['to', 560, 130]], inspector: [['wait', 1.8], ['face', -1], ['to', 534, 130]] } },
      2: { things: alarmAt(600), play: { mueller: [['pose', 'push'], ['wait', 0.7], ['pose', 'idle'], ['face', -1], ['emote', 'note', 2.4]], inspector: [['emote', '!', 2], ['wait', 1], ...runTo(420, 130)] } },
      fail: { silent: true, play: { inspector: [['pose', 'write', 'clipboard'], ['wait', 12], ['again']], mueller: [['pose', 'idle'], ['wait', 2], ['emote', 'sweat', 3], ['wait', 3], ['again']] } }
    }
  },
  // a finger-wide crack, a Persian carpet, and the carp
  boss_flood: {
    view: { x: 694, z: 1.9 }, things: [thing('jet', 'og5', 690, 92, { to: 716, fall: 36, depth: 123 }), thing('puddle', 'og5', 706, 138, { w: 130, grows: 14, depth: 100 })],
    play: { wichtig: [['pose', 'yell'], ['say', 2.6], ['wait', 1.4], ['pose', 'point'], ['say', 1.8], ['wait', 1], ['again']], mueller: [['emote', '!', 2], ['pose', 'push'], ['wait', 2], ['pose', 'scratch'], ['wait', 1.2], ['again']] },
    after: {
      0: { things: [thing('puddle', 'og5', 706, 138, { w: 190, grows: 8, depth: 100 })], play: { mueller: [['go', 12, 8], ['pose', 'wash'], ['wait', 4], ['pose', 'shrug']] } },
      1: { things: [thing('jet', 'og5', 690, 92, { to: 716, fall: 36, depth: 123 }), thing('puddle', 'og5', 700, 138, { w: 260, grows: 8, depth: 100 }), thing('koi', 'og5', 700, 146, { lasts: 4 }), thing('bucket', 'og5', 712, 148, { full: true, late: 1 })], play: { mueller: [['go', 14, 10], ['pose', 'wash', 'bag'], ['wait', 3.4], ['pose', 'cheer', null], ['wait', 2], ['pose', 'idle']], wichtig: [['pose', 'cheer'], ['wait', 3], ['pose', 'idle'], ['gest', 'thumbs', 2]] } },
      2: { things: [thing('jet', 'og5', 690, 92, { to: 716, fall: 36, lasts: 1.6, depth: 123 }), thing('puddle', 'og5', 706, 138, { w: 130, depth: 100 })], play: { mueller: [['face', 1], ['pose', 'push', 'tape'], ['wait', 2.4], ['pose', 'idle', null], ['face', -1], ['wait', 1.6], ['emote', 'sweat', 2]], wichtig: [['wait', 2.4], ['speed', 46], ['go', 9], ['pose', 'push'], ['emote', 'heart', 3], ['wait', 2.4], ['go', 0], ['pose', 'idle']] } },
      fail: { things: [thing('puddle', 'og5', 706, 138, { w: 280, grows: 3, depth: 100 }), thing('zap', 'og5', 730, 128, { lasts: 3 }), thing('koi', 'og5', 690, 148)], play: { wichtig: [['pose', 'yell'], ['say', 5], ['pose', 'cross']], mueller: [['pose', 'shrug'], ['wait', 3], ['pose', 'idle']] } }
    }
  },
  // the boss is heard long before he is seen
  boss_ransomware_2: {
    people: { wichtig: { floor: 'og2', x: 528, y: 130, dir: 1 } },
    play: { wichtig: [['speed', 24], ['wait', 4], ['to', 656, 134], ['face', 1], ['pose', 'yell'], ['say', 2.6], ['pose', 'cross'], ['wait', 3], ['pose', 'yell'], ['say', 2], ['pose', 'cross']], mueller: [['pose', 'idle'], ['emote', '!', 2], ['wait', 2], ['pose', 'type'], ['wait', 2], ['face', -1], ['wait', 0.8], ['face', 1], ['pose', 'type']] },
    after: { 2: toRouter(['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['gest', 'shrug', 2]) }
  },
  // rusty water down the wall, and it gathers above the core switch
  boss_water_leak_1: {
    view: { x: 654, z: 1.9 }, things: [thing('drip', 'ug', 664, 92, { every: 0.6, col: '#b07a4a', depth: 124 }), thing('drip', 'ug', 676, 72, { every: 0.9, col: '#b07a4a', depth: 124 }), thing('puddle', 'ug', 670, 136, { w: 50, grows: 12, col: '150,95,50', depth: 100 })],
    play: { mueller: WORRY },
    after: {
      0: { things: [thing('drip', 'ug', 664, 118, { every: 0.6, col: '#b07a4a', depth: 124 }), thing('bucket', 'ug', LEAK_BUCKET.x, LEAK_BUCKET.y, { full: true, late: 2 })], play: { mueller: [['go', -40], ['wait', 0.4], ['pose', 'push'], ['go', 6], ['wait', 0.6], ['pose', 'idle'], ['go', 0], ['face', 1], ['gest', 'thumbs', 2]] } },
      1: { people: { egon: { floor: 'ug', x: 470, y: 130, dir: 1 } }, things: [thing('drip', 'ug', 664, 92, { every: 0.4, col: '#b07a4a', depth: 124 }), thing('zap', 'ug', 668, 100, { depth: 123, lasts: 5 }), thing('dead', 'ug', LEAK_DEAD.x, 121, { n: 2, late: 3 })], play: { mueller: [['pose', 'yell'], ['say', 1.6], ['pose', 'scratch'], ['wait', 3], ['pose', 'shrug']], egon: [['wait', 1.6], ['to', 612, 130], ['face', 1], ['pose', 'reach'], ['wait', 2], ['pose', 'idle'], ['gest', 'shrug', 2]] } },
      2: { things: [thing('drip', 'ug', 664, 92, { every: 0.4, col: '#b07a4a', lasts: 2.4, depth: 124 }), thing('puddle', 'ug', 670, 136, { w: 60, col: '150,95,50', depth: 100 })], play: { mueller: [['go', 14], ['pose', 'reach', 'tape'], ['wait', 2.8], ['pose', 'shiver', null], ['wait', 2], ['gest', 'thumbs', 2]] } },
      3: { things: [thing('drip', 'ug', 664, 92, { every: 0.5, col: '#b07a4a', depth: 124 }), thing('dead', 'ug', LEAK_DEAD.x, 121, { late: 4 })], play: { mueller: [['go', 10], ['face', 1], ['pose', 'reach', 'cable'], ['wait', 2], ['go', 40], ['face', 1], ['pose', 'reach', 'cable'], ['wait', 2], ['pose', 'cross', null]] } },
      fail: { things: [thing('zap', 'ug', 668, 100, { depth: 123, lasts: 2 }), thing('dead', 'ug', 536, 121, { n: 6, late: 1.2 })], play: { mueller: [['wait', 1.2], ['pose', 'scratch']] } }
    }
  },
  boss_rogue_ai_1: { after: { 1: toRouter(['pose', 'push', 'cable'], ['wait', 1], ['pose', 'show', 'cable'], ['wait', 2], ['pose', 'idle', null]) } },
  // three men in suits, and one has his clipboard out already
  boss_audit_surprise_1: {
    extras: { suit1: onUg('auditor', 614, 132, { dir: 1, prop: 'clipboard', talks: true }), suit2: onUg('clerk1', 598, 128, { dir: 1, talks: true }), suit3: onUg('cfo', 582, 133, { dir: 1, talks: true }) },
    play: { suit2: [['wait', 3], ['face', -1], ['pose', 'inspect'], ['wait', 2.6], ['pose', 'idle'], ['face', 1]], suit3: [['wait', 1], ['pose', 'cross'], ['wait', 6], ['pose', 'idle']], mueller: [['face', -1], ['emote', 'sweat', 2.4]] },
    after: {
      0: { play: { mueller: [['face', -1], ['gest', 'show', 2.4, 'manual'], ['wait', 2.6], ['pose', 'cross']], suit1: [['wait', 1], ['pose', 'look', 'manual'], ['emote', '?', 2.4], ['wait', 3], ['pose', 'idle', 'clipboard']], suit2: [['wait', 1.4], ['emote', '?', 2.4]], suit3: [['wait', 1.8], ['emote', '...', 2.4]] } },
      1: { things: alarmAt(600), play: { mueller: [['pose', 'push'], ['wait', 0.7], ['pose', 'idle'], ['face', -1], ['emote', 'note', 3]], suit1: [['emote', '!', 1.4], ['wait', 0.8], ...runTo(420, 132)], suit2: [['wait', 0.6], ...runTo(410, 128)], suit3: [['wait', 0.4], ...runTo(400, 133)] } },
      2: { play: { mueller: [['gest', 'shrug', 2.4], ['say', 2], ['emote', 'sweat', 2.4]], suit1: [['wait', 2], ['pose', 'write', 'clipboard'], ['wait', 8]], suit2: [['wait', 2.4], ['pose', 'cross']], suit3: [['wait', 2.8], ['gest', 'point', 1.6]] } }
    }
  },
  // every door in the house is shut, and the first want to go home
  boss_lockdown_1: {
    extras: { stuck1: onIt('clerk1', 466, 124, { dir: 1, speed: 34 }), stuck2: onIt('clerk2', 486, 130, { dir: -1 }), stuck3: onIt('hrclerk', 410, 134, { dir: 1 }) },
    play: { stuck1: [['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['wait', 0.6], ['pose', 'kick'], ['wait', 0.7], ['pose', 'idle'], ['face', 1], ['wait', 1.4], ['face', 1], ['again']], stuck2: [['pose', 'cross'], ['wait', 3], ['gest', 'shrug', 1.6], ['say', 1.6], ['wait', 2], ['again']], stuck3: [['wait', 1.4], ['go', 12], ['pose', 'chat', 'phone'], ['wait', 5], ['pose', 'idle', null], ['go', 0], ['face', 1], ['say', 1.6], ['again']] },
    after: {
      0: { play: { mueller: [['to', 448, 126], ['face', 1], ['pose', 'type', 'laptop'], ['wait', 3], ['pose', 'cheer', null], ['wait', 1.6], ['pose', 'idle']], stuck1: [['pose', 'idle'], ['wait', 4], ['pose', 'cheer'], ['wait', 1.4], ...runTo(473, 115, 34)], stuck2: [['wait', 4.4], ['gest', 'thumbs', 2]], stuck3: [['pose', 'idle', null], ['wait', 4], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']] } },
      1: { play: { mueller: [['pose', 'cross'], ['wait', 3], ['go', 14], ['wait', 1], ['go', -10], ['again']], stuck1: [['face', 1], ['pose', 'yell'], ['say', 2], ['pose', 'cross'], ['wait', 2], ['again']], stuck2: [['face', -1], ['pose', 'point'], ['say', 2], ['pose', 'cross'], ['wait', 1.4], ['again']], stuck3: [['pose', 'yell', null], ['say', 1.6], ['pose', 'cross'], ['wait', 3], ['again']] } },
      2: { people: { egon: { floor: 'og2', x: 345, y: 120, dir: 1 } }, play: { egon: [['go', 106, 5], ['pose', 'show', 'key'], ['wait', 1], ['pose', 'push', 'key'], ['wait', 1.6], ['pose', 'idle', null], ['face', -1], ['pose', 'thumbs']], mueller: [['go', -26, 2], ['face', 1], ['wait', 4], ['gest', 'cheer', 2]], stuck1: [['pose', 'idle'], ['wait', 1], ['go', 10], ['face', -1], ['wait', 5], ['pose', 'cheer']], stuck2: [['wait', 6.4], ['pose', 'cheer'], ['emote', 'heart', 3]], stuck3: [['pose', 'idle', null], ['wait', 6.4], ['pose', 'cheer']] } }
    }
  },
  boss_ac_failure_1: {
    things: [HOT, thing('smoulder', 'ug', 690, 68, { much: 0.2, depth: 122 })], play: { mueller: WORRY },
    after: {
      0: { things: [thing('wind', 'ug', 500, 132, { w: 240, dir: 1, paper: 0, depth: 800 })], play: { mueller: [['speed', 60], ['to', 556, 127], ['face', -1], ['pose', 'push'], ['wait', 1], ['face', 1], ['pose', 'cross']] }, shots: [{ floor: 'ug', x: 600, y: 114, z: 1.5, at: 1.8 }] },
      1: { things: [thing('cloud', 'ug', 752, 112, { late: 0.6, lasts: 7, r: 36, cols: ['#eaf6ff', '#cfe6f5'], depth: 700 }), thing('frost', 'ug', 700, 132, { w: 100, late: 3 })], play: { mueller: [['face', 1], ['pose', 'push', 'extinguisher'], ['wait', 4], ['pose', 'shiver', null], ['wait', 2], ['gest', 'thumbs', 2]] } },
      2: { view: { x: 650, z: 1.5 }, things: [thing('dead', 'ug', 566, 121, { n: 3, step: 60 })], play: { mueller: [['to', 690, 127], ['pose', 'reach'], ['wait', 0.8], ['to', 640, 127], ['pose', 'reach'], ['wait', 0.8], ['to', 582, 127], ['pose', 'reach'], ['wait', 0.8], ['pose', 'idle'], ['face', 1], ['pose', 'cross']] } }
    }
  },
  boss_ddos_1: {
    play: { mueller: [['emote', '!', 2], ['pose', 'type'], ['wait', 4], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: { 0: { play: { mueller: [['gest', 'show', 1.6, 'ball'], ['wait', 1.8], ['pose', 'type'], ['wait', 4], ['pose', 'lean']] } }, 1: { play: { mueller: [['pose', 'type'], ['wait', 2], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['emote', 'sweat', 2.4]] } }, 2: { play: { mueller: [['pose', 'drink', 'tea'], ['wait', 2.4], ['pose', 'lean', null], ['wait', 4], ['again']] } } }
  },
  // Frau Elster is on her way already, one hears it in the corridor
  boss_db_corruption_1: {
    people: { elster: { floor: 'og2', x: 530, y: 130, dir: 1, prop: 'folder' } }, play: { elster: [['speed', 25], ['wait', 4], ['to', 660, 134], ['face', 1], ['pose', 'cross'], ['say', 2.4], ['wait', 2], ['gest', 'point', 1.6], ['say', 2], ['wait', 3]], mueller: [['emote', '!', 2], ['wait', 3], ['pose', 'type'], ['wait', 3], ['pose', 'idle'], ['emote', 'sweat', 2], ['wait', 1.6], ['pose', 'type']] },
    after: { 0: { play: { mueller: [['gest', 'shrug', 2.4], ['say', 2], ['wait', 2.6], ['pose', 'type']] } }, 1: { play: { mueller: [['pose', 'drink', 'can'], ['wait', 2], ['pose', 'type', null]] } } }
  },
  // two officers at reception, in no hurry
  boss_crypto_police_1: {
    extras: { police1: onEg('officer', 452, 150, { dir: -1, prop: 'clipboard', talks: true }), police2: onEg('officer', 474, 147, { dir: -1 }) },
    play: { police2: [['pose', 'cross'], ['wait', 5], ['face', 1], ['wait', 2], ['face', -1], ['again']] },
    after: {
      0: { people: { kevin: { floor: 'eg', x: 356, y: 128, dir: 1 } }, play: { kevin: [['emote', 'sad', 6], ['to', 462, 152], ['wait', 0.6], ['speed', 20], ['to', 540, 148], ['hide']], police1: [['wait', 4.4], ['face', 1], ['to', 560, 150], ['hide']], police2: [['wait', 4], ['to', 530, 147], ['hide']], mueller: [['gest', 'point', 2], ['wait', 3], ['pose', 'cross']] } },
      1: { play: { police1: [['pose', 'carry', 'box'], ['to', 560, 150], ['hide']], police2: [['wait', 1], ['pose', 'carry', 'box'], ['to', 560, 148], ['hide']], mueller: [['gest', 'show', 1.6, 'key'], ['wait', 2], ['pose', 'cross']] } },
      2: { play: { police1: [['wait', 2], ['pose', 'write', 'clipboard'], ['wait', 2.4], ['pose', 'idle'], ['to', 560, 150], ['hide']], police2: [['wait', 4.6], ['to', 560, 147], ['hide']], mueller: [['wait', 4], ['emote', 'note', 3]] } }
    }
  },
  boss_phishing_ceo_1: {
    play: { mueller: [['emote', '!', 2], ['pose', 'type'], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'call'], ['wait', 0.6], ['gest', 'yell', 3], ['say', 4], ['wait', 1.6], ['say', 2], ['pose', 'idle']] }, people: { wichtig: { floor: 'og5', x: 748, y: 126, dir: -1, sit: true, pose: 'call' } }, line: { floor: 'og5', x: 742, y: 126 } },
      // screaming, in circles
      1: { play: { mueller: [['stand'], ['speed', 84], ['pose', 'cheer'], ['say', 12], ['to', 770, 136], ['to', 770, 146], ['to', 660, 146], ['to', 660, 138], ['to', 770, 136], ['to', 770, 146], ['to', 660, 146], ['to', 660, 138], ['speed', 26], ['emote', 'sweat', 3], ['pose', 'scratch']] } },
      2: toRouter(['pose', 'tinker'], ['wait', 1], ['pose', 'kick', null], ['wait', 0.8], ['pose', 'cross'])
    }
  },
  // they stand before the empty machine and press all the same
  boss_coffee_shortage_1: {
    extras: { addict1: onIt('clerk1', 96, 128, { dir: 1, speed: 20 }), addict2: onIt('clerk2', 142, 130, { dir: -1, speed: 20 }), addict3: onIt('tobias', 160, 136, { dir: -1, speed: 20 }) },
    play: { addict1: [['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['wait', 0.6], ['again']], addict2: [['pose', 'shiver'], ['wait', 3.4], ['pose', 'scratch'], ['wait', 2], ['again']], addict3: [['pose', 'shiver'], ['wait', 5], ['pose', 'yell'], ['say', 1.2], ['pose', 'shiver'], ['again']], mueller: [['wait', 1.4], ['emote', 'sweat', 2.4], ['wait', 3], ['face', -1], ['wait', 1.6], ['face', 1]] },
    after: {
      0: { play: { mueller: [...runTo(292, 124, 66)], addict1: [['face', 1], ['go', 26], ['pose', 'push']], addict2: [['face', 1], ['go', 22], ['pose', 'yell'], ['say', 2], ['pose', 'push']], addict3: [['speed', 40], ['go', 40]] } },
      1: { play: { mueller: [['go', 14, 10], ['pose', 'drink', 'donut'], ['wait', 6], ['again']] } },
      2: { play: { mueller: [['pose', 'wash', 'mug'], ['wait', 3], ['face', 1], ['pose', 'show', 'mug'], ['wait', 2], ['pose', 'idle', null]], addict1: [['wait', 3.4], ['pose', 'drink', 'mug'], ['wait', 2], ['emote', '...', 3]], addict2: [['wait', 4], ['pose', 'drink', 'mug']], addict3: [['wait', 4.4], ['pose', 'drink', 'mug'], ['wait', 1], ['emote', 'heart', 3]] } }
    }
  },
  // every lamp in the same beat; somebody has put both ends of a cable in
  boss_broadcast_storm: {
    things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, depth: 122 })], play: { mueller: [['emote', '?', 2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'inspect'], ['wait', 2], ['pose', 'idle'], ['again']] },
    after: {
      0: { things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, depth: 122, lasts: 2 })], play: { mueller: [['pose', 'type'], ['wait', 2.4], ['pose', 'cross']] } },
      1: {
        things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, depth: 122, lasts: 5 })],
        extras: { att1: { look: 'clerk1', floor: 'og1', x: 549, y: 139, dir: 1, sit: true }, att2: { look: 'clerk2', floor: 'og1', x: 611, y: 139, dir: -1, sit: true }, att3: { look: 'hrclerk', floor: 'og1', x: 566, y: 126, dir: 1 }, att4: { look: 'tobias', floor: 'og1', x: 596, y: 126, dir: -1 }, runMe: { look: 'mueller', floor: 'og1', x: 508, y: 130, dir: 1, speed: 64 } },
        play: { mueller: [['hide']], runMe: [['wait', 0.8], ['to', 534, 128], ['pose', 'push', 'cable'], ['wait', 1], ['pose', 'show', 'cable'], ['wait', 2.4], ['pose', 'idle'], ['face', -1], ['speed', 26], ['to', 490, 130]], att1: [['wait', 2.4], ['face', -1], ['emote', '?', 2]], att2: [['wait', 3], ['say', 2]], att3: [['wait', 2.6], ['face', -1]], att4: [['wait', 4], ['gest', 'shrug', 2]] },
        shots: [{ floor: 'og1', x: 566, y: 112, z: 1.6, at: 0.2 }]
      },
      2: { things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, depth: 122, lasts: 1.4 })], play: { mueller: [['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['wait', 1], ['pose', 'cross']] } }
    }
  },
  boss_recall: { after: { 0: { view: { x: 620, z: 1.6 }, things: [thing('dead', 'ug', 566, 121, { n: 4, late: 2 })], play: { mueller: [['pose', 'reach'], ['wait', 1.2], ['go', -30], ['pose', 'reach'], ['wait', 1.2], ['go', -60], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['face', 1], ['pose', 'cross']] } }, 1: { things: [thing('dead', 'ug', 656, 121, { late: 8 })], play: { mueller: [['go', -60], ['face', 1], ...TINKER.slice(0, 2), ['pose', 'idle', null], ['go', 0], ['face', 1], ...TINKER] } } } },
  // the yearly test, with a clipboard; it starts, and does not go back
  boss_generator_test: {
    shake: 0.5, view: { x: 364, z: 1.8 }, things: [thing('generator', 'ug', 318, 130)], play: { egon: [['pose', 'write', 'clipboard'], ['wait', 3], ['pose', 'idle'], ['face', -1], ['wait', 1.4], ['face', 1], ['gest', 'shrug', 1.6], ['wait', 2], ['again']] },
    after: {
      0: { shake: 0, things: [thing('generator', 'ug', 318, 130, { lasts: 3 }), thing('generator', 'ug', 318, 130, { off: true, late: 3 })], play: { mueller: [['face', 1], ['pose', 'tinker'], ['wait', 2], ['pose', 'reach', null], ['wait', 1], ['pose', 'idle'], ['gest', 'thumbs', 2]], egon: [['pose', 'cross'], ['wait', 4], ['pose', 'write', 'clipboard'], ['wait', 2.4], ['pose', 'idle']] } },
      1: { shake: 0, things: [thing('generator', 'ug', 318, 130, { off: true }), thing('glow', 'ug', 0, 18, { w: 900, h: 172, col: '4,6,14', a: 0.82, steady: true, late: 0.8, lasts: 5, depth: 950 })], play: { egon: [['face', -1], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['wait', 5], ['gest', 'shrug', 2]], mueller: [['wait', 6], ['emote', 'sweat', 2]] } },
      2: { shake: 0.4, things: [thing('generator', 'ug', 318, 130, { lasts: 8 }), thing('generator', 'ug', 318, 130, { off: true, late: 8 })], play: { mueller: [['pose', 'write', 'paper'], ['wait', 8], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } }
    }
  },
  // two degrees, rime on the cold aisle
  boss_frost: {
    view: { x: 712, z: 1.8 }, things: [thing('frost', 'ug', 542, 130, { w: 214 }), thing('puddle', 'ug', FROST_TRAIL.x, FROST_TRAIL.y, { w: FROST_TRAIL.w, depth: 100 }), roomLight('120,180,255', 0.16, { steady: true })],
    play: { mueller: [['pose', 'shiver'], ['wait', 3.4], ['pose', 'reach'], ['wait', 1], ['pose', 'shiver'], ['wait', 2], ['go', -10], ['go', 0], ['again']] },
    after: {
      0: { play: { mueller: [['face', 1], ['pose', 'tinker'], ['wait', 3.4], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [thing('frost', 'ug', 542, 130, { w: 214 }), thing('puddle', 'ug', FROST_TRAIL.x, FROST_TRAIL.y, { w: 50, depth: 100 }), thing('gutter', 'ug', FROST_GUTTER.x, FROST_GUTTER.y, { w: FROST_GUTTER.w, depth: 141, late: 2 }), thing('bucket', 'ug', FROST_BUCKET.x, FROST_BUCKET.y, { full: true })], play: { mueller: [['go', -20, 6], ['pose', 'wash', 'tape'], ['wait', 3], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      2: { things: [thing('puddle', 'ug', 700, 137, { w: 180, grows: 6, depth: 100 })], play: { mueller: [['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['wait', 1.4], ['emote', 'sweat', 2.4]] } },
      3: { people: { egon: { floor: 'ug', x: 640, y: 130, dir: 1 } }, play: { egon: [['wait', 0.6], ['go', 74], ['pose', 'push', 'key'], ['wait', 2], ['pose', 'idle', null], ['face', 1], ['gest', 'shrug', 2], ['say', 1.6]], mueller: [['go', 24], ['face', -1], ['pose', 'shiver'], ['wait', 5], ['pose', 'idle']] } }
    }
  },
  // twenty-two cartons across the escape route
  boss_delivery_block: {
    view: { x: 690, z: 1.7 }, things: [thing('boxes', 'ug', 662, 136, { n: 22, high: 4 })], play: { mueller: [['emote', '?', 2], ['wait', 1.6], ['go', 10], ['face', 1], ['pose', 'push'], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['go', 0], ['face', 1], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [thing('boxes', 'ug', 662, 136, { n: 22, high: 4, lasts: 2 }), thing('boxes', 'ug', TOWERS.x, TOWERS.y, { n: TOWERS.n, high: TOWERS.high, late: 2 })], play: { mueller: [['go', 8], ['pose', 'push', 'ties'], ['wait', 2.4], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [thing('boxes', 'ug', 662, 136, { n: 22, high: 4, way: [[0.8, 662], [6, 702]] })], play: { mueller: [['go', 12], ['face', 1], ['pose', 'push'], ['wait', 0.6], ['speed', 8], ['go', 48], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['emote', 'sweat', 2.4]] } },
      3: { people: { chantal: { floor: 'ug', x: 480, y: 130, dir: 1 } }, things: [thing('boxes', 'ug', 662, 136, { n: 22, high: 4 })], play: { mueller: [['pose', 'phone', 'phone'], ['say', 2], ['wait', 1], ['pose', 'idle', null], ['face', -1]], chantal: [['wait', 2.4], ['to', 612, 130], ['face', 1], ['gest', 'shrug', 2], ['say', 2], ['wait', 1], ['pose', 'push']] } }
    }
  },
  // Egon beside his small excavator, and what it has cut
  boss_excavator_1: {
    things: [thing('minidigger', 'eg', 590, 136, { dir: -1 }), thing('heap', 'eg', 636, 134, { w: 26 }), thing('fibre', 'eg', 558, 140)],
    play: { egon: [['put', 60, 2], ['face', -1], ['pose', 'look'], ['wait', 3.2], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 4], ['pose', 'scratch'], ['wait', 2.4], ['pose', 'idle'], ['wait', 4], ['gest', 'shrug', 1.8]], mueller: [['wait', 1.2], ['emote', '!', 2]] },
    after: {
      0: { extras: { mate1: onEg('clerk1', 500, 136, { dir: 1 }), mate2: onEg('clerk2', 484, 130, { dir: 1 }) }, play: { mueller: [['gest', 'cheer', 3]], mate1: [['go', 14], ['pose', 'cheer']], mate2: [['go', 12], ['pose', 'cheer']] } },
      1: { play: { mueller: [['go', 8], ['pose', 'yell'], ['say', 4], ['wait', 4], ['pose', 'cross']], egon: [['pose', 'idle'], ['face', -1], ['wait', 5], ['say', 0.8]] } }
    }
  }
};
