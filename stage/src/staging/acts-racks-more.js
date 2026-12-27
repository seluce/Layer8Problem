import { alarmAt, roomLight, thing } from './acts-kit.js';
import {
  ACID, BIGFAN, CABINET, CASE, CASSETTES, CHAIR, COOLER, COUNTDOWN, DESKS, DRIP_PIPE, GAMINGPC, GREEN, HOLE, HOT, ICEACID, LEANING, LOOSERAIL, NEST, ODDBOX,
  FORMS, BURNT, CLIMB, CLIMB_UP, NOTE_EGON, OLDBOTTLE, PANEL, PRESSED, PILE, RAT, RED, REORDER, ROUTER, SPAREDESK, STICK, STRAW, SWITCHES, TUNE, UP, UPS, VENT, WZ4
} from './server-things.js';
import { worded } from './words.js';
import { PAGES } from '../art/it-left.js';
import { CALL_MAP, CAR_BATTERY, CISCO, CLOUD_BEAT, CLOUD_GLOW, CLOUD_SIGN, DRIP_AT, DRIP_BUCKET, DRIP_NOTE, FANS, MAINT_SIGN, TRAPS } from '../art/rack-left.js';

// The rest of the server room (see acts-racks.js): what asks for money, what
// gnaws, and what Egon, Gabi, Kevin and the marten have to do with it.
export const ACTS_RACKS_MORE = worded({
  // ---------- 499 euros, or in five minutes ----------
  srv_paywall_1: {
    things: [COUNTDOWN()], m: 'r type/laptop .0.6 ! .0.6 look/laptop .0.8 l phone/phone .1.2 sad r type/laptop sweat .0.6 again',
    after: {
      0: { things: [COUNTDOWN({ from: 3, lasts: 3.4 }), thing('dead', 'ug', 626, 0, { n: 2, depth: 124, late: 3.4 })], m: 'r cross ... .3.2 ! .0.4 ~shrug sad .0.8 l look' },
      1: { things: [COUNTDOWN({ lasts: 2.6 }), GREEN(660, { late: 2.6 })], m: 'r show/card .0.8 l look .0.4 r type/laptop .1.2 idle/- money .0.8 cross note .1' },
      2: { things: [COUNTDOWN({ from: 4, again: true })], m: 'r type/laptop .1.4 push/laptop .0.4 idle/laptop .1.2 sweat look/laptop .2 ~thumbs/laptop sweat .1 again' }
    }
  },
  srv_paywall_2a: {
    line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { s: 'schulze@og3:638,132> sit call rings' }, m: 'call look ! .1 sweat scratch .0.8 call .0.8 again', s: 'call say:0.8 look/paper ? .0.5 call/- say:0.6 ... .0.6 again',
    after: {
      0: { m: 'call ~show say:1.4 ~thumbs sweat .1.4 nod push idle sleep heart', s: 'call .1 ! .0.6 ... .0.6 nod say:0.8 ~thumbs .0.4 write/paper' },
      1: { m: 'call ... .0.6 push .0.4 idle cross .0.8 note lean', s: 'call say:0.4 .0.6 ? .0.5 look .0.6 ~shrug push idle' }
    }
  },
  srv_paywall_2b: {
    things: [thing('sign', 'og2', 712, 92, { text: ['1.1.1970', '1/1/1970'], col: '#22262e', depth: 136 })], extras: { a: 'clerk1@og2:640,134> phoneup', b: 'lena@og2:620,137>' }, m: 'l look ! .0.8 r look sweat .0.8 again', a: 'phoneup/phone ? .0.8 l show/phone .0.6 r again', b: 'look ? .0.8 scratch .0.8 again',
    after: {
      0: { things: [thing('sign', 'og2', 712, 92, { text: ['1.1.1970', '1/1/1970'], col: '#22262e', depth: 136, lasts: 2 })], m: 'r type .1 push .0.5 phoneup/phone .0.8 idle/- sad .1 ~shrug', a: 'phoneup/phone .1.6 ~thumbs say:0.6 .0.4 l *40 @560,138 hide', b: 'cross anger .1.6 ~point say:0.8 l *40 @560,139 hide' },
      1: { m: 'l ~show say:1.4 ~thumbs say:0.6 nod sweat .1', a: '? .1.6 nod .0.6 ! look/phone heart .0.8', b: 'cross .1.6 cheer/phone note .0.6 ~cross/phone say:0.8 l *36 @560,139 hide' }
    }
  },
  srv_paywall_2c: {
    logistics: 'r sad wash sad .0.6 yell sad say:1.2 ~point .0.4 shiver .0.6 show/pen say:0.6 push/- .0.2 again', m: 'l look ! .0.8 sweat .0.8 again', line: { floor: 'eg', x: 806, y: 146, w: 170 }, things: [thing('van', 'eg', 742, 148, { label: '' }), thing('van', 'eg', 826, 148, { label: '', col: '#2f5f9e', stripe: '#f4f4ef' })], extras: { d1: 'courier@eg:812,155> cross' }, d1: 'cross anger .1 look/phone .1 l ~shrug:1 r again',
    after: {
      0: { line: { ...CHAIR, w: 110 }, people: { wichtig: 'og5:748,126< sit call' }, m: 'l ~shrug say:1 ~point .0.4 r lean note .1 heart', logistics: 'r sad .1 +red anger phone/phone yell say:1.2 ~kick/phone .0.4 yell/phone say:0.8', wichtig: 'idle .1 ! call .1 ! shiver sweat .0.8 again' },
      1: { m: 'l show/stapler say:0.8 push/stapler .0.5 idle/- cross .0.8 note', logistics: 'r look ! .1 reach/stapler .0.5 look/stapler ... .1.2 sad ~point/stapler say:0.8 l *24 @560,138 hide' }
    }
  },
  // ---------- the battery acid ----------
  srv_acid_2a: {
    things: [ICEACID({ replaces: 'path_acid_freeze' })], egon: '^52,2 loop l sweep/broom .2.2 idle/broom .0.6 nod/broom .0.6 again', m: 'r look .0.8 cross note .0.8 again',
    after: { 0: { things: [ICEACID({ lasts: 1.6, replaces: 'path_acid_freeze' }), thing('crumbs', 'ug', 656, 141, { w: 18, cols: ['#8fe0ee', '#f4f4ef', '#3f9fb8'], late: 1.6, lasts: 1.2 })], m: 'r cheer .0.6 clap note .0.6 cross heart .1 ~thumbs say:0.6', egon: '^52,2 l sweep/broom .2.8 lean/broom .0.3 nod/broom .0.5 ~thumbs/broom say:1.2 heart .0.6 *30 @552,140 hide' } }
  },
  srv_acid_2b: {
    things: [ACID, thing('drip', 'ug', 661, 131, { top: 115, every: 0.9, col: '#a8e03a', depth: 141 }), thing('netrail', 'ug', 650, 141, { depth: 140 }), thing('pic', 'ug', 688, 138, { p: 'mush', depth: 131, replaces: 'path_acid_cardboard' }), RED(690, { hz: 1.2 }), thing('steam', 'ug', 658, 130, { much: 0.5, depth: 142 })], m: 'r look ! .0.8 =2 inspect reach .0.4 shiver .0.6 =0 again',
    after: {
      0: { things: [{ ...ACID, lasts: 1.6 }, { ...ACID, taped: true, late: 1.6 }, thing('drip', 'ug', 661, 131, { top: 115, every: 0.9, col: '#a8e03a', depth: 141, lasts: 1.6 }), thing('netrail', 'ug', 650, 141, { depth: 140, lasts: 2.4 }), thing('netrail', 'ug', 650, 141, { ok: true, depth: 140, late: 2.4 }), thing('pic', 'ug', 688, 138, { p: 'mush', depth: 131, replaces: 'path_acid_cardboard' }), RED(690, { hz: 1.2, lasts: 2.4 }), GREEN(690, { late: 2.4 })], m: 'r =4 wash/tape .1.4 reach/tape .0.3 wash/tape .0.8 =0 idle/- reach sad .0.6 shiver sweat .0.6' },
      1: { line: { ...DESKS.elster, w: 110 }, people: { elster: 'og1:664,132> sit' }, m: 'r ~shrug l lean .0.8 *28 @552,138 hide', elster: 'type .0.4 push .0.3 push .0.3 ? .0.4 ~cross say:0.6 write/paper anger .1.4 again' }
    }
  },
  srv_acid_2c: {
    things: ['lockedbin@og2:652,141,141', thing('note', 'og2', 662, 135, { col: '#f4f4ef', depth: 142 })], m: 'l look ? .0.8 show/paper .0.5 idle .0.4 ~cross anger .0.6 again',
    after: {
      0: { view: { x: 590, z: 1.7 }, m: 'l stand *44 @560,137 l push/papers .0.4 push/- .0.5 cheer anger .0.4 cross note .0.8 r', things: ['lockedbin@og2:652,141,141', thing('note', 'og2', 662, 135, { col: '#f4f4ef', depth: 142 }), 'pile@og2:530,139,139+2.4', 'pile@og2:541,141,141+2.4', 'papers@og2:534,143,143+2.4'] },
      1: { things: ['lockedbin@og2:652,141,141-3', thing('note', 'og2', 662, 135, { col: '#f4f4ef', depth: 142, lasts: 3 }), 'fullbin@og2:652,141,141+3'], extras: { e: 'egon@og2:560,139> hidden' }, m: 'stand l *40 @668,135 kneel tinker/driver .1.6 cheer/driver .0.5 stand l ~shrug', e: '.2.4 back *44 @622,137 r look .0.6 ! .0.6 nod .1 cross ... .1' }
    }
  },
  // ---------- the rack that leans on a book ----------
  srv_rack_slip_2a: {
    things: [LEANING, thing('lashing', 'ug', 656, 87, { depth: 125, replaces: 'path_rack_cable' })], auditor: 'r look/clipboard .0.5 wash sad .0.8 ~cross/clipboard .0.5 idle/clipboard sad shiver .0.6 again', m: '^7 l look .0.8 r look .0.6 l ~shrug .0.8 again',
    after: {
      0: { m: 'r =12 reach .0.4 push .0.3 =7 l ~thumbs say:1 cross note', auditor: 'r ... .1.4 scratch/clipboard .0.8 nod/clipboard sad .0.6 write/clipboard .1' },
      1: { m: 'r ~point .0.4 l ~show say:1.2 nod heart .0.6 ~thumbs', auditor: 'r ! .0.8 shiver/clipboard sweat .0.6 write/clipboard .0.8 shiver/clipboard .0.3 write/clipboard .0.8 ~cross/clipboard say:0.6' }
    }
  },
  srv_rack_slip_2b: {
    things: [LEANING, PRESSED], kevin: '^24,3 loop r crouch look ! .0.6 reach .0.5 cheer say:0.8 .0.6 look again', m: '^-22 loop r look .0.8 sweat .0.6 cross .0.6 again',
    after: {
      0: { shake: 0.9, things: [{ ...LEANING, lasts: 1.6 }, { ...LEANING, wobbles: true, late: 1.6, lasts: 2 }, { ...LEANING, late: 3.6 }, PRESSED, thing('dust', 'ug', 664, 82, { late: 1.6, lasts: 2 })], m: '^-22 r .0.6 =8 kick .0.5 idle ! =-10 yell .0.3 reach shiver .0.8 ~cross sad', kevin: '^24,3 stand *70 >72,5 l look .0.5 ! shiver .0.6 yell .0.5 shiver .0.8 look' },
      1: { m: '^-22 r look .0.8 heart .0.8 ~thumbs .0.6 cross', kevin: '^24,3 loop r crouch phoneup/phone .0.6 phoneup/phone note .0.6 show/phone heart .0.6 phoneup/phone .0.6 again' }
    }
  },
  srv_rack_slip_2c: {
    m: '^34,8 loop l lie sleep/- sad .1.2 look/phone ! .1.4 sleep/phone sad .0.8 again',
    after: {
      0: { m: '^34,8 l bent wash/tape sad .1.2 push/tape .0.4 wash/tape .1 stand idle/- heart .0.5 *12 >22,8 sweat ~thumbs' },
      1: { extras: { a: 'clerk2@og2:252,149<' }, m: '^34,8 loop l lie sleep zzz .1.6 sleep heart .1 sleep zzz .1 again', a: 'drink/mug *30 @228,149 ? .0.5 up:8 *18 @184,149 up:0 ! .0.3 shiver/mug .0.4 *30 @20,148 hide' }
    }
  },
  // ---------- the cup on the router ----------
  srv_coffee_cup_2a: {
    m: 'l show/mug .0.8 look/mug ! .0.8 ... .0.8 again', chantal: '^-50,5 *52 home loop r cheer heart .0.5 ~show say:1.2 ~thumbs .0.6 again',
    after: {
      0: { m: 'l ~point/mug say:1.4 ~show/mug say:1.4 ~point/mug say:1 anger .0.6 again', chantal: 'r look/phone .0.8 sleep/phone .0.5 chat/phone .1.4 look/phone zzz .0.6 again' },
      1: { m: 'l look/mug anger .1.2 push/mug .0.5 idle/- cross anger .1.4', chantal: 'r ! .0.8 shiver .0.5 reach/mug .0.5 shiver/mug l *84 @552,137 hide' }
    }
  },
  srv_coffee_cup_2b: {
    line: { floor: 'og4', x: 100, y: 130, w: 100 }, extras: { h: 'hrclerk@og4:90,132> sit owns' }, h: 'look .0.6 ! .0.5 phoneup/phone .0.6 type .1.2 ~cross .0.4 again', m: 'r look ! .0.8 sleep sad .0.6 l sweat .0.6 again',
    after: {
      0: { m: 'r type .1 sleep anger .0.5 type .1 push .0.3 nod sad .0.6 ~cross anger', h: 'type .1.8 ! look .0.5 nod heart .0.8 write/folder .1' },
      1: { m: 'r type .0.8 cheer .0.4 type .0.8 ~point .0.4 type .0.8 push .0.4 cross note', h: 'look .2 ? .0.6 scratch .0.6 inspect ? .0.8 ~shrug .0.5 push .0.4 sleep' }
    }
  },
  srv_coffee_cup_2c: {
    things: ['mug@og2:704,117,134'], m: 'r shiver .0.3 look ! .0.3 l shiver .0.3 r reach sweat .0.4 type .0.3 shiver .0.3 again',
    after: {
      0: { m: 'r tinker/ball .0.4 push/ball .0.2 tinker/ball .0.4 push/ball .0.2 anger tinker/ball .0.5 push/ball .0.2 tinker/ball .0.5 idle/ball sleep .0.5 heart' },
      1: { m: 'r *60 type .0.4 push .0.15 type .0.4 push .0.15 type .0.4 push .0.15 type .0.4 push .0.15 type .0.4 push .0.2 cheer .0.4 shiver .0.5 sweat shiver .0.5 sleep' }
    }
  },
  // ---------- Cisco, the rat ----------
  srv_rat_cable_1: {
    things: [HOLE, RAT({ chews: true }), thing('cable', 'ug', 646, 141, { col: '#f2a23a', lit: '#ffe08a' })], m: 'r =2 reach .0.5 look ! .0.8 shiver .0.5 ~point .0.4 =0 again',
    after: {
      0: { things: [HOLE, RAT({ lasts: 1.6 }), RAT({ lasts: 1.2, late: 1.6, way: [[0, 672], [1.1, 720]] }), thing('cable', 'ug', 646, 141, { col: '#f2a23a', lit: '#ffe08a' })], m: 'r show/donut .0.5 push/donut .0.3 idle/- .0.8 look ! .0.8 ~thumbs heart sad' },
      1: { things: [HOLE, RAT({ lasts: 1 }), RAT({ lasts: 0.8, late: 1, way: [[0, 672], [0.7, 730]] }), thing('jet', 'ug', 652, 112, { to: 668, fall: 22, col: '#f4f4ef', light: '#ffffff', depth: 142, late: 0.4, lasts: 2 }), thing('cloud', 'ug', 666, 118, { r: 52, cols: ['#f4f4ef', '#dfe6ec', '#cfd8e0'], depth: 700, late: 0.8 })], m: 'r push/extinguisher .2 cheer/extinguisher .0.5 idle/- shiver sweat .0.6' },
      2: { things: [RAT({ lasts: 1.2 })], m: 'r =2 kneel push .0.5 stand =0 wash .0.5 cross ~shrug .0.6 ... l *30 @552,138 hide' }
    }
  },
  srv_rat_cable_2a: {
    things: [HOLE, RAT({ dir: -1 })], m: 'r look ! .0.8 scratch .0.6 l look .0.4 r ... .0.8 again',
    after: {
      0: { things: [HOLE, RAT({ dir: -1 }), thing('sign', 'ug', CISCO.x, CISCO.signY, { text: ['CISCO', 'CISCO'], col: '#2f7a45', depth: 124, late: 2 })], m: 'r =4 crouch reach heart .0.8 say:0.8 stand =8 reach/paper .0.6 =0 idle/- ~thumbs note' },
      1: { things: [HOLE, RAT({ dir: -1, lasts: 4 }), ...TRAPS.map(([x, y], i) => thing('trap', 'ug', x, y, { late: 2.6 + i * 0.8 }))], m: 'l look .1.6 sad look .0.8 sleep sad .0.8 r look sad' }
    }
  },
  srv_rat_cable_2b: {
    things: [...alarmAt(600), HOLE, thing('cloud', 'ug', 668, 112, { r: 60, cols: ['#f4f4ef', '#dfe6ec', '#cfd8e0'], depth: 700 })], m: 'r shiver ! .0.5 reach sweat .0.5 l yell .0.4 reach shiver .0.6 again',
    after: {
      0: { view: { x: 500, z: 1.8 }, things: [{ ...alarmAt(560)[0], lasts: 4 }, thing('cloud', 'ug', 668, 112, { r: 60, cols: ['#f4f4ef', '#dfe6ec', '#cfd8e0'], depth: 700 })], m: 'l *96 @533,120 l reach .0.25 idle .0.15 reach .0.25 idle .0.15 reach .0.25 idle .0.15 reach .0.5 idle .0.4 sleep heart .0.8 scratch shiver .0.6 ~shrug' },
      1: { things: [...alarmAt(600)], view: { x: 560, z: 1.8 }, shots: ['eg:560,112,1.7+2.6'], extras: { a: 'clerk1@eg:500,138> hidden', b: 'lena@eg:486,140> hidden', c: 'clerk2@eg:470,138> hidden', h: 'hrclerk@eg:544,136< hidden' }, m: 'l look .0.4 *22 @552,137 hide', a: '.2.4 back *70 @620,141 cross', b: '.2.4 back yell *76 @606,143 shiver', c: '.2.6 back *74 @592,139 yell', h: '.2.4 back yell ~point say:1 cheer .0.4 again' }
    }
  },
  srv_rat_cable_2c: {
    things: [HOLE, thing('cable', 'ug', 640, 141, { col: '#f2a23a', lit: '#ffe08a', cut: true }), RED(660, { hz: 4 }), thing('ringing', 'ug', 664, 104, { depth: 130 })], m: 'r look ! .0.6 phone/phone sweat say:0.4 push/phone .0.3 phone/phone say:0.4 shiver .0.4 again',
    after: {
      0: { line: { floor: 'og2', x: 590, y: 130, w: 130 }, extras: { a: 'kevin@og2:600,132> sit owns', b: 'lena@og2:572,138> cross' }, m: 'l phone/phone ~shrug:1 say:1.2 ~cross/phone say:0.8 idle/- sleep sweat .0.8 ...', a: 'phone/phone anger .1 ? .0.6 nod .0.4 push idle lean .0.8', b: 'anger yell .0.8 look .0.8 ~shrug .0.6 cross' },
      1: { things: [HOLE, thing('cable', 'ug', 640, 141, { col: '#f2a23a', lit: '#ffe08a', cut: true, lasts: 3.4 }), thing('cable', 'ug', 640, 141, { col: '#f2a23a', lit: '#ffe08a', late: 3.4 }), thing('splice', 'ug', 663, 139, { depth: 142, late: 3.4 }), RED(660, { hz: 4, lasts: 3.4 }), GREEN(660, { late: 3.4 })], m: 'r =12 crawl tinker/cable .1.2 sweat tinker/tape .1.2 tinker/cable .0.8 sad .0.3 reach sleep .0.4 heart' }
    }
  },
  // ---------- the screws ----------
  srv_spilled_screws_1: {
    things: [thing('screws', 'ug', 662, 139, { w: 60, falls: true }), 'screwbox@ug:646,142,143'], m: '^-16 >16 ! yell .0.4 r look .0.6 reach anger .0.5 sleep .0.5 look .0.6 again',
    after: {
      0: { things: [thing('screws', 'ug', 662, 139, { w: 60, replaces: 'path_screws_ignore' }), 'screwbox@ug:646,142,143'], m: 'r yell anger say:0.6 kick .0.5 idle ~cross .0.4 l *32 @552,138 hide' },
      1: { things: [thing('screws', 'ug', 662, 139, { w: 60, lasts: 4 }), thing('screws', 'ug', 662, 139, { w: 24, late: 4 }), 'screwbox@ug:646,142,143'], m: 'r tinker/tape .0.8 =6 kneel push/pen .0.8 show/pen .0.4 push/pen .0.8 show/pen heart .0.6 push/pen .0.8 show/pen' },
      2: { view: { x: 710, z: 1.7 }, things: [thing('screws', 'ug', 662, 139, { w: 60 }), 'screwbox@ug:646,142,143'], m: 'r look .0.5 ~shrug *34 @764,130 r reach .0.6 show/box .0.6 l look/box note .1' }
    }
  },
  srv_spilled_screws_2a: {
    things: [thing('crumbs', 'ug', 658, 141, { w: 34 }), 'fluff@ug:676,141,142', 'fluff@ug:646,142,143'], m: 'r show/fluff ! .0.8 shiver .0.5 push/- .0.4 look sad .0.6 wash .0.5 again',
    after: {
      0: { m: 'r wash .0.8 +grease idle .0.5 look .0.6 cross note .1 ~thumbs' },
      1: { line: null, shots: ['washroom:60,112,2+0.4-9'], extras: { me: 'mueller@washroom:45,124>', a: 'clerk2@washroom:69,124> wash' }, m: 'hide', me: 'r wash/- .3 look .0.5 wash .2 show .0.6 note', a: 'wash .0.8 l look ! .0.6 *30 =26 look ... .1.2 wash .1' }
    }
  },
  srv_spilled_screws_2b: {
    things: [{ ...LOOSERAIL, lasts: undefined }, 'screwbox@ug:640,142,143'], m: 'r =6 tinker/driver .1 =0 look .0.4 show/box .0.4 ! sad .0.6 push/- .0.3 scratch .0.6 again',
    after: {
      0: { shake: 0.25, things: [{ ...LOOSERAIL, rattles: true }], m: 'r =6 push .0.4 =0 idle shiver .0.4 +headphones .0.5 ~shrug cross sad' },
      1: { things: [{ ...LOOSERAIL, lasts: 1.8 }, { ...LOOSERAIL, tied: true, late: 1.8 }], m: 'r =6 tinker/ties .1 push/ties .0.4 tinker/ties .0.6 =0 idle/- ~thumbs .0.6 cross note' }
    }
  },
  srv_spilled_screws_2c: {
    things: [thing('screws', 'ug', 606, 141, { w: 30, replaces: 'path_screws_ignore' })], egon: '^-46,4 *40 home loop yell ! .0.4 kick .0.4 idle yell anger say:1 shiver .0.4 sleep sad .0.4 again', m: 'l ! .0.6 shiver .0.6 sweat reach .0.6 again',
    after: {
      0: { m: 'l show/mug say:0.8 push/mug .0.5 idle/- nod sad .0.6 ~shrug sweat', egon: 'r anger .1 look ? .0.4 reach/mug .0.4 drink/mug heart .0.8 lean/mug ~thumbs/mug say:0.6' },
      1: { view: { x: 600, z: 1.6 }, shots: ['og2:700,112,1.9+3.2-9'], extras: { me: 'mueller@og2:716,131< huddle' }, m: 'l shiver .0.3 *38 @552,139 hide', me: 'huddle shiver .0.8 sweat look .0.8 again', egon: 'r yell anger say:0.8 ~kick .0.4 ground tinker/driver .1 yell anger .0.5 again' }
    }
  },
  srv_workout_2c: {
    line: { ...CHAIR, w: 110 }, people: { wichtig: 'og5:748,126< sit' }, wichtig: 'type anger .1 push anger .0.3 cross .0.8 type .0.8 again', m: 'r type/laptop .0.6 ! look/laptop .0.8 sweat .0.5 shiver/laptop .0.4 again',
    after: {
      0: { m: 'r push/laptop .0.5 idle/- cross .1 ... note .0.8', wichtig: 'look ? .1 cross ... .1 anger look' },
      1: { m: 'r type/laptop .1.2 push/laptop .0.3 look/laptop sweat .1.4 nod/laptop note', wichtig: 'look ? .1.8 ! .0.4 nod .0.6 ~thumbs say:0.8 type' }
    }
  },
  srv_tool_desk: {
    things: [CABINET(), WZ4, FORMS], m: 'l look ? .0.8 =-6 inspect/paper .0.8 =0 r look .0.6 scratch .0.6 again',
    after: {
      0: { m: 'l =-6 write/paper .1.4 look/paper ? .0.5 write/paper .0.8 push/paper .0.4 idle/- =0 ... .0.8 ~shrug sad' },
      1: { things: [CABINET({ lasts: 0.4 }), CABINET({ open: true, took: 'hammer', late: 0.4 }), WZ4, FORMS], m: 'r =8 push .0.3 ! .0.5 reach .0.4 show/hammer .0.6 l =-6 push/paper .0.4 idle/hammer =0 ~thumbs/hammer note' },
      2: { things: [CABINET({ lasts: 0.4 }), CABINET({ open: true, shoe: true, took: 'driver', late: 0.4 }), WZ4, FORMS], m: 'r =8 push .0.3 look .0.6 reach .0.3 show/driver .0.5 push/shoe .0.6 look/shoe ? .0.8 push/shoe .0.4 idle/driver =0 ... .1' }
    }
  },
  // ---------- Chantal's reel ----------
  srv_reel_2a: {
    things: [thing('reel', 'og2', 704, 99, { depth: 136 })], m: 'r chat/phone note .0.8 look/phone .0.6 ! .0.6 shiver/phone sweat .0.8 again',
    after: {
      0: { things: [thing('reel', 'og2', 704, 99, { depth: 136, lasts: 3 })], line: { ...DESKS.chantal, w: 110 }, people: { chantal: 'og1:150,132> sit phoneup' }, m: 'r call say:1 ... .0.8 call sleep .0.5 idle nod', chantal: 'phone/phone ? .0.6 yell/phone sad say:1 ~point/phone .0.4 push/phone sad .0.6 idle/- cross anger .0.8' },
      1: { things: [], m: 'r type .1 push .0.2 write/paper .0.4 type/- .1 push .0.2 write/paper .0.4 type/- .0.8 sweat push .0.3 cross heart' },
      2: { m: 'r chat/phone .0.6 push/phone .0.5 idle/- sleep .0.5 clap sad .0.8 look shiver .0.8 clap .0.6 again' }
    }
  },
  srv_reel_2b: {
    things: [thing('reel', 'og2', 704, 99, { list: true, depth: 136 })], m: 'r chat/phone note .0.8 inspect/phone ? .0.8 ! shiver/phone .0.8 again',
    after: {
      0: { line: { ...DESKS.elster, w: 110 }, people: { elster: 'og1:664,132< sit' }, extras: { me: 'mueller@og1:642,134>' }, m: 'hide', shots: ['og1:664,112,1.9+0.4-9'], me: 'r say:1 ~point .0.5 show/phone .0.6 idle/- .1.2 shiver .0.6 *30 @600,137 hide', elster: 'look .1.4 ! shiver .0.8 ... .0.6 nod say:0.5 r call anger .1 ~point say:1.2 again', things: [] },
      1: { things: [thing('reel', 'og2', 704, 99, { list: true, depth: 136, lasts: 2.6 })], extras: { c: 'chantal@og2:560,138> hidden' }, m: 'r type .0.8 tinker/computermouse .0.8 type/- .0.8 push .0.3 l ~thumbs note', c: '.1.6 back *50 @664,134 r look .0.6 cheer heart say:0.8 clap .0.6 ~point say:0.6 cheer heart' },
      2: { m: 'r push/phone .0.4 idle/- type .0.8 note sweat .0.6 look/phone ! .0.5 push/phone .0.4 ... again' }
    }
  },
  srv_reel_2c: {
    things: [thing('slide', 'og1', 560, 82, { s: 'whisperer', depth: 1 })], view: { x: 574, z: 1.6, y: 92 }, chantal: 'r ~point say:1.2 cheer heart .0.5 ~show .0.6 again', wichtig: 'l nod heart .0.8 clap .0.8 ~thumbs say:0.8 again', m: 'l ! .0.6 look .0.6 shiver sweat .0.8 again',
    after: {
      0: { things: [thing('slide', 'og1', 560, 82, { s: 'whisperer', depth: 1, lasts: 2 }), thing('slide', 'og1', 560, 82, { s: 'itonly', depth: 1, late: 2 })], m: 'l ~cross say:1 .0.6 ~cross .0.5 nod', chantal: '? .0.8 ~show say:0.8 sad sleep .0.4 l push/phone .0.5 idle/- cross sad', wichtig: 'l ? .1 ... .1 look/phone' },
      1: { things: [thing('slide', 'og1', 560, 82, { s: 'server', depth: 1 })], extras: { a: 'clerk1@og1:514,142> sleep', b: 'lena@og1:494,140> chat/phone', c: 'clerk2@og1:640,142< sleep' }, m: 'l =-26 .0.4 ~point say:1.2 r ~show say:1.2 ~point say:0.8 sweat again', chantal: 'r *40 @620,142 l look/phone zzz .1 chat/phone', wichtig: 'l nod .0.6 heart nod .0.6 nod .0.6 clap .0.5 again', a: 'sleep zzz .1', b: 'chat/phone .1', c: 'sleep zzz .1.4 look .0.5 sleep' },
      2: { things: [thing('slide', 'og1', 560, 82, { s: 'turbo', depth: 1 })], view: { x: 566, z: 1.6, y: 92 }, m: 'r lean .0.8 clap .0.6 sleep sad .0.6 sweat .0.6', chantal: 'cheer .0.5 clap note .0.6 phoneup/phone .0.8', wichtig: 'l clap heart .0.8 ! cheer .0.6 clap .0.8' }
    }
  },
  srv_reel_3a: {
    chantal: 'r ~show/card say:1 cheer/card heart .0.5 ~point/card say:0.8 show/card .0.5 again', m: 'l look ! .0.6 sleep sad .0.6 ... .0.6 again',
    after: {
      0: { m: 'l ... .0.4 reach/card .0.4 ~point/card say:0.8 reach .0.5 nod .0.4 r push/card .0.4 type/- .0.8 note', chantal: 'r push/card .0.4 idle/- nod .0.8 reach .0.6 cheer heart say:0.6 ~thumbs .0.4 l *40 @560,138 hide' },
      1: { m: 'l ~cross say:1 cross .1.4 ! shiver .0.8 sweat', chantal: 'r ! .0.6 sleep/card sad .0.8 l *26 =-60 r ~point/card say:1 note .0.4 l *40 @560,138 hide' }
    }
  },
  // ---------- which of these is the cloud ----------
  srv_cloud: {
    markus: '*50 =-24 l reach .0.3 push .0.2 reach .0.3 push .0.2 r =0 ~thumbs say:1.2 ~show .0.4 ? .0.6 again', m: 'l look ? .0.8 cross .0.6 scratch .0.6 again',
    after: {
      0: { m: 'l ~point .0.4 ~point say:0.6 nod sweat .1.6 ! shiver', markus: '*60 l ! heart phoneup/phone .0.5 =-36 r phoneup/phone .0.5 =-22 back phoneup/phone .0.5 stand r =0 push/phone .0.4 ~thumbs/phone say:0.8 money' },
      1: { m: 'l ~cross say:1 ... .0.8 sleep sad .0.6 look', markus: 'r look .0.8 ~cross say:0.8 ~show .0.4 l phone/phone say:0.6 *30 @552,138 hide' },
      2: { m: 'l write/usb .0.6 show/usb say:0.8 push/usb .0.4 idle/- nod note', markus: 'r ? =0 .1.7 ! reach/usb heart .0.5 cheer/usb .0.6 ~point/usb say:0.8 l *36 @552,138 hide' }
    }
  },
  srv_cloud_2a: {
    markus: '^-50,5 *70 home loop r ~show say:1 cheer .0.4 ~point say:0.8 sweat .0.5 again', m: 'l ! .0.6 ? .0.6 shiver .0.6 sleep sad .0.5 again',
    after: {
      0: { things: [thing('sign', 'ug', CLOUD_SIGN.x, CLOUD_SIGN.y, { text: ['PRIVATE CLOUD', 'PRIVATE CLOUD'], col: '#4a5b6b', depth: 124, late: 1.4 }), thing('glow', 'ug', CLOUD_GLOW.x, CLOUD_GLOW.y, { w: CLOUD_GLOW.w, h: CLOUD_GLOW.h, col: '80,160,255', a: 0.34, depth: 126, late: 2.6 }), thing('beat', 'ug', CLOUD_BEAT.x, CLOUD_BEAT.y, { w: CLOUD_BEAT.w, h: CLOUD_BEAT.h, col: '#5fb7f2', hz: 2, depth: 125, late: 2.6 })], m: 'r =8 push/hammer .0.4 cheer/hammer .0.3 push/hammer .0.4 tinker/ties .0.7 push/torch .0.4 =0 idle/- l ~show cross heart', markus: 'r look .2 ! .0.5 clap heart .0.6 phoneup/phone .0.6 ~thumbs/phone' },
      1: { m: 'l yell say:0.6 ~point .0.4 .1 ... shiver .0.6 nod sad', markus: 'r ~cross say:1.2 ~show say:1 cheer money .0.5 l phone/phone *30 @552,138 hide' },
      2: { things: [thing('sign', 'ug', MAINT_SIGN.x, MAINT_SIGN.y, { text: ['WARTUNG', 'MAINTENANCE'], col: '#b5763a', depth: 125, late: 2 })], m: 'l phone/phone say:1.2 ~shrug:1 idle/- r =8 reach/paper .0.5 idle/- =0 l ~thumbs sweat', markus: 'r look ? .1.4 ! .0.5 clap .0.5 ~thumbs say:0.6 l *30 @552,138 hide' }
    }
  },
  srv_cloud_2b: {
    m: 'r look ? .0.6 inspect .0.6 ! .0.5 l look sweat .0.6 again',
    after: {
      0: { m: 'r type .1.2 look .0.4 type .1.2 push .0.3 lean look .0.8 sleep heart .0.4 ~cross sad' },
      1: { line: { ...DESKS.markus, w: 110 }, people: { markus: 'og1:806,132> sit' }, m: 'r type .0.6 push .0.5 idle wash .0.5 cross note .1', markus: 'look .0.8 ! .0.4 ~thumbs .0.4 type money .1 cheer .0.4 phone/phone say:0.6' },
      2: { line: { ...CHAIR, w: 110 }, people: { wichtig: 'og5:748,126< sit' }, m: 'r type .1.2 push .0.4 heart lean .1 ! .0.4 stand sad l *30 @560,138 hide', wichtig: 'look/phone .1.2 +red anger push/phone .0.3 push/phone .0.3 cross/- .1 look ...' }
    }
  },
  srv_cloud_2c: {
    line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { s: 'meyer@og3:638,132> sit call rings' }, m: 'call nod .0.6 ? .0.6 ! sleep .0.5 call again', s: 'call say:0.8 show/usb .0.4 push/usb .0.3 push/usb .0.3 ? .0.5 call/- again',
    after: {
      0: { m: 'call say:1.2 ~point .0.4 call sweat say:1 ~show .0.4 call yell say:0.4 sleep .0.4 call say:0.6 nod heart', s: 'call .0.8 ? push/usb .0.4 ? push/usb .0.4 call/- .1.4 ! push/usb .0.4 cheer/- heart say:0.6 clap' },
      1: { line: { ...DESKS.markus, w: 110 }, people: { markus: 'og1:806,132> sit call' }, m: 'call say:0.6 push .0.4 idle lean .0.6 look ? .0.5 sleep sad', markus: 'call heart say:1 cheer money .0.5 call say:0.8 ~thumbs .0.5 again' },
      2: { m: 'push .0.3 idle r type .0.8 tinker/computermouse .0.8 show/paper .0.6 look/paper nod .0.4 push/paper .0.4 idle/- ~thumbs heart', s: 'push idle .1.8 ! look/paper .0.8 nod/paper heart .0.5 push/usb .0.4 cheer/- heart .0.6 clap' }
    }
  },
  // ---------- the Müller method ----------
  srv_ceo_visit_2a: {
    wichtig: 'r cheer heart .0.4 ~show say:1.2 ~thumbs .0.4 ~point say:0.8 nod .0.4 again', m: 'l ! .0.6 ? .0.6 sweat scratch .0.6 again',
    after: {
      0: { line: { ...DESKS.chantal, w: 110 }, people: { chantal: 'og1:150,132> sit' }, m: 'l ~point say:0.6 r chat/phone .0.6 push/phone .0.3 idle/- lean note .1', wichtig: 'nod .0.6 ~thumbs l *30 @560,138 hide', chantal: 'look/phone heart .0.4 type/- .0.8 cheer .0.4 type .0.8 heart tinker/pen .0.6 type/- again' },
      1: { things: ['papers@og2:704,117,134+2.6'], m: 'r type .1 scratch .0.4 type .1 note type .0.6 show/paper .0.5 push/paper .0.4 l ~show sweat', wichtig: 'cross look .2.4 ! reach/papers heart .0.6 look/papers .0.6 nod/papers .0.4 l *28 @560,138 hide' },
      2: { m: 'l ~cross say:1.2 cross .1.6 sad .0.6', wichtig: '... .1.6 look .0.8 anger ~point say:1 l *32 @560,138 hide' }
    }
  },
  srv_ceo_visit_2b: {
    line: { ...CHAIR, w: 110 }, people: { wichtig: 'og5:748,126< sit' }, wichtig: 'look/laptop heart .0.8 push/laptop .0.2 push/laptop .0.2 look/laptop ? .0.6 again', m: 'r look ? .0.8 scratch .0.6 inspect .0.6 ... .0.6 again',
    after: {
      0: { m: 'r type .0.8 push .0.4 lean note .1.2 heart', wichtig: 'look/laptop .1.2 ! nod/laptop .0.5 ~thumbs/laptop .0.6 heart push/laptop .0.4 sleep/-' },
      1: { m: 'r type .1 tinker/computermouse .0.6 type/- .0.8 push .0.4 cross note ~thumbs', wichtig: 'look/laptop .1.8 ! heart .0.6 lean/laptop .0.8 look/laptop heart .0.8 again' },
      2: { m: 'r type .1.2 look .0.4 type .1.2 push .0.3 look nod .0.6 heart cross', wichtig: 'look/laptop .2 ? .0.4 nod/laptop .0.6 push/laptop .0.4 sleep/- .0.5 look/laptop .0.6 nod/laptop' }
    }
  },
  srv_ceo_visit_2c: {
    line: { ...CHAIR, w: 110 }, people: { wichtig: 'og5:748,126< sit' }, wichtig: 'cheer heart .0.5 type .0.8 push .0.3 ~thumbs .0.6 again', m: 'r look ! .0.6 call .0.6 push .0.2 idle .0.2 call sweat .0.5 push .0.3 idle sleep sad .0.6 again',
    after: {
      0: { line: null, people: { kevin: 'og2:600,132> sit' }, view: { x: 650, z: 1.8 }, m: 'l ~point say:0.8 nod .0.5 r lean heart note .1', kevin: 'r ! .0.8 cheer heart .0.6 call say:1 cheer .0.4 call say:1 ~thumbs .0.4 again' },
      1: { line: { floor: 'og3', x: 110, y: 130, w: 170 }, extras: { a: 'clerk1@og3:30,132> sit owns', b: 'clerk2@og3:112,132> sit owns' }, things: [thing('glow', 'og3', 44, 100, { w: 18, h: 13, col: '230,50,40', a: 0.75, steady: true, depth: 133, late: 1.6 }), thing('glow', 'og3', 126, 100, { w: 18, h: 13, col: '230,50,40', a: 0.75, steady: true, depth: 133, late: 2.2 })], m: 'r type .1 push .0.4 lean cross note', a: 'type .1.4 push .0.4 ! .0.5 *60 type .0.6 cheer .0.4 again', b: 'type .2 push .0.4 heart .0.4 type .0.8 ~thumbs .0.4 again' },
      2: { m: 'r type .0.8 ~point .0.4 type .0.8 push .0.4 cross .0.8 ... look .0.8 ! sad', wichtig: 'look .1.8 ... .0.8 cross anger .0.8 phone/phone' }
    }
  },
  // ---------- what Gabi has heard ----------
  srv_gabi_tipp: {
    gabi: '^-46,5 *30 home loop r look .0.3 ~point say:0.8 l look .0.4 r ~show say:1 ~thumbs .0.5 again', m: 'l look ! .0.6 ? .0.6 nod sweat .0.6 again',
    after: {
      0: { m: 'r phone/phone say:1.2 ~thumbs:1 idle/- l ~thumbs nod sweat', gabi: 'r cross .1.4 nod heart .0.4 ~thumbs .0.4 l *30 @552,138 hide' },
      1: { m: 'l ~shrug say:0.8 r type/laptop .1', gabi: 'cross ... .0.8 ~cross say:0.6 l *26 @552,138 hide' },
      2: { m: 'l ~point say:1 ~show say:0.8 nod .0.6 scratch ? .0.6 look', gabi: 'nod .0.6 ~thumbs .0.4 l *34 @552,138 hide' }
    }
  },
  srv_gabi_tipp_2a: {
    elster: 'r show/paper .0.8 ~show/paper say:1 show/paper .0.6 cross/paper ... .0.6 again', m: 'l look ! .0.5 sweat shiver .0.5 scratch .0.6 again',
    after: {
      0: { m: 'l cheer say:0.8 ~show say:0.6 .0.6 ! shiver sweat', elster: 'cross/- ... .0.8 write/book .1.2 look .0.4 write/book .0.6 l *22 @552,138 hide' },
      1: { m: 'l ~point say:0.8 ~shrug .0.8 sad sleep .0.6 scratch', elster: 'idle/paper ? .0.6 nod/paper .0.6 l *40 @552,138 hide' },
      2: { m: 'l write/paper .0.7 push/paper .0.3 write/paper .0.7 push/paper .0.3 write/paper .0.7 push/paper .0.3 sleep/- sweat', elster: 'cross/- .1 reach .0.3 inspect/paper .0.7 inspect/paper .0.7 nod/paper .0.6 heart ~point/paper say:0.6' }
    }
  },
  srv_gabi_tipp_2b: {
    things: [...HOT, RED(660, { hz: 6 }), thing('ringing', 'ug', 669, 98, { depth: 130 }), thing('thermometer', 'ug', 693, 116, { depth: 125 })], m: 'r look ! .0.5 wash/towel sweat .0.8 inspect/- .0.6 reach .0.4 sweat .0.6 again',
    after: {
      0: { things: [{ ...HOT[0], lasts: 4 }, { ...HOT[1], lasts: 4 }, thing('thermometer', 'ug', 693, 116, { depth: 125, down: 4 })], m: 'r phone/phone say:0.8 ! .0.4 phone/phone sad .0.6 write/paper .0.6 push/paper .0.3 write/paper .0.6 push/paper .0.3 idle/- money sad' },
      1: { things: [{ ...HOT[0], lasts: 2 }, { ...HOT[1], lasts: 3 }, RED(660, { hz: 6, lasts: 1.6 }), thing('dead', 'ug', 656, 0, { depth: 124, late: 1.6 }), thing('thermometer', 'ug', 693, 116, { depth: 125, down: 2 })], m: 'r type/laptop .0.8 push/laptop .0.4 idle/- ~thumbs l look .0.8 look .0.8 phone/phone ~yell:1 ~shrug:1 sweat' },
      2: { things: [{ ...HOT[0], lasts: 3 }, { ...HOT[1], lasts: 2 }, thing('dyson', 'ug', FANS.dysons[0][0], FANS.dysons[0][1], { depth: 142, late: 0.5 }), thing('dyson', 'ug', FANS.dysons[1][0], FANS.dysons[1][1], { late: 1 }), thing('dyson', 'ug', FANS.dysons[2][0], FANS.dysons[2][1], { depth: 142, late: 2 }), thing('wind', 'ug', FANS.wind.x, FANS.wind.y, { w: FANS.wind.w, dir: 1, late: 2.2 }), thing('thermometer', 'ug', 693, 116, { depth: 125, down: 2.4 })], m: 'l push .0.4 *50 =-10 push .0.4 =0 r push .0.4 =30 push .0.4 =0 cross heart .0.8 ~thumbs' }
    }
  },
  srv_gabi_tipp_2c: {
    shake: 0.25, things: [BIGFAN, thing('wind', 'ug', 700, 120, { w: 70, dir: -1 })], egon: 'r look .0.6 yell say:0.6 ~show .0.4 cross heart .0.8 again', m: 'l reach sweat .0.6 shiver .0.5 yell ? .0.5 reach .0.6 again',
    after: {
      0: { m: 'idle l +headphones .0.5 heart nod note .0.8 cross note .1', egon: 'r look .0.8 yell say:0.8 ? .0.6 ~shrug l *28 @552,138 hide' },
      1: { shake: 0.08, things: [{ ...BIGFAN, lasts: 3.4 }, { ...BIGFAN, slow: true, late: 3.4 }, thing('wind', 'ug', 700, 120, { w: 70, dir: -1, lasts: 3.4 })], m: 'l yell say:0.8 ~point say:0.6 r .0.8 nod heart ~thumbs', egon: 'r ? .0.3 yell anger say:0.6 *56 @808,146 l crouch tinker .1.1 stand cross anger say:0.6' },
      2: { m: 'l ~show say:1 cheer sweat .0.5 ~shrug', egon: 'cross .1.2 ? .0.8 ~shrug' }
    }
  },
  // ---------- the emergency plan of 2009 ----------
  srv_folder_2009: {
    things: ['oldfolder@ug:650,122,124-1.6', thing('dust', 'ug', 654, 112, { late: 1.4, lasts: 2 })], m: 'r =-2 look ? .0.7 reach .0.4 push .0.5 show/binder ! .0.6 loop wash/binder .0.6 look/binder ? .0.8 inspect/binder .0.8 again',
    after: {
      0: { things: ['oldfolder@ug:650,122,124+0.7-0.5'], m: 'r =-2 push/binder .0.7 kick/- .0.4 idle/- =0 l look .0.5 r ~shrug l *28 @552,138 hide' },
      1: { things: [thing('note', 'ug', 664, 100, { col: '#f2e27a', depth: 126, late: 2.2 })], m: 'r look/binder .0.6 push/binder .0.2 look/binder .0.6 push/binder .0.2 look/binder ! .0.6 show/paper heart .0.6 type/laptop .0.8 cheer/laptop money' },
      2: { things: ['shredder@ug:664,139,139+0.4', thing('snippets', 'ug', 666, 142, { w: 24, n: 24, late: 1 })], m: 'r push/binder .1.2 push/paper .0.6 idle/- wash .0.5 cross note .0.6 ! l look sweat' }
    }
  },
  srv_folder_2009_2a: {
    view: { x: 654, z: 1.4, y: 87 }, things: [thing('tile', 'ug', 664, 34, { depth: 125 })], m: 'r look/paper .0.6 cheer/- ? .0.5 idle look .0.5 show/paper .0.5 cheer/- ! .0.5 idle .0.5 again',
    after: {
      0: { m: 'l ~point say:0.8 ? .0.4 cross .0.8 nod .0.6 look heart .0.8 nod' },
      1: { view: { x: 654, z: 1.4, y: 87 }, things: [thing('tile', 'ug', 664, 34, { depth: 125, lasts: 1.6 }), thing('tile', 'ug', 664, 34, { open: true, depth: 125, late: 1.6 }), 'stool@ug:664,136,130'], m: 'r *60 =32 up:12 cheer .0.6 reach .0.7 cheer .0.4 show/paper ? .0.8 inspect/paper .0.8 ... .0.6 up:0 idle/paper =12 scratch' },
      2: { view: { x: 654, z: 1.4, y: 87 }, m: 'r look .0.5 ~shrug l *22 =-20 r look ... .0.6 shiver .0.4 l @552,138 hide' }
    }
  },
  srv_folder_2009_2b: {
    elster: 'r look/clipboard .0.5 ~point/clipboard say:1 write/clipboard .0.5 look/clipboard ... .0.6 again', m: 'l ! .0.5 shiver .0.6 sweat scratch .0.7 again',
    after: {
      0: { m: 'l write/paper .0.7 show/paper .0.4 write/paper .0.7 show/paper .0.4 push/paper .0.4 idle/- nod heart', elster: 'inspect/clipboard .1.6 reach/paper .0.4 write/paper .0.8 nod/paper .0.5 heart ~thumbs/paper say:0.6' },
      1: { m: 'l ? ~shrug say:0.6 .0.6 ! sweat shiver .0.8 reach sad', elster: 'r ... .1.4 write/book .1.2 look ... .0.6 cross/book anger' },
      2: { m: 'l show/mug say:0.8 push/mug .0.4 drink/mug .0.4 ~show/mug say:1 nod/mug heart', elster: 'r reach/mug .0.5 drink/mug ... .0.6 heart say:1.2 ~show/mug .0.4 drink/mug .0.6 ~point/mug say:0.6 heart' }
    }
  },
  srv_folder_2009_2c: {
    things: [thing('note', 'ug', 668, 112, { col: '#f2e27a', depth: 126 })], m: 'r =6 reach .0.5 idle ? .0.5 show/paper .0.6 look/paper ! .0.6 sleep/- sad .0.5 =0 again',
    after: {
      0: { m: 'r look/paper .0.6 ... push/paper .0.4 idle/- ~shrug .0.5 cross sleep sweat' },
      1: { m: 'l ~point say:0.8 ~show .0.4 nod heart .0.6 lean note .1' },
      2: { view: { x: 160, z: 1.8 }, shots: ['og2:160,112,1.8+0.4-9'], line: null, extras: { me: 'mueller@og2:250,138< *70', k: 'kevin@og2:168,136<', a: 'lena@og2:130,136>', b: 'clerk1@og2:112,134>' }, m: 'hide', me: 'l @198,138 ! yell say:0.5 ~point .0.4 reach sad .0.6 sleep sweat', k: 'look/book .1 r cheer/book say:1 ~point/book .0.5 heart look/book', a: 'drink/mug .1.4 ! .0.5 chat/phone .0.8', b: 'look .1.4 ? ~point say:0.6 cheer .0.5 ~point say:0.4' }
    }
  },
  // ---------- beep ----------
  srv_usv_beep: {
    things: [UPS()], m: 'r look .0.8 ! shiver .0.3 idle .0.8 anger reach .0.6 idle .0.6 again',
    after: {
      0: { things: [UPS()], m: 'r +headphones .0.5 heart .0.4 nod note .0.8 cross note .1.2 lean' },
      1: { things: [UPS({ open: true, late: 1 }), UPS({ lasts: 1 })], m: 'r =4 kneel tinker/driver .0.8 reach/cable .0.4 tinker/cable .0.8 look/paper .0.5 ! .0.4 show/battery sad .0.6 sleep/battery' },
      2: { things: [UPS({ lasts: 1.6 }), UPS({ stuffed: true, late: 1.6 })], m: 'r =6 show/cotton .0.4 push/cotton .0.8 push/cotton .0.4 idle/- =0 reach .0.6 sleep heart .0.8 ~thumbs' }
    }
  },
  srv_usv_beep_2a: {
    things: [UPS()], m: 'r type/laptop .0.6 look/laptop ? .0.6 l look .0.2 r shiver/laptop .0.3 scratch/laptop .0.6 again',
    after: {
      0: { line: { ...DESKS.elster, w: 110 }, people: { elster: 'og1:664,132> sit' }, things: [UPS()], m: 'r write/paper .0.7 push/paper .0.3 write/paper .0.7 push/paper .0.4 idle/- shiver .0.3 nod sad', elster: 'look .1.4 inspect/paper .0.8 nod/paper heart .0.5 write/paper .0.5 ~thumbs' },
      1: { things: [UPS({ lasts: 5 }), UPS({ quiet: true, late: 5 }), 'parcel@ug:642,143,143+1.6', thing('steam', 'ug', 646, 131, { much: 0.5, late: 1.6, lasts: 2.6, depth: 144 })], m: 'r push/laptop .0.4 idle/- *40 =-16 ? .0.4 ! kneel reach .0.6 wash/battery shiver .0.8 stand *50 =8 kneel push/battery .0.7 push/- .0.3 idle sweat' },
      2: { things: [UPS(), thing('pic', 'ug', CAR_BATTERY.x, CAR_BATTERY.y, { p: 'carbattery', depth: 141, late: 2.8 })], extras: { k: 'kevin@ug:572,146> hidden' }, m: 'r look .1 ! shiver .0.6 ~cross say:0.8 cross sweat', k: '.0.2 back carry/battery *62 @714,146 l push/battery .0.3 idle/- ~show say:0.8 cheer .0.5 ~thumbs' }
    }
  },
  srv_usv_beep_2b: {
    blackout: { at: 1.4 }, things: [UPS({ empty: true }), thing('dead', 'ug', 656, 0, { n: 2, depth: 124 })], m: 'r ! yell .0.4 look .0.4 reach sweat .0.8 show/cotton sad .0.6 idle/- again',
    after: {
      0: { things: [UPS({ empty: true }), thing('dead', 'ug', 656, 0, { n: 2, depth: 124, lasts: 2.4 }), GREEN(660, { late: 2.4 })], m: 'r type/laptop .0.8 push/laptop .0.4 clap/- .0.6 ! cheer .0.4 l look .0.3 r =6 reach/cotton .0.5 idle/cotton =0 note sweat' },
      1: { m: 'r write/paper .1 ... write/paper .1 look/paper sad .0.5 nod/paper .0.5 ~show/paper' },
      2: { m: 'r look .0.6 l ~point say:0.8 nod .1.4 ! heart nod' }
    }
  },
  srv_usv_beep_2c: {
    things: [UPS()], gabi: '^-46,5 *30 home loop r ~point say:0.8 reach .0.4 idle ~show say:0.6 l look .0.3 r again', m: '+headphones nod note .0.8 l ? .0.5 ! .0.4 r nod note .0.6 l again',
    after: {
      0: { m: 'l + show/headphones say:0.6 push/headphones .0.4 idle/- ~thumbs reach sad .0.6', gabi: 'r ! .0.8 reach/headphones heart .0.5 idle/- +headphones .0.4 nod note .0.6 ~thumbs l *28 @552,138 hide' },
      1: { things: [UPS({ lasts: 4.4 }), UPS({ quiet: true, late: 4.4 })], m: 'l + .0.3 reach shiver .0.5 idle ~thumbs say:0.6 r =4 kneel tinker/driver .0.9 push .0.4 heart', gabi: 'r nod .0.8 heart ~thumbs say:0.6 l *36 @552,138 hide' },
      2: { m: 'l ? ~shrug say:0.6 nod note .1 r nod note', gabi: 'look ... .0.8 ~point .0.5 nod .0.6 l *26 @552,138 hide' }
    }
  },
  // ---------- an extinguisher from the canteen ----------
  srv_egon_deal: {
    things: [OLDBOTTLE], egon: '=-10 loop r show/extinguisher say:0.8 l look .0.4 r ~point/extinguisher say:0.8 show/extinguisher .0.5 again', m: 'l look .0.6 ? .0.5 r look .0.4 l scratch .0.5 again',
    after: {
      0: { things: [OLDBOTTLE], m: 'l ~cross say:0.8 ~point .0.4 cross .0.8 r look sad', egon: 'look/extinguisher ... .0.8 ~cross/extinguisher say:0.4 l *26 @552,138 hide' },
      1: { things: [OLDBOTTLE], m: 'l ~point say:0.6 ? .0.8 ! heart nod', egon: 'r cross ... .1.2 l look .0.4 r ~show say:0.8 ~thumbs l *22 @552,138 hide' },
      2: { things: [{ ...OLDBOTTLE, lasts: 2 }, thing('pic', 'ug', 664, 137, { p: 'newbottle', depth: 124, late: 2, replaces: 'path_exting_gift' })], m: 'l reach/extinguisher .0.5 nod/extinguisher .0.4 r =8 push/extinguisher .0.4 idle/- =0 l ~thumbs', egon: '=-2 push/extinguisher .0.5 idle/- nod .0.8 ~thumbs note .0.6 l *28 @552,138 hide' }
    }
  },
  srv_egon_deal_2a: {
    things: [thing('pic', 'ug', 664, 137, { p: 'newbottle', depth: 124, replaces: 'path_exting_gift' }), thing('sign', 'ug', 691, 132, { text: ['K-FL-02', 'K-FL-02'], col: '#22262e', depth: 142 })], m: 'r look/phone .0.6 ! .0.5 idle/- =4 crouch look .1 shiver sweat .0.5 stand =0 l look .0.4 again',
    after: {
      0: { m: 'stand l ~point say:0.8 ... .0.8 nod .0.6 heart sleep' },
      1: { things: [thing('pic', 'ug', 664, 137, { p: 'newbottle', depth: 124, replaces: 'path_exting_gift' }), thing('sign', 'ug', 691, 132, { text: ['K-FL-02', 'K-FL-02'], col: '#22262e', depth: 142, lasts: 1.6 }), thing('sign', 'ug', 696, 132, { text: ['SRV-FL-01', 'SRV-FL-01'], col: '#c0392b', depth: 142, late: 3 })], m: 'l look .0.4 r =6 crouch tinker .0.9 write/paper .0.9 push/paper .0.6 idle/- .0.3 stand =0 cross note .0.6 l look sweat' },
      2: { extras: { e: 'elster@ug:572,138> hidden' }, m: 'stand l ~show say:1 ~shrug say:0.6 sweat nod .0.8 sleep heart', e: '.0.2 back write/clipboard *46 @620,132 r look/clipboard ... .0.8 write/clipboard .0.8 ~point/clipboard say:0.8' }
    }
  },
  srv_egon_deal_2b: {
    things: [OLDBOTTLE, 'garland@ug:650,102,126'], m: 'r look/paper .0.7 ~cross/paper .0.4 look .0.4 sleep/paper sad .0.6 again',
    after: {
      0: { m: 'l ... .0.4 ~show say:0.6 sad .0.8 nod sad .0.5 heart nod' },
      1: { things: [{ ...OLDBOTTLE, lasts: 5 }], m: 'r write/paper .0.6 l *70 @560,136 hide .0.7 back push/paper *70 @600,136 l *70 @560,136 hide .0.7 back *60 @640,132 r cheer/paper heart .0.8 look/paper note' },
      2: { m: 'r write/paper .0.8 look/paper .0.4 push/paper .0.5 idle/- wash .0.4 cross note .0.6 r look ... ~shrug' }
    }
  },
  srv_egon_deal_2c: {
    things: ['oldmonitor@ug:780,141,141', 'oldmonitor@ug:866,141,141', 'overhead@ug:884,141,141', 'espresso@ug:846,140,140'], egon: 'r lean .0.8 ~show say:0.6 cross heart .0.8 again', m: 'r look heart .0.6 l look .0.5 r cheer .0.4 idle ! .0.6 again',
    after: {
      0: { m: 'l ~point say:0.6 r .1.3 l .1.5 ! reach/cable .0.4 look/cable ? .0.5 ~thumbs/cable nod', egon: 'r *46 @838,133 kneel tinker .0.7 stand l @794,126 r show/cable say:0.5 push/cable .0.3 idle/- ~thumbs say:0.5' },
      1: { m: 'l ~point say:0.8 r ! .0.9 shiver *26 @772,134 @700,136 hide', egon: 'r ... .0.8 *70 @832,130 l anger push .0.5 *26 @792,126 push .0.6 ~cross say:0.5 cross anger' },
      2: { things: ['oldmonitor@ug:780,141,141', 'oldmonitor@ug:866,141,141', 'overhead@ug:884,141,141', 'espresso@ug:846,140,140', thing('sparkle', 'ug', 840, 80, { w: 40, h: 40, late: 1, depth: 142 })], m: 'r cheer heart .0.6 clap .0.6 look .0.6 l nod .0.8 heart', egon: 'l =-8 reach .0.2 push .0.2 reach .0.2 push .0.2 r idle ~show say:1.2 cross heart nod' }
    }
  },
  // ---------- port 23 ----------
  srv_patch23: {
    things: [PANEL(), thing('cable', 'ug', 648, 141, { col: '#22262e', lit: '#3a4150', cut: true })], m: 'r =4 inspect .0.7 reach/cable .0.4 show/cable ! .0.6 shiver/cable .0.4 =0 idle/- scratch .0.6 again',
    after: {
      0: { things: [PANEL({ lasts: 1.6 }), PANEL({ swapped: true, late: 1.6 })], m: 'r =6 reach/cable .0.6 push/cable .0.6 =0 idle/- cross note .0.6 ~thumbs ... sweat' },
      1: { things: [PANEL({ lasts: 3 }), PANEL({ live: true, late: 3 })], m: 'r =6 push/cable .0.5 sweat reach/cable .0.3 push/cable .0.6 shiver/cable .0.3 push/cable .0.6 idle/- ! .0.3 yell .0.3 sleep .0.3 =0 ~shrug sweat' },
      2: { things: [PANEL({ lasts: 2.6 }), PANEL({ live: true, named: true, late: 2.6 })], m: 'r =6 tinker/cable .0.8 push/cable .0.5 reach/paper .0.6 write/paper .0.4 idle/- =0 cross heart .0.8 ? scratch' }
    }
  },
  srv_patch23_2a: {
    things: ['chewed@og2:706,117,134'], m: 'r inspect .0.7 show/cable .0.5 ! .0.5 shiver/cable .0.4 scratch/- .0.6 again',
    after: {
      0: { line: null, shots: ['ug:655,112,2+0.4-9'], things: ['chewed@og2:706,117,134', thing('trap', 'ug', 668, 141), thing('rat', 'ug', 704, 140, { way: [[1.6, 704], [2.6, 676], [4.6, 676], [5.4, 720]], late: 1.6, lasts: 3.9, depth: 142 })], extras: { me: 'mueller@ug:640,132>' }, m: 'hide', me: 'r =6 crouch push/can .0.5 stand =-10 l idle/- look .0.4 *40 @552,138 hide' },
      1: { line: null, shots: ['ug:655,112,2+0.4-9'], things: ['chewed@og2:706,117,134', { ...PANEL({ live: true }) }, thing('pipes', 'ug', 662, 112, { late: 1.6, depth: 126 })], extras: { me: 'mueller@ug:640,132>' }, m: 'hide', me: 'r =6 tinker/roll .0.7 push/roll .0.4 knees tinker/roll .0.7 stand =0 idle/- cross heart .0.8 ~thumbs' },
      2: { m: 'l show/cable say:0.8 .0.8 ? nod .0.8 ! shiver' }
    }
  },
  srv_patch23_2b: {
    things: [PANEL({ swapped: true })], elster: '^-50,5 *60 home loop r sad cheer say:0.8 ~point/paper .0.4 show/paper say:0.8 shiver/paper sad .0.5 again', m: 'l ! .0.6 r look .0.4 l shiver sweat .0.6 again',
    after: {
      0: { things: [PANEL({ swapped: true, lasts: 1.6 }), PANEL({ fax: true, late: 1.6 })], m: 'l ~show say:0.5 r =6 reach/cable .0.4 push/cable .0.6 idle/- =0 l nod sad .0.6 heart', elster: 'look/paper .1.8 nod/paper .0.6 heart ~thumbs/paper say:0.5 l *32 @552,138 hide', line: { ...DESKS.elster, w: 110 } },
      1: { m: 'l ~shrug say:1 ~point .0.4 cross sweat .1.2 r =6 l look .0.3 r push/cable .0.4 idle/- =0 note', elster: '... .1.6 ~cross/paper say:0.4 l *24 @552,138 hide' },
      2: { things: [PANEL({ swapped: true, lasts: 1.4 }), PANEL({ fax: true, late: 1.4 })], line: { floor: 'og3', x: 30, y: 130, w: 100 }, extras: { a: 'clerk1@og3:30,132> sit owns' }, m: 'r =6 reach/cable .0.4 push/cable .0.5 idle/- =0 l ~thumbs .0.8 sleep sad', elster: 'look/paper .1.6 heart nod/paper .0.5 l *36 @552,138 hide', a: 'type .1.4 push .0.3 push .0.3 ? .0.4 sad yell anger .0.4 phone/phone say:0.6' }
    }
  },
  srv_patch23_2c: {
    things: [PANEL({ broken: true })], m: 'r phone/phone .0.6 =6 idle/- reach/cable .0.5 show/cable ! .0.6 anger yell .0.4 =0 sleep sad .0.5 again',
    after: {
      0: { things: [PANEL({ broken: true, lasts: 1.6 }), PANEL({ grave: true, live: true, late: 1.6 })], m: 'r =6 wash/tape .0.6 push/tape .0.4 wash/tape .0.6 push/cable .0.5 =0 idle/- clap sleep .0.8 ~shrug' },
      1: { line: { floor: 'og3', x: 30, y: 130, w: 100 }, extras: { a: 'clerk1@og3:30,132> sit owns talks' }, m: 'r phone/phone say:0.8 ~thumbs:1 idle/- cross note', a: 'call .0.8 push idle ~show say:0.6 sleep .1.6 ! .0.3 yell anger say:0.4 again' },
      2: { things: [PANEL({ broken: true, lasts: 4 }), PANEL({ live: true, late: 4 })], m: 'r =6 inspect/torch .0.5 tinker/tweezers .0.8 anger .0.3 tinker/tweezers .0.8 yell .0.3 tinker/tweezers .0.8 cheer/tweezers heart .0.4 =0 idle/- sweat' }
    }
  },
  // ---------- the stick ----------
  srv_fremder_stick: {
    things: [STICK()], m: 'r look .0.6 ? =4 inspect .0.8 ! .0.5 ~point .0.4 =0 l look .0.5 again',
    after: {
      0: { things: [STICK()], m: 'r ~cross .0.5 cross .0.6 ~shrug l *28 @552,138 hide' },
      1: { things: [STICK({ lasts: 1 })], m: 'r =8 reach .0.5 =0 show/usb .0.5 tinker/laptop .0.9 look/laptop ! .0.4 inspect/laptop .0.6 push/laptop .0.4 show/usb note ~thumbs/usb' },
      2: { things: [STICK(), thing('screen', 'ug', 656, 96, { show: 'files', depth: 126, late: 0.9 })], m: 'r =6 push .0.5 reach .0.4 look .0.6 ! .0.5 inspect sweat .1 look .0.4 =0 ... idea heart' }
    }
  },
  srv_fremder_stick_2a: {
    markus: 'l look .0.4 =-16 crouch look .0.5 stand =0 r sweat ~show say:1 ! ~point .0.4 again', m: 'l look .0.6 ? .0.5 scratch .0.5 again',
    after: {
      0: { m: 'l show/usb say:0.6 push/usb .0.4 idle/- ~shrug say:0.6 nod', markus: 'r reach/usb heart .0.6 look/usb ? .0.6 ! sad sleep/usb .1 sad shiver/usb .0.8 l *18 @552,138 hide' },
      1: { m: 'l ~cross say:0.6 ~shrug .0.8 sweat r push/usb .0.5 idle/- note', markus: 'sleep .0.4 l look .0.4 *44 @552,138 hide' },
      2: { view: { x: 600, z: 1.8 }, line: null, shots: ['eg:758,118,1.7+0.4-9'], things: [thing('ringlight', 'eg', 716, 150, { depth: 150 })], extras: { me: 'mueller@eg:722,152>', k: 'markus@eg:776,148<' }, m: 'hide', markus: 'hide', me: 'r phoneup/phone .0.6 =4 phoneup/phone .0.6 =-4 phoneup/phone .0.6 ~thumbs/phone again', k: 'l cross heart .0.8 cheer .0.6 ~thumbs .0.6 lean .0.8 again' }
    }
  },
  srv_fremder_stick_2b: {
    m: 'r look/laptop .0.8 ! .0.5 inspect/laptop .0.8 look/laptop ... .0.6 l look/laptop .0.5 r again',
    after: {
      0: { m: 'l show/usb say:0.8 ! .0.6 shiver/usb sweat .0.8 idle/usb nod/usb' },
      1: { m: 'r type/laptop .1 push/laptop .0.4 look/laptop .0.5 show/usb .0.6 idle/- wash .0.5 cross .0.6 l look ! shiver .0.5 r look shiver' },
      2: { m: 'r type/laptop .0.5 show/paper .0.5 look/paper heart .0.5 l look .0.4 r push/paper .0.5 idle/- cross note .0.8 ?' }
    }
  },
  srv_fremder_stick_2c: {
    things: [STICK(), TUNE()], m: 'r look ? .0.6 nod note .0.5 ! .0.4 =4 inspect .0.6 =0 scratch .0.5 again',
    after: {
      0: { things: [STICK(), TUNE({ lasts: 1.4 })], m: 'r =8 push/cutters .0.6 tinker/cutters .0.5 idle/- =0 reach .0.5 ~shrug ...' },
      1: { things: [STICK(), TUNE()], m: 'l ~point say:0.6 ? .0.8 ! .0.5 scratch .0.6 nod note' },
      2: { things: [STICK({ lasts: 1 }), TUNE({ lasts: 1 })], m: 'r =8 reach .0.5 =0 show/usb .0.4 tinker/laptop .0.8 look/laptop .0.4 idle/- heart cross .0.6 ~thumbs' }
    }
  },
  // ---------- document the server room, three exclamation marks ----------
  srv_doku_todo: {
    things: ['papers@og2:706,117,134'], m: 'r reach/papers .0.5 push/papers .0.3 show/paper ! .0.6 look/paper sad .0.6 scratch/- .0.5 again',
    after: {
      0: { things: [], line: null, shots: ['ug:655,112,1.8+0.4-9'], extras: { me: 'mueller@ug:612,134>' }, m: 'hide', me: 'r inspect .0.4 write/clipboard .0.5 *44 @646,134 look/clipboard .0.3 write/clipboard .0.5 @680,134 look/clipboard .0.3 write/clipboard .0.5 cheer/clipboard heart .0.6 sweat' },
      1: { things: ['papers@og2:706,117,134', thing('note', 'og2', 744, 96, { col: '#f6a8cf', depth: 136, late: 1.6 })], m: 'r write/paper .0.8 push/paper .0.4 idle/- l push/paper .0.4 idle/- r lean heart note .0.8' },
      2: { m: 'l ~point say:0.8 show/paper .0.4 push/paper .0.4 idle/- nod .0.6 ? sweat' }
    }
  },
  srv_doku_todo_2a: {
    things: [ODDBOX()], m: 'r look ? =4 inspect/clipboard .0.7 look/clipboard .0.5 ! .0.4 scratch/- .0.5 =0 again',
    after: {
      0: { things: [ODDBOX({ lasts: 1.2 }), ODDBOX({ off: true, late: 1.2 })], m: 'r =8 push .0.5 show/cable .0.5 =0 idle/- look .0.6 ... l look .0.5 r shiver' },
      1: { things: [ODDBOX(), thing('sign', 'ug', 671, 116, { text: ['LEGACY', 'LEGACY'], col: '#6b7280', depth: 126, late: 1.6 })], m: 'r write/clipboard .0.8 =8 reach/paper .0.5 idle/- =0 nod .0.4 cross note' },
      2: { things: [ODDBOX(), thing('craft', 'ug', 684, 84, { late: 1.8, depth: 127 })], m: 'r type/laptop .0.8 lean/laptop .0.4 type/laptop .0.6 ! .0.5 look/laptop heart .0.8 ? again' }
    }
  },
  srv_doku_todo_2b: {
    wichtig: '^-46,5 *40 home loop r ~point say:1 look/phone .0.6 ~point/phone say:0.5 again', m: 'l look .0.4 ! .0.4 show/paper sad .0.5 push/paper .0.2 idle/- sweat .0.5 again',
    after: {
      0: { things: ['papers@og2:704,117,134+1', 'pile@og2:718,117,135+2.4'], m: 'r *70 type .0.6 push .0.2 type .0.6 push .0.2 type .0.6 push .0.2 type .0.6 push .0.2 sleep sweat heart', wichtig: 'nod .0.6 l *34 @560,138 hide' },
      1: { m: 'l ~point say:0.6 r type .0.8 l nod .0.4 r type .0.8 lean heart', wichtig: 'nod .0.5 l *40 @560,138 hide' },
      2: { m: 'l ~show say:1 ~thumbs .0.6 sweat shiver .0.6 r sleep sad', wichtig: '? .0.8 nod heart ~thumbs say:0.4 l phone/phone *28 @560,138 hide' }
    }
  },
  srv_doku_todo_2c: {
    things: [thing('thumbshot', 'og2', 704, 99, { depth: 136 })], kevin: 'r ~show say:0.8 cheer heart .0.6 ~thumbs .0.6 ? .0.4 again', m: 'r look .0.6 l ? .0.5 r inspect .0.6 sleep .0.4 l again',
    after: {
      0: { m: 'l ~point say:0.8 show/paper .0.5 ~point/paper say:0.6 idle/- nod .0.6 ... sweat', kevin: 'look .0.8 nod .0.8 chat/phone .0.4 phone/phone say:1.2 nod/phone heart' },
      1: { things: [thing('thumbshot', 'og2', 704, 99, { depth: 136, lasts: 1.6 })], m: 'r tinker/computermouse .0.6 push/computermouse .0.4 idle/- lean note .0.6 cross', kevin: 'cheer heart .0.6 clap .0.6 ~thumbs l *30 @560,138 hide' },
      2: { things: [thing('thumbshot', 'og2', 704, 99, { depth: 136, lasts: 2.6 })], m: 'l ~thumbs say:0.6 nod .1.4 r l look .0.3 r type .0.8 write/paper .0.6 type/- .0.6 sweat', kevin: '! cheer heart .0.6 ~thumbs .0.4 l *40 =-30 cheer .0.3 @560,138 hide' }
    }
  },
  // ---------- two minutes, forty seconds, and all of it green ----------
  srv_falle_update: {
    things: [thing('loadbar', 'ug', 660, 92, { secs: 9, to: 0.1, depth: 125 })], m: 'r look .0.6 inspect/laptop .0.6 look/laptop ? .0.5 nod/laptop .0.5 again',
    after: {
      0: { things: [thing('loadbar', 'ug', 660, 92, { secs: 2.4, to: 0.67, hangs: true, depth: 125 }), thing('dead', 'ug', 626, 0, { depth: 124, late: 2.8 }), thing('ringing', 'ug', 644, 70, { late: 3.2, depth: 130 })], m: 'r push/laptop .0.4 cross/- note .1.2 ! .0.4 look/laptop sweat .0.5 type/laptop .0.4 phone/phone shiver .0.5 push/phone .0.2 phone/phone sweat .0.5 again' },
      1: { things: [thing('beat', 'ug', 660, 86, { w: 14, h: 10, col: '#f2a23a', hz: 1, depth: 125, late: 1 })], m: 'r push/laptop .0.5 idle/- ~shrug .0.4 cross note .0.6 l look sweat' },
      2: { things: [], m: 'r type/laptop .0.7 write/clipboard .0.7 phone/phone say:0.5 nod .0.3 phone/phone say:0.5 nod .0.3 idle/- zzz sleep .0.5 ~thumbs' }
    }
  },
  srv_falle_tape: {
    view: { x: 650, z: 1.9, y: 99 }, things: [DRIP_PIPE(), thing('drip', 'ug', DRIP_AT.x, 116, { top: DRIP_AT.top, every: 1.4, depth: 126 })], m: 'r look .0.5 cheer ? .0.4 idle look .0.5 ! reach .0.5 scratch .0.6 again',
    after: {
      0: { things: [DRIP_PIPE(), thing('drip', 'ug', DRIP_AT.x, DRIP_BUCKET.y - 13, { top: DRIP_AT.top, every: 1.4, depth: 140 }), thing('bucket', 'ug', DRIP_BUCKET.x, DRIP_BUCKET.y, { late: 0.8 }), thing('note', 'ug', DRIP_NOTE.x, DRIP_NOTE.y, { col: '#f2e27a', depth: 125, late: 2 })], m: 'r =6 crouch push .0.5 stand write/paper .0.6 reach/paper .0.5 =0 idle/- cross .0.5 ... ~shrug' },
      1: { things: [DRIP_PIPE(), thing('drip', 'ug', DRIP_AT.x, 116, { top: DRIP_AT.top, every: 1.4, depth: 126 })], m: 'r write/paper .0.7 phone/phone say:0.8 ? .0.5 ~cross:1 idle/- look sad .0.6 scratch' },
      2: { things: [CLIMB, DRIP_PIPE({ lasts: 1.4 }), DRIP_PIPE({ wound: true, late: 1.4, lasts: 2.2 }), DRIP_PIPE({ late: 3.6 }), thing('drip', 'ug', DRIP_AT.x, 116, { top: DRIP_AT.top, every: 1.4, depth: 126, lasts: 1.4 }), thing('fanrack', 'ug', 657, 88, { depth: 99, lasts: 4 }), thing('fanrack', 'ug', 657, 88, { hot: true, depth: 99, late: 4 }), thing('jet', 'ug', 659, 72, { to: 666, fall: 26, depth: 126, late: 3.6 }), thing('zap', 'ug', 668, 98, { late: 4, depth: 130 }), thing('smoulder', 'ug', 668, 90, { much: 0.3, late: 4.4 })], m: 'r *90 idle/tape >10,0 >10,-30 cheer/tape .0.5 push/tape .0.5 cheer/tape .0.3 idle/- *50 >10,0 <8,0 r cross/- note .0.8 ! .0.3 shiver reach sweat .0.5 sad' }
    }
  },
  srv_falle_gruen: {
    things: [roomLight('93,255,138', 0.1, { steady: true }), thing('sparkle', 'ug', 580, 82, { w: 130, h: 36, depth: 126 })], m: 'r look .0.6 heart .0.5 lean .0.6 ? .0.4 inspect .0.6 l look .0.4 again',
    after: {
      0: { things: [roomLight('93,255,138', 0.1, { steady: true, lasts: 2 }), RED(600, { late: 2 }), RED(660, { late: 2.3 })], m: 'r type/laptop .0.9 push/laptop .0.4 look/laptop .0.5 ! .0.5 sweat type/laptop .0.8 again' },
      1: { things: [...alarmAt(620).map(th => ({ ...th, late: 0.9 }))], line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { s: 'manager@og3:638,132> sit rings' }, s: 'look .0.8 ! yell .0.4 reach sweat .0.4 call say:0.8 shiver .0.5 call again', m: 'r push/laptop .0.4 ~thumbs/laptop .0.6 phone/phone ! .0.5 ~cross:1 say:0.8 sweat phone/phone say:0.8 shiver' },
      2: { things: [roomLight('93,255,138', 0.1, { steady: true, lasts: 4 }), thing('sparkle', 'ug', 580, 82, { w: 130, h: 36, depth: 126, lasts: 3.4 }), RED(600, { late: 4 }), RED(660, { late: 4 })], m: 'r lean heart .0.8 drink/mug note .0.8 idle/mug zzz .0.8 drink/mug .0.6 look/mug ! .0.6 sad shiver/mug .0.8 look/mug sweat' }
    }
  },
  // ---------- the note under the keyboard ----------
  srv_praktikant_zettel: {
    things: [SPAREDESK(), thing('note', 'ug', 676, 115, { col: '#f4f4ef', depth: 140, lasts: 1 })], m: 'r reach .0.9 show/paper ? .0.6 loop look/paper ! .0.8 show/paper .0.6 look/paper ... .0.8 l look/paper .0.5 r again',
    after: {
      0: { things: [SPAREDESK(), thing('note', 'ug', 676, 115, { col: '#f4f4ef', depth: 140 }), thing('ringing', 'ug', 643, 107, { late: 2.6, lasts: 1.6, side: 1, depth: 141 })], m: 'r type .0.8 push .0.4 cross note .0.8 =-8 show/phone ! .1.4 phone/phone ~yell:1 sweat .0.6 sad' },
      1: { things: [SPAREDESK(), thing('note', 'ug', 676, 115, { col: '#f4f4ef', depth: 140, late: 0.3 })], m: 'r push/paper .0.3 phoneup/phone .1.2 look/phone heart .0.8 push/phone .0.3 idle/- l look .0.5 ~shrug' },
      2: { things: [SPAREDESK()], m: 'r reach/paper .0.5 l look/paper .0.4 push/paper .0.4 idle/- wash .0.4 nod note' }
    }
  },
  srv_praktikant_zettel_2a: {
    things: [SPAREDESK({ at: 586 })], student: 'l reach .0.5 look ? .0.4 reach .0.5 look ? .0.4 scratch .0.6 r ~shrug say:0.6 l again', m: 'l look .0.6 ! .0.4 sweat .0.7 again',
    after: {
      0: { m: 'l ~point say:0.8 ~show say:0.6 type/laptop .0.8 ~thumbs/laptop heart', student: 'r look .0.8 nod .0.8 ! .0.4 reach/paper .0.4 heart nod/paper l type/- .0.8 cheer' },
      1: { view: { x: 592, z: 1.8 }, people: { elster: 'ug:500,138>' }, elster: '*42 @524,138 look ... .0.8 write/clipboard .1.6 look/clipboard .0.5 write/clipboard .1.6 look/clipboard', m: 'l ~point say:0.6 nod .0.6 look ! .0.4 shiver sweat .0.6 look', student: 'r nod .0.5 ~thumbs say:0.4 l type .0.8' },
      2: { m: 'r look/phone .0.8 note look/phone .0.8 l look .0.2 r look/phone .0.6 sweat', student: 'l reach .0.4 look ? .0.3 reach .0.4 sad sleep .0.5 l *26 @552,138 hide' }
    }
  },
  srv_praktikant_zettel_2b: {
    m: 'r chat/phone .0.6 look/phone ? .0.4 ! shiver/phone .0.6 sweat look .0.5 again',
    after: {
      0: { m: 'r type .0.6 push .0.3 write/paper .0.5 type/- .0.6 push .0.3 write/paper .0.5 type/- .0.6 push .0.3 sleep sad heart' },
      1: { m: 'r chat/phone .0.5 push/phone .0.2 chat/phone .0.5 push/phone .0.2 chat/phone .0.5 push/phone .0.2 chat/phone .0.5 push/phone .0.2 idle/- sleep .0.5 wash' },
      2: { m: 'r push/phone .0.4 ~shrug/phone cross/- .0.6 ! .0.4 look/phone sweat .0.6 push/phone .0.3 idle/-' }
    }
  },
  srv_schacht_3: {
    things: [thing('blinklamp', 'ug', 664, 93, { depth: 125 }), thing('blinklamp', 'ug', 664, 101, { depth: 125 })], kevin: 'r look/clipboard .0.6 ~point/clipboard say:0.8 look ? .0.6 ~show/clipboard say:0.6 again', m: 'l look .0.5 r shiver .0.5 ! .0.4 l scratch .0.5 again',
    after: {
      0: { line: { ...CHAIR, w: 130 }, people: { wichtig: 'og5:748,126< sit' }, extras: { me: 'mueller@og5:700,132>' }, shots: ['og5:726,108,1.9+0.4-9'], m: 'hide', kevin: 'scratch/clipboard', me: 'r ~show say:0.8 shiver .0.4 ~point say:0.8 cheer .0.4 l *26 @640,134 hide', wichtig: 'look .0.8 ? .0.6 ... .0.6 nod .0.6 ~thumbs .0.8 call say:0.8' },
      1: { m: 'l sleep .1 look ~point say:0.6 ~thumbs .0.6 sweat sleep .0.6', kevin: 'look/clipboard .1 write/clipboard .0.5 nod/clipboard ~thumbs/clipboard:0.6 .0.6 l *32 @552,138 hide' },
      2: { dark: 0.4, m: 'l ... .0.4 ~point say:0.8 cross .0.8 ! cheer heart .0.4 ~show say:0.8 ~cross say:0.5 again', kevin: 'r ... .1.6 ! .0.3 cheer/clipboard say:0.8 heart .0.4 ~show/clipboard say:0.8 cheer/clipboard .0.4 again' },
      3: { m: 'l ... .0.3 cross say:0.8 .0.8 r ! sweat .0.4 note', kevin: 'r ? .0.8 nod/clipboard .0.5 write/clipboard .0.8 ! .0.3 cheer/clipboard .0.4 l *30 @552,138 hide' }
    }
  },
  srv_kevin_eigenbau: {
    things: [GAMINGPC()], kevin: 'r heart ~show say:0.8 cheer .0.4 ~thumbs .0.6 again', m: 'r look .0.5 ? =4 inspect .0.5 =0 l look ... .0.5 again',
    after: {
      0: { things: [GAMINGPC()], m: 'r look .0.5 ~shrug l *30 @552,138 hide', kevin: '! cheer heart .0.5 r =6 wash .0.5 phoneup/phone .0.6 heart' },
      1: { things: [GAMINGPC({ lasts: 1.4 })], m: 'r =8 push/cable .0.5 reach .0.5 =0 carry/pc .0.4 l *28 @552,138 hide', kevin: '! .0.6 yell say:0.6 ~cross .0.5 sad nod .0.5 l *30 @552,139 hide' },
      2: { things: [GAMINGPC()], m: 'r =8 reach/cable .0.4 push/cable .0.5 type/laptop .0.7 write/clipboard .0.6 =0 idle/- ~thumbs', kevin: 'look .1 ? .0.6 nod .0.6 ~thumbs' },
      3: { things: [GAMINGPC(), thing('coinrain', 'ug', 672, 112, { late: 1.4, depth: 142 })], m: 'r type/laptop .0.8 look/laptop ! .0.5 l yell anger say:0.6 ~point/laptop .0.4 cross/-', kevin: 'look .1.4 ? ~shrug say:0.6 shiver sad .0.8' }
    }
  },
  srv_egon_foehn: {
    things: [SWITCHES(), 'screwjar@ug:676,141,141', NOTE_EGON()], egon: 'r cross heart .0.6 ~show say:0.6 ~thumbs .0.5 again', m: 'r look .0.6 =4 inspect .0.6 ? =0 l scratch .0.5 again',
    after: {
      0: { view: { x: 700, z: 1.7 }, things: [SWITCHES({ lasts: 1.4 }), SWITCHES({ fresh: true, late: 1.4 }), 'screwjar@ug:676,141,141', NOTE_EGON({ lasts: 1.4 }), thing('switches', 'ug', 779, 104, { n: 1, off: true, depth: 125, late: 4.6 }), thing('sign', 'ug', 791, 121, { text: ['GEWARTET', 'SERVICED'], col: '#b5763a', depth: 126, late: 5 })], m: 'r =6 tinker/driver .0.6 show/router .0.6 *56 carry/router @764,130 push/router .0.4 idle/- .0.4 nod heart', egon: 'look .1.6 nod .0.6 heart .0.6 ~thumbs' },
      1: { things: [SWITCHES(), 'screwjar@ug:676,141,141-0.5', NOTE_EGON()], m: 'r =6 crouch reach .0.5 stand tinker/driver .0.6 push/driver .0.2 tinker/driver .0.6 =0 show/screwjar ... .0.8 look/screwjar .0.7 l idle/screwjar *26 @552,138 hide', egon: 'look .0.8 cross .0.8 nod say:0.4' },
      2: { things: [SWITCHES({ open: true }), 'screwjar@ug:676,141,141', NOTE_EGON()], m: 'r =6 phoneup/phone .0.5 =10 phoneup/phone .0.5 =2 phoneup/phone .0.5 =0 write/clipboard .0.8 cross/-', egon: 'look ? .0.8 ~cross say:0.6 ~shrug .0.4 l *28 @552,138 hide' }
    }
  },
  srv_dat_archiv: {
    things: [CASSETTES()], m: 'r look .0.6 reach .0.4 look/cassette ? .0.5 push/cassette .0.3 crouch look .0.5 ! .0.4 stand idle/- scratch .0.5 again',
    after: {
      0: { things: [CASSETTES({ lasts: 1.4 }), 'bin@ug:846,141,141'], m: 'r reach .0.3 carry/box .0.4 push/box .0.5 idle/- wash .0.5 ~thumbs l *28 @700,136 hide' },
      1: { things: [CASSETTES(), thing('tapedrive', 'ug', 858, 118, { depth: 127 })], m: 'r crouch reach/cassette .0.4 stand =20 push/cassette .0.3 anger idle push/cassette .0.3 anger idle push/cassette .0.5 ! cheer/- heart .0.6 sleep sad' },
      2: { things: [CASSETTES(), 'paper@ug:832,117,111+3.6'], m: 'r look/cassette .0.4 write/clipboard .0.5 look/cassette .0.4 write/clipboard .0.5 show/paper .0.4 reach/paper .0.4 idle/- cross heart' },
      3: { things: [CASSETTES()], m: 'r crouch reach/cassette .0.5 stand show/cassette .0.5 nod/cassette .0.4 l *28 @700,136 hide' }
    }
  },
  // ---------- ketchup ----------
  srv_wlp_1: {
    things: [COOLER({ hot: true }), REORDER, CASE], m: 'r =4 show/tube ! push/tube .0.4 push/tube .0.4 look/tube sad .0.5 =0 idle/- reach .0.4 again',
    after: {
      0: { things: [COOLER({ hot: true, lasts: 2 }), COOLER({ red: true, late: 2 }), REORDER, CASE], m: 'r show/ketchup .0.5 =6 push/ketchup .0.8 tinker/driver .0.8 =0 look/- .0.5 heart wash .0.5 sleep ?' },
      1: { things: [COOLER({ slow: true }), REORDER, CASE], m: 'r phone/phone say:0.8 type/laptop .0.6 push/laptop .0.3 idle/- cross ... .0.8 sweat' },
      2: { things: [COOLER(), REORDER, CASE], m: 'r =6 tinker/driver .0.8 push/driver .0.3 tinker/driver .0.6 lean/- .0.8 shiver .0.3 l =30 =8 ~thumbs sweat' }
    }
  },
  srv_wlp_2: {
    things: [COOLER({ crust: true }), thing('smoulder', 'ug', 668, 98, { much: 0.5 }), thing('stink', 'ug', 660, 116, { w: 24, depth: 127 }), thing('stink', 'ug', 606, 128, { w: 16, depth: 127 })], m: 'r look ? .0.5 =4 inspect shiver .0.5 ~cross .0.4 =0 sad .0.5 again',
    after: {
      0: { things: [COOLER({ crust: true, lasts: 2.4 }), COOLER({ red: true, late: 2.4 }), thing('crumbs', 'ug', 660, 141, { w: 22, late: 1 })], m: 'r =6 tinker/driver .0.6 scratch .0.6 wash/towel .0.6 push/ketchup .0.5 tinker/ladle .0.6 =0 idle/- ~thumbs note' },
      1: { things: [COOLER({ crust: true }), thing('smoulder', 'ug', 668, 98, { much: 0.5 }), 'freshtree@ug:664,112,127+0.8', thing('stink', 'ug', 672, 116, { w: 16, depth: 127 })], m: 'r =8 reach .0.6 =0 idle .0.4 inspect ? .0.5 shiver ~shrug l *28 @552,138 hide' },
      2: { shake: 0.3, things: [COOLER({ crust: true, fast: true }), thing('wind', 'ug', 612, 148, { w: 58, dir: -1, depth: 700 })], m: 'r =6 push .0.5 =-4 yell .0.4 reach shiver .0.5 l *44 @552,138 hide' }
    }
  },
  srv_wlp_3: {
    things: [COOLER({ bleeds: true, replaces: 'srv_wlp_ketchup', lasts: 2 }), COOLER({ bleeds: true, off: true, replaces: 'srv_wlp_ketchup', late: 2 }), ...alarmAt(620).map(th => ({ ...th, lasts: 2 })), thing('dead', 'ug', 656, 0, { depth: 124, late: 2 })], m: 'r ! reach .0.5 look .0.6 shiver .0.4 sleep sad .0.6 again',
    after: {
      0: { things: [COOLER({ bleeds: true, off: true, replaces: 'srv_wlp_ketchup', lasts: 4.2 }), COOLER({ late: 4.2 }), thing('dead', 'ug', 656, 0, { depth: 124, lasts: 4.2 })], m: 'l *70 @560,136 hide .1.2 back show/tube *60 @640,132 r =6 push/tube .0.6 tinker/driver .0.8 =0 idle/- look ... heart' },
      1: { things: [COOLER({ bleeds: true, off: true, replaces: 'srv_wlp_ketchup', lasts: 3.8 }), COOLER({ red: true, off: true, replaces: 'srv_wlp_ketchup', late: 3.8 }), thing('dead', 'ug', 656, 0, { depth: 124 })], people: { kevin: 'ug:560,138>' }, kevin: '*60 show/roll @654,137 r loop reach/roll .0.5 wash/roll .0.8 push/roll .0.4 wash/roll .0.8 reach/roll .0.4 look/roll .0.5 again', m: 'l ~point say:0.5 *40 @608,134 r cross .0.8 ? .0.8 ... shiver .0.8 look sweat' },
      2: { m: 'r phoneup/phone .0.5 type/laptop .0.8 look/laptop ... .0.5 type/laptop .0.6 push/laptop .0.3 sweat look/laptop ! .0.5 sad' }
    }
  },
  srv_wlp_4: {
    things: ['parcel@ug:660,141,141', COOLER({ slow: true })], m: 'r =2 crouch reach .0.5 show/tube heart .0.5 look/tube .0.4 show/paper ? .0.5 stand =0 idle/- again',
    after: {
      0: { things: ['parcel@ug:660,141,141', COOLER({ slow: true, lasts: 3 }), COOLER({ cool: true, late: 3 })], m: 'r =6 tinker/driver .0.6 wash/towel .0.5 push/tube .0.5 tinker/driver .0.6 =0 idle/- push/foil .0.3 push/foil .0.3 idle/- lean heart .0.8' },
      1: { things: ['parcel@ug:660,141,141', COOLER({ slow: true, lasts: 4 }), COOLER({ cool: true, late: 4 })], m: 'r inspect/paper .0.5 money write/paper .0.5 push/folder .0.5 =6 tinker/driver .0.6 push/tube .0.5 tinker/driver .0.5 =0 idle/- note' },
      2: { things: ['parcel@ug:660,141,141-3.4', COOLER({ slow: true, lasts: 2.4 }), COOLER({ cool: true, late: 2.4 }), thing('sign', 'ug', 692, 104, { text: ['IST DA.', 'IT IS HERE.'], col: '#2f7a45', depth: 125, late: 4.2 })], m: 'r =6 tinker/driver .0.6 push/tube .0.5 tinker/driver .0.5 show/tube .0.4 push/tube .0.4 =24 reach/paper .0.5 =6 idle/- ~thumbs' }
    }
  },
  // ---------- four minutes ahead ----------
  srv_ntp_1: {
    things: [thing('wallhand', 'og2', 704, 99, { depth: 136, ahead: 4, late: 0.9 })], m: 'r look ? .0.5 look/watch .0.5 inspect/- ! .0.5 scratch .0.5 again',
    after: {
      0: { things: [thing('wallhand', 'og2', 704, 99, { depth: 136, ahead: 4, lasts: 0.8 }), thing('wallhand', 'og2', 704, 99, { depth: 136, back: 4, late: 2, lasts: 4 })], m: 'r type .0.8 push .0.4 look .0.8 type .0.6 nod cross heart' },
      1: { things: [thing('wallhand', 'og2', 704, 99, { depth: 136, back: 4 })], m: 'r tinker/computermouse .0.8 push/computermouse .0.3 idle/- lean note .0.8 wash' },
      2: { m: 'r ~shrug lean .0.6 drink/mug note .0.6 look/watch .0.5 ? idle/- ~shrug' }
    }
  },
  srv_ntp_2: {
    things: [thing('wallhand', 'og2', 704, 99, { depth: 136, ahead: 12 })], line: { ...DESKS.elster, w: 110 }, people: { elster: 'og1:664,132> sit' }, elster: 'inspect/papers .0.6 write/papers .0.4 look/papers ... .0.5 ~point/papers .0.4 again', m: 'r look ! .0.5 look/watch sweat .0.5 sleep/- sad .0.5 again',
    after: {
      0: { things: [thing('wallhand', 'og2', 704, 99, { depth: 136, back: 12, lasts: 4 })], m: 'r type .0.7 push .0.3 type .0.7 push .0.3 look .0.5 ! heart .0.4 cheer sleep heart', elster: 'look .1.2 look/papers .0.6 nod/papers heart .0.4 type/- .0.5' },
      1: { things: [thing('wallhand', 'og2', 704, 99, { depth: 136, back: 12 })], m: 'r tinker/computermouse .0.8 push/computermouse .0.3 idle/- cross note .0.8 l look sweat', elster: 'look/papers .0.6 push/papers .0.2 look/paper .0.6 push/paper .0.2 look/papers ? .0.5 anger write/papers again' },
      2: { things: [thing('wallhand', 'og2', 704, 99, { depth: 136, ahead: 12, lasts: 0.8 })], m: 'r type .0.6 push .0.4 lean .0.8 look ! .0.4 shiver .0.5 type sweat .0.8 nod', elster: 'look ! .0.4 heart write/papers .0.7 push/papers .0.3 write/papers .0.7 nod/papers .0.4 push/papers' }
    }
  },
  // ---------- Egon's cable ----------
  srv_egon_kabel_1: {
    things: ['box@ug:668,141,141', PANEL({ broken: true })], egon: '^-44,5 *34 look/oldcable @606,138 loop r show/oldcable heart .0.8 say:0.8 look/oldcable .0.7 again', m: 'r show/cable anger .0.5 shiver/cable .0.5 push/cable .0.3 idle/- =12 crouch wash .0.6 push .0.4 stand =0 l ? .0.8 look .0.6 again',
    after: {
      0: { things: ['box@ug:668,141,141', PANEL({ broken: true, lasts: 2 }), PANEL({ live: true, egon: true, late: 2 })], m: 'stand l reach/- .0.5 look/oldcable .0.4 r =6 push/oldcable .0.6 =0 idle/- heart l ~thumbs .0.5 nod sweat', egon: 'r push/oldcable .0.6 idle/- cross .0.8 ~point say:0.6 cross ...' },
      1: { things: ['box@ug:668,141,141', PANEL({ broken: true, lasts: 4 }), PANEL({ live: true, late: 4 })], m: 'stand idle/- l ~cross say:0.5 r tinker/cutters .0.5 anger tinker/cutters .0.5 sweat tinker/cutters .0.5 =6 push/cable .0.5 =0 idle/- wash sad .0.4 ~thumbs', egon: 'r look/oldcable .0.6 ... .1 show/oldcable .0.6 l *26 carry/oldcable @552,138 hide' },
      2: { m: 'stand idle/- l ~point say:0.6 ? .1.2 reach .0.4 look/oldcable .0.5 nod/oldcable .0.4 look/oldcable sweat', egon: 'r show/oldcable .0.5 say:0.8 nod/oldcable .0.3 push/oldcable .0.4 idle/- cross .0.5 ~point say:0.4' }
    }
  },
  srv_egon_kabel_2: {
    things: [PANEL({ live: true, egon: true })], egon: 'r cross .0.8 look .0.6 nod .0.5 cross .0.8 say:0.4 again', m: 'l look .0.5 r look .0.4 l sweat scratch .0.6 again',
    after: {
      0: { things: [PANEL({ live: true, egon: true, lasts: 0.8 }), PANEL({ late: 0.8, lasts: 0.8 }), PANEL({ live: true, late: 1.6 })], m: 'r =6 reach/- .0.8 push/cable .0.7 idle/- =0 l show/oldcable .0.6 push/oldcable .0.4 idle/- nod heart', egon: 'r cross .2.6 reach .0.3 tinker/oldcable .1 =-8 show/oldcable say:0.7 l *26 carry/oldcable @552,138 hide' },
      1: { m: 'l ~point .0.4 ~cross say:0.6 cross .0.8 sweat shiver', egon: '... .0.8 nod .0.8 nod ... .0.5 l *18 @552,138 hide' },
      2: { m: 'l ~shrug say:0.5 r look .0.5 ... .0.5 l look sweat .0.5 r look sad', egon: '? .0.6 r look .0.8 ~point say:0.4 cross anger' }
    }
  },
  // ---------- the marten ----------
  srv_marder_1: {
    view: UP, things: [VENT(), thing('claws', 'ug', 654, 53, { w: 26, depth: 126 })], m: 'r look .0.4 cheer ? .0.4 idle look .0.5 ! shiver .0.4 l look .0.3 r again',
    after: {
      0: { things: [VENT({ lasts: 1.4 }), VENT({ open: true, late: 1.4, lasts: 2.4 }), VENT({ late: 3.8 }), CLIMB_UP, thing('dust', 'ug', 660, 50, { late: 1.4, lasts: 2.4 })], m: 'r *90 idle/driver >12,0 >12,-48 cheer/driver .0.7 wash/- sweat .0.5 reach/torch .0.9 ? .0.3 cheer/driver .0.7 idle/- *64 >12,0 <8,0 r shiver ...' },
      1: { line: { floor: 'eg', x: 800, y: 138, w: 110 }, extras: { b: 'blaschke@eg:800,140> talks' }, m: 'r phone/phone say:0.6 show/phone .0.4 cheer/phone .0.6 phone/phone ? .0.5 nod idle/-', b: 'phone/phone .0.8 ... .0.6 ~point/phone say:0.8 heart nod/phone ~thumbs/phone' },
      2: { m: 'r +headphones .0.4 note nod .0.6 type/laptop .0.8 nod/laptop note .0.6 again' },
      3: { shake: 0.7, things: [VENT({ lasts: 1 }), VENT({ dented: true, late: 1 }), CLIMB_UP, 'hammer0@ug:614,140,141+3.95'], m: 'r *90 idle/hammer >12,0 >12,-48 .0.2 cheer/hammer .0.5 idle/hammer ... .0.8 *64 >12,2 >-4,2 l crouch push/hammer .0.6 stand idle/- r cross nod' }
    }
  },
  srv_marder_2: {
    view: UP, things: [VENT(), PILE(), STRAW()], m: 'r look .0.4 =4 inspect ? .0.6 cheer .0.4 idle =0 scratch .0.5 again',
    after: {
      0: { things: [CLIMB_UP, VENT({ card: true, late: 1.3 }), VENT({ lasts: 1.3 }), PILE({ lasts: 3.5 }), STRAW({ lasts: 1.3 }), thing('mummy', 'ug', 655, 60, { grows: 1.2, foil: true, depth: 79, late: 3.4 })], m: 'r *90 idle/box >12,0 >12,-48 cheer/box .0.6 cheer/- .0.5 idle *64 >12,0 <10,0 r cheer/foil .0.6 push/foil .0.8 idle/- cheer ! .0.6 shiver .0.6 ...' },
      1: { things: [VENT(), PILE({ lasts: 0.8 }), thing('cloud', 'ug', 668, 80, { r: 12, cols: ['#cfc0a0', '#b5a380', '#e0d4b8'], depth: 700, late: 0.5, lasts: 1 }), PILE({ big: true, clip: true, late: 3.4 }), STRAW({ late: 1.6 })], m: 'r =4 yell .0.6 idle wash .0.4 l =-20 cross .1 =0 r ! .0.5 show/clip ? .0.6' },
      2: { things: [VENT(), PILE({ lasts: 4 }), PILE({ big: true, late: 4 }), 'cookie1@ug:679,67,127+0.6-3.4', STRAW()], m: 'r =6 show/cookie .0.4 push/cookie .0.4 idle/- heart l =-16 look .1.2 =0 r look ! .0.5 heart nod' }
    }
  },
  srv_marder_3: {
    view: { x: 712, z: 1.7, y: 98 }, things: [NEST()], m: 'l look ? .0.5 r =6 inspect .0.7 ! .0.4 shiver sleep .0.4 =0 ~cross .0.4 again',
    after: {
      0: { things: [NEST({ depth: 98, lasts: 3.4 }), NEST({ depth: 98, spins: true, late: 3.4 }), thing('rungs', 'ug', 732, 141, { depth: 100 }), thing('rubbish', 'ug', 752, 141, { w: 26, high: 12, depth: 128, late: 1.2 })], m: 'r *90 idle/driver >-4,0 >-4,-24 r cheer/driver .0.4 reach/straw .0.5 push/straw .0.4 reach/straw .0.5 push/straw .0.4 reach/pen .0.4 idle/pen *50 >-4,2 <20,2 r show/pen ? .0.6 look/pen ! .0.5' },
      1: { line: { floor: 'eg', x: 800, y: 138, w: 110 }, extras: { b: 'blaschke@eg:800,140> talks' }, things: [NEST()], m: 'l phone/phone say:0.6 ~point:1 .0.8 sad idle/- sleep nod', b: 'phone/phone .0.6 nod/phone .0.3 ~point/phone say:0.8 money .0.5 ~thumbs/phone:0.6 .0.6 r *30 @980,140 hide' },
      2: { things: [NEST(), thing('stink', 'ug', 730, 90, { w: 70 }), thing('wind', 'ug', 716, 110, { w: 60, dir: -1 })], m: 'l push .0.5 idle sleep .0.5 ~thumbs sweat .0.4 ~shrug *28 @640,138 hide' }
    }
  },
  srv_marder_4: {
    view: UP, things: [VENT(), thing('trap', 'ug', 578, 142, { cage: true, depth: 142 })], blaschke: 'r cheer .0.3 idle look .0.6 ~point say:0.6 show/zwieback .0.5 idle/- nod .0.4 again', m: 'l look ? .0.5 cheer .0.4 idle nod .0.5 again',
    after: {
      0: { things: [thing('trap', 'ug', 578, 142, { cage: true, depth: 142, lasts: 0.4 }), CLIMB_UP, VENT({ lasts: 1.6 }), VENT({ open: true, late: 1.6, lasts: 0.8 }), VENT({ open: true, trap: 'in', late: 2.4, lasts: 1 }), VENT({ trap: true, late: 3.4 })], m: '^-32,2 r look .1 cross .1 nod heart .1.6 ! look', blaschke: 'r crouch push/cagetrap .0.4 stand idle/cagetrap *72 >29,0 >29,-48 push/cagetrap .0.4 reach/cagetrap .0.5 cheer/zwieback .0.7 cheer/driver .0.6 idle/- reach .0.2 idle .0.2 reach .0.2 idle ... .0.7 *50 >29,0 >44,2 l ~point say:0.6' },
      1: { m: 'l ? ~point say:0.4 .0.8 ! .0.4 scratch sweat sad', blaschke: 'r ~show say:0.6 ~shrug say:0.6 cross nod' },
      2: { m: 'l look .0.5 write/paper .0.6 look/paper .0.4 nod/paper .0.4 write/paper .0.6 ~thumbs/paper', blaschke: 'r show/zwieback say:0.6 ~point/zwieback .0.4 push/zwieback .0.3 cheer/- say:0.5 ~show say:0.5 note ~thumbs' }
    }
  },
  // ---------- the job at 61 per cent ----------
  srv_nachtjob_1: {
    things: [thing('loadbar', 'ug', 660, 92, { from: 0.61, secs: 1, to: 0.61, depth: 125 })], m: 'l look .0.4 r inspect .0.6 type/laptop .0.5 look/laptop ... .0.6 sweat again',
    after: {
      0: { things: [thing('loadbar', 'ug', 660, 92, { secs: 60, depth: 125 })], m: 'r push/laptop .0.4 type/laptop .0.8 l *20 =-20 look/phone .0.6 =0 r inspect/- .0.5 nod .0.3 again' },
      1: { things: [thing('loadbar', 'ug', 660, 92, { secs: 6, depth: 125 })], m: 'r drink/can .0.6 look/can .0.4 shiver/can .0.3 drink/can .0.5 shiver/can .0.3 look/can ! .0.5 shiver/can .0.4 again' },
      2: { things: [thing('loadbar', 'ug', 660, 92, { from: 0.61, secs: 1, to: 0.61, depth: 125, lasts: 1 })], m: 'r push/laptop .0.6 idle/- wash .0.4 ~shrug .0.5 ... sad l *28 @552,138 hide' }
    }
  },
  srv_nachtjob_2: {
    gabi: 'r sad ~show say:0.8 ? .0.6 shiver .0.4 ~point say:0.5 sad .0.5 again', m: 'l look .0.5 ! .0.5 sweat sleep .0.4 sad .0.5 again',
    after: {
      0: { m: 'l ~cross say:0.6 sad sleep .0.8 look sad .0.8 sweat', gabi: 'look ... .1.2 sad say:0.5 sleep sad .0.6 l *20 @560,138 hide' },
      1: { things: ['chocolate@og2:704,117,134+3.8'], m: 'r type sweat .0.7 look .0.4 type .0.7 push .0.3 ! l ~thumbs .0.6 r heart', gabi: 'shiver .1.6 ! cheer heart .0.5 clap .0.4 =4 push/chocolate .0.4 =0 idle/- ~thumbs' },
      2: { m: 'l ~shrug .0.3 show/usb say:0.5 push/usb .0.4 idle/- note ... sad', gabi: '? .0.8 reach/usb .0.4 cheer/usb heart .0.6 l *44 @560,138 hide' }
    }
  },
  // ---------- pinstripe, in felt ----------
  srv_puppe_1: {
    things: [thing('opencase', 'og1', 686, 141, { depth: 141 })], m: 'r =22 kneel tinker/ram .0.6 look ! .0.5 inspect ? .0.6 shiver .0.4 again',
    after: {
      0: { things: [thing('opencase', 'og1', 686, 141, { empty: true, depth: 141, late: 1 }), thing('opencase', 'og1', 686, 141, { depth: 141, lasts: 1 })], m: 'r =22 kneel push/cutters .0.9 show/dollsuit .1 look/dollsuit heart .1.4 l look/dollsuit .0.4 push/dollsuit .0.4 idle/- note' },
      1: { m: 'r =22 kneel tinker/ram .0.7 push/ram .0.4 tinker/driver .0.6 nod/- .0.5 stand ~thumbs' },
      2: { m: 'r =22 crouch phoneup/phone .0.5 phoneup/phone .0.5 phoneup/phone .0.5 look/phone heart .0.6 l look .0.4 push/phone .0.3 idle/- note' },
      3: { m: 'r =22 stand write/clipboard .0.7 look .0.3 write/clipboard .0.5 ... phone/phone ? .0.5 ~shrug:1 sweat idle/-' }
    }
  },
  srv_puppe_2: {
    wichtig: 'r sleep sad .0.4 shiver .0.4 ~show say:0.8 ? .0.4 reach sad .0.5 again', m: 'l look ? .0.7 ! .0.5 shiver sweat .0.6 r look/dollsuit .0.8 push/dollsuit .0.3 idle/- l look ... .0.9 again',
    after: {
      0: { m: 'idle/- l ~cross say:0.8 .1.4 r look/dollsuit ! .0.9 push/dollsuit sweat .0.4 idle/- l look', wichtig: 'r ... .0.8 ~cross say:0.4 sleep sad .0.4 l *18 @560,138 hide' },
      1: { things: ['paper@og2:704,117,134'], m: 'idle/- l ~point say:0.4 r stand =4 tinker/multimeter .0.7 look/multimeter .0.3 =12 tinker/multimeter .0.7 =0 l show/paper .0.4 push/paper .0.3 idle/- sweat', wichtig: 'look .1.8 inspect/paper .0.8 nod/paper .0.4 heart cheer/paper .0.4 ~thumbs/paper' },
      2: { m: 'idle/- l ~point say:0.6 ~show .0.4 nod sweat .0.6 lean heart', wichtig: '? .0.6 ! nod heart .0.5 phone/phone say:0.6 l *30 @560,138 hide' }
    }
  },
  // ---------- the day after ----------
  srv_nach_brand: {
    things: BURNT(thing('smoulder', 'ug', 660, 90, { much: 0.3 })), egon: '^-12,0 loop r look/clipboard .0.8 show/clipboard say:0.8 .0.6 again', m: 'r look sad .0.5 inspect .0.5 shiver .0.3 l look .0.4 again',
    after: {
      0: { things: BURNT(), m: 'l reach/- .0.3 write/clipboard .1.2 ? .0.3 push/clipboard .0.4 idle/- nod', egon: 'r push/clipboard .0.3 idle/- look .1.2 nod .0.6 write/clipboard .1.2 look/clipboard nod/clipboard' },
      1: { things: BURNT(), m: 'l cross .0.8 ? .0.8 ! .0.4 scratch', egon: 'r write/clipboard .1.2 look/clipboard .0.3 write/clipboard .0.5 ~cross/clipboard say:0.8 ~shrug/clipboard' },
      2: { things: BURNT(thing('beat', 'ug', 686, 70, { w: 14, h: 8, col: '#f2a23a', hz: 1, depth: 125 }), thing('beat', 'ug', 686, 88, { w: 14, h: 8, col: '#f2a23a', hz: 1, depth: 125 })), m: 'r =6 crouch inspect/torch .0.6 ! .0.4 stand write/paper .0.6 =20 look .0.3 write/paper .0.5 =0 nod/paper ...', egon: 'look ? .0.8 cross .0.6 nod' }
    }
  },
  srv_nach_kois: {
    things: [thing('barrel', 'og1', 616, 142)], m: 'r =10 look ? .0.6 inspect .0.6 heart .0.3 =0 l look .0.4 ~shrug .0.4 again',
    after: {
      0: { m: 'r phone/phone say:0.6 ~point:1 .0.4 sad =10 phoneup/phone .0.5 phoneup/phone .0.5 push/crumbs .0.4 idle/- heart' },
      1: { things: [thing('barrel', 'og1', 616, 142), thing('note', 'og1', 620, 96, { col: '#f4f4ef', depth: 3, late: 2 })], m: 'r look .0.5 cross .0.6 ~shrug l *28 @500,140 hide' },
      2: { things: [thing('barrel', 'og1', 616, 142, { lasts: 4 }), thing('barrel', 'og1', 616, 142, { empty: true, late: 4 })], extras: { a: 'clerk1@og1:500,142> hidden', b: 'kowalski@og1:500,138> hidden' }, m: 'l ~point say:0.5 .0.6 cross nod .1 heart ~thumbs', a: '.0.8 back carry/bucket *54 @612,143 r push/bucket .0.6 carry/bucket l *40 @500,142 hide', b: '.1.2 back carry/bucket *54 @598,138 r ? .0.4 push/bucket .0.6 carry/bucket l *40 @500,138 hide' }
    }
  },
  srv_nach_lte: {
    things: ['paper@og2:704,117,134', thing('note', 'og2', 709, 111, { col: '#f2e27a', depth: 137 })], m: 'r look .0.4 show/paper ! .0.5 look/paper ? .0.5 sleep/- sad .0.4 scratch .0.4 again',
    after: {
      0: { m: 'r write/paper .0.8 push/paper .0.3 l show/paper ~point/paper say:0.6 nod sweat .0.6 heart' },
      1: { things: ['paper@og2:704,117,134-0.5', thing('note', 'og2', 709, 111, { col: '#f2e27a', depth: 137, lasts: 0.5 }), 'pile@og2:703,117,134', 'pile@og2:704,110,135', thing('note', 'og2', 704, 109, { col: '#f2e27a', depth: 137, late: 1.8 }), thing('note', 'og2', 706, 101, { col: '#ffd75a', depth: 138, late: 2.8 })], m: 'r push/paper .0.5 idle/- wash .0.4 lean note .0.8 look ! .0.4 sad' },
      2: { m: 'l ~point say:0.6 ? .0.6 ~show .0.4 ? .0.6 ... sleep' }
    }
  },
  srv_nach_rollback: {
    kevin: 'r look/papers .0.5 show/papers say:0.6 sad .0.4 push/papers .0.2 look/papers .0.4 again', m: 'l ! .0.4 look .0.5 ? .0.4 nod .0.5 again',
    after: {
      0: { things: [thing('pinned', 'og2', PAGES.x, PAGES.y, { ...PAGES, depth: 3, late: 3.8 })], m: 'l look/papers .0.4 ~point/papers say:0.5 ~cross/papers .0.4 look/papers ! .0.4 ~thumbs/papers heart', kevin: 'nod .0.4 ~show .0.4 ? .0.4 nod .0.5 ! heart .0.4 reach/papers .0.3 l *44 @620,134 reach/paper .0.6 idle/- cross heart' },
      1: { things: ['bin@og2:640,141,141', 'paper@og2:640,137,140+2.6'], m: 'l ~cross say:0.4 nod .1.4 look sad .0.6', kevin: 'nod sad .0.5 tinker/papers .0.4 l *26 =-12 push/paper .0.5 idle/- sleep sad .0.3 *22 @560,138 hide' },
      2: { m: 'l look/papers .0.4 r type .0.8 l ~point say:0.4 r type .0.6 l show/paper .0.4 ~thumbs/paper', kevin: 'look .0.8 ~point say:0.4 .0.6 cheer heart .0.5 clap .0.4 reach/paper .0.3 cheer/paper' }
    }
  },
  srv_nach_wipe: {
    view: { x: 640, z: 1.9, y: 100 }, things: [ROUTER()], m: 'r look .0.5 ! .0.4 =4 inspect .0.6 shiver .0.3 =0 l look sweat .0.5 again',
    after: {
      0: { things: [ROUTER()], m: 'r type/laptop .0.6 look/laptop .0.5 ... inspect/laptop .0.6 push/usb .0.4 l look .0.4 push/usb .0.3 idle/- cross sad' },
      1: { things: [ROUTER({ wiped: true })], m: 'r type/laptop .0.6 push/laptop .0.4 look/laptop .1.2 idle/- sleep .0.3 l look .0.4 shiver sweat' },
      2: { m: 'l ~point say:0.6 .0.8 ~cross .0.4 say:0.5 nod heart' }
    }
  },
  srv_nach_influencer: {
    things: [thing('reel', 'og2', 704, 99, { rack: true, depth: 136 })], m: 'r chat/phone .0.5 look/phone ! .0.4 shiver/phone .0.4 ? .0.4 look/phone heart .0.4 again',
    after: {
      0: { things: [thing('reel', 'og2', 704, 99, { list: true, depth: 136 })], m: 'r lean look/phone .0.6 heart nod/phone .0.5 push/phone .0.2 look/phone note .0.6 heart cheer/phone .0.4 again' },
      1: { m: 'l ? ~point say:0.5 .0.8 scratch .0.6 ... .0.5 ?' },
      2: { things: [], m: 'r push/phone .0.4 type/- .0.8 l look .0.8 ... .0.4 ! .0.4 heart' }
    }
  },
  srv_nach_update: {
    things: [thing('loadbar', 'og2', 713, 96, { secs: 2.4, loops: true, depth: 136 })], m: 'r look .0.5 type .0.5 inspect ! .0.4 idea .0.5 sleep .0.4 sad .0.4 again',
    after: {
      0: { things: [thing('loadbar', 'og2', 713, 96, { secs: 2.4, loops: true, depth: 136, lasts: 1.2 })], m: 'r tinker/computermouse .0.5 push/computermouse .0.3 idle/- write/paper .0.8 push/paper .0.3 idle/- cross heart' },
      1: { things: [thing('loadbar', 'og2', 713, 96, { secs: 2.4, loops: true, depth: 136, lasts: 4 })], m: 'r type .0.8 look .0.4 scratch .0.4 type .0.8 push .0.3 nod .0.4 lean ~thumbs sleep' },
      2: { m: 'r ~shrug lean .0.6 drink/mug .0.6 look ? .0.4 scratch/mug .0.4 drink/mug' }
    }
  },
  srv_nach_anruf: {
    gabi: 'l ~show say:0.8 phone/phone .0.4 ~point/phone say:0.5 idle/- ~shrug .0.4 again', m: '^-28,0 r look .0.5 ? .0.4 ! shiver .0.5 sweat again',
    after: {
      0: { m: 'r write/clipboard .0.5 look .0.3 write/clipboard .0.5 look .0.3 write/clipboard .0.5 ! look/clipboard idea', gabi: 'l scratch .0.4 ~point say:0.4 scratch .0.3 ~point say:0.4 scratch .0.3 ~point say:0.4 nod heart' },
      1: { m: 'r chat/phone .0.8 ~point/phone .0.4 chat/phone .0.6 push/phone .0.3 idle/- ~thumbs .0.4 sleep', gabi: 'l look .1 look/phone .0.5 nod/phone ~thumbs/phone' },
      2: { extras: { s: 'salesman@eg:296,140> hidden' }, m: 'r ~shrug .1 ... .0.8 l ! .0.5 ~cross say:0.8 shiver sweat', gabi: 'l ~shrug .0.8 ? .0.6 ! cross', s: '.0.6 back *50 @330,141 r phone/phone .0.4 show/phone say:0.8 ? .0.6 nod/phone' }
    }
  },
  srv_nach_anruf_2: {
    things: ['papers@og2:704,117,134'], m: 'r look/paper .0.5 write/paper .0.4 look/paper ! .0.5 l look .0.3 r scratch/paper .0.5 again',
    after: {
      0: { m: 'l show/papers say:0.6 push/papers .0.4 idle/- .0.8 nod heart .0.6 ! nod' },
      1: { line: null, shots: ['ug:655,112,2+0.4-9'], things: ['papers@og2:704,117,134', thing('pinned', 'ug', CALL_MAP.x, CALL_MAP.y, { n: CALL_MAP.n, depth: 125, late: 1 })], extras: { me: 'mueller@ug:640,132>' }, m: 'hide', me: 'r =8 reach/paper .0.8 =0 idle/- cross .0.8 nod .0.4 ~point .0.4 ~thumbs' },
      2: { m: 'r push/papers .0.5 idle/- sleep .0.5 lean .0.6 look ... .0.6 l look ? .0.4 shiver' }
    }
  },
  // ---------- barcodes ----------
  srv_orgone_purchasing: {
    line: { floor: 'og3', x: 556, y: 132, people: 1 }, extras: { s: 'aluhut@og3:556,132> sit call rings' }, things: ['orgonetray@og3:532,127,133'], m: 'call say:0.6 ? .0.5 sleep .0.4 call scratch .0.5 call again', s: 'l look .0.3 r look .0.3 call say:0.8 shiver .0.5 ~point say:0.5 again',
    after: {
      0: { m: 'call look/paper .0.2 ~point/paper say:0.8 look/paper say:0.6 sleep/paper sad .0.5 idle/- ~shrug', s: 'call .1.2 nod .0.8 ... .0.6 ~cross say:0.8 look .0.4' },
      1: { line: null, view: { x: 546, z: 1.9 }, shots: ['og3:546,112,1.9+0.4-9'], extras: { me: 'mueller@og3:512,138>' }, things: ['orgonetray@og3:532,127,133', 'blackbox@og3:533,124,134+1.2', 'blackbox@og3:540,124,134+2.2', thing('aura', 'og3', 538, 92, { depth: 700, late: 3 })], m: 'hide', me: 'r =8 push/box .0.6 reach .0.4 push/box .0.6 =0 idle/- phone/phone say:0.5 .0.8 ? .0.6 ! nod/phone heart', s: 'r look ... .2.4 ! .0.5 sleep heart .0.6 call say:0.6 ~thumbs' },
      2: { line: null, view: { x: 520, z: 1.8 }, shots: ['og3:520,112,1.8+0.4-9'], extras: { me: 'mueller@og3:512,138>' }, m: 'hide', me: 'push/phone .0.2 r =6 reach .0.4 carry/box .0.2 l look .0.3 *44 @440,138 hide', s: 'r look .1 l ! .0.4 yell shiver .0.5 r type .0.6 push .0.3 shiver ~point .0.4 type' }
    }
  }
});
