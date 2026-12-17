import { rng } from '../core/util.js';
import { tx } from '../core/text.js';
import { WH, WW, phase } from '../sim/world.js';
import { FLOORS, LIFT_B_STOPS, ST, STREET_Y, X_LEFT, X_RIGHT, Y_BOTTOM, Y_TOP, worldY } from '../sim/places.js';
import { PANES, bg, cityOf, clouds, paintInto, skyOf, text3 } from './rooms.js';
import { POTS, lampHousing } from './furniture.js';
import { STOREYS } from './floors.js';
import { paintDeco } from './deco.js';

// The whole building as one picture: the sky, the street, the earth around
// the basement, and the eight floors stacked on FLOOR_Y. It is painted again
// whenever the IT floor's background is (the hour's light, December, the
// language of the signs), and the live layer draws over it.
//
// A pixel of the house canvas is world x - X_LEFT, world y - Y_TOP.

/** The company's name on the roof, in the roof's own numbers: the panel, and
 *  where its letters stand on it, drawn twice as large as the house's signs.
 *  render/roof.js lights it from dusk on. */
export const SIGN = { x: WW / 2 - 64, y: -12, w: 128, h: 22, dx: 21, dy: 6, word: 'GLOBALCORP', unlit: '#f6d98a' };

export const house = document.createElement('canvas');
house.width = X_RIGHT - X_LEFT; house.height = Y_BOTTOM - Y_TOP;
export const hctx = house.getContext('2d');
// one storey's own canvas, in the IT floor's coordinates
export const storeyCanvas = document.createElement('canvas');
storeyCanvas.width = WW; storeyCanvas.height = WH;
export const sctx = storeyCanvas.getContext('2d');

export const HX = x => x - X_LEFT, HY = y => y - Y_TOP;
export const H = (x, y, w, h, col) => { hctx.fillStyle = col; hctx.fillRect(HX(x), HY(y), w, h); };

// the steel frame of lift B, from the street up to the board's floor
export const HOIST = { x0: 904, x1: 930, top: worldY('og5', 44), bottom: STREET_Y };

/** Each floor's glass, as its painter laid it out: windows, and walls of open air. */
export const GLASS = {};
/** Each floor's plants, where its painter put them (render/pokes.js). */
export const PLANTS = {};
export function drawHouse(time) {
  const ph = phase(time), sky = skyOf(ph);
  // sky above the street, earth below it
  const g = hctx.createLinearGradient(0, 0, 0, HY(STREET_Y));
  sky.forEach((c, i) => g.addColorStop(i / (sky.length - 1), c));
  hctx.fillStyle = g; hctx.fillRect(0, 0, house.width, HY(STREET_Y));
  H(X_LEFT, STREET_Y, house.width, Y_BOTTOM - STREET_Y, '#5e4f3d');
  for (let i = 0; i < 260; i++) { const r = (i * 9301 + 49297) % 233280 / 233280, q = (i * 4111 + 7) % 1000 / 1000; H(X_LEFT + Math.floor(r * house.width), STREET_Y + 8 + Math.floor(q * (Y_BOTTOM - STREET_Y - 8)), 2, 1, '#4e4132'); }
  // under cloud, the clouds; then the city behind the building, down at street level
  clouds(H, X_LEFT, X_RIGHT, Y_TOP, STREET_Y - 150, ph, 41);
  const rb = rng(97);
  for (let x = X_LEFT; x < X_RIGHT;) {
    const w = 14 + Math.floor(rb() * 26), h = 40 + Math.floor(rb() * 160), col = cityOf(ph)[rb() > 0.5 ? 0 : 1];
    H(x, STREET_Y - h, w, h, col);
    if (ph !== 'day') for (let yy = STREET_Y - h + 4; yy < STREET_Y - 4; yy += 6) for (let xx = x + 2; xx < x + w - 2; xx += 4) if (rb() > 0.55) H(xx, yy, 2, 2, '#f2c27a');
    x += w + 2;
  }
  // pavement and kerb either side
  H(X_LEFT, STREET_Y - 4, house.width, 4, '#9aa0a8'); H(X_LEFT, STREET_Y, house.width, 3, '#6f757d');
  H(X_LEFT, STREET_Y + 3, house.width, 3, '#4a5a3c');

  for (const f of FLOORS) {
    let src = bg;
    if (f !== 'og2') {
      sctx.clearRect(0, 0, WW, WH);
      PANES.length = 0; POTS.length = 0;
      paintInto(sctx); STOREYS[f].paint(ph); GLASS[f] = PANES.map(q => ({ ...q })); PLANTS[f] = POTS.map(q => ({ ...q })); for (const [x] of STOREYS[f].lamps) lampHousing(x - 32); paintDeco(f); paintInto(null);
      src = storeyCanvas;
    }
    hctx.drawImage(src, 0, 18, WW, ST, HX(0), HY(worldY(f, 18)), WW, ST);
  }
  // the building's flanks, the parapet, the sign on the roof
  for (const f of FLOORS) if (f !== 'roof') for (const x of [-6, WW]) { H(x, worldY(f, 18), 6, ST, '#8d939b'); H(x === -6 ? x : x + 5, worldY(f, 18), 1, ST, '#6f757d'); }
  H(-6, worldY('og5', 18) - 6, WW + 12, 6, '#8d939b'); H(-6, worldY('og5', 18) - 6, WW + 12, 1, '#b5bcc4');
  const sy = worldY('roof', SIGN.y), sxx = SIGN.x;
  for (const x of [sxx + 14, sxx + 112]) H(x, sy + SIGN.h, 2, worldY('roof', 112) - sy - SIGN.h, '#4b5260');
  H(sxx, sy, SIGN.w, SIGN.h, '#1c1f2b'); H(sxx + 1, sy + 1, SIGN.w - 2, SIGN.h - 2, '#c0504d');
  hctx.save(); hctx.translate(HX(sxx + SIGN.dx), HY(sy + SIGN.dy)); hctx.scale(2, 2); text3(hctx, SIGN.word, 0, 0, SIGN.unlit); hctx.restore();
  // lift B: two rails and their bracing, bolted to the east wall
  const { x0, x1, top, bottom } = HOIST;
  for (const x of [x0, x1 - 3]) H(x, top, 3, bottom - top, '#b8860b');
  for (let y = top; y < bottom - 12; y += 14) { for (let i = 0; i < 12; i++) { H(x0 + 3 + Math.round(i * (x1 - x0 - 6) / 12), y + i, 1, 1, '#8a6508'); H(x1 - 4 - Math.round(i * (x1 - x0 - 6) / 12), y + i, 1, 1, '#8a6508'); } }
  for (const f of LIFT_B_STOPS) H(WW, worldY(f, 108), x0 - WW, 4, '#5c6474');
  H(x0 - 4, top - 6, x1 - x0 + 8, 6, '#5c6474');
  // the floor plaques on the west side
  for (const f of FLOORS) { const y = worldY(f, 60), s = tx(`floor.${f}`); H(X_LEFT + 10, y, 30, 11, '#1c1f2b'); H(X_LEFT + 11, y + 1, 28, 9, '#e9ecef'); text3(hctx, s, HX(X_LEFT + 25 - Math.floor(s.length * 2)), HY(y + 3), '#1c1f2b'); }
}
