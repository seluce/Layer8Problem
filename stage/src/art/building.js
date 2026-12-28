import { rng } from '../core/util.js';
import { tx } from '../core/text.js';
import { WH, WW, phase } from '../sim/world.js';
import { FLOORS, LIFT_B_STOPS, ST, STREET_Y, X_LEFT, X_RIGHT, Y_BOTTOM, Y_TOP, worldY } from '../sim/places.js';
import { CUT, G, HOLE, PANES, ROOF_SNOW, bg, cityOf, clouds, paintInto, skyOf, takePanes, text3 } from './rooms.js';
import { POTS, lampHousing } from './furniture.js';
import { STOREYS } from './floors.js';
import { paintDeco } from './deco.js';
import { snowLevel } from '../sim/snow.js';
import { capOn } from './snow.js';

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
export const H = (x, y, w, h, col) => { if (CUT.on && col === HOLE) { hctx.clearRect(HX(x), HY(y), w, h); return; } hctx.fillStyle = col; hctx.fillRect(HX(x), HY(y), w, h); };

// the steel frame of lift B, from the street up to the board's floor
export const HOIST = { x0: 904, x1: 930, top: worldY('og5', 44), bottom: STREET_Y };

/** Its two rails and their bracing between two heights, painted by `draw`: on
 *  the house, and once more over whoever goes by behind it (render/house.js). */
export function hoistFrame(draw, from = HOIST.top, to = HOIST.bottom) {
  const { x0, x1, top, bottom } = HOIST, on = y => y >= from && y < to;
  for (const x of [x0, x1 - 3]) draw(x, Math.max(top, from), 3, Math.min(bottom, to) - Math.max(top, from), '#b8860b');
  for (let y = top; y < bottom - 12; y += 14) for (let i = 0; i < 12; i++) if (on(y + i)) { const d = Math.round(i * (x1 - x0 - 6) / 12); draw(x0 + 3 + d, y + i, 1, 1, '#8a6508'); draw(x1 - 4 - d, y + i, 1, 1, '#8a6508'); }
}

/** The drive from the car park out to the street: its asphalt and its low wall
 *  go on past the last pillar to the edge of the picture, as art/furniture.js
 *  floorStrip has them inside. */
function drive() {
  const w = X_RIGHT - WW, at = y => worldY('eg', y), r = rng(23);
  H(WW, at(104), w, 8, '#7d838b'); H(WW, at(104), w, 1, '#9aa0a8');
  for (let y = G.base; y < 186; y++) {
    const k = 1 - Math.max(0, 1 - (y - G.base) / 7) * 0.22, tone = q => `rgb(${[93, 97, 104].map(c => Math.round(c * k * q)).join(',')})`;
    H(WW, at(y), w, 1, tone(1));
    for (let x = WW; x < X_RIGHT; x++) if (r() < 0.3) H(x, at(y), 1, 1, tone(0.92));
  }
}

/** Each floor's glass, as its painter laid it out: windows, and walls of open air. */
export const GLASS = {};
/** Each floor's plants, where its painter put them (render/pokes.js). */
export const PLANTS = {};
export function drawHouse(time) {
  const ph = phase(time), sky = skyOf(ph);
  // sky above the street, earth below it
  const g = hctx.createLinearGradient(0, 0, 0, HY(STREET_Y));
  sky.forEach((c, i) => g.addColorStop(i / (sky.length - 1), c));
  if (CUT.on) hctx.clearRect(0, 0, house.width, HY(STREET_Y)); else { hctx.fillStyle = g; hctx.fillRect(0, 0, house.width, HY(STREET_Y)); }
  H(X_LEFT, STREET_Y, house.width, Y_BOTTOM - STREET_Y, '#5e4f3d');
  for (let i = 0; i < 260; i++) { const r = (i * 9301 + 49297) % 233280 / 233280, q = (i * 4111 + 7) % 1000 / 1000; H(X_LEFT + Math.floor(r * house.width), STREET_Y + 8 + Math.floor(q * (Y_BOTTOM - STREET_Y - 8)), 2, 1, '#4e4132'); }
  // under cloud, the clouds; then the city behind the building, down at street level
  clouds(H, X_LEFT, X_RIGHT, Y_TOP, STREET_Y - 150, ph, 41);
  const rb = rng(97);
  for (let x = X_LEFT; x < X_RIGHT;) {
    const w = 14 + Math.floor(rb() * 26), h = 40 + Math.floor(rb() * 160), col = cityOf(ph)[rb() > 0.5 ? 0 : 1];
    H(x, STREET_Y - h, w, h, col);
    if (ph !== 'day') for (let yy = STREET_Y - h + 4; yy < STREET_Y - 4; yy += 6) for (let xx = x + 2; xx < x + w - 2; xx += 4) if (rb() > 0.55) H(xx, yy, 2, 2, '#f2c27a');
    // snow on its roof
    if (snowLevel()) capOn((a, b, c, d, white) => H(a, b, c, d, white === '#f3f7fb' ? ROOF_SNOW[ph][0] : ROOF_SNOW[ph][1]), x, w, STREET_Y - h, snowLevel() > 1 ? 3 : 1, x);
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
      paintInto(sctx); STOREYS[f].paint(ph); PLANTS[f] = POTS.map(q => ({ ...q })); for (const [x] of STOREYS[f].lamps) lampHousing(x - 32); paintDeco(f); GLASS[f] = takePanes(); paintInto(null);
      src = storeyCanvas;
    }
    hctx.drawImage(src, 0, 18, WW, ST, HX(0), HY(worldY(f, 18)), WW, ST);
  }
  drive();
  // the building's flanks, the parapet, the sign on the roof
  // (on the ground floor the east one is the last pillar of the car park: the drive goes out past it)
  for (const f of FLOORS) if (f !== 'roof') for (const x of [-6, WW]) { const tall = f === 'eg' && x === WW ? G.foot - 18 : ST; H(x, worldY(f, 18), 6, tall, '#8d939b'); H(x === -6 ? x : x + 5, worldY(f, 18), 1, tall, '#6f757d'); }
  H(-6, worldY('og5', 18) - 6, WW + 12, 6, '#8d939b'); H(-6, worldY('og5', 18) - 6, WW + 12, 1, '#b5bcc4');
  const sy = worldY('roof', SIGN.y), sxx = SIGN.x;
  for (const x of [sxx + 14, sxx + 112]) H(x, sy + SIGN.h, 2, worldY('roof', 112) - sy - SIGN.h, '#4b5260');
  H(sxx, sy, SIGN.w, SIGN.h, '#1c1f2b'); H(sxx + 1, sy + 1, SIGN.w - 2, SIGN.h - 2, '#c0504d');
  hctx.save(); hctx.translate(HX(sxx + SIGN.dx), HY(sy + SIGN.dy)); hctx.scale(2, 2); text3(hctx, SIGN.word, 0, 0, SIGN.unlit); hctx.restore();
  // lift B: two rails and their bracing, bolted to the east wall
  const { x0, x1, top } = HOIST;
  hoistFrame(H);
  for (const f of LIFT_B_STOPS) H(WW, worldY(f, 108), x0 - WW, 4, '#5c6474');
  H(x0 - 4, top - 6, x1 - x0 + 8, 6, '#5c6474');
  // the floor plaques on the west side
  for (const f of FLOORS) { const y = worldY(f, 60), s = tx(`floor.${f}`); H(X_LEFT + 10, y, 30, 11, '#1c1f2b'); H(X_LEFT + 11, y + 1, 28, 9, '#e9ecef'); text3(hctx, s, HX(X_LEFT + 25 - Math.floor(s.length * 2)), HY(y + 3), '#1c1f2b'); }
}
