import { EVACUATED, alarmAt, onEg, onIt, onUg, roomLight, runTo, thing, toRouter } from './acts-kit.js';
import { CELLAR_WINDOW, DOOR_PANE } from '../art/basement-left.js';
import { FROST_BUCKET, FROST_GUTTER, FROST_TRAIL, LEAK_BUCKET, LEAK_DEAD, TOWERS, UPS_BATTERY } from '../art/rack-left.js';
import { POWDER } from './server-things.js';

// Emergencies that are played (src/staging/acts.js says how a line is read).
// Each from its German text, the opening, the answers and the `fail`. Six
// of the 38 stand in acts-rest.js: they happen on a screen or on the telephone.
//
// In the basement the racks stand from 536 to 712, 26 wide and 30 apart;
// Müller at `rackFront` (640) has the one at 656 before him.

/** The fire door of the server room, in the way through its wall. */
const fireDoor = o => thing('doorleaf', 'ug', 516, 130, { col: '#b8433a', lit: '#e0735f', depth: 138, ...o });
const onOg3 = (look, x, y, o) => ({ look, floor: 'og3', x, y, ...o });
const onOg4 = (look, x, y, o) => ({ look, floor: 'og4', x, y, ...o });
const atOg4 = (look, x, y) => ({ look, floor: 'og4', x, y, dir: -1, sit: true });
const HOT = roomLight('255,110,40', 0.2);
const WORRY = [['wait', 1.2], ['emote', 'sweat', 2.2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.8], ['pose', 'idle'], ['wait', 2.5], ['again']];
// Kevin gives up his keyboard, and looks on from behind
const ASIDE = [['speed', 40], ['to', 572, 136], ['face', 1]];
/** The burst pipe of the kitchen, and the sockets its water is aimed at. */
const BURST = o => thing('pipe', 'og2', 64, 82, { h: 22, hole: 12, depth: 107, ...o }), SOCKETS = thing('powerstrip', 'og2', 156, 119, { depth: 122 });
/** The heating pipe over the racks, and what runs down from it. */
const HEATING = o => thing('pipe', 'ug', 566, 60, { w: 124, hole: 104, depth: 98, ...o }), RUST = o => thing('runs', 'ug', 663, 66, { depth: 97, ...o });
/** The boss's tank with its crack, and what the training room looks at. */
const CRACK = o => thing('tankcrack', 'og5', 662, 104, { depth: 1, ...o }), beamed = (is, then, o) => thing('beamed', 'og4', 561, 55, { is, then, depth: 1, ...o });
const SPILL = o => thing('jet', 'og5', 692, 97, { to: 712, fall: 32, depth: 123, ...o });
// twenty-two cartons across the way out, and those who look for exactly that
const CARTONS = o => thing('boxes', 'ug', 398, 138, { n: 22, high: 5, ...o });
const INSPECTION = { checks1: onUg('auditor', 336, 128, { dir: 1, hidden: true, prop: 'clipboard', speed: 36 }), checks2: onUg('schulze', 336, 128, { dir: 1, hidden: true, speed: 36 }) };
const LECTERN = thing('lectern', 'og4', 566, 127, { depth: 125 });
const TINKER = [['pose', 'tinker'], ['wait', 4], ['pose', 'idle', null], ['gest', 'thumbs', 2]];

export const ACTS_BOSSFIGHTS = {
  boss_ransomware: {
    things: [thing('screen', 'ug', 656, 94, { depth: 122 })], play: { mueller: [['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'type'], ['wait', 3], ['pose', 'scratch'], ['wait', 1.5], ['again']] },
    after: {
      0: { things: [thing('screen', 'ug', 656, 94, { depth: 122, wipes: 2.2 })], play: { mueller: [['face', 1], ['pose', 'type'], ['wait', 2.6], ['pose', 'idle'], ['wait', 1.8], ['emote', 'sweat', 2.4], ['go', -8], ['huddle']] } },
      1: { things: [thing('dead', 'ug', 656, 121), thing('zap', 'ug', 668, 110, { depth: 123, lasts: 1.2 })], play: { mueller: [['go', 6], ['pose', 'push', 'cable'], ['wait', 0.8], ['pose', 'idle'], ['go', 0], ['face', 1], ['wait', 1.4], ['pose', 'scratch', null]] } },
      fail: { things: [thing('screen', 'ug', 656, 94, { depth: 122, out: true }), HOT], people: { wichtig: { floor: 'ug', x: 552, y: 130, dir: 1 } }, play: { mueller: [['face', 1], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['face', -1], ['emote', 'sad', 4], ['wait', 20]], wichtig: [['speed', 64], ['to', 610, 132], ['face', 1], ['pose', 'yell'], ['loop'], ['say', 3], ['emote', 'anger', 2], ['wait', 0.8], ['again']] } }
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
    after: {
      0: toRouter(['pose', 'push', 'cable'], ['wait', 0.8], ['pose', 'show', 'cable'], ['wait', 1.6], ['gest', 'shrug', 2]),
      // Chantal answers what they write, until somebody takes her phone
      fail: { view: { x: 668, z: 1.9 }, extras: { answers: onIt('chantal', 566, 134, { dir: 1, prop: 'phone' }) }, play: { answers: [['speed', 40], ['to', 650, 134], ['pose', 'phone', 'phone'], ['wait', 1.6], ['emote', 'anger', 2], ['wait', 2.4], ['pose', 'shrug', null], ['wait', 1.4], ['pose', 'cross']], mueller: [['pose', 'idle'], ['emote', 'sad', 3], ['wait', 4], ['stand'], ['go', -20, 2], ['face', -1], ['pose', 'reach'], ['wait', 1], ['pose', 'show', 'phone']] } }
    }
  },
  // forty degrees, and silence where the cooling should be
  boss_heat: {
    things: [HOT], play: { mueller: [['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 2.4], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: {
      // up the ladder to the only window there is
      0: { view: { x: 700, z: 1.6, y: 91 }, things: [thing('pic', 'ug', 696, 122, { p: 'steps', big: true, depth: 97 }), thing('windowopen', 'ug', CELLAR_WINDOW.x, 60, { depth: 1, smashed: true, late: 2.3 }), thing('shards', 'ug', 700, 74, { late: 2.3, depth: 124 }), thing('wind', 'ug', 640, 128, { w: 130, late: 2.6, paper: 0, depth: 800 }), thing('pigeons', 'ug', 596, 137, { late: 2.7, depth: 140 })], play: { mueller: [['speed', 44], ['to', 704, 122], ['face', -1], ['speed', 36], ['to', 704, 100], ['pose', 'kick', 'hammer'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1], ['pose', 'cheer'], ['wait', 1.6], ['speed', 26], ['to', 704, 122], ['to', 726, 130], ['face', -1], ['pose', 'shiver']] } },
      1: { view: { x: 670, z: 1.4 }, things: [thing('dead', 'ug', 536, 121, { n: 6 })], play: { mueller: [['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['face', -1], ['wait', 1.4], ['face', 1], ['wait', 1], ['pose', 'cross']] } },
      fail: { view: { x: 670, z: 1.4 }, things: [thing('dead', 'ug', 536, 121, { n: 6 }), thing('smoulder', 'ug', 610, 66, { much: 0.5, depth: 122 }), thing('smoulder', 'ug', 670, 66, { much: 0.5, depth: 122 }), ...alarmAt(584)], play: { mueller: [['emote', '!', 2], ['go', -20], ['pose', 'scratch']] } }
    }
  },
  // Kevin stands very straight and says nothing
  boss_db_purge: {
    silent: true, play: { kevin: [['stand'], ['pose', 'idle'], ['wait', 1.4], ['emote', 'sweat', 3], ['wait', 6], ['again']], mueller: [['wait', 1.4], ['emote', '!', 2], ['wait', 1], ['go', 4], ['pose', 'point'], ['say', 1.6], ['pose', 'idle'], ['wait', 3], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['wait', 4]] },
    after: {
      0: { play: { kevin: ASIDE, mueller: [['wait', 0.7], ['to', 604, 130], ['face', 1], ['kneel'], ['pose', 'push', 'cable'], ['wait', 2], ['pose', 'reach', 'cable'], ['wait', 1.4], ['stand'], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { play: { kevin: [...ASIDE, ['wait', 3.4], ['pose', 'cheer'], ['wait', 1.6], ['pose', 'idle']], mueller: [['wait', 0.7], ['to', 602, 130], ['face', 1], ['pose', 'type'], ['emote', 'sweat', 2], ['wait', 3.4], ['pose', 'cheer'], ['wait', 1.8], ['pose', 'cross']] } },
      2: { blackout: true, dark: { og2: [0.7, 99, 0.45] }, things: [thing('zap', 'og2', 622, 120, { depth: 140, late: 0.6, lasts: 2 })], shake: 0, play: { kevin: ASIDE, mueller: [['speed', 60], ['to', 604, 130], ['face', 1], ['pose', 'push', 'cable'], ['wait', 1.4], ['speed', 26], ['pose', 'show', 'cable'], ['to', 598, 132], ['face', 1], ['wait', 8]] } },
      // and the boss stands among the racks and cries
      fail: { people: { wichtig: { floor: 'ug', x: 632, y: 132, dir: 1 } }, play: { kevin: [['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['emote', 'sad', 4]], mueller: [['emote', '!', 2], ['wait', 1.6], ['pose', 'shrug']], wichtig: [['wear', 'tears'], ['loop'], ['pose', 'idle'], ['emote', 'sad', 4], ['wait', 4.4], ['pose', 'shrug'], ['wait', 1.2], ['again']] }, shots: [{ floor: 'ug', x: 632, z: 1.7, at: 2.8 }] }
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
      fail: { things: [thing('dead', 'ug', 536, 121, { n: 6, late: 1 })], play: { influencer: [['pose', 'reach', null], ['wait', 1], ['face', -1], ['gest', 'show', 1.4, 'cable'], ['wait', 1.4], ['pose', 'selfie', 'phone'], ['say', 3], ['gest', 'cheer', 2]], mueller: [['wait', 1.4], ['pose', 'scratch'], ['wait', 2], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } }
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
      // the acid stays down there, the fumes go up the shaft and settle on the
      // boss's desk, where nobody sits
      fail: {
        things: [thing('battery', 'ug', UPS_BATTERY.x, UPS_BATTERY.y), thing('puddle', 'ug', 668, 138, { w: 110, grows: 7, col: '200,210,70', depth: 101 }), thing('smoulder', 'ug', 684, 134, { much: 0.6 }), thing('steam', 'ug', 684, 104, { much: 1.6, col: '206,214,110', depth: 700 }),
          thing('steam', 'og5', 744, 74, { much: 1.6, col: '206,214,110', depth: 700 }), thing('steam', 'og5', 756, 74, { dir: -1, much: 1.6, col: '206,214,110', depth: 700 }), thing('cloud', 'og5', 752, 122, { late: 4.4, lasts: 16, r: 30, cols: ['#ced66e', '#b4bd4c', '#e2e8a8'], depth: 700 })],
        people: { wichtig: { floor: 'og5', x: 640, y: 126, dir: -1 } }, play: { mueller: [['emote', '!', 2], ['go', -26], ['face', 1], ['pose', 'scratch']], wichtig: [['hide']] },
        shots: [{ floor: 'og5', x: 744, y: 106, z: 1.95, at: 3.2, secs: 7 }]
      }
    }
  },
  // the fire doors shut, and the room loses its air
  boss_skynet_lock: {
    view: { x: 590, z: 1.6 }, things: [...alarmAt(560), fireDoor({ is: 'open', then: [[0.7, 'ajar'], [1.3, 'shut']] }), thing('steam', 'ug', 600, 50, { dir: 1, much: 0.3, depth: 800 }), thing('steam', 'ug', 690, 50, { dir: -1, much: 0.3, depth: 800 })],
    play: { mueller: [['emote', '!', 2], ['speed', 50], ['to', 534, 130], ['face', -1], ['loop'], ['pose', 'push'], ['wait', 1.6], ['pose', 'yell'], ['say', 1.6], ['pose', 'push'], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [...alarmAt(560), fireDoor({ then: [[1.2, 'nopane']] }), thing('shards', 'ug', DOOR_PANE.x, DOOR_PANE.y, { late: 1.2, depth: 139 })], play: { mueller: [['to', 534, 130], ['face', -1], ['pose', 'kick', 'hammer'], ['wait', 1.6], ['pose', 'idle', null], ['wait', 0.8], ['speed', 16], ['to', 506, 130], ['face', 1], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']] } },
      1: { things: [...alarmAt(560), fireDoor({ then: [[1.7, 'nopane']] }), thing('shards', 'ug', DOOR_PANE.x, DOOR_PANE.y, { late: 1.7, depth: 139 })], play: { mueller: [['speed', 60], ['to', 566, 130], ['face', -1], ['speed', 90], ['to', 530, 130], ['wear', 'armCut'], ['emote', 'anger', 3], ['wait', 1.6], ['speed', 16], ['to', 506, 130], ['pose', 'cross']] } },
      2: { things: [fireDoor({ then: [[3.6, 'ajar'], [4.1, 'open']], depth: 126 })], play: { mueller: [['to', 534, 130], ['face', -1], ['pose', 'tinker'], ['wait', 3.4], ['pose', 'idle', null], ['wait', 0.8], ['to', 500, 130], ['face', 1], ['pose', 'cheer'], ['wait', 2.4], ['pose', 'idle']] } },
      // in a bed, with the boss beside it, who is worried until he asks
      fail: { silent: true, things: [fireDoor({ is: 'open', depth: 126 }), thing('pic', 'ug', 584, 140, { p: 'bed', big: true, depth: 120 })], extras: { medic: onUg('medic', 660, 134, { dir: -1, prop: 'clipboard' }) }, people: { wichtig: { floor: 'ug', x: 562, y: 134, dir: 1 } }, play: { mueller: [['put', -34, 0], ['face', 1], ['ground'], ['wear', 'oxygen'], ['wait', 1.6], ['emote', '?', 2.4]], medic: [['pose', 'look', 'clipboard']], wichtig: [['emote', 'sad', 2.6], ['wait', 2.8], ['pose', 'scratch'], ['wait', 1], ['emote', '?', 2], ['say', 2], ['pose', 'idle']] } }
    }
  },
  // the machine shakes on its counter and blows steam
  boss_coffee_crisis: {
    shake: 0.8, view: { x: 122, z: 2, y: 108 }, things: [thing('steam', 'og2', 112, 92, { dir: 1, much: 0.7, depth: 113 }), thing('steam', 'og2', 108, 88, { dir: -1, much: 0.4, depth: 113 })],
    play: { mueller: [['emote', '!', 1.8], ['go', 18], ['face', -1], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['go', 6], ['face', -1], ['pose', 'reach'], ['wait', 0.7], ['pose', 'idle'], ['again']] },
    after: {
      0: { shake: 0, things: [thing('steam', 'og2', 112, 86, { dir: 1, much: 1, lasts: 2.5, depth: 113 })], extras: { fan1: onIt('clerk1', 206, 134, { dir: -1, speed: 40 }), fan2: onIt('clerk2', 226, 138, { dir: -1, speed: 40 }) }, play: { mueller: [['go', 4], ['face', -1], ['pose', 'reach'], ['wait', 2.6], ['face', 1], ['pose', 'cheer'], ['wait', 2.4], ['pose', 'cross']], fan1: [['wait', 1.6], ['go', -24], ['pose', 'cheer'], ['wait', 3], ['pose', 'idle']], fan2: [['wait', 1.4], ['go', -22], ['pose', 'cheer'], ['wait', 4], ['gest', 'thumbs', 2]] } },
      1: { shake: 0, things: [thing('steam', 'og2', 112, 92, { dir: 1, much: 0.3, lasts: 4, depth: 113 })], play: { mueller: [['pose', 'push'], ['wait', 0.7], ...runTo(288, 126, 70)] }, extras: { late1: onIt('clerk2', 176, 140, { dir: -1, speed: 34 }) } },
      fail: { shake: 1.2, things: [thing('cloud', 'og2', 112, 108, { r: 60, lasts: 8, cols: ['#4a3020', '#6b4a2f', '#8a6a4a'], depth: 800 }), thing('puddle', 'og2', 126, 134, { w: 120, grows: 4, col: '90,55,30', depth: 100 })], play: { mueller: [['go', 24], ['face', -1], ['pose', 'shrug']] } }
    }
  },
  // hundreds of black pages, and smoke out of the tray
  boss_printer_rage: {
    shake: 0.3, view: { x: 428, z: 1.8 }, things: [thing('sheets', 'og2', 426, 100, { black: true, dir: 1, floorY: 132, depth: 126 }), thing('smoulder', 'og2', 412, 78, { much: 0.4, depth: 125 })],
    play: { mueller: [['go', -10], ['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['wait', 0.8], ['pose', 'kick'], ['wait', 0.6], ['pose', 'idle'], ['wait', 1.6], ['again']] },
    after: {
      0: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 132, depth: 126 })], extras: { secretary: onIt('hrclerk', 530, 134, { dir: -1 }) }, play: { mueller: [['go', -4, 4], ['face', 1], ['crawl'], ['wait', 1], ['kneel'], ['pose', 'push', 'cable'], ['wait', 1.4], ['pose', 'show', 'cable'], ['wait', 1.6], ['emote', 'sweat', 3]], secretary: [['wait', 1.8], ['speed', 60], ['to', 466, 134], ['pose', 'yell'], ['say', 3], ['pose', 'cross'], ['emote', 'anger', 4]] } },
      1: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 132, depth: 126 }), thing('zap', 'og2', 414, 92, { lasts: 0.8, depth: 127 })], play: { mueller: [['go', -8], ['face', 1], ['pose', 'kick', 'hammer'], ['wait', 1.2], ['pose', 'idle', null], ['wait', 1.2], ['gest', 'cheer', 2]] } },
      2: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, stopped: true, floorY: 132, depth: 126 }), thing('cloud', 'og2', 412, 104, { r: 14, lasts: 3, late: 0.8, cols: ['#23262d', '#4a4f5a'], depth: 700 })], play: { mueller: [['go', -6], ['face', 1], ['pose', 'push'], ['wait', 1.4], ['wear', 'ink'], ['emote', 'anger', 3], ['go', -16], ['face', 1], ['pose', 'shiver']] } },
      3: { shake: 0, things: [thing('sheets', 'og2', 426, 100, { black: true, floorY: 132, lasts: 4, depth: 126 }), thing('sheets', 'og2', 426, 100, { black: true, stopped: true, late: 4, floorY: 132, depth: 126 })], play: { mueller: [['wait', 1.6], ['wear', 'headphones'], ['wait', 0.6], ['pose', 'push'], ['wait', 2.6], ['pose', 'show', 'paper'], ['wait', 2], ['pose', 'idle', null]] } },
      fail: { shake: 0.8, things: [thing('cloud', 'og2', 412, 104, { r: 40, lasts: 6, cols: ['#23262d', '#4a4f5a', '#f2802b'], depth: 700 }), thing('sprinkler', 'og2', 310, 132, { w: 180, late: 1.2, depth: 800 }), thing('puddle', 'og2', 410, 138, { w: 150, grows: 8, late: 1.6, depth: 100 })], play: { mueller: [['emote', '!', 1.4], ['go', 40, 6], ['face', -1], ['pose', 'shiver']] } }
    }
  },
  // the inspector is on his way along the corridor; the cables hang like creepers
  boss_cable_mess: {
    view: { x: 612, z: 1.6, y: 102 }, things: [thing('lianas', 'ug', 566, 120, { w: 150, depth: 500 })], extras: { inspector: onUg('auditor', 440, 130, { dir: 1, prop: 'clipboard', speed: 17 }) },
    play: { inspector: [['go', 70], ['wait', 1.6], ['pose', 'look'], ['wait', 2.4], ['pose', 'idle']], mueller: [['emote', '!', 1.8], ['pose', 'reach'], ['wait', 1.4], ['go', -34], ['pose', 'reach'], ['wait', 1.2], ['go', 18], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['emote', 'sweat', 2], ['again']] },
    after: {
      0: { things: [thing('lianas', 'ug', 566, 120, { w: 150, lasts: 2, depth: 500 })], play: { mueller: [['speed', 70], ['go', -30], ['pose', 'reach', 'ties'], ['wait', 0.7], ['go', 20], ['pose', 'reach', 'ties'], ['wait', 0.7], ['go', 0], ['pose', 'idle', null], ['face', -1], ['wait', 2], ['gest', 'shrug', 1.6]], inspector: [['wait', 0.6], ['speed', 54], ['to', 592, 130], ['face', 1], ['pose', 'look'], ['wait', 0.9], ['pose', 'thumbs'], ['say', 2], ['pose', 'idle']] } },
      1: { things: [thing('lianas', 'ug', 566, 120, { w: 150, lasts: 2, depth: 500 })], play: { mueller: [['go', 12], ['face', 1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'push'], ['wait', 1.4], ['face', -1], ['pose', 'cross'], ['emote', 'note', 2.6], ['wait', 1.6], ['emote', 'sweat', 2.4], ['wait', 8]], inspector: [['wait', 1], ['speed', 50], ['to', 592, 130], ['pose', 'look', 'clipboard'], ['emote', '?', 2.4], ['wait', 2.4], ['pose', 'idle', 'clipboard'], ['face', -1], ['wait', 0.6], ['speed', 26], ['to', 470, 130]] } },
      2: { things: [...alarmAt(552), thing('lianas', 'ug', 566, 120, { w: 150, depth: 500 })], play: { mueller: [['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['face', -1], ['wait', 1], ['emote', 'note', 2.6]], inspector: [['emote', '!', 1.6], ['wait', 0.8], ['speed', 60], ['to', 380, 130], ['hide']] } },
      // he sees it, and it is too much for him
      fail: { people: { wichtig: { floor: 'ug', x: 470, y: 134, dir: 1 } }, play: { inspector: [['speed', 48], ['to', 602, 130], ['face', 1], ['pose', 'look'], ['wait', 0.8], ['wear', 'tears'], ['loop'], ['pose', 'idle', 'clipboard'], ['emote', 'sad', 4], ['wait', 4.4], ['pose', 'look', 'clipboard'], ['wait', 1.4], ['again']], mueller: [['to', 648, 130], ['face', -1], ['pose', 'idle'], ['emote', 'sweat', 3], ['wait', 3], ['pose', 'shrug'], ['wait', 1.6], ['pose', 'idle'], ['wait', 9]], wichtig: [['wait', 1.6], ['speed', 56], ['to', 574, 134], ['face', 1], ['pose', 'yell'], ['loop'], ['say', 3], ['emote', 'anger', 2], ['wait', 1], ['again']] } }
    }
  },
  // hot water straight across the kitchen, at the power strip
  boss_water_leak: {
    view: { x: 112, z: 1.8 }, things: [BURST(), SOCKETS, thing('jet', 'og2', 71, 94, { to: 166, fall: 18, depth: 123 }), thing('steam', 'og2', 74, 92, { dir: 1, much: 0.4, depth: 112 }), thing('zap', 'og2', 168, 112, { depth: 124 }), thing('puddle', 'og2', 120, 133, { w: 130, grows: 14, depth: 100 })],
    play: { mueller: [['emote', '!', 2], ['to', 56, 128], ['face', 1], ['pose', 'shiver'], ['wait', 1.4], ['pose', 'reach'], ['wait', 1], ['pose', 'shiver'], ['wait', 0.8], ['pose', 'point'], ['wait', 1.2], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: {
      0: { things: [BURST(), SOCKETS, thing('jet', 'og2', 71, 94, { to: 166, fall: 18, lasts: 1, depth: 123 }), thing('drip', 'og2', 70, 130, { top: 98, every: 0.7, late: 1, depth: 123 }), thing('puddle', 'og2', 120, 133, { w: 130, depth: 100 })], play: { mueller: [['to', 58, 126], ['face', 1], ['pose', 'reach'], ['loop'], ['wait', 4], ['emote', 'anger', 3], ['wait', 5], ['emote', '...', 3], ['wait', 4], ['again']] } },
      // the bucket runs over, and the water reaches the sockets all the same
      1: { things: [BURST(), SOCKETS, thing('jet', 'og2', 71, 94, { to: 112, fall: 24, depth: 123 }), thing('bucket', 'og2', 106, 130, { full: true }), thing('puddle', 'og2', 118, 134, { w: 160, grows: 5, depth: 100 }), thing('zap', 'og2', 166, 112, { late: 2.6, lasts: 1.4, depth: 124 }), thing('cloud', 'og2', 166, 112, { late: 3, lasts: 3, r: 12, cols: ['#5c6474', '#8a8f99'], depth: 700 })], dark: { og2: [3, 99, 0.42] }, play: { mueller: [['to', 90, 132], ['face', 1], ['pose', 'push'], ['wait', 0.9], ['pose', 'idle'], ['wait', 1], ['emote', '!', 2], ['to', 52, 130], ['face', 1], ['pose', 'scratch'], ['wait', 9]] } },
      2: { things: [BURST({ lasts: 2.4 }), BURST({ taped: true, late: 2.4 }), SOCKETS, thing('jet', 'og2', 71, 94, { to: 166, fall: 18, lasts: 1.2, depth: 123 }), thing('drip', 'og2', 67, 104, { top: 98, every: 2.2, late: 2.4, depth: 108 }), thing('puddle', 'og2', 120, 133, { w: 130, depth: 100 })], play: { mueller: [['to', 58, 126], ['face', 1], ['pose', 'reach', 'tape'], ['wait', 2.4], ['pose', 'idle', null], ['wait', 0.6], ['gest', 'thumbs', 2], ['wait', 8]] } },
      fail: { blackout: true, dark: { og2: [0.2, 99, 0.45] }, things: [BURST(), SOCKETS, thing('zap', 'og2', 166, 112, { depth: 124, lasts: 3 }), thing('cloud', 'og2', 166, 112, { lasts: 4, r: 16, cols: ['#5c6474', '#8a8f99'], depth: 700 }), thing('drip', 'og2', 70, 130, { top: 98, every: 0.6, depth: 123 }), thing('puddle', 'og2', 120, 133, { w: 160, depth: 100 })], people: { wichtig: { floor: 'og2', x: 252, y: 130, dir: -1 } }, play: { mueller: [['face', 1], ['pose', 'shrug'], ['wait', 2.4], ['pose', 'scratch'], ['wait', 9]], wichtig: [['wait', 0.4], ['speed', 60], ['to', 128, 130], ['face', -1], ['pose', 'yell'], ['loop'], ['say', 3], ['emote', 'anger', 2], ['wait', 1], ['again']] } }
    }
  },
  // the picture turns purple, then black, and the boss looks at him alone
  boss_vga_fail: {
    silent: true, view: { x: 608, z: 1.65 }, things: [beamed('address', [[1, 'flicker'], [2.2, 'purple'], [5, 'black']]), LECTERN],
    extras: { seat1: atOg4('cfo', 636, 142), seat2: atOg4('hrclerk', 660, 142), seat3: atOg4('clerk1', 684, 142), seat4: atOg4('auditor', 648, 152), seat5: atOg4('clerk2', 672, 152) },
    play: { wichtig: [['put', -30, 0], ['face', 1], ['gest', 'show', 2.4], ['say', 3.4], ['gest', 'point', 1.6], ['say', 3], ['wait', 1.4], ['again']], mueller: [['put', 4, 2], ['face', -1], ['wait', 2], ['emote', 'sweat', 2.4], ['wait', 3], ['go', -2, 2], ['wait', 1], ['go', 4, 2], ['face', -1], ['wait', 1], ['again']], seat3: [['wait', 5], ['pose', 'cross']], seat1: [['wait', 6], ['emote', '?', 2]] },
    after: {
      0: { things: [beamed('flicker'), LECTERN], play: { mueller: [['to', 596, 126], ['face', -1], ['pose', 'jiggle', 'cable'], ['wait', 5], ['pose', 'shrug', null], ['wait', 9]], wichtig: [['wait', 1.4], ['face', 1], ['pose', 'idle'], ['wait', 2.6], ['pose', 'yell'], ['say', 2], ['pose', 'cross']], seat1: [['wait', 2], ['loop'], ['pose', 'jolt'], ['wait', 0.5], ['pose', 'shiver'], ['wait', 0.9], ['again']], seat2: [['wait', 2.6], ['emote', '!', 2], ['pose', 'reach']], seat3: [['wait', 3], ['stand'], ['emote', '!', 2], ['pose', 'reach']], seat4: [['wait', 3], ['pose', 'shiver']] } },
      1: { things: [beamed('black', [[3, 'flicker'], [3.8, 'address']]), LECTERN], play: { mueller: [['to', 594, 128], ['face', -1], ['kneel'], ['pose', 'tinker'], ['wait', 3.6], ['pose', 'idle', null], ['wait', 0.6], ['stand'], ['gest', 'thumbs', 2], ['wait', 8]], wichtig: [['wait', 4.4], ['pose', 'whisper'], ['say', 1.4], ['pose', 'thumbs'], ['wait', 1.4], ['pose', 'idle'], ['say', 2]], seat1: [['wait', 4.4], ['pose', 'clap'], ['wait', 2], ['pose', 'idle']], seat3: [['wait', 4.6], ['pose', 'clap'], ['wait', 2.4], ['pose', 'idle']] } },
      2: { things: [beamed('address', [[1.6, 'purple'], [2, 'address']]), LECTERN], play: { mueller: [['to', 596, 126], ['face', -1], ['pose', 'raise', 'cable'], ['loop'], ['wait', 4], ['emote', 'sweat', 2], ['wait', 2], ['emote', '...', 2], ['wait', 3], ['again']], wichtig: [['gest', 'show', 2.4], ['say', 4], ['wait', 1], ['again']] } },
      // no picture any more, and they giggle behind their hands
      fail: { things: [beamed('black'), LECTERN], play: { wichtig: [['face', 1], ['pose', 'shrug'], ['say', 1.6], ['wait', 1], ['pose', 'point'], ['say', 2], ['emote', 'anger', 3], ['pose', 'cross']], mueller: [['face', -1], ['emote', 'sad', 4], ['wait', 12]], seat1: [['wait', 1], ['face', 1], ['pose', 'whisper'], ['emote', 'note', 3]], seat2: [['wait', 1.8], ['pose', 'whisper'], ['emote', 'note', 3]], seat3: [['wait', 0.8], ['face', -1], ['pose', 'whisper'], ['wait', 1.6], ['emote', 'note', 3]], seat4: [['wait', 1.6], ['pose', 'whisper']], seat5: [['wait', 1.2], ['pose', 'whisper']] } }
    }
  },
  boss_audit: {
    extras: { inspector: onUg('auditor', 616, 132, { dir: 1, prop: 'clipboard', talks: true }) }, play: { inspector: [['say', 2], ['pose', 'look'], ['wait', 2.4], ['pose', 'idle'], ['gest', 'point', 1.6], ['say', 1.6]], mueller: [['face', -1], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['face', 1], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['face', -1], ['gest', 'shrug', 1.8]] },
    after: {
      0: { play: { mueller: [['face', -1], ['gest', 'show', 2, 'manual'], ['wait', 2.6], ['pose', 'cross']], inspector: [['wait', 1], ['pose', 'look', 'manual'], ['wait', 3.4], ['gest', 'thumbs', 1.6], ['say', 2], ['pose', 'idle', 'clipboard']] } },
      1: { play: { mueller: [['gest', 'show', 1.6, 'mug'], ['say', 1.6], ['to', 560, 130]], inspector: [['wait', 1.8], ['face', -1], ['to', 534, 130]] } },
      2: { things: alarmAt(552), play: { mueller: [['pose', 'push'], ['wait', 0.7], ['pose', 'idle'], ['face', -1], ['emote', 'note', 2.4]], inspector: [['emote', '!', 2], ['wait', 1], ...runTo(420, 130)] } },
      fail: { silent: true, play: { inspector: [['pose', 'write', 'clipboard'], ['wait', 12], ['again']], mueller: [['pose', 'idle'], ['wait', 2], ['emote', 'sweat', 3], ['wait', 3], ['again']] } }
    }
  },
  // a finger-wide crack, a Persian carpet, and the carp
  boss_flood: {
    view: { x: 694, z: 1.8 }, things: [CRACK(), SPILL(), thing('puddle', 'og5', 706, 138, { w: 130, grows: 14, depth: 100 })],
    play: { wichtig: [['put', -20, 2], ['face', 1], ['pose', 'yell'], ['say', 2.6], ['wait', 1.4], ['pose', 'point'], ['say', 1.8], ['wait', 1], ['again']], mueller: [['emote', '!', 2], ['pose', 'push'], ['wait', 2], ['pose', 'scratch'], ['wait', 1.2], ['again']] },
    after: {
      0: { things: [CRACK(), SPILL(), thing('puddle', 'og5', 706, 138, { w: 190, grows: 8, depth: 100 })], play: { mueller: [['to', 666, 136], ['face', 1], ['kneel'], ['pose', 'wash', 'greenshirt'], ['wait', 5], ['pose', 'wring'], ['wait', 2], ['pose', 'shrug', null], ['wait', 9]], wichtig: [['to', 640, 130], ['face', 1], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } },
      1: { things: [CRACK({ dry: 7, replaces: 'path_boss_kois' }), SPILL(), thing('puddle', 'og5', 700, 138, { w: 260, grows: 8, depth: 100 }), thing('koi', 'og5', 675, 142, { lasts: 1.2 }), thing('koi', 'og5', 675, 142, { n: 2, late: 1.2, lasts: 1 }), thing('koi', 'og5', 675, 142, { n: 1, late: 2.2, lasts: 1 }), thing('koi', 'og5', 659, 132, { n: 1, late: 1.2, depth: 142 }), thing('bucket', 'og5', 656, 143, { full: true })], play: { mueller: [['speed', 60], ['to', 716, 139], ['face', -1], ['pose', 'wash', 'bag'], ['wait', 0.9], ['to', 702, 139], ['pose', 'wash', 'bag'], ['wait', 0.8], ['to', 688, 139], ['pose', 'wash', 'bag'], ['wait', 0.8], ['pose', 'cheer', null], ['wait', 2], ['pose', 'idle'], ['wait', 9]], wichtig: [['wait', 3], ['pose', 'cheer'], ['wait', 3], ['pose', 'idle'], ['gest', 'thumbs', 2]] } },
      2: { things: [CRACK({ lasts: 0.4 }), SPILL({ lasts: 1.6 }), thing('puddle', 'og5', 706, 138, { w: 130, depth: 100 })], play: { mueller: [['face', 1], ['pose', 'push', 'tape'], ['wait', 2.4], ['pose', 'idle', null], ['face', -1], ['wait', 1.6], ['emote', 'sweat', 2]], wichtig: [['wait', 2.4], ['speed', 46], ['go', 1, 1], ['face', 1], ['pose', 'push'], ['emote', 'heart', 3], ['wait', 2.4], ['go', -20, 2], ['face', 1], ['pose', 'idle']] } },
      fail: { things: [CRACK({ dry: 3 }), SPILL({ lasts: 3 }), thing('puddle', 'og5', 706, 138, { w: 280, grows: 3, depth: 100 }), thing('zap', 'og5', 716, 134, { lasts: 3, depth: 140 }), thing('koi', 'og5', 674, 143, { late: 2.4, still: true })], play: { wichtig: [['pose', 'yell'], ['say', 5], ['pose', 'cross']], mueller: [['pose', 'shrug'], ['wait', 3], ['pose', 'idle']] } }
    }
  },
  // the boss is heard long before he is seen
  boss_ransomware_2: {
    people: { wichtig: { floor: 'og2', x: 528, y: 130, dir: 1 } },
    play: { wichtig: [['speed', 24], ['wait', 4], ['to', 656, 134], ['face', 1], ['pose', 'yell'], ['say', 2.6], ['pose', 'cross'], ['wait', 3], ['pose', 'yell'], ['say', 2], ['pose', 'cross']], mueller: [['pose', 'idle'], ['emote', '!', 2], ['wait', 2], ['pose', 'type'], ['wait', 2], ['face', -1], ['wait', 0.8], ['face', 1], ['pose', 'type']] },
    after: {
      2: toRouter(['pose', 'push', 'cable'], ['wait', 0.8], ['pose', 'show', 'cable'], ['wait', 1.4], ['gest', 'shrug', 2]),
      // three sentences, and a fourth he takes back
      fail: { silent: true, play: { mueller: [['pose', 'idle'], ['wait', 30]], wichtig: [['speed', 60], ['to', 654, 134], ['face', 1], ['pose', 'cross'], ['wait', 1], ['pose', 'yell'], ['say', 1.6], ['wait', 0.5], ['say', 1.8], ['wait', 0.5], ['say', 1.6], ['pose', 'cross'], ['wait', 1.4], ['say', 0.9], ['pose', 'whisper'], ['emote', '...', 2.4], ['wait', 12]] } }
    }
  },
  // rusty water down the wall, and it gathers above the core switch
  boss_water_leak_1: {
    view: { x: 654, z: 1.7, y: 94 }, things: [HEATING(), RUST()],
    play: { mueller: [['face', 1], ...WORRY] },
    after: {
      0: { things: [HEATING(), RUST(), thing('drip', 'ug', 668, 120, { top: 92, every: 0.6, col: '#b07a4a', depth: 124 }), thing('bucket', 'ug', 545, LEAK_BUCKET.y, { full: true, way: [[1.4, 545], [2, 573], [2.6, 601], [3.2, 629], [3.8, LEAK_BUCKET.x]] })], play: { mueller: [['speed', 88], ['to', 531, 132], ['face', 1], ['wait', 0.1], ['speed', 47], ['to', LEAK_BUCKET.x - 13, 132], ['pose', 'push'], ['wait', 0.6], ['pose', 'idle'], ['speed', 26], ['go', 0], ['face', 1], ['gest', 'thumbs', 2]] } },
      1: { people: { egon: { floor: 'ug', x: 470, y: 130, dir: 1 } }, things: [HEATING(), RUST(), thing('drip', 'ug', 668, 132, { top: 92, every: 0.4, col: '#b07a4a', depth: 124 }), thing('puddle', 'ug', 668, 136, { w: 60, grows: 8, col: '150,95,50', depth: 100 }), thing('zap', 'ug', 668, 100, { depth: 123, lasts: 5 }), thing('dead', 'ug', LEAK_DEAD.x, 121, { n: 2, late: 3 })], play: { mueller: [['face', -1], ['pose', 'yell'], ['say', 1.6], ['face', 1], ['pose', 'scratch'], ['wait', 3], ['pose', 'shrug']], egon: [['wait', 1.6], ['to', 612, 130], ['face', 1], ['pose', 'reach'], ['wait', 2], ['pose', 'idle'], ['gest', 'shrug', 2]] } },
      // up a shaky ladder, and wet to the skin
      2: { things: [HEATING({ lasts: 4 }), HEATING({ taped: true, late: 4 }), RUST({ lasts: 4 }), thing('pic', 'ug', 652, 124, { p: 'steps', big: true, depth: 98 }), thing('drip', 'ug', 668, 118, { top: 68, every: 0.3, col: '#b07a4a', lasts: 4, depth: 124 }), thing('puddle', 'ug', 670, 136, { w: 60, grows: 5, col: '150,95,50', depth: 100 })], play: { mueller: [['speed', 40], ['to', 659, 124], ['face', 1], ['to', 659, 100], ['pose', 'reach', 'tape'], ['wait', 1], ['wear', 'soaked'], ['wait', 2], ['pose', 'shiver', null], ['wait', 1.6], ['gest', 'thumbs', 2], ['wait', 9]] } },
      3: { things: [HEATING(), RUST(), thing('drip', 'ug', 668, 118, { top: 92, every: 0.5, late: 4, col: '#b07a4a', depth: 124 }), thing('dead', 'ug', LEAK_DEAD.x, 121, { late: 4 })], play: { mueller: [['go', 10], ['face', 1], ['pose', 'reach', 'cable'], ['wait', 2], ['go', 40], ['face', 1], ['pose', 'reach', 'cable'], ['wait', 2], ['pose', 'cross', null]] } },
      fail: { things: [HEATING(), RUST(), thing('drip', 'ug', 668, 132, { top: 92, every: 0.4, col: '#b07a4a', depth: 124 }), thing('puddle', 'ug', 668, 136, { w: 60, grows: 8, col: '150,95,50', depth: 100 }), thing('zap', 'ug', 668, 100, { depth: 123, lasts: 2 }), thing('dead', 'ug', 536, 121, { n: 6, late: 1.2 })], play: { mueller: [['face', 1], ['wait', 1.2], ['emote', '!', 2], ['pose', 'scratch'], ['wait', 2], ['pose', 'shrug'], ['wait', 9]] } }
    }
  },
  boss_rogue_ai_1: {
    play: { mueller: [['emote', '!', 2], ['pose', 'type'], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: {
      1: toRouter(['pose', 'push', 'cable'], ['wait', 1], ['pose', 'show', 'cable'], ['wait', 2], ['pose', 'idle', null]),
      // four hundred letters, and a queue from the personnel office to the lift
      fail: {
        extras: { q1: onOg4('clerk1', 316, 132, { dir: -1, prop: 'letter' }), q2: onOg4('hrclerk', 336, 130, { dir: -1, prop: 'letter' }), q3: onOg4('tobias', 358, 133, { dir: -1, prop: 'letter' }), q4: onOg4('clerk2', 380, 130, { dir: -1, prop: 'letter' }), q5: onOg4('auditor', 401, 133, { dir: -1, prop: 'letter' }), q6: onOg4('cfo', 424, 130, { dir: -1, prop: 'letter' }) },
        play: {
          mueller: [['pose', 'idle'], ['emote', 'sad', 3], ['wait', 12]], q1: [['pose', 'knock'], ['wait', 2], ['pose', 'cross'], ['wait', 3], ['again']], q2: [['pose', 'look', 'letter'], ['wait', 9], ['again']], q3: [['wait', 3.4], ['emote', 'sad', 3], ['wait', 4], ['again']],
          q4: [['pose', 'look', 'letter'], ['wait', 3], ['face', 1], ['say', 2], ['face', -1], ['wait', 3], ['again']], q5: [['wait', 4], ['pose', 'shrug'], ['say', 1.6], ['pose', 'idle'], ['wait', 4], ['again']], q6: [['wait', 3], ['emote', 'anger', 2], ['pose', 'cross'], ['wait', 6], ['again']]
        },
        shots: [{ floor: 'og4', x: 372, z: 1.7, at: 1.8 }]
      }
    }
  },
  // three men in suits, and one has his clipboard out already
  boss_audit_surprise_1: {
    extras: { suit1: onUg('auditor', 614, 132, { dir: 1, prop: 'clipboard', talks: true }), suit2: onUg('clerk1', 598, 128, { dir: 1, talks: true }), suit3: onUg('cfo', 582, 133, { dir: 1, talks: true }) },
    play: { suit2: [['wait', 3], ['face', -1], ['pose', 'inspect'], ['wait', 2.6], ['pose', 'idle'], ['face', 1]], suit3: [['wait', 1], ['pose', 'cross'], ['wait', 6], ['pose', 'idle']], mueller: [['face', -1], ['emote', 'sweat', 2.4]] },
    after: {
      0: { play: { mueller: [['face', -1], ['gest', 'show', 2.4, 'manual'], ['wait', 2.6], ['pose', 'cross']], suit1: [['wait', 1], ['pose', 'look', 'manual'], ['emote', '?', 2.4], ['wait', 3], ['pose', 'idle', 'clipboard']], suit2: [['wait', 1.4], ['emote', '?', 2.4]], suit3: [['wait', 1.8], ['emote', '...', 2.4]] } },
      1: { things: alarmAt(552), play: { mueller: [['pose', 'push'], ['wait', 0.7], ['pose', 'idle'], ['face', -1], ['emote', 'note', 3]], suit1: [['emote', '!', 1.4], ['wait', 0.8], ...runTo(420, 132)], suit2: [['wait', 0.6], ...runTo(410, 128)], suit3: [['wait', 0.4], ...runTo(400, 133)] } },
      2: { play: { mueller: [['gest', 'shrug', 2.4], ['say', 2], ['emote', 'sweat', 2.4]], suit1: [['wait', 2], ['pose', 'write', 'clipboard'], ['wait', 8]], suit2: [['wait', 2.4], ['pose', 'cross']], suit3: [['wait', 2.8], ['gest', 'point', 1.6]] } },
      // he finds no sentence, and they wait politely
      fail: { silent: true, play: { mueller: [['face', -1], ['pose', 'scratch'], ['emote', '...', 3], ['wait', 3.4], ['pose', 'idle'], ['emote', 'sweat', 3], ['wait', 12]], suit1: [['pose', 'idle', 'clipboard'], ['wait', 3], ['pose', 'write', 'clipboard'], ['wait', 12]], suit2: [['face', 1], ['pose', 'cross'], ['wait', 12]], suit3: [['face', 1], ['wait', 4], ['pose', 'whisper'], ['wait', 2], ['pose', 'cross'], ['wait', 12]] } }
    }
  },
  // every door in the house is shut, and the first want to go home
  boss_lockdown_1: {
    extras: { stuck1: onIt('clerk1', 466, 124, { dir: 1, speed: 34 }), stuck2: onIt('clerk2', 486, 130, { dir: -1 }), stuck3: onIt('hrclerk', 410, 134, { dir: 1 }) },
    play: { stuck1: [['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['wait', 0.6], ['pose', 'kick'], ['wait', 0.7], ['pose', 'idle'], ['face', 1], ['wait', 1.4], ['face', 1], ['again']], stuck2: [['pose', 'cross'], ['wait', 3], ['gest', 'shrug', 1.6], ['say', 1.6], ['wait', 2], ['again']], stuck3: [['wait', 1.4], ['go', 4], ['pose', 'chat', 'phone'], ['wait', 5], ['pose', 'idle', null], ['go', 0], ['face', 1], ['say', 1.6], ['again']] },
    after: {
      0: { play: { mueller: [['to', 440, 126], ['face', 1], ['pose', 'type', 'laptop'], ['wait', 3], ['pose', 'cheer', null], ['wait', 1.6], ['pose', 'idle']], stuck1: [['pose', 'idle'], ['wait', 4], ['pose', 'cheer'], ['wait', 1.4], ...runTo(473, 115, 34)], stuck2: [['wait', 4.4], ['gest', 'thumbs', 2]], stuck3: [['pose', 'idle', null], ['wait', 4], ['pose', 'cheer'], ['wait', 2], ['pose', 'idle']] } },
      1: { play: { mueller: [['pose', 'cross'], ['wait', 3], ['to', 444, 138], ['face', -1], ['wait', 1.4], ['go', 0], ['face', 1], ['again']], stuck1: [['face', 1], ['pose', 'yell'], ['say', 2], ['pose', 'cross'], ['wait', 2], ['again']], stuck2: [['face', -1], ['pose', 'point'], ['say', 2], ['pose', 'cross'], ['wait', 1.4], ['again']], stuck3: [['pose', 'yell', null], ['say', 1.6], ['pose', 'cross'], ['wait', 3], ['again']] } },
      2: { people: { egon: { floor: 'og2', x: 345, y: 120, dir: 1 } }, play: { egon: [['speed', 60], ['to', 464, 126], ['face', 1], ['pose', 'show', 'key'], ['wait', 1], ['pose', 'push', 'key'], ['wait', 1.4], ['pose', 'idle', null], ['face', -1], ['pose', 'thumbs']], mueller: [['to', 440, 136], ['face', 1], ['wait', 4], ['gest', 'cheer', 2], ['wait', 9]], stuck1: [['pose', 'idle'], ['to', 498, 126], ['face', -1], ['wait', 5], ['pose', 'cheer']], stuck2: [['to', 518, 132], ['face', -1], ['wait', 5], ['pose', 'cheer'], ['emote', 'heart', 3]], stuck3: [['pose', 'idle', null], ['wait', 6.4], ['pose', 'cheer']] } },
      // the fire brigade, and the only way that is left
      fail: {
        things: [thing('fireengine', 'eg', 612, 140, { way: [[0.2, 960], [2.3, 612]] }), thing('fireengine', 'eg', 716, 146, { way: [[0.6, 990], [3.2, 716]] }), thing('doorleaf', 'eg', 538, 130, { depth: 138, foot: 150, col: '#4a6a8a', lit: '#7f9db8', then: [[4.6, 'nopane']] }), thing('shards', 'eg', 538, 104, { late: 4.6, floorY: 134, depth: 140 })],
        extras: { fire1: onEg('firefighter', 640, 150, { dir: -1, hidden: true, prop: 'crowbar', speed: 46 }), fire2: onEg('firefighter', 662, 152, { dir: -1, hidden: true, speed: 46 }) },
        play: { mueller: [['pose', 'idle'], ['emote', '!', 2], ['wait', 12]], fire1: [['wait', 2.2], ['show'], ['speed', 60], ['to', 556, 132], ['face', -1], ['pose', 'kick', 'crowbar'], ['wait', 2.6], ['pose', 'idle', 'crowbar'], ['wait', 9]], fire2: [['wait', 2.6], ['show'], ['to', 578, 136], ['pose', 'point'], ['say', 1.6], ['pose', 'cross'], ['wait', 9]] },
        shots: [{ floor: 'eg', x: 604, z: 1.5, y: 110, at: 0.6 }]
      }
    }
  },
  boss_ac_failure_1: {
    things: [HOT, thing('smoulder', 'ug', 690, 68, { much: 0.2, depth: 122 })], play: { mueller: WORRY },
    after: {
      // the door thrown open, and he stands in it
      0: { things: [HOT, fireDoor({ depth: 126, then: [[3.4, 'ajar'], [3.8, 'open']] }), thing('wind', 'ug', 500, 132, { w: 240, dir: 1, late: 4, paper: 0, depth: 800 })], play: { mueller: [['speed', 68], ['to', 534, 130], ['face', -1], ['pose', 'push'], ['wait', 1.2], ['speed', 26], ['to', 516, 131], ['face', 1], ['pose', 'cross'], ['wait', 12]] }, shots: [{ floor: 'ug', x: 600, z: 1.5, at: 1.2 }] },
      1: { view: { x: 706, z: 1.8 }, things: [thing('cloud', 'ug', 742, 104, { late: 0.9, lasts: 4, r: 22, cols: ['#eaf6ff', '#cfe6f5'], depth: 700 }), thing('icerack', 'ug', 727, 84, { h: 36, late: 2.4, depth: 120 })], play: { mueller: [['to', 712, 130], ['face', 1], ['pose', 'push', 'extinguisher'], ['wait', 4], ['pose', 'shiver', null], ['wait', 2], ['gest', 'thumbs', 2], ['wait', 9]] } },
      2: { view: { x: 650, z: 1.5 }, things: [thing('dead', 'ug', 686, 121, { late: 1.2 }), thing('dead', 'ug', 626, 121, { late: 2.8 }), thing('dead', 'ug', 566, 121, { late: 4.5 })], play: { mueller: [['speed', 60], ['to', 690, 127], ['pose', 'reach'], ['wait', 0.8], ['to', 640, 127], ['pose', 'reach'], ['wait', 0.8], ['to', 582, 127], ['pose', 'reach'], ['wait', 0.8], ['pose', 'idle'], ['face', 1], ['pose', 'cross']] } },
      // every light at once, and nobody stays in there
      fail: { view: { x: 610, z: 1.5 }, things: [HOT, thing('dead', 'ug', 536, 121, { n: 6 })], play: { mueller: [['emote', '!', 2], ['face', -1], ['wait', 1], ['pose', 'shrug'], ['wait', 0.8], ['pose', 'idle'], ['speed', 60], ['to', 506, 131], ['face', 1], ['emote', 'sweat', 3], ['pose', 'cross'], ['wait', 12]] } }
    }
  },
  boss_ddos_1: {
    play: { mueller: [['emote', '!', 2], ['pose', 'type'], ['wait', 4], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: { 0: { play: { mueller: [['gest', 'show', 1.6, 'ball'], ['wait', 1.8], ['pose', 'type'], ['wait', 4], ['pose', 'lean']] } }, 1: { people: { wichtig: { floor: 'og2', x: 520, y: 134, dir: 1 } }, play: { mueller: [['pose', 'type'], ['wait', 2], ['pose', 'push'], ['wait', 0.8], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 9]], wichtig: [['wait', 1.6], ['speed', 60], ['to', 654, 134], ['face', 1], ['pose', 'yell'], ['loop'], ['say', 3], ['emote', 'anger', 2], ['wait', 1], ['again']] } }, 2: { play: { mueller: [['pose', 'drink', 'tea'], ['wait', 2.4], ['pose', 'lean', null], ['wait', 4], ['again']] } },
      // seventeen minutes in which one can only watch
      fail: { view: { x: 668, z: 1.8 }, extras: { looks1: onIt('clerk1', 560, 136, { dir: 1, speed: 44 }), looks2: onIt('hrclerk', 540, 132, { dir: 1, speed: 44 }), looks3: onIt('tobias', 520, 138, { dir: 1, speed: 44 }) }, play: { mueller: [['emote', '!', 2], ['pose', 'push'], ['wait', 1.4], ['pose', 'idle'], ['wait', 12]], looks1: [['to', 662, 136], ['pose', 'cross'], ['wait', 4], ['emote', '...', 3], ['wait', 12]], looks2: [['wait', 0.6], ['to', 638, 132], ['pose', 'chat', 'phone'], ['wait', 12]], looks3: [['wait', 1], ['to', 616, 138], ['pose', 'idle'], ['wait', 3], ['pose', 'shrug'], ['say', 1.4], ['pose', 'cross'], ['wait', 12]] } }
    }
  },
  // Frau Elster is on her way already, one hears it in the corridor
  boss_db_corruption_1: {
    people: { elster: { floor: 'og2', x: 530, y: 130, dir: 1, prop: 'folder' } }, play: { elster: [['speed', 25], ['wait', 4], ['to', 660, 134], ['face', 1], ['pose', 'cross'], ['say', 2.4], ['wait', 2], ['gest', 'point', 1.6], ['say', 2], ['wait', 3]], mueller: [['emote', '!', 2], ['wait', 3], ['pose', 'type'], ['wait', 3], ['pose', 'idle'], ['emote', 'sweat', 2], ['wait', 1.6], ['pose', 'type']] },
    after: { 0: { play: { mueller: [['gest', 'shrug', 2.4], ['say', 2], ['wait', 2.6], ['pose', 'type']] } }, 1: { play: { mueller: [['pose', 'drink', 'can'], ['wait', 1.6], ['pose', 'type', null], ['wait', 2.4], ['pose', 'cheer'], ['wait', 2.2], ['pose', 'type']] } },
      // and behind her are those who will ask
      fail: { view: { x: 668, z: 1.8 }, extras: { asks1: onIt('auditor', 540, 136, { dir: 1, prop: 'clipboard', speed: 40 }), asks2: onIt('cfo', 520, 132, { dir: 1, speed: 40 }) }, play: { mueller: [['emote', 'sad', 4], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['wait', 12]], elster: [['speed', 60], ['to', 662, 134], ['face', 1], ['pose', 'shiver', 'folder'], ['emote', '!', 2], ['wait', 2.4], ['pose', 'cross', 'folder'], ['wait', 12]], asks1: [['wait', 1], ['to', 636, 137], ['pose', 'write', 'clipboard'], ['wait', 12]], asks2: [['wait', 1.4], ['to', 614, 133], ['emote', '?', 3], ['pose', 'cross'], ['wait', 12]] } }
    }
  },
  // two officers at reception, in no hurry
  boss_crypto_police_1: {
    extras: { police1: onEg('officer', 452, 150, { dir: -1, prop: 'clipboard', talks: true }), police2: onEg('officer', 474, 147, { dir: -1 }) },
    play: { police2: [['pose', 'cross'], ['wait', 5], ['face', 1], ['wait', 2], ['face', -1], ['again']] },
    after: {
      0: { people: { kevin: { floor: 'eg', x: 356, y: 128, dir: 1 } }, play: { kevin: [['wear', 'tears'], ['emote', 'sad', 12], ['speed', 56], ['to', 352, 152], ['to', 424, 153], ['face', 1], ['wait', 2.8], ['speed', 20], ['to', 540, 152], ['hide']], police1: [['wait', 3.8], ['face', 1], ['speed', 20], ['to', 560, 150], ['hide']], police2: [['wait', 3.2], ['face', 1], ['speed', 20], ['to', 560, 147], ['hide']], mueller: [['gest', 'point', 2], ['wait', 3], ['pose', 'cross'], ['wait', 12]] } },
      // three racks fewer (the trace of it), and out they go, box by box
      1: {
        extras: { takes1: onUg('officer', 566, 130, { dir: 1, speed: 26 }), takes2: onUg('officer', 632, 132, { dir: -1, speed: 26 }), opens: onUg('mueller', 700, 131, { dir: -1 }) },
        play: {
          mueller: [['wait', 1.6], ['pose', 'cross'], ['wait', 12]], police1: [['wait', 1.4], ['hide']], police2: [['wait', 1.4], ['hide']], opens: [['pose', 'cross'], ['wait', 5], ['emote', 'sweat', 3], ['wait', 12]],
          takes1: [['wait', 1], ['pose', 'tinker', 'cable'], ['wait', 2], ['pose', 'carry', 'box'], ['to', 524, 138], ['hide'], ['wait', 4], ['show'], ['pose', 'idle', null], ['to', 580, 132], ['pose', 'carry', 'box'], ['wait', 1], ['to', 524, 138], ['hide'], ['wait', 30]],
          takes2: [['wait', 1], ['pose', 'write', 'clipboard'], ['wait', 4.4], ['pose', 'carry', 'box'], ['wait', 0.6], ['to', 524, 138], ['hide'], ['wait', 30]]
        },
        shots: [{ floor: 'ug', x: 612, z: 1.6, at: 1.3 }]
      },
      // at Kevin's desk upstairs, and Kevin beside it understands nothing
      2: {
        people: { kevin: { floor: 'og2', x: 574, y: 136, dir: 1 } }, extras: { wipes: onIt('mueller', 600, 130, { dir: 1, sit: true, pose: 'type', owns: true }) },
        play: { mueller: [['wait', 6.6], ['pose', 'cross'], ['emote', 'note', 3], ['wait', 12]], wipes: [['wait', 0.8], ['pose', 'push', 'usb'], ['wait', 1.8], ['pose', 'type', null], ['wait', 12]], kevin: [['wait', 1.4], ['emote', '?', 3], ['pose', 'scratch'], ['wait', 3], ['pose', 'idle'], ['wait', 12]], police1: [['wait', 6.4], ['pose', 'write', 'clipboard'], ['wait', 2.4], ['pose', 'idle'], ['face', 1], ['to', 560, 150], ['hide']], police2: [['wait', 9.4], ['face', 1], ['to', 560, 147], ['hide']] },
        shots: [{ floor: 'og2', x: 618, z: 1.9, at: 0.5, secs: 5.8 }]
      },
      // past him, to the lift, and at the cables themselves
      fail: {
        extras: { takes1: onUg('officer', 566, 130, { dir: 1, speed: 26 }), takes2: onUg('officer', 632, 131, { dir: -1, speed: 26 }) },
        play: {
          police1: [['speed', 44], ['to', 440, 152], ['to', 352, 152], ['to', 344, 128], ['hide']], police2: [['wait', 0.8], ['speed', 44], ['to', 440, 154], ['to', 356, 153], ['to', 346, 128], ['hide']], mueller: [['emote', '!', 2], ['wait', 1.6], ['face', -1], ['pose', 'scratch'], ['wait', 12]],
          takes1: [['pose', 'push'], ['wait', 5], ['pose', 'show', 'cable'], ['wait', 1.6], ['pose', 'tinker', 'cable'], ['wait', 4], ['pose', 'carry', 'box'], ['to', 524, 138], ['hide'], ['wait', 30]],
          takes2: [['pose', 'tinker', 'cable'], ['wait', 5.6], ['pose', 'write', 'clipboard'], ['wait', 3], ['pose', 'carry', 'box'], ['to', 524, 138], ['hide'], ['wait', 30]]
        },
        things: [thing('dead', 'ug', 566, 121, { late: 5 }), thing('dead', 'ug', 596, 121, { late: 6 }), thing('zap', 'ug', 584, 100, { late: 5, lasts: 1, depth: 135 })],
        shots: [{ floor: 'ug', x: 612, z: 1.6, at: 3.8 }]
      }
    }
  },
  boss_phishing_ceo_1: {
    play: { mueller: [['emote', '!', 2], ['pose', 'type'], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'call'], ['wait', 0.6], ['gest', 'yell', 3], ['say', 4], ['wait', 1.6], ['say', 2], ['pose', 'idle'], ['wait', 9]], wichtig: [['pose', 'call'], ['wait', 1.4], ['emote', '!', 2], ['wait', 1.6], ['pose', 'push', 'cable'], ['wait', 1.8], ['pose', 'call', null], ['emote', 'sweat', 3], ['wait', 12]] }, people: { wichtig: { floor: 'og5', x: 748, y: 126, dir: -1, sit: true, pose: 'call' } }, line: { floor: 'og5', x: 742, y: 126 } },
      // screaming, in circles
      1: { play: { mueller: [['stand'], ['speed', 84], ['emote', '!', 9], ['to', 664, 134], ['to', 634, 139], ['to', 664, 145], ['to', 734, 146], ['to', 742, 142], ['to', 700, 139], ['to', 664, 137], ['to', 634, 141], ['to', 664, 146], ['to', 734, 146], ['to', 742, 142], ['to', 700, 139], ['speed', 26], ['to', 682, 136], ['face', 1], ['pose', 'idle'], ['emote', 'sad', 4], ['wait', 12]] } },
      2: toRouter(['pose', 'tinker'], ['wait', 1], ['pose', 'kick', null], ['wait', 0.8], ['pose', 'cross']),
      // ten years, and what is left of them is somebody's private stick
      fail: { extras: { saves: onIt('clerk2', 560, 134, { dir: 1, speed: 38 }) }, play: { mueller: [['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['emote', 'sad', 2], ['wait', 2], ['face', -1], ['wait', 1], ['emote', '...', 3], ['wait', 12]], saves: [['to', 662, 134], ['pose', 'show', 'usb'], ['wait', 1], ['say', 1.4], ['wait', 12]] } }
    }
  },
  // they stand before the empty machine and press all the same
  boss_coffee_shortage_1: {
    extras: { addict1: onIt('clerk1', 96, 128, { dir: 1, speed: 20 }), addict2: onIt('clerk2', 142, 130, { dir: -1, speed: 20 }), addict3: onIt('tobias', 160, 136, { dir: -1, speed: 20 }) },
    play: { addict1: [['pose', 'reach'], ['wait', 1.4], ['pose', 'idle'], ['wait', 0.6], ['again']], addict2: [['pose', 'shiver'], ['wait', 3.4], ['pose', 'scratch'], ['wait', 2], ['again']], addict3: [['pose', 'shiver'], ['wait', 5], ['pose', 'yell'], ['say', 1.2], ['pose', 'shiver'], ['again']], mueller: [['wait', 1.4], ['emote', 'sweat', 2.4], ['wait', 3], ['face', -1], ['wait', 1.6], ['face', 1]] },
    after: {
      // what stood about before the door of the server room, and an ear at it;
      // upstairs nobody presses any more, they only sit there
      0: {
        things: [fireDoor(), thing('barricade', 'ug', 523, 137, { depth: 137, late: 0.4 })], extras: { hides: onUg('mueller', 572, 132, { dir: -1, speed: 40 }) },
        play: {
          mueller: runTo(292, 124, 66), hides: [['wait', 1], ['pose', 'push'], ['wait', 1.2], ['pose', 'idle'], ['face', 1], ['wait', 0.8], ['pose', 'cross'], ['emote', '...', 3], ['wait', 3], ['face', -1], ['emote', '!', 2], ['wait', 12]],
          addict1: [['face', 1], ['pose', 'yell'], ['wait', 2], ['pose', 'idle'], ['face', 1], ['huddle'], ['wait', 30]], addict2: [['face', 1], ['pose', 'yell'], ['say', 1.4], ['pose', 'idle'], ['huddle'], ['wait', 30]], addict3: [['wait', 1.8], ['face', -1], ['huddle'], ['wait', 30]]
        },
        shots: [{ floor: 'ug', x: 574, z: 1.8, at: 1.2, secs: 7 }]
      },
      1: { play: { mueller: [['to', 62, 137], ['face', 1], ['pose', 'drink', 'donut'], ['wait', 30]], addict1: [['pose', 'whisper'], ['wait', 3], ['pose', 'idle'], ['wait', 1.4], ['again']], addict2: [['pose', 'shiver'], ['wait', 2.4], ['pose', 'yell'], ['say', 1.4], ['pose', 'shiver'], ['wait', 1], ['again']], addict3: [['pose', 'cross'], ['wait', 4], ['emote', 'anger', 2], ['pose', 'yell'], ['say', 1.2], ['pose', 'cross'], ['wait', 1], ['again']] } },
      2: { play: { mueller: [['pose', 'wash', 'mug'], ['wait', 3], ['face', 1], ['pose', 'show', 'mug'], ['wait', 2], ['pose', 'idle', null]], addict1: [['wait', 3.4], ['pose', 'drink', 'mug'], ['wait', 2], ['emote', '...', 3]], addict2: [['wait', 4], ['pose', 'drink', 'mug']], addict3: [['wait', 4.4], ['pose', 'drink', 'mug'], ['wait', 1], ['emote', 'heart', 3]] } },
      // two go home; upstairs at the desks the same sentence, four times
      fail: {
        silent: true, extras: { reads: onIt('mueller', 690, 132, { dir: 1, sit: true, pose: 'lean', owns: true }), acts1: onIt('hrclerk', 560, 136, { dir: 1, prop: 'folder' }), acts2: onIt('auditor', 646, 138, { dir: 1, prop: 'papers' }) },
        play: { mueller: runTo(292, 124, 40), addict1: [['wait', 0.6], ['pose', 'idle'], ['speed', 24], ['to', 250, 130], ['hide']], addict2: [['wait', 1], ['pose', 'idle'], ['speed', 24], ['to', 250, 134], ['hide']], addict3: [['pose', 'cross'], ['wait', 30]], reads: [['pose', 'lean'], ['wait', 4], ['pose', 'scratch'], ['wait', 1.4], ['again']], acts1: [['pose', 'look', 'folder'], ['wait', 30]], acts2: [['pose', 'look', 'papers'], ['wait', 30]] },
        shots: [{ floor: 'og2', x: 640, z: 1.7, at: 3 }]
      }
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
      2: { things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, depth: 122, lasts: 1.4 })], play: { mueller: [['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['wait', 1], ['pose', 'cross']] } },
      // the devices first, then the telephones
      fail: { view: { x: 812, z: 1.7 }, things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, depth: 122, lasts: 3 }), thing('dead', 'og2', 836, 121, { late: 3 }), thing('dead', 'og2', 844, 121, { late: 3 }), thing('dead', 'og2', 849, 121, { late: 3 })], extras: { mute: onIt('hrclerk', 730, 138, { dir: 1, speed: 40 }), lost: onIt('auditor', 700, 134, { dir: 1, speed: 40 }) }, play: { mueller: [['pose', 'tinker'], ['wait', 3], ['pose', 'idle'], ['emote', '!', 2], ['wait', 1], ['pose', 'scratch'], ['wait', 12]], mute: [['wait', 2.4], ['to', 806, 138], ['pose', 'call', 'handset'], ['wait', 1.4], ['emote', '?', 3], ['pose', 'look', 'handset'], ['wait', 12]], lost: [['wait', 3], ['to', 782, 134], ['pose', 'shrug'], ['say', 1.4], ['pose', 'cross'], ['wait', 12]] } }
    }
  },
  boss_recall: { after: { 0: { view: { x: 620, z: 1.6 }, things: [thing('dead', 'ug', 566, 121, { n: 4, late: 2 })], play: { mueller: [['pose', 'reach'], ['wait', 1.2], ['go', -30], ['pose', 'reach'], ['wait', 1.2], ['go', -60], ['pose', 'reach'], ['wait', 1.2], ['pose', 'idle'], ['face', 1], ['pose', 'cross']] } }, 1: { things: [thing('dead', 'ug', 656, 121, { late: 8 })], play: { mueller: [['go', -60], ['face', 1], ...TINKER.slice(0, 2), ['pose', 'idle', null], ['go', 0], ['face', 1], ...TINKER] } },
    // this time it is two of them
    fail: { view: { x: 614, z: 1.7 }, things: [thing('smoulder', 'ug', 580, 70, { much: 0.4 }), thing('smoulder', 'ug', 640, 74, { much: 0.4, late: 2.6 }), thing('zap', 'ug', 580, 84, { depth: 123, lasts: 2.4 }), thing('zap', 'ug', 640, 88, { depth: 123, late: 2.6, lasts: 2.4 }), thing('dead', 'ug', 566, 121, { late: 1 }), thing('dead', 'ug', 626, 121, { late: 3.4 })], play: { mueller: [['to', 668, 134], ['face', -1], ['emote', 'stink', 2.4], ['wait', 2.6], ['emote', 'cough', 3], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'cross'], ['wait', 12]] } }
  } },
  // the yearly test, with a clipboard; it starts, and does not go back
  boss_generator_test: {
    shake: 0.5, view: { x: 364, z: 1.8 }, things: [thing('generator', 'ug', 304, 130)], play: { egon: [['put', -10], ['pose', 'write', 'clipboard'], ['wait', 3], ['pose', 'idle'], ['face', -1], ['wait', 1.4], ['face', 1], ['gest', 'shrug', 1.6], ['wait', 2], ['again']] },
    after: {
      0: { shake: 0, things: [thing('generator', 'ug', 304, 130, { lasts: 3 }), thing('generator', 'ug', 304, 130, { off: true, late: 3 })], play: { mueller: [['face', 1], ['pose', 'tinker'], ['wait', 2], ['pose', 'reach', null], ['wait', 1], ['pose', 'idle'], ['gest', 'thumbs', 2]], egon: [['pose', 'cross'], ['wait', 4], ['pose', 'write', 'clipboard'], ['wait', 2.4], ['pose', 'idle']] } },
      1: { shake: 0, things: [thing('generator', 'ug', 304, 130, { off: true }), thing('glow', 'ug', 0, 18, { w: 900, h: 172, col: '4,6,14', a: 0.82, steady: true, late: 0.8, lasts: 5, depth: 950 })], play: { egon: [['face', -1], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['wait', 5], ['gest', 'shrug', 2]], mueller: [['wait', 6], ['emote', 'sweat', 2]] } },
      2: { shake: 0.4, things: [thing('generator', 'ug', 304, 130, { lasts: 8 }), thing('generator', 'ug', 304, 130, { off: true, late: 8 })], play: { mueller: [['pose', 'write', 'paper'], ['wait', 8], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      // the diesel is out, and everything with it: 'Deshalb testet man das.'
      fail: { shake: 0, things: [thing('generator', 'ug', 304, 130, { lasts: 2.4 }), thing('generator', 'ug', 304, 130, { off: true, late: 2.4 }), thing('glow', 'ug', 0, 18, { w: 900, h: 172, col: '4,6,14', a: 0.66, steady: true, late: 2.6, depth: 950 })], play: { mueller: [['pose', 'reach'], ['wait', 1.6], ['pose', 'idle'], ['wait', 1], ['emote', '!', 2], ['wait', 2], ['emote', 'sweat', 3], ['wait', 12]], egon: [['pose', 'look', 'clipboard'], ['wait', 4.4], ['pose', 'idle', 'clipboard'], ['say', 1.8], ['pose', 'cross'], ['wait', 12]] } }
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
      3: { people: { egon: { floor: 'ug', x: 640, y: 130, dir: 1 } }, play: { egon: [['wait', 0.6], ['go', 74], ['pose', 'push', 'key'], ['wait', 2], ['pose', 'idle', null], ['face', 1], ['gest', 'shrug', 2], ['say', 1.6]], mueller: [['go', 24], ['face', -1], ['pose', 'shiver'], ['wait', 5], ['pose', 'idle']] } },
      // the water finds the rack, one supply gives up after the other, and then it is warm
      fail: { view: { x: 690, z: 1.8 }, things: [thing('puddle', 'ug', 630, 128, { w: 112, grows: 4, depth: 100 }), roomLight('120,180,255', 0.16, { steady: true, lasts: 4 }), roomLight('255,110,40', 0.2, { late: 4 }), thing('zap', 'ug', 700, 104, { depth: 123, late: 1.4, lasts: 1.6 }), thing('dead', 'ug', 686, 121, { late: 2 }), thing('zap', 'ug', 670, 104, { depth: 123, late: 3.4, lasts: 1.6 }), thing('dead', 'ug', 656, 121, { late: 4 }), thing('zap', 'ug', 640, 104, { depth: 123, late: 7.4, lasts: 1.6 }), thing('dead', 'ug', 626, 121, { late: 8 })], play: { mueller: [['pose', 'shiver'], ['wait', 1.4], ['emote', '!', 2], ['go', 14, 8], ['face', -1], ['wait', 2.4], ['pose', 'idle'], ['emote', 'sweat', 3], ['wait', 2], ['pose', 'scratch'], ['wait', 12]] } }
    }
  },
  // twenty-two cartons across the escape route
  boss_delivery_block: {
    view: { x: 446, z: 1.7 }, things: [fireDoor(), CARTONS()],
    play: { mueller: [['put', -16, 14], ['face', 1], ['emote', '?', 2], ['wait', 1.6], ['pose', 'push'], ['wait', 1.4], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['face', -1], ['wait', 1.6], ['face', 1], ['wait', 1.4], ['again']] },
    after: {
      // four towers at the wall, and whoever inspects walks past them
      0: { things: [fireDoor(), CARTONS({ lasts: 2.6 }), ...TOWERS.at.map(x => thing('boxes', 'ug', x, TOWERS.y, { n: TOWERS.high, high: TOWERS.high, late: 2.6 }))], extras: INSPECTION, play: { mueller: [['face', 1], ['pose', 'push', 'ties'], ['wait', 2.6], ['pose', 'idle', null], ['to', 398, 141], ['face', 1], ['gest', 'thumbs', 2], ['wait', 12]], checks1: [['wait', 3.6], ['show'], ['to', 452, 134], ['face', -1], ['pose', 'look', 'clipboard'], ['wait', 1.6], ['pose', 'nod', 'clipboard'], ['wait', 12]], checks2: [['wait', 4.6], ['show'], ['to', 424, 131], ['pose', 'inspect'], ['wait', 1.6], ['pose', 'cross'], ['wait', 12]] } },
      // through the open door with all of it
      1: { view: { x: 500, z: 1.4 }, things: [fireDoor({ depth: 126, is: 'open' }), CARTONS({ way: [[0.8, 398], [2.3, 435], [3.8, 472], [5.3, 509], [6.8, 546]] })], extras: INSPECTION, play: { mueller: [['speed', 46], ['to', 382, 138], ['face', 1], ['pose', 'push'], ['wait', 0.4], ['speed', 25], ['to', 530, 138], ['pose', 'push'], ['wait', 1], ['pose', 'idle'], ['emote', 'sweat', 3], ['wait', 12]], checks1: [['wait', 6.4], ['show'], ['to', 426, 134], ['pose', 'write', 'clipboard'], ['wait', 1.6], ['pose', 'nod', 'clipboard'], ['wait', 12]], checks2: [['wait', 6.8], ['show'], ['to', 396, 132], ['pose', 'inspect'], ['wait', 1.6], ['pose', 'idle'], ['wait', 12]] } },
      3: { people: { chantal: { floor: 'ug', x: 336, y: 130, dir: 1 } }, play: { mueller: [['pose', 'phone', 'phone'], ['say', 2], ['wait', 1], ['pose', 'idle', null], ['face', -1], ['wait', 12]], chantal: [['wait', 2], ['to', 352, 136], ['face', 1], ['gest', 'shrug', 2], ['say', 2], ['wait', 1], ['pose', 'cross'], ['wait', 12]] } },
      // ninety centimetres, a deadline and a protocol
      fail: { extras: INSPECTION, play: { mueller: [['to', 365, 146], ['face', 1], ['emote', 'sweat', 3], ['wait', 12]], checks1: [['wait', 1], ['show'], ['to', 339, 134], ['pose', 'write', 'clipboard'], ['wait', 4], ['say', 1.6], ['pose', 'write', 'clipboard'], ['wait', 12]], checks2: [['wait', 0.4], ['show'], ['to', 392, 150], ['face', 1], ['kneel'], ['pose', 'push', 'tape'], ['wait', 2.4], ['stand'], ['pose', 'show', 'tape'], ['face', -1], ['say', 1.4], ['wait', 12]] } }
    }
  },
  // Egon beside his small excavator, and what it has cut
  boss_excavator_1: {
    things: [thing('minidigger', 'eg', 590, 136, { dir: -1 }), thing('heap', 'eg', 636, 134, { w: 26 }), thing('fibre', 'eg', 558, 140)],
    play: { egon: [['put', 60, 2], ['face', -1], ['pose', 'look'], ['wait', 3.2], ['pose', 'idle'], ['emote', 'sweat', 2.4], ['wait', 4], ['pose', 'scratch'], ['wait', 2.4], ['pose', 'idle'], ['wait', 4], ['gest', 'shrug', 1.8]], mueller: [['wait', 1.2], ['emote', '!', 2]] },
    after: {
      0: { extras: { mate1: onEg('clerk1', 500, 136, { dir: 1 }), mate2: onEg('clerk2', 484, 130, { dir: 1 }) }, play: { mueller: [['gest', 'cheer', 3]], mate1: [['go', 14], ['pose', 'cheer']], mate2: [['go', 12], ['pose', 'cheer']] } },
      1: { play: { mueller: [['go', 8], ['pose', 'yell'], ['say', 4], ['wait', 4], ['pose', 'cross']], egon: [['pose', 'idle'], ['face', -1], ['wait', 5], ['say', 0.8]] } },
      // notes on the walls, and an astonishing number of conversations
      fail: {
        things: [thing('note', 'og3', 352, 84, { big: true, depth: 1 }), thing('note', 'og3', 384, 90, { depth: 1, col: '#f2e27a' }), thing('note', 'og3', 424, 82, { depth: 1 }), thing('note', 'og3', 440, 92, { big: true, depth: 1, col: '#f2e27a' })],
        extras: { talks1: onOg3('clerk1', 362, 132, { dir: 1, prop: 'paper' }), talks2: onOg3('hrclerk', 382, 131, { dir: -1 }), talks3: onOg3('tobias', 452, 134, { dir: 1, prop: 'mug' }), talks4: onOg3('auditor', 472, 133, { dir: -1 }), seeks: onOg3('clerk2', 318, 142, { dir: 1, prop: 'paper', speed: 30 }) },
        play: { mueller: [['pose', 'shrug'], ['wait', 12]], talks1: [['wait', 1], ['say', 2.4], ['wait', 3], ['again']], talks2: [['wait', 3.6], ['say', 1.8], ['pose', 'shrug'], ['wait', 1.2], ['pose', 'idle'], ['again']], talks3: [['wait', 2.6], ['say', 3], ['pose', 'drink', 'mug'], ['wait', 1.6], ['pose', 'idle', 'mug'], ['again']], talks4: [['say', 2.4], ['wait', 1.4], ['pose', 'nod'], ['wait', 1.8], ['pose', 'idle'], ['again']], seeks: [['wait', 1.6], ['to', 412, 142], ['pose', 'look', 'paper'], ['wait', 2], ['face', -1], ['emote', '?', 2], ['wait', 2], ['to', 330, 142], ['face', 1], ['wait', 1], ['again']] },
        shots: [{ floor: 'og3', x: 402, z: 1.7, at: 2 }]
      }
    }
  }
};
