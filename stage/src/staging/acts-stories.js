import { thing } from './acts-kit.js';
import { worded } from './words.js';
import { PLACE_ROWS } from '../sim/places.js';

// The ten stories without a best answer (8.2), played: two each for coffee,
// the server room, the errands, the telephone and lunch, and the scene every
// answer of an opening leads to (src/staging/acts.js says how a line is read,
// words.js the short hand). Each from its German text, the opening and every
// answer.
//
// Where they play: the kitchen's machine on its counter from 92 to 130 and the
// standing table from 139 to 161 with its top on 115; the corridor with the
// lift at 315, the noticeboard from 362 to 393 and the copier from 398 to 429,
// its top on 90; the racks of the server room, 26 wide from RACK_X on, between
// 66 and 121, with Müller before the fourth; the reception's counter, its top
// on 120; canteen table one from 164 to 200 with a chair on 160 and on 202.

// ---------- the kitchen ----------
/** Gabi's pot and the cups she has read already, on the standing table; the boss's, on the sill. */
const POT = 'mokka@og2:140,115,139', READ = 'cupsdown@og2:150,115,139', BOSS_CUP = 'mokkacup@og2:224,88,3';
/** The mug with his face on it, on the counter between the machine's little computer and the microwave. */
const PINK = 'pinkmug@og2:148,105,110';
const TO_SEAT = '@202,139 l sit';
/** Gabi at the next table, her back to Müller's, and what she has on it. */
const EATS = 'drink/bread .1.4 idle/bread .1.8 again', NEXT_PLATE = 'plate@eg:240,126,141';

// ---------- the server room ----------
/** Where each rack begins: 13 left of the spot before it (art/floors.js RACK_X draws them there). */
const RACK_X = PLACE_ROWS.racks.map(x => x - 13);
const R2 = RACK_X[1], R3 = RACK_X[2];
/** Before the second rack, the picture with him. */
const AT_TWO = { x: 606, z: 1.9, y: 104 };
/** A lamp of a rack: amber while it warns, green once it is content. */
const lamp = (x, y, o = {}) => thing('blinker', 'ug', x, y, { w: 5, h: 3, hz: 1, col: '242,194,48', depth: 126, ...o });
const calm = (x, y, late) => thing('blinker', 'ug', x, y, { w: 5, h: 3, hz: 0.3, col: '93,255,138', depth: 126, late });
/** Möller's flags, two rows on every rack; `gone(i)` says after how many seconds rack i has lost its own. */
const flags = (gone = () => 0) => RACK_X.flatMap((x, i) => [92, 108].map(y => thing('pic', 'ug', x + 2, y, { p: 'flagrow', depth: 126, ...(gone(i) ? { lasts: gone(i) } : {}) })));
const LABELLER = ['labeller@ug:544,66,126', thing('note', 'ug', 557, 58, { col: '#f2e27a', depth: 126 })];
/** The crate before rack two, Egon's note on its slats. */
const CRATE = ['slatcrate@ug:566,140,140', thing('note', 'ug', 573, 129, { depth: 141 })];
/** The time capsule in the foot of rack three, and the switch that has lain before it for weeks. */
const TIN = `biscuittin@ug:${R3 + 7},121,126`, SWITCH = 'blankrouter@ug:600,141,141';
/** What Kevin borrowed, laid out by size before rack two. */
const BORROWED = (lasts = [0, 0, 0, 0, 0]) => [['mouse', 558], ['mouse', 569], ['mouse', 580], ['blankrouter', 591], ['labeller', 603]].map(([p, x], i) => thing('pic', 'ug', x, 142, { p, depth: 142, ...(lasts[i] ? { lasts: lasts[i] } : {}) }));
/** The choir's stand, and the damp it leaves. */
const STAND = 'musicstand@ug:624,141,141', DAMP = [lamp(R2 + 8, 84, { w: 6, h: 4, hz: 1.5 }), thing('drip', 'ug', 598, 120, { top: 70, every: 2.4, depth: 126 })];

// ---------- the corridor, the reception, the foyer ----------
const IDEAS = 'ideabox@og2:304,96,3';
const PRINTOUT = ['ticketman@og2:381,84,3', 'petition@og2:368,89,3'];
const NOTICE = o => thing('note', 'og2', 377, 73, { big: true, col: '#e9dcc0', depth: 3, ...o });
const CLIP = 'clipflat@og2:410,90,110';
const PARCEL = 'parcel@eg:398,120,141';
/** The foyer for the unveiling: a standing table, the tin on it, the house and a photographer around it. */
const UNVEILING = {
  things: [thing('desk', 'eg', 488, 142, { w: 18, depth: 142 }), 'biscuittin@eg:491,126,143'],
  extras: { a: 'clerk1@eg:446,138>', b: 'clerk2@eg:460,146>', c: 'hrclerk@eg:516,149<', d: 'lena@eg:418,150>', e: 'tobias@eg:432,143>', press: 'greyman@eg:514,137< phoneup/phone' }
};

export const ACTS_STORIES = worded({
  // ================= Gabi reads the grounds =================
  cof_satz_1: {
    things: [POT, READ, BOSS_CUP], gabi: 'reach .0.8 idle say:2 ~show .1 ~point .1.2 again', m: 'l look .1.6 ? .1.4 again',
    after: {
      0: { m: 'reach .0.4 drink/mug .1.6 idle/mug ! .0.8 show/mug .0.6 idle/- ... .2 look .2', gabi: '.3 reach .0.5 hold/mug .1 inspect/mug .2.4 say:2.4 ~shrug idle/- wash .1.4 idle .2' },
      1: { things: [POT, READ, 'mokkacup@og2:224,88,3-1.7'], m: 'r *40 @224,128 reach .0.5 idle/mug *30 @168,136 l show/mug .0.8 idle/- .2 look .2', gabi: 'look .3.6 ... .1 reach .0.4 inspect/mug .2 say:2.4 idle/- ~point .2' },
      2: { m: 'reach .0.4 inspect/mug .1.4 say:2.2 ~point idle/- .1 look .2', gabi: '.2.6 ! .1 ... .0.8 write/paper .2.4 idle/paper .1 again' },
      3: { m: 'reach .0.4 drink/mug .1.4 idle/mug *36 @150,128 @68,125 l wash/mug .2 reach .0.6 idle/- r ~shrug .2', gabi: 'look .3 l sad say:2.2 ~shrug cross .2 again' }
    }
  },
  cof_satz_2d: {
    elster: 'l look .0.8 r say:2.4 ~point .1 cross .1.4 again', m: 'l ? .1.6 look .1.4 again',
    after: {
      0: { m: 'say:1.6 ~point .2 look .2', elster: 'idle .1.6 ... r look .1.6 say:1.4 reach .0.5 idle/tea *30 @262,134 .0.4 scratch/tea .0.8 idle/tea *30 off:296,134' },
      1: { m: 'nod .0.8 idle say:1 *36 off:296,134', elster: 'idle .2 nod .1 idle/tea drink/tea .1.6 idle/tea .2 again' },
      2: { m: 'look/mug say:1.6 .1 drink/mug .1.4 idle/mug .2 again', elster: 'idle .1.6 look ? .1.6 say:1 cross .1 *28 off:296,134' }
    }
  },
  srv_satz_2a: {
    view: AT_TWO, things: CRATE, m: '^-40 l look .1.4 ? .1 =-46 inspect .1.4 idle =-40 scratch .1 again',
    after: {
      0: { m: 'l *30 @577,134 up:10 raise/cable .1.2 tinker/cable .1.6 raise/cable .0.8 idle/- ! .0.8 up:0 @600,134 l look sweat .2' },
      1: { things: [...CRATE, 'bust@ug:570,138,141+2.4-3.6'], m: 'l @592,134 crouch tinker/driver .1.6 push/driver .0.6 idle/driver ! .1.4 look/driver .1.8 tinker/driver .1.6 idle/- stand sweat .1 look .2' },
      2: { things: ['slatcrate@ug:566,140,140-1.5', thing('note', 'ug', 573, 129, { depth: 141, lasts: 1.5 })], m: 'l @590,134 reach .0.6 carry/box *22 @552,138 hide' }
    }
  },
  call_satz_2b: {
    wichtig: 'anger say:2.4 ~shrug .1 say:2 sad .1.2 again', m: '? .2 ... .2.4 again',
    after: {
      0: { silent: true, m: 'say:2 .2.4 note idle .0.9 type', wichtig: '.2 ! .1.2 ... .1.6 idea say:2 ~point .1.4 again' },
      1: { silent: true, m: 'idle .0.6 typefast .2.2 idea off:560,136', wichtig: '.2 ? .2 sad .2.4 again' },
      2: { silent: true, m: 'say:1.4 idle .0.6 typefast .1.6 type note', wichtig: '.1.6 heart ~thumbs idle .0.8 lean' }
    }
  },
  sq_satz_2c: {
    things: ['pigeon@eg:398,119,141'], gabi: 'wave .0.8 cheer .0.6 idle say:2 ~point .1 look .1.2 again', m: 'r look ! .1.6 ? .1.4 scratch .1 again',
    after: {
      0: { m: 'say:1.8 ~shrug .2 sweat .2 look .2', gabi: 'idle .1.8 nod .1 idle say:2 ~point write/pen .1.6 idle/- .2' },
      1: { things: ['pigeon@eg:398,119,141-1.3'], m: 'r >14 reach .0.6 carry/pigeon *30 off:470,130', gabi: 'idle .1.4 ! .1 wave .1.4 idle sad .2' },
      2: { m: 'say:2.2 ~point .1 look .2', gabi: 'write/pen .2 heart .1.2 again' }
    }
  },

  // ================= the shadow =================
  cof_schatten_1: {
    moeller: 'r reach .0.8 idle/mug ! .0.6 reach .0.5 idle/- &mueller say:2.4 ~shrug loop hold/clipboard .2 nod/clipboard .1.4 hold/clipboard look .1.6 again', m: 'l ! .1 look .1.6 ? .1.6 scratch .1 again',
    after: {
      0: { m: 'say:1.6 ~point cross .2 look .2', moeller: 'hold/clipboard .1.6 say:2.2 ~show .0.6 reach .0.5 idle/mug .0.8 write/clipboard .2.2 idle/clipboard .1.4 again' },
      1: { m: 'r ~point say:1.6 push .0.4 idle .0.3 push .0.4 idle ~show say:2 l ~point say:1.6 .1 again', moeller: 'write/clipboard .1.6 ? say:1 write/clipboard .2 nod/clipboard .0.8 again' },
      2: { m: 'r reach .0.6 idle/mug *26 @188,130 .1.2 @226,132 loop drink/mug .1.2 idle/mug .1.6 again', moeller: 'hold/clipboard .0.8 nod/clipboard .0.6 hold/clipboard *26 @170,131 .1.2 @208,133 loop r hold/clipboard .1.4 write/clipboard .1.2 again' }
    }
  },
  srv_schatten_2a: {
    view: { x: 622, z: 1.7, y: 101 }, things: [...flags(), ...LABELLER], m: 'r inspect .1.2 idle =-20 l inspect .1.2 idle ! .0.8 =0 r look .1 scratch .1 again',
    after: {
      0: { m: 'r tinker .2 idle note .1 =-24 l tinker .2 idle =0 sweat .1.4 again' },
      1: { things: [...flags(i => 2.6 + i * 1.35), ...LABELLER, thing('bucket', 'ug', 612, 143, { depth: 143, late: 1.4 })], m: 'l *46 @552,134 tinker/cutters .0.7 @582,134 tinker/cutters .0.7 @612,134 tinker/cutters .0.7 @642,134 tinker/cutters .0.7 @672,134 tinker/cutters .0.7 @700,134 tinker/cutters .0.7 idle/- *30 @614,134 l ? scratch .2 look .2' },
      2: { m: 'r reach .0.5 tinker .1 l =-30 reach .0.5 tinker .1 idle =0 r note .1 ~shrug .2 look .2' }
    }
  },
  call_schatten_2b: {
    gabi: 'heart say:2.4 ~show .0.8 say:2 ~point .1.2 again', m: '? .2 ! .2 sweat .2 again',
    after: {
      0: { silent: true, m: 'say:1.6 idle .0.6 lean .2 zzz .3', gabi: '.1.6 heart idle .1 type' },
      1: { silent: true, m: 'say:1.6 .2.4 ! sweat idle .0.6 look .0.8 typefast .2 type', gabi: '.1.6 ? .1 say:2 ~shrug .2 idle' },
      2: { silent: true, m: 'say:1.2 idle .0.6 stand idle/cable *40 off:560,136', gabi: '.1.4 heart idle .2 type' }
    }
  },
  sq_schatten_2c: {
    things: [CLIP], m: '^-16 look .1.4 ? .1 inspect .1.6 ! .1 again',
    after: {
      0: { things: ['clipflat@og2:410,90,110-0.7'], m: 'reach .0.5 idle/clipboard .2 show/clipboard .1.4 idle/- .2 look/pen ! .2' },
      1: { things: ['clipflat@og2:410,90,110-0.7', 'clipflat@og2:410,90,110+4.6'], m: 'reach .0.5 write/clipboard .3 idle/clipboard reach/clipboard .0.5 idle/- note .2 look .2' },
      2: { things: [CLIP, 'paper@og2:421,90,110+4.6'], m: 'reach .0.6 write/paper .3 reach/paper .0.5 idle/- note .2' }
    }
  },

  // ================= the time capsule =================
  srv_kapsel_1: {
    view: { x: 624, z: 1.9, y: 104 }, things: [TIN, SWITCH], m: '^-14 l crouch inspect .1.6 ? .1 reach .0.6 idle .1 look .1.6 again',
    after: {
      0: { m: 'l crouch write/paper .2 reach/paper .0.6 idle/- push .0.5 idle tinker/driver .1.6 idle/- stand note .2 look .2' },
      1: { things: [`biscuittin@ug:${R3 + 7},121,126-1.6`, SWITCH, 'biscuittin@ug:606,141,142+1.6', 'envelope@ug:622,142,143+4'], m: 'l crouch tinker/driver .1.4 push/driver .0.5 ! idle/- .0.6 look/frame .1.6 look/disk .1.2 look/coin .1 look/letter ! .2' },
      2: { things: [`biscuittin@ug:${R3 + 7},121,126-0.9`, SWITCH], m: 'l crouch reach .0.6 stand idle/biscuittin *30 @552,138 hide' }
    }
  },
  srv_kapsel_2c: {
    view: { x: 628, z: 1.9, y: 104 }, things: [TIN, SWITCH], egon: '^30,2 l hold/tin .1.6 say:2 ~show/tin .1.2 hold/tin .1 again', m: '^-14 l crouch inspect .1.8 ! stand loop r ? .1.6 look .1.4 again',
    after: {
      0: { things: [TIN, SWITCH, 'tin@ug:657,139,142+4.6', thing('zap', 'ug', 660, 133, { depth: 143, late: 4.8, lasts: 2.2 })], egon: 'write/paper .3.2 show/paper .1.4 idle/- crouch tinker/driver .2.6 stand say:1.6 .2', m: 'r look .3.2 ? =8 write/pen .1.2 idle/- =-14 sweat .2 look .2' },
      1: { things: [TIN, 'blankrouter@ug:600,141,141-5.6'], egon: 'look/tin .1 look .1 say:1.2 idle/tin .0.6 tinker/cable .2 idle/tin *24 @552,138 hide', m: 'r say:1.2 ~shrug .2.6 l =-32 crouch reach .0.5 tinker/driver .2.4 idle/- stand note .2' },
      2: { things: [TIN, SWITCH, 'tin@ug:657,139,142+7.2', thing('zap', 'ug', 660, 133, { depth: 143, late: 7.4, lasts: 2 })], m: 'r show/usb say:1.6 .1 reach/usb .0.4 idle/- ... .2 sweat .2', egon: 'hold/tin .1.8 reach .0.4 look/usb .1.6 say:1.4 ? .1.2 idle/hanky .0.8 crouch tinker/driver .2.4 stand write/pen .1.6 idle/tin .2' }
    }
  },
  cof_kapsel_2a: {
    egon: 'l tinker/mug .2 idle/mug say:2.4 .0.8 loop r show/- .2.4 idle .1 again', m: 'l sweat .1.6 ... .1.6 again',
    after: {
      0: { m: 'cross say:1.8 .3 show/letter .1 idle/- .0.6 loop look/disk .1.6 idle/disk .1.6 again', egon: 'idle .1.8 anger say:2.6 ~point .0.6 show .1.2 idle/letter .1 look/letter .2 again' },
      1: { m: 'show/letter .1 idle/- .2 look .2', egon: 'idle .1 reach .0.5 inspect/letter .1.6 look/paper .2.2 idle/- say:2 .0.8 *26 @72,125 l loop wash/mug .2 idle/mug .0.8 again' },
      2: { m: 'look/paper say:3 .0.6 say:2.4 idle/paper .1 idle/- .2 look .2', egon: 'idle .6.2 reach .0.5 idle/paper .1 *22 @214,130 l ... say:1.4 .1 *22 off:296,134' }
    }
  },
  sq_kapsel_2b: {
    ...UNVEILING, wichtig: 'r raise/disk say:2.4 cheer/disk .0.8 show/disk say:2 ~point .1 again', m: 'l ! .1.4 sweat .1.6 again',
    a: 'clap .1.2 idle .2.6 again', b: 'idle .0.8 clap .1 idle .2.4 again', c: 'idle .1.6 clap .1 idle .2 again', d: 'idle .2.4 ? .2 again', e: 'idle .1.2 clap .1.2 idle .3 again', press: 'phoneup/phone .2.4 idle/phone .1 again',
    after: {
      0: { m: 'reach .0.5 inspect/disk .1.6 say:2.6 ~show/disk .0.8 say:2 idle/disk .2', wichtig: 'idle/- .2.4 nod heart .2.6 clap .1.2 idle .2 again', press: 'phoneup/phone .4.6 ! .0.4 idle/phone .2 again', a: 'idle .5.4 clap .1.4 idle .2 again', c: 'idle .5.8 clap .1.2 idle .2 again' },
      1: { m: 'reach .0.5 look/disk .1.2 say:1.6 ~shrug/disk .2 idle/disk .2', wichtig: 'idle/- .2.6 ! idea loop say:3 ~show .0.6 say:3 ~point .0.6 again', a: 'idle .2.8 ? .2.4 zzz .3 again', d: 'idle .3.4 ! .2 ... .3 again' },
      2: { m: 'say:1.2 reach .0.4 idle/disk *36 off:470,130', wichtig: 'idle/- .1.2 nod .1 loop drink/glass .1.2 idle/glass .2.4 again', a: 'drink/glass .1.2 idle/glass .2.6 again', c: 'idle/glass .1.4 drink/glass .1.2 idle/glass .2 again', e: 'idle/glass .2.2 drink/glass .1 idle/glass .2.4 again' }
    }
  },

  // ================= the choir =================
  srv_chor_1: {
    view: { x: 636, z: 1.7, y: 102 },
    extras: { a: 'clerk1@ug:664,126< hold/folder', b: 'clerk2@ug:680,125< hold/folder', c: 'hrclerk@ug:696,127< hold/folder', d: 'gossip1@ug:670,139< hold/folder', e: 'gossip2@ug:690,140< hold/folder' },
    m: '^-66,4 r ! .1.6 ? .1.6 look .1.4 again', egon: '^16,-8 r hold/folder .2 ... .2.4 again',
    sonntag: '^-40,1 r raise .0.8 idle .0.4 look .0.8 l say:2.4 ~show r raise .1 again', holger: '^46,7 l hold/folder .1.4 note .2.4 again', student: '^28,3 l hold/folder .2.2 note .2 again',
    a: 'idle/folder .0.6 note .2.6 again', b: 'idle/folder .1.8 note .2.4 again', c: 'idle/folder .2.6 note .2 again', d: 'idle/folder .1.2 note .2.8 again', e: 'idle/folder .3 note .2.2 again',
    after: {
      0: { m: '*30 @628,124 r loop note .2.4 say:2 again', egon: 'hold/folder .1.6 =26 loop note .2.6 say:2 .0.6 again', sonntag: 'r raise .1 idle .0.4 raise .0.6 idle note .2 again' },
      1: {
        m: 'say:1.6 ~point .2 look .2', sonntag: 'l .1.4 anger idle .1 *30 @552,138 hide', holger: '.1.8 sad *30 @552,138 hide', student: '.2.4 *30 @552,138 hide', egon: 'hold/folder .5.4 *26 @552,138 hide',
        a: 'idle/folder .2 *30 @552,138 hide', b: 'idle/folder .2.8 *30 @552,138 hide', c: 'idle/folder .3.6 *30 @552,138 hide', d: 'idle/folder .1.6 *30 @552,138 hide', e: 'idle/folder .3.2 *30 @552,138 hide'
      },
      2: { m: 'say:1.2 ~show .2.6 write/pen .1.6 idle/- .2', sonntag: 'l .1.2 nod .1 idle say:2 show/paper .2 idle/paper nod/paper .2', egon: 'hold/folder .4 *26 @594,133 l look .3 ... .2' }
    }
  },
  cof_chor_2b: {
    wichtig: 'r say:2.4 ~point .0.8 say:2 ~show .1.2 again', m: 'l ! .1.4 sweat .1.6 again',
    after: {
      0: { m: 'say:1.6 ~shrug .1.6 sweat say:2 ~point .1 look .2', wichtig: 'idle .1.6 say:1.6 ~point .2.4 sad cross .1 *30 off:296,134' },
      1: { wichtig: 'cheer heart .0.6 reach .0.4 push .0.3 idle .0.3 push .0.3 idle .0.3 push .0.3 idle say:1.6 ~thumbs .1.4 again', m: 'nod .0.8 idle say:1 reach .2.2 idle sweat .2 look .2' },
      2: { m: 'say:2 ~show .2 ! sweat .2', wichtig: 'idle .2 ! .0.8 idea say:2.6 ~show cheer .1 idle say:2 ~point .1 again' }
    }
  },
  call_chor_2a: {
    extras: { s1: 'sonntag@og1:446,133> hold/folder', s2: 'holger@og1:492,134< hold/folder', s3: 'student@og1:458,137> hold/folder' },
    markus: 'anger say:2.4 ~point .0.6 say:2 ~shrug .0.6 say:1.2 .0.8 again', m: '! .2 ... .2.4 again',
    s1: 'idle/folder .0.6 note .2.6 again', s2: 'idle/folder .1.8 note .2.4 again', s3: 'idle/folder .2.8 note .2 again',
    after: {
      0: { m: 'say:2 ~shrug .2 note .2.4', markus: '.2 ? .1 idea heart say:2.4 ~show .1 money .2.4 again' },
      1: { silent: true, m: 'say:1.2 idle .0.6 typefast .2 type note', markus: '.1.6 heart ~thumbs .1 idle/- .2', s1: 'idle/folder .3 *30 @520,134 hide', s2: 'idle/folder .3.6 *30 @524,136 hide', s3: 'idle/folder .4.2 *30 @520,136 hide' },
      2: { silent: true, m: 'idle .0.6 off:560,136', markus: '.2 ? .2 heart .2' }
    }
  },
  srv_chor_2c: {
    view: { x: 618, z: 1.85, y: 103 }, things: [...DAMP, STAND], m: '^8 l look .1.4 ? .1 =-8 look/paper .1.6 idle/- note .1 =8 again',
    after: {
      0: { m: 'l *30 @556,136 push .0.8 idle r note .2 look .2' },
      1: { things: [lamp(R2 + 8, 84, { w: 6, h: 4, hz: 1.5, lasts: 4.6 }), calm(R2 + 8, 84, 4.6), STAND], m: 'l =-8 write/pen .1.2 reach/paper .0.6 idle/- .0.6 =8 sad .2 look .2' },
      2: { things: [...DAMP, STAND, 'dehumid@ug:586,143,143+5.8', thing('bucket', 'ug', 572, 143, { depth: 143, late: 6.6, full: true })], m: 'l *34 @552,138 hide .1.6 back carry/box @602,136 reach .0.6 idle/- r look .1 note .2' }
    }
  },

  // ================= the idea box =================
  sq_ideen_1: {
    things: [IDEAS], m: 'l look .1.4 ? <20 reach .0.5 look/paper .1.6 idle/- =0 scratch .1 again',
    after: {
      0: { things: [IDEAS, 'paper@og2:401,90,110+3.9', 'paper@og2:410,90,110+4.5', 'pile@og2:418,90,110+5.1'], m: 'l <20 reach .0.5 idle/papers *32 @412,125 reach/papers .0.5 idle/- tinker .2 reach .0.4 idle/letter note .2' },
      1: { m: 'l write/paper .1.6 show/paper .0.6 <20 reach/paper .0.5 idle/- look .0.6 r note .2' },
      2: { m: 'l <20 reach .0.5 idle/papers *32 off:560,136' }
    }
  },
  cof_ideen_2b: {
    chantal: 'r phoneup/phone anger say:2.4 look/phone .1.4 again', markus: 'l show say:1.6 ~point .1.6 cross .1 again', kevin: 'r sad .2 ... .2.4 again', m: 'l sweat .1.2 r .1.2 l .0.6 again',
    after: {
      0: { m: 'reach .0.5 show/letter .0.8 look/paper say:2.4 idle/paper .0.6 ~show/paper say:2 .1 again', chantal: 'idle/- .2 clap heart .1 idle .1 say:1.6 again', markus: 'idle .2.4 clap .0.8 write/pen .1.2 idle/- say:1.4 .1 again', kevin: 'idle .5 reach .0.4 raise/paper .2.4 ! sweat .2' },
      1: { m: 'say:1.6 ~shrug .1 sad .1 say:2 ~show .2 look .2', markus: 'idle .1.6 cross say:1 .2 anger .2.4 again', chantal: 'idle/- .1.6 ! say:1 cross .2.4 anger .1 again', kevin: 'idle .6 ? say:1.6 sad .2.4 again' },
      2: { m: 'say:1.8 ~point .2 look .1.6 sweat .2', chantal: 'nod/phone .0.6 chat/phone .2.6 idle/phone heart say:1.4 .1 again', markus: 'idle .1 nod ~thumbs .1.6 idle look .2 again', kevin: 'idle .1.4 nod .2 idle ... .2 again' }
    }
  },
  sq_ideen_2c: {
    things: [IDEAS], wichtig: 'r show/paper say:2.4 heart .0.8 ~point say:2 cheer/paper .0.8 show/paper .1 again', kevin: 'l +badge heart .1.2 cheer .0.8 idle .0.6 nod .1.4 idle .1 again', m: 'l ! .1.4 r ? .1.2 l sweat .1.2 again',
    after: {
      0: { m: 'l say:1.4 ~shrug .2 sweat .2', wichtig: 'idle/paper .1.4 nod/paper heart .0.8 idle/paper say:1.6 ~thumbs .1.4 again', kevin: 'heart .2 idle ~thumbs .2 again' },
      1: { m: 'r reach .0.5 show/phone say:1.6 reach/phone .0.5 idle/- .2 sad .2', kevin: 'idle .2.6 ! reach .0.4 raise/phone heart .1.4 idle/phone .2', wichtig: 'idle/- nod .2 idle ~thumbs .2.4 again' },
      2: { m: 'r say:1.8 ~point .2 look .2', kevin: 'idle .1.8 nod .0.8 idle *44 @296,134 hide .1.6 back @356,123 l show/paper heart say:1.6 ~point .2', wichtig: 'idle/- nod heart .2 idle ~thumbs .3 again' }
    }
  },
  call_ideen_2a: {
    wichtig: 'anger say:2.6 show/paper .1.6 call/- say:2 ~point .1.2 again', m: 'sweat .2.4 ... .2 again',
    after: {
      0: { m: 'say:1.4 .3 ! .1 sweat .2.4', wichtig: 'call/- .1.4 ! .2.4 ... say:1.6 heart .2.4 again' },
      1: { m: 'say:2.4 ~shrug .2 note .2.4', wichtig: 'call/- .2.4 ... .1.4 say:1.6 idea .2.4 again' },
      2: { silent: true, m: 'say:1.4 .2 sad idle .0.9 type', wichtig: 'call/- .1.4 ! heart say:1.6 idle ~thumbs .1 write/pen .2' }
    }
  },

  // ================= the wrong group =================
  sq_gruppe_1: {
    m: 'look/phone .1.6 ! .1 anger .1.6 again',
    after: {
      res_humor: { m: 'chat/phone .1.6 look/phone .2 ! .1 sweat .2.4 again' },
      res_grau: { things: ['phone@og2:700,117,134+0.8'], m: 'reach/phone .0.6 idle/- type .2 ... .2.4 again' },
      res_screenshot: { m: 'chat/phone .1.2 look/phone ! .1.4 ... .2 sweat .2.4 again' }
    }
  },
  cof_gruppe_2a: {
    things: [PINK], chantal: 'r phoneup/phone .2 say:2 heart .1 again', m: 'r look ! .1.4 ? .1.4 scratch .1 again',
    after: {
      0: { m: 'l say:1.6 ~point .1 chat/phone .2.6 idle/phone ! .2', chantal: 'idle/phone say:2 ~show .2.4 sad look/phone .1.4 idle/- .2' },
      1: { things: ['pinkmug@og2:148,105,110-1.3'], m: 'r >20 reach .0.6 l drink/pinkmug .1.4 idle/pinkmug ... .1 loop drink/pinkmug .1.2 idle/pinkmug .1.6 again', chantal: 'phoneup/phone .2 heart cheer/phone say:1.6 loop phoneup/phone .2.4 again' },
      2: { things: ['pinkmug@og2:148,105,110-1.3'], m: 'r >20 reach .0.6 idle/pinkmug *34 off:296,134', chantal: 'idle/phone ? .1.6 look/phone .2 ~shrug .2' }
    }
  },
  call_gruppe_2c: {
    chantal: 'sweat say:2.4 .0.6 say:2 tinker/pen .1.2 call/- say:1.6 .0.8 again', m: '? .2 ... .2.4 again',
    after: {
      0: { m: 'say:1.4 .3 ... .2.4', chantal: 'call/- .1.4 ! .1.6 sad say:2 .1 idle .2' },
      1: { m: 'say:1.6 ~shrug .3 zzz .2.4', chantal: 'call/- .1.6 sweat .0.8 say:3 ~show say:3 heart .1 idle tinker/pen .1.2 idle/pen .2' },
      2: { silent: true, m: 'say:1.8 .2 note idle .0.9 type', chantal: 'call/- .1.8 heart say:1 idle .0.6 typefast .3 cheer .1 type' }
    }
  },
  sq_gruppe_2b: {
    things: PRINTOUT, m: 'l look .1.6 ! .1 anger .1.4 again',
    after: {
      0: { things: ['ticketman@og2:381,84,3-1.6', 'petition@og2:368,89,3-2.1'], m: 'l <12 reach .0.5 reach .0.5 idle/papers *36 off:296,134' },
      1: { m: 'l <12 write/pen .1.6 idle/- note =0 r .2 look .2' },
      2: { m: 'l look .1 chat/phone .1.6 phone/phone say:2 .1.2 say:1.6 idle/- note .2' }
    }
  },

  // ================= the mother =================
  call_mutter_1: {
    m: '? .2 ! .1.6 ... .2 again',
    after: {
      0: { silent: true, m: 'reach .0.5 push .0.3 idle .0.2 push .0.3 call/- .1.2 ! sweat .1 idle .0.9 type' },
      1: { m: 'say:2.4 ~point .1 say:2.4 ~shrug .1 ... .1.4 again' },
      2: { silent: true, m: 'idle .0.5 type .3 note .2.4 ! .2.4 again' },
      3: { silent: true, people: { kevin: 'og2:668,137> call/handset' }, m: 'show/handset say:1.2 idle/- off:560,136', kevin: 'say:2 .1.6 heart say:1.4 .2 again' }
    }
  },
  cof_mutter_2a: {
    wichtig: 'l look .0.8 r look .0.6 tinker/mug .1.6 idle/mug say:2 ? .1.2 again', m: 'l ? .1.6 sweat .1.6 again',
    after: {
      0: { things: ['mug@og2:99,105,110+4.4'], m: 'say:0.8 .3 look .2 ... .2', wichtig: 'idle/mug .0.8 ! .2.6 ... reach/mug .0.5 idle/- .0.6 scratch .1 idle *30 off:296,134' },
      1: { m: 'say:1.6 ~shrug .2 look .2 sweat .2', wichtig: 'idle/mug .1.6 sad .1 say:2.6 .0.6 idle/- >10 push .0.4 idle .0.3 push .0.4 idle note .2' },
      2: { things: ['mug@og2:99,105,110+2.4'], m: 'say:1.8 .2.4 nod .2 idle ... loop .2.4 zzz .2 again', wichtig: 'idle/mug .1.8 ! reach/mug .0.4 idle/- r look .2 say:1 .1 l loop say:3 ~show .0.6 say:3 ~point .0.6 again' }
    }
  },
  sq_mutter_2b: {
    things: [PARCEL], gabi: 'say:1.6 ~point .1.2 heart .1.6 again', m: 'r look .1.4 ? .1.2 again',
    after: {
      0: { things: ['parcel@eg:398,120,141-1.3'], m: 'r >14 reach .0.6 show/knit .1.6 ? idle/knit *30 off:470,130', gabi: '.2.2 heart .1.6 wave .1 idle .2' },
      1: { things: ['parcel@eg:398,120,141-1.3'], m: 'r >14 reach .0.6 show/knit .1.4 ... idle/knit *30 off:470,130', gabi: '.2.2 ? .1.6 idle .2' },
      2: { m: 'r >14 reach .0.6 look/knit .1.4 idle/- write/pen .2.4 show/letter .0.8 idle/- note .2', gabi: '.6 reach .0.4 look/letter .1.6 push/stamp .0.4 idle/letter heart .2' }
    }
  },
  call_mutter_2c: {
    m: '? .2 ... .2 sweat .2',
    after: {
      0: { silent: true, m: 'say:2 .1.2 say:1.4 .2 heart idle .0.9 type' },
      1: { silent: true, m: 'say:2.4 ~shrug .1.4 sweat .2 idle .0.9 type' },
      2: { silent: true, m: 'say:1.6 reach .0.4 push .0.3 idle .0.8 note lean .3 type' }
    }
  },
  srv_mutter_2d: {
    view: AT_TWO, things: ['laptop@ug:585,137,142'], kevin: '^-44,5 r ground loop tinker/cable .2.4 say:2 .0.6 again', m: '^-22 l look .1.6 ? .1.2 scratch .1 again',
    after: {
      0: { things: ['laptop@ug:585,137,142-2.2'], m: 'l say:1.4 @600,134 reach .0.6 idle/laptop .1 r .2 look .2', kevin: 'wave say:1.2 .1.2 sad tinker/cable .1.6 stand idle/- *30 @552,138 hide' },
      1: { m: '@600,136 l ground loop tinker/cable .2.4 sweat .1 again', kevin: 'tinker/cable .2 heart .1.4 again' },
      2: { m: 'r chat/phone .2.6 note loop phone/phone say:2.2 sweat .1.2 again', kevin: 'tinker/cable .3 ? look/cable .1.4 tinker/cable .2 again' }
    }
  },

  // ================= the mailing list =================
  call_fehler_1: {
    elster: 'sweat say:2.4 .0.6 say:2 ... .1.2 again', m: '! .2 sweat .2.4 again',
    after: {
      0: { silent: true, m: 'say:1.6 idle .0.5 type .1.6 look .2.4 ! .1.6 sweat .1 typefast .2 type', elster: '.1.6 ... idle .0.6 type' },
      1: { silent: true, m: 'idle .0.5 typefast .3 ! .0.8 typefast .2 type sweat .1 call say:1 idle .0.9 type', elster: '... .4 heart idle .2 type' },
      2: { silent: true, m: 'say:1.6 .3 note .2 idle .0.9 typefast .2 type', elster: '.1.6 ! .1.4 ? say:1 .1.2 idle look/folder .1.4 push/folder .0.6 call/- say:1.6 idle .0.5 write/pen .3' }
    }
  },
  call_fehler_2c: {
    elster: 'say:2.6 .0.8 say:2.4 ~point .1.2 again', m: '! .1.6 sweat .2 ... .2 again',
    after: {
      0: { silent: true, m: 'say:1.6 .2.4 ! idle .0.9 type sweat .2', elster: '.1.6 anger idle .0.8 *34 off:470,128' },
      1: { silent: true, m: 'say:1.8 ~shrug .3 note idle .0.9 type', elster: '.1.8 ... .1.6 say:1.4 idle .0.6 write/pen .2 type' },
      2: { silent: true, m: 'say:2.4 sad .2.4 ... idle .0.6 write/pen .2 type', elster: '.2.4 ... say:1.6 ~shrug idle .0.6 push/folder .0.8 idle/folder .2' }
    }
  },
  cof_fehler_2a: {
    markus: 'r lean/mug .2 say:2 drink/mug .1 idle/mug say:2.2 ~point .1 again', m: 'r reach .0.8 idle/mug l loop ? .1.6 sweat .1.6 again',
    after: {
      0: { m: 'say:1.6 ~point .2 drink/mug .1.4 idle/mug .2 again', markus: 'idle/mug .1.4 ! sweat .1 say:2 ~shrug .1 drink/mug .1.4 idle/mug .2 again' },
      1: { markus: 'idle/mug .1.4 heart say:1.6 ~point .1 say:1.4 ~shrug cross/mug .2 again', m: 'say:1.4 .2.4 ! drink/mug .1.4 idle/mug ... sweat .2' },
      2: { things: ['chocolate@og2:93,105,110+1.1-3.6'], m: 'show/chocolate .0.6 l reach/chocolate .0.5 idle/mug .2 look/mug .2', markus: 'idle/mug .1.6 look/mug .1.4 say:2.4 ~shrug .0.4 reach .0.5 idle/chocolate say:1.2 .2' }
    }
  },
  sq_fehler_2b: {
    things: [NOTICE()], m: 'l look/papers .1.6 ? .1 <10 inspect .1.4 idle/papers ! =0 sweat .1 again',
    after: {
      0: { things: [NOTICE({ lasts: 1.7 }), NOTICE({ col: '#f4f4ef', late: 7 })], m: 'l <12 reach .0.5 reach .0.4 idle/paper .0.8 r *34 off:560,136' },
      1: { m: 'l look/papers .2 write/pen .2.4 idle/papers note .2' },
      2: { m: 'l write/pen .1.2 idle/papers *34 off:472,128' }
    }
  },

  // ================= the sweepstake =================
  lunch_tipp_1: {
    things: ['steak@eg:186,126,141', 'envelope@eg:175,126,141', 'paper@eg:166,126,141'], markus: '@160,139 r sit loop show/paper say:2.4 ~point .0.8 idle/paper heart .1.2 again', m: `${TO_SEAT} loop reach .0.4 idle ? .1.4 look .1.6 again`,
    after: {
      0: { things: ['steak@eg:186,126,141', 'envelope@eg:175,126,141-2.2', 'paper@eg:166,126,141-2.8'], m: 'say:1.6 reach .0.5 idle/letter .0.8 idle/- stand carry/tray *30 off:296,134', markus: 'idle/- .1.6 ! shrug say:1.6 .1 idle sad .2' },
      1: { m: 'say:1.4 show/money .0.8 idle/- .1 reach .0.4 idle .2 sweat .2', markus: 'idle/paper .1.4 heart cheer/paper say:1.6 write/pen .1.4 raise/paper .2 idle/paper .2' },
      2: { m: 'say:1.4 ~point .2.4 look .1.6 ! .1 sweat .2', markus: 'idle/paper .1.4 point/paper say:1.4 idle/paper .2' }
    }
  },
  cof_tipp_2c: {
    markus: 'r say:1.6 ~show .1.2 cross .1.2 again', chantal: 'l say:1.4 ~point anger .1.4 cross .1 again', m: 'l sweat .1.2 r .1.2 l look/letter .1.4 again',
    after: {
      0: { m: 'raise/letter .1.2 *34 @91,128 l reach/money .0.6 push/money .0.4 reach/money .0.5 push/money .0.4 idle/- r say:1.6 ~thumbs .2', markus: 'idle .2 ! .1.6 anger say:1 .1.4 show .1.6 loop reach .0.5 drink/mug .0.8 idle/mug .0.6 again', chantal: 'idle .2 ! .1 anger say:1.2 ~shrug .1.4 cross .2 again' },
      1: { m: 'look/paper .0.8 l show/money .0.8 idle/paper r show/money .0.8 look/paper say:1.4 ~shrug .2 again', chantal: 'idle .2.6 ! anger say:1.6 ~point .1 look .1.2 yell say:1.4 cross .1 again', markus: 'idle .1 reach .0.4 idle/money heart .2.4 nod/money say:1.2 ~thumbs .2 again' },
      2: { m: 'look/letter .0.8 say:1.2 *34 off:296,134', markus: 'idle .1.4 ! say:1.4 ~show .1 sad .1.4 cross .2 again', chantal: 'idle .1.6 ? .1 anger say:1.2 ~shrug .2 again' }
    }
  },
  srv_tipp_2a: {
    view: AT_TWO, things: [lamp(R2 + 6, 96)], m: '^-40 l look .1.6 ? =-46 inspect .1.4 idle =-40 sweat .1 again',
    after: {
      0: { things: [lamp(R2 + 6, 96), 'stool@ug:596,140,130+0.2'], m: '.0.4 @604,137 l sit loop look .2.4 sweat .1.6 again' },
      1: { things: [lamp(R2 + 6, 96, { lasts: 3.2 }), calm(R2 + 6, 96, 6.2)], m: 'l =-46 tinker/driver .1.4 reach .0.5 idle/blackbox .0.6 reach/blackbox .0.5 idle/- tinker/driver .1.2 idle/- note =-40 .2 look .2' },
      2: { things: [lamp(R2 + 6, 96, { lasts: 2.3 }), thing('glow', 'ug', R2 + 4, 94, { w: 9, h: 7, col: '242,194,48', a: 0.35, depth: 126, late: 2.3 })], m: 'l =-46 reach/tape .0.6 tinker/tape .1.2 idle/- =-40 look .1 sweat .2 look .2' }
    }
  },
  call_tipp_2b: {
    chantal: 'heart say:2.4 .0.6 look/letter .1 call/- say:2.4 money .1.2 again', m: '? .2 ... .2 sweat .1.4 again',
    after: {
      0: { silent: true, m: 'say:1.6 .1 idle .0.9 type .3 ! off:560,136', chantal: 'call/- .1.6 sad say:1 idea .1 idle .2' },
      1: { silent: true, m: 'say:2 money .1 idle .0.6 typefast .2.4 type note', chantal: 'call/- .2 ! cheer .1 heart idle .2 type' },
      2: { silent: true, m: 'say:1.2 idle .0.6 off:560,136', chantal: 'call/- .1.2 ? idle .2 type' }
    }
  },

  // ================= Kevin's offer =================
  lunch_angebot_1: {
    things: ['tray@eg:185,126,141', 'pudding@eg:169,126,141', NEXT_PLATE], people: { gabi: 'eg:236,139> sit' }, gabi: EATS, kevin: '@160,139 r sit loop say:2 .0.6 show/phone .1.6 idle/phone ? .1 again', m: `${TO_SEAT} loop reach .0.4 idle ? .1.6 look .1.4 again`,
    after: {
      0: { things: ['tray@eg:185,126,141', 'pudding@eg:169,126,141', NEXT_PLATE], m: 'say:1.2 .2.4 ! .1 drink/glass .1.2 idle/glass sweat .2', kevin: 'idle/- .1.2 say:1.6 .1.4 ? say:1.2 .2' },
      1: { things: ['tray@eg:185,126,141', 'pudding@eg:169,126,141-4.6', NEXT_PLATE], m: 'say:1 nod .2 idle say:2 ~show .2', kevin: 'idle/- .1 ! sad .1.4 nod .1.2 idle reach .0.4 loop drink/yoghurt .1 idle/yoghurt say:1.6 .1 again' },
      2: { things: ['tray@eg:185,126,141', 'pudding@eg:169,126,141-3.4', NEXT_PLATE], m: 'say:0.8 ! sweat .2.4', kevin: 'idle/- .0.8 heart cheer say:1.4 idle .1 reach .0.4 loop drink/yoghurt .2 idle/yoghurt .2 again', gabi: 'idle/bread .2.6 l ! .1.4 ? .2.4 r loop drink/bread .1.4 idle/bread .1.8 again' }
    }
  },
  call_angebot_2c: {
    m: '? .2 ! .1.4 ... .2 again',
    after: {
      0: { m: 'say:2 .3 ... .3 sweat .1.4 say:1 sad .2.4' },
      1: { silent: true, m: 'say:2.6 ~show .0.8 say:2.4 ~thumbs .1 note .2 idle .0.9 type' },
      2: { silent: true, m: 'say:2.6 ~point .0.6 say:2.6 ~shrug .0.6 say:2 sad .1 idle .0.9 type' }
    }
  },
  srv_angebot_2a: {
    view: AT_TWO, things: BORROWED(), kevin: '^-70,-2 r crouch reach/key .0.8 idle/- stand loop say:2 ~shrug .1.6 sad .1 again', m: '^-14 l look ! .1.4 ? .1.4 again',
    after: {
      0: { m: 'l write/clipboard .2 =-24 crouch reach .0.5 idle/cable stand =-14 note .2', kevin: 'r .2.4 look .1.4 say:1.6 heart .2' },
      1: { things: BORROWED([2.4, 2.4, 2.4, 2.4, 2.4]), m: 'l =-24 crouch reach .0.5 stand carry/box *30 @552,140 hide', kevin: '.2 ? .2 look .2' },
      2: { things: BORROWED([3.8, 4.4, 5, 5.6, 6.2]), m: 'l say:1.8 ~point .2 look .2', kevin: '! .1.6 sweat .1 r crouch reach .0.6 reach .0.6 stand =-58 crouch reach .0.6 reach .0.6 reach .0.6 stand idle/key say:1.2 .2' }
    }
  },
  cof_angebot_2b: {
    wichtig: 'r say:2.4 ~point .0.8 say:2 ~show .0.6 push .0.3 idle .0.3 push .0.3 idle .1 again', m: 'l ? .1.2 ! .1.4 sweat .1.4 again',
    after: {
      0: { m: 'sad ~shrug .1 say:1.2 *36 off:296,134', wichtig: 'idle .1 nod heart .1.4 idle ~thumbs .2 look .2' },
      1: { m: 'idea say:1.8 ~show .2 nod .2', wichtig: 'idle .1.8 ! nod say:1.6 idle ~thumbs heart .2.4 again' },
      2: { m: 'say:2.4 ~point .0.6 say:2.4 ~show .0.6 say:2 .1 ! sad .2', wichtig: 'nod .2.4 idle .0.4 nod .2.2 idle idea say:2.4 ~point cheer .1.2 idle .1 *30 off:296,134' }
    }
  }
});
