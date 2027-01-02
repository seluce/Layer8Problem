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
// What a picture may cost, as the player set it (src/embed.js stageDetail).
// `wide`: the most pixels across it is drawn in, the browser makes it as wide
// as the window - a pixel of the house is several of the screen's either way,
// and past 2560 only the graphics card notices. `least`: see PACE. `gloss`:
// the shining floors and the light that spills (render/gloss.js). `dust`: what
// floats in the sun (render/sun.js). Measured on
// 22.12.2026 at the car park: a laptop's built-in graphics on a 4K screen,
// 26 pictures a second in full 4K and 31 in light; no graphics card at all,
// 13 and 26.
export const DETAILS = { full: { wide: 2560, least: PACE.least, gloss: true, dust: true }, light: { wide: 1280, least: PACE.calm, gloss: false, dust: false } };
export const DETAIL = { ...DETAILS.full };
/** `f(arg)` as one frame, or as part of the frame it is called in. */
export function framed(f, arg) {
  if (!FRAME.depth++) FRAME.n++;
  try { return f(arg); } finally { FRAME.depth--; }
}
