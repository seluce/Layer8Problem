import { thing } from './acts-kit.js';
import { pic } from './errand-things.js';
import { worded } from './words.js';

// The week of the audit (sq_audit_*), played: what the two auditors must not
// see, beside whoever writes about it, and where it goes - down into the
// archive, up to the roof or into Frau Elster's books. Each from its German
// text (src/staging/acts.js says how a line is read, words.js the short hand).

const READS = 'r look/phone ? .0.8 chat/phone ... .0.7 look/phone sweat .0.8 again';
const SENT = 'r chat/phone .0.5 push/phone .0.3 idle/- type';
/** The archive between its shelves, the free half of the roof, Frau Elster at her books. */
const ARCHIVE = 'ug:824,110,1.8+1.2-13', ROOF = 'roof:652,104,1.75+1.2-13', BOOKS = 'og1:676,112,1.85+1.2-13';
const ELSTER = 'og1:664,132> sit';
/** She writes it down without looking up, and stamps it. */
const ENTERS = 'write/pen .1.8 push/stamp .0.5 write/pen .1.6 nod .0.8 write/pen .1.4 push/stamp .0.6 idle/- type';

export const ACTS_AUDIT = worded({
  // ---------- seven hens ----------
  sq_audit_hens: {
    line: { floor: 'ug', x: 128, y: 134, w: 124, people: 1 }, things: [thing('hens', 'ug', 72, 140, { n: 4, w: 62, depth: 139 }), thing('hens', 'ug', 166, 143, { n: 2, w: 26, depth: 145 })],
    m: READS, egon: 'chat/phone .0.8 look .0.6 sweat .0.6 chat/phone .0.7 scratch/phone .0.6 again',
    after: {
      // a nest: 'taxes, current year' has somebody on it who looks back
      cellar: {
        line: null, shots: [ARCHIVE], things: [thing('hens', 'ug', 778, 143, { n: 3, w: 34, depth: 143 }), pic('folders', 'ug', 824, 140, { depth: 140 }), thing('hens', 'ug', 825, 135, { n: 1, w: 1, sits: true, depth: 141 })],
        people: { egon: 'ug:858,138<' }, extras: { me: 'mueller@ug:808,140>' }, m: SENT, egon: 'carry/hen .0.6 bent push/hen .0.4 stand idle/- .1.4 ~thumbs .1 scratch', me: 'look .1.4 bent .1 stand ? .1 l *24 @772,138 r look ... .1.4 look !:1 l *30 @744,138'
      },
      // one of the seven is a cock; the boss takes him for a notification
      roof: {
        line: null, shots: [ROOF], things: [thing('hens', 'roof', 604, 138, { n: 5, w: 56, cock: true, depth: 137 }), thing('ringing', 'roof', 662, 126, { side: 1, gap: 3, late: 4.6, lasts: 5, depth: 138 })],
        people: { egon: 'roof:560,142>', wichtig: 'roof:746,140< hidden' }, m: SENT, egon: 'carry/hen *26 @590,142 bent push/hen .0.4 stand idle/- wash .1 ~thumbs .1.2 look !', wichtig: '.4.4 back look/phone ? .1.2 push/phone .0.6 look/phone ? .1.2 push/phone .0.8 look/phone ...'
      },
      books: {
        line: null, shots: [BOOKS], things: [thing('hens', 'og1', 700, 143, { n: 4, w: 64, depth: 143 })], people: { elster: ELSTER, egon: 'og1:626,142>' }, m: SENT,
        elster: ENTERS, egon: 'look .2.4 ... .1.6 nod heart .1.2 ~thumbs'
      }
    }
  },

  // ---------- how much deckchair may an office hold ----------
  sq_audit_beach: {
    line: { floor: 'og1', x: 186, y: 134, w: 136, people: 3 }, things: [thing('sandheap', 'og1', 178, 145, { w: 50, h: 6, depth: 139 }), pic('beachchair', 'og1', 190, 141, { depth: 140 })], extras: { n: 'nagel@og1:242,143<', w: 'weich@og1:226,136>' },
    m: READS, chantal: 'chat/phone sweat .0.8 cheer/phone .0.6 chat/phone .0.8 again', n: 'write/clipboard .1.2 l look/clipboard .0.8 r look/clipboard .0.6 again', w: 'look .1.4 nod .0.8 again',
    after: {
      // from the lift to the archive, a beach; Egon finds a shell in it
      cellar: {
        line: null, shots: ['ug:408,110,1.8+1.2-8', 'ug:846,110,1.8+9.6-6'], things: [thing('crumbs', 'ug', 340, 137, { w: 180, cols: ['#e3c98a', '#c9ab66', '#f2dfae'], depth: 2 }), thing('sandheap', 'ug', 380, 141, { w: 34, h: 3, depth: 139 }), thing('sandheap', 'ug', 840, 144, { w: 50, h: 6, depth: 139 }), pic('beachchair', 'ug', 853, 141, { depth: 140 })],
        people: { egon: 'ug:462,138<' }, m: SENT, n: 'idle/clipboard ?', w: 'look', egon: 'sweep/broom .1.6 idle/- *26 @412,140 look ! .0.4 bent reach .0.8 stand show/coin .1 look/coin heart .0.8 push/- .0.6 r look .0.4 l look .0.4 sweep/broom'
      },
      roof: {
        line: null, shots: ['roof:698,104,1.75+1.2-13'], things: [thing('sandheap', 'roof', 676, 143, { w: 52, h: 5, depth: 137 }), pic('beachchair', 'roof', 688, 141, { depth: 138 })], people: { markus: 'roof:699,141> sit' }, m: SENT, n: 'idle/clipboard ?', w: 'look',
        markus: '+cucumber sleep zzz .1.8 phone/phone say:1.2 .1.6 say:0.6 .1 sleep/- zzz .2.4 heart'
      },
      // room 4, sheltered from the wind, two seats, and somebody waiting
      books: {
        line: null, shots: ['og1:216,112,1.85+1.2-13'], things: [thing('sandheap', 'og1', 190, 145, { w: 54, h: 6, depth: 139 }), pic('beachchair', 'og1', 206, 141, { depth: 140 }), thing('sign', 'og1', 217, 117, { text: ['RAUM 4', 'ROOM 4'], depth: 142, late: 1.4 })],
        extras: { a: 'clerk1@og1:217,141> sit', b: 'hrclerk@og1:262,140<' }, people: { chantal: 'og1:174,142>' }, m: SENT, n: 'hide', w: 'hide',
        a: 'type/laptop .1.6 say:0.8 .1.4 type/laptop .1.4 heart', b: 'look/watch .1.6 cross ... .1.6 look/watch .1 say:0.6', chantal: '~point say:0.8 .1.6 cheer heart .1.4 look'
      }
    }
  },

  // ---------- forty cartons of vanilla ----------
  sq_audit_powder: {
    line: { floor: 'og1', x: 800, y: 134, w: 116, people: 1 }, things: [thing('boxes', 'og1', 748, 142, { n: 4, high: 2, depth: 130 }), pic('powdertub', 'og1', 756, 108, { depth: 131 })],
    m: READS, markus: 'chat/phone sweat .0.8 look .0.5 drink/smoothie .0.6 chat/phone .0.7 again',
    after: {
      // out of the wrong sack; then it starts to drizzle, and the yard rises
      cellar: {
        line: null, shots: ['eg:616,112,1.8+1.2-14'], things: [thing('crumbs', 'eg', 566, 142, { w: 88, cols: ['#fff6dc', '#f4e8c0', '#ffffff'], depth: 2, late: 1.6 }), thing('foam', 'eg', 566, 146, { w: 84, falls: 0, col: ['#fbf0cc', '#ffffff', '#f4e8c0'], depth: 144, late: 7 })], people: { egon: 'eg:566,137>' }, m: SENT,
        egon: 'push/sugar .0.4 *22 @590,137 push/sugar .0.4 @614,137 push/sugar .0.4 @636,137 push/sugar .0.6 idle/- sleep heart .1 look ? .1 l look ! .1 scratch ... .1.2 reach drink'
      },
      roof: {
        line: null, shots: ['roof:738,104,1.75+1.2-13'], things: [thing('boxes', 'roof', 742, 138, { n: 2, high: 2, depth: 129 }), thing('boxes', 'roof', 768, 138, { n: 3, high: 3, depth: 128, late: 3 }), thing('crumbs', 'roof', 786, 141, { w: 34, cols: ['#fff6dc', '#f4e8c0', '#ffffff'], depth: 2 }), thing('pigeons', 'roof', 776, 143, { late: 5, depth: 142 })], people: { markus: 'roof:644,140>' }, m: SENT,
        markus: 'carry/bigparcel sweat *22 @722,140 push/bigparcel .0.4 idle/- lean sweat .1.2 idle cheer .0.6 look/watch .0.8 write/notebook ! .0.6 idle/- wash sad .1.2 wash sad'
      },
      // it holds better than anything that was in there before; two have licked it
      books: {
        line: null, shots: ['og3:796,108,1.85+1.2-13'], things: [thing('wallhole', 'og3', 815, 74, { floorY: 134, depth: 1, lasts: 3.4 }), thing('plastered', 'og3', 811, 72, { depth: 3, late: 3.2 }), pic('powdertub', 'og3', 786, 141, { depth: 141 })], people: { egon: 'og3:804,137>' }, extras: { a: 'clerk2@og3:748,140>' }, m: SENT,
        egon: 'reach/ladle .0.8 push/ladle .0.5 reach/ladle .0.8 push/ladle .0.6 idle/- nod heart .0.8 l *30 @772,142 look', a: 'look .4.4 *28 @806,136 look .0.6 reach .0.4 drink ? .0.8 nod ! .1.2 look'
      }
    }
  },

  // ---------- three cents too many ----------
  sq_audit_cents: {
    line: { floor: 'og1', x: 668, y: 132, w: 96, people: 1 }, m: READS, elster: 'chat/phone sad .0.8 idle/letter look/letter .1 sad .0.6 chat/phone .0.8 again',
    after: {
      cellar: {
        line: null, shots: [ARCHIVE], people: { elster: 'ug:762,138> hidden' }, m: SENT,
        elster: '.0.6 back idle/letter *30 @826,132 r reach/folder .0.6 push/letter .0.5 reach/- .0.6 idle look .0.4 l *30 @778,138 look ... .0.8 r *34 @826,132 reach/folder .0.6 look/folder heart .0.5 reach/- idle write/clipboard .1 l *30 @778,138 ... .1 look/clipboard ?'
      },
      // never has anybody in this house so noticeably not looked up
      roof: {
        line: null, shots: ['roof:742,100,1.8+1.2-5', 'og1:668,112,1.85+6.8-9'], things: [pic('envelope', 'roof', 757, 96, { depth: 126, late: 2.6 })], extras: { me: 'mueller@roof:738,136>' }, people: { elster: 'og1:712,140>' }, m: SENT,
        me: 'reach/tape .1.2 reach/letter .0.8 push/tape .0.6 idle/- look .0.6 ~thumbs .0.8 l *40 @640,138 hide', elster: 'look .6.4 note .1.2 l look note .1.4 r look sweat .1.2 l look note .1.6 wash/hanky'
      },
      books: {
        line: null, shots: [BOOKS], people: { elster: ELSTER }, extras: { me: 'mueller@og1:628,142>' }, m: SENT,
        elster: 'write/pen .0.7 idle sweat .0.8 write/pen .0.6 idle sad .0.8 write/pen .0.6 look sweat .0.8 write/pen .1.4 push/stamp .0.6 idle/- sleep heart .2 cheer heart', me: 'look .5 nod .1.8 ~thumbs heart'
      }
    }
  },

  // ---------- Herr Niemann, strategy ----------
  sq_audit_niemann: {
    line: { floor: 'og5', x: 748, y: 126, w: 90 }, m: READS, wichtig: 'chat/phone sweat .0.8 look/folder .0.8 r look .0.4 l look .0.4 again',
    after: {
      // three notes already from people who did not find him in
      cellar: {
        line: null, shots: ['ug:232,110,1.8+1.2-13'], things: [thing('desk', 'ug', 242, 142, { w: 40, depth: 141 }), pic('desklamp', 'ug', 270, 127, { depth: 142 }), pic('mug', 'ug', 262, 127, { depth: 142 }), thing('note', 'ug', 246, 122, { depth: 142, col: '#f2e27a' }), thing('note', 'ug', 253, 121, { depth: 143, late: 4 })],
        extras: { a: 'clerk1@ug:186,142> hidden', b: 'clerk2@ug:290,146<' }, m: SENT,
        a: '.0.8 back idle/paper *30 @228,142 look ? .0.8 l look .0.4 r push/paper .0.5 idle/- look ... .0.8 l *30 @176,142', b: 'cross anger .1.6 look .1 write/pen .1.4 phone/phone ? .1.4 idle/- anger'
      },
      // he is very nice, they say, and worried about the company
      roof: {
        line: null, shots: ['roof:432,104,1.85+1.2-13'], things: [thing('steam', 'roof', 432, 110, { much: 0.9, depth: 600 })], extras: { a: 'clerk1@roof:404,138>', b: 'clerk2@roof:462,138<' }, m: SENT,
        a: 'drink/cigarette .1.2 look say:0.8 .1.4 nod/cigarette .1.2 sad .1.2 drink/cigarette', b: 'look .1.6 nod .0.8 say:0.8 ? .1.8 sad .1.2 ~point say:0.6 .1 nod'
      },
      // parental leave, and everybody signs: 'We miss you already'
      books: {
        line: null, shots: ['eg:436,110,1.75+1.2-14'], things: [pic('parentcard', 'eg', 402, 128, { depth: 143 })], people: { gabi: 'eg:420,124> sit', kevin: 'eg:392,148>', chantal: 'eg:366,146>', wichtig: 'eg:500,146< hidden' }, m: SENT,
        gabi: 'l write/pen .1.6 idle/- heart .2 clap .1.6 sad heart', kevin: 'write/pen .1.4 idle/- look .1.2 ~thumbs', chantal: 'look .1.6 wash/hanky .1.6 heart', wichtig: '.1.4 back *30 @440,148 show/money .0.8 push/money .0.4 idle/- .0.6 sad wash/hanky sad .2'
      }
    }
  },

  // ---------- what stands behind reception ----------
  sq_audit_pinball: {
    line: { floor: 'eg', x: 440, y: 134, w: 116, people: 1 }, things: [thing('pinball', 'eg', 432, 129, { depth: 123 })], people: { gabi: 'eg:420,126>' },
    m: READS, gabi: 'push .0.5 push .0.4 cheer .0.6 idle chat/phone .0.8 look/phone sweat .0.6 again',
    after: {
      // 'just reading the meter': 900,000, and a wrist carried separately
      cellar: {
        line: null, shots: ['ug:430,110,1.85+1.2-13'], things: [thing('pinball', 'ug', 434, 134, { depth: 130 }), thing('cable', 'ug', 458, 138, { len: 40, depth: 2 }), thing('xmasbox', 'ug', 400, 141, { depth: 131 })], people: { kevin: 'ug:427,140>', egon: 'ug:366,140> hidden' }, m: SENT,
        kevin: 'push .0.4 push .0.3 push .0.5 cheer .0.6 push .0.3 push .0.4 push .0.6 cheer ! .1 idle wash sad .1 l *24 @330,142 hide', egon: '.2.6 back show/cable .0.8 look .1.2 ~shrug .1.6 r look .1.2 *20 @408,143 push .0.4 push'
      },
      // under a tarp, played by the wind; she counts along downstairs
      roof: {
        line: { floor: 'eg', x: 424, y: 130, w: 84, people: 1 }, shots: ['roof:806,104,1.75+1.2-13'], things: [thing('pinball', 'roof', 804, 139, { tarp: true, depth: 138 }), thing('wind', 'roof', 748, 138, { w: 130, depth: 700 })], extras: { a: 'clerk1@roof:770,142>' }, people: { gabi: 'eg:420,124> sit', egon: 'roof:854,142<' }, m: SENT,
        gabi: 'raise look .1.4 write/pen .1 raise ! .1.2 write/pen .1 phone/phone .0.6 raise/phone .1.2 cheer/phone', a: 'wash sweat .1.4 look ? .2 l *26 @704,142', egon: 'look .1.6 nod .1.4 ~thumbs .1.4 r *26 @884,140'
      },
      books: {
        line: { floor: 'og1', x: 584, y: 132, w: 90, people: 1 }, shots: ['eg:436,110,1.85+1.2-13'], things: [thing('pinball', 'eg', 432, 129, { depth: 123 })], people: { gabi: 'eg:420,126>' }, extras: { w: 'weich@og1:568,134> sit', n: 'nagel@og1:610,139< sit' }, m: SENT,
        w: 'phone/phone .1.4 say:0.8 .1.6 look/phone ? .1.2 phone/phone ... .1.2 nod/phone', n: 'write/pen .2 look ? .1.6 write/pen', gabi: 'look .1.6 ! .0.4 push .0.4 push say:0.8 .1.4 push .0.4 push .0.6 cheer note'
      }
    }
  },

  // ---------- thirty-eight degrees, thanks to rack 5 ----------
  sq_audit_pool: {
    line: { floor: 'ug', x: 634, y: 136, w: 118, people: 1 }, things: [thing('whirlpool', 'ug', 612, 144, { depth: 144 }), thing('steam', 'ug', 640, 122, { much: 0.4, depth: 600 })], people: { kevin: 'ug:636,134<' },
    m: 'r look/phone ? .0.8 look/phone ! .0.8 chat/phone .0.8 again', kevin: '+bare up:-8 chat/phone .0.8 drink/smoothie heart .0.8 chat/phone .0.6 loop chat/phone .0.8 drink/smoothie .1 again',
    after: {
      // carried down full; Egon has put a whale in it that tells the temperature
      cellar: {
        line: null, shots: ['ug:408,110,1.85+1.2-13'], things: [thing('whirlpool', 'ug', 380, 146, { depth: 146, whale: true }), thing('steam', 'ug', 406, 124, { much: 0.5, depth: 600 }), thing('puddle', 'ug', 440, 145, { w: 40 })], people: { egon: 'ug:404,137>' }, extras: { k: 'kevin@ug:462,140<', me: 'mueller@ug:360,142>' }, m: SENT, kevin: 'hide',
        egon: '+bare up:-8 look .1 bent look .0.8 stand nod heart .1.6 sleep heart', k: 'lean sweat .1.4 wash sweat .1.2 idle ~thumbs .1 look', me: 'wash/towel sweat .1.8 idle/- look ... .1.6 sad'
      },
      // filled anew with the fire hose; two neighbours ring to ask what we make
      roof: {
        line: null, shots: ['roof:816,104,1.75+1.2-13'], things: [thing('whirlpool', 'roof', 842, 144, { empty: true, depth: 143, lasts: 3.4 }), thing('whirlpool', 'roof', 842, 144, { depth: 143, late: 3.4 }), thing('jet', 'roof', 806, 116, { to: 860, fall: 12, depth: 145, lasts: 4 }), thing('steam', 'roof', 864, 124, { much: 1.4, depth: 600, late: 4 })], extras: { k: 'kevin@roof:796,142>' }, m: SENT, kevin: 'hide',
        k: 'hold/extinguisher .4 idle/- wash .0.6 cheer heart .1 look .1 phone/phone say:0.8 ? .1.4 ~shrug'
      },
      // the man from fire protection is moved: others do not even warm theirs
      books: {
        line: null, shots: ['ug:636,110,1.85+1.2-13'], things: [thing('whirlpool', 'ug', 612, 144, { depth: 144 }), thing('steam', 'ug', 640, 122, { much: 0.4, depth: 600 }), thing('sign', 'ug', 637, 141, { text: ['LÖSCHWASSER', 'FIRE WATER'], col: '#c0392b', depth: 146, late: 2.2 })], people: { egon: 'ug:598,142>' }, extras: { f: 'firefighter@ug:700,142< hidden' }, m: SENT, kevin: 'hide',
        egon: 'reach/poster .0.8 push/hammer .0.5 idle/- look .1 nod .2 ~thumbs', f: '.2.6 back *28 @676,142 look ! .1 reach .0.6 idle ? .0.6 heart wash/hanky sad .1.4 nod heart'
      }
    }
  },

  // ---------- sixty times the boss, with a shovel ----------
  sq_audit_gnomes: {
    line: { floor: 'og1', x: 806, y: 134, w: 124, people: 1 }, things: [thing('gnomes', 'og1', 768, 146, { n: 8, rows: 2, depth: 145 })], extras: { j: 'juergen@og1:770,130>' },
    m: READS, j: 'chat/phone .0.8 look .0.5 ~shrug .0.8 chat/phone sweat .0.8 again',
    after: {
      // light on, light off, once round the house
      cellar: {
        line: null, shots: ['ug:184,110,1.8+1.2-13'], dark: { ug: [0.2, 3.6, 0.6] }, things: [thing('gnomes', 'ug', 168, 145, { n: 6, rows: 3, depth: 145 })], people: { egon: 'ug:280,138< hidden' }, m: SENT, j: 'hide',
        egon: '.3.2 back reach .0.6 idle look ! .1.2 shiver .0.8 r look .0.6 *50 @340,138 .2.2 l *20 @280,138 look sweat .0.8 look ? .1 r *46 @350,138'
      },
      // into the yard they look, and down there it is parked with care
      roof: {
        line: { floor: 'eg', x: 796, y: 136, w: 120, people: 1 }, shots: ['roof:262,104,1.75+1.2-13'], things: [thing('gnomes', 'roof', 226, 146, { n: 6, rows: 3, depth: 146 })], people: { markus: 'eg:756,146>' }, extras: { me: 'mueller@roof:333,138< hidden' }, m: SENT, j: 'hide',
        markus: 'wash/towel .1.6 look .0.6 look ? .0.8 wash/towel .1.6 l look sweat .0.8 again', me: '.0.8 back show/gnome *28 @304,140 bent push/gnome .0.5 stand idle/- look .1.2 raise .1 r *30 @392,140'
      },
      books: {
        line: null, shots: [BOOKS], things: [thing('gnomes', 'og1', 604, 146, { n: 5, rows: 2, depth: 146 }), thing('gnomes', 'og1', 706, 146, { n: 5, rows: 2, depth: 146 })], people: { elster: ELSTER, markus: 'og1:760,138<' }, m: SENT, j: 'hide',
        elster: ENTERS, markus: 'look .1 ? .1.4 l look .1 sad .1.6 cross ...'
      }
    }
  },

  // ---------- Friday, Frau Nagel: is there anything we should have found? ----------
  sq_audit_end_1: {
    line: { floor: 'og1', x: 582, y: 134, w: 112, people: 2 }, things: [pic('attachecase', 'og1', 584, 127, { depth: 142 })], extras: { n: 'nagel@og1:610,139< sit', w: 'weich@og1:556,144>' },
    m: 'r look/phone ? .0.8 look/phone ... .0.8 look sweat .0.6 again', n: 'chat/phone .1 look/clipboard .0.8 again', w: 'chat/phone .1.2 look/phone ... .1 push/phone idle/- .0.8 l look .0.6 r again',
    after: {
      // she has heard it exactly the same way; it is Friday
      no: { m: SENT, n: 'write/clipboard .0.7 write/clipboard .0.7 idle/- stand look .1 nod .0.8 @612,146 l *24 @520,146 hide', w: 'look ? say:0.6 .1.6 ~shrug .1 carry/suitcase .1.4 l *24 @500,144 hide' },
      drawer: {
        line: null, shots: ['og5:738,106,1.85+1.2-14'], things: [thing('deskdrawer', 'og5', 764, 134, { depth: 140 })], people: { wichtig: 'og5:704,140>' }, extras: { a: 'nagel@og5:752,144>', b: 'weich@og5:796,142<' }, m: SENT, n: 'hide', w: 'hide',
        a: 'bent reach .0.8 stand show/paper ? .0.8 write/clipboard .1.2 idle/clipboard bent reach .0.6 stand show/bread .1 push/bread .0.6 write/paper .0.8 show/paper', b: 'look .2.4 ... .2.4 nod reach .0.4 idle/bag .1.2 nod', wichtig: 'cross .1.6 sweat .1.4 idle look ! .1.2 yell say:1 .1.4 reach/paper .0.6 nod'
      },
      // 'nobody at the office will believe this'
      list: {
        line: null, extras: { a: 'weich@og2:556,142> hidden' }, m: 'r push/phone idle/- write/pen .1.6 write/pen heart .1.4 l show/paper .2.4 idle/- look .2.4 ? .1.2 reach/paper .0.6 look/paper', n: 'hide', w: 'hide',
        a: '.2.2 back *46 @658,142 reach/paper .0.5 look/paper .1.4 ! .0.8 look/paper ... .1 ~shrug say:0.9 .1.2 show/paper .1 push/- idle nod'
      }
    }
  },

  // ---------- Friday, Herr Weich: it is a mandatory field ----------
  sq_audit_end_2: {
    line: { floor: 'og1', x: 486, y: 134, w: 104, people: 1 }, extras: { w: 'weich@og1:478,142<' },
    m: READS, w: 'chat/phone sweat .0.8 r look .0.6 l look .0.4 chat/phone .0.8 again',
    after: {
      me: { m: 'r chat/phone .0.8 look/phone ? .1.6 cheer/phone heart .1 push/phone idle/- type', w: 'write/clipboard .1.4 chat/phone say:0.6 .1.2 write/clipboard .0.5 write/clipboard .0.5 look/clipboard heart .1 nod' },
      // summoned, and asked to print the summons himself
      printer: {
        line: null, shots: ['og2:416,108,1.9+1.2-13'], things: [thing('sign', 'og2', 413, 92, { text: ['PAPIERSTAU', 'PAPER JAM'], col: '#c0392b', depth: 127, late: 5.4 })], extras: { a: 'weich@og2:470,138< hidden' }, people: { chantal: 'og2:352,140> hidden' }, m: SENT, w: 'hide',
        a: '.0.6 back idle/paper *28 @438,136 show/paper say:0.8 .1.2 push/paper .0.5 idle/- look .1.6 ? .1 cross .1.6 look/watch', chantal: '.4 back *26 @382,140 look .1 cross ... .1.4 ~shrug .1 l *30 @340,140'
      },
      // two hours with the old admin: he smells of solder and would like to come again
      predecessor: {
        line: null, shots: ['ug:110,110,1.85+1.2-14'], things: [thing('smoulder', 'ug', 92, 112, { much: 0.2, depth: 140 })], people: { egon: 'ug:52,138>' }, extras: { a: 'weich@ug:120,138<', o: 'oldadmin@ug:86,138>' }, m: SENT, w: 'hide',
        o: 'l tinker/screwdriver .1.6 r ~point say:0.8 .1.4 l tinker/screwdriver .1.4 r show/paper .1 push/- idle nod', a: 'look .1.4 nod ? .1.4 bent look ! .1.2 stand heart .1 reach/paper .0.6 look/paper heart .1 say:0.8 ?', egon: 'drink/mug .1.8 nod .1.6 drink/mug .1.4 ~thumbs'
      }
    }
  }
});
