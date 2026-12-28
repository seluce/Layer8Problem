import { FLOORS, SKY_H, drawnRooms, isSet, worldY } from '../sim/places.js';
import { chars, env } from '../sim/state.js';
import { housePeople } from '../sim/offstage.js';
import { walkersOn } from '../sim/walkons.js';
import { WEATHER } from '../sim/weather.js';
import { rainHard } from '../sim/storm.js';
import { snowLevel } from '../sim/snow.js';
import { GALA } from '../sim/gala.js';
import { passers } from './street.js';
import { TUBE, tubeOut } from '../art/lived.js';

// What the picture sounds like while the player looks around (8.0). The stage
// only says what is to be heard and how loud, by id; the game makes the sound
// (src/engine/engine_ambience.js) and decides whether it plays at all. Read off
// the camera's view, the house's people, the clock and the weather - nothing
// here draws a die or writes the world.
//
// A room is a mix of BEDS, the sounds the game synthesises (the air, the
// mains hum, the server fans, a fridge, the basement's tube, wind, the town,
// rain), and at most one TEXTURE, a recording bought for the kind of room
// (voices and cutlery in the canteen, keyboards in an office). A texture the
// game has no file for is simply not heard. Every level is 0 to 1, weighted
// by how much of the picture the room takes, so a picture of three rooms is
// as loud as a picture of one.

/** The beds the game can make, by id: src/engine/engine_ambience.js has a
 *  voice for each, and the week suite holds the two lists together. */
export const BEDS = ['air', 'hum', 'servers', 'fridge', 'buzz', 'wind', 'traffic', 'rain'];
/** The bought recordings, by id: tools/make-ambience.mjs describes each one. */
export const TEXTURES = ['office', 'canteen', 'kitchen', 'workshop', 'roof'];

/** A kind of room: its beds, and its texture with how many people make it
 *  full (`crowd`; 0: it is there with nobody, the town on the roof). */
export const ROOM_SOUND = {
  office: { air: 0.5, hum: 0.25, texture: 'office', crowd: 3 },
  boss: { air: 0.35, hum: 0.15, texture: 'office', crowd: 6 },
  corridor: { air: 0.65, hum: 0.15 },
  it: { air: 0.5, hum: 0.35, servers: 0.2, texture: 'office', crowd: 4 },
  kitchen: { air: 0.45, hum: 0.2, fridge: 0.8, texture: 'kitchen', crowd: 2 },
  canteen: { air: 0.5, hum: 0.2, fridge: 0.35, texture: 'canteen', crowd: 5 },
  reception: { air: 0.55, hum: 0.15, traffic: 0.12 },
  hall: { air: 0.3 },
  parking: { wind: 0.35, traffic: 0.8 },
  roof: { wind: 1, traffic: 0.55, texture: 'roof', crowd: 0 },
  site: { air: 0.5, hum: 0.1, traffic: 0.12, texture: 'workshop', crowd: 3 },
  workshop: { air: 0.4, hum: 0.5, texture: 'workshop', crowd: 1 },
  cellar: { air: 0.45, hum: 0.3, buzz: 0.8 },
  server: { air: 0.3, hum: 0.6, servers: 1 },
  archive: { air: 0.3, hum: 0.35, servers: 0.15 },
  washroom: { air: 0.6, hum: 0.1 }
};
/** Every drawn room of every floor and set, by its kind. The bench holds it
 *  against ROOMS (sim/places.js): a room missing here is a silent room. */
export const ROOM_KIND = {
  roof: { roof_west: 'roof', smokers: 'roof', roof_east: 'roof' },
  og5: { anteroom: 'office', corridor: 'corridor', ceo: 'boss' },
  og4: { hr: 'office', works_council: 'office', corridor: 'corridor', training: 'office', torben: 'office' },
  og3: { open_plan: 'office', corridor: 'corridor', open_plan_east: 'office', renovation: 'site' },
  og2: { kitchen: 'kitchen', corridor: 'corridor', it: 'it' },
  og1: { marketing: 'office', corridor: 'corridor', meeting: 'office', accounts: 'office', sales: 'office' },
  eg: { canteen: 'canteen', reception: 'reception', parking: 'parking' },
  ug: { workshop: 'workshop', corridor: 'cellar', server: 'server', archive: 'archive' },
  washroom: { washroom: 'washroom' }
};
/** On the gala's evening the canteen and the reception are the hall, and the
 *  band is its sound. */
const GALA_KIND = { canteen: 'hall', reception: 'hall' };

/** Rain on the roof and the car park, against the windows above ground, not
 *  in the basement. */
const RAIN = { roof: 1, parking: 0.75, site: 0.3 };
export const RAIN_INDOORS = 0.15;
/** Outside the working day the town is quieter. */
export const NIGHT_TRAFFIC = 0.35;
/** And under snow, by how much of it lies (sim/snow.js snowLevel). */
export const SNOW_HUSH = [1, 0.8, 0.6];
const isNight = m => m < 435 || m >= 1090;

/** How loud each passer is heard, and how far beyond the edge of the picture
 *  (in the house's pixels) it still is. */
export const CAR_LOUD = { car: 0.6, taxi: 0.6, police: 0.7, bus: 1, bike: 0.12 };
export const CAR_REACH = 120;

/** Everybody seen on a floor: the IT floor's own, the house's and the walk-ons.
 *  The stage's crowd that gives way (embed.js) is the same list. */
export function peopleOn(f) {
  return [...(f === 'og2' ? chars.filter(c => c.id !== 'dog' && c.visible && !c.off && !c.inElev && !c.upstairs && !c.wc) : []),
    ...housePeople().filter(p => p.visible && p.floor === f && !p.inCab && !p.wc && (f !== 'og2' || p.extra)), ...walkersOn(f)];
}

const overlap = (a0, a1, b0, b1) => Math.max(0, Math.min(a1, b1) - Math.max(a0, b0));
/** How much of the picture's height floor `f` takes. */
function heightShare(f, v) {
  const top = worldY(f, f === 'roof' ? 18 - SKY_H : 18), foot = worldY(f, 190);
  return overlap(v.y0, v.y0 + v.vh, top, foot) / v.vh;
}

/**
 * What view `v` (render/live.js view(): x0, y0, vw, vh, and `set` when the
 * camera is on one) sounds like at draw time `t`: `{ beds, textures, cars }`.
 * `cars` holds one entry per lane with something in it: kind, `pan` from -1
 * (left) to 1, `level`, and whether it comes `toward` the middle.
 */
export function earsOf(v, t) {
  const beds = Object.fromEntries(BEDS.map(b => [b, 0])), textures = Object.fromEntries(TEXTURES.map(x => [x, 0]));
  const night = isNight(env.time), wet = WEATHER.now === 'rain';
  const floors = v.set ? [[v.set, 1]] : FLOORS.map(f => [f, heightShare(f, v)]).filter(([, h]) => h > 0);
  for (const [f, h] of floors) {
    const crowd = peopleOn(f);
    for (const [room, a, b] of drawnRooms(f)) {
      const w = h * (v.set && isSet(f) ? 1 : overlap(v.x0, v.x0 + v.vw, a, b) / v.vw);
      if (w <= 0) continue;
      const kind = (f === 'eg' && GALA.on && GALA_KIND[room]) || ROOM_KIND[f]?.[room], sound = ROOM_SOUND[kind];
      if (!sound) continue;
      for (const bed of BEDS) {
        let level = sound[bed] ?? 0;
        if (bed === 'traffic' && night) level *= NIGHT_TRAFFIC;
        // the hush of it
        if (bed === 'traffic') level *= SNOW_HUSH[snowLevel()];
        if (bed === 'buzz' && f === TUBE.floor && a <= TUBE.x && TUBE.x < b && tubeOut(t)) level = 0;
        // a thunderstorm's comes down harder, and is heard through the glass
        if (bed === 'rain' && wet) level = Math.min(1, (RAIN[kind] ?? (f === 'ug' ? 0 : RAIN_INDOORS)) * rainHard());
        beds[bed] += w * level;
      }
      if (sound.texture) {
        const here = crowd.filter(p => p.x >= a && p.x < b).length;
        const full = sound.crowd ? Math.min(1, here / sound.crowd) : (night ? 0.4 : 1);
        textures[sound.texture] += w * full;
      }
    }
  }
  const eg = floors.find(([f]) => f === 'eg')?.[1] ?? 0, mid = v.x0 + v.vw / 2;
  const cars = !eg ? [] : passers(t).map(p => {
    const cx = p.x + p.long / 2, beyond = Math.max(0, v.x0 - cx, cx - (v.x0 + v.vw));
    const level = eg * CAR_LOUD[p.kind] * Math.max(0, 1 - beyond / CAR_REACH);
    return { slot: p.dir < 0 ? 0 : 1, kind: p.kind, pan: Math.max(-1, Math.min(1, (cx - mid) / (v.vw / 2))), level, toward: Math.sign(mid - cx) === p.dir };
  }).filter(c => c.level > 0);
  return { beds, textures, cars };
}
