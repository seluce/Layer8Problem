import { alarmAt, onIt, runTo, thing } from './acts-kit.js';
import { worded } from './words.js';

// The kitchen's events that are played (src/staging/acts.js says how a line
// is read). The machine stands on the counter at 100 to 122, its spout at 92
// and the sockets on the wall at 158; Müller at `coffee` is at 118.

const MACHINE = { x: 124, z: 1.9, y: 106 };

// the socket strip on the floor, and the smart plug at the socket beside the clock
const STRIP = thing('powerstrip', 'og2', 164, 128, { depth: 123 });
const BLUE = ['#5aa9ff', '#1f5fd0'];
const SMARTPLUG = thing('pic', 'og2', 190, 105, { p: 'smartplug', depth: 107 }), PLUG_ZAPS = [thing('zap', 'og2', 195, 90, { depth: 109, inks: BLUE }), thing('zap', 'og2', 189, 92, { depth: 109, inks: BLUE })];
// on the kitchen's standing table
const MUG = thing('pic', 'og2', 150, 115, { p: 'mug', depth: 139 });
const COFFEE_LAKE = thing('puddle', 'og2', 128, 137, { w: 80, col: '85,52,30', depth: 100 });

export const ACTS_COFFEE = worded({
  // hot water out of its side, and the socket strip on the floor
  cof_machine_broke_1: {
    view: MACHINE, things: [thing('jet', 'og2', 122, 92, { to: 140, fall: 36, depth: 130 }), thing('puddle', 'og2', 146, 134, { w: 70, grows: 16, col: '110,70,40', depth: 100 }), STRIP, thing('zap', 'og2', 176, 118, { depth: 131 })],
    play: { mueller: [['go', -14], ['face', 1], ['emote', '!', 2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'point'], ['wait', 1.2], ['pose', 'idle'], ['again']] },
    after: {
      // what has run out dries up, once the tank is wound
      0: { things: [thing('jet', 'og2', 122, 92, { to: 140, fall: 36, depth: 130, lasts: 2.6, replaces: 'path_machine_tape', gives: 2.6 }), thing('puddle', 'og2', 146, 134, { w: 70, col: '110,70,40', depth: 100, lasts: 3 }), thing('puddle', 'og2', 140, 134, { w: 40, col: '110,70,40', depth: 100, late: 3, lasts: 1 }), STRIP], m: '*60 @95,127 r push/tape .2.8 idle/- ~thumbs heart .2' },
      1: { things: [thing('jet', 'og2', 122, 92, { to: 140, fall: 36, depth: 130, lasts: 2.6 }), thing('puddle', 'og2', 146, 134, { w: 70, col: '110,70,40', depth: 100 }), { ...STRIP, replaces: 'path_machine_plug' }, thing('zap', 'og2', 176, 118, { depth: 131, lasts: 1.6 })], view: { ...MACHINE, x: 150 }, extras: { a: 'clerk2@og2:290,131< hidden *52', b: 'hrclerk@og2:294,136< hidden *46' }, m: '*76 @205,129 l crouch push/cable .0.7 stand show/cable .1.4 r idle/- sweat ~shrug .2', a: '.1 back @233,131 anger cross', b: '.1.3 back @256,138 sad:4 scratch' },
      2: { view: { ...MACHINE, x: 190 }, people: { wichtig: { floor: 'og2', x: 300, y: 128, dir: -1 } }, blackout: true, things: [STRIP, thing('zap', 'og2', 176, 118, { depth: 131, lasts: 1.4 }), thing('puddle', 'og2', 150, 134, { w: 120, col: '110,70,40', depth: 100 })], play: { mueller: [['emote', 'note', 2], ['speed', 20], ['to', 206, 136], ['face', 1], ['emote', 'sweat', 2]], wichtig: [['wait', 2.4], ['speed', 50], ['to', 244, 134], ['pose', 'yell'], ['say', 3], ['pose', 'cross']] } }
    }
  },
  // it melts, and sparks blue
  cof_iot_fail_1: {
    view: { x: 150, z: 1.9, y: 106 }, things: [SMARTPLUG, ...PLUG_ZAPS, thing('smoulder', 'og2', 195, 96, { much: 0.3 })], m: '@170,130 r ! .1.6 inspect .1.6 idle @162,131 r shiver .1.2 idle .0.8 again',
    after: {
      0: { extras: { bjoern: onIt('neighbour', 294, 132, { dir: -1, speed: 62, talks: true, hidden: true }) }, things: [{ ...SMARTPLUG, lasts: 1.2 }, ...PLUG_ZAPS.map(z => ({ ...z, lasts: 1.6 })), thing('shards', 'og2', 194, 96, { inks: ['#ffd75a', '#f2802b'], floorY: 132, spread: 4, depth: 134, late: 0.8, lasts: 1.6 })], m: '@180,130 r push .0.8 show/smartplug .1.8 r idle/smartplug ! .2 ~shrug/smartplug .2', bjoern: '.1.4 back @214,133 yell say:2.6 ~point anger .0.4 yell say:2.4 cross anger' },
      1: { things: [{ ...SMARTPLUG, lasts: 2.4, replaces: 'path_iot_fire', gives: 4.4 }, ...PLUG_ZAPS.map(z => ({ ...z, lasts: 2 })), thing('pic', 'og2', 190, 105, { p: 'burntplug', depth: 107, late: 2.4, lasts: 2 }), thing('fire', 'og2', 184, 104, { w: 22, h: 34, depth: 113, late: 1.9, lasts: 2.6 }), thing('sprinkler', 'og2', 20, 134, { w: 270, late: 3.6, depth: 800 })], m: '*50 @128,128 r drink/can .2 idle/can ! .1.6 shiver/- sweat' }
    }
  },
  // a lake of cold coffee
  cof_spill_1: {
    view: MACHINE, things: [COFFEE_LAKE], play: { mueller: [['put', -44, 4], ['go', -34, 4], ['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['go', -42, 4], ['face', 1], ['again']] },
    after: {
      0: { things: [COFFEE_LAKE], play: { mueller: [['speed', 92], ['pose', 'cheer'], ['go', 64, 6], ['wait', 0.6], ['speed', 26], ['pose', 'idle'], ['go', 92, 6]] } },
      // on all fours with the cloth; the boss steps over the hand and goes the way he came
      1: { people: { wichtig: { floor: 'og2', x: 250, y: 138, dir: -1 } }, things: [{ ...COFFEE_LAKE, lasts: 3.4 }, { ...COFFEE_LAKE, x: 138, w: 56, late: 3.4, lasts: 3 }, { ...COFFEE_LAKE, x: 146, w: 34, late: 6.4 }], m: '@92,137 r crawl wash/towel .3.6 anger:3 .1.6 loop wash/towel .3 anger .2 again', wichtig: '.0.8 *64 @148,139 l yell say:2.4 idle *46 @124,139 @114,133 @100,133 @74,142 r ~shrug .0.6 *52 @210,147 off:296,134' },
      2: { extras: { slips: onIt('clerk2', 240, 138, { dir: -1, speed: 50 }) }, things: [COFFEE_LAKE, thing('pic', 'og2', 100, 141, { p: 'wetsign', depth: 141, late: 2.4 })], m: 'write/paper .1.2 *60 @92,136 r push/paper .0.6 idle/- *50 @40,132 l note .2 r ~shrug', slips: '.2.6 @150,138 *96 cheer @120,139 ground yell say:2.4 anger:3 cross' }
    }
  },
  // a jet engine with beans in it
  cof_grinder_1: {
    shake: 0.7, view: MACHINE, play: { mueller: [['emote', '!', 2], ['go', 6], ['face', -1], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['go', 0], ['face', -1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['again']] },
    after: { 0: { shake: 0, play: { mueller: [['go', 4], ['face', -1], ['pose', 'push'], ['wait', 0.9], ['pose', 'idle'], ['wait', 1], ['gest', 'thumbs', 2]] } }, 1: { shake: 0, things: [thing('pic', 'og2', 146, 105, { p: 'cable', depth: 107, late: 1.6, replaces: 'path_grinder_ticket', gives: 3.6 })], extras: { sad1: onIt('clerk1', 196, 134, { dir: -1 }), sad2: onIt('hrclerk', 216, 138, { dir: -1 }) }, play: { mueller: [['go', 30], ['pose', 'push', 'cable'], ['wait', 1], ['go', 2], ['face', -1], ['pose', 'reach', 'paper'], ['wait', 1.2], ['pose', 'idle', null], ['face', 1], ['pose', 'shrug']], sad1: [['wait', 1.4], ['emote', 'sad', 4], ['pose', 'cross']], sad2: [['wait', 2], ['emote', 'anger', 3], ['pose', 'cross']] } }, 2: { shake: 0.7, play: { mueller: [['face', -1], ['pose', 'scratch'], ['wait', 5], ['pose', 'drink', 'mug'], ['wait', 3]] } } }
  },
  // Billie Jean, and a camera that is running
  cof_dance_1: {
    view: { x: 134, z: 1.8, y: 108 }, silent: true, extras: { cameraman: 'technician@og2:262,138< show/camera *44' },
    // the two come in while he has his eyes shut
    cameraman: '@186,138 l show/camera', wichtig: '^176,2 l *44 @210,128 say:3 ! cross',
    play: { mueller: [['face', 1], ['speed', 20], ['pose', 'point'], ['glide', -34], ['face', -1], ['wait', 0.2], ['face', 1], ['pose', 'cheer'], ['wait', 0.5], ['glide', 0], ['pose', 'reach'], ['wait', 0.4], ['face', -1], ['wait', 0.2], ['face', 1], ['wait', 0.2], ['pose', 'cheer'], ['wait', 0.5], ['pose', 'idle'], ['emote', '!', 2.4], ['wait', 60]] },
    after: {
      0: { m: 'cheer ! .0.3 *92 @232,147 *92 off:296,134', wichtig: '.1.4 r ! .1.4 l yell say:2 scratch', cameraman: '.0.8 r .1.6 l' },
      1: { m: '*40 @124,146 l scratch .0.6 point *44 =150 hide', cameraman: '.3 cheer/camera .1 r show/camera', wichtig: '.2.4 ! .1 thumbs heart' },
      2: { m: '*70 @158,141 r show/donut .0.9 idle/- shrug .1 *40 @140,140 r sweat ~shrug', cameraman: '.1.5 show/cameradonut ! .0.6 idle/cameradonut .0.3 yell/cameradonut say:2.4 anger:3 idle/cameradonut', wichtig: '.1.6 ! .1 scratch' }
    }
  },
  // the back is off, and a Raspberry Pi is in
  cof_kevin_hack_1: {
    view: MACHINE, things: [thing('zap', 'og2', 112, 88, { depth: 130 })], play: { kevin: [['go', 4], ['face', 1], ['pose', 'tinker'], ['wait', 2.6], ['pose', 'idle', null], ['face', 1], ['gest', 'cheer', 1.4], ['say', 2.4], ['wait', 1], ['again']], mueller: [['go', 16], ['face', -1], ['emote', '?', 2], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['again']] },
    after: { 0: { play: { mueller: [['gest', 'shrug', 1.4], ['say', 1.4], ['speed', 34], ['to', 292, 120], ['hide']] } }, 1: { things: [], play: { mueller: [['pose', 'point'], ['say', 1.8], ['pose', 'cross']], kevin: [['emote', 'sad', 2.6], ['wait', 1.6], ['pose', 'tinker'], ['wait', 3], ['pose', 'shrug', null], ['say', 1.4]] } }, 2: { things: [thing('zap', 'og2', 112, 88, { depth: 130 }), thing('smoulder', 'og2', 114, 84, { much: 0.4 })], play: { mueller: [['go', 4], ['face', -1], ['pose', 'tinker'], ['wait', 5], ['pose', 'idle', null], ['emote', '?', 2]], kevin: [['emote', 'idea', 2.4], ['pose', 'tinker'], ['wait', 5], ['pose', 'cheer', null]] } } }
  },
  // one millimetre, and it drives him mad
  cof_table_1: {
    things: [MUG],
    play: { mueller: [['face', -1], ['pose', 'push', 'mug'], ['wait', 1], ['emote', 'anger', 2], ['pose', 'idle', null], ['wait', 1.4], ['pose', 'push'], ['wait', 0.8], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: {
      0: { shake: 0.1, things: [{ ...MUG, replaces: 'path_table_screw', gives: 3.2 }], m: '@172,139 l crawl tinker/driver .3.4 stand idle/- push .0.6 idle ~thumbs .2' },
      1: { things: [{ ...MUG, replaces: 'path_table_coaster', gives: 2 }], m: 'show/beermat .0.6 @171,139 l crawl push/beermat .1.4 idle/- .0.6 stand push .0.6 idle heart .2' },
      2: { things: [thing('cloud', 'og2', 146, 132, { late: 1, lasts: 3, r: 16, cols: ['#b9ab98', '#9a8f80'], depth: 700, replaces: 'path_table_kick', gives: 1.2 }), thing('shards', 'og2', 150, 116, { floorY: 141, inks: ['#f4f4ef', '#6b3f24'], depth: 142, late: 1.1 })], m: '@170,137 l idle/hammer .0.4 kick/hammer .0.8 idle/hammer .0.8 ~thumbs/hammer .1 cross' }
    }
  },
  // the machine in parts, and a screwdriver in the grinder
  cof_egon_fix_1: {
    view: MACHINE, play: { egon: [['go', 4], ['face', 1], ['pose', 'tinker'], ['wait', 3], ['pose', 'yell', null], ['say', 2], ['pose', 'tinker'], ['wait', 2], ['pose', 'show', 'ram'], ['wait', 1.6], ['again']], mueller: [['go', 18], ['face', -1], ['wait', 3], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: { 0: { shake: 0.3, play: { egon: [['face', 1], ['emote', 'anger', 2.6], ['pose', 'kick', 'hammer'], ['wait', 0.6], ['pose', 'idle', 'hammer'], ['wait', 0.4], ['again']] } }, 2: { play: { mueller: [['go', 8], ['face', -1], ['pose', 'show', 'ram'], ['wait', 8]], egon: [['pose', 'tinker'], ['wait', 5], ['gest', 'thumbs', 1.6], ['wait', 1.8], ['again']] } } }
  },
  // the list of HR, and two men who come for it
  cof_lore_2c: {
    play: { kevin: [['pose', 'show', 'folder'], ['say', 2.6], ['gest', 'cheer', 1.2, 'folder'], ['wait', 1.4], ['again']] },
    after: {
      0: { view: { x: 150, z: 1.75 }, extras: { guard1: onIt('security', 284, 128, { dir: -1, speed: 44 }), guard2: onIt('security', 298, 134, { dir: -1, speed: 44 }) }, play: { mueller: [['pose', 'phone'], ['say', 2], ['pose', 'cross']], guard1: [['wait', 1.6], ['to', 160, 128], ['face', -1], ['pose', 'point'], ['wait', 2.2], ['pose', 'idle'], ['face', 1], ['to', 286, 128], ['hide']], guard2: [['wait', 1.6], ['to', 178, 134], ['wait', 2.4], ['face', 1], ['to', 300, 134], ['hide']], kevin: [['pose', 'show', 'folder'], ['wait', 2.6], ['emote', '!', 2], ['pose', 'idle', 'folder'], ['wait', 2.6], ['emote', 'sad', 3], ['speed', 44], ['to', 284, 138], ['hide']] } },
      1: { play: { kevin: [['emote', 'sweat', 2], ['pose', 'carry', 'folder'], ['wait', 1.6], ['say', 1], ['speed', 70], ['to', 288, 130], ['hide']] } }
    }
  },
  // Christmas, in July
  cof_advent_july: {
    view: { x: 150, z: 1.8, y: 106 }, things: [thing('xmasbox', 'og2', 90, 138)], chantal: '@124,138 l push/fairylights .1 r show/fairylights say:2.6 .1 again', m: 'l ? .1.6 sweat .2 again',
    // on an office chair before the window, and the chain ends up crooked
    after: { 1: { view: { x: 172, z: 1.8, y: 94 }, things: [thing('xmasbox', 'og2', 90, 138), thing('seat', 'og2', 206, 130, { dir: 1, depth: 100 }), thing('xmaslights', 'og2', 212, 53, { depth: 2, late: 3.2 })], m: '~thumbs:0.01 *70 @206,132 r ^38,-20 reach/fairylights .2.4 sweat .0.6 idle/- reach .0.5 idle .0.5 ~shrug .1.6 show/ties', chantal: 'cheer/- .0.6 *40 @176,139 r idle .1.2 point say:1.4 cheer heart .1.4 clap .1.6 loop cheer .1 clap .1.6 again' } }
  },
  cof_chantal_tiktok_1: {
    things: [thing('ringlight', 'og2', 134, 136)], play: { chantal: [['face', 1], ['pose', 'drink', 'mug'], ['wait', 1.4], ['pose', 'cheer', null], ['say', 1.4], ['pose', 'selfie', 'phone'], ['wait', 1.4], ['again']], mueller: [['go', 54, 4], ['face', -1], ['wait', 2], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'idle'], ['wait', 2], ['again']] },
    after: { 0: { play: { mueller: [['pose', 'phoneup', 'phone'], ['wait', 8], ['emote', '...', 2], ['again']], chantal: [['pose', 'drink', 'mug'], ['wait', 1.2], ['pose', 'cheer', null], ['wait', 1], ['pose', 'yell'], ['say', 1.4], ['again']] } }, 1: { things: [], play: { mueller: [['pose', 'push', 'cable'], ['wait', 1], ['pose', 'shrug', null]], chantal: [['wait', 0.8], ['emote', '!', 1.6], ['pose', 'yell', null], ['say', 2], ['pose', 'cross']] } } }
  },
  // between the second and the third floor
  cof_elevator_stuck_1: {
    view: { x: 333, z: 1.9, y: 92 },
    shake: 0, play: { markus: [['pose', 'lean'], ['say', 2.6], ['gest', 'show', 1.6, 'phone'], ['say', 2], ['wait', 1], ['again']], mueller: [['emote', '!', 2], ['wait', 1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['wait', 2], ['pose', 'cross'], ['wait', 3], ['again']] },
    after: { 1: { play: { mueller: [['pose', 'push'], ['wait', 1], ['say', 1.6], ['pose', 'lean'], ['emote', '...', 3], ['wait', 6]] } }, 2: { play: { markus: [['say', 3], ['gest', 'point', 1.6], ['say', 2.4], ['gest', 'show', 1.6, 'phone'], ['again']], mueller: [['pose', 'cross'], ['emote', 'zzz', 6], ['wait', 8], ['again']] } } }
  }
});
