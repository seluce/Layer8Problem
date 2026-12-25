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

const DESK = { x: 688, z: 1.95 }, WIDE = { x: 676, z: 1.75 };
/** The light turned down in the IT room. */
const DIMMED = { k: 'glow', floor: 'og2', x: 520, y: 18, w: 380, h: 172, col: '14,12,44', a: 0.34, steady: true, depth: 900 };
/** The boss's red car leaves the yard: from when, and the clubs in it. */
const drivesOff = (from, clubs = true) => {
  const way = [[from, 655], [from + 1.2, 672], [from + 4, 965]], car = { floor: 'eg', x: 655, y: 150, way };
  return [{ k: 'car', ...car, col: '#c0392b', depth: 150, replaces: 'bossCar' }, ...(clubs ? [{ k: 'beltedclubs', ...car, depth: 150.2 }] : [])];
};
/** Whoever had an account to settle with him has no more to say, and goes. */
const beaten = 'look ... .1.8 ~shrug:1.4 .1.6';
const goesOut = `${beaten} *44 @560,136 hide`;

export const STAGE_FAVOURS = {
  favour_kevin: { at: 'kevinSeat', cast: ['kevin'] }, favour_kevin_chantal: { at: 'kevinSeat', cast: ['kevin'] },
  favour_chantal: { at: 'muellerSeat', cast: [] }, favour_chantal_kevin: { at: 'muellerSeat', cast: [] },
  favour_wichtig: { at: 'muellerSeat', cast: [] }, favour_wichtig_markus: { at: 'parkingCeo', cast: [] },
  favour_markus: { at: 'og1Door', cast: [] }, favour_markus_gabi: { at: 'og1Door', cast: [] }, favour_markus_wichtig: { at: 'og1Door', cast: [] },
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
      free: { view: { x: 630, z: 1.7 }, m: '+unicorn .0.6 sleep .3 note:2.6 .60', extras: { c: 'clerk1@og2:532,136> hidden *40 talks' }, chantal: 'show/bowl .1.4 *40 @566,134 l idle/- cross .30', c: '.2.4 back @546,136 r .0.8 say:1 ?:1.6 .1.4 ~shrug .1 l @532,136 hide' }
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
    view: DESK, people: { wichtig: 'og2:656,136> idle/golfbag' }, things: drivesOff(5.6), shots: ['eg:704,112,1.75+4.8-4.8'],
    m: 'idle .0.6 !:1.6 .3 ~thumbs .6 lean note:3 .8 type', wichtig: 'say:2 look/watch .0.8 idle/golfbag say:1 *50 @560,136 hide'
  },
  // Markus gets in behind and holds up a golf ball: an appointment with a customer
  favour_wichtig_markus: {
    view: { x: 676, z: 1.75 }, things: drivesOff(5.4), people: { wichtig: 'eg:690,153< idle/golfbag', markus: 'eg:640,153>' },
    m: '^-84,4 r cross .3 ?:2 .3.4 ~shrug .1.6 look .2 note:3 lean/- .30', wichtig: 'reach/golfbag .1 idle/- .1.4 reach .0.8 hide', markus: 'show/ball say:1.8 ~thumbs/ball .1.4 @662,152 reach/- .0.8 hide'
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
    view: { x: 700, z: 2.1 }, things: [{ k: 'backpack', floor: 'og2', x: 664, y: 143, depth: 143, dot: 2.4 }, { k: 'stickers', floor: 'og2', x: 690, y: 132, depth: 133, at: [[36, -20, 6.4]] }],
    people: { egon: 'og2:652,147> kneel' }, m: 'idle ?:2 .2.6 !:2 .3 look .2 loop idle .3 cross .2.4 again',
    egon: 'write/clipboard .1.4 reach .0.8 idle .0.6 say:1.2 stand *40 @724,147 l kneel reach .0.8 idle .0.6 write/clipboard .2 loop say:2 write/clipboard .2.4 again',
    after: {
      r: { things: [{ k: 'backpack', floor: 'og2', x: 664, y: 143, depth: 143, dot: 0 }, { k: 'stickers', floor: 'og2', x: 690, y: 132, depth: 133, at: [[36, -20], [14, -33, 1.6], [22, -14, 2.4], [38, -9, 3.2]] }], m: 'cross .4 zzz:2.4 .3 lean .30', egon: 'show/ties .1 say:1.6 .0.6 say:1.6 .0.4 ?:2 scratch/- .1.4 loop show/ties say:2 .1.4 scratch/- .1.2 again' }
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
  // the backpack open on the table, and Markus beside it in his coat
  bill_markus: {
    view: DESK, things: [{ k: 'backpack', floor: 'og2', x: 668, y: 143, open: true, depth: 143 }], people: { markus: 'og2:650,138>' },
    m: 'idle !:1.8 .2 ?:2 .3 cross .2 loop look .3 cross .2.4 again', markus: '+overcoat say:2 reach .1 look/box .1.4 ~thumbs:1.2 idle/- .1 loop reach .1 idle say:2 .1 again',
    after: {
      r: { shots: ['og2:470,110,1.95+3.6-7'], m: '~shrug say:1.4 .1 sad:2.4 .8 look .30', markus: '~thumbs say:1.2 reach .0.6 carry/box *64 @478,128 l phone/phone say:2.4 note:2 say:2.4 loop say:2.4 .1 again' },
      r0: { m: 'look .3 zzz:3 .3 sleep .4 !:1.4 idle .2 zzz:3 sleep .30', markus: 'reach .1 ?:1.8 idle/- .0.8 ~shrug loop say:3 ~show:1.4 say:2.6 ~point:1.4 again' }
    }
  },
  // the hall falls silent as he comes, and Gabi polishes the bell
  bill_gabi: {
    silent: true, view: { x: 424, z: 1.9 }, things: [{ k: 'pic', p: 'bell', floor: 'eg', x: 434, y: 120, depth: 143 }], extras: { a: 'clerk1@eg:344,146>', b: 'gossip2@eg:362,144<' },
    m: '^72,4 l *22 >26,2 l ?:2 .2.6 >4,2 l .1 sweat:2.4 .3 loop look .3 idle .2.4 again', gabi: 'r wash .2.6 l wash .3 idle .0.6 say:2 .1 say:1.4 l wash .3 loop wash .4 say:1.4 .1 again',
    a: 'say:1.6 .0.2 !:1.6 r cross .30', b: '.1.4 say:0.8 r ...:2.4 look .30',
    after: { r: { things: [{ k: 'pic', p: 'bell', floor: 'eg', x: 434, y: 120, depth: 143 }, { k: 'palmtalk', floor: 'eg', x: 420, y: 90, depth: 900, late: 1.6, every: 1.6 }], view: { x: 390, z: 1.75 }, m: '~show say:1.6 .0.8 *30 @336,132 r .1.4 !:2 .1 sad:2.4 .30', gabi: 'l ~shrug .1 call say:2.6 .0.4 say:2.4 loop say:2.6 .0.6 again', a: '.5 say:1.6 .30', b: '.6.6 heart:2 .30' } }
  }
});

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
  gabi: () => [['pose', 'phone', 'phone'], ['say', 2], ['pose', 'idle', null], ['wait', 0.6], ['say', 1.2], ['emote', '?', 2.2], ['gest', 'shrug', 1.6]]
};
/** What is left of a bill once it has been settled: who had it goes, with
 *  whatever they had brought. */
const SETTLED = {
  bill_kevin: { kevin: `.2.4 ${goesOut}` }, bill_wichtig: { wichtig: '.2.4 stand idle/- look ... .1.6 *44 @560,136 hide' },
  bill_egon: { things: [{ k: 'backpack', floor: 'og2', x: 664, y: 143, depth: 143 }], egon: `.2.4 stand idle/- ${goesOut}` }, bill_elster: { things: [], elster: `reach .0.6 carry/folder .1.8 ${goesOut}` }, bill_markus: { things: [{ k: 'backpack', floor: 'og2', x: 668, y: 143, depth: 143 }], markus: `.2.4 idle/- ${goesOut}` },
  bill_chantal: { m: 'heart:2 .30', chantal: '.2.6 heart:2 ~cheer .1.6 say:2 .30', a: '.3 clap .3 idle .30', b: '.3.4 clap .3 idle .30', c: '.3.2 clap .3 idle .30' },
  bill_gabi: { gabi: '.2.4 ... look .2 ~shrug .1.4 wash .30', a: '.2 @300,146 hide', b: '.2.2 @300,148 hide' }
};
for (const [id, part] of Object.entries(worded(SETTLED))) for (const helper of Object.keys(PEACE)) if (id !== `bill_${helper}`) (ACTS_FAVOURS[id].after ??= {})[helper] = { ...part, enters: helper };

// ---------- into a scene that is open ----------
/** Egon: 'greift in den Blaumann ... Hat man dabei.' `prop` is what he
 *  hands over; with the catch he stays and begins with the heating of 1980.
 *  Frau Elster: takes the case with the tips of her fingers and stamps it. */
export const HELPS = {
  egon: ({ prop, hook }) => [['pose', 'scratch'], ['wait', 0.4], ['pose', 'show', prop], ['say', 1], ['wait', 0.6], ['pose', 'idle', null],
    ...(hook ? [['wait', 1], ['emote', 'note', 2], ['say', 2.6], ['pose', 'point'], ['say', 2], ['pose', 'idle'], ['loop'], ['say', 3], ['gest', 'show', 1.4], ['wait', 1.2], ['again']] : [['gest', 'thumbs', 1.6], ['wait', 30]])],
  elster: ({ hook }) => [['pose', 'reach'], ['wait', 0.7], ['pose', 'show', 'paper'], ['say', 1.4], ['pose', 'push', 'stamp'], ['wait', 0.35], ['pose', 'idle', 'stamp'], ['wait', 0.35], ['pose', 'push', 'stamp'], ['wait', 0.5], ['pose', 'idle', null],
    ...(hook ? [['wait', 0.6], ['pose', 'write', 'redpen'], ['say', 1.8], ['wait', 1], ['pose', 'idle', null]] : [['emote', 'heart', 2], ['say', 1.4]]), ['wait', 30]]
};
/** Who comes along with them: Frau Elster books it as a loan, Egon takes the
 *  original down to the stove. */
export const ALONG = {
  elster: () => [['pose', 'write', 'clipboard'], ['wait', 3], ['say', 1.4], ['pose', 'idle', 'clipboard'], ['wait', 30]],
  egon: () => [['wait', 3.4], ['pose', 'carry', 'paper'], ['say', 1.2], ['speed', 40], ['off']]
};
/** Seconds the answer waits for what Egon hands over. */
export const HANDED = 1.9;
