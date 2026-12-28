import { tx } from '../core/text.js';
import { WW } from './world.js';

// The building, as the simulation knows it. Every floor has its own
// coordinates, x from 0 to WW and y as on the IT floor; the view stacks the
// floors in one world (see FLOOR_Y below).
//
// A scene names a place and never a number: moving a piece of furniture is a
// change to this table and to nothing else.
export const FLOORS = ['roof', 'og5', 'og4', 'og3', 'og2', 'og1', 'eg', 'ug'];

// Lift A and the stairwell run through every floor at the same x, so the
// stretch between them is a corridor or a hall on every floor.
//
// Lift B is the construction hoist bolted to the outside of the east wall for
// the renovation on the third floor and never taken down: an open cage in a
// steel frame from the car park up to the board's floor. It stops where it
// was given a door (LIFT_B_STOPS), and the IT floor was not: its east wall
// has the server rack against it. The radio's 'stuck between the third and
// the fourth floor' is this cage.
export const LIFT_A = 333, LIFT_B = 916, STAIRWELL = 473;
export const LIFT_B_STOPS = ['og5', 'og3', 'eg'];

// rooms in order along each floor: [id, from x, to x]. An id is unique on its
// floor; the IT floor keeps the ids the world state uses (W.lights). A bare
// string is a room behind a door that is never drawn.
export const ROOMS = {
  roof: [['roof_west', 0, 300], ['smokers', 300, 600], ['roof_east', 600, 900]],
  og5: [['anteroom', 0, 300], ['corridor', 300, 520], ['ceo', 520, 900]],
  og4: [['hr', 0, 200], ['works_council', 200, 300], ['corridor', 300, 520], ['training', 520, 720], ['torben', 720, 900]],
  og3: [['open_plan', 0, 300], ['corridor', 300, 520], ['open_plan_east', 520, 760], ['renovation', 760, 900]],
  og2: [['kitchen', 0, 300], ['corridor', 300, 520], ['it', 520, 900], 'toilets'],
  og1: [['marketing', 0, 300], ['corridor', 300, 520], ['meeting', 520, 640], ['accounts', 640, 780], ['sales', 780, 900]],
  eg: [['canteen', 0, 300], ['reception', 300, 520], ['parking', 520, 900]],
  ug: [['workshop', 0, 300], ['corridor', 300, 520], ['server', 520, 760], ['archive', 760, 900]],
  // a set has one room, as wide as the set (SETS below)
  washroom: [['washroom', 0, 221]]
};

// ---------- sets: rooms only the cut reaches ----------
// The washroom behind the WC door: the ground floor has the door, the IT
// floor has the room ('toilets'), and neither draws what is behind it. A
// scene that plays inside (the gala's seven toilet scenes) is cut to a set:
// a room of its own, painted in a band below the building where no view of
// the house reaches, with a floor's numbers (x from 0, y as on every floor).
// Its id is its floor for the scene, the camera and the house; the house
// never walks there, and the cut puts back whoever leaves (sim/scene.js).
export const SETS = { washroom: { w: 221 } };
export const SET_IDS = Object.keys(SETS);
export const isSet = f => Object.hasOwn(SETS, f);
// the washroom as it stands, left to right: the door it is entered by, two
// basins under one mirror, the paper towels over the bin, the window up
// high with the plunger in the corner under it, three cabins in a row
export const WASHROOM = { door: 11, sinks: [34, 58], mirror: [32, 50], towels: 88, window: 104, plunger: 110, cabin0: 126, cabinW: 28, cabins: 3 };
// what a scene may change in a set: its staging line's `dress`, drawn by
// art/sets.js. In the washroom, cabins and the partitions between them are
// counted from the left, from 0:
//   busy     cabins somebody off the stage has taken: shut, the lock red
//   feet     { cabin: kind } what shows under such a door (FEET)
//   open     the cabin whose door stands open, the bowl in it
//   clogged  that bowl full to the brim, the paper floating on top; 'over':
//            the water runs over it
//   ajar     the cabin whose bolt is gone: its door does not shut
//   rattle   the cabin whose door shakes in a rhythm
//   knock    the partition somebody knocks on from the next cabin
//   haze     a cloud of body spray before the mirror
//   window   'open': the window pulled open by its cord
//   plunger  'taken': somebody has it in their hand
// Whoever the scene puts in a cabin stands behind its door, which shows
// them as taken without a word in the dress.
export const SET_DRESS = { washroom: ['busy', 'feet', 'open', 'clogged', 'ajar', 'rattle', 'knock', 'haze', 'window', 'plunger'] };
export const FEET = ['pumps', 'shoes'];
// the middle of cabin i, where whoever is in it stands behind its door
export const cabinX = i => WASHROOM.cabin0 + i * WASHROOM.cabinW + 3 + Math.floor((WASHROOM.cabinW - 3) / 2);
export const CABIN_Y = 111;

// the room at x on a floor; left of the first room is the first, right of the last the last
export const drawnRooms = floor => ROOMS[floor].filter(Array.isArray);
export const roomAt = (floor, x) => { const d = drawnRooms(floor); return (d.find(r => x < r[2]) || d[d.length - 1])[0]; };

export const og2 = (x, y) => ({ floor: 'og2', x, y });
/** A bench as art/furniture.js bench() paints it: the top of its seat, and
 *  where the feet of whoever sits on it stand. A sitting figure's thighs
 *  begin 11 pixels above its feet (art/figures.js), so they rest on the seat;
 *  sat at the y of the floor in front, people hovered before the bench. */
export const BENCH = { seat: 108, sit: 119 };
/** The canteen's eight chairs, [x, y, facing], two on each side of its two
 *  tables (canteenTable1 at 182, canteenTable2 at 254, both 36 wide): the
 *  near pair at the ends, the far pair behind the top. Whoever sits in one
 *  stands on the chair's own x and y (art/floors.js draws them from here). It
 *  had three, and lunch sat everybody on the middle of the table. The two
 *  end chairs in the middle are pushed in under the tops, or there is no
 *  way between the tables to the far side of either, and the house's ways
 *  took Müller through the left table. */
export const CANTEEN_SEATS = [
  [160, 139, 1], [202, 139, -1], [174, 134, 1], [190, 134, -1],
  [236, 139, 1], [278, 139, -1], [246, 134, 1], [262, 134, -1]
];
/** The meeting table's four chairs on the first floor (meetingTable at 580,
 *  52 wide): one at each end, two behind the top. The far two were brought
 *  in by every meeting (staging/acts-meetings.js) and missing for everybody
 *  else who sat down there. */
export const MEETING_SEATS = [[550, 139, 1], [610, 139, -1], [568, 134, 1], [592, 134, -1]];
/** Whether (floor, x) is in the canteen, where whoever sits eats, drinks or
 *  talks, and nobody types. */
export const inCanteen = (floor, x) => floor === 'eg' && x < 300;
export const PLACES = {
  // the IT floor: kitchen
  fridge: og2(42, 124), fridgeMop: og2(56, 127), sink: og2(62, 125), coffee: og2(118, 124), coffeeSide: og2(92, 125), ktable: og2(168, 136),
  micro: og2(172, 124), bin: og2(222, 126), milk: og2(232, 129), kwin: og2(242, 127), kbench: og2(234, 137), kitchenDoorway: og2(288, 119), kdoor: og2(292, 118),
  // the toilet's door beside the kitchen (art/rooms.js WC), and where the next one waits
  wcDoor: og2(280, 116), wcQueue: og2(292, 124),
  // corridor
  elev: og2(333, 114), elevIn: og2(333, 106), elevWait: og2(338, 122), elevPanel: og2(356, 121), ctrA: og2(362, 132), hallMid: og2(416, 138), boardFront: og2(408, 128),
  board: og2(377, 118), dogBed: og2(400, 134), ladder: og2(407, 130), printer: og2(413, 124), printer2: og2(432, 128), ctrB: og2(440, 135),
  cooler: og2(447, 124), gossip: og2(447, 124), stairs: og2(473, 114), stairsIn: og2(473, 106),
  ficusLook: og2(482, 125), ficusSwat: og2(486, 127), ficusPhoto: og2(486, 128), ficusPot: og2(492, 127), plant: og2(494, 125), ficusStrip: og2(508, 127),
  // IT
  itdoor: og2(530, 120), itDoorOut: og2(538, 124), itDoorIn: og2(556, 130), white: og2(560, 118), kevinSeat: og2(600, 130), tickets: og2(610, 118),
  queue: og2(650, 136), basket: og2(643, 134), behind: og2(668, 137), muellerSeat: og2(690, 132), iwin: og2(790, 124), fanFront: og2(826, 128), coat: og2(826, 124),
  fanSpot: og2(842, 127), pipe: og2(846, 126), rack: og2(858, 124), plasticPlant: og2(872, 127)
};
// The other floors. A seat is where somebody sits with the desk to their
// right, as on the IT floor; the art puts the desk where the seat is.
export const placeAt = (floor, x, y) => ({ floor, x, y });
Object.assign(PLACES, {
  // roof
  roofHvac: placeAt('roof', 150, 128), smokers: placeAt('roof', 410, 128), ashtray: placeAt('roof', 432, 124), roofRailing: placeAt('roof', 540, 124), roofAntenna: placeAt('roof', 760, 128),
  // 5th floor: the board
  anteDesk: placeAt('og5', 150, 132), anteBench: placeAt('og5', 62, 124), og5Portrait: placeAt('og5', 392, 124),
  ceoShelf: placeAt('og5', 566, 124), ceoWindow: placeAt('og5', 650, 124), ceoAquarium: placeAt('og5', 682, 128), ceoSeat: placeAt('og5', 748, 126), ceoCarpet: placeAt('og5', 744, 150), ceoGolf: placeAt('og5', 850, 142),
  // 4th floor: HR, works council, training, the agile coach
  hrSeat: placeAt('og4', 90, 132), hrCabinet: placeAt('og4', 32, 124), councilTable: placeAt('og4', 250, 140), og4Plant: placeAt('og4', 430, 124),
  trainingScreen: placeAt('og4', 600, 124), trainingSeats: placeAt('og4', 650, 142), torbenBoard: placeAt('og4', 776, 124), torbenDesk: placeAt('og4', 839, 134), torbenBeanbag: placeAt('og4', 740, 140),
  // 3rd floor: open-plan office and the renovation
  openSeat1: placeAt('og3', 30, 132), openSeat2: placeAt('og3', 112, 132), openSeat3: placeAt('og3', 194, 132), besideFreeDesk: placeAt('og3', 172, 134), eastSeat1: placeAt('og3', 556, 132), eastSeat2: placeAt('og3', 638, 132),
  oldCopier: placeAt('og3', 716, 124), renovation: placeAt('og3', 832, 132),
  // in front of the dead snack machine at the back of the renovation (art/floors.js RENO.snack, 24 wide): Kevin's Club
  snackFront: placeAt('og3', 851, 127),
  // the corridor's network cabinet and the armchair beside it (MIND in art/furniture.js)
  mindCorner: placeAt('og3', 388, 132),
  // 1st floor: marketing, meeting room, accounts, sales
  lenaSeat: placeAt('og1', 52, 132), chantalSeat: placeAt('og1', 150, 132), beanbag: placeAt('og1', 246, 140), meetingTable: placeAt('og1', 580, 140), meetingScreen: placeAt('og1', 580, 124),
  elsterSeat: placeAt('og1', 664, 132), files: placeAt('og1', 748, 124), markusSeat: placeAt('og1', 806, 132), markusPrinter: placeAt('og1', 874, 124),
  og1Door: placeAt('og1', 470, 128),
  // ground floor: canteen, reception, the car park under the building
  cookSpot: placeAt('eg', 74, 118), counter: placeAt('eg', 74, 134), canteenTable1: placeAt('eg', 182, 140), canteenTable2: placeAt('eg', 254, 140), menuBoard: placeAt('eg', 160, 124),
  galaFloor: placeAt('eg', 218, 152), galaToilet: placeAt('eg', 369, 122), galaStage: placeAt('eg', 213, 129), galaBuffet: placeAt('eg', 262, 141),
  galaLounge: placeAt('eg', 486, 140), galaHub: placeAt('eg', 420, 154),
  // the canteen's door to the courtyard, in the middle of it (art/furniture.js PATIO)
  patioDoor: placeAt('eg', 277, 128),
  gabiSeat: placeAt('eg', 420, 124), receptionDesk: placeAt('eg', 420, 142), waiting: placeAt('eg', 500, 128),
  // place 2, right beside the boss's, in the gap before Müller's (call_diskret_3;
  // its scene has Kevin stand there): the middle of the small car, y its wheels
  parkingTwo: placeAt('eg', 745, 150),
  entrance: placeAt('eg', 540, 132), parkingCeo: placeAt('eg', 690, 150), parking: placeAt('eg', 800, 148), barrier: placeAt('eg', 884, 140),
  // basement: workshop, server room, archive
  workbench: placeAt('ug', 72, 124), egonSeat: placeAt('ug', 156, 130), fuseBox: placeAt('ug', 392, 122), serverDoor: placeAt('ug', 534, 126), racks: placeAt('ug', 600, 124), rackFront: placeAt('ug', 640, 132),
  cooling: placeAt('ug', 742, 124), archiveShelves: placeAt('ug', 820, 124), archiveLadder: placeAt('ug', 862, 128),
  // the washroom (a set): just inside its door, at either basin, in the
  // middle of the room, before the cabins (left of the middle door, which
  // opens to the right), and inside each cabin, behind its door
  washDoor: placeAt('washroom', 22, 128), washSink1: placeAt('washroom', 45, 124), washSink2: placeAt('washroom', 69, 124),
  washMid: placeAt('washroom', 108, 130), washCabins: placeAt('washroom', 161, 127),
  washIn1: placeAt('washroom', cabinX(0), CABIN_Y), washIn2: placeAt('washroom', cabinX(1), CABIN_Y), washIn3: placeAt('washroom', cabinX(2), CABIN_Y)
});

// the IT floor's places as [x, y], the form the scenes walk to; `gossip` moves with the cardboard box
export const SP = Object.fromEntries(Object.entries(PLACES).filter(([, p]) => p.floor === 'og2').map(([k, p]) => [k, [p.x, p.y]]));

// the IT floor, the one the scenes so far walk on
export const ROOM = x => roomAt('og2', x);

// Every drawn room has a spot in its middle, named <floor>.<room>, where a
// scene that names only the room stands; the lift doors and the stairs have
// one on every floor (<floor>.liftA, .liftB, .stairs).
export const SPOT_Y = 128, DOOR_Y = 114;
export const ROOM_SPOTS = Object.fromEntries(FLOORS.flatMap(f => drawnRooms(f).map(([id, a, b]) => [`${f}.${id}`, { floor: f, x: Math.round((a + b) / 2), y: SPOT_Y }])));
export const DOORS = Object.fromEntries(FLOORS.flatMap(f => [[`${f}.liftA`, LIFT_A], ...(LIFT_B_STOPS.includes(f) ? [[`${f}.liftB`, LIFT_B]] : []), [`${f}.stairs`, STAIRWELL]].map(([k, x]) => [k, { floor: f, x, y: DOOR_Y }])));
export const placeNamed = name => PLACES[name] || ROOM_SPOTS[name] || DOORS[name];
export const roomName = id => tx(`room.${id}`);

// ---------- the building as it is drawn ----------
// One world for all floors: a floor-local y plus FLOOR_Y[floor]. The IT floor
// sits at 0, so everything drawn on it keeps the numbers it always had, and a
// view of the IT floor shows the floors above and below where the old page
// showed nothing. A storey is ST tall: local y 18 to 190 on every floor, from
// its slab down to the front edge of its floor.
export const ST = 172, SKY_H = 64, GROUND_H = 30, SIDE = 64, SET_GAP = 96;
export const FLOOR_Y = Object.fromEntries(FLOORS.map((f, i) => [f, (i - FLOORS.indexOf('og2')) * ST]));
export const Y_TOP = 18 + FLOOR_Y.roof - SKY_H, Y_BOTTOM = 190 + FLOOR_Y.ug + GROUND_H;
export const X_LEFT = -SIDE, X_RIGHT = WW + SIDE;
/** Where people come from and go to over the car park, and the van's place out
 *  there. The recorded days have them end just past the wall, in the middle of
 *  lift B's steel frame, where the player saw them vanish (the operator,
 *  22.12.2026); the game has them go on along the drive and out of the picture
 *  (`throughTheGate`, src/embed.js). Read when a way is planned. */
export const OUTSIDE = { home: WW + 20, from: WW + 16, to: WW + 24, van: WW + 40 };
export const throughTheGate = () => Object.assign(OUTSIDE, { home: X_RIGHT + 16, from: X_RIGHT + 14, to: X_RIGHT + 16, van: X_RIGHT + 4 });
// the street runs along the top of the basement
export const STREET_Y = 18 + FLOOR_Y.ug;
// the sets, each in a band of its own under the building, a storey tall
SET_IDS.forEach((id, i) => { FLOOR_Y[id] = Y_BOTTOM + SET_GAP + i * (ST + SET_GAP) - 18; });
export const worldY = (floor, y) => y + FLOOR_Y[floor];
export const setBounds = id => ({ x0: 0, x1: SETS[id].w, y0: worldY(id, 18), y1: worldY(id, 190) });
/** The set a world y lies in, or null: the camera and the frame ask. */
export const setAt = Y => SET_IDS.find(id => Y >= worldY(id, 18) && Y < worldY(id, 190)) || null;
export const floorOfY = Y => FLOORS.find(f => Y < 190 + FLOOR_Y[f]) || setAt(Y) || 'ug';
// a place as the camera wants it: x and the world y
export const worldOf = p => p && { x: p.x, y: worldY(p.floor, p.y) };

/** A place that is a row of the same thing. A scene takes one station of it
 *  by the story it belongs to, so a chain stays at its rack and the next
 *  story stands at another. A played script wants one spot (`rackFront`), so
 *  the row is for a scene without a script of its own. By id only; `storyOf` drops the step a chain numbers its events
 *  with (`srv_marder_4`, `srv_door_stuck_2a`). */
export const PLACE_ROWS = { racks: [549, 579, 609, 639, 669, 699] };
export const storyOf = id => String(id || '').replace(/_\d+[a-z]*$/, '');
export function slotOf(s, n) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return (h >>> 0) % n;
}
export function placeOf(name, id = null) {
  const p = PLACES[name], row = PLACE_ROWS[name];
  return p && row && id ? { ...p, x: row[slotOf(storyOf(id), row.length)] } : p;
}
