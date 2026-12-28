// How far a figure has walked since it set off, as the frames of its walk
// count it (art/figures.js walkFrame). The simulation counts, the picture reads.
//
// The count is kept BESIDE the figure and not on it. The day's record
// (tools/bench/run-day.mjs) takes a checksum of the world, and the world holds
// whole figures (W.gossip keeps two of them): a field more on a figure and
// every recorded day would read as changed, although nobody stands anywhere
// else. How the legs are drawn is the picture's business.
export const STRIDES = new WeakMap();

/** The ground one step covers: one for every pixel the figure moves ACROSS the
 *  screen, so the legs advance exactly when the picture does, and a share of
 *  the way it goes up or down the floor, where there is no foot to keep in
 *  place. Against the way it faces, a figure steps backwards. */
export const STRIDE_DEEP = 0.6;
export function strideOf(fromX, fromY, x, y, dir) {
  const across = Math.round(x) - Math.round(fromX);
  return (Math.abs(across) + Math.abs(y - fromY) * STRIDE_DEEP) * (across && Math.sign(across) !== dir ? -1 : 1);
}

/** A walk begins on a passing frame, the legs together (art/figures.js walkFrame). */
export const WALK_START = 4;

export const strideSoFar = c => STRIDES.get(c) || 0;
/** After a step: the figure has come from there to where it is now. */
export function countStride(c, fromX, fromY) { STRIDES.set(c, strideSoFar(c) + strideOf(fromX, fromY, c.x, c.y, c.dir)); }
/** Standing: the next walk begins from the start. */
export function endStride(c) { STRIDES.delete(c); }
/** For a picture of one frame, and for the benches. */
export function putStride(c, n) { STRIDES.set(c, n); return c; }
