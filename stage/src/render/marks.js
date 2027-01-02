import { hooks } from '../core/hooks.js';
import { PLACES, roomAt } from '../sim/places.js';
import { SCENE } from '../sim/scene.js';
import { GALA } from '../sim/gala.js';
import { KTABLE } from '../sim/state.js';
import { MARKS, ROOM_MARKS, anchorOf, marksOn } from '../traces/marks.js';
import { INK, PAL, put } from '../art/sprites.js';
import { TABLE_LEGS } from '../art/furniture.js';
import { THINGS } from '../art/things.js';
import { WAYS } from '../sim/ways.js';
import { THING_BLOCKS } from '../sim/blocks.js';

// ---------- drawing what decisions leave behind (src/traces/marks.js) ----------
// A thing is drawn on its place's floor, at the rack the line names or at the
// place; on the wall before everything else, on the floor before the people,
// and standing in the room among them by depth.
//
// Not every thing that stands is drawn: a place's spots (art/things.js) hold
// one thing each (the rat at a rack's foot and the cable ties on its side
// both fit, two things in the middle of its door do not), in the order
// marksOn() gives them. What `keeps` is part of the room now and always
// there: a dent that vanished under three newer things and came back later
// would be a room that changes by itself. The rest comes and goes, and of
// that a room shows at most ROOM_MARKS; a thing that `swaps` is a piece of
// the house in another state, no clutter, and the gala's messes stay until
// the lights go out.
//
// A piece of the house can be gone: the thing that stands for that names it
// (`gone`: 'printer', 'rack2'), and what is drawn live on it (its lamps, what
// it does when poked, the traces on a rack) is left out with it. While a
// scene plays at that very place it is back, for its text has it there.

// what covers the room first, then the walls, then the floor
export const DEPTH = { cover: -1, wall: 0, floor: 1 };
/** The spots a thing takes where its line puts it: its place (a rack, or a
 *  place moved by `dx`) and the parts of it that its art names. */
export function spotsOf(m) {
  const base = `${PLACES[m.at].floor}:${m.rack ? `rack${m.rack}` : m.at}@${m.dx || 0}`;
  return (THINGS[m.thing].spots || [THINGS[m.thing].layer]).map(k => `${base}:${k}`);
}

/** What stands in the way of the evening's set (sim/gala.js): the digger's pit
 *  where the guests stand, cars where other cars are parked, the heater in the
 *  wing chair. Cleared for the gala, back the next morning. */
export const NOT_AT_GALA = new Set(['siteHeater', 'patioTied', 'patioBent', 'diggerSite', 'diggerTaped', 'foodTruck', 'suvBlocked', 'suvTaped', 'muellerCarTwo', 'kevinCar', 'parcelTower', 'milkPallets']);

/** The things drawn right now, each with its anchor. */
export function shownThings() {
  const taken = new Set(), rooms = {}, shown = [], gone = new Set(), on = marksOn(), there = new Set(on.map(m => m.thing));
  for (const m of on) {
    if (!m.thing || (GALA.on && NOT_AT_GALA.has(m.thing))) continue;
    const th = THINGS[m.thing], a = anchorOf(m), room = `${a.floor}:${roomAt(a.floor, a.x)}`, spots = spotsOf(m), counts = !m.keeps && !th.swaps;
    // a thing that `yields` stands where another one takes its room
    // in the text (Kevin's car where B-OSS 1 stands across place 2)
    if (th.yields?.some(k => there.has(k)) || th.off?.()) continue;
    if (spots.some(k => taken.has(k)) || (counts && !m.gala && (rooms[room] || 0) >= ROOM_MARKS) || th.gone?.some(playedOn)) continue;
    for (const k of spots) taken.add(k);
    for (const k of th.gone ?? []) gone.add(k);
    if (counts) rooms[room] = (rooms[room] || 0) + 1;
    shown.push({ ...m, a });
  }
  return gone.size ? shown.filter(m => !(gone.has(`rack${m.rack}`) && onRack(m))) : shown;
}
/** Whether a line's thing is on its rack and not before it or beside it. */
const ON_RACK = ['top', 'mid', 'low', 'foot', 'side', 'above', 'soot'];
const onRack = m => !m.dx && THINGS[m.thing].spots?.some(k => ON_RACK.includes(k));
/** Whether the open scene plays at a piece of the house that may be gone: at
 *  its place, or with something of its own there. Once it does it does until
 *  the scene closes, or the piece would come and go under it. The scene that
 *  took it away plays that itself (sim/acts.js, `gone`). 'paper' is no piece:
 *  it says that nothing is printed there (sim/everyday.js). Müller's monitor
 *  is back for a scene at his desk, where the text has him at it; his chair,
 *  swapped for another, stays swapped (`at` none). */
export const PIECES = { printer: { at: ['printer'], floor: 'og2', x: [398, 429] }, monitor: { at: ['muellerSeat'], floor: 'og2', x: [703, 723] }, muellerChair: { at: [], floor: 'og2', x: [0, 0] }, bossCar: { at: ['parkingCeo'], floor: 'eg', x: [655, 725] }, muellerCar: { at: ['parking'], floor: 'eg', x: [765, 835] }, ...Object.fromEntries([1, 2, 3].map(n => [`rack${n}`, { at: ['racks'], floor: 'ug', x: [506 + n * 30, 532 + n * 30] }])) };
const needed = { scene: null, pieces: new Set() };
function playedOn(piece) {
  if (needed.scene !== SCENE.id) { needed.scene = SCENE.id; needed.pieces.clear(); }
  const p = PIECES[piece];
  if (!SCENE.id || !p) return false;
  if (p.at.includes(SCENE.at) || hooks.actThings?.(p.floor).some(th => th.x > p.x[0] - 12 && th.x < p.x[1])) needed.pieces.add(piece);
  return needed.pieces.has(piece);
}
/** The pieces of the house that are not there right now, by name: taken by
 *  what an answer left, or by the scene that is taking them. */
export const gonePieces = () => new Set([...(carGone() ? ['muellerCar'] : []), ...(bossCarGone() ? ['bossCar'] : []), ...shownThings().flatMap(m => THINGS[m.thing].gone ?? []), ...['og2', 'ug'].flatMap(f => hooks.actThings?.(f) ?? []).flatMap(th => th.gone ?? [])]);
hooks.gonePieces = gonePieces;
/** Müller's car, which he left at home this morning or is just backing into
 *  its place (render/coming.js, the game's only): not there, unless a scene
 *  plays at it or an answer left something on it. */
const carGone = () => !!hooks.carNotThere?.() && !playedOn('muellerCar') && !shownThings().some(m => THINGS[m.thing].spots?.includes('car'));
/** The boss's, once he has driven to the golf club (sim/golfclub.js), or when
 *  a carton has his place (sim/theme-left.js). */
const bossCarGone = () => (!!hooks.golfCarOut?.() || !!hooks.boxParks?.()) && !playedOn('bossCar');
/** Another car stands in his place, or his own on the one beside it. */
hooks.carTaken = () => shownThings().some(m => THINGS[m.thing].replaces === 'muellerCar');
/** A car on place 2, or the boss's across both: no room for a snowman. */
hooks.placeTwoTaken = () => shownThings().some(m => m.at === 'parkingTwo' || THINGS[m.thing].replaces === 'muellerCar');
/** Which of THING_BLOCKS a shown thing stands as (tools/make-blocks.mjs):
 *  the thing at its spot, and after its follow-up as it is drawn then. */
export const standKey = m => `${m.thing}@${PLACES[m.at].floor}:${m.rack ? `rack${m.rack}` : m.at}@${m.dx || 0}${m.followed ? '+' : ''}`;
/** What the shown things that stand put in the way on floor `f`, for the
 *  walks (sim/ways.js asks through WAYS.things). */
export function thingBlocks(f) {
  const found = [];
  for (const m of shownThings()) if (m.a.floor === f && THINGS[m.thing].stands) found.push(...(THING_BLOCKS[standKey(m)] || []));
  // and the snowman, in the game (sim/snow.js)
  if (hooks.snowBlocks) found.push(...hooks.snowBlocks(f));
  // and Egon's heap of leaves (sim/leaves.js)
  if (hooks.leafStands) found.push(...hooks.leafStands(f));
  // and Egon's ladder under the IT office's lamp (sim/paperplane.js)
  if (hooks.findBlocks) found.push(...hooks.findBlocks(f));
  // and what a theme week has standing about (sim/theme-left.js)
  if (hooks.themeBlocks) found.push(...hooks.themeBlocks(f));
  return found;
}
WAYS.things = thingBlocks;
/** The furniture a shown thing draws in its own state (`replaces`), which
 *  the floor then leaves out: the kitchen's standing table, sawn down or
 *  kicked in, the third floor's sit-stand desk, Müller's car in the car park
 *  (art/things.js). The floor tags such an item with `piece`: the IT floor
 *  in render/live.js, the others in art/floors.js (render/house.js). */
export function replacedPieces() {
  const played = hooks.actReplaces?.() ?? []; // a line that waits for its script leaves the furniture as it was
  return new Set([...(carGone() ? ['muellerCar'] : []), ...(bossCarGone() ? ['bossCar'] : []), ...shownThings().filter(m => !played.includes(m.flag)).map(m => THINGS[m.thing].replaces).filter(Boolean), ...played]);
}
/** The y of the kitchen table's top today: the table's own, the top of what
 *  a trace draws in its place (`top`), or null where that is no table to
 *  put anything on (kicked in). */
export function tableSurface(shown = shownThings()) {
  const m = shown.find(q => THINGS[q.thing].replaces === 'ktable');
  if (!m) return KTABLE.y - TABLE_LEGS - 4;
  return THINGS[m.thing].top?.(m) ?? null;
}
/** The same, or null while a thing that `fillsTable` stands on it (the
 *  zucchini cake): Gabi's cake stands on it (render/live.js), and she
 *  brings none while it is null (sim/life.js, through hooks). */
export function tableTop() {
  const shown = shownThings();
  return shown.some(q => THINGS[q.thing].fillsTable) ? null : tableSurface(shown);
}
hooks.tableTop = tableTop; hooks.tableSurface = tableSurface;
/** What a line leaves, drawn by the script it comes from (art/site.js `trace`). */
hooks.drawTrace = (th, x, t) => THINGS[th.p].draw(x, th.y, t, th);
/** The coffee machine's plug is out while a thing that `unplugs` is shown. */
hooks.coffeeUnplugged = () => shownThings().some(m => THINGS[m.thing].unplugs);
/** Whether a thing is drawn just now (a guest's deed at it, sim/lives.js
 *  lifeTools.shows): its line may stand and the room still leave it out. */
hooks.thingShown = name => shownThings().some(m => m.thing === name);
/** Whether what an answer left stands between x0 and x1 on a floor, on the
 *  wall or on the ground: a theme week's things give way (sim/theme-left.js). */
hooks.markNear = (f, x0, x1, wall) => shownThings().some(m => m.a.floor === f && m.a.x > x0 && m.a.x < x1 && (THINGS[m.thing].layer === 'wall') === wall);
/** Whether a thing a decision left stands on this spot at this seat
 *  (art/things.js spots): Müller's mugs give way to it (art/trophies.js). */
export const takenAtSeat = (seat, spot) => shownThings().some(m => m.at === seat && THINGS[m.thing].spots?.includes(spot));
/** The things standing on floor `f` right now, as [depth, draw] for a floor's
 *  sorted items (render/house.js, and the IT floor through marks_draw). A
 *  script that plays the thing itself says so with `replaces`, by the line's
 *  flag or by the piece of furniture both stand for, and the line's own
 *  drawing waits: there were two rats, and two posters of the same cat. */
export function markItems(f, t) {
  const found = [], played = hooks.actReplaces?.() ?? [];
  for (const m of shownThings()) {
    if (m.a.floor !== f) continue;
    const th = THINGS[m.thing];
    if (played.includes(m.flag) || (th.replaces && played.includes(th.replaces))) continue;
    found.push([th.cover ? DEPTH.cover : th.layer === 'item' ? m.a.y + (th.depth || 0) : DEPTH[th.layer], () => th.draw(m.a.x, m.a.y, t, m)]);
  }
  return found;
}

// The camera's look in the morning (render/camera.js), once, until 9:00 on
// the game's clock: at what was left yesterday off the IT floor, which the
// camera sees anyway. The room of the first such thing drawn, framed so that
// all of yesterday's things in it are in the picture (a rack's at its middle),
// drawn back as far as that takes.
export const MORNING_LOOK = { until: 540, y: 104, z: 1.7, room: 60, hold: 5 };
export const middleOf = m => m.a.x + (m.rack ? 13 : 0);
export function morningLook() {
  if (MARKS.looked) return null;
  const fresh = shownThings().filter(x => !x.live && x.age === 1 && x.a.floor !== 'og2');
  if (!fresh.length) return null;
  const first = fresh[0], room = roomAt(first.a.floor, first.a.x);
  const xs = fresh.filter(m => m.a.floor === first.a.floor && roomAt(m.a.floor, m.a.x) === room).map(middleOf);
  const xMin = Math.min(...xs), xMax = Math.max(...xs);
  return { floor: first.a.floor, x: (xMin + xMax) / 2, lookY: MORNING_LOOK.y, lookZ: Math.min(MORNING_LOOK.z, 320 / (xMax - xMin + MORNING_LOOK.room)), lookHold: MORNING_LOOK.hold, rare: true, flag: first.flag };
}

// big over-ear headphones: the band over the crown, the cup on the near ear
export function headphones(hl, ht) {
  put(hl + 4, ht - 1, 6, 1, INK); put(hl + 3, ht, 1, 5, INK); put(hl + 10, ht, 1, 2, INK);
  put(hl + 2, ht + 5, 4, 5, INK); put(hl + 3, ht + 6, 2, 3, '#3a3f48'); put(hl + 3, ht + 6, 2, 1, '#6a7080');
}
// an enormous plaster across the nose, wider than the face, its pad pink
// (Markus after the stress ball: 'völlig übertrieben')
export function plaster(hl, ht) {
  put(hl + 9, ht + 7, 6, 2, '#f7f1e6'); put(hl + 9, ht + 7, 1, 2, '#c9a27a'); put(hl + 14, ht + 7, 1, 2, '#c9a27a');
  put(hl + 11, ht + 7, 2, 2, '#e8b8b0');
}
// the backup server's dust wiped off with the sleeve, now down the front
// and on the cuff ('Der Staub ist weg (auf deinem Pulli)', srv_dust_disaster_2b)
export function dusty(hl, ht, x, U) {
  const D = 'rgba(222,220,208,0.9)', d = 'rgba(176,174,164,0.9)';
  put(x - 4, U - 17, 4, 2, D); put(x - 3, U - 15, 3, 1, d); put(x + 1, U - 16, 3, 1, D); put(x + 4, U - 12, 2, 2, D); put(x + 5, U - 11, 1, 1, d);
}
// soaked from the ladder under the leaking pipe: the hair dark and flat, the
// shirt dark over the shoulders, a drop now and then ('Klitschnass',
// boss_water_leak_1)
export function soaked(hl, ht, x, U, t = 0) {
  put(hl + 2, ht - 1, 10, 2, 'rgba(10,20,40,0.35)');
  put(x - 5, U - 21, 11, 4, 'rgba(20,40,70,0.3)'); put(x - 3, U - 17, 6, 3, 'rgba(20,40,70,0.2)');
  const k = (t * 0.9) % 1; if (k < 0.5) put(hl + 3, ht + 6 + Math.round(k * 14), 1, 2, '#8fd0f2');
  const j = (t * 0.7 + 0.5) % 1; if (j < 0.5) put(x + 5, U - 12 + Math.round(j * 16), 1, 2, '#8fd0f2');
}
// remoulade down the shirt from the board's buffet, left of the tie
export function stain(hl, ht, x, U) {
  put(x - 3, U - 18, 3, 2, '#e3d79a'); put(x - 2, U - 16, 2, 2, '#e3d79a'); put(x - 2, U - 14, 1, 1, '#e3d79a');
  put(x - 3, U - 18, 1, 1, '#c8b86e'); put(x - 1, U - 16, 1, 1, '#c8b86e');
}
// ketchup all over a white dress, the skirt of it too while she stands
// ('spritzt großflächig auf ihr weißes Kleid', party_buffet_6)
export function ketchup(hl, ht, x, U, t, c) {
  const R = '#d8261c', D = '#a81810', spots = [[-4, 17, 4, 3], [1, 19, 3, 2], [0, 14, 4, 3], [-3, 12, 3, 2], [-1, 10, 5, 2]];
  if (!c.sit) spots.push([-5, 8, 4, 3], [1, 6, 5, 2]);
  for (const [dx, up, w, h] of spots) { put(x + dx, U - up, w, h, R); put(x + dx + w - 1, U - up + h - 1, 1, 1, D); }
}
// hot coffee down the front of the shirt, darker where it soaked in
// (Holger's 'MAHLZEIT!!!' straight into the ear)
export function coffeeStain(hl, ht, x, U) {
  put(x - 4, U - 19, 3, 2, '#7a5236'); put(x - 3, U - 17, 3, 2, '#7a5236'); put(x - 4, U - 15, 2, 2, '#7a5236'); put(x + 2, U - 18, 2, 2, '#7a5236');
  put(x - 3, U - 18, 1, 1, '#4f3322'); put(x - 4, U - 14, 1, 1, '#4f3322'); put(x + 2, U - 17, 1, 1, '#4f3322');
}
// the printer's ink on the face after it bit him: a smear down the cheek,
// wiped back towards the ear, clear of the eye ('Du hast Tinte im Gesicht')
export function ink(hl, ht) {
  put(hl + 5, ht + 8, 3, 1, '#34373e'); put(hl + 6, ht + 9, 2, 1, '#34373e'); put(hl + 5, ht + 7, 1, 1, '#4a4e56');
}
// cyan toner in the ear and along the edge of the face, where a wash in
// the toilets does not reach ('blaue Ränder an den Ohren')
export function tonerRims(hl, ht) {
  put(hl + 3, ht + 6, 2, 3, '#3f8fd0'); put(hl + 2, ht + 5, 1, 1, '#6cb8e0');
  put(hl + 1, ht + 7, 1, 4, '#6cb8e0'); put(hl + 4, ht + 11, 2, 1, '#6cb8e0');
}
// a thick knitted scarf round the neck, one end hanging down the front
export function scarfIn(x, U, col, band) {
  put(x - 5, U - 21, 11, 3, INK); put(x - 4, U - 20, 9, 1, col);
  put(x + 2, U - 18, 4, 7, INK); put(x + 3, U - 18, 2, 5, col);
  for (const sx of [-3, 1]) put(x + sx, U - 20, 1, 1, band);
  put(x + 3, U - 15, 2, 1, band); put(x + 3, U - 12, 2, 1, band);
}
// Gabi's scarf at the reception, red with a white band, the server room
// cooled to sixteen degrees
export function scarf(hl, ht, x, U) { scarfIn(x, U, '#b8322c', '#ece4d6'); }
// Müller as a polar explorer at his desk: a woolly hat with a bobble over
// the hair and a green scarf
export function polar(hl, ht, x, U) {
  put(hl + 2, ht - 2, 10, 6, INK); put(hl + 3, ht - 1, 8, 3, '#2f5d8a'); put(hl + 1, ht + 3, 12, 2, INK); put(hl + 2, ht + 3, 10, 1, '#ece4d6');
  put(hl + 5, ht - 4, 4, 3, INK); put(hl + 6, ht - 3, 2, 1, '#ece4d6');
  scarfIn(x, U, '#3d7a4a', '#ece4d6');
}
// what is worn as a tone of the skin rather than drawn over it: the figure
// mixes it into every skin pixel, the hands included (art/figures.js)
export const TONES = { tonerFace: ['#36c2c9', 0.5], soot: ['#3a3a40', 0.55] };
export const tonerFace = () => {};
// toner on the hands alone, and a smudge on the cuffs
export function tonerhands(hl, ht, x, U) { put(x - 3, U - 12, 2, 2, '#2e2e33'); put(x + 2, U - 13, 2, 1, '#2e2e33'); }
hooks.handTone = c => (c.donned === 'tonerhands' ? '#262a33' : null);
hooks.skinTone = c => TONES[c.donned || c.wear] || null;
// what changes the clothes themselves: Müller in shirt-sleeves, his jacket lent
const DRESSED = { shirtsleeves: { ...PAL.mueller, J: '#e8e8e0', j: '#c4c8c8', W: '#f8f8f2', arm: '#e8e8e0', armF: '#c4c8c8' } };
export const shirtsleeves = () => {};
hooks.dressedIn = c => (c.id === 'mueller' && DRESSED[c.donned || c.wear]) || null;
// cake grabbed with the bare hand and eaten in the server room: cream at
// the corner of the mouth, on the chin and the shirt, and on the fingers
export function cream(hl, ht, x, U) {
  put(hl + 10, ht + 10, 2, 1, '#f4efe1'); put(hl + 11, ht + 11, 1, 1, '#f4efe1'); put(hl + 9, ht + 12, 1, 1, '#f4efe1');
  put(x + 1, U - 16, 2, 2, '#f4efe1'); put(x - 2, U - 12, 1, 1, '#f4efe1'); put(x + 3, U - 11, 1, 1, '#5a3a20');
}
// round the mouth: sugar that had to go down at once, or somebody's chocolate
export function foam(hl, ht) { put(hl + 9, ht + 10, 3, 1, '#ffffff'); put(hl + 8, ht + 11, 4, 2, '#f4f4ef'); put(hl + 9, ht + 13, 2, 1, '#ffffff'); }
export function choc(hl, ht, x, U) { put(hl + 8, ht + 10, 4, 1, '#5b3a24'); put(hl + 11, ht + 11, 1, 1, '#5b3a24'); put(hl + 8, ht + 12, 2, 1, '#5b3a24'); put(x - 1, U - 15, 2, 1, '#5b3a24'); }
// a company shirt over what they wear: pink for the team, green for the planet
function shirt(x, U, col, fold) { put(x - 5, U - 21, 10, 2, col); put(x - 5, U - 19, 10, 9, col); put(x - 5, U - 19, 1, 9, fold); put(x - 2, U - 21, 4, 1, '#ffffff'); put(x + 1, U - 16, 3, 2, '#ffffff'); }
export function pinkpolo(hl, ht, x, U) { shirt(x, U, '#f49ac8', '#c0577a'); }
export function greenpolo(hl, ht, x, U) { shirt(x, U, '#5fb85a', '#2f7a45'); }
// two sizes too large, and IT SUPPORT across the chest
export function hoodie(hl, ht, x, U) { put(x - 8, U - 21, 16, 14, INK); put(x - 7, U - 20, 14, 12, '#4d6a8a'); put(x - 7, U - 20, 2, 12, '#39506a'); put(x - 4, U - 22, 8, 2, '#39506a'); put(x - 3, U - 16, 8, 1, '#f4f4ef'); put(x - 3, U - 14, 6, 1, '#f4f4ef'); put(x - 2, U - 11, 6, 2, '#39506a'); }
// what is left to put on when the suit is at the cleaner's
export function sack(hl, ht, x, U) { put(x - 8, U - 21, 16, 17, INK); put(x - 7, U - 20, 14, 15, '#2c3340'); put(x - 5, U - 18, 2, 10, '#5a6472'); put(x + 2, U - 15, 1, 9, '#4a5160'); put(x - 4, U - 22, 8, 2, '#3a414c'); }
// red in the face, up to the hairline
export function red(hl, ht) { put(hl + 5, ht + 6, 7, 6, 'rgba(224,60,50,0.42)'); put(hl + 8, ht + 9, 3, 2, 'rgba(224,60,50,0.35)'); }
// sunglasses indoors: the boss since the matrix screensaver and since the
// video of 2018, Markus since the deal
export function shades(hl, ht) {
  put(hl + 7, ht + 6, 6, 2, '#1c1c22'); put(hl + 8, ht + 6, 1, 1, '#5a6478'); put(hl + 5, ht + 6, 2, 1, '#1c1c22');
}
// Gabi's toner cloud: the face grey (TONES), soot on the shirt and sleeves
export function soot(hl, ht, x, U) {
  put(x - 2, U - 17, 3, 2, '#2e2e33'); put(x + 2, U - 14, 2, 2, '#2e2e33'); put(x - 4, U - 12, 2, 1, '#2e2e33');
  put(hl + 4, ht + 3, 3, 1, '#2e2e33');
}
// his tie round the head, its ends flying behind: the boss on the dance floor
export function rambo(hl, ht) { put(hl + 1, ht + 3, 12, 3, INK); put(hl + 2, ht + 4, 11, 1, '#c0392b'); put(hl - 3, ht + 4, 5, 2, INK); put(hl - 2, ht + 4, 3, 1, '#c0392b'); put(hl - 2, ht + 6, 3, 4, INK); put(hl - 1, ht + 6, 1, 3, '#c0392b'); }
// the yellow note with a smile somebody stuck on his forehead while he slept
export function smiley(hl, ht) { put(hl + 6, ht + 1, 6, 6, INK); put(hl + 7, ht + 2, 4, 4, '#f6e25a'); put(hl + 7, ht + 3, 1, 1, INK); put(hl + 10, ht + 3, 1, 1, INK); put(hl + 8, ht + 5, 2, 1, INK); }
// Müller's jacket, lent: too wide for her
export function jacket(hl, ht, x, U) { put(x - 7, U - 20, 5, 13, INK); put(x - 6, U - 19, 3, 11, '#4d5a52'); put(x + 3, U - 20, 5, 13, INK); put(x + 4, U - 19, 3, 11, '#4d5a52'); put(x - 2, U - 20, 5, 2, '#4d5a52'); }
// the neon vest of the fire officer nobody pays
export function vest(hl, ht, x, U) { put(x - 6, U - 21, 12, 12, INK); put(x - 5, U - 20, 10, 10, '#d8f03a'); put(x - 1, U - 20, 2, 10, '#b8cc2a'); put(x - 5, U - 16, 10, 1, '#e9ecef'); put(x - 5, U - 12, 10, 1, '#e9ecef'); }
// a smile the face cannot stop: a cramp since the canteen's gate
export function grin(hl, ht) { put(hl + 7, ht + 9, 6, 3, INK); put(hl + 8, ht + 10, 4, 1, '#ffffff'); }
// back from ten kilometres: red to the hairline, the forehead wet, the shirt
// dark under the arm and down the chest, a drop now and then
export function sweaty(hl, ht, x, U, t = 0) {
  red(hl, ht);
  put(hl + 6, ht + 4, 1, 1, '#bfe3f7'); put(hl + 10, ht + 3, 1, 1, '#bfe3f7');
  put(x - 1, U - 19, 3, 6, 'rgba(20,30,50,0.28)'); put(x + 3, U - 18, 2, 4, 'rgba(20,30,50,0.22)');
  const k = (t * 0.7) % 1; if (k < 0.5) put(hl + 4, ht + 6 + Math.round(k * 10), 1, 2, '#8fd0f2');
}
// the morning after the run: nothing to see on him, it is in the legs
// (art/figures.js walks him in short steps, sim/loop.js slower)
export function stiff() {}
// the bent back (sq_chair_2b, sq_fragile_drive_1): the stoop is the
// figure's (art/figures.js BOW), the short steps too
export function bent() {}
// none of the day's traces yet: a scene that has him dirtied only on its way (call_sekretary_2b)
export function clean() {}
// a sprained ankle wrapped white over the near shoe (cof_spill_2b), read off
// the legs as art/figures.js drew them this frame, so it walks with them
export function limp(hl, ht, x, U, t, c) {
  const at = c?.legsAt; if (!at) return;
  const [g, ox, oy] = at;
  if (!g) { put(ox, oy, 2, 2, '#f4f1ea'); put(ox + 1, oy + 1, 1, 1, '#dcd8cc'); return; }
  const r = g.findIndex(row => row.includes('K'));
  for (const row of [r - 2, r - 1]) if (row >= 0) [...g[row]].forEach((ch, i) => { if (ch === 'P') put(ox + i, oy + row, 1, 1, (i + row) % 2 ? '#dcd8cc' : '#f4f1ea'); });
}
// a wasp's sting in the lower lip, fat and red: the pufferfish of
// sq_fresh_air_wasp
export function swollen(hl, ht) { put(hl + 7, ht + 9, 6, 3, INK); put(hl + 8, ht + 9, 4, 1, '#c25450'); put(hl + 8, ht + 10, 4, 1, '#e0827c'); }
// woken on the keyboard: its keys pressed into the cheek in rows
export function keyprint(hl, ht) {
  // keys pressed into the cheek, behind the mouth, the grooves darker
  put(hl + 5, ht + 8, 5, 3, 'rgba(214,120,104,0.55)');
  for (const dx of [6, 8]) put(hl + dx, ht + 8, 1, 3, 'rgba(150,52,44,0.6)');
}
// What is worn on the near arm follows it (art/figures.js keeps its pixels,
// shoulder to hand, as c.nearArm, and which of them is the elbow): the hand
// is its last two. At the desk the forearm and the elbow lie under the
// desk's top (Müller's starts a pixel past his elbow); what is just above the
// elbow stays in sight, sitting and walking.
const atElbow = c => { const a = c?.nearArm; return a && a.elbow >= 3 ? a.slice(a.elbow - 3, a.elbow) : null; };
// the elbow through the glass of the server room door ('Scheibe mit dem
// Ellbogen rammen ... Dein Arm blutet und pocht wie wild'): the sleeve red
// there while the scene plays it, then the gauze round it for the day
export function armCut(hl, ht, x, U, t, c) {
  const e = atElbow(c); if (!e) return;
  for (const [i, [px, py]] of e.entries()) put(px, py, 2, 2, i % 2 ? '#9a2a22' : '#c0392b');
  put(e[1][0], e[1][1], 1, 1, '#e7b48f');
}
export function armWrap(hl, ht, x, U, t, c) {
  const e = atElbow(c); if (!e) return;
  for (const [i, [px, py]] of e.entries()) put(px, py, 2, 2, i % 2 ? '#dcd8cc' : '#f4f1ea');
  put(e[1][0] + 1, e[1][1], 1, 1, '#c0392b');
}
// the arm out of the chocolate fountain, brown to the elbow (party_buffet_4)
export function chocSleeve(hl, ht, x, U, t, c) {
  const pts = c?.nearArm; if (!pts) return;
  for (const [px, py] of pts.slice(Math.floor(pts.length / 2))) put(px, py, 2, 2, '#5a3418');
  const [ex, ey] = pts[pts.length - 1]; put(ex, ey, 1, 1, '#7a4a28');
}
// Kevin's finger, caught by the fan without its guard and taped up by
// Müller: the tip of the hand in white, a spot come through
export function fingerWrap(hl, ht, x, U, t, c) {
  const a = c?.nearArm; if (!a) return;
  const [px, py] = a[a.length - 1]; put(px, py, 2, 2, '#f4f1ea'); put(px + 1, py + 1, 1, 1, '#d24a3c');
}
// the raised floor's black wiped off on the trousers: 'Du siehst jetzt aus
// wie ein KFZ-Mechaniker' - down the thigh standing, along the lap seated,
// behind the hanging hand
export function grease(hl, ht, x, U, t, c) {
  const G = '#121316', F = '#8a8f96';
  if (c?.sit) { put(x - 2, U - 13, 2, 1, G); put(x - 1, U - 12, 2, 1, G); put(x + 2, U - 13, 2, 1, G); put(x + 3, U - 12, 2, 1, G); put(x + 5, U - 13, 1, 1, F); }
  else { put(x - 3, U - 10, 2, 1, G); put(x - 3, U - 9, 3, 1, G); put(x - 2, U - 8, 2, 1, G); put(x, U - 7, 2, 1, G); put(x + 1, U - 6, 1, 1, G); put(x - 1, U - 5, 1, 1, F); }
}
// the seat of the trousers left on the glued chair: 'Ratsch. Deine Hose reißt
// am Hintern auf' - white shorts with red dots through the tear, at the back
export function torn(hl, ht, x, U, t, c) {
  const B = '#f1f1ea', R = '#d94141';
  if (c?.sit) { put(x - 4, U - 13, 2, 2, B); put(x - 3, U - 13, 1, 1, R); }
  else { put(x - 4, U - 10, 2, 3, B); put(x - 4, U - 9, 1, 1, R); put(x - 3, U - 10, 1, 1, R); put(x - 2, U - 9, 1, 1, '#2c3530'); }
}
// the boss after his worm on the dance floor (party_dance_2): the tie still
// round his head, and the suit trousers open
export function tornRambo(hl, ht, x, U, t, c) { rambo(hl, ht, x, U, t, c); torn(hl, ht, x, U, t, c); }
// Müller's jacket handed on to Kevin over his hoodie, the yoghurt from the
// inside pocket come through in pink ('Er trägt sie trotzdem weiter, aus Stolz')
export function yogJacket(hl, ht, x, U, t, c) { jacket(hl, ht, x, U); put(x + 4, U - 15, 2, 2, '#f2b8c6'); put(x + 5, U - 13, 1, 1, '#f2b8c6'); }
// the emergency tie from the backpack (data_items tie, passive against Dr.
// Wichtig), worn while his scene stands (sim/items.js): 'Dunkelblau mit
// diagonalen Streifen - exakt das Modell, das Dr. Wichtig trägt', so it is his
// blue (art/sprites.js PAL.wichtig T) over Müller's grey one, column for column
export function tie(hl, ht, x, U) { put(x + 2, U - 20, 1, 5, '#1f3566'); put(x + 2, U - 19, 1, 1, '#4a6aa8'); put(x + 2, U - 17, 1, 1, '#4a6aa8'); }
// the yellow helmet out of the cellar, for one picture (sq_chantal_help)
/** Two slices of cucumber, and nothing to see beyond them (acts-audit.js). */
export function cucumber(hl, ht) { for (const d of [6, 11]) { put(hl + d, ht + 4, 4, 4, '#3f8a4a'); put(hl + d + 1, ht + 5, 2, 2, '#c9f0b0'); } }
/** What the old lady knits: company blue, a bobble on top (acts-visit.js). */
export function knitcap(hl, ht) { put(hl + 1, ht - 2, 13, 7, INK); put(hl + 2, ht - 1, 11, 3, '#5aa9ff'); for (let i = 0; i < 6; i++) put(hl + 2 + i * 2, ht - 1, 1, 3, '#2f5fa8'); put(hl, ht + 2, 15, 3, INK); put(hl + 1, ht + 3, 13, 1, '#eef1f3'); put(hl + 5, ht - 6, 5, 5, INK); put(hl + 6, ht - 5, 3, 3, '#eef1f3'); }
export function helmet(hl, ht) { put(hl, ht - 2, 14, 7, INK); put(hl + 1, ht - 1, 12, 4, '#f2c230'); put(hl + 5, ht - 2, 4, 2, '#ffe07a'); put(hl - 1, ht + 3, 17, 2, INK); put(hl, ht + 3, 15, 1, '#d9a51c'); }
// white to the knees: what an extinguisher leaves on whoever empties it (sq_phone_kevin_crypto)
export function powder(hl, ht, x, U) { for (const [a, b, w, h] of [[-5, 0, 4, 2], [1, 0, 4, 2], [-5, -3, 4, 3], [1, -4, 4, 4], [-4, -6, 2, 2], [2, -7, 2, 2]]) put(x + a, U + b - 2, w, h, 'rgba(244,244,239,0.92)'); }
// the boss's yellow silk tie with the ducks, which his son chose (sq_team_gossip_1)
export function ducktie(hl, ht, x, U) { put(x + 2, U - 20, 1, 6, '#e8c33a'); put(x + 2, U - 19, 1, 1, '#ffffff'); put(x + 2, U - 17, 1, 1, '#ffffff'); put(x + 2, U - 15, 1, 1, '#c8452f'); }
// Chantal's unicorn blanket round his shoulders (data_favours chantal): pink,
// a lighter hem, and the unicorn on it with its yellow horn
export function unicorn(hl, ht, x, U, t, c) {
  // from the shoulders, or from under the chin where the head hangs lower
  const top = Math.max(U - 20, ht + 13), low = U - (c?.sit ? 6 : 2), h = low - top;
  if (h < 6) return;
  put(x - 8, top, 13, h, INK); put(x - 7, top + 1, 11, h - 2, '#f0a8cc'); put(x - 7, top + 1, 2, h - 2, '#f7c6df'); put(x - 7, low - 3, 11, 2, '#fbe3f0');
  put(x + 5, top, 3, 5, INK); put(x + 4, top + 1, 3, 3, '#f0a8cc');
  // the unicorn: its body, the neck and the head, two legs, and the horn
  const u = low - 9;
  put(x - 5, u + 1, 5, 2, '#ffffff'); put(x - 1, u - 1, 2, 3, '#ffffff'); put(x + 1, u - 1, 1, 1, '#ffffff'); put(x - 5, u + 3, 1, 2, '#ffffff'); put(x - 2, u + 3, 1, 2, '#ffffff'); put(x + 1, u - 3, 1, 2, '#f2c230');
}
// Markus on his way to a customer already, in his camel-hair coat
export function overcoat(hl, ht, x, U) {
  const C = '#b58a56', D = '#8f6a3e';
  put(x - 6, U - 20, 12, 21, INK); put(x - 5, U - 19, 10, 19, C); put(x - 5, U - 19, 2, 19, '#c79d69');
  put(x + 1, U - 19, 3, 5, '#f4f4ef'); put(x + 2, U - 18, 1, 4, '#c0392b'); put(x, U - 19, 1, 6, D); put(x + 4, U - 19, 1, 6, D);
  put(x + 2, U - 14, 1, 14, D); put(x + 3, U - 11, 1, 1, INK); put(x + 3, U - 7, 1, 1, INK); put(x - 3, U - 8, 3, 1, D);
}
// the trimming of a Mongolian deel, buttoned over to the side, a sash round
// it, and the pointed hat with its brim of fur (lunch_throat_singing; the
// robe itself is the singers' own colour, art/voices.js)
export function deel(hl, ht, x, U, t, c) {
  const { T } = PAL[c.id] ?? PAL.mueller;
  put(x, U - 20, 2, 2, T); put(x + 2, U - 18, 2, 2, T); put(x + 3, U - 16, 1, 3, T); put(x - 5, U - 12, 10, 2, T); put(x + 2, U - 12, 1, 4, T);
  put(hl + 5, ht - 7, 4, 4, INK); put(hl + 6, ht - 6, 2, 2, '#f2c230'); put(hl + 3, ht - 4, 8, 4, INK); put(hl + 4, ht - 3, 6, 3, T);
  put(hl + 1, ht - 1, 12, 5, INK); put(hl + 2, ht, 10, 2, T); put(hl, ht + 2, 14, 4, INK); put(hl + 1, ht + 3, 12, 2, '#7a5636'); put(hl + 2, ht + 3, 2, 1, '#a17a50'); put(hl + 7, ht + 3, 3, 1, '#a17a50');
}
// the boss on his way to the course: the dark coat, and under it trousers in
// checks nobody wears to a board meeting (data_favours wichtig, the second)
export function golfer(hl, ht, x, U) {
  const C = '#2b3246', D = '#1d2231';
  put(x - 6, U - 20, 12, 14, INK); put(x - 5, U - 19, 10, 12, C); put(x - 5, U - 19, 2, 12, '#3a4460'); put(x + 1, U - 19, 3, 5, '#f4f4ef'); put(x + 2, U - 18, 1, 4, '#c9a14a'); put(x + 2, U - 14, 1, 7, D);
  for (let r = 0; r < 4; r++) for (let q = 0; q < 4; q++) put(x - 4 + q * 2, U - 6 + r, 2, 1, (q + r) % 2 ? '#c9b26a' : (q % 2 ? '#b8432f' : '#3f7a4a'));
}
// Kevin's headset over the eyes: nothing is seen of whoever wears it but the
// mouth (data_favours chantal, with Kevin along)
export function goggles(hl, ht) {
  put(hl - 1, ht + 5, 12, 2, '#23262d'); put(hl + 5, ht + 3, 7, 6, INK); put(hl + 6, ht + 4, 5, 4, '#3a4150'); put(hl + 10, ht + 4, 1, 4, '#8fd0ee'); put(hl + 6, ht + 4, 4, 1, '#5a6478');
}
// the mask he wakes up under, its strap and its hose (boss_skynet_lock)
export function oxygen(hl, ht) { put(hl - 1, ht + 9, 6, 1, '#5c6474'); put(hl + 5, ht + 8, 7, 5, INK); put(hl + 6, ht + 9, 5, 3, '#bfe6e0'); put(hl + 7, ht + 9, 2, 1, '#f4f4ef'); put(hl + 7, ht + 13, 1, 4, '#8fc7c0'); }
// they run down from both eyes (boss_db_purge, boss_cable_mess, boss_crypto_police_1)
export function tears(hl, ht, x, U, t) { for (const [dx, ph] of [[8, 0], [11, 0.5]]) { put(hl + dx, ht + 8, 1, 2, '#bfe4fb'); put(hl + dx, ht + 8 + Math.round((t * 1.2 + ph) % 1 * 5), 1, 2, '#4fa8e0'); } }
// the cushion of his chair under the shirt, on its way to be put straight (excuse_cushion)
export function cushion(hl, ht, x, U, t, c) {
  const p = PAL[c.id] ?? PAL.mueller, D = p.J ?? p.D, d = p.j ?? p.d ?? D;
  put(x + 3, U - 21, 5, 10, INK); put(x + 8, U - 19, 1, 6, INK); put(x + 2, U - 20, 5, 8, D); put(x + 7, U - 19, 1, 6, D); put(x + 3, U - 13, 4, 1, d);
  // a corner of it looks out below
  put(x + 4, U - 11, 4, 2, '#e9eef2'); put(x + 8, U - 11, 1, 2, INK); put(x + 4, U - 9, 4, 1, INK);
}
// soap up to the elbows, eleven strokes of it (excuse_soap)
export function suds(hl, ht, x, U, t, c) {
  const pts = c?.nearArm; if (!pts) return;
  for (const [i, [px, py]] of pts.slice(Math.floor(pts.length / 2)).entries()) { put(px - (i % 2), py - (i % 3 === 1 ? 1 : 0), 3, 3, i % 2 ? '#f7e3ee' : '#ffffff'); }
}
// nothing yet, where a script puts on for itself what the answer leaves on him
export const bare = () => {};
// 'An seinem Sakko klemmt ein Schild: Praktikant'
export function badge(hl, ht, x, U) { put(x - 3, U - 18, 5, 4, INK); put(x - 2, U - 17, 4, 2, '#ffffff'); put(x - 2, U - 17, 4, 1, '#e0453a'); }
export const WEARS = { cushion, suds, golfer, deel, goggles, oxygen, tears, bare, clean, badge, unicorn, overcoat, tie, ducktie, helmet, knitcap, cucumber, powder, limp, swollen, headphones, plaster, stain, ketchup, coffeeStain, dusty, soaked, ink, tonerRims, scarf, polar, tonerFace, tonerhands, shirtsleeves, cream, foam, choc, pinkpolo, greenpolo, hoodie, sack, red, shades, soot, rambo, smiley, jacket, vest, grin, sweaty, stiff, keyprint, armCut, armWrap, chocSleeve, fingerWrap, grease, torn, tornRambo, yogJacket, bent };
/** What changes how a person walks rather than how they look (art/figures.js, sim/loop.js). */
export const GAITS = { stiff: 'stiff', limp: 'stiff', bent: 'bent' };

// the IT floor's canvas is drawn by render/live.js through the trace layers
export const marks_draw = {
  back(t) { for (const [, draw] of markItems('og2', t).filter(it => it[0] <= 0).sort((a, b) => a[0] - b[0])) draw(); },
  items(items, t) {
    for (const it of markItems('og2', t)) if (it[0] > 0) items.push(it);
    const gone = replacedPieces();
    for (let i = items.length; i--;) if (gone.has(items[i].piece)) items.splice(i, 1);
  },
  // what a played scene puts on somebody (sim/acts.js, `wear`) goes over what the day has them in
  // and what an item of the backpack leaves on him for a while (sim/items.js): over the day's, under the scene's
  deco(c, x, Y, U, hl, ht, t) { const on = c.donned || c.itemWear || c.wear; const worn = !!(on && WEARS[on]); if (worn) WEARS[on](hl, ht, x, U, t, c); hooks.winterWear?.(c, hl, ht, x, U); hooks.coldFace?.(c, hl, ht, x, U, worn); hooks.leafHair?.(c, hl, ht); },
};
