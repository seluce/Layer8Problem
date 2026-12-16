import { alarmAt, onIt, runTo, thing } from './acts-kit.js';

// The kitchen's events that are played (src/staging/acts.js says how a line
// is read). The machine stands on the counter at 100 to 122, its spout at 92
// and the sockets on the wall at 158; Müller at `coffee` is at 118.

const MACHINE = { x: 124, z: 1.9, y: 106 };

export const ACTS_COFFEE = {
  // hot water out of its side, and the socket strip on the floor
  cof_machine_broke_1: {
    view: MACHINE, things: [thing('jet', 'og2', 122, 92, { to: 140, fall: 36, depth: 130 }), thing('puddle', 'og2', 146, 134, { w: 70, grows: 16, col: '110,70,40', depth: 100 }), thing('zap', 'og2', 176, 126, { depth: 131 })],
    play: { mueller: [['go', -14], ['face', 1], ['emote', '!', 2], ['wait', 2], ['pose', 'scratch'], ['wait', 1.4], ['pose', 'point'], ['wait', 1.2], ['pose', 'idle'], ['again']] },
    after: {
      0: { things: [thing('jet', 'og2', 122, 92, { to: 140, fall: 36, depth: 130, lasts: 2.4 }), thing('puddle', 'og2', 146, 134, { w: 70, col: '110,70,40', depth: 100 })], play: { mueller: [['go', -8], ['face', 1], ['pose', 'push', 'tape'], ['wait', 2.8], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } },
      1: { things: [thing('jet', 'og2', 122, 92, { to: 140, fall: 36, depth: 130, lasts: 1.4 }), thing('puddle', 'og2', 146, 134, { w: 70, col: '110,70,40', depth: 100 })], play: { mueller: [['go', 44, 2], ['pose', 'push', 'cable'], ['wait', 1], ['pose', 'idle', null], ['face', -1], ['emote', 'sweat', 2]] } },
      2: { view: { ...MACHINE, x: 190 }, people: { wichtig: { floor: 'og2', x: 300, y: 128, dir: -1 } }, blackout: true, things: [thing('zap', 'og2', 176, 126, { depth: 131, lasts: 1.4 }), thing('puddle', 'og2', 150, 134, { w: 120, col: '110,70,40', depth: 100 })], play: { mueller: [['emote', 'note', 2], ['speed', 20], ['to', 206, 136], ['face', 1], ['emote', 'sweat', 2]], wichtig: [['wait', 2.4], ['speed', 50], ['to', 244, 134], ['pose', 'yell'], ['say', 3], ['pose', 'cross']] } }
    }
  },
  // it melts, and sparks blue
  cof_iot_fail_1: {
    view: MACHINE, things: [thing('zap', 'og2', 136, 100, { depth: 130 }), thing('smoulder', 'og2', 138, 98, { much: 0.4 })], play: { mueller: [['go', -8], ['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'inspect'], ['wait', 1.6], ['pose', 'idle'], ['go', -14], ['face', 1], ['wait', 1], ['again']] },
    after: {
      0: { extras: { bjoern: onIt('neighbour', 264, 130, { dir: -1, speed: 56, talks: true }) }, things: [thing('zap', 'og2', 136, 100, { depth: 130, lasts: 1.2 })], play: { mueller: [['go', 2], ['face', 1], ['pose', 'push', 'cable'], ['wait', 1.2], ['pose', 'show', 'cable'], ['wait', 1.4], ['pose', 'idle', null], ['face', 1]], bjoern: [['wait', 1.6], ['to', 164, 132], ['face', -1], ['pose', 'yell'], ['say', 2.6], ['pose', 'cross'], ['emote', 'anger', 2.6], ['wait', 1.6], ['pose', 'yell'], ['say', 2], ['pose', 'cross']] } },
      1: { things: [thing('fire', 'og2', 128, 100, { w: 20, h: 26, depth: 130, late: 1.6, lasts: 3 }), thing('sprinkler', 'og2', 40, 134, { w: 250, late: 3.6, depth: 800 }), thing('puddle', 'og2', 150, 136, { w: 190, grows: 8, late: 4, depth: 100 })], play: { mueller: [['go', -22, 4], ['face', 1], ['pose', 'drink', 'can'], ['wait', 4], ['pose', 'shiver', null]] } }
    }
  },
  // a lake of cold coffee
  cof_spill_1: {
    view: MACHINE, things: [thing('puddle', 'og2', 128, 137, { w: 80, col: '85,52,30', depth: 100 })], play: { mueller: [['put', -44, 4], ['go', -34, 4], ['face', 1], ['emote', '!', 2], ['wait', 1.6], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['go', -42, 4], ['face', 1], ['again']] },
    after: {
      0: { things: [thing('puddle', 'og2', 128, 137, { w: 80, col: '85,52,30', depth: 100 })], play: { mueller: [['speed', 92], ['pose', 'cheer'], ['go', 64, 6], ['wait', 0.6], ['speed', 26], ['pose', 'idle'], ['go', 92, 6]] } },
      1: { people: { wichtig: { floor: 'og2', x: 240, y: 134, dir: -1 } }, things: [thing('puddle', 'og2', 128, 137, { w: 80, col: '85,52,30', depth: 100, lasts: 5 }), thing('puddle', 'og2', 122, 137, { w: 34, col: '85,52,30', depth: 100, late: 5 })], play: { mueller: [['go', -14, 10], ['face', 1], ['pose', 'wash'], ['wait', 5], ['pose', 'idle'], ['emote', 'anger', 2.6], ['wait', 1], ['pose', 'wash']], wichtig: [['wait', 2], ['to', 158, 140], ['pose', 'yell'], ['say', 2.2], ['pose', 'idle'], ['wait', 0.6], ['to', 62, 146], ['face', -1]] } },
      2: { extras: { slips: onIt('clerk2', 236, 138, { dir: -1, speed: 44 }) }, things: [thing('puddle', 'og2', 128, 137, { w: 80, col: '85,52,30', depth: 100 })], play: { mueller: [['pose', 'write', 'paper'], ['wait', 1.2], ['go', -30, 8], ['pose', 'wash', 'paper'], ['wait', 0.8], ['pose', 'idle', null], ['to', 40, 134]], slips: [['wait', 2.6], ['to', 148, 138], ['speed', 96], ['pose', 'cheer'], ['to', 112, 140], ['ground'], ['pose', 'yell'], ['say', 2.4], ['emote', 'anger', 3]] } }
    }
  },
  // a jet engine with beans in it
  cof_grinder_1: {
    shake: 0.7, view: MACHINE, play: { mueller: [['emote', '!', 2], ['go', 6], ['face', -1], ['pose', 'scratch'], ['wait', 2], ['pose', 'idle'], ['go', 0], ['face', -1], ['pose', 'reach'], ['wait', 1], ['pose', 'idle'], ['again']] },
    after: { 0: { shake: 0, play: { mueller: [['go', 4], ['face', -1], ['pose', 'push'], ['wait', 0.9], ['pose', 'idle'], ['wait', 1], ['gest', 'thumbs', 2]] } }, 1: { shake: 0, extras: { sad1: onIt('clerk1', 196, 134, { dir: -1 }), sad2: onIt('hrclerk', 216, 138, { dir: -1 }) }, play: { mueller: [['go', 30], ['pose', 'push', 'cable'], ['wait', 1], ['go', 2], ['face', -1], ['pose', 'reach', 'paper'], ['wait', 1.2], ['pose', 'idle', null], ['face', 1], ['pose', 'shrug']], sad1: [['wait', 1.4], ['emote', 'sad', 4], ['pose', 'cross']], sad2: [['wait', 2], ['emote', 'anger', 3], ['pose', 'cross']] } }, 2: { shake: 0.7, play: { mueller: [['face', -1], ['pose', 'scratch'], ['wait', 5], ['pose', 'drink', 'mug'], ['wait', 3]] } } }
  },
  // Billie Jean, and a camera that is running
  cof_dance_1: {
    view: { x: 134, z: 1.8, y: 108 }, silent: true, extras: { cameraman: onIt('technician', 186, 138, { dir: -1, pose: 'phoneup', prop: 'phone' }) },
    play: { wichtig: [['put', 92, 2], ['face', -1], ['say', 3], ['emote', '!', 2], ['pose', 'cross']], mueller: [['face', 1], ['speed', 20], ['pose', 'point'], ['glide', -34], ['face', -1], ['wait', 0.2], ['face', 1], ['pose', 'cheer'], ['wait', 0.5], ['glide', 0], ['pose', 'reach'], ['wait', 0.4], ['face', -1], ['wait', 0.2], ['face', 1], ['wait', 0.2], ['pose', 'cheer'], ['wait', 0.5], ['pose', 'idle'], ['emote', '!', 2.4], ['wait', 60]] },
    after: {
      0: { play: { mueller: [['pose', 'cheer'], ['face', -1], ...runTo(20, 134, 92)] } },
      1: { play: { mueller: [['face', 1], ['pose', 'reach'], ['wait', 0.8], ['pose', 'point'], ['speed', 16], ['glide', -96], ['hide']], cameraman: [['wait', 3], ['pose', 'cheer', 'phone']], wichtig: [['wait', 3], ['pose', 'thumbs']] } },
      2: { play: { mueller: [['speed', 70], ['go', 50, 8], ['face', 1], ['pose', 'push', 'donut'], ['wait', 1.6], ['pose', 'shrug', null]], cameraman: [['wait', 1.6], ['pose', 'yell', null], ['say', 2.4], ['emote', 'anger', 3], ['pose', 'cross']] } }
    }
  },
  // the back is off, and a Raspberry Pi is in
  cof_kevin_hack_1: {
    view: MACHINE, things: [thing('zap', 'og2', 112, 88, { depth: 130 })], play: { kevin: [['go', 4], ['face', 1], ['pose', 'tinker'], ['wait', 2.6], ['pose', 'idle', null], ['face', 1], ['gest', 'cheer', 1.4], ['say', 2.4], ['wait', 1], ['again']], mueller: [['go', 16], ['face', -1], ['emote', '?', 2], ['wait', 3], ['pose', 'scratch'], ['wait', 1.6], ['pose', 'idle'], ['again']] },
    after: { 0: { play: { mueller: [['gest', 'shrug', 1.4], ['say', 1.4], ['speed', 34], ['to', 292, 120], ['hide']] } }, 1: { things: [], play: { mueller: [['pose', 'point'], ['say', 1.8], ['pose', 'cross']], kevin: [['emote', 'sad', 2.6], ['wait', 1.6], ['pose', 'tinker'], ['wait', 3], ['pose', 'shrug', null], ['say', 1.4]] } }, 2: { things: [thing('zap', 'og2', 112, 88, { depth: 130 }), thing('smoulder', 'og2', 114, 84, { much: 0.4 })], play: { mueller: [['go', 4], ['face', -1], ['pose', 'tinker'], ['wait', 5], ['pose', 'idle', null], ['emote', '?', 2]], kevin: [['emote', 'idea', 2.4], ['pose', 'tinker'], ['wait', 5], ['pose', 'cheer', null]] } } }
  },
  // one millimetre, and it drives him mad
  cof_table_1: {
    play: { mueller: [['face', -1], ['pose', 'push', 'mug'], ['wait', 1], ['emote', 'anger', 2], ['pose', 'idle', null], ['wait', 1.4], ['pose', 'push'], ['wait', 0.8], ['pose', 'scratch'], ['wait', 1.4], ['again']] },
    after: { 0: { play: { mueller: [['go', -10, 4], ['pose', 'tinker'], ['wait', 4], ['pose', 'idle', null], ['gest', 'thumbs', 2]] } }, 1: { play: { mueller: [['go', -10, 4], ['pose', 'wash', 'paper'], ['wait', 1.6], ['pose', 'idle', null], ['emote', 'heart', 2]] } }, 2: { things: [thing('cloud', 'og2', 146, 132, { late: 0.6, lasts: 3, r: 16, cols: ['#b9ab98', '#9a8f80'], depth: 700 })], play: { mueller: [['pose', 'kick', 'hammer'], ['wait', 1.2], ['pose', 'idle', null], ['wait', 0.8], ['pose', 'cross']] } } }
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
    things: [thing('box', 'og2', 100, 140)], play: { chantal: [['go', -10, 2], ['face', -1], ['pose', 'wash', 'lights'], ['wait', 1.4], ['face', 1], ['pose', 'show', 'lights'], ['say', 2.6], ['wait', 1], ['again']] },
    after: { 1: { play: { mueller: [['go', -18, 2], ['face', -1], ['pose', 'reach', 'lights'], ['wait', 3], ['emote', 'sweat', 2], ['go', 8, 2], ['face', -1], ['pose', 'reach', 'lights'], ['wait', 3], ['pose', 'idle', null]], chantal: [['pose', 'cheer', null], ['wait', 2], ['pose', 'point'], ['say', 1.6], ['pose', 'cheer'], ['wait', 1], ['again']] } } }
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
};
