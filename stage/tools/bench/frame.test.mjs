// The picture in the game's window: whatever the interface covers and however
// the window is shaped, the player sees the house and never the nothing
// beside it.
// node tools/bench/frame.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

const ctx = new Proxy({}, { get: (t, k) => (k in t ? t[k] : k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray((w || 1) * (h || 1) * 4) }) : () => ({ addColorStop() {} })), set: (t, k, v) => (t[k] = v, true) });
const el = () => ({ width: 1600, height: 900, style: {}, getContext: () => ctx, addEventListener() {} });
globalThis.window = { addEventListener() {}, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };

const { BUILDING, cam, frame, out, view } = await import('../../src/render/live.js');
const { FLOORS, PLACES, SETS, worldY } = await import('../../src/sim/places.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n')[0]); } };

const WINDOWS = [[1600, 900], [1280, 720], [1920, 1080], [1025, 700], [1100, 900], [2560, 1080], [3440, 1440], [5120, 1440]];
const COVERS = { nothing: {}, card: { top: 88, bottom: 316 }, 'a tall card': { top: 88, bottom: 380 }, 'the phone': { top: 88, right: 404 }, 'card and phone': { top: 88, right: 404, bottom: 316 } };
// where a scene has the game's phone on the screen: 55 of the 57 chats are at
// his desk, one at the meeting table, one at the window (staging/sidequests.js)
const PHONE_SPOTS = ['muellerSeat', 'meetingTable', 'iwin'];
const SHOTS = [['home', 436, 100, 0.43], ...PHONE_SPOTS.flatMap(p => [1.5, 2.3].map(z => [`phone: ${p}, ${z}`, PLACES[p].x, worldY(PLACES[p].floor, 114), z])), ...FLOORS.flatMap(f => [60, 450, 840].flatMap(x => [1, 1.5, 2.3].map(z => [`${f} at ${x}, ${z}`, x, worldY(f, 114), z])))];
const look = ([w, h], cover, [, x, y, z]) => {
  Object.assign(out, { width: w, height: h }); Object.assign(frame, { on: true, top: 0, right: 0, bottom: 0, left: 0 }, cover); Object.assign(cam, { x, y, z, ride: 0 });
  return view();
};
const every = f => { for (const size of WINDOWS) for (const [name, cover] of Object.entries(COVERS)) for (const shot of SHOTS) f(look(size, cover, shot), `${size.join(' by ')}, ${name}, ${shot[0]}`, size, cover, shot); };

check('no window shows anything beside the house', () => every((v, where) => {
  assert.ok(v.x0 >= BUILDING.x0 - 0.01, `${Math.round((BUILDING.x0 - v.x0) * v.s)} px of nothing on the left: ${where}`);
  assert.ok(v.x0 + v.vw <= BUILDING.x1 + 0.01, `${Math.round((v.x0 + v.vw - BUILDING.x1) * v.s)} px of nothing on the right: ${where}`);
}));
check('nor above it', () => every((v, where) => assert.ok(v.y0 >= BUILDING.y0 - 0.01, `${Math.round((BUILDING.y0 - v.y0) * v.s)} px above: ${where}`)));
check('what lies under the house is there only behind a card', () => every((v, where, [, h], cover) => {
  const under = (v.y0 + v.vh - BUILDING.y1) * v.s;
  assert.ok(under <= (cover.bottom ?? 0) + 0.5, `${Math.round(under)} px, ${cover.bottom ?? 0} covered: ${where}`);
}));
check('whoever the camera is on stands clear of the card and of the phone', () => every((v, where, [w, h], cover, [name, x, y]) => {
  if (name === 'home') return;          // a view of the floor, not of somebody
  if (cover.right && !name.startsWith('phone')) return;
  const X = (x - v.x0) * v.s, Y = (y - v.y0) * v.s;
  assert.ok(X > 0 && X < w - (cover.right ?? 0), `at ${Math.round(X)} of ${w}: ${where}`);
  assert.ok(Y > (cover.top ?? 0) && Y < h - (cover.bottom ?? 0), `at ${Math.round(Y)} of ${h}: ${where}`);
}));
check('a set stays in the middle of what is free', () => {
  const [id, { w: width }] = Object.entries(SETS)[0];
  const v = look([1600, 900], COVERS.card, ['set', width / 2, worldY(id, 104), 320 / width]);
  assert.equal(Math.round((width / 2 - v.x0) * v.s), 800);
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
