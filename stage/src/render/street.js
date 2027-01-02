import { X_RIGHT, slotOf } from '../sim/places.js';
import { clock, env } from '../sim/state.js';
import { BUS_STOP, COMING } from '../sim/coming.js';
import { phase } from '../sim/world.js';
import { INK, PAL, lx } from '../art/sprites.js';
import { look } from '../art/cast.js';
import { drawChar } from '../art/figures.js';
import { lrect } from '../art/furniture.js';
import { SITE_THINGS } from '../art/site.js';
import { text3 } from '../art/rooms.js';
import { LIVED } from '../art/lived.js';
import { hooks } from '../core/hooks.js';

// The street behind the car park. The ground floor's car park is open at the
// back (art/floors.js): the sky, the city, and a low wall in front of them.
// Behind that wall a car goes by now and then, a bus, somebody on a bike; more
// of them in the morning and after four, few at night, and those with their
// lights on.
//
// Read off the stage's clock alone, never off a die (as render/roof.js does):
// what passes at a moment is the same whenever that moment is drawn, and the
// simulation never hears of it. In the game only (art/lived.js LIVED): the
// recorded pages and the director's are drawn without it.

/** The car park's open back in the ground floor's numbers: from x0 to x1,
 *  under the ceiling at `top`, over the wall at `wall`. Two lanes, the far one
 *  to the west; `slot` is the seconds one lane keeps for one passer. */
export const STREET = { floor: 'eg', x0: 520, x1: X_RIGHT, top: 44, wall: 104, slot: 14, lanes: [{ y: 109, dir: -1 }, { y: 113, dir: 1 }] };
/** What stands in front of the street, as the painter put it there: the two
 *  pillars and the last one, the building's corner (art/building.js), the
 *  street lamp's head and its pole, the boss's reserved sign. Lift B's steel is
 *  drawn over all of it (render/house.js drawHoist). */
export const IN_FRONT = [[596, 44, 12, 77], [756, 44, 12, 77], [900, 44, 6, 77], [860, 52, 10, 3], [866, 55, 2, 66], [672, 92, 26, 10]];

/** Who goes by, out of a hundred: a car (one in eight a taxi, now and then
 *  the police), the bus, a bike. */
const KINDS = [[60, 'car'], [68, 'taxi'], [71, 'police'], [84, 'bus'], [100, 'bike']];
export const LONG = { car: 66, taxi: 66, police: 66, bus: 112, bike: 26 };
/** Pixels a second: twelve to a metre. */
const SPEED = { car: [90, 125], taxi: [105, 125], police: [140, 160], bus: [55, 62], bike: [35, 41] };
// none in the boss's red (render/golfclub.js): one driving by as he leaves for
// the golf club looked like his car in two places
export const PAINT = ['#d07a2c', '#2f5f9e', '#e9ecef', '#3b4250', '#2f9e5b', '#7d848f', '#8a3a3a', '#1c1f2b'];

/** How busy the street is at minute `m`, as the share of slots with somebody
 *  in them: the way in, the way home, the day, the evening, the night. */
export function busy(m) {
  if ((m >= 420 && m < 540) || (m >= 960 && m < 1110)) return 0.75;
  if (m >= 540 && m < 960) return 0.4;
  if (m >= 1110 && m < 1320) return 0.3;
  return 0.12;
}

/** Who is in lane `i` at draw time `t`: kind, x, how long, which way, or null. */
export function passerIn(i, t, m = env.time) {
  const lane = STREET.lanes[i], S = STREET.slot, shift = t + i * S / 2, n = Math.floor(shift / S), key = `street${i}:${n}`;
  if (slotOf(key, 1000) >= busy(m) * 1000) return null;
  const roll = slotOf(key + 'k', 100), kind = KINDS.find(([to]) => roll < to)[1], long = LONG[kind];
  const [lo, hi] = SPEED[kind], v = lo + slotOf(key + 'v', hi - lo + 1), lasts = (STREET.x1 - STREET.x0 + long) / v;
  const room = Math.max(1, Math.floor((S - lasts) * 10)), u = shift - n * S - slotOf(key + 'o', room) / 10;
  if (u < 0 || u > lasts) return null;
  // of somebody on a bike behind the wall the dark leaves a head that glides by
  if (kind === 'bike' && phase(m) !== 'day') return null;
  const x = lane.dir > 0 ? STREET.x0 - long + u * v : STREET.x1 - u * v;
  return { kind, x, long, dir: lane.dir, y: lane.y, key, moved: u * v };
}
export const passers = t => (LIVED.on ? STREET.lanes.map((_, i) => (i === 1 && stopTaken(t) ? null : passerIn(i, t))).filter(Boolean) : []);
/** The near lane is the bus's while it lets Müller off (sim/coming.js), and
 *  stays free until whoever would be passing just then has gone by: a car
 *  popped up in the middle of the street as the bus drove off. */
const stop = { held: false };
function stopTaken(t) {
  if (COMING.on && COMING.way === 'bus' && (COMING.bus || clock - COMING.began < BUS_STOP.gone)) stop.held = true;
  else if (stop.held && !passerIn(1, t)) stop.held = false;
  return stop.held;
}

const facing = (x, w, dir) => (dx, y, rw, h, col) => lrect(Math.round(dir < 0 ? x + w - dx - rw : x + dx), Math.round(y), rw, h, col);
const wheel = (F, dx, y, r, turn) => {
  F(dx, y - 2 * r - 1, 2 * r + 1, 2 * r + 1, INK); F(dx + 2, y - 2 * r + 1, 2 * r - 3, 2 * r - 3, '#9aa3ad');
  F(dx + r + Math.round(Math.cos(turn) * (r - 2)), y - r + Math.round(Math.sin(turn) * (r - 2)), 1, 1, INK);
};
const night = () => phase(env.time) !== 'day';

// the city's bus, line 8, its windows lit at night
function bus(p) {
  const { x, y, dir } = p, F = facing(x, p.long, dir), lit = night(), pane = lit ? '#f6e7a8' : '#8fb3c8';
  F(0, y - 42, 112, 35, INK); F(1, y - 41, 110, 33, '#f2c94c'); F(1, y - 41, 110, 2, '#fbe7a0'); F(1, y - 18, 110, 3, '#2f5f9e');
  for (let i = 0; i < 6; i++) F(5 + i * 14, y - 36, 11, 11, pane);
  F(90, y - 33, 7, 21, INK); F(91, y - 32, 5, 19, pane); F(99, y - 36, 12, 14, '#8fb3c8');
  F(98, y - 41, 13, 5, INK);
  const sx = Math.round(dir < 0 ? x + 112 - 98 - 13 : x + 98);
  text3(lx, '8', sx + 5, y - 41, '#f2a23a');
  F(109, y - 15, 2, 4, '#f6e27a'); F(1, y - 15, 2, 4, '#d94141');
  for (const d of [12, 84]) wheel(F, d, y, 5, p.moved / 5);
  hooks.snowRide?.('bus', x, y, 112, dir);
  // at the stop, its door open
  if (p.opens) { F(90, y - 33, 7, 21, INK); F(91, y - 32, 2, 19, pane); F(94, y - 32, 2, 19, '#3b4250'); }
}
/** The bus with its left edge at `x` in the near lane, for the one that stops
 *  (render/coming.js). */
export const busAt = (x, dir, turn, opens) => bus({ x, y: STREET.lanes[1].y, dir, long: LONG.bus, moved: turn * 5, opens });

// somebody on a bike: the house's own figures, three of them who are not of the house
const RIDER = { pose: 'idle', prop: null, path: [], walkT: 0, blink: 0, red: 0, bob: 0, lift: 0, sit: true, visible: true, emote: null, talk: 0, jump: 0 };
export const RIDERS = ['rider1', 'rider2', 'rider3'];
export function dressRiders() {
  if (PAL.rider1) return;
  look('rider1', { hair: 'markus', torso: 'mueller', pal: { ...PAL.mueller, H: '#5a3a24', h: '#3e271b', J: '#e0453a', j: '#b8362d', W: '#f4f4ef', T: '#e0453a', P: '#2f3540', p: '#22272f', arm: '#e0453a', armF: '#b8362d' } });
  look('rider2', { hair: 'chantal', back: 'chantal', torso: 'gabi', pal: { ...PAL.gabi, H: '#c98a3a', h: '#a06a28', Q: '#c98a3a', q: '#a06a28', D: '#2f9e5b', d: '#247a46', T: '#f4f4ef', Y: '#f4f4ef', P: '#2f3b55', p: '#232c40', arm: '#2f9e5b', armF: '#247a46' } });
  look('rider3', { hair: 'kevin', torso: 'egon', pal: { ...PAL.egon, H: '#2a1f1a', h: '#1a1210', C: '#f2c230', c: '#c9a227', B: '#24324a', W: '#f2c230', J: '#f2c230', j: '#c9a227', P: '#24324a', p: '#1c2638', arm: '#f2c230', armF: '#c9a227' } });
}
function bike(p, t) {
  const { x, y, dir, key } = p, F = facing(x, p.long, dir);
  for (const d of [0, 15]) wheel(F, d, y, 5, p.moved / 5);
  F(5, y - 6, 12, 1, '#5c6474'); F(9, y - 13, 1, 7, '#5c6474'); F(17, y - 15, 1, 9, '#5c6474'); F(7, y - 14, 5, 1, INK); F(16, y - 16, 4, 1, INK);
  dressRiders();
  rideOn(RIDERS[slotOf(key + 'r', RIDERS.length)], Math.round(dir < 0 ? x + p.long - 10 : x + 10), y - 5, t, dir, key);
}
/** Somebody in the saddle at (x, y). */
export function rideOn(id, x, y, t, dir = -1, self = id) { drawChar({ ...RIDER, self, id, x, y, dir }, t); }

function drawPasser(p, t) {
  if (p.kind === 'bus') bus(p, t);
  else if (p.kind === 'bike') bike(p, t);
  else SITE_THINGS.car({ y: p.y, dir: p.dir, col: p.kind === 'taxi' ? '#f2e6c0' : p.kind === 'police' ? '#e9ecef' : PAINT[slotOf(p.key + 'c', PAINT.length)], roof: p.kind === 'car' ? null : p.kind }, Math.round(p.x), t);
  // at night the head lamps throw their light out ahead
  if (night() && p.kind !== 'bike') {
    const front = p.dir > 0 ? Math.round(p.x) + p.long : Math.round(p.x);
    for (let i = 0; i < 24; i++) lrect(p.dir > 0 ? front + i : front - i - 1, p.y - 16 - Math.floor(i / 6), 1, 4 + Math.floor(i / 3), `rgba(255,236,170,${(0.32 * (1 - i / 24)).toFixed(2)})`);
  }
}

/** The street's pictures for the ground floor's painter, behind everything
 *  that stands in the car park, and cut away where the wall, the pillars and
 *  the lamp stand in front of it. */
export function streetItems(f, t) {
  if (f !== STREET.floor) return [];
  const now = passers(t);
  if (!now.length) return [];
  return [[-1, () => clippedToStreet(() => { for (const p of now) drawPasser(p, t); })]];
}
/** Draws `f` as something on the street: behind the wall, the pillars, the
 *  lamp and the sign. */
export function clippedToStreet(f) {
  const { x0, x1, top, wall } = STREET;
  lx.save(); lx.beginPath(); lx.rect(x0, top, x1 - x0, wall - top);
  for (const [x, y, w, h] of IN_FRONT) lx.rect(x, y, w, Math.min(h, wall - y));
  lx.clip('evenodd');
  f();
  lx.restore();
}
/** Their head lamps for the light pass, at dusk and at night - inside the
 *  car park's open back (`box`): a car turning off behind the reception's wall
 *  had its glow shine through the wall into the reception. */
export function streetLights(t) {
  if (!night()) return [];
  const { x0, x1, top, wall } = STREET;
  return passers(t).filter(p => p.kind !== 'bike').map(p => ({ x: Math.round(p.dir > 0 ? p.x + p.long + 6 : p.x - 6), y: p.y - 14, r: 30, cut: 0.6, glow: 0.16, c: '255,236,170', box: [x0, top, x1, wall] }));
}
