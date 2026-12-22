import { inBlock, blocksOn, FRONT, WALL, sitsAtEnd } from './ways.js';
import { SCENE, ofScene, scenePlaces } from './scene.js';
import { GALA } from './gala.js';
import { roomAt } from './places.js';
import { WW } from './world.js';

// Nobody walks through anybody. The paths know the furniture (sim/ways.js)
// and nothing of each other, so two who met in the corridor went through one
// another, and two at the same spot stood inside one another.
//
// Drawing only: a figure keeps the point the simulation gives it and is shown
// a few pixels beside it (`ax`, `ay`, read by art/figures.js and by whoever
// sorts by depth). So nothing here can change a day, and the director page,
// which never calls it, shows what it always showed. Called once a frame by
// src/embed.js with everybody who is on a floor.
//
// Who is on the way gives way: in front of whoever stands or sits, behind
// them where a desk is in the way. Of two who meet, the one who walks to the
// right takes the front, like two lanes; of two who walk together one walks
// in front. Two who stand too close take half a step apart.
export const ASIDE_LOOK = 26;      // how far ahead somebody on the way looks
export const ASIDE_DEEP = 7;       // how far apart two lanes are
export const ASIDE_BODY = 14;      // how wide somebody who stands is
export const ASIDE_PACE = 30;      // pixels a second

/** Whether somebody may be shown there: on the floor and in nothing. */
const free = (list, x, y) => y > WALL && y < FRONT && !list.some(b => inBlock(b, x, y));
// the lanes tried in turn: the own one, in front, behind, further out
const LANES = [0, 1, -1, 2, -2].map(k => k * ASIDE_DEEP);

// ---------- beside a scene ----------
// The house lives on while a scene is told, and somebody whose errand ends
// among its people stopped there: Egon at the rack, between Müller and the
// azubi who was stuck under it. Whoever means to stop among them waits beside
// them instead and looks on - in the picture only, their day has them where it
// has them - and is let go the moment they walk on. The crowd of the gala has
// a way of its own (sim/scene.js makeRoom).
export const WAIT_BESIDE = 28;            // from the outermost of the scene
export const WAIT_NEAR = 16;              // this close beside them is among them
export const WAIT_BETWEEN = 90;           // two of the scene no further apart are one group
export const WAIT_DEEP = [-10, 28];       // how far behind and before them the spot counts
export const WAIT_LATE = 6;               // past the spot by more than this, nobody is moved back to it
const WAIT_STEPS = [0, 1, 2, 3, 4].map(k => k * 12);
/** The groups the people of the scene stand in: [x0, x1, y0, y1]. */
export function sceneGroups(floor) {
  const out = [];
  for (const q of scenePlaces(floor).sort((a, b) => a.x - b.x)) {
    const g = out.at(-1);
    if (g && q.x - g[1] <= WAIT_BETWEEN) { g[1] = q.x; g[2] = Math.min(g[2], q.y); g[3] = Math.max(g[3], q.y); } else out.push([q.x, q.x, q.y, q.y]);
  }
  return out;
}
const among = ([x0, x1, y0, y1], q) => q.x > x0 - WAIT_NEAR && q.x < x1 + WAIT_NEAR && q.y > y0 + WAIT_DEEP[0] && q.y < y1 + WAIT_DEEP[1];
/** Whether they are on the way to a chair: those they sit down in. */
const toSeat = p => p.path.length > 0 && (sitsAtEnd(p) || sitsAtEnd({ plan: p.act?.steps }));
const waiting = new WeakMap();            // who waits: { of, x, y, side }
let told = null;                          // the scene the last frame saw
/** Has everybody who means to stop among the scene's people wait beside them. */
function waitBeside(floor, people, blocks, fresh) {
  const groups = SCENE.id && !GALA.on ? sceneGroups(floor) : [];
  for (const p of people) {
    let w = waiting.get(p);
    const end = p.path.at(-1) ?? p, g = p.sit || ofScene(p) || toSeat(p) ? null : groups.find(o => among(o, end));
    // walking on, they are let go: the way they came once they are past their spot
    if (!g || w?.of !== SCENE.empty) {
      if (!w || w.of !== SCENE.empty || p.sit || !p.path.length || (end.x - w.x) * w.side < 0 || (p.x - w.x) * w.side >= 0) { waiting.delete(p); w = null; }
      if (!g) { p.onlooks = w ? -w.side : 0; continue; }
    }
    if (!w) {
      const mid = (g[0] + g[1]) / 2, near = p.x < mid ? -1 : 1, came = p.path.length && !(fresh && among(g, p));
      const spot = side => WAIT_STEPS.map(k => (side < 0 ? g[0] : g[1]) + side * (WAIT_BESIDE + k)).find(x => x > 14 && x < WW - 14 && roomAt(floor, x) === roomAt(floor, end.x) && free(blocks, x, p.y)
        && !groups.some(o => among(o, { x, y: p.y })) && !people.some(o => o !== p && Math.abs((waiting.get(o)?.x ?? o.x) - x) < ASIDE_BODY && Math.abs(o.y - p.y) < ASIDE_DEEP && (o.onlooks || !o.path.length)));
      // who comes in on foot waits on the side they come from, once they are there
      if (came || fresh) for (const side of came ? [near] : [near, -near]) { const x = spot(side); if (x !== undefined) { w = { of: SCENE.empty, x, y: p.y + (fresh ? 0 : p.ay || 0), side }; break; } }
      if (!w || (came && ((p.x - w.x) * w.side > 0 || (w.x - p.x) * w.side > WAIT_LATE))) { p.onlooks = 0; continue; }
      waiting.set(p, w);
    }
    p.onlooks = -w.side;
  }
}

/** `byFloor` is [[floor, figures]]: everybody seen there, seated or not.
 *  `dark`: the picture is, so nobody is seen to move over. */
export function stepAside(dt, byFloor, dark = false) {
  const fresh = !!SCENE.id && told !== SCENE.empty, jump = dark || fresh;
  told = SCENE.empty;
  const s = ASIDE_PACE * dt, ease = (v, to) => (Math.abs(to - v) <= s ? to : v + Math.sign(to - v) * s);
  for (const [floor, people] of byFloor) {
    const blocks = blocksOn(floor);
    waitBeside(floor, people, blocks, fresh);
    const still = people.filter(p => !p.path.length && !p.onlooks), going = people.filter(p => p.path.length && !p.onlooks);
    for (const p of people) { p.toX = 0; p.toY = 0; }
    // both seated is how the furniture has them
    for (let i = 0; i < still.length; i++) for (let j = i + 1; j < still.length; j++) {
      const a = still[i], b = still[j], dx = b.x - a.x, gap = ASIDE_BODY - Math.abs(dx);
      if (gap <= 0 || Math.abs(b.y - a.y) >= ASIDE_DEEP || (a.sit && b.sit)) continue;
      const side = dx < 0 ? -1 : 1, share = a.sit || b.sit ? gap : gap / 2;
      if (!a.sit) a.toX -= side * share;
      if (!b.sit) b.toX += side * share;
    }
    // who walks to the left keeps their lane, who walks to the right moves out
    const placed = still.slice();
    for (const p of going.sort((a, b) => a.dir - b.dir)) {
      const near = placed.filter(o => Math.abs(o.x - p.x) < ASIDE_LOOK);
      const clear = k => !near.some(o => Math.abs(o.y + o.toY - p.y - k) < ASIDE_DEEP - 1);
      // a lane free here and a step further on, and the way to it free too:
      // the shift eases there and back slower than somebody walks, and the
      // lane behind the reception's counter by the lift was reached through it
      const ahead = p.x + (Math.sign(p.path[0].x - p.x) || p.dir || 1) * ASIDE_BODY;
      const open = k => [k / 2, k].every(j => free(blocks, p.x, p.y + j) && free(blocks, ahead, p.y + j));
      if (near.length && !clear(0)) p.toY = LANES.find(k => clear(k) && open(k)) ?? 0;
      placed.push(p);
    }
    for (const p of people) {
      // whoever waits stands still, wherever their day has got to meanwhile
      if (p.onlooks) { const w = waiting.get(p); p.strolls = 0; p.ax = w.x - p.x; p.ay = w.y - p.y; continue; }
      if (jump) { p.strolls = 0; p.ax = Math.max(-ASIDE_BODY, Math.min(ASIDE_BODY, p.toX)); p.ay = p.toY; continue; }
      const was = p.ax || 0;
      p.ax = ease(was, Math.max(-ASIDE_BODY, Math.min(ASIDE_BODY, p.toX)));
      p.ay = ease(p.ay || 0, p.toY);
      // who stands already where their day has them, and waited somewhere else
      // until now, walks the rest of the way: a figure that stands does not slide
      p.strolls = !p.path.length && !p.sit && Math.abs(was) > ASIDE_BODY ? Math.sign(p.ax - was) : 0;
    }
  }
}
