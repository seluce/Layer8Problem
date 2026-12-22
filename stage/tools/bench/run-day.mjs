// One stage day, stepped like tools/identity/run.html: the log, and a checksum
// of the world every 200 steps. day.mjs and one-process.mjs both run it, so
// they measure the same thing. Import it only after Math.random is seeded.
const { env, W, chars } = await import('../../src/sim/state.js');
const { log } = await import('../../src/sim/life.js');
const { update } = await import('../../src/sim/loop.js');
const { beginDay } = await import('../../src/sim/day.js');
// the house runs too, the walk-ons on their rounds and the other floors'
// rare moments: if any of them ever reached into the simulation, the record
// would show it
const { hooks } = await import('../../src/core/hooks.js');
const { stepHouse, resetHouse } = await import('../../src/sim/offstage.js');
const { stepGuests, resetGuests } = await import('../../src/sim/guests.js');
const { stepMoments, resetMoments, momentState } = await import('../../src/sim/moments.js');
hooks.house = stepHouse; hooks.guests = stepGuests; hooks.newDay = () => { resetHouse(); resetGuests(); resetMoments(); };
// the moments' clock is real seconds, which this runner has none of: it is
// handed the stage's own steps
const step = () => { update(0.05); stepMoments(0.05); };

// the same fields tools/identity/run.html compares, folded into one number
const fnv = str => { let h = 2166136261; for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619); return h >>> 0; };
const snap = () => fnv(JSON.stringify([env.time.toFixed(3), W, chars.map(c => [c.id, +c.x.toFixed(3), +c.y.toFixed(3), c.visible, c.pose, c.sit, c.prop])]));

export function runDay(day, flags) {
  beginDay({ day, flags });
  env.paused = true;
  const snaps = [];
  let steps = 0;
  while (env.time < 1150 && steps < 20000) { step(); if (++steps % 200 === 0) snaps.push(snap()); }
  for (let i = 0; i < 600; i++) step();
  snaps.push(snap());
  return { log: log.map(e => [+e.time.toFixed(3), e.text, e.x, e.weight, e.who]), snaps, moments: momentState.played.size };
}
