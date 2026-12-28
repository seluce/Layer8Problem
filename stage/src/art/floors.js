import { rng } from '../core/util.js';
import { tx } from '../core/text.js';
import { WW } from '../sim/world.js';
import { PLACES, CANTEEN_SEATS, MEETING_SEATS, STREET_Y, Y_TOP, worldY } from '../sim/places.js';
import { knows, told } from '../sim/known.js';
import { GALA } from '../sim/gala.js';
import { TIME_CLOCK } from '../sim/arrival.js';
import { INK, hexRgb, mix } from './sprites.js';
import { BAYER, G, PANES, R, ROOF_SNOW, box, bx, cityOf, clouds, skyOf, text3 } from './rooms.js';
import { PATIO, netCabinet, patioFrame, patioPane, patioView, addingMachine, alarmPad, antenna, aquarium, ashtray, bench, bin, bookshelf, buckets, cabinet, ceiling, coolingDials, coolingUnit, counterBack, cutWall, kitchenBehind, fireExtinguisher, flipchart, floorStrip, folderShelf, fuseBox, goldFrame, hazard, hoistDoor, hvac, kanban, ladderStatic, snackMachine, layerPlate, liftFrame, logoWall, neon, outerWall, pegboard, pillar, pinboard, plantAt, portrait, poster, rackStatic, railing, roomDoor, screenTV, sheeting, slab, stairDoor, stickyNote, streetLamp, wainscot, wall, wallClock, wcDoor, windowAt, timeClock } from './furniture.js';
import { paintGala } from './gala.js';
import { snowLevel } from '../sim/snow.js';
import { treeLook } from '../sim/season.js';
import { WEATHER } from '../sim/weather.js';
import { STORM, STORM_STEPS } from '../sim/storm.js';
import { paintTrees } from './trees.js';

// The seven floors around the IT floor: what each room looks like, which
// items stand in it and where its lamps hang. Every floor is painted in the
// IT floor's own coordinates into a canvas of its own (STOREY_ART), and the
// building stacks them. Furniture stands on the places in places.js, so a
// desk that moves is one line there.
//
// Kept sparse on purpose: a room gets what tells you what it is, and a shelf
// of files only where a wall would otherwise stand empty.

export const rgb = h => hexRgb(h);
export const P = PLACES;
export const fspan = (x0, x1, kind, a, b = a) => ({ x0, x1, kind, A: rgb(a), B: rgb(b) });
/** Where the roof's machines stand: the two air-conditioning units and
 *  GlobalCorp FM's mast. render/pokes.js and render/roof.js read them here. */
export const ROOF = { hvac: [110, 186], mast: 760 };
/** The back of the third floor: the old snack machine Kevin shows Müller
 *  (sq_kevin_geheim_2), and the ladder beside it. render/pokes.js reads them. */
export const RENO = { snack: 839, ladder: 866 };

// a wall that is open air: the sky of the hour and the city behind it
export function skyWall(x0, x1, ph, top = 18, bottom = G.base, part = null) {
  const sky = skyOf(ph), h = bottom - top;
  // on the roof it is a strip of the sky beside the house (art/building.js),
  // blended as that one is, or its edges show
  if (part) for (let y = 0; y < h; y++) {
    const f = part(top + y) * (sky.length - 1), i = Math.min(Math.floor(f), sky.length - 2);
    R(x0, top + y, x1 - x0, 1, mix(sky[i], sky[i + 1], Math.round((f - i) * 64) / 64));
  }
  else for (let y = 0; y < h; y++) {
    const f = y / h * (sky.length - 1), i = Math.floor(f), fr = f - i;
    for (let x = x0; x < x1; x++) R(x, top + y, 1, 1, sky[(fr * 4 > BAYER[y & 1][x & 1] + 0.5) ? Math.min(i + 1, sky.length - 1) : i]);
  }
  clouds(R, x0, x1, top, Math.max(top + 8, bottom - 34), ph, x0 * 3 + 5);
  PANES.push({ x0, x1, top, bottom, open: true });
  const rb = rng(x0 * 7 + 1);
  for (let x = x0; x < x1;) {
    const w = 6 + Math.floor(rb() * 12), hh = 8 + Math.floor(rb() * 22), col = cityOf(ph)[rb() > 0.5 ? 0 : 1];
    R(x, bottom - hh, Math.min(w, x1 - x), hh, col);
    if (ph !== 'day') for (let yy = bottom - hh + 2; yy < bottom - 2; yy += 3) for (let xx = x + 1; xx < Math.min(x + w - 1, x1); xx += 2) if (rb() > 0.6) R(xx, yy, 1, 1, '#f2c27a');
    // snow on its roof
    if (snowLevel()) R(x, bottom - hh, Math.min(w, x1 - x), Math.min(2, snowLevel()), ROOF_SNOW[ph][0]);
    x += w + 1;
  }
}

// what every indoor stretch of a floor gets: ceiling, walls, cut walls
export function shell(rooms, kinds = {}) {
  for (const [id, x0, x1, col] of rooms) {
    if (col === 'sky') continue;
    slab(x0, x1); ceiling(x0, x1, kinds[id] || 'office');
    if (col !== 'open') wall(x0, x1, col);
  }
  for (let i = 1; i < rooms.length; i++) if (rooms[i][3] !== 'sky' && rooms[i - 1][3] !== 'sky' && rooms[i][3] !== 'open' && rooms[i - 1][3] !== 'open') cutWall(rooms[i][1] - 4);
}

export const STOREYS = {
  roof: {
    paint(ph) {
      skyWall(0, WW, ph, 18, G.base, y => (worldY('roof', y) - Y_TOP) / (STREET_Y - Y_TOP));
      floorStrip([fspan(0, 300, 'gravel', '#8a8478', '#7d776b'), fspan(300, 600, 'wood', '#8a6a46', '#7a5a3a'), fspan(600, WW, 'gravel', '#8a8478', '#7d776b')], 11);
      R(0, 108, WW, 4, '#9aa0a8'); R(0, 108, WW, 1, '#b5bcc4');
      // the lift's machine room and the stair housing stand on the roof
      box(306, 50, 54, 71, '#b5bcc4'); R(307, 51, 52, 3, '#9aa3ad'); for (let y = 58; y < 70; y += 3) R(342, y, 12, 1, '#7d848f');
      liftFrame(); box(450, 46, 46, 75, '#b5bcc4'); R(451, 47, 44, 3, '#9aa3ad'); stairDoor();
      // the floors are numbered by the OSI model's layers, and up here, where the people stand, is the eighth
      layerPlate(487, 8);
      for (const x of ROOF.hvac) hvac(x);
      antenna(ROOF.mast); R(640, 112, 220, 2, '#6f757d');
      for (let x = 628; x < 690; x += 12) { box(x, 100, 10, 21, '#5c6474'); R(x + 2, 103, 6, 1, '#9aa3ad'); }
      railing(372, 452); railing(500, 596); ashtray(P.ashtray.x - 4); bench(394, 30);
      plantAt(578, 104);
    },
    items: [],
    lamps: []
  },
  og5: {
    paint(ph) {
      const rooms = [['anteroom', 0, 300, '#e2dccb'], ['corridor', 300, 520, '#d8d4c8'], ['ceo', 520, WW, '#e6dcc0']];
      shell(rooms);
      floorStrip([fspan(0, 300, 'carpet', '#7a6a8a', '#716180'), fspan(300, 520, 'carpet', '#8a3b3b', '#803535'), fspan(520, WW, 'wood', '#8a5a3a', '#7a4e32')], 5);
      outerWall(0, -1);
      wainscot(8, 296); wainscot(524, WW);
      windowAt(196, ph, 'og5'); windowAt(612, ph, 'og5'); windowAt(800, ph, 'og5');
      cabinet(232, true); goldFrame(112, 64, 30, 20, '#7aa0b8'); R(117, 72, 20, 8, '#5a7a4e');
      bench(40, 44); plantAt(14);
      liftFrame(); stairDoor(); layerPlate(447, 7); portrait(P.og5Portrait.x - 8, 64);
      poster(400, 56, 40, 12, '#28365a', [tx('sign.vision')], '#f6d98a'); plantAt(494);
      bookshelf(540, 50, 70, 8); aquarium(P.ceoAquarium.x - 20); goldFrame(676, 60, 24, 18, '#f4f4ef'); R(681, 66, 14, 1, INK); R(681, 70, 10, 1, INK);
      box(612, 104, 14, 17, '#4a2a16'); R(613, 105, 12, 3, '#c9a227'); R(616, 96, 6, 8, '#3b82c4'); R(617, 97, 2, 2, '#2f9e5b');
      R(822, 136, 50, 1, '#3f9a63'); R(P.ceoGolf.x + 8, 118, 1, 18, INK); R(P.ceoGolf.x + 9, 118, 6, 4, '#d94141'); R(P.ceoGolf.x + 7, 136, 3, 1, INK); hoistDoor();
    },
    items: [
      { k: 'chair', x: P.anteDesk.x, y: P.anteDesk.y - 0.5 }, { k: 'desk', x: P.anteDesk.x, y: P.anteDesk.y + 0.5, prog: 'ante', screen: '#f4f6f7' },
      { k: 'chair', x: P.ceoSeat.x, y: P.ceoSeat.y - 0.5, dir: -1 }, { k: 'bossdesk', x: P.ceoSeat.x - 28, y: P.ceoSeat.y + 12 }
    ],
    lamps: [[92, 'anteroom'], [232, 'anteroom'], [412, 'corridor'], [612, 'ceo'], [772, 'ceo']]
  },
  og4: {
    paint(ph) {
      const rooms = [['hr', 0, 200, '#d9d2e3'], ['works_council', 200, 300, '#d2dccb'], ['corridor', 300, 520, '#c7ced6'], ['training', 520, 720, '#e0dcc9'], ['torben', 720, WW, '#c9e0dc']];
      shell(rooms);
      floorStrip([fspan(0, 300, 'carpet', '#8f96a8', '#868d9f'), fspan(300, 520, 'tile', '#98a096', '#8f978d'), fspan(520, 720, 'carpet', '#9a8f7a', '#8f846f'), fspan(720, WW, 'wood', '#b59a6a', '#a88d5e')], 6);
      outerWall(0, -1);
      cabinet(18); cabinet(P.hrCabinet.x + 2); windowAt(126, ph, 'og4');
      poster(48, 62, 72, 12, '#f4f4ef', [tx('sign.family')], '#c0392b');
      flipchart(208); pinboard(254, 64, 9);
      liftFrame(); stairDoor(); layerPlate(447, 6); goldFrame(374, 62, 22, 26, '#f4f4ef'); R(380, 66, 10, 10, '#efc4a0'); R(379, 76, 12, 9, '#3b82c4');
      text3(bx, tx('sign.employee'), 360, 90, '#5c6474'); plantAt(P.og4Plant.x - 6); bench(394, 26);
      box(560, 54, 82, 44, '#f4f4ef'); R(561, 55, 80, 2, '#c9d2da'); R(598, 50, 6, 4, '#5c6474'); flipchart(664);
      kanban(P.torbenBoard.x - 26, 60); poster(812, 58, 44, 12, '#2f9e5b', [tx('sign.fail_fast')], '#eafff1'); plantAt(872); R(730, 118, 34, 3, '#6b9a8a');
    },
    items: [
      { k: 'chair', x: P.hrSeat.x, y: P.hrSeat.y - 0.5 }, { k: 'desk', x: P.hrSeat.x, y: P.hrSeat.y + 0.5, prog: 'hrclerk', screen: '#2f5f9e' },
      { k: 'chair', x: P.councilTable.x - 20, y: P.councilTable.y - 1 }, { k: 'chair', x: P.councilTable.x + 22, y: P.councilTable.y - 1, dir: -1 },
      { k: 'table', x: P.councilTable.x - 16, y: P.councilTable.y, w: 32, on: [[6, '#f4f4ef'], [20, '#7a3b2a']] },
      { k: 'chair', x: 636, y: P.trainingSeats.y, dir: -1 }, { k: 'chair', x: 660, y: P.trainingSeats.y, dir: -1 }, { k: 'chair', x: 684, y: P.trainingSeats.y, dir: -1 },
      { k: 'chair', x: 648, y: P.trainingSeats.y + 10, dir: -1 }, { k: 'chair', x: 672, y: P.trainingSeats.y + 10, dir: -1 },
      { k: 'standdesk', x: P.torbenDesk.x + 3, y: P.torbenDesk.y, seat: P.torbenDesk.x }, { k: 'beanbag', x: P.torbenBeanbag.x - 10, y: P.torbenBeanbag.y, col: '#f2a23a' }
    ],
    lamps: [[72, 'hr'], [252, 'works_council'], [412, 'corridor'], [592, 'training'], [772, 'torben'], [832, 'torben']]
  },
  og3: {
    paint(ph) {
      const rooms = [['open_plan', 0, 300, '#d3d6d9'], ['corridor', 300, 520, '#c7ced6'], ['open_plan_east', 520, 760, '#d3d6d9'], ['renovation', 760, WW, '#b9b4aa']];
      shell(rooms);
      floorStrip([fspan(0, 300, 'carpet', '#7d8796', '#737d8c'), fspan(300, 520, 'tile', '#98a096', '#8f978d'), fspan(520, 760, 'carpet', '#7d8796', '#737d8c'), fspan(760, WW, 'concrete', '#9a958a')], 7);
      outerWall(0, -1);
      windowAt(60, ph, 'og3'); windowAt(210, ph, 'og3'); windowAt(570, ph, 'og3');
      for (const x of [94, 176]) { R(x, 96, 3, 25, '#5c6474'); box(x - 2, 92, 7, 6, '#8a929c'); }
      liftFrame(); stairDoor(); layerPlate(447, 5); bin(400); bin(412);
      // the floor's network cabinet, round which the mindfulness corner grows (art/furniture.js)
      netCabinet(R); R(401, 106, 7, 2, '#2f9e5b'); R(413, 106, 7, 2, '#3b82c4'); plantAt(430);
      // the pinboard between the partition and the window: at 612 it hung over the window's frame
      wallClock('og3'); cabinet(668); pinboard(531, 66, 13);
      // the intern's password, named after his hamster (GLOSSAR: Puschel123), pinned up for all to read
      if (knows('hamster')) { stickyNote(532, 72, ['Puschel', '123'], '#f4f4ef'); R(545, 72, 1, 1, '#d94141'); }
      sheeting(770, 812); buckets(816); ladderStatic(RENO.ladder); R(760, 118, 140, 3, '#7d776b'); snackMachine(RENO.snack); hoistDoor();
    },
    items: [
      // the second east desk is the sick colleague's sit-stand desk (`riser`),
      // which a trace draws going up and stuck (`piece`, render/marks.js), and
      // the first open-plan desk, whose monitor a trace turns on its stand
      ...['openSeat1', 'openSeat2', 'openSeat3', 'eastSeat1', 'eastSeat2'].flatMap((s, i) => [
        { k: 'chair', x: P[s].x, y: P[s].y - 0.5 }, { k: 'desk', x: P[s].x, y: P[s].y + 0.5, prog: ['clerk1', 'clerk2', 'open3', 'east1', 'east2'][i], screen: ['#24324a', '#2f5f9e', '#0c0f14', '#24324a', '#3b4250'][i], mug: i === 1 ? '#c0392b' : null, ...(s === 'eastSeat2' ? { riser: true, piece: 'sitStandDesk' } : {}), ...(s === 'openSeat1' ? { piece: 'openDesk1' } : {}) }]),
      { k: 'copier', x: P.oldCopier.x - 16, y: P.oldCopier.y }, { k: 'sawhorse', x: P.renovation.x - 20, y: P.renovation.y + 8 }
    ],
    lamps: [[72, 'open_plan'], [232, 'open_plan'], [412, 'corridor'], [592, 'open_plan_east'], [712, 'open_plan_east']]
  },
  og1: {
    paint(ph) {
      const rooms = [['marketing', 0, 300, '#e3cfd6'], ['corridor', 300, 520, '#c7ced6'], ['meeting', 520, 640, '#d6d2c8'], ['accounts', 640, 780, '#ddd5c2'], ['sales', 780, WW, '#cbd6e2']];
      shell(rooms);
      floorStrip([fspan(0, 300, 'wood', '#c9a982', '#bc9c76'), fspan(300, 520, 'tile', '#98a096', '#8f978d'), fspan(520, 640, 'carpet', '#7a8494', '#717b8b'), fspan(640, 780, 'carpet', '#9a9480', '#8f8975'), fspan(780, WW, 'carpet', '#7f8fa4', '#76869b')], 8);
      outerWall(0, -1);
      neon(96, 58, tx('sign.mindset')); windowAt(196, ph, 'og1'); plantAt(10); plantAt(272);
      box(124, 98, 2, 23, '#5c6474'); box(119, 92, 12, 7, '#f4f4ef');
      liftFrame(); stairDoor(); layerPlate(447, 3);
      // the room the man in grey moved into, that nobody had booked (sq: Raum 1.14); its light is live (render/house.js)
      roomDoor(362, '1.14');
      goldFrame(392, 62, 26, 18, '#f4f4ef'); R(398, 66, 14, 2, '#c9a227'); R(402, 69, 6, 6, '#c9a227'); plantAt(494);
      screenTV(560, 60, 40, 22);
      folderShelf(P.files.x - 26, 52, 58, 3); cabinet(648); addingMachine();
      poster(796, 58, 36, 22, '#f4f4ef', [], INK); for (let i = 0; i < 5; i++) R(800 + i * 6, 74 - i * 3, 4, 4 + i * 3, '#2f9e5b'); R(800, 78, 28, 1, INK);
      box(860, 92, 26, 29, '#d9dde2'); R(861, 93, 24, 4, '#b9c0c7'); R(863, 99, 9, 4, '#2a3039'); R(878, 99, 3, 2, '#d94141');
    },
    items: [
      { k: 'chair', x: P.lenaSeat.x, y: P.lenaSeat.y - 0.5 }, { k: 'desk', x: P.lenaSeat.x, y: P.lenaSeat.y + 0.5, prog: 'lena', screen: '#9fd3ef' },
      { k: 'chair', x: P.chantalSeat.x, y: P.chantalSeat.y - 0.5 }, { k: 'desk', x: P.chantalSeat.x, y: P.chantalSeat.y + 0.5, prog: 'chantal', top: '#f08fb8', screen: '#f6c1d9', mug: '#f4f4ef' },
      { k: 'beanbag', x: P.beanbag.x - 10, y: P.beanbag.y },
      ...MEETING_SEATS.map(([x, y, dir]) => ({ k: 'chair', x, y, dir })),
      { k: 'table', x: P.meetingTable.x - 26, y: P.meetingTable.y, w: 52, on: [[10, '#f4f4ef'], [34, '#7a3b2a']] },
      { k: 'chair', x: P.elsterSeat.x, y: P.elsterSeat.y - 0.5 }, { k: 'desk', x: P.elsterSeat.x, y: P.elsterSeat.y + 0.5, prog: 'elster', screen: '#2f9e5b' },
      { k: 'chair', x: P.markusSeat.x, y: P.markusSeat.y - 0.5 }, { k: 'desk', x: P.markusSeat.x, y: P.markusSeat.y + 0.5, prog: 'markus', screen: '#24324a', mug: '#2f5f9e' }
    ],
    lamps: [[72, 'marketing'], [232, 'marketing'], [412, 'corridor'], [580, 'meeting'], [708, 'accounts'], [832, 'sales']]
  },
  eg: {
    paint(ph) {
      const rooms = [['canteen', 0, 300, '#e8dcc4'], ['reception', 300, 520, '#e4e0d4'], ['parking', 520, WW, 'open']];
      shell(rooms, { parking: 'concrete' });
      skyWall(520, WW, ph, 44, G.base);
      // the trees of the year, behind the wall (sim/season.js): the game's only
      paintTrees(R, treeLook(), ph, { sky: WEATHER.now, dark: STORM.step / STORM_STEPS, snow: snowLevel() });
      floorStrip([fspan(0, 300, 'tile', '#c9c3b2', '#b8b2a1'), fspan(300, 520, 'tile', '#d6d2c8', '#c9c5bb'), fspan(520, WW, 'asphalt', '#5d6168')], 9);
      outerWall(0, -1);
      // on the evening of the gala the canteen is the hall (art/gala.js)
      const gala = GALA.on;
      if (!gala) {
        // behind the counter, where the menu comes from: the freezer, and the
        // worktop the microwave stands on (art/fixtures.js; the cook, sim/everyday.js)
        counterBack(40, 136); kitchenBehind(); poster(P.menuBoard.x - 22, 60, 46, 26, '#2a3a2e', [tx('sign.menu')], '#f4f4ef');
        for (let i = 0; i < 3; i++) R(P.menuBoard.x - 18, 70 + i * 4, 30 - i * 6, 1, '#c9d2da');
      }
      // the window, and right of it the door to the courtyard, shut (the
      // plant stood there and has moved to the counter's end: left of the
      // window the snack machine stands, art/fixtures.js)
      windowAt(208, ph, 'eg'); if (!gala) plantAt(142);
      patioView(R, ph); patioFrame(R); patioPane(R, PATIO.x); patioPane(R, PATIO.x + 14);
      PANES.push({ x0: PATIO.x, x1: PATIO.x + PATIO.w, top: PATIO.top, bottom: PATIO.ground, over: [] });
      liftFrame(); stairDoor(); layerPlate(447, 2);
      // the alarm code, the one the events keep (GLOSSAR: 4711), on a note beside the panel
      alarmPad(495, 76); if (knows('alarm')) stickyNote(492, 63, ['4711']);
      timeClock(TIME_CLOCK.x, TIME_CLOCK.y);
      wcDoor(P.galaToilet.x - 8); logoWall(380, 58); if (!gala) { plantAt(506); bench(484, 18); }
      text3(bx, tx('sign.welcome'), 384, 76, '#7d848f');
      // the car park: pillars under the building, the street behind
      R(520, 104, 380, 8, '#7d838b'); R(520, 104, 380, 1, '#9aa0a8');
      for (const x of [596, 756]) pillar(x); streetLamp(866);
      for (const x of [604, 704, 804]) { R(x, 152, 2, 34, '#e9ecef'); }
      box(P.parkingCeo.x - 18, 92, 26, 10, '#f4f4ef'); text3(bx, tx('sign.reserved'), P.parkingCeo.x - 15, 95, '#c0392b');
      if (gala) paintGala();
    },
    items: [
      { k: 'counter', x: 14, y: P.counter.y, w: 122 },
      ...CANTEEN_SEATS.map(([x, y, dir]) => ({ k: 'chair', x, y, dir })),
      { k: 'table', x: P.canteenTable1.x - 18, y: P.canteenTable1.y, w: 36, top: '#e9ecef', on: [[8, '#f4f4ef'], [24, '#c0884a']] },
      { k: 'table', x: P.canteenTable2.x - 18, y: P.canteenTable2.y, w: 36, top: '#e9ecef', on: [[14, '#3f9a63']] },
      { k: 'chair', x: P.gabiSeat.x, y: P.gabiSeat.y - 0.5 }, { k: 'reception', x: P.gabiSeat.x - 35, y: P.receptionDesk.y },
      // the boss's on his reserved place, until he drives to the golf club
      // (sim/golfclub.js), Müller's on his (he sleeps in it at
      // lunch); a trace puts B-OSS 1 where Müller's stands (`piece`)
      { k: 'car', x: P.parkingCeo.x - 35, y: P.parkingCeo.y, body: '#c0392b', piece: 'bossCar' }, { k: 'car', x: P.parking.x - 35, y: P.parking.y, body: '#4f81bd', piece: 'muellerCar' },
      { k: 'barrier', x: P.barrier.x, y: P.barrier.y }
    ],
    lamps: [[72, 'canteen'], [172, 'canteen'], [352, 'reception'], [432, 'reception']]
  },
  ug: {
    paint(ph) {
      const rooms = [['workshop', 0, 300, '#b9b09a'], ['corridor', 300, 520, '#a9b0b8'], ['server', 520, 760, '#9aa3b0'], ['archive', 760, WW, '#a59c88']];
      shell(rooms, { workshop: 'basement', corridor: 'basement', server: 'office', archive: 'basement' });
      floorStrip([fspan(0, 300, 'concrete', '#8a8578'), fspan(300, 520, 'concrete', '#8d939b'), fspan(520, 760, 'raised', '#b9c0c7', '#a9b0b7'), fspan(760, WW, 'concrete', '#8a8270')], 10);
      outerWall(0, -1); R(WW - 7, G.ceil, 7, G.base - G.ceil, '#9a9f96');
      hazard(8, 296, 106); pegboard(24, 92); box(22, 96, 100, 25, '#8a6a46'); R(23, 97, 98, 3, '#a8825a'); R(40, 92, 14, 4, '#c0392b'); R(70, 90, 10, 6, '#5c6474');
      box(112, 90, 8, 6, '#3b4250'); R(113, 91, 3, 3, '#9aa3ad'); R(118, 86, 1, 4, '#5c6474');
      folderShelf(196, 46, 70, 9); R(250, 104, 18, 17, '#5c6474'); R(252, 100, 14, 4, '#9aa3ad');
      liftFrame(); stairDoor(); layerPlate(447, 1); fuseBox(P.fuseBox.x - 11); fireExtinguisher(435); bin(366);
      // the card reader outside the server room's door, where one badges in
      box(502, 92, 6, 8, '#3b4250'); R(504, 94, 2, 1, '#2f9e5b');
      for (let x = 536; x < 716; x += 30) rackStatic(x);
      coolingUnit(P.cooling.x - 14);
      // the colour-blind electrician's note over the dials (GLOSSAR: BLAU heizt), and the basement code by the reader (0000)
      coolingDials(P.cooling.x - 14, [tx('sign.note_blue'), '=WARM'], knows('blue'), knows('red') && [tx('sign.note_red'), tx('sign.note_cold')]);
      // Egon's notice with the new code hangs where the old one was
      if (told('cellarNew')) { stickyNote(495, 79, ['1234'], '#f4f4ef'); R(495, 79, 20, 2, '#c0392b'); } else if (knows('cellar')) stickyNote(497, 81, ['0000']);
      poster(598, 50, 48, 12, '#c0392b', [tx('sign.server_room')], '#f4f4ef');
      folderShelf(770, 40, 52, 12); folderShelf(812, 36, 52, 14); ladderStatic(856); R(862, 106, 20, 15, '#a08a62'); R(864, 102, 16, 4, '#8a7350');
    },
    items: [
      { k: 'chair', x: P.egonSeat.x, y: P.egonSeat.y - 0.5 }
    ],
    lamps: [[92, 'workshop'], [242, 'workshop'], [412, 'corridor'], [592, 'server'], [712, 'server'], [822, 'archive']]
  }
};

// the server racks' lights on the basement floor: the live layer draws these
export const RACK_X = [536, 566, 596, 626, 656, 686];
