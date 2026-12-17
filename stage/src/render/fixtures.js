import { hooks } from '../core/hooks.js';
import { FIXTURES } from '../art/fixtures.js';
import { replacedPieces, shownThings } from './marks.js';

// ---------- what always stands there, as long as nothing takes its place ----------
/** The fixtures of floor `f` that are there just now (art/fixtures.js): not
 *  while a scene plays the thing itself, nor while something needs its spot. */
export function fixturesOn(f) {
  const played = hooks.actThings?.(f) ?? [], props = new Set(played.map(th => th.p ?? th.k)), gone = replacedPieces();
  const left = new Set(shownThings().filter(m => m.a.floor === f).map(m => m.thing));
  const taken = ([x0, x1, y]) => played.some(th => Math.abs(th.y - y) < 3 && th.x > x0 && th.x < x1);
  return (FIXTURES[f] || []).filter(x => !x.off?.() && !gone.has(x.id) && !x.plays?.some(k => props.has(k)) && !x.gives?.some(k => props.has(k) || left.has(k)) && !(x.spot && taken(x.spot)));
}
/** As [depth, draw] for a floor's items: before everything else on the wall,
 *  or on the desk they name with `y`. */
export const FIXTURE_DEPTH = -2;
export const fixtureItems = (f, t) => fixturesOn(f).map(x => [x.y ?? FIXTURE_DEPTH, () => x.draw(x.x, t)]);
