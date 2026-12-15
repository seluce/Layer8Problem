// What a face shows (art/figures.js, „the face“): read off the bubble over
// the head, a pose and a skin gone red, a quiet face asked for by name and a
// scene's mood under all of them, drawn in the head's own grid, and closed by
// a blink like any other face.
// node tools/bench/faces.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';

// the art needs a canvas to load: one that records what is painted on it
const noop = () => {};
const painted = [];
const ctx = new Proxy({ fillRect(x, y, w, h) { painted.push({ x, y, w, h, col: ctx.fillStyle }); } }, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };

const SP = await import('../../src/art/sprites.js');
const F = await import('../../src/art/figures.js');
const { CH } = await import('../../src/sim/state.js');
SP.drawInto(ctx);

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, process.env.LONG ? 30 : 1).join('\n        ')); } };

// a figure drawn alone at (100, 100), facing right: its head's grid starts
// at (93, 67); what it hands back reads what was painted last on one cell
// of that grid, in its own drawing (each draw starts the record afresh)
const HL = 93, HT = 67;
const draw = (id, set = {}) => {
  painted.length = 0;
  F.drawChar({ ...CH[id], x: 100, y: 100, dir: 1, pose: 'idle', path: [], walkT: 0, bob: 0, lift: 0, sit: false, talk: 0, blink: 0, red: 0, emote: null, gest: null, gestT: 0, shades: false, sticker: false, visible: true, off: false, ...set }, 0.3);
  const mine = painted.slice();
  return (cx, cy) => { for (let i = mine.length - 1; i >= 0; i--) { const p = mine[i]; if (HL + cx >= p.x && HL + cx < p.x + p.w && HT + cy >= p.y && HT + cy < p.y + p.h) return p.col; } return null; };
};
const PEOPLE = Object.keys(CH).filter(id => id !== 'dog');
// what puts each face on: a pose where one does, else a bubble, else its
// own name for a face that comes without one
const TRIGGER = Object.fromEntries(Object.keys(F.FACES).map(k => {
  const pose = Object.keys(F.POSE_FACE).find(p => F.POSE_FACE[p] === k);
  return [k, pose ? { pose } : F.QUIET_FACES.includes(k) ? { emote: k } : { emote: Object.keys(F.FACE_OF).find(b => F.FACE_OF[b] === k) }];
}));
const HEAD_BOX = []; for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) HEAD_BOX.push([x, y]);

check('the figures were read: people, faces, bubbles', () => assert.ok(PEOPLE.length >= 8 && Object.keys(F.FACES).length >= 7 && Object.keys(F.ICONS).length >= 9));
check('every bubble is decided: a face, or null for none', () => assert.deepEqual(Object.keys(F.FACE_OF).sort(), Object.keys(F.ICONS).sort()));
check('every face named exists, and every face is reached by a bubble, a pose or its own name', () => {
  const named = new Set([...Object.values(F.FACE_OF), ...Object.values(F.POSE_FACE), ...F.QUIET_FACES].filter(Boolean));
  assert.deepEqual([...named].filter(k => !F.FACES[k]), []);
  assert.deepEqual(Object.keys(F.FACES).filter(k => !named.has(k)), []);
});
check('a quiet face is a face with no bubble: none is drawn over it', () => {
  assert.deepEqual(F.QUIET_FACES.filter(k => !F.FACES[k] || k in F.ICONS || k in F.FACE_OF), []);
  const over = kind => { painted.length = 0; F.drawEmote(100, 60, kind, 0.5); return painted.length; };
  assert.ok(over('?') > 0, 'a bubble draws nothing at all');
  assert.deepEqual(F.QUIET_FACES.filter(k => over(k) > 0), []);
});
check('a face stays on the face: every pixel inside the head, none on its outline', () => {
  const bad = [];
  for (const [k, rects] of Object.entries(F.FACES)) for (const [cx, cy, w, h] of rects)
    for (let y = cy; y < cy + h; y++) for (let x = cx; x < cx + w; x++) if (!'SsEM'.includes(SP.HEAD[y]?.[x] || '.')) bad.push(`${k} ${x},${y}`);
  assert.deepEqual(bad, []);
});
check('which face: a pose first, then a red skin, then the bubble; asleep or in shades none', () => {
  const f = set => F.faceOf({ pose: 'idle', red: 0, emote: null, gestT: 0, ...set });
  assert.equal(f({}), null);
  assert.equal(f({ emote: 'note' }), null);
  assert.equal(f({ emote: '?' }), 'doubt');
  assert.equal(f({ red: 0.5 }), 'anger');
  assert.equal(f({ red: 0.5, emote: 'heart' }), 'anger');
  assert.equal(f({ pose: 'cheer', red: 0.5 }), 'laugh');
  assert.equal(f({ gest: 'yell', gestT: 1, emote: 'heart' }), 'anger');
  assert.equal(f({ pose: 'sleep', emote: 'zzz' }), null);
  assert.equal(f({ shades: true, emote: 'anger' }), null);
  // a quiet face by its name, and a scene's mood under all of it
  assert.equal(f({ emote: 'sad' }), 'sad');
  assert.equal(f({ mood: 'sad' }), 'sad');
  assert.equal(f({ mood: 'sad', emote: '?' }), 'doubt');
  assert.equal(f({ mood: 'sad', emote: 'note' }), 'sad');
  assert.equal(f({ mood: 'sad', red: 0.5 }), 'anger');
  assert.equal(f({ mood: 'sad', pose: 'sleep' }), null);
});
check('every face shows on every figure', () => {
  const bad = [];
  for (const id of PEOPLE) {
    const plain = draw(id), cells = HEAD_BOX.map(([x, y]) => plain(x, y));
    for (const [k, set] of Object.entries(TRIGGER)) { const px = draw(id, set); if (HEAD_BOX.every(([x, y], i) => px(x, y) === cells[i])) bad.push(`${id} ${k}`); }
  }
  assert.deepEqual(bad, []);
});
check('what covers an eye gives way to a blink', () => {
  const bad = [];
  for (const [k, rects] of Object.entries(F.FACES)) for (const [cx, cy, w, h, , eye] of rects)
    for (let y = cy; y < cy + h; y++) for (let x = cx; x < cx + w; x++) if (SP.HEAD[y]?.[x] === 'E' && !eye) bad.push(`${k} ${x},${y}`);
  assert.deepEqual(bad, []);
});
check('a blink closes the eyes over every face, on every figure: what lay on them is gone', () => {
  const bad = [];
  for (const id of PEOPLE) {
    const skin = SP.PAL[id].S, plain = draw(id, { blink: 0.1 });
    for (const [k, set] of Object.entries(TRIGGER)) {
      const px = draw(id, { blink: 0.1, ...set, red: 0 });
      if (px(8, 6) !== skin || px(11, 6) !== skin) bad.push(`${id} ${k}: open`);
      for (const [cx, cy, w, h, , eye] of F.FACES[k]) if (eye) for (let y = cy; y < cy + h; y++) for (let x = cx; x < cx + w; x++) if (px(x, y) !== plain(x, y)) bad.push(`${id} ${k} ${x},${y}`);
    }
  }
  assert.deepEqual(bad.slice(0, 6), []);
});
check('Frau Elster\'s glasses stay as they are: no face paints on rows 5 to 7 of hers', () => {
  // the face alone, since a pose moves the arms (the laugh's cheer crosses them)
  const bad = [];
  SP.mirror(100, false);
  for (const [k, set] of Object.entries(TRIGGER)) {
    painted.length = 0;
    F.face({ ...CH.elster, pose: 'idle', red: 0, emote: null, gest: null, gestT: 0, blink: 0, shades: false, ...set }, HL, HT, SP.PAL.elster, SP.PAL.elster.S);
    if (!painted.length) bad.push(`${k}: nothing drawn`);
    for (const p of painted) if (p.y < HT + 8 && p.y + p.h > HT + 5) bad.push(`${k} ${p.x - HL},${p.y - HT}`);
  }
  assert.deepEqual(bad, []);
});
check('Markus keeps his grin without a face and loses it with one', () => {
  assert.equal(draw('markus')(9, 10), '#ffffff');
  assert.deepEqual(Object.entries(TRIGGER).filter(([, set]) => draw('markus', set)(9, 10) === '#ffffff').map(([k]) => k), []);
});
check('a face is drawn without dice', () => {
  const was = Math.random; Math.random = () => { throw new Error('a face rolled the dice'); };
  try { for (const id of PEOPLE) for (const set of Object.values(TRIGGER)) { draw(id, set); draw(id, { ...set, blink: 0.1 }); } } finally { Math.random = was; }
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
