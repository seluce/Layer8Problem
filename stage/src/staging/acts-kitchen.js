import { thing } from './acts-kit.js';
import { worded } from './words.js';
import { NOT_CAFE } from '../art/it-left.js';
import { PARCELS } from '../art/ground-left.js';

// The kitchen, played (src/staging/acts.js says how a line is read, words.js
// the short hand). Each from its German text.
//
// The machine stands on the counter from 92 to 130: its display from 108 to
// 126 on 87, the spout at 112, what is put before it on 101. The counter runs
// on to 190 with the microwave from 156; the fridge is at the left end, the
// standing table between 139 and 161 with its top on 115. Müller's desk is
// the other half of these events: what lies on it lies on 117.
const MACHINE = { x: 124, z: 1.9, y: 106 };
const VIEW = { x: 580, z: 1.9, y: 99 };
/** In the lift they stand 15 higher than on the floor. */
const CABIN = { x: 333, z: 1.9, y: 92 };
const steamAt = (x, y) => thing('steam', 'og2', x, y, { depth: 113 });
/** The fridge stands open, and what grows in there glows: its shelves are at 101, 110 and 120. */
const fridge = (o = {}) => thing('fridgeopen', 'og2', 9, 120, { depth: 107, ...o });
// the open fridge without a strip of rain beside it
const ATFRIDGE = { x: 82, z: 1.9, y: 107 };
const FURGLOW = thing('glow', 'og2', 13, 97, { w: 24, h: 18, col: '120,255,110', a: 0.45, depth: 110 });
/** The machine red hot and melting, and the heat all over the kitchen; Egon's sign on it. */
const HEAT = thing('glow', 'og2', 0, 40, { w: 320, h: 130, col: '255,70,30', a: 0.18, depth: 900 }), REDHOT = thing('glow', 'og2', 100, 82, { w: 34, h: 28, col: '255,40,16', a: 0.6, steady: true, depth: 111 });
const MELTING = [thing('steam', 'og2', 116, 84, { much: 1.2, depth: 113 }), thing('fire', 'og2', 109, 86, { w: 14, h: 8, depth: 111 })];
/** Markus' note on his sandwich in the fridge; and what Frau Elster found in there, lined up on a table. */
const MARKUSNOTE = thing('note', 'og2', 27, 113, { col: '#f2e27a', depth: 109 }), DOCK = [thing('desk', 'og2', 86, 142, { w: 52, depth: 139 }), 'tupper@og2:88,126,140', 'milk@og2:99,126,140', 'mould@og2:107,126,140', 'bottles@og2:118,126,140', 'tin@og2:129,126,140'];
/** The kitchen's cupboards open: the one under the sink with Gabi's supplies, the three on the wall with everybody's mugs. */
const SUPPLIES = [thing('opencupboard', 'og2', 36, 120, { w: 25, h: 12, low: true, depth: 107 }), 'cookies@og2:38,119,110'], MUGS = thing('opencupboard', 'og2', 38, 80, { w: 62, h: 18, doors: 3, mugs: true, depth: 107 });
/** Kowalski's machine on trial, and on its sack truck; and the purchasing department's note at the fruit. */
const ONTRIAL = thing('chromer', 'og2', 137, 105, { depth: 110 }), LEAVING = o => thing('chromer', 'og2', 46, 137, { depth: 137, cart: true, replaces: 'cof_automat_genuss', ...o }), BUYERSNOTE = thing('note', 'og2', 158, 88, { col: '#f2e27a', depth: 113, big: true });
const RESERVED = thing('sign', 'og2', 125, 105, { text: ['RESERVIERT', 'RESERVED'], col: '#2f5fa8', depth: 112 });
const slideAt = s => thing('slide', 'og1', 560, 82, { s, depth: 1 });
/** What was left of the board's lunch, on the boss's long table. */
const CATERING = ['canapes@og5:722,121,139', 'fish@og5:740,121,139', 'fruit@og5:758,121,139'];
/** Chantal's notes, all over the machine. */
const PINK = [[104, 86], [113, 84], [121, 87], [106, 96], [115, 94], [123, 97]].map(([x, y]) => thing('note', 'og2', x, y, { col: '#f6a8cf', depth: 111 }));

export const ACTS_KITCHEN = worded({
  cof_note: {
    things: ['postit@og2:130,101,108'], m: 'r look ? .1.4 reach .0.7 idle ... .1.6 again',
    after: { 0: { things: [], m: 'reach .0.6 show/paper .1.2 l .0.5 r idle/- note ~thumbs .2' }, 1: { things: [thing('snippets', 'og2', 206, 130, { w: 22, n: 12, late: 3.4 })], m: 'reach .0.5 tinker/paper .1.6 idle *40 @206,130 r push .0.6 idle .0.4 push .0.6 idle/- cross note .2' } }
  },
  cof_donut_1: {
    things: ['bottles@og1:556,126,141', thing('donuts', 'og1', 574, 126, { n: 1, depth: 141 }), 'papers@og1:594,126,141'], m: '@540,142 r look ! .1.2 heart .1.4 l .0.8 r .1 again',
    after: { 0: { things: ['bottles@og1:556,126,141', 'papers@og1:594,126,141'], m: 'r l .0.5 r reach .0.8 show/donut .1.2 idle/- note .0.6 *40 @528,142' }, 1: { m: 'point .1 cross .1.2 sad .0.8 l *30 @526,142' } }
  },
  cof_donut_2a: {
    chantal: '? look .1.2 l look .1 r say:2 phoneup/phone .1 look/phone .1.2 idle/- again', m: 'l sweat .2 idle .1.6 ... .1.4 again',
    after: {
      0: { chantal: '.1.6 sad say:1.8 ~shrug .1.2 l .2', m: '~point say:1.6 .2 look/donut sad .2 idle/- .1 again' },
      1: { chantal: '.1.2 ! heart reach .0.6 drink/donut .1.4 idle/donut say:1.6 ~thumbs .1 again', m: 'show/donut say:1.2 .0.6 drink/donut ... .1.6 idle/donut .0.8 ~shrug .1 again' },
      2: { chantal: '! .1.4 cross .1 say:1.4 ~point .1.4 again', m: 'r drink/donut .0.5 idle .0.3 drink/donut .0.5 idle/- sweat say:0.6 .1 scratch .1.4 look .2' }
    }
  },
  cof_donut_2b: {
    things: [thing('donuts', 'og1', 574, 126, { n: 1, depth: 141, lasts: 2 })], wichtig: 'look .0.8 ! heart .0.8 reach .0.6 loop drink/donut .1.4 note idle/donut say:1 .1.2 again', m: '^-46,2 r idle/mug .1.8 ! drink/mug .1 idle/mug .1.6 again',
    after: {
      0: { things: [], m: 'cheer say:1.6 heart .1 idle/mug .1 ~thumbs .2 again', wichtig: 'drink/donut .1.4 nod say:1.6 ~thumbs .1 again' },
      1: { things: ['bin@og1:546,141,139'], m: 'say:1.6 ~yell sweat .2 ... .2 again', wichtig: '.1.4 ! l push/donut .0.5 idle/- .0.4 yell say:2 anger cross .1.4 again' },
      2: { things: [], m: 'drink/mug .1.6 idle/mug .1 heart .1.4 again', wichtig: 'drink/donut .1.6 idle/donut note .1.4 again' }
    }
  },
  cof_flirt_1: {
    sarah: 'r heart say:2 ~shrug drink/mug .1.2 idle/mug .1 again', m: '! .0.8 sweat idle/mug .1.6 scratch/- .1 again',
    after: { 0: { things: ['mug@og2:132,101,108'], m: 'say:1 sweat ~shrug:0.6 *74 off:284,134', sarah: '.1 ? .1.6 ~shrug .2 again' }, 1: { m: 'say:1.8 ~thumbs lean .1 heart .2 again', sarah: '.1.6 note scratch .1.4 idle say:1.4 heart .1.4 again' } }
  },
  cof_flirt_2a: {
    sarah: 'cross say:2.4 .0.8 idle ~show say:1.4 .1.6 again', m: 'heart nod .1 idle .2 ! .1.4 again',
    after: { 0: { m: '~thumbs say:1.4 cheer .0.5 show .2.4 look heart .1.6 cheer .0.8 idle .1 again', sarah: '.1.2 cheer heart .0.6 write/pen .2.2 idle/- ~cheer .2 again' }, 1: { m: '~show say:1.4 .1.4 ! .0.8 reach .0.6 ... sad .3', sarah: '.1.4 ... .0.8 say:1.2 ~shrug *30 off:296,138' }, 2: { m: '~shrug say:1.6 type .2 idle sad .2', sarah: '.1.4 nod sad .1 say:1.4 idle .1 l .2 again' } }
  },
  cof_boss_1: {
    wichtig: 'l cross .1.4 r say:2 ~point .0.8 cross ? .2 again', m: '^12 l ! .1.4 sweat .1.6 ~shrug .1 again',
    after: {
      0: { wichtig: 'say:3 ~point say:3 ~show say:3 ~cross .0.4 again', m: 'idle/mug sweat .2 ... .2 look/mug sad .2 zzz .2 again' },
      1: { m: '~yell:0.8 ! *90 off:284,132', wichtig: '.0.8 ! .1 scratch ? .2 ~shrug .2 again' },
      2: { m: 'say:1.8 ~point .2 *34 =-8 l reach .0.6 idle/mug r note drink/mug .1.4 idle/mug .1 again', wichtig: '.1.6 ! nod say:1.4 ~thumbs *36 =-30 .0.6 r cross .2 again' }
    }
  },
  cof_boss_2a: {
    things: ['mug@og2:702,117,134'], wichtig: '^-25 say:2.4 ~show .0.6 ~thumbs .1.4 again', consultant: '^19 heart .1.6 reach .1.2 idle .1 ~thumbs .1.4 again', m: 'l idle/- ! .1.6 anger .1.6 again',
    after: {
      0: { m: 'l say:1.6 ~cross .1.4 r drink/mug note .1.4 type/- .1 again', things: [], consultant: 'reach .0.9 ! =12 sweat ~cross .2', wichtig: '.1.8 ? .1 scratch .1.4 cross .2 again' },
      1: { m: 'l show say:1.4 idle .2.4 sweat .2', consultant: '.1.6 ... .0.8 note say:1 ~shrug .2', wichtig: '.1.6 cross ... .1.4 anger say:1.8 ~point .0.6 cross .2' },
      2: { things: [], m: 'l show/mug .0.9 idle/- loop sad .2 cross anger .2 again', consultant: 'reach .0.9 loop drink/mug .1.4 note idle/mug say:1.4 .1 again', wichtig: '.1.4 cheer heart ~thumbs .1 cross .2 again' }
    }
  },
  cof_boss_2b: {
    wichtig: 'show/bag say:2.4 ~point .0.8 show/bag nod .1.2 again', m: 'l ? look .1.6 ... .1.6 again',
    after: {
      0: { m: 'reach .0.5 show/bag .0.6 *44 @206,130 r push/bag .0.5 idle/- ~thumbs .0.8 l ~show say:1.6 .2', wichtig: 'idle/- .2.6 ? .1.6 nod ~thumbs .2 again' },
      1: { m: 'reach .0.5 show/bag l say:1.4 .0.6 idle/- .0.8 drink/mug .1.4 idle/mug note .1.2 again', wichtig: 'idle/- .1 l *36 off:20,140' },
      2: { things: [thing('snippets', 'og2', 140, 115, { w: 20, n: 10, depth: 139 })], m: '*40 @168,136 l tinker .2.4 idle sad .0.6 tinker .2 zzz .0.8 again', wichtig: 'idle/- *30 @206,146 l nod say:1.4 ~thumbs .1.4 r @290,138 hide' }
    }
  },
  cof_ball_1: {
    things: ['ballbox@og2:143,115,139'], m: 'l look ? .1.4 reach .0.6 show/ball .1.2 idle/- .1 again',
    after: { 0: { m: 'reach .0.5 show/ball .0.8 scratch sad .0.8 tinker/ball .0.6 show/ball .0.4 tinker/ball .0.6 note idle/ball .1.4 tinker/ball .0.6 again' } }
  },
  cof_ball_2a: {
    vendor: 'l ! ~point say:2 heart .1 ~cheer say:1.2 .1.2 again', wichtig: 'r .1.4 nod .0.8 idle .2 again', m: 'l tinker/ball .1.2 idle/ball r ? .1.6 l .1 again',
    after: {
      0: { m: 'r cheer/ball .1 idle/ball .1.6 =-6 sweat .2 scratch .1 zzz .2 again', vendor: '.1.2 heart cheer .0.6 =-8 say:3 ~show say:3 ~point .0.4 again', wichtig: '.1.6 nod ~thumbs .2 cross .2 again' },
      1: { m: 'r ~shrug say:1.4 .1.6 l reach .0.6 idle/mug *36 @60,138', vendor: '.1.6 ... say:1.2 .0.6 r scratch .2 again', wichtig: '.2 ? .2 again' },
      2: { m: 'r show/ball .0.5 drink/ball .1.8 say:1.2 drink/ball .2 again', vendor: '.1 ! .0.8 sweat =16 cross .2 again', wichtig: '.2.2 ! anger .0.6 yell say:1.8 ~point .0.6 cross .1 again' }
    }
  },
  cof_empty_1: {
    m: 'r look ! .1.2 reach .0.6 idle anger .1.4 l ~shrug .1 r again',
    after: {
      0: { things: [thing('pic', 'og2', 90, 87, { p: 'bangnote', depth: 108, late: 2.9, replaces: 'path_empty_note' })], m: 'write/paper .1.8 *40 @80,125 r reach .0.7 idle/- .0.6 anger cross .2' },
      1: { view: { x: 150, z: 1.6 }, m: 'sad ~shrug:1 .0.6 *84 @296,134 hide .0.3 back carry/beansack *56 @94,125 r push/beansack .1.2 idle/- .0.6 note reach .0.5 drink/mug heart .1.6 idle/mug .2' },
      2: { shake: 0.3, m: 'kick .0.5 idle ! .0.5 sweat look sad .1.4 =-3 .0.3 =0 .0.3 =-3 .0.3 =0 .1.4 l ~shrug .2' }
    }
  },
  cof_empty_2a: {
    intern: '^-3 show/mug heart say:2 .2 heart nod/mug .0.8 show/mug .1.4 again', m: '^17 l idle/- ! .1.2 idle .2 ? .1 again',
    after: { 0: { m: '~cross say:1.6 .1 cross .2 ... sad .2 again', intern: '.1.4 ~shrug drink/mug .1.4 idle/mug .0.8 drink/mug note .1 again' }, 1: { m: '~point say:1.8 .0.6 reach .0.5 idle/mug ... .1 drink/mug .2', intern: '.1.4 ... .0.8 idle/- say:1 ~cross *44 off:296,138' }, 2: { m: 'reach .0.5 loop drink/mug heart .1.4 idle/mug note .1.4 again', intern: '.0.6 idle/mug heart .1 drink/mug .1.6 ~thumbs/mug .1 again' } }
  },
  cof_empty_2b: {
    shake: 0.2, things: [thing('glow', 'og2', 104, 84, { w: 26, h: 22, col: '255,80,60', a: 0.35, depth: 109 })], m: '^-6 r ! sweat .1.6 shiver .1 idle ? .1.4 again',
    after: {
      0: { shake: 0, m: 'phone/phone say:2 ~point .0.6 idle/- sad .1 *40 @170,136 l drink/tea ... .2' },
      1: { shake: 0, things: [], view: { x: 150, z: 1.6 }, extras: { c: 'clerk1@og2:288,138< hidden *40' }, m: 'r =6 say:1.6 ~show .0.6 clap .2.2 r sweat .1.2 ! heart .1 reach .0.5 drink/mug .2', c: '.0.8 back @212,138 ! .0.8 ? .0.8 =0 .2.6 hide' },
      2: { shake: 0, things: [thing('zap', 'og2', 130, 98, { depth: 126, late: 1.7, lasts: 0.8 })], m: '*50 @142,126 r reach .0.6 show/cable .1.4 idle/- l .0.8 push .0.6 idle .0.6 reach .0.6 drink/mug ... .1.2 scratch/- .2' }
    }
  },
  cof_empty_2c: {
    things: [thing('note', 'og2', 82, 84, { col: '#f2e27a' }), thing('note', 'og2', 134, 80, { col: '#f7a8c8' }), thing('note', 'og2', 144, 88, { col: '#a8d8f0' }), thing('note', 'og2', 72, 90, { col: '#c8e8a0' }), thing('note', 'og2', 146, 76, { col: '#f4f4ef' })], m: '@92,126 r look .1.2 ! @142,126 l look .1.4 anger .1 again',
    after: {
      0: { view: { x: 480, z: 1.7 }, m: 'sad ~shrug:0.8 *60 @284,134 hide', extras: { me: 'mueller@og2:410,138> hidden *34' }, me: '.2 back @470,138 idle/mug drink/mug heart .1.4 idle/mug .1 again' },
      1: { things: [thing('snippets', 'og2', 200, 131, { w: 30, n: 16, late: 3 })], m: 'anger reach .0.4 tinker/paper .0.6 reach .0.4 tinker/paper .0.8 *50 @206,130 r push/paper .0.6 idle/- cross anger .2' },
      2: { m: 'write/pen anger .1.6 idle/pen .0.4 write/pen .1.6 note ~point/pen .1 again' }
    }
  },
  cof_newbie_1: {
    newbie: 'l scratch .1.2 r ? say:2 ~show .1 l look .1.2 again', m: '^14 l .1.6 ... .2 again',
    after: { 0: { m: '~show say:1.8 .1.4 reach .0.6 show/money money .1.4 idle/- note .2', newbie: '.1.8 ! say:1 show/money .0.8 idle/- ~thumbs heart .2 again' }, 1: { things: ['bin@og2:74,128,127'], m: 'cross anger .1 ~yell .2 note .2 again', newbie: '! sweat =-10 .0.6 =-22 shiver .0.6 *74 off:296,136' }, 2: { m: '~point say:2 ~show say:1.6 .1 ~thumbs .1 again', newbie: 'r .1 nod .1.4 heart say:1.4 ~cheer .1.4 again' } }
  },
  cof_newbie_2a: {
    things: ['mojito@og2:700,117,134'], newbie: 'cheer/iced heart .0.6 idle/iced say:2.4 ~show .0.8 again', m: 'l ! .1.4 ... .1.6 r type .1.6 idle again',
    after: {
      0: { view: { x: 330, z: 1.7 }, shots: ['og2:668,104,1.9+0-1.8'], things: [], extras: { me: 'mueller@og2:420,130< hidden *76', t: 'newbie@og2:434,138< hidden *62' }, m: 'l say:1 ~shrug:0.8 .0.2 stand *80 off:560,138', newbie: '.0.9 cheer .0.5 *62 off:560,138', me: '.1.5 back @280,122 hide', t: '.2.2 back @294,130 l loop ? push .0.4 idle .1.4 scratch .2 again' },
      1: { m: 'l say:1.4 ~show .1.4 sleep .0.5 idle zzz .2 again', newbie: '.1.4 ~thumbs note say:3 ~point say:3 ~show .0.3 again' },
      2: { m: 'l point say:1.4 idle .1.4 type .0.6 note .2', newbie: '.1.4 ! heart cheer .0.8 *50 @600,138 @480,138 hide' }
    }
  },
  cof_newbie_2b: {
    newbie: 'show/paper say:2.4 ~cheer/paper .0.6 show/paper ? .1.4 again', m: 'l ! .1.2 sweat .1.6 ? .1 again',
    after: { 0: { m: 'yell ! say:0.8 *92 off:560,138', newbie: '.0.8 ! .0.8 ~yell say:1.6 .0.6 write/paper .2' }, 1: { things: [thing('snippets', 'og2', 382, 139, { w: 22, n: 12, late: 2.8 })], m: '&newbie say:2 ~cross .1.4 ... cross .2 again', newbie: '.1.8 ! l .0.5 r tinker/paper .1 idle/- ~thumbs say:1 .0.6 cross .2 again' }, 2: { m: 'show/money say:1.4 .1.2 idle/- ~shrug .2', newbie: '.1.4 ? .1.4 scratch say:1.4 sad .0.8 l write/paper .0.6 *30 off:330,138' } }
  },
  cof_worker_1: {
    things: ['toolopen@og2:451,128,128'], technician: '^9 r kneel tinker/driver .2.6 scratch/- .1 again', m: '^22 l .0.8 look ! .1 heart .1.4 idle .0.8 again',
    after: { 0: { m: 'cross say:2 ~shrug .1 nod .1.2 again', technician: 'stand r idle/driver .0.8 say:2 ~point nod .1 ~shrug say:1.6 .0.6 again' }, 1: { things: [['toolopen', { lasts: 0.9 }], ['toolbare', { late: 0.9 }]].map(([p, o]) => thing('pic', 'og2', 451, 128, { p, depth: 128, replaces: 'path_worker_steal', ...o })), m: 'l crouch reach .0.9 stand show/hammer .0.7 r push/hammer .0.4 idle/- note .1 l ! sweat .2', technician: 'tinker/driver .2.6 stand scratch/- ? .1.4 look .1 scratch .2 again' } }
  },
  cof_worker_2a: {
    things: ['toolbare@og2:451,128,128'], technician: '^12 r scratch ? .1.2 kneel tinker .1.6 stand say:2 ~shrug .0.8 again', m: '^23 l sweat .2 ... .1.6 r .0.6 again',
    after: { 0: { m: 'r note .1.4 l ~shrug say:1.4 .1.6 look/hammer .1.4 idle/- ... .2', technician: 'stand .1.6 anger ~yell .0.8 *40 l off:330,138' }, 1: { m: 'show/hammer sweat say:1.4 .0.8 idle/- sad .2', technician: 'stand .1.4 reach .0.4 idle/hammer anger say:1.4 ~point .0.6 kneel loop tinker/hammer .2 idle/hammer .0.6 again' }, 2: { m: 'point say:1.8 .0.8 idle note .2', technician: 'stand .1.6 nod .1 write/paper anger .2.4 idle/- ~thumbs .1 again' } }
  },
  cof_worker_2b: {
    things: ['toolopen@og2:451,128,128'], technician: '^12 r scratch .0.8 note say:2 crouch reach .0.6 stand show/tape .1.4 show/ties .1.2 again', m: '^21 l heart .1.4 ? .1.8 again',
    after: { 0: { m: '~cross say:1.4 .1 idle ... .2', technician: '.1.4 ~shrug say:1 crouch push/tape .0.6 idle/- .0.6 stand cross .2' }, 1: { m: 'reach .0.5 show/ties heart .1.4 idle/ties note .2 again', technician: 'show/ties .0.6 idle/- say:1.4 ~thumbs .2 again' }, 2: { m: 'reach .0.5 show/tape heart .1.4 idle/tape .2 again', technician: 'show/tape .0.6 idle/- say:1.6 cheer note .1 again' } }
  },
  cof_revolte_1: {
    view: MACHINE, things: [thing('glow', 'og2', 106, 85, { w: 22, h: 20, col: '255,80,60', a: 0.35, depth: 109 }), 'beans@og2:100,101,108'], m: 'r ! .1 reach .0.6 idle ? .1.2 =-6 sweat .1.4 =0 again',
    after: { 0: { things: ['beans@og2:100,101,108'], m: 'look money sad .0.8 *84 @230,134 hide .1.2 ^138,9 back show/beans *50 @92,125 r push/beans .0.8 idle/- .0.6 loop drink/mug heart .1.4 idle/mug sad .1.4 again' }, 1: { m: '@90,126 push .0.6 show/cable .1 push .0.6 idle/- .1.2 cross .0.8 ! .0.6 anger ~kick .1 cross .2' }, 2: { shake: 0.2, things: [thing('zap', 'og2', 116, 90, { depth: 126, late: 0.5, lasts: 1.2 }), 'beans@og2:100,101,108'], m: 'show/hammer .0.3 kick/hammer .0.5 idle/hammer .1 reach/- .0.5 loop drink/mug note .1.6 idle/mug .1 again' } }
  },
  cof_revolte_2a: {
    view: MACHINE, things: ['cookies@og2:128,101,108'], m: '^-20,4 *22 >14 ! .1 r heart .1.6 ~show .1.2 again',
    after: { 0: { m: '=10 reach heart .0.8 push .0.3 reach .0.8 idle heart .1.4 again', shake: 0.05 }, 1: { things: [], extras: { a: 'clerk1@og2:52,138>', b: 'clerk2@og2:30,142>' }, m: 'r reach .0.6 show/cookie cheer/cookie .0.8 drink/cookie note .1.4 idle/cookie l .1 again', a: 'sad .1.6 cross .2 again', b: '.0.8 anger cross .2 sad .2 again' } }
  },
  cof_revolte_2b: {
    view: { x: 130, z: 1.8, y: 106 }, extras: { a: 'clerk1@og2:142,144< show/hat', b: 'clerk2@og2:168,143<', c: 'lena@og2:192,141<' }, a: 'say:2 heart show/hat .1.4 again', b: 'clap .1.4 ~thumbs .1.4 again', c: '.0.8 cheer heart .1 idle .2 again', m: 'r ! heart .1.6 ~shrug .1.4 again', wichtig: 'drink/mug .1.4 idle/mug .2 again',
    after: { 0: { m: 'r lean heart say:1.4 ~thumbs .2 again', wichtig: 'nod .1 ~thumbs *26 @296,146 hide', a: 'cheer/hat .1 show/hat .1.4 again', b: 'clap heart .2 ~cheer .1 again' }, 1: { m: 'reach .0.5 show/hat money .1.2 l idle/hat note .2 r ~thumbs .1 again', a: '.0.5 idle/- ~thumbs .2 again', b: 'clap .1.6 ? .1.4 again' } }
  },
  cof_revolte_2c: {
    view: MACHINE, things: [thing('glow', 'og2', 106, 85, { w: 22, h: 12, col: '242,194,48', a: 0.4, depth: 109 })], m: 'r reach .0.5 ! .0.8 look idea .1.4 reach .0.5 idle .1 again',
    after: { 0: { extras: { w: 'wichtig@og2:40,136> hidden' }, m: 'tinker .2 idle note .1 cross .2' }, 1: { shake: 0.25, things: [steamAt(112, 100), thing('smoulder', 'og2', 118, 84, { much: 0.5 })], m: 'tinker .1.4 reach .0.5 drink/mug .0.9 ! shiver .0.8 cheer note .0.6 =4 .0.15 =-4 .0.15 =4 .0.15 =-4 .0.15 again' } }
  },
  cof_meeting_1: {
    extras: { t: 'torben@og2:112,140>' }, chantal: 'cheer/smoothie .0.6 idle/smoothie say:2 ~show .0.8 again', lena: 'clap .1.4 idle/smoothie heart .1.8 again', t: 'nod/smoothie .2 idle/smoothie ~thumbs .1.6 again', m: '^10 l cross anger .2 look .1.2 again',
    after: {
      0: { m: 'idle/smoothie ... say:1.4 sad .1.2 drink/smoothie .0.8 anger .1.4 again', chantal: 'r nod say:2 heart .1 ~show say:1.2 again' },
      1: { m: 'cross anger .3 ... .2 look .1.4 again', chantal: 'l say:2 ~show cheer/smoothie .1 idle/smoothie .1 again' },
      2: { things: [thing('puddle', 'og2', 128, 140, { w: 50, grows: 3, col: '126,196,72', thick: true, depth: 100, late: 1, replaces: 'path_meeting_push' })], m: '*60 @146,130 push .0.4 idle .0.4 *40 @95,124 r ~shrug say:0.8 reach .0.8 idle/mug .0.6 loop drink/mug .1.2 idle/mug .1.8 again', chantal: 'r idle/smoothie .0.9 ! idle/- look sad .1 yell say:2 anger cross .2 again', lena: '! =10 look .1.6 ~shrug .2 again' }
    }
  },
  cof_meeting_2a: {
    things: ['pinkletter@og2:700,117,134'], m: 'r idle ? .1 reach .0.6 look/pinksheet .2 ! anger .1.6 idle/- .1 again',
    after: { 0: { things: ['shredder@og2:642,133,131', thing('snippets', 'og2', 643, 136, { w: 16, n: 8, late: 1.4, inks: ['#f49ac8', '#ffc4e0', '#d9709f', '#f49ac8'], depth: 133 })], m: 'stand *44 @672,134 l push/pinksheet .1.4 idle/- note ~thumbs .1.4 home type .2' }, 1: { things: [], m: 'write/paper .2.6 idea show/paper say:1 idle/- type .2' }, 2: { things: ['pinkletter@og2:700,117,134'], m: 'money sad .0.8 show/money .1 push/money .0.6 idle/- sad .1.6 sleep .2' } }
  },
  cof_meeting_2b: {
    things: ['parcel@og2:699,117,134'], m: 'r idle ? look .1.4 show/paper ... .1.6 idle/- .1 again',
    after: { 0: { things: ['bin@og2:652,132,131'], m: 'stand carry/box *34 @670,134 l push .0.6 idle/- cross note .1 home type .2' }, 1: { things: [thing('smoulder', 'og2', 706, 108, { much: 0.3 }), thing('cloud', 'og2', 708, 120, { late: 1.6, lasts: 9, r: 5, cols: ['rgba(216,207,232,0.6)', 'rgba(192,180,216,0.5)'], depth: 700 })], m: 'show/cigarette .0.8 idle/- lean heart .2 clap .1.4 lean zzz .2 again' }, 2: { things: ['parcel@og2:699,117,134-5.3'], m: 'l idle .1 ~show say:1.4 .1.6 ~thumbs .1.4 note .1 loop idle .3 nod .1.4 again' } }
  },
  cof_meeting_2c: {
    view: { x: 580, z: 1.75, y: 94 }, things: [thing('slide', 'og1', 560, 82, { s: 'vampire', depth: 1 })], chantal: '@616,140 l say:2 ~point .0.6 ~show say:1.6 loop say:2 ~point .1.4 again', m: '^-52,4 r ! .1.4 anger .1.6 ? .1 again',
    after: {
      0: { m: 'yell *50 >16 say:1.8 ~point anger yell say:1.4 ~kick .0.6 cross again', chantal: '! .1 ~show say:1.8 note .1 cross .2 again' },
      1: { m: 'phoneup/phone .1.6 note tinker/phone .1.4 show/phone ~thumbs .2', chantal: '.1.6 ? .1.2 scratch .2 again' },
      2: { things: [], m: '@528,143 l reach .0.8 idle note .0.6 *28 off:500,143', chantal: '.1.6 ! r ? .1.4 push .1 ~shrug .2 again' }
    }
  },
  cof_milk_1: {
    // the last carton is in his hand, and Müller's hand on it
    view: { x: 100, z: 1.9 }, m: '^6 l reach .1.4 ! .1.4 anger .1.6 again', bernd: 'r show/milk .1.8 anger .1.6 look/milk .0.6 show/milk .0.8 again', silent: true,
    after: {
      0: { m: 'idle ~show say:1 .1.4 ! .1 sad ... .2 again', bernd: 'show/milk note .0.8 push/milk .2.4 idle/- loop drink/tea heart .1.4 idle/tea .1.2 again' },
      1: { things: [thing('jet', 'og2', 46, 104, { to: 62, fall: 28, col: '#f4f4ef', light: '#ffffff', depth: 130, lasts: 0.9 }), thing('puddle', 'og2', 62, 131, { w: 84, grows: 3, col: '250,250,244', thick: true, depth: 100, replaces: 'path_milk_destroy' })], m: 'push/milk .0.6 cheer/- yell say:2.4 anger cross .2', bernd: 'idle/- ! =-4 sweat look .1.6 shiver sad .2 again' },
      2: { things: ['milk@og2:44,106,108-2.6'], m: 'push .0.35 idle .0.2 push .0.35 idle .0.2 show .0.8 cheer note .1 show/milk heart .1 drink/milk .1.4 again', bernd: 'push/- .0.35 idle .0.2 push .0.35 idle .0.2 point .0.8 ! sad .1.4 say:1 *26 off:296,134' }
    }
  },
  cof_milk_2a: {
    bernd: 'sweat say:1.8 show/coin .1 =3 .0.3 =-3 .0.3 =0 ~point .1 again', m: 'l ? .1.6 cross .1.8 again',
    after: { 0: { things: [thing('coinflip', 'og2', 404, 108, { depth: 900, lasts: 1.8 })], m: '~thumbs say:1 .1.6 cheer note .1.2 drink/cookie .1.4 again', bernd: 'cheer .1.8 look ! sad .0.6 ground .1 sleep .3' }, 1: { m: 'say:1.6 ~shrug *34 off:560,138', bernd: '.1.8 anger say:1.4 ~cross sad .2 again' } }
  },
  cof_milk_2b: {
    bernd: 'push .0.3 idle .0.3 push .0.3 heart say:2 drink/mug .1.4 idle/mug note .1 again', m: 'l anger cross .2 ... .2 again',
    after: { 0: { m: '~point say:1.6 .1.4 sad ~shrug .2', bernd: '.1.6 cheer note say:1.6 push .0.3 idle .2 again' }, 1: { m: '~shrug say:1.4 .1.6 note cross .2 again', bernd: '.1.4 ! .0.8 yell say:1.4 sweat shiver .0.6 *90 off:330,130' } }
  },
  cof_milk_2c: {
    view: { x: 312, z: 1.7, y: 94 }, things: [thing('note', 'og2', 300, 74, { big: true, col: '#ffffff' }), 'camera@og2:288,62,2'], m: 'r look .1.6 ! .1.2 ... .1.6 again',
    after: { 0: { m: 'nod .1 heart cross .1.6 nod .1.4 again', extras: { a: 'clerk1@og2:330,138<' }, a: 'sweat =6 .1 shiver .1.4 =0 .1 again' }, 1: { extras: { a: 'clerk1@og2:326,138<', b: 'hrclerk@og2:348,140<' }, m: 'r ~shrug say:1.4 .1.6 nod .1.4 note .1 again', a: '.1.4 &b say:1.8 ~point .1.4 again', b: '.2.4 nod l say:1.4 .1 again' } }
  },
  cof_juergen_1: {
    juergen: '^14 l say:2.4 heart ~show =18 .0.4 =10 .0.4 =14 say:2 ~cheer .0.6 drink/mug .1 again', m: '^-34 r ... .1.6 sweat look .1.6 again',
    after: { 0: { m: '+headphones .0.8 nod heart .1.4 nod/mug .2 again', juergen: 'say:3 ~show say:3 ~point .0.4 again' }, 1: { m: 'nod .1 sad .1.6 sleep .0.6 idle zzz .2 again', juergen: 'say:3 ~show note =19 .0.5 =9 .0.5 =14 say:3 ~point again' }, 2: { m: 'yell ! say:0.9 *96 off:286,132', juergen: '.0.9 ! ? .1.4 ~shrug drink/mug .2 again' } }
  },
  cof_juergen_2a: {
    m: '+headphones r type/- .1.2 nod .1 type .1 ! l ? .1.6 nod .1.2 again', juergen: 'say:2 ~show say:2 ~point say:1.6 ~shrug again',
    after: { 0: { m: 'l ~thumbs note .1.6 r nod .1 type .2 ! look sad .2', juergen: '.0.8 heart cheer .0.5 push .0.4 idle *34 off:560,138' }, 1: { m: 'l scratch ? .1.4 idle .1.4 ~shrug r type .2', juergen: 'say:1.6 ~cross .0.6 ... l *28 off:560,138' }, 2: { m: 'l sad .0.4 r .0.25 l .0.3 r .0.25 l .1.4 r ? .1 type note .2', juergen: '.1.6 ! sad say:1.4 clap .0.8 idle *18 off:560,138' } }
  },
  cof_juergen_2b: {
    juergen: 'show/laptop heart say:2 ~point say:2 show/laptop .0.8 again', m: 'l ! drink/glass .1 sweat idle/glass .1.6 again',
    after: { 0: { m: 'phone/phone ! say:1.4 *84 off:560,138', juergen: '.1.2 ? .0.8 ~yell say:1.6 look/laptop .2' }, 1: { m: '~point say:2 ... .1 sweat say:1.6 ~cross .1.4 again', juergen: '! ~cross say:2.4 show/laptop say:2 ~point .0.4 again' }, 2: { m: 'l idle .60', juergen: 'say:3 ~point .0.6 ? =8 .1.2 =0 scratch .1 *26 off:330,138' } }
  },
  cof_juergen_2c: {
    things: ['mug@og2:702,117,134', thing('steam', 'og2', 706, 108, { depth: 135, much: 0.3 })], juergen: 'heart say:2 ~show .1 nod .1.4 again', m: 'l ? .1.4 sweat .1.6 again',
    after: { 0: { m: 'show/can anger .0.8 drink/can .0.5 idle/can .0.2 drink/can .0.5 idle/can .0.2 drink/can .0.5 idle/- shiver ! .1 type .0.6 again', juergen: '.1 ! =-10 sweat ~cross .1 *50 off:560,138' }, 1: { things: [], m: 'l drink/mug heart .1.4 idle/mug .1 r loop ... .2 sad .1.6 again', juergen: '*50 @727,139 l .0.2 ^61,-3 sit idle say:3 ~show loop say:3 ~point .1 ~show say:2 .0.6 again' }, 2: { m: 'l cross say:1.2 .2 r reach .0.6 drink/mug ... .1 heart .1.4 again', juergen: '.1.2 note say:1.6 ~shrug =3 .0.3 =-3 .0.3 *28 off:560,138' } }
  },
  cof_loot_1: {
    things: ['toolbox@og2:124,134,137', 'cable@og2:142,115,140'], m: 'l .1 r .0.8 l ! heart .1.4 look .1 again',
    after: { 0: { m: 'l reach .0.5 show/tape note .1 idle/- r .0.6 l ~shrug *34 @196,136' }, 1: { m: 'l reach .0.5 show/ties heart .1.2 idle/- r ~thumbs *34 @196,136' } }
  },
  cof_loot_2a: {
    egon: 'r anger yell say:2 ~point l look .1 push .0.8 idle .1 again', m: 'l sweat .1.6 ~shrug .2 again',
    after: { 0: { m: '~point say:1.4 .1.4 ... .2', egon: '.1.4 ? cross say:1.6 ~cross .1 *30 off:296,134' }, 1: { things: [thing('snippets', 'og2', 196, 133, { w: 30, n: 8, late: 1.6 })], m: '~shrug say:1.2 .1 sweat .2', egon: '.1.4 anger kick .0.5 yell say:1.8 ~kick .0.6 *40 off:296,134' }, 2: { m: 'show/tape sweat say:1.4 .0.6 idle/- sad .2', egon: '.1.4 reach .0.35 idle/tape anger say:1.4 ~point .0.8 l tinker/tape .2 again' } }
  },
  cof_loot_2b: {
    // the dishwasher is at x 58 to 80
    view: { x: 98, z: 1.9 }, things: [thing('jet', 'og2', 64, 109, { to: 74, fall: 20, depth: 130 }), thing('puddle', 'og2', 70, 133, { w: 46, grows: 10, depth: 100 })], egon: '^4,4 kneel r push sweat .1.6 say:1.6 anger push .1.4 again', m: '^30 l ? .1.6 ... .1.4 again',
    after: { 0: { m: 'cheer say:1.2 ~thumbs note r *30 off:290,134', egon: 'push .1 ? sad .1 push zzz .2 again' }, 1: { things: [thing('puddle', 'og2', 70, 133, { w: 46, depth: 100 })], m: 'show/ties .0.8 idle/- ~thumbs .2', egon: 'heart reach .0.6 push/ties .1.4 stand idle/- say:1.6 ~thumbs .1 again' }, 2: { m: 'say:1.2 ? ~show/tape .1.4 note cross .2 again', egon: 'push .1 yell say:1.8 anger push .2 again' } }
  },
  cof_table_2a: {
    shake: 0.08, egon: 'r push =2 .0.4 =-2 .0.4 =2 .0.4 sweat anger yell say:1.6 push .0.8 again', m: '^20 l sweat .1.6 ... r .0.8 l again',
    after: { 0: { m: '~show say:1.4 ~thumbs .0.8 ! sweat look .2 again', egon: '.1.4 ! .0.6 yell say:2 ~point ~kick anger .1 cross .1.4 again' }, 1: { shake: 0.2, m: 'r note *24 off:290,134', egon: '.1 ~cross l reach .0.5 r push/crowbar sweat .1.4 =-3 .0.3 =2 anger .1 again' } }
  },
  cof_table_2b: {
    kevin: 'cheer/saw heart .0.8 idle/saw say:2 ~show .1 again', m: 'l look ! .1.6 ? .1.4 again',
    after: { 0: { m: '~point say:1.6 .1.4 ! look ... .2 again', kevin: '.1.4 scratch .0.8 idea say:1.2 tinker/saw .1.6 again' }, 1: { m: 'clap say:1 cheer .0.5 crouch drink/mug .1.4 idle/mug ... .1.4 drink/mug .1 again', kevin: '.1 heart cheer/- .0.8 crouch idle/mug .1 drink/mug .1.4 note again' } }
  },
  cof_table_2c: {
    things: [thing('wrecktable', 'og2', 139, 138, { replaces: 'ktable' })], chantal: '^-8 r show say:2 heart .0.8 phoneup/phone .1.2 idle/- .0.6 again', m: '^20 l ? .1.6 scratch .1.2 again',
    after: {
      0: { extras: { a: 'lena@og2:106,142>', b: 'torben@og2:216,140<' }, m: '*40 @180,137 l kick .0.4 idle .0.6 ? .1 ~shrug ... .2', chantal: '! .0.6 clap heart say:1.4 clap .1 again', a: '.0.8 clap .1 cheer heart .0.8 again', b: '.1 clap .1.6 ~thumbs again' },
      1: { m: 'cross nod .1 ~point/hammer say:2 nod .1.4 again', chantal: 'phoneup/phone heart .1.4 idle/phone .0.4 phoneup/phone .1.4 ~thumbs again' }
    }
  },
  cof_sticky_1: {
    view: MACHINE, m: '^-6 r reach .0.4 push .0.5 idle .0.3 push .0.5 ! .0.8 anger scratch .1.2 idle again',
    after: { 0: { m: 'tinker/driver .2.6 idle/driver .0.5 tinker/driver .1.6 reach/- .0.5 heart idle/mug .0.8 drink/mug .1.6 again' }, 1: { shake: 0.15, things: [thing('drip', 'og2', 112, 100, { top: 92, depth: 109 })], m: 'kick .0.4 idle ! .0.6 sweat r look .0.8 l *40 @46,132 crouch look .1.4 stand ~shrug ... .2' }, 2: { m: 'sad ~shrug .0.6 *28 @168,136 l idle/tea .0.8 drink/tea ... .1.4 idle/tea sad .1.6 again' } }
  },
  cof_sticky_2a: {
    m: 'l ! .1.4 ... r type .1.6 idle again',
    after: { 0: { things: [thing('sign', 'og2', NOT_CAFE.x, NOT_CAFE.y, { ...NOT_CAFE, depth: 2, late: 1.8 })], m: 'write/paper .1.6 l point say:1.2 idle .1 r type note .2', '+clerk1': '.1.6 anger .0.7 *48 off:560,138', '+clerk2': '.1.5 ~cross .0.6 *48 off:560,138', '+hrclerk': '.1.4 ... .0.5 *48 off:560,138' }, 1: { things: [thing('sweets', 'og2', 690, 132, { depth: 133, late: 2 })], m: 'l ~show say:1.6 reach .0.6 show/chocolate heart .1.4 r drink/chocolate note .1.6 again' } }
  },
  cof_sticky_2b: {
    // the notice is the one that stays from here on (path_sticky_broken)
    view: MACHINE, things: ['pot@og2:130,101,108'], extras: { a: 'clerk1@og2:56,138>', b: 'hrclerk@og2:168,142<' }, a: 'anger say:1.6 ~point cross .1.4 again', b: '.1 cross anger .2 say:1.4 .1 again', m: 'l sweat .1.4 r look .1.6 again',
    after: { 0: { view: MACHINE, m: 'point say:1.4 idle ... .1.4 scratch .2' }, 1: { m: 'yell anger say:2 ~kick cross .1 yell say:1.4 ~point note .1 again', a: '.1 nod .1 yell say:1.4 ~point anger .1 again', b: 'nod .1.6 ~shrug say:1.4 .1 again' } }
  },
  cof_sticky_2c: {
    things: ['cookies@og2:702,117,134'], extras: { a: 'clerk1@og2:640,136>' }, m: 'l drink/tea ? .1.6 idle/tea .1.6 again', gabi: 'sad clap .1 say:1.8 ~show .1.2 again', a: '? =2 .0.8 ... =0 .1.4 again',
    after: { 0: { things: [], m: '~shrug say:1.4 .1.4 ! sad reach .0.6 idle .2', gabi: '.1.4 ... .0.6 reach .0.5 idle/plate say:0.8 l *34 off:560,138', a: '.1.6 ~shrug l *34 off:540,138' }, 1: { m: 'shiver .0.8 scratch/- sad .1 lean .1.4 drink/cookie note .1.2 again', gabi: '.1 sad reach .0.6 idle heart say:1.4 ~thumbs .1.4 again', a: 'sad .1.6 clap .1 idle .1.4 again' } }
  },
  cof_hack_1: {
    view: MACHINE, m: '^36,1 l look ! .1.2 tinker .0.8 idle r .0.6 l idea .1.2 again',
    after: { 0: { m: 'show/usb .0.8 push/usb .0.8 idle/- .0.6 cheer ! note .0.8 *34 @92,125 r reach .0.5 drink/mug +shades heart .2 idle/mug .1 again' }, 1: { things: [thing('zap', 'og2', 116, 88, { depth: 126, late: 1.8, lasts: 2 })], m: 'reach .0.2 cheer .0.2 reach .0.2 cheer .0.2 push .0.2 reach .0.2 push .0.2 idle ! .0.8 shiver sweat .1.4 =8 cross .2' } }
  },
  cof_hack_2a: {
    view: MACHINE, things: [thing('tune', 'og2', 112, 82, { w: 12, depth: 127 })], m: 'r idle/mug note .1 drink/mug .1.4 l .0.8 r again', wichtig: 'r reach .0.5 ? look .1.4 scratch .1 again',
    after: { 0: { m: 'say:1.4 ~show/mug .1.4 note drink/mug .1.4 heart again', wichtig: '.1.2 *30 @100,122 r reach .0.8 heart reach .0.8 ? .1 anger cross .2' }, 1: { m: 'l ~shrug/mug say:1.4 .1.6 r tinker/driver sweat .1.2 idle/mug note .2', wichtig: '.1.4 ! say:1.6 ~point *36 off:-14,138' } }
  },
  cof_hack_2b: {
    view: { x: 130, z: 1.75, y: 106 }, things: [thing('sign', 'og2', 117, 95, { text: ['???', '???'], depth: 110, col: '#5dff8a', paper: '#1c1f2b' })], extras: { a: 'clerk1@og2:60,138> cross', b: 'clerk2@og2:40,140> cross', c: 'plomp@og2:20,138> cross' }, kevin: 'drink/mug ! sad .0.8 idle/mug say:1.4 ~shrug .1 again', m: '^17 l sweat .1.6 scratch .1.2 again', a: 'anger .1 cross .2 again', b: '.1 sad cross .2 again', c: '? cross .2.4 again',
    after: { 0: { things: [thing('sign', 'og2', 117, 95, { text: ['???', '???'], depth: 110, col: '#5dff8a', paper: '#1c1f2b', lasts: 2.4 })], m: 'phoneup/phone .1.6 point .0.6 reach .0.6 idle/phone cheer note .1 idle .1 again', kevin: '.2.4 cheer heart .1 clap .1 again', a: '.2.6 clap heart .1.4 again', b: '.2.8 cheer .1 clap .1 again', c: '.2.6 ~thumbs .1.6 again' }, 1: { view: { x: 146, z: 1.75, y: 106 }, m: 'yell ! say:1.4 ~point .0.6 idle .1 note .2', kevin: '.1 ! yell shiver .1.4 l .0.4 r again', a: '.1.2 ! yell .0.6 *90 off:296,134', b: '.1.2 ! .0.4 *90 off:296,136', c: '.1.4 ! *90 off:296,134' } }
  },
  cof_chewing_1: {
    hrclerk: 'r drink/greenapple .0.35 idle/greenapple .0.25 drink/greenapple .0.35 idle/greenapple .0.25 say:0.8 drink/greenapple .0.35 idle/greenapple .0.4 again', m: '^6 r anger .1 shiver .1 l look .1 r sad .1 again',
    after: { 0: { m: '+headphones .0.6 heart .0.8 l nod ~thumbs .2 nod .1 again', hrclerk: 'drink/greenapple .0.3 idle/greenapple say:1.4 ~show/greenapple .0.4 again' }, 1: { m: 'tinker/ball anger shiver .1.4 idle/ball .0.3 tinker/ball .1.4 again' }, 2: { m: 'l say:2 ~point anger .1 cross .2 again', hrclerk: 'drink/greenapple .0.6 idle/greenapple .1.4 ! .2 ... sad .2 again' } }
  },
  cof_chewing_2a: {
    hrclerk: 'cheer heart .0.6 idle say:2.4 ~thumbs .1 nod .1 again', m: 'l ? .1.6 ! sweat .1.4 again',
    after: { 0: { m: '~cross say:1.6 .1.4 ! sweat ~show .1 sad .2 again', hrclerk: '.1.6 ! .0.6 sad:3 scratch .1.6 yell say:1.2 sad .0.6 *30 off:560,138' }, 1: { view: { x: 92, z: 1.9 }, things: [thing('fridgeopen', 'og2', 17, 121, { bare: true, dark: true }), thing('icicles', 'og2', 18, 94, { w: 17, depth: 121.5 }), thing('icicles', 'og2', 18, 102, { w: 17, depth: 121.5 }), thing('drip', 'og2', 30, 121, { top: 100, every: 0.6, depth: 121.6 }), thing('puddle', 'og2', 32, 130, { w: 44, grows: 8, depth: 100 })], m: 'hide', extras: { me: 'mueller@og2:46,127< tinker/ice' }, me: 'wash .1.6 shiver .0.8 tinker/ice anger .1.4 sad .0.6 again', hrclerk: '~thumbs .1 *34 off:560,138' } }
  },
  cof_chewing_2b: {
    things: [thing('crumbs', 'og2', 698, 117, { w: 26, depth: 136 })], m: 'r idle look ! .1.4 sad show/ball .1.4 idle/- .1 again',
    after: { 0: { m: 'tinker/tape .2.4 show/ball ... .1.6 idle/- ~shrug type .2' }, 1: { things: ['bin@og2:652,132,131', 'candle@og2:664,132,133+1.6'], m: 'stand *24 @672,134 l show/ball sad .1.4 push .0.8 idle/- nod sad .2 nod .1.4 again' }, 2: { things: [thing('crumbs', 'og2', 698, 117, { w: 26, depth: 136, lasts: 0.8 }), thing('cloud', 'og2', 712, 110, { way: [[1, 712], [6, 630]], late: 0.7, lasts: 6, r: 11, grain: 0, cols: ['#e0453a', '#b8362c'], depth: 700 })], m: 'r reach .0.4 yell idle .0.4 yell .0.5 idle ~thumbs note .1.4 type .2' } }
  },
  cof_chewing_2c: {
    things: ['banana@og2:700,117,136'], extras: { s: 'hrclerk@og2:636,136> cross' }, s: 'anger .1.4 drink/muffin .0.8 cross/- .1 again', m: 'r look ! .1.4 l sweat .1.4 ? again',
    after: { 0: { things: [], m: 'l tinker/banana .1.4 drink/banana .1.2 idle/banana .0.8 loop drink/banana .1.4 idle/banana .0.8 again', s: '.2 ? .1.6 sweat .1 =-14 l *34 off:560,138' }, 1: { things: ['bin@og2:652,132,131'], m: 'shiver .0.8 push/paper .0.8 show/banana sweat stand *24 @672,134 l push/banana .0.6 idle/- shiver .1 home type .2', s: 'cross note .3 again' } }
  },
  cof_gossip_1: {
    extras: { g: 'clerk2@og2:400,132>' }, graete: 'l say:2 ~point r .0.4 l say:1.6 ~shrug .0.6 again', g: 'r ! .1.4 nod .1 cheer .0.8 idle .1.4 again', m: 'l idle/glass ? .1.6 =-4 .1.6 ! =0 again',
    after: { 0: { people: { wichtig: 'og2:560,127<' }, m: 'nod say:1.4 cheer note say:0.8 idle .0.6 ! r sweat .2', wichtig: '.0.5 *44 @474,127 l look/watch .1.2 write/paper .2 cross/paper', graete: '.1.4 note say:1 ! *62 off:330,136', g: '.2.4 ! *66 off:320,140' }, 1: { m: 'drink/mug .0.6 r *30 off:560,138' } }
  },
  cof_gossip_2a: {
    wichtig: 'idle heart ~show say:2.4 sweat .1 look .0.8 cross ? .2 again', m: 'r .1.4 sweat .1.6 ~shrug .1.4 again',
    after: {
      0: { m: 'cheer say:1.8 ~show heart .2 ... .1 again', wichtig: '.1.6 ? scratch .1.4 nod say:1.2 write/paper .1.8 ~thumbs idle/- .1.4 again' },
      1: { m: '~shrug say:1.6 .0.8 ! sweat .2 sleep .0.5 idle sad .2 again', wichtig: '.1.4 ... .0.8 ! stand yell say:1.8 anger loop ~point say:3 ~show heart say:3 again' },
      2: { m: '~thumbs say:1.6 .1.6 reach .0.5 show/cookie drink/cookie note .2 again', wichtig: '.1.4 heart cheer say:1.4 push .0.6 idle .1 ~thumbs .2 again' }
    }
  },
  cof_chef_title: {
    view: { x: 122, z: 1.75 }, koch: 'yell/ladle anger say:2 ~point/ladle .0.4 idle/ladle =4 .0.3 =-4 .0.3 =0 yell/ladle say:1.6 again', m: '^14 l ! .1.6 sweat .1.2 ... again',
    after: {
      0: { things: ['soup@eg:64,114,136'], m: 'say:1.6 ~point .1.2 ! sweat .2 ... .2 again', koch: '.1.4 l .0.8 r ! .0.6 anger look/ladle .1.4 cross .2 again' },
      1: { things: ['pudding@eg:63,114,136+2.6', 'pudding@eg:71,114,136+3.2'], m: 'cheer say:1.4 .2.6 heart ~thumbs .2 again', koch: '.1.4 ! reach .0.6 idle heart say:1.6 ~show .1 ~cheer .2 again' },
      2: { m: 'cross note .1.6 scratch ? .1.4 ~shrug again', koch: 'yell/ladle say:2 anger idle/ladle .0.6 ~show/ladle say:1.6 again' }
    }
  },
  cof_premium_hack_1: {
    view: MACHINE, m: '^8 r shiver .0.5 look sad .1.4 reach .0.6 idle money .1.2 anger .1 again',
    after: { 0: { m: 'push .0.15 reach .0.15 push .0.15 reach .0.15 push .0.15 reach .0.15 push .0.15 ! idle .0.8 cross ... .3 sad .3 again' }, 1: { m: 'show/coin sad .0.8 push/coin .0.6 idle/- .1 reach .0.5 drink/mug .0.9 anger sad idle/mug .1.4 again' }, 2: { things: [thing('glow', 'og2', 106, 85, { w: 22, h: 20, col: '242,194,48', a: 0.25, depth: 109, late: 0.9 }), 'mug@og2:110,105,111+0.5-3', thing('spout', 'og2', 112, 101, { top: 96, col: '#f2c230', light: '#fff2b8', depth: 110, late: 1, lasts: 2.9 })], m: 'l .0.4 r reach .1.2 ! .1.6 loop show/mug heart .1 drink/mug .1.4 note again' }, 3: { shake: 0.2, things: [thing('drip', 'og2', 128, 132, { top: 101, every: 0.9, col: '#f2e27a', depth: 127, lasts: 1.6 })], m: 'kick/hammer .0.5 idle/hammer ! .1 crouch .0.6 stand show/coin note money .2 ~shrug again' } }
  },
  cof_premium_hack_2a: {
    m: 'look ! .1.4 l sweat .1 r type .1.6 again',
    after: { 0: { m: 'type .0.2 idle idea .0.6 type say:0.8 .1.6 lean note .1.8 ~thumbs .1.4 again', extras: { a: 'clerk1@og2:640,136>', b: 'lena@og2:616,138>' }, a: '.2 ~thumbs heart .2 again', b: '.2.4 cheer .0.6 idle .2 again' }, 1: { things: ['camera@og2:664,64,2'], m: 'shiver sweat .1.2 l look .0.8 r scratch sweat .1.6 type .0.6 again' } }
  },
  cof_premium_hack_2b: {
    view: MACHINE, egon: 'r look/paper .1 l show/paper anger say:2 ~point/paper .0.8 r cross .1 again', m: 'l ! sweat .1.6 scratch .1.4 again',
    after: { 0: { m: '~point say:1.8 .1 ~shrug .2 again', egon: '.1.6 scratch ? .1.4 nod say:1.4 ~shrug .0.8 r push .1 idle heart .1.4 again' }, 1: { m: '*16 =20 .0.1 =44 sweat r *48 off:290,134', egon: 'l look/paper .1.6 ? .2 r ~kick .1 again' } }
  },
  cof_iot_fail_2a: {
    extras: { b: 'neighbour@og2:662,134>' }, things: ['pile@og2:702,117,134'], b: 'anger show/paper say:2.4 ~point/paper .0.6 again', m: 'l ... .1.8 cross .1.8 again',
    after: {
      0: { things: ['pile@og2:702,117,134'], m: 'phone/phone say:1.6 ~point/phone .0.6 idle/- note .2 l .1.4 cross .2', b: '.0.7 ! .0.4 *70 off:560,138', line: { floor: 'og1', x: 152, y: 132, w: 100 }, extras: { h: 'neighbour@og1:190,138< hidden', e: 'egon@og1:120,138> hidden *60' }, h: '.2.8 back *50 @168,136 l idle .0.6 ! sweat .0.5 yell say:2 shiver .2 again', e: '.3.8 back @142,138 yell/cutters anger say:2 ~point/cutters .0.4 again' },
      1: { m: 'show/manual say:3 ~point/manual look/manual say:3 .0.6 again', b: 'cross .2 look zzz .1.4 sleep zzz:4 .4 again' }
    }
  },
  cof_iot_fail_2b: {
    view: { x: 130, z: 1.8, y: 106 }, things: [thing('puddle', 'og2', 130, 136, { w: 190, depth: 100 }), thing('smoulder', 'og2', 138, 98, { much: 0.3 })], extras: { b: 'neighbour@og2:132,127< look/cable' }, b: 'sad scratch .1.4 look/cable sad .1.2 ~yell/cable say:1.6 again', m: '<14 r idle/can ... .1.6 drink/can .1 idle/can .0.8 again',
    after: { 0: { extras: { k: 'kevin@og2:60,138>' }, m: '~point/can say:1.6 note .1.4 drink/can .1.4 idle/can again', b: '.1.4 ! yell say:1.8 anger ~kick .0.6 cross sad .2 again', k: '.1.6 cheer note .0.8 clap .1 idle .1 again' }, 1: { m: '~shrug/can say:1.4 .1 drink/can note .1.6 idle/can .1 again', b: '.1.4 look sad .1.4 scratch .1 huddle .3 again' } }
  },
  cof_descaling_1: {
    view: MACHINE, things: [thing('drip', 'og2', 116, 100, { top: 95, every: 1.2, col: '#6b4a2f', depth: 110 })], shake: 0.06, m: 'r look .1.6 ... .1 scratch .1.2 ? again',
    after: {
      0: { extras: { a: 'clerk1@og2:222,136< hidden', b: 'lena@og2:238,139< hidden' }, things: [thing('sign', 'og2', 119, 97, { text: ['DEFEKT', 'BROKEN'], depth: 111, late: 2.2 })], m: 'write/paper .1.6 reach .0.6 idle note *54 off:286,134', a: '.2.4 back *42 @146,142 l ! sad .1.6 *20 off:296,136', b: '.2.4 back *42 @170,140 l sad .1.4 ~shrug .0.8 *20 off:296,138' },
      1: { extras: { a: 'clerk1@og2:52,138>', b: 'plomp@og2:32,140>', c: 'hrclerk@og2:12,138>' }, m: 'push .0.6 idle .1 ! l sweat ~show .1.6 ~shrug .1 sad .1 again', a: '.1.4 anger yell say:1.6 cross .1.6 again', b: '.1.8 cross .1 anger ~kick .1.6 again', c: '.2 yell say:1.4 ~point .1.6 again' },
      2: { m: 'cross look .3 ... .3 zzz .2 reach .0.5 drink/mug .0.8 sad idle/mug .2', things: [thing('drip', 'og2', 116, 100, { top: 95, every: 1.2, col: '#6b4a2f', depth: 110 })] }
    }
  },
  cof_descaling_2a: {
    view: MACHINE, extras: { a: 'clerk1@og2:94,126> drink/mug' }, things: [thing('jet', 'og2', 90, 100, { to: 64, fall: 24, col: '#6b4a2f', light: '#9a6a3a', depth: 130, late: 1.6, lasts: 0.8 })], a: 'drink/mug .1 l ! .0.6 shiver .0.6 yell/mug anger say:2 scratch/mug .1.4 shiver .1 loop r yell/mug say:1.6 shiver sad .1.6 again', m: '^10 l .1.6 ! sweat .1.6 again',
    after: { 0: { things: [], m: 'r note .1.4 l ~shrug say:1.2 .2 r note .1 again', a: '.1.6 shiver .0.6 idle/- *46 @250,140 hide' }, 1: { things: [], m: '~show say:1.8 ~thumbs .1.6 note cross .2 again', a: '.1.6 ? look/mug .1 drink/mug .1 ... nod .0.8 ~thumbs/mug heart .1.4 again' } }
  },
  cof_descaling_2b: {
    egon: 'show/paper anger .0.8 yell/paper .1.4 show/paper say:2 l .0.8 r again', m: '^12 l sweat .1.6 ~shrug .1.4 again',
    after: { 0: { m: '~point say:1.4 .1 ... .2', egon: '.1.4 nod anger .0.8 *44 off:560,140' }, 1: { m: 'sad ~show say:1.6 .1 look .2 again', egon: '.1.6 cross ~shrug say:1.6 .0.8 idle/- ~cross .1 again' } }
  },
  cof_descaling_2c: {
    m: 'scratch .1 shiver sweat .1 sad .1.4 type .0.6 again',
    after: { 0: { m: '~thumbs say:1 cross ... .1.4 shiver .0.6 cheer .0.6 sweat .1 again' }, 1: { view: { x: 366, z: 1.7 }, extras: { me: 'mueller@og2:448,127< drink/glass' }, m: 'hide', me: '.0.7 idle/glass .0.25 drink/glass .0.7 idle/glass .0.25 drink/glass .0.7 idle/- ! sweat .0.4 *72 @300,132 @280,122 hide' } }
  },
  cof_spill_2a: {
    things: [thing('box', 'og2', 698, 117, { depth: 134 })], m: 'r idle ? reach .0.8 show/sippy ! .1.4 ... .1 idle/- .0.8 again',
    after: { 0: { things: ['bin@og2:652,132,131'], m: 'show/sippy anger .0.6 l push/sippy .0.35 idle/- .0.4 cross anger .1.6 r type .2' }, 1: { things: [], extras: { a: 'clerk1@og2:640,136>', b: 'lena@og2:618,138>' }, m: 'drink/sippy .1.4 idle/sippy anger .1.4 again', a: 'note cheer .0.6 l say:1 r .1.4 again', b: '.0.8 note r ~point say:1 .1.4 again' } }
  },
  cof_spill_2b: {
    chantal: '+limp r show/paper anger yell/paper say:2 ~point/paper =-2 .0.4 =0 .0.6 again', m: 'l ! .1.6 sweat .1.2 again',
    after: { 0: { m: '~point say:3 ~show say:3 ~cross .0.4 again', chantal: 'cross/paper .2 anger .1.4 ~yell/paper say:1 .0.8 *22 off:296,140' }, 1: { m: 'show/chocolate say:1.2 .0.6 idle/- loop heart .2 nod .1.4 again', chantal: '.1.4 ! reach .0.5 drink/chocolate heart .1.4 idle/chocolate ~point say:1.4 .1 again' } }
  },
  cof_elster_fight_1: {
    view: { x: 118, z: 1.9 }, things: [thing('fridgeopen', 'og2', 17, 121), 'tupper@og2:50,127,131', 'bin@og2:50,132,131.5'], elster: '^12 l reach/- .0.6 r show/tupper .0.4 push/tupper .0.6 idle/- anger yell say:2 ~cross .0.8 cross .1 again', m: '^40 l ! yell say:1.4 ~point .1 cross anger .1.6 again',
    after: { 0: { m: '~shrug say:1.4 sad .2 look .2 again', elster: 'idle/- .1.6 scratch .0.8 ~point say:1.4 cross *36 off:296,138' }, 1: { m: 'yell anger say:1.6 ~kick .1.4 ! ? .1.4 again', elster: 'idle/- .1.2 yell say:2.4 anger shiver .1 scratch sweat .1.4 again' } }
  },
  cof_elster_fight_2a: {
    view: { x: 236, z: 1.9 }, elster: '^152 l look .0.5 ! shiver .0.6 =164 yell say:2 ~point .1 loop scratch sweat .1.4 yell say:1.6 ~point .1.2 again', m: '^66,-12 sit r drink/chocolate .1.4 idle/chocolate ? .1.6 again',
    after: { 0: { m: '~show/chocolate say:1 .0.5 idle/- loop cross sad .2 look .1.4 again', elster: '.1.4 nod .1 ... cross .2 again' }, 1: { m: 'drink/chocolate .0.4 idle/chocolate .0.2 drink/chocolate .0.4 yell/chocolate note .0.8 ~thumbs/chocolate .1 loop drink/chocolate heart .1.4 idle/chocolate .1.6 again', elster: '.0.9 ! yell shiver .0.6 *88 off:296,134' } }
  },
  cof_elster_fight_2b: {
    view: { x: 118, z: 1.9 }, things: [thing('fridgeopen', 'og2', 17, 121), thing('note', 'og2', 28, 102, { col: '#ffb3c7', depth: 121.5 })], m: '^20 l reach .0.6 look ! .1.4 anger ~kick .1.4 again',
    after: { 0: { things: [thing('fridgeopen', 'og2', 17, 121), thing('note', 'og2', 28, 102, { col: '#ffb3c7', depth: 121.5 }), 'tupper@og2:48,106,111', thing('note', 'og2', 45, 97, { col: '#f2e27a', depth: 111.5, late: 2.4 })], m: 'l write/paper anger .2 reach .0.8 idle/- ~point note .2' }, 1: { things: ['milk@og2:44,106,111', 'tupper@og2:56,106,111', 'muffin@og2:69,106,111', 'bottles@og2:81,106,111', ...[[40, 1.2], [52, 3.2], [65, 5.2], [77, 7.2]].map(([x, late]) => thing('note', 'og2', x, 109, { depth: 111.5, late }))], m: '@58,126 l write/paper .0.8 reach .0.6 @70,126 l write/paper .1 reach .0.6 @82,126 l write/paper .1 reach .0.6 @94,126 l write/paper .1 reach .0.6 idle/- loop sad .1.4 look .0.6 scratch .1.4 again' } }
  },
  cof_salary_rumor_1: {
    view: { x: 160, z: 1.9, y: 106 }, extras: { a: 'lena@og2:106,137>' }, chantal: 'l say:2 cheer .0.6 ~show money say:1.6 note .1 again', a: '! .1.4 clap .1 idle .1.4 again', m: '^32,2 l ! .1 anger .1.4 cross .1.6 again',
    after: { 0: { m: 'write/paper anger .2.6 look/paper note .0.8 idle/- ~point .0.8 again' }, 1: { m: '*40 =-10 yell anger say:2 ~kick yell say:1.4 .1 sweat look .2 again', chantal: '! r .0.6 sad:3 scratch .2 sad:3 again', a: '! r cross anger .2 ~point say:1.4 again' }, 2: { m: 'tinker/ball anger .1.6 idle/ball .0.8 tinker/ball sad .1.4 *24 r off:290,136', chantal: 'l say:2 note cheer .0.6 idle again' } }
  },
  cof_salary_rumor_2a: {
    wichtig: 'say:1.8 ~show nod .1.4 look/phone .1 again', m: 'l ! sweat .1.4 scratch .1.2 ... again',
    after: { 0: { m: '~thumbs say:0.8 .1 sad look .1.6 kick .0.5 idle anger .2', wichtig: '.0.8 nod *26 off:560,138' }, 1: { m: 'show/paper say:2.4 ~point/paper say:2 heart ~cheer/paper .1 again', wichtig: 'idle/- .1.2 ! =-6 sweat .1.2 ~cross say:1.4 money ~thumbs .1 again' } }
  },
  cof_salary_rumor_2b: {
    m: 'look ! .1.4 sad scratch .1.4 type .0.8 again',
    after: { 0: { view: { x: 96, z: 1.9 }, extras: { hr: 'hrclerk@og4:90,132> sit', me: 'mueller@og4:140,138<' }, m: 'hide', me: 'nod .1.2 sad ~show say:1 nod .1.4 again', hr: 'say:2 ~point write/paper .1 idle/- say:1.6 again', shots: ['og4:114,110,2.1+0-9'] }, 1: { m: 'cross lean .1.6 note .1.6 ... l .1 ! .0.8 cross anger .2' } }
  },
  cof_markus_flex_1: {
    markus: '^20 r show say:2 ~point heart .0.6 show note say:1.6 cheer .0.6 again', m: '^24 l ... .1.6 look .1 anger .1 again',
    after: {
      0: { m: 'show/ball .0.3 yell .0.4 idle/- note .1 ! r sweat .2', markus: '.0.6 ! scratch yell say:1.4 shiver sad .1.6 scratch .2 again' },
      1: { extras: { a: 'clerk1@og2:46,138>', b: 'lena@og2:164,142<' }, m: '~point say:1.4 .1 cross note .2 again', markus: '.1.4 ! sweat .0.6 scratch say:1 ~shrug .1.4 again', a: '.2 cheer note say:1 .1.2 again', b: '.2.2 clap note .0.8 ~point .1.2 again' },
      2: { things: ['mug@og2:110,105,111+1.9-1.9', thing('spout', 'og2', 112, 101, { top: 96, depth: 110, late: 2.2, lasts: 1.6 })], m: '+headphones .0.8 =8 reach .2 loop drink/mug heart .1.4 idle/mug nod/mug .1.6 again', markus: '.0.7 =-4 loop say:3 ~show say:3 ~point .0.4 ? again' },
      3: { m: 'nod .1.4 sad look .1.4 idle zzz .2 again', markus: 'say:3 ~show money say:3 ~cheer .0.4 again' }
    }
  },
  cof_markus_flex_2a: {
    markus: '+plaster show/paper anger yell/paper say:2 ~point/paper scratch/paper .1 again', m: 'l ... .1.4 cross .1.6 again',
    after: { 0: { m: 'write/pen anger .1.4 idle/- .0.4 r cross anger .2 again', markus: '.1.4 cheer/paper heart note .1 l *36 off:560,138' }, 1: { m: 'show/ball .0.5 tinker/ball note .1.6 again', markus: '.0.4 ! shiver .0.6 *90 off:560,138' } }
  },
  cof_markus_flex_2b: {
    markus: 'show/laptop sweat yell/laptop say:2 ~point/laptop .0.4 show/laptop say:1.4 again', m: 'l ? look .1.6 again',
    after: { 0: { m: '~point ! say:1.6 cheer note .1.2 idle .1 again', markus: '.1.4 ! idle/folder sweat say:1.4 ~cross .0.5 sad *78 off:560,138' }, 1: { m: '~shrug say:1 .0.6 r type .2 note .1 again', markus: '.1.4 ... .0.8 show/laptop say:1.2 ? sad .1.4 =-6 .1 again' } }
  },
  cof_markus_flex_2c: {
    m: 'chat/phone ! .1.4 ... zzz .1.4 idle/phone anger .1 again',
    after: { 0: { shots: ['og1:790,108,2+0-9'], m: 'hide', extras: { me: 'mueller@og1:736,134> idle/mug' }, people: { markus: 'og1:806,132< sit' }, me: '*34 @784,134 show/mug .0.5 idle/- .0.8 nod .0.5 nod sad .1.4', markus: 'l look/phone .1.8 reach .0.4 show/mug heart .0.5 idle/mug reach .0.3 idle/mug .0.2 reach .0.3 idle/mug say:1 ~thumbs/mug .1' }, 1: { m: 'tinker/phone .0.8 show/phone note .0.8 idle/- type .2 l ~shrug .2' } }
  },
  cof_gabi_sad_1: {
    gabi: 'look/stachi sad:3 .1.2 sleep/stachi .1.2 idle/stachi say:1.6 sad:3 again', m: 'r ? .1.4 sad .1.6 ... again',
    after: {
      0: { m: 'idle/mug nod .1.6 zzz sleep/mug .0.6 idle/mug ... .2 again', gabi: 'show/stachi say:3 sad:3 ~point/stachi say:3 heart again' },
      1: { m: 'show/donut say:0.8 sad .0.8 idle/- loop heart .2 ~thumbs .2 again', gabi: '.1.2 ! reach .0.5 drink/donut heart:3 .1.6 idle/donut note say:1.2 drink/donut .1.4 again' },
      2: { m: 'show/can .0.8 idle/- ? .1.6 ! sweat .2', gabi: '.0.9 drink/can .1.2 ! stand shiver .0.6 cheer ! .0.5 *112 @234,142 @262,142 @236,142 off:296,136' }
    }
  },
  cof_gabi_sad_2a: {
    gabi: 'l look .0.6 r show/box say:1.8 ~cross .0.6 l .0.8 again', m: '^12 l ? .1.6 ! .1.2 again',
    after: { 0: { m: 'reach .0.4 tinker/box .1.2 show/box heart note .1.6 idle/box .1 again', gabi: 'idle/- ~thumbs say:1.4 heart .1.4 l .0.6 r again' }, 1: { m: 'reach .0.4 idle/box say:1.6 ~thumbs .2 again', gabi: 'idle/- .1.2 ! cheer heart .0.8 clap .1.2 ~thumbs .1 again' } }
  },
  cof_gabi_sad_2b: {
    view: { x: 420, z: 1.8 }, things: [thing('boxes', 'eg', PARCELS.x, PARCELS.y, { ...PARCELS, depth: 133 })], gabi: 'stand *90 @436,126 cheer/box .0.2 reach .0.15 @420,126 l reach .0.15 idle/box .0.1 r again', wichtig: '^-26 r push .0.3 =2 .0.5 loop push .0.4 yell anger say:2 ~point .0.6 cross .1 again', m: '^-26 r ! sweat =0 .1.4 loop l sweat ~shrug .1 r ? .1 again',
    after: { 0: { m: 'cheer say:0.8 .0.8 *36 @446,143 r reach .0.6 idle/box =-20 .0.6 =0 reach/- .0.6 sweat idle/box .0.6 again', wichtig: '.0.8 anger yell say:2 ~point cross .2 again' }, 1: { m: '~cross say:1 *84 off:330,146', wichtig: '.1.4 ! yell anger say:2 ~kick .1 cross .2 again' } }
  },
  cof_gabi_sad_2c: {
    gabi: 'cheer ! .0.5 idle show/flowers say:2 ? .1.2 sad .1 again', m: 'l ! =6 .1.2 sweat =0 .1.6 again',
    after: { 0: { m: '~shrug say:1.4 .1.6 sad look .2 again', gabi: '.1.4 ! cheer heart .0.6 idle/- r *84 off:290,136' }, 1: { view: { x: 100, z: 1.9 }, m: '*70 @140,128 crouch sweat .4.6 stand look ... .2', gabi: '.0.6 ? r look .1 @86,134 l .0.6 r .0.8 sad say:1 *22 off:-14,138' } }
  },
  cof_machine_broke_2a: {
    view: MACHINE, egon: 'r nod .1.4 look .1 l ~thumbs say:1.6 r .1 again', m: 'l heart .1.6 ~shrug .1.6 again',
    after: { 0: { m: 'show/tape say:1.6 ~point/tape nod/tape .1.2 again', egon: 'show/driver .1 say:1.8 ~point/driver nod/driver .1.4 again' }, 1: { m: 'nod .1.4 heart cross .1.6 again', egon: 'push .0.3 idle .0.3 push .0.3 idle show/drill say:1.8 heart .1 again' } }
  },
  cof_machine_broke_2b: {
    view: { x: 172, z: 1.9, y: 106 }, things: [thing('smoulder', 'og2', 196, 97, { much: 0.5, depth: 113 })], wichtig: '^84 r anger .0.8 look ! .1 shiver .0.8 l clap say:1.8 ~show .1 again', m: '^44 r ! .1.4 ~shrug .1.6 again',
    after: { 0: { m: 'cross say:1.2 .0.6 show .0.3 reach .0.3 show .0.3 reach .0.3 idle heart note .2 again', wichtig: 'l .1 show .0.3 reach .0.3 show .0.3 reach .0.3 idle heart say:1.6 ~point .1 again' }, 1: { extras: { a: 'clerk1@og2:112,138>', b: 'lena@og2:226,140<' }, m: '~thumbs say:1.4 cross .2 again', wichtig: 'l nod ~thumbs .2 again', a: 'clap .1.4 ~thumbs .1.4 again', b: 'clap heart .2 idle .1 again' } }
  },
  cof_machine_broke_2c: {
    view: { x: 676, z: 1.9 }, things: ['cookies@og2:702,117,134', 'candle@og2:732,117,134'], m: 'l lean/cookie .1 drink/cookie .1.2 note lean/- again', wichtig: 'r idle/cookie .1 drink/cookie heart .1.2 say:1.2 again', kevin: 'drink/cookie .0.8 idle/cookie .1 cheer/cookie note .0.8 again',
    after: { 0: { m: 'say:2 ~show .0.8 ~shrug note .1.4 again', wichtig: '.2 cheer note .1 clap .0.8 idle .1 again', kevin: '.2.2 cheer note .0.6 ground .1.4 stand again' }, 1: { m: 'lean heart .2 zzz .1.6 again', wichtig: '=-6 ground loop say:1.8 nod .1.4 again', kevin: '=-20 huddle loop .1.6 nod say:1.4 .1 again' } }
  },
  cof_kevin_learn_1: {
    kevin: 'look ! .1.6 r ~point say:2 ? .1.2 l .0.6 r again', m: 'l .1.6 ... .2 ? .1 again',
    after: {
      0: { m: 'show/manual .0.6 push/manual .0.5 idle/- say:1.4 ~point .1 cross .2 again', kevin: '.1 ! idle/manual .1.4 look/manual sweat *22 @790,136 ground look/manual .3 again' },
      1: { m: 'nod say:1.8 ~cross .1.4 note cross .2 again', kevin: '.1.6 ! heart *30 @874,122 show/torch .1 crawl look/torch .1.4 stand show/torch ? .1 again' },
      2: { things: [thing('flipboard', 'og2', 872, 138, { lines: [['DATEN', '1 2 3', 'MAIL'], ['DATA', '1 2 3', 'MAIL']], depth: 137 })], m: 'r =-4 write/pen .1.4 l ~point/pen say:1.8 r write/pen .1 again', kevin: '=-6 .2 scratch ? .1.4 nod .1.2 idea say:1.6 ~show .1 again' }
    }
  },
  cof_kevin_learn_2a: {
    things: [thing('rolls', 'og2', 829, 80, { depth: 90, replaces: 'path_kevin_explain' }), thing('wind', 'og2', 764, 124, { w: 64, dir: -1, depth: 900 })], kevin: '^-34 r cheer heart .0.8 idle ~show say:1.8 .1 again', m: '^22 l ! look .1.6 heart .1.4 again',
    after: { 0: { m: 'lean heart ~thumbs say:1.4 .1.6 lean zzz .1.4 again', kevin: '.1.4 cheer note .1 clap .1 idle .1.4 again' }, 1: { things: [thing('rolls', 'og2', 829, 80, { depth: 90, lasts: 1.2, replaces: 'path_kevin_explain' }), thing('rolls', 'og2', 826, 120, { depth: 100, late: 1.4 }), thing('snippets', 'og2', 820, 133, { w: 40, n: 20, late: 1.4 }), thing('cloud', 'og2', 840, 106, { late: 0.9, lasts: 2, r: 10, cols: ['#e1e8ee', '#c9cfd6'], depth: 700 })], m: 'l =2 reach .0.4 push anger .0.6 reach .0.4 idle loop .0.6 scratch sweat .1.4 tinker .1.4 again', kevin: '! =-44 loop sad .1.6 look sad .2 again' } }
  },
  cof_kevin_learn_2b: {
    kevin: 'r show/manual say:2.4 ~point/manual .0.6 idle/manual ~thumbs .1.4 again', m: 'l ? .1.6 ! .1.4 again',
    after: { 0: { m: '~cross say:1.2 r type .2 sad .1.6 again', kevin: '.1.2 sad look/manual .1 *26 off:560,138' }, 1: { m: 'lean heart .2 zzz .2 again', kevin: '*34 @640,137 l cross .1.6 again' } }
  },
  cof_kevin_learn_2c: {
    things: ['empty@og2:878,136,133', thing('pic', 'og2', 878, 134, { p: 'chocolates', depth: 133.5, replaces: 'path_kevin_kobold' }), thing('note', 'og2', 891, 128, { depth: 133 })], m: '@866,126 r look ! .1.2 crouch reach .0.6 show/paper heart .1.4 stand idle/- .1 again',
    after: { 0: { things: [thing('pic', 'og2', 878, 136, { p: 'empty', depth: 133, replaces: 'path_kevin_kobold' }), 'chocolates@og2:878,134,133.5-1.2', thing('note', 'og2', 891, 128, { depth: 133 })], m: 'ground drink/chocolate note .1.2 idle/chocolate .0.4 drink/chocolate heart .1.2 yell/- .0.6 idle note .2' }, 1: { m: '@890,122 crouch .1.4 yell say:1.8 cheer note .1 clap .1.4 ~point again' } }
  },
  cof_birthday_cake_1: {
    view: { x: 466, z: 1.9 }, things: [thing('desk', 'og2', 448, 139, { w: 62, depth: 134 }), thing('sign', 'og2', 486, 123, { text: ['BEDIENT\nEUCH!', 'HELP\nYOURSELF!'], depth: 134.5 }), 'chococake@og2:451,123,134.6'], m: '^-8 r ! heart .2.2 l .0.5 r look .1.6 again',
    after: { 0: { m: 'scratch ? .1.4 look .1 cross .0.8 l *28 off:560,138' }, 1: { things: [thing('desk', 'og2', 448, 139, { w: 62, depth: 134 }), thing('sign', 'og2', 486, 123, { text: ['BEDIENT\nEUCH!', 'HELP\nYOURSELF!'], depth: 134.5 }), 'chococake@og2:451,123,134.6-0.6', 'cakecut@og2:451,123,134.6+0.6'], m: 'r reach .0.6 loop drink/chocoslice note .1.2 idle/chocoslice .0.4 drink/chocoslice heart .1.4 again' }, 2: { things: [thing('desk', 'og2', 448, 139, { w: 62, depth: 134 }), thing('sign', 'og2', 486, 123, { text: ['BEDIENT\nEUCH!', 'HELP\nYOURSELF!'], depth: 134.5 }), 'chococake@og2:451,123,134.6-2.6'], m: 'l .0.7 r .0.7 l sweat .0.6 r reach .0.6 carry/chococake *50 off:560,142' } }
  },
  cof_birthday_cake_2a: {
    things: ['empty@og2:702,117,134'], m: 'r idle sweat .1 =3 .0.6 =-3 .0.6 =0 heart .1.4 again',
    after: { 0: { m: '=0 .0.4 sit r look .0.8 loop type .0.6 ... .1.6 look sweat .1.4 again' }, 1: { extras: { c: 'clerk1@og2:640,135>' }, m: '*20 @672,122 r loop lean heart .1.6 cheer note .0.8 lean .1.2 again', c: 'say:1.6 ~show ? .1.6 scratch .1.4 again' } }
  },
  cof_birthday_cake_2b: {
    view: { x: 664, z: 1.8 }, things: ['cakecut@og2:700,117,134'], extras: { i1: 'manager@og2:642,135>', i2: 'cfo@og2:620,138>', i3: 'consultant@og2:598,136>' }, m: 'l drink/chocoslice .0.8 ! idle/chocoslice sweat .2 again', wichtig: 'r ! .0.6 yell anger say:2 ~point .0.8 l .0.4 r cross .1 again', i1: '.1 look .2 again', i2: '.1.4 ? .2 again', i3: '.0.8 ! .2 again',
    after: {
      0: { m: 'show/chocoslice say:1.2 .0.8 idle/- loop sweat .1.8 look .1 heart .1.4 again', i1: '.1 *26 @658,138 reach .0.5 drink/chocoslice note .1.4 ~thumbs/chocoslice .1 again', wichtig: '*20 =-27 .0.6 r cross anger .2 again' },
      1: { m: 'drink/chocoslice .0.6 yell/chocoslice say:1.6 sweat .1 again', wichtig: 'sad scratch .1.6 cross anger .1.4 again', i1: '.1.6 nod .0.6 nod .1.4 again', i2: '.1.8 nod .0.6 nod .1.4 again', i3: '.2 nod .0.6 nod .1.4 again' }
    }
  },
  cof_elevator_2a: {
    view: CABIN,
    shake: 0, markus: 'r push .0.6 l heart say:2.4 ~thumbs .0.4 ~show say:1.6 again', m: 'r ! .1.4 sweat .1.8 again',
    after: { 0: { m: 'l push .0.3 yell say:1 push .0.3 yell say:1 ! .0.4 r sad .1.6 again', markus: '.1.2 note cheer .0.6 say:3 ~show say:3 ~point .0.3 again' }, 1: { m: 'r say:3 ~show say:3 ~shrug .0.3 again', markus: '.1.4 ... zzz .2 look/phone .1.4 anger r push .1 l idle/phone zzz .1.4 again' } }
  },
  cof_elevator_2b: {
    view: CABIN,
    shake: 0.05, technician: 'r push .0.3 reach .0.3 push .0.3 sweat .0.6 l shiver say:1.8 ~shrug .0.6 again', m: 'r ? .1.6 ! .1.2 look .1 again',
    after: { 0: { shake: 0, m: 'show/donut say:0.8 .0.6 idle/- .1 heart ~thumbs .2 ! .0.8 *30 @322,134 r ~thumbs .2', technician: '.1 reach .0.4 drink/donut .1.2 heart .0.8 idle/- r kick .0.5 cheer .0.6 *30 @350,136 l ~thumbs say:1.2 .2' }, 1: { shake: 0, view: { x: 344, z: 1.9, y: 102 }, people: { egon: 'og2:446,136< hidden' }, m: '=-3 l huddle loop ... .2 look/phone .1.4 idle/- ... .1 again', technician: '=3 r huddle loop sad:3 sleep .1.6 idle sad:3 scratch .1 again', egon: '.1.4 back *40 @398,136 l note point say:2 idle ~cheer:1 say:1.6 .2 ~shrug .1.4 again' } }
  },
  cof_elevator_2c: {
    view: CABIN,
    extras: { c1: 'clerk1@og2:338,110< show/key', c2: 'lena@og2:321,108>' }, c1: 'show/key say:1.6 .1.4 nod/key again', c2: '.1 ? .1.6 cross .1.4 again', m: 'r ! .1.2 l .0.8 r sweat .1 again',
    after: { 0: { m: '~cross say:1.2 ~shrug .1.4 sweat .2 l .0.6 r again', c1: '.1.2 cross/- anger .2 ... .2 again', c2: '.1.4 cross anger ~point say:1 .2 again' }, 1: { shake: 0.06, m: 'push .0.25 idle .0.15 push .0.25 idle .0.15 say:1.4 ~point .0.6 cheer ! .0.6 cross note .2', c1: '.2.8 ! heart say:1.2 ~thumbs .2 again', c2: '.3 clap heart .1.6 ~thumbs .1.4 again' } }
  },
  cof_miracle_1: {
    view: MACHINE, shake: 0.05, things: [thing('glow', 'og2', 100, 80, { w: 34, h: 26, col: '255,224,130', a: 0.4, depth: 109 }), 'mug@og2:107,101,110'], m: 'l ? .1 ! =4 .1 heart .1.6 reach .0.5 show/mug .1.4 look/mug again',
    after: { 0: { shake: 0, things: ['mug@og2:132,101,109', 'pen@og2:146,101,109', thing('glow', 'og2', 126, 84, { w: 22, h: 20, col: '255,224,130', a: 0.4, depth: 108 })], m: 'r tinker .0.8 phoneup/phone note .1.2 tinker/- .0.6 phoneup/phone .1.2 look/phone heart .1 again' }, 1: { shake: 0, things: [], shots: ['og5:706,110,1.9+1.8-8'], extras: { me: 'mueller@og5:610,142> hidden *18' }, m: 'show/mug *16 @190,134', me: '.1.6 back carry/mug @694,134 r show/mug say:1.2 .0.8 idle/- ~thumbs .2', people: { wichtig: 'og5:748,126< sit type' }, wichtig: 'type .3.8 idle ! .1.2 reach .0.5 show/mug heart .1.4 drink/mug .1 again' }, 2: { shake: 0, things: [], m: 'drink/mug .1.2 idle/mug heart .1.6 nod/mug .0.8 drink/mug .1.4 idle/mug zzz .2 again' } }
  },
  cof_miracle_2a: {
    view: { x: 676, z: 1.8, y: 100 }, extras: { v1: 'manager@og2:646,135> hidden', v2: 'cfo@og2:626,137> hidden', v3: 'wichtig@og2:606,135> hidden' }, m: '^0,-14 stand l selfie/phone .0.8 phoneup/phone heart .1 selfie/phone .0.8 ! sweat idle/mug .1.4 again', v1: '.1.8 back ! .1 look .1.6 again', v2: '.2 back ? .1 cross .1.6 again', v3: '.2.2 back ... .0.8 cross .1.6 again',
    after: {
      0: { m: 'phoneup/phone .0.8 look/phone heart .1.4 phoneup/phone .0.8 ~thumbs again', v1: 'back ... .1.2 ~shrug .2 again', v2: 'back scratch .1.4 sad .1.4 again', v3: 'back sad scratch .1.6 cross anger .1 again' },
      1: { m: 'cheer/- .1 reach .0.8 l =6 cross .0.8 =-6 cheer .1 =0 sweat .0.6 again', v1: 'back ? .1.6 l *26 @560,138 hide', v2: 'back ... .1.8 l *26 @560,140 hide', v3: 'back cross .0.6 l .0.3 r .0.3 l .0.3 r .0.3 l .0.3 *26 @560,138 hide' }
    }
  },
  cof_miracle_2b: {
    things: ['sachets@og5:716,123,139'], wichtig: 'show/mug heart .0.8 say:1.6 loop push/milk .0.6 idle/mug .0.3 push/mug .0.5 look/mug note .1.2 again', m: 'r heart .1.4 ! .0.8 sad shiver .1.6 again',
    after: { 0: { m: '~point/mug say:1.6 sad .1.2 look sad .1.6 again', wichtig: 'drink/mug .1.2 idle/mug ... say:1.4 ~cross .0.8 type/- .2 idle/mug again' }, 1: { m: '~thumbs heart .0.8 r shiver sad .1.4 l scratch sad .1 r again', wichtig: 'drink/mug .1 heart idle/mug say:1.2 ~thumbs .1 again' } }
  },
  cof_silence_1: {
    view: { x: 150, z: 1.5 }, silent: true, m: 'l look .1.8 r look .1.8 ? .1.4 again',
    after: { 0: { m: 'l reach .0.6 idle/mug r .0.6 l .0.5 r sweat *52 off:292,134' }, 1: { m: 'cross zzz .2.4 lean heart .2.6 ... again' }, 2: { m: '*22 @210,136 look ? .1.2 l .0.8 r shiver .1 *22 @276,132 ! look .1.4 l sweat .1.4 again' } }
  },
  cof_silence_2a: {
    holger: 'r yell ! say:1.4 cheer/mug .0.8 idle/mug note .1.6 again', m: '^10 r cross zzz .0.5 ! cheer .0.3 shiver l sweat .1.8 again',
    after: { 0: { m: 'l show/ball .0.25 yell .0.4 idle/- ! .0.8 note cross .1.6', holger: '.0.5 ! scratch yell say:1.6 idle/- ~point anger .0.8 scratch sad .1.4 again' }, 1: { m: 'push/mug .0.3 +coffeeStain shiver ! .1 idle/- look anger .1.4 scratch anger .1.2 again', holger: '.0.6 cheer note say:1.4 ~point clap note .1.4 again' } }
  },
  cof_silence_2b: {
    m: 'r look .1.4 ? .1 ! scratch .1.4 sweat again', line: { floor: 'eg', x: 826, y: 140, w: 130 }, extras: { w1: 'gabi@eg:780,148<', w2: 'markus@eg:802,150<', w3: 'lena@eg:824,148<' }, things: [thing('fireengine', 'eg', 846, 152, { dir: -1, depth: 152 })], w1: 'wave .1 idle .0.4 again', w2: '.0.4 wave .1 idle .0.5 again', w3: '.0.2 wave .0.9 idle .0.6 again',
    after: { 0: { view: { x: 180, z: 1.9 }, m: 'l *60 @146,134 r crawl ... .1.6 loop ... .2.4 look heart .1.6 again' }, 1: { view: { x: 800, z: 1.7 }, shots: ['eg:800,110,1.7+1-10'], extras: { me: 'mueller@eg:560,146> hidden *84', o: 'security@eg:760,146<' }, m: '*96 off:292,130', me: '.1.2 back @738,148 r look sweat shiver .1 scratch sweat .1.4 again', o: '.3.2 write/clipboard .1.4 ~point/clipboard say:1.8 .0.6 again' } }
  },
  cof_cookie_luck_1: {
    view: { x: 170, z: 1.9, y: 106 }, things: ['sugartin@og2:201,105,109', 'cookie1@og2:208,105,109'], m: '^70 r look ! .1 l .0.7 r heart .1.6 again',
    after: { 0: { things: ['sugartin@og2:201,105,109', 'cookie1@og2:208,105,109-0.5'], m: 'r reach .0.5 show/cookie .0.8 idle/- push .0.5 idle note ~thumbs .2' }, 1: { things: ['sugartin@og2:201,105,109', 'cookie1@og2:208,105,109-0.5'], m: 'r reach .0.5 tinker/cookie .0.8 drink/cookie note .1.2 cheer/- heart .1 idle .2 again' } }
  },
  cof_cookie_2a: {
    things: ['cookie1@og2:706,117,136'], m: 'r look ! .1.2 l .0.8 r ? scratch .1.4 again',
    after: { 0: { things: [], m: 'inspect/cookie .1.8 show/cookie ? .1 l look .0.8 r inspect/cookie .1.4 scratch sweat .1 again' }, 1: { things: [], m: 'tinker/cookie .0.6 drink/cookie heart .1.4 idle note .1.6 lean heart .2 type' } }
  },
  cof_cookie_2b: {
    m: 'l idle/mug .1.2 idea .0.6 show/cookie ! .1.4 look/cookie .1 again', things: [thing('steam', 'og2', 108, 104, { much: 0.25, depth: 110 })],
    after: { 0: { m: 'push/cookie .0.5 drink/cookie heart .1.6 idle/mug .0.8 again' }, 1: { m: 'tinker/cookie .1.6 idle/mug .0.6 drink/mug note .1.4 ~thumbs/mug .1 again' } }
  },
  cof_disaster_1: {
    view: MACHINE, m: 'r shiver .1 look ! .1.4 shiver sweat .1.2 reach .0.5 again',
    after: { 0: { things: [thing('steam', 'og2', 118, 84, { much: 0.5, depth: 110, late: 3 })], m: 'tinker/driver .2.4 push/cable .1 idle/- cheer .0.6 reach .0.5 drink/mug heart .1.4 idle/mug note .1 again' }, 1: { m: '*30 @66,140 ground r tinker/wrap .0.35 ! .0.3 tinker/wrap .0.35 idle/wrap .0.2 tinker/wrap .0.4 heart .0.4 again' }, 2: { shake: 0.25, things: [thing('jet', 'og2', 112, 100, { to: 98, fall: 32, depth: 130, late: 0.5, lasts: 2 }), thing('puddle', 'og2', 96, 133, { w: 44, grows: 4, late: 0.8, depth: 100 })], m: 'kick .0.5 idle ! .0.3 =-10 shiver look sad .1.6 ~kick anger .1.4' } }
  },
  cof_disaster_2a: {
    view: MACHINE, things: [thing('glow', 'og2', 102, 82, { w: 30, h: 24, col: '255,60,40', a: 0.4, depth: 109 }), thing('smoulder', 'og2', 116, 84, { much: 0.3 })], m: '^-16,2 *18 >-4 r ! .1.2 look sweat .1.6 again',
    after: { 0: { things: [thing('glow', 'og2', 102, 82, { w: 30, h: 24, col: '255,60,40', a: 0.4, depth: 109, lasts: 1.8 })], m: '@146,126 push .0.6 show/cable .1.4 idle/- l look .1 ~thumbs sweat .2' }, 1: { shake: 0.1, things: [thing('glow', 'og2', 102, 82, { w: 30, h: 24, col: '255,60,40', a: 0.5, depth: 109 }), thing('steam', 'og2', 102, 104, { dir: -1, much: 1.4, depth: 113, late: 1.4, lasts: 3 })], m: '*12 >8 .0.4 *80 ! <34 shiver sweat r .1.4 cross ... .2' } }
  },
  cof_disaster_2b: {
    view: MACHINE, shake: 0.06, things: ['heart@og2:113,84,110'], m: 'r ! .1.2 ? .1 scratch sweat .1.4 again',
    after: { 0: { shake: 0, things: ['heart@og2:113,84,110'], m: 'reach .0.5 push .0.35 reach .0.5 push .0.35 say:1 heart .0.6 reach .0.5 drink/mug heart .1.4 again' }, 1: { shake: 0.15, things: [], m: 'kick .0.4 idle .0.8 reach .0.6 drink/mug ... .1 ~shrug sad .1.4 again' } }
  },
  cof_disaster_2c: {
    view: MACHINE, m: 'r look ? .1.6 scratch .1.4 ... .1 again',
    after: { 0: { m: 'tinker/wrap .0.3 idle/wrap ! .1 nod/wrap .0.6 tinker/wrap .0.3 idle/wrap .0.3 tinker/wrap .0.3 idle/wrap note .1.2 again' }, 1: { m: '~shrug .1 cross .1.4 l *26 @30,138 hide' } }
  },
  cof_sugar_1: {
    view: { x: 176, z: 1.9 }, things: ['bag@og2:187,127,128'], bernd: '^48,2 r loop r crouch reach/sugar .0.5 idle .0.3 reach/sugar .0.5 idle/- sweat .0.6 l stand say:2 ~cross ? .1.2 again', m: '^-4 r ? .1.6 ... .1 ! again',
    after: {
      0: { m: 'r ~point say:1.2 .1 cross .1.4 sweat .2', bernd: 'stand l .1.2 ! anger ~point say:2 .0.4 idle/bag *22 off:300,138', things: ['bag@og2:187,127,128-3.4'] },
      1: { m: 'r say:1.4 ~show .1.2 show/stapler .0.8 idle/- ~shrug say:1 .1 again', bernd: 'stand l .1.2 idea tinker/phone .1 show/phone say:1.8 ~point/phone nod .1 again' },
      2: { m: 'r ~point say:1.4 .1.4 show/sugar money .1 idle/- nod .1 note .1.4 again', bernd: 'stand l .1.2 cheer heart .0.6 push/sugar .0.4 idle .0.2 push/sugar .0.4 idle/- nod .1 ~thumbs .1.4 again' }
    }
  },
  cof_sugar_2a: {
    bernd: 'shiver .0.8 +foam yell say:1.6 ! =4 .0.2 =-4 .0.2 =4 .0.2 =0 shiver say:1 again', m: 'l ! .1.4 =6 sweat .1.6 =0 again',
    after: { 0: { m: 'cross say:2 ~show/bag money .1.4 note .1 again', bernd: '.1.4 sad huddle clap .1 sad .1.4 nod .0.6 say:1 sad again' }, 1: { things: [thing('snippets', 'og2', 382, 139, { w: 26, n: 14, late: 2 })], m: 'show/bag .0.6 idle/- .1 ... .1.6 ~shrug .1.4', bernd: '.0.8 reach .0.3 tinker/bag .0.5 drink/bag .1.2 heart idle/- ground lean zzz .2 heart .2 again' } }
  },
  cof_sugar_2b: {
    view: { x: 150, z: 1.7, y: 108 }, things: [thing('note', 'og2', 134, 92, { col: '#f4f4ef' }), thing('throne', 'og2', 218, 134, { depth: 130 })], bernd: '^128,8 l sit note .1.4 cheer .0.6 idle .1 say:1.2 again', m: 'r look anger .1.4 cross .1.4 again',
    after: {
      0: { things: [thing('throne', 'og2', 218, 134, { depth: 130, lasts: 1.1 }), thing('throne', 'og2', 218, 141, { depth: 120, down: true, late: 1.1 }), thing('confetti', 'og2', 180, 134, { w: 90, n: 40, top: 52, late: 1.2 }), thing('snippets', 'og2', 190, 137, { w: 70, n: 26, late: 2.4 })], extras: { a: 'clerk1@og2:60,138> hidden *60', b: 'lena@og2:40,142> hidden *60' }, m: '*96 @190,134 push .0.5 cheer note .1 reach .0.4 cheer .0.6 again', bernd: '.0.5 ! .0.5 stand yell shiver .0.6 *60 @252,138 l sad shiver .1.6 scratch again', a: '.1.6 back @166,140 cheer .0.8 reach .0.5 idle/bag note .1 again', b: '.1.8 back @144,144 cheer .0.6 ground reach .0.6 stand cheer .0.8 again' },
      1: { m: '*18 @184,140 knees clap .1 say:1.4 sad .1.4 loop clap sad .1.6 reach .0.5 again', bernd: '.2.6 cross .1.2 push .0.3 idle ~show say:1.4 money .1.6 again' }
    }
  },
  cof_sugar_2c: {
    view: { x: 432, z: 1.8 }, things: [thing('boxes', 'og2', 436, 141, { n: 1, high: 1, depth: 138, replaces: 'path_sugar_dealer' }), thing('sign', 'og2', 446, 125, { text: ['ZUCKER', 'SUGAR'], depth: 139 })], extras: { a: 'clerk1@og2:408,139> show/pen', b: 'hrclerk@og2:390,144> show/paper' }, bernd: '^36,-6 l show/bag say:1.8 ~show/bag money reach .0.6 r .0.6 again', a: 'show/pen .1 reach .0.5 idle/bag note .1.2 again', b: '.1 ~cheer/paper say:1 .1.4 again', m: '^38,2 l ? .1.4 ... .1.6 again',
    after: { 0: { m: '~point say:1.6 .1.8 ! sad ~shrug .1.4 again', bernd: '.1.6 l sweat show/bag .1 money idle/- ~thumbs note .1.4' }, 1: { m: '@426,147 l cross anger .2 r .0.8 l again', bernd: 'l show/bag say:1.6 money reach .0.6 again' } }
  },
  cof_mold_1: {
    view: ATFRIDGE, things: [fridge(), 'yogmould@og2:20,110,108', FURGLOW], m: '^9 l reach .0.5 idle ! .1 look .1.2 =15 shiver .1 =9 again',
    after: {
      0: { things: [fridge({ lasts: 0.5 }), 'yogmould@og2:20,110,108-0.5', { ...FURGLOW, lasts: 0.5 }, thing('sign', 'og2', 27, 110, { text: ['DEFEKT', 'BROKEN'], depth: 109, late: 2.2 })], m: 'push .0.4 idle sweat write/paper .1.2 reach .0.5 idle/- .0.6 *70 off:296,134' },
      1: { things: [fridge(), 'yogmould@og2:20,110,108', { ...FURGLOW, a: 0.55 }, 'furheart@og2:20,101,109+2.6'], m: '=9 show/sugar .0.6 push/sugar .0.8 idle/- .0.6 ! .0.8 ? scratch .1.4 heart .1 shiver again' },
      2: { things: [fridge(), 'yogmould@og2:20,110,108-2.4', { ...FURGLOW, lasts: 2.4 }, thing('steam', 'og2', 36, 106, { much: 1, dir: -1, depth: 113, late: 0.6, lasts: 1.8 }), thing('glow', 'og2', 62, 92, { w: 16, h: 14, col: '120,255,110', a: 0.5, depth: 109, late: 3 })], m: '=9 show/can push/can .0.5 idle/can .0.2 push/can .0.5 =15 ! .0.4 =9 push/can .0.5 idle/- r look sweat .1.6' }
    }
  },
  cof_mold_2a: {
    view: ATFRIDGE, things: [fridge({ late: 0.6 }), 'yogbig@og2:18,110,108+0.6', 'bread@og2:28,101,108+0.6', { ...FURGLOW, late: 0.6 }], m: '^9 l reach .0.7 idle ! .1 loop look ? .1.6 idle .1.2 again',
    after: { 0: { things: [fridge(), 'yogbig@og2:18,110,108', 'bread@og2:28,101,108', FURGLOW, 'furheart@og2:19,101,109+1.4'], m: '~cross say:1.2 .1.2 heart .0.8 shiver ... .1.6 again' }, 1: { things: [fridge(), 'yogbig@og2:18,110,108', 'bread@og2:28,101,108-1.4', 'furbread@og2:28,101,108+1.4', FURGLOW], m: 'point say:0.8 .1.2 cross note .2 cheer note .0.8 again', people: { wichtig: 'og5:748,126< sit' }, line: { floor: 'og5', x: 744, y: 130, w: 110 }, wichtig: 'idle/bread .3 drink/bread .1 ! shiver .0.6 yell/bread anger say:2 look/bread .1 again' } }
  },
  cof_mold_2b: {
    view: ATFRIDGE, things: [fridge({ late: 0.6 }), 'yogmould@og2:20,110,108+0.6', thing('cloud', 'og2', 38, 113, { r: 14, cols: ['#8fd06a', '#5f9a3f'], depth: 700, late: 0.9 })], m: '^9 l reach .0.9 ! cheer .0.3 shiver .1 scratch =16 sad .1 loop scratch .1.2 shiver .1 idle sad .1.4 again',
    after: { 0: { m: 'r scratch .0.4 shiver sad .0.8 sleep .0.4 scratch sad .1 shiver .0.6 again', things: [fridge({ lasts: 0.6 }), 'yogmould@og2:20,110,108-0.6'] }, 1: { things: [fridge(), 'yogmould@og2:20,110,108-1.6', thing('fire', 'og2', 17, 112, { w: 18, h: 20, depth: 113, late: 0.8, lasts: 3 }), thing('smoulder', 'og2', 26, 92, { much: 0.5, late: 2 })], m: '=11 show/can .0.6 yell/can .0.8 push/can anger .2 idle/can .0.8 =16 scratch/- note .1.6 cross' } }
  },
  cof_mold_2c: {
    view: ATFRIDGE, things: [fridge({ bare: true }), thing('village', 'og2', 17, 120, { depth: 109, inside: true })], m: '^10 l reach .0.5 look ! .1.6 crouch look ? .1.6 stand .0.4 again',
    after: { 0: { things: [fridge({ bare: true, blinks: true }), thing('village', 'og2', 17, 120, { depth: 109, inside: true, prays: true })], m: 'stand reach .0.8 idle .0.8 reach .0.8 cheer heart .1 again' }, 1: { things: [fridge({ bare: true }), thing('village', 'og2', 17, 120, { depth: 109, inside: true, lasts: 1 })], m: 'stand show/binbag .0.5 push/binbag .0.8 idle/binbag .0.6 sad look/binbag .1.6 idle/- reach .0.6 idle/milk .1 drink/milk .1.4' } }
  },
  cof_catering_1: {
    view: { x: 740, z: 1.8, y: 108 }, things: CATERING, m: '^-34 r look .1.2 l .0.8 r heart ! .1.4 again',
    after: {
      0: { things: CATERING.slice(1), m: 'r reach .0.5 carry/plate *26 <40 .0.6 *26 =0 crouch reach .0.6 show/paper ! .1.4 look/paper sweat .1.6 stand' },
      1: { things: ['empty@og5:722,121,139', 'empty@og5:740,121,139', 'empty@og5:758,121,139'], m: 'r drink/fish .0.6 drink/muffin .0.6 drink/plate .0.6 heart drink/bread .0.6 +stain idle/- ! look .1.4 sad' },
      2: { extras: { s: 'hrclerk@og5:612,141> hidden' }, m: 'r reach .0.8 idle/mug heart .0.6 *30 l @690,142 ! sweat .2', s: '.1.6 back @662,142 r cross note .1 ~point say:1.4 .1 again' }
    }
  },
  cof_catering_2a: {
    wichtig: 'stand *60 @700,136 look .0.4 *60 @790,136 crouch look .0.6 stand ! say:1.4 sweat .1 again', m: '^-26 r ? .1.4 sweat .1.4 again',
    after: { 0: { m: 'show/paper say:1 .0.8 idle/- ... .2 sweat again', wichtig: '*50 @742,140 l reach .0.3 idle/paper anger .0.8 ~point/paper say:1.6 cross/paper .2' }, 1: { m: 'r show/paper .0.8 drink/paper .1.2 scratch/- .0.6 sweat nod say:1 cross .2', wichtig: '*36 @760,140 l ! .1.8 ... .0.8 nod .1.2 say:1.2 ~thumbs .2' } }
  },
  cof_catering_2b: {
    wichtig: 'r ! .0.8 ~point say:2 ? look .1 cross .1.2 again', m: '+stain l ! sweat .1.6 scratch .1.2 again',
    after: { 0: { m: 'l ~show say:1.6 ~shrug .1.4 note .1.4', wichtig: '.1.4 shiver =-10 ~cross say:1.2 .0.4 *34 l off:330,138' }, 1: { m: '~shrug say:1.4 .0.8 sweat look .2 again', wichtig: '.1.2 anger yell say:2 ~point ~kick .0.4 yell say:1.4 cross .2' } }
  },
  cof_catering_2c: {
    hrclerk: 'r cross .0.8 say:1.8 ~point clap .1 heart .1 again', m: 'l ... .1.6 sweat .1.4 again',
    after: { 0: { m: 'point ! yell say:0.8 .0.8 *92 off:560,138', hrclerk: '.0.6 ! yell l =12 shiver .1 look .1.4 ? again' }, 1: { view: { x: 70, z: 1.9 }, shots: ['og4:84,110,2+0.6-9'], extras: { me: 'mueller@og4:90,132> sit', s: 'hrclerk@og4:70,138>' }, m: 'hide', me: 'type .1.6 look sweat .0.8 type .1.2 zzz .1.6 again', s: 'say:3 ~show say:3 heart ~point again' } }
  },
  cof_bulletin_board: {
    view: MACHINE, things: [thing('drip', 'og2', 118, 101, { top: 98, every: 4.6, fall: 2.4, col: '#6b4a2f', depth: 111 })], m: '^-24 r look .1.8 ... .1.6 scratch .1.2 again',
    after: { 0: { people: { kevin: 'og2:236,134<' }, kevin: '*84 @70,127 r say:2.2 ~show .0.6 cheer say:1.8 ~point idle say:2 again', m: '.0.8 ... .1.6 l .0.8 zzz .1.6 r reach .0.5 idle/mug heart .0.8 loop l ... .1.6 drink/mug .1.2 again' }, 1: { things: [], shots: ['og2:700,108,2+3.3'], extras: { me: 'mueller@og2:690,132> sit hidden' }, m: '=-22 .0.15 =-26 .0.15 =-22 .0.15 =-26 .0.15 anger =-14 reach .0.3 idle/mug ! shiver +coffeeStain .0.6 *90 off:296,134', me: '+coffeeStain .3.2 back idle/mug .0.6 drink/mug heart .1.4 look/mug .1 again' }, 2: { view: { x: 384, z: 1.9 }, m: '^306,8 l *30 >282,8 look .1.6 scratch .1.4 again' } }
  },
  cof_kevin_hack_2a: {
    view: MACHINE, m: 'r reach .0.5 drink/mug ... .1 look/mug sad .1.4 idle/- again',
    after: { 0: { m: 'drink/mug .1.2 sad idle/mug .1.2 zzz .1.4 again' }, 1: { view: { x: 150, z: 1.6 }, things: [thing('boxes', 'ug', 850, 136, { n: 1, high: 1, depth: 140 }), thing('boxes', 'ug', 812, 133, { n: 2, high: 2, depth: 134 })], line: { floor: 'ug', x: 846, y: 134, w: 100 }, people: { kevin: 'ug:848,131>' }, kevin: 'huddle ... .1.6 l look sweat .1.4 r again', m: '*34 @40,138 look .0.8 @236,138 look .0.8 scratch ? sleep .1 idle zzz .2' } }
  },
  cof_kevin_hack_2b: {
    view: MACHINE, things: [HEAT, REDHOT, ...MELTING], m: 'r ! sweat .1 =-12 scratch sweat .1.6 =0 again',
    after: { 0: { things: [{ ...REDHOT, lasts: 1.4 }, thing('smoulder', 'og2', 116, 84, { much: 0.5 })], m: '*60 @140,125 l push .0.5 show/cable .1 idle/- sad look .1.6' }, 1: { things: [HEAT, REDHOT, ...MELTING, thing('alarm', 'og2', 143, 74, { depth: 111, late: 4 })], m: 'reach heart .1.4 l lean .1.4 r reach zzz .1.6 again' } }
  },
  cof_kevin_hack_2c: {
    view: MACHINE, things: [thing('smoulder', 'og2', 118, 84, { much: 0.4 })], kevin: '^-4 scratch ? .1.4 idle say:1.8 ~shrug sad .1 again', m: '^2 l ... .1.6 cross .1.6 r .0.8 l again',
    after: { 0: { m: 'cheer note say:1 ~point .0.6 *34 off:296,134', kevin: '.1 sad look .1.6 tinker/driver .1.6 sad again' }, 1: { m: 'phone/phone say:1.4 idle/- cross note .2 again' } }
  },
  cof_chantal_tiktok_2a: {
    chantal: 'r cheer/smoothie say:1.8 heart .0.6 show/smoothie .1.4 again', m: 'l ! sweat .1.6 ... .1.2 again',
    after: { 0: { m: 'reach .0.5 idle/smoothie .0.6 r push/smoothie .1 idle/- note l ~thumbs .2', chantal: 'idle/- heart .0.8 l phoneup/phone .2 look/phone again' }, 1: { m: 'reach .0.4 drink/smoothie .0.8 shiver .0.5 drink/smoothie .0.8 sad shiver .1 idle/- scratch .1', chantal: 'idle/- clap heart .1.6 say:1.4 ~show .1 again' } }
  },
  cof_chantal_tiktok_2b: {
    view: { ...MACHINE, y: 104 }, things: ['crossface@og2:139,80,111'], m: '^-12 r look ! .1.4 anger cross .1.6 again',
    after: { 0: { things: ['crossface@og2:139,80,111-0.8'], m: '=8 reach .0.8 tinker/paper anger .1 l push/paper .0.5 idle/- note cross .1.6' }, 1: { things: ['crossface@og2:139,80,111', 'stache@og2:142,72,112+1.6'], m: '=8 write/pen .1.6 idle/pen =0 cheer note .1 again' } }
  },
  cof_chantal_tiktok_2c: {
    view: MACHINE, things: PINK, m: '^-24 r look ... .1.4 reach .0.4 idle reach .0.4 idle anger .1 again',
    after: { 0: { things: [...PINK.map(t => ({ ...t, lasts: 1.4 })), thing('snippets', 'og2', 104, 131, { w: 34, n: 16, late: 1.2 })], m: '=-20 reach .0.3 push .0.3 reach .0.3 push .0.3 reach .0.3 tinker/paper anger .1 show/paper heart note .1.6' }, 1: { things: PINK, m: '=-20 push .0.6 idle/mug .0.8 drink/mug .0.6 ! shiver look/mug sad .1.6' } }
  },
  cof_ceo_trap_1: {
    view: { x: 104, z: 1.9 }, wichtig: '^-2 l show/mugs heart say:2 .1.6 again', m: '^-44 r ! .1.2 sweat ? .1.6 again',
    after: { 0: { m: '~point say:1.2 .1.4 sweat .2 again', wichtig: '.1.2 ... idle/mugs .0.8 say:1.6 ~shrug look/mugs .1.4 again' }, 1: { m: 'reach .0.5 show/mug heart say:1 drink/mug .1.4 idle/mug again', wichtig: '.0.6 idle/mug .1.4 note say:1.4 ~thumbs .1.6 again' }, 2: { m: '~cross say:1 .0.4 *58 off:296,134', wichtig: '.1 idle/mugs nod .0.8 r say:1.2 ~thumbs .2' } }
  },
  cof_ceo_trap_2a: {
    things: ['pile@og2:698,117,134', 'pile@og2:699,108,134', thing('note', 'og2', 702, 96, { col: '#f2e27a', depth: 135 })], m: 'r idle ! look .1.4 sad .1.2 scratch .1 again',
    after: { 0: { view: { x: 650, z: 1.8 }, things: ['pile@og2:612,117,134+4'], m: 'stand carry/folder l *30 @634,138 push/- .0.8 idle r note *40 @690,134 sit type .2' }, 1: { m: 'write/paper .1.2 look/paper .0.6 push/paper .0.4 idle zzz .1 write/paper .1.2 anger .0.8 again' } }
  },
  cof_ceo_trap_2b: {
    view: { x: 428, z: 1.8 }, things: [thing('boxes', 'og2', 462, 141, { n: 2, high: 2, depth: 138 })], markus: '^32 l carry/box sweat .1 show/box say:1.8 .0.6 r *14 =52 .0.6 l =32 sad again', m: '^-14 r ? .1.6 idle/mug .1.8 drink/mug again',
    after: { 0: { m: 'r cross note .1.6 heart .1.6 again', markus: 'carry/box anger .1 r *12 @452,139 sweat .1 l @430,138 again' }, 1: { m: 'r *24 <12 ~point say:1 cheer note .1 ~shrug say:1.2 again', markus: 'carry/box .1 l ... sad .1.6 sweat .1 again' } }
  },
  cof_ceo_trap_2c: {
    m: 'look ! .1.2 ? l look .1 r scratch .1.4 type .0.6 again',
    after: { 0: { things: ['chocolate@og2:698,117,134-2.6', 'cookies@og2:710,117,134-3.6'], m: 'r type .0.3 idle .0.15 type .0.3 ! .0.5 sweat .0.8 reach .0.5 idle .0.4 reach .0.6 idle l look .0.8 r sweat type .1 again' }, 1: { m: 'r type .1.8 note .1 ~thumbs say:0.8 .0.6 type .1.8 lean heart .1.4 again' } }
  },
  cof_egon_fix_2a: {
    view: MACHINE, things: [thing('glow', 'og2', 104, 84, { w: 26, h: 20, col: '140,200,255', a: 0.35, depth: 109 })], m: 'l reach .0.5 drink/mug .0.6 ! shiver look/mug .1 ? .1 again',
    after: { 0: { view: { x: 150, z: 1.9, y: 106 }, things: [thing('glow', 'og2', 158, 94, { w: 22, h: 8, col: '255,200,110', a: 0.5, depth: 110, late: 1.4, lasts: 2.4 }), thing('steam', 'og2', 172, 92, { much: 0.6, depth: 113, late: 3.6, lasts: 3 })], m: 'idle/mug *34 @172,124 push/mug .0.6 idle/- .2.6 reach .0.4 drink/mug .0.8 sad shiver idle/mug .1 ...' }, 1: { line: { floor: 'ug', x: 120, y: 132, w: 110 }, people: { egon: 'ug:128,132<' }, egon: 'cheer note say:1.4 .0.6 l look/paper .0.6 r clap note .1 again', m: 'look/paper .1.4 anger show/paper .0.8 ~kick .0.8 look/paper ... .1 again' } }
  },
  cof_egon_fix_2b: {
    view: { x: 114, z: 2.5, y: 102 }, shake: 0.12, things: [thing('pour', 'og2', 116, 95, { to: 101, w: 4, col: '#14161b', light: '#2c2320', gleam: '#d9b48c', wild: 2.8, depth: 113 }), 'spill@og2:110,109,111', 'spill@og2:124,109,111', 'mug@og2:115,106,112'], m: '^-24 r ! .0.8 =-20 look .1.4 sweat .1 =-24 again',
    after: { 0: { view: MACHINE, things: [], shake: 0, people: { egon: 'og2:200,140<' }, m: 'drink/mug .0.7 ! shiver/mug sad .1.4 idle/mug ... .1 again', egon: '.1.4 yell say:1.6 cheer note .1 ~thumbs .2 again' }, 1: { things: [], shake: 0.05, view: { x: 150, z: 1.5 }, m: 'drink/mug .0.8 idle/- ! .0.3 shiver .0.5 cheer .0.2 *120 @250,140 tinker .0.3 @180,140 tinker .0.3 @60,138 tinker .0.3 ! @126,130 cheer .0.2 again' } }
  },
  cof_egon_fix_2c: {
    view: { x: 206, z: 1.55, y: 106 }, things: [RESERVED], egon: '^226,13 l nod ~thumbs heart .1.6 cross .1.4 again', m: '^-38 r heart .1.4 look .1.4 again',
    after: { 0: { m: '~thumbs say:1.2 *40 <20 reach .0.5 drink/mug heart .1.4 nod/mug .1 again', egon: '.1.2 nod say:1.2 ~thumbs .1.6 again' }, 1: { things: [{ ...RESERVED, lasts: 1.2 }], m: '*50 <20 reach .0.6 show/paper say:1 .0.6 idle/- reach .0.5 drink/mug note .1.4 idle/mug', egon: '.1.4 ? ~shrug .1.6 cross' } }
  },
  cof_elster_audit_1: {
    elster: 'r write/clipboard .1 say:2 ~point/clipboard .0.6 look/clipboard .1 again', m: 'l ! .1.4 ... .1.4 ? again',
    after: {
      0: { m: 'show/coin .0.8 push/coin .0.4 idle/- ~thumbs .2 again', elster: '.1.2 ! heart write/clipboard .0.8 say:1.4 ~thumbs .1.4 again' },
      1: { m: 'say:1.2 ~show/mug .1.2 drink/mug ... .1.6 again', elster: '.1.2 nod heart say:1.4 ~show .0.8 write/clipboard .1 again' },
      2: { m: 'yell cheer say:1.4 anger cross .1.6 again', elster: '.1.4 shiver cross/clipboard anger .1 write/clipboard .1.2 say:1.6 ~point/clipboard again' }
    }
  },
  cof_elster_audit_2a: {
    view: MACHINE, m: 'r look ! .1.2 look .1.2 anger .1 again',
    after: { 0: { shake: 0.2, m: 'r =6 kick .0.5 idle .0.25 kick .0.5 idle .0.25 kick .0.6 ! idle scratch =0 .0.4 =4 .0.4 sad cross .1.6' }, 1: { view: { x: 170, z: 1.8 }, shots: ['og1:170,110,2+0.5-10'], m: 'hide', extras: { me: 'mueller@og1:262,140< *20' }, things: ['thermomix@og1:186,117,134'], me: '@212,138 l reach .0.6 idle/mug ! .0.6 sweat r .0.8 l ~show/money .1.4', people: { chantal: 'og1:120,138> idle' }, chantal: '.2.6 *40 @176,139 r ~point say:1.6 anger cross .1.6 note' } }
  },
  cof_elster_audit_2b: {
    things: ['envelope@og2:702,117,134'], m: 'r idle reach .0.5 look/paper .1 ? ... .1.4 show/paper .0.8 idle/- again',
    after: { 0: { m: 'write/paper .1.6 look/paper zzz .1 write/paper .1.4 sad .0.8 again' }, 1: { things: ['bin@og2:652,132,131'], m: 'l push/paper .0.4 idle/- note .0.8 r type .1 ! sweat .0.8 type .1.6' } }
  },
  cof_elster_audit_2c: {
    elster: 'r cross say:1.8 ~point .0.6 look .1.6 again', m: 'l sweat .1.2 look .1 ~shrug .1.4 again',
    after: { 0: { m: 'l .1.4 =-3 reach .0.35 =0 show/mug .0.4 r drink/mug heart .1.4 l idle/mug ~shrug .1.4', elster: 'look .1.2 l scratch .1.4 r ? .1.4 write/clipboard' }, 1: { m: 'nod reach .0.5 drink/mug ... .1.4 idle/mug zzz .1.4 sad again', elster: 'nod heart .1.4 ~thumbs say:1.2 .1 again' } }
  },
  cof_markus_pitch_1: {
    markus: 'r lean say:2 heart show/phone say:1.8 ~point/phone .0.4 again', m: 'l ... .1.6 cross .1.6 zzz again',
    after: { 0: { m: 'nod .1 ? idle .1 nod zzz .1.4 reach .0.5 drink/mug heart .1.4 again', markus: 'say:3 ~show say:2 ~point show/card note .1.4 idle/- .1 again' }, 1: { m: '~point say:1.2 ? .1.4 note .1.6', markus: '.1.2 ! sweat yell anger say:1.8 ~cross .0.4 *56 off:20,140' }, 2: { m: 'idle .2.4 reach .0.5 idle/mug .0.5 *30 off:292,134', markus: '? .1.6 ! nod .1 ~thumbs say:1 nod .1.4' } }
  },
  cof_markus_pitch_2a: {
    m: 'look ! .0.6 type .0.3 ! .0.5 type .0.3 anger .0.6 ! scratch .1 again',
    after: { 0: { view: { x: 800, z: 1.9 }, shots: ['og1:800,110,2.1+0.5-9'], extras: { me: 'mueller@og1:776,138> show/paper' }, people: { markus: 'og1:806,132< sit' }, m: 'hide', me: 'yell/paper anger say:1.6 ~point/paper .0.6 scratch/- sweat .1.4 sleep .0.4 again', markus: '.1 ~show say:2 heart ~thumbs say:2 again' }, 1: { m: 'type .1.6 cheer .0.4 idle .0.6 look/phone ! .0.8 anger idle/- type .1 again' } }
  },
  cof_markus_pitch_2b: {
    markus: 'r say:2 ~cross .0.6 say:2 ~shrug .0.8 again', gabi: 'l ? .1.6 nod .1.4 note again', chantal: 'l .1 note .1.6 ~point say:0.8 .1 again', m: '^26,-2 l ! .1 anger cross .1.8 again',
    after: { 0: { m: '*44 =8 say:1.6 ~point note cross .2', markus: '.1.4 ! l .0.4 r sweat .1 ~shrug look/phone sad .2', gabi: '.2 cheer note .0.8 clap .1.2 again', chantal: '.1.8 ! note ~point .1.4 again' }, 1: { m: 'sleep .0.4 idle .0.6 nod heart .1 r *22 off:286,134', markus: 'say:2 ~shrug .1 again' } }
  },
  cof_markus_pitch_2c: {
    things: ['book@og2:702,117,134'], markus: 'cheer .0.6 ~point say:2 heart .0.6 ~thumbs .1.4 again', m: 'l ... .1.6 r look .1 l ? again',
    after: { 0: { things: [], m: 'look/manual .1.4 ? look/manual .1.4 ... shiver .0.6 idle/manual sad .1 again', markus: 'nod heart .1 l *30 off:560,138' }, 1: { things: ['book@og2:702,117,134-0.9', 'monbook@og2:705,117,134+0.9'], m: 'r reach .0.6 push .0.6 idle .0.6 heart .1.2 l ~thumbs .0.8 r type note .2', markus: '.1.6 ? .1 ~shrug .1 l *30 off:560,138' } }
  },
  cof_gabi_break_1: {
    things: [thing('ficus', 'og2', 84, 134, { depth: 138 })], gabi: '^-22 r crouch look .1.2 sweat ~cross say:1.4 .0.8 again', extras: { ups: 'courier@og2:184,139< carry/box hidden' }, ups: '.1.6 back l .0.8 sweat r .0.8 l ? .1 again', m: '^8 l ! .1.2 ? .1.4 r .1 again',
    after: {
      0: { m: 'l ~point yell say:1.2 .0.6 note .2 again', gabi: '! stand .0.6 anger cross .1.2 *34 @140,142 r reach .0.6 carry/box sweat .0.6 *12 @100,142 anger', ups: 'back ! *40 @170,142 l .1.4 idle/- heart ~thumbs .1 show/clipboard .1.6' },
      1: { m: 'r ~cross say:1.4 .0.6 ~shrug .1.4 l note show/cookie .1', gabi: 'look .2.4 sweat stand heart clap say:1.4 ~show/cookie .1.4', ups: 'back ~shrug .1.4 sad r *24 @292,136 hide' },
      2: { m: 'r ~cross say:1 .0.8 l ~show say:1.2 money .1.2 reach .0.5 drink/mug note .1.4', gabi: 'look .2.2 stand scratch anger .0.6 say:1 reach .0.5 show/mug .0.6 idle/- cross .1.6', ups: 'back .0.6 r *30 @292,136 hide' }
    }
  },
  cof_gabi_break_2a: {
    gabi: 'idle note .1 l say:1.8 ~shrug .0.8 cross .1.4 again', m: 'r ! .1 ? .1.4 anger .1 again',
    after: { 0: { view: { x: 580, z: 1.9 }, extras: { a: 'erna@eg:594,147> idle/box', b: 'jansen@eg:576,146> idle/box', c: 'lady@eg:558,147> idle/box', d: 'courier@eg:624,139<' }, things: [thing('desk', 'eg', 608, 149, { w: 32, depth: 148 }), thing('sign', 'eg', 624, 145, { text: 'DEPOT', depth: 149 }), thing('boxes', 'eg', 642, 146, { n: 4, high: 2, depth: 138 })], m: 'hide ^126,-8 back *40 @539,146 r look/phone zzz .1.4 anger .1', a: 'say:1.6 ~show/box .1.4 again', b: 'cross .2 idle/box .1.4 again', c: 'look ... .2 again', d: '~shrug .1.2 say:1.4 look/clipboard .1.2 idle/- again' }, 1: { m: 'r yell anger say:2 ~kick yell say:1.6 ~point cross .1 again', gabi: 'scratch .1.4 look .1 note say:1.4 ~shrug scratch .1.6 again' } }
  },
  cof_gabi_break_2b: {
    gabi: 'call ! say:1.4 sweat look .0.6 say:1.4 .1 again', m: 'call .1.2 ! l .0.8 r sweat .1.4 again',
    after: { 0: { people: { wichtig: 'og2:560,134> hidden' }, m: 'idle ! .0.6 *96 off:560,138', wichtig: '.3.4 back *34 @634,137 r anger look ? .1.4 l scratch .1' }, 1: { people: { wichtig: 'og2:560,134> hidden' }, m: 'r idle type .0.3 look .0.4 type .6 note .1 lean heart .1.4', wichtig: '.0.4 back *34 @640,137 r look .0.9 nod note ~thumbs .1.2 l @560,138 hide' } }
  },
  cof_gabi_break_2c: {
    gabi: 'r push/chocolate .0.4 idle/- cross anger .0.8 say:1.6 ~point .1 again', things: ['chocolate@og2:702,117,134'], m: 'l ! .1 sweat .1.6 ... again',
    after: { 0: { m: '~shrug say:1.4 ~show .1.4 heart .1 again', gabi: '.1.4 scratch ... .1 push .0.4 idle say:1 ~shrug nod .1.4 again' }, 1: { things: [], m: 'l drink/chocolate .0.8 heart idle/chocolate .0.8 drink/chocolate note .1.4 again', gabi: '.1 ... cross .1 l *28 off:560,138' } }
  },
  cof_descale_absurd_1: {
    view: { x: 128, z: 1.7, y: 106 }, m: 'r look ? .1 push =2 .0.6 =-2 .0.6 =0 reach .0.3 idle .0.2 reach .0.3 idle .0.2 reach .0.3 idle ... again',
    after: {
      0: { m: 'tinker/driver .1.4 idle/driver ! .0.4 reach/- .0.5 drink/mug note .1.2 ~thumbs/mug *34 off:292,136' },
      1: { things: [thing('steam', 'og2', 112, 84, { much: 0.8, depth: 113, late: 1.6 })], m: 'show/bottle push/bottle .1 idle/- shiver r .0.4 l look .0.6 *44 off:292,136' },
      2: { things: [thing('drip', 'og2', 112, 100, { top: 94, every: 1.4, depth: 110 })], m: 'tinker/driver .1.2 look/paper .0.8 anger tinker/driver .1.2 sad look/paper .0.8 tinker/driver sweat .1.2 sleep .0.5 again' }
    }
  },
  cof_descale_absurd_2a: {
    view: MACHINE, things: [thing('sparkle', 'og2', 102, 80, { w: 30, h: 22, depth: 111 })], m: '^-24 r heart .1.4 cheer .0.6 idle look .1.6 again',
    after: { 0: { m: '=-18 reach .0.8 show/mug heart .1 drink/mug .1.4 lean/mug zzz .1.4 drink/mug heart .1 again' }, 1: { things: [thing('sparkle', 'og2', 102, 80, { w: 30, h: 22, depth: 111 }), thing('sign', 'og2', 118, 106, { text: ['AUSSER\nBETRIEB', 'OUT OF\nORDER'], depth: 112, late: 1.6 })], extras: { a: 'clerk1@og2:52,138>', b: 'clerk2@og2:190,142<' }, m: 'write/paper .1 reach .0.6 idle/mug drink/mug note .1.6', a: '.2 ! anger yell say:1.2 ~point cross .1.4 again', b: '.2.4 sad anger cross .2 again' }, 2: { m: '~show/mug say:1.2 .1 show/money money note .1.4 idle/- .1' } }
  },
  cof_descale_absurd_2b: {
    markus: 'show/mug shiver yell/mug say:2 anger ~point/mug look/mug .1 again', m: 'l ? .1.4 sweat .1.6 again',
    after: { 0: { m: 'say:0.6 *84 @560,138 hide .0.5 idle/mug back *60 @636,138 r show/mug .0.7 idle/- .0.3 ~thumbs', markus: 'cross/- .4.2 l ! .0.4 reach .0.5 drink/mug heart .1.4' }, 1: { m: '~show say:1.4 ~thumbs .1.4 ! sweat look .1.4', markus: '.1.4 look/mug ? .1 ! drink/mug heart .1 ~thumbs/mug .1 drink/mug note .1.2' }, 2: { things: [thing('pic', 'og2', 643, 134, { p: 'bin', big: true, depth: 130 })], m: '~point say:1.2 cross .2 r type .1.4', markus: '.1.2 ! l push/mug .0.5 idle/- .0.3 r anger yell say:1.4 ~cross l *54 off:560,138' } }
  },
  cof_descale_absurd_2c: {
    wichtig: 'shiver scratch .0.6 yell/mug anger say:2 ~point/mug .0.5 look/mug shiver .0.8 again', m: '^8 l ! sweat .1.6 scratch .1.2 again',
    after: { 0: { m: 'phone/phone ! say:1 *92 off:560,138', wichtig: '.1 ! yell/mug anger say:2 ~kick .0.4 l yell/mug say:1.4 r .0.6 again' }, 1: { shots: ['og2:128,106,1.9+4.6-10'], extras: { me: 'mueller@og2:98,126> hidden' }, m: 'l ~shrug say:1.4 ! .1.8 sad .1.2 hide', me: '.4.5 back loop wash .1.4 sad idle .0.4 wash .1.6 sweat idle .0.6 again', wichtig: '.1.2 ... .0.6 anger ~point say:1.8 cross .2' }, 2: { m: '~thumbs say:1.2 .1 ! sweat look sad .2', wichtig: '.1.2 ... .0.6 yell anger say:2.4 ~kick yell say:2 ~point again' } }
  },
  cof_swiss_choc_1: {
    view: { x: 160, z: 1.9, y: 106 }, things: ['chocolate@og2:162,94,109'], m: '^20 l look ! .1.2 r .0.7 l heart .1.6 again',
    after: { 0: { things: ['chocolate@og2:162,94,109-0.4'], m: 'l reach .0.5 show/chocolate note .0.8 idle/- r .0.5 l ~shrug *34 @236,134' }, 1: { things: ['chocolate@og2:162,94,109', thing('note', 'og2', 169, 88, { col: '#f2e27a', depth: 110, late: 1.8, replaces: 'path_choc_share' })], m: 'l write/paper .1.2 reach .0.6 idle/- heart ~thumbs .1.4' }, 2: { things: [thing('pic', 'og2', 162, 94, { p: 'chocolate', depth: 109, replaces: 'path_choc_ignore' }), 'camera@og2:140,84,2'], m: 'l cross ... .1 look sweat .1 *36 @132,126 l reach .0.5 idle/mug r *50 off:296,134' } }
  },
  cof_swiss_choc_2a: {
    things: [thing('note', 'og2', 300, 74, { big: true })], elster: 'r reach .0.8 idle sad:3 scratch .1.2 say:1.4 ~show sad again', m: '^22,6 l look sweat .1.6 ... .1 again',
    after: { 0: { m: 'l look .0.8 =2 .0.25 =-2 .0.25 =2 .0.25 =0 sad ~shrug .1.2 r sweat scratch .1', elster: 'r sad scratch .1.4 nod .1 again' }, 1: { m: 'l ~point say:1.4 .0.8 nod .1.2 r ... .1', elster: '.1.2 ! anger nod cross .1.2 ~kick .0.8 write/paper .1.2' } }
  },
  cof_swiss_choc_2b: {
    kevin: 'huddle scratch +choc sad .1.4 sleep shiver .1 idle sad again', elster: 'l look .0.6 r anger say:1.6 ~point .0.6 look .0.8 again', m: 'l ! .1.4 ? .1.4 again', things: [thing('snippets', 'og2', 150, 140, { w: 34, n: 12, depth: 138 })],
    after: { 0: { m: '~cross say:1.8 cross .1.6 ~point say:1 again', elster: 'r .1.6 ... sad cross .2 again', kevin: '.1.2 ! r heart clap .1.4 scratch again' }, 1: { m: '~point say:1.4 cross note .2 again', elster: '.1.2 ! l yell anger say:2 ~point .0.6 cross again', kevin: '.1.2 ! sweat .0.8 stand sad *20 @66,138 l sad look .2' } }
  },
  cof_swiss_choc_2c: {
    things: [thing('pic', 'og2', 162, 95, { p: 'smear', depth: 109, replaces: 'path_choc_ignore' })], egon: '^-6 r reach/driver .0.4 tinker/driver .0.6 anger sweat .0.4 again', m: '^20 l ? .1.6 ~shrug .1.2 again',
    after: { 0: { m: 'l =8 reach/driver .0.4 tinker/driver .0.6 sweat .0.4 again', egon: 'r tinker/driver .1.4 idle/driver nod heart say:1 reach/driver .0.5 again', things: [thing('pic', 'og2', 162, 95, { p: 'smear', depth: 109, replaces: 'path_choc_ignore', lasts: 5 })] }, 1: { m: 'l ~thumbs say:1.2 clap .1.4 idle .1 again', egon: '.1.2 ... say:1 ~shrug/driver tinker/driver .1 heart .1.4 again' } }
  },
  cof_stolen_sandwich_1: {
    view: ATFRIDGE, things: [fridge({ bare: true }), 'milk@og2:19,102,108', 'pastrami@og2:18,120,108', MARKUSNOTE], m: '^10 l reach .0.5 idle ! heart .1.2 r .0.6 l look .1 again',
    after: { 0: { things: [fridge({ bare: true }), 'milk@og2:19,102,108', 'pastrami@og2:18,120,108-0.5', { ...MARKUSNOTE, lasts: 0.5 }], m: 'l reach .0.5 show/pastrami .0.6 drink/pastrami heart .1.2 idle/pastrami ~thumbs/pastrami note drink/pastrami .1.4' }, 1: { things: [fridge({ bare: true }), 'milk@og2:19,102,108', 'pastrami@og2:18,120,108', { ...MARKUSNOTE, lasts: 0.4 }, { ...MARKUSNOTE, col: '#a8d8f0', late: 2.4 }], m: 'l reach .0.4 write/paper .1.4 reach .0.5 idle/- note cheer .0.8 r ~cross note .1' }, 2: { things: [fridge({ bare: true, lasts: 2.2 }), 'milk@og2:19,102,108-1.4', 'pastrami@og2:18,120,108-2.2', { ...MARKUSNOTE, lasts: 2.2 }], m: 'l look .0.6 ~cross reach .0.8 idle/milk .0.4 push/milk .0.4 idle/milk .0.3 r *32 off:296,134' } }
  },
  cof_stolen_sandwich_2a: {
    markus: '^6 r yell anger say:2 ~kick .0.4 shiver sad .1 yell say:1.4 ~cross again', m: '^24 l ! .1.4 ... sweat .1.4 again',
    after: { 0: { m: 'l =12 show/donut say:1 .0.6 idle/- heart .1.6', markus: '.1.2 ! reach .0.3 drink/donut .0.5 idle/donut .0.2 drink/donut heart .1 say:1.2 ~thumbs idle/-' }, 1: { m: 'scratch note .1.2 cross heart .2 again', markus: 'yell say:1.6 sad ground sleep .1.4 scratch sad .1.4 again' } }
  },
  cof_stolen_sandwich_2b: {
    view: { x: 288, z: 1.9 }, egon: 'l drink/bread .0.8 idle/bread say:1.4 ~point/bread note .0.4 again', markus: 'r ! .0.8 shiver anger yell say:1.6 ~point .0.6 again', m: '^0,12 l .1.2 r .1.2 ! again',
    after: { 0: { m: '@334,132 l lean/popcorn .0.8 drink/popcorn note .1 idle/popcorn .0.6 drink/popcorn heart .1 again', egon: 'l yell/bread say:1.4 anger .0.6 drink/bread .1 again', markus: 'r yell say:1.6 anger ~kick .0.6 again' }, 1: { m: 'cheer say:1.6 ~shrug ... .1 sweat ~shrug:0.8 *50 off:420,138', egon: 'l .1.6 ? look/bread .1.4 ...', markus: 'r .1.6 ? .1.2 ... cross .2' } }
  },
  cof_stolen_sandwich_2c: {
    view: ATFRIDGE, things: [fridge(), 'greybread@og2:19,110,108', thing('stink', 'og2', 20, 92, { w: 14, depth: 113 })], m: '^10 l reach .0.5 ! .0.6 =16 shiver scratch .1.2 =10 look again',
    after: { 0: { view: { x: 120, z: 1.6 }, things: [fridge({ lasts: 1.6 }), 'greybread@og2:19,110,108-0.5'], m: 'l reach .0.5 show/greybread shiver .0.5 push/greybread .0.4 *60 @200,128 r push/greybread .0.6 idle/- scratch .0.8 l sad ~shrug .1.4' }, 1: { m: 'phoneup/phone .0.8 tinker/phone .1.2 note cheer/phone .0.8 look/phone sad note .1.4 again' } }
  },
  cof_grinder_2a: {
    view: MACHINE, shake: 0.12, m: '^24 l look .1 scratch anger .1.2 ... .1 again',
    after: { 0: { m: 'l reach .0.5 drink/mug ~shrug/mug .1 note r *32 off:296,134' }, 1: { shake: 0, m: 'l =21 show/tape .0.4 push/tape .0.8 idle/tape .0.3 push/tape .0.8 idle/- =26 look heart ~thumbs .1.6' } }
  },
  cof_grinder_2b: {
    view: { x: 398, z: 1.75 }, extras: { a: 'clerk1@og2:396,137> cross', b: 'clerk2@og2:346,141> cross', c: 'hrclerk@og2:412,142> cross', d: 'plomp@og2:328,138> cross' }, a: 'anger say:1.6 ~point cross .1.6 again', b: '.0.8 l say:1 r anger cross .1.4 again', c: '.1.6 ~kick anger cross .1.6 again', d: 'sad .1 ~yell anger cross .1.6 again', m: '^28 l ! sweat .1.6 ~shrug .1.4 again',
    after: { 0: { m: 'l sweat show/mug say:1 ~thumbs/mug .0.8 sad .1.2', a: '.1.6 reach .0.4 drink/mug shiver .0.8 ... idle/mug .1.4', b: '.1.6 *50 @382,146 idle/mug drink/mug sad .1.4', c: '.1.2 reach .0.4 idle/mug ~shrug/mug .1.4 drink/mug ...', d: '.2 *50 @350,142 reach .0.4 idle/mug drink/mug .1.4' }, 1: { m: 'yell ! .0.3 *96 off:560,138', a: '.0.8 *60 @470,138 yell anger say:1.4', b: '.1 *56 @446,141 yell say:1.4 ~point', c: '.0.9 *58 @424,141 anger cross', d: '.1.2 *40 @400,138 ~shrug' } }
  },
  cof_grinder_2c: {
    view: MACHINE, things: [thing('snippets', 'og2', 60, 132, { w: 120, n: 60, inks: ['#4a2f1c', '#6b4a2f', '#3a2416'] }), thing('cloud', 'og2', 118, 80, { r: 18, cols: ['#8a6a4a', '#6b4a2f'], depth: 700, lasts: 3 }), thing('smoulder', 'og2', 122, 84, { much: 0.4 })], m: '^-26 r ! shiver .1 look .1.4 scratch sweat .1 again',
    after: { 0: { m: 'l .0.4 r .0.4 sweat *18 =10 note *50 off:296,134' }, 1: { m: 'phone/phone say:1.4 idle/- ~shrug .2' } }
  },
  cof_workout_2a: {
    chantal: 'r dance .1.2 cheer heart .0.8 =4 .0.3 =-4 .0.3 =0 again', m: '^4 l shiver sad .1 reach .0.4 shiver ! .0.6 idle sweat .1 again',
    after: { 0: { m: '~show say:1 sad .1 reach .0.4 idle/mug heart .0.8 drink/mug shiver/mug .1', chantal: 'cheer note say:1.2 .0.4 reach .0.5 show/mug .0.6 idle/- ~thumbs say:1.2 heart .1' }, 1: { m: 'shiver anger reach .0.4 shiver .0.4 reach .0.4 sweat shiver/mug .0.8 drink/mug heart shiver/mug .1.4', chantal: 'look ? .1.6 clap .1.4 ~thumbs .1' } }
  },
  cof_elster_razzia: {
    view: ATFRIDGE, things: [fridge({ bare: true }), ...DOCK], elster: '^20 r look/clipboard .0.8 show/yoghurt say:2 ~point/yoghurt .1 anger again', m: '^30 l sweat .1.6 ~shrug .1.4 again',
    after: {
      0: { m: 'l point say:1 =16 .0.2 reach .0.4 idle/yoghurt .0.3 idle/- =30 r note .1 l cross .1.4', elster: 'idle/yoghurt .0.6 ? l look/yoghurt .1 look/- .1.2 r ! ? .1.4 look/clipboard' },
      1: { m: 'l sad ~show .1 tinker .1 idle .0.4 reach .0.5 show/chocolate heart .1.4', elster: 'idle/yoghurt .0.4 push/yoghurt .0.6 look/clipboard .1.2 show/chocolate say:1.4 .0.4 idle/- nod .1.4' },
      2: { things: [fridge({ bare: true }), ...DOCK, thing('pic', 'og2', 20, 138, { p: 'bin', big: true, depth: 134 })], m: 'l cheer say:1.8 ~point anger cross .2', elster: '.1.6 ! ... .0.8 l push/yoghurt .0.6 idle/- .0.4 r write/clipboard anger .1.6' }
    }
  },
  cof_elster_razzia_2a: {
    view: ATFRIDGE, things: [fridge({ bare: true }), ...DOCK], elster: '^20 r show/relic shiver .1 look/relic ? .1.2 say:1.4 ~shrug/relic again', m: '^30 l ! .1.4 scratch .1.4 ... again',
    after: {
      0: { view: { x: 120, z: 1.6 }, things: [fridge({ bare: true, lasts: 2 }), ...DOCK], m: 'l show/binbag .1.2 idle/binbag sad .0.6 r carry/binbag *24 @86,146 @168,146 @292,134 hide', elster: '.0.4 push/relic .0.8 idle/- nod .0.6 *24 @82,146 @168,146 @270,134 hide' },
      1: { m: 'l say:0.8 reach .0.4 r show/relic .4.3 idle/- ? .1.6 shiver', elster: 'show/relic .1.1 idle/- ? .3 shiver .1' },
      2: { things: [fridge({ bare: true }), ...DOCK, thing('cloud', 'og2', 58, 108, { r: 20, cols: ['#8fa05a', '#6a7a3f'], depth: 700, late: 0.8 }), thing('stink', 'og2', 30, 92, { w: 60, depth: 701, late: 1 })], view: { x: 130, z: 1.6 }, m: 'l =24 reach .0.8 ! cheer .0.3 shiver *70 @176,127 scratch sad shiver .1.6 sleep .0.6', elster: '.1 ! yell .0.4 *90 @238,130 reach .0.8 l lean sweat .1.4 shiver' }
    }
  },
  cof_elster_razzia_2b: {
    things: ['certificate@og2:19,102,109'], m: 'l look .1 ! .1 anger scratch .1.4 again',
    after: {
      0: { extras: { e: 'elster@og2:130,138< hidden' }, m: 'r .1.2 show/yoghurt say:1.2 ~show/yoghurt .0.8 idle/- heart .1.4', e: '.0.6 back *34 @70,134 l reach .0.6 look/yoghurt .0.8 nod heart say:1.2 ~thumbs/yoghurt' },
      1: { extras: { e: 'elster@og2:130,138< hidden' }, m: 'write/paper .2.2 r show/paper .1 idle/- cross .1.4 ? ...', e: '.2 back *34 @70,134 l look/paper .1.2 look/paper ... .0.8 push/folder .0.6 idle/folder nod' },
      2: { things: ['certificate@og2:19,102,109-1'], m: 'l reach .0.5 push .0.5 idle r .0.6 note ~shrug .1.4 sweat' }
    }
  },
  cof_elster_razzia_2c: {
    things: [thing('stink', 'og2', 684, 92, { w: 16, depth: 701 }), thing('puddle', 'og2', 690, 134, { w: 22, grows: 8, col: '244,190,205', depth: 100 })], m: '+yogJacket scratch ? .1.2 look ! shiver .1 sad .1.2 loop scratch ? .1.4 look shiver .1 sad .1.2 again',
    after: {
      0: { extras: { a: 'clerk1@og2:560,138> hidden', b: 'lena@og2:560,140> hidden' }, view: { x: 660, z: 1.8 }, m: 'cross sweat .1.2 type .1.6 l ... .1 r again', a: '.1 back *36 @640,138 shiver yell *80 @560,138 hide', b: '.2.6 back *36 @644,140 ! scratch shiver *80 @560,140 hide' },
      1: { people: { kevin: 'og2:612,136>' }, m: 'stand l + show/yogcoat say:1.2 .0.8 push/yogcoat .0.5 idle/- ~thumbs say:0.8 .1 note .1.6 sweat sad', kevin: 'r ? *60 @664,135 r .0.2 reach .0.5 +yogJacket idle/- cheer heart say:1 ~thumbs .1.4 note .1.8 sad shiver .1.2 cross' },
      2: { view: { x: 80, z: 1.9 }, m: 'hide', extras: { me: 'mueller@og2:62,126<' }, shots: ['og2:70,108,2+0-10'], me: 'l wash .1 show/yogcoat shiver .0.9 wash .1 show/paper .0.5 push/paper .0.4 show/yogcoat sad .1.2 again' }
    }
  },
  cof_ceo_maschine: {
    wichtig: 'r look ? .1.2 scratch .0.8 ~point say:1.8 .0.6 cross .1 again', m: 'l ? .1.6 ... .1.4 again',
    after: {
      0: { things: [steamAt(112, 100)], m: 'l tinker/mug .0.8 push/mug .0.2 idle/mug .0.2 push/mug .0.2 cheer/mug .0.6 show/mug say:1.4 .0.4 idle/- sweat', wichtig: 'look .2 ! .1 reach .0.5 drink/mug heart .1.2 cheer/mug say:1.4 ~thumbs/mug .1.4' },
      1: { m: 'reach .0.5 show/mug .0.8 idle/- cross nod .1.6', wichtig: '.1.2 reach .0.4 drink/mug .0.8 nod heart say:1 ~thumbs/mug .1.4' },
      2: { m: '? ~show say:1.4 .1.4 sweat reach .0.6 show/mug .0.6 idle/- sad', wichtig: '.1.4 ... anger say:1.2 ~cross .1.6 reach .0.4 drink/mug .0.8 *26 off:20,140' }
    }
  },
  cof_ceo_maschine_2a: {
    m: 'look ? .1.2 ! scratch .1.4 ... .1 again',
    after: {
      0: { view: MACHINE, shots: ['og2:116,104,2+0-10'], m: 'hide', things: ['thermos@og2:132,101,109+1.2'], extras: { me: 'mueller@og2:146,125<', w: 'wichtig@og2:40,136> hidden' }, me: 'push .0.8 idle .0.6 ~thumbs .0.6 cross .2 nod', w: '.2.4 back *34 @98,126 r look ! .0.6 reach .0.6 drink/mug heart clap/- say:1' },
      1: { view: MACHINE, shots: ['og2:110,104,2+0-10'], m: 'hide', extras: { me: 'mueller@og2:126,125<', w: 'wichtig@og2:96,125> idle/mug' }, me: 'show/mug .0.6 idle/- nod zzz .1.4 nod .1.4 again', w: 'drink/mug .0.8 say:3 ~show/mug say:2 ~point/mug again' },
      2: {}
    }
  },
  cof_ceo_maschine_2b: {
    view: { x: 288, z: 1.8 }, things: [thing('bigmachine', 'og2', 304, 138, { depth: 138 })], elster: '^-2,6 r show/paper anger say:1.8 ~point/paper .0.8 look/paper .0.8 again', m: '^4,10 r ! .1.4 l sweat .1.4 again',
    after: {
      0: { things: [thing('bigmachine', 'og2', 304, 138, { depth: 138 })], m: 'r =11 tinker/driver .2.2 idle/driver note ~thumbs .1.4', extras: { a: 'clerk1@og2:372,140< hidden' }, a: '.2.6 back *34 @350,140 l drink/mug heart .1.2 ~thumbs/mug .1.4', elster: 'l *24 off:150,136' },
      1: { m: 'l ~shrug say:1.6 sweat .1.4 ~show say:1 ... again', elster: 'r yell/paper say:1.8 anger .0.6 write/paper .1.4 cross/paper .1 again' },
      2: { extras: { a: 'clerk1@og2:356,140<', b: 'plomp@og2:376,142<', c: 'lena@og2:394,139<' }, m: 'r ~point say:2 ~show say:2 zzz .0.6 again', elster: 'cross .2 write/paper .1.2 again', a: 'scratch ? .1.6 idle/mug .1 drink/mug .1 again', b: '? .2 look ... .1.4 again', c: 'scratch .1.4 drink/mug heart .1.4 again' }
    }
  },
  cof_ceo_maschine_2c: {
    m: 'look ! .1.2 ? idle .0.6 scratch sweat .1.4 ... again',
    after: {
      0: { view: { x: 580, z: 1.8 }, shots: ['og1:580,110,1.9+0-10'], m: 'hide', things: ['candle@og1:583,126,142', thing('glow', 'og1', 578, 110, { w: 16, h: 16, col: '255,200,110', a: 0.45, depth: 143 })], extras: { c: 'chantal@og1:532,140> show/card', a: 'cfo@og1:549,139> sit', b: 'sarah@og1:611,139< sit' }, people: { markus: 'og1:806,132' }, markus: 'hide', c: 'say:1.6 ~show/card heart .0.8 cheer/card note .1 show/card again', a: 'drink/mug .1.2 heart idle/mug .1.6 again', b: '.0.8 drink/mug note .1 idle/mug clap/- .1.4 again' },
      1: { m: 'type .1.2 l ~cross say:1 .0.6 r cross .1.4' },
      2: { view: { x: 580, z: 1.8 }, shots: ['og1:580,110,1.9+0-10'], m: 'hide', extras: { me: 'mueller@og1:528,140> carry/tray', a: 'cfo@og1:549,139> sit', b: 'sarah@og1:611,139< sit', d: 'wichtig@og1:634,138<' }, people: { markus: 'og1:806,132' }, markus: 'hide', things: ['mug@og1:579,126,142+1.4', 'mug@og1:587,126,142+1.8', 'mug@og1:595,126,142+2.2'], me: 'reach .0.6 carry/tray .0.4 reach .0.6 idle/- say:1 ~show sweat .1.6', a: '.2.4 drink/mug .0.8 idle/mug ? say:1 .1.6 nod', b: '.2.8 drink/mug heart .0.8 idle/mug nod .1.4 nod', d: '.1.6 clap .0.8 ~thumbs heart .1.6 nod' }
    }
  },
  cof_entkalken: {
    view: MACHINE, things: [thing('glow', 'og2', 107, 86, { w: 21, h: 13, col: '255,60,40', a: 0.5, depth: 111 })], m: 'r look .1 ! .0.8 l look sweat .1 r scratch .1 again',
    after: {
      0: { things: ['bucket@og2:132,134,137', thing('drip', 'og2', 112, 100, { top: 94, every: 0.5, col: '#cfd6dc', depth: 110, late: 1.4 }), thing('steam', 'og2', 112, 84, { much: 0.5, depth: 113, late: 2 })], extras: { a: 'clerk1@og2:60,138> idle/mug hidden', b: 'lena@og2:42,141> idle/mug hidden' }, m: 'r =4 push/bottle .0.8 idle/- push .0.4 =0 idle look/phone zzz .2 idle/- ~thumbs .1', a: '.1.6 back look/mug .0.8 cross ... .1.6 again', b: '.2.4 back ~cheer/mug anger .1.6 again' },
      1: { things: [], m: 'r =4 push .2.6 =0 idle ! note l ~shrug .0.8 r reach .0.5 drink/mug .1.4' },
      2: { things: [thing('steam', 'og2', 112, 84, { much: 0.9, depth: 113, late: 1.2 })], shake: 0.06, m: 'r =4 push/bottle .1 =0 idle/- .0.8 reach .0.5 drink/mug .0.6 ! shiver look/mug sad .1.6' }
    }
  },
  cof_entkalken_2a: {
    view: { x: 170, z: 1.6 }, extras: { c: 'chantal@og2:176,138> phoneup/phone *70', k: 'kevin@og2:238,140< *90', a: 'clerk1@og2:60,139> idle/mug' }, c: 'call say:1 .0.3 look/phone .0.3 =16 say:0.8 ~point .0.3 =-10 again', k: 'yell ! .0.5 <16 cheer ! .0.4 >16 again', a: 'drink/mug .0.3 shiver .0.6 cheer/mug ! .0.4 again', m: 'l look .1 r ! .1 sweat look .1.4 again',
    after: {
      0: { m: 'cross note .1 lean heart .2 again', k: 'ground clap .0.3 reach .0.3 clap .0.3 reach .0.3 ! again', c: 'yell say:0.8 ! cheer .0.4 =14 yell say:0.8 =-10 again' },
      1: { things: [thing('sign', 'og2', 151, 90, { text: ['STARK', 'STRONG'], depth: 111, late: 1 })], m: 'reach .1 idle r ~point say:1 .0.8 ... .1.6', c: '*60 @152,134 l selfie/phone .0.8 note look/phone .0.5 r .0.6 again', k: '*80 @196,142 l phoneup/phone .0.6 reach .0.4 drink/mug ! shiver .0.4 again' },
      2: { m: 'l tinker/driver .1.4 idle/driver .0.4 tinker/driver .0.8 idle/- cross .1.6 ...', c: '.1 *30 look/phone zzz .2 idle/- lean .1.4 again', k: '.1.2 lean/- ... .1.6 zzz .1.4 again', a: 'drink/mug .0.8 ... idle/mug lean .1.6 again' }
    }
  },
  cof_entkalken_2b: {
    view: { x: 124, z: 1.7, y: 106 }, things: [thing('smoulder', 'og2', 116, 84, { much: 0.4 })], kevin: 'r show/bag say:1.4 ~point/bag money .1 look .0.6 again', extras: { a: 'clerk1@og2:72,140> idle/mug', b: 'plomp@og2:52,138> idle/mug', c: 'lena@og2:32,141> idle/mug' }, a: 'look/mug sad .1.4 idle/mug ~point/mug .0.8 again', b: 'cross anger .1.8 idle/mug ? .1 again', c: '.0.8 ... .1.6 look/mug .1 again', m: 'l look .1 ! ... .1.4 =4 again',
    after: {
      0: { things: [thing('smoulder', 'og2', 116, 84, { much: 0.4 }), thing('sign', 'og2', 144, 90, { text: ['DEFEKT', 'BROKEN'], col: '#b3261e', depth: 112, late: 0.8 })], m: 'reach .0.8 idle ~shrug say:1 sweat .1.6', a: '.1.4 anger l *26 off:-14,140', b: '.1.8 ~kick l *26 off:-14,138', c: '.2.2 ... l *26 off:-14,141', kevin: '.1.4 ~shrug .1 show/bag .1.6' },
      1: { things: ['toolbox@og2:140,133,138', 'rock@og2:134,101,110+4'], m: 'tinker/driver .1 sweat .0.8 tinker/driver .1 reach .0.5 show ! .0.6 idle/- cheer heart .1.6', a: 'look .2.4 ! .0.6 clap heart .1.4 again', b: 'look ? .2.6 ! clap .1.4 again', c: 'look .2.8 cheer note .1 clap .1 again', kevin: 'look .2.6 ! clap .0.8 ~thumbs .1.4' },
      2: { things: ['kettle@og2:108,101,110', thing('steam', 'og2', 113, 92, { much: 0.4, depth: 113 }), 'coins@og2:88,101,110'], kevin: 'l push/mug .0.5 money reach .0.4 idle/- note .0.4 again', a: '.0.6 show/money .0.6 idle/mug drink/mug shiver sad .1 again', b: '.1.4 show/money .0.6 idle/mug .1.6 again', c: '.2.2 look/card .0.8 ! cheer/card .0.8 idle/mug .1 again', m: 'cross ? .1.4 nod ~shrug .1.6 again' }
    }
  },
  cof_entkalken_2c: {
    view: MACHINE, things: [thing('stink', 'og2', 106, 82, { w: 18, depth: 127 })], m: 'l drink/mug .0.7 shiver sad look/mug .1.2 ... idle/mug .1 again',
    after: {
      0: { things: [thing('drip', 'og2', 112, 100, { top: 94, every: 0.35, col: '#bfe3f2', depth: 110 }), 'bucket@og2:132,134,137'], m: 'push .0.4 idle .0.8 push .0.4 idle .0.6 zzz reach .0.5 drink/mug .0.8 nod ~thumbs/mug .1' },
      1: { extras: { c: 'chantal@og2:176,138< phoneup/phone', a: 'clerk1@og2:60,138> idle/mug' }, m: 'r nod ~show/mug say:1.4 note .1.2 selfie/phone .1.2 idle/mug', c: 'selfie/phone .1.2 heart ~thumbs .1 phoneup/phone .1.4 note again', a: 'drink/mug .0.8 heart shiver idle/mug nod .1.4 again' },
      2: { things: [thing('stink', 'og2', 106, 82, { w: 18, depth: 127 }), 'certificate@og2:146,78,2+1'], extras: { a: 'clerk1@og2:56,138> cross', b: 'plomp@og2:36,141> cross' }, m: 'l ~point say:1.8 ~show say:1.2 cross note .1.4', a: 'anger .1.8 ! scratch .0.8 nod .1.2 clap .1', b: 'sad .2.2 ? nod .1 idle/mug ~thumbs/mug .1' }
    }
  },
  cof_markus_termin: {
    markus: 'r look/mug sad .1.4 tinker/mug .1.4 ... say:1.4 look/mug again', m: 'l ! .1.4 ? .1.6 again',
    after: {
      0: { m: 'write/paper .1.2 ~cross say:1 .0.6 write/paper .1 ~show/paper say:1.2 nod .1 again', markus: 'show/paper say:1.6 .1.4 ! nod .0.8 write/paper .1.2 heart nod .1 again' },
      1: { m: '~shrug say:1 .0.8 r ... .1.6 l sad .1.4', markus: '.1.2 ... nod .1 sad idle/mug *22 off:20,140' },
      2: { m: 'reach/mug .0.8 show/mug say:1.6 idle/- ~point nod .1.6', markus: '? .1.6 reach .0.5 look/mug heart .1 say:1 nod .0.8 ~thumbs/mug .1.4' }
    }
  },
  cof_markus_termin_2a: {
    extras: { a: 'clerk1@og2:194,139< idle/mug', b: 'lena@og2:212,142< idle/mug' }, things: ['paper@og2:150,115,140'], markus: 'r cheer yell say:1.6 heart .0.4 ~point say:1.8 ~cheer .0.6 again', a: 'look ! .1.4 clap .1.4 idle/mug .0.8 again', b: '.0.6 clap note .1.4 ? idle/mug .1.2 again', m: 'l ! .1 sweat .1 scratch .1.4 again',
    after: {
      0: { m: '~show/money say:1.2 money .1.6 ~shrug note .1.4 reach .0.4 drink/mug .1.4', markus: '.1.2 ... .0.8 yell note .0.5 cheer heart say:1.4 .0.4 ~thumbs reach .0.5 idle/-', a: '.2 note clap .2 again', b: '.2.2 note .1.6 clap .1 again' },
      1: { m: 'nod .0.6 cross heart .1 nod .1.2 look/phone ! .0.6 look/phone ... again', markus: 'clap .1.2 ~point say:1.4 heart .1 again', a: 'clap .1.6 phone/phone say:1 .0.6 again', b: 'clap heart .1.8 again' },
      2: { m: '~cross say:1.4 .1 ~point say:1 cross .1.4', markus: '.1.4 ~shrug say:1.2 nod .0.8 ~thumbs .1', a: 'idle/mug ? .2 again', b: 'idle/mug ... .2 again' }
    }
  },
  cof_markus_termin_2b: {
    markus: '^14,-20 r sit sad say:1.4 .0.6 look scratch .1.4 sleep .0.6 sit sad again', m: 'l ? .1.6 ... .1.6 again',
    after: {
      0: { things: ['papers@og2:150,115,140'], m: 'lean/paper ~point/paper say:1.4 .0.8 write/paper .1 ~show/paper say:1 again', markus: 'look .1.4 write/paper .1.2 ! nod .0.8 write/paper .1.2 heart .1 again' },
      1: { m: 'show/mug .0.8 idle/- lean .1.6 nod .1.4 nod heart .1.4 again', markus: '.0.8 reach .0.4 look/mug .0.8 say:2 sad say:2 ~show/mug heart drink/mug .1.2 again' },
      2: { m: '~thumbs say:1 .1 ... .1.4 sweat', markus: '.1.2 look .1.8 stand nod .0.8 l *22 off:20,138' }
    }
  },
  cof_markus_termin_2c: {
    view: { x: 124, z: 1.7, y: 106 }, extras: { a: 'bernd@og2:96,126> idle/mug', b: 'salesman@og2:74,139> idle/mug', c: 'clerk2@og2:52,141> idle/mug' }, a: 'push/mug .0.3 idle/mug .0.3 push/mug .0.6 idle/mug heart nod .1 again', b: 'look/mug nod .1.2 ~cheer/mug .0.8 again', c: 'nod/mug .1 idle/mug sweat .1.2 again', m: '^20,6 l ? .1.4 ... scratch .1.4 again',
    after: {
      0: { extras: { d: 'chantal@og2:160,140<' }, m: 'r ~point say:1.2 .0.8 l ... scratch .1.6 sweat again', d: '! heart .0.8 phoneup/phone .0.8 selfie/phone note .1 cheer/phone say:1 .0.4 again' },
      1: { m: '~cross say:1.8 ~shrug .1.2 ... .1.4', a: '.1.4 sad idle/mug .2 push/mug .0.4 idle/mug', b: '.1.4 ! sad .1.6 look/mug .1 again', c: '.1.6 ... .2 cross anger .1 again' },
      2: { a: 'idle/mug l *26 off:-14,138', b: '.0.3 l *26 off:-14,139', c: 'l *26 off:-14,141', m: 'look .1.4 *28 @118,125 l tinker/driver .1.4 push/paper .0.4 idle/paper .0.2 push/paper .0.4 idle/- heart ~thumbs' }
    }
  },
  cof_kaffeekasse: {
    view: { x: 188, z: 1.8, y: 103 }, things: ['piggy@og2:87,105,110', 'paper@og2:98,105,109'], gabi: '^184,4 l lean say:1.8 ~shrug .0.8 note .1.2 again', m: '^-4,0 l reach .0.5 look/coin ? .1.4 idle/- scratch .1 again',
    after: {
      0: { things: ['piggy@og2:87,105,110', 'paper@og2:98,105,109', thing('sparkle', 'og2', 90, 88, { w: 16, h: 14, depth: 113, lasts: 2 })], extras: { a: 'clerk1@og2:220,138< hidden', b: 'lena@og2:238,141< hidden' }, m: 'l show/card .0.8 push/card .0.6 show/card sweat .0.6 push/coin .0.3 idle/- .0.2 push/coin .0.3 idle/- cross note .1', a: '.0.8 back look ! .1.6 l r .1 l .1', b: '.1 back ! .1 phone/phone say:1.4 again', gabi: '! look .1.6 note .1.4 again' },
      1: { m: 'r ~show say:1 .1 nod .0.8 ? zzz .1.4 nod .1 sad .1.4 again', gabi: '*46 @180,128 l loop say:2 ~point say:2 ~shrug say:2 sad .0.8 say:1.4 again' },
      2: { things: ['piggy@og2:87,105,110', thing('pic', 'og2', 80, 74, { p: 'camera', depth: 110, late: 1.2, replaces: 'path_kasse_kamera' }), thing('coinrain', 'og2', 91, 98, { depth: 128, late: 4 })], m: 'l =-20 reach/driver .1.2 idle/driver ~thumbs .0.8 idle/- =-2 l cross note .1.4', gabi: 'look ? .1 ~cross note .1.4 again' },
      3: { things: ['piggy@og2:87,105,110', thing('coinrain', 'og2', 91, 98, { depth: 128, late: 0.6, lasts: 2 })], m: 'l push/coin .0.4 idle/coin .0.2 push/coin .0.4 idle/coin .0.2 push/coin .0.4 idle/- ~shrug .1.4 ...', gabi: 'look .1 heart nod .1.8 again' }
    }
  },
  cof_kaffeekasse_2a: {
    m: 'l look .1.4 r sad .1.2 scratch .1.4 l again',
    after: {
      0: { m: 'r write/paper .1.2 look/paper sad .1.2 l ~show/paper .1.6 r sad' },
      1: { view: { x: 146, z: 1.9, y: 106 }, shots: ['og2:146,106,1.9+0-12'], m: 'hide', things: [thing('pic', 'og2', 148, 105, { p: 'tin', depth: 112, late: 0.7 }), thing('coinrain', 'og2', 152, 97, { depth: 128, late: 4.6, lasts: 1.2 })], extras: { me: 'mueller@og2:130,126>' }, people: { kevin: 'og2:246,132<' }, me: 'reach/tin .0.7 idle/- .0.5 ~thumbs .0.6 *36 @108,126 l note .1.6 cross', kevin: '.1.2 *46 @174,128 l look ! .1 reach .0.4 idle/money sweat .0.4 heart nod .1.4' },
      2: { m: '~shrug say:1.2 nod .2.4 show/money .0.8 idle/- ~thumbs .1' }
    }
  },
  cof_kaffeekasse_2b: {
    view: { x: 572, z: 1.8 }, things: [slideAt('watched'), 'camera@og1:606,60,2'], extras: { a: 'lena@og1:549,139> sit', b: 'markus@og1:611,139< sit' }, chantal: '^-34,0 r ~point say:2 anger .0.6 show/paper say:1.6 idle/- again', m: '^52,0 l ... sweat .1.8 scratch again', a: 'look .1.6 ? write/paper .1.4 idle/- again', b: 'look/phone zzz .2 idle/- look .1 again',
    after: {
      0: { m: '~point say:1.4 ~thumbs .1.6 note', chantal: '? .1.4 ! heart cheer .0.8 write/card .1 show/card note say:1.4 again', a: 'clap .1.6 idle .1 again', b: 'look/phone .1 ~thumbs .1.4 again' },
      1: { m: 'show/cable .0.8 say:1.2 ~shrug/cable .1.4 note', chantal: '? .1.2 ! ... anger ~point say:1.6 cross .1 again', a: '! .1 cheer note .1.2 clap .1 again', b: '? .1 ! note .1 cheer .0.8 again' },
      2: { m: 'cross .2 zzz sweat .2 again', chantal: 'say:3 ~point say:3 ~show/paper .0.5 again', a: 'lean zzz .2.6 again', b: 'lean zzz .1.8 look .0.6 again' }
    }
  },
  cof_kaffeekasse_2c: {
    things: ['piggy@og2:87,105,110'], extras: { a: 'gossip1@og2:198,139> idle/mug', b: 'gossip2@og2:218,141< idle/mug' }, view: { x: 160, z: 1.6 }, a: 'say:1.6 l ~point/mug .0.4 r say:1 ... again', b: '! .1 look .0.8 say:1.2 note .0.6 again', m: 'r ! .1.4 sad l .0.8 r anger .1.2 again',
    after: {
      0: { m: '*24 @166,138 r ~show say:2 ~point say:1.4 ... again', a: 'l look .1.6 nod heart .1.6 again', b: 'look .1.6 cross ? ~cross .1.4 again' },
      1: { m: 'l reach .0.5 drink/mug .1.2 idle/mug r ~shrug/mug .1 l lean/mug zzz .2 again', a: 'say:1.4 ~point .0.8 again', b: '.1 note .1 say:1 again' },
      2: { extras: { g: 'gabi@og2:74,138>' }, m: 'l ~show say:1.4 sad .1 nod heart .1.6 again', g: 'nod .1.4 ~thumbs say:1 .1.6 look/phone note again', a: '! .1.6 say:1.6 r ! again', b: '! say:1.4 cheer .0.6 again' }
    }
  },
  cof_kaffeekasse_2d: {
    markus: 'r heart say:2 ~show/card money .1 ~thumbs .0.6 again', m: 'l ... .1.6 ? sweat .1.4 again',
    after: {
      0: { m: '~cross say:1.4 ... .1.8 sweat ~shrug .1 again', markus: '.1.4 ! cheer .0.6 push .0.3 idle ~thumbs say:1.4 nod .1.4 again' },
      1: { m: 'nod .1.8 nod .1.8 cross say:1.2 note .1.6', markus: 'show/paper say:2 ~point/paper say:1.4 .1 ! idle/- nod .0.8 look/phone ? *22 off:20,138' },
      2: { things: ['coins@og2:132,101,110+1.4'], m: 'cross .1.2 reach .0.5 show/coin .0.6 idle/- note .1 nod .1.4', markus: '? .1.4 ! heart .1.4 clap .1.4 again' }
    }
  },
  cof_falle_bio: {
    things: ['beans@og2:105,85,110'], chantal: 'r cheer heart say:1.6 ~show/bag say:1.4 ~point .0.6 again', m: 'l look ? .1.4 sweat scratch .1.2 again',
    after: {
      0: { m: '~cross say:1.2 .1 ~point say:1 cross zzz .2 again', chantal: '.1.2 ! anger cross .0.8 say:2 ~cross say:1.6 write/phone .0.8 again' },
      1: { things: ['beans@og2:132,101,110'], m: 'r look l .0.6 push/bag .0.8 idle/- sweat .0.6 show/mug .0.6 idle/- note', chantal: 'l look/phone .2.4 r reach .0.6 drink/mug heart .1 say:1 ~thumbs/mug .1.4' },
      2: { shake: 0.12, things: [thing('smoulder', 'og2', 116, 84, { much: 0.7, late: 1.8 }), thing('puddle', 'og2', 106, 131, { w: 24, grows: 5, col: '74,50,24', depth: 100, late: 2 })], m: 'push/bag .0.8 idle/- ~thumbs .0.8 ! shiver look sad .1.4 tinker/driver .1.2 sweat again', chantal: 'clap heart .1.8 ! .0.6 l ~point say:1.4 ~shrug .1 again' }
    }
  },
  cof_falle_letzte_tasse: {
    view: MACHINE, things: ['kettle@og2:138,105,112-0.9'], m: 'r look ! .0.6 reach .0.4 idle/pot loop look/pot .1 l sweat .0.8 r look/pot .0.8 ... .0.6 again',
    after: {
      0: { things: ['kettle@og2:138,105,112+0.4'], extras: { a: 'clerk1@og2:250,136< hidden' }, m: 'r push/pot .0.4 idle/mug ~shrug/mug .0.6 *30 @196,138 .0.8 l look anger .1 ... .1.4', a: '.0.6 back *34 @166,127 l reach .0.6 drink/mug heart .1.2 idle/mug note .1.4' },
      1: { m: 'r push/pot .0.6 idle/pot ! .0.4 sweat look/pot .0.8 idle/pot .0.8 ~shrug/pot .1.4 sweat .1 again' },
      2: { things: ['kettle@og2:138,105,112+1.6', thing('steam', 'og2', 141, 96, { much: 0.6, depth: 113, late: 2 })], extras: { a: 'clerk1@og2:78,138> cross', b: 'plomp@og2:56,141> idle/mug', c: 'hrclerk@og2:34,139> cross' }, m: 'r push/pot .0.6 idle/pot .0.4 push/pot .0.6 idle/mug push/bag .0.6 idle/mug .1.4 l ~shrug/mug .0.8 r .1.2 loop drink/mug .1.4 l ~shrug/mug .0.8 r .1.4 again', a: 'look .2 ~point say:0.8 ? .1.4 again', b: 'look/mug .1 idle/mug zzz .2 again', c: '.1.4 ... .2 again' }
    }
  },
  cof_falle_spende: {
    extras: { a: 'clerk1@og2:192,139<', b: 'lena@og2:212,141<' }, bernd: 'r show/clipboard say:1.8 ~point/clipboard heart .0.8 again', a: 'look .2 ? again', b: 'look .1.6 ... .1 again', m: 'l ! .1 r .0.8 l sweat .1.4 again',
    after: {
      0: { m: 'show/money .0.6 write/pen .0.8 idle/- heart ~thumbs .1.2 look/phone ! .1 sweat', bernd: '.0.8 ! cheer/clipboard say:1.2 heart clap/- .1.4', a: 'clap .1.4 show/paper .1 ~point/paper .1.4 again', b: 'clap .1.2 show/muffin .1 idle .1.4 again' },
      1: { m: 'show/money .0.6 write/pen .0.8 idle/- ... sweat .1.6', bernd: '.1 look/clipboard ... .0.8 say:1.2 ~thumbs/clipboard sad .1.4', a: '.1.6 look ? ~point .1.6 again', b: '.1.8 ... cross .1.6 again' },
      2: { m: '~shrug say:1.2 .1 sweat r .0.6 l .1.4', bernd: '.1.2 nod/clipboard .1 l say:1.4 ~shrug/clipboard .1', a: '.1.6 look ... .2 again', b: '.1.8 say:1.2 cross .1.6 again' }
    }
  },
  cof_schacht_1: {
    elster: 'r look/folder say:1.6 ~point/folder .0.8 ... look/folder scratch/folder .0.8 again', m: 'l ? .1.4 idle/mug .1.6 drink/mug again',
    after: {
      0: { dark: 0.35, m: 'lean ~point say:1.4 nod .1.6 ! shiver scratch .1.6', elster: 'write/folder .1.4 nod heart .0.8 r idle/folder .0.8 say:0.6 .0.4 l *14 off:20,140' },
      1: { dark: 0.35, m: '~point say:1.2 .1.6 ? .0.8 ! shiver .1.2', elster: '.1.2 ... cross/folder .1 l *14 say:0.8 off:20,140' },
      2: { m: '~thumbs say:1.2 nod .1.4 drink/mug .1.4', elster: '.1.2 nod/folder .0.8 cross/folder l *26 off:20,140' }
    }
  },
  cof_kaffeetrick_schlange: {
    view: { x: 110, z: 1.5 }, extras: { a: 'clerk1@og2:78,138> idle/mug', b: 'plomp@og2:60,141> idle/mug', c: 'lena@og2:42,138> idle/mug', d: 'bernd@og2:24,141> idle/mug', e: 'hrclerk@og2:12,139> idle/mug' }, things: [thing('smoulder', 'og2', 120, 84, { much: 0.25 })], shake: 0.06, chantal: 'r push/mug .1.2 reach .0.4 drink/mug heart .0.8 idle/mug again', markus: '^64,14 l ~thumbs/mug say:1 drink/mug .1.4 idle/mug again', a: 'look .1.6 nod/mug .1 again', b: '.0.6 look/mug .1.6 again', c: 'say:1 l ~shrug/mug r .1 again', d: 'cheer/mug .0.8 idle/mug .1.4 again', e: 'zzz .2 look .0.8 again', m: '^30,6 l ! .1 ... .1.6 again',
    after: {
      0: { shake: 0, things: [], m: 'r .0.6 l *22 @126,130 push/tape .1 idle/tape .0.2 push/tape .0.6 idle/- r ~shrug note .1', chantal: 'l say:2.4 r push/mug .0.6 ? push/mug .0.6 sad .1', a: '.3 ? look .1.4 again', c: '.3.4 sad .1.4 again' },
      1: { m: '*32 @94,144 r idle/mug zzz .1.2 *30 @112,126 r push/mug .0.8 reach .0.4 drink/mug heart .1.4 idle/mug ~thumbs/mug .1', chantal: 'drink/mug heart .1.4 idle/mug r *46 @226,132 l nod/mug .1 drink/mug .1.4 again', a: 'nod .2.4 *20 @88,138 .1 ~thumbs/mug .1.4 again', b: '.2.8 *20 @70,141 look/mug .1.6 again', c: '.3.2 *20 @52,138 .1.4 ~shrug/mug .1.4 again' },
      2: { shake: 0, shots: ['og2:332,108,1.8+0-3.4'], things: [], extras: { me: 'mueller@og2:110,126> hidden' }, m: '^212,14 r lean zzz .1.6 look/phone .1.6 hide', me: '.3.3 back loop push/mug .0.6 idle/mug .0.6 drink/mug heart .1.6 idle/mug again', chantal: '.0.8 hide', markus: '.0.8 hide', a: '.0.8 hide', b: '.0.8 hide', c: '.0.8 hide', d: '.0.8 hide', e: '.0.8 hide' },
      3: { shake: 0, things: [thing('sign', 'og2', 161, 90, { text: ['AUSSER BETRIEB', 'OUT OF ORDER'], depth: 112, late: 1.4 })], m: '*26 @126,130 push .0.5 idle write/paper .0.6 reach .0.4 idle r ... sweat .1.4', chantal: '.1.2 ! anger ~point say:1.2 cross .1 again', a: '.1.6 ! anger yell say:1 .1 again', b: '.1.8 cross anger .2 again', c: '.2 phone/phone say:1.6 .0.6 again', d: '.2.2 sad look/mug .1.6 again', markus: '.1.8 ! yell say:1.2 ~shrug again' }
    }
  },
  cof_gabi_vorrat: {
    view: ATFRIDGE, things: SUPPLIES, gabi: '^-17 r loop kneel push/bag .0.7 idle/- .0.4 push/chocolate .0.7 idle/- .0.4 stand say:1.4 ~point .1.2 again', m: '^20 l ? .1.6 nod .1.4 again',
    after: {
      0: { things: [...SUPPLIES, 'bread@og2:51,119,111+0.7'], m: 'l =14 crouch push/bread .0.7 idle/- .0.6 stand nod .1.6 lean heart .1.4', gabi: 'stand look .1.2 nod heart .1.8 again' },
      1: { m: 'l =14 crouch reach .0.6 stand show/chocolate drink/chocolate .0.8 heart idle/chocolate ~thumbs/chocolate .1', gabi: 'stand look .1 nod heart say:1 .1.4 again' },
      2: { m: 'reach .0.5 idle/mug ~cross/mug say:0.8 lean/mug .1 say:1.6 drink/mug heart again', gabi: 'stand nod .1.2 lean idle/mug say:2 note .1 drink/mug again' }
    }
  },
  cof_freischalt_schlange: {
    m: 'r ! .1.4 sweat l .0.6 r .1 again',
    after: {
      0: { m: 'r ~show say:1.8 ~thumbs .1.2 note .1', line: { floor: 'og1', x: 150, y: 132, w: 110 }, people: { chantal: 'og1:150,132> sit' }, chantal: 'type .2 look ! .0.6 ? anger .1 write/paper .1.2 sad again' },
      1: { m: 'r ~point say:1 .0.6 l reach .0.5 drink/mug ... .1.6 idle/mug anger .1.4 drink/mug again' },
      2: { m: 'r say:2 ~show say:1.8 ~point idle/mug drink/mug .0.5 shiver sad .0.8 again' },
      3: { m: 'l look sad .0.8 anger r *40 off:292,132' }
    }
  },
  cof_praktikant_verlegen: {
    tobias: 'r push .0.3 idle .0.3 push .0.3 idle ! sweat .0.6 scratch say:1.2 again', m: 'l ? .1.6 ... .1 again',
    after: {
      0: { m: '? ~show say:0.8 .1 look heart .1.4 cheer note .0.8 look .1.4 again', tobias: '.1 ! heart show/phone .1 say:1.2 ~show/phone .0.6 again' },
      1: { m: 'push/mug .0.5 ~point/mug say:1 push .0.4 idle reach .0.5 drink/mug nod .1.2 drink/mug nod .1.4', tobias: 'look .1.6 ! .0.6 reach .0.5 drink/mug heart .0.8 say:3 ~show/mug say:2 again' },
      2: { m: '~shrug say:1.8 ~show .1 nod .1.6', tobias: '.1.6 heart nod .0.8 ! .0.6 ? ... sweat .1.4' },
      3: { m: 'l look .0.6 reach .0.5 idle/mug r *28 off:292,134', tobias: 'look sad .2 l scratch ... .1.4 again' }
    }
  },
  cof_deka_1: {
    view: MACHINE, things: ['certificate@og2:100,77,110'], m: 'l look ! .1.4 anger .1 look scratch .1.2 again',
    after: {
      0: { m: 'l reach .0.6 drink/mug .1 ... look/mug sad .1.6 drink/mug again' },
      1: { view: { x: 640, z: 1.8 }, shots: ['ug:640,110,1.9+0-10'], things: ['frenchpress@ug:689,135,135', 'tin@ug:702,136,135+1.8', thing('boxes', 'ug', 716, 136, { n: 2, high: 2, depth: 133 }), thing('steam', 'ug', 693, 122, { much: 0.4, depth: 140 })], m: 'hide', extras: { me: 'mueller@ug:674,134>' }, me: 'l .0.6 r .0.5 push/tin .0.8 idle/- tinker/mug .0.8 drink/mug heart .1.4 l cross/- note' },
      2: { view: { x: 250, z: 1.8 }, shots: ['og4:250,110,2+0.4-9'], extras: { me: 'mueller@og4:238,145> show/paper', b: 'petzold@og4:272,139< sit' }, m: 'hide', me: 'say:1.6 ~point/paper anger .1 ... .1.6 look/phone zzz .1 again', b: 'nod .1.4 write/paper .1 push/paper .0.4 idle/- nod .1.4 again' }
    }
  },
  cof_deka_2: {
    things: ['certificate@og2:100,77,110'], extras: { a: 'clerk1@og2:66,138> idle/mug', b: 'plomp@og2:46,141> idle/mug', c: 'lena@og2:28,138> idle/mug' }, view: { x: 120, z: 1.7 }, a: 'look sad .2.4 sleep .0.6 again', b: 'sad .1.6 scratch .1.4 again', c: 'lean zzz .2.4 ... again', m: '^6 l scratch sad .1 sleep .0.6 look .1.4 ... again',
    after: {
      0: { m: 'l reach .0.5 idle/glass drink/glass .1.2 ... sad .1.2 drink/glass .1 again' },
      1: { m: 'push/ball .0.35 idle/ball .0.2 push/ball .0.35 idle/ball .0.2 push/ball .0.35 sleep .0.6 sweat again' },
      2: { m: 'r ~show say:1 .1.4 ! .0.6 drink/mug heart .1.4' }
    }
  },
  cof_deka_3: {
    view: MACHINE, things: [thing('pic', 'og2', 100, 77, { p: 'foilRest', depth: 110, replaces: 'cof_deka_brav' }), thing('note', 'og2', 90, 69, { col: '#f4f4ef' }), thing('steam', 'og2', 112, 84, { much: 0.35, depth: 113 })], m: 'l look ! .1 r heart .1.4 again',
    after: {
      0: { m: 'reach .0.6 idle/mug .0.6 drink/mug .2 heart drink/mug .1.6 nod note again' },
      1: { extras: { s: 'sonntag@og3:70,138<', c: 'clerk1@og3:30,132>' }, view: { x: 150, z: 1.7 }, line: { floor: 'og3', x: 60, y: 132, w: 110 }, people: {}, m: 'r ~show say:1.2 ? .1.2 ! .0.6 cheer note .1.4', s: 'look/paper ! sad sweat .1 ~shrug say:1.2 again', c: 'show/paper ~point/paper say:1.4 anger .0.8 again' },
      2: { view: { x: 420, z: 1.5 }, shots: ['og2:420,110,1.5+0-10'], extras: { a: 'clerk1@og2:470,138< hidden', b: 'lena@og2:384,141> hidden', c: 'plomp@og2:494,141< hidden' }, m: '^232,14 r *62 @414,138 cheer yell say:1.2 .0.4 l yell say:1 note nod', a: '.1.6 back ! cheer/mug .0.8 *40 @330,142 hide', b: '.2 back clap heart .1.4 *40 @330,141 hide', c: '.2.4 back clap .1.4 idle/mug ~thumbs/mug .1.4' }
    }
  },
  cof_deka_4: {
    m: 'look ! .1 ? look .1.2 l sweat .0.8 r cross .1 again',
    after: {
      0: { view: { x: 640, z: 1.8 }, shots: ['ug:650,110,1.9+0-10'], m: 'hide', things: ['tin@ug:700,118,134', 'certificate@ug:700,90,134+1.2'], extras: { me: 'mueller@ug:684,134> show/paper' }, me: 'show/paper .0.6 reach .0.8 idle/- cross heart .1.4 nod note' },
      1: { view: { x: 640, z: 1.8 }, shots: ['ug:650,110,1.9+0-10'], m: 'hide', things: ['tin@ug:700,118,134-1.4'], extras: { me: 'mueller@ug:684,134>' }, me: 'look .0.8 reach .0.6 idle/suitcase sad .1 l *20 @620,136 r look/suitcase ... .1.6' },
      2: { things: ['tin@og2:704,117,134'], m: 'l show/mug .0.8 idle/- ~thumbs .1.4 cross sweat .1.4' }
    }
  },
  cof_automat_1: {
    view: { x: 146, z: 1.8, y: 100 }, things: [ONTRIAL], kowalski: '^74,2 l show/card say:1.6 ~show/card .0.6 heart ~thumbs .1 again', m: 'r look ! .1.2 ? .1.4 again',
    after: {
      0: { things: [{ ...ONTRIAL, replaces: 'cof_automat_genuss' }], m: 'r push .0.5 reach .0.5 drink/mug heart .1.4 look/mug .0.8 drink/mug again', kowalski: 'nod clap/- .1.4 ~thumbs .1.4 again' },
      1: { things: [{ ...ONTRIAL, replaces: 'cof_automat_genuss' }], m: 'r ? ~point say:1 .1.4 reach .0.5 drink/mug heart .0.8 ... look .1.4', kowalski: '.1.2 ~show/card say:1.4 heart nod .1.4 again' },
      2: { things: [ONTRIAL], m: 'r ~cross say:0.8 .0.6 =-22 r push .0.5 idle/mug drink/mug ... .1.4 cross/mug', kowalski: '.1 ... ~shrug .0.8 show/card .1.4 again' }
    }
  },
  cof_automat_2: {
    view: { x: 110, z: 1.8, y: 106 }, things: [LEAVING()], kowalski: '^-6 l tinker/cable .1.6 idle/cable r say:1.2 sad ? .1.2 again', m: '^8 l look sad .1.6 ~shrug .1.4 again',
    after: {
      0: { m: 'phone/phone .0.4 tinker/phone .1.4 look/phone ... .1.4 show/paper sad .1', kowalski: 'r look .1.8 nod .1.2 ~shrug say:1.2 nod .1' },
      1: { view: { x: 150, z: 1.7 }, things: [LEAVING({ way: [[0, 46], [2.3, 46], [6.6, 300]] })], shake: 0.06, m: 'l ~point say:1 sad .2.2 r look .1.4 l push .0.4 drink/mug shiver .1', kowalski: 'nod .0.5 idle/- *64 @36,138 r push .0.2 *59 off:292,138' },
      2: { m: 'l phoneup/phone .0.8 ~thumbs .0.6 phoneup/phone .1.2 look/phone sad .1.4', kowalski: 'r cross/- .0.8 ~thumbs .1 cheer .1 ~thumbs .1.4', shots: [] }
    }
  },
  cof_tasse_1: {
    view: { x: 90, z: 1.8, y: 97 }, things: [MUGS], m: 'r look .0.8 crouch look .0.8 stand l reach .0.5 ? sad .1 again',
    after: {
      0: { m: 'hide', shots: ['og3:250,110,1.8+0-3.6', 'og3:420,110,1.8+3.6-10'], extras: { me: 'mueller@og3:190,138> *46', i: 'intern@og3:440,138<', c: 'clerk2@og3:246,138<' }, me: '@226,138 crouch look .0.8 stand ? .0.5 ~shrug .0.4 *120 @418,138 ~show say:1 .1.4 ! cheer', i: '.4 ? .1.4 idea ~point say:1.6 nod .1.4', c: '.1 ? ~shrug .2 again' },
      1: { things: [MUGS], m: 'stand r reach .0.5 look/mug ... .1 drink/mug sad shiver .1 look/mug .1.4 again' },
      2: { things: [MUGS, thing('drip', 'og2', 76, 134, { top: 112, every: 0.7, depth: 700 })], m: 'stand r cross/sippy drink/sippy .0.8 shiver idle/sippy anger .1 nod/sippy .0.8 again' }
    }
  },
  cof_tasse_2: {
    view: { x: 84, z: 1.9 }, things: ['mug@og3:65,117,134', 'cookie1@og3:57,117,134'], extras: { p: 'petzold@og3:30,132> sit' }, clerk1: 'hide', p: 'call say:1.2 cheer/handset .0.4 call say:1 ~point/handset .0.3 l .0.2 r again', m: '^74 l look ! .1.4 anger .1.4 again',
    after: {
      0: { things: ['mug@og3:65,117,134-0.5', 'cookie1@og3:57,117,134'], m: 'l reach .0.5 show/mug .1.4 r idle/mug *34 off:262,138', p: 'call say:0.8 cheer/handset .0.6 call ... ? .1 cheer/handset .0.4 call sweat .1.4 again' },
      1: { things: ['mug@og3:65,117,134-4.2', 'cookie1@og3:57,117,134'], m: 'l cross .2.6 ~point say:1 reach .0.5 show/mug heart .1.4 r cheer/mug *24 off:262,138', p: 'call say:2 idle/- ? .0.6 ! sweat ~shrug say:1 .0.6 sad' },
      2: { things: ['cookie1@og3:57,117,134'], m: 'l look sad .2.4 ... .2 r *18 off:262,138', p: 'drink/mug .1 heart call say:1 cheer/handset .0.4 drink/mug .1 note again' }
    }
  },
  cof_tasse_3: {
    view: { x: 160, z: 2.1, y: 105 }, things: ['mug@og2:174,94,110', 'tealabel@og2:180,97,111'], m: '^86 l look ! .0.8 heart .1 ? scratch .1.2 again',
    after: {
      0: { things: [], m: 'l reach .0.5 push/mug .0.6 idle/mug drink/mug heart .1.6 lean/mug .1.4 again' },
      1: { things: ['mug@og2:174,94,110', thing('pic', 'og2', 706, 101, { p: 'tealabel', depth: 135, late: 3.7 })], shots: ['og2:700,108,2+2.4-12'], extras: { me: 'mueller@og2:690,132> sit hidden' }, m: 'l reach .0.5 look/tealabel ? .1.2 show/tealabel idea .1.4 hide', me: '.2.2 back idle/tealabel .0.6 push/tealabel .0.8 idle/- cross look .1.4 l .0.6 r .1 again' },
      2: { things: ['mug@og2:174,94,110', 'tealabel@og2:180,97,111', 'teabox@og2:182,94,110+1'], m: 'l show/bag push/bag .0.6 idle/- ~thumbs .0.8 =92 l .0.4 lean look note .1.6' }
    }
  },
  cof_sonntag_1: {
    view: MACHINE, sonntag: 'r look .1 push .0.4 idle ? say:1.2 ~shrug again', m: '^40,0 l ? .1.4 look .1.4 again',
    after: {
      0: { m: '~point say:1.2 .1 nod .1 cross .1.6', sonntag: '.1.2 ... look .0.6 r l .0.5 r say:1.2 ... sad .1.4' },
      1: { things: [thing('steam', 'og2', 112, 98, { much: 0.4, depth: 113, late: 2.8 })], m: 'reach .0.6 show/bucket .0.6 push/bucket .0.5 idle/- push .0.6 idle .0.4 ~shrug note .1.2', sonntag: 'look ? .2.8 ! clap heart say:1.2 .1.4 again' },
      2: { things: [thing('steam', 'og2', 112, 98, { much: 0.4, depth: 113, late: 3.2 })], m: 'cross anger say:1.6 ~point .1 push .0.5 idle cross note .1.6', sonntag: 'look ? .3.2 ! clap heart .1.6 nod .1 again' }
    }
  },
  cof_sonntag_2: {
    things: ['cakeplate@og2:704,117,134', thing('note', 'og2', 718, 106, { col: '#f2e27a', depth: 135 })], m: 'look ! .0.8 heart .1.4 look/paper .1 idle/- again',
    after: {
      0: { m: 'write/paper .1.4 look/paper nod ~thumbs .0.8 l push/paper .0.4 idle/- heart .1.4 r again' },
      1: { view: { x: 766, z: 1.8 }, things: ['donut1@og2:704,117,134-1'], m: 'stand idle/marble *64 @782,126 r loop drink/marble heart .1.2 idle/marble note .1.2 again' },
      2: { view: { x: 150, z: 1.7 }, shots: ['og3:140,110,1.8+0-10'], m: 'hide', extras: { me: 'mueller@og3:128,138<', s: 'sonntag@og3:100,138>', a: 'clerk1@og3:196,139<', b: 'hrclerk@og3:216,141<' }, me: '~show say:1.2 heart .1.8 r *26 @166,138 nod ! wave note .1', s: '.1.2 ~cross note say:1.4 heart .1.6 wave .1', a: '.3.4 wave nod .1.4 again', b: '.3.8 wave .1 nod .1 again' }
    }
  },
  cof_empfang_1: {
    things: ['strip@eg:399,118,144'], gabi: 'l show/paper say:1.6 ~point/paper sad .0.8 idle/- ? .1 again', m: 'r look .1 ? .1.4 look heart .1.6 again',
    after: {
      0: { m: 'r ~point say:1 .1.2 sweat look sad .1', gabi: 'l .1.2 ... .0.6 anger say:1 ~cross r cross .1.4 again' },
      1: { things: ['strip@eg:399,118,144-1.6', thing('snippets', 'eg', 372, 143, { w: 30, n: 10, late: 1.6 })], m: 'r tinker/driver .1.2 reach .0.4 show/paper sweat .0.8 tinker/driver .0.8 idle/- ~thumbs heart .1.4', gabi: 'l look .2 look/phone .1.4 ! nod say:1.2 ~thumbs .1.4' },
      2: { m: 'r ~point say:1 look/phone .1.6 ? ...', gabi: 'l cross ... .1.6 ~cross say:1 anger .1.4 again' }
    }
  },
  cof_empfang_2: {
    view: { x: 396, z: 1.9 }, things: [thing('steam', 'eg', 388, 86, { much: 0.4, depth: 131 })], gabi: '^-10,0 stand l look ~point say:0.6 .0.8 cross .0.8 ~point say:0.6 again', m: '^-10,-19 r reach .0.8 push .0.6 reach .0.8 sweat push .0.4 again',
    after: {
      0: { m: 'r reach .0.4 ! idle sad .1 sweat .0.8 reach .0.5 drink/mug ... .1.6', gabi: 'l push .0.4 ~cross say:1 ... push .0.8 show/mug .0.8 idle/- cross .1.4' },
      1: { m: 'r ? ~show say:0.8 .1.4 nod .1.2 sad look .1.6 again', gabi: 'l wash .1 say:2 ~shrug wash .1 look sad .1 again' },
      2: { m: 'r reach .0.6 push .0.3 reach .0.6 ! push .0.5 drink/mug heart .1.6 idle/mug .1 loop drink/mug .1.6 idle/mug .1.4 again', gabi: 'l look .1.6 reach .0.4 drink/mug .0.6 nod heart say:0.8 idle/- ~thumbs .1.4 again' }
    }
  },
  cof_orgone_1: {
    view: MACHINE, things: ['bowlbare@og2:139,105,112'], m: 'l reach .0.5 idle/mug drink/mug .0.8 r look ? .1.4 again',
    after: {
      0: { things: ['bowlbare@og2:139,105,112', 'orgonetray@og2:91,105,111+1.4', thing('glow', 'og2', 86, 88, { w: 26, h: 20, col: '255,190,90', a: 0.45, depth: 112, late: 1.4 })], m: '=-42 r lean look .1 ! reach .0.6 look/paper ? .1.2 show/apple ... .1 scratch/- .1' },
      1: { m: 'drink/mug .0.6 ~shrug/mug *34 off:292,134', extras: { a: 'clerk1@og2:226,138< hidden' }, a: '.3 back *34 @176,128 l look ? .0.8 ~show say:1 ~shrug .1.4' },
      2: { m: 'r phoneup/phone .1 look/phone note .0.8 ! sweat look/phone .1.4', people: { markus: 'og1:806,132< sit' }, line: { floor: 'og1', x: 806, y: 132, w: 100 }, markus: 'look/phone .0.8 ! yell/phone anger say:1.4 tinker/phone .0.8 again' }
    }
  },
  cof_orgone_barcodes: {
    view: MACHINE, things: ['bowlcoded@og2:139,105,112', BUYERSNOTE], m: 'r look ! .1 look/paper ? .1.2 idle/- scratch .1 again',
    after: {
      0: { things: ['bowlcoded@og2:139,105,112-1.4', thing('pic', 'og2', 139, 105, { p: 'bowlfull', depth: 112, late: 1.4, lasts: 3.4 }), 'bowlhalf@og2:139,105,112+4.8', BUYERSNOTE, 'barcode@og2:159,101,114+1.2', 'barcode@og2:164,104,115+2.4', 'barcode@og2:162,98,115+3.4'], m: 'r tinker/apple .0.8 reach .0.4 tinker/banana .0.8 reach .0.4 tinker/apple .0.6 reach .0.4 idle/- ~thumbs note .1.6' },
      1: { things: ['orgonetray@og2:91,105,111-3', thing('glow', 'og2', 86, 88, { w: 26, h: 20, col: '255,190,90', a: 0.45, depth: 112, lasts: 3 }), 'bowlhalf@og2:139,105,112-3', thing('pic', 'og2', 139, 105, { p: 'bowlcoded', depth: 112, late: 3 }), { ...BUYERSNOTE, lasts: 3 }, { ...BUYERSNOTE, col: '#a8d8f0', late: 3 }], extras: { a: 'clerk1@og2:226,139< hidden' }, m: 'l push/apple .0.6 idle/- cross .1.4 reach/apple .0.4 r push/apple .0.4 idle/- write/paper .0.8 idle/- ~thumbs .1', a: '.3.6 back *46 @176,130 l reach .0.5 drink/banana heart r *30 @250,138' },
      2: { extras: { e: 'auditor@og2:276,126<' }, view: { x: 190, z: 1.6 }, m: 'r show/apple .0.6 drink/apple .0.8 look .0.4 drink/apple .0.8 cross/apple look .1.4', e: 'look ! .1.6 ... .1.4 scratch sad .0.8 r *24 off:292,122' }
    }
  },
  cof_orgone_aura: {
    things: [thing('aura', 'og2', 118, 124, { depth: 2, good: true })], torben: 'r look ? .1.6 ~point say:1.6 heart .0.8 look again', m: 'l ... .1.6 ? .1 sweat again',
    after: {
      0: { m: '~point say:1.4 .1 ! sweat .1.6', torben: '.1.4 ! cheer say:1 heart write/paper .1 ~thumbs .1.4' },
      1: { m: '~shrug say:1 .1.4 ... drink/mug .1.4', torben: '.1 nod say:1.2 write/paper .1 look/phone .1 nod heart .1.4' },
      2: { m: 'nod ~thumbs say:1 .1.4 ! sweat .1.4', torben: '.1 clap heart say:1.4 .0.4 =6 say:1 ~thumbs .1.4' }
    }
  },
});
