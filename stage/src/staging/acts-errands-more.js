import { alarmAt, thing } from './acts-kit.js';
import { BIGBOX, DRAWER, pic, THERMO, TRAP, ZOOM } from './errand-things.js';
import { worded } from './words.js';
import { DESKS } from '../sim/state.js';
import { MELT } from '../art/rack-left.js';
import { MIND, PHONE_AT } from '../art/furniture.js';
import { CAKE } from '../art/ground-left.js';
import { EGON_CABLE, FLOOR_CABLE, HEATERS, HEATER_Y, LAVA, ROOT_NOTE, ROUTERS, ROUTER_WALL } from '../art/third-left.js';

// the birthday cake on the reception's counter (sq_bday_1, sq_bday_2b)
const CAKED = (o = {}) => pic('pinkcake', 'eg', CAKE.x, CAKE.y, { depth: 142, ...o });
// what is left of it on the counter once the guards have carried it off
const CAKE_CRUMBS = thing('crumbs', 'eg', CAKE.x, CAKE.y, { w: 22, cols: ['#f49ac8', '#c0577a', '#f0c39c'], depth: 140.9, replaces: 'path_cake_panic' });

// the telephones on the two desks, which ring (deskring, art/effects.js)
const [KEVIN_PHONE, MUELLER_PHONE] = ['kevin', 'mueller'].map(id => { const d = DESKS.find(o => o.owner === id); return { x: d.x + PHONE_AT[0], y: d.y + PHONE_AT[1] }; });

// The rest of the sidequests (see acts-errands.js): the chats, the copier in
// its box, the fire door and the case of the washroom.
// the chairs brought into the meeting room for an audience: two rows that
// face the screen from either side of the table (the table seats four)
const AUDIENCE = [530, 626].map((x, i) => thing('seat', 'og1', x, 143, { dir: i ? -1 : 1, depth: 142.5 }));

/** The door to room 2, the headphones on its table, beside Müller's keyboard and on Gabi's counter, and the tape he took. */
const ROOM2 = thing('doorleaf', 'og1', 516, 0, { is: 'open', depth: 126 });
const EARS = pic('overears', 'og1', 574, 127, { depth: 142 }), DESKEARS = pic('overears', 'og2', 706, 118, { depth: 137, replaces: 'path_kopfhoerer_behalten' }), COUNTEREARS = pic('overears', 'eg', 397, 120, { depth: 143 }), TAPEROLL = pic('taperoll', 'og2', 699, 117, { depth: 137 });
/** Frau Özdemir's note, as far as the script plays it. */
const ROOTNOTE = thing('note', 'og3', ROOT_NOTE.x, ROOT_NOTE.y, { col: '#f2e27a', depth: 137 });
/** Egon's two live traps before the parked car, clear of whoever looks at them. */
// the survey that stands where the fruit basket stood
const SURVEYSTAND = [thing('sign', 'og2', 184, 95, { text: ['IHRE MEINUNG\nZÄHLT!', 'YOUR OPINION\nCOUNTS!'], col: '#2f3b55', depth: 2 }), thing('pic', 'og2', 146, 119, { p: 'qrstand', depth: 139, replaces: 'sq_obstkorb_steht' })];
// the fire door in the east wing and the box that goes through it
const FIREDOOR = (o = {}) => thing('firedoor', 'og3', 866, 132, { depth: 131, ...o });
const DOORBOX = thing('boxes', 'og3', 866, 134, { n: 1, depth: 134 });
// the case of the washroom: paper in the basins, a small shoe on a door, the can
const TOWELS = (x, o = {}) => thing('pic', 'washroom', x, 100, { p: 'towelheap', depth: 101, ...o });
const DOORPRINT = thing('pic', 'washroom', 139, 103, { p: 'footprint', depth: 112.7 });
const GREENCAN = thing('pic', 'washroom', 206, 130, { p: 'greencan', depth: 131 });
const SONSCAN = thing('pic', 'og5', 60, 108, { p: 'greencan', depth: 118 });
const LIVETRAPS = [796, 836].map(x => thing('trap', 'eg', x, 161, { bare: true, depth: 160 }));
const BAITED = at => [{ ...LIVETRAPS[0], lasts: at }, { ...LIVETRAPS[0], bare: false, late: at }, LIVETRAPS[1]];
/** Egon's carton between the two of them, at the pace they walk: a thing's way is eased, step by step it is even. */
const CARRIED = Array.from({ length: 49 }, (_, i) => [0.8 + i / 14, 814 - i]);
/** Detlef's cartons, and what he left on his desk until second `at` of each. */
const DETLEFBOXES = [thing('detlefbox', 'og1', 854, 142, { shut: true, depth: 141 }), thing('detlefbox', 'og1', 855, 125, { depth: 141.5 })];
const DETLEFS = (at = []) => [['crestmug', 836], ['photoframe', 827], ['holepunch', 846]].map(([what, x], i) => pic(what, 'og1', x, 118, { depth: 137, lasts: at[i] }));
/** When the foil comes off purchasing's routers: Müller at the window, then at the cabinet. */
const UNWRAPS = [2.3, 3.4, 6];
/** The west wing: three colleagues over their heaters, and the strip all three hang on. */
const ATHEATERS = { p: 'clerk1@og3:30,132> sit', q: 'clerk2@og3:112,132> sit', s: 'hrclerk@og3:194,132> sit' }, COLD = { p: 'type .1.6 shiver .0.8 again', q: 'type .2.2 shiver .0.8 again', s: 'type .1.2 shiver .0.8 again' };
const WARMERS = (at = []) => HEATERS.map((x, i) => thing('heater', 'og3', x, HEATER_Y, { depth: 133, lasts: at[i] })), HOTSTRIP = (gone, lasts) => thing('hotstrip', 'og3', 70, 145, { xs: HEATERS, gone, lasts, depth: 136 });
/** Room 1.14: the man in grey's chart, the door with its pane, and two chairs more than it has. */
const BOARD114 = (o = {}) => thing('synergy', 'og1', 546, 128, { depth: 120, ...o }), GLASSDOOR = (o = {}) => thing('doorleaf', 'og1', 516, 0, { is: 'shut', depth: 126, ...o });
const SEATS114 = [[528, 142, 1], [580, 133, 1], [632, 142, -1]].map(([x, y, dir]) => thing('seat', 'og1', x, y, { dir, depth: y - 0.5 }));
/** The table before the meeting rooms, and the note leaning beside the cake (sq_falle_kuchen). */
const CAKETABLE = thing('desk', 'og1', 477, 136, { w: 38, depth: 136 }), CAKENOTE = thing('note', 'og1', 505, 112, { depth: 137 });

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
      res_party: { holds: 9, line: null, shots: ['ug:620,100,1.9+1.4-7'], extras: { k: 'kevin@ug:640,132> hidden' }, things: [thing('disco', 'ug', 536, 120, { w: 176, late: 1.4 })], m: 'r look/phone .0.8 ! .0.6 look/phone .5 note .0.6 clap/-', kevin: 'stand *40 @556,130 hide', k: '.1.4 back dance .0.8 phoneup .0.8 dance .0.6 again' },
      res_boring: { things: [thing('glow', 'og2', 596, 112, { w: 36, h: 20, col: '255,80,200', a: 0.35, late: 2.4, depth: 129 })], m: 'r look/phone .0.6 l look .0.6 r nod .0.4 type', kevin: 'look/phone sad .0.6 stand kneel reach/cable .0.6 push/cable .0.8 stand sit sad .0.6 type' },
      res_blue: { holds: 9, line: null, shots: ['ug:620,100,1.9+1-6'], extras: { k: 'kevin@ug:600,132> hidden' }, things: [thing('glow', 'ug', 536, 60, { w: 176, h: 62, col: '70,130,255', a: 0.3, late: 1, depth: 700 }), ZOOM('temp', { late: 6 })], m: 'r chat/phone .0.4 ! .0.6 look/phone .5.4 ... .0.6 ~shrug', kevin: 'stand *40 @556,130 hide', k: '.1 back phoneup .1 cheer note .0.6 phoneup .1 again' }
    }
  },
  sq_prince_return: {
    m: 'r look/phone ! .0.5 shiver/phone .0.4 look/phone sweat .0.6 again',
    nodes: {
      return_money: { things: [ZOOM('transfer')], m: 'r push/phone .0.6 look/phone .0.6 sleep/phone sad .0.8 again' },
      keep_money: { holds: 6, shots: ['eg:620,122,1.6+0.8-5'], things: [thing('van', 'eg', 700, 160, { col: '#1d2028', stripe: '#1d2028', label: '', dir: -1, depth: 160, late: 0.4, way: [[0.4, 800], [3, 566]] })], m: 'r look/phone ! .0.6 r look ? .0.8 shiver sweat .0.6 again' },
      troll_prince: { m: 'r chat/phone note .0.5 cheer/phone .0.5 look/phone ! .0.5 again' }
    },
    after: {
      res_returned: { things: [], m: 'r chat/phone .0.6 push/phone .0.3 idle/- sleep .0.6 cross heart' },
      res_kept: { shots: ['eg:620,122,1.6+0.4-4'], things: [thing('van', 'eg', 566, 160, { col: '#1d2028', stripe: '#1d2028', label: '', dir: -1, depth: 160 })], dark: { og2: [0, 1] }, m: 'r push/phone .0.3 idle/- huddle shiver sweat .0.8 again' }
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
    m: 'r look/phone .0.6 note .0.6 chat/phone .0.6 again', line: { floor: 'og3', x: 556, y: 132, people: 1 }, extras: { j: 'juergen@og3:556,132> sit' }, j: 'chat/phone .0.5 cheer/phone .0.5 chat/phone .0.6 again',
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
    line: { floor: 'ug', x: 640, y: 132, w: 110 }, things: [thing('steam', 'ug', 662, 112, { much: 1.5, col: '196,200,208', depth: 700 })], m: 'r look/phone ? .0.6 look/phone ! .0.5 chat/phone sweat .0.5 again', kevin: 'chat/phone .0.4 l look sweat .0.4 r chat/phone .0.5 again',
    nodes: {
      crypto_confession: { m: 'r chat/phone anger .0.5 look/phone .0.6 again', kevin: 'chat/phone sweat .0.4 ~show/phone .0.5 chat/phone .0.5 again' },
      fire_panic: { things: [thing('steam', 'ug', 662, 112, { much: 2.4, col: '196,200,208', depth: 700 })], m: 'r chat/phone ! .0.4 shiver/phone .0.4 again', kevin: 'chat/phone .0.4 l *30 @420,130 reach .0.3 carry/extinguisher r *30 @630,132 idle/extinguisher loop look/extinguisher ? .0.6 again' }
    },
    after: {
      res_ignore: { line: null, things: [...alarmAt(600).map(t => ({ ...t, late: 1.8 }))], m: 'r push/phone .0.3 idle/- type .1.6 ? look .0.6 type' },
      res_threaten: { things: [thing('dead', 'ug', 596, 0, { n: 3, depth: 124, late: 0.8 })], m: 'r chat/phone anger .0.6 push/phone .0.3 idle/- cross .0.8 heart', kevin: 'shiver/phone sweat .0.3 r reach .0.3 push .0.3 push .0.3 idle/- sad .0.8' },
      res_blackmail: { things: [thing('steam', 'ug', 662, 112, { much: 1.5, col: '196,200,208', depth: 700 }), thing('coinrain', 'og2', 706, 98, { depth: 700, late: 0.8 })], m: 'r chat/phone money .0.6 push/phone .0.4 idle/- sleep money .0.8 sad', kevin: 'look/phone ! cheer/phone money .0.6 r type .0.6' },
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
    line: { floor: 'og3', x: 832, y: 132, w: 170 }, things: [thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230' })], m: 'r look/phone ? .0.6 chat/phone .0.6 again', egon: '^-26,0 loop look .0.4 chat/phone .0.5 show/cutters .0.5 again',
    nodes: {
      egon_toolate: { things: [thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230', lasts: 0.8 })], m: 'r look/phone ! .0.4 shiver/phone .0.4 again', egon: 'reach/cutters .0.4 push/cutters .0.3 idle/cutters chat/phone .0.5 again' },
      egon_wait: { m: 'r chat/phone .0.5 nod/phone .0.5 again', egon: 'chat/phone .0.4 idle/- lean .1 again' },
      egon_plaster: { m: 'r look/phone sweat .0.6 again', egon: 'chat/phone .0.4 show/bucket .0.6 again' }
    },
    after: {
      res_cut: { things: [thing('deskring', 'og2', MUELLER_PHONE.x, MUELLER_PHONE.y, { depth: 137 })], shake: 0.08, m: 'r push/phone .0.3 idle/- l look ! .0.4 r look .0.4 shiver sweat .0.4 again', egon: 'push/cutters .0.4 idle/- reach/broom .0.4 sweep/broom .1.2 again' },
      res_tape: { line: null, holds: 9, shots: ['og3:812,94,1.5+1.6-9'], extras: { me: 'mueller@og3:766,132> hidden *50' }, things: [thing('pic', 'og3', 787, 132, { p: 'ladder', big: true, depth: 99 }), thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230', lasts: 4.6 }), thing('cable', 'og3', EGON_CABLE.x, EGON_CABLE.y, { len: EGON_CABLE.len, col: '#f2c230', taped: true, flat: true, late: 4.6 })], m: 'push/phone .0.2 stand *50 @560,138 hide', me: '.1.6 back *40 @795,132 r idle/tape ^29,-10 .0.2 ^29,-20 .0.2 ^29,-31 reach/tape .1 push/tape .0.3 reach/tape .2 idle/- nod', egon: 'idle/- *30 @826,134 l look .1.8 ~thumbs .0.4 cross nod' },
      res_plaster: { things: [thing('plastered', 'og3', 811, 72, { depth: 3, late: 2.2 })], m: 'r look/phone .0.8 ... .0.6 push/phone idle/- sleep sweat', egon: 'r reach/bucket .0.6 push/bucket .0.5 reach/- .0.3 wash .0.6 reach .0.6 wash .0.6 ~thumbs .0.4 again' }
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
    line: { floor: 'eg', x: 592, y: 152, w: 134 }, things: ['paperbin@eg:632,152,152', pic('parcel', 'eg', 634, 139, { depth: 151.5 }), thing('van', 'eg', 534, 154, { parcels: true, col: '#f4f4ef', stripe: '#3b6fb0', ink: '#2c4a7a', depth: 154 })], extras: { c: 'courier@eg:621,156< chat/phone' }, m: 'r look/phone ! .0.6 look/phone ? .0.6 again', c: 'chat/phone .0.6 ~shrug .0.5 chat/phone .0.6 again',
    nodes: { amz_panic: { things: ['paperbin@eg:632,152,152', thing('van', 'eg', 534, 154, { parcels: true, col: '#f4f4ef', stripe: '#3b6fb0', ink: '#2c4a7a', depth: 154 })], m: 'r yell/phone .0.4 shiver/phone anger .0.6 again', c: 'chat/phone .0.6 ~shrug/phone .0.6 again' }, amz_ok: { m: 'r chat/phone .0.6 look/phone .0.6 again', c: 'chat/phone ~thumbs/phone .0.6 again' } },
    after: {
      res_amz_rage: { things: ['paperbin@eg:632,152,152', thing('van', 'eg', 534, 154, { parcels: true, col: '#f4f4ef', stripe: '#3b6fb0', ink: '#2c4a7a', depth: 154 })], m: 'r push/phone .0.3 idle/- cross anger .0.6 sleep anger .0.8 type', c: 'chat/phone .0.4 l *40 @598,150 hide' },
      res_amz_trash: { m: 'r push/phone .0.4 idle/- sleep sad .0.8 type', c: 'chat/phone ~thumbs/phone .0.4 l *40 @598,150 hide' }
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
      test: { holds: 9, line: null, shots: ['ug:820,104,1.9+1.4-7'], extras: { k: 'kevin@ug:790,132> hidden' }, things: [thing('boxes', 'ug', 800, 124, { n: 4, high: 2, depth: 124, late: 3 })], m: 'r look/phone .5 ! .0.6 look/phone heart .0.6 again', kevin: 'stand *40 @556,130 hide', k: '.1.4 back reach .0.4 carry/box r *30 @812,132 push/box .0.4 idle/- l write/paper .0.6 phoneup .0.8 ~thumbs .0.6' }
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
    m: '*30 @519,133 l look sad .0.8 again', egon: '*24 @484,131 r push anger .0.4 shiver .0.3 push .0.4 yell anger say:0.6 again', shake: 0.05,
    after: {
      0: { m: 'l push .0.4 shiver sweat .0.3 push .0.4 idle cheer .0.6 nod', egon: 'push .0.4 cheer .0.6 r look ~show say:0.6 heart .0.6 nod' },
      1: { m: 'idle sad .2 ...', egon: 'idle look ? .1.4 anger .0.4 ~cross say:0.6 push anger .0.4 push .0.4' }
    }
  },
  sq_furniture_1: {
    things: [thing('woodchair', 'og2', 690, 132, { depth: 131.5, gone: ['muellerChair'] })], m: 'shiver sad .0.6 l look .0.4 r ~shrug .0.6 shiver sweat .0.6 again',
    after: {
      0: { m: 'type .0.6 shiver sad .0.4 type .0.8 shiver sweat .0.6 again' },
      1: { m: '~point say:0.8 l ~show say:0.6 r type .0.8 shiver sad' },
      2: { things: [thing('woodchair', 'og2', 690, 132, { depth: 131.5, gone: ['muellerChair'], lasts: 4.2 }), thing('poshchair', 'og2', 690, 132, { depth: 131.5, gone: ['muellerChair'], late: 2, way: [[2.1, 588], [2.6, 612], [3.1, 636], [3.6, 660], [4.2, 690]] })], m: 'stand *70 @572,137 hide .0.3 back push *48 @672,133 .0.2 idle *60 @690,132 sit type heart .0.6 sleep note' }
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
    m: '^56,2 +bent l *14 @460,137 sad .0.6 sweat .0.6 look .0.6 again', wichtig: '*20 @424,135 r look ? .0.8 again',
    after: {
      0: { m: '~show say:1.2 sad say:0.8 ~point say:0.6 idle', wichtig: 'look .1 nod .0.6 ~thumbs say:0.6 nod' },
      1: { m: '~show say:0.8 money .0.4 idle ? .0.8', wichtig: 'cheer .0.6 ~point say:0.8 *30 @530,136 hide' }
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
    things: [THERMO({ warm: 0 }), thing('glow', 'ug', 536, 60, { w: 230, h: 62, col: '255,140,60', a: 0.12, depth: 700 })], m: '@716,126 r look sweat .0.6 wash .0.6 inspect .0.6 sweat .0.6 again',
    after: {
      0: { line: { floor: 'eg', x: 420, y: 124, people: 1 }, people: { gabi: 'eg:420,124> sit' }, m: 'phone/phone yell say:1 ~point say:0.8 yell say:0.6 idle/- wash', gabi: 'call .0.6 cross anger .1 call cross .0.8' },
      1: { things: [THERMO({ warm: 0, taped: 1.4, replaces: 'path_temp_tape' }), thing('glow', 'ug', 536, 60, { w: 230, h: 62, col: '255,140,60', a: 0.12, depth: 700, lasts: 1.6 })], m: 'r reach .0.4 tinker/tape .0.6 push/tape .0.4 idle/- cross heart' },
      2: { things: [THERMO({ warm: 0, cools: 1 }), thing('glow', 'ug', 536, 60, { w: 230, h: 62, col: '255,140,60', a: 0.12, depth: 700, lasts: 1.2 }), thing('frost', 'ug', 700, 110, { w: 60, late: 1.6 })], m: 'r reach .0.4 push .0.6 idle wash heart .0.8 shiver' }
    }
  },
  sq_temp_2a: {
    gabi: '+scarf l loop shiver .0.6 look anger .0.8 shiver sad .0.6 again', m: 'look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: 'reach .0.3 show/mug say:0.6 push/mug .0.4 idle/- nod', gabi: 'l .0.8 reach .0.4 drink/mug heart .0.8 drink/mug .0.6 nod/mug' },
      1: { m: '~shrug .0.6 cross .0.8 nod', gabi: 'l shiver ! .0.4 look anger .0.8 shiver .0.6 again' }
    }
  },
  sq_temp_2b: {
    things: [thing('deskring', 'og2', MUELLER_PHONE.x, MUELLER_PHONE.y, { lifted: true, depth: 137 })], m: 'call ! .0.4 yell say:0.6 call .0.4 sweat .0.6 again',
    after: {
      0: { things: [], m: 'stand kneel reach .0.4 push/cable .0.4 stand show/cable .0.4 sit heart .0.6 type' },
      1: { people: { kevin: 'og2:600,130> sit' }, things: [thing('deskring', 'og2', KEVIN_PHONE.x, KEVIN_PHONE.y, { lifted: true, depth: 137, late: 0.4 })], m: 'call .0.3 push .0.3 idle heart .0.6 type', kevin: '.0.8 ! call .0.6 sweat .0.6 sad .0.6 call sad .0.8 again' }
    }
  },
  sq_temp_2c: {
    things: [THERMO({ taped: 0, replaces: 'path_temp_tape' })], egon: '@768,126 l inspect .0.8 ? .0.6 ~point say:0.8 look .0.6 again', m: '@716,126 r look .0.6 sweat .0.6 again',
    after: {
      0: { m: '~show say:1 nod .0.4 cross', egon: 'nod .0.6 write/paper .0.8 nod/paper' },
      1: { things: [THERMO({ taped: 0, untaped: 1.2, replaces: 'path_temp_tape' })], m: 'sad ~shrug say:0.6 .0.8 sad', egon: 'l reach .0.4 push .0.4 show/tape .0.8 ~cross/tape anger say:0.6' }
    }
  },
  sq_wc_1: {
    things: [thing('tune', 'washroom', 168, 96, { depth: 700 })], m: 'look .0.8 ~cross .0.6 sweat .0.6 again',
    after: {
      0: { m: '>4 push .0.2 push .0.2 push .0.2 ~yell say:0.6 push .0.2 push .0.2 again', shake: 0.08, things: [] },
      1: { m: 'look .0.4 l *40 @22,128 hide' },
      2: { dark: { washroom: [2.9, 99, 0.86] }, things: [thing('tune', 'washroom', 168, 96, { depth: 700, lasts: 2.9 })], m: 'l *60 @30,126 reach .0.3 push .0.2 *60 @22,128 hide' }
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
    things: [thing('glow', 'og2', 404, 98, { w: 22, h: 10, col: '230,60,180', a: 0.3 }), thing('ringing', 'og2', 413, 101, { gap: 6, depth: 123.4 })], m: 'look .0.6 inspect .0.8 ? .0.4 sweat .0.6 again',
    after: {
      0: { things: [thing('glow', 'og2', 404, 98, { w: 22, h: 10, col: '230,60,180', a: 0.3, lasts: 1.6 })], m: 'push .0.3 push .0.3 tinker .0.8 push .0.3 nod .0.6 cross' },
      1: { things: [], m: 'reach .0.4 carry/box .0.4 push/box .0.6 idle/- tinker .0.8 nod' },
      2: { things: [thing('glow', 'og2', 404, 98, { w: 22, h: 10, col: '230,60,180', a: 0.3 })], m: 'reach .0.4 carry/box r *36 @560,130 hide' }
    }
  },
  sq_toner_2a: {
    things: [thing('toner', 'og2', 412, 138, { w: 46, dust: 'rgba(214,51,138,0.4)', grain: '#8f1c5a', depth: 4 }), thing('tracks', 'og2', 434, 139, { w: 116, col: 'rgba(214,51,138,0.75)', depth: 4 })], m: 'look ! .0.6 l look .0.6 r sweat .0.6 again',
    after: {
      0: { m: 'look ! .0.4 r *40 @560,138 hide' },
      1: { people: { egon: 'og2:318,144>' }, m: 'phone/phone say:0.8 idle/- .0.6 l ~point say:0.8 ~shrug .1 look .1', egon: '.0.9 *56 @394,145 r ! .0.5 yell anger say:1 sad .0.6 ~shrug say:0.8 cross' }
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
    things: [CAKED()], gabi: 'r look ? .0.8 ~point say:0.8 again', m: '^88,1 l look .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { things: [], m: '~show say:1 ~point say:0.6 nod', gabi: 'sweat ! .0.6 shiver .0.6 look .0.6 shiver' },
      1: { things: [CAKED({ lasts: 1.4 })], m: 'l reach .0.3 push/tupper .0.6 carry/tupper .0.4 r *36 @540,132 hide', gabi: 'look .1 ? .0.6 type' },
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
    extras: { a: 'security@eg:460,140< inspect', b: 'security@eg:478,140< inspect' }, things: [CAKED({ lasts: 1.6 }), CAKE_CRUMBS], gabi: 'l cross heart .0.8 again', a: 'l inspect .0.6 reach .0.8 carry/cake r *30 @540,132 hide', b: 'l inspect .1.8 r *30 @540,134 hide', m: 'look .0.8 ... .0.6 again',
    after: {
      0: { things: [CAKE_CRUMBS], m: '~thumbs say:0.6 clap .0.4', gabi: 'l cheer heart .0.6 nod' },
      1: { things: [CAKE_CRUMBS], m: '~shrug say:0.8 ~show say:0.6', gabi: 'l anger .0.4 ~point say:1 cross anger' }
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
    view: { x: 704, z: 1.9 }, things: [thing('smokebin', 'og2', 733, 122, { depth: 121 }), thing('smoulder', 'og2', 738, 107, { much: 0.4 })], m: 'type .0.6 ! look .0.6 ~point sweat .0.4 look .0.6 again',
    after: {
      0: { things: [thing('smokebin', 'og2', 733, 122, { depth: 121, out: 1.2 }), thing('smoulder', 'og2', 738, 107, { much: 0.4, lasts: 1.2 }), thing('cloud', 'og2', 734, 112, { r: 80, cols: ['#f4f4ef', '#e6ebef', '#d3dbe2'], depth: 700, late: 0.9 })], m: 'stand *54 @713,138 r cheer/extinguisher .0.3 push/extinguisher .1.6 idle/extinguisher shiver sweat' },
      1: { things: [thing('smokebin', 'og2', 733, 122, { depth: 121, out: 0.9 }), thing('smoulder', 'og2', 738, 107, { much: 0.4, lasts: 0.9 }), thing('steam', 'og2', 738, 108, { much: 0.6, late: 0.8, lasts: 1.4 }), thing('stink', 'og2', 731, 106, { w: 14, late: 1 })], m: 'stand *40 @720,137 r reach/bottle .0.2 push/bottle .0.7 idle/- ... .0.8 *40 @690,132 sit type' },
      2: { people: { kevin: 'og2:580,138>' }, things: [thing('smokebin', 'og2', 733, 122, { depth: 121, taken: 2.8 }), thing('smoulder', 'og2', 738, 107, { much: 0.4, lasts: 2.8 }), thing('smoulder', 'og2', 712, 114, { much: 0.4, depth: 139, late: 2.8, lasts: 3.8, way: [[2.8, 712], [3.8, 668], [4.8, 624], [5.8, 580], [6.6, 545]] })], m: '~point say:0.8 .1 sweat .1 look .0.6 again', kevin: '*60 @722,138 r ! reach .0.4 carry/smokebin sweat l *44 @548,138 hide' }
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
      0: { things: [thing('cablepile', 'og2', 694, 134, { w: 40, depth: 141 })], people: { kevin: 'og2:580,138>' }, m: 'stand *30 @660,133 r ~point say:0.8 .0.6 cross heart', kevin: '.0.4 *60 @698,147 r crawl loop tinker .1 anger tinker/cable .1 again' },
      1: { shake: 0.25, things: [thing('cablepile', 'og2', 694, 134, { w: 40, depth: 138 }), 'zap@og2:704,126,139+0.8-1.2'], m: 'reach .0.4 push .0.2 ! .0.4 stand shiver sweat .0.6 look .0.6 sad' },
      2: { things: [thing('cablepile', 'og2', 694, 134, { w: 40, depth: 138, lasts: 2.4 })], m: 'tinker/ties .1.2 tinker/ties .1 stand wash/- heart .0.6 sit type' }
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
    egon: 'look ! .0.6 crouch inspect .1 stand heart .0.6 again', m: 'l look .0.6 ? .0.6 again',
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
    things: [thing('officewindow', 'og2', 763, 66, { depth: 2 }), thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true }), thing('sheets', 'og2', 728, 100, { dir: -1, floorY: 134, depth: 137 })], elster: 'look .0.8 drink/mug heart .0.8 again', m: '@808,126 l shiver .0.6 look anger .0.6 again',
    after: {
      0: { shake: 0.2, things: [thing('officewindow', 'og2', 763, 66, { depth: 2, lasts: 0.8 }), thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true, lasts: 0.8 }), thing('sheets', 'og2', 728, 100, { dir: -1, floorY: 134, depth: 137, stopped: true })], m: 'l reach .0.3 push .0.2 ! .0.6 cross', elster: '.0.6 look ! anger .0.6 r ~cross say:0.6 cross anger' },
      1: { m: '+polar l *40 @690,132 sit r loop shiver .0.8 type .0.8 again', elster: 'look .0.6 drink/mug .0.8 again' },
      2: { things: [thing('officewindow', 'og2', 763, 66, { depth: 2 }), thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true }), thing('glow', 'og2', 756, 90, { w: 58, h: 28, col: '255,120,60', a: 0.3, depth: 3, late: 2.4 })], m: '@814,125 l kneel reach .0.4 push .0.4 reach .0.4 push .0.4 stand heart', elster: 'look .1.6 ? .0.6 drink/mug' }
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
    things: [thing('officewindow', 'og2', 763, 66, { depth: 2 }), thing('wind', 'og2', 690, 124, { w: 110, dir: -1, snow: true })], m: '+polar loop shiver .0.6 type .0.6 again', wichtig: 'cheer .0.4 ~point say:0.8 cheer .0.6 again',
    after: {
      0: { m: '~show say:1 cheer .0.4 type', wichtig: 'cheer .0.6 ~thumbs say:0.8 cheer .0.6 again' },
      1: { m: '~point anger say:0.8 .0.8 shiver', wichtig: 'yell anger say:1 ~point say:0.6 cross anger' }
    }
  },
  sq_window_2c: {
    view: { x: 728, z: 1.8 }, things: [thing('glow', 'og2', 754, 88, { w: 62, h: 32, col: '255,110,50', a: 0.26, steady: true, depth: 3 }), thing('steam', 'og2', 784, 98, { much: 0.4, depth: 3 })], egon: '^98,8 l yell anger say:1 r ~point say:0.6 l again', m: 'r look sweat .0.8 again',
    after: {
      0: { m: '~cross say:0.6 r type', egon: 'l anger .0.4 *30 @540,140 hide' },
      1: { m: '~show say:1 ~point say:0.6 nod', egon: 'scratch .0.8 ? .0.6 ~shrug anger nod' }
    }
  },
  // ---------- eighth part: Phoenix, the Gemba walk, the jump start, the fairy lights ----------
  sq_meta_donation: {
    m: 'type .0.8 look ! .0.6 type .0.6 look ? .0.8 again',
    after: {
      // the boss with a tape measure, for the treadmills he has just read about
      0: { people: { wichtig: 'og2:560,138>' }, things: [thing('cable', 'og2', 636, 141, { len: 38, flat: true, col: '#f2c230', lit: '#3a2e1f', late: 3, depth: 4 })], m: 'type .0.6 type .0.6 nod .1.4 l look ! sweat .0.8 look .0.8 again', wichtig: '*46 @628,139 r inspect/ruler .0.4 kneel push/ruler .1 loop inspect/ruler .1 ~show/ruler .0.6 note look/ruler .0.8 again' },
      1: { m: 'type ! .0.6 push .0.2 sweat .0.6 type .0.8 sleep heart' },
      2: { m: 'look ... .0.6 ~shrug .0.4 push .0.3 type' }
    }
  },
  sq_moving_box: {
    things: [thing('removal', 'og2', 301, 123, { depth: 3 })], m: '^-48,0 r look .0.8 inspect .0.6 ? .0.6 again',
    after: {
      0: { things: [thing('removal', 'og2', 301, 123, { depth: 3, lasts: 0.6 })], people: { elster: 'og2:446,132<' }, m: 'r crouch push .0.6 stand carry/box .0.4 *30 @322,130 .1.6 *30 @333,114 hide', elster: '*50 @350,132 l nod heart .0.8 ~thumbs .0.6 nod' },
      1: { m: 'crouch push .0.4 inspect .0.6 show/mug ? .0.6 idle/- reach .0.4 show/driver heart .0.6 stand idle/driver nod' },
      2: { m: 'crouch push .0.4 inspect .0.6 push .0.4 show/manual ! .0.8 look/manual note .0.6 stand idle/manual' }
    }
  },
  sq_empty_desk: {
    things: [DRAWER()], graete: 'hide', m: '^52,2 l look .0.6 crouch inspect .0.8 ? .0.4 stand look .0.6 again',
    after: {
      0: { things: [DRAWER({ took: 'tape', at: 0.4 })], extras: { a: 'neighbour@og3:92,137> idle/mug hidden' }, m: 'l reach .0.4 show/tape .0.4 idle/- .0.8 look ! .1.4 sweat .1', a: '.0.6 back *56 @192,136 r drink/mug .0.4 @194,132 sit r look ! .1 ... .0.8 type/- .0.6 look .0.8' },
      1: { things: [DRAWER({ took: 'stick', at: 0.4 })], m: 'l reach .0.4 show/usb .0.6 look/usb ? .0.6 idle/- ~shrug .0.4' },
      2: { things: [DRAWER({ shut: 0.4 })], m: 'l push .0.6 idle .0.4 r *30 @300,134 hide' }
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
    things: [pic('flask', 'og4', 636, 134, { depth: 143, late: 3.2 })], egon: '^-70,0 idle/thermos *24 @622,143 r look ! .0.2 push/thermos .0.4 idle/- loop look/paper .1 ~point/paper say:1 look/paper .1 again', m: '^12,0 l sit look .0.8 ! .1.4 sweat .0.6 look .0.6 again',
    after: {
      0: { things: [pic('flask', 'og4', 636, 134, { depth: 143, lasts: 1 })], m: '~point say:1 cheer .0.4 ~show say:0.6', egon: 'look/paper .0.6 reach/- .0.4 idle/thermos l *24 @560,142 hide' },
      1: { things: [pic('flask', 'og4', 636, 134, { depth: 143 })], m: 'stand reach .0.3 carry/folder l *30 @560,146 hide', egon: 'look/paper .1 @660,142 l sit look/paper .1 ~show say:0.6 look/paper .1' },
      2: { things: [pic('flask', 'og4', 636, 134, { depth: 143 })], m: 'nod .0.6 ~thumbs .0.4 nod', egon: 'nod/paper .0.6 ~thumbs/paper .0.4 look/paper' }
    }
  },
  sq_raum_phoenix_2c: {
    m: 'type .0.6 look ! .0.8 type .0.6 ? .0.6 again',
    after: {
      0: { holds: 8, shots: ['eg:420,110,1.9+1.4-8'], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:380,142> hidden' }, m: 'stand *40 @560,138 hide', me: '.1.4 back ~show say:1 ~point say:0.6 look .1', gabi: 'l .2 look ! sweat .1 ... .1.2 l sad .1 l' },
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
      0: { holds: 9, shots: ['og4:620,110,1.9+1.4-9'], things: [[686, 142], [674, 152]].map(([x, y]) => thing('seat', 'og4', x, y, { dir: -1, depth: y - 0.5 })), extras: { me: 'mueller@og4:600,140> hidden', a: 'clerk1@og4:638,142< sit', b: 'clerk2@og4:662,142< sit', c: 'hrclerk@og4:650,152< sit', d: 'newbie@og4:686,142< sit', e: 'gossip2@og4:674,152< sit' }, m: 'stand *40 @560,138 hide', me: '.1.4 back ~show say:1 ~point say:0.8 ~show say:0.6 nod', a: 'look .1.6 nod .0.8 look', b: 'look .1.6 type .0.8 nod', c: 'write/paper .2 nod heart', d: 'cross .2 look .1.4 nod', e: 'look .2.4 write/paper .1 nod' },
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
    view: { x: 834, z: 1.7, y: 125 }, things: [thing('car', 'eg', 838, 168, { col: '#c0392b', depth: 168 })], markus: 'r push/key .0.4 sweat .0.6 ~show say:1 shiver .0.4 again', m: 'look .0.6 ? .0.6 again',
    after: {
      0: { m: '~show say:0.8 ~shrug .0.4', markus: '! .0.4 yell anger say:1 l *50 @700,146 hide' },
      1: { people: { egon: 'eg:900,158<' }, things: [thing('car', 'eg', 838, 168, { col: '#c0392b', depth: 168, way: [[4.4, 838], [6, 990]] }), pic('carbattery', 'eg', 874, 150, { depth: 168.5, late: 2.2, lasts: 1.7 }), thing('cable', 'eg', 884, 148, { len: 12, col: '#c0392b', depth: 168.4, late: 2.2, lasts: 1.7 }), thing('zap', 'eg', 890, 140, { depth: 169, late: 2.9, lasts: 0.8 })], m: 'phone/phone say:0.6 idle/- .1.6 look ? .0.6 ! cheer', markus: 'look .2.9 ! cheer .0.3 *60 @850,153 hide', egon: 'carry/battery .0.4 *28 @873,158 l push/battery .0.5 tinker/- .1.8 stand r .0.8 look .1 cross say:1' },
      2: { things: [thing('car', 'eg', 838, 168, { col: '#c0392b', depth: 168 }), thing('car', 'eg', 600, 158, { col: '#e8dfae', roof: 'taxi', depth: 158, way: [[0.8, 600], [2.4, 740], [5, 740], [6.8, 990]] })], m: 'phone/phone say:0.6 idle/- ~point', markus: '.2.6 sad .0.4 *40 @760,156 hide' }
    }
  },
  sq_starthilfe_2a: {
    markus: 'show/bottle say:1 ~show/bottle say:0.6 again', m: 'look ? .0.6 again',
    after: {
      0: { people: { egon: 'og1:684,137>' }, m: 'reach .0.3 carry/bottle .0.3 l show/bottle .1.2 push/bottle .0.6 idle/- .0.8 nod', markus: '~thumbs:0.6 idle/- heart .0.6 type', egon: '*50 @754,136 r .0.4 reach .0.6 look/bottle ... .1.4 nod/bottle say:0.8 .0.4 nod/bottle' },
      1: { m: '~point say:1 cross', markus: '... .0.6 stand l *30 @700,136 hide' },
      2: { m: '~shrug .0.6 l *30 @700,136 hide', markus: 'look/bottle sad .0.8' }
    }
  },
  sq_starthilfe_2b: {
    things: [thing('seat', 'og2', 660, 134, { dir: 1, depth: 133.5 })], markus: 'look sad .0.8 *20 @660,134 r sit loop sad .1 ~show say:1 look .0.8 again', m: 'l look ? .0.8 again',
    after: {
      0: { line: { floor: 'og1', x: 150, y: 132, w: 90 }, people: { chantal: 'og1:150,132> sit' }, m: 'phone/phone say:0.8 nod/phone', chantal: 'phone/phone ! heart .0.6 cheer/phone note', markus: 'look .1 ? .0.6' },
      1: { m: '~show say:1 nod .0.8 ~show say:0.6', markus: 'nod .1 look .1 say:0.6 stand r .0.3 ~thumbs say:0.6 nod' },
      2: { m: '~point say:0.8 cheer', markus: '? .0.6 cheer .0.4 push .0.3 ~thumbs heart' }
    }
  },
  sq_starthilfe_2c: {
    view: { x: 820, z: 1.7, y: 119 }, things: [thing('van', 'eg', 836, 160, { scratched: true, depth: 160 })], kevin: 'look sweat .0.8 ~shrug .0.6 again', markus: 'cross sad .0.8 again', m: 'look .0.6 r look ? .0.6 again',
    after: {
      0: { m: 'phone/phone say:0.8 idle/- write/paper .0.6 nod', kevin: 'sad .0.8 cross', markus: 'anger .0.4 cross' },
      1: { m: 'look .0.6 ~shrug .0.4 ... .0.6 nod', kevin: 'heart .0.4 nod', markus: 'nod .0.6' },
      2: { people: { egon: 'eg:722,166>' }, things: [thing('van', 'eg', 836, 160, { scratched: true, polish: [2.6, 5], depth: 160 })], m: 'phone/phone say:0.6 idle/- r look .1 again', kevin: 'r ... .1.6 look .1 again', markus: 'look .1.6 again', egon: '*78 @841,166 r inspect .0.5 show/can .0.4 wash/hanky .0.6 *24 @851,166 wash/hanky .0.6 @861,166 wash/hanky .0.6 @871,166 wash/hanky .0.6 l cross/- say:1' }
    }
  },
  sq_lichterkette: {
    view: { x: 383, z: 2.1 }, dark: 0.3, chantal: '^-26,2 r cheer heart .0.6 ~show say:1 again', m: '^32,1 l look ! .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { things: [thing('mindcorner', 'og3', MIND.chair, 121, { depth: 2, on: 1.7, replaces: 'sq_lichterkette' })], dark: { og3: [0, 1.7, 0.3] }, m: 'l *30 @396,133 reach .0.4 push .0.4 *30 @422,133 l nod', chantal: '.1.7 ! show/lights sad .1.2 ~show/lights say:0.8 sad' },
      1: { m: 'l *30 @396,133 reach .0.4 tinker .0.8 push .0.3 *30 @422,133 l nod', chantal: '.1.4 cheer heart .0.6 clap' },
      2: { m: 'l *30 @396,133 reach .0.4 tinker/ties .1 tinker/ties .0.8 push .0.4 *30 @422,133 l nod heart', chantal: 'look .2 heart .0.6 cheer' }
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
    view: { x: 392, z: 1.95, y: 99 }, m: '^32,1 l look ! .0.6 inspect .0.8 ... .0.6 again',
    after: {
      0: { things: [thing('chargepoint', 'og3', 396, 104, { late: 1.4, depth: 1 }), thing('sign', 'og3', 421, 84, { text: ['LADEPUNKT\n3. OG', 'CHARGING\nPOINT 3F'], col: '#2f3b55', late: 2.2, depth: 1 })], m: 'r reach .0.4 tinker/driver .1 push .0.4 *30 @466,133 l nod' },
      1: { m: 'l *40 @384,133 reach .0.4 show/lavalamp .0.4 r *30 @422,133 l show/lavalamp heart .0.8 look/lavalamp .0.6 nod/lavalamp' },
      2: { things: [thing('mindcorner', 'og3', MIND.chair, 121, { depth: 2, shut: 2.4 }), thing('lavalamp', 'og3', LAVA.x, LAVA.y, { late: 1.6, depth: 132 })], m: 'l *40 @396,133 reach .0.4 push .0.3 reach .0.4 push/key .0.3 *30 @422,133 l ~cross .0.4 nod' }
    }
  },
  // ---------- ninth part: the copier in its box, Markus' circle, Kevin's voice, Gabi's intel, the traps ----------
  sq_lichterkette_2c: {
    view: { x: 383, z: 2.1 }, wichtig: '^-26,2 r look .0.8 inspect .0.8 heart .0.4 ~show say:1 again', m: '^32,1 l look ? .0.6 sweat .0.6 again',
    after: {
      0: { m: 'look .0.6 r *30 @470,134 hide', wichtig: 'look .1.2 write/paper .0.8 nod/paper .0.6 write/paper' },
      1: { m: '~point say:1 nod', wichtig: 'nod .0.6 write/paper .0.8 ~thumbs/paper' },
      2: { m: '~show say:0.8 nod .0.4', wichtig: 'look .0.4 ~thumbs say:0.8 heart .0.6 nod' }
    }
  },
  sq_kopierer_karton: {
    things: [BIGBOX], m: 'look .0.6 inspect .0.8 ? .0.4 r lean .1 again',
    after: {
      0: { view: { x: 738 }, things: [BIGBOX, 'mug@og3:739,90,124+0.8', 'mug@og3:753,90,124+1.4', thing('sign', 'og3', 747, 86, { text: ['MEETING-\nPOINT K1', 'MEETING\nPOINT K1'], col: '#2f3b55', late: 2.2, post: 5, depth: 122.9 })], m: 'r reach .0.4 push/mug .0.4 idle/- reach .0.4 push/paper .0.4 idle/- ~thumbs' },
      1: { things: [thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123, lasts: 1.6 }), 'bubblewrap@og3:760,132,131+1.6', thing('newcopier', 'og3', 736, 124, { depth: 123, late: 1.6, feeds: 4.4 })], m: 'r reach .0.4 push/cutters .0.6 tinker/cutters .0.6 idle/- reach .0.3 show/manual .0.8 tinker .1 look/manual .0.6 nod/manual' },
      2: { m: 'chat/phone .0.8 type/phone .0.6 chat/phone .0.6 sleep ... .0.8' }
    }
  },
  sq_kopierer_karton_2a: {
    things: [thing('newcopier', 'og3', 738, 124, { depth: 123, feeds: 0 }), thing('sign', 'og3', 711, 112, { text: ['AUS', 'OFF'], depth: 124.5 })], extras: { k: 'clerk2@og3:730,133> idle/paper' }, m: '^-26,6 r look .0.6 inspect .0.6 ... .0.6 again', k: 'push/paper .0.8 idle/paper look .1.4 again',
    after: {
      0: { m: 'chat/phone .0.6 push/phone .0.4 idle/- heart .0.6 cross' },
      1: { m: 'chat/phone .0.8 push/phone .0.4 look/phone .0.6 ~shrug/phone' },
      2: { m: '.1 *26 @726,133 r reach .0.3 push/paper .0.8 idle/- look .0.8 ~shrug .0.6 drink/mug', k: 'nod carry/paper *36 @800,137 hide' }
    }
  },
  sq_kopierer_karton_2b: {
    things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), ...AUDIENCE], view: { x: 580, z: 1.6, y: 94 }, extras: { a: 'cfo@og1:538,126>', b: 'clerk1@og1:568,134> sit', c: 'hrclerk@og1:592,134< sit', d: 'clerk2@og1:610,139< sit', e: 'gossip2@og1:626,143< sit', f: 'newbie@og1:530,143> sit' }, a: 'say:1 ~point .0.6 look .0.8 again', b: 'write/paper .1 look .0.6 again', c: 'look .0.8 nod .1 again', d: 'zzz .1.4 look .0.6 again', e: 'write/paper .1.4 look .0.8 again', f: 'look .1.8 sleep .1.2 again', m: '^-30,-1 r sit look .1 sweat .0.8 again',
    after: {
      0: { m: 'sit look .1.4 sleep zzz .1.2 look ! .0.4 nod .1 again' },
      1: { line: { floor: 'og5', x: 748, y: 126, w: 90 }, people: { wichtig: 'og5:748,126< sit' }, m: 'sit phone/phone say:0.8 .0.6 nod/phone', wichtig: 'phone/phone say:0.6 ~point/phone .0.4 nod/phone', a: '.1.6 look ! .0.4 idle ...', b: '.1.6 idle', c: '.1.6 look', d: '.1.6 look' },
      2: { holds: 9, shots: ['og3:738,104,1.9+1.4-9'], extras: { me: 'mueller@og3:724,133> hidden', k: 'kevin@og3:774,133< hidden' }, things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), ...AUDIENCE, thing('boxes', 'og3', 736, 124, { n: 2, high: 2, depth: 123, lasts: 4.2 }), thing('newcopier', 'og3', 736, 124, { feeds: 2.4, late: 4.2, depth: 123 })], m: 'stand *40 @500,140 hide', me: '.1.4 back reach .0.4 push/cutters .0.6 tinker .1.2 tinker/driver .1 idle/- cheer', k: '.1.4 back reach .0.4 tinker .1 push .0.4 tinker .1 cheer note .0.6 phoneup' }
    }
  },
  sq_kopierer_karton_2c: {
    view: { x: 710, z: 1.65 }, extras: { c: 'hrclerk@og3:801,130< drink/slice' }, things: [BIGBOX, 'cactus@og3:749,90,124', 'cake@og3:736,90,124'],
    gabi: '^2,1 r cheer .0.6 ~show say:1 cheer .0.6 again', chantal: '^44,3 l phoneup .0.8 selfie .0.6 heart again', c: 'drink/slice .1.2 cheer/slice .0.8 again', m: '^6,2 r look .0.6 chat/phone ! .0.6 look .0.6 again',
    after: {
      0: { m: 'chat/phone .0.6 push/phone .0.4 idle/- lean heart .1.6 look .0.8 cross heart .1.2 loop lean .2 cross .1 again', gabi: 'cheer .0.6 again', chantal: 'selfie .0.6 again', c: 'cheer/slice .0.8 drink/slice .0.8 again' },
      1: { things: [{ ...BIGBOX, lasts: 3.8 }, 'cactus@og3:749,90,124-0.9', 'cake@og3:736,90,124-2.2', thing('newcopier', 'og3', 736, 124, { late: 3.8, lasts: 1, depth: 123 }), thing('newcopier', 'og3', 736, 124, { runs: true, late: 4.8, depth: 123 }), 'cactus@og3:607,91,2+4.8'], m: 'l look .0.4 r .1.9 push/cutters .0.7 tinker/cutters .0.8 reach .0.4 push .0.4 tinker/driver .0.8 push .0.3 idle/- nod .0.8 ~thumbs', gabi: 'look ... .1 sad .3.8 r look .0.6 cheer', chantal: '*40 @768,128 l reach .0.4 carry/cactus *46 @622,134 l push/cactus .0.4 idle/- sad .0.8 r *40 @682,132 phoneup', c: '.1 *34 @772,130 l reach .0.4 carry/cake *30 @788,130 l look/cake .2.4 cheer/cake' },
      2: { things: [BIGBOX, 'cactus@og3:749,90,124', 'cake@og3:736,90,124', thing('note', 'og3', 739, 104, { big: true, late: 2, depth: 124 })], m: 'write/paper .1.2 reach .0.5 push .0.3 idle/- nod .0.8 drink/mug', gabi: 'look .2 cheer heart .0.6 clap', chantal: 'look .2 selfie heart .0.6 again', c: 'drink/slice .2.2 cheer/slice' }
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
      end_exit: { things: [], m: 'r push/phone .0.3 idle/- type .0.6 nod', markus: 'chat/phone .0.8 ~thumbs/phone' },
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
      listen: { things: [ZOOM('voice')], m: 'r phone/phone .1 sleep/phone zzz .1 phone/phone .1 again', kevin: 'scratch ? .0.8 drink/can .0.6 look .0.8 again' },
      schreib: { m: 'r chat/phone anger .0.4 look/phone .0.6 ! .0.4 sleep/phone sad .0.6 again', kevin: 'phone/phone .0.6 look .0.4 phone/phone .0.6 again' },
      speed: { things: [ZOOM('voice')], m: 'r phone/phone .0.4 ? .0.4 phone/phone .0.4 ~shrug .0.4 again', kevin: 'scratch ? .0.8 look .0.8 again' }
    },
    after: {
      end_listen: { things: [], m: 'r push/phone .0.3 idle/- stand l *30 @648,134 l reach .0.5 push .0.4 push .0.4 idle ~thumbs .0.6', kevin: 'scratch ? .1.4 look .2 ! cheer heart .0.6 ~thumbs' },
      end_kapit: { things: [ZOOM('voice', { lasts: 1 })], m: 'r phone/phone .1 idle/- type .0.8 push .0.4 push .0.3 type nod', kevin: 'scratch ? .2.4 look ! cheer .0.6 type' },
      end_anruf: { things: [], m: 'r phone/phone say:0.6 .0.6 ~point say:0.6 nod/phone .0.8 idle/-', kevin: 'phone/phone ! say:0.8 .0.8 push/phone .0.5 push/phone .0.6 cheer/phone heart' },
      end_speed: { things: [ZOOM('voice', { lasts: 1 })], m: 'r look/phone ... .0.6 push/phone .0.3 idle/- stand l *30 @648,134 l reach .0.5 push .0.4 push .0.4 idle sleep sad', kevin: 'phone/phone .1 look/phone .2.8 ! cheer/- heart' }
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
    view: { x: 588, z: 1.6, y: 98 }, people: { mueller: 'og1:550,139> sit write/pen', wichtig: 'og1:610,139< sit' }, extras: { f: 'cfo@og1:628,127<', a: 'hrclerk@og1:568,134> sit', b: 'clerk1@og1:592,134< sit' }, things: [thing('slide', 'og1', 560, 84, { s: 'costs', depth: 1 })],
    m: 'write/pen .0.8 look .0.6 write/pen .0.8 again', f: 'l ~show say:1.4 .0.4 ~point say:1 .0.6 again', wichtig: 'look .1.4 cross .1.6 again', a: 'look .1.6 nod .1 again', b: 'look .1.2 write/paper .1.4 again',
    after: {
      0: { m: 'stand ~show say:1 ~point say:0.8 .0.6 look .1.2 sit write/pen sweat', f: 'look ! .1.4 cross anger ~point say:1 .0.8 cross again', wichtig: 'look ! .2.2 ~thumbs .0.6 nod heart .1.4 cross', a: '.0.9 l look ? .1.5 r look ...', b: '.0.6 l look ! .2.6 look' },
      1: { m: 'write/pen .0.6 look .0.4 write/pen .0.6 heart .0.6 again', f: '~show say:1 .0.4 cheer note .0.6 ~show say:1 again', wichtig: 'nod .1 look .1.4 again', a: 'nod .1.4 sleep zzz .1.6 again', b: 'look .1.6 nod .1 again' },
      2: { m: 'write/pen .0.8 look .0.4 write/pen .0.6 push/paper .0.6 idle/- .0.4 cross', f: '~show say:1.2 .1.4 look ? .0.8 sweat .0.8 scratch', wichtig: '.2 reach .0.4 look/paper .0.8 ! .0.6 l look/paper anger .1.2 look/paper', a: 'look .3 ! .0.4 l look', b: 'look .3.2 ? .0.4 l look' }
    }
  },
  sq_falle_tuer: {
    view: { x: 524, z: 1.9 }, people: { mueller: 'og3:548,134<' }, extras: { s: 'cfo@og3:438,134> carry/suitcase' },
    things: [thing('doorleaf', 'og3', 516, 0, { is: 'open', depth: 128 }), 'doorbell@og3:503,92,2'], m: 'l reach .0.6 look ? .0.6 reach .0.8 again', s: '*32 @496,134 r nod .0.8 ~show/suitcase .0.6 loop look/suitcase .1.4 nod .0.8 again',
    after: {
      0: { things: [thing('doorleaf', 'og3', 516, 0, { is: 'open', then: [[0.7, 'ajar'], [1, 'shut']], depth: 128 }), 'doorbell@og3:503,92,2-2.6', thing('doorbell', 'og3', 503, 92, { rings: true, late: 2.6, depth: 2 })], m: 'push .0.6 idle .0.4 r *30 @604,134 .0.4 look .0.4 *30 @640,134 hide', s: 'look/suitcase .0.8 ! .1.2 reach/suitcase .0.6 loop push/suitcase .0.6 cross anger .1.4 again' },
      1: { m: '~show say:0.8 .0.6 ? .1 sad ~shrug say:0.6 sweat .1.2 nod .1.4 again', s: 'look ! .0.8 inspect/suitcase sweat .1.4 scratch/suitcase .0.8 ~shrug say:0.8 inspect/suitcase .1 again' },
      2: { things: [thing('doorleaf', 'og3', 516, 0, { is: 'open', depth: 128 }), 'doorbell@og3:503,92,2', 'attachecase@og3:590,136,137+4.2'], m: 'reach .1 nod say:0.6 .1.4 push .0.4 idle r look .1.4 ! .0.6 sweat', s: 'cheer/suitcase heart .0.6 *32 @584,136 .0.6 ~show/card say:0.6 .0.4 l write/clipboard .0.8 look/clipboard .0.6 write/clipboard .0.8 again' }
    }
  },
  sq_falle_kuchen: {
    view: { x: 494, z: 1.9 }, things: [CAKETABLE, 'platter@og1:479,120,137', CAKENOTE], m: '^-8,8 r look .0.8 ! .0.6 inspect .0.6 look ? .0.8 again',
    after: {
      0: { extras: { s: 'hrclerk@og1:404,138> hidden carry/folder' }, m: 'r look ? .0.6 l ~shrug say:0.6 .1.2 look .1.4 reach .0.3 carry/folder .0.4 look/folder sweat .0.8 loop look/folder .1 sad .1.4 again', s: '.0.6 back *38 @440,138 r ~show/folder say:0.8 push/folder .0.4 idle/- ~thumbs say:0.6 l *34 @404,138 hide' },
      1: { extras: { s: 'hrclerk@og1:592,138< hidden' }, things: [CAKETABLE, 'platter@og1:479,120,137-0.5', 'platterone@og1:479,120,137+0.5-4.6', CAKENOTE], m: 'reach .0.4 look/slice .0.3 drink/slice heart .1 drink/slice .0.8 idle/- .0.8 look sweat .1 scratch', s: '.1.6 back *38 @528,138 l look ! .0.8 ~point anger .0.4 reach .0.4 carry/platter r *30 @592,138 hide' },
      2: { things: [CAKETABLE, 'platter@og1:479,120,137-2.8', 'platterbare@og1:479,120,137+2.8', CAKENOTE], m: 'look sad .0.6 l *40 @410,136 hide .0.8 back *34 @462,136 r look ! .0.6 inspect .0.6 sad .1.4 cross' }
    }
  },
  sq_falle_meeting: {
    view: { x: 562, z: 1.6 }, things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), thing('doorleaf', 'og1', 516, 0, { is: 'open', depth: 126 }), thing('seat', 'og1', 532, 142, { dir: 1, depth: 141.5 }), thing('seat', 'og1', 632, 142, { dir: -1, depth: 141.5 })],
    people: { mueller: 'og1:511,141>', wichtig: 'og1:610,139< sit' }, extras: { a: 'clerk1@og1:550,139< sit', b: 'cfo@og1:568,134< sit', c: 'hrclerk@og1:592,134< sit', d: 'clerk2@og1:632,142< sit', e: 'newbie@og1:624,126<' },
    m: 'r look ! .0.6 sweat .0.6 l look .0.4 again', a: 'l wave say:0.8 .0.4 look ~point .0.8 again', b: 'l look .1 nod .1.4 again', c: 'l look .1.2 cheer .0.8 look .1 again', d: 'l look .1.6 wave .1 again', e: 'l look .1 ~show say:0.8 .1 again', wichtig: 'look .1.6 ... .1.6 again',
    after: {
      0: { things: [thing('slide', 'og1', 560, 82, { s: 'stakeholder', depth: 1 }), thing('doorleaf', 'og1', 516, 0, { is: 'open', then: [[2, 'ajar'], [2.3, 'shut']], depth: 126 }), thing('seat', 'og1', 532, 142, { dir: 1, depth: 141.5 }), thing('seat', 'og1', 632, 142, { dir: -1, depth: 141.5 })], m: '*30 @532,142 r sit ~show say:1 .0.6 look .1 l look ! .0.6 r sweat ~show say:0.6 loop sleep .1.6 look .1 sweat again', a: '.1 r write/paper .1 nod .0.8 again', b: 'l look .1 nod .0.6 write/paper .1 again', c: 'l look .1 write/paper .1.2 again', d: 'nod .1 write/paper .1.4 again', e: '~show say:0.8 .0.6 r write/pen .1 l look .1 again', wichtig: 'look .1.4 write/paper .1.2 again' },
      1: { m: '~show say:0.8 l *26 @480,138 .0.3 r look ! .0.8 sweat .0.5 l *40 @430,136 hide', a: 'l look sad .1.4 r look', b: 'l look .1.6 r look', c: 'l look .1.8 r look', wichtig: 'look .2 ... .0.8 write/paper .1.4 look .1 write/paper' },
      2: { m: '~show say:0.8 ~thumbs .0.8 l *30 @430,136 hide', a: 'nod .1.2 r write/paper .1.4 look .0.4 again', b: '.1.2 write/paper .1.6 look .0.4 again', c: '.1.4 write/paper .1.2 look .0.4 again', d: '.1.4 write/paper .1.6 again', e: '.1 ~thumbs .0.8 r write/pen .1.4 l ~point say:0.6 again', wichtig: '.1 nod .1 look' }
    }
  },
  sq_falle_pflanze: {
    m: 'look .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { m: 'look .0.6 ~shrug l *30 @416,138 hide' },
      1: { m: 'chat/phone .0.6 type/phone .0.6 push/phone .0.3 idle/- nod .0.6 l *30 @416,138 hide' },
      2: { holds: 11, extras: { e: 'elster@og2:640,134< hidden' }, things: [thing('puddle', 'og2', 498, 130, { w: 26, late: 4.6, depth: 100 }), 'zap@og2:510,120,130+5.4-1.2'], m: 'l *50 @420,138 hide .0.2 back carry/bucket *50 @489,129 r push/bucket .1.4 idle/bucket ! .0.4 shiver/bucket sweat .0.8 idle/- *34 @476,131 r kneel wash/towel .1.6 stand r look/- sad ~shrug .1 kneel wash/towel', e: '.6.4 back *42 @532,130 l yell anger say:1 ~point say:0.8 cross anger .1.4 again' }
    }
  },
  // ---------- tenth part: the tool cart, the headphones, the traps, the consultant, the fruit ----------
  sq_handwerker_wagen: {
    view: { x: 470, z: 1.9 }, people: { mueller: 'og2:452,134>' }, things: [thing('toolcart', 'og2', 470, 138, { depth: 137 })], m: 'r look .0.6 inspect .0.8 ? .0.4 l look .0.4 r look .0.6 again',
    after: {
      0: { things: [thing('toolcart', 'og2', 470, 138, { depth: 137, lasts: 0.8 }), thing('toolcart', 'og2', 470, 138, { shut: true, depth: 137, late: 0.8 })], m: 'reach .0.5 push .0.6 idle nod .0.6 l *30 @396,138 hide' },
      1: { things: [thing('toolcart', 'og2', 470, 138, { depth: 137, lasts: 0.1 }), thing('toolcart', 'og2', 470, 138, { left: 2, depth: 137, late: 0.1 })], m: 'reach .0.7 look/tape .0.7 idle/- l look .0.4 r look sweat .0.6 l *34 @396,138 hide' },
      2: { holds: 11, shots: ['og3:814,104,1.8+1.6-11'], extras: { me: 'mueller@og3:752,134> hidden', f: 'foreman@og3:808,133>', w: 'technician@og3:834,133<' }, m: 'stand *36 @473,106 hide', me: '.1.6 back *30 @782,134 look .2.4 ~show say:1 .1.4 reach .0.3 look/tape .0.6 show/tape heart nod', f: 'r ~point say:1 yell .0.6 ~show say:0.8 .1.2 l look ? .1.6 ! .0.6 reach .0.3 push/tape .0.4 push/tape .0.4 idle/- ~thumbs say:0.8', w: 'l .0.6 ~cross say:0.8 ~point say:0.8 ~show say:0.6 .0.8 cross ... .1 again' }
    }
  },
  sq_handwerker_wagen_2a: {
    view: { x: 652, z: 1.7 }, extras: { f: 'foreman@og2:560,134> carry/clipboard' }, things: [TAPEROLL], m: 'l look ! sweat .0.8 r look .0.6 l look sweat .0.8 again', f: '*30 @664,134 r ~show/clipboard say:1 .0.4 loop look/clipboard .0.8 ~point/clipboard say:0.8 .0.8 again',
    after: {
      0: { things: [{ ...TAPEROLL, lasts: 0.1 }], m: 'r reach .0.4 l show/tape sad say:0.8 push/tape .0.5 idle/- .0.6 sad nod .1 r look .0.8 sleep sad', f: 'look/clipboard .1.6 reach .0.3 carry/tape nod .0.8 ~show/tape say:1 .0.6 l *30 @540,134 hide' },
      1: { holds: 11, shots: ['og5:706,110,1.9+4.6-11'], people: { wichtig: 'og5:748,126< sit' }, extras: { g: 'foreman@og5:640,130> hidden carry/clipboard' }, m: 'l ~shrug say:0.8 ~show say:0.6 cross .1.6 look ! sweat .0.8 again', f: 'look/clipboard ... .2 l *42 @540,134 hide', g: '.4.6 back *32 @712,130 r ~show/clipboard say:1 ~point/clipboard say:0.8 .0.6 again', wichtig: '.6.6 look ! .0.8 cross anger .1 ~point say:0.8 anger' },
      2: { m: 'r reach .0.3 l show/mug say:0.4 push/mug .0.4 idle/- look .1.2 nod .1.4 look .1 nod .1.4 nod .0.8 again', f: 'look/clipboard .0.7 reach .0.4 drink/mug .0.8 ~show/mug say:1.2 ~point/mug say:1 heart .0.6 loop drink/mug .0.8 ~show/mug say:1.4 .0.4 again' }
    }
  },
  sq_kopfhoerer_fund: {
    view: { x: 566, z: 1.8 }, things: [ROOM2, EARS], m: '^-20,8 r look .0.6 inspect .0.8 ? .0.6 l look .0.4 r again',
    after: {
      0: { things: [ROOM2, { ...EARS, lasts: 0.1, replaces: 'path_kopfhoerer_behalten' }], m: 'reach .0.5 show/headphones .1.2 idle/- .0.2 +headphones note .0.8 lean heart .1.6 stand look .0.8 ... .0.4 sweat .1 nod note .1 again' },
      1: { holds: 10, things: [ROOM2, { ...EARS, lasts: 0.5 }, 'overears@eg:397,120,143+4.4-3.2'], shots: ['eg:420,110,1.9+1.8-10'], people: { gabi: 'eg:420,124> sit' }, extras: { me: 'mueller@eg:330,143> hidden' }, m: 'reach .0.5 carry/headphones l *34 @490,138 hide', me: '.1.6 back carry/headphones *34 @379,143 r show/headphones say:0.6 push/headphones .0.4 idle/- look .2.2 nod', gabi: 'l look .3.4 ! ~show say:0.6 .0.8 write/paper .1.8 idle/- reach .0.5 push .0.4 ~thumbs say:0.8' },
      2: { things: [thing('doorleaf', 'og1', 516, 0, { is: 'open', then: [[2.6, 'ajar'], [2.9, 'shut']], depth: 126 }), EARS], m: 'look .0.6 ~shrug .0.4 l *30 @498,140 r reach .0.4 push .0.6 idle l *30 @440,138 hide' }
    }
  },
  sq_kopfhoerer_fund_2a: {
    view: { x: 664, z: 1.8 }, extras: { b: 'advisor@og2:640,134>' }, things: [DESKEARS], m: 'l look ! .0.6 r look sweat .0.6 l look .0.6 again', b: '*26 @662,134 r ~show say:1 .0.4 loop look .1.4 inspect .1 look ... .1 again',
    after: {
      0: { things: [{ ...DESKEARS, lasts: 4.4 }], m: 'l ~show say:1 sad say:0.6 .1.4 heart nod .0.8 r reach .0.4 idle +headphones type', b: 'look .1.8 ! .0.4 cheer .0.8 ~show say:0.8 nod ~thumbs heart .0.8 l *28 @560,134 hide' },
      1: { things: [{ ...DESKEARS, lasts: 0.1 }], m: 'r reach .0.4 l show/headphones say:0.7 push/headphones .0.5 idle/- sweat .0.8 nod .1.2 r type', b: 'look ! .1.2 reach .0.4 look/headphones .0.6 nod ~show/headphones say:0.8 .0.4 l carry/headphones *28 @560,134 hide' },
      2: { m: 'l ~shrug say:0.8 .0.4 r look .0.4 type .1.6 sweat .0.6 type', b: '.1 look .0.4 inspect .2 idle ~show say:0.5 nod .0.4 l write/clipboard .0.8 carry/clipboard *28 @560,134 hide' }
    }
  },
  sq_schacht_2: {
    view: { x: 806, z: 1.9 }, people: { egon: 'ug:804,130> carry/box', mueller: 'ug:850,130<' }, things: [thing('boxes', 'ug', 814, 134, { n: 1, late: 1.1, depth: 133 })],
    egon: '^-34,0 r carry/parcel *22 @804,130 push/- .0.4 idle/- shiver sweat .0.6 loop shiver sweat .0.8 l ~point say:0.6 r ~shrug say:0.6 again', m: 'l look .1.2 ? .0.6 look .1 again',
    after: {
      0: { things: [thing('boxes', 'ug', 814, 134, { n: 1, lasts: 2.2, depth: 133 })], m: 'l ~point say:0.8 .2.6 look .1.4 ! .0.6 shiver .1 look ! .0.4 shiver .1.4', egon: 'look .1 ~show say:0.8 .0.4 reach .0.5 carry/parcel l *16 @776,130 .0.3 r ~point/parcel say:1 .0.3 l *16 @700,130 hide' },
      1: { things: [thing('boxes', 'ug', 814, 134, { n: 1, lasts: 0.8, depth: 133 }), thing('boxes', 'ug', 814, 124, { n: 1, late: 0.8, lasts: 3.5, way: CARRIED, depth: 133 }), thing('boxes', 'ug', 766, 134, { n: 1, late: 4.3, depth: 133 })], m: 'l *30 <12 crouch push .0.4 stand carry/box *14 <60 crouch push/- .0.4 stand idle look .1.6 ! .0.6 shiver .1', egon: 'r crouch push .0.8 stand push *14 =-48 crouch push .0.4 stand idle ~point say:1.2 .0.6 cross .1' },
      2: { things: [thing('boxes', 'ug', 814, 134, { n: 1, lasts: 1.2, depth: 133 })], m: 'l nod .0.4 r *28 @882,130 r reach .0.6 look/file .1.4 again', egon: 'look .0.8 reach .0.4 carry/parcel .0.6 l *12 @780,130 shiver sweat .0.8 *12 @700,130 hide' }
    }
  },
  sq_handwerker_wagen_2b: {
    view: { x: 608, z: 1.7 }, people: { mueller: 'og2:560,133<', kevin: 'og2:600,130> sit' }, extras: { f: 'foreman@og2:534,134> show/tablet' }, m: 'l look ? .0.8 nod .0.8 again', f: '~show/tablet say:0.8 .0.4 look/tablet sweat .0.8 show/tablet .0.4 ~shrug/tablet say:0.6 again', kevin: 'type .1.6 l look .0.6 r type again',
    after: {
      0: { m: 'l ~cross say:0.8 ~shrug say:0.6 .1.6 look .0.6 r *30 @692,132 sit type', f: 'look/tablet .1.6 sad nod .0.6 carry/tablet l *24 @470,134 hide' },
      1: { m: 'r ~point say:0.8 .0.4 r *34 @664,138 @692,132 sit type', kevin: 'l look ! .0.6 stand cheer heart .0.4 *40 @572,133 l reach .0.4 tinker/tablet .0.8 ~show/tablet say:1 loop tinker/tablet .0.8 ~point/tablet say:1 .0.3 ~show/tablet say:0.8 again', f: 'show/tablet .1.8 push/tablet .0.4 idle/- .0.6 loop look .1.2 nod .1 cross .1.4 again' },
      2: { extras: {}, m: 'l reach .0.5 inspect/tablet .0.8 push/tablet .0.3 push/tablet .0.4 ! .0.3 show/tablet say:0.5 push/tablet .0.4 idle/- .1.6 reach .0.4 look/card .0.8 ~thumbs', f: 'show/tablet .0.5 idle/- .1.8 look .1 reach .0.4 look/tablet .0.3 heart cheer/tablet .0.6 write/paper .0.9 push/paper .0.4 idle/tablet ~thumbs/tablet say:0.8' }
    }
  },
  sq_kopfhoerer_fund_2b: {
    things: [COUNTEREARS], gabi: 'l wave say:1 .0.3 look ~point say:0.6 push .0.4 again', m: 'r look ? .0.8 look .0.6 again',
    after: {
      0: { things: [{ ...COUNTEREARS, lasts: 2.2 }], m: 'r ~cross say:0.6 ~point say:0.8 .1.2 nod', gabi: 'l look .1.2 ~shrug sad .0.5 reach .0.5 look/headphones .0.5 r push/headphones .0.4 idle/- type' },
      1: { things: [{ ...COUNTEREARS, lasts: 0.1 }], m: 'r reach .0.6 look/headphones heart .0.6 nod .0.6 idle/- +headphones note', gabi: 'l look .0.8 ~thumbs heart .0.8 r phone/phone say:1 .0.8 again' },
      2: { things: [{ ...COUNTEREARS, lasts: 2.8 }], m: 'r ~point say:0.8 ~show say:0.6 nod', gabi: 'l look ! .1.4 cheer heart .1 reach .0.4 idle +headphones note .0.8 nod ~show say:0.8' }
    }
  },
  sq_zettel_monitor: {
    view: { x: 82, z: 1.9 }, people: { mueller: 'og3:84,135<' }, things: [ROOTNOTE], m: 'l look ! .0.6 inspect .0.8 r look .0.4 l ? .0.6 again',
    after: {
      0: { things: [{ ...ROOTNOTE, lasts: 0.5 }], m: 'l reach .0.5 look/yellownote .0.8 idle/yellownote r *30 @112,132 r sit type .1.2 look/yellownote .0.6 type/- .1.2 nod type' },
      1: { things: [{ ...ROOTNOTE, lasts: 0.5 }], m: 'l reach .0.5 look/yellownote .0.6 heart .0.8 carry/yellownote nod r *26 @190,136 hide' },
      2: { holds: 10, extras: { z: 'clerk2@og3:176,142< hidden' }, things: [{ ...ROOTNOTE, lasts: 5.4 }, pic('opennotebook', 'og3', 62, 118, { late: 6.6, depth: 137 })], m: 'r wave say:0.6 .1.2 l look .1 ~point say:0.8 ~show say:0.8 .0.4 ~cross say:0.6 .1.4 nod .1.2 look ... .0.8 ? .0.8 again', z: 'back *48 @30,132 r sit look .1.4 ! .0.4 sad .0.6 reach .0.5 look/yellownote .0.4 write/pen .1.2 idle/- ~thumbs nod' },
      3: { m: 'l look .0.6 ~shrug r *30 @190,136 hide' }
    }
  },
  sq_maus_falle: {
    view: { x: 812, z: 1.8, y: 121 }, people: { mueller: 'eg:786,156>', egon: 'eg:822,156<' }, things: [LIVETRAPS[0], LIVETRAPS[1]], egon: 'l look .0.8 inspect .0.6 ~show say:0.8 r look .0.6 cross .0.6 again', m: 'r look .0.8 ? .0.6 again',
    after: {
      0: { things: BAITED(3), m: 'r ~show say:1 ~point say:0.6 .1.2 nod', egon: 'l cross .0.6 ~shrug say:0.6 .0.4 kneel reach .0.3 push/bread1 .0.5 tinker .0.8 stand idle/- cross ... .1' },
      1: { things: BAITED(3.1), m: 'r reach .0.3 show/chocolate .1.3 idle/- .1.6 look heart', egon: 'l look .1.4 reach .0.3 look/choc1 .0.6 kneel push/choc1 .0.7 push/- .0.3 stand show/choc2 .0.4 push/choc2 .0.3 idle/- heart' },
      2: { holds: 11, shots: ['eg:612,112,1.9+1.6-11'], extras: { m2: 'mueller@eg:540,136> hidden', e2: 'egon@eg:562,134> hidden' }, things: [LIVETRAPS[0], LIVETRAPS[1], thing('grille', 'eg', 610, 125, { loose: 3.6, shut: 7, depth: 114 })], m: 'l *32 @700,154 hide', egon: 'l .0.3 *32 @730,154 hide', m2: '.1.6 back *30 @574,135 r look .0.8 ! ~point say:0.8 .2.2 cheer', e2: '.1.6 back *34 @598,133 r look .0.6 ! kneel inspect .0.7 tinker/driver .2.4 push .0.4 stand idle/- ~thumbs heart' },
      3: { m: 'r look .0.4 *34 @830,166 @980,160 hide', egon: 'l look .0.8 r look ... .1 l look sad .1' }
    }
  },
  sq_bernd_schreibtisch: {
    view: { x: 822, z: 1.75 }, people: { mueller: 'og1:776,138>' }, extras: { n: 'newbie@og1:800,135>' }, things: [...DETLEFBOXES, ...DETLEFS()], n: 'r look .0.8 ~point say:0.6 l ~shrug say:0.8 .0.4 again', m: 'r look .0.8 ? .0.6 again',
    after: {
      0: { m: 'r ~show say:0.8 ~shrug .1 nod .0.6 l *30 @690,138 hide', n: 'l look .0.8 nod r *30 @806,132 r sit type .0.8 push .0.3 type .0.6 push .0.3 type .0.6 push .0.4 cheer .0.6 look ? .0.8 sweat' },
      1: { m: 'r *30 @806,138 @806,132 r sit push/disk .0.6 type/- .1 write/paper .0.8 type/- .1 push .0.3 type nod', n: 'r look .1 *30 @784,135 r look .1.8 nod .1.4 heart' },
      2: { m: 'r *34 @806,138 @806,132 r sit type .0.9 push .0.4 stand l *34 @690,138 hide', n: 'r look .0.2 *30 @784,141 r look .2.4 *30 @806,132 r sit loop type ? .0.8 look .0.6 again' },
      3: { holds: 10, things: [...DETLEFBOXES, ...DETLEFS([2.8, 3.5, 4.2]), thing('sign', 'og1', 872, 123, { text: ['DETLEF', 'DETLEF'], col: '#2f3b55', late: 5.4, depth: 142 })], m: 'r *40 @840,146 r reach .0.4 push/mug .0.3 reach/- .0.4 push/frame .0.3 reach/- .0.4 push/stapler .0.3 write/pen .1 idle/- look .0.4 nod', n: 'r look .2.6 ~thumbs say:0.6 .1.6 nod' }
    }
  },
  sq_alufolie_einkauf: {
    view: { x: 638, z: 1.55 }, things: [...FOILED()], extras: { a: 'foilhat@og3:646,134< show/foil', b: 'clerk1@og3:667,134< idle', c: 'clerk2@og3:625,134< idle' }, a: 'show/foil .0.8 ~point/foil .0.6 again', b: 'look .1 again', c: 'look .0.8 ? .0.6 again', m: 'r look .0.6 inspect .0.6 ? .0.6 again',
    after: {
      0: { view: { x: 638, z: 1.55 }, things: [...FOILED(), thing('cable', 'og3', FLOOR_CABLE.x, FLOOR_CABLE.y, { len: FLOOR_CABLE.w, col: '#3f7fd0', taped: true, late: 2.4, depth: 136 })], m: 'kneel reach .0.4 tinker/cable .1 *20 >60 tinker/tape .1 stand nod', a: 'look .2.4 nod/foil', b: '.2.4 cheer', c: '.2.4 nod' },
      1: { view: { x: 638, z: 1.55 }, holds: 11, things: [...FOILED((i, r) => ({ lasts: UNWRAPS[i] })), ...ROUTERS.map((r, i) => pic('blankrouter', 'og3', r.x + Math.round(r.w / 2) - 5, r.y, { depth: 134, late: UNWRAPS[i] }))], m: 'r *46 @560,143 @601,141 l reach .0.5 inspect .0.5 r reach .0.6 carry/foil *46 @689,141 r reach/- .0.6 show/foil .0.4 l idle/- ~show say:1 ~point say:0.8 .0.6 look ... .0.8 sweat', a: 'l look/foil ? .2.8 r look/foil .2.2 ~show/foil say:0.8 .0.6 ~shrug/foil say:0.6', b: 'l look .3 r look .3.4 nod', c: 'l look .3.2 r look .2.8 nod' },
      2: { view: { x: 638, z: 1.5, y: 97 }, holds: 9, things: [...FOILED((i, r) => ({ lasts: [2.6, 3, 1.8][i] })), ...ROUTER_WALL.xs.map((x, i) => thing('wallrouter', 'og3', x, ROUTER_WALL.y, { depth: 131, late: 3.2 + i * 0.9 }))], m: 'r *46 @560,143 @600,141 l reach .0.8 inspect .0.3 raise/drill .0.9 raise/drill .0.9 raise/drill .0.9 idle/- nod .0.4 r ~show say:0.8', a: 'r *40 @690,138 r reach/foil .0.4 l *40 @646,134 l look/foil .2 nod/foil', b: 'look .5.6 nod', c: 'l look .5.4 ~thumbs' },
      3: { view: { x: 638, z: 1.55 }, holds: 10, things: [...FOILED((i, r) => ({ lasts: [2.4, 3.3, 6][i] })), ...ROUTERS.map((r, i) => pic('blankrouter', 'og3', r.x + Math.round(r.w / 2) - 5, r.y, { depth: 134, late: [2.4, 3.3, 6][i] }))], m: 'r ~point say:1 ~thumbs .1.4 look .1.4 again', a: 'cheer/foil heart .0.6 l *40 @603,141 l reach .0.5 look/magnifier .0.6 r reach/- .0.6 carry/foil *40 @689,141 r reach/- .0.6 look/magnifier .0.8 nod/magnifier ~thumbs/magnifier', b: 'l look ... .2.8 r look .1.2 ~shrug', c: 'l look .2.8 r look .1 ~shrug' }
    }
  },
  sq_westfluegel_heizung: {
    view: { x: 126, z: 1.7 }, people: { mueller: 'og3:64,139>' }, extras: ATHEATERS, things: [...WARMERS(), HOTSTRIP()], egon: '^83,5 l look .0.8 ~point say:0.8 .0.4 cross .0.8 shiver .0.6 again', m: 'r shiver .0.6 crouch reach .0.6 ! .0.4 stand shiver .0.6 look .0.6 again', ...COLD,
    after: {
      0: { holds: 11, things: [...WARMERS([1.4, 3.6, 6.2]), HOTSTRIP([1.2, 3.4, 6])], m: 'l *40 @62,143 l crouch reach .0.8 stand carry/box r *44 @118,145 r crouch reach .0.7 stand carry/box *44 @197,145 r crouch reach .0.7 stand carry/box *40 @300,142 hide', egon: 'l look .1.6 r look .1 ~shrug .1.6 cross', p: 'type .1.4 ! stand shiver anger ~cross say:0.8 .0.6 cross/- anger .1.4 again', q: 'type .3.4 ! anger yell say:0.8 .0.6 cross .1 again', s: 'type .5.6 ! anger ~point say:0.8 .0.8 cross .1 again' },
      1: { m: 'stand r ~show say:0.8 .0.4 *30 @300,143 hide', egon: 'nod .1 r *30 @310,141 hide' },
      2: { m: 'stand r ~show say:0.8 .0.6 look .1.4 l look sweat .1', egon: 'l look ... .1.6 ~cross say:1.2 r look .1.2 l look .0.8' },
      3: { view: { x: 126, z: 1.7 }, holds: 10, things: [...WARMERS(), HOTSTRIP([1.2, 3.8, 6.4], 6.6), ...HEATERS.map((x, i) => thing('strips', 'og3', x, HEATER_Y, { xs: [x], late: [1.6, 4.2, 6.8][i], depth: 134 }))], m: 'l *40 @64,143 l crouch tinker/cable .0.9 write/pen .0.4 stand idle/- r *44 @146,145 l crouch tinker/cable .0.9 write/pen .0.4 stand idle/- r *44 @226,145 l crouch tinker/cable .0.9 write/pen .0.4 stand write/paper .0.8 idle nod', egon: 'l look .1.8 r look .2 nod .1.6 ~thumbs' }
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
    view: { x: 860, z: 1.95 }, things: [thing('blinklamp', 'og3', 832, 52, { depth: 700 })], kevin: 'l look .0.4 r look .0.4 ~show say:1 ~point say:0.8 r *30 @884,132 hide', m: 'look ? .1.4 r look .0.8 inspect .0.6 look ? .0.8 inspect .0.6 again',
    after: {
      0: { m: 'r yell say:0.8 .0.6 look .1.2 sad l *30 @740,132 hide', kevin: '.0.8 back *30 @846,132 l look anger .0.8 cross anger .1' },
      1: { m: 'r *20 @848,128 crouch look .1 inspect .1 again' },
      2: { m: 'look .0.6 l *30 @740,132 hide' }
    }
  },
  sq_berater_1: {
    view: { x: 446, z: 1.9 }, people: { mueller: 'og1:474,134<' }, extras: { g: 'greyman@og1:446,134> carry/laptop' }, m: 'l look ? .0.6 ... .0.6 again', g: 'r look/laptop .0.8 ~show/laptop say:1 nod/laptop .0.8 again',
    after: {
      0: { holds: 12, m: 'l ~cross say:0.8 .2.6 r *34 @572,138 hide .1.4 back l *34 @498,138 l loop look ? .0.8 ... .0.8 look ? .0.6 again', g: 'r look/laptop .1 nod/laptop heart .0.4 write/book .1.4 look/book .0.3 idle/laptop *24 @452,126 r .4.6 @473,114 hide' },
      1: { holds: 13, shots: ['eg:420,110,1.9+3.4-13'], people: { gabi: 'eg:420,124> sit' }, extras: { m2: 'mueller@eg:330,146> hidden', g2: 'greyman@eg:356,144> hidden carry/laptop' }, m: 'l ~point say:0.6 r *28 @473,116 hide', g: 'r nod/laptop .1 *28 @473,116 hide', m2: '.3.4 back *30 @352,146 r look .3.4 l *30 @330,146 r look ? .0.8 l *30 @290,146 hide', g2: '.3.4 back *30 @378,144 r nod/laptop .0.8 write/paper .1 loop write/paper .1.2 nod/paper .0.6 again', gabi: '.3.4 l look .1.6 ? .0.6 ~shrug say:0.8 .1 ~show say:0.6 .1.2 ~shrug .1.4 look ... .1' },
      2: { m: 'l push .0.4 idle nod .0.4 look .1.6 ? .0.8 ... .0.6 again', g: 'r nod/laptop heart .0.7 l *36 @404,138 *36 @371,120 hide' }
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
    view: { x: 566, z: 1.65, y: 100 }, people: { mueller: 'og1:511,141>' }, things: [BOARD114(), GLASSDOOR(), ...SEATS114],
    extras: { g: 'greyman@og1:538,127>', a: 'clerk1@og1:550,139> sit', b: 'hrclerk@og1:568,134> sit', c: 'salesman@og1:580,133> sit', d: 'clerk2@og1:592,134< sit', e: 'cfo@og1:610,139< sit', f: 'sarah@og1:632,142< sit' },
    m: 'r look ? .0.8 inspect .0.8 look .0.6 again', g: 'r ~point say:1.2 .0.3 l ~show say:1 .0.4 again', a: 'look .1.2 nod .1 again', b: 'write/paper .1.2 look .0.8 again', c: 'look .1.4 nod .1 again', d: 'l look .1 nod .1.4 again', e: 'l look .1.6 cross .1.4 again', f: 'write/clipboard .1.4 look .0.8 again',
    after: {
      0: { holds: 9, things: [BOARD114({ lasts: 3.6 }), BOARD114({ adds: ['SICHERHEIT', 'SECURITY'], late: 3.6 }), GLASSDOOR({ is: 'open', depth: 100 }), ...SEATS114], m: '*24 @522,143 r ~point say:1 .1.8 look .1.6 ? .0.8 look ... .1.6', g: 'l look .1.8 nod heart ~show say:0.6 .0.4 r write/pen .1.6 idle/- l ~show say:0.8', a: '.0.8 l look ! .2.2 r look .1.8 nod', b: '.0.8 l look .2.4 r look .1.6 nod', c: '.1 l look ? .2.1 r look .1.8 nod', d: '.0.8 look ! .4.2 nod', e: '.0.8 look anger .4 nod', f: '.0.9 look .3.6 write/clipboard .0.8 nod' },
      1: { m: 'r look .0.8 ~shrug .0.4 l *28 @440,136 hide' },
      2: { holds: 9, things: [BOARD114(), GLASSDOOR({ is: 'open', depth: 100 }), ...SEATS114], m: '*24 @528,142 r sit nod .0.6 loop write/paper .1.2 nod .0.8 look .0.6 again' }
    }
  },
  sq_ersthelfer_2: {
    extras: { p: 'salesman@og2:532,131>', w1: 'clerk1@og2:508,132>', w2: 'hrclerk@og2:486,131>' }, p: 'raise say:1 .0.6 raise .1.2 look .0.3 again', w1: 'look .1.4 ... .0.8 again', w2: 'look ? .1.4 nod .0.6 again', m: 'l look ? .0.6 ... .0.6 again',
    after: {
      0: { things: ['firstaid@og2:539,135,134+0.5'], m: 'l crouch reach .0.8 stand reach/tape .0.3 tinker/tape .1 write/book .1.6 nod/book', p: 'raise .2 look +fingerWrap .0.6 show heart .0.6 inspect say:0.5 .0.8 nod .0.4 show', w1: '.3.8 nod .1', w2: '.4.2 nod .1' },
      1: { m: '~shrug say:0.6 .0.6 cross', p: 'raise .0.9 look sad .0.7 write/paper anger .1.2 push/paper .0.3 l *28 @430,136 hide', w1: '.2.6 l *28 @410,136 hide', w2: '.1 write/paper .1.1 idle/- l *28 @390,135 hide' },
      2: { m: 'reach .0.3 show/chocolate say:0.6 .0.5 push/chocolate .0.4 idle/- nod', p: 'raise .0.9 look ? .0.5 reach .0.3 show/chocolate .0.3 drink/chocolate heart .1 l *24 @430,136 drink/chocolate .0.6 hide', w1: '.2.6 ~shrug .0.3 l *32 @410,136 hide', w2: '.2.2 l *30 @390,135 hide' }
    }
  },
  sq_obstkorb_1: {
    extras: { a: 'clerk1@og2:128,137>', b: 'hrclerk@og2:106,139>' }, a: 'look .1.4 l look .0.7 r ... .0.9 again', b: 'look .1 ? .1.2 cross .0.8 again', m: 'look .0.8 ? .0.6 l look .0.6 again',
    after: {
      0: { m: 'reach .0.4 show/apple .0.4 drink/apple heart .0.8 r *34 off:296,134', a: 'look ! .2.6 >4 reach .0.4 show/banana .0.3 drink/banana heart .0.8 drink/banana', b: 'look ! .3 *40 @170,138 l reach .0.4 show/apple .0.3 drink/apple note .0.8 drink/apple' },
      1: { m: 'reach .0.4 carry/pineapple .0.6 r *30 off:296,134', a: 'look ! .1.6 look ? .1 l ~shrug say:0.5 .0.6 r look', b: 'look ! .2.8 ~shrug .0.8 look' },
      2: { m: 'look .0.6 ~shrug .0.8 cross ... .1.4 idle r *30 off:296,134', a: 'look .1.6 ~shrug .1 look ... .1.4 again', b: 'cross .2 l look .0.8 r look .1 again' }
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
    view: { x: 178, z: 2 }, people: { mueller: 'og2:130,137>' }, things: SURVEYSTAND, m: 'look .0.8 ? .0.6 inspect .0.6 again',
    after: {
      0: { things: [...SURVEYSTAND, thing('slide', 'og2', 212, 124, { s: 'stars', zoom: true, late: 0.6, lasts: 2.6, depth: 700 })], m: 'phone/phone .0.6 push/phone .0.5 push/phone .0.5 push/phone .0.5 look/phone .0.6 idle/- nod r *30 off:296,134' },
      1: { things: [...SURVEYSTAND, thing('slide', 'og2', 212, 124, { s: 'survey', zoom: true, late: 0.6, depth: 700 })], m: 'chat/phone .1.2 chat/phone .1 look/phone ! .0.6 ... .0.8 again' },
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
    view: { x: 440, z: 1.85 }, things: ['rollup@eg:479,142,141'], extras: { b: 'salesman@eg:464,143<' }, b: '~show say:1 ~point say:0.8 cheer .0.6 again', gabi: 'type .0.6 look ... .0.8 type .0.8 again', m: 'r look ? .0.6 sweat .0.6 again',
    after: {
      0: { holds: 9, things: ['rollup@eg:479,142,141-2.1'], m: 'nod .0.9 nod .0.8 sleep zzz .0.4 look ! r *40 @498,140 r push .1.6 nod/- sweat .0.6 again', b: '~show/laptop say:1 .0.3 ~point/laptop say:0.6 .0.3 idle/- r *30 @482,141 push/tube .0.2 *30 @515,139 l look/tube say:0.5 .0.6 push .1.6 ~thumbs heart say:0.6 .0.4 r idle/tube *30 @560,139 hide' },
      1: { holds: 10, shots: ['og5:708,110,1.9+1.8-10'], people: { wichtig: 'og5:748,126< sit' }, extras: { c: 'salesman@og5:704,130< hidden' }, things: ['rollup@eg:479,142,141-1.4', thing('flipboard', 'og5', 650, 130, { lines: [['SYNERGIE-', 'POTENZIAL'], ['SYNERGY', 'POTENTIAL']], late: 1.6, depth: 127 })], m: 'phone/phone say:0.8 nod/phone .0.4 idle/-', b: '.0.9 look ! heart .0.3 r *30 @472,122 hide', c: '.1.6 back l write/pen .2.6 r idle/- ~show say:1 cheer .0.6 ~point say:0.8 .0.6 again', wichtig: '.1.6 look .1.8 nod heart .0.6 ~thumbs say:0.6 again' },
      2: { gabi: '.1.2 stand ~show say:1 ~point say:0.6 r *30 @540,132 hide', b: '.2.4 look ! sweat .0.4 r *34 @540,132 hide', m: 'r ~show say:0.6 .0.6 look .2.6 heart' }
    }
  },
  sq_brandtuer_1: {
    view: { x: 858, z: 1.9 }, people: { mueller: 'og3:846,137>' }, things: [FIREDOOR({ open: true, tie: true }), DOORBOX], m: 'look ! .0.6 inspect .0.8 ? .0.6 again',
    after: {
      0: { holds: 10, things: [FIREDOOR({ open: true, tie: true, lasts: 1.2 }), FIREDOOR({ tie: 'hang', late: 1.2, lasts: 4.6 }), FIREDOOR({ open: true, tie: true, late: 5.8 }), DOORBOX], m: 'r reach .0.6 push .0.8 idle look .0.4 nod l *40 @780,136 .1.6 r *34 @816,137 look ! .0.8 sad' },
      1: { m: 'phone/phone say:0.8 .0.6 nod/phone .0.4 idle/- look .0.6 ~shrug' },
      2: { things: [FIREDOOR({ open: true, tie: true, lasts: 0.1 }), FIREDOOR({ open: true, late: 0.1, lasts: 2.6 }), FIREDOOR({ late: 2.7 }), DOORBOX], m: 'r show/tie .1.2 heart .0.7 push/tie .1 idle/- write/paper .1 push/paper .0.3 show/tie nod/tie' },
      3: { m: 'look .0.6 r *30 @868,138 ... .0.8 ~shrug @886,133 hide' }
    }
  },
  sq_brandtuer_2: {
    m: 'type .0.6 look ! .0.6 type .0.6 ? .0.6 again',
    after: {
      0: { m: 'type .0.4 push .0.3 type nod' },
      1: { m: 'type .0.6 push .0.4 .1.2 look ! heart .0.6 type .0.6 nod' },
      2: { m: 'reach .0.4 show/tie .0.8 push/tie .0.4 idle/- write/letter .0.6 push/letter .0.4 nod/-' }
    }
  },
  sq_wc_fall_1: {
    things: [TOWELS(35), TOWELS(59), DOORPRINT, GREENCAN], m: 'look .0.6 sad .0.4 inspect .0.8 ... .0.6 l look .0.8 r again',
    after: {
      0: { m: 'l ~show say:1 .0.6 ~shrug .0.4 l *30 @22,128 hide' },
      1: { holds: 10, m: 'l inspect .0.8 phone/phone .0.5 push/phone .0.3 r *20 @124,128 inspect/- .0.8 phone/phone .0.5 push/phone .0.3 r *26 @194,131 crouch inspect/- .0.6 phone/phone .0.5 push/phone .0.3 stand nod/-' },
      2: { m: 'look .0.4 sad l *34 @22,128 hide' },
      3: { holds: 12, things: [TOWELS(59, { lasts: 1.8 }), TOWELS(35, { lasts: 3.4 }), { ...DOORPRINT, lasts: 7 }, { ...GREENCAN, lasts: 8.6 }], m: 'l *40 @74,126 wash .1.2 *40 @50,126 wash .1.2 r *40 @134,126 wash .1.4 r *40 @198,131 crouch reach .0.4 stand carry/can l *40 @22,128 hide' }
    }
  },
  sq_wc_fall_2: {
    things: [ZOOM('evidence')], m: 'type .0.6 look .0.6 ? .0.6 type .0.6 again',
    after: {
      0: { things: [ZOOM('accesslog')], m: 'type .0.6 type .0.6 push .0.3 look ! .0.6 type' },
      1: { things: [], line: { floor: 'eg', x: 420, y: 124, people: 1 }, people: { gabi: 'eg:420,124> sit' }, m: 'phone/phone say:0.8 .1 look/phone ? .0.6 nod/phone', gabi: 'phone/phone say:0.6 .0.4 type .0.6 phone/phone ...' },
      2: { things: [ZOOM('evidence', { lasts: 0.4 })], m: 'reach .0.3 show/can .0.8 l look ? .0.6 idle/- type' },
      3: { things: [ZOOM('evidence', { lasts: 1 })], m: 'type .0.4 push .0.4 type .0.6 sad' }
    }
  },
  sq_wc_fall_3: {
    view: { x: 100, z: 1.9 }, people: { mueller: 'og5:112,130<' }, things: [SONSCAN], extras: { k: 'junior@og5:80,119> sit' }, k: '+headphones look/phone .1 look/phone ! ~show/phone say:0.6 .0.4 loop look/phone .1.6 nod/phone .1.2 again', m: 'look ! .0.6 ? .0.6 again',
    after: {
      0: { m: '~show say:0.4 .0.4 r *30 @300,126 hide', k: 'look/phone .0.5 nod/phone say:0.3 .0.6 loop look/phone .1.6 nod/phone .1.2 again' },
      1: { holds: 9, shots: ['ug:620,110,1.9+2.4-9'], things: [{ ...SONSCAN, lasts: 1.6 }, thing('seat', 'ug', 600, 132, { dir: 1, depth: 131 })], extras: { j: 'junior@ug:600,132> sit hidden', me: 'mueller@ug:640,132< hidden' }, m: '~show say:1 ~point say:0.6 r *30 @300,126 hide', k: 'look .1 ! .0.4 idle/can stand r *30 @300,126 hide', me: '.2.6 back ~cross say:0.8 ~point say:0.6 nod', j: '.2.6 back +headphones look/cable .1.4 heart .1 look/cable' },
      2: { shots: ['og5:716,110,1.9+1.4-9'], people: { wichtig: 'og5:748,126< sit' }, extras: { me: 'mueller@og5:694,130> hidden' }, m: 'nod .0.3 r *34 @300,126 hide', wichtig: '.1.4 look .1.4 nod .0.6 ~shrug say:0.5 .0.9 look ? .0.5 ~point say:1 cross/- .0.8 again', me: '.1.4 back show/paper say:1 .0.6 look/paper .1.4 look ? .0.4 ! sweat .0.8 again' },
      3: { shots: ['ug:140,110,1.9+1.4-9'], people: { egon: 'ug:150,134<' }, extras: { me: 'mueller@ug:122,134> hidden' }, things: [SONSCAN, 'toolbox@ug:131,137,138+3.6'], m: 'nod .0.3 r *34 @300,126 hide', egon: 'look/toolbox .3.4 crouch push/- .0.4 stand cheer/- note say:0.7 .0.6 nod .0.6 ~thumbs .0.8', me: '.1.4 back whisper say:1.4 .0.4 ~shrug .0.8 heart nod' }
    }
  },
  sq_orgone_parcel: {
    things: ['parcel@og2:706,117,137'], m: 'reach .0.4 inspect .0.8 show/card .0.6 ? .0.4 idle/- again',
    after: {
      0: { things: ['parcel@og2:706,117,137-0.8', pic('orgonetray', 'og2', 704, 117, { depth: 137, late: 2.2, replaces: 'orgone_desk' })], m: 'reach .0.8 show/amber .0.8 push/amber .0.6 idle/- .0.5 look .0.8 heart' },
      1: { things: ['parcel@og2:706,117,137-0.1'], m: 'reach .0.8 show/amber .0.6 crouch push/amber .0.6 push/rucksack .0.3 stand idle/rucksack .0.6 show/card .0.4 push/card .0.4 idle/- nod' },
      2: { holds: 9, shots: ['og2:186,108,2+1.8-9'], things: ['parcel@og2:706,117,137-0.6', ...[0, 4, 8].map(k => pic('orgonetray', 'og2', 200, 104 - k, { depth: 108 + k / 10 })), pic('orgonetray', 'og2', 200, 92, { depth: 109, late: 4.6 })], extras: { me: 'mueller@og2:258,132< hidden' }, m: 'reach .0.6 stand carry/amber l *40 @600,136 hide', me: '.1.8 back carry/amber *34 @190,127 r reach .0.3 push/amber .0.4 idle/- .0.6 show/letter .0.9 *30 off:296,134' }
    }
  }
});
