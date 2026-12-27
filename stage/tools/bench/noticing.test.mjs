// What the house does about what the day left (src/sim/noticing.js, the
// lines in src/traces/lines/days.js): Müller coughing or running to the
// toilet, Egon at the burnt rack and by the digger, the boss at his koi,
// Kevin on the treadmills in the cellar,
// Gabi phoning from the meeting room, people looking at the zucchini cake,
// noses near the garlic, and the coffee machine that sends everybody back.
// What GlobalCorp FM announces: the cake in the kitchenette.
// And what the bars and the standing do every day (src/sim/bars.js): mugs
// on Müller's desk, colleagues walking round him, greetings in passing.
// Only the game wires it; a scene and the end of the day have the last word.
// node tools/bench/noticing.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fakeContext } from './canvas.mjs';

let a = 29 >>> 0, draws = 0;
Math.random = () => { draws++; a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const noop = () => {};
const ctx = fakeContext();
const el = () => ({ width: 640, height: 360, clientWidth: 640, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
let frame = null, now = 0;
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
globalThis.ResizeObserver = class { observe() {} disconnect() {} };
globalThis.requestAnimationFrame = f => { frame = f; return 1; };
globalThis.cancelAnimationFrame = noop;

const { env, CH } = await import('../../src/sim/state.js');
const { HOUSE } = await import('../../src/sim/offstage.js');
const { PLACES } = await import('../../src/sim/places.js');
const { SCENE } = await import('../../src/sim/scene.js');
const N = await import('../../src/sim/noticing.js');
const MK = await import('../../src/traces/marks.js');
const { MARK_DAYS } = await import('../../src/traces/lines/index.js');
const { EVERY, seen, withoutCoffee, withoutPaper, onFloor } = await import('../../src/sim/everyday.js');
const { gameStage, mountStage, playStage, jumpStage, leapStage } = await import('../../src/embed.js');
const B = await import('../../src/sim/bars.js');
const ST = await import('../../src/sim/state.js');
const { vals } = ST;
const { SP } = await import('../../src/sim/places.js');
const { STANDING, REP_NAMES } = await import('../../src/sim/reactions.js');
const { go } = await import('../../src/sim/life.js');
const { WAYS } = await import('../../src/sim/ways.js');
const { doingOf } = await import('../../src/sim/lives.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };
const run = (secs, each = noop) => { for (let i = 0; i < secs * 20; i++) { now += 50; frame(now); if (each(i / 20) === true) return true; } return false; };
const until = (secs, f) => run(secs, () => !!f());
const src = name => readFileSync(new URL(`../../src/${name}`, import.meta.url), 'utf8');
const GAME = new URL('../../../src/', import.meta.url);
const events = new Map();
for (const pool of ['lunch', 'coffee', 'bossfights', 'reputation']) for (const e of (await import(new URL(`data/de/data_${pool}.js`, GAME)))[pool]) events.set(e.id, { pool, e });
const open = id => { const { pool, e } = events.get(id); gameStage.event('open', id, { pool, char: e.char, loc: e.loc }); };
/** A fresh morning at ten, nothing of the day's lines standing. */
const morning = () => { gameStage.startDay({ dayIndex: 3 }); jumpStage(150); run(2); };
/** A day's line stands from now, and its deed is due at once. */
const stand = (name, deed) => { MK.MARKS.today[name] = env.time; if (deed) { run(0.1); N.NOTICE.next[deed] = 0; } };
const did = deed => N.NOTICE.log.filter(([, k]) => k === deed).length;
/** Until the deed has begun, the clock going on a quarter of an hour at a
 *  time while whoever it needs is busy elsewhere. */
const happens = (deed, secs = 40) => {
  for (let i = 0; i < 12 && !until(secs, () => did(deed)); i++) { jumpStage(15); N.NOTICE.next[deed] = 0; }
  return did(deed) > 0;
};

mountStage(el());
playStage(true);

console.log('\nOnly the game');
check('the game ticks it on the frames the player sees, never inside a leap, and ends it with the day', () => {
  assert.match(src('embed.js'), /if \(own && !stageLeap\) \{[^}]*tickNoticing\(own\)/);
  assert.match(src('embed.js'), /resetNoticing\(noticeSeed\(seed\)\)/);
  assert.match(src('embed.js'), /endDay: landed\([^\n]*endNoticing\(\)/);
  assert.doesNotMatch(src('embed.js').match(/hooks\.everyday = dt => \{([^}]*)\}/)[1], /Noticing/);
  assert.doesNotMatch(src('main.js'), /noticing/);
  assert.doesNotMatch(src('stage.js'), /noticing/);
});
morning();
check('a morning starts with nothing noticed and no day\'s line standing', () => {
  assert.deepEqual([N.NOTICE.on, N.NOTICE.log.length, Object.keys(MK.MARKS.today).length], [true, 0, 0]);
});
check('with no day\'s line standing it rolls no dice, its own or the game\'s', () => {
  const n = draws; for (let i = 0; i < 40; i++) N.tickNoticing(0.05); assert.equal(draws, n);
  run(30); assert.equal(N.NOTICE.log.length, 0);
});
check('an answer stands its day\'s line up through the stage\'s door', () => {
  open('lunch_boring_cake'); run(0.5);
  gameStage.event('answer', 'lunch_boring_cake', { index: 0 }); run(0.5);
  assert.notEqual(MK.dayOn('zucchini'), null);
  leapStage(5, 'lunch_boring_cake'); run(1.5);
});

console.log('\nWhat they do');
morning();
check('Müller coughs, now and then, through the afternoon', () => {
  stand('fireCough', 'cough');
  let coughs = 0;
  assert.ok(until(240, () => { if (CH.mueller.emote === 'cough' && CH.mueller.emoteAge < 0.06) coughs++; return coughs >= 3; }), `${coughs} coughs, ${did('cough')} begun`);
});
morning();
check('Egon comes by the rack once, looks, and goes home', () => {
  stand('fireLook', 'lookAtRack');
  assert.ok(happens('lookAtRack'), `not by ${env.time}`);
  let looked = false;
  assert.ok(until(120, () => { const p = HOUSE.egon; if (p.floor === 'ug' && p.pose === 'look' && Math.abs(p.x - PLACES.rackFront.x) < 20) looked = true; return looked && !p.plan.length; }), 'Egon still on his way');
  assert.ok(looked);
  N.NOTICE.next.lookAtRack = 0; run(30);
  assert.equal(did('lookAtRack'), 1);
});
morning();
check('the boss goes down to his koi, at most twice', () => {
  stand('koiVisits', 'seeKoi');
  assert.ok(happens('seeKoi'), `not by ${env.time}`);
  let there = false;
  assert.ok(until(240, () => { const p = HOUSE.wichtig; if (p.floor === 'og1' && p.pose === 'look' && Math.abs(p.x - 606) < 12) there = true; return there && !p.plan.length; }), 'the boss is still on his way');
  assert.ok(there);
  // asked three times more, each time until a visit begins or four minutes
  // have gone (happens() counts the first visit and would give a frame: the
  // second came only if nobody stood at the meeting table in that frame)
  for (let i = 0; i < 3; i++) {
    const before = did('seeKoi');
    for (let k = 0; k < 8 && did('seeKoi') === before; k++) { N.NOTICE.next.seeKoi = 0; until(30, () => did('seeKoi') > before); }
    until(240, () => !HOUSE.wichtig.plan.length);
  }
  assert.equal(did('seeKoi'), 2);
});
morning();
check('Gabi phones from the meeting room she was left', () => {
  stand('gabiRoom', 'phoneInRoom');
  assert.ok(happens('phoneInRoom'), `not by ${env.time}`);
  let phoning = false;
  assert.ok(until(240, () => { const p = HOUSE.gabi; if (p.floor === 'og1' && p.pose === 'phone' && Math.abs(p.x - 548) < 12) phoning = true; return phoning && !p.plan.length; }), 'Gabi is still on her way');
  assert.ok(phoning);
});
morning();
check('Egon goes and stands by the digger', () => {
  stand('diggerVisits', 'standByDigger');
  assert.ok(happens('standByDigger'), `not by ${env.time}`);
  let stood = false;
  assert.ok(until(240, () => { const p = HOUSE.egon; if (p.floor === 'eg' && p.pose === 'cross' && Math.abs(p.x - 584) < 12) stood = true; return stood && !p.plan.length; }), 'Egon is still on his way');
  assert.ok(stood);
});
morning();
check('Müller runs for the toilet from his desk', () => {
  stand('runs', 'runs');
  assert.ok(happens('runs'), `not by ${env.time}`);
  assert.ok(until(240, () => EVERY.log.some(([, id, name]) => id === 'mueller' && name === 'runs')));
});
morning();
check('Kevin goes down to the middle treadmill, jogs on its belt, and comes back to his desk', () => {
  // the way the game gets there: the scene stands the treadmills up, whose
  // belts a walk is moved out of, and the answer Kevin's day's line
  open('rep_ceo_story_2c'); run(0.5);
  gameStage.event('answer', 'rep_ceo_story_2c', { index: 1 }); run(0.5);
  leapStage(5, 'rep_ceo_story_2c'); run(1.5);
  assert.ok(WAYS.things('ug').some(([x0, x1, y0, y1]) => N.JOG.x > x0 && N.JOG.x < x1 && N.JOG.y > y0 && N.JOG.y < y1), 'no belt under the spot');
  assert.notEqual(MK.doing('kevin', 'jog'), null);
  run(0.1); N.NOTICE.next.jog = 0;
  assert.ok(happens('jog'), `not by ${env.time}`);
  let ran = false, watched = null;
  assert.ok(until(400, () => {
    const p = HOUSE.kevin, c = CH.kevin;
    if (p.floor === 'ug' && p.visible && p.pose === 'tread' && !p.path.length && Math.abs(p.x - N.JOG.x) < 3 && Math.abs(p.y - N.JOG.y) < 1) ran = true;
    watched ??= doingOf('kevin');
    return ran && c.visible && !c.off && c.sit && !c.act;
  }), `Kevin ${ran ? 'not back at his desk' : 'never on the belt'} by ${env.time}`);
  // a day's line, not a habit of his: nothing the notebook counts as watched
  assert.equal(watched, null);
});
morning();
check('every deed is played here at least once', () => {
  const me = readFileSync(new URL(import.meta.url), 'utf8');
  assert.deepEqual(Object.keys(N.DEEDS).filter(k => !new RegExp(`(happens|did)\\('${k}'`).test(me)), []);
});
morning();
check('somebody of the IT floor goes and looks at the cake, and leaves it', () => {
  stand('zucchini', 'cakeLook');
  assert.ok(happens('cakeLook'), `not by ${env.time}`);
  const who = EVERY.log.filter(([, , name]) => name === 'cakeLook').map(([, id]) => id).pop();
  let looked = false;
  assert.ok(until(120, () => { const c = CH[who]; if (c.pose === 'look' && Math.abs(c.x - PLACES.ktable.x) < 24) looked = true; return looked && c.sit; }), `${who} is still at the table`);
  assert.ok(looked);
});
morning();
check('whoever comes close to Müller after the garlic wrinkles their nose', () => {
  stand('garlic');
  // he may be on his way to the washroom when the morning is jumped to
  assert.ok(until(240, () => seen('mueller') && !seen('mueller').p.path.length), `Müller not to be seen by ${env.time}`);
  const m = seen('mueller'), other = Object.values(CH).find(c => c.id !== 'mueller' && c.visible && !c.off);
  const was = { x: other.x, y: other.y };
  Object.assign(other, { x: m.p.x + 10, y: m.p.y, emote: null, emoteT: 0 });
  let nosed = false;
  for (let i = 0; i < 10 && !nosed; i++) { N.NOTICE.near[other.id] = -1e9; N.tickNoticing(0.05); nosed = other.emote === 'stink'; }
  Object.assign(other, was);
  assert.ok(nosed);
});

console.log('\nThe coffee machine with its plug pulled');
check('whoever goes for a coffee turns round at the machine', () => {
  const steps = [['go', 'coffee'], ['hands', 'pour', 'mug'], ['wait', 4], ['home']];
  MK.MARKS.today.noCoffee = env.time;
  const out = withoutCoffee(steps);
  assert.deepEqual(out[0], ['go', 'coffee']);
  assert.ok(!out.some(st => st[1] === 'pour' || st[2] === 'mug') && out.some(st => st[0] === 'emote' && st[1] === 'anger') && out.at(-1)[0] === 'home');
  delete MK.MARKS.today.noCoffee;
  assert.deepEqual(withoutCoffee(steps), steps);
});
check('every way of the everyday to the coffee goes through it', () => {
  const t = src('sim/everyday.js');
  // and through what is out of order after it (sim/broken.js, broken.test.mjs)
  assert.match(t, /stepsFor\(id, w\.own, w\.floor, outOfOrder\(id, withoutPaper\(withoutCoffee\(steps\)\), w\.floor\)\)/);
  assert.match(t, /stepsFor\(v\.id, true, 'og2', outOfOrder\(v\.id, withoutPaper\(withoutCoffee\(v\.a\[3\]\(\)\)\), 'og2'\)\)/);
});

console.log('\nThe place where the printer was');
const LIFE = await import('../../src/sim/life.js');
check('nobody reads a sheet where nothing prints, and at the one that is paid for they do', () => {
  const steps = [['go', 'printer'], ['hands', 'look', 'paper'], ['wait', 2], ['home']], noSheet = [['go', 'printer'], ['hands', 'look'], ['wait', 2], ['home']];
  const other = [['go', 'window'], ['hands', 'look', 'paper'], ['home']];
  morning(); assert.deepEqual(withoutPaper(steps), steps);
  for (const [f, want] of [['printerGone', noSheet], ['hubBroken', noSheet], ['hubPaid', steps]]) {
    MK.MARKS.today[f] = env.time; assert.deepEqual([withoutPaper(steps), withoutPaper(other)], [want, other], f); delete MK.MARKS.today[f];
  }
});
check('whoever comes to print looks and goes again: no kick, no ticket, and Müller does not go to mend it', () => {
  const jam = f => { morning(); if (f) MK.MARKS.today[f] = env.time; ST.W.printer = 'printing'; Object.assign(CH.markus, { act: null, off: false }); LIFE.printerJam(CH.markus); return [ST.W.printer, CH.markus.act?.label]; };
  assert.deepEqual([jam(null), jam('printerGone'), jam('hubBroken'), jam('hubPaid')], [['jam', 'jam'], ['ok', 'noprint'], ['ok', 'noprint'], ['ok', 'printed']]);
  morning(); MK.MARKS.today.printerGone = env.time; ST.W.printer = 'jam'; CH.mueller.act = null; LIFE.fixPrinter();
  assert.deepEqual([ST.W.printer, CH.mueller.act?.label ?? null], ['ok', null]);
  morning(); ST.W.printer = 'ok';
});

console.log('\nThe last word');
morning();
// the gates themselves, with the deed swapped for a counter: whether Egon
// happens to be in the basement must not decide whether these pass, and
// each shows the counter does count once the gate is open
const counted = (deed, f) => { const d = N.DEEDS[deed], go = d.go; let n = 0; d.go = () => { n++; return false; }; try { f(() => n); } finally { d.go = go; } };
check('nothing begins while a scene stands', () => counted('lookAtRack', n => {
  morning(); stand('fireLook', 'lookAtRack');
  open('cof_note'); run(0.5);
  N.NOTICE.next.lookAtRack = 0; run(8);
  assert.equal(n(), 0);
  leapStage(5, 'cof_note'); run(1.5);
  N.NOTICE.next.lookAtRack = 0; run(2);
  assert.ok(n() > 0, 'nor after it');
}));
check('once its time is over a deed is not begun', () => counted('lookAtRack', n => {
  morning(); stand('fireLook', 'lookAtRack');
  MK.MARKS.today.fireLook = env.time - N.DEEDS.lookAtRack.until - 1;
  run(8);
  assert.equal(n(), 0);
  MK.MARKS.today.fireLook = env.time; N.NOTICE.next.lookAtRack = 0; run(2);
  assert.ok(n() > 0, 'nor in its time');
}));
check('a new day, and the end of the day, end it', () => {
  morning(); stand('fireCough', 'cough');
  gameStage.endDay(); run(1);
  assert.equal(N.NOTICE.on, false);
  morning();
  assert.deepEqual([MK.doing('mueller', 'cough'), N.NOTICE.log.length], [null, 0]);
});
check('with a deed due it rolls none of the game\'s dice for it', () => {
  morning(); stand('fireCough', 'cough');
  const n = draws; N.NOTICE.next.cough = 0; N.tickNoticing(0.05); assert.equal(draws, n);
});

console.log('\nThe bars and the standing');
const told = () => ({ l: vals.l, a: vals.a });
/** Müller in his chair, and a colleague of the IT floor free to be moved. */
const seated = () => { Object.assign(CH.mueller, { x: SP.muellerSeat[0], y: SP.muellerSeat[1], sit: true, visible: true, off: false, inElev: false }); };
check('the bars are wired in the game alone, and life.js asks for the arc', () => {
  assert.match(src('embed.js'), /if \(own && !stageLeap\) \{[^}]*pileCups\(\)/);
  assert.match(src('embed.js'), /resetBars\(\); hooks\.berth = berth;/);
  assert.match(src('embed.js'), /endDay: landed\([^\n]*endBars\(\)/);
  assert.match(src('sim/life.js'), /c\.path = routeTo\([^\n]*\n[^\n]*\n\s*hooks\.berth\?\.\(c\);/);
  for (const f of ['main.js', 'stage.js']) assert.doesNotMatch(src(f), /bars\.js|berth/);
});
check('the mugs pile up one at a time with laziness, stay, and a new morning clears them', () => {
  morning(); const was = told();
  try {
    assert.deepEqual([49, 50, 64, 65, 80, 100].map(B.cupsFor), [0, 1, 1, 2, 3, 3]);
    gameStage.values({ l: 100 }); run(1);
    assert.equal(B.BARS.cups, 1, 'all at once');
    jumpStage(10); run(1); assert.equal(B.BARS.cups, 1, 'sooner than every 20 minutes');
    jumpStage(12); run(1); assert.equal(B.BARS.cups, 2);
    for (let i = 0; i < 3; i++) { jumpStage(25); run(1); }
    assert.equal(B.BARS.cups, 3, 'more than three');
    gameStage.values({ l: 10 }); run(1); assert.equal(B.BARS.cups, 3, 'washed up during the day');
    gameStage.endDay(); run(1); jumpStage(30); gameStage.values({ l: 100 }); run(1);
    assert.equal(B.BARS.cups, 3, 'still piling after the day');
    gameStage.startDay({ dayIndex: 3 }); assert.equal(B.BARS.cups, 0, 'still there the next morning');
    run(1); assert.equal(B.BARS.cups, 0, 'the first one before he has sat a while');
    jumpStage(B.CUPS.every); run(1); assert.equal(B.BARS.cups, 1);
  } finally { gameStage.values(was); }
});
check('the arc runs near enough to feel his mood on the way', () => {
  const d = B.BERTH.y - SP.muellerSeat[1];
  assert.ok(d > 0 && d < N.NOSE.y, `${d} in front of his chair`);
  assert.ok(SP.queue[0] < B.BERTH.left && B.BERTH.left < SP.muellerSeat[0] && SP.muellerSeat[0] < B.BERTH.right, 'the queue outside the arc, his chair within it');
});
check('whoever passes his place while his aggro is high goes round it in front, the others straight', () => {
  morning(); const was = told(), c = CH.chantal;
  const way = (from, to) => { seated(); Object.assign(c, { x: from, y: 130 }); go(c, to); return c.path.map(p => [Math.round(p.x), Math.round(p.y)]); };
  const arc = path => path.filter(([, y]) => y === B.BERTH.y).map(([x]) => x);
  try {
    gameStage.values({ a: 90 }); run(0.1);
    assert.deepEqual(arc(way(560, 'iwin')), [B.BERTH.left, B.BERTH.right], 'left to right');
    assert.deepEqual(way(560, 'iwin').at(-1), SP.iwin, 'and on to where it was going');
    assert.deepEqual(arc(way(858, 'itDoorIn')), [B.BERTH.right, B.BERTH.left], 'right to left');
    assert.deepEqual(arc(way(100, 'iwin')), [B.BERTH.left, B.BERTH.right], 'from the kitchen, through the doors');
    assert.deepEqual(arc(way(560, 'behind')), [], 'coming to him');
    assert.deepEqual(arc(way(560, 'tickets')), [], 'not passing him');
    seated(); CH.mueller.sit = false; Object.assign(c, { x: 560, y: 130 }); go(c, 'iwin');
    assert.deepEqual(arc(c.path.map(p => [Math.round(p.x), Math.round(p.y)])), [], 'with his chair empty');
    gameStage.values({ a: B.BERTH.aggro - 1 }); run(0.1);
    assert.deepEqual(arc(way(560, 'iwin')), [], 'with less aggro');
    gameStage.values({ a: 90 }); run(0.1);
    open('cof_note'); run(0.5);
    assert.deepEqual(arc(way(560, 'iwin')), [], 'in a scene');
    leapStage(5, 'cof_note'); run(1.5);
    gameStage.endDay(); run(1);
    assert.deepEqual(arc(way(560, 'iwin')), [], 'after the day');
  } finally { gameStage.values(was); }
});
check('the stage takes the game\'s names for who stands with him, and nobody else', () => {
  gameStage.values({ rep: { 'Kevin': 40, 'Dr. Wichtig': -10, 'Nobody': 99 } });
  assert.deepEqual([STANDING.kevin, STANDING.wichtig], [40, -10]);
  assert.deepEqual(Object.keys(STANDING).filter(k => !Object.values(REP_NAMES).includes(k)), []);
});
check('in passing they show what they think of him, or of his mood', () => {
  morning(); const was = told(), keep = { ...STANDING };
  // ten o'clock may find him in the washroom or the lift
  assert.ok(until(90, () => seen('mueller') && !CH.mueller.path.length), 'Müller never comes to rest');
  // whoever of the IT floor is at work and has a standing with him
  const o = CH[onFloor('og2').map(q => q.id).find(id => id !== 'mueller' && Object.values(REP_NAMES).includes(id))], m = seen('mueller'), at0 = { x: o.x, y: o.y };
  const shown = () => {
    Object.assign(o, { x: m.p.x + 10, y: m.p.y + 4, emote: null, emoteT: 0 });
    for (let i = 0; i < 20; i++) { N.NOTICE.near[o.id] = -1e9; N.tickNoticing(0.05); if (o.emote) return o.emote; }
    return null;
  };
  try {
    gameStage.values({ a: 20 }); run(0.1);
    const seenAs = [70, 30, 0, -30, -70].map(r => { STANDING[o.id] = r; return shown(); });
    assert.deepEqual(seenAs, ['heart', 'note', null, '...', 'anger']);
    gameStage.values({ a: 90 }); run(0.1);
    STANDING[o.id] = 70; assert.equal(shown(), 'sweat', 'his aggro before their liking');
    MK.MARKS.today.garlic = env.time; assert.equal(shown(), 'stink', 'the garlic before his aggro');
    delete MK.MARKS.today.garlic;
    gameStage.values({ a: 20 }); run(0.1);
    Object.assign(o, { x: m.p.x + 10, y: m.p.y + 4, emote: null, emoteT: 0 }); N.NOTICE.near[o.id] = -1e9;
    for (let i = 0; i < 20 && !o.emote; i++) N.tickNoticing(0.05);
    Object.assign(o, { emote: null, emoteT: 0 }); for (let i = 0; i < 40; i++) N.tickNoticing(0.05);
    assert.equal(o.emote, null, 'again a moment later');
  } finally { Object.assign(o, at0); gameStage.values(was); for (const k of Object.keys(STANDING)) delete STANDING[k]; Object.assign(STANDING, keep); }
});

console.log('\nWhat the station says');
const { W } = await import('../../src/sim/state.js');
const { CAKE_SLICE } = await import('../../src/art/furniture.js');
const RADIO = {};
for (const lang of ['de', 'en']) RADIO[lang] = (await import(new URL(`data/${lang}/data_radio.js`, GAME))).radio;
check('the spot it acts on is the game\'s, by id, in both trees, and its two pieces are the cake\'s', () => {
  for (const [lang, list] of Object.entries(RADIO)) assert.ok(list.some(s => s.id === N.ON_AIR.cake), lang);
  assert.equal(N.ON_AIR.gone, 2 * CAKE_SLICE, "'Es fehlen bereits zwei Stücke'");
  assert.equal(N.ON_AIR.left, 2 * CAKE_SLICE, 'the visits end with the last piece');
});
check('only the game hands the stage the spot, and only the game listens to it', () => {
  assert.match(src('stage.js'), /export function radio\(onAir, spot = null\) \{[^\n]*if \(onAir && spot\) hooks\.onAir\?\.\(spot\)/);
  assert.match(src('embed.js'), /hooks\.onAir = heardOnAir/);
  assert.match(readFileSync(new URL('engine/engine_stage.js', GAME), 'utf8'), /DB\.radio\?\.\[this\.radioIndex\]\?\.id[^\n]*\n[^\n]*gameStage\.radio\(this\.state\.fmStation === 'onair', spot\)/);
});
morning();
check('the cake stands with two pieces gone once the notice is on air, and only then', () => {
  assert.equal(W.cake, 0);
  gameStage.radio(true, 'fm_some_other_spot'); assert.equal(W.cake, 0, 'another spot');
  gameStage.radio(false, null);
  gameStage.radio(true, N.ON_AIR.cake);
  assert.equal(W.cake, env.time - 2 * CAKE_SLICE); assert.equal(N.NOTICE.cakeAt, env.time);
  const was = W.cake; jumpStage(10); gameStage.radio(true, N.ON_AIR.cake);
  assert.equal(W.cake, was, 'heard again, it is the same cake');
  gameStage.radio(false, null); assert.equal(W.cake, was, 'off air it stays');
});
morning();
check('not where a cake stands already, nor where the table is taken', () => {
  const gabi = W.cake = env.time - 5;
  gameStage.radio(true, N.ON_AIR.cake); assert.equal(W.cake, gabi); assert.equal(N.NOTICE.cakeAt, null);
  gameStage.radio(false, null);
  W.cake = 0; MK.MARKS.today.zucchini = env.time;
  gameStage.radio(true, N.ON_AIR.cake); assert.equal(W.cake, 0); assert.equal(N.NOTICE.cakeAt, null);
  gameStage.radio(false, null); delete MK.MARKS.today.zucchini;
});
check('Gabi brings no cake while one stands', () => {
  assert.match(src('sim/life.js'), /\{ id: 'cake', w: 1, ok: \(\) => [^\n]*!W\.cake && hooks\.tableTop\?\.\(\) !== null/);
});
morning();
check('one of the IT floor after another goes and has a piece of it at the table', () => {
  gameStage.radio(true, N.ON_AIR.cake); gameStage.radio(false, null);
  run(0.1); N.NOTICE.next.radioCake = 0;
  assert.ok(happens('radioCake'), `not by ${env.time}`);
  const who = EVERY.log.filter(([, , name]) => name === 'radioCake').map(([, id]) => id).pop();
  let ate = false;
  assert.ok(until(120, () => { const c = CH[who]; if (c.prop === 'slice' && c.pose === 'drink' && Math.abs(c.x - PLACES.ktable.x) < 24) ate = true; return ate && c.sit; }), `${who} is still at the table`);
  assert.ok(ate, `${who} ate nothing`);
});
morning();
check('after the day the station puts nothing in the house', () => {
  gameStage.endDay(); assert.equal(W.cake, 0); assert.equal(N.NOTICE.cakeAt, null);
  gameStage.radio(true, N.ON_AIR.cake); assert.equal(W.cake, 0);
  gameStage.radio(false, null);
});

console.log(failures ? `\n${failures} failed` : '\nall passed');
process.exit(failures ? 1 : 0);
