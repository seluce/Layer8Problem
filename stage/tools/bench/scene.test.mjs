// An event's scene, in a fresh process: a Monday, through the stage's own
// calls. The event opens at its place with its cast, holds them there however
// long the player reads, and lets everybody go back when the player goes on.
// node tools/bench/scene.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

let seed = 11 >>> 0;
Math.random = () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

const { env, CH } = await import('../../src/sim/state.js');
const { stepFrame } = await import('../../src/sim/loop.js');
const { PLACES, WASHROOM, CABIN_Y, cabinX, roomAt } = await import('../../src/sim/places.js');
const P = await import('../../src/sim/places.js');
const { HOUSE, CAB, LUNCH, think } = await import('../../src/sim/offstage.js');
const { hooks } = await import('../../src/core/hooks.js');
const { run: runSteps, busy } = await import('../../src/sim/life.js');
const SC = await import('../../src/sim/scene.js');
const WK = await import('../../src/sim/walkons.js');
const GA = await import('../../src/sim/gala.js');
const GU = await import('../../src/sim/guests.js');
const stage = await import('../../src/stage.js');

const FRAME = 1 / 60;
const run = secs => { for (let i = 0; i < Math.round(secs / FRAME); i++) stepFrame(FRAME); };
let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 14).join(' | ')); } };
const near = (a, b, d = 1.5) => Math.abs(a - b) <= d;
const cuts = [], lines = [];
hooks.sceneCut = (p, line) => { cuts.push(p); lines.push(line); };

stage.startDay({ dayIndex: 1, storyFlags: {} });

// ---------- before his day ----------
stage.event('open', 'lunch_rooftop', { pool: 'lunch' });
check('before his day the house brings Müller to the roof', () => assert.ok(HOUSE.mueller.visible && HOUSE.mueller.floor === 'roof'));
stage.event('close', 'lunch_rooftop');
for (let i = 0; i < 240 && HOUSE.mueller.state !== 'out'; i++) run(0.5);
check('and afterwards he leaves again instead of waiting in the canteen', () => assert.deepEqual([HOUSE.mueller.state, HOUSE.mueller.visible], ['out', false]));
stage.advance(150);
run(3);
const me = CH.mueller, kevin = CH.kevin;
const before = { x: me.x, y: me.y, sit: me.sit };

// ---------- a scene on the IT floor ----------
stage.event('open', 'lunch_pizza', { pool: 'lunch' });
check('the camera is sent to the event\'s place', () => assert.equal(cuts.at(-1), PLACES.ktable));
check('Müller and Kevin stand at the kitchen table', () => {
  assert.ok(near(me.x, PLACES.ktable.x) && me.visible && !me.off, `Müller at ${me.x}`);
  assert.ok(Math.abs(kevin.x - PLACES.ktable.x) <= 40 && kevin.visible && !kevin.off, `Kevin at ${kevin.x}`);
});
check('they face each other', () => assert.equal(Math.sign(kevin.x - me.x), me.dir));
run(40);
check('they stay however long the player reads', () => assert.ok(near(me.x, PLACES.ktable.x) && near(kevin.x, SC.SCENE.people.find(e => e.id === 'kevin').spot.x)));
check('the routine cannot take a held person', () => assert.equal(runSteps(kevin, [['go', 'coffee']], 'test'), false));
check('a lift ride they were taken out of cannot set them down', () => {
  kevin.x = 300; kevin.visible = false; kevin.off = true; run(FRAME * 2);
  assert.ok(kevin.visible && !kevin.off && near(kevin.x, SC.SCENE.people.find(e => e.id === 'kevin').spot.x));
});
stage.event('answer', 'lunch_pizza', { pool: 'lunch', index: 0, l: 5 });
stage.advance(5);
check('going on lets the scene go', () => assert.deepEqual([SC.SCENE.id, SC.SCENE.people.length], [null, 0]));
// he may stop at the jammed printer on the way: wait until he sits, at most a minute
for (let i = 0; i < 120 && !me.sit; i++) run(0.5);
check('Müller is back where he was', () => assert.ok(near(me.x, before.x, 3) && near(me.y, before.y, 3) && me.sit === before.sit, `at ${me.x},${me.y} sit ${me.sit}, was ${before.x},${before.y} ${before.sit}`));
check('nobody is still held', () => assert.ok(!me.act?.hold && !kevin.act?.hold));

// ---------- a scene on another floor ----------
stage.advance(60);
run(3);
const wasOn = !me.off && me.visible;
stage.event('open', 'lunch_ceo_table', { pool: 'lunch' });
const hm = HOUSE.mueller, hw = HOUSE.wichtig;
check('in the canteen the house shows Müller and Dr. Wichtig', () => {
  assert.ok(hm.visible && hm.floor === 'eg' && near(hm.x, PLACES.canteenTable2.x, 30), `Müller ${hm.floor} ${hm.x} ${hm.visible}`);
  assert.ok(hw.visible && hw.floor === 'eg' && Math.abs(hw.x - hm.x) <= 40, `Wichtig ${hw.floor} ${hw.x} ${hw.visible}`);
});
check('the IT floor does not show him twice', () => assert.ok(!me.visible && me.off));
check('the camera cuts to the ground floor', () => assert.equal(cuts.at(-1).floor, 'eg'));
run(30);
check('the house leaves the held alone', () => assert.ok(hm.state === 'scene' && hw.state === 'scene' && hm.visible && !CAB.riders.some(r => r.p === hm)));
check('the house plans nothing for a held person, not even her lunch', () => {
  // Frau Elster is pulled into the scene at her lunch hour: left to the house,
  // she would set off for the canteen and call the lift for it
  stage.event('open', 'lunch_ceo_table', { pool: 'lunch', char: null });
  const el = HOUSE.elster, keep = env.time;
  SC.holdInScene({ id: 'elster', x: 300, y: 140, sit: false, dir: -1 }, 'eg');
  el.lunchDone = false; env.time = LUNCH.elster + 1;
  try { think(el, 1); } finally { env.time = keep; }
  assert.deepEqual([el.plan.length, el.lunchDone], [0, false]);
});
stage.event('close', 'lunch_ceo_table');
check('closing without an answer lets go as well', () => assert.equal(SC.SCENE.people.length, 0));
for (let i = 0; i < 90 && !(wasOn && !me.off && me.visible); i++) { stage.advance(1); run(1); }
check('Müller comes back up to the IT floor', () => assert.ok(!wasOn || (!me.off && me.visible), `off ${me.off} visible ${me.visible}, house ${hm.state}`));
check('and the house does not show him downstairs any more', () => assert.ok(!hm.visible || hm.floor !== 'eg' || hm.state !== 'scene'));

// ---------- staging ----------
stage.event('open', 'lunch_no_money', { pool: 'lunch' });
stage.event('answer', 'lunch_no_money', { pool: 'lunch', index: 2, a: 18 });
run(1);
check('a line\'s own face for the chosen option is put on', () => {
  const k = HOUSE.kevin.visible ? HOUSE.kevin : kevin;
  assert.equal(k.emote, 'money');
});
check('and Müller\'s out of the table, whatever the numbers say (staging/faces.js)', () => assert.equal(HOUSE.mueller.emote, 'note'));
stage.event('close', 'lunch_no_money');
stage.event('open', 'lunch_canteen', { pool: 'lunch' });
stage.event('answer', 'lunch_canteen', { pool: 'lunch', index: 1, a: 18 });
run(1);
check('Müller reacts in a scene on another floor too', () => assert.equal(HOUSE.mueller.emote, 'anger'));
stage.event('close', 'lunch_canteen');
stage.event('open', 'meet_audit_1', { pool: 'meetings' });
stage.event('answer', 'meet_audit_1', { pool: 'meetings', result: 'res_fragezeichen', m: 45, a: 10 });
run(1);
check('a meeting\'s face goes by the result it ended in', () => assert.equal(HOUSE.elster.emote, '?'));
stage.event('close', 'meet_audit_1');
stage.event('open', 'x', { pool: 'reputation', char: 'Sabine' });
check('Sabine from HR is the house\'s HR clerk, at her desk', () => assert.deepEqual([SC.SCENE.at, HOUSE.hrclerk.visible, HOUSE.hrclerk.sit], ['hrSeat', true, true]));
stage.event('close', 'x');
stage.event('open', 'lunch_unknown_event', { pool: 'lunch' });
check('an event without a line plays at its pool\'s place', () => assert.equal(SC.SCENE.at, 'canteenTable1'));
stage.event('close', 'lunch_unknown_event');
stage.event('open', 'some_event', { pool: 'reputation', char: 'Frau Elster' });
check('an event of a colleague plays where that colleague works', () => assert.deepEqual([SC.SCENE.at, SC.SCENE.people.map(e => e.id).sort()], ['elsterSeat', ['elster', 'mueller']]));
check('the colleague sits at her own desk', () => assert.ok(HOUSE.elster.sit && near(HOUSE.elster.x, PLACES.elsterSeat.x)));
stage.event('open', 'some_event', { pool: 'reputation', char: 'Dr. Wichtig' });
check('at the board\'s desk he sits facing the visitor, who stands before the desk', () => {
  const w = HOUSE.wichtig, m = HOUSE.mueller;
  assert.ok(w.sit && w.dir === -1 && m.x < PLACES.ceoSeat.x - 40 && m.dir === 1, `Wichtig dir ${w.dir}, Müller at ${m.x} dir ${m.dir}`);
});
stage.event('open', 'lunch_desk', { pool: 'lunch' });
check('a new scene first lets the old one go', () => assert.ok(HOUSE.elster.state !== 'scene' && SC.SCENE.at === 'muellerSeat'));
check('at his own desk Müller sits', () => assert.ok(me.sit && near(me.x, PLACES.muellerSeat.x)));
stage.advance(1);
check('busy people are released: the routine may have them again', () => { run(20); assert.ok(!busy(me) || me.act?.label !== 'scene' || me.act.steps.length > 0); });

// ---------- the gala: the house downstairs until 23:00 ----------
check('no gala before the party', () => assert.ok(!GA.GALA.on));
stage.event('open', 'party_start', { pool: 'party', char: 'Dr. Wichtig' });
check('the party\'s first event takes the house down to it, at 17:00 at the earliest', () => assert.ok(GA.GALA.on && env.time >= GA.GALA_START));
check('with Chantal\'s name sticker on Müller\'s forehead', () => assert.ok(HOUSE.mueller.sticker));
check('the back door propped open, the CFO\'s SUV whole, nobody brought on', () => assert.deepEqual([GA.GALA.marks, SC.SCENE.walkOn], [{ door: 'propped', suv: 'whole' }, []]));
check('everybody stands at their spot downstairs, nobody upstairs', () => {
  for (const [id, [x, y]] of Object.entries(GA.GALA_SPOTS)) {
    const p = HOUSE[id];
    assert.ok(p.visible && p.floor === 'eg', id + ' is not downstairs');
    if (p.state === 'gala') assert.ok(near(p.x, x) && near(p.y, y), id + ' is not at its spot');
    if (CH[id]) assert.ok(!CH[id].visible, id + ' is still upstairs');
  }
});
check('the boss gives his speech in front of the screen', () => assert.deepEqual([SC.SCENE.at, HOUSE.wichtig.state], ['galaStage', 'scene']));
check('the house leaves the party alone', () => { const p = HOUSE.egon, was = [p.state, p.x]; think(p, 1); think(p, 1); assert.deepEqual([p.state, p.x, p.plan.length], [...was, 0]); });
stage.event('close', 'party_start');
run(12);
check('after his scene the boss goes back to the party, not home', () => assert.ok(HOUSE.wichtig.state === 'gala' && HOUSE.wichtig.visible && near(HOUSE.wichtig.x, GA.GALA_SPOTS.wichtig[0])));
stage.event('open', 'party_bar_9', { pool: 'party', char: 'Markus', loc: 'bar' });
check('at the gala the station comes before the desk', () => assert.equal(SC.SCENE.at, 'counter'));
stage.event('open', 'party_lounge_7', { pool: 'party', char: 'Dr. Wichtig', loc: 'lounge' });
check('the lounge seats Müller and the boss in its two chairs, facing each other', () => {
  const [a, b] = SC.SEATS_AT.galaLounge;
  assert.deepEqual([HOUSE.mueller.sit, HOUSE.mueller.x, HOUSE.mueller.dir, HOUSE.wichtig.sit, HOUSE.wichtig.x, HOUSE.wichtig.dir], [true, a[0], a[2], true, b[0], b[2]]);
});
run(3);
check('Gabi gets up from her chair to make room, and watches', () => {
  const g = HOUSE.gabi;
  assert.ok(!g.sit && Math.abs(g.x - SC.SEATS_AT.galaLounge[1][0]) >= SC.ROOM_X && g.dir === (HOUSE.wichtig.x >= g.x ? 1 : -1));
});
check('to a free spot in the foyer: not onto the other chair, not out into the rain', () => {
  const g = HOUSE.gabi;
  assert.ok(roomAt('eg', g.x) === 'reception' && SC.SEATS_AT.galaLounge.every(([x]) => Math.abs(g.x - x) >= SC.CLEAR));
});
stage.event('close', 'party_lounge_7');
run(8);
check('and sits down in it again afterwards', () => assert.ok(HOUSE.gabi.sit && HOUSE.gabi.state === 'gala' && near(HOUSE.gabi.x, GA.GALA_SPOTS.gabi[0])));
check('the hall is lit as the evening begins', () => assert.ok(!GA.GALA.dim));
stage.event('open', 'party_dance_5', { pool: 'party', loc: 'dance' });
check('the slow song dims it', () => assert.ok(GA.GALA.dim));
stage.event('close', 'party_dance_5');
check('and the light comes back with the song\'s end', () => assert.ok(!GA.GALA.dim));
stage.event('open', 'party_dance_5', { pool: 'party', loc: 'dance' });
stage.event('open', 'party_bar_9', { pool: 'party', char: 'Markus', loc: 'bar' });
check('or with the next scene', () => assert.ok(!GA.GALA.dim));
stage.event('close', 'party_bar_9');
stage.event('open', 'party_outside_3', { pool: 'party', loc: 'outside' });
check('outside_3 lets the back door fall shut', () => assert.equal(GA.GALA.marks.door, 'shut'));
stage.event('close', 'party_outside_3');
check('and it stays shut after the scene', () => assert.equal(GA.GALA.marks.door, 'shut'));
stage.event('open', 'party_outside_6', { pool: 'party', loc: 'outside' });
check('outside_6 dents the SUV, and leaves the door as it was', () => assert.deepEqual(GA.GALA.marks, { door: 'shut', suv: 'dented' }));
stage.event('close', 'party_outside_6');
stage.event('open', 'party_outside_7', { pool: 'party', loc: 'outside' });
check('outside_7 brings the neighbour on, and Müller turns to him', () => {
  assert.deepEqual(SC.SCENE.walkOn, ['neighbour']);
  assert.equal(HOUSE.mueller.dir, WK.WALKONS.neighbour.x > HOUSE.mueller.x ? 1 : -1);
});
stage.event('close', 'party_outside_7');
check('and he is gone with the scene', () => assert.deepEqual(SC.SCENE.walkOn, []));
// the washroom: a set behind the WC door, reached only by the cut
stage.event('open', 'party_toilet_1', { pool: 'party', loc: 'toilet' });
check('a toilet scene is cut to the washroom, and Müller is in it', () => {
  assert.deepEqual([SC.SCENE.floor, cuts.at(-1), HOUSE.mueller.floor, HOUSE.mueller.visible, HOUSE.mueller.state], ['washroom', PLACES.washMid, 'washroom', true, 'scene']);
});
check('dressed as its text has it: the middle cabin taken, the red pumps under its door', () => assert.deepEqual(SC.SCENE.dress, { busy: [1], feet: { 1: 'pumps' }, rattle: 1 }));
stage.event('close', 'party_toilet_1');
check('out of a set nobody walks: the cut puts Müller back at his spot at the party', () => {
  const [x, y] = GA.GALA_SPOTS.mueller, m = HOUSE.mueller;
  assert.deepEqual([m.floor, m.state, m.visible, near(m.x, x), near(m.y, y)], ['eg', 'gala', true, true, true]);
});
check('and the dress goes with the scene', () => assert.equal(SC.SCENE.dress, null));
stage.event('open', 'party_toilet_3', { pool: 'party', loc: 'toilet' });
check('toilet_3 shuts Müller in the middle cabin, behind its door, the two gossips at the basins', () => {
  assert.deepEqual([HOUSE.mueller.x, HOUSE.mueller.y, SC.SCENE.walkOn], [cabinX(1), CABIN_Y, ['gossip1', 'gossip2']]);
});
stage.event('open', 'party_toilet_5', { pool: 'party', loc: 'toilet' });
check('toilet_5 sits him in the last cabin, its door ajar', () => assert.deepEqual([HOUSE.mueller.x, HOUSE.mueller.sit, SC.SCENE.dress], [cabinX(2), true, { ajar: 2 }]));
stage.event('open', 'party_toilet_6', { pool: 'party', loc: 'toilet', char: 'Kevin' });
check('toilet_6 brings Kevin in from the bar, to the mirror beside Müller, the cloud with him', () => {
  const k = HOUSE.kevin, [mx, mw] = WASHROOM.mirror;
  assert.ok(k.floor === 'washroom' && k.visible && k.x < HOUSE.mueller.x && k.x > mx && k.x < mx + mw && SC.SCENE.dress.haze, `Kevin ${k.floor} ${k.x}`);
});
check('the set is no room of the house for the crowd to make room in', () => assert.deepEqual(SC.SCENE.aside, []));
stage.event('close', 'party_toilet_6');
check('Kevin goes back to the bar the same way', () => { const [x] = GA.GALA_SPOTS.kevin; assert.ok(HOUSE.kevin.floor === 'eg' && HOUSE.kevin.state === 'gala' && near(HOUSE.kevin.x, x)); });
stage.advance(240);
run(10);
check('the evening goes on past 19:10', () => assert.ok(env.time > 1150));
check('and in all that time nobody has gone back upstairs', () => assert.deepEqual(Object.keys(GA.GALA_SPOTS).filter(id => CH[id]?.visible), []));
check('the light is on until the finale', () => assert.ok(!GA.GALA.dark));
stage.event('open', 'party_finale_standard', { pool: 'party' });
check('every finale opens with the power going', () => assert.ok(GA.GALA.dark));
stage.event('close', 'party_finale_standard');
stage.startDay({ dayIndex: 2, storyFlags: {} });
check('a new day ends the evening', () => assert.ok(!GA.GALA.on && !GA.GALA.dark && !env.lateUntil));
check('and Müller comes in without the sticker', () => assert.ok(!HOUSE.mueller.sticker));
check('the next evening starts with the door propped and the SUV whole', () => assert.deepEqual(GA.GALA.marks, { door: 'propped', suv: 'whole' }));
GA.GALA.marks.door = 'shut'; GA.startGala();
check('an evening the director starts begins with them too', () => assert.equal(GA.GALA.marks.door, 'propped'));
GA.endGala();
check('the director\'s end of the evening takes it off too', () => assert.ok(!GA.GALA.on && !HOUSE.mueller.sticker));

// ---------- a set on an ordinary day ----------
// the sidequests' toilets: out of a set the cut puts everybody back where
// the scene found them, on the IT floor or anywhere in the house
stage.advance(200);
run(3);
const kv = CH.kevin, el = HOUSE.elster;
const kWas = { x: kv.x, y: kv.y, on: kv.visible && !kv.off }, eWas = { floor: el.floor, x: el.x, y: el.y, state: el.state, visible: el.visible };
SC.openScene({ id: 'test_set', at: 'washSink1', cast: ['kevin', 'elster'] });
check('a set scene takes them there from wherever they are', () => assert.deepEqual([HOUSE.kevin.floor, el.floor, kv.visible], ['washroom', 'washroom', false]));
SC.closeScene();
check('Kevin is back where he was on the IT floor', () => assert.ok(kWas.on && kv.visible && !kv.off && near(kv.x, kWas.x) && near(kv.y, kWas.y), `Kevin ${kv.x} ${kv.visible} (was ${kWas.x} ${kWas.on})`));
check('Frau Elster is back where she was in the house', () => assert.deepEqual([el.floor, el.x, el.y, el.state, el.visible], [eWas.floor, eWas.x, eWas.y, eWas.state, eWas.visible]));
run(20);
check('and the house goes on with them, nobody left in the set', () => { const left = Object.values(HOUSE).filter(p => p.floor === 'washroom').map(p => `${p.id} ${p.state} ${p.visible}`); assert.deepEqual(left, [], left.join(', ')); });
// taken on the way to a seat: the plan goes on with the step after the walk,
// so the cut gives the walk back too (seats.test.mjs found Egon sitting down
// in the basement corridor, halfway home)
{
  const eg = HOUSE.egon, seat = PLACES.egonSeat;
  Object.assign(eg, { floor: 'ug', x: 470, y: 126.5, dir: -1, sit: false, pose: 'idle', visible: true, state: 'free', wait: 0, path: [{ x: 300, y: 128 }, { x: seat.x, y: seat.y }], plan: [['sit', 1]] });
  SC.openScene({ id: 'test_set', at: 'washSink1', cast: ['egon'] });
  SC.closeScene();
  check('whoever the set took on their way goes on to where they were going', () => {
    assert.deepEqual([eg.floor, eg.x, eg.sit, eg.path.at(-1)], ['ug', 470, false, { x: seat.x, y: seat.y }]);
    run(20);
    assert.ok(eg.sit && near(eg.x, seat.x, 3) && near(eg.y, seat.y, 3), `at ${eg.x.toFixed(1)},${eg.y.toFixed(1)}, sitting ${eg.sit}`);
  });
}

stage.event('open', 'sq_secret_meeting_2a', { pool: 'sidequests' });
check('a sidequest cuts to the washroom too: Müller in the last cabin, the finance chief brought on', () => {
  assert.deepEqual([SC.SCENE.floor, HOUSE.mueller.floor, HOUSE.mueller.x, HOUSE.mueller.y, SC.SCENE.walkOn], ['washroom', 'washroom', cabinX(2), CABIN_Y, ['cfo']]);
  // a walk-on is drawn only on its own floor: anywhere else the scene brings on nobody
  assert.deepEqual(SC.SCENE.walkOn.filter(w => WK.WALKONS[w]?.floor !== SC.SCENE.floor), []);
});
stage.event('close', 'sq_secret_meeting_2a');
check('and the cut takes Müller back upstairs, the finance chief gone with the scene', () => assert.deepEqual([HOUSE.mueller.floor, SC.SCENE.walkOn], ['og2', []]));

// Gabi texts from the lake: she went home sick, and the house is without her
// for the rest of the day, the gala included; the morning lets her in again
stage.event('open', 'sq_gabi_sick', { pool: 'sidequests', char: 'Gabi' });
check('a chat from somebody who went home sends them out of the house', () => {
  assert.deepEqual([HOUSE.gabi.state, HOUSE.gabi.visible, CH.gabi.visible, CH.gabi.act?.label], ['gone', false, false, 'gone']);
});
stage.event('close', 'sq_gabi_sick');
run(30);
check('and the scene going does not bring her back', () => assert.deepEqual([HOUSE.gabi.state, HOUSE.gabi.visible, CH.gabi.visible], ['gone', false, false]));
GA.startGala();
check('nor does the gala', () => assert.ok(HOUSE.gabi.state === 'gone' && !HOUSE.gabi.visible));
GA.endGala();
stage.startDay({ dayIndex: 3, storyFlags: {} });
check('the next morning she comes in as ever', () => assert.ok(HOUSE.gabi.state !== 'gone' && CH.gabi.act?.label !== 'gone'));
GA.startGala();
check('and that evening she is at the party with the rest', () => assert.deepEqual([HOUSE.gabi.state, HOUSE.gabi.visible], ['gala', true]));
GA.endGala();

// ---------- the coffee pool: guests on the IT floor ----------
// people from outside the IT floor stand in its scenes (sim/walkons.js) and
// the house's own come up to it; render/live.js draws both there
stage.startDay({ dayIndex: 4, storyFlags: {} });
stage.advance(150);
run(3);
const { W, HELD } = await import('../../src/sim/state.js');
const sarah = WK.WALKERS.sarah;
stage.event('open', 'cof_flirt_1', { pool: 'coffee' });
check('Sarah from HR is brought on at the coffee machine, facing Müller', () => {
  assert.ok(sarah.on && sarah.floor === 'og2' && Math.abs(sarah.x - PLACES.coffee.x) <= 40 && !near(sarah.x, CH.mueller.x, 4), `Sarah ${sarah.on} ${sarah.floor} ${sarah.x}`);
  assert.deepEqual([Math.sign(sarah.x - CH.mueller.x), sarah.dir], [CH.mueller.dir, -CH.mueller.dir]);
  // the scene's own walk-on is she alone; who is at the machine on a round of their own has stepped aside (guests.test.mjs)
  assert.deepEqual(WK.walkersOn('og2').filter(w => w.on).map(w => w.walkOn), ['sarah']);
  assert.deepEqual(WK.walkersOn('og2').filter(w => !w.on && SC.SCENE.people.some(e => Math.abs(e.spot.x - w.x) < 10 && Math.abs(e.spot.y - w.y) < 6)).map(w => w.walkOn), []);
});
stage.event('answer', 'cof_flirt_1', { index: 1 });
run(1);
check('and the answer shows on her face', () => assert.equal(sarah.emote, 'heart'));
run(4);
check('for a moment, like anybody\'s', () => assert.equal(sarah.emote, null));
stage.event('close', 'cof_flirt_1');
check('the scene lets her go, and she walks back to HR', () => assert.deepEqual([sarah.on, sarah.round, sarah.state, WK.walkersOn('og2').filter(w => w.on).length], [false, true, 'free', 0]));

stage.event('open', 'cof_chewing_1', { pool: 'coffee' });
const sabine = HOUSE.hrclerk;
check('Sabine from HR comes up to the coffee machine', () => assert.deepEqual([sabine.floor, sabine.visible, sabine.state], ['og2', true, 'scene']));
stage.event('close', 'cof_chewing_1');
// straight away: left to the house's day, an errand takes her down in one to
// three minutes, Lena from marketing in three and a half
for (let i = 0; i < 60 && sabine.floor !== 'og4'; i++) run(0.5);
check('and goes straight back down to HR afterwards', () => assert.equal(sabine.floor, 'og4'));

stage.event('open', 'cof_elevator_2a', { pool: 'coffee' });
check('a lift scene stands Müller and Markus in the open cabin', () => {
  assert.deepEqual([CH.mueller.x, CH.mueller.y, CH.markus.x, CH.markus.y], [...SC.STAND_AT.elevIn[0].slice(0, 2), ...SC.STAND_AT.elevIn[1].slice(0, 2)]);
  assert.equal(Math.sign(CH.markus.x - CH.mueller.x), CH.mueller.dir);
});
stage.event('close', 'cof_elevator_2a');

stage.event('open', 'cof_machine_broke_2c', { pool: 'coffee' });
run(5);
check('the forced break holds the power off however long the player reads', () => assert.ok(HELD.power && W.power > 0));
stage.event('close', 'cof_machine_broke_2c');
run(2);
check('and it comes back after the scene', () => assert.deepEqual([HELD.power, W.power], [false, 0]));

// ---------- the server pool: the basement ----------
// a walk-on stands in a scene on any floor, here the server room; Müller
// away from the IT floor is the house's Müller (a new day's: startDay
// builds the house afresh, so `hm` from day 1 is not him any more)
const hmNow = HOUSE.mueller;
stage.event('open', 'srv_marder_4', { pool: 'server' });
const blaschke = WK.WALKERS.blaschke;
check('Herr Blaschke is brought on in the server room, facing Müller', () => {
  assert.ok(blaschke.on && blaschke.floor === 'ug' && roomAt('ug', blaschke.x) === 'server' && !near(blaschke.x, hmNow.x, 4), `Blaschke ${blaschke.on} ${blaschke.floor} ${blaschke.x}`);
  assert.deepEqual([hmNow.floor, hmNow.state, Math.sign(blaschke.x - hmNow.x), blaschke.dir], ['ug', 'scene', hmNow.dir, -hmNow.dir], JSON.stringify([hmNow.floor, hmNow.state, hmNow.x, hmNow.dir, blaschke.x, blaschke.dir]));
  assert.deepEqual(WK.walkersOn('ug').map(w => w.walkOn), ['blaschke']);
});
stage.event('answer', 'srv_marder_4', { index: 2 });
run(1);
check('and the answer shows on his face', () => assert.equal(blaschke.emote, 'note'));
stage.event('close', 'srv_marder_4');
check('he goes with the scene', () => assert.deepEqual([blaschke.on, WK.walkersOn('ug').length], [false, 0]));
// at the server room's door the one who comes to it stands outside, in the
// corridor, and Müller inside
stage.event('open', 'srv_door_stuck_2a', { pool: 'server' });
check('at the door the security man stands outside it and Müller inside', () => {
  const sec = WK.WALKERS.security;
  assert.deepEqual([sec.floor, hmNow.floor, roomAt('ug', sec.x), roomAt('ug', hmNow.x)], ['ug', 'ug', 'corridor', 'server'], JSON.stringify([sec.floor, sec.x, hmNow.floor, hmNow.x]));
});
stage.event('close', 'srv_door_stuck_2a');

// ---------- a row of racks, and something to do there ----------
// "at the racks" is six racks: a story takes one of them by its id and keeps
// it for all its steps, the next story stands at another. The row serves a
// scene without a script of its own; every scene of the server pool is played
// now, so the row is tried on scenes the bench makes up and takes away again
{
  const { STAGING } = await import('../../src/staging/index.js');
  const BENCH = Array.from({ length: 24 }, (_, i) => `srv_bench${String.fromCharCode(97 + i)}_1`);
  for (const id of BENCH) STAGING.server[id] = { at: 'racks' };
  // the art needs a canvas to load, so the racks are read where they are written
  const RACK_X = JSON.parse(readFileSync(new URL('../../src/art/floors.js', import.meta.url), 'utf8').match(/export const RACK_X = (\[[^\]]+\]);/)[1]);
  const atRacks = Object.entries(STAGING.server).filter(([, l]) => l.at === 'racks').map(([id]) => id);
  check('every station of the row is the middle of a rack', () => assert.deepEqual(P.PLACE_ROWS.racks, RACK_X.map(x => x + 13)));
  check('a chain stays at its rack, whatever its step', () => {
    assert.equal(P.storyOf('srv_marder_4'), 'srv_marder'); assert.equal(P.storyOf('srv_door_stuck_2a'), 'srv_door_stuck'); assert.equal(P.storyOf('srv_cable_spaghetti_2ab'), 'srv_cable_spaghetti'); assert.equal(P.storyOf('srv_found_stuff'), 'srv_found_stuff');
    const by = {}; for (const id of atRacks) (by[P.storyOf(id)] ||= new Set()).add(P.placeOf('racks', id).x);
    assert.deepEqual(Object.entries(by).filter(([, xs]) => xs.size > 1).map(([k]) => k), []);
  });
  check('the stories of the server pool, put in the row, use every rack, none of them for more than a third', () => {
    const stories = [...new Set(Object.keys(STAGING.server).map(P.storyOf))], n = {};
    for (const s of stories) { const x = P.placeOf('racks', s).x; n[x] = (n[x] || 0) + 1; }
    assert.deepEqual(Object.keys(n).map(Number).sort((a, b) => a - b), P.PLACE_ROWS.racks, JSON.stringify(n));
    assert.ok(Math.max(...Object.values(n)) <= stories.length / 3, JSON.stringify(n));
  });
  check('a place that is no row stays where it is, and a row without an id is its middle', () => {
    assert.equal(P.placeOf('coffee', 'srv_marder_4'), PLACES.coffee); assert.equal(P.placeOf('racks'), PLACES.racks); assert.equal(P.placeOf('nowhere', 'x'), undefined);
  });
  // alone at the racks Müller does one of the neutral things; with somebody
  // there he stands and talks
  const solo = atRacks.filter(id => !(STAGING.server[id].cast || []).length && !(STAGING.server[id].walkOn || []).length);
  check('alone at a rack Müller stands at it and has something to do, by the event', () => {
    const seen = new Set(), dirs = new Set();
    for (const id of solo) {
      stage.event('open', id, { pool: 'server' }); const m = HOUSE.mueller;
      assert.equal(m.x, P.placeOf('racks', id).x, id); assert.ok(SC.PLACE_POSES.racks.includes(m.pose), `${id} ${m.pose}`);
      seen.add(m.pose); dirs.add(m.dir); stage.event('close', id);
    }
    assert.deepEqual([...seen].sort(), [...new Set(SC.PLACE_POSES.racks)].sort()); assert.equal(dirs.size, 2);
  });
  check('the same event is the same picture every time', () => {
    const shot = () => { stage.event('open', solo[0], { pool: 'server' }); const m = HOUSE.mueller, r = [m.x, m.pose, m.dir]; stage.event('close', solo[0]); return r; };
    assert.deepEqual(shot(), shot());
  });
  check('the cut goes to the rack the scene stands at, not to the middle of the row', () => {
    const keep = hooks.sceneCut; let got = null; hooks.sceneCut = p => { got = p; };
    try { stage.event('open', solo[0], { pool: 'server' }); } finally { hooks.sceneCut = keep; }
    stage.event('close', solo[0]);
    assert.deepEqual([got.floor, got.x], ['ug', P.placeOf('racks', solo[0]).x]); assert.notEqual(got.x, PLACES.racks.x);
  });
  check('with somebody there he stands and listens', () => {
    stage.event('open', 'srv_marder_4', { pool: 'server' }); assert.equal(HOUSE.mueller.pose, 'idle'); stage.event('close', 'srv_marder_4');
  });
  check('alone he kicks the rack; with Herr Blaschke beside him it is the fist', () => {
    stage.event('open', solo[0], { pool: 'server' }); stage.event('answer', solo[0], { a: 25 }); const alone = HOUSE.mueller.gest; stage.event('close', solo[0]); run(3);
    stage.event('open', 'srv_marder_4', { pool: 'server' }); stage.event('answer', 'srv_marder_4', { a: 25 }); const beside = HOUSE.mueller.gest; stage.event('close', 'srv_marder_4'); run(3);
    assert.deepEqual([alone, beside], ['kick', 'yell']);
  });
  check('at the console he types, mostly', () => {
    const ids = Object.entries(STAGING.server).filter(([, l]) => l.at === 'rackFront' && !(l.cast || []).length && !(l.walkOn || []).length).map(([id]) => id), poses = {};
    for (const id of ids) { stage.event('open', id, { pool: 'server' }); poses[HOUSE.mueller.pose] = (poses[HOUSE.mueller.pose] || 0) + 1; stage.event('close', id); }
    assert.ok(poses.type > ids.length / 2 && Object.keys(poses).every(k => SC.PLACE_POSES.rackFront.includes(k)), JSON.stringify(poses));
  });
  for (const id of BENCH) delete STAGING.server[id];
}

// ---------- the telephone ----------
// A call is taken at Müller's place, the handset at his ear. Who of the
// stage is on the other end is held where they are, on their own floor,
// and the camera is told where that is.
{
  const { AWAY } = await import('../../src/sim/offstage.js');
  stage.startDay({ dayIndex: 4, storyFlags: {} });
  stage.advance(150); run(4);
  const m = CH.mueller, k = CH.kevin, seat = PLACES.muellerSeat;
  const open = (id, info = {}) => stage.event('open', id, { pool: 'calls', ...info });
  const close = id => { stage.event('close', id); run(1); };
  const was = { pose: m.pose, kx: k.x, ky: k.y };

  open('call_meyer_1');
  check('a call is taken at his desk, sitting, the handset at his ear', () => assert.deepEqual([near(m.x, seat.x), m.sit, m.pose, SC.SCENE.medium], [true, true, 'call', 'call'], JSON.stringify([m.x, m.sit, m.pose, SC.SCENE.medium])));
  check('a voice from outside the house is nobody the camera could show', () => assert.deepEqual([SC.SCENE.line, lines.at(-1), cuts.at(-1)], [null, null, seat]));
  run(30);
  check('he holds it however long the player reads', () => assert.equal(m.pose, 'call'));
  close('call_meyer_1');
  check('and puts it down with the scene', () => assert.deepEqual([m.pose === 'call', SC.SCENE.medium], [false, null]));

  open('call_kevin', { char: 'Kevin' });
  check('Kevin calls from his own desk: he is not brought over', () => assert.deepEqual([near(k.x, PLACES.kevinSeat.x), k.sit, k.pose, k.talk > 0, near(m.x, seat.x)], [true, true, 'call', true, true], JSON.stringify([k.x, k.sit, k.pose, k.talk, m.x])));
  check('the camera is told where the other end is', () => assert.deepEqual(lines.at(-1), { floor: 'og2', x: PLACES.kevinSeat.x, y: PLACES.kevinSeat.y, span: 0, people: 1 }));
  run(40);
  check('he talks and stays for as long as the scene stands', () => assert.ok(k.talk > 0 && k.pose === 'call' && near(k.x, PLACES.kevinSeat.x), JSON.stringify([k.talk, k.pose, k.x])));
  check('and the routine cannot take him off the line', () => assert.equal(runSteps(k, [['go', 'coffee']], 'test'), false));
  close('call_kevin');
  check('the scene going ends the call', () => assert.deepEqual([k.talk, k.pose === 'call', !!k.act?.hold], [0, false, false]));

  const egon = HOUSE.egon, eWas = { floor: egon.floor, x: egon.x, state: egon.state };
  open('call_climate_emergency', { char: 'Egon' });
  check('Egon calls from the cooling unit in the basement, his own telephone at his ear', () => assert.deepEqual([egon.floor, egon.x, egon.sit, egon.pose, egon.state, egon.talk > 0], ['ug', PLACES.cooling.x, false, 'phone', 'scene', true]));
  check('and Müller stays upstairs', () => assert.ok(m.visible && near(m.x, seat.x) && lines.at(-1).floor === 'ug'));
  run(40);
  check('he stands there however long the player reads', () => assert.deepEqual([egon.floor, egon.x, egon.state], ['ug', PLACES.cooling.x, 'scene']));
  close('call_climate_emergency');
  check('and is his own again afterwards', () => assert.deepEqual([egon.state === 'scene', egon.talk, egon.pose === 'phone'], [false, 0, false]));

  open('call_pw_lost', { char: 'Dr. Wichtig' });
  check('the boss calls from his desk on his own telephone', () => assert.deepEqual([HOUSE.wichtig.floor, HOUSE.wichtig.x, HOUSE.wichtig.sit, HOUSE.wichtig.pose], ['og5', PLACES.ceoSeat.x, true, 'phone']));
  close('call_pw_lost');

  open('call_chantal_breakdown_2c', { char: 'Chantal' });
  check('Sabine calls from HR with the desk\'s handset, Chantal beside her and turned to her', () => {
    const sab = HOUSE.hrclerk, ch = HOUSE.chantal;
    assert.deepEqual([sab.floor, sab.x, sab.sit, sab.pose, sab.talk > 0], ['og4', PLACES.hrSeat.x, true, 'call', true]);
    assert.deepEqual([ch.floor, ch.x, ch.sit, ch.dir, !!ch.talk, ch.state], ['og4', PLACES.hrSeat.x + SC.BESIDE[0], false, 1, false, 'scene']);
    assert.deepEqual(lines.at(-1), { floor: 'og4', x: PLACES.hrSeat.x + SC.BESIDE[0] / 2, y: PLACES.hrSeat.y, span: -SC.BESIDE[0], people: 2 });
  });
  close('call_chantal_breakdown_2c');

  open('call_kevin_button_3', { char: 'Kevin' });
  check('the fire protection firm calls, and Kevin is seen filming in the server room without being on the line', () => assert.deepEqual([HOUSE.kevin.floor, HOUSE.kevin.x, HOUSE.kevin.pose, !!HOUSE.kevin.talk, k.visible, lines.at(-1).floor], ['ug', PLACES.rackFront.x, 'selfie', false, false, 'ug']));
  close('call_kevin_button_3'); run(30);
  check('and comes back up to the IT floor', () => assert.ok(k.visible && !k.off));

  open('call_wlan_gast', { char: 'Gabi' });
  const vendor = WK.WALKERS.vendor;
  check('a visitor at the reception is brought on downstairs for the call', () => assert.deepEqual([vendor.on, vendor.floor, vendor.x, HOUSE.gabi.pose, WK.walkersOn('og2').length], [true, 'eg', PLACES.receptionDesk.x, 'call', 0]));
  close('call_wlan_gast');
  check('and goes with it', () => assert.deepEqual([vendor.on, HOUSE.gabi.pose === 'call'], [false, false]));

  open('call_wlp_geruch');
  const sonntag = WK.WALKERS.sonntag;
  check('Frau Sonntag calls from the files in accounts, a walk-on with her own telephone', () => assert.deepEqual([sonntag.on, sonntag.floor, sonntag.x, sonntag.pose], [true, 'og1', PLACES.files.x, 'phone']));
  close('call_wlp_geruch');

  // shown elsewhere and seated there: Frau Elster waits in Müller's own chair
  // while he stands in his doorway (the reputation pool)
  stage.event('open', 'rep_elster_story_2c', { pool: 'reputation' }); run(60);
  check('Frau Elster waits in Müller\'s chair, sitting and turned to the door, and he stands in the doorway', () => {
    const el = CH.elster;
    assert.deepEqual([el.visible, el.off, el.x, el.sit, el.pose, el.dir, HOUSE.elster.visible, near(m.x, PLACES.itDoorIn.x, 12), m.sit], [true, false, seat.x, true, 'idle', -1, false, true, false], JSON.stringify([el.visible, el.off, el.x, el.sit, el.pose, el.dir, HOUSE.elster.visible, HOUSE.elster.floor, m.x, PLACES.itDoorIn.x, m.sit]));
  });
  close('rep_elster_story_2c'); run(60);
  check('and gets up and goes with the scene: nobody sits in his chair', () => assert.ok(!(CH.elster.visible && !CH.elster.off && near(CH.elster.x, seat.x) && CH.elster.sit), JSON.stringify([CH.elster.visible, CH.elster.off, CH.elster.x, CH.elster.sit])));
  check('and puts the telephone down with it: she is back at her files', () => assert.deepEqual([sonntag.on, sonntag.pose !== 'phone', sonntag.prop], [false, true, GU.ROUNDS.sonntag.home[2] ?? null]));

  open('call_chantal_hostage_1', { char: 'Chantal' });
  check('Chantal whispers from the beanbag, and the coach at his board is turned to her', () => assert.deepEqual([HOUSE.chantal.x, HOUSE.chantal.pose, HOUSE.torben.x, HOUSE.torben.dir, !!HOUSE.torben.talk], [PLACES.torbenBeanbag.x, 'phone', PLACES.torbenBoard.x, -1, false]));
  close('call_chantal_hostage_1');

  open('call_canteen_fix');
  check('the cook calls from his place, where he stands', () => assert.deepEqual([HOUSE.koch.floor, HOUSE.koch.x, HOUSE.koch.sit, HOUSE.koch.pose], ['eg', PLACES.cookSpot.x, false, 'call']));
  close('call_canteen_fix');

  open('call_chef_kaffeetrick', { char: 'Chantal' });
  check('a queue in the kitchen is one picture: its middle, and how wide it stands', () => assert.deepEqual(lines.at(-1), { floor: 'og2', x: (PLACES.coffee.x + PLACES.micro.x) / 2, y: PLACES.micro.y, span: PLACES.micro.x - PLACES.coffee.x, people: 2 }));
  close('call_chef_kaffeetrick');

  open('call_fridge_1');
  check('the fridge that orders by itself is shown with nobody at it', () => assert.deepEqual(lines.at(-1), { floor: 'og2', x: PLACES.fridge.x, y: PLACES.fridge.y, span: 0, people: 0 }));
  close('call_fridge_1');

  open('call_grandma_2', { char: 'Egon' });
  run(3);
  check('the fuse the grandmother pulled takes the IT floor\'s power, and Egon stands at the box', () => assert.deepEqual([HELD.power, W.power > 0, egon.x], [true, true, PLACES.fuseBox.x]));
  close('call_grandma_2'); run(2);
  check('and it comes back after the scene', () => assert.deepEqual([HELD.power, W.power], [false, 0]));

  open('call_hotline_queue_2b');
  check('the provider calls back on his own telephone while the boss stands beside the desk', () => assert.deepEqual([m.pose, SC.SCENE.medium, SC.SCENE.people.some(e => e.id === 'wichtig'), lines.at(-1)], ['phone', 'mobile', true, null]));
  close('call_hotline_queue_2b');

  open('call_sekretary_2a', { char: 'Gabi' });
  check('at the reception\'s printer nobody telephones', () => assert.deepEqual([HOUSE.mueller.floor, HOUSE.mueller.pose === 'call', SC.SCENE.medium, HOUSE.gabi.state, lines.at(-1)], ['eg', false, null, 'scene', null]));
  close('call_sekretary_2a'); run(1);

  open('call_kevin_microsoft', { char: 'Kevin' });
  check('at Kevin\'s desk Müller has no handset at his ear before Kevin hands him his (staging/acts-calls.js)', () => assert.deepEqual([m.pose, m.sit, Math.abs(m.x - PLACES.kevinSeat.x) <= 40, k.pose === 'call'], ['idle', false, true, false], JSON.stringify([m.pose, m.sit, m.x, k.pose])));
  close('call_kevin_microsoft');

  for (const [id, medium] of [['call_sec', 'alert'], ['call_elster_excel_2a', 'tickets'], ['call_markus_demo_2a', 'mail'], ['call_phish_2b', 'calendar'], ['call_falle_vorstand', 'missed']]) {
    open(id);
    check(`${id} is read at his desk: ${medium}, no handset`, () => assert.deepEqual([SC.SCENE.medium, m.pose === 'call', near(m.x, seat.x)], [medium, false, true]));
    close(id);
  }

  open('call_ceo', { char: 'Dr. Wichtig' });
  check('the boss calling from the airport is out of the house', () => assert.deepEqual([AWAY.has('wichtig'), HOUSE.wichtig.visible, lines.at(-1)], [true, false, null]));
  close('call_ceo');
  open('call_pw_lost', { char: 'Dr. Wichtig' });
  check('and is not at his desk for a later call that day', () => assert.deepEqual([HOUSE.wichtig.visible, SC.SCENE.line, m.pose], [false, null, 'call']));
  close('call_pw_lost');

  // the other pools at his desk: a chat is read on his own telephone, and
  // who writes is seen writing
  const sq = (id, info = {}) => stage.event('open', id, { pool: 'sidequests', ...info });
  sq('sq_team_gossip_1', { char: 'Chantal' });
  check('a chat is read on his own telephone, and Kevin types at the next desk without a word', () => assert.deepEqual([m.pose, m.sit, SC.SCENE.medium, k.pose, near(k.x, PLACES.kevinSeat.x), !!k.talk, lines.at(-1)?.x], ['chat', true, 'chat', 'chat', true, false, PLACES.kevinSeat.x], JSON.stringify([m.pose, m.sit, SC.SCENE.medium, k.pose, k.x, k.talk])));
  close('sq_team_gossip_1');
  sq('sq_phone_egon_cable', { char: 'Egon' });
  check('Egon writes from the third floor, where he paints', () => assert.deepEqual([egon.floor, egon.x, egon.pose, !!egon.talk], ['og3', PLACES.renovation.x, 'chat', false]));
  close('sq_phone_egon_cable');
  sq('sq_headhunter_1');
  check('the headhunter rings his own telephone, not the desk\'s', () => assert.deepEqual([m.pose, SC.SCENE.medium], ['phone', 'mobile']));
  close('sq_headhunter_1');
  sq('sq_wrong_delivery_2a', { char: 'Frau Elster' });
  check('Frau Elster rings from accounts and is not brought up', () => assert.deepEqual([HOUSE.elster.floor, HOUSE.elster.x, HOUSE.elster.pose, HOUSE.elster.talk > 0, m.pose, SC.SCENE.people.some(e => e.where === 'it' && e.id === 'elster')], ['og1', PLACES.elsterSeat.x, 'call', true, 'call', false]));
  close('sq_wrong_delivery_2a');
  stage.event('open', 'srv_hdd_destroy_2b', { pool: 'server', char: 'Egon' });
  check('Egon rings from the server room about the mess, instead of standing at the desk', () => assert.deepEqual([egon.floor, roomAt('ug', egon.x), egon.pose, near(m.x, seat.x), m.pose], ['ug', 'server', 'phone', true, 'call']));
  close('srv_hdd_destroy_2b');
  sq('sq_manual_read_2b');
  check('Jörg in sandals comes to the desk with his printout', () => assert.deepEqual([WK.WALKERS.joerg.on, WK.walkersOn('og2').map(w => w.walkOn)], [true, ['joerg']]));
  close('sq_manual_read_2b');
  stage.event('open', 'cof_ceo_maschine_2a', { pool: 'coffee' });
  check('the new daily appointment is on his screen', () => assert.deepEqual([SC.SCENE.medium, m.pose === 'call', near(m.x, seat.x)], ['calendar', false, true]));
  close('cof_ceo_maschine_2a');

  // the opening's mood: worn while it is read, on the IT floor, in the house
  // and on somebody brought on, and gone with the answer or with the scene
  stage.event('open', 'srv_crypto_miner_2a', { pool: 'server', char: 'Kevin' });
  check('Kevin comes to the desk with the face his opening gives him', () => assert.deepEqual([k.mood, SC.SCENE.moods.length], ['sad', 1]));
  stage.event('answer', 'srv_crypto_miner_2a', { pool: 'server', index: 0, rep: { Kevin: 10 } });
  check('the answer ends it: from there the answer\'s face speaks', () => assert.deepEqual([k.mood, SC.SCENE.moods.length], [null, 0]));
  close('srv_crypto_miner_2a');
  stage.event('open', 'srv_crying_elster', { pool: 'server', char: 'Frau Elster' });
  check('Frau Elster cries behind the rack as the house\'s figure', () => assert.deepEqual([HOUSE.elster.floor, HOUSE.elster.mood], ['ug', 'sad']));
  close('srv_crying_elster');
  check('and the scene takes it along when it goes unanswered', () => assert.deepEqual([HOUSE.elster.mood, SC.SCENE.moods.length], [null, 0]));
  stage.event('open', 'srv_rack_slip_2a', { pool: 'server' });
  check('the auditor brought on for the scene wears it too', () => assert.equal(WK.WALKERS.auditor.mood, 'sad'));
  close('srv_rack_slip_2a');
  check('and leaves without it', () => assert.equal(WK.WALKERS.auditor.mood, null));

  check('nobody is left on the line', () => assert.deepEqual([SC.SCENE.people.length, Object.values(WK.WALKERS).filter(w => w.on).length, [...Object.values(HOUSE), k, m].filter(p => p.talk >= SC.TALKS - 600).map(p => p.id)], [0, 0, []]));
  check('every medium a line may name gives Müller a pose the figures know, or none', () => {
    const src = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
    assert.deepEqual(Object.values(SC.MEDIA).filter(p => p && !src.includes(`case '${p}':`)), []);
  });
}

// ---------- the record is untouched ----------
check('the recorded days never open a scene', () => {
  const src = readFileSync(new URL('./run-day.mjs', import.meta.url), 'utf8');
  assert.ok(!/openScene|event\(/.test(src));
});

// ---------- what a scene cut short is finished afterwards ----------
// Frau Elster on her way to the fridge at 8:40, taken into a scene on the
// way: afterwards she walks on to the fridge, writes her note there and goes
// down the stairs. A visit cut short used to end where it was cut, and she
// stood there until her next hour (sim/scene.js restOf). The same out of the
// washroom, whose cut puts her straight back (backFromSet)
for (const [id, pool, where] of [['cof_elster_fight_1', 'coffee', 'at the fridge'], ['sq_wc_2b', 'sidequests', 'in the washroom']]) {
  stage.startDay({ dayIndex: 1, storyFlags: {} }); stage.endDay();
  // walking to the fridge itself, not still coming out of the stairwell
  const el = CH.elster, onTheWay = () => el.act?.label === 'fridge' && el.act.cur?.[0] === 'go' && el.visible && !el.off && el.path.length && el.x > PLACES.fridge.x + 60;
  let n = 0;
  while (!onTheWay() && n++ < 60 * 400) stepFrame(FRAME);
  check(`she is on her way to the fridge on her morning round (${where})`, () => assert.ok(onTheWay(), `${el.act?.label} ${Math.round(el.x)}`));
  stage.event('open', id, { pool });
  check(`a scene ${where} takes her`, () => assert.ok(el.act?.hold));
  stage.event('close', id);
  check(`afterwards she walks on, writes at the fridge and goes down the stairs (${where})`, () => {
    let k = 0, wroteAt = null;
    while (!el.off && k++ < 60 * 120) { stepFrame(FRAME); if (el.pose === 'write' && wroteAt === null) wroteAt = el.x; }
    assert.ok(wroteAt !== null && near(wroteAt, PLACES.fridge.x, 4) && el.off, `wrote at ${wroteAt}, now at ${Math.round(el.x)}, ${el.act?.label}`);
  });
}

// ---------- a second scene while he is on his way back from the first ----------
// He comes up through the house, and the next event takes him on the way: on
// the IT floor, downstairs again, in the washroom, and with the lift's doors
// opening. Up to 8.0 he was out in the street after it, or had a coffee in
// the canteen, and the floor went without him (sim/scene.js stillOnTheWay).
for (const [where, id, pool, secs] of [
  ['on the IT floor', 'lunch_pizza', 'lunch', 4], ['on another floor', 'lunch_rooftop', 'lunch', 4], ['in the washroom, from the queue for the lift', 'sq_wc_2b', 'sidequests', 4], ['in the washroom, from his walk to it', 'sq_wc_2b', 'sidequests', 1],
  ['in the washroom, the lift opening upstairs', 'sq_wc_2b', 'sidequests', null], ['on the IT floor, the lift opening', 'lunch_pizza', 'lunch', null]]) {
  stage.startDay({ dayIndex: 1, storyFlags: {} }); stage.endDay();
  stage.startDay({ dayIndex: 1, storyFlags: {} });
  stage.advance(130); run(140);
  const m = CH.mueller, p = () => HOUSE.mueller;
  stage.event('open', 'lunch_ceo_table', { pool: 'lunch' }); run(1); stage.event('close', 'lunch_ceo_table');
  if (secs) run(secs); else for (let i = 0; i < 60 * 120 && m.act?.cur?.[0] !== 'elevOut'; i++) stepFrame(FRAME);
  check(`he is on his way back (${where})`, () => assert.ok(secs ? SC.SCENE.returns.some(r => r.id === 'mueller') : m.act?.cur?.[0] === 'elevOut', `${p().state}, ${m.act?.label}`));
  stage.event('open', id, { pool }); run(1); stage.event('close', id);
  check(`and is at his desk again a minute after the second scene (${where})`, () => {
    let out = false;
    for (let i = 0; i < 60 * 90 && !(m.visible && !m.off && m.sit && near(m.x, PLACES.muellerSeat.x, 3)); i++) { stepFrame(FRAME); if (p().state === 'out') out = true; }
    assert.ok(m.visible && !m.off && m.sit && near(m.x, PLACES.muellerSeat.x, 3), `${p().state} on ${p().floor}, ${m.act?.label}`);
    assert.ok(!out, 'he left the house');
    assert.ok(!SC.SCENE.returns.some(r => r.id === 'mueller'), 'a way back is left over');
  });
}

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
