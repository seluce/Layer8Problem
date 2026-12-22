import { thing } from './acts-kit.js';
import { worded } from './words.js';
import { CELLAR_WINDOW, KICKED } from '../art/basement-left.js';
import { FOOD_TRUCK } from '../art/ground-left.js';

// Lunch, played (src/staging/acts.js says how a line is read, words.js the
// short hand). Each from its German text.
//
// The canteen: the counter from 14 to 136, its top on 114, the cook behind
// it; table one from 164 to 200 with a chair on 160 and on 206, table two
// from 236 to 272 with one on 278, both tops on 126. Upstairs the standing
// table in the kitchen from 139 to 161, its top on 115.
const FIRST = '@202,139 l sit', SECOND = '@278,139 l sit';
const EATS = '.0.6 drink/bread .1.4 idle/bread .1.6 again';

export const ACTS_LUNCH = worded({
  lunch_canteen: {
    view: { x: 154, z: 1.9 }, extras: { q1: 'clerk1@eg:118,140< point', q2: 'meyer@eg:100,142<', q3: 'clerk2@eg:132,144< cross' },
    things: ['plate@eg:60,114,135', 'plate@eg:88,114,135'],
    q1: '<6 .0.8 >4 say .1 again', q2: 'say:1.6 ~point >8 l .1.4 <4 .1 again', q3: '<10 .0.7 anger home .2 again',
    after: {
      0: { view: { x: 250, z: 2 }, m: `+headphones ${SECOND} chat/phone note:3 .5 ~thumbs` },
      1: { chantal: '@160,139 r sit .1 say:3 ~show say:3 heart again', m: `${FIRST} .2 drink/mug .1.6 idle/- ... .2 zzz .3 again` }
    }
  },
  lunch_desk: {
    things: ['bread@og2:700,117,134'], m: 'idle .1.4 sad .2 ~point .1.6 cross .3 again',
    after: { 0: { things: [], m: 'drink/bread .1.6 lean note .3 ! type sweat' }, 1: { things: [], m: 'type .1 drink/bread .0.9 type .1.4 drink/bread .0.9 again' } }
  },
  lunch_vegan: {
    view: { x: 224, z: 1.9 }, things: ['tofu@eg:176,126,141', 'tofu@eg:246,126,141'], silent: true,
    extras: { e1: 'clerk1@eg:160,139> sit cross', e2: 'jansen@eg:202,139< sit', e3: 'wuttke@eg:278,139< sit cross' },
    m: 'look .1.4 scratch .1.2 idle sad .2.4 again', e1: '.1 anger .3 ~shrug .3 again', e2: '.2 drink .1 idle ... .3 again', e3: '.3 anger:3 .4 again',
    after: {
      0: { m: 'off:520,134 .1.4 back *44 home drink/doener heart .2 idle/doener .1.5 again', e1: '.4.5 r ! cross .4', e3: '.4.5 ! stand >14 cross .4' },
      1: { m: '@226,139 r drink/plate .1 idle/plate .0.8 say:2 ~shrug .1.6 again', e1: '.1.5 say:2 .2 again', e2: '.3 say:2 ~cross .2 again', e3: '.2 say:1.6 ~point .3 again' }
    }
  },
  lunch_client_emergency: {
    things: ['bread@og2:700,117,134'], wichtig: 'sweat say:2 ~point ! say:2 ~yell .1.4 again', m: 'idle .1.2 ~shrug .3 again',
    after: {
      0: { things: [], m: 'drink/bread .1.6 idle/bread .0.6 ~point .1.4 drink/bread note .2', wichtig: '.1.6 anger ~yell .1.6 off:560,134' },
      1: { things: [], m: 'idle/bread .0.6 off:560,134', wichtig: '.1 cheer heart .3 idle', shots: ['eg:690,112,1.7+2.6'], extras: { me: 'mueller@eg:560,150> hidden idle/bread *66' }, me: '.2.4 back @672,152 hide' }
    }
  },
  lunch_pizza: {
    silent: true, extras: { v1: 'clerk1@og2:204,136<', v2: 'plomp@og2:226,138<' },
    m: '.1 ... .3 l cross .3 again', kevin: 'say:1.6 ~point .1.4 ~cross .2 again', v1: '.1.8 say:1.8 ~shrug anger .2 again', v2: '.3.6 say:1.6 ~cross .1.6 again',
    after: { 0: { m: `idle/bread .0.4 ${EATS}`, kevin: 'say:1.6 ~yell .1 again', v1: '.1.2 ~point say:1.6 .1 again' }, 1: { things: ['pizza@og2:142,115,139+3.4', 'steam@og2:150,108,140+3.6'], m: 'phone say:1.6 .0.6 idle/- ~thumbs .1.4 drink/pizza .2 idle/pizza', v1: '.1.6 anger cross .4', v2: '.2 anger ~yell .1 cross' } }
  },
  lunch_business: {
    extras: { rep: 'salesman@eg:476,130> show/folder talks' }, things: ['sushi@eg:430,120,143'], view: { x: 476 }, rep: 'say:2 ~point say:2 money .1.6 show/folder .2 again',
    after: { 0: { things: ['sushi@eg:430,120,143-2.4'], m: '<52,16 l reach .0.8 drink/plate heart .1.6 idle/plate .1 ~shrug drink/plate .2', rep: '.1 <14 r show/folder say:3 .1 ~thumbs' }, 1: { m: '~cross .1.8 >20 hide', rep: '.1 ? .1.4 sad idle/folder' } }
  },
  lunch_doener: {
    view: { x: 566, z: 1.8 }, things: ['foodtruck@eg:612,150,120', 'steam@eg:630,112,121'],
    extras: { q4: 'student@eg:596,152>', q5: 'brandt@eg:578,150>' }, q4: '.1 >4 .2 home .1 again', q5: '.2 ~shrug .3 again', m: 'r heart .2 .1.4 look .2 again',
    after: { 0: { m: '<4 l off:512,130 .1.4 back home idle/bread .0.6 drink/bread sad .1.4 r .2' }, 1: { m: '@562,152 r ... .1.2 zzz .1.4 drink/doener .0.6 idle/doener .0.3 drink/doener heart .0.6 idle/doener sweat', q4: '.1.6 off:700,156', q5: '.2.4 >22 .3' } }
  },
  lunch_sleep: {
    things: ['empty@eg:246,126,141', 'empty@eg:258,126,141'], m: `${SECOND} zzz .1.4 sleep .1.6 idle .0.8 again`,
    after: {
      0: { line: null, extras: { me: 'mueller@ug:640,134> ground sleep' }, m: 'hide', me: 'zzz:5 .5 idle ! .1 scratch .1.4 stand r sweat', shots: ['ug:640,112,2.2+0.6'] },
      1: { m: 'stand *40 home drink/mug .0.8 idle/- .0.3 drink/mug .0.8 shiver sweat:3 .4' }
    }
  },
  lunch_foodtruck: {
    view: { x: 764, z: 1.5 }, things: [thing('foodtruck', 'eg', FOOD_TRUCK.x, FOOD_TRUCK.y, { depth: 137 }), 'steam@eg:650,98,138'], extras: { q1: 'tobias@eg:736,153<', q2: 'plomp@eg:756,155<' }, q1: '.1 <4 .3 home .2 again', q2: '.2 ~point .2 again',
    after: {
      0: { line: null, m: 'off:560,140', extras: { me: 'mueller@og2:700,126<' }, me: '<14 idle/chocolate .0.6 drink/chocolate .1.6 sad idle/chocolate .1.4 drink/chocolate', shots: ['og2:690,112,2.1+1.6'] },
      1: { m: '@774,154 l ... .1.4 zzz .1.6 drink/burger .1.6 idle/burger .1 ?', people: { wichtig: 'eg:820,152< cross' }, wichtig: '.4.4 ~point say:2 anger' },
      2: { things: ['hotdogs@eg:826,152,130'], view: { x: 800, z: 1.9 }, m: '@818,154 r .0.6 drink/hotdog .1.6 ! shiver sweat .1.2 off:560,144' }
    }
  },
  lunch_ceo_table: {
    things: ['soup@eg:244,126,141', 'sushi@eg:256,126,141'], extras: { s1: 'clerk1@eg:160,139> sit', s2: 'meyer@eg:202,139> sit' }, view: { x: 222, z: 2 }, silent: true,
    m: 'idle/tray sweat .2 scratch .1.4 idle/tray .2 again', wichtig: 'wave .1.4 idle say:2 .2 again', s1: '! .6', s2: '.0.6 ... .5',
    after: {
      0: { wichtig: '.1.2 ! shiver .1 cross anger ~yell .1.6 ~point', m: 'say:1.4 ~show .1 ! <0 >8 l sweat' },
      1: { m: 'phone/phone ! say:1.2 .0.2 off:380,140', wichtig: '.2 r ? cross anger' },
      2: { m: `${SECOND} sweat .1.4 cheer .0.8 idle say:1 .1.6 sweat cheer .0.8 idle .2 again`, wichtig: '@226,139 r say:2 ~show .1 note say:2 ~thumbs .2 again' }
    }
  },
  lunch_microwave_war: {
    things: ['fish@og2:174,101,125', 'steam@og2:182,92,126'], view: { x: 208, z: 1.9 }, m: 'r shiver .1.4 cross anger .2 again',
    after: { 0: { m: 'sweat .0.4 off:300,132 .1.4 back *40 home drink/doener heart .2' }, 1: { things: [], m: 'l reach .0.8 idle ~shrug note', '+salesman': '.1.4 ? anger ~yell .1.4 ~shrug', '+clerk1': '.2 ~cheer', '+hrclerk': '.2.4 ~cheer .0.4 heart' }, 2: { m: 'r ~yell:2 anger say:2 ~yell', '+salesman': '.1.4 ~yell say:2 .1 cross again', '+clerk1': '.2 ~point say:1.6 .2 again', '+hrclerk': '.1 ! .3 ~yell .2 again' } }
  },
  lunch_jogging: {
    silent: true, extras: { j1: 'hipster@og2:530,136>', j2: 'clerk2@og2:508,138>' }, things: ['shoes@og2:512,144,145'], j1: 'say:2 ~point ~cheer .2 again', j2: 'cheer .0.4 idle .0.4 cheer .0.4 idle .2 again', m: 'l .1 ... .3 ~shrug .3 again',
    after: {
      0: { line: null, extras: { r1: 'hipster@eg:600,152> *54', r2: 'clerk2@eg:580,158> *54', me: 'mueller@eg:560,154> *50' }, m: 'off:470,132', j1: 'off:470,134', j2: 'off:470,136', r1: '.1.4 @700,152 r ~cheer .1 l', r2: '.1.4 @680,158 ~thumbs .0.8 l', me: '.1.6 @640,154 sweat shiver .1.4 *22 @660,155 ground sweat:4 sleep', shots: ['eg:650,112,1.7+1.6'] },
      1: { m: '@786,126 r drink/chocolate .1.6 note idle/chocolate .1.6 again', j1: 'off:470,134', j2: 'off:470,136', view: { x: 786 }, shots: ['eg:640,112,1.6+5-4'], extras: { r1: 'hipster@eg:560,152> *40', r2: 'clerk2@eg:546,158> *40' }, r1: '.4 @720,152 sweat', r2: '.4.4 @700,158 shiver sweat' },
      2: { m: 'sad ~point:1 .0.6 *18 @490,132 hide', j1: '.0.8 sad .1 r .0.6 ~cross', j2: '.1.2 ~shrug .1 cross' }
    }
  },
  lunch_no_money: {
    things: ['plate@eg:84,114,135'], extras: { q1: 'clerk1@eg:100,140< cross', q2: 'jansen@eg:118,142<' }, view: { x: 88, z: 2.2 }, silent: true,
    m: 'scratch ! .1.2 look sweat .1.6 r .0.6 l again', q1: 'anger .3 say:1.4 .2 again', q2: '.1 ~cross .2 ... .2 again', kevin: '.2 ? .4 again',
    after: { 0: { things: [], m: 'idle/plate sad .0.8 *18 @150,140 .0.6 @180,141 hide', q1: '~point say:2 .1 again', q2: '.0.6 ~yell say:2 .1 again', kevin: '.1 r ...' }, 1: { things: ['plate@eg:84,114,135+6'], m: 'off:330,134 .1 back *62 @112,150 l sweat shiver', q1: '.2 <24 l .3', q2: '.2.4 <22 l' }, 2: { kevin: '.0.8 r ~thumbs:1.2 show/money .1.4 idle/- money ~cheer', m: 'l ~shrug say:1.2 .1 ~thumbs sweat' } }
  },
  lunch_boring_cake: {
    extras: { sabine: 'jansen@og2:126,137>', g1: 'clerk1@og2:196,136<', g2: 'meyer@og2:216,138<' }, things: ['cake@og2:143,115,139'], silent: true,
    sabine: 'cheer .0.8 idle say:2 ~show .2 heart .2 again', m: '... .3 scratch .1 idle .3 again', g1: '.1 l .2 r .0.6 l ... .3 again', g2: '.2 sweat .4 again',
    after: { 0: { m: 'drink/cake .1 sweat .0.6 idle/cake ~thumbs:1 .1 drink/cake shiver .1.6', sabine: '.1.8 cheer heart:3 .1.6 idle say:2' }, 1: { m: 'say:0.8 off:300,130', sabine: '.1 ? .0.8 sad idle .1 ~shrug' }, 2: { m: '~cross say:1', sabine: '.1 sad:5 scratch .4', g1: '.1.4 anger cross', g2: '.1.6 anger ~point' } }
  },
  lunch_server_fire: {
    things: [thing('alarm', 'eg', 208, 62, { depth: 1 }), thing('glow', 'eg', 0, 18, { w: 300, h: 172, col: '255,60,40', a: 0.13, depth: 900 })], m: 'drink/bread .1 ! idle/bread .0.8 look/phone .1.4 idle/bread .0.8 again',
    after: {
      0: { line: null, m: 'off:380,140', extras: { me: 'mueller@ug:548,130> idle/bread *70' }, things: [thing('alarm', 'ug', 610, 62, { depth: 1, lasts: 5 }), thing('glow', 'ug', 527, 18, { w: 230, h: 172, col: '255,60,40', a: 0.16, depth: 900, lasts: 5 }), thing('steam', 'ug', 735, 110, { depth: 126, lasts: 5 }), thing('kickedin', 'ug', KICKED.x, KICKED.y, { depth: 135 }), thing('windowopen', 'ug', CELLAR_WINDOW.x, 60, { depth: 1, late: 4.2 })], me: '.1.4 @716,130 r ~kick reach .1.4 idle/bread sweat .1 l drink/bread note', shots: ['ug:630,112,1.7+1.2'], people: { wichtig: 'ug:660,134>' }, wichtig: '.4.4 ~thumbs' },
      1: { things: [thing('glow', 'eg', 0, 18, { w: 300, h: 172, col: '8,10,24', a: 0.6, steady: true, depth: 900, late: 2.4 })], m: 'drink/bread .1.6 idle/bread .1 ! .1.4 drink/bread' },
      2: { m: 'phone/phone say:2 ~point .1 idle/bread sweat ~shrug', line: { floor: 'ug', x: 640, y: 132 }, people: { kevin: 'ug:590,132> *60' }, things: ['zap@ug:664,108,123+2.6'], kevin: '@638,132 r ! .0.4 push .1 shiver sweat:3 .1 scratch' }
    }
  },
  lunch_merger_rumor: {
    extras: { p1: 'clerk1@eg:216,142<', p2: 'meyer@eg:236,140< scratch', p3: 'jansen@eg:140,143>' }, view: { x: 184, z: 2 }, silent: true,
    p1: 'shiver sweat .2 idle say:1.6 .1 again', p2: 'sweat .2 ~shrug .2 again', p3: 'say:2 ~yell .2 scratch .1.6 again', m: '.1 r .1.4 l ... .2 again', wichtig: 'cross .3 ~shrug .2 again',
    after: {
      0: { wichtig: '*30 <32 r sweat shiver .1.4 idle ~shrug say:1.4', m: '.0.6 @150,140 l ~point say:1.6 .0.8 idea ~thumbs' },
      1: { m: 'r ~yell say:2 ~show say:2 note .1 again', p1: 'sad shiver .3 again', p2: '.1 sad:3 scratch .3 again', p3: 'sad .1 off:340,140', wichtig: '.2 anger ~yell say:2 .1 again' },
      2: { m: 'r cross say:2 ~thumbs .2', p1: '.2 idle ... .1 ~thumbs', p2: '.2.4 idle heart', p3: '.2.6 idle note' }
    }
  },
  lunch_schnitzel_gate: {
    things: ['plate@eg:60,114,135'], silent: true, m: 'l reach .1 idle anger .1.6 again', markus: 'r reach .1.4 cross anger .2 again',
    after: {
      0: { things: ['fruit@eg:88,114,135'], m: 'sad .0.6 r >8 idle/plate .1 drink/plate .1.4 anger', markus: 'idle/plate ~cheer say:1.4 note .1 drink/plate' },
      1: { things: ['plate@eg:60,114,135-3'], people: { koch: 'eg:68,118>' }, koch: '~yell say:2 .0.6 push .0.8 idle', m: 'cross say:1.2 .3 idle/plate ~thumbs drink/plate', markus: 'cross anger .3.4 idle/plate sad' },
      2: { things: ['plate@eg:60,114,135-3.6', 'steam@eg:66,112,136-2'], m: 'shiver .0.6 push .0.8 idle .1.4 drink/plate note', markus: '.0.8 ! *44 <24 r ~yell anger say:1.6' }
    }
  },
  lunch_leftovers: {
    view: { x: 250, z: 1.8 }, silent: true, extras: { z1: 'clerk2@og3:130,138> *58', z2: 'plomp@og3:112,142> *52', z3: 'wuttke@og3:92,136> *48', sec: 'brandt@og3:330,132<' }, things: ['canapes@og3:296,117,134', 'muffin@og3:312,117,134'],
    sec: 'wave .1.6 idle say:2 .1.4 again', m: '! r .1.6 ~point .2 again', z1: '.0.6 @284,138 reach', z2: '.1 @266,142 reach', z3: '.1.6 @246,140 ! reach',
    after: {
      0: { view: { x: 270, z: 2 }, m: '*60 @276,146 r push .0.8 kick .0.6 push .0.6 idle/plate ~cheer:1 drink/plate heart', z1: '.1.8 ! *40 <0 >40 l anger', z2: '.2 push .1 idle anger', z3: '.1 push .1.4 cross sad', things: ['canapes@og3:296,117,134-3'] },
      1: { view: { x: 270, z: 2 }, things: ['empty@og3:298,117,134+1.4'], z1: 'off:420,138', z2: 'off:420,142', z3: 'off:420,140', sec: 'off:440,132', m: '.1.4 *16 @284,138 r look .1 sad ~shrug .1 drink/bread' },
      2: { line: null, m: 'off:60,140', extras: { me: 'mueller@og2:150,128<' }, me: '.1 *30 @124,126 l reach .1 idle/mug note .1 drink/mug heart', shots: ['og2:120,110,2.1+1.2'] }
    }
  },
  lunch_rooftop: {
    things: [thing('wind', 'roof', 90, 130, { w: 160 })], m: 'shiver .1.4 idle r .2 look .2 again',
    after: { 0: { m: '<6 r ground .0.6 cross .1 note .3 zzz .3' }, 1: { things: [thing('wind', 'roof', 90, 130, { w: 160 }), thing('glider', 'roof', 178, 98, { late: 2.6, depth: 700 }), thing('glider', 'roof', 178, 98, { late: 6, depth: 700 })], m: '>14 r tinker/paper .1 show/plane .0.4 cheer/- .0.8 tinker/paper .1.4 show/plane .0.4 cheer/- note' }, 2: { things: [], m: 'drink/can .1.4 idle/can .0.6 drink/can .1 cheer/can shiver .1.6 again' } }
  },
  lunch_tupper_gamble: {
    things: ['tuppers@og2:56,101,125', 'tupper@og2:88,101,125'], m: '.1 look .1.4 scratch .1.4 idle .1.4 again',
    after: {
      0: { m: `idle/bread ${EATS}`, '+clerk1': '.0.6 ~shrug say:1.6' },
      1: { things: ['tupper@og2:88,101,125'], m: 'r reach .0.8 drink/plate .0.6 heart cheer/plate .1.2 drink/plate', '+clerk1': '.1 ~cheer', '+hrclerk': '.1.4 sad' },
      2: { things: ['mould@og2:56,101,125', 'steam@og2:62,94,126'], m: 'r reach .0.6 ! shiver .1 sweat off:282,132', '+clerk1': '.0.8 ! *40 >22 l ~point', '+hrclerk': '.1 ! shiver' }
    }
  },
  lunch_fancy_restaurant: {
    after: {
      0: { m: 'show/card .1.4 ~thumbs:1 note', '+clerk1': '.1 ! .0.6 knees cheer .1 heart', '+clerk2': '.1.2 ! .0.6 knees cheer .1 heart', '+hrclerk': '.1.4 ! ~cheer .0.8 heart' },
      1: { m: '~shrug say:1 off:640,140 .1.6 back *44 home drink/doener heart .1.6 idle/doener', '+clerk1': '.0.6 ... cross', '+clerk2': '.1 ~shrug' },
      2: { m: 'idle/glass sad .1 drink/glass .1 idle/glass ... .2 again', '+clerk1': 'drink/plate .1 heart idle/plate .1 again', '+clerk2': 'drink/plate .1.4 idle/plate note .1 again', '+hrclerk': 'drink/wine .1 idle/wine ~point say:1.6 .1 again' }
    }
  },
  lunch_sleep_car: {
    m: 'l .0.8 r .0.6 l ... .1.6 again', view: { x: 804, z: 2 },
    after: {
      0: { things: [thing('incar', 'eg', 765, 148, { depth: 149, lasts: 5.4 })], m: 'hide zzz .5.6 back ! idle .0.4 look/phone sweat shiver .0.8 off:560,140' },
      1: { things: [thing('steam', 'eg', 764, 146, { dir: -1, much: 0.3 }), thing('glow', 'eg', 834, 128, { w: 22, h: 5, col: '255,240,170', a: 0.4, steady: true, depth: 700 }), thing('incar', 'eg', 765, 148, { depth: 149, pose: 'lean' })], m: 'hide' },
      2: { things: [thing('incar', 'eg', 765, 148, { depth: 149, lasts: 3.4 })], m: 'hide .3.6 back idle .0.4 scratch .0.8 look/phone ~thumbs .1 *32 idle/- @600,140' }
    }
  },
  lunch_gym: {
    view: { x: 570, z: 2 }, silent: true, extras: { coach: 'hipster@og1:632,144<', g1: 'plomp@og1:520,150> cheer', g2: 'clerk2@og1:500,146>' }, things: ['yogamat@og1:508,150,100', 'dumbbell@og1:608,147,148'],
    coach: 'yell say:2 ~point .1 again', g1: 'cheer .0.5 idle .0.5 sweat cheer .0.5 idle .0.6 again', g2: '.0.4 cheer .0.5 idle .0.6 again', m: '.1 ! .2 cross .3 again', hrclerk: 'cheer .0.6 idle .1 ~thumbs .2 again',
    after: {
      0: { things: ['yogamat@og1:508,150,100', thing('heater', 'og1', 660, 120, { depth: 121 }), thing('glow', 'og1', 480, 18, { w: 190, h: 172, col: '255,120,50', a: 0.16, depth: 900, late: 1.4 })], m: '.0.2 @648,128 r tinker/driver .1.2 idle/- l note', coach: '.2 sweat scratch .1.4 ground sleep', g1: '.1.6 sweat ground sleep', g2: '.2 sweat off:470,146', hrclerk: '.1.6 sweat shiver' },
      1: { m: '@534,147 r crawl push .0.5 reach .0.5 push .0.5 sweat reach .0.5 push .0.5 idle .1 stand shiver sweat', coach: 'yell say:3 .0.6 ~thumbs', people: { wichtig: 'og1:478,134>' }, wichtig: '.3 ~thumbs' },
      2: { m: 'drink/donut note .1.4 idle/donut .1 again', hrclerk: 'r cross anger:4 .4', g1: 'sweat cheer .0.5 idle .0.5 again' }
    }
  },
  lunch_supermarket: {
    view: { x: 586, z: 1.9 }, silent: true, extras: { o1: 'erna@eg:566,134>', o2: 'oma@eg:588,136>', o3: 'petzold@eg:610,134>', till: 'plomp@eg:652,130<' }, things: [thing('boxes', 'eg', 660, 150, { n: 4, high: 2 })],
    o1: '.1 look/card .1.6 idle/- .2 again', o2: '.2 scratch .1.4 idle .2 again', o3: 'say:2 look/card .2 idle/- .1 again', till: '... .3 ~shrug .2 again', m: 'r zzz .2 look/phone .1.4 idle/- again',
    after: {
      0: { m: '~yell:1.4 cheer .0.6 idle/bread *44 @632,144 r ~show/bread .0.8', o1: '.0.6 ! *40 <0,-10 r .3 cross', o2: '.0.8 ! *40 >0,16 .3 ~shrug ... .1 ~cross', o3: '.0.6 ! *40 >0,-10 .4' },
      1: { m: 'l push .0.6 idle/- anger off:500,132', o2: '.1 l ? .1.4 r' },
      2: { m: 'idle/bread ... .1.4 look/phone anger .1.4 idle/bread .1 again', o1: 'show/card .1 look .1.6 scratch .1 again', o3: 'look/card .0.8 reach .0.6 look/card .0.8 again', till: '.1 zzz .3 again' }
    }
  },
  lunch_canteen_crash: {
    things: ['monitor@eg:102,114,135', thing('zap', 'eg', 104, 102, { depth: 136 })], m: 'idle/tray r .1.6 scratch .1.2 idle/tray .1 again', koch: 'say:2 ~shrug .1 again', people: { koch: 'eg:84,118>' },
    after: {
      0: { things: ['monitor@eg:102,114,135'], m: 'r ... .2 zzz .2 again', '+clerk1': 'anger ~point say:2 .1 again', '+hrclerk': '.1 anger ~yell .1.6 again', koch: '... .2 ~shrug .2 again' },
      1: { things: ['monitor@eg:102,114,135', 'tray@eg:66,114,135'], m: 'anger .0.4 off:330,134 .1.4 back *36 @150,146 l drink/bread .1.6', koch: '.1 ? sad' },
      2: { things: ['monitor@eg:102,114,135', 'plate@eg:66,114,135+4.6'], m: '@92,139 tinker/driver .1.6 type .2 idle/- ~thumbs sweat', koch: '.3.6 cheer heart ~show', '+clerk1': '.4 ~cheer', '+hrclerk': '.2 ... .2 note' }
    }
  },
  lunch_microwave_queue: {
    silent: true, extras: { q1: 'clerk1@og2:198,128<', q2: 'meyer@og2:218,130< cross' }, things: ['chicken@og2:178,101,125', 'steam@og2:186,92,126'], markus: 'cross note .3 look/phone .2 again', m: 'idle/plate ... .2 l anger .2 again', q1: '.2 ~shrug .3 again', q2: 'zzz .5 again',
    after: { 0: { m: 'look/phone zzz .2 idle/- cross .1.4 drink/plate ! shiver sweat .2' }, 1: { m: 'r show/donut say:1 .0.6 idle/- .0.6 l .1 drink/plate heart .1.6', q1: '.1 reach .0.4 drink/donut *20 >16 l heart' }, 2: { m: 'anger drink/plate .0.6 idle/plate .0.4 drink/plate .0.6 sweat shiver .1.4 kick .1 cross' } }
  },
  lunch_smalltalk_hell: {
    silent: true, extras: { sabine: 'jansen@og2:132,137>' }, things: ['plate@og2:146,115,139'], sabine: 'say:3 ~show say:3 heart ~point .0.5 again', m: 'drink/plate .1 idle/plate ... .2 again',
    after: { 0: { m: '+headphones drink/plate .1.2 idle/plate note .1 ~thumbs .1.4 again', sabine: 'say:4 ~show say:4 again' }, 1: { things: ['plate@og2:146,115,139'], m: 'shiver sweat say:0.8 off:284,130', sabine: '.1 ? .1 sad' }, 2: { m: '.1 ~thumbs:1 .1.4 zzz .1.6 ~thumbs:1 ... .2 again', sabine: 'say:3 ~cheer heart say:3 ~show again' } }
  },
  lunch_slow_delivery: {
    m: 'l look/phone .2 idle/- r ... .1.6 again', line: { floor: 'eg', x: 640, y: 150 }, extras: { rider: 'courier@eg:622,152> idle/pizza *44' }, rider: '@664,152 ? l @620,154 r scratch .0.8 idle/pizza again',
    after: {
      0: { m: 'l yell .1 idle anger .1.4 look/phone .1 cross .2 again', rider: '@664,152 ? .1 l @624,152 ~thumbs .0.6 wave/- .2' },
      1: { m: 'look/phone .0.6 ~cross:1 @760,130 idle/chocolate .0.6 drink/chocolate anger .1.6 idle/chocolate', rider: '.1 look/phone ? sad .1 off:980,152', line: { floor: 'eg', x: 640, y: 150 } },
      2: { line: null, m: 'off:540,132', extras: { me: 'mueller@eg:560,154> *44' }, me: '.1.6 @650,156 l ? .0.8 r @740,156 ! .0.4 idle/pizza sweat shiver', rider: '@770,152 l scratch .3 idle/pizza say:1 idle/- ~shrug', shots: ['eg:700,112,1.7+1.4'] }
    }
  },
  lunch_boss_table: {
    things: ['sushi@eg:242,126,141'], extras: { s1: 'clerk1@eg:160,139> sit', s2: 'meyer@eg:202,139< sit' }, m: 'idle/tray .1.4 r .0.8 l sweat .2 again', wichtig: 'wave .1.6 idle say:2 .2 again', s1: 'say:2 .2 again', s2: '.2 say:2 .1 again', silent: true,
    after: {
      0: { line: null, m: 'r off:400,140', wichtig: '.1 ? cross anger', extras: { me: 'mueller@ug:636,134> ground drink/plate' }, me: '.2 idle/plate .1.4 drink/plate .1.4 ... again', shots: ['ug:640,112,2.1+3'] },
      1: { m: `${SECOND} idle .1 sweat .3 ~thumbs:1 .2 again`, wichtig: '@226,139 r say:2 ~point .0.4 say:2 ~cheer note .1 again' },
      2: { m: 'drink/plate .0.5 idle/plate .0.3 drink/plate .0.5 idle/- sweat say:0.8 off:400,140', things: ['sushi@eg:242,126,141', 'empty@eg:258,126,141+2'], wichtig: '.2.6 ? .1 ~shrug look' }
    }
  },
  lunch_mandatory_walk: {
    silent: true, things: ['plate@eg:186,126,141'], torben: 'reach .0.8 cheer .0.6 idle say:2 ~point .1 again', m: 'drink/bread .0.6 idle/bread ! .1.4 again',
    after: {
      0: { line: null, m: 'off:400,140', torben: 'cheer .0.4 off:400,138', extras: { t: 'torben@eg:590,150> *40 cheer', w1: 'clerk1@eg:572,154> *40', me: 'mueller@eg:552,152> *38' }, t: '.2 idle @760,150 ~cheer l', w1: '.2 @740,154 sweat', me: '.2 @716,152 sweat shiver .1 ~kick', shots: ['eg:660,112,1.6+1.6'] },
      1: { line: null, m: 'off:400,140', torben: 'off:400,138', extras: { t: 'torben@eg:640,148> *36', me: 'mueller@eg:610,152> *34' }, t: '.1.6 @800,148 hide', me: '.1.6 @660,152 l .0.6 r .0.4 *50 @620,158 l *30 @590,158 ground drink/doener heart note', shots: ['eg:640,112,1.7+1.4'] },
      2: { m: 'kick .0.6 ~yell anger say:1.6 off:400,140', torben: '! <12 r .1.4 cross anger .0.6 look/phone .2' }
    }
  },
  lunch_throat_singing: {
    view: { x: 196, z: 1.8, y: 120 }, silent: true, extras: { s1: 'petzold@eg:120,152> ground', s2: 'wuttke@eg:140,155> ground', s3: 'aluhut@eg:160,152> ground', s4: 'panik@eg:180,155> ground', c1: 'clerk1@eg:282,142< cross' },
    things: [thing('wind', 'eg', 110, 140, { w: 90, dir: 1 })], s1: 'say:4 note again', s2: '.0.4 say:4 .0.2 again', s3: '.0.8 say:4 again', s4: 'say:3 note .0.3 again', c1: '! .4 ... .4 again', m: 'l ! .1.4 r .0.8 l again',
    after: {
      0: { m: '<14,8 l ground cross say:4 note say:4 heart again', c1: '.1.4 ! .2 ?' },
      1: { m: 'r off:400,150', line: null, extras: { me: 'mueller@eg:640,150>' }, me: 'idle/bread .2.4 shiver .1 idle/bread drink/bread ... .1.6 again', shots: ['eg:650,112,2+2'] },
      2: { m: '+headphones .0.4 drink/plate note .1.4 idle/plate .1 again', s1: 'say:3 ~cheer say:2 ~point again', s2: '~cheer say:3 again', s3: 'say:2 ~yell say:2 again', s4: '~show say:3 again' }
    }
  },
  lunch_chili_war: {
    things: ['pot@eg:60,114,135', 'steam@eg:65,104,136'], silent: true, markus: 'r say:2 anger ~cross .2 again', m: 'l .1.4 reach .0.8 idle .1.4 again',
    after: {
      0: { m: '*40 <12 push .0.5 reach .0.6 idle/plate r drink/plate heart .1.6 again', markus: '*40 <22 r .0.6 anger:4 cross .4' },
      1: { m: '~show say:1.2 .0.4 r >10 drink/bread heart .1.6 idle/bread .1 again', markus: '.1 ? ! scratch .1.4 drink/plate' },
      2: { things: ['pot@eg:60,114,135', 'steam@eg:58,110,136+0.8-1.6'], m: 'cheer .0.6 push .0.8 idle .1 drink/plate note', markus: '.0.8 ! *44 <26 r shiver .0.8 anger cross' }
    }
  },
  lunch_fish_microwave: {
    things: ['fish@og2:176,101,125', 'steam@og2:184,92,126', 'steam@og2:170,96,126'], m: 'shiver sweat .1.4 cross anger .2 again', kevin: 'r look heart .2 ~show .2 again', silent: true,
    after: {
      0: { things: ['fish@og2:176,101,125'], m: 'r reach .0.8 idle l ~point say:2 .0.6 drink/plate sad', kevin: '.1 ! .1.4 sad idle' },
      1: { m: 'shiver .0.8 off:300,130', kevin: '.1 ? ~shrug', line: null },
      2: { things: ['cloud@og2:176,104,700+0.8'], m: '<0 push/extinguisher .2 idle/extinguisher note', kevin: '.0.8 ! shiver off:310,134' }
    }
  },
  lunch_tupperware: {
    things: ['mould@og2:58,101,125'], m: 'look ! .1 l r shiver .1.4 idle .1 again',
    after: {
      0: { things: ['mould@og2:58,101,125-2.4', 'taped@og2:58,101,125+2.4'], m: 'r idle/tape .0.4 wash/- .0.8 tinker/tape .1.2 idle/- sweat ~thumbs' },
      1: { things: ['mould@og2:58,101,125', 'steam@og2:62,94,126', 'steam@og2:70,96,126', thing('glow', 'og2', 20, 60, { w: 90, h: 70, col: '110,190,90', a: 0.25, depth: 900, late: 0.8 })], m: 'r reach .0.6 ! shiver .1 sweat *44 @240,128 r sad huddle', view: { x: 150, z: 1.9 } },
      2: { things: ['mould@og2:58,101,125-3'], m: 'phone say:1.4 idle ~point .2 ~thumbs' }
    }
  },
  lunch_kicker_bros: {
    silent: true, extras: { bro: 'salesman@og1:298,141<' }, things: ['kicker@og1:258,142,143'], view: { x: 262 }, m: 'r ... .2 cross .2 again', markus: 'r ~point say:2 note .2 again', bro: 'push .0.4 idle .0.3 push .0.4 ~cheer .1 again',
    after: {
      0: { m: 'r reach .0.6 show/ball .0.8 idle/- .0.3 *22 l @180,146 drink/bread .2', markus: '.1.4 ! ? .1.4 ~shrug', bro: '.1.2 ! ? scratch' },
      1: { m: 'drink/can .1 idle/- r push .0.2 idle .0.1 push .0.2 idle .0.1 push .0.2 idle .0.1 push .0.2 cheer .0.8 note ~thumbs', bro: 'push .0.4 ! push .0.6 sweat .1 sad idle', markus: '.1.4 ! .1.4 sad idle' },
      2: { m: 'r push .0.6 ~shrug .0.6 push .0.6 ~shrug .0.8 zzz', bro: '.0.6 cheer .0.8 idle ... .1 ~shrug l', markus: '.1.4 ~point .1 ... cross' }
    }
  },
  lunch_mettigel: {
    things: ['igel@og2:143,115,139', 'steam@og2:150,104,140'], elster: 'r ~show say:2 heart .2 again', m: '... .2 sweat .1.4 scratch .1 idle again',
    after: {
      0: { m: '~cross:1 .0.6 idle/chocolate drink/chocolate note .1.4 idle/chocolate', elster: '.1.2 ? sad' },
      1: { things: ['igel@og2:143,115,139'], m: 'drink/plate heart .1.2 idle/plate .0.6 ! shiver sweat .0.6 off:282,130', elster: 'heart cheer .1.6 idle .1.4 ?' },
      2: { things: ['bin@og2:188,128,129'], m: 'idle/box .0.4 @184,128 r push .0.6 idle/- ! l sweat', elster: '.1.6 ! sad:5 scratch .4', view: { x: 160 } }
    }
  },
  lunch_nap_attack: {
    m: 'ground sleep zzz .2 ! idle .1 cross anger .1.6 again', chantal: 'yell/phone say:3 ~show/phone say:2 .0.4 again', things: [thing('glow', 'og1', 0, 18, { w: 326, h: 172, col: '255,255,235', a: 0.22, steady: true, depth: 900 })], silent: true,
    after: {
      0: { m: 'stand ~yell:2 anger say:2 .0.6 cross', chantal: '.0.8 ! idle/- .0.2 l off:30,140' },
      1: { things: [thing('glow', 'og1', 0, 18, { w: 326, h: 172, col: '255,255,235', a: 0.22, steady: true, depth: 900, lasts: 1 }), thing('glow', 'og1', 0, 18, { w: 326, h: 172, col: '8,10,24', a: 0.5, steady: true, depth: 900, late: 1 })], m: 'show/ball .0.6 cheer/- .0.6 note ground sleep zzz:5', chantal: '.1.2 ! shiver .0.6 off:30,140' },
      2: { m: 'idle/tape .0.6 wash/- .0.6 +shades ground sleep zzz:5', chantal: '.1.4 selfie .1 note .1 selfie .1 heart' }
    }
  },
  lunch_teambuilding_pizza: {
    things: ['pizza@og1:562,126,141', 'pizza@og1:584,126,141', 'kpi@og1:562,79,2'], extras: { e1: 'clerk1@og1:611,139< sit', e2: 'plomp@og1:636,143<' }, silent: true, wichtig: 'r ~point say:2 ~show say:2 .1 again', m: 'drink/pizza .1 idle/pizza ! .1.6 ... .1 again', e1: 'drink/pizza .1.4 idle/pizza .1 zzz .1 again', e2: 'idle/pizza .2 sad .2 drink/pizza .1.4 again',
    after: {
      0: { m: 'l drink/pizza ~point say:2 ~yell anger say:2 .0.6 again', e1: '... .1.4 cross .3', e2: '.1 ... ~shrug .3', wichtig: '.3 ~thumbs note' },
      1: { m: 'look/manual .3 ~point:1 .2 again', wichtig: '? .1 ~thumbs .1 r ~point say:2' },
      2: { line: null, m: 'reach .0.5 idle/pizza note off:470,140', wichtig: '.1.2 ? anger', extras: { me: 'mueller@ug:640,134> ground drink/pizza' }, me: 'heart .1.6 idle/pizza .1 drink/pizza .1.4 again', shots: ['ug:640,112,2.1+2.4'] }
    }
  },
  lunch_fridge_thief: {
    things: ['pudding@og2:58,101,125'], m: 'r look .1 l r ... .1.6 again',
    after: {
      0: { things: ['pudding@og2:58,101,125', 'postit@og2:59,99,126+2'], m: 'write/paper .1.4 reach/- .0.6 idle note ~thumbs', extras: { th: 'student@og2:150,130< *34' }, th: '.2 @92,128 reach .0.6 ! shiver *60 @170,130' },
      1: { m: '@86,138 l knees look .2 ... .2 zzz .2 ~shrug .1 again' },
      2: { m: 'r tinker/ties .1.6 idle/- .0.4 ~thumbs note .1 drink/plate heart', things: ['taped@og2:57,101,125+1.6'] }
    }
  },
  lunch_server_zen: {
    m: 'idle/plate r .1 ... .2 again',
    after: { 0: { m: 'idle/- ground cross .5 ... .4' }, 1: { m: 'r tinker/cable .1.4 drink/bread .0.8 tinker/cable .1.4 heart .0.6 again' }, 2: { m: 'ground drink/donut heart .1.4 idle/donut note .2 again' } }
  },
  lunch_cheap_ceo: {
    things: ['burgerbox@eg:62,114,135', 'burger@eg:80,114,135'], silent: true, kevin: 'r heart .1.4 look .2 again', markus: 'l anger .1 ~point .2 again', m: 'l .1 ... .1.4 r .0.8 again',
    after: {
      0: { things: ['burgerbox@eg:62,114,135'], m: '*30 >0,12 l ~show .1 ~thumbs:1 anger cross', kevin: '.1 *34 >12 reach .0.5 drink/burger heart .1.4', markus: '.2 sad cross' },
      1: { m: '>0,14 r drink/bread note .1.6 idle/bread .1 again', kevin: '.0.4 push .0.8 push .0.6 ~cross', markus: 'push .0.6 ~yell .0.6 push .0.6 anger', things: ['burgerbox@eg:62,114,135', 'burger@eg:80,114,135'] },
      2: { things: ['burgerbox@eg:62,114,135'], m: 'r reach .0.4 idle/burger ~cheer:1 drink/burger .1 ... idle/burger note', markus: 'reach .0.6 ! anger kick .0.8 cross', kevin: '.1.4 ~shrug' }
    }
  },
  lunch_sponsorenlauf: {
    view: { x: 218, z: 1.8, y: 118 }, things: ['buffet@eg:140,152,152', 'rollup@eg:194,144,145'], extras: { rep: 'salesman@eg:218,146> show/folder', g1: 'clerk1@eg:152,158>', g2: 'plomp@eg:130,150>' }, silent: true, rep: 'r say:2 ~thumbs money .1.4 show/folder .1 again', g1: 'drink/plate heart .1.4 idle/plate .1.4 again', g2: 'reach .1 idle/plate .2 drink/plate .1 again', m: 'l cross anger .3 again',
    after: {
      0: { m: 'idle/bread .0.4 <18 l drink/bread .1.4 idle/bread anger .2 again', rep: '.2 sweat *30 <60,-4 l look', g1: '.2 ?' },
      1: { m: '<18 l say:2 ~point ~show say:2 note .0.6 again', rep: 'r say:1.4 ~show .1 sweat scratch .1.6 shiver .1 again' },
      2: { m: 'selfie/phone .0.8 <12 phoneup/phone .0.8 chat/phone .1 ~thumbs', people: { elster: 'eg:282,143< *30' }, elster: '.3.4 @262,143 l ~point anger write/clipboard', rep: '.2 ? .1.6 ! sweat' },
      3: { m: '<40,6 l reach .0.6 drink/plate heart .1.4 idle/plate ! .1 sweat', rep: '.2.6 selfie/phone .1 note ~thumbs' }
    }
  },
  lunch_thermomix: {
    view: { x: 180 }, silent: true, things: ['thermomix@og2:196,101,125', 'steam@og2:202,90,126', 'strip@og2:150,101,125', thing('glow', 'og2', 148, 92, { w: 20, h: 12, col: '255,110,40', a: 0.4, depth: 126 })], extras: { c: 'meyer@og2:214,128<', g1: 'clerk1@og2:236,132<', g2: 'plomp@og2:130,130>' }, c: 'reach .1.4 idle say:2 heart .1 again', g1: 'heart .4 ~cheer .1 again', g2: '.1 ~point .3 again', m: 'l look ! .1.4 r .1.4 again',
    after: {
      0: { things: ['thermomix@og2:196,101,125', 'steam@og2:202,90,126', 'strip@og2:150,101,125'], m: 'idle/cable .0.4 l tinker/cable .1.4 write/tape .1 idle/- ~thumbs .0.6 drink/plate heart' },
      1: { things: ['thermomix@og2:196,101,125', 'strip@og2:150,101,125'], m: 'l reach .0.6 idle/cable r ~point say:2 .0.6 cross', c: '.1 ! .1.4 anger .1 push sad', g1: '.1.4 anger ~yell', g2: '.1.4 sad cross' },
      2: { things: ['thermomix@og2:196,101,125', 'zap@og2:156,98,126+3', 'cloud@og2:152,90,126+3.4'], m: 'r drink/plate heart .1.4 idle/plate .1.2 ! l sweat', c: 'cheer .1 idle .2 ! l', g1: 'drink/plate .1.4 idle/plate .2 ! anger' }
    }
  },
  lunch_gruppenfoto: {
    things: ['plate@og2:700,117,134'], chantal: 'r say:2 ~cheer ~point say:2 .0.8 again', m: 'idle/plate ... .2 drink/plate .1.4 again',
    after: {
      0: { line: { floor: 'eg', x: 640, y: 150, w: 100 }, m: 'l ~point say:1.4 drink/plate note', chantal: '.1.4 ~shrug off:560,134', people: { kevin: 'eg:640,156> cheer' }, extras: { ph: 'influencer@eg:682,154< selfie/phone' }, kevin: 'cheer .1 ~thumbs heart .1 cheer .1 again' },
      1: { m: '+headphones r type .1 ~thumbs:0.8 note drink/plate .1 type', chantal: 'wave .1 idle .0.6 wave .1 idle ~shrug .1 off:560,134' },
      2: { line: null, m: 'idle/- off:560,134', chantal: 'cheer .0.4 off:560,132', extras: { k: 'kevin@eg:660,158> cheer', ma: 'markus@eg:640,154>', me: 'mueller@eg:648,148>', ch: 'chantal@eg:716,158< phoneup/phone' }, k: 'cheer .1.6 ~thumbs .1 again', ma: '~thumbs .1 scratch .1 again', me: 'shiver .1.4 ~thumbs:1 shiver .1 again', ch: 'phoneup/phone .1 say:1.4 selfie/phone .1 again', shots: ['eg:676,118,1.9+1.4'] },
      3: { m: '~cross:1 drink/plate .1.4 idle/plate .1.2 again', chantal: '.0.8 ? sad ~shrug off:560,134' }
    }
  },
  lunch_nach_lauf: {
    view: { x: 200, z: 1.9 }, silent: true, extras: { j1: 'hipster@eg:236,146<', j2: 'clerk2@eg:258,148<' }, things: ['shoes@eg:214,149,150', 'shoes@eg:244,151,152'], m: '*12 <6 scratch sweat .1.4 home shiver .1 again', j1: 'wave .1.4 cheer .0.8 idle .1 again', j2: '.1 ~thumbs .2 wave .1 idle again',
    after: {
      0: { line: null, m: 'off:400,142', j1: 'off:420,146', j2: 'off:420,148', extras: { me: 'mueller@eg:570,154> *44', r1: 'hipster@eg:598,152> *46', r2: 'clerk2@eg:612,158> *46' }, r1: '.1.6 @730,152', r2: '.1.6 @746,158 ~cheer', me: '.1.6 *36 @640,154 sweat *46 @708,154 heart', shots: ['eg:660,112,1.7+1.4'] },
      1: { m: `~cross:1 say:1 ${FIRST} drink/plate .1.4 idle/plate note .1 again`, j1: '.1.6 sad ~shrug .1 ~thumbs' },
      2: { m: 'r ? say:1.6 .1.4 idea ~thumbs', j1: '.1.4 ~show say:2', j2: '.2 cheer', extras: { b1: 'meyer@eg:304,144< *30 hidden', b2: 'schulze@eg:318,146< *30 hidden' }, b1: '.2.6 back @232,146 wave .1 idle heart', b2: '.3 back @308,146 ~thumbs' }
    }
  },
  lunch_nach_sushi: {
    m: 'idle .1 ? ... .1.6 type .1.4 again',
    after: { 0: { m: 'type .2.4 ~thumbs .0.8 ... idle .1.6' }, 1: { m: '~cross .1 lean note .2.4 ... type' }, 2: { m: 'type .1 ~thumbs lean note', people: { elster: 'og1:664,132> sit phone' }, line: { floor: 'og1', x: 664 }, elster: 'say:2 anger ~point say:2 ~yell .0.6 again' } }
  },
  lunch_nach_vorstand: {
    things: ['soup@eg:186,126,141'], m: 'idle/tray l .1.4 r .1 ... again', silent: true, kevin: 'r wave .1.4 idle .2 again', chantal: 'l ~point heart .3 again', wichtig: 'cross .4 look/folder .3 again',
    after: {
      0: { m: 'idle/- @202,139 l sit drink/mug .1 idle/- say:2 cheer .0.8 idle .1 again', kevin: '@160,139 r sit say:2 ~cheer note .1 again', chantal: '@228,142 l say:2 ~show heart .1 again', wichtig: '.2 r .0.8 l cross' },
      1: { view: { x: 130, z: 2.1 }, m: 'idle/tray @126,142 r .0.8 idle/- ... .1 sweat .2 cross .2', wichtig: 'r say:3 ~show .0.6 say:3 ~point again', kevin: '.1.4 ? l sad', chantal: '.1.4 l ...' },
      2: { line: null, m: 'idle/tray .0.4 off:400,142', kevin: '.1 ? ~shrug', chantal: '.1.2 sad', extras: { me: 'mueller@og2:690,133> sit drink/plate' }, me: '.1.4 idle/plate ... .1.6 drink/plate .1.4 again', shots: ['og2:690,112,2.2+2.4'] }
    }
  }
});
