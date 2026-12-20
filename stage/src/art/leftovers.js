import { hooks } from '../core/hooks.js';
import { given } from '../week/calendar.js';
import { INK, lx } from './sprites.js';
import { text3 } from './rooms.js';
import { SITE_THINGS } from './site.js';
import { EFFECTS } from './effects.js';
import { deskPhone, deskScreen, lrect, sitStandDesk } from './furniture.js';
import { PRINTER, box, matFort, noPrinter, note, printHub } from './pieces.js';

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
  // after he tore down those he could reach
  donerPosters: { spots: ['posters'], layer: 'wall', draw(x, y, t) { for (const [dx, dy] of [[16, -5], [44, 2]]) asScript('pic', { p: 'mocking', y: 84 + dy }, x + dx, t); } },
  donerPoster: { spots: ['poster'], layer: 'wall', draw(x, y, t) { asScript('pic', { p: 'mocking', y: 84 }, x, t); } },
  donerRags: {
    spots: ['posters'],
    layer: 'wall',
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
  // fifty stinking rubber mats, an igloo round the monitor
  matFort: { spots: ['fort', 'keyboard', 'monitor', 'screen'], layer: 'item', depth: 0.6, draw(x, y, t) { matFort(x + 18, y - 15, t); } },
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
    yields: ['matFort'],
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
    yields: ['matFort'],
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
    yields: ['monitorBook', 'invoicePile', 'foamCrumbs', 'banana', 'toyLambo', 'matFort'],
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
};
