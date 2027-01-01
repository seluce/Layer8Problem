import { pic } from './errand-things.js';
import { worded } from './words.js';

// The development talk (the game's engine/engine_talk.js), in Dr. Wichtig's
// office: Müller on a folding chair, since the armchair is for talks that end
// well. A window with the form lies over most of it, so the opening is quiet,
// and what is seen is how it ends - by how he answered on the whole. The scene
// lies in no pool, like the favours, and its results are named by the verdict
// and which of its five wordings it was ('own3_0' ... 'mixed_4').

export const STAGE_TALK = { talk_day: { at: 'ceoSeat', cast: ['wichtig'], medium: null } };

const CHAIR = pic('foldchair', 'og5', 682, 141, { depth: 136 });
/** Signed: he gets up, with his copy. */
const UP = 'write/pen .0.9 idle/- stand look .0.4';

const ENDS = {
  // he has heard more than he wanted to know
  own: { m: `${UP} ~shrug say:0.8 .0.8 reach/paper .0.5 look/paper .1.2 l *30 @566,142 look/paper .1 nod`, wichtig: 'write/pen .0.8 look/pen sweat .1 write/pen .0.8 cross/- ... .1.4 look sad .1.6 write/pen .1 look/paper' },
  // agreed on everything, and no wiser
  house: { m: `${UP} reach/paper .0.5 look/paper ? .1.4 nod/paper .0.8 l *26 @566,142 look/paper ... .1.4 ~shrug`, wichtig: 'nod heart .1 write/pen .0.6 push/stamp .0.5 idle/- ~thumbs .1.2 look/paper heart .1.4 nod/paper' },
  // the names are written down, and the telephone is within reach
  other: { m: `${UP} sweat .0.8 reach/paper .0.5 idle/paper l *34 @566,142 look sweat .1 r look .0.8 l`, wichtig: 'write/pen .1 look/paper ! .0.8 push/- .0.4 call .0.6 say:1 .1.2 call say:0.8 ~point .1.2 idle/- look/paper' },
  mixed: { m: `${UP} reach/paper .0.5 look/paper .1.2 scratch/paper .0.8 l *28 @566,142 look/paper ? .1.2 idle/paper`, wichtig: 'look/paper .1 ? .1 look/paper .0.8 scratch/paper .0.8 write/pen .0.8 nod .0.6 look/paper ... .1.4 ~shrug' }
};
const after = Object.fromEntries(['own3', 'own2', 'house3', 'house2', 'other3', 'other2', 'mixed'].flatMap(key =>
  [0, 1, 2, 3, 4].map(i => [`${key}_${i}`, { things: [CHAIR], ...ENDS[key.replace(/\d$/, '')] }])));

export const ACTS_TALK = worded({
  talk_day: {
    view: { x: 706, z: 1.85 }, things: [CHAIR], people: { mueller: 'og5:686,140> sit' },
    m: 'look .1.2 say:0.8 .1.4 look ... .1.6 scratch .0.8 again', wichtig: 'look/paper .1.4 say:1 .0.8 write/pen .1 look/paper .1.2 again', after
  }
});
