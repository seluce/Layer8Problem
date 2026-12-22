import { inBlock, blocksOn, FRONT, WALL } from './ways.js';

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

/** `byFloor` is [[floor, figures]]: everybody seen there, seated or not. */
export function stepAside(dt, byFloor) {
  const s = ASIDE_PACE * dt, ease = (v, to) => (Math.abs(to - v) <= s ? to : v + Math.sign(to - v) * s);
  for (const [floor, people] of byFloor) {
    const blocks = blocksOn(floor), still = people.filter(p => !p.path.length), going = people.filter(p => p.path.length);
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
      p.ax = ease(p.ax || 0, Math.max(-ASIDE_BODY, Math.min(ASIDE_BODY, p.toX)));
      p.ay = ease(p.ay || 0, p.toY);
    }
  }
}
