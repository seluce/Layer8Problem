import { slotOf } from '../sim/places.js';
import { phase } from '../sim/world.js';
import { W, env } from '../sim/state.js';
import { lx } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { signWidth, text3 } from '../art/rooms.js';
import { SIGN } from '../art/building.js';
import { ROOF } from '../art/floors.js';

// The two things on the roof that light up, drawn over the painted house in
// the roof's own numbers (render/house.js drawFloorLive and houseLights).
//
// The company's sign is lit from dusk to morning, and one of its letters will
// not stay on. The antenna is GlobalCorp FM's transmitter: its lamp blinks
// through the night as a mast's does, and while a spot is on air - W.radio,
// which only the game sets (stage.js radio) - it sends its rings out.
//
// Both are read off the clock alone, never off a die: the flicker comes from
// hashing the second, so the house draws the same picture for the same moment.

/** The letter of the sign that flickers (its place in SIGN.word), and what
 *  the dead tube looks like while it is out. */
export const SIGN_FLICKER = { at: 7, dead: '#7d3a33', lit: '#fff4c8' };
/** The transmitter's mast (art/floors.js antenna) and its lamp on top. */
export const MAST = { x: ROOF.mast, tip: 49 };
/** How long one ring takes to go out, and how far it goes. */
export const RINGS = { every: 1.5, reach: 22, n: 3 };

/** From dusk to morning: whenever the house is not in the day. */
export const signLit = () => phase(env.time) !== 'day';
/** Whether the flickering letter is out at draw time `t`: mostly on, now and
 *  then a stutter of a few seconds, and once in a while out for a long moment. */
export function letterOut(t) {
  if (slotOf(`signlong${Math.floor(t / 6)}`, 7) === 0) return true;
  if (slotOf(`signfit${Math.floor(t / 4)}`, 3) !== 0) return false;
  return slotOf(`signtick${Math.floor(t * 10)}`, 2) === 0;
}
/** A spot on air, as the game says. */
export const onAir = () => W.radio > 0;
/** The mast's lamp: on air it blinks quickly; at night, slowly, as masts do. */
export function mastLamp(t) {
  if (onAir()) return Math.floor(t * 4) % 2 === 0;
  return signLit() && t % 1.6 < 0.6;
}

function drawSign(t) {
  const x0 = SIGN.x + SIGN.dx, y0 = SIGN.y + SIGN.dy, out = letterOut(t);
  let dx = 0;
  [...SIGN.word].forEach((ch, i) => {
    const dead = i === SIGN_FLICKER.at && out;
    lx.save(); lx.translate(x0 + dx * 2, y0); lx.scale(2, 2);
    text3(lx, ch, 0, 0, dead ? SIGN_FLICKER.dead : SIGN_FLICKER.lit);
    lx.restore();
    dx += signWidth(ch);
  });
}
function drawMast(t) {
  const { x, tip } = MAST, air = onAir();
  if (mastLamp(t)) { lrect(x, tip, 1, 1, '#ff5a4a'); if (air) lrect(x - 1, tip - 1, 3, 3, 'rgba(255,90,74,0.55)'); }
  if (!air) return;
  const night = signLit();
  for (let i = 0; i < RINGS.n; i++) {
    const k = ((t / RINGS.every) + i / RINGS.n) % 1, r = 3 + k * RINGS.reach, a = (1 - k) * 0.9;
    const col = night ? `rgba(255,140,120,${a.toFixed(2)})` : `rgba(200,60,50,${a.toFixed(2)})`;
    // a bow on either side of the tip, about forty degrees up and down
    for (let ang = -0.7; ang <= 0.7; ang += 1 / r) {
      const ox = Math.round(Math.cos(ang) * r), oy = Math.round(Math.sin(ang) * r);
      lrect(x + ox, tip + oy, 1, 1, col); lrect(x - ox, tip + oy, 1, 1, col);
    }
  }
}

/** What the roof adds to its painter's depth sort: both stand at the back. */
export function roofItems(t) {
  const items = [[0.5, () => drawMast(t)]];
  if (signLit()) items.push([0.5, () => drawSign(t)]);
  return items;
}
/** The light they throw into the dark, in the roof's own numbers. */
export function roofLights(t) {
  const lamps = [];
  // the sky over the roof is not darkened (render/live.js), so the sign's light
  // is all glow: a warm one over the panel, and one along the letters
  if (signLit()) lamps.push({ x: SIGN.x + SIGN.w / 2, y: SIGN.y + SIGN.h / 2, r: 80, cut: 0.85, glow: 0.16, c: '255,190,140' },
    { x: SIGN.x + SIGN.w / 2, y: SIGN.y + SIGN.dy + 4, r: 46, cut: 0, glow: 0.12, c: '255,236,180' });
  if (mastLamp(t)) lamps.push({ x: MAST.x, y: MAST.tip, r: onAir() ? 16 : 10, cut: 0.4, glow: 0.35, c: '255,70,60' });
  return lamps;
}
