import { tx } from '../core/text.js';
import { hooks } from '../core/hooks.js';
import { CH, clock, env } from '../sim/state.js';
import { peopleOn } from './ears.js';
import { FLOORS } from '../sim/places.js';
import { LINE, SICK_DESKS, SNEEZE, TEA, blessingNow, hankiesNow, isSick, linePieces, sickNow, sneezedAgo, teaOut } from '../sim/cold.js';
import { SCARVES, drawHanky, drawLine, drawNose, drawSaying, drawSpray, drawTea, drawTissues } from '../art/cold.js';
import { scarfIn } from './marks.js';

// The cold in the picture (sim/cold.js): on whoever has it, on their desks and
// beside them, Frau Elster's line, Gabi's tea, and what Müller says. In the
// game only, through hooks src/embed.js sets.

/** Drawn over a figure (render/marks.js deco), in its own numbers. */
export function coldFace(c, hl, ht, x, U, dressed) {
  if (!isSick(c.id)) return;
  drawNose(hl, ht);
  if (!dressed) scarfIn(x, U, ...SCARVES[c.id]);
}

/** What a decision left on or beside a desk, by the thing's name: the box or
 *  the handkerchief there makes way (tools/bench/cold.test.mjs). */
export const COLD_YIELDS = { kevin: ['kevinPile'], line: ['logStacks'], tea: ['cakeWhole', 'cakeCut'] };
const shows = names => (names ?? []).some(k => hooks.thingShown?.(k));
const played = (f, x, y) => (hooks.actThings?.(f) ?? []).some(th => Math.abs(th.x - x) < 16 && Math.abs(th.y - y) < 26);

/** What of it is on floor `f`, as [depth, draw]. */
export function coldItems(f, t) {
  const items = [], sick = sickNow();
  if (!sick.length) return items;
  for (const id of sick) {
    const d = SICK_DESKS[id];
    if (d.floor !== f) continue;
    const [bx, by] = d.box;
    if (!shows(COLD_YIELDS[id]) && !played(f, bx + 4, by)) items.push([d.depth, () => drawTissues(bx, by)]);
    d.lies.slice(0, hankiesNow()).forEach(([x, y], i) => { if (!shows(COLD_YIELDS[`${id}${i}`]) && !played(f, x, y)) items.push([y + 1, () => drawHanky(x, y)]); });
  }
  if (f === LINE.floor) { const n = shows(COLD_YIELDS.line) ? 0 : linePieces(); if (n) items.push([1, () => drawLine(LINE.x, LINE.y, n)]); }
  if (f === TEA.floor && teaOut() && !shows(COLD_YIELDS.tea)) items.push([700, () => { for (const [x, y] of TEA.cups) drawTea(x, y, t, env.time < TEA.hot); }]);
  const [from, until] = SNEEZE.sprays;
  for (const p of peopleOn(f)) {
    const a = sick.includes(p.id) ? sneezedAgo(p.id) : Infinity, dir = p.dir || 1;
    if (a >= from && a < until) items.push([690, () => drawSpray(Math.round(p.x) + dir * 6, Math.round(p.y) - (p.sit ? 25 : 29), dir, (a - from) / (until - from))]);
  }
  const b = blessingNow();
  if (b) items.push(...saying(b, f));
  return items;
}
const SAID_NEAR = 74;
/** Over Müller if he is on the floor of whoever sneezed, else out of the
 *  ceiling or the floor there, from where he is. */
function saying({ id, here }, f) {
  const p = peopleOn(f).find(q => q.id === id);
  if (!p) return [];
  const words = tx('cold.bless'), m = CH.mueller;
  // far off on the same floor it is said from his side, or nobody reads it
  if (here && m.visible && !m.off) return [[710, () => drawSaying(words, Math.max(p.x - SAID_NEAR, Math.min(p.x + SAID_NEAR, m.x)), m.y - 42)]];
  const below = FLOORS.indexOf(f) > FLOORS.indexOf('og2');
  return [[710, () => drawSaying(words, p.x + (p.dir || 1) * 34, below ? 66 : 152, below ? -1 : 1)]];
}
