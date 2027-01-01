import { thing } from './acts-kit.js';
import { pic } from './errand-things.js';
import { worded } from './words.js';
import { THEME } from '../week/theme.js';

// The week of the high visit (sq_visit_*), played: one guest a day in the
// foyer while Gabi writes about them, what the colour of a badge sets off
// wherever it plays, and on Friday the boss with his flowers in front of the
// four who came this week. Each from its German text (src/staging/acts.js
// says how a line is read, words.js the short hand).

/** Gabi behind her counter and, beside it, who has come. */
const FOYER = { floor: 'eg', x: 458, y: 138, w: 124, people: 2 };
const READS = 'r look/phone ? .0.8 chat/phone ... .0.7 look/phone .0.8 again';
const GABI = 'chat/phone .0.7 r look ? .0.7 chat/phone .0.8 again';
/** Müller has answered and goes on with his work. */
const SENT = 'r chat/phone .0.5 push/phone .0.3 idle/- type';
const seat = (x, y, floor, o = {}) => thing('woodchair', floor, x, y, { depth: y - 1, ...o });

const ACTS = worded({
  // ---------- the man with the flask ----------
  sq_visit_thermos: {
    line: FOYER, things: [pic('foldchair', 'eg', 482, 146, { depth: 145 })], extras: { v: 'trainspotter@eg:488,146> sit' },
    m: READS, gabi: GABI, v: 'drink/thermos .1.3 look .0.6 ! write/notebook .1.2 idle/- .0.5 again',
    after: {
      // he looks at the lift, and at his watch, while the vision is shown him
      gold: {
        line: null, shots: ['og5:372,108,1.8+1.2-12'], people: { wichtig: 'og5:404,136< hidden' }, extras: { w: 'trainspotter@og5:432,142< hidden' }, m: SENT, v: 'idle/- hide',
        wichtig: '.0.6 back *26 @392,136 ~point say:1.4 .1.8 cheer say:1.2 .1.6 ~point say:1 .1.4 look ? .1.2 nod', w: '.0.6 back *26 @364,142 l look .1 look/watch .1 look/watch ... .1.4 write/notebook .1.6 sad .0.6 look/watch'
      },
      blue: {
        line: null, shots: ['og1:200,110,1.85+1.2-13'], things: [pic('foldchair', 'og1', 190, 142, { depth: 141 }), seat(222, 146, 'og1')],
        extras: { w: 'trainspotter@og1:196,142> sit', c1: 'clerk1@og1:164,144>', c2: 'clerk2@og1:176,136>' }, people: { elster: 'og1:222,146> sit' }, m: SENT, v: 'idle/- hide',
        w: 'look .1.4 ! write/notebook .2 drink/thermos .1.6 look ! write/notebook .1.4 look', elster: 'look .0.8 ~point idea .1.4 cheer .1.6 idle ~point idea .1.4 clap heart .1.4 look ?', c1: 'look say:0.6 .1.8 sad .1.6 say:0.6 .1.6 sad', c2: 'look .1.2 ~shrug .2 say:0.6 .1.8 clap'
      },
      // 10:14 and not a minute earlier: the red car waits, its driver reads up on it
      yellow: {
        line: null, shots: ['eg:846,112,1.8+1.2-13'], things: [thing('car', 'eg', 792, 154, { col: '#d9302a', depth: 154, heads: [['wichtig', 20]] }), pic('foldchair', 'eg', 868, 138, { depth: 137 })],
        extras: { w: 'trainspotter@eg:874,146<' }, m: SENT, v: 'idle/- hide', w: 'look/watch .1.4 raise .1.2 look/watch .1 ~shrug .1.4 idle/- show/paper say:1 .1.6 drink/thermos .1 look/watch again'
      }
    }
  },

  // ---------- the lady whose room is not ready ----------
  sq_visit_hotel: {
    line: FOYER, things: [pic('trolley', 'eg', 498, 142, { depth: 141 })], extras: { v: 'hotelguest@eg:488,143<' },
    m: READS, gabi: 'chat/phone .0.8 r nod .0.6 look ? .0.6 chat/phone .0.8 again', v: 'cross .1.2 say:0.6 .0.8 reach/coin .0.8 cross/- .0.8 l look .0.6 again',
    after: {
      gold: {
        line: null, shots: ['og5:548,104,1.8+1-5', 'og5:178,108,1.8+6.4-9'], things: [thing('sign', 'og5', 531, 96, { text: ['NICHT\nSTÖREN', 'DO NOT\nDISTURB'], depth: 126 }), pic('stool', 'og5', 198, 142, { depth: 141 })],
        people: { wichtig: 'og5:206,142> sit' }, extras: { w: 'hotelguest@og5:592,140<' }, m: SENT, v: 'hide',
        w: 'look .0.6 wave .1 r *24 @640,136 idle', wichtig: 'type/laptop .6 look ... .1 type/laptop .1.2 cheer .0.8 idle say:0.6 .1 type/laptop .1.6 sweat'
      },
      // the quarterly talk, in a whisper; the bed is a little hard
      blue: {
        line: null, shots: ['og1:580,112,1.85+1.2-13'], things: [pic('bathrobe', 'og1', 572, 127, { depth: 142 }), pic('trolley', 'og1', 624, 144, { depth: 143 })],
        extras: { w: 'hotelguest@og1:610,139< sit', a: 'clerk1@og1:530,146>', b: 'clerk2@og1:512,140>' }, people: { chantal: 'og1:550,139> sit' }, m: SENT, v: 'hide',
        w: 'sleep zzz .2.6 look ! .1 cross .0.8 sleep zzz .3 again', a: 'whisper .1.4 idle look .1 whisper sweat .1.6 again', b: 'look ... .1.4 whisper .1.2 idle .0.8 again', chantal: 'write/pen .1.4 whisper .1.4 r look .1 again'
      },
      yellow: {
        line: null, shots: ['og2:112,106,1.8+1-13'], things: [pic('mugorder', 'og2', 134, 101, { depth: 110, late: 4.2 })], people: { markus: 'og2:206,142< hidden' }, extras: { w: 'hotelguest@og2:146,126<' }, m: SENT, v: 'hide',
        w: 'wash/towel .1.6 reach/mug .0.6 push/mug .0.6 reach/mug .0.6 push/- nod .1 r cross .1 l wash/towel .1.6 r cross', markus: '.4.6 back *30 @78,136 look ? .1.2 scratch .1.2 r look ... .1.4 *34 @190,142 hide'
      }
    }
  },

  // ---------- the young man who asks everybody the same ----------
  sq_visit_clipboard: {
    line: FOYER, extras: { v: 'asker@eg:486,142<' },
    m: READS, gabi: 'chat/phone sweat .0.8 r look .0.6 wash/hanky .0.8 chat/phone .0.8 again', v: 'say:0.8 write/clipboard .1.6 drink/mug .0.8 idle/clipboard ? .0.8 again',
    after: {
      gold: {
        line: null, shots: ['og5:700,106,1.8+1.2-13'], people: { wichtig: 'og5:716,140<' }, extras: { w: 'asker@og5:676,142>' }, m: SENT, v: 'hide',
        wichtig: '~point say:1.6 .2 cheer say:1.4 .1.8 l ~point say:1.4 .1.6 r look say:1.2 .1.4 l cheer say:1.2 .1.4 say:2', w: 'write/clipboard .2.4 look/clipboard ? .1.4 write/clipboard .1.6 idle/clipboard ... .1.6 write/clipboard ? .1.8 write/clipboard'
      },
      // one sentence with a figure at the end, and he asks for it again
      blue: {
        line: { floor: 'og1', x: 650, y: 134, w: 110, people: 2 }, people: { elster: 'og1:664,132> sit' }, extras: { w: 'asker@og1:624,142> hidden' }, m: SENT, v: 'hide',
        w: '.1.2 back say:0.8 ? .2.2 look/clipboard ! .0.8 idle/clipboard say:0.8 .2.2 write/clipboard .1 cheer/clipboard idea .1.2 nod', elster: '.2 l look say:1 .2.4 say:1 .1.2 nod heart .1.4 r type'
      },
      yellow: {
        line: null, extras: { w: 'asker@og2:556,142> hidden' }, m: 'r chat/phone push/phone .0.3 idle/- type .3.4 l look .1 say:0.6 .1.4 ! ... .1.4 sad .0.6 r drink/mug .1.6 look drink/mug .1.4 ...', v: 'hide',
        w: '.0.8 back look/paper *40 @654,142 .0.3 show/paper cheer .1 idle/- say:0.9 ? .2.4 ... .1 drink/mug .1.4 look .0.6 drink/mug'
      }
    }
  },

  // ---------- the old lady who knits ----------
  sq_visit_knitting: {
    line: FOYER, things: [seat(490, 146, 'eg'), thing('longknit', 'eg', 495, 143, { depth: 147, len: 30, from: 8 })], extras: { v: 'knitter@eg:490,146> sit' },
    m: READS, gabi: 'chat/phone sad .0.8 r say:0.6 heart .0.8 drink/tea .0.8 chat/phone .0.8 again', v: 'tinker/knitting .1.6 nod .0.5 l look .0.4 r tinker/knitting .1.4 again',
    after: {
      gold: {
        line: null, shots: ['og5:660,106,1.8+1.2-13'], people: { wichtig: 'og5:676,140<' }, extras: { w: 'knitter@og5:640,143>' }, m: SENT, v: 'hide',
        wichtig: 'cheer say:1.4 .1.6 ~point say:1.4 .1.6 cheer say:0.8 .1 idle ! .1.6 look ... .1.6 sad .0.6 say:0.5 .1 sad', w: 'tinker/knitting nod .2 nod/knitting .1.8 idle/knitting say:0.8 .2.2 look .1.6 nod/knitting heart .1.2 reach/bread'
      },
      blue: {
        line: null, shots: ['og3:212,110,1.8+1.2-13'], things: [seat(236, 146, 'og3'), thing('longknit', 'og3', 241, 143, { depth: 147, len: 34, from: 18 })], extras: { w: 'knitter@og3:236,146> sit', a: 'clerk1@og3:176,144> hidden', b: 'clerk2@og3:158,142> hidden' }, m: SENT, v: 'hide',
        w: 'tinker/knitting .2.4 l nod/knitting .1.2 tinker/knitting .1.2 say:0.6 .1.4 tinker/knitting heart .1.6 nod/knitting .1 say:0.5 .1 r tinker/knitting', a: '.0.6 back *30 @212,146 say:1 sad .1.6 wash/hanky .1.6 idle/- heart .0.8 l *30 @152,146', b: '.4.6 back show/letter *30 @206,142 say:0.8 .1.2 idle/letter ? .1.4 cheer/-'
      },
      // two metres long, in company blue, with button eyes
      yellow: {
        line: null, shots: ['ug:572,110,1.8+1.2-13'], things: [pic('draughtsnake', 'ug', 512, 136, { depth: 134, late: 3.2 })], people: { egon: 'ug:640,138<' }, extras: { w: 'knitter@ug:584,132<' }, m: SENT, v: 'hide',
        w: 'show/knitting .1 *26 @560,137 l kneel .1.2 stand nod heart .1 r *26 @590,134 look', egon: 'look .1.6 scratch .1.6 shiver .1.6 idle ! .0.8 look .1 ~thumbs heart'
      }
    }
  },

  // ---------- the man with the ladder ----------
  sq_visit_ladder: {
    line: FOYER, extras: { v: 'ladderman@eg:488,142< carry/ladder' },
    m: READS, gabi: GABI, v: 'carry/ladder .1.4 say:0.6 cheer/ladder .0.6 carry/ladder .1.4 look/ladder .0.8 again',
    after: {
      // up it goes for a speech about height, and nobody for the way down but Egon
      gold: {
        line: null, shots: ['og5:656,100,1.7+1.2-14'], things: [pic('ladder', 'og5', 650, 133, { big: true, depth: 125 })], people: { wichtig: 'og5:688,136<', egon: 'og5:560,142> hidden' }, extras: { w: 'ladderman@og5:624,140>' }, m: SENT, v: 'hide',
        wichtig: 'look idea .0.8 *26 @664,134 up:26 cheer say:1.6 .1.8 ~point say:1.4 .1.8 idle look ! .0.8 sweat .1.4 shiver .1.6 up:0 idle nod', w: 'look .2.4 ... .1.6 ~shrug .1.6 look .1.6 look/phone', egon: '.6.6 back *46 @642,140 reach .1.8 idle ~thumbs'
      },
      blue: {
        line: null, shots: ['og2:398,108,1.7+1.2-14'], things: [pic('ladder', 'og2', 424, 130, { big: true, depth: 125 })], people: { markus: 'og2:318,138> hidden', gabi: 'og2:500,140< hidden' }, extras: { w: 'ladderman@og2:432,143< ground' }, m: SENT, v: 'hide',
        w: 'drink/mug .1.8 look .1.2 nod .1 sleep/- zzz', markus: '.0.8 back *34 @384,138 look ! .0.8 sweat .0.6 l *50 @318,138 hide', gabi: '.4 back carry/folder *34 @472,140 look ? .1 look !:1 r *46 @508,140 hide'
      },
      // a church tower, and its clock is seven minutes off
      yellow: {
        line: null, things: [pic('ladder', 'og2', 772, 133, { big: true, depth: 100 }), thing('bucket', 'og2', 756, 138, { full: true, depth: 137 })], extras: { w: 'ladderman@og2:556,142> hidden' }, m: 'r chat/phone push/phone .0.3 idle/- type .4 r look ! .1.2 look/watch ? .1.4 look ... .1 look/watch', v: 'hide',
        w: '.0.6 back carry/towel *46 @766,138 r wash/towel .1.6 up:16 wash/towel .1.8 up:0 nod .1 cheer/towel'
      }
    }
  },

  // ---------- German into German ----------
  sq_visit_interpreter: {
    line: FOYER, things: [pic('trolley', 'eg', 516, 142, { depth: 139 })], extras: { v: 'quietman@eg:484,144<', d: 'interpreter@eg:502,140<' },
    m: READS, gabi: 'chat/phone .0.7 r look ? .0.8 ... .0.6 chat/phone .0.8 again', v: 'say:0.8 .2.6 nod .0.8 again', d: 'look .1.2 ~point say:1 .1.6 write/notebook .0.6 idle/- again',
    after: {
      gold: {
        line: null, shots: ['og5:690,106,1.8+1.2-13'], people: { wichtig: 'og5:716,140<' }, extras: { w: 'quietman@og5:672,142>', i: 'interpreter@og5:654,138>' }, m: SENT, v: 'hide', d: 'hide',
        wichtig: 'cheer say:1.2 .3 idle ! .0.8 look ... .0.8 heart *26 @690,140 raise .1.4 idle wash/hanky', i: 'look .1.6 ~shrug say:0.9 .3 look nod .1.6 write/notebook', w: 'look .3 nod .1 heart .1 raise .1.4 idle nod'
      },
      blue: {
        line: null, shots: ['og1:584,112,1.8+1.2-14'], extras: { w: 'quietman@og1:592,134< sit', i: 'interpreter@og1:624,144<', a: 'clerk1@og1:568,134> sit' }, people: { chantal: 'og1:524,146>', elster: 'og1:548,146>' }, m: SENT, v: 'hide', d: 'hide',
        a: 'say:0.8 .1.6 ! .1 sad .1.4 idle .0.8 nod', i: '.1 ~point say:0.8 .1.6 ~shrug say:0.8 .2 say:0.6 .1.6 write/notebook', w: 'nod .2 look .1.6 nod', chantal: 'cross anger .2.4 look ! .1.2 sad .1 raise heart .1.6 wash/hanky', elster: 'cross .2.8 l look ... .1.6 raise heart .1.6 idle nod'
      },
      // 'he has pulled the plug out and is ashamed of it'
      yellow: {
        line: null, things: [seat(642, 143, 'og2')], extras: { i: 'interpreter@og2:664,142> hidden', w: 'quietman@og2:642,143> sit hidden' }, m: 'r chat/phone push/phone .0.3 idle/- call .1.8 l look ? .1.6 nod r call idea .1.6 l look .1.2 r call .1 nod', v: 'hide', d: 'hide',
        i: '.0.5 back look .1.4 ~point say:0.9 .2.2 ~shrug say:0.9 .2.4 ~point say:0.8 .1.4 nod', w: '.0.5 back look .2.4 ... .2.6 sad .1.6 sleep'
      }
    }
  },

  // ---------- the woman who measures ----------
  sq_visit_rule: {
    line: FOYER, things: [pic('trolley', 'eg', 516, 142, { depth: 139 })], extras: { v: 'measurer@eg:478,144<' },
    m: READS, gabi: 'chat/phone .0.7 r stand look ! .0.8 ~shrug .0.8 chat/phone .0.8 again', v: 'reach/foldingrule .1.2 look/foldingrule .0.8 nod/foldingrule r *24 @496,144 reach/foldingrule .1 l *24 @478,144 again',
    after: {
      gold: {
        line: null, shots: ['og5:706,106,1.8+1.2-14'], people: { wichtig: 'og5:660,138>' }, extras: { w: 'measurer@og5:756,142<' }, m: SENT, v: 'hide',
        w: 'reach/foldingrule .1.4 *24 @734,142 reach/foldingrule .1.2 look/foldingrule ... .1 say:0.7 .1.8 look ... .2 look/foldingrule .1.4', wichtig: 'look .3.6 ? say:0.6 .1.6 look sweat .1.2 r look .0.4 l look .0.6 *30 @706,142 r look .0.6 l look sweat'
      },
      // four centimetres, and a frontier of copying paper
      blue: {
        line: null, shots: ['og3:154,110,1.8+1.2-13'], things: [pic('copypaper', 'og3', 152, 141, { depth: 141, late: 5.6 }), pic('copypaper', 'og3', 152, 134, { depth: 141, late: 6.1 })], people: { kevin: 'og3:118,142>', markus: 'og3:196,142<' }, extras: { w: 'measurer@og3:154,146<' }, m: SENT, v: 'hide',
        w: 'reach/foldingrule .1.4 look/foldingrule .0.6 r reach/foldingrule .1.4 look/foldingrule .0.6 say:0.6 .0.8 idle/- r *26 @236,146 look', kevin: 'look .3.6 ! .0.8 anger .2.4 cross', markus: 'look .3.8 cheer .1.4 idle look .1.2 cross anger'
      },
      yellow: {
        line: null, shots: ['ug:596,108,1.75+1.2-14'], things: [thing('foldrule', 'ug', 572, 128, { len: 34, up: true, depth: 125, lasts: 3.4 }), thing('foldrule', 'ug', 530, 128, { len: 34, up: true, depth: 125, late: 4, lasts: 2.4 })], people: { egon: 'ug:648,140<' }, extras: { w: 'measurer@ug:586,138<', me: 'mueller@ug:618,143<' }, m: SENT, v: 'hide',
        w: 'reach/foldingrule .2.4 look/foldingrule .0.8 *28 @548,136 reach/foldingrule .1.6 r *28 @586,138 l look/foldingrule .0.8 r say:1 .1.4 push/foldingrule', me: 'look .4.6 ? .2.4 ! .1 r look ... .1.4 look', egon: 'look .6.4 sweat .1 r look .1.2 scratch'
      }
    }
  },

  // ---------- the man chained to his case ----------
  sq_visit_cuff: {
    line: FOYER, extras: { v: 'cuffman@eg:486,143< idle/cuffcase' },
    m: READS, gabi: 'chat/phone .0.7 r look ! .0.8 chat/phone sweat .0.8 again', v: 'idle/cuffcase .1 r look/cuffcase .0.6 l look/cuffcase .0.8 say:0.5 .1.2 again',
    after: {
      // round every staircase, because of the wheels
      gold: {
        line: null, shots: ['og5:176,108,1.8+1.2-13'], people: { wichtig: 'og5:204,140< hidden' }, extras: { w: 'cuffman@og5:238,144< hidden' }, m: SENT, v: 'hide',
        wichtig: '.0.5 back *28 @192,140 r reach .0.5 cheer say:1 .1.4 ~point say:0.8 .1.4 idle ? .1.4 ~shrug .1.2 look ...', w: '.0.5 back idle/cuffcase *28 @222,144 .0.4 nod/cuffcase .3.2 look/cuffcase say:1 .1.6 sad .1.2 look/cuffcase'
      },
      blue: {
        line: null, shots: ['eg:232,112,1.85+1.2-13'], things: [pic('plate', 'eg', 222, 127, { depth: 141 }), pic('plate', 'eg', 252, 127, { depth: 141 }), pic('cuffcase', 'eg', 273, 128, { depth: 142 })], people: { chantal: 'eg:202,146>' }, extras: { w: 'cuffman@eg:236,139> sit' }, m: SENT, v: 'hide',
        w: 'drink/schnitzel .1.6 idle/- r reach/schnitzel .1 drink/schnitzel .1.4 heart .0.8 l say:1 .1 cheer note', chantal: 'look ? .2 ... .2.2 nod heart'
      },
      // a crack, and then: 'And where do I go now?'
      yellow: {
        line: null, shots: ['ug:112,110,1.8+1.2-14'], things: [pic('cuffcase', 'ug', 128, 141, { depth: 141, late: 4.4 })], people: { egon: 'ug:86,138>' }, extras: { w: 'cuffman@ug:122,140< idle/cuffcase' }, m: SENT, v: 'hide',
        egon: 'show/cutters .1.4 reach/cutters .0.6 push/cutters .0.6 idle/- look .1.8 ~shrug .1.2 reach/mug .0.6 show/tea .1 idle/-', w: 'look/cuffcase sweat .2 raise/cuffcase .1 idle/- ! .1 wash .1 r look ? .1.2 l look say:0.8 sad .1.8 reach/tea .0.8 drink/tea heart'
      }
    }
  }
});

// ---------- Friday: whom do the flowers go to? ----------
/** Who came, by their case: the look, what they hold, how they wait. */
const GUEST = {
  thermos: ['trainspotter', 'drink/thermos .1.4 look .0.8 write/notebook .1.2 idle/- .0.6 again'],
  hotel: ['hotelguest', 'cross .1.6 look .0.8 idle .0.8 again'],
  clipboard: ['asker', 'write/clipboard .1.4 look/clipboard ? .1 again'],
  knitting: ['knitter', 'tinker/knitting .1.8 nod/knitting .0.6 again'],
  ladder: ['ladderman', 'carry/ladder .1.8 look/ladder .0.8 again'],
  interpreter: ['quietman', 'look .1.6 nod .0.8 say:0.6 .1.2 again'],
  rule: ['measurer', 'reach/foldingrule .1.2 look/foldingrule .1 again'],
  cuff: ['cuffman', 'idle/cuffcase .1.6 look/cuffcase .0.8 again']
};
/** Where the four of the week stand, two on each side of the counter, and one
 *  more spot for a guest the picture has to do without the week for. */
const SPOT = [[342, 146, 1], [374, 139, 1], [476, 139, -1], [508, 146, -1]], SPARE = [444, 147, -1];
const four = () => (THEME.id === 'visit' && THEME.cast.length === 4 ? THEME.cast : ['thermos', 'knitting', 'ladder', 'cuff']);
const spotOf = (c, spare = SPARE) => SPOT[four().indexOf(c)] ?? spare;
const standing = (c, hidden = false, spare = SPARE) => { const [x, y, dir] = spotOf(c, spare); return { look: GUEST[c][0], floor: 'eg', x, y, dir, ...(hidden ? { hidden } : {}) }; };
/** The one with an interpreter has him at his shoulder, a step further back. */
const beside = (spare = SPARE) => { const [x, y, dir] = spotOf('interpreter', spare); return { look: 'interpreter', floor: 'eg', x: x - dir * 10, y: y - 9, dir }; };
/** Who steps forward when it was the wrong one. */
const reallyIt = x => (THEME.guest && THEME.guest !== x && four().includes(THEME.guest) ? THEME.guest : four().find(c => c !== x));

// what each of them does with a bunch of flowers, and what the boss does then
const TAKES = {
  thermos_right: { x: 'reach/flowers .0.8 show/thermos .0.8 nod/thermos .0.8 say:0.6 .1 look/watch', boss: 'nod heart .1.8 raise .1.6 idle cheer' },
  thermos_wrong: { x: 'reach/flowers .0.6 look/flowers .0.8 write/notebook .1.2 nod' },
  hotel_right: { x: 'reach/flowers .0.6 show/coins .0.8 idle/- say:0.6 .1 cross', boss: 'reach/coins ! .0.8 nod .0.6 nod .0.6 nod heart' },
  hotel_wrong: { x: 'reach/flowers .0.6 look/flowers say:0.8 .1 idle/flowers' },
  clipboard_right: { x: 'reach/flowers .0.6 look/flowers .0.6 write/clipboard ? .1.4 look/clipboard .1.2 write/clipboard', boss: 'look ? .0.8 cheer say:1.6 .1.8 ~point say:1.4 .1.6 cheer say:1.6' },
  clipboard_wrong: { x: 'reach/flowers .0.5 write/clipboard .1.2 look/clipboard ? .1 write/clipboard' },
  knitting_right: { x: 'reach/flowers .0.6 idle/- reach/hat .0.8 idle/- nod heart .0.8 say:0.5 .1 tinker/knitting', boss: 'nod bent .1.4 stand +knitcap ! .1 look heart' },
  knitting_wrong: { x: 'reach/flowers .0.6 look/flowers ! .0.8 sad say:0.6 .1.4 wash/hanky sad' },
  ladder_right: { x: 'reach/flowers .0.8 look/flowers .0.8 ~point/flowers say:1 .1.4 nod/flowers', boss: 'look .1.6 ! idea .0.8 write/notebook .1.6 cheer/notebook' },
  ladder_wrong: { x: 'reach/flowers .0.6 ~point/flowers ? .1.2 carry/ladder' },
  interpreter_right: { x: 'reach/flowers .0.6 nod/flowers say:0.6 .3.4 look/flowers ...', boss: 'nod .1.8 ! sad .1.2 say:0.6 ? .1.8 look ...', d: 'look .1.6 ~shrug say:0.9 .2.8 scratch ... .2 scratch' },
  interpreter_wrong: { x: 'reach/flowers ! .0.6 look/flowers say:0.5 .2 nod', d: 'look .1.8 ~point say:0.8 .1.4 nod' },
  rule_right: { x: 'reach/flowers .0.5 idle/- reach/foldingrule .1 look/foldingrule .0.8 reach/foldingrule .1 nod/foldingrule say:0.5 .1.4 push/-', boss: 'cheer .2.4 idle ! .0.8 say:0.8 ? .1.6 sad' },
  rule_wrong: { x: 'reach/flowers .0.6 show/flowers .0.8 reach/foldingrule .0.8 say:0.5 .0.6 push/flowers idle/-', back: true },
  cuff_right: { x: 'reach/flowers .0.8 idle/cuffcase .0.5 look/cuffcase say:0.7 .1.2 ! .1 look/cuffcase .1 nod/cuffcase', boss: 'nod .2.2 look ? .1 nod heart .0.8 nod' },
  cuff_wrong: { x: 'look/cuffcase .1 ~shrug .1.4 idle/cuffcase .1 look/cuffcase', keeps: true }
};
const BOSS_AT = [416, 147];
/** One answer: he walks over with the flowers, hands them on, and either it
 *  was the one, or behind him somebody clears their throat. */
function given(name) {
  const [c, how] = name.split('_'), t = TAKES[name], [x, y, dir] = spotOf(c), to = `@${x + dir * 17},147`, face = dir > 0 ? 'l' : 'r';
  const part = { line: null, shots: ['eg:430,110,1.55+0.6-15'], m: SENT, gabi: 'look .2.6 ! .1.4 look .2 ...', [c]: `look .2.6 ${t.x}` };
  if (!four().includes(c)) part.extras = { [c]: standing(c), ...(c === 'interpreter' ? { d: beside() } : {}) };
  if (c === 'interpreter' && t.d) part.d = `.2.4 ${t.d}`;
  const hands = `carry/flowers *30 ${to} ${face} reach/flowers .0.6`;
  if (how === 'right') part.wichtig = `.0.6 ${hands} idle/- ${t.boss}`;
  else {
    const hq = reallyIt(c), [hx, hy, hdir] = spotOf(hq), side = hx < BOSS_AT[0] ? 'l' : 'r';
    part.wichtig = `.0.6 ${hands} ${t.keeps ? 'carry/flowers .0.8 reach/flowers .0.8 carry/flowers sweat .1' : t.back ? 'idle/- nod .2.4 carry/flowers .0.6' : 'idle/- nod heart .2'} ${side} look ! .1.2 sweat ${t.keeps || t.back ? 'show/flowers' : 'bent .1 stand'} .1`;
    part[hq] = `look .5.6 ${hdir > 0 ? 'r' : 'l'} cross .1 say:0.6 >${hdir * 8},4 say:0.8 .1.4 nod`;
  }
  return part;
}
/** Read anew for another week, and once for the same: who stands there is the week's. */
const MADE = new Map();
const once = (what, make) => { const key = [what, THEME.guest, ...four()].join(); if (!MADE.has(key)) MADE.set(key, make()); return MADE.get(key); };
ACTS.sq_visit_end_1 = {
  get extras() { return { ...Object.fromEntries(four().map(c => [c, standing(c)])), ...(four().includes('interpreter') ? { d: beside() } : {}) }; },
  people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true }, wichtig: { floor: 'eg', x: BOSS_AT[0], y: BOSS_AT[1], dir: -1, pose: 'carry', prop: 'flowers' } },
  line: { floor: 'eg', x: 426, y: 142, w: 196, people: 6 },
  get play() { return once('play', () => worded({ e: { m: READS, gabi: 'look .1.6 ~shrug .1.4 again', wichtig: 'l look/flowers .0.8 sweat .0.4 r look/flowers .1 chat/phone .1 again', ...Object.fromEntries(four().map(c => [c, GUEST[c][1]])), ...(four().includes('interpreter') ? { d: 'look .2 ~shrug say:0.6 .1.4 again' } : {}) } }).e.play); },
  after: Object.defineProperties({}, Object.fromEntries(Object.keys(TAKES).map(name => [name, { enumerable: true, get: () => once(name, () => worded({ e: given(name) }).e) }])))
};

// ---------- Friday of the second telling: a speech, and a gap in it ----------
// The same four, and he stands behind the lectern the sheet of the morning has
// put there (sim/theme-left.js LECTERN). Nobody gets flowers: whom he welcomes
// does with a speech what they have done with everything else.
const SPEAKS = [440, 146], APART = [404, 147, 1];
const lectern = (o = {}) => thing('rostrum', 'eg', 432, 150, { depth: 149, ...o });
/** He spreads his arms, and reads on from the page. */
const HAILS = 'cheer say:1.3 .1.5 look/papers say:1.2 .1.4', HEARS = 'look .1.4 nod .1.4';
/** On foot to a spot from wherever they stand; from the right round the lectern. */
const way = ([x, y, dir], [tx, ty], via = 420) => (dir < 0 ? `@${via},153 @${tx},${ty}` : `@${tx},${ty}`);
const long = ([x, y, dir], [tx, ty], via = 420) => (dir < 0 ? Math.hypot(x - via, y - 153) + Math.hypot(via - tx, 153 - ty) : Math.hypot(x - tx, y - ty));
const LIFT = [352, 130];
/** So long a wait, and never none. */
const rest = secs => `.${Math.max(0.3, secs).toFixed(1)}`;
/** What comes of it: `x` who was welcomed, `boss`, `d` the interpreter, `hq` who
 *  it was instead, `things` beside the lectern. Each is asked with the spot. */
const SPEECH = {
  // a guard's signal, and the train has the line to itself
  thermos_right: ([x, , dir]) => ({ x: `raise/signaldisc ! .2 idle/- *32 @${SPEAKS[0] + dir * 36},153 .0.3 look/watch .1 nod`, boss: 'say:0.8 .0.8 ! idle/- *18 @440,142 look .4.4 @440,146 ? .0.6 look/papers' }),
  thermos_wrong: () => ({ x: 'say:0.8 ? .2 look/watch .1.2 look', boss: 'look ? .1 look/papers ... .1.6 look/papers say:0.6', hq: '.6 raise ! say:0.6 .1.2 idle/-' }),
  hotel_right: at => ({ x: `raise say:0.8 .1.3 idle/- *28 ${way(at, LIFT)} r look ${rest(5.6 - long(at, LIFT) / 28)} write/paper .1 cross/-`, boss: `look ! .1.2 carry/tray ${rest(0.4 + long(at, LIFT) / 56)} *28 @372,136 l reach/tray nod .1.4 idle/- heart nod` }),
  hotel_wrong: () => ({ x: 'say:0.9 ? .1.8 cross .1.4 look', boss: 'look ? .0.8 look/papers ... .1.4 ! say:1.6 .1.8', hq: '.6.6 nod say:0.8 .1.2 wave' }),
  clipboard_right: () => ({ x: 'write/clipboard .1.4 look/clipboard say:1.5 .1.8 say:1.5 .1.8 look/clipboard say:1 .1.2 idle/clipboard', boss: 'idle/- look .1.8 ! .1.6 look ... .1.6 ~shrug say:0.6 ? .1.4 scratch' }),
  clipboard_wrong: () => ({ x: 'raise say:0.4 ? .1.1 write/clipboard .1.1 raise/- say:0.4 ? .1.1 write/clipboard', boss: 'look .1 look/papers sweat say:0.6 .1.1 look ! .1 look/papers sweat .1' }),
  // two chairs where there is room for them, a finger under the line, and the
  // last page for a blanket
  knitting_right: at => {
    const right = at[0] === 476, [hers, his] = right ? [477, 459] : [386, 405], near = right ? 6 / 30 : long(at, [hers, 147]) / 30, [she, he] = right ? 'lr' : 'rl';
    return { x: `wave say:0.5 .1 idle/- *30 ${right ? `@${hers},147` : way(at, [hers, 147])} ${she} sit tinker/knitting .${(1.6 + Math.max(0, 3 - near)).toFixed(1)} nod/knitting .1.8 sleep/- zzz .3 zzz`,
      boss: `! ${rest(near)} *24 @${his},147 ${he} sit look/papers say:1.5 .1.8 say:1.5 .1.8 look ... .1.2 look/papers say:0.9 .1.2 stand reach/papers .0.8 idle/- nod heart`,
      things: [seat(hers, 147, 'eg', { late: 3.4 }), seat(his, 147, 'eg', { late: 3.6 })] };
  },
  knitting_wrong: () => ({ x: '~point say:0.7 .1.4 cross .1.8 ~point say:0.6 .1.4 cross', boss: 'look ! .0.8 cheer/- say:1 .1.3 look/papers sweat .1 look ! .0.8 cheer/- say:1 .1.3 look/papers', hq: at => `.6.2 look/watch .1 idle/- *30 ${way(at, LIFT)} hide` }),
  // from up there he can read along
  ladder_right: at => { const walk = long(at, [410, 147]) / 30; return { x: `carry/ladder *30 ${way(at, [410, 147])} r push/- .0.5 idle/- up:18 look .1.4 ~point say:0.7 .1.8 nod`, boss: `say:1.2 .1.4 l look ${rest(walk - 1)} ? .2 look/papers .1.2 push/paper .0.6 idle/- .0.6 look/papers say:1`, things: [pic('ladder', 'eg', 396, 146, { big: true, depth: 145, late: 2.8 + walk })] }; },
  ladder_wrong: ([x, y]) => ({ x: 'say:0.6 ? .1.6 push/- .0.5 up:20 raise/towel .1.2 cheer/towel .0.8 raise/towel .1.2 cheer/towel .0.8 raise/towel', boss: 'raise/- say:1.2 .1.8 look/papers say:1.2 .1.4 look ?', things: [pic('ladder', 'eg', x - 14, y - 1, { big: true, depth: y - 2, late: 4.8 })], hq: '.6.8 look ... .1 look/watch .1 cross' }),
  interpreter_right: () => ({ x: 'look .3.8 nod say:0.5 .1.4 look', boss: 'cheer/- say:1.6 .1.8 look/papers say:1.6 .1.8 idle/- look .1.6 ? .2 ...', d: 'look .2.4 say:0.5 .2.6 ~point say:1.3 .1.5 cheer say:1.3 .1.5 ~shrug say:1.3 .1.5 raise say:1.3' }),
  // a step aside, and not through the glass beside the door
  interpreter_wrong: ([x, y, dir]) => { const [his, its] = x > 500 ? ['506,134', '490,130'] : [`${x - dir * 14},${y - 2}`, `${x - dir * 26},${y - 9}`]; return { x: `look .2.8 nod .0.4 *22 @${his} ${dir > 0 ? 'r' : 'l'} look`, boss: 'cheer/- say:1.4 .1.6 look/papers say:1.4 .1.8 look ?', d: `say:0.4 .1 cross .1.4 look ! .0.5 ~point say:0.6 .1 *22 @${its} ${dir > 0 ? 'r' : 'l'} look` }; },
  rule_right: () => ({ x: 'raise/foldingrule .1.6 show/foldingrule .1.4 reach/foldingrule .1.2 push/- .0.6 cross', boss: 'say:1.4 .1.6 look ! .1.4 look/papers ... .1.4 idle/- say:0.5 .1 nod' }),
  rule_wrong: at => { const side = at[2] > 0 ? [418, 151] : [463, 151]; return { x: `*28 @${side} ${at[2] > 0 ? 'r' : 'l'} reach/foldingrule .1.4 look/foldingrule .0.8 ~point say:0.7 .1.6 nod`, boss: 'look ? .3.4 look/papers .0.8 bent .1.4 stand idle/- cheer say:1.2 .1.4', things: [lectern({ wedged: 8 })], hq: '.8.8 look ? .1 ~shrug' }; },
  // the case lies on the page, and gets all fourteen of them
  cuff_right: at => { const side = at[2] > 0 ? [424, 151] : [457, 151], walk = Math.hypot(at[0] - side[0], at[1] - side[1]) / 28; return { x: `idle/cuffcase *28 @${side} ${at[2] > 0 ? 'r' : 'l'} reach/cuffcase .0.5 idle/- look .3.6 ! .0.8 ~point say:0.7 .1.2 nod`, boss: `idle/- look ${rest(0.4 + walk)} *20 @${SPEAKS[0] + at[2] * 14},146 ${at[2] > 0 ? 'l' : 'r'} look .0.6 say:1.6 .1.8 nod say:1.4 .1.8 look ! .1 nod heart`, things: [pic('cuffcase', 'eg', 435, 129, { depth: 149.5, late: 3.4 + walk })] }; },
  cuff_wrong: () => ({ x: 'look/cuffcase .1 ~shrug .1.4 idle/cuffcase sweat .1 look/cuffcase', boss: 'idle/- look .0.8 wash/hanky heart .2 idle/- ... .1.6 look ! .1', hq: '.7.2 raise say:0.9 .1.2 idle/-' })
};
function greeted(name) {
  const [c, how] = name.split('_'), at = spotOf(c, APART), t = SPEECH[name](at), part = { line: null, shots: ['eg:430,110,1.55+0.6-15'], m: SENT, gabi: 'look .2.8 clap .1.2 idle look .2 ...' };
  const own = t.things ?? [];
  part.things = own.some(th => th.k === 'rostrum') ? own : [lectern(), ...own];
  part[c] = `${HEARS} ${t.x}`;
  part.wichtig = `.0.4 ${at[0] < SPEAKS[0] ? 'l' : 'r'} ${HAILS} ${t.boss}`;
  if (!four().includes(c)) part.extras = { [c]: standing(c, false, APART), ...(c === 'interpreter' ? { d: beside(APART) } : {}) };
  if (c === 'interpreter') part.d = `.2.4 ${t.d}`;
  if (how === 'wrong') {
    const hq = reallyIt(c), its = spotOf(hq), [hx, , hdir] = its, turn = hx < SPEAKS[0] ? 'l' : 'r';
    part[hq] = typeof t.hq === 'function' ? `look ${t.hq(its)}` : `look ${t.hq ?? '.6 cross .0.8 say:0.6'} .0.4 *20 >${hdir * 8},3 say:0.8 .1.4 nod`;
    part.wichtig += ` ${turn} look ! .1 sweat`;
  }
  return part;
}
ACTS.sq_visit_end_2 = {
  get extras() { return { ...Object.fromEntries(four().map(c => [c, standing(c)])), ...(four().includes('interpreter') ? { d: beside() } : {}) }; },
  people: { gabi: { floor: 'eg', x: 420, y: 124, dir: 1, sit: true }, wichtig: { floor: 'eg', x: SPEAKS[0], y: SPEAKS[1], dir: -1, pose: 'look', prop: 'papers' } },
  things: [lectern()],
  line: { floor: 'eg', x: 426, y: 142, w: 196, people: 6 },
  // every one of them nods to him, and that is the trouble
  get play() { return once('speech', () => worded({ e: { m: READS, gabi: 'look .1.6 clap .0.8 idle look ? .1.4 again', wichtig: 'l look/papers .1 look ? .1 r look ... .1 look/papers sweat .0.8 chat/phone .1.2 again', ...Object.fromEntries(four().map(c => [c, `nod .0.9 ${GUEST[c][1]}`])), ...(four().includes('interpreter') ? { d: 'nod .1 look .2 say:0.6 .1.4 again' } : {}) } }).e.play); },
  after: Object.defineProperties({}, Object.fromEntries(Object.keys(SPEECH).map(name => [name, { enumerable: true, get: () => once(`speech/${name}`, () => worded({ e: greeted(name) }).e) }])))
};
export const ACTS_VISIT = ACTS;
