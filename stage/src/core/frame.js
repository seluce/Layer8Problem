// ---------- the frame being worked out ----------
// What is asked many times inside one frame and gives the same answer all
// through it may keep that answer while the frame lasts (traces/marks.js
// marksOn). A frame is a step of the house (sim/loop.js stepFrame) or a
// picture (render/live.js render); `n` counts the outermost ones, so a kept
// answer is never carried into the next. Outside a frame nothing is kept:
// whoever changes the state by hand between two questions (a bench) gets the
// answer to the state as it is.
export const FRAME = { depth: 0, n: 0 };
// How soon the next picture may follow, in milliseconds (src/embed.js
// stageFrame). A monitor of 120 or 240 Hz asks two or four times as often as
// anybody can see in pixels this size: it gets every second or fourth. Of 60
// or 75 Hz none is left out, and what is left out lies evenly between the
// rest. `calm`: while nothing travels through the picture - people sit, talk
// and type - every second picture of 60 Hz does.
export const PACE = { least: 13, calm: 26 };
/** `f(arg)` as one frame, or as part of the frame it is called in. */
export function framed(f, arg) {
  if (!FRAME.depth++) FRAME.n++;
  try { return f(arg); } finally { FRAME.depth--; }
}
