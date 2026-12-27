import { thing } from './acts-kit.js';
import { worded } from './words.js';

// The emergencies that happen on a screen or on the telephone, and the
// answers the older scripts (acts-bossfights.js, acts-coffee.js, ...) had no
// part for. Each from its German text; merged into the others by acts.js.
/** The boss live from the training room: the wall behind him is the screen. */
const LIVE = { floor: 'og4', x: 600, y: 132, w: 140 }, CAM = 'camera@og4:560,143';
/** What is on that wall, as large as the wall is (art/slides.js projection). */
const onWall = (s, o = {}) => thing('projection', 'og4', 561, 97, { s, w: 80, depth: 3, ...o });
const live = (wall, o = {}) => ({ line: LIVE, things: [onWall(wall), CAM], ...o });
/** Dragged off to the left, on his bottom, two pixels at a time. */
const DRAGGED = Array.from({ length: 58 }, (_, i) => `^${-2 * i - 2},0 .0.1`).join(' ');

export const ACTS_REST = worded({
  // ---------- emergencies without a script ----------
  boss_stream: {
    ...live('kpi'), extras: { cam: 'influencer@og4:556,140> look/phone' }, people: { wichtig: 'og4:606,136< yell/phone' },
    wichtig: 'yell/phone say:2 l .0.6 r say:1.4 sweat .1 again', m: 'phone/phone ! .2 ~shrug .2 again',
    after: {
      // the router with the second line hangs in the rack behind the window
      0: { shots: ['og2:832,112,1.9+1.3'], m: 'idle .0.3 *58 @842,127 r push/cable .1.2 idle/- sweat .0.6 ~thumbs', wichtig: '.3.8 idle heart .1 sweat ~thumbs l say:2' },
      1: { ...live('kpi', { things: [onWall('kpi'), CAM, thing('confetti', 'og4', 576, 142, { w: 56, blocks: true, top: 92, late: 1.6 })] }), m: 'idle type .1.6 ~shrug note', wichtig: '.1 idle l say:2 ~show .1.4 ? again', cam: '.1.8 note ~point .2 again' },
      fail: { line: LIVE, things: [onWall('failed'), CAM], wichtig: 'sweat ~kick .0.8 off:470,132', m: 'phone/phone ! idle/- shiver .2 l sweat', extras: { boss: 'wichtig@og2:540,134> hidden *44' }, boss: '.4.6 back @660,135 yell anger say:3' }
    }
  },
  boss_demo_fail: {
    ...live('patience'), extras: { cam: 'influencer@og4:556,140> look/phone' }, people: { wichtig: 'og4:606,136< cross' },
    wichtig: 'l say:2 ~show .1 r ! l sweat .1.4 again', cam: 'say:1 .2 note .2 again', m: 'type .0.8 ! sweat .1 scratch .1 again',
    after: {
      0: { line: LIVE, things: [onWall('patience', { lasts: 1.6 }), onWall('black', { late: 1.6 }), CAM, thing('zap', 'og2', 718, 124, { depth: 142, late: 1.5, lasts: 1.2 })], m: 'stand *60 @702,141 r kneel push/scissors .0.5 reach/scissors .0.3 push/scissors .0.4 show/cable .1.8 idle/- sweat', wichtig: '.1.8 ! ~shrug say:2 sweat .1 ~shrug' },
      1: { ...live('kpi'), m: 'type .1.2 lean note', wichtig: '.0.8 r ~point say:2 ~cheer note', cam: '.1.6 heart ~thumbs' },
      fail: { ...live('patience'), m: 'type .0.6 ! shiver sweat .1 type .1 sweat', wichtig: 'sweat scratch .1.4 idle ~shrug', cam: 'note ~cheer .0.8 ~point .1 again' }
    }
  },
  boss_ceo_stream_1: {
    ...live('privately'), extras: { cam: 'influencer@og4:556,140> look/phone' }, people: { wichtig: 'og4:606,136< idle' },
    wichtig: 'l say:2.4 ~show note .1.6 again', cam: '! .1 note .2 again', m: 'type .0.8 ! .1.4 ~cheer:0.8 .1 again',
    after: {
      0: { line: LIVE, things: [onWall('privately', { lasts: 1 }), onWall('trouble', { late: 1 }), CAM], m: 'type .1 ~thumbs lean note', wichtig: '.1.2 r ! l .1 sweat .0.8 heart ~thumbs' },
      1: { line: null, m: '*70 off:560,132', things: ['pc@og4:694,141,142', onWall('privately', { lasts: 5.4 }), onWall('black', { late: 5.4 })], extras: { me: 'mueller@og4:820,140< *70' }, me: '.1.4 @717,141 l kneel push .3 stand sweat .0.6 shiver ~thumbs', shots: ['og4:690,112,2+1.2'] },
      2: { ...live('privately'), m: 'lean note ~cheer .1.4 ~point:1 note .2 again', wichtig: '.1.4 r ! shiver .0.8 l anger yell say:2', cam: 'selfie/phone note .2 again' },
      fail: { line: { floor: 'og3', x: 172, y: 134 }, m: 'sweat .1 type .2 again', extras: { c1: 'clerk1@og3:150,138> look/phone', c2: 'plomp@og3:176,139< look/phone', c3: 'clerk2@og3:196,138< look/phone' }, c1: 'note .1 ~cheer .1.4 again', c2: 'say:2 ~point .1 again', c3: '.1 note .2 ~shrug .1 again' }
    }
  },
  boss_cert_expired: {
    line: { floor: 'og3', x: 140, y: 136 }, extras: { c1: 'clerk1@og3:136,138> look/phone', c2: 'brandt@og3:160,139< look/phone' }, c1: '! ~point .2 ... .1 again', c2: '.1 ? ~shrug .2 again', m: 'type .1 ! .1 look/paper .2 ? idle/- .0.6 again',
    after: {
      0: { line: null, m: 'look/manual .1.8 idea idle/- type .1.6 ~thumbs lean note' },
      1: { line: null, m: 'type .2.4 ~thumbs .1 write/paper .1.6 idle/- sweat' },
      2: { m: 'type .1 ~cross:1 .2 ! phone .1.4 sweat', people: { markus: 'og1:806,132> sit phone' }, line: { floor: 'og1', x: 806 }, markus: '.1.4 phone say:2 anger ~yell:1.4 .0.4 ~point .1 again' },
      3: { m: 'type .2 ~shrug .1 sad cross', c1: '.1.6 ~thumbs idle .1 ~shrug', c2: '.2 reach .0.4 idle zzz' },
      fail: { m: 'type sweat .1.4 scratch .1 again', people: { markus: 'og1:806,132> sit write' }, line: { floor: 'og1', x: 806 }, markus: 'write/paper .1.4 idle/- anger ~kick say:2 .0.6 again' }
    }
  },
  boss_selbstlernend: {
    m: 'type .1.4 ! look/paper .1 ? type .1.6 sweat again',
    after: {
      0: { m: 'look/manual .1.8 idea idle/- type .1.4 ~thumbs .1 ... scratch .2 idle ?' },
      1: { m: 'stand off:560,132', extras: { me: 'mueller@ug:560,132> *60' }, me: '.1.4 @640,132 r push/cable .0.8 show/cable sweat .1.4 idle/- ~cross ...', things: [thing('zap', 'ug', 662, 112, { depth: 123, late: 2.8, lasts: 1.4 }), thing('dead', 'ug', 656, 121, { late: 3 })], shots: ['ug:640,112,2+1.2'] },
      2: { m: 'lean .1.4 type .1 zzz .1 type .1 drink/mug .1 type zzz:3 .1.4 sleep', things: [thing('glow', 'og2', 520, 18, { w: 380, h: 172, col: '10,14,40', a: 0.42, steady: true, depth: 900, late: 2.4 })] },
      fail: { line: { floor: 'og3', x: 150, y: 136 }, extras: { c1: 'clerk1@og3:128,138> scratch', c2: 'plomp@og3:152,139< cross', c3: 'wuttke@og3:174,138<' }, c1: '? .1 ~shrug .2 again', c2: 'anger .2 say:2 again', c3: '~kick anger .2 ~yell .1 again', people: { wichtig: 'og2:560,134> *40' }, wichtig: '.2 @660,135 say:2 ~point ? .1 cross', m: 'sweat .2 l ~shrug .1.4 sad' }
    }
  },
  boss_falsche_nummer: {
    m: 'call say:1 .2 ... .1.4 sweat .1 again',
    after: {
      0: { m: 'look/paper .1.4 ? .0.8 ! idle/- .0.6 ~cross:1.4 type', line: { floor: 'eg', x: 420, y: 124 }, people: { gabi: 'eg:420,124> call' }, gabi: '.2.6 call say:1 .1.4 ? .1 cross anger' },
      1: { m: 'call say:2 ... .2 ? .1 say:1.2 .0.3 ! idle .0.8 ~thumbs' },
      2: { m: 'call type say:1 ~thumbs:1 .0.8 idle .1 lean .1.4 ... scratch' },
      3: { m: 'idle .1.4 cross ... .2 l .1 r ? .1.6 ...' },
      fail: { m: 'call .1 ! shiver sweat .1.4 idle type .1 scratch' }
    }
  },
  // ---------- what the older scripts left out ----------
  boss_ddos: { after: { 1: { m: 'type .1 ~point:1 .0.6 ~cheer:1 note lean' } } },
  boss_ransomware_2: { after: { 0: { m: 'type sweat .1.6 ... .1 type .1.4 again', wichtig: '@656,134 r cross ... .1.4 anger .2 again' }, 1: { m: 'type .0.8 ~kick:1 .0.6 type .1 idle sweat ~thumbs', wichtig: '@656,134 r .1.6 ! sweat .1 sad ~thumbs' } } },
  boss_rogue_ai_1: {
    after: {
      0: { m: 'type .1.4 lean note', line: { floor: 'og3', x: 150, y: 136 }, extras: { c1: 'clerk1@og3:128,138> look/paper', c2: 'plomp@og3:152,139< look/paper', c3: 'wuttke@og3:174,138< look/paper' }, c1: '! .1 sad .3 again', c2: '.0.6 sad shiver .3 look/paper .1 again', c3: '.1 anger ~kick .2 again' },
      2: { m: 'type .0.8 push .1.6 idle sweat', line: { floor: 'og3', x: 150, y: 136 }, extras: { c1: 'clerk1@og3:128,138> carry/box', c2: 'plomp@og3:152,139> carry/box', c3: 'wuttke@og3:174,138< yell' }, c1: 'sad .1 >8 .1.4 home .1 again', c2: '.0.8 sad .3 again', c3: 'say:2 anger .1 again' }
    }
  },
  boss_excavator_1: { after: { 2: { things: ['router@eg:512,124,125'], m: 'look/paper .1 tinker/cable .1.4 write/paper .0.8 idle/- ... .0.8 ~thumbs', egon: '.1 ? .1.4 ~shrug' } } },
  boss_db_corruption_1: { after: { 2: { m: 'type .1.6 ~shrug .0.8 sweat', people: { elster: 'og2:560,134> *34' }, elster: '.2 @660,135 anger cross .0.8 say:2 ~point .1 write/folder sad' } } },
  boss_recall: { after: { 2: { people: { wichtig: 'ug:600,134>' }, wichtig: 'look/paper ? .1.4 say:1.6 idle/- ~shrug:1 .0.6 l *26 @548,130 hide', m: 'l say:1.4 ~shrug .1.6 r sweat look .2 sweat' } } },
  boss_delivery_block: { after: { 2: { line: null, m: 'hide', extras: { me: 'mueller@eg:500,134< point', i1: 'auditor@eg:474,134< write/clipboard', i2: 'schulze@eg:462,150< write/clipboard' }, me: 'say:2 ~point *24 @420,150 say:2 ~show .1 sweat again', i1: '.1.6 @392,150 write/clipboard .2 again', i2: '.1.8 @372,154 r ? .2 ~point say:2 again', shots: ['eg:436,112,2+0.6'] } } },
  cof_elevator_stuck_1: { after: { 0: { m: 'r tinker .1.6 push .0.8 ! idle *40 @316,127 r ~cheer note .1 again', markus: '.2.4 ! .0.8 *40 @342,126 l ~cheer heart .1 ~thumbs' } } },
  cof_lore_2c: { after: { 2: { m: '~shrug:1 r reach .0.8 drink/mug .2 note', kevin: 'show/folder note *34 off:310,134', line: { floor: 'og4', x: 96, y: 134, w: 110 }, extras: { h1: 'hrclerk@og4:112,136< yell', kv: 'kevin@og4:74,136> show/folder hidden' }, h1: '.2.6 ! yell say:3 anger ~kick .1 again', kv: '.2.4 back sweat .0.6 shiver .2 loop sweat shiver .2 again' } } },
  cof_chantal_tiktok_1: { after: { 2: { m: '*40 >12 push .0.5 reach .0.8 drink/mug anger', chantal: '! .0.5 >18 l selfie/phone say:2 note .1 again' } } },
  cof_egon_fix_1: { after: { 1: { m: 'show/chocolate .0.8 idle/- ~point say:1 .1 ... sweat', egon: '.1 reach .0.4 drink/chocolate note .0.8 tinker/- .1.6 show/driver ~thumbs' } } },
  cof_advent_july: { after: { 0: { m: '~shrug say:1 cross ... .2', chantal: 'cheer .0.6 idle say:1.6 heart .1 ~show' }, 2: { m: '~point .0.4 *84 @296,134 hide .1.2 back idle/hammer *50 @180,138 l ? .1 ~shrug/hammer sad', chantal: '.1.2 ! look/phone .0.6 *60 off:296,136' } } },
  srv_bernd_1: { after: { 2: { m: 'phone/phone say:1.2 .0.6 idle/- ... .1.6 sad', bernd: `.1.2 ! ground idle/- r .0.3 anger yell say:0.7 ${DRAGGED}`, security: '.0.8 r ~point:0.6 .0.7 push .0.7 idle l *17 @526,136' } } },
  srv_rat_1: { after: { 1: { m: 'chat/phone .1.4 ~shrug:1 idle/- l *28 @546,128 hide' } } },
  srv_consultant_fail_1: { after: { 2: { m: 'r point say:1.4 .0.8 idle .1 anger cross .1 ~kick', consultant: '.0.8 say:2 note ~shrug:1.6 say:1.6 ~thumbs', wichtig: '.2.4 ~thumbs:1 .0.8 cross l' } } },
  srv_ceo_visit: { after: { 2: { m: 'r point say:3 ~show say:2 .1 ?', wichtig: '... .2 zzz .1.6 ~show:1 idea say:2 ~thumbs' } } },
  sq_fire_1: { after: { 1: { line: null, m: '*34 @318,132 hide', things: ['cookies@og1:584,126,141-3.9'], extras: { me: 'mueller@og1:520,138> *26' }, me: '.1.2 @573,140 l .0.3 r push .0.4 show/cookie note .0.9 l idle/cookie *46 @470,138 hide', shots: [{ floor: 'og1', x: 560, y: 112, z: 2, at: 1.2, empty: true }] } } },
  sq_printer_1: { after: { 2: { things: [thing('blinker', 'og2', 401, 98, { w: 10, h: 5, depth: 125, lasts: 3 })], m: '<20 r show/cyantoner .1 crouch push/cyantoner .1.2 idle/- .0.4 stand ~thumbs ...' } } },
  sq_cable_hunt_1: { after: { 0: { m: 'look/phone .0.8 =30 l tinker/phone .1 idle/- sweat .0.6 ~thumbs .2 cross', things: [thing('snippets', 'og2', 410, 137, { w: 36, n: 60, late: 1.8, depth: 137 })], wichtig: '.1.4 ! @401,138 r knees reach .0.8 look/card .1 anger reach/card .0.8 idle/- .0.4 ? .1 reach .0.8 write/card .1.6 reach/card .0.6 again' } } },
  sq_fire_drill_1: { after: { 1: { line: null, m: '*34 l @440,132 hide', extras: { me: 'mueller@ug:600,132> *30' }, me: '.1.4 @640,134 l .0.6 r ground sleep zzz:6 .6', shots: ['ug:640,112,2.1+1.2'] } } },
  sq_dog_found_2a: { after: { 0: { line: null, m: 'stand off:560,132', things: [thing('dog', 'ug', 846, 132, { late: 1.2 }), thing('puddle', 'ug', 862, 132, { w: 12, col: '230,200,70', late: 3.4 })], extras: { me: 'mueller@ug:790,132>' }, me: '.1.4 @826,133 l .0.6 r .1.4 note ~thumbs:1 say:1 .1 l sweat', shots: ['ug:836,112,2.1+1.2'] } } },
  sq_wrong_delivery_1: { after: { 0: { line: null, m: 'off:340,132', extras: { me: 'mueller@og3:46,139> idle/paperbag', c1: 'clerk1@og3:92,136< idle', c2: 'brandt@og3:198,136<' }, me: '.1 @70,138 show/paperbag say:1 .1 idle/paperbag *44 @174,141 show/paperbag say:1 .0.8 idle/paperbag sad ~shrug', c1: '.1.6 ~cross:1.4 ? .1.4 ~shrug', c2: '.4.6 ~cross:1.4 .0.4 ~shrug', shots: ['og3:150,112,1.9+1'] }, 2: { line: null, m: 'l look/paperbag .0.4 r look/paperbag .0.4 idle/paperbag *46 off:366,140', extras: { me: 'mueller@og2:664,139> idle/paperbag' }, me: '.1.2 *40 @735,131 r crouch push/paperbag .0.9 idle/- .0.5 stand l look .0.5 r ~thumbs note', shots: ['og2:712,108,2+1'] } } },
  sq_ersthelfer_1: { after: { 1: { view: { x: 392, z: 2.2, y: 104 }, things: [thing('dust', 'og2', 372, 104, { w: 14, much: 0.5, late: 0.9, lasts: 1.2 }), thing('pic', 'og2', 358, 104, { p: 'firstaidopen', depth: 4, late: 0.9 })], m: '@393,128 l reach .0.9 ! .0.5 reach .0.6 show/wrap ? .1 reach/- .0.5 show/scissors idea .1 idle/- .0.3 write/paper .2 idle/- ...' } } }
});
