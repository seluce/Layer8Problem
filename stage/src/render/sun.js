import { GALA } from '../sim/gala.js';
import { drawnRooms, worldY } from '../sim/places.js';
import { WEATHER } from '../sim/weather.js';
import { sunHours } from '../sim/world.js';
import { DETAIL } from '../core/frame.js';
import { motes } from '../sim/state.js';
import { IT_GLASS } from '../art/rooms.js';
import { GLASS } from '../art/building.js';

// The sun through the windows (01.01.2027). Up to 8.2 two windows of the whole
// house let it in, the IT floor's, which every recorded day shows
// (render/live.js shafts()); nine others had a bright sky in them and nothing
// of it on the floor. In the game every pane lets its own beam fall, in the
// same shape: it comes up around ten, goes across the floor through the day,
// and in the last hour before dusk leans over and turns orange. Worked out from the
// clock alone, so a leap has it where it belongs. In the game only, through a
// hook src/embed.js sets.
export const SUN_UP = [570, 630];
/** How long before dusk it begins to lean, and before night it is gone. */
export const LOW_BEFORE = 45, GONE_BEFORE = 25;
const DAY = [255, 244, 210], LOW = [255, 158, 92];
const part = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a))), mix = (a, b, w) => a + (b - a) * w;

/** Where the sun stands at `time`: how far over (`across`, in pixels of the
 *  floor), how low (`low`, 0 to 1), its colour and how strong it is. */
export function sunAt(time) {
  const { dusk, night } = sunHours(), low = part(time, dusk - LOW_BEFORE, dusk), w = low * low * (3 - 2 * low);
  const sky = WEATHER.now === 'rain' ? 0 : WEATHER.now === 'clear' ? 1 : 0.35;
  const a = mix(0.13, 0.2, w) * sky * part(time, ...SUN_UP) * (1 - part(time, night - GONE_BEFORE, night));
  return { across: 40 * part(time, 600, dusk - LOW_BEFORE), low: w, a, col: DAY.map((c, i) => Math.round(mix(c, LOW[i], w))).join() };
}
/** The beams on `floors` at `time`: `air` from the sill to the floor and
 *  `patch` where it lies, in the floor's own numbers; `room` is as far as the
 *  walls let it go. */
export function sunbeams(floors, time) {
  const s = sunAt(time), out = [];
  if (s.a < 0.004) return out;
  for (const f of floors) {
    // on the evening of the gala the hall has lights of its own
    if (f === 'eg' && GALA.on) continue;
    for (const q of f === 'og2' ? IT_GLASS : GLASS[f] ?? []) {
      if (q.open) continue;
      const room = drawnRooms(f).find(r => q.x0 >= r[1] && q.x0 < r[2]); if (!room) continue;
      // a door of glass lets it in from the floor on, and the lower it comes in the less far it gets
      const door = q.bottom > 100, from = q.bottom + (door ? 8 : 0), k = door ? 0.75 : 1, foot = mix(186, 172, s.low), y = door ? from : 150;
      const r = mix(-43 - s.across, -109, s.low) * k, l = mix(-55 - s.across, -127, s.low) * k, at = (y - from) / (foot - from);
      out.push({ floor: f, x: (q.x0 + q.x1) / 2, room: [room[1], room[2]], col: s.col, a: s.a,
        air: [[q.x0, from], [q.x1, from], [q.x1 + r, foot], [q.x0 + l, foot]], patch: [[q.x0 + l * at, y], [q.x1 + r * at, y], [q.x1 + r, foot - 2], [q.x0 + l, foot - 2]] });
    }
  }
  return out;
}

const shape = (g, P) => { g.beginPath(); P.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); };
/** Laid over the finished picture, where it only adds. `g` in the output's
 *  pixels, `at` from the world to there. */
export function drawSun(g, v, at, floors, time, t) {
  sunbeams(floors, time).forEach((q, n) => {
    if (q.x + 24 < v.x0 || q.air[3][0] > v.x0 + v.vw + 4) return;
    const on = P => P.map(([x, y]) => at(x, worldY(q.floor, y), v)), air = on(q.air), patch = on(q.patch), [x0, y0] = at(q.room[0], worldY(q.floor, 44), v), [x1, y1] = at(q.room[1], worldY(q.floor, 190), v);
    g.save(); g.beginPath(); g.rect(x0, y0, x1 - x0, y1 - y0); g.clip();
    const fall = g.createLinearGradient((air[0][0] + air[1][0]) / 2, air[0][1], (air[2][0] + air[3][0]) / 2, air[2][1]);
    fall.addColorStop(0, `rgba(${q.col},${q.a})`); fall.addColorStop(1, `rgba(${q.col},0.02)`);
    g.fillStyle = fall; shape(g, air); g.fill();
    g.fillStyle = `rgba(${q.col},${q.a * 0.7})`; shape(g, patch); g.fill();
    // the dust in it: half of what floats in the IT floor's, each window's own half in its own place
    if (DETAIL.dust) for (const [i, m] of motes.entries()) {
      if ((i + n) % 2) continue;
      const u = (m.u + n * 0.37) % 1, w = (m.w + n * 0.61) % 1, [A, B, C, D] = air, r = Math.max(1.2, v.s * 0.35);
      const X = mix(mix(A[0], B[0], w), mix(D[0], C[0], w), u), Y = mix(A[1], D[1], u), strong = (0.35 + 0.35 * Math.sin(t * 1.3 + m.ph + n)) * (1 - u * 0.6) * Math.min(1, q.a / 0.13);
      g.fillStyle = `rgba(255,248,225,${strong})`; g.beginPath(); g.arc(X, Y, r, 0, Math.PI * 2); g.fill();
    }
    g.restore();
  });
}
