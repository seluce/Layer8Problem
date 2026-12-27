// The words the tables of src/staging/acts*.js are written in.

/** Somebody brought in for one scene alone, on the IT floor or anywhere. */
export const extraOn = floor => (look, x, y, o = {}) => ({ look, floor, x, y, ...o });
export const onIt = extraOn('og2'), onEg = extraOn('eg'), onUg = extraOn('ug'), onOg1 = extraOn('og1');
/** Something that stands, drives or burns there (art/site.js, art/effects.js). */
export const thing = (k, floor, x, y, o = {}) => ({ k, floor, x, y, ...o });

// ---------- what several events share ----------
/** Off, as fast as the legs carry: `x` on their floor, then out of sight. */
export const runTo = (x, y, speed = 62) => [['stand'], ['speed', speed], ['to', x, y], ['hide']];
/** Everybody out on the asphalt before the entrance, and the fire engine. */
export const EVACUATED = {
  shake: 0, blackout: false, line: null,
  things: [thing('fireengine', 'eg', 545, 140, { way: [[0.6, 960], [4.2, 545]] })],
  extras: {
    outMe: onEg('mueller', 596, 164, { dir: -1 }), out1: onEg('clerk1', 560, 160, { dir: 1 }), out2: onEg('clerk2', 576, 168, { dir: 1 }), out3: onEg('hrclerk', 622, 166, { dir: -1 }), out4: onEg('tobias', 640, 160, { dir: -1 }),
    fire1: onEg('firefighter', 640, 146, { dir: -1, hidden: true, prop: 'extinguisher', speed: 46 }), fire2: onEg('firefighter', 628, 144, { dir: -1, hidden: true, speed: 46 })
  },
  play: {
    mueller: [['hide']], outMe: [['pose', 'cross'], ['wait', 5], ['face', 1], ['wait', 2], ['face', -1], ['again']],
    out1: [['pose', 'shiver'], ['wait', 4], ['pose', 'idle'], ['say', 1.6], ['wait', 2], ['again']], out2: [['pose', 'chat'], ['wait', 9], ['pose', 'phoneup', 'phone'], ['wait', 3], ['again']],
    out3: [['pose', 'cross'], ['say', 2], ['wait', 3], ['gest', 'shrug', 1.6], ['wait', 2], ['again']], out4: [['pose', 'shiver'], ['wait', 3], ['face', 1], ['wait', 2], ['face', -1], ['again']],
    fire1: [['wait', 4.6], ['show'], ['to', 548, 128], ['hide']], fire2: [['wait', 5.2], ['show'], ['to', 552, 130], ['hide']]
  },
  shots: [{ floor: 'eg', x: 600, y: 118, z: 1.45, at: 0.2 }]
};
/** The server room's light turns: its width in the basement, and no more. */
export const roomLight = (col, a, o = {}) => thing('glow', 'ug', 527, 18, { w: 230, h: 172, col, a, depth: 900, ...o });
/** An alarm goes there: its lamp on the wall, and the red of it over the room. */
export const alarmAt = x => [thing('alarm', 'ug', x, 62, { depth: 1 }), roomLight('255,60,40', 0.16)];
/** The same on the IT floor, with its lamp at `x`, and as low as the picture is close. */
export const officeAlarm = (x, { y = 62, ...o } = {}) => [thing('alarm', 'og2', x, y, { depth: 1, ...o }), thing('glow', 'og2', 0, 18, { w: 900, h: 172, col: '255,60,40', a: 0.13, depth: 900, ...o })];
/** He runs to the router in the rack on the IT floor (x 852 to 872) and does
 *  `then` to it; the picture goes after him. */
export const toRouter = (...then) => ({
  things: [thing('zap', 'og2', 866, 112, { depth: 124, late: 3.6, lasts: 1.6 })], shots: [{ floor: 'og2', x: 826, y: 112, z: 1.9, at: 1.3 }],
  play: { mueller: [['stand'], ['speed', 60], ['to', 846, 127], ['face', 1], ...then] }
});

// ---------- the telephone (acts-calls.js) ----------
/** Where the voices of the house sit (art/voices.js): the desks of the open-
 *  plan floor, by whose monitor they are (DESK_PROGRAMS, art/screens.js). */
export const DESK = { clerk1: { floor: 'og3', x: 30, y: 132 }, clerk2: { floor: 'og3', x: 112, y: 132 }, open3: { floor: 'og3', x: 194, y: 132 }, east1: { floor: 'og3', x: 556, y: 132 }, east2: { floor: 'og3', x: 638, y: 132 }, ante: { floor: 'og5', x: 150, y: 132 } };
/** Somebody of the house rings from `desk`: the corner of the picture has
 *  them, with the handset, doing what they say, and nobody walking by. */
export const rings = (look, desk, steps = [], o = {}) => {
  const { floor, x, y } = DESK[desk], { extras, play, ...rest } = o;
  return { extras: { caller: { look, floor, x, y, sit: true, pose: 'call', rings: true }, ...extras }, play: { caller: steps, ...play }, line: { floor, x, y, people: 1, empty: true }, ...rest };
};
/** The same from somewhere that is no desk: on their feet, `pose` in hand. */
export const ringsAt = (look, floor, x, y, pose, steps = [], o = {}) => {
  const { extras, play, dir = 1, w, ...rest } = o;
  return { extras: { caller: { look, floor, x, y, dir, pose, ...(pose === 'phone' ? { prop: 'phone' } : {}), rings: true }, ...extras }, play: { caller: steps, ...play }, line: { floor, x, y, w }, ...rest };
};
/** What an answer has the two ends of the line do. */
export const both = (caller, mueller, o = {}) => {
  const { play, ...rest } = o;
  // once his handset is down nobody talks on
  return { ...(mueller?.some(([k, pose]) => k === 'pose' && pose === 'idle') ? { silent: true } : {}), play: { ...(caller ? { caller } : {}), ...(mueller ? { mueller } : {}), ...play }, ...rest };
};
/** The handset goes down, and the day goes on. */
export const DOWN = [['pose', 'idle'], ['wait', 0.9], ['pose', 'type']];
/** ... with a face first, or a gesture. */
export const downWith = (...first) => [['pose', 'idle'], ...first, ['wait', 1.6], ['pose', 'type']];
/** He gets up and goes to them: the picture is there before he is. `x`, `y`
 *  is where he stops, `from` how far he has to come, `steps` what he does. */
export const goes = (floor, x, y, steps = [], o = {}) => {
  const { extras, play, from = -84, z = 2, cx = x, hand, ...rest } = o;
  return {
    line: null, silent: true, extras: { me: { look: 'mueller', floor, x: x + from, y, dir: -Math.sign(from), speed: 46, ...(hand ? { prop: hand } : {}) }, ...extras },
    play: { mueller: [['pose', 'idle'], ['wait', 0.4], ...runTo(560, 134)], me: [['wait', 1.3], ['to', x, y], ['speed', 26], ...steps], ...play },
    // whoever stands further to the front than a corridor's middle keeps their feet
    shots: [{ floor, x: cx, y: Math.max(112, y - 29), z, at: 1.5 }], ...rest
  };
};
