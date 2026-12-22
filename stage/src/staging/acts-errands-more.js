import { alarmAt, thing } from './acts-kit.js';
import { BIGBOX, MINDCORNER, pic, THERMO, TRAP, ZOOM } from './errand-things.js';
import { worded } from './words.js';
import { MELT } from '../art/rack-left.js';
import { CAKE } from '../art/ground-left.js';
import { EGON_CABLE, FLOOR_CABLE, HEATERS, HEATER_Y, LAVA, ROOT_NOTE, ROUTERS, ROUTER_WALL } from '../art/third-left.js';

// the birthday cake on the reception's counter (sq_bday_1, sq_bday_2b)
const CAKED = (o = {}) => pic('pinkcake', 'eg', CAKE.x, CAKE.y, { depth: 141, ...o });

// The rest of the sidequests (see acts-errands.js): the chats, the copier in
// its box, the fire door and the case of the washroom.
// the chairs brought into the meeting room for an audience: two rows that
// face the screen from either side of the table (the table seats four)
const AUDIENCE = [508, 530, 632, 654].map((x, i) => thing('seat', 'og1', x, 142, { dir: i < 2 ? 1 : -1, depth: 141.5 }));


/** Purchasing's three routers in tinfoil (art/third-left.js), in the scene
 *  that follows path_folie_bleibt and takes its place; `o(i, r)` adds to each. */
const FOILED = (o = () => ({})) => ROUTERS.map((r, i) => thing('foil', 'og3', r.x, r.y, { w: r.w, h: r.h, depth: 134, replaces: 'path_folie_bleibt', ...o(i, r) }));
export const ACTS_ERRANDS_MORE = worded({
  // ---------- the chats, second part ----------
  sq_salary_leak: {
    people: { kevin: 'og2:600,130> sit' }, m: 'r look/phone ! .0.6 l look .0.5 r chat/phone ? .0.6 again', kevin: 'type .1 drink/can .0.6 type .1 again',
    nodes: { proof: { things: [ZOOM('payslip')], m: 'r look/phone ! .0.8 l look anger .0.6 r look/phone .0.6 again' } },
    after: {
      ignore: { things: [], m: 'r push/phone .0.3 idle/- sleep heart .0.8 type', kevin: 'type .0.8 drink/can note .0.6 type' },
      loot_it: { things: [ZOOM('payslip', { lasts: 2 })], m: 'r chat/phone .0.8 l look anger .1 r type .0.4 sweat anger .0.8 type', kevin: 'type .1.2 r look ? .0.5 type .0.6 drink/can' }
    }
  },
  sq_chantal_help: {
    line: { floor: 'og1', x: 150, y: 132, w: 90 }, m: 'r look/phone ? .0.6 chat/phone ... .0.6 again', chantal: 'chat/phone .0.5 ~show/phone .0.4 sad chat/phone .0.5 again',
    nodes: { deal: { m: 'r chat/phone money .0.6 look/phone .0.6 again', chantal: 'look/phone anger .0.5 chat/phone .0.6 again' } },
    after: {
      like: { things: [ZOOM('likes')], m: 'r chat/phone .0.4 push/phone .0.3 chat/phone heart .0.8 idle/- type', chantal: 'look/phone ! cheer/phone heart .0.6 clap/-' },
      ignore: { line: null, shots: ['og2:440,110,1.9+1.6-5'], people: { wichtig: 'og2:400,136>' }, m: 'r push/phone .0.3 idle/- type .1.6 l look ! .0.6 r type .0.6 sleep', wichtig: '.1.4 *40 >30 yell anger say:0.8 ~kick .0.3 yell say:0.6 l *40 @338,122 hide' },
      info_win: { things: [ZOOM('watchlist')], m: 'r look/phone ! .0.6 cheer/phone money .0.6 look/phone heart', chantal: 'look/phone heart .0.4 cheer/phone .0.6 chat/phone' }
    }
  },
  sq_kevin_origin_2: {
    people: { kevin: 'og2:600,130> sit' }, m: 'r chat/phone .0.6 l look ? .0.5 r chat/phone .0.6 again', kevin: 'chat/phone .0.5 show/cable .0.5 chat/phone .0.6 again',
    nodes: {
      rgb_yes: { m: 'r chat/phone note .0.6 look/phone .0.6 again', kevin: 'cheer/cable note .0.5 chat/phone .0.6 again' },
      rgb_no: { m: 'r chat/phone .0.4 ~cross .0.6 look/phone .0.6 again', kevin: 'look/phone sad .0.6 chat/phone .0.6 again' },
      rgb_blue: { m: 'r chat/phone .0.6 look/phone idea .0.6 again', kevin: 'look/phone ! cheer/phone idea .0.5 chat/phone .0.5 again' }
    },
    after: {
      res_party: { holds: 9, shots: ['ug:620,100,1.9+1.4-7'], extras: { k: 'kevin@ug:640,132> hidden' }, things: [thing('disco', 'ug', 536, 120, { w: 176, late: 1.4 })], m: 'r look/phone .0.8 ! .0.6 look/phone .5 note .0.6 clap/-', kevin: 'stand *40 @556,130 hide', k: '.1.4 back dance .0.8 phoneup .0.8 dance .0.6 again' },
      res_boring: { things: [thing('glow', 'og2', 596, 112, { w: 36, h: 20, col: '255,80,200', a: 0.35, late: 2.4, depth: 129 })], m: 'r look/phone .0.6 l look .0.6 r nod .0.4 type', kevin: 'look/phone sad .0.6 stand kneel reach/cable .0.6 push/cable .0.8 stand sit sad .0.6 type' },
      res_blue: { holds: 9, shots: ['ug:620,100,1.9+1-6'], extras: { k: 'kevin@ug:600,132> hidden' }, things: [thing('glow', 'ug', 536, 60, { w: 176, h: 62, col: '70,130,255', a: 0.3, late: 1, depth: 700 }), ZOOM('temp', { late: 6 })], m: 'r chat/phone .0.4 ! .0.6 look/phone .5.4 ... .0.6 ~shrug', kevin: 'stand *40 @556,130 hide', k: '.1 back phoneup .1 cheer note .0.6 phoneup .1 again' }
    }
  },
  sq_prince_return: {
    m: 'r look/phone ! .0.5 shiver/phone .0.4 look/phone sweat .0.6 again',
    nodes: {
      return_money: { things: [ZOOM('transfer')], m: 'r push/phone .0.6 look/phone .0.6 sleep/phone sad .0.8 again' },
      keep_money: { holds: 6, shots: ['eg:760,120,1.7+0.8-5'], things: [thing('van', 'eg', 680, 152, { col: '#1d2028', stripe: '#1d2028', label: '', depth: 152, late: 0.4, way: [[0.4, 560], [2.2, 700]] })], m: 'r look/phone ! .0.6 r look ? .0.8 shiver sweat .0.6 again' },
      troll_prince: { m: 'r chat/phone note .0.5 cheer/phone .0.5 look/phone ! .0.5 again' }
    },
    after: {
      res_returned: { things: [], m: 'r chat/phone .0.6 push/phone .0.3 idle/- sleep .0.6 cross heart' },
      res_kept: { shots: ['eg:720,120,1.7+0.4-4'], things: [thing('van', 'eg', 700, 152, { col: '#1d2028', stripe: '#1d2028', label: '', depth: 152 })], dark: { og2: [0, 1] }, m: 'r push/phone .0.3 idle/- huddle shiver sweat .0.8 again' }
    }
  },
  sq_team_gossip_1: {
    people: { kevin: 'og2:600,130> sit' }, m: 'r look/phone .0.5 cheer/phone .0.4 look/phone .0.6 again', kevin: 'chat/phone .0.4 cheer/phone note .0.5 chat/phone .0.5 again',
    nodes: { join_in: { things: [ZOOM('meme')], m: 'r chat/phone .0.4 cheer/phone note .0.6 look/phone .0.6 again', kevin: 'look/phone ! cheer/phone .0.4 wash/- .0.4 chat/phone .0.5 again' } },
    after: {
      ignore: { things: [], m: 'r push/phone .0.3 idle/- type .1 look ... .0.6 type', kevin: 'chat/phone .0.8 l look sad .0.4 r chat/phone' },
      warn: { m: 'r chat/phone .0.5 push/phone .0.3 idle/- type .0.6 nod', kevin: 'look/phone ? .0.6 chat/phone .0.6 r look .0.4 l chat/phone note .0.6' },
      meme_like: { people: { wichtig: 'og2:560,134>' }, m: 'r push/phone .0.3 cheer/phone note .0.4 wash/- .0.6 clap note .0.8 l look ! .0.3 r type sweat .0.8 type', wichtig: '*24 @670,134 r look ? .1.4 cross .1 ? .0.8' }
    }
  },
  sq_team_gossip_2: {
    m: 'r look/phone ! .0.6 shiver/phone sweat .0.5 look/phone .0.6 again', line: { floor: 'og5', x: 748, y: 126, w: 90 }, wichtig: 'phone/phone .0.6 cross/phone .0.6 again', people: { wichtig: 'og5:748,126< sit' },
    after: {
      lie: { line: null, extras: { w: 'wichtig@og2:604,134>' }, m: 'r chat/phone .0.4 push/phone .0.6 l look ! .0.4 ~show say:0.6 sweat ~point say:0.6 shiver .0.4 push/phone idle/- sad', wichtig: 'hide', w: '*30 @666,134 r ~point say:0.6 .0.6 ~cross .0.4 point/- say:0.6 cross .1' },
      sorry: { m: 'r chat/phone .0.6 push/phone .0.4 idle/- type sweat .1 type', wichtig: 'phone/phone .0.4 nod/phone .0.6 r look .1 ...' }
    }
  },
  sq_betting_pool: {
    m: 'r look/phone .0.6 note .0.6 chat/phone .0.6 again', line: { floor: 'og3', x: 556, y: 132, people: 1 }, extras: { j: 'salesman@og3:556,132> sit' }, j: 'chat/phone .0.5 cheer/phone .0.5 chat/phone .0.6 again',
    after: {
      bet_placed: { things: [ZOOM('ticker', { late: 1.6 })], m: 'r chat/phone .0.6 push/phone .0.6 type .0.6 look/phone .0.6 type .0.4 look/phone again', j: 'chat/phone .0.4 write/paper money .0.6 ~thumbs/paper' },
      bet_chat: { m: 'r chat/phone .0.6 ~show .0.4 chat/phone .0.6 ~point .0.4 chat/phone note .0.6 again', j: 'chat/phone .0.6 ~cross/phone .0.4 chat/phone .0.6 ~show/phone .0.4 again' },
      snitch: { line: { floor: 'og3', x: 556, y: 132, people: 1 }, m: 'r chat/phone .0.4 push/phone .0.4 idle/- type .1 nod', j: 'chat/phone .1 look/phone ! .0.4 yell anger .0.5 r look anger .0.8 cross' }
    }
  },
  sq_gabi_sick: {
    things: [ZOOM('lake')], m: 'r look/phone ? .0.6 look/phone note .0.6 again',
    after: {
      encourage: { things: [], shots: ['og2:440,110,1.9+1.4-5'], people: { wichtig: 'og2:400,136>' }, m: 'r chat/phone .0.4 push/phone .0.3 idle/- type .1.4 l look ! .0.5 r type sweat', wichtig: '.1.2 *36 >24 yell anger say:1 ~point/phone say:0.6 l look .0.3 r look .0.3 *36 @338,122 hide' },
      warn: { things: [ZOOM('lake', { lasts: 1.4 }), ZOOM('erased', { late: 1.4 })], m: 'r chat/phone .0.6 look/phone .0.8 heart push/phone .0.3 idle/- type' },
      blackmail: { things: [ZOOM('lake', { lasts: 1.2 }), ZOOM('muffin', { late: 1.6 })], m: 'r chat/phone money .0.6 look/phone ! .0.4 ~shrug .0.4 look/phone heart .0.6 type' }
    }
  },
  sq_teams_ceo_panic: {
    line: { floor: 'og1', x: 580, y: 130, w: 120 }, things: [thing('slide', 'og1', 560, 82, { s: 'wifemsg', depth: 1 })], extras: { a: 'investor@og1:550,139> sit', b: 'investor@og1:610,139< sit' }, m: 'r look/phone ! .0.5 shiver/phone .0.4 chat/phone sweat .0.5 again', wichtig: 'yell/phone .0.4 chat/phone .0.3 shiver/phone sweat .0.4 again', a: 'look .0.8 ? .1 look .0.6 again', b: 'look .0.6 ... .1.2 again',
    nodes: {
      laptop_close: { m: 'r chat/phone .0.5 scratch/phone .0.5 again', wichtig: 'yell/phone anger .0.5 ~point/phone .0.4 chat/phone .0.5 again' },
      gossip: { things: [thing('slide', 'og1', 560, 82, { s: 'cream', depth: 1 })], m: 'r look/phone note .0.6 cheer/phone .0.5 again', wichtig: 'yell/phone anger .0.4 shiver/phone .0.4 yell/phone .0.5 again' },
      win_p: { things: [thing('slide', 'og1', 560, 82, { s: 'cream', depth: 1 })], m: 'r look/phone .0.5 ~shrug .0.5 chat/phone .0.5 again', wichtig: 'look/phone ! yell/phone .0.4 ~point/phone .0.4 shiver/phone .0.5 again' }
    },
    after: {
      kill_wifi: { things: [thing('slide', 'og1', 560, 82, { s: 'cream', depth: 1, lasts: 1.4 }), thing('slide', 'og1', 560, 82, { s: 'nosignal', depth: 1, late: 1.4 })], m: 'r type .0.6 push .0.4 type .0.6 nod .0.6 sleep', wichtig: '.1.4 look ! .0.4 ~show say:1 ~shrug say:0.8 .0.6 nod', a: '.1.4 look ! .0.6 nod .0.6', b: '.1.4 look ? .0.6 nod' },
      pull_cable: { dark: { og1: [1.4, 99] }, things: [thing('slide', 'og1', 560, 82, { s: 'cream', depth: 1, lasts: 1.4 })], m: 'r chat/phone .0.4 push/phone .2 look/phone ... .0.8 sleep/phone', wichtig: 'kneel reach .0.6 push/cable .0.4 stand look ... .1 phone/phone sad', a: '.1.6 ? .0.6 chat .0.8 again', b: '.1.6 chat .0.8 ... .0.6 again' },
      mac_guess: { things: [thing('slide', 'og1', 560, 82, { s: 'cream', depth: 1 }), thing('tune', 'og1', 590, 84, { depth: 700, late: 0.8 })], shake: 0.15, m: 'r chat/phone .0.6 look/phone ! .0.4 push/phone .0.3 idle/- ~shrug .0.6 type', wichtig: '.0.8 shiver ! yell/phone say:0.8 push .0.3 push .0.3 shiver sweat .0.4 again', a: '.0.8 ! .0.6 look .0.6 again', b: '.0.8 shiver .0.6 ~cross .0.8 again' }
    }
  },
  sq_phone_kevin_crypto: {
    line: { floor: 'ug', x: 640, y: 132, w: 110 }, things: [thing('smoulder', 'ug', 660, 80, { much: 0.3, depth: 700 })], m: 'r look/phone ? .0.6 look/phone ! .0.5 chat/phone sweat .0.5 again', kevin: 'chat/phone .0.4 l look sweat .0.4 r chat/phone .0.5 again',
    nodes: {
      crypto_confession: { m: 'r chat/phone anger .0.5 look/phone .0.6 again', kevin: 'chat/phone sweat .0.4 ~show/phone .0.5 chat/phone .0.5 again' },
      fire_panic: { things: [thing('smoulder', 'ug', 660, 80, { much: 0.8, depth: 700 })], m: 'r chat/phone ! .0.4 shiver/phone .0.4 again', kevin: 'chat/phone .0.4 l *30 @420,130 reach .0.3 carry/extinguisher r *30 @630,132 idle/extinguisher loop look/extinguisher ? .0.6 again' }
    },
    after: {
      res_ignore: { line: null, things: [...alarmAt(600).map(t => ({ ...t, late: 1.8 }))], m: 'r push/phone .0.3 idle/- type .1.6 ? look .0.6 type' },
      res_threaten: { things: [thing('dead', 'ug', 596, 0, { n: 3, depth: 124, late: 0.8 })], m: 'r chat/phone anger .0.6 push/phone .0.3 idle/- cross .0.8 heart', kevin: 'shiver/phone sweat .0.3 r reach .0.3 push .0.3 push .0.3 idle/- sad .0.8' },
      res_blackmail: { things: [thing('smoulder', 'ug', 660, 80, { much: 0.3, depth: 700 }), thing('coinrain', 'og2', 706, 98, { depth: 700, late: 0.8 })], m: 'r chat/phone money .0.6 push/phone .0.4 idle/- sleep money .0.8 sad', kevin: 'look/phone ! cheer/phone money .0.6 r type .0.6' },
      res_fire: { line: null, holds: 9, shots: ['ug:640,104,1.9+1.4-9'], extras: { me: 'mueller@ug:552,138> hidden *60' }, things: [thing('smoulder', 'ug', 660, 80, { much: 1, depth: 700 }), thing('fire', 'ug', MELT.x, 118, { w: 14, h: 12, depth: 126, lasts: 4 }), thing('sootmark', 'ug', 656, 117, { depth: 124, late: 2 }), thing('meltedswitch', 'ug', MELT.x, MELT.y, { depth: 125, late: 4 })], m: 'push/phone .0.2 stand *60 @560,138 hide', me: '.1.4 back *60 @630,136 r cheer/extinguisher .0.3 push/extinguisher .1.2 idle/- look .0.6 sleep sad', kevin: 'idle/extinguisher .1.6 r push/extinguisher .0.4 idle/- l *24 <30 sad ~shrug' }
    }
  },
  sq_phone_scam: {
    m: 'r look/phone ? .0.6 look/phone ... .0.6 again', line: { floor: 'eg', x: 860, y: 150, w: 100 }, extras: { s: 'rowdy@eg:850,152> chat/phone' }, s: 'chat/phone .0.6 l look .0.4 r chat/phone money .0.6 again',
    nodes: {
      scam_ip: { m: 'r chat/phone note .0.5 look/phone .0.5 again', s: 'look/phone ! .0.4 shiver/phone .0.4 l look .0.3 r look .0.3 chat/phone sweat .0.4 again' },
      scam_trojan: { m: 'r chat/phone .0.5 cheer/phone .0.5 again', s: 'r look/phone ? .0.7 ! .0.7 sweat .0.5 again', things: [thing('glow', 'eg', 855, 126, { w: 8, h: 8, col: '255,60,40', a: 0.4, depth: 153 })] }
    },
    after: {
      res_block: { line: null, m: 'r push/phone .0.3 idle/- type' },
      res_scare: { m: 'r look/phone .0.6 cheer/phone heart .0.6 push/phone idle/- type', s: 'look/phone ! .0.3 push/phone .0.2 shiver/- r *70 @980,154 hide' },
      res_trojan: { things: [thing('glow', 'eg', 855, 126, { w: 8, h: 8, col: '40,90,255', a: 0.45, depth: 153, lasts: 0.9 })], m: 'r look/phone .0.4 cheer/phone note .0.6 clap/- heart .0.6 type', s: 'r look/phone ! .0.4 shiver/phone .0.4 yell/phone anger .0.6 ~kick .0.4 again' }
    }
  },
  sq_phone_ceo_smarthome: {
    line: { floor: 'og5', x: 748, y: 126, w: 90 }, m: 'r look/phone ? .0.6 chat/phone ... .0.6 again', wichtig: 'phone/phone .0.5 chat/phone .0.4 yell/phone .0.5 again',
    nodes: {
      ceo_complain: { m: 'r chat/phone .0.6 look/phone anger .0.5 again', wichtig: 'yell/phone anger .0.4 ~point/phone .0.5 chat/phone .0.5 again' },
      ceo_password: { things: [ZOOM('wifipw')], m: 'r look/phone note .0.6 chat/phone .0.6 again', wichtig: 'chat/phone sweat .0.6 phone/phone .0.5 again' }
    },
    after: {
      res_fix: { things: [], line: { floor: 'og5', x: 748, y: 126, w: 90 }, m: 'r type .0.6 push .0.4 type .0.6 look .0.6 push .0.4 type .0.8 look ! .0.6 sleep zzz .0.8 type', wichtig: 'phone/phone .1.6 ! .0.4 nod/phone .0.6 ~thumbs/phone' },
      res_refuse: { m: 'r chat/phone .0.4 push/phone .0.3 idle/- cross .0.8 nod type', wichtig: 'look/phone ! .0.4 yell/phone anger .0.6 push/phone .0.3 cross/- anger' }
    }
  },
  sq_phone_egon_cable: {
    line: { floor: 'og3', x: 832, y: 132, w: 170 }, things: [thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230' })], m: 'r look/phone ? .0.6 chat/phone .0.6 again', egon: 'look .0.4 chat/phone .0.5 show/cutters .0.5 again',
    nodes: {
      egon_toolate: { things: [thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230', lasts: 0.8 })], m: 'r look/phone ! .0.4 shiver/phone .0.4 again', egon: 'reach/cutters .0.4 push/cutters .0.3 idle/cutters chat/phone .0.5 again' },
      egon_wait: { m: 'r chat/phone .0.5 nod/phone .0.5 again', egon: 'chat/phone .0.4 idle/- lean .1 again' },
      egon_plaster: { m: 'r look/phone sweat .0.6 again', egon: 'chat/phone .0.4 show/bucket .0.6 again' }
    },
    after: {
      res_cut: { things: [thing('ringing', 'og2', 704, 117, { depth: 137 })], shake: 0.08, m: 'r push/phone .0.3 idle/- l look ! .0.4 r look .0.4 shiver sweat .0.4 again', egon: 'push/cutters .0.4 idle/- reach/broom .0.4 sweep/broom .1.2 again' },
      res_tape: { line: null, holds: 9, shots: ['og3:820,104,1.9+1.6-9'], extras: { me: 'mueller@og3:770,134> hidden *50' }, things: [thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230', taped: true, late: 4.6 })], m: 'push/phone .0.2 stand *50 @560,138 hide', me: '.1.6 back *40 @818,132 r reach/tape .0.4 wash/tape .1.2 push/tape .0.6 idle/- nod', egon: '.1.8 look .1.4 ~thumbs .0.4 cross nod' },
      res_plaster: { things: [thing('wallhole', 'og3', 826, 64, { small: true })], m: 'r look/phone .0.8 ... .0.6 push/phone idle/- sleep sweat', egon: 'reach/bucket .0.4 push/bucket .1 wash/- .0.6 ~thumbs .0.4 again' }
    }
  },
  sq_phone_doctor_back: {
    m: 'r look/phone ? .0.6 shiver sad .0.6 look/phone .0.5 again',
    nodes: { doc_joke: { m: 'r chat/phone note .0.6 look/phone ! .0.5 sad again' }, doc_pills: { m: 'r chat/phone .0.6 shiver .0.5 sad look/phone .0.6 again' } },
    after: {
      res_physio: { things: [ZOOM('physio')], m: 'r look/phone .0.8 sleep/phone sad .0.6 stand shiver .0.4 =4 sit sweat .0.6 type' },
      res_angry_doc: { m: 'r push/phone .0.4 idle/- type .0.6 shiver sweat .0.5 type .0.6 shiver sad .0.5 again' }
    }
  },
  sq_phone_dentist: {
    m: 'r look/phone ? .0.6 sleep/phone .0.5 look/phone .0.6 again',
    nodes: { dent_it: { m: 'r chat/phone .0.5 look/phone .0.6 again' }, dent_lie: { m: 'r chat/phone ~shrug .0.5 look/phone ? .0.6 again' } },
    after: {
      res_expensive: { things: [ZOOM('invoice')], m: 'r look/phone ! .0.6 yell/phone anger .0.4 sleep/phone sad .0.8' },
      res_psycho: { m: 'r push/phone .0.3 idle/- type .0.6 look ... .0.8 type' }
    }
  },
  sq_phone_mom_printer: {
    line: { floor: 'og3', x: 640, y: 134, w: 90 }, extras: { s: 'mama@og3:616,138> rings' }, things: [thing('printer', 'og3', 650, 134, { led: '#f2a23a', depth: 136 })], m: 'r look/phone .0.5 sleep/phone ... .0.6 chat/phone .0.5 again', s: 'chat/phone .0.5 push .0.3 ? chat/phone .0.5 again',
    nodes: { mom_work: { m: 'r chat/phone .0.5 look/phone sweat .0.6 again', s: 'chat/phone anger .0.5 show/paper .0.5 chat/phone .0.5 again' }, mom_help: { m: 'r chat/phone .0.5 look/phone ! .0.5 sweat again', s: 'reach .0.3 push/paper .0.3 idle/- chat/phone heart .0.6 again', things: [thing('printer', 'og3', 650, 134, { feeds: true, depth: 136 })] } },
    after: {
      res_mom_later: { m: 'r push/phone .0.4 idle/- type .0.8 look sad .0.6 type', s: 'look/phone sad .0.8 chat/phone .0.6 sleep' },
      res_mom_cringe: { m: 'r chat/phone sweat .0.4 l look .0.3 r push/phone .0.3 idle/- type sweat .0.8 type', s: 'look/phone heart .0.6 chat/phone .0.6 cheer/phone heart' }
    }
  },
  sq_phone_landlord: {
    m: 'r look/phone ? .0.6 look/phone anger .0.5 again', line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { k: 'neighbour@og3:638,132> sit' }, k: 'chat/phone .0.5 yell/phone .0.4 chat/phone .0.5 again',
    nodes: { landlord_lab: { m: 'r chat/phone anger .0.6 look/phone .0.6 again', k: 'chat/phone anger .0.5 ~point/phone .0.4 again' }, landlord_sorry: { m: 'r chat/phone sad .0.6 look/phone .0.6 again', k: 'chat/phone .0.5 ~show/phone .0.4 again' } },
    after: {
      res_landlord_mad: { m: 'r push/phone .0.3 idle/- cross anger .0.8 sleep .0.6 type', k: 'chat/phone .0.6 cross/- .0.6' },
      res_landlord_sad: { m: 'r push/phone .0.4 idle/- sleep sad .0.8 type', k: 'chat/phone .0.6 nod/phone .0.4' }
    }
  },
  sq_phone_scam_customs: {
    things: [ZOOM('customs')], m: 'r look/phone ? .0.6 look/phone ... .0.6 again',
    nodes: { spam_sql: { things: [ZOOM('error500')], m: 'r look/phone .0.6 note .0.6 again' } },
    after: {
      res_spam_ignore: { things: [], m: 'r push/phone .0.3 idle/- type' },
      res_spam_hacked: { things: [ZOOM('error500')], m: 'r look/phone .0.6 cheer/phone heart .0.6 push/phone .0.3 idle/- clap .0.4 type' }
    }
  },
  sq_phone_ex_gf: {
    m: 'r look/phone ! .0.6 look/phone sad .0.6 again', things: [ZOOM('penguins')],
    nodes: { ex_beg: { m: 'r chat/phone sad .0.6 look/phone sweat .0.6 again' }, ex_fight: { m: 'r chat/phone anger .0.6 look/phone .0.6 again' } },
    after: {
      res_ex_shame: { things: [], m: 'r push/phone .0.4 idle/- sleep sad .1 type' },
      res_ex_rage: { things: [ZOOM('penguins', { lasts: 1 })], m: 'r look/phone anger .0.5 push/phone .0.3 push/phone .0.3 idle/- cross anger .0.8 type' }
    }
  },
  sq_phone_recruiter: {
    m: 'r look/phone ? .0.6 look/phone ... .0.6 again',
    nodes: { rec_mad: { m: 'r chat/phone anger .0.6 look/phone .0.6 again' }, rec_fruit: { m: 'r chat/phone ? .0.6 look/phone note .0.6 again', things: [ZOOM('fruit')] } },
    after: {
      res_rec_block: { m: 'r push/phone .0.3 push/phone .0.3 idle/- cross anger .0.8 type' },
      res_rec_joke: { things: [], m: 'r look/phone note .0.4 cheer/phone .0.6 push/phone idle/- type' }
    }
  },
  sq_phone_gym: {
    things: [ZOOM('gym')], m: 'r look/phone ! .0.6 look/phone sad .0.6 again',
    nodes: { gym_cancel: { things: [], m: 'r chat/phone .0.5 look/phone ! .0.6 anger again' }, gym_sad: { things: [], m: 'r look/phone .0.5 cross sad .0.6 look/phone .0.5 again' } },
    after: {
      res_gym_angry: { m: 'r push/phone .0.4 idle/- cross anger .0.8 type' },
      res_gym_cry: { m: 'r look/phone .0.6 push/phone .0.3 idle/- sleep sad .1 type' }
    }
  },
  sq_phone_chantal_home: {
    m: 'r look/phone ? .0.6 chat/phone ... .0.6 again', line: { floor: 'eg', x: 790, y: 150, w: 100 }, extras: { c: 'chantal@eg:780,152> chat/phone' }, things: [pic('bag', 'eg', 800, 150, { depth: 151 })], c: 'chat/phone .0.5 cheer/phone .0.5 chat/phone .0.6 again',
    nodes: { chan_ticket: { m: 'r chat/phone .0.6 cross .0.6 again', c: 'look/phone anger .0.5 yell/phone .0.4 chat/phone .0.5 again' }, chan_reset: { m: 'r chat/phone .0.4 type .0.6 push .0.3 look/phone .0.5 again', c: 'look/phone ! cheer/phone heart .0.6 again' } },
    after: {
      res_chan_mad: { m: 'r push/phone .0.3 idle/- sleep .0.8 type', c: 'chat/phone anger .0.6 r *30 @980,154 hide' },
      res_chan_happy: { m: 'r push/phone .0.3 idle/- type note .0.6', c: 'cheer/phone heart .0.6 r *30 @980,154 hide' }
    }
  },
  sq_phone_amazon: {
    line: { floor: 'eg', x: 860, y: 150, w: 110 }, things: ['bintall@eg:898,146,147', thing('van', 'eg', 790, 152, { depth: 150 })], extras: { c: 'courier@eg:870,152< chat/phone' }, m: 'r look/phone ! .0.6 look/phone ? .0.6 again', c: 'chat/phone .0.6 ~shrug .0.5 chat/phone .0.6 again',
    nodes: { amz_panic: { things: ['bintall@eg:898,146,147', thing('van', 'eg', 790, 152, { depth: 150 })], m: 'r yell/phone .0.4 shiver/phone anger .0.6 again', c: 'chat/phone .0.6 ~shrug/phone .0.6 again' }, amz_ok: { m: 'r chat/phone .0.6 look/phone .0.6 again', c: 'chat/phone ~thumbs/phone .0.6 again' } },
    after: {
      res_amz_rage: { m: 'r push/phone .0.3 idle/- cross anger .0.6 sleep anger .0.8 type', c: 'chat/phone .0.4 l *40 @800,152 hide' },
      res_amz_trash: { m: 'r push/phone .0.4 idle/- sleep sad .0.8 type', c: 'chat/phone ~thumbs/phone .0.4 l *40 @800,152 hide' }
    }
  },
  sq_phone_bank_fraud: {
    things: [ZOOM('wallet')], m: 'r look/phone ! .0.6 shiver/phone sweat .0.6 again',
    nodes: { bank_yes: { m: 'r chat/phone sweat .0.6 look/phone .0.6 again' }, bank_no: { m: 'r chat/phone .0.4 l look .0.3 r chat/phone sweat .0.6 again' } },
    after: {
      res_bank_shame: { things: [], m: 'r look/phone .0.6 sleep/phone sweat .0.8 push/phone idle/- type' },
      res_bank_locked: { things: [ZOOM('locked')], m: 'r look/phone .0.6 push/phone .0.3 idle/- ~shrug .0.6 sleep sad' }
    }
  },
  sq_phone_ebay: {
    m: 'r look/phone ? .0.6 look/phone anger .0.6 again', line: { floor: 'og3', x: 638, y: 132, people: 1 }, extras: { k: 'neighbour@og3:638,132> sit' }, k: 'chat/phone .0.6 drink/can .0.5 chat/phone .0.5 again',
    nodes: { ebay_argue: { m: 'r chat/phone anger .0.6 look/phone .0.6 again', k: 'chat/phone sad .0.5 ~show/phone .0.5 again' }, ebay_cola: { m: 'r chat/phone ? .0.6 look/phone .0.6 again', k: 'show/can .0.6 chat/phone .0.5 again' } },
    after: {
      res_ebay_ignore: { line: null, m: 'r push/phone .0.3 idle/- type' },
      res_ebay_mad: { m: 'r chat/phone anger .0.4 push/phone .0.3 idle/- cross anger .0.6 type', k: 'look/phone ? .0.6 chat/phone .0.6' },
      res_ebay_sad: { m: 'r push/phone .0.3 idle/- sleep ... .0.8 type', k: 'look/phone ! .0.6 ~shrug/phone .0.4 drink/can' }
    }
  },
  // ---------- seventh part: chats, the ficus, the chair, the heat, the toner ----------
  sq_phone_property: {
    m: 'r look/phone ? .0.6 look/phone ... .0.6 again', things: [ZOOM('water')],
    nodes: { prop_office: { things: [ZOOM('water', { lasts: 1 })], m: 'r look/phone .0.6 cheer/phone heart .0.6 again' }, prop_rage: { things: [ZOOM('fax')], m: 'r chat/phone anger .0.6 look/phone ! .0.6 again' } },
    after: {
      res_prop_happy: { things: [], m: 'r push/phone .0.3 idle/- drink/mug heart .0.8 type' },
      res_prop_mad: { things: [], m: 'r push/phone .0.4 idle/- sleep sad .0.8 ~shrug .0.6 type' }
    }
  },
  sq_food_bowl_order: {
    line: { floor: 'og1', x: 150, y: 132, w: 90 }, m: 'r look/phone ? .0.6 chat/phone .0.6 again', chantal: 'chat/phone heart .0.5 cheer/phone .0.5 chat/phone .0.6 again',
    nodes: {
      join: { m: 'r chat/phone .0.5 look/phone money .0.6 again', chantal: 'look/phone ! cheer/phone heart .0.6 again' },
      decline: { things: [ZOOM('thumbsdown')], m: 'r look/phone .0.6 ~shrug .0.6 again', chantal: 'look/phone sad .0.6 chat/phone .0.6 again' },
      pizza: { things: [ZOOM('pizzas')], line: { floor: 'og1', x: 150, y: 132, w: 90 }, m: 'r look/phone ! .0.4 look/phone note .0.5 again', chantal: 'look/phone anger .0.4 chat/phone .0.3 chat/phone anger .0.4 again' }
    },
    after: {
      res_joined: { m: 'r push/phone .0.4 idle/- type .0.8 look money .0.6 type', chantal: 'chat/phone heart .0.6 write/paper .0.8 cheer/paper' },
      res_declined: { things: [], m: 'r push/phone .0.3 idle/- type .0.8 ~shrug', chantal: 'chat/phone .0.8 cross .0.6 look ...' },
      res_pizza: { things: [ZOOM('pizzas')], m: 'r look/phone note .0.5 push/phone .0.3 idle/- cheer .0.6 type', chantal: 'chat/phone anger .0.4 chat/phone .0.3 yell/phone anger .0.6 again' }
    }
  },
  sq_kevin_origin_1: {
    people: { kevin: 'og2:600,130> sit' }, m: 'r chat/phone .0.6 l look .0.5 r chat/phone ? .0.6 again', kevin: 'chat/phone .0.6 r look .0.4 l chat/phone sad .0.6 again',
    nodes: {
      trust: { m: 'r look/phone sweat .0.6 chat/phone .0.6 again', kevin: 'look/phone ! cheer/phone note .0.4 chat/phone .0.3 chat/phone .0.4 again' },
      deny: { m: 'r chat/phone ~cross .0.6 look/phone .0.6 again', kevin: 'look/phone sad .0.8 chat/phone .0.6 again' },
      test: { holds: 9, shots: ['ug:820,104,1.9+1.4-7'], extras: { k: 'kevin@ug:790,132> hidden' }, things: [thing('boxes', 'ug', 800, 124, { n: 4, high: 2, depth: 124, late: 3 })], m: 'r look/phone .5 ! .0.6 look/phone heart .0.6 again', kevin: 'stand *40 @556,130 hide', k: '.1.4 back reach .0.4 carry/box r *30 @812,132 push/box .0.4 idle/- l write/paper .0.6 phoneup .0.8 ~thumbs .0.6' }
    },
    after: {
      res_trust: { m: 'r push/phone .0.3 idle/- type .0.6 l look sweat .0.6 r type', kevin: 'cheer heart .0.6 stand dance .0.6 sit type' },
      res_deny: { m: 'r push/phone .0.3 idle/- type .0.8 ... .0.6 type', kevin: 'sleep sad .0.8 type .0.8 sad' },
      res_test: { m: 'r push/phone .0.3 idle/- l ~thumbs .0.6 r type heart' }
    }
  },
  sq_plant_1: {
    things: [thing('note', 'og2', 508, 108, { col: '#f2e27a', depth: 127 })], m: 'look .0.8 inspect .0.8 ? .0.4 look .0.6 ~shrug .0.6 again',
    after: {
      0: { things: [thing('note', 'og2', 508, 108, { col: '#f2e27a', depth: 127 }), thing('crumbs', 'og2', 497, 128, { w: 12, late: 1.4, depth: 128 })], m: 'reach .0.3 show/donut .0.5 kneel push/donut .0.8 wash/- .0.4 stand idle/- nod .0.6 l *30 @416,138 hide' },
      1: { m: 'show/mug .0.4 reach/mug .0.3 push/mug .1 idle/mug ~thumbs/mug .0.6 l *30 @416,138 hide' },
      2: { m: 'look .0.6 ~shrug .0.4 l *30 @416,138 hide' }
    }
  },
  sq_plant_2a: {
    things: [thing('flies', 'og2', 490, 96, { w: 34, h: 26, n: 18 })], elster: 'yell/paper .0.3 push/paper .0.3 show/paper .0.3 yell/paper .0.4 again', m: 'look sweat .0.8 ... .0.6 again',
    after: {
      0: { m: 'look ! .0.4 r *40 @560,130 hide', elster: 'push/paper .0.4 yell/paper .0.6 r look ? .0.8 push/paper .0.4 yell/paper .0.6 again' },
      1: { m: '~point say:1 ~shrug say:0.6 nod .0.6 cross', elster: 'idle/paper look ! .0.6 anger .0.4 l *30 @338,122 hide' }
    }
  },
  sq_plant_2b: {
    m: 'look .0.6 r look .0.6 l look ... .0.6 again', wichtig: 'look heart .1 ~point say:1 cheer .0.6 again',
    after: {
      0: { m: '~show say:1 ~point say:0.8 ~show say:0.6 .0.4 sweat', wichtig: 'look ? .0.8 r look .0.8 l ~point say:0.8 cross .0.6 write/paper' },
      1: { m: 'nod say:0.6 heart .0.6 ~shrug .0.4', wichtig: 'clap .0.6 ~thumbs say:0.8 heart .0.6 nod' }
    }
  },
  sq_plant_2c: {
    m: '*30 >16 l look sad .0.8 again', egon: '*24 >22 r push anger .0.4 shiver .0.3 push .0.4 yell anger say:0.6 again', shake: 0.05,
    after: {
      0: { m: 'r push .0.4 shiver sweat .0.3 push .0.4 idle cheer .0.6 l nod', egon: 'push .0.4 cheer .0.6 r look ~show say:0.6 heart .0.6 nod' },
      1: { m: 'idle sad .2 ...', egon: 'idle look ? .1.4 anger .0.4 ~cross say:0.6 push anger .0.4 push .0.4' }
    }
  },
  sq_furniture_1: {
    things: [thing('woodchair', 'og2', 690, 132, { depth: 131.5, gone: ['muellerChair'] })], m: 'shiver sad .0.6 l look .0.4 r ~shrug .0.6 shiver sweat .0.6 again',
    after: {
      0: { m: 'type .0.6 shiver sad .0.4 type .0.8 shiver sweat .0.6 again' },
      1: { m: '~point say:0.8 l ~show say:0.6 r type .0.8 shiver sad' },
      2: { things: [thing('woodchair', 'og2', 690, 132, { depth: 131.5, gone: ['muellerChair'], lasts: 4.5 }), thing('poshchair', 'og2', 690, 132, { depth: 131.5, gone: ['muellerChair'], late: 4.5 })], m: 'stand *40 @560,138 hide .2.4 back *40 @690,132 sit type heart .0.6 sleep note' }
    }
  },
  sq_chair_2a: {
    extras: { a: 'clerk1@og2:520,130> cross' }, chantal: '~point say:1 cross .0.6 ~show say:0.8 again', a: 'look .0.8 ~point .0.6 again', m: 'look sweat .0.8 again',
    after: {
      0: { m: 'sad .0.4 wash .0.6 ~show say:1 sad .0.8 wash .0.4', chantal: '.1 <8 look .0.6 l *30 @470,130 hide', a: '.1.2 l *30 @460,132 hide' },
      1: { m: 'reach .0.3 show/chocolate say:0.8 push/chocolate .0.4 idle/- heart', chantal: '.0.8 reach .0.4 cheer/chocolate .0.6 l *30 @470,130 hide', a: '.1 cheer .0.6 l *30 @460,132 hide' }
    }
  },
  sq_chair_2b: {
    m: 'lean sad .0.6 sweat .0.6 again', wichtig: '*20 >6 look ? .0.8 again',
    after: {
      0: { m: '~show say:1.2 lean sad say:0.8 ~point say:0.6 lean', wichtig: 'look .1 nod .0.6 ~thumbs say:0.6 nod' },
      1: { m: '~show say:0.8 money .0.4 lean ? .0.8', wichtig: 'cheer .0.6 ~point say:0.8 *30 @530,136 hide' }
    }
  },
  sq_chair_2c: {
    kevin: 'cheer .0.6 ~point say:1 ~show say:0.6 again', m: 'l look ? .0.6 ! .0.6 again',
    after: {
      0: { holds: 8, shots: ['og2:450,110,1.9+1.4-6'], people: { markus: 'og2:430,136> idle' }, extras: { me: 'mueller@og2:476,136< hidden' }, m: 'stand *50 @560,138 hide', me: '.1.4 back yell anger say:1 ~point say:0.8 yell say:0.6', markus: '.1.6 ! shiver .0.6 cross anger .0.8 sad', kevin: 'look ! .0.6 ~thumbs' },
      1: { m: 'stand l ~thumbs .0.4 cheer .0.4 heart .0.6', kevin: 'cheer .0.4 heart .0.6 ~thumbs' }
    }
  },
  sq_temp_1: {
    things: [THERMO({ warm: 0 }), thing('glow', 'ug', 536, 60, { w: 230, h: 62, col: '255,140,60', a: 0.12, depth: 700 })], m: 'look sweat .0.6 wash .0.6 l inspect .0.6 r sweat .0.6 again',
    after: {
      0: { line: { floor: 'eg', x: 420, y: 124, people: 1 }, people: { gabi: 'eg:420,124> sit' }, m: 'phone/phone yell say:1 ~point say:0.8 yell say:0.6 idle/- wash', gabi: 'call .0.6 cross anger .1 call cross .0.8' },
      1: { things: [THERMO({ warm: 0, taped: 1.4 }), thing('glow', 'ug', 536, 60, { w: 230, h: 62, col: '255,140,60', a: 0.12, depth: 700, lasts: 1.6 })], m: 'l reach .0.4 tinker/tape .0.6 push/tape .0.4 idle/- r cross heart' },
      2: { things: [THERMO({ warm: 0, cools: 1 }), thing('glow', 'ug', 536, 60, { w: 230, h: 62, col: '255,140,60', a: 0.12, depth: 700, lasts: 1.2 }), thing('frost', 'ug', 700, 110, { w: 60, late: 1.6 })], m: 'l reach .0.4 push .0.6 idle r wash heart .0.8 shiver' }
    }
  },
  sq_temp_2a: {
    gabi: '+scarf loop shiver .0.6 look anger .0.8 shiver sad .0.6 again', m: 'look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: 'reach .0.3 show/mug say:0.6 push/mug .0.4 idle/- nod', gabi: '.0.8 reach .0.4 drink/mug heart .0.8 drink/mug .0.6 nod/mug' },
      1: { m: '~shrug .0.6 cross .0.8 nod', gabi: 'shiver ! .0.4 look anger .0.8 shiver .0.6 again' }
    }
  },
  sq_temp_2b: {
    things: [thing('ringing', 'og2', 704, 117, { depth: 137 })], m: 'call ! .0.4 yell say:0.6 call .0.4 sweat .0.6 again',
    after: {
      0: { things: [], m: 'stand kneel reach .0.4 push/cable .0.4 stand show/cable .0.4 sit heart .0.6 type' },
      1: { people: { kevin: 'og2:600,130> sit' }, things: [thing('ringing', 'og2', 614, 117, { depth: 131, late: 0.8 })], m: 'call .0.3 push .0.3 idle heart .0.6 type', kevin: '.0.8 ! call .0.6 sweat .0.6 sad .0.6 call sad .0.8 again' }
    }
  },
  sq_temp_2c: {
    things: [THERMO({ taped: 0 })], egon: 'l inspect .0.8 ? .0.6 r ~point say:0.8 look .0.6 again', m: 'look .0.6 sweat .0.6 again',
    after: {
      0: { m: '~show say:1 nod .0.4 cross', egon: 'nod .0.6 write/paper .0.8 nod/paper' },
      1: { things: [THERMO({ taped: 0, untaped: 1.2 })], m: 'sad ~shrug say:0.6 .0.8 sad', egon: 'l reach .0.4 push .0.4 show/tape .0.4 r ~cross/tape anger say:0.6' }
    }
  },
  sq_wc_1: {
    things: [thing('tune', 'washroom', 168, 96, { depth: 700 })], m: 'look .0.8 ~cross .0.6 sweat .0.6 again',
    after: {
      0: { m: '>4 push .0.2 push .0.2 push .0.2 ~yell say:0.6 push .0.2 push .0.2 again', shake: 0.08, things: [] },
      1: { m: 'look .0.4 l *40 @22,128 hide' },
      2: { dark: { washroom: [0.8, 99] }, things: [thing('tune', 'washroom', 168, 96, { depth: 700, lasts: 0.8 })], m: 'l *60 @30,126 reach .0.3 push .0.2 *60 @22,128 hide' }
    }
  },
  sq_wc_2a: {
    markus: 'shiver .0.4 show/cable .0.6 ? .0.6 shiver .0.6 again', m: 'look ! .0.6 cross .0.8 again',
    after: {
      0: { m: 'reach .0.3 show/cable anger .0.6 cross/cable', markus: 'idle/- .0.4 ! anger .0.4 l *14 @22,128 hide' },
      1: { m: 'l look .0.4 r chat/phone note .0.8 cheer/phone .0.6 chat/phone', markus: 'l *14 @22,128 hide' }
    }
  },
  sq_wc_2b: {
    elster: '~point say:1 cross anger .0.6 ~point say:0.8 again', m: 'look sweat .0.8 again',
    after: {
      0: { m: 'reach .0.3 show/chocolate say:0.6 push/chocolate .0.4 idle/- heart', elster: '.0.8 reach .0.3 cheer/chocolate say:0.6 heart .0.6 nod' },
      1: { m: '~show say:1 ~point say:0.6 sweat', elster: '? .0.6 ~cross say:0.6 write/paper .0.8 l *30 @22,128 hide' }
    }
  },
  sq_toilet_2c: {
    things: ['bin@washroom:78,129,128'], kevin: 'huddle sad .0.8 wash .0.6 sad .0.6 again', m: 'look sweat .0.8 ... .0.6 again',
    after: {
      0: { m: 'look .0.6 ~shrug .0.4 cross .0.8', kevin: 'sad .0.6 stand wash .0.6 l *20 @22,128 hide' },
      1: { m: 'reach .0.3 show/donut .0.4 push/donut .0.4 idle/- heart', kevin: '.0.6 stand reach .0.3 cheer/donut heart .0.6 drink/donut note .0.6 ~thumbs/donut' }
    }
  },
  sq_toner_1: {
    things: [thing('glow', 'og2', 404, 98, { w: 22, h: 10, col: '230,60,180', a: 0.3 }), thing('ringing', 'og2', 413, 104, { depth: 700 })], m: 'look .0.6 inspect .0.8 ? .0.4 sweat .0.6 again',
    after: {
      0: { things: [thing('glow', 'og2', 404, 98, { w: 22, h: 10, col: '230,60,180', a: 0.3, lasts: 1.6 })], m: 'push .0.3 push .0.3 tinker .0.8 push .0.3 nod .0.6 cross' },
      1: { things: [], m: 'reach .0.4 carry/box .0.4 push/box .0.6 idle/- tinker .0.8 nod' },
      2: { things: [thing('glow', 'og2', 404, 98, { w: 22, h: 10, col: '230,60,180', a: 0.3 })], m: 'reach .0.4 carry/box r *36 @560,130 hide' }
    }
  },
  sq_toner_2a: {
    things: [thing('puddle', 'og2', 372, 141, { col: '236,238,240', w: 80, depth: 141 }), 'blackbox@og2:430,138,139'], m: 'look ! .0.6 l look .0.6 r sweat .0.6 again',
    after: {
      0: { m: 'look ! .0.4 r *40 @560,138 hide' },
      1: { m: 'phone/phone say:0.8 nod/phone .0.4 idle/- ~shrug .1 look .1' }
    }
  },
  sq_toner_2b: {
    extras: { a: 'clerk1@og2:520,130> idle' }, chantal: '~show say:1 sad .0.6 ~point say:0.8 again', a: 'look sad .0.8 ~show .0.6 again', m: 'look ? .0.8 cross .0.6 again',
    after: {
      0: { m: '~cross say:0.8 cross .0.8 nod', chantal: 'sad .0.6 l *30 @470,130 hide', a: '.0.6 l *30 @460,132 hide' },
      1: { m: 'r *40 @612,130 reach .0.3 carry/box l *40 @556,130 push/box .0.4 idle/- heart', chantal: '.2.8 reach .0.3 carry/box heart .0.6 wash/box .0.4 l *30 @470,130 hide', a: '.3 cheer .0.6 l *30 @460,132 hide' }
    }
  },
  sq_toner_2c: {
    wichtig: 'show/paper say:1 yell anger say:0.8 again', m: 'look sweat .0.8 again',
    after: {
      0: { m: '~show say:1.2 ~point say:0.8 nod', wichtig: '? .0.8 look/paper .0.6 nod/paper .0.4 cross/paper' },
      1: { m: '~show say:0.8 cheer money .0.4', wichtig: 'look/paper ! .0.4 yell anger say:0.8 ~point/paper say:0.6 cross/paper anger' }
    }
  },
  sq_bday_1: {
    things: [CAKED()], gabi: 'look ? .0.8 ~point say:0.8 again', m: 'look .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { things: [], m: '~show say:1 ~point say:0.6 nod', gabi: 'sweat ! .0.6 shiver .0.6 look .0.6 shiver' },
      1: { things: [CAKED({ lasts: 1.4 })], m: 'reach .0.3 push/tupper .0.6 carry/tupper .0.4 r *36 @540,132 hide', gabi: 'look .1 ? .0.6 type' },
      2: { things: [], m: 'reach .0.3 drink/cake .0.6 drink/cake ... .0.6 nod/cake', gabi: 'look ! .0.6 sweat .0.8 look' }
    }
  },
  sq_bday_2a: {
    things: [thing('tune', 'og1', 772, 88, { depth: 700 }), thing('glow', 'og1', 700, 60, { w: 150, h: 70, col: '255,120,220', a: 0.12, depth: 700 })], extras: { a: 'clerk1@og1:740,140> dance', b: 'salesman@og1:760,142< dance', c: 'clerk2@og1:830,140< dance' }, markus: 'stand dance .0.6 again', a: 'dance .0.6 again', b: 'dance .0.7 again', c: 'dance .0.5 again', m: 'look ? .0.8 ! .0.6 again',
    after: {
      0: { people: { elster: 'og1:664,134> sit' }, things: [], m: 'l look .0.4 phone/phone say:0.8 idle/- cross', elster: 'stand *30 @720,136 r yell anger say:0.8 ~point say:0.6 cross', markus: '.1.4 idle sad', a: '.1.4 idle sad', b: '.1.4 idle ...', c: '.1.4 idle sad' },
      1: { m: 'dance .0.6 note .0.6 dance heart .0.6 again' }
    }
  },
  sq_bday_2b: {
    extras: { a: 'security@eg:460,140< inspect', b: 'security@eg:478,140< inspect' }, things: [CAKED({ lasts: 1.6, replaces: 'path_cake_panic' })], gabi: 'cross heart .0.8 again', a: 'inspect .0.6 <60 reach .0.3 carry/cake r *30 @540,132 hide', b: 'inspect .1 r *30 @540,134 hide', m: 'look .0.8 ... .0.6 again',
    after: {
      0: { m: '~thumbs say:0.6 clap .0.4', gabi: 'cheer heart .0.6 nod' },
      1: { m: '~shrug say:0.8 ~show say:0.6', gabi: 'anger .0.4 ~point say:1 cross anger' }
    }
  },
  sq_bday_2c: {
    wichtig: 'yell anger say:1 ~point say:0.6 again', m: 'look sweat .0.8 again',
    after: {
      0: { m: '~show say:1 nod say:0.6', wichtig: 'yell anger say:1 ~point say:0.6 cross anger .1' },
      1: { m: '~point say:0.8 .1.6 cross', wichtig: '.1.4 yell anger say:1 ~point say:0.8 yell say:0.6' }
    }
  },
  sq_smoke_1: {
    things: [thing('smoulder', 'og2', 652, 124, { much: 0.3 })], m: 'type .0.6 l look ! .0.6 r sweat .0.4 l look .0.6 again',
    after: {
      0: { things: [thing('smoulder', 'og2', 652, 124, { much: 0.3, lasts: 1 }), thing('cloud', 'og2', 660, 110, { r: 80, cols: ['#f4f4ef', '#e6ebef', '#d3dbe2'], depth: 700, late: 0.6 })], m: 'stand l reach .0.3 cheer/extinguisher .0.3 push/extinguisher .1.4 idle/extinguisher shiver sweat' },
      1: { things: [thing('smoulder', 'og2', 652, 124, { much: 0.3, lasts: 0.9 }), thing('steam', 'og2', 652, 122, { much: 0.6, late: 0.8, lasts: 1.4 }), thing('stink', 'og2', 646, 118, { w: 14, late: 1 })], m: 'reach .0.3 show/bottle .0.3 l push/bottle .0.6 idle/- ... .0.6 r type' },
      2: { things: [thing('smoulder', 'og2', 652, 124, { much: 0.3, lasts: 3 })], m: '~point say:0.8 .1 sweat .1 type' }
    }
  },
  sq_smoke_2a: {
    things: [thing('puddle', 'og2', 600, 141, { col: '236,238,240', w: 180, depth: 139 })], wichtig: 'shiver ! .0.4 yell anger say:1 shiver .0.6 again', m: 'l look sweat .0.8 again',
    after: {
      0: { m: '~show say:1 cheer heart .0.6', wichtig: 'look .0.6 ~thumbs .0.4 push .0.4 shiver ! .0.6' },
      1: { m: '~show say:0.8 .1.6 stand reach .0.3 sweep/broom .1.4 again', wichtig: '~cross say:0.8 ~point say:0.6 l *30 @540,130 hide' }
    }
  },
  sq_smoke_2b: {
    things: [thing('stink', 'og2', 410, 118, { w: 18 })], extras: { a: 'clerk1@og2:447,128< look', b: 'clerk2@og2:380,136> look' }, m: 'look .0.6 ~shrug .0.6 again', a: 'look .0.8 ... .0.6 again', b: 'look .1 ? .0.6 again',
    after: {
      0: { m: '~show say:1 cheer .0.6 ~point say:0.6 nod', a: 'look .0.8 nod .0.6 ...', b: 'look .0.6 ~shrug .0.6' },
      1: { things: [thing('stink', 'og2', 410, 118, { w: 18, lasts: 2.4 }), thing('tablefan', 'og2', 426, 138, { depth: 139, late: 0.8 })], m: 'reach .0.4 push .0.4 idle wash/- heart', a: '.1.6 nod heart', b: '.1.6 look ~thumbs' }
    }
  },
  sq_smoke_2c: {
    kevin: 'show/phone cheer heart .0.6 type .0.6 again', m: 'look .0.6 ? .0.6 again',
    after: {
      0: { m: 'nod .0.6 ~thumbs heart', kevin: 'cheer heart .0.6 type note' },
      1: { m: '~point say:1 cross', kevin: 'look ! sad .0.8 sleep sad .1' }
    }
  },
  sq_delivery_1: {
    egon: 'r ~cross say:1 cross anger .0.6 ~show say:0.6 again', m: 'look ? .0.6 cross .0.6 again',
    after: {
      0: { things: [thing('tune', 'ug', 82, 94, { depth: 700, late: 0.8 })], m: 'phone/phone .0.6 sleep/phone zzz .1 look/phone .1 again', egon: '.0.6 tinker/hammer .1 again' },
      1: { holds: 9, shots: ['og4:120,110,1.9+1.4-9'], extras: { me: 'mueller@og4:150,134< hidden' }, m: 'look ... r *40 @150,130 hide', me: '.1.4 back look .0.6 crawl reach .0.4 stand show/cable heart .0.6', egon: '~shrug .0.6 cross' },
      2: { m: 'yell anger say:1 ~point say:0.6 .1 r *40 @150,130 hide', egon: '.0.6 anger .0.4 yell say:0.8 ~point say:0.6 cross anger' }
    }
  },
  sq_delivery_2a: {
    egon: '*20 >4 ~point say:1 cross anger .0.6 again', m: 'look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: 'cross .0.8 nod', egon: 'cross anger .0.6 l *24 @338,122 hide' },
      1: { m: 'reach .0.3 show/chocolate say:0.6 push/chocolate .0.4 idle/- sad', egon: '.0.8 reach .0.3 drink/chocolate .0.6 anger nod/chocolate' }
    }
  },
  sq_delivery_2b: {
    things: [thing('tune', 'og2', 704, 92, { depth: 700 })], m: 'call sleep .1 call zzz .1 again',
    after: {
      0: { things: [], m: 'call say:0.6 .0.6 nod heart .0.6 type' },
      1: { things: [], m: 'call ! .0.4 stand l yell anger say:1 ~point say:0.6 .1 cross' }
    }
  },
  sq_delivery_2c: {
    elster: '~point say:1 cross anger .0.6 ~point say:0.6 again', m: 'look sweat .0.8 again',
    after: {
      0: { m: '~point say:1 anger .0.4', elster: '~cross say:0.8 write/paper .0.8 anger write/paper' },
      1: { m: 'sad nod .0.4 ~shrug say:0.6 r *30 @120,134 hide', elster: 'cross .1 nod' }
    }
  },
  sq_cable_1: {
    things: [thing('cablepile', 'og2', 694, 134, { w: 40, depth: 138 })], m: 'stand crouch look .0.8 ? .0.6 scratch .0.6 again',
    after: {
      0: { m: 'stand ~point say:0.8 .0.6 lean .1 cross heart' },
      1: { shake: 0.25, things: [thing('cablepile', 'og2', 694, 134, { w: 40, depth: 138 }), 'zap@og2:704,126,139+0.8-1.2'], m: 'reach .0.4 push .0.2 ! .0.4 stand shiver sweat .0.6 look .0.6 sad' },
      2: { things: [thing('cablepile', 'og2', 694, 134, { w: 40, depth: 138, lasts: 2.4 }), thing('cable', 'og2', 694, 134, { w: 40, col: '#3f7fd0', late: 2.4, depth: 138 })], m: 'tinker/ties .1.2 tinker/ties .1 stand wash/- heart .0.6 sit type' }
    }
  },
  sq_cable_2a: {
    wichtig: 'yell anger say:1 ~point say:0.6 again', m: 'look sweat .0.8 again',
    after: {
      0: { m: '~show say:1 ~point say:0.6 sweat', wichtig: '? .0.6 ~point say:0.8 cross' },
      1: { m: 'sad wash .0.6 shiver sad .0.6', wichtig: 'cheer .0.4 ~cross say:0.8 ~point say:0.6 cross' }
    }
  },
  sq_cable_2b: {
    things: [thing('cable', 'og2', 694, 134, { w: 40, col: '#3f7fd0', depth: 138 })], egon: 'look ! .0.6 crouch inspect .1 stand heart .0.6 again', m: 'l look .0.6 ? .0.6 again',
    after: {
      0: { m: '~point say:1 ~show say:0.6', egon: 'stand anger .0.4 yell say:0.6 l *30 @540,130 hide' },
      1: { m: 'nod .0.6 heart', egon: 'stand push .0.4 heart .0.6 cheer' }
    }
  },
  sq_cable_2c: {
    kevin: 'shiver ! .0.5 shiver .0.6 ~show say:0.8 again', m: 'l look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: '~thumbs say:0.6 nod', kevin: 'cheer heart .0.6 l *34 @540,130 hide' },
      1: { m: '~shrug say:0.4 .0.8 ! sweat', kevin: 'shiver ! .0.3 push .0.4 anger yell say:0.6 l *30 @540,130 hide' }
    }
  },
  sq_window_1: {
    things: [thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true }), thing('sheets', 'og2', 728, 100, { dir: -1, floorY: 134, depth: 137 })], elster: 'look .0.8 drink/mug heart .0.8 again', m: 'shiver .0.6 look anger .0.6 again',
    after: {
      0: { shake: 0.2, things: [thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true, lasts: 0.8 }), thing('sheets', 'og2', 728, 100, { dir: -1, floorY: 134, depth: 137, stopped: true })], m: 'r reach .0.3 push .0.2 ! .0.6 l cross', elster: '.0.6 look ! anger .0.6 r ~cross say:0.6 cross anger' },
      1: { m: '+jacket loop shiver .0.6 cross .0.6 sad .0.6 again', elster: 'look .0.6 drink/mug .0.8 again' },
      2: { things: [thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true }), thing('heater', 'og2', 744, 126, { depth: 127, late: 1.2 })], m: '<10 kneel reach .0.4 push .0.4 stand heart', elster: 'look .1.6 ? .0.6 drink/mug' }
    }
  },
  sq_window_2a: {
    m: 'type .0.6 look ... .0.8 again',
    after: {
      0: { m: 'phone/phone yell say:0.8 .0.6 idle/- sad .0.6 reach .0.3 drink/glass sad' },
      1: { holds: 8, shots: ['og1:660,110,1.9+1.4-8'], people: { elster: 'og1:664,134> sit' }, extras: { me: 'mueller@og1:642,134> hidden' }, m: 'stand *40 @560,138 hide', me: '.1.4 back show/donut say:0.6 push/donut .0.4 idle/- heart', elster: '.2 reach .0.3 drink/donut heart .0.6 nod/donut' }
    }
  },
  sq_window_2b: {
    things: [thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true })], m: '+polar loop shiver .0.6 type .0.6 again', wichtig: 'cheer .0.4 ~point say:0.8 cheer .0.6 again',
    after: {
      0: { m: '~show say:1 cheer .0.4 type', wichtig: 'cheer .0.6 ~thumbs say:0.8 cheer .0.6 again' },
      1: { m: '~point anger say:0.8 .0.8 shiver', wichtig: 'yell anger say:1 ~point say:0.6 cross anger' }
    }
  },
  sq_window_2c: {
    things: [thing('heater', 'og2', 744, 126, { depth: 127 }), thing('glow', 'og2', 640, 60, { w: 150, h: 70, col: '255,120,60', a: 0.1, depth: 700 })], egon: 'yell anger say:1 ~point say:0.6 again', m: 'l look sweat .0.8 again',
    after: {
      0: { m: '~cross say:0.6 r type', egon: 'anger .0.4 l *30 @540,130 hide' },
      1: { m: '~show say:1 ~point say:0.6 nod', egon: 'scratch .0.8 ? .0.6 ~shrug anger nod' }
    }
  },
  // ---------- eighth part: Phoenix, the Gemba walk, the jump start, the fairy lights ----------
  sq_meta_donation: {
    m: 'type .0.8 look ! .0.6 type .0.6 look ? .0.8 again',
    after: {
      0: { m: 'type .0.6 type .0.6 nod .0.6 l look ! sweat .0.8' },
      1: { m: 'type ! .0.6 push .0.2 sweat .0.6 type .0.8 sleep heart' },
      2: { m: 'look ... .0.6 ~shrug .0.4 push .0.3 type' }
    }
  },
  sq_moving_box: {
    things: [thing('removal', 'og2', 301, 123, { depth: 3 }), thing('sign', 'og2', 302, 108, { text: ['NICHT WEGWERFEN', 'DO NOT THROW AWAY'], paper: '#efe2a8', col: '#5c6474', depth: 3 })], m: '^14,0 l look .0.8 inspect .0.6 ? .0.6 again',
    after: {
      0: { things: [thing('removal', 'og2', 301, 123, { depth: 3, lasts: 0.8 }), thing('sign', 'og2', 302, 108, { text: ['NICHT WEGWERFEN', 'DO NOT THROW AWAY'], paper: '#efe2a8', col: '#5c6474', depth: 3, lasts: 0.8 })], m: 'l crouch reach .0.4 stand carry/box .0.6 r *30 @333,114 hide' },
      1: { m: 'crouch reach .0.4 inspect .0.6 show/mug ? .0.6 idle/- reach .0.4 show/driver heart .0.6 stand idle/driver nod' },
      2: { m: 'crouch reach .0.4 inspect .0.6 reach .0.4 show/manual ! .0.8 look/manual note .0.6 stand idle/manual' }
    }
  },
  sq_empty_desk: {
    m: 'look .0.6 crouch inspect .0.8 ? .0.4 stand look .0.6 again',
    after: {
      0: { extras: { a: 'neighbour@og3:280,134< drink/mug hidden' }, m: 'reach .0.4 show/tape .0.4 idle/- <22 r look ! .1.4 sweat .1', a: '.1.2 back *30 @194,132 sit l look .1.4 ... .0.8 r type' },
      1: { m: 'reach .0.4 show/usb .0.6 look/usb ? .0.6 idle/- ~shrug .0.4' },
      2: { m: 'push .0.4 idle .0.4 *30 @300,134 hide' }
    }
  },
  sq_raum_phoenix: {
    things: [thing('sign', 'og4', 604, 102, { text: ['PHOENIX', 'PHOENIX'], col: '#2f3b55', depth: 1 })], m: 'look .0.6 l look .0.6 r ? .0.6 again',
    after: {
      0: { things: [thing('sign', 'og4', 604, 102, { text: ['PHOENIX', 'PHOENIX'], col: '#2f3b55', depth: 1, lasts: 1.4 })], m: 'phone/phone .0.4 push/phone .0.3 push/phone .0.3 idle/- nod .0.6 look' },
      1: { m: '@660,142 l sit write/paper .1.2 drink/mug heart .1 write/paper .1 again' },
      2: { m: 'look ? .1.4 ... .0.6 sweat .0.8 look' }
    }
  },
  sq_raum_phoenix_2a: {
    things: [thing('note', 'og2', 722, 94, { col: '#f2e27a', big: true, depth: 137 })], m: 'look ! .0.8 inspect .0.6 l look .0.4 r ? .0.6 again',
    after: {
      0: { m: 'reach .0.3 push .0.4 idle cross .0.8 type' },
      1: { holds: 10, shots: ['og4:640,110,1.9+1.4-10'], things: [thing('note', 'og2', 722, 94, { col: '#f2e27a', big: true, depth: 137 }), thing('flipboard', 'og4', 612, 142, { depth: 143 }), thing('note', 'og4', 664, 126, { col: '#f2e27a', late: 7, depth: 141 })], extras: { me: 'mueller@og4:628,142< hidden' }, m: 'stand *40 @560,138 hide', me: '.1.4 back huddle look .1.6 sleep zzz .1.4 stand look ! .0.6 ~shrug *30 @560,142 hide' },
      2: { things: [thing('note', 'og2', 722, 94, { col: '#f2e27a', big: true, depth: 137 }), 'muffin@og2:722,117,137+1.6'], m: 'type .0.6 push .0.4 nod .1 look ! .0.4 reach .0.4 drink/muffin heart' }
    }
  },
  sq_raum_phoenix_2b: {
    things: ['thermos@og4:640,128,141'], egon: 'idle/paper look .1 ~point/paper say:1 look/paper .1 again', m: 'look ! .0.6 sweat .0.6 again',
    after: {
      0: { m: '~point say:1 cheer .0.4 ~show say:0.6', egon: 'look/paper .0.8 idle/- l *24 @560,142 hide' },
      1: { m: 'reach .0.3 carry/folder l *30 @560,142 hide', egon: '.1 @660,142 l sit look/paper .1 ~show say:0.6 look/paper .1' },
      2: { m: 'nod .0.6 ~thumbs .0.4 nod', egon: 'nod .0.6 ~thumbs/paper .0.4 look/paper' }
    }
  },
  sq_raum_phoenix_2c: {
    m: 'type .0.6 look ! .0.8 type .0.6 ? .0.6 again',
    after: {
      0: { holds: 8, shots: ['eg:420,110,1.9+1.4-8'], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:420,142< hidden' }, m: 'stand *40 @560,138 hide', me: '.1.4 back ~show say:1 ~point say:0.6 look .1', gabi: '.2.4 look ! sweat .1 ... .0.8 type' },
      1: { m: 'type .0.4 push .0.3 type .0.6 push .0.3 type .0.6 look heart .0.6 cross' },
      2: { m: 'type .0.8 push .0.4 look .1.6 ! .0.4 shiver sweat .0.8 cross' }
    }
  },
  sq_gemba_walk: {
    wichtig: 'idle/clipboard look .0.8 write/clipboard .0.6 look/clipboard .0.8 again', m: 'type .0.6 l look .0.3 r sweat .0.6 type .0.6 again',
    after: {
      0: { m: 'type .0.3 type .0.3 push .0.2 type .0.4 ~point say:0.8 type .0.4 again', wichtig: 'write/clipboard note .0.6 look/clipboard .0.4 write/clipboard .0.6 again' },
      1: { m: 'stand l ~show say:0.8 .1.4 ~thumbs .0.4 nod', wichtig: 'idle/- .0.6 reach .0.4 push/cable .0.4 cheer/cable heart .0.6 ~show/cable say:0.8 heart' },
      2: { m: 'show/ball .0.4 push/ball .0.3 idle/ball type .0.6 push/ball .0.3 type .0.6 again', wichtig: 'look ? .0.8 write/clipboard .0.8 look/clipboard .0.6 again' },
      3: { m: 'type .0.6 sweat .0.4 type .0.6 sweat .0.4 again', wichtig: 'look .1.2 write/clipboard .1.6 write/clipboard ... .1' }
    }
  },
  sq_gemba_walk_2a: {
    m: 'type .0.6 look ! .0.6 ... .0.8 again',
    after: {
      0: { m: 'type .0.6 push .0.4 type .0.6 nod heart money .0.8' },
      1: { m: 'reach .0.3 carry/folder .0.4 l push/folder .0.4 idle/- r type .0.6 ...' },
      2: { m: 'type .0.6 type .0.4 push .0.4 .1 look ! .0.6 sleep sad .0.8 ~shrug' }
    }
  },
  sq_gemba_walk_2b: {
    m: 'type .0.6 look ! .0.6 sweat .0.6 again',
    after: {
      0: { holds: 9, shots: ['og4:620,110,1.9+1.4-9'], extras: { me: 'mueller@og4:600,140> hidden', a: 'clerk1@og4:636,142< write/paper', b: 'clerk2@og4:656,142< idle', c: 'hrclerk@og4:676,142< write/paper' }, m: 'stand *40 @560,138 hide', me: '.1.4 back ~show say:1 ~point say:0.8 ~show say:0.6 nod', a: 'write/paper .1.6 nod .0.8 write/paper', b: 'look .1.6 type .0.8 nod', c: 'write/paper .2 nod heart' },
      1: { m: 'l ~show say:1 sad .0.6 ~shrug' },
      2: { line: { floor: 'og1', x: 150, y: 132, w: 90 }, people: { chantal: 'og1:150,132> sit' }, m: 'phone/phone say:0.8 nod/phone .0.6 idle/- type', chantal: 'phone/phone heart .0.6 cheer/phone note .0.6 write/paper' }
    }
  },
  sq_gemba_walk_2c: {
    wichtig: 'show/driver heart .0.8 ~show/driver say:1 again', m: 'look ? .0.8 ... .0.6 again',
    after: {
      0: { m: '~point say:0.8 .1 nod', wichtig: 'cheer/driver heart .0.6 nod' },
      1: { m: 'nod say:0.8 ~thumbs .0.4', wichtig: 'cheer/driver heart .0.6 clap/-' },
      2: { m: '~cross say:1 ~point say:0.6', wichtig: 'look/driver sad .0.8 l *24 @470,130 hide' }
    }
  },
  sq_gemba_walk_2d: {
    m: 'type .0.6 look ? .0.6 type .0.6 again',
    after: {
      0: { m: 'type .0.6 push .0.4 type ... .0.6 nod' },
      1: { m: 'reach .0.3 show/ball .0.6 push/ball .0.4 note .0.6 type' },
      2: { m: 'type .0.4 type .0.4 type .0.4 push .0.4 heart money .0.6' }
    }
  },
  sq_starthilfe: {
    things: [thing('car', 'eg', 816, 154, { col: '#c0392b', depth: 146 })], markus: 'r push/key .0.4 sweat .0.6 ~show say:1 shiver .0.4 again', m: 'look .0.6 ? .0.6 again',
    after: {
      0: { m: '~show say:0.8 ~shrug .0.4', markus: '! .0.4 yell anger say:1 l *50 @700,146 hide' },
      1: { things: [thing('car', 'eg', 816, 154, { col: '#c0392b', depth: 146, way: [[3.8, 816], [5.4, 980]] })], m: 'phone/phone say:0.6 .1.2 look ? .0.6 ! cheer', markus: '.3 r *60 @830,152 hide' },
      2: { things: [thing('car', 'eg', 816, 154, { col: '#c0392b', depth: 146 }), thing('car', 'eg', 600, 158, { col: '#e8dfae', roof: 'taxi', depth: 158, way: [[0.8, 600], [2.4, 740], [4, 740], [5.6, 980]] })], m: 'phone/phone say:0.6 idle/- ~point', markus: '.2.6 sad .0.4 *40 @760,156 hide' }
    }
  },
  sq_starthilfe_2a: {
    markus: 'show/bottle say:1 ~show/bottle say:0.6 again', m: 'look ? .0.6 again',
    after: {
      0: { m: 'reach .0.3 carry/bottle .0.4 nod', markus: 'idle/- heart .0.6 type' },
      1: { m: '~point say:1 cross', markus: '... .0.6 stand l *30 @700,136 hide' },
      2: { m: '~shrug .0.6 l *30 @700,136 hide', markus: 'look/bottle sad .0.8' }
    }
  },
  sq_starthilfe_2b: {
    markus: 'look sad .1 ~show say:1 again', m: 'l look ? .0.8 again',
    after: {
      0: { line: { floor: 'og1', x: 150, y: 132, w: 90 }, people: { chantal: 'og1:150,132> sit' }, m: 'phone/phone say:0.8 nod/phone', chantal: 'phone/phone ! heart .0.6 cheer/phone note', markus: 'look .1 ? .0.6' },
      1: { m: '~show say:1 nod .0.8 ~show say:0.6', markus: 'nod .1 look .1 ~thumbs say:0.6' },
      2: { m: '~point say:0.8 cheer', markus: '? .0.6 cheer .0.4 push .0.3 ~thumbs heart' }
    }
  },
  sq_starthilfe_2c: {
    things: [thing('van', 'eg', 838, 152, { scratched: true, depth: 145 })], kevin: 'look sweat .0.8 ~shrug .0.6 again', markus: 'cross sad .0.8 again', m: 'look .0.6 r look ? .0.6 again',
    after: {
      0: { m: 'phone/phone say:0.8 idle/- write/paper .0.6 nod', kevin: 'sad .0.8 cross', markus: 'anger .0.4 cross' },
      1: { m: 'look .0.6 ~shrug .0.4 ... .0.6 nod', kevin: 'heart .0.4 nod', markus: 'nod .0.6' },
      2: { things: [thing('van', 'eg', 838, 152, { scratched: true, depth: 145, lasts: 3.4 }), thing('van', 'eg', 838, 152, { depth: 145, late: 3.4 })], m: 'phone/phone say:0.6 idle/- look .1', kevin: '... .1', markus: 'look .1' }
    }
  },
  sq_lichterkette: {
    things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), thing('glow', 'og3', 330, 92, { w: 60, h: 40, col: '255,200,120', a: 0.18, depth: 700 })], dark: { og3: [0, 0.35] }, chantal: 'cheer heart .0.6 ~show say:1 again', m: 'look ! .0.6 r look .0.6 l ? .0.6 again',
    after: {
      0: { things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), thing('glow', 'og3', 330, 92, { w: 60, h: 40, col: '255,200,120', a: 0.18, depth: 700, lasts: 1 })], dark: { og3: [1, 0] }, m: 'r reach .0.4 push .0.4 l nod', chantal: '.1 show/lights sad .1.2 ~show/lights say:0.8 sad' },
      1: { dark: { og3: [1.2, 0] }, m: 'r reach .0.4 tinker .0.8 push .0.3 l nod', chantal: '.1.4 cheer heart .0.6 clap' },
      2: { dark: { og3: [2.2, 0] }, m: 'r reach .0.4 tinker/ties .1 tinker/ties .0.8 push .0.4 l nod heart', chantal: 'look .2 heart .0.6 cheer' }
    }
  },
  sq_lichterkette_2a: {
    m: 'look sweat .0.6 ... .0.6 again',
    after: {
      0: { m: 'cross .1 ~shrug .0.6 drink/mug' },
      1: { m: 'reach .0.3 show/lights say:0.8 push/lights .0.4 idle/- heart' },
      2: { m: 'chat/phone note .0.6 push/phone .0.4 idle/- cheer .0.4' }
    }
  },
  sq_lichterkette_2b: {
    things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), 'bottleglow@og3:416,110,131', thing('tablefan', 'og3', 404, 114, { depth: 131 }), 'carbattery@og3:432,132,134'], m: 'look ! .0.6 r inspect .0.8 ... .0.6 again',
    after: {
      0: { things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), thing('sign', 'og3', 470, 104, { text: ['LADEPUNKT 3. OG', 'CHARGING POINT 3F'], col: '#2f3b55', late: 1.6, depth: 1 })], m: 'r reach .0.4 tinker/driver .0.8 push .0.4 nod' },
      1: { things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), thing('tablefan', 'og3', 404, 114, { depth: 131 }), 'carbattery@og3:432,132,134'], m: 'r reach .0.4 show/bottle heart .0.6 l look .0.4 nod/bottle' },
      2: { things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), thing('lavalamp', 'og3', LAVA.x, LAVA.y, { late: 1.6, depth: 132 })], m: 'r reach .0.4 push .0.3 reach .0.4 push .0.3 ~cross .0.4 nod' }
    }
  },
  // ---------- ninth part: the copier in its box, Markus' circle, Kevin's voice, Gabi's intel, the traps ----------
  sq_lichterkette_2c: {
    things: [...MINDCORNER, thing('cupboard', 'og3', 420, 132, { depth: 130 }), thing('glow', 'og3', 330, 92, { w: 60, h: 40, col: '255,200,120', a: 0.18, depth: 700 })], wichtig: 'look .0.8 inspect .0.8 heart .0.4 ~show say:1 again', m: 'look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: 'look .0.6 r *30 @470,134 hide', wichtig: 'look .1.2 write/paper .0.8 nod/paper .0.6 write/paper' },
      1: { m: '~point say:1 nod', wichtig: 'nod .0.6 write/paper .0.8 ~thumbs/paper' },
      2: { m: '~show say:0.8 nod .0.4', wichtig: 'look .0.4 ~thumbs say:0.8 heart .0.6 nod' }
    }
  },
  sq_kopierer_karton: {
    things: [BIGBOX], m: 'look .0.6 inspect .0.8 ? .0.4 r lean .1 again',
    after: {
      0: { view: { x: 738 }, things: [BIGBOX, 'mug@og3:744,90,124+0.8', thing('sign', 'og3', 760, 102, { text: ['MEETINGPOINT K1', 'MEETING POINT K1'], col: '#2f3b55', late: 1.4, depth: 123.5 })], m: 'reach .0.4 push/mug .0.4 idle/- reach .0.4 push/paper .0.4 idle/- ~thumbs' },
      1: { things: [thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123, lasts: 1.6 }), 'bubblewrap@og3:760,132,131+1.6'], m: 'r reach .0.4 push/cutters .0.6 tinker/cutters .0.6 idle/- reach .0.3 show/manual .0.8 tinker .1 look/manual .0.6 nod/manual' },
      2: { m: 'chat/phone .0.8 type/phone .0.6 chat/phone .0.6 sleep ... .0.8' }
    }
  },
  sq_kopierer_karton_2a: {
    things: [BIGBOX], m: 'look .0.6 r look .0.6 ... .0.6 again',
    after: {
      0: { m: 'chat/phone .0.6 push/phone .0.4 idle/- heart .0.6 cross' },
      1: { m: 'chat/phone .0.8 push/phone .0.4 look/phone .0.6 ~shrug/phone' },
      2: { m: 'reach .0.3 push/paper .0.4 idle/- look .0.8 ~shrug .0.6 drink/mug' }
    }
  },
  sq_kopierer_karton_2b: {
    things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), ...AUDIENCE], extras: { a: 'cfo@og1:530,142> sit', b: 'clerk1@og1:508,142> sit', c: 'hrclerk@og1:632,142< sit', d: 'clerk2@og1:654,142< sit' }, a: 'say:1 ~point .0.6 look .0.8 again', b: 'write/paper .1 look .0.6 again', c: 'look .0.8 nod .1 again', d: 'zzz .1.4 look .0.6 again', m: '^-30,-1 r sit look .1 sweat .0.8 again',
    after: {
      0: { m: 'sit look .1.4 sleep zzz .1.2 look ! .0.4 nod .1 again' },
      1: { line: { floor: 'og5', x: 748, y: 126, w: 90 }, people: { wichtig: 'og5:748,126< sit' }, m: 'sit phone/phone say:0.8 .0.6 nod/phone', wichtig: 'phone/phone say:0.6 ~point/phone .0.4 nod/phone', a: '.1.6 look ! .0.4 idle ...', b: '.1.6 idle', c: '.1.6 look', d: '.1.6 look' },
      2: { holds: 9, shots: ['og3:724,104,1.9+1.4-9'], extras: { me: 'mueller@og3:696,132> hidden', k: 'kevin@og3:756,132< hidden' }, things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), ...AUDIENCE, thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123, lasts: 4.2 }), thing('printer', 'og3', 732, 124, { feeds: true, late: 6.4, depth: 123 })], m: 'stand *40 @500,140 hide', me: '.1.4 back reach .0.4 push/cutters .0.6 tinker .1.2 tinker/driver .1 idle/- cheer', k: '.1.4 back reach .0.4 tinker .1 push .0.4 tinker .1 cheer note .0.6 phoneup' }
    }
  },
  sq_kopierer_karton_2c: {
    things: [BIGBOX, 'cactus@og3:744,90,124', 'cake@og3:732,90,124'], gabi: 'cheer .0.6 ~show say:1 cheer .0.6 again', chantal: 'phoneup .0.8 selfie .0.6 heart again', m: 'look .0.6 chat/phone ! .0.6 look .0.6 again',
    after: {
      0: { m: 'chat/phone .0.6 push/phone .0.4 idle/- cross heart .0.8 cross', gabi: 'cheer .0.6 again', chantal: 'selfie .0.6 again' },
      1: { things: [thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123, lasts: 1.8 }), 'cactus@og3:744,90,124-1.6', thing('printer', 'og3', 732, 124, { feeds: true, late: 4.4, depth: 123 })], m: 'reach .0.4 push/cutters .0.6 tinker .1 tinker/driver .1 idle/- nod', gabi: 'look ... .1 sad .0.8', chantal: 'look ... .1.2 sad' },
      2: { m: 'write/paper .0.8 push/paper .0.4 idle/- nod .0.6 drink/mug', gabi: 'cheer heart .0.6 clap', chantal: 'selfie heart .0.6 again' }
    }
  },
  sq_phone_alpha: {
    line: { floor: 'og1', x: 806, y: 132, w: 90 }, things: [ZOOM('alpha')], m: 'r look/phone ? .0.6 look/phone ... .0.6 again', markus: 'chat/phone .0.4 cheer/phone .0.4 chat/phone .0.5 again',
    nodes: {
      mute: { things: [ZOOM('alpha')], m: 'r push/phone .0.4 look/phone heart .0.8 again', markus: 'chat/phone .0.4 cheer/phone .0.4 chat/phone .0.4 again' },
      exit: { things: [], m: 'r chat/phone .0.6 push/phone .0.4 look/phone .0.6 again', markus: 'look/phone ! .0.6 ~thumbs/phone .0.6 chat/phone .0.6 again' },
      join: { m: 'r chat/phone .0.6 look/phone sweat .0.6 again', markus: 'look/phone ! cheer/phone .0.6 chat/phone .0.4 again' }
    },
    after: {
      end_mute: { things: [], m: 'r push/phone .0.3 idle/- type heart .0.8 type', markus: 'chat/phone .0.6 cheer/phone .0.6 again' },
      end_exit: { m: 'r push/phone .0.3 idle/- type .0.6 nod', markus: 'chat/phone .0.8 ~thumbs/phone' },
      end_join: { m: 'r push/phone .0.4 idle/- look ... .0.8 sweat .0.6 type', markus: 'cheer/phone note .0.6 chat/phone' }
    }
  },
  sq_alpha_2a: {
    things: [ZOOM('gymselfie')], m: 'r look/phone ! .0.4 ... .0.6 push/phone .0.4 look/phone sweat .0.6 again',
    after: {
      0: { things: [], m: 'r push/phone .0.4 idle/- sleep heart .1 type' },
      1: { things: [ZOOM('nightmon')], m: 'r chat/phone note .0.6 cheer/phone .0.6 look/phone heart .0.6' },
      2: { things: [ZOOM('offline')], m: 'r push/phone .0.6 idle/- sleep zzz .1.2 sleep heart' }
    }
  },
  sq_phone_kevin_voice: {
    people: { kevin: 'og2:600,130> sit' }, things: [ZOOM('voice')], m: 'r look/phone ? .0.6 l look .0.4 r look/phone ... .0.6 again', kevin: 'phone/phone .0.6 l look .0.3 r phone/phone .0.6 again',
    nodes: {
      listen: { things: [ZOOM('voice')], m: 'r phone/phone .1 sleep/phone zzz .1 phone/phone .1 again', kevin: 'type .0.8 drink/can .0.6 type .0.8 again' },
      schreib: { m: 'r chat/phone anger .0.4 look/phone .0.6 ! .0.4 sleep/phone sad .0.6 again', kevin: 'phone/phone .0.6 type .0.4 phone/phone .0.6 again' },
      speed: { things: [ZOOM('voice')], m: 'r phone/phone .0.4 ? .0.4 phone/phone .0.4 ~shrug .0.4 again', kevin: 'type .0.8 again' }
    },
    after: {
      end_listen: { things: [], m: 'r push/phone .0.3 stand l *30 @618,132 reach .0.4 push .0.3 push .0.3 idle ~thumbs .0.6', kevin: '.2.4 look ! cheer heart .0.6 ~thumbs' },
      end_kapit: { things: [ZOOM('voice', { lasts: 1 })], m: 'r phone/phone .1 idle/- type .0.4 push .0.3 type nod', kevin: '.1.8 look ! cheer .0.6 type' },
      end_anruf: { things: [], m: 'r phone/phone say:0.6 .0.6 ~point say:0.6 nod/phone .0.4 idle/-', kevin: 'phone/phone ! say:0.6 .0.6 push .0.3 push .0.3 cheer/phone heart' },
      end_speed: { things: [ZOOM('voice')], m: 'r look/phone ... .0.6 push/phone .0.3 stand l *30 @618,132 reach .0.4 push .0.3 push .0.3 idle sleep sad', kevin: '.2.4 look ! cheer heart' }
    }
  },
  sq_kevin_voice_2a: {
    kevin: 'show/phone heart .0.6 ~show say:1 cheer .0.6 again', m: 'l look ? .0.6 ... .0.6 again',
    after: {
      0: { m: 'r type .0.6 type .0.6 push .0.3 type heart', kevin: 'look .1 ! cheer heart .0.6 ~thumbs' },
      1: { line: { floor: 'og1', x: 150, y: 132, w: 90 }, people: { chantal: 'og1:150,132> sit' }, m: 'r phone/phone say:0.6 nod/phone', chantal: 'phone/phone ! heart .0.6 cheer/phone note', kevin: 'look .0.8 ? .0.6 cheer note' },
      2: { m: 'r type .0.6 push .0.3 idle nod', kevin: 'look .0.6 ~show say:0.8 ? .0.6 ~thumbs' }
    }
  },
  sq_phone_gabi_intel: {
    line: { floor: 'eg', x: 420, y: 124, people: 1 }, m: 'r look/phone ! .0.5 look/phone sweat .0.6 again', gabi: 'chat/phone .0.5 l look .0.3 r chat/phone .0.5 again',
    nodes: {
      info: { m: 'r look/phone ! .0.5 shiver/phone sweat .0.5 again', gabi: 'chat/phone .0.4 l look .0.3 r chat/phone .0.4 again' },
      rein: { m: 'r chat/phone .0.5 look/phone ? .0.6 again', gabi: 'chat/phone note .0.6 again' }
    },
    after: {
      end_ruhe: { m: 'r push/phone .0.3 idle/- type .1 look/watch .0.6 type .0.8 look/watch sweat', gabi: 'chat/phone .0.8 type' },
      end_prep: { m: 'r push/phone .0.3 idle/- type .0.4 type .0.4 push .0.3 type .0.4 ~thumbs .0.4 type', gabi: 'chat/phone note .0.6 type' },
      end_warten: { m: 'r push/phone .0.3 idle/- drink/mug .1.4 type .0.8 look ! .0.4 sleep sad', gabi: 'type .1' },
      end_protokoll: { m: 'r chat/phone .0.4 reach .0.3 show/pen heart .0.6 idle/- type', gabi: 'chat/phone note .0.6 write/paper' },
      end_kneifen: { m: 'r push/phone .0.4 idle/- type ... .0.8 type', gabi: 'look/phone .0.6 chat/phone ... .0.6' }
    }
  },
  sq_intel_2a: {
    things: [thing('slide', 'og1', 560, 82, { s: 'costs', depth: 1 })], m: '^-30,-1 r sit write/pen .0.8 look .0.6 write/pen .0.8 again',
    after: {
      0: { people: { wichtig: 'og1:610,139< sit' }, m: 'stand ~show say:1 ~point say:0.8 .0.6 sit', wichtig: '.0.8 look ! .0.6 ~thumbs .0.6 nod' },
      1: { m: 'sit write/pen .0.6 look .0.4 write/pen .0.6 heart .0.6 again' },
      2: { m: 'sit write/pen .0.6 look .0.4 write/pen .0.4 push/pen .0.4 write/pen .0.6 again' }
    }
  },
  sq_falle_tuer: {
    extras: { s: 'cfo@eg:640,134< carry/suitcase' }, m: 'l look .0.6 ? .0.6 r look .0.6 again', s: '*30 @572,134 nod .0.8 ~show/suitcase .0.6 again',
    after: {
      0: { m: 'l *30 @470,134 hide', s: 'look .0.4 ! .0.6 push .0.3 idle/suitcase .1 cross anger .0.6' },
      1: { m: 'r ~show say:0.8 .0.6 ? .0.8 sad ~shrug say:0.6 sweat', s: 'look ! .0.4 reach .0.3 inspect/suitcase .0.8 ~show say:0.8 sweat .0.4 show/card ...' },
      2: { m: 'r push .0.6 idle nod .0.6 l *30 @470,134 hide', s: 'cheer/suitcase heart .0.4 *30 @470,136 hide' }
    }
  },
  sq_falle_kuchen: {
    things: ['cakeplate@og1:600,119,141', thing('note', 'og1', 584, 116, { col: '#f4f4ef', depth: 142 })], m: 'look .0.8 ! .0.6 r look .0.6 l ? .0.8 again',
    after: {
      0: { m: 'l *30 @520,140 look ? .0.8 r *30 @660,140 look ? .0.8 l *30 @580,140 sad ~shrug' },
      1: { extras: { s: 'hrclerk@og1:660,140< hidden' }, m: 'reach .0.3 drink/cake heart .1 drink/cake .0.8 idle/cake', s: '.2.2 back *30 @620,140 l look ! .0.6 reach .0.4 carry/tray l *30 @520,140 hide' },
      2: { things: ['cakeplate@og1:600,119,141-2', 'crumbs@og1:596,119,141+2', thing('note', 'og1', 584, 116, { col: '#f4f4ef', depth: 142 })], m: 'look .0.8 sad r *30 @700,140 hide' }
    }
  },
  sq_falle_meeting: {
    things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), ...AUDIENCE], extras: { a: 'clerk1@og1:530,142> sit', b: 'cfo@og1:508,142> sit', c: 'hrclerk@og1:632,142< sit', d: 'clerk2@og1:654,142< sit' }, a: '~point say:0.8 look .0.6 again', b: 'look .1 again', c: 'look .0.8 again', d: 'look .1.2 again', m: 'look ! .0.6 sweat .0.6 again',
    after: {
      0: { m: '*30 @592,134 l sit ~show say:1 .1 look .1 sweat ~show say:0.6 .1 again', a: 'write/paper .1 nod .0.8 again', b: 'look .1 nod .0.6 again', c: 'write/paper .1.2 again', d: 'nod .1 again' },
      1: { people: { wichtig: 'og1:610,139< sit' }, m: '~show say:0.6 l *30 @480,124 hide', wichtig: '.0.6 look .1 write/paper .0.8 look' },
      2: { m: '~show say:0.8 ~thumbs .0.4 l *30 @480,124 hide', a: 'nod .0.6 write/paper .0.8' }
    }
  },
  sq_falle_pflanze: {
    m: 'look .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { m: 'look .0.6 ~shrug l *30 @416,138 hide' },
      1: { m: 'chat/phone .0.6 type/phone .0.6 push/phone .0.3 idle/- nod .0.6 l *30 @416,138 hide' },
      2: { things: [thing('puddle', 'og2', 498, 130, { w: 26, late: 2.6, depth: 100 }), 'zap@og2:510,120,130+3.4-1'], m: 'l *30 @292,134 hide .1.4 back *30 @494,125 r push/bucket .1 idle/bucket ! .0.4 shiver sweat .0.6 knees wash/- sad' }
    }
  },
  // ---------- tenth part: the tool cart, the headphones, the traps, the consultant, the fruit ----------
  sq_handwerker_wagen: {
    things: ['cart@og2:492,114,115'], m: 'r look .0.6 inspect .0.8 ? .0.4 l look .0.4 r look .0.6 again',
    after: {
      0: { m: 'reach .0.4 push .0.4 idle nod .0.6 l *30 @416,138 hide' },
      1: { m: 'reach .0.4 show/tape .0.3 idle/- l look .0.3 r look sweat .0.4 l *34 @416,138 hide' },
      2: { holds: 9, shots: ['og3:820,104,1.9+1.4-9'], extras: { me: 'mueller@og3:770,134> hidden', f: 'foreman@og3:846,132<' }, m: 'stand *36 @473,106 hide', me: '.1.4 back *30 @800,134 look .1.4 ~show say:0.8 .0.6 reach .0.3 show/tape heart nod', f: '~show say:1 ~point say:0.8 .0.6 r look .0.6 l reach .0.4 push/tape .0.4 idle/- ~thumbs say:0.6' }
    }
  },
  sq_handwerker_wagen_2a: {
    m: 'l look sweat .0.8 again',
    after: {
      0: { m: 'r reach .0.3 show/tape .0.4 l push/tape .0.4 idle/- sad nod' },
      1: { m: '~shrug say:0.8 ~show say:0.6 cross .0.8' },
      2: { m: 'r reach .0.3 show/mug .0.4 l push/mug .0.4 idle/- nod .1 nod .1 nod .1' }
    }
  },
  sq_kopfhoerer_fund: {
    things: ['headset@og1:592,126,141'], m: 'look .0.6 inspect .0.8 ? .0.6 l look .0.4 r again',
    after: {
      0: { things: ['headset@og1:592,126,141-0.6'], m: 'reach .0.4 +headphones note .0.8 heart .0.8 nod' },
      1: { holds: 9, things: ['headset@og1:592,126,141-0.6'], shots: ['eg:420,110,1.9+1.4-9'], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:420,142< hidden' }, m: 'reach .0.4 carry/headphones l *30 @480,124 hide', me: '.1.4 back show/headphones say:0.6 push/headphones .0.4 idle/- nod', gabi: '.2 reach .0.3 write/paper .0.8 push .0.3 ~show say:0.8' },
      2: { m: 'look .0.6 ~shrug l *30 @480,124 hide' }
    }
  },
  sq_kopfhoerer_fund_2a: {
    things: ['headset@og2:706,117,137'], m: 'l look ! .0.6 r look sweat .0.6 l look .0.6 again',
    after: {
      0: { m: 'l ~show say:1 sad say:0.6 .0.8 heart nod' },
      1: { things: ['headset@og2:706,117,137-0.6'], m: 'r reach .0.3 l show/headphones say:0.8 push/headphones .0.4 idle/- nod' },
      2: { m: 'l ~shrug say:0.6 r type .1 sweat .0.6 type' }
    }
  },
  sq_schacht_2: {
    egon: 'carry/box .0.4 r push/box .0.4 idle/- shiver sweat .0.6 ~point say:0.8 again', m: 'look ? .0.6 again',
    after: {
      0: { m: '~show say:0.6 .1 look ! .0.4 shiver .1', egon: 'look .0.6 ~show say:0.6 reach .0.3 carry/box l *16 @760,124 r look ~point/box say:0.8 l *16 @700,128 hide' },
      1: { m: 'reach .0.3 carry/box .0.4 l *14 @770,124 look ! .0.6 shiver', egon: 'reach .0.3 carry/box l *14 @760,124 r ~point/box say:0.8 l *14 @700,128 hide' },
      2: { m: 'nod .0.4 r *30 >30 hide', egon: 'carry/box .0.6 shiver .0.6 l *14 @700,128 hide' }
    }
  },
  sq_handwerker_wagen_2b: {
    m: 'l look ? .0.8 again',
    after: {
      0: { m: '~cross say:0.8 nod .0.6 r *30 @690,132 sit type' },
      1: { m: '~point say:0.8 .0.6 r *30 @690,132 sit type' },
      2: { m: 'reach .0.4 inspect/phone .0.8 push/phone .0.3 push/phone .0.3 idle/- ~thumbs .0.4 heart' }
    }
  },
  sq_kopfhoerer_fund_2b: {
    things: ['headset@eg:404,117,141'], gabi: '~show say:1 push .0.4 ~point say:0.6 again', m: 'look ? .0.6 again',
    after: {
      0: { things: ['headset@eg:404,117,141-1'], m: '~cross say:0.6 ~point say:0.6 nod', gabi: 'look .0.4 ~shrug .0.4 reach .0.3 push .0.4 idle type' },
      1: { things: ['headset@eg:404,117,141-0.6'], m: 'reach .0.4 show/headphones heart .0.6 nod', gabi: 'look .0.6 heart .0.4 phone/phone' },
      2: { m: '~point say:0.8 ~show say:0.6', gabi: 'look ! .0.8 heart .0.6 reach .0.3 +headphones note' }
    }
  },
  sq_zettel_monitor: {
    things: [thing('note', 'og3', ROOT_NOTE.x, ROOT_NOTE.y, { col: '#f2e27a', depth: 137 })], m: 'r look ! .0.6 inspect .0.8 l look .0.4 r ? .0.6 again',
    after: {
      0: { things: [thing('note', 'og3', ROOT_NOTE.x, ROOT_NOTE.y, { col: '#f2e27a', depth: 137, lasts: 0.8 })], m: 'reach .0.4 show/paper .0.4 idle/paper .0.4 *30 @112,132 type .1.2 type .1 nod' },
      1: { things: [thing('note', 'og3', ROOT_NOTE.x, ROOT_NOTE.y, { col: '#f2e27a', depth: 137, lasts: 0.8 })], m: 'reach .0.4 show/paper .0.6 idle/paper nod' },
      2: { people: { clerk1: 'og3:30,132> sit' }, things: [thing('note', 'og3', ROOT_NOTE.x, ROOT_NOTE.y, { col: '#f2e27a', depth: 137, lasts: 2.6 }), thing('note', 'og3', 66, 118, { col: '#f4f4ef', late: 3.2, depth: 138 })], m: '~show say:1 ~point say:0.8 .0.6 nod', clerk1: 'look .1.6 nod sad .0.4 reach .0.4 write/paper .0.8 nod' },
      3: { m: 'look .0.6 r *30 @112,134 hide' }
    }
  },
  sq_maus_falle: {
    things: [TRAP(770), TRAP(792)], egon: 'look .0.8 inspect .0.6 ~show say:0.8 cross .0.6 again', m: 'look .0.8 ? .0.6 again',
    after: {
      0: { m: '~show say:1 ~point say:0.6 nod', egon: 'cross .0.6 ~shrug .0.4 kneel reach .0.4 tinker .0.8 stand nod' },
      1: { m: 'reach .0.3 show/chocolate .0.4 push/chocolate .0.4 idle/- heart', egon: 'reach .0.3 show/chocolate .0.4 kneel push/chocolate .0.6 stand idle/- heart' },
      2: { m: 'l *30 @720,148 look .0.6 r *30 @860,148 ! .0.4 ~point', egon: '.1.6 *30 @846,148 kneel tinker/driver .1.2 stand ~thumbs .0.4' },
      3: { m: 'look .0.4 r *30 @880,148 hide', egon: 'look .1.4 ... .0.8' }
    }
  },
  sq_bernd_schreibtisch: {
    things: [thing('boxes', 'og1', 800, 132, { n: 2, high: 1, depth: 133 }), 'mug@og1:830,117,134'], m: 'l look .0.6 ? .0.6 again',
    after: {
      0: { m: '~show say:0.8 ~shrug .0.6 nod' },
      1: { m: 'l *30 @828,132 reach .0.4 type .1 type .0.8 push .0.4 type .1 nod' },
      2: { m: 'l *30 @828,132 reach .0.4 type .0.6 push .0.4 nod' },
      3: { things: [thing('boxes', 'og1', 800, 132, { n: 2, high: 1, depth: 133 }), 'mug@og1:830,117,134-1', thing('sign', 'og1', 812, 116, { text: ['DETLEF', 'DETLEF'], col: '#2f3b55', late: 2.4, depth: 134 })], m: 'l *30 @828,132 reach .0.4 carry/mug .0.4 push/mug .0.4 idle/- reach .0.3 push/pen .0.6 idle/- nod' }
    }
  },
  sq_alufolie_einkauf: {
    view: { x: 638, z: 1.55 }, things: [...FOILED()], extras: { a: 'foilhat@og3:640,134< show/foil', b: 'clerk1@og3:660,134< idle', c: 'clerk2@og3:620,134< idle' }, a: 'show/foil .0.8 ~point/foil .0.6 again', b: 'look .1 again', c: 'look .0.8 ? .0.6 again', m: 'r look .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { view: { x: 638, z: 1.55 }, things: [...FOILED(), thing('cable', 'og3', FLOOR_CABLE.x, FLOOR_CABLE.y, { len: FLOOR_CABLE.w, col: '#3f7fd0', taped: true, late: 2.4, depth: 136 })], m: 'kneel reach .0.4 tinker/cable .1 *20 >60 tinker/tape .1 stand nod', a: 'look .2.4 nod/foil', b: '.2.4 cheer', c: '.2.4 nod' },
      1: { view: { x: 638, z: 1.55 }, things: [...FOILED((i, r) => ({ lasts: 1 + i * 1.4 })), ...ROUTERS.map((r, i) => pic('blankrouter', 'og3', r.x + Math.round(r.w / 2) - 5, r.y, { depth: 134, late: 1 + i * 1.4 }))], m: 'reach .0.4 tinker .0.8 push .0.4 ~show say:1 ~point say:0.6', a: '.2 look/foil ? .0.6 ~show/foil say:0.8', b: '.2 nod', c: '.2 nod' },
      2: { things: [...FOILED((i, r) => ({ lasts: 1.2 + i * 0.6 })), ...ROUTER_WALL.xs.map((x, i) => thing('wallrouter', 'og3', x, ROUTER_WALL.y, { depth: 131, late: 1.4 + i * 0.6 }))], m: 'reach .0.4 tinker .0.8 reach .0.4 push .0.6 idle nod', a: '.1.6 look .0.6 nod/foil', b: '.1.6 nod', c: '.1.6 ~thumbs' },
      3: { m: '~point say:1 ~thumbs .0.4', a: 'cheer/foil heart .0.6 reach .0.4 tinker/foil .1 again', b: 'look ... .0.8', c: 'look .0.6 ~shrug' }
    }
  },
  sq_westfluegel_heizung: {
    view: { x: 126, z: 1.7 }, things: [...HEATERS.map(x => thing('heater', 'og3', x, HEATER_Y, { depth: 133 })), thing('cablepile', 'og3', 92, 136, { w: 20, depth: 136 })], egon: '*20 >26 r look .0.6 ~cross .0.6 again', m: 'shiver .0.6 crouch inspect .0.6 stand shiver .0.6 again',
    after: {
      0: { things: [], m: 'crouch reach .0.4 stand carry/box r *30 @240,134 hide', egon: 'look .1 ~shrug' },
      1: { m: '~show say:0.8 r *30 @300,134 hide', egon: '.0.6 r *30 @310,134 hide' },
      2: { m: '~show say:0.8 .0.6 look', egon: 'l look ... .1.6 r look .1' },
      3: { view: { x: 126, z: 1.7 }, things: [...HEATERS.map(x => thing('heater', 'og3', x, HEATER_Y, { depth: 133 })), thing('strips', 'og3', HEATERS[0], HEATER_Y, { xs: HEATERS, late: 2.2, depth: 134 })], m: 'kneel tinker/cable .0.8 stand *20 >80 kneel tinker/cable .0.8 stand write/paper .0.6 nod', egon: 'look .2 nod' }
    }
  },
  sq_kevin_geheim_1: {
    line: { floor: 'og2', x: 600, y: 130, w: 90 }, people: { kevin: 'og2:600,130> sit' }, m: 'r look/phone ? .0.6 l look .0.4 r look/phone .0.6 again', kevin: 'chat/phone .0.4 l look .0.3 r look .0.3 chat/phone .0.4 again',
    nodes: { frage: { m: 'r chat/phone .0.5 look/phone ... .0.6 again', kevin: 'chat/phone .0.4 l look .0.3 r look .0.3 chat/phone sweat .0.4 again' } },
    after: {
      end_zusage: { m: 'r push/phone .0.3 idle/- type .0.8 l look ? .0.6 r type', kevin: 'chat/phone ~thumbs/phone .0.6 type' },
      end_absage: { m: 'r push/phone .0.3 idle/- type .1 look ? .0.8 type', kevin: 'look/phone .0.6 sad type' }
    }
  },
  sq_kevin_geheim_2: {
    things: [thing('blinklamp', 'og3', 832, 52, { depth: 700 })], kevin: 'l look .0.4 r look .0.4 ~show say:1 ~point say:0.8 r *30 @884,132 hide', m: 'look ? .1.4 r look .0.8 inspect .0.6 look ? .0.8 inspect .0.6 again',
    after: {
      0: { extras: { k: 'kevin@og3:884,132< hidden' }, m: 'r yell say:0.8 .0.6 look .1.2 sad l *30 @760,132 hide', k: '.0.8 back *30 @846,132 l look anger .0.8 cross anger .1' },
      1: { m: 'r *20 @848,128 crouch look .1 inspect .1 again' },
      2: { m: 'look .0.6 l *30 @760,132 hide' }
    }
  },
  sq_berater_1: {
    m: 'l look ? .0.6 ... .0.6 again',
    after: {
      0: { m: '~cross say:0.8 .1 r *30 @560,130 hide' },
      1: { m: '~point say:0.6 l *30 @420,128 hide' },
      2: { m: 'push .0.4 idle nod .0.4 r look ? .0.8 ... .0.6' }
    }
  },
  sq_berater_2: {
    line: { floor: 'eg', x: 420, y: 124, people: 1 }, m: 'r look/phone ! .0.5 look/phone sweat .0.6 again', gabi: 'chat/phone .0.4 l look .0.3 r chat/phone .0.5 again',
    nodes: { projekt: { m: 'r chat/phone .0.4 look/phone ? .0.6 again', gabi: 'chat/phone .0.4 type .0.4 chat/phone .0.4 again' } },
    after: {
      end_melden: { m: 'r push/phone .0.3 idle/- type nod', gabi: 'phone/phone say:0.6 nod/phone .0.4 chat/phone' },
      end_beobachten: { m: 'r look/phone .0.6 ... .0.6 push/phone idle/- type', gabi: 'chat/phone .0.6 ~shrug/phone' },
      end_leugnen: { m: 'r look/phone ! .0.6 sweat .0.6 push/phone idle/- type sweat', gabi: 'chat/phone .0.6 cross/- .0.6' }
    }
  },
  sq_berater_3: {
    things: [thing('flipboard', 'og1', 548, 140, { lines: ['SYNERGIE', 'SYNERGY'], depth: 141 })], m: 'look ? .0.6 inspect .0.6 again',
    after: {
      0: { things: [thing('flipboard', 'og1', 548, 140, { lines: [['SYNERGIE', 'SICHERHEIT'], ['SYNERGY', 'SECURITY']], depth: 141 })], m: '>10 ~show say:1 ~point say:0.6 .1.4 look ... .0.8' },
      1: { m: 'look .0.6 r *30 @700,124 hide' },
      2: { m: '>14 write/paper .0.8 nod .0.6 write/paper .0.8 nod .0.6 again' }
    }
  },
  sq_ersthelfer_2: {
    m: 'l look ? .0.6 ... .0.6 again',
    after: {
      0: { things: ['firstaid@og2:540,124,131'], m: 'reach .0.3 tinker .0.8 push .0.4 write/paper .0.8 push/paper .0.4 idle/- nod' },
      1: { m: '~shrug say:0.6 .0.6 cross' },
      2: { m: 'reach .0.3 show/chocolate say:0.6 push/chocolate .0.4 idle/- nod' }
    }
  },
  sq_obstkorb_1: {
    m: 'look .0.8 ? .0.6 l look .0.4 r look .0.6 again',
    after: {
      0: { m: 'reach .0.4 show/apple .0.4 drink/apple heart .0.6 r *30 @292,134 hide' },
      1: { m: 'reach .0.4 carry/pineapple .0.4 r *30 @292,134 hide' },
      2: { m: 'look .0.6 ~shrug .0.4 r *30 @292,134 hide' }
    }
  },
  sq_obstkorb_2: {
    m: 'look .0.8 inspect .0.6 ... .0.6 again',
    after: {
      0: { m: 'look .0.6 r *30 @292,134 hide' },
      1: { m: 'reach .0.3 write/pen .0.8 reach .0.3 show/banana .0.6 r *30 @292,134 hide' },
      2: { m: 'reach .0.4 show/apple .0.3 l look .0.3 r look sweat .0.3 *36 @292,134 hide' }
    }
  },
  // ---------- eleventh part: the survey, the step challenge, Herr Brandt, the fire door, the washroom case, the orgone tray ----------
  sq_obstkorb_3: {
    things: [thing('sign', 'og2', 150, 106, { text: ['IHRE MEINUNG ZÄHLT!', 'YOUR OPINION COUNTS!'], col: '#2f3b55', depth: 140 }), thing('pic', 'og2', 150, 119, { p: 'qrstand', depth: 139, replaces: 'sq_obstkorb_steht' })], m: 'look .0.8 ? .0.6 inspect .0.6 again',
    after: {
      0: { things: [thing('sign', 'og2', 150, 106, { text: ['IHRE MEINUNG ZÄHLT!', 'YOUR OPINION COUNTS!'], col: '#2f3b55', depth: 140 }), thing('pic', 'og2', 150, 119, { p: 'qrstand', depth: 139, replaces: 'sq_obstkorb_steht' }), thing('slide', 'og2', 196, 96, { s: 'stars', zoom: true, late: 0.6, lasts: 2.4, depth: 700 })], m: 'phone/phone .0.6 push/phone .0.3 push/phone .0.3 idle/- nod r *30 @292,134 hide' },
      1: { things: [thing('sign', 'og2', 150, 106, { text: ['IHRE MEINUNG ZÄHLT!', 'YOUR OPINION COUNTS!'], col: '#2f3b55', depth: 140 }), thing('pic', 'og2', 150, 119, { p: 'qrstand', depth: 139, replaces: 'sq_obstkorb_steht' }), thing('slide', 'og2', 196, 96, { s: 'survey', zoom: true, late: 0.6, depth: 700 })], m: 'chat/phone .1.2 chat/phone .1 look/phone ! .0.6 ... .0.8 again' },
      2: { m: 'phone/phone say:1 .0.6 phone/phone ! .0.6 look/phone sweat .0.8 idle/- look' }
    }
  },
  sq_markus_schritte_1: {
    line: { floor: 'og1', x: 806, y: 132, w: 90 }, m: 'r look/phone ? .0.6 look/phone .0.6 again', markus: 'chat/phone .0.4 cheer/phone .0.4 chat/phone .0.5 again',
    nodes: { austragen: { m: 'r chat/phone .0.5 look/phone sweat .0.6 again', markus: 'chat/phone .0.4 cheer/phone .0.3 chat/phone .0.4 again' } },
    after: {
      end_dabei: { m: 'r push/phone .0.3 idle/- look ... .0.8 l look .0.6 r sweat', markus: 'cheer/phone note .0.6 chat/phone' },
      end_raus: { m: 'r push/phone .0.3 idle/- type', markus: 'look/phone sad .0.6 chat/phone .0.6 cross/- sad' }
    }
  },
  sq_markus_schritte_2: {
    things: ['stepchart@og2:72,100,1'], m: 'look .0.6 inspect .0.8 ! .0.4 sad .0.6 again',
    after: {
      0: { m: 'nod r *44 @473,114 @473,106 hide' },
      1: { extras: { p: 'clerk2@og2:160,136< carry/box hidden' }, m: 'phone/phone .3.4 reach .0.4 push/phone .0.4 idle/- heart .0.6 ~shrug', p: '.0.2 back *24 @72,136 .1.4 r *24 @292,134 hide' },
      2: { m: '+headphones note .0.6 r *44 @473,114 @473,106 hide' }
    }
  },
  sq_brandt_1: {
    things: ['rollup@eg:368,142,141'], extras: { b: 'salesman@eg:392,142>' }, b: '~show say:1 ~point say:0.8 cheer .0.6 again', gabi: 'type .0.6 look ... .0.8 type .0.8 again', m: 'look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: 'nod .1.2 nod .1.2 sleep zzz .0.8 look ! nod .1 r *30 @540,132', b: '~show say:1 .0.8 ~point say:0.8 .0.8 ~show say:1 .0.6 ~thumbs say:0.8 r *30 @540,132 hide' },
      1: { holds: 10, shots: ['og5:730,108,1.9+1.6-10'], people: { wichtig: 'og5:748,126< sit' }, extras: { c: 'salesman@og5:712,128> hidden' }, things: ['rollup@eg:368,142,141', thing('flipboard', 'og5', 680, 128, { lines: [['SYNERGIE-', 'POTENZIAL'], ['SYNERGY', 'POTENTIAL']], late: 3, depth: 127 })], m: 'phone/phone say:0.8 nod/phone .0.4 idle/- r *30 @540,132 hide', b: '.1.4 look ! heart .0.4 r *30 @540,132 hide', c: '.1.6 back ~show say:1 cheer .0.6 ~point say:0.8 again', wichtig: '.1.6 look .0.8 nod heart .0.6 ~thumbs say:0.6 again' },
      2: { gabi: '.1.2 stand ~show say:1 ~point say:0.6 r *30 @540,132 hide', b: '.2.4 look ! sweat .0.4 r *34 @540,132 hide', m: 'l ~show say:0.6 .0.6 look .2.6 heart' }
    }
  },
  sq_brandtuer_1: {
    things: [thing('firedoor', 'og3', 866, 132, { open: true, tie: true, depth: 131 }), thing('boxes', 'og3', 852, 132, { n: 1, depth: 133 })], m: 'look ! .0.6 inspect .0.8 ? .0.6 again',
    after: {
      0: { things: [thing('firedoor', 'og3', 866, 132, { open: true, tie: true, depth: 131, lasts: 1.2 }), thing('firedoor', 'og3', 866, 132, { tie: 'hang', late: 1.2, depth: 131 }), thing('boxes', 'og3', 852, 132, { n: 1, depth: 133 })], m: 'r reach .0.4 push .0.4 idle look .0.6 nod l *30 @760,132 hide' },
      1: { m: 'phone/phone say:0.8 .0.6 nod/phone .0.4 idle/- look .0.6 ~shrug' },
      2: { things: [thing('firedoor', 'og3', 866, 132, { open: true, tie: true, depth: 131, lasts: 1.8 }), thing('firedoor', 'og3', 866, 132, { late: 1.8, depth: 131 }), thing('boxes', 'og3', 852, 132, { n: 1, depth: 133 })], m: 'r reach .0.4 tinker .1 show/tie .0.4 push .0.4 idle/tie write/paper .0.6 idle/tie nod' },
      3: { m: 'look .0.6 r *30 @886,132 hide' }
    }
  },
  sq_brandtuer_2: {
    m: 'type .0.6 look ! .0.6 type .0.6 ? .0.6 again',
    after: {
      0: { m: 'type .0.4 push .0.3 type nod' },
      1: { m: 'type .0.6 push .0.4 .1.2 look ! heart .0.6 type .0.6 nod' },
      2: { m: 'reach .0.4 show/tie .0.6 push/tie .0.4 idle/- write/paper .0.6 push/paper .0.4 nod' }
    }
  },
  sq_wc_fall_1: {
    things: [thing('snippets', 'washroom', 57, 120, { w: 22, n: 9, inks: ['#f4f4ef', '#dfe3e8'] }), 'footprint@washroom:150,112,1', 'greencan@washroom:206,130,131'], m: 'look .0.6 sad .0.4 inspect .0.8 ... .0.6 again',
    after: {
      0: { m: 'l ~show say:1 .0.6 ~shrug .0.4 l *30 @22,128 hide' },
      1: { m: 'crouch inspect .1 stand r *16 >30 inspect .0.8 phone/phone .0.4 push/phone .0.3 idle/- r *16 >34 crouch inspect .0.6 phone/phone .0.4 push/phone .0.3 stand idle/-' },
      2: { m: 'look .0.4 sad l *34 @22,128 hide' },
      3: { things: [thing('snippets', 'washroom', 57, 120, { w: 22, n: 9, inks: ['#f4f4ef', '#dfe3e8'], lasts: 2.4 }), 'footprint@washroom:150,112,1-4.2', 'greencan@washroom:206,130,131-5.6'], m: 'l *16 @64,130 wash/- .1.4 r *20 @150,130 wash/- .1.4 r *20 @200,130 crouch reach .0.4 stand carry/can l *30 @22,128 hide' }
    }
  },
  sq_wc_fall_2: {
    things: [ZOOM('evidence')], m: 'type .0.6 look .0.6 ? .0.6 type .0.6 again',
    after: {
      0: { things: [ZOOM('accesslog')], m: 'type .0.6 type .0.6 push .0.3 look ! .0.6 type' },
      1: { things: [], line: { floor: 'eg', x: 420, y: 124, people: 1 }, people: { gabi: 'eg:420,124> sit' }, m: 'phone/phone say:0.8 .1 look/phone ? .0.6 nod/phone', gabi: 'phone/phone say:0.6 .0.4 type .0.6 phone/phone ...' },
      2: { m: 'reach .0.3 show/can .0.8 l look ? .0.6 idle/- type' },
      3: { things: [ZOOM('evidence', { lasts: 1 })], m: 'type .0.4 push .0.4 type .0.6 sad' }
    }
  },
  sq_wc_fall_3: {
    things: ['greencan@og5:100,124,125'], extras: { k: 'junior@og5:78,119< sit' }, k: '+headphones look .0.8 ~show say:0.6 look .1.4 drink/can .1 again', m: 'look ! .0.6 ? .0.6 again',
    after: {
      0: { m: '~show say:0.4 r *30 @300,126 hide' },
      1: { holds: 9, shots: ['ug:620,110,1.9+2.4-9'], things: ['greencan@og5:100,124,125', thing('seat', 'ug', 600, 132, { dir: 1, depth: 131 })], extras: { j: 'junior@ug:600,132> sit hidden', me: 'mueller@ug:640,132< hidden' }, m: '~show say:1 ~point say:0.6 r *30 @300,126 hide', k: '.1.2 stand r *30 @300,126 hide', me: '.2.6 back ~cross say:0.8 ~point say:0.6 nod', j: '.2.6 back +headphones look .1.4 heart .1 look' },
      2: { m: '~show say:1 .0.6 ~show say:0.6 nod .0.6 sweat' },
      3: { m: '~show say:1 ~shrug .0.4 heart' }
    }
  },
  sq_orgone_parcel: {
    things: ['parcel@og2:706,117,137'], m: 'reach .0.4 inspect .0.8 show/card .0.6 ? .0.4 idle/- again',
    after: {
      0: { things: ['parcel@og2:706,117,137-1', 'orgone@og2:721,108,136+1'], m: 'reach .0.4 push .0.6 idle look .0.8 heart' },
      1: { things: ['parcel@og2:706,117,137-0.8'], m: 'reach .0.3 push .0.4 crouch reach .0.4 stand nod' },
      2: { things: ['parcel@og2:706,117,137-0.6'], m: 'stand reach .0.3 carry/box l *30 @180,136 reach .0.4 push/box .0.4 idle/- r *30 @690,132 sit write/paper .0.6 nod' }
    }
  }
});
