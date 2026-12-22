import { hooks } from '../core/hooks.js';
import { fx } from '../core/util.js';
import { ROOM, SETS, roomAt, worldY } from '../sim/places.js';
import { CH, PEOPLE, S, env } from '../sim/state.js';
import { markLooked } from '../traces/marks.js';
import { GALA } from '../sim/gala.js';
import { guestsAtStops, guestsIn } from '../sim/guests.js';
import { MORNING_LOOK, morningLook } from './marks.js';
import { cam, camT, cut, fade, setCam } from './live.js';

// house: the whole building, every floor stacked (variant A); the others look at the IT floor
export const VIEWS = { house: [450, 0, 0.1226], all: [450, 95, 0.36], kitchen: [150, 104, 1.08], corridor: [410, 104, 1.35], it: [712, 104, 0.9], mueller: [700, 118, 2.2] };
export function updateView(dt) {
  if (fade.dir > 0) { fade.v += dt / fade.out; if (fade.v >= 1) { fade.v = 1; fade.dir = -1; const cb = fade.cb; fade.cb = null; fade.keep = false; if (cb) cb(); } }
  else if (fade.dir < 0) { fade.v -= dt / fade.in; if (fade.v <= 0) { fade.v = 0; fade.dir = 0; } }
  director.idle(dt);
  const k = 1 - Math.exp(-camT.k * dt);
  cam.x += (camT.x - cam.x) * k; cam.y += (camT.y - cam.y) * k; cam.z += (camT.z - cam.z) * k;
  rideWith(director.on && S.mode === 'life' ? director.follow : null, dt);
}

/** A figure stands on whole pixels of the world; the camera glides between
 *  them. Followed by a camera that glides, a walker is drawn a pixel on, then
 *  slides back with the picture, then a pixel on again: at this zoom it shook
 *  three screen pixels forth and back on nearly every frame. So the camera
 *  gives way by exactly the part of a pixel the walker was rounded by. The
 *  walker then crosses the screen as evenly as the camera glides, and the room
 *  goes past in whole pixels, in step with the feet (a frame of the walk is a
 *  pixel of ground, art/figures.js walkFrame). Taken up and let go over a
 *  moment, so neither is seen. */
export const RIDE_EASE = 0.35;
export const riding = { off: 0, w: 0 };
export function rideWith(f, dt) {
  if (f) riding.off = Math.round(f.x) - f.x;
  riding.w = Math.max(0, Math.min(1, riding.w + (f ? dt : -dt) / RIDE_EASE));
  cam.ride = riding.off * riding.w;
}

// how near the other end of the line has to be for one picture, and what the
// picture needs around the two: both sit with their desks to their right
export const TWO_SHOT = 150, TWO_SHOT_ROOM = 110, TWO_SHOT_LEAD = 12;
// How near the camera goes on a scene, by who is in it: Müller alone fills
// the frame (`solo`), a group is held whole with `room` to spare, and nothing
// comes nearer than a scene always came (`z`) unless he is alone. An object,
// so that the variants can be photographed side by side.
export const SCENE_FRAME = { solo: 2.3, room: 70, z: 1.9 };
export const twoShot = (p, other) => !!other && other.floor === p.floor && Math.abs(other.x - p.x) <= TWO_SHOT;

// a look into the house where a guest is at a stop: how long the camera stays,
// and how long until it may look again. No dice in it: the seeded pages of the
// identity check have no guests, and their camera must not miss a draw.
export const GLANCE_HOLD = 7, GLANCE_EVERY = 50;
// ---------- the director: which happening deserves the camera ----------
export const director = {
  on: true, focus: 'it', hold: 0, last: '', pan: 0, glanceIn: 0,
  // In the game, between two scenes: a view the camera keeps while the player
  // chooses what to do next (src/embed.js stageHome). Nothing draws it away;
  // an event's scene still does.
  home: null,
  // an event's scene stands: no line of the day, however loud, takes the
  // picture from what is being read, and no long look at it runs out
  staged: false,
  at: null,
  offer(x, weight, text, who) {
    if (!this.on || this.home || this.staged || S.mode !== 'life') return;
    if (weight < 2 && this.hold > 0) return;
    if (weight < 3 && this.hold > 4) return;
    this.follow = who && CH[who] ? CH[who] : null;
    this.cutTo(x, weight >= 3 ? 1.9 : 1.6, weight >= 3 ? 9 : 7);
  },
  cutTo(x, z, hold) {
    const room = ROOM(x), fresh = room !== this.focus;
    this.focus = room; this.hold = hold; this.z = z;
    this.y = z > 1.8 ? 114 : 110;
    if (fresh) cut(() => setCam(x, this.y, z, 2.5, true)); else setCam(x, this.y, z, 1.4);
  },
  // an event's scene: cut to its place, on its floor, and stay while it
  // stands; a set is shown whole, as wide as the frame
  // Somebody on the line in the same room is in the same picture: it is
  // drawn back until it holds both. Anybody further away is the corner's
  // (render/live.js inset).
  scene(p, other = null, cast = []) {
    if (!this.on) return;
    this.staged = true;
    const set = SETS[p.floor], both = !set && twoShot(p, other);
    // who stands in the scene: alone he is nearer, a group is held whole
    const xs = cast.map(s => s.x).filter(x => x != null), spread = xs.length > 1 ? Math.max(...xs) - Math.min(...xs) : 0;
    // a set and the line in the room are framed first, then a group, then him alone
    const group = xs.length > 1;
    const x = set ? set.w / 2 : both ? (p.x + other.x) / 2 + TWO_SHOT_LEAD : group ? (Math.min(...xs) + Math.max(...xs)) / 2 : p.x;
    this.follow = null; this.focus = `${p.floor}:${roomAt(p.floor, p.x)}`; this.hold = 600;
    this.z = set ? 320 / set.w : both ? Math.min(SCENE_FRAME.z, 320 / (Math.abs(other.x - p.x) + other.span + TWO_SHOT_ROOM))
      : group ? Math.min(SCENE_FRAME.z, 320 / (spread + SCENE_FRAME.room)) : SCENE_FRAME.solo;
    this.y = worldY(p.floor, set ? 104 : 114);
    this.at = [x, this.y, this.z];
    cut(() => setCam(...this.at, 2.5, true));
  },
  // a played scene needs more of the room than its people (sim/acts.js view)
  view(floor, x, z, y = 104) { if (!this.on) return; this.at = [x, worldY(floor, y), z]; if (fade.dir <= 0) setCam(...this.at, 1.4); },
  // a played scene looks somewhere else for a moment (sim/acts.js shots), and back
  shot(floor, x, z, y = 112) { if (this.on) cut(() => setCam(x, worldY(floor, y), z, 2.5, true)); },
  sceneAgain() { if (this.on && this.at) cut(() => setCam(...this.at, 2.5, true)); },
  sceneEnd() { this.staged = false; this.hold = Math.min(this.hold, 2.5); },
  // a guest is at something on another floor (sim/guests.js): the courier at
  // reception, Herr Blaschke at the fuse box; or one of the floors' rare
  // moments begins (sim/moments.js). A look, if nothing holds the camera
  // and the last look is a while ago.
  glance(g) {
    // a rare moment does not wait out the pause the guests' looks keep: it
    // comes seldom, and is over soon
    if (!this.on || this.home || this.staged || S.mode !== 'life' || GALA.on || this.hold > 0 || (this.glanceIn > 0 && !g.rare) || fade.dir !== 0) return false;
    this.follow = null; this.focus = `${g.floor}:${roomAt(g.floor, g.x)}`; this.hold = g.lookHold ?? GLANCE_HOLD; this.glanceIn = GLANCE_EVERY;
    // a guest is seen whole; a moment (sim/moments.js) says how near, and how long
    cut(() => setCam(g.x, worldY(g.floor, g.lookY ?? 110), g.lookZ ?? 1.35, 2.5, true));
    return true;
  },
  idle(dt) {
    if (!this.on || this.home || S.mode !== 'life') return;
    this.hold -= dt;
    if (this.glanceIn > 0) this.glanceIn -= dt;
    if (this.staged) return;
    const f = this.follow;
    if (f && this.hold > 0 && fade.dir === 0) {
      if (!f.visible || f.off || f.inElev) { this.follow = null; this.hold = Math.min(this.hold, 1.2); }
      else {
        if (ROOM(f.x) !== this.focus && Math.abs(camT.x - f.x) > 90) { this.focus = ROOM(f.x); this.hold = Math.max(this.hold, 3); }
        setCam(f.x + f.dir * 18, this.y, this.z, 1.6);
      }
    }
    if (this.hold > 0) return;
    this.follow = null;
    // once in the morning: what yesterday left where the camera does not go
    if (env.time < MORNING_LOOK.until) { const yesterday = morningLook(); if (yesterday && this.glance(yesterday)) { markLooked(); return; } }
    // nothing new: drift across what is there
    this.pan -= dt;
    if (this.pan > 0) return;
    this.pan = 8 + fx() * 5;
    // on the evening of the gala the party is downstairs: across the hall, the foyer, the canopy
    if (GALA.on) {
      const shots = [[150, 1.35], [214, 1.6], [96, 1.6], [260, 0.95], [420, 1.35], [560, 1.5]], [gx, gz] = shots[Math.floor(fx() * shots.length)];
      const room = `eg:${gx}`, fresh = room !== this.focus;
      this.focus = room;
      if (fresh) cut(() => setCam(gx - 20, worldY('eg', 108), gz, 2.5, true));
      setCam(gx + 20 * (fx() < 0.5 ? -1 : 1), worldY('eg', 108), gz, 0.12);
      return;
    }
    // nothing on the IT floor asks for the camera: whoever of the guests will
    // be at a stop in the house the longest
    const away = guestsAtStops();
    if (away.length && this.glance(away.reduce((a, b) => (b.wait > a.wait ? b : a)))) return;
    const busyRooms = ['kitchen', 'corridor', 'it'].map(r => [r, PEOPLE.filter(p => p.visible && ROOM(p.x) === r).length + guestsIn('og2', r).length + (r === 'it' ? 0.5 : 0) + fx() * 1.2]);
    busyRooms.sort((a, b) => b[1] - a[1]);
    const r = busyRooms[0][0], cx = { kitchen: [150, 110, 1.25], corridor: [410, 110, 1.3], it: [700, 108, 1.2] }[r];
    const fresh = r !== this.focus;
    this.focus = r;
    if (fx() < 0.18) { cut(() => setCam(450, 95, 0.36, 2.5, true)); this.hold = 6; return; }
    if (fresh) cut(() => setCam(cx[0] - 30, cx[1], cx[2], 2.5, true));
    setCam(cx[0] + 30 * (fx() < 0.5 ? -1 : 1), cx[1], cx[2], 0.12);
  }
};
hooks.offer = (x, weight, text, who) => director.offer(x, weight, text, who);
hooks.glance = g => director.glance(g);
hooks.sceneCut = (p, other, cast) => director.scene(p, other, cast);
hooks.sceneEnd = () => director.sceneEnd();
