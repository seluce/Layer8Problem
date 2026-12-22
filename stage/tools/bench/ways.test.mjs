// The ways round what stands (src/sim/ways.js): nobody walks through the
// printer, the water cooler or a desk. What stands is read off the art
// (tools/make-blocks.mjs into src/sim/blocks.js); a walk goes round it, out of
// a chair and into one by the nearer side, and both steppers ask before each
// stretch of a path, so a day with scenes and a gala has nobody in anything.
// node tools/bench/ways.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';

// the art needs a canvas to load
const noop = () => {};
const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let seed = 7 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, W, CH, PEOPLE } = await import('../../src/sim/state.js');
const { PLACES } = await import('../../src/sim/places.js');
const WY = await import('../../src/sim/ways.js');
const { BLOCKS } = await import('../../src/sim/blocks.js');
const { stepChar, stepFrame } = await import('../../src/sim/loop.js');
const { HOUSE, housePeople, walkTo, stepHousePerson } = await import('../../src/sim/offstage.js');
const { WALKERS } = await import('../../src/sim/walkons.js');
const GA = await import('../../src/sim/gala.js');
const stage = await import('../../src/stage.js');
const { STAGING } = await import('../../src/staging/index.js');
const { STAGE_PARTY } = await import('../../src/staging/party.js');
const { ITEM_DRAW, ITEM_DEPTH } = await import('../../src/art/furniture.js');
await import('../../src/art/gala.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 8).join(' | ')); } };
const { wayAround, blocksOn, inBlock, RX, RY } = WY;
// the whole walk, (x0, y0) through the way to (x1, y1), in half pixels
const walk = (floor, x0, y0, x1, y1) => [[x0, y0], ...wayAround(floor, x0, y0, x1, y1), [x1, y1]];
const samples = pts => pts.slice(1).flatMap(([x, y], i) => { const [px, py] = pts[i], n = Math.max(1, Math.ceil(Math.hypot(x - px, y - py) * 2)); return Array.from({ length: n }, (_, k) => [px + (x - px) * k / n, py + (y - py) * k / n]); });
// what a walk passes through, but for what holds its ends (the chair it leaves, the counter it goes to)
const through = (floor, pts) => {
  const [x0, y0] = pts[0], [x1, y1] = pts.at(-1);
  const own = b => inBlock(b, x0, y0) || inBlock(b, x1, y1);
  return samples(pts).filter(([x, y]) => blocksOn(floor).some(b => !own(b) && inBlock(b, x, y)));
};

// ---------- what stands ----------
check('the blocks are what the art says (tools/make-blocks.mjs --check)', () => {
  execFileSync(process.execPath, ['tools/make-blocks.mjs', '--check'], { encoding: 'utf8' });
});
check('every kind of furniture the art can draw has a depth', () => {
  assert.deepEqual(Object.keys(ITEM_DRAW).filter(k => !(k in ITEM_DEPTH)), []);
});
check('every floor has its blocks, and the two that change their furniture both versions', () => {
  assert.deepEqual(Object.keys(BLOCKS).sort(), ['eg', 'eg.gala', 'og1', 'og2', 'og2.deco', 'og3', 'og4', 'og5', 'roof', 'ug']);
  for (const [f, list] of Object.entries(BLOCKS)) assert.ok(list.length && list.every(b => b[0] < b[1] && b[2] < b[3]), f);
});
check('the printer and the water cooler stand against the wall: nobody passes behind them', () => {
  for (const x of [413, 443]) assert.ok(BLOCKS.og2.some(b => b[0] < x && b[1] > x && b[2] === 0 && b[3] >= 121), `nothing at ${x}`);
});

// ---------- the ways ----------
check('along the corridor at the doors\' height the way goes in front of the printer and the water cooler', () => {
  const pts = walk('og2', 300, 118, 520, 120);
  assert.ok(pts.length > 2, 'straight through');
  assert.deepEqual(through('og2', pts), []);
  const printer = BLOCKS.og2.find(b => b[0] < 413 && b[1] > 413);
  assert.ok(samples(pts).filter(([x]) => x > printer[0] - RX && x < printer[1] + RX).every(([, y]) => y >= printer[3] + RY));
});
check('along a row of desks the way goes in front of them, not between them and the window', () => {
  const pts = walk('og3', PLACES.openSeat1.x, PLACES.openSeat1.y, PLACES.besideFreeDesk.x, PLACES.besideFreeDesk.y);
  assert.deepEqual(through('og3', pts), []);
  assert.ok(pts.every(([, y]) => y >= PLACES.openSeat1.y), JSON.stringify(pts));
});
check('along the back of a row of desks too, where behind them would be shorter', () => {
  const pts = walk('og3', 10, 124, 172, 124);
  assert.deepEqual(through('og3', pts), []);
  assert.ok(pts.every(([, y]) => y >= 124), JSON.stringify(pts));
});
check('a lane point in or behind a desk is moved in front of it, one in the open stays', () => {
  const desk = BLOCKS.og3.find(b => b[0] === 35);
  assert.ok(WY.inFront('og3', 50, 120) > desk[3] && WY.inFront('og3', 50, 128) > desk[3]);
  assert.equal(WY.inFront('og3', 300, 124), 124);
});
check('a clear way stays straight', () => assert.deepEqual(wayAround('og2', 540, 137, 840, 137), []));
check('out of the chair at a desk forward, past the desk in front of it', () => {
  const pts = walk('og2', PLACES.muellerSeat.x, PLACES.muellerSeat.y, 900 - 20, 137);
  assert.ok(pts[1][0] === PLACES.muellerSeat.x && pts[1][1] > PLACES.muellerSeat.y, `first ${pts[1]}`);
  assert.deepEqual(through('og2', pts), []);
});
check('the boss gets out from behind his desk the way he came, not through it', () => {
  const pts = walk('og5', PLACES.ceoSeat.x, PLACES.ceoSeat.y, PLACES.ceoShelf.x, PLACES.ceoShelf.y);
  assert.ok(pts[1][0] === PLACES.ceoSeat.x && pts[1][1] < PLACES.ceoSeat.y, `first ${pts[1]}`);
  assert.deepEqual(through('og5', pts), []);
});
check('into a chair from the front', () => {
  const pts = walk('og2', 540, 137, PLACES.muellerSeat.x, PLACES.muellerSeat.y);
  assert.ok(pts.at(-2)[0] === PLACES.muellerSeat.x && pts.at(-2)[1] > PLACES.muellerSeat.y, `last but one ${pts.at(-2)}`);
});
check('what holds both ends is no obstacle: a step along the counter', () => assert.deepEqual(wayAround('eg', 74, 134, 84, 134), []));
check('the ladder stands in the way only while it stands', () => {
  const was = W.ladder;
  W.ladder = true; const up = wayAround('og2', 380, 131, 440, 131);
  W.ladder = false; const down = wayAround('og2', 380, 131, 440, 131);
  W.ladder = was;
  assert.ok(up.length > 0 && down.length === 0, `${up.length} ${down.length}`);
});
check('December brings the tree by the kitchen door, the gala dresses the ground floor', () => {
  const was = env.deco;
  env.deco = true; const tree = blocksOn('og2').length; env.deco = false; const plain = blocksOn('og2'); env.deco = was;
  assert.ok(plain.some(b => b[0] < 270 && b[1] > 270) && tree === plain.length);
  assert.ok(!GA.GALA.on && !WY.WAYS.gala);
  const day = blocksOn('eg'); WY.WAYS.gala = true; const gala = blocksOn('eg'); WY.WAYS.gala = false;
  assert.notDeepEqual(day, gala);
});
check('the house\'s lane runs in front of a cabinet, not through it', () => {
  const p = HOUSE.hrclerk ?? Object.values(HOUSE)[0], was = { floor: p.floor, x: p.x, y: p.y, path: p.path };
  Object.assign(p, { floor: 'og4', x: 300, y: 130 });
  walkTo(p, PLACES.hrCabinet.x, PLACES.hrCabinet.y);
  const cab = blocksOn('og4').find(b => inBlock(b, PLACES.hrCabinet.x, 121));
  assert.ok(cab && p.path.every(q => !inBlock(cab, q.x, q.y) || q === p.path.at(-1)), JSON.stringify(p.path));
  Object.assign(p, was);
});

// ---------- both steppers ask ----------
check('the IT floor\'s stepper goes round the printer', () => {
  // from in front of the lift: the removal box stands left of it (art/fixtures.js)
  const c = { ...CH.kevin, x: 333, y: 118, path: [{ x: 520, y: 120 }], arrive: null, act: null, speed: 28 };
  const inside = [];
  for (let i = 0; i < 2000 && c.path.length; i++) { stepChar(c, 1 / 30); if (blocksOn('og2').some(b => inBlock(b, c.x, c.y))) inside.push([c.x, c.y]); }
  assert.ok(!c.path.length && c.x === 520 && inside.length === 0, `${inside.length} steps in something, at ${c.x}`);
});
check('from the kitchen\'s door to the lift and back one goes round the removal box', () => {
  const D = PLACES.kdoor, E = PLACES.elev;
  for (const [p, q] of [[D, E], [E, D], [PLACES.kitchenDoorway, PLACES.elevWait]]) assert.deepEqual(wayAround('og2', p.x, p.y, q.x, q.y).length > 0 && through('og2', walk('og2', p.x, p.y, q.x, q.y)), [], `${p.x},${p.y} to ${q.x},${q.y}`);
});
check('the house\'s stepper goes round the reception desk', () => {
  const p = Object.values(HOUSE)[0], was = { ...p, path: p.path };
  Object.assign(p, { floor: 'eg', x: 360, y: 138, state: 'free', plan: [], wait: 0, visible: true, path: [{ x: 480, y: 138 }] });
  const inside = [];
  for (let i = 0; i < 2000 && p.path.length; i++) { stepHousePerson(p, 1 / 30); if (blocksOn('eg').some(b => inBlock(b, p.x, p.y))) inside.push([p.x, p.y]); }
  const done = !p.path.length && p.x === 480;
  Object.assign(p, was);
  assert.ok(done && inside.length === 0, `${inside.length} steps in something`);
});

// ---------- the places ----------
// a place inside what stands is somewhere somebody sits, queues or works: a
// new one is decided here, not found by a walk that ends in a desk
const IN_FURNITURE = ['barrier', 'beanbag', 'canteenTable1', 'canteenTable2', 'ceoSeat', 'chantalSeat', 'councilTable', 'counter', 'eastSeat1', 'eastSeat2', 'egonSeat', 'elsterSeat', 'gabiSeat', 'galaBuffet', 'hrSeat', 'kevinSeat', 'kitchenDoorway', 'lenaSeat', 'markusSeat', 'meetingTable', 'muellerSeat', 'oldCopier', 'openSeat1', 'openSeat2', 'openSeat3', 'parking', 'parkingCeo', 'printer', 'receptionDesk', 'torbenBeanbag', 'torbenDesk', 'wcDoor', 'anteDesk'].sort();
check('the places inside furniture are seats, counters, tables and machines, and no others', () => {
  const was = env.deco; env.deco = true;
  const found = Object.entries(PLACES).filter(([, p]) => blocksOn(p.floor).some(b => inBlock(b, p.x, p.y))).map(([k]) => k).sort();
  env.deco = was;
  assert.deepEqual(found, IN_FURNITURE);
});
check('in the game neither tree nor plant is in the way outside December', () => {
  const was = env.deco, at = x => blocksOn('og2').some(b => inBlock(b, x, 118));
  WY.WAYS.wc = true; env.deco = true; const dec = [at(270), at(319)]; env.deco = false; const july = [at(270), at(281)], n = blocksOn('og2').length;
  WY.WAYS.wc = false; const plain = blocksOn('og2').length; env.deco = was;
  assert.deepEqual([dec, july, n], [[false, true], [false, false], plain - 1]);
});
check('in the game the little tree stands clear of the toilet door and of the lift', () => {
  WY.WAYS.wc = true;
  const inside = ['wcDoor', 'wcQueue', 'kitchenDoorway', 'kdoor', 'elev', 'elevWait', 'elevPanel'].filter(k => blocksOn('og2').some(b => inBlock(b, PLACES[k].x, PLACES[k].y)));
  WY.WAYS.wc = false;
  assert.deepEqual(inside, []);
});

// where a scene's room decides who stands (STAND_AT) nobody stands in
// furniture, and where it has seats (SEATS_AT) nobody sits on air: until the
// corner bench Gabi sat at the end of the kitchen table on nothing
const { STAND_AT, SEATS_AT } = await import('../../src/sim/scene.js');
check('who stands in a scene stands clear of what stands there, and who sits sits on something', () => {
  const bad = [], was = WY.WAYS.gala;
  for (const [k, list] of Object.entries(STAND_AT)) for (const [x, y] of list) if (blocksOn(PLACES[k].floor).some(b => inBlock(b, x, y))) bad.push(`stands in: ${k} ${x},${y}`);
  // the lounge's chairs stand at the gala, the canteen's on every other day
  try { for (const [k, list] of Object.entries(SEATS_AT)) { WY.WAYS.gala = /^gala/.test(k); for (const [x, y] of list) if (!blocksOn(PLACES[k].floor).some(b => inBlock(b, x, y))) bad.push(`sits on air: ${k} ${x},${y}`); } }
  finally { WY.WAYS.gala = was; }
  assert.ok(STAND_AT.ktable?.length >= 4 && SEATS_AT.kbench?.length, 'the kitchen table and the bench have their spots');
  assert.deepEqual(bad, []);
});

// a scene that seats somebody (`sits`) seats them on something: the place's
// seats, or a cabin, which is its own seat
check('a scene that seats somebody has a seat for each of them', () => {
  const bad = [];
  for (const [pool, list] of Object.entries(STAGING)) for (const [id, s] of Object.entries(list)) {
    if (!s.sits?.length || /^washIn/.test(s.at)) continue;
    if ((SEATS_AT[s.at] || []).length < s.sits.length) bad.push(`${pool}/${id} at ${s.at}`);
  }
  assert.deepEqual(bad, []);
});

// ---------- a day, its scenes and the gala ----------
check('a day with scenes and a gala evening: nobody walks through anything', () => {
  const M = 1.5, bad = [];
  // where each walk began (a new goal is a new walk, also one given on the
  // way): the chair it gets up from is passed, as is the one it walks to
  const from = new Map(), goalOf = new Map();
  const own = (b, q) => q.x > b[0] - RX && q.x < b[1] + RX && q.y > b[2] - RY && q.y < b[3] + RY;
  const look = (c, f) => {
    if (!c.path?.length) { from.set(c, { x: c.x, y: c.y }); goalOf.delete(c); return; }
    if (goalOf.get(c) !== c.path.at(-1)) { goalOf.set(c, c.path.at(-1)); from.set(c, { x: c.x, y: c.y }); }
    if (!c.visible || c.y < 104) return;
    const goal = c.path.at(-1), start = from.get(c), key = f === 'og2' && env.deco ? 'og2.deco' : f === 'eg' && GA.GALA.on ? 'eg.gala' : f;
    for (const b of BLOCKS[key] || []) if (c.x > b[0] + M && c.x < b[1] - M && c.y > b[2] + M && c.y < b[3] - M) {
      if (own(b, goal) || (start && own(b, start))) continue;
      if (bad.length < 5) bad.push(`${c.id} in ${key} ${b[0]}-${b[1]} at ${c.x.toFixed(1)},${c.y.toFixed(1)}`);
      bad.n = (bad.n || 0) + 1; break;
    }
  };
  const lookAll = () => {
    for (const c of [...PEOPLE, CH.dog]) if (c && !c.upstairs && !c.inElev && !c.off) look(c, 'og2');
    for (const p of housePeople()) look(p, p.floor);
    for (const w of Object.values(WALKERS)) if (w.on) look(w, w.floor);
  };
  const run = secs => { for (let i = 0; i < Math.round(secs / 0.05); i++) { stepFrame(0.05); lookAll(); } };
  const ids = Object.entries(STAGING).filter(([pool]) => pool !== 'party').flatMap(([pool, list]) => Object.keys(list).map(id => [pool, id]));
  stage.startDay({ dayIndex: 2, storyFlags: {} });
  for (let k = 0; env.time < 1080; k++) {
    const [pool, id] = ids[(k * 37) % ids.length];
    stage.event('open', id, { pool, char: ['Kevin', 'Gabi', 'Dr. Wichtig', 'Egon', 'Chantal'][k % 5] });
    run(6); stage.event('close', id); run(14); stage.advance(4);
  }
  stage.startDay({ dayIndex: 4, storyFlags: {} });
  stage.event('open', 'party_start', { pool: 'party', char: 'Dr. Wichtig' }); run(8); stage.event('close', 'party_start');
  assert.ok(WY.WAYS.gala, 'the gala did not dress the ground floor');
  const party = Object.keys(STAGE_PARTY);
  for (let i = 0; i < 16; i++) { const id = party[(i * 7) % party.length]; stage.event('open', id, { pool: 'party' }); run(5); stage.event('close', id); run(8); }
  assert.ok(!bad.n, `${bad.n} steps in something: ${bad.join('; ')}`);
});

// ---------- what a decision leaves standing ----------
// A trace thing that `stands` (art/things.js) is walked round while it is
// shown, by the blocks tools/make-blocks.mjs reads off its drawing. What else
// of a trace stands up from the floor is decided here, so that a new thing
// is not walked through because nobody thought of it.
const { THINGS } = await import('../../src/art/things.js');
const { MARK_LINES, MARK_SCENES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
const MK = await import('../../src/traces/marks.js');
const RM = await import('../../src/render/marks.js');
const MB = await import('../make-blocks.mjs');
const { THING_BLOCKS } = await import('../../src/sim/blocks.js');
// stands up from the floor, and is walked over or is somebody's furniture already
const OVER = {
  gnawedCable: 'hangs off the front of Müller\'s desk',
  cableOrder: 'runs down beside the desk\'s leg',
  firedDesk: 'on Bernd\'s desk and in the bin under it',
  heaterStrips: 'under the west desks, and the strips flat on the floor in front of them',
  shredSnow: 'snippets ankle-deep, walked through',
  cornerPlug: 'the mindfulness corner\'s own cabinet, opened',
  cornerTidy: 'the mindfulness corner\'s own cabinet, locked',
  cornerSetUp: 'the mindfulness corner\'s own cabinet, opened',
  armSunk: 'on the meeting table, which is walked round',
  cornerBattery: 'the mindfulness corner as the others have it, its cabinet shut and the box on the armchair',
  tankTaped: 'on the aquarium, and drips down its cabinet',
  chocoFlood: 'runs down the buffet\'s cloth and out over the floor, walked through',
  woodChair: 'Müller\'s chair for the day, where his own stands',
  fakeNote: 'on the counter\'s front, which the counter blocks already',
  poshChair: 'Müller\'s chair for the day, where his own stands',
};
const forms = [...Object.entries(MARK_LINES), ...Object.entries(MARK_SCENES), ...Object.entries(MARK_DAYS)].flatMap(([flag, l]) => [l, l.later, l.also].filter(f => f?.thing).map(f => ({ ...f, flag, a: MK.anchorOf(f) })));
check('every trace thing that stands up from the floor is walked round or named as walked over', () => {
  const up = new Set();
  // the art draws through this bench's canvas: what it paints goes to the reader's
  ctx.fillRect = (...r) => MB.ctx.fillRect(...r);
  try {
    for (const m of forms) {
      const th = THINGS[m.thing];
      if (th.replaces || th.layer === 'floor') continue;
      for (const followed of [false, true]) if (MB.standing(MB.thingRects(th, { ...m, followed })).length) up.add(m.thing);
    }
  } finally { delete ctx.fillRect; }
  const undecided = [...up].filter(k => !THINGS[k].stands && !OVER[k]).sort();
  const standsFlat = Object.keys(THINGS).filter(k => THINGS[k].stands && !up.has(k)).sort();
  const stale = Object.keys(OVER).filter(k => !up.has(k) || THINGS[k].stands).sort();
  assert.deepEqual([undecided, standsFlat, stale], [[], [], []], 'undecided, `stands` with nothing standing, named for nothing');
});
check('the walks know them: every place of a thing that stands has its blocks', () => {
  const missing = forms.filter(m => THINGS[m.thing].stands).flatMap(m => [false, true].map(followed => RM.standKey({ ...m, followed }))).filter(k => !(k in THING_BLOCKS));
  assert.deepEqual(missing, []);
});
// one line alone, on the day of its answer
const only = flag => { stage.startDay({ dayIndex: 2, storyFlags: {} }); for (const k of Object.keys(MK.MARKS.live)) delete MK.MARKS.live[k]; if (flag) MK.MARKS.live[flag] = true; };
check('Egon\'s fan is gone round while it stands, and walked past before', () => {
  only(null);
  const before = wayAround('ug', 520, 126, 580, 126);
  only('path_klima_egon');
  const pts = walk('ug', 520, 126, 580, 126), inIt = through('ug', pts);
  only(null);
  assert.ok(!before.length && pts.length > 2 && !inIt.length, `before ${JSON.stringify(before)}, with it ${JSON.stringify(pts)}`);
});
check('after its follow-up a thing stands as it is drawn then: the cartridge trodden flat is walked over', () => {
  only('path_printer_swap');
  const m = RM.shownThings().find(q => q.flag === 'path_printer_swap');
  const standing = WY.blocksOn('og2').length;
  MK.MARKS.seen.push(...MK.followUps('path_printer_swap'));
  MK.MARKS.live.path_printer_swap = true;
  const flat = WY.blocksOn('og2').length;
  only(null);
  assert.ok(m && standing === flat + 1, `standing ${standing}, flat ${flat}`);
});
// where somebody stands, sits, waits or is sent: a place, a scene's spot, a
// guest's stop, a lurk. A walk that ends in a thing that stands ends in front
// of it (sim/ways.js clearOf), so such a spot is decided here, like the
// places in furniture; a seat and a scene's spot, where nobody walks to the
// end, never lie in one (in what is drawn: the margin is for walking past)
const { ROUNDS } = await import('../../src/sim/guests.js');
const WEEK = await import('../../src/week/week.js');
// the flamingo and the pallet where the IT door lets people in, the log
// stacks before Frau Elster's filing cabinet
// Kevin's car fills the gap between the boss's and Müller's (call_diskret_3):
// the logistics man's stop there at 7:55 is moved out in front of it, and
// parkingTwo is the line's own place, which nobody walks to; the delivery's
// four towers stand against the cooling unit (boss_delivery_block), and
// whoever goes to its dials stops in front of them
const IN_THINGS = ['deliveryTowers at cooling', 'kevinCar at parkingCeo', 'kevinCar at parkingTwo', 'logStacks at files', 'mergerJunk at itDoorIn'];
const spotsOn = floor => [
  ...Object.entries(PLACES).filter(([k, p]) => p.floor === floor).map(([k, p]) => [k, p.x, p.y, IN_FURNITURE.includes(k)]),
  ...Object.entries(STAND_AT).filter(([k]) => PLACES[k].floor === floor).flatMap(([k, list]) => list.map(([x, y]) => [k, x, y, true])),
  ...Object.entries(SEATS_AT).filter(([k]) => PLACES[k].floor === floor).flatMap(([k, list]) => list.map(([x, y]) => [k, x, y, true])),
  ...Object.entries(ROUNDS).flatMap(([g, r]) => r.rounds.flatMap(rd => rd.stops).concat(Object.values(MARK_LINES).filter(l => l.who === g && l.waits).map(l => l.waits))
    .filter(([place]) => PLACES[place]?.floor === floor).map(([place, , , , o = {}]) => [place, PLACES[place].x + (o.dx || 0), PLACES[place].y + (o.dy || 0), !!o.sit])),
  ...WEEK.LURKS.filter(({ spot: [place] }) => PLACES[place].floor === floor).map(({ spot: [place, , , o = {}] }) => [place, PLACES[place].x + (o.dx || 0), PLACES[place].y + (o.dy || 0), false]),
];
check('a walk ends in a thing that stands only where named, and nobody sits or is staged in one', () => {
  const walked = new Set(), bad = [];
  for (const m of forms.filter(q => THINGS[q.thing].stands)) for (const followed of [false, true]) {
    const blocks = THING_BLOCKS[RM.standKey({ ...m, followed })] || [];
    for (const [place, x, y, fixed] of spotsOn(m.a.floor)) if (blocks.some(b => inBlock(b, x, y))) (fixed ? bad.push(`${m.thing} (${m.flag}): ${place} ${x},${y}`) : walked.add(`${m.thing} at ${place}`));
  }
  assert.deepEqual([[...new Set(bad)], [...walked].sort()], [[], IN_THINGS]);
});
check('who walks in at the IT door while the merger\'s junk stands there stops in front of it', () => {
  only('path_merger_success');
  const blocks = WY.WAYS.things('og2'), p = PLACES.itDoorIn, c = CH.kevin;
  Object.assign(c, { x: 640, y: 140, visible: true, off: false, inElev: false, path: [{ x: p.x, y: p.y }] });
  for (let i = 0; i < 600 && c.path.length; i++) stepChar(c, 0.05);
  only(null);
  assert.ok(!c.path.length && Math.abs(c.x - p.x) < 1 && c.y > Math.max(...blocks.map(b => b[3])) && !blocks.some(b => inBlock(b, c.x, c.y)), `at ${c.x.toFixed(1)},${c.y.toFixed(1)}, path ${c.path.length}`);
});
check('a walk to a seat ends at the seat, beside a thing that stands as well', () => {
  // the new man in controlling and his chair at the meeting table, four
  // pixels from the bio cordon: inside the margin for walking past
  only('path_bio_hazard');
  const blocks = WY.WAYS.things('og1').map(WY.grown), seat = { x: 548.8, y: 136 };
  assert.ok(blocks.some(b => inBlock(b, seat.x, seat.y)), 'the seat is clear of the cordon, so this proves nothing');
  const sitter = { x: 470, y: 143, path: [{ ...seat }], plan: [['pose', 'type', null, 1, true, false]] };
  const walker = { x: 470, y: 143, path: [{ ...seat }], plan: [['pose', 'idle', null, 1, false, true], ['wait', 4]] };
  WY.onWay(sitter, 'og1'); WY.onWay(walker, 'og1');
  only(null);
  assert.equal(sitter.path.at(-1).y, seat.y, 'the sitter is put in front of the cordon');
  assert.ok(walker.path.at(-1).y > seat.y, 'who only stands there is no longer put in front of it');
});

// a day with every line of a thing that stands answered the day before
// (the room's limit decides which are shown), and every day line that still
// stands the morning after: nobody walks through one, but for a walk that
// starts or ends at it
check('a day with what decisions left standing: nobody walks through it', () => {
  const lines = Object.entries(MARK_LINES).filter(([, l]) => THINGS[l.thing]?.stands || THINGS[l.later?.thing]?.stands).map(([f]) => f);
  const days = Object.values(MARK_DAYS).filter(l => (THINGS[l.thing]?.stands || THINGS[l.also?.thing]?.stands) && (l.days || l.from));
  const answers = days.map(l => ({ id: l.by[0][0], k: l.by[0][1] === '*' ? 0 : l.by[0][1], ago: 1 }));
  stage.startDay({ dayIndex: 2, storyFlags: Object.fromEntries(lines.map(f => [f, 1])), answers, seen: answers.map(a => a.id) }); stage.endDay();
  const shown = RM.shownThings().filter(m => THINGS[m.thing].stands);
  assert.ok(days.length >= 3 && shown.some(m => m.thing === 'kevinCar'), `day lines: ${days.length}, shown: ${shown.map(m => m.thing)}`);
  const M = 1.5, bad = [], from = new Map(), goalOf = new Map(), on = new Set();
  const own = (b, q) => q && q.x > b[0] - RX && q.x < b[1] + RX && q.y > b[2] - RY && q.y < b[3] + RY;
  const look = (c, f) => {
    if (!c.path?.length) { from.set(c, { x: c.x, y: c.y }); goalOf.delete(c); return; }
    if (goalOf.get(c) !== c.path.at(-1)) { goalOf.set(c, c.path.at(-1)); from.set(c, { x: c.x, y: c.y }); }
    if (!c.visible || c.y < 104) return;
    for (const b of WY.WAYS.things(f)) if (c.x > b[0] + M && c.x < b[1] - M && c.y > b[2] + M && c.y < b[3] - M) {
      if (own(b, c.path.at(-1)) || own(b, from.get(c))) continue;
      on.add(f);
      if (bad.length < 5) bad.push(`${c.id} in ${f} ${b[0]}-${b[1]} at ${c.x.toFixed(1)},${c.y.toFixed(1)}`);
      bad.n = (bad.n || 0) + 1; break;
    }
  };
  let steps = 0;
  while (env.time < 1050 && steps < 400000) {
    stepFrame(0.05); steps++;
    for (const c of [...PEOPLE, CH.dog]) if (c && !c.upstairs && !c.inElev && !c.off) look(c, 'og2');
    for (const p of housePeople()) look(p, p.floor);
    for (const w of Object.values(WALKERS)) if (w.on) look(w, w.floor);
  }
  assert.ok(shown.length >= 8 && new Set(shown.map(m => m.a.floor)).size >= 4, `only ${shown.length} shown`);
  assert.ok(!bad.n, `${bad.n} steps in something: ${bad.join('; ')}`);
  console.log(`         (${shown.length} things that stand, on ${[...new Set(shown.map(m => m.a.floor))]}, ${steps} steps)`);
});

console.log(failures ? `${failures} FAILED` : 'all passed');
process.exit(failures ? 1 : 0);
