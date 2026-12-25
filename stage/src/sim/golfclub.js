import { clock } from './state.js';
import { HOUSE } from './offstage.js';
import { PLACES } from './places.js';
import { VAN } from './goings.js';

// The boss drives to the golf club: on a dry Wednesday, at half past three
// (lives/wichtig.js golf_club; 'Ich habe in 5 Minuten einen hochwichtigen
// Termin beim Golf-Club', sq_phone_parking_blocked). His red car is painted
// among the furniture of the car park (art/floors.js); from the moment he has
// got in it is drawn here, out of its place and away to the right, and then
// the place is empty until the evening.
//
// He is `gone` like everybody who has left the house. A scene that wants him
// after that finds him in the house as always: then he is back, and so is the
// car, for the rest of the day. The game's alone, as the lives are.

/** When he set off, on the stage's clock; null while the car is his place's. */
export const GOLF_CAR = { since: null };
/** Its way: the lamps first, then down onto the lane the parcel van takes,
 *  and out of the picture. Seconds, pixels per second squared, pixels. */
export const GOLF_DRIVE = { lamps: 1.1, pull: 62, top: 105, lane: VAN.y - PLACES.parkingCeo.y, turn: 70 };

export const setOff = () => { GOLF_CAR.since = clock; };
/** He drove off in a scene (sim/favours.js): the car is out of the picture. */
export const sentOff = () => { GOLF_CAR.since = clock - 60; };
export const resetGolfCar = () => { GOLF_CAR.since = null; };
/** Every step of the lives: he is in the house again, so the car is too. */
export function tickGolfCar() {
  const s = HOUSE.wichtig.state;
  // in a scene, or out of one: a set puts him back among the gone (sim/scene.js backFromSet)
  if (GOLF_CAR.since !== null && s !== 'gone' && s !== 'scene') resetGolfCar();
}
/** Whether its place is empty just now. */
export const golfCarOut = () => GOLF_CAR.since !== null && HOUSE.wichtig.state === 'gone';
/** Where it is on its way, from its place: { dx, dy, lamps }. */
export function golfCarAt(t = clock) {
  const s = t - GOLF_CAR.since, d = GOLF_DRIVE, a = Math.max(0, s - d.lamps), full = d.top / d.pull;
  const dx = a < full ? d.pull * a * a / 2 : d.pull * full * full / 2 + d.top * (a - full);
  const k = Math.min(1, dx / d.turn);
  return { dx, dy: d.lane * k * k * (3 - 2 * k), lamps: s < d.lamps && Math.floor(s / 0.2) % 2 === 0 };
}
