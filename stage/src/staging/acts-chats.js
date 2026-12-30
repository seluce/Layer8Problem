import { thing } from './acts-kit.js';
import { pic, ZOOM } from './errand-things.js';
import { worded } from './words.js';

// The five stories that are told on the phone from the first message to the
// last (8.5), played: Müller at his desk with it, whoever writes in the corner
// of the picture, and what an answer sets off wherever it happens. Each from
// its German text (src/staging/acts.js says how a line is read, words.js the
// short hand).

// ---------- where they write ----------
const BOSS = { floor: 'og5', x: 748, y: 126, w: 90 }, ACCOUNTS = { floor: 'og1', x: 664, y: 132, w: 90 }, MARKETING = { floor: 'og1', x: 150, y: 132, w: 90 };
const DESK = { floor: 'eg', x: 420, y: 124, w: 90, people: 1 }, SALES = { floor: 'og1', x: 806, y: 132, w: 90 }, HR = { floor: 'og4', x: 90, y: 132, w: 90 };
/** Müller reads, and reads again. */
const READS = 'r look/phone ? .0.8 chat/phone ... .0.6 look/phone .0.8 again';

// ---------- the pizzeria ----------
/** The fruit on the boss's desk, for whoever photographs it. */
const FRUIT = pic('fruit', 'og5', 719, 121, { depth: 137 });
/** The back way in, where nobody stands at a reception. */
const BACKDOOR = 'eg:560,112,1.9';
// ---------- the pottery ----------
const HEAD = o => pic('clayhead', 'og2', 150, 115, { depth: 139, ...o }), CLAYBOX = pic('parcel', 'og2', 176, 141, { depth: 142 });
// ---------- the accounts ----------
/** The table of the meeting room, laid for a party. */
const PARTY = [pic('torte', 'og1', 580, 127, { depth: 142 }), pic('garland', 'og1', 560, 90, { depth: 3 })];
const GUESTS = { kevin: 'og1:540,146>', markus: 'og1:616,146<', chantal: 'og1:556,150>' };
/** Every one of them holds up a receipt. */
const RECEIPT = '.4.4 show/paper .1 again';
// ---------- the caretaker ----------
const LEAK = thing('puddle', 'ug', 122, 142, { w: 26 }), STOOLS = [428, 446].map(x => pic('stool', 'roof', x, 134, { depth: 133 }));
const CELLAR = 'ug:420,108,1.9';

export const ACTS_CHATS = worded({
  // ---------- number 14, no onions ----------
  sq_adria_1: {
    line: BOSS, things: [FRUIT], m: READS, wichtig: 'chat/phone .0.7 r look .0.4 l look .0.3 chat/phone .0.6 again',
    after: {
      ehrlich: { line: null, things: [], extras: { boss: 'wichtig@og2:556,142>' }, m: 'r look/phone .0.8 push/phone .0.3 idle/- l look .3.4 r type', boss: 'show/apple *22 @648,142 nod .0.4 @760,142 !:1 sweat hide' },
      enzo: {
        line: null, shots: [`${BACKDOOR}+1.2-11`], people: { wichtig: 'eg:532,132> hidden' }, extras: { me: 'mueller@eg:640,138< hidden carry/pizzabox' }, m: 'r chat/phone push/phone .0.3 idle/- type',
        me: '.1.2 back *30 @562,136 .0.8 push/pizzabox .0.5 idle/- .0.6 say:0.6 .0.9 ... .1.4 look .1 r *26 @640,138 hide', wichtig: '.2.2 back look .1.2 reach .0.5 carry/pizzabox say:0.6 .1 ... .2 l hide'
      },
      salat: {
        line: null, shots: [`${BACKDOOR}+1.2-11`], things: [pic('salad', 'eg', 552, 140, { depth: 141, late: 3.4, lasts: 3.6 }), pic('bowlbare', 'eg', 552, 140, { depth: 141, late: 7 })], people: { wichtig: 'eg:532,132> hidden' }, extras: { me: 'mueller@eg:640,138< hidden carry/bowl' },
        m: 'r chat/phone push/phone .0.3 idle/- type', me: '.1 back *38 @564,138 bent reach/bowl .0.4 stand idle/- .0.2 push .0.2 push .0.4 r *52 @640,138 .2.6 l *30 @572,138 look ! heart', wichtig: '.4.4 back look .0.4 reach .0.4 drink .0.6 drink heart .0.6 hide'
      }
    }
  },
  sq_adria_2a: {
    line: BOSS, things: [FRUIT], m: READS, wichtig: 'chat/phone sweat .0.7 r look .0.4 l chat/phone .0.7 again',
    after: {
      karte: { things: [ZOOM('pizzas', { lasts: 3 }), pic('freshtree', 'og2', 333, 74, { depth: 125, late: 7 })], shots: ['og2:338,106,1.9+4.6-8'], people: { gabi: 'og2:372,126< hidden' }, m: 'r phoneup/phone .0.8 chat/phone push/phone .0.4 idle/- type', wichtig: 'look/phone sad .1 ... .1 look/phone .0.8 nod !', gabi: '.4.6 back *34 @344,124 look anger .0.6 reach .0.8 idle nod heart' },
      ticket: { people: { kevin: 'og2:600,130> sit' }, m: 'r chat/phone push/phone .0.3 idle/- l look note .1 type', kevin: '.1.4 type ! .0.6 type .0.5 l cheer note .0.6 r type', wichtig: 'chat/phone .1.6 look/phone ? .0.8 ! nod heart' },
      freitag: { things: [pic('pizza', 'og5', 719, 121, { depth: 137 })], m: 'r look/phone .0.8 cheer/phone heart .0.6 push/phone idle/- sleep .1 type', wichtig: 'look/phone anger .0.8 push/phone idle/- l write/pen .1.4 write/pen .0.8 push sad' }
    }
  },
  sq_adria_2b: {
    line: BOSS, things: [FRUIT], m: 'r look/phone .0.8 chat/phone .0.6 look/phone sweat .0.6 again', wichtig: 'chat/phone sad .0.8 r look .0.5 l look .0.4 chat/phone .0.8 again',
    after: {
      gold: { line: null, things: [pic('fruit', 'og2', 706, 117, { depth: 137, late: 3.4 })], extras: { boss: 'wichtig@og2:560,140> hidden' }, m: 'r chat/phone push/phone .0.4 idle/- sleep .3 r look ? .0.6 reach .0.5 drink/pizza heart', boss: '.0.8 back show/bag *46 @672,140 .0.2 push/- .0.3 l *60 @556,140 hide' },
      kaffee: { line: null, extras: { boss: 'wichtig@og2:556,142> hidden' }, m: 'r chat/phone phone/phone ... .2.2 look/phone .0.4 phone/phone .1.8 idle/- l look .1 say:0.8 heart', boss: '.2.4 back *40 @652,142 look ? say:0.6 .1.6 write/pen .1.2 idle/- nod .0.8 l *40 @556,142 hide' },
      pizza: { line: BOSS, m: 'r push/phone .0.3 idle/- look ! .0.4 call say:0.5 .1.2 ... .2 idle/- type', wichtig: 'look/phone .0.6 phone/phone say:0.8 ? .1.2 ... .2 chat/phone' }
    }
  },
  sq_adria_2c: {
    line: { floor: 'og3', x: 486, y: 128, w: 90 }, people: { wichtig: 'og3:488,128<' }, m: READS, wichtig: 'cheer/phone sweat .0.6 chat/phone .0.6 lean/phone sweat .0.8 again',
    after: {
      rechnung: { line: ACCOUNTS, people: { elster: 'og1:664,132> sit' }, m: 'r type .1.4 push idle ! call .1.6 say:0.4 sweat .1 nod', elster: 'look/paper .0.6 cross/- .0.3 phone/phone say:1 .0.4 ~point say:0.8 .0.4 nod push/-' },
      kaese: { line: null, shots: ['og5:528,104,1.9+1.4-12'], things: [pic('greasethumb', 'og5', 536, 88, { depth: 3, lasts: 5.4 }), pic('greasethumb', 'og5', 536, 88, { depth: 3, late: 9.6 })], people: { wichtig: 'og5:640,134< hidden', egon: 'og5:470,132> hidden' }, m: 'r chat/phone push/phone .0.4 idle/- type', egon: '.1.8 back show/bucket *34 @530,128 idle/- wash .1.6 wash nod .0.4 l *34 @440,132 hide', wichtig: '.8 back show/pizza *40 @548,128 l reach .0.6 heart r *40 @640,134 hide' },
      rimini: { line: { floor: 'og5', x: 650, y: 124, w: 90 }, things: [ZOOM('strand', { late: 1.2, lasts: 6 })], people: { wichtig: 'og5:650,124>' }, m: 'r look/phone .1 type .0.8 chat/phone .0.8 heart', wichtig: 'look/phone sad .1.2 look .1 phoneup/phone .0.8 chat/phone .0.8 heart look/- again' }
    }
  },

  // ---------- it answers for you ----------
  sq_vertretung_1: {
    line: DESK, m: 'r look/phone ! .0.6 look/phone ? .0.8 look/phone sweat .0.6 again', gabi: 'chat/phone .0.6 look/phone heart .0.6 cheer/phone .0.5 again',
    after: {
      aus: { line: null, extras: { g: 'gabi@og2:556,140> hidden' }, people: { markus: 'og2:540,146> hidden', chantal: 'og2:530,138> hidden', elster: 'og2:520,142> hidden' }, m: 'r push/phone .0.3 idle/- type .1 l look ! .1.4 ~shrug say:0.6 .1 ? .1 look', g: '.0.8 back *46 @654,140 wash sad say:0.8 .2 sad', markus: '.1.4 back *46 @630,146 ? say:0.6', chantal: '.1.8 back *46 @610,138 sad', elster: '.2.4 back carry/paper *40 @672,146 push/paper .0.4 idle/- nod' },
      leise: { m: 'r push/phone .0.4 look/phone ... .1.4 look/phone ? .1.2 l look .0.4 r look/phone .0.8 sweat', gabi: 'chat/phone .0.8 look/phone ? .1.2 sad .1 chat/phone' },
      an: { line: null, shots: ['og2:140,106,1.9+1.4-9'], extras: { me: 'mueller@og2:136,128< hidden' }, m: 'r push/phone idle/- type', me: '.1.4 back reach .0.8 drink/mug heart .1 r drink/mug .0.8 ! .0.4 drink/mug .1 l sleep/mug' }
    }
  },
  sq_vertretung_2a: {
    line: DESK, people: { kevin: 'og2:600,130> sit' }, m: 'r look/phone ? .0.8 look/phone ... .0.8 again', gabi: 'chat/phone sad .0.8 look/phone .0.6 again', kevin: 'chat/phone .0.6 look/phone sad .0.6 r look .0.5 again',
    after: {
      ich: { m: 'r chat/phone .0.4 l look say:0.6 .1.4 sad .0.6 r look/phone ? .1 ...', kevin: 'look/phone ? .0.6 chat/phone say:0.5 .0.8 write/pen .1 ~thumbs heart type/-', gabi: 'chat/phone ! .0.8 chat/phone ? .1 nod/phone' },
      blume: { m: 'r look/phone sweat .1 chat/phone .0.6 look/phone ? .0.8 chat/phone .0.6 sleep/phone sweat .1 type/-', kevin: 'type .3 look/phone ! .0.5 cheer/phone', gabi: 'look/phone .2.4 ! cheer/phone heart .0.8 chat/phone heart' },
      raus: { line: null, things: [pic('flowers', 'og2', 706, 117, { depth: 137, late: 7.4 })], extras: { g: 'gabi@og2:556,140> hidden' }, m: 'r push/phone .0.4 idle/- type .0.8 l look .1.6 anger .0.6 r type .1.4 l look ? .1.4 r look sweat', kevin: '.0.8 stand *34 @656,136 show/phone say:0.6 note .1.4 l @600,130 r sit type/-', g: '.5.4 back show/flowers *46 @668,142 push/flowers .0.3 idle/- heart' }
    }
  },
  sq_vertretung_2b: {
    line: BOSS, m: 'r look/phone ! .0.8 look/phone ? .0.6 l look .0.4 again', wichtig: 'chat/phone .0.6 look/phone ? .0.6 look/phone ! .0.6 cheer/phone .0.5 again',
    after: {
      nein: { line: null, shots: ['og1:580,112,1.85+1.2-11'], things: [thing('sign', 'og1', 584, 127, { text: ['NEIN', 'NO'], depth: 142 })], people: { wichtig: 'og1:592,134< sit' }, extras: { me: 'mueller@og1:568,134> sit', a: 'clerk1@og1:532,142>', b: 'clerk2@og1:632,142<' }, m: 'r chat/phone push/phone idle/- type', me: '.1.4 cross .0.6 say:0.5 .2 say:0.5 .2.2 say:0.4 !:1 sad', a: 'show/folder say:0.8 .1.4 sad push/- cross', b: '.2.8 show/paper say:0.8 .1 ! sad idle/-', wichtig: 'nod heart .2 clap heart .1.4 nod' },
      ja: { m: 'r chat/phone .0.6 l look ... .0.8 r look/phone ! .0.6 push/phone idle/- type', wichtig: 'look/phone sad .1 look/phone idea .0.6 chat/phone .1.2 idle/- sleep heart' },
      weiter: { line: null, shots: ['og5:706,106,1.7+1.6-10'], m: 'r look/phone .0.6 l look .1 look ? .0.8 look/phone sweat', wichtig: 'look/phone ? .0.6 look/phone ! push/phone idle/- stand *26 @630,142 .0.4 r look .0.4 @790,144 l look ... .0.4 @640,142 r scratch @790,144 ...' }
    }
  },
  sq_vertretung_2c: {
    line: SALES, m: 'r look/phone ? .0.8 look/phone ! .0.6 again', markus: 'look/phone heart .0.8 chat/phone .0.6 cheer/phone .0.5 again',
    after: {
      storno: { line: null, shots: ['eg:182,112,1.9+1.4-12'], people: { markus: 'eg:160,140> sit', koch: 'eg:74,118>' }, extras: { me: 'mueller@eg:202,140< sit' }, m: 'r look/phone .0.8 push/phone idle/- type', me: '.1.2 look/phone say:0.8 .0.6 note .1.6 look/phone .0.6 ! idle/- look .1 nod sad', markus: '.2.2 look/phone say:0.8 .0.8 note .0.8 idle/- sleep sad .1 say:0.6 .1 heart' },
      allein: { line: null, people: { markus: 'og2:548,142> hidden' }, m: 'r push/phone idle/- type .1.4 l look ... .1.6 r type heart', markus: '.0.8 back drink/mug *26 @636,142 look ... .1.4 l *30 @548,142 hide' },
      echt: { m: 'r chat/phone .1 look/phone ? .0.8 chat/phone sweat .1 look/phone .0.6 chat/phone heart', markus: 'look/phone ? .0.8 chat/phone ! .1 chat/phone sweat .1 look/phone heart' }
    }
  },

  // ---------- the surprise ----------
  sq_jubel_1: {
    line: MARKETING, people: { kevin: 'og2:600,130> sit' }, m: 'r look/phone .0.8 look/phone ! .0.6 look/phone sweat .0.6 again', chantal: 'chat/phone .0.5 cheer/phone heart .0.6 again', kevin: 'chat/phone idea .0.8 look/phone .0.6 again',
    after: {
      privat: { line: ACCOUNTS, people: { elster: 'og1:664,132> sit' }, m: 'r chat/phone .0.8 look/phone ! .0.8 l look sweat .0.6 r type/-', elster: 'look/phone .0.8 chat/phone .0.6 idle/- type .1 look/phone ! write/pen .1 again' },
      lob: { line: ACCOUNTS, people: { elster: 'og1:664,132> sit' }, m: 'r chat/phone .0.8 look/phone heart .1.4 look/phone .1 heart', kevin: 'chat/phone .0.6 nod/phone heart .0.8 again', elster: 'type .0.8 look/phone ? .1 idle/phone ... .1.4 wash/hanky heart .1.4 look/phone .2 wash/hanky' },
      raus: { line: null, shots: ['og1:418,110,1.9+2.2-9'], people: { elster: 'og1:500,136< hidden' }, extras: { me: 'mueller@og1:352,136> hidden' }, m: 'r push/phone .0.4 idle/- look sweat .0.8 type', me: '.2 back *20 @404,136 wave .0.8 idle look .1.2 r look ? .0.8', elster: '.2 back carry/folder *24 @448,136 *24 @410,146 @350,146 hide' }
    }
  },
  sq_jubel_2a: {
    line: ACCOUNTS, m: 'r look/phone .0.8 look/phone ? .0.6 l look .0.5 again', elster: 'chat/phone .0.6 look/phone .0.4 idle/- type .0.8 again',
    after: {
      locher: { line: null, shots: ['og1:664,112,1.9+1.6-11'], things: [pic('holepunch', 'og1', 680, 117, { depth: 137, late: 4.4 })], people: { kevin: 'og1:700,140<', gabi: 'og1:626,140>' }, m: 'r chat/phone ~shrug push/phone idle/- type', gabi: '.2 show/box .0.8 push/box idle/- clap heart', kevin: '.2 look ? .2 clap', elster: 'idle/- .2.6 reach .0.8 look ! .1.4 push .0.5 push .0.6 heart' },
      rgb: { line: null, shots: ['og1:664,112,1.9+1.4-11'], things: [pic('rgbcalc', 'og1', 680, 117, { depth: 137 }), ...['255,70,160', '80,220,255', '255,210,60'].map((col, i) => thing('blinker', 'og1', 676 + i * 4, 112, { w: 4, h: 3, hz: 0.7 + i * 0.3, col, depth: 138 })), thing('glow', 'og1', 640, 60, { w: 80, h: 70, col: '255,90,200', a: 0.1, depth: 700 })], people: { kevin: 'og1:706,140<' }, m: 'r chat/phone push/phone idle/- type', elster: '.1.4 push .0.4 push note .0.8 look ? .0.6 push note .0.6 nod .0.6', kevin: '.1.2 cheer heart .1.6 clap .1 ~thumbs' },
      allein: { line: null, shots: ['og1:672,112,1.9+1.2-12'], things: [pic('holepunch', 'og1', 680, 117, { depth: 137, late: 3.2 })], people: { elster: 'og1:560,140> hidden' }, extras: { me: 'mueller@og1:760,140< hidden' }, m: 'r push/phone .0.3 idle/- type', me: '.1 back show/bag *40 @698,140 push/bag .0.4 idle/- look .0.3 r *46 @770,140 hide', elster: '.6 back drink/mug *26 @640,138 look ! .1 nod .0.6 r look heart' }
    }
  },
  sq_jubel_2b: {
    line: ACCOUNTS, m: 'r look/phone .0.8 look/phone ? .0.6 look/phone note .0.8 again', elster: 'phoneup/phone .0.8 ! .0.8 look/phone .0.6 phoneup/phone .0.8 !:1.4 .0.6 chat/phone .0.6 again',
    after: {
      zweite: { line: null, shots: ['og1:584,112,1.8+1.4-12'], dark: { og1: [1, 2.8, 0.5] }, things: PARTY, people: { ...GUESTS, elster: 'og1:634,138< hidden' }, m: 'r chat/phone push/phone idle/- type', chantal: 'huddle .3.8 stand cheer heart .1 wash/hanky heart', kevin: 'crouch .3.9 stand cheer .1 clap', markus: 'crouch .4 stand cheer .0.6 ! phone/phone say:1.4 sweat', elster: '.2.8 back .1.2 shiver !:3 .1.8 idle nod .1 look' },
      zeit: { line: null, shots: ['og1:584,112,1.8+1.4-12'], things: PARTY, people: { ...GUESTS, elster: 'og1:634,138< hidden', gabi: 'og1:530,150>' }, m: 'r chat/phone push/phone idle/- type', chantal: 'huddle .3 stand cheer .2.6 cheer note', kevin: 'crouch .3.2 stand cheer .2.8 cheer note', markus: 'crouch .3.4 stand cheer .3 clap note', gabi: '.3 cheer .1.8 cheer note clap', elster: '.2.6 back .1.6 cross say:0.8 .1.4 nod heart' },
      chantal: { line: null, shots: ['og1:584,112,1.8+1.4-13'], people: { ...GUESTS, gabi: 'og1:530,150>', elster: 'og1:640,138< hidden' }, m: 'r chat/phone .0.6 cheer/phone push/phone idle/- type', chantal: RECEIPT, kevin: RECEIPT, markus: RECEIPT, gabi: RECEIPT, elster: '.3.4 back look ? .1 @624,140 look ! .1 wash/hanky heart .1.4 idle/- @610,139 sit sad heart' }
    }
  },
  sq_jubel_2c: {
    line: ACCOUNTS, m: 'r look/phone ! .0.8 look/phone sweat .0.6 again', elster: 'chat/phone .0.6 cross/- .0.8 look/phone .0.6 again',
    after: {
      formular: { m: 'r push/phone idle/- write/pen .1 look ... .1 write/pen .0.8 show/paper .0.4 push/- heart', elster: 'cross .3.2 look/paper .1 push/- .0.4 write/pen .0.8 nod heart' },
      wahr: { line: null, shots: ['og1:584,112,1.8+1.2-12'], things: PARTY, people: { elster: 'og1:612,146<', chantal: 'og1:520,146> hidden' }, extras: { me: 'mueller@og1:548,150> hidden' }, m: 'r chat/phone push/phone idle/- type', elster: '.1.2 push .0.4 <20 push .0.4 r look .0.6 write/pen .0.6 l look idle/-', chantal: '.4 back *46 @534,146 look ! sad .1.4 sad', me: '.5.2 back look .1 r drink/cakeslice heart' },
      zurueck: { line: null, shots: ['og1:418,110,1.9+1.6-11'], people: { elster: 'og1:408,138>', kevin: 'og1:434,138<', chantal: 'og1:382,140>' }, m: 'r push/phone .0.6 look/phone sweat .1 type/-', elster: 'show/clipboard .1.4 ~point .1.6 l show/clipboard .1.4 nod', kevin: '.1.8 write/pen .1 idle/- nod sweat', chantal: 'sad .3.4 write/pen .1 idle/- sad' }
    }
  },

  // ---------- whatever ----------
  sq_egal_1: {
    line: MARKETING, people: { kevin: 'og2:600,130> sit' }, m: 'r look/phone .0.8 look/phone ? .0.6 again', chantal: 'chat/phone anger .0.6 look/phone .0.5 yell/phone .0.5 again', kevin: 'chat/phone note .0.8 look/phone .0.6 again',
    after: {
      kneipe: { line: null, m: 'r push/phone idle/- call say:0.6 .1 ? .1.6 ... .1.4 look ? .0.6 nod', kevin: 'look/phone .0.8 cheer/phone heart .0.8 r look' },
      topf: { m: 'r chat/phone .0.6 look/phone ! .0.8 l look sweat .0.6 r look/phone', chantal: 'look/phone ! .0.4 cheer/phone heart .0.8 chat/phone .0.4 chat/phone heart', kevin: 'look/phone ? .1 l look .0.8 r type/-' },
      zehn: { line: null, shots: ['og2:378,108,1.9+2.6-9'], things: [pic('shrugposter', 'og2', 371, 78, { depth: 4, late: 5.6 })], people: { kevin: 'og2:600,130> sit' }, extras: { k: 'kevin@og2:450,134< hidden show/poster' }, m: 'r chat/phone .0.6 push/phone idle/- sleep .1 type', kevin: 'look/phone ! cheer/phone note .0.8 type/- .1', k: '.2.6 back *40 @382,126 reach/- .1 idle ~shrug note' }
    }
  },
  sq_egal_2a: {
    m: 'r look/phone .0.8 chat/phone .0.5 look/phone ? .0.8 again', line: null,
    after: {
      stuehle: {
        shots: ['eg:650,116,1.7+1.4-5', 'eg:850,116,1.7+6.4-7'], extras: { me: 'mueller@eg:596,164> hidden', a: 'markus@eg:570,160> hidden', b: 'kevin@eg:548,166> hidden', c: 'egon@eg:528,162> hidden' },
        things: [[596, 164, 1.6], [570, 160, 2], [548, 166, 2.4], [528, 162, 2.8]].map(([x, y, s]) => pic('bosschair', 'eg', x + 13, y, { depth: y + 0.5, way: [[s, x + 13], [s + (980 - x) / 38, 993]] })),
        m: 'r push/phone idle/- type', me: '.1.6 back push *38 @980,164 hide', a: '.2 back push *38 @980,160 hide', b: '.2.4 back push *38 @980,166 hide', c: '.2.8 back push *38 @980,162 hide'
      },
      stehen: { m: 'r chat/phone .0.6 nod/phone heart .1 push/phone idle/- stand cheer .0.6 look' },
      karte: { line: ACCOUNTS, people: { elster: 'og1:664,132> sit' }, m: 'r look/phone .0.6 chat/phone ? .0.8 look/phone note .0.8 type/-', elster: 'look/phone .0.8 nod/phone heart .0.6 write/pen .1 look/phone' }
    }
  },
  sq_egal_2b: {
    line: { floor: 'og2', x: 156, y: 136, w: 90 }, people: { chantal: 'og2:172,140<' }, things: [HEAD(), CLAYBOX, pic('hairdryer', 'og2', 141, 115, { depth: 139.5 })], m: READS, chantal: 'wash .0.8 phoneup/phone .0.6 idle/- wash .0.6 again',
    after: {
      tasse: { line: null, shots: ['og2:156,106,1.9+1.4-10'], things: [CLAYBOX, HEAD({ lasts: 3.4 })], people: { chantal: 'og2:182,142<', kevin: 'og2:120,134> hidden' }, extras: { me: 'mueller@og2:210,140< hidden' }, m: 'r chat/phone push/phone idle/- type', chantal: 'look/phone anger .0.8 cross/- .2 sad', kevin: '.2 back @132,138 r reach .0.8 drink/clayhead .1 heart drink/clayhead', me: '.4.4 back look ? .1 ... .1 sweat' },
      deckel: { line: null, shots: ['og2:156,106,1.9+1.2-11'], things: [CLAYBOX, HEAD(), pic('claylid', 'og2', 158, 115, { depth: 139.4, late: 6.4 })], extras: { me: 'mueller@og2:132,140>' }, m: 'r chat/phone push/phone idle/- type', chantal: 'wash .1.4 look .0.4 wash .1.2 ~point heart', me: 'wash .1.2 look .0.4 wash .2.4 look ? .0.6 heart' },
      foehn: { line: null, shots: ['og2:156,106,1.9+0.6-4', 'ug:392,106,1.9+4.6-8'], dark: { og2: [1.8, 3.2, 0.5] }, things: [CLAYBOX, HEAD(), pic('hairdryer', 'og2', 141, 115, { depth: 139.5 }), thing('zap', 'og2', 145, 108, { depth: 140, late: 1.6, lasts: 0.8 })], people: { egon: 'ug:310,132> hidden' }, extras: { me: 'mueller@ug:470,132< hidden' }, m: 'r look/phone .1 ! push/phone idle/- look', chantal: 'wash .1.4 shiver ! .1 look sweat', me: '.4.6 back *60 @402,124 reach .0.5 push .0.6 idle heart', egon: '.6 back *46 @366,130 look ? .1 cross' }
    }
  },
  sq_egal_2c: {
    line: HR, people: { hrclerk: 'og4:90,132> sit' }, m: 'r look/phone .0.8 look/phone ! .0.6 look/phone ? .0.6 again', hrclerk: 'type .1 look/paper .0.6 idle/- type .0.8 again',
    after: {
      keins: { m: 'r chat/phone .0.5 push/phone idle/- sleep heart .1.4 type', hrclerk: 'look ? .0.6 type .0.8 nod heart .0.6 write/pen .1' },
      stuehle: { line: null, shots: ['og2:210,106,1.9+1.4-11'], things: [pic('stool', 'og2', 196, 144, { depth: 143, late: 2.6 }), pic('stool', 'og2', 236, 146, { depth: 145, late: 4.4 })], people: { egon: 'og2:276,142< hidden' }, extras: { me: 'mueller@og2:170,140>' }, m: 'r chat/phone push/phone idle/- type', me: 'look .1.6 ! .1 look .2.4 heart nod', egon: '.1.4 back show/box *40 @214,144 push/- .0.6 r >18 bent push .0.8 stand look .0.4 ~thumbs note' },
      ruecktritt: { line: SALES, people: { markus: 'og1:806,132> sit' }, m: 'r chat/phone .0.6 look/phone ! .0.8 look/phone note .0.8 sleep/- heart', markus: 'look/phone .0.6 cheer/phone .0.8 look/phone ? .0.6 sad sleep/phone' }
    }
  },

  // ---------- nothing but pictures ----------
  sq_fotos_1: {
    line: { floor: 'ug', x: 140, y: 138, w: 100 }, people: { egon: 'ug:160,136<' }, things: [LEAK], m: READS, egon: 'phoneup/phone .0.8 look/phone .0.5 <8 phoneup/phone .0.8 look/phone ? .0.6 >0 again',
    after: {
      eimer: { line: null, shots: ['ug:140,108,1.9+1-12'], things: [LEAK], extras: { me: 'mueller@ug:290,138< hidden' }, people: { egon: 'ug:206,132<' }, m: 'r push/phone .0.2 idle/- ! stand *60 @560,136 hide', me: '.1 back show/bucket *66 @146,140 look/bucket ? .1.4 r look/bucket ! .0.8 cross/- .0.4 l bent wash .1.4', egon: 'idle/phone .2.6 l phoneup/phone .0.8 note *30 @176,136 phoneup/phone .1 again' },
      tasse: { line: null, shots: ['ug:80,108,1.9+1.4-12'], people: { egon: 'ug:62,136>' }, extras: { me: 'mueller@ug:190,136< hidden' }, m: 'r phoneup/phone .0.6 push/phone idle/- type', egon: 'phoneup/phone .0.6 idle/- .1.2 show/mug .0.6 drink/mug .0.8 say:1 .1 ~show again', me: '.1.4 back *34 @100,136 .0.4 drink/mug heart .1.2 nod say:0.8 .0.8 drink/mug .1 again' },
      tippen: { m: 'r look/phone .0.6 look/phone .0.4 ! .0.4 look/phone .0.4 ! .0.4 l look .0.8 r look/phone heart', egon: 'look/phone ? .0.8 ! chat/phone .0.4 cheer/phone .0.4 chat/phone .0.5 l look .0.3 chat/phone .0.5 r look .0.3 chat/phone' }
    }
  },
  sq_fotos_2a: {
    line: { floor: 'ug', x: 420, y: 132, w: 110 }, people: { egon: 'ug:420,132>' }, m: READS, egon: 'phoneup/phone .0.5 phoneup/phone .0.5 look/phone .0.4 phoneup/phone .0.6 again',
    after: {
      suche: { line: null, shots: [`${CELLAR}+2.2-11`], dark: { ug: [4.4, 6.4, 0.45] }, things: [pic('photoprint', 'ug', 438, 84, { depth: 4, late: 9.2 })], people: { wichtig: 'ug:500,134< hidden', egon: 'ug:340,132> hidden' }, m: 'r look/phone .0.6 look/phone .0.6 look/phone ! .0.6 push/phone idle/- type', wichtig: '.2.2 back *34 @446,128 reach .0.5 idle nod r *40 @512,134 hide', egon: '.6.6 back show/paper *40 @430,128 reach/- .0.8 cross nod' },
      film: { line: null, people: { chantal: 'og2:560,140> hidden' }, things: [ZOOM('cellarfilm', { late: 0.6, lasts: 5 })], m: 'r look/phone .0.8 note .2.4 look/phone .1.4 l show/phone .1.6 r look/phone', chantal: '.3.4 back *46 @658,140 look/phone ? .0.8 cheer/phone heart .0.6 phoneup/phone .0.6 chat/phone heart' },
      birne: { line: null, shots: [`${CELLAR}+1.2-12`], things: [pic('stool', 'ug', 432, 138, { depth: 131 }), thing('blinker', 'ug', 428, 40, { w: 10, h: 4, hz: 2.2, col: '255,240,190', depth: 126, late: 8 })], people: { egon: 'ug:404,132>' }, extras: { me: 'mueller@ug:520,134< hidden show/bulb' }, m: 'r push/phone idle/- stand *46 @560,136 hide', me: '.1.2 back *40 @456,132 .0.6 push/- .3 look ~shrug .1 heart', egon: 'look/phone .2.6 reach/bulb .0.6 idle/- @432,132 up:9 reach .1.2 up:0 l <0 r phoneup/phone .0.8 nod/-' }
    }
  },
  sq_fotos_2b: {
    line: { floor: 'roof', x: 440, y: 128, w: 110 }, people: { egon: 'roof:412,130>' }, things: STOOLS, m: 'r look/phone .0.8 nod/phone .0.6 look/phone heart .0.6 again', egon: 'phoneup/phone .0.8 look .0.6 look/phone .0.6 again',
    after: {
      dach: { line: null, shots: ['roof:440,104,1.8+1.4-13'], things: STOOLS, extras: { me: 'mueller@roof:520,132< hidden' }, m: 'r push/phone idle/- stand *46 @560,136 hide', me: '.1.4 back *34 @474,132 l drink/bread .1.4 look nod .1.4 look heart', egon: '.1.2 drink/bread .1.4 idle/- ~point say:0.6 .1.4 ~point .1 phoneup/phone .0.8 idle/- ~shrug say:0.6' },
      // nobody sees him come: he looks left once, and there it lies
      stapel: { line: null, things: [pic('papers', 'og2', 722, 117, { depth: 137 }), pic('wrappedbread', 'og2', 706, 117, { depth: 137, late: 4 })], m: 'r phoneup/phone .0.6 push/phone idle/- type .1.6 l look .1.6 r look ! .0.8 reach .0.4 look/paper ? .1.2 heart' },
      buch: { line: null, extras: { e: 'egon@og2:560,140> hidden' }, people: { wichtig: 'og2:544,146> hidden' }, m: 'r look/phone .0.6 write/pen .1.4 look/phone .0.4 write/pen .1 show/book l say:0.5 .3 look', wichtig: '.2.8 back *46 @640,146 reach show/book cheer/book .1 ! nod heart', e: '.3.6 back *46 @664,140 look/book .1.2 write/pen .0.6 idle/- cross nod' }
    }
  },
  sq_fotos_2c: {
    line: { floor: 'ug', x: 90, y: 134, w: 100 }, people: { egon: 'ug:92,136>' }, things: [pic('hammer0', 'ug', 72, 118, { depth: 126 })], m: 'r look/phone ? .0.8 look/phone note .0.8 again', egon: 'phone/phone say:0.8 look/phone ? .0.6 yell/phone .0.5 look/phone anger .0.6 yell/phone .0.4 again',
    after: {
      lernen: { line: null, shots: ['ug:104,108,1.9+1.2-12'], extras: { me: 'mueller@ug:200,136< hidden' }, m: 'r push/phone idle/- stand *46 @560,136 hide', me: '.1.2 back *40 @124,138 look ... .0.8 ~point say:0.5 .1.8 cheer note', egon: 'look/phone sad .2 phone/phone say:0.5 .0.6 look/phone ! .0.5 yell/phone anger .0.4 yell/phone .0.5 look/phone heart cheer/phone' },
      hammel: { shots: ['ug:470,108,1.9+4.8-9'], line: null, things: [pic('hay', 'ug', 474, 131, { depth: 131, late: 0 })], people: { gabi: 'og2:556,140> hidden', egon: 'ug:380,134> hidden' }, m: 'r chat/phone note .0.6 push/phone idle/- l look .1.4 ~shrug say:0.5 .1 type', gabi: '.0.8 back *50 @660,140 say:0.8 ? .1.4 look !', egon: '.5.2 back *34 @448,134 look ? .1 scratch .1 bent look ? .1 stand ~shrug' },
      bericht: { line: null, shots: ['og5:700,108,1.85+2.4-9'], people: { wichtig: 'og5:700,138<' }, m: 'r type .1.6 type note .0.6 push .0.4 sleep', wichtig: 'look/paper .2.8 look/paper .1.4 nod/paper heart .0.8 ~thumbs look/paper' }
    }
  }
});
