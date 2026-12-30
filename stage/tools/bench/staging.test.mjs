// The staging lines against the game's own data: every line names an event
// that exists, a place that exists, people who exist, and faces for options
// that exist, read from the game's own src/ in this repository.
// node tools/bench/staging.test.mjs   (exit code 1 on a failure)
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const { CH } = await import('../../src/sim/state.js');
const { PLACES, SETS, SET_DRESS, FEET, WASHROOM, isSet } = await import('../../src/sim/places.js');
const { EXTRA_IDS, HOUSE } = await import('../../src/sim/offstage.js');
const { GALA_SPOTS, GALA_SEATED, GALA_DANCERS, GALA_MARKS } = await import('../../src/sim/gala.js');
const { SEATS_AT, SEAT_OF, MEDIA } = await import('../../src/sim/scene.js');
const { WALKONS } = await import('../../src/sim/walkons.js');
const { REACT_KINDS, REP_NAMES, REACT_MILD, MUELLER_FACE, dominant } = await import('../../src/sim/reactions.js');
const { FEELS } = await import('../../src/staging/faces.js');
const { ROUNDS } = await import('../../src/sim/guests.js');
const { STAGING, POOL_PLACE, POOL_MEDIUM, CHAR_HOME, CHAR_EXTRA, CHAR_OFFSTAGE, GALA_PLACE, elsewhere, stagingFor } = await import('../../src/staging/index.js');

let failures = 0;
const check = (name, f) => { try { f(); console.log('  ok  ', name); } catch (e) { failures++; console.log('  FAIL', name, '\n       ', e.message.split('\n').slice(0, 12).join(' | ')); } };

const GAME = new URL('../../../src/', import.meta.url);
if (!existsSync(GAME)) { console.log('  FAIL the game\'s src/ is not where the stage expects it: nothing to hold the lines against'); process.exit(1); }
const { POOL_NAMES } = await import(new URL('data.js', GAME));
const pools = {};
for (const lang of ['de', 'en']) for (const name of POOL_NAMES) pools[`${lang}:${name}`] = (await import(new URL(`data/${lang}/data_${name}.js`, GAME)))[name];
const events = (pool, lang = 'de') => pools[`${lang}:${pool}`] || [];
const optionCount = ev => (ev.opts ? ev.opts.length : null);   // calls and meetings walk nodes: no option index

const PEOPLE_IDS = [...Object.keys(CH).filter(id => id !== 'dog' && id !== 'mueller'), ...EXTRA_IDS];
const lines = Object.entries(STAGING).flatMap(([pool, table]) => Object.entries(table).map(([id, l]) => ({ pool, id, l })));

check('every staged pool is a pool of the game', () => assert.deepEqual([...Object.keys(STAGING), ...Object.keys(POOL_PLACE)].filter(p => !POOL_NAMES.includes(p)), []));
check('every line names an event of its pool, in both trees', () => {
  const miss = lines.filter(({ pool, id }) => !['de', 'en'].every(lang => events(pool, lang).some(e => e.id === id)));
  assert.deepEqual(miss.map(m => `${m.pool}:${m.id}`), []);
});
check('every place a line or a default names exists', () => {
  // a line without a place of its own plays where its pool does
  const named = [...lines.map(({ pool, id, l }) => [`${pool}:${id}`, l.at || POOL_PLACE[pool]]), ...Object.entries({ ...POOL_PLACE, ...CHAR_HOME, ...GALA_PLACE })];
  assert.deepEqual(named.filter(([, p]) => !PLACES[p]).map(([k, p]) => `${k} -> ${p}`), []);
});
check('every person in a cast exists, once, and is not Müller', () => {
  const bad = lines.flatMap(({ pool, id, l }) => (l.cast || []).filter((c, i, a) => !PEOPLE_IDS.includes(c) || a.indexOf(c) !== i).map(c => `${pool}:${id} ${c}`));
  assert.deepEqual(bad, []);
});
check('whoever a line seats is in the scene', () => {
  const bad = lines.flatMap(({ pool, id, l }) => (l.sits || []).filter(s => s !== 'mueller' && !(l.cast || []).includes(s)).map(s => `${pool}:${id} ${s}`));
  assert.deepEqual(bad, []);
});
check('the house\'s own on the IT floor come up only where the coffee pool\'s texts name them', () => {
  // render/live.js draws them there since the coffee pool; up to then no
  // line could bring one up, and a slip would have been an empty spot
  const up = lines.filter(({ l }) => PLACES[l.at]?.floor === 'og2' && (l.cast || []).some(c => EXTRA_IDS.includes(c)));
  assert.deepEqual(up.filter(({ pool }) => pool !== 'coffee').map(b => `${b.pool}:${b.id}`), []);
  assert.deepEqual(up.map(b => b.id), ['cof_meeting_1', 'cof_chewing_1', 'cof_chewing_2a', 'cof_catering_2c', 'cof_praktikant_verlegen', 'cof_orgone_aura']);
});
check('the power is held off only on the IT floor, and only in the forced break', () => {
  // the grandmother at the fuse box takes Müller's own office with her
  assert.deepEqual(lines.filter(({ l }) => l.blackout).map(({ pool, id, l }) => `${id} ${PLACES[l.at || POOL_PLACE[pool]].floor}`), ['cof_machine_broke_2c og2', 'call_grandma_2 og2']);
});
// ---------- the telephone ----------
const KNOWN = id => !!CH[id] && id !== 'dog' && id !== 'mueller' || EXTRA_IDS.includes(id) || !!WALKONS[id];
const there = l => [...elsewhere(l.caller), ...elsewhere(l.far)];
check('a pool that comes over the telephone has a line for every event', () => {
  // without one, an event's person would be neither in the room nor on the
  // line: the pool's default knows who is spoken about, never who speaks
  const bad = Object.keys(POOL_MEDIUM).flatMap(pool => events(pool).filter(e => !STAGING[pool]?.[e.id]).map(e => `${pool}:${e.id}`));
  assert.deepEqual(bad, []);
});
check('every medium is one the scene knows, and a telephone pool\'s default is one', () => {
  const bad = [...lines.filter(({ l }) => 'medium' in l && l.medium !== null && !(l.medium in MEDIA)).map(({ id, l }) => `${id} ${l.medium}`), ...Object.entries(POOL_MEDIUM).filter(([, m]) => !(m in MEDIA)).map(([p, m]) => `${p} ${m}`)];
  assert.deepEqual(bad, []);
});
check('who is on the line or shown elsewhere exists, once, at a place that exists and is no set', () => {
  const bad = [];
  for (const { pool, id, l } of lines) {
    const all = there(l);
    if (elsewhere(l.caller).length > 1) bad.push(`${id}: two callers`);
    for (const [i, o] of all.entries()) {
      if (!KNOWN(o.id)) bad.push(`${id}: nobody ${o.id}`);
      if (all.findIndex(q => q.id === o.id) !== i) bad.push(`${id}: ${o.id} twice`);
      if ((l.cast || []).includes(o.id)) bad.push(`${id}: ${o.id} is in the room`);
      if ((l.away || []).includes(o.id)) bad.push(`${id}: ${o.id} is out of the house`);
      // 'beside' needs a caller to stand beside
      if (o.at === 'beside') { if (i === 0 || !l.caller) bad.push(`${id}: ${o.id} beside nobody`); continue; }
      // somebody with no place of their own (a walk-on) needs one named
      const name = o.at || SEAT_OF[o.id];
      if (!name || !PLACES[name]) bad.push(`${id}: ${o.id} at ${name}`);
      else if (isSet(PLACES[name].floor)) bad.push(`${id}: ${o.id} in a set`);
    }
    if (l.inset && (!PLACES[l.inset] || isSet(PLACES[l.inset].floor))) bad.push(`${id}: inset ${l.inset}`);
    if (l.inset && all.length) bad.push(`${id}: an empty place and somebody on the line`);
  }
  assert.deepEqual(bad, []);
});
check('a telephone event\'s person is on the line, in the room, shown elsewhere or out of the house', () => {
  // The game's `char` is whose standing the event moves. Where that person
  // is nowhere on the stage, somebody else rings under their name, and that
  // was read and decided: the boss's son (call_junior).
  const UNSEEN = ['call_junior'];
  const bad = [];
  for (const pool of Object.keys(POOL_MEDIUM)) for (const e of events(pool)) {
    const who = REP_NAMES[e.char] || CHAR_EXTRA[e.char], l = STAGING[pool]?.[e.id] || {};
    if (!who) continue;
    const named = [...there(l).map(o => o.id), ...(l.cast || []), ...(l.away || [])].includes(who);
    if (named === UNSEEN.includes(e.id)) bad.push(`${pool}:${e.id} ${e.char}`);
  }
  assert.deepEqual(bad, []);
});
check('over the telephone the event\'s person is never in the room by default', () => {
  for (const pool of Object.keys(POOL_MEDIUM)) {
    const st = stagingFor(pool, 'no_such_event', { char: 'Kevin' });
    assert.deepEqual([st.at, st.cast, st.medium, st.caller], [POOL_PLACE[pool], [], POOL_MEDIUM[pool], null]);
  }
  // and everywhere else it still is
  assert.deepEqual(stagingFor('coffee', 'no_such_event', { char: 'Kevin' }).cast, ['kevin']);
  assert.equal(stagingFor('coffee', 'no_such_event', { char: 'Kevin' }).medium, null);
});
check('a line that leaves Müller\'s desk for a talk face to face says that nobody telephones', () => {
  // a place of its own keeps the pool's handset unless the line takes it
  // away, Kevin's too: the one he hands over is his (staging/acts-calls.js)
  const bad = lines.filter(({ pool, l }) => pool in POOL_MEDIUM && l.at && l.at !== POOL_PLACE[pool] && !('medium' in l)).map(({ id }) => id);
  assert.deepEqual(bad, []);
});

check('a scene the game plays on the smartphone has Müller hold it', () => {
  // `kind` is the game's own mark for these, an id like any other
  const bad = Object.keys(STAGING).flatMap(pool => events(pool).filter(e => e.kind === 'phone' && STAGING[pool][e.id] && !['chat', 'mobile'].includes(STAGING[pool][e.id].medium)).map(e => `${pool}:${e.id} ${STAGING[pool][e.id].medium}`));
  assert.deepEqual(bad, []);
  assert.ok(Object.keys(STAGING).flatMap(pool => events(pool).filter(e => e.kind === 'phone')).length > 50);
});
check('what is on his screen or at his desk\'s telephone is read at his desk', () => {
  // the handset reaches as far as its cord, the screen does not move at all;
  // his own telephone goes with him anywhere
  const AT_DESK = ['call', 'missed', 'mail', 'tickets', 'alert', 'calendar'];
  assert.deepEqual(Object.keys(MEDIA).filter(m => !AT_DESK.includes(m)).sort(), ['chat', 'mobile']);
  const bad = lines.filter(({ pool, id, l }) => AT_DESK.includes(stagingFor(pool, id).medium) && (l.at || POOL_PLACE[pool]) !== 'muellerSeat').map(({ id, l }) => `${id} at ${l.at}`);
  assert.deepEqual(bad, []);
});

check('every face belongs to an option that exists, and can be drawn', () => {
  const bad = [];
  for (const { pool, id, l } of lines) {
    if (!l.react) continue;
    const ev = events(pool).find(e => e.id === id), n = ev && optionCount(ev);
    for (const [i, f] of Object.entries(l.react)) {
      // a call or a meeting ends in a named result: its faces go by that name
      if (ev?.results) { if (!['de', 'en'].every(lang => events(pool, lang).find(e => e.id === id)?.results?.[i])) bad.push(`${pool}:${id} result ${i}`); }
      else if (n === null || !(+i >= 0 && +i < n)) bad.push(`${pool}:${id} option ${i} of ${n}`);
      const faces = typeof f === 'string' ? { mueller: f } : f;
      for (const [who, kind] of Object.entries(faces)) {
        if (!REACT_KINDS.includes(kind)) bad.push(`${pool}:${id} kind ${kind}`);
        // a face for somebody brought on: one this line brings
        if (who !== 'mueller' && !PEOPLE_IDS.includes(who) && !(l.walkOn || []).includes(who)) bad.push(`${pool}:${id} person ${who}`);
      }
    }
  }
  assert.deepEqual(bad, []);
});
check('what Müller feels in the table belongs to an answer that exists, and can be drawn', () => {
  const bad = [], pools = Object.keys(STAGING);
  for (const [id, feels] of Object.entries(FEELS)) for (const lang of ['de', 'en']) {
    const ev = pools.map(pool => events(pool, lang).find(e => e.id === id)).find(Boolean);
    if (!ev) { bad.push(`${lang} ${id}: no such event`); continue; }
    for (const [k, kind] of Object.entries(feels)) {
      if (!(ev.results ? ev.results[k] : ev.opts?.[k])) bad.push(`${lang} ${id}: no answer ${k}`);
      if (!REACT_KINDS.includes(kind)) bad.push(`${id} ${k}: no face ${kind}`);
      const pool = pools.find(p => events(p, lang).some(e => e.id === id)), own = STAGING[pool][id]?.react?.[k];
      if (typeof own === 'string' || own?.mueller) bad.push(`${id} ${k}: the scene names his face itself`);
      if (stagingFor(pool, id).react[k].mueller !== kind) bad.push(`${id} ${k}: the face does not arrive`);
    }
  }
  assert.deepEqual(bad, []);
  assert.ok(Object.keys(FEELS).length > 100);
});
// The numbers alone would have him shout with a heart over his head: an
// outburst takes aggro off him and costs radar (8.2). Read off the German text.
check('nobody shouts with a glad face', () => {
  const LOUD = /wütend|wutentbrannt|brüll|anschrei|rabiat|Standpauke|RAUS HIER|Vor Wut/i, DOES = /\bDu (brüllst|tobst|schreist|wirst laut)\b/;
  const GLAD = ['heart', 'note', 'zzz', 'idea', 'money'], bad = [];
  let loud = 0;
  for (const pool of Object.keys(STAGING)) for (const ev of events(pool)) {
    for (const [k, o] of ev.opts ? ev.opts.entries() : Object.entries(ev.results ?? {})) {
      if (!LOUD.test(o.t ?? '') && !DOES.test(o.r ?? o.txt ?? '')) continue;
      loud++;
      const own = stagingFor(pool, ev.id).react?.[k], [what, size] = dominant(o);
      const face = typeof own === 'string' ? own : own?.mueller ?? (size >= REACT_MILD ? MUELLER_FACE[what](size) : null);
      if (GLAD.includes(face)) bad.push(`${pool}:${ev.id} ${k} (${face}): ${o.t ?? ''}`);
    }
  }
  assert.deepEqual(bad, []);
  assert.ok(loud > 20, `only ${loud} outbursts read`);
});
// a mood on somebody the scene does not show is worn by nobody, and a face
// the figures do not have draws nothing: both pass without a word
check('every mood is a face the figures have, on somebody the scene shows', () => {
  const src = readFileSync(new URL('../../src/art/figures.js', import.meta.url), 'utf8');
  const from = src.indexOf('export const FACES = {'), body = src.slice(from, src.indexOf('\n};', from));
  const faces = [...body.matchAll(/^ {2}([a-z]+): \[/gm)].map(m => m[1]);
  assert.ok(faces.includes('sad') && faces.includes('joy'), faces.join(' '));
  const bad = [];
  for (const { pool, id, l } of lines) for (const [who, f] of Object.entries(l.mood || {})) {
    const st = stagingFor(pool, id);
    if (!['mueller', ...st.cast, ...st.walkOn, st.caller?.id, ...st.far.map(o => o.id)].includes(who)) bad.push(`${pool}:${id} ${who} is not in the scene`);
    if (!faces.includes(f)) bad.push(`${pool}:${id} face ${f}`);
  }
  assert.deepEqual(bad, []);
  assert.ok(lines.filter(({ l }) => l.mood).length >= 5, 'the moods were not read');
});
check('the gala\'s stations are the six the game\'s data uses, and back', () => {
  const used = new Set(events('party').map(e => e.loc).filter(Boolean));
  assert.deepEqual(Object.keys(GALA_PLACE).sort(), [...used].sort());
});
check('the power goes at the gala only, and in every one of its finales', () => {
  assert.deepEqual(lines.filter(({ pool, l }) => l.dark && pool !== 'party').map(x => x.id), []);
  const finales = events('party').filter(e => e.id.startsWith('party_finale_')).map(e => e.id);
  assert.ok(finales.length === 5, 'the game has ' + finales.length + ' finales');
  assert.deepEqual(finales.filter(id => !STAGING.party[id]?.dark), []);
});
check('marks go on the evening only from the gala, and only marks it knows', () => {
  const marked = lines.filter(({ l }) => l.marks);
  assert.deepEqual(marked.filter(({ pool }) => pool !== 'party').map(x => x.id), []);
  assert.deepEqual(marked.flatMap(({ id, l }) => Object.entries(l.marks).filter(([k, v]) => !GALA_MARKS[k]?.includes(v)).map(([k, v]) => `${id}: ${k}=${v}`)), []);
});
check('the back door falls shut in outside_3, the SUV is hit in outside_6', () => {
  assert.deepEqual([STAGING.party.party_outside_3?.marks?.door, STAGING.party.party_outside_6?.marks?.suv], ['shut', 'dented']);
});
check('who a scene brings on is somebody the stage knows, on the scene\'s own floor', () => {
  const brought = lines.filter(({ l }) => l.walkOn?.length);
  assert.deepEqual(brought.flatMap(({ id, l }) => l.walkOn.filter(w => !WALKONS[w]).map(w => `${id}: ${w}`)), []);
  // one without a place of his own stands in the scene, wherever it is
  assert.deepEqual(brought.flatMap(({ id, l }) => l.walkOn.filter(w => WALKONS[w].floor != null && WALKONS[w].floor !== PLACES[l.at].floor).map(w => `${id}: ${w} on ${WALKONS[w].floor}`)), []);
  assert.deepEqual(STAGING.party.party_outside_7?.walkOn, ['neighbour']);
  assert.deepEqual(Object.entries(WALKONS).filter(([, w]) => w.floor != null).filter(([, w]) => w.x < 14 || w.x > (SETS[w.floor]?.w ?? 900) - 14).map(([id]) => id), []);
});
check('a scene is dressed only in a set, and only with what that set knows', () => {
  const dressed = lines.filter(({ l }) => l.dress);
  assert.deepEqual(dressed.filter(({ l }) => !isSet(PLACES[l.at].floor)).map(x => x.id), []);
  const cabin = i => Number.isInteger(i) && i >= 0 && i < WASHROOM.cabins, bad = [];
  for (const { id, l } of dressed) {
    const d = l.dress, set = PLACES[l.at].floor;
    for (const k of Object.keys(d)) if (!SET_DRESS[set].includes(k)) bad.push(`${id}: ${k}`);
    if (d.busy && !d.busy.every(cabin)) bad.push(`${id}: busy`);
    for (const [i, kind] of Object.entries(d.feet || {})) if (!cabin(+i) || !FEET.includes(kind) || !d.busy?.includes(+i)) bad.push(`${id}: feet ${i} ${kind}`);
    for (const k of ['open', 'ajar', 'rattle']) if (k in d && !cabin(d[k])) bad.push(`${id}: ${k}`);
    if ('knock' in d && !(Number.isInteger(d.knock) && d.knock > 0 && d.knock < WASHROOM.cabins)) bad.push(`${id}: knock`);
    for (const k of ['clogged', 'haze']) if (k in d && d[k] !== true) bad.push(`${id}: ${k}`);
    if (d.clogged && !('open' in d)) bad.push(`${id}: a clogged bowl behind a shut door`);
  }
  assert.deepEqual(bad, []);
});
check('all seven toilet scenes play in the washroom, as their texts have them', () => {
  const t = id => STAGING.party[id], fl = id => PLACES[t(id)?.at]?.floor;
  assert.deepEqual(events('party').filter(e => e.loc === 'toilet').map(e => e.id).filter(id => fl(id) !== 'washroom'), []);
  assert.deepEqual([t('party_toilet_1').dress.feet, t('party_toilet_2').walkOn, t('party_toilet_3').at, t('party_toilet_4').dress.knock, t('party_toilet_5').dress.ajar, t('party_toilet_6').dress.haze, t('party_toilet_7').dress.open],
    [{ 1: 'pumps' }, ['salesman'], 'washIn2', 1, 2, true, 1]);
  assert.equal(PLACES[GALA_PLACE.toilet].floor, 'washroom');
});
check('a scene dims the hall only at the gala, and the slow song does', () => {
  assert.deepEqual(lines.filter(({ pool, l }) => l.dim && pool !== 'party').map(x => x.id), []);
  assert.ok(STAGING.party.party_dance_5?.dim, 'party_dance_5 opens with "Das Licht wird gedimmt"');
});
check('everybody the gala places is a person of the house, on the ground floor\'s span', () => {
  assert.deepEqual(Object.keys(GALA_SPOTS).filter(id => !HOUSE[id]), []);
  assert.deepEqual([...GALA_SEATED, ...GALA_DANCERS].filter(id => !GALA_SPOTS[id]), []);
  assert.deepEqual(Object.entries(GALA_SPOTS).filter(([, [x, y]]) => x < 14 || x > 900 || y < 116 || y > 170).map(([id]) => id), []);
});
check('every place with chairs is a place', () => assert.deepEqual(Object.keys(SEATS_AT).filter(p => !PLACES[p]), []));
check('every colleague has a place of work', () => assert.deepEqual([...Object.values(REP_NAMES), ...Object.values(CHAR_EXTRA)].filter(id => !CHAR_HOME[id]), []));
check('every person an event of a staged pool names is decided: on the stage, or not', () => {
  const names = new Set();
  // the event's person, and in a call or a meeting whoever speaks a node
  for (const pool of Object.keys(POOL_PLACE)) for (const lang of ['de', 'en']) for (const e of events(pool, lang))
    for (const c of [e.char, ...Object.values(e.nodes || {}).map(n => n.char)]) if (c) names.add(c);
  assert.deepEqual([...names].filter(n => !REP_NAMES[n] && !CHAR_EXTRA[n] && !CHAR_OFFSTAGE.includes(n)).sort(), []);
  // and back: a name on the lists that no staged event uses any more
  assert.deepEqual([...CHAR_OFFSTAGE, ...Object.keys(CHAR_EXTRA)].filter(n => !names.has(n)), []);
});
check('nobody is both on the stage and off it', () => assert.deepEqual(CHAR_OFFSTAGE.filter(n => REP_NAMES[n] || CHAR_EXTRA[n]), []));
check('a pool with a table of its own is staged whole, every event of it read and given its line', () => {
  const bad = [];
  for (const pool of Object.keys(STAGING)) for (const lang of ['de', 'en']) for (const e of events(pool, lang)) if (!STAGING[pool][e.id]) bad.push(`${lang}:${pool}:${e.id}`);
  assert.deepEqual(bad, []);
});
// A message on the phone is read at the desk, and whoever sent it stays where
// they are: brought into the scene, a colleague would walk across the house to
// stand beside a man reading their text. Two chats are read elsewhere because
// their opening says so: the bowls arrive at a table, the driver is seen
// from the window.
const CHAT_ELSEWHERE = { sq_food_bowl_delivery: 'meetingTable', sq_delivery_fail: 'iwin' };
check('a phone chat is read at the desk, and the colleague who wrote it is not brought over', () => {
  const chats = events('sidequests').filter(e => e.kind === 'phone'), t = STAGING.sidequests;
  assert.ok(chats.length > 50, 'the game has ' + chats.length + ' phone chats');
  assert.deepEqual(chats.filter(e => t[e.id].at !== (CHAT_ELSEWHERE[e.id] || 'muellerSeat')).map(e => `${e.id} @ ${t[e.id].at}`), []);
  assert.deepEqual(chats.filter(e => e.char && !(Array.isArray(t[e.id].cast) && t[e.id].cast.length === 0)).map(e => e.id), []);
  assert.deepEqual(Object.keys(CHAT_ELSEWHERE).filter(id => !chats.some(e => e.id === id)), []);
});
check('in the washroom the finance chief speaks through the door of the last cabin, Müller inside', () => {
  for (const id of ['sq_secret_meeting_2a', 'sq_secret_meeting_2b']) assert.deepEqual([STAGING.sidequests[id]?.at, STAGING.sidequests[id]?.walkOn], ['washIn3', ['cfo']], id);
  assert.equal(WALKONS.cfo?.floor, 'washroom');
});
check('whoever a line sends home is a colleague of the house, and not in its scene as well', () => {
  const bad = lines.flatMap(({ pool, id, l }) => (l.away || []).filter(w => !PEOPLE_IDS.includes(w) || (l.cast || []).includes(w)).map(w => `${pool}:${id} ${w}`));
  assert.deepEqual(bad, []);
  assert.deepEqual(STAGING.sidequests.sq_gabi_sick?.away, ['gabi'], 'Gabi texts from the lake after going home sick');
});
check('the man in grey\'s room is on the first floor, where the stage has its meeting room', () => {
  for (const lang of ['de', 'en']) assert.ok(events('sidequests', lang).find(e => e.id === 'sq_berater_3')?.text.includes('1.14'), `${lang}: the room is no longer 1.14`);
  assert.deepEqual(['sq_berater_1', 'sq_berater_3'].map(id => PLACES[STAGING.sidequests[id].at].floor), ['og1', 'og1']);
});
check('every event of every staged pool resolves to a place, read or not', () => {
  const bad = [];
  for (const pool of Object.keys(POOL_PLACE)) for (const e of events(pool)) { const s = stagingFor(pool, e.id, e); if (!PLACES[s.at]) bad.push(`${pool}:${e.id}`); }
  assert.deepEqual(bad, []);
});

// a misspelt key parses, passes and is dropped without a word: stagingFor
// reads what it knows and nothing else
check('every key of a line is one stagingFor reads', () => {
  const src = readFileSync(new URL('../../src/staging/index.js', import.meta.url), 'utf8');
  const from = src.indexOf('export function stagingFor'), fn = src.slice(from, src.indexOf('\n}\n', from));
  const read = new Set([...fn.matchAll(/own\?\.(\w+)/g), ...fn.matchAll(/'(\w+)' in own/g)].map(m => m[1]));
  assert.ok(read.has('walkOn') && read.has('showOut') && read.has('medium'), [...read].join(' '));
  assert.deepEqual(lines.flatMap(({ pool, id, l }) => Object.keys(l).filter(k => !read.has(k)).map(k => `${pool}:${id} ${k}`)), []);
});
// srv_bernd_1: reported, he is walked out by the security guard
const outs = lines.flatMap(({ pool, id, l }) => Object.entries(l.showOut || {}).map(([k, [who, by]]) => ({ pool, id, l, k: +k, who, by })));
check('who an answer shows out is brought on by the scene, the guard is a walk-on, and the answer exists in both trees', () => {
  assert.deepEqual(outs.map(o => `${o.id}/${o.k}`), ['srv_bernd_1/2']);
  const bad = [];
  for (const o of outs) {
    if (!(o.l.walkOn || []).includes(o.who)) bad.push(`${o.id}: ${o.who} is not brought on`);
    if (!WALKONS[o.by] || WALKONS[o.by].floor != null || o.by === o.who) bad.push(`${o.id}: ${o.by} is no walk-on of his own`);
    for (const lang of ['de', 'en']) if (!events(o.pool, lang).find(e => e.id === o.id)?.opts?.[o.k]) bad.push(`${o.id}: no option ${o.k} in ${lang}`);
  }
  assert.deepEqual(bad, []);
});
check('who is shown out stays out the way the game keeps him out', () => {
  // the answer sets the flag his round ends on; every scene that brings him
  // on is the one that shows him out, one the game blocks on that flag, or a
  // sister follow-up the same event's other answers lead to
  const bad = [];
  for (const o of outs) {
    const flag = ROUNDS[o.who]?.goneAfter;
    if (!flag) { bad.push(`${o.who} has no goneAfter`); continue; }
    for (const lang of ['de', 'en']) {
      const ev = events(o.pool, lang).find(e => e.id === o.id);
      if (ev?.opts?.[o.k]?.next !== flag) bad.push(`${o.id}/${o.k} sets ${ev?.opts?.[o.k]?.next}, his round ends on ${flag} (${lang})`);
      const sisters = new Set(ev.opts.map(op => op.next).filter(n => n && n !== flag));
      for (const { pool, id, l } of lines) {
        if (id === o.id || ![...(l.walkOn || []), ...(l.cast || []), ...there(l).map(x => x.id)].includes(o.who)) continue;
        const e = events(pool, lang).find(x => x.id === id);
        if (e?.blockStory !== flag && !sisters.has(e?.reqStory)) bad.push(`${pool}:${id} brings ${o.who} on after ${flag} (${lang})`);
      }
    }
  }
  assert.deepEqual(bad, []);
  assert.deepEqual(Object.entries(ROUNDS).filter(([, r]) => r.goneAfter).map(([id]) => id), outs.map(o => o.who));
});

console.log(failures ? `\n${failures} FAILED` : '\nall passed');
process.exit(failures ? 1 : 0);
