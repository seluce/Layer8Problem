import { hooks } from '../core/hooks.js';
import { hhmm } from '../core/util.js';
import { tx } from '../core/text.js';
import { WW } from '../sim/world.js';
import { FLOORS, FLOOR_Y, ST, STREET_Y, X_LEFT, X_RIGHT, Y_BOTTOM, Y_TOP, slotOf, worldY } from '../sim/places.js';
import { clock, dialTime, env } from '../sim/state.js';
import { WEATHER } from '../sim/weather.js';
import { rainHard } from '../sim/storm.js';
import { CAB, HOIST_CAGE, STAIR_DOORS, housePeople } from '../sim/offstage.js';
import { walkersOn } from '../sim/walkons.js';
import { GALA } from '../sim/gala.js';
import { guestsIn } from '../sim/guests.js';
import { ARRIVAL, CLOCK_IN, TIME_CLOCK } from '../sim/arrival.js';
import { shownInScene } from '../sim/scene.js';
import { racksShow } from '../sim/acts.js';
import { INK, drawInto, faintly, lo, lx } from '../art/sprites.js';
import { depthOf, drawChar, drawEmote, inFront } from '../art/figures.js';
import { dressExtras, dressGalaStaff, dressThemes, dressWalkOns } from '../art/cast.js';
import { behindPane, text3 } from '../art/rooms.js';
import { WALL_CLOCKS, drawItem, layerPlate, lrect, tellScreens } from '../art/furniture.js';
import { STAFF, drawGalaOver, drawGalaUnder, galaItems, galaLampOn, galaLights } from '../art/gala.js';
import { RACK_X, STOREYS } from '../art/floors.js';
import { houseScreen } from '../art/screens.js';
import { GLASS, HOIST, hoistFrame, house } from '../art/building.js';
import { mopItems, wetItems } from '../art/wet.js';
import { mopView } from '../sim/mopping.js';
import { gonePieces, markItems, replacedPieces } from './marks.js';
import { fixtureItems } from './fixtures.js';
import { momentsOn } from './moments.js';
import { glossFloor, onFeet } from './gloss.js';
import { roofItems, roofLights } from './roof.js';
import { streetItems, streetLights } from './street.js';
import { LIVED, lunchHot, steamOff, tubeDark } from '../art/lived.js';
import { animalItems } from './animals.js';

// The world canvas: the building, with the IT floor's canvas laid into its
// band and every other floor's live layer drawn over it. Only what the
// camera sees is drawn; the IT floor itself is drawn by drawLive as before
// and copied in unchanged, so the identity check on lo still holds.

dressExtras(); dressGalaStaff(); dressWalkOns(); dressThemes(); tellScreens(houseScreen);
export const wo = document.createElement('canvas');
wo.width = X_RIGHT - X_LEFT; wo.height = Y_BOTTOM - Y_TOP;
export const wctx = wo.getContext('2d');

// which floors a view shows
export const floorsIn = v => FLOORS.filter(f => worldY(f, 190) > v.y0 && worldY(f, 18) < v.y0 + v.vh);

// a room's lamps on another floor: on from a quarter past seven to seven,
// and a few rooms keep theirs on into the evening (a cleaner, the board).
// Sales burns round the clock, because everybody thinks Markus is still there
// (fm_countdown_lights); in the game only, as all of LIVED
export const LATE = { ceo: 1150, server: 1150, corridor: 1150, reception: 1100, canteen: 990 };
export function houseLampOn(f, room) {
  if (hooks.stormLampsOut?.(f, room)) return false;
  if (f === 'eg' && GALA.on) return galaLampOn(room);
  if (LIVED.on && f === 'og1' && room === 'sales') return true;
  // behind the time card a lamp goes out with the last one in the room (sim/evening.js)
  const evening = hooks.eveningLamp?.(f, room);
  if (evening !== undefined) return evening;
  // whoever is still at something in a room has its light on (sim/guests.js)
  if (env.time >= 435 && guestsIn(f, room).length) return true;
  return env.time >= 435 && env.time < (LATE[room] || 1090) && !(f === 'ug' && room === 'archive' && env.time > 900);
}

/** Where the dishes stand behind the canteen's counter (art/furniture.js counterBack). */
export const CANTEEN_DISHES = [50, 72, 94, 116];
export const cabFloor = () => (CAB.to === null ? FLOORS[Math.round(CAB.pos)] : null);
export const MARTEN_SHOWS = 3, MARTEN_ODDS = 80;
/** The racks' two rows of lamps, [lit, dark] each, as the scene's text has
 *  them (staging/displays.js): all red, all green, none, or anyhow. */
const RACK_LAMPS = { red: [['#ff5a4a', '#6a1d17'], ['#ff5a4a', '#6a1d17']], green: [['#5dff8a', '#5dff8a'], ['#5dff8a', '#5dff8a']], dead: [['#14161b', '#14161b'], ['#14161b', '#14161b']], wild: [['#ff5a4a', '#5dff8a'], ['#f2a23a', '#ff5a4a']] };
const RACK_GLOW = { red: '255,90,74', dead: null };
// whoever stands behind the canteen's counter, or behind the DJ's desk, is
// not seen in the floor in front of it
const behindSomething = (p, f) => (f === 'eg' && ((p.y < 123 && (p.x < 138 || (GALA.on && p.x > 190 && p.x < 236))) || (p.y < 132 && p.x > 380 && p.x < 460))) || (f === 'og5' && p.y < 130 && p.x > 710 && p.x < 786);
const racksThere = () => { const gone = gonePieces(); return RACK_X.filter((x, i) => !gone.has(`rack${i + 1}`)); };
/** The sign over the lift: the floor the cabin is at, and which way it goes. */
export function liftSign() {
  const s = tx(`floor.${FLOORS[Math.round(CAB.pos)]}`), moving = CAB.to !== null, x = 333 - s.length * 2 - (moving ? 2 : 0);
  text3(lx, s, x, 54, '#f2a23a');
  if (moving) { const up = CAB.to < CAB.pos, at = x + s.length * 4; lrect(at, up ? 57 : 56, 3, 1, '#f2a23a'); lrect(at + 1, up ? 56 : 57, 1, 1, '#f2a23a'); }
}
export function drawFloorLive(f, t) {
  const storey = STOREYS[f], [left, right] = RACK_LAMPS[racksShow()] ?? [['#5dff8a', '#1f5a32'], ['#f2a23a', '#5a3a10']];
  for (const [i, [x, room]] of storey.lamps.entries()) lrect(x - 26, 47, 52, 2, houseLampOn(f, room) && !tubeDark(f, x, t) && !hooks.lampSaved?.(f, i) ? '#fffbe6' : '#7d848f');
  // what is left of the row when somebody has taken racks away (render/marks.js)
  const racks = f === 'ug' ? racksThere() : [];
  for (const x of racks) for (let y = 73; y < 116; y += 6) {
    lrect(x + 18, y, 1, 1, left[Math.sin(t * 6 + y + x) > 0 ? 0 : 1]);
    lrect(x + 21, y, 1, 1, right[Math.sin(t * 4.3 + y * 2 + x) > 0.4 ? 0 : 1]);
  }
  if (f === 'ug') {
    // H.A.L.G.E.R.D. watches: the lens on the last rack follows Müller through
    // the server room, and scans the room while he is somewhere else
    const m = housePeople().find(p => p.id === 'mueller' && p.visible && p.floor === 'ug'), ex = RACK_X[RACK_X.length - 1] + 11;
    const gaze = m ? (m.x < ex + 2 ? 0 : 1) : Math.floor(t / 2.5) % 2;
    lrect(ex, 67, 4, 3, '#0c0d10'); lrect(ex + 1 + gaze, 68, 1, 1, Math.sin(t * 2) > -0.6 ? '#ff3b30' : '#7a1c16');
    // the marten of the server pool: about every four minutes it sits between
    // two racks for three seconds. Nobody in the house ever sees more of it.
    const n = Math.floor(t / MARTEN_SHOWS);
    const gap = slotOf('gap' + n, RACK_X.length - 1);
    if (slotOf('marten' + n, MARTEN_ODDS) === 0 && racks.includes(RACK_X[gap]) && racks.includes(RACK_X[gap + 1])) {
      const gx = RACK_X[gap] + 26;
      // crouched in the dark of the gap: two eyes, and the tail out on the floor
      const flick = Math.sin(t * 7) > 0 ? 1 : 0;
      lrect(gx, 111, 4, 10, '#0c0d10');
      if (Math.sin(t * 3) < 0.9) { lrect(gx, 114, 1, 1, '#ffe9a8'); lrect(gx + 3, 114, 1, 1, '#ffe9a8'); }
      lrect(gx + 1, 118, 3, 4, '#5a3d28'); lrect(gx + 3, 121, 7, 2, '#5a3d28');
      lrect(gx + 9, 119 - flick, 2, 3, '#5a3d28'); lrect(gx + 10, 118 - flick, 2, 2, '#7a5638');
    }
  }
  // lift A: where the cabin is, and its doors on this floor
  liftSign();
  const open = cabFloor() === f ? CAB.open : 0;
  if (open > 0) {
    lrect(318, 64, 30, 48, '#ddd5b9'); lrect(318, 64, 30, 3, '#f4efd8'); lrect(320, 92, 26, 1, '#9aa3ad'); lrect(318, 108, 30, 4, '#8a8f99');
    CAB.riders.forEach((r, i) => drawChar({ ...r.p, self: r.p, x: 328 + (i % 3) * 5, y: 106, visible: true, path: [], sit: false, dir: 1 }, t));
  }
  const w = Math.round(15 * (1 - open));
  if (w > 0) { lrect(318, 64, w, 48, '#b3bcc6'); lrect(318 + w - 1, 64, 1, 48, '#8f99a4'); lrect(348 - w, 64, w, 48, '#b3bcc6'); lrect(348 - w, 64, 1, 48, '#8f99a4'); }
  // the stairwell door stands open while somebody goes through
  if (STAIR_DOORS[f] > 0) { lrect(461, 67, 24, 45, '#2a3340'); lrect(485, 66, 4, 46, '#7f9a8c'); }
  // the evening of the gala dresses the ground floor (art/gala.js)
  const gala = f === 'eg' && GALA.on;
  if (gala) drawGalaUnder(t);
  // who a played scene brings in (sim/acts.js); whoever rings from a desk of
  // the house has it to themselves meanwhile: who sat there is not seen, and
  // comes into view only a few steps away from it
  const extras = hooks.actExtras?.(f) ?? [];
  const given = p => [...extras, ...(hooks.actSeats?.(f) ?? [])].reduce((v, x) => {
    if (!x.claims || x.who === p) return v;
    const far = Math.abs(x.claims.x - p.x);
    if (!p.path?.length && far < 16 && Math.abs(x.claims.y - p.y) < 14) (x.gave ??= new Set()).add(p);
    return x.gave?.has(p) ? Math.min(v, Math.max(0, Math.min(1, (far - 16) / 12))) : v;
  }, 1);
  // a scene whose text has the room empty has it empty (sim/scene.js)
  const shown = p => given(p) * shownInScene(p, f);
  // (Müller behind the car park's wall is on the street: render/coming.js)
  const people = housePeople().filter(p => p.visible && p.floor === f && !p.behindWall && shown(p) > 0), walkers = walkersOn(f).filter(w => shown(w) > 0);
  // a guest at a desk works at it as anybody does: three of them typed all day
  // at a screensaver, because the desks were only told about the house's own
  const atDesks = [...people, ...walkers, ...extras];
  // a piece a trace draws in its own state is left out (render/marks.js)
  const gone = replacedPieces();
  const items = (gala ? galaItems() : storey.items.filter(it => !gone.has(it.piece))).map(it => [it.y, () => drawItem(it, atDesks)]);
  // (a script that has one of the two act has them in its own hands)
  if (gala) for (const s of STAFF) if (!hooks.actPlays?.(s.id)) items.push([s.y, () => drawChar(s, t)]);
  glossFloor(f, atDesks.filter(p => onFeet(p) && shown(p) >= 1 && !behindSomething(p, f)), t, X_LEFT, FLOOR_Y[f] - Y_TOP);
  // what always stands there, as long as nothing takes its place (art/fixtures.js)
  items.push(...fixtureItems(f, t));
  for (const w of walkers) items.push([depthOf(w), () => faintly(shown(w), () => drawChar(w, t))]);
  for (const p of people) items.push([depthOf(p) + inFront(p), () => faintly(shown(p), () => drawChar(p, t))]);
  // a rare moment of this floor, among its furniture and people (render/moments.js)
  items.push(...momentsOn(f));
  // what decisions left on this floor (src/traces/marks.js)
  items.push(...markItems(f, t));
  // what an event brings with it for as long as it stands (art/site.js)
  items.push(...(hooks.actItems?.(f, t) ?? []));
  // what the player poked while looking around (render/pokes.js, the game's alone)
  items.push(...(hooks.pokeItems?.(f, t) ?? []));
  // and what goes on there between two scenes, in the game (sim/goings.js)
  items.push(...(hooks.goingItems?.(f, t) ?? []), ...(hooks.golfItems?.(f) ?? []));
  // what Müller came with this morning, in the game (sim/coming.js)
  items.push(...(hooks.comingItems?.(f, t) ?? []));
  // what flies off an item he uses down here (render/items.js)
  items.push(...(hooks.itemItems?.(f, t) ?? []));
  if (f === 'eg') items.push([0, () => drawTimeClock()]);
  if (WALL_CLOCKS[f]) items.push([0, () => drawWallClock(f)]);
  // the street behind the car park, and the dishes steaming at lunch (art/lived.js)
  items.push(...streetItems(f, t));
  if (f === 'eg' && !GALA.on && LIVED.on && lunchHot()) items.push([0, () => { for (const x of CANTEEN_DISHES) steamOff(x + 5, 66, t + x, 2); }]);
  // the koi at the glass and the pigeons on the railing, as people come (render/animals.js)
  items.push(...animalItems(f, [...people, ...walkers.filter(w => w.visible), ...extras], t));
  // the sign lit from dusk on, and GlobalCorp FM's mast (render/roof.js)
  if (f === 'roof') items.push(...roofItems(t));
  // the light in room 1.14, on the wall behind whoever passes
  if (f === 'og1') items.push([0, () => room114(t)]);
  // sparks off the mast when it is hit (render/storm.js)
  if (f === 'roof') items.push(...(hooks.mastItems?.() ?? []));
  // rain down the glass and through the open walls, and in front of all on the roof
  if (WEATHER.now === 'rain') {
    // on the glass it is outside: everything on the floor stands in front of it
    items.push([RAIN_ON_GLASS, () => rainOnGlass(f, t, false)], [0, () => rainOnGlass(f, t, true)]);
    if (f === 'roof' && RAIN_SHOW.falls) items.push([999, () => rainFalling(0, WW, 20, 121, t, 7)]);
  }
  // and what it brings into the ground floor (art/wet.js); the gala has its own drizzle
  if (f === 'eg' && WEATHER.now === 'rain' && !GALA.on) items.push(...wetItems(env.time, t));
  // the flakes at the windows and behind the car park, the snowman (render/snow.js)
  items.push(...(hooks.snowItems?.(f, atDesks, t) ?? []));
  // what the trees let fall, Egon's heap, and the fans of the summer (render/season.js)
  items.push(...(hooks.leafItems?.(f, atDesks, t) ?? []), ...(hooks.fanItems?.(f, t) ?? []));
  // everybody's waste paper (render/desk.js)
  items.push(...(hooks.deskItems?.(f, t) ?? []));
  // the rubber duck, and the paper plane on its way to the car park (render/finds.js)
  items.push(...(hooks.findItems?.(f, t) ?? []));
  // what a theme week leaves standing, and who waits about in it (render/theme-left.js)
  items.push(...(hooks.themeItems?.(f, t) ?? []));
  // the floor the cleaner mopped this morning, and Müller's prints across it (sim/mopping.js)
  if (f === 'eg' && !GALA.on) items.push(...mopItems(mopView(env.time)));
  // the mud and the water off everybody's shoes, in the game (render/tracks.js)
  items.push(...(hooks.trackItems?.(f) ?? []));
  items.sort((a, b) => a[0] - b[0]).forEach(i => i[1]());
  if (gala) drawGalaOver(t);
  for (const p of [...people, ...walkers]) if (p.emote && p.head && shown(p) >= 1) drawEmote(p.head[0], p.head[1], p.emote, p.emoteAge);
  hooks.topicOver?.(f);
}

// A clock's hands at the minute the game shows, and the pin they turn on.
function clockHands(cx, cy) {
  const hand = (turn, long, col) => { for (let i = 1; i <= long; i++) lrect(cx + Math.round(Math.sin(turn * Math.PI * 2) * i), cy - Math.round(Math.cos(turn * Math.PI * 2) * i), 1, 1, col); };
  hand(dialTime() / 720, 2, INK); hand(dialTime() / 60, 3, '#5c6474'); lrect(cx, cy, 1, 1, '#d94141');
}
export function drawWallClock(f) { clockHands(WALL_CLOCKS[f].x, WALL_CLOCKS[f].y); }

// The time clock's hands, and what it answers when Müller's card goes in in
// the morning (sim/arrival.js): the lamp, and the minute on a little sign.
const STAMP_SHOWS = 2.6;
export function drawTimeClock() {
  const { x, y } = TIME_CLOCK;
  clockHands(x + 6, y + 6);
  const age = ARRIVAL.stamped === null ? Infinity : clock - ARRIVAL.stamped, lit = age < STAMP_SHOWS;
  lrect(x + 10, y + 11, 2, 2, lit ? '#5dff8a' : ARRIVAL.refused !== null && clock - ARRIVAL.refused < 0.8 ? '#ff5d5d' : '#1f5a32');
  if (!lit) return;
  const s = hhmm(ARRIVAL.minute ?? CLOCK_IN), w = 21, up = Math.min(3, Math.floor(age * 12));
  lrect(x - 4, y - 11 - up, w, 9, INK); lrect(x - 3, y - 10 - up, w - 2, 7, '#12321f'); text3(lx, s, x - 2, y - 9 - up, '#5dff8a');
}

// Room 1.14 (art/floors.js, roomDoor), where the man in grey moved in: its
// light is on at every hour, through the glass strip and under the door, and
// now and then somebody crosses it inside. Knocked at (render/pokes-rooms.js),
// it goes out until `dark`, on the stage's clock.
export const ROOM_114 = { x: 362, every: 41, cross: 2.4, dark: 0 };
export function room114(t) {
  const x = ROOM_114.x, k = (t % ROOM_114.every) / ROOM_114.cross;
  if (t < ROOM_114.dark) return;
  lrect(x + 7, 73, 3, 18, '#f1dfa0'); lrect(x + 7, 73, 1, 18, '#f8ecc0');
  lrect(x + 4, 111, 18, 1, '#fff0b8'); lrect(x + 2, 112, 22, 1, 'rgba(255,231,163,0.5)'); lrect(x, 113, 26, 1, 'rgba(255,231,163,0.25)'); lrect(x + 3, 114, 20, 1, 'rgba(255,231,163,0.1)');
  if (k >= 1) return;
  // the feet under the door, and the shape behind the glass as it passes
  for (const d of [0, 5]) { const fx0 = Math.round(x + 2 + k * 22 - d); if (fx0 >= x + 4 && fx0 <= x + 19) lrect(fx0, 111, 3, 1, '#4a3d28'); }
  if (k > 0.25 && k < 0.6) lrect(x + 7, 75, 3, 14, 'rgba(40,46,58,0.45)');
}

// ---------- the rain (sim/weather.js) ----------
/** Whether the rain is seen falling in the open in front of everything (on
 *  the roof, beside and above the house), or only down the glass and through
 *  the open walls behind the people. */
export const RAIN_SHOW = { falls: true };
export const RAIN_COL = 'rgba(205,222,255,0.55)';
/** Below the fixtures' and the covers' depth: the first thing on a floor. */
export const RAIN_ON_GLASS = -10;
/** Rain falling through a stretch of open air, x0..x1 and top..bottom. */
export function rainFalling(x0, x1, top, bottom, t, seed = 0) {
  // a streak is three long, and ends where the air does
  const w = x1 - x0, h = bottom - top - 3, n = Math.max(4, Math.round(w * (h + 3) / 160 * rainHard()));
  for (let i = 0; i < n; i++) {
    // where a streak falls and when, from one hash, so no two line up
    const k = Math.imul(i + 1, 2654435761) ^ Math.imul(seed + 7, 40503), u = k >>> 0, speed = 70 + (u % 5) * 9;
    lrect(x0 + (u >>> 3) % w, Math.floor(top + (t * speed + (u >>> 11) % h) % h), 1, 3, RAIN_COL);
  }
}
/** A streak of rain down a pane, behind whatever stands inside in front
 *  of the glass (art/rooms.js PANES `over`): the cactus on the sill. */
export function streakOnGlass(q, x, y, h, put = lrect) {
  for (let k = 0; k < h; k++) if (!behindPane(q, x, y + k)) put(x, y + k, 1, 1, RAIN_COL);
}
/** Rain down a floor's windows and through its open walls, where it falls;
 *  `open` true or false takes the one or the other alone. */
export function rainOnGlass(f, t, open) {
  for (const q of GLASS[f] || []) {
    if (open !== undefined && !q.open !== !open) continue;
    if (q.open) { rainFalling(q.x0, q.x1, q.top, q.bottom, t, q.x0); continue; }
    const w = q.x1 - q.x0, h = q.bottom - q.top - 6, n = Math.max(4, Math.round(w * h / 55 * rainHard()));
    for (let i = 0; i < n; i++) streakOnGlass(q, q.x0 + (i * 37) % w, Math.floor(q.top + 4 + (t * (14 + (i % 5) * 4) + i * 13) % h), 2);
  }
}

// The shaft shows where it crosses a slab: between two floors the cut runs
// through it, and a moving cabin passes there. On the floors themselves the
// shaft is behind the wall and the doors.
export const cabTop = pos => 64 + (pos - FLOORS.indexOf('og2')) * ST;
export function drawShaft(shown) {
  const top = cabTop(CAB.pos);
  for (const f of shown) {
    if (f === 'roof') continue;
    const y0 = worldY(f, 18), y1 = worldY(f, 44);
    lrect(318, y0, 30, y1 - y0, '#141824'); lrect(317, y0, 1, y1 - y0, '#5d626c'); lrect(348, y0, 1, y1 - y0, '#5d626c');
    for (let y = y0 + 2; y < y1; y += 6) { lrect(320, y, 1, 3, '#2a3040'); lrect(345, y, 1, 3, '#2a3040'); }
    const a = Math.max(y0, top), b = Math.min(y1, top + 48);
    if (b > a) { lrect(318, a, 30, b - a, '#9aa3ad'); if (top >= y0 && top < y1) lrect(318, top, 30, 2, '#5c6474'); if (top + 46 >= y0 && top + 46 < y1) lrect(318, top + 46, 30, 2, '#5c6474'); lrect(332, Math.max(a, top - 40), 2, Math.max(0, Math.min(b, top) - Math.max(a, top - 40)), '#3a404c'); }
  }
}

// lift B's cage on its rails, outside the east wall
export function drawHoist(shown = FLOORS, right = X_RIGHT) {
  // whoever goes by down at the street goes by behind its steel
  if (shown.includes('eg') && right > HOIST.x0) hoistFrame(lrect, worldY('eg', 44), worldY('eg', 186));
  const y = cabTop(HOIST_CAGE.pos) + 48;
  lrect(HOIST.x0 + 3, y - 46, HOIST.x1 - HOIST.x0 - 6, 46, '#1c1f2b');
  lrect(HOIST.x0 + 4, y - 45, HOIST.x1 - HOIST.x0 - 8, 44, '#3a404c');
  for (const r of HOIST_CAGE.riders) drawChar({ ...r, self: r, x: (HOIST.x0 + HOIST.x1) / 2, y: y - 2, visible: true, path: [], sit: false }, 0);
  for (let x = HOIST.x0 + 6; x < HOIST.x1 - 4; x += 4) lrect(x, y - 45, 1, 44, '#c9a227');
  lrect(HOIST.x0 + 4, y - 3, HOIST.x1 - HOIST.x0 - 8, 3, '#8a929c');
}

export function drawWorld(t, v) {
  const ya = Math.max(Y_TOP, Math.floor(v.y0) - 1), yb = Math.min(Y_BOTTOM, Math.ceil(v.y0 + v.vh) + 1);
  if (yb <= ya) return;
  wctx.drawImage(house, 0, ya - Y_TOP, wo.width, yb - ya, 0, ya - Y_TOP, wo.width, yb - ya);
  // a flash in the clouds, behind everything (render/storm.js); the IT floor has its own
  hooks.stormSky?.(wctx, 0, ya - Y_TOP, wo.width, yb - ya, 0, ya - Y_TOP);
  const shown = floorsIn(v);
  if (shown.includes('og2')) wctx.drawImage(lo, 0, 18, WW, ST, -X_LEFT, 18 - Y_TOP, WW, ST);
  wctx.save(); drawInto(wctx);
  // the leaves on the car park, and the snow there and on the roof, in the
  // game (render/season.js, render/snow.js)
  if (hooks.snowGround) { wctx.setTransform(1, 0, 0, 1, -X_LEFT, -Y_TOP); hooks.leafGround?.(shown); hooks.snowGround(shown); }
  for (const f of shown) {
    wctx.setTransform(1, 0, 0, 1, -X_LEFT, FLOOR_Y[f] - Y_TOP);
    // the IT floor's own picture is the prototype's (render/live.js); its
    // plate beside the stairwell door goes over it, above every head
    if (f === 'og2') layerPlate(447, 4, lrect);
    else drawFloorLive(f, t);
  }
  wctx.setTransform(1, 0, 0, 1, -X_LEFT, -Y_TOP);
  drawShaft(shown);
  drawHoist(shown, v.x0 + v.vw);
  // the rain beside the house and above it, where nothing stands in front
  if (WEATHER.now === 'rain' && RAIN_SHOW.falls) {
    const roofTop = worldY('roof', 18);
    rainFalling(X_LEFT, -6, Y_TOP, STREET_Y, t, 1); rainFalling(WW + 6, X_RIGHT, Y_TOP, STREET_Y, t, 2); rainFalling(-6, WW + 6, Y_TOP, roofTop, t, 3);
  }
  hooks.snowOpen?.(v, t);
  drawInto(null); wctx.restore();
}

// the lamps of the other floors, for the light pass, in world numbers
export function houseLights(v, t = 0) {
  const lamps = [];
  for (const f of floorsIn(v)) {
    for (const l of hooks.actLights?.(f, t) ?? []) lamps.push({ ...l, y: worldY(f, l.y) });
    for (const l of hooks.pokeLights?.(f, t) ?? []) lamps.push({ ...l, y: worldY(f, l.y) });
    // the IT floor's own lamps are render/live.js lightsNow()
    if (f === 'og2') continue;
    for (const [i, [x, room]] of STOREYS[f].lamps.entries()) if (houseLampOn(f, room) && !tubeDark(f, x, t) && !hooks.lampSaved?.(f, i)) lamps.push({ x, y: worldY(f, 54), r: 150, cut: 0.9, glow: 0.07, c: '255,244,214' });
    if (f === 'eg' && GALA.on) for (const l of galaLights(t)) lamps.push({ ...l, y: worldY(f, l.y) });
    if (f === 'ug' && RACK_GLOW[racksShow()] !== null) for (const x of racksThere()) lamps.push({ x: x + 13, y: worldY(f, 92), r: 24, cut: 0.45, glow: 0.12, c: RACK_GLOW[racksShow()] ?? '93,255,138' });
    if (f === 'og1' && t >= ROOM_114.dark) lamps.push({ x: ROOM_114.x + 13, y: worldY(f, 110), r: 26, cut: 0.6, glow: 0.2, c: '255,226,150' });
    if (f === 'roof') for (const l of roofLights(t)) lamps.push({ ...l, y: worldY(f, l.y) });
    if (f === 'eg') for (const l of streetLights(t)) lamps.push({ ...l, y: worldY(f, l.y), box: [l.box[0], worldY(f, l.box[1]), l.box[2], worldY(f, l.box[3])] });
  }
  return lamps;
}
