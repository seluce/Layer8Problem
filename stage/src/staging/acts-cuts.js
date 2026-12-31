import { thing } from './acts-kit.js';
import { pic } from './errand-things.js';
import { worded } from './words.js';

// The week of the savings (sq_cuts_*), played: what is to be struck off, beside
// whoever asks for the signature, and what the house does without it. Each
// from its German text (src/staging/acts.js says how a line is read).

const READS = 'r look/phone ? .0.8 chat/phone ... .0.7 look/phone .0.9 again';
const SENT = 'r chat/phone .0.5 push/phone .0.3 idle/- write/pen .0.8 idle/- type';
const ELSTER = 'og1:664,132> sit';
/** Müller's own corner; the lift on the ground floor and upstairs; Elster; the boss. */
const BOOKS = 'og1:676,112,1.85+1.2-13', CEO = 'og5:738,106,1.85+1.2-13', FOYER = 'eg:436,110,1.8+1.2-14';
const ATELSTER = { floor: 'og1', x: 668, y: 132, w: 96, people: 1 }, ATBOSS = { floor: 'og5', x: 748, y: 126, w: 90 };

export const ACTS_CUTS = worded({
  // ---------- two layers cost 2,140 a year ----------
  sq_cuts_paper: {
    line: ATELSTER, things: [pic('giantroll', 'og1', 700, 142, { depth: 141 })], m: READS, elster: 'show/roll .1 look/roll sad .0.8 idle/- write/pen .0.8 chat/phone .0.8 again',
    after: {
      // you can read the paper through it; Gabi has a roll of her own
      single: {
        line: null, shots: ['eg:398,110,1.85+1.2-13'], things: [pic('giantroll', 'eg', 352, 142, { depth: 141 }), pic('giantroll', 'eg', 340, 126, { depth: 140 })], extras: { a: 'clerk1@eg:384,146<', g: 'gabi@eg:452,146<' }, m: SENT,
        a: 'show/roll .1 look/magazine .1.6 nod/magazine .1.4 look/magazine ?', g: 'look .1 ... .1 show/roll heart .1 push/roll .0.5 cross/bag .1.4 look'
      },
      // four rolls an hour, and something meditative about it
      split: {
        line: null, shots: ['og2:632,112,1.8+1.2-13'], things: [thing('snippets', 'og2', 596, 143, { w: 50, cols: ['#ffffff', '#e9ecef', '#d6e6f2'], depth: 144 }), pic('giantroll', 'og2', 562, 142, { depth: 141 })], people: { kevin: 'og2:600,130> sit' }, m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .4.4 l look ... .1.6 r type',
        kevin: 'reach/roll .0.8 push/halfroll .0.8 reach/roll .0.8 sleep heart .1.2 look/halfroll .1 show/halfroll say:0.8 heart .1.4 reach/roll .0.8 push/halfroll'
      },
      // 'thank God'; the account is as old as the firm and has been empty till now
      keep: {
        line: null, shots: [BOOKS], people: { elster: ELSTER }, extras: { me: 'mueller@og1:628,142>' }, m: 'r chat/phone .0.5 push/phone .0.3 idle/- type',
        elster: 'l look .2.4 sleep heart .1.4 r reach/folder .0.8 look/folder wash/hanky .1 write/pen .1.2 push/stamp .0.6 idle/- nod', me: 'cross .1.6 idle look .1.4 ~shrug .1.6 heart nod'
      }
    }
  },

  // ---------- standing is the new sitting ----------
  sq_cuts_chairs: {
    line: ATBOSS, m: READS, wichtig: 'chat/phone .0.8 ~point say:0.6 .0.9 chat/phone cheer/phone .0.8 again',
    after: {
      // from down there one sees what is stuck under the tables
      all: {
        line: null, shots: ['og3:408,110,1.8+1.2-14'], things: [thing('desk', 'og3', 406, 142, { w: 44, depth: 141 }), pic('laptop', 'og3', 420, 127, { depth: 142 })], extras: { a: 'clerk1@og3:366,143> ground', b: 'clerk2@og3:432,144< ground', c: 'hrclerk@og3:484,142<', w: 'wichtig@og3:330,142>' }, m: SENT,
        a: 'type/laptop .1.6 look ? .1 reach .0.6 look !:1.4 .0.6 type/laptop', b: 'look sad .1.4 raise .1 look ... .1.4 scratch', c: 'look ? .1.2 look .0.8 huddle .1 sad', w: 'look .1 ~show say:0.8 .1.4 cheer .1 nod heart'
      },
      // when the music stops it gets serious; she has not got up since this morning
      half: {
        line: null, shots: [BOOKS], things: [pic('foldchair', 'og1', 606, 141, { depth: 136 }), thing('tune', 'og1', 640, 96, { depth: 600, lasts: 5 })], people: { elster: ELSTER }, extras: { a: 'clerk1@og1:576,144>', b: 'clerk2@og1:634,144<' }, m: SENT,
        a: 'dance note .2.2 *18 @590,144 dance note .1.4 idle ! *60 @610,140 sit cheer .1.4 idle', b: 'dance note .2.2 l *14 @622,145 dance note .1.6 idle ! .0.8 anger cross .1.6 sad', elster: 'type .1.4 l look .0.8 r type .1.8 !:0.8 lean .0.8 look ... .1 type'
      },
      // he stands at the window and looks like somebody who thinks. It works
      his: {
        line: null, shots: ['og5:712,106,1.85+1.2-14'], extras: { b: 'wichtig@og5:660,138>', a: 'clerk1@og5:770,142< carry/bosschair', e: 'gabi@og5:622,142> hidden' }, m: SENT, wichtig: 'hide',
        a: 'carry/bosschair r *24 @880,142 hide', b: 'look .1.6 sad .1 l lean .0.6 raise ... .2.2 scratch .1 look idea .1.4 ...', e: '.4.4 back look .1 ! .1.2 clap heart .1.4 l @596,142 hide'
      }
    }
  },

  // ---------- the plants, and Arnold is looking like that ----------
  sq_cuts_plants: {
    line: { floor: 'og1', x: 190, y: 134, w: 136, people: 2 }, things: [thing('palm', 'og1', 222, 142, { tall: 38, depth: 139 })], m: READS, chantal: 'chat/phone sweat .0.8 look ... .0.7 show/scissors .0.8 idle/- chat/phone .0.8 again',
    after: {
      // Arnold gets protein; one passes him sideways and says hello
      sponsors: {
        line: null, shots: ['og1:300,110,1.85+1.2-14'], things: [thing('palm', 'og1', 300, 143, { tall: 74, sign: true, depth: 139 })], people: { markus: 'og1:276,142>' }, extras: { a: 'clerk1@og1:372,143<' }, m: SENT,
        markus: 'push/smoothie .0.8 look/smoothie .0.5 push/smoothie heart .1 idle/- raise .1 ~thumbs .1.4 look', a: '*24 @330,146 wave .1 say:0.6 *10 @296,147 *24 @232,146 heart'
      },
      // now one sees the walls, and how long the plants had stood there
      sold: {
        line: null, shots: ['og2:476,108,1.85+1.2-14'], extras: { b: 'courier@og2:452,144< carry/potplant', e: 'egon@og2:516,142<' }, things: [thing('palm', 'og2', 466, 142, { tall: 38, depth: 139, lasts: 1 }), thing('bucket', 'og2', 528, 143, { full: true, depth: 142 })], m: SENT,
        b: 'carry/potplant *26 @352,144 hide', e: 'look .1.2 ? .0.8 scratch .1 wash/brush .1.4 reach/brush .1.2 wash/brush .1.2 idle/- sweat .1 look sad'
      },
      // three of them are still being watered; one has died, nobody knows how
      plastic: {
        line: null, shots: ['og2:440,108,1.85+1.2-14'], things: [pic('plasticpalm', 'og2', 392, 144, { big: true, depth: 141 }), pic('plasticpalm', 'og2', 452, 144, { big: true, depth: 141 }), thing('puddle', 'og2', 404, 145, { w: 74, late: 2 })], extras: { a: 'chantal@og2:436,143<', e: 'egon@og2:506,141< hidden' }, m: SENT, chantal: 'hide',
        a: 'push/wateringcan .1.4 r push/wateringcan .1.4 idle/- heart .1.2 look ? .0.8 bent look .1 stand sad .1 ~shrug', e: '.4.6 back look ! .1.2 lean sad .1.6 mop/mop'
      }
    }
  },

  // ---------- the lift, on trial, for an hour ----------
  sq_cuts_lift: {
    line: { floor: 'ug', x: 344, y: 134, w: 104, people: 1 }, people: { egon: 'ug:356,138<' }, m: READS, egon: 'look .0.8 push .0.6 idle chat/phone .0.8 ~shrug .1 again',
    after: {
      // after forty minutes he arrives on the second floor and asks for a chair
      off: {
        line: null, shots: ['og2:420,108,1.8+1.2-14'], things: [thing('sign', 'og2', 333, 112, { text: ['AUS', 'OFF'], col: '#c0392b', depth: 3 }), pic('foldchair', 'og2', 424, 142, { depth: 138, late: 6.2 })], extras: { w: 'wichtig@og2:474,132> hidden', a: 'mueller@og2:408,143>' }, m: 'hide',
        w: '.0.8 back l lean sweat .1.6 wash/hanky .1 *12 @448,140 lean sweat ~point say:0.6 .1.2 @426,141 sit sleep sweat .1.6 raise', a: 'look .2.2 ! .1 hold/stool .2.2 push/- .0.6 idle look sweat .1.4 ~shrug'
      },
      // soon everybody is down there; he carries her bag up, then her calculator
      down: {
        line: null, shots: [FOYER], things: [thing('sign', 'eg', 333, 110, { text: ['NUR AB', 'DOWN'], depth: 3 })], extras: { a: 'clerk1@eg:346,146>', b: 'clerk2@eg:380,148<', c: 'juergen@eg:498,146<', e: 'elster@eg:452,146>', g: 'egon@eg:480,146<' }, m: SENT, egon: 'hide',
        a: 'look .0.8 say:0.8 .1 nod .1.4 cheer', b: 'drink/mug .1.4 nod say:0.6 .1.6 drink/mug', c: 'wave .1.4 say:0.8 .1.4 note', e: 'show/bag .1.2 push/calculator .0.8 idle/- .1 cross .1.4 nod', g: 'reach .0.6 carry/bag .1 lean/bag sweat .1 r *22 @506,140 hide'
      },
      // more turnover than sales; it asks, through Egon, for an account of its own
      coins: {
        line: null, shots: ['og3:352,108,1.85+1.2-14'], things: [thing('coinbox', 'og3', 360, 112, { depth: 3 })], extras: { a: 'markus@og3:392,142<', b: 'gabi@og3:316,142>', e: 'egon@og3:432,142< hidden' }, m: SENT, egon: 'hide',
        a: 'look money .1 raise .0.6 show/card .0.8 idle/- ~shrug .1.4 sad .1 look', b: 'cheer heart .1 reach/coin .0.6 push/coin .0.6 cheer/- heart .1.6 push/coin .0.6 idle/- note', e: '.3.6 back look .1 show/coin money .1 look/coin .0.8 whisper say:0.8 .1.4 nod'
      }
    }
  },

  // ---------- 55 euros a month, for water ----------
  sq_cuts_water: {
    line: { floor: 'og2', x: 446, y: 132, w: 100, people: 1 }, people: { kevin: 'og2:430,140>' }, m: READS, kevin: 'look .0.6 ~point say:0.6 .0.8 chat/phone .0.8 look money .0.8 again',
    after: {
      // clear, cold, and it tastes of history
      spring: {
        line: null, shots: ['ug:560,110,1.85+1.2-14'], things: [thing('puddle', 'ug', 520, 145, { w: 36 }), thing('jet', 'ug', 520, 100, { to: 534, fall: 38, depth: 123 }), thing('bucket', 'ug', 528, 143, { depth: 142 })], extras: { k: 'kevin@ug:562,142<', a: 'clerk1@ug:604,142<', e: 'elster@ug:640,142<' }, m: SENT, kevin: 'hide',
        k: 'bent reach/mug .0.8 stand r show/mug .1 idle/- ~thumbs .1.4 look', a: 'drink/mug .1.4 sleep heart .1.2 nod .1 ~thumbs', e: 'look ? .1.4 drink/mug .1 ! .0.6 raise .0.8 say:0.8 idea .1.6 look sad heart'
      },
      // it tastes of pigeon, but of a healthy one; 'Sky Water', four euros
      rain: {
        line: null, shots: ['roof:650,104,1.8+1.2-6', 'og2:440,108,1.85+7.8-7'], things: [pic('raintub', 'roof', 656, 143, { big: true, depth: 142 }), thing('sign', 'og2', 402, 84, { text: ['SKY WATER'], depth: 4 })], extras: { e: 'egon@roof:636,142>', h: 'chantal@og2:452,142<', a: 'clerk1@og2:400,142>' }, people: {}, m: SENT, kevin: 'l *28 @348,140',
        e: 'push/greycable .1 look .0.8 raise .0.8 nod ~thumbs', h: '.6.6 show/glass say:0.6 .1.2 push/glass .0.6 reach/money heart .1.2 cheer/money', a: '.6.6 look money .1 show/money .0.8 push/money .0.4 drink/glass .1 ? .1 sad .0.6 ~shrug'
      },
      // a cup costs a biscuit, and rising
      ration: {
        line: null, shots: ['og2:432,108,1.85+1.2-14'], things: [thing('strokelist', 'og2', 456, 100, { depth: 128 })], extras: { a: 'markus@og2:462,142<', b: 'clerk2@og2:396,142>', c: 'hrclerk@og2:366,144>' }, m: SENT, kevin: 'l *28 @520,143 hide',
        a: 'write/pen .0.6 write/pen .0.6 look .0.4 write/pen sweat .0.8 drink/glass .1.4 show/glass money .1.4 push/glass', b: 'look .1.6 anger .1 look .1.6 show/cookie .1 reach/glass .0.6 drink/glass', c: 'look ? .2.4 raise anger .1.6 cross ...'
      }
    }
  },

  // ---------- the biscuits of the meetings ----------
  sq_cuts_biscuits: {
    line: { floor: 'eg', x: 432, y: 130, w: 92, people: 1 }, things: [pic('finecookies', 'eg', 400, 130, { depth: 143 })], people: { gabi: 'eg:420,124> sit' }, m: READS, gabi: 'chat/phone anger .0.8 reach/cookie .0.4 drink/cookie .0.8 chat/phone ... .0.8 again',
    after: {
      // nine minutes; and nobody knows what to do with their hands
      cut: {
        line: null, shots: ['og1:586,110,1.85+1.2-13'], extras: { a: 'clerk1@og1:568,134> sit', b: 'clerk2@og1:610,139< sit', c: 'markus@og1:550,139> sit' }, m: SENT, gabi: 'cross anger .3 phone/phone .1 ~shrug/phone .1.2 idle/- cross',
        a: 'look .1.4 look/watch ? .1.4 clap .0.6 idle .0.6 wash ...', b: 'look .1.8 scratch .1 cross .0.8 idle look ? .1.2 raise', c: 'reach .0.8 idle look ! .1.2 sad .1.2 reach .0.8 idle sad'
      },
      // with the fine saw, mitred; the crumbs she weighs and books back in
      half: {
        line: null, shots: ['ug:104,110,1.85+1.2-14'], things: [pic('halfcookies', 'ug', 92, 116, { depth: 126 }), thing('crumbs', 'ug', 66, 137, { w: 32, depth: 2 })], extras: { e: 'egon@ug:78,136>', a: 'elster@ug:138,142<', k: 'kevin@ug:176,143<' }, m: SENT, gabi: 'look sad .2 again',
        e: 'tinker/saw .1.6 show/cookie .0.8 look/cookie nod .0.6 tinker/saw .1.6 show/cookie', a: 'look .1.4 write/clipboard .1 bent reach .0.8 stand write/clipboard .1.2 nod', k: 'look heart .1.4 ~point say:0.5 .1.2 cross anger .1.4 look'
      },
      // two on your desk, and she looks out of the window
      more: {
        line: null, extras: { g: 'gabi@og2:556,142> hidden' }, things: [pic('finecookies', 'og2', 712, 115, { depth: 136, late: 4.8 })], gabi: 'hide', m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .3.4 l look .1.6 r look ! heart .1 reach/cookie .0.5 drink/cookie heart',
        g: '.0.6 back carry/plate *44 @664,142 push/plate .0.6 idle/- look .0.4 l look note .2.2 r look .0.4 l look note'
      }
    }
  },

  // ---------- is dirt not a kind of stock ----------
  sq_cuts_clean: {
    line: ATELSTER, things: [thing('crumbs', 'og1', 688, 143, { w: 34, cols: ['#8a929c', '#5c6474', '#a08a6a'], depth: 2 })], m: READS, elster: 'look/book .1 ? .0.6 look/book nod .0.8 idle/- chat/phone .0.8 again',
    after: {
      // he stands before a broom and asks where one switches it on
      ourselves: {
        line: null, shots: [CEO], extras: { b: 'wichtig@og5:726,142>', a: 'gabi@og5:654,142>' }, people: { wichtig: 'og5:748,126< sit' }, m: SENT, wichtig: 'hide',
        b: 'look/broom ? .1.2 push/broom .0.4 push/broom .0.4 shiver/broom .0.6 look/broom ? .1 l ~point say:0.8 .1.4 r hold/broom sad', a: 'look .2.6 sweat .1.2 ~show say:0.6 .1.4 raise .1'
      },
      // the light is off in the corridor, so it goes quicker; softer under the carpet
      visible: {
        line: null, shots: ['og4:430,108,1.8+1.2-14'], dark: { og4: [3.6, 6.4, 0.55] }, things: [thing('crumbs', 'og4', 400, 142, { w: 60, cols: ['#8a929c', '#5c6474', '#a08a6a'], depth: 2, lasts: 8.4 })], extras: { a: 'cleaner@og4:396,141>', b: 'clerk2@og4:472,142<' }, m: SENT,
        a: 'sweep/broom .1.8 look .0.6 *16 @420,141 sweep/broom .1.6 idle/- look ? .1.4 ~shrug .1 *16 @444,141 sweep/broom', b: 'look .1.4 idea .0.6 r reach .0.6 idle ~thumbs .3 l look nod'
      },
      // Norbert: against every door, the open ones too; two have apologised to him
      robot: {
        line: null, shots: ['og4:420,108,1.8+1.2-14'], things: [thing('norbert', 'og4', 392, 145, { depth: 144, path: [392, 462, 366, 448, 392, 456, 370] })], extras: { k: 'kevin@og4:484,140<', a: 'clerk1@og4:350,142>' }, m: SENT,
        k: 'look .1.6 ~show say:0.5 .1.4 cheer heart .1.4 bent reach .0.8 stand look', a: 'look ? .3 ! .0.8 raise say:0.5 sweat .1.4 idle nod'
      }
    }
  },

  // ---------- 38 per cent of all letters are vowels ----------
  sq_cuts_vowels: {
    line: ATBOSS, m: READS, wichtig: 'look/calculator .1 cheer/calculator idea .0.8 chat/phone .0.8 look/calculator .0.8 again',
    after: {
      // paid at once, presumably out of fear
      all: {
        line: null, shots: [BOOKS], things: [thing('sign', 'og1', 678, 82, { text: ['RCHNNG', 'NVC'], col: '#c0392b', depth: 4, late: 2 })], people: { elster: ELSTER }, extras: { a: 'clerk1@og1:726,142< hidden' }, m: SENT,
        elster: 'look/paper .1 ? .0.8 look/paper .0.6 push/paper .0.6 idle/- .1.6 r look ! .0.8 reach/money .0.8 look/money heart', a: '.3.6 back *46 @706,142 show/money sweat .0.8 push/money .0.4 idle/- sweat .0.6 r *52 @762,142'
      },
      only_e: {
        line: null, shots: ['eg:206,110,1.85+1.2-13'], extras: { a: 'markus@eg:174,134> sit', b: 'clerk1@eg:202,139< sit', e: 'elster@eg:228,146<' }, m: SENT,
        a: 'drink/schnitzel .0.8 say:1 .0.8 cheer say:0.6 .1 drink/schnitzel', b: 'look ? .1.4 scratch .1 say:0.5 .0.6 nod', e: 'look .1.4 anger cross .1.6 idle ~point say:0.6 .1.4 cross/- anger'
      },
      // the first of his circulars she has read to the end
      his: {
        line: null, shots: [BOOKS], people: { elster: ELSTER }, extras: { a: 'clerk2@og1:712,142<', b: 'clerk1@og1:614,142>' }, m: SENT,
        elster: 'look/paper .2 nod/paper .1 look/paper .1 ! heart .1.2 push/paper .0.5 idle/- type', a: 'look/paper .1.4 ~shrug/paper .1.4 look/paper', b: 'look/paper .1.8 nod/paper .1.4 push/paper .0.4 idle/- look'
      }
    }
  },

  // ---------- the press is waiting, that is: Chantal with the telephone ----------
  sq_cuts_end_1: {
    line: { floor: 'og5', x: 706, y: 136, w: 118, people: 2 }, extras: { w: 'wichtig@og5:730,142<', c: 'chantal@og5:678,142>' }, wichtig: 'hide', m: 'r look/phone ? .0.8 look sweat .0.8 look/calculator .0.8 again', w: 'chat/phone .0.8 +tie idle/- cheer .1 look .0.6 again', c: 'hold/phone .1.4 ~thumbs/phone .1 again',
    after: {
      // somebody doing sums, for the first time in a company film
      real: { line: null, shots: ['og5:712,106,1.85+1.2-14'], extras: { me: 'mueller@og5:776,143<' }, m: 'hide', me: 'show/paper say:0.6 .1.8 ... .1 say:0.8 .1.4 idle/- ~shrug', w: 'r cheer .1.4 idle look ... .1.4 ? say:0.5 .1.8 ! .0.8 look/calculator .1.2 look/calculator sad', c: 'hold/phone .3 look/phone ! .0.8 hold/phone .2.4 hold/phone heart' },
      // three consultants, a shipbroker and his mother
      million: {
        line: null, shots: ['og5:712,106,1.85+1.2-6', 'og2:676,112,1.85+7.8-8'], things: [thing('confetti', 'og5', 730, 60, { w: 80, lasts: 5 }), pic('rgbcalc', 'og2', 712, 115, { depth: 136, late: 10.4 })], extras: { e: 'elster@og2:600,142> hidden' }, m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .7.4 l look sweat .1.6 r look sad',
        w: 'yell cheer say:1 .1.4 cheer money .1.4 phone/phone ? .1 ! sweat', c: 'hold/phone heart .1.6 hold/phone .1.2 cheer/phone', e: '.6.8 back *38 @664,142 push/calculator .0.6 idle/- look .1.4 l *36 @604,142'
      },
      // nine seconds, the first film of the house watched to the end
      elster: {
        line: null, shots: ['og5:706,106,1.85+1.2-14'], extras: { e: 'elster@og5:560,143> hidden' }, m: SENT,
        e: '.0.8 back *40 @700,144 say:1.4 .1.6 nod .0.4 l *40 @546,143 hide', w: 'cheer .1 idle look ! .1.8 look ? .1.6 ... .1.4 raise', c: 'hold/phone .5 look/phone ? .1 cheer/phone heart .1.4 look/phone'
      }
    }
  },

  // ---------- which account does the week go to ----------
  sq_cuts_end_2: {
    line: ATELSTER, m: READS, elster: 'look/folder .0.8 write/pen .0.8 idle/- chat/phone .0.9 again',
    after: {
      // one should not have to open such an account alone
      success: {
        line: null, shots: [BOOKS], people: { elster: ELSTER }, things: [pic('foldchair', 'og1', 632, 141, { depth: 136 })], extras: { me: 'mueller@og1:636,140> sit' }, m: 'hide',
        elster: 'reach/folder .0.8 look/folder .1 write/pen .1.6 l look heart .1 r write/pen .1.4 push/stamp .0.5 idle/- nod', me: 'look .1.8 nod .1.4 heart .1.2 look .1 ~thumbs'
      },
      // some of the entries are yours; at one of them she laughs
      lessons: {
        line: null, shots: [BOOKS], people: { elster: ELSTER }, things: [pic('foldchair', 'og1', 632, 141, { depth: 136 })], extras: { me: 'mueller@og1:636,140> sit' }, m: 'hide',
        elster: 'look/book .1.6 push/book .0.4 look/book .1.2 l show/book .0.8 cheer/book heart .1.6 r look/book', me: 'look .1.6 ? .1.2 ! sweat .1.2 raise .0.8 idle heart nod'
      },
      // eaten by the two of them, with a ruler
      cake: {
        line: null, shots: [BOOKS], people: { elster: ELSTER }, things: [pic('foldchair', 'og1', 632, 141, { depth: 136 })], extras: { me: 'mueller@og1:636,140> sit' }, m: 'hide',
        elster: 'bent reach/- .0.6 stand sit show/cakeslice heart .1 push/ruler .0.8 drink/cakebite .1.2 heart .1 push/folder .0.6 idle/- look', me: 'look ! .1.8 reach/cakeslice .0.6 drink/cakebite heart .1.6 drink/cakebite .1 idle/- ~thumbs'
      }
    }
  }
});
