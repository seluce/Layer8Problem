import { worldY } from './sim/places.js';
import { ACTS } from './sim/acts.js';
import { CH } from './sim/state.js';
import { HOUSE } from './sim/offstage.js';
import { GALA_SPOTS } from './sim/gala.js';
import { REP_NAMES } from './sim/reactions.js';
import { STAGE_ACTS } from './staging/acts.js';
import { MARK_DAYS } from './traces/lines/days.js';
import { anchorOf, marksOn } from './traces/marks.js';
import { drawInto } from './art/sprites.js';
import { drawChar } from './art/figures.js';
import { cam, camT, fade, frame, out, ox, toOut } from './render/live.js';
import { director } from './render/camera.js';

// The day in a film (8.1): the house in the morning, the answer that went best
// and the one that went worst, what is left of it all, and the lights go out.
// And the week in a longer one: a moment of every day, the worst of them in
// slow motion, then who was in it, and the credits beside the one lit window.
//
// NOTHING IN IT IS MADE UP. The stage plays each day again, answer by answer
// at its own minute, in the dark between two shots; what stands in the house
// at a quarter past four is what the player's answers put there.
//
// CUT TO THE BAR. It runs over the last bars of a piece of the house band
// (src/engine/engine_film.js FILM_MUSIC), so every shot lasts whole or half
// bars, counted from rollFilm(). Going to another hour takes the house up to a
// half a second, and there are three ways to cut (`cut`):
//   'before'  the picture is dark for the eighth ahead of the cut, or for the
//             quarter where the house has hours to go (dark()). On a slow
//             machine that shot begins a little later and ends on its bar.
//   'after'   the words are there on the cut and the picture comes with the
//             next beat, or the one after on a slow machine: another day.
//   'hard'    from one picture to the next, where there is nothing to play.
//
// embed.js hands in its own tools (FILM.kit) and calls filmStep() once a frame.

/** A bar of the piece, in seconds: 107.8 beats a minute. */
export const FILM_BAR = 60 / 107.8 * 4;
const BLINK = FILM_BAR / 8, BEAT = FILM_BAR / 4;
/** How long the picture is dark before shot `next`, by the minutes the house
 *  has to go: from two hours on it took longer than an eighth. */
const dark = next => ((next.scene?.minute ?? EVENING) - FILM.kit.minute() > 120 ? 2 : 1) * BLINK;
/** How much of the picture's height the black bars take, and the caption over
 *  the lower one (src/stage.css .px-film): a scene is framed between them. */
export const FILM_EDGE = { bar: 0.125, caption: 0.14 };
/** Seconds a scene is read before its answer comes, and how long the answer
 *  has been playing when the shot begins: its faces come first (sim/acts.js). */
const READ = 1.5, PLAYED = 1.2;
/** The minute the day is over in the picture, and one well into the gala. */
const EVENING = 994, GALA_NIGHT = 1200;
/** How fast the house goes on in the week's worst moment. */
export const SLOW = 0.4;
/** The order the floors go dark in, in a day's film and beside the credits,
 *  where those in the picture go first. The IT room stays lit. */
const DARK_ORDER = ['og5', 'og4', 'og3', 'eg', 'ug', 'og1', 'og2'], CREDITS_ORDER = ['og3', 'og1', 'og2', 'og4', 'eg', 'og5', 'ug'], LIT_FROM = 540;
/** The whole house, small: where the film ends and the day's window comes. */
const FAR = { x: 450, y: worldY('og2', 95), z: 0.3 };
/** Where everybody stands for their picture in the week's film, in their own
 *  room: floor, x, y. The name goes to their right, for every one of them:
 *  what is read stays where it is from one to the next. */
export const CAST_AT = {
  kevin: ['og2', 580, 148], chantal: ['og1', 122, 148], egon: ['ug', 108, 146], wichtig: ['og5', 716, 148],
  elster: ['og1', 636, 148], markus: ['og1', 770, 148], gabi: ['eg', 396, 150], mueller: ['og2', 690, 148]
};
/** Bars somebody of the cast has: name, role and what they think of the player
 *  are to be read in it. */
export const CAST_BARS = 1;
/** What somebody who did him a favour this week holds up in it, if they like him. */
export const CAST_HOLDS = { kevin: 'laptop', chantal: 'bowl', egon: 'hammer', wichtig: 'putter', elster: 'stamp', markus: 'box', gabi: 'phone' };
/** What they do in it, by how they stand with the player: from `min` on. */
export const CAST_POSES = [{ min: 60, pose: 'cheer' }, { min: 20, pose: 'thumbs' }, { min: -19, pose: 'idle' }, { min: -59, pose: 'cross', away: true }, { min: -100, pose: 'yell', away: true, red: 0.5 }];

export const FILM = { on: false, over: false, kit: null, reel: null, n: -1, day: null, tell: null, shots: [], i: 0, played: 0, eve: false, ready: false, rolled: 0, left: null, dark: null, order: DARK_ORDER, push: 1, pace: 1, grey: false, who: null, hidden: null, closed: false, gone: false };

/** The shots of a film. A reel is `days`, each with its answers in their
 *  order, those to be seen carrying `pick`; and for a week what comes after
 *  them: `lost`, the `cast`, the `gala` it stands at, the credits' `pages`. */
export function filmShots({ days, week = null }) {
  const seen = days.flatMap(({ scenes }, day) => scenes.filter(s => s.pick).map(scene => ({ kind: 'scene', cut: 'before', day, scene })));
  if (!week) return [{ kind: 'title', bars: 1 },
    ...seen.map((s, n) => ({ ...s, bars: seen.length === 1 ? 2.5 : n ? 2 : 1.5 })),
    { kind: 'left', cut: 'before', bars: 2 }];
  return [{ kind: 'title', bars: 2 },
    ...seen.map(s => ({ ...s, cut: 'after', ...(s.scene.slow ? { kind: 'slow', bars: 3 } : { bars: 2 }) })),
    ...(week.lost ? [{ kind: 'halt', cut: 'hard', bars: 1 }] : (week.cast ?? []).map((who, n) => ({ kind: 'cast', cut: n ? 'hard' : 'after', who, bars: CAST_BARS }))),
    ...Array.from({ length: week.pages }, (_, page) => ({ kind: 'credits', cut: page ? 'hard' : 'after', page, since: page * 2, all: week.pages > 1 ? week.pages * 2 : 3, bars: week.pages > 1 ? 2 : 3 }))];
}
export const filmBars = shots => shots.reduce((n, s) => n + s.bars, 0);

/** How much of an answer is acted out: 2 the answer itself, 1 the scene it
 *  belongs to, 0 neither. */
export const stagePlays = (id, key) => (!ACTS.on || !STAGE_ACTS[id] ? 0 : STAGE_ACTS[id].after?.[key] ? 2 : 1);

/**
 * Begins a film of `reel` (filmShots): each of its days is { start, scenes,
 * values }, what startDay() takes, the answers as { id, minute, pick, next,
 * open, step, info } and how the player stood. `tell` hears { kind: 'ready',
 * bars }, then every shot as it begins, then { kind: 'end' }. After 'ready'
 * the picture waits in the dark for rollFilm().
 */
export function beginFilm(reel, tell) {
  for (const who of reel.week?.cast ?? []) who.id = REP_NAMES[who.name] ?? 'mueller';
  Object.assign(FILM, { on: true, over: false, reel, n: -1, day: null, tell, shots: filmShots(reel), i: 0, played: 0, eve: false, ready: false, rolled: 0, left: null, dark: null, order: reel.week ? CREDITS_ORDER : DARK_ORDER, ...PLAIN, hidden: null, closed: false, gone: false });
  black(1);
}
const PLAIN = { push: 1, pace: 1, grey: false, who: null };
/** The first bar begins now. */
export function rollFilm() { if (FILM.on && FILM.ready && !FILM.rolled) FILM.rolled = performance.now(); }
/** Enough: the evening at once, with the lights out. */
export function skipFilm() { if (FILM.on) finish(); }
/** Another day begins, or the start screen: nothing of it is left. */
export function resetFilm() { Object.assign(FILM, { on: false, over: false, dark: null, reel: null, day: null, tell: null, gone: false, ...PLAIN }); }

const black = v => Object.assign(fade, { v, dir: 0, cb: null, keep: false });
// a scene cuts to its place, and its script to another: here the film cuts
function settle() { const f = fade.cb; Object.assign(fade, { cb: null, dir: 0, keep: false }); f?.(); }

/** Day `n` of the reel from its morning, if the house is not in it already. */
function dayOf(n) {
  if (FILM.n === n) return;
  Object.assign(FILM, { n, day: FILM.reel.days[n], played: 0, eve: false, scene: null });
  const { kit } = FILM, { items, ...told } = kit.told;
  kit.startDay(FILM.day.start);
  // at his desk with the light on, as the game has him by the first answer of
  // a day: up to 8:20 the scene played in a dark room, at a dark monitor
  kit.seat(); settle();
  // what stands at his desk was found in the course of the week
  kit.values({ ...told, ...(n >= lastDay() ? { items } : {}), ...FILM.day.values });
}
/** The last working day of the reel; a gala comes after it. */
const lastDay = () => FILM.reel.days.findLastIndex(d => !d.gala);
/** The day up to its answer `n`, unseen, and on to `minute`. */
function playTo(n, minute) {
  const { kit, day } = FILM;
  for (; FILM.played < n; FILM.played++) { const s = day.scenes[FILM.played]; goTo(s.minute); open(s); answer(s); }
  goTo(minute);
  function goTo(at) { const d = at - kit.minute(); if (d > 0) kit.jump(d); else if (FILM.scene) kit.event('close', FILM.scene); FILM.scene = null; settle(); }
}
/** The last working day of the reel, over. */
function evening() {
  dayOf(lastDay());
  if (!FILM.eve) playTo(FILM.day.scenes.length, EVENING);
  FILM.eve = true;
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

// ------------------------------------------------------------ the cast
/** Everybody of the cast out of the house while it is presented: each is
 *  drawn once more, in colour, over the grey picture (drawCast). */
function castAside() {
  FILM.hidden = [];
  for (const { id } of FILM.reel.week.cast) for (const c of [HOUSE[id], CH[id]]) if (c) { FILM.hidden.push([c, c.visible]); c.visible = false; }
}
function castBack() { for (const [c, visible] of FILM.hidden ?? []) c.visible = visible; FILM.hidden = null; FILM.who = null; }
/** Somebody of the cast at their place, doing what they think of the player. */
function castFigure({ id, like, helped = false }) {
  const [floor, x, y] = FILM.day.gala ? ['eg', ...GALA_SPOTS[id]] : CAST_AT[id], { min, away, ...does } = CAST_POSES.find(p => like >= p.min) ?? CAST_POSES.at(-1);
  const holds = helped && like >= 20 ? CAST_HOLDS[id] : null;
  // the back they turn is on the player, on whose side the name is; a club
  // hangs from the hand, the other things are held up
  return { ...HOUSE[id], ...does, ...(holds && { pose: holds === 'putter' ? 'hold' : 'raise' }),
    floor, x, y, dir: away ? -1 : 1, sit: false, visible: true, inCab: false, path: [], lift: 0, bob: 0, ax: 0, ay: 0, emote: null, talk: 0, faceTo: null, carry: null, prop: holds, gestT: 0 };
}
/** The one of the cast in colour, over the finished picture. */
const REACH = 40;
let castSheet = null;
function drawCast(c, v) {
  castSheet ??= Object.assign(document.createElement('canvas'), { width: REACH * 2, height: REACH * 2 });
  const g = castSheet.getContext('2d'), left = c.x - REACH, top = c.y - REACH * 1.5;
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, REACH * 2, REACH * 2); g.setTransform(1, 0, 0, 1, -left, -top);
  drawInto(g); drawChar(c, performance.now() / 1000); drawInto(null);
  const [X, Y] = toOut(left, worldY(c.floor, top), v);
  ox.imageSmoothingEnabled = false; ox.drawImage(castSheet, X, Y, REACH * 2 * v.s, REACH * 2 * v.s); ox.imageSmoothingEnabled = true;
}

// ------------------------------------------------------------ the shots
/** Müller at his desk, as a scene without an event: it plays at its pool's
 *  place (staging/index.js POOL_PLACE) and keeps him there. */
const AT_DESK = { id: 'film_desk', open: { pool: 'sidequests', char: null, loc: null } };
/** The house as the film leaves it. At the end of a week he sits at his desk,
 *  and whoever lost it has gone. */
function closing() {
  if (FILM.closed) return;
  castBack(); evening();
  FILM.closed = true;
  if (FILM.reel.week?.lost) FILM.gone = true; else if (FILM.reel.week) open(AT_DESK);
}
function playScene({ day, scene }) {
  dayOf(day);
  playTo(FILM.day.scenes.indexOf(scene), scene.minute);
  open(scene); run(READ); answer(scene); run(PLAYED);
  FILM.played++;
}
/** What the house has to do before a shot can be seen. */
const PREPARE = {
  title() {
    const first = FILM.shots[1];
    dayOf(first.day ?? 0);
    if (first.scene) playTo(FILM.day.scenes.indexOf(first.scene), first.scene.minute);
  },
  scene: playScene, slow: playScene,
  left() { closing(); FILM.left = whatIsLeft(); },
  cast({ who }) {
    if (!FILM.hidden) {
      const gala = FILM.reel.days.findIndex(d => d.gala);
      if (gala < 0) evening(); else { dayOf(gala); playTo(FILM.day.scenes.length, GALA_NIGHT); }
      castAside();
    }
    FILM.who = castFigure(who);
  },
  credits: () => closing()
};
const TELL = {
  scene: ({ scene }) => ({ id: scene.id }),
  slow: ({ scene }) => ({ id: scene.id }),
  left: () => ({ id: FILM.left?.id ?? null }),
  cast: ({ who }) => ({ name: who.name }),
  credits: ({ page }) => ({ page })
};
/** How a shot looks, `u` from 0 to 1 over its length and `b` in bars: how much
 *  nearer than the game a scene is, how fast the house goes on, whether the
 *  picture is grey. */
const LOOK = {
  scene: u => ({ push: 0.96 + 0.1 * u }),
  slow: u => ({ push: 0.96 + 0.24 * u, pace: SLOW }),
  halt: u => ({ push: 1.2 + 0.02 * u, pace: 0, grey: true }),
  cast: () => ({ pace: 0, grey: true, who: FILM.who })
};
/** The camera of a shot. A scene keeps the frame it has in the game, and nears
 *  it slowly (filmPush). */
const PATH = {
  title: u => ({ x: 450, y: worldY('og4', 95) + (worldY('og2', 95) - worldY('og4', 95)) * u, z: 0.5 + 0.12 * u }),
  left: (u, b) => {
    const at = FILM.left, near = at ? { x: at.x, y: worldY(at.floor, 108), z: 1.5 } : { x: 700, y: worldY('og2', 108), z: 1.5 };
    return away({ ...near, z: near.z * (1 - 0.06 * Math.min(1, b / 0.5)) }, near.z, ease((b - 0.5) / 0.65));
  },
  cast: u => { const { floor, x, y } = FILM.who; return { x: x + 27 + 2 * u, y: worldY(floor, y - 19), z: 2.1 + 0.05 * u }; },
  // from the one lit window slowly back, and at the end to the whole house
  credits: (u, b, { since, all }) => { const z = 0.44 - 0.06 * (since + b) / all; return away({ x: 540 - 60 * (since + b) / all, y: FAR.y, z }, z, ease((since + b - all + 0.9) / 0.8)); }
};
const ease = u => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
/** From `at` to the whole house, `k` of the way. */
const away = (at, z, k) => ({ x: at.x + (FAR.x - at.x) * k, y: at.y + (FAR.y - at.y) * k, z: Math.exp(Math.log(at.z) + (Math.log(FAR.z) - Math.log(z)) * k) });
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
  const shot = shots[FILM.i], ends = begins + shot.bars * FILM_BAR, next = shots[FILM.i + 1];
  if (!shot.told) {
    shot.told = true;
    if (shot.cut === 'hard') PREPARE[shot.kind]?.(shot);
    black(shot.cut === 'after' ? 1 : 0);
    FILM.tell({ kind: shot.kind, ...TELL[shot.kind]?.(shot) });
    // its words are drawn before the house goes to work
    if (shot.cut === 'after') { Object.assign(FILM, PLAIN, { pace: 0 }); return; }
  }
  if (shot.cut === 'after' && !shot.lit) {
    if (!shot.done) {
      shot.done = true; PREPARE[shot.kind](shot); quiet(shot.kind);
      shot.from = Math.ceil(((performance.now() - FILM.rolled) / 1000 - begins) / BEAT) * BEAT;
    }
    if (t < ends && t < begins + shot.from) { settle(); black(1); return; }
    shot.lit = true; black(0);
  }
  if (t >= ends - (next?.cut === 'before' ? shot.dark ??= dark(next) : 0)) {
    if (!next) { finish(); return; }
    if (next.cut !== 'before') { FILM.i++; return filmStep(); }
    if (fade.v < 1) { black(1); return; }             // dark first, then the work
    if (!next.done) { next.done = true; PREPARE[next.kind](next); black(1); quiet(next.kind); return; }
    if (t >= ends) { FILM.i++; return filmStep(); }
    settle(); black(1);                               // whoever wants the camera meanwhile
    return;
  }
  if (fade.dir > 0) settle();                         // a script looks elsewhere: no dark of its own
  const b = (t - begins) / FILM_BAR, u = Math.min(1, b / shot.bars);
  Object.assign(FILM, PLAIN, LOOK[shot.kind]?.(u));
  if (PATH[shot.kind]) look(PATH[shot.kind](u, b, shot));
  if (shot.kind === 'left') FILM.dark = b - 1;
  // beside the credits a floor goes dark on every beat
  if (shot.kind === 'credits') FILM.dark = (shot.since + b - 0.25) / 2;
}
/** Nobody but the film has the camera; a scene keeps the place it stands at. */
function quiet(kind) { Object.assign(director, { home: null, follow: null, hold: 600, staged: kind === 'scene' || kind === 'slow' }); }
function finish() {
  const { tell } = FILM;
  closing();
  Object.assign(FILM, { on: false, over: true, dark: 9, ...PLAIN });
  black(0); quiet(); look(FAR);
  tell({ kind: 'end' });
}

/** Whoever lost the week has gone. Asked once the house has made its step,
 *  which may bring him out of a door in this very frame. */
export function filmHides() { if (FILM.gone) HOUSE.mueller.visible = CH.mueller.visible = false; }
/** How much nearer than the game a scene is seen just now. */
export const filmPush = () => (FILM.on ? FILM.push : 1);
/** How fast the house goes on: 1, less in slow motion, 0 for a still. */
export const filmPace = () => (FILM.on ? FILM.pace : 1);
/** Something is always on its way in a film (embed.js stageTravels). */
export const filmRuns = () => FILM.on;
/** What the film leaves free of the picture, in canvas pixels. */
export function filmEdges() {
  const h = out.height, bar = FILM_EDGE.bar * h, kind = FILM.shots[FILM.i]?.kind;
  if (FILM.on) Object.assign(frame, { top: bar, left: 0, right: 0, bottom: bar + (['scene', 'slow', 'halt'].includes(kind) ? FILM_EDGE.caption * h : 0) });
  else if (FILM.over) Object.assign(frame, { top: 0, left: 0, right: 0, bottom: 0 });
}
/** The floors that are dark, over the finished picture (render/live.js). */
export function filmPicture(v) {
  if (FILM.dark === null || FILM.dark <= 0) return;
  // a storey as it is drawn: from its slab to the front edge of its floor
  const top = 18, high = worldY('og1', 0) - worldY('og2', 0);
  FILM.order.forEach((f, n) => {
    const a = Math.max(0, Math.min(1, (FILM.dark - n / 8) * 14));
    if (!a) return;
    const [x0, y0] = toOut(0, worldY(f, top), v), [x1, y1] = toOut(f === 'og2' ? LIT_FROM : 900, worldY(f, top) + high, v);
    ox.fillStyle = `rgba(6,8,18,${0.8 * a})`; ox.fillRect(x0, y0, x1 - x0, y1 - y0);
  });
}
/** A still: all of it grey, the call's corner too, but for one of the cast. */
export function filmStill(v) {
  if (!FILM.on || !FILM.grey) return;
  ox.save();
  ox.globalCompositeOperation = 'saturation'; ox.fillStyle = '#808080'; ox.fillRect(0, 0, out.width, out.height);
  ox.globalCompositeOperation = 'source-over'; ox.fillStyle = 'rgba(8,10,20,0.5)'; ox.fillRect(0, 0, out.width, out.height);
  if (FILM.who) drawCast(FILM.who, v);
  ox.restore();
}
