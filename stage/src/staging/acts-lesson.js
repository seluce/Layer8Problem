import { onIt, thing } from './acts-kit.js';

// The tutorial's four events (the game's data_tutorial.js): the first scenes
// a new player sees. They belong to no pool - the game shows each under the
// button it explains - so their places stand here beside their scripts, and
// stagingFor() (src/staging/index.js) asks here when a pool has no line.

export const STAGE_LESSON = {
  tut_coffee_1: { at: 'coffee' },
  tut_sq_1: { at: 'ktable' },
  tut_srv_1: { at: 'rackFront' }
};

// the box half full on the kitchen table, and one fewer once he has been there
const DONUTS = { depth: 139 };

export const ACTS_LESSON = {
  // the telephone, shrill; the blue E is gone
  tut_call_1: {
    play: { mueller: [['emote', '!', 2], ['wait', 2.4], ['emote', '?', 2], ['wait', 4], ['again']] },
    after: {
      0: { play: { mueller: [['emote', 'sweat', 2.2], ['wait', 3], ['emote', 'anger', 2.4]] } },
      1: { play: { mueller: [['say', 2.4], ['wait', 0.6], ['emote', 'anger', 3]] } }
    }
  },
  // burnt earth and despair
  tut_coffee_1: {
    view: { x: 132, z: 1.8, y: 106 }, play: { mueller: [['face', -1], ['pose', 'reach'], ['wait', 1.2], ['pose', 'show', 'mug'], ['wait', 1.6], ['emote', '...', 2], ['wait', 2], ['pose', 'idle', null], ['wait', 1], ['again']] },
    after: {
      0: { play: { mueller: [['pose', 'drink', 'mug'], ['wait', 2], ['pose', 'shiver', 'mug'], ['wait', 1.6], ['pose', 'idle', 'mug'], ['emote', 'note', 2]] } },
      1: {
        extras: { hears1: onIt('clerk1', 262, 134, { dir: -1, speed: 44, talks: true }), hears2: onIt('hrclerk', 276, 140, { dir: -1, speed: 44, talks: true }) },
        play: {
          mueller: [['go', 16, 6], ['face', 1], ['pose', 'drink', 'mug'], ['wait', 1.6], ['pose', 'chat', 'mug'], ['emote', 'anger', 2], ['say', 3], ['pose', 'drink', 'mug'], ['wait', 1.4], ['pose', 'chat', 'mug'], ['say', 3]],
          hears1: [['to', 170, 132], ['face', -1], ['pose', 'cross'], ['wait', 4], ['gest', 'shrug', 1.6]], hears2: [['to', 190, 140], ['face', -1], ['wait', 3], ['emote', '...', 2]]
        }
      }
    }
  },
  // half a box of doughnuts, and somebody coming
  tut_sq_1: {
    view: { x: 178, z: 1.8, y: 108 }, things: [thing('donuts', 'og2', 141, 122, { ...DONUTS, n: 3 })],
    extras: { near: onIt('clerk2', 300, 134, { dir: -1, speed: 26 }) },
    play: {
      mueller: [['put', 34, 2], ['speed', 22], ['go', 6, 4], ['face', -1], ['pose', 'inspect'], ['wait', 1.8], ['pose', 'idle'], ['face', 1], ['emote', '!', 2], ['wait', 2], ['face', -1], ['wait', 2], ['face', 1], ['wait', 30]],
      near: [['wait', 4.6], ['to', 244, 134], ['wait', 2.4], ['pose', 'phoneup', 'phone'], ['wait', 60]]
    },
    after: {
      0: { things: [thing('donuts', 'og2', 141, 122, { ...DONUTS, n: 3, lasts: 1 }), thing('donuts', 'og2', 141, 122, { ...DONUTS, n: 2, late: 1 })], play: { mueller: [['face', -1], ['pose', 'reach'], ['wait', 1], ['pose', 'carry', 'donut'], ['speed', 64], ['go', 34, 8], ['go', 112, 8]], near: [['stand'], ['pose', 'idle', null], ['wait', 2], ['emote', '?', 2.4], ['face', 1]] } },
      1: { things: [thing('donuts', 'og2', 141, 122, { ...DONUTS, n: 3, lasts: 6 }), thing('donuts', 'og2', 141, 122, { ...DONUTS, n: 2, late: 6 })], play: { mueller: [['go', 0, 4], ['face', 1], ['pose', 'chat'], ['say', 2], ['wait', 2.2], ['face', -1], ['pose', 'reach'], ['wait', 0.9], ['face', 1], ['pose', 'carry', 'donut'], ['wait', 1.4], ['emote', 'note', 2]], near: [['stand'], ['pose', 'idle', null], ['to', 204, 136], ['face', -1], ['pose', 'chat'], ['say', 6], ['emote', '...', 2]] } }
    }
  },
  // cold, dark and at peace
  tut_srv_1: {
    things: [thing('frost', 'ug', 560, 136, { w: 190, depth: 100 })], play: { mueller: [['put', -70, 4], ['speed', 24], ['go', 0, 4], ['face', 1], ['wait', 2.4], ['pose', 'shiver'], ['wait', 1.4], ['pose', 'idle'], ['face', -1], ['wait', 3], ['emote', 'note', 2.4], ['wait', 4], ['again']] },
    after: {
      0: { play: { mueller: [['go', 8, -2], ['face', -1], ['pose', 'lean'], ['wait', 2], ['emote', 'note', 3]] } },
      1: { things: [thing('box', 'ug', 662, 142, { depth: 143 })], play: { mueller: [['go', 8, 6], ['face', 1], ['pose', 'tinker'], ['wait', 2.4], ['pose', 'wash'], ['wait', 1.6], ['pose', 'show', 'paper'], ['emote', 'idea', 2.6]] } }
    }
  }
};
