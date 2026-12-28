import { CH, clock } from '../sim/state.js';
import { GALA } from '../sim/gala.js';
import { SCENE } from '../sim/scene.js';
import { given, has } from '../week/calendar.js';
import { drawEmote, heldBy, poseOf } from '../art/figures.js';
import { INK } from '../art/sprites.js';
import { lrect } from '../art/furniture.js';
import { DUCKLING, DUCK_SIZE, PLANE_SIZE, WITHERED, drawCan, drawDuck, drawDuckling, drawHubert, drawPlane, drawPuddle, drawWater } from '../art/finds.js';
import { HUBERT, HUBERT_AT, PUDDLE, dryNow, grownNow, hubertIs, isCaredFor, pouring, ranOver, soilWet, thirsty } from '../sim/hubert.js';
import { LADDER_IT, PLANE, PLANE_LIES, ladderStands, planeInAir } from '../sim/paperplane.js';
import { DUCKLINGS, duckNow, haveDucklings } from '../sim/duck.js';
import { drawBall } from '../art/desk.js';
import { BOSS_RED } from './golfclub.js';
import { pokedNow } from './pokes.js';

// Hubert, the paper plane and the rubber duck in the picture (sim/hubert.js,
// sim/paperplane.js, sim/duck.js), and what a click finds of them. In the game
// only, through hooks src/embed.js sets.

const since = id => { const p = pokedNow(id); return p ? clock - p.at : Infinity; };

// ---------- Hubert ----------
/** Drawn in place of the ficus of the traces (render/traces/sq_plant_1.js)
 *  while he is himself; false when a decision has made something else of him. */
export function hubert() {
  if (hubertIs() !== 'own') return false;
  const { x, y } = HUBERT_AT, dry = dryNow(), a = since('hubert');
  drawHubert(x, y, { dry, grow: grownNow(), turn: Math.round(HUBERT.turn * 2), shake: a < 0.5 && Math.floor(a * 14) % 2 === 0, tag: isCaredFor(), wet: soilWet(), note: !isCaredFor() && !has('path_plant_donut') && SCENE.id !== 'sq_plant_1' });
  // the doughnut in his pot (sq_plant_1, answer 0)
  if (has('path_plant_donut') || given('sq_plant_1') === 0) lrect(x - 3, y - 9, 3, 1, '#f08fb8');
  // a drop over his head until somebody comes with the can
  if (thirsty() !== null) drawEmote(x + 1, y - 34 - Math.min(8, grownNow()), 'sweat', thirsty());
  if (ranOver()) drawPuddle(x, y, Math.min(1, (clock - HUBERT.over) * 2.5) * Math.min(1, (HUBERT.over + PUDDLE - clock) / 1.5));
  return true;
}
const CAN_AT = { x: HUBERT_AT.x - 17, y: HUBERT_AT.y - 29 }, SPOUT = { x: 17, y: -13 };
/** The water out of whoever's can: Müller's over Hubert, Egon's over the
 *  plastic plant (lives/egon.js plastic). */
const waters = c => c?.visible && !c.off && !c.path.length && heldBy(c) === 'wateringcan' && poseOf(c) === 'inspect';

// ---------- the plane ----------
function ladder() {
  const { x, y, top } = LADDER_IT;
  for (const dx of [-5, 4]) { lrect(x + dx, top, 2, y - top, INK); lrect(x + dx, top + 1, 1, y - top - 2, '#c9a14a'); }
  for (let r = top + 4; r < y - 2; r += 5) lrect(x - 3, r, 7, 1, '#c9a14a');
}
const wobble = () => { const a = since('paperplane'); return a < 0.9 ? Math.round(Math.sin(a * 20) * 1.4 * (1 - a / 0.9)) : 0; };
/** On the roof of the boss's car, wherever that goes (art/furniture.js car). */
export function planeOnCar(x, y, body) { if (PLANE.at === 'car' && body === BOSS_RED) drawPlane('flat', x + PLANE_LIES.car.dx + wobble(), y + PLANE_LIES.car.dy); }
/** The right half of the IT office's window swung open, while it goes out through it. */
export function sash() { lrect(797, 66, 9, 27, INK); lrect(798, 67, 7, 25, '#f4f7fa'); lrect(800, 70, 3, 19, '#a9cbe0'); lrect(801, 70, 1, 19, '#c9e2f0'); }
/** The ball Kevin gets it down with on Friday, on its way up from his hand. */
const BALL = { secs: 0.3, from: [610, 94], to: [616, 54] };

// ---------- the duck ----------
const HOP = 0.55, NEAR_WALL = 2;
/** How far off the ground a thing of rubber is, `a` seconds after a squeeze. */
const hop = (a, high) => (a > 0.16 && a < HOP ? Math.round(high * 4 * ((a - 0.16) / (HOP - 0.16)) * (1 - (a - 0.16) / (HOP - 0.16))) : 0);

/** What of them is on floor `f`, as [depth, draw]. */
export function findItems(f, t) {
  const items = [], q = duckNow();
  if (q?.floor === f) {
    const a = since('duck'), bob = q.afloat && Math.sin(t * 2.1) > 0.4 ? 1 : 0;
    items.push([q.depth ?? NEAR_WALL, () => drawDuck(q.x + (q.afloat ? Math.round(Math.sin(t * 0.7)) : 0), q.y + bob - hop(a, 6), { squashed: a < 0.16 && !q.afloat, afloat: q.afloat })]);
  }
  const fly = planeInAir();
  if (fly?.floor === f) items.push([fly.floor === 'eg' ? 300 : 700, () => drawPlane(fly.far ? 'far' : 'air', fly.x, fly.y, fly.flip)]);
  if (f === 'eg' && PLANE.at === 'ground' && !GALA.on) items.push([PLANE_LIES.ground.y + PLANE_SIZE.h, () => drawPlane('flat', PLANE_LIES.ground.x + wobble(), PLANE_LIES.ground.y)]);
  if (f !== 'og2') return items;
  if (PLANE.at === 'lamp') items.push([700, () => drawPlane('stuck', PLANE_LIES.lamp.x + wobble(), PLANE_LIES.lamp.y)]);
  if (PLANE.fly?.way === 'out' && PLANE.fly.t < BALL.secs) { const k = PLANE.fly.t / BALL.secs; items.push([700, () => drawBall(Math.round(BALL.from[0] + (BALL.to[0] - BALL.from[0]) * k), Math.round(BALL.from[1] + (BALL.to[1] - BALL.from[1]) * k), 'paper', false, 0)]); }
  if (PLANE.fly && PLANE.fly.way !== 'up' && PLANE.fly.way !== 'down') items.push([NEAR_WALL, sash]);
  if (ladderStands()) items.push([LADDER_IT.y - 0.5, ladder]);
  if (haveDucklings()) DUCKLINGS.x.forEach((x, i) => { const a = since('ducklings') - i * 0.12; items.push([NEAR_WALL, () => drawDuckling(x, DUCKLINGS.y - hop(a, 4))]); });
  // whoever has a can in hand and pours; nobody has: it pours by itself
  for (const c of [CH.mueller, CH.egon]) if (waters(c)) items.push([c.y + 0.6, () => drawWater(Math.round(c.x) + c.dir * SPOUT.x, Math.round(c.y) + SPOUT.y, Math.round(c.y) - 8, t)]);
  if (pouring() && HUBERT.hand === 'none') items.push([HUBERT_AT.y + 1.5, () => { drawCan(CAN_AT.x, CAN_AT.y); drawWater(CAN_AT.x + 10, CAN_AT.y + 3, HUBERT_AT.y - 9, t); }]);
  return items;
}
/** What of them stands in people's way (render/marks.js thingBlocks). */
export const findBlocks = f => (f === 'og2' && ladderStands() ? [[LADDER_IT.x - 6, LADDER_IT.x + 6, LADDER_IT.y - 3, LADDER_IT.y]] : []);

// ---------- what a click finds ----------
/** For render/pokes.js: `on(floor)` as there, `parked` whether the boss's car
 *  stands in its place. */
export function findThings(on, parked) {
  const list = [], add = (id, floor, box, more = {}) => list.push({ id, kind: id, floor, box, x: (box[0] + box[2]) / 2, ...more });
  if (on(HUBERT_AT.floor)) {
    const is = hubertIs(), { x, y } = HUBERT_AT, up = is === 'own' ? 36 + (dryNow() < WITHERED ? grownNow() : 0) : is === 'tree' ? 78 : is === 'bare' ? 38 : 20;
    if (is !== 'gone') add('hubert', 'og2', [x - 15, y - up, x + 16, y]);
  }
  const { w, h } = PLANE_SIZE, { lamp, car, ground } = PLANE_LIES;
  if (on('og2') && PLANE.at === 'lamp') add('paperplane', 'og2', [lamp.x, lamp.y - 2, lamp.x + w, lamp.y + h]);
  if (on('eg') && !GALA.on) {
    if (PLANE.at === 'car' && parked) add('paperplane', 'eg', [parked.x + car.dx, parked.y + car.dy, parked.x + car.dx + w, parked.y + car.dy + 6]);
    if (PLANE.at === 'ground') add('paperplane', 'eg', [ground.x, ground.y, ground.x + w, ground.y + 6]);
  }
  const q = duckNow();
  if (q && on(q.floor)) add('duck', q.floor, [q.x - DUCK_SIZE.w / 2, q.y - DUCK_SIZE.h, q.x + DUCK_SIZE.w / 2, q.y]);
  if (on('og2') && haveDucklings()) add('ducklings', 'og2', [DUCKLINGS.x[0] - 2, DUCKLINGS.y - DUCKLING.h, DUCKLINGS.x.at(-1) + 3, DUCKLINGS.y]);
  return list;
}
