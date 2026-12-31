import { hooks } from '../core/hooks.js';
import { hhmm } from '../core/util.js';
import { CH, W, clock, dialTime } from '../sim/state.js';
import { PLACES } from '../sim/places.js';
import { GALA } from '../sim/gala.js';
import { ARRIVAL, TIME_CLOCK } from '../sim/arrival.js';
import { HOUSE } from '../sim/offstage.js';
import { emote } from '../sim/life.js';
import { tx } from '../core/text.js';
import { knows, told } from '../sim/known.js';
import { INK, lx } from '../art/sprites.js';
import { HANDSET, drawEmote } from '../art/figures.js';
import { ADDER, PEG_TOOLS, PHONE_AT, SNACK, lrect, openFridge, pinboardNotes } from '../art/furniture.js';
import { MICROWAVE } from '../art/fixtures.js';
import { signWidth, text3 } from '../art/rooms.js';
import { RACK_X, RENO, ROOF, STOREYS } from '../art/floors.js';
import { PLANTS } from '../art/building.js';
import { replacedPieces, shownThings } from './marks.js';
import { fixturesOn } from './fixtures.js';
import { MAST } from './roof.js';
import { POKED, blink, displaySays, lerp, letterAt, lookRound, playing, pokedNow, powerOut } from './poke-help.js';
import { ROOM_KINDS, resetRooms, roomThings } from './pokes-rooms.js';
import { THEME_KINDS, themePokes } from './pokes-theme.js';
import { CAR_TWO } from '../art/ground-left.js';
import { MAN, snowLies } from '../sim/snow.js';
import { manShown } from './snow.js';
import { FANS, FAN_AT, fanThere } from '../sim/fans.js';
import { BASKETS, FALLS, basketThere } from '../sim/desk.js';
import { BASKET, drawBall } from '../art/desk.js';
import { MONITOR_BOX, levelOf, notesShown } from './desk.js';
import { HEAP, LEAVES, catInLeaves } from '../sim/leaves.js';
import { treeLook } from '../sim/season.js';
import { FALLEN, leaf } from '../art/leaves.js';
import { TREES } from '../art/trees.js';
import { heapShown } from './season.js';
import { findThings } from './finds.js';
import { flyThing } from './fly.js';
import { pokeFly } from '../sim/fly.js';
import { askHubert } from '../sim/hubert.js';
import { duckToday, findDuck } from '../sim/duck.js';

// What a thing of the house does when the player clicks it while looking
// around (state.stageWatching in the game): the water cooler bubbles, the
// coffee machine hisses and says something in its own language, the boss's
// car honks. A moment in the picture, and the name of a sound the game plays
// (STAGE_VOICES in src/engine/engine_audio.js).
//
// None of it reaches the day. It draws no die, writes nothing of W, and the
// game decides nothing by it: the pixel look shows what happens and never
// decides it. The stage asks thingAt() only while the player watches
// (stageHit in src/embed.js), and a person in front of a thing comes first.
// The variety comes from counting, not from rolling: the third poke of the
// coffee machine shows the third word.

/** Two pokes this close together are one run of them (the cooler's fifth
 *  gulps, the boss's car's third sets off its alarm). */
export const STREAK_GAP = 2.5;
/** How long Müller's headlights stay on once his car is poked. */
export const LIGHTS_FOR = 12;
/** What the coffee machine's display says, poke after poke. Machines speak English. */
export const COFFEE_WORDS = ['BUSY', 'DESCALE ME', 'ERROR 418', 'NO', 'BREWING'];
/** And the printer, every so often, instead of printing. */
export const PRINTER_WORDS = 'PC LOAD LETTER';
const PRINTER_REFUSES = 4;

// the IT floor's kitchen and corridor, painted by art/rooms.js at these places
// (pokes.test.mjs holds each box against the colours painted there)
const IT_FLOOR = [
  { id: 'fridge', kind: 'fridge', box: [16, 74, 37, 121] },
  { id: 'coffee', kind: 'coffee', box: [105, 84, 129, 105] },
  { id: 'printer', kind: 'printer', box: [398, 90, 429, 121] },
  { id: 'cooler', kind: 'cooler', box: [436, 78, 455, 121] },
];
// the gala's hall on the ground floor (art/gala.js galaItems and paintGala),
// there for the evening only
const GALA_HALL = [
  { id: 'galaTap', kind: 'beertap', box: [31, 103, 47, 134.2], x: 38, y: 114 },
  { id: 'galaSpeakerL', kind: 'speaker', box: [180, 87, 192, 121], x: 180 },
  { id: 'galaSpeakerR', kind: 'speaker', box: [234, 87, 246, 121], x: 234 },
  { id: 'galaBooth', kind: 'djbooth', box: [193, 92, 233, 122], x: 193 },
  { id: 'galaBalloonsL', kind: 'balloons', box: [152, 76, 166, 96], x: 156, y: 80 },
  { id: 'galaBalloonsR', kind: 'balloons', box: [292, 74, 300, 94], x: 296, y: 78 },
  { id: 'galaBowl', kind: 'vipbowl', box: [283, 113, 298, 132], x: 283 },
];

// the rooms that had nothing to poke (the operator, 18.12.2026), painted by
// art/floors.js and art/deco.js at these places; the store's keypad, the
// open-plan telephone and the canteen's microwave are found below, on what
// carries them (pokes.test.mjs holds every box against its paint)
const QUIET_ROOMS = [
  { id: 'pegboard', floor: 'ug', kind: 'pegboard', box: [24, 64, 116, 90], x: 24 },
  { id: 'radio', floor: 'ug', kind: 'radio', box: [111, 90, 121, 98], x: 112 },
  { id: 'dartboard', floor: 'ug', kind: 'dartboard', box: [166, 60, 179, 73], x: 166, y: 60 },
  { id: 'fuseBox', floor: 'ug', kind: 'fusebox', box: [381, 70, 403, 96], x: 381 },
  { id: 'archiveLadder', floor: 'ug', kind: 'ladder', box: [855, 76, 869, 121], x: 856 },
  { id: 'familySign', floor: 'og4', kind: 'sign', box: [48, 62, 120, 74], x: 48, y: 62 },
  { id: 'councilBoard', floor: 'og4', kind: 'pinboard', box: [254, 64, 285, 86], x: 254, y: 64 },
  { id: 'trainingBoard', floor: 'og4', kind: 'beamer', box: [560, 54, 642, 98], x: 560, y: 54 },
  { id: 'meetingTV', floor: 'og1', kind: 'call', box: [560, 60, 600, 85], x: 560, y: 60 },
  { id: 'addingMachine', floor: 'og1', kind: 'adder', box: [ADDER.x - 1, ADDER.top - 4, ADDER.x + 14, 92], x: ADDER.x },
  { id: 'salesChart', floor: 'og1', kind: 'chart', box: [796, 58, 832, 80], x: 796 },
  { id: 'dealBell', floor: 'og1', kind: 'bell', box: [840, 59, 852, 76], x: 842, y: 60 },
];

/** Every thing a click finds on floor `f` (all floors when left out), as it
 *  stands now: `{ id, kind, floor, box: [x0, y0, x1, y1] }` in the floor's own
 *  numbers, with what its picture needs. */
/** Whether an answer has shut down the rack at this x for the day (traces/lines/days.js). */
const DARK = { rackDark: 1, racksDarkTwo: 2, racksDarkFour: 4, racksDarkSix: 6 };
const rackDead = x => shownThings().some(m => { const n = DARK[m.thing], from = n === 6 ? 0 : (m.rack ?? 1) - 1; return n && RACK_X.slice(from, from + n).some(r => Math.abs(r - x) < 15); });
/** What of each fan a click finds. */
const FAN_BOX = { it: q => [q.x - 9, q.y - 43, q.x + 9, q.y], marketing: q => [q.x - 5, q.y - 13, q.x + 5, q.y], boss: q => [q.x - 1, q.y - 40, q.x + 11, q.y - 13] };
export function pokeables(f) {
  const list = [], on = floor => !f || f === floor;
  const away = hooks.gonePieces?.() ?? new Set();
  if (on('og2')) for (const t of IT_FLOOR) if (!away.has(t.id)) list.push({ ...t, floor: 'og2' });
  // the projection of a meeting without people hangs over the television (meet_leer_1)
  const covered = shownThings().some(m => m.thing === 'idleBeamer');
  for (const t of QUIET_ROOMS) if (on(t.floor) && !(covered && t.id === 'meetingTV')) list.push(t);
  list.push(...roomThings(on));
  if (on('og3')) {
    for (const c of STOREYS.og3.items.filter(it => it.k === 'copier')) list.push({ id: 'copier', kind: 'copier', floor: 'og3', box: [c.x, c.y - 30, c.x + 32, c.y], x: c.x, y: c.y });
    list.push({ id: 'snack', kind: 'snack', floor: 'og3', box: [RENO.snack, SNACK.top, RENO.snack + SNACK.w, SNACK.top + SNACK.h], x: RENO.snack });
    // the telephone on the open-plan desk with its screen off; its box reaches
    // down to the desk's front, so that it is drawn after the desk that carries it
    const d = STOREYS.og3.items.find(it => it.k === 'desk' && it.prog === 'open3');
    if (d) { const x = d.x + PHONE_AT[0], y = Math.floor(d.y) + PHONE_AT[1]; list.push({ id: 'deskPhone', kind: 'phone', floor: 'og3', box: [x - 2, y - 6, x + 9, Math.ceil(d.y) + 1], x, y }); }
  }
  if (on('ug')) {
    const door = fixturesOn('ug').find(x => x.id === 'storeDoor');
    if (door) list.push({ id: 'storeKeypad', kind: 'keypad', floor: 'ug', box: [door.x + 13, 77, door.x + 21, 87], x: door.x + 14 });
  }
  if (on('eg') && fixturesOn('eg').some(x => x.id === 'microwave')) {
    const { x, top, w, h } = MICROWAVE;
    list.push({ id: 'microwave', kind: 'micro', floor: 'eg', box: [x, top, x + w, top + h], x });
  }
  if (on('og5')) { const x = PLACES.ceoAquarium.x - 20; list.push({ id: 'aquarium', kind: 'aquarium', floor: 'og5', box: [x, 82, x + 40, 121], x }); }
  if (on('ug')) RACK_X.forEach((x, i) => away.has(`rack${i + 1}`) || list.push({ id: `rack${i + 1}`, kind: i === RACK_X.length - 1 ? 'halgerd' : 'rack', floor: 'ug', box: [x, 66, x + 26, 121], x }));
  if (on('eg')) {
    const { x, y } = TIME_CLOCK;
    list.push({ id: 'timeclock', kind: 'timeclock', floor: 'eg', box: [x, y, x + 13, y + 31] });
    // the gala parks other cars there; a trace may put B-OSS 1 in Müller's place
    if (GALA.on) for (const t of GALA_HALL) list.push({ ...t, floor: 'eg' });
    if (!GALA.on) {
      const gone = replacedPieces();
      for (const c of STOREYS.eg.items.filter(it => it.k === 'car' && !gone.has(it.piece)))
        list.push({ id: c.piece, kind: c.piece === 'muellerCar' ? 'car' : 'bossCar', floor: 'eg', box: [c.x, c.y - 25, c.x + 70, c.y], x: c.x, y: c.y });
      // his car parked on place 2 from the morning after call_diskret_3
      if (shownThings().some(m => m.thing === 'muellerCarTwo')) { const { x, y } = CAR_TWO; list.push({ id: 'muellerCar', kind: 'car', floor: 'eg', box: [x, y - 25, x + 70, y], x, y }); }
    }
  }
  // the snowman, while there is something left of him (render/snow.js)
  if (on('eg')) { const man = manShown(); if (man && man.built === MAN.steps && man.m > 0.4) list.push({ id: 'snowman', kind: 'snowman', floor: 'eg', box: [MAN.x - 10, MAN.y - 38, MAN.x + 10, MAN.y], x: MAN.x }); }
  // the time of the year (sim/season.js): the trees' crowns where nothing
  // stands before them, Egon's heap, and the fans
  if (on('eg') && treeLook() && !GALA.on) {
    for (const q of TREES) { const r = q.id === 'old' ? 40 : 16; list.push({ id: `tree_${q.id}`, kind: 'tree', floor: 'eg', box: [q.x - r, q.cy - 26, q.x + r, q.cy + 14], x: q.x, cy: q.cy }); }
    if (heapShown() && LEAVES.heap >= 0.5) list.push({ id: 'leafHeap', kind: 'leafheap', floor: 'eg', box: [HEAP.x - HEAP.w, HEAP.y - HEAP.h, HEAP.x + HEAP.w, HEAP.y], x: HEAP.x });
  }
  for (const [id, q] of Object.entries(FAN_AT)) if (on(q.floor) && fanThere(id)) list.push({ id: `fan_${id}`, kind: 'fan', floor: q.floor, box: FAN_BOX[id](q), x: q.x, fan: id });
  // everybody's waste paper, and the notes round Müller's monitor (sim/desk.js)
  for (const [id, b] of Object.entries(BASKETS)) if (on(b.floor) && basketThere(id)) { const { w, h } = b.wide ? BASKET.wide : BASKET.small, x = b.x - (w - 1) / 2; list.push({ id: `basket_${id}`, kind: 'basket', floor: b.floor, box: [x, b.y - h, x + w, b.y], x: b.x, y: b.y, basket: id }); }
  if (on('og2') && notesShown().length) list.push({ id: 'postits', kind: 'postits', floor: 'og2', box: MONITOR_BOX, x: MONITOR_BOX[0] });
  // Hubert, the paper plane and the rubber duck (render/finds.js)
  list.push(...findThings(on, list.find(t => t.id === 'bossCar')), ...flyThing(on));
  // what a theme week has left standing (render/pokes-theme.js)
  list.push(...themePokes(on));
  if (on('roof')) {
    list.push({ id: 'mast', kind: 'mast', floor: 'roof', box: [MAST.x - 6, MAST.tip, MAST.x + 6, 121], x: MAST.x });
    for (const x of ROOF.hvac) list.push({ id: `hvac${x}`, kind: 'hvac', floor: 'roof', box: [x, 84, x + 40, 121], x });
    const x = PLACES.ashtray.x - 4;
    list.push({ id: 'ashtray', kind: 'ashtray', floor: 'roof', box: [x, 92, x + 9, 121], x });
  }
  for (const [floor, pots] of Object.entries(PLANTS)) {
    if (!on(floor) || (floor === 'eg' && GALA.on)) continue;
    for (const p of pots) list.push({ id: `plant:${floor}:${p.x}`, kind: 'plant', floor, box: [p.x, p.y, p.x + 12, p.y + 15], x: p.x, y: p.y });
  }
  return list;
}

/** The thing at (x, y) on floor `f`, in the floor's own numbers, or null:
 *  the smallest box that holds the point, a pixel of slack all round. */
export function thingAt(f, x, y) {
  // the fly goes before whatever she sits on
  const area = ({ kind, box: [x0, y0, x1, y1] }) => (kind === 'fly' ? 0 : (x1 - x0) * (y1 - y0));
  return pokeables(f).filter(({ box: [x0, y0, x1, y1] }) => x >= x0 - 1 && x <= x1 + 1 && y >= y0 - 1 && y <= y1 + 1).sort((a, b) => area(a) - area(b))[0] ?? null;
}

export { pokedNow };
export function resetPokes() { POKED.clear(); resetRooms(); }

/** Poke the thing `id`: its picture starts, and the name of the sound to play
 *  comes back - null when it does not answer (a moment of its own is playing
 *  there, render/moments.js, or it is not standing today). */
export function pokeThing(id) {
  const th = pokeables().find(t => t.id === id);
  if (!th) return null;
  const was = POKED.get(id), k = KINDS[th.kind];
  const p = { at: clock, n: (was?.n ?? 0) + 1, streak: was && clock - was.at < STREAK_GAP ? was.streak + 1 : 1, was };
  const sound = k.poke ? k.poke(th, p) : k.sounds[0];
  if (!sound) return null;
  delete p.was;
  POKED.set(id, Object.assign(p, { sound }));
  return sound;
}

const age = (p, t) => t - p.at;
const lasts = (th, p) => typeof KINDS[th.kind].lasts === 'function' ? KINDS[th.kind].lasts(p) : KINDS[th.kind].lasts;
/** The pictures of what was poked on floor `f`, for its painter's depth sort. */
export function pokeItems(f, t) {
  if (!POKED.size) return [];
  const items = [];
  for (const th of pokeables(f)) {
    const p = POKED.get(th.id), a = p ? age(p, t) : -1;
    if (a < 0 || a > lasts(th, p)) continue;
    items.push([th.box[3] + 0.4, () => KINDS[th.kind].draw(th, p, a, t)]);
  }
  return items;
}
/** The light a poked thing throws (headlights, a rack gone red), for the
 *  house's light pass, in the floor's own numbers. */
export function pokeLights(f, t) {
  if (!POKED.size) return [];
  const lamps = [];
  for (const th of pokeables(f)) {
    const p = POKED.get(th.id), a = p ? age(p, t) : -1, light = KINDS[th.kind].light;
    if (!light || a < 0 || a > lasts(th, p)) continue;
    lamps.push(...light(th, p, a).filter(Boolean));
  }
  return lamps;
}

// ---------- helpers ----------
// (what every kind shares: render/poke-help.js)
const emptyTank = () => shownThings().some(m => m.thing === 'emptyTank');
/** What somebody who does not know the store's code tries on its keypad. */
const GUESSES = ['1234', '1111', '2580'];
/** A koi of the boss's tank: the body, and the other colour at its head. */
const koi = (x, y, dir, body, head) => { lrect(x, y, 4, 2, body); lrect(dir > 0 ? x + 4 : x - 1, y, 1, 2, head); };
const BUBBLE = '#e9f6fd';
/** How many turns the fan has made `a` seconds after the poke: it runs up
 *  over a second, holds, and runs down over the last. */
const fanTurn = a => (a < 0.8 ? a * a / 1.6 : a < 2 ? 0.4 + (a - 0.8) : 1.6 + Math.min(1, a - 2) - Math.min(1, a - 2) ** 2 / 2);

// ---------- what each kind does ----------
// `lasts` seconds of picture, `sounds` everything poke() may answer (the test
// holds them against the game's), `draw(th, p, a, t)` with `a` the seconds
// since the poke, and `light` what it throws into the dark.
export const KINDS = {
  // ---- the gala's hall ----
  // the tap: a beer runs into a glass, the foam rising
  beertap: {
    lasts: 1.6,
    sounds: ['pour'],
    draw(th, p, a) {
      // (the left nozzle is at x - 2, y - 8; the counter's top at y)
      const { x, y } = th, gx = x - 6, h = Math.round(Math.min(1, a / 1.1) * 5);
      lrect(gx, y - 7, 6, 7, INK); lrect(gx + 1, y - 6, 4, 6, '#cfe3ea');
      if (h) lrect(gx + 1, y - 1 - h, 4, h, '#f2c230');
      lrect(gx + 1, y - 2 - h, 4, 1, '#f4f4ef');
      if (a < 1.2) lrect(x - 2, y - 7, 1, 6 - h, '#f2c230');
    },
  },
  // a speaker: the bass goes through it, the cones push out
  speaker: {
    lasts: 1.2,
    sounds: ['thump'],
    draw(th, p, a) {
      const { x } = th;
      // two beats: the cones push out, and the air goes off to both sides
      for (const t0 of [0, 0.26]) {
        const k = (a - t0) / 0.5;
        if (k < 0 || k > 1) continue;
        if (k < 0.3) { lrect(x + 2, 89, 8, 8, '#16181d'); lrect(x + 3, 90, 6, 6, '#5c6474'); lrect(x + 1, 99, 10, 10, '#16181d'); lrect(x + 3, 101, 6, 6, '#5c6474'); lrect(x + 5, 103, 2, 2, '#9aa3ad'); }
        const d = 2 + Math.round(k * 7), col = `rgba(233,236,239,${(0.8 * (1 - k)).toFixed(2)})`;
        for (const [sx, dir] of [[x - 1, -1], [x + 12, 1]]) { lrect(sx + dir * d, 92 + Math.round(k * 2), 1, 14 - Math.round(k * 4), col); }
      }
    },
  },
  // the DJ's desk: a scratch, and two notes go up out of it
  djbooth: {
    lasts: 2.2,
    sounds: ['scratch'],
    draw(th, p, a) {
      for (const [dx, t0] of [[12, 0], [26, 0.5]]) {
        const k = (a - t0) / 1.6;
        if (k < 0 || k > 1) continue;
        const nx = th.x + dx + Math.round(Math.sin(k * 6) * 2), ny = 90 - Math.round(k * 22), col = k > 0.7 ? '#e0b84a' : '#ffd84a';
        // a quaver, dark round its edge so that it reads on the white wall
        lrect(nx - 1, ny - 6, 6, 9, 'rgba(26,30,38,0.55)');
        lrect(nx, ny, 3, 2, col); lrect(nx + 2, ny - 5, 1, 6, col); lrect(nx + 2, ny - 5, 2, 1, col); lrect(nx + 3, ny - 4, 1, 1, col);
      }
    },
  },
  // the works council's balloons: one comes loose and goes up to the ceiling
  balloons: {
    lasts: 2.6,
    sounds: ['squeak'],
    draw(th, p, a) {
      const cols = ['#d94141', '#f2c230', '#4f81bd', '#3f9a63'], c = cols[(p.n + (th.x > 200 ? 1 : 0)) % cols.length];
      const k = Math.min(1, a / 2), bx0 = th.x + 4 + Math.round(Math.sin(a * 5) * 2), by0 = th.y - 2 - Math.round(k * 30);
      if (by0 < 46) return;
      lrect(bx0 + 1, by0, 4, 6, c); lrect(bx0, by0 + 1, 6, 4, c); lrect(bx0 + 1, by0 + 1, 1, 1, '#ffffff90');
      lrect(bx0 + 3, by0 + 6, 1, 5, '#e9ecef');
    },
  },
  // the bowl that is only for management: the ladle rings, the boss looks round
  vipbowl: {
    lasts: 1.4,
    sounds: ['clink'],
    poke: th => {
      // the bowl is management's: the boss looks round if he is in the hall
      const boss = HOUSE.wichtig;
      if (boss?.visible && boss.floor === 'eg' && Math.abs(boss.x - th.x) < 200) emote(boss, '!', 1.8); else lookRound('eg', th.x, '!');
      return 'clink';
    },
    draw(th, p, a) {
      const { x } = th;
      // the ladle rings against the glass: it jumps once, and two glints go up
      if (a < 0.3) { lrect(x + 10, 109, 1, 6, INK); lrect(x + 10, 109, 3, 1, INK); }
      for (const [t0, dx] of [[0, 3], [0.35, 10]]) {
        const k = (a - t0) / 0.7;
        if (k < 0 || k > 1) continue;
        const sx = x + dx, sy = 110 - Math.round(k * 8);
        lrect(sx - 1, sy, 3, 1, '#fff6c0'); lrect(sx, sy - 1, 1, 3, '#fff6c0'); lrect(sx, sy, 1, 1, '#d4af37');
      }
    },
  },
  cooler: {
    lasts: 1.6,
    sounds: ['bubble', 'glug'],
    // the fifth in a row and it gulps, and whoever is near looks round
    poke(th, p) { if (p.streak < 5) return 'bubble'; lookRound('og2', 446, '?'); return 'glug'; },
    draw(th, p, a) {
      const glug = p.sound === 'glug', many = glug ? 9 : 4;
      for (let i = 0; i < many; i++) {
        const k = (a - i * (glug ? 0.1 : 0.2)) / 0.85;
        if (k < 0 || k > 1) continue;
        const x = 440 + (i * 3 + p.n) % 6 + Math.round(Math.sin(k * 6 + i)), y = Math.round(97 - k * 10), big = glug && i % 2;
        lrect(x, y, big ? 3 : 2, big ? 3 : 2, BUBBLE); lrect(x + 1, y + 1, 1, 1, big ? '#9fd3ef' : '#c9e8f7');
      }
      // the water's top rocks while they come up
      if (a < 1.1) lrect(439, 87 + (Math.floor(a * 9) % 2), 9, 1, BUBBLE);
    },
  },
  coffee: {
    lasts: 3.2,
    sounds: ['brew', 'dead'],
    // its plug pulled for the day (art/things.js noCoffee) or the power off: a click, nothing more
    poke: () => powerOut() || hooks.coffeeUnplugged?.() ? 'dead' : 'brew',
    draw(th, p, a) {
      if (p.sound === 'dead') return;
      for (const t0 of [0, 0.35, 0.7, 1.05]) {
        const k = (a - t0) / 1.3;
        if (k < 0 || k > 1) continue;
        const s = 2 + Math.round(k * 3), x = 112 + Math.round(t0 * 7) + Math.round(Math.sin(k * 5 + t0 * 3) * 1.5), y = 84 - Math.round(k * 15);
        // grey enough to be seen against the kitchen's white tiles
        lrect(x, y - s, s, s, `rgba(128,138,152,${(0.85 * (1 - k)).toFixed(2)})`);
        lrect(x + 1, y - s + 1, Math.max(1, s - 2), Math.max(1, s - 2), `rgba(232,236,240,${(0.8 * (1 - k)).toFixed(2)})`);
      }
      const word = COFFEE_WORDS[(p.n - 1) % COFFEE_WORDS.length];
      displaySays(word, 109, 88, 17, word.startsWith('ERROR') ? '#e0443a' : '#e9c46a', a);
    },
  },
  fridge: {
    lasts: 1.7,
    sounds: ['fridge'],
    draw(th, p, a) {
      if (a < 0.08 || a > 1.55) return;
      openFridge(!W.fridgeOff && !powerOut());
    },
  },
  printer: {
    lasts: 2.8,
    sounds: ['print', 'buzz', 'dead'],
    // a sheet stuck in it, or every fourth time: it will not
    poke: (th, p) => powerOut() ? 'dead' : W.printer === 'jam' || p.n % PRINTER_REFUSES === 0 ? 'buzz' : 'print',
    draw(th, p, a) {
      if (p.sound === 'dead') return;
      if (p.sound === 'buzz') {
        lrect(402, 99, 2, 2, blink(a, 5) ? '#ff4d4d' : '#5a1a1a');
        if (W.printer === 'jam') { const s = Math.floor(a * 16) % 2; lrect(415 + s, 95, 9, 6, INK); lrect(416 + s, 96, 7, 4, '#f4f4ef'); return; }
        // its little display, five pixels high, says what printers say
        lx.save(); lx.beginPath(); lx.rect(401, 98, 10, 5); lx.clip();
        lrect(401, 98, 10, 5, '#1a2a1f'); text3(lx, PRINTER_WORDS, 411 - Math.floor(a * 16) % (signWidth(PRINTER_WORDS) + 12), 98, '#9fe0a8');
        lx.restore();
        return;
      }
      lrect(402, 99, 2, 2, a < 0.9 ? (blink(a, 3) ? '#f2c230' : '#7a5a10') : '#5dff8a');
      const h = a < 0.25 ? 0 : Math.min(7, Math.round((a - 0.25) / 0.6 * 7));
      if (!h) return;
      lrect(416, 100 - h, 10, h, '#f4f4ef');
      // every third sheet is the test page: the four colours in bars
      const test = p.n % 3 === 0, bars = ['#2fb4d9', '#d94a9a', '#f2d230', '#2a2d33'];
      for (let y = 101 - h, i = 0; y < 99; y += 2, i++) lrect(417, y, test ? 8 : 5 + (i * 3) % 4, 1, test ? bars[i % 4] : '#9aa1ab');
    },
  },
  copier: {
    lasts: 2.8,
    sounds: ['copy'],
    // the old copier coughing on its own (render/moments.js) does not want a second go
    poke: () => playing('copier') ? null : 'copy',
    draw(th, p, a) {
      const { x, y } = th;
      lrect(x + 24, y - 21, 3, 2, a < 1.1 && blink(a, 3) ? '#5dff8a' : '#d94141');
      // the lamp runs under the lid and back
      if (a < 1) { const k = a < 0.5 ? a * 2 : 2 - a * 2, sx = x + 2 + Math.round(k * 26); lrect(sx - 1, y - 24, 4, 1, 'rgba(220,255,230,0.55)'); lrect(sx, y - 24, 2, 1, '#eafff1'); }
      // and out of its side comes the copy, black from edge to edge
      const w = a < 1.05 ? 0 : Math.min(9, Math.round((a - 1.05) / 0.4 * 9));
      if (w) { lrect(x - w, y - 15, w, 1, '#2a2d33'); lrect(x - w, y - 14, w, 1, '#4a4f58'); lrect(x - w, y - 15, 1, 2, '#c9cfd6'); }
    },
  },
  aquarium: {
    lasts: 1.9,
    sounds: ['glass'],
    poke: () => playing('fish') ? null : 'glass',
    draw(th, p, a) {
      // the tank emptied by boss_flood (art/things.js emptyTank): nobody left to startle
      if (emptyTank()) return;
      const x0 = th.x, water = '#3d6f8f';
      lrect(x0 + 12, 91, 5, 2, water); lrect(x0 + 23, 95, 5, 2, water);
      // the orange one shoots off to the right, the white one to the left, and both drift back
      const ox = a < 0.2 ? lerp(x0 + 12, x0 + 31, a / 0.2) : lerp(x0 + 31, x0 + 12, (a - 0.2) / 1.5);
      const wx = a < 0.25 ? lerp(x0 + 24, x0 + 5, a / 0.25) : lerp(x0 + 5, x0 + 24, (a - 0.25) / 1.45);
      koi(Math.round(ox), a < 0.2 ? 90 : 91, a < 0.2 || a > 1.7 ? 1 : -1, '#e0702a', '#f4f4ef');
      koi(Math.round(wx), a < 0.25 ? 96 : 95, a < 0.25 || a > 1.7 ? -1 : 1, '#f4f4ef', '#e0702a');
      for (let i = 0; i < 3; i++) { const k = (a - 0.1 - i * 0.25) / 0.9; if (k >= 0 && k <= 1) lrect(x0 + 18 + i * 4, Math.round(99 - k * 15), 1, 1, '#c9e8f7'); }
    },
  },
  rack: {
    lasts: 1.8,
    sounds: ['servers', 'dead'],
    // shut down for the day by an answer, or no power: a click, nothing more
    poke: th => powerOut() || rackDead(th.x) ? 'dead' : 'servers',
    draw(th, p, a) {
      if (p.sound === 'dead') return;
      for (let y = 73; y < 116; y += 6) {
        lrect(th.x + 18, y, 1, 1, Math.floor(a * 12 + y) % 2 ? '#ff3b30' : '#5a1a16');
        lrect(th.x + 21, y, 1, 1, Math.floor(a * 9 + y / 6) % 2 ? '#f2a23a' : '#5a3a10');
      }
    },
    light: (th, p) => (p.sound === 'dead' ? [] : [{ x: th.x + 13, y: 92, r: 26, cut: 0.45, glow: 0.18, c: '255,70,50' }]),
  },
  // the last rack is H.A.L.G.E.R.D.'s: the lens opens wide and looks back
  halgerd: {
    lasts: 2.2,
    sounds: ['halgerd'],
    draw(th, p, a) {
      const ex = th.x + 11, k = Math.min(1, a / 0.3, (2.2 - a) / 0.3);
      lrect(ex - 1, 66, 6, 5, '#0c0d10'); lrect(ex + 1, 67, 2, 2, k > 0.5 ? '#ff3b30' : '#a8241c');
      if (k > 0.5) lrect(ex + 1, 67, 1, 1, '#ffb3ad');
    },
    light: (th, p, a) => [{ x: th.x + 13, y: 68, r: 18, cut: 0.4, glow: 0.3 * Math.min(1, a / 0.3, (2.2 - a) / 0.3), c: '255,59,48' }],
  },
  // the time clock: the minute, and to a second poke without a card, no
  timeclock: {
    lasts: 2.6,
    sounds: ['beep', 'buzz'],
    poke: (th, p) => p.streak > 1 ? 'buzz' : 'beep',
    draw(th, p, a) {
      // Müller's card going in this morning has the sign (render/house.js drawTimeClock)
      if (ARRIVAL.stamped !== null && clock - ARRIVAL.stamped < 2.6) return;
      const { x, y } = TIME_CLOCK, no = p.sound === 'buzz', s = no ? 'NO CARD' : hhmm(dialTime());
      lrect(x + 10, y + 11, 2, 2, no ? (blink(a, 3) ? '#ff4d4d' : '#5a1a1a') : '#5dff8a');
      const w = signWidth(s) + 3, up = Math.min(3, Math.floor(a * 12)), L = x + 6 - Math.floor(w / 2);
      lrect(L, y - 11 - up, w, 9, INK); lrect(L + 1, y - 10 - up, w - 2, 7, no ? '#3a1414' : '#12321f');
      text3(lx, s, L + 2, y - 9 - up, no ? '#ff6b5b' : '#5dff8a');
    },
  },
  // Müller's car, locked from afar: it blinks twice, and its headlights come
  // on and stay on for a while - a second poke turns them off again
  car: {
    lasts: p => p.lights ? LIGHTS_FOR : 1.2,
    sounds: ['chirp'],
    poke(th, p) { p.lights = !(p.was?.lights && clock - p.was.at < LIGHTS_FOR); return 'chirp'; },
    draw(th, p, a) {
      const { x, y } = th, flash = a < 0.3 || (p.lights && a > 0.55 && a < 0.85);
      if (flash) { for (const fx of [x + 1, x + 66]) lrect(fx, y - 10, 3, 2, '#f2a23a'); lrect(x + 1, y - 13, 3, 3, '#ff6b5b'); }
      if (!p.lights) return;
      lrect(x + 66, y - 13, 3, 3, '#fffbe0');
      lrect(x + 69, y - 14, 6, 5, 'rgba(255,246,200,0.35)'); lrect(x + 75, y - 15, 7, 7, 'rgba(255,246,200,0.16)');
    },
    light: (th, p) => [p.lights ? { x: th.x + 72, y: th.y - 12, r: 30, cut: 0.5, glow: 0.3, c: '255,240,190' } : null],
  },
  // the boss's: it honks, and the third poke in a row sets off its alarm
  bossCar: {
    lasts: p => p.sound === 'alarm' ? 3 : 0.6,
    sounds: ['horn', 'alarm'],
    poke(th, p) { if (p.streak < 3) return 'horn'; lookRound('eg', th.x + 35, '!'); return 'alarm'; },
    draw(th, p, a) {
      const { x, y } = th, on = p.sound === 'alarm' ? blink(a, 2) : a < 0.45;
      if (!on) return;
      lrect(x + 66, y - 13, 3, 3, '#fffbe0'); lrect(x + 1, y - 13, 3, 3, '#ff6b5b');
      if (p.sound === 'alarm') for (const fx of [x + 1, x + 66]) lrect(fx, y - 10, 3, 2, '#f2a23a');
      lrect(x + 69, y - 14, 6, 5, 'rgba(255,246,200,0.35)');
    },
    light: (th, p, a) => [(p.sound === 'alarm' ? blink(a, 2) : a < 0.45) ? { x: th.x + 72, y: th.y - 12, r: 30, cut: 0.5, glow: 0.3, c: '255,240,190' } : null],
  },
  // the snowman wobbles, and some of him comes down; poked again and again he
  // has whoever is out there look round
  snowman: {
    lasts: 1.1,
    sounds: ['thump'],
    poke(th, p) { if (p.streak === 3) lookRound('eg', th.x, 'heart'); return 'thump'; },
    draw(th, p, a) {
      for (let i = 0; i < 7; i++) {
        const b = a - i * 0.05;
        if (b < 0 || b > 0.8) continue;
        const x = th.x + (i % 2 ? 1 : -1) * (3 + i + Math.round(b * (4 + i))), y = Math.min(th.box[3] + 1, Math.round(th.box[3] - 25 + i * 2 + 60 * b * b));
        lrect(x, y, i % 3 ? 1 : 2, 1, i % 3 ? '#ffffff' : '#dfe8f1');
      }
    },
  },
  // a tree is shaken: a handful of what it wears comes down, or the snow off
  // its boughs; and out of the old one, every third time, a bird
  tree: {
    lasts: 2.6,
    sounds: ['rustle'],
    draw(th, p, a) {
      const look = treeLook(), white = snowLies(), P = white ? ['#ffffff', '#dfe8f1'] : look === 'blossom' ? FALLEN.petals : look === 'green' || look === 'fresh' || look === 'buds' ? ['#5aa85b', '#86c46f'] : FALLEN.leaves;
      if (white || look !== 'bare') for (let i = 0; i < (look === 'buds' ? 5 : 14); i++) {
        const b = a - (i % 7) * 0.09;
        if (b < 0) continue;
        const reach = th.box[2] - th.x, x = th.x + ((i * 37) % (reach * 2)) - reach + (white ? 0 : Math.round(Math.sin(b * 5 + i) * 3 - b * 4)), y = th.cy - 18 + (i * 13) % 28 + Math.round(white ? 90 * b * b : b * (17 + i % 5 * 3));
        // down to the wall, and behind it
        if (y < 102) leaf(lrect, x, y, P[i % P.length], i % 3, !white && Math.floor(b * 7 + i) % 3 === 0);
      }
      if (th.id === 'tree_old' && p.n % 3 === 0 && a < 1.7) { const x = th.x + 8 + Math.round(a * 70), y = Math.round(th.cy - 14 - Math.sin(Math.min(1, a / 1.7) * 1.9) * 24), up = Math.floor(a * 12) % 2; if (y >= 45 && x < 860) { lrect(x, y, 4, 2, INK); lrect(x + 4, y, 1, 1, '#f2c230'); lrect(x + (up ? 0 : 1), y + (up ? -2 : 2), 3, up ? 2 : 1, INK); } }
    },
  },
  // the heap shakes and a few hop up; with the cat in it, two eyes look out
  // (render/season.js shakes it)
  leafheap: {
    lasts: 1,
    sounds: ['rustle'],
    draw(th, p, a) {
      for (let i = 0; i < 9; i++) { const b = a - i * 0.04; if (b < 0 || b > 0.7) continue; leaf(lrect, th.x + (i % 2 ? 1 : -1) * (2 + i * 2 + Math.round(b * 12)), Math.min(HEAP.y, Math.round(HEAP.y - 9 - 38 * b + 62 * b * b)), FALLEN.leaves[i % 5], i % 3, i % 4 === 0); }
      if (catInLeaves() && a < 0.9) { lrect(th.x - 2, HEAP.y - 6, 1, 1, '#e8f6a0'); lrect(th.x + 2, HEAP.y - 6, 1, 1, '#e8f6a0'); }
    },
  },
  // a basket is nudged: what lies on top hops, and falls back in
  basket: {
    lasts: 0.9,
    sounds: ['rustle'],
    poke(th) { if (!levelOf(th.basket)) lookRound(th.floor, th.x, '?'); return 'rustle'; },
    draw(th, p, a) {
      const { fill } = BASKETS[th.basket], n = Math.min(2, levelOf(th.basket));
      for (let i = 0; i < n; i++) { const k = (a - i * 0.12) / 0.7; if (k > 0 && k < 1) drawBall(th.x + (i ? 2 : -2), Math.round(th.box[1] + 1 - 40 * k * (1 - k)), fill[(p.n + i) % fill.length], false, i); }
    },
  },
  // one of the notes comes off, sails down and is stuck on again: it is drawn
  // with the others (render/desk.js), here only the glue gives
  postits: {
    lasts: FALLS.back,
    sounds: ['rustle'],
    poke(th) { const m = CH.mueller; if (m.visible && !m.off && m.sit && Math.abs(m.x - th.x) < 30) emote(m, '...', 1.8); return 'rustle'; },
    draw() {},
  },
  // Hubert gets his water (sim/hubert.js), and shakes his leaves whatever comes
  hubert: {
    lasts: 0.6,
    sounds: ['rustle', 'glug'],
    poke: (th, p) => askHubert(p.streak, () => hooks.kept?.('watered')),
    draw() {},
  },
  // the paper plane wobbles where it is stuck; every third time Kevin looks up
  paperplane: {
    lasts: 0.9,
    sounds: ['rustle'],
    poke(th, p) { if (p.n % 3 === 0 && th.floor === 'og2') { const k = CH.kevin; if (k.visible && !k.off) emote(k, 'heart', 1.8); } return 'rustle'; },
    draw() {},
  },
  // the rubber duck is squeezed and hops; the day's first time she is glad of it
  duck: {
    lasts: 1.6,
    sounds: ['quack'],
    poke(th, p) { p.found = findDuck(() => hooks.kept?.('duck')); return 'quack'; },
    draw(th, p, a) { if (p.found && a > 0.3) drawEmote(th.x, th.box[1] - (duckToday().afloat ? 0 : 1), 'heart', a - 0.3); },
  },
  ducklings: { lasts: 0.9, sounds: ['cheep'], draw() {} },
  // the fly is off before the click has landed (sim/fly.js)
  fly: { lasts: 0.3, sounds: ['buzz'], poke: () => (pokeFly() ? 'buzz' : null), draw() {} },
  // a fan runs at full tilt for a while; on a cold day it has to be asked
  fan: {
    lasts: 4,
    sounds: ['hvac'],
    poke: th => { FANS.hard[th.fan] = clock + 4; return 'hvac'; },
    draw(th, p, a) {
      const way = th.fan === 'marketing' ? -1 : 1, x = way > 0 ? th.box[2] + 2 : th.box[0] - 2, y = th.box[1] + 4;
      for (let i = 0; i < 4; i++) { const k = (a * 1.8 + i * 0.27) % 1; lrect(Math.round(x + way * k * 16) - (way < 0 ? 4 : 0), y + i * 3, 4, 1, `rgba(225,240,250,${(0.75 * (1 - k)).toFixed(2)})`); }
    },
  },
  // GlobalCorp FM's mast crackles, and its lamp flashes with two quick rings
  mast: {
    lasts: 1.2,
    sounds: ['static'],
    draw(th, p, a) {
      const { x } = th, y = MAST.tip;
      if (blink(a, 6)) { lrect(x - 1, y - 1, 3, 3, '#ffd9d2'); lrect(x, y, 1, 1, '#ff5a4a'); }
      for (const t0 of [0, 0.3]) {
        const k = (a - t0) / 0.6;
        if (k < 0 || k > 1) continue;
        const r = 3 + Math.round(k * 12), col = `rgba(255,236,170,${(0.9 * (1 - k)).toFixed(2)})`;
        for (let ang = -0.6; ang <= 0.6; ang += 1 / r) { const ox = Math.round(Math.cos(ang) * r), oy = Math.round(Math.sin(ang) * r); lrect(x + ox, y + oy, 1, 1, col); lrect(x - ox, y + oy, 1, 1, col); }
      }
      // and a spark or two runs down the mast
      if (a < 0.5) lrect(x, y + 4 + Math.floor(a * 40), 1, 2, '#fff6c0');
    },
    light: (th, p, a) => [blink(a, 6) ? { x: th.x, y: MAST.tip, r: 18, cut: 0.4, glow: 0.4, c: '255,120,100' } : null],
  },
  // an air-conditioning unit: its fan runs up and down again, and air goes
  // out through the slats; poked on and on, a feather comes out of it
  hvac: {
    lasts: 3,
    sounds: ['hvac'],
    // two pigeons land on the eastern one now and then (render/moments.js)
    poke: th => playing('pigeons') && th.x === ROOF.hvac[1] ? null : 'hvac',
    draw(th, p, a) {
      const { x } = th, turn = Math.floor(fanTurn(a) * 14) % 2;
      // the fan, its blades a cross or a saltire as it goes round
      lrect(x + 23, 89, 13, 13, '#5c6474');
      if (turn) for (let i = 0; i < 13; i++) { lrect(x + 23 + i, 89 + i, 1, 1, INK); lrect(x + 35 - i, 89 + i, 1, 1, INK); }
      else { lrect(x + 29, 89, 1, 13, INK); lrect(x + 23, 95, 13, 1, INK); }
      lrect(x + 28, 94, 3, 3, '#9aa3ad');
      // air out of the slats
      for (let i = 0; i < 5; i++) {
        const k = ((a * 1.4 + i / 5) % 1), alpha = 0.5 * (1 - k) * Math.min(1, (3 - a) / 0.8);
        if (alpha <= 0.02) continue;
        lrect(x + 2 - Math.round(k * 10), 90 + i * 5 - Math.round(k * 3), 2, 1, `rgba(220,226,232,${alpha.toFixed(2)})`);
      }
      if (p.streak < 4) return;
      // a pigeon's feather, blown up out of it and floating down beside it
      const k = Math.min(1, a / 2.6), fx = Math.round(x + 30 + Math.sin(a * 4) * 3 + k * 8), fy = Math.round(a < 0.5 ? 88 - a * 30 : 73 + (a - 0.5) * 18);
      lrect(fx, fy, 3, 1, '#f4f4ef'); lrect(fx + 2, fy + 1, 1, 1, '#c9cfd6');
    },
  },
  // the old snack machine at the back of the third floor, unplugged: a knock
  // on the pane, and every fourth one the thing at the back of C4 slides a
  // little and catches again (the window's C4, src/data/de/data_vending.js)
  snack: {
    lasts: 1.2,
    sounds: ['glass', 'scrape'],
    poke: (th, p) => p.n % 4 === 0 ? 'scrape' : 'glass',
    draw(th, p, a) {
      const { x } = th, t = SNACK.top;
      if (p.sound === 'glass') {
        // the pane shivers: its sheen jumps to and fro
        if (a > 0.45) return;
        const s = Math.floor(a * 14) % 2;
        for (let i = 0; i < 6; i++) lrect(x + 13 - i + s, t + 9 + i * 2, 1, 2, '#8b98b3');
        return;
      }
      const [cx, cy] = SNACK.coil(2, 3), dx = a < 0.5 ? -Math.round(a / 0.5 * 2) : a < 0.7 ? -2 : -1;
      lrect(x + cx, t + cy - 2, 2, 2, SNACK.glass);
      lrect(x + cx + dx, t + cy - 2, 2, 2, '#1f2430');
    },
  },
  // ---- the rooms that had nothing to poke (the operator, 18.12.2026) ----
  // Egon's radio on the workbench: an old hit through its little speaker, and
  // from the third poke in a row it has lost the station
  radio: {
    lasts: 2.2,
    sounds: ['tune', 'static'],
    poke(th, p) { if (p.streak >= 3) return 'static'; lookRound('ug', th.x, 'note'); return 'tune'; },
    draw(th, p, a) {
      const { x } = th;
      if (p.sound === 'static') {
        for (let i = 0; i < 5; i++) if (blink(a + i * 0.13, 7)) { const sx = x + 1 + (i * 5) % 9, sy = 88 - (i * 3) % 7; lrect(sx, sy, 2, 1, '#f4f4ef'); lrect(sx + 1, sy - 1, 1, 1, '#9aa3ad'); }
        return;
      }
      for (const [dx, t0] of [[1, 0], [5, 0.6], [2, 1.2]]) {
        const k = a - t0;
        if (k < 0 || k > 1) continue;
        const nx = x + dx + Math.round(Math.sin(k * 6) * 2), ny = 88 - Math.round(k * 16), col = '#5c6474';
        lrect(nx, ny, 3, 2, col); lrect(nx + 2, ny - 5, 1, 6, col); lrect(nx + 2, ny - 5, 2, 1, col);
      }
    },
  },
  // Egon's dartboard: a dart flies in and sticks, every fifth in the bull
  dartboard: {
    lasts: 1.6,
    sounds: ['dart'],
    poke(th, p) { if (p.n % 5 === 0) lookRound('ug', th.x, 'heart'); return 'dart'; },
    draw(th, p, a) {
      const bull = p.n % 5 === 0, spots = [[3, 3], [9, 4], [4, 9], [8, 8], [10, 6]], [dx, dy] = bull ? [6, 6] : spots[p.n % spots.length];
      const k = Math.min(1, a / 0.25), tx0 = th.x + dx, ty = th.y + dy, fx = Math.round(tx0 + (1 - k) * 60), fy = Math.round(ty - (1 - k) * 10 * Math.sin(k * 3));
      // the dart, point first, its flight behind it, quivering a moment
      lrect(fx, fy, 4, 1, '#c9cfd6'); lrect(fx + 4, fy - 1, 2, 3, bull ? '#d94141' : '#3b82c4');
      if (k === 1 && a < 0.45) lrect(fx + 6, fy - 1 + (Math.floor(a * 30) % 2), 1, 2, '#c9cfd6');
      if (bull && a > 0.25 && a < 1) for (const [sx, sy] of [[-3, 0], [3, 0], [0, -3], [0, 3]]) lrect(tx0 + sx, ty + sy, 1, 1, '#fff6c0');
    },
  },
  // the pegboard over the workbench: a tool comes off its hook onto the bench,
  // and Egon does not like that
  pegboard: {
    lasts: 1.4,
    sounds: ['clang'],
    poke(th) { lookRound('ug', th.x + 40, 'anger'); return 'clang'; },
    draw(th, p, a) {
      const [dx, h, col] = PEG_TOOLS[(p.n - 1) % PEG_TOOLS.length], tx0 = th.x + dx;
      // where it hung: the board and its holes
      lrect(tx0 - 1, 68, 4, h, '#c9a46a');
      for (let px = tx0 - 1; px < tx0 + 3; px++) for (let py = 68; py < 68 + h; py++) if ((px - th.x - 3) % 4 === 0 && (py - 67) % 4 === 0) lrect(px, py, 1, 1, '#8a6a46');
      const k = Math.min(1, a / 0.32), y = Math.round(68 + k * k * (94 - h - 68));
      if (k < 1) { lrect(tx0, y, 2, h, col); lrect(tx0 - 1, y, 4, 2, col); return; }
      // on the bench, lying
      lrect(tx0 - 2, 94, h, 2, col); lrect(tx0 - 2, 93, 2, 1, col);
    },
  },
  // the fuse box in the corridor: it crackles, and its red breaker flips
  fusebox: {
    lasts: 1.2,
    sounds: ['zap'],
    poke(th) { lookRound('ug', th.x, '!'); return 'zap'; },
    draw(th, p, a) {
      const { x } = th;
      for (let i = 0; i < 4; i++) if (blink(a + i * 0.07, 9)) { const sx = x + 5 + (i * 7) % 12, sy = 74 + (i * 5) % 8; lrect(sx, sy, 1, 1, '#fff6c0'); lrect(sx + 1, sy - 1, 1, 1, '#f2c230'); }
      if (a < 0.8) { lrect(x + 16, 76, 1, 5, '#7d848f'); lrect(x + 16, blink(a, 4) ? 76 : 79, 1, 2, '#d94141'); }
    },
  },
  // the store's keypad, on the door that fell shut behind Lena: four digits,
  // and its answer. The code is the one the player has been told
  // (sim/known.js) - not told, the guesses, refused, and after three the lock
  keypad: {
    lasts: 2.2,
    sounds: ['keypad'],
    poke(th, p) {
      const open = knows('cellar');
      p.code = told('cellarNew') ? '1234' : open ? '0000' : GUESSES[(p.n - 1) % GUESSES.length];
      p.word = open ? 'OPEN' : p.streak >= 3 ? 'LOCKED' : 'DENIED';
      return 'keypad';
    },
    draw(th, p, a) {
      const typing = a < 0.7, open = p.word === 'OPEN';
      const word = typing ? p.code.slice(0, Math.min(4, 1 + Math.floor(a / 0.16))) : p.word;
      displaySays(word, th.x - 12, 70, 24, typing ? '#e9c46a' : open ? '#5dff8a' : '#e0443a', 0);
      lrect(th.x + 4, 79, 1, 1, typing ? '#e9c46a' : open ? '#5dff8a' : blink(a, 4) ? '#e0443a' : '#5a2226');
    },
  },
  // the archive's ladder takes a weight, and a file comes off the top shelf
  ladder: {
    lasts: 2,
    sounds: ['creak'],
    poke(th) { lookRound('ug', th.x, '!'); return 'creak'; },
    draw(th, p, a) {
      const { x } = th;
      if (a < 0.7 && blink(a, 5)) { lrect(x - 3, 80, 2, 1, '#5c6474'); lrect(x + 14, 83, 2, 1, '#5c6474'); }
      const k = (a - 0.45) / 0.35;
      if (k < 0) return;
      // its gap in the top row (art/floors.js folderShelf at 812, the top row from 54)
      lrect(x - 18, 56, 4, 12, '#3d2c1c');
      const fx = x - 18, c = ['#c0392b', '#2f5f9e', '#2f9e5b', '#e0a91a'][p.n % 4];
      if (k < 1) { const fy = Math.round(56 + k * k * (118 - 56 - 12)); lrect(fx, fy, 5, 13, INK); lrect(fx + 1, fy + 1, 3, 11, c); return; }
      // down on the floor, the dust going up
      lrect(fx - 3, 117, 13, 4, INK); lrect(fx - 2, 118, 11, 2, c);
      const d = a - 0.8;
      if (d < 0.8) for (const [sx, dir] of [[fx - 5, -1], [fx + 11, 1]]) lrect(sx + dir * Math.round(d * 8), 115 - Math.round(d * 6), 2, 2, `rgba(200,190,170,${(0.8 * (1 - d / 0.8)).toFixed(2)})`);
    },
  },
  // HR's sign: a letter of the family comes off and lands on the floor
  sign: {
    lasts: 1.8,
    sounds: ['tink'],
    poke(th) { lookRound('og4', th.x + 36, '?'); return 'tink'; },
    draw(th, p, a) {
      const at = letterAt(tx('sign.family'), th.x, 72, p.n);
      if (!at) return;
      const [lx0, ch, w] = at, k = Math.min(1, a / 0.45), y = Math.round(th.y + 3 + k * k * (116 - th.y - 3));
      lrect(lx0, th.y + 3, w, 5, '#f4f4ef');
      text3(lx, ch, lx0 + Math.round(k * 3), y, '#c0392b');
    },
  },
  // the works council's pinboard: a note comes loose and flutters down
  pinboard: {
    lasts: 2.4,
    sounds: ['rustle'],
    poke(th) { lookRound('og4', th.x + 15, '?'); return 'rustle'; },
    draw(th, p, a) {
      const notes = pinboardNotes(th.x, th.y, 9), [px, py, col] = notes[(p.n - 1) % notes.length];
      lrect(px, py, 7, 7, '#b88b5a');
      const k = Math.min(1, a / 1.8), x = px + Math.round(Math.sin(k * 9) * 5 + k * 6), y = Math.round(py + k * (118 - py));
      lrect(x, y, 5, 3, INK); lrect(x + 1, y, 3, 2, col);
    },
  },
  // the training room's whiteboard: the projector finds nothing, and its
  // NO SIGNAL wanders over the screen; on the fifth go it meets the corner
  beamer: {
    lasts: 4,
    sounds: ['beep'],
    poke(th, p) { if (p.n % 5 === 0) lookRound('og4', th.x + 40, 'heart'); return 'beep'; },
    draw(th, p, a) {
      const X = th.x + 6, Y = th.y + 6, w = 70, h = 32, s = 'NO SIGNAL', sw = signWidth(s) + 3, span = [w - sw, h - 9], corner = p.n % 5 === 0;
      lrect(X, Y, w, h, '#1f4fa8');
      // a bounce to and fro along each axis; the fifth starts where its way ends in the corner
      const go = (len, v, from) => { const d = ((from + v * a) % (2 * len) + 2 * len) % (2 * len); return Math.round(d > len ? 2 * len - d : d); };
      const bx = corner ? go(span[0], 14, span[0] - 14 * 3.2) : go(span[0], 14, (p.n * 11) % span[0]);
      const by = corner ? go(span[1], 7, span[1] - 7 * 3.2) : go(span[1], 7, (p.n * 5) % span[1]);
      lrect(X + bx, Y + by, sw, 9, '#0b0f12'); text3(lx, s, X + bx + 2, Y + by + 2, corner && a > 3.1 ? '#f2c230' : '#f4f4ef');
    },
  },
  // the meeting room's television: a video call, and somebody is muted
  call: {
    lasts: 3.2,
    sounds: ['chime'],
    poke(th) { lookRound('og1', th.x + 20, '...'); return 'chime'; },
    draw(th, p, a) {
      const { x, y } = th, faces = ['#efc4a0', '#c99a72', '#f2d2b6', '#a87650'];
      for (let i = 0; i < 4; i++) { const cx = x + 3 + (i % 2) * 17, cy = y + 3 + (i >> 1) * 6; lrect(cx, cy, 16, 5, '#2a3a52'); lrect(cx + 6, cy + 1, 4, 3, faces[i]); lrect(cx + 5, cy + 4, 6, 1, '#5c6474'); }
      if (blink(a, 1.5)) lrect(x + 33, y + 4, 1, 3, '#e0443a');
      displaySays('YOU ARE ON MUTE', x + 3, y + 14, 34, '#f4f4ef', a, '#c0392b');
    },
  },
  // the accounts' adding machine: the keys, and a strip that grows with every
  // poke in a row; from the fourth Frau Elster looks round
  adder: {
    lasts: 2,
    sounds: ['rattle'],
    poke(th, p) { if (p.streak >= 4) lookRound('og1', th.x, 'money'); return 'rattle'; },
    draw(th, p, a) {
      const { x, top } = ADDER, len = Math.round(Math.min(1, a / 1.1) * Math.min(20, 4 + p.streak * 3));
      for (let i = 0; i < len; i++) { const sy = top - 4 - i, sx = x + 4 + (i > 12 ? Math.min(4, i - 12) : 0); lrect(sx, sy, 5, 1, '#f4f4ef'); if (i % 2) lrect(sx + 1, sy, 3, 1, '#9aa3ad'); }
      if (a < 0.7) lrect(x + 2 + (Math.floor(a * 14) % 4) * 2, top + 4 + Math.floor(a * 7) % 2 * 2, 1, 1, '#f2c230');
    },
  },
  // the sales chart: the forecast goes up, bar by bar, and then all of it down
  chart: {
    lasts: 2.6,
    sounds: ['rustle'],
    poke(th) { lookRound('og1', th.x + 18, '...'); return 'rustle'; },
    draw(th, p, a) {
      const { x } = th;
      lrect(x + 2, 60, 32, 18, '#f4f4ef');
      for (let i = 0; i < 5; i++) {
        const up = Math.min(1, Math.max(0, (a - i * 0.12) / 0.4)), down = Math.min(1, Math.max(0, (a - 1.4) / 0.5));
        const h = Math.max(1, Math.round(4 + i * 3 + up * (2 + i) - down * (3 + i * 4)));
        lrect(x + 4 + i * 6, 78 - h, 4, h, down > 0 ? '#c0392b' : '#2f9e5b');
      }
      lrect(x + 4, 78, 28, 1, INK);
    },
  },
  // the sales team's bell: rung for a deal that is not there
  bell: {
    lasts: 1.4,
    sounds: ['bell'],
    poke(th) { lookRound('og1', th.x, 'money'); return 'bell'; },
    draw(th, p, a) {
      const { x, y } = th, sw = Math.round(Math.sin(a * 22) * 2 * Math.max(0, 1 - a / 1.2));
      lrect(x + 3 + sw, y + 11, 2, 3, INK); lrect(x + 3 + sw, y + 12, 2, 1, '#a8862e');
      if (a < 0.8 && blink(a, 6)) for (const [sx, sy] of [[-3, 7], [10, 7], [-2, 4], [9, 4]]) lrect(x + sx, y + sy, 1, 1, '#f0d77a');
    },
  },
  // the telephone on the open-plan desk with its screen off: it rings twice,
  // and nobody answers it, not even whoever sits at that desk
  phone: {
    lasts: 2.4,
    sounds: ['trill'],
    poke(th) { lookRound('og3', th.x, '...'); return 'trill'; },
    draw(th, p, a) {
      const { x, y } = th, rings = a < 0.75 || (a > 1.1 && a < 1.85);
      if (rings) {
        const j = Math.floor(a * 28) % 2;
        lrect(x, y - 3, 7, 2, '#c4ba9a'); lrect(x, y - 4 - j, 7, 2, INK); lrect(x + 1, y - 3 - j, 5, 1, HANDSET);
        for (const [sx, dir] of [[x - 2, -1], [x + 8, 1]]) { lrect(sx, y - 6, 1, 2, '#5c6474'); lrect(sx + dir, y - 8, 1, 2, '#5c6474'); }
      }
      lrect(x + 3, y, 3, 1, blink(a, 3) ? '#ff4a3d' : '#7d7660');
    },
  },
  // the canteen's microwave (art/fixtures.js): it runs, and pings; the third
  // in a row had an egg in it, and the cook looks round at that
  micro: {
    lasts: 2.6,
    sounds: ['ping', 'thump'],
    poke(th, p) {
      const cook = HOUSE.koch, near = cook?.visible && cook.floor === 'eg' && !cook.inCab && Math.abs(cook.x - th.x) < 140;
      if (p.streak === 3) { if (near) emote(cook, 'anger', 2); return 'thump'; }
      if (near) emote(cook, '?', 1.6);
      return 'ping';
    },
    draw(th, p, a) {
      const { x } = th, { top } = MICROWAVE, egg = p.sound === 'thump', runs = egg ? a < 0.5 : a < 1.75;
      lrect(x + 2, top + 2, 14, 10, runs ? '#e9c46a' : egg ? '#f4efe1' : MICROWAVE.glass);
      if (runs) { const k = Math.floor(a * 3) % 6; lrect(x + 4 + (k < 3 ? k : 6 - k) * 2, top + 8, 4, 3, '#f4f4ef'); }
      if (egg && !runs) for (const [sx, sy] of [[3, 3], [7, 2], [10, 5], [5, 7], [12, 3]]) lrect(x + sx, top + sy, 2, 2, sy % 2 ? '#f2c230' : '#e0b030');
      lrect(x + 18, top + 3, 3, 1, runs ? '#5dff8a' : blink(a, 3) ? '#5dff8a' : '#12321f');
    },
  },
  // the ashtray: somebody did not put theirs out
  ashtray: {
    lasts: 4,
    sounds: ['tink'],
    draw(th, p, a) {
      const { x } = th;
      lrect(x + 4, 93, 1, 1, Math.floor(a * 3) % 2 ? '#ff8a3a' : '#c2410c');
      for (let i = 0; i < 6; i++) {
        const k = ((a * 0.5 + i / 6) % 1), alpha = 0.6 * (1 - k) * Math.min(1, a / 0.4, (4 - a) / 0.8);
        if (alpha <= 0.02) continue;
        lrect(x + 4 + Math.round(Math.sin(k * 6 + a) * 2 * k), 92 - Math.round(k * 22), 1, 2, `rgba(200,206,214,${alpha.toFixed(2)})`);
      }
    },
  },
  // a plant shivers, and every other time lets a leaf go
  plant: {
    lasts: 2.6,
    sounds: ['rustle'],
    draw(th, p, a) {
      const { x, y } = th;
      if (a < 0.6) {
        const s = Math.floor(a * 16) % 2;
        for (const [dx, dy] of [[-2 - s, 2], [-3 + s, 6], [13 + s, 2], [14 - s, 6]]) lrect(x + dx, y + dy, 1, 2, '#5c6474');
      }
      if (p.n % 2 === 0) return;
      // it comes off the crown and lands beside the pot, one side or the other
      const left = p.n % 4 === 1, k = Math.min(1, a / 1.2), from = x + (left ? 2 : 8), to = x + (left ? -3 : 12);
      const fy = Math.round(lerp(y + 4, y + 14, k)), fx = Math.round(lerp(from, to, k) + Math.sin(a * 7) * 1.5 * (1 - k));
      lrect(fx, fy, 2, 1, '#3f9a63'); lrect(fx + (k < 1 ? 1 : 2), fy, 1, 1, '#276749');
    },
  },
  // the corridors, the anteroom, Torben's room, the IT office and marketing
  // (render/pokes-rooms.js)
  ...ROOM_KINDS,
  ...THEME_KINDS,
};
