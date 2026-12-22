// The walk: sixteen frames of legs, one for every pixel a figure moves across
// the screen. A foot that is down has to stay where it was put down, the legs
// have to step the way the figure goes, and the arms swing against them.
// node tools/bench/walk.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
const painted = [];
const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push({ x, y, w, h, col: ctx.fillStyle }); } }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let seed = 7 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { LEGS, WALK, INK } = await import('../../src/art/sprites.js');
const { walkFrame, drawChar, armsFor, dogStep, DOG_STEP, WALK_START, WALK_SINK, ARM_SWING } = await import('../../src/art/figures.js');
const { cam, view, setCam } = await import('../../src/render/live.js');
const { director, updateView, rideWith, riding, RIDE_EASE } = await import('../../src/render/camera.js');
const { S, CH } = await import('../../src/sim/state.js');
const { stepChar } = await import('../../src/sim/loop.js');
const { stepHousePerson, housePerson } = await import('../../src/sim/offstage.js');
const { strideOf, strideSoFar, putStride, STRIDE_DEEP } = await import('../../src/core/stride.js');
const { W } = await import('../../src/sim/state.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); } };

const N = WALK.length, HALF = N / 2;
// the column a shoe starts at while it stands on the ground: its sole is on
// row 9 then, the outline under it on row 10. A lifted shoe ends on row 8 or
// higher. (Only the sole is asked: the near foot may pass in front of the
// far one and hide its upper row.)
const down = (k, shoe) => { const g = LEGS[WALK[k]]; return g[9].includes(shoe) ? g[9].indexOf(shoe) : null; };

// ---------- the frames ----------
check('sixteen frames, each eleven rows of fourteen, in the legs\' own letters', () => {
  assert.equal(N, 16);
  for (const name of [...WALK, 'stand', 'kick', 'tap', 'lift']) {
    const g = LEGS[name]; assert.ok(g, name); assert.equal(g.length, 11, name);
    for (const row of g) { assert.equal(row.length, 14, `${name}: ${row}`); assert.match(row, /^[.OPpKk]+$/, `${name}: ${row}`); }
  }
});
check('every frame has the hips where the standing legs have them', () => {
  for (const name of WALK) assert.equal(LEGS[name][0], LEGS.stand[0], name);
});
check('the near foot is down for the first half and goes back one column a frame', () => {
  const start = down(0, 'K'); assert.ok(start != null, 'the near foot is not down at the contact');
  for (let k = 0; k <= HALF; k++) assert.equal(down(k, 'K'), start - k, `frame ${k}`);
  for (let k = HALF + 1; k < N; k++) assert.equal(down(k, 'K'), null, `frame ${k}: the near foot should be in the air`);
});
check('the far foot is down for the second half and goes back one column a frame', () => {
  const start = down(HALF, 'k'); assert.ok(start != null, 'the far foot is not down at its contact');
  for (let k = HALF; k < N; k++) assert.equal(down(k, 'k'), start - (k - HALF), `frame ${k}`);
  assert.equal(down(0, 'k'), start - HALF, 'frame 0 closes the cycle');
  for (let k = 1; k < HALF; k++) assert.equal(down(k, 'k'), null, `frame ${k}: the far foot should be in the air`);
});
check('a foot in the air travels forward, to where it lands', () => {
  // the lowest row of a shoe, and the column it starts at there
  const at = (k, shoe) => { const g = LEGS[WALK[k]]; for (let r = 10; r >= 0; r--) if (g[r].includes(shoe)) return g[r].indexOf(shoe); return null; };
  for (const [shoe, from] of [['k', 1], ['K', HALF + 1]]) {
    // behind the standing leg a swinging foot may be hidden for a frame
    const xs = []; for (let k = from; k < from + HALF - 1; k++) xs.push(at(k, shoe));
    const seen = xs.filter(x => x != null);
    assert.ok(seen.length >= HALF - 2, `${shoe}: hidden too long ${JSON.stringify(xs)}`);
    assert.ok(seen[seen.length - 1] - seen[0] >= 5, `${shoe}: does not come forward ${JSON.stringify(xs)}`);
    for (let i = 2; i < seen.length; i++) assert.ok(seen[i] >= seen[i - 1], `${shoe}: swings back ${JSON.stringify(xs)}`);
  }
});

// ---------- the walk across the floor ----------
// on clear floor in front of the kitchen counter and its standing table: at
// y 120 the walk would first have to step out of the counter, at y 130 go
// round the table (src/sim/ways.js)
const walker = (dir, speed = 28) => ({ id: 'mueller', x: dir > 0 ? 40.37 : 260.61, y: 146, dir, pose: 'idle', path: [{ x: dir > 0 ? 260 : 40, y: 146 }], walkT: 0, blinkAt: 99, blink: 0, talk: 0, red: 0, prop: null, visible: true, bob: 0, speed, arrive: null, sit: false, lift: 0, emote: null, emoteT: 0, jump: 0 });
// where a shoe that is down stands in the world: the grid starts 7 left of the
// figure, and a figure that looks left is drawn mirrored about its middle
const worldCol = (c, col) => (c.dir > 0 ? Math.round(c.x) - 7 + col : Math.round(c.x) + 6 - col);
for (const [what, dt, speed] of [['at 60 frames a second', 1 / 60, 28], ['at 20 frames a second', 0.05, 28], ['twelve times as fast', 0.2, 28], ['slowly, like the boss upstairs', 1 / 60, 20], ['at an odd frame rate', 0.0237, 26]]) {
  for (const dir of [1, -1]) check(`a foot that is down stays where it is, ${what}, going ${dir > 0 ? 'right' : 'left'}`, () => {
    const c = walker(dir, speed), stance = { K: null, k: null }; let steps = 0, plants = 0;
    while (c.path.length && steps++ < 20000) {
      stepChar(c, dt);
      if (!c.path.length) break;
      const k = walkFrame(c);
      for (const shoe of ['K', 'k']) {
        const col = down(k, shoe);
        if (col == null) { stance[shoe] = null; continue; }
        const w = worldCol(c, col);
        // a new stance begins where the foot comes down; within it the foot may not move
        if (stance[shoe] == null || Math.abs(w - stance[shoe]) >= HALF) { stance[shoe] = w; plants++; }
        assert.equal(w, stance[shoe], `${shoe} slid at x ${c.x.toFixed(2)}, frame ${k}`);
      }
    }
    assert.ok(plants >= 20, `only ${plants} steps taken`);
  });
}
check('the legs move exactly when the picture does', () => {
  const c = walker(1); let last = null, moves = 0;
  for (let i = 0; i < 600 && c.path.length; i++) {
    stepChar(c, 1 / 60); if (!c.path.length) break;
    const now = [Math.round(c.x), walkFrame(c)];
    if (last) { assert.equal(now[1] !== last[1], now[0] !== last[0], `at x ${c.x.toFixed(2)}: picture ${last[0]}→${now[0]}, legs ${last[1]}→${now[1]}`); if (now[0] !== last[0]) moves++; }
    last = now;
  }
  assert.ok(moves > 100, `${moves} pixels walked`);
});
check('the legs step the way the figure goes: forwards through the cycle, never back', () => {
  for (const dir of [1, -1]) {
    const c = walker(dir); let last = null;
    for (let i = 0; i < 300; i++) { stepChar(c, 1 / 60); const k = walkFrame(c); if (last != null) assert.ok(k === last || k === (last + 1) % N, `${dir}: ${last}→${k}`); last = k; }
  }
});
check('a walk begins with the legs together and one foot coming up, and ends standing', () => {
  const c = walker(1); assert.equal(walkFrame({}), WALK_START);
  assert.equal(down(WALK_START, 'K') != null && down(WALK_START, 'k') == null, true, 'the first frame is not a passing frame');
  c.path = [{ x: c.x + 3, y: c.y }];
  for (let i = 0; i < 60; i++) stepChar(c, 1 / 60);
  assert.deepEqual([c.path.length, strideSoFar(c), c.walkT], [0, 0, 0]);
});
check('going up or down the floor the legs keep stepping, at a share of the way', () => {
  const c = walker(1); c.path = [{ x: c.x, y: c.y + 20 }];
  for (let i = 0; i < 30; i++) stepChar(c, 1 / 60);
  assert.ok(strideSoFar(c) > 5 * STRIDE_DEEP && strideSoFar(c) < 20, String(strideSoFar(c)));
});
check('against the way it faces a figure steps backwards', () => {
  assert.equal(strideOf(10, 5, 12, 5, 1), 2); assert.equal(strideOf(10, 5, 8, 5, -1), 2);
  assert.equal(strideOf(10, 5, 12, 5, -1), -2); assert.equal(strideOf(10, 5, 8, 5, 1), -2);
  assert.equal(strideOf(10.2, 5, 10.4, 5, 1), 0, 'no pixel crossed, no step');
  assert.equal(walkFrame(putStride({}, -1)), WALK_START - 1); assert.equal(walkFrame(putStride({}, -WALK_START - 1)), N - 1);
});
check('the people of the house walk the same way', () => {
  const p = housePerson('lena'); Object.assign(p, { floor: 'og1', x: 100.3, y: 124, visible: true, state: 'held', path: [{ x: 160, y: 124 }], dir: 1 });
  let last = null;
  for (let i = 0; i < 90; i++) { stepHousePerson(p, 1 / 60); const now = [Math.round(p.x), walkFrame(p)]; if (last) assert.equal(now[1] !== last[1], now[0] !== last[0]); last = now; }
  assert.ok(strideSoFar(p) > 30, String(strideSoFar(p)));
  p.path = []; stepHousePerson(p, 1 / 60); assert.equal(strideSoFar(p), 0);
});

check('the count is kept beside the figure: a walk leaves nothing on it for the day\'s record to trip over', () => {
  const c = walker(1), before = Object.keys(c).sort().join();
  for (let i = 0; i < 40; i++) stepChar(c, 1 / 60);
  assert.ok(strideSoFar(c) > 10); assert.equal(Object.keys(c).sort().join(), before);
  // the record takes the world as JSON, and the world holds whole figures
  W.gossip = { c, g: null, end: 0 }; const seen = JSON.stringify(W); W.gossip = null;
  assert.ok(!/stride|walkD/i.test(seen), 'the walk shows in the world\'s record');
});

// ---------- the body above the legs ----------
check('the arms swing against the legs, and both halves of the cycle are alike', () => {
  assert.deepEqual([WALK_SINK.length, ARM_SWING.length], [N, N]);
  assert.ok(ARM_SWING[0] < 0 && ARM_SWING[HALF] > 0, 'the near hand is not back while the near leg is in front');
  for (let k = 0; k < N; k++) { assert.equal(ARM_SWING[(k + HALF) % N] + ARM_SWING[k], 0, `arm ${k}`); assert.equal(WALK_SINK[(k + HALF) % N], WALK_SINK[k], `sink ${k}`); assert.ok(Math.abs(ARM_SWING[(k + 1) % N] - ARM_SWING[k]) <= 1, `the arm jumps at ${k}`); }
  assert.ok(WALK_SINK[0] === 1 && WALK_SINK[WALK_START] === 0, 'low at the contact, up while the legs pass');
});
check('the hands follow the legs and not the clock', () => {
  const c = putStride(walker(1), 3);
  assert.deepEqual(armsFor(c, 0, true), armsFor(c, 7.31, true));
  const a = armsFor(putStride({ ...c }, -WALK_START), 0, true), b = armsFor(putStride({ ...c }, HALF - WALK_START), 0, true);
  assert.ok(a.front[0] < 0 && a.back[0] > 0 && b.front[0] > 0 && b.back[0] < 0, JSON.stringify([a, b]));
});
check('a hand that carries something does not swing it about', () => {
  const c = walker(1); c.prop = 'mug';
  const hands = new Set(); for (let k = 0; k < N; k++) hands.add(JSON.stringify(armsFor(putStride(c, k), 0, true).front));
  assert.equal(hands.size, 1);
  assert.deepEqual(armsFor(putStride({ ...c, prop: 'box' }, 5), 0, true), { front: [7, 2], back: [4, 2], prop: 'box' });
});
check('the feet never leave the ground, and the head goes down a pixel with each step', () => {
  const c = walker(1), lows = new Set(), tops = [];
  for (let k = 0; k < N; k++) {
    putStride(c, k - WALK_START); painted.length = 0; drawChar(c, 0);
    const ink = painted.filter(r => r.col === INK);
    lows.add(Math.max(...ink.map(r => r.y + r.h))); tops.push(Math.min(...ink.map(r => r.y)));
  }
  assert.equal(lows.size, 1, `the soles are at ${[...lows]}`);
  assert.deepEqual(tops.map(t => t - Math.min(...tops)), WALK_SINK);
});
check('the keys at the belt drop as each foot lands, twice a cycle and not at every pixel', () => {
  const c = walker(1); c.id = 'egon'; c.keys = true;
  // the brass of the keys is the one rect of that colour; where it is against the body's own height
  const drop = k => { putStride(c, k - WALK_START); painted.length = 0; drawChar(c, 0); return painted.find(r => r.col === '#d4b24a').y - WALK_SINK[k]; };
  const ys = Array.from({ length: N }, (_, k) => drop(k)), high = Math.min(...ys), drops = ys.map(y => y - high);
  assert.deepEqual(drops, [1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0]);
});
// the technician of the walk-ons (sim/walkons.js) with his tool belt: the
// hammer's head is the one rect of its grey, and it drops with the keys' beat
const { WALKONS } = await import('../../src/sim/walkons.js');
check('the technician wears his tool belt, and nobody else of the walk-ons does', () => {
  assert.equal(WALKONS.technician?.belt, true, 'the walk-on carries it');
  assert.deepEqual(Object.keys(WALKONS).filter(k => WALKONS[k].belt), ['technician']);
});
{
  const c = walker(1); c.id = 'egon'; c.belt = true;
  const head = k => { putStride(c, k - WALK_START); painted.length = 0; drawChar(c, 0); return painted.find(r => r.col === '#5c6474')?.y - WALK_SINK[k]; };
  check('the tool belt\'s hammer swings with the stride, twice a cycle', () => {
    const ys = Array.from({ length: N }, (_, k) => head(k)), high = Math.min(...ys);
    assert.ok(ys.every(Number.isFinite), 'the hammer is drawn');
    assert.deepEqual(ys.map(y => y - high), [1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 0, 0, 0, 0]);
    c.belt = false; putStride(c, 3); painted.length = 0; drawChar(c, 0);
    assert.ok(!painted.some(r => r.col === '#5c6474' || r.col === '#6b4a2f'), 'no belt without `belt`');
  });
}
check('standing, a figure has the standing legs under it', () => {
  const c = walker(1); c.path = []; putStride(c, 5); painted.length = 0; drawChar(c, 0);
  const still = painted.length; putStride(c, 9); painted.length = 0; drawChar(c, 0);
  assert.equal(painted.length, still);
});

// ---------- the arms and the torso ----------
const F = await import('../../src/art/figures.js');
const { TORSO, PAL, mix } = await import('../../src/art/sprites.js');
const { readFileSync } = await import('node:fs');
const SRC = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
const POSES = ['idle', ...new Set([...SRC.slice(SRC.indexOf('export function armsFor'), SRC.indexOf('export const HANDSET')).matchAll(/case '(\w+)'/g)].map(m => m[1]))];
// where the near arm of a figure standing at (100, 120) in a pose goes, at time t
const nearArm = (pose, t, sit = false) => {
  const c = { ...walker(1), path: [], x: 100, y: 120, pose, sit, prop: null };
  const a = F.armsFor(c, t, false), U = 120 + (sit ? 3 : 0), near = 100 + F.SHOULDER.near, sh = U + F.SHOULDER.y;
  if (!a.front) return null;
  const hand = [near + a.front[0], sh + a.front[1]], elbow = a.elbow ? [near + a.elbow[0], sh + a.elbow[1]] : F.elbowOf(near, sh, ...hand);
  const fwd = pose === 'sleep' ? 2 : 0, down = pose === 'sleep' ? 4 : 0, hl = 100 - 7 + fwd, ht = U - 33 + down;
  return { shoulder: [near, sh], hand, elbow, pts: F.armPoints(near, sh, ...hand, a.elbow ? elbow : null), eyes: [[hl + 8, ht + 6], [hl + 11, ht + 6]], U };
};
const TIMES = [0, 0.05, 0.11, 0.17, 0.23, 0.31, 0.4];
check('an arm is two pieces of one length, and the elbow bends forward, never back', () => {
  const A = F.ARM_PIECE;
  for (let hx = -9; hx <= 9; hx++) for (let hy = -9; hy <= 9; hy++) {
    const d = Math.hypot(hx, hy); if (d < 1) continue;
    const [ex, ey] = F.elbowOf(0, 0, hx, hy);
    if (d >= 2 * A) { assert.ok(Math.abs(ex - hx / 2) < 1e-9 && Math.abs(ey - hy / 2) < 1e-9, `out of reach at ${hx},${hy} the arm is not straight`); continue; }
    assert.ok(Math.abs(Math.hypot(ex, ey) - A) < 1e-9 && Math.abs(Math.hypot(hx - ex, hy - ey) - A) < 1e-9, `the pieces at ${hx},${hy}`);
    assert.ok(ex * (hy - ey) - ey * (hx - ex) <= 1e-9, `the elbow bends back for a hand at ${hx},${hy}`);
  }
  // a hand at the keyboard: the elbow below the line from shoulder to hand
  const [kx, ky] = F.elbowOf(0, 0, 9, 4); assert.ok(ky > kx * 4 / 9 + 0.5, 'typing, the elbow is not down');
});
check('a hanging hand reaches past the hip, and both arms hang straight', () => {
  const sh = F.SHOULDER.y, waist = -11;
  assert.ok(sh + F.HANG[1] + 1 >= waist + 3, `the hand ends at ${sh + F.HANG[1] + 1}, the torso at ${waist}`);
  assert.ok(Math.hypot(...F.HANG) >= 2 * F.ARM_PIECE && Math.hypot(...F.FAR_HANG) >= 2 * F.ARM_PIECE, 'a resting arm is bent');
  assert.deepEqual(F.armsFor({ ...walker(1), path: [], pose: 'idle' }, 0, false), { front: F.HANG, back: F.FAR_HANG, prop: null });
  // a hanging far arm is hidden behind the body: its whole length stays over torso and legs
  const far = 100 + F.SHOULDER.far, pts = F.armPoints(far, 120 + F.SHOULDER.y, far + F.FAR_HANG[0], 120 + F.SHOULDER.y + F.FAR_HANG[1]);
  assert.ok(pts.every(([x]) => x >= 100 - 3 && x + 1 <= 100 + 2), 'the far arm shows beside the body');
});
check('every arm runs unbroken from the shoulder to the hand', () => {
  for (const pose of POSES) for (const t of TIMES) {
    const a = nearArm(pose, t); if (!a) continue;
    assert.deepEqual(a.pts[0], a.shoulder, pose); assert.deepEqual(a.pts[a.pts.length - 1], a.hand, pose);
    a.pts.forEach((q, i) => i && assert.ok(Math.max(Math.abs(q[0] - a.pts[i - 1][0]), Math.abs(q[1] - a.pts[i - 1][1])) <= 1, `${pose}: a gap at ${i}`));
  }
});
check('no near arm runs across the eyes', () => {
  for (const pose of POSES) for (const t of TIMES) for (const sit of [false, true]) {
    const a = nearArm(pose, t, sit); if (!a) continue;
    const on = new Set(a.pts.flatMap(([x, y]) => [`${x},${y}`, `${x + 1},${y}`, `${x},${y + 1}`, `${x + 1},${y + 1}`]));
    for (const [ex, ey] of a.eyes) assert.ok(!on.has(`${ex},${ey}`), `${pose}${sit ? ' seated' : ''}: the arm over an eye`);
  }
});
check('an arm raised forward is bent at the elbow: none goes up and forward straight', () => {
  for (const pose of POSES) for (const t of TIMES) {
    const a = nearArm(pose, t); if (!a) continue;
    const [sx, sy] = a.shoulder, [hx, hy] = a.hand, [ex, ey] = a.elbow;
    if (hy >= sy - 2 || hx <= sx) continue;
    const off = Math.abs((hx - sx) * (ey - sy) - (hy - sy) * (ex - sx)) / Math.hypot(hx - sx, hy - sy);
    assert.ok(off >= 1.5, `${pose}: raised ${sy - hy} and straight (the elbow ${off.toFixed(2)} off the line)`);
  }
});
check('the phone goes to the ear, behind the eyes', () => {
  const a = nearArm('phone', 0); assert.ok(a.hand[0] + 3 < a.eyes[0][0], `the phone at ${a.hand[0]}, the near eye at ${a.eyes[0][0]}`);
});
check('the near arm lies on the body: ink against the room, the body darkened behind and below it, nothing on its lit side', () => {
  const body = '#808080', shade = mix(body, INK, F.SLEEVE_SHADOW);
  painted.length = 0; F.arm(50, 50, 51, 60, '#00ff00', '#ffcc99', () => body);
  const fill = painted.filter(r => r.w === 2), edge = painted.filter(r => r.w === 1);
  assert.ok(fill.length >= 10 && edge.length && edge.every(r => r.col === shade), `over the body: ${[...new Set(edge.map(r => r.col))]}`);
  const lee = ({ x, y }) => fill.some(f => (x === f.x - 1 && y >= f.y - 1 && y <= f.y + 2) || (y === f.y + 2 && x >= f.x - 1 && x <= f.x + 2));
  assert.ok(edge.every(lee), 'a shadow on the lit side');
  assert.ok(edge.some(r => r.x < 50) && edge.some(r => r.y > 61), 'no shadow behind or below');
  // half over the room: ink there, and only there
  painted.length = 0; F.arm(50, 50, 51, 60, '#00ff00', '#ffcc99', x => x < 51 ? body : null);
  const ink = painted.filter(r => r.col === INK);
  assert.ok(ink.length && ink.every(r => r.x >= 51), 'ink on the body');
  // the far arm, behind everything, is ringed in ink
  painted.length = 0; F.arm(50, 50, 51, 60, '#00ff00', '#ffcc99');
  assert.ok(painted.filter(r => r.w === 4).every(r => r.col === INK) && painted.some(r => r.w === 4));
});
check('the near sleeve catches the light, the far one stays dark', () => {
  const c = { ...walker(1), path: [], x: 100, y: 120, pose: 'idle' };
  painted.length = 0; drawChar(c, 0);
  const cols = new Set(painted.map(r => r.col)), pal = PAL.mueller;
  assert.ok(cols.has(mix(pal.arm, '#ffffff', F.SLEEVE_LIGHT)) && F.SLEEVE_LIGHT > 0, 'the near sleeve is not lit');
  // the far arm, where it shows behind the back (a shrug), is the darker sleeve
  painted.length = 0; drawChar({ ...c, pose: 'shrug' }, 0);
  const behind = painted.filter(r => r.w === 2 && r.x < 96 && r.col !== pal.S);
  assert.ok(behind.length && behind.every(r => r.col === pal.armF), `the far sleeve: ${[...new Set(behind.map(r => r.col))]}`);
  painted.length = 0; drawChar(c, 0);
  // drawn on the figure: the arm's shadow lies on the jacket, and the torso is the cut one
  assert.ok(cols.has(mix(pal.J, INK, F.SLEEVE_SHADOW)) || cols.has(mix(pal.j, INK, F.SLEEVE_SHADOW)), 'no shadow of the arm on the jacket');
  const at = (x, y) => painted.some(r => x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h);
  assert.ok(!at(95, 100) && !at(95, 108), 'the figure wears the uncut torso');
});
check('the torso has a waist and a rounded back shoulder; a dress keeps its line', () => {
  for (const [id, g] of Object.entries(TORSO)) {
    const cut = F.cutTorso(g);
    assert.equal(F.cutTorso(g), cut, `${id} cut twice`);
    assert.deepEqual(cut.map(r => r.length), g.map(r => r.length), `${id}: the sheet changed its size`);
    assert.ok(cut[1].startsWith('.O') && g[1].startsWith('O'), `${id}: the back shoulder`);
  }
  const m = F.cutTorso(TORSO.mueller), L = m.length - 1;
  assert.ok(m[L].startsWith('..O') && m[L].endsWith('O..') && m[L - 1].startsWith('.O') && m[L - 1].endsWith('O.'), 'no waist');
  // the waist's outline stands where the legs' does
  const legs = LEGS.stand[0];
  assert.deepEqual([m[L - 1].indexOf('O') - 5, m[L - 1].lastIndexOf('O') - 5], [legs.indexOf('O') - 7, legs.lastIndexOf('O') - 7]);
  assert.deepEqual(F.cutTorso(TORSO.chantal).slice(2), TORSO.chantal.slice(2), 'the dress was cut');
});

// ---------- the dog ----------
check('the dog trots by the ground it covers, not by the clock', () => {
  const d = CH.dog; Object.assign(d, { x: 600.2, y: 133, dir: 1, visible: true, pose: 'idle', path: [{ x: 700, y: 133 }] }); putStride(d, 0);
  let last = null, changes = 0, from = Math.round(d.x);
  for (let i = 0; i < 90; i++) { stepChar(d, 1 / 60); if (!d.path.length) break; const st = dogStep(d); if (last != null && st !== last) changes++; last = st; }
  const gone = Math.round(d.x) - from;
  assert.ok(gone > 40, `the dog went ${gone} pixels`);
  assert.ok(Math.abs(changes - gone / DOG_STEP) <= 1, `${changes} changes of legs over ${gone} pixels`);
  const pawsUp = () => { painted.length = 0; drawChar(d, 0); return JSON.stringify(painted.filter(r => r.h < 4 && r.w === 3)); };
  putStride(d, 1); const a = pawsUp(); putStride(d, 1 + DOG_STEP); const b = pawsUp(); putStride(d, 1 + 2 * DOG_STEP);
  assert.notEqual(a, b); assert.equal(pawsUp(), a);
  d.path = []; d.visible = false;
});

// ---------- the camera that follows ----------
// where a followed walker is on the screen, frame by frame, once the camera has caught up
const follow = (dt, seconds = 7) => {
  const m = CH.mueller; S.mode = 'life'; director.on = true;
  // in front of the desks, where nothing stands in the way (src/sim/ways.js)
  Object.assign(m, { x: 540.3, y: 137, dir: 1, visible: true, sit: false, off: false, inElev: false, path: [{ x: 840, y: 137 }], arrive: null }); putStride(m, 0);
  Object.assign(director, { follow: m, hold: 60, z: 1.6, y: 110, focus: 'it' });
  Object.assign(riding, { off: 0, w: 0 }); setCam(m.x + 18, 110, 1.6, 1.6, true);
  const xs = [], room = [];
  for (let i = 0; i < Math.round(seconds / dt); i++) {
    stepChar(m, dt); director.hold = 60; updateView(dt);
    const v = view();
    if (i * dt > 2.5) { xs.push((Math.round(m.x) - v.x0) * v.s); room.push(600 - v.x0); }
  }
  return { m, xs, room };
};
for (const [what, dt] of [['60', 1 / 60], ['50', 1 / 50], ['144', 1 / 144], ['37', 1 / 37]]) check(`a walker the camera follows crosses the screen without shaking, at ${what} frames a second`, () => {
  const { m, xs } = follow(dt);
  assert.ok(m.path.length, 'still walking, so this is the steady part');
  const d = xs.slice(1).map((x, i) => x - xs[i]), s = view().s;
  const back = d.filter(x => x < -1e-6).length, biggest = Math.max(...d.map(Math.abs));
  assert.equal(back, 0, `${back} of ${d.length} frames went backwards`);
  assert.ok(biggest < 0.2 * s, `a jump of ${(biggest / s).toFixed(2)} pixels of the world`);
});
check('the room goes past in whole pixels, in step with the feet', () => {
  const { room } = follow(1 / 60), d = room.slice(1).map((x, i) => x - room[i]);
  // the camera's own glide is all but still by now: what is left is the walker's pixels
  const steps = d.filter(x => Math.abs(x) > 0.5), between = d.filter(x => Math.abs(x) <= 0.5);
  assert.ok(steps.length > 60, `${steps.length} steps`);
  for (const x of steps) assert.ok(Math.abs(Math.abs(x) - 1) < 0.05, `a step of ${x.toFixed(3)}`);
  for (const x of between) assert.ok(Math.abs(x) < 0.05, `a drift of ${x.toFixed(3)}`);
});
check('the camera gives way by the walker\'s rounding and by nothing else', () => {
  const { m } = follow(1 / 60, 3);
  assert.ok(Math.abs(cam.ride - (Math.round(m.x) - m.x)) < 1e-9 && Math.abs(cam.ride) <= 0.5, String(cam.ride));
});
check('it is taken up and let go over a moment, never at once', () => {
  const { m } = follow(1 / 60, 3), dt = 1 / 60;
  Object.assign(m, { x: 700.45, path: [] }); rideWith(m, dt); const held = cam.ride; assert.ok(Math.abs(held) > 0.4, String(held));
  let last = held, frames = 0;
  while (Math.abs(cam.ride) > 1e-9 && frames < 600) { rideWith(null, dt); assert.ok(Math.abs(cam.ride - last) <= Math.abs(held) * dt / RIDE_EASE + 1e-9, `a jump of ${cam.ride - last}`); last = cam.ride; frames++; }
  assert.ok(Math.abs(frames * dt - RIDE_EASE) < 2 * dt, `let go over ${(frames * dt).toFixed(2)} s`);
  rideWith(m, dt); assert.ok(Math.abs(cam.ride) <= Math.abs(held) * dt / RIDE_EASE + 1e-9, 'taken up at once');
});
check('nobody followed, nothing given: the director off, an event on, or no one to follow', () => {
  for (const off of [() => { director.follow = null; }, () => { director.on = false; }, () => { S.mode = 'event'; }]) {
    follow(1 / 60, 3); off();
    for (let i = 0; i < 60; i++) updateView(1 / 60);
    assert.equal(Math.abs(cam.ride), 0);
  }
  director.on = true; S.mode = 'life'; director.follow = null;
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
