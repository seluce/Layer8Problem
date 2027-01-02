// The drawing path in Node, on a canvas that draws nothing: every frame of a
// day is rendered from all the cameras, so a name lost in a refactor fails
// here and not as a black picture on the page.
const noop = () => {};
const ctx = new Proxy({}, { get: (o, k) => k in o ? o[k] : (k === 'createImageData' || k === 'getImageData' ? (w, h) => ({ data: new Uint8ClampedArray(Math.max(1, w * h * 4)) }) : k === 'createLinearGradient' || k === 'createRadialGradient' ? () => ({ addColorStop: noop }) : k === 'measureText' ? () => ({ width: 0 }) : noop), set: (o, k, v) => { o[k] = v; return true; } });
const el = () => ({ width: 320, height: 180, style: {}, getContext: () => ctx, getBoundingClientRect: () => ({ width: 640, height: 360 }), addEventListener: noop, classList: { add: noop, remove: noop, toggle: noop } });
globalThis.window = { addEventListener: noop, devicePixelRatio: 1 };
globalThis.document = { createElement: el, getElementById: el };
let a = 7; Math.random = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const { env, W: WORLD, CH } = await import('../../src/sim/state.js');
const { update, applyPhase } = await import('../../src/sim/loop.js');
const { setDay } = await import('../../src/week/calendar.js');
const { setUpDay } = await import('../../src/sim/day.js');
const { hooks } = await import('../../src/core/hooks.js');
const { stepHouse, resetHouse, EXTRA_IDS } = await import('../../src/sim/offstage.js');
const { stepReactions, resetReactions, reactToAnswer, reactToOpen, whereIs } = await import('../../src/sim/reactions.js');
const { event } = await import('../../src/stage.js');
const { TRACE_DRAWING } = await import('../../src/render/traces.js');
const { render, setCam, view, itGuests, cabinOpen, pip, inPicture, handsetUp, SCREENS, INSET, mid } = await import('../../src/render/live.js');
const { WALKERS, walkersOn } = await import('../../src/sim/walkons.js');
const { PAL, HAIR, TORSO } = await import('../../src/art/sprites.js');
const { dressVoices } = await import('../../src/art/voices.js');
const { VIEWS, updateView, director, twoShot } = await import('../../src/render/camera.js');
const { stepScene, SCENE } = await import('../../src/sim/scene.js');
const { STAGE_LUNCH } = await import('../../src/staging/lunch.js');
const { STAGE_PARTY } = await import('../../src/staging/party.js');
const { STAGING } = await import('../../src/staging/index.js');
const { PLACES } = await import('../../src/sim/places.js');
const { GALA, stepGala } = await import('../../src/sim/gala.js');
const { houseLampOn } = await import('../../src/render/house.js');
const { worldY, SETS, setBounds } = await import('../../src/sim/places.js');
const { setFigures, setLights, setBack } = await import('../../src/render/sets.js');
const LUNCH_IDS = Object.keys(STAGE_LUNCH);
Object.assign(hooks, TRACE_DRAWING); hooks.house = stepHouse; hooks.react = stepReactions; hooks.scene = stepScene; hooks.gala = stepGala; hooks.newDay = () => { resetHouse(); resetReactions(); };
setDay(1); applyPhase(); setUpDay({ day: 1, flags: {} });
const ANSWERS = [{ a: 25 }, { a: -15 }, { l: 22 }, { l: -12 }, { b: 30 }, { b: -10 }, { loot: true }, { rep: { 'Gabi': 15, 'Egon': -12, 'Dr. Wichtig': 5, 'Nobody': 9 } }, { react: 'heart' }, { react: { kevin: 'anger', koch: 'note', nobody: 'zzz', gabi: 'not-a-kind' } }];
const views = Object.values(VIEWS); let frames = 0;
while (env.time < 1150) {
  for (let i = 0; i < 40; i++) update(0.05);
  // every few frames an answer lands, with every kind of number and standing
  // and every few frames a scene: a colleague's, or a staged one on any floor
  if (frames % 7 === 0) {
    if (frames % 14) event('open', 'smoke', { char: ['Kevin', 'Gabi', 'Dr. Wichtig', 'Nobody'][frames % 4] });
    else event('open', LUNCH_IDS[(frames / 14) % LUNCH_IDS.length], { pool: 'lunch' });
  }
  if (frames % 7 === 3) event('answer', 'smoke', ANSWERS[frames % ANSWERS.length]);
  if (frames % 7 === 5) event('close', 'smoke');
  stepReactions(0.3);
  const v = views[frames % views.length]; setCam(...v, 2.5, true);
  render(frames * 0.1); frames++;
}
// then the gala: its scenes from every station, the slow song's dimmed hall,
// and the power cut at the end
const PARTY_IDS = Object.keys(STAGE_PARTY), shots = [[150, 1.0], [214, 1.9], [480, 1.0], [730, 1.0], [540, 2.2], [860, 2.2]];
// these leave something on the evening, or bring somebody on: open them on the way
const SPECIAL = { 24: 'party_outside_3', 36: 'party_outside_6', 48: 'party_outside_7', 60: 'party_dance_5' };
const must = (ok, what) => { if (!ok) throw new Error(what); };
let galaFrames = 0;
for (let k = 0; k < 66; k++) {
  if (k % 6 === 0) event('open', SPECIAL[k] || PARTY_IDS[(k / 6) % PARTY_IDS.length], { pool: 'party' });
  if (k === 49) must(SCENE.walkOn.includes('neighbour'), 'outside_7 brought nobody on');
  if (k === 61) must(!houseLampOn('eg', 'canteen'), 'the slow song left the hall lamps on');
  if (k % 6 === 4) { event('close', 'smoke'); must(GALA.on && houseLampOn('eg', 'canteen'), 'the hall lamps are off between scenes'); }
  if (k === 65) { GALA.dark = true; must(!houseLampOn('eg', 'canteen'), 'the hall lamps outlast the power'); must(GALA.marks.door === 'shut' && GALA.marks.suv === 'dented', 'the evening forgot its marks'); }
  for (let i = 0; i < 10; i++) update(0.05);
  const [x, z] = shots[k % shots.length]; setCam(x, worldY('eg', 104), z, 2.5, true);
  render(galaFrames * 0.1); galaFrames++;
}
// the coffee pool, every scene of it: the IT floor draws whoever a scene
// brings up from the house or on from outside, and their faces
const COFFEE = Object.entries(STAGING.coffee);
// everybody brought on has a figure of his own, or one he borrows; the boss's
// son has his among the callers, which the game puts on at its start
dressVoices();
must(Object.values(WALKERS).every(w => PAL[w.id] && HAIR[w.id] && TORSO[w.id]), 'a walk-on without a figure: ' + Object.values(WALKERS).filter(w => !(PAL[w.id] && HAIR[w.id] && TORSO[w.id])).map(w => w.walkOn));
must(COFFEE.length === 230, `${COFFEE.length} coffee scenes`);
let coffeeFrames = 0;
for (const [id, l] of COFFEE) {
  // the lift shut first, so the scene has to open it
  if (l.at === 'elevIn') Object.assign(WORLD.elev, { open: 0, want: 0 });
  event('open', id, { pool: 'coffee' });
  if (PLACES[l.at].floor === 'og2') {
    // the house's own of an earlier scene may still be on their way down
    const drawn = itGuests().map(p => p.walkOn || p.id);
    const missing = (l.cast || []).filter(c => EXTRA_IDS.includes(c) && !drawn.includes(c));
    must(!missing.length, `${id}: not drawn on the IT floor: ${missing}`);
    must(JSON.stringify(itGuests().filter(p => p.walkOn).map(p => p.walkOn).sort()) === JSON.stringify([...(l.walkOn || [])].sort()), `${id}: brought on ${drawn}`);
  }
  if (l.at === 'elevIn') must(cabinOpen() === 1, `${id}: the cabin is shut on the scene`);
  event('answer', id, { index: 0 });
  for (let i = 0; i < 4; i++) update(0.05);
  stepReactions(0.6);
  const v = views[coffeeFrames % views.length]; setCam(...v, 2.5, true);
  render(coffeeFrames * 0.1); coffeeFrames++;
  event('close', id);
}
for (let i = 0; i < 40; i++) update(0.05);
must(!itGuests().some(p => p.walkOn || p.state === 'scene'), `after the coffee pool still in a scene on the IT floor: ${itGuests().map(p => p.id)}`);

// the server pool, every scene of it: most in the basement, and whoever a
// scene brings on from outside stands on the scene's floor and is drawn there
const SERVER = Object.entries(STAGING.server);
must(SERVER.length === 241, `${SERVER.length} server scenes`);
let serverFrames = 0;
for (const [id, l] of SERVER) {
  event('open', id, { pool: 'server' });
  const floor = PLACES[l.at].floor;
  const on = walkersOn(floor).map(w => w.walkOn).sort();
  must(JSON.stringify(on) === JSON.stringify([...(l.walkOn || [])].sort()), `${id}: brought on ${on} on ${floor}`);
  must(Object.values(WALKERS).filter(w => w.on).length === (l.walkOn || []).length, `${id}: somebody brought on stands on another floor`);
  event('answer', id, { index: 0 });
  for (let i = 0; i < 4; i++) update(0.05);
  stepReactions(0.6);
  setCam(PLACES[l.at].x, worldY(floor, 104), 2.2, 2.5, true);
  render(serverFrames * 0.1); serverFrames++;
  event('close', id);
}
for (let i = 0; i < 40; i++) update(0.05);
must(!Object.values(WALKERS).some(w => w.on), `after the server pool still brought on: ${Object.values(WALKERS).filter(w => w.on).map(w => w.walkOn)}`);

// the reputation pool, every scene of it, once for every option the line
// gives a face to: whoever the line names stands in the scene on its floor
// (a colleague who is out of the house is left out, as the scene leaves him
// out), whoever it brings on stands there too, and nobody stays brought on
const REP = Object.entries(STAGING.reputation);
must(REP.length === 140, `${REP.length} reputation scenes`);
let repFrames = 0, markFrames = 0;
for (const [id, l] of REP) {
  for (const index of [...new Set([0, ...Object.keys(l.react || {}).map(Number)])]) {
    event('open', id, { pool: 'reputation' });
    const floor = PLACES[l.at].floor, here = SCENE.people.map(p => p.id);
    must(SCENE.at === l.at && SCENE.floor === floor, `${id}: the scene is at ${SCENE.at}`);
    const lost = (l.cast || []).filter(c => !here.includes(c) && whereIs(c));
    must(!lost.length, `${id}: in the house but not in the scene: ${lost}`);
    const on = walkersOn(floor).map(w => w.walkOn).sort();
    must(JSON.stringify(on) === JSON.stringify([...(l.walkOn || [])].sort()), `${id}: brought on ${on} on ${floor}`);
    event('answer', id, { index });
    for (let i = 0; i < 4; i++) update(0.05);
    stepReactions(0.6);
    setCam(PLACES[l.at].x, worldY(floor, 104), 2.2, 2.5, true);
    render(repFrames * 0.1); repFrames++;
    event('close', id);
  }
}
for (let i = 0; i < 40; i++) update(0.05);
must(!Object.values(WALKERS).some(w => w.on), `after the reputation pool still brought on: ${Object.values(WALKERS).filter(w => w.on).map(w => w.walkOn)}`);

// what decisions leave behind (src/traces/marks.js): every line on its own, on
// the floor it stands on, through the house's own drawing
{
  const { MARKS, markNewDay } = await import('../../src/traces/marks.js');
  const { MARK_LINES, MARK_DAYS } = await import('../../src/traces/lines/index.js');
  const { anchorOf } = await import('../../src/traces/marks.js');
  const { stepMarks } = await import('../../src/sim/marked.js');
  // the passes above went through the stage and ended lines whose follow-ups
  // they closed. Every line once: all at once, a room would show only its
  // three (render/marks.js); the people's lines together, for both hands
  const cal = await import('../../src/week/calendar.js'), { setDay, setFlags } = cal, day0 = cal.DAY, flags0 = { ...cal.FLAGS };
  markNewDay([]);
  for (const f of Object.keys(MARK_LINES).filter(f => MARK_LINES[f].who)) MARKS.live[f] = true;
  stepMarks(); for (let i = 0; i < 3; i++) update(0.05);
  // whichever of his lines comes first for each: the house decides that
  // (marksOn), and here only that it reaches him, on the head and in the hand
  const { marksOn } = await import('../../src/traces/marks.js');
  const his = marksOn().filter(m => m.who === 'mueller');
  must(CH.mueller.wear && CH.mueller.carry && CH.mueller.wear === his.find(m => m.wears)?.wears && CH.mueller.carry === his.find(m => m.carries)?.carries, 'Müller is not dressed by his lines');
  setCam(CH.mueller.x, worldY('og2', 100), 2.4, 2.5, true); render(markFrames * 0.1); markFrames++;
  // a later form worn is drawn on the person, a second thing at its own place
  for (const [f, l] of Object.entries(MARK_LINES)) {
    for (const form of [l.thing ? l : null, l.later?.thing ? l.later : null, l.also || null].filter(Boolean)) {
      markNewDay([]); setFlags({});
      if (form !== l.later && !l.from) MARKS.live[f] = true; else { setDay(l.from || 1); setFlags({ [f]: 1 }); }
      stepMarks(); const a = anchorOf(form);
      setCam(a.x, worldY(a.floor, 100), 2.4, 2.5, true); render(markFrames * 0.1); markFrames++;
    }
  }
  // and what an answer leaves for its afternoon (lines/days.js)
  for (const [f, l] of Object.entries(MARK_DAYS)) {
    for (const form of [l.thing ? l : null, l.also || null].filter(Boolean)) {
      markNewDay([]); setFlags({}); MARKS.today[f] = 700;
      stepMarks(); const a = anchorOf(form);
      setCam(a.x, worldY(a.floor, 100), 2.4, 2.5, true); render(markFrames * 0.1); markFrames++;
    }
  }
  setDay(day0); setFlags(flags0);
  markNewDay([]); stepMarks();
}

// the washroom, a set: the director cuts to it (the fade's far side), every
// scene the stage plays there in its dress, the gala's and the sidequests',
// the frame taken from the set and not the house
GALA.dark = false;
const W = SETS.washroom.w, inSet = {
  party_toilet_2: ['mueller', 'salesman'], party_toilet_3: ['mueller', 'gossip1', 'gossip2'], party_toilet_6: ['mueller', 'kevin', 'azubi'],
  sq_secret_meeting_2a: ['mueller', 'cfo'], sq_secret_meeting_2b: ['mueller', 'cfo'], sq_wc_2a: ['mueller', 'markus'], sq_wc_2b: ['mueller', 'elster'], sq_toilet_2c: ['mueller', 'kevin']
};
const WASH = Object.entries(STAGING).flatMap(([pool, t]) => Object.entries(t).filter(([, l]) => PLACES[l.at]?.floor === 'washroom').map(([id]) => [pool, id]));
must(WASH.length === 15, `${WASH.length} scenes in the washroom`);
let setFrames = 0;
for (const [pool, id] of WASH) {
  event('open', id, { pool, loc: pool === 'party' ? 'toilet' : undefined });
  for (let i = 0; i < 3; i++) updateView(0.1);
  const v = view();
  must(v.set === 'washroom' && v.vw === W && v.x0 === 0 && JSON.stringify(v.b) === JSON.stringify(setBounds('washroom')), `${id}: the frame is not the washroom`);
  const who = setFigures('washroom').map(p => p.id).sort();
  must(JSON.stringify(who) === JSON.stringify((inSet[id] || ['mueller']).slice().sort()), `${id}: in the washroom ${who}`);
  for (let i = 0; i < 3; i++) { update(0.05); render(setFrames * 0.1); setFrames++; }
  must(setBack.washroom, `${id}: the frame never drew the washroom`);
  event('close', id);
}
// a gesture and an item in the hand are drawn; the lens on the last rack is
// always there, and the marten's tail only in its three seconds
{
  const { reactToAnswer: answer, GESTURES, ITEM_PROP } = await import('../../src/sim/reactions.js');
  const { poseOf, heldBy } = await import('../../src/art/figures.js');
  const { HOUSE } = await import('../../src/sim/offstage.js');
  const { MARTEN_SHOWS, MARTEN_ODDS } = await import('../../src/render/house.js');
  const { slotOf } = await import('../../src/sim/places.js');
  const seen = new Set(); let rects = 0;
  const paint = t => { seen.clear(); rects = 0; ctx.fillRect = () => { rects++; seen.add(ctx.fillStyle); }; try { render(t); } finally { delete ctx.fillRect; } return rects; };
  event('open', 'srv_marder_1', { pool: 'server' });
  for (let i = 0; i < 4; i++) update(0.05);
  setCam(PLACES.racks.x, worldY('ug', 104), 1.2, 2.5, true);
  const me = HOUSE.mueller; paint(1);
  must(seen.has('#ff3b30') || seen.has('#7a1c16'), 'the lens on the last rack is not drawn');
  for (const g of GESTURES) { answer({}); Object.assign(me, { gest: g, gestT: 1, gestProp: null }); must(poseOf(me) === g, `the gesture ${g} is not the pose`); paint(1); }
  // the same raised hand, empty (an answer may have left him something to
  // carry until the evening): an item must add to it
  Object.assign(me, { gest: 'show', gestT: 9, gestProp: null, carry: null, prop: null }); const empty = paint(1);
  for (const [item, kind] of Object.entries(ITEM_PROP)) {
    answer({ item }); must(heldBy(me) === kind && poseOf(me) === 'show', `${item} is not held up`);
    must(paint(1) > empty, `${item}: nothing drawn in the hand`);
  }
  Object.assign(me, { pose: 'sleep' }); must(poseOf(me) === 'sleep', 'a gesture wakes a sleeper'); Object.assign(me, { pose: 'idle' });
  stepReactions(5); must(!me.gest && poseOf(me) === 'idle', 'the gesture does not end');
  const window = hit => { for (let n = 0; n < 4000; n++) if ((slotOf('marten' + n, MARTEN_ODDS) === 0) === hit) return n; };
  paint(window(true) * MARTEN_SHOWS + 1); must(seen.has('#5a3d28'), 'the marten does not show in its window');
  paint(window(false) * MARTEN_SHOWS + 1); must(!seen.has('#5a3d28'), 'the marten shows outside its window');
  let shows = 0; for (let n = 0; n < 4000; n++) if (slotOf('marten' + n, MARTEN_ODDS) === 0) shows++;
  must(shows > 25 && shows < 100, `the marten shows ${shows} times in 4000 windows`);
  event('close', 'srv_marder_1');
}
// the calls pool, every scene of it, through the director's own cut: the
// other end of the line is in the picture or in its corner, never neither;
// the desk's handset is off its set while Müller has it, and what he reads
// instead is on his screen
const CALLS = Object.entries(STAGING.calls).map(([id, l]) => ['calls', id, l]);
must(CALLS.length === 186, `${CALLS.length} call scenes`);
// and after them every scene of the other pools that has Müller hold or read
// something, or shows somebody away from him
const HELD = Object.entries(STAGING).filter(([pool]) => pool !== 'calls').flatMap(([pool, t]) => Object.entries(t).filter(([, l]) => l.medium || l.caller || l.far || l.inset).map(([id, l]) => [pool, id, l]));
must(HELD.length === 201, `${HELD.length} scenes of the other pools with something in his hand or on his screen`);
let callFrames = 0, insets = 0, twoShots = 0, clockT = 5000;
{
  const { DESKS } = await import('../../src/sim/state.js');
  const { AWAY } = await import('../../src/sim/offstage.js');
  const desk = DESKS.find(d => d.owner === 'mueller');
  const seen = new Set(); let images = 0;
  const paint = t => { seen.clear(); images = 0; ctx.fillRect = () => { seen.add(ctx.fillStyle); }; ctx.drawImage = from => { if (from === mid) images++; }; try { render(t); } finally { delete ctx.fillRect; delete ctx.drawImage; } };
  // one colour of each that nothing else in the house is painted with
  const { handsetLifted } = await import('../../src/art/furniture.js');
  const { STOREYS } = await import('../../src/art/floors.js');
  const { HOUSE, housePeople } = await import('../../src/sim/offstage.js');
  const { SEAT_OF, OWN_PHONE } = await import('../../src/sim/scene.js');
  const { elsewhere } = await import('../../src/staging/index.js');
  // the desks of the other floors: whose handset is off its set
  const liftedDesks = () => Object.entries(STOREYS).flatMap(([f, st]) => st.items.filter(it => it.k === 'desk' && handsetLifted(it.x, housePeople().filter(p => p.visible && p.floor === f))).map(it => `${f}:${it.x}`));
  const deskOf = id => { const q = PLACES[SEAT_OF[id]]; return q && q.floor !== 'og2' && STOREYS[q.floor].items.some(it => it.k === 'desk' && it.x === q.x) ? `${q.floor}:${q.x}` : null; };
  let lifted = 0;
  const SCREEN_INK = { mail: '#dfe6ee', tickets: '#101821', alert: '#ffd45e', calendar: '#c1304b' }, LAMP = '#ff4a3d';
  must(JSON.stringify(Object.keys(SCREEN_INK).sort()) === JSON.stringify(Object.keys(SCREENS).sort()), 'a screen the smoke test does not look at');
  const shown = {};
  director.on = true;
  const { placeOf } = await import('../../src/sim/places.js');
  for (const [pool, id, l] of [...CALLS, ...HELD]) {
    // the boss at the airport must not empty his office for the calls after it
    AWAY.clear();
    event('open', id, { pool });
    // through the cut and into the scene; the corner comes with the picture
    for (let i = 0; i < 12; i++) { update(0.05); updateView(0.05); clockT += 0.05; render(clockT); }
    // a power cut the day happened to bring (a gag at random) must not black out his screen
    WORLD.power = 0;
    paint(clockT += 0.05);
    const v = view(), line = SCENE.line, place = placeOf(l.at || 'muellerSeat', id);
    if (line) {
      const both = twoShot(place, line);
      must(both ? inPicture(v, line) && pip.a === 0 : pip.a === 1 && !inPicture(v, line), `${id}: the other end is ${both ? 'not in the picture' : 'not in the corner'} (corner ${pip.a}, in picture ${inPicture(v, line)})`);
      // one picture holds both chairs and Müller's desk to its end
      if (both) must(v.x0 < Math.min(place.x, line.x) - 16 && v.x0 + v.vw > Math.max(place.x, line.x) + 46, `${id}: the picture cuts one of the two off (${v.x0.toFixed(0)}..${(v.x0 + v.vw).toFixed(0)})`);
      if (both) twoShots++; else insets++;
      // the corner is a second picture of the house laid over the first
      must(images === (both ? 1 : 2), `${id}: ${images} pictures laid into the frame`);
    } else must(pip.a === 0 && images === 1, `${id}: a corner with nobody on the line (${pip.a}, ${images})`);
    // on the other floors the caller's own desk has its handset off, and no other
    const c = elsewhere(l.caller)[0], theirs = c && (!c.at || c.at === SEAT_OF[c.id]) && !OWN_PHONE.has(c.id) && HOUSE[c.id]?.state === 'scene' ? deskOf(c.id) : null;
    must(JSON.stringify(liftedDesks()) === JSON.stringify(theirs ? [theirs] : []), `${id}: handsets off their sets at ${liftedDesks()}, the caller's desk is ${theirs}`);
    if (theirs) lifted++;
    const medium = SCENE.medium, atDesk = !l.at || l.at === 'muellerSeat';
    must(handsetUp(desk) === (medium === 'call' && atDesk), `${id}: the handset is ${handsetUp(desk) ? 'off' : 'on'} its set with ${medium}`);
    if (SCREEN_INK[medium]) { must(seen.has(SCREEN_INK[medium]), `${id}: ${medium} is not on his screen`); shown[medium] = (shown[medium] || 0) + 1; }
    else must(!Object.values(SCREEN_INK).some(c => seen.has(c)), `${id}: something on his screen that nobody sent`);
    if (medium === 'missed') { paint(1.0); const on = seen.has(LAMP); paint(1.4); must(on !== seen.has(LAMP), `${id}: the missed call's lamp does not blink`); shown.missed = 1; }
    else must(!seen.has(LAMP), `${id}: a lamp on the telephone with nothing missed`);
    callFrames++;
    event('close', id);
    for (let i = 0; i < 8; i++) { update(0.05); updateView(0.05); clockT += 0.05; render(clockT); }
    must(pip.a === 0, `${id}: the corner outlasts its scene`);
  }
  must(JSON.stringify(Object.keys(shown).sort()) === JSON.stringify([...Object.keys(SCREENS), 'missed'].sort()), `not every medium came up: ${Object.keys(shown)}`);
  must(insets > 50 && twoShots >= 10, `${insets} corners and ${twoShots} two-shots`);
  must(lifted >= 22, `${lifted} calls from a desk of the house with its handset off`);
  must(INSET.share > 0.2 && INSET.share < 0.4, 'the corner is no corner');
  for (let i = 0; i < 40; i++) update(0.05);
  must(!Object.values(WALKERS).some(w => w.on) && !itGuests().some(p => p.state === 'scene'), 'after the calls somebody is still on the line');
  director.on = false;
}
// the walk-ons' own days (sim/guests.js): a Tuesday with them in the house,
// each of them drawn at every stop, on every floor; the IT floor's lift and
// stairs open for them, and whoever is still at work after hours has light
let guestFrames = 0, glances = 0; const guestFloors = new Set();
{
  const { stepGuests, resetGuests, allGuests, guestsIn, GUEST_DOORS, TODAY } = await import('../../src/sim/guests.js');
  const { CAB, cabOpenAt } = await import('../../src/sim/offstage.js');
  const { beginDay } = await import('../../src/sim/day.js');
  const { lampOn, AFTER_HOURS } = await import('../../src/render/live.js');
  const { roomAt, FLOORS } = await import('../../src/sim/places.js');
  hooks.guests = stepGuests; hooks.newDay = () => { resetHouse(); resetGuests(); resetReactions(); };
  director.on = false;
  beginDay({ day: 1, flags: {} }); env.clock = 'auto';
  must(!GALA.on && Object.keys(TODAY).length >= 18, `${Object.keys(TODAY).length} guests on a Tuesday`);
  const drawn = new Set(), seen = new Set(); let rects = 0, liftOpen = 0, stairsOpen = 0, lateLit = 0, itLit = 0, steps = 0;
  ctx.fillRect = () => { rects++; };
  try {
    while (env.time < 1140 && steps++ < 60000) {
      update(0.05);
      const here = allGuests().filter(g => g.round && g.visible);
      // each of them once at every stop, and once more on the way
      for (const g of here) {
        const key = `${g.walkOn}:${g.floor}:${Math.round(g.x / 12)}:${g.pose}:${g.path.length ? 'walk' : 'stand'}`;
        if (seen.has(key) || (g.path.length && steps % 40)) continue;
        seen.add(key);
        must(walkersOn(g.floor).includes(g), `${g.walkOn} is in the house and not on ${g.floor}'s list`);
        setCam(g.x, worldY(g.floor, 104), [1.0, 1.9, 2.4][guestFrames % 3], 2.5, true);
        const before = rects; render(guestFrames * 0.1);
        must(rects > before + 200, `${g.walkOn} on ${g.floor}: next to nothing drawn`);
        guestFrames++; guestFloors.add(g.floor); drawn.add(g.walkOn);
      }
      if (CAB.guest && cabOpenAt('og2') > 0) { if (!liftOpen++) { setCam(PLACES.elev.x, worldY('og2', 104), 1.9, 2.5, true); must(cabinOpen() > 0, 'the cab stands open for a guest and the doors are drawn shut'); render(1); } }
      if (GUEST_DOORS.stairs > 0 && !stairsOpen++) { setCam(PLACES.elev.x + 60, worldY('og2', 104), 1.9, 2.5, true); render(1); }
      for (const g of here) {
        const room = roomAt(g.floor, g.x);
        // the IT floor's own switch goes at closing time, the house's rooms a quarter of an hour later
        if (g.floor === 'og2' && env.time >= AFTER_HOURS && !WORLD.lights[room]) { must(lampOn(room) || WORLD.power > 0, `${g.walkOn} stands in the dark on the IT floor`); itLit++; }
        if (g.floor !== 'og2' && env.time > 1095) { must(houseLampOn(g.floor, room), `${g.walkOn} stands in the dark on ${g.floor}`); lateLit++; }
      }
    }
  } finally { delete ctx.fillRect; }
  must(JSON.stringify([...drawn].sort()) === JSON.stringify(Object.keys(TODAY).sort()), `drawn ${drawn.size} of ${Object.keys(TODAY).length}: missing ${Object.keys(TODAY).filter(id => !drawn.has(id))}`);
  must(FLOORS.every(f => guestFloors.has(f)), `no guest drawn on ${FLOORS.filter(f => !guestFloors.has(f))}`);
  must(guestFrames > 150, `${guestFrames} frames with a guest`);
  must(liftOpen > 0 && stairsOpen > 0, `the IT floor's doors for a guest: lift ${liftOpen}, stairs ${stairsOpen}`);
  must(lateLit > 0 && itLit > 0, `after hours: ${lateLit} lit in the house, ${itLit} on the IT floor`);
  must(guestsIn('og2', 'kitchen').length === allGuests().filter(g => g.round && g.visible && g.floor === 'og2' && roomAt('og2', g.x) === 'kitchen').length, 'the kitchen counts its guests differently');

  // the idle camera looks into the house now and then, where a guest is at a
  // stop, and comes back to the IT floor; without guests it never leaves it
  const { guestsAtStops } = await import('../../src/sim/guests.js');
  const { camT, fade } = await import('../../src/render/live.js');
  const { GLANCE_EVERY, GLANCE_HOLD } = await import('../../src/render/camera.js');
  // from a seed of its own: which floors one morning looks at is a draw, and
  // it must not hang on what the scenes before it happened to consume
  const watch = withGuests => {
    a = 7;
    hooks.guests = withGuests ? stepGuests : null;
    beginDay({ day: 1, flags: {} }); env.clock = 'auto';
    while (env.time < 560) update(0.05);
    Object.assign(director, { on: true, hold: 0, pan: 0, glanceIn: 0, follow: null, focus: 'it' });
    const seen = { away: 0, total: 0, glances: 0, back: 0, wrong: [], floors: new Set() }; let was = false, t = 0;
    // a morning and the early afternoon: on one morning alone every look
    // may go to the ground floor, where most stops are
    while (env.time < 900) {
      update(0.05); updateView(0.05); t += 0.05;
      const away = director.focus.includes(':');
      if (away && !was) {
        seen.glances++;
        const [floor] = director.focus.split(':'); seen.floors.add(floor);
        // the cut is under way: what the camera is sent to once the picture is dark
        for (let i = 0; i < 4; i++) { update(0.05); updateView(0.05); }
        if (camT.y !== worldY(floor, 110) || floor === 'og2') seen.wrong.push(`${director.focus}: the camera at ${camT.y}`);
        if (!guestsAtStops().some(g => g.floor === floor && Math.abs(g.x - camT.x) < 2) && !allGuests().some(g => g.round && g.floor === floor && Math.abs(g.x - camT.x) < 30)) seen.wrong.push(`${director.focus}: nobody there`);
        render(t);
      }
      if (!away && was) { seen.back++; for (let i = 0; i < 4; i++) { update(0.05); updateView(0.05); } if (camT.y > 120) seen.wrong.push(`back on ${director.focus} with the camera at ${camT.y}`); }
      was = away; seen.total++; if (away) seen.away++;
    }
    director.on = false;
    return seen;
  };
  const withThem = watch(true), without = watch(false);
  must(withThem.glances >= 3 && withThem.back >= 2 && withThem.floors.size >= 2, `looks into the house: ${withThem.glances}, back ${withThem.back}, floors ${[...withThem.floors]}`);
  must(!withThem.wrong.length, withThem.wrong.join('; '));
  const share = withThem.away / withThem.total;
  must(share > 0.03 && share < 0.45, `the camera is away from the IT floor ${(share * 100).toFixed(0)} % of a morning`);
  must(without.glances === 0 && without.away === 0, `without guests the camera left the IT floor ${without.glances} times`);
  // one look, and the next only once GLANCE_EVERY has gone by, however free the camera is
  {
    const g = { floor: 'eg', x: PLACES.receptionDesk.x, wait: 5 };
    const free = () => { director.hold = 0; fade.dir = 0; fade.cb = null; };
    Object.assign(director, { on: true, hold: 0, glanceIn: 0, follow: null, focus: 'it' }); free();
    const first = director.glance(g); free();
    const again = director.glance(g);
    // the pause runs down in the camera's own tick, also while something else holds it
    director.glanceIn = 0.01; director.hold = 1; director.idle(0.02); free();
    const later = director.glance(g); free();
    director.on = false;
    must(first && !again && later, `looks into the house: ${first}, at once again ${again}, after the pause ${later}`);
  }
  must(GLANCE_EVERY >= 30 && GLANCE_HOLD >= 5 && withThem.glances <= Math.ceil(220 / GLANCE_EVERY) + 1, `${withThem.glances} looks in 220 seconds: more than one every ${GLANCE_EVERY}`);
  console.log(`  the camera: ${withThem.glances} looks into the house between 9:20 and 13:00, on ${[...withThem.floors]}, ${(share * 100).toFixed(0)} % of the time`);
  hooks.guests = stepGuests;
  glances = withThem.glances;
}
// the rare moments of the other floors (sim/moments.js, render/moments.js):
// every picture through its whole length stays on its floor and draws
// something; the house draws whichever plays; the camera goes where it says
let momentRects = 0, momentLooks = 0, momentLost = 0, M_COUNT = 0;
{
  const M = await import('../../src/sim/moments.js');
  const { MOMENT_DRAW, momentsOn } = await import('../../src/render/moments.js');
  const { drawFloorLive } = await import('../../src/render/house.js');
  const { X_LEFT, X_RIGHT, ST, FLOORS } = await import('../../src/sim/places.js');
  const { stepFrame } = await import('../../src/sim/loop.js');
  const { camT, fade } = await import('../../src/render/live.js');
  const { beginDay } = await import('../../src/sim/day.js');
  const { stepGuests, resetGuests } = await import('../../src/sim/guests.js');
  const rects = []; ctx.fillRect = (x, y, w, h) => rects.push([x, y, w, h]);
  M_COUNT = M.MOMENTS.length;
  for (const m of M.MOMENTS) {
    let empty = 0, steps = 0;
    for (let a = 0; a <= m.dur; a += 0.05, steps++) {
      rects.length = 0; MOMENT_DRAW[m.id](a);
      if (!rects.length) empty++;
      for (const [x, y, w, h] of rects) must(x >= X_LEFT && x + w <= X_RIGHT && y >= 0 && y + h <= ST && w > 0 && h > 0, `${m.id} at ${a.toFixed(2)} s draws ${[x, y, w, h]} off its floor`);
      momentRects += rects.length;
    }
    must(empty < steps * 0.25, `${m.id} draws nothing in ${empty} of ${steps} steps`);
    // through the house's own path, and only on its floor
    Object.assign(M.momentState, { now: m, start: M.momentState.clock - m.dur / 2 });
    must(momentsOn(m.floor).length === 1 && FLOORS.every(f => f === m.floor || !momentsOn(f).length), `${m.id} is drawn on another floor`);
    rects.length = 0; drawFloorLive(m.floor, 3);
    const withIt = rects.length; Object.assign(M.momentState, { now: null }); rects.length = 0; drawFloorLive(m.floor, 3);
    must(withIt > rects.length, `the house does not draw ${m.id}`);
    setCam(m.look.x, worldY(m.floor, m.look.y), m.look.z, 2.5, true); Object.assign(M.momentState, { now: m }); render(5);
  }
  delete ctx.fillRect;
  Object.assign(M.momentState, { now: null });
  // a look at a moment: where it says, as near and as long; a guest's look as before
  const free = () => { director.hold = 0; fade.dir = 0; fade.cb = null; };
  const settle = () => { for (let i = 0; i < 4; i++) { update(0.05); updateView(0.05); } };
  Object.assign(director, { on: true, hold: 0, glanceIn: 0, follow: null, focus: 'it' }); free();
  must(director.glance({ floor: 'eg', x: 730, lookY: 124, lookZ: 2, lookHold: 11 }), 'the camera would not look at a moment'); settle();
  must(camT.y === worldY('eg', 124) && camT.z === 2 && camT.x === 730 && director.hold > 10, `a moment seen from ${camT.x},${camT.y},${camT.z} for ${director.hold}`);
  // it comes past the pause the guests' looks keep, never past a scene that holds the camera
  director.glanceIn = 30; director.hold = 0; free();
  const rarePast = director.glance({ floor: 'og5', x: 684, lookY: 100, lookZ: 2.4, lookHold: 5, rare: true }), guestPast = (director.glanceIn = 30, director.hold = 0, free(), director.glance({ floor: 'eg', x: PLACES.receptionDesk.x, wait: 5 }));
  director.glanceIn = 0; director.hold = 3; fade.dir = 0;
  const rareHeld = director.glance({ floor: 'og5', x: 684, lookY: 100, lookZ: 2.4, lookHold: 5, rare: true });
  must(rarePast && !guestPast && !rareHeld, `a moment past the pause ${rarePast}, a guest ${guestPast}, a moment past a hold ${rareHeld}`);
  director.glanceIn = 0; free();
  must(director.glance({ floor: 'eg', x: PLACES.receptionDesk.x, wait: 5, y: 150 }), 'the camera would not look at a guest'); settle();
  must(camT.y === worldY('eg', 110) && camT.z === 1.35 && director.hold <= 7.01, `a guest seen from ${camT.y},${camT.z} for ${director.hold}`);
  // a morning with them: the camera goes to some, and finds each where it plays
  hooks.guests = stepGuests; hooks.moments = M.stepMoments; hooks.newDay = () => { resetHouse(); resetGuests(); M.resetMoments(); resetReactions(); };
  beginDay({ day: 2, flags: {} }); env.clock = 'auto';
  Object.assign(director, { on: true, hold: 0, pan: 0, glanceIn: 0, follow: null, focus: 'it' }); free();
  // the looks the camera takes at a moment, as it takes them
  const glanceBefore = hooks.glance; let taken = null;
  const offered = []; hooks.glance = g => { const ok = director.glance(g); if ('lookY' in g) offered.push(`${g.floor}@${env.time.toFixed(0)}:${ok}:h${director.hold.toFixed(1)}:g${director.glanceIn.toFixed(0)}:f${fade.dir}`); if (ok && 'lookY' in g) taken = g; return ok; };
  while (env.time < 900) {
    stepFrame(0.05); updateView(0.05);
    if (!taken) continue;
    const m = M.momentNow()?.[0];
    must(m && m.floor === taken.floor && m.look.x === taken.x, `a look at ${taken.floor} ${taken.x} with ${m?.id ?? 'nothing'} playing`);
    taken = null; settle();
    // something on the IT floor that matters more may take the camera back at once (director.offer)
    if (!director.focus.startsWith(`${m.floor}:`)) { momentLost++; continue; }
    momentLooks++;
    must(camT.x === m.look.x && camT.y === worldY(m.floor, m.look.y) && camT.z === m.look.z, `${m.id} looked at from ${camT.x},${camT.y},${camT.z}`);
    render(7);
  }
  hooks.glance = glanceBefore;
  director.on = false; hooks.moments = null;
  must(momentLooks >= 2, `the camera went to ${momentLooks} moments in a morning (${momentLost} taken back; offered ${offered.join(' ')})`);
}
// what was always there for whoever looks closely: each floor's plate says
// its OSI layer, every note is written in glyphs the font has, room 1.14 has
// its light, the IT floor's plate goes over its picture
let extrasChecked = 0;
{
  const { STOREYS } = await import('../../src/art/floors.js');
  const { NOTE_GLYPHS, noteText } = await import('../../src/art/furniture.js');
  const { FONT, paintInto } = await import('../../src/art/rooms.js');
  const { FLOORS, worldY: wy } = await import('../../src/sim/places.js');
  const { room114, ROOM_114, houseLights, drawWorld } = await import('../../src/render/house.js');
  const { TEXT, lang, setLang } = await import('../../src/core/text.js');
  const { readFileSync } = await import('node:fs');
  // a context that keeps what is filled, and with which colour
  const recorder = () => { const rects = []; const c = new Proxy({ fillStyle: '' }, { get: (o, k) => k in o ? o[k] : k === 'fillRect' ? (x, y, w, h) => rects.push([x, y, w, h, o.fillStyle]) : k === 'createImageData' ? (w, h) => ({ data: new Uint8ClampedArray(w * h * 4), width: w, height: h }) : noop, set: (o, k, v) => { o[k] = v; return true; } }); return { c, rects }; };
  const glyphsOf = s => { const r = []; noteText((x, y) => r.push(`${x},${y}`), s, 0, 0, ''); return r.sort().join(' '); };
  // a word stands in these rectangles, in this colour, somewhere: every pixel of its glyphs
  const writes = (rects, word, col) => {
    const px = new Set(rects.filter(([, , w, h, c]) => w === 1 && h === 1 && c === col).map(([x, y]) => `${x},${y}`));
    const g = []; noteText((x, y) => g.push([x, y]), word, 0, 0, '');
    return [...px].some(k => { const [x, y] = k.split(',').map(Number); return g.every(([a, b]) => px.has(`${x - g[0][0] + a},${y - g[0][1] + b}`)); });
  };
  const NOTES = { ug: ['0000', 'BLAU', '=WARM'], eg: ['4711'], og3: ['Puschel', '123'], og1: ['1.14'] };
  const paintFloor = f => { const { c, rects } = recorder(); paintInto(c); STOREYS[f].paint('day'); paintInto(null); return rects; };
  for (const f of FLOORS) {
    if (f === 'og2') continue;
    const rects = paintFloor(f), layer = FLOORS.length - FLOORS.indexOf(f);
    const plate = rects.find(([x, y, w, h, col]) => y === 64 && w === 9 && h === 7 && col === '#1c1f2b');
    must(plate, `${f} has no plate by the stairwell door`);
    const [px] = plate, text = rects.filter(([x, y, w, h, col]) => w === 1 && h === 1 && col === '#f4f4ef' && x > px && x < px + 9 && y >= 65 && y < 70).map(([x, y]) => `${x - px - 1},${y - 65}`).sort().join(' ');
    must(text === glyphsOf('L' + layer), `${f}'s plate does not say L${layer}`);
    for (const w of NOTES[f] || []) must(writes(rects, w, '#1c1f2b'), `${f}: "${w}" is not written where it is painted`);
    extrasChecked += 1 + (NOTES[f] || []).length;
  }
  // the electrician's note is in the reader's language
  { const was = lang(); setLang('en'); const rects = paintFloor('ug'); setLang(was);
    must(writes(rects, 'BLUE', '#1c1f2b') && !writes(rects, 'BLAU', '#1c1f2b'), 'the note over the dials is not in English'); extrasChecked++; }
  // the IT floor's plate is drawn over its picture, where the others are painted, and says L4
  { const rects = []; ctx.fillRect = (x, y, w, h) => rects.push([x, y, w, h, ctx.fillStyle]); setCam(460, wy('og2', 90), 2.4, 2.5, true); render(3); delete ctx.fillRect;
    must(rects.some(([x, y, w, h, c]) => x === 447 && y === 64 && w === 9 && h === 7 && c === '#1c1f2b'), 'the IT floor has no plate');
    const text = rects.filter(([x, y, w, h, c]) => w === 1 && h === 1 && c === '#f4f4ef' && x > 447 && x < 456 && y >= 65 && y < 70).map(([x, y]) => `${x - 448},${y - 65}`);
    must([...new Set(text)].sort().join(' ') === glyphsOf('L4'), 'the IT floor\'s plate does not say L4'); extrasChecked++; }
  // room 1.14's light is among what the first floor draws live
  { const { drawFloorLive: live } = await import('../../src/render/house.js'), rects = []; ctx.fillRect = (x, y, w, h) => rects.push([x, y, w, h, ctx.fillStyle]);
    live('og1', 3); const og1 = rects.filter(r => r[4] === '#fff0b8').length; rects.length = 0; live('og3', 3); const og3 = rects.filter(r => r[4] === '#fff0b8').length; delete ctx.fillRect;
    must(og1 > 0 && og3 === 0, `the light under room 1.14: ${og1} on its floor, ${og3} elsewhere`); extrasChecked++; }
  // every note's words are in glyphs the font has: the floors' source names them
  const FL = readFileSync(new URL('../../src/art/floors.js', import.meta.url), 'utf8');
  const words = [...FL.matchAll(/(?:stickyNote|roomDoor|coolingDials)\([^;]*?(?:\[([^\]]*)\]|'([^']*)'\))/g)].flatMap(m => [...(m[1] ?? `'${m[2]}'`).matchAll(/'([^']*)'|tx\('([\w.]+)'\)/g)].flatMap(w => w[1] !== undefined ? [w[1]] : Object.values(TEXT).map(t => t[w[2]])));
  must(words.length >= 8 && words.includes('Puschel') && words.includes('1.14') && words.includes('BLUE') && words.includes('BLAU'), `the notes found: ${words.join(' | ')}`);
  for (const w of words) for (const ch of w) must(ch === ' ' || NOTE_GLYPHS[ch] || FONT[ch], `"${w}" has a "${ch}" no glyph draws`);
  // the glyphs a note needs are told apart: no two the same
  const shapes = Object.entries({ ...FONT, ...NOTE_GLYPHS }); must(new Set(shapes.map(([, g]) => g)).size === shapes.length, 'two glyphs look alike');
  extrasChecked += words.length;
  // room 1.14: its light under the door and in the glass, somebody crossing it now and then, a lamp at night
  { const was = ctx.fillRect, rects = []; ctx.fillRect = (x, y, w, h) => rects.push([x, y, w, h]);
    room114(ROOM_114.every * 3 + 10); const lit = rects.length; rects.length = 0;
    room114(ROOM_114.every * 3 + ROOM_114.cross / 2); const crossed = rects.length;
    ctx.fillRect = was; delete ctx.fillRect;
    must(lit >= 5 && crossed > lit, `room 1.14 draws ${lit} rects, ${crossed} while somebody crosses`);
    const v = { x0: 300, y0: wy('og1', 40), vw: 200, vh: 100 };
    must(houseLights(v).some(l => Math.abs(l.x - ROOM_114.x - 13) < 1 && Math.abs(l.y - wy('og1', 110)) < 1), 'room 1.14 has no light at night'); extrasChecked += 2; }
}
// the weather (sim/weather.js): a clear day is the sky that always was; under
// cloud and in rain the sky, the clouds, the glass and the light change, and
// nothing reaches past where it belongs
let weatherChecked = 0;
{
  const Wx = await import('../../src/sim/weather.js');
  const { SKY, CITY, SKY_WEATHER, CITY_WEATHER, skyOf, cityOf, clouds } = await import('../../src/art/rooms.js');
  const { GLASS, drawHouse } = await import('../../src/art/building.js');
  const { RAIN_SHOW, RAIN_COL, rainOnGlass, drawFloorLive: live } = await import('../../src/render/house.js');
  const { shafts, darkNow, drawLive, camT, fade } = await import('../../src/render/live.js');
  const { SCENE_FRAME } = await import('../../src/render/camera.js');
  const { worldY: wy, X_LEFT: XL, FLOORS: FL } = await import('../../src/sim/places.js');
  const { WW: WIDTH } = await import('../../src/sim/world.js');
  const { WEATHER } = Wx, was = WEATHER.now, wasTime = env.time;
  const spy = () => { const rects = []; ctx.fillRect = (x, y, w, h) => rects.push([x, y, w, h, ctx.fillStyle]); return rects; };
  const unspy = () => { delete ctx.fillRect; };
  try {
    for (const ph of ['day', 'evening', 'night']) {
      WEATHER.now = 'clear';
      must(skyOf(ph) === SKY[ph] && cityOf(ph) === CITY[ph], `a clear ${ph} is not the sky that always was`);
      for (const k of ['cloudy', 'rain']) {
        WEATHER.now = k;
        must(skyOf(ph).length === 4 && cityOf(ph).length === 2 && skyOf(ph) !== SKY[ph] && skyOf(ph).join() !== SKY[ph].join() && cityOf(ph) === CITY_WEATHER[k][ph], `${k} ${ph}: the sky is not its own`);
        must(SKY_WEATHER[k][ph] === skyOf(ph), `${k} ${ph}`);
      }
      weatherChecked += 3;
    }
    // clouds stay in their bank, in a window as across the sky
    for (const k of ['cloudy', 'rain']) for (const [x0, x1, top, bottom] of [[225, 265, 67, 78], [-64, 1000, -300, 40], [0, 30, 10, 20]]) {
      WEATHER.now = k; const r = [];
      clouds((x, y, w, h) => r.push([x, y, w, h]), x0, x1, top, bottom, 'day', x0 + 3);
      must(r.length && r.every(([x, y, w, h]) => x >= x0 && x + w <= x1 && y >= top && y + h <= bottom && w > 0 && h > 0), `${k}: a cloud outside ${x0}..${x1} x ${top}..${bottom}`);
      weatherChecked++;
    }
    WEATHER.now = 'clear'; const none = []; clouds((x, y, w, h) => none.push(1), 0, 100, 0, 50, 'day', 1); must(!none.length, 'clouds under a clear sky');
    // each floor's glass, as its painter laid it out, and the rain only on it
    env.time = 600; WEATHER.now = 'rain'; drawHouse(600);
    const panes = Object.fromEntries(FL.map(f => [f, (GLASS[f] || []).length]));
    must(panes.og2 === 0 && panes.ug === 0 && ['roof', 'og5', 'og4', 'og3', 'og1', 'eg'].every(f => panes[f] > 0) && GLASS.roof.every(q => q.open), `the glass: ${JSON.stringify(panes)}`);
    for (const f of ['roof', 'og5', 'og4', 'og3', 'og1', 'eg']) {
      const r = spy(); rainOnGlass(f, 12.3); unspy();
      const inPane = ([x, y, w, h]) => GLASS[f].some(q => x >= q.x0 && x + w <= q.x1 && y >= q.top && y + h <= q.bottom);
      must(r.length > 4 && r.every(inPane), `${f}: ${r.length} drops, ${r.filter(q => !inPane(q)).length} off the glass`);
      // and the house draws it on the floor, only while it rains
      const drawn = k => { WEATHER.now = k; const q = spy(); live(f, 12.3); unspy(); return q.filter(x => x[4] === RAIN_COL).length; };
      must(drawn('rain') > 0 && drawn('cloudy') === 0 && drawn('clear') === 0, `${f}: rain drawn ${drawn('rain')}, under cloud ${drawn('cloudy')}`);
      weatherChecked++;
    }
    // the IT floor's own windows, in its own picture
    { const drops = k => { WEATHER.now = k; const r = spy(); drawLive(3); unspy(); return r.filter(([x, y, w, h, c]) => c === 'rgba(205,222,255,0.55)' && y >= 73 && y < 90 && ((x >= 219 && x < 259) || (x >= 763 && x < 803))).length; };
      must(drops('rain') >= 32 && drops('clear') === 0 && drops('cloudy') === 0, `the IT floor's windows: ${drops('rain')} drops in the rain`); weatherChecked++; }
    // falling beside the house only in the rain, and only with RAIN_SHOW.falls
    { const outside = (k, falls) => { WEATHER.now = k; RAIN_SHOW.falls = falls; env.bgKey = ''; setCam(XL + 40, wy('og5', 60), 1.2, 2.5, true); const r = spy(); render(5); unspy(); return r.filter(([x, y, w, h, c]) => c === RAIN_COL && x < -6).length; };
      const rain = outside('rain', true), dry = outside('clear', true), held = outside('rain', false); RAIN_SHOW.falls = true;
      must(rain > 20 && dry === 0 && held === 0, `beside the house: ${rain} in the rain, ${dry} dry, ${held} with the falling rain off`); weatherChecked++; }
    // the sun through the IT window: none in the rain, a trace under cloud
    { env.time = 700; WEATHER.now = 'clear'; const sun = shafts(); WEATHER.now = 'cloudy'; const grey = shafts(); WEATHER.now = 'rain'; const wet = shafts();
      must(sun.length === 2 && grey.length === 2 && wet.length === 0 && grey.every((q, i) => q.a < sun[i].a * 0.5), `sunbeams: ${sun.length}, ${grey.map(q => q.a)}, ${wet.length}`); weatherChecked++; }
    // a grey day is darker, the night is night under any sky
    { const dark = (k, t) => { env.time = t; applyPhase(); WEATHER.now = k; return darkNow(); };
      must(dark('clear', 700) === env.dark && dark('cloudy', 700) > dark('clear', 700) && dark('rain', 700) > dark('cloudy', 700), 'a grey day is not darker');
      must(dark('rain', 1100) === dark('clear', 1100) && dark('clear', 1100) === env.dark, 'the night is darker in the rain'); weatherChecked++; }
    // a change of weather repaints the house, and the key says which
    { env.time = 700; applyPhase(); WEATHER.now = 'clear'; render(1); const k0 = env.bgKey; WEATHER.now = 'rain'; render(1);
      must(env.bgKey !== k0 && env.bgKey.endsWith('rain') && k0.endsWith('clear'), `repaint key ${k0} -> ${env.bgKey}`); weatherChecked++; }
    // the camera by headcount: alone nearer, a group held whole, the rest as it was
    { const free = () => { director.hold = 0; fade.dir = 0; fade.cb = null; }, settle = () => { for (let i = 0; i < 4; i++) { update(0.05); updateView(0.05); } };
      Object.assign(director, { on: true, follow: null, focus: 'it' });
      must(SCENE_FRAME.solo === 2.3 && SCENE_FRAME.z === 1.9, `the frame: ${JSON.stringify(SCENE_FRAME)}`);
      const at = { floor: 'og3', x: 400, y: 121 };
      free(); director.scene(at, null, [{ id: 'mueller', x: 400 }]); settle();
      must(camT.z === 2.3 && camT.x === 400, `alone: ${camT.x} at ${camT.z}`);
      free(); director.scene(at, null, [{ id: 'mueller', x: 400 }, { id: 'kevin', x: 430 }]); settle();
      must(camT.z === 1.9 && camT.x === 415, `two side by side: ${camT.x} at ${camT.z}`);
      free(); director.scene(at, null, [{ id: 'mueller', x: 300 }, { id: 'kevin', x: 420 }, { id: 'gabi', x: 500 }]); settle();
      const half = 160 / camT.z;
      must(camT.x === 400 && camT.z < 1.9 && 300 - 20 >= camT.x - half && 500 + 20 <= camT.x + half, `a group from 300 to 500: ${camT.x} at ${camT.z}`);
      free(); director.scene(at, null, []); settle();
      must(camT.z === 2.3 && camT.x === 400, 'nobody named: as alone');
      free(); director.scene(at, { floor: 'og3', x: 470, span: 0, people: 1 }, [{ id: 'mueller', x: 400 }]); settle();
      must(camT.z < 1.9 + 1e-9 && camT.z !== 2.3, `on the line in the same room: ${camT.z}`);
      // through a scene's own opening: it hands its people to the camera
      const { openScene: open, closeScene: close } = await import('../../src/sim/scene.js');
      const { stagingFor: stg } = await import('../../src/staging/index.js');
      for (const [pool, id, alone] of [['meetings', 'meet_kennzahlen_1', false], ['lunch', 'lunch_nach_vorstand', false], ['server', 'srv_wlp_4', true]]) {
        free(); must(open({ ...stg(pool, id), id }), `${id} did not open`); settle();
        must(alone ? camT.z === 2.3 : camT.z <= 1.9, `${id}: ${alone ? 'alone' : 'a group'} at ${camT.z}`); close();
      }
      free(); weatherChecked += 8; }
  } finally { WEATHER.now = was; env.time = wasTime; applyPhase(); env.bgKey = ''; RAIN_SHOW.falls = true; delete ctx.fillRect; }
}
must(setLights('washroom', 0).every(l => l.y > setBounds('washroom').y0 && l.y < setBounds('washroom').y1), 'the washroom lamps hang outside it');
setCam(150, worldY('eg', 104), 1, 2.5, true);
must(view().set === null, 'the house is a set');
console.log(`rendered ${frames} frames across ${views.length} cameras, ${galaFrames} of the gala, ${coffeeFrames} of the coffee pool, ${serverFrames} of the server pool, ${repFrames} of the reputation pool, ${markFrames} with what decisions left, ${setFrames} in the washroom and ${callFrames} scenes with a telephone or a screen (${insets} with the other end in the corner, ${twoShots} in one picture), and ${guestFrames} of the walk-ons on their rounds, on ${guestFloors.size} floors (${glances} looks into the house in a morning), and ${M_COUNT} rare moments on the other floors in ${momentRects} rectangles (${momentLooks} looked at in a morning, ${momentLost} taken back by the IT floor), ${extrasChecked} things for whoever looks closely, and ${weatherChecked} checks of the weather and the camera`);
