import { WW } from '../sim/world.js';
import { SETS, WASHROOM, cabinX } from '../sim/places.js';
import { INK, lx } from './sprites.js';
import { drawChar } from './figures.js';
import { R, box, text3 } from './rooms.js';
import { ceiling, cutWall, floorStrip, lampHousing, lrect, slab } from './furniture.js';
import { fspan } from './floors.js';

// The sets (sim/places.js SETS), each in its own floor numbers. What stands
// in a set for good is painted once per time of day (`paint`, into bx, the
// way a storey is); what a scene changes is drawn live over it from the
// scene's `dress` (`items`, sorted by depth with the people, and `over`,
// in front of everybody), and `lights` are its lamps for the light pass.

// ---------- the washroom ----------
// White tiles with a blue band at the height of the basins, a tiled floor,
// two strip lights. Left to right as WASHROOM has them: the door, the
// mirror over both basins, the paper towels over the bin, the frosted
// window up high with the plunger in the corner under it, three cabins.
export const WASH_LAMPS = [62, 170];
export const doorX = i => WASHROOM.cabin0 + i * WASHROOM.cabinW + 3, DOOR_W = WASHROOM.cabinW - 3;

export function paintWashroom(ph) {
  const w = SETS.washroom.w, [mirX, mirW] = WASHROOM.mirror;
  slab(0, w); ceiling(0, w);
  R(0, 44, w, 68, '#e6ecf0');
  for (let y = 50; y < 112; y += 6) R(0, y, w, 1, '#cfd8de');
  for (let y = 44, row = 0; y < 112; y += 6, row++) for (let x = (row & 1) * 4; x < w; x += 8) R(x, y, 1, 6, '#cfd8de');
  R(0, 90, w, 3, '#6fa8bf'); R(0, 93, w, 1, '#4f8aa3');
  R(0, 44, w, 2, '#00000022'); R(0, 110, w, 2, '#00000022');
  floorStrip([fspan(0, w, 'tile', '#b4c0c9', '#a2aeb8'), fspan(w, WW, 'tile', '#b4c0c9', '#a2aeb8')], 13);
  cutWall(0); cutWall(w - 8);
  for (const x of WASH_LAMPS) { lampHousing(x - 32); R(x - 26, 47, 52, 2, '#f4fbff'); }
  // the door the scene came in by
  box(WASHROOM.door, 66, 18, 46, '#9aa4ae'); box(WASHROOM.door + 2, 68, 14, 44, '#c9cfd6'); R(WASHROOM.door + 4, 70, 10, 40, '#d6dadd'); R(WASHROOM.door + 3, 90, 2, 2, '#5c6474');
  // the mirror, and the basins under it with their taps and pipes
  box(mirX, 58, mirW, 28, '#b9d4e3');
  for (const sx of WASHROOM.sinks) {
    R(sx + 10, 93, 2, 5, '#8a929c'); R(sx + 8, 93, 6, 1, '#8a929c');
    box(sx, 98, 22, 4, '#f4f6f8'); box(sx + 3, 101, 16, 4, '#dfe5ea'); R(sx + 9, 105, 4, 7, '#cfd6dc'); R(sx + 8, 110, 6, 2, '#aab3bb');
  }
  // soap between the basins
  box(WASHROOM.sinks[0] + 21, 94, 5, 5, '#f4f6f8'); R(WASHROOM.sinks[0] + 22, 95, 3, 2, '#e0a0c8');
  // the paper towels over the bin
  box(WASHROOM.towels, 70, 12, 17, '#f4f6f8'); R(WASHROOM.towels + 2, 72, 8, 1, '#cfd6dc'); R(WASHROOM.towels + 3, 86, 6, 3, '#f4f4ef');
  box(WASHROOM.towels + 1, 100, 10, 12, '#8a929c'); R(WASHROOM.towels + 2, 101, 8, 1, '#aab3bb'); R(WASHROOM.towels + 3, 99, 3, 1, '#f4f4ef');
  // the window, frosted: light by day, the night behind it dark
  const glass = ph === 'night' ? '#4a5a74' : ph === 'evening' ? '#d9b8a0' : '#d3e6f0';
  box(WASHROOM.window, 50, 22, 13, glass); R(WASHROOM.window + 10, 51, 1, 11, INK); R(WASHROOM.window + 2, 52, 4, 1, '#ffffff66'); R(WASHROOM.window + 12, 52, 3, 1, '#ffffff66');
  R(WASHROOM.window, 63, 22, 1, '#aab3bb');
  // the cord it is pulled open with
  R(WASHROOM.window + 18, 64, 1, 25, '#8a929c'); R(WASHROOM.window + 17, 89, 3, 3, '#5c6474');
  // the rail over the cabins
  R(WASHROOM.cabin0, 59, WASHROOM.cabins * WASHROOM.cabinW + 3, 2, '#5c6474');
}

// what a scene's dress shows (keys as SET_DRESS.washroom lists them), live
export const lbox = (x, y, w, h, fill) => { lrect(x, y, w, h, INK); lrect(x + 1, y + 1, w - 2, h - 2, fill); };
export const shoes = (x, kind) => {
  if (kind === 'pumps') { lrect(x - 7, 109, 5, 2, '#c8261e'); lrect(x - 7, 111, 1, 1, '#8a1a14'); lrect(x + 2, 109, 5, 2, '#c8261e'); lrect(x + 6, 111, 1, 1, '#8a1a14'); return; }
  lrect(x - 6, 109, 5, 3, INK); lrect(x - 5, 109, 3, 1, '#4a4038'); lrect(x + 1, 109, 5, 3, INK); lrect(x + 2, 109, 3, 1, '#4a4038');
};
// the bowl at the back of a cabin, seen from the side, and its cistern
export function bowl(x0, clogged, t = 0) {
  const bx0 = x0 + DOOR_W - 13;
  lbox(bx0 + 2, 79, 8, 11, '#f4f6f8'); lrect(bx0 + 5, 90, 2, 7, '#cfd6dc');
  lbox(bx0, 98, 11, 6, '#f4f6f8'); lrect(bx0 - 1, 97, 13, 1, '#dfe5ea'); lbox(bx0 + 2, 103, 7, 9, '#e6ebef');
  if (!clogged) return;
  // water to the brim and the paper floating on it
  lrect(bx0 + 1, 97, 9, 1, '#9fd0e8');
  lbox(bx0 + 1, 93, 9, 5, '#f4f4ef'); lrect(bx0 + 3, 91, 5, 2, '#f4f4ef'); lrect(bx0 + 3, 91, 5, 1, INK); lrect(bx0 + 2, 92, 1, 1, INK); lrect(bx0 + 8, 92, 1, 1, INK);
  lrect(bx0 + 3, 95, 4, 1, '#d6dadd');
  if (clogged !== 'over') return;
  // and over the rim, down the front of the bowl and across the cabin's floor
  lrect(bx0 - 2, 97, 3, 15, '#8fc7ee'); lrect(bx0 + 1, 98, 9, 13, 'rgba(143,199,238,0.75)'); lrect(x0, 109, DOOR_W, 3, 'rgba(110,170,215,0.7)');
  for (let k = 0; k < 6; k++) lrect(bx0 - 2 + k * 2, 98 + (Math.floor(t * 26) + k * 5) % 13, 1, 3, '#d6ecfa');
}
export function washroomItems(t, dress, figures) {
  const items = [], busyCabins = dress.busy || [], feet = dress.feet || {};
  // whoever stands at a basin is in the mirror
  const [mirX, mirW] = WASHROOM.mirror;
  const seen = figures.filter(f => !f.sit && f.y >= 118 && f.y <= 133 && f.x >= mirX + 4 && f.x <= mirX + mirW - 4);
  items.push([100, () => {
    lx.save(); lx.beginPath(); lx.rect(mirX + 1, 59, mirW - 2, 26); lx.clip(); lx.globalAlpha = 0.45;
    for (const f of seen) drawChar({ ...f, self: f, mirrored: true, y: f.y - 30, emote: null }, t);
    lx.restore();
    for (let k = 0; k < 8; k++) lrect(mirX + 4 + k, 60 + k * 2, 1, 2, '#ffffff55');
    for (let k = 0; k < 5; k++) lrect(mirX + mirW - 12 + k, 62 + k * 2, 1, 2, '#ffffff55');
  }]);
  // the plunger in the corner, unless somebody has it
  if (dress.plunger !== 'taken') items.push([100, () => { lrect(WASHROOM.plunger + 2, 96, 1, 12, '#a8743f'); lbox(WASHROOM.plunger - 1, 107, 7, 5, '#c8352b'); lrect(WASHROOM.plunger, 108, 5, 1, '#e05a4a'); }]);
  if (dress.window === 'open') items.push([100, () => {
    // tipped in at the top, the night outside over it
    const x = WASHROOM.window; lbox(x, 50, 22, 13, '#141c2c'); lrect(x + 4, 53, 1, 1, '#f6d98a'); lrect(x + 13, 55, 1, 1, '#f6d98a');
    lrect(x - 2, 57, 26, 9, INK); lrect(x - 1, 58, 24, 7, '#8fa6bd'); lrect(x + 11, 58, 1, 7, INK); lrect(x + 1, 59, 6, 1, '#ffffff88'); lrect(x + 14, 59, 5, 1, '#ffffff88');
  }]);
  for (let i = 0; i < WASHROOM.cabins; i++) {
    const x0 = doorX(i), cx = cabinX(i), open = dress.open === i, ajar = dress.ajar === i;
    const inside = figures.some(f => f.y < 113 && Math.abs(f.x - cx) < 10);
    const taken = busyCabins.includes(i) || inside;
    items.push([110, () => {
      lrect(x0, 108, DOOR_W, 4, '#8d99a3');
      if (open || ajar) { lrect(x0, 61, DOOR_W, 47, '#cdd6dc'); lrect(x0, 61, DOOR_W, 1, '#aab3bb'); lrect(x0 + 2, 86, 3, 3, '#f4f4ef'); bowl(x0, open && dress.clogged, t); }
    }]);
    if (feet[i]) items.push([110.5, () => shoes(cx, feet[i])]);
    items.push([112.5, () => {
      if (open) {
        // swung open on its hinge on the right, towards the room
        lrect(x0 + DOOR_W - 2, 61, 4, 50, INK); lrect(x0 + DOOR_W - 1, 62, 2, 48, '#a9bccb');
        return;
      }
      // the rhythm in the middle cabin; the bolt that is gone
      const dx = dress.rattle === i && Math.sin(t * 11) > 0.2 ? 1 : 0, gap = ajar ? 5 : 0;
      lrect(x0 + gap + dx, 63, DOOR_W - gap, 45, INK); lrect(x0 + gap + dx + 1, 64, DOOR_W - gap - 2, 43, '#a9bccb'); lrect(x0 + gap + dx + 1, 64, DOOR_W - gap - 2, 1, '#c3d2de');
      if (gap) lrect(x0, 63, gap, 45, '#3a4250');
      const hx = x0 + gap + dx + 3;
      lrect(hx, 84, 2, 4, '#5c6474');
      if (ajar) lrect(hx, 89, 2, 2, INK);
      else lrect(hx, 89, 2, 2, taken ? '#d94141' : '#3f9a63');
      text3(lx, String(i + 1), x0 + dx + 11, 68, '#5c6474');
    }]);
  }
  // the partitions, over the doors' edges; one of them knocked on
  for (let k = 0; k <= WASHROOM.cabins; k++) {
    const px = WASHROOM.cabin0 + k * WASHROOM.cabinW;
    items.push([112.6, () => {
      const dx = dress.knock === k && Math.sin(t * 17) > 0.5 && Math.sin(t * 2.3) > 0 ? 1 : 0;
      lrect(px + dx, 61, 3, 51, '#7e93a6'); lrect(px + dx, 61, 1, 51, '#93a7b8'); lrect(px + dx, 61, 3, 1, '#5c6474');
    }]);
  }
  return items;
}
// in front of everybody: the cloud of body spray before the mirror
export function washroomOver(t, dress) {
  if (!dress.haze) return;
  const [mirX, mirW] = WASHROOM.mirror;
  lx.save();
  // musk-tinted, or white tiles swallow it
  for (let k = 0; k < 16; k++) {
    const cx = mirX - 4 + ((k * 13) % (mirW + 22)) + Math.sin(t * 0.6 + k) * 3, cy = 72 + ((k * 7) % 44) + Math.cos(t * 0.45 + k * 2) * 2, r = 6 + (k % 4) * 2;
    lx.globalAlpha = 0.2 + 0.06 * Math.sin(t * 2.7 + k);
    lx.fillStyle = k % 3 ? '#b4a2c8' : '#c8b48e';
    for (let dy = -r; dy <= r; dy++) { const hw = Math.round(Math.sqrt(r * r - dy * dy)); lx.fillRect(Math.round(cx - hw), Math.round(cy + dy), hw * 2, 1); }
  }
  lx.restore();
}
export const washroomLights = () => WASH_LAMPS.map(x => ({ x, y: 54, r: 130, cut: 0.92, glow: 0.06, c: '232,244,255' }));

export const SET_ART = { washroom: { paint: paintWashroom, items: washroomItems, over: washroomOver, lights: washroomLights } };
