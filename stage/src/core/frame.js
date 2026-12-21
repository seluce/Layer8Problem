// ---------- the frame being worked out ----------
// What is asked many times inside one frame and gives the same answer all
// through it may keep that answer while the frame lasts (traces/marks.js
// marksOn). A frame is a step of the house (sim/loop.js stepFrame) or a
// picture (render/live.js render); `n` counts the outermost ones, so a kept
// answer is never carried into the next. Outside a frame nothing is kept:
// whoever changes the state by hand between two questions (a bench) gets the
// answer to the state as it is.
export const FRAME = { depth: 0, n: 0 };
/** `f(arg)` as one frame, or as part of the frame it is called in. */
export function framed(f, arg) {
  if (!FRAME.depth++) FRAME.n++;
  try { return f(arg); } finally { FRAME.depth--; }
}
