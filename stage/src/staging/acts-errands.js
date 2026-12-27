import { alarmAt, thing } from './acts-kit.js';
import { BELLO, BLACKPAGES, BOREHOLE, CORSA, DRIFT, FLAMINGO, FREEBOX, GATE, HEATER, HIGHDESK, HIGHLAPTOP, LOWDESK, MASSAGE, OVERDESK, pic, SHREDDER, STOREDOOR, SUV, TIEDSHELF, TONER, UNDER_DESK, ZOOM, ZOOM_AT } from './errand-things.js';
import { worded } from './words.js';
import { DOOR_CAMERA, PRINTER_BITS } from '../art/corridor-left.js';
import { CUT_TIES, GATE_NOTE, RAIL } from '../art/ground-left.js';
import { WASP } from '../art/first-left.js';
import { DESK_BOTTLE, GOLF_BALLS } from '../art/fifth-left.js';
import { BILLY } from '../art/basement-left.js';

// The sidequests' steps, played (src/staging/acts.js says how a line is read,
// words.js the short hand): the bladder and Björn up to the parking space.
export const ACTS_ERRANDS = worded({
  // ---------- the bladder, and Björn ----------
  sq_toilet_1: {
    view: { x: 372, z: 1.9 }, extras: { b: 'neighbour@og2:404,138>' }, m: 'l shiver sweat .0.8 idle .0.3 shiver .0.6 cross .0.4 again', b: 'l look .0.8 r look .0.8 =-8 .0.3 look .0.5 =0 r look .0.6 again',
    after: {
      0: { shots: ['og1:580,94,1.75+4.6-9.5'], extras: { me: 'mueller@og1:550,139> sit shiver', b2: 'neighbour@og1:630,140< talks' }, things: [thing('slide', 'og1', 560, 82, { s: 'colours', late: 4 })], m: 'look .0.4 ! .1 sleep sad .1.1 l *24 @330,137 hide', b: 'r ! *46 =20 push say:1 ~cheer:0.8 .0.5 l push *24 @314,138 hide', me: 'shiver sweat .1.6 cross .0.4 shiver .1 sleep sad .0.6 again', b2: '~point say:1.4 ~show/salmoncard .0.6 cheer/- say:0.8 again' },
      1: { m: 'l yell say:0.4 *70 @284,122 hide', b: 'r ? .0.2 ! shiver *50 =8 .0.6 l look ... .1 ~shrug say:0.8 cross' },
      2: { m: 'l yell/- say:0.5 ~point:1 .0.9 *74 @284,122 hide', b: 'r ! .0.5 l look ! .1.2 =-6 look ? .0.7 r look .0.6 l ~shrug ... .0.8 cross' }
    }
  },
  sq_toilet_2a: {
    view: { x: 580, z: 1.75, y: 94 }, things: [thing('slide', 'og1', 560, 82, { s: 'colours' })], extras: { b: 'neighbour@og1:630,136< talks' }, m: 'idle look .0.8 scratch .0.6 ... .1 again', chantal: 'idle look .1.6 cross .1 again', lena: 'idle l look .2 idle .1 again', b: 'say:0.6 show/salmoncard .1 show/bluecard .0.8 show/salmoncard say:0.6 look/- ? .0.8 again',
    after: {
      0: { m: 'r point say:1.2 ~show/ice say:1.4 ~point say:1.2 look heart', chantal: 'idle l look .0.4 nod .0.5 sleep zzz:9', lena: 'idle l look .0.8 nod .0.6 sleep zzz:9', b: 'nod .1.2 scratch .0.6 sleep zzz:9' },
      1: { things: [thing('slide', 'og1', 560, 82, { s: 'colours', then: [[2.2, 'vantablack']] })], m: 'cross say:0.8 .1.4 look ... .0.8 sleep sad', chantal: 'l look .1.6 heart cheer .0.6 clap', lena: 'l look .1.8 note clap .0.8 cheer', b: 'look .0.6 ! write/paper .0.9 show/blackcard heart say:1 clap/- .1 again' }
    }
  },
  sq_toilet_2b: {
    extras: {}, m: 'look ? .1 scratch .0.6 again', egon: 'idle/toolbox look ? .0.8 say:1 ~point/toolbox .0.6 look/toolbox .0.6 again',
    after: {
      0: { m: 'shrug say:0.6 .1.4 lean note', egon: '.0.8 ~shrug/toolbox .0.6 push/toolbox .0.3 ground idle/- .0.4 reach .0.3 drink/mug heart .0.8 look/mug .0.6 drink/mug .0.8 again' },
      1: { m: 'scratch say:0.8 ~point .1 look .0.4 sweat', egon: 'look .0.8 ! cheer/toolbox say:0.8 ~thumbs/toolbox .0.5 *30 l =-34 phone/phone say:1 cheer/phone .0.5 again' }
    }
  },
  // ---------- the cake ----------
  sq_cake_1: {
    things: ['torte@og2:143,115,139'], extras: { a: 'clerk2@og2:206,139<', b: 'tobias@og2:222,134<' }, m: 'l look .0.6 sweat .0.6 ~point .0.6 look .0.6 again', chantal: 'r yell say:1.2 ~show .0.5 ~point say:0.8 cross .0.4 again', a: 'look .1 scratch .0.5 again', b: 'shiver .0.8 look .0.6 again',
    after: {
      0: { view: { x: 172, z: 1.75 }, things: ['tortelast@og2:143,115,139-0.7', 'empty@og2:144,115,139+0.7'], people: { wichtig: 'og2:276,142<' }, m: 'l reach .0.6 show/tortepiece .0.3 =12 drink/tortepiece heart .1 drink/tortepiece .0.6 +choc look/- .0.4 heart .0.8 ! shiver', chantal: 'look ! .0.8 ... cross', a: '*30 @226,143 look', b: 'look ! .1 l look', wichtig: '*92 @162,145 l reach .0.9 look ? .0.7 r +red look anger .0.6 cross anger .0.8 say:0.6 shiver' },
      1: { things: ['tortecut@og2:143,115,139+0.5', 'torte@og2:143,115,139-0.5'], m: 'l =-8 reach .0.4 show/tortepiece .0.2 r *72 carry/tortepiece @292,134 hide', chantal: 'yell .0.4 look ! .0.6 anger yell say:0.8 cross', a: 'look ? .0.6 sad', b: 'r look .0.6 l anger' },
      2: { things: ['torte@og2:143,115,139-1.2', 'tortecut@og2:143,115,139+1.2-0.7', 'tortelast@og2:143,115,139+1.9-0.8', 'empty@og2:144,115,139+2.7', thing('crumbs', 'og2', 140, 116, { depth: 139, late: 2.6 })], extras: { s: 'markus@og2:254,136< *60', k: 'salesman@og2:272,140< *60' }, m: 'l look .0.8 nod .0.8 sleep .0.6 look ! .1 shiver sad .1 again', chantal: 'yell say:1.2 ~point say:1 ~show say:0.8 look .0.4 cross', a: '*60 @160,143 reach .0.4 show/tortepiece .0.2 *46 r @236,143 drink/tortepiece heart .0.8 drink/tortepiece .0.8 again', b: '.0.3 *60 @150,146 reach .0.4 show/tortepiece .0.2 *46 r @216,146 l drink/tortepiece heart .0.8 idle/tortepiece', s: '.0.4 *60 @176,144 reach .0.4 show/tortepiece .0.3 r *46 @200,142 drink/tortepiece heart .0.8 drink/tortepiece', k: '.0.6 *64 @154,147 reach .0.4 show/tortepiece .0.2 r *50 @254,147 l drink/tortepiece .0.8 cheer/tortepiece' }
    }
  },
  sq_cake_2a: {
    things: ['tortelast@og2:697,117,136'], m: 'type .0.6 shiver sweat .0.8 look ! .0.6 shiver .0.6 scratch .0.4 again',
    after: {
      0: { view: { x: 652, z: 1.75, y: 106 }, things: ['tortelast@og2:697,117,136', OVERDESK, thing('seat', 'og2', 690, 132, { depth: 132, late: 3.6, gone: ['muellerChair'], way: [[3.6, 690], [6.4, 592]] })], people: { kevin: 'og2:566,138>' }, m: `shiver .0.3 stand ${UNDER_DESK} huddle shiver sad .1 zzz:9`, kevin: '.0.4 *62 @674,137 look ? .0.7 ! .0.5 l push *34 @574,137 r idle/- cheer .0.4 ~thumbs' },
      1: { things: ['tortelast@og2:697,117,136', thing('sheets', 'og2', 728, 100, { floorY: 134, depth: 137, late: 0.6, lasts: 4 })], shake: 0.3, m: 'type ! .0.2 shiver .0.2 type .0.3 shiver .0.2 type .0.3 shiver .0.2 type .0.3 cheer heart .0.6 look ? .0.5 ~shrug .0.8 idle' }
    }
  },
  sq_cake_2b: {
    dark: 0.42, things: ['tray@og2:142,115,139', thing('crumbs', 'og2', 140, 115, { w: 20, depth: 139 })], m: 'r look .0.6 l look .0.6 =-8 inspect sweat .0.8 again',
    after: {
      0: { view: { x: 212, z: 1.75 }, dark: { og2: [0, 1.9, 0.42] }, things: ['tray@og2:142,115,139-0.6', 'tray@og2:142,115,139+2.9', thing('glow', 'og2', 20, 24, { w: 270, h: 112, col: '255,250,220', a: 0.12, steady: true, depth: 700, late: 1.9 })], people: { wichtig: 'og2:300,134<' }, extras: { c: 'consultant@og2:316,140<' }, m: 'l =-8 reach .0.3 show/tray .0.3 drink/tray heart .0.6 drink/tray .0.3 +cream r ! .0.8 push/tray .0.4 idle/- shiver sweat .1 sleep sad', wichtig: '.1.2 *60 @262,136 ! .0.8 look ... .0.8 say:0.8 cross sad .1.4 r *24 @300,134 hide', c: '.1.4 *60 @280,141 look ? .1.6 r &wichtig look .0.8 l look ... .1.2 r *24 @310,140 hide' },
      1: { things: ['tray@og2:142,115,139'], m: 'r @184,126 l reach .0.6 look/cookie ? .0.6 drink/cookie .0.6 shiver/cookie sad .0.6 drink/cookie .0.5 shiver/- .0.6 sleep' }
    }
  },
  sq_cake_2c: {
    things: [], m: 'look .0.6 sweat .0.8 shiver .0.6 again', wichtig: 'cross say:1 .0.4 ~point say:0.8 ... .0.6 again',
    after: {
      0: { m: 'shrug say:0.6 .1.2 ! .0.6 sleep sad', wichtig: '.0.8 cheer say:0.8 ~show/phone say:0.6 ~point say:0.6 cross' },
      1: { shots: ['og5:712,110,2+0-7'], things: ['torte@og5:720,121,136+2.7-1', 'tortecut@og5:720,121,136+3.7', thing('dust', 'og5', 698, 108, { w: 16, much: 0.5, late: 1.5, lasts: 1.2, depth: 700 })], m: 'hide ^-60,2 back *52 carry/pinkbox =-8 .0.2 show/torte .0.9 push/torte .0.4 idle/- ~point .0.4 idle money .0.8 cheer', wichtig: 'look .2.4 ! .0.6 reach .0.4 drink/tortepiece heart .0.8 cheer/- say:0.8 ~thumbs' }
    }
  },
  // ---------- the stolen biscuits ----------
  sq_fire_2b: {
    things: ['cookies@og2:698,117,136'], m: 'drink/cookie .0.6 look/cookie .0.4 drink/cookie .0.4 look/- ! .0.8 shiver sweat .0.5 again',
    after: {
      0: { things: ['cookies@og2:698,117,136-1.6', thing('crumbs', 'og2', 697, 117, { w: 14, depth: 136, late: 0.8 })], m: 'reach .0.2 drink/cookie .0.2 reach .0.2 drink/cookie .0.2 reach .0.2 drink/cookie .0.4 shiver/- sweat .0.6 scratch .0.5 sleep zzz' },
      1: { view: { x: 650, z: 1.8 }, things: [thing('crumbs', 'og2', 697, 117, { w: 14, depth: 136 }), 'cookies@og2:622,117,134+1.6'], people: { kevin: 'og2:584,138>' }, m: 'stand carry/biscuits *46 @636,139 l push/biscuits .0.5 r idle/- *46 @690,132 sit type note', kevin: 'l phoneup/phone .2.6 r look ? .0.6 ! yell say:0.9 shiver sweat .0.8 again' }
    }
  },
  // ---------- the stick marked SECRET ----------
  sq_usb_1: {
    things: ['usbstick@og2:462,139,139'], view: { x: 440, z: 2 }, m: 'r look ? .0.8 l look .0.5 r =8 inspect .0.8 =0 scratch .0.6 again',
    after: {
      0: { things: [pic('usbstick', 'og2', 462, 139, { depth: 139, way: [[0.7, 462], [1.5, 530]], lasts: 1.6 })], m: 'r =10 look .0.2 kick .0.5 idle .0.3 clap note .0.4 *30 =-20' },
      1: { things: ['usbstick@og2:462,139,139-0.9'], m: 'l look .0.3 r *34 =20 reach .0.4 show/usb .0.4 push/usb .0.3 idle/- l *26 =-10 lean note' },
      2: { shots: ['eg:440,112,1.9+0.1-9'], things: [], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:462,138<' }, m: 'hide', me: 'push/usb say:0.6 .0.5 idle/- .0.8 look ? .0.6 scratch sweat', gabi: 'look .0.8 ! reach .0.3 show/usb heart say:0.8 look/usb .0.5 push/usb .0.4 type/- .0.8 look .0.5 type' }
    }
  },
  sq_usb_2a: {
    m: 'look/usb .0.8 show/usb ? .0.8 look/usb .0.6 scratch/usb .0.5 again',
    after: {
      0: { things: [ZOOM('vampirenovel', { late: 1.4 })], m: 'push/usb .0.5 tinker/computermouse .0.5 look/- .0.6 ! .0.8 look ? .0.6 cheer money' },
      1: { m: 'push/usb .0.5 type/- .0.8 look .0.6 reach .0.3 show/usb .0.5 push/usb .0.4 idle/- ~shrug' }
    }
  },
  sq_usb_2b: {
    view: { x: 436, z: 1.95 }, things: [thing('zap', 'eg', 448, 104, { depth: 136 }), thing('note', 'eg', 470, 80, { depth: 1 }), thing('disco', 'eg', 430, 60, { w: 60 })], people: { mueller: 'eg:470,140<' }, m: 'look ? .0.8 scratch .0.6 again', gabi: 'r wave/- ! .0.5 shiver sweat .0.5 ~point .0.5 yell say:0.6 again',
    after: {
      0: { m: 'l cheer say:0.8 ~shrug .0.4 cheer .0.6 r *28 @540,138 hide', gabi: 'look ? .0.8 ! yell .0.6 anger cross .0.8 type shiver .0.8 again' },
      1: { things: [thing('zap', 'eg', 448, 104, { depth: 136, lasts: 1.6 }), thing('disco', 'eg', 430, 60, { w: 60, lasts: 1.7 }), thing('zap', 'eg', 452, 130, { depth: 141, late: 1.5, lasts: 0.6 })], m: '*40 @452,142 crawl reach .0.6 push/cable .0.8 stand idle/- .0.6 reach .0.3 show/cookie .0.4 drink/cookie heart', gabi: 'shiver .1.8 sleep .0.6 heart say:0.6 push/cookie .0.5 idle/- ~thumbs' }
    }
  },
  // ---------- the man from Print & Pray ----------
  sq_printer_2a: {
    view: { x: 424, z: 1.95 }, people: { mueller: 'og2:438,137<' }, extras: { d: 'leaser@og2:404,137>' }, m: 'look ? .0.8 ~shrug .0.8 cross .0.8 again', d: 'show/cyantoner say:1.2 .0.4 cheer/cyantoner say:0.8 .0.3 look/cyantoner ... .0.6 again',
    after: {
      0: { view: { x: 418, z: 1.75 }, things: [thing('noprinter', 'og2', 398, 121, { depth: 1, late: 1, gone: ['printer'] }), thing('handtruck', 'og2', 392, 145, { depth: 146, late: 1, way: [[1.4, 392], [6.4, 292]] })], extras: { a: 'clerk1@og2:478,138<', b: 'clerk2@og2:498,135<' }, m: 'l *30 =16 look .1.8 ~shrug .0.8 r look .0.5 ~shrug .0.8 heart cross', d: 'look/- say:0.3 *70 @434,143 l push/- .0.2 *20 @334,143 hide', a: 'look .1.4 ! .0.6 l look ? .0.7 r look .0.4 l anger cross say:0.8 again', b: 'look ? .1.2 sad .0.8 ~point .0.6 again' },
      1: { m: 'show/toner say:0.7 push/toner .0.4 idle/- .1.6 heart ~thumbs', d: 'show/cyantoner .0.4 look/- .0.6 reach .0.3 drink/toner .0.6 look/toner ... .0.5 drink/toner .0.6 nod/toner say:0.8 ~point/toner say:0.6 look/toner' }
    }
  },
  sq_printer_2c: {
    view: { x: 430, z: 2 }, things: [thing('printhub', 'og2', 398, 121, { depth: 1, gone: ['printer'], replaces: 'path_printer_smash' })], m: '=-12 r look ? .0.8 reach .0.4 ... .0.5 cross .0.6 again',
    after: {
      0: { things: [thing('printhub', 'og2', 398, 121, { depth: 1, paid: true, gone: ['printer'], replaces: 'path_printer_smash' }), thing('banknotes', 'og2', 404, 120, { w: 40, late: 0.8, lasts: 2, depth: 700 })], line: { floor: 'og5', x: 748, y: 126, w: 110 }, people: { wichtig: 'og5:748,126< sit' }, m: 'r =-10 push/card .0.6 push/- .0.5 look .0.8 reach .0.3 show/paper cheer/paper heart', wichtig: 'look/phone .0.8 ! .0.5 shiver/phone sweat .0.8 yell/phone say:0.6 shiver/phone .0.6 again' },
      1: { things: [thing('printhub', 'og2', 398, 121, { depth: 1, gone: ['printer'], replaces: 'path_printer_smash' }), thing('sign', 'og2', 415, 114, { text: ['DEFEKT', 'BROKEN'], col: '#c0392b', depth: 125, late: 1 })], extras: { a: 'clerk2@og2:474,136<' }, m: 'r =-8 push/paper .0.6 idle/- .0.4 &a ~show/pen say:0.6 .0.5 l *30 @310,136 hide', a: 'look ? .1.6 scratch .0.6 look/pen .0.6 sad' }
    }
  },
  // ---------- Erna's lucky mouse, and Bello ----------
  sq_investigation: {
    view: { x: 412, z: 1.9, y: 110 }, extras: { e: 'erna@eg:372,142<' }, things: [BELLO(414, 151, { floor: 'eg', does: 'lie' }), pic('basket', 'eg', 446, 152, { depth: 152 })], people: { mueller: 'eg:346,143>' }, m: 'look .0.8 look ? .0.6 scratch .0.6 again', e: 'shiver sad .0.6 say:1 ~point .0.5 sleep sad .0.6 again',
    after: {
      0: { things: [BELLO(474, 151, { floor: 'eg', does: 'sit', growls: true }), pic('basket', 'eg', 446, 152, { depth: 152 })], m: '*80 @436,151 knees reach .0.5 show/shoe .0.3 reach/- .0.5 show/stuffedmouse ! .0.4 stand l *50 @394,150 push/stuffedmouse .0.5 idle/- shiver', e: 'r look .3 ! .0.5 cheer/stuffedmouse heart .0.8 clap/- .0.6 cheer/stuffedmouse heart' },
      1: { things: [BELLO(424, 151, { floor: 'eg', does: 'sit', wags: true }), pic('basket', 'eg', 456, 152, { depth: 152 })], people: { wichtig: 'eg:300,142>' }, m: '*80 @400,152 crawl yell say:0.4 .0.2 yell say:0.4 .0.6 look heart .0.6 yell say:0.4 .0.6 shiver sweat', e: 'r look ? .0.8 ... .0.8 scratch .0.6 again', wichtig: '.0.9 *40 @342,143 look ? .0.6 ~point say:0.8 .0.6 l *30 @306,142 again' },
      2: { things: [BELLO(414, 151, { floor: 'eg', does: 'lie' }), pic('basket', 'eg', 446, 152, { depth: 152 })], m: 'l *90 @304,141 hide .0.4 back r *80 @348,143 show/stuffedmouse say:0.5 push/stuffedmouse .0.4 idle/- ~shrug', e: 'look .1.6 ? .0.6 look/stuffedmouse sad .0.8 show/stuffedmouse .0.6 look/stuffedmouse sad .0.8 nod/stuffedmouse' }
    }
  },
  sq_investigation_2a: {
    view: { x: 424, z: 2 }, things: [BELLO(400, 91, { does: 'lie', growls: true, dir: 1, depth: 126 })], people: { mueller: 'og2:448,134<' }, m: 'look .0.6 =-10 reach .0.2 ! shiver .0.3 =0 cross .0.8 again',
    after: {
      0: { view: { x: 450, z: 1.8 }, things: [BELLO(400, 91, { does: 'lie', dir: 1, depth: 126, lasts: 1 }), BELLO(424, 142, { does: 'run', dir: 1, depth: 142, late: 1, way: [[1, 408], [1.8, 470], [2.4, 452], [3.4, 530], [5, 640]] }), thing('reddot', 'og2', 452, 139, { w: 14, h: 3, late: 0.6, way: [[0.6, 452], [1.8, 496], [2.4, 474], [3.4, 560], [5, 660]] })], m: 'r ~point/pen .0.4 point/pen .2.6 l =-10 reach/- .0.5 show/paper heart' },
      1: { things: [BELLO(400, 91, { does: 'lie', growls: true, dir: 1, depth: 126, lasts: 1.6 }), BELLO(400, 91, { does: 'lie', wags: true, dir: 1, depth: 126, late: 1.6 })], people: { wichtig: 'og2:500,134<' }, m: 'l ~point say:0.6 r *50 =22 l ~point .1.4 look ... .0.8 sleep sad .0.6 cross', wichtig: '.0.3 *62 @434,135 heart cheer say:0.6 wave heart say:0.8 .0.5 wave note say:1 .0.4 again' },
      2: { things: [BELLO(400, 91, { does: 'lie', dir: 1, depth: 126, lasts: 2 }), 'donut1@og2:428,142,142+1.8-1.7', BELLO(404, 143, { does: 'sit', dir: 1, wags: true, depth: 144, late: 2 })], m: 'show/donut .1.5 push/donut .0.3 idle/- .0.8 heart =-10 reach .0.4 show/paper ~thumbs/paper' }
    }
  },
  sq_investigation_2b: {
    things: [BELLO(714, 146, { does: 'sit', wags: true }), 'loafer@og2:698,145,146'], m: 'r look ? .0.8 ! .0.5 l look sweat .0.6 r shiver .0.5 again',
    after: {
      0: { things: [BELLO(714, 146, { does: 'sit', wags: true, lasts: 1.6 }), BELLO(714, 146, { does: 'run', dir: 1, late: 1.6, lasts: 1.2, way: [[1.6, 714], [2.8, 800]] }), BELLO(790, 146, { does: 'run', late: 3.2, lasts: 1.3, shoe: true, way: [[3.2, 800], [4.5, 716]] }), BELLO(716, 146, { does: 'sit', wags: true, late: 4.5 }), 'loafer@og2:698,145,146', 'loafer@og2:686,146,147+4.5'], m: 'r reach heart .1.2 ~thumbs .0.8 look ? .0.8 ! .0.5 shiver sweat .0.6 again' },
      1: { things: [BELLO(714, 146, { does: 'sit' }), thing('doorleaf', 'og5', 516, 121, { col: '#6b4526', lit: '#8a5a3a', depth: 140, dir: -1 }), 'loafer@og5:508,144,145+4.7'], shots: ['og5:470,110,1.9+2.6-9'], people: { wichtig: 'og5:470,126<' }, extras: { me: 'mueller@og5:424,140> hidden' }, dark: { og5: [2.4, 99, 0.55] }, m: 'reach .0.3 wash/shoe sweat .0.6 look/shoe .0.3 wash/shoe .0.6 hide', wichtig: 'hide', me: '.2.6 back carry/shoe *46 @494,141 look/shoe .0.2 push/shoe .0.4 l idle/- look .0.3 *60 @410,140 hide' },
      2: { things: [BELLO(714, 146, { does: 'sit' , lasts: 2 }), pic('loafer', 'og2', 698, 145, { depth: 146, lasts: 2.4, way: [[0.5, 698], [1.1, 650]] }), BELLO(714, 146, { does: 'run', late: 2, lasts: 1, way: [[2, 714], [2.7, 652]] }), BELLO(660, 146, { does: 'run', dir: 1, shoe: true, late: 3, lasts: 1, way: [[3, 656], [4, 712]] }), BELLO(714, 146, { does: 'sit', wags: true, late: 4 }), 'loafer@og2:698,145,146+4'], m: 'l kick .0.6 idle note .1.6 r look ? .0.6 ! .0.5 sleep sad' }
    }
  },
  sq_investigation_2c: {
    things: [BELLO(668, 126, { floor: 'ug', does: 'pee' }), thing('puddle', 'ug', 694, 125, { w: 12, col: '230,210,90', late: 1 })], m: 'r ! .0.4 yell .0.5 shiver sweat .0.6 again',
    after: {
      0: { things: [BELLO(668, 126, { floor: 'ug', does: 'pee', lasts: 0.4 }), BELLO(668, 128, { floor: 'ug', does: 'run', dir: 1, late: 0.4, lasts: 0.6, way: [[0.4, 668], [1, 708]] }), BELLO(708, 134, { floor: 'ug', does: 'sit', late: 1 }), thing('puddle', 'ug', 690, 132, { w: 18, col: '230,210,90', late: 0.6 })], m: 'r *110 @682,130 ground shiver ! +soaked .0.8 sad .0.5 stand look .0.5 ~thumbs .0.4 shiver' },
      1: { things: [BELLO(668, 126, { floor: 'ug', does: 'pee', lasts: 0.8 }), BELLO(668, 134, { floor: 'ug', does: 'run', late: 0.8, lasts: 2, way: [[0.8, 668], [2.8, 552]] }), thing('puddle', 'ug', 692, 127, { w: 14, col: '230,210,90', lasts: 5.4 })], m: 'r clap yell .0.2 clap yell .0.5 l look .0.8 r *50 @678,131 mop/mop .2.4 sweat .1 again' },
      2: { things: [BELLO(668, 126, { floor: 'ug', does: 'pee' }), thing('puddle', 'ug', 694, 125, { w: 12, col: '230,210,90' }), thing('zap', 'ug', 690, 104, { late: 1.2, lasts: 3, depth: 126 }), thing('smoulder', 'ug', 690, 92, { late: 2, depth: 126, much: 0.5 }), thing('dead', 'ug', 686, 0, { depth: 124, late: 2.4 })], m: 'r phoneup/phone .1.6 cheer/phone ! .0.6 phoneup/phone heart .1 shiver/phone .0.6' }
    }
  },
  // ---------- the camera for whoever goes home early ----------
  sq_loose_cable_2b: {
    view: { x: 416, z: 2 }, people: { mueller: 'og2:436,138<' }, extras: { s: 'security@og2:402,138<' }, m: 'look .0.6 scratch .0.6 idle sweat .0.8 again', s: 'look/seccam ? .0.7 l ~point/seccam .0.6 look/seccam .0.5 r show/seccam say:1.2 .0.3 shrug/seccam .0.6 again',
    after: {
      0: { m: '~shrug say:0.8 .1 ~point say:0.6 .0.8 cross heart', s: 'show/seccam .0.6 look/seccam ... .0.5 sleep/seccam sad .0.8 push/seccam .0.4 idle/- say:0.6 l *26 @392,144 @330,144 hide' },
      1: { things: [pic('camera', 'og2', DOOR_CAMERA.x, DOOR_CAMERA.y, { depth: 1, late: 3.6 }), 'ladder@og2:538,136,130+2.8-2'], view: { x: 486, z: 1.6, y: 96 }, m: 'show/cable say:0.5 push/cable .0.4 idle/- .1.2 r look ! .1.2 look ? .0.6 shiver sad .0.6 sleep', s: 'look/seccam .0.6 ! reach/seccam .0.3 heart carry/seccam *64 @534,139 reach/seccam .0.3 cheer/seccam .0.8 cheer/- .0.4 idle ~thumbs say:0.6 .0.4 cross' }
    }
  },
  // ---------- the parcel without a beginning ----------
  sq_package_open_1: {
    things: [thing('tapedbox', 'og2', 700, 117, { depth: 136 })], m: 'r look .0.5 scratch ? .0.6 reach .0.5 shiver .0.4 cross .0.6 again',
    after: {
      0: { things: [thing('tapedbox', 'og2', 700, 117, { depth: 136, lasts: 0.9 }), thing('shards', 'og2', 636, 96, { late: 1.3, depth: 140 }), thing('tapedbox', 'og2', 628, 134, { depth: 138, burst: true, late: 1.3 })], shake: 0.3, m: 'stand carry/box .0.3 l yell/box .0.3 kick/- .0.4 look ! .0.6 heart nod .0.6 ~shrug' },
      1: { things: [thing('tapedbox', 'og2', 700, 117, { depth: 136, burst: true, late: 1.8 }), thing('tapedbox', 'og2', 700, 117, { depth: 136, lasts: 1.8 }), 'mats@og2:722,117,137+2.4', thing('stink', 'og2', 720, 106, { late: 2.6, depth: 138 })], m: 'look/driver .0.4 tinker/driver .1.2 reach/- .0.4 show/papers .0.5 push/papers .0.3 idle/- sad shiver .0.6 again' },
      2: { things: [thing('tapedbox', 'og2', 700, 117, { depth: 136, lasts: 2.2 }), thing('tapedbox', 'og2', 700, 117, { depth: 136, burst: true, late: 2.2 }), 'blackbox@og2:724,117,137+2.8'], shake: 0.15, m: 'show/key .0.3 tinker/key .0.5 shiver/key .0.4 tinker/key .0.5 shiver/key .0.4 look/key ? .0.6 sad push/- .0.4 reach idle ~shrug' }
    }
  },
  sq_package_open_2a: {
    things: ['mats@og2:722,117,137', thing('stink', 'og2', 706, 104, { w: 34, depth: 138 }), thing('stink', 'og2', 660, 96, { w: 22, depth: 700 })], m: 'look .0.6 shiver .0.5 ~shrug .0.6 again', chantal: 'shiver .0.4 ~show .0.4 say:0.8 ? scratch .0.6 again',
    after: {
      0: { view: { x: 620, z: 1.7 }, things: ['mats@og2:722,117,137-0.8', thing('stink', 'og2', 590, 100, { w: 60, depth: 700 }), 'mat@og2:622,117,134+2'], people: { kevin: 'og2:600,130> sit' }, m: 'stand carry/papers *36 @650,140 push/papers .0.4 *36 l @624,142 push/papers .0.4 r idle/- ~thumbs .0.4 cheer .0.6 clap', chantal: '.1 show/paper .0.5 cheer/paper .0.6 shiver/paper heart .0.4 again', kevin: 'look .1.8 show/paper .0.4 cheer/paper .0.6 shiver/paper note .0.5 again' },
      1: { things: [thing('matfort', 'og2', 708, 117, { depth: 138 }), thing('stink', 'og2', 704, 92, { w: 34, depth: 139 })], m: 'reach .0.6 tinker .0.8 sleep heart .0.8 look .0.5 again', chantal: 'shiver .0.5 l *44 =-44 r look ... .0.6 cross' },
      2: { things: ['mats@og2:722,117,137-3.4'], line: { floor: 'eg', x: 640, y: 150, w: 120 }, extras: { s: 'security@eg:640,152<' }, m: 'stand *34 @716,134 r push/papers .0.3 push/- .0.3 push/papers .0.3 push/- .0.3 push/papers .0.3 cheer/- .0.6 idle', chantal: 'look .0.8 ~thumbs', s: 'look .0.6 ! shiver .0.4 r look .0.3 yell say:0.6 ~point .0.4 shiver .0.5 again' }
    }
  },
  sq_package_open_2b: {
    view: { x: 450, z: 1.95 }, things: [thing('crumbs', 'og2', 448, 143, { w: 26, cols: TONER, depth: 100 }), thing('crumbs', 'og2', 470, 142, { w: 34, cols: TONER, depth: 100 })], m: '^34 l carry/box *14 =0 look/box ? .0.6 r look/box ! .0.8 look/key sad .0.8 show/key .0.8 look/key .0.6 again',
    after: {
      0: { view: { x: 490, z: 1.9 }, things: [thing('crumbs', 'og2', 448, 143, { w: 26, cols: TONER, depth: 100 }), thing('crumbs', 'og2', 470, 142, { w: 34, cols: TONER, depth: 100 }), 'blackbox@og2:500,139,139+0.8'], m: 'r carry/box *36 @506,136 idle/- .0.2 @520,132 push/key .0.6 shiver/key ! .0.4 look/- .0.6 sad .0.4 kick .0.5 sleep' },
      1: { things: [thing('cloud', 'og2', 452, 112, { r: 24, cols: ['#23262d', '#4a4f5a'], late: 0.9, lasts: 2.2, depth: 700 }), thing('puddle', 'og2', 444, 141, { col: '30,32,42', w: 56, depth: 100, late: 1 }), thing('crumbs', 'og2', 470, 142, { w: 34, cols: TONER, depth: 100 })], people: { wichtig: 'og2:334,140> hidden' }, m: 'r shiver/box .0.3 shiver/box .0.5 +soot idle/- ! .1 look ... .0.6 shiver sad', wichtig: '.1.4 back *46 @408,140 r look ! .0.4 say:0.8 ~point ? .0.6 cross anger' },
      2: { view: { x: 424, z: 1.9 }, things: [thing('crumbs', 'og2', 412, 143, { w: 34, cols: TONER, depth: 100, late: 0.5 }), thing('crumbs', 'og2', 448, 143, { w: 26, cols: TONER, depth: 100 })], m: 'l carry/box *52 @404,130 r push/box .0.8 idle/- .0.3 show ! .0.6 shiver .0.5 ~thumbs sweat' }
    }
  },
  sq_package_open_2c: {
    things: [thing('snippets', 'og2', 732, 139, { w: 30, n: 12, inks: ['#cfe8f2', '#9fc6e0', '#f4f4ef'], depth: 140 })], m: 'look sweat .0.6 ~point .0.8 look .0.6 again', wichtig: 'cheer say:0.8 look ? .0.8 ~show .0.5 again',
    after: {
      0: { m: 'l say:1 ~show .0.4 say:0.8 nod .0.6 heart', wichtig: 'look .1.4 ! nod .0.6 cheer say:0.6 l *28 @560,134 hide' },
      1: { things: [thing('snippets', 'og2', 732, 139, { w: 30, n: 12, inks: ['#cfe8f2', '#9fc6e0', '#f4f4ef'], depth: 140, lasts: 0.8 })], m: 'reach .0.4 tinker/tape .1.2 l show/potatotape .0.4 push/potatotape say:0.6 idle/- sweat', wichtig: 'look ? .2 reach .0.3 look/potatotape .0.6 push/potatotape .0.3 cheer/potatotape say:0.8 heart' },
      2: { things: [thing('snippets', 'og2', 732, 139, { w: 30, n: 12, inks: ['#cfe8f2', '#9fc6e0', '#f4f4ef'], depth: 140, lasts: 0.8 })], m: 'reach .0.4 l push/box say:0.8 idle/- ~thumbs', wichtig: 'look .1 scratch ? .0.8 carry/box .0.6 nod/box l *20 @560,134 hide' }
    }
  },
  // ---------- the shelf, and the forms ----------
  sq_shelf_2a: {
    view: { x: 820, z: 1.95 }, things: [TIEDSHELF], extras: { i: 'auditor@ug:850,130< write/clipboard' }, m: 'r look .0.8 scratch sweat .0.6 again', i: 'look/clipboard .0.5 write/clipboard say:1 .0.6 show/clipboard say:0.8 .0.3 write/clipboard .0.8 cross/clipboard .0.5 again',
    after: {
      0: { m: 'r cross say:1 ~point .0.6 nod', i: 'look/clipboard ? .1 ... .0.6 say:0.6 write/clipboard .0.8 show/clipboard nod/clipboard' },
      1: { things: [TIEDSHELF, pic('papers', 'ug', 800, 139, { depth: 139 })], m: 'l look/phone ? .0.8 write/paper .1 look/phone .0.5 write/paper .1 r push/paper .0.5 idle/- sleep sad', i: 'cross/clipboard .3.4 reach/clipboard .0.4 push/paper .0.4 look/clipboard nod/clipboard say:0.5' }
    }
  },
  sq_shelf_2b: {
    view: { x: 820, z: 1.95 }, things: [BOREHOLE], extras: { f: 'blaschke@ug:858,130<' }, m: 'r look .0.8 shrug .0.6 sweat again', f: 'point say:0.8 yell say:0.6 ~show/letter .0.6 cross anger .0.6 again',
    after: {
      0: { m: 'r point say:0.8 cheer say:0.6 cross', f: 'look ? .0.8 scratch .0.6 ... .0.5 say:0.6 ~show/paper' },
      1: { things: [thing('wallhole', 'ug', 846, 84, { depth: 125, small: true, lasts: 1.4 }), thing('note', 'ug', 846, 84, { depth: 125, col: '#f4f4ef', late: 2.6 })], shake: 0.1, m: 'r =16 tinker/driver .0.8 reach/- .0.4 push/candy .0.4 write/pen .0.8 =0 idle/- ~shrug say:0.6', f: 'look ? .2.4 inspect .0.6 scratch ? .0.8' }
    }
  },
  sq_shelf_2c: {
    view: { x: 820, z: 1.95 }, things: [thing('tape', 'ug', 792, 139, { w: 62, depth: 127 })], m: 'r look/paper .0.6 scratch/paper ? .0.8 l look .0.4 r look .0.4 sleep sad .0.6 again',
    after: {
      0: { things: [thing('tape', 'ug', 792, 139, { w: 62, depth: 127, lasts: 3.4 }), thing('crumbs', 'ug', 796, 140, { w: 40, cols: ['#e0453a', '#f4f4ef'], depth: 100, late: 4.6 })], people: { wichtig: 'ug:724,138>' }, m: 'l look/paper say:0.8 .1.4 look ... .0.8 ! .0.5 cheer heart', wichtig: '*46 @784,138 look ... .0.6 say:0.6 .0.1 *60 @788,138 reach .0.25 push/barriertape anger .0.4 show/barriertape .0.5 push/- .0.4 idle ~point say:0.6 cross' },
      1: { shots: ['eg:440,112,1.9+0.6-2.8', 'eg:130,112,1.9+2.8-5', 'ug:820,112,1.9+5-11'], extras: { r1: 'mueller@eg:500,142< *64', r2: 'mueller@eg:196,140< hidden *64' }, m: '*64 @772,134 hide .4 back *18 @820,134 look/paper ? .0.6 loop huddle sad shiver .0.8 again', r1: '.0.3 @440,142 .0.6 ~show/paper .0.3 *64 @340,142 hide', r2: '.2.6 back @140,140 ~show/paper .0.5 @60,140 hide' },
      2: { things: [thing('billy', 'ug', BILLY.x, BILLY.y, { depth: 140, late: 2 })], dark: { ug: [0, 99] }, m: 'r =18 tinker/hammer .0.5 push/hammer .0.3 tinker/hammer .0.6 push/hammer .0.4 =0 look/- .0.4 money .0.5 cross heart' }
    }
  },
  // ---------- free to a good home ----------
  sq_loot_crate_1: {
    things: [FREEBOX()], m: 'r look ? .0.8 =10 inspect .0.8 =0 l look .0.5 again',
    after: {
      0: { things: [FREEBOX({ out: 'ball' })], m: 'r =12 reach .0.5 tinker .0.5 show/ball ! .0.6 shiver/ball .0.4 push/ball .0.3 push/ball .0.3 ~thumbs/ball' },
      1: { things: [FREEBOX({ out: 'tape' }), thing('sparkle', 'og2', 476, 114, { w: 10, h: 10, lasts: 1, depth: 143 })], m: 'r =12 reach .0.6 show/tape ! .0.5 cheer/tape heart .0.8 idle/tape' },
      2: { things: [FREEBOX({ out: 'book' }), thing('dust', 'og2', 484, 118, { w: 16, much: 0.3, late: 1.2, lasts: 2 })], m: 'r =12 reach .0.5 push .0.3 tinker sweat .0.4 show/manual .0.6 look/manual heart .0.6 nod/manual' },
      3: { things: [FREEBOX({ out: 'cable' }), thing('cablepile', 'og2', 466, 122, { w: 26, depth: 143, late: 0.6, lasts: 1.8 })], m: 'r =12 reach .0.4 tinker/cable .0.5 push/cable sweat .0.5 shiver/cable .0.4 tinker/cable .0.4 cheer/cable .0.6 show/cable' }
    }
  },
  sq_loot_crate_2: {
    m: 'look ? .0.8 scratch .0.6 again', egon: 'cheer say:1 ~show/disk .0.5 ~show/papers say:0.8 look ? .0.6 again',
    after: {
      0: { m: 'look .0.3 ~shrug say:0.6 .0.6 sweat', egon: 'look .0.8 ... sad .0.6 say:0.6 l *16 @340,136 hide' },
      1: { shots: ['ug:170,112,1.9+2.2-10'], extras: { me: 'mueller@ug:206,136<', e2: 'egon@ug:168,136>' }, things: [thing('boxes', 'ug', 222, 139, { n: 4, high: 2, depth: 131 }), 'oldmonitor@ug:122,139,131', 'papers@ug:186,139,139'], m: 'nod say:0.5 l *36 @312,136 hide', egon: 'cheer heart .0.6 l *36 @312,134 hide', me: 'r reach .0.5 l show/disk .0.6 look/disk .0.4 r reach/- .0.4 l show/papers .0.6 nod/- again', e2: 'look .0.6 cheer heart say:0.8 ~point .0.5 clap .0.6 again' }
    }
  },
  // ---------- the boss's old chair ----------
  sq_chair_1: {
    things: ['bosschair@og2:460,139,140', thing('boxes', 'og2', 490, 139, { n: 1, depth: 139 })], m: 'r look .0.6 =6 reach .0.5 ! .0.4 =0 scratch .0.6 again',
    after: {
      0: { shots: ['og2:690,112,2+3-9'], things: [pic('bosschair', 'og2', 460, 139, { depth: 140, way: [[0.7, 460], [3, 534]], lasts: 3 }), thing('boxes', 'og2', 490, 139, { n: 1, depth: 139 }), pic('bosschair', 'og2', 677, 139, { depth: 131, late: 3, gone: ['muellerChair'] })], extras: { me: 'mueller@og2:664,139> hidden' }, m: 'r *34 =10 push sweat .0.3 @518,136 hide', me: '.3.4 back tinker/tape .1.2 push/tape .0.6 idle/- .0.3 *40 @690,132 sit lean heart note' },
      1: { shots: ['og2:690,112,2+3.4-9'], things: ['bosschairbare@og2:460,139,140+1.8', 'bosschair@og2:460,139,140-1.8', thing('boxes', 'og2', 490, 139, { n: 1, depth: 139 })], extras: { me: 'mueller@og2:668,141> hidden' }, m: 'r =4 kneel tinker/driver .1.2 stand show/rollers .0.5 look/rollers heart .0.3 r *70 @522,143 hide', me: '.3.4 back kneel push/rollers .0.6 tinker/driver .1.2 push/driver .0.5 stand idle/- cheer heart .0.5 @690,132 sit lean note' },
      2: { view: { x: 436, z: 2 }, things: ['bosschair@og2:460,139,140', thing('boxes', 'og2', 490, 139, { n: 1, depth: 139 })], m: '~shrug .0.3 l *26 =-22 .0.2 *12 =-34 ! .0.4 shiver sad .0.6 scratch .0.6 =-38 shiver .0.6 sleep sad' }
    }
  },
  sq_chair_2: {
    view: { x: 690, z: 2 }, things: [], people: { kevin: 'og2:600,130> sit type' }, m: 'sleep heart .0.8 l sleep .0.6 r sleep .0.6 look ? .0.6 scratch .0.5 again',
    after: {
      0: { m: 'look .0.3 scratch .0.5 tinker .0.8 look/paper ? .0.4 tinker/- .0.6 sad sleep' },
      1: { m: 'l cheer .0.3 r cheer .0.3 l yell say:0.4 r cheer .0.3 l cheer heart .0.3 r yell say:0.4 sleep heart' }
    }
  },
  // ---------- Egon's lighter ----------
  sq_janitor_talk: {
    view: { x: 536, z: 2 }, m: 'look .0.8 ... .0.6 again', egon: 'r tinker/cigarette .0.6 shiver/cigarette anger .0.5 yell/cigarette say:0.6 tinker/cigarette .0.6 again',
    after: {
      0: { things: [thing('smoulder', 'eg', 524, 112, { much: 0.12, late: 1, depth: 700 })], m: 'l push/torch .0.8 idle/- .0.8 look ! .0.6 nod say:0.5', egon: 'look/cigarette .0.6 drink/cigarette heart .0.8 idle/cigarette say:1.2 ~point/cigarette .0.4 look .0.4 ~shrug/cigarette' },
      1: { m: 'nod .0.4 r *40 @620,140 hide', egon: 'look .0.8 ~shrug/cigarette .0.4 tinker/cigarette .0.8 yell/cigarette anger .0.8 again' }
    }
  },
  // ---------- tax return 1990 ----------
  sq_archive_find: {
    view: { x: 820, z: 2 }, m: 'r reach .0.5 show/folder ? .0.6 look/folder .0.6 ! .0.8 look/folder .0.8 again',
    after: {
      0: { things: [thing('snippets', 'ug', 822, 139, { w: 10, n: 4, inks: ['#f49ac8', '#e0577a', '#f49ac8', '#ffffff'], late: 1.4 })], m: 'look/folder .0.3 reach .0.3 show/chocolate .0.4 drink/chocolate heart .0.8 shiver .0.4 push/folder .0.5 idle/- note' },
      1: { things: [thing('dust', 'ug', 836, 104, { w: 12, much: 0.4, late: 0.8, lasts: 2, depth: 126 })], m: 'look/folder ... .0.6 push/folder .0.6 idle/- nod .0.6 l lean note' }
    }
  },
  sq_archive_find_2a: {
    view: { x: 548, z: 2 }, m: 'l look .0.6 sweat .0.8 scratch .0.6 again', gabi: 'show/tweezers .0.6 say:1 ~point/tweezers .0.5 look/tweezers .0.6 cross/tweezers say:0.6 again',
    after: {
      0: { m: 'shrug say:0.8 sad .1 nod look/paper ? .0.8', gabi: 'look/tweezers .1 push/tweezers .0.4 idle/- say:0.6 ~show/paper .0.4 ~point say:0.5 nod' },
      1: { m: 'push/coins say:0.6 .0.5 idle/- .0.8 look .0.6 sleep heart', gabi: 'look ? .0.8 yell say:1 ~show/folder .0.4 cross anger .0.5 l *34 @436,136 hide' }
    }
  },
  // ---------- the project manager at the wall ----------
  sq_sad_manager: {
    view: { x: 466, z: 2 }, extras: { p: 'petzold@og2:508,136>' }, m: '*26 =34 look ? .0.8 ~show .0.5 scratch .0.6 again', p: 'sad .1.8 ... .1.8 again',
    after: {
      0: { things: [thing('tune', 'og2', 486, 96, { late: 1.6, depth: 700 })], m: 'l look .0.1 r say:0.8 .0.5 heart nod', p: '.1 ! .0.4 l look .0.6 stand cheer heart .0.5 <10 dance heart .0.6 >4 dance .0.6 <10 dance say:0.6 nod' },
      1: { m: 'cheer say:0.6 cheer .0.4 yell say:0.5 .0.8 shiver sweat l *40 =-10 r look', p: 'sad .1 l look anger .0.8 cross say:1 .0.4 point anger .0.8 cross .0.8 r idle sad' },
      2: { m: 'r =55 reach .0.6 say:0.6 ~thumbs .0.5 =34 ~shrug', p: 'sad .0.8 shiver ! .0.5 l say:0.5 .0.3 r idle sad .1.6 sad' }
    }
  },
  // ---------- still blue about the ears ----------
  sq_toner_trap_2a: {
    m: '+tonerRims look .0.6 scratch .0.6 again', wichtig: 'cheer say:1 ~point .0.5 ~show say:0.8 clap .0.5 again',
    after: {
      0: { m: 'cross nod say:1 .0.8 reach .0.6 show/chocolate heart .0.8 drink/chocolate', wichtig: 'look .0.8 sad heart .0.5 show/chocolate .0.5 push/chocolate .0.5 idle/- ~thumbs' },
      1: { m: 'point say:0.6 ~show/money .0.8 look ? .0.8 sad sleep', wichtig: 'look .0.5 cheer say:0.8 =8 push .0.4 push .0.4 =0 ~thumbs .0.3 l *28 @560,134 hide' }
    }
  },
  sq_toner_trap_2b: {
    line: null, m: '+tonerRims look .0.8 sleep .0.6 ? .0.6 again', elster: 'stand +tonerFace wash/paper .0.8 look/paper sad .0.6 cross/- .0.8 again',
    after: {
      0: { m: 'r =8 say:0.8 .0.5 =0 cross heart', elster: 'look .0.8 ! shiver .0.6 r *52 @760,138 hide' },
      1: { m: 'cheer say:0.6 ~point .0.4 cheer heart .0.8', elster: 'look .0.6 ! cross anger .1 shiver .0.4 sleep sad' }
    }
  },
  // ---------- the meeting that needs air ----------
  sq_fresh_air: {
    view: { x: 590, z: 1.7, y: 94 }, people: { mueller: 'og1:482,140>', markus: 'og1:610,139< sit' }, extras: { a: 'clerk1@og1:568,134> sit', b: 'salesman@og1:592,134< sit' }, things: [thing('stink', 'og1', 540, 96, { w: 90, depth: 700 }), 'plate@og1:590,119,136'], m: 'look .0.5 shiver ! .0.8 cross .0.6 again', a: 'sleep .0.8 shiver .0.6 again', b: 'shiver sweat .0.8 drink/bread .0.6 again', markus: 'say:1.2 ~point .0.6 shiver sweat .0.6 again',
    after: {
      0: { m: 'shiver .0.4 *46 @400,140 hide', a: 'shiver sweat .0.8 sleep .0.6 again' },
      1: { things: [thing('wasp', 'og1', 630, WASP.y, { late: 1.2, way: [[1.2, 520], [2.6, 630], [4.2, WASP.x]], circles: true, depth: 700, replaces: 'path_wasp_chaos' }), thing('stink', 'og1', 540, 96, { w: 90, depth: 700, lasts: 2 })], m: '*40 @528,136 reach .0.6 idle .0.8 look ! .0.5 l *60 @440,140 r look shiver', a: 'look .1.2 ! shiver .0.4 huddle shiver .0.6 again', b: '.1.6 ! huddle shiver .0.6 again', markus: 'look .2.2 +swollen ! stand yell say:0.5 shiver .0.4 yell anger say:0.6 shiver .0.5 again' }
    }
  },
  sq_fresh_air_wasp: {
    view: { x: 570, z: 1.7, y: 96 }, things: [thing('wasp', 'og1', WASP.x, WASP.y, { depth: 700, circles: true, replaces: 'path_wasp_chaos' }), thing('slide', 'og1', 560, 82, { s: 'zeros' })], people: { mueller: 'og1:482,140>', wichtig: 'og1:560,141>', markus: 'og1:606,142<' }, extras: { v: 'vicechef@og1:582,143<' }, m: 'look ? .0.8 ~point .0.5 ... .0.6 again', wichtig: 'huddle shiver sweat .0.6 look .0.6 again', markus: '+swollen huddle shiver sad .0.8 again', v: 'huddle shiver .0.5 look .0.5 shiver .0.6 again',
    after: {
      0: { m: 'r *30 =24 push/key .0.6 idle/- .0.3 cross heart .0.8 drink/mug .0.8 look/mug note .0.6 cross/mug', wichtig: 'huddle look .0.8 ! yell say:0.4 shiver .0.4 again', markus: 'huddle shiver ! .0.6 yell .0.4 again' },
      1: { things: [thing('wasp', 'og1', WASP.x, WASP.y, { depth: 700, circles: true, lasts: 1.6, replaces: 'path_wasp_chaos' }), thing('slide', 'og1', 560, 82, { s: 'zeros' })], m: '*70 @536,138 r yell/folder .0.2 push/folder .0.2 push/folder .0.5 show/folder cheer/folder .0.8 loop look/folder .1 ~thumbs .1.8 again', wichtig: 'huddle shiver .1.6 look ! .0.4 clap .0.5 stand l cheer say:0.8 ~thumbs .1.2 loop look .1 nod .1.4 again', markus: 'huddle shiver .1.8 clap .0.8 look heart', v: 'huddle shiver .1.8 clap .0.6 clap' }
    }
  },
  sq_fresh_air_bio: {
    view: { x: 500, z: 1.75 }, people: { mueller: 'og1:440,140>' }, things: [thing('tape', 'og1', 462, 139, { w: 48, depth: 139 }), thing('stink', 'og1', 530, 96, { w: 60, depth: 700 })], extras: { h1: 'hazmat@og1:520,138< show/multimeter', h2: 'hazmat@og1:560,134> inspect' }, m: 'look ? .0.8 scratch .0.6 again', h1: 'show/multimeter ! .0.6 ~point/multimeter say:0.8 look/multimeter .0.6 again', h2: 'inspect .0.8 l =-20 look .0.5 r =0 again',
    after: {
      0: { m: 'shrug say:0.8 ~show/bread .0.4 .0.8 cross', h1: 'look/multimeter .0.6 ? .0.8 ... .0.5 say:0.8 ~point/multimeter .0.5 look/multimeter sleep' },
      1: { shots: ['eg:560,112,1.8+2.4-8'], extras: { o1: 'clerk1@eg:470,136> *58', o2: 'clerk2@eg:456,142> *58', me: 'mueller@eg:440,138> *64' }, m: 'yell say:0.5 l *72 @380,138 hide', h1: 'look/multimeter .0.4 ! yell/multimeter say:0.5 point/multimeter .0.6 shiver', o1: '.1.9 ! @660,150 hide', o2: '.2.4 @650,158 hide', me: '.1.6 yell .0.2 yell/- @600,146 r look .0.3 idle heart ~thumbs' }
    }
  },
  // ---------- the parcel goes back ----------
  sq_package_return: {
    view: { x: 336, z: 1.9 }, things: [thing('boxes', 'og2', 308, 139, { n: 1, depth: 132 })], people: { mueller: 'og2:346,139<' }, extras: { i: 'intern@og2:319,133> sit' }, m: 'look .0.8 ? .0.6 scratch .0.6 again', i: 'look/clipboard sad .0.9 shiver/clipboard sad .0.8 l look/clipboard .0.6 sleep/clipboard sad .0.8 r say:0.5 again',
    after: {
      0: { things: [thing('liftopen', 'og2', 318, 112, { depth: 1, late: 0.7, holds: 1.2, shut: 1.9 }), thing('boxes', 'og2', 308, 139, { n: 1, depth: 132, lasts: 1.2 }), thing('boxes', 'og2', 316, 130, { n: 1, depth: 131, late: 1.2, lasts: 0.4 }), thing('boxes', 'og2', 321, 120, { n: 1, depth: 121, late: 1.6, lasts: 0.4 })], m: 'l =-8 push sweat .1.1 *40 @336,133 push .0.4 reach .0.5 r yell say:0.4 *74 @470,138 cheer heart', i: '! stand look/clipboard *46 @296,139 r look/clipboard ? .1.4 ! cheer/clipboard note .0.7 ~shrug/clipboard .0.4 cheer/clipboard note .0.6 look/clipboard heart' },
      1: { shots: ['eg:430,112,1.9+3.4-9'], things: [thing('boxes', 'og2', 308, 139, { n: 1, depth: 132, lasts: 2 }), 'parcel@eg:462,117,137+4.6'], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:506,138< hidden *28' }, m: 'say:0.6 reach .0.3 show/clipboard .0.4 idle/- .0.5 l *40 =-16 carry/box sweat .0.3 r *30 @356,132 hide', i: 'look/clipboard .0.8 look/- heart .0.3 stand *60 @302,141 r nod say:0.4 .0.4 l *34 @250,136 hide', me: '.3.5 back carry/parcel @470,138 push/parcel .0.4 write/paper .0.8 push/paper .0.4 idle/- cross', gabi: 'look .4 ? .0.6 nod say:0.5 type' },
      2: { m: 'l =-2 ground look/clipboard say:0.8 ~point/clipboard .0.5 say:0.8 look/clipboard .0.4 again', i: 'look/- sad .0.8 ? .0.8 scratch .0.6 nod .0.5 look ... .0.8 nod heart .0.6 again' }
    }
  },
  // ---------- Frau Elster sits on the budget ----------
  sq_elster_blockade_1: {
    line: null, things: ['flatfolder@og1:657,127,133'], m: 'look .0.6 ~point .0.5 say:0.6 ... .0.6 again', elster: 'l cross anger .1 yell/- say:0.6 cross anger .0.8 shiver sad .0.6 again',
    after: {
      0: { things: [thing('wind', 'og1', 600, 84, { w: 130, dir: 1, late: 0.8, depth: 700 }), pic('papers', 'og1', 700, 117, { depth: 136 }), 'flatfolder@og1:657,127,133-2.8'], m: 'l *44 =-24 reach .0.6 r =0 .0.5 reach .0.4 show/folder heart', elster: 'l look .0.6 ? .0.5 ! yell say:0.5 shiver .0.4 stand r *58 @772,138 hide' },
      1: { things: ['flatfolder@og1:657,127,133-0.8'], m: 'r =10 reach .0.2 shiver .0.3 push .0.3 l =-14 show/folder .0.4 +plaster shiver/folder sad', elster: 'l yell .0.2 shiver .0.3 push .0.3 push .0.3 stand yell say:0.6 ~point .0.4 cross anger' },
      2: { m: 'push/chocolate say:0.5 .0.5 idle/- .0.8 heart .0.6 look ? .0.6 ! shiver sweat', elster: 'l look ? .0.5 ! reach .0.3 show/chocolate .0.2 drink/chocolate heart .0.6 drink/chocolate .0.6 look/chocolate ! .0.4 shiver/- +red .0.4 shiver' },
      3: { things: ['flatfolder@og1:657,127,133-2.8'], m: 'push/chocolate say:0.5 .0.8 idle/- .1.4 reach .0.4 show/folder heart', elster: 'l look .0.5 show/chocolate ? .0.5 look/chocolate .0.8 nod/chocolate heart .0.6 push/folder say:0.6 .0.4 drink/chocolate' }
    }
  },
  sq_elster_blockade_2: {
    view: { x: 536, z: 1.9 }, things: ['bag@eg:562,125,137', thing('desk', 'eg', 556, 139, { w: 34, depth: 136 })], extras: { s1: 'security@eg:590,134< inspect', s2: 'security@eg:494,142>' }, m: 'r look .0.8 sweat .0.6 again', kevin: 'shiver sad .0.8 ~point .0.5 sleep sad .0.6 again', s1: 'tinker .0.6 show/can ? .0.6 ~point/can .0.5 again', s2: 'cross .1.4 look .0.6 again',
    after: {
      0: { m: 'l yell say:0.5 ~point:1.4 .0.6 cross sweat', kevin: 'look ? .0.3 ! show/croissant shiver/croissant .0.3 *40 @494,134 r look/croissant sad .0.8 loop shiver/- sad .0.6 ~shrug say:0.5 .0.6 again', s1: 'look/- .0.3 ! *66 @516,140 l point say:0.6 .0.6 reach .0.3 look/croissant .0.8 ~point/croissant say:0.6 again', s2: 'look .0.3 ! *40 @468,140 r point say:0.5 .0.5 cross .0.6 again' },
      1: { shots: ['washroom:180,110,2.1+0-9'], people: {}, extras: { me: 'mueller@washroom:194,126<', k1: 'tobias@washroom:160,128>', k2: 'clerk1@washroom:90,128> hidden' }, m: 'hide', kevin: 'hide', me: 'l look .0.3 show/chocolate .0.5 push/chocolate .0.4 reach/- .0.3 show/money .0.4 idle/money .0.6 l look .0.6 show/chocolate .0.4 push/chocolate .0.4 show/money money', k1: 'show/money .0.8 push/money .0.4 show/chocolate heart .0.3 l *40 @24,130 hide', k2: '.2 back *30 @166,128 show/money .0.5 push/money .0.4 show/chocolate heart' }
    }
  },
  // ---------- the copier room ----------
  sq_secret_meeting_1: {
    view: { x: 712, z: 1.95 }, extras: { f: 'cfo@og3:748,128> lean', c: 'canteen@og3:758,129< lean' }, things: [thing('hearts', 'og3', 750, 92, { lasts: 2.2, depth: 700 })], m: 'r look .0.4 ! .0.8 scratch sweat .0.6 look .0.6 loop look .0.8 scratch .0.6 again', f: 'r .2 ! l =-12 wash/paper .0.6 loop shiver sweat wash/paper .0.8 look/- .0.6 again', c: 'l .2 ! =12 cross .0.4 loop look anger .0.8 cross .0.6 again',
    after: {
      0: { m: 'nod .0.6 l *34 @600,136 hide', f: 'look ... .0.8 ! nod .0.6 sleep sweat', c: 'cross .0.8 look .0.6 nod' },
      1: { m: 'cheer say:0.8 .0.5 shiver sweat l *52 @590,136 hide', f: 'look ! .0.4 yell anger say:1 ~point:1 .0.4 shiver', c: 'show/pen .1 shiver/pen .0.3 push/- anger .0.4 cross' }
    }
  },
  sq_secret_meeting_2a: {
    view: { x: 178, z: 2.2 }, cfo: 'look .0.5 say:0.8 crouch push/letter .0.5 push/- .0.6 stand say:0.5 .0.8 loop look .0.8 scratch .0.5 again', things: ['envelope@washroom:200,120,128+1.8-0.4', 'envelopehalf@washroom:200,115,117+2.2-0.6'], m: 'look ! .0.5 shiver .0.8 look .0.6 ? .0.8 ! .0.8 loop look ? .1.6 again',
    after: {
      0: { things: ['envelopehalf@washroom:200,115,117+0.4-0.3', 'envelope@washroom:200,121,128+0.7-1.3'], m: 'kick .0.4 idle cross .0.6 sleep sad', cfo: 'stand look/- .0.8 ? .0.5 crouch reach .0.5 look/letter ... .0.4 stand look/letter .0.3 say:0.6 l *22 @40,130 hide' },
      1: { things: [], m: 'reach .0.4 show/letter money .0.5 say:0.4 show/bread .0.3 drink/bread heart .0.8 drink/bread .0.6 again', cfo: 'stand look/- .0.8 nod heart .0.4 l *26 @40,130 hide' }
    }
  },
  sq_secret_meeting_2b: {
    view: { x: 178, z: 2.2 }, dark: { washroom: [0, 99] }, cfo: 'cross .0.5 say:1.2 ... .0.6 say:0.8 loop cross .0.8 ~point .0.6 again', m: 'look ! .0.5 shiver sweat .0.8 again',
    after: {
      0: { dark: { washroom: [0, 2.6] }, m: 'shiver say:1 .0.6 look .0.8 ? .0.5 sleep', cfo: 'cross .1.6 ... .0.4 l *26 @40,130 hide' },
      1: { m: 'cheer/phone say:0.6 .1 cross/- say:0.4 .0.8 cheer heart', cfo: 'look .0.8 ! shiver .0.5 say:0.6 .0.6 anger yell .0.3 l *40 @40,130 hide' }
    }
  },
  // ---------- offline ----------
  sq_manual_read_1: {
    blackout: false, people: { kevin: 'og2:600,130> sit type' }, m: 'look ? .0.8 tinker/computermouse .0.5 sweat .0.5 again', wichtig: 'yell say:1 shiver .0.4 ~point say:0.6 yell anger .0.5 again',
    after: {
      0: { view: { x: 720, z: 1.75 }, things: ['manual@og2:697,117,136+1.9', thing('windowcable', 'og2', 706, 139, { to: 787, top: 90, depth: 118 })], m: 'look/manual .1.6 push/manual .0.3 idle/- ~point:0.6 .0.5 stand ! *50 @706,146 @772,131 reach .0.3 push/redcable .0.5 look/redcable sad .0.8 show/redcable .0.4 sleep/redcable sad', wichtig: 'cross .1 look ? .1.6 ~point say:0.6 ~thumbs' },
      1: { m: 'sleep .0.3 tinker/computermouse heart .0.6 cheer .0.4 tinker/computermouse .0.6 cheer .0.4 again', wichtig: 'look ! .1 anger shiver .0.5 cross anger .0.6 shiver .0.6 again' },
      2: { m: 'type .0.3 shiver .0.2 type .0.4 nod type .0.4 shiver .0.2 type .0.6 again', wichtig: 'look ? .0.8 ! nod .0.5 say:0.6 nod .0.5 l *16 @560,134 hide' }
    }
  },
  sq_manual_read_2a: {
    view: { x: 150, z: 2 }, things: [thing('cable', 'og2', 176, 140, { w: 126, col: '#d94141', depth: 141 }), thing('waffleiron', 'og2', 143, 115, { depth: 139 })], m: 'l look/redcable .0.6 ! .0.8 anger .0.6 again', kevin: 'r +cream show/waffle say:0.6 drink/waffle heart .0.8 idle/waffle .0.6 again',
    after: {
      0: { things: [thing('cable', 'og2', 176, 140, { w: 126, col: '#d94141', depth: 141 }), thing('waffleiron', 'og2', 143, 115, { depth: 139, lasts: 1.6 }), thing('waffleiron', 'og2', 143, 115, { depth: 139, open: true, late: 1.6 })], m: 'lean .1.2 ... .0.8 reach .0.3 show/waffle heart .0.4 drink/waffle .0.8 drink/waffle .0.6 kneel push/redcable .0.6 stand idle/- ~thumbs', kevin: 'r look/- .1 tinker .0.8 show/waffle .0.3 push/waffle .0.5 idle/- cheer heart' },
      1: { things: [thing('cable', 'og2', 176, 140, { w: 126, col: '#d94141', depth: 141 }), thing('waffleiron', 'og2', 143, 115, { depth: 139 }), thing('zap', 'og2', 158, 136, { depth: 142, late: 0.8, lasts: 0.8 })], m: 'l kneel push .0.5 push/redcable .0.5 stand yell/- say:0.8 ~point .0.4 cross .0.8 heart', kevin: 'look/waffle ! .0.8 shiver/waffle .0.5 sad sleep/waffle .1 look/waffle sad' }
    }
  },
  sq_manual_read_2b: {
    m: 'look .0.6 sweat .0.8 scratch .0.6 again', joerg: 'show/paper .0.5 ~point/paper say:1 look/paper .0.6 cross/paper ? .0.8 again',
    after: {
      0: { things: ['cookies@og2:704,117,136', thing('crumbs', 'og2', 664, 139, { w: 22, depth: 140, late: 2 })], m: 'push/can .0.5 idle/- .1 heart nod', joerg: 'look/paper ? .0.6 ... .0.4 reach/- .0.4 show/cookie drink/cookie heart .0.6 say:0.5 drink/cookie .0.6 ~thumbs/cookie' },
      1: { m: 'nod say:0.8 ~show .0.4 say:0.5 .0.8 sweat sleep', joerg: 'look ? .0.8 say:0.6 .0.4 sleep sad .0.6 scratch .0.5 l *18 @560,134 hide' }
    }
  },
  // ---------- strictly private ----------
  sq_lost_stick_1: {
    view: { x: 112, z: 2 }, things: ['usbstick@washroom:172,79,120'], m: 'r look ? .0.8 scratch .0.6 reach .0.3 idle sweat .0.6 again',
    after: {
      0: { shots: ['og2:680,112,2+1.6-9'], things: ['usbstick@washroom:172,79,120-0.5', ZOOM('mastercontrol', { depth: 137, late: 3.2, lasts: 3 })], extras: { me: 'mueller@og2:690,132> sit hidden' }, m: 'r reach .0.4 show/usb .0.4 l *40 @40,130 hide', me: '.1.2 back push/usb .0.8 tinker/computermouse .0.8 look/- ! .0.6 shiver sweat .1.4 push .0.3 show/usb .0.3 push/usb .0.3 l look .0.3 r type/- sweat' },
      1: { things: ['usbstick@washroom:172,79,120-0.5', 'usbstick@washroom:171,99,127+1.7-0.4', thing('drip', 'washroom', 166, 116, { late: 2.2, lasts: 1.6, depth: 126 })], m: 'r reach .0.4 show/usb .0.5 shiver/usb push/usb .0.4 idle/- reach .0.5 look .0.8 clap note' },
      2: { view: { x: 112, z: 1.75 }, shots: ['eg:450,112,1.9+1.4-9'], things: ['usbstick@washroom:172,79,120-0.5', 'umbrella@eg:474,125,137', 'umbrella@eg:481,128,137', thing('boxes', 'eg', 468, 139, { n: 1, depth: 138 })], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:520,138< hidden' }, m: 'r reach .0.4 show/usb .0.3 l *40 @40,130 hide', me: '.1.3 back *30 @500,138 push/usb say:0.4 .0.4 idle/- .1.2 r *26 @560,136 hide', gabi: 'look .2.4 reach .0.3 show/usb .0.3 push/usb .0.4 idle/- say:0.5 type' }
    }
  },
  sq_lost_stick_2a: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'godmode', depth: 137 })], m: 'look ! .0.6 tinker/computermouse .0.6 look .0.6 shiver ! .0.6 again',
    after: {
      0: { view: { x: 650, z: 1.65 }, things: [thing('confetti', 'og2', 560, 40, { w: 130, late: 1.8, depth: 700 })], people: { kevin: 'og2:600,130> sit type' }, extras: { a: 'clerk1@og2:560,138>' }, m: 'type .0.8 push .0.4 l sleep heart .1.4 sleep', kevin: 'type .1.6 look ! stand cheer heart .0.4 cheer .0.6 l *40 @540,138 hide', a: 'look .1.8 ! cheer heart .0.6 cheer .0.4 l *40 @500,138 hide' },
      1: { things: [thing('coinrain', 'og2', 720, 100, { late: 1.2, lasts: 1.6, depth: 700 }), pic('espresso', 'og5', 718, 121, { depth: 136 }), thing('steam', 'og5', 727, 106, { much: 0.7, late: 2.8, depth: 137 }), thing('glow', 'og5', 719, 112, { w: 16, h: 9, col: '255,80,40', a: 0.6, late: 2.8, depth: 137 })], people: { wichtig: 'og5:752,126< sit' }, line: { floor: 'og5', x: 736, y: 130, w: 84 }, extras: {}, m: 'type .0.8 push .0.3 cheer money .0.8 type .0.5 look ? .0.5 nod tinker/computermouse .0.4 sleep/- heart', wichtig: 'write/paper .3.2 look/- ? .0.6 ! shiver .0.6 again' }
    }
  },
  sq_lost_stick_2b: {
    shots: ['roof:360,92,1.4+0-4.5'], things: [thing('heli', 'roof', 360, 36, { depth: 700 }), thing('sweeplight', 'og2', 640, 24, { depth: 700 })], extras: { s1: 'swat@og2:604,136> hidden', s2: 'swat@og2:580,140> hidden', r1: 'swat@roof:330,128>', r2: 'swat@roof:392,130<' }, m: 'look ! .0.6 shiver sweat .0.6 again', r1: 'look .0.4 *50 @460,130 hide', r2: '.1 *50 @470,132 hide', s1: '.4 back *50 =40 point .0.6 yell say:0.6 point .0.8 again', s2: '.4.4 back *50 =30 look .0.6 cross .0.8 again',
    after: {
      0: { things: [thing('sweeplight', 'og2', 640, 24, { depth: 700 }), OVERDESK], m: `l shiver sweat ~point:1.2 say:0.5 .0.4 stand ${UNDER_DESK} huddle shiver sweat .0.6 loop shiver .0.8 look ! .0.6 again`, s1: 'back ^40 r look .0.8 ! l point .0.3 *66 @520,138 hide', s2: 'back ^30 r look .0.8 ! l *66 @510,140 hide' },
      1: { m: 'cheer say:0.8 .1 look ? .0.6 scratch sweat', s1: 'back ^40 r look .0.8 ? yell say:0.6 .0.4 l ~point say:0.5 .0.6 *50 @520,138 hide', s2: 'back ^30 r look .1.4 nod .0.6 l *50 @510,140 hide' }
    }
  },
  // ---------- what became of the merger ----------
  sq_cable_hunt_2a: {
    view: { x: 660, z: 1.75 }, things: [FLAMINGO(612, 139), FLAMINGO(748, 140, { small: true }), pic('cans', 'og2', 574, 139, { depth: 138 })], m: 'look ? .0.8 ... .0.6 sleep .0.6 again', wichtig: 'cheer say:1 ~show/can .0.6 cheer/can money .0.6 again',
    after: {
      0: { m: 'stand yell say:0.8 ~point .0.5 .0.8 ! shiver +plaster .0.4 sleep sad', wichtig: 'look .0.8 cheer say:0.6 show/can .0.4 ~point/can .0.2 push/- .0.3 cheer heart' },
      1: { view: { x: 676, z: 1.75 }, things: [FLAMINGO(612, 139), FLAMINGO(748, 140, { small: true, lasts: 0.8 }), FLAMINGO(748, 141, { grows: true, late: 0.8 }), pic('cans', 'og2', 699, 143, { depth: 142, late: 1 }), pic('cans', 'og2', 720, 143, { depth: 142, late: 1.4 }), OVERDESK], m: `stand *90 @738,146 r drink/flamingo .0.7 drink/flamingo sweat .0.9 idle/- *60 ${UNDER_DESK} huddle loop show/can .0.4 drink/can heart .0.8 again`, wichtig: 'r ~thumbs .0.6 clap heart .0.8 again' }
    }
  },
  sq_cable_hunt_2b: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'newsflash', depth: 137 })], m: 'look .0.8 ! .0.6 look .0.6 shiver .0.5 again',
    after: {
      0: { m: 'l look .0.3 r type .0.8 push .0.4 look .0.6 cheer money .0.6 clap', things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'newsflash', depth: 137 }), thing('coinrain', 'og2', 716, 96, { late: 1.6, depth: 700 })] },
      1: { m: 'sleep sad .1 look .0.6 reach .0.3 show/cable ? .0.6 idle/- ~shrug .0.5 sleep' }
    }
  },
  sq_cable_hunt_2c: {
    view: { x: 672, z: 1.85 }, extras: { l: 'logistics@og2:640,134>' }, m: 'l look ? .0.8 scratch .0.6 again', l: 'shiver/papers sweat .0.5 say:1 ~show/papers .0.5 lean/papers .0.6 again',
    after: {
      0: { shots: ['og5:736,118,1.85+3-9'], things: [thing('golfballs', 'og5', GOLF_BALLS.x, GOLF_BALLS.y, { ...GOLF_BALLS, depth: 139 })], people: { wichtig: 'og5:748,126< sit' }, m: 'l look say:0.5 .0.8 ! .0.6 shiver', l: 'yell/papers say:1 ~point/papers .0.4 yell/papers say:0.8 sad shiver/papers', wichtig: 'look .3 ? .0.6 ! .0.4 stand @712,134 ! .0.4 @748,126 sit shiver' },
      1: { things: [thing('forklift', 'og2', 500, 144, { load: true, depth: 144, late: 0.6, way: [[0.6, 500], [8, 800]] }), thing('sign', 'og2', 548, 137, { text: ['GEHEIME\nAFFÄRE', 'SECRET\nAFFAIR'], depth: 145, late: 0.6, way: [[0.6, 548], [8, 848]] })], m: 'l sleep heart .1.2 look ! .0.6 cheer .0.6 sleep', l: 'look/papers .0.8 r ... .1 sleep/papers sad' }
    }
  },
  // ---------- the unpaid fire officer ----------
  sq_fire_drill_2a: {
    things: [], m: 'look .0.8 scratch sweat .0.6 again', wichtig: 'stand cheer say:0.8 show/vest .0.6 ~point/vest say:0.6 push/vest .0.6 again',
    after: {
      0: { shots: ['og2:170,112,1.9+2.2-9'], things: [thing('toaster', 'og2', 158, 115, { depth: 139, lasts: 3.6 })], extras: { me: 'mueller@og2:206,136<', a: 'clerk2@og2:126,138>', b: 'clerk1@og2:240,138<' }, m: 'reach .0.3 +vest cheer say:0.5 point .0.6', me: '+vest .2.2 l @176,138 point say:0.5 carry/toaster .0.4 r *34 @272,138 hide', a: 'look .2.4 ? .0.6 anger yell .0.4 cross', b: 'look .2.6 ! .0.6 sad ~show', wichtig: 'cheer ~thumbs heart' },
      1: { things: [thing('pic', 'og5', DESK_BOTTLE.x, DESK_BOTTLE.y, { p: 'firebottle', depth: 136, late: 0.9 })], m: '>8 push/extinguisher .0.5 idle/- shrug say:0.6 l *64 @590,138 hide', wichtig: 'look/vest ? .0.8 ~show/vest .0.6 look/vest ... .0.6 sad' }
    }
  },
  sq_fire_drill_2b: {
    m: 'r push/card .0.5 look/card ? .0.6 push/card .0.4 ~shrug/card .0.6 look/- sad .0.6 again',
    after: {
      0: { shots: ['og2:664,112,1.8+1.6-9'], things: ['flowers@og2:668,117,136', 'candle@og2:714,117,136'], extras: { me: 'mueller@og2:690,132> sit', a: 'clerk1@og2:560,138> *22' }, m: 'look .0.5 cheer heart .0.6 ~shrug', me: 'tinker/computermouse heart .0.8 sleep/- .0.6 tinker/computermouse .0.6 again', a: '.1.8 @640,136 look .0.6 sleep sad .0.8 l @520,136 hide' },
      1: { shots: ['og4:100,112,1.95+1.4-9'], people: { hrclerk: 'og4:90,132> sit type' }, extras: { me: 'mueller@og4:150,134< hidden' }, m: 'look ! .0.4 r *60 @280,136 hide', me: '.1.4 back cheer say:0.6 ~point .0.4 wave .0.4 look ? .0.6 sleep sad .0.6', hrclerk: 'type .1.8 look ... .0.6 type .0.5 show/paper say:0.6 push/paper .0.4 type/-' }
    }
  },
  // ---------- the script that answers back ----------
  sq_perfect_script_1: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aichat', depth: 137 })], m: 'look ? .0.8 ! .0.6 shiver .0.5 scratch .0.5 again',
    after: {
      0: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'ailove', depth: 137, late: 1 }), thing('zap', 'og2', 724, 128, { depth: 142, late: 0.7, lasts: 0.5 })], m: 'kneel push .0.4 show/cable .0.4 sit idle/- look .0.6 ! shiver heart .0.5 sweat' },
      1: { view: { x: 660, z: 1.75 }, things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aichat', depth: 137, lasts: 1.8 }), thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aitoner', depth: 137, late: 1.8 })], people: { wichtig: 'og2:530,143> hidden' }, m: 'l yell say:0.6 ~point .1.2 look .1.4 ? .0.6 sleep sad', wichtig: '.0.3 back *44 @588,143 r look ? .0.8 ! .0.6 yell say:0.8 ~point .0.5 cross anger' },
      2: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'airun', depth: 137, late: 1 })], m: 'type .0.9 push .0.4 look .0.6 ! .0.6 shiver sweat' }
    }
  },
  sq_perfect_script_2a: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aiask', depth: 137 })], m: 'r chat/phone ! .0.8 look/phone .0.6 shiver/phone sweat .0.6 again',
    after: {
      0: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aisad', depth: 137, lasts: 4 })], m: 'yell/phone .0.3 chat/phone .0.8 look/phone ... .0.8 sad .0.5 look/- ? .0.5 shiver sleep' },
      1: { line: { floor: 'og5', x: 730, y: 128, w: 110 }, people: { wichtig: 'og5:748,126< sit type' }, things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aiyes', depth: 137 }), thing('printer', 'og5', 700, 134, { feeds: true, depth: 136 })], m: 'push/phone .0.5 idle/- .0.8 cheer heart .0.6 sleep', wichtig: 'look .1 ? .0.5 reach .0.3 look/paper ! .0.4 yell/paper say:0.6 shiver/paper .0.6 again' }
    }
  },
  sq_perfect_script_2b: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aiwing', depth: 137 })], m: 'look ? .0.6 ! .0.6 shiver sweat .0.6 sleep sad .0.6 again',
    after: {
      0: { m: 'type ! .1 push .0.5 idle .0.8 look .0.6 ! .0.5 shiver sad .0.6 again', things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'aiwing', depth: 137, lasts: 2 }), thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'ailie', depth: 137, late: 2 }), thing('hearts', 'og2', 724, 92, { late: 2.6, depth: 700 })] },
      1: { things: [], extras: { b: 'clerk2@og2:560,134> hidden' }, m: 'sleep sad .0.4 shiver .1.4 l look ! .0.5 shiver sweat .0.8 scratch heart', b: '+red .1 back *30 @652,134 look heart .0.4 ~show/paper say:0.8 shiver .0.5 look heart' }
    }
  },
  // ---------- the penetration test ----------
  sq_security_audit_1: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'cracked', depth: 137 })], m: 'type .0.5 look .0.4 type ! .0.4 cheer .0.4 again',
    after: {
      0: { things: [], m: 'push ! .0.4 l shiver sweat .0.8 ~shrug .0.8 look .0.5 sleep' },
      1: { m: 'l yell say:0.8 ~point .0.5 .0.8 ~thumbs .0.6 r type' },
      2: { m: 'type .0.8 nod type .0.8 cheer .0.3 type .0.6 note type' }
    }
  },
  sq_security_audit_2a: {
    view: { x: 660, z: 1.7 }, things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'ransom', depth: 137 }), pic('skull', 'og2', 626, 107, { depth: 134 })], people: { kevin: 'og2:600,130> sit' }, extras: { a: 'clerk1@og2:574,138>' }, m: 'look ! .0.5 tinker/computermouse .0.4 shiver sweat .0.6 again', kevin: 'look ? .0.8 scratch .0.6 again', a: 'look .0.8 shiver .0.6 again',
    after: {
      0: { view: { x: 660, z: 1.7 }, things: [pic('skull', 'og2', 626, 107, { depth: 134 })], m: 'stand ^14,1 up:15 l cheer say:1.2 ~point .0.5 cross .0.6 sweat', kevin: 'look ! .1 shiver .0.6 look .0.6 again', a: 'look ! .0.6 nod .0.6 cross' },
      1: { things: [pic('skull', 'og2', 626, 107, { depth: 134 })], extras: { b: 'joerg@og2:540,134> hidden' }, m: 'l yell say:0.8 point .0.8 cross', kevin: 'look .0.5 ! stand shiver .0.6 ~shrug .0.8 l *22 @530,138 hide', a: 'look .0.8 l cross .0.6 look', b: '.1.6 back @566,134 point say:0.5 .0.3 l *22 @520,134 hide' }
    }
  },
  sq_security_audit_2b: {
    things: [pic('suitcase', 'og2', 606, 139, { depth: 138 }), thing('blinklamp', 'og2', 700, 112, { depth: 137 })], m: 'look .0.6 shiver sweat .0.8 again', wichtig: 'point say:0.8 cross anger .0.6 ~point .0.5 again',
    after: {
      0: { m: 'shrug say:0.8 .0.8 look .0.6 sad', wichtig: 'look .1.6 ? .0.5 sleep heart .0.5 cheer say:0.6' },
      1: { things: [pic('suitcase', 'og2', 606, 139, { depth: 138 })], m: 'shrug say:0.6 .1.4 look ! .0.8 sleep sad', wichtig: 'cross .1.8 nod .0.8 ~thumbs' }
    }
  },
  // ---------- Gabi's PC stands open ----------
  sq_gabi_pc: {
    view: { x: 440, z: 1.95, y: 108 }, things: [thing('slide', 'eg', 462, 121, { s: 'calendar', zoom: true, depth: 145 })], m: 'r look ? .0.6 l look .0.6 r inspect .0.8 again',
    after: {
      0: { things: ['postit@eg:391,120,146+2.6'], m: 'r push .0.6 write/paper .0.6 push/paper .0.6 idle/- ~thumbs note' },
      1: { shots: ['og2:170,112,1.95+1.2-9'], things: [], extras: { me: 'mueller@og2:200,136< hidden', g: 'gabi@og2:158,138> drink/mug' }, m: 'l look .0.3 r *44 @540,138 hide', me: '.1 back ~point say:1 show/manual .0.3 ~point/manual say:0.8 again', g: 'drink/mug .0.9 look/mug ... .0.6 sleep/mug .0.6 look/mug .0.4 ~shrug/mug .0.6 again' },
      2: { things: [thing('slide', 'eg', 462, 121, { s: 'calendar', then: [[1.6, 'golfcal']], zoom: true, depth: 145 })], m: 'l look .0.3 r tinker/computermouse .1 look/- ! .0.6 cheer note' }
    }
  },
  // ---------- the massage chair ----------
  sq_boss_chair: {
    view: { x: 736, z: 1.75 }, things: [MASSAGE(700, 140), thing('boxes', 'og5', 802, 140, { n: 2, high: 2, depth: 138 })], people: { mueller: 'og5:668,146>' }, m: '^-60,0 *34 >0 look ! .0.8 l look .0.5 r scratch .0.6 loop look .0.8 scratch .0.6 again',
    after: {
      0: { things: [MASSAGE(700, 140), thing('boxes', 'og5', 802, 140, { n: 2, high: 2, depth: 138 })], m: 'r *62 @792,146 reach .0.6 show/wrap .0.4 push/wrap .0.2 shiver/wrap .0.2 push/wrap .0.2 cheer/wrap heart .0.5 push/wrap .0.3' },
      // out into the corridor, and the leaf after him
      1: { view: { x: 548, z: 1.75 }, things: [MASSAGE(700, 140), thing('doorleaf', 'og5', 517, 146, { is: 'open', dir: 1, then: [[3.9, 'ajar'], [4.5, 'shut']], col: '#8a5a3a', lit: '#b98a5e', depth: 129 })], m: 'l *56 @502,146 r reach .1.2 idle .0.3 look .0.4 l cross note' },
      2: { things: [MASSAGE(700, 140, { on: true, depth: 139 }), thing('boxes', 'og5', 802, 140, { n: 2, high: 2, depth: 138 })], m: 'r *40 @712,141 r sit shiver .0.3 sleep heart .0.6 shiver .0.5 sleep zzz .1.4 shiver ! .0.3 look .0.5 wash .0.4' }
    }
  },
  // ---------- the dog has a job now ----------
  sq_dog_found_2b: {
    view: { x: 426, z: 2 }, things: [pic('basket', 'og2', 412, 139, { depth: 139, keep: 40 }), BELLO(414, 138, { does: 'sit', wags: true, tie: true, depth: 140 })], people: { mueller: 'og2:395,137>' }, m: 'look .0.8 ~shrug .0.8 cross .0.6 again',
    after: {
      0: { things: [pic('basket', 'og2', 412, 139, { depth: 139 }), BELLO(414, 138, { does: 'sit', tie: true, depth: 140, lasts: 1.7 }), BELLO(414, 138, { does: 'sit', wags: true, tie: true, barks: true, depth: 140, late: 1.7, lasts: 2.4 }), BELLO(414, 138, { does: 'sit', wags: true, tie: true, depth: 140, late: 4.1 })], m: 'r call say:0.9 push/handset .3 look/handset ? .0.7 push/- .0.3 cheer note' },
      1: { things: [pic('basket', 'og2', 412, 139, { depth: 139 }), BELLO(414, 138, { does: 'sit', wags: true, tie: true, depth: 140 }), 'steak@og2:404,141,142', thing('stink', 'og2', 434, 138, { w: 14, late: 3, depth: 148 })], m: 'look/bowl sad .0.8 drink/bowl .0.5 look/bowl anger .0.8 shiver/bowl .0.6 again' }
    }
  },
  // ---------- B-OSS 1 ----------
  sq_parking_1: {
    view: { x: 800, z: 1.55, y: 110 }, things: [SUV(772)], m: 'look .0.6 yell anger .0.8 *40 @840,154 l look .0.6 ~point say:0.6 cross .0.8 @792,154 r again',
    after: {
      0: { view: { x: 800, z: 1.5, y: 113 }, things: [SUV(772), thing('car', 'eg', 756, 164, { col: '#4f81bd', depth: 164, dir: -1, way: [[1.9, 990], [4, 756]] })], extras: { me: 'mueller@eg:838,163< hidden' }, m: 'look .0.3 r *84 @980,158 hide', me: '.4.3 back look cross heart .0.8 cheer' },
      1: { things: [SUV(772, { taped: [1.5, 3.2, 4.8] })], m: 'r tinker/tape .0.9 @776,157 l crouch push/tape .0.8 stand r *40 @836,157 push/tape .0.9 idle/- look heart .0.4 cheer' },
      2: { things: [SUV(772), thing('note', 'eg', 826, 119, { depth: 151, col: '#f2e27a', late: 2.4 })], m: 'r write/paper .1 *40 @838,157 l push/paper .0.5 idle/- cross .0.5 r *40 @980,158 hide' }
    }
  },
  // ---------- caught surfing ----------
  sq_boss_snoop: {
    wichtig: '^-60,2 *18 =0 inspect ? .0.8 look .0.6 loop inspect .1 scratch .0.6 again', m: 'sleep/mug heart .1.4 l look ! .0.4 r shiver sweat loop look .0.6 shiver .0.5 again',
    after: {
      0: { m: 'push .0.2 type .0.8 nod type sweat .0.8 again', wichtig: 'inspect .0.8 nod .0.6 idle' },
      1: { m: 'push .0.2 type .0.5 nod type .0.8 type', wichtig: 'inspect ! .0.6 nod say:0.8 ~thumbs l *18 @560,134 hide' },
      2: { m: 'push .0.4 idle l look .0.3 shrug sweat .0.8 sleep', wichtig: 'inspect ? .0.8 cross say:0.8 write/paper .0.8 nod/paper' }
    }
  },
  // ---------- Premium Cloud Support ----------
  sq_service_cloud_1: {
    view: { x: 424, z: 1.95 }, things: [...BLACKPAGES, thing('puddle', 'og2', 420, 140, { w: 18, col: '24,26,32', depth: 139 })], m: '=-10 look ? .0.6 phone/phone say:0.6 .0.6 look/phone sweat .0.5 again',
    after: {
      0: { m: 'phone/phone say:0.8 .1.4 look/phone ... .0.6 push/phone .0.3 idle/- look sleep sad' },
      1: { extras: { a: 'clerk1@og2:474,136<', b: 'clerk2@og2:360,138>' }, m: 'yell/phone say:0.8 shiver/phone anger .0.4 yell/phone say:0.5 .0.8 look/phone ? .0.6 l look .0.4 r shiver/- sweat', a: 'look .0.6 ! .0.8 ... .0.6 cross', b: 'look .0.8 ? .0.8 shiver' },
      2: { things: [...BLACKPAGES.map(p => ({ ...p, lasts: 1.4 })), pic('papers', 'og2', 428, 139, { depth: 139 }), thing('printer', 'og2', 408, 124, { led: '#3a3f48', late: 99 })], m: 'push/phone .0.3 kneel push/cable .0.6 stand show/cable .0.4 look ? .0.6 ~shrug/cable' }
    }
  },
  sq_service_cloud_2a: {
    extras: { s: 'newbie@og3:638,132> sit call rings' }, line: { floor: 'og3', x: 638, y: 132, people: 1 }, m: 'call .0.6 ? .0.8 call say:0.6 again', s: 'call say:1 ~thumbs .0.5 call say:0.6 again',
    after: {
      0: { m: 'call nod say:0.5 .0.6 push .0.4 cheer .0.4 shiver .0.3 cheer .0.4 sleep sad', s: 'call nod say:0.5 .0.5 push idle heart type' },
      1: { m: 'call look .1 ? .1 sleep .1 push .0.4 idle look .0.8 ? shiver', s: 'call say:1.6 ~point .0.5 say:0.8 ~thumbs push idle type' },
      2: { shake: 0.25, m: 'call anger .0.3 push push .0.3 yell/phone .0.2 push/phone .0.4 look/- .0.5 sleep heart', s: 'call .0.8 ! .0.4 look ? .0.6 ~shrug .0.4 type' }
    }
  },
  sq_service_cloud_2b: {
    m: 'r chat/phone .0.6 look/phone ? .0.8 ... .0.5 sleep/phone .0.6 again',
    after: {
      0: { shots: ['og2:170,112,1.95+1.4-9'], things: ['mug@og2:158,115,139-3', thing('steam', 'og2', 162, 106, { lasts: 3, depth: 140 })], extras: { me: 'mueller@og2:176,138<' }, m: 'hide', me: 'look .0.8 reach .1 show/tea .0.5 drink/tea .0.8 sleep/tea heart .0.8 again' },
      1: { m: 'chat/phone .0.8 push/phone .0.4 look/phone .0.4 cheer/phone .0.8 look/phone ... .0.6' },
      2: { shots: ['og2:424,112,2+1.2-9'], things: [thing('shards', 'og2', PRINTER_BITS.x, PRINTER_BITS.y, { ...PRINTER_BITS, late: 2.4, depth: 140 }), thing('smoulder', 'og2', 412, 84, { late: 2.8, much: 0.2 })], shake: 0.1, extras: { me: 'mueller@og2:392,132>' }, m: 'hide', me: 'look .0.4 anger .0.6 *50 =8 kick .0.4 =0 kick ! .0.5 look .0.6 cross heart' }
    }
  },
  // ---------- smile, please ----------
  sq_smile_gate_1: {
    view: { x: 150, z: 1.95 }, things: [GATE()], people: { mueller: 'eg:171,144<' }, m: 'l look ? .0.8 shiver sad .0.5 cross anger .0.6 again',
    after: {
      0: { things: [GATE({ lasts: 1.8 }), GATE({ open: true, late: 1.8 })], m: 'l reach .0.3 show/magazine .1.4 look/magazine ... .0.4 push/magazine .0.3 idle/- *28 @108,143 cheer' },
      1: { things: [GATE({ lasts: 2.6 }), GATE({ open: true, late: 2.6 })], m: 'l wash .0.5 +grin wash .0.5 look .0.6 shiver .0.6 look .0.6 *26 @108,143 + wash sad .0.8' },
      2: { things: [GATE({ lasts: 1.9, replaces: 'path_smile_hack' }), GATE({ open: true, err: true, late: 1.9, replaces: 'path_smile_hack' })], m: 'l =-12 push .0.3 push .0.3 push .0.3 look ? .0.4 ! .0.2 *50 @100,143 r look .0.4 heart' }
    }
  },
  sq_smile_gate_2a: {
    line: null, view: { x: 572, z: 1.8, y: 96 }, things: [thing('slide', 'og1', 560, 82, { s: 'zeros' })], m: '+grin look .0.6 shiver sweat .0.5 look .0.6 again', wichtig: 'look ? .0.8 ... .0.6 scratch .0.5 look .0.6 again',
    after: {
      0: { m: 'nod say:0.6 cheer .0.4 nod say:0.4 nod .0.4 shiver .0.3 nod again', wichtig: 'look ? .0.6 cheer say:0.8 ~thumbs .0.5 nod' },
      1: { shots: ['washroom:60,110,2.1+1.2-9'], things: [], extras: { me: 'mueller@washroom:69,124< hidden' }, m: 'stand yell say:0.4 l *64 @440,140 hide', wichtig: 'look ! .0.8 ~shrug .0.6 sleep', me: '.1.1 back +grin l wash .0.8 shiver .0.3 wash .0.8 + look .0.6 sleep sad' },
      2: { people: { kevin: 'og1:592,134< sit' }, m: 'r look .1.2 ~point .0.4 look .0.6 cross', kevin: 'look .0.6 ! shiver sweat .0.6 nod say:0.5 .0.3 type/laptop .0.6 shiver/laptop .0.4 type/laptop' }
    }
  },
  sq_smile_gate_2b: {
    view: { x: 160, z: 1.85 }, things: [GATE({ open: true, loud: true, replaces: 'path_smile_hack' })], people: { mueller: 'eg:166,144<' }, extras: { a: 'clerk1@eg:232,146< *18' }, m: 'l look ! .0.8 shiver sweat .0.6 r look .0.4 again', a: '@200,145 look ? .0.8 cheer .0.4 loop look .0.8 cheer .0.6 again',
    after: {
      0: { things: [GATE({ open: true, loud: true, lasts: 1.7, replaces: 'path_smile_hack' }), GATE({ open: true, late: 1.7, replaces: 'path_smile_hack' }), thing('note', 'eg', GATE_NOTE.x, GATE_NOTE.y, { depth: 141, late: 1.7, col: '#f4f4ef' })], m: 'l write/paper .0.7 @150,144 push/paper .0.5 idle/- =0 look nod .0.4 ~thumbs' },
      1: { things: [GATE({ open: true, loud: true, lasts: 1.9, replaces: 'path_smile_hack' }), GATE({ open: true, taped: true, late: 1.9, replaces: 'path_smile_hack' })], m: 'l tinker/tape .0.6 @150,144 push/tape .0.6 idle/- .0.4 look .0.4 =0 cheer heart' },
      2: { extras: { b: 'clerk2@eg:296,146<', c: 'tobias@eg:322,145<' }, m: 'l look .0.2 r *56 @240,142 @320,136 hide', a: 'look .0.6 *30 @162,146 r loop selfie/phone .0.8 cheer/phone .0.6 again', b: '*50 @190,145 look .0.3 loop cheer .0.8 look .0.6 again', c: '*50 @216,146 look ? .0.5 loop phoneup/phone .0.8 cheer/phone .0.6 again' }
    }
  },
  sq_smile_gate_2c: {
    m: 'look ? .0.8 ! .0.6 shiver sweat .0.6 again',
    after: {
      0: { things: [pic('crate', 'og2', 656, 139, { depth: 138, late: 2.4 })], m: 'look .0.3 type .0.6 push .0.4 cheer .0.6 l look ! .0.3 show/redwine .0.4 cheer/redwine heart' },
      1: { extras: {}, people: { wichtig: 'og2:600,134>' }, m: 'type .0.5 shiver sweat type .0.8 l look ! .0.8 shrug say:0.5 shiver', wichtig: '^-60,0 .1 *26 @664,132 show/card ? say:0.8 look/card .0.5 ~point/card' },
      2: { m: 'call say:0.8 ~shrug .0.4 call .0.5 push idle .0.6 look sad .0.5 sleep' }
    }
  },
  // ---------- the desk two metres up ----------
  // (the desk is Jörg's, and he is not at it: an extra with his look has him out of the picture)
  sq_desk_rise_2a: {
    view: { x: 660, z: 1.75, y: 96 }, things: [HIGHDESK(), HIGHLAPTOP(), 'fullbin@og3:661,141,141'], extras: { j: 'joerg@og3:700,140 hidden' }, m: '^0,6 r look ? .0.6 reach .0.5 cheer .0.3 reach .0.4 scratch .0.6 again',
    after: {
      // up on the seat of the swivel chair that stands there
      0: { things: [HIGHDESK(), HIGHLAPTOP(), 'fullbin@og3:661,141,141'], extras: { o: 'auditor@og3:540,138> hidden *26' }, m: 'r ^-1,1 up:12 cheer .0.5 reach .0.4 shiver sweat .0.4 cheer .0.4 reach .0.5 shiver .0.3 loop reach .0.5 cheer .0.4 shiver sweat .0.5 again', o: '.1 back @606,140 look ! .0.8 write/clipboard sweat .0.8 look/clipboard .0.4 write/clipboard .0.8 again' },
      1: { things: [HIGHDESK(), HIGHLAPTOP({ lasts: 1.5 }), 'fullbin@og3:661,141,141', pic('laptop', 'og3', 662, 101, { depth: 140, late: 1.5, lasts: 0.15 }), pic('laptop', 'og3', 662, 117, { depth: 140, late: 1.65, lasts: 0.12 }), pic('laptop', 'og3', 662, 132, { depth: 140, late: 1.77 })], m: 'r cheer/cable .0.4 push/cable .0.3 cheer/cable .0.3 push/cable .0.4 ! .0.4 cheer/- .0.6 look .0.6 ~shrug' },
      2: { things: [HIGHDESK(), HIGHLAPTOP(), 'fullbin@og3:661,141,141', thing('sign', 'og3', 662, 91, { text: ['DEFEKT', 'BROKEN'], col: '#c0392b', depth: 138, late: 1 })], m: 'r write/paper .0.6 push/paper .0.5 idle/- ~shrug .0.4 l *28 @520,138 hide' }
    }
  },
  sq_desk_rise_2b: {
    view: { x: 656, z: 1.75, y: 97 }, things: [HIGHDESK(), pic('longladder', 'og3', 628, 139, { depth: 130 }), thing('paperballs', 'og3', 584, 140, { w: 60, depth: 139, throws: [664, 76] })], people: { mueller: 'og3:610,138>', kevin: 'og3:678,134<' }, m: 'r look ? .0.6 shiver .0.4 cross .0.6 ~point .0.5 again', kevin: 'up:46 ground l loop cheer/paper .0.3 push/paper .0.3 push/- .0.4 look .0.4 show/paper .0.3 again',
    after: {
      0: { things: [HIGHDESK(), pic('longladder', 'og3', 628, 139, { depth: 130, lasts: 0.8 })], m: 'r =8 reach .0.5 carry/longladder *52 @742,141 l carry/longladder say:0.5 .0.4 heart', kevin: 'l look/- .0.8 ! .0.5 yell .0.5 look ... .0.6 r look .0.6 huddle sad .0.8' },
      1: { view: { x: 656, z: 1.75, y: 97 }, things: [HIGHDESK({ lasts: 4.6 }), thing('risingdesk', 'og3', 638, 132, { from: 30, upTo: 0, secs: 1.8, replaces: 'sitStandDesk', late: 4.6 }), pic('longladder', 'og3', 628, 139, { depth: 130 })], people: { egon: 'og3:520,142>' }, m: 'phone/phone say:0.5 .0.6 idle/- .0.8 look .0.8 sweat *30 =-20 sleep sad', kevin: 'look/- .0.6 stand l *40 @634,140 up:34 .0.2 up:23 .0.2 up:11 .0.2 up:0 r *36 @700,141 l look .0.6 ~shrug .0.6 look', egon: 'idle/cutters .0.4 *48 @634,142 r look/cutters anger .1 tinker/cutters .1.4 push/cutters .0.5 tinker/cutters .0.8 idle/cutters l ~shrug say:0.8 cross/-' },
      2: { things: [HIGHDESK(), pic('longladder', 'og3', 628, 139, { depth: 130 })], m: 'r yell say:0.5 ~point .1.2 look .1.4 sleep sad', kevin: 'l look/- .0.8 ~shrug .0.5 stand *30 @634,140 up:34 .0.3 up:23 .0.3 up:11 .0.3 up:0 sad .0.4 r *22 @700,141 l look sad' }
    }
  },
  sq_desk_rise_2c: {
    view: { x: 660, z: 1.8, y: 100 }, things: [HIGHDESK({ upTo: 8 }), thing('meltedbook', 'og3', 641, 114, { depth: 138 })], extras: { j: 'joerg@og3:700,140 hidden' }, people: { mueller: 'og3:628,135>' }, m: 'r push .0.4 look ? .0.5 reach .0.5 shiver .0.4 scratch .0.6 again',
    after: {
      0: { shake: 0.2, things: [HIGHDESK({ upTo: 8, lasts: 1.7 }), thing('meltedbook', 'og3', 641, 114, { depth: 138, lasts: 1.7 }), thing('zap', 'og3', 646, 112, { late: 1, lasts: 1, depth: 140 }), HIGHDESK({ upTo: -7, late: 1.7 })], m: 'r push/hammer .0.4 reach/hammer .0.3 push/hammer ! .0.4 <6 r idle/hammer .0.4 show/manual heart .0.5 look/manual ~shrug/manual' },
      1: { view: { x: 640, z: 1.7, y: 98 }, things: [HIGHDESK({ upTo: 8 }), thing('meltedbook', 'og3', 641, 114, { depth: 138 }), thing('sign', 'og3', 668, 82, { text: ['KUNST', 'ART'], col: '#23262d', depth: 1, late: 0.8 })], m: 'r push/paper .0.6 idle/- look cheer heart .0.6 cross' },
      2: { things: [HIGHDESK({ upTo: 8 }), thing('meltedbook', 'og3', 641, 114, { depth: 138, lasts: 1.6 }), thing('meltedbook', 'og3', 641, 114, { depth: 138, taped: true, late: 1.6 })], m: 'r tinker/tape .1 push/tape .0.5 idle/- =-6 look ~thumbs note' }
    }
  },
  // ---------- the Smart-Shredder 4000 ----------
  sq_shredder_1: {
    view: { x: 730, z: 2 }, things: [SHREDDER()], m: '=12 r look/paper ? .0.6 push/paper .0.4 look/paper ... .0.6 scratch/paper .0.5 again',
    after: {
      0: { things: [SHREDDER({ lasts: 0.6 }), SHREDDER({ open: true, late: 0.6 })], m: '=12 r crouch reach/- .0.6 tinker .0.4 l show/usb ! .0.7 stand show/usb heart' },
      1: { m: '=12 r push .0.4 look .0.3 push .0.4 scratch .0.4 push .0.4 sleep .0.3 push .0.4 push/paper ! .0.4 idle/- cheer .0.5 sleep' },
      2: { things: [SHREDDER({ shakes: true, late: 1 }), SHREDDER({ lasts: 1 }), thing('smoulder', 'og3', 744, 110, { late: 2, much: 0.2 })], shake: 0.15, m: '=12 r push/paper .0.3 push/hammer .0.4 push/hammer sweat .0.5 push/hammer .0.4 look/hammer .0.6 shiver/hammer' }
    }
  },
  sq_shredder_2a: {
    view: { x: 726, z: 1.95 }, things: [SHREDDER({ off: true }), thing('sign', 'og3', 738, 77, { text: ['DEFEKT', 'BROKEN'], col: '#c0392b', depth: 1 })], extras: { a: 'clerk1@og3:660,136> look', b: 'hrclerk@og3:640,142>' }, m: 'l look sweat .0.6 r look .0.5 scratch .0.6 again', a: 'look ? .0.8 ~point say:0.5 cross .0.6 again', b: 'look/phone ? .0.8 ~shrug/phone .0.6 again',
    after: {
      0: { extras: {}, m: '=12 r kneel reach .0.5 show/paper .0.3 tinker/tape .0.6 show/paper .0.3 stand push/paper .0.5 idle/- l look .0.3 heart', a: 'l *28 @560,138 hide', b: 'l *28 @550,142 hide' },
      1: { m: '=12 r reach .0.4 show/paper .0.3 drink/paper .0.4 shiver/paper .0.3 drink/paper .0.5 shiver/- .0.4 l idle ~shrug', a: 'look .1 ? .0.6 ... .0.6', b: 'look/phone .1.4 ? .0.6' },
      2: { m: 'l yell say:0.8 ~point .0.4 yell say:0.5 .0.5 sweat shiver', a: 'look ? .0.8 ... .0.5 cross .0.6 look', b: 'look ! .0.8 ~point say:0.5' }
    }
  },
  sq_shredder_2b: {
    view: { x: 720, z: 1.95 }, things: [SHREDDER({ off: true }), { ...DRIFT, w: 60, n: 60 }], m: '^2,12 r look ! .0.8 l scratch sweat .0.6 again', egon: '^-2,13 r look ! .0.6 yell say:0.5 ~point .0.4 sleep .0.6 again',
    after: {
      0: { things: [SHREDDER({ off: true }), { ...DRIFT, x: 684, w: 60, n: 100, lasts: 1.2 }, { ...DRIFT, w: 60, n: 60, lasts: 2.6 }, thing('lead', 'og3', 702, 138, { w: 40, depth: 130, lasts: 2.6 }), thing('zap', 'og3', 744, 128, { late: 2.6, lasts: 0.8, depth: 142 }), thing('cloud', 'og3', 744, 112, { late: 2.8, lasts: 2, r: 12, depth: 700 })], m: '<4,13 r push/vacuum .0.4 >8,13 push/vacuum .0.4 <2,13 r push/vacuum .0.4 >12,13 push/vacuum ! .0.5 look/- ... .0.5 ~thumbs', egon: 'look .1.2 nod .1.2 ! .0.5 ~shrug' },
      1: { things: [SHREDDER({ off: true }), { ...DRIFT, w: 60, n: 60 }], m: 'l look ! .0.2 *68 @560,138 hide', egon: 'r look .0.8 l look ? .0.6 cross anger .0.6' },
      2: { things: [SHREDDER({ off: true }), { ...DRIFT, w: 60, n: 60 }], people: { kevin: 'og3:620,143>' }, m: 'l yell say:0.5 .0.3 show/broom .1 push/broom .0.3 idle/- <18,10 r cross .0.6 nod', egon: 'look .0.6 ~thumbs .0.4 l *24 ^-60,8 hide', kevin: '*44 @694,144 look ! .0.4 reach .0.4 @724,144 sad sweep .1.4 sweep' }
    }
  },
  sq_shredder_2c: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'passwords', depth: 137, late: 1 })], m: 'show/usb .0.4 push/usb .0.4 idle/- look ! .0.6 l look sweat .0.4 r look .0.6 loop l look .0.5 sweat .0.4 r look ! .0.7 again',
    after: {
      0: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'passwords', depth: 137, lasts: 1.4 })], m: 'type .0.6 push sweat .0.5 look .0.6 show/usb .0.8 look/usb .0.4 push/usb .0.3 idle/- sleep' },
      1: { shots: ['eg:440,112,1.95+0.2-9'], things: [], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:462,138<' }, m: 'hide', me: 'show/usb say:0.4 push/usb .0.5 idle/- .1 look ? .0.5 reach .0.2 show/chocolate heart', gabi: 'look .0.6 ! show/usb sweat .0.4 shiver/usb say:0.5 push/usb .0.3 show/chocolate .0.3 push/chocolate .0.3 idle/- ~thumbs' },
      2: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'passwords', depth: 137, lasts: 3 })], m: 'look .0.3 cheer money .0.6 show/usb .0.8 push/usb .0.4 l look .0.4 r sleep/- heart' }
    }
  },
  // ---------- Rüdiger purrs again ----------
  sq_elster_cat_2a: {
    things: ['cakeslice@og2:706,117,137+1.4'], m: 'l look ? .1.4 look ! .0.6 loop look .0.8 scratch .0.6 again', elster: 'l look .0.4 r look .0.3 show/cakeslice .0.3 push/cakeslice .0.4 idle/- say:0.6 ~point .0.4 loop look .0.8 ~point say:0.5 again',
    after: {
      0: { things: ['cakeslice@og2:706,117,137-0.9', 'empty@og2:706,117,137+5'], m: 'l nod .0.3 r reach .0.4 l show/cakeslice heart .0.5 drink/cakeslice .0.7 show/cakebite .0.4 drink/cakebite .0.7 r push .0.3 idle/- ~thumbs', elster: 'look .0.6 nod note .0.5 l *20 @560,134 hide' },
      1: { things: ['cakeslice@og2:706,117,137'], m: 'l cross say:0.8 nod .0.5 heart', elster: 'look ? .0.6 say:0.6 ~point .0.3 ... .0.4 nod l *20 @560,134 hide' }
    }
  },
  // the store is the room with the shelves, its door the way through to it
  sq_elster_cat_2b: {
    things: [pic('pinkletter', 'og2', 704, 117, { depth: 137 })], m: 'r look/paper ! .0.6 shiver/paper anger .0.6 look/paper sad .0.6 again',
    after: {
      0: { m: 'l show/paper say:0.8 ~point/paper .0.8 sleep sad .0.5 look' },
      1: { things: ['pile@og2:704,117,137'], m: 'r write/paper .0.6 anger write/paper .0.5 shiver/paper .0.3 write/paper .0.6 again' }
    }
  },
  sq_elster_cat_2c: {
    m: 'look .0.8 sweat .0.6 scratch .0.6 again', elster: 'yell say:0.8 shiver sad .0.5 wash/paper .0.6 yell/paper say:0.5 again',
    after: {
      0: { m: 'shrug say:0.6 nod .0.4 nod .0.6 r *36 @540,132 hide', elster: 'wash/paper sad .0.6 ~point/paper say:0.8 shiver/paper .0.6 again' },
      1: { shots: ['og1:670,112,1.9+2-9'], things: ['envelope@og1:690,117,136+4'], extras: { me: 'mueller@og1:590,138> hidden *22' }, m: 'look sad .0.8 ~show .0.4 r *30 @540,132 hide', me: '.2.1 back @646,134 l look .0.3 r push/money .0.5 idle/- shiver .0.3 l *40 @560,138 hide', elster: 'wash/paper .0.8 l *18 @330,136 hide' }
    }
  },
  // ---------- the contract in confetti ----------
  sq_shredder_puzzle_1: {
    view: { x: 722, z: 2 }, things: [SHREDDER(), DRIFT], elster: '^46,11 l knees shiver sad .0.5 show/paper .0.4 shiver/paper .0.5 loop shiver sad .0.5 show/paper .0.4 again', m: 'r look ? .0.8 scratch .0.6 again',
    after: {
      0: { m: 'push/headphones .0.4 +headphones idle/- .0.4 look .0.4 nod .0.5 l *24 @580,136 hide', elster: 'knees look .0.8 ? .0.6 shiver sad .0.6 again' },
      1: { things: [SHREDDER(), { ...DRIFT, lasts: 3 }, pic('paper', 'og3', 734, 141, { depth: 142, late: 3 })], m: 'r =8 ground tinker/paper .0.8 look/paper .0.3 tinker/paper sweat .0.8 look/paper heart', elster: 'knees tinker/paper .0.6 look/paper .0.5 tinker/paper .1 stand show/paper ! .0.4 r *50 @860,138 hide' },
      2: { m: 'r =6 tinker/tape .0.4 push/tape .0.3 push/tape .0.4 @716,130 r push/paper .0.5 show/paper ... .0.4 push/paper .0.3 idle/- ~shrug', elster: 'knees look .1.8 stand reach .0.4 show/paper heart nod/paper say:0.4 .0.3 *44 @860,138 hide' }
    }
  },
  sq_shredder_puzzle_2a: {
    things: [pic('chocolates', 'og2', 704, 117, { depth: 137, late: 1 })], m: 'look .0.6 ? .0.8 look .0.6 again', elster: 'nod heart .0.2 push/chocolate .0.5 idle/- say:0.8 ~show .0.5 loop look heart .0.8 nod .0.8 again',
    after: {
      0: { things: [pic('chocolates', 'og2', 704, 117, { depth: 137 })], m: 'cheer say:0.5 ~show/mug .0.8 look ... .0.6 sweat', elster: 'look ! .0.8 ... .0.4 reach .0.3 show/paper .0.4 cross/paper say:0.5 l *22 @560,134 hide' },
      1: { things: [pic('chocolates', 'og2', 704, 117, { depth: 137, lasts: 2 })], m: 'cross say:0.6 ~show .0.4 nod .0.8 heart', elster: 'look ! .0.4 wash/paper heart .0.8 reach/- .0.3 show/chocolate .0.4 cheer/chocolate say:0.5' },
      2: { things: [pic('chocolates', 'og2', 704, 117, { depth: 137 })], m: 'nod say:0.4 show/chocolate .0.3 drink/chocolate heart .0.6 sleep/-', elster: 'cheer say:0.6 l look .0.2 ~show .0.4 say:0.5 heart' }
    }
  },
  sq_shredder_puzzle_2b: {
    m: 'look .0.6 sweat .0.6 scratch .0.5 again', elster: 'shiver sweat .0.8 look .0.5 shiver .0.6 again', wichtig: 'show/paper .0.6 ~point/paper say:0.8 look/paper ? .0.6 yell/paper say:0.4 again',
    after: {
      0: { m: 'point say:0.8 ~shrug .0.5 .0.6 heart', elster: 'look .0.8 nod .0.6 sleep heart', wichtig: 'look/paper ? .1 sleep/paper .0.6 push/paper .0.3 idle/- ~shrug' },
      1: { m: 'l ~point say:0.6 r .0.6 look sweat', elster: 'look ! .0.6 shiver sad .0.4 wash/paper sad .0.8 again', wichtig: 'look .0.8 cross/paper anger .0.6 ~point/paper say:0.5' },
      2: { m: 'cheer/pen say:0.6 .0.8 ! l *48 @610,138 hide', elster: 'look ! .0.6 shiver .0.6 l *40 @604,134 hide', wichtig: 'look .0.6 ! stand yell anger say:0.8 ~point:1 .0.4 yell say:0.4 cross' }
    }
  },
  sq_shredder_puzzle_2c: {
    view: { x: 766, z: 1.95, y: 107 }, things: [STOREDOOR({ is: 'open', then: [[1.7, 'shut']] })], people: { mueller: 'og1:796,144<' }, elster: '*60 @771,137 r yell .0.4 push .0.5 cross anger .0.6 yell say:0.5 loop cross .0.8 yell say:0.4 again', m: 'l look .1.5 ! shiver .0.8 look ? .0.5 scratch .0.6 again',
    after: {
      0: { things: [STOREDOOR(), pic('pen', 'og1', 786, 143, { depth: 148, late: 3.6, lasts: 1.6 })], m: 'l push say:0.6 .0.5 yell say:0.5 cross ... .0.8 look .0.6 crouch reach .0.6 show/pen .0.4 stand look/pen sleep', elster: '@771,137 r cross anger .0.6 yell say:0.6 .0.8 crouch push/pen .0.6 stand cross/- .0.6' },
      1: { things: [STOREDOOR({ then: [[1.8, 'ajar'], [2.4, 'open']] })], m: 'l tinker/driver .1.6 push/driver .0.4 idle/- @787,145 reach .0.4 show/pen .0.3 r *36 @889,146 hide', elster: '@771,137 r look ? .0.8 ! yell say:0.8 *40 @746,137 r shiver anger .0.5 loop yell say:0.5 .0.5 shiver .0.5 again' },
      2: { things: [STOREDOOR({ then: [[1.6, 'ajar'], [1.9, 'open'], [3.4, 'shut']] })], people: { kevin: 'og1:850,146<' }, m: 'r *40 @824,146 phone/phone say:0.4 idle/- l ~point .0.5 look .1.4 look ? .0.5 ~shrug', elster: '@771,137 cross .1.2 look .0.5 reach .0.5 nod .0.5 cross', kevin: '*60 @789,147 reach .0.4 @776,146 show/markers .0.3 r *40 @788,147 show/markers .0.6 cheer/markers .0.4 show/markers' }
    }
  },
  // ---------- the drive in bubble wrap ----------
  sq_fragile_drive_2a: {
    view: { x: 616, z: 2 }, people: { mueller: 'og4:620,144<' }, extras: { c: 'hrclerk@og4:594,144>' }, m: 'l look .0.8 ~show .0.5 scratch .0.6 again', c: 'push/bubbles .0.3 show/bubbles .0.2 push/bubbles heart .0.3 show/bubbles .0.2 push/bubbles say:0.4 again',
    after: {
      0: { m: 'l *40 =-11 reach .0.4 =2 l show/bubbles say:0.6 cross/bubbles .0.5 look/bubbles heart', c: 'push/bubbles .0.7 idle/- ! .0.5 yell say:0.4 .0.4 cross anger .1.2 look anger' },
      1: { m: 'l nod say:0.5 ~thumbs .0.4 heart .0.6 r *24 @760,142 hide', c: 'push/bubbles .0.3 show/bubbles .0.2 push/bubbles heart .0.3 show/bubbles .0.2 push/bubbles note .0.4 again' }
    }
  },
  sq_fragile_drive_2b: {
    view: { x: 636, z: 2 }, extras: { p: 'petzold@og4:624,142>' }, m: 'l lean sweat .0.8 look .0.5 again', p: 'yell say:0.8 cross anger .0.5 ~point say:0.6 again',
    after: {
      0: { line: { floor: 'ug', x: 156, y: 130, w: 80 }, m: 'l ~point say:0.8 ~shrug .0.8 cross note', p: 'look ? .0.8 anger write/phone .0.8 push/phone .0.4 idle/-', extras: { e: 'egon@ug:156,134> phone/phone' }, e: 'look/phone .1.6 ? .0.6 look/phone ... .0.6 ~shrug/phone' },
      1: { m: 'l ~show/harddisk say:0.8 push/harddisk .0.3 ! .0.2 show/harddisk say:0.6 ~point/harddisk say:0.6', p: 'look ? .1 scratch .0.8 sleep .0.6 look .0.3 l *18 @540,142 hide' }
    }
  },
  sq_fragile_drive_2c: {
    view: { x: 412, z: 2.05 }, m: 'r bent shiver ! .0.8 shiver sweat .0.8 sad .0.6 again', chantal: 'look ? .0.8 ~show .0.5 look .0.6 scratch .0.5 again',
    after: {
      0: { shots: ['og2:700,112,2.05+3-9'], extras: { me: 'mueller@og2:715,131< lie type/laptop' }, m: 'r bent say:0.5 *14 =40 =70 hide', chantal: 'look ? .0.8 ~shrug .0.6 look', me: 'type/laptop .0.8 shiver/laptop .0.4 again' },
      1: { shots: ['og2:664,112,1.9+3.2-9'], extras: { me: 'mueller@og2:690,132> sit hidden', c: 'chantal@og2:604,136> hidden' }, m: 'r bent say:0.5 sad .1.4 *12 =26 hide', chantal: 'look .0.6 ! heart *30 =3 reach .0.8 r *12 =29 hide', me: '.2.8 back sleep .0.6 heart .0.8 look .0.4 sleep', c: '.3 back @664,132 push/bag .0.5 idle/- ~thumbs say:0.5' }
    }
  },
  // ---------- the investor has no wifi ----------
  sq_investor_wifi_1: {
    view: { x: 430, z: 2 }, extras: { i: 'investor@og2:454,136<' }, m: 'r look ! .0.8 sweat .0.5 shiver .0.4 again', i: 'yell/phone say:0.6 shiver/phone anger .0.4 ~point/phone:1 say:0.6 phoneup/phone .0.5 again',
    after: {
      0: { shots: ['og2:136,112,2+1.1-4.4'], extras: { me: 'mueller@og2:176,130< hidden' }, m: 'l *64 @330,132 hide', me: '.1 back *56 @98,126 r huddle shiver .0.8 look .0.5 shiver .0.6 again', i: 'l look ? .0.6 yell/phone say:0.6 .0.6 yell/phone .0.4 anger .3 ~point/phone say:0.5 .0.4 r *24 @540,138 hide' },
      1: { m: 'r show/paper .0.3 push/paper .0.5 idle/- cross .0.8 heart', i: 'look ? .0.8 show/paper .0.4 phone/phone .0.6 look/phone ! .0.5 sleep/phone heart .0.4 nod' },
      2: { shots: ['og2:826,112,1.9+1.4-4', 'og2:440,112,2+4-10'], extras: { w: 'wichtig@og2:340,134> hidden' }, things: [thing('zap', 'og2', 866, 112, { depth: 124, late: 2.6, lasts: 0.8 })], m: 'r *72 @790,130 *60 @846,127 push .0.6 idle .0.4 l *72 @500,130 look .0.2 ! sweat', i: 'r look .0.4 l phoneup/phone .0.6 loop yell/phone say:0.6 anger .0.5 ~point say:0.5 .0.4 again', w: '.2 back *40 @430,134 shiver sweat .0.8 ~show .0.4 look sad .0.6 loop shiver .0.8 look .0.6 again' }
    }
  },
  sq_investor_wifi_2a: {
    view: { x: 420, z: 2.05 }, extras: { i: 'investor@og2:480,136<' }, i: '*26 =-46 ~thumbs say:0.6 push/money .0.4 idle/- .0.2 *30 @330,136 hide', m: 'r look ? .0.8 nod .0.8 look/money ! .0.6 loop look/money .0.8 shiver/money .0.6 again',
    after: { 0: { things: [thing('sparkle', 'og2', 418, 108, { w: 16, h: 14, depth: 700 })], extras: {}, m: 'look/money .0.4 ! show/money heart .0.6 cheer/money money .0.5 drink/money .0.3 cheer/money .0.4 dance/money' } }
  },
  sq_investor_wifi_2b: {
    m: 'look ! .0.6 sweat .0.6 shiver .0.5 again', wichtig: 'yell say:0.8 shiver .0.3 ~point say:0.6 cross anger .0.5 again',
    after: {
      0: { m: 'nod say:0.6 ~show say:0.4 .0.6 cross', wichtig: 'look ? .0.8 anger yell say:0.5 shiver .0.5 l *22 @560,134 hide' },
      1: { m: 'stand yell say:0.5 .0.8 ! sit sleep sad', wichtig: 'look ! .0.6 yell say:0.6 point say:0.6 yell anger .0.4 again' }
    }
  },
  sq_investor_wifi_2c: {
    view: { x: 116, z: 2.1 }, extras: { i: 'investor@og2:96,136>' }, m: '<6 huddle look ! .0.8 shiver sweat .0.8 again', i: 'look ? .0.8 inspect .0.6 ~point say:0.4 again',
    after: {
      0: { m: 'knees wash/towel .0.5 look/towel .0.3 wash/towel say:0.4 sweat .0.4 again', i: 'look .0.8 ... .0.6 sleep say:0.4 .0.4 l *26 @14,136 hide' },
      1: { m: 'ground sleep .0.8 show .0.4 sleep zzz .1 again', i: 'look ? .0.8 scratch say:0.5 .0.4 nod ? .0.4 l *20 @14,136 hide' }
    }
  },
  // ---------- the guard, awake ----------
  sq_sleeping_guard_2a: {
    view: { x: 460, z: 1.95 }, extras: { g: 'security@og2:476,136>', a: 'intern@og2:514,130< cheer', b: 'student@og2:530,132< cheer' }, m: 'r look ? .0.8 scratch .0.6 again', g: 'point ! .0.3 yell say:0.5 shiver .0.3 =10 point .0.3 =0 yell .0.3 again', a: 'cheer shiver .0.5 sad cheer .0.6 again', b: 'cheer sweat .0.8 shiver .0.4 again',
    after: {
      0: { m: 'nod say:0.5 ~thumbs .0.6 cross heart', g: 'l look ! .0.4 nod .0.3 nod .0.2 r point .0.4 yell say:0.4 again', a: 'cheer sad .0.6 shiver .0.5 again', b: 'cheer sad .0.8 shiver .0.5 again' },
      1: { m: '~show say:0.6 .0.8 ! look .0.3 l *44 =-60 r look sweat', g: 'l look .0.6 yell anger say:0.8 shiver .0.3 =-12 yell say:0.4 shiver .0.3 again', a: 'look .0.6 *44 @600,132 hide', b: 'look .0.8 *44 @600,134 hide' }
    }
  },
  sq_sleeping_guard_2b: {
    m: 'look ? .0.6 ! .0.5 shiver sweat .0.6 again',
    after: {
      0: { view: { x: 670, z: 1.85 }, things: ['parcel@og2:636,139,139'], people: { wichtig: 'og2:560,134>' }, m: 'call say:0.8 ~shrug .0.4 push .0.4 idle l look .0.6 ~shrug say:0.4 sleep', wichtig: '.0.8 *24 @622,134 reach .0.3 show/phone ! heart .0.6 cheer/phone' },
      1: { shots: ['eg:500,112,1.9+1.6-9'], extras: { g: 'security@eg:500,130> sleep', h: 'hrclerk@eg:600,136< hidden' }, m: 'type .0.6 push .0.4 l look .0.3 cross sweat', g: 'sleep zzz .2 ! look .0.8 shiver .0.6 sleep sad .0.6 r *16 @640,140 hide', h: '.1.6 back @524,134 point say:0.6 ~show/letter .0.6 cross/letter' }
    }
  },
  sq_sleeping_guard_2c: {
    view: { x: 536, z: 2 }, extras: { g: 'security@eg:516,130> cross' }, m: 'l look ? .0.8 ~show/laptop .0.5 look/laptop .0.6 again', g: 'point say:0.6 cross .0.6 ~show say:0.5 again',
    after: {
      0: { things: [pic('laptop', 'eg', 526, 139, { depth: 139, late: 0.8 }), 'papers@eg:540,139,139+1.4'], m: 'sleep .0.3 push/laptop .0.5 push/folder .0.5 push/- .0.3 cross .0.6 look ... .0.6', g: 'look .0.8 ground look/clipboard .0.6 write/clipboard .0.8 look/clipboard .0.6 again' },
      1: { view: { x: 560, z: 1.85 }, things: [thing('wind', 'eg', 560, 100, { w: 110, depth: 700, snow: true })], m: 'yell say:0.8 .0.4 r =26 l shiver .0.6 cross sad .0.5 shiver .0.6 again', g: 'cross say:0.5 heart .0.6 look/mug .0.4 drink/mug .0.8 cross/mug .0.6 again' }
    }
  },
  // ---------- after the fight in the corridor ----------
  sq_boss_fight_hallway_2a: {
    view: { x: 110, z: 2 }, extras: { b: 'neighbour@og2:78,130> idle/mug' }, markus: 'l drink/mug .0.6 ~point/mug say:0.8 ~show/ball .0.3 look/mug .0.5 again', b: 'drink/mug .0.5 look/mug ... .0.5 ~shrug/mug say:0.8 again', m: 'l look .0.8 =10 r look .0.5 =0 again',
    after: { 0: { m: 'l nod .0.6 ~show/ball .0.5 nod .0.4 r *20 @280,130 hide', markus: 'r look/mug ! .0.8 shiver/mug .0.4 l ~point/mug say:0.5', b: 'look/mug ! .0.6 nod/mug .0.5 look/mug ...' } }
  },
  sq_boss_fight_hallway_2b: {
    view: { x: 436, z: 2 }, extras: { b: 'neighbour@og2:404,132>' }, markus: 'l cheer say:0.6 ~thumbs .0.4 cheer .0.6 again', b: 'cheer .0.4 ~show/paper say:0.6 cheer/- .0.5 again', m: 'l look ... .0.8 cross anger .0.6 again',
    after: {
      0: { things: [thing('slide', 'og2', 400, 62, { s: 'nosignal', late: 2, depth: 1, lasts: 4 })], m: 'l look/phone .0.4 type/phone note .0.6 push/phone .0.4 cross/- heart', markus: 'look/phone .1.6 ? .0.6 shiver/phone .0.6 yell/phone .0.4', b: 'look/phone .1.8 ? .0.6 look/phone sad .0.6 shiver/phone' },
      1: { m: 'sleep .0.6 ~shrug .0.4 r *18 @540,130 hide', markus: 'l cheer say:0.5 .0.4 ~point say:0.4 again', b: 'cheer .0.6 clap .0.5 again' }
    }
  },
  sq_boss_fight_hallway_2c: {
    view: { x: 402, z: 2.05 }, things: [pic('dustybox', 'ug', 413, 137, { depth: 138 }), thing('dust', 'ug', 424, 130, { w: 16, much: 0.4, lasts: 5 })], m: 'r look ? .0.5 >8,10 r crouch wash/towel .0.7 look/- ! .0.5 loop reach .0.5 look .0.6 again',
    after: {
      0: { things: [pic('dustybox', 'ug', 413, 137, { depth: 138 })], m: '^8,10 r crouch reach .0.5 show/ties .0.6 stand look/ties .0.5 nod/ties .0.3 push/ties .0.3 idle/- ~thumbs' },
      1: { things: [pic('dustybox', 'ug', 413, 137, { depth: 138 }), thing('sparkle', 'ug', 408, 104, { w: 10, h: 10, late: 1.6, depth: 700, lasts: 2 })], m: '^8,10 r crouch reach .0.5 show/driver .0.4 stand show/driver heart .0.7 cheer/driver .0.5 push/driver .0.3 idle/-' }
    }
  },
  // ---------- the toner on his hands ----------
  sq_printer_jam_2a: {
    m: '+tonerhands look .0.5 shiver sweat .0.5 look .0.6 again', wichtig: 'cheer say:0.8 show .0.8 ~show say:0.5 again',
    after: {
      0: { m: 'reach .0.8 cheer .0.5 look .0.6 ~shrug', wichtig: 'reach .0.8 +tonerhands look ! .0.6 shiver .0.5 anger yell say:0.5 .0.4 show .0.6 shiver .0.4 show' },
      1: { m: 'l *40 =9 raise say:0.9 ~shrug .0.6 nod .0.4 r *24 @540,132 hide', wichtig: 'look ? .0.8 nod .0.4 say:0.5 ~thumbs' }
    }
  },
  sq_printer_jam_2b: {
    view: { x: 412, z: 1.95 }, m: 'l look ? .0.8 ! .0.6 scratch .0.6 again',
    after: {
      0: { m: 'l push/mug .0.5 idle/- say:0.6 cheer .0.4 ~point .0.4 cheer .0.6 clap .0.4 again' },
      1: { line: { floor: 'og1', x: 664, y: 132, people: 1 }, people: { elster: 'og1:664,132> sit call' }, m: 'phone/phone say:1 ~point/phone .0.4 say:0.6 .0.4 push/phone idle/- heart', elster: 'call .0.6 ! yell say:0.6 shiver .0.4 call anger .0.5 again' }
    }
  },
  sq_printer_jam_2c: {
    view: { x: 652, z: 1.75 }, things: [thing('printer', 'og2', 722, 117, { depth: 137 })], extras: { a: 'clerk1@og2:664,134> show/paper', b: 'hrclerk@og2:642,138> show/papers', c: 'clerk2@og2:620,134> show/folder', d: 'tobias@og2:598,138> idle/paper', e: 'logistics@og2:576,134> idle/papers' }, m: 'l look ... .0.8 sleep .0.6 sweat .0.5 again', a: 'show/paper say:0.5 .0.8 again', b: 'show/papers .0.8 say:0.5 again', c: '.0.6 show/folder say:0.5 .0.6 again', d: 'look/paper .0.8 show/paper .0.6 again', e: 'lean/papers .1 show/papers .0.5 again',
    after: {
      0: { things: [thing('printer', 'og2', 722, 117, { depth: 137, feeds: true, shakes: true })], m: 'r push/paper .0.4 reach/- .0.4 l push/paper .0.4 sad r push/papers .0.4 reach/- .0.3 l push/papers .0.3 again', a: 'look/paper .1.2 heart ~thumbs/paper .0.3 l *28 @540,134 hide', b: 'look/papers .1.6 =22 show/papers .1.4 heart l *28 @540,138 hide', c: 'look/folder .2.2 =22 show/folder .0.8 again', d: 'look/paper .2.6 =22 look/paper .1 again', e: 'lean/papers .3 =22 lean/papers .1 again' },
      1: { things: [thing('printer', 'og2', 722, 117, { depth: 137, led: '#e0453a', late: 0.8 }), thing('printer', 'og2', 722, 117, { depth: 137, lasts: 0.8 })], m: 'r push .0.3 show/cable .0.4 l ~shrug/cable say:0.4 .0.6 push/cable idle/- heart', a: 'look/paper .1.2 ... .0.4 l *20 @540,134 hide', b: 'look/papers .1.4 sad l *20 @540,138 hide', c: 'look/folder .1.6 l *20 @536,134 hide', d: 'look/paper .1.4 sleep/paper l *20 @530,138 hide', e: 'lean/papers .1.2 l *20 @520,134 hide' }
    }
  },
  // ---------- the intern's file ----------
  sq_crying_intern_2a: {
    extras: { i: 'intern@og2:662,132>' }, m: 'l look ... .0.8 scratch .0.6 again', i: 'heart ~thumbs .0.6 look sad say:0.5 .0.4 ~shrug ? .0.6 loop shiver sad .0.6 ~shrug say:0.5 .0.6 again',
    after: {
      0: { m: 'l sleep .0.4 nod r type .0.8 look .0.4 type .0.8 push .0.3 look ! l ~thumbs', i: 'look .3 ! cheer heart' },
      // Kevin gives up his chair for it
      1: { view: { x: 646, z: 1.75 }, people: { kevin: 'og2:600,130> sit' }, m: 'l ~point say:0.6 cross .0.6 r type', i: 'look ! .0.6 sad .0.5 *34 @622,141 @600,140 @600,130 r sit loop type sad .0.6 shiver .0.5 wash/hanky .0.5 type sad .0.8 again', kevin: '.0.8 l stand *30 @574,136 r look ? .0.8 ~shrug .0.8 look' }
    }
  },
  sq_crying_intern_2b: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'cats', depth: 137 })], m: 'look ? .0.8 tinker/computermouse .0.5 look ... .0.6 again',
    after: {
      0: { things: [], extras: { i: 'intern@og2:656,134> cross' }, m: 'l stand yell anger say:0.8 ~point:1 .0.3 yell say:0.5 cross', i: 'look ! .0.6 shiver sad .0.8 sleep .0.6 l *30 @540,136 hide' },
      1: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'cats', depth: 137, lasts: 2 }), thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'cryingintern', depth: 137, late: 2 })], m: 'tinker/computermouse .0.6 type .0.6 look .0.5 cheer .0.4 clap .0.4 sleep heart' }
    }
  },
  sq_crying_intern_2c: {
    extras: {}, hrclerk: 'call yell say:0.6 .0.4 call anger say:0.6 ~point .0.4 again', m: 'call ! .0.8 ? .0.6 call sweat .0.6 again',
    after: {
      0: { m: 'call say:1 ~shrug .0.4 call say:0.5 nod push idle', hrclerk: 'call look ? .0.8 nod .0.6 write/paper .0.8 sad' },
      1: { m: 'call yell say:0.6 call ~point say:0.6 .0.6 push cross heart', hrclerk: 'call ! .0.8 ... .0.6 call say:0.4 sleep push' }
    }
  },
  // ---------- the pastrami ----------
  sq_wrong_delivery_2a: {
    things: [pic('bag', 'og2', 704, 117, { depth: 137 })], elster: 'call say:0.8 ? .0.5 call ~show say:0.5 again', m: 'call .0.6 look sweat .0.6 drink/bread .0.4 call .0.5 again',
    after: {
      0: { shots: ['og1:658,112,2+1.8-9'], things: [pic('bag', 'og2', 704, 117, { depth: 137, lasts: 1 }), pic('bag', 'og1', 694, 117, { depth: 136, late: 3 })], extras: { me: 'mueller@og1:600,138> hidden *32' }, m: 'push sleep anger .0.4 hide', elster: 'push .1.6 look ! .0.6 cheer heart .0.4 show/bread drink/bread heart .0.5 again', me: '.1.6 back carry/bag @644,134 push/bag .0.5 idle/- .0.3 look sad .0.4 shiver anger .0.6 cross' },
      1: { m: 'call say:0.5 wash .0.3 call .0.5 push idle cross heart', elster: 'call ... .0.6 sad push anger .0.5 cross' }
    }
  },
  sq_wrong_delivery_2b: {
    view: { x: 100, z: 1.95 }, things: [], m: 'r look/bag ? .0.6 l look/bag .0.6 r shiver/bag anger .0.6 sleep/bag .0.5 again',
    after: {
      0: { things: ['bag@og3:104,139,139+0.6'], m: 'push/bag .0.4 show/bread .0.3 drink/bread heart .0.7 drink/bread .0.5 nod/bread .0.3 again' },
      1: { things: ['fullbin@og3:118,141,141'], m: 'r =10 show/bag .0.4 push/bag .0.5 idle/- cross .0.6 sad' }
    }
  },
  sq_wrong_delivery_2c: {
    view: { x: 450, z: 2 }, things: [pic('greasybag', 'eg', 427, 120, { depth: 137, replaces: 'path_delivery_leave' }), thing('stink', 'eg', 422, 106, { w: 20, depth: 700 })], extras: { v: 'visitor@eg:510,136<' }, m: 'r look .0.6 shiver .0.5 ! .0.6 again', v: 'shiver ? .0.8 look .0.5 shiver .0.6 again',
    after: {
      0: { m: 'r nod say:0.5 .0.6 ~shrug say:0.5 nod', v: 'shiver .0.8 r *30 @560,138 hide' },
      1: { m: 'l look .0.3 *46 @300,134 hide', v: 'shiver ? .0.8 look .0.6 again' }
    }
  },
  // ---------- the door that would not stay shut ----------
  sq_drafty_door_2a: {
    view: { x: 286, z: 2 }, things: [thing('bentrail', 'eg', RAIL.x, RAIL.y, { depth: RAIL.y }), pic('ties', 'eg', 282, 90, { depth: CUT_TIES.y }), thing('wind', 'eg', 240, 96, { w: 90, dir: -1, depth: 700 })], people: { mueller: 'eg:303,132<' }, extras: { c: 'manager@eg:326,134< idle/cigarette' }, m: 'l look ! .0.6 ~point .0.5 r cross anger .0.6 again', c: 'l ~shrug/cigarette say:0.6 look/cigarette .0.6 shiver/cigarette .0.5 again',
    after: {
      0: { m: 'l phoneup/phone ! .0.7 =3 phoneup/phone .0.6 r ~point/phone say:0.8 .0.4 cross/- heart', c: 'look/cigarette ? .0.8 yell/cigarette anger say:0.6 cross/- .0.6' },
      1: { things: [thing('bentrail', 'eg', RAIL.x, RAIL.y, { depth: RAIL.y }), pic('ties', 'eg', 282, 90, { depth: CUT_TIES.y, lasts: 1.9 }), pic('ties', 'eg', CUT_TIES.x, CUT_TIES.y, { depth: CUT_TIES.y, late: 1.9 }), thing('wind', 'eg', 220, 96, { w: 120, dir: -1, depth: 700, late: 1.9 })], m: 'l <10,-4 l reach/cutters .0.5 tinker/cutters .0.7 push/cutters .0.3 <0 l look/- .0.5 shiver sad', c: 'look ? .0.8 ~thumbs/cigarette r *28 @370,136 hide' }
    }
  },
  sq_drafty_door_2c: {
    view: { x: 486, z: 1.95 }, things: [HEATER(), thing('glow', 'eg', 380, 24, { w: 220, h: 140, col: '20,22,30', a: 0.22, depth: 900 })], m: 'l look ! .0.8 yell say:0.3 .0.4 cross .0.6 again',
    after: {
      0: { things: [HEATER({ off: true, late: 1.4 }), HEATER({ lasts: 1.4 })], m: 'r look .0.2 l *30 =-14 kneel push/cable .0.5 stand idle/- .0.3 r look .0.3 *30 =10 lean note' },
      1: { m: 'l =-14 show .0.8 heart show .0.8 sleep .0.6 again' }
    }
  },
  // ---------- synergetic sitting ----------
  sq_elearning_1: {
    things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'sitting', depth: 137 })], m: 'look .0.8 ... .0.6 sleep .0.6 tinker/computermouse .0.3 again',
    after: {
      0: { m: 'look .1.2 tinker/computermouse .0.3 sleep/- .0.8 ! .0.2 tinker/computermouse anger .0.4 look/- .0.8 again' },
      1: { things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'sitting', depth: 137, lasts: 2.2 }), thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'passed', depth: 137, late: 2.2 })], m: 'l look .0.3 r type .0.8 push sweat .0.6 look .0.4 cheer .0.5 sleep' },
      2: { m: 'look/watch .0.5 push/watch .0.4 idle/- .0.2 feetup sleep loop zzz .2.8 again', things: [thing('slide', 'og2', ZOOM_AT.x, ZOOM_AT.y, { zoom: true, s: 'sitting', depth: 137 }), pic('watchmouse', 'og2', 717, 120, { depth: 138, late: 0.9 })] }
    }
  },
  sq_elearning_2a: {
    m: 'l look ... .0.8 sleep .0.6 again', wichtig: 'cheer say:0.8 ~show/paper .0.5 clap .0.6 again',
    after: {
      0: { m: 'shrug say:0.6 .0.8 sleep ... .0.5', wichtig: 'look .0.6 ~shrug say:0.5 ~thumbs l *22 @560,134 hide' },
      1: { m: 'sleep .0.2 look .0.6 cross nod .0.6 shiver sad', wichtig: 'look ! .0.6 nod .0.6 cheer ~thumbs heart' }
    }
  },
  sq_elearning_2b: {
    hrclerk: 'call look ? .0.5 say:0.8 ~point .0.4 call say:0.5 again', m: 'call .0.6 sweat .0.6 look .0.5 again',
    after: {
      0: { m: 'call say:1.2 ~show .0.4 say:0.5 .0.4 push sleep heart', hrclerk: 'call .0.8 ? .0.6 ... .0.5 sleep say:0.4 push idle' },
      1: { m: 'call yell say:0.6 ~point say:0.5 push cross .0.6 look sweat', hrclerk: 'call ! .0.8 anger push type anger .0.8 push .0.4 cross' }
    }
  },
  sq_elearning_2c: {
    view: { x: 552, z: 2 }, markus: 'lean say:0.8 cheer .0.5 ~show/money:1 .0.5 again', m: 'l look sweat .0.8 scratch .0.6 again',
    after: {
      0: { m: 'l cross say:0.8 ~point/phone .0.5 cross/- anger', markus: 'lean .0.8 ! cheer .0.6 ~shrug say:0.4 l *30 @440,134 hide' },
      1: { m: 'l push/donut .0.6 idle/- sad .0.4 look', markus: 'look ? .0.6 show/donut .0.3 cheer/donut drink/donut heart .0.5 l *22 @440,134 hide' }
    }
  },
  // ---------- ten thousand views of a moonwalk ----------
  sq_dance_2a: {
    view: { x: 436, z: 2 }, m: 'l look .0.5 wash sad .0.6 look .0.4 shiver .0.5 again',
    after: {
      0: { m: 'l cheer .0.4 cheer say:0.5 l <8 =-8 <8 idle dance .0.5 cheer heart' },
      1: { m: 'l cross anger .0.8 cheer .0.4 r *34 @540,132 hide' }
    }
  },
  sq_dance_2b: {
    view: { x: 440, z: 2 }, chantal: 'r cheer say:0.6 ~show/phone .0.4 clap heart .0.4 cheer/- say:0.5 again', m: 'l look ! .0.8 scratch .0.6 again',
    after: {
      0: { m: 'l push .0.4 yell say:0.4 r *44 @540,132 hide', chantal: '^-8,0 look ? .0.8 sad ... .0.8 ~shrug' },
      1: { view: { x: 460, z: 1.85 }, things: [thing('ringlight', 'og2', 500, 139, { depth: 139 })], extras: { p: 'photographer@og2:488,136<', f: 'clerk2@og2:412,138> cheer' }, m: 'r wave .0.5 cheer .0.4 wave .0.4 l write/paper .0.5 push/paper .0.3 r cheer/- heart .0.4 again', chantal: '^-4,-2 selfie/phone .0.8 cheer/phone .0.6 again', p: 'phoneup/phone .0.6 look/phone .0.3 ~point/phone .0.4 again', f: 'cheer .0.5 reach .0.6 cheer/paper heart .0.8 again' }
    }
  },
  // ---------- caught in the server room with Kevin ----------
  sq_awkward_2a: {
    view: { x: 440, z: 2 }, extras: { a: 'clerk1@og2:400,132> idle/mug' }, chantal: 'l ~show say:0.8 shiver .0.3 ~point say:0.5 r look ! .0.6 wash .0.6 l again', a: 'look/mug ! .0.6 drink/mug .0.5 shiver/mug .0.5 again', m: 'l look .0.8 ? .0.6 sweat .0.5 again',
    after: {
      0: { m: 'l shrug say:0.8 ~show say:0.5 .0.6 sleep sad', chantal: 'r look .0.6 nod .0.6 ~show say:0.5 l ~thumbs .0.4 cheer', a: 'look/mug ... .0.8 nod/mug .0.5 cheer/mug' },
      1: { m: 'r *56 @560,132 hide', chantal: 'r look ! .0.6 l ~point say:0.8 cheer say:0.4 again', a: 'look/mug ! .0.6 nod/mug .0.5 yell/mug .0.4 again' }
    }
  },
  // (clear of Egon's heater, which may stand at 489 to 509)
  sq_awkward_2b: {
    view: { x: 474, z: 2.05, y: 109 }, people: { mueller: 'eg:482,137<' }, kevin: '^-21,10 r cross say:0.8 ~point/phone .0.5 cross/- .0.6 again', m: 'l look ? .0.8 look/phone .0.6 ... .0.5 again',
    after: {
      0: { m: 'l cheer say:0.5 ~show/phone .0.6 cross .0.8 look ? .0.5 sweat', kevin: 'look ! .0.6 anger l *40 @370,150 hide' },
      1: { m: 'l look/phone sad .0.5 push/phone .0.5 idle/- sleep .0.6 sad', kevin: 'cross .0.8 nod say:0.5 +shades .0.4 l *18 @370,150 hide' }
    }
  },
  // ---------- the extinguisher from office 312 ----------
  sq_fire_ext_2a: {
    things: ['firebottle@og2:706,139,141'], kevin: '^-50,0 *46 =0 shiver sweat say:0.6 ~show/bread .0.4 loop shiver .0.5 say:0.6 look .0.4 again', m: 'l look .0.8 sweat .0.6 ~shrug .0.5 again',
    after: {
      0: { m: 'l point say:0.6 .0.8 cross .0.5 cheer note', kevin: 'look ! .0.6 wash .0.5 shiver .0.4 l *60 @540,134 hide' },
      1: { m: 'l shrug say:0.6 .0.8 r look .0.4 ~thumbs heart', kevin: 'look ! .0.6 shiver sad .0.5 wash .0.4 l *60 @540,134 hide' }
    }
  },
  sq_fire_ext_2b: {
    view: { x: 552, z: 1.85 }, things: [thing('puddle', 'og3', 568, 141, { col: '236,238,240', w: 72, depth: 139 }), thing('toaster', 'og3', 588, 120, { depth: 133 })], egon: 'r yell say:0.6 ~point .0.4 shiver anger .0.4 yell say:0.5 again', m: 'l look sweat .0.8 scratch .0.6 again',
    after: {
      0: { m: 'r sleep .0.4 look .0.3 l ~shrug say:0.6 nod .0.4 sleep .0.4 nod', egon: 'look .0.8 nod .0.5 ~point say:0.5 nod .0.6 sleep' },
      1: { shots: ['og2:700,112,2+1.2-9'], extras: { me: 'mueller@og2:690,132> sit hidden' }, m: 'l look ! .0.2 *66 @440,138 hide', me: '.1.2 back type sweat .0.6 shiver type .0.5 push .0.5 look .0.4 sleep heart .0.6 shiver .0.4 sleep' }
    }
  },
  sq_fire_ext_2c: {
    view: { x: 548, z: 1.95 }, things: ['firebottle@og3:562,112,133'], extras: { o: 'auditor@og3:572,136<' }, o: 'r write/clipboard .0.8 l say:0.6 ~point/clipboard .0.5 r look/clipboard .0.5 again', m: 'r look .0.8 scratch .0.6 again',
    after: {
      0: { m: 'r cross say:0.8 ~shrug .0.5 cross', o: 'l look/clipboard .0.8 sleep/clipboard say:0.5 write/clipboard .0.8 nod/clipboard' },
      1: { view: { x: 570, z: 1.8 }, m: 'r point say:0.6 .0.8 cross note', o: 'l look/clipboard ! .0.8 cross/clipboard anger .0.4 *44 @470,136 hide' }
    }
  },
  // ---------- what comes over the telephone: the chats ----------
  sq_telegram: {
    m: 'r chat/phone .0.8 l look .0.4 r chat/phone sweat .0.6 again',
    nodes: { yes: { m: 'r chat/phone .0.5 look/phone ! .0.5 l look .0.3 r chat/phone .0.6 again' }, haggle: { m: 'r chat/phone .0.6 look/phone money .0.8 scratch/phone .0.4 again' }, no: { m: 'r look/phone ... .0.8 ~shrug .0.6 again' } },
    after: {
      done_hack: { things: [ZOOM('clock')], m: 'r push/phone .0.3 type .0.8 push .0.3 look .0.8 sleep heart .1.2 sleep zzz' },
      chicken: { m: 'r look/phone sweat .0.6 push/phone .0.4 idle/- sleep heart' },
      kicked: { m: 'r look/phone ? .0.6 push/phone .0.3 idle/- ~shrug .0.6 type' },
      deal_pw: { things: [ZOOM('keys')], m: 'r push/phone .0.3 cheer/key heart .0.8 push/key .0.3 sleep/- .0.8 drink/mug heart' }
    }
  },
  sq_spam: {
    m: 'r look/phone ! .0.6 cheer/phone .0.5 look/phone ? .0.6 again',
    nodes: { virus_start: { m: 'r look/phone .0.4 ! .0.3 shiver/phone sweat .0.5 push/phone .0.2 shiver/phone .0.4 again' } },
    after: {
      clean: { m: 'r push/phone .0.4 nod/phone .0.3 push/phone .0.3 idle/- type' },
      virus_fail: { m: 'r push/phone .0.15 push/phone .0.15 push/phone .0.4 look/phone ! .0.6 sleep/phone sweat .0.6' },
      virus_doom: { things: [thing('tune', 'og2', 706, 92, { depth: 700 }), thing('disco', 'og2', 692, 78, { w: 60 })], shake: 0.2, people: { wichtig: 'og2:600,134>' }, m: 'r shiver/phone ! .0.4 push/phone .0.2 shiver/phone .0.3 sit carry/phone sweat .0.4 again', wichtig: '^-60,0 *22 @640,134 look ? .0.8 cross anger .0.6' }
    }
  },
  sq_tinder_1: {
    m: 'r chat/phone .0.6 look/phone ! .0.5 scratch/phone heart .0.6 again',
    nodes: { date_yes: { m: 'r look/phone heart .0.6 look .0.3 chat/phone sweat .0.6 again' }, hr_check: { m: 'r look/phone ? .0.8 chat/phone ... .0.6 again' } },
    after: {
      date_no: { m: 'r push/phone .0.4 idle/- l look .0.5 r look .0.4 cross .0.6 sleep' },
      go_date: { holds: 11, shots: ['eg:476,112,1.95+1.4-11'], extras: { me: 'mueller@eg:494,138< hidden', li: 'lady@eg:468,138> idle/mug' }, m: 'push/phone .0.3 stand idle/- *40 @560,138 hide', me: '.1.4 back drink/mug .0.4 ~show/mug say:0.8 cheer/mug .0.5 heart drink/mug .0.5 ~point/mug say:0.8 again', li: 'drink/mug .1.4 look/mug .0.6 cheer/mug heart .0.6 ~shrug/mug say:0.5 drink/mug .0.5 again' },
      ghost: { holds: 11, shots: ['washroom:170,110,2.1+1.2-5', 'eg:476,112,1.95+5-11'], extras: { me: 'mueller@washroom:194,126<', li: 'lady@eg:470,138> idle/mug' }, m: 'look/phone ! .0.3 stand *66 @560,138 hide', me: 'shiver sweat .0.6 look/phone .0.6 shiver/phone .0.5 again', li: 'r look/mug .1.6 l look/mug .1.4 r look/mug .1.2 sad sleep/mug .0.8 again' }
    }
  },
  sq_tinder_2: {
    m: 'r look/phone heart .0.6 chat/phone .0.6 look/phone ? .0.6 again',
    nodes: {
      help_simp: { shots: ['og1:150,112,1.95+0-9'], extras: { me: 'mueller@og1:176,134<', li: 'lady@og1:134,138>' }, things: [thing('dust', 'og1', 166, 112, { w: 12, much: 0.5, lasts: 3 })], m: 'hide', me: 'l tinker/fan .0.8 push/fan .0.5 wash/- sweat .0.6 loop nod .0.8 look .0.6 again', li: 'r look .1.4 clap heart .0.6 loop look .0.8 cheer .0.6 again' },
      help_ticket: { m: 'r chat/phone .0.6 look/phone ? .0.6 ... .0.5 scratch/phone sweat .0.5 again' }
    },
    after: {
      res_simp: { shots: ['og2:690,112,2+0-9'], m: 'back sit r push/phone .0.3 drink/mug heart .0.6 ! look/phone .0.4 sleep/phone .0.4 drink/mug .0.5 look/phone ! .0.4 again' },
      res_friendzone: { m: 'r push/phone .0.4 idle/- cross .0.8 nod .0.5 type' }
    }
  },
  sq_phone_parking_taped: {
    things: [], m: 'r look/phone ! .0.6 shiver/phone sweat .0.6 cheer/phone .0.4 again',
    nodes: { res_respect: { m: 'r look/phone .0.4 cheer/phone heart .0.6 chat/phone .0.6 again' }, res_fear: { m: 'stand *60 @715,131 l lie shiver/phone sweat .0.6 look/phone .0.6 again' } },
    after: {
      end_respect: { holds: 11, shots: ['og4:420,112,1.95+1.6-11'], extras: { me: 'mueller@og4:440,136< hidden', a: 'auditor@og4:404,136> idle/mug' }, m: 'push/phone .0.3 stand idle/- *40 @560,138 hide', me: '.1.6 back ~show/tape .0.4 drink/mug .0.5 cheer/mug .0.5 say:0.5 again', a: 'r cheer/mug say:0.6 =8 push .0.3 =0 cheer/mug .0.5 ~thumbs/mug .0.4 drink/mug .0.5 again' },
      end_fear: { m: '*60 @715,131 l lie push/phone .0.6 shiver/- sweat .0.8 look .0.5 shiver sweat .0.6 look .0.5 again' }
    }
  },
  sq_phone_parking_blocked: {
    m: 'r look/phone ! .0.6 look/phone anger .0.6 ~show/phone .0.4 again',
    nodes: {
      res_fast: { shots: ['eg:720,118,1.6+0-12'], things: [SUV(752), CORSA()], extras: { me: 'mueller@eg:640,150> *60', w: 'wichtig@eg:744,158<' }, m: 'hide', me: '^-60,4 =26 wash sweat .0.6 loop shiver sweat .0.6 look .0.5 again', w: 'yell/key say:0.6 ~point/key .0.3 shiver/key anger .0.4 again' },
      res_ignore: { line: { floor: 'eg', x: 744, y: 156, w: 120 }, things: [SUV(752), CORSA()], extras: { w: 'wichtig@eg:716,158>' }, m: 'r push/phone .0.3 cross/- heart .0.6 drink/mug .0.6 cross/- .0.5 again', w: 'yell anger say:0.5 kick .0.3 yell .0.4 phone/phone say:0.5 .0.4 again' }
    },
    after: {
      end_fast: { shots: ['eg:720,118,1.6+0-4', 'og2:690,112,2+4-11'], holds: 11, things: [SUV(752), CORSA({ way: [[1, 680], [3.6, 480]] })], me: '*40 @690,160 hide', w: 'look .0.6 cross .0.8 nod', m: '.4 back sit sleep sweat .0.8 wash .0.5 sleep' },
      end_ignore: { things: [thing('car', 'eg', 596, 156, { col: '#e8dfae', roof: 'taxi', depth: 157, dir: -1, way: [[0.4, 560], [2, 694], [4, 694], [6.5, 480]] }), SUV(752), CORSA()], m: 'r sleep heart .0.8 cheer .0.6 sleep note', w: 'l look .1.6 yell anger .0.6 @696,154 hide' }
    }
  },
  sq_headhunter_1: {
    m: 'r phone/phone ? .0.8 l look .0.4 r phone/phone .0.6 again', line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { s: 'lady@og3:638,132> sit call rings' }, s: 'call say:1 ~point .0.4 call .0.6 again',
    nodes: { headhunter_listen: { m: 'r phone/phone .0.5 nod/phone .0.4 l look sweat .0.4 r phone/phone .0.5 again', s: 'call say:0.8 write/paper .0.6 call/- .0.5 again' } },
    after: {
      res_loyal: { m: 'r phone/phone say:0.4 .0.8 look/phone ... .0.5 push/phone .0.3 idle/- sad type', s: 'call ? .0.6 ~shrug .0.3 push idle type' },
      res_listen: { m: 'r look/phone .0.5 push/phone .0.4 idle/- l look ? .0.6 r look .0.5 shiver sweat .0.5 again', s: 'call .0.4 push .0.3 write/paper .0.8 nod/paper' }
    }
  },
  sq_headhunter_2: {
    line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { s: 'lady@og3:638,132> sit call rings' }, m: 'r phone/phone .0.5 ~show .0.4 phone/phone ? .0.6 again', s: 'call say:0.8 ~show .0.4 call .0.6 again',
    nodes: { offer_secrets: { m: 'l look .0.3 r look/papers .0.4 phone/phone say:0.8 look/papers .0.4 again', s: 'call ! .0.6 write/paper .0.8 call/- money .0.5 again' }, standard_interview: { m: 'r phone/phone say:1.2 ~thumbs .0.3 sweat phone/phone say:0.6 again', s: 'call zzz .0.8 look ... .0.6 again' } },
    after: {
      res_rich: { things: [thing('coinrain', 'og2', 716, 98, { late: 1, depth: 700 })], m: 'r phone/phone say:0.4 push/phone .0.4 idle/- l look .0.4 r cheer money .0.6 sleep heart', s: 'call nod say:0.5 push idle type' },
      res_fail: { m: 'r look/phone ? .1 look/phone ... .0.8 sleep/phone sad', s: 'push idle type .1 sleep .0.5 type' }
    }
  },
  sq_darknet: {
    dark: { og2: [0, 99] }, things: [thing('glow', 'og2', 700, 84, { w: 44, h: 40, col: '90,255,140', a: 0.16, steady: true, depth: 700 })], m: 'r chat/phone .0.6 l look sweat .0.4 r chat/phone .0.6 again',
    nodes: { bad: { m: 'r look/phone money .0.6 l look .0.3 r shiver/phone .0.4 chat/phone .0.5 again' } },
    after: {
      good: { dark: { og2: [0, 0.8] }, things: [], m: 'r push/phone .0.5 idle/- sleep .0.4 nod heart .0.4 type' },
      chicken: { dark: { og2: [0, 1.4] }, things: [], m: 'r shiver/phone .0.5 push/phone .0.5 idle/- sleep sweat .0.8 sleep' },
      crime: { things: [ZOOM('upload'), thing('coinrain', 'og2', 706, 98, { late: 2, depth: 700 })], people: { wichtig: 'og2:570,134>' }, m: 'r push/phone .0.8 look/- .0.8 cheer money .0.8 l look ! .0.4 shiver sweat .0.6 r type .0.5 l look .0.4 again', wichtig: '^-60,0 .2.6 *16 @636,134 look .1.4 l *16 @540,134 hide' }
    }
  },
  sq_moral_bernd: {
    line: { floor: 'og1', x: 792, y: 138, w: 90 }, extras: { b: 'bernd@og1:780,140>' }, m: 'r look/phone .0.6 ! .0.5 chat/phone .0.6 again', b: 'shiver/phone sweat .0.4 chat/phone .0.5 l look .0.3 r again',
    nodes: { deal: { m: 'r chat/phone money .0.6 look/phone .0.6 again', b: 'show/money .0.5 shiver/money .0.4 chat/phone sweat .0.5 again' } },
    after: {
      wipe: { things: [ZOOM('deleted')], m: 'r push/phone .0.2 type .0.8 push .0.4 l look .0.3 r idle/- ~thumbs', b: 'look/phone .1 ! cheer/phone heart .0.6 clap/-' },
      deny: { m: 'r push/phone .0.4 cross/- .0.8 nod', b: 'look/phone ! .0.6 yell/phone anger .0.5 sad idle/- l *22 @700,140 hide' },
      cash: { things: ['money@og2:697,118,138+3.4-0.5'], line: null, extras: { b2: 'bernd@og2:560,140>' }, m: 'r type .0.8 push .0.4 sleep .2 look .0.7 reach show/money heart', b: 'hide', b2: '.0.2 *46 @678,141 push/money .0.6 idle/- l look .0.3 *40 @540,140 hide' }
    }
  },
  sq_mom_help: {
    line: { floor: 'og3', x: 638, y: 132, people: 1 }, things: [LOWDESK('popups')], extras: { s: 'mama@og3:638,132> sit call rings', j: 'joerg@og3:640,140 hidden' }, m: 'r look/phone .0.4 ! .0.4 yell/phone .0.3 chat/phone .0.5 again', s: 'call ? .0.6 look .0.4 chat/phone .0.6 call/- .0.4 again',
    nodes: { hangup: { m: 'r yell/phone .0.4 shiver/phone .0.3 chat/phone .0.5 again', s: 'call nod .0.6 chat/phone heart .0.6 call/- again' }, troll: { m: 'r chat/phone .0.5 cross/phone .0.4 look/phone anger .0.5 again', s: 'call ! .0.5 shiver .0.4 chat/phone .0.6 call/- .0.4 again' } },
    after: {
      pull_plug: { things: [LOWDESK('popups', { lasts: 0.7 }), LOWDESK('off', { late: 0.7 })], m: 'r look/phone .1.2 ! .0.3 sleep/phone heart .0.8 ~thumbs/phone', s: 'push stand kneel push/cable .0.6 stand show/cable say:0.4 cheer/cable' },
      warn: { m: 'r yell/phone .0.3 phone/phone say:0.6 shiver/phone sweat .0.4 phone/phone .0.4 again', s: 'call .0.3 look/papers .0.5 ~show/papers .0.4 call/- say:0.4 again' },
      ignore: { things: [LOWDESK('popups'), thing('coinrain', 'og3', 690, 100, { depth: 700, late: 0.8 })], m: 'r push/phone .0.4 type/- .0.8 look ? .0.4 scratch .0.5 type', s: 'call nod .0.4 push/money .0.4 push/money .0.4 call/- nod' },
      bsi: { m: 'r look/phone .1 cheer/phone heart .0.5 +shades nod/-', s: 'call say:0.6 .0.4 look ? .0.4 ! push cheer say:0.4 clap heart' }
    }
  },
  sq_wrong_number: {
    line: { floor: 'eg', x: 800, y: 150, w: 100 }, extras: { u: 'rowdy@eg:800,152<' }, m: 'r look/phone ? .0.8 scratch/phone .0.6 again', u: 'chat/phone .0.5 l look .0.3 r look .0.3 chat/phone .0.4 again',
    nodes: { tech_joke: { m: 'r chat/phone note .0.6 cheer/phone .0.5 again', u: 'look/phone ? .0.6 scratch/phone .0.5 chat/phone .0.5 again' }, http_joke: { m: 'r chat/phone .0.6 cross/phone .0.6 again', u: 'look/phone anger .0.5 yell/phone .0.4 chat/phone .0.5 again' } },
    after: {
      boring: { m: 'r push/phone .0.4 idle/- ~shrug .0.5 type', u: 'look/phone ! .0.5 ~shrug/phone .0.4 r *22 @980,154 hide' },
      confused: { m: 'r look/phone .0.6 cheer/phone .0.6 sleep heart', u: 'look/phone ! .0.5 shiver/phone sweat .0.3 r *70 @980,154 hide' },
      block: { m: 'r type/- .0.6 ~point .0.4 push/phone .0.4 cross/- heart', u: 'look/phone ! .0.4 l look .0.2 r look .0.2 *70 @980,154 hide' }
    }
  },
  sq_ebay_1: {
    things: ['gpu@og2:704,117,137'], m: 'r look/phone .0.6 ... .0.6 scratch/phone .0.5 again',
    nodes: { cash: { m: 'r look/phone ? .0.6 shiver/phone anger .0.5 chat/phone .0.5 again' }, carpet: { m: 'r look/phone ? .0.6 show/phone .0.4 chat/phone .0.6 again' } },
    after: {
      block: { m: 'r push/phone .0.5 cross/- anger .0.8 shiver .0.4 type' },
      bad_deal: { holds: 11, shots: ['eg:540,112,1.95+1.8-11'], things: ['gpu@og2:704,117,137-0.6'], extras: { me: 'mueller@eg:516,136> hidden', k: 'neighbour@eg:620,138<' }, m: 'push/phone .0.2 reach/- .0.2 stand carry/box l *40 @560,138 hide', me: '.1.8 back carry/box .1.1 push/box .0.4 show/money ? .0.6 look/phone .0.6 sad ~shrug/phone', k: '.0.6 *46 @536,136 push/money .0.7 carry/box .0.4 r *40 @640,138 hide' },
      res_refuse: { m: 'r push/phone .0.4 look/phone .0.6 ... .0.5 cross/- anger' }
    }
  },
  sq_ebay_2: {
    things: ['gpu@og2:704,117,137'], m: 'r look/phone ! .0.5 shiver/phone anger .0.5 look/phone .0.6 again',
    after: {
      rage_quit: { shake: 0.1, m: 'r push/phone .0.3 stand yell/phone .0.4 cheer/phone .0.3 shiver/phone anger .0.6 sit push/phone .0.4 cross/- .0.6' },
      sad_deal: { holds: 11, shots: ['eg:500,112,1.95+1.6-11'], things: ['gpu@og2:704,117,137-0.6'], extras: { me: 'mueller@eg:478,136> hidden', k: 'neighbour@eg:576,138<' }, m: 'push/phone .0.2 reach/- .0.2 stand carry/box l *40 @560,138 hide', me: '.1.6 back carry/box .1.2 push/box .0.5 look/coins .0.6 ... .0.6 sleep/coins sad', k: '.0.4 *36 @498,136 push/coins .0.7 carry/box .0.3 r *46 @640,138 hide' },
      troll_fail: { holds: 11, shots: ['eg:500,112,1.95+1.6-11'], things: ['gpu@og2:704,117,137-0.6'], extras: { me: 'mueller@eg:478,136> hidden', k: 'neighbour@eg:576,138<' }, m: 'push/phone .0.2 reach/- .0.2 stand carry/box l *40 @560,138 hide', me: '.1.6 back carry/box ? .1.2 push/box .0.5 look/coins .0.4 ? .0.6 ~shrug/coins .0.4 sad', k: '.0.4 *36 @498,136 push/coins .0.7 carry/box .0.3 r *46 @640,138 hide' }
    }
  },
  sq_pager: {
    line: { floor: 'ug', x: 640, y: 132, w: 110 }, things: [thing('fanrack', 'ug', 656, 121, { depth: 125, hot: true }), thing('glow', 'ug', 600, 60, { w: 100, h: 74, col: '255,90,50', a: 0.2, depth: 700 })], m: 'r look/phone ! .0.5 shiver/phone sweat .0.4 chat/phone .0.5 again',
    nodes: { fan_boost: { m: 'r look/phone ? .0.5 scratch/phone .0.4 chat/phone sweat .0.5 again' } },
    after: {
      shutdown: { things: [thing('dead', 'ug', 596, 0, { n: 4, depth: 124 })], people: { wichtig: 'og2:570,134>' }, m: 'r push/phone .0.5 idle/- sleep .0.8 l look ! .0.4 ~shrug say:0.5', wichtig: '^-60,0 .0.8 *30 @640,134 yell anger say:0.6 ~show .0.4 cross' },
      fan_success: { shake: 0.35, things: [thing('fanrack', 'ug', 656, 121, { depth: 125 }), thing('wind', 'ug', 590, 84, { w: 70, dir: -1, depth: 700 })], m: 'r push/phone .0.5 idle/- .0.4 shiver .0.6 wash .0.4 ~thumbs heart' },
      ignore: { things: [thing('fanrack', 'ug', 656, 121, { depth: 125, hot: true }), thing('smoulder', 'ug', 660, 80, { late: 1.4, much: 1, depth: 700 }), thing('fire', 'ug', 662, 118, { w: 18, h: 16, late: 2.6, depth: 126 }), thing('sootmark', 'ug', 656, 117, { depth: 124, late: 3.2 }), ...alarmAt(600).map(t => ({ ...t, late: 2.4 }))], m: 'r push/phone .0.4 type/- .1.6 look ? .0.5 look/phone ! .0.4 shiver/phone sweat .0.5 again' }
    }
  },
  sq_elster_cat_1: {
    m: 'r look/phone ? .0.8 scratch/phone .0.6 again', line: { floor: 'og1', x: 590, y: 136, w: 100 }, elster: 'l chat/phone .0.5 r look sweat .0.4 l chat/phone .0.5 again', extras: { a: 'cfo@og1:610,139< sit talks' }, a: 'say:1 ~point/paper .0.6 look/paper .0.5 again',
    after: {
      help_cat: { things: [ZOOM('cat')], line: { floor: 'og1', x: 590, y: 136, w: 100 }, m: 'r push/phone .0.3 type .0.8 push .0.4 look .0.6 nod ~thumbs', elster: 'look/phone .1.4 ! .0.3 sleep/phone heart .0.6 push/phone idle/-' },
      deny_cat: { m: 'r push/phone .0.4 cross/- .0.8 look ... .0.5 cross', elster: 'look/phone ! .0.6 shiver/phone anger .0.6 push/phone .0.3 cross/- anger' },
      troll_cat: { things: [ZOOM('catfood')], m: 'r push/phone .0.3 type .0.5 push .0.3 push .0.3 look .0.5 cheer note .0.5 clap', elster: 'look/phone .0.8 sleep/phone heart .0.6 push/phone idle/-' }
    }
  },
  sq_food_bowl_delivery: {
    line: null, view: { x: 580, z: 1.85, y: 98 }, things: ['bowl@og1:575,126,136'], m: 'look/bowl ? .0.8 inspect/bowl .0.5 look/bowl ... .0.6 again', chantal: 'cheer/bowl heart .0.4 ~show/bowl .0.5 drink/bowl .0.5 again',
    nodes: { pretend: { m: 'drink/bowl .0.4 shiver/bowl .0.4 ~thumbs .0.3 wash/- ! sweat .0.4 again', extras: { a: 'clerk1@og1:592,134< sit' }, a: 'look .0.8 ? .0.6 again', chantal: 'cheer/bowl say:0.5 sleep/bowl heart .0.6 again' } },
    after: {
      res_hungry: { m: 'wave .0.6 cheer .0.4 wave .0.4 look .0.3 sleep sad', chantal: 'clap heart .0.6 cheer ~thumbs' },
      secret_kebab: { holds: 10, shots: ['eg:590,112,1.9+1.6-10'], things: ['bowl@og1:560,126,136', 'bowl@og1:575,126,136', thing('foodtruck', 'eg', 640, 139, { depth: 139 })], extras: { me: 'mueller@eg:596,146> hidden', c: 'chantal@eg:500,142> hidden' }, m: 'l look/- .0.3 stand *40 @440,144 hide', me: '.1.6 back reach .0.3 show/doener heart drink/doener .0.6 drink/doener .0.5 l look ! .0.3 shiver/doener', c: '.3.4 back *20 @536,142 look .0.4 cross .0.4 phoneup/phone' }
    }
  },
  sq_crypto_kai: {
    m: 'r look/phone .0.5 ? .0.5 ... .0.5 again',
    nodes: { troll: { m: 'r cheer/phone .0.5 chat/phone .0.5 cheer/phone .0.4 again' }, scam: { m: 'r look/phone .0.8 scratch/phone ? .0.5 again' } },
    after: {
      block: { m: 'r push/phone .0.4 nod/phone .0.3 push/phone idle/- sleep heart .0.6 type' },
      loss: { things: [thing('banknotes', 'og2', 700, 100, { w: 30, lasts: 2.4, depth: 700 })], m: 'r push/phone .0.4 look/phone heart .1.2 ? .0.6 shiver/phone .0.5 yell/phone sad .0.6 sleep/phone' },
      funny: { m: 'r look/phone .0.4 cheer/phone .0.4 shiver/phone .0.3 cheer/phone .0.4 wash/- .0.4 clap .0.4 again' }
    }
  },
  sq_wrong_group: {
    line: { floor: 'og1', x: 150, y: 132, w: 90 }, m: 'r look/phone ! .0.6 look/phone ... .0.6 again', chantal: 'chat/phone .0.4 cheer/phone .0.5 again',
    nodes: { spy: { m: 'r look/phone .0.6 sleep/phone .0.4 look/phone anger .0.5 again', chantal: 'look/phone .0.5 cheer/phone .0.5 chat/phone .0.5 again' } },
    after: {
      leave: { m: 'r push/phone .0.4 idle/- .0.3 cross .0.6 nod type', chantal: 'chat/phone .1.2 look/phone ? .0.5 ! .0.5 shiver/phone sweat' },
      fight: { m: 'r push/phone .0.3 idle/- cross .0.8 heart cross', chantal: 'look/phone .0.6 ! shiver/phone .0.4 push/phone .0.2 push/phone .0.2 shiver/phone .0.6 ^0,0' },
      scare: { things: [ZOOM('watched')], m: 'r push/phone .0.4 idle/- sleep heart .0.8 cheer', chantal: 'look/phone .0.6 ! shiver/phone sweat .0.4 push/phone .0.3 idle/- l look .0.4 r look .0.4 shiver' },
      snitch: { line: null, holds: 11, shots: ['og4:100,112,1.95+2.2-11'], people: { hrclerk: 'og4:90,132> sit' }, extras: { c: 'chantal@og4:152,134< hidden' }, m: 'r type/- .0.6 push .0.5 cross heart', chantal: 'hide', c: '.2.2 back sleep sad .0.8 wash .0.6 ~shrug say:0.4 sleep', hrclerk: 'look/paper .2 ~point/paper say:0.8 look/paper .0.5 ~show/paper say:0.5' }
    }
  },
  sq_mom_printer: {
    line: { floor: 'og3', x: 640, y: 134, w: 90 }, extras: { s: 'mama@og3:616,138> rings' }, things: [thing('printer', 'og3', 650, 134, { led: '#e0453a', shakes: true, depth: 136 })], m: 'r look/phone .0.5 sleep/phone ... .0.6 chat/phone .0.5 again', s: 'chat/phone .0.5 push .0.3 push .0.3 ? chat/phone .0.5 again',
    nodes: { help: { things: [thing('printer', 'og3', 650, 134, { led: '#e0453a', shakes: true, depth: 136 }), thing('smoulder', 'og3', 656, 118, { much: 0.4, late: 1, depth: 700 })], m: 'r phone/phone say:0.5 sweat .0.5 sleep/phone .0.4 phone/phone .0.4 again', s: 'phone/phone ! .0.4 shiver/phone .0.4 push/cable .0.4 phone/phone say:0.4 again' } },
    after: {
      ignore: { things: [thing('printer', 'og3', 650, 134, { led: '#e0453a', depth: 136 }), thing('smoulder', 'og3', 656, 118, { much: 0.8, depth: 700 })], m: 'r push/phone .0.4 type/- .1 look/phone ! .0.5 sleep/phone sad', s: 'show/cake ? .0.6 phoneup/phone .0.5 sad chat/phone .0.6 ~shrug' },
      plug: { things: [thing('printer', 'og3', 650, 134, { led: '#3a3f48', depth: 136, late: 0.8 }), thing('printer', 'og3', 650, 134, { led: '#e0453a', shakes: true, depth: 136, lasts: 0.8 })], m: 'r look/phone .1.2 ? .0.4 cheer/phone heart', s: 'kneel push/cable .0.5 stand show/cable .0.3 write/paper .0.6 cheer/paper heart' },
      good_son: { things: [thing('printer', 'og3', 650, 134, { feeds: true, depth: 136 })], m: 'r phone/phone say:0.5 .0.4 nod/phone .0.5 sleep/phone heart .0.5', s: 'phone/phone ! .0.4 show/paper .0.3 cheer/paper heart .0.4 clap/-' },
      bad_son: { m: 'r push/phone .0.5 idle/- .0.8 look/phone .0.6 sad sleep/phone .0.6', s: 'look/phone ... .0.6 sad chat/phone .0.8 sleep' }
    }
  },
  sq_delivery_fail: {
    line: { floor: 'eg', x: 890, y: 150, w: 100 }, extras: { c: 'courier@eg:880,152> idle/bag' }, things: ['bintall@eg:884,146,147', 'bintall@eg:898,146,146'], m: 'r look ! .0.6 ~point .0.4 chat/phone .0.5 again', c: 'l look ? .0.5 r look/bag .0.4 phone/phone .0.5 idle/bag again',
    nodes: { directions: { m: 'r ~point .0.4 yell/phone .0.4 ~point .0.4 chat/phone sweat .0.4 again', c: 'look/bag ? .0.4 ~shrug/bag .0.4 r push/bag .0.4 look/- .0.4 loop scratch .0.6 look .0.5 again', things: ['bintall@eg:884,146,147', 'bintall@eg:898,146,146', 'bag@eg:889,127,148+1.4'] } },
    after: {
      run: { line: null, holds: 11, shots: ['eg:860,116,1.8+1.8-11'], extras: { me: 'mueller@eg:760,154> hidden *66' }, m: 'push/phone .0.2 *60 @700,134 hide', me: '.1.6 back @858,154 wash sweat .0.8 show/bag .0.4 heart drink/doener .0.6', c: 'look/bag .2.8 ! push/bag .0.5 idle/- ~thumbs .0.3 r *36 @980,154 hide' },
      too_late: { line: null, holds: 11, shots: ['eg:880,116,1.8+1.8-11'], things: ['bintall@eg:884,146,147', 'bintall@eg:898,146,146', 'bag@eg:889,127,148', thing('rat', 'eg', 880, 146, { depth: 149, way: [[2.4, 840], [3.6, 886]] })], extras: { me: 'mueller@eg:780,154> hidden *50' }, m: 'push/phone .0.2 *60 @700,134 hide', me: '.1.8 back @852,154 look ! .0.8 sleep sad .0.6 again', c: 'r *40 @980,154 hide' }
    }
  },
  sq_ai_sad: {
    things: [ZOOM('botsad')], m: 'r look/phone ? .0.6 look/- .0.5 chat/phone ! .0.6 again',
    nodes: { therapy: { m: 'r nod/phone .0.5 chat/phone say:0.5 ~show .0.4 again' } },
    after: {
      panic: { things: [ZOOM('botjoke')], m: 'r yell/phone .0.3 push/phone .0.3 look/phone ... .0.6 shiver/- sweat' },
      saved: { things: [ZOOM('bothappy')], m: 'r nod/phone heart .0.5 push/phone .0.3 type/- .0.5 look .0.4 cheer' },
      doom: { things: [ZOOM('nosignal')], extras: { j: 'security@og2:560,134>' }, m: 'r push/phone .0.5 look/- .0.5 sleep .1 l look ! .0.5 shiver sweat', j: '.1 *34 @662,134 point say:0.5 cross .0.6' }
    }
  }
});
