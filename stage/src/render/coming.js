import { clock, env } from '../sim/state.js';
import { PLACES } from '../sim/places.js';
import { HOUSE } from '../sim/offstage.js';
import { GALA } from '../sim/gala.js';
import { WEATHER } from '../sim/weather.js';
import { BOXES, COMING, SPILT_AT, carAway } from '../sim/coming.js';
import { INK, lx } from '../art/sprites.js';
import { drawChar, drawEmote } from '../art/figures.js';
import { ITEM_DRAW, lrect } from '../art/furniture.js';
import { hooks } from '../core/hooks.js';
import { STREET, busAt, clippedToStreet, rideOn } from './street.js';

// What Müller comes to work with, drawn: his car while it backs into its
// place, its lamps as he locks it, the bus behind the wall, the bicycle he
// leaves in the middle of his parking place, his umbrella and what he shakes
// out of it. Where each of them is, sim/coming.js says; this only paints, in
// the game alone (hooks.comingItems, set in embed.js).

const age = since => clock - since;
const HIS = PLACES.parking, BODY = '#4f81bd', LEFT = HIS.x - 35;
/** Whether the floor leaves his car out: he came without it, or it is on the
 *  move and drawn here (render/marks.js asks, through hooks). */
export const carNotThere = () => carAway() || !!COMING.car;

function car({ dx, back }) {
  const x = Math.round(LEFT + dx);
  ITEM_DRAW.car({ x, y: HIS.y, body: BODY });
  // the reversing lamp
  if (back) lrect(x + 1, HIS.y - 16, 3, 2, '#ffffff');
}
/** Twice, as it is locked. */
function lamps() {
  const age = clock - COMING.blink;
  if (age > 0.7 || Math.floor(age / 0.17) % 2) return;
  for (const x of [LEFT + 66, LEFT + 1]) { lrect(x, HIS.y - 16, 3, 2, '#ffb52e'); lrect(x - 1, HIS.y - 17, 5, 4, 'rgba(255,181,46,0.35)'); }
}
// his bicycle, an orange one: on the dark asphalt a grey one was not to be
// seen. It faces left, the way in; `turn` turns the spokes.
function hisBike(x, y, turn, who, t) {
  const l = Math.round(x) - 12;
  for (const hub of [l + 5, l + 20]) {
    for (const [dx, dy, w, h] of [[-2, -10, 5, 1], [-2, 0, 5, 1], [-5, -7, 1, 5], [5, -7, 1, 5], [-4, -9, 2, 2], [3, -9, 2, 2], [-4, -2, 2, 2], [3, -2, 2, 2]]) lrect(hub + dx, y + dy - 1, w, h, '#aab2bc');
    const up = Math.floor(turn) % 2 === 0;
    lrect(hub - (up ? 0 : 3), y - 6 - (up ? 3 : 0), up ? 1 : 7, up ? 7 : 1, '#7a828c');
  }
  // the fork, the frame's bars, the saddle's post
  for (let i = 0; i < 9; i++) lrect(l + 6 + Math.floor(i / 5), y - 6 - i, 1, 1, '#f08a2c');
  lrect(l + 8, y - 13, 8, 1, '#f08a2c');
  for (let i = 0; i < 7; i++) { lrect(l + 8 + Math.round(i * 0.7), y - 12 + i, 1, 1, '#f08a2c'); lrect(l + 15 - Math.round(i * 0.35), y - 12 + i, 1, 1, '#f08a2c'); lrect(l + 13 + i, y - 6, 1, 1, '#f08a2c'); lrect(l + 15 + Math.round(i * 0.75), y - 12 + i, 1, 1, '#f08a2c'); }
  lrect(l + 5, y - 17, 5, 1, INK); lrect(l + 7, y - 16, 1, 2, '#c9d0d8');
  lrect(l + 13, y - 16, 6, 2, INK); lrect(l + 15, y - 14, 1, 1, '#c9d0d8');
  if (who) rideOn(who, l + 16, y - 7, t);
}
function brolly(me) {
  // no head yet in the first picture of him
  const x = Math.round(me.x) + 2, top = Math.round(me.head?.[1] ?? me.y - 32) - 9;
  lrect(x, top + 5, 1, 22, INK);
  for (const [dy, half] of [[0, 3], [1, 6], [2, 9], [3, 11], [4, 12], [5, 13]]) { lrect(x - half - 1, top + dy, half * 2 + 3, 1, INK); if (dy) lrect(x - half, top + dy, half * 2 + 1, 1, dy < 3 ? '#5a7fb0' : '#3f5f8a'); }
  for (const dx of [-7, 0, 7]) lrect(x + dx, top + 2, 1, 4, '#2f4a6e');
  lrect(x, top - 2, 1, 2, INK);
}
/** The rain off an umbrella, or off him: drops flying to both sides. */
function drops(me) {
  const age = clock - COMING.shook;
  if (age > 1.1) return;
  for (let i = 0; i < 12; i++) {
    const a = (age * 1.6 + i / 12) % 1, side = i % 2 ? 1 : -1, far = 5 + (i * 5) % 11;
    lrect(Math.round(me.x + side * (4 + far * a)), Math.round(me.y - 24 + (i * 7) % 9 - 9 * a + 26 * a * a), 1, 1, WEATHER.now === 'snow' ? '#f3f7fb' : '#a9d3f5');
  }
}

// Egon's boxes of old paper by the cars, one fewer each time he has gone
function pile() {
  for (const [i, [dx, up]] of [[-7, 0], [6, 0], [0, 9]].entries()) {
    if (i >= COMING.boxes) continue;
    const x = BOXES.x + dx, y = BOXES.y - up;
    lrect(x - 6, y - 9, 13, 10, INK); lrect(x - 5, y - 8, 11, 8, '#c08a52'); lrect(x - 1, y - 8, 2, 8, '#e9dcc0'); lrect(x + 2, y - 5, 3, 2, '#f4f4ef');
  }
}
/** His coffee as he runs into the door: over himself, and a puddle that is
 *  there until he is upstairs. */
function coffee(me) {
  const past = clock - COMING.spilt, brown = '#6b4022', wide = Math.min(15, Math.round(past * 16));
  if (past > 0.35) { lrect(SPILT_AT[0] - (wide >> 1), SPILT_AT[1], wide, 2, brown); lrect(SPILT_AT[0] - (wide >> 1) + 2, SPILT_AT[1], Math.max(0, wide - 9), 1, '#8a5a34'); }
  for (let i = 0; past < 0.8 && i < 10; i++) {
    const side = i % 2 ? 1 : -1, far = 3 + (i * 5) % 9;
    lrect(Math.round(me.x - 4 + side * far * past * 1.6), Math.round(me.y - 22 - (i % 4) * 3 * past * 4 + 34 * past * past), 2, 1, brown);
  }
}
/** What somebody has left on Gabi's counter to help oneself from, until nine. */
function giveaway() {
  const x = 422, y = 120;
  lrect(x, y - 8, 13, 9, INK); lrect(x + 1, y - 7, 11, 7, '#c08a52'); lrect(x + 1, y - 7, 11, 1, '#8f6236');
  lrect(x + 2, y - 10, 4, 3, '#f49ac8'); lrect(x + 7, y - 10, 4, 3, '#d9a25f'); lrect(x + 3, y - 4, 7, 3, '#f4f4ef');
}

/** The things of his way in on floor `f`, for the house to sort in. */
export function comingItems(f, t) {
  if (f !== STREET.floor || !COMING.way || GALA.on) return [];
  const me = HOUSE.mueller, items = behindTheWall(me, t);
  if (COMING.car) items.push([HIS.y, () => car(COMING.car)]);
  if (COMING.blink !== null) items.push([HIS.y + 0.1, lamps]);
  if (COMING.inCar) items.push([HIS.y + 0.1, () => drawEmote(HIS.x - 4, HIS.y - 25, COMING.inCar, 1)]);
  if (COMING.bike) items.push([HIS.y, () => hisBike(COMING.bike.x, COMING.bike.y, COMING.bike.x / 5, 'mueller', t)]);
  // it stands there all day, as long as his place is empty
  else if (COMING.way === 'bike' && !(COMING.on && COMING.eye) && hooks.gonePieces?.().has('muellerCar')) items.push([HIS.y - 1, () => { lrect(HIS.x + 3, HIS.y - 7, 1, 6, '#8a929c'); hisBike(HIS.x, HIS.y - 1, 0, null, t); }]);
  if (COMING.boxes) items.push([BOXES.y - 1, pile]);
  if (COMING.spilt !== null) items.push([me.visible && age(COMING.spilt) < 0.8 ? me.y + 0.2 : SPILT_AT[1] - 6, () => coffee(me)]);
  if (COMING.mood === 'mood_snack_4' && env.time < 540) items.push([PLACES.receptionDesk.y + 0.5, giveaway]);
  if (COMING.brolly && me.visible) items.push([me.y + 0.1, () => brolly(me)]);
  if (COMING.shook !== null && me.visible) items.push([me.y + 0.2, () => drops(me)]);
  return items;
}

// ---------- behind the wall ----------
/** The bus that lets him off, and him until he has come round the wall's end:
 *  both stand on the street, and what is in front of it covers them. */
function behindTheWall(me, t) {
  const bus = COMING.bus, there = me.visible && me.behindWall;
  if (!bus && !there) return [];
  return [[-0.9, () => clippedToStreet(() => {
    if (bus) busAt(Math.round(bus.x), 1, bus.x / 5, bus.stands);
    if (!there) return;
    drawChar(me, t);
    if (me.emote && me.head) drawEmote(me.head[0], me.head[1], me.emote, me.emoteAge);
  })]];
}
