import { keepFresh } from '../core/fresh.js';

// Who a text brings on for its scene alone (a staging line's `walkOn`):
// nobody of the house, drawn only while the scene stands.
//
// Some have a place of their own on their floor, [x, y] facing `dir`: the
// neighbour in his bathrobe shouting over the fence of the grounds under the
// street lamp (party_outside_7); in the washroom the salesman at the mirror
// (toilet_2), the two who gossip at the basins (toilet_3), the other
// apprentice in Kevin's cloud of body spray (toilet_6), and the finance chief
// before the last cabin (sq_secret_meeting_2a/2b).
//
// The others have no floor: they stand in the scene beside Müller, wherever
// it plays, the way its cast does (sim/scene.js sceneSpots). The coffee
// pool's people from outside the IT floor: Sarah from HR at the machine,
// Bernd and Jürgen from sales, the controller who is new (the coffee pool's
// Torben, not the agile coach), the new intern, the man from McKinsey, the
// technician in overalls (`belt`: his tool belt), Holger from accounts, Frau Sonntag, Frau Gräte at
// the water dispenser, the software salesman and Herr Kowalski with his
// trial machine. The server pool's: HR's 'Cleaner' (`shades`: his
// sunglasses), the courier, the cleaning man, the ISO auditor, the
// carpenter, the vice chief, Jörg the head of IT, the fire brigade's
// commander, the marketing man with the beard, the retired admin, the
// security firm's technician, the data protection officer, the head of
// logistics, the night shift, the working student from accounts and Herr
// Blaschke from building management. `look` borrows another walk-on's
// figure.
export const WALKONS = {
  neighbour: { floor: 'eg', x: 872, y: 108, dir: -1, talk: 1, emote: 'anger' },
  salesman: { floor: 'washroom', x: 45, y: 118, dir: 1 },
  gossip1: { floor: 'washroom', x: 42, y: 118, dir: 1, talk: 1 },
  gossip2: { floor: 'washroom', x: 64, y: 118, dir: -1 },
  azubi: { floor: 'washroom', x: 34, y: 119, dir: 1 },
  cfo: { floor: 'washroom', x: 193, y: 124, dir: 1, talk: 1 },
  sarah: { talk: 1 },
  bernd: { talk: 1 },
  juergen: { talk: 1 },
  newbie: { talk: 1 },
  intern: { talk: 1 },
  consultant: {},
  // Kai-Uwe of Cloud-Force, 'auf dem beigen Anzug' (rep_markus_nemesis_1)
  kaiuwe: { talk: 1 },
  technician: { talk: 1, belt: true },
  holger: { talk: 1 },
  sonntag: { talk: 1 },
  graete: { look: 'gossip1', talk: 1 },
  vendor: { look: 'salesman', talk: 1 },
  kowalski: { talk: 1 },
  fixer: { talk: 1, shades: true },
  courier: { talk: 1 },
  cleaner: { talk: 1 },
  auditor: { talk: 1 },
  carpenter: { talk: 1 },
  vicechef: { talk: 1 },
  joerg: { talk: 1 },
  firefighter: { talk: 1 },
  hipster: { talk: 1 },
  oldadmin: { talk: 1 },
  security: { talk: 1 },
  dpo: { talk: 1 },
  logistics: { talk: 1 },
  nightshift: { talk: 1 },
  student: { talk: 1 },
  blaschke: { talk: 1 },
  // the boss's son, on the bench outside his father's door (sq_wc_fall_3):
  // 'Kopfhörer auf, eine grüne Dose neben sich'
  junior: { talk: 1, wears: 'headphones' },
  // 'Möller, IT (extern)', the man in Müller's shirt who tags along for a
  // day (cof_schatten_1): Müller's figure under a name of its own, so that
  // nothing kept by figure is shared between the two
  moeller: { talk: 1 }
};
/** A walk-on without a place of his own stands in the scene. */
export const inScene = id => !!WALKONS[id] && WALKONS[id].floor == null;

// their figures, one each. `on` while a scene has them; one who stands in
// the scene is given its floor and spot when it opens.
export const WALKERS = Object.fromEntries(Object.entries(WALKONS).map(([id, w]) => [id, {
  id: w.look || id, walkOn: id, pose: 'idle', path: [], walkT: 0, blink: 0, red: 0, bob: 0, lift: 0, prop: null, sit: false, visible: true,
  emote: null, emoteT: 0, emoteAge: 1, emoteReal: false, talk: 0, on: false, floor: null, x: 0, y: 0, dir: 1,
  // on a round of their own through the house (sim/guests.js): what the
  // house's step reads of a person
  round: false, state: 'out', plan: [], wait: 0, speed: 26, blinkAt: 2, inCab: false, ...w
}]));
keepFresh(...Object.values(WALKERS));
/** The walk-ons on this floor, to be drawn there: whom a scene has, and who
 *  is on a round of their own and not in the lift or on the stairs. */
export const walkersOn = floor => Object.values(WALKERS).filter(w => (w.on || (w.round && w.visible)) && w.floor === floor);
