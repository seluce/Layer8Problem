import { hooks } from './core/hooks.js';
import { lang, setLang } from './core/text.js';
import { clock, env } from './sim/state.js';
import { stepFrame } from './sim/loop.js';
import { advance, endDay, event, idle, mail, radio, startDay } from './stage.js';
import { attach, render, resize, setCam } from './render/live.js';
import { TRACE_DRAWING } from './render/traces.js';
import { VIEWS, director, updateView } from './render/camera.js';

// The stage inside the game. The game loads this module and nothing else of
// the stage (src/engine/stage_bridge.js in the repository): what main.js does
// for the director page, without its buttons, its log and its sliders.
//
// mountStage() hands over the canvas, playStage() runs or stops the frames.
// What the day needs - startDay(), advance(), event(), mail() - is stage.js's,
// handed on unchanged in `gameStage`. Whatever main.js registers for the
// picture has to be registered here too, or the game shows less than the
// page: tools/bench/stage.test.mjs holds the two entries together.
//
// The names below are the stage's alone on purpose: tools/reimport.py takes a
// top-level name that another module also uses for an import.

export const gameStage = { startDay, advance, endDay, event, mail, radio, idle };

let stageCanvas = null, stageRunning = false, stageLast = 0, stageFrameId = 0, stageWatch = null;

/** Draw on `canvas` from now on. Once per page; the canvas stays the stage's. */
export function mountStage(canvas) {
  if (stageCanvas === canvas) return;
  Object.assign(hooks, TRACE_DRAWING);
  attach(canvas);
  stageCanvas = canvas;
  stageWatch?.disconnect();
  // the terminal changes size with the window and with the phone beside it
  stageWatch = new ResizeObserver(() => resize());
  stageWatch.observe(canvas);
  setCam(...VIEWS.all, 2.5, true); director.hold = 4;
}

/** Run the frames, or stop them: a stage switched off costs nothing. */
export function playStage(on) {
  if (on === stageRunning || !stageCanvas) return;
  stageRunning = on;
  if (on) { stageLast = performance.now(); stageFrameId = requestAnimationFrame(stageFrame); }
  else cancelAnimationFrame(stageFrameId);
}

function stageFrame(now) {
  if (!stageRunning) return;
  const dt = Math.min(0.05, (now - stageLast) / 1000); stageLast = now;
  stepFrame(dt);
  updateView(dt);
  render(clock);
  stageFrameId = requestAnimationFrame(stageFrame);
}

/** The minute the stage has been told to reach: where its clock stands, or
 *  where a catch-up under way will bring it. The game advances by the
 *  difference to its own clock, whichever path moved that. */
export function stageMinute() { return Math.max(env.time, env.target); }

/** Play `minutes` at once and without drawing: a stage switched on in the
 *  middle of a day, or a day restored from the save, stands where the game
 *  does before its first frame. A whole day is some 9,000 steps. */
export function jumpStage(minutes) {
  advance(minutes);
  for (let i = 0; i < 40000 && !idle(); i++) stepFrame(0.05);
}

/** The game's language: signs, names and the stage's own lines follow it. */
export function stageLanguage(code) { if (code !== lang()) setLang(code); }
