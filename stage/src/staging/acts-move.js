import { thing } from './acts-kit.js';
import { pic } from './errand-things.js';
import { worded } from './words.js';

// The week of the move (sq_move_*), played: a carton nobody will own up to,
// beside whoever found it, and what comes out of it at the one who gets it.
// Each from its German text (src/staging/acts.js says how a line is read).

const READS = 'r look/phone ? .0.8 chat/phone ... .0.7 look/phone .0.9 again';
const SENT = 'r chat/phone .0.5 push/phone .0.3 idle/- type';
/** Where the cartons of the second floor are opened: the corridor, before the stairs. */
const HALL = { floor: 'og2', x: 446, y: 136, w: 112, people: 2 };
const box = (o = {}) => thing('movebox', 'og2', 440, 142, { label: '7', depth: 141, ...o });
const EGON = 'og2:424,140>', OTHER = 'og2:484,140<';
/** Kevin and Müller at home in the IT; the sales desk; Elster's; the boss's office. */
const ITKEVIN = 'og2:632,112,1.8+1.2-13', SALES = 'og1:812,112,1.85+1.2-13', BOOKS = 'og1:676,112,1.85+1.2-13', CEO = 'og5:738,106,1.85+1.2-13';
const ELSTER = 'og1:664,132> sit', MARKUS = 'og1:806,132> sit', KEVIN = 'og2:600,130> sit';

export const ACTS_MOVE = worded({
  // ---------- 300 clips, by size, and a ruler to check the ruler ----------
  sq_move_rattle: {
    line: HALL, things: [box({ label: '3', opens: 0, hops: true })], people: { egon: EGON, kevin: OTHER }, m: READS,
    egon: 'reach .0.4 show/ruler .1 look/ruler ? .0.8 idle/- chat/phone .0.8 again', kevin: 'chat/phone .0.8 ~point say:0.6 .1 again',
    after: {
      // she counts; size 2, and that she has never done before
      elster: {
        line: null, shots: [BOOKS], things: [thing('movebox', 'og1', 698, 142, { label: '3', opens: 0, depth: 141 })], people: { elster: ELSTER }, extras: { me: 'mueller@og1:628,142>' }, m: SENT, egon: 'l *28 @348,140', kevin: 'l *28 @356,142',
        elster: 'write/pen .1 look/ruler .0.8 show/ruler .0.8 look/ruler nod .0.8 l show/clip .1.4 idle/- .0.6 look heart .1 r type', me: 'look .3.2 reach/clip .0.6 look/clip ! .1.2 ~thumbs heart'
      },
      // a chain as far as the server room; she counts what is not there
      kevin: {
        line: null, shots: ['ug:556,110,1.85+1.2-6', 'og2:420,110,1.85+7.8-9'], things: [pic('clipchain', 'ug', 470, 139, { depth: 2 }), pic('clipchain', 'ug', 506, 139, { depth: 2 }), pic('clipchain', 'ug', 542, 139, { depth: 2, late: 2.6 }), pic('clipchain', 'ug', 578, 139, { depth: 2, late: 4.4 })],
        extras: { k: 'kevin@ug:560,142>' }, people: { elster: 'og2:352,140>' }, m: SENT, egon: 'hide', kevin: 'hide',
        k: 'bent push/clip .1.2 stand *20 @590,142 bent push/clip .1 stand idle/- cheer idea .1.6 look', elster: '.7.6 look write .0.8 *16 @392,140 look ? .0.8 raise .0.6 idle *16 @430,140 look sad .1 raise .0.6 idle *16 @468,140'
      },
      markus: {
        line: null, shots: [SALES], things: [thing('movebox', 'og1', 770, 143, { label: '3', opens: 0, depth: 142 })], people: { markus: 'og1:760,140>', elster: 'og1:708,142>' }, m: SENT, egon: 'l *28 @348,140', kevin: 'l *28 @356,142',
        markus: 'bent reach .0.6 stand look ? .0.6 sad .0.8 show/ruler sweat .0.5 look/ruler .0.4 show/ruler .0.5 yell/- ! anger .0.6 +plaster wash sad .1.4 look', elster: 'look .5.2 ... .0.8 show/paper .1.8 nod/paper'
      }
    }
  },

  // ---------- straw, a bulb, 37.5 degrees ----------
  sq_move_warm: {
    line: { ...HALL, x: 454 }, things: [thing('warmbox', 'og2', 440, 142, { depth: 141 })], people: { gabi: OTHER, egon: EGON }, m: READS,
    gabi: 'look ? .0.6 chat/phone .0.8 reach .0.6 look sweat .0.8 again', egon: 'look .1 raise .0.6 idle heart .0.8 again',
    after: {
      // with both arms, very slowly, and he talks to it on the way
      egon: {
        line: null, shots: ['ug:236,112,1.85+1.2-14'], things: [thing('warmbox', 'ug', 174, 141, { depth: 140, late: 9.4, hatched: 2.4 })], extras: { e: 'egon@ug:308,140<' }, m: SENT, egon: 'hide', gabi: 'l *28 @348,140',
        e: 'carry/movebox say:0.6 *13 @262,140 look say:0.8 heart .0.8 carry/movebox *13 @226,140 say:0.7 .0.8 *16 @206,140 push/- .0.5 idle look heart .1.4 huddle'
      },
      // something in the straw says 'cheep'
      chantal: {
        line: null, shots: ['og1:196,112,1.85+1.2-13'], things: [thing('warmbox', 'og1', 208, 141, { depth: 140, hatched: 4.2 })], people: { chantal: 'og1:200,142>', lena: 'og1:268,143<' }, m: SENT, egon: 'l *28 @348,140', gabi: 'l *28 @356,142',
        chantal: 'bent sleep heart .1.6 stand scratch ? .1.2 look ! .0.6 selfie/phone say:0.6 .1 cheer/phone heart .1.4 selfie/phone', lena: 'look .4.6 ! .0.6 clap .1.4 heart'
      },
      // a protocol he does not know yet; he takes notes
      kevin: {
        line: null, shots: [ITKEVIN], things: [thing('warmbox', 'og2', 566, 142, { depth: 141, hatched: 4.4 }), thing('cable', 'og2', 584, 141, { len: 34, col: '#5aa9ff', depth: 140 })], people: { kevin: KEVIN }, m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .3.4 l look ? .2 r type', egon: 'l *28 @348,140', gabi: 'l *28 @356,142',
        kevin: 'type .1.4 ~shrug .1.2 type .1.4 l look ! .0.8 write/pen .1.4 look ? .0.8 write/pen .1.2 cheer heart'
      }
    }
  },

  // ---------- 48 kilos of cable, and none fits anything ----------
  sq_move_heavy: {
    line: HALL, things: [box({ label: '5', opens: 0, inside: 'cablebox', w: 28 })], people: { egon: EGON }, m: READS, egon: 'show/cable .0.8 look/cable ? .0.6 lean/- sweat .1 idle chat/phone .0.8 again',
    after: {
      // 'that is SCART', he says softly; there are seven of them now
      kevin: {
        line: null, shots: [ITKEVIN], things: [thing('movebox', 'og2', 560, 141, { label: '6', depth: 139 }), thing('movebox', 'og2', 560, 123, { label: '4', depth: 140 }), thing('movebox', 'og2', 584, 144, { label: '5', depth: 143, late: 7, w: 28 })], people: { kevin: 'og2:636,140<' }, extras: { e: 'egon@og2:540,142>' }, m: SENT, egon: 'hide',
        kevin: 'look .0.8 bent reach .0.6 stand show/cable .1.4 look/cable heart say:0.6 .1.2 bent push/cable .0.6 stand push/- .0.5 sad .1.2 look', e: 'lean sweat .2 idle look ... .1.4 ~shrug'
      },
      // 'networking'; one visitor asked where it is plugged in, he was allowed to leave
      boss: {
        line: null, shots: [CEO], things: [thing('cable', 'og5', 716, 90, { len: 78, depth: 3 }), thing('cable', 'og5', 722, 98, { len: 66, col: '#5aa9ff', depth: 3, late: 1.8 }), pic('cablebox', 'og5', 748, 88, { depth: 4 })], people: { wichtig: 'og5:692,140>' }, extras: { v: 'clerk1@og5:772,142<' }, m: SENT, egon: 'l *28 @348,140',
        wichtig: 'l push .0.6 push .0.6 r ~show say:0.8 .1.2 cheer .1.4 look ? .0.6 anger ~point say:0.6 .1', v: 'look .2.4 ? .0.8 scratch .1 ~point say:0.6 .1.2 ! sweat .1 r *40 @880,142 hide'
      },
      // knee bends, four; at the fifth the bottom goes - the carton's
      markus: {
        line: null, shots: [SALES], things: [thing('movebox', 'og1', 744, 143, { label: '5', depth: 142, w: 28, lasts: 4.6 }), pic('cablebox', 'og1', 742, 145, { depth: 147, late: 4.6 }), pic('cablebox', 'og1', 756, 143, { depth: 146, late: 4.8 })], people: { markus: 'og1:758,141>' }, extras: { k: 'kevin@og1:812,143< hidden' }, m: SENT, egon: 'l *28 @348,140',
        markus: 'carry/movebox crouch .0.5 stand .0.4 crouch sweat .0.5 stand .0.4 crouch .0.5 stand .0.4 crouch sweat .0.7 idle/- ground ! .1.4 raise .1 idle sad .1 raise', k: '.6.8 back @782,143 bent look ? .0.6 reach .0.8 stand show/cable .1 ~thumbs'
      }
    }
  },

  // ---------- fourteen alarm clocks, each with a name on it ----------
  sq_move_ticking: {
    line: HALL, things: [box({ label: '9', opens: 0, inside: null }), thing('clocks', 'og2', 443, 125, { n: 2, rings: true, depth: 140 })], people: { egon: EGON, gabi: OTHER }, m: READS,
    egon: 'bent look .1 stand show/alarmclock .1 look/alarmclock ? .0.8 idle/- .0.5 again', gabi: 'look sweat .0.8 chat/phone .0.8 again',
    after: {
      // 'Accounts? He is coming over now.' Seconds later Markus walks past
      gabi: {
        line: null, shots: ['eg:436,110,1.8+1.2-14'], things: [thing('clocks', 'eg', 398, 130, { n: 4, rings: true, depth: 143 })], people: { markus: 'eg:346,146> hidden' }, extras: { me: 'mueller@eg:488,146<', g: 'gabi@eg:420,124> sit' }, m: SENT, egon: 'l *28 @348,140', gabi: 'hide',
        g: 'look ! .0.5 phone/phone say:0.8 .1.2 idle/- look .1.8 r look .0.6 ... .0.8 l push/alarmclock .0.6 idle/- r look', me: 'look .2.6 ! .1.6 ~point say:0.6 .1.2 ? .1', markus: '.2.4 back *40 @444,148 .0.2 *40 @560,148 hide'
      },
      // everybody carries one with somebody else's name on it
      boss: {
        line: null, shots: ['og3:192,110,1.75+1.2-14'], extras: { w: 'wichtig@og3:92,142>', a: 'clerk1@og3:162,140<', b: 'clerk2@og3:222,143<', c: 'hrclerk@og3:272,140<' }, things: [thing('ringing', 'og3', 228, 112, { side: 1, gap: 2, late: 6, lasts: 7, depth: 600 })], m: SENT, egon: 'l *28 @348,140', gabi: 'l *28 @356,142',
        w: 'show/alarmclock .0.6 *30 @140,142 push/alarmclock .0.4 show/alarmclock .0.3 *34 @200,145 push/alarmclock .0.5 cheer/- .1.4 ~thumbs', a: 'look .2 reach .0.4 look/alarmclock ? .1.6 l look/alarmclock .1 ~shrug', b: 'look .4 reach .0.4 look/alarmclock .0.8 ! shiver .0.8 look/alarmclock anger .1', c: 'look .5.4 ? .1.4 cross ...'
      },
      // to the minute, only not with what was stamped
      elster: {
        line: null, shots: [BOOKS], things: [thing('movebox', 'og1', 698, 143, { label: '9', opens: 0, depth: 142 }), thing('clocks', 'og1', 678, 118, { n: 2, depth: 136 })], people: { elster: ELSTER }, extras: { me: 'mueller@og1:628,142>' }, m: SENT, egon: 'l *28 @348,140', gabi: 'l *28 @356,142',
        elster: 'look/alarmclock .0.8 look/paper .0.8 look/alarmclock .0.6 look/paper ! .1 idle/- r look .0.4 l look sweat .0.8 whisper .1.2 idle/- r write/pen .1.4 push/letter .0.5 idle/- type', me: 'look .3.4 ? .1.8 ... .1.4 ~shrug'
      }
    }
  },

  // ---------- the fish: 'For Daddy' ----------
  sq_move_singing: {
    line: HALL, things: [box({ label: '11', opens: 0, hops: true, w: 30 }), thing('singfish', 'og2', 440, 126, { depth: 140 }), thing('tune', 'og2', 466, 104, { depth: 600 })], people: { kevin: EGON }, extras: { f: 'clerk1@og2:488,141<' }, m: READS,
    kevin: 'look ? .0.8 look/phone say:0.6 .0.8 ~point .0.8 again', f: 'look note .1.2 nod .0.8 again',
    after: {
      // you hear the fish; then you hear somebody singing the second voice
      boss: {
        line: null, shots: [CEO], things: [thing('singfish', 'og5', 770, 128, { depth: 142 }), thing('tune', 'og5', 786, 104, { depth: 600 })], people: { wichtig: 'og5:726,142>' }, m: SENT, kevin: 'l *28 @348,140', f: 'l *28 @344,142',
        wichtig: 'r look .0.8 l look .0.6 r look heart .1 say:0.8 note .1 raise say:0.8 .0.8 dance note .2.2 idle sad wash/hanky .1 idle/- look heart'
      },
      // after the fortieth time there is a vote; at the banister somebody listens
      markus: {
        line: null, shots: ['og3:262,108,1.8+1.2-8', 'og3:462,108,1.85+9.6-6'], things: [thing('singfish', 'og3', 288, 92, { depth: 4 }), thing('tune', 'og3', 304, 72, { depth: 600 })], people: { markus: 'og3:262,142>' }, extras: { a: 'clerk2@og3:204,143>', b: 'hrclerk@og3:330,143<', w: 'wichtig@og3:480,140<' }, m: SENT, kevin: 'l *28 @348,140', f: '.0.4 l *28 @344,142',
        markus: 'cheer .1 dance note .2.2 idle ~thumbs .1.4 look ? .1 sad', a: 'look .1.6 raise anger .1.4 cross anger', b: 'look note .1.4 raise .1.4 cross ... ', w: 'look .9 nod note heart .1.2 wash/hanky .1 nod note'
      },
      // 400 hearts, one of them after nine seconds from 'DrW_privat'
      chantal: {
        line: { floor: 'og5', x: 748, y: 126, w: 84, people: 1 }, shots: ['og1:212,110,1.85+1.2-13'], things: [thing('singfish', 'og1', 196, 92, { depth: 4 }), thing('tune', 'og1', 212, 72, { depth: 600 })], people: { chantal: 'og1:188,142>', lena: 'og1:248,142<', wichtig: 'og5:748,126< sit' }, m: SENT, kevin: 'l *28 @348,140', f: 'l *28 @344,142',
        chantal: 'cheer/phone .0.8 selfie/phone say:0.8 .1.4 dance/phone .1.8 look/phone heart .1 cheer/phone', lena: 'hold/phone .4 idle/- clap heart .1.4 clap', wichtig: 'look/phone .2.4 r look .0.4 l look .0.4 push/phone heart .0.6 idle/- type'
      }
    }
  },

  // ---------- a mirror with little lamps ----------
  sq_move_mirror: {
    line: HALL, things: [box({ label: '12', opens: 0 }), thing('bulbmirror', 'og2', 443, 126, { depth: 140 })], people: { egon: EGON, kevin: OTHER }, m: READS, egon: 'look .1 ? .1 ~shrug .1 again', kevin: 'look ! .0.8 l look .0.4 chat/phone .0.8 again',
    after: {
      // 'there you are', and she sets your collar straight in passing
      chantal: {
        line: null, shots: ['og1:158,112,1.85+1.2-13'], things: [thing('bulbmirror', 'og1', 176, 117, { depth: 137 })], people: { chantal: 'og1:196,142<' }, extras: { me: 'mueller@og1:246,143<' }, m: SENT, egon: 'l *28 @348,140', kevin: 'l *28 @356,142',
        chantal: 'look heart .1 wave .1 say:0.6 .0.8 scratch .0.8 idle r *22 @230,143 reach .1.4 ~thumbs heart', me: 'look ? .4.2 ! .0.8 +tie .0.6 look heart .1 idle'
      },
      // forty minutes, and agreed on every point, the salary included
      boss: {
        line: null, shots: [CEO], things: [thing('desk', 'og5', 690, 144, { w: 30, depth: 142 }), thing('bulbmirror', 'og5', 696, 130, { depth: 143 })], people: { wichtig: 'og5:734,142<' }, m: SENT, egon: 'l *28 @348,140', kevin: 'l *28 @356,142',
        wichtig: 'look/folder say:0.8 .1 nod/folder .1.2 ~point say:0.8 .1 nod .0.8 look money .1 nod .0.8 reach .0.6 cheer heart'
      },
      // to see who is coming; above all he sees himself, working
      kevin: {
        line: null, shots: [ITKEVIN], things: [thing('bulbmirror', 'og2', 630, 117, { depth: 134 })], extras: { k: 'kevin@og2:600,130> sit' }, m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .4 l look ... .2 r type', egon: 'l *28 @348,140', kevin: 'hide',
        k: 'type .1.2 look ? .1 type .0.8 look ... .1.2 sad .1 type .0.6 look sad .1.4 lean sad'
      }
    }
  },

  // ---------- damp, and it smells ----------
  sq_move_damp: {
    line: HALL, things: [box({ label: '13', opens: 0, wet: true, inside: 'sneakers' }), thing('steam', 'og2', 452, 118, { much: 0.4, col: '190,214,120', depth: 600 })], people: { gabi: OTHER, egon: EGON }, m: READS, gabi: 'wash/hanky anger .1 chat/phone .0.8 again', egon: 'bent look .0.8 stand nod .1 again',
    after: {
      // to air it; half an hour later the open plan is empty
      markus: {
        line: null, shots: ['og3:150,110,1.75+1.2-14'], things: [thing('movebox', 'og3', 128, 143, { label: '13', opens: 0, wet: true, inside: 'sneakers', depth: 142 }), pic('bluetowel', 'og3', 140, 141, { depth: 143 }), thing('steam', 'og3', 142, 120, { much: 1.2, col: '190,214,120', depth: 600 })], people: { markus: 'og3:104,142>' }, extras: { a: 'clerk1@og3:206,140<', b: 'clerk2@og3:254,143<' }, m: SENT, egon: 'l *28 @348,140', gabi: 'l *28 @356,142',
        markus: 'look heart .1 raise .0.8 idle .1.4 ~shrug .1.6 look ? .1 look', a: 'look .1.4 wash/hanky .0.6 ! r *44 @316,140 hide', b: 'look .2.2 sad .0.4 wash/hanky .0.6 r *50 @316,143 hide'
      },
      // the catfish does a round and lies down in the left trainer
      kevin: {
        line: null, shots: [ITKEVIN], things: [thing('desk', 'og2', 546, 143, { w: 34, depth: 141 }), pic('aquarium', 'og2', 552, 128, { big: true, depth: 142 }), pic('bluetowel', 'og2', 566, 117, { depth: 143, late: 2 }), pic('catfish', 'og2', 560, 120, { depth: 144, late: 4.4, hop: 2 })], people: { kevin: 'og2:610,142<' }, m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .4.6 l look ? .2 r type', egon: 'l *28 @348,140', gabi: 'l *28 @356,142',
        kevin: 'carry/movebox .0.6 push/movebox .0.6 idle/- look ? .1 ! .0.8 bent look .1 stand cheer heart .1.4 look heart'
      },
      // 'something will come up next year', not meant as a threat
      egon: {
        line: null, shots: ['eg:596,112,1.8+1.2-14'], things: [thing('heap', 'eg', 604, 143, { grows: 5, w: 30, depth: 141 })], extras: { g: 'gabi@eg:668,142<', e: 'egon@eg:580,140>' }, m: SENT, gabi: 'hide', egon: 'hide',
        e: 'hold/tongs .0.8 push/tongs .0.6 push/shovel .0.5 reach/shovel .0.5 push/shovel .0.5 reach/shovel .0.5 idle/- tread .1.6 idle look say:0.8 heart .1.2 nod', g: 'wash/hanky .2.4 look ? .2 sweat .1 ...'
      }
    }
  },

  // ---------- 'Only for two weeks' ----------
  sq_move_mine: {
    line: HALL, things: [box({ label: null, opens: 0, inside: 'cushion' })], people: { egon: EGON, kevin: OTHER }, m: 'r look/phone .0.9 ... .0.9 look/phone sad .1 again', egon: 'look/paper .1.2 look/paper ... .1 again', kevin: 'reach .0.5 show/mug .0.8 look/mug heart .0.8 again',
    after: {
      // your first contract; he says nothing, and says it very kindly
      me: {
        line: null, extras: { e: 'egon@og2:560,142> hidden' }, things: [thing('movebox', 'og2', 642, 143, { opens: 0, inside: 'cushion', depth: 142 })], egon: 'hide', kevin: 'l *28 @356,142',
        m: 'l look .1 reach/paper .0.6 look/paper .1.6 sad .1 look/paper heart .1.4 push/paper .0.5 idle/- l look', e: '.0.8 back *30 @620,144 look .3.2 nod .1.4 heart .1.4 l look'
      },
      // held with both hands, as one has to; that is how you sat there once
      kevin: {
        line: null, shots: [ITKEVIN], extras: { k: 'kevin@og2:600,130> sit' }, things: [pic('handleless', 'og2', 622, 116, { depth: 135, late: 5.6 })], m: 'type .1.6 l look ... .2 sad .1 heart .1.4 r type', egon: 'l *28 @348,140', kevin: 'hide',
        k: 'hold/mug .1.2 drink/mug .1.2 hold/mug heart .1.4 idle/- type .1 look say:0.7'
      },
      // she does not look at you; she noticeably does not look at you
      gabi: {
        line: null, shots: ['eg:440,110,1.8+1.2-13'], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:492,146<', a: 'clerk1@eg:372,146>' }, m: SENT, egon: 'l *28 @348,140', kevin: 'l *28 @356,142',
        gabi: '+cushion look/paper say:0.8 heart .1.2 look/paper say:0.6 .1 l look note .2 r look .0.3 l look note', me: 'look .2 sweat .1.4 r look ... .1.4 l look sad', a: 'look .1.6 heart .1 ~shrug say:0.6'
      }
    }
  },

  // ---------- carton 17, first time ----------
  sq_move_end_1: {
    line: { floor: 'og2', x: 500, y: 136, w: 100, people: 2 }, things: [thing('movebox', 'og2', 498, 143, { label: '17', depth: 142 })], people: { egon: 'og2:478,141>', kevin: 'og2:540,141<' }, m: READS, egon: 'look .1 ~shrug .1.2 again', kevin: 'look sweat .1 raise .1 idle again',
    after: {
      // a carton in it, and in that one another
      open: {
        line: null, shots: ['og2:560,112,1.8+1.2-14'], things: [thing('nestedboxes', 'og2', 524, 144, { pace: 0.75, depth: 143 })], people: { egon: 'og2:506,138>', kevin: 'og2:634,142<' }, extras: { me: 'mueller@og2:584,136<' }, m: 'hide', egon: 'look .4 bent reach .0.6 stand look .2.4 show/matchbox .0.4 shiver/matchbox .0.8 look/matchbox ? .1 nod', kevin: '*44 @634,142 l look sweat .1 ? .2.4 look .2 ! .1 ~shrug',
        me: 'bent reach .0.8 stand look ? .0.8 bent reach .0.8 stand look ... .1 bent reach .0.8 stand look sweat .1.6 ~shrug'
      },
      relabel: {
        line: null, shots: ['og2:560,112,1.8+1.2-14'], things: [thing('relabelled', 'og2', 556, 143, { every: 2.2, depth: 142 })], people: { kevin: 'og2:640,142<' }, extras: { me: 'mueller@og2:532,140>' }, m: 'hide', egon: 'l *28 @348,140', kevin: '*44 @640,142 l look .1 ? .3 ! sweat .1.4 r *30 @668,142',
        me: 'push/paper .0.6 idle/- wash .1 l look .1.6 r look ? .2 look sweat .2 lean sad'
      },
      // it is a table now
      leave: {
        line: null, shots: ['og2:560,112,1.8+1.2-14'], things: [thing('movebox', 'og2', 556, 143, { label: '17', depth: 142, w: 30, h: 16 }), pic('mug', 'og2', 560, 127, { depth: 143, late: 2.4 }), pic('foldchair', 'og2', 590, 141, { depth: 138, late: 4 })], people: { kevin: 'og2:640,141<', elster: 'og2:528,142> hidden' }, extras: { me: 'mueller@og2:676,143<' }, m: 'hide', egon: 'l *28 @348,140',
        kevin: 'look .1.8 hold/stool .1 idle/- *24 @598,140 sit type/laptop .1.6 drink/mug .1 type/laptop', elster: '.5 back bent push/stamp .0.8 stand write/clipboard .1 nod', me: 'look .3 ... .2.4 ? .2 sweat'
      }
    }
  },

  // ---------- carton 17, again ----------
  sq_move_end_2: {
    line: { floor: 'og2', x: 500, y: 136, w: 100, people: 2 }, things: [thing('movebox', 'og2', 498, 143, { label: '17', depth: 142, hops: true })], people: { gabi: 'og2:478,141>', egon: 'og2:540,141<' }, m: 'r look/phone ! .0.8 l look .0.6 r chat/phone ... .0.8 again', gabi: 'look sweat .0.8 chat/phone .0.8 again', egon: 'show/brick .1 look .0.8 again',
    after: {
      // thirty-two signatures, and Frau Elster is among them three times
      open: {
        line: null, shots: ['og2:560,112,1.8+1.2-14'], things: [thing('movebox', 'og2', 552, 143, { label: '17', opens: 1.2, depth: 142 })], people: { egon: 'og2:630,142<', gabi: 'og2:500,142>' }, extras: { me: 'mueller@og2:534,140>' }, m: 'hide',
        me: 'bent reach .1.2 stand look/paper .1.6 look/paper ! .1 write/pen .1.2 bent push/paper .0.6 stand idle/- nod heart', egon: 'idle/- *44 @630,142 l look .1.6 ? .2.4 nod', gabi: 'look sweat .2.6 ? say:0.6 .1.6 heart'
      },
      // no thank you, says the lady, and wishes you all much strength
      giveaway: {
        line: null, shots: ['eg:566,112,1.8+1.2-14'], things: [thing('movebox', 'eg', 560, 143, { label: '17', depth: 142, lasts: 3 }), thing('movebox', 'eg', 560, 143, { label: '17', depth: 142, late: 8.4 })], extras: { d: 'knitter@eg:640,142<', g: 'gabi@eg:530,140>' }, m: SENT, gabi: 'hide', g: 'look .3 cheer .1 idle .3.4 look ? .1.4 sad', egon: 'hide',
        d: 'look ? .0.8 *30 @592,142 reach/movebox .0.5 r carry/movebox *30 @690,142 .1 look/movebox ! .0.8 l carry/movebox *34 @592,142 push/movebox .0.4 idle/- ~shrug say:0.8 heart .1 r *30 @700,142'
      },
      // his ear to the wall: 'now I miss him'
      wall: {
        line: null, shots: ['ug:236,112,1.85+1.2-14'], things: [thing('movebox', 'ug', 236, 139, { label: '17', depth: 129 }), thing('brickwall', 'ug', 226, 141, { w: 44, rows: 7, pace: 0.9, depth: 131 })], extras: { me: 'mueller@ug:182,142>', e: 'egon@ug:216,141>' }, m: 'hide', gabi: 'l *28 @348,140', egon: 'hide',
        e: 'push/brick note .0.7 reach/brick .0.5 push/brick note .0.7 reach/brick .0.5 push/brick note .0.7 reach/brick .0.5 push/brick .0.6 idle/- wash .0.6 @222,143 lean .1.4 sad .1.4 lean', me: 'look .4 nod .2.4 ? .1.4 ... '
      }
    }
  }
});
