// The town as a window shows it.
//
// Every window of the house painted the same twelve houses at first, from the
// canteen to the boss's office. There is one town now, laid out along the
// house, and a window shows its own stretch of it: how far along the house it
// is decides which houses stand there and which of their sides one sees, and
// the floor decides from how high. Downstairs the houses behind the courtyard
// reach up the pane; from the first floor one sees the street along its foot,
// and from the fifth one looks down on the roofs and over them to the next
// quarter.
import { rng } from '../core/util.js';
import { mix } from './sprites.js';
import { STREET_TREE } from './trees.js';

/** How many storeys up a floor's windows are. */
export const UP = { eg: 0, og1: 1, og2: 2, og3: 3, og4: 4, og5: 5 };
/** The eye is always level with the same line of the pane, whatever the floor. */
export const EYE_LINE = 12;
/** The middle of the house: left of it one sees the houses' right sides. */
const MIDDLE = 450;
// Two rows: `per` is what a storey measures there in pixels, `along` how far
// the row moves past when one walks a pixel along the house. The one across
// the street moves more, as it does behind any window.
const NEAR = { per: 2.7, along: 0.42, seed: 61, w: [5, 5], h: [2, 4.4], gap: 0.35 };
const FAR = { per: 1.05, along: 0.14, seed: 83, w: [3, 5], h: [2.5, 6], gap: 0.2 };
/** The one everybody knows: the television tower, in the far row. */
export const TOWER = 44;
/** The trees along the near side of the street, laid out once: how far along
 *  the row, and which of the three shapes. */
const ALLEY = (() => { const r = rng(97), out = []; for (let u = -34; u < 520; u += 13 + Math.floor(r() * 15)) out.push({ u, kind: Math.floor(r() * 3) }); return out; })();
/** A crown from low down, left to right, as [dx, dy, w, h, lit]. */
const CROWNS = [
  [[-1, -7, 3, 1, 0], [-2, -6, 5, 3, 0], [-1, -3, 3, 1, 0], [-1, -7, 2, 1, 1], [-2, -6, 2, 1, 1]],
  [[-1, -6, 2, 1, 0], [-2, -5, 4, 2, 0], [-1, -3, 3, 1, 0], [-1, -6, 1, 1, 1], [-2, -5, 1, 1, 1]],
  [[0, -7, 1, 1, 1], [-1, -6, 3, 4, 0], [-1, -6, 1, 2, 1]]
];

/** A row's houses, laid out once: left edge, width, height in storeys, tint. */
function layOut({ seed, w, h, gap }) {
  const r = rng(seed), out = [];
  for (let u = -40; u < 520;) {
    const wide = w[0] + Math.floor(r() * w[1]), tall = h[0] + r() * h[1];
    out.push({ u, w: wide, h: tall, tint: r() > 0.5 ? 0 : 1, seed: Math.floor(r() * 1e6) });
    u += wide + (r() < gap ? 1 : 0);
  }
  return out;
}
const ROWS = { near: layOut(NEAR), far: layOut(FAR) };

/**
 * Paints the town into a pane.
 * @param paint  a painter of rectangles (R, lrect)
 * @param pane   { x, y, w, h } where the glass is painted; `line` moves the
 *               eye's line for a pane that begins at another height, and
 *               `foot` is where the houses stand when something hides the
 *               street: downstairs the courtyard's wall
 * @param at     { floor, x } which floor, and where along the house
 * @param look   { ph, city, sky } the hour, and the colours of the hour;
 *               `snow`, what lies on the roofs and its shade, if any does;
 *               `trees`, what the trees wear (sim/season.js), if it has a season
 */
export function town(paint, pane, at, look) {
  const { ph, city, sky, snow, trees } = look, eye = (UP[at.floor] ?? 2) + 0.6, haze = sky[sky.length - 1], bottom = pane.y + pane.h;
  const clip = (x, y, w, h, col) => { const a = Math.max(x, pane.x), b = Math.min(x + w, pane.x + pane.w), t = Math.max(y, pane.y), u = Math.min(y + h, bottom); if (b > a && u > t) paint(a, t, b - a, u - t, col); };
  const line = pane.line ?? pane.y + EYE_LINE, turn = Math.max(-1, Math.min(1, (at.x - MIDDLE) / 300));
  // the ground, under everything: what is left between the houses down there
  const ground = mix(city[1], '#20242c', 0.35);
  clip(pane.x, line + 1, pane.w, bottom - line - 1, mix(city[1], haze, 0.35));
  const row = (houses, { per, along }, far) => {
    const from = Math.round(at.x * along), foot = pane.foot ?? line + Math.round(eye * per);
    for (const q of houses) {
      const x = pane.x + q.u - from;
      if (x >= pane.x + pane.w || x + q.w <= pane.x) continue;
      const top = line + Math.round((eye - q.h) * per), body = far ? mix(city[q.tint], haze, 0.5) : city[q.tint];
      clip(x, top, q.w, Math.max(1, foot - top), body);
      if (far && snow) clip(x, top, q.w, 1, mix(snow[0], haze, 0.35));
      if (far) { if (ph !== 'day') { const r = rng(q.seed); for (let y = top + 1; y < foot; y += 2) if (r() > 0.6) clip(x + 1 + Math.floor(r() * Math.max(1, q.w - 2)), y, 1, 1, mix(ph === 'night' ? '#c9a85a' : '#f2c27a', body, 0.35)); } continue; }
      // the side one sees, turned away from the light
      const side = Math.min(2, Math.round(Math.abs(turn) * 2.4)), left = turn > 0;
      if (side && q.w > 4) clip(left ? x : x + q.w - side, top, side, foot - top, mix(body, '#10141f', 0.28));
      // the roof, as much of it as the height lets one see
      const roof = Math.min(3, Math.round((eye - q.h) * 0.9));
      if (snow) clip(x, top, q.w, 1, snow[1]);
      if (roof <= 0 && snow) clip(x, top - 1, q.w, 1, snow[0]);
      if (roof > 0) { clip(x, top - roof, q.w, roof, snow ? snow[0] : mix(body, ph === 'day' ? '#ffffff' : haze, ph === 'day' ? 0.3 : 0.22)); if (q.seed % 3 === 0 && q.w > 5) clip(x + 1 + q.seed % (q.w - 3), top - roof, 2, 1, mix(body, '#10141f', 0.3)); }
      // its windows
      const r = rng(q.seed), a = x + 1 + (left ? side : 0), b = x + q.w - 1 - (left ? 0 : side);
      for (let y = top + 1; y < foot - 1; y += 3) for (let xx = a; xx < b; xx += 2) {
        const lit = r();
        if (ph === 'night' && lit > 0.5) clip(xx, y, 1, 1, lit > 0.85 ? '#f6d98a' : '#c9a85a');
        else if (ph === 'evening' && lit > 0.72) clip(xx, y, 1, 1, '#f2c27a');
        else if (ph === 'day' && lit > 0.3) clip(xx, y, 1, 1, mix(body, '#24324a', 0.22));
      }
    }
    return foot;
  };
  row(ROWS.far, FAR, true);
  const tx = pane.x + TOWER - Math.round(at.x * FAR.along);
  { const top = line + Math.round((eye - 11.5) * FAR.per), foot = pane.foot ?? line + Math.round(eye * FAR.per), col = mix(city[1], haze, 0.3); clip(tx, top, 1, foot - top, col); clip(tx - 1, top + 3, 3, 2, col); if (ph !== 'day') clip(tx, top, 1, 1, '#d94141'); }
  const foot = row(ROWS.near, NEAR, false);
  // the trees before the houses, in what the time of the year has them wear
  if (trees) {
    const from = Math.round(at.x * NEAR.along), far = { day: 0.14, evening: 0.55, night: 0.82 }[ph], hue = c => mix(c, city[1], far), worn = STREET_TREE[trees], bark = hue('#4a382c');
    for (const { u, kind } of ALLEY) {
      const x = pane.x + u - from;
      clip(x, foot - 3, 1, 3, bark);
      if (worn) for (const [dx, dy, w, h, lit] of CROWNS[kind]) clip(x + dx, foot + dy, w, h, hue(worn[lit]));
      else { clip(x, foot - 5, 1, 2, bark); clip(x - 1, foot - 5, 1, 1, bark); clip(x + 1, foot - 4, 1, 1, bark); if (snow) clip(x - 1, foot - 6, 2, 1, snow[1]); }
    }
  }
  // the street, seen from low down: the pavement, the road and its line
  if (foot < bottom) { clip(pane.x, foot, pane.w, 1, snow ? snow[0] : mix(city[0], haze, 0.4)); clip(pane.x, foot + 1, pane.w, bottom - foot - 1, snow ? mix(ground, snow[1], 0.35) : ground); if (foot + 3 < bottom) for (let x = pane.x - Math.round(at.x * 0.7) % 6; x < pane.x + pane.w; x += 6) clip(x, foot + 3, 3, 1, mix(ground, '#ffffff', 0.35)); }
}
