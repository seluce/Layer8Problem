import { alarmAt, thing } from './acts-kit.js';
import {
  BERTA, BUTTON, CAB, CASE, CASE_L, COON, DARK6, DENT, DENT2, DESKS, FANRACK, FIBRES, FORT, FUSES, GREEN, HATCH, HOLE, HOT, LOOSE, OLDNOTE, PHOENIX, POLISHER,
  PORT42, POWDER, RED, RIG, SECRET, SMILEYDUST, SPAGHETTI, SPLAT, TABLE, TAPED, TAPEDRIVE, TITAN, UDDER, YELLOW
} from './server-things.js';
import { worded } from './words.js';
import { COONS, COON_CRUMBS, SEAL, SERVER_LOCK, STOPPER } from '../art/basement-left.js';
import { ART_SIGN, BOWL, CUPS, CUPS_EACH, FORT_DOWN, RICE, RIG_AT, SHRINE, SLIP, SPRINKLED, TABLE_DOWN, TITAN_IN, TORN } from '../art/rack-left.js';

// The server room's smaller events and the steps of its chains, played
// (src/staging/acts.js says how a line is read, words.js the short hand).
// Müller stands at `rackFront` (640), the rack at 656 before him.
export const ACTS_RACKS = worded({
  // ---------- what stands behind the racks ----------
  srv_lore_1: {
    things: [...CAB, 'rollfoil@ug:672,76,126'], m: 'r look .1.2 ? .0.8 =10 inspect .1.2 idle .0.4 =0 scratch .0.8 again',
    after: {
      0: { things: [...CAB, 'rollfoil@ug:672,76,126', 'papers@ug:650,142,142+1', 'folders@ug:690,141,141+1.8'], m: 'r =10 reach/paper .0.5 wash/file .0.7 reach/paper .0.5 wash/file .0.7 show/paper ! .1.2 look/paper .1.2 l .0.4 r .0.3 push/- .0.3 idle sweat =0' },
      1: { things: [...CAB, 'rollfoil@ug:672,76,126-0.6'], m: 'r =10 reach .0.6 show/roll heart .0.8 push/roll .0.25 idle/roll .0.2 push/roll .0.25 idle/roll note .0.6 push/roll .0.25 idle/roll .0.2 push/roll .0.25 cheer/roll .0.6' },
      2: { things: [...CAB, 'rollfoil@ug:672,76,126'], m: 'r look .1 =6 push .0.6 =0 idle .0.6 ~cross l *26 @552,138 hide' }
    }
  },
  srv_lore_2a: {
    fixer: '^-60,6 *22 home loop look/torch r .1 inspect/torch .1.2 l look/torch .1 r ... .0.6 again', m: 'l look ! .1 sweat r .0.8 idle .0.4 l shiver .0.8 again',
    after: {
      0: { m: 'l reach/paper .0.4 show/paper say:1.6 ~shrug/paper .0.6 push/paper .0.4 idle/- .1 sleep .0.4 idle', fixer: 'idle/- look .1.6 reach .0.5 look/paper .0.9 nod/paper .0.8 idle/paper l *30 @552,138 hide' },
      1: { things: [thing('jet', 'ug', 632, 112, { to: 600, fall: 12, col: '#f4f4ef', light: '#ffffff', depth: 136, late: 0.5, lasts: 1.3 }), thing('cloud', 'ug', 606, 120, { r: 40, cols: ['#f4f4ef', '#dfe6ec', '#cfd8e0'], depth: 700, late: 0.8, lasts: 7 })], m: 'l push/extinguisher .1.8 idle/extinguisher .0.6 ~point/extinguisher say:0.6 .0.8 cheer/extinguisher note', fixer: 'idle/- ! .1.2 shiver .0.6 yell say:0.8 l *76 @552,138 hide' },
      2: { things: [thing('cablepile', 'ug', 662, 141, { w: 40, depth: 141 }), thing('cablepile', 'ug', 668, 128, { w: 34, depth: 128 })], m: 'r *60 >46,2 huddle shiver .1.4 sweat .2 sleep .2', fixer: '.1.4 *24 @652,138 l look .0.6 r ... scratch .1 ? .0.6 l *28 @552,138 hide' }
    }
  },
  srv_lore_2b: {
    fixer: 'r ~point say:1.6 look .0.6 inspect .1 cross .0.8 again', m: 'l idle/roll ? .1 look/roll sweat .1.4 ~shrug/roll .1 again',
    after: {
      0: { m: 'l show/roll say:1 .1 push/roll .0.4 idle/roll .1 look/roll heart .0.6 wash/roll note .1.4', fixer: 'reach .0.6 show/roll ? .0.8 ~cross/roll say:1.2 push/roll .0.3 idle/- l *32 off:330,138' },
      1: { m: 'l idle/- ~cross yell anger say:1.6 cross .2.4', fixer: '.0.8 anger .0.6 write/clipboard .1.8 ~point/clipboard .0.4 l *36 @330,138 hide' },
      2: { m: 'l idle/- .0.2 show/donut say:1 push/donut .0.4 idle/- .0.8 ~thumbs .1', fixer: 'look .1.2 ... .0.8 l .0.4 r .0.3 reach/donut .0.4 drink/donut note .1 idle/donut l *28 @372,138 drink/donut *28 @330,138 hide' }
    }
  },
  srv_sleep_1: {
    things: [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124 }), thing('boxes', 'ug', 586, 126, { n: 2, high: 2, depth: 126 })], m: 'r look .1.2 cross .1 idea .0.8 ~point .0.8 again',
    after: {
      0: { things: [thing('boxes', 'ug', 618, 142, { n: 2, high: 1, depth: 142 }), thing('boxes', 'ug', 664, 142, { n: 2, high: 2, depth: 143, late: 1.4 }), thing('boxes', 'ug', 596, 134, { n: 3, high: 3, depth: 134 }), thing('boxes', 'ug', 684, 126, { n: 3, high: 3, depth: 126 })], m: 'r push/box .0.5 idle/- .0.2 =6 push/box .0.5 idle/- =0 .0.2 ground sleep zzz .2 zzz .2 zzz' },
      1: { things: [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124, lasts: 1.2 }), thing('boxes', 'ug', 656, 124, { n: 3, high: 3, depth: 124, late: 1.2, lasts: 4 })], m: 'r reach .0.5 carry/box .0.2 l *34 @552,138 idle/- *70 @636,134 r reach .0.5 carry/box sweat .0.2 l *30 @552,138 hide' },
      2: { things: [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124 }), thing('sign', 'ug', 658, 92, { text: ['RÜCKSENDUNG', 'RETURN'], depth: 126, late: 0.8 }), thing('note', 'ug', 686, 112, { depth: 126, late: 1.8 }), thing('note', 'ug', 664, 114, { depth: 126, late: 2.6 })], m: 'r =8 reach/paper .0.7 idle/paper =16 .0.2 reach/paper .0.7 idle/paper =6 .0.2 wash/paper .0.6 idle/- =0 cross note .1 ~thumbs' }
    }
  },
  srv_sleep_2a: {
    things: [FORT, thing('sign', 'ug', 694, 98, { text: ['NUR FÜR COOLE', 'COOL KIDS ONLY'], depth: 135 }), thing('cable', 'ug', 654, 143, { col: '#2f8f4f', lit: '#7dffa8' })], kevin: 'r ~point say:1.4 cheer note .0.6 ~thumbs say:1 .0.6 again', m: 'r look ? .1.2 l look .0.8 ... .1 again',
    after: {
      0: { m: 'l ~thumbs say:1.2 note r ~point say:1.4 l nod .1 ground lean .1.4 again', kevin: 'r cheer heart .0.6 ~show say:1.4 .1 nod note ground lean say:1.2 .0.8 again' },
      1: { shake: 1.5, things: [...FORT_DOWN.map(([x, y]) => thing('boxes', 'ug', x, y, { n: 1, high: 1, depth: y, late: 1.2 })), { ...FORT, lasts: 1.2 }, thing('dust', 'ug', 690, 132, { late: 1.2, lasts: 2 })], m: 'l .0.2 sweat r =8 kick .0.4 idle .0.2 kick .0.4 idle =0 .0.8 sweat l ~shrug', kevin: '! .0.8 yell say:0.6 sad .0.6 huddle sleep sad .2 shiver sad' }
    }
  },
  srv_sleep_2b: {
    wichtig: '^-58,5 *20 home loop r look .1 nod say:1.4 ~thumbs .0.8 l look .0.8 again', m: 'l look .1 ! .0.8 scratch .0.8 nod .1 again',
    after: {
      0: { m: 'l nod .0.8 idle heart .1.4 r lean note .1.6', wichtig: 'nod .0.6 ~thumbs say:1 .0.4 l *24 @552,138 hide' },
      1: { m: 'l show/coins say:1.2 .0.6 idle/- sad .1.4 sleep .1', wichtig: '? .1.2 ! anger ~cross say:1.4 cross .0.6 idle l *34 @552,138 hide' }
    }
  },
  srv_sleep_2c: {
    things: [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124 }), thing('sign', 'ug', 658, 92, { text: ['RÜCKSENDUNG', 'RETURN'], depth: 126 })], courier: 'r look/clipboard .1 ? ~point/clipboard say:1.6 scratch/clipboard .1 again', m: 'l look .0.8 sweat .1 ... .1 again',
    after: {
      0: { things: [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124, lasts: 3.2 }), thing('boxes', 'ug', 679, 124, { n: 3, high: 3, depth: 124, late: 3.2 })], m: 'l ~show say:1.2 ~point say:0.8 ~shrug say:0.8 .0.8 r .0.6 ~thumbs note', courier: '... .1.6 ~shrug say:0.6 idle/- @650,134 reach .0.5 carry/box .0.2 l *28 @552,139 hide' },
      1: { things: [thing('boxes', 'ug', 656, 124, { n: 6, high: 3, depth: 124, lasts: 2.4 }), thing('boxes', 'ug', 679, 124, { n: 3, high: 3, depth: 124, late: 2.4 })], m: 'l ~shrug sad say:1 r =8 reach .0.6 carry/box sweat .0.4 l *26 @552,138 hide', courier: '.0.8 ! yell anger say:1.4 idle/- ~point say:0.6 .0.6 @646,136 r reach .0.4 carry/box l yell/box *30 @552,140 hide' }
    }
  },
  // ---------- the technician's case ----------
  srv_tool_1: {
    things: [CASE], m: 'r look .0.8 =6 inspect ! .1.2 idle =0 l look .0.6 r heart .0.8 again',
    after: {
      0: { things: [CASE, 'ties@ug:690,140,141+1', 'ties@ug:690,134,135+2.2'], m: 'r =8 knees tinker .1.2 show/hammer .0.4 tinker .1 show/ties .0.4 tinker .1 heart .1 lean note' },
      1: { things: [thing('pic', 'ug', 666, 139, { p: 'toolbox' })], m: 'r =8 push .0.5 idle =0 .0.4 l cross .1.4 r look .0.6 l cross .1' },
      2: { things: [CASE], m: 'r =8 reach .0.6 show/hammer heart .0.8 l look .0.5 r push/hammer .0.4 idle/- l .0.3 note *26 @566,137 hide' }
    }
  },
  srv_tool_2a: {
    things: [CASE_L], technician: '=-6 l wash .0.8 idle ! .0.3 l wash .0.8 r yell say:1.4 ~show .0.6 anger .0.6 again', m: 'l look .1 sweat .1.2 idle ~shrug .1 again',
    after: {
      0: { m: 'l ... scratch .0.8 show/hammer say:1 .0.6 idle/- sad .1.2 sleep .0.4', technician: 'r ? .1.8 reach/hammer anger .0.5 look/hammer .0.6 l push/hammer .0.5 idle/- cross' },
      1: { shake: 1, m: 'l ~shrug say:1.2 ~shrug .1 l look .1 sweat', technician: 'r ? .1 yell say:0.8 anger .0.4 =10 kick .0.5 idle kick .0.5 =0 r ... look .1.4' },
      2: { m: 'l ~point say:1.4 cross .1.4 sad .0.8 ~show/hammer note', technician: 'r ? .1 +red yell anger say:1.4 l *84 @552,138 hide' }
    }
  },
  srv_tool_2b: {
    things: [CASE_L, 'ties@ug:590,141,142'], technician: 'l look shiver .1 =-6 reach .0.5 ! .0.6 =0 r yell say:1.6 sad .0.8 again', m: 'l look .0.8 ? .1 ~shrug .1 again',
    after: {
      0: { m: 'l ~show say:0.8 nod .1.4 ... .1 ~shrug', technician: 'r ! yell anger say:1.4 l phone/phone say:2 anger .0.6 yell/phone say:1' },
      1: { things: [CASE_L, thing('snippets', 'ug', 586, 141, { w: 40, n: 26, inks: ['#d94141', '#9aa3ad', '#f2c230', '#22262e'], late: 1.4 })], m: 'l ~point say:1.2 ~show say:1.2 ~point say:1 sleep .0.8', technician: 'l anger .0.6 wash .0.4 cheer/hammer .0.3 push/- .0.3 wash .0.4 cheer/ties .0.3 push/- .0.3 wash .0.8 cross note' },
      2: { m: '... .0.6 ~shrug r *28 @706,138 hide', technician: 'l huddle wash sad .1.4 sleep sad .1.4 wash .1' }
    }
  },
  srv_tool_2c: {
    things: [CASE_L], technician: 'l wash sweat .1 r =2 look .0.5 l =-6 wash .0.8 idle =0 r say:1.2 look/phone ! .0.6 idle/- again', m: 'l look .1 ? .1.2 again',
    after: {
      0: { things: [CASE_L, thing('openfloor', 'ug', 660, 142, { late: 0.4 })], m: 'r *40 @652,136 crawl r tinker .1.6 cheer/cutters ! .0.8 l push/cutters .0.5 idle/- .0.6 reach .0.4 drink/can note .1', technician: '*40 @640,138 crawl r tinker .1.8 ! heart .0.6 reach/cutters .0.8 stand ~thumbs/cutters say:0.6 push/can .0.4 idle/cutters note' },
      1: { m: 'l ~point say:1 clap note .1.4 lean .1', technician: 'r ! anger .0.6 point say:0.8 cross anger .0.8 l wash .1.2' },
      2: { things: [CASE_L, thing('cable', 'ug', 600, 143, { col: '#3f7fd0', lit: '#8fc7ee', taped: true, late: 2.2 })], m: 'l ~point say:0.6 show/ties .0.6 push/ties .0.4 idle/- .1 ~thumbs', technician: 'r ? .0.9 reach/ties cheer/ties heart .0.6 kneel l tinker/ties .1.2 stand idle/- ~thumbs *44 @552,138 hide' }
    }
  },
  srv_bernd_2a: {
    bernd: '+shades r cheer note say:1.6 ~show say:1 ~thumbs .0.6 again', m: 'l look ! .1 ? .1 shiver .0.6 again',
    after: {
      0: { m: 'l shrug say:1 .0.6 look sad .1.6 sleep .0.6 sad', bernd: '... .1 + sad sleep .1.4 l *14 @560,138 hide' },
      1: { m: 'l drink/bottle .0.8 ~show/bottle say:0.8 idle/- .0.8 ! l sweat .0.6 r type', bernd: 'cheer/bottle note .0.6 clap say:1.4 yell note .0.6 idle/- .0.6 l ! *70 @560,138 hide' },
      2: { m: 'l ~thumbs say:1 nod .0.6 shiver sweat .1 ? .1', bernd: 'heart =12 push heart .1 =0 cheer/money money say:1.4 idle/- note l *34 @560,138 hide' }
    }
  },
  srv_bernd_2b: {
    things: ['bin@og3:196,134', 'stapler@og3:198,127,133', 'donut1@og3:204,127,135'], m: 'r look .1 sad .1 inspect .1 idle ... .0.8 again',
    after: {
      0: { things: ['bin@og3:196,134', 'donut1@og3:204,127,135'], m: 'r =12 reach .0.5 show/stapler heart .0.8 wash/stapler .1.4 heart cheer/stapler .0.6 push/stapler .0.4 idle/- l .0.3' },
      1: { m: 'r look .1.4 l sad .1 r sleep .1.4 shiver sad .1.2 sleep' },
      2: { things: ['bin@og3:196,134', 'stapler@og3:198,127,133', thing('crumbs', 'og3', 178, 137, { w: 16, late: 1.6 })], m: 'r =12 reach .0.5 show/donut .0.5 drink/donut .0.8 heart drink/donut .0.8 wash/- .0.6 ~thumbs note' }
    }
  },
  srv_bernd_2c: {
    bernd: '^-44,6 *90 home loop shiver/phone yell/phone say:0.8 r =6 .0.2 =-6 .0.2 =0 phone/phone yell/phone say:0.8 shiver/phone .0.3 again', m: 'l ! .1 look .0.6 shiver .0.6 ? .0.8 again',
    after: {
      0: { m: 'l ~cross say:1 ~point say:0.6 .0.6 ! .0.4 l look ... .1', bernd: 'shiver/phone ! .1 yell/phone say:1.4 ~cross/phone l *96 @330,138 hide' },
      1: { m: 'l show/paper say:1 ~point/paper .0.6 push/paper .0.4 reach/folder .0.4 look/folder .1 ~thumbs/folder', bernd: 'r ! .1 yell/phone say:0.8 show/folder .0.5 push/folder .0.4 look/paper heart .0.8 cheer/paper money' },
      2: { m: 'l look .1.6 ! .0.6 clap heart .1.4 ~thumbs', bernd: 'r show/folder say:1.2 ~point/folder .0.6 idle/folder cheer/folder money .0.8 again' }
    }
  },
  // ---------- mama is computing ----------
  srv_mining_1: {
    things: [RIG, thing('note', 'ug', 700, 118, { depth: 140 })], m: 'r look ? .0.8 =6 inspect .1.4 ! .0.6 idle =0 scratch .1 again',
    after: {
      0: { things: [{ ...RIG, lasts: 1.6 }, thing('openfloor', 'ug', 664, 142, { lid: true, late: 1.6, depth: 101 })], m: 'r =8 kneel push .1.4 push .0.5 stand idle =0 l look .0.6 r money cross note .1' },
      1: { things: [{ ...RIG, lasts: 1.4 }, { ...RIG, off: true, late: 1.4 }], m: 'r =8 kneel reach .0.6 push/cable .0.6 stand show/cable .0.8 idle/- =0 ~shrug .0.6 sad .1' },
      2: { things: [{ ...RIG, lasts: 1.2 }, { ...RIG, off: true, late: 1.2 }], m: 'r =10 reach .1 show/usb heart .0.8 l look .0.4 r cheer/usb money .1 push/usb .0.4 idle/- l .0.3 note' }
    }
  },
  srv_mining_2a: {
    things: [...alarmAt(600), RIG, thing('smoulder', 'ug', 680, 128, { much: 1.4 }), thing('fire', 'ug', 672, 130, { w: 24, h: 12, depth: 141 })], m: 'r ! .0.8 shiver .0.6 l look .0.4 r yell say:0.5 sweat .0.6 again',
    after: {
      0: { things: [...alarmAt(600), { ...RIG, off: true }, thing('fire', 'ug', 672, 130, { w: 24, h: 12, depth: 141, lasts: 1.8 }), thing('jet', 'ug', 654, 112, { to: 680, fall: 16, col: '#f4f4ef', light: '#ffffff', depth: 142, late: 0.6, lasts: 2 }), thing('cloud', 'ug', 682, 122, { late: 1, lasts: 8, r: 44, cols: ['#f4f4ef', '#dfe6ec', '#cfd8e0'], depth: 700 }), thing('rigsoot', 'ug', RIG_AT.x, RIG_AT.y, { depth: 141, late: 1.8 })], m: 'r push/extinguisher .2.8 idle/extinguisher .0.8 lean/extinguisher sweat .1 idle/- ~shrug say:0.8' },
      1: { things: [RIG, thing('fire', 'ug', 672, 130, { w: 24, h: 14, depth: 141, lasts: 3.4 }), thing('sprinkler', 'ug', 540, 140, { w: 200, late: 2.2, depth: 800 }), thing('puddle', 'ug', SPRINKLED.x, SPRINKLED.y, { w: SPRINKLED.w, grows: 5, late: 2.6, depth: 100 })], m: 'r =6 cheer/manual .0.2 push/manual .0.2 cheer/manual .0.2 push/manual .0.2 cheer/manual .0.2 push/manual .0.2 cheer/manual .0.2 push/manual .0.2 =0 ! idle/manual look shiver .1.4 sad' },
      2: { things: [...alarmAt(600), RIG, thing('smoulder', 'ug', 680, 128, { much: 1.4 }), thing('fire', 'ug', 668, 130, { w: 32, h: 20, depth: 141 }), thing('rigsoot', 'ug', RIG_AT.x, RIG_AT.y, { depth: 141, late: 3 })], m: 'cheer yell say:0.8 l *90 @552,136 hide' }
    }
  },
  srv_mining_2b: {
    things: [{ ...RIG, off: true }], wichtig: '^-64,5 *60 home loop yell anger say:1.4 ~point .0.5 cross .0.8 again', m: 'l ! .1 sweat look .0.8 r look .0.6 l again',
    after: {
      0: { m: 'l ~shrug say:1.2 look .1.4 sad', wichtig: '... .1.6 ! .0.4 ~cross say:1.4 scratch ? .1.4' },
      1: { things: [{ ...RIG, off: true, lasts: 4.4 }, { ...RIG, late: 4.4 }], m: 'l ~point say:1.4 nod .1.2 look .0.8 r =8 kneel push .0.5 tinker .0.8 stand =0 sweat', wichtig: '... .1.4 shiver ! .0.8 l *84 @552,138 hide' },
      2: { things: [{ ...RIG, off: true, lasts: 3.4 }, { ...RIG, late: 3.4 }], m: 'r =6 look/manual .1 kneel tinker .1.2 look/manual .0.6 tinker/- .1 ! cheer .0.8 stand =0 l ... .1 sad', wichtig: 'cross look .2.6 ! .0.8 look/phone .0.8 l *36 @552,138 hide' }
    }
  },
  srv_mining_2c: {
    things: ['laptop@og2:148,115,139'], m: 'l shiver .0.6 push/usb .0.6 idle/- type ... .0.8 shiver sweat .0.8 again',
    after: {
      0: { things: ['laptop@og2:148,115,139', thing('slide', 'og2', 104, 106, { s: 'mallorca', zoom: true, late: 0.8, depth: 700 })], m: 'l type .0.8 look ! .1.2 shiver .0.8 =8 sleep sad .1.2 ~cross .1 sleep' },
      1: { things: ['laptop@og2:148,115,139'], m: 'l type .1 push .0.3 type .0.6 reach .0.4 show/usb .0.4 r *34 @218,130 push/usb .0.4 idle/- l wash note .0.6' },
      2: { m: 'l reach .0.4 show/usb say:1.2 push/usb .0.6 idle/- .0.4 reach .0.4 cheer/can .0.6 drink/can note .0.8' }
    }
  },
  // ---------- the cable under the tape ----------
  srv_cable_2a: {
    things: [TAPED], auditor: 'r crouch ~point/clipboard .0.6 push .0.25 idle .0.25 push .0.25 idle ? say:1.2 look/clipboard .0.8 again', m: 'l look sweat .1 scratch .0.8 idle .0.6 again',
    after: {
      0: { m: 'l ~shrug say:1.4 .0.6 nod .1 sweat', auditor: 'stand look .1.2 sleep .1 ~cross say:1.2 l *26 @552,138 hide' },
      1: { things: [{ ...TAPED, lasts: 1 }, thing('cable', 'ug', 612, 143, { ...YELLOW, late: 1 }), thing('tapeshreds', 'ug', TORN.x, TORN.y, { depth: 143, late: 1 }), thing('zap', 'ug', 646, 142, { late: 1, lasts: 1, depth: 150 }), DARK6({ late: 1.4 })], m: 'l kneel push .0.6 cheer/tape .0.6 show/tape ! .0.8 sweat stand idle/- l shiver .1', auditor: 'stand look .0.8 ! shiver .1.4 ... say:1 .0.8 write/clipboard' },
      2: { m: 'l ~point say:1.2 ~show say:1.2 cross note .1.2', auditor: 'stand ? .1 look/clipboard nod .0.8 write/clipboard .1 ! nod/clipboard .0.6 ~thumbs/clipboard' }
    }
  },
  srv_cable_2b: {
    shake: 0.8, things: [LOOSE, GREEN(660, { lasts: 1.4 }), RED(660, { late: 1.4 })], wichtig: '^-58,5 *26 home kick .0.4 idle kick .0.4 idle l look .1 nod .0.6 cross', m: 'l look .1.6 r ! .0.8 sweat .0.8 l look .0.8 r sweat',
    after: {
      0: { shake: 0.5, things: [LOOSE, RED(660, { lasts: 1.6 }), GREEN(660, { late: 1.6 })], m: 'l look .0.6 r =8 .0.2 kick .0.5 idle =0 .0.6 ! l ~shrug say:1 .0.6 r sweat heart', wichtig: 'l look .2 r ? .0.8 nod .1' },
      1: { things: [LOOSE, RED(660, { lasts: 5 }), GREEN(660, { late: 5 })], m: 'l yell say:1 ~point ! .0.6 push .0.8 idle r *60 =8 kneel tinker .1.6 stand =0 ... sweat', wichtig: '! .0.8 shiver .0.5 l *70 @552,138 hide' },
      2: { things: [LOOSE, RED(660), thing('aura', 'ug', 606, 88, { depth: 700, late: 0.8, lasts: 7 })], m: 'l ~show yell say:1.2 ~point say:0.8 nod .1 sweat', wichtig: '? .1 ! look .0.8 cheer heart say:1 .0.4 l shiver *14 @590,134 @552,138 hide' }
    }
  },
  srv_cable_2c: {
    view: { x: 440, z: 1.9 }, things: [thing('desk', 'og2', 414, 138, { w: 16, depth: 133 })], extras: { a: 'clerk1@og2:386,137>', b: 'clerk2@og2:494,138<', c: 'chantal@og2:510,136<' }, wichtig: '^0,-16 yell anger say:1.4 ~point .0.5 yell say:0.8 ~cross .0.4 again', m: 'l look ? .1 r look .1 sweat again', kevin: 'l look shiver .1.2 r look .0.8 again', a: 'shiver .0.8 look ? .1 again', b: 'l look anger .1 r look .0.6 l cross .0.8 again', c: 'selfie/phone .1.2 ! look/phone .0.8 again',
    after: {
      0: { m: 'l inspect/magnifier .1.2 ! ~show/magnifier say:1.4 nod/magnifier .0.8 heart', wichtig: 'idle ? .2 nod .0.6 ~point say:1 cross nod', kevin: 'l nod ! .1.4 ... .1', b: 'shiver ! .1.2 =6 shiver' },
      1: { m: 'r ~point say:1.4 cross sad .1.4 l look sweat', wichtig: '! yell anger say:1.4 ~point .0.6 cross', kevin: '! .0.8 ~cross say:0.8 shiver sad .0.6 r *30 @492,138 sad', b: 'yell anger .0.6 reach .1 r push .1 anger', c: 'l yell say:0.8 ~point anger .1', a: 'yell cheer anger .0.8 again' },
      2: { m: 'r *40 @478,128 look sweat .1.4 =3 l ... .1 shiver sweat .1.4' }
    }
  },
  // ---------- Cyber-Fuel ----------
  srv_drink_1: {
    things: ['warmcan@ug:664,94,124', thing('sparkle', 'ug', 658, 80, { w: 18, h: 14, depth: 125 })], m: 'r look ! .1 ? .0.8 =6 inspect .1 idle =0 scratch .0.8 again',
    after: {
      0: { things: ['warmcan@ug:664,94,124-0.8'], m: 'r =8 reach .0.8 show/can .0.8 look/can .0.8 push/can .0.4 idle/- =0 ~thumbs' },
      1: { things: ['warmcan@ug:664,94,124', thing('glow', 'ug', 658, 82, { w: 18, h: 16, col: '120,255,140', a: 0.4, depth: 125 })], m: 'r look ... .1 ~cross .0.6 l look .0.4 *26 @552,138 hide' },
      2: { things: ['warmcan@ug:664,94,124-0.8'], m: 'r =8 reach .0.8 show/can .0.4 drink/can .1.4 ! shiver .0.6 heart =0 cheer/can .0.4 yell note .0.4 =10 .0.15 =-10 .0.15 =0 again' }
    }
  },
  srv_drink_2a: {
    m: 'r lean sad .1.2 shiver .0.8 ... scratch .0.8 sweat .0.8 again',
    after: {
      0: { m: 'r type shiver .0.4 type .0.3 shiver .0.4 type ! .0.3 shiver .0.4 type sweat .0.6 again' },
      1: { shots: ['og2:470,112,1.9+1.4'], m: 'stand *70 @462,132 l reach/glass .0.8 drink/glass .1.2 idle/glass heart .0.8 drink/glass .1 sleep' },
      2: { shots: ['og2:400,112,1.8+1.8'], m: 'stand shiver .0.4 l *86 off:350,130' }
    }
  },
  srv_drink_2b: {
    things: [thing('puddle', 'og2', 700, 140, { w: 22, col: '120,220,120', grows: 6, depth: 100 }), thing('drip', 'og2', 694, 138, { top: 122, every: 0.8, col: '#7fe08a', depth: 141 })], m: 'stand =4 look ! .0.8 show/can .0.8 sad .0.6 idle/- shiver .0.8 again',
    after: {
      0: { m: 'stand look .0.4 drink .0.6 .0.4 show/can .0.4 drink/can .1 ... ~shrug/can .0.6 heart .0.8' },
      1: { m: 'stand l say:1 ~show .0.8 reach .0.4 wash/towel .1.4 heart wash/towel .1 ~thumbs' },
      2: { things: [thing('puddle', 'og2', 700, 140, { w: 10, col: '120,220,120', depth: 100 })], m: 'stand show/can ? .1 look/can .0.8 ~show/can .0.4 ... scratch .1 push/can .0.4 idle/- ~shrug' },
      3: { m: 'stand yell anger .0.6 wash/paper .1.2 show/paper anger .0.5 wash/paper .1.2 sad .0.6 again' }
    }
  },
  srv_drink_2c: {
    kevin: '^62,-4 *50 home loop r cheer/can ! .0.6 ~show/can say:1.4 shiver/can heart .0.6 again', m: 'l look ? .1 ! .1.2 ~point .0.8 again',
    after: {
      0: { things: [thing('sparkle', 'og2', 408, 84, { w: 30, h: 26, depth: 700, late: 2 })], m: 'l ~cross yell say:0.8 ! .1.2 sleep .1 ~shrug .1 look', kevin: 'drink/can .1.6 shiver/can .0.6 idle/- ! l look .0.5 r look .0.5 cheer heart .0.5 =4 .0.2 =-4 .0.2 =0 again' },
      1: { view: { x: 380, z: 1.5 }, m: 'l ~thumbs .0.6 ~shrug l *44 @352,138 hide', kevin: 'drink/can .1.4 l *80 @330,138 hide' },
      2: { m: 'l look .0.6 ~point say:0.6 ? .0.8 look ... .1 sleep .0.5 sad ~shrug', kevin: 'look/can ? .0.8 ! cheer/can money .0.8 look/can heart .0.8 show/coins .0.6 push/coins .0.4 idle/can' }
    }
  },
  // ---------- tested in 1998 ----------
  srv_extinguisher_1: {
    things: ['monitor@ug:846,139,139', 'firebottle@ug:840,138,138'], m: 'r =6 inspect .1 reach .0.4 wash .0.8 ? .0.6 idle =0 scratch .0.8 again',
    after: {
      0: { things: ['monitor@ug:846,139,139'], m: 'r =8 crouch reach .0.8 stand carry/extinguisher sweat .0.8 =0 lean/extinguisher .0.8 carry/extinguisher ~thumbs' },
      1: { things: ['monitor@ug:846,139,139', thing('jet', 'ug', 834, 112, { to: 866, fall: 8, col: '#f4f4ef', light: '#ffffff', depth: 141, late: 0.8 }), thing('cloud', 'ug', 858, 118, { late: 1.2, r: 48, cols: ['#f4f4ef', '#e6ebef', '#d3dbe2'], depth: 700 })], m: 'r push/extinguisher .1.2 ! .0.3 shiver/extinguisher .0.4 push/extinguisher .0.3 yell sweat .0.4 push/extinguisher .0.4 again' },
      2: { things: ['monitor@ug:846,139,139', 'firebottle@ug:840,138,138', 'bucket@ug:812,141'], m: 'r =6 crouch inspect/magnifier .1 write/clipboard .0.8 wash/towel .0.8 inspect/magnifier .0.8 write/clipboard note .0.8 again' }
    }
  },
  srv_extinguisher_2a: {
    egon: 'r look .1.2 cross ? .1.2 again', m: '^52,8 *18 home loop l carry/extinguisher sweat .0.8 lean/extinguisher .0.8 carry/extinguisher shiver .0.6 again',
    after: {
      0: { view: { x: 470, z: 1.6 }, things: [thing('pic', 'ug', STOPPER.x, STOPPER.y, { p: 'firebottle', depth: 134, late: 3.4 }), thing('wind', 'ug', 496, 132, { w: 40, dir: -1, late: 4 })], m: 'r *34 @506,130 push/extinguisher .0.6 idle/- .0.4 l wash heart .1 lean', egon: 'r look .1.4 ? scratch .1 ~shrug' },
      1: { m: 'l cheer/extinguisher .0.4 idle/extinguisher .0.4 cheer/extinguisher sweat .0.4 idle/extinguisher .0.4 again', egon: 'look .1.4 ... .0.6 ~cross .1.2 sleep .0.6 again' },
      2: { m: 'l ~show/extinguisher say:1 nod .0.6 carry/extinguisher .0.4 l *22 @330,134 hide', egon: 'nod .0.8 ~thumbs say:1.2 =-4 nod heart' }
    }
  },
  srv_extinguisher_2b: {
    things: [POWDER, thing('cloud', 'ug', 664, 110, { r: 52, cols: ['#f4f4ef', '#e6ebef', '#d3dbe2'], depth: 124 }), thing('wind', 'ug', 580, 126, { w: 120, snow: true, depth: 700 })], m: 'r look ! .1 shiver .0.8 l look .0.8 r sleep sad .0.8 again',
    after: {
      0: { things: [POWDER], m: 'r =12 crawl wash/towel .1.6 sweat wash/towel .1.4 sleep .0.6 =-12 wash/towel .1.6 sad again' },
      1: { things: [POWDER, thing('wind', 'ug', 580, 126, { w: 120, snow: true, depth: 700 })], m: '! .0.4 l *90 @552,136 hide' },
      2: { things: [POWDER, thing('sign', 'ug', 646, 92, { text: ['VERGÄNGLICHKEIT', 'TRANSIENCE'], col: '#22262e', depth: 126, late: 0.8 })], m: 'r =10 reach/paper .0.8 idle/- =0 .0.4 l ~show say:1.2 cross note .1.4 sad' }
    }
  },
  srv_extinguisher_2c: {
    things: ['firebottle@ug:842,138,138', 'papers@ug:858,141,141'], wichtig: '! look .0.8 ? .0.8 ~point say:1 .0.6 again', m: 'l show/clipboard .0.8 ~point/clipboard say:1 look/clipboard .0.8 again',
    after: {
      0: { m: 'l ~show/clipboard say:1 .1 sad sleep/clipboard .1.4', wichtig: '? .1 clap note .0.6 ~cross say:1.4 l *36 @552,138 hide' },
      1: { m: 'l ~point/clipboard say:1.6 ~show/clipboard say:1.6 ~point/clipboard say:1 push/pen .0.6 look/clipboard heart', wichtig: 'look .1 zzz sleep .1.4 sweat scratch .0.8 ~cross .0.4 reach/pen .0.4 write/clipboard .1 l *40 @552,138 hide' },
      2: { m: 'l show/clipboard say:1.6 nod/clipboard .0.8 heart note', wichtig: 'look .1.2 nod .0.8 ~thumbs say:1.4 .0.4 l *30 @552,138 hide' }
    }
  },
  // ---------- Windows 95, the manual ----------
  srv_manual_1: {
    things: [TABLE({ book: true })], m: 'r look .0.8 =4 inspect .1.2 ! .0.6 idle =0 ... .0.8 again',
    after: {
      0: { things: [TABLE({ book: true })], m: 'r =2 crouch look/manual .1.4 note look/manual .1.6 heart .1 stand shiver/manual .0.8 ! sweat' },
      1: { shake: 0.6, things: [TABLE({ book: true, lasts: 1.2 }), TABLE({ lean: 2, wobbles: true, late: 1.2 })], m: 'r =6 crouch push .0.6 push .0.6 cheer/manual ! .0.4 =0 stand look/manual .0.8 shiver sweat .0.6 look/manual heart' },
      2: { things: [TABLE({ book: true })], m: 'r look .1 ~cross .0.6 ~shrug .0.4 l *26 @552,138 hide' }
    }
  },
  srv_manual_2a: {
    things: [TABLE({ lean: 4, wobbles: true, slides: true })], m: 'r ! .0.8 shiver .0.5 reach .0.6 yell .0.4 shiver sweat .0.8 again',
    after: {
      0: { things: [TABLE({ lean: 4, wobbles: true, lasts: 2.6 }), TABLE({ wedge: true, late: 2.6 })], m: 'r tinker/pizza .1.4 push/pizza .0.4 kneel push .0.8 stand idle/- ... .0.6 ~shrug show/manual heart' },
      1: { things: [TABLE({ lean: 4, wobbles: true, lasts: 2.4 }), TABLE({ lean: 4, taped: true, late: 2.4 })], m: 'r =6 push/tape .0.5 wash/tape .1.6 push/tape .0.4 =0 cross/- note .1 ~thumbs' },
      2: { things: [TABLE({ lean: 4, wobbles: true, lasts: 2 }), TABLE({ book: true, late: 2 })], m: 'r look/manual sad .0.8 =6 kneel push/manual .0.8 idle/- stand =0 sleep .0.8 ~thumbs' }
    }
  },
  srv_manual_2b: {
    things: [TABLE({ book: true })], consultant: 'r *30 @650,138 crawl loop inspect/clipboard .1 ~point/clipboard say:1.4 ~cross/clipboard .0.4 again', m: 'r look ? .1 ~cross .0.6 idle ... .1 again',
    after: {
      0: { shake: 1, things: [TABLE({ book: true, lasts: 1.6 }), TABLE({ lean: TABLE_DOWN.lean, wobbles: true, late: 1.6 }), thing('pic', 'ug', TABLE_DOWN.monitor.x, TABLE_DOWN.monitor.y, { p: 'monitor', depth: 143, late: 2.2 }), thing('shards', 'ug', TABLE_DOWN.shards.x, TABLE_DOWN.shards.y, { floorY: TABLE_DOWN.shards.floorY, depth: 144, late: 2.2, lasts: 3 })], m: 'r ~show say:0.6 .1.4 ! clap note .0.6 cross heart .1.4', consultant: 'kneel push .0.6 push .0.5 cheer/manual ! .0.4 stand yell/manual shiver sad .0.6 l kick .0.4 kick .0.4 idle/- *40 @600,138 anger' },
      1: { m: 'l look ... .0.6 phoneup/phone .2 ~shrug/phone', consultant: 'stand l ! anger .0.6 write/clipboard .1.6 ~cross/clipboard .0.4 *30 @552,138 hide' },
      2: { things: [TABLE({ book: true }), thing('sign', 'ug', 672, 126, { text: ['GEPRÜFT', 'CHECKED'], col: '#2f7a45', depth: 142, late: 4 })], m: 'r ~point say:1.4 ~show say:1.4 nod sweat .1 note', consultant: 'stand l look ? .1 write/clipboard .1.6 idea nod/clipboard .0.5 r crouch push/card .0.6 idle/clipboard ~thumbs' }
    }
  },
  srv_manual_2c: {
    wichtig: 'l look .0.6 r ~point say:1.6 ? scratch .1 again', m: 'l look .1 ... .1 look/manual .0.8 idle/- again',
    after: {
      0: { m: 'l ~shrug say:1 .0.8 sad', wichtig: '! yell anger say:1 ~cross .0.5 l *44 @560,138 hide' },
      1: { m: 'l ~show say:0.8 ~point say:0.8 cross heart .1.4 note', wichtig: '... .1.6 ! look .1 clap heart say:1 ~thumbs .0.6 nod' },
      2: { m: 'l ~cross say:1.2 scratch .0.4 stand l *30 @560,138 hide', wichtig: 'nod ! say:0.6 =8 cross look .1.4 look/phone .0.8 ... .1 again' }
    }
  },
  // ---------- rats, ants, and other admins ----------
  srv_rat_2a: {
    things: [thing('glow', 'og2', 640, 50, { w: 120, h: 86, col: '255,60,40', a: 0.26, depth: 900 })], m: 'r look ! .1 type .0.6 sweat look .0.8 scratch .0.8 again',
    after: {
      0: { view: { x: 640, z: 2 }, line: null, shots: ['ug:640,110,2+0.4-9'], extras: { me: 'mueller@ug:640,132> tinker/tape' }, things: [LOOSE, RED(660, { lasts: 4.4 }), GREEN(660, { late: 4.4 })], m: 'hide', me: 'r =6 kneel tinker/cable .1.6 wash/tape .1.6 stand idle/- =0 ~shrug say:0.6 note' },
      1: { things: [thing('cloud', 'og2', 704, 84, { r: 12, cols: ['#f2c230', '#ffe08a', '#f2a23a'], depth: 700, late: 1.2, lasts: 4 })], m: 'r type .1.4 type .0.6 push .0.3 ~thumbs .0.6 lean note .1.6' },
      2: { view: { x: 640, z: 2 }, line: null, shots: ['ug:640,110,2+0.4-9'], extras: { me: 'mueller@ug:640,132> tinker/cable' }, things: [LOOSE, RED(660, { lasts: 3.6 }), GREEN(660, { late: 3.6 })], m: 'hide', me: 'r =6 show/cable ? .1 push/- .0.4 reach/cable .0.4 push/cable .0.6 idle/- =0 .0.6 l look .0.5 r note ~thumbs' }
    }
  },
  srv_rat_2b: {
    things: [thing('rat', 'ug', 664, 138, { replaces: 'path_rat_feed', dir: -1, depth: 139 }), thing('crumbs', 'ug', 654, 142, { w: 8 })], m: 'r look .0.8 inspect ! .1.2 idle .0.4 ... .1 again',
    after: {
      0: { things: [thing('rat', 'ug', 664, 138, { replaces: 'path_rat_feed', dir: -1, depth: 139, lasts: 3 }), thing('rat', 'ug', 664, 138, { way: [[0, 664], [1, 690]], late: 3, lasts: 1.2, depth: 125 }), thing('sign', 'ug', 662, 92, { text: ['SPLINTER', 'SPLINTER'], col: '#2f7a45', depth: 124, late: 4.4 })], m: 'r crouch reach .0.6 heart say:1 reach .0.8 stand ~thumbs .0.8 =8 reach/paper .0.6 idle/- note' },
      1: { things: [thing('rat', 'ug', 664, 138, { replaces: 'path_rat_feed', dir: -1, depth: 139, lasts: 4.6 })], m: 'r phone/phone say:1.4 idle/- .0.6 l cross sad .1.6 shiver .1' }
    }
  },
  srv_rat_2c: {
    things: [thing('ringing', 'og2', 746, 108, { depth: 136 })], m: 'r look ! .1 type .0.4 yell .0.4 ? sweat .1 again',
    after: {
      0: { extras: { a: 'clerk1@og2:640,136>', b: 'lena@og2:622,138>' }, things: [], m: 'l ~point say:1.2 ~shrug say:1 .1 r note lean .1', a: 'look .1.4 nod .0.8 ~shrug l *34 @560,138 hide', b: '? .1.6 nod clap heart .0.6 l *36 @560,139 hide' },
      1: { things: [thing('cablepile', 'og2', 712, 142, { w: 44, depth: 142 })], m: 'stand *60 @706,134 kneel r tinker/cable sweat .0.8 push/cable .0.4 tinker/cable shiver .0.8 again' }
    }
  },
  srv_cold_2a: {
    things: [thing('snippets', 'ug', 520, 138, { w: 40, n: 30, inks: ['#b5763a', '#d9a066', '#8a5a2c', '#c08a52'] })], carpenter: 'r inspect .1 ~cross say:1 tinker/hammer .0.8 anger .0.6 idle/- again', m: 'l look .1 sweat .1.2 scratch .0.8 again',
    after: {
      0: { things: [thing('snippets', 'ug', 520, 138, { w: 40, n: 30, inks: ['#b5763a', '#d9a066', '#8a5a2c', '#c08a52'], lasts: 4 })], m: 'l =-4 sweep/broom .2.2 =4 sweep/broom .1.8 lean/broom heart', carpenter: 'r look .1.6 nod .0.6 ~thumbs say:1.2 l tinker/hammer .1.6' },
      1: { m: 'l show/tape say:1.2 ~show/tape .0.8 ... .0.6 push/tape .0.3 idle/- sad', carpenter: 'r look .1.4 ! anger .0.6 ~cross say:1.4 .0.4 l tinker/hammer anger .1.4' },
      2: { m: 'l ~point say:1.4 ~shrug .0.8 sweat nod .1 note', carpenter: 'r ? .1.4 nod .0.6 ~shrug say:1.2 l tinker/hammer note .1.4' }
    }
  },
  srv_cold_2b: {
    egon: 'r kneel tinker/driver .1.6 l .0.2 r ~show/driver say:1.2 tinker/driver .0.8 again', m: 'l shiver .0.6 look .1 scratch .1 again',
    after: {
      0: { m: 'l inspect .0.8 ~point say:1.4 ~show say:1.4 ~point say:1', egon: 'kneel ? .1.2 sleep .0.6 anger ~cross say:1 tinker/driver .1 again' },
      1: { view: { x: 590, z: 1.6 }, m: 'r shiver .0.3 *24 @600,138 ... .0.2 @690,136 sweat .1', egon: 'kneel tinker/driver .1.8 look/driver .0.8 ~shrug/driver .0.6 tinker/driver' },
      2: { m: 'r *60 @480,134 .0.2 reach .0.8 *40 @536,130 l show/mug say:0.8 push/mug .0.4 idle/- heart', egon: 'kneel tinker/driver .3.4 stand r idle/- .0.8 reach/mug .0.4 drink/mug heart .0.8 ~thumbs/mug' }
    }
  },
  srv_red_2a: {
    things: [thing('ants', 'ug', 654, 138, { w: 30, depth: 139 }), thing('puddle', 'ug', 668, 139, { w: 20, col: '190,30,45', depth: 100 }), thing('ants', 'ug', 658, 92, { w: 20, up: 26, depth: 124 })], m: 'r look ? .0.8 =4 inspect ! .1.2 shiver .0.6 =0 scratch .0.8 again',
    after: {
      0: { things: [thing('ants', 'ug', 658, 92, { w: 20, up: 26, depth: 124, lasts: 4 }), thing('snippets', 'ug', 656, 139, { w: 26, n: 16, inks: ['#22262e', '#3a2018'], late: 1 })], m: 'r =8 kneel tinker/pen .1.4 wash/towel .0.8 shiver .0.4 tinker/pen .1.4 wash/towel .0.8 heart' },
      1: { things: [thing('ants', 'ug', 654, 138, { w: 30, depth: 139 }), thing('ants', 'ug', 658, 92, { w: 20, up: 26, depth: 124 })], m: 'l yell say:0.8 ~point .2 ! look .1 sad ~shrug .0.8' },
      2: { things: [thing('cloud', 'ug', 668, 106, { r: 34, cols: ['#e9f0d8', '#d3dfb8', '#f4f4ef'], depth: 700, late: 0.6, lasts: 7 }), thing('ants', 'ug', 654, 138, { w: 30, depth: 139, lasts: 2 })], m: 'r push/can .0.8 idle/can .0.2 push/can .0.8 ~cross/can .0.4 idle/- shiver sweat .0.6 l look .0.4 *70 @552,138 hide' }
    }
  },
  srv_red_2b: {
    wichtig: 'l look/paper .0.8 ~cross/paper say:1.4 sad sleep .0.8 again', m: 'r sad .1 look .0.6 sweat .1 again',
    after: {
      0: { m: 'r show/donut say:1 =12 push/donut .0.5 idle/- =0 .1 ~thumbs l *40 @640,136 hide', wichtig: 'l ... .1.4 reach .0.5 drink/donut .1 nod .0.6 drink/donut say:0.8 ~point/donut' },
      1: { m: 'r ~point say:1.4 ~show say:1 nod .1 sweat', wichtig: '... .1.4 scratch sleep .1 say:1.4 ~shrug .0.8' },
      2: { things: ['garland@og5:684,66,3-3.6'], m: 'sad ~shrug say:1 sleep sad .1.6 ! .1 sad', wichtig: 'l sleep .1.2 write/pen .0.8 ~point/pen say:1 money .0.8' }
    }
  },
  // ---------- the vice chief's private cloud ----------
  srv_illegal_1: {
    things: [SECRET], m: '^-14 l lean .1 =4 r ! .0.8 shiver .0.6 look .1 ? ~point .1 again',
    after: {
      0: { things: [SECRET, 'pc@ug:866,128,128+2', 'coins@ug:878,128,129+3.4'], m: 'r @850,132 reach .0.6 tinker/usb .1.2 carry/box .0.4 push .0.4 idle/- tinker .0.8 money cheer note .0.8' },
      1: { things: [{ ...SECRET, lasts: 5 }], m: 'r =10 phoneup/phone .0.6 =16 phoneup/phone .0.6 show/paper note .1 cheer/paper money .0.8 push/- .0.4 idle ~cross note' },
      2: { things: [{ ...SECRET, lasts: 1.2 }, thing('secret', 'ug', 846, 126, { off: true, depth: 2, late: 1.2 }), thing('zap', 'ug', 862, 88, { late: 1.2, lasts: 0.6, depth: 130 })], blackout: false, m: 'r @852,130 push .0.4 show/cable ! .0.8 idle/- shiver look .0.8 ... .1' }
    }
  },
  srv_illegal_2a: {
    vicechef: 'r sweat look .0.6 shiver .0.4 ~show say:1.4 l look .0.5 r again', m: 'l drink/mug .1 look/mug .0.8 ~shrug/mug .1 again',
    after: {
      0: { m: 'l idle/- show/paper .0.8 ~show say:0.8 reach/mail ! .0.4 look/mail money heart .1 push/mail .0.4 idle/-', vicechef: '.0.8 reach/paper anger .0.4 idle/paper push/mail .0.5 idle/paper l look .0.4 r ~cross say:0.8 *50 @44,138 hide' },
      1: { things: [thing('snippets', 'og2', 92, 136, { w: 20, n: 20, late: 2.2 })], m: 'l idle/- show/paper say:1.2 .0.4 idle/- nod .1.2 heart drink/mug .1', vicechef: 'nod .0.8 reach/paper .0.4 tinker/paper .1.4 idle/- heart sleep .0.6 ~thumbs say:0.8' },
      2: { m: 'l idle/- ~point .0.6 push/paper .0.4 idle/- ~thumbs .0.6 cross note .1.4', vicechef: '! shiver .0.8 sweat sad .0.6 ~show say:0.8 shiver sweat .0.8 again' }
    }
  },
  srv_illegal_2b: {
    things: [thing('secret', 'ug', 846, 126, { off: true, depth: 2 })], vicechef: '+red yell anger say:1.4 ~point .0.5 yell say:0.8 shiver .0.5 again', m: 'l look .1 ? .1 ~shrug .1 again',
    after: {
      0: { m: 'l ~shrug say:1.2 ~show say:0.8 nod .1 lean', vicechef: '? .1 anger ~kick .0.5 yell say:0.8 r look .0.6 l look .0.6 r sweat cross anger' },
      1: { m: 'l point say:1.2 cross .1.8 nod', vicechef: '... .1.4 ! + shiver .0.8 sweat .0.6 l *34 @700,136 hide' },
      2: { m: 'l clap note .0.6 ~point say:1 clap note .0.8 cross', vicechef: '+ ! .0.6 sad shiver .0.8 l *84 @700,136 hide' }
    }
  },
  srv_illegal_2c: {
    things: [thing('wind', 'og2', 712, 130, { w: 60, dir: 1 })], m: 'r look .0.8 type .0.4 ? .0.8 anger .0.6 again', line: { floor: 'ug', x: 862, y: 126, w: 100 }, extras: { v: 'vicechef@ug:846,132> look' }, v: 'look heart .1.4 nod .0.8 again',
    after: {
      0: { line: { floor: 'ug', x: 862, y: 126, w: 100 }, things: [thing('smoulder', 'ug', 866, 80, { much: 0.5 }), thing('glow', 'ug', 846, 60, { w: 40, h: 60, col: '255,90,40', a: 0.4, depth: 130 })], m: 'r type .0.6 push .0.3 cheer money .0.8 shiver .0.4 ? sweat .0.8', v: 'heart .1 ! .0.6 ? scratch .0.8 look' },
      1: { line: { floor: 'ug', x: 862, y: 126, w: 100 }, things: [SECRET], m: 'r type .1 push .0.3 lean note .1.4 clap note .0.6', v: 'look .0.6 ? .0.6 push .0.2 push .0.2 yell anger .0.8 look .0.5 ? .0.4 yell anger ~kick .0.6 again' },
      2: { line: { floor: 'ug', x: 862, y: 126, w: 100 }, things: [SECRET], m: 'r type .1.6 look .1.2 nod .0.6 type .0.6 ~thumbs note', v: '! .0.6 look .0.8 type .1 nod .0.6 heart look .0.8' }
    }
  },
  // ---------- the dent, and three raccoons ----------
  srv_raccoon_2a: {
    things: [DENT2], joerg: 'r ~point say:0.8 scratch ? .1 inspect .0.8 ~shrug say:0.8 again', m: 'r look .0.8 l sweat .1 idle .0.8 again',
    after: {
      0: { m: 'l yell say:0.8 ~show say:1 shiver ~kick .0.6 ... .1 sad', joerg: 'look .1.2 ? .0.8 ~cross say:1.2 ~cross .0.4 l *30 @552,138 hide' },
      1: { things: [DENT2, thing('sign', 'ug', 662, 96, { text: ['INTEL INSIDE', 'INTEL INSIDE'], col: '#2f5fa8', depth: 125, late: 0.8 })], m: 'r =8 reach/paper .0.7 wash/- .0.5 =0 l ~show say:1 ~thumbs', joerg: 'r look ... .1.8 inspect .0.8 idle ~shrug say:0.8 l *28 @552,138 hide' },
      2: { shake: 0.4, things: [DENT2], m: 'l ~shrug say:1 ~show .0.4 r =10 tinker/hammer .1 push/hammer .0.2 cheer/hammer .0.2 push/hammer .0.2 sweat tinker/hammer .0.8 push/hammer .0.2 cheer/hammer .0.2 push/hammer .0.2 again', joerg: 'look .2.4 shiver .0.6 ~cross .0.6 sleep sad .0.8' }
    }
  },
  srv_raccoon_2b: {
    view: { x: 516, z: 1.9 }, things: COONS.map(COON), m: 'l look ! .1 ~show .0.6 ? .1 shiver .0.6 again',
    after: {
      0: { things: [...COONS.map(COON), thing('crumbs', 'ug', COON_CRUMBS.x, COON_CRUMBS.y, { ...COON_CRUMBS, late: 3 })], m: 'l yell say:0.8 look .1.8 ... .0.8 ~shrug .1 heart' },
      1: { things: [thing('raccoon', 'ug', COONS[0], 140, { walks: true, way: [[1.4, COONS[0]], [3, 350]], lasts: 3, depth: 139 }), thing('raccoon', 'ug', COONS[1], 142, { walks: true, way: [[1.2, COONS[1]], [2.8, 340]], lasts: 2.8, depth: 141 }), thing('jet', 'ug', 520, 114, { to: 474, fall: 14, col: '#f4f4ef', light: '#ffffff', depth: 142, late: 0.5, lasts: 1.4 }), thing('cloud', 'ug', 474, 122, { r: 44, cols: ['#f4f4ef', '#dfe6ec', '#cfd8e0'], depth: 700, late: 0.9, lasts: 2.4 }), thing('snippets', 'ug', 420, 140, { w: 90, n: 50, inks: ['#ffffff', '#f4f4ef', '#e6ebef'], late: 1.6 })], m: 'l push/extinguisher .1.8 cheer/extinguisher .0.6 idle/- .0.8 sad *40 @496,134 l sweep/broom .1.6 sad sweep/broom' }
    }
  },
  srv_raccoon_2c: {
    view: { x: 570, z: 1.7 }, things: [SPLAT, thing('stink', 'ug', 590, 104, { w: 60, depth: 701 }), thing('stink', 'ug', 650, 98, { w: 40, depth: 701 })], m: 'r look ! .0.8 shiver .0.5 ~cross .0.4 sleep sad .0.6 again',
    after: {
      0: { m: 'r ~point say:1.4 cross .0.8 ~point say:1.2 ~point .0.6 cross sad' },
      1: { things: [SPLAT, thing('stink', 'ug', 650, 98, { w: 40, depth: 701 }), 'bucket@ug:610,140'], m: 'r *30 @600,134 knees wash/towel .1 shiver wash/towel .0.8 look sad .0.8 wash/towel .0.8 again' },
      2: { things: [SPLAT, thing('tape', 'ug', SEAL.x, SEAL.y, { ...SEAL, depth: 139, late: 1.6 }), thing('stink', 'ug', 590, 104, { w: 60, depth: 701, lasts: 3 })], m: 'r push .0.4 wash/tape .1.2 idle/- ~cross yell say:0.8 l phone/phone say:0.8 idle/- *76 @420,134 hide' }
    }
  },
  // ---------- the emergency plan of 1999 ----------
  srv_floppy_1: {
    things: [BUTTON, thing('note', 'ug', 774, 96, { col: '#f2e27a', depth: 3 })], m: 'r show/disk .0.8 look/disk ? .0.8 look ! .0.4 ~point .0.8 again',
    after: {
      0: { things: [BUTTON, thing('cloud', 'ug', 720, 90, { r: 60, cols: ['#f4f4ef', '#e6ebef', '#d3dbe2'], depth: 700, late: 0.8 }), thing('steam', 'ug', 700, 66, { much: 1, dir: -1, late: 0.6, depth: 800 }), ...alarmAt(600)], m: 'r =12 push .0.5 ! .0.5 shiver .0.5 reach sweat .0.3 l *60 @690,136 shiver .0.3 @620,138 hide' },
      1: { shake: 0.12, things: [BUTTON, thing('note', 'ug', 774, 96, { col: '#f2e27a', depth: 3 })], m: 'r look/manual .0.6 push/disk .0.5 type/laptop .0.8 shiver/laptop .0.4 type/laptop .0.8 look/laptop ! .0.5 cheer/laptop heart .0.6 type/laptop .0.8 nod/laptop' },
      2: { things: [BUTTON, thing('note', 'ug', 774, 96, { col: '#f2e27a', depth: 3 })], m: 'r look .1 ~cross .0.6 l ~shrug *26 @600,138 hide' }
    }
  },
  srv_floppy_2a: {
    view: { x: 566, z: 1.6 }, things: [thing('fireengine', 'eg', 596, 142), thing('glow', 'eg', 560, 40, { w: 160, h: 110, col: '90,140,255', a: 0.2, depth: 900 })], extras: { f: 'firefighter@eg:584,137<' }, firefighter: 'r look .0.6 ~point say:1.4 cross .1 again', m: 'l sweat look .1 shiver .0.8 again', f: 'idle/extinguisher look .1 l .0.5 r .0.5 again',
    after: {
      0: { m: 'l ~show say:1.2 ~shrug say:1 sweat .1 nod .0.6', firefighter: '... .1.2 nod say:1.4 ~cross .0.6 ~point say:0.8 nod' },
      1: { extras: { a: 'clerk1@eg:500,139>', b: 'lena@eg:486,141>', c: 'tobias@eg:474,138>' }, m: 'l .0.4 look r .0.3 *60 @520,143 *50 @424,143 hide', firefighter: 'r look .0.6 l ? look .0.8 r ? .0.6 write/clipboard .1.2', a: 'shiver ! .0.8 ~point say:1 shiver .0.6 again', b: 'phoneup/phone .1.6 look/phone .0.6 again', c: 'yell .0.5 cheer .0.5 l .0.3 r again' },
      2: { m: 'l cheer say:1 ~show say:1.2 dance .1.4 note idle sweat', firefighter: '? .1.6 scratch .1 ~shrug say:0.6 .0.4 r *30 @584,139 hide', f: '? .1.4 ~shrug .1.4 hide' }
    }
  },
  srv_floppy_2b: {
    things: ['disks@og2:704,117,134'], m: 'r type .0.8 look .1 ? .0.8 scratch .0.8 again',
    after: {
      0: { things: ['disks@og2:704,117,134'], m: 'r type .1 push .0.4 show/phone .0.6 push/phone .0.6 idle/- type .0.6 lean ~thumbs note' },
      1: { line: { ...DESKS.elster, w: 100 }, people: { elster: 'og1:664,132< sit' }, things: ['disks@og2:704,117,134', thing('zap', 'og1', 686, 106, { late: 1.6, lasts: 1, depth: 140 })], m: 'r push .0.5 look ! .0.8 sweat .0.6 heart cheer .0.8', elster: 'r type .1.4 ! .0.5 yell anger .0.6 push .0.3 push .0.3 sad ~kick .0.6' },
      2: { things: ['disks@og2:704,117,134', 'book@og2:714,117,135'], m: 'r lean look .1.4 scratch .0.6 look/manual .1 idea .0.8 type/- .1 nod note' }
    }
  },
  // ---------- what lies about between the racks ----------
  srv_loot_box_1: {
    things: [CASE, thing('sparkle', 'ug', 664, 118, { w: 18, h: 18, depth: 142 })], m: 'r look heart .1 =6 inspect .1.2 =0 l look .0.6 r .0.6 again',
    after: {
      0: { things: [CASE], m: 'r =8 reach .0.6 show/driver heart .0.8 tinker/driver .0.4 l look .0.4 push/driver .0.4 idle/- ~thumbs' },
      1: { things: [CASE], m: 'r reach .0.8 =-6 ~cross .0.8 sad .0.6 l cross .0.6 *26 @560,138 hide' },
      2: { things: [CASE], m: 'r =8 reach .0.6 show/ties ! heart .0.8 push/ties .0.4 idle/- l look .0.4 *44 @560,138 hide' }
    }
  },
  srv_loot_box_2a: {
    things: [CASE_L], technician: '^-40,4 *70 home loop l wash sweat .0.8 idle r ~shrug say:1.2 look/phone ! .0.5 idle/- again', m: 'l look .1 ? .0.8 scratch .0.8 again',
    after: {
      0: { things: [{ ...CASE_L, lasts: 3 }], m: 'l ~point say:1.4 nod .1 cross note', technician: 'r ? .1.2 ~cross say:0.8 look/phone .0.4 idle/- l reach .0.5 carry/box *76 @552,138 hide' },
      1: { things: [{ ...CASE_L, lasts: 3 }], m: 'l ~cross say:0.8 ~shrug say:0.8 .1 sad scratch .0.8', technician: 'r ! .1 anger yell .0.6 l reach .0.5 carry/box .0.3 *80 @552,138 hide' },
      2: { m: 'l r crouch reach .0.5 stand l show/ties say:1 push/ties .0.4 idle/- heart', technician: 'r sweat .2 ! reach/ties heart .0.6 ~thumbs/ties say:1 l *76 @552,138 hide' }
    }
  },
  srv_loot_box_2b: {
    things: [CASE_L], technician: 'l =-4 wash .0.6 wash sweat .0.6 idle =0 r ~show say:1.2 shiver sad .0.8 again', m: 'l look .1 ... .1 sweat .0.8 again',
    after: {
      0: { m: 'r note look .1 l ~shrug say:0.8 r note look .1.4', technician: 'r ? .1.2 scratch .0.3 shiver anger yell say:0.8 l *84 @552,138 hide' },
      1: { m: 'l reach/driver .0.5 show/driver say:1.2 .0.6 idle/- ~shrug sad', technician: 'r ! .1.4 reach/driver anger .0.4 ~point/driver say:1 nod/driver .0.4 ~thumbs/driver' },
      2: { m: 'r *30 >24 crawl look .1 wash .0.8 =0 stand inspect .0.8 push/driver .0.3 idle/- l ~shrug sad', technician: 'l wash .1.2 inspect .1 r sad ~shrug say:0.8 sleep .0.6 l *22 @552,138 hide' }
    }
  },
  srv_found_stuff: {
    things: ['hammer0@ug:662,140,141', 'phones0@ug:684,141,142', 'mug@ug:674,143,143', thing('snippets', 'ug', 652, 143, { w: 44, n: 12 })], m: 'r look ? .1 l look .0.6 r =4 inspect .1 =0 again',
    after: {
      0: { things: ['phones0@ug:684,141,142', 'mug@ug:674,143,143', thing('snippets', 'ug', 652, 143, { w: 44, n: 12 })], m: 'r =8 crouch reach .0.5 stand show/hammer heart .0.8 =0 cheer/hammer .0.4 push/hammer .0.3 idle/hammer ~thumbs' },
      1: { things: ['hammer0@ug:662,140,141', 'mug@ug:674,143,143', thing('snippets', 'ug', 652, 143, { w: 44, n: 12 })], m: 'r *30 >16 crouch reach .0.5 stand show/headphones .0.8 idle/- +headphones .0.4 shiver .0.4 nod note .0.6 dance note .1' }
    }
  },
  srv_found_stuff_2a: {
    m: '^56,-2 *24 +headphones home loop l nod note .0.8 ! .1 look .0.8 again', hipster: 'r idle/- look .1 ! .0.4 ~point say:1.6 anger .0.8 again',
    after: {
      0: { m: 'l ~point say:1 ~show say:1 scratch .1 ~thumbs note .0.8 dance note', hipster: '? .1 ! shiver .0.8 =-12 ~cross say:0.6 shiver .0.3 l *60 @330,138 hide' },
      1: { m: 'l + show/headphones say:0.8 push/headphones .0.4 idle/- .0.8 ~shrug sad .1', hipster: '.1 reach/headphones anger .0.4 wash/headphones .1.2 idle/- +headphones .0.4 ~cross say:0.8 l *36 @330,138 hide' },
      2: { m: 'l ~cross say:1.2 sweat .0.8 r *54 @530,136 hide', hipster: '... .1 inspect ? .1 ~point say:1 scratch .0.8 cross' }
    }
  },
  srv_found_stuff_2b: {
    things: [RED(660)], oldadmin: '@652,130 r push .0.2 cheer .0.2 push .0.2 idle anger .0.4 yell say:1 l yell .0.4 r again', m: '^-30,4 l r look .0.8 ! .0.6 shiver .0.8 again',
    after: {
      0: { shake: 0.5, things: [RED(660, { lasts: 2.4 }), GREEN(660, { late: 2.4 })], m: '*40 @640,132 r ~cross say:0.6 cheer/hammer .0.3 push/hammer .0.5 idle/- .0.6 cross note', oldadmin: '=-16 r look .2 ! nod .0.6 ~thumbs say:1.2 heart' },
      1: { shake: 0.4, things: [RED(660)], m: 'l *44 @592,136 wash/hammer heart .1 look/hammer .0.6 @552,138 hide', oldadmin: 'r anger .0.8 kick .0.5 idle kick .0.5 idle yell .0.5 kick .0.5 idle again' },
      2: { shake: 1, things: [RED(660, { lasts: 3 }), GREEN(660, { late: 3 })], m: '*30 @626,133 r show/hammer say:0.6 push/hammer .0.4 idle/- .0.8 ! shiver .0.8 clap', oldadmin: 'l .0.6 ! reach/hammer heart .0.8 r cheer/hammer .0.5 push/hammer .0.6 idle/hammer .0.6 l ~thumbs/hammer say:0.8 note' }
    }
  },
  srv_loose_rack_2a: {
    shake: 1.6, things: [POLISHER, DENT], cleaner: 'r ! shiver .1 ~show say:0.8 scratch .0.8 sweat again', m: '^-60,6 *60 home loop look ! .1 r inspect .0.8 l anger .0.8 again',
    after: {
      0: { shake: 0, m: 'l yell anger say:1.4 ~point .0.4 yell anger say:1.4 ~kick .0.4 yell say:1 heart sleep .0.8', cleaner: 'sad shiver .0.8 ~cross .0.4 nod shiver .0.8 sweat nod .0.8 again' },
      1: { shake: 0, m: 'l ~thumbs say:0.8 r look/clipboard .1.6 nod/clipboard .0.8 l ~thumbs' },
      2: { shake: 0, m: 'l ~point say:1.2 ~show .0.4 reach .1 cheer/money money .0.6 push/money .0.4 idle/- cross note', cleaner: 'sweat ! .1.2 shiver .0.4 show/money .0.5 push/money .0.5 idle/- sad .0.4 l *30 @552,138 hide' }
    }
  },
  srv_loose_rack_2b: {
    shake: 0.35, things: [thing('tilt', 'ug', 626, 122, { from: -2, to: 2, secs: 0.4, depth: 124 }), RED(630, { hz: 4 }), RED(660, { hz: 4 })], m: '=-26 r shiver .0.6 + look ! .0.8 reach .0.6 shiver .0.6 again',
    after: {
      0: { shake: 0, things: ['ties@ug:640,142,143+1.8', 'ties@ug:654,143,143+3'], m: 'r tinker/cutters .1.2 ! shiver .0.4 show/- sad .0.4 tinker/cutters .1 yell anger .0.6 tinker/cutters .1.2 sad' },
      1: { shake: 0.35, things: [RED(660, { hz: 4 })], m: 'r idle/- +headphones .0.6 heart lean .1 nod note .1.4 dance note .1.4' },
      2: { shake: 0.12, things: [thing('ringing', 'ug', 654, 78, { depth: 130 })], m: 'r tinker/ties .0.7 cheer/ties .0.2 tinker/ties .0.7 cheer/ties .0.2 tinker/ties .0.7 idle/- shiver .0.6 reach ... .0.8' }
    }
  },
  srv_cable_mess_1: {
    things: [FANRACK, FIBRES({ near: true })], m: 'r look .0.8 =4 inspect sweat .1.2 =0 ~point .0.8 again',
    after: {
      0: { things: [FANRACK, FIBRES({ near: true, lasts: 1.8 }), FIBRES({ taped: true, late: 1.8 })], m: 'r =6 reach .0.4 wash/tape .1.8 push/tape .0.4 =0 idle/- ... ~shrug' },
      1: { shake: 0.4, things: [FIBRES({ near: true }), { ...FANRACK, open: true }], m: 'r =6 reach .0.3 tinker .0.6 push .0.3 =-4 cheer/frame ! .0.6 idle/frame look .0.6 push/- .0.3 ~thumbs sweat' },
      2: { things: [FANRACK, FIBRES({ near: true, lasts: 2.6 }), FIBRES({ neat: true, late: 2.6 })], m: 'r =6 tinker/ties .1 tinker/ties .0.2 tinker/ties .1 reach .0.4 =0 idle/- cross heart .1 note' }
    }
  },
  srv_cable_mess_2a: {
    shake: 0.12, things: [{ ...FANRACK, hot: true }, FIBRES({ near: true, flaps: true }), thing('glow', 'ug', 654, 58, { w: 32, h: 62, col: '255,90,40', a: 0.3, depth: 126 })], m: 'r look ! .0.6 shiver .0.6 reach .0.4 sweat .0.8 again',
    after: {
      0: { shake: 0.04, view: { x: 560, z: 1.8 }, m: 'r ... .0.4 l *40 @544,133 hide .0.5' },
      1: { shake: 0, things: [FANRACK, FIBRES({ near: true, lasts: 3.4 }), FIBRES({ neat: true, late: 3.4 })], m: 'r =6 tinker/card .1 anger wash/towel .0.8 tinker/card .0.8 sleep sad .0.4 tinker/ties .1 idle/- =0 sweat' },
      2: { shake: 0, things: [FANRACK, FIBRES({ taped: true }), thing('mummy', 'ug', 655, 60, { grows: 3.4, depth: 126 })], m: 'r =6 wash/tape .1 reach/tape .0.4 wash/tape .1 reach/tape .0.4 wash/tape .1 idle/- =0 cross note ~thumbs' }
    }
  },
  srv_cable_mess_2b: {
    things: [{ ...FANRACK, open: true }, thing('snippets', 'ug', 632, 141, { w: 12, n: 8, inks: ['#c0392b', '#e0453a'] })], kevin: 'r sad shiver .0.6 show sad yell .0.6 shiver .0.6 say:0.8 again', m: 'l ! .0.6 look .0.6 shiver sweat .0.8 again',
    after: {
      0: { m: 'l ~cross say:1.2 show/towel .0.5 push/towel .0.4 idle/- ~shrug', kevin: '? sad .1.6 reach/towel .0.4 wash/towel sad .0.8 l *22 @552,138 hide' },
      1: { things: [{ ...FANRACK, open: true }, 'firstaid@ug:630,142,143'], m: 'l kneel reach .0.5 tinker/tape .1.4 sweat say:0.8 tinker/tape .0.8 heart', kevin: 'huddle sad show .1 shiver .0.8 idle .0.8 +fingerWrap nod sad .0.6 ~thumbs' }
    }
  },
  // ---------- the door that sticks ----------
  srv_door_stuck_1: {
    things: [thing('glow', 'ug', 500, 90, { w: 10, h: 12, col: '93,255,138', a: 0.6, depth: 3 })], m: 'l reach/card .0.6 idle/- r push .0.4 idle .0.2 push .0.4 idle ? anger .0.8 again',
    after: {
      0: { shake: 0.8, view: { x: 560, z: 1.8 }, things: [thing('glow', 'ug', 500, 90, { w: 10, h: 12, col: '93,255,138', a: 0.6, depth: 3 }), thing('dentlock', 'ug', SERVER_LOCK.x, SERVER_LOCK.y, { depth: 2, late: 1 })], m: 'r cheer/hammer .0.4 push/hammer .0.6 idle/- ! .0.5 *44 @590,134 l look .0.6 r ~thumbs note' },
      1: { things: ['toolbox@ug:512,140,141'], m: 'r kneel tinker/driver .1.6 wash/towel .0.6 tinker/driver .0.8 stand idle/- push .0.3 idle .0.3 push .0.3 heart cross note' },
      2: { shake: 1, view: { x: 516, z: 1.9 }, things: [...alarmAt(580).map(th => ({ ...th, late: 4.2 }))], m: 'l *40 <36 r *90 @536,126 push shiver .0.4 sad reach .0.6 anger kick .0.4 idle kick .0.4 idle ! l look .0.4 r shiver sweat' }
    }
  },
  srv_door_stuck_2a: {
    security: 'r phoneup/phone .0.8 inspect/phone .0.8 phoneup/phone .0.6 ~cross/phone say:1 again', m: 'l look sweat .1 ... .1 scratch .0.8 again',
    after: {
      0: { m: 'l ~shrug say:1.2 .0.8 sweat sad .1', security: 'l r look .1.2 clap/- note .0.6 ~point say:1 show/hammer say:0.8 write/clipboard .1' },
      1: { m: 'r .0.2 l show/mug say:0.8 push/mug .0.4 idle/- ~show say:1.4 clap note sweat', security: 'r ! .1 reach/mug .0.4 drink/mug heart .0.8 nod .0.6 write/clipboard .1.2 ~thumbs/clipboard' },
      2: { m: 'l ~shrug r .0.2 l *28 @420,134 hide', security: 'r write/clipboard .1.4 tinker/driver .1.6 write/clipboard .1' }
    }
  },
  srv_door_stuck_2b: {
    security: 'r inspect .0.8 push .0.3 idle .0.3 push .0.3 ! ? .0.6 l r ~show say:1.2 again', m: 'l look .1 cross .1 again',
    after: {
      0: { m: 'l ~thumbs say:0.8 cross heart .1.4 nod', security: 'nod .0.8 ~thumbs say:1.2 ~shrug say:0.8 ~point .0.4 note' },
      1: { m: 'l ~shrug say:0.8 r look .0.6 note l look .1', security: '? .1 ~shrug say:1 push/clipboard .0.4 idle/- l *32 @420,134 hide' }
    }
  },
  srv_door_stuck_2c: {
    things: [...alarmAt(580)], security: 'r sleep .0.4 anger look .0.6 ~cross say:1.4 scratch .0.6 again', m: 'l sad reach .1 shiver sad .0.8 say:0.6 again',
    after: {
      0: { m: 'l yell anger say:1 ~point .0.5 +red shiver anger .1 kick .0.5 idle .0.5', security: 'kneel tinker/driver .1 note lean .0.8 ~shrug say:1 tinker/driver .1 lean note' },
      1: { things: [], m: 'l drink/chocolate .0.8 heart lean/chocolate .0.8 drink/chocolate .0.8 sleep .0.6 heart', security: 'kneel tinker/drill .1.4 sweat tinker/drill .1.4 sleep .0.4 again' },
      2: { things: [thing('snippets', 'ug', 512, 138, { w: 22, n: 16, inks: ['#c9cfd6', '#9aa3ad'], late: 1 })], m: 'l look .1.4 zzz lean .1 look/phone ... .1 again', security: 'kneel tinker/drill .2 sweat tinker/drill .2 look .0.6 again' }
    }
  },
  // ---------- the pipe ----------
  srv_leak_2a: {
    things: [UDDER()], m: 'r look ! .1 shiver .0.6 ~point .0.6 ... sweat .0.8 again',
    after: {
      0: { things: [UDDER({ lasts: 2 }), UDDER({ taped: true, late: 2 })], m: 'r =8 reach/tape .0.8 wash/tape .0.6 reach/tape .0.8 wash/tape .0.6 =0 idle/- sweat nod ...' },
      1: { things: [UDDER(), thing('pic', 'ug', BOWL.x, BOWL.y, { p: 'bowl', depth: BOWL.y, late: 1 })], m: 'r crouch push .0.6 stand ! sweat .0.4 l *84 @600,138 hide' },
      2: { things: [UDDER({ lasts: 1.6 }), UDDER({ small: true, late: 1.6 }), thing('jet', 'ug', 764, 78, { to: 754, fall: 34, depth: 141, late: 1.6 }), ...CUPS.map(([x, y], i) => thing('glasses', 'ug', x, y, { n: CUPS_EACH, depth: y, late: 3 + i * 2 }))], m: 'r =6 reach/pen .0.8 reach/mug ! .1.4 l push/- .0.3 r reach/mug .1.4 l push/- .0.3 r sweat reach/mug .0.8 heart' }
    }
  },
  srv_leak_2b: {
    things: [thing('bucket', 'ug', 762, 137, { full: true }), thing('puddle', 'ug', 752, 139, { w: 120, grows: 20, depth: 100 }), thing('drip', 'ug', 769, 124, { every: 0.8, depth: 138 }), FUSES], m: '=-14 r look ! .1 ~point .0.6 shiver sweat .0.8 again',
    after: {
      0: { things: [thing('bucket', 'ug', SLIP.bucket.x, SLIP.bucket.y, { full: true }), thing('puddle', 'ug', SLIP.pool.x, SLIP.pool.y, { w: SLIP.pool.w, depth: 100 }), FUSES, `wetsign@ug:${SLIP.sign.x},${SLIP.sign.y},143+0.8`, thing('zap', 'ug', 800, 126, { depth: 141, late: 3.6, lasts: 1.4 })], m: 'r push .0.8 idle cross note .0.6 l ~thumbs .0.4 *30 @620,138 hide' },
      1: { things: [thing('puddle', 'ug', 752, 139, { w: 120, depth: 100, lasts: 5 }), FUSES], m: 'r crawl wash/paper .1.4 sad wash/paper .1.2 =10 wash/paper .1.2 stand reach sad .0.6 crawl =0 wash/paper .1' },
      2: { things: [thing('bucket', 'ug', 762, 137, { full: true }), thing('puddle', 'ug', 752, 139, { w: 120, depth: 100, lasts: 6.4 }), FUSES], extras: { c: 'cleaner@ug:640,139> hidden' }, m: 'l phone/phone say:1 idle/- .0.8 r ~point say:1 ~point .0.5 say:0.8 ~point', c: '.1.6 back *44 @734,142 l sleep anger .0.5 r sweep/broom .1.6 look ... .0.4 sweep/broom .1 again' }
    }
  },
  srv_leak_2c: {
    things: [thing('jet', 'ug', 770, 66, { to: 786, fall: 60, depth: 138 }), thing('puddle', 'ug', 776, 139, { w: 80, grows: 5, depth: 100 }), thing('zap', 'ug', 712, 104, { depth: 130 }), thing('beat', 'ug', 692, 78, { w: 14, h: 36, col: '#f2c230', hz: 5, depth: 123 })], m: 'r ! shiver .0.5 l look .0.4 r yell .0.4 reach sweat .0.6 again',
    after: {
      0: { m: 'r phoneup/phone .0.8 =6 phoneup/phone .0.8 show/phone say:1 ~point/phone .0.5 idle/- l push/hammer .0.4 idle/- note' },
      1: { things: [thing('puddle', 'ug', 776, 139, { w: 80, depth: 100 }), `bowl@ug:${RICE.bowl.x},${RICE.bowl.y},141`, thing('crumbs', 'ug', RICE.inRack.x, RICE.inRack.y, { w: RICE.inRack.w, cols: RICE.cols, depth: 124, late: 1.4 }), thing('crumbs', 'ug', RICE.spilt.x, RICE.spilt.y, { w: RICE.spilt.w, cols: RICE.cols, late: 1.8 }), thing('beat', 'ug', 692, 78, { w: 14, h: 36, col: '#f2c230', hz: 5, depth: 123, lasts: 4 }), thing('dead', 'ug', RICE.dead, 0, { depth: 124, late: 4 })], m: 'l *44 @716,132 l push/bowl .1.2 ~thumbs/bowl say:0.6 look .1 idle/- ... sad' },
      2: { things: [thing('puddle', 'ug', 776, 139, { w: 80, depth: 100 }), thing('wind', 'ug', 694, 124, { w: 26, dir: -1, lasts: 5 }), thing('dead', 'ug', 686, 0, { depth: 124, lasts: 5 }), thing('beat', 'ug', 692, 78, { w: 14, h: 36, hz: 0.5, depth: 123, late: 5 })], m: 'l *44 @718,132 l push/dryer .1.4 sleep/dryer .0.4 push/dryer .1.4 ! idle/- cheer heart .0.8' }
    }
  },
  // ---------- notes, ports and tears ----------
  srv_pw_list_1: {
    things: [OLDNOTE], m: 'r look ? .0.8 =6 inspect .1.4 ! .0.6 =0 idle scratch .0.8 again',
    after: {
      0: { things: [OLDNOTE], m: 'r =8 reach/tape .0.7 push .0.5 idle/- =0 nod .1 ~thumbs heart .0.8' },
      1: { things: [OLDNOTE, 'blackbox@ug:668,138,138+3.4'], m: 'r =8 inspect .1.4 ? .0.6 inspect .1.2 =0 ... .0.6 crouch look .0.8 ~show .0.6 stand scratch .0.8 ... ~shrug' }
    }
  },
  srv_pw_list_2a: {
    view: { x: 660, z: 1.8 }, extras: { a: 'nightshift@og2:590,139< type/laptop', b: 'oldadmin@og2:612,141> type/laptop' }, wichtig: '+red r yell anger say:1.4 ~point .0.5 yell .0.5 shiver again', m: 'l look ! .0.8 r type .0.6 sweat look .0.6 again', a: 'yell sweat .0.6 type/laptop .1.2 again', b: 'type/laptop .1 ! .0.5 scratch .0.6 again',
    after: {
      0: { m: 'stand r *60 @846,127 r push .0.6 idle cross .1.4 ... ~shrug', shots: ['og2:826,112,1.9+1.3'], things: [thing('beat', 'og2', 852, 74, { w: 18, h: 40, col: '#ff5a4a', hz: 1.4, depth: 122 })], wichtig: 'cross anger .0.8 look/phone anger .1 ~kick .0.4 again', a: 'type/laptop .1 sweat .0.8 again', b: 'type/laptop .1 scratch .0.8 again' },
      1: { view: { x: 440, z: 1.6 }, m: 'stand l *66 @440,134 l look anger .1.4 inspect ... .1 look anger .1 again', wichtig: '? .1.4 *60 @470,138 l yell anger say:1.2 ~point .0.5 yell .0.5 again', a: 'type/laptop .1 sweat .0.8 again', b: 'type/laptop .1 scratch .0.8 again' },
      2: { view: { x: 820, z: 1.7 }, things: ['blackbox@og2:866,138,138-1.8', thing('beat', 'og2', 852, 74, { w: 18, h: 40, col: '#ff5a4a', hz: 1.4, depth: 122, lasts: 4.2 }), thing('beat', 'og2', 852, 74, { w: 18, h: 40, hz: 0.6, depth: 122, late: 4.2 })], m: 'stand r *80 @848,132 kneel reach .0.4 cheer/blackbox .0.2 push/blackbox .0.2 cheer/blackbox .0.2 push/blackbox .0.2 cheer/blackbox .0.2 push/blackbox ! .0.8 stand cheer/blackbox heart', wichtig: '? .1.4 *60 @822,134 r look .1 ! .0.6 clap heart say:1 ~thumbs', a: 'type/laptop .4 cheer .0.8', b: 'type/laptop .4 scratch .0.8' }
    }
  },
  srv_port_warning: {
    things: [PORT42], m: 'r look ! .0.8 =6 inspect .1.2 =0 ~point .0.6 scratch .0.8 again',
    after: {
      0: { things: [{ ...PORT42, crooked: undefined }], m: 'r =8 reach .0.6 idle .0.2 reach .0.5 =0 idle cross nod .1 ~thumbs' },
      1: { things: [PORT42], m: 'r look .0.5 ~shrug l *66 @552,138 hide' }
    }
  },
  srv_crying_elster: {
    view: { x: 628, z: 2 }, elster: '@604,134 r huddle loop sad sleep .1.6 shiver sad .1.2 say:0.6 again', m: 'l look ? .1 ! .0.8 sad .0.8 scratch .0.8 again',
    after: {
      0: { m: 'l ~point say:0.8 ... .1 sad shiver .0.8 ~shrug', elster: 'look ! .0.8 yell sad say:1.2 stand sad l *80 @552,138 hide' },
      1: { m: 'l *22 @622,134 l crouch say:1 heart .1 nod .1.2 heart .0.8 ~thumbs', elster: 'look ? .1.2 heart nod .0.8 say:1 wash/towel .0.8 stand idle/- ~thumbs say:0.8 l *30 @552,138 hide' },
      2: { m: 'l ... .0.6 shiver r =30 .1.4 =58 .1.4 hide', elster: 'sleep sad .2 shiver sad .1.4 again' }
    }
  },
  // ---------- the green button ----------
  srv_update_fail_1: {
    things: ['doener@og2:704,117,134'], m: 'r look ! .0.8 scratch .0.6 reach .0.4 drink/doener .0.8 idle/- again',
    after: {
      0: { line: { floor: 'og3', x: 90, y: 130, w: 170 }, extras: { a: 'lena@og3:76,136> hidden', b: 'azubi@og3:150,138< hidden' }, things: ['doener@og2:704,117,134', thing('ringing', 'og2', 746, 108, { depth: 136, late: 3.4 })], m: 'r push .0.4 type .0.8 lean heart .1.4 ! .0.6 call shiver sweat say:0.6 push .0.3 call shiver sweat', a: '.1.6 back yell ! .0.5 cheer .0.4 l .0.3 cheer .0.4 r again', b: '.2 back ! shiver .0.6 ~point say:0.6 yell .0.5 again' },
      1: { things: [], m: 'r push .0.4 idle ~cross lean show/doener .0.6 drink/doener heart .0.8 drink/doener note .0.8 again' }
    }
  },
  srv_update_fail_2a: {
    m: 'r lean look .1.2 anger .0.6 ! .0.8 ... .1 again',
    after: {
      0: { m: 'r type .1 cheer .0.3 type .0.8 push .0.4 cross note .1.4' },
      1: { m: 'r type .1.2 look .0.6 type .1 push .0.4 nod .0.6 cross heart .1' },
      2: { things: [], m: 'r lean look note .0.8 drink/mug heart .1 idle/mug clap/- note .0.6 drink/mug .1 again' }
    }
  },
  srv_update_fail_2b: {
    m: 'r look ? .1 inspect .1 ! .0.8 scratch shiver .0.8 again',
    after: {
      0: { extras: { w: 'wichtig@og2:560,138> hidden' }, m: 'r call say:1 ... .0.8 call sweat idle l ! .0.6 sad .0.8', w: '.2.2 back *60 @660,132 r yell anger say:1.4 ~point .0.6 cross' },
      1: { things: ['coins@og2:706,117,134+2.4'], m: 'r look .0.8 nod .0.6 type .0.8 push .0.4 lean money .1 l look sweat .0.6 r note' },
      2: { m: 'r type sweat .0.6 push .0.2 type .0.5 shiver .0.4 type .0.6 push .0.2 type sweat .0.8 reach .0.4 again' }
    }
  },
  // ---------- the Titan-Master 9000 ----------
  srv_consultant_fail_2b: {
    things: [TITAN], wichtig: 'r look/paper ! .1 shiver/paper .0.6 ~point/paper say:1 look/paper anger .0.8 again', m: 'l look .0.8 nod sweat .0.8 r look heart .0.8 again',
    after: {
      0: { m: 'l ~show/card say:1.2 ~point say:0.8 cross .1 note', wichtig: '+red anger .1 yell/paper anger say:1.2 ~kick .0.5 + sleep/paper .0.8 ~shrug' },
      1: { m: 'l ~point say:1.2 ~show say:1.2 nod .1 sweat note', wichtig: '? .1.6 scratch/paper .0.8 sleep/paper .0.6 nod say:0.8 l *28 @552,138 hide' },
      2: { things: [{ ...TITAN, lasts: 1.8 }, { ...TITAN, ...TITAN_IN, depth: 125, late: 1.8, on: true }, thing('rainbow', 'ug', 640, 50, { w: 60, h: 74, late: 2.4, depth: 700 })], m: 'r =6 reach .0.8 tinker/driver .1.2 cheer heart .0.8 =0 cross note .1', wichtig: 'look .1.4 ... .0.8 sad look/paper .1 ~cross' }
    }
  },
  srv_consultant_fail_2c: {
    consultant: 'r show/paper say:1.2 ~point/paper say:0.8 look/paper .0.6 again', m: 'l look ? .1 cross .1 again',
    after: {
      0: { m: 'l reach/paper .0.5 inspect/paper .1 ~cross/paper say:1 push/paper .0.4 idle/- cross note', consultant: 'idle/- .1.6 ? .0.8 reach/paper .0.4 look/paper scratch/paper ? .0.8 l *28 @552,138 hide' },
      1: { extras: { a: 'kevin@ug:588,138> hidden', b: 'lena@ug:572,140> hidden' }, m: 'l yell anger say:1 ~point .0.6 ~kick .0.4 cross .1 heart', consultant: '! .0.6 yell anger ~point/paper .0.5 l *70 @552,134 hide', a: '.2.4 back clap heart .0.6 cheer .0.6 again', b: '.2.8 back cheer note .0.6 clap .0.6 again' },
      2: { m: 'l anger reach/pen .0.4 write/paper anger .1.2 push/paper .0.4 idle/- sad .1', consultant: 'note .1.8 reach/paper .0.4 look/paper heart ~thumbs/paper say:1' }
    }
  },
  // ---------- Methusalem ----------
  srv_dust_disaster_2a: {
    things: [GREEN(660, { hz: 2 }), thing('sign', 'ug', 658, 76, { text: ['METHUSALEM', 'METHUSELAH'], col: '#8a7350', depth: 124 })], wichtig: 'r reach heart .0.8 nod note ~thumbs say:1.4 look .0.8 again', m: 'r look .0.6 l ! shiver .1 sweat .0.8 again',
    after: {
      0: { m: 'l yell say:0.8 ~point say:1 ~show .0.4 sad .1', wichtig: '? .1 ~cross say:1.2 anger .0.4 l *32 @552,138 hide' },
      1: { things: [GREEN(660, { hz: 2, lasts: 2.2 }), RED(660, { late: 2.2 }), thing('smoulder', 'ug', 668, 96, { much: 0.5, late: 2.4 }), thing('sign', 'ug', 658, 76, { text: ['METHUSALEM', 'METHUSELAH'], col: '#8a7350', depth: 124 })], m: 'r =8 l look .0.4 r push/paper .0.6 idle/- =0 l note .1 ! .0.4 ~shrug', wichtig: 'l look .2.4 r ! .0.6 sleep .0.8 ~shrug say:1 look/phone .0.6' },
      2: { things: [GREEN(660, { hz: 2 }), thing('sign', 'ug', 658, 76, { text: ['METHUSALEM', 'METHUSELAH'], col: '#8a7350', depth: 124 }), thing('note', 'ug', 676, 98, { col: '#f2e27a', depth: 125, late: 1 })], m: 'r sleep .0.4 =10 reach/paper .0.6 idle/- =0 sad ~shrug .0.8', wichtig: 'look .1.4 nod heart say:1 ~thumbs .0.6 l *28 @552,138 hide' }
    }
  },
  srv_dust_disaster_2b: {
    things: [SMILEYDUST], m: '^-70,6 *80 home loop l look shiver .0.6 r ! heart .0.8 lean .1 again',
    after: {
      0: { things: [thing('dustart', 'ug', 660, 90, { more: true, depth: 125, replaces: 'srv_dust_2b' })], m: 'r =6 reach .0.8 push .0.2 reach .0.8 heart lean .0.6 reach .0.8 sleep heart .1 again' },
      1: { things: [{ ...SMILEYDUST, lasts: 1.2 }, thing('dust', 'ug', 664, 96, { late: 1, lasts: 1.6 })], m: 'r =6 wash .1.4 =0 +stain look .0.6 wash .0.8 ~shrug' }
    }
  },
  // ---------- Berta ----------
  srv_overheat_warning_1: {
    things: [...HOT, BERTA], m: 'r look ! .0.8 reach .0.4 shiver sweat .0.6 idle scratch .0.8 again',
    after: {
      0: { things: [...HOT, BERTA], m: 'r =4 tinker/driver .1 idle/- + push/clipboard .0.25 cheer/clipboard .0.25 push/clipboard .0.25 cheer/clipboard .0.25 push/clipboard .0.25 cheer/clipboard .0.25 sleep/clipboard sweat .0.6 loop push/clipboard .0.25 cheer/clipboard .0.25 again' },
      1: { things: [{ ...HOT[0], lasts: 3.6 }, { ...HOT[1], lasts: 3 }, BERTA, thing('dyson', 'ug', 622, 141, { depth: 141, late: 2 }), thing('wind', 'ug', 630, 132, { w: 34, dir: 1, late: 2.6 })], line: { floor: 'og5', x: 760, y: 130, w: 110 }, people: { wichtig: 'og5:748,126< sit' }, m: 'l *60 @560,137 hide .0.6 back carry/box *50 @606,136 idle/- r cross heart .0.8', wichtig: 'look .1.4 ? .0.6 sweat reach .0.6 shiver sweat .0.8 again' },
      2: { things: [{ ...HOT[0], lasts: 3 }, { ...HOT[1], lasts: 4 }, BERTA, thing('dead', 'ug', 656, 0, { depth: 124, late: 3 })], m: 'r look .0.6 ~shrug .0.4 l *30 @552,138 hide' },
      3: { things: [{ ...HOT[0], lasts: 1.2 }, BERTA, thing('jet', 'ug', 650, 108, { to: 668, fall: 8, col: '#f4f4ef', light: '#ffffff', depth: 140, late: 0.4, lasts: 1.6 }), thing('cloud', 'ug', 668, 108, { r: 36, cols: ['#f4f4ef', '#dfe6ec', '#cfe6f7'], depth: 700, late: 0.8, lasts: 4 }), thing('icerack', 'ug', 655, 58, { late: 1.6, depth: 125 })], m: 'r push/extinguisher .1.8 cheer/extinguisher note .0.8 idle/- shiver .0.8 ~thumbs' }
    }
  },
  srv_overheat_warning_2a: {
    things: [BERTA, thing('icerack', 'ug', 655, 58, { melts: true, depth: 125 }), thing('drip', 'ug', 662, 138, { top: 92, every: 0.7, depth: 139 }), thing('drip', 'ug', 676, 139, { top: 100, every: 1.1, depth: 140 }), thing('puddle', 'ug', 668, 139, { w: 36, grows: 8, depth: 100 })], m: 'r look ! .0.8 reach .0.6 sweat look .0.8 again',
    after: {
      0: { things: [BERTA, thing('puddle', 'ug', 668, 139, { w: 36, depth: 100, lasts: 5 }), thing('wind', 'ug', 652, 126, { w: 26, dir: 1, lasts: 5 })], m: 'r push/dryer .1.4 reach/dryer .1 push/dryer .1 kneel push/dryer .1.2 stand idle/- heart sweat' },
      1: { things: [BERTA, thing('puddle', 'ug', 668, 139, { w: 36, depth: 100 }), thing('crumbs', 'ug', 656, 139, { w: 30, depth: 140, late: 0.9 }), thing('crumbs', 'ug', 658, 108, { w: 18, depth: 126, late: 1.2 })], m: 'r push/bowl .0.8 reach/bowl .0.5 push/bowl .0.6 look/bowl ... .0.8 ~shrug/bowl .0.6 sweat' },
      2: { shake: 0.6, things: [BERTA, thing('puddle', 'ug', 668, 139, { w: 44, depth: 100 }), thing('zap', 'ug', 668, 104, { late: 1.6, lasts: 0.8, depth: 130 }), thing('smoulder', 'ug', 668, 100, { much: 0.4, late: 2 }), thing('dead', 'ug', 656, 0, { depth: 124, late: 1.6, lasts: 2 })], m: 'r cross ~shrug .1.2 ! shiver .0.6 look .1 sweat ~thumbs' }
    }
  },
  srv_overheat_warning_2b: {
    things: [BERTA, thing('dyson', 'ug', 606, 142, { depth: 142 }), thing('wind', 'ug', 606, 132, { w: 60, dir: 1 })], wichtig: '+red r yell sweat say:1.2 ~point anger .0.5 reach sweat .0.6 yell say:0.6 again', m: 'l look ! .0.8 sweat .0.8 cross .0.6 again',
    after: {
      0: { m: 'l ~point say:1.4 ~show say:1 nod .1 sweat', wichtig: '... .1.4 + ? wash/towel .1 nod say:0.8 idle/- l *28 @552,138 hide' },
      1: { things: [BERTA, thing('dyson', 'ug', 606, 142, { depth: 142, off: true, lasts: 2.4 }), thing('glow', 'ug', 654, 58, { w: 32, h: 62, col: '255,90,40', a: 0.34, depth: 126, late: 3 })], m: 'l *40 @622,136 push/cable .0.5 idle/- ~shrug say:0.6 *30 @642,132 r .1.4 yell .0.5 idle .0.2 yell .0.5 sweat again', wichtig: 'anger cross .1.4 + *30 @604,136 reach .0.6 carry/box l *36 @552,139 hide' },
      2: { shake: 0.8, things: [BERTA, thing('dyson', 'ug', 606, 142, { depth: 142, lasts: 1.8 })], m: 'l cross ~point say:0.8 note .1 ! shiver .0.6 sad', wichtig: 'yell anger say:0.8 *40 @606,136 reach .0.4 carry/box anger l *80 @552,139 hide' }
    }
  },
  srv_overheat_warning_2c: {
    view: { x: 486, z: 1.7 }, extras: { a: 'clerk1@og2:452,138> cheer/torch', b: 'clerk2@og2:436,141> cheer/stapler', c: 'lena@og2:470,141> yell', d: 'kowalski@og2:420,138> cheer/torch', g: 'neighbour@og2:404,141> cheer/stapler' }, elster: 'l yell sad say:1.4 cheer shiver .0.6 r yell say:0.8 again', m: 'l ! .0.6 shiver sweat .1 look .0.6 again', a: 'cheer/torch .0.4 idle/torch .0.3 yell/torch anger .0.5 again', b: 'push/stapler .0.2 cheer/stapler .0.4 push/stapler .0.2 cheer/stapler anger .0.6 again', c: 'yell .0.6 cheer .0.5 idle .0.3 again', d: 'cheer/torch .0.6 push/torch .0.3 again', g: 'yell/stapler .0.5 cheer/stapler .0.5 anger again',
    after: {
      0: { extras: { w: 'wichtig@og2:560,134< hidden' }, m: 'l cheer say:1 ~point say:1.2 sweat nod .1', elster: 'r ? .1.2 sad nod .1', a: '? .1.2 idle/torch nod .1.4 ~shrug/torch', b: '? .1 idle/stapler nod .1.6 shiver', c: 'idle ! .1 shiver .1 nod', d: '? .1.4 idle/torch shiver .1', g: 'idle/stapler ... .1.4 nod .0.8', w: '.1.8 back *30 @546,138 l ? .0.8 anger cross .1' },
      1: { view: { x: 420, z: 1.5 }, m: 'l *96 @400,130 *96 @350,122 hide', elster: 'l yell ~point .0.8 sad .0.8', a: 'l .0.6 cheer/torch yell/torch .0.6 again', b: 'l .0.6 cheer/stapler .0.5 push/stapler .0.2 again', c: 'l yell ~point .0.8 again', d: 'l .0.6 cheer/torch .0.6 push/torch .0.3 again', g: 'l cheer/stapler .0.6 yell/stapler .0.5 again' },
      2: { view: { x: 660, z: 1.7 }, m: 'r *70 @690,132 sit r type .0.8 shiver .0.4 type sweat .0.8 again', elster: 'r *66 @664,134 r look/paper .0.6 ~point/paper say:0.8 again', things: ['pile@og2:704,117,134'], a: 'sleep/- .2 l *30 @330,138 hide', b: 'cross/- .2.4 l *30 @330,141 hide', c: 'cross .2.6 l *30 @330,141 hide', d: 'idle/- .2.2 l *30 @330,139 hide', g: 'idle/- .2.8 l *30 @330,141 hide' }
    }
  },
  // ---------- the night shift ----------
  srv_night_shift_1: {
    things: [RED(660), 'warmcan@ug:664,78,124', thing('note', 'ug', 676, 74, { col: '#f2e27a', depth: 124 })], m: 'r look ? .0.8 =4 inspect .1 anger .0.6 =0 ... .0.8 again',
    after: {
      0: { things: [RED(660, { lasts: 1.8 }), thing('dead', 'ug', 656, 0, { depth: 124, late: 1.8 }), 'warmcan@ug:664,78,124-0.7', thing('note', 'ug', 676, 74, { col: '#f2e27a', depth: 124 })], m: 'r =6 reach .0.6 show/can .0.4 inspect/can .0.8 push/can .0.3 idle/- .0.4 r look ! .0.6 ? push .0.4 sweat' },
      1: { things: [RED(660, { lasts: 1.8 }), thing('loadbar', 'ug', 660, 88, { secs: 60, depth: 125, late: 1.8 })], m: 'r sleep .0.5 =6 reach .0.4 show/disk .0.5 push/disk .0.4 =0 idle/- look .1 zzz lean .1 look zzz .1 again' },
      2: { m: 'l phone/phone yell anger say:1.4 ~point .0.4 phone/phone yell say:0.8 idle/- cross anger .0.6' }
    }
  },
  srv_night_shift_2a: {
    things: [thing('dead', 'ug', 656, 0, { depth: 124 })], wichtig: 'r ? .0.6 ~point say:1.4 ! shiver .0.6 cross .0.6 again', m: 'l look .0.8 sweat .0.8 r look .0.6 again',
    after: {
      0: { things: [thing('dead', 'ug', 656, 0, { depth: 124, lasts: 2.6 }), GREEN(660, { late: 2.6 })], m: 'r =6 show/cassette .0.6 push/cassette .0.5 tinker/- .0.8 =0 l ~thumbs say:1.2 cross note', wichtig: 'cross sweat .2.6 ! nod .0.8 ~thumbs say:1' },
      1: { m: 'l show/can say:0.8 drink/can .0.6 ~show/can .0.6 ! sad', wichtig: '... .1.2 ? .0.6 yell anger say:1.2 ~point .0.5 ~kick .0.4' },
      2: { m: 'r =6 reach .0.4 show/paper .0.3 =0 l show/paper ~point/paper say:1 nod .1 sweat', wichtig: 'look/paper .1.4 +red yell anger say:1 ~kick .0.4 phone/phone yell say:1' }
    }
  },
  srv_night_shift_2b: {
    things: [GREEN(660)], nightshift: '^-58,5 *18 home loop r cheer zzz .0.8 drink/mug .0.6 ~show/mug say:1.2 ~shrug/mug .0.8 again', m: 'l look .0.8 anger .0.8 cross .0.8 again',
    after: {
      0: { view: { x: 600, z: 2 }, line: null, shots: ['og2:600,112,2+1-9'], extras: { me: 'mueller@og2:590,138>' }, m: 'hide', me: 'r kneel tinker/driver .1.2 l look .0.4 r tinker/driver .0.8 stand push/computermouse .0.4 tinker/computermouse .0.8 push/- .0.3 l note .0.6 *40 @560,138 hide', nightshift: 'drink/mug .1.4 zzz lean/mug .1' },
      1: { m: 'r phone/phone .0.4 @664,134 l ~point say:1.4 ~point .0.6 sad ~cross .0.8', nightshift: '*18 <26 l look .0.8 drink/mug .0.8 r ~shrug/mug zzz .1' },
      2: { m: 'l yell anger say:1.2 ~point .0.6 yell say:0.8 ~cross anger .0.6 cross', nightshift: 'drink/mug .1.2 ~shrug/mug say:0.8 ~thumbs/mug note l *22 @552,138 hide' }
    }
  },
  srv_night_shift_2c: {
    m: 'r look ! .1 anger .0.8 ~cross .0.6 ? .0.8 again',
    after: {
      0: { shots: ['og2:440,112,1.8+1.2'], extras: { n: 'nightshift@og2:426,136>', h: 'hrclerk@og2:500,136< hidden' }, m: 'stand l *80 @446,136 l yell anger say:1 ~point .0.4 yell say:0.8 anger .0.8 cross', n: 'look/mug .1.6 ! yell/mug say:0.8 ~point/mug anger .0.6 yell/mug say:0.6 sad', h: '.3.4 back *60 @464,138 l cheer ! .0.5 ~cross say:1 write/clipboard .1.2' },
      1: { m: 'r type .0.8 show/paper .0.4 push/paper .0.4 type/- .0.6 push .0.3 cross note .1.4' },
      2: { m: 'r ~shrug .0.6 push .0.4 idle drink/mug .1 l look .0.6 r lean note' }
    }
  },
  // ---------- the tape that does not come out ----------
  srv_legacy_tape_1: {
    things: [TAPEDRIVE()], m: 'r look ! .0.8 push .0.4 idle ? .0.6 push .0.4 sweat .0.8 again',
    after: {
      0: { shake: 0.8, things: [TAPEDRIVE({ torn: true, late: 1 }), TAPEDRIVE({ lasts: 1 }), thing('tapesalad', 'ug', 636, 141, { w: 54, late: 1.4, depth: 142 }), 'bin@ug:606,139'], m: 'r push yell .0.8 =-10 cheer/cassette ! .0.8 look/cassette shiver .0.6 =0 l *40 @620,136 push/cassette .0.5 push/- .0.4 sweat' },
      1: { things: [TAPEDRIVE()], m: 'r look .0.6 clap sleep .1.2 idle ~shrug l *26 @552,138 hide' },
      2: { things: [TAPEDRIVE({ lasts: 2.8 }), TAPEDRIVE({ empty: true, late: 2.8 })], m: 'r =4 tinker/driver .1.2 sweat tinker/driver .1 reach .0.5 cheer/cassette heart .0.8 =0 look/cassette nod note' },
      3: { things: [TAPEDRIVE({ lasts: 3.2 }), TAPEDRIVE({ empty: true, late: 3.2 })], m: 'r tinker/ties .1.2 look/ties .0.4 =4 push/ties .0.8 sweat =-2 reach/ties .0.6 cheer/cassette ! .0.8 ~thumbs/cassette =0' }
    }
  },
  srv_legacy_tape_2ab: {
    things: [TAPEDRIVE({ empty: true })], wichtig: 'r ~point say:1.2 look .0.6 ~show say:0.8 sweat .0.6 again', m: 'l look/cassette .0.8 show/cassette .0.8 nod/cassette .0.8 again',
    after: {
      0: { things: [TAPEDRIVE({ empty: true, lasts: 1 }), TAPEDRIVE({ late: 1 })], m: 'r =4 push/cassette .0.6 push/- .0.4 =0 l lean .1 note cross .0.8 ~thumbs', wichtig: 'cross sweat look .1.8 ! cheer heart say:1 clap .0.8 ~thumbs' },
      1: { m: 'l ~show/cassette say:0.6 show/coins say:0.6 .0.8 idle/- sad .0.8', wichtig: '? .1 clap note .0.6 ~cross say:1 ~point .0.6 cross' }
    }
  },
  srv_legacy_tape_2c: {
    shake: 0.5, things: [TAPEDRIVE({ torn: true }), 'bin@ug:602,141,142'], wichtig: '^-64,5 *80 home loop yell shiver say:1.2 ~point .0.5 r ! cheer .0.5 yell .0.6 again', m: 'l ! .0.6 sweat .0.8 r look .0.5 l shiver .0.6 again',
    after: {
      0: { m: 'l ~shrug say:1 ~point say:0.8 nod sweat .1', wichtig: '... .1 +red yell anger say:0.8 ~kick .0.5 kick .0.4 idle cross anger' },
      1: { m: 'l yell sad say:0.8 huddle sleep sad shiver .1.2 yell sad .0.6 sleep sad .1', wichtig: '! .0.8 ? shiver .0.6 =8 inspect .0.5 reach sweat .0.8 ~shrug say:1 reach .0.8' },
      2: { shake: 1.2, things: [TAPEDRIVE({ torn: true }), 'bin@ug:602,141,142', thing('tapesalad', 'ug', 600, 140, { w: 26, late: 1.4, depth: 143 })], m: 'l sad *36 @614,138 reach .0.5 show/cassette sad .0.8 shiver/cassette sad .1', wichtig: '=-4 ... .1.6 ! shiver .0.6 +red yell anger say:1.4 cheer yell .0.6 ~kick .0.4 again' }
    }
  },
  // ---------- Egon's box under the floor ----------
  srv_egon_stash_1: {
    things: [HOLE, 'crate@ug:668,140,140', 'bottles@ug:670,134,139'], m: 'r =2 inspect .0.8 ! reach .0.5 idle =0 look .0.5 ? scratch .0.8 again',
    after: {
      0: { things: [HOLE, 'crate@ug:668,140,140'], m: 'r =4 kneel reach .0.4 drink/bottle .1 ! shiver/bottle .0.6 yell .0.4 drink/bottle .0.6 heart idle/- stand =0 =4 .0.4 =-4 .0.4 =0 note .0.6 again' },
      1: { line: { floor: 'og5', x: 730, y: 130, w: 130 }, people: { wichtig: 'og5:748,126< sit' }, extras: { e: 'egon@og5:676,134>' }, things: [HOLE], m: 'r =4 crouch reach .0.5 stand carry/box l *40 @560,138 hide', wichtig: 'look/paper .0.8 ! yell anger say:1 ~point .0.5 again', e: 'look .1.6 sad sleep .0.8 l anger cross .1.2 r sad .1' },
      2: { things: [HOLE, 'crate@ug:668,140,140-4.4', 'bottles@ug:670,134,139-4.4'], m: 'r =4 crouch phoneup/phone .0.6 phoneup/phone .0.6 look/phone ! .0.8 idle/- push .0.6 stand =0 l look .0.4 note ~thumbs' }
    }
  },
  srv_egon_stash_2b: {
    things: [HOLE, thing('note', 'ug', 678, 136, { col: '#f4f4ef', depth: 139 })], m: 'r =2 inspect ? .0.8 show/paper .0.8 ! .0.5 sweat idle/- .0.8 again',
    after: {
      0: { view: { x: 600, z: 1.5 }, people: { egon: 'ug:506,138>' }, things: [HOLE, thing('bucket', 'ug', 520, 141, { depth: 142, lasts: 4.4 })], m: 'r write/paper note .1.2 =4 crouch push/paper .0.5 stand =0 idle/- note .1 ! look', egon: 'look/paper .2.6 yell anger .0.6 kick .0.5 idle/- yell say:0.8 anger' },
      1: { things: [HOLE], m: 'r write/paper .1.4 =4 crouch push/paper .0.5 push/- .0.5 stand =0 l look .0.6 cross ... .1 r anger' },
      2: { things: [HOLE, 'candy@ug:676,137,139+4'], m: 'r show/money sad .0.6 =4 crouch push/money .0.5 idle/- .1 look .1 ! reach .0.4 show/candy heart .0.8' }
    }
  },
  srv_egon_stash_2c: {
    view: { x: 486, z: 1.7 }, egon: '@436,138 l loop sweep/broom note .1.6 lean/broom .0.6 sweep/broom .1 again', m: 'r push/key .0.5 idle push .0.4 ! .0.4 inspect ? .0.8 anger .0.6 again',
    after: {
      0: { shake: 1.2, m: '=-10 .0.3 =4 kick .0.5 idle ! .0.6 sweat look .0.6 l ... sad', egon: 'r ! .1.4 clap note .0.8 ~point say:1 look/phone note' },
      1: { view: { x: 660, z: 1.5 }, things: [thing('grate', 'og2', 712, 58, { depth: 3 }), thing('dust', 'og2', 716, 96, { late: 4.4, lasts: 2 })], extras: { me: 'mueller@og2:704,116> hidden crawl' }, m: 'l look .0.4 r tinker/driver .0.8 idle/- hide', me: '.4.2 back +soot ground ! .0.8 wash sweat .0.8 cheer .0.8', egon: 'r ? .1.6 scratch .0.8 ~thumbs note .1' },
      2: { things: ['laptop@og2:500,141,142+3'], m: 'l *30 @470,136 l clap sad say:1 ground type .1.4 sad look .0.8 again', egon: 'r ... .1 lean note .1 ~shrug say:1 look .0.8 *12 @450,138 lean .1 again' }
    }
  },
  // ---------- KevinCoin ----------
  srv_crypto_miner_1: {
    shake: 0.1, things: [...HOT, RED(660, { hz: 5 })], m: 'r look ! .0.8 type/laptop .0.8 ? look/laptop .0.8 anger idle/- again',
    after: {
      0: { things: [{ ...HOT[0], lasts: 1.6 }, RED(660, { hz: 5, lasts: 1.6 }), GREEN(660, { late: 1.6 })], m: 'r type/laptop .0.8 push/laptop .0.4 l idle/- cross anger .0.8 ~cross say:1 cross' },
      1: { things: [...HOT, RED(660, { hz: 5 })], m: 'r type/laptop .1 l look/laptop .0.5 r type/laptop .0.6 cheer/laptop money .0.8 nod/laptop note .0.6 sweat' },
      2: { shake: 0, things: [{ ...HOT[0], lasts: 3 }, { ...HOT[1], lasts: 4 }, RED(660, { hz: 5, lasts: 3 }), thing('dead', 'ug', 536, 0, { n: 6, depth: 124, late: 3 })], m: 'r ~shrug l lean .0.8 note .0.8 ! .0.4 r shiver sweat .0.6 look .0.4 l shiver sad' }
    }
  },
  srv_crypto_miner_2a: {
    kevin: 'r sad show/toycar say:1.2 cheer/toycar .0.5 sad shiver/toycar .0.6 again', m: 'l look ? .0.8 ... .0.8 scratch .0.8 again',
    after: {
      0: { m: 'l sleep .0.6 ~thumbs say:1 ~cross .0.6 nod sad', kevin: 'sad .1 ! cheer/toycar heart .0.8 =4 .0.2 =-4 .0.2 =0 cheer/toycar heart' },
      1: { m: 'l ~cross say:1.2 cross .1.4 sad .0.6', kevin: 'sad .1.4 look/toycar sad .0.8 l *14 @560,138 hide' },
      2: { things: ['lambo@og2:699,117,134+3.6'], m: 'l show/money say:0.8 push/money .0.4 reach/toycar .0.4 show/toycar .0.6 r push/toycar .0.6 idle/- push .0.3 note', kevin: 'sad ? .1.2 reach/money .0.4 cheer/money heart .0.8 ~thumbs/money' }
    }
  },
  srv_crypto_miner_2b: {
    m: 'r look ! .0.8 shiver sweat .0.8 l look .0.5 r again',
    after: {
      0: { extras: { a: 'auditor@og2:560,136> hidden', b: 'cfo@og2:560,139> hidden' }, m: 'l .2.4 ~show say:1.2 ~point say:1 cheer .0.4 ~show say:0.8 sweat note', a: '.0.8 back *54 @660,134 r look/clipboard ? .1.4 scratch/clipboard .0.6 nod/clipboard .0.6 l *40 @560,138 hide', b: '.1.2 back *54 @642,136 r ? .1.4 nod .1 ~shrug l *40 @560,139 hide' },
      1: { m: 'r type sweat .0.6 push .0.2 type .0.6 push .0.2 type .0.6 push .0.4 look .0.4 sleep heart lean' },
      2: { m: 'r type .1 l look .0.5 r type .0.5 push .0.3 lean ~point:1 sad ~shrug .0.8' }
    }
  },
  srv_crypto_miner_2c: {
    things: [thing('slowmouse', 'og2', 712, 94, { depth: 136 })], m: 'r look zzz .1 lean .1 ... look .0.8 again',
    after: {
      0: { things: [], m: 'r sleep .0.5 type .1.4 push .0.3 type .0.8 nod ~thumbs' },
      1: { extras: { w: 'wichtig@og2:560,138> hidden' }, m: 'r call say:0.8 ~show/ram .0.8 idle l ~show/ram say:0.8 cross note', w: '.1.2 back *44 @662,134 r ? .1.2 nod .0.6 phone/phone say:1.2' },
      2: { things: [thing('slowmouse', 'og2', 712, 94, { depth: 136 })], extras: { w: 'wichtig@og2:560,138> hidden' }, m: 'r lean drink/mug .1 zzz lean/mug .1 heart drink/mug .1 again', w: '.2 back *34 @650,134 r look nod heart .1.4 ~thumbs l *34 @560,138 hide' }
    }
  },
  srv_intern_access: {
    wichtig: 'r yell say:1.2 ~point anger .0.5 push .0.2 idle .0.2 push .0.2 idle sweat .0.6 again', m: 'l look .0.6 r look .0.6 scratch .0.8 again',
    after: {
      0: { m: 'r =6 type .0.8 push .0.3 cross note .1.4 ~thumbs', wichtig: 'look .1.4 ! .0.6 ? scratch .0.8 ~thumbs say:0.8' },
      1: { m: 'r =6 tinker/usb .0.8 type .1.2 look .0.6 type .1.2 again', wichtig: 'cross anger .0.4 push .0.15 idle .0.15 push .0.15 idle .0.15 push .0.15 idle .0.4 look/phone .0.6 again' },
      2: { shake: 0.6, m: 'r =6 type .0.8 push .0.3 ! .0.6 shiver sweat .0.8 sad', wichtig: 'look .1.4 +red yell anger say:1.4 ~kick .0.4 cheer yell .0.6 anger again' },
      3: { m: 'r =6 type .0.8 push .0.3 ... scratch .0.8 ~shrug', wichtig: 'look .1.2 ~cross anger .0.5 ~point say:1.2 cross' }
    }
  },
  // ---------- spaghetti ----------
  srv_cable_spaghetti_1: {
    things: [SPAGHETTI()], m: 'r look .0.6 ? =4 inspect .0.8 reach .0.4 tinker .0.6 =0 scratch .0.8 again',
    after: {
      0: { things: [SPAGHETTI({ lasts: 2.6 }), SPAGHETTI({ tied: true, late: 2.6 })], m: 'r =4 tinker/ties .0.8 push/ties .0.3 tinker/ties .0.8 push/ties .0.3 tinker/ties .0.6 =0 idle/- ~shrug .0.6 ... ~thumbs' },
      1: { shake: 0.5, things: [SPAGHETTI({ lasts: 1.2 }), SPAGHETTI({ pulled: true, late: 1.2 }), thing('dead', 'ug', 686, 0, { depth: 124, late: 1.4 })], m: 'r =6 push .0.6 =-6 cheer/cable ! .0.6 look/cable shiver sweat .0.8 idle/- sad' },
      2: { things: [SPAGHETTI({ lasts: 3.6 }), SPAGHETTI({ neat: true, late: 3.6 })], m: 'r +headphones note =4 tinker/cable .0.8 reach/cable .0.4 tinker/cable .0.8 reach/cable .0.4 tinker/cable .0.8 =0 idle/- heart cross .1 note' }
    }
  },
  srv_cable_spaghetti_2ab: {
    things: [SPAGHETTI({ neat: true }), thing('sparkle', 'ug', 654, 66, { w: 30, h: 46, depth: 126 })], joerg: 'r sad clap heart .0.8 wash/towel sad .0.6 idle/- cheer ~cross say:1.2 again', m: 'r look .0.6 l cross note .1 again',
    after: {
      0: { things: [SPAGHETTI({ neat: true })], m: 'l ~point say:1 show/cable .0.6 ... idle/- sad .1', joerg: '! .0.8 ~cross anger say:1.2 =8 cross anger .1.2' },
      1: { things: [SPAGHETTI({ neat: true }), thing('tape', 'ug', SHRINE.x, SHRINE.y, { w: SHRINE.w, depth: 139, late: 1.6 })], m: 'l idle .0.2 scratch .0.4 idle say:0.6 cross heart .0.8 r look heart .0.6 nod note', joerg: 'look .0.8 heart nod say:0.6 clap .0.8 sleep heart .0.6 again' },
      2: { things: [SPAGHETTI({ neat: true }), thing('sign', 'ug', ART_SIGN.x, ART_SIGN.y, { text: ['MODERN ART', 'MODERN ART'], col: '#22262e', depth: 127, late: 0.8 })], extras: { a: 'lena@ug:588,138> hidden', b: 'clerk1@ug:572,140> hidden' }, m: 'r =6 reach/paper .0.8 idle/- =0 l ~show .0.6 cross note .1', joerg: 'heart .1 clap .0.8 nod .1 again', a: '.1.6 back phoneup/phone .0.8 look/phone heart .0.6 again', b: '.2.2 back phoneup/phone .1 cheer .0.5 again' }
    }
  },
  srv_cable_spaghetti_2c: {
    things: [SPAGHETTI({ pulled: true })], m: 'r push/cable .0.2 reach/cable .0.2 push/cable .0.2 sweat reach/cable .0.2 push/cable .0.4 idle/- ! .0.6 shiver .0.6 again', line: { floor: 'og5', x: 748, y: 130, w: 100 }, people: { wichtig: 'og5:748,126< sit call' }, wichtig: 'call ? .1 ~cross say:1 push .0.3 idle .0.4 call anger .0.8 again',
    after: {
      0: { view: { x: 100, z: 1.6 }, line: null, shots: ['og3:100,110,1.6+0.4-9'], things: [thing('ringing', 'og3', 168, 96, { depth: 140 }), thing('ficus', 'og3', 168, 136)], extras: { me: 'mueller@og3:20,140> *80', a: 'lena@og3:184,138<' }, m: 'hide', me: 'carry/phone @84,140 push/phone .0.3 reach/phone .0.3 l @46,140 push/phone sweat .0.4 reach/phone .0.3 r @140,140 tinker/phone sweat .1', a: 'look ? .0.8 ~point say:0.8 again', wichtig: 'idle' },
      1: { m: 'r idle/- type/laptop .1.2 push/laptop .0.4 idle/- lean note .1 cross', wichtig: 'call ? .0.6 ~cross say:0.8 look/pizza ! .0.8 call yell anger say:0.8 again' },
      2: { m: 'r l ~show say:1.2 ~shrug say:0.8 nod sweat *34 @552,138 hide', wichtig: 'call .0.6 ? ~cross say:0.8 look .0.4 scratch .0.8 again' }
    }
  },
  // ---------- the film of the dance, and the shop at nothing ----------
  srv_disco_led_2b: {
    m: 'r look ! .0.8 +red shiver sad .0.6 sleep .0.8 again',
    after: {
      0: { line: { ...DESKS.clerk1, w: 100 }, extras: { c: 'clerk1@og3:30,132> sit owns' }, m: 'r type .0.8 push .0.4 + cross note .1.4', c: 'phoneup/phone note .1 ? push/phone .0.3 look/phone anger .0.6 shiver/phone .0.5 zzz .0.6 look/phone .0.6 again' },
      1: { extras: { a: 'kevin@og2:640,134>', b: 'lena@og2:622,137>' }, m: 'stand r type .0.8 + l dance note .1.6 ~thumbs .0.6 dance note .1', a: 'look .1 clap note .0.6 dance note .0.8 again', b: 'phoneup/phone .1 cheer note .0.6 clap .0.6 again' },
      2: { extras: { a: 'kevin@og2:640,134> hidden', b: 'gossip1@og2:622,137> hidden' }, m: 'r + type .0.6 push .0.4 type .0.4 push .0.4 cross note .0.8 l ! sweat', a: '.1.6 back look ? .0.8 l ~point say:0.6 r again', b: '.1.9 back chat/phone .0.8 ~point/phone say:0.6 again' }
    }
  },
  srv_disco_led_2c: {
    things: [thing('banknotes', 'og2', 720, 92, { w: 30, depth: 136 })], m: 'call ! .0.6 look .0.6 shiver sweat say:0.6 again',
    after: {
      0: { things: [], m: 'idle r type .1.2 push .0.4 cheer money .0.6 call ~shrug:1 push idle note' },
      1: { things: [thing('zap', 'og2', 736, 120, { late: 0.8, lasts: 0.8, depth: 136 })], m: 'idle stand =4 push/cable .0.6 show/cable .0.6 idle/- l ~shrug say:0.8 sweat' },
      2: { things: [thing('loadbar', 'og2', 713, 96, { secs: 90, depth: 136 })], m: 'idle r push/cassette .0.5 idle/- look sweat .1 l look .0.4 r shiver sweat .0.8 again' }
    }
  },
  srv_ac_failure_2a: {
    dpo: 'r sweat write/clipboard .0.8 ~point/clipboard say:1 sleep/clipboard sad .0.8 again', m: 'l look .0.8 sweat wash/towel .0.6 idle/- again', things: [thing('glow', 'ug', 527, 18, { w: 230, h: 172, col: '255,110,40', a: 0.14, depth: 900 })],
    after: {
      0: { m: 'l show/ice say:0.8 push/ice .0.4 idle/- .0.8 heart ~thumbs', dpo: 'r ? .1 idle/- reach/ice heart .0.4 drink/ice .0.8 sleep/ice heart .1 ~cross/ice say:0.6' },
      1: { m: 'l ~point say:1.4 ~show say:1 cross sweat .0.8 note', dpo: 'r ? .1.4 scratch/clipboard .0.8 nod/clipboard .0.8 sleep/clipboard l *18 @420,134 hide' },
      2: { m: 'l +red yell anger say:1.2 ~point .0.4 cheer yell say:0.8 ~kick .0.4', dpo: '! shiver/clipboard .0.6 anger write/clipboard .1.2 ~cross/clipboard .0.4 l *30 @420,134 hide' }
    }
  },
  srv_ac_failure_2c: {
    things: [thing('puddle', 'ug', 752, 139, { w: 90, grows: 14, depth: 100 }), thing('puddle', 'ug', 694, 141, { w: 60, grows: 18, depth: 100 }), thing('pic', 'ug', 766, 139, { p: 'iceblock', depth: 139 }), FUSES], m: 'r look ! .0.8 shiver sweat .0.6 l look .0.6 ~point .0.5 again',
    after: {
      0: { things: [thing('puddle', 'ug', 752, 139, { w: 90, depth: 100, lasts: 5 }), thing('gutter', 'ug', 700, 136, { depth: 137, late: 1.6 }), thing('ficus', 'ug', 688, 142, { depth: 142 }), FUSES], m: 'l =-6 wash/tape .0.8 push/tape .0.4 wash/tape .0.8 push/tape .0.4 =0 idle/- cross heart .0.8 ~thumbs' },
      1: { m: 'l yell say:0.8 ~point .1 cross note .1.4 ~point .0.6 lean' },
      2: { things: [thing('puddle', 'ug', 752, 139, { w: 90, depth: 100 }), FUSES, 'wetsign@ug:726,143,143+0.7', thing('zap', 'ug', 800, 126, { depth: 141, late: 4, lasts: 1.4 })], m: 'l push .0.7 idle cross nod .0.6 ~thumbs .0.4 *28 @620,138 hide' }
    }
  },
  // ---------- the founder's hatch ----------
  srv_legacy_1: {
    things: [HATCH()], m: 'r look ? .0.8 =6 inspect .1.2 wash .0.5 =0 scratch .0.8 again',
    after: {
      0: { shake: 0.2, things: [HATCH(), thing('dust', 'ug', 668, 108, { late: 0.8, lasts: 3 })], m: 'r =8 push .0.3 reach .0.3 push .0.3 reach .0.3 push .0.3 ! yell .0.3 sleep .0.3 yell .0.3 sweat =0' },
      1: { shake: 0.5, things: [HATCH({ lasts: 1.2 }), HATCH({ open: true, late: 1.2 }), thing('dust', 'ug', 668, 108, { late: 1.2, lasts: 2 })], m: 'r =6 push/crowbar .0.5 tinker/crowbar .0.7 =2 idle/- l shiver look .0.5 r inspect ! .0.8 ...' }
    }
  },
  srv_legacy_2: {
    things: [HATCH({ open: true, safe: true })], m: 'r =6 kneel tinker .0.8 look .0.6 ? scratch .0.8 tinker .0.6 again',
    after: {
      0: { things: [HATCH({ open: true, safe: true, lasts: 1.8 }), HATCH({ open: true, safe: 'open', late: 1.8 }), thing('sparkle', 'ug', 660, 86, { w: 24, h: 24, late: 1.8, depth: 127 })], m: 'r =6 kneel tinker .0.8 tinker .0.6 ! .0.4 reach .0.5 stand =0 cheer/book heart .0.8 look/book .1' },
      1: { shake: 0.3, things: [HATCH({ open: true, safe: true })], m: 'r =6 kneel tinker .1 ? .0.6 stand anger kick .0.5 idle ! =-4 yell .0.3 reach sad .0.4 =0 sad' }
    }
  },
  srv_ghost_1: {
    things: [PHOENIX()], m: 'r look ? .0.8 inspect .1 =6 ... .0.8 =0 again',
    after: {
      0: { things: [PHOENIX({ lasts: 1.6 }), PHOENIX({ clean: true, late: 1.6 }), thing('dust', 'ug', 786, 128, { late: 0.6, lasts: 2 })], m: 'r =14 wash/towel .1.4 inspect/- ! .1 nod heart .0.8 =6 ~thumbs' },
      1: { things: [PHOENIX()], m: 'r look .0.6 ~shrug l *26 @600,138 hide' }
    }
  },
  srv_ghost_2: {
    things: [PHOENIX({ clean: true, shakes: true })], m: 'r look ! .0.6 =6 inspect .1 ? reach .0.4 =0 sweat .0.6 again',
    after: {
      0: { shake: 0.7, things: [PHOENIX({ clean: true, shakes: true, lasts: 0.8 }), PHOENIX({ clean: true, late: 0.8 })], m: 'r =12 cheer .0.3 push .0.6 idle .0.4 heart =6 cross note .1' },
      1: { things: [PHOENIX({ clean: true }), 'monitor@ug:778,116,139+0.8'], m: 'r =8 reach/cable .0.6 type/- .1.4 look ? .0.6 ! .0.8 look/- ... scratch .1 ~shrug' }
    }
  },
  srv_alarm_stuck_2: {
    things: [thing('dent', 'ug', 500, 84, { depth: 3 }), thing('snippets', 'ug', 490, 138, { w: 26, n: 18, inks: ['#c9cfd6', '#8a929c', '#d94141'] })], egon: 'l reach .0.8 inspect .0.8 ~cross .0.4 r look .0.8 ~point say:1 again', m: 'l look .0.8 sweat .0.8 scratch .0.8 again',
    after: {
      0: { things: [thing('dent', 'ug', 500, 84, { depth: 3, lasts: 2.6 }), thing('dent', 'ug', 500, 84, { taped: true, depth: 3, late: 2.6 })], m: 'l show/tape say:0.8 push/tape .0.4 idle/- .1.4 ~thumbs note', egon: 'r ! .0.8 reach/tape heart .0.4 l wash/tape .1 r ~shrug/tape say:0.8 note' },
      1: { m: 'l show say:0.8 ~show say:0.8 cheer .0.4 sweat sad', egon: 'r ? .1.2 ~point say:0.6 ... write/clipboard .1.4 l *30 @420,134 hide' },
      2: { m: 'l ~shrug say:1 reach shiver .0.8 nod sweat .0.6 sad', egon: 'r look .1.4 nod .0.6 ~thumbs say:0.6 ~point say:0.6 show/paper .0.4 ~point/paper say:0.5 reach/paper .0.4' }
    }
  },
  // ---------- fifty disks ----------
  srv_hdd_destroy_1: {
    things: [thing('drives', 'ug', 662, 141, { boxed: true, depth: 141 }), 'crank@ug:690,141,141'], m: 'r look .0.6 inspect .0.8 sleep .0.5 l scratch .0.8 again',
    after: {
      0: { things: [thing('drives', 'ug', 662, 141, { boxed: true, depth: 141 }), 'crank@ug:652,142,142'], m: 'r knees tinker .0.8 reach .0.3 tinker .0.8 reach .0.3 sweat tinker .0.8 sleep anger .0.4 again' },
      1: { shake: 0.8, things: [thing('drives', 'ug', 656, 142, { smashed: true, depth: 141 }), thing('shards', 'ug', 668, 132, { floorY: 140, late: 0.6, lasts: 2.4, depth: 143 })], m: 'r cheer/hammer .0.3 push/hammer .0.3 cheer/hammer .0.3 push/hammer .0.3 cheer/hammer .0.3 push/hammer .0.3 heart .0.4 cheer/hammer .0.3 push/hammer .0.3 lean/hammer note .1' },
      2: { view: { x: 560, z: 1.8 }, line: null, shots: ['eg:860,112,1.9+0.4-9'], extras: { me: 'mueller@eg:832,146>' }, m: 'hide', things: ['bintall@eg:862,150,150', thing('drives', 'eg', 866, 150, { n: 3, depth: 152, late: 2.4 })], me: 'carry/box *30 @850,147 r push/box .0.7 idle/- wash .0.6 ~thumbs l look .0.5 *44 @780,146 hide' }
    }
  },
  srv_hdd_destroy_2a: {
    wichtig: 'r ~thumbs say:1.2 reach .0.2 push .0.2 idle heart .0.6 ~show say:0.8 again', m: 'l nod .0.8 ! sad shiver .0.8 reach sad .0.6 again',
    after: {
      0: { m: 'l shiver .0.4 ~thumbs sad .0.6 nod .0.6 ~thumbs .0.6 r reach sad .1', wichtig: 'nod heart say:1 ~thumbs .0.4 l *34 @560,138 hide' },
      1: { m: 'l show sad say:1 reach sad .1.4 sleep', wichtig: 'sleep .0.6 ~cross say:1 anger .0.4 l *36 @560,138 hide' },
      2: { m: 'l ~show say:1.2 .0.8 heart r lean wash .1 sleep wash .1 again', wichtig: '... .1 nod .0.6 ~thumbs say:0.6 l *30 @560,138 hide' }
    }
  },
  srv_hdd_destroy_2b: {
    things: [thing('drives', 'ug', 672, 142, { smashed: true, depth: 141 })], line: { floor: 'ug', x: 680, y: 140, w: 110 }, egon: 'r phone/phone ! .0.6 ~cross/phone say:1.2 inspect/phone anger .0.6 phone/phone yell say:0.8 again', m: 'call look .1 sweat .1 again',
    after: {
      0: { m: 'call say:1 ~show .0.6 nod .0.6 push idle heart', egon: 'phone/phone .1.2 ~shrug/phone say:0.8 idle/- sleep .0.4 sweep/broom .1.4' },
      1: { dark: 0.62, m: 'call yell anger say:0.8 push .0.3 idle .0.8 ! look .0.6 shiver .1 sad', egon: 'phone/phone ... .1 push/phone .0.3 idle/- .0.4 *34 @700,134 push .0.4 cross note' },
      2: { m: 'call say:0.8 ~show .0.6 ~shrug .0.6 push idle ...', egon: 'phone/phone ? .0.8 yell anger say:0.6 idle/- ~kick .0.4 sweep/broom .1.4 sleep/broom .0.6 sweep/broom .1' }
    }
  },
  srv_hdd_destroy_2c: {
    m: 'r look ! .0.8 shiver sweat .0.8 sleep sad .0.6 again', line: { floor: 'eg', x: 850, y: 140, w: 120 }, things: [thing('drives', 'eg', 846, 152, { n: 6, depth: 151 }), 'bintall@eg:820,150,150', thing('raccoon', 'eg', 880, 148, { walks: true, depth: 149 })],
    after: {
      0: { m: 'r ~show/paper say:0.8 type .0.8 ~thumbs .0.4 look ! .0.8 ... sad sweat' },
      1: { line: { floor: 'og2', x: 590, y: 130, w: 110 }, things: [], people: { kevin: 'og2:600,132<' }, extras: { d: 'dpo@og2:574,136>' }, m: 'r type .0.8 push .0.4 lean ~shrug sad .1', kevin: 'l shiver sad .0.8 ? .0.6 shiver sad .1 again', d: 'yell anger say:1 ~point/clipboard .0.6 again' },
      2: { view: { x: 846, z: 1.9 }, line: null, shots: ['eg:846,118,1.9+0.4-9'], things: [thing('drives', 'eg', 846, 152, { n: 6, depth: 151, lasts: 5 }), 'bintall@eg:820,150,150'], extras: { me: 'mueller@eg:780,148> *90' }, m: 'hide', me: '@838,150 r crawl reach .0.5 push/disk .0.3 =10 reach .0.5 push/disk .0.3 =20 sweat reach .0.5 push/disk .0.3 sad look .0.5 reach' }
    }
  }
});
