import { alarmAt, thing } from './acts-kit.js';
import { CORSA, LOWDESK, pic, SUV, ZOOM } from './errand-things.js';
import { worded } from './words.js';
import { DESKS } from '../sim/state.js';
import { MELT } from '../art/rack-left.js';
import { PHONE_AT } from '../art/furniture.js';
import { EGON_CABLE } from '../art/third-left.js';

// The fifty short chats of the sidequests, played: Müller at his desk with the
// phone, whoever writes in the corner of the picture, and what an answer sets
// off wherever it happens. Each from its German text as it stands since 8.2
// (src/staging/acts.js says how a line is read, words.js the short hand). The
// stories told on the phone from beginning to end are in acts-chats.js.

// ---------- where they write ----------
const BOSS = { floor: 'og5', x: 748, y: 126, w: 90 }, MARKETING = { floor: 'og1', x: 150, y: 132, w: 90 }, SALES = { floor: 'og1', x: 806, y: 132, w: 90 }, ACCOUNTS = { floor: 'og1', x: 664, y: 132, w: 90 };
/** A desk that is nobody's of the house: whoever rings from elsewhere. */
const ELSEWHERE = { floor: 'og3', x: 638, y: 132, people: 1 }, STREET = { floor: 'eg', x: 860, y: 150, w: 100 };
const BASEMENT = { floor: 'ug', x: 640, y: 132, w: 110 };
const KEVIN = 'og2:600,130> sit';

// ---------- what Müller does with it ----------
const READS = 'r look/phone ? .0.8 chat/phone ... .0.6 look/phone .0.8 again', FROWNS = 'r look/phone ? .0.8 scratch/phone .0.6 look/phone .0.6 again';
/** Sent, and away with it. */
const SENT = 'r chat/phone push/phone .0.4 idle/-';
/** Out of his door, to come up somewhere else a cut later. */
const LEAVES = 'push/phone .0.2 stand idle/- *46 @560,138 hide';

// ---------- what stands there ----------
const MUELLER_PHONE = (d => ({ x: d.x + PHONE_AT[0], y: d.y + PHONE_AT[1] }))(DESKS.find(o => o.owner === 'mueller'));
/** The tables of the hall, within sight of the reception. */
const HALL = 'eg:476,112,1.95';
const GPU = 'gpu@og2:704,117,137';
const SCREEN = (s, o = {}) => thing('slide', 'og1', 560, 82, { s, depth: 1, ...o });
const PRINTER = (o = {}) => thing('printer', 'og3', 650, 134, { led: '#e0453a', depth: 136, ...o });
const HOT = (o = {}) => thing('fanrack', 'ug', 656, 121, { depth: 125, hot: true, ...o });
const SMOKES = (much, o = {}) => thing('steam', 'ug', 662, 112, { much, col: '196,200,208', depth: 700, ...o });
const LINE3 = (o = {}) => thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230', ...o });
const PARCELVAN = (o = {}) => thing('van', 'eg', 534, 154, { parcels: true, col: '#f4f4ef', stripe: '#3b6fb0', ink: '#2c4a7a', depth: 154, ...o });
const BLACKVAN = (o = {}) => thing('van', 'eg', 566, 160, { col: '#1d2028', stripe: '#1d2028', label: '', dir: -1, depth: 160, ...o });
const BINS = ['bintall@eg:884,146,147', 'bintall@eg:898,146,146'];

export const ACTS_PHONE = worded({
  // ---------- strangers, and offers one had better read twice ----------
  sq_telegram: {
    m: 'r chat/phone .0.8 l look .0.4 r look/phone sweat .0.6 again',
    nodes: { yes: { m: 'r look/phone ! .0.6 l look .0.3 r chat/phone ... .0.7 again' }, haggle: { m: 'r chat/phone money .0.6 look/phone .0.8 scratch/phone .0.4 again' } },
    after: {
      done_hack: { things: [ZOOM('clock')], m: 'r push/phone .0.3 idle/- type .0.8 push .0.3 sleep heart .2.4 look ? .0.8 sleep zzz' },
      chicken: { m: 'r look/phone .0.6 inspect/phone .1.2 look/phone ... .0.6 idle/- reach .0.6 look .0.6 reach .0.6 chat/phone .0.6 idle/- type' },
      deal_pw: { things: [ZOOM('keys')], m: 'r look/phone ! .0.5 idle/- l look .0.3 r type .1 push .0.4 cheer/key heart .0.8 sleep/- note' },
      kicked: { m: 'r look/phone ? .0.8 idle/- type .0.8 look ... .0.8 l look .0.4 r look ? .0.6 type' }
    }
  },
  sq_spam: {
    m: 'r look/phone ! .0.6 cheer/phone .0.5 look/phone ? .0.6 again',
    nodes: { virus_start: { m: 'r look/phone .0.4 shiver/phone sweat .0.5 push/phone .0.2 shiver/phone .0.4 again' } },
    after: {
      clean: { people: { kevin: KEVIN }, m: 'r push/phone .0.3 cross/- heart .1.6 l look ! .0.5 bent push .0.6 sit show/phone .0.6 again', kevin: 'type .1.2 look/phone ! .0.5 cheer/phone heart .1.4 look/phone ? .0.8 shiver/phone sweat' },
      virus_fail: { things: [pic('folders', 'og2', 698, 117, { depth: 137, late: 1.8 })], m: 'r push/phone .0.15 push/phone .0.15 push/phone .0.4 look/phone ! .0.5 push/- .0.4 reach/folder .0.4 push/- .0.4 reach/folder .0.4 push/- .0.4 sleep sweat' },
      virus_doom: { things: [thing('tune', 'og2', 706, 92, { depth: 700 }), thing('disco', 'og2', 692, 78, { w: 60 })], shake: 0.2, people: { wichtig: 'og2:600,134>' }, m: 'r shiver/phone ! .0.4 push/phone .0.2 shiver/phone .0.3 idle/- sweat .0.4 l look sweat .0.6 r shiver .0.5 again', wichtig: '^-60,0 *22 @640,134 look ? .0.8 cross anger .1.4 again' },
      spam_colour: { m: 'r chat/phone .0.8 look/phone .0.8 chat/phone .0.6 look/phone ? .0.8 nod/phone note .0.6 chat/phone .0.6 idle/- sleep .0.6 look/phone' }
    }
  },
  sq_darknet: {
    dark: { og2: [0, 99] }, things: [thing('glow', 'og2', 700, 84, { w: 44, h: 40, col: '90,255,140', a: 0.16, steady: true, depth: 700 })], m: 'r chat/phone .0.6 l look sweat .0.4 r look/phone .0.8 again',
    after: {
      good: { dark: { og2: [0, 0.8] }, things: [pic('milk', 'og2', 698, 117, { depth: 137, late: 6.4 })], people: { kevin: KEVIN }, m: 'r push/phone .0.5 idle/- write/pen .1.6 look/paper ! .0.8 l look sweat .0.4 drink/paper .0.8 drink/paper .0.6 idle/- sweat', kevin: 'type .2.6 r look ? .1.2 stand *40 @664,138 .0.3 reach/milk .0.4 idle/- *30 @600,130 l sit type' },
      chicken: { dark: { og2: [0, 1.4] }, things: [], m: 'r chat/phone .0.8 nod/phone .0.5 chat/phone sweat .0.6 look/phone ... .1.4 look/phone ? .0.6 inspect/phone nod' },
      crime: { things: [ZOOM('upload', { lasts: 3 }), thing('coinrain', 'og2', 706, 98, { late: 2, depth: 700 })], people: { wichtig: 'og2:570,134>' }, extras: { h: 'holger@og2:636,140> look' }, m: 'r push/phone .0.8 look/- .0.8 cheer money .0.8 l look ! .0.4 shiver sweat .0.6 r type .0.5 l look sweat .0.6 again', h: 'look .4 ... .3 again', wichtig: '^-60,0 .2.6 *16 @606,134 look ? say:0.6 .1.6 l *16 @540,134 hide' }
    }
  },
  sq_real_prince: {
    m: FROWNS,
    nodes: { reply_joke: { m: 'r chat/phone .0.6 cheer/phone note .0.6 look/phone ! .0.8 look/phone ... .0.6 again' }, photo: { things: [ZOOM('throne')], m: 'r look/phone ! .1 inspect/phone ? .0.8 scratch/phone .0.6 again' } },
    after: {
      delete: { things: [ZOOM('deleted', { late: 0.4, lasts: 2.4 })], m: 'r push/phone .0.6 idle/- ~shrug .1.2 look/phone ? .0.6 push/phone .0.6 look/phone ! .0.6 push/phone .0.4 idle/- type' },
      chicken: { things: [], extras: { h: 'holger@og2:640,140> look' }, people: { kevin: KEVIN }, m: 'r look/phone .0.8 l ~show/phone say:0.8 .0.8 look/phone ... .1.2 cross/- sad .0.8 ~show/phone say:0.6', h: 'look .1 ! .0.5 huddle .1.4 stand scratch .0.6 look', kevin: 'type .2.4 r phoneup/phone .2.4 phoneup/phone heart' },
      send_iban: {
        view: { x: 634, z: 1.55, y: 104 }, things: [ZOOM('transfer', { late: 0.6, lasts: 3.6 }), thing('banknotes', 'og2', 548, 134, { w: 178, late: 4, depth: 700 }), pic('pudding', 'og2', 698, 117, { depth: 137, late: 13 }), pic('pudding', 'og2', 712, 117, { depth: 137, late: 13 })], people: { kevin: KEVIN },
        m: 'r look/phone .0.8 inspect/phone ! .0.8 wash .0.8 inspect/phone ? .0.6 money cheer/- .0.6 stand *64 @566,140 r yell say:0.5 *64 @690,140 *30 @690,132 r sit show/blackcard heart .1.2 loop drink/yoghurt .0.8 look/yoghurt heart .1.2 again', kevin: 'type .4 l look ! .0.6 r look ? .1.6 again'
      }
    }
  },
  sq_prince_return: {
    m: 'r look/phone ! .0.5 shiver/phone .0.4 look/phone sweat .0.6 again',
    nodes: { troll_prince: { m: 'r chat/phone note .0.5 look/phone ! .0.6 scratch/phone sweat .0.5 again' } },
    after: {
      res_returned: { line: null, things: [ZOOM('transfer', { lasts: 2 })], shots: ['og2:150,108,1.9+3-5', 'eg:376,108,1.9+8-6'], extras: { me: 'mueller@og2:158,130< hidden', me2: 'mueller@eg:420,142< hidden' }, people: { gabi: 'eg:376,124>' }, m: `r push/phone .1.4 idle/- sad .0.6 ${LEAVES}`, me: '.3 back show/blackcard .0.7 push/scissors .0.5 push/scissors .0.5 idle/- ~shrug .0.8 cross ...', me2: '.8.2 back reach .0.5 show/letter ? .0.8 inspect/letter heart .1.4 sleep/letter', gabi: '.8.2 inspect/letter .0.5 show/letter .0.4 idle/- ~shrug .0.8 clap heart' },
      res_kept: { shots: ['eg:620,122,1.6+0.4-4'], things: [BLACKVAN()], dark: { og2: [0, 1] }, extras: { h: 'holger@og2:560,140> hidden' }, m: 'r push/phone .0.3 idle/- huddle shiver sweat .7 reach drink/mug sweat .0.8 look ? .0.6 drink/mug again', h: '.4.8 back carry/mug *30 @660,141 .0.3 bent push/mug .0.5 stand idle/- say:0.6 ~point say:0.6 look' }
    }
  },
  sq_wrong_number: {
    line: { floor: 'eg', x: 800, y: 150, w: 100 }, extras: { u: 'rowdy@eg:800,152<' }, m: FROWNS, u: 'chat/phone .0.5 l look .0.3 r look .0.3 chat/phone .0.4 again',
    after: {
      boring: { m: 'r push/phone .0.4 idle/- look ... .1.4 bent reach .0.6 sit show/knit .0.8 ~shrug/knit .0.8 again', u: 'look/phone ! .0.5 chat/phone .0.6 look/phone ? .1 sad ~shrug/phone .0.4 r *22 @980,154 hide' },
      confused: { people: { egon: 'og2:636,140> tinker' }, m: 'r chat/phone .0.8 look/phone ? .0.8 l ~show/phone say:0.6 .0.8 r chat/phone .0.8 look/phone heart .0.8 idle/- type', egon: 'tinker .1.8 say:0.5 .0.4 tinker again', u: 'chat/phone .0.6 =4 inspect/phone .0.6 chat/phone heart .0.8 again' },
      block: { m: 'r chat/phone .0.8 ~show/phone .0.6 chat/phone .0.8 ~point .0.6 chat/phone sweat .0.6 look/phone ... .0.8 sleep/phone', u: 'look/phone ? .0.8 scratch/phone .0.8 nod/phone .0.6 chat/phone ? .0.8 again' }
    }
  },
  sq_phone_scam: {
    line: STREET, extras: { s: 'rowdy@eg:850,152> chat/phone' }, m: 'r look/phone ? .0.8 look/phone ... .0.8 again', s: 'chat/phone .0.6 l look .0.4 r chat/phone money .0.6 again',
    after: {
      res_block: { line: null, shots: ['washroom:170,110,2.1+1.6-6'], extras: { me: 'mueller@washroom:194,126< hidden' }, m: `r ${LEAVES}`, me: '.1.6 back wash .1.6 idle look ... .0.8 look heart .0.8 wash .1 again' },
      res_scare: { extras: { h: 'holger@og2:640,140> feetup' }, m: 'r look/phone ! .0.6 idle/- cross heart .0.6 stand yell say:0.8 .0.8 look ? .0.6 sit cheer', h: 'feetup zzz .2.6 stand ! sweat .0.8 idle look', s: 'look/phone ! .0.4 shiver/phone sweat .0.6 push/phone .0.2 idle/- r *70 @980,154 hide' },
      res_trojan: { m: 'r chat/phone .0.8 look/phone sad .0.8 chat/phone ~point/phone .0.8 look/phone heart .1 chat/phone .0.8 again', s: 'look/phone ? .0.6 chat/phone sad .1 huddle chat/phone .1 heart .1.2 again' }
    }
  },
  sq_phone_scam_customs: {
    things: [ZOOM('customs')], m: FROWNS,
    after: {
      res_spam_ignore: { things: [ZOOM('customs', { lasts: 1 })], m: 'r push/phone .0.6 look/phone .0.4 push/phone .0.6 look/phone .0.4 push/phone .0.6 look/phone ? .0.6 push/phone .0.6 sad ... .0.8 idle/- type' },
      res_spam_hacked: { things: [ZOOM('error500')], people: { wichtig: 'og2:540,134>' }, m: 'r look/phone .0.6 inspect/phone ! .1 cheer/phone note .1.6 idle/- l look .0.4 ~point say:0.8 note', wichtig: '^-40,0 .2.6 *26 @640,134 look ? .0.8 ! shiver sweat .1 l *50 @540,134 hide' },
      res_customs_visit: { things: [], line: ELSEWHERE, extras: { w: 'sonntag@og3:638,132> sit call rings' }, m: 'r chat/phone note .0.8 inspect/phone ? .0.8 phone/phone say:0.6 .1.4 ! .0.6 cheer/phone note .0.8 idle/-', w: 'idle .2.4 call .0.4 ~shrug say:0.8 .0.6 ~show say:0.8 call nod' }
    }
  },
  sq_phone_bank_fraud: {
    things: [ZOOM('wallet')], line: ELSEWHERE, extras: { p: 'clerk1@og3:638,132> sit' }, m: 'r look/phone ! .0.6 shiver/phone sweat .0.6 again', p: 'type .0.6 look/paper .0.6 type .0.6 again',
    after: {
      res_bank_shame: { things: [], m: 'r look/phone sweat .0.8 look/phone ! .0.6 chat/phone heart .0.6 cheer/phone .0.6 idle/- l look .0.3 r type note', p: 'type .0.6 l look .0.4 r look .0.4 whisper note .0.8 ~thumbs heart type' },
      res_bank_locked: { things: [ZOOM('locked', { lasts: 3 })], shots: ['eg:206,108,1.9+3.4-7'], extras: { me: 'mueller@eg:196,136< hidden' }, m: `r look/phone ! .0.8 inspect/phone sad .1.2 ${LEAVES}`, me: '.3.4 back push/bottle .0.6 push/bottle .0.8 look/bowl .0.8 ~shrug/bowl .0.6 drink/bowl sad .0.8 drink/bowl', p: 'type .1 push idle nod' },
      res_bank_stats: { things: [], line: null, extras: { h: 'holger@og2:640,140> look' }, m: 'r look/phone .0.8 inspect/phone ? .1 ! .0.6 idle/- l look ... .1.6 cross', h: 'chat/phone note .1.4 cheer/phone heart .1 chat/phone .1 look/- sweat .0.8 look' }
    }
  },
  sq_phone_amazon: {
    line: { floor: 'eg', x: 592, y: 152, w: 134 }, things: ['paperbin@eg:632,152,152', pic('parcel', 'eg', 634, 139, { depth: 151.5 }), PARCELVAN()], extras: { c: 'courier@eg:621,156< chat/phone' }, m: 'r look/phone ! .0.6 look/phone ? .0.6 again', c: 'chat/phone .0.6 ~shrug .0.5 chat/phone .0.6 again',
    after: {
      res_amz_rage: { things: ['paperbin@eg:632,152,152', PARCELVAN({ way: [[1.6, 534], [4.6, 420]] })], people: { kevin: KEVIN, wichtig: 'og2:560,134> hidden' }, extras: { h: 'holger@og2:560,140> hidden' }, m: 'r look/phone sweat .1.4 shiver/phone .1.4 look/phone ! .1.4 look/phone .1.6 cheer/phone heart say:0.6 .0.8 clap/- .1 again', c: 'look/phone ! .0.4 *64 @580,156 hide', kevin: 'type .1.6 stand *36 @662,140 look .3.6 clap heart', h: '.2.8 back *40 @636,142 look .2 cheer clap', wichtig: '.6 back *34 @610,134 look ? say:0.6' },
      res_amz_trash: { people: { chantal: 'og2:560,136> hidden' }, m: 'r look/phone .0.6 push/phone .0.4 idle/- nod .0.8 l ~show say:0.6 .1.2 ~point say:0.6 .0.6 look', c: 'chat/phone ~thumbs/phone heart .0.6 l *40 @598,150 hide', chantal: '.1.6 back *36 @652,138 look ? say:0.6 .1.2 ... nod .0.6 nod sad' },
      res_amz_count: { line: null, things: [pic('milk', 'eg', 398, 124, { depth: 140, late: 4 })], shots: ['eg:400,108,1.9+2.2-9'], people: { gabi: 'eg:376,124>' }, extras: { c2: 'courier@eg:470,142< hidden' }, c: 'hide', m: 'r look/phone sad .0.8 chat/phone .0.8 push/phone idle/- type', c2: '.2.2 back carry/parcel *30 @428,142 .0.3 push/parcel .0.5 idle/- sleep .0.8 drink/milk heart .0.8 drink/milk nod/milk again', gabi: '.2.6 look ! .1 push/milk .0.4 idle/- say:0.8 nod heart' }
    }
  },

  // ---------- a match, a job, an auction ----------
  sq_tinder_1: {
    m: 'r look/phone ! .0.6 look/phone sweat .0.6 scratch/phone heart .0.6 again',
    after: {
      date_no: { line: null, m: 'push/phone .0.3 stand idle/- *40 @724,128 r look ! .0.6 reach .0.4 push .0.3 push .0.4 nod sweat .0.6 write/pen .0.8 idle/- *30 @690,132 r sit type' },
      go_date: { shots: [`${HALL}+1.4-11`], extras: { me: 'mueller@eg:494,138< hidden', li: 'lady@eg:468,138> idle/mug' }, people: { gabi: 'eg:376,124>' }, m: 'push/phone .0.3 stand idle/- *40 @560,138 hide', me: '.1.4 back drink/mug .0.4 ~show/mug say:0.8 cheer/mug .0.5 heart drink/mug .0.5 ~point/mug say:0.8 again', li: 'drink/mug .1.4 look/mug .0.8 ... .0.8 cheer/mug heart .0.8 say:0.8 again', gabi: 'look/paper .1.4 push/paper .1.2 again' },
      ghost: { shots: [`${HALL}+6-8`], extras: { li: 'lady@eg:470,138> idle/mug hidden' }, things: [pic('mug', 'eg', 482, 127, { depth: 141 }), pic('mug', 'eg', 488, 127, { depth: 141 })], m: 'r look/phone sweat .0.8 push/phone .0.6 look/phone ? .0.8 push/phone .0.6 inspect/phone .0.8 push/phone .0.8 look/phone heart .0.8 ! sad .1 idle/-', li: '.6 back look/mug .1.2 l look/mug .1 r look/mug sad .0.8 idle/- r *22 @560,140 hide' }
    }
  },
  sq_tinder_2: {
    m: 'r look/phone heart .0.8 look/phone ? .0.8 scratch/phone .0.6 again',
    after: {
      res_simp: { shots: ['og1:150,112,1.95+1.4-10'], things: [thing('dust', 'og1', 166, 112, { w: 12, much: 0.8, late: 3.2, lasts: 2 })], extras: { me: 'mueller@og1:176,134< hidden', li: 'lady@og1:134,138>' }, m: `r ${LEAVES}`, me: '.1.4 back l tinker/fan .1.6 yell/fan .0.3 wash/- sweat .0.8 nod .0.4 carry/laptop .0.6 loop ~show/laptop say:0.6 .1 heart .0.8 again', li: 'hold .3 wash .0.8 clap heart .0.8 ~point say:0.8 .0.6 again' },
      res_friendzone: { m: `${SENT} type .1.4 look ? .0.6 inspect .0.8 ... .1.4 scratch .0.8 look ... again` },
      res_lisa_ticket: { line: ACCOUNTS, people: { kevin: KEVIN }, extras: { h: 'holger@og2:640,140>' }, m: 'r look/phone heart .0.8 idle/- type .0.8 look ! .0.6 l look sweat .1.4 r sleep sweat', kevin: 'type .2.4 r cheer note .0.8 whisper .0.6 l type', h: 'look/paper .2 write/pen .0.8 nod/paper' }
    }
  },
  sq_headhunter_1: {
    line: ELSEWHERE, extras: { s: 'lady@og3:638,132> sit call rings', h: 'holger@og2:640,140> look/bread' }, people: { kevin: KEVIN }, m: 'r phone/phone ? .0.8 l look sweat .0.6 r phone/phone .0.6 again', s: 'call say:1 .0.8 call ? .0.8 again', kevin: 'type .0.6 r look ? .1.4 again', h: 'drink/bread .0.6 look/bread ... .1.6 again',
    after: {
      res_loyal: { m: 'r phone/phone say:0.3 .0.8 ~cross/phone say:0.3 .0.8 phone/phone say:0.3 .0.8 ! .0.6 look/phone sad .0.8 idle/- type', s: 'call say:0.5 .0.6 write/pen .0.5 call say:0.5 .0.8 sad .0.8 push idle/-', kevin: 'r look .2 l type', h: 'look/bread .2 drink/bread' },
      res_listen: { m: 'r phone/phone say:0.8 ~thumbs/phone .0.8 phone/phone .0.8 push/phone idle/- .0.4 stand *36 @664,130 l bent look .0.8 reach .0.6 look ! .0.6', s: 'call note say:0.8 .0.6 write/pen .0.8 call nod', kevin: 'r look .1.6 l type', h: 'look/bread ? .1.4 ~point/bread say:0.6 .2 look/bread !' },
      res_hh_pizza: { m: 'r phone/phone say:0.8 .0.6 write/pen .0.6 l look .0.6 write/pen .0.6 look sweat .0.6 write/pen .0.6 r look/paper ... again', s: 'call cheer note .0.8 call say:0.6 .1 again', kevin: 'r raise say:0.6 .1 look .0.6 l type', h: 'look ! raise say:0.6 .0.5 ~cross say:0.6 .0.6 push/paper .0.6 idle/bread' }
    }
  },
  sq_headhunter_2: {
    line: ELSEWHERE, extras: { s: 'lady@og3:638,132> sit call rings' }, m: 'r phone/phone .0.6 l look .0.4 r phone/phone ? .0.6 again', s: 'call say:0.8 ~show .0.4 call .0.6 again',
    after: {
      res_rich: { line: null, view: { x: 634, z: 1.55, y: 104 }, things: [thing('coinrain', 'og2', 716, 98, { late: 2.4, depth: 700 })], people: { kevin: KEVIN }, m: 'r whisper/papers .0.9 look/papers .0.5 whisper/papers .0.8 idle/- money .0.8 stand +shades *18 @590,140 l look .0.8 r look .0.8 *18 @690,136 r @690,132 sit nod', kevin: 'type .4.6 r look ? .1 l type' },
      res_fail: { m: 'r phone/phone say:0.8 ~show/phone heart .0.8 phone/phone say:0.8 look/phone ? .1 push/phone .0.4 idle/- look ... .1 l look .0.3 r look sad', s: 'call zzz .1.4 look ... .0.8 nod push idle/- type' },
      res_hh_client: { m: 'r phone/phone ! .0.5 bent reach .0.6 sit look/folder .0.4 yell/folder say:0.8 look/folder .0.4 yell/folder anger say:0.8 again', s: 'call ! .0.6 write/pen .0.6 call sweat .1 =-3 .0.8 again' }
    }
  },
  sq_ebay_1: {
    things: [GPU], m: 'r look/phone .0.6 ... .0.6 scratch/phone .0.5 again', line: { floor: 'eg', x: 860, y: 150, w: 100 }, extras: { g: 'oldadmin@eg:850,152<' }, g: 'inspect/phone .0.8 chat/phone .0.6 again',
    after: {
      block: { m: 'r chat/phone .0.6 ~show/phone .0.6 chat/phone anger .0.6 ~show/phone .0.5 chat/phone anger .0.6 push/phone .0.4 idle/- scratch sweat .0.8 type', g: 'look/phone ? .1.4 scratch/phone .1 chat/phone .2 look/phone ? sad' },
      bad_deal: { line: null, shots: ['eg:450,112,1.8+1.8-7', 'eg:660,118,1.8+8.8-5'], things: ['gpu@og2:704,117,137-0.6'], extras: { me: 'mueller@eg:472,138> hidden', k: 'oldadmin@eg:504,140<', k2: 'oldadmin@eg:660,152> hidden inspect/book' }, people: { gabi: 'eg:376,124>' }, m: 'push/phone .0.2 reach/- .0.2 stand carry/box l *40 @560,138 hide', me: '.1.8 back carry/box .1 push/box .0.4 show/money ? .0.8 ~point/money say:0.6 .0.8 ~shrug/money', k: '.2.8 reach/box .0.4 show/money .0.3 inspect/box ? .1.2 nod/box say:0.4 .0.6 r *30 @600,140 hide', k2: '.8.8 back inspect/book r =2 .0.9 l =-2 .0.9 r .0.9 l .0.6 nod/book heart .0.4 r *26 @760,152 hide' },
      res_refuse: { people: { kevin: KEVIN }, m: 'r push/phone .0.6 idle/- type .0.8 look/phone ? .0.6 idle/- type .0.7 look/phone ? .0.6 sad idle/- type .0.7 look/phone ... again', kevin: 'type .3 r look ? .0.4 whisper heart .0.8 l type', g: 'look/phone ! .0.6 r look .0.6 idle/- r *22 @980,154 hide' }
    }
  },
  sq_ebay_2: {
    things: [GPU], line: { floor: 'eg', x: 860, y: 150, w: 100 }, extras: { g: 'oldadmin@eg:840,152>', w: 'gossip1@eg:866,154<', i: 'sonntag@eg:880,150<' }, m: FROWNS, g: 'chat/phone .0.6 look/phone .0.6 say:0.4 again', w: 'look .0.6 nod .0.8 ~point say:0.5 again', i: 'look .1.2 say:0.6 nod again',
    after: {
      rage_quit: { shake: 0.1, extras: { h: 'holger@og2:640,140> look/bowl' }, m: 'r chat/phone anger .0.6 write/pen .0.8 ~show/paper .0.5 yell/phone anger .0.5 cheer/- ! .0.6 l look sweat .0.8 sleep sad', h: 'drink/bowl .0.8 look/bowl .0.8 drink/bowl .0.8 look/bowl ! .0.8 inspect/bowl ... .0.6 =-5 drink/bowl again', g: 'inspect/phone ? .1 ~shrug/phone .0.6 chat/phone again' },
      sad_deal: { line: null, shots: ['eg:480,112,1.95+1.6-11'], things: ['gpu@og2:704,117,137-0.6'], extras: { me: 'mueller@eg:472,138> hidden', k: 'oldadmin@eg:504,140<' }, m: 'push/phone .0.2 reach/- .0.2 stand carry/box l *40 @560,138 hide', me: '.1.6 back carry/box .1 hold/- ... .0.9 look/coins .0.6 push/box .0.5 idle/- say:0.5 sad .1 sleep/coins', k: '.2.4 push/coins .0.4 push/coins .0.4 push/coins .0.4 reach .0.4 inspect/box say:0.4 ~cross/box .0.6 hold/bag .0.4 push/bag .0.3 push/bag .0.4 nod/bag r *26 @600,140 hide' },
      troll_fail: { m: 'r look/phone note .0.6 look/phone ! .0.8 look/phone sweat .0.6 look/phone ? .0.8 chat/phone heart .0.6 scratch/phone .0.6 again', g: 'chat/phone .0.6 cheer/phone heart .0.8 again', w: 'wave .0.6 ~point/book say:0.5 .0.8 again', i: 'wave .0.4 say:0.5 heart ~show/loaf .1 again' }
    }
  },

  // ---------- the house writes ----------
  sq_phone_parking_taped: {
    things: [], m: 'r look/phone ! .0.6 inspect/phone sweat .0.6 look/phone ? .0.6 again', line: { floor: 'eg', x: 752, y: 152, w: 120 }, extras: { a: 'auditor@eg:716,158>' }, a: 'reach .0.4 push .0.4 chat/phone .0.6 inspect ... .0.8 again',
    after: {
      end_respect: { line: null, shots: ['og4:420,112,1.95+1.6-11'], extras: { me: 'mueller@og4:440,136< hidden', a2: 'auditor@og4:404,136> idle/mug' }, m: 'push/phone .0.3 stand idle/- *40 @560,138 hide', me: '.1.6 back ~show/tape .0.4 drink/mug .0.5 cheer/mug .0.5 say:0.8 .1.8 ? scratch/mug sweat .0.8', a: 'hide', a2: 'r cheer/mug say:0.6 .0.8 write/pen .0.8 nod/paper write/pen .0.8 idle/mug ? say:0.6 .1 again' },
      end_egon: { line: null, shots: ['eg:736,116,1.7+1.2-11'], people: { egon: 'eg:660,154> hidden' }, m: `${SENT} type`, a: 'clap .1.6 push/mug .0.4 push/cookie .0.4 idle/- nod heart .0.8 l *30 @560,154 hide', egon: '.1.2 back *30 @694,156 look ? .0.5 idle/mug drink/mug .0.6 nod/mug .1.8 idle/- *16 @726,160 inspect .1 reach .0.6 look ... .0.5 nod' },
      end_fear: { people: { kevin: KEVIN }, things: [thing('deskring', 'og2', MUELLER_PHONE.x, MUELLER_PHONE.y, { depth: 137, late: 1.6, lasts: 2.4 })], m: '*60 @715,131 l lie push/phone .0.6 shiver/- sweat .0.8 nod .0.8 look/pen heart .1.6 shiver/pen sweat .0.8 look .0.5 again', kevin: 'type .2 stand *46 @664,138 r phone/phone say:0.8 .0.5 look sweat .0.4 phone/phone say:0.5 idle/- l *30 @600,130 sit type', a: 'chat/phone .1.6 sad ~shrug .0.6 nod .1 again' }
    }
  },
  sq_phone_parking_blocked: {
    line: { floor: 'eg', x: 744, y: 156, w: 120 }, things: [SUV(752), CORSA()], extras: { w: 'wichtig@eg:716,158>' }, m: 'r look/phone ! .0.6 look/phone sweat .0.6 again', w: 'yell anger say:0.5 ~point .0.4 phone/phone .0.6 again',
    after: {
      end_fast: { line: null, shots: ['eg:720,118,1.6+1.2-13'], things: [SUV(752), CORSA({ way: [[4.6, 680], [5.2, 668], [6.2, 668], [6.8, 656], [7.8, 656], [9.6, 566]] })], extras: { me: 'mueller@eg:600,150> hidden *66' }, m: `r ${LEAVES}`, me: '.1.4 back @664,154 wash sweat .0.4 hide .7 ^-36,0 back raise .1.2 idle', w: 'yell/key say:0.6 .3.6 wave .0.6 =-3 wave .0.6 =0 wave .0.6 ~cross .0.8 wave .0.6 raise .1 idle/key nod' },
      end_key: { line: null, shots: ['eg:720,118,1.6+0.8-13'], things: [SUV(752), CORSA({ way: [[5, 680], [5.4, 672], [7, 672], [7.4, 684], [9, 684], [10.4, 632]] })], m: 'r push/phone .0.6 idle/- r look ... .1.4 ~shrug .1.4 look sweat again', w: 'look/phone ? .0.8 idle/- *22 @672,162 bent reach .0.8 bent push ? .0.8 hide .7.4 ^-84,-4 back idle nod .1' },
      end_ignore: { things: [thing('car', 'eg', 596, 156, { col: '#e8dfae', roof: 'taxi', depth: 157, dir: -1, late: 1.4, way: [[1.4, 560], [3, 694], [6.6, 694], [9, 480]] }), SUV(752), CORSA()], extras: { d: 'courier@eg:690,154> hidden' }, m: 'r push/phone .0.4 idle/- type .2.4 look ? .1 raise/folder sweat .1.4 type/-', w: 'yell/phone anger .1.4 l look .1 carry/clubs .0.8 push/clubs .0.6 push/clubs anger .0.8 show/clubs @696,154 hide', d: '.3.2 back r push/clubs .0.8 ~shrug .0.8 hide' }
    }
  },
  sq_pager: {
    line: BASEMENT, things: [HOT(), thing('glow', 'ug', 600, 60, { w: 100, h: 74, col: '255,90,50', a: 0.2, depth: 700 })], m: 'r look/phone ! .0.5 shiver/phone sweat .0.4 look/phone .0.6 again',
    nodes: { fan_boost: { m: 'r look/phone ? .0.6 scratch/phone sweat .0.6 again' } },
    after: {
      shutdown: { things: [thing('dead', 'ug', 596, 0, { n: 4, depth: 124 })], people: { wichtig: 'og2:570,134>' }, m: 'r push/phone .0.5 idle/- sleep .0.8 l look ! .0.4 yell say:0.6 .0.8 look sweat', wichtig: '^-60,0 .0.8 *30 @610,134 yell anger say:0.6 ~show .1.2 look ? .1 cross' },
      fan_success: { shake: 0.35, things: [HOT({ hot: false }), thing('wind', 'ug', 590, 84, { w: 70, dir: -1, depth: 700 })], m: 'r push/phone .0.5 idle/- .0.4 cheer heart .0.6 =4 bent type sweat .1.4 type .1 look ? .0.5 again' },
      ignore: { things: [HOT(), thing('seat', 'ug', 612, 140, { depth: 125 }), thing('smoulder', 'ug', 660, 80, { late: 1.4, much: 1, depth: 700 }), thing('fire', 'ug', 662, 118, { w: 18, h: 16, late: 2.6, depth: 126 }), thing('sootmark', 'ug', 656, 117, { depth: 124, late: 3.2 }), ...alarmAt(600).map(t => ({ ...t, late: 2.6 }))], line: null, shots: ['ug:620,104,1.8+3.4-10'], extras: { me: 'mueller@ug:612,134> hidden', k: 'kevin@ug:590,136> hidden', w: 'wichtig@ug:560,134> hidden' }, m: `r push/phone .0.4 idle/- type .1.6 ! ${LEAVES}`, me: '.3.4 back up:14 reach/broom .0.4 push/broom .0.4 reach/broom sweat .0.5 push/broom .0.4 again', k: '.3.4 back hold sweat .1.6 look .0.8 again', w: '.3.8 back shiver anger .0.8 yell say:0.6 shiver .0.6 again' }
    }
  },
  sq_moral_bernd: {
    line: { floor: 'og1', x: 792, y: 138, w: 90 }, extras: { b: 'bernd@og1:780,140>' }, m: 'r look/phone .0.6 ! .0.5 chat/phone .0.6 again', b: 'shiver/phone sweat .0.4 chat/phone .0.5 l look .0.3 r again',
    nodes: { deal: { m: 'r chat/phone money .0.6 look/phone .0.6 again', b: 'show/money .0.5 shiver/money .0.4 chat/phone sweat .0.5 again' } },
    after: {
      wipe: { things: [ZOOM('deleted', { late: 1.2 })], m: 'r idle/- type .0.8 shiver sweat .0.3 type .0.3 push .0.4 cheer heart .0.8 sleep', b: 'look/phone .1.6 phone/phone ! .0.6 nod/phone say:0.4 .1 cheer/phone heart' },
      deny: { line: null, people: { wichtig: 'og2:430,134<' }, shots: ['og2:440,108,1.8+1.8-9'], extras: { b2: 'bernd@og2:560,140< hidden' }, m: 'r push/phone .0.4 idle/- type', b: 'hide', b2: '.1.6 back +stiff *22 @470,140 .0.4 l look sweat .3 nod sad .0.8 look', wichtig: '.3 r yell anger say:0.8 .0.8 yell say:0.8 .0.8 cross .1' },
      cash: { things: ['money@og2:697,118,138+4.6-0.5'], line: null, extras: { b2: 'bernd@og2:560,140> hidden' }, m: 'r type .1.2 push .0.4 sleep .3.4 look .0.6 reach show/money heart .0.8 type/- sweat', b: 'hide', b2: '.0.6 back phone/phone say:0.8 *14 @620,141 say:0.6 .0.6 *46 @664,141 push/money .0.6 phone/phone l *26 @540,140 hide' },
      bernd_open: { m: 'r look/phone .0.8 ~thumbs/phone .1 look/phone ? .1 nod/phone .0.8 idle/- type', b: 'look/phone ! .0.6 shiver sweat .0.5 phone/phone say:0.8 sweat .1.2 look ? .0.6 phone/phone heart .0.8 write/pen .0.6 sad' }
    }
  },
  sq_delivery_fail: {
    line: { floor: 'eg', x: 890, y: 150, w: 100 }, extras: { c: 'courier@eg:880,152> idle/bag' }, things: BINS, m: 'r look ! .0.6 ~point .0.4 chat/phone .0.5 again', c: 'l look ? .0.5 r wave/bag .0.8 phone/phone .0.5 idle/bag again',
    after: {
      run: { line: null, shots: ['eg:890,116,1.8+1.8-12'], extras: { me: 'mueller@eg:790,154> hidden *66', c2: 'courier@eg:899,153< idle/bag hidden' }, m: 'push/phone .0.2 *60 @700,134 hide', me: '.1.6 back @888,154 wash sweat .0.8 reach/doener .0.5 reach/bottle .0.5 reach/pen .0.5 look/doener .0.8 drink/doener heart .0.6 look/doener again', c: 'hide', c2: '^33,0 back l .1.8 look ! .0.8 push/bag .0.6 push/bottle .0.5 push/pen .0.6 drink/bowl .1 drink/bowl heart say:0.6 .0.6 drink/bowl again' },
      too_late: { line: null, shots: ['eg:880,116,1.8+1.8-12'], things: [...BINS, 'bag@eg:889,127,148', thing('rat', 'eg', 880, 146, { depth: 149, way: [[1.8, 860], [2.6, 884]] })], extras: { me: 'mueller@eg:780,154> hidden *50' }, m: 'push/phone .0.2 *60 @700,134 hide', me: '.3 back @852,154 look ! .0.8 ... .1.4 crouch look sad .1.4 look ? again', c: 'push/bag .0.5 idle/- ~thumbs r *36 @980,154 hide' },
      del_wave: { view: { x: 690, z: 1.5, y: 104 }, people: { kevin: KEVIN, wichtig: 'eg:812,152> hidden' }, extras: { h: 'holger@og2:640,136>' }, m: 'push/phone .0.2 idle/- *50 @738,130 r wave .1.4 l look ? .0.6 r wave .1.2 loop wave .1.4 look ... .0.8 again', kevin: 'type .1 stand r wave .1.6 again', h: 'look ? .0.8 r wave note .1.6 again', c: 'wave/bag .0.8 l look/bag ? .0.6 r look/bag ? .0.6 l look/bag ! .0.8 l *30 @868,152 .0.4 push/bag .0.8 idle/- hide', wichtig: '.2 back *24 @850,152 wave .1.6 reach/bag .0.5 drink/doener sweat .0.8' }
    }
  },
  sq_salary_leak: {
    people: { kevin: KEVIN }, m: 'r look/phone ! .0.6 l look .0.6 r look/phone ? .0.6 again', kevin: 'type .1 sleep =-4 .0.5 =0 .0.4 =-4 .0.5 =0 again', line: { floor: 'og1', x: 664, y: 132, w: 90, people: 1 }, extras: { s: 'student@og1:664,132> sit' }, s: 'chat/phone .0.6 l look .0.4 r chat/phone note .0.6 again',
    after: {
      loot_it: { line: null, things: [ZOOM('payslip', { lasts: 3 })], m: 'r look/phone .0.8 l look ... .2.2 ! .0.6 r look/phone .0.8 l look sad', kevin: 'sleep =-4 .0.4 =0 .0.4 =-8 .1 shiver ! .0.4 =0 scratch sad .0.8 sleep =-4 .0.5 =0 again' },
      ignore: { line: null, m: 'r push/phone .0.4 idle/- type .0.8 l look ... .1.6 reach .0.5 drink/bread heart .0.6 r type/-', kevin: 'idle/- reach .0.4 drink/bread heart .1.4 r look ? .0.4 show/bread say:0.4 .1 idle/- l type' },
      leak_who: { line: { floor: 'og1', x: 664, y: 132, w: 90 }, people: { kevin: KEVIN, elster: 'og1:610,134> hidden' }, m: 'r look/phone ! .1.4 look/phone sweat .0.8 chat/phone .0.6 look/phone ... .1.4 again', s: 'chat/phone note .1.2 ! shiver sweat .0.6 idle/- write/pen .0.8 write/pen sad again', elster: '.0.6 back *36 @646,134 r reach .0.4 look/phone .0.6 cross/phone .1 chat/phone .0.8 look/phone ... .0.8 chat/phone again' }
    }
  },
  sq_chantal_help: {
    line: MARKETING, m: READS, chantal: 'chat/phone .0.5 ~show/phone .0.4 sad chat/phone .0.5 again',
    after: {
      like: { things: [ZOOM('likes')], m: 'r chat/phone .0.4 push/phone .0.6 look/phone ? .0.8 phone/phone ... say:0.6 .0.8 ~show/phone say:0.6 .0.6 phone/phone again', chantal: 'look/phone ! cheer/phone heart .0.6 clap/- .0.8 dance' },
      insta_model: { line: null, shots: ['ug:620,104,1.9+1.4-9'], things: [ZOOM('likes', { late: 10.6 })], extras: { me: 'mueller@ug:644,133< hidden' }, people: { chantal: 'ug:590,136> hidden' }, m: `r look/phone ... .0.6 ${LEAVES}`, me: '+helmet .1.4 back kneel show/cable .0.6 cheer/cable sweat .1 tinker/cable .0.8 cheer/cable .0.8 sad again', chantal: '.1.4 back phoneup/phone .1 ~point/phone say:0.5 .0.4 phoneup/phone .1 clap/- heart phoneup/phone again' },
      info_win: { things: [ZOOM('watchlist')], m: 'r look/phone ! .0.4 bent look/phone .1.2 l look .0.3 r look/phone ... .1 push/phone heart .0.6 idle/- type', chantal: 'look/phone anger .0.6 chat/phone .0.6 l look .0.4 r whisper/phone .0.6 cheer/phone heart' },
      ignore: { line: null, shots: ['og2:440,110,1.9+1.6-6'], people: { wichtig: 'og2:400,136>', chantal: 'og2:560,136> hidden' }, extras: { me: 'mueller@og2:470,138<' }, m: 'hide .8 back r idle/- type .0.6 l look ... .1.4 r type sweat', me: 'look .1.8 ? .0.8 ~shrug say:0.5 .3 hide', wichtig: '.1.6 look/phone ? say:0.8 ~show/phone say:0.6 .0.8 cross ... .1', chantal: '.7.6 back *26 @650,140 r look anger .1.4 l *40 @540,138 hide' }
    }
  },
  sq_team_gossip_1: {
    people: { kevin: KEVIN }, line: MARKETING, m: 'r look/phone .0.5 cheer/phone .0.4 look/phone .0.6 again', kevin: 'chat/phone .0.4 cheer/phone note .0.5 chat/phone .0.5 again', chantal: 'chat/phone .0.5 cheer/phone .0.5 again',
    after: {
      ignore: { people: { kevin: KEVIN, wichtig: 'og2:540,134> hidden' }, m: 'r push/phone .0.3 idle/- type .2.4 l look ... .2 nod say:0.3 .0.8 r type', kevin: 'chat/phone .0.8 r look sad .0.4 l chat/phone', chantal: 'look/phone ... .0.6 chat/phone again', wichtig: '+ducktie .1.4 back *30 @650,134 say:1.2 .0.8 say:0.6 ? .0.8 nod l *30 @540,134 hide' },
      warn: { m: 'r chat/phone .0.5 push/phone .0.8 idle/- l look ? .1.4 look sad .0.6 r type', kevin: 'look/phone ! .1.2 chat/phone note .0.8 cheer/phone .0.6 l =-3 chat/phone .0.8 again', chantal: 'look/phone ! .0.3 push/phone idle/- l look .0.6 r look ? .0.8 chat/phone anger .0.6 chat/phone' },
      meme_like: { things: [ZOOM('meme', { lasts: 2.6 })], people: { kevin: KEVIN, wichtig: 'og2:560,134>' }, m: 'r push/phone .0.3 cheer/phone note .0.4 clap/- note .3 l look ! .0.6 r shiver sweat .0.8 l look .0.6 cheer note .0.6 wash .1 look', wichtig: '+ducktie .1.6 *30 @646,134 r look ? say:0.6 .1.2 push .0.4 cross ? .1.4 look .1', kevin: 'cheer/phone .1.6 l type/- sweat' }
    }
  },
  sq_team_gossip_2: {
    line: null, view: { x: 640, z: 1.6, y: 104 }, people: { wichtig: 'og2:572,136>' }, m: 'r look/phone ! .0.6 shiver/phone sweat .0.5 l look .0.4 r look/phone .0.4 again', wichtig: '+ducktie chat/phone .0.6 look .0.6 chat/phone anger .0.6 again',
    after: {
      lie: { m: 'r idle/- type .1.6 ~point say:0.6 sweat .1.6 nod .0.8 push/phone idle/- sad', wichtig: '+ducktie *30 @666,136 r bent look .1.6 ? .0.8 say:0.6 .0.6 stand yell say:0.5 .0.3 l *30 @560,136 hide' },
      sorry: { m: 'r push/phone .0.4 idle/- type sweat .1.4 type .1.6 shiver sweat .1 type sweat again', wichtig: '+ducktie nod .0.6 l *30 @530,136 .1.4 r *30 @610,136 idle/mug look/mug .1.4 drink/mug .0.6 look/mug l *30 @530,136 .1 again' },
      gossip_tie: { m: 'r look/phone sweat .1 look/phone ! .0.8 look/phone ... .1 l look heart .1.2 r look', wichtig: '+ducktie look ? .0.8 push .0.4 chat/phone .1 ~show/phone .0.8 chat/phone heart .0.8 push/- .0.5 idle l *26 @540,136 hide' }
    }
  },
  sq_betting_pool: {
    line: { floor: 'og3', x: 556, y: 132, people: 1 }, extras: { j: 'juergen@og3:556,132> sit' }, m: 'r look/phone .0.6 note .0.6 chat/phone .0.6 again', j: 'chat/phone .0.5 cheer/phone .0.5 chat/phone .0.6 again',
    after: {
      bet_placed: { things: [ZOOM('ticker', { late: 1.2 })], m: 'r chat/phone .0.6 look/phone .1.4 look/phone ? .0.8 look/phone ... .1.2 sleep/phone zzz .1 look/phone again', j: 'chat/phone .0.4 write/pen money .0.6 ~thumbs/pen' },
      bet_chat: { line: { floor: 'eg', x: 206, y: 132, w: 90 }, extras: { j2: 'juergen@eg:196,138>', k: 'salesman@eg:222,138<' }, m: 'r chat/phone .0.6 ~cross .0.4 chat/phone .0.6 ~point .0.4 chat/phone note .0.6 again', j: 'hide', j2: '~point say:0.6 .0.8 phoneup/phone .0.8 ~cross say:0.6 .0.6 again', k: '~cross say:0.6 .0.8 show/egg .0.6 drink/egg heart .1 look/- sweat again' },
      snitch: { line: null, shots: ['og2:440,110,1.9+3-8'], extras: { j2: 'juergen@og2:392,134>', me: 'mueller@og2:520,138< hidden' }, m: 'r idle/- type .1 write/pen .0.8 push .0.4 nod .0.4 stand *40 @560,138 hide', me: '.3 back *22 l @350,140 hide', j: 'hide', j2: '.3 l push/money .0.6 push/money .0.6 r look/money anger .1.2 l push/money .0.6 again' }
    }
  },
  sq_gabi_sick: {
    things: [ZOOM('lake')], m: 'r look/phone ? .0.6 look/phone note .0.6 again',
    after: {
      encourage: { things: [], shots: ['og2:440,110,1.9+1.4-6'], people: { wichtig: 'og2:400,136>' }, m: 'r chat/phone .0.4 push/phone .0.3 idle/- type .1.4 l look ! .0.5 r type sweat', wichtig: '.1.2 *36 >24 yell say:0.8 ~point/phone say:0.6 look/phone heart .0.4 push/phone ! .0.4 l look sweat .0.3 r look sweat .0.6 *36 @338,122 hide' },
      warn: { things: [ZOOM('lake', { lasts: 6 })], m: 'r look/phone heart .0.8 chat/phone .0.6 look/phone .0.6 chat/phone .0.6 look/phone .0.6 chat/phone ... .0.6 idle/- r phoneup/phone .0.8 look/phone sad .0.6 push/phone idle/- type' },
      blackmail: { things: [ZOOM('muffin', { late: 1.4 })], m: 'r chat/phone money .0.8 look/phone ! .0.6 cheer/phone heart .0.8 look/phone ? .0.8 sad look/phone' }
    }
  },
  sq_teams_ceo_panic: {
    line: { floor: 'og1', x: 580, y: 130, w: 120 }, things: [SCREEN('cream')], extras: { a: 'investor@og1:550,139> sit', b: 'investor@og1:610,139< sit' }, m: 'r look/phone ! .0.5 shiver/phone .0.4 chat/phone sweat .0.5 again', wichtig: 'yell/phone .0.4 chat/phone .0.3 shiver/phone sweat .0.4 again', a: 'look .0.8 ? .1 look .0.6 again', b: 'look .0.6 ... .1.2 again',
    nodes: { gossip: { things: [SCREEN('wifemsg')], m: 'r look/phone note .0.6 cheer/phone .0.5 again', wichtig: 'yell/phone anger .0.4 shiver/phone .0.4 yell/phone .0.5 again' } },
    after: {
      kill_wifi: { things: [SCREEN('cream', { lasts: 1.4 }), SCREEN('nosignal', { late: 1.4 })], people: { kevin: KEVIN }, extras: { i: 'investor@og2:560,140> hidden' }, m: 'r type .0.6 push .0.4 idle/- nod .0.6 sleep .3.4 l look ! .0.4 ~show say:0.8 .0.4 nod sweat', kevin: 'type .1.6 look ? .0.6 yell say:0.4 .0.8 type', i: '.4 back *30 @656,140 look ? say:0.6 .1.6 write/pen .1 l *30 @540,140 hide', wichtig: '.1.4 look ! .0.4 ~show say:1 ~shrug say:0.8 .0.6 nod', a: '.1.4 look ! .0.6 nod .0.6', b: '.1.4 look ? .0.6 nod' },
      pull_cable: { dark: { og1: [1.4, 99] }, things: [SCREEN('cream', { lasts: 1.4 })], m: 'r chat/phone .0.4 push/phone .2 look/phone ... .0.8 sleep/phone', wichtig: 'kneel reach .0.6 push/cable .0.4 stand look ... .1 phone/phone sad', a: '.1.6 ? .0.6 chat .0.8 again', b: '.1.6 chat .0.8 ... .0.6 ~point say:0.6 .0.8 again' },
      mac_guess: { things: [SCREEN('cream'), thing('tune', 'og1', 590, 84, { depth: 700, late: 0.8 })], shake: 0.1, m: 'r chat/phone .0.6 look/phone ! .0.4 push/phone .0.3 idle/- reach/folder .0.5 push/- .0.5 type sweat', wichtig: '.0.8 shiver ! yell/phone say:0.8 push .0.3 push .0.3 shiver sweat .0.4 again', a: '.0.8 ! .1.6 loop say:0.6 clap note .0.8 again', b: '.0.8 look ? .3.4 loop say:0.6 cheer note .0.8 again' }
    }
  },
  sq_wrong_group: {
    line: MARKETING, m: 'r look/phone ! .0.6 look/phone ... .0.6 again', chantal: 'chat/phone .0.4 cheer/phone .0.5 again',
    after: {
      leave: { line: null, things: [pic('cakeslice', 'og2', 698, 117, { depth: 137, late: 4.6 })], people: { chantal: 'og2:560,138> hidden' }, m: 'r push/phone .0.4 idle/- type .4.2 look ? .0.8 reach .0.4 drink/cakeslice heart .1 look/cakeslice .0.6 drink/cakeslice', chantal: '.2 back carry/cakeslice *36 @662,138 .0.3 push/cakeslice .0.4 idle/- l *56 @540,138 hide' },
      fight: { line: null, things: [pic('postit', 'og2', 716, 104, { depth: 138, late: 9 })], shots: ['og1:150,108,1.8+1.2-7'], people: { chantal: 'og1:120,134>', markus: 'og1:190,134<' }, extras: { me: 'mueller@og1:250,140< hidden' }, m: `r ${LEAVES} .7 ^0,0 back r sit type .1 look ? .0.6 heart`, me: '.1.2 back *24 @156,142 l idle/mug drink/mug .0.8 r *24 @270,140 hide', chantal: 'look/phone ! .0.8 l look sweat .3 r look/phone ... again', markus: 'look/phone ! .0.8 idle/- sweat .1.6 look .1.4 ? again' },
      scare: { line: null, things: [ZOOM('watched', { lasts: 2.6 })], shots: ['og2:470,110,1.9+3-8'], people: { markus: 'og2:462,130>' }, extras: { me: 'mueller@og2:560,138< hidden' }, m: 'r push/phone .0.4 idle/- cheer note .1.4 stand *40 @560,138 hide', me: '.3 back *22 @488,138 l look ? .1.2 *16 @474,132 hide .1.6 back r look ... .1', markus: 'reach sweat .1.8 nod sweat .1.4 look ... .0.8 hide .0.6 back look sweat' },
      snitch: { line: null, shots: ['og4:100,112,1.95+2.2-11'], people: { hrclerk: 'og4:90,132> sit', chantal: 'og4:152,134< hidden', markus: 'og4:172,136< hidden' }, extras: { me: 'mueller@og4:134,138< hidden' }, m: `r type/- .0.6 push .0.5 nod ${LEAVES}`, me: '.2.2 back look .3.4 point .0.8 idle ... .0.8 look sad again', chantal: '.2.2 back sleep sad .1 point .0.6 idle sad .1 again', markus: '.2.2 back sleep .1.8 point .0.6 idle sad .1 again', hrclerk: '.2.4 ~show/paper say:0.8 .0.6 nod/paper .0.8 point/paper say:0.6 .0.6 again' }
    }
  },
  sq_food_bowl_order: {
    line: MARKETING, m: READS, chantal: 'chat/phone heart .0.5 cheer/phone .0.5 chat/phone .0.6 again',
    after: {
      res_joined: { m: 'r push/phone .0.6 look/phone ? .1 look/phone ... .0.8 idle/- type sweat', chantal: 'write/pen .0.8 write/pen heart .0.6 clap/- .0.8 sleep heart' },
      res_declined: { things: [ZOOM('thumbsdown', { lasts: 2.4 })], line: null, view: { x: 640, z: 1.6, y: 104 }, people: { kevin: KEVIN }, m: `r look/phone .0.8 ~shrug push/phone .0.3 stand idle/- *40 @560,138 hide .1.6 back drink/bread *26 @640,138 heart .0.4 *30 @690,132 r sit drink/bread heart .0.8 l push/bread .0.5 r type/-`, kevin: 'type .4.6 r look ! .1.6 whisper .1.6 reach/bread drink/bread heart' },
      res_pizza: { things: [ZOOM('pizzas', { lasts: 4 })], people: { markus: 'og2:560,138> hidden' }, m: 'r look/phone note .0.8 look/phone ! .0.8 look/phone sweat .1.6 push/phone idle/- l look .1 drink/bread heart .0.8 r type/-', chantal: 'chat/phone anger .0.4 chat/phone .0.3 yell/phone anger .0.6 again', markus: '.3 back carry/tupper *30 @658,138 drink/bread .0.6 push/bread .0.6 nod/- drink/bread .0.8 look' }
    }
  },
  sq_food_bowl_delivery: {
    line: null, view: { x: 580, z: 1.85, y: 98 }, things: ['bowl@og1:575,126,136'], m: 'look/bowl ? .0.8 inspect/bowl .0.5 look/bowl ... .0.6 again', chantal: 'cheer/bowl heart .0.4 ~show/bowl .0.5 drink/bowl .0.5 again',
    after: {
      res_hungry: { things: [SCREEN('colours')], extras: { b: 'consultant@og1:630,136< talks' }, m: 'drink/bowl .0.6 nod/bowl .0.8 shiver/- ! sweat .0.8 ~shrug say:0.4 .1 sleep sad', b: 'say:0.8 .0.4 look ? .0.6 say:0.5 .0.8 scratch .0.6 nod push .0.6 look', chantal: 'look .2.4 heart whisper .1.4 nod' },
      secret_kebab: { shots: ['eg:590,112,1.9+1.6-11'], things: ['bowl@og1:560,126,136', 'bowl@og1:575,126,136', thing('foodtruck', 'eg', 640, 139, { depth: 139 })], extras: { me: 'mueller@eg:596,146> hidden', c: 'chantal@eg:500,142> hidden' }, m: 'l look/- .0.3 stand *40 @440,144 hide', me: '.1.6 back reach .0.3 drink/doener heart .0.8 drink/doener heart .0.8 l look/doener ! .2 +ketchup sweat .1.4 ~shrug/doener', chantal: 'look ? .1 stand r *30 @660,140 hide', c: '.4 back idle/bowl look/bowl ... .1.6 ~point/bowl ? .1.4 cross/bowl' },
      bowl_birds: { shots: ['og1:206,108,1.95+1-12'], things: [thing('pic', 'og1', 196, 91, { p: 'pigeon', depth: 90, late: 3 }), thing('pic', 'og1', 214, 91, { p: 'pigeon', depth: 90, late: 4.6 }), thing('pic', 'og1', 226, 91, { p: 'pigeon', depth: 90, late: 5.2 })], people: { egon: 'og1:140,140> hidden' }, extras: { b: 'consultant@og1:246,140<', me: 'mueller@og1:226,134< hidden', c: 'chantal@og1:180,136> hidden' }, m: 'stand idle/bowl *40 @500,142 hide', chantal: 'stand *40 @500,142 hide', me: '.1 back r idle/bowl *30 @212,130 push/bowl .0.4 push/bowl .0.6 idle/bowl look ! .1.6 ~shrug/bowl', c: '.1 back look ! .2 phoneup/phone heart .1 push/bowl .0.6 clap/- heart .1 loop phoneup/phone .1 look .1 again', b: '.4 push/bowl .0.8 push/bowl .0.6 nod/- .1 look', egon: '.5 back look ... .4 look .2 again' }
    }
  },
  sq_kevin_origin_2: {
    people: { kevin: KEVIN }, m: READS, kevin: 'chat/phone .0.5 show/fairylights .0.8 chat/phone .0.6 again',
    after: {
      res_party: { line: null, shots: ['ug:620,100,1.9+1.4-11'], extras: { k: 'kevin@ug:640,132> hidden', t: 'technician@ug:540,136> hidden' }, things: [thing('disco', 'ug', 536, 120, { w: 176, late: 1.4 })], m: 'r look/phone .0.8 ! .0.6 look/phone .5 note .0.6 clap/-', kevin: 'stand *40 @556,130 hide', k: '.1.4 back dance .0.8 phoneup .0.8 dance .2 l look ? .0.6 *30 @606,134 reach/jacket .0.6 carry/jacket nod/jacket', t: '.4.4 back *26 @578,136 look ! .0.8 say:0.6 .0.4 push/jacket .0.8 idle/- look note' },
      res_boring: { things: [thing('glow', 'og2', 596, 112, { w: 36, h: 20, col: '255,80,200', a: 0.35, late: 2.4, depth: 129 })], m: 'r look/phone .0.6 push/phone idle/- type .3 l look .0.8 r type =1 .0.4 =0 .0.4 =1 .0.4 =0 .0.4 ? .0.6 type', kevin: 'look/phone sad .0.6 stand kneel reach/cable .0.6 push/cable .0.8 stand sit type/- =1 .0.4 =0 .0.4 =1 .0.4 =0 .0.4 =1 .0.4 =0 .0.4 =1 .0.4 =0 type' },
      res_blue: { line: null, shots: ['ug:620,100,1.9+1-5'], extras: { k: 'kevin@ug:600,132> hidden' }, things: [thing('glow', 'ug', 536, 60, { w: 176, h: 62, col: '70,130,255', a: 0.3, late: 1, depth: 700 }), ZOOM('temp', { late: 6 })], m: 'r chat/phone .0.4 ! .0.6 look/phone .5.4 look/paper ? .1.4 inspect/paper ... .1 ~shrug', kevin: 'stand *40 @556,130 hide .5 back show/paper *40 @660,138 r ~point/paper say:0.8 note', k: '.1 back phoneup .1 cheer note .0.6 inspect .1 write/pen .0.8' }
    }
  },
  sq_phone_kevin_crypto: {
    line: BASEMENT, things: [SMOKES(1.5)], m: 'r look/phone ? .0.6 l look ! .0.5 r chat/phone sweat .0.5 again', kevin: 'chat/phone .0.4 l look sweat .0.4 r chat/phone .0.5 again',
    nodes: { crypto_confession: { m: 'r look/phone anger .0.8 look/phone .0.6 again', kevin: 'chat/phone sweat .0.4 ~show/phone .0.5 chat/phone .0.5 again' } },
    after: {
      res_ignore: { line: null, things: [...alarmAt(600).map(t => ({ ...t, late: 1.8, lasts: 5 }))], m: 'r push/phone .0.3 idle/- type .1.6 look ? .0.6 shiver sweat .1.4 look ... .1.6 stand *30 @724,128 r reach .0.6 idle look' },
      res_threaten: { line: null, shots: ['ug:640,104,1.8+0.6-1.8', 'og2:330,106,1.9+2.4-5'], things: [thing('dead', 'ug', 596, 0, { n: 3, depth: 124, late: 0.8 }), thing('glow', 'og2', 290, 30, { w: 90, h: 100, col: '255,244,200', a: 0.3, late: 3.2, steady: true, depth: 700 })], extras: { k: 'kevin@og2:560,130> hidden' }, people: { elster: 'og2:344,134<' }, m: 'r chat/phone anger .0.6 push/phone .0.3 idle/- cross .5 look ... .0.8 type', elster: '.3.2 look ! .0.8 inspect .1 look ?', kevin: 'look/phone ! .0.8 push/phone sad .1.4 hide', k: '.7.4 back *22 @600,130 l sit sad chat/phone .0.6 idle/- type sad' },
      res_blackmail: { m: 'r chat/phone money .0.6 look/phone ? .0.8 inspect/phone ... .1 look/phone sad', kevin: 'look/phone ! cheer/phone money .0.6 chat/phone .0.8 idle/- push .0.5 inspect .0.8 again' },
      res_fire: { line: null, shots: ['ug:640,104,1.9+1.4-11'], extras: { me: 'mueller@ug:552,138> hidden *60' }, people: { kevin: 'ug:620,134>' }, things: [thing('smoulder', 'ug', 660, 80, { much: 1, depth: 700 }), thing('fire', 'ug', MELT.x, 118, { w: 14, h: 12, depth: 126, lasts: 4 }), thing('sootmark', 'ug', 656, 117, { depth: 124, late: 2 }), thing('meltedswitch', 'ug', MELT.x, MELT.y, { depth: 125, late: 4 })], m: 'push/phone .0.2 stand *60 @560,138 hide', me: '.1.4 back *60 @598,136 r look ! .1.4 look ... .2 scratch .0.6 inspect/paper ? .1', kevin: 'push/extinguisher .4 idle/extinguisher +powder look/extinguisher ... .1.6 say:0.6 ~point/extinguisher .0.8 sleep/extinguisher sad' }
    }
  },
  sq_phone_ceo_smarthome: {
    line: BOSS, m: READS, wichtig: 'phone/phone .0.5 chat/phone .0.4 yell/phone .0.5 again',
    nodes: { ceo_password: { things: [ZOOM('wifipw', { lasts: 2.6 }), ZOOM('vacview', { late: 2.6 })], m: 'r look/phone note .0.6 idle/- type .1.4 look ? .0.8 type again', wichtig: 'chat/phone sweat .0.6 phone/phone .0.5 again' } },
    after: {
      res_fix: { things: [ZOOM('vacview')], shake: 0.05, m: 'r type .0.8 push .0.5 type .0.8 push .0.5 look zzz .1 type .0.6 push .0.5 nod', wichtig: 'phone/phone .2.4 ! .0.4 nod/phone .0.6 ~thumbs/phone' },
      res_refuse: { line: null, extras: { w: 'wichtig@og2:560,134> hidden' }, m: 'r chat/phone .0.4 push/phone .0.3 idle/- type .1.8 l look ? .0.8 ~shrug .1.4 look ... ', wichtig: 'hide', w: '.1.6 back phone/phone *30 @650,134 say:0.6 ~kick/phone .1.4 show/phone sweat .1.2 phone/phone sad .1 again' },
      robot_name: { m: 'r look/phone .0.6 phone/phone .1.4 heart .1 look/phone ! .0.8 look/phone ? .0.6 again', wichtig: 'yell/phone say:0.8 .0.6 look ! .0.6 cheer/phone heart .0.8 look ? .0.6 l look .0.4 r yell say:0.6 again' },
      robot_sofa: { things: [ZOOM('vacview')], m: 'r type .1 look ! .0.6 cheer note .0.6 type .1 push .0.4 cheer heart .0.6 again', wichtig: 'look/phone ? .1.2 ! .0.4 show/golfcup heart .1 inspect/paper sweat .1' }
    }
  },
  sq_phone_egon_cable: {
    line: { floor: 'og3', x: 832, y: 132, w: 170 }, things: [LINE3()], m: READS, egon: '^-26,0 loop look .0.4 chat/phone .0.5 show/cutters .0.5 again',
    after: {
      res_cut: { things: [LINE3({ lasts: 0.6 }), thing('deskring', 'og2', MUELLER_PHONE.x, MUELLER_PHONE.y, { depth: 137, late: 1.4 })], shake: 0.05, people: { kevin: KEVIN }, m: 'r push/phone .0.3 idle/- .1 look ! .0.6 phone/phone say:0.5 sweat .0.8 look/phone ? .0.6 again', egon: 'push/cutters .0.4 idle/- .0.6 reach/broom .0.4 sweep/broom .1.2 chat/phone .0.6 again', kevin: 'type .3 phone/phone ! say:0.5 sweat .0.8 again' },
      res_tape: { line: null, shots: ['og3:812,94,1.5+1.6-13'], extras: { me: 'mueller@og3:766,132> hidden *50' }, things: [thing('pic', 'og3', 787, 132, { p: 'ladder', big: true, depth: 99 }), LINE3({ lasts: 4.6 }), LINE3({ taped: true, flat: true, late: 4.6 })], m: 'push/phone .0.2 stand *50 @560,138 hide', me: '.1.6 back *40 @795,132 r idle/tape ^29,-10 .0.2 ^29,-20 .0.2 ^29,-31 reach/tape .1 push/tape .0.3 reach/tape .2 idle/- nod .0.4 ^29,-20 .0.2 ^29,-10 .0.2 ^29,0 r look heart', egon: 'idle/- *30 @846,134 l look .4.6 wash nod .0.6 nod .0.8 reach/broom .0.8 push/broom .0.8 idle/- look heart' },
      res_plaster: { things: [thing('plastered', 'og3', 811, 72, { depth: 3, late: 2.2 })], m: 'r look/phone ! .0.6 idle/- type .0.8 look .0.6 write/pen .0.8 look/paper ... .0.6 push/- sweat', egon: 'r reach/bucket .0.6 push/bucket .0.5 reach/- .0.3 wash .0.6 reach/pen .0.6 nod/- .0.6 sweep/broom .1 again' }
    }
  },
  sq_ai_sad: {
    things: [ZOOM('botsad')], m: 'r look ? .0.6 inspect .0.8 look ! .0.6 again',
    after: {
      panic: { things: [ZOOM('botjoke')], m: 'r yell anger .0.5 look ? .0.6 write/pen .1.4 look/paper ... .1 ? .0.6 look/- sweat .0.8 type' },
      saved: { things: [ZOOM('bothappy', { lasts: 2.4 })], extras: { h: 'holger@og2:636,140>' }, m: 'r type .0.8 nod .0.6 type .1.2 l ~point say:0.6 .1.4 r nod heart type', h: 'look/paper .2.8 ? .0.6 raise sweat .0.4 ~shrug say:0.6 idle/-' },
      doom: { things: [ZOOM('nosignal', { lasts: 2.2 })], extras: { j: 'security@og2:560,134> hidden', d: 'dpo@og2:540,140> hidden' }, m: 'r push .0.5 look .0.5 sleep .1 l look ! .0.5 shiver sweat .1.6 ... ~shrug say:0.5 .1 again', j: '.1.6 back *34 @654,134 r look .0.6 say:0.6 .0.8 nod .0.8 say:0.5 .1.4 loop look .1.4 nod say:0.5 again', d: '.2 back *34 @624,142 loop write/pen .1 look/paper .0.6 again' }
    }
  },
  sq_elster_cat_1: {
    m: READS, line: { floor: 'og1', x: 590, y: 136, w: 100 }, elster: 'l chat/phone .0.5 r look sweat .0.4 l chat/phone .0.5 again', extras: { a: 'cfo@og1:610,139< sit talks' }, a: 'say:1 ~point/paper .0.6 look/paper .0.5 again',
    after: {
      help_cat: { things: [ZOOM('cat', { late: 0.8 })], m: 'r idle/- type .1 push .0.4 look heart .0.8 inspect .1.4 =-3 sweat .1 push .0.4 =0 look ...', elster: 'look/phone .1.6 ! .0.3 sleep/phone heart .0.6 push/phone idle/-' },
      deny_cat: { m: 'r push/phone .0.4 cross/- .1 look ... .0.6 type', elster: 'look/phone ! .0.6 shiver/phone anger .0.6 push/phone .0.3 cross/- anger' },
      troll_cat: { things: [ZOOM('catfood')], m: 'r idle/- type .0.5 push .0.3 push .0.3 look note .1.4 look/phone ! .0.8 sweat push/phone .0.4 idle/- l look', elster: 'look/phone .0.8 sleep/phone heart .0.6 cheer/phone heart .0.6 push/phone idle/-' }
    }
  },

  // ---------- family, and whoever else has the number ----------
  sq_mom_help: {
    line: ELSEWHERE, things: [LOWDESK('popups')], extras: { s: 'mama@og3:638,132> sit call rings' }, m: 'r look/phone .0.4 ! .0.4 shiver/phone .0.3 chat/phone .0.5 again', s: 'call ? .0.6 look .0.4 chat/phone .0.6 call/- .0.4 again',
    after: {
      pull_plug: { things: [LOWDESK('popups', { lasts: 3.4 }), LOWDESK('off', { late: 3.4 })], m: 'r look/phone .1.6 ? .0.8 look/phone sweat .1.2 cheer/phone heart .0.8 look/phone ... .0.6 again', s: 'push stand kneel push/cable .0.6 look/cable ? .0.6 push/cable .0.6 look/cable ? .0.6 push/cable .0.6 stand show/cable say:0.4 cheer/cable heart .0.8 show/cable ?' },
      warn: { m: 'r phone/phone .0.6 look/phone anger .0.5 phone/phone say:0.8 sweat .0.8 look/phone .0.6 phone/phone anger .0.8 again', s: 'call .0.3 nod heart .0.6 look/papers .0.8 call/- say:0.6 cheer .0.4 again' },
      ignore: { things: [LOWDESK('popups')], m: 'r push/phone .0.4 idle/- type .1.6 look/phone ! .0.6 shiver/phone sad .0.8 phone/phone ... again', s: 'call nod .0.4 push .0.4 push .0.4 call note .0.6 look/paper ? .0.6 look/paper heart again' },
      bsi: { things: [LOWDESK('popups', { lasts: 1.6 }), LOWDESK('off', { late: 1.6 })], extras: { n: 'sonntag@og3:580,136> hidden' }, line: { floor: 'og3', x: 620, y: 132, w: 110 }, m: 'r look/phone .1 cheer/phone note .1 look/phone ? .0.8 chat/phone sweat .0.6 look/phone ! .0.8 sleep/phone', s: 'call say:0.6 .0.4 look ! .0.4 clap/- heart .0.8 chat/phone .0.4 ~show/phone say:0.6 again', n: '.3 back *30 @606,136 look ! .0.5 clap .0.5 chat/phone .0.8 heart again' }
    }
  },
  sq_mom_printer: {
    line: { floor: 'og3', x: 640, y: 134, w: 90 }, extras: { s: 'mama@og3:616,138> rings' }, things: [PRINTER({ shakes: true })], m: 'r look/phone .0.5 sleep/phone ... .0.6 chat/phone .0.5 again', s: 'chat/phone .0.5 push .0.3 push .0.3 ? chat/phone .0.5 again',
    nodes: { help: { things: [PRINTER({ shakes: true }), thing('smoulder', 'og3', 656, 118, { much: 0.4, late: 1, depth: 700 })], m: 'r phone/phone say:0.5 sweat .0.5 sleep/phone .0.4 phone/phone .0.4 again', s: 'phone/phone ! .0.4 shiver/phone .0.4 push/cable .0.4 phone/phone .0.4 again' } },
    after: {
      good_son: { things: [PRINTER({ feeds: true, late: 2 }), PRINTER({ lasts: 2 })], people: { kevin: KEVIN }, extras: { d: 'neighbour@og3:634,140>', h: 'holger@og2:640,140>' }, m: 'r phone/phone say:0.5 .1 look/phone sweat .0.8 phone/phone ! .0.4 cheer/phone heart .0.8 clap/-', s: 'look .2 ! .0.4 show/paper .0.3 cheer/paper heart .0.4 clap/-', d: 'phone/phone .0.6 push/- .0.4 phone/phone .1 cheer/- heart .0.8 clap', kevin: 'type .2.8 r cheer heart .0.6 clap', h: 'look .2.8 clap heart' },
      bad_son: { extras: { h: 'holger@og2:640,140> look' }, things: [PRINTER(), pic('cakeslice', 'og2', 698, 117, { depth: 137, late: 6.4 })], m: 'r look/phone .1 sad .0.6 look/phone .1 sad l look .0.6 r chat/phone .0.8 look/phone heart .1 idle/-', s: 'look/phone ... .0.6 sad chat/phone .0.8 sleep', h: 'look/cakeslice .3 r look/cakeslice ? .1.6 *30 @662,140 push/cakeslice .0.4 idle/- nod' },
      plug: { things: [PRINTER({ led: '#3a3f48', late: 0.8 }), PRINTER({ shakes: true, lasts: 0.8 })], extras: { d: 'neighbour@og3:638,132> sit' }, m: 'r look/phone .1.2 ? .0.8 inspect/phone heart .1 idle/- type', s: 'kneel push/cable .0.5 stand show/cable .0.3 cheer/- .0.6 phoneup/phone .0.8 heart', d: 'look .0.8 write/pen .0.8 look .0.6 write/pen .0.8 again' },
      ignore: { things: [PRINTER(), thing('smoulder', 'og3', 656, 118, { much: 0.8, depth: 700 })], m: 'r push/phone .0.4 idle/- type .1.2 look/phone ! .0.8 look/phone sad .0.8 ~thumbs/phone', s: 'show/cake ? .0.6 phoneup/phone .0.5 sad chat/phone .0.6 drink/bowl again' }
    }
  },
  sq_phone_mom_printer: {
    line: { floor: 'og3', x: 640, y: 134, w: 90 }, extras: { s: 'mama@og3:616,138> rings' }, m: 'r look/phone .0.6 sleep/phone ... .0.6 look .0.4 look/phone .0.6 again', s: 'chat/phone heart .0.8 look/phone .0.6 again',
    after: {
      res_mom_honest: { extras: { h: 'holger@og2:640,140< sleep' }, m: 'r phoneup/phone .0.8 push/phone .0.8 look/phone ? .0.6 l look sweat .0.8 r chat/phone .0.8 look/phone heart', h: 'sleep zzz .3 again', s: 'look/phone ? .1.2 ! .0.4 chat/phone .0.8 show/frame heart .0.8 push/frame .0.4 idle/- nod' },
      res_mom_cringe: { shots: ['og5:734,108,1.9+1.4-6'], extras: { me: 'mueller@og5:748,126< sit hidden' }, people: { wichtig: 'og5:640,134> hidden' }, m: `r ${LEAVES} .5 ^0,0 back r sit look/phone heart .1 look/phone ? .0.8`, me: '.1.4 back selfie/phone .0.6 cheer/phone .0.6 selfie/phone .0.8 l look sweat .0.6 stand r *56 @700,134 hide', s: '.6 look/phone ! .0.4 cheer/phone heart .0.6 phone/phone say:0.8 cheer/phone again' },
      res_mom_later: { extras: { d: 'neighbour@og3:638,132> sit', h: 'holger@og2:640,140>' }, m: 'r idle/- type .1 look/phone ? .0.8 inspect/phone heart .1.4 push/phone .0.4 ~show/phone', s: 'cheer heart .1.4 again', d: 'phone/phone .1.4 say:0.4 again', h: 'look/paper .3 r look ? say:0.5 .1' }
    }
  },
  sq_phone_doctor_back: {
    m: 'r look/phone ? .0.6 shiver sad .0.6 look/phone .0.5 again',
    after: {
      res_physio: { things: [ZOOM('physio', { lasts: 2 })], people: { kevin: KEVIN, wichtig: 'og2:540,134> hidden' }, m: 'r look/phone .0.8 idle/- stand look .1 l look ? .0.4 r sit type .0.8 stand look .1.4 l nod .0.8 r sit type', kevin: 'type .1.4 stand r look ? .1 sit type .0.8 stand look .1.4 nod .0.8 sit type', wichtig: '.4 back *26 @570,136 look ? .0.6 nod .0.6 l *26 @530,134 hide' },
      res_angry_doc: { m: 'r look/phone .0.6 idle/- stand bent look ! .0.8 inspect ... .0.8 stand =3 sit shiver sweat .0.5 type .0.6 shiver sad .0.5 type' },
      res_doc_stand: { people: { wichtig: 'og2:540,134> hidden' }, m: 'stand r bent type .0.8 look ? .0.6 type sweat .0.8 l look .0.4 say:0.4 ~cross .0.6 r type again', wichtig: '.1.6 back *20 @606,134 look ? say:0.5 .1 look ... .0.8 l *24 @540,134 hide' }
    }
  },
  sq_phone_dentist: {
    m: 'r look/phone ? .0.6 sleep/phone .0.5 look/phone .0.6 again', line: ELSEWHERE, extras: { d: 'sarah@og3:638,132> sit call rings' }, d: 'call say:0.8 look/paper .0.6 ... call/- again',
    after: {
      res_expensive: { things: [ZOOM('invoice', { lasts: 2 })], m: 'r look/phone sad .1.2 idle/- wash .0.6 cheer .0.4 phone/phone ! .0.4 say:0.8 sweat .0.8 nod/phone .0.8 again', d: 'call .1.8 say:1 .0.4 say:0.8 nod heart again' },
      res_psycho: { m: 'r look/phone ? .0.8 chat/phone .0.8 look/phone ... .1.4 look/phone sweat .0.6 idle/- type', d: 'look/phone .1.2 ! .0.6 write/pen .0.8 look/paper sad .0.6 nod' },
      res_dent_old: { things: [pic('certificate', 'og2', 712, 84, { depth: 3, late: 3 })], line: null, people: { wichtig: 'og2:540,134> hidden', kevin: KEVIN }, m: 'r look/phone ! .0.6 look/phone heart .0.8 idle/- stand reach/paper .0.6 push/paper .0.5 idle/- look heart .0.8 sit cross', kevin: 'type .4 r look ! .0.6 l type sweat', wichtig: '.4 back *26 @640,134 look ? .0.8 say:0.6 .0.6 l *40 @540,134 hide' }
    }
  },
  sq_phone_landlord: {
    m: 'r look/phone ? .0.6 look/phone sweat .0.5 again', line: ELSEWHERE, extras: { k: 'neighbour@og3:638,132> sit' }, k: 'chat/phone .0.5 yell/phone anger .0.6 chat/phone .0.5 again',
    after: {
      res_landlord_sad: { line: { floor: 'og3', x: 620, y: 132, w: 110 }, extras: { l: 'sonntag@og3:588,136>' }, m: 'r idle/- type .0.8 push .0.6 sleep sad .1 look/phone ? .0.8 idle/- type push .0.4 nod heart', k: 'nod/phone .2.2 chat/phone sweat .0.6 look .0.4 chat/phone again', l: '.2.2 look ? .0.6 say:0.6 ~point .0.8 cross again' },
      res_landlord_mad: { m: 'r chat/phone .0.6 ~show/phone .0.8 look/phone ? .1.4 look/poster note .0.8 ~thumbs/poster', k: 'look/phone ? .0.8 inspect/folder .0.8 push/folder .0.6 write/pen .0.8 push/poster .0.6 idle/- nod' },
      res_landlord_log: { line: null, m: 'r inspect/phone .1 look/phone ... .1.4 look/phone sad .1 look/phone heart .1 idle/- type .0.6 push .0.4 nod heart' }
    }
  },
  sq_phone_ex_gf: {
    m: 'r look/phone ! .0.6 look/phone sad .0.6 again', things: [ZOOM('penguins')], line: ELSEWHERE, extras: { x: 'lady@og3:638,132> sit' }, x: 'chat/phone .0.8 look/phone .0.8 again',
    after: {
      res_ex_shame: { things: [], m: 'r idle/- type .1 write/pen .0.8 look/paper nod .0.8 drink/mug .0.6 look/phone ? .0.8 ... .1 l look', x: 'nod/phone .1 look/phone heart .0.8 push/phone idle/-' },
      res_ex_rage: { things: [ZOOM('penguins', { lasts: 3.6 }), ZOOM('offline', { late: 3.6 })], m: 'r chat/phone anger .0.6 write/pen .0.8 ~show/paper .0.6 look/phone ? .1.6 look/phone ! sad .1 idle/- type', x: 'look/phone anger .0.6 write/pen .0.8 chat/phone .0.6 push/phone .0.5 cross/- anger' },
      res_ex_rename: { things: [ZOOM('penguins', { lasts: 2.4 })], m: 'r look/phone ... .1 idle/- type .1 look/phone ? .0.8 type/- .1 look/phone heart .1 idle/-', x: 'chat/phone .1.4 look/phone .0.8 chat/phone note .1.2 look/phone heart again' }
    }
  },
  sq_phone_recruiter: {
    m: 'r look/phone ? .0.8 inspect/phone ... .0.8 again', line: ELSEWHERE, extras: { r: 'hipster@og3:638,132> sit' }, r: 'chat/phone note .0.6 cheer/phone .0.5 again',
    after: {
      res_rec_joke: { things: [ZOOM('fruit', { lasts: 3 })], line: null, shots: ['og1:664,108,1.9+4-6'], people: { elster: 'og1:664,132> sit' }, extras: { me: 'mueller@og1:580,136> hidden' }, m: `r look/phone note .0.8 chat/phone .0.8 inspect/phone ! .0.6 ${LEAVES}`, me: '.4 back idle/paper *30 @632,136 push/paper .0.5 idle/- ~shrug .0.6 l *30 @570,136 hide', elster: 'type .1.4 look/paper .1 inspect/paper ... .1 look/paper ?' },
      res_rec_own: { line: null, people: { gabi: 'og2:540,134> hidden' }, m: 'r chat/phone .0.8 look/phone ? .0.6 idle/- +tie push .0.4 look heart .1 l look .0.6 ~shrug sweat .1 r type', gabi: '.2.6 back *30 @646,136 look ? say:0.6 .1 cross ? .1 l *30 @540,134 hide' },
      res_rec_block: { line: null, extras: { h: 'holger@og2:640,140>' }, m: 'r push/phone anger .0.6 chat/phone .0.8 look/phone ? .1.2 ! .0.6 l look sweat .1 r look/phone ...', h: 'look/bread .1 drink/bread note .1 again' }
    }
  },
  sq_phone_gym: {
    things: [ZOOM('gym')], m: 'r look/phone ! .0.6 look/phone ? .0.6 again', line: { floor: 'ug', x: 330, y: 134, w: 90 }, extras: { t: 'fixer@ug:320,136>' }, t: 'chat/phone .0.6 cheer/phone .0.6 again',
    after: {
      res_gym_cry: { things: [], m: 'r look/phone .0.8 sad inspect/phone .1.4 chat/phone .0.8 look/phone heart .1 idle/- sleep', t: 'reach .0.5 show/towel .0.6 look/chocolate ? .0.6 inspect/paper ... .1 reach/paper .0.6 push/paper .0.4 idle/- nod' },
      res_gym_angry: { things: [ZOOM('gym', { lasts: 1.6 })], m: 'r look/phone ! .0.6 write/pen .1 look/paper anger .0.8 idle/- sad .1.2 look/phone ? .0.8 sleep/phone', t: 'chat/phone ~thumbs/phone heart .1.8 clap/- .0.6 push/key .0.6 cheer/- again' },
      res_gym_stairs: { line: null, things: [], shots: ['og2:330,106,1.9+1.4-9'], people: { egon: 'og2:280,136> hidden' }, extras: { me: 'mueller@og2:380,134< hidden' }, m: `r ${LEAVES}`, me: '.1.4 back *30 @350,134 l phoneup/phone .1 look/phone .0.4 phoneup/phone .0.6 l look ! .0.8 cheer/phone sweat .0.8 r *40 @450,136 hide', egon: '.3.4 back look ? .1.2 cross .2 *24 @324,134 bent push/tape .0.8 push/tape .0.6 stand idle/- nod' }
    }
  },
  sq_phone_chantal_home: {
    m: READS, line: { floor: 'eg', x: 790, y: 150, w: 100 }, extras: { c: 'chantal@eg:780,152> chat/phone' }, things: [pic('bag', 'eg', 800, 150, { depth: 151 })], c: 'chat/phone .0.5 look/phone sad .0.5 chat/phone .0.6 again',
    after: {
      res_chan_mad: { people: { wichtig: 'og2:540,134> hidden' }, m: 'r push/phone .0.3 idle/- type .1 look ... .1.6 l look .0.6 ~shrug say:0.6 .0.8 r type', c: 'chat/phone anger .0.5 yell/phone anger .0.6 r *30 @980,154 hide', wichtig: '.2 back idle/paper *30 @646,134 look/paper ? say:0.6 .1.4 write/pen .0.8 l *30 @540,134 hide' },
      res_chan_happy: { m: 'r push/phone .0.3 idle/- type .1.4 look ? .0.6 scratch .0.6 push sweat .0.8 look/phone ! .0.6 sleep/phone', c: 'cheer/phone heart .0.6 dance .1 chat/phone .0.6 r *40 @980,154 hide' },
      res_chan_check: { m: 'r chat/phone .0.8 look/phone ... .0.8 chat/phone .0.8 look/phone ! .0.6 heart .1 idle/- type', c: 'look/phone anger .0.6 ~show/phone .0.6 chat/phone sad .1 look ... .0.6 chat/phone heart .1 cheer/phone note again' }
    }
  },
  sq_phone_ebay: {
    m: 'r look/phone ? .0.6 look/phone ... .0.6 again', line: ELSEWHERE, extras: { k: 'kowalski@og3:638,132> sit' }, k: 'inspect/router .0.8 chat/phone .0.6 again',
    after: {
      res_ebay_mad: { extras: { h: 'holger@og2:640,140>' }, m: 'r push/phone .0.6 idle/- type .0.8 look/phone ! .0.8 look/phone sad .0.8 l ~show/phone .1 look anger', h: 'look/paper .2.8 inspect/phone .0.8 ~cross say:0.5 .0.8 look', k: 'nod/phone .0.6 chat/phone .1 ... idle/-' },
      res_ebay_sad: { m: 'r chat/phone .0.8 look/phone ? .0.6 chat/phone .0.8 write/pen .0.6 chat/phone sweat .0.6 look/phone heart .0.8 ? again', k: 'stand kneel push/cable .0.5 look ? .0.5 push/redcable .0.5 look ? .0.6 stand sit chat/phone heart .0.8 cheer/phone' },
      res_ebay_ignore: { line: { floor: 'og3', x: 620, y: 132, w: 110 }, things: [thing('pic', 'og3', 590, 140, { p: 'toycar', depth: 142, way: [[0, 566], [5, 664], [5.1, 566], [10, 664]] })], m: 'r look/phone .1.6 heart .1.2 look/phone .1.2 bent reach .0.6 sit show/router .0.8 write/pen .0.8 heart', k: 'stand look .1.4 cheer .1 crouch look heart again' }
    }
  },
  sq_phone_property: {
    m: 'r look/phone ? .0.6 look/phone ... .0.6 again', things: [ZOOM('water')],
    after: {
      res_prop_happy: { things: [], shots: ['washroom:170,110,2.1+1.4-10'], people: { elster: 'washroom:110,124> hidden' }, extras: { me: 'mueller@washroom:194,126< hidden' }, m: `r look/phone .0.4 heart ${LEAVES}`, me: '.1.4 back wash heart .1.2 look heart .0.8 wash note .1.4 look ! .0.6 idle sweat .1', elster: '.3.8 back *40 @168,126 r reach .0.6 idle/- ... .0.6 write/pen .1 look/paper' },
      res_prop_mad: { things: [ZOOM('fax', { late: 5.6 })], shots: ['ug:820,104,1.9+1.4-4'], extras: { me: 'mueller@ug:790,132> hidden' }, m: `r look/phone anger ${LEAVES} .4 ^0,0 back r sit look/paper .0.8 ? sad .0.8`, me: '.1.4 back reach .0.5 push/cable .0.5 idle/- look/paper ? .0.6 look/pinksheet ... .0.8 push/paper .0.6 idle/-' },
      res_prop_bugs: { things: [], people: { kevin: KEVIN, egon: 'og2:636,140> look' }, m: 'r inspect/phone ? .0.8 l ~show/phone say:0.5 .1.6 r type/- .1.2 look ! .0.6 cheer note', kevin: 'type .1 stand *36 @662,140 r inspect ! .0.8 ~point say:0.6 .1.6 look', egon: 'look .1.6 nod say:0.5 heart .1.4 ~shrug look' }
    }
  },
  sq_crypto_kai: {
    m: 'r look/phone .0.5 ? .0.5 ... .0.5 again', line: SALES, extras: { k: 'salesman@og1:800,136>' }, k: 'chat/phone money .0.6 cheer/phone .0.5 again',
    nodes: { scam: { m: 'r look/phone .0.8 scratch/phone ? .0.5 again', k: '~show/phone say:0.6 .0.4 ~point .0.5 cheer/phone money again' } },
    after: {
      block: { line: null, shots: ['og2:150,108,1.9+3.6-7'], extras: { me: 'mueller@og2:164,132< hidden', k2: 'salesman@og2:210,136< hidden' }, m: `r push/phone .0.6 idle/- type .1 r look ... .1 ${LEAVES}`, me: '.3.6 back drink/mug .1.6 look/mug ? .0.6 push/coins .0.6 idle/mug sad', k: 'hide', k2: '.4 back *30 @190,134 say:0.6 ~point heart .1 reach .0.5 look/coins note .0.4 r *40 @300,136 hide' },
      loss: { line: null, shots: [{ floor: 'og1', x: 806, y: 108, z: 1.9, at: 3.4, secs: 8, empty: true }], extras: { me: 'mueller@og1:740,136> hidden' }, m: `r push/phone .0.5 look/phone heart .1 look/phone ? .0.8 ! ${LEAVES}`, me: '.3.4 back *40 @800,138 look ? .0.6 l look .0.4 r look ! .0.6 reach .0.4 inspect/paper .1 sad .0.8 sleep/paper', k: 'hide' },
      funny: { line: null, extras: { h: 'holger@og2:640,140> look/bread' }, people: { markus: 'og2:540,136> hidden' }, m: 'r look/phone .0.4 cheer/phone note .0.5 clap/- note .0.5 shiver .0.6 shiver ! .0.8 sleep .0.8 l look sweat .0.6 push/money', h: 'look/bread .1.6 look ! .0.3 *40 @666,140 push .0.3 push .0.4 idle/- look ?', markus: '.4 back *30 @600,138 look anger say:0.6 ~show say:0.6 .0.6 reach nod' },
      kai_moon: { line: null, extras: { k2: 'salesman@og2:540,136> hidden' }, m: 'r chat/phone .0.6 idle/- type .1.6 write/pen .0.8 ~point/pen say:0.5 .0.6 look/paper ? .1.4 again', k: 'hide', k2: '.1.4 back carry/stool *30 @664,138 push/stool .0.3 idle/- look .0.8 write/pen .0.6 look/paper ? .0.8 look/paper ... .1 sad push/paper .0.6 idle/- say:0.6 .2 loop look .1.6 say:0.6 again' }
    }
  }
});
