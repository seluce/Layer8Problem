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
    view: { x: 154, z: 1.9 }, people: { mueller: 'eg:150,142<' }, extras: { q1: 'clerk1@eg:118,140< point', q2: 'meyer@eg:100,142<', q3: 'clerk2@eg:132,144< cross' },
    things: ['plate@eg:60,114,135', 'plate@eg:88,114,135'],
    chantal: '^-4,0 r sit wave .1 say:1.6 idle .1.4 again', q1: '<6 .0.8 >4 say .1 again', q2: 'say:1.6 ~point >8 l .1.4 <4 .1 again', q3: '<10 .0.7 anger home .2 again',
    after: {
      0: { view: { x: 250, z: 2 }, m: `+headphones ${SECOND} chat/phone note:3 .5 ~thumbs` },
      1: { chantal: '.1 say:3 ~show say:3 heart again', m: `${FIRST} .2 drink/mug .1.6 idle/- ... .2 zzz .3 again` }
    }
  },
  lunch_desk: {
    things: ['bread@og2:700,117,134'], m: 'idle .1.4 sad .2 ~point .1.6 cross .3 again',
    after: { 0: { things: [], m: 'drink/bread .1.6 lean note .3 ! type sweat' }, 1: { things: [], m: 'type .1 drink/bread .0.9 type .1.4 drink/bread .0.9 again' } }
  },
  lunch_vegan: {
    view: { x: 224, z: 1.9, y: 108 }, people: { mueller: 'eg:219,144>' }, things: ['tofu@eg:176,126,141', 'tofu@eg:246,126,141'], silent: true,
    extras: { e1: 'clerk1@eg:160,139> sit cross', e2: 'jansen@eg:202,139< sit', e3: 'wuttke@eg:278,139< sit cross' },
    m: 'look .1.4 scratch .1.2 idle sad .1 l .1 r .0.6 again', e1: '.1 anger .3 ~shrug .3 again', e2: '.2 drink .1 idle ... .3 again', e3: '.3 anger:3 .4 again',
    after: {
      0: { m: '*50 @222,149 off:334,148 .1 back idle/doener *50 home loop drink/doener heart .2 idle/doener .1.5 again', e1: '.5.4 r ! cross .4', e3: '.4.2 ! stand >14 cross .4' },
      1: { m: '@236,139 r sit loop wash .1.4 idle sad .0.6 say:2 ~shrug .1.2 wash .1.2 idle .0.6 say:1.4 ~point .1 again', e1: '.1.5 say:2 .2 again', e2: '.3 say:2 ~cross .2 again', e3: '.2 say:1.6 ~point .3 again' }
    }
  },
  lunch_client_emergency: {
    things: ['bread@og2:700,117,134'], wichtig: 'sweat say:2 ~point ! say:2 ~yell .1.4 again', m: 'idle .1.2 ~shrug .3 again',
    after: {
      0: { things: [], m: 'drink/bread .1.6 idle/bread .0.6 ~point .1.4 drink/bread note .2', wichtig: '.1.6 anger ~yell .1.6 off:560,134' },
      1: { things: [thing('car', 'eg', 765, 148, { col: '#4f81bd', depth: 149, replaces: 'muellerCar', way: [[5.6, 765], [7.6, 985]] })], m: 'idle/bread .0.6 off:560,134', wichtig: '.1 cheer heart .3 idle', shots: ['eg:760,112,1.7+2.2'], extras: { me: 'mueller@eg:680,154> hidden idle/bread *46' }, me: '.1.8 back @746,153 drink/bread .1.2 hide' }
    }
  },
  lunch_pizza: {
    silent: true, extras: { v1: 'clerk1@og2:204,136<', v2: 'plomp@og2:226,138<' },
    m: '.1 ... .3 l cross .3 again', kevin: 'say:1.6 ~point .1.4 ~cross .2 again', v1: '.1.8 say:1.8 ~shrug anger .2 again', v2: '.3.6 say:1.6 ~cross .1.6 again',
    after: { 0: { m: `idle/bread .0.4 ${EATS}`, kevin: 'say:1.6 ~yell .1 again', v1: '.1.2 ~point say:1.6 .1 again' }, 1: { things: ['pizza@og2:142,115,139+3.4', 'steam@og2:150,108,140+3.6'], m: 'phone say:1.6 .0.6 idle/- ~thumbs .1.4 drink/pizza .2 idle/pizza', v1: '.1.6 anger cross .4', v2: '.2 anger ~yell .1 cross' } }
  },
  lunch_business: {
    extras: { rep: 'salesman@eg:476,130> show/folder talks' }, things: ['sushi@eg:430,120,143'], view: { x: 476 }, m: 'l .2 ~shrug .2.4 ... .1 again', rep: 'say:2 ~point say:2 money .1.6 show/folder .2 again',
    after: { 0: { things: ['sushi@eg:430,120,143-1.6'], m: '*36 <42,17 l reach .0.6 idle/sushi r .0.4 drink/sushi heart .1.4 idle/sushi .0.6 ~shrug say:1.4 drink/sushi .1.4 idle/sushi .1', rep: '.0.6 >12 l show/folder say:3 .1 ~point say:2 show/folder .2' }, 1: { m: 'l ~cross .1.2 off:326,150', rep: '.1 ? .1.4 l sad idle/folder' } }
  },
  lunch_doener: {
    view: { x: 566, z: 1.8, y: 114 }, things: ['foodtruck@eg:612,150,120', 'steam@eg:630,112,121'],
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
      0: { line: null, m: 'off:560,140', extras: { me: 'mueller@og2:690,132> sit' }, me: '.0.4 inspect/chocolate .1.6 drink/chocolate .1.6 sad inspect/chocolate .1.4 drink/chocolate .1.6 again', shots: ['og2:690,112,2.1+1.6'] },
      1: { m: '@774,154 l ... .1.4 zzz .1.6 drink/burger .1.6 idle/burger .1 ?', people: { wichtig: 'eg:820,152< cross' }, wichtig: '.4.4 ~point say:2 anger', '+clerk1': '.0.6 *40 off:980,154' },
      2: { things: [thing('foodtruck', 'eg', FOOD_TRUCK.x, FOOD_TRUCK.y, { depth: 137, w: 96 }), 'steam@eg:650,98,138', 'hotdogs@eg:826,152,152'], extras: { man: 'student@eg:852,143<' }, man: '.0.8 reach .0.6 idle .0.6 ~thumbs .3', view: { x: 792, z: 1.85, y: 112 }, m: '>18 r .0.6 show/coin .0.7 drink/hotdog .1.6 idle/hotdog ! .0.6 shiver sweat .2.6 off:560,144', '+clerk1': '*44 off:590,157' }
    }
  },
  lunch_ceo_table: {
    view: { x: 224, z: 2, y: 108 }, people: { mueller: 'eg:304,143<' }, things: ['sushi@eg:243,126,141'], extras: { s1: 'clerk1@eg:160,139> sit', s2: 'meyer@eg:202,139> sit' }, silent: true,
    m: 'idle/tray sweat .2 scratch/tray .1.4 idle/tray .2 again', wichtig: 'r sit wave .1.4 idle say:2 .1 ~show say:1.4 .1 again', s1: '! .6', s2: '.0.6 ... .5',
    after: {
      0: { things: ['sushi@eg:243,126,141', 'soup@eg:264,126,141+1.4'], wichtig: '.1 drink .1.4 ! shiver .1.4 idle/- anger ~yell:2 .1.8 ~point .1.4 cross', m: '*34 @290,144 @278,139 l sit idle/- say:1.6 ~show .1 ! sweat:3 .3 sad' },
      1: { m: '! phone/tray say:1.6 .0.2 idle/tray off:380,143', wichtig: '.2 ? .1.6 cross anger' },
      2: { things: ['sushi@eg:243,126,141', 'soup@eg:264,126,141+1.4'], m: '*34 @290,144 @278,139 l sit idle/- sweat loop .1.2 cheer .0.8 idle say:1 .1.6 sweat cheer .0.8 idle .2 again', wichtig: 'say:2 ~show .1 note say:2 ~thumbs .2 again' }
    }
  },
  lunch_microwave_war: {
    things: [thing('microwave', 'og2', 156, 105, { has: 'fish', depth: 108 }), thing('stink', 'og2', 158, 92, { w: 34, depth: 109 }), 'steam@og2:172,90,109'], view: { x: 208, z: 1.9 }, silent: true, people: { mueller: 'og2:228,128<' },
    extras: { f: 'salesman@og2:204,125< cross', c1: 'clerk1@og2:250,135<', hr: 'hrclerk@og2:276,133< cross' }, m: 'l shiver .1.4 cross anger .2 again', f: '.1 ~shrug note .2 again', c1: '... .2 ~cross .2 again', hr: '.1 anger ~point say:1.4 .2 again',
    after: {
      0: { m: 'sweat .0.4 off:296,134', line: null, extras: { me: 'mueller@eg:612,152>' }, me: '.2 drink/doener heart .1.6 idle/doener note .1.2 again', shots: ['eg:612,114,2+1.8'] },
      1: { things: [thing('microwave', 'og2', 156, 105, { has: 'fish', depth: 108, lasts: 1.5 }), thing('microwave', 'og2', 156, 105, { off: true, depth: 108, late: 1.5 }), 'zap@og2:195,99,109+1.5-0.4'], m: '*44 @184,133 r reach .0.8 idle *34 @120,132 r ~shrug .0.6 note cross', f: '.2.2 ! ? .0.8 anger ~yell say:1.4 .0.6 ~shrug', c1: '.2.8 ~cheer .2 ~thumbs', hr: '.3 ~cheer .0.4 heart' },
      2: { m: 'l ~yell:2 anger say:2 .0.4 ~point say:1.4 ~yell .1 again', f: '.1.4 r ~yell say:2 .1 cross .1 again', c1: '.2 ~point say:1.6 .2 again', hr: '.1 ! .3 ~yell .2 again' }
    }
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
    things: ['plate@eg:79,114,135', 'monitor@eg:97,114,119'], extras: { drache: 'canteen@eg:91,118<', q1: 'clerk1@eg:114,140< cross', q2: 'jansen@eg:132,142<' }, view: { x: 88, z: 2.2, y: 108 }, silent: true,
    m: 'scratch ! .1.2 look sweat .1.6 r .0.6 l again', drache: 'type .1.6 cross ... .1.2 again', q1: 'anger .3 say:1.4 .2 again', q2: '.1 ~cross .2 ... .2 again', kevin: '^-8,0 r .2 ? .4 again',
    after: { 0: { things: ['monitor@eg:97,114,119'], m: 'idle/plate sad .0.8 *18 @156,143 .0.6 @180,145 hide', drache: 'r ~point anger say:1.6 .0.4 ~yell say:2 .1 cross .2 again', q1: '~point say:2 .1 again', q2: '.0.6 ~yell say:2 .1 again', kevin: '.1 r ...' }, 1: { things: ['plate@eg:79,114,135', 'monitor@eg:97,114,119'], m: 'off:212,144 .1 back *62 @152,144 l sweat shiver', drache: '! .1 cross anger .1.4 type .1.6 again', q1: '.2 <24 l .3', q2: '.2.4 <22 l' }, 2: { drache: 'type .1.8 cross .1 reach .0.6 idle ~thumbs', kevin: '.0.8 r ~thumbs:1.2 show/money .1.4 idle/- money ~cheer', m: 'l ~shrug say:1.2 .1 ~thumbs sweat' } }
  },
  lunch_boring_cake: {
    extras: { sabine: 'hrclerk@og2:126,137>', g1: 'clerk1@og2:196,136<', g2: 'meyer@og2:216,138<' }, things: ['cake@og2:143,115,139'], silent: true,
    sabine: 'cheer .0.8 idle say:2 ~show .2 heart .2 again', m: '... .3 scratch .1 idle .3 again', g1: '.1 l .2 r .0.6 l ... .3 again', g2: '.2 sweat .4 again',
    after: { 0: { m: 'drink/marble .1 sweat .0.6 idle/marble ~thumbs:1 .1 drink/marble shiver .1.6', sabine: '.1.8 cheer heart:3 .1.6 idle say:2' }, 1: { m: 'say:0.8 off:300,130', sabine: '.1 ? .0.8 sad idle .1 ~shrug' }, 2: { m: '~cross say:1', sabine: '.1 sad:5 scratch .4', g1: '.1.4 anger cross', g2: '.1.6 anger ~point' } }
  },
  lunch_server_fire: {
    people: { mueller: 'eg:202,139< sit' }, view: { x: 196, z: 1.9, y: 99 }, things: [thing('alarm', 'eg', 189, 70, { depth: 1 }), thing('glow', 'eg', 0, 18, { w: 300, h: 172, col: '255,60,40', a: 0.13, depth: 900 })], m: 'drink/bread .1 ! idle/bread .0.8 look/phone .1.4 idle/bread .0.8 again',
    after: {
      0: { line: null, m: '*60 off:380,140', extras: { me: 'mueller@ug:496,132> idle/bread *88' }, things: [thing('alarm', 'ug', 524, 68, { depth: 1, lasts: 5 }), thing('glow', 'ug', 527, 18, { w: 230, h: 172, col: '255,60,40', a: 0.16, depth: 900, lasts: 5 }), thing('steam', 'ug', 735, 110, { depth: 126, lasts: 5 }), thing('doorleaf', 'ug', 516, 146, { depth: 147, col: '#a9825a', lit: '#c9a26a', is: 'shut', then: [[1.9, 'open']] }), thing('kickedin', 'ug', KICKED.x, KICKED.y, { depth: 135, late: 1.9 }), thing('windowopen', 'ug', CELLAR_WINDOW.x, 60, { depth: 1, late: 4.7 })], me: '.1.3 r ~kick:0.6 .0.6 @694,131 l reach .1.2 idle/bread sweat .0.8 drink/bread note', shots: ['ug:630,98,1.55+1'], people: { wichtig: 'ug:462,134>' }, wichtig: '.3.2 *56 @662,136 r ~thumbs .0.6 nod' },
      1: { things: [thing('glow', 'eg', 0, 18, { w: 300, h: 172, col: '8,10,24', a: 0.6, steady: true, depth: 900, late: 2.4 })], m: 'drink/bread .1.6 idle/bread .1 ! .1.4 drink/bread' },
      2: { m: 'phone/phone say:2 ~point .1 idle/bread sweat ~shrug', line: { floor: 'ug', x: 640, y: 132 }, people: { kevin: 'ug:590,132> *60' }, things: ['zap@ug:664,108,123+2.6'], kevin: '@638,132 r ! .0.4 push .1 shiver sweat:3 .1 scratch' }
    }
  },
  lunch_merger_rumor: {
    extras: { p1: 'clerk1@eg:202,139< sit', p2: 'meyer@eg:236,139> sit scratch', p3: 'jansen@eg:146,144>' }, people: { mueller: 'eg:219,144<' }, view: { x: 184, z: 2, y: 107 }, silent: true,
    p1: 'shiver sweat .2 idle say:1.6 .1 again', p2: 'sweat .2 ~shrug .2 again', p3: 'say:2 ~yell .2 scratch .1.6 again', m: '.1 r .1.4 l ... .2 again', wichtig: '^-55,-1 l reach .1 idle/plate .1.6 ~shrug .2 again',
    after: {
      0: { wichtig: '.1 ! .0.6 r sweat shiver .1.4 idle/plate ~shrug say:1.4 .2 sweat ... .2 again', m: '*54 @128,142 l ~point say:1.6 .0.8 idea ~thumbs', p3: '.0.6 >14 l ? .1 scratch .1.4 again' },
      1: { m: 'r ~yell say:2 ~show say:2 note .1 again', p1: 'sad shiver .3 again', p2: '.1 sad:3 scratch .3 again', p3: 'sad .1 off:340,144', wichtig: 'r .2 anger ~yell say:2 .1 again' },
      2: { m: 'l cross say:2 ~thumbs .2 r say:1.4 ~thumbs .2 again', p1: '.2 idle ... .1 ~thumbs', p2: '.2.4 idle heart', p3: '.2.6 idle note' }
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
    view: { x: 244, z: 1.8, y: 106 }, silent: true, extras: { z1: 'clerk2@og3:130,138> *62', z2: 'plomp@og3:112,142> *62', z3: 'wuttke@og3:92,136> *52', sec: 'brandt@og3:316,132<' }, things: [thing('desk', 'og3', 252, 133, { w: 36, depth: 133 }), 'canapes@og3:256,117,134', 'muffin@og3:274,117,134'],
    sec: 'wave .1.6 idle say:2 .1.4 again', m: '! r .1.6 ~point .2 again', z1: '.0.4 @242,138 r reach', z2: '.0.6 @270,148 @296,141 l reach', z3: '.1.4 @224,142 r ! reach',
    after: {
      0: { m: '*60 @214,148 @236,146 r push .0.8 kick .0.6 push .0.4 reach .0.4 idle/plate ~cheer:1 drink/plate heart', z1: '.1.3 ! *40 @262,148 l anger ~yell', z2: '@296,141 l reach .1 idle anger', z3: '.0.9 ! *40 @206,144 r cross sad', things: [thing('desk', 'og3', 252, 133, { w: 36, depth: 133 }), 'canapes@og3:256,117,134-3.8', 'muffin@og3:274,117,134-3.8', 'empty@og3:256,117,134+3.8'] },
      1: { things: [thing('desk', 'og3', 252, 133, { w: 36, depth: 133 }), 'canapes@og3:256,117,134-1.2', 'muffin@og3:274,117,134-1', 'empty@og3:256,117,134+1.2', 'bread@og3:272,117,134+1.2-3.8'], z1: '.0.8 off:420,138', z2: '@296,141 l .0.6 off:420,142', z3: '.1.2 off:420,140', sec: '.0.6 off:440,132', m: '.2.2 *30 @240,140 r look .0.6 sad ~shrug reach .0.6 idle/bread .0.6 drink/bread sad' },
      2: { line: null, m: 'off:60,140', extras: { me: 'mueller@og2:150,128<' }, me: '.1 *30 @124,126 l reach .1 idle/mug note .1 drink/mug heart', shots: ['og2:120,110,2.1+1.2'] }
    }
  },
  lunch_rooftop: {
    things: [thing('wind', 'roof', 90, 130, { w: 160 })], m: 'shiver .1.4 idle r .2 look .2 again',
    after: { 0: { m: '<6 r ground .0.6 cross .1 note .3 zzz .3' }, 1: { things: [thing('wind', 'roof', 90, 130, { w: 160 }), thing('glider', 'roof', 178, 98, { late: 2.6, depth: 700 }), thing('glider', 'roof', 178, 98, { late: 6, depth: 700 })], m: '>14 r tinker/paper .1 show/plane .0.4 cheer/- .0.8 tinker/paper .1.4 show/plane .0.4 cheer/- note' }, 2: { things: [], m: 'drink/can .1.4 idle/can .0.6 drink/can .1 cheer/can shiver .1.6 again' } }
  },
  lunch_tupper_gamble: {
    things: ['tuppers@og2:56,101,108', 'tupper@og2:99,101,108'], m: '.1 look .1.4 scratch .1.4 idle .1.4 again',
    after: {
      0: { m: `idle/bread ${EATS}`, '+clerk1': '.0.6 ~shrug say:1.6' },
      1: { things: ['tupper@og2:99,101,108'], m: 'r reach .0.8 drink/plate .0.6 heart cheer/plate .1.2 drink/plate', '+clerk1': '.1 ~cheer', '+hrclerk': '.1.4 sad' },
      2: { things: ['mould@og2:56,101,108', 'steam@og2:62,94,109'], m: 'r reach .0.6 ! shiver .1 sweat off:282,132', '+clerk1': '.0.8 ! *40 >46 l ~point', '+hrclerk': '.1 ! shiver' }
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
    m: 'l .0.8 r .0.6 l ... .1.6 again', view: { x: 804, z: 2, y: 116 },
    after: {
      0: { things: [thing('incar', 'eg', 765, 148, { depth: 149, lasts: 4.2 })], m: 'hide zzz .4.4 back ! idle .0.4 look/phone sweat shiver .0.8 off:560,140' },
      1: { things: [thing('steam', 'eg', 764, 146, { dir: -1, much: 0.3 }), thing('glow', 'eg', 834, 128, { w: 22, h: 5, col: '255,240,170', a: 0.4, steady: true, depth: 700 }), thing('incar', 'eg', 765, 148, { depth: 149, pose: 'lean' })], m: 'hide' },
      2: { things: [thing('incar', 'eg', 765, 148, { depth: 149, lasts: 2.8 })], m: 'hide .3 back idle .0.4 scratch .0.8 look/phone ~thumbs .1 *32 idle/- @600,140' }
    }
  },
  lunch_gym: {
    view: { x: 572, z: 1.8, y: 116 }, silent: true, people: { mueller: 'og1:622,140<' }, extras: { coach: 'hipster@og1:542,154>', g1: 'plomp@og1:572,154< cheer', g2: 'clerk2@og1:592,153<' }, things: ['yogamat@og1:560,157,100', 'yogamat@og1:606,157,100', 'dumbbell@og1:553,157,157.2', thing('heater', 'og1', 627, 121, { depth: 1 })],
    coach: 'yell say:2 ~point .1 again', g1: 'cheer .0.5 idle .0.5 sweat cheer .0.5 idle .0.6 again', g2: '.0.4 cheer .0.5 idle .0.6 again', m: '.1 ! .2 cross .3 again', hrclerk: '^-29,1 r .1 cheer .0.6 idle .1 ~thumbs .2 again',
    after: {
      0: { things: ['yogamat@og1:560,157,100', 'yogamat@og1:606,157,100', 'dumbbell@og1:553,157,157.2', thing('heater', 'og1', 627, 121, { depth: 1 }), thing('glow', 'og1', 521, 18, { w: 118, h: 172, col: '255,120,50', a: 0.2, depth: 900, late: 1.4 })], m: '.0.2 @618,132 r tinker/driver .1.2 idle/- l note', coach: '.2 sweat scratch .1.4 ground sleep', g1: '.1.6 sweat ground sleep', g2: '.2 sweat off:470,150', hrclerk: '.1.6 sweat shiver' },
      1: { m: '*44 @624,154 l crawl loop push .0.5 reach .0.5 push .0.5 sweat reach .0.5 push .0.5 reach .0.4 again', coach: 'r yell say:3 .0.6 ~thumbs .1 again', people: { wichtig: 'og1:478,134>' }, wichtig: '.2.4 ~thumbs .1.4 again' },
      2: { m: 'l drink/donut note .1.4 idle/donut .1 again', hrclerk: 'r cross anger:4 .4', g1: 'sweat cheer .0.5 idle .0.5 again' }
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
    view: { x: 100, z: 2 }, things: ['monitor@eg:50,114,135', thing('zap', 'eg', 53, 102, { depth: 136 })], extras: { drache: 'canteen@eg:44,118>' }, m: 'l idle/tray .1.6 scratch .1.2 idle/tray .1 again', drache: 'type .1 sweat say:2 ~show .1 again',
    after: {
      0: { things: ['monitor@eg:50,114,135'], m: 'l idle/tray ... .2 zzz .2 again', '+clerk1': 'anger ~point say:2 .1 again', '+hrclerk': '.1 anger ~yell .1.6 again', '+clerk2': '.2 ~point say .2 again', drache: '... .2 ~shrug .2 again' },
      1: { things: ['monitor@eg:50,114,135', 'tray@eg:68,114,136'], m: 'l idle/- anger .0.4 *70 off:234,144 .0.6 back *66 @160,139 r sit drink/bread .1.6', drache: '.1 ? sad' },
      2: { things: ['monitor@eg:50,114,135', 'plate@eg:84,114,136+4.6'], m: '<4 l tinker/driver .1.6 type .2 idle/- ~thumbs sweat', drache: '<8 r .3.4 cheer heart ~show', '+clerk1': '.4 ~cheer', '+hrclerk': '.2 ... .2 note' }
    }
  },
  lunch_microwave_queue: {
    silent: true, view: { x: 220, z: 1.9 }, people: { mueller: 'og2:284,132<' }, extras: { q1: 'meyer@og2:220,127< cross', q2: 'student@og2:240,129<', q3: 'clerk1@og2:261,130<' }, things: [thing('microwave', 'og2', 156, 105, { has: 'chicken', depth: 108 }), 'steam@og2:172,90,109'], markus: '^43,2 l cross note .3 look/phone .2 again', m: 'idle/plate ... .2 l anger .2 again', q1: '.2 ~shrug .3 again', q2: 'zzz .5 again', q3: '.1.4 ... scratch .1.6 idle .2 again',
    after: {
      0: { m: 'look/phone zzz .1.6 idle/plate cross .1.2 *60 @204,127 l reach/plate .0.8 drink/plate ! shiver sweat .0.8 drink/plate sweat .1.6', markus: '.1.2 cheer .0.4 off:296,134', q1: '.1.8 off:296,136', q2: '.2 off:296,138', q3: '.2.2 off:296,136' },
      1: { m: 'show/donut say:1 .0.8 idle/- .1.4 *34 @261,132 l drink/plate heart .1.6 idle/plate .1 again', q3: '.0.6 r reach .0.4 drink/donut heart .0.8 *30 @272,148 @290,134 l idle/donut .1 drink/donut heart' },
      2: { m: 'r anger drink/plate .0.6 idle/plate .0.4 drink/plate .0.6 sweat shiver .1.4 kick .1 cross' }
    }
  },
  lunch_smalltalk_hell: {
    silent: true, extras: { sabine: 'hrclerk@og2:132,137>' }, things: ['plate@og2:146,115,139'], sabine: 'say:3 ~show say:3 heart ~point .0.5 again', m: 'drink .1 idle ... .2 again',
    after: { 0: { m: '+headphones drink .1.2 idle note .1 ~thumbs .1.4 again', sabine: 'say:4 ~show say:4 again' }, 1: { m: 'shiver sweat say:0.8 off:284,130', sabine: '.1 ? .1 sad' }, 2: { m: '.1 ~thumbs:1 .1.4 zzz .1.6 ~thumbs:1 ... .2 again', sabine: 'say:3 ~cheer heart say:3 ~show again' } }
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
    view: { x: 224, z: 2, y: 108 }, people: { mueller: 'eg:304,143<' }, things: ['sushi@eg:243,126,141'], extras: { s1: 'clerk1@eg:160,139> sit', s2: 'meyer@eg:202,139< sit', s3: 'jansen@eg:174,134> sit', s4: 'student@eg:190,134< sit', s5: 'tobias@eg:262,134< sit' }, m: 'idle/tray .1.4 r .0.8 l sweat .2 again', wichtig: 'r sit wave .1.6 idle say:2 .2 again', s1: 'say:2 .2 again', s2: '.2 say:2 .1 again', s3: '.1 drink .1.4 idle .2 again', s4: '.2 drink .1 idle .3 again', s5: 'drink .1.6 idle say:1.4 .2 again', silent: true,
    after: {
      0: { line: null, m: 'r off:400,143', wichtig: '.1 ? cross anger', extras: { me: 'mueller@ug:636,134> ground drink/plate' }, me: '.2 idle/plate .1.4 drink/plate .1.4 ... again', shots: ['ug:640,112,2.1+3'] },
      1: { things: ['sushi@eg:243,126,141', 'plate@eg:264,126,141+1.4'], m: '*34 @290,144 @278,139 l sit idle/- loop .1 sweat .3 ~thumbs:1 .2 again', wichtig: 'say:2 ~point .0.4 say:2 ~cheer note .1 again' },
      2: { m: '*34 @290,144 @278,139 l sit drink/schnitzel .0.5 idle/schnitzel .0.3 drink/schnitzel .0.5 idle/- sweat say:0.8 *60 off:400,143', things: ['sushi@eg:243,126,141', 'empty@eg:262,126,141+3'], wichtig: '.3.4 ? .1 ~shrug look' }
    }
  },
  lunch_mandatory_walk: {
    silent: true, view: { x: 206, z: 2, y: 107 }, people: { mueller: 'eg:202,139< sit' }, things: ['plate@eg:186,126,141'], torben: '^56,4 l reach .0.8 cheer .0.6 reach say:2 ~point .1 again', m: 'drink/bread .0.6 idle/bread ! .1.4 again',
    after: {
      0: { line: null, m: '.0.4 idle/- off:400,140', torben: 'cheer .0.4 off:400,144', extras: { t: 'torben@eg:590,150> *40 cheer', w1: 'clerk1@eg:566,154> *39', me: 'mueller@eg:544,152> *38' }, t: '.2 idle @760,150 ~cheer l', w1: '.2 @740,154 sweat', me: '.2 @716,152 sweat shiver .1 ~kick', shots: ['eg:660,112,1.6+1.6'] },
      1: { line: null, m: '.0.4 idle/- off:400,140', torben: 'off:400,144', extras: { t: 'torben@eg:640,148> *36', me: 'mueller@eg:610,152> *34' }, t: '.1.6 @800,148 hide', me: '.1.6 @636,152 l .0.4 r .0.3 *60 @612,158 l @594,158 ground drink/doener heart note', shots: ['eg:640,112,1.7+1.4'] },
      2: { m: 'stand r kick .0.6 ~yell anger say:1.6 @212,147 off:400,147', torben: '! @232,147 l .1.4 cross anger .0.6 look/phone .2' }
    }
  },
  lunch_throat_singing: {
    view: { x: 206, z: 1.8, y: 119 }, silent: true, people: { mueller: 'eg:258,152<' }, extras: { s1: 'singer1@eg:112,153> ground', s2: 'singer2@eg:140,156> ground', s3: 'singer3@eg:196,156< ground', s4: 'singer4@eg:224,153< ground', c1: 'clerk1@eg:306,142< cross' },
    things: [thing('fiddle', 'eg', 128, 153, { depth: 153.4 }), thing('fiddle', 'eg', 208, 153, { depth: 153.4 }), thing('wind', 'eg', 122, 140, { w: 90, dir: 1 })], s1: '+deel say:4 note again', s2: '+deel .0.4 say:4 .0.2 again', s3: '+deel .0.8 say:4 again', s4: '+deel say:3 note .0.3 again', c1: '! .4 ... .4 again', m: 'l ! .1.4 r .0.8 l again',
    after: {
      0: { m: 'l ground cross say:4 note say:4 heart again', c1: '.1.4 ! .2 ?' },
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
    things: ['fish@og2:176,101,108', 'steam@og2:184,92,109', 'steam@og2:170,96,109'], m: 'shiver sweat .1.4 cross anger .2 again', kevin: 'r look heart .2 ~show .2 again', silent: true,
    after: {
      0: { things: ['fish@og2:176,101,108'], m: 'r reach .0.8 idle l ~point say:2 .0.6 drink/plate sad', kevin: '.1 ! .1.4 sad idle' },
      1: { m: 'shiver .0.8 off:300,130', kevin: '.1 ? ~shrug', line: null },
      2: { things: ['cloud@og2:176,104,700+0.8'], m: '<0 push/extinguisher .2 idle/extinguisher note', kevin: '.0.8 ! shiver off:310,134' }
    }
  },
  lunch_tupperware: {
    things: ['mould@og2:58,101,108'], m: 'look ! .1 l r shiver .1.4 idle .1 again',
    after: {
      0: { things: ['mould@og2:58,101,108-2.4', 'taped@og2:58,101,108+2.4'], m: 'r idle/tape .0.4 wash/- .0.8 tinker/tape .1.2 idle/- sweat ~thumbs' },
      1: { things: ['mould@og2:58,101,108', 'steam@og2:62,94,109', 'steam@og2:70,96,109', thing('glow', 'og2', 20, 60, { w: 90, h: 70, col: '110,190,90', a: 0.25, depth: 900, late: 0.8 })], m: 'r reach .0.6 ! shiver .1 sweat *44 @240,128 r sad huddle', view: { x: 150, z: 1.9 } },
      2: { things: ['mould@og2:58,101,108-3'], m: 'phone say:1.4 idle ~point .2 ~thumbs' }
    }
  },
  lunch_kicker_bros: {
    silent: true, extras: { bro: 'salesman@og1:298,141<' }, things: ['kicker@og1:258,142,143'], view: { x: 262 }, people: { mueller: 'og1:247,148>' }, m: 'r ... .2 cross .2 again', markus: 'r ~point say:2 note .2 again', bro: 'push .0.4 idle .0.3 push .0.4 ~cheer .1 again',
    after: {
      0: { m: 'r reach .0.6 show/ball .0.8 idle/- .0.3 *30 l @190,150 drink/bread .2', markus: '.1.4 ! ? .1.4 ~shrug', bro: '.1.2 ! ? scratch' },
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
    m: 'ground sleep zzz .2 ! idle .1 cross anger .1.6 again', chantal: '^-10,0 yell/phone say:3 ~show/phone say:2 .0.4 again', things: [thing('glow', 'og1', 0, 18, { w: 304, h: 172, col: '255,255,235', a: 0.22, steady: true, depth: 900 })], silent: true,
    after: {
      0: { things: [thing('glow', 'og1', 0, 18, { w: 304, h: 172, col: '255,255,235', a: 0.22, steady: true, depth: 900 }), 'phone@og1:221,143,143+0.9'], m: 'stand ~yell:2 anger say:2 .0.6 cross', chantal: '.0.8 ! idle/- .0.2 l off:30,140' },
      1: { things: [thing('glow', 'og1', 0, 18, { w: 304, h: 172, col: '255,255,235', a: 0.22, steady: true, depth: 900, lasts: 1 }), thing('glow', 'og1', 0, 18, { w: 304, h: 172, col: '8,10,24', a: 0.5, steady: true, depth: 900, late: 1 })], m: 'show/ball .0.6 cheer/- .0.6 note ground sleep zzz:5', chantal: '.1.2 ! shiver .0.6 off:30,140' },
      2: { m: 'idle/tape .0.6 wash/- .0.6 +shades ground sleep zzz:5', chantal: '.1.4 selfie .1 note .1 selfie .1 heart' }
    }
  },
  lunch_teambuilding_pizza: {
    view: { x: 580, z: 1.7, y: 99 }, people: { mueller: 'og1:610,139< sit' }, things: ['pizza@og1:560,126,141', 'pizza@og1:584,126,141', 'kpi@og1:562,79,2'], extras: { e1: 'clerk1@og1:568,134> sit', e2: 'plomp@og1:592,134< sit' }, silent: true, wichtig: '^-19,-9 r ~point say:2 ~show say:2 .1 again', m: 'drink/pizza .1 idle/pizza ! .1.6 ... .1 again', e1: 'drink/pizza .1.4 idle/pizza .1 zzz .1 again', e2: 'idle/pizza .2 sad .2 drink/pizza .1.4 again',
    after: {
      0: { m: 'l drink/pizza ~point say:2 ~yell anger say:2 .0.6 again', e1: '... .1.4 cross .3', e2: '.1 ... ~shrug .3', wichtig: '.3 ~thumbs note' },
      1: { m: 'look/manual .3 ~point:1 .2 again', wichtig: '? .1 ~thumbs .1 r ~point say:2' },
      2: { line: null, m: 'reach .0.5 idle/pizza note off:470,140', wichtig: '.1.2 ? anger', extras: { me: 'mueller@ug:640,134> ground drink/pizza' }, me: 'heart .1.6 idle/pizza .1 drink/pizza .1.4 again', shots: ['ug:640,112,2.1+2.4'] }
    }
  },
  lunch_fridge_thief: {
    things: ['pudding@og2:58,101,108'], m: 'r look .1 l r ... .1.6 again',
    after: {
      0: { things: ['pudding@og2:58,101,108', 'postit@og2:59,99,109+2'], m: 'write/paper .1.4 reach/- .0.6 idle note ~thumbs', extras: { th: 'student@og2:150,130< *34' }, th: '.2 @92,128 reach .0.6 ! shiver *60 @170,130' },
      1: { m: '@86,138 l knees look .2 ... .2 zzz .2 ~shrug .1 again' },
      2: { m: 'r tinker/ties .1.6 idle/- .0.4 ~thumbs note .1 drink/plate heart', things: ['taped@og2:57,101,108+1.6'] }
    }
  },
  lunch_server_zen: {
    m: 'idle/plate r .1 ... .2 again',
    after: { 0: { m: 'idle/- ground cross .5 ... .4' }, 1: { m: 'r tinker/cable .1.4 drink/bread .0.8 tinker/cable .1.4 heart .0.6 again' }, 2: { m: 'ground drink/donut heart .1.4 idle/donut note .2 again' } }
  },
  lunch_cheap_ceo: {
    things: ['burgerbox@eg:52,114,135', 'burger@eg:82,114,135'], silent: true, kevin: '^-8,0 r heart .1.4 look .2 again', markus: 'l anger .1 ~point .2 again', m: 'l .1 ... .1.4 r .0.8 again',
    after: {
      0: { things: ['burgerbox@eg:52,114,135', 'burger@eg:82,114,135-1.6'], m: '*40 @40,147 r ~show .1 ~thumbs:1 anger cross', kevin: '.0.6 *34 @70,138 r reach .0.5 loop drink/burger heart .1.4 idle/burger .1 again', markus: '.2 sad cross' },
      1: { m: '*40 @134,146 l loop drink/bread note .1.6 idle/bread .1 again', kevin: '.0.4 push .0.8 push .0.6 ~cross', markus: 'push .0.6 ~yell .0.6 push .0.6 anger', things: ['burgerbox@eg:52,114,135', 'burger@eg:82,114,135'] },
      2: { things: ['burgerbox@eg:52,114,135'], m: 'r reach .0.4 idle/burger ~cheer:1 drink/burger .1 ... idle/burger note', markus: 'reach .0.6 ! anger kick .0.8 cross', kevin: '.1.4 ~shrug' }
    }
  },
  lunch_sponsorenlauf: {
    view: { x: 212, z: 1.8, y: 118 }, people: { mueller: 'eg:260,151<' }, things: ['buffet@eg:140,152,152', 'rollup@eg:198,144,145'], extras: { rep: 'salesman@eg:232,148> show/folder', g1: 'clerk1@eg:152,158>', g2: 'plomp@eg:130,150>' }, silent: true, rep: 'r say:2 ~thumbs money .1.4 show/folder .1 again', g1: 'drink/plate heart .1.4 idle/plate .1.4 again', g2: 'reach .1 idle/plate .2 drink/plate .1 again', m: 'l cross anger .3 again',
    after: {
      0: { m: '*50 @214,130 l reach .0.6 idle/bread @188,149 r loop drink/bread .1.4 idle/bread anger .2 again', rep: '.2.6 l ? sweat *30 @272,150 r look', g1: '.2 ?' },
      1: { m: '<6 l say:2 ~point ~show say:2 note .0.6 again', rep: 'r say:1.4 ~show .1 sweat scratch .1.6 shiver .1 again' },
      2: { m: '*44 @210,153 l phoneup/phone .1.2 chat/phone .1 ~thumbs', people: { elster: 'eg:292,146< *34' }, elster: '.3.2 @258,149 l ~point anger write/clipboard', rep: '.1 l ? .1.6 ! sweat .1 r shiver' },
      3: { m: '*44 @189,154 l reach .0.6 drink/plate heart .1 reach/plate .0.6 idle/plate ! .1 r sweat', rep: '.1.2 idle/- *36 @214,151 l phoneup/phone .1.4 selfie/phone note ~thumbs' }
    }
  },
  lunch_thermomix: {
    view: { x: 180 }, silent: true, things: ['thermomix@og2:196,101,108', 'steam@og2:202,90,109', 'strip@og2:150,101,108', thing('glow', 'og2', 148, 92, { w: 20, h: 12, col: '255,110,40', a: 0.4, depth: 109 })], extras: { c: 'meyer@og2:214,128<', g1: 'clerk1@og2:236,132<', g2: 'plomp@og2:130,130>' }, c: 'reach .1.4 idle say:2 heart .1 again', g1: 'heart .4 ~cheer .1 again', g2: '.1 ~point .3 again', m: 'l look ! .1.4 r .1.4 again',
    after: {
      0: { things: ['thermomix@og2:196,101,108', 'steam@og2:202,90,109', 'strip@og2:150,101,108'], m: 'idle/cable .0.4 l tinker/cable .1.4 write/tape .1 idle/- ~thumbs .0.6 drink/plate heart' },
      1: { things: ['thermomix@og2:196,101,108', 'strip@og2:150,101,108'], m: 'l reach .0.6 idle/cable r ~point say:2 .0.6 cross', c: '.1 ! .1.4 anger .1 push sad', g1: '.1.4 anger ~yell', g2: '.1.4 sad cross' },
      2: { things: ['thermomix@og2:196,101,108', 'steam@og2:202,90,109', 'strip@og2:150,101,108', thing('glow', 'og2', 148, 92, { w: 20, h: 12, col: '255,110,40', a: 0.6, depth: 109, lasts: 3.4 }), 'zap@og2:156,98,109+3', 'cloud@og2:152,90,109+3.4'], m: 'r drink/plate heart .1.4 idle/plate .1.2 ! l sweat', c: 'cheer .1 idle .2 ! l', g1: 'drink/plate .1.4 idle/plate .2 ! anger' }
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
    view: { x: 250, z: 1.9, y: 110 }, silent: true, people: { mueller: 'eg:217,144>' }, extras: { j1: 'hipster@eg:296,146<', j2: 'clerk2@eg:320,148<' }, m: '*12 <6 r scratch sweat .1.4 home r shiver .1 again', j1: 'raise/runners .1.6 show/runners .0.8 again', j2: '.1 ~thumbs .2 wave .1 idle again',
    after: {
      0: { line: null, m: 'off:400,142', j1: 'idle/runners off:420,146', j2: 'off:420,148', extras: { me: 'mueller@eg:570,154> *44', r1: 'hipster@eg:598,152> *46', r2: 'clerk2@eg:612,158> *46' }, r1: '.1.6 @730,152', r2: '.1.6 @746,158 ~cheer', me: '.1.6 *36 @640,154 sweat *46 @708,154 heart', shots: ['eg:660,112,1.7+1.4'] },
      1: { m: `~cross:1 say:1 ${FIRST} drink/plate .1.4 idle/plate note .1 again`, j1: 'show/runners .1.6 idle/runners sad ~shrug .1 ~thumbs' },
      2: { m: 'r ? say:1.6 .1.4 idea ~thumbs', j1: 'show/runners .1.4 idle/runners ~show say:2', j2: '.2 cheer', extras: { b1: 'meyer@eg:362,146< *30 hidden', b2: 'schulze@eg:380,148< *30 hidden' }, b1: '.1.6 back @342,145 wave .1 idle heart', b2: '.1.8 back @360,148 ~thumbs' }
    }
  },
  lunch_nach_sushi: {
    m: 'idle .1 ? ... .1.6 type .1.4 again',
    after: { 0: { m: 'type .2.4 ~thumbs .0.8 ... idle .1.6' }, 1: { m: '~cross .1 lean note .2.4 ... type' }, 2: { m: 'type .1 ~thumbs lean note', people: { elster: 'og1:664,132> sit phone' }, line: { floor: 'og1', x: 664 }, elster: 'say:2 anger ~point say:2 ~yell .0.6 again' } }
  },
  lunch_nach_vorstand: {
    view: { x: 219, z: 1.9, y: 107 }, people: { mueller: 'eg:219,144<' }, things: ['sushi@eg:257,126,141', 'plate@eg:167,126,141'], m: 'idle/tray l .1.4 r .1 ... again', silent: true, kevin: '^-4,0 r sit wave .1.4 idle .2 again', chantal: '^2,-2 l sit wave .1 say:1.4 heart .3 again', wichtig: '^132,0 l sit look/folder .4 idle .3 again',
    after: {
      0: { things: ['sushi@eg:257,126,141', 'plate@eg:167,126,141', 'plate@eg:181,126,141+2'], m: '@214,129 @190,134 l sit idle/- loop drink .1 idle say:2 cheer .0.8 idle .1 again', kevin: '.1.6 say:2 ~cheer note .1 again', chantal: '.2 say:2 ~show heart .1 again', wichtig: '.2 look .1.4 idle/- cross .2' },
      1: { things: ['sushi@eg:257,126,141', 'plate@eg:167,126,141', 'plate@eg:243,126,141+1'], m: '@236,139 r sit idle/- ... .1 sweat .2 cross .2', wichtig: '.1 idle/- say:3 ~show .0.6 say:3 ~point again', kevin: '.1.4 ? sad', chantal: '.1.4 ...' },
      2: { line: null, m: 'idle/tray .0.4 off:400,144', kevin: '.1 ? ~shrug', chantal: '.1.2 sad', extras: { me: 'mueller@og2:690,133> sit drink/plate' }, me: '.1.4 idle/plate ... .1.6 drink/plate .1.4 again', shots: ['og2:690,112,2.2+2.4'] }
    }
  }
});
