import { worldY } from './sim/places.js';
import { ACTS } from './sim/acts.js';
import { STAGE_ACTS } from './staging/acts.js';
import { MARK_DAYS } from './traces/lines/days.js';
import { anchorOf, marksOn } from './traces/marks.js';
import { cam, camT, fade, frame, out, ox, toOut } from './render/live.js';
import { director } from './render/camera.js';

// The day in a film (8.1): the house in the morning, the answer that went best
// and the one that went worst, what is left of it all, and the lights go out.
//
// NOTHING IN IT IS MADE UP. The stage plays the day again, answer by answer at
// its own minute, in the dark between two shots; what stands in the house at a
// quarter past four is what the player's answers put there.
//
// CUT TO THE BAR. It runs over the last bars of a piece of the house band
// (src/engine/engine_film.js FILM_MUSIC), so every shot lasts whole or half
// bars, counted from rollFilm(). Going to another hour takes the house up to a
// half a second: the picture is dark for the eighth before each cut, or the
// quarter where the house has hours to go (dark()). On a slow machine that
// shot begins a little later and still ends on its bar.
//
// embed.js hands in its own tools (FILM.kit) and calls filmStep() once a frame.

/** A bar of the piece, in seconds: 107.8 beats a minute. */
export const FILM_BAR = 60 / 107.8 * 4;
const BLINK = FILM_BAR / 8;
/** How long the picture is dark before shot `next`, by the minutes the house
 *  has to go: from two hours on it took longer than an eighth. */
const dark = next => ((next.scene?.minute ?? EVENING) - FILM.kit.minute() > 120 ? 2 : 1) * BLINK;
/** How much of the picture's height the black bars take, and the caption over
 *  the lower one (src/stage.css .px-film): a scene is framed between them. */
export const FILM_EDGE = { bar: 0.125, caption: 0.14 };
/** Seconds a scene is read before its answer comes, and how long the answer
 *  has been playing when the shot begins: its faces come first (sim/acts.js). */
const READ = 1.5, PLAYED = 1.2;
/** The minute the day is over in the picture. */
const EVENING = 994;
/** The order the floors go dark in. The IT room stays lit. */
const DARK_ORDER = ['og5', 'og4', 'og3', 'eg', 'ug', 'og1', 'og2'], LIT_FROM = 540;
/** The whole house, small: where the film ends and the day's window comes. */
const FAR = { x: 450, y: worldY('og2', 95), z: 0.3 };

export const FILM = { on: false, over: false, kit: null, day: null, tell: null, shots: [], i: 0, played: 0, ready: false, rolled: 0, left: null, dark: null };

/** The shots of a day. `scenes` are its answers in their order, those to be
 *  seen carry `pick`. */
export function filmShots(scenes) {
  const seen = scenes.filter(s => s.pick);
  return [{ kind: 'title', bars: 1 },
    ...seen.map((scene, n) => ({ kind: 'scene', scene, bars: seen.length === 1 ? 2.5 : n ? 2 : 1.5 })),
    { kind: 'left', bars: 2 }];
}
export const filmBars = shots => shots.reduce((n, s) => n + s.bars, 0);

/** How much of an answer is acted out: 2 the answer itself, 1 the scene it
 *  belongs to, 0 neither. */
export const stagePlays = (id, key) => (!ACTS.on || !STAGE_ACTS[id] ? 0 : STAGE_ACTS[id].after?.[key] ? 2 : 1);

/**
 * Begins a film: `day` is { start, scenes }, what startDay() takes and the
 * answers as { id, minute, pick, next, open, step, info }. `tell` hears
 * { kind: 'ready', bars }, then every shot as it begins, then { kind: 'end' }.
 * After 'ready' the picture waits in the dark for rollFilm().
 */
export function beginFilm(day, tell) {
  Object.assign(FILM, { on: true, over: false, day, tell, shots: filmShots(day.scenes), i: 0, played: 0, ready: false, rolled: 0, left: null, dark: null });
  black(1);
}
/** The first bar begins now. */
export function rollFilm() { if (FILM.on && FILM.ready && !FILM.rolled) FILM.rolled = performance.now(); }
/** Enough: the evening at once, with the lights out. */
export function skipFilm() { if (FILM.on) finish(); }
/** Another day begins, or the start screen: nothing of it is left. */
export function resetFilm() { Object.assign(FILM, { on: false, over: false, dark: null, day: null, tell: null }); }

const black = v => Object.assign(fade, { v, dir: 0, cb: null, keep: false });
// a scene cuts to its place, and its script to another: here the film cuts
function settle() { const f = fade.cb; Object.assign(fade, { cb: null, dir: 0, keep: false }); f?.(); }

/** The day up to its answer `n`, unseen, and on to `minute`. */
function playTo(n, minute) {
  const { kit, day } = FILM;
  for (; FILM.played < n; FILM.played++) { const s = day.scenes[FILM.played]; goTo(s.minute); open(s); answer(s); }
  goTo(minute);
  function goTo(at) { const d = at - kit.minute(); if (d > 0) kit.jump(d); else if (FILM.scene) kit.event('close', FILM.scene); FILM.scene = null; settle(); }
}
function open(s) { FILM.kit.event('open', s.id, s.open); FILM.scene = s.id; settle(); }
function answer(s) { FILM.kit.event(s.step, s.id, s.info); settle(); }
function run(secs) { for (let t = 0; t < secs; t += 0.05) { FILM.kit.step(0.05); settle(); } }

/** The answer of the day something standing in the house came from. */
function causeOf(m) {
  const by = MARK_DAYS[m.flag]?.by?.map(([id]) => id);
  return FILM.day.scenes.findLast(s => (by ? by.includes(s.id) : s.next === m.flag));
}
/** What is left of the day and has a place to be shown at: first what none of
 *  the scenes before it has shown. */
function whatIsLeft() {
  const all = marksOn().filter(m => m.live && m.thing && m.at && !m.gala && !m.part).map(m => ({ m, from: causeOf(m) })).filter(o => o.from);
  const one = all.find(o => !o.from.pick) ?? all[0];
  return one ? { ...anchorOf(one.m), id: one.from.id } : null;
}

const PREPARE = {
  title() {
    const first = FILM.shots[1], n = FILM.day.scenes.indexOf(first.scene);
    FILM.kit.startDay(FILM.day.start);
    FILM.scene = null;
    if (n >= 0) playTo(n, first.scene.minute);
  },
  scene({ scene }) {
    playTo(FILM.day.scenes.indexOf(scene), scene.minute);
    open(scene); run(READ); answer(scene); run(PLAYED);
    FILM.played++;
  },
  left() { playTo(FILM.day.scenes.length, EVENING); FILM.left = whatIsLeft(); }
};
const TELL = {
  title: () => ({}),
  scene: ({ scene }) => ({ id: scene.id }),
  left: () => ({ id: FILM.left?.id ?? null })
};
/** The camera of a shot, `u` from 0 to 1 over its length and `b` in bars. A
 *  scene keeps the frame it has in the game, and nears it slowly (filmPush). */
const PATH = {
  title: u => ({ x: 450, y: worldY('og4', 95) + (worldY('og2', 95) - worldY('og4', 95)) * u, z: 0.5 + 0.12 * u }),
  left: (u, b) => {
    const at = FILM.left, near = at ? { x: at.x, y: worldY(at.floor, 108), z: 1.5 } : { x: 700, y: worldY('og2', 108), z: 1.5 };
    const k = ease((b - 0.5) / 0.65), z = near.z * (1 - 0.06 * Math.min(1, b / 0.5));
    return { x: near.x + (FAR.x - near.x) * k, y: near.y + (FAR.y - near.y) * k, z: Math.exp(Math.log(z) + (Math.log(FAR.z) - Math.log(z)) * k) };
  }
};
const ease = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
const look = to => { Object.assign(cam, to, { ride: 0 }); Object.assign(camT, to, { k: 99 }); };

/** One frame of the film, before the camera moves. */
export function filmStep() {
  if (FILM.over) { look(FAR); return; }
  if (!FILM.on) return;
  const { shots } = FILM;
  // the first picture in the dark has to have been drawn before the day begins
  if (!FILM.ready) { if (FILM.i++) { FILM.i = 0; PREPARE.title(); black(1); quiet('title'); FILM.ready = true; FILM.tell({ kind: 'ready', bars: filmBars(shots) }); } return; }
  if (!FILM.rolled) { look(PATH.title(0)); black(1); return; }
  const t = (performance.now() - FILM.rolled) / 1000;
  let begins = 0;
  for (let n = 0; n < FILM.i; n++) begins += shots[n].bars * FILM_BAR;
  const shot = shots[FILM.i], ends = begins + shot.bars * FILM_BAR;
  if (!shot.told) { shot.told = true; black(0); FILM.tell({ kind: shot.kind, ...TELL[shot.kind](shot) }); }
  const next = shots[FILM.i + 1];
  if (t >= ends - (next ? shot.dark ??= dark(next) : 0)) {
    if (!next) { finish(); return; }
    if (fade.v < 1) { black(1); return; }             // dark first, then the work
    if (!next.done) { next.done = true; PREPARE[next.kind](next); black(1); quiet(next.kind); return; }
    if (t >= ends) { FILM.i++; return filmStep(); }
    settle(); black(1);                               // whoever wants the camera meanwhile
    return;
  }
  if (fade.dir > 0) settle();                         // a script looks elsewhere: no dark of its own
  const b = (t - begins) / FILM_BAR, path = PATH[shot.kind];
  FILM.push = path ? 1 : 0.96 + 0.1 * Math.min(1, b / shot.bars);
  if (path) look(path(Math.min(1, b / shot.bars), b));
  if (shot.kind === 'left') FILM.dark = b - 1;
}
/** Nobody but the film has the camera; a scene keeps the place it stands at. */
function quiet(kind) { Object.assign(director, { home: null, follow: null, hold: 600, staged: kind === 'scene' }); }
function finish() {
  const tell = FILM.tell;
  if (FILM.played < FILM.day.scenes.length || !FILM.shots.at(-1).done) { if (!FILM.ready) FILM.kit.startDay(FILM.day.start); playTo(FILM.day.scenes.length, EVENING); }
  Object.assign(FILM, { on: false, over: true, dark: 9, push: 1 });
  black(0); quiet(); look(FAR);
  tell({ kind: 'end' });
}

/** How much nearer than the game a scene is seen just now. */
export const filmPush = () => (FILM.on ? FILM.push ?? 1 : 1);
/** Something is always on its way in a film (embed.js stageTravels). */
export const filmRuns = () => FILM.on;
/** What the film leaves free of the picture, in canvas pixels. */
export function filmEdges() {
  const h = out.height, bar = FILM_EDGE.bar * h, scene = FILM.shots[FILM.i]?.kind === 'scene';
  if (FILM.on) Object.assign(frame, { top: bar, left: 0, right: 0, bottom: bar + (scene ? FILM_EDGE.caption * h : 0) });
  else if (FILM.over) Object.assign(frame, { top: 0, left: 0, right: 0, bottom: 0 });
}
/** The floors that are dark, over the finished picture (render/live.js). */
export function filmPicture(v) {
  if (FILM.dark === null || FILM.dark <= 0) return;
  const high = worldY('og1', 0) - worldY('og2', 0);
  DARK_ORDER.forEach((f, n) => {
    const a = Math.max(0, Math.min(1, (FILM.dark - n / 8) * 14));
    if (!a) return;
    const [x0, y0] = toOut(0, worldY(f, 0), v), [x1, y1] = toOut(f === 'og2' ? LIT_FROM : 900, worldY(f, 0) + high, v);
    ox.fillStyle = `rgba(6,8,18,${0.8 * a})`; ox.fillRect(x0, y0, x1 - x0, y1 - y0);
  });
}
