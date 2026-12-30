import { thing } from './acts-kit.js';
import { words, worded } from './words.js';

// He has said it, and now he has to do it (the game's engine/engine_excuses.js).
// Every one of the forty excuses has a place and a scene of its own, written from
// what data_alibis.js says he did (`done`): change that text, and the picture
// tells the old one. The scene he ran from is seen first, with whoever stood in
// front of him (fleeAct, sim/acts.js); then the picture goes where he goes.
//
// They lie in no pool, like the favours: found by id, `excuse_` and the name the
// excuse has in engine/excuses.js.

const FRIDGE = (o = {}) => thing('fridgeopen', 'og2', 17, 121, o);
const CROOKED = (o = {}) => thing('blindaskew', 'og2', 763, 88, { depth: 1, ...o });
/** His desk: the top of it is at 117. */
const onDesk = (p, x, o = {}) => thing('pic', 'og2', x, 117, { p, depth: 136, ...o });
const ROLL = (p, o = {}) => thing('pic', 'washroom', 159, 92, { p, depth: 125, ...o });
const SOCKET = (x, o = {}) => thing('pic', 'og4', x, 104, { p: 'wallsocket', depth: 3, ...o });
const PENS = [704, 708, 712, 716];

/** What he does as he says it, and off; on the telephone he hangs up first. */
export const FLEES = { room: words('~point:0.9 say:1 .0.5'), call: words('say:1 .0.2 idle/- ~shrug:0.6 .0.4') };
/** And whoever he leaves standing there, by how they take it (engine/excuses.js TAKES). */
export const TOOK = {
  likes: words('look .0.7 nod heart .0.7 ~thumbs .1.4'),
  buys: words('look .0.8 nod .0.8 ~shrug .1.2'),
  doubts: words('look .0.7 cross ? .2'),
  again: words('look .0.5 cross anger .1 ~point:0.8 .1')
};
/** So long the scene he ran from is looked at, in seconds. */
export const FLIGHT = 2.7;

/** Excuse → where it is done, and who is there. `empty` where nobody else is. */
export const STAGE_EXCUSES = Object.fromEntries(Object.entries({
  lasagne: { at: 'fridge' }, sockets: { at: 'trainingScreen', empty: true }, microwave: { at: 'micro' }, desk: { at: 'muellerSeat' },
  windows: { at: 'beanbag' }, soymilk: { at: 'fridge' }, decaf: { at: 'coffee' }, pigeon: { at: 'iwin' },
  wastepaper: { at: 'ctrB' }, sunburn: { at: 'plasticPlant' }, rissole: { at: 'waiting' }, throat: { at: 'plasticPlant' },
  fengshui: { at: 'printer' }, hello: { at: 'hallMid' }, blind: { at: 'iwin' }, scissors: { at: 'muellerSeat' },
  noodles: { at: 'parking' }, static: { at: 'printer' }, spelling: { at: 'fridge' }, clock: { at: 'meetingTable', empty: true },
  bless: { at: 'hallMid' }, tube: { at: 'white' }, notepad: { at: 'archiveShelves' }, water: { at: 'coffee' },
  earlobe: { at: 'muellerSeat' }, cushion: { at: 'hallMid' }, signature: { at: 'muellerSeat' }, iron: { at: 'basket' },
  cooler: { at: 'cooler' }, jacket: { at: 'coat' }, punch: { at: 'muellerSeat' }, eye: { at: 'muellerSeat' },
  radiator: { at: 'iwin' }, clips: { at: 'muellerSeat' }, roll: { at: 'washCabins', empty: true, dress: { open: 1 } }, mug: { at: 'sink' },
  shredder: { at: 'basket' }, soap: { at: 'washSink1', empty: true }, shoe: { at: 'muellerSeat' }, pens: { at: 'muellerSeat' }
}).map(([id, o]) => [`excuse_${id}`, { cast: [], ...o }]));

export const ACTS_EXCUSES = worded(Object.fromEntries(Object.entries({
  // ---------- food ----------
  // five lids pressed shut, and something in one of them answers
  lasagne: { things: [FRIDGE(), thing('fridgetalks', 'og2', 19, 84, { depth: 108, late: 5.2, lasts: 1.8 })], m: 'l reach .0.5 push/tupper .0.4 push/tupper ! .0.5 ~thumbs:0.8 .0.9 push/tupper .0.4 push/tupper .0.6 ! idle/tupper .0.8 ? shiver/tupper .0.8 loop look/tupper .1.4 push/tupper .0.5 idle/tupper .1.2 again' },
  // it is turned round, and behind it hangs Egon's answer
  microwave: { things: [thing('microwave', 'og2', 156, 105, { off: true, depth: 108 }), thing('note', 'og2', 163, 97, { col: '#f2e27a', depth: 109, late: 1.9 })], m: 'l push .0.5 tinker .0.7 push .0.5 bent look ? .0.8 stand ! .0.6 cross .1.2 loop look ... .1.4 ~shrug .1.6 bent .0.8 stand cross .1.4 again' },
  // both sides are heard, and the door is shut very quietly
  soymilk: { things: [FRIDGE({ lasts: 9 }), thing('fridgetalks', 'og2', 19, 84, { depth: 108, late: 1.4, lasts: 5 })], m: 'l reach .0.5 look .1.4 nod .0.7 ... look .1 nod .0.6 ~point say:1.4 look .1.2 push .0.5 idle whisper say:0.8 .0.6 loop look .1.6 r look .1 l nod .0.8 again' },
  // two doubles against the one cup without anything
  decaf: { m: 'r reach .0.5 show/mug .0.5 drink/mug .1.1 push/mug .0.4 reach/- .0.5 show/mug .0.4 drink/mug .1.1 ! idle/mug .0.5 loop shiver/mug .0.7 look/mug .0.4 l look/mug ? .0.8 r shiver/mug ! .0.6 idle/mug .0.6 again' },
  // on the bench by the reception, with a hand on the matter
  rissole: { people: { mueller: 'eg:492,119> sit' }, view: { x: 470, z: 1.9 }, m: 'scratch sweat .1 idle ... .1.2 loop shiver ! .0.8 scratch .0.9 idle ... .1.6 ~shrug say:0.8 cross .1.4 idle sweat .1.2 again' },
  // the wrong van, waved into its place, and it stands very well there
  noodles: {
    people: { mueller: 'eg:650,150>' }, view: { x: 706, z: 1.55, y: 118 }, things: [thing('van', 'eg', 700, 164, { parcels: true, col: '#f4f4ef', stripe: '#c0884a', dir: -1, depth: 164, way: [[0.3, 850], [3.4, 742], [4.2, 742], [5.6, 696]] })],
    m: 'r raise .0.4 wave .0.8 ~point:0.8 wave .1.1 <12 r wave .0.8 raise .0.5 ! cheer .0.6 thumbs heart .1.2 loop look .1.4 ? scratch .0.9 ~thumbs .1.6 again'
  },
  // behind the machine stands no water, but Heinz's cup
  water: { people: { mueller: 'og2:98,125>' }, m: 'r crouch look/torch .0.8 look/torch ... .0.8 reach .0.6 stand show/mug ! .0.8 loop look/mug .1.1 ? .0.7 l look/mug .0.7 r idle/mug .0.9 ~shrug/mug .1.5 again' },
  // slowly, with his back to the door
  mug: { m: 'l wash/mug .1.4 look/mug anger .0.9 wash/mug .1.2 r look .0.8 l show/mug .0.7 loop wash/mug .1.6 look/mug .0.7 r look ... .0.9 l wash/mug anger .1.2 again' },

  // ---------- the house ----------
  // fourteen along the wall, and the ninth is painted on
  sockets: {
    people: { mueller: 'og4:556,126>' }, view: { x: 600, z: 1.75 }, things: ['kicker@og4:534,145,146', SOCKET(566), SOCKET(580), SOCKET(594), SOCKET(608, { p: 'drawnsocket' }), SOCKET(652), SOCKET(666)],
    m: 'r look/clipboard .0.4 ~point/clipboard:0.6 .0.7 >12 r ~point/clipboard:0.6 .0.7 >26 r ~point/clipboard:0.6 .0.7 write/clipboard .0.6 >42 r look/clipboard ? .0.6 crouch reach/clipboard .0.8 ! .0.6 stand loop look/clipboard .0.9 scratch/clipboard .0.7 write/clipboard .1.2 r look/clipboard .0.8 again'
  },
  // a window, from inside, with the sleeve, and the view is the bins
  windows: { people: { mueller: 'og1:214,126>' }, view: { x: 206, z: 2 }, things: [thing('pic', 'og1', 200, 87, { p: 'bintall', depth: 1, late: 3.4 }), thing('pic', 'og1', 217, 87, { p: 'bintall', depth: 1, late: 3.6 }), thing('sparkle', 'og1', 198, 56, { w: 30, h: 26, late: 3, lasts: 4 })], m: 'l wash .1.1 look .0.4 wash .1.2 <6 l wash .0.8 look ! .0.8 ... .0.8 loop wash .0.8 look .1.2 ~shrug .1.4 cross .1.4 again' },
  // neither up nor down but askew, until his head hangs the same way
  blind: { extras: { a: 'clerk1@og2:716,140> hidden *30' }, things: [thing('blinddown', 'og2', 763, 88, { depth: 1, lasts: 1.7 }), CROOKED({ late: 1.7 })], m: 'l reach .0.7 push .0.4 reach .0.5 ! .0.5 look ? .0.9 reach .0.5 push .0.5 bent look .0.9 loop bent heart .1.6 stand scratch .0.8 look .1.1 again', a: '.4.2 back @746,136 r look sad .1.4 nod .0.8 say:1 l @690,142 hide' },
  // two minutes fast: he waits underneath until it is right
  clock: { people: { mueller: 'og1:552,126<' }, view: { x: 562, z: 1.95, y: 94 }, m: 'l look .1 show/watch .0.7 look/watch .0.7 cross/- .1.2 loop look .1.3 show/watch .0.6 ? .0.6 cross/- .1.4 ... look .1.2 ~shrug .1.4 again' },
  // no baton, only a ruler, and the lamp keeps time
  tube: { view: { x: 566, z: 1.9, y: 92 }, things: [thing('glow', 'og2', 540, 46, { w: 62, h: 5, col: '230,246,255', a: 0.5, depth: 700 })], m: 'r show/ruler .0.6 raise/ruler note .0.5 cheer/ruler .0.4 raise/ruler .0.3 point/ruler .0.4 raise/ruler .0.3 loop cheer/ruler .0.4 point/ruler .0.4 raise/ruler note .0.4 point/ruler .0.3 cheer/ruler .0.5 look/ruler ? .0.8 raise/ruler .0.6 again' },
  // four cups, nine bubbles, and the witness was thirsty himself
  cooler: { people: { mueller: 'og2:470,130<' }, extras: { a: 'clerk2@og2:434,127> *30' }, view: { x: 452, z: 2 }, m: 'l look/clipboard .0.8 write/clipboard .0.8 look/clipboard .0.8 write/clipboard .0.7 look/clipboard .0.8 <14 l reach .0.4 drink/mug .1.2 ! idle/mug .0.5 >0 l write/clipboard sweat .0.8 loop look/clipboard .1.4 write/clipboard .0.6 again', a: 'r reach .0.4 drink/mug .1.2 idle/mug .0.4 look/mug ? .0.8 l *30 @340,130 hide' },
  // a promise that somebody comes next week
  radiator: { people: { mueller: 'og2:784,126<' }, view: { x: 770, z: 2.1 }, m: 'l kneel reach .0.6 whisper say:1.6 idle .0.6 ... .0.8 nod .0.6 loop whisper say:1.4 idle .0.8 reach .0.9 idle heart .1.2 look ... .1 again' },
  // eleven strokes, and he stands in it up to the elbows
  soap: { view: { x: 74, z: 2.2 }, things: [thing('foam', 'washroom', 56, 101, { w: 16, depth: 125, late: 2.6 })], m: 'r push .0.25 idle .0.2 push .0.25 idle .0.2 push .0.25 look .0.5 push .0.2 idle .0.2 push .0.2 idle .0.2 push .0.3 ! +suds wash .0.8 loop look ... .0.9 wash .1.4 shiver .0.5 ? look .0.8 again' },

  // ---------- the office ----------
  // one hand on the edge, so that it does not go any further
  desk: { people: { mueller: 'og2:672,134>' }, m: 'r push .1.2 look .0.6 loop push .1 l look/watch .0.8 ? .0.6 r push/- .1 idle cross .0.9 l look .1 anger .0.8 r again' },
  // straight, and straight again, until it is a postage stamp
  scissors: { things: [thing('snippets', 'og2', 668, 139, { w: 34, n: 22, depth: 141, late: 1.2 })], m: 'show/scissors .0.5 tinker/paper .0.7 look/paper .0.5 tinker/paper .0.7 look/paper ? .0.4 tinker/paper .0.7 show/mail heart .1 loop look/mail .1.2 tinker/scissors .0.8 show/mail .0.9 again' },
  // the form for the empty pages is thicker than they are
  notepad: { people: { mueller: 'ug:806,128>' }, view: { x: 826, z: 1.95 }, extras: { a: 'clerk2@ug:852,128<' }, things: [thing('paperstack', 'ug', 822, 140, { w: 15, high: 26, depth: 141 })], m: 'r look .0.4 say:0.8 look/clipboard ? .0.8 write/clipboard .1 loop write/clipboard .1.2 look/clipboard ... .0.8 write/clipboard .1 sweat .0.6 again', a: 'l show/papers .0.6 push/papers .0.4 idle/- cross .1.4 ~point say:1 cross .1.6 loop look .1.6 cross .1.6 nod .0.6 again' },
  // eighteen of them, and the twelfth is Dr. Wichtig's
  signature: { things: [onDesk('papers', 698)], m: 'write/pen .0.6 look/paper .0.4 write/pen .0.6 look/paper .0.4 ? write/pen .0.6 show/paper ! .0.9 loop look/paper .0.8 ~cheer:0.6 .0.6 write/pen .1 l look sweat .0.8 r write/pen .0.8 again' },
  // confetti of several financial years, and a good word
  punch: { things: [onDesk('holepunch', 704), thing('confetti', 'og2', 696, 117, { w: 44, n: 30, top: 100, inks: ['#f4f4ef', '#e1e8ee', '#f2e27a'], late: 1.1 })], m: 'push .0.3 idle .0.2 push .0.3 ! .0.7 look .0.6 whisper say:1.2 nod .0.6 loop push .0.3 idle heart .1.2 whisper say:1 look .1.2 again' },
  // by size, then by angle, and one of them fits nowhere
  clips: { things: [thing('crumbs', 'og2', 698, 117, { w: 34, depth: 136 })], m: 'tinker/clip .1.2 look/clip .0.6 push .0.4 tinker/clip .1.1 show/clip ? .0.9 loop look/clip .0.9 push .0.5 tinker/clip .1.2 show/clip .0.6 ... idle/- .0.6 again' },
  // he keeps an eye on it, and feeds it a holiday
  shredder: { people: { mueller: 'og2:640,140>' }, view: { x: 652, z: 2 }, things: ['greyshredder@og2:662,141,141', thing('snippets', 'og2', 656, 143, { w: 24, n: 16, depth: 142, late: 3.4 })], m: 'r ground look .1.4 nod .0.6 look/paper .0.6 push/paper .0.5 idle/- heart .0.8 ! .0.5 loop look .1.4 sweat .0.8 look .1.2 l look .0.7 r again' },
  // half a degree, and then somebody borrows one
  pens: { things: [...PENS.slice(0, 3).map(x => onDesk('penup', x)), onDesk('penup', PENS[3], { lasts: 6 })], people: { kevin: 'og2:626,140>' }, m: 'look/ruler .0.6 tinker/ruler .1 look/ruler .0.6 tinker/ruler .0.8 idle/- heart .1.6 .0.8 ! l look anger .1 r loop look .1 tinker/ruler .0.9 l look ... .0.9 r again', kevin: 'look/phone .3 idle/- *44 @664,139 r reach .0.8 show/pen .0.6 l idle/pen *30 @622,140 l look/pen .1.4 r idle/pen .2 again' },

  // ---------- the body ----------
  // the furthest corner, the collar up, and a gift from a distance
  throat: { extras: { a: 'clerk1@og2:700,142> *40', b: 'clerk2@og2:690,139> hidden *44' }, view: { x: 812, z: 1.7 }, things: ['candy@og2:806,142,142+6'], m: '+scarf l cough .0.8 shiver .0.8 loop look .1.2 cough .0.8 shiver .0.7 ... cross .1.4 again', a: '@790,142 look ! .0.5 l *70 @640,144 hide', b: '.3 back @800,139 r crouch push/candy .0.8 idle/- stand .0.2 l *78 @640,142 hide' },
  // eyes down along the corridor, and then the copier
  static: { people: { mueller: 'og2:474,132<' }, view: { x: 436, z: 1.95 }, things: [thing('zap', 'og2', 420, 108, { depth: 700, late: 2.9, lasts: 0.7 }), thing('sheets', 'og2', 404, 118, { dir: -1, floorY: 139, depth: 138, late: 3.8 })], m: 'l reach .0.3 =-14 .0.3 =-28 .0.3 *30 @432,128 l push .0.3 ! shiver .0.9 loop look ... .1 scratch .0.8 look/paper .1.2 ? .0.7 idle/- again' },
  // everybody gets one, the copier too
  bless: { people: { mueller: 'og2:352,134>' }, view: { x: 396, z: 1.75 }, extras: { a: 'clerk1@og2:376,136<', b: 'hrclerk@og2:470,138<' }, m: 'r nod say:0.8 .0.6 @404,130 r nod say:0.7 .0.7 r @448,134 r nod say:0.8 .0.5 loop l look ? .1 r look .1 nod say:0.7 .0.8 again', a: 'look ? .1.4 ~shrug .1.6 scratch .1 loop look .1.8 cross .1.6 again', b: 'look/phone .3.4 look/phone ? .0.8 ~shrug/phone .1.4 again' },
  // headphones without music, and a question what he is listening to
  earlobe: { people: { kevin: 'og2:622,140<' }, m: 'show/headphones .0.6 +headphones scratch/- .1.6 sleep .1.6 .0.8 l look ? .0.8 ~shrug .1.2 r loop scratch .1.6 sleep .2 again', kevin: 'look/phone .2.4 idle/- *36 @662,139 r look ? .0.6 say:1.2 .1.4 ... look .0.8 l *30 @622,140 loop l look/phone .2.4 r look/phone ? .1.4 again' },
  // under the shirt it goes through the house, and somebody holds the door
  cushion: { people: { mueller: 'og2:356,136>' }, view: { x: 420, z: 1.7 }, extras: { a: 'hrclerk@og2:466,130<' }, m: '+cushion r scratch .0.6 *17 @444,138 r look ! .0.8 sweat ~shrug .1.2 @492,138 loop l look .1 r scratch .1.4 idle .0.8 again', a: 'look/phone .1.4 look/- ! .0.6 cheer heart .1 clap .1.2 ~point say:1.2 loop r wave .0.8 idle heart .1.6 again' },
  // down on the floor until the fright is over; then the stove
  iron: { people: { mueller: 'og2:752,136>' }, view: { x: 752, z: 2 }, m: 'r shiver .0.5 ground sweat .1.2 idle .1.2 ... .1 heart .1.2 ! shiver .0.8 loop scratch sweat .1.4 idle .1.4 ? look .1.2 again' },
  // the left one shut, the list read with the right one
  eye: { m: 'scratch .0.8 look .0.7 ! shiver .0.6 scratch ? .0.8 loop look .1.1 shiver .0.5 scratch .1.2 lean zzz .1.8 idle again' },
  // out of the shoe comes a paper clip, and it stays off
  shoe: { things: [thing('pic', 'og2', 668, 139, { p: 'loneshoe', depth: 140, late: 4 })], m: 'l show/shoe .0.5 push/shoe .0.3 show/shoe .0.3 push/shoe .0.3 idle/- show/clip ! .0.9 loop look/clip ? .1 lean/- heart .2.2 idle .0.8 again' },

  // ---------- what nobody can check ----------
  // six minutes, until the pigeon tilts its head; then its relief comes
  pigeon: { things: ['pigeon@og2:786,88,3-8', 'pigeon@og2:770,88,3+8.6'], view: { x: 786, z: 2.1 }, m: 'l look .2 ... .1 scratch .0.4 look .1.4 bent .1.2 stand ! .1 look .1.6 ? .0.8 loop look .2.2 sweat cross .1.2 look .1.4 again' },
  // onions, tape, 'call her': there he stops reading
  wastepaper: { things: ['paperbin@og2:458,140,140'], m: 'r crouch reach .0.6 stand show/paper .0.6 look/paper ? .0.8 look/paper ... .1 ! .0.6 idle/paper sad .1.2 loop look/paper .1 l look/paper .0.8 r push/paper .0.6 idle/- .1 reach .0.5 again' },
  // leaf by leaf, and underneath it is much greener than he thought
  sunburn: { things: [thing('sparkle', 'og2', 872, 90, { w: 22, h: 26, depth: 700, late: 3.4 })], view: { x: 862, z: 2.1 }, m: 'r look sad .0.8 push/glassspray .0.5 push/glassspray .0.4 wash/hanky .0.9 push/glassspray .0.4 wash/hanky .0.8 ! .0.6 look/- heart .1.2 loop wash/hanky .1.1 look/- .1.2 push/glassspray .0.5 again' },
  // round and round until the current is right, and it is right at the copier
  fengshui: { people: { mueller: 'og2:456,132<' }, view: { x: 432, z: 1.95 }, m: 'raise .0.4 r .0.5 l .0.5 r .0.5 <12 raise l .0.4 r .0.4 <28 raise l .0.5 r idle ... cross .1.6 loop sleep .2 look .1 cross heart .1.6 again' },
  // somebody at the other end calls back
  hello: { view: { x: 420, z: 1.7 }, extras: { a: 'tobias@og2:510,138>' }, m: 'l yell say:0.7 look .0.9 r yell say:0.7 look ? .1.4 >20 r yell say:0.7 .1 loop l look .1 yell say:0.7 look ... .1.6 r look .0.8 again', a: 'r look .1.6 yell say:0.7 .0.8 l look ? .1 r yell say:0.7 .1.2 again' },
  // the hand on the note and the names on the yoghurts
  spelling: { things: [FRIDGE()], m: 'l look/paper .0.7 reach .0.5 look/yoghurt .0.8 look/paper ... .0.8 reach .0.5 look/yoghurt ! .0.8 loop look/paper .0.9 look/yoghurt .0.9 drink/yoghurt .0.8 cross/yoghurt anger .1.2 again' },
  // three hooks on, two back
  jacket: { m: 'r reach .0.5 show/hoodie .0.5 <16 l reach/hoodie .0.6 look/- ? .0.8 reach .0.4 idle/hoodie >0 r reach/hoodie .0.6 look/- .0.8 loop scratch ... .1.1 reach .0.5 show/hoodie .0.6 reach/hoodie .0.6 idle/- look .1.4 again' },
  // hung the right way round, hands washed, and it hangs wrong again
  roll: { people: { mueller: 'washroom:146,127>' }, view: { x: 128, z: 2.2 }, things: [ROLL('rollunder', { lasts: 1.6 }), ROLL('rollover', { late: 1.6, lasts: 3.9 }), ROLL('rollunder', { late: 5.5 })], m: 'r look ? .0.6 reach .1 ~thumbs .0.8 *44 @82,126 l wash .1.6 r look ! .1.1 *26 @144,127 r loop look ... .1.2 scratch .1 l look .1 r cross shiver .1.2 again' }
}).map(([id, row]) => [`excuse_${id}`, row])));
