import { officeAlarm, thing } from './acts-kit.js';
import { worded } from './words.js';
import { CLOWN_PRINTS, DOOR_TAPE, LEAD, NO_CHOCOLATE, TIPPED } from '../art/corridor-left.js';
import { CHARRED, CUT_CABLE } from '../art/it-left.js';
import { BEAM_DOWN, SERVER_LOCK } from '../art/basement-left.js';

/** Kevin's chair, when he comes on it. */
const ROLLS = thing('seat', 'og2', 666, 137, { under: 'kevin', depth: 136.5 });
/** The leak under the kitchen's sink, dripping for `lasts` seconds. */
const LEAK = lasts => [thing('undersink', 'og2', 48, 122, { depth: 3 }), thing('puddle', 'og2', 66, 134, { w: 50, depth: 100 }), thing('drip', 'og2', 57, 131, { top: 116, every: 0.6, depth: 126, ...(lasts && { lasts }) })];
/** The fan on Müller's desk, its plug pulled. */
const FAN_OFF = o => thing('tablefan', 'og2', 720, 117, { off: true, depth: 134, ...o });
/** Egon's sign with the falling man, in the place of the one his line left there. */
const SLIP = o => thing('pic', 'og2', 522, 136, { p: 'slipsign', replaces: 'path_egon_fail', depth: 136, ...o });
/** The server room's door, seen on its edge, with a beam nailed across it. */
const NAILED = lasts => [thing('doorleaf', 'ug', 517, 0, { dir: -1, depth: 138, ...(lasts && { then: [[lasts, 'open']] }) }), thing('beam', 'ug', 505, 106, { w: 28, depth: 139, ...(lasts && { lasts }) })];

// The reputation pool, played (src/staging/acts.js says how a line is read,
// words.js the short hand). Each from its German text. Most of them happen at
// Müller's desk: what lies on it lies on 117, whoever came stands at 666.
export const ACTS_REPUTATION = worded({
  // ---------- Kevin ----------
  rep_kevin_story_1: {
    kevin: 'l look .0.6 r sweat .0.6 show/laptop say:1.6 ~point/laptop ? .0.8 again', m: 'l look .1.4 ? .1 ! .1.4 nod .1 again',
    after: {
      0: { m: '~cross say:1.4 .1 cross .1.6 again', kevin: '.1.4 look/laptop sad .0.8 push/laptop .0.4 idle/laptop sad nod .1.6 again' },
      1: { m: 'lean ~point say:1.6 nod .1 ~show say:1.4 again', kevin: 'look/laptop .1.2 ! nod/laptop .0.8 type .1.2 show/laptop heart .0.8 again' },
      2: { m: '~thumbs say:1 note lean .1.8 ~shrug .1.2 again', kevin: '.1 cheer/laptop note .0.6 tinker/laptop .1.4 ~thumbs/laptop say:1 .1 again' }
    }
  },
  rep_kevin_story_2a: {
    things: officeAlarm(738, { y: 84 }), m: 'type .0.5 ! .0.3 type .0.5 sweat .0.6 again', kevin: 'show/laptop .1 yell/laptop say:1.2 show/laptop ~point/laptop ! .1.4 again',
    after: {
      0: { things: [...officeAlarm(738, { y: 84, lasts: 3.4 }), 'laptop@og2:699,117,134+4.8'], m: 'l ~point say:1 sweat .2 ! cheer .1 clap heart .1 reach .0.6 show/ram heart .1.6', kevin: 'typefast/laptop .2.6 push/laptop .0.4 cheer/laptop ! .1 idle/- show/ram say:1 reach/ram .0.5 idle/- note ~thumbs .1.4' },
      1: { things: [...officeAlarm(738, { y: 84, lasts: 5.4 }), 'laptop@og2:699,117,134+1.4'], m: 'stand *50 @664,135 r ~point say:1 .0.4 yell ! say:0.8 ~point say:1 .0.4 cross nod .1.4', kevin: '.0.4 *60 @690,132 r sit type/- .1.2 ... .0.4 type .1.2 anger .0.4 type .1.2 idle l sad .0.5 ~shrug say:1 .1' },
      2: { m: 'l ~cross say:0.8 push .0.4 r type .0.6 sweat type .1 ! .0.4 type .1.2 again', kevin: '.0.8 =-14 ! .0.6 idle/laptop sad .1.6 look/laptop sad .1.6 again' }
    }
  },
  rep_kevin_story_2b: {
    kevin: 'sweat say:1.4 ~show scratch .0.8 shiver .0.6 again', m: 'look ! .0.8 type .0.3 idle ! .0.4 type .0.3 idle heart ? .0.8 scratch again',
    after: {
      0: { extras: { w: 'wichtig@og2:640,136> hidden' }, m: 'l ~shrug say:1.4 ~point say:1 sweat .1.6', kevin: '.1.2 nod ~show say:1.2 ! .0.8 l ~shrug:1 .1', w: '.1.2 back ? .0.8 ! yell say:1.2 l *44 @560,136 hide' },
      1: { things: [thing('zap', 'og2', 744, 118, { depth: 135, late: 1, lasts: 1 })], m: 'yell say:0.6 stand =6 tinker/cable .0.6 push/cable .0.5 show/cable ... .1.2 sweat', kevin: 'kneel tinker/cable .1.2 stand show/cable scratch .0.8 lean sweat .1 ~shrug say:1 .1' },
      2: { m: 'l ~point note .0.8 lean cheer/can .1 drink/can note .1 again', kevin: 'look note .1 cheer/can .0.8 clap/- note .0.8 drink/can .1 again', things: ['pizza@og2:704,117,134'] }
    }
  },
  rep_kevin_story_2c: {
    view: { x: 548, z: 1.9 }, technician: 'l say:1.4 ~shrug sweat .1 <4 .0.6 >4 again', kevin: '@538,134 r cross say:1.2 ~cross .0.8 show/clipboard .1 ~point/clipboard .0.6 again', m: '^-26 r look ? .1.4 cross .1.4 again',
    after: {
      0: { m: 'say:1 ~thumbs .1.2 nod heart .1.4 again', technician: '.1 reach .0.4 ! clap heart say:1.4 ~thumbs .1 again', kevin: '.1.6 ! idle/- .0.4 reach .1.6 cheer heart .1 again' },
      1: { m: 'lean .1.6 drink/mug note .1.4 lean/mug .2 ... .1 idle/mug heart nod .1 ~thumbs/mug .1.4', kevin: 'show/clipboard say:1.6 ~point/clipboard say:1.6 write/clipboard .1 idle/clipboard *26 @530,133 l ? say:1 heart .1.4', technician: 'scratch .1.2 sad .1.2 sweat ~shrug .1 sleep .0.4 sad r *24 off:720,140' },
      2: { m: '*24 @532,136 push .0.4 ~point say:1.6 cross .1.6', kevin: '.0.8 =-18 ! idle/- .0.8 sad cross .1.4 ~kick .1', technician: '.1.6 ! shiver .0.8 ~shrug .1.6 sad' }
    }
  },
  rep_kevin_simple_good_1: {
    things: [], kevin: 'lean say:1.6 show/headphones ? .1 look/phone .0.8 ~show/phone .0.6 again', m: 'l look .1.4 nod .1 scratch .1.2 again',
    after: {
      0: { m: '~thumbs say:1.2 nod .1.6 r type .1 l again', kevin: '.1.2 cheer heart .0.8 tinker/laptop .1.2 show/laptop note .1 again' },
      1: { m: 'r type .0.6 ! type .0.6 cheer .0.4 type .0.6 sweat .0.4 again', kevin: 'tinker/laptop .0.6 yell/laptop .0.4 tinker/laptop .0.6 cheer/laptop note .0.6 again' },
      2: { m: 'r type .1 ~shrug say:0.8 type .1.2 again', kevin: '.0.8 ... sad .1 l loop look/phone sad .1.6 scratch/phone .1.2 again' }
    }
  },
  rep_kevin_simple_good_2a: {
    view: { x: 284, z: 2 }, kevin: 'r cheer/donut say:1.4 show/donut heart .1 ~thumbs/donut .0.6 again', m: '^4 l ! .1.4 ~shrug .1.2 again',
    after: {
      0: { m: 'reach .0.5 drink/donut heart .1 idle/donut ~thumbs/donut .1.2 again', kevin: '.0.5 idle/- nod .1 ~thumbs say:1 .1.4 again' },
      1: { m: '~cross say:0.8 .1.2 ~shrug .1.4 again', kevin: '.0.6 ~shrug/donut:1 .1.2 loop drink/donut note .1.6 idle/donut .0.7 again' },
      2: { m: '~point say:1 ? .1.2 sweat .1.4', kevin: '.1 ! anger say:1 ~kick .0.6 idle/- cross .1 l *28 off:150,132' }
    }
  },
  rep_kevin_simple_good_2b: {
    things: [ROLLS], kevin: '^-58,6 r sit idle/can *44 %-4 *30 loop show/can say:1.4 .0.6 ~show/can heart .1 again', m: 'l ! .1.4 look heart .1.4 again',
    after: {
      0: { m: 'r type .0.8 ! type .0.6 l ~thumbs .0.6 reach .0.4 drink/can note .1.2', kevin: '? .1.6 ! cheer/can heart .0.8 idle/- clap .1 ~thumbs .1.2' },
      1: { m: '~cross say:1 ~point .1.2 r type .1 sweat', kevin: '.0.6 ! ? .1 ~point/can anger say:1 idle/can sad *34 %-62 drink/can ... .1' },
      2: { things: [ROLLS, thing('steam', 'og2', 686, 108, { much: 0.2, depth: 700, late: 0.8, lasts: 0.8 })], m: 'reach .0.5 tinker/can .0.4 drink/can .1 ! cheer/can .0.5 r type note .0.8 again', kevin: '.0.6 idle/- nod say:0.8 ~thumbs .1.6 again' }
    }
  },
  rep_kevin_simple_good_2c: {
    things: [thing('stink', 'og2', 668, 96, { w: 16, depth: 701 })], kevin: 'show/pinkmic heart .0.8 say:1.4 look/pinkmic ? scratch .0.8 again', m: 'l ? .1 shiver .0.6 look .1.2 again',
    after: {
      0: { m: 'cheer heart say:1.2 ~thumbs .1.6 sweat .1 again', kevin: '? .1.4 ! heart cheer/pinkmic .0.6 yell/pinkmic say:1.4 .0.4 dance/pinkmic .1.6 again' },
      1: { things: ['bin@og2:640,132,131', 'pinkmic@og2:639,128,130.8+1.6', thing('stink', 'og2', 640, 118, { w: 16, depth: 701, late: 1.8 })], m: '~shrug say:1 note .1.6 again', kevin: '.0.8 anger l push/pinkmic .0.5 idle/- r cross .1.2 ~point say:1 .0.4 l *30 off:560,138' },
      2: { things: ['pinkmic@og2:697,117,134+1-3.4', thing('snippets', 'og2', 697, 117, { w: 24, n: 14, inks: ['#f49ac8', '#c0577a', '#f49ac8', '#c0577a'], late: 4.4, depth: 136 }), thing('smoulder', 'og2', 704, 112, { much: 0.4, late: 1.6, lasts: 2.6 })], m: 'l reach .0.8 r tinker/driver .2.2 ! .0.3 tinker/driver .0.9 shiver ... .0.6 idle/- l ~shrug sad .1', kevin: 'reach/pinkmic .0.8 look/- .2.8 ! .0.6 sleep .0.5 sad .0.8 ~thumbs .1' }
    }
  },
  rep_kevin_simple_bad_1: {
    view: { x: 656, z: 1.8 }, things: [thing('tune', 'ug', 622, 88, { w: 50, depth: 2 })], kevin: '^-10,6 dance/phone .1.4 r selfie/phone say:1.2 note .0.6 phoneup/phone .1 again', m: 'l ! .1.2 ... .1.4 anger .1 again',
    after: {
      0: { m: '~show .1 sweat cheer note .1 ... .1.6 sad', kevin: 'phoneup/phone .2 ... idle/phone .0.8 =2 .0.2 =-2 .0.2 =0 l *24 off:620,134' },
      1: { things: [], m: 'yell anger say:1.2 ~point .0.6 cross anger .1.4', kevin: '! shiver .0.8 ~shrug/phone say:1 l *16 off:610,134' },
      2: { things: [], m: '*60 <7 reach .0.3 show/phone .0.9 tinker/phone .1.4 show/phone .0.8 cross/- .1', kevin: '.0.4 ! idle/- .0.5 reach .0.6 yell say:1 .0.6 ~kick anger cross .1.4' }
    }
  },
  rep_kevin_simple_bad_2a: {
    view: { x: 616, z: 1.9 }, kevin: 'type .0.6 note .0.5 type .0.5 cheer .0.3 again', m: 'r look ! .1 anger .1.4 again',
    after: {
      0: { things: [thing('zap', 'og2', 624, 112, { depth: 136, late: 1.2, lasts: 0.7 })], m: '>26 reach .0.4 push .0.4 show/cable note .1.2 l *40 @570,136 cross/cable .1', kevin: 'type .1.2 ! yell anger say:1.4 cheer ~kick .0.8 sad' },
      1: { m: '.0.6 l *44 @506,138 hide .1 back *44 @574,136 r cross note .1.4 reach .0.6 show/cable .1.6', kevin: 'type .3 ! .0.5 l sad .1 stand show/cable .0.8 reach/cable .0.6 idle/- sad nod .0.6 sit sad' },
      2: { m: 'chat/phone .1.2 note look/phone .0.6 cross .1.6', kevin: 'type .1.4 ? .0.4 type .0.3 anger yell say:1 ~kick .0.4 look/phone anger .1' }
    }
  },
  rep_kevin_simple_bad_2b: {
    view: { x: 650, z: 1.75 }, m: 'type .0.4 idle ? .0.3 type .0.4 idle anger .0.5 look .0.8 scratch again', kevin: '+headphones lean note .1.4 r cheer .0.4 lean .1 again',
    after: {
      0: { m: 'push .0.5 idle sleep .0.6 sad .1 zzz type .0.8 look ! anger .0.8 again', kevin: 'tinker/phone .1 cheer note .0.8 lean .1.6 again' },
      1: { kevin: '.0.8 *30 @560,138 .3 @600,130 sit .0.4 type .0.3 idle ? type .0.3 anger ~kick .0.6 yell .0.6', m: '.1.2 stand *44 @622,134 l push/paper .0.6 idle/- r *44 @690,132 sit type note .2' },
      2: { view: { x: 96, z: 1.9 }, shots: ['og4:104,110,2+0.4-9'], m: 'hide', extras: { me: 'mueller@og4:136,138<', h: 'hrclerk@og4:90,132> sit' }, me: 'yell ~point say:1.4 anger .1 sad .1.4 again', h: '.1.4 ~shrug note say:1.4 write/paper .1 push/paper .0.4 idle/- again' }
    }
  },
  rep_kevin_simple_bad_2c: {
    view: { x: 650, z: 1.75 }, m: 'look ! .1 anger look .1.2 sad .1.2 again', kevin: 'chat/phone .0.8 cheer note .0.6 lean .1.2 again', people: { chantal: 'og1:150,132> sit' }, line: { floor: 'og1', x: 152, y: 132, w: 110 }, chantal: 'chat/phone .0.6 cheer note .1 again',
    after: {
      0: { m: 'type .1 note l wave .1.2 cross .1.4', kevin: 'look/phone .1.2 ! ? .0.6 push/phone .0.4 sweat r .1 shiver .0.8' },
      1: { m: 'type .0.8 ~thumbs .0.8 look ! .0.8 sad sleep .0.8', kevin: '.1.2 yell ! say:1 chat/phone .0.8 cheer note .1', chantal: '.2 chat/phone note cheer .0.8 clap .1.2 again' },
      2: { m: 'chat/phone .0.8 l ~shrug note .0.8 lean .1.6', kevin: 'look/phone .1.4 ? scratch .1 ... idle/- type .1' }
    }
  },
  rep_kevin_nemesis_1: {
    view: { x: 440, z: 1.75 }, things: [thing('desk', 'og2', 424, 138, { depth: 139 }), thing('sign', 'og2', 440, 89, { text: ['BESSERE IT-HILFE', 'BETTER IT HELP'], col: '#2f7a45', depth: 138 }), 'laptop@og2:432,122,140'], kevin: '^42,0 l say:1.4 show/card ~show/card .0.6 reach .0.4 again', extras: { a: 'clerk1@og2:410,138>', b: 'lena@og2:389,144>', c: 'plomp@og2:368,145>' }, a: 'look .0.8 reach .0.5 idle/card heart .1.4 idle/- again', b: 'lean .1.6 look/phone .1 again', c: 'idle zzz .2 ~point .1 again', m: '^60 l ! .1.4 anger .1 ? .1 again',
    after: {
      0: { things: [thing('desk', 'og2', 424, 138, { depth: 139 }), 'laptop@og2:432,122,140', thing('sign', 'og2', 440, 89, { text: ['BESSERE IT-HILFE', 'BETTER IT HELP'], col: '#2f7a45', depth: 138, lasts: 0.8 })], m: '*80 >43 reach .0.3 tinker/paper .0.8 push/paper .0.4 idle/- anger cross .1.4', kevin: '.0.6 ! r .0.4 cheer note say:1 write/clipboard .1', a: '.1 yell say:1 ~point .0.6 again', b: '.1.2 anger cross .1 ~kick .0.6 again', c: '.1.4 yell .0.6 cross .1 again' },
      1: { shots: ['og2:728,112,2+1.8-2.6'], m: '*96 @690,132 r sit type .1.4 ~thumbs .1 type', kevin: '.4.4 look ! ? .0.8 yell say:1 ~shrug .0.6 note tinker/laptop .1.2' },
      2: { m: '*20 >44 show/mug say:1.2 .0.8 idle/- heart .1.4', kevin: '.1 r ? .1 reach .0.4 drink/mug ... .1 scratch/mug .1', a: '.1.4 ? .1.4 look/card .1 again' }
    }
  },
  rep_kevin_nemesis_2a: {
    view: { x: 636, z: 1.6 }, m: 'r shiver .0.7 ! idle .0.3 shiver .0.6 idle ? .0.8 anger push .0.5 idle .0.5 again', kevin: 'r phoneup/phone say:1 note .1.2 again',
    after: {
      0: { things: [thing('snippets', 'og2', 682, 128, { w: 14, n: 8, inks: ['#3f5157', '#313f44'], late: 0.8, depth: 131 })], m: 'shiver .0.8 stand +torn yell ! .0.4 *104 @470,138 hide', kevin: 'phoneup/phone .1.4 ! cheer l *110 @470,138 hide' },
      1: { m: 'clap cheer note .1 ~thumbs say:1 .1 l look .2.4 ! stand heart ~thumbs .1', kevin: '.0.8 ... idle/phone .0.6 ? .0.4 *54 @664,134 r tinker/bottle .1.6 idle/- ~thumbs .1' },
      // still glued, he rolls over, chair and all, and drops it into the shredder
      2: { things: [thing('seat', 'og2', 690, 132, { under: 'mueller', depth: 131.5 }), 'shredder@og2:660,137,137', 'phone@og2:636,117,133+1.4-2.1', thing('snippets', 'og2', 662, 138, { w: 16, n: 10, inks: ['#23262d', '#5aa9ff', '#23262d', '#c9cfd6'], late: 4.9, depth: 138 })], m: 'cross .1.4 l look idea .0.9 *64 %-36 reach .0.4 show/phone note .0.4 %-2 push/phone .0.6 idle/- r ~thumbs note .1.6', kevin: 'idle/phone cheer note .0.2 *110 @634,137 push/phone .0.4 idle/- l *90 @470,138 hide' }
    }
  },
  rep_kevin_nemesis_2b: {
    view: { x: 424, z: 1.7, y: 114 }, shake: 0.1, things: [thing('sheets', 'og2', 420, 100, { dir: 1, depth: 139 }), thing('sheets', 'og2', 400, 100, { dir: -1, depth: 138 }), 'clownprint@og2:404,134,139+2', 'clownprint@og2:446,138,141+3'], kevin: '^42,12 l tinker/laptop .1 cheer/laptop note .1 again', wichtig: '^48,10 l ? .1 ! yell say:1.4 anger .0.8 again', m: 'l ! .0.6 r sweat .0.6 reach .0.4 look/paper ! .0.8 idle/- again',
    after: {
      0: { m: 'r yell ~point say:1.4 anger .1 cross .1.4', kevin: '! sweat .0.6 r show/laptop ! shiver/laptop .1 sad .1 idle/- l ~kick anger .0.6 cross', wichtig: '*34 >30,10 yell anger say:2 ~point .0.6 yell say:1.4' },
      1: { m: 'r ~shrug say:1.6 ~show sweat .1 nod .1', kevin: '... .1.4 ! .0.8 look .0.8 heart say:0.8 idle/- nod .1', wichtig: '? .1.6 ... .0.8 nod cross .0.8 r *26 off:560,138' },
      2: { shake: 0, things: [...CLOWN_PRINTS.map(([p, x, y]) => `${p}@og2:${x},${y},${y}`), thing('sheets', 'og2', 420, 100, { dir: 1, depth: 139, lasts: 1.6 })], m: '*90 @457,138 push .0.4 show/cable .0.3 @396,138 push .0.4 show/cable .0.3 @413,139 idle/- sweat sleep .0.8 sad', kevin: 'idle/- clap .0.7 idle .0.5 clap .0.7 idle .0.5 again' }
    }
  },
  rep_kevin_nemesis_2c: {
    things: ['petition@og2:371,85,3'], kevin: '^10 l ~point say:1.4 r cross note .1.2 again', m: '^18 l look ! .1.4 anger .1.2 again',
    after: {
      0: { extras: { h: 'hrclerk@og2:340,138> hidden *60' }, m: '*70 >10 yell say:1 ~kick .0.4 shiver .0.6 >26 l anger cross .1.2', kevin: 'r yell say:1 ~kick .0.4 shiver .0.6 =6 anger cross .1.2', h: '.1 back @415,138 ! l yell say:1 .0.4 r show/paper say:1.2 ~point/paper .1' },
      1: { things: ['petition@og2:371,85,3-1.1', thing('snippets', 'og2', 384, 136, { w: 26, n: 14, late: 1.4 })], extras: { a: 'clerk1@og2:350,138> hidden', b: 'lena@og2:460,140< hidden' }, m: '.0.2 *60 @398,129 l reach .0.4 tinker/paper anger .1.2 push/paper .0.4 idle/- .0.6 ... sweat .1', a: '.1.2 back ! sad .1.4 look .1', b: '.1.4 back ... look .1.8', kevin: '*50 @430,132 l cross note .1.6' },
      2: { things: ['petition@og2:371,85,3-4.8'], m: '.0.2 *60 @398,129 l write/pen .1.4 idle/- r ~thumbs note .0.6 *40 @444,130 l nod .1', kevin: '*50 @424,132 l ? .2 ! cheer note .1.2 *44 @400,130 l reach .0.6 idle/paper r ~thumbs/paper .1' }
    }
  },
  rep_kevin_filler_good_1: {
    things: [thing('glow', 'og2', 669, 98, { w: 12, h: 20, col: '120,255,110', a: 0.4, depth: 700 })], kevin: 'show/can say:1.4 sweat .0.8 look/can ? .1 again', m: 'l look ! .1.4 scratch .1.2 again',
    after: {
      0: { things: [], m: 'reach .0.5 drink/can .0.8 ! shiver .0.8 cheer .0.2 shiver .0.8 idle/can ! .0.4 again', kevin: '.0.6 idle/- look .0.8 ! ... .1 ~thumbs .1 again' },
      1: { things: [], m: 'l ~cross say:1 .1.6 ... .1 again', kevin: '.1 anger drink/can .0.8 ! shiver .1.4 =2 .0.12 =-2 .0.12 shiver .1.2 again' },
      2: { view: { x: 780, z: 1.8 }, shots: ['og5:780,110,1.9+0.4-9'], m: 'hide', kevin: 'hide', extras: { me: 'mueller@og5:722,140> *22', k: 'kevin@og5:702,143> *22' }, things: ['greencan@og5:742,121,139+2.2'], me: 'carry/can @740,140 reach/can .0.6 idle/- l note *44 off:660,140', k: 'look .1.8 sweat .1 l note *44 off:640,143' }
    }
  },
  rep_kevin_filler_good_2: {
    kevin: 'look/phone sad .1 show/phone say:1.4 ~shrug/phone .0.8 again', m: 'l look .1.4 ? .1 scratch .1.2 again',
    after: {
      0: { m: '~cross say:1.2 note .1.4 r type .1.4', kevin: '.1.2 ! anger say:1 push/phone .0.25 idle/phone .0.15 push/phone .0.25 idle/phone sad .0.8 again' },
      1: { view: { x: 490, z: 1.9 }, shots: ['og2:486,110,2.1+0-10'], m: 'hide', kevin: 'hide', extras: { me: 'mueller@og2:456,140>', k: 'kevin@og2:486,138<' }, me: 'phoneup/phone .1 ~point/phone say:0.8 phoneup/phone .1 ~thumbs/phone .1.4', k: 'cross .1.6 ~thumbs .1 ! look/phone cheer heart .0.8 clap/- .0.8' },
      2: { m: '~shrug say:1 .1 r type .1.6', kevin: '.1 sleep .0.5 say:1 look/phone ... .1.4 scratch/phone ? .1.4 again' }
    }
  },
  rep_kevin_filler_bad_1: {
    view: { x: 650, z: 1.75 }, shake: 0.06, kevin: 'type ! .0.5 idle .0.15 type .0.4 idle .0.1 type ! .0.7 idle note .0.3 again', m: 'type .0.5 shiver .0.3 look anger .0.8 scratch .0.8 again',
    after: {
      0: { shake: 0, kevin: '*76 @506,138 hide .3 back @600,130 sit type .0.4 ? .0.3 type .0.4 anger yell say:1 ~kick .0.4', m: '.0.9 stand *56 @624,134 l tinker/driver .1 note r *60 @690,132 r sit lean note .2' },
      1: { m: 'r +headphones type .0.8 shiver .0.4 sad .0.8 scratch .0.8 again' },
      2: { shake: 0.12, m: 'l yell say:1 ~point anger .1.4 r scratch anger .1', kevin: '.1 ... lean say:1 ~show .0.4 type ! .0.5 type ! .0.5 cheer note .0.4 type ! .1 again' }
    }
  },
  rep_kevin_filler_bad_2: {
    view: { x: 650, z: 1.75 }, things: ['pudding@og2:700,117,134', 'banana@og2:712,117,135', thing('crumbs', 'og2', 697, 118, { w: 14, cols: ['#f4becd', '#f49ac8', '#f4becd'], depth: 133.5 })], kevin: 'type .0.8 lean note .1.2 l look .0.8 r again', m: 'look ! .1 l anger .1 r look .1 again',
    after: {
      0: { things: ['banana@og2:712,117,135', 'pudding@og2:612,116,134+1.4'], m: 'l stand *60 @640,134 push .0.4 yell say:1.2 ~point anger .1 ! ... .1', kevin: 'type .1.2 ! r ~shrug .1 cheer note .1' },
      1: { things: ['pudding@og2:700,117,134-0.9', 'banana@og2:712,117,135-1.8', 'bin@og2:652,132,131'], m: 'reach .0.5 l push .0.4 r reach .0.5 l push .0.4 idle sad ... .1.4', kevin: 'l look .1.4 cheer note say:1 wave .0.8 r type .1' },
      2: { things: ['pudding@og2:700,117,134-0.6', 'banana@og2:712,117,135-0.6', thing('backpack', 'og2', 617, 138, { depth: 137 })], m: 'reach .0.6 stand idle/banana *30 @638,136 push/banana .0.6 idle/- note *30 r @690,132 sit cross note .1', kevin: '+headphones type .3 idle .0.4 type .2' }
    }
  },

  // ---------- Chantal ----------
  rep_chantal_story_1: {
    chantal: 'r sleep .0.8 sad idle/mug .0.6 say:2 sad .0.8 ~shrug/mug .0.6 again', m: 'l ? .1.4 nod .1 drink/mug .1.2 idle/mug again',
    after: {
      0: { m: '~cross say:1 .1.2 ... .1.4', chantal: '.1 ... .0.8 cross anger .0.8 say:1 phone/phone .0.4 l *40 off:20,138' },
      1: { m: 'lean say:1.4 ~point .0.8 nod note .1.4', chantal: '? .1.2 ! .0.8 heart note say:1 reach .0.5 clap .1.2' },
      2: { m: '~show say:1.2 money .1.4 nod .1.2', chantal: '.1 ... anger .0.8 ~shrug say:1 reach .0.5 idle nod money .1.2' }
    }
  },
  rep_chantal_story_2a: {
    things: [thing('sparkle', 'og2', 673, 94, { w: 12, h: 12, depth: 700 })], chantal: 'show/goldbox heart say:1.6 ~thumbs/goldbox .0.6 note .1 again', m: 'l ! .1.2 look heart .1.4 again',
    after: {
      0: { things: [thing('sparkle', 'og2', 673, 100, { w: 8, h: 14, depth: 700, late: 1.6 })], m: 'l reach .0.5 tinker/goldbox .1.1 loop show/stapler ! heart .1.2 ~thumbs/stapler .1.4 again', chantal: '.0.6 idle/- loop cross note say:1.2 ~thumbs .1.6 again' },
      1: { things: [thing('sparkle', 'og2', 668, 108, { w: 12, h: 12, depth: 700 })], m: 'nod ~thumbs say:1 .1.6 again', chantal: 'nod .1 heart idle/goldbox ~thumbs/goldbox .1.4 again' },
      2: { things: [], m: '~point say:1.2 cross .1.6', chantal: '.1 ! shiver ... idle/- .1 anger say:1 ~point .0.6 l *40 off:560,138' }
    }
  },
  rep_chantal_story_2b: {
    view: { x: 636, z: 1.65 }, chantal: 'lean say:1.6 money ~show .1 look/phone .0.8 again', m: 'l ? .1.4 nod .1.2 again',
    after: {
      0: { m: 'push .0.3 idle ~point say:1.2 ~show .1.6', chantal: '.1.2 ... anger say:1 ~shrug .0.4 l off:540,138' },
      1: { m: '~cross say:1.2 cross .1.6 sweat', chantal: '.1.2 ~shrug say:1 note .0.6 l look/phone off:540,138' },
      2: { m: 'cheer .0.8 idle/can drink/can note .1.2 ~thumbs/can .1', chantal: 'show/can .0.4 cheer .0.4 idle/- ~thumbs heart .1.6' }
    }
  },
  rep_chantal_story_2c: {
    shake: 0.05, wichtig: 'r yell anger say:2 ~point .0.6 yell say:1.4 again', chantal: 'cross note .1.6 look/phone .1 again', m: 'l ! shiver .1.4 sweat ~shrug .1.2 again',
    after: {
      0: { m: 'stand yell say:1.2 ~kick anger cross .1.4 sweat', wichtig: '.1.2 ! shiver .0.6 yell anger say:2 ~kick .0.4 yell say:1.6' },
      1: { m: '~show say:2 ~point say:1.6 cross .1.2', wichtig: '? .1.6 scratch ... .1.2 nod ~shrug .0.6 l *26 off:560,138', chantal: '.1.6 ! anger .1 cross ~kick .1 anger' },
      2: { m: 'nod sad .1.6 sleep .0.8 r type sad', wichtig: 'cross nod .1.4 ~point say:1 l *26 off:560,138', chantal: 'note .1.4 ~thumbs .0.8 heart' }
    }
  },
  rep_chantal_simple_good_1: {
    chantal: 'look/laptop sad .0.8 scratch .0.6 show/laptop say:1.6 ~point/laptop .0.6 again', m: 'l look .1.4 ? .1.2 again',
    after: {
      0: { m: '~cross say:1 ~thumbs .1.6 r type note .1', chantal: '? look/laptop .1.2 ! heart .0.8 cheer/laptop .0.6 l *34 off:560,138' },
      1: { m: 'r type .1.4 l ~thumbs .1.2', chantal: 'look/laptop .1.6 ! cheer note .0.8 clap heart .0.8 l *56 off:560,138' },
      2: { things: [], m: 'show/paper say:1 ~point/paper .1 idle/- r type .1', chantal: '? .1.4 look/laptop ? .0.8 anger say:1 l off:560,138' }
    }
  },
  rep_chantal_simple_good_2a: {
    things: ['smoothie@og2:698,117,134+2.6'], chantal: 'show/smoothies say:1.5 heart reach/smoothies .0.5 loop show/smoothie say:1.2 .0.5 drink/smoothie .1 idle/smoothie heart .0.8 again', m: 'l ! .1.6 reach .0.5 r push/smoothie .0.4 idle/- l loop look ? .1.4 idle .1.2 again',
    after: {
      0: { m: '? say:0.8 .1.4 nod .1.4 nod .1.4 again', chantal: 'idle/smoothie ~thumbs/smoothie say:2 ~show/smoothie say:2 heart .0.6 again' },
      1: { things: ['smoothie@og2:698,117,134-0.4'], m: 'r reach .0.4 l loop drink/smoothie .0.8 ! shiver/smoothie .0.6 drink/smoothie .0.6 ~thumbs/smoothie sweat .1.4 again', chantal: 'idle/smoothie .0.8 look/smoothie heart .1.2 ~thumbs/smoothie .1 drink/smoothie .0.8 again' },
      2: { things: ['smoothie@og2:698,117,134-1.5'], m: '~cross say:0.8 .0.8 r reach .0.4 drink/mug .1 l ... .1.4', chantal: 'idle/smoothie .0.8 anger ~shrug/smoothie:0.6 .0.3 *50 >16 reach .0.4 idle/smoothies say:0.8 l off:560,138' }
    }
  },
  rep_chantal_simple_good_2b: {
    things: ['bottleglow@og2:704,117,134'], chantal: 'reach .0.5 idle say:1.6 ~shrug .0.8 look/phone anger .0.8 again', m: 'l look .1 r look ? .1.4 again',
    after: {
      0: { m: 'l ~point say:1 heart .0.6 reach .0.5 drink/donut heart .1.2', chantal: '.1 ? ! note .0.6 show/donut .0.5 idle/- cheer note say:1 .0.8' },
      1: { things: ['bottleglow@og2:704,117,134-3.2', thing('glow', 'og2', 696, 100, { w: 22, h: 20, col: '90,255,120', a: 0.5, depth: 700, late: 1.4, lasts: 2 }), thing('smoulder', 'og2', 708, 112, { much: 0.5, late: 3.2 })], m: 'r tinker/cable .1.4 ! heart cheer .1 idle/- .0.6 ! shiver sad .1', chantal: 'nod wave .1 l off:560,138' },
      2: { things: ['bottleglow@og2:704,117,134-1.6', 'bin@og2:652,132,131'], m: '~cross say:0.8 cross .1.6', chantal: '.0.8 ... reach .0.6 l push .0.5 idle anger off:560,138' }
    }
  },
  rep_chantal_simple_good_2c: {
    chantal: 'show/tapedlaptop say:1.6 ? .0.8 look/tapedlaptop sad .1 ~point/tapedlaptop .0.6 again', m: 'l look ! .1.2 scratch note .1.2 again',
    after: {
      0: { m: 'cheer note .0.8 clap note .0.8 lean note .1.2', chantal: '... .1.2 anger .0.8 say:0.8 l off:560,138' },
      1: { m: 'l reach .0.8 show/tape .1.2 idle/tape ... .1.4', chantal: 'show/tapedlaptop .0.8 show/laptop .0.8 ! cheer/laptop heart .0.8 look/laptop heart .0.8 ~thumbs/laptop say:1 .1' },
      2: { m: '~shrug say:1.2 nod .1 r lean note .1.2', chantal: '.1.2 ! anger yell/tapedlaptop say:1 ~kick .0.4 phone/phone l *70 off:560,138' }
    }
  },
  rep_chantal_bad_1: {
    chantal: 'phoneup/phone say:1.4 ~point/phone .0.4 =6 phoneup/phone .1 =0 selfie/phone .0.8 again', m: 'l ! .1 shiver .0.8 sweat .1 ... .1 again', things: [thing('stink', 'og2', 712, 104, { w: 18, depth: 701 }), 'pizza@og2:704,117,134'],
    after: {
      0: { m: '~show say:0.8 cheer note .1.2 ... .1.4 sad .1 again', chantal: 'phoneup/phone .1.2 ! cheer/phone heart .0.8 phoneup/phone .1 clap/- .0.8 again' },
      1: { things: ['pizza@og2:704,117,134'], m: 'kick .0.4 idle ! .0.8 sweat ~shrug .1.2', chantal: '=-16 ! yell/phone say:1.2 .0.4 cross/phone anger .0.8 ~point/phone .0.4 l *40 off:560,138' },
      2: { things: ['pizza@og2:704,117,134'], m: 'r type .1 l note .0.8 r cross lean note .1.4', chantal: 'phoneup/phone .1.4 ? push/phone .0.3 phoneup/phone .0.4 yell/phone say:1 ~shrug/phone .0.6 again' }
    }
  },
  rep_chantal_bad_2a: {
    view: { x: 700, z: 1.95 }, things: [thing('confetti', 'og2', 696, 117, { w: 44, n: 30, top: 100, inks: ['#f49ac8', '#ff8fd0', '#fff0fa'] }), 'pinkletter@og2:704,117,135', thing('sparkle', 'og2', 676, 88, { w: 64, h: 44, depth: 701 })], m: 'look ! .1 reach .0.4 look ? .0.8 anger .1 scratch .1 again', chantal: '^-56,4 r lean note .1.4 ~thumbs .1 again',
    after: {
      0: { m: 'l ~point say:1.4 anger .1.4 ... sad .1.4' },
      1: { view: { x: 176, z: 1.9 }, shots: ['og1:176,110,2+0.4-10'], things: ['mug@og1:190,117,134'], m: 'hide', extras: { me: 'mueller@og1:172,134>' }, me: 'l look .0.6 r push/tape .1 show/tape .0.4 push/tape .1 idle/- note cheer .0.8 *44 @212,134 l note .1.4' },
      2: { things: ['keyboard@og2:700,117,135-0.8', 'bin@og2:652,132,131', 'keyboard@og2:700,117,135+4.4', thing('confetti', 'og2', 696, 117, { w: 44, n: 12, top: 108, inks: ['#f49ac8', '#ff8fd0', '#fff0fa'] })], m: 'anger reach .0.5 stand *26 @672,134 l push .0.6 idle *60 @690,132 r sit push/box .0.6 idle/- type .0.4 scratch sad .1' }
    }
  },
  rep_chantal_bad_2b: {
    m: 'look ! .0.6 type .0.3 idle ! .0.5 type .0.3 idle ! .0.4 anger .0.6 look .0.8 again',
    after: {
      0: { m: 'type .1.2 note lean .0.8 type .0.8 cross note .1.4 again', people: { wichtig: 'og5:748,126< sit' }, line: { floor: 'og5', x: 744, y: 130, w: 110 }, wichtig: 'type .1.2 look ? .0.8 type .0.4 look ! .0.6 anger .1 again' },
      1: { view: { x: 560, z: 1.8 }, things: [thing('sign', 'og2', NO_CHOCOLATE.x, NO_CHOCOLATE.y, { ...NO_CHOCOLATE, depth: 2, late: 2.6 })], extras: { a: 'clerk1@og2:470,138> show/chocolate' }, m: 'write/paper .0.6 stand *60 @560,132 reach .0.8 idle/- *34 @622,134 l anger cross .1.4', a: 'show/chocolate .2.6 look/chocolate sad .1 ... l *24 @380,138 hide' },
      2: { view: { x: 584, z: 1.65 }, people: { chantal: 'og2:462,136>' }, m: 'type .1.2 zzz .0.6 type .1 sleep .0.5 type .1.2 ~thumbs .1 again', chantal: '*30 @480,136 r .0.3 cheer note say:0.8 wave .0.8 idle .0.6 idle/phone .1 look .1.4' }
    }
  },
  rep_chantal_bad_2c: {
    things: [thing('tune', 'og2', 650, 86, { w: 60, depth: 2 })], chantal: 'cheer heart say:1.4 dance .1.6 show/phone .0.8 again', wichtig: '^-10,4 cross ? .2 nod .1.4 again', m: 'l ! .1 sweat .1.2 ~shrug .1.2 again',
    after: {
      0: { things: [thing('tune', 'og2', 650, 86, { w: 60, depth: 2 }), 'secondmonitor@og2:720,117,134+4.4'], m: '~show say:1.2 money .1 stand dance .1.6 l .0.6 dance .1 ... r cross heart .1.4', chantal: '.1.2 anger .0.4 show/money .0.6 idle/- phoneup/phone .1.8 cheer/phone note .1.4', wichtig: 'nod .1.6 clap .1.4 again' },
      1: { m: 'stand cheer .0.35 idle .0.35 point .0.35 idle .0.35 l cheer .0.35 idle .0.35 point .0.35 r sweat again', chantal: 'dance .1.6 cheer heart .0.8 phoneup/phone .1.2 idle/- again', wichtig: '... .1 =-8 .0.25 =-12 .0.25 =-8 .0.25 =-10 cross say:1.2 ~cross .1 again' },
      2: { things: [], m: '~cross say:1 r type .1.4', chantal: '.1 ! ~shrug say:1 sad cross .0.8 l *30 off:560,138', wichtig: 'nod .1.6 l *26 off:560,140' }
    }
  },
  rep_chantal_nemesis_1: {
    view: { x: 418, z: 1.75 }, things: ['mocking@og2:380,84,3', 'mocking@og2:424,84,3', 'mocking@og2:460,86,3', 'mocking@og2:500,84,3'], chantal: 'r phoneup/phone note .1.4 say:1 .0.6 again', m: 'r look ! .1 l .0.6 anger yell .0.5 ~kick .0.6 again',
    after: {
      0: { things: ['mocking@og2:380,84,3', 'mocking@og2:424,84,3-0.8', 'mocking@og2:460,86,3-2.4', 'mocking@og2:500,84,3', thing('snippets', 'og2', 430, 137, { w: 50, n: 20, late: 1.2 })], m: 'reach .0.5 tinker/paper anger .0.6 *70 @462,136 reach .0.5 tinker/paper anger .0.6 push/paper .0.3 l yell/- .0.6 cross', chantal: 'phoneup/phone .1.4 *40 @440,140 phoneup/phone say:1.4 ~point/phone .0.6 phoneup/phone .1' },
      1: { m: '*60 @560,138 hide .0.6', chantal: 'phoneup/phone .2.4 ? push/phone .0.4 yell/phone ! say:1 ~kick .0.5 look/phone anger .1', line: { floor: 'og2', x: 704, y: 132, w: 100 }, extras: { me: 'mueller@og2:690,132> sit type hidden' }, me: '.2 back type .1 cross note .1.4 again' },
      2: { m: 'l say:1.6 ~show sad nod .1 say:1 ~shrug .1.4', chantal: 'phoneup/phone .1.4 ? idle/phone .0.8 ! cheer/phone heart .0.8 selfie/phone .1' }
    }
  },
  rep_chantal_nemesis_2a: {
    view: { x: 190, z: 1.75 }, chantal: '^18,-15 l yell say:2 ~point cheer .0.5 r yell say:1.2 again', wichtig: '^40 l ! .0.6 yell anger say:1.8 ~point .0.6 again', m: '^-22,-1 r sit ! .1.2 ? .0.6 sweat .1 again', extras: { a: 'clerk2@eg:278,139< sit', b: 'jansen@eg:112,140>' }, a: 'look .1.6 ? lean .1.4 again', b: 'phoneup/phone .1.6 idle/phone note .1 again',
    after: {
      0: { m: 'lean ~point say:0.8 cross note .1.6', chantal: '.1 ! *90 >38,7 l sad .0.6 anger .0.6 sad *84 @332,148 hide', wichtig: 'yell anger say:2.4 ~point .0.8 cross nod .1' },
      1: { m: 'stand yell say:0.6 ~show say:1.4 cheer .0.4 =-26 .0.2 =-22 .0.2 =-26 .0.2 =-22 sweat .1', wichtig: '.0.6 ... .1 scratch .0.8 ~point say:1 =42 .0.2 =38 .0.2 =42 .0.2 =40 *30 @332,147 hide', chantal: '! .1.6 *90 >38,7 l ? .1.4 heart say:0.8 ~shrug .1' },
      2: { m: 'stand idle .0.4 r *30 @330,146 hide', chantal: 'yell say:1.4 ~point ! .0.8 again', wichtig: 'yell anger say:1.8 ~point .0.6 again' }
    }
  },
  rep_chantal_nemesis_2b: {
    wichtig: 'yell anger say:1.8 ~point .0.6 cross look ? .1 again', m: 'l sweat .1.4 ... .1 scratch .0.8 again', people: { chantal: 'og5:486,136>' }, line: { floor: 'og5', x: 490, y: 134, w: 110 }, chantal: 'sad sleep .0.8 scratch .0.8 look/phone sad .1 again',
    after: {
      0: { line: null, extras: { ch: 'chantal@og2:566,138> hidden' }, m: '~shrug sad say:1 .0.6 sleep .0.6 r type .1.6 l .1.4 ~thumbs .0.8', wichtig: '.0.8 yell anger say:1.6 ~kick .0.4 l *60 off:560,134', chantal: 'hide', ch: '.3.6 back sad *50 @654,134 r sad say:1 .0.6 sleep heart' },
      1: { m: 'say:2 ~show say:2 ~point type .0.6 ~thumbs .1', wichtig: '? .1.4 scratch .1.2 ... .1 ~shrug .0.6 l *26 off:560,138', chantal: 'sad .2.4 look/phone .0.8 ! heart .0.8 chat/phone .1' },
      2: { m: '~point say:1.4 ~shrug .1.2 r look ... type .1.2', wichtig: '.1.2 ! anger nod .0.8 say:0.8 l *34 off:560,138', chantal: 'sad .1.4 ! .0.8 idle/- cross anger .2 look .1' }
    }
  },
  rep_chantal_nemesis_2c: {
    chantal: 'look sad .0.8 =2 .0.2 =-2 .0.2 =0 show/pinkshirt say:1.6 ~show/pinkshirt .0.8 again', m: 'l look ! .1.2 ... .1.2 sweat .0.8 again',
    after: {
      0: { m: '~cross say:1 cross .1.6', chantal: 'show/pinkshirt .1 ... ~shrug/pinkshirt say:0.8 l *34 off:560,138' },
      1: { m: '~point say:1 nod .1.2 reach .0.4 idle/pinkshirt sweat .1', chantal: '? .1.2 nod .0.8 idle/- say:0.8 ~thumbs .1.4' },
      2: { m: 'reach .0.4 push/pinkshirt .0.7 idle/- +pinkpolo =1 .0.2 =-1 .0.2 =0 sweat ... .1.8 cheer sad .1', chantal: '.0.6 idle/- .1.4 clap heart .1 =14 selfie/phone note .1 look/phone heart .0.8' }
    }
  },
  rep_chantal_filler_good_1: {
    chantal: 'show/laptop say:1.6 ~point/laptop ? .0.8 look/laptop .0.6 again', m: 'l look .1.4 nod .1 scratch .0.8 again',
    after: {
      0: { m: 'l reach .0.4 tinker/laptop .1.6 ~thumbs/laptop say:0.8 reach/laptop .0.6 idle/- ~thumbs .1.2', chantal: '.0.4 idle/- look .1.4 ! clap heart .1.4 idle/laptop cheer/laptop note .0.8 l *40 off:560,138' },
      1: { m: 'l show/redpen say:0.8 ~show/redpen note .1.2 idle/- r type .1.2', chantal: '.1 ... anger look/laptop .0.8 say:0.8 ~shrug/laptop l *34 off:560,138' },
      2: { m: 'l reach .0.4 idle/laptop say:1.6 ~point/laptop say:1.6 tinker/laptop .0.8 ~show/laptop say:1.4 ... .0.8 tinker/laptop .1', chantal: '.0.4 idle/- look .1 nod zzz .0.8 look/phone .0.8 nod/phone .0.8 nod/phone .0.8 ~thumbs/phone heart .1' }
    }
  },
  rep_chantal_filler_good_2: {
    chantal: 'look .0.8 ~point say:1.4 scratch ? .1 cross .0.8 again', m: 'l ? .1 look .0.8 ~shrug .1.2 again',
    after: {
      0: { things: [thing('boxes', 'og2', 636, 141, { n: 1, high: 1, depth: 137 })], m: '? say:0.6 .2.2 reach .0.4 push/greenshirt .0.6 idle/- +greenpolo sweat .0.6 =1 .0.2 =-1 .0.2 =0 ... .1', chantal: '.0.6 ! heart l crouch reach .0.8 stand r show/greenshirt .0.8 push/greenshirt .0.4 idle/- .0.8 clap heart .1.2' },
      1: { m: '~cross say:1 cross .1.2 r type .1', chantal: '.1 ~show say:1 =2 .0.2 =-2 .0.2 =0 l *34 off:560,138' },
      2: { m: 'stand ~show cheer say:0.8 l .0.4 r .0.4 cross note .1.2', chantal: '? .1.2 cheer note .1 say:1.2 ~point .0.8 note' }
    }
  },
  rep_chantal_filler_bad_1: {
    chantal: 'anger say:1.6 ~point ~show say:1 sad .0.8 cross .0.8 again', m: 'l ? .1.4 ... .1.4 again',
    after: {
      0: { view: { x: 176, z: 1.9 }, shots: ['og1:176,110,2+0.4-10'], m: 'hide', chantal: 'hide', things: [thing('pic', 'og1', 178, 131, { p: 'pc', depth: 131.5, way: [[0, 178], [1.7, 178], [3.4, 161]] })], extras: { me: 'mueller@og1:200,136< crawl', c: 'chantal@og1:142,139>' }, me: 'crawl push .1.6 *10 =-17 .0.4 *26 =8 stand l ~thumbs .0.8 scratch .1', c: 'cross look .2.6 ... .0.8 nod .0.8 ~shrug .1' },
      1: { m: '~cross say:1 ~point .1 r type .1.2', chantal: '.1 sleep .0.5 anger say:1.2 ~show/crystal .1 heart l *34 off:560,138' },
      2: { m: 'r type .1.6 sweat type .1.6 l .0.4 r type again', chantal: 'cross anger .1.4 ~kick .0.8 cross .1.2 yell .0.4 l *56 off:560,138' }
    }
  },
  rep_chantal_filler_bad_2: {
    view: { x: 712, z: 1.85 }, things: officeAlarm(738, { y: 74 }), m: 'type .0.5 ! .0.5 look anger .0.8 r type .0.6 sweat .0.8 again',
    after: {
      0: { view: { x: 176, z: 1.9 }, shots: ['og1:176,110,2+0.4-10'], m: 'hide', extras: { me: 'mueller@og1:168,136>', c: 'chantal@og1:140,139>' }, me: 'push .0.4 idle .0.6 push .0.4 idle ... .1 l ~show .0.8 sad .1.2 sleep .0.6', c: 'look .2 ! heart clap .1 ~thumbs say:0.8 .1' },
      1: { m: 'type .1.2 ~thumbs .1.2 look ! .0.8 sweat .1 type .1', people: { chantal: 'og1:150,132> sit' }, line: { floor: 'og1', x: 152, y: 132, w: 110 }, chantal: 'look .1.4 ! anger .0.6 type .0.4 yell .0.4 type .0.6 anger again' },
      2: { m: 'push .0.4 idle lean note .1.6 ! shiver .0.8 +headphones type .1', people: { chantal: 'og2:470,138>' }, shots: ['og2:470,110,1.9+2.6-7'], chantal: 'yell anger .2.6 yell say:2 ~kick .0.5 yell say:2 ~point .0.4 again' }
    }
  },

  // ---------- Egon ----------
  rep_egon_story_1: {
    view: { x: 76, z: 1.95, y: 118 }, things: [...LEAK(), 'toolbox@og2:14,136,136'], egon: '^30,8 l crawl loop tinker/driver .1.4 anger .0.6 tinker/driver .1.2 idle ? .1.2 again', m: '^48,8 l ! .1.4 look ? .1.4 again',
    after: {
      0: { things: [...LEAK(4.2), 'toolbox@og2:14,136,136', thing('jet', 'og2', 62, 114, { to: 46, fall: 14, depth: 127, late: 1.8, lasts: 1.2 })], m: '*80 @62,142 @42,133 r crawl tinker/cutters .0.6 shiver .0.6 tinker/cutters .1.2 heart kneel ~thumbs .1.4', egon: 'idle note .0.8 tinker/driver .3.4 kneel ~thumbs heart .1.2' },
      1: { m: 'phone/phone say:1.6 idle/- ~shrug .1.4', egon: '.1 ... .0.6 stand sleep .0.5 anger *50 @34,136 reach .0.3 idle/toolbox .0.3 l *30 off:-14,140', things: [...LEAK(), 'toolbox@og2:14,136,136-3.4'] },
      2: { things: [...LEAK(), 'toolbox@og2:14,136,136', 'bucket@og2:39,135,132'], m: 'shiver *20 @94,142 .0.3 look shiver .0.3 @58,144 .0.2 @26,141 r .0.4 idle/mug ... .1', egon: 'idle ! .1.4 anger .1.4 push .0.3 idle kneel say:1 ~point .0.6 crawl tinker/driver .1' }
    }
  },
  rep_egon_story_2a: {
    things: [thing('smoulder', 'ug', 196, 112, { much: 0.25 })], egon: 'l look .0.6 show/key say:1.6 ~show/key .0.8 nod .0.6 again', m: 'r ? .1.4 look ! .1.4 again',
    after: {
      0: { m: '~cross say:1.2 .1 ~shrug .1.4', egon: '.1.2 ~shrug/key say:1.2 .0.4 idle/- cross .1.4' },
      1: { m: '? ~show say:1.2 .0.8 ! sweat .0.4 l *40 @90,134 r sad .1', egon: '.1 ... .0.6 idle/- anger stand yell say:1 ~point .1 cross' },
      2: { m: 'nod reach .0.5 look/key heart .1 idle/key nod .1.4', egon: '.0.6 idle/- stand *20 >-12 push .0.3 idle .0.2 push .0.3 idle nod say:1.2 ~thumbs .1.4' }
    }
  },
  rep_egon_story_2b: {
    things: [thing('thermostat', 'og2', 398, 90, { depth: 3 })], egon: '^-6,-4 r loop raise .0.25 idle .0.15 raise .0.25 idle .0.15 raise .0.25 anger yell .0.4 idle say:1.4 ~point .0.4 again', m: '^6 l ? .1.4 look .1.4 shiver .0.6 again',
    after: {
      0: { m: '~show/hammer say:1 note .1.6', egon: 'r .1 cheer note .0.8 ~cross say:1.2 money .1.4' },
      1: { things: [thing('thermostat', 'og2', 398, 90, { depth: 3, warm: 2.4 }), thing('glow', 'og2', 392, 68, { w: 30, h: 28, col: '255,170,80', a: 0.4, depth: 4, late: 2.6 })], m: '.0.4 *40 @400,132 r raise .0.3 idle .0.2 raise .0.4 idle .0.2 raise .0.4 idle note l ~thumbs .1.4', egon: '*44 @372,146 r look .1.2 ! heart cheer say:1 clap .1.2 ~thumbs' },
      2: { m: '~shrug say:1.2 nod .1.6 shiver', egon: 'r .1.2 sleep .0.6 anger ~kick .0.6 l *40 off:296,134' }
    }
  },
  rep_egon_story_2c: {
    view: { x: 612, z: 1.6 }, things: [thing('frost', 'og2', 660, 60, { w: 130 })], m: 'shiver .1.2 type .0.5 shiver .0.8 sad again', egon: '^-32,11 r idle/broom loop say:1.4 ~shrug/broom note .1.4 idle/broom .1 again',
    after: {
      0: { things: [thing('steam', 'og2', 786, 100, { much: 0.5, depth: 139, late: 3, lasts: 2.4 }), thing('glow', 'og2', 756, 88, { w: 56, h: 30, col: '255,150,70', a: 0.5, depth: 4, late: 4.6 })], view: { x: 746, z: 1.6 }, line: { floor: 'og2', x: 512, y: 134, w: 110 }, m: 'stand *56 @738,140 @776,132 r crawl tinker/driver .2.2 +soot stand heart cheer .0.8 ~thumbs .1', egon: 'idle/broom .3.4 ? look/broom .1 sad .1.2' },
      1: { things: [], m: 'stand *70 @530,138 l show/donut say:0.8 .0.6 idle/- ~thumbs note .1.4', egon: 'idle/broom .2.2 reach/- .0.5 drink/donut heart .0.8 show/key ! say:1 idle/- ~shrug .1' },
      2: { things: [thing('frost', 'og2', 660, 60, { w: 130 }), 'heater@og2:480,139,138+1.8', thing('glow', 'og2', 470, 116, { w: 34, h: 28, col: '255,140,60', a: 0.45, depth: 139, late: 2.2 })], view: { x: 588, z: 1.6 }, m: 'yell say:1 ~point shiver .1 sad shiver .1.4 again', egon: '.0.6 ~shrug/broom say:0.8 note *24 l @500,137 reach/- .0.8 idle/broom r heart .1.6 ~thumbs/broom' }
    }
  },
  rep_egon_simple_good_1: {
    things: [thing('boxes', 'ug', 362, 133, { n: 1, high: 1, depth: 120 })], egon: '^-2,4 sit look/paper .0.8 scratch/paper ? .0.8 say:1.4 write/paper .0.6 ~cross/paper again', m: 'l ? .1.4 scratch .1 look .0.8 again',
    after: {
      0: { m: '~show say:1 ~shrug .1.6 note', egon: '.1 cheer/paper note .0.8 say:1 write/paper .1 ~thumbs/paper .1.2' },
      1: { m: '~point say:1 idea .1.2 nod .1.4', egon: '.1 ! scratch/paper .0.8 cheer/paper heart .0.6 write/paper .1.2 say:1 ~thumbs/paper .1' },
      2: { m: 'show/phone say:0.8 ~shrug/phone .1.6', egon: '.1 ... .0.8 ~cross/paper say:1.2 sad look/paper .1.2 scratch/paper .1' }
    }
  },
  rep_egon_simple_good_2a: {
    egon: '^-6 loop show/paper .0.5 cheer/paper heart .0.8 say:1.4 show/tape .0.8 ~show/tape .0.6 again', m: '^12 l ? .1.2 ~thumbs .1.2 look .0.8 again',
    after: {
      0: { m: '~cross say:0.8 ~thumbs .1.6', egon: '.0.8 ~shrug/tape say:1 note .0.6 l *30 idle/tape note off:296,134' },
      1: { m: '~point say:0.8 cheer note .1.2 ... sweat .1', egon: '.1 ... anger .0.6 push/tape .0.3 idle/- cross say:1 l *34 off:296,134' },
      2: { m: 'reach .0.4 show/tape heart .1 nod say:0.8 idle/tape .1.4', egon: 'push/tape .0.5 idle/- nod say:1 ~thumbs .1.4' }
    }
  },
  rep_egon_simple_good_2b: {
    egon: '^-4,-6 l look .0.6 r look .0.4 wave .0.6 say:1.6 ~point .0.6 again', m: 'l look .1.2 ? .1.2 nod .0.8 again',
    after: {
      0: { m: 'lean say:1 note .1 nod .1.2 ~thumbs', egon: '.0.8 cheer note .0.8 say:0.8 ~cross .0.6 nod .1.2' },
      1: { m: '~cross .0.6 *34 r chat/phone .1.4 ~thumbs .1', egon: '? .1 ! anger .0.6 cross .1 l *34 off:296,134' },
      2: { view: { x: 110, z: 1.85 }, shots: ['washroom:170,104,1.9+0-10'], m: 'hide', egon: 'hide', things: [thing('hideout', 'washroom', 152, 128, { w: 60, depth: 126 }), thing('woodchair', 'washroom', 182, 127, { depth: 126.5 })], extras: { me: 'mueller@washroom:182,127> sit' }, me: 'lean .0.8 look/book .1.4 cheer/book note .0.8 look/book .1 push/book .0.3 look/book .1 heart sleep/book zzz .1.4 again' }
    }
  },
  rep_egon_simple_good_2c: {
    egon: 'look/phone ? .0.8 push/phone .0.3 idle/phone ! .0.5 show/phone say:1.4 scratch/phone .0.6 again', things: [thing('tune', 'og2', 664, 92, { w: 16, depth: 701 })], m: 'l look .1.4 ? .1 look .0.8 again',
    after: {
      0: { things: [], m: 'reach .0.3 push/phone .0.3 idle/phone .0.2 push/phone .0.3 show/phone .0.6 idle/- ~thumbs .1.4', egon: 'idle/- look .1.2 sleep .0.6 heart say:0.8 ~thumbs .1.4' },
      1: { m: 'yell ! say:0.6 cheer .0.4 note clap .0.8 note .1', egon: 'shiver/phone .0.8 =-12 show/phone ! .0.8 ... anger yell/phone say:0.8 cross/- .1.2' },
      2: { m: 'say:2 ~show say:2 ~point .0.4 tinker/phone .0.8 show/phone .0.6', egon: '? .1.2 zzz .1 lean zzz .1.4 anger ~shrug say:0.8 .1' }
    }
  },
  rep_egon_simple_bad_1: {
    view: { x: 388, z: 1.85, y: 112 }, things: ['wetsign@ug:384,136,137'], egon: '^-30,8 r loop mop/mop .1.6 l mop/mop .1 r idle/mop say:1.2 ~point/mop note .0.8 again', m: '^34,6 l ! .1 look/phone .0.8 sweat .0.8 again',
    after: {
      0: { things: ['wetsign@ug:384,136,137', thing('puddle', 'ug', 348, 140, { w: 24, depth: 100 })], m: '*110 @356,140 ! shiver .0.15 ground sad .1.2 scratch .1 ... .1.4', egon: '=-54 idle/mop ! .1.4 cheer/mop note .0.8 ~point/mop say:1 note .1' },
      1: { things: ['wetsign@ug:384,136,137', thing('tracks', 'ug', 330, 139, { w: 84, depth: 100, late: 1 })], m: '*36 @330,140 l off:270,138', egon: '=-38 idle/mop ! .0.8 yell/mop anger say:1.4 ~kick .0.4 mop/mop .1 anger again' },
      2: { m: '~point say:1 ? .0.8 look/phone sleep .0.6 ... zzz .1 look/phone again', egon: 'idle show/paper say:3 ~point/paper say:3 ~cross .0.3 say:2 again' }
    }
  },
  rep_egon_simple_bad_2a: {
    view: { x: 630, z: 1.65 }, things: ['bin@og2:652,132,131', 'papers@og2:651,128,131.5', 'banana@og2:653,125,132', 'papers@og2:660,133,131', thing('stink', 'og2', 650, 112, { w: 18, depth: 701 })], egon: 'lean say:1.4 ~shrug note .1.4 again', m: 'l look ! scratch .1 anger .1.2 again',
    after: {
      0: { view: { x: 560, z: 1.7 }, things: [...TIPPED.pics.map(([p, x, y]) => `${p}@og2:${x},${y},100+4.4`), thing('snippets', 'og2', TIPPED.snippets.x, TIPPED.snippets.y, { ...TIPPED.snippets, depth: 100, late: 4.2 }), 'bin@og2:652,132,131+9'], m: 'stand *50 @528,140 l push/bucket .0.8 idle/- *50 @572,140 l ~shrug say:0.8 note .1', egon: '.4.4 ! l =-24 anger yell say:1.2 ~kick .0.5 shiver .0.4' },
      1: { m: 'l yell anger say:1.6 ~kick .0.4 yell say:1.4 again', egon: 'scratch .0.8 idle ~shrug say:0.8 lean note .1.2 scratch .0.6 again' },
      2: { things: [], m: 'stand idle/bag anger *24 @560,138 hide', egon: 'lean note .1.6 wave .1.2 note lean .1' }
    }
  },
  rep_egon_simple_bad_2b: {
    things: ['deadmonitor@og2:720,117,134', thing('note', 'og2', 728, 110, { col: '#f2e27a', depth: 136 })], m: 'r push .0.3 idle ? .0.6 crouch look ! .0.8 show/cable anger .1 sit idle/- again',
    after: {
      0: { m: 'sit idle/- l ~point say:1.4 anger .1.6 ... sad .1.4' },
      1: { things: ['deadmonitor@og2:720,117,134-3.4', 'secondmonitor@og2:720,117,134+3.4'], m: 'kneel tinker/cutters .1.2 anger tinker/cutters .1.2 sit show/cable sweat ~thumbs/cable .1.4 idle/- type .1' },
      2: { view: { x: 600, z: 1.6 }, things: ['deadmonitor@og2:720,117,134-7', 'secondmonitor@og2:720,117,134+7', thing('lead', 'og2', LEAD.x, LEAD.y, { ...LEAD, depth: 100, late: 4.4 })], extras: { a: 'clerk1@og2:470,138> hidden' }, m: 'stand *70 @504,140 reach/cable .0.5 *60 @690,132 r sit push/cable .0.5 idle/- type note .1', a: '.4 back *40 @540,138 ! shiver .0.4 ground .0.8 stand anger .1' }
    }
  },
  rep_egon_simple_bad_2c: {
    view: { x: 528, z: 2.05, y: 116 }, things: [SLIP()], egon: '^-12,4 lean note .1.6 ~point say:0.8 .0.8 again', m: '^20,4 l look .0.8 ! anger .1.2 look .0.8 again',
    after: {
      0: { things: [SLIP({ lasts: 0.8 }), SLIP({ late: 4.4 })], m: '*60 @540,138 l reach .0.4 idle/wetsign .0.2 *74 @652,138 hide idle/- .1 back *74 @566,134 l ~thumbs note .0.8 ! anger .1', egon: 'lean .1.4 r look .2 idle/wetsign .0.5 push/- .0.3 idle note ~thumbs .1' },
      1: { things: [SLIP({ lasts: 2.2 }), SLIP({ p: 'slipegon', late: 2.2 })], m: '@544,137 l kneel write/pen .1.8 stand cheer/pen note .1 ~point/pen .0.8', egon: 'lean .1.8 look ? .0.8 ! anger .1.2 cross' },
      2: { m: 'look .0.8 cheer note say:0.8 ~thumbs .1.6', egon: '.1 ! ... .0.8 scratch say:1 nod .1.2' }
    }
  },
  rep_egon_nemesis_1: {
    view: { x: 742, z: 1.6 }, line: { floor: 'og2', x: 506, y: 134, w: 110 }, things: [thing('radiatorgone', 'og2', 764, 98, { depth: 3 }), thing('frost', 'og2', 640, 60, { w: 200 })], m: 'shiver .1 look .0.6 shiver .1.2 sad again', egon: '^-36,10 r loop idle/bowl drink/bowl .0.8 heart note idle/bowl .1 ~cheer/bowl .0.6 again',
    after: {
      0: { m: 'type .1.6 note .0.6 type .1 cross note shiver .1.4', egon: 'drink/bowl .1 idle/bowl note .1.6 again' },
      1: { view: { x: 520, z: 1.8, y: 112 }, line: null, m: 'stand *80 @536,138 l say:1 ~show .1 reach .0.4 idle/brush *40 @478,140 knees wash/brush .1.6 sad .0.4 wash/brush .1.4', egon: 'idle/bowl .2 ... ? .0.8 push/brush .0.4 idle/bowl ~point/bowl say:0.8 drink/bowl note .2' },
      2: { view: { x: 606, z: 1.6 }, line: null, m: 'look .1 stand *80 @534,140 reach .0.3 show/keyring ! .0.3 *110 @690,134 cross/keyring note .1', egon: 'l drink/bowl .3 r ! idle/- scratch .0.5 yell anger say:1.4 ~kick .0.4 yell say:1 again' }
    }
  },
  rep_egon_nemesis_2a: {
    view: { x: 524, z: 1.95 }, things: NAILED(), egon: '^-32,4 r yell say:1.4 ~show/hammer .0.6 cross note .1 again', m: '^10 l push .0.4 idle .0.2 push .0.4 anger ! .0.6 ~kick .0.4 again', people: { wichtig: 'ug:446,136>' }, wichtig: '? look .1.6 scratch .1.4 again',
    after: {
      0: { things: [...NAILED(2.8), thing('pried', 'ug', SERVER_LOCK.x, SERVER_LOCK.y, { depth: 2, late: 2.8 }), thing('beamdown', 'ug', BEAM_DOWN.x, BEAM_DOWN.y, { ...BEAM_DOWN, depth: 2, late: 2.8 })], m: 'yell say:1.2 ~point .2 cross anger .1.2', egon: '! sweat .1.2 *50 >-18,4 r push/crowbar .0.8 idle/- *50 >-34,4 r sad .0.6 say:0.8 ~point anger .0.8', wichtig: '! yell anger say:2 ~point .0.6 yell say:1 cross .1' },
      1: { things: [...NAILED(4.6), thing('beamdown', 'ug', BEAM_DOWN.x, BEAM_DOWN.y, { ...BEAM_DOWN, depth: 2, late: 4.6 })], m: '~show say:1.6 ~shrug sweat .3 show/key .0.8 idle/- ~thumbs .1', egon: '? .1.8 ... .1 *50 >-18,4 r push/crowbar .0.8 idle/- *50 >-34,4 r nod say:0.8 reach .0.4 idle/key ~thumbs/key .1', wichtig: '.1 scratch ? .0.8 ~cross say:0.8 l *26 @400,136 hide' },
      2: { things: [...NAILED(3.4), thing('beamdown', 'ug', BEAM_DOWN.x, BEAM_DOWN.y, { ...BEAM_DOWN, depth: 2, late: 3.4 })], m: 'crouch push/key .0.6 idle/- sad .1.4 stand sleep .0.6 sad', egon: '.0.8 *50 >-18,4 r crouch reach .0.4 idle/key .0.3 stand push/crowbar .0.8 idle/key *50 >-34,4 r cheer/key note .0.8 idle/key note .1', wichtig: 'look ... .0.6 ~shrug l *26 @400,136 hide' }
    }
  },
  rep_egon_nemesis_2b: {
    view: { x: 660, z: 1.6 }, things: [thing('rubbish', 'og2', 620, 138, { w: 180, high: 56, depth: 133 })], m: '^-52,10 stand r ! .0.8 look .1 yell .0.5 sad .1 again', egon: 'lean say:1.2 ~shrug note .1.2 again',
    after: {
      0: { things: [thing('rubbish', 'og2', 620, 138, { w: 180, high: 56, depth: 133, shrinks: 6 })], m: 'l ~show say:1.4 sweat .1 ~shrug .1.4 sleep .0.6', egon: 'r .1.2 nod say:0.8 .0.4 *30 @604,140 sweep .2.4' },
      1: { things: [thing('rubbish', 'og2', 620, 138, { w: 180, high: 56, depth: 133, shrinks: 4.6 }), thing('fire', 'og2', 654, 122, { w: 26, h: 24, depth: 134, late: 0.8, lasts: 3.6 }), thing('smoulder', 'og2', 666, 110, { much: 0.6, late: 4 }), thing('charred', 'og2', CHARRED.x, CHARRED.y, { depth: 0, late: 3.4 })], m: 'show/torch .0.6 push/torch .0.6 idle/- ! .0.6 push/extinguisher .2 idle/- sweat shiver .1', egon: 'r .1 ! yell .0.4 *90 @624,140 push/extinguisher .2 idle/- sweat .0.6 l ... shiver .1' },
      2: { things: [thing('rubbish', 'og2', 620, 138, { w: 180, high: 56, depth: 133, lasts: 1 }), thing('rubbish', 'og2', 604, 138, { w: 42, high: 36, depth: 133, late: 1 }), thing('rubbish', 'og2', 690, 138, { w: 110, high: 56, depth: 133, late: 1, lasts: 1.6 }), thing('rubbish', 'og2', 742, 138, { w: 60, high: 56, depth: 133, late: 2.6 })], m: 'sweep/broom .1 *40 @666,141 sweep/broom .1 idle/- *40 @690,132 r sit type sad .1.6', egon: 'r cheer note .0.6 phoneup/phone .1.2 look/phone note .1 phoneup/phone .1.4' }
    }
  },
  rep_egon_nemesis_2c: {
    things: [thing('boxes', 'og2', 636, 141, { n: 1, high: 1, depth: 137 }), 'banana@og2:640,124,138', 'cable@og2:648,124,138'], egon: 'l ~point say:1 r say:1.2 ~point .0.4 cross .1.2 again', m: 'l look ! .1 sad .1.4 again',
    after: {
      0: { m: '.0.4 show/mug say:0.8 .0.6 idle/mug drink/mug heart .1.4 idle/mug .1', egon: '... .1.2 reach .0.4 drink/mug .0.8 nod idle/mug say:0.8 ~point/mug .1.2' },
      1: { m: 'stand *30 @672,136 l ground tinker/banana .0.8 l push .0.3 tinker/cable .0.8 push .0.3 scratch shiver .0.4 again', egon: '*24 @620,138 r look .1.4 nod .1 cross .1.2 again' },
      2: { things: [thing('junk', 'og2', 690, 132, { depth: 136, late: 1.8 })], m: '~cross say:0.8 .0.6 ! =2 yell .0.5 anger .1.4', egon: 'sad .0.8 reach .0.3 carry/box *30 @672,134 push/box .0.5 idle/- cross anger l *40 off:560,138' }
    }
  },
  rep_egon_filler_good_1: {
    egon: 'r look .0.8 scratch ? .1 ~point say:1.2 .0.6 again', m: '^28,4 l look .1.4 ? .1 again', things: [thing('glow', 'ug', 736, 111, { w: 12, h: 6, col: '255,170,60', a: 0.8, depth: 120 })],
    after: {
      0: { m: '~point say:1.2 nod .1.2 ~thumbs', egon: '.1.2 nod say:1 ~thumbs .0.6 idle/toolbox l *30 off:640,134' },
      1: { m: '~show say:1 cheer note .1.6', egon: 'l .1 r ... anger .0.6 *20 >8 r kick .0.4 idle .0.3 kick .0.4 idle anger .0.6', shake: 0.08 },
      2: { m: '~cross say:0.8 ~shrug .1.2 sweat', egon: '.0.8 sad say:1 .0.4 *20 >6 r reach .0.3 idle .0.2 push .0.3 idle .0.2 reach .0.3 idle ? .0.6' }
    }
  },
  rep_egon_filler_good_2: {
    egon: 'sweep .1 l look .0.6 r show/roll say:1.2 ~show/roll .0.6 push/roll .0.4 idle/- again', m: 'l ? .1.4 look ! .1.2 again',
    after: {
      0: { m: 'reach .0.4 show/roll heart .0.6 r push/roll .0.5 idle/- l ~thumbs say:0.8 .1.2', egon: '.1.6 cheer note heart .0.8 lean .1.4' },
      1: { m: '~point ! say:1 cross .1.4', egon: '.1 ... reach .0.4 idle/roll anger say:1 ~kick .0.5 l *44 off:560,138' },
      2: { m: 'show/donut say:0.8 .0.6 idle/roll heart ~thumbs/roll .1.4', egon: '? .1 ! reach .0.4 drink/donut heart .0.8 idle/donut nod .1' }
    }
  },
  rep_egon_filler_bad_1: {
    view: { x: 700, z: 1.9 }, things: ['tablefan@og2:720,117,134-1.6', FAN_OFF({ late: 1.6 }), thing('wind', 'og2', 686, 130, { w: 34, dir: -1, lasts: 1.6 })], egon: '.0.8 crouch push/cable .0.5 stand show/cable say:1.4 ~cross/cable anger .1 loop say:1.4 ~point/cable .1 again', m: 'l sweat .1 ! .0.8 sweat scratch .1 again',
    after: {
      0: { things: [FAN_OFF({ lasts: 2.6 }), 'tablefan@og2:720,117,134+2.6-2.6', FAN_OFF({ late: 5.2 }), thing('wind', 'og2', 686, 130, { w: 34, dir: -1, late: 2.6, lasts: 2.6 })], dark: { og2: [5.2, 99] }, m: 'cross .1.6 l look .0.4 r crouch push/cable .0.4 sit lean heart .2.4 ! look .0.8 anger .1', egon: 'nod idle/- .0.6 l *60 off:560,138' },
      1: { things: [FAN_OFF({ lasts: 4.4 })], m: '~point say:1.4 ~show/paper say:1 .0.4 sweat anger .1 sad', egon: '~cross say:1.4 ~show/paper say:1.2 .0.4 *30 @672,136 reach .0.4 idle/fan l *30 off:560,138' },
      2: { things: [FAN_OFF({ lasts: 1.2 })], m: 'nod sad .1.4 sweat .1', egon: '.0.6 *30 @672,136 reach .0.4 idle/fan nod say:0.8 l *30 off:560,138' }
    }
  },
  rep_egon_filler_bad_2: {
    view: { x: 500, z: 1.75 }, things: [thing('redtaped', 'og2', DOOR_TAPE.x, DOOR_TAPE.y, { ...DOOR_TAPE, depth: 100 })], egon: 'r lean note .1.4 wave .0.8 again', m: '^26,4 l push .0.4 look ! .0.8 anger .1 again',
    after: {
      0: { things: [thing('redtaped', 'og2', DOOR_TAPE.x, DOOR_TAPE.y, { ...DOOR_TAPE, depth: 100, lasts: 3 }), thing('snippets', 'og2', 540, 140, { w: 36, n: 14, inks: ['#e0453a', '#b3261e'], late: 3 })], m: '*60 @562,139 l kneel tinker/cutters .1.2 sweat tinker/cutters .1.2 stand show/tape anger .1', egon: '.1 ! yell say:1.4 ~point .0.4 write/paper .1.2 cross' },
      1: { things: [thing('redtaped', 'og2', DOOR_TAPE.x, DOOR_TAPE.y, { ...DOOR_TAPE, depth: 100, lasts: 5 })], m: 'phone/phone say:1 idle/- cross .1.6 note', egon: '.2 ! anger *40 @516,141 r kneel tinker .1.6 show/tape anger .1' },
      2: { m: '=-8 .0.3 =-3 shiver .0.4 =-12 sweat .0.5 *40 @483,137 .0.2 r cross anger .1', egon: 'lean note .1.8 ? ... .1 again' }
    }
  },
  // ---------- Dr. Wichtig ----------
  rep_ceo_story_1: {
    things: [thing('tune', 'og5', 742, 98, { w: 20, depth: 900, late: 3.6 })],
    wichtig: 'cheer idea say:1.6 ~point .0.8 look/laptop .0.8 ! .0.4 loop shiver/laptop .0.5 show/laptop sweat say:1 look/laptop .0.8 again', m: 'look .2 ? .1.2 look ... .1 look .0.8 again',
    after: {
      0: { things: [thing('tune', 'og5', 742, 98, { w: 20, depth: 900, lasts: 1.4 })], m: 'reach .0.4 push/laptop .0.5 idle/laptop .0.2 push/laptop .0.5 show/laptop ~thumbs/laptop .1', wichtig: 'idle/- sweat .1.4 ! .0.6 heart say:1.2 ~thumbs .1.2' },
      1: { m: '~shrug say:1.2 .0.8 ! *60 l <100 hide', wichtig: '.1 ! .0.3 yell/laptop anger say:1 ~point .0.6 look/laptop sweat .1 push/laptop .0.4 look/laptop .0.8 again' },
      2: { m: '~thumbs say:1 note .0.8 ... .1 sweat .1', wichtig: '.0.8 idle/- ! idea cheer say:1.4 ~show .0.6 =3 .0.2 =-3 .0.2 =3 .0.2 =0 ~thumbs heart .1', things: [] }
    }
  },
  rep_ceo_story_2a: {
    wichtig: 'lean note .0.8 ~thumbs say:1.6 .0.6 ~shrug say:1.2 .1.4 again', m: 'look .1.2 note .1.4 ? .1 cross .1.2 again',
    after: {
      0: { m: 'show/paper say:0.8 ~point/paper .0.8 ~point/paper say:0.8 .0.6 idle/- ! cheer heart .1', wichtig: 'look .1.4 nod .0.8 nod .0.6 write/paper say:1.2 show/key ~thumbs/key .1.2' },
      1: { things: ['cookies@og5:736,121,139+1.8'], m: '~show say:1 ~shrug .1 ... .1 reach .0.4 drink/cookie sad .1.2', wichtig: '.0.8 sleep .0.5 ~shrug sad say:1.2 .0.4 push .0.4 idle .1.4' },
      2: { m: 'show/paper say:1 ~point/paper .0.8 cross/- note .1.6', wichtig: 'look .0.8 ! .0.5 shiver sweat .0.8 ~cross say:1 write/paper .0.35 shiver/paper .0.35 write/paper .0.35 shiver/paper .0.35 show/paper sweat .1' }
    }
  },
  rep_ceo_story_2b: {
    wichtig: '+shades l look .0.6 r look .0.4 say:1.6 ~cross .0.8 ~point .0.8 again', m: 'l look ? .1.4 ... .1.2 again',
    after: {
      0: { m: '~cross say:0.8 ~shrug .1.6 sweat .0.8', wichtig: '.0.8 yell anger say:0.8 ~point .0.6 ! scratch ... .1 yell say:1 ~point .0.6 cross anger .1' },
      1: { m: 'type .0.6 l ~show say:1 ~thumbs .1.4', wichtig: '.1 ? .0.6 lean .0.8 ! cheer heart say:1 note .1.2' },
      2: { m: 'type .1.6 l ~show say:0.8 ~thumbs .1.4', wichtig: 'lean .1.8 nod .0.8 say:1 .0.4 l look r look ~thumbs .1' }
    }
  },
  rep_ceo_story_2c: {
    view: { x: 668, z: 1.7 }, things: [thing('treadmill', 'ug', 694, 136, { depth: 120 }), thing('treadmill', 'ug', 740, 136, { depth: 120 }), thing('treadmill', 'ug', 600, 136, { depth: 120, replaces: 'path_ceo_treadmill' })],
    wichtig: 'cheer idea say:1.6 ~point .0.6 push .0.4 idle .0.4 clap .0.8 again', m: 'r look ! .1 l ? .0.8 sweat .1 again',
    after: {
      0: { things: [thing('treadmill', 'ug', 694, 136, { depth: 120, runs: true }), thing('treadmill', 'ug', 740, 136, { depth: 120 }), thing('treadmill', 'ug', 600, 136, { depth: 120, replaces: 'path_ceo_treadmill' })], m: '@694,134 r tread/laptop .2 sweat tread/laptop .2 sweat tread/laptop .2', wichtig: '.0.6 =-8 cheer heart say:1 clap .1 ~thumbs .0.6 clap .1' },
      1: { people: { kevin: 'ug:694,134>' }, things: [thing('treadmill', 'ug', 694, 136, { depth: 120, runs: true }), thing('treadmill', 'ug', 740, 136, { depth: 120 }), thing('treadmill', 'ug', 600, 136, { depth: 120, replaces: 'path_ceo_treadmill' })], kevin: 'r tread .1.6 sweat tread .1.6 anger tread .1.6 sweat tread .1', m: '~point say:0.8 ~thumbs cross .1 note .1', wichtig: 'look .0.8 cheer note say:0.8 clap .1.2 nod .1' },
      2: { things: [thing('treadmill', 'ug', 694, 136, { depth: 120, runs: true, lasts: 3.6 }), thing('treadmill', 'ug', 694, 136, { depth: 120, late: 3.6 }), thing('treadmill', 'ug', 740, 136, { depth: 120 }), thing('treadmill', 'ug', 600, 136, { depth: 120, replaces: 'path_ceo_treadmill' }), thing('cablepile', 'ug', 637, 137, { w: 34, depth: 130 })], m: '@694,134 r tread .1.4 *120 @654,136 ground sad .0.8 ~point say:1 sad .1.4', wichtig: '.0.8 clap .0.8 ! .0.4 shiver sweat .0.6 *40 @690,130 r push .0.4 l scratch say:0.8 ~cross .1' }
    }
  },
  rep_ceo_simple_good_1: {
    view: { x: 418, z: 1.95 }, wichtig: 'say:1.6 ~point .0.6 cheer .0.4 =1 .0.12 =-1 .0.12 =1 .0.12 =0 sweat .1 again', m: 'l look .1.4 ? .1.2 nod .0.8 again',
    after: {
      0: { m: 'look/laptop say:0.8 ~point/laptop .1 ... .1', wichtig: 'look .1 ! .0.5 shiver sweat .0.8 say:1 sad shiver .1', things: [thing('demo', 'og2', 384, 101, { show: 'lamps', depth: 3 })] },
      1: { m: 'tinker/laptop .1 look/laptop .0.8 note .1.4', wichtig: 'look .1.2 ! .0.6 look heart .1.2 say:1 reach .1.2 clap heart .1', things: [thing('demo', 'og2', 384, 101, { show: 'matrix', depth: 3, late: 1 })] },
      2: { m: 'tinker/laptop .1 look/laptop .0.8 ~shrug/laptop .1.2', wichtig: 'look .1.4 cheer heart say:1 ~thumbs .0.8 clap .1', things: [thing('demo', 'og2', 384, 101, { show: 'dot', depth: 3, late: 1 })] }
    }
  },
  rep_ceo_simple_good_2a: {
    wichtig: 'cheer heart say:1.4 ~thumbs .0.6 ~point ? say:1 .0.6 again', m: 'l look .1.6 ? .1.2 ... .0.8 again',
    after: {
      0: { m: '~cross say:1 ~shrug .1.6 lean', wichtig: '.1 ? .0.6 scratch .0.8 nod say:0.8 ~thumbs .1.2' },
      1: { things: [thing('reddot', 'og2', 720, 74, { w: 34, h: 14, depth: 900, late: 1.4 })], m: 'show/pen say:0.6 .0.6 idle/- lean .1 ... .1', wichtig: 'look .0.8 reach .0.4 show/pen ! .0.4 cheer/pen note .0.8 =3 .0.2 =-3 .0.2 =0 show/pen heart .1 cheer/pen note .0.8' },
      2: { m: 'type .1.4 l ~show .0.6 sleep .0.6 sad .1', wichtig: 'look .1.6 ! .0.6 heart nod .0.8 say:0.8 nod .1' }
    }
  },
  rep_ceo_simple_good_2b: {
    wichtig: 'shiver sweat .0.8 say:1.4 ~show .0.4 shiver .0.6 phone/phone .0.6 shiver/- again', m: 'l ! .0.8 ? .1.2 scratch .1 again',
    after: {
      0: { m: 'type .1.2 l ~show say:0.6 ~thumbs .1.2', wichtig: 'shiver .1 look .0.8 ! cheer heart say:1 clap .1.2' },
      1: { m: 'say:1.2 ~point .0.4 say:1 ~show .0.6 ~thumbs .1', wichtig: 'sweat look .1.2 ? .0.8 nod .0.6 sleep .0.6 heart say:0.8 .1' },
      2: { m: '.0.2 show/mug say:0.8 .0.2 idle/- ~shrug sweat .1.2', wichtig: 'shiver .0.8 reach .0.4 drink/mug .0.8 heart idle/mug nod say:0.6 look/mug .1.2' }
    }
  },
  rep_ceo_simple_good_2c: {
    wichtig: '+shades lean .0.6 cheer idea say:1.4 ~point .0.6 tinker/phone .0.6 idle/- .0.4 again', m: 'l look ? .1.4 ... .1.2 again',
    after: {
      0: { m: 'type .1 r type .0.8 l ~thumbs .0.4 reach .0.3 show/can note .1.2', wichtig: 'lean .1.4 ! heart say:0.6 idle/can .0.4 push/can .0.4 idle/- ~thumbs .1.2' },
      1: { m: '~point say:0.8 cross .1.6', wichtig: '? .0.6 + reach .0.6 sad say:1 ~shrug .0.6 l *28 off:560,138' },
      2: { things: ['pizza@og2:704,117,134+3.2'], m: 'chat/phone .1.4 ~thumbs/phone .1 idle/- look heart .1.4', wichtig: 'lean .1.6 ? .1 ! cheer say:1 show/money heart .0.8 push/money .0.4 idle/- .0.6' }
    }
  },
  rep_ceo_simple_bad_1: {
    view: { x: 690, z: 2, y: 112 }, wichtig: '^4,2 look/watch .1.2 show/watch .0.8 say:1.2 look/watch .1.4 again', m: 'type .1 sweat type .0.8 shiver .0.6 again',
    after: {
      0: { m: 'l show/computermouse say:0.8 ~shrug/computermouse .1.4 r type/- .1', wichtig: 'look/watch .0.8 ! scratch .0.8 anger say:1 ~point .0.6 phone/phone .1' },
      1: { m: 'push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 sweat push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 push .0.15 type .0.15 sweat', wichtig: 'show/watch .1.2 nod/watch .0.8 say:0.8 ~thumbs/watch note .1.2 show/watch' },
      2: { m: 'l yell anger say:0.8 ~show .0.6 cross .1.6', wichtig: '! .0.2 =-10 idle/watch .0.6 cross/- ~cross say:1.2 scratch .1' }
    }
  },
  rep_ceo_simple_bad_2a: {
    view: { x: 700, z: 1.95, y: 98 }, things: [thing('poster', 'og2', 704, 57, { replaces: 'path_ceo_poster', depth: 3, late: 3.4 })], wichtig: '^-8,3 carry/poster .0.8 say:0.8 *40 @686,122 r reach/poster .1.2 reach/- .0.8 =0 idle ~show say:0.8 heart .1 cross .1.4 loop nod .1 look .1 ~thumbs .1 again', m: 'look .1.6 ! .0.8 look ... .1.4 loop sad .1 look .1.4 again',
    after: {
      0: { things: [thing('poster', 'og2', 704, 57, { replaces: 'path_ceo_poster', depth: 3, lasts: 2.6 }), thing('snippets', 'og2', 698, 108, { w: 14, n: 10, depth: 136, late: 2.6, lasts: 1.6 }), 'bin@og2:658,134,133', 'paper@og2:658,130,132+4.4'], wichtig: '*60 >-110 hide', m: 'type .1 l look .0.4 r stand .0.4 reach .0.8 tinker/paper .1 l *50 @682,134 push/paper .0.5 idle/- heart .1.2 cross note .1' },
      1: { things: [thing('poster', 'og2', 704, 57, { replaces: 'path_ceo_poster', depth: 3 })], m: 'l ~thumbs say:0.8 ... .1.4 r type', wichtig: 'idle/- ? *70 >0 r .1 cross say:1.2 ~cross .1' },
      2: { things: [thing('poster', 'og2', 704, 57, { replaces: 'path_ceo_poster', depth: 3 })], m: 'look .1.2 anger .0.6 type .0.6 look shiver .0.8 anger .1', wichtig: 'idle/- *70 >0 r nod .0.6 cheer note .0.8 ~thumbs .1.2' }
    }
  },
  rep_ceo_simple_bad_2b: {
    things: [thing('racemouse', 'og2', 712, 117, { depth: 136 })], wichtig: 'cheer say:1.4 ~show .0.6 ~point .0.6 cross note .1 again', m: 'l ! .0.6 r look .0.6 shiver .0.8 sad .1 again',
    after: {
      0: { m: 'push .0.5 shiver .0.4 push .0.5 scratch .0.6 push .0.5 sweat shiver .0.6 sad .1', wichtig: 'l *26 <60 r ~thumbs say:0.4 note l <110 hide' },
      1: { things: [thing('racemouse', 'og2', 712, 117, { depth: 136, lasts: 1.2 }), thing('racemouse', 'og2', 712, 117, { depth: 136, late: 1.2, off: true })], m: 'r tinker/cutters .1.2 idle/- l ~shrug say:0.8 .1.6', wichtig: 'l look .1.2 r ! ... .0.6 sad say:1 ~shrug .1.2' },
      2: { view: { x: 650, z: 1.7 }, people: { kevin: 'og2:600,130> sit type' }, things: [thing('racemouse', 'og2', 712, 117, { depth: 136, lasts: 0.6 }), thing('racemouse', 'og2', 626, 117, { depth: 136, late: 2.2 })], m: 'r reach .0.5 l show/racemouse .0.3 stand *60 @668,138 l push/racemouse .0.4 idle/- ~thumbs say:0.6 .1.6 r look .0.4 l ! sweat ~shrug .1', kevin: 'type .2 ! .0.3 stand cheer heart say:1 clap .0.6 sit push .0.3 type .0.3 push .0.3 type note .0.6 cheer .0.6 push .0.3 type', wichtig: 'l *60 >-110 hide .2.6 back *50 @570,138 r look ! .0.7 anger yell say:1 ~point .0.6 cross' }
    }
  },
  rep_ceo_simple_bad_2c: {
    things: ['papers@og2:704,117,136+1.6'], wichtig: 'show/papers say:1.2 ~show/papers .0.4 idle/- loop ~point say:0.8 heart cross .1.4 again', m: 'l look .1.2 ! .0.6 ... .1 sad .1 again',
    after: {
      0: { things: ['papers@og2:704,117,136-1.4'], m: 'l ~cross say:1.2 cross anger .1.4', wichtig: 'idle/- ! .0.8 anger reach .0.5 idle/papers say:1 ~point/papers .0.4 l *46 off:560,138' },
      1: { things: ['papers@og2:704,117,136-3.6'], m: 'r push .0.2 write/pen .0.6 push .0.2 write/pen .0.6 push .0.2 write/pen .0.6 sleep/pen .0.6 sad .1.4', wichtig: 'idle/- look .2 nod .1 reach .0.5 idle/papers heart note .1.2' },
      2: { things: ['papers@og2:704,117,136-1.4'], m: 'r write/pen .1 note .0.4 l show/papers .0.7 idle/- ~shrug .1.4', wichtig: 'idle/- look .1.8 reach .0.3 idle/papers .0.6 nod/papers say:0.8 ~thumbs/papers .1.2' }
    }
  },
  rep_ceo_nemesis_1: {
    things: ['paper@og2:704,117,136'], wichtig: '~point say:1.6 .0.4 show/pen anger .0.8 ~point/pen say:1 cross/pen .1.4 again', m: 'l look ! .0.8 look shiver .0.8 sweat .1.2 again',
    after: {
      0: { m: 'l knees show say:1.2 shiver .0.6 sad .1.6', wichtig: 'look/pen .1 ... .0.6 cross/pen cheer .0.1 cross/pen note say:1 .1' },
      1: { m: 'say:0.6 lean note .1.6 cross note .1.6', wichtig: '! write/pen .0.1 reach/pen .0.8 sweat shiver/pen .0.8 ... .0.6 idle/- say:0.8 scratch .1' },
      2: { m: 'lean note cheer .0.4 ~show say:0.8 ~shrug note .1.4', wichtig: '? .0.8 ! anger .0.4 yell/pen say:1.4 ~point/pen .0.6 ~kick .0.4 anger' }
    }
  },
  rep_ceo_nemesis_2a: {
    view: { x: 656, z: 1.95, y: 108 }, things: [thing('tornsocket', 'og2', CUT_CABLE.x, 104, { depth: 3, live: true })], m: 'l ! shiver .1 sweat .1.2 look .0.8 again', wichtig: '^2,8 l reach/cable .0.5 r yell/cable anger say:1.2 show/cable .1.2 l show/cable .0.8 r ~point/cable say:1 look/watch .1.4 loop show/cable say:0.8 .0.8 look/watch .1.4 again',
    after: {
      0: { things: [thing('cutcable', 'og2', CUT_CABLE.x, CUT_CABLE.y, { depth: 100, late: 1.6 }), thing('tornsocket', 'og2', CUT_CABLE.x, 104, { depth: 3, lasts: 1.6 })], m: 'stand l show/cutters .0.5 tinker/cutters .1.1 show/cable ~shrug/cable say:0.8 .1.2', wichtig: 'r show/cable .1.6 idle/- ! .0.6 yell anger say:1.2 ~point .0.5 ~kick .0.4 cross anger .1' },
      1: { people: { kevin: 'og2:600,130> sit type' }, things: [thing('tornsocket', 'og2', CUT_CABLE.x, 104, { depth: 3, live: true, lasts: 3.4 }), thing('tornsocket', 'og2', CUT_CABLE.x, 104, { depth: 3, mended: true, late: 3.4 })], m: 'stand l ~point say:0.8 cross .0.6 nod .1 nod .1 ~thumbs .0.8 cross nod', kevin: '! .0.3 stand *70 @638,136 r kneel tinker/cable .1 tinker/driver .1.2 tinker/cable .0.6 cheer/- note .1 ~thumbs .1', wichtig: '*50 @670,142 l idle/cable .0.5 look/watch .2 scratch/- .0.8 ... say:0.8 nod .1' },
      2: { things: [thing('tornsocket', 'og2', CUT_CABLE.x, 104, { depth: 3, live: true, lasts: 3.6 }), thing('tornsocket', 'og2', CUT_CABLE.x, 104, { depth: 3, mended: true, late: 3.6 })], m: 'stand *50 @664,135 l kneel tinker/cable .0.6 shiver/cable .0.4 tinker/cable .0.6 sweat shiver/cable .0.4 tinker/cable .0.8 stand idle/- ~show say:0.6 sweat sleep .0.8', wichtig: '*60 @630,142 r look/watch .2.8 tinker/phone .0.8 ? .0.6 ~shrug/phone say:0.8 .1' }
    }
  },
  rep_ceo_nemesis_2b: {
    view: { x: 716, z: 1.95, y: 108 }, things: ['bell@og5:730,114,139', 'papers@og5:758,114,139'], wichtig: 'push .0.2 idle .0.2 push .0.2 idle .0.3 stand *60 @722,141 l say:1.2 ~kick .0.5 ~point .0.6 cross .1 loop say:1 ~point .0.6 cross .1.4 again', m: 'look ! .0.8 look/towel ... .1.2 sad .1 again',
    after: {
      0: { m: '@702,139 r kneel push/towel .0.6 yell .0.3 idle/towel ~shrug/towel say:0.5 sweat .1.2 stand *60 @600,139 hide', things: ['bell@og5:730,114,139', 'papers@og5:758,114,139', thing('spit', 'og5', 710, 126, { to: 717, floorY: 140, depth: 145, late: 0.7, lasts: 6 })], wichtig: '@722,141 l look .0.8 ! .0.7 ~kick .0.4 yell anger say:1 ~point .0.6 cross anger .1' },
      1: { m: '@700,139 r crawl tinker/towel .1.4 sad push/towel .0.4 tinker/towel .1.4 sad .1', wichtig: '@722,141 l look .1.4 heart say:0.8 reach .0.6 idle .0.2 reach .0.6 idle .0.2 reach .0.6 cross nod .1' },
      2: { m: 'idle/towel push/towel .0.4 idle/- anger yell say:0.8 ~point cross .1.4', things: ['bell@og5:730,114,139', 'papers@og5:758,114,139', 'rag@og5:708,143,146+0.7'], wichtig: '@722,141 l ! .0.8 cross ... .0.8 say:1 ~point .1 look' }
    }
  },
  rep_ceo_nemesis_2c: {
    things: ['envelope@og2:704,117,136'], wichtig: 'l look .0.6 r say:1.4 ~point .0.4 sweat shiver .0.8 ~shrug .1 again', m: 'l look .1 r look ? .1 l cross .1.2 again',
    after: {
      0: { things: ['envelope@og2:704,117,136-0.8'], m: 'r reach .0.5 show/money ~shrug/money say:0.6 idle/- note .1.4', wichtig: 'look .1 sleep .0.6 heart nod say:0.6 ~thumbs .1.2' },
      1: { m: '=-2 .0.25 =2 .0.25 =0 ~point say:1 cross note .1.4', wichtig: '... .1 anger write/paper .1 ~point/paper say:0.8 .1' },
      2: { m: 'cross say:0.8 ~cross .0.8 ! sweat .1.2', wichtig: '.1 ! push .0.15 idle anger yell say:1.6 ~point .0.5 ~kick .0.6 anger', shake: 0.12 }
    }
  },
  rep_ceo_filler_good_1: {
    wichtig: 'show/paper cheer idea say:1.6 ~point/paper .0.6 ? .0.8 again', m: 'l look .1 ? .1 scratch .1 again', things: [],
    after: {
      0: { m: '~cross say:0.8 ~shrug .1.6', wichtig: 'cheer/paper .0.3 idle/paper sad .1 say:1 ~cross/paper .0.4 l *30 <110 hide' },
      1: { m: '~point say:0.8 note .0.8 ! sweat .1.2', wichtig: '.0.4 ! .0.4 cheer/paper heart say:1 write/paper .0.8 cheer/paper .1' },
      2: { m: 'nod say:0.8 ~thumbs .1 ~shrug note .1.4', wichtig: '? .0.8 nod/paper .0.8 say:0.8 ~thumbs/paper .0.4 *28 @330,142 hide' }
    }
  },
  rep_ceo_filler_good_2: {
    wichtig: 'look/laptop push/laptop .0.3 look/laptop anger .0.6 ~show/laptop sweat say:1.4 sad .1 again', m: 'look .1.4 ? .1.2 look .0.8 again', things: [],
    after: {
      0: { m: 'cross ~cross say:1 ~show .0.8 cross note .1.2', wichtig: 'look .0.8 ! anger .0.8 say:1 cross .0.6 nod .0.8' },
      1: { m: 'reach .0.4 push/laptop .0.6 idle/laptop .1 show/laptop ~thumbs/laptop .1.4', wichtig: 'idle/- look .1.8 ! sleep .0.5 cheer heart say:0.8 ~thumbs .1' },
      2: { m: '~cross say:1 ~shrug .1.4 sweat', wichtig: 'look .1 yell/laptop anger say:0.8 ~point/laptop .0.4 push/laptop .0.3 look/laptop .0.3 push/laptop .0.3 look/laptop anger again' }
    }
  },
  rep_ceo_filler_bad_1: {
    wichtig: '^10,2 cross .2 scratch .0.8 ~point say:1 cross .1.2 again', m: 'type .1.4 sweat .0.5 type .1 l look .0.6 r again', things: [],
    after: {
      0: { m: 'l ~cross say:0.8 r type .1.4', wichtig: '.0.6 ! anger say:0.8 =-10 write/clipboard .1.4 ~cross/clipboard .0.8 write/clipboard' },
      1: { m: 'type .1 ~show .0.8 push .0.3 type .0.3 push .0.3 type .0.3 push .0.3 sleep .0.8', wichtig: 'cross .1.4 nod .0.8 say:0.8 ~thumbs .1.2 cross note' },
      2: { m: 'nod cheer .0.3 nod say:0.6 .1.4 type anger .1.4', wichtig: '.0.6 reach .0.4 idle .0.2 reach .0.4 idle ~thumbs .0.4 l *28 off:560,138' }
    }
  },
  rep_ceo_filler_bad_2: {
    wichtig: 'say:2 ~show say:2 ~point cheer .0.4 idea say:2 cheer .0.6 again', m: 'l look .1 =2 .0.25 =-2 .0.25 =2 .0.25 =0 sweat nod zzz .0.8 =2 .0.2 =-2 .0.2 =0 again', things: [],
    after: {
      0: { m: 'l look .0.6 *24 @392,124 *40 @330,122 hide', wichtig: 'l cheer say:1.4 ... .1.2 r ? .0.6 l look .0.6 r anger scratch .1 cross' },
      1: { m: 'nod zzz .0.8 look/phone .0.6 clap/- .0.8 nod zzz .0.8 clap .1', wichtig: 'say:1.4 ~show say:1 ~point .0.2 cheer heart ~thumbs .1.2' },
      2: { m: 'yell ! say:0.5 ~point *90 @560,132 hide', wichtig: '! .0.8 look .0.6 cross sad say:0.8 .1 cross' }
    }
  },

  // ---------- Frau Elster ----------
  rep_elster_story_1: {
    view: { x: 116, z: 2.05, y: 106 }, things: ['beans@og2:126,101,111'], elster: 'r reach/magnifier .1 look/magnifier anger .0.6 l show/magnifier say:0.8 r write/book .1 ~cross/book .0.6 again', m: 'l look .0.8 ? .1 look ! .0.8 again',
    after: {
      0: { m: '~show say:0.8 ~shrug .1.2 sweat .0.8', elster: 'r look .0.8 cross anger .0.8 say:1 write/book .1.2 ~point/book .0.6' },
      1: { m: '~point say:0.6 .0.8 =-4 lean heart .0.8 nod .0.6 nod zzz .0.8 ~thumbs .0.6', elster: 'r ! .0.6 heart say:0.8 show/phone .0.8 ~show/phone .0.4 push/phone .0.3 show/phone heart .0.8 push/phone .0.3 show/phone .0.6' },
      2: { m: 'show/paper say:0.8 ~thumbs/paper .1.4', elster: 'r look ? .0.8 nod .0.6 note say:1 ~thumbs .0.8 l look .0.4 r ~point .0.8' }
    }
  },
  rep_elster_story_2a: {
    view: { x: 576, z: 1.95 }, things: ['papers@og1:566,126,141'], elster: 'write/redpen .0.6 show/redpen anger say:1.2 .0.4 ~point/redpen:0.8 .0.8 again', m: 'l look shiver .0.8 sweat .1.4 again', wichtig: 'l look .1.4 scratch .1 look/phone .1 again',
    after: {
      0: { m: 'l ~show say:1.2 yell .0.3 sad .1.4', elster: '~shrug/redpen say:1 push/redpen .0.25 write/redpen .0.3 push/redpen .0.25 write/redpen .0.4 cross/redpen .1.2', wichtig: '? .1.4 nod .1 again' },
      1: { m: 'l ~point say:0.8 .1.6 ! heart show/frame .1', elster: '! .0.6 sleep .0.4 sad say:1.2 write/redpen .0.8 ~thumbs/redpen .0.6 heart push/frame .0.5 idle/- .0.6', wichtig: 'l ? .1.4 scratch .1.4 look' },
      2: { m: 'l ~point say:0.8 .1 ! sweat .1.4 sad', elster: '! .0.4 anger .0.8 say:1 push/redpen .0.2 write/redpen .0.2 push/redpen .0.2 write/redpen .0.2 push/redpen .0.2 cross/redpen anger .1', wichtig: 'look .1.6 nod .0.8 nod .0.8' }
    }
  },
  rep_elster_story_2b: {
    view: { x: 710, z: 1.95, y: 102 }, things: [thing('blinds', 'og1', 676, 62, { depth: 3, late: 0.6 }), thing('photoframe', 'og1', 690, 117, { depth: 134, off: true })], elster: 'r reach .1.8 l look sad .0.8 say:1.2 r ~point .0.8 l sweat .0.6 loop l look sad .0.8 say:1.2 r ~point .0.8 l sweat .0.6 again', m: 'look .1.2 ? .1 look .1 again',
    after: {
      0: { m: '~cross say:0.8 cross .1 ! l *44 <120 hide', elster: 'l .0.8 ! yell anger say:1 ~point .0.8 r look sad .1' },
      1: { m: '~point ? say:0.6 .1 sweat .0.8 l *60 <120 hide', elster: 'l ... .1.2 ! yell anger say:1 ~point .0.4 ~kick .0.4 anger .0.8' },
      2: { things: [thing('blinds', 'og1', 676, 62, { depth: 3 }), thing('photoframe', 'og1', 690, 117, { depth: 134, off: true, lasts: 2.2 }), thing('photoframe', 'og1', 690, 117, { depth: 134, late: 2.2 }), thing('sparkle', 'og1', 690, 104, { w: 26, h: 16, depth: 136, late: 2.2 })], m: '*80 @714,134 l tinker .1.2 idle ~show .0.6 ~thumbs .1.2', elster: 'r look .2.2 ! heart .0.8 cheer heart say:1 nod .0.8' }
    }
  },
  rep_elster_story_2c: {
    view: { x: 640, z: 1.65 }, things: ['pen@og2:704,117,136', 'folders@og2:712,117,135'], elster: 'l say:1.4 ~point/clipboard .0.6 r look/clipboard .0.4 write/clipboard .0.8 again', m: 'r look ! .1 ? .1 sweat .0.8 again',
    after: {
      0: { m: '~point say:0.6 note .0.8 ... sweat .1.6', elster: 'l ! .0.6 anger .0.8 write/clipboard .1.4 ~point/clipboard say:0.6' },
      1: { dark: 0, things: [thing('alarm', 'og2', 632, 74, { depth: 900, late: 1.2 }), 'pen@og2:704,117,136'], m: 'l *60 @536,124 push .0.4 yell ! say:0.4 cross .0.8 note .1', elster: 'l look .1.4 ! .0.3 stand *90 idle/folder @560,138 off:470,138' },
      2: { m: '.0.4 carry/mug *50 @664,132 show/mug say:1 .0.4 idle/- nod .1.2', elster: 'l look .2 reach .0.4 drink/mug .0.8 idle/mug nod say:1 ~point/mug .0.8' }
    }
  },
  rep_elster_simple_good_1: {
    things: [], elster: 'scratch sweat .0.6 look/coins .0.6 sad say:1.4 shiver/coins .0.6 scratch .0.4 again', m: 'l look .1 ? .1.2 ... .0.8 again',
    after: {
      0: { m: 'push .0.4 show/coin say:0.4 .1 ~show/coin ... .1', elster: 'look .0.6 ! .0.2 =-6 shiver .0.8 ? say:1.2 ~cross .0.8' },
      1: { m: '~shrug say:0.8 lean note .1.6', elster: '? .0.8 heart .0.8 say:1 cheer .0.4 lean note .1.2' },
      2: { m: 'tinker/laptop .1.4 say:0.4 tinker/laptop .1.4 ~thumbs/laptop .0.6', elster: '@433,134 l look/- sweat .1 shiver .0.6 say:0.8 look .0.8 shiver .0.6 say:0.6 look sweat .1.2' }
    }
  },
  rep_elster_simple_good_2a: {
    elster: 'cheer heart say:1.4 ~show/paper .0.8 look/paper heart .0.8 clap/- .0.6 again', m: 'l look .1.2 ~thumbs .1 scratch .0.8 again', things: [],
    after: {
      0: { m: 'lean say:0.6 .1.2 reach .0.4 show/can heart .0.6 drink/can .0.8', elster: 'nod .0.8 show/can say:0.8 .0.6 idle/- ~thumbs note .1.4' },
      1: { m: 'cheer ~show say:0.8 note .0.8 ? ! shiver .0.6 sweat .0.8', elster: 'r .0.8 cheer note .0.4 idle note .0.6 say:1 ~point ? .1.2' },
      2: { m: 'show/paper say:0.8 ~show/paper .1 sad .1', elster: 'cheer .0.4 ? .0.8 cross anger .0.6 say:0.8 l *34 off:560,138' }
    }
  },
  rep_elster_simple_good_2b: {
    elster: 'show/paper say:1.4 ~show/paper .0.6 ~cross/paper say:0.8 .0.6 again', m: 'l look .1.4 ? .1 nod .0.8 again', things: [],
    after: {
      0: { m: '~point say:0.8 note .1.6', elster: 'look .0.8 sleep .0.5 ~cross say:0.8 .0.4 lean note .1.2' },
      1: { m: 'reach .0.4 show/paper .0.4 drink/paper .0.8 idle/- note .1.4', elster: 'reach .0.3 idle/- .0.6 ! .0.3 yell ! say:0.8 ~point .0.3 l *70 off:560,138' },
      2: { m: 'nod say:0.8 ~thumbs .1 ... scratch .1', elster: 'nod say:0.8 push/paper .0.4 push/folder .0.4 idle/folder note .1.2' }
    }
  },
  rep_elster_simple_good_2c: {
    elster: 'show/phone heart say:1.2 ~show/phone .0.8 lean note .1 again', m: 'l look .1.4 ! .0.8 look .1 again', things: [],
    after: {
      0: { m: '~point say:0.8 lean note .0.8 say:0.8 ~shrug .0.8 cheer note .0.8', elster: '! .0.4 cheer/phone note .0.8 say:1.2 ~point/phone .0.6 say:0.8 cheer/phone note' },
      1: { m: 'say:0.6 ~shrug stand *40 @560,138 hide', elster: 'look .0.8 sad .0.8 say:0.6 look/phone sleep .0.8 look/phone heart .1' },
      2: { m: 'lean heart say:0.6 ~thumbs .1.6', elster: 'cheer/phone heart say:1.4 ~thumbs/phone .0.6 show/phone .1' }
    }
  },
  rep_elster_simple_bad_1: {
    elster: '~show/folder yell say:1.2 anger =2 show/folder .0.15 =-2 .0.15 =2 .0.15 =0 ~point/folder say:1 cross/folder .0.6 again', m: 'l ! .0.8 look ? .1 sweat .1 again', things: [],
    after: {
      0: { view: { x: 430, z: 2.0, y: 112 }, things: ['coins@og2:428,137,141+1.2'], m: 'push .0.5 show/coin .0.4 push .0.2 idle/- cross anger .1.4', elster: 'cross/folder .1.4 ! .0.4 look shiver .0.6 yell/folder say:1 ~point/folder .0.8' },
      1: { view: { x: 632, z: 1.8 }, shots: ['og2:712,104,1.95+0.6-60'], m: 'hide', elster: 'hide', extras: { me: 'mueller@og2:690,132> sit type' }, me: 'type .0.6 push .0.3 type .0.6 push .0.3 type note .0.6 l ~thumbs .0.4 r type .0.6 note lean .1' },
      2: { view: { x: 430, z: 1.95 }, shots: ['ug:790,108,1.9+0.6-60'], m: 'hide', extras: { me: 'mueller@ug:800,130>' }, me: 'reach .0.5 push/paper .0.4 idle/- sweat .0.6 reach .0.4 =1 shiver .0.3 =0 sweat knees tinker/paper .0.8 show/paper cheer/paper .1', elster: 'cross anger .1.4 look/phone .0.8 cross .1 again', things: [thing('dust', 'ug', 806, 112, { late: 1, depth: 900 })] }
    }
  },
  rep_elster_simple_bad_2a: {
    view: { x: 640, z: 1.65 }, things: ['letter@og2:704,117,136-0.8'], elster: 'cross note .1.6 say:1 ~point .0.6 cross .1 again', m: 'look ! .0.8 look/paper .1 anger .1 l look .0.8 r again',
    after: {
      0: { things: ['letter@og2:704,117,136'], m: 'idle/- l say:0.8 ~shrug sad .1 r anger .0.6 shiver anger .1', elster: 'look .1 nod say:0.8 ~thumbs .1' },
      1: { things: [thing('snippets', 'og2', 698, 114, { w: 12, n: 14, depth: 136, late: 0.9, lasts: 1.8 })], m: 'show/paper tinker/paper .0.5 tinker/- .0.5 l cross .0.8 ... .0.6 sad .1', elster: 'cross .1.4 ~shrug say:1 lean note .1.4' },
      2: { line: null, view: { x: 660, z: 1.9 }, shots: ['og1:660,104,1.95+0.3-60'], m: 'hide', elster: 'hide', extras: { me: 'mueller@og1:620,136>', e: 'elster@og1:560,136> hidden' }, things: [thing('cupboard', 'og1', 612, 134, { depth: 120 }), thing('pic', 'og1', 612, 76, { p: 'stapler', depth: 128, late: 1.6 })], me: 'l look/stapler .0.6 reach/stapler .0.7 idle/- note .0.5 r *60 @720,138 hide', e: '.3.2 back @596,136 r look ? .0.5 reach .0.3 idle .0.2 reach .0.3 idle anger .0.8' }
    }
  },
  rep_elster_simple_bad_2b: {
    things: ['paper@og2:704,117,136', 'mug@og2:716,117,135'], elster: 'r reach/magnifier .1 ? .0.6 =6 look/magnifier .0.8 say:1 ~point/magnifier =0 .0.6 again', m: 'l look .0.8 sweat .1.2 ... shiver .0.6 again',
    after: {
      0: { things: ['paper@og2:704,117,136-0.5', 'mug@og2:716,117,135-0.5', 'coffeedoc@og2:702,119,137+0.5', ...[709, 721].map((x, i) => thing('drip', 'og2', x, 137, { top: 119, every: 0.5 + i * 0.2, col: '#6b3f24', depth: 142, late: 0.7 }))], m: 'r push .0.4 idle ! .0.2 l ~shrug sweat .1.6', elster: 'look .0.6 ! .0.2 cheer yell say:1.2 ~point .0.6 cross anger .1' },
      1: { m: '~show say:1 ~point .0.6 lean note .1.2', elster: 'look/magnifier ? .1 scratch/- .0.6 look/magnifier =1 .0.2 =-1 .0.2 =0 ... .1 sad' },
      2: { m: 'yell ! say:0.4 stand *90 @560,138 hide', elster: '? .1 r look/magnifier .0.8 ~point/magnifier .0.4 look/magnifier .1 again' }
    }
  },
  rep_elster_simple_bad_2c: {
    things: ['paper@og1:682,117,136'], elster: 'l look .0.8 r look/paper anger .0.6 show/paper say:1 ~cross/paper .0.6 look/paper .0.6 again', m: '~show say:0.6 cheer note .0.8 cross .0.8 ... .1 again',
    after: {
      0: { m: '~shrug say:0.8 note .1.6', elster: 'l look ? .0.8 heart cheer say:0.8 r look/paper note .1.2' },
      1: { view: { x: 190, z: 1.9 }, shots: ['og2:176,104,1.95+0.3-9'], m: 'hide', elster: 'hide', things: ['iron@og2:144,115,138', thing('steam', 'og2', 150, 110, { depth: 141, much: 0.4, late: 1 })], extras: { me: 'mueller@og2:170,137<', a: 'clerk2@og2:112,138>', b: 'kowalski@og2:228,138<', e: 'elster@og2:260,134< hidden' }, me: 'push .0.5 reach .0.3 push .0.5 reach .0.3 anger push .0.5 reach .0.3 push .0.5 sad show/paper .1', a: 'look .0.6 cheer note .0.6 ~point .0.5 cheer note .0.6 again', b: 'cheer/mug note .0.8 idle/mug .0.5 cheer/mug note again', e: '.2.4 back *40 @204,133 l nod say:0.8 ~thumbs .1' },
      2: { m: 'yell anger say:1 ~point .0.4 ~kick .0.3 sweat .1.2', elster: 'l ! .0.2 shiver .0.6 say:0.8 r push/paper .0.3 anger push .0.3 idle scratch ... .1' }
    }
  },
  rep_elster_nemesis_1: {
    view: { x: 700, z: 1.95 }, things: ['pen@og2:704,117,136'], m: 'look ! .0.8 anger .0.8 type .0.4 sad .1 again',
    after: {
      0: { view: { x: 850, z: 1.85 }, m: 'stand *70 @560,138 hide .2 back carry/box *60 @672,136 push/box .0.4 idle/- cheer yell say:0.6 note .0.8', shots: ['og2:640,108,1.75+0-60'] },
      1: { view: { x: 690, z: 1.9 }, things: ['papers@og2:704,117,136'], m: 'write/pen .1 push .0.25 write/pen .0.8 sweat push .0.25 write/pen .0.8 sad .0.8' },
      2: { view: { x: 668, z: 1.8 }, things: [thing('sheets', 'og2', 700, 98, { dir: -1, floorY: 138, depth: 140, late: 0.6, lasts: 5 }), thing('paperstack', 'og2', 630, 141, { w: 44, high: 26, depth: 143, late: 2 })], m: 'type note .0.6 push .0.4 idle l look note .1.2 ~show say:0.6 cross note .1.4', extras: { e: 'elster@og2:560,138> hidden' }, e: '.0.2 back *80 @652,138 r look .0.5 ! .0.5 shiver .0.5 yell anger say:0.8 .0.4 cheer sweat .0.6 again' }
    }
  },
  rep_elster_nemesis_2a: {
    things: ['papers@og2:704,117,136'], elster: 'sleep .0.6 show/paper cheer/paper .0.4 show/paper say:1.6 ~point/paper anger .0.6 again', m: 'l look ! .0.8 look ... .1 sweat .0.8 again',
    after: {
      0: { m: '~shrug say:0.6 sweat .1.6', elster: 'cross .0.8 ~cross say:0.8 write/paper .1 l *30 off:560,138' },
      1: { m: 'stand ! say:0.8 ~point .0.6 cross anger .1.4', elster: 'look .0.6 ? .0.8 ... .0.8 ~point say:0.8 =-10 cross .1' },
      2: { m: 'knees sad say:1 cheer .0.5 knees sad .0.8 push/money .0.5 idle/- sad .1', elster: 'look ! .0.8 ... .0.6 reach .0.4 idle/money nod say:0.8 ~thumbs/money .0.8' }
    }
  },
  rep_elster_nemesis_2b: {
    view: { x: 540, z: 2.0 }, elster: 'r ~point say:1.2 cross anger .1.4 again', security: 'l cross .1 ~show .0.6 look .1 again', m: 'l ! idle/squarebag sweat .1.2 r look/squarebag .0.6 l shiver/squarebag .0.6 idle/squarebag .0.6 again', things: [],
    after: {
      0: { m: 'l idle/squarebag ~shrug/squarebag say:1 ~point/squarebag .0.6 sweat .1.6', elster: 'cross ? .1 scratch .0.8 ~point .1', security: 'l ? .0.8 cross .1 =-8 look .1' },
      1: { things: ['copypaper@eg:524,141,142+0.6', 'copypaper@eg:524,135,143+1'], m: 'l crouch push/papers .0.6 push/papers .0.4 idle/- .0.2 stand show/donut say:0.8 .0.6 idle/- ~shrug sad .1', elster: 'look .1.2 ? .0.8 reach .0.4 idle/donut say:0.6 drink/donut nod .0.8', security: 'l look .1.4 cross nod .1.4' },
      2: { m: 'r *110 idle/squarebag off:720,140', elster: '! .0.2 yell ~point say:1 anger .1', security: 'l .0.3 ! .0.3 r *70 @610,136 yell ~point .0.6 sleep .0.6 scratch .0.8' }
    }
  },
  rep_elster_nemesis_2c: {
    things: ['papers@og2:704,117,136'], elster: 'show/paper say:1.2 ~cross/paper .0.5 ~point/pen say:1 cross .0.8 again', m: 'l look .0.8 sleep .0.5 sad .1 anger .0.8 again',
    after: {
      0: { m: 'show/paper .0.2 yell/paper .0.3 drink/paper .0.8 anger drink/paper .0.6 idle/- lean .0.6 sad .0.6', elster: 'look .0.6 ! .0.2 shiver .0.6 say:0.6 =-30 shiver .0.3 =-60 l *60 off:560,138' },
      1: { m: 'sad sweat .0.3 shiver .0.6 say:0.6 sleep .1.8 sad .0.8 look/pen heart .1', elster: 'look/paper .0.8 ! scratch/- .0.8 sweat reach .0.4 say:0.8 ~thumbs .1' },
      2: { m: 'r write/pen .0.7 push .0.25 write/pen .0.7 push .0.25 write/pen .0.7 l push/paper .0.4 idle/- sad .1', elster: 'cross .1.6 look/watch .0.8 look/paper .0.6 nod/paper say:0.8 show/pen .1' }
    }
  },
  rep_elster_filler_good_1: {
    things: [thing('printer', 'og2', 413, 124, { led: 'g', feeds: true })], elster: 'look .0.8 r say:1.4 show/paper ~thumbs/paper .0.8 look/paper nod/paper .0.8 again', m: 'l look ? .1 r reach .0.6 l idle/paper .1 again',
    after: {
      0: { m: '~show/paper say:0.8 note .1.6', elster: 'r .1 cross sad .0.8 say:0.8 ~cross .1.2' },
      1: { m: 'nod/paper say:0.8 ~thumbs/paper .1.6', elster: 'r .1 cheer heart .0.6 say:0.8 ~thumbs .1.4' },
      2: { m: '~shrug/paper say:0.8 .1.6', elster: 'r .1 ... nod say:0.8 look/folder .1.4' }
    }
  },
  rep_elster_filler_good_2: {
    things: [thing('sparkle', 'og2', 672, 104, { w: 8, h: 8, depth: 900 })], elster: 'show/collar heart say:1.2 ~show/collar .0.6 show/phone .0.8 again', m: 'l look .1.2 ? .1 look .0.8 again',
    after: {
      0: { things: [], m: 'reach .0.4 tinker/phone .1.4 show/phone ~point/phone .0.4 ~thumbs/phone .1', elster: 'reach .0.4 look/collar .1.2 ! .0.4 cheer heart say:0.8 clap heart .1' },
      1: { m: '~cross say:0.8 ~shrug .1.6', elster: 'show/collar .0.8 ! .0.2 idle/- cross anger .0.6 say:0.8 ~cross .0.4 l *40 off:560,138', things: [] },
      2: { m: '~shrug say:0.6 r type .1.6', elster: '? .0.6 cross anger .0.4 ~cross say:0.8 sad .0.4 l *30 off:560,138', things: [] }
    }
  },
  rep_elster_filler_bad_1: {
    things: ['papers@og2:704,117,136'], elster: 'show/stapler say:1.4 ~show/stapler .0.6 look/clipboard .0.6 show/stapler anger .0.8 again', m: 'l look ? .1 r look .0.4 l scratch .1 again',
    after: {
      0: { m: 'stand reach .0.4 idle/stapler sleep/stapler .0.5 *34 @560,138 hide', elster: 'look .0.4 idle/- .0.8 nod say:0.8 ~thumbs .1.2' },
      1: { m: 'yell say:0.8 ~show .0.8 look .0.6 r push/paper .0.3 tinker/paper .0.6 sad .0.8', elster: 'cross/stapler anger .0.8 ~cross/stapler say:0.8 push/stapler .0.3 idle/- .0.4 cross note .1' },
      2: { m: 'r type .2.4 look .0.4 type .1', elster: 'show/stapler .0.8 anger look/stapler .1 push/stapler .0.3 idle/- write/blackbook .1.2 ~point/blackbook:0.5 .0.6 l *32 off:560,138' }
    }
  },
  rep_elster_filler_bad_2: {
    things: ['mug@og2:716,117,135'], elster: 'look/watch .0.3 push/watch .0.3 show/watch say:1.4 ~point/watch anger .0.6 look/watch .0.8 again', m: 'l look ! .0.8 ? .0.8 sad .1 again',
    after: {
      0: { m: 'stand yell anger say:1.2 ~point .0.4 cross sweat .1', elster: 'look/watch .1.4 ... .0.6 ~cross say:0.8 write/book .1' },
      1: { things: [thing('steam', 'og2', 682, 98, { much: 0.2, dir: -0.4, depth: 900, lasts: 2 })], m: 'l reach .0.3 drink/mug .2 ! idle/- shiver .0.5 sweat .0.4 r type .0.6 yell .0.2 type .1', elster: 'look/watch .2 nod/watch say:0.8 ~thumbs/watch note .1.2' },
      2: { m: '~shrug say:0.8 ~point .1.4', elster: 'look .0.8 write/book .1.2 ~shrug/book say:0.8 .0.8' }
    }
  },
  // ---------- Markus ----------
  rep_markus_story_1: {
    markus: 'scratch .0.4 cheer say:1.4 ~point .0.6 ~show sweat say:1 look/phone .0.6 again', m: 'l look .1.2 ? .1 ! .0.8 again', things: [],
    after: {
      0: { view: { x: 418, z: 1.95 }, things: [thing('demo', 'og2', 384, 101, { show: 'bar', depth: 3, late: 1.6 })], m: 'tinker/laptop .1.6 look/laptop .0.8 ! sweat .1', markus: 'look .1.8 cheer heart say:0.8 =6 reach .0.2 idle .0.15 reach .0.2 idle ~thumbs .0.4 l *60 @330,140 hide' },
      1: { m: '~cross say:0.8 cross .1.6', markus: '! .0.6 anger say:1.2 ~point .0.4 l *70 @330,140 hide' },
      2: { m: '~shrug say:0.6 note .1.4 ! sweat .1', markus: '? .0.6 ... .0.6 ! heart cheer say:1 ~thumbs .0.3 l *90 @330,140 hide' }
    }
  },
  rep_markus_story_2a: {
    things: ['whiskybox@og2:706,117,136+2.6'], markus: '+shades cheer note .0.6 say:1.4 ~thumbs .0.4 show/bottle .0.6 push/bottle .0.4 idle/- lean note .1 loop ~point say:0.8 lean note .1.4 again', m: 'l look .1.6 ! .1 look .0.8 again',
    after: {
      0: { things: ['whiskybox@og2:706,117,136-2.6'], m: '~show say:0.8 money .0.8 ... .1 sad .1', markus: 'cheer note .1 ~cross say:1 .0.4 reach .0.4 idle/bottle l *34 off:560,138' },
      1: { things: ['whiskybox@og2:706,117,136-1.8'], m: '~cross say:0.6 cross .1.6', markus: '~shrug say:0.8 .0.4 reach .0.4 idle/bottle l *15 >-22 ~cross/bottle .0.3 *30 off:560,138' },
      2: { things: ['whiskybox@og2:706,117,136-0.6'], m: 'reach .0.5 show/whiskey heart .0.6 drink/whiskey .1 idle/whiskey note ~thumbs/whiskey .0.6', markus: 'look .0.8 lean say:0.6 cheer/whiskey .0.5 drink/whiskey .0.8 ~thumbs/whiskey note .1' }
    }
  },
  rep_markus_story_2b: {
    things: ['folders@og2:706,117,136+0.6'], shake: 0.1, markus: 'push/folder .0.4 idle/- anger yell say:1.4 ~point .0.6 ~shrug .0.4 say:0.8 cross .0.8 again', m: 'l ! shiver .0.6 look .1.2 sweat .1 again',
    after: {
      0: { m: 'lean say:0.6 note .0.8 ... .1.4', markus: '... .0.8 anger =8 ~point say:0.8 =0 .0.4 l *44 off:560,138' },
      1: { m: '~shrug say:0.8 cross .1.4', markus: '... .0.6 ~cross say:0.6 .0.4 push/putter .0.3 look/putter .0.5 l *30 off:560,138' },
      2: { m: '~point say:1 nod .1.4', markus: 'cross anger .1 ~shrug say:1 ~point .0.6 scratch .0.8 cross' }
    }
  },
  rep_markus_story_2c: {
    line: null, view: { x: 640, z: 1.65 }, things: [], markus: 'cross say:1.4 cheer heart .0.6 ~show say:1 ? .1 again', m: 'l look ! .1 sweat .1 ... .0.8 again',
    after: {
      0: { people: { kevin: 'og2:600,130> sit type' }, things: [0, 1].map(i => thing('drip', 'og2', 604 + i * 5, 121, { top: 111, every: 0.7 + i * 0.25, col: '#8fd3f5', depth: 131, late: 1.8 })), m: '~point say:0.8 lean note .1.6', markus: 'nod .0.8 ~thumbs say:0.6 .0.6 l *30 off:470,138', kevin: 'look .0.8 ! .0.6 sad sweat .0.8 loop type .0.5 sad sweat .1.4 shiver .0.6 sad sweat .1.4 again' },
      1: { m: '~show say:0.8 .0.6 ~shrug note .1.2', markus: '.0.8 ? .0.5 cheer note .0.6 say:0.6 ~thumbs .0.6 l *28 off:470,138' },
      2: { m: 'stand ~cross yell say:0.8 ! .0.6 sweat .1.2', markus: '! .0.8 cross anger say:1 ~point .0.4 shiver .0.6 l *50 off:470,138' }
    }
  },
  rep_markus_simple_good_1: {
    things: [], markus: 'push/pen .0.15 idle/pen .0.15 push/pen .0.15 idle/pen .0.15 push/pen .0.15 idle/pen sweat say:1.2 look/pen anger .0.4 shiver/pen .0.4 again', m: 'l look .1 ! .0.8 ? .0.8 again',
    after: {
      0: { things: [thing('reddot', 'og2', 688, 103, { depth: 900, late: 2 })], m: 'r reach .0.4 l tinker/pen .1 ! shiver .0.8 ~show sweat .1', markus: 'idle/- .1.4 show/pen .0.4 cheer/pen note .0.8 say:1 ~thumbs/pen .1' },
      1: { m: 'show/phone ~point/phone say:0.8 .0.6 idle/- ~thumbs .1', markus: 'look .0.8 tinker/phone .0.6 ! show/phone heart .0.8 cheer/phone say:0.8 .0.6' },
      2: { things: ['money@og2:704,117,136+1.7-0.5'], m: 'cross say:0.6 ~show .1.2 reach .0.4 show/money ~thumbs/money note .1', markus: '... .0.8 ! cheer note .0.6 push/money .0.3 idle/- say:0.6 ~point .0.6' }
    }
  },
  rep_markus_simple_good_2a: {
    things: [thing('rug', 'og1', 806, 140, { w: 92 }), 'espresso@og1:824,117,134', thing('steam', 'og1', 826, 108, { much: 0.4, depth: 136 })], markus: 'l cheer say:1.2 ~show .0.4 r reach .0.4 idle l ~show/mug say:0.8 idle/- .0.8 again', m: 'look .1.2 ~thumbs .1 look .0.8 again',
    after: {
      0: { m: '~point ? say:0.6 .0.8 reach .0.4 show/ball .0.4 push/ball .0.2 show/ball .0.2 push/ball .0.2 show/ball note .0.8', markus: 'l nod say:0.4 r reach .0.4 l show/ball .0.4 idle/- say:0.6 ~thumbs .1' },
      1: { m: 'reach .0.3 drink/mug .0.8 heart idle/mug .0.6 ~shrug/mug say:0.8 cheer/mug note .0.8', markus: 'l show/mug .0.3 idle/- .0.6 ~show say:1.4 ~point .0.4 cheer note .0.8 say:0.6' },
      2: { m: '~cross say:0.6 l *32 off:720,138', markus: 'l look .0.8 ~cross say:1 sad .0.6 r push .0.3 drink/mug .0.8' }
    }
  },
  rep_markus_simple_good_2b: {
    things: [], markus: 'show/laptop cheer/laptop say:1.2 note .0.6 look/laptop .0.4 l look .0.4 r ~show/laptop ... say:0.8 .0.8 again', m: 'l look .1.4 ? .1.2 again',
    after: {
      0: { m: 'reach .0.4 tinker/laptop .1.6 show/laptop .0.3 idle/- cross note .1', markus: 'idle/- look .1.8 show/laptop nod/laptop .0.6 say:0.6 ~thumbs/laptop note .0.8' },
      1: { m: '~cross say:0.6 cross .1.6', markus: '? .0.5 say:0.6 ~shrug/laptop sad .0.6 l *26 idle/laptop off:560,138' },
      2: { m: 'write/pen .0.8 show/paper .0.5 idle/- ... .0.6 sweat .1.2', markus: 'look .1 ! reach .0.3 cheer/paper heart say:0.8 ~thumbs/paper .0.3 l *50 idle/laptop off:560,138' }
    }
  },
  rep_markus_simple_good_2c: {
    things: [thing('boxes', 'og2', 650, 140, { n: 1, high: 1, depth: 139 }), 'headset@og2:650,126,140'], markus: 'lean say:1.2 l look .0.4 r ~point say:0.8 money .1 again', m: 'l look .1.2 ! .0.6 ? .1 again',
    after: {
      0: { things: [thing('boxes', 'og2', 650, 140, { n: 1, high: 1, depth: 139, lasts: 1.6 }), 'headset@og2:650,126,140-1.6'], m: '~cross say:0.6 ~shrug .1.6', markus: '~shrug say:0.8 .0.4 reach .0.4 idle/box l *28 off:560,138' },
      1: { m: 'hide', markus: 'hide', view: { x: 728, z: 1.9 }, shots: ['og5:728,104,1.95+0-60'], things: [], extras: { me: 'mueller@og5:700,132>' }, people: { wichtig: 'og5:748,126< sit' }, me: 'say:1.2 ~point .0.6 ? .0.8 sad sleep .0.6 sad', wichtig: 'look/paper .1 ... .0.6 ~shrug/paper say:1 ~cross/paper .0.6 look/paper .1' },
      2: { m: 'l look .0.6 stand reach .0.5 show/headphones heart .0.5 +headphones idle/- note .1.2', markus: 'cheer note say:0.6 ~thumbs .1.4' }
    }
  },
  rep_markus_simple_bad_1: {
    things: [], markus: 'sweat sleep .0.4 say:1.4 show/paper .0.6 ~show/paper say:0.8 shiver/paper .0.6 sweat again', m: 'l ! .0.6 look .1 anger .0.8 ? .0.8 again',
    after: {
      0: { things: [thing('tune', 'og2', 720, 88, { w: 24, depth: 900, late: 1.4 })], m: 'r type .1.2 l ~show say:0.4 ~shrug .1.4', markus: 'look .1.6 ! .0.3 reach .0.4 show/usb cheer/usb note say:0.6 l *60 off:560,138' },
      1: { dark: { og2: [0, 4, 0.55] }, things: ['mug@og2:704,117,136', 'mug@og2:712,117,135+1.2', 'mug@og2:720,117,136+2.4'], m: 'type .1 scratch .0.4 type .0.8 sleep .0.5 type .0.8 sleep zzz .0.8 shiver type .1', markus: 'hide .4 back ^0,0 nod .0.6 say:0.6 ~shrug .0.8' },
      2: { m: 'stand yell anger say:1.2 ~cross .0.5 ~kick .0.4 cross sweat .1', markus: '! .0.2 =-4 ... .1.2 cross say:1 ~point anger .0.4 l *40 off:560,138' }
    }
  },
  rep_markus_simple_bad_2a: {
    things: [thing('ringing', 'og1', 826, 108, { depth: 136 })], markus: 'r call sweat say:1.2 l lean note .0.8 r say:0.8 l ~shrug note .0.6 again', m: 'look ! .0.8 anger .0.8 ~cross .0.8 again',
    after: {
      0: { things: [], m: '*50 >-6,6 r crouch push/cable .0.4 show/cable .0.3 stand ~shrug/cable note .1', markus: 'r call .0.8 ! look/phone .0.4 push/phone .0.2 phone/phone .0.6 idle/- l ... .0.6 anger say:0.8 ~point' },
      1: { things: [thing('ringing', 'og1', 826, 108, { depth: 136, lasts: 0.8 })], m: '=-6 yell anger say:1 ~point .0.6 ... sweat .1', markus: 'l ! .0.6 r look .0.6 l sleep .0.6 ~shrug say:1 .0.4 write/paper .0.8' },
      2: { m: 'sad .0.8 shiver anger .0.8 ... .0.6 sad .1', markus: 'r call nod .0.8 idle push .0.3 idle l lean note say:1.2 ~thumbs .0.8' }
    }
  },
  rep_markus_simple_bad_2b: {
    things: [thing('tune', 'og2', 664, 94, { w: 24, depth: 900 })], markus: 'shiver sweat .0.4 yell say:1.4 ~show .0.4 yell anger say:1 ~point .0.6 again', m: 'l ! .0.6 ... .0.8 sweat note .0.8 again',
    after: {
      0: { things: [thing('tune', 'og2', 664, 94, { w: 24, depth: 900, lasts: 1 })], m: 'stand *90 @722,131 l crawl up:-6 shiver .1.4 look .0.6 shiver .0.8 ... .1', markus: '.0.4 ? .0.4 =6 yell anger say:1 ~point .0.5 look .0.5 ~kick .0.4 l *50 off:560,138' },
      1: { m: 'lean cheer note .0.5 clap note .0.5 cheer note .0.5 lean sad note .0.8', markus: 'shiver anger .0.8 yell say:1 ~point ~kick .0.4 cross anger .0.8' },
      2: { things: [], m: '~point say:1 ~show sweat .1.4', markus: 'anger .0.6 ... .0.6 scratch .0.6 ! nod say:0.8 ~point .0.6' }
    }
  },
  rep_markus_simple_bad_2c: {
    things: [], markus: 'drink/mug .0.8 heart idle/mug say:1.4 ~point/mug .0.4 ~shrug/mug .0.4 drink/mug .0.8 again', m: 'l look ? .1.2 ! .0.4 sad .1 again',
    after: {
      0: { m: 'r push .0.3 l ~shrug say:0.6 ~show .0.8 note .1', markus: 'idle/mug ? =3 look/mug .1.2 ! shiver/mug .0.8 yell/mug anger say:0.8 l *50 off:560,138' },
      1: { things: ['mug@og2:704,117,136', 'mug@og2:712,117,135+1'], m: 'type .0.8 sweat type .0.8 scratch .0.4 type .0.6 sleep zzz .1.4', markus: 'nod/mug say:0.4 l >-30 cheer/mug note say:0.8 ~show/mug .0.6 note' },
      2: { m: 'stand yell anger say:0.8 ~cross .0.4 cross .1.2', markus: 'look/mug .0.6 idle/- chat/phone .0.8 ~shrug/phone say:0.8 sad .0.4 phone/phone say:0.8' }
    }
  },
  rep_markus_nemesis_1: {
    things: [], markus: 'say:1.2 ~show .0.4 cross note .0.6 ~point say:0.8 cross .0.8 again', kaiuwe: 'cheer .0.4 show/laptop .0.8 ~thumbs/laptop .0.6 look/laptop .1 again', m: 'l look ! .0.8 ? .0.8 anger .1 again',
    after: {
      0: { m: 'lean say:0.8 l look r .0.2 l lean note .1.4', markus: '? .0.6 ! .0.4 l ~point say:0.4 .0.8 r =6 lean say:0.8 note .1', kaiuwe: '? .1 ... .0.4 l *36 idle/laptop off:560,138' },
      1: { things: [thing('puddle', 'og2', 648, 140, { w: 22, col: '92,58,30', depth: 100, late: 2 }), ...[0, 1, 2, 3].map(i => thing('spit', 'og2', 661, 112 + i * 2, { to: 645 + i * 3, floorY: 120 + i * 6, col: '#6b3f24', depth: 144, late: 1.6 + i * 0.06, lasts: 0.4 }))], m: 'stand idle/mug .0.4 *60 @669,141 l reach/mug .0.3 push/mug .0.4 idle/- ! ~shrug say:0.6 ... .1', markus: '*90 @622,136 r .0.8 ! .0.5 yell anger say:1.2 ~point .0.5 ~kick .0.4', kaiuwe: 'r look .1.7 ! +coffeeStain cheer .0.4 shiver sad .0.8 look .0.6 shiver sad .1' },
      2: { m: 'stand ~point ? say:0.8 cross note .1.6', markus: 'l look .1.2 r ~cross say:1 ~point anger .0.8', kaiuwe: 'look/laptop .0.8 sweat shiver/laptop .0.5 say:0.3 ... .0.4 say:0.2 ... shiver/laptop .0.8' }
    }
  },
  rep_markus_nemesis_2a: {
    things: [thing('nomonitor', 'og2', 690, 132, { depth: 1, gone: ['monitor'] })], markus: 'cross note .0.6 say:1.2 ~shrug .0.6 ~point say:0.6 lean .0.8 again', kaiuwe: 'tinker/laptop .0.8 ~thumbs/laptop say:0.6 look/laptop .1 again', m: 'l ! .0.6 r look ? .0.8 l anger .0.8 sad .0.8 again',
    after: {
      0: { m: 'chat/phone .1 show/paper .0.4 push/paper .0.3 chat/phone note .0.6 idle/- cross note ! .0.8', markus: 'l *40 >-30 hide .1.6 back *90 home +red yell anger say:1.2 ~point ~kick .0.4', kaiuwe: 'look/laptop .2.4 ! shiver/laptop .0.4 =-14 shiver/laptop .1' },
      1: { m: 'stand idle/mug .0.4 *50 @674,141 l show/mug .1 idle/- nod .0.6 sad .1.4', markus: '*80 @622,136 r .0.8 cross note say:1 ~point .0.8 nod', kaiuwe: 'r look/laptop .1.7 reach/- .0.4 idle/mug .0.4 drink/mug .0.8 heart idle/mug .0.8' },
      2: { m: 'chat/phone .0.8 idle/- ~shrug say:0.4 note .1.6', markus: 'l look .1 r yell anger say:0.8 ~point .0.4 scratch ... .0.8 anger', kaiuwe: 'push/laptop .0.3 look/laptop ? .0.4 push/laptop .0.3 look/laptop ! sad shiver/laptop .0.8 sad' }
    }
  },
  rep_markus_nemesis_2b: {
    things: [], markus: 'l look .0.6 reach/key .0.4 idle/- r =3 lean say:1.4 ~point .0.4 l look r money .1 cross .0.8 again', m: 'l look ... .1 sweat .1.2 ? .0.8 again',
    after: {
      0: { things: [], m: 'r type .0.6 l show/paper .0.7 idle/- sweat ~shrug .1.6', markus: 'look .1 reach .0.3 look/paper nod/paper heart say:0.6 idle/paper l *40 off:560,138' },
      1: { m: 'type .0.6 push .0.2 type .0.6 sweat type .0.6 l ~show say:0.4 ... .0.8 sweat', markus: '*80 @736,127 l look/- .0.6 ! .0.3 cheer .0.4 *20 @729,127 l whisper heart .1.6 say:0.6 .0.6 *30 @736,127 l clap heart .0.8 cross say:0.8' },
      2: { m: '~cross say:0.8 cross ... .1.4 sweat', markus: '... .1 cross anger ~cross say:0.8 .0.4 phone/phone .0.4 say:0.8 l *24 off:560,138' }
    }
  },
  rep_markus_nemesis_2c: {
    things: ['paper@og2:704,117,136'], markus: 'push .0.2 idle anger say:1.4 ~show .0.4 ~point say:0.6 cross .0.8 again', kaiuwe: '+sack shiver .0.8 sad shiver .1 look .0.4 again', m: 'l ! .0.6 look .0.8 sweat .1 again',
    after: {
      0: { m: 'l push/hoodie .0.4 idle/- ~thumbs say:0.4 .1.4 note', markus: 'l look .1.2 ! cheer note .0.6 cheer note r say:1 ~thumbs .0.6', kaiuwe: '.0.6 reach .0.3 show/hoodie .0.4 idle/- +hoodie ... =1 .0.2 =-1 .0.2 =0 sad .1' },
      1: { m: 'reach .0.4 show/money sad .0.6 push/money .0.4 idle/- sad .1.4', markus: 'look .1 reach .0.3 look/money .0.25 push/money .0.2 look/money .0.25 push/money .0.2 nod/money note l say:0.8 *26 off:560,138', kaiuwe: 'shiver .1.4 ? .0.6 sad .0.4 ! heart .0.6 l *30 off:560,140' },
      2: { m: 'stand yell say:0.6 ~cross cross anger .1.4', markus: '! .0.2 +red yell anger say:1.4 ~point .0.4 l *60 off:560,138', kaiuwe: 'shiver .1.6 ! .0.4 sad l *44 off:560,140' }
    }
  },
  rep_markus_filler_good_1: {
    things: [], markus: 'show/cable say:1 shiver/cable anger .0.5 push/cable .0.2 idle/cable push/cable .0.2 sweat ~show/cable say:0.6 look/phone ! .0.4 again', m: 'l look .1.2 ? .0.8 look .0.8 again',
    after: {
      0: { m: 'cross say:0.8 note .1.6', markus: '! .0.3 yell/cable anger say:0.6 ~point/cable l *70 off:560,138' },
      1: { things: ['icecream@og2:704,117,136+4.4'], m: 'show/usb say:0.6 push/usb .0.3 idle/- ~thumbs .1.6 ... .0.6 r look ! heart .1', markus: 'look .0.6 reach .0.3 cheer/usb note .0.5 say:0.4 ~thumbs/usb l *70 hide .0.6' },
      2: { things: [thing('pic', 'og2', 682, 108, { p: 'usbstick', depth: 141, late: 0.6, lasts: 0.5, way: [[0, 682], [0.5, 670]] })], m: 'reach .0.4 push .0.2 idle ~shrug note .1.4', markus: 'look .0.6 cheer .0.5 show/usb heart .0.3 cheer/usb say:0.8 ~point/usb l *70 off:560,138' }
    }
  },
  rep_markus_filler_good_2: {
    things: ['snackbox@og2:706,117,136+0.8'], markus: 'show/box .0.6 push/box .0.3 idle/- ~show say:1.2 ~thumbs .0.8 cross .0.6 loop ~show say:0.8 cross note .1.4 again', m: 'l look ! .0.8 r look heart .1 l again',
    after: {
      0: { things: ['snackbox@og2:706,117,136'], m: 'l ~point say:0.6 r reach .0.4 drink/bread .0.6 heart idle/bread .0.6 drink/bread .0.6', markus: 'look .0.8 sleep .0.6 ~cross sad say:0.6 l *28 off:560,138' },
      1: { view: { x: 640, z: 1.65 }, things: ['snackbox@og2:706,117,136'], m: 'r reach .0.4 l drink/bread heart .0.8 idle/bread nod .0.5 drink/bread .0.8 nod', markus: '*50 @532,125 r cross say:1.2 ~show .0.5 cheer/key note say:0.6 show/key .0.8' },
      2: { things: ['snackbox@og2:706,117,136-1.8'], m: '~cross say:0.6 ~shrug sad .1.4', markus: '? .0.8 ~cross say:0.6 reach .0.4 idle/box l *30 off:560,138' }
    }
  },
  rep_markus_filler_bad_1: {
    markus: 'push/computermouse .0.25 show/computermouse anger .0.4 call yell say:1.2 sweat .0.6 again', m: 'call ! .0.8 sleep .0.4 call .1 anger .0.8 again',
    after: {
      0: { m: 'call say:0.6 idle cross note .1.6', markus: 'call ! .0.6 yell anger say:0.6 push .0.2 idle chat/phone anger .1' },
      1: { m: 'call say:0.6 ~shrug .1.2 call .0.8', markus: 'call ? .0.6 look .0.4 yell anger say:1 push .0.2 idle sad .0.6' },
      2: { view: { x: 806, z: 1.9 }, line: null, shots: ['og1:806,104,1.95+0.4-9'], m: 'hide', extras: { me: 'mueller@og1:784,134>' }, me: 'reach .0.4 tinker/computermouse .0.8 show/computermouse .0.4 push/computermouse .0.3 idle/- =-3 nod sad .1', markus: 'chat/phone .1.8 look/phone nod/phone say:0.5 chat/phone .1' }
    }
  },
  rep_markus_filler_bad_2: {
    things: [], markus: 'reach .0.2 idle .0.2 reach .0.2 idle cheer say:1.2 ~thumbs .0.4 ~show say:0.8 .0.6 again', m: 'l ! shiver .0.4 look ? .1.2 sweat .0.8 again',
    after: {
      0: { m: 'l look .1 ~shrug .0.6 drink/mug .0.8 idle/mug note .1', markus: 'l ~thumbs .0.3 *36 @330,140 hide' },
      1: { m: 'l yell ! say:0.8 ~show .0.6 sleep scratch .1 sad', markus: 'l *32 @350,140 ~thumbs say:0.6 *36 @330,140 hide' },
      2: { m: 'chat/phone .1.6 push/phone .0.3 idle/phone note .1.4 ! .0.4 sweat', markus: 'l *40 @330,140 hide .2 back *80 @398,137 r +red anger yell say:0.8 ~point ~kick' }
    }
  },

  // ---------- Gabi ----------
  rep_gabi_story_1: {
    line: { floor: 'eg', x: 440, y: 126, w: 104 }, extras: { c1: 'courier@eg:452,143< idle/box', c2: 'logistics@eg:470,141< idle/box', c3: 'fixer@eg:486,144< idle/box' }, c1: 'say:0.8 ~show/box .1 again', c2: '=2 .0.3 =-2 .0.3 =0 look .0.8 ~point/box say:0.6 again', c3: 'sleep/box .0.8 ? .1 =2 .0.2 =0 again', gabi: 'r call shiver .0.6 say:1 sweat .0.6 anger .0.6 again', m: 'call .1.2 ! .0.6 look .1 again',
    after: {
      0: { m: 'type .0.6 ~thumbs .0.4 call .0.4 say:0.6 push .0.3 call say:0.6 push .0.3 call say:0.6 sweat', gabi: 'call .0.8 idle ... .0.6 sleep heart .1.4 nod .0.6' },
      1: { m: 'type .0.5 push .0.3 call ! .0.6 look .0.4 idle ... .1', gabi: 'look .1 ! .0.2 yell anger say:1 push .0.2 ~kick .0.3 anger' },
      2: { m: 'call say:0.6 ... .1 idle sweat .1.4', gabi: 'r call ! .0.4 ... .0.8 say:0.4 push idle cross anger .1.2' }
    }
  },
  rep_gabi_story_2a: {
    things: [thing('tune', 'eg', 420, 92, { w: 30, depth: 900 })], wichtig: '^-34,0 ! .0.4 *40 >0 r yell anger say:1.4 ~point .0.4 loop look anger .0.6 yell say:1 ~show .0.6 again', gabi: '+headphones l push/pen .0.2 idle/pen .0.15 push/pen .0.2 idle/pen .0.15 push/pen .0.2 cheer/pen note .0.4 again', m: 'r look .0.4 note .1 l ! .0.8 r look .0.6 again',
    after: {
      0: { things: [], m: 'r ~point say:0.8 .0.6 ! sweat shiver .1', wichtig: 'yell anger say:1.6 ~point .0.5 cross anger .1', gabi: '+ idle/- l ! .0.4 sad .1.4 anger .1.6' },
      1: { m: 'r ~cheer:0.2 cheer .0.18 lean .0.18 cheer .0.18 lean .0.18 cheer .0.18 lean .0.18 cheer .0.18 lean .0.18 note .0.3 reach .0.4 show/cassette heart .0.8', wichtig: 'look ! .1 shiver .0.6 ~cross say:0.5 l *50 >-120 hide', gabi: 'l cheer/pen .0.18 lean/pen .0.18 cheer/pen .0.18 lean/pen .0.18 cheer/pen .0.18 lean/pen .0.18 note show/cassette say:0.6 idle/- ~thumbs note .0.6' },
      2: { things: [], m: 'l ~show say:1.2 ~thumbs .1.4', wichtig: '? .0.8 scratch .0.8 ~shrug say:0.6 l *28 >-120 hide', gabi: '+ idle/- sweat .1.6 sleep .0.5 ~thumbs heart say:0.4' }
    }
  },
  rep_gabi_story_2b: {
    view: { x: 500, z: 2.0 }, gabi: '^-8,0 l ~cross say:0.8 cross .0.6 ~show say:1 ~shrug note .0.8 again', m: '^-50,2 r ? .0.8 look/phone .0.8 idle/- sad .1 again', things: [],
    after: {
      0: { things: [], m: 'r sad ~shrug say:0.8 .1.6 ! ~thumbs .0.4 *40 @600,140', gabi: 'l look sleep .0.6 ~shrug say:0.8 *24 =-14,-6 r ~show .1.2 r ~point say:0.6 .0.4 ~thumbs' },
      1: { view: { x: 540, z: 2.0 }, shots: ['ug:300,108,1.8+0.9-60'], m: 'l *44 @470,146 hide', extras: { me: 'mueller@ug:230,138>' }, me: '.0.6 *30 @300,138 ! shiver .0.4 look .0.4 *30 @392,138 cough .0.6 sad', gabi: 'cross look .1 ? .0.6 cross note .1', dark: { ug: [0.8, 99, 0.62] } },
      2: { m: 'chat/phone .1.4 sweat chat/phone .0.8 ! sad .1', gabi: 'look/phone .0.6 push/phone .0.2 look/phone .1.6 ~cross/phone say:0.8 note .0.6' }
    }
  },
  rep_gabi_story_2c: {
    things: ['monitor@eg:413,119,141', thing('blinklamp', 'eg', 436, 119, { depth: 142.5 })], gabi: 'l scratch/file .1.4 look/file .0.5 ~shrug/file say:0.8 scratch/file .0.6 again', m: 'r ~point ? say:0.6 .0.8 anger .1 again',
    after: {
      0: { m: 'r reach/handset .0.3 call/handset ! .0.3 yell/handset anger say:1.4 .0.4 anger', gabi: '! .0.4 look/file .0.8 scratch/file .0.8 ~cross/file say:0.6' },
      1: { things: ['monitor@eg:413,119,141', thing('blinklamp', 'eg', 436, 119, { depth: 142.5, lasts: 2.4 })], m: '*40 @396,146 r reach .0.4 push .0.3 reach .0.3 push .0.3 look .0.6 scratch .0.6 push .0.4 l ~shrug say:0.4 r ~thumbs .0.6', gabi: 'l scratch/file .1.4 lean note .0.8 cheer note say:0.8 ~thumbs' },
      2: { things: ['monitor@eg:413,119,141', thing('blinklamp', 'eg', 436, 119, { depth: 142.5, lasts: 4 })], m: 'r ~point say:0.8 cross .1.6 sweat', gabi: 'look .1.4 r ! .0.6 idle/- anger push .0.3 call say:0.4 anger .1' }
    }
  },
  rep_gabi_simple_good_1: {
    things: ['parcel@eg:409,120,141'], gabi: 'l wave .0.4 r look .0.4 l look .0.3 lean say:1 reach .0.6 idle ? .0.8 again', m: 'r look .1 ! .0.6 ? .1 again',
    after: {
      0: { things: ['parcel@eg:409,120,141-0.8', 'chocolates@eg:408,120,141+0.8', 'cookies@eg:428,120,141+3.4'], m: 'r tinker/cutters .0.6 show/chocolate say:0.4 idle/- .1 ! heart .1 drink/cookie .0.8', gabi: 'l .0.8 ! heart reach .0.3 drink/chocolate .0.8 heart r reach .0.3 l show/cookie say:0.6 push/cookie .0.3 idle/- ~thumbs' },
      1: { things: ['parcel@eg:409,120,141'], m: 'r ~cross say:0.6 ~shrug .1.6', gabi: 'sleep .0.6 ~shrug say:0.6 push .0.2 idle .0.15 push .0.2 idle .0.15 push .0.2 anger cross' },
      2: { things: ['parcel@eg:409,120,141-0.4'], m: 'r reach .0.4 idle/box say:0.4 l look .0.3 r ~thumbs/box .0.3 l *70 off:250,144', gabi: 'l look .0.8 ~thumbs note .0.6 r look cross note .1' }
    }
  },
  rep_gabi_simple_good_2a: {
    things: [], gabi: 'stand l =-9,2 lean r look l lean show/paper say:1.4 ~point/paper note .0.8 again', m: 'r lean ? .1 ! .0.6 note .1 again',
    after: {
      0: { m: 'r look .1.4 ~point ? say:0.8 .1 ... .0.6 sweat .1', people: { wichtig: 'eg:536,146<' }, wichtig: '*60 @470,146 l .0.8 look ! shiver .0.8 sweat .0.5 yell anger say:1 ~point .0.6 anger cross .1', gabi: 'r look/- .3 ! shiver .1.2 anger ~cross say:0.6 l ~point .0.8' },
      1: { m: 'r ~point say:0.6 cheer note .0.6 lean note .0.8 cheer note .0.6', gabi: 'l cheer/- note .0.6 lean say:0.8 cheer note .0.6 ~shrug say:0.5 cheer note' },
      2: { m: 'r ~cross say:0.6 l *36 off:250,144', gabi: 'l idle/- ? .0.8 sad ~shrug say:0.6 .0.4 write/book .0.8 scratch .0.4 write/book .0.8' }
    }
  },
  rep_gabi_simple_good_2b: {
    gabi: 'l look r call lean say:1.4 note .0.6 ~point say:0.6 .0.6 again', m: 'call .1 ! .0.6 heart .1 again',
    after: {
      0: { view: { x: 580, z: 1.9 }, line: { floor: 'og1', x: 580, y: 132, empty: true }, shots: ['og1:580,108,1.9+0.4-60'], m: 'idle *110 off:560,138', things: ['canapes@og1:566,126,141-3.2', 'fish@og1:584,126,141-4.6', 'canapes@og1:598,126,141'], extras: { me: 'mueller@og1:520,142> hidden' }, people: { gabi: 'og1:540,130<' }, me: '.0.6 back *90 @566,145 drink/bread .0.5 heart drink/bread .0.5 drink/fish .0.6 idle/- sleep heart .0.8', gabi: 'l look .1 r ~thumbs .0.4 l look .1 r note say:0.5' },
      1: { view: { x: 440, z: 2.0 }, line: null, shots: ['eg:440,110,2+0.5-60'], m: 'hide', extras: { me: 'mueller@eg:490,142< idle/tray' }, things: ['canapes@eg:440,117,141+1.8'], me: '*44 @462,142 show/tray say:0.4 push/tray .0.3 idle/- ~thumbs .1', gabi: 'idle r look .0.8 ! heart .0.8 cheer heart say:0.6 drink/bread .0.6' },
      2: { m: 'call say:0.4 idle type .1.6 l look ! .0.8 sad .0.8', gabi: 'call ? .0.6 ~shrug say:0.4 push idle .0.6' }
    }
  },
  rep_gabi_simple_good_2c: {
    vendor: '^112,0 l yell anger say:1.2 ~show .0.4 scratch .0.4 ~kick .0.4 again', gabi: 'r cross .0.8 ~cross say:0.8 l ~show say:0.8 r cross note .0.8 again', m: 'r ! .0.6 look .1 ? .1 again', things: [],
    after: {
      0: { m: 'r wave .0.6 ~thumbs say:0.4 .0.4 l ~show .0.8 r ... sweat .1', vendor: 'l ! heart ~thumbs .0.4 *50 off:250,152', gabi: 'r ! .0.4 l sad cross anger .1.2 ~point say:0.6' },
      1: { m: 'r ~point say:0.6 note .1.6 cheer note .0.6', vendor: '! .0.4 anger yell say:0.8 ~kick .0.4 cross anger', gabi: 'l cheer note .0.6 lean note .0.8 ~thumbs note .0.6' },
      2: { m: 'r ~cross say:0.8 cross .1.6', vendor: '! anger ~show say:0.6 .0.4 sad r *32 off:590,146', gabi: 'l cheer heart .0.6 r ~point say:0.8 ~cross cross note .1' }
    }
  },
  rep_gabi_simple_bad_1: {
    things: ['parcel@eg:409,120,141'], gabi: 'l reach .1 idle ~cross say:1.2 ~shrug note .0.6 reach .0.8 idle again', m: 'r ~point .0.4 ! .0.8 look anger .1 again',
    after: {
      0: { view: { x: 440, z: 1.85 }, things: ['parcel@eg:409,120,141-4.2', thing('ficus', 'eg', 478, 140, { depth: 143 })], m: 'r *80 @483,138 l look .1.8 *100 @406,147 reach .0.3 idle/box l *120 off:250,147', gabi: 'l cross .1 look .0.6 stand *44 @367,126 hide' },
      1: { m: 'r yell anger say:0.8 ~point .0.6 cross anger .1', gabi: 'l ... .0.8 note ~cross say:0.8 write/book .0.8 reach .0.6' },
      2: { m: 'r kneel show say:1 shiver .0.6 stand write/pen .1 sweat', gabi: 'l look .1 ? .0.6 sleep .0.4 ~shrug say:0.6 show/paper .0.5 push/paper .0.3 idle/- ~point .0.4' }
    }
  },
  rep_gabi_simple_bad_2a: {
    things: [], gabi: 'l scratch/file .1.2 look/file .0.4 ~shrug/file say:1.2 note .0.6 again', m: 'r ~point ? say:0.8 sweat .0.8 ! anger .0.8 again',
    after: {
      0: { view: { x: 760, z: 1.75 }, shots: ['eg:760,120,1.75+0.6-60'], m: 'r *60 @560,150 hide', gabi: 'scratch/file .0.8 note .1', extras: { me: 'mueller@eg:736,156> hidden *60' }, me: '.0.6 back @798,152 hide', things: [thing('mycar', 'eg', 765, 148, { depth: 150, replaces: 'muellerCar', way: [[0, 765], [2.6, 765], [5, 1000]] })] },
      1: { m: 'r yell anger say:1.2 ~point .0.4 ~kick .0.4 yell say:0.6 sweat anger', gabi: 'l scratch/file note .1 look/file note .0.8 idle/- ~point say:0.8 phone/phone' },
      2: { m: 'r look .1.2 ~point say:1 .0.8 ... .0.6 sad .0.8', gabi: 'l scratch/file .1 look/file .0.6 lean/file note .1.2' }
    }
  },
  rep_gabi_simple_bad_2b: {
    things: ['parcel@eg:438,120,141'], gabi: 'l show/paper say:1.2 .0.8 ~point/paper:0.8 say:0.6 .0.4 look/paper .0.6 again', m: 'r look ! .0.8 sleep .0.4 anger .1 again',
    after: {
      0: { things: ['parcel@eg:438,120,141-3.6'], m: 'r write/paper .1.2 push/paper .0.3 look/- .2 cheer .0.4 idle/box sweat .0.8', gabi: 'l idle/- look .1.4 show/paper ? .0.4 lean/paper say:0.6 ~shrug/paper .0.2 reach .0.2 push/box .0.2 idle/- cross' },
      1: { things: ['parcel@eg:438,120,141', thing('snippets', 'eg', 404, 120, { w: 16, n: 14, depth: 142, late: 1.5 })], m: 'r yell anger say:0.6 ~show .1 ! sad .1', gabi: 'l ~cross/paper say:0.6 tinker/paper .0.8 idle/- show/paper say:0.5 push/paper .0.3 idle/- note .0.8' },
      2: { m: 'r write/paper note .1 write/paper .0.6 ~show/paper .0.3 idle/- lean note .1', gabi: 'l idle/- look .1.4 look/paper .0.6 push .0.2 idle .0.2 push .0.2 idle nod .0.6 ~thumbs' }
    }
  },
  rep_gabi_simple_bad_2c: {
    things: [], m: 'look ! .1 shiver .0.6 sweat .1 look .0.8 again', people: { gabi: 'eg:420,124> sit' }, line: { floor: 'eg', x: 424, y: 126, w: 100 }, gabi: 'r look/phone note .0.8 lean/phone note .1.4 again',
    after: {
      0: { view: { x: 440, z: 2.0 }, line: null, shots: ['eg:440,110,2+0.4-60'], m: 'hide', extras: { me: 'mueller@eg:480,142< idle/chocolate' }, me: '*44 @462,142 show/chocolate sad say:0.5 push/chocolate .0.3 idle/- sweat .1 sleep .0.5', gabi: 'r look .1 ! heart reach .0.3 drink/chocolate .1.2 heart idle/- push/phone .0.3 show/phone say:0.5 ~thumbs/phone' },
      1: { m: 'type .0.8 ~shrug .0.4 type .0.4 ... .0.8 sweat .1', gabi: 'look/phone ? .1 cheer/phone note say:0.6 idle/phone cross/phone note .1' },
      2: { m: 'type .0.6 yell anger say:0.6 ~point .0.4 cross .1.4', gabi: 'look/phone ! .0.8 shiver/phone sweat .0.6 cross/- anger .1 ~point say:0.6' }
    }
  },
  rep_gabi_nemesis_1: {
    things: [], m: 'reach .0.3 call ? .0.8 idle look .0.4 push .0.2 idle .0.2 push .0.2 call ... .1 sad .0.8 idle again',
    people: { gabi: 'eg:420,124> sit' }, line: { floor: 'eg', x: 440, y: 126, w: 104 }, extras: { v: 'salesman@eg:470,142< idle/folder' }, gabi: 'r ~shrug/phone say:1 sad .0.4 cross note .1.2 again', v: '? say:0.6 .1 ! .0.6 sad .1 again',
    after: {
      0: { view: { x: 440, z: 2.0 }, line: null, shots: ['eg:440,110,2+0.4-60'], m: 'hide', extras: { me: 'mueller@eg:512,142<' }, me: '*34 @462,142 lean say:0.8 ~point .0.4 cross note .1.4 ~thumbs', v: 'sad r *80 off:600,150', gabi: 'r cross .1.6 ! .0.4 look ? .0.6 heart l look .0.3 r lean say:1 ~show .0.6 nod' },
      1: { m: 'type .1 push .0.3 ~thumbs note .0.8 ! .0.4 l sweat .1', line: { floor: 'eg', x: 424, y: 126, w: 100 }, gabi: 'look/phone ! .0.3 push/phone .0.2 look/phone ! .0.3 push/phone .0.2 look/phone anger .0.4 l *80 >-110 hide' },
      2: { view: { x: 440, z: 2.0 }, line: null, shots: ['eg:440,110,2+0.4-60'], m: 'hide', extras: { me: 'mueller@eg:512,142< idle/flowers' }, me: '*34 @462,142 show/flowers sad say:0.6 push/flowers .0.3 idle/- ~shrug .0.8 sleep heart .0.6', v: 'sad r *80 off:600,150', gabi: 'r look .1.2 ? .0.5 reach .0.3 idle/flowers ~cross/flowers say:0.8 push/- .0.3 idle ~point .0.4' }
    }
  },
  rep_gabi_nemesis_2a: {
    view: { x: 650, z: 1.6, y: 100 }, things: ['loudspeaker@og2:634,76,3'], m: 'look ! .0.6 ? .0.8 l look shiver .0.6 sweat .0.8 again', people: { gabi: 'eg:420,124> sit' }, line: { floor: 'eg', x: 424, y: 126, w: 100 }, gabi: 'r say:1.6 cheer/mic note .0.4 say:1 lean/mic note .0.8 again',
    after: {
      0: { line: null, view: { x: 600, z: 1.6 }, dark: 0.6, things: [thing('barricade', 'og2', 548, 137, { depth: 131, late: 1.4 })], extras: { a: 'clerk1@og2:440,138>', b: 'clerk2@og2:456,140>', c: 'newbie@og2:472,138>', d: 'kowalski@og2:424,139>' }, a: '*70 @498,138 yell say:0.6 cheer .0.4 push .0.3 again', b: '*66 @484,140 cheer .0.4 idle .0.3 yell .0.5 again', c: '*60 @512,139 push .0.25 idle .0.15 push .0.25 anger again', d: '*60 @470,138 yell .0.6 cheer .0.6 again', m: 'stand *110 @578,132 l push/box .1 idle/- *60 @690,132 r sit loop shiver sweat .1 again' },
      1: { line: { floor: 'eg', x: 440, y: 126, w: 110 }, m: 'type .0.8 show/mic say:1 cheer/mic note .0.8 idle/- cross note', extras: { a: 'clerk1@eg:540,142<', b: 'clerk2@eg:560,140<', c: 'newbie@eg:576,143<' }, gabi: 'r ? .1.2 ! shiver .0.8 ~cross say:0.8 =-6 sweat .0.8', a: '.1.4 *90 @466,143 cheer note .0.4 yell .0.4 again', b: '.1.5 *90 @478,141 cheer heart .0.5 clap .0.5 again', c: '.1.5 *90 @490,143 clap .0.5 cheer note .0.5 again' },
      2: { line: null, view: { x: 730, z: 1.8 }, m: 'stand *70 @754,138 ! @793,125 .0.2 reach .0.5 up:32 crouch .0.7 hide', extras: { a: 'clerk1@og2:560,138> hidden', b: 'clerk2@og2:560,141> hidden' }, a: '.2.6 back *60 @668,138 r ? .0.6 l look .0.4 r ~shrug say:0.4', b: '.2.9 back *60 @646,141 r ... scratch .1', things: [thing('sashopen', 'og2', 783, 65, { depth: 3, late: 2 }), thing('wind', 'og2', 770, 90, { w: 34, dir: -1, late: 2.1 })] }
    }
  },
  rep_gabi_nemesis_2b: {
    things: ['bin@eg:464,140,141', thing('pic', 'eg', 464, 138, { p: 'flowers', depth: 140, late: 2.1 })], gabi: 'stand l look/flowers ... .0.6 r *50 @446,126 push/flowers .0.4 idle/- l *50 home show say:1 ~point .0.6 loop look .0.6 ~point say:0.8 cross .0.8 again', m: 'r look .1.8 ! .0.8 sad .1 again',
    after: {
      0: { things: ['bin@eg:464,140,141', 'flowers@eg:464,138,140'], gabi: 'stand idle/- r *70 off:560,142 .2.4 back l *90 home r look/cable ! anger yell say:0.6 cross', m: '.0.6 r *60 @434,146 reach .0.4 push/cable .0.4 show/cable note .0.6 l *60 idle/- off:250,148' },
      1: { things: ['bin@eg:464,140,141', 'flowers@eg:464,138,140'], gabi: 'hide idle/- .4 back ^-60 r *40 @376,146 r look/- nod say:0.5', m: 'hide', extras: { me: 'mueller@eg:420,124> sit', k: 'courier@eg:540,142< idle/box' }, me: 'r cheer sad .0.8 show/paper say:0.6 idle/- cheer .0.5 sad ... .1.4', k: '*50 @484,142 show/box .0.6 write/pen .0.5 idle/- r *60 @560,140 hide' },
      2: { things: ['bin@eg:464,140,141', 'flowers@eg:464,138,140'], gabi: 'hide idle/- .3.4 back ^-60 r *50 @376,146 r ! yell anger say:0.6 ~point .0.6 cross anger', m: 'hide', extras: { me: 'mueller@eg:420,124> sit', k: 'salesman@eg:484,142< idle/folder', j: 'lady@eg:506,141<' }, me: 'r ~cross say:0.8 ~shrug note .0.6 ~cross say:0.6 lean note .1', k: '? .1 ! shiver/folder .0.4 r *60 @560,140 hide', j: '.1.6 ! .0.4 sad r *50 @560,142 hide' }
    }
  },
  rep_gabi_nemesis_2c: {
    things: [], gabi: 'l look/blackbook show/blackbook say:1 write/blackbook .0.5 ~point/blackbook ? say:0.6 show/blackbook .1 again', m: 'r look .0.8 sweat .1 ... .0.8 again',
    after: {
      0: { m: 'r tinker/laptop .1.1 show/paper .0.4 push/paper .0.3 idle/- cheer sweat .1', gabi: 'l look/blackbook .1.4 look/paper .0.8 ... scratch/paper .0.6 ~cross/paper say:0.6' },
      1: { m: 'r ~cross say:0.8 cross .1.6', gabi: 'l look/blackbook .0.8 push/blackbook .0.3 idle/- anger ~point say:0.8 ~kick .0.2 cross' },
      2: { m: 'r show/usb .1.2 push/usb .0.5 idle/- ... sad .1.6', gabi: 'l look/blackbook .1.2 reach/- .0.4 look/laptop .1 ! .0.3 cheer note .0.6 clap note say:0.8 ~thumbs heart' }
    }
  },
  rep_gabi_filler_good_1: {
    line: { floor: 'eg', x: 440, y: 126, w: 104 }, gabi: 'r call look .0.4 say:1 ? .0.8 again', extras: { d: 'salesman@eg:472,142< idle/folder' }, d: 'l show/folder .0.6 say:0.8 *30 @468,142 ~point/folder @472,142 l .0.6 again', m: 'call .1 ? .1 look .0.8 again',
    after: {
      0: { m: 'call say:0.4 idle l look .1.2 zzz look .1 sleep .0.6 zzz', gabi: 'call ~shrug say:0.4 push idle ~point .0.6', extras: { v: 'salesman@og2:560,138> hidden' }, d: '! heart l *70 off:330,148', v: '.1.6 back *50 @664,132 r show/paper say:0.8 ~show/paper show/folder say:0.8 ~point/folder' },
      1: { m: 'call say:0.4 ~thumbs idle cross note .1', line: { floor: 'og1', x: 800, y: 126, w: 104 }, people: { markus: 'og1:806,132< sit' }, extras: { v: 'salesman@og1:762,134>' }, gabi: 'push idle cheer note', d: 'hide', v: 'show/folder say:1 ~show/folder .0.4 show/paper say:0.8 again', markus: 'l look .0.8 ! .0.6 ~cross say:0.4 look/phone anger .0.8 sleep .0.4' },
      2: { m: 'call say:0.4 cheer note .0.8 idle heart .1', gabi: 'call cheer note .0.4 idle stand yell say:0.8 ~point .0.6 sit cross note', d: 'l ! .0.8 sad shiver .0.6 r *60 off:570,142' }
    }
  },
  rep_gabi_filler_good_2: {
    things: ['letter@eg:440,117,141'], gabi: 'stand r look l =-9,2 lean say:1.4 ~point .0.4 lean note .0.8 again', m: 'r reach .0.4 look/letter .0.6 idle/letter ! .0.6 ? .0.8 again',
    after: {
      0: { m: 'r sad ~shrug/letter say:0.6 .1.4', gabi: 'l look .0.6 =0 anger ~cross say:0.8 ~shrug .0.6 write/paper' },
      1: { m: 'r lean/letter say:0.8 cheer/letter note .0.6 ~point/letter say:0.6 cheer/letter note .0.6', gabi: 'l ~show say:0.8 lean note .0.6 say:0.8 cheer note .0.8' },
      2: { m: 'r ~cross/letter say:0.6 l *32 off:250,144', gabi: '? .0.6 cross anger .0.6 ~point say:0.8 cross .0.8' }
    }
  },
  rep_gabi_filler_bad_1: {
    line: { floor: 'eg', x: 424, y: 126, w: 100 }, people: { gabi: 'eg:420,124> sit' }, gabi: 'r call push .0.2 idle lean note .1 cheer note .0.6 again', m: 'reach .0.2 call .0.6 sleep .0.5 anger push .0.2 idle .0.6 ! reach .0.2 call again',
    after: {
      0: { line: null, things: [thing('ringing', 'og2', 746, 108, { depth: 136 })], m: 'type .1 look .0.4 +headphones type .1.6', people: { wichtig: 'og2:560,138>' }, wichtig: 'hide .2.6 back *44 @648,133 r anger ~point say:0.8 cross' },
      1: { line: null, m: 'call say:0.8 ~show say:1 ~point say:1 ~show note .0.6 say:0.8 cheer note .0.4', gabi: 'push idle' },
      2: { m: 'call yell anger say:1 ~point .0.6 call ... .0.6 anger .0.6', gabi: 'r call .1 ~shrug say:0.8 idle lean note .0.8 scratch/file note .0.6' }
    }
  },
  rep_gabi_filler_bad_2: {
    things: [], m: 'look ! .0.8 ? .0.8 anger type .0.4 sad .1 again', people: { gabi: 'eg:420,124> sit' }, line: { floor: 'eg', x: 440, y: 126, w: 104 }, extras: { k: 'courier@eg:470,142< idle/box' }, gabi: 'r look/paper .0.4 ~cross/paper say:0.8 ~point/paper .0.8 again', k: '? .0.8 ~show/box say:0.6 sad .0.8 again',
    after: {
      0: { m: 'type .1 ~point .0.4 type .0.6 look ! .0.8 sad .1', people: { wichtig: 'og5:748,126< sit' }, line: { floor: 'og5', x: 740, y: 130, w: 110 }, wichtig: 'look/laptop .1.4 sleep/laptop .0.6 anger push/laptop .0.3 idle/laptop push/laptop .0.3 look/- .0.6' },
      1: { m: 'sleep .0.4 sad type .0.6 push .0.3 sad sleep .1.2', line: { floor: 'eg', x: 424, y: 126, w: 100 }, gabi: 'l look .1.2 lean note .1.6 cross', k: 'sad r *50 @560,142 hide' },
      2: { view: { x: 440, z: 2.0 }, line: null, shots: ['eg:440,110,2+0.4-60'], m: 'hide', extras: { me: 'mueller@eg:530,142<' }, me: '*100 @462,142 yell anger say:0.8 ~point ~kick .0.3 yell say:0.6 anger', k: 'sad r *80 off:600,150', gabi: 'r scratch/file .1.2 look/file .0.4 ~shrug/file say:0.8 scratch/file note .0.6' }
    }
  },
});
