import { hooks } from './core/hooks.js';
import { lang, setLang, tx } from './core/text.js';
import { WW, setSun } from './sim/world.js';
import { FLOORS, LIFT_A, STAIRWELL, drawnRooms, floorOfY, isSet, roomAt, setAt, throughTheGate, worldY } from './sim/places.js';
import { CH, DESKS, DIAL, W, chars, clock, env, parts } from './sim/state.js';
import { POKE, emote } from './sim/life.js';
import { CAB, FI, HOUSE } from './sim/offstage.js';
import { ITEM_PROP, floorOfFigure } from './sim/reactions.js';
import { WAYS } from './sim/ways.js';
import { stepAside } from './sim/aside.js';
import { callUp, mayComeUp, noCall, resetEveryday, stepEveryday, upForNothing } from './sim/everyday.js';
import { endGoings, endGoingsOn, goingPeople, goingSeed, resetGoings, stepGoings, tickGoings } from './sim/goings.js';
import { endNoticing, heardOnAir, noticeSeed, resetNoticing, tickNoticing } from './sim/noticing.js';
import { berth, endBars, pileCups, resetBars } from './sim/bars.js';
import { LIFE, bookOfLife, cupOf, doingOf, endLives, fromTheChair, whereTheyAre, guestRound, lifeAppointment, lifeAtCounter, lifeDaytime, lifeDeed, lifeRefuses, keptAt, lifeHolds, lifeKeeps, lifeSeed, lifeSkipsLunch, lifeTools, lifeVisits, lifeMorning, lifeRoutine, observe, petWants, resetLives, routineHeld, tickLives, tripOf } from './sim/lives.js';
import { MET, asks, hear, setCareer } from './sim/unlock.js';
import { LIVES } from './lives/index.js';
import { GUEST_LIVES } from './lives/guests.js';
import { ARRIVAL, CLOCK_IN, COMES_AT, arrivalFloor, beginArrival, clockIn, resetArrival, settleArrival, stepArrival } from './sim/arrival.js';
import { ACT, ACTS, actCast, actDark, actExtras, actPlays, actReplaces, actScripted, actSeats, actThings, answerAct, crossAct, finishHanding, handing, fleeAct, helpAct, thingX, nodeAct, clearActs, openAct, stepActs } from './sim/acts.js';
import { actItems, actLights, dressActs } from './art/site.js';
import { PROGRAMS_LIVE } from './art/screens.js';
import { WC } from './art/rooms.js';
import { WEATHER, beginWeather, isWinter } from './sim/weather.js';
import { beginStorm, clockLost, endFlash, stepStorm, stormMoves, tickStorm } from './sim/storm.js';
import { dogHides, endShelter, resetShelter, startled, tickShelter } from './sim/shelter.js';
import { drawSun } from './render/sun.js';
import { mastItems, stormCut, stormDark, stormGlow, stormKey, stormLampsOut, stormLight, stormSky } from './render/storm.js';
import { SNOW, beginSnow, snowBlocks, snowFalls, stepSnow } from './sim/snow.js';
import { layEarly, stepPrints } from './sim/snowprints.js';
import { beginLeaves, catInLeaves, stepLeaves, tickLeaves } from './sim/leaves.js';
import { stepFans } from './sim/fans.js';
import { deskStill, stepDesk, tickDesk } from './sim/desk.js';
import { deskItems, deskOwn } from './render/desk.js';
import { beginHubert, hubertStill, stepHubert, tickHubert } from './sim/hubert.js';
import { PLANE, beginPlane, planeStill, stepPlane, tickPlane } from './sim/paperplane.js';
import { beginDuck } from './sim/duck.js';
import { boxParks, lampSaved, resetThemePeople, themeBlocks, tickTheme } from './sim/theme-left.js';
import { themeItems } from './render/theme-left.js';
import { EVENING, EVENING_FROM, beginEvening, eveningDaytime, eveningHolds, eveningLamp, eveningLater, resetEvening, stepEvening, torchOf } from './sim/evening.js';
import { eveningGlow } from './render/evening.js';
import { findBlocks, findItems, hubert, planeOnCar } from './render/finds.js';
import { blessCold, coldStill, isSick, sickNow, tickCold } from './sim/cold.js';
import { coldFace, coldItems } from './render/cold.js';
import { coatOf, hairUnder, winterWear } from './render/winter.js';
import { FLY, flySeen, flyStill, tickFly } from './sim/fly.js';
import { flyItems } from './render/fly.js';
import { fanItems, leafGround, leafHair, leafItems, leafStands } from './render/season.js';
import { manShown, snowAtIT, snowCap, snowCar, snowGround, snowItems, snowOpen, snowRide } from './render/snow.js';
import { DAY } from './week/calendar.js';
import { KNOWN, hangNotes, knownFrom, learn } from './sim/known.js';
import { SCENE } from './sim/scene.js';
import { GALA } from './sim/gala.js';
import { DETAIL, DETAILS, PACE, framed } from './core/frame.js';
import { applyPhase, passSchedule, stepFrame } from './sim/loop.js';
import { advance, endDay, event, idle, keepValues, mail, radio, startDay, values } from './stage.js';
import { attach, cam, camT, cut, fade, frame, out, render, resize, setCam, toOut, view } from './render/live.js';
import { DRUNK, hiccup, staggerX, swayPicture } from './render/drunk.js';
import { GLOSS } from './render/gloss.js';
import { floorsIn } from './render/house.js';
import { TRACE_DRAWING } from './render/traces.js';
import { director, updateView } from './render/camera.js';
import { goingItems } from './render/goings.js';
import { resetTracks, stepTracks } from './sim/tracks.js';
import { trackItems } from './render/tracks.js';
import { golfItems } from './render/golfclub.js';
import { golfCarOut } from './sim/golfclub.js';
import { bossOut, chairTaken, golfsAlong, lasting, resetLasting, stepFavours } from './sim/favours.js';
import { nextSummons } from './week/week.js';
import { favourItems } from './render/favours.js';
import { carNotThere, comingItems } from './render/coming.js';
import { COMING, planComing } from './sim/coming.js';
import { pokeItems, pokeLights, pokeThing, resetPokes, thingAt } from './render/pokes.js';
import { LIVED } from './art/lived.js';
import { HANDS } from './art/hands.js';
import { MOODS, resetMoves } from './art/moods.js';
import { SHEETS } from './art/sprites.js';
import { earsOf, peopleOn } from './render/ears.js';
import { TOPICS, resetTopics, tickTopics, topicAnswered, topicOf } from './sim/topics.js';
import { drawTopicOver, facesIn } from './render/topics.js';
import { atDesk } from './art/figures.js';
import { ITEMS, endItems, itemSeed, resetItems, tickItems, tieFor, useItem } from './sim/items.js';
import { itemItems } from './render/items.js';
import { FILM, beginFilm, filmEdges, filmHides, filmPace, filmPicture, filmPush, filmRuns, filmStep, filmStill, resetFilm } from './film.js';
export { rollFilm, skipFilm, stagePlays } from './film.js';

// The stage inside the game. The game loads this module and nothing else of
// the stage (src/engine/engine_stage.js in the repository): what main.js does
// for the director page, without its buttons, its log and its sliders.
//
// mountStage() hands over the canvas, playStage() runs or stops the frames.
// What the day needs - startDay(), event(), mail() - is stage.js's, handed on
// in `gameStage`. Whatever main.js registers for the picture has to be
// registered here too, or the game shows less than the page:
// tools/bench/stage.test.mjs holds the two entries together.
//
// THE PICTURE FILLS THE WINDOW and the interface stands on it. The game says
// how much of each edge it covers (stageEdges), the camera frames what is
// left, and stagePlaces() tells the game where on the screen the things are
// that its signs hang on.
//
// BETWEEN TWO SCENES the camera rests on the IT floor (STAGE_HOME), where the
// player chooses what comes next. An answer's minutes are not played out at
// speed any more - everybody raced home - but pass in the dark of a cut:
// leapStage().
//
// The names below are the stage's alone on purpose: tools/reimport.py takes a
// top-level name that another module also uses for an import.

/** The view the player chooses from: the kitchen, the corridor and the IT
 *  room in one picture, a strip of the floors above and below. */
export const STAGE_HOME = { x: 436, y: 100, z: 0.43 };
/** The dark of passing time, slower than a cut to another place. */
export const LEAP_PACE = { out: 0.2, in: 0.42 };

let stageCanvas = null, stageRunning = false, stageLast = 0, stageFrameId = 0, stageWatch = null;
let stageLeap = null;                 // { minutes, close } waiting for the dark
let stageRatio = 1;                   // canvas pixels per CSS pixel
const stageCover = { top: 0, right: 0, bottom: 0, left: 0 };
let stageTold = {};                   // the game's last values(), for the days its film begins anew
let stageViewer = null, stageSeen = '';

// An event or the end of the day arriving while the picture is still going
// dark finds the leap done first: the minutes before the scene that follows.
const landed = f => (...args) => { stageLand(); return f(...args); };
// The tree by the lift and the garland are December's, and the IT office's
// calendar shows the month. After startDay, which puts the world back as a
// fresh page has it; without a month it stays what the recorded days have.
// Whether it snows hangs on the month as well (sim/snow.js), how likely a
// rainy day brings a thunderstorm (sim/storm.js), and what the trees wear and
// let fall (sim/season.js, sim/leaves.js).
function setMonth(month) { if (month) { env.month = month; env.deco = month === 12; } setSun(month); Object.assign(WEATHER, { month: month ?? null, winter: isWinter(month) }); beginWeather(); beginSnow(); beginStorm(); beginLeaves(); applyPhase(); }
export const gameStage = {
  // a day begun in the middle of a scene (a restart) has not closed it: left
  // standing, looking around led back to yesterday's picture
  startDay: landed((...a) => { DRUNK.v = 0; resetTopics(); resetThemePeople(); resetEvening(); stageItemShot = false; director.staged = false; if (!FILM.on) resetFilm(); endLives(); hooks.everyday = dt => { stepEveryday(dt); stepGoings(dt); stepArrival(); stepActs(dt); hangNotes(dt); stepFavours(); stepStorm(); stepSnow(); stepLeaves(); stepFans(); stepDesk(); stepHubert(); stepPlane(); stepTracks(); stepPrints(); stepEvening(dt); }; resetArrival(); resetShelter(); resetTracks(); resetPokes(); resetMoves(); knownFrom(a[0]?.seen, a[0]?.storyFlags, a[0]?.answers); setCareer(a[0]?.career, a[0]?.seen); startDay(...a); setMonth(a[0]?.month); beginHubert(a[0]?.career); beginPlane(); beginDuck(a[0]?.career); planComing(DAY, a[0]?.mood ?? null); layEarly(); const seed = resetEveryday(); resetItems(itemSeed(seed)); resetGoings(goingSeed(seed)); resetNoticing(noticeSeed(seed)); resetLives(lifeSeed(seed), a[0]?.career?.observed); resetLasting(); resetBars(); hooks.berth = berth; hooks.onAir = heardOnAir; Object.assign(hooks, { heard: hear, lifeDeed, lifeVisits, daytime: id => eveningDaytime(id) ?? lifeDaytime(id), lifeRefuses, cupOf, guestRound, petWants: () => petWants() ?? dogHides(), routineFor: lifeRoutine, routineHeld: c => routineHeld(c) || golfsAlong(c) || eveningHolds(c.id), nextSummons, callUp, mayComeUp, skipsLunch: lifeSkipsLunch, atCounter: lifeAtCounter, noCall: (id, at) => noCall(id, at) || (at > 1000 && eveningHolds(id)), upForNothing, keptAt, lifeHolds, lifeKeeps, appointment: lifeAppointment, tripOf, outOfOrder: true }); lifeMorning(); stageWatching = null; stageGoHome(); }),
  event: landed((step, id, info = {}) => {
    // Egon hands over what the answer asks for first; whoever goes on sooner still gave it
    // gone on before he was out of the door: it is the scene he was leaving that ends
    if (step === 'close' && ACT.flight) id = SCENE.id;
    if (step === 'open' || step === 'close') finishHanding(); else if (handing(() => gameStage.event(step, id, info))) return;
    // the leap's minutes are played (landed): its dark no longer refuses the scene's cut
    if (step === 'open') { fade.keep = false; stageWatching = null; settleArrival(stepFrame); stageComing = null; director.home = null; endItems(); stageItemShot = false; tieFor(id, info.char); }
    if (step === 'open' || step === 'close') { clearActs(); stormOver(); }
    if (step !== 'node') hangNotes();
    if (step === 'open') { learn(id); MET.add(id); } else if (step === 'answer') learn(id, info.result ?? info.index);
    event(step, id, info);
    // and from here on it is played (sim/acts.js)
    if (step === 'open') { openAct(id); topicOf(info.about); }
    else if (step === 'node') nodeAct(info.node);
    else if (step === 'answer' || step === 'fail') { answerAct(step === 'fail' ? 'fail' : info.result ?? info.index); topicAnswered(); }
    // what goes on in the house gives way wherever the scene and its script look
    if (step !== 'close') for (const f of stageSceneFloors()) endGoingsOn(f);
  }),
  // a colleague who comes into the scene that is open: Egon with what a locked
  // answer asks for, Frau Elster to cancel what one did (sim/acts.js)
  help: landed((who, { item, ...how } = {}) => helpAct(who, { ...how, prop: ITEM_PROP[item] })),
  // he has an excuse: he is seen leaving, and then at what he said he had to do.
  // With no scene to leave (a restart, a look switched on) he is there at once.
  // `ear`: whoever takes it was not in the scene, they come along and overhear it
  flee: landed((id, { who = null, how = null, call = false, ear = false } = {}) => {
    finishHanding();
    const there = () => { if (SCENE.id) gameStage.event('close', SCENE.id); gameStage.event('open', id); };
    if (!fleeAct(who, how, call, there, ear)) there();
  }),
  // and one who does not like it
  cross: landed(id => crossAct(id)),
  endDay: landed(() => { finishHanding(); hangNotes(); stageWatching = null; director.home = null; director.hold = 0; resetItems(); stageItemShot = false; resetPokes(); endGoings(); endNoticing(); endLives(); endBars(); endDay(); return stageEvening(); }),
  values: v => { if (!FILM.on) stageTold = v ?? {}; if (Number.isFinite(v?.time)) DIAL.minute = v.time; if (Array.isArray(v?.items)) ITEMS.carry = new Set(v.items); values(v); },
  // an item of the backpack used: Müller uses it in the picture (sim/items.js)
  item: id => useItem(id),
  mail, radio, idle
};

/** The floors a scene shows: its own, its corner's, and those its script
 *  puts somebody or something on, or sends the camera to. */
function stageSceneFloors() {
  const floors = new Set([SCENE.floor, SCENE.line?.floor]);
  for (const x of [...ACT.things, ...ACT.extras, ...ACT.shots]) floors.add(x.floor);
  for (const p of ACT.players) floors.add(p.floor ?? p.p?.floor);
  return [...floors].filter(Boolean);
}

/** Draw on `canvas` from now on. Once per page; the canvas stays the stage's. */
export function mountStage(canvas) {
  if (stageCanvas === canvas) return;
  Object.assign(hooks, TRACE_DRAWING);
  WC.on = WAYS.wc = WAYS.front = ACTS.on = PROGRAMS_LIVE.on = LIVED.on = MOODS.on = HANDS.on = TOPICS.on = SHEETS.kept = true;
  GLOSS.on = DETAIL.gloss;
  throughTheGate();
  KNOWN.all = false;
  dressActs();
  Object.assign(hooks, { sunLight: drawSun, eveningLamp, eveningGlow, stormCut, stormDark, stormGlow, stormKey, stormLampsOut, stormLight, stormSky, mastItems,
    // a scene's text is the newer one: its clock runs
    clockLost: () => !SCENE.id && clockLost() });
  Object.assign(hooks, { themeItems, themeBlocks, boxParks, lampSaved, atDesk, topicOver: drawTopicOver, actItems, actLights, actCast, actDark, actExtras, actPlays, actReplaces, actScripted, actSeats, actThings, goingItems, trackItems, golfItems, golfCarOut, filmPicture, filmStill, comingItems, carNotThere, snowGround, snowItems, snowOpen, snowAtIT, snowCar, snowRide, snowCap, snowBlocks: f => (manShown() ? snowBlocks(f) : []), leafGround, leafItems, leafHair, leafStands, catInLeaves, fanItems, deskItems, deskOwn, findItems: (f, t) => [...findItems(f, t), ...coldItems(f, t), ...flyItems(f, t)], coldFace, findBlocks, hubert, planeOnCar, winterWear, hairUnder, coatOf, kept: what => stageKeeper?.(what), favourItems, lasting, bossOut, chairTaken, pokeItems, pokeLights, itemItems, itemCam: stageItemCam, itemSound: name => stageSounder?.(name), drunkX: staggerX, drunkChar: hiccup, drunkPicture: (ox, o, t) => stageCalm?.matches || swayPicture(ox, o, t), sceneView: (...a) => director.view(...a), sceneShot: (...a) => director.shot(...a), sceneAgain: () => director.sceneAgain(), sceneHome: () => director.on && director.at && { floor: SCENE.floor ?? 'og2', x: director.at[0], z: director.at[2] } });
  frame.on = true;
  attach(canvas);
  stageCanvas = canvas;
  stageWatch?.disconnect();
  stageWatch = new ResizeObserver(stageFit);
  stageWatch.observe(canvas);
  stageFit();
  stageGoHome();
}
/** What a picture may cost: 'full', or 'light' for a machine that has little
 *  to give (core/frame.js DETAILS). Any time, and before mountStage too. */
export function stageDetail(level) {
  Object.assign(DETAIL, DETAILS[level] ?? DETAILS.full);
  if (stageCanvas) { GLOSS.on = DETAIL.gloss; stageFit(); }
}
function stageFit() {
  resize();
  stageRatio = out.width / Math.max(1, stageCanvas.clientWidth);
  stageTakeEdges();
}
const stageTakeEdges = () => { for (const k of Object.keys(stageCover)) frame[k] = stageCover[k] * stageRatio; };

/** How much of each edge the interface covers, in CSS pixels. The camera
 *  glides to the new frame, or takes it in the dark of a cut. */
export function stageEdges(edges) { Object.assign(stageCover, edges); }

/** Run the frames, or stop them: a stage switched off costs nothing. */
export function playStage(on) {
  if (on === stageRunning || !stageCanvas) return;
  stageRunning = on;
  if (on) { stageFit(); stageLast = performance.now(); stageFrameId = requestAnimationFrame(stageFrame); }
  else cancelAnimationFrame(stageFrameId);
}

// One frame from the step to the picture: which lines stand (traces/marks.js)
// is worked out once for all of it.
let stageRests = false, stageStood = 0;
function stageFrame(now) {
  if (!stageRunning) return;
  // before the first one `now` may lie behind stageLast (see below)
  if (!(now - stageLast >= 0 && now - stageLast < (stageRests ? PACE.calm : DETAIL.least))) framed(stageFrameOf, now);
  stageFrameId = requestAnimationFrame(stageFrame);
}
function stageFrameOf(now) {
  // never backwards: a frame's stamp may lie before the performance.now()
  // taken on switching on (and a bench counts its own from 0, which made the
  // first frame run the house back by however long the loading had taken)
  const dt = Math.max(0, Math.min(0.05, (now - stageLast) / 1000)); stageLast = now;
  if (stageWatching) stageWatchStep(dt);
  else if (stageComing !== null) stageRideIn(dt);
  else if (stageFront !== null) stageFrontStep(dt);
  else if (stageNight) stageEveningStep(dt);
  filmStep();
  // the film's slow motion, and its stills
  const own = dt * filmPace();
  if (own) stepFrame(own);
  if (own && !stageLeap) { tickGoings(own); tickNoticing(own); tickLives(own); tickTheme(own); pileCups(); }
  // a day's last minutes pass between two of its pictures, and a still steps nobody
  else if (FILM.on) tickTheme(0);
  filmHides();
  stageStorm(dt);
  stageLeaves(dt);
  stageDesk(own);
  stageFinds(own);
  stageTopics(own);
  tickItems(dt, stageItemFree());
  if (stageWatching) stageObserve();
  keepValues();
  stepAside(own, stageCrowd(), fade.v > 0.6);
  updateView(dt);
  if (fade.v > 0.6) stageTakeEdges();
  else { const k = 1 - Math.exp(-7 * dt); for (const e of Object.keys(stageCover)) { const to = stageCover[e] * stageRatio; frame[e] += (to - frame[e]) * k; if (Math.abs(to - frame[e]) < 0.5) frame[e] = to; } }
  filmEdges();
  const jolt = stageJolt(), push = filmPush();
  cam.y += jolt; cam.z *= push;
  render(clock);
  cam.y -= jolt; cam.z /= push;
  stageRests = !stageTravels();
  stageTell();
}

/** Whether anything went from one place to another since the last picture:
 *  the camera, a cut, somebody on their way, the lift, a thing of the scene.
 *  Out of doors something always does (the street, the birds, the rain). */
function stageTravels() {
  if (stormMoves()) return true;
  const v = view(), floors = v.set ? [v.set] : floorsIn(v), before = stageStood;
  if (filmRuns() || fade.v > 0 || fade.dir || stageLeap || ACT.shake || DRUNK.v > 0 || ITEMS.now || W.plane || PLANE.fly || (FLY.mode === 'air' && !v.set && floors.some(flySeen)) || parts.some(p => p.kind === 'spark') || floors.includes('roof')) return true;
  if (floors.includes('eg') && roomAt('eg', Math.min(WW - 1, v.x0 + v.vw)) === 'parking') return true;
  if ((WEATHER.now === 'rain' || snowFalls()) && !v.set && (v.x0 < 0 || v.x0 + v.vw > WW)) return true;
  let n = 0, i = 1;
  const at = (...where) => { for (const q of where) n += q * (i += 1.37); };
  // the camera's last hundredths, which it comes to rest over, are nobody's to see
  at(Math.round(v.x0 * 10), Math.round(v.y0 * 10), Math.round(v.s * 50));
  const seen = (x, w = 30) => x > v.x0 - w && x < v.x0 + v.vw + w;
  if (!v.set && seen(LIFT_A, 40)) at(CAB.pos, CAB.open);
  for (const f of floors) {
    for (const p of peopleOn(f)) if (seen(p.x)) at(p.x + (p.ax || 0), p.y, p.lift || 0);
    for (const th of actThings(f)) { const x = thingX(th); if (seen(x, 160)) at(x); }
  }
  for (const p of goingPeople()) if (seen(p.x) && floors.includes(p.floor)) at(p.x, p.y);
  if (CH.dog?.visible && floors.includes('og2') && seen(CH.dog.x)) at(CH.dog.x, CH.dog.y);
  return (stageStood = n) !== before;
}

/** How far the ground has the picture just now: a played scene may shake
 *  (sim/acts.js), for whoever has not asked their system for calm. */
const stageCalm = window.matchMedia?.('(prefers-reduced-motion: reduce)');
const stageJolt = () => (ACT.shake && !stageCalm?.matches ? Math.sin(clock * 47) * (0.6 + 0.4 * Math.sin(clock * 3.1)) * 0.4 * ACT.shake : 0);

// ---------- the thunderstorm (sim/storm.js) ----------
// The flashes come by the player's seconds, never in a leap or in the film.
// The mast is only hit while the picture stands and nothing is on air: the
// dark is the house's, and no text is read in it.
function stageStorm(dt) {
  if (stageLeap || FILM.on || stageFront !== null) return;
  const flash = tickStorm(dt, { free: stageItemFree() && !ITEMS.now && W.radio <= 0 && W.power <= 0 && !peopleOn('roof').length, scene: !!SCENE.id || director.staged, calm: !!stageCalm?.matches, say: name => stageSounder?.(name) });
  if (flash) startled(flash);
  tickShelter();
}
/** What becomes of Egon's heap of leaves, for whoever is looking (sim/leaves.js). */
function stageLeaves(dt) { if (!stageLeap && !FILM.on && stageFront === null) tickLeaves(dt, !!SCENE.id || director.staged); }
/** The notes on Müller's monitor and what is thrown at the basket (sim/desk.js). */
function stageDesk(dt) {
  if (FILM.on) deskStill();
  else if (!stageLeap && stageFront === null && stageComing === null) tickDesk(dt, { scene: !!SCENE.id || director.staged, act: fromTheChair });
}
/** Hubert and Kevin's paper plane (sim/hubert.js, sim/paperplane.js). */
function stageFinds(dt) {
  if (FILM.on) { hubertStill(); planeStill(); coldStill(); flyStill(); return; }
  if (stageLeap || stageFront !== null || stageComing !== null) return;
  tickHubert(dt, { people: peopleOn('og2'), fetch: lifeTools.muellerHears, say: name => stageSounder?.(name) });
  const scene = !!SCENE.id || director.staged;
  tickPlane(dt, scene);
  tickCold(dt, { scene, on: peopleOn });
  tickFly(dt, { scene, act: whereTheyAre });
}
/** Who shows what the talk is about (sim/topics.js), of those in the picture. */
function stageTopics(dt) {
  const v = view(), floors = new Set(v.set ? [v.set] : floorsIn(v));
  if (SCENE.line) floors.add(SCENE.line.floor);
  tickTopics(dt, [...floors].flatMap(f => facesIn(f, v)), fade.v > 0.3 || !!stageLeap || stageComing !== null || stageFront !== null);
}
const stormOver = () => { endFlash(); endShelter(); };

/** Everybody seen on a floor, floor by floor, for who gives way to whom. */
const stageCrowd = () => FLOORS.map(f => [f, peopleOn(f)]);

// ---------- time ----------
/** The minute the stage has been told to reach: where its clock stands, or
 *  where a leap under way will bring it. The game leaps by the difference to
 *  its own clock, whichever path moved that. */
export function stageMinute() { return Math.max(env.time, env.target, ARRIVAL.on ? CLOCK_IN : 0) + (stageLeap?.minutes ?? 0); }

/** Play `minutes` at once and without drawing: a stage switched on in the
 *  middle of a day, or a day restored from the save, stands where the game
 *  does before its first frame. A whole day is some 9,000 steps. */
export function jumpStage(minutes) {
  // off the game's clock nothing here would ever stand still again
  if (env.clock !== 'game') return;
  advance(minutes);
  // nobody sees these minutes: the lives start nothing in them (sim/lives.js)
  LIFE.jumping = true;
  try { for (let i = 0; i < 40000 && !idle(); i++) stepFrame(0.05); } finally { LIFE.jumping = false; }
}

/** Time passes: the picture goes dark, the scene `close` is over, `minutes`
 *  go by unseen, and the floor stands there again with everybody where they
 *  are by then. Whoever is still on the way walks the rest at a walk. */
export function leapStage(minutes = 0, close = null) {
  if (stageLeap) { stageLeap.minutes += Math.max(0, minutes); stageLeap.close ??= close; return; }
  // a use of an item stops where it is: the minutes pass in the dark
  endItems(); stageItemShot = false; stormOver();
  stageLeap = { minutes: Math.max(0, minutes), close };
  // home first: the minutes are played with the director awake, and what it
  // finds worth a cut on the way would take the camera off the floor again
  cut(() => { if (!stageWatching) stageGoHome(); stageLand(); }, LEAP_PACE, true);
}
function stageLand() {
  const l = stageLeap;
  if (!l) return;
  stageLeap = null;
  settleArrival(stepFrame);
  finishHanding();
  if (l.close) event('close', l.close);
  if (l.minutes > 0) jumpStage(l.minutes);
}
function stageGoHome() {
  stageComing = stageFront = stageNight = null;
  Object.assign(director, { home: STAGE_HOME, follow: null });
  setCam(STAGE_HOME.x, STAGE_HOME.y, STAGE_HOME.z, 2.5, true);
}

// ---------- an item of the backpack ----------
// Müller uses one (sim/items.js): the camera comes to him in `come`, near
// enough to see the doughnut, cuts up to the boss and back for the doll, and
// goes home in `go`. On another floor it cuts to him and cuts home.
// Only from the camera's rest at home, never while the
// player looks around - then the picture is theirs, and he uses it unfilmed.
export const ITEM_SHOT = { z: 2.2, y: 112, lead: 6, come: 3, go: 2 };
let stageItemShot = false, stageSounder = null;
/** The game's ear for the sounds of a use (src/engine/engine_stage.js). */
export function onStageSound(f) { stageSounder = f; }
// while the player looks around the house runs ahead of the clock, and he
// uses it all the same, unfilmed
const stageItemFree = () => !stageLeap && !SCENE.id && !director.staged && !GALA.on && !ARRIVAL.on && stageComing === null && stageFront === null
  && fade.dir === 0 && fade.v === 0 && (stageWatching ? !stageWatching.scene : idle() && !!director.home && stageStands());
function stageItemCam(how, who) {
  if (stageWatching || (how !== 'in' && !stageItemShot)) return false;
  const near = c => [c.x + c.dir * ITEM_SHOT.lead, worldY(floorOfFigure(c), ITEM_SHOT.y), ITEM_SHOT.z];
  const here = floorOfFigure(who) === 'og2';
  if (how === 'in') { stageItemShot = true; if (here) setCam(...near(who), ITEM_SHOT.come); else cut(() => { if (stageItemShot) setCam(...near(who), 2.5, true); }); }
  else if (how === 'home') { stageItemShot = false; if (here) setCam(STAGE_HOME.x, STAGE_HOME.y, STAGE_HOME.z, ITEM_SHOT.go); else cut(() => { if (!stageWatching) stageGoHome(); }); }
  else cut(() => setCam(...near(who), 2.5, true));
  return true;
}

// ---------- after the day ----------
/** The film of a day or a week over the picture (film.js): `reel` is its days
 *  and what comes after them. The game hears how far it is through `tell`, and
 *  starts it with rollFilm(). */
export function playFilm(reel, tell) {
  stageLand();
  stageWatching = stageComing = stageFront = null; stageItemShot = false;
  DIAL.minute = null;                // the clocks show the film's minute, not the game's
  const { items, hideTickets, found, rep } = stageTold;
  FILM.kit = { told: { items, hideTickets, found, rep }, seat: stageSeat, startDay: gameStage.startDay, values: gameStage.values, event: gameStage.event, jump: jumpStage, step: stepFrame, minute: stageMinute };
  beginFilm(reel, tell);
}

// ---------- the evening ----------
// Behind the time card: one room after another goes dark (sim/evening.js) while
// the camera goes slowly up and down the house, and with Egon and his torch
// once he is on his round. A day lost at eleven has the camera and no evening.
let stageNight = null;                // { at: seconds into the glide, y }, once the day is over
const NIGHT = { z: 0.36, top: 'og5', foot: 'eg', secs: 110, pan: 90 };
function stageEvening() {
  if (GALA.on || FILM.on) return false;
  beginEvening();
  stageNight = { at: null, y: cam.y };
  Object.assign(director, { home: NIGHT, follow: null });
  return true;
}
function stageEveningStep(dt) {
  const low = worldY(NIGHT.foot, 70), high = worldY(NIGHT.top, 110), n = stageNight, egon = torchOf();
  if (egon) { n.at = null; const d = Math.max(high, Math.min(low, worldY(egon.floor, 96))) - n.y; n.y += Math.sign(d) * Math.min(NIGHT.pan * dt, Math.abs(d) * (1 - Math.exp(-0.9 * dt))); }
  else {
    // on from where it is: up the first half of the round, down the second
    n.at ??= Math.acos(1 - 2 * Math.max(0, Math.min(1, (low - n.y) / (low - high)))) / (Math.PI * 2) * NIGHT.secs;
    n.at += dt;
    n.y = low + (high - low) * (1 - Math.cos(n.at / NIGHT.secs * Math.PI * 2)) / 2;
  }
  setCam(WW / 2, n.y, NIGHT.z, 0.9);
}

// ---------- before the day ----------
// Behind the start screen: the house at the hour of whoever sits before it,
// everybody at what they do by then, and the camera going slowly up and down
// it. In the evening it is dark, and only sales still has its light on. No day
// of the game's - the next gameStage.startDay() begins that. The month is the
// real one: the tree stands there in December alone, and in winter snow lies.
// frontStage() says whether it is the evening or the night.
let stageFront = null;                // seconds since, while the start screen stands there
let stageFrontAt = 0;                 // and the minute it began at
// `time`: a bright morning, for whoever does not say what time it is, and the
// minutes between which the house is played: after ten everybody is in, and
// the clock is only put on
const FRONT = { time: 545, z: 0.36, top: 'og5', foot: 'eg', secs: 90, from: 450, till: 600 };
export function frontStage(month, minute = null) {
  gameStage.startDay({ dayIndex: 3, mood: 'mood_lazy_6', month });
  if (WEATHER.winter) { SNOW.kind = 'lies'; stepSnow(); layEarly(); }
  DIAL.minute = null;                // no game, no minute of it
  const now = minute ?? FRONT.time, night = now < FRONT.from;
  if (!night) jumpStage(Math.min(now, FRONT.till) - env.time);
  if (night || now > FRONT.till) stageHour(now, night);
  stageFront = 0; stageFrontAt = env.time;
  setCam(WW / 2, worldY(FRONT.foot, 70), FRONT.z, 2.5, true);
  return EVENING.on;
}
/** The clock put on to a minute: nobody plays the hours in between. */
function stageHour(now, night) {
  env.time = env.target = now; env.lateUntil = 1440;
  passSchedule();
  applyPhase();
  if (night || now >= EVENING_FROM) eveningLater();
}
function stageFrontStep(dt) {
  stageFront += dt;
  // a minute of theirs is a minute of the house
  env.ff = 1; env.target = Math.max(env.target, stageFrontAt + Math.floor(stageFront / 60));
  const up = (1 - Math.cos(stageFront / FRONT.secs * Math.PI * 2)) / 2, low = worldY(FRONT.foot, 70);
  setCam(WW / 2, low + (worldY(FRONT.top, 110) - low) * up, FRONT.z, 2.5);
}

// ---------- the morning ----------
// Müller comes to work while the boot lines run and the morning screen stands
// there (sim/arrival.js). The picture comes down from the whole house to him
// and goes along, up the shaft as well.
let stageComing = null;               // seconds since it began, while the camera is with him
/** Begins a day with Müller on his way in. After gameStage.startDay(). */
export function arriveStage() {
  jumpStage(Math.max(0, COMES_AT - env.time));
  beginArrival();
  stageComing = 0; stageFront = null;
  Object.assign(director, { home: STAGE_HOME, follow: null });
  setCam(WW / 2, worldY('og2', 60), 0.16, 2.5, true);
}
/** The same day without the way in: he is at his desk, and the light he
 *  switches on is on. For a day that starts where the game already is. */
export function seatStage() { stageSeat(); stageGoHome(); }
function stageSeat() {
  jumpStage(Math.max(0, COMES_AT - env.time));
  beginArrival(); settleArrival(stepFrame, 0.2);
}
/** The morning screen has come, at the game's `minute`, with the `mood` that
 *  may name the weather: his card can go in. */
export function stageClockIn(minute, mood = null) {
  clockIn(minute);
  if (mood && WEATHER.mood !== mood) { WEATHER.mood = mood; beginWeather(); beginSnow(); beginStorm(); beginLeaves(); }
}
/** Whether he is still on his way: going on then passes the rest in the dark. */
export const stageArriving = () => ARRIVAL.on;
function stageRideIn(dt) {
  // at his desk: the picture draws back to the floor the day begins on
  if (!ARRIVAL.on) { stageComing = null; director.follow = null; setCam(STAGE_HOME.x, STAGE_HOME.y, STAGE_HOME.z, 1.2); return; }
  stageComing += dt;
  // in his car, on the bus or on the bicycle he is not to be seen himself
  const eye = COMING.eye, at = eye ? { p: eye } : stageFind('mueller'), n = arrivalFloor(), f = FLOORS[Math.floor(n)], g = FLOORS[Math.ceil(n)];
  const y = worldY(f, 108) + (worldY(g, 108) - worldY(f, 108)) * (n - Math.floor(n));
  director.follow = eye ? null : at?.p ?? null;
  setCam(at ? at.p.x + at.p.dir * 22 : ARRIVAL.stairs ? STAIRWELL : LIFT_A, y, 1.2, stageComing < 4 ? 1.1 : 2.4);
}

// ---------- what hangs on the picture ----------
const [, muellerDesk] = DESKS, deskAt = (dx, dy, w, h) => [muellerDesk.x + dx, muellerDesk.y + dy, w, h];
/** The things on the IT floor the player can press, as [x, y, w, h] in its
 *  own numbers: where the game hangs its signs and takes a click. */
export const STAGE_THINGS = {
  coffee: [100, 78, 36, 30],
  sidequest: [317, 63, 32, 50],
  server: [460, 66, 26, 47],
  // the whole desk with him at it, so that its sign hangs above his head;
  // his screen and the radio lie on it and are pressed for themselves
  calls: [680, 84, 52, 35],
  board: [362, 70, 32, 25],
  intranet: deskAt(12, -35, 22, 18),
  radio: deskAt(33, -23, 10, 9)
};
/** Where they are on the screen now, in CSS pixels from the canvas's corner. */
export function stagePlaces() {
  const v = view();
  return Object.fromEntries(Object.entries(STAGE_THINGS).map(([id, [x, y, w, h]]) => {
    const [X, Y] = toOut(x, y, v);
    return [id, { x: X / stageRatio, y: Y / stageRatio, w: w * v.s / stageRatio, h: h * v.s / stageRatio }];
  }));
}
/** Calls `f({ home, places, watching })` whenever the picture has come to rest
 *  somewhere else, and with `home` false while it is not the resting view. */
export function onStageView(f) { stageViewer = f; stageSeen = ''; }
const stageStands = () => Math.abs(cam.x - camT.x) < 0.5 && Math.abs(cam.y - camT.y) < 0.5 && Math.abs(cam.z - camT.z) < 0.002;
function stageTell() {
  if (!stageViewer) return;
  const still = fade.dir <= 0 && fade.v < 0.85 && !!director.home && !stageItemShot && !stageWatching && stageComing === null && stageFront === null && stageStands() && Object.keys(stageCover).every(k => Math.abs(frame[k] - stageCover[k] * stageRatio) < 1);
  const name = stageWatching ? stageWhere() : null;
  const key = still ? `home ${out.width} ${out.height} ${stageRatio} ${Object.values(frame).join()}` : name ? `watch ${JSON.stringify(name)}` : 'away';
  if (key === stageSeen) return;
  stageSeen = key;
  stageViewer({ home: still, places: still ? stagePlaces() : null, watching: name });
}

// ---------- watching ----------
// The player leaves the game standing and looks around: along with somebody,
// from room to room, or wherever the director goes. The game's clock stands
// meanwhile, and with it everything that has an hour - after a minute they
// would all sit at their desks and type. So the stage runs a little ahead, a
// minute for every WATCH_PACE seconds and WATCH_LEAD at most; the game's next
// answers take that back (stageMinute is what it measures against).
export const WATCH_PACE = 6, WATCH_LEAD = 45;
// Whoever is watched and waits behind a lift's doors for an hour to come
// is not waited for: the minutes go by quickly, and some more are lent.
export const WATCH_SKIP = 0.4, WATCH_SKIP_LEAD = 120;
const ROOM_AIR = 34;
// The roof has no ceiling to show, but the company's name stands over it, lit
// from dusk on (render/roof.js): looking round up there, the camera looks this
// much higher than on a floor with one above it.
export const ROOF_SKY = 26;
const lookY = (floor, y) => worldY(floor, floor === 'roof' ? y - ROOF_SKY : y);
let stageWatching = null;             // { who } or { floor, room } or { auto }, and `ahead`

/** Where somebody is right now, on any floor, or null while a lift or the
 *  street has them. */
function stageFind(id) {
  const c = CH[id], p = HOUSE[id];
  if (c?.visible && !c.off) return c.inElev || c.wc ? null : { floor: 'og2', p: c };
  return p?.visible && !p.inCab && !p.wc ? { floor: p.floor, p } : null;
}
/** Where they are while no floor shows them: `how` by id (the game has the
 *  words, stage.watch.<how>), and, on the way between two floors, where the
 *  camera has to be to go along: `x` the shaft, `n` the floor as an index,
 *  with the way between two. */
function stageHidden(id) {
  const c = CH[id], p = HOUSE[id], up = FI('og2');
  if (c?.wc || p?.wc) return { how: 'wc' };
  if (p?.inCab) return { how: 'lift', x: LIFT_A, n: CAB.pos };
  if (p?.state === 'stairs') { const from = FI(p.floor), to = FI(p.stairTo); return { how: 'stairs', x: STAIRWELL, n: from + (to - from) * Math.max(0, Math.min(1, 1 - p.stairT / (2.2 * Math.abs(to - from) || 1))) }; }
  if (p?.state === 'gone' || p?.state === 'out') return { how: 'out' };
  // behind the doors on the IT floor: just gone in, or not yet called out
  const stairs = Math.abs((p?.state === 'up' ? p.x : c && !c.inElev ? c.x : LIFT_A) - STAIRWELL) < 30;
  return { how: stairs ? 'stairs' : 'lift', x: stairs ? STAIRWELL : LIFT_A, n: up, waits: p?.state === 'up' };
}
const roomOn = (floor, id) => drawnRooms(floor).find(r => r[0] === id) ?? drawnRooms(floor)[0];

/** Start watching, or go on somewhere else: `{ who }` a stage id, `{ floor,
 *  room }` by their ids (`room` left out: the one the camera is over),
 *  `{ auto: true }` the director's choice. `null` ends it. */
export function watchStage(how) {
  // what earlier looks have lent counts, or the house ran hours ahead of the game
  const ahead = stageWatching?.ahead ?? (DIAL.minute === null ? 0 : Math.max(0, stageMinute() - DIAL.minute));
  // a scene that stands meanwhile - the gala's hub, the one the game lets the
  // player look around from - lends the camera, and the picture goes back to it
  if (!how) {
    if (!stageWatching) return;
    const scene = stageWatching.scene;
    stageWatching = null;
    if (scene) { Object.assign(director, { staged: true, home: null, follow: null }); director.sceneAgain(); } else cut(stageGoHome);
    return;
  }
  stageLand();
  // the minutes of the last answer are played: their dark no longer refuses
  // the cut to where the player wants to look
  fade.keep = false;
  stageItemShot = false;
  const scene = stageWatching ? stageWatching.scene : director.staged;
  director.staged = false;
  stageWatching = { ...how, ahead, scene };
  if (how.auto) { Object.assign(director, { home: null, follow: null, hold: 0, pan: 0, focus: '' }); return; }
  director.home = STAGE_HOME; director.follow = null;
  if (how.floor) {
    const [id, a, b] = how.room ? roomOn(how.floor, how.room) : roomOn(how.floor, roomAt(how.floor, cam.x));
    stageWatching.room = id;
    const to = [(a + b) / 2, lookY(how.floor, 106), Math.min(1.5, 320 / (b - a + ROOM_AIR))];
    if (floorOfY(cam.y) === how.floor && !setAt(cam.y) && Math.abs(to[0] - cam.x) < 420) setCam(...to, 3.2); else cut(() => setCam(...to, 2.5, true));
  } else stageWatchStep(0, true);
}
function stageWatchStep(dt, fresh = false) {
  const w = stageWatching;
  const at = w.who ? stageFind(w.who) : null, off = w.who && !at ? stageHidden(w.who) : null, skips = !!off?.waits;
  // the house lives on ahead of the game's clock - not while a scene stands
  // (the gala's hub): the evening's time is the stations'
  if (dt > 0 && !w.scene && w.ahead < (skips ? WATCH_SKIP_LEAD : WATCH_LEAD) && idle()) { const step = dt / (skips ? WATCH_SKIP : WATCH_PACE); w.ahead += step; env.target = env.time + step; env.ff = skips ? 1 / WATCH_SKIP : 1; }
  if (!w.who) return;
  w.lost = off?.how ?? null;
  if (!at) {
    director.follow = null;
    // whoever is watched does not queue for the cabin
    const q = CAB.queue.findIndex(o => o.p === HOUSE[w.who]);
    if (q > 0) CAB.queue.unshift(...CAB.queue.splice(q, 1));
    if (fade.dir > 0 || off.n === undefined) return;
    // along with the cabin, or up the stairs; whoever comes out is on the
    // floor the camera has come to, and it goes on without a cut
    const a = FLOORS[Math.floor(off.n)], b = FLOORS[Math.ceil(off.n)], y = worldY(a, 110) + (worldY(b, 110) - worldY(a, 110)) * (off.n - Math.floor(off.n));
    const near = !fresh && Math.abs(cam.x - off.x) < 420 && Math.abs(cam.y - y) < 160;
    w.floor = FLOORS[Math.round(off.n)];
    if (near) setCam(off.x, y, 1.15, 3.4); else cut(() => setCam(off.x, y, 1.15, 2.5, true));
    return;
  }
  if (fade.dir > 0) return;
  const to = [Math.max(60, Math.min(WW - 60, at.p.x + at.p.dir * 18)), lookY(at.floor, 110), 1.15];
  if (fresh || w.floor !== at.floor) { w.floor = at.floor; director.follow = at.p; cut(() => setCam(...to, 2.5, true)); return; }
  director.follow = at.p;
  setCam(...to, 1.8);
}
/** What the camera is over, by id, for the line that names it. */
function stageWhere() {
  const floor = floorOfY(view().y0 + view().vh / 2), w = stageWatching;
  return { who: w.who ?? null, lost: w.lost ?? null, auto: !!w.auto, floor: w.auto || w.who ? (w.floor ?? (isSet(floor) ? null : floor)) : w.floor, room: w.who || w.auto ? null : w.room,
    doing: w.who && !w.lost ? doingOf(w.who) : null };
}

// ---------- what the player has watched them do ----------
// While the player looks around, whoever is on the screen doing something of
// their own (sim/lives.js) has been watched at it: the game keeps it in the
// archive, for the notebook (src/engine/engine_stage.js stageObserved).
let stageObserver = null;
/** Calls `f(key)` once for every deed the player watches for the first time. */
export function onStageObserved(f) { stageObserver = f; }
function stageObserve() {
  if (fade.v > 0.3) return;
  const v = view();
  for (const id of Object.keys(LIVES)) {
    const key = doingOf(id), at = key && stageFind(id);
    if (!at || LIFE.observed.has(key)) continue;
    const x = at.p.x, y = worldY(at.floor, at.p.y);
    if (x < v.x0 + 8 || x > v.x0 + v.vw - 8 || y < v.y0 + 20 || y > v.y0 + v.vh) continue;
    if (observe(key)) stageObserver?.(key);
  }
}
let stageKeeper = null;
/** Calls `f(what)` when the player has done something for the house the days
 *  to come know of: 'watered' the ficus, found the 'duck'. */
export function onStageKept(f) { stageKeeper = f; }
/** Everything one person does of their own, for the game's notebook:
 *  `{ key, kind }`, the key a line of the stage's words. */
export const stageLifeBook = who => bookOfLife(who);
/** The events and the badges the lives ask about: the game hands over only
 *  these of the career (engine_stage.stageCareer). */
export const LIFE_ASKS = (() => {
  const all = [...Object.values(LIVES), ...Object.values(GUEST_LIVES)].flatMap(l => [...(l.rituals ?? []), ...(l.habits ?? []), ...(l.visits ?? []), ...(l.trips ?? []), ...(l.daytime ?? []), { open: l.holdVisits },
    ...(l.signs ?? []), ...(l.meets ?? []), ...(l.rounds ?? [])]);
  const got = asks(all.map(d => d.open));
  return [...got.seen, ...got.badges].sort();
})();
/** Every floor with its rooms, from the top down, by id: on the gala's
 *  evening the house is downstairs, and the other floors stand dark. */
export const stageHouse = () => (GALA.on ? ['eg'] : FLOORS).map(f => ({ floor: f, rooms: drawnRooms(f).map(r => r[0]) }));

/** What a click at (x, y), CSS pixels from the canvas's corner, is on:
 *  `{ who }` somebody the game knows, `{ thing }` a thing of the house that
 *  answers a poke (render/pokes.js) - only while the player looks around, so
 *  that nothing under the signs of the IT floor changes - else `{ floor, room }`. */
export function stageHit(x, y) {
  const v = view(), wx = v.x0 + x * stageRatio / v.s, wy = v.y0 + y * stageRatio / v.s;
  if (v.set) return null;
  const floor = floorOfY(wy), air = Math.max(9, 14 / (v.s / stageRatio));
  const near = Object.keys(POKE).map(id => [id, stageFind(id)]).filter(([, at]) => at?.floor === floor).map(([id, at]) => {
    const top = worldY(floor, at.p.y) - (id === 'dog' ? 18 : 38), low = worldY(floor, at.p.y) + 3;
    return [id, wy >= top && wy <= low ? Math.abs(wx - at.p.x) : 99];
  }).filter(([, d]) => d < air).sort((a, b) => a[1] - b[1])[0];
  // somebody with a cold hears bless you for it, whether they can be followed or not
  const cold = sickNow().length ? peopleOn(floor).find(p => isSick(p.id) && Math.abs(wx - p.x) < air && wy >= worldY(floor, p.y) - 38 && wy <= worldY(floor, p.y) + 3)?.id : null;
  if (near) return { who: near[0], ...(cold === near[0] ? { cold } : {}) };
  if (cold) return { cold, floor, room: roomAt(floor, wx) };
  if (wx < 0 || wx > WW) return null;
  const thing = stageWatching ? thingAt(floor, wx, wy - worldY(floor, 0)) : null;
  if (thing) return { thing: thing.id, floor, room: roomAt(floor, wx) };
  return { floor, room: roomAt(floor, wx) };
}
/** Somebody with a cold is clicked on: they sneeze, and Müller says it
 *  (sim/cold.js). The sound the game plays, or null. */
export const blessStage = id => (blessCold(id, peopleOn) ? 'sneeze' : null);
/** Somebody is poked: a bubble, and a start. */
export function pokeStage(id) {
  const at = stageFind(id);
  if (!at) return;
  emote(at.p, POKE[id] ?? '!', 1.6);
  if (chars.includes(at.p)) at.p.jump = 0.2;
}

/** What the picture sounds like now (render/ears.js), for the game's room
 *  sound while the player looks around: beds, textures and the street. */
export const stageEars = () => earsOf(view(), clock);

/** A thing is poked: its moment in the picture, and the name of the sound
 *  the game plays for it (STAGE_VOICES), or null when it does not answer. */
export function pokeStageThing(id) { return pokeThing(id); }

/** A name the stage already has in both languages (`label.kevin`, `room.it`,
 *  `floor.og2`, `where.og2`), so the game's watching bar keeps no second copy. */
export const stageWord = key => tx(key);
/** The game's language: signs, names and the stage's own lines follow it. */
export function stageLanguage(code) { if (code !== lang()) setLang(code); }
