import { pic } from './errand-things.js';
import { worded } from './words.js';

// The favours and the open accounts (the game's data_favours.js, 8.1). They
// are no events and belong to no pool: the game opens them from the idle
// floor and after the morning screen (src/engine/engine_favours.js), so their
// places stand here beside their scripts, as the tutorial's do. An id is
// `favour_<who>`, with `_<friend>` where somebody comes along, or
// `bill_<who>`; a friend's version is a scene of its own, because its text is.
//
// What an answer is called:
//   favour_*  `hook` the favour's catch, `free` that there is none (somebody
//             who likes him that much asks for nothing), `duo` with a friend;
//             a favour that has nothing to add goes on as it began
//   bill_*    `r` paid, `r0` paid with nothing left to take, or the id of
//             the colleague who settles it for him (the `peace` line)
//
// Egon with a locked answer and Frau Elster at a result come into the scene
// that is open already: HELPS below, sim/acts.js helpAct.
//
// Every one of them is told in two ways that take turns (the game's
// engine_favours.js tellOf), and the second is another story: it has a scene
// of its own, under the same id with a `_2` behind it.

const DESK = { x: 688, z: 1.95 }, WIDE = { x: 676, z: 1.75 };
/** The light turned down in the IT room. */
const DIMMED = { k: 'glow', floor: 'og2', x: 520, y: 18, w: 380, h: 172, col: '14,12,44', a: 0.34, steady: true, depth: 900 };
/** The boss's red car leaves the yard: from when, the clubs in it, and who
 *  sits in it ([who, where, since when]). */
const BOSS_AT = [['wichtig', 33]], BOTH_AT = [['wichtig', 33], ['markus', 18]];
const drivesOff = (from, clubs = true, heads = BOSS_AT) => {
  const way = [[from, 655], [from + 1.2, 672], [from + 4, 965]], car = { floor: 'eg', x: 655, y: 150, way };
  return [{ k: 'car', ...car, col: '#c0392b', depth: 150, heads, replaces: 'bossCar' }, ...(clubs ? [{ k: 'beltedclubs', ...car, depth: 150.2 }] : [])];
};
/** Whoever had an account to settle with him has no more to say, and goes. */
const beaten = '&them idle .2.4 ...:2 look .1.8 ~shrug:1.4 .1.6';
const goesOut = `${beaten} *44 @510,136 hide`;

const PLACES_2 = {
  favour_kevin_2: { at: 'kevinSeat', cast: ['kevin'] }, favour_kevin_chantal_2: { at: 'kevinSeat', cast: ['kevin'] },
  favour_chantal_2: { at: 'muellerSeat', cast: [] }, favour_chantal_kevin_2: { at: 'muellerSeat', cast: [] },
  favour_wichtig_2: { at: 'muellerSeat', cast: [] }, favour_wichtig_markus_2: { at: 'muellerSeat', cast: [] },
  favour_markus_2: { at: 'og1Door', cast: [], empty: true }, favour_markus_gabi_2: { at: 'og1Door', cast: [], empty: true }, favour_markus_wichtig_2: { at: 'og1Door', cast: [], empty: true },
  favour_gabi_2: { at: 'receptionDesk', cast: ['gabi'] }, favour_gabi_markus_2: { at: 'receptionDesk', cast: ['gabi'] },
  bill_kevin_2: { at: 'muellerSeat', cast: [] }, bill_chantal_2: { at: 'muellerSeat', cast: [] }, bill_egon_2: { at: 'muellerSeat', cast: [] },
  bill_wichtig_2: { at: 'muellerSeat', cast: [] }, bill_elster_2: { at: 'muellerSeat', cast: [] }, bill_markus_2: { at: 'og1Door', cast: [] },
  bill_gabi_2: { at: 'receptionDesk', cast: ['gabi'] }
};
// nobody walks through the corridor while the cupboard is open
export const STAGE_FAVOURS = {
  ...PLACES_2,
  favour_kevin: { at: 'kevinSeat', cast: ['kevin'] }, favour_kevin_chantal: { at: 'kevinSeat', cast: ['kevin'] },
  favour_chantal: { at: 'muellerSeat', cast: [] }, favour_chantal_kevin: { at: 'muellerSeat', cast: [] },
  favour_wichtig: { at: 'muellerSeat', cast: [] }, favour_wichtig_markus: { at: 'parkingCeo', cast: [] },
  favour_markus: { at: 'og1Door', cast: [], empty: true }, favour_markus_gabi: { at: 'og1Door', cast: [], empty: true }, favour_markus_wichtig: { at: 'og1Door', cast: [], empty: true },
  favour_gabi: { at: 'receptionDesk', cast: ['gabi'] }, favour_gabi_markus: { at: 'receptionDesk', cast: ['gabi'] },
  bill_kevin: { at: 'muellerSeat', cast: [] }, bill_chantal: { at: 'trainingSeats', cast: [] }, bill_egon: { at: 'muellerSeat', cast: [] },
  bill_wichtig: { at: 'muellerSeat', cast: [] }, bill_elster: { at: 'muellerSeat', cast: [] }, bill_markus: { at: 'muellerSeat', cast: [] },
  bill_gabi: { at: 'receptionDesk', cast: ['gabi'] }
};

// ---------- the cupboard with the customers' presents ----------
const CUPBOARD = { k: 'giftcupboard', floor: 'og1', x: 420, y: 122, depth: 118, opens: 2.2 };
const AT_CUPBOARD = {
  view: { x: 436, z: 2 }, things: [CUPBOARD], people: { markus: 'og1:472,130<' },
  m: '@398,134 r .2.4 !:1.6 .1 look .3 ~point:1.4 .2 loop look .3 scratch .1.6 again', markus: '@450,128 l reach .1 @472,130 l ~show say:1.4 cheer .1.2 cross .2 loop ~show:1.4 say:2 .3 again'
};
/** He has taken something, and it still says whose it was. */
const TAKEN = { things: [{ ...CUPBOARD, opens: 0 }], m: '@414,136 r reach .0.8 show/box .1.4 look/box ?:2 .3', markus: 'l ~thumbs say:2 .0.6 note:2 .2 cross' };

// ---------- what the second versions share ----------
const GATES = { ...CUPBOARD, gates: true, opens: 5.4 }, HUM = { k: 'tune', floor: 'og1', x: 440, y: 96, w: 40, depth: 700, lasts: 5 };
const SHOW = { view: { x: 436, z: 2 }, things: [GATES, HUM], people: { markus: 'og1:472,130<' }, m: '@398,134 r cross ?:2 .2 ~point:1.2 .0.6 ~point:1.2 .1.4 !:1.6 loop look .3 scratch .1.6 again' };
/** Taken: the hand shaken, and both of them look into the camera. */
const SHAKEN = {
  things: [{ ...GATES, opens: 0 }, { k: 'wallcam', floor: 'og1', x: 512, y: 74, depth: 3 }],
  m: '@414,136 r reach .0.8 show/box .0.8 idle/- push .0.3 idle .0.25 push .0.3 idle .0.25 push .0.3 idle .0.4 r cross ...:2 .3 look/box ?:1.6 .30',
  markus: '*46 @436,138 l ~cheer:1 say:1.2 push .0.3 idle .0.25 push .0.3 idle .0.25 push .0.3 idle .0.2 r ~cheer:1.6 heart:2.2 .2.6 loop idle .2 say:1.6 ~thumbs again'
};
const BOARD = { k: 'pinboard', floor: 'og2', x: 632, y: 130, depth: 128 };
const CLOTH = [{ k: 'clothtable', floor: 'og1', x: 392, y: 143, depth: 142 }, { k: 'backpack', floor: 'og1', x: 411, y: 126, depth: 142.2 }];
/** The bell at the end of the counter Gabi turns to when she turns away. */
const BELL = pic('bell', 'eg', 406, 120, { depth: 143 });
/** Müller's backpack on his desk, over the edge at his right hand. */
const ON_DESK = { k: 'backpack', floor: 'og2', x: 714, y: 117, depth: 134 };
const COUNTER_MIC = { k: 'hallmic', floor: 'eg', x: 440, y: 120, depth: 143 };
/** What a machine writes, over the machine. */
const writes = (floor, x, y, text, o = {}) => ({ k: 'sign', floor, x, y, text: [text, text], depth: 900, col: '#1c1f2b', ...o });
/** The boss with his ear on the telephone, until it rings. */
const ON_THE_PHONE = '+golfer phone/phone *36 say:1.4 @640,140 say:0.8 .0.1 !:1.4 .0.4 look/phone .0.9 say:0.6 phone/phone *46 l @560,136 hide';
/** Six people with a cake and a song (the second announcement). */
const PARTY = {
  extras: { p1: 'clerk1@eg:352,146> hidden *40 carry/cake', p2: 'gossip2@eg:330,140> hidden *40', p3: 'tobias@eg:322,150> hidden *40', p4: 'clerk2@eg:520,144< hidden *40', p5: 'hrclerk@eg:534,150< hidden *40' },
  p1: '.3.4 back carry/cake @372,146 say:2 loop nod/cake .1.4 carry/cake .1.6 note:2 .2 again', p2: '.4 back @354,140 clap .2 note:2.4 clap .3 loop idle .1.4 say:2 clap .3 again', p3: '.4.6 back @328,150 clap .3 loop ~cheer:1.4 .2 clap .2.4 again',
  p4: '.4 back @474,144 l clap .2.4 heart:2 loop clap .3 idle .1.4 say:1.6 again', p5: '.4.8 back @492,150 l show/card .2.4 say:1.6 loop note:2.4 clap .3 idle .1.4 again'
};
const PARTY_THINGS = [COUNTER_MIC, { k: 'tune', floor: 'eg', x: 370, y: 100, w: 90, depth: 900, late: 5.4 }];

export const ACTS_FAVOURS = worded({
  // 'zieht sich deine Tickets auf den Schirm und knackt mit den Fingern'
  favour_kevin: {
    things: [0, 1, 2].map(i => pic('paper', 'og2', 716, 100 + i * 3, { depth: 150, late: 0.8 + i * 0.5, lasts: 1.5, way: [[0, 716], [1.4, 628]] })),
    m: '^-2,4 r cross .3 ?:1.8 .3 look .2.4 loop cross .3 ~shrug .2 again', kevin: 'idle .0.4 cheer .0.6 idle say:1.2 typefast .3.4 idea typefast .3 ~thumbs .1.2 lean .2 loop typefast .4 ~thumbs .1.6 again',
    after: { free: { kevin: 'typefast .2.6 ~show/manual:2 say:1.4 .1 lean .3' } }
  },
  // she reads them to him, 'trauriges Gesicht', and films it
  favour_kevin_chantal: {
    view: { x: 596, z: 1.95 }, people: { chantal: 'og2:574,134> show/phone' },
    m: '^-44,6 r cross .4 ~shrug .3 loop look .3 cross .3 again', kevin: 'typefast .3 note typefast .4 ~thumbs .1.4 loop typefast .5 again',
    chantal: 'show/phone say:2.6 sad:2 .1.4 show/phone say:2 ~cheer .1.4 selfie/phone .2.4 heart:2 loop show/phone say:2.4 .1 selfie/phone .2 again'
  },
  // dimmed light, the unicorn blanket, the singing bowl: embarrassing, and it helps
  favour_chantal: {
    view: DESK, things: [DIMMED, { k: 'tune', floor: 'og2', x: 670, y: 104, depth: 901, late: 1.6 }], people: { chantal: 'og2:662,136> show/bowl' },
    m: '+unicorn idle sweat:2.4 .3 look .2.4 sleep .4 note:2.4 .60', chantal: 'show/bowl .1.6 say:2.4 .1.6 say:1.6 .2 loop show/bowl .4 say:1.6 again',
    after: {
      hook: { people: { wichtig: 'og2:548,138>' }, wichtig: '.2.4 *34 @620,142 r !:2 .1.4 phoneup/phone .1.8 idle/- .0.6 ~thumbs .1 *40 @548,138 hide', m: '+unicorn sleep .6.6 !:2 idle .0.4 sad .3 sleep .60' },
      free: { view: { x: 598, z: 1.6 }, m: '+unicorn .0.6 sleep .3 note:2.6 .60', extras: { c: 'clerk1@og2:462,136> hidden *40 talks' }, chantal: 'show/bowl .0.8 *48 @522,136 l idle/- cross .30', c: '.2.6 back @498,136 r .0.8 say:1 ?:1.6 .1.4 ~shrug .1 l @456,136 hide' }
    }
  },
  // with Kevin's loudspeakers it has a bass, and Egon knocks from below
  favour_chantal_kevin: {
    view: WIDE, shake: 0.5, line: { floor: 'og1', x: 706, y: 134 },
    things: [DIMMED, pic('speaker', 'og2', 620, 140, { depth: 140, big: true }), pic('speaker', 'og2', 746, 140, { depth: 140, big: true }), { k: 'tune', floor: 'og2', x: 632, y: 104, depth: 901 }, { k: 'tune', floor: 'og2', x: 756, y: 104, depth: 901, late: 0.5 }],
    people: { chantal: 'og2:664,142> show/bowl', kevin: 'og2:596,138> nod', egon: 'og1:706,134> raise/broom' },
    m: '+unicorn .0.6 sleep .3 note:2.6 .60', chantal: 'show/bowl .2 say:1.6 .2 loop ~cheer:1.4 .3 show/bowl .3 again', kevin: 'nod .3 ~thumbs .1.6 loop nod .5 again',
    egon: 'loop raise/broom .0.35 idle/broom .0.35 raise/broom .0.35 idle/broom .0.8 raise/broom .0.4 anger:1.6 idle/broom .1.2 again'
  },
  // a strategic exchange: the bag is over his shoulder already
  favour_wichtig: {
    view: DESK, people: { wichtig: 'og2:656,136> idle/clubs' }, things: drivesOff(5.6), shots: ['eg:704,112,1.75+4.8-4.8'],
    m: 'idle .0.6 !:1.6 .3 ~thumbs .6 lean note:3 .8 type', wichtig: 'say:2 look/watch .0.8 idle/clubs say:1 *50 @560,136 hide'
  },
  // Markus gets in behind and holds up a golf ball: an appointment with a customer
  favour_wichtig_markus: {
    view: { x: 676, z: 1.75, y: 110 }, things: drivesOff(5.4, true, [['wichtig', 33, 3.3], ['markus', 18, 4.9]]), people: { wichtig: 'eg:690,153< idle/clubs', markus: 'eg:640,153>' },
    m: '^-84,4 r cross .3 ?:2 .3.4 ~shrug .1.6 look .2 note:3 lean/- .30', wichtig: 'reach/golfbag .1 idle/- .1.4 reach .0.8 hide', markus: 'show/golfball say:1.8 .1.4 @662,152 reach/- .0.8 hide'
  },
  // 'Normalerweise nur für A-Kunden, Müller. Such dir eins aus.'
  favour_markus: { ...AT_CUPBOARD, after: { hook: { ...TAKEN, m: `${TAKEN.m} zzz:3 .2 sweat:2`, markus: 'l show/laptop say:3 ~point/laptop:1.4 say:3 loop show/laptop say:3 .0.6 ~point/laptop:1.4 .1 again' }, free: TAKEN } },
  // Gabi keeps watch: 'Wenn jemand fragt, seid ihr ein Meeting.'
  favour_markus_gabi: {
    ...AT_CUPBOARD, view: { x: 418, z: 1.75 }, people: { ...AT_CUPBOARD.people, gabi: 'og1:350,132<' },
    gabi: 'l look .2 r .0.8 say:1.4 l cross .2.4 loop l .2.6 r .1.2 l look .2 again', after: { duo: TAKEN }
  },
  // Dr. Wichtig sees the cupboard for the first time: 'Wir haben Geschenke?'
  favour_markus_wichtig: {
    ...AT_CUPBOARD, view: { x: 440, z: 1.8 }, people: { ...AT_CUPBOARD.people, wichtig: 'og1:500,134<' },
    wichtig: 'l !:2 .1 look .1.6 say:1.8 ?:2 cross .3 loop look .3 ~shrug .1.6 cross .2.4 again', after: { duo: TAKEN }
  },
  // half an hour on the telephone, and the whole house knows
  favour_gabi: {
    m: '^-36,2 r cross .3 ?:2 .8 look note:2 .3', gabi: 'lean .0.8 call say:2.4 heart:2 say:2 .1 say:2.4 loop call say:3 .0.8 again',
    extras: { c1: 'clerk1@og3:30,132> sit call owns', c2: 'clerk2@og3:112,132> sit call owns' }, c1: '.3 say:1.6 heart:2.6 .1 call say:2 again', c2: '.4.2 !:1.6 .0.8 say:1.6 heart:2.6 .1 say:2 again',
    shots: ['og3:78,110,1.75+3-3.8', 'ug:86,110,1.9+6.8-3.2'], people: { egon: 'ug:92,128> phone/phone' }, egon: '.7.4 !:1.4 .1 note:2.4 ~shrug .4'
  },
  // on the smokers' balcony Markus is at three interns already
  favour_gabi_markus: {
    m: '^-36,2 r cross .4 ?:2 .3 look .3 note:3 .4', gabi: 'lean .0.8 call say:2.4 heart:2 say:2 .1 loop call say:3 .0.8 again', line: { floor: 'roof', x: 424, y: 130, w: 100 },
    people: { markus: 'roof:408,130> idle/cigarette' }, extras: { s1: 'clerk1@roof:436,130< idle/cigarette', s2: 'gossip1@roof:454,134< idle/cigarette' },
    markus: 'say:2 ~show/cigarette:1.4 say:2 ~cheer/cigarette:1.4 .1 loop say:2.4 ~show/cigarette:1.4 .1.6 again', s1: '.3 !:2 .2 heart:2 .3 again', s2: '.4.4 heart:2 .3 ~shrug .2 again'
  },

  // ---------- the same favours, told the second way ----------
  // the bot has his face, and two people write back like never before
  favour_kevin_2: {
    m: '^-2,4 r !:1.8 .1 look .2.4 scratch .2 loop look .3 cross .2.4 ~shrug .1.6 again', kevin: '~show say:1.6 .0.4 typefast .1.6 cross .1.4 ~thumbs .2 loop lean .3 ~point:1.4 .2 again',
    extras: { c1: 'clerk1@og3:30,132> sit type owns', c2: 'clerk2@og3:112,132> sit type owns' }, c1: 'type .4.6 idle .0.8 heart:2.4 .2 type .3 again', c2: 'type .5.8 ~cheer:1.4 heart:2.2 .2 type .4 again', shots: ['og3:78,110,1.75+4.4-4.2'],
    after: {
      // somebody has switched it off, and now would like to know how to switch it on
      hook: { shots: ['og3:112,110,1.9+4.4-6'], c2: 'type .4.6 push .0.4 idle !:1.6 .1.2 push .0.4 idle .0.6 push .0.4 idle ?:2 scratch .1.6 idle loop push .0.4 idle .1.6 ?:2 .1 again' },
      free: { m: '^-2,4 r look .2.4 !:2 .1.4 ~shrug:1.8 .1.6 cross .2 loop look .3 ~shrug .3 again', kevin: '~show say:1.4 .0.6 lean .2.4 ~shrug:1.8 .1.6 loop lean .3 ~shrug .2.4 again' }
    }
  },
  // the viewers choose, and somewhere in the house a printer stops beeping
  favour_kevin_chantal_2: {
    view: { x: 596, z: 1.95 }, people: { chantal: 'og2:574,134> phoneup/phone' }, extras: { p: 'clerk2@og3:690,134>' }, things: [{ k: 'ringing', floor: 'og3', x: 722, y: 92, depth: 700, lasts: 9 }], shots: ['og3:704,110,1.95+7-4.6'],
    m: '^-44,6 r cross .3 ?:2 .3 look .3 ~shrug loop cross .3 look .3 again', kevin: '.0.6 l show/redcable .1.2 show/greycable .1.2 show/redcable .0.9 show/greycable .0.9 show/redcable !:1.6 ~cheer/redcable:1.2 .0.8 r push/redcable .0.6 idle/- .1 ~thumbs loop typefast .4 lean .2 again',
    chantal: 'phoneup/phone say:2.4 .1 say:2 .1.6 heart:2 say:1.4 .1 selfie/phone .2 loop phoneup/phone say:2 .1.6 selfie/phone .2.4 again', p: 'cross anger:2 .3 scratch .5.8 !:1.6 idle .0.6 ~cheer:1.6 heart:2 .30'
  },
  // a cactus that listens, and him who begins with the printer
  favour_chantal_2: {
    view: DESK, things: [pic('cactus', 'og2', 708, 117, { depth: 134, late: 1.7 })], people: { chantal: 'og2:662,136> show/cactus' },
    m: 'idle ?:2 .2.6 ~shrug .1.4 say:1.6 .1 say:2.4 scratch .1.4 idle say:3 sad:2 loop say:3 .0.6 ~show:1.4 say:2.4 .1 again', chantal: 'show/cactus say:1.4 reach/cactus .0.3 idle/- .0.6 say:1.2 ~thumbs .0.8 *40 @560,136 hide',
    after: {
      // the boss waits politely until he has finished about him
      hook: { people: { wichtig: 'og2:548,138>' }, wichtig: '.3 *34 @630,142 r !:1.6 cross .2.4 ...:2 .3 look/watch .1.2 cross .30', m: 'idle ?:2 .2 say:2.4 .0.4 ~point:1.6 say:3 .0.4 ~cross:1.6 say:2.4 .0.6 l !:2.2 sweat:2.6 .30' },
      // a sign on the door, and even he turns round before it
      free: { view: { x: 602, z: 1.42 }, things: [pic('cactus', 'og2', 708, 117, { depth: 134 }), { k: 'sign', floor: 'og2', x: 504, y: 92, text: ['MÜLLER\nÖFFNET SICH', 'MILLER IS\nOPENING UP'], depth: 3, paper: '#f7c6df', col: '#1c1f2b' }], people: { wichtig: 'og2:446,136>' }, wichtig: '.3.6 *34 @492,136 look .1.6 !:1.6 .0.6 ...:1.8 .1 l *50 @440,136 hide' }
    }
  },
  // the sea, a little jerky, and in the sand a printer
  favour_chantal_kevin_2: {
    view: WIDE, things: [{ k: 'seadream', floor: 'og2', x: 700, y: 84, depth: 900, late: 2, buries: 6.4 }, { k: 'wind', floor: 'og2', x: 640, y: 160, w: 60, dir: 1, paper: 0, depth: 900 }], people: { chantal: 'og2:662,142> show/dryer', kevin: 'og2:614,140> look/laptop' },
    m: '+goggles idle .1.4 !:1.8 .1.4 ~cheer:1.4 .2 ?:1.8 .1.4 loop push .0.4 idle .0.4 push .0.4 idle .0.4 push .0.4 idle .1.2 ~cheer:1.2 .1.4 again', chantal: 'show/dryer say:2 .2 loop show/dryer .3 say:1.4 again', kevin: '.1 say:1.2 look/laptop .2.4 !:1.8 typefast .2 look/laptop .1.4 sweat:2 loop look/laptop .3 ~shrug .2 again'
  },
  // 'Natürlich, Herr Vorstand!', and then it rings in his ear
  favour_wichtig_2: {
    view: { x: 660, z: 1.8 }, people: { wichtig: 'og2:560,138>' }, things: drivesOff(8.6, false), shots: ['eg:704,112,1.75+7.8-4.8'],
    m: 'type .1 idle .1.8 look ?:2 .1.8 !:1.6 .2 lean note:3 .8 type', wichtig: ON_THE_PHONE,
    after: {
      hook: { m: 'type .1 idle .1.8 look ?:2 .1.8 !:1.6 .1.6 lean note:3 .6 l idle sweat:2.6 .30', wichtig: `${ON_THE_PHONE} .4.6 back idle/- *34 r @640,140 show/paper idea:2.4 say:2.6 .0.6 ~point/paper:1.6 say:2 loop show/paper say:2.4 .1.6 again`, shots: ['eg:704,112,1.75+7.8-4.4'] },
      free: { shots: ['eg:704,112,1.75+10-4.8'], things: drivesOff(10.8, false), wichtig: ON_THE_PHONE.replace('l @560,136 hide', 'l @562,136 r idle/- .0.2 say:1.6 ~thumbs:1 .0.8 l @548,136 hide') }
    }
  },
  // a cooperation with a green area, and one golf shoe still in his hand
  favour_wichtig_markus_2: {
    view: DESK, people: { wichtig: 'og2:652,138> cross', markus: 'og2:624,136>' }, things: drivesOff(8.2, true, BOTH_AT), shots: ['eg:704,112,1.75+7.4-5'],
    m: 'idle ?:2 .3 look .2 ~shrug .2.4 lean note:3 .30', wichtig: '+golfer show/shoe .0.8 nod/shoe .2.2 !:1.4 show/shoe .1 *46 l @560,136 hide', markus: '~show say:2.4 .0.2 ~thumbs say:1 .0.2 *46 l @556,136 hide'
  },
  // door one or door two: he hums the music himself, and opens both
  favour_markus_2: {
    ...SHOW, markus: '~show say:1.6 l note:2.6 ~point:1.2 .0.4 note:2 *50 @452,128 l reach .0.6 cheer .1.2 @472,130 l show/phone say:1.4 loop show/phone .2.4 ~point/phone:1.4 say:2 again',
    after: {
      hook: { ...SHAKEN, m: `${SHAKEN.m.replace(' .30', '')} .1 zzz:2.6 .30`, markus: `${SHAKEN.markus.split(' loop ')[0]} l show/laptop say:2.4 loop show/laptop ~point/laptop:1.4 say:3 .0.6 again` },
      free: SHAKEN
    }
  },
  // Gabi has the key, and he stands beside it
  favour_markus_gabi_2: {
    ...SHOW, view: { x: 440, z: 1.9 }, things: [{ ...GATES, gates: false, opens: 2.8 }], people: { markus: 'og1:500,134<', gabi: 'og1:470,130<' },
    markus: '+red l cross sweat:2.4 .2.4 !:1.6 .1 point say:1.4 cross loop look sweat:2 .3 cross .2.4 again', gabi: 'show/key say:1.2 *46 @452,128 l reach/key .0.8 cheer/- .0.6 idle @470,130 l say:2 loop r ~shrug say:1.4 l .2 ~show say:1.6 .1.6 again',
    after: { duo: { ...SHAKEN, things: [{ ...GATES, gates: false, opens: 0 }, SHAKEN.things[1]], gabi: '.2.4 heart:2 r ~shrug .2 say:1.4 .30' } }
  },
  // the boss holds the door for the annual report, and the fourth one is it
  favour_markus_wichtig_2: {
    ...SHOW, view: { x: 430, z: 1.8 }, things: [{ ...GATES, gates: false, opens: 1 }, { k: 'flashes', floor: 'og1', x: 374, y: 104, depth: 900, at: [2.6, 5.2, 7.8, 10.6] }], people: { markus: 'og1:360,138> phoneup/phone', wichtig: 'og1:478,130< reach' },
    m: '@412,136 l idle .0.8 ~thumbs:1 .1.6 ...:1.4 ~thumbs:1 .1.6 sweat:2 ~thumbs:1 .1.4 cheer .1 heart:1.6 .1.6 idle loop r look .3 l ~thumbs .2 again', markus: 'phoneup/phone .11.4 ~thumbs/phone say:1.4 loop look/phone .2.4 phoneup/phone .2 again', wichtig: 'l reach .3.4 say:1.6 .1.4 say:1.6 .1.2 ~point:1.4 say:1.2 loop reach .4 cross .2 again',
    after: { duo: { ...SHAKEN, things: [{ ...GATES, gates: false, opens: 0 }, SHAKEN.things[1]], wichtig: 'l cross .2.4 say:1.6 ~thumbs .30' } }
  },
  // a birthday that is not his, and the whole house comes
  favour_gabi_2: {
    ...PARTY, things: PARTY_THINGS, view: { x: 420, z: 1.75 }, m: '^-36,2 r ?:2 .2.6 !:2 look .2.4 l scratch .2 ~shrug loop r ~thumbs .3 l note:2 .3 again', gabi: 'lean .0.6 idle say:3 heart:2 .1 say:1.4 note:2.4 .2 loop ~show:1.4 say:1.6 .3 note:2.4 .2 again',
    after: { hook: { extras: { c: 'gossip1@og3:112,132> sit owns' }, shots: ['og3:112,110,1.9+8.4-5'], c: '.8.6 !:1.4 .0.6 sad:3 .2 cross anger:2 .30' } }
  },
  // she collects for the appendix, he for the anniversary
  favour_gabi_markus_2: {
    view: { x: 424, z: 1.8 }, people: { markus: 'eg:476,140< show/hat' }, extras: { a: 'clerk1@eg:346,146> talks', b: 'gossip2@eg:516,146< talks' },
    m: '^-36,2 r ?:2 .2 look .2.4 l .1 r scratch .1.6 !:1.8 loop show/teddy heart:2 .3 show/money .2.4 again', gabi: 'l show/coins say:2 sad:2 .1 say:1.6 loop show/coins .2 say:2 r .0.6 ?:1.6 .1.4 l again', markus: '~cheer/hat:1.2 say:2 .1 r show/hat .1.4 l say:1.6 loop show/hat .2 say:2 money:2 .1.4 again',
    a: '.1 sad:2 .1 show/coins .1 push .0.4 idle/- .1 heart:2 .30', b: '.1.4 ~cheer:1.4 .0.6 show/money .1 *40 @498,146 push .0.4 idle/- ~thumbs .30'
  },

  // ---------- the open accounts ----------
  // one button for everybody, large and red
  bill_kevin: {
    view: DESK, people: { kevin: 'og2:660,136>' }, extras: { c1: 'clerk1@og3:30,132> sit owns', c2: 'clerk2@og3:112,132> sit owns', c3: 'tobias@og3:194,132> sit owns' }, shots: ['og3:112,110,1.7+4.2-4.6'],
    m: 'idle ?:2 .2.4 !:2 .6 type .2 sweat:2 .3 idle .1.6 loop type .3 idle .1.4 again', kevin: '~show say:2 ~cheer .1.6 cross .5 loop ~shrug .2 cross .4 again',
    c1: 'type .4 push .0.3 type .0.5 push .0.3 type .0.5 push .0.3 heart:2 .1 again', c2: 'type .5 push .0.3 !:1.6 type .0.8 push .0.3 type .1.6 again', c3: 'type .5.6 push .0.4 note:2 type .0.6 push .0.4 .1.4 again',
    after: { r: { m: 'typefast .4.6 lean .1 ~thumbs .2 type', kevin: 'look .2.4 sad:2 .1.4 ~shrug say:1.6 .2 cross' } }
  },
  // a circle of chairs, and one in the middle with his name on it
  bill_chantal: {
    view: { x: 634, z: 1.8 }, things: [{ k: 'woodchair', floor: 'og4', x: 606, y: 146, depth: 145 }, { k: 'sign', floor: 'og4', x: 602, y: 131, text: ['MÜLLER', 'MILLER'], depth: 145.2, col: '#1c1f2b', paper: '#f6e27a' }],
    people: { chantal: 'og4:584,128> idle/clipboard', lena: 'og4:636,142< sit', tobias: 'og4:684,142< sit' }, extras: { a: 'clerk1@og4:660,142< sit', b: 'hrclerk@og4:648,152< sit idle/paper', c: 'gossip2@og4:672,152< sit', d: 'clerk2@og4:704,146< idle/paper' },
    m: '^-92,6 r .1.4 ?:2 .2 sweat:2.4 .3 scratch .1.6 loop idle .3 sweat:2 .3 again', chantal: '~show say:2.4 l say:1.6 r .1.4 loop say:2.4 ~show .2 again', a: 'cross .5 again', d: 'look/paper .2.4 .2 again',
    after: {
      r: {
        m: '@596,148 r .0.2 @606,146 r sit idle .1 sweat:2.4 .4 sad:2.4 .4 shiver .3 idle', chantal: '.3 write/clipboard .30', a: '.3.4 point say:2 cross .30', b: '.5 clap .1 idle/paper .1.4 say:2 .4', c: '.4.6 nod .2 .3 point say:2 cross .30',
        lena: '.4.6 nod .2 idle .4 ~shrug .30', tobias: '.4.6 nod .2.4 idle .30', d: '.7 look/paper .1.4 ~shrug .30'
      }
    }
  },
  // kneeling before the desk: a dot on the backpack, a dot on the cup
  bill_egon: {
    view: { x: 700, z: 1.95, y: 113 }, things: [{ k: 'backpack', floor: 'og2', x: 664, y: 143, depth: 143, dot: 2.4 }, { k: 'stickers', floor: 'og2', x: 690, y: 132, depth: 133, at: [[36, -20, 6.4]] }],
    people: { egon: 'og2:652,147>' }, m: 'idle ?:2 .2.6 !:2 .3 look .2 loop idle .3 cross .2.4 again',
    egon: 'kneel write/clipboard .1.4 push .0.8 idle .0.6 say:1.2 stand *40 @724,147 l kneel reach .0.8 idle .0.6 write/clipboard .2 loop say:2 write/clipboard .2.4 again',
    after: {
      r: { things: [{ k: 'backpack', floor: 'og2', x: 664, y: 143, depth: 143, dot: 0 }, { k: 'stickers', floor: 'og2', x: 690, y: 132, depth: 133, at: [[36, -20], [14, -33, 1.6], [22, -14, 2.4], [38, -9, 3.2]] }], m: 'cross .4 zzz:2.4 .3 lean .30', egon: '*48 @724,147 l kneel show/ties .1 say:1.6 .0.6 say:1.6 .0.4 ?:2 scratch/- .1.4 loop show/ties say:2 .1.4 scratch/- .1.2 again' }
    }
  },
  // his chair stands beside Müller's, and he sits in it already, with coffee
  bill_wichtig: {
    view: DESK, things: [{ k: 'leatherchair', floor: 'og2', x: 658, y: 131, depth: 130 }], people: { wichtig: 'og2:658,131> sit idle/mug' },
    m: 'type .2 idle ?:1.6 .1.4 type .2.4 sweat:2 .2 loop type .3 idle .1 again', wichtig: 'drink/mug .1.4 idle/mug say:2.4 .1 point/mug say:1.8 loop idle/mug .1.4 say:2.4 drink/mug .1.4 idle/mug ~point/mug:1.2 say:1.6 again',
    after: { r: { m: 'type .0.6 idle .0.8 type .0.6 idle .0.8 sweat:2 type .0.6 idle .1 anger:2 type .30', wichtig: '!:1.4 say:1.6 write/clipboard .2.6 idle/clipboard say:1.4 loop write/clipboard .2.4 idle/clipboard .1 say:1.6 again' } }
  },
  // all his excuses of the quarter, printed, filed and marked
  bill_elster: {
    view: DESK, things: [{ k: 'pic', p: 'folders', floor: 'og2', x: 706, y: 117, depth: 134 }], people: { elster: 'og2:662,136>' },
    m: 'idle !:2 .2 look .2.4 sweat:2.4 .2 ~shrug .3 loop look .3 sweat:2 .3 again', elster: 'cross .1 point say:2.4 cross .1.6 say:2 .1 loop ~point:1.4 say:2 cross .2.6 again',
    after: {
      r: { m: '~show say:1.8 .1 sweat:2.4 .3 look .30', elster: '...:2 say:1 .1 write/redpen .30' },
      // nothing left to strike out: the folder goes to the boss
      r0: {
        things: [], line: { floor: 'og5', x: 742, y: 128, w: 110 }, people: { wichtig: 'og5:748,126< sit look' }, extras: { up: 'elster@og5:664,132> carry/folder *40' },
        m: '~show say:1.6 .1.4 !:2 .2 sad:2.4 .30', elster: 'reach .0.8 carry/folder .0.4 *50 @560,136 hide', up: '.4 @706,132 r show/folder .1.4 say:1.6 idle/- .30', wichtig: 'look .6.6 !:2 reach .0.8 look/paper .2 anger:2.4 .30'
      }
    }
  },
  // the backpack open on the table, Markus beside it in his coat, and in his
  // hand the pen from the last time
  bill_markus: {
    view: DESK, things: [{ ...ON_DESK, open: true }], people: { markus: 'og2:740,138<' },
    m: 'idle !:1.8 .2 ?:2 .3 cross .2 loop look .3 cross .2.4 again', markus: '+overcoat say:2 reach .1 look/box .1.4 idle/- ~show/pen:2 .2.4 loop reach .1 idle say:2 .1 again',
    after: {
      r: { shots: ['og2:470,110,1.95+5.4-6'], m: '~shrug say:1.4 .1 sad:2.4 .8 look .30', markus: '~thumbs say:1.2 reach .0.6 carry/box *64 @478,128 l phone/phone say:2.4 note:2 say:2.4 loop say:2.4 .1 again' },
      r0: { m: 'look .3 zzz:3 .3 sleep .4 !:1.4 idle .2 zzz:3 sleep .30', markus: 'reach .1 ?:1.8 idle/- .0.8 ~shrug loop say:3 ~show:1.4 say:2.6 ~point:1.4 again' }
    }
  },
  // the hall falls silent as he comes, and Gabi polishes the bell
  bill_gabi: {
    silent: true, view: { x: 424, z: 1.9 }, things: [BELL], extras: { a: 'clerk1@eg:344,146>', b: 'gossip2@eg:362,144<' },
    m: '^92,4 l *22 >62,2 l ?:2 .2.8 sweat:2.4 .3 loop look .3 idle .2.4 again', gabi: 'l wash .5.6 idle .0.6 say:2 .1 say:1.4 wash .3 loop wash .4 say:1.4 .1 again',
    a: 'say:1.6 .0.2 !:1.6 r cross .30', b: '.1.4 say:0.8 r ...:2.4 look .30',
    after: { r: { things: [BELL, { k: 'palmtalk', floor: 'eg', x: 420, y: 90, depth: 900, late: 1.6, every: 1.6 }], view: { x: 390, z: 1.75 }, m: '~show say:1.6 .0.8 *40 @324,134 r .1.4 !:2 .1 sad:2.4 .30', gabi: 'l ~shrug .1 call say:2.6 .0.4 say:2.4 loop say:2.6 .0.6 again', a: '.5 say:1.6 .30', b: '.6.6 heart:2 .30' } }
  }
});

// ---------- the accounts, told the second way ----------
Object.assign(ACTS_FAVOURS, worded({
  // the machines write their tickets themselves
  bill_kevin_2: {
    view: DESK, people: { kevin: 'og2:660,136>' }, shots: ['og2:118,110,2+3-2.3', 'og2:426,98,2+5.3-2.3', 'og2:333,98,2+7.6-2.6'],
    things: [writes('og2', 424, 80, 'PAPER JAM.\nAGAIN.\nWHY ME.', { late: 5.3, lasts: 3 }), writes('og2', 333, 66, 'ARE YOU AWAKE?', { late: 7.6, lasts: 3.4 })],
    m: 'idle ?:2 .2.6 !:2 look .3 sweat:2 .3 type .2 loop type .2.4 idle .1.4 again', kevin: '~show say:2.4 ~cheer .1.6 cross .5 loop ~shrug .2 cross .4 again',
    after: { r: { shots: ['og3:333,98,1.9+3.4-2.4', 'eg:333,98,1.9+5.9-2.4'], things: [{ k: 'ringing', floor: 'og3', x: 333, y: 64, depth: 900 }, { k: 'ringing', floor: 'eg', x: 333, y: 64, depth: 900 }], m: 'typefast .4.6 sweat:2 .1 lean .1.6 type', kevin: 'look .2.4 sad:2 .1.4 ~shrug say:1.6 .2 cross' } }
  },
  // 'Was ich Müller schon immer sagen wollte'
  bill_chantal_2: {
    view: { x: 660, z: 1.85 }, things: [BOARD], people: { chantal: 'og2:614,142>' }, m: '^-10,8 stand l ?:2 .2 look .2.4 !:1.8 .2 scratch .1.6 loop look .3 cross .2.4 again', chantal: '~show say:2.4 .0.8 show/pen say:1.4 cross/- .2 loop ~thumbs .3 say:1.6 .2 again',
    after: {
      // a glass of water, and somebody new with a pen every few minutes
      r: {
        things: [{ ...BOARD, every: 2.6 }, { k: 'waterglass', floor: 'og2', x: 710, y: 117, depth: 134, late: 2 }], extras: { a: 'clerk1@og2:548,140> hidden *40 talks', b: 'gossip2@og2:548,144> hidden *40 talks' },
        m: 'l look .1.4 sad:2 .0.8 home idle r .2 sweat:2.4 .4 ~shrug loop type .2.4 l idle .1.6 r sweat:2 again', chantal: '*46 @668,142 r show/glass say:1 push/glass .0.4 idle/- .0.6 say:1.2 l *40 @606,142 r cross .30',
        a: '.3 back @650,142 l write/pen .1.6 r idle/pen look/pen ...:2 .2 l *40 @556,140 hide', b: '.6.6 back @658,144 l write/pen .2 r look/pen ...:2.4 .30'
      }
    }
  },
  // the scanner has to be tried out: the backpack, the cup, and then him
  bill_egon_2: {
    view: { x: 700, z: 1.95, y: 113 }, things: [{ k: 'backpack', floor: 'og2', x: 672, y: 143, depth: 143, dot: 2 }, { k: 'stickers', floor: 'og2', x: 690, y: 132, depth: 133, at: [[36, -20, 5.4]] }, writes('og2', 646, 116, 'UNKNOWN ITEM.', { late: 0.9, lasts: 2.2 }), writes('og2', 730, 90, 'UNKNOWN ITEM.', { late: 4, lasts: 2 }), writes('og2', 700, 90, 'FURNITURE, USED.', { late: 6.8, lasts: 5 })],
    people: { egon: 'og2:658,147>' }, m: 'idle ?:2 .3 look .2 !:1.6 .2.4 ...:2 .1 loop idle .3 cross .2.4 again',
    egon: 'crouch show/scanner .1.5 reach/- .0.6 idle .0.2 stand *46 @724,147 l show/scanner .1.4 reach/- .0.5 idle .0.2 *46 @706,147 l show/scanner .1.6 ?:1.8 look/scanner .1.4 loop show/scanner .1.6 look/scanner say:1.6 again',
    after: {
      r: { things: [{ k: 'backpack', floor: 'og2', x: 672, y: 143, depth: 143, dot: 0 }, { k: 'stickers', floor: 'og2', x: 690, y: 132, depth: 133, at: [[36, -20], [14, -33, 5], [22, -14, 6.2], [38, -9, 7.4]] }], m: 'cross .3 ~shrug .2 zzz:2.4 .3 lean .30', egon: 'show/scanner say:1.6 .0.4 idle/- .0.4 write/clipboard .2.6 idle/clipboard ...:1.8 .1 loop write/clipboard .3 look/clipboard .1.4 scratch/clipboard .1.2 again' }
    }
  },
  // the new intern in his leather chair, who would like to know what that is
  bill_wichtig_2: {
    view: DESK, things: [{ k: 'leatherchair', floor: 'og2', x: 658, y: 131, depth: 130 }], people: { wichtig: 'og2:658,131> sit' },
    m: 'type .2 idle ?:1.8 .2 look .2.4 ...:2 .1 loop type .3 idle .2 again', wichtig: '+badge ~show say:2.4 .0.6 point say:1.6 .1.4 idle loop ~point:1.6 say:1.6 .2.4 again',
    after: { r: { m: 'type .1.6 idle .1.4 ~point:1.2 say:0.8 type .2 idle anger:2 stand .1.4 sit type .30', wichtig: '+badge !:1.4 say:1.2 write/clipboard .2.4 idle/clipboard point/clipboard say:1.4 write/clipboard .2.2 point/clipboard say:1.4 loop write/clipboard .2.4 idle/clipboard ?:1.8 .1 ~point/clipboard:1.4 say:1.4 again' } }
  },
  // the photo of a garden, and no dog in it
  bill_elster_2: {
    view: DESK, people: { elster: 'og2:662,136>' }, m: 'idle !:2 .2 look .2.4 sweat:2.4 .3 scratch .1.6 loop look .3 sweat:2 .3 again', elster: 'show/photo say:2.4 .1 push/photo .0.4 show/photo say:1.6 cross/- .1.6 loop ~point:1.4 say:2 cross .2.6 again',
    after: {
      // so big: she measures it
      r: { m: 'l shrug say:1.6 .2.4 !:1.4 .1.4 sweat:2.4 idle .1 r look .30', elster: '...:1.8 .1 show/ruler *34 @672,138 r push/ruler .1.6 look/ruler .1.2 say:1 write/clipboard .30' },
      r0: {
        line: { floor: 'og5', x: 742, y: 128, w: 110 }, people: { wichtig: 'og5:748,126< sit look' }, extras: { up: 'elster@og5:664,132> show/photo *40' },
        m: 'l shrug say:1.4 .1.4 !:2 .2 r sad:2.4 .30', elster: 'reach/photo .0.8 idle/photo .0.4 *50 l @560,136 hide', up: '.4 @706,132 r show/photo .1.4 say:1.6 idle/- .30', wichtig: 'look .6.6 reach .0.8 look/photo .1.6 ?:2.4 .2 look/photo .30'
      }
    }
  },
  // everything must go: his backpack on a white cloth, and a queue before it
  bill_markus_2: {
    view: { x: 420, z: 1.8 }, things: CLOTH, people: { markus: 'og1:424,128<' }, extras: { lady: 'lady@og1:390,148> inspect talks', a: 'clerk1@og1:366,142> talks', b: 'gossip1@og1:346,144> talks', c: 'clerk2@og1:326,142> talks' },
    m: '^24,8 l *22 >10,8 l !:2 .1.4 ?:2 .2 cross .2 loop look .3 cross .2.4 again', markus: '~cheer:1.2 say:2.4 ~point:1.4 .1 say:2 loop l ~show say:2.4 .1 cross .1.6 ~thumbs:1.2 say:1.4 again', lady: 'inspect .3 ?:1.6 .1 inspect .2 loop reach .0.7 inspect .3 again', a: 'look .3 loop cross .3 look .2.4 again', b: '.2 say:1.4 .2 loop idle .3 say:1.6 .2 again',
    after: {
      r: { m: '~point say:1.4 .1.6 l look/paper .2 ...:2 .1 sad:2 look/paper .30', markus: 'r ~shrug say:2 .0.4 show/paper say:1.2 push/paper .0.3 idle/- ~thumbs .1 loop l ~show say:2.4 money:2 .1.6 again', lady: '.4 carry/box heart:1.8 .0.8 l *40 @312,150 hide', a: 'look .5 *30 @384,146 r inspect .30' },
      // nothing anybody wants, and whose fault that is, on a flip chart
      r0: { things: [...CLOTH, { k: 'flipboard', floor: 'og1', x: 446, y: 140, late: 3, lines: [['MÜLLER'], ['MILLER']], under: 2, depth: 141 }], m: '~point say:1.4 .0.4 *34 @494,146 l ...:2 look .2.4 sad:2.4 zzz:2 .30', markus: 'l reach .1 idle ?:1.8 ~shrug say:1.4 .0.6 r *40 @438,130 r write/pen .2 l point/pen say:2.4 loop ~point/pen:1.4 say:3 .1 again', lady: 'inspect .1.6 idle ~shrug .1.4 r look .30', a: 'cross .5 look nod .2 loop look .3 nod .2 again', b: '.5.4 look .30', c: '.6 zzz:2.4 .2 look .30' }
    }
  },
  // one colleague and nobody else, and the light at the microphone is on
  bill_gabi_2: {
    view: { x: 420, z: 1.9 }, things: [{ ...COUNTER_MIC, on: true }], extras: { a: 'gossip2@eg:386,144> talks', c1: 'clerk1@og3:30,132> sit owns', c2: 'clerk2@og3:112,132> sit owns' }, people: { wichtig: 'og5:748,126< sit look' }, shots: ['og3:78,110,1.75+3.4-3.2', 'og5:730,110,1.95+6.6-3.4'],
    m: '^72,4 l *22 >30,4 l ?:2 .2.4 !:2 sweat:2.4 .3 loop look .3 cross .2 again', gabi: 'l whisper say:2.4 .0.4 whisper say:2.4 .0.6 ~shrug whisper say:2 loop whisper say:2.6 .1 again', a: '.2 !:1.6 heart:2 .2 look .1.6 !:1.6 loop look .3 !:1.6 .2 again',
    c1: 'type .3.8 idle !:1.8 .1.2 cross .0.8 sad:2 .30', c2: 'type .4.6 idle !:1.4 .0.8 ~cheer:1.4 .30', wichtig: 'look .7 ?:1.6 .0.8 !:1.8 sweat:2 .30',
    after: {
      // a crackle, and then nothing: on the second floor somebody looks for the accordion
      r: { silent: true, things: [COUNTER_MIC], extras: { s: 'clerk1@og2:440,138<' }, shots: ['og2:420,110,1.9+4.6-6'], m: '*34 @456,142 l push .0.4 idle .1.4 ...:2 .1 sweat:2.4 .30', gabi: 'idle .1 !:1.6 r look .2 ~shrug say:1 .30', a: 'look .1.6 ...:2 .30', s: '.4.6 l crouch look .1.6 stand *34 @400,138 l crouch look .1.4 ?:2 stand scratch .30' }
    }
  }
}));

// ---------- somebody settles it for him ----------
// Whoever owes him a favour comes in and says so in their own way, and the
// one with the account has no more to say. Written from the `peace` lines.
/** What each of them does, on the way in already (sim/acts.js enter). */
export const PEACE = {
  // 'Glaubt mir jeder, Bro.'
  kevin: () => [['say', 1.6], ['gest', 'shrug', 1.8], ['wait', 2], ['say', 1], ['gest', 'thumbs', 1.4]],
  // a picture with a soft focus, and after the thirtieth like there is no way back
  chantal: () => [['pose', 'phoneup', 'phone'], ['wait', 1.4], ['emote', 'heart', 2.4], ['pose', 'selfie', 'phone'], ['wait', 2.2], ['pose', 'idle', null], ['say', 1.4]],
  // the key to the heated toilet
  egon: () => [['pose', 'show', 'key'], ['say', 1.6], ['wait', 1.2], ['pose', 'idle', null], ['gest', 'thumbs', 1.6], ['say', 1]],
  // a round mail: we are a family
  wichtig: () => [['pose', 'chat', 'phone'], ['wait', 2.4], ['pose', 'point', null], ['say', 1.8], ['pose', 'cross'], ['emote', '!', 2]],
  // seven years of coffee money, with interest
  elster: () => [['pose', 'write', 'clipboard'], ['wait', 2.4], ['pose', 'show', 'clipboard'], ['say', 1.8], ['pose', 'idle', 'clipboard'], ['wait', 1]],
  // a subscription, to what he does not know himself yet
  markus: () => [['pose', 'show', 'paper'], ['say', 1.8], ['emote', 'money', 2.2], ['pose', 'idle', null], ['gest', 'thumbs', 1.6]],
  // it was the intern
  gabi: () => [['pose', 'phone', 'phone'], ['say', 2], ['pose', 'idle', null], ['wait', 0.6], ['say', 1.2], ['emote', '?', 2.2], ['gest', 'shrug', 1.6]],

  // and the second way: two energy drinks, and a quarter of an hour of nothing
  kevin_2: () => [['pose', 'show', 'can'], ['wait', 1.2], ['pose', 'push', 'can'], ['wait', 0.4], ['ground'], ['pose', 'idle', 'can'], ['wait', 2], ['pose', 'drink', 'can'], ['wait', 1.4], ['pose', 'idle', 'can'], ['wait', 30]],
  // the quarrel on a slip, and a match to it
  chantal_2: () => [['pose', 'write', 'pen'], ['wait', 1.8], ['pose', 'show', 'paper'], ['say', 1.6], ['pose', 'show', 'burning'], ['wait', 1.4], ['emote', '!', 1.6], ['pose', 'raise', 'burning'], ['wait', 1.2], ['speed', 60], ['off']],
  // 'Kommt mal mit.'
  egon_2: () => [['gest', 'point', 1.4], ['say', 1.4], ['wait', 0.6], ['speed', 44], ['off']],
  // a project of its own, whose first meeting nobody finds
  wichtig_2: () => [['pose', 'write', 'clipboard'], ['say', 1.8], ['wait', 0.8], ['gest', 'show', 1.6, 'clipboard'], ['say', 1.8], ['pose', 'look', 'phone'], ['wait', 1.8], ['emote', '?', 2.2], ['pose', 'scratch', null], ['wait', 1.6], ['pose', 'look', 'phone'], ['wait', 30]],
  // in triplicate
  elster_2: () => [['pose', 'show', 'papers'], ['say', 1.8], ['pose', 'push', 'papers'], ['wait', 0.4], ['pose', 'cross', null], ['wait', 5], ['emote', '...', 2], ['wait', 1.6], ['pose', 'reach'], ['wait', 0.6], ['pose', 'idle', 'papers'], ['gest', 'thumbs', 1.6], ['wait', 30]],
  // twenty per cent less trouble, if they sign now
  markus_2: () => [['pose', 'show', 'paper'], ['say', 2], ['gest', 'cheer', 1.2], ['wait', 0.6], ['pose', 'look', 'watch'], ['wait', 1], ['pose', 'show', 'pen'], ['say', 1.2], ['wait', 1.6], ['pose', 'idle', null], ['emote', 'money', 2.2], ['gest', 'thumbs', 1.6]],
  // coffee, the door shut, and forty minutes of her sister
  gabi_2: () => [['pose', 'show', 'mugs'], ['say', 1.4], ['pose', 'idle', 'mug'], ['say', 3], ['gest', 'show', 1.4, 'mug'], ['say', 3], ['pose', 'drink', 'mug'], ['wait', 1.2], ['pose', 'idle', 'mug'], ['loop'], ['say', 3.2], ['wait', 0.6], ['gest', 'show', 1.4, 'mug'], ['say', 2.6], ['again']]
};
/** What else belongs to a peace, whoever had the account: `owner` is what
 *  they do before they have no more to say, `look` whose figure they have,
 *  `later` by how many seconds they, and what follows them out, go later. */
const BESIDE = {
  kevin_2: () => ({ silent: true, later: 7.9, owner: '.2.4 &them idle/can .2 drink/can .1.4 idle/can .2.4 idle/-' }),
  // and then the whole house stands in the yard
  chantal_2: () => ({ owner: '.2.4 &them .1.8 !:1.6 .1', shots: ['eg:640,112,1.6+7.6-7'], extras: { y1: 'clerk1@eg:586,140>', y2: 'gossip1@eg:612,150>', y3: 'hrclerk@eg:660,144<', y4: 'clerk2@eg:690,152<', y5: 'lady@eg:636,146<' }, y1: '.8 say:2 look .30', y2: '.8.6 ?:2 .1 ~shrug .30', y3: 'cross .9 say:1.6 .30', y4: '.10 look/phone .30', y5: '.8.4 zzz:1.6 cross .30' }),
  // the three of them with a cupboard, down, and up again
  egon_2: (look, out) => ({
    alone: true, owner: `look .2.2 stand &them .1.6 *44 @${out} hide`, shots: ['ug:410,110,1.8+5-8.4'], things: [{ k: 'cupboard', floor: 'ug', x: 440, y: 132, depth: 131, way: [[5, 470], [8.6, 372], [10.6, 372], [13.4, 440]] }],
    extras: { t1: 'egon@ug:492,136< carry *27', t2: `${look}@ug:448,140< carry *27`, t3: 'mueller@ug:424,138< carry *27' }, t1: '.5 @394,136 l .1 ?:1.6 .0.4 r *25 @462,136 .30', t2: '.5 @350,140 r .1 scratch .1 carry *25 @418,140 .30', t3: '.5 @326,138 r .1.4 ~shrug .0.6 carry *25 @394,138 .30'
  }),
  elster_2: () => ({ later: 9.6, owner: '.2.4 &them .2.4 write/clipboard .1.2 idle/clipboard .0.6 write/clipboard .1.4 ...:2 idle/clipboard .1.6 idle/-' }),
  markus_2: () => ({ later: 7.6, owner: '.2.4 &them .3.4 write/clipboard .1.6 idle/-' }),
  gabi_2: () => ({ later: 9.9, owner: '.2.4 &them .0.8 idle/mug .3 drink/mug .1.4 idle/mug zzz:2.4 .2.6 idle/-' })
};
/** What is left of a bill once it has been settled: who had it turns to
 *  whoever does it (`&them`, who `stands` there), and goes, with whatever they
 *  had brought. `first` is the way over to them, for whoever is not there. */
const SETTLED = {
  bill_kevin: { stands: [632, 138], kevin: `.2.2 ${goesOut}` }, bill_wichtig: { stands: [616, 141], first: '.1.2 stand idle/- *48 @640,141', wichtig: `.0.4 ${goesOut}` },
  bill_egon: { stands: [622, 140], things: [{ k: 'backpack', floor: 'og2', x: 664, y: 143, depth: 143 }], first: '.0.4 stand idle/- *48 @650,141', egon: goesOut }, bill_elster: { stands: [634, 138], things: [], elster: `reach .0.6 carry/folder .1.4 &them .3.4 ...:2 .1.4 *44 @510,136 hide` },
  bill_markus: { stands: [632, 140], things: [ON_DESK], first: '.0.4 idle/- *48 @660,140', markus: goesOut },
  bill_chantal: { stands: [558, 132], view: { x: 618, z: 1.6 }, m: '*34 @532,148 r .0.6 heart:2 .30', chantal: '.2.4 &them .2 heart:2 ~cheer .1.6 say:2 .30', a: '.3 clap .3 idle .30', b: '.3.4 clap .3 idle .30', c: '.3.2 clap .3 idle .30' },
  bill_gabi: { stands: [390, 146], m: 'l look .3 heart:2 .30', gabi: '.2.2 &them idle .2.4 ...:2 look .1.8 ~shrug .1.4 l wash .30', a: '.0.6 *34 @300,146 hide', b: '.0.8 *34 @300,148 hide' },
  bill_kevin_2: { stands: [632, 138], things: [], kevin: `.2.2 ${goesOut}` }, bill_chantal_2: { stands: [554, 146], things: [{ ...BOARD, way: [[0, 632], [7.6, 632], [8.9, 590], [13.2, 400]] }], first: '.0.4 idle/- *40 @580,146', chantal: `.1.4 ${beaten} *44 @430,138 hide` },
  bill_egon_2: { stands: [622, 140], things: [{ k: 'backpack', floor: 'og2', x: 672, y: 143, depth: 143 }], first: '.0.4 stand idle/- *48 @650,141', egon: goesOut }, bill_wichtig_2: { stands: [616, 141], first: '.1.2 stand idle/- *48 @640,141', wichtig: `.0.4 ${goesOut}` },
  bill_elster_2: { stands: [634, 138], elster: `reach .0.6 idle/photo .1.4 &them .3.4 ...:2 .1.4 *44 @510,136 hide` },
  // and Müller has his backpack again
  bill_markus_2: { stands: [456, 134], things: [CLOTH[0], { ...CLOTH[1], lasts: 7.4 }], m: 'l look .5.4 heart:2 *34 @426,150 l reach .0.7 idle/rucksack .1 *30 @488,144 l .30', markus: '.2.2 &them idle .2.4 ...:2 look .1.8 ~shrug:1.4 .30', lady: '.3 ~shrug .1 l *40 @312,150 hide', a: '.3.2 l *40 @308,142 hide', b: '.3 l *40 @306,144 hide', c: '.2.8 l *40 @304,142 hide' },
  bill_gabi_2: { stands: [394, 146], things: [COUNTER_MIC], m: '*34 @446,148 l look .3 heart:2 .30', gabi: '.2.2 &them idle .2.4 ...:2 look .1.8 ~shrug .30', a: '.0.6 *34 @300,146 hide' }
};
/** Where whoever goes along with Egon leaves the picture. */
const OUT = { bill_chantal: '530,140', bill_chantal_2: '430,138', bill_markus_2: '478,128', bill_gabi: '500,138', bill_gabi_2: '500,138' };
for (const [id, part] of Object.entries(SETTLED)) for (const peace of Object.keys(PEACE)) {
  const helper = peace.split('_')[0], who = id.split('_')[1];
  if (helper === who) continue;
  const { owner, alone, things, later = 0, ...beside } = BESIDE[peace]?.(who, OUT[id] ?? '510,136') ?? {}, { stands, first = '', ...left } = part;
  const own = `${first} ${owner ? (alone ? owner : `${owner} ${left[who]}`) : left[who]}`.replaceAll('&them', `&${helper}`);
  if (later && left.things) left.things = left.things.map(th => (th.way ? { ...th, way: th.way.map(([t, x]) => [t && t + later, x]) } : th));
  (ACTS_FAVOURS[id].after ??= {})[peace] = { ...worded({ x: { ...left, ...beside, [who]: own, ...(things ? { things: [...(left.things ?? ACTS_FAVOURS[id].things ?? []), ...things] } : {}) } }).x, enters: helper, peace, stands };
}

// ---------- into a scene that is open ----------
/** Egon: 'greift in den Blaumann ... Hat man dabei.' `prop` is what he
 *  hands over; with the catch he stays and begins with the heating of 1980.
 *  Frau Elster: takes the case with the tips of her fingers and stamps it. */
export const HELPS = {
  egon: [({ prop, hook }) => [['pose', 'scratch'], ['wait', 0.4], ['pose', 'show', prop], ['say', 1], ['wait', 0.6], ['pose', 'idle', null],
    ...(hook ? [['wait', 1], ['emote', 'note', 2], ['say', 2.6], ['pose', 'point'], ['say', 2], ['pose', 'idle'], ['loop'], ['say', 3], ['gest', 'show', 1.4], ['wait', 1.2], ['again']] : [['gest', 'thumbs', 1.6], ['wait', 30]])],
  // he turns his pockets out: a folding rule, half a sandwich, and at the
  // bottom of them it. With the catch the pump of 1980, and how it sounded
  ({ prop, hook }) => [['pose', 'scratch'], ['wait', 0.35], ['pose', 'show', 'ruler'], ['wait', 0.55], ['pose', 'show', 'bread1'], ['wait', 0.55], ['pose', 'scratch', null], ['wait', 0.25], ['pose', 'show', prop], ['say', 1], ['wait', 0.6], ['pose', 'idle', null],
    ...(hook ? [['pose', 'show', 'bread1'], ['say', 1.4], ['loop'], ['emote', 'note', 1.6], ['pose', 'push', 'bread1'], ['wait', 0.3], ['pose', 'idle', 'bread1'], ['wait', 0.3], ['pose', 'push', 'bread1'], ['wait', 0.3], ['pose', 'idle', 'bread1'], ['say', 2], ['pose', 'shiver', 'bread1'], ['wait', 1.4], ['pose', 'idle', 'bread1'], ['say', 1.6], ['again']]
      : [['wait', 0.5], ['speed', 44], ['off']])]],
  elster: [({ hook }) => [['pose', 'reach'], ['wait', 0.7], ['pose', 'show', 'paper'], ['say', 1.4], ['pose', 'push', 'stamp'], ['wait', 0.35], ['pose', 'idle', 'stamp'], ['wait', 0.35], ['pose', 'push', 'stamp'], ['wait', 0.5], ['pose', 'idle', null],
    ...(hook ? [['wait', 0.6], ['pose', 'write', 'redpen'], ['say', 1.8], ['wait', 1], ['pose', 'idle', null]] : [['emote', 'heart', 2], ['say', 1.4]]), ['wait', 30]],
  // without her glasses she cannot read it, and what she cannot read goes
  // into the slot, where something hums
  ({ hook }) => [['pose', 'reach'], ['wait', 0.6], ['pose', 'look', 'paper'], ['wait', 0.8], ['pose', 'show', 'spectacles'], ['say', 1.8], ['pose', 'push', 'paper'], ['wait', 0.9], ['pose', 'idle', null], ['wait', 0.8], ['say', 1.2],
    ...(hook ? [['emote', '!', 1.6], ['gest', 'shrug', 1.4], ['say', 1.4]] : [['pose', 'whisper'], ['say', 1.6], ['emote', 'heart', 2], ['pose', 'idle', null]]), ['wait', 30]]]
};
/** What one of them has set down beside them, `dx` from where they stand. */
export const LAID = { elster: [null, { k: 'pic', p: 'shredder', dx: 14 }] };
/** Who comes along with them: Frau Elster books it as a loan, Egon takes the
 *  original down to the stove. */
export const ALONG = {
  elster: [() => [['pose', 'write', 'clipboard'], ['wait', 3], ['say', 1.4], ['pose', 'idle', 'clipboard'], ['wait', 30]],
    // the receipt is with her already, and it is yesterday's
    () => [['wait', 2.6], ['pose', 'show', 'paper'], ['say', 1.6], ['pose', 'push', 'stamp'], ['wait', 0.35], ['pose', 'idle', 'stamp'], ['wait', 30]]],
  egon: [() => [['wait', 3.4], ['pose', 'carry', 'paper'], ['say', 1.2], ['speed', 40], ['off']],
    // 'Welches Original?'
    () => [['pose', 'bite', 'paper'], ['wait', 1.4], ['pose', 'idle', null], ['wait', 1.8], ['emote', '?', 2.4], ['say', 1], ['gest', 'shrug', 1.4], ['wait', 30]]]
};
/** Seconds the answer waits for what Egon hands over, by which way it is told. */
export const HANDED = [1.9, 3.6];
