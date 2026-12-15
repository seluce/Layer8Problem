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
/** The same on the IT floor, with its lamp at `x`. */
export const officeAlarm = (x, o = {}) => [thing('alarm', 'og2', x, 62, { depth: 1, ...o }), thing('glow', 'og2', 0, 18, { w: 900, h: 172, col: '255,60,40', a: 0.13, depth: 900, ...o })];
/** He runs to the router in the rack on the IT floor (x 852 to 872) and does
 *  `then` to it; the picture goes after him. */
export const toRouter = (...then) => ({
  things: [thing('zap', 'og2', 866, 112, { depth: 124, late: 3.6, lasts: 1.6 })], shots: [{ floor: 'og2', x: 826, y: 112, z: 1.9, at: 1.3 }],
  play: { mueller: [['stand'], ['speed', 60], ['to', 846, 127], ['face', 1], ...then] }
});
