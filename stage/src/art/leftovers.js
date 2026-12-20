import { hooks } from '../core/hooks.js';
import { given } from '../week/calendar.js';
import { INK, lx } from './sprites.js';
import { INKS } from './pics.js';
import { text3 } from './rooms.js';
import { SITE_THINGS } from './site.js';
import { EFFECTS } from './effects.js';
import { ITEM_DRAW, MIND, armchair, armchairLights, deskPhone, deskScreen, lrect, mindCandle, mindSign, sitStandDesk } from './furniture.js';
import { PRINTER, box, matFort, noPrinter, note, printHub } from './pieces.js';
import { CLOWN_PRINTS, DOOR_CAMERA, DOOR_TAPE, LEAD, NO_CHOCOLATE, PRINTER_BITS, TIPPED } from './corridor-left.js';
import { CHARRED, CUT_CABLE, NOT_CAFE, PAGES, STAIR_DOOR, WRECK } from './it-left.js';
import { DESK_BOTTLE, GOLF_BALLS } from './fifth-left.js';
import { FLIP, MEET_ARM, RATTLE, WASP } from './first-left.js';
import { SCORCH, EGON_CABLE, FLOOR_CABLE, HEATERS, HEATER_Y, LAVA, PASSWORD_NOTE, PRINT_RUN, ROOT_NOTE, ROUTERS, ROUTER_WALL, WALL_HOLE } from './third-left.js';
import { CAKE, CAR_TWO, FAKE_NOTE, FOOD_TRUCK, GATE_AT, GATE_NOTE, PARCELS, SURVEY_BOX, TONER, TONER_PRINTS } from './ground-left.js';
import { BILLY, LOANER, ARCHIVE_LOCK, ARCHIVE_PANE, BEAM_DOWN, CELLAR_WINDOW, COONS, COON_CRUMBS, COON_Y, DOOR_PANE, KICKED, NAMED_BOX, PRINTS, SEAL, SEAL_MESS, SERVER_LOCK, STOPPER, TROPHY, WET_SIGN } from './basement-left.js';
import { GAS_SIGN, POPPED, TABLE_DOWN, TOWERS, ART_SIGN, BOWL, BUBBLE, BUMP, BURST, CALL_MAP, CAR_BATTERY, CISCO, CLOUD_BEAT, CLOUD_SIGN, COOLANT, COON_IN, CUPS, CUPS_EACH, DRIP_AT, DRIP_BUCKET, DRIP_NOTE, FANS, FORT_DOWN, FROST_BUCKET, FROST_GUTTER, FROST_TRAIL, GUIDE, KEVIN_PC, LEAK_BUCKET, LEAK_DEAD, MAINT_SIGN, MELT, NEON, PANEL_AT, RICE, RIG_AT, SHRINE, SLIP, SPRINKLED, STAIN, TILE, TITAN_IN, TORN, TRAPS, UPS_BATTERY, VALVE } from './rack-left.js';

// ---------- what a scene brought into the house, or took out of it ----------
// The things of lines/days.js that nobody takes away before the evening, or
// for weeks: the cartons before the racks, the posters with Müller's face,
// the radiator Egon unscrewed. Drawn as everything in art/things.js is, and
// part of it; a file of their own because that one is long enough.
//
// Some are a piece of the house in another state: the printer's empty place,
// three racks less, a puddle where the aquarium was taped. Those `swaps`: they
// are no clutter, and the room's share (render/marks.js) does not count them.
// Where the piece itself is gone (`gone`, by the names pokes.js and the live
// layers know it by), what the floor painted there is painted over, for the
// printer and the racks stand in the floor's background.

// a thing as the scripts draw it (art/site.js, art/effects.js), there for
// good: only one that draws from its numbers alone, nothing that ages with
// the act or rolls the effects' dice
export const asScript = (k, th, x, t) => (SITE_THINGS[k] ?? EFFECTS[k])({ born: -1e9, ...th }, Math.round(x), t, 1e9);

// Egon's old switch on a wooden shield, hung on the wall like antlers: no
// scene draws it, he puts it up after his own (call_egon_switch)
function switchTrophy(x, y) {
  lrect(x + 7, y - 2, 2, 2, '#5c6474');
  lrect(x, y, 16, 14, INK); lrect(x + 1, y + 1, 14, 12, '#8a5a32'); lrect(x + 1, y + 1, 14, 1, '#a8703e'); lrect(x + 3, y + 14, 10, 2, INK); lrect(x + 4, y + 13, 8, 2, '#8a5a32'); lrect(x + 6, y + 16, 4, 1, INK);
  lrect(x - 3, y + 3, 22, 6, INK); lrect(x - 2, y + 4, 20, 4, '#5c6474'); lrect(x - 2, y + 4, 20, 1, '#7d8894');
  for (let i = 0; i < 6; i++) lrect(x - 1 + i * 3, y + 6, 2, 1, '#2a2f38');
  lrect(x + 16, y + 5, 1, 1, '#3a2f2a');
  lrect(x + 4, y + 10, 8, 2, '#d8b04a'); lrect(x + 5, y + 10, 6, 1, '#f2d27a');
}
// a carton with a name on it, put away in the store after the scene upstairs
// (sq_bernd_schreibtisch)
function namedBox(x, y, text) {
  lrect(x, y - 16, 34, 16, INK); lrect(x + 1, y - 15, 32, 14, '#c08a52'); lrect(x + 1, y - 15, 32, 1, '#d8a468'); lrect(x + 1, y - 10, 32, 1, '#9a6a3a');
  EFFECTS.sign({ text, y: y - 2, col: '#2f3b55' }, x + 17);
}

// the birthday cake of art/pics.js `pinkcake` with a massive piece out of its
// bottom tier (sq_bday_1, path_cake_eat): no script draws it, the line takes
// over at the answer
const CUT_CAKE = ['......Y..Y..Y....', '......W..W..W....', '....OOOOOOOOO....', '....OPpPPpPPO....', '....OSPSSPSSO....', '..OOOOOOOOOOOOO..', '..OPPpPPPpPPPpO..', '..OSSPSSSSPSSSO..', 'OOOOOOOOOOOO.....', 'OPPpPPPpPPPpO....', 'OSSPSSSSPSSPO....', 'OSSSSSSSSSSSO....', 'wwwwwwwwwwwwwwwww'];

// a strip of lights down both edges of each of the six racks, `cols` running
// through them, or all blue and breathing (`x3`: the third rack's edge, the
// middle of the row, as its line names it)
function rackStrips(x3, t, cols) {
  const x = x3 - 60;
  const gone = hooks.gonePieces?.() ?? new Set();
  for (let n = 0; n < 6; n++) {
    if (gone.has(`rack${n + 1}`)) continue;
    for (let k = 0; k < 9; k++) {
      const c = cols ? cols[(Math.floor(t * 1.4) + k + n * 2) % cols.length] : Math.sin(t * 1.3 + k * 0.7 + n) > -0.2 ? '#4a8cff' : '#2f5fc0';
      for (const dx of [1, 24]) lrect(x + n * 30 + dx, 68 + k * 5 + (k > 4 ? 1 : 0), 1, 4, c);
    }
    lrect(x + n * 30 - 1, 121, 28, 1, cols ? 'rgba(200,120,255,0.35)' : 'rgba(74,140,255,0.5)');
  }
}

export const LEFTOVERS = {
  // rolled away by the man in the grey coat: 'Die Blicke der Kollegen pendeln
  // zwischen dir und der leeren Stelle'
  noPrinter: {
    spots: ['printer'],
    layer: 'wall',
    swaps: true,
    gone: ['printer', 'paper'],
    draw() {
      noPrinter();
      const { x, w } = PRINTER;
      box(x + 20, 102, 6, 6, '#e9ecef'); lrect(x + 22, 104, 2, 2, INK);
      for (let i = 0; i < 18; i++) lrect(x + 20 - i, 109 + Math.round(Math.min(8, i * 0.9) + Math.sin(i * 0.8)), 1, 1, INK);
      lrect(x + 1, 119, 2, 2, INK); lrect(x + w - 6, 115, 3, 1, '#f4f4ef');
    },
  },
  // the hammer: its display black, its face split, plastic on the floor
  smashedPrinter: {
    spots: ['printer'],
    layer: 'wall',
    swaps: true,
    gone: ['printer', 'paper'],
    draw() {
      const { x } = PRINTER;
      lrect(x + 3, 98, 10, 5, '#0c0e12'); for (const [dx, dy] of [[5, 98], [6, 99], [7, 100], [6, 101], [9, 99], [10, 98]]) lrect(x + dx, dy, 1, 1, '#c9cfd6');
      for (const [dx, dy, w, h] of [[14, 91, 6, 4], [13, 95, 3, 2], [19, 94, 4, 3]]) lrect(x + dx, dy, w, h, INK);
      for (const [dx, dy] of [[15, 97], [16, 98], [16, 99], [17, 100], [18, 101], [18, 102], [19, 103], [21, 98], [22, 99], [23, 101]]) lrect(x + dx, dy, 1, 1, INK);
      for (const [dx, dy, c] of [[1, 122, '#b9c0c7'], [8, 123, '#2a3039'], [13, 122, '#d9dde2'], [20, 123, '#b9c0c7'], [26, 122, '#d9dde2'], [31, 123, '#b9c0c7']]) { lrect(x + dx, dy, 3, 2, INK); lrect(x + dx, dy, 2, 1, c); }
    },
  },
  // 'Der Drucker im Flur qualmt! Das Papier ist alle und der Toner ist
  // explodiert!': soot up the wall and over its lid, the toner on the floor in
  // front of it, and nothing printed there until the evening
  // Soot, so it covers (under the gossip's note and a jam's paper), and the
  // printer in another state; gone with the printer itself
  sootPrinter: {
    spots: ['printer'],
    layer: 'wall',
    cover: true,
    swaps: true,
    yields: ['noPrinter', 'printHub', 'printHubOff'],
    gone: ['paper'],
    draw() {
      const { x, w, top } = PRINTER;
      // the plume it left on the wall: dark over the lid, wider and paler
      // going up, ragged at its edges
      for (let r = 1; r <= 26; r++) {
        const c = x + 15 + Math.round(Math.sin(r * 0.45) * 1.6), half = Math.round(3 + r * 0.42), a = (0.5 * (1 - r / 27)).toFixed(2);
        for (let dx = -half; dx <= half; dx++) if (Math.abs(dx) < half - 1 || (r * 7 + dx * 3) % 5 > 1) lrect(c + dx, top - r, 1, 1, `rgba(34,36,42,${a})`);
      }
      lrect(x + 4, top, w - 8, 2, '#2a2d33'); lrect(x + 9, top + 2, 12, 2, '#3a3d44'); lrect(x + 12, top + 4, 5, 1, '#2a2d33');
      for (let i = 0; i < 14; i++) lrect(x - 4 + (i * 11) % (w + 8), 121 + (i * 5) % 5, 2 + (i % 3), 1, i % 4 ? '#2a2d33' : '#4a4e56');
    },
  },
  printHub: { spots: ['printer'], layer: 'wall', swaps: true, gone: ['printer'], draw(x, y, t) { printHub(t, { paid: true }); } },
  printHubOff: { spots: ['printer'], layer: 'wall', swaps: true, gone: ['printer', 'paper'], draw(x, y, t) { printHub(t); note('sign.broken', PRINTER.x + 2, 105, '#c0392b'); } },
  // page after page of noughts and ones, ankle-deep from wall to wall
  blackPaper: {
    spots: ['paper'],
    layer: 'floor',
    cover: true,
    draw(x) {
      for (let i = 0; i < 46; i++) {
        const dx = (i * 37) % 92 - 34, dy = 123 + (i * 11) % 17, dark = i % 4;
        lrect(x + dx, dy, 8, 3, dark ? '#4a505a' : '#8a8f99'); lrect(x + dx + 1, dy, 6, 2, dark ? '#23262d' : '#f4f4ef');
        if (dark === 1) { lrect(x + dx + 2, dy, 1, 1, '#c9cfd6'); lrect(x + dx + 5, dy + 1, 1, 1, '#c9cfd6'); }
      }
    },
  },
  // the four posters of Müller and his döner, pink; or what is left of them
  // after he tore down those he could reach (one on the stairwell's door,
  // which is not there while that door hangs kicked in)
  donerPosters: { spots: ['posters'], layer: 'wall', yields: ['kickedDoor'], draw(x, y, t) { for (const [dx, dy] of [[16, -5], [44, 2]]) asScript('pic', { p: 'mocking', y: 84 + dy }, x + dx, t); } },
  donerPoster: { spots: ['poster'], layer: 'wall', draw(x, y, t) { asScript('pic', { p: 'mocking', y: 84 }, x, t); } },
  donerRags: {
    spots: ['posters'],
    layer: 'wall',
    yields: ['kickedDoor'],
    draw(x, y, t) {
      asScript('pic', { p: 'mocking', y: 86 }, x + 44, t);
      // the corner that stayed under its tape
      lrect(x + 16, 67, 6, 5, INK); lrect(x + 17, 68, 4, 3, '#f49ac8'); lrect(x + 20, 70, 2, 2, '#c7ced6');
      for (let i = 0; i < 8; i++) { const dx = 18 + (i * 11) % 34, dy = 130 + (i * 3) % 7; lrect(x + dx, dy, 3, 2, i % 3 ? '#f49ac8' : '#f4f4ef'); lrect(x + dx + 2, dy + 1, 1, 1, '#c0577a'); }
    },
  },
  // 'Es sind 8 Grad in deinem Büro': two pipe ends, the pale patch where it
  // hung, and his note on the floor
  noRadiator: {
    spots: ['radiator'],
    layer: 'wall',
    swaps: true,
    draw(x) {
      lrect(x, 98, 40, 12, '#d9e2da'); lrect(x, 98, 40, 1, '#b9c4ba'); for (const dx of [3, 35]) { lrect(x + dx, 100, 2, 2, '#5c6474'); lrect(x + dx, 106, 2, 2, '#5c6474'); }
      for (const dx of [2, 37]) { lrect(x + dx, 108, 2, 5, '#9aa3ad'); lrect(x + dx - 1, 107, 4, 2, INK); }
      lrect(x + 14, 118, 9, 5, INK); lrect(x + 15, 118, 7, 4, '#f4f4ef'); lrect(x + 16, 119, 5, 1, '#8a8f99'); lrect(x + 16, 121, 3, 1, '#8a8f99');
    },
  },
  // three years of waste paper, shovelled aside as far as the wall
  wasteBags: { spots: ['bags'], layer: 'wall', cover: true, draw(x, y, t) { asScript('rubbish', { y: 121, w: 74, high: 34 }, x, t); for (const [dx, dy] of [[-8, 126], [12, 125], [33, 127], [58, 126]]) { lrect(x + dx, dy, 7, 3, '#c9cfd6'); lrect(x + dx, dy, 6, 2, '#f4f4ef'); } } },
  // sixty minutes of hold music: 'Der Abdruck deiner Zähne in der Tischkante
  // wird bleiben. Als Mahnmal.'
  // (dents in the wood of the edge, between Chantal's glitter, which stays:
  // under the invoices by the monitor and clear of the foam crumbs; under
  // the fort of mats)
  biteMark: {
    spots: ['edge'],
    layer: 'item',
    depth: 0.6,
    yields: ['matFort'],
    draw(x, y) {
      // the desk's two rows of wood under its top line (furniture.js desk)
      const L = x + 20, T = y - 14;
      for (const [dx, dy] of [[0, 0], [5, 0], [1, 1], [4, 1]]) lrect(L + dx, T + dy, 1, 1, '#5a4636');
      for (const [dx, dy] of [[1, 0], [4, 0], [2, 1], [3, 1]]) lrect(L + dx, T + dy, 1, 1, '#3a2e24');
      for (const [dx, dy] of [[2, 0], [3, 0]]) lrect(L + dx, T + dy, 1, 1, '#1e1812');
    },
  },
  // fifty stinking rubber mats, an igloo round the monitor (and not there
  // while the monitor has been taken away)
  matFort: { spots: ['fort', 'keyboard', 'monitor', 'screen'], layer: 'item', depth: 0.6, yields: ['noMonitor'], draw(x, y, t) { matFort(x + 18, y - 15, t); } },
  // the desk for two thousand euros, at knee height since the hammer
  kneeDesk: {
    spots: ['desk'],
    layer: 'item',
    depth: 0.5,
    replaces: 'sitStandDesk',
    draw(x, y, t) {
      const T = sitStandDesk(x, y, -6); deskPhone(x, y + 6); deskScreen(x, T);
      lrect(x + 4, T + 3, 8, 5, '#14161b'); if (Math.sin(t * 9) > 0.93) lrect(x + 6, T + 8, 1, 2, '#ffd75a');
      for (const [dx, dy] of [[0, 1], [12, 2], [47, 0]]) lrect(x + dx, y + dy, 2, 1, '#5c6474');
    },
  },
  // ---------- the kitchen ----------
  // the carton with the Christmas things, half unpacked, in July: before
  // the last of the counter's cupboards, where nobody has to get past it
  xmasBox: {
    spots: ['carton'],
    layer: 'wall',
    draw(x, y, t) {
      const Y = 122;
      lrect(x + 2, Y - 16, 5, 5, '#2f6b3a'); lrect(x + 3, Y - 16, 3, 1, '#3f8a4a'); lrect(x + 9, Y - 16, 5, 4, '#d94141'); lrect(x + 10, Y - 16, 2, 1, '#f2c230');
      box(x, Y - 13, 16, 13, '#c08a52'); lrect(x + 1, Y - 12, 14, 1, '#8a5f36'); lrect(x + 7, Y - 11, 2, 10, '#d8b483');
      for (let i = 0; i < 9; i++) lrect(x + 5 + i, Y - 13 + Math.round(Math.min(i, 9) * 1.1), 1, 1, '#2f6b3a');
      for (const [dx, dy, c] of [[6, -10, 0], [9, -6, 1], [12, -3, 2]]) lrect(x + dx, Y + dy, 2, 2, Math.floor(t * 2 + c) % 3 ? ['#ff5a4a', '#f2c230', '#5aa9ff'][c] : '#5c6474');
    },
  },
  // twenty minutes on an office chair: 'Die Kette hängt schief'
  xmasLights: {
    spots: ['lights'],
    layer: 'wall',
    draw(x, y, t) {
      for (let i = 0; i <= 62; i++) { const yy = 53 + Math.round(i * 0.2 + Math.sin(i / 62 * Math.PI) * 3 + Math.sin(i / 7) * 0.8); lrect(x + i, yy, 1, 1, '#2f6b3a'); if (i % 7 === 3) lrect(x + i, yy + 1, 2, 2, Math.floor(t * 1.6 + i) % 4 ? ['#ff5a4a', '#f2c230', '#5dff8a', '#5aa9ff'][(i / 7 | 0) % 4] : '#5c6474'); }
      for (const [dx, dy] of [[-1, 52], [61, 65]]) lrect(x + dx, dy, 3, 2, '#23262d');
    },
  },
  // 'Pilotprojekt KLARER KOPF', laminated, with three comments under it
  clearHead: {
    spots: ['pilot'],
    layer: 'wall',
    draw(x, y, t) {
      asScript('pic', { p: 'certificate', y: 70 }, x, t);
      lrect(x, 61, 11, 1, 'rgba(255,255,255,0.8)'); lrect(x + 1, 71, 6, 1, '#3b5bdb'); lrect(x + 4, 72, 6, 1, '#c0392b');
    },
  },
  // the pot with its last centimetre, right of the machine where the scene
  // had it: 'Der Rest-Zentimeter Kaffee steht dort noch drei Tage als Mahnmal'
  // (left of Frau Elster's ration note, which stays for good; a sign or a
  // panel there gives way to it for the three days. The paper over the
  // display reaches as far: on its afternoon the pot is not drawn)
  lastCup: {
    spots: ['worktopRight', 'right'],
    layer: 'wall',
    yields: ['descaleSign', 'kalkSign'],
    draw(x, y, t) { asScript('pic', { p: 'kettle', y: 101 }, x + 10, t); },
  },
  // Chantal's oily beans: the grinder glued after four cups, the brown run
  // down from the outlet and the puddle under the machine where the scene
  // left it; nobody gets a coffee. Wet, so under whatever else is there. Her
  // bag goes with the scene: on the machine's top it would stand in the soot
  // Kevin's trace leaves on the wall above (render/traces/cof_kevin_hack_1)
  bioJam: {
    spots: ['wet'],
    layer: 'floor',
    cover: true,
    unplugs: true,
    draw(x, y, t) {
      asScript('puddle', { y: 131, w: 24, col: '74,50,24', grows: 0.01 }, x - 12, t);
      // the run: out of the outlet, over the worktop's edge and down the
      // door into the puddle
      lrect(x - 3, 103, 2, 2, '#4a321a'); lrect(x - 3, 105, 1, 2, '#4a321a');
      for (const [dx, dy, h] of [[-4, 107, 6], [-4, 113, 5], [-5, 118, 6], [-5, 124, 5]]) lrect(x + dx, dy, 1, h, 'rgba(74,50,24,0.75)');
    },
  },
  // 'Du klebst einen Zettel über das Display': the scene's sign, until the
  // evening, and whoever comes for a coffee sighs and goes again
  // (right of the taped tank's edge and under Kevin's box; the grinder's
  // sign and loose panel give way to it for the afternoon)
  descaleSign: {
    spots: ['display', 'right'],
    layer: 'wall',
    unplugs: true,
    draw(x, y, t) { asScript('sign', { y: 97, text: ['DEFEKT', 'BROKEN'] }, x + 5, t); },
  },
  // the webcam without a cable over the coffee fund, its red sticker for a
  // lamp: 'Abschreckung durch Theater'
  dummyCam: {
    spots: ['camera'],
    layer: 'wall',
    draw(x, y, t) { asScript('pic', { p: 'camera', y: 73 }, x, t); },
  },
  // after the descaling: 'ACHTUNG: STARK. Dosierung beachten.' - 'Aber es
  // hängt da.' On the wall right of the machine under the cupboard, where
  // the scene hangs it; the paper of the machine out of order takes its
  // place while that stands, and the grinder's sign gives way to it
  strongSign: {
    spots: ['wallSign'],
    layer: 'wall',
    yields: ['serviceSign', 'defektSign'],
    draw(x, y, t) { asScript('sign', { y: 90, text: ['STARK', 'STRONG'] }, x + 33, t); },
  },
  // the queue for the premium roast ended: 'Du schaltest die Maschine in den
  // Servicemodus und hängst einen Zettel dran.' The display dark, the paper
  // beside it, till the next scene in the kitchen has it running again
  serviceSign: {
    spots: ['wallSign'],
    layer: 'wall',
    unplugs: true,
    yields: ['defektSign', 'loosePanel'],
    draw(x, y, t) { asScript('sign', { y: 90, text: ['AUSSER BETRIEB', 'OUT OF ORDER'] }, x + 43, t); },
  },
  // 'Du klebst den Becher-Sensor ab': a silver strip over the left of the
  // outlet, where the sensor sits; under the taped tank's mummy and off with
  // the front panel it is not seen
  sensorTape: {
    spots: ['sensor'],
    layer: 'wall',
    yields: ['tapedTank', 'machineApart'],
    draw(x) {
      const L = x - 7;
      lrect(L, 99, 4, 2, '#9aa3ad'); lrect(L, 99, 4, 1, '#d6dce2'); lrect(L + 3, 100, 1, 1, '#6d7680');
    },
  },
  // 'IT-Notfallkasse - bedient euch, zahlt zurück, keine Fragen': a second
  // tin on the worktop right of the Raspberry Pi (left of the machine the
  // mugs, the piggy bank and its tally leave no room), a slot in its lid;
  // Frau Elster's ration note hangs on the wall just above it
  emergencyTin: {
    spots: ['tin'],
    layer: 'wall',
    draw(x) {
      const L = x + 31;
      lrect(L, 100, 6, 5, INK); lrect(L + 1, 101, 4, 3, '#b8c0c8'); lrect(L + 1, 102, 4, 1, '#f4f4ef'); lrect(L + 2, 102, 1, 1, '#d93030');
      lrect(L + 2, 100, 2, 1, '#6d7680');
    },
  },
  // the burst pipe behind the sink, wound in half a roll of tape: 'Es tropft
  // nur noch leicht. Das Provisorium wird hier die nächsten 10 Jahre
  // bleiben.' A drop now and then into the sink (under the filter notice)
  tapedPipe: {
    spots: ['pipe'],
    layer: 'wall',
    draw(x, y, t) {
      // the pipe out of the tap and into the wall, where the jet came out
      lrect(x + 4, 94, 10, 1, '#7d868f'); lrect(x + 4, 95, 10, 1, '#aeb8c0'); lrect(x + 14, 94, 2, 3, '#5a626b');
      // the wrap, its loose end, and a drop now and then into the sink
      lrect(x + 7, 94, 5, 4, '#6d7680'); lrect(x + 7, 95, 5, 1, '#c9d0d6'); lrect(x + 9, 94, 1, 4, '#9aa3ad'); lrect(x + 11, 98, 1, 1, '#c9d0d6');
      const k = (t * 0.45) % 1;
      if (k < 0.8) lrect(x + 9, 98 + Math.floor(k * 8), 1, 1, '#9fd3ef');
    },
  },
  // Frau Elster's list on the fridge door, 'Säumige Lebensmittel und ihre
  // Halter', Müller's name on it; struck through once he has made his peace
  // (cof_elster_razzia_2b, answer 0). On the door, under the ice and the
  // mould that call_fridge_1 and cof_mold_1 spread over the whole of it,
  // and over the yellow note that always hangs there
  razziaList: {
    spots: ['door'],
    layer: 'wall',
    cover: true,
    draw(x, y, t) {
      asScript('pic', { p: 'certificate', y: 102 }, x - 23, t);
      if (given('cof_elster_razzia_2b') === 0) lrect(x - 21, 98, 7, 1, INK);
    },
  },
  // FIT IM BETRIEB: the basket on the kitchen's standing table, bow and card,
  // the pineapple in the middle until Müller takes it to his desk; the
  // bananas turn the next morning, and once Frau Elster's list hangs on it
  // (sq_obstkorb_2), it hangs there. It fills the standing table, so Gabi
  // brings no cake while it stands, and gives way to a cake or a tray that
  // is already there; on a table kicked in nothing stands
  fruitBasket: {
    spots: ['tray'],
    layer: 'item',
    depth: 0.7,
    fillsTable: true,
    yields: ['cakeTrayEmpty', 'zucchiniCake', 'mettigel'],
    draw(x, y, t, m) {
      const top = hooks.tableSurface?.();
      if (top == null) return;
      const L = 140, B = top - 1;
      const ripe = (m?.age ?? 0) >= 2 ? '#8a6a2a' : (m?.age ?? 0) === 1 ? '#d9b84a' : '#f2d84a';
      // the fruit, the pineapple standing up out of the middle
      lrect(L + 2, B - 6, 3, 2, INK); lrect(L + 2, B - 6, 2, 1, '#d93030');
      lrect(L + 9, B - 6, 3, 2, INK); lrect(L + 10, B - 6, 2, 1, '#6a8a3a');
      lrect(L + 3, B - 5, 9, 1, ripe); if ((m?.age ?? 0) >= 1) { lrect(L + 4, B - 5, 1, 1, '#5a4030'); lrect(L + 8, B - 5, 1, 1, '#5a4030'); }
      if (given('sq_obstkorb_1') !== 1) {
        lrect(L + 6, B - 10, 3, 5, INK); lrect(L + 6, B - 9, 3, 3, '#d9a94a'); lrect(L + 7, B - 8, 1, 1, '#8a6a2a');
        lrect(L + 6, B - 12, 1, 2, '#3f9a63'); lrect(L + 8, B - 12, 1, 2, '#3f9a63'); lrect(L + 7, B - 13, 1, 3, '#2f7a4a');
      }
      // the basket, its bow and its card
      lrect(L, B - 4, 15, 1, INK); lrect(L + 1, B - 3, 13, 3, '#b0844a'); lrect(L, B - 3, 1, 3, INK); lrect(L + 14, B - 3, 1, 3, INK); lrect(L + 1, B, 13, 1, INK);
      for (let i = 2; i < 14; i += 3) lrect(L + i, B - 3, 1, 3, '#8a6236');
      lrect(L + 1, B - 4, 2, 1, '#d93030'); lrect(L, B - 5, 1, 1, '#d93030'); lrect(L + 2, B - 5, 1, 1, '#d93030');
      // Frau Elster's list, its pen on a string
      if (m?.followed) { lrect(L + 9, B - 3, 5, 4, INK); lrect(L + 10, B - 2, 3, 2, '#f4f4ef'); lrect(L + 10, B - 2, 3, 1, '#9aa3ad'); lrect(L + 14, B - 2, 1, 3, '#3b82c4'); }
    },
  },
  // the hundreds of black pages the printer threw out: the heap where the
  // scene let them come down, and the rest slid across the floor round the
  // printer; flat on the floor, so under whatever else stands or lies there
  // (the torn posters' rags, the toner trail), as the ankle-deep paper of the
  // other printer scene is. Nobody picks them up before the evening
  rageSheets: {
    spots: ['rage'],
    layer: 'floor',
    cover: true,
    draw(x, y, t) {
      for (let i = 0; i < 18; i++) {
        const L = PRINTER.x + 2 + (i * 23 + i * i * 7) % 72, T = 125 + (i * 11 + i * i * 3) % 15, w = 6 + i % 3;
        lrect(L, T, w, 3, '#5c6474'); lrect(L + 1, T, w - 2, 2, i % 5 ? '#23262d' : '#3a3f48');
      }
      asScript('sheets', { y: 100, black: true, stopped: true, floorY: 132 }, PRINTER.x + 28, t);
    },
  },
  // 'Buch als Monitorständer nutzen': the paperback under the screen, where
  // the stand was: narrow, for the mugs and the crumbs before the keyboard
  // and the telephone right of it
  monitorBook: {
    spots: ['monitor'],
    layer: 'item',
    depth: 0.6,
    yields: ['matFort', 'sweetShop', 'egonJunk'],
    draw(x, y, t) { asScript('pic', { p: 'bookFlat', y: y - 15 }, x + 20, t); },
  },
  // the pineapple Müller saved from the basket, 'als Trophäe und
  // Raumschmuck', on top of the filing cabinet: nobody has a knife, nor a plan
  trophyPineapple: {
    spots: ['cabinet'],
    layer: 'wall',
    draw(x) {
      const L = x + 55;
      lrect(L, 86, 6, 7, INK); lrect(L + 1, 87, 4, 5, '#e0a52f');
      for (const [dx, dy] of [[2, 88], [4, 88], [1, 90], [3, 90]]) lrect(L + dx, dy, 1, 1, '#8a5a2c');
      lrect(L + 1, 83, 1, 3, '#3f9a63'); lrect(L + 4, 83, 1, 3, '#3f9a63'); lrect(L + 2, 82, 2, 4, '#2f7a4a');
    },
  },
  // the yellow toy Lambo, before the keyboard: 'Jetzt hast du ein Auto auf
  // dem Schreibtisch. Vroom vroom.' (right of the sippy cup, which stays)
  toyLambo: {
    spots: ['keyboard'],
    layer: 'item',
    depth: 0.6,
    yields: ['matFort', 'sweetShop', 'egonJunk'],
    draw(x, y, t) { asScript('pic', { p: 'lambo', y: y - 15 }, x + 9, t); },
  },
  // Egon's mechanical solution: the machine's front panel off and leaning
  // against the cupboard left of it beside the dishwasher, its innards open,
  // the brewing unit and the screws on the floor before it (the worktop is full on both
  // sides, the floor before the machine is the spill's and the power strip's,
  // and right of it stands the table); the display dark, so nobody gets a
  // coffee. The taped tank and the dented slot are off with the panel
  // (art/things.js `yields`)
  machineApart: {
    spots: ['machine'],
    layer: 'wall',
    unplugs: true,
    draw(x) {
      const L = x - 10;
      lrect(L, 97, 19, 6, '#1a1d22'); lrect(L + 2, 98, 1, 5, '#b87333'); lrect(L + 3, 98, 7, 1, '#b87333'); lrect(L + 12, 99, 4, 4, '#5c6474'); lrect(L + 13, 100, 2, 2, '#e9e4d6');
      lrect(L + 17, 98, 2, 5, '#3a4048'); lrect(L + 6, 101, 4, 2, '#d9d4c4');
      // the brewing unit and the screws
      // (above where milk spilt by the fridge would run)
      lrect(L - 24, 118, 6, 6, INK); lrect(L - 23, 119, 4, 4, '#7d848f'); lrect(L - 22, 120, 2, 1, '#c9cfd6');
      for (const dx of [-17, -16, -14]) lrect(L + dx, 123, 1, 1, '#c9cfd6');
      // the front panel against the cupboard below
      for (let r = 0; r < 15; r++) { const s = Math.floor(r / 5); lrect(L - 15 - s, 107 + r, 1, 1, INK); lrect(L - 14 - s, 107 + r, 7, 1, r < 2 ? '#3a4048' : '#23272e'); lrect(L - 7 - s, 107 + r, 1, 1, INK); }
      lrect(L - 13, 109, 5, 2, '#0b0f12');
    },
  },
  // the machine dead of its scale and Müller's paper on the tiles beside it,
  // where the scene hangs it: 'DEFEKT - Techniker informiert'
  // (cof_entkalken_2b). Nobody is
  kalkSign: {
    spots: ['right'],
    layer: 'wall',
    unplugs: true,
    draw(x, y, t) { asScript('sign', { y: 90, text: ['DEFEKT', 'BROKEN'], col: '#b3261e' }, x + 26, t); },
  },
  // Frau Elster's Mettigel, left to the heat (lunch_mettigel): on the table
  // where the scene has it until the evening, and the flies have found it
  mettigel: {
    spots: ['tray'],
    layer: 'item',
    depth: 0.7,
    fillsTable: true,
    draw(x, y, t) {
      const top = hooks.tableSurface?.();
      if (top == null) return;
      asScript('pic', { p: 'igel', y: top }, x - 25, t);
      for (let i = 0; i < 3; i++) lrect(x - 18 + Math.round(Math.sin(t * (1.7 + i * 0.6) + i * 2) * 7), top - 8 + Math.round(Math.cos(t * (2.3 + i * 0.4) + i) * 2), 1, 1, '#1a1d22');
    },
  },
  // the consultant's first result, the meeting walked past (sq_berater_3):
  // 'Transformationsprojekt: erste Ergebnisse folgen.' Three circles and the
  // lines to come, on the tiles beside the microwave, where the chrome machine
  // stands while it is there
  transformNotice: {
    spots: ['beside'],
    layer: 'wall',
    yields: ['chromeMachine'],
    draw(x) {
      const L = x - 4;
      lrect(L, 83, 13, 16, INK); lrect(L + 1, 84, 11, 14, '#f4f4ef'); lrect(L + 1, 84, 11, 2, '#2f5fa8');
      for (const [cx, cy, c] of [[L + 3, 88, '#2f5fa8'], [L + 6, 88, '#c0392b'], [L + 4, 90, '#2f7a45']]) { lrect(cx, cy, 3, 1, c); lrect(cx, cy + 2, 3, 1, c); lrect(cx - 1, cy + 1, 1, 1, c); lrect(cx + 3, cy + 1, 1, 1, c); }
      lrect(L + 2, 94, 9, 1, '#9aa3ad'); lrect(L + 2, 96, 7, 1, '#9aa3ad');
      lrect(L + 5, 82, 3, 2, 'rgba(230,232,220,0.85)');
    },
  },
  // Bernd's throne of copy paper stormed (cof_sugar_2b): the reams where it
  // came down, and the sugar the colleagues missed all over the kitchen;
  // flat on the floor, so whoever comes by walks over it
  throneDown: {
    spots: ['heap'],
    layer: 'floor',
    draw(x) {
      const ream = (rx, ry) => { lrect(rx, ry, 17, 5, INK); lrect(rx + 1, ry + 1, 15, 3, '#f1eee4'); lrect(rx + 1, ry + 3, 15, 1, '#cfc9b8'); lrect(rx + 5, ry + 2, 6, 1, '#5aa9ff'); };
      ream(x - 13, 131); ream(x + 4, 133); ream(x - 5, 127); ream(x + 18, 138); ream(x - 22, 139);
      for (const [i, [dx, dy]] of [[-41, 144], [-40, 141], [-30, 137], [-20, 144], [-8, 144], [-2, 126], [12, 130], [20, 144], [28, 129], [34, 136], [-34, 136], [38, 142]].entries()) lrect(x + dx, dy, 2, 1, ['#f4f4ef', '#a8743a', '#f49ac8', '#f4f4ef'][i % 4]);
      for (const [dx, dy] of [[-28, 141], [10, 128], [-36, 139]]) lrect(x + dx, dy, 4, 1, '#fbfbf6');
    },
  },
  // ---------- the server room ----------
  // three racks fewer: their outline on the floor, the cables that went into
  // them, and a number on the wall for each
  racksSeized: {
    spots: ['racks'],
    layer: 'wall',
    cover: true,
    swaps: true,
    gone: ['rack1', 'rack2', 'rack3'],
    draw(x, y, t) {
      lrect(x, 66, 86, 44, '#9aa3b0'); lrect(x, 106, 86, 1, '#838b97'); lrect(x, 110, 86, 2, '#838b97');
      for (let yy = 0; yy < 9; yy++) { const k = 1 - Math.max(0, 1 - yy / 7) * 0.22; lrect(x, 112 + yy, 86, 1, `rgb(${[185, 192, 199].map(v => Math.round(v * k)).join()})`); }
      for (let n = 0; n < 3; n++) {
        const L = x + n * 30;
        lrect(L, 113, 26, 1, '#7d848f'); lrect(L, 120, 26, 1, '#7d848f'); lrect(L, 113, 1, 8, '#7d848f'); lrect(L + 25, 113, 1, 8, '#7d848f'); lrect(L + 1, 114, 24, 6, 'rgba(244,246,248,0.35)');
        for (const [dx, h, c] of [[5, 30, '#3f7fd0'], [9, 38, '#f2c230'], [12, 26, '#3f7fd0'], [17, 34, '#8a8f98'], [20, 41, '#d94141']]) { for (let k = 0; k < h; k++) lrect(L + dx + Math.round(Math.sin(k / 9 + n + dx) * 1.4 + Math.sin(t * 0.8 + dx) * k / h * 0.6), 66 + k, 1, 1, c); lrect(L + dx - 1 + Math.round(Math.sin(h / 9 + n + dx) * 1.4), 66 + h, 3, 2, '#e9ecef'); }
        box(L + 9, 98, 8, 8, '#f6e27a'); text3(lx, String(n + 1), L + 11, 100, INK);
      }
    },
  },
  // pushed in here out of the corridor: 'Vier Wochen später stehst du immer
  // noch zwischen Kartons, wenn du an Rack 4 musst'
  cartonRow: {
    spots: ['cartons'],
    layer: 'item',
    stands: true,
    depth: 27,
    draw(x, y, t) { for (const dx of [-98, -74, 36, 60, 84, 108]) asScript('boxes', { y: 159 - dx / 2 % 2, n: 1 }, x + dx, t); },
  },
  // and more of them behind, before the cooling, where the treadmills come
  cartonsBehind: {
    spots: ['treadmills'],
    layer: 'item',
    stands: true,
    depth: 17,
    draw(x, y, t) { for (const dx of [-51, -27]) asScript('boxes', { y: 141, n: 1 }, x + dx, t); },
  },
  // Kevin's idea of a temperature display: every colour there is, or blue
  // and 0.1 degrees less
  rackParty: { spots: ['lights'], layer: 'wall', cover: true, swaps: true, draw(x, y, t) { rackStrips(x, t, ['#ff5a4a', '#f2a23a', '#f2e24a', '#5dff8a', '#5aa9ff', '#c07aff']); } },
  rackBlue: { spots: ['lights'], layer: 'wall', cover: true, swaps: true, draw(x, y, t) { rackStrips(x, t, null); } },
  // ---------- the board's floor ----------
  // four thousand euros and the rollers: it stands before his desk
  massageChair: { spots: ['massage'], layer: 'item', stands: true, depth: -9, draw(x, y, t) { asScript('massage', { y: 140 }, x, t); } },
  // 'Panzertape hält alles! Auch 500 Liter Wasserdruck (fürs Erste)'
  tankTaped: {
    spots: ['tank'],
    layer: 'wall',
    swaps: true,
    draw(x, y, t) {
      const L = x - 19;
      for (let i = 0; i < 36; i++) { lrect(L + 1 + i, 86 + Math.round(i * 0.36), 1, 4, '#a9b0b8'); lrect(L + 1 + i, 86 + Math.round(i * 0.36), 1, 1, '#d6dadd'); }
      for (let i = 0; i < 18; i++) lrect(L + 11 + i, 99 - i + (i > 14 ? 1 : 0), 4, 1, '#8f98a2');
      const k = (t * 0.6) % 1; lrect(L + 30, 100 + Math.round(k * k * 21), 1, 2, '#8fc7ee');
      asScript('puddle', { y: 124, w: 30, grows: 0.01 }, L + 22, t);
    },
  },
  // his own pullover in the puddle: 'Es reicht nicht. Der Teppich ist ruiniert'
  soakedRug: {
    spots: ['rug'],
    layer: 'floor',
    draw(x, y, t) {
      asScript('puddle', { y: 138, w: 104, grows: 0.01 }, x - 34, t);
      const L = x - 24;
      lrect(L, 137, 20, 4, INK); lrect(L + 1, 136, 17, 4, '#4d5a52'); lrect(L + 4, 135, 8, 2, '#5f6e64'); lrect(L - 4, 139, 6, 2, '#3d4842'); lrect(L + 18, 139, 7, 2, '#3d4842');
    },
  },
  // ---------- the entrance ----------
  // long-life milk the fridge ordered by itself, on pallets in the middle of
  // the reception
  // the invoices Müller shoved onto Kevin's desk, in front of his monitor
  // where the scene put them, Dr. Wichtig's post-it still on top:
  // 'Er wird es nicht merken, bis es zu spät ist' (cof_ceo_trap_2a)
  kevinPile: {
    spots: ['kevinDesk'],
    layer: 'item',
    depth: 0.6,
    draw(x, y, t) { asScript('pic', { p: 'pile', y: y - 15 }, x + 13, t); lrect(x + 16, y - 21, 4, 3, '#f5e663'); lrect(x + 17, y - 20, 2, 1, '#3b5bdb'); },
  },
  // a new carton where Rüdiger's stood, two hours after Müller carried that
  // one off: fresh cardboard, the lid taped, a white label with two lines in
  // red and no name under them (sq_moving_box)
  newBox: {
    spots: ['removal'],
    layer: 'item',
    stands: true,
    depth: 5,
    draw(x) {
      const y = 123;
      lrect(x, y - 13, 14, 13, INK); lrect(x + 1, y - 12, 12, 11, '#c99a5e'); lrect(x + 1, y - 12, 12, 2, '#ddb37a'); lrect(x + 6, y - 12, 2, 11, '#a87a46');
      lrect(x + 5, y - 13, 4, 2, '#e3dcc0');
      lrect(x + 2, y - 8, 9, 5, '#fbfbf6'); lrect(x + 3, y - 7, 7, 1, '#c0392b'); lrect(x + 3, y - 5, 5, 1, '#c0392b');
    },
  },
  // the board's machine on its pallet in front of the lift, where its scene
  // put it: fourteen buttons, the touch display (cof_ceo_maschine_2b). What
  // already stands there keeps its place, and the machine goes with its scene
  boardMachine: {
    spots: ['pallet'],
    layer: 'item',
    stands: true,
    depth: 24,
    yields: ['newBox', 'magentaCartridge', 'wallCableTape'],
    draw(x, y, t) { asScript('bigmachine', { y: 138 }, x, t); },
  },
  // ---------- the IT floor's corridor ----------
  // where the technician's cable was cut out of the floor, across the way:
  // a ragged slit in the carpet, frayed at the edges (sq_loose_cable_2a)
  carpetTear: {
    spots: ['tear'],
    layer: 'floor',
    draw() {
      const x = 412, y = 146;
      for (let i = 0; i < 46; i++) {
        const dy = y + Math.round(Math.sin(i / 5) * 2);
        lrect(x + i, dy, 1, 1, '#2e322c');
        if (i % 3 === 0) lrect(x + i, dy - 1, 1, 1, '#c4cbbf');
        if (i % 4 === 1) lrect(x + i, dy + 1, 1, 1, '#c4cbbf');
      }
    },
  },
  // the boss's new camera at the IT office's door, beside its name plate,
  // looking at whoever comes and goes (sq_loose_cable_2b)
  corridorCam: { spots: ['camera'], layer: 'wall', draw(x, y, t) { asScript('pic', { p: 'camera', y: DOOR_CAMERA.y }, DOOR_CAMERA.x, t); } },
  // the bits of grey plastic that came off the printer when Müller kicked it,
  // where they fell, in front of it (sq_service_cloud_2b)
  printerKicked: { spots: ['printerFloor'], layer: 'floor', draw(x, y, t) { asScript('shards', PRINTER_BITS, PRINTER_BITS.x, t); } },
  // Müller as a clown, a thousand times over, all over the corridor's floor,
  // in front of the copier, the printer and the water cooler (rep_kevin_nemesis_2b)
  clownPrints: { spots: ['floorPrints'], layer: 'floor', draw(x, y, t) { for (const [p, px, py] of CLOWN_PRINTS) asScript('pic', { p, y: py }, px, t); } },
  // the sign Müller wrote, at the IT office's door, under the whiteboard
  // (rep_chantal_bad_2b)
  noChocolate: { spots: ['doorSign'], layer: 'wall', draw(x, y, t) { asScript('sign', NO_CHOCOLATE, NO_CHOCOLATE.x, t); } },
  // Egon's cable under red tape in front of the IT office's door
  // (rep_egon_filler_bad_2)
  doorTape: { spots: ['doorFloor'], layer: 'floor', draw(x, y, t) { asScript('redtaped', DOOR_TAPE, DOOR_TAPE.x, t); } },
  // the extension cable from the corridor's socket across the floor and
  // through the door to Müller's desk (rep_egon_simple_bad_2b)
  flyingLead: { spots: ['lead'], layer: 'floor', draw(x, y, t) { asScript('lead', LEAD, LEAD.x, t); } },
  // Müller's bin tipped out in the corridor, outside the IT office's door: a
  // banana skin, paper, snippets (rep_egon_simple_bad_2a)
  // (the snippets as they lie: EFFECTS.snippets keeps a few in the air)
  tippedBin: {
    spots: ['tipped'],
    layer: 'floor',
    draw(x, y, t) {
      const c = ['#f4f4ef', '#e1e8ee', '#f2e27a', '#ffffff'], { x: at, y: sy, w, n } = TIPPED.snippets;
      for (let i = 0; i < n; i++) lrect(at + i * 37 % w, sy - (i * 5 % 7), 2 + i % 2, 1, c[i % 4]);
      for (const [p, px, py] of TIPPED.pics) asScript('pic', { p, y: py }, px, t);
    },
  },
  // the stairwell's fire door the fire brigade kicked in: it hangs open till
  // the evening (sq_alarm_fail_2)
  kickedDoor: { spots: ['stairDoor'], layer: 'wall', swaps: true, draw(x, y, t) { asScript('kickeddoor', STAIR_DOOR, STAIR_DOOR.x, t); } },
  // ---------- the IT office ----------
  // 'Schild aufstellen: IT, nicht Café!', on the wall where the queue stood
  // (cof_sticky_2a)
  notCafe: { spots: ['queueSign'], layer: 'wall', draw(x, y, t) { asScript('sign', NOT_CAFE, NOT_CAFE.x, t); } },
  // 'Dein Schreibtisch ist jetzt ein Süßwarenladen' (cof_sticky_2a): it
  // covers the desk for the afternoon, as the fort of mats does
  sweetShop: { spots: ['keyboard', 'desk', 'monitor'], layer: 'item', depth: 0.6, yields: ['egonJunk', 'matFort'], draw(x, y, t) { asScript('sweets', { y }, x, t); } },
  // Kevin's four pages over his desk, 'wo es hängen bleibt' (srv_nach_rollback)
  rollbackPages: { spots: ['pages'], layer: 'wall', draw(x, y, t) { asScript('pinned', PAGES, PAGES.x, t); } },
  // the paper mountain set alight and put out together: charred and wet at
  // the wall, the soot above it (rep_egon_nemesis_2b)
  charredHeap: { spots: ['bags'], layer: 'wall', cover: true, draw(x, y, t) { asScript('charred', CHARRED, CHARRED.x, t); } },
  // Egon's box tipped out over the desk: batteries, a cable, banana skins and
  // paper (rep_egon_nemesis_2c), as its scene tipped it
  egonJunk: {
    spots: ['keyboard', 'desk', 'monitor'],
    layer: 'item',
    depth: 0.6,
    yields: ['matFort'],
    draw(x, y, t) { asScript('junk', { y }, x, t); },
  },
  // the network cable the boss tore out of the wall, cut through by Müller:
  // 'Totalschaden' (rep_ceo_nemesis_2a)
  cutCable: { spots: ['socket'], layer: 'floor', draw(x, y, t) { asScript('cutcable', CUT_CABLE, CUT_CABLE.x, t); } },
  // 'Dein Monitor wurde abgeholt': its cables out of the wall behind the desk
  // (rep_markus_nemesis_2a); the monitor itself is drawn live (render/live.js)
  noMonitor: { spots: ['screen'], layer: 'wall', swaps: true, gone: ['monitor'], draw(x, y, t) { asScript('nomonitor', { y }, x, t); } },
  // Müller's chair stolen: the wooden one from the nineties in its place,
  // or the marketing's leather chair he took (sq_furniture_1)
  woodChair: { spots: ['chairBack'], layer: 'item', depth: -0.5, swaps: true, gone: ['muellerChair'], draw(x, y, t) { asScript('woodchair', { y }, x, t); } },
  poshChair: { spots: ['chairBack'], layer: 'item', depth: -0.5, swaps: true, gone: ['muellerChair'], draw(x, y, t) { asScript('poshchair', { y }, x, t); } },
  // ---------- the basement ----------
  // the old extinguisher as the server room's doorstop: 'Jetzt bleibt sie
  // offen und es wird kühler' (srv_extinguisher_2a)
  doorStopper: { spots: ['doorStop'], layer: 'item', stands: true, yields: ['wedgeChair', 'doorPane'], draw(x, y, t) { asScript('pic', { p: 'firebottle', y: STOPPER.y }, STOPPER.x, t); } },
  // 'eine Waschbären-Kolonie vor der IT', with the crumbs of Egon's bread
  // (srv_raccoon_2b)
  raccoonColony: { spots: ['colony'], layer: 'item', stands: true, draw(x, y, t) { asScript('crumbs', COON_CRUMBS, COON_CRUMBS.x, t); for (const cx of COONS) asScript('raccoon', { y: COON_Y, walks: true }, cx, t); } },
  // the server room taped off, 'Niemand darf rein!', and what the raccoon
  // left in it, still there (srv_raccoon_2c)
  sealedRoom: { spots: ['seal'], layer: 'item', stands: true, yields: ['doorKicked', 'doorPane', 'bigFan', 'canteenExtinguisher', 'wedgeChair'], draw(x, y, t) { asScript('tape', SEAL, SEAL.x, t); } },
  sealedMess: { spots: ['sealMess'], layer: 'floor', yields: ['pigeonsIn'], draw(x, y, t) { asScript('puddle', SEAL_MESS, SEAL_MESS.x, t); } },
  // the lock struck with the hammer, its handle hanging askew, till the
  // security firm's man has looked at it (srv_door_stuck_1)
  doorDent: { spots: ['lock'], layer: 'wall', yields: ['doorForced', 'wedgeChair'], draw(x, y, t) { asScript('dentlock', SERVER_LOCK, SERVER_LOCK.x, t); } },
  // 'Der Chef lässt die Tür aufbrechen': forced at the lock, Egon's planks
  // at the foot of the wall beside it (rep_egon_nemesis_2a)
  doorForced: { spots: ['forced'], layer: 'wall', yields: ['wedgeChair'], draw(x, y, t) { asScript('pried', SERVER_LOCK, SERVER_LOCK.x, t); asScript('beamdown', BEAM_DOWN, BEAM_DOWN.x, t); } },
  // the door's pane all over the floor: 'Du kletterst durch die Scherben'
  // (boss_skynet_lock)
  doorPane: { spots: ['pane'], layer: 'floor', yields: ['screws'], draw(x, y, t) { asScript('shards', DOOR_PANE, DOOR_PANE.x, t); } },
  // 'Du trittst die Tür ein und reißt das Fenster auf' (lunch_server_fire):
  // the splinters inside the door, and the cellar window standing open
  doorKicked: { spots: ['kicked'], layer: 'floor', draw(x, y, t) { asScript('kickedin', KICKED, KICKED.x, t); } },
  cellarOpen: { spots: ['cellarWindow'], layer: 'wall', yields: ['fort', 'returns', 'cartonsBehind'], draw(x, y, t) { asScript('windowopen', CELLAR_WINDOW, CELLAR_WINDOW.x, t); } },
  // the store's door forced by the fire brigade, its glass on the floor
  // (call_locked_in)
  archiveForced: { spots: ['archiveLock'], layer: 'wall', draw(x, y, t) { asScript('pried', ARCHIVE_LOCK, ARCHIVE_LOCK.x, t); } },
  archivePane: { spots: ['archivePane'], layer: 'floor', draw(x, y, t) { asScript('shards', ARCHIVE_PANE, ARCHIVE_PANE.x, t); } },
  // 'Er stellt es sich in die Werkstatt, als Trophäe' (call_egon_switch)
  switchTrophy: { spots: ['trophy'], layer: 'wall', draw() { switchTrophy(TROPHY.x, TROPHY.y); } },
  // Detlef's carton in the store: 'Abgeholt wird er nie, weggeworfen aber
  // auch nicht' (sq_bernd_schreibtisch)
  namedBox: { spots: ['namedBox'], layer: 'item', stands: true, draw() { namedBox(NAMED_BOX.x, NAMED_BOX.y, NAMED_BOX.text); } },
  // the prints across Egon's mopped corridor, and his sign that said so
  // (rep_egon_simple_bad_1)
  mudPrints: { spots: ['prints'], layer: 'floor', draw(x, y, t) { asScript('tracks', PRINTS, PRINTS.x, t); } },
  wetSign: { spots: ['wetSign'], layer: 'item', stands: true, draw(x, y, t) { asScript('pic', { p: 'wetsign', y: WET_SIGN.y }, WET_SIGN.x, t); } },
  // ---------- the IT floor's rack and the boss's office ----------
  // 'Du hast den Zentralserver der KI zertrümmert. Sachschaden: 10.000€':
  // what is left of it lies in front of the rack till the evening
  // (call_skynet)
  rackSmashed: { spots: ['wreck'], layer: 'floor', draw(x, y, t) { asScript('serverWreck', WRECK, WRECK.x, t); } },
  // 'Er hat Golf spielen gedruckt - wir haben 500 Golfbälle in sein Büro
  // geliefert': over the floor in front of the desk (sq_cable_hunt_2c)
  golfBalls: { spots: ['golfBalls'], layer: 'floor', draw(x, y, t) { asScript('golfballs', GOLF_BALLS, GOLF_BALLS.x, t); } },
  // 'Du stellst den Feuerlöscher auf seinen Schreibtisch': it stands there
  // till the evening (sq_fire_drill_2a)
  deskBottle: { spots: ['deskBottle'], layer: 'item', depth: -9, draw(x, y, t) { asScript('pic', { p: 'firebottle', y: DESK_BOTTLE.y }, DESK_BOTTLE.x, t); } },
  // ---------- the basement's rest ----------
  // 'Er zieht es triumphierend raus. Der Tisch kippt. Der Monitor fällt ihm
  // auf den Fuß.' The table leans on its short leg till the evening, the
  // monitor on the floor in its shards (srv_manual_2b)
  tableDown: {
    spots: ['tableDown'],
    layer: 'item',
    stands: true,
    yields: ['shards', 'slush', 'ties', 'acidCardboard', 'whisky', 'treadmills', 'pigeonsIn', 'cartonRow', 'cartonsBehind', 'sealedRoom', 'sealedMess', 'titanIn', 'tapedBattery', 'fortDown', 'shrineTape', 'ratCisco', 'frostTrail', 'ratTraps', 'artSign', 'portGrave', 'leakBucket', 'burntRig', 'poppedWrap', 'deliveryTowers', 'kevinRackPc', 'carBattery', 'riceSwitch', 'dripBucket', 'cloudShow'],
    depth: 9,
    draw(x, y, t) {
      const T = TABLE_DOWN;
      asScript('oldtable', { y: T.y, lean: T.lean }, T.x, t);
      asScript('pic', { p: 'monitor', y: T.monitor.y }, T.monitor.x, t);
      asScript('shards', T.shards, T.shards.x, t);
    }
  },
  // 'Du bindest die Kartons zu vier stabilen Türmen an der Wand, außerhalb
  // des Laufwegs, beschriftet': waiting to be fetched (boss_delivery_block)
  deliveryTowers: { spots: ['towers'], layer: 'item', stands: true, depth: -6, yields: ['pressStash', 'slush', 'fort', 'returns', 'acidLump', 'acidCardboard', 'nestPile', 'thermoTape', 'treadmills', 'ventTrap', 'doorKicked', 'cellarOpen', 'titanIn', 'fortDown', 'shrineTape', 'ratCisco', 'artSign', 'archiveForced', 'bubbleBowl', 'cocoon', 'cloudShow', 'cloudShut', 'portGrave', 'dripBucket', 'kevinRackPc', 'burntRig', 'leakSign', 'riceSwitch', 'fanLane', 'tapedBattery', 'greenDrip', 'tileOut', 'burstPipe', 'tapedValve', 'valveScorch'], draw(x, y, t) { asScript('boxes', TOWERS, TOWERS.x, t); } },
  // 'Sie verbringt den halben Nachmittag im Serverraum und ploppt': the
  // sheets lie flat where she sat (call_chantal_breakdown_2a)
  poppedWrap: {
    spots: ['popped'],
    layer: 'floor',
    yields: ['pigeonsIn', 'sealedRoom', 'sealedMess', 'ratTraps'],
    draw() {
      const { x, y } = POPPED;
      for (const [dx, dy, l] of [[0, 0, 13], [11, 3, 12], [21, -1, 13]]) {
        lrect(x + dx, y + dy, l, 5, 'rgba(40,60,80,0.45)'); lrect(x + dx + 1, y + dy + 1, l - 2, 3, '#e6f1f8');
        for (let i = 2; i < l - 2; i += 2) for (const r of [1, 3]) lrect(x + dx + i - (r === 3 ? 1 : 0), y + dy + r, 1, 1, (i + r) % 6 ? '#9fb6c6' : '#ffffff');
      }
    }
  },
  // the extinguishing gas gone off: the sign over the racks flashes till the
  // evening, in the machines' English (call_kevin_button_1 res_disaster)
  gasSign: {
    spots: ['gasSign'],
    layer: 'wall',
    yields: ['hatch', 'lasso'],
    draw(x, y, t) {
      const on = Math.floor(t * 2) % 2 === 0;
      asScript('sign', { text: GAS_SIGN.text, y: GAS_SIGN.y, paper: on ? '#ffe08a' : '#6a665a', col: on ? '#c0392b' : '#3a3530' }, GAS_SIGN.x, t);
    }
  },
  // 'Das Gerät bleibt dort. In vier Monaten wird jemand fragen, warum im
  // Lager zwei Rechner stehen': the loaner open on the crate
  // (call_update_mittag)
  loanerLaptop: {
    spots: ['loaner'],
    layer: 'item',
    depth: -20,
    draw(x, y, t) {
      asScript('pic', { p: 'laptop', y: LOANER.y }, LOANER.x, t);
      lrect(LOANER.x + 3, LOANER.y - 5, 7, 1, 'rgba(170,210,255,0.6)');
    }
  },
  // 'kaufst ein Billy-Regal von deinem eigenen Geld und baust es nachts auf.
  // Niemand stellt Fragen' (sq_shelf_2c)
  billyShelf: { spots: ['billy'], layer: 'item', stands: true, depth: 15, yields: ['shelfWarning'], draw(x, y, t) { asScript('billy', BILLY, BILLY.x, t); } },
  // ---------- the server room ----------
  // Kevin's fort kicked over: 'Du trittst die Kartons um' (srv_sleep_2a)
  fortDown: { spots: ['rackFloor'], layer: 'item', yields: ['slush', 'fort', 'returns', 'whisky', 'treadmills', 'pigeonsIn', 'cartonRow', 'cartonsBehind'], stands: true, draw(x, y, t) { for (const [bx, by] of FORT_DOWN) asScript('boxes', { y: by, n: 1, high: 1 }, bx, t); } },
  // the tape torn off the fibre: 'Das Kabel bricht sofort wieder' (srv_cable_2a)
  tornTape: { spots: ['torn'], layer: 'floor', yields: ['cartonRow', 'doorKicked'], draw(x, y, t) { asScript('tapeshreds', TORN, TORN.x, t); } },
  // the polisher's dent in rack 5: 'starrt schockiert auf die Beule'
  // (srv_loose_rack_2a)
  polisherDent: { spots: ['rackFace'], layer: 'wall', draw(x, y, t) { asScript('dent', BUMP, BUMP.x, t); } },
  // the bubble under the pipe wrapped into a cocoon, or a bowl set under it,
  // or let off into twenty cups that stand about till the evening (srv_leak_2a)
  cocoon: { spots: ['bubble'], layer: 'wall', draw(x, y, t) { asScript('udder', { y: BUBBLE.y, taped: true }, BUBBLE.x, t); } },
  bubbleBowl: { spots: ['bubbleBowl'], layer: 'item', draw(x, y, t) { asScript('udder', { y: BUBBLE.y }, BUBBLE.x, t); asScript('pic', { p: 'bowl', y: BOWL.y }, BOWL.x, t); } },
  cupsAbout: { spots: ['rackFloor'], layer: 'item', yields: ['treadmills', 'cartonRow', 'cartonsBehind'], draw(x, y, t) { for (const [cx, cy] of CUPS) asScript('glasses', { y: cy, n: CUPS_EACH }, cx, t); } },
  // the Titan-Master 9000 built into rack 5, glowing in five colours
  // (srv_consultant_fail_2b)
  titanIn: { spots: ['rackFace'], layer: 'wall', yields: ['ties'], draw(x, y, t) { asScript('titan', { y: TITAN_IN.y, on: true }, TITAN_IN.x, t); } },
  // the cable art behind tape as a shrine, or signed as modern art
  // (srv_cable_spaghetti_2ab)
  shrineTape: { spots: ['rackFloor'], layer: 'item', yields: ['shards', 'slush', 'ties', 'acidLump', 'acidCardboard', 'treadmills', 'cartonRow', 'cartonsBehind', 'sealedRoom', 'sealedMess'], stands: true, draw(x, y, t) { asScript('tape', SHRINE, SHRINE.x, t); } },
  artSign: { spots: ['rackFace'], layer: 'wall', yields: ['ties', 'iceBowls'], draw(x, y, t) { asScript('sign', { y: ART_SIGN.y, text: ['MODERN ART', 'MODERN ART'], col: '#22262e' }, ART_SIGN.x, t); } },
  // Cisco at her place, her name on the rack, or Egon's traps where she sat
  // (srv_rat_cable_2a)
  ratCisco: { spots: ['rackFace', 'rackFloor'], layer: 'item', yields: ['ties'], draw(x, y, t) { asScript('rat', { y: CISCO.y, dir: -1 }, CISCO.x, t); asScript('sign', { y: CISCO.signY, text: ['CISCO', 'CISCO'], col: '#2f7a45' }, CISCO.x, t); } },
  ratTraps: { spots: ['rackFloor'], layer: 'item', yields: ['treadmills', 'pigeonsIn', 'cartonRow', 'cartonsBehind', 'sealedRoom', 'sealedMess'], stands: true, draw(x, y, t) { for (const [tx, ty] of TRAPS) asScript('trap', { y: ty }, tx, t); } },
  // rack 5 dressed as the private cloud for tomorrow's visitors, its blue
  // lights in the beat (the glow of the scene was its show), or closed for
  // maintenance till then (srv_cloud_2a)
  cloudShow: {
    spots: ['rackFace'],
    layer: 'wall',
    yields: ['ties', 'tidyCables', 'nestPile'],
    draw(x, y, t) {
      asScript('beat', { ...CLOUD_BEAT, col: '#5fb7f2', hz: 2 }, CLOUD_BEAT.x, t);
      asScript('sign', { y: CLOUD_SIGN.y, text: ['PRIVATE CLOUD', 'PRIVATE CLOUD'], col: '#4a5b6b' }, CLOUD_SIGN.x, t);
    },
  },
  cloudShut: { spots: ['rackFace'], layer: 'wall', yields: ['tidyCables', 'iceBowls'], draw(x, y, t) { asScript('sign', { y: MAINT_SIGN.y, text: ['WARTUNG', 'MAINTENANCE'], col: '#b5763a' }, MAINT_SIGN.x, t); } },
  // 'Am nächsten Tag steht eine gebrauchte Autobatterie mit Starthilfekabeln
  // neben der USV' (srv_usv_beep_2a)
  carBattery: { spots: ['rackFloor'], layer: 'item', yields: ['whisky'], stands: true, draw(x, y, t) { asScript('pic', { p: 'carbattery', y: CAR_BATTERY.y }, CAR_BATTERY.x, t); } },
  // port 23 with its cross of tape: 'Das Panel hat jetzt ein Mahnmal'
  // (srv_patch23_2c)
  portGrave: { spots: ['rackFace'], layer: 'wall', yields: ['ties'], draw(x, y, t) { asScript('patchpanel', { y: PANEL_AT.y, grave: true, live: true }, PANEL_AT.x, t); } },
  // the honest makeshift: the drip, the bucket under it and the note on the
  // rack, 'NICHT ENTFERNEN' (srv_falle_tape)
  dripBucket: {
    spots: ['rackFace', 'rackFloor'],
    layer: 'item', yields: ['acidLump', 'acidCardboard', 'whisky', 'ventTrap'],
    stands: true,
    draw(x, y, t) {
      EFFECTS.drip({ y: DRIP_BUCKET.y - 13, top: DRIP_AT.top, every: 1.4 }, DRIP_AT.x, t, t);
      asScript('bucket', DRIP_BUCKET, DRIP_BUCKET.x, t);
      asScript('note', { y: DRIP_NOTE.y, col: '#f2e27a' }, DRIP_NOTE.x, t);
    },
  },
  // Kevin's computer left in the rack under the switch (srv_kevin_eigenbau)
  kevinRackPc: { spots: ['rackFace'], layer: 'wall', yields: ['ties'], draw(x, y, t) { asScript('gamingpc', KEVIN_PC, KEVIN_PC.x, t); } },
  // the reconstruction of the four calls, put up by the racks
  // (srv_nach_anruf_2)
  callMap: { spots: ['rackFace'], layer: 'wall', yields: ['ties'], draw(x, y, t) { asScript('pinned', CALL_MAP, CALL_MAP.x, t); } },
  // Kevin's four pages made into a guide of two: 'Sie hängt drei Tage im
  // Serverraum' (srv_nach_rollback)
  teamGuide: { spots: ['guide'], layer: 'wall', draw(x, y, t) { asScript('pinned', GUIDE, GUIDE.x, t); } },
  // the leak over the core switch: the bucket emptied every ten minutes, two
  // switches dead, or the wet one nothing hangs on any more (boss_water_leak_1)
  leakBucket: { spots: ['rackFloor'], layer: 'item', yields: ['shards', 'acidLump', 'acidCardboard', 'whisky'], stands: true, draw(x, y, t) { asScript('bucket', { y: LEAK_BUCKET.y, full: true }, LEAK_BUCKET.x, t); } },
  deadSwitches: { spots: ['lights'], layer: 'wall', cover: true, draw(x, y, t) { asScript('dead', { n: 2 }, LEAK_DEAD.x, t); } },
  wetSwitch: { spots: ['lights'], layer: 'wall', cover: true, draw(x, y, t) { asScript('dead', { n: 1 }, LEAK_DEAD.x, t); } },
  // the frost: the water's trail to the rack, there the next morning still,
  // or the gutter of tape that takes it to a bucket (boss_frost)
  frostTrail: { spots: ['rackFloor'], layer: 'floor', yields: ['treadmills', 'cartonRow', 'cartonsBehind'], draw(x, y, t) { asScript('puddle', FROST_TRAIL, FROST_TRAIL.x, t); } },
  frostGutter: { spots: ['rackFloor'], layer: 'item', yields: ['treadmills', 'cartonRow', 'cartonsBehind'], stands: true, draw(x, y, t) { asScript('gutter', FROST_GUTTER, FROST_GUTTER.x, t); asScript('bucket', { y: FROST_BUCKET.y, full: true }, FROST_BUCKET.x, t); } },
  // ---------- the server room: the day's disasters ----------
  // the sprinklers' pool across the room (srv_mining_2a), or the burst
  // cooling's under racks 5 and 6 (call_egon_cooling_trap_1)
  sprinklerPool: { spots: ['wet'], layer: 'floor', cover: true, draw(x, y, t) { asScript('puddle', SPRINKLED, SPRINKLED.x, t); } },
  coolantPool: { spots: ['wet'], layer: 'floor', cover: true, draw(x, y, t) { asScript('puddle', COOLANT, COOLANT.x, t); } },
  // the rig on its floor plate, dead and black after the fire (srv_mining_2a)
  burntRig: {
    spots: ['rackFloor'],
    layer: 'item', yields: ['shards', 'slush', 'ties', 'acidLump', 'acidCardboard', 'whisky', 'treadmills', 'cartonRow', 'sealedRoom', 'cartonsBehind', 'sealedMess'],
    stands: true,
    draw(x, y, t) {
      asScript('rig', { y: RIG_AT.y, off: true }, RIG_AT.x, t);
      asScript('rigsoot', RIG_AT, RIG_AT.x, t);
    },
  },
  // the sign in the pool beside the full bucket: 'Rechtlich bist du jetzt
  // abgesichert' (srv_leak_2b)
  leakSign: {
    spots: ['rackFloor'],
    layer: 'item', yields: ['treadmills', 'cartonRow', 'archiveForced', 'namedBox', 'archivePane'],
    stands: true,
    draw(x, y, t) {
      asScript('bucket', { y: SLIP.bucket.y, full: true }, SLIP.bucket.x, t);
      asScript('pic', { p: 'wetsign', y: SLIP.sign.y }, SLIP.sign.x, t);
    },
  },
  // the canteen's rice in the core switch and around it, the switch dead
  // anyway (srv_leak_2c)
  riceSwitch: {
    spots: ['rackFace', 'rackFloor'],
    layer: 'item', yields: ['slush', 'treadmills', 'cartonRow', 'cartonsBehind'],
    draw(x, y, t) {
      asScript('crumbs', { ...RICE.inRack, cols: RICE.cols }, RICE.inRack.x, t);
      asScript('crumbs', { ...RICE.spilt, cols: RICE.cols }, RICE.spilt.x, t);
      asScript('pic', { p: 'bowl', y: RICE.bowl.y }, RICE.bowl.x, t);
    },
  },
  // every fan of the house in a lane through the room, the doors open
  // (srv_gabi_tipp_2b)
  fanLane: {
    spots: ['rackFloor'],
    layer: 'item', yields: ['coonLocked', 'rat', 'slush', 'fort', 'returns', 'audit', 'cableTape', 'ketchup', 'iceBowls', 'manualBrick', 'screws', 'treadmills', 'pigeonsIn', 'cartonRow', 'sealedRoom', 'cartonsBehind', 'sealedMess'],
    stands: true,
    draw(x, y, t) {
      for (const [fx0, fy] of FANS.dysons) asScript('dyson', { y: fy }, fx0, t);
    },
  },
  // racks without a light: one shut down, two dead of the heat, four taken
  // off the net, all six shut down one by one (srv_gabi_tipp_2b,
  // call_climate_emergency, sq_pager, call_egon_cooling_trap_1)
  rackDark: { spots: ['lights'], layer: 'wall', cover: true, draw(x, y, t) { asScript('dead', { n: 1 }, x, t); } },
  racksDarkTwo: { spots: ['lights'], layer: 'wall', cover: true, draw(x, y, t) { asScript('dead', { n: 2 }, x, t); } },
  racksDarkFour: { spots: ['lights'], layer: 'wall', cover: true, draw(x, y, t) { asScript('dead', { n: 4 }, x, t); } },
  // (all six from rack 3's place, which stands within the bench's reach of both ends)
  racksDarkSix: { spots: ['lights'], layer: 'wall', cover: true, draw(x, y, t) { asScript('dead', { n: 6 }, x - 60, t); } },
  // the battery wrapped in a whole roll of tape: 'Zeitbombe entschärft (für
  // heute)' (boss_ups_battery)
  tapedBattery: { spots: ['rackFloor', 'rackFace'], layer: 'item', yields: ['shards', 'slush', 'ties', 'acidLump', 'acidCardboard', 'whisky'], stands: true, draw(x, y, t) { asScript('battery', { y: UPS_BATTERY.y, taped: true }, UPS_BATTERY.x, t); } },
  // left to drip: the green drink through the ceiling, its pool, and the
  // switch it shorted (call_egon)
  greenDrip: {
    spots: ['rackFace', 'rackFloor'],
    layer: 'item', yields: ['slush', 'fort', 'returns', 'treadmills', 'cartonRow', 'cartonsBehind', 'cellarOpen'],
    draw(x, y, t) {
      EFFECTS.drip({ y: NEON.drip.y, col: NEON.col, every: 0.9 }, NEON.drip.x, t, t);
      asScript('scorch', NEON.burnt, NEON.burnt.x, t);
    },
  },
  // the wet ceiling tile pulled (call_egon), and the green in the floor
  // upstairs: 'Teppich nicht'
  tileOut: { spots: ['tile'], layer: 'wall', yields: ['cellarOpen'], draw(x, y, t) { asScript('tilehole', TILE, TILE.x, t); } },
  // what ran out under the bucket and the green drip: lying under the rest
  leakPool: { spots: ['pool'], layer: 'floor', cover: true, draw(x, y, t) { asScript('puddle', SLIP.pool, SLIP.pool.x, t); } },
  neonPool: { spots: ['pool'], layer: 'floor', cover: true, draw(x, y, t) { asScript('puddle', { ...NEON.puddle, col: NEON.pool }, NEON.puddle.x, t); } },
  // the rime along the wall's foot, and its glitter
  rimeWall: { spots: ['rime'], layer: 'wall', cover: true, draw(x, y, t) { asScript('frost', BURST.rime, BURST.rime.x, t); } },
  greenStain: { spots: ['stain'], layer: 'floor', cover: true, draw(x, y, t) { asScript('puddle', { ...STAIN, col: NEON.pool }, STAIN.x, t); } },
  // the cooling unit iced over where its pipes burst, icicles off its top,
  // and the rime along the wall: 'Die Rohre platzen mit einem lauten Knall'
  // (call_climate_emergency). Its pipes are not drawn, so the ice tells it
  burstPipe: {
    spots: ['rackFace'],
    layer: 'item', yields: ['thermoTape'],
    draw(x, y, t) {
      asScript('icicles', BURST.ice, BURST.ice.x, t);
      for (const dx of [0, 19]) lrect(BURST.ice.x + dx, BURST.ice.y + 1, 7, 2, 'rgba(235,244,252,0.8)');
    },
  },
  // the main valve on the cooling unit wrapped in tape that held four
  // minutes, sharing the unit's top with the decaf stash, and the black where
  // the sparks flew (call_egon_cooling_trap_1)
  tapedValve: { spots: ['top'], layer: 'wall', draw(x, y, t) { asScript('tapedvalve', VALVE, VALVE.x, t); } },
  valveScorch: { spots: ['rackFace'], layer: 'item', yields: ['slush'], draw(x, y, t) { asScript('scorch', VALVE.scorch, VALVE.scorch.x, t); } },
  // the switch Kevin's miner melted, hanging out of rack 5 in its soot
  // (sq_phone_kevin_crypto)
  meltedSwitch: {
    spots: ['soot'],
    layer: 'wall',
    cover: true,
    draw(x, y, t) {
      asScript('sootmark', { y: 117 }, x, t);
      asScript('meltedswitch', MELT, MELT.x, t);
    },
  },
  // the raccoon locked in on the core switch, gnawing, till the night shift
  // or somebody does something about it (srv_raccoon_1)
  coonLocked: { spots: ['coon'], layer: 'wall', yields: ['audit', 'manualBrick', 'carJack'], draw(x, y, t) { asScript('raccoon', { y: COON_IN.y }, COON_IN.x, t); } },
  // the cloud printer still printing black, as its scene showed it: pages
  // out of it, the pile they make and the ink in a puddle below, till the
  // support has called back (sq_service_cloud_1)
  cloudPages: {
    spots: ['printerOut'],
    layer: 'floor',
    cover: true,
    draw(x, y, t) {
      asScript('puddle', { y: 140, w: 18, col: '24,26,32' }, PRINTER.x + 22, t);
      asScript('sheets', { y: 124, black: true, floorY: 140 }, PRINTER.x + 6, t);
    },
  },
  // the amber tray under Müller's monitor, one pixel of it: the foot stands
  // on it now (but where the blue mug may stand before it), the copper
  // spiral catches the light in turn and the crystal sits at its corner
  // (sq_orgone_parcel)
  orgoneTray: {
    spots: ['monitor'],
    layer: 'item',
    depth: 0.6,
    yields: ['monitorBook', 'invoicePile', 'foamCrumbs', 'banana', 'toyLambo', 'matFort', 'sweetShop', 'egonJunk'],
    draw(x, y, t) {
      const L = x + 16, T = y - 16;
      lrect(L, T, 14, 1, '#d9902a'); lrect(L, T, 1, 1, INK); lrect(L + 13, T, 1, 1, INK);
      const k = Math.floor(t * 1.5) % 9;
      for (let i = 0; i < 5; i++) lrect(L + 2 + i * 2, T, 1, 1, i === k ? '#ffe7b0' : '#b8642a');
      lrect(x + 20, T - 1, 9, 1, '#3b4250');
      lrect(L + 14, T - 2, 2, 2, '#bfe3ff'); lrect(L + 14, T - 2, 1, 1, '#ffffff');
    },
  },
  // the notice on the door of the kitchen, laminated, and the camera above
  // it, as the scene hung them: 'videoüberwacht' (cof_milk_2c)
  milkNotice: {
    spots: ['kdoor'],
    layer: 'wall',
    draw(x, y, t) { asScript('note', { y: 74, big: true, col: '#ffffff' }, x + 8, t); asScript('pic', { p: 'camera', y: 62 }, x - 10, t); },
  },
  // the post at the IT office's door, the lock plate torn out of it and the
  // frame split, splinters at its foot (srv_egon_stash_2c)
  splitPost: {
    spots: ['itPost'],
    layer: 'wall',
    draw() {
      const X = 523;
      lrect(X - 1, 91, 2, 9, '#6d7680'); lrect(X - 1, 92, 1, 7, INK);
      lrect(X + 1, 94, 3, 5, INK); lrect(X + 2, 95, 1, 3, '#c9a227');
      for (const [dx, dy, w] of [[0, 89, 3], [1, 90, 2], [0, 100, 2], [1, 101, 3]]) lrect(X + dx, dy, w, 1, '#e3e7ec');
      lrect(X - 3, 97, 1, 7, INK); lrect(X - 4, 103, 1, 3, INK);
      for (const [dx, dy] of [[1, 114], [4, 115], [-2, 116], [7, 114]]) lrect(X + dx, dy, 2, 1, '#e3e7ec');
    },
  },
  // the fan Müller set up against the smell of cold campfire, running till
  // the evening left of the printer, under the noticeboard: in front of it
  // as the scene had it, it would stand in the way. A pedestal fan, for the
  // table fan of the scene is wider than the gap beside the carton (sq_smoke_2b)
  hallFan: {
    spots: ['hallFan'],
    layer: 'item',
    depth: 0,
    draw(x, y, t) {
      const B = y - 1, H = B - 19;
      lrect(x + 1, B, 7, 1, INK); lrect(x + 2, B - 1, 5, 1, '#5c6474'); lrect(x + 4, H + 9, 1, B - H - 10, '#5c6474');
      lrect(x, H, 9, 9, INK); lrect(x + 1, H + 1, 7, 7, '#dbe6ee');
      const a = t * 18;
      for (let k = 0; k < 3; k++) for (let r = 1; r < 4; r++) lrect(x + 4 + Math.round(Math.cos(a + k * 2.09) * r), H + 4 + Math.round(Math.sin(a + k * 2.09) * r), 1, 1, '#5aa9ff');
      lrect(x + 4, H + 4, 1, 1, INK);
    },
  },
  // the paper Müller tipped out at the door in protest, there till the
  // evening; the bin inside stays locked (srv_acid_2c)
  paperHeap: {
    spots: ['doorway'],
    layer: 'floor',
    draw(x) {
      // in the doorway, between the wet-floor sign and the merger's junk, and
      // behind the toner trail
      const L = x - 5, B = 136;
      for (const [dx, up] of [[0, 1], [4, 0], [2, 3], [3, 5]]) { lrect(L + dx, B - up - 1, 7, 2, '#8a8f99'); lrect(L + dx + 1, B - up - 1, 5, 1, '#f4f4ef'); }
      for (const [dx, up] of [[1, 3], [6, 3], [4, 6], [7, 1], [0, 6]]) { lrect(L + dx, B - up - 2, 3, 3, '#b8c2ca'); lrect(L + dx, B - up - 2, 2, 2, '#f4f4ef'); }
    },
  },
  milkPallets: {
    spots: ['pallets'],
    layer: 'item',
    stands: true,
    depth: 32,
    draw(x) {
      for (let p = 0; p < 2; p++) {
        const L = x + p * 27, Y = 160;
        lrect(L - 1, Y - 3, 26, 3, INK); for (const dx of [0, 10, 20]) lrect(L + dx, Y - 2, 4, 2, '#c08a52'); lrect(L, Y - 4, 24, 1, '#d8a468');
        for (let r = 0; r < 2; r++) for (let c = 0; c < 4; c++) { const bx = L + c * 6, by = Y - 13 - r * 8; lrect(bx, by, 6, 9, INK); lrect(bx + 1, by + 1, 4, 7, '#f4f6f8'); lrect(bx + 1, by + 4, 4, 3, '#3b82c4'); lrect(bx + 2, by + 5, 2, 1, '#ffffff'); }
        lrect(L, Y - 21, 24, 17, 'rgba(230,240,248,0.22)'); lrect(L + 3, Y - 21, 1, 17, 'rgba(255,255,255,0.5)');
      }
    },
  },
  // ---------- the ground floor ----------
  // Gabi's parcels stacked up to the ceiling beside the counter: 'Du reißt
  // dich los' and nobody takes the tower down (cof_gabi_sad_2b)
  parcelTower: { spots: ['parcels'], layer: 'item', stands: true, depth: -17, draw(x, y, t) { asScript('boxes', PARCELS, PARCELS.x, t); } },
  // the food truck stays on the car park the afternoon through, its hatch
  // shut once lunch is over (lunch_foodtruck); a construction site there
  // sends it elsewhere
  foodTruck: { spots: ['truck'], layer: 'item', stands: true, yields: ['diggerSite', 'diggerTaped'], draw(x, y, t) { asScript('foodtruck', { ...FOOD_TRUCK, shut: true }, FOOD_TRUCK.x, t); } },
  // the digger by its trench on the mornings after, taped off: 'Der steht
  // immer noch im Hof, mit Absperrband' (srv_nach_lte); drawn as diggerSite
  // in art/things.js, six pixels right of the anchor
  diggerTaped: {
    spots: ['yard'],
    layer: 'item',
    stands: true,
    depth: 4,
    draw(ax, y, t) {
      const x = ax + 6;
      lrect(x - 44, y + 7, 42, 4, '#3b3026'); lrect(x - 44, y + 7, 42, 1, '#241d17'); lrect(x - 44, y + 10, 42, 1, '#6b5a45');
      asScript('fibre', { y: y + 8 }, x - 32, t);
      asScript('minidigger', { y: y + 4, dir: -1 }, x, t);
      asScript('heap', { y: y + 2, w: 26 }, x + 46, t);
      asScript('tape', { y: y + 13, w: 46 }, x - 48, t);
    },
  },
  // the toner Gabi shook out, over the counter and the floor before it: wiped
  // about into streaks where Müller helped (call_sekretary_2b)
  tonerDust: { spots: ['toner'], layer: 'floor', cover: true, draw(x, y, t) { asScript('toner', TONER, TONER.x, t); } },
  tonerSmeared: { spots: ['toner'], layer: 'floor', cover: true, draw(x, y, t) { asScript('toner', { ...TONER, smeared: true }, TONER.x, t); } },
  // 'Du hinterlässt schwarze Fußabdrücke im Flur'
  tonerPrints: { spots: ['prints'], layer: 'floor', cover: true, draw(x, y, t) { asScript('tracks', { ...TONER_PRINTS, col: 'rgba(14,15,19,0.75)' }, TONER_PRINTS.x, t); } },
  // a carton with a slot in the foyer, 'drei Wochen' (call_chantal_umfrage)
  surveyBox: {
    spots: ['survey'],
    layer: 'item',
    stands: true,
    draw() {
      const { x, y } = SURVEY_BOX;
      lrect(x, y - 13, 16, 13, INK); lrect(x + 1, y - 12, 14, 12, '#c08a52'); lrect(x + 1, y - 12, 14, 1, '#d8a468');
      lrect(x + 4, y - 12, 8, 1, INK);
      lrect(x + 3, y - 9, 10, 5, '#f4f4ef'); lrect(x + 4, y - 8, 4, 1, '#3b82c4'); lrect(x + 4, y - 6, 7, 1, '#5c6474');
    },
  },
  // Gabi's notice on the counter: what a forged number looks like
  // (call_falle_rueckruf)
  fakeNote: {
    spots: ['counterFront'],
    layer: 'item',
    depth: 1,
    draw() {
      const { x, y } = FAKE_NOTE;
      lrect(x + 1, y + 1, 11, 10, 'rgba(20,22,27,0.35)'); lrect(x, y, 11, 10, '#f4f4ef'); lrect(x, y, 11, 2, '#c0392b');
      for (const [dy, w] of [[4, 9], [6, 6], [8, 8]]) lrect(x + 1, y + dy, w, 1, '#5c6474');
      lrect(x + 8, y + 6, 2, 1, '#c0392b');
    },
  },
  // 'ab jetzt vorne parken': Müller's car on place 2 from the morning after,
  // his own place left empty (call_diskret_3); B-OSS 1 across two places
  // takes place 2 as well on its day
  muellerCarTwo: {
    spots: ['car'],
    layer: 'item',
    depth: -0.5,
    replaces: 'muellerCar',
    yields: ['bossSuv', 'suvBlocked', 'suvTaped'],
    draw() { ITEM_DRAW.car({ ...CAR_TWO, body: '#4f81bd' }); },
  },
  // the smile gate before the canteen stuck open in its maintenance mode
  // (path_smile_hack); a note on its speaker, or its eye taped over
  // (sq_smile_gate_2b)
  gateOpen: { spots: ['gate'], layer: 'item', stands: true, depth: 15, draw(x, y, t) { asScript('smilegate', { ...GATE_AT, open: true, err: true }, GATE_AT.x, t); } },
  gateNoted: {
    spots: ['gate'],
    layer: 'item',
    stands: true, depth: 15,
    draw(x, y, t) { asScript('smilegate', { ...GATE_AT, open: true, loud: true }, GATE_AT.x, t); asScript('note', { y: GATE_NOTE.y, col: '#f4f4ef' }, GATE_NOTE.x, t); },
  },
  gateTaped: { spots: ['gate'], layer: 'item', stands: true, depth: 15, draw(x, y, t) { asScript('smilegate', { ...GATE_AT, open: true, taped: true }, GATE_AT.x, t); } },
  // the birthday cake on the counter, whole (path_cake_panic) or with
  // Müller's massive piece out of it (path_cake_eat)
  cakeWhole: { spots: ['cake'], layer: 'item', draw(x, y, t) { asScript('pic', { p: 'pinkcake', y: CAKE.y }, CAKE.x, t); } },
  cakeCut: { spots: ['cake'], layer: 'item', draw() { CUT_CAKE.forEach((row, r) => { for (let c = 0; c < row.length; c++) if (row[c] !== '.') lrect(CAKE.x + c, CAKE.y - CUT_CAKE.length + r, 1, 1, INKS[row[c]]); }); } },
  // ---------- the first floor ----------
  // the flipchart left in the meeting room with a meeting's word on it
  // (it gives way to the empty meeting's projection, which it stands in
  // front of, and to the cordon of the biogas, whose post meets a leg)
  flipSymptom: { spots: ['flip'], layer: 'item', depth: -20.5, yields: ['idleBeamer', 'bioCordon'], draw(x, y, t) { const f = FLIP.symptom; asScript('flipboard', { y: FLIP.y, lines: [f.de, f.en], under: f.under }, FLIP.x, t); } },
  flipDuty: { spots: ['flip'], layer: 'item', depth: -20.5, yields: ['idleBeamer', 'bioCordon'], draw(x, y, t) { const f = FLIP.duty; asScript('flipboard', { y: FLIP.y, lines: [f.de, f.en], under: f.under }, FLIP.x, t); } },
  // the screen on its arm, sunk as far as it goes: the sales team presents
  // stooping from now on
  // (not among the twelve glasses of the empty meeting)
  armSunk: { spots: ['arm'], layer: 'item', depth: -1, yields: ['idleGlasses'], draw(x, y, t) { asScript('arm', { y: MEET_ARM.y }, MEET_ARM.x, t); } },
  // the wasp, round and round under the ceiling, in front of everything
  // but the empty meeting's projection, which takes the wall it flies at
  waspCircles: { spots: ['wasp'], layer: 'item', depth: 560, yields: ['idleBeamer'], draw(x, y, t) { asScript('wasp', { y: WASP.y, circles: true }, WASP.x, t); } },
  // the copier rattling on: three strokes at its side, shaking. Not while
  // the copier is gone (a print hub in its place)
  printerRattle: {
    spots: ['rattle'],
    layer: 'item',
    depth: 4,
    draw(x, y, t) {
      if (hooks.gonePieces?.().has('printer')) return;
      const k = Math.floor(t * 9) % 2;
      for (let i = 0; i < 3; i++) lrect(RATTLE.x + i * 2, RATTLE.y + i * 3 + (i % 2 ? 1 - k : k), 1, 3, INK);
    }
  },
  // ---------- the third floor ----------
  // Frau Meyer's power strip after the coffee: black round the sockets, one
  // plug melted in, a brown edge where it ran (call_meyer_1, till Egon)
  meyerStrip: {
    spots: ['strip'],
    layer: 'floor',
    draw(x, y, t) {
      const { x: sx, y: sy } = SCORCH;
      lrect(sx - 4, sy - 2, 24, 4, 'rgba(30,24,20,0.4)'); lrect(sx + 12, sy + 1, 9, 2, 'rgba(110,70,40,0.55)');
      lrect(sx - 10, sy - 1, 10, 1, INK);
      lrect(sx, sy - 3, 16, 4, INK); lrect(sx + 1, sy - 2, 14, 2, '#d6dadd');
      for (let i = 0; i < 3; i++) lrect(sx + 2 + i * 4, sy - 2, 2, 1, '#3a3f48');
      lrect(sx + 9, sy - 4, 6, 3, '#2a2420'); lrect(sx + 10, sy - 5, 3, 1, '#2a2420');
    }
  },
  // Herr Aluhut's router in tinfoil on the sill behind his desk, his
  // headphones a crumpled ball at the desk's left end (path_aluhut_folie),
  // and from his follow-up the three routers of purchasing
  // (path_folie_bleibt); once they are out of the foil for good, on their
  // brackets on the wall (sq_alufolie_einkauf)
  foilRouter: {
    spots: ['router'],
    layer: 'item',
    depth: 1,
    draw(x, y, t) { asScript('foil', ROUTERS[0], ROUTERS[0].x, t); asScript('foil', { y: 117, w: 6, h: 5 }, 562, t); },
  },
  threeFoils: { spots: ['router'], layer: 'item', depth: 1, draw(x, y, t) { for (const r of ROUTERS) asScript('foil', r, r.x, t); } },
  routersHung: { spots: ['router'], layer: 'wall', draw(x, y, t) { for (const rx of ROUTER_WALL.xs) asScript('wallrouter', { y: ROUTER_WALL.y }, rx, t); } },
  // the blue network cable taped across purchasing's floor (sq_alufolie_einkauf)
  floorCable: { spots: ['floor'], layer: 'floor', cover: true, draw(x, y, t) { asScript('cable', { y: FLOOR_CABLE.y, len: FLOOR_CABLE.w, col: '#3f7fd0', taped: true }, FLOOR_CABLE.x, t); } },
  // the colleague's sticky note with Müller's password on her monitor's edge
  // (call_lizenz_admin), and the root password on the first open-plan
  // monitor (sq_zettel_monitor)
  passwordNote: { spots: ['note'], layer: 'item', depth: 1.5, draw(x, y, t) { asScript('note', { y: PASSWORD_NOTE.y, col: '#f2e27a' }, PASSWORD_NOTE.x, t); } },
  rootNote: { spots: ['note'], layer: 'item', depth: 1.5, draw(x, y, t) { asScript('note', { y: ROOT_NOTE.y, col: '#f2e27a' }, ROOT_NOTE.x, t); } },
  // the first open-plan desk's monitor on its side and upside down
  // (call_bildschirm_gedreht); a note on that monitor waits meanwhile
  screenTurned: { spots: ['desk', 'note'], layer: 'item', depth: 0.5, replaces: 'openDesk1', draw(x, y, t) { asScript('turneddesk', { y: y + 0.5 }, x, t); } },
  // the hole where the network socket came out of the wall, and the cat
  // calendar hung over it (call_loose_contact_2a)
  wallHole: { spots: ['hole'], layer: 'wall', draw(x, y, t) { asScript('wallhole', WALL_HOLE, WALL_HOLE.x, t); } },
  catCalendar: { spots: ['hole'], layer: 'wall', draw(x, y, t) { asScript('wallhole', { ...WALL_HOLE, y: WALL_HOLE.y + 2, cat: true }, WALL_HOLE.x, t); } },
  // three fan heaters under the west desks, each on its own labelled strip
  // (sq_westfluegel_heizung)
  heaterStrips: {
    spots: ['heaters'],
    layer: 'item',
    depth: 1,
    draw(x, y, t) { for (const hx of HEATERS) asScript('heater', { y: HEATER_Y }, hx, t); asScript('strips', { y: HEATER_Y, xs: HEATERS }, HEATERS[0], t); },
  },
  // the yellow cable taped flat along the renovation corner's wall
  // (sq_phone_egon_cable)
  cableTaped: { spots: ['cable'], layer: 'wall', draw(x, y, t) { asScript('cable', { y: EGON_CABLE.y, len: EGON_CABLE.len, col: '#f2c230', taped: true }, EGON_CABLE.x, t); } },
  // the lava lamp alone on the corridor floor beside the locked cabinet
  // (sq_lichterkette_2b): the corner is gone, so it takes the corner's spot
  lavaAlone: { spots: ['corner'], layer: 'item', draw(x, y, t) { asScript('lavalamp', { y: LAVA.y }, LAVA.x, t); } },
  // Chantal's corner rebuilt off the mains: the armchair, the sign, the
  // candle and the lights on a battery box on the seat; the cabinet stays
  // shut (sq_lichterkette_2a)
  cornerBattery: {
    spots: ['corner'],
    layer: 'wall',
    draw(x, y, t) {
      armchair(lrect); mindSign(lrect); armchairLights(lrect, true, t); mindCandle(lrect, t);
      const b = MIND.chair + 8;
      lrect(b + 7, 111, 1, 2, '#2f3a2f');
      lrect(b, 111, 7, 5, INK); lrect(b + 1, 112, 5, 3, '#3b4250'); lrect(b + 2, 113, 1, 1, Math.floor(t * 2) % 2 ? '#3ad46a' : '#1f6e3a'); lrect(b + 4, 113, 1, 1, '#9aa3ad');
    },
  },
  // the copier printing four hundred pages till the evening, the stack
  // growing beside it (call_plomp_tape)
  printRun: { spots: ['print'], layer: 'item', depth: 2, stands: true, draw(x, y, t) { asScript('printstack', PRINT_RUN, PRINT_RUN.x, t); } },
};
