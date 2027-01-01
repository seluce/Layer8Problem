#!/usr/bin/env node
/**
 * Layer8Problem - data linter
 * ---------------------------------------------------------------
 * Location: tools/lint-data.mjs   (run from the repository root)
 * Usage:    node tools/lint-data.mjs
 * Exits 1 on errors, so it works as a GitHub action as is.
 *
 * Checks everything that fails silently at runtime:
 *  - duplicate event ids (usedIDs is ONE global set across all pools)
 *  - loot/req/rem pointing at items that do not exist
 *  - char/reqRep/rep names missing from DB.chars
 *  - story flags that are required but never set (= dead content), and a
 *    blockStory that names one (= a block that never closes) or the event's
 *    own reqStory (= an event that never comes)
 *  - reqStory on the bulletin board and in the intranet, same check
 *  - markup in fields that are rendered as plain text (would be readable)
 *  - chain events: next going nowhere, unreachable nodes/results, dead ends
 *  - nextEmail pointing at a missing mail, duplicate mail ids and subjects
 *  - characters in opt.r that could break the inline onclick string
 *  - unknown fields: a misspelt key parses fine and is silently dropped
 *  - result keys without the res_ prefix (the terminal reads that prefix)
 *  - the diary pool: conditions that throw, never fit, or name something
 *    that does not exist
 */

import { existsSync, readFileSync, readdirSync } from 'fs';
import { DB, ensure, loadCore, POOL_NAMES } from '../src/data.js';
import { NAME_OF, PEOPLE } from '../src/engine/favours.js';
import { AIMS, GOALS, LEANS, NAMED, STANCES } from '../src/engine/talk.js';
import { EXCUSES, KINDS, BELIEFS } from '../src/engine/excuses.js';
import { ASKED_TOO, HR_FILES, NEWS, PARTS, SAGAS, VOTE_GIVES, PAGE_PICS } from '../src/engine/portal.js';
import * as BOARD from '../src/engine/board.js';
import { LINE_KINDS, isTheirs, kindOf, lineWords, nodeWords, sentForm } from '../src/engine/chat.js';
import { LOGS, NO_NAPKIN, sentencesOf } from '../src/engine/diary_sheets.js';
import { CLEARANCES } from '../src/engine/sales.js';
import { CASES, THEMES, THEME_IDS, caseChat, castOf, freshThemes, guestOf, newsOfDay, offeredIn, outcomeOf } from '../src/engine/themes.js';
import { casesOf, closingOf, knownOf, sheetOf } from '../src/engine/theme_folder.js';
/**
 * Language (6.0): the pools live under src/data/<lang>. Pass --lang=en to run
 * against the English tree; without it the German source is checked. The core
 * tier is no longer a static import, so loadCore() has to be awaited first.
 *
 * The flag is removed from argv afterwards. Several tools in here read
 * positional arguments - a run count, a list of pools - and would otherwise
 * take "--lang=en" for one of them.
 */
const LANG_ARG = process.argv.find(a => a.startsWith('--lang='));
const LANG = LANG_ARG ? LANG_ARG.slice(7) : 'de';
if (LANG_ARG) process.argv.splice(process.argv.indexOf(LANG_ARG), 1);
if (!['de', 'en'].includes(LANG)) {
    console.error(`Unknown language "${LANG}". Allowed: de, en`);
    process.exit(2);
}
await loadCore(LANG);

// The event pools load lazily at runtime (see data.js); pull them all in first.
// data.js's own list, not a copy: a pool added there is loaded here too.
await ensure(...POOL_NAMES);

const errors = [], warns = [], infos = [];
const err = m => errors.push(m), warn = m => warns.push(m), info = m => infos.push(m);

const POOLS = ['bossfights', 'calls', 'coffee', 'lunch', 'meetings', 'party', 'reputation', 'server', 'sidequests', 'tutorial'];
const itemIds = new Set(Object.keys(DB.items));
// PLAYER is a sentinel, not a name: the player's display name is translated
// ("Du (Müller)" / "You (Miller)"), so it cannot double as its own key the way
// the seven colleagues' names do. See src/engine/chars.js.
const charNames = new Set([...DB.chars.map(c => c.name), 'PLAYER']);

/* ---------- 1) Event ids: unique across ALL pools ---------- */
const idMap = new Map();
for (const p of POOLS) {
  for (const ev of DB[p]) {
    if (!ev.id) { err(`[${p}] event with no id: "${ev.title}"`); continue; }
    (idMap.get(ev.id) ?? idMap.set(ev.id, []).get(ev.id)).push(p);
  }
}
for (const [id, pools] of idMap) {
  if (pools.length > 1) err(`duplicate event id "${id}" in ${pools.join(' + ')} - usedIDs blocks both at once`);
}

/* ---------- 2) References and story flags ---------- */
// Story flags vs. node navigation.
// A plain event carries `opts`; its opt.next SETS a story flag.
// A chain event carries `nodes`; opt.next inside a node NAVIGATES to another
// node and is not a flag. Only results[].next sets a flag there.
// (Verified: no event has both `opts` and `nodes`.)
const flagsSet = new Set();
const flagsReq = new Map();
const flagsSetWhere = new Map();
const noteFlag = (flag, where) => {
    flagsSet.add(flag);
    if (!flagsSetWhere.has(flag)) flagsSetWhere.set(flag, []);
    flagsSetWhere.get(flag).push(where);
};

const checkOpt = (o, ctx) => {
  if (o.t === undefined) err(`${ctx}: option with no button text`);
  // In the messenger a pair of brackets already says "this is an action, not a
  // message". The System: prefix in front of it was historical and cost eight
  // characters of a very narrow bubble. It stays allowed inside chat texts,
  // where it is the messenger's own notice rather than a label.
  if (/^\s*\[\s*System\s*:/i.test(o.t ?? ''))
    err(`${ctx}: caption with "[System: …]" - in a chat, actions carry the square brackets alone`);
  for (const [k, label] of [['loot', 'loot'], ['req', 'req'], ['rem', 'rem']]) {
    if (o[k] && !itemIds.has(o[k])) err(`${ctx}: ${label} "${o[k]}" does not exist in DB.items`);
  }
  // req and rem both demand the item; they differ only in whether it
  // survives (EventView.lockReason gates on either). Both on the same item
  // is therefore redundant - and worse, it hides the answer to the one
  // question that matters when reading the data: does the player lose it?
  if (o.req && o.rem && o.req === o.rem)
    err(`${ctx}: req and rem both on "${o.req}" - the two together contradict each other. If the item stays, req alone; if it is handed over or used up, rem alone.`);
  if (o.rep) for (const n of Object.keys(o.rep)) if (!charNames.has(n)) err(`${ctx}: rep character "${n}" is not in DB.chars`);
  if (o.next) flagsSet.add(o.next);
};

for (const p of POOLS) {
  for (const ev of DB[p]) {
    const ctx = `[${p}/${ev.id}]`;
    // Follow-up events can arrive hours after their trigger, or never. Texts
    // claiming immediate proximity are wrong in that case.
    if (ev.reqStory && ev.text) {
      const m = ev.text.match(/(Sekunden später|Minuten später|Kaum (hast|bist|warst)|Keine (Minute|Sekunde)|Sofort danach|Direkt (danach|im Anschluss)|Im selben Moment|Postwendend|Kurz darauf)/);
      if (m) warn(ev.reqStoryAge != null
        ? `${ctx}: a follow-up with reqStoryAge claims to happen right afterwards ("${m[0]}") - the trigger is at least one night ago`
        : `${ctx}: a follow-up claims to happen right afterwards ("${m[0]}") - it can come hours later`);
      // The other direction: the trigger happened during THIS workday, so a
      // follow-up must not push it into the past. "gestern" is wrong even
      // when it sounds harmless, and it becomes wrong twice over once story
      // flags travel across days in a campaign.
      // An info, not a warning: whether that "gestern" refers to the
      // trigger or to the accountant's tomcat is nothing a pattern can
      // decide. When writing a follow-up event, though, it is still
      // exactly the right question to ask.
      //
      // The whole event is checked, not just the opening: a result text
      // that dates the trigger to yesterday is just as wrong and even
      // harder to catch while reading.
      //
      // Reviewed and found fine (4.1.0) - each of these time references
      // points at something other than the trigger, so the question is
      // answered and need not be asked again:
      //   call_hotline_queue_2b    "kein Gestern" is figurative
      //   cof_stolen_sandwich_2c   Markus' absence yesterday is backstory
      //   rep_egon_story_2c        Egon's revenge started today - trigger was today
      //   rep_elster_simple_good_2c  the dog video is from yesterday, unrelated
      //   srv_legacy_tape_2ab/2c   the tape holds yesterday's backup (says so in the trigger)
      //   srv_disco_led_2c         same: the latest backup is yesterday's
      //   srv_fremder_stick_2c     musical since today - trigger was today
      const timeRefReviewed = new Set([
        'call_hotline_queue_2b', 'cof_stolen_sandwich_2c', 'rep_egon_story_2c',
        'rep_elster_simple_good_2c', 'srv_legacy_tape_2ab', 'srv_legacy_tape_2c',
        'srv_disco_led_2c', 'srv_fremder_stick_2c'
      ]);
      const timeRef = /(vorgestern|gestern|letzte Woche|vor ein paar Tagen|seit Tagen|heute Morgen|seit heute)/i;
      const allTexts = [
        ['text', ev.text],
        ...Object.entries(ev.nodes ?? {}).map(([k, n]) => [`nodes.${k}`, nodeWords(n)]),
        ...(ev.opts ?? []).map((o, i) => [`opts[${i}].r`, o.r]),
        ...Object.entries(ev.results ?? {}).map(([k, r]) => [`results.${k}.txt`, r.txt])
      ];
      for (const [field, txt] of allTexts) {
        if (typeof txt !== 'string') continue;
        if (timeRefReviewed.has(ev.id)) continue;
        // With reqStoryAge the trigger really IS days ago - "gestern" is
        // then exactly right, so the question below only applies to
        // same-day follow-ups.
        if (ev.reqStoryAge != null) continue;
        const g = txt.match(timeRef);
        if (g) info(`${ctx} ${field}: a time reference "${g[0]}" in a follow-up - does it really not refer to the trigger? That is in the same working day.`);
      }
    }
    // Dreiteiler predicates (v5.0): age needs a flag, ranges must be
    // playable, and Friday-only is a dangling-chain trap (random draws
    // compete against the whole pool on a single day).
    if (ev.reqStoryAge != null && !ev.reqStory)
      err(`${ctx}: reqStoryAge without reqStory - an age needs a flag`);
    if (ev.reqStoryAge != null && (!Number.isInteger(ev.reqStoryAge) || ev.reqStoryAge < 1 || ev.reqStoryAge > 4))
      err(`${ctx}: reqStoryAge ${ev.reqStoryAge} - 1 to 4 is allowed (nights since the trigger)`);
    if (ev.reqWeekDayMin != null && (!Number.isInteger(ev.reqWeekDayMin) || ev.reqWeekDayMin < 2 || ev.reqWeekDayMin > 5))
      err(`${ctx}: reqWeekDayMin ${ev.reqWeekDayMin} - 2 to 5 is allowed (Monday would have no effect)`);
    // due: this follow-up is drawn for certain once its flag is old enough
    // (engine_events.dueFollowUp). Without a flag there is nothing to be due.
    if (ev.due != null && (ev.due !== true || !ev.reqStory))
      err(`${ctx}: due ${JSON.stringify(ev.due)} - only \`due: true\`, and only beside a reqStory`);
    // hours: [from, until] in minutes, at least an hour of the working day.
    if (ev.hours != null && !(Array.isArray(ev.hours) && ev.hours.length === 2 && ev.hours.every(Number.isInteger)
        && ev.hours[0] >= 480 && ev.hours[1] <= 990 && ev.hours[1] - ev.hours[0] >= 60))
      err(`${ctx}: hours ${JSON.stringify(ev.hours)} - [from, until] in minutes of the day, 480 to 990 and at least an hour`);
    if (ev.weekDay != null && (!Number.isInteger(ev.weekDay) || ev.weekDay < 1 || ev.weekDay > 5))
      err(`${ctx}: weekDay ${ev.weekDay} - 1 (Monday) to 5 (Friday) is allowed`);
    if (ev.reqWeekDayMin === 5)
      warn(`${ctx}: reqWeekDayMin 5 - Friday alone is a dangling trap, the event competes on one single day against the whole pool. Better 4.`);
    // Events in the random pools fire at ANY time of the workday - a text
    // that pins the scene to a clock time ("Um kurz nach elf zuckt das
    // Licht") is wrong for most draws. References to before 08:00 or to
    // the evening are fine, the reviewed set lists them - same pattern as
    // timeRefReviewed above.
    if (['coffee', 'server', 'calls', 'sidequests', 'reputation', 'bossfights'].includes(p)) {
      const clockReviewed = new Set([
        'call_elster_budget_trap_1',  // expired at 08:00 - the day starts then, always past
        'srv_falle_update',           // 23:00 at home - future reference
        'cof_markus_flex_2c',         // 6:00 voice messages - habitual, always before work
        'call_falle_werkstudent',     // 23:40 login timestamp - a log datum, always after hours
        'call_kalender_geist',        // "jeden Dienstag um 14 Uhr" - a calendar datum, not the scene
        'call_geistertermin',         // same: the recurring appointment's slot
        'sq_raum_phoenix_2c',         // 17:58 auto-reply - mail timestamp after closing time
        'sq_falle_meeting',           // 16:41 - after closing time, always future or datum
        'call_egon_switch',           // "an einem Freitagnachmittag" - weeks away
        'call_printer_noise',         // the engineer's window, 8 to 17, three days from now
        'call_tennis_1',              // somebody else is at lunch, whenever that is for them
        'cof_ceo_trap_2a',            // "bitte bis 17 Uhr" - always ahead
        'srv_doku_todo_2a',           // "jeden Abend ab 18 Uhr" - habitual
        'srv_falle_gruen',            // hung since 6:42 - always past
        'srv_nachtjob_2',             // 14:52 - the date of a file's previous version
        'sq_phone_alpha',             // five in the morning - habitual
        'sq_visit_thermos',           // 10:14 is the train the parcel van has to be - a timetable's, not the scene's
        'sq_phone_landlord',          // 22:00 - the house rules
        'sq_zettel_monitor'           // a client "heute Nachmittag" - true at any hour of the day
      ]);
      // An event with `hours` comes only when its hour fits.
      if (!clockReviewed.has(ev.id) && !ev.hours) {
        const clockRe = /(?:\b\d{1,2}(?::\d{2})?|\b(?:acht|neun|zehn|elf|zwölf|eins?|zwei|drei|vier|fünf|vierzehn|fünfzehn|sechzehn))\s*Uhr\b|\b(?:um|gegen)\s+(?:kurz\s+(?:nach|vor)\s+)?(?:halb\s+)?(?:\d{1,2}:\d{2}\b|(?:acht|neun|zehn|elf|zwölf)\b(?!\s*(?:Prozent|Euro|Grad|Minuten|Sekunden|Stunden|Tage|Jahre|Mal)))|\b(?:Mittagspause|Frühstückspause|heute (?:Mittag|Vormittag|Nachmittag))\b|\b(?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag)(?:morgen|vormittag|mittag|nachmittag|abend)\b|\bheute ist (?:Montag|Dienstag|Mittwoch|Donnerstag|Freitag)\b/i;
        const clockTexts = [
          ['text', ev.text],
          ...(ev.opts ?? []).map((o, i) => [`opts[${i}].r`, o.r]),
          ...Object.entries(ev.nodes ?? {}).map(([k, n]) => [`nodes.${k}`, nodeWords(n)]),
          ...Object.entries(ev.results ?? {}).map(([k, r]) => [`results.${k}.txt`, r.txt])
        ];
        for (const [field, txt] of clockTexts) {
          if (typeof txt !== 'string') continue;
          const c = txt.match(clockRe);
          if (c) warn(`${ctx} ${field}: a clock time "${c[0].trim()}" - the event can be drawn at any hour. A past before 8:00, or an evening or future, is fine: enter it in clockReviewed then.`);
        }
      }
    }
    if (p === 'sidequests' && ev.kind !== 'text' && ev.kind !== 'phone')
      warn(`${ctx}: kind missing or unknown ("${ev.kind}") - errands need "text" or "phone"`);
    if (ev.reqStory) (flagsReq.get(ev.reqStory) ?? flagsReq.set(ev.reqStory, []).get(ev.reqStory)).push(ctx);
    blockCheck(ev, ctx);
    if (ev.char && !charNames.has(ev.char)) err(`${ctx}: char "${ev.char}" is not in DB.chars`);
    // Node-level chars (phone chats): a node's own char must exist too.
    // `char: null` is legitimate - it forces the anonymous initial inside
    // a character chat and must not be reported.
    // EXCEPT the meetings pool: its consultants are meeting-local voices ON
    // PURPOSE (no data_chars entry, no reputation, no team view - design
    // 8.1); EventView renders them as name plus initials. Real characters in
    // meetings stay protected through the rep key check above.
    if (p !== 'meetings')
      for (const [nid, node] of Object.entries(ev.nodes ?? {}))
        if (node.char && !charNames.has(node.char)) err(`${ctx} node "${nid}": char "${node.char}" is not in DB.chars`);
    if (ev.reqRep) for (const n of Object.keys(ev.reqRep)) if (!charNames.has(n)) err(`${ctx}: reqRep "${n}" is not in DB.chars`);

    for (const o of ev.opts ?? []) {
      checkOpt(o, ctx);
      if (o.next) noteFlag(o.next, ctx);   // plain event -> story flag
    }

    if (!ev.nodes) continue;

    /* --- Chain-Events --- */
    if (!ev.startNode) { err(`${ctx}: nodes without a startNode`); continue; }
    if (!ev.nodes[ev.startNode]) err(`${ctx}: startNode "${ev.startNode}" does not exist`);

    for (const [nid, node] of Object.entries(ev.nodes)) {
      for (const o of node.opts ?? []) {
        checkOpt(o, `${ctx}#${nid}`);
        if (o.action) continue;
        if (!o.next) { err(`${ctx}#${nid}: option "${o.t}" has no next -> dead end`); continue; }
        if (!ev.nodes[o.next] && !ev.results?.[o.next]) err(`${ctx}#${nid}: next "${o.next}" leads nowhere`);
      }
    }
    for (const [rid, res] of Object.entries(ev.results ?? {})) {
      if (res.txt === undefined) err(`${ctx}!${rid}: result without txt -> shows "undefined"`);
      if (res.next) noteFlag(res.next, `${ctx}!${rid}`);   // chain result -> story flag
      for (const k of ['loot', 'rem']) if (res[k] && !itemIds.has(res[k])) err(`${ctx}!${rid}: ${k} "${res[k]}" unbekannt`);
    }

    /* Erreichbarkeit */
    // startNodeGala is a second entry point (meetings, design 8.1).
    const reached = new Set([ev.startNode, ev.startNodeGala].filter(Boolean));
    for (let changed = true; changed;) {
      changed = false;
      for (const nid of [...reached]) {
        for (const o of ev.nodes[nid]?.opts ?? []) {
          if (o.next && !reached.has(o.next)) { reached.add(o.next); changed = true; }
          // Friday's question of the visit has two ends to an answer (themes.outcomeOf)
          const wrong = ev.theme && o.next?.replace(/_right$/, '_wrong');
          if (wrong && !reached.has(wrong)) { reached.add(wrong); changed = true; }
        }
      }
    }
    for (const nid of Object.keys(ev.nodes)) if (!reached.has(nid)) warn(`${ctx}: node "${nid}" is unreachable`);
    for (const rid of Object.keys(ev.results ?? {})) if (!reached.has(rid)) warn(`${ctx}: result "${rid}" is unreachable`);
  }
}

/* ---------- 2b) Lock safety: options that need no item ---------- */
// An event whose options all carry req or rem can lock itself completely once
// the items are missing - the inventory resets daily, and in a chain the
// player would be stuck.
// Exactly one free option is allowed by design (one to two is the target).
for (const p of POOLS) {
  for (const ev of DB[p]) {
    const ctx = `[${p}/${ev.id}]`;
    const checkFree = (opts, where) => {
      if (!opts?.length) return;
      if (opts.every(o => o.req || o.rem))
        err(`${where}: ALL ${opts.length} options need an item -> the event can lock itself completely`);
    };
    checkFree(ev.opts, ctx);
    for (const [nid, node] of Object.entries(ev.nodes ?? {})) checkFree(node.opts, `${ctx}#${nid}`);
  }
}

/* ---------- 2c) Number grid and time vs. effect ---------- */
// The stat bars move in steps of five (reputation may be finer), no action
// takes less than two minutes, and expensive time without noticeable effect is
// a free fast-forward.
const numCheck = (o, ctx) => {
  const m = o.m;
  for (const k of ['l', 'a', 'b']) {
    const v = o[k];
    if (typeof v === 'number' && v % 5 !== 0) warn(`${ctx}: ${k}:${v} is off the grid of five`);
  }
  if (typeof m === 'number') {
    if (m < 2) err(`${ctx}: m:${m} - no action takes under 2 minutes, and time never runs backwards`);
    const impact = Math.abs(o.l || 0) + Math.abs(o.a || 0) + Math.abs(o.b || 0);
    if (m >= 15 && impact < 10 && !o.loot && !o.rep)
      warn(`${ctx}: m:${m} at a total impact of ${impact} - a free fast-forward with no consequence`);
  }
};
for (const p of POOLS) {
  for (const ev of DB[p]) {
    const ctx = `[${p}/${ev.id}]`;
    (ev.opts ?? []).forEach((o, i) => numCheck(o, `${ctx} opts[${i}]`));
    for (const [nid, node] of Object.entries(ev.nodes ?? {})) (node.opts ?? []).forEach((o, i) => numCheck(o, `${ctx}#${nid}[${i}]`));
    for (const [rid, res] of Object.entries(ev.results ?? {})) numCheck(res, `${ctx}!${rid}`);
  }
}
for (const e of DB.emails) (e.opts ?? []).forEach((o, i) => numCheck(o, `[emails/${e.id}] opts[${i}]`));

/* ---------- 2d) Bulletin board and intranet ---------- */
// Neither is an event pool, so none of the checks above sees them - but both
// filter their content by reqStory, and a typo there fails silently: the note
// or the post simply never appears, on any save, forever. Feeding their flags
// into flagsReq puts them under the same dead-flag check as everything else.
const reactive = [
  ['board',    (DB.board ?? [])],
  ['intranet', (DB.intranet?.feed ?? [])]
];
for (const [where, entries] of reactive) {
  const seen = new Map();
  for (const e of entries) {
    const ctx = `[${where}/${e.id ?? '(no id)'}]`;
    if (!e.id) err(`${ctx}: entry with no id`);
    else seen.set(e.id, (seen.get(e.id) ?? 0) + 1);
    if (e.reqStory) (flagsReq.get(e.reqStory) ?? flagsReq.set(e.reqStory, []).get(e.reqStory)).push(ctx);
  }
  for (const [id, c] of seen) if (c > 1) err(`duplicate id "${id}" in ${where} (${c}x)`);
}

// Every character named as employee of the month has to exist.
for (const name of Object.keys(DB.intranet?.employee ?? {}))
  if (!charNames.has(name)) err(`[intranet/employee] "${name}" is not in DB.chars`);

/* ---------- 2d2) Achievements the engine hands out ---------- */
// Since 6.0 unlockAchievement() takes an id alone and looks the words up here.
// A typo in that id used to award an achievement with no name; now it warns at
// runtime - and fails here, before anyone plays it.
{
  const known = new Set((DB.achievements ?? []).map(a => a.id));
  const awarded = new Set();
  for (const file of ['engine_core.js', 'engine_week.js', 'engine_events.js']) {
    let src = '';
    try { src = readFileSync(new URL(`../src/engine/${file}`, import.meta.url), 'utf-8'); }
    catch { continue; }
    for (const m of src.matchAll(/unlockAchievement\(\s*'([^']+)'/g)) {
      awarded.add(m[1]);
      if (!known.has(m[1])) err(`[achievements] "${m[1]}" is awarded in ${file} but is not in data_achievements.js`);
    }
    // The old three-argument form would silently pass its own text again.
    for (const m of src.matchAll(/unlockAchievement\(\s*'[^']+'\s*,/g))
      err(`[achievements] ${file}: unlockAchievement with more than the id - title and text live in data_achievements.js`);
  }
  for (const a of DB.achievements ?? []) {
    if (a.toast && a.toast === a.desc)
      warn(`[achievements] "${a.id}": toast is word for word the same as desc - then the field can go`);
  }
}

/* ---------- 2d5) Item ids the engine names ---------- */
// The engine reaches into the backpack by literal id, and nothing held those
// literals against the stock. That is not theory: 'cable' was called 'kabel'
// until 6.0, the rename reached data_items.js and not the MacGyver tool set in
// engine_core, and the achievement was unreachable for four releases. It cost
// no error and no warning - the set simply never completed, and an achievement
// nobody earns looks exactly like an achievement nobody has earned YET.
//
// Two shapes carry these ids, and both are read as text, like 2d2 above:
//   i.id === 'x' / id === 'x'   a single item, compared straight
//   const set = ['a', 'b'] ...  an item SET, entries compared through a loop
// An id that is neither an item nor an event is the typo this exists for -
// event ids are allowed because the same comparison shape reads DB.party.
{
  const itemIds = new Set(Object.keys(DB.items ?? {}));
  const eventIds = new Set();
  for (const p of POOLS) for (const ev of DB[p] ?? []) if (ev.id) eventIds.add(ev.id);
  for (const ev of DB.emails ?? []) if (ev.id) eventIds.add(ev.id);

  const known = (id) => itemIds.has(id) || eventIds.has(id);

  for (const file of ['engine_core.js', 'engine_ui.js', 'engine_events.js', 'engine_week.js', 'engine_inventory.js']) {
    let src = '';
    try { src = readFileSync(new URL(`../src/engine/${file}`, import.meta.url), 'utf-8'); }
    catch { continue; }

    for (const m of src.matchAll(/\bid === '([a-z_0-9]+)'/g))
      if (!known(m[1]))
        err(`[engine/${file}] compares against id "${m[1]}", which is neither an item nor an event`);

    // An item SET: a const array of bare ids whose entries are compared to an
    // id just below it. Written this way once (the MacGyver tools); a second
    // one written the same way is picked up without touching this check.
    for (const m of src.matchAll(/const\s+(\w+)\s*=\s*\[((?:\s*'[a-z_0-9]+'\s*,?)+)\]\s*;/g)) {
      const [, name, body] = m;
      const after = src.slice(m.index, m.index + 400);
      if (!new RegExp(`\\b${name}\\b[\\s\\S]{0,200}?\\.id\\s*===`).test(after)) continue;
      for (const q of body.matchAll(/'([a-z_0-9]+)'/g))
        if (!itemIds.has(q[1]))
          err(`[engine/${file}] the item set "${name}" names "${q[1]}", which is not an item - the set can never complete`);
    }
  }
}

/* ---------- 2d3) The chronicle ---------- */
// The archive stores an id and a set of numbers; the words are here. A line
// asking for a placeholder the engine does not fill would print a literal
// brace into the book, and nobody reports a bug against flavour text.
{
  const VARS = new Set(['{rage}', '{fired}', '{survived}', '{streak}']);
  for (const [id, line] of Object.entries(DB.lore?.lines ?? {})) {
    if (typeof line !== 'string' || !line.trim()) { err(`[lore/${id}]: empty`); continue; }
    for (const ph of line.match(/\{[a-zA-Z]+\}/g) ?? [])
      if (!VARS.has(ph)) err(`[lore/${id}]: placeholder ${ph} is replaced by nobody`);
  }
  const years = new Set();
  for (const [i, ch] of (DB.lore?.chapters ?? []).entries()) {
    const ctx = `[lore/chapters[${i}]]`;
    if (!ch.year) { err(`${ctx}: year is missing - the view keys on it`); continue; }
    if (years.has(ch.year)) err(`${ctx}: year "${ch.year}" is duplicated - {#each} needs it unique`);
    years.add(ch.year);
    if (!ch.title) err(`${ctx}: title is missing`);
    if (!ch.paragraphs?.length) err(`${ctx} "${ch.year}": no paragraphs`);
  }
}

/* ---------- 2d4) The gala page ---------- */
// engine_core.recordGala() derives the finale from the event id
// (`party_finale_rage` -> `rage`) and looks the line up in lore.gala. Nothing
// on the way validates that join: an id it does not recognise falls back to
// 'standard', so a finale without its own page throws nothing and warns
// nothing - Mueller simply writes the wrong evening into the chronicle, and
// the only reader who could catch it is one who knows all five lines by
// heart. Same class as the loc check in section 9, and the same cure.
{
  const PREFIX = 'party_finale_';
  const finales = new Set(
    (DB.party ?? [])
      .map(ev => String(ev.id ?? ''))
      .filter(id => id.startsWith(PREFIX))
      .map(id => id.slice(PREFIX.length))
  );
  const pages = DB.lore?.gala ?? {};

  // The fallback itself. Every id recordGala() does not know lands on it, so
  // its absence would not be a missing page but a missing floor.
  if (!pages.standard)
    err(`[lore/gala]: "standard" is missing - it is the fallback recordGala() writes for every id it does not recognise`);

  for (const key of finales)
    if (!pages[key])
      err(`[lore/gala]: finale "${PREFIX}${key}" has no page - the chronicle quietly records the "standard" evening instead`);

  for (const [key, text] of Object.entries(pages)) {
    if (typeof text !== 'string' || !text.trim()) { err(`[lore/gala/${key}]: empty`); continue; }
    // 'standard' is exempt: it is reachable through the fallback even if no
    // event of that name exists.
    if (key !== 'standard' && !finales.has(key))
      err(`[lore/gala/${key}]: no finale "${PREFIX}${key}" leads here - the page is written and unreachable`);
  }
}

/* ---------- 2e) Intranet page bodies ---------- */
// Since 6.0 the static paragraphs of an intranet page live here rather than in
// its component (see data_intranet.js). The component only decides how a
// section looks, so a malformed page produces no error - it renders as an
// empty box, on a page most players open twice.
//
// Each page NAMES its shape rather than being guessed from its keys. The first
// version of this check inferred the shape from whichever content key it found,
// and had to be extended for every new page - three times, each time after the
// check had already wrongly rejected correct data. A declared kind fails the
// other way round: an unknown one is reported instead of quietly skipped.
/*
 * The six stations of the summer party. The list is here rather than in the
 * engine because the engine never needed it: engine_events filters
 * `ev.loc === loc` and takes whatever it is given.
 */
const PARTY_LOCS = new Set(['bar', 'buffet', 'dance', 'lounge', 'outside', 'toilet']);

const PAGE_TONES = new Set(['slate', 'red', 'blue', 'amber', 'purple']);
// Badge tones on the Wall of Deals. Mirrors TONES in IntranetSales.svelte -
// an unknown one there falls back to grey, which reads as a design choice
// rather than a mistake.
const DEAL_TONES = new Set(['signed', 'good', 'pilot', 'bad', 'dead']);
const LISTS = ['block', 'paragraphs', 'items'];

/** Which keys a page of each kind cannot do without. */
const PAGE_SHAPES = {
  sections:  ['title', 'sections'],
  interview: ['issues'],
  deals:     ['title', 'customerLabel', 'productLabel', 'deals'],
  header:    ['title'],
  panel:     ['facilityTitle', 'statusTitle', 'kpiTitle'],
  menu:      ['title', 'dayLabel', 'classicLabel', 'veggieLabel', 'menu', 'saturday'],
  records:   ['login', 'fileTitle', 'logout', 'sectionMaster', 'sectionDocuments',
              'sectionBehaviour', 'forms', 'titlesLabel', 'jobTitle', 'jobApply', 'jobLog', 'dealLog', ...HR_FILES, 'accounts']
};

/** Reports duplicates in a list of keys the view uses for {#each}. */
const uniqueBy = (list, pick, ctx, what) => {
  const seen = new Set();
  for (const [i, entry] of (list ?? []).entries()) {
    const key = pick(entry);
    if (!key) { err(`${ctx}[${i}]: ${what} is missing - the view keys on it`); continue; }
    if (seen.has(key)) err(`${ctx}[${i}]: ${what} "${key}" is duplicated - {#each} needs it unique`);
    seen.add(key);
  }
};

for (const [pageName, src] of Object.entries(DB.intranet ?? {})) {
  const page = src?.page;
  if (!page) continue;
  const ctx = `[intranet/${pageName}/page]`;

  if (!page.kind) { err(`${ctx}: kind is missing - the page has to announce its shape`); continue; }
  const required = PAGE_SHAPES[page.kind];
  if (!required) {
    err(`${ctx}: kind "${page.kind}" unbekannt. Erlaubt: ${Object.keys(PAGE_SHAPES).join(', ')}`);
    continue;
  }
  for (const key of required) if (!page[key]) err(`${ctx}: ${key} is missing (kind "${page.kind}")`);

  // Placeholders are filled in by the component. A typo shows up as a literal
  // brace on screen, which nobody reports as a bug.
  for (const ph of (page.versionLine ?? '').match(/\{[a-zA-Z]+\}/g) ?? [])
    if (!['{version}', '{note}'].includes(ph))
      err(`${ctx}: placeholder ${ph} in versionLine is replaced by nobody`);

  if (page.kind === 'sections') {
    uniqueBy(page.sections, s => s.title, `${ctx} sections`, 'title');
    for (const [i, sec] of (page.sections ?? []).entries()) {
      const sctx = `${ctx} sections[${i}] "${sec.title ?? '?'}"`;
      if (sec.tone && !PAGE_TONES.has(sec.tone))
        err(`${sctx}: tone "${sec.tone}" is unknown - the view falls back on slate without a word`);
      if (!LISTS.some(k => sec[k]?.length))
        err(`${sctx}: neither block, paragraphs nor items - it would stay empty`);
      for (const k of LISTS)
        if (sec[k] && !Array.isArray(sec[k])) err(`${sctx}: ${k} has to be a list`);
      if (sec.lead && !sec.items?.length)
        warn(`${sctx}: a lead with no items - the introduction leads nowhere`);
    }

  } else if (page.kind === 'interview') {
    uniqueBy(page.issues, x => x.id, `${ctx} issues`, 'id');
    for (const issue of page.issues ?? []) {
      const ictx = `${ctx} "${issue.id}"`;
      for (const key of ['badge', 'headline', 'standfirst', 'interviewer', 'who', 'speaker', 'turns', 'editorNote'])
        if (!issue[key]) err(`${ictx}: ${key} is missing`);
      // Who is asked decides what may be asked beside the printed questions.
      const asked = ASKED_TOO[issue.who];
      if (!asked) { err(`${ictx}: nobody asks "${issue.who}" (ASKED_TOO in engine/portal.js)`); continue; }
      for (const key of new Set(Object.values(ASKED_TOO).flat())) if (issue[key] && !asked.includes(key)) err(`${ictx}: ${key} is written and never asked (ASKED_TOO)`);
      // The extra question stands between the printed ones, under the same key.
      const extras = asked.map(k => ({ q: issue[k]?.question, a: issue[k]?.answer, k }));
      for (const extra of extras) uniqueBy([...(issue.turns ?? []), extra], t => t.q, `${ictx} turns with ${extra.k}`, 'Frage');
      for (const turn of [...(issue.turns ?? []), ...extras]) {
        if (!turn.a) err(`${ictx} "${turn.q}": the answer is missing`);
        // q is plain text, a goes through {@html}. Markup in the question would
        // be readable on screen instead of rendered.
        if (turn.q && /<[a-z][^>]*>/i.test(turn.q))
          err(`${ictx} "${turn.q}": markup in the question - it is printed as text`);
      }
      // The extra question is inserted before the last pair, so there has to be
      // one to insert it before.
      if ((issue.turns?.length ?? 0) < 2)
        err(`${ictx}: fewer than two pairs - the follow-up question would have no room`);
    }

  } else if (page.kind === 'deals') {
    uniqueBy(page.deals, d => d.customer, `${ctx} deals`, 'Kunde');
    for (const [i, deal] of (page.deals ?? []).entries()) {
      const dctx = `${ctx} deals[${i}] "${deal.customer ?? '?'}"`;
      if (!deal.tone) err(`${dctx}: tone is missing - the badge would stay grey`);
      else if (!DEAL_TONES.has(deal.tone))
        err(`${dctx}: tone "${deal.tone}" is unknown - the view falls back on grey without a word`);
      if (!deal.rows?.length) err(`${dctx}: no rows`);
      uniqueBy(deal.rows, r => r.label, `${dctx} rows`, 'Zeilentitel');
      if (!PAGE_PICS.includes(deal.pic)) err(`${dctx}: picture "${deal.pic}" is not in PAGE_PICS`);
    }
    // The deals that travel (8.3): a word of his for each of the three answers,
    // and what each of them leads to. A tone missing here is a grey badge.
    uniqueBy(src.pool, d => d.id, `[intranet/${pageName}] pool`, 'id');
    for (const deal of src.pool ?? []) {
      const dctx = `[intranet/${pageName}] pool "${deal.id}"`;
      for (const key of ['customer', 'product', 'promise', 'note', 'ask', 'pilot']) if (!deal[key]) err(`${dctx}: ${key} is missing`);
      if (!PAGE_PICS.includes(deal.pic)) err(`${dctx}: picture "${deal.pic}" is not in PAGE_PICS`);
      for (const answer of CLEARANCES) {
        const out = deal.out?.[answer];
        if (!deal.re?.[answer]) err(`${dctx}: Markus has no reply to "${answer}"`);
        if (!out?.badge || !out.text) err(`${dctx}: "${answer}" leads nowhere`);
        else if (!DEAL_TONES.has(out.tone)) err(`${dctx}: tone "${out.tone}" is unknown - the view falls back on grey without a word`);
      }
      // one of the three always being the good one would be a rule to learn once
      if (CLEARANCES.every(answer => deal.out?.[answer]?.tone === 'good')) warn(`${dctx}: ends well whatever he says`);
    }
    for (const answer of CLEARANCES) for (const key of ['clear', 'said', 'saidLong']) if (!page[key]?.[answer]) err(`${ctx}: ${key}.${answer} is missing`);
    if (!page.saidLong?.none) err(`${ctx}: saidLong.none is missing - it stands on every deal he said nothing to`);
    const best = Object.fromEntries(CLEARANCES.map(a => [a, (src.pool ?? []).filter(d => d.out?.[a]?.tone === 'good').length]));
    for (const answer of CLEARANCES) if (best[answer] * 2 > (src.pool ?? []).length) warn(`${ctx}: "${answer}" ends well in ${best[answer]} of ${src.pool.length} deals - that is an answer to learn once`);

  } else if (page.kind === 'header') {
    if (page.signoff && !Array.isArray(page.signoff))
      err(`${ctx}: signoff has to be a list - one entry per line`);

  } else if (page.kind === 'panel') {
    if (page.incidentLabel && !Array.isArray(page.incidentLabel))
      err(`${ctx}: incidentLabel has to be a list - one entry per line`);
    uniqueBy(src.welcome, w => w.title, `[intranet/${pageName}] welcome`, 'title');
    for (const w of src.welcome ?? [{}]) if (!w.text) err(`[intranet/${pageName}] welcome "${w.title}": no text`);
    uniqueBy(src.facility, f => f, `[intranet/${pageName}] facility`, 'text');
    if (!src.welcome?.length || !src.facility?.length) err(`[intranet/${pageName}]: the start page has nothing to say before the first article`);

  } else if (page.kind === 'records') {
    for (const key of ['title', 'subtitle', 'userLabel', 'passLabel', 'denied', 'submit'])
      if (!page.login?.[key]) err(`${ctx}: login.${key} is missing`);

    // Three records are fixed here; Müller's is assembled in the component
    // from the archive and only contributes labels.
    for (const who of HR_FILES.filter(id => id !== 'mueller')) {
      const rec = page[who] ?? {};
      for (const key of ['recordId', 'pic', 'name', 'role', 'status'])
        if (!rec[key]) err(`${ctx} ${who}: ${key} is missing`);
      for (const pic of [rec.pic, ...(rec.documents ?? []).map(d => d.pic)])
        if (!existsSync(new URL(`../public/assets/img/motifs/${pic}.svg`, import.meta.url))) err(`${ctx} ${who}: there is no drawing "${pic}"`);
      uniqueBy(rec.master, r => r.label, `${ctx} ${who}.master`, 'Feldname');
      uniqueBy(rec.documents, d => d.id, `${ctx} ${who}.documents`, 'id');
      uniqueBy(rec.notes, n => n.title, `${ctx} ${who}.notes`, 'Titel');
      for (const [i, row] of (rec.master ?? []).entries())
        if (!row.value && !row.lines?.length)
          err(`${ctx} ${who}.master[${i}] "${row.label}": neither value nor lines - it would stay empty`);
      for (const [i, note] of (rec.notes ?? []).entries())
        if (note.tone && !['good', 'bad', 'neutral'].includes(note.tone))
          err(`${ctx} ${who}.notes[${i}]: tone "${note.tone}" unbekannt`);
    }
    // The jobs in the house: another one every day, and his application answered.
    uniqueBy(src.jobs, j => j.id, `[intranet/${pageName}] jobs`, 'id');
    uniqueBy(src.jobs, j => j.title, `[intranet/${pageName}] jobs`, 'title');
    for (const job of src.jobs ?? []) for (const key of ['dept', 'text', 'r']) if (!job[key]) err(`[intranet/${pageName}] jobs "${job.id}": ${key} is missing`);
    // {n} and {day} are filled in by intranet_pages.formsOf().
    for (const [key, ph] of [['name', '{n}'], ['intro', '{day}']]) if (!page.forms?.[key]?.includes(ph)) err(`${ctx}: forms.${key} needs ${ph}`);

    /* The user names are DISCOVERED, never handed out by the interface, and
       neither the linter for one tree nor the parity check between the two
       would notice if a name stopped matching where the player reads it:
         - j_schnoesel comes over the news ticker and in the onboarding mail
         - the second name is read off the support line under Schnösel's record
         - Stefan's address stands in Chantal's post about him (8.3)
         - Dr. Wichtig's stands in Stefan's file and in his own interview
       Rename the player, translate one of those texts, and the record simply
       stops opening. No error, no crash, a page that says "Zugriff verweigert"
       forever. This is the one thing in here that is worth a hard failure. */
    const findable = (name, own) => {
      const inTicker = (DB.newsTicker ?? []).some(line => String(line).includes(name));
      const inMails  = (DB.emails ?? []).some(m => `${m.body ?? ''}${m.subj ?? ''}`.includes(name));
      const inRecord = `${page.support ?? ''}${src.support ?? ''}`.includes(name);
      const inPosts  = JSON.stringify([DB.intranet.chantal, DB.intranet.vision]).includes(name);
      const inFiles  = HR_FILES.some(who => who !== own && JSON.stringify(page[who] ?? '').includes(name));
      return inTicker || inMails || inRecord || inPosts || inFiles;
    };
    if (HR_FILES.some(who => !(page.accounts ?? []).some(a => a.record === who))) err(`${ctx}: a file without an account - ach_files can never be had`);
    for (const [i, acc] of (page.accounts ?? []).entries()) {
      if (!acc.user || !acc.record) { err(`${ctx} accounts[${i}]: user and record are required`); continue; }
      if (acc.user !== acc.user.toLowerCase())
        err(`${ctx} accounts[${i}]: "${acc.user}" - the login compares in lower case`);
      if (!page[acc.record])
        err(`${ctx} accounts[${i}]: record "${acc.record}" does not exist on this page`);
      if (!findable(acc.user, acc.record))
        err(`${ctx} accounts[${i}]: "${acc.user}" appears neither in the ticker, a mail, the support line, a post, an interview nor another file - the player can read the name off nowhere`);
    }

    // The career notes: {count} is replaced by the engine, nothing else is.
    for (const [key, note] of Object.entries(src.careerNotes ?? {})) {
      const nctx = `[intranet/${pageName}] careerNotes.${key}`;
      if (!note.title || !note.text) err(`${nctx}: title and text are required`);
      if (note.tone && !['good', 'bad', 'neutral'].includes(note.tone))
        err(`${nctx}: tone "${note.tone}" unbekannt`);
      for (const ph of `${note.title}${note.text}`.match(/\{[a-zA-Z]+\}/g) ?? [])
        if (ph !== '{count}') err(`${nctx}: placeholder ${ph} is replaced by nobody`);
    }

    // {month} is replaced by the component. Anything else stays on screen.
    for (const ph of (page.mueller?.statusTemplate ?? '').match(/\{[a-zA-Z]+\}/g) ?? [])
      if (ph !== '{month}') err(`${ctx} mueller: placeholder ${ph} is replaced by nobody`);

  } else if (page.kind === 'menu') {
    // The id, not the day name: the canteen matches today against it,
    // and it is the same in both trees.
    uniqueBy(page.menu, r => r.id, `${ctx} menu`, 'id');
    for (const row of [...(page.menu ?? []), page.saturday].filter(Boolean)) {
      for (const slot of ['classic', 'veggie']) {
        if (!row[slot]?.name) err(`${ctx} "${row.day ?? '?'}": ${slot}.name is missing - the row would stay empty`);
      }
    }
    // The mottos change what is said about the dishes, never the dishes:
    // GlobalCorp FM reads those out by the weekday, and the spots are recorded.
    uniqueBy(page.mottos, m => m.id, `${ctx} mottos`, 'id');
    for (const motto of page.mottos ?? []) {
      if (!motto.lead) err(`${ctx} motto "${motto.id}": no lead`);
      if (Object.keys(motto.notes ?? {}).join() !== page.menu.map(r => r.id).join()) err(`${ctx} motto "${motto.id}": needs a line for each of the five days, in their order`);
      for (const [day, notes] of Object.entries(motto.notes ?? {})) if (notes?.length !== 2 || !notes.every(Boolean)) err(`${ctx} motto "${motto.id}" ${day}: needs a line for each of the two dishes`);
    }
  }
}

/* ---------- 3) Emails ---------- */
// blockStory names a flag after which the event or mail no longer comes
// (engine_events.storyGateOpen). A flag nobody sets is a block that never
// closes, the same dead letter as a reqStory nobody sets, so it goes on the
// same list; and the event's own reqStory would lock it for good.
function blockCheck(ev, ctx) {
  if (ev.blockStory == null) return;
  if (typeof ev.blockStory !== 'string') return err(`${ctx}: blockStory must be one flag name`);
  if (ev.blockStory === ev.reqStory) err(`${ctx}: blockStory and reqStory name the same flag "${ev.blockStory}" - the event can never come`);
  (flagsReq.get(ev.blockStory) ?? flagsReq.set(ev.blockStory, []).get(ev.blockStory)).push(`${ctx} (blockStory)`);
}
const mailIdSeen = new Map();
const subjSeen = new Map();
for (const e of DB.emails) {
  const ctx = `[emails/${e.id ?? e.subj}]`;
  if (!e.id) err(`${ctx}: no id - usedEmails uses the id as its key!`);
  else mailIdSeen.set(e.id, (mailIdSeen.get(e.id) ?? 0) + 1);
  if (!e.subj) err(`${ctx}: no subj - the mail would have no subject in the inbox`);
  else subjSeen.set(e.subj, (subjSeen.get(e.subj) ?? 0) + 1);
  blockCheck(e, ctx);
  for (const o of e.opts ?? []) {
    checkOpt(o, ctx);
    if (o.next) noteFlag(o.next, ctx);
    if (o.nextEmail && !DB.emails.some(x => x.id === o.nextEmail)) err(`${ctx}: nextEmail "${o.nextEmail}" does not exist`);
  }
}
for (const [id, c] of mailIdSeen) if (c > 1) err(`duplicate mail id "${id}" (${c}x) - usedEmails blocks both, nextEmail hits the wrong one`);
for (const [s, c] of subjSeen) if (c > 1) warn(`duplicate mail subject "${s}" (${c}x) - only cosmetic, but in the game it reads as the same mail`);

/* ---------- 3b) Flags the engine raises itself ---------- */
// The vending machine notes each take in archive.seenFlags for the knowledge
// entry 'vending'. No event sets those flags, so without this 6d would call
// every one of its notes dead. Read as text, like VENDING_TAKES in section 12,
// which also holds the list against the takes and the notes.
const vendingFlags = new Map();
{
  const src = readFileSync('src/engine/engine_vending.js', 'utf8');
  const listed = src.match(/const VENDING_FLAGS = \{([^}]*)\}/);
  if (!listed) err('[vending]: VENDING_FLAGS not found in engine_vending.js - the knowledge notes cannot be checked');
  else for (const [, take, flag] of listed[1].matchAll(/([a-z0-9]+):\s*'([a-z_0-9]+)'/g)) {
    vendingFlags.set(take, flag);
    noteFlag(flag, 'engine/engine_vending.js');
  }
}

/* ---------- 4) Dead story flags ---------- */
for (const [flag, ctxs] of flagsReq) {
  if (!flagsSet.has(flag)) err(`story flag "${flag}" is NEVER set but required by ${ctxs.join(', ')} -> dead content`);
}

// The ENGINE asks for flags too, and its literals used to be checked by
// nobody: composeChronicleLine() shipped asking for path_doku_todo and
// path_doku_start - flags that never existed in any tree (the event is CALLED
// srv_doku_todo) - so the doku chronicle line was unreachable from the day it
// was written, at 0 errors and 0 warnings. Same class as the MacGyver tool
// set in 2d5. Read as text like 2d2 and 2d5. `flags[...]` is the one shape
// that carries a flag literal today; the hasStoryFlag(...) pattern below is
// there for the helper the engine may grow - it guards nothing yet.
{
  for (const file of ['engine_core.js', 'engine_ui.js', 'engine_events.js', 'engine_week.js', 'engine_diary.js']) {
    let src = '';
    try { src = readFileSync(new URL(`../src/engine/${file}`, import.meta.url), 'utf-8'); }
    catch { continue; }
    const seen = new Set();
    for (const m of [...src.matchAll(/flags\[\s*'([a-z_0-9]+)'\s*\]/g),
                     ...src.matchAll(/hasStoryFlag\(\s*'([a-z_0-9]+)'/g)]) {
      if (seen.has(m[1])) continue;
      seen.add(m[1]);
      if (!flagsSet.has(m[1]))
        err(`[engine/${file}] asks for story flag "${m[1]}", which nothing in the data ever sets - the branch is dead`);
    }
  }
}

/* ---------- 4b) Orphaned flags: set, but required by nobody ---------- */
// A flag nobody requires is a dead end: the player made a decision that
// leads nowhere. Usually a renamed follow-up event or one that never got
// written.
//
// Some flags are consumed by the engine itself rather than by another event —
// 'party_hub' jumps back to the party hub, 'path_cake_drunk' starts the drunk
// timer. Rather than maintaining an exception list, scan the engine sources for
// the literal flag name; anything that appears there is in use.
const engineSource = ['src/engine.js', 'src/tutorial.js']
    .concat(readdirSync('src/engine').map(f => 'src/engine/' + f))
    .map(f => readFileSync(f, 'utf8'))
    .join('\n');

// The compendium consumes flags too: a note can hang on one.
const compFlags = new Set();
for (const e of DB.compendium ?? [])
  for (const n of e.notes ?? []) if (n.flag) compFlags.add(n.flag);

for (const [flag, wheres] of flagsSetWhere) {
    if (flagsReq.has(flag)) continue;
    if (compFlags.has(flag)) continue;
    if (engineSource.includes(`'${flag}'`) || engineSource.includes(`"${flag}"`)) continue;
    const list = wheres.length > 3 ? `${wheres.slice(0, 3).join(', ')} … (+${wheres.length - 3})` : wheres.join(', ');
    warn(`story flag "${flag}" is set but required by no event -> dead end (${list})`);
}

/* ---------- 4b2) One flag, one story ---------- */
// Two stories that raise the same flag open each other's sequels: whoever
// looked for the owner of a sandwich was told off for rummaging in HR, and
// whoever cut the cake at reception met the man from the Amsterdam one. Four
// flags did that up to 8.0. Two answers of one event may share a flag, and so
// may several scenes with ONE sequel.
{
    const shared = new Set([
        'srv_marder_meldung',   // two ways to report the same marten
        'prince_active'         // the prince's mails, his calls and his card are one story
    ]);
    const event = (where) => where.replace(/[!].*$/, '');
    for (const [flag, wheres] of flagsSetWhere) {
        const by = new Set(wheres.map(event)), then = new Set(flagsReq.get(flag) ?? []);
        if (by.size > 1 && then.size > 1 && !shared.has(flag))
            warn(`story flag "${flag}" is raised by ${[...by].join(' and ')} and opens ${[...then].join(' and ')} - one flag per story, or name it in the list of shared ones`);
    }
}

/* ---------- 4c) Text quality ---------- */
const PLACEHOLDER = /\b(TODO|TBD|FIXME|XXX|Lorem ipsum|Platzhalter)\b/i;

const checkText = (ctx, field, txt) => {
    if (typeof txt !== 'string') return;

    if (txt !== txt.trim())        warn(`${ctx} ${field}: a leading or trailing space`);
    if (/ {2,}/.test(txt))         warn(`${ctx} ${field}: a double space`);
    if (PLACEHOLDER.test(txt))     err (`${ctx} ${field}: a placeholder in the text`);

    const t = txt.trim();
    if (t.length === 0) { err(`${ctx} ${field}: empty text`); return; }

    // Markup in fields that are rendered as plain text.
    // Event and mail texts go through EventView/EmailView, which split them on
    // \n and print them as text - a <br> in there is not a line break, it is
    // four characters the player gets to read. Only the bulletin board, the
    // intranet, the tutorial and the morning moods go through {@html}, and
    // none of them passes through here.
    const markup = t.match(/<\/?(br|b|i|u|p|em|strong|span|div|ul|ol|li|h[1-6])\b[^>]*>/i);
    if (markup) err(`${ctx} ${field}: markup "${markup[0]}" in a field that is printed as plain text - use \\n for a paragraph break`);

    // First-order quotes are single throughout the game: 'so'. Double
    // ones belong inside a quote within a quote. A text with double
    // quotes and no single ones is therefore always first order and
    // departs from the house rule. 96% of the texts follow it; the
    // exceptions grew where a file was single quoted in the source and
    // typing " inside the text was simply the more convenient key.
    if (t.includes('"') && !t.includes("'"))
        warn(`${ctx} ${field}: double quotation marks at the first level - game text uses 'these', double ones only when nested`);

    // Two dots are neither a full stop nor an ellipsis, they are a typo.
    if (/(?<!\.)\.\.(?!\.)/.test(t)) warn(`${ctx} ${field}: a double full stop (".." instead of "..." or ".")`);

    // Only prose gets a length check. Button labels are supposed to be terse
    // ("Auflegen.", "Ignorieren") and would otherwise drown the report.
    const isProse = /\.(r|txt|text|body)$|^(text|body)$/.test(field) || field.endsWith('.text');
    // CMD: values are control commands for the engine (open the intranet or
    // the bulletin board), not sentences - they are meant to be short.
    const isCommand = /^CMD:[A-Z_]+$/.test(t);
    if (isProse && !isCommand && t.length < 20) info(`${ctx} ${field}: very short ("${t}")`);

    // Unbalanced quotation marks suggest a truncated sentence
    for (const q of ['"', '„', '»']) {
        const close = { '"': '"', '„': '“', '»': '«' }[q];
        const open  = (t.match(new RegExp(q === '"' ? '"' : q, 'g')) || []).length;
        const shut  = q === '"' ? open : (t.match(new RegExp(close, 'g')) || []).length;
        if (q === '"' ? open % 2 !== 0 : open !== shut) {
            warn(`${ctx} ${field}: unpaired quotation marks (${q})`);
            break;
        }
    }
};

// Collect result texts to find duplicates
const resultTexts = new Map();
const noteText = (ctx, field, txt) => {
    checkText(ctx, field, txt);
    if (typeof txt !== 'string') return;
    const key = txt.trim();
    // Short lines are allowed to repeat: "E-Mail kommentarlos gelöscht." is the
    // standard delete action and appears in over a hundred mails by design.
    // Only long, distinctive prose showing up twice is worth a look.
    if (key.length < 60) return;
    if (!resultTexts.has(key)) resultTexts.set(key, []);
    resultTexts.get(key).push(ctx);
};

for (const p of POOLS) {
    for (const ev of DB[p]) {
        const ctx = `[${p}/${ev.id}]`;
        checkText(ctx, 'title', ev.title);
        checkText(ctx, 'text', ev.text);
        (ev.opts ?? []).forEach((o, i) => {
            checkText(ctx, `opts[${i}].t`, o.t);
            noteText(ctx, `opts[${i}].r`, o.r);
        });
        for (const [nid, n] of Object.entries(ev.nodes ?? {})) {
            checkText(ctx, `nodes.${nid}.text`, n.text);
            (n.msgs ?? []).forEach((l, i) => checkText(ctx, `nodes.${nid}.msgs[${i}]`, lineWords(l)));
            (n.opts ?? []).forEach((o, i) => checkText(ctx, `nodes.${nid}.opts[${i}].t`, o.t));
        }
        for (const [rid, r] of Object.entries(ev.results ?? {})) {
            noteText(ctx, `results.${rid}.txt`, r.txt);
            (r.msgs ?? []).forEach((l, i) => checkText(ctx, `results.${rid}.msgs[${i}]`, lineWords(l)));
        }
    }
}
for (const e of DB.emails) {
    const ctx = `[emails/${e.id ?? e.subj}]`;
    checkText(ctx, 'subj', e.subj);
    checkText(ctx, 'body', e.body);
    (e.opts ?? []).forEach((o, i) => {
        checkText(ctx, `opts[${i}].t`, o.t);
        noteText(ctx, `opts[${i}].r`, o.r);
    });
}
for (const [txt, ctxs] of resultTexts) {
    const unique = [...new Set(ctxs)];
    if (unique.length < 2) continue;   // twice inside one event is usually fine
    warn(`Identischer Ergebnistext in ${ctxs.length} Optionen (${unique.join(', ')}): "${txt.slice(0, 55)}…"`);
}

/* ---------- 5) Escaping risks in the inline onclick ---------- */
for (const p of POOLS) {
  for (const ev of DB[p]) {
    for (const o of ev.opts ?? []) {
      if (typeof o.r !== 'string') continue;
      // components/ResultView.svelte renders result texts as plain text, so
      // "&" is entirely harmless in them (it used to warn, which became a
      // false alarm with the Svelte rewrite). Markup, on the other hand, is
      // pointless: it would appear literally in the terminal. URLs need no
      // markup either, the component handles those itself.
      // Quest items are trophies: lootable only, never a requirement. Using
      // one as a condition locks the option for everyone who has not played
      // the matching reputation strand.
      for (const key of ['req', 'rem'])
        if (o[key] && DB.items[o[key]]?.quest)
          err(`[${p}/${ev.id}] opt.${key} demands the quest item "${o[key]}" - trophies can only be looted`);
      if (o.r.includes('\\')) warn(`[${p}/${ev.id}] opt.r contains a backslash`);
      if (/<[a-zA-Z/]/.test(o.r)) err(`[${p}/${ev.id}] opt.r contains an HTML tag - result texts are printed as plain text, so the markup would show`);
    }
  }
}

/* ---------- 6) Orphaned items ---------- */
const used = new Set();
const collect = o => ['loot', 'req', 'rem'].forEach(k => o[k] && used.add(o[k]));
for (const p of POOLS) for (const ev of DB[p]) {
  (ev.opts ?? []).forEach(collect);
  Object.values(ev.nodes ?? {}).forEach(n => (n.opts ?? []).forEach(collect));
  Object.values(ev.results ?? {}).forEach(collect);
}
DB.emails.forEach(e => (e.opts ?? []).forEach(collect));
for (const id of itemIds) if (!used.has(id)) info(`item "${id}" (${DB.items[id].name}) is awarded or demanded by no event`);

/* ---------- 6b) Usable items ---------- */
// `use` is what makes an item usable: it drives the backpack buttons, the
// confirm dialog and the effect. An incomplete block therefore shows up as a
// button that opens a dialog saying nothing and does nothing.
// b/rep (v5.0) carry the COST of trade-off items, wait is the cooling-down
// line each item phrases for itself.
const USE_FIELDS = ['l', 'a', 'b', 'rep', 'desc', 'warn', 'log', 'color', 'cooldown', 'wait'];
for (const id of itemIds) {
  const item = DB.items[id];
  const use = item.use;
  if (!use) continue;
  const ctx = `Item "${id}"`;

  for (const k of ['desc', 'warn', 'log', 'color'])
    if (!use[k]) err(`${ctx}: use.${k} is missing - without it the dialog or the log stays empty`);

  for (const k of Object.keys(use))
    if (!USE_FIELDS.includes(k)) err(`${ctx}: use.${k} is not a known field`);

  // A trade-off item pays with reputation. Unlike an event choice it can be
  // triggered again and again, so the ceiling here is tighter than the ±5
  // of an event - and a permanent one without a cooldown has no ceiling.
  if (use.rep) {
    for (const [n, v] of Object.entries(use.rep)) {
      if (!charNames.has(n)) err(`${ctx}: use.rep character "${n}" is not in DB.chars`);
      if (Math.abs(v) > 5) warn(`${ctx}: use.rep ${n}:${v} - an item can be used again and again, so at most ±5 here`);
    }
  }
  if (item.keep && !use.cooldown && (use.b || use.rep || use.l > 0))
    err(`${ctx}: an item that stays and has a cost (use.b/use.rep/a positive use.l) needs a cooldown - otherwise it can be triggered any number of times`);

  // Using an item relieves: aggro or laziness goes down. Since 6.3 laziness
  // may also be the PRICE, but only next to relief in aggro - the orgone tray
  // calms you and keeps you sitting. Aggro never goes up by an item.
  if (!(use.a < 0) && !(use.l < 0))
    err(`${ctx}: use with no relief - a or l has to go down`);
  if (use.a !== undefined && !(use.a < 0))
    err(`${ctx}: use.a has to be negative (an item never raises aggro), it is ${use.a}`);
  if (use.l !== undefined && use.l >= 0 && !(use.a < 0))
    err(`${ctx}: use.l ${use.l} is a price only next to relief in aggro - without it the item does nothing good`);

  if (use.cooldown && !item.keep)
    err(`${ctx}: use.cooldown without keep - what is consumed needs no waiting time`);

  if (item.keep && !use.cooldown)
    err(`${ctx}: keep without use.cooldown - it could be used without limit`);

  if (item.quest)
    err(`${ctx}: quest items are trophies and may not have a use`);
}

/* ---------- 6c) Passive items ---------- */
// `passive` fires on its own when an event opens, so a typo here is silent
// twice over: no button is missing, nothing throws, the effect simply never
// happens. onChar is checked against DB.chars for the same reason event
// chars are.
const PASSIVE_FIELDS = ['onChar', 'l', 'a', 'b', 'log', 'color'];
for (const id of itemIds) {
  const item = DB.items[id];
  const pas = item.passive;
  if (!pas) continue;
  const ctx = `Item "${id}"`;

  for (const k of Object.keys(pas))
    if (!PASSIVE_FIELDS.includes(k)) err(`${ctx}: passive.${k} is not a known field`);

  if (!pas.onChar) err(`${ctx}: passive without onChar - an effect with no trigger never fires`);
  else if (!charNames.has(pas.onChar)) err(`${ctx}: passive.onChar "${pas.onChar}" is not in DB.chars`);

  if (!pas.log) err(`${ctx}: passive without log - a figure that appears without a click otherwise looks like a fault`);
  if (!pas.a && !pas.l && !pas.b) err(`${ctx}: passive with no effect - l, a or b has to be set`);
  if (!item.keep) err(`${ctx}: passive without keep - a consumable cannot have a lasting effect`);
  if (item.quest) err(`${ctx}: quest items are trophies and may not have a passive`);

  // The player never chooses to trigger it, so it may only ever help; a
  // passive penalty would be an invisible tax nobody can avoid.
  for (const k of ['al', 'fl', 'cr'])
    if (pas[k] !== undefined && !(pas[k] < 0))
      err(`${ctx}: passive.${k} has to be negative - an effect without a decision must not hurt, it is ${pas[k]}`);
  for (const k of ['al', 'fl', 'cr'])
    if (typeof pas[k] === 'number' && Math.abs(pas[k]) > 10)
      warn(`${ctx}: passive.${k} ${pas[k]} - it applies on EVERY appearance of the character, so at most -10`);
}

/* ---------- 6d) Compendium ---------- */
// Every trigger here fails silently when wrong: a typo in an id or a flag
// does not throw, the note simply never shows up. Both sides are therefore
// checked against what exists - idMap holds every event id in the game,
// flagsSetWhere every flag an event raises.
{
  // A compendium note may cite a mail as well as an event - mails are not part
  // of POOLS, so idMap alone would reject every one of them.
  const mailIds = new Set((DB.emails ?? []).map(m => m.id));
  const isSource = (id) => idMap.has(id) || mailIds.has(id);

  const FIELDS = ['id', 'cat', 'name', 'role', 'summary', 'seen', 'notes'];
  const NOTE_FIELDS = ['seen', 'flag', 'text'];
  const ids = new Set();
  for (const e of DB.compendium ?? []) {
    const ctx = `compendium "${e.id ?? '?'}"`;
    for (const k of Object.keys(e))
      if (!FIELDS.includes(k)) err(`${ctx}: ${k} is not a known field`);
    if (!e.id || !e.name || !e.role || !e.summary) err(`${ctx}: id, name, role and summary are required`);
    // The view groups and colours by category, so an unknown one would show up
    // in no tab at all - invisible, without anything failing.
    if (!['team', 'person', 'place', 'matter'].includes(e.cat))
      err(`${ctx}: cat "${e.cat}" is unknown - team, person, place, matter are allowed`);
    if (ids.has(e.id)) err(`${ctx}: duplicate id`);
    ids.add(e.id);

    if (!(e.seen ?? []).length) err(`${ctx}: with no seen the entry is never unlocked`);
    for (const id of e.seen ?? [])
      if (!isSource(id)) err(`${ctx}: seen "${id}" is neither an event nor a mail`);

    const notes = e.notes ?? [];
    if (notes.length < 3) warn(`${ctx}: only ${notes.length} notes - under three an entry feels thin`);
    // An entry may hold as many notes as it has distinct scenes to draw on,
    // plus one for the pattern that emerges across them. This ties the length
    // to the evidence rather than to a category: the colleagues and the big
    // rooms earn eight, a walk-on with two appearances does not. Eight is the
    // hard ceiling either way - beyond that a page stops being read.
    const sourceIds = new Set([...(e.seen ?? []), ...notes.map(n => n.flag ?? n.seen)]).size;
    const maxNotes = Math.min(8, Math.max(3, sourceIds));
    if (notes.length > maxNotes)
      warn(`${ctx}: ${notes.length} notes for ${sourceIds} sources - at most ${maxNotes}, or it is invention rather than observation`);

    const noteTexts = new Set();
    for (const [i, n] of notes.entries()) {
      const nctx = `${ctx} notes[${i}]`;
      for (const k of Object.keys(n))
        if (!NOTE_FIELDS.includes(k)) err(`${nctx}: ${k} is not a known field`);
      if (!n.text) err(`${nctx}: without text`);
      if (!n.seen && !n.flag) err(`${nctx}: with no trigger (seen or flag) the note never appears`);
      if (n.seen && n.flag) err(`${nctx}: seen and flag together - one trigger is enough`);
      if (n.seen && !isSource(n.seen)) err(`${nctx}: seen "${n.seen}" is neither an event nor a mail`);
      if (n.flag && !flagsSetWhere.has(n.flag)) err(`${nctx}: flag "${n.flag}" is set by no event`);
      if (n.text && noteTexts.has(n.text)) err(`${nctx}: the note text is duplicated`);
      if (n.text) noteTexts.add(n.text);
    }
  }
}

/* ---------- 7) Mail convention: the delete option ---------- */
// The delete option must carry ignoreEmail: true and sit at the BOTTOM of
// the list. Chain follow-ups without any delete option are fine by design.
//
// The label is read in BOTH languages, mirrored like BOILERPLATE in
// report-prose: the flag is the identifier the game compares on, but the one
// thing this rule exists to catch - a delete option whose flag is MISSING -
// can only be recognised by its label. Until 6.1 the pattern knew the German
// label alone, so the English tree passed with a flag removed (proved by
// mutation on 19/08/2026: "✅ The data is clean" over a missing ignoreEmail).
// The two labels are the only forms in the stock, 149 each.
const DELETE_LABEL = /Löschen & Ignorieren|Delete & ignore/;
for (const ev of DB.emails) {
  const opts = ev.opts ?? [];
  opts.forEach((o, idx) => {
    const isDelete = DELETE_LABEL.test(o.t ?? '') || o.ignoreEmail;
    if (!isDelete) return;
    if (!o.ignoreEmail) err(`[emails/${ev.id}] delete option without ignoreEmail: true`);
    if (idx !== opts.length - 1) err(`[emails/${ev.id}] the delete option is not in last position`);
  });
}

/* ---------- 8) Orphaned invisible characters ---------- */
// Orphaned variation selectors / zero-width chars are invisible in the UI
// but break every pattern match (see the mail_leak_1 incident). U+FE0F is
// only legitimate directly after an emoji/symbol base character.
{
  const scan = (str, where) => {
    if (typeof str !== 'string') return;
    for (let i = 0; i < str.length; i++) {
      const cp = str.codePointAt(i);
      if (cp === 0x200B || cp === 0xFEFF)
        err(`[${where}] invisible character U+${cp.toString(16).toUpperCase()} at position ${i}`);
      if (cp === 0xFE0F) {
        const prev = i > 0 ? str.codePointAt(i - (str.charCodeAt(i - 1) >= 0xDC00 ? 2 : 1)) : 0;
        if (prev < 0x2000 || prev === 0xFE0F)
          err(`[${where}] orphaned variation selector U+FE0F at position ${i} ("${str.slice(0, 24)}…")`);
      }
    }
  };
  const walk = (obj, where) => {
    if (typeof obj === 'string') return scan(obj, where);
    if (Array.isArray(obj)) return obj.forEach(v => walk(v, where));
    if (obj && typeof obj === 'object') for (const v of Object.values(obj)) walk(v, where);
  };
  for (const p of POOLS) for (const ev of DB[p]) walk(ev, `${p}/${ev.id}`);
  DB.emails.forEach(ev => walk(ev, `emails/${ev.id}`));
}

/* ---------- 8b) No emoji in the narration ---------- */
// What the terminal tells is described, never drawn: 'hebst den Daumen', not a
// thumb glyph. The interface replaced its emoji with drawn icons, and an emoji
// in event prose is the one that stayed - in whatever the system font makes of
// it. Mails, phone chats and the intranet are typed by the people in them and
// keep theirs; `icon`, `emoji` and `img` are pictures, not prose.
{
  const PICTURE = /\p{Extended_Pictographic}/u;
  const NOT_PROSE = new Set(['icon', 'emoji', 'signoffEmoji', 'img']);
  const walk = (obj, where) => {
    if (typeof obj === 'string') {
      const hit = obj.match(PICTURE);
      if (hit) err(`[${where}] emoji ${hit[0]} in event prose - describe it instead ("${obj.slice(0, 40)}…")`);
      return;
    }
    if (Array.isArray(obj)) return obj.forEach(v => walk(v, where));
    if (obj && typeof obj === 'object')
      for (const [k, v] of Object.entries(obj)) if (!NOT_PROSE.has(k)) walk(v, where);
  };
  for (const p of POOLS) for (const ev of DB[p]) if (ev.kind !== 'phone') walk(ev, `${p}/${ev.id}`);
  // A mail's outcome is the narrator's too since 7.1 - the window shows it
  // once the mail is answered and it is read aloud. The letter around it is
  // the sender typing and keeps its emoji.
  for (const mail of DB.emails ?? []) {
    (mail.opts ?? []).forEach((opt, i) => {
      const hit = typeof opt.r === 'string' && opt.r.match(PICTURE);
      if (hit) err(`[emails/${mail.id}] emoji ${hit[0]} in the outcome of reply ${i + 1} - the narrator reads it; describe it instead ("${opt.r.slice(0, 40)}…")`);
    });
  }
}

/* ---------- 8c) A backslash in front of a quotation mark ---------- */
// Escaping one level too deep: `\\\"` in the source is a backslash AND a quote
// in the string, and the screen shows both. The German chronicle carried it in
// all ten paragraphs of the printed book, 30 times, from 6.0 to 7.1 - its
// English twin was escaped once and read correctly, so nothing compared them.
// No string in either tree needs a backslash before a quote; a path such as
// C:\Windows has none, and stays allowed.
{
  const walk = (obj, where) => {
    if (typeof obj === 'string') {
      const at = obj.search(/\\["']/);
      if (at >= 0) err(`[${where}] a backslash in front of a quotation mark is shown as it stands ("…${obj.slice(Math.max(0, at - 20), at + 20)}…")`);
      // Markdown is no markup here: **A38** stood on the screen with its stars.
      const stars = obj.match(/\*\*[^*]+\*\*/);
      if (stars) err(`[${where}] ${stars[0]} is shown with its stars - the texts know <strong>, no Markdown`);
      return;
    }
    if (Array.isArray(obj)) return obj.forEach((v, i) => walk(v, `${where}/${i}`));
    if (obj && typeof obj === 'object')
      for (const [k, v] of Object.entries(obj)) walk(v, `${where}/${k}`);
  };
  for (const [name, pool] of Object.entries(DB)) walk(pool, name);
}

/* ---------- 9) Unknown fields ---------- */
// The quietest bug in the data: a misspelt key parses fine, lints clean and is
// silently dropped at runtime - `ep` instead of `rep` cost one sidequest its
// whole reputation effect for two versions. The lists below are what the engine
// actually reads AT THAT PLACE, which is stricter than "the field exists
// somewhere": req/rem in a mail is never checked, and a node
// option only ever carries t/next - its m, rep or r would go nowhere, because a
// chain applies the values of the RESULT it ends in.
const EVENT_KEYS = {
  _common:    ['id', 'char', 'title', 'text', 'opts', 'startNode', 'nodes', 'results'],
  // blockStory only where every draw asks storyGateOpen for every event:
  // the reputation and lunch draws ask it for continuations alone, so a
  // block there would be quietly ignored on the events that need it
  bossfights: ['timer', 'fail', 'reqStory', 'reqStoryAge', 'blockStory'],   // gated in engine_events since 6.2.1; reqWeekDayMin deliberately not blessed yet
  calls:      ['reqStory', 'reqStoryAge', 'reqWeekDayMin', 'webOnly', 'blockStory', 'hours', 'due'],
  coffee:     ['reqStory', 'reqStoryAge', 'reqWeekDayMin', 'webOnly', 'blockStory', 'hours', 'due'],
  server:     ['reqStory', 'reqStoryAge', 'reqWeekDayMin', 'webOnly', 'blockStory', 'hours', 'due'],
  sidequests: ['reqStory', 'reqStoryAge', 'reqWeekDayMin', 'webOnly', 'kind', 'appName', 'blockStory', 'hours', 'due', 'theme'],
  // Deliberately WITHOUT reqStoryAge/reqWeekDayMin: the encounter pool is
  // reserved for the quest items, and those have to stay reachable. Every
  // filler chain added here lowers the chance of the item events being drawn
  // and can lock the gala behind an achievement that never completes. If the
  // pool is ever opened for multi-day stories, that decision belongs with
  // the quest-item design, not with a passing content wave.
  reputation: ['reqStory', 'reqRep'],
  party:      ['loc', 'textByProgress'],   // hub variants by progress (engine_core.reset)
  lunch:      ['reqStory', 'reqStoryAge', 'weekDay', 'due'],   // gated in engine_events.triggerLunch
  meetings:   ['startNodeGala'],   // alternative opening when tonight's gala fires (engine_week.triggerMeeting)
  tutorial:   ['type', 'step']
};
// t is the button text, r the result line; m minutes, l laziness, a aggro,
// b boss radar. Results used to accept min/fl/al/cr as second names for the
// four effects - an alias for events that no longer exist, used by not one
// place in the stock, dropped with the rename.
const OPT_KEYS      = ['t', 'r', 'd', 'm', 'l', 'a', 'b', 'rep', 'loot', 'req', 'rem', 'next', 'action'];
const NODE_KEYS     = ['text', 'opts', 'char'];
const CHAT_KEYS     = ['msgs', 'opts'];   // what the messages carry: 12l
const NODE_OPT_KEYS = ['t', 'next', 'req', 'rem', 'action'];
const RESULT_KEYS   = ['txt', 'd', 'm', 'l', 'a', 'b', 'rep', 'loot', 'rem', 'next'];
const CHAT_RESULT_KEYS = [...RESULT_KEYS, 'msgs'];
const FAIL_KEYS     = OPT_KEYS.filter(k => k !== 't');
// `senderId` is the identifier behind the display name in `sender`: EmailView
// keys the CC list off it. Before it existed the component matched the sender
// PROSE ("buchhaltung", "sicherheit"), which works for exactly as long as the
// pool is German — see the mail block in UEBERGABE.md.
const MAIL_KEYS     = ['id', 'sender', 'senderId', 'subj', 'body', 'opts', 'linked', 'blockStory'];
const MAIL_OPT_KEYS = ['t', 'r', 'd', 'm', 'l', 'a', 'b', 'rep', 'loot', 'ignoreEmail', 'nextEmail'];

const checkKeys = (obj, allowed, ctx, what) => {
  if (!obj || typeof obj !== 'object') return;
  for (const k of Object.keys(obj)) {
    if (allowed.includes(k)) continue;
    err(`${ctx}: unknown field "${k}" ${what} - a typo, or a field the engine does not read at this point`);
  }
};

for (const p of POOLS) {
  const eventKeys = [...EVENT_KEYS._common, ...(EVENT_KEYS[p] ?? [])];
  const optKeys = p === 'party' ? [...OPT_KEYS, 'checkPool'] : OPT_KEYS;
  for (const ev of DB[p]) {
    const ctx = `[${p}/${ev.id}]`;
    checkKeys(ev, eventKeys, ctx, 'on the event');
    (ev.opts ?? []).forEach((o, i) => checkKeys(o, optKeys, `${ctx} opts[${i}]`, 'in the option list'));

    // The party runs after hours, and two fields have no meaning there. The
    // engine would happily process both - m is overwritten a moment later by
    // the station clock, and the boss radar has no consequence because
    // checkEndConditions() bails out in party mode. Catching it here rather
    // than swallowing it in the engine: a value that silently does nothing is
    // worse than one that fails loudly.
    if (p === 'party') {
      (ev.opts ?? []).forEach((o, i) => {
        if (o.m !== undefined)
          err(`${ctx} opts[${i}]: "m" has no effect at the party - the clock runs over twelve stations of 30 minutes each`);
        if (o.b !== undefined)
          err(`${ctx} opts[${i}]: "b" has no effect at the party - after hours there is no boss radar and no game over`);
        // checkPool sends the option to a station, and the same six names are
        // the file names of the foyer icons - see tools/lint-assets.mjs.
        if (o.checkPool !== undefined && !PARTY_LOCS.has(o.checkPool))
          err(`${ctx} opts[${i}]: checkPool "${o.checkPool}" is not a station - allowed: ${[...PARTY_LOCS].join(', ')}`);
      });

      // The station an event belongs to. engine_events filters on ev.loc ===
      // loc and validates NOTHING: an invented station costs no error and no
      // warning, it simply means the event is never drawn. Which is the worst
      // way for written work to disappear - it is in the tree, it lints clean,
      // and no player will ever see it.
      if (ev.loc !== undefined && !PARTY_LOCS.has(ev.loc))
        err(`${ctx}: loc "${ev.loc}" is not a station - the event is never drawn. Allowed: ${[...PARTY_LOCS].join(', ')}`);
    }
    for (const [nid, node] of Object.entries(ev.nodes ?? {})) {
      checkKeys(node, ev.kind === 'phone' ? CHAT_KEYS : NODE_KEYS, `${ctx}#${nid}`, 'on the node');
      (node.opts ?? []).forEach((o, i) =>
        checkKeys(o, NODE_OPT_KEYS, `${ctx}#${nid}[${i}]`, 'in the node option list (effects belong in the result)'));
    }
    for (const [rid, res] of Object.entries(ev.results ?? {}))
      checkKeys(res, ev.kind === 'phone' ? CHAT_RESULT_KEYS : RESULT_KEYS, `${ctx}!${rid}`, 'in the result');
    if (ev.fail) checkKeys(ev.fail, FAIL_KEYS, `${ctx}.fail`, 'in the time-out branch');
  }
}
for (const ev of DB.emails) {
  const ctx = `[emails/${ev.id}]`;
  checkKeys(ev, MAIL_KEYS, ctx, 'on the mail');
  (ev.opts ?? []).forEach((o, i) => checkKeys(o, MAIL_OPT_KEYS, `${ctx} opts[${i}]`, 'in the option list'));
}

/* ---------- 9b) What Mueller writes about an answer (8.2) ---------- */
// `d: [headline, entry]` stands on every answer, result and time-out: the
// evening's page is put together out of them (engine_diary.js momentsOf()). An
// answer without one is not in the diary, however much it moved, and nothing
// says so. No lines have a mail thrown away unread, a door (CMD:), the lesson
// and the rare ones.
//
// A mark the engine does not fill drops the paragraph; {since} is filled only
// where a story goes on, and becomes "am Dienstag" or "gestern" - after a
// preposition or at the head of a sentence it reads wrong.
{
  const check = (ctx, ev, a, skip = false) => {
    if (!a || skip) return;
    if (a.d === undefined) return err(`${ctx}: no lines for the diary (d: [headline, entry]) - whoever plays this finds nothing of it on the evening's page`);
    if (!Array.isArray(a.d) || a.d.length !== 2 || a.d.some(x => typeof x !== 'string' || !x.trim()))
      return err(`${ctx}: d is [headline, entry], two sentences for the diary`);
    const [head, entry] = a.d;
    if (head.length > 42 || /[.]$/.test(head)) err(`${ctx}: d - a headline of ${head.length} characters, or with a full stop ("${head}")`);
    if (entry.length < 45 || entry.length > 330) err(`${ctx}: d - an entry of ${entry.length} characters`);
    for (const [, mark] of (head + entry).matchAll(/\{(\w+)\}/g)) if (mark !== 'since' || head.includes('{')) err(`${ctx}: d - {${mark}} is not filled here`);
    if (entry.includes('{since}') && !ev.reqStory) err(`${ctx}: d - {since} on a scene that goes on with nothing (no reqStory)`);
    if (/(?:^|[.!?:] )\{since\}|\b(?:von|vom|seit|nach|bis|für|zu|from|since|of|by) \{since\}/i.test(entry)) err(`${ctx}: d - {since} after a preposition or at the head of a sentence`);
    if (LANG === 'en' && /(?<!\b(?:because|where|and|that|why|truth|when|as|but|so)|,) \{since\} (?:I|we|he|she|it|they|[A-Z][a-z]+) had\b/i.test(entry)) err(`${ctx}: d - the word order: ... I had done {since}`);
    if (/~/.test(head + entry)) err(`${ctx}: d - ~crossed out~ is for the frame (data_diary.js); on a glued-in paper the marks would show`);
    if (/\p{Extended_Pictographic}/u.test(head + entry)) err(`${ctx}: d - he writes with a pen, no emoji`);
    if (/[„“”’"]/.test(head + entry)) err(`${ctx}: d - quotes are single and straight ('...')`);
  };
  for (const p of POOLS) if (p !== 'tutorial') for (const ev of DB[p]) {
    const ctx = `[${p}/${ev.id}]`;
    (ev.opts ?? []).forEach((o, i) => check(`${ctx} opts[${i}]`, ev, o, (o.r ?? '').startsWith('CMD:') || o.checkPool || (!o.r && !o.action)));
    for (const [rid, res] of Object.entries(ev.results ?? {})) check(`${ctx}!${rid}`, ev, res);
    check(`${ctx}.fail`, ev, ev.fail);
  }
  for (const ev of DB.emails) (ev.opts ?? []).forEach((o, i) => check(`[emails/${ev.id}] opts[${i}]`, ev, o, o.ignoreEmail));
  for (const ev of DB.talk.evening) for (const [rid, res] of Object.entries(ev.results)) check(`[talk/${ev.id}]!${rid}`, ev, res);
}

/* ---------- 9c) The papers in the diary (8.2) ---------- */
// data_scraps.js and engine/diary_sheets.js name their answers from outside, so
// a scene rewritten or renumbered leaves its telephone note behind at 0 errors:
// the note then lies on another story, or never appears. And a printout has one
// time per sentence of the entry; one sentence more, and it is not printed.
{
  const { phone = {}, letters = {}, slips = {} } = DB.scraps ?? {};
  const where = new Map([...POOLS.concat('emails').flatMap(p => DB[p] ?? []), ...DB.talk.evening].map(ev => [ev.id, ev]));
  const entryOf = (id, key) => { const ev = where.get(id); return (key === 'fail' ? ev?.fail : typeof key === 'number' ? ev?.opts?.[key] : ev?.results?.[key])?.d?.[1]; };
  const prose = (ctx, texts) => {
    for (const text of texts) {
      if (typeof text !== 'string' || !text.trim()) { err(`${ctx}: a line is missing`); continue; }
      if (/\p{Extended_Pictographic}/u.test(text)) err(`${ctx}: he writes with a pen, no emoji`);
      if (/[„“”’"{}]/.test(text)) err(`${ctx}: quotes are single and straight ('...'), and no mark is filled here ("${text}")`);
    }
  };
  const answers = (ctx, id, on) => {
    if (!Array.isArray(on) || !on.length) return err(`${ctx}: 'on' names the answers it belongs to`);
    for (const key of on) if (!entryOf(id, key)) err(`${ctx}: there is no answer ${JSON.stringify(key)} with lines for the diary`);
  };
  for (const [id, it] of Object.entries(phone)) {
    const ctx = `[scraps/phone/${id}]`;
    answers(ctx, id, it.on);
    prose(ctx, [it.who, it.tick]);
    for (const text of [it.who, it.tick]) if (text?.length > 26) err(`${ctx}: ${text.length} characters on a slip 26 wide ("${text}")`);
  }
  for (const [id, it] of Object.entries(letters)) {
    const ctx = `[scraps/letters/${id}]`;
    answers(ctx, id, it.on);
    prose(ctx, [it.to, it.text, it.bye]);
    if (!it.to?.endsWith(',')) err(`${ctx}: the salutation ends with a comma ("${it.to}")`);
    if (it.text?.length < 150 || it.text?.length > 280) err(`${ctx}: a letter of ${it.text.length} characters (150 to 280)`);
  }
  for (const end of ['FIRED', 'TICKETS', 'RAGE', 'PARTY']) {
    const list = slips[end] ?? [];
    if (!list.length) err(`[scraps/slips] nothing for a day that ends in ${end}`);
    if (new Set(list.map(one => one.id)).size !== list.length) err(`[scraps/slips/${end}] an id twice, a kept page could show either`);
    for (const one of list) {
      prose(`[scraps/slips/${end}/${one.id}]`, [one.title, one.foot, ...one.rows]);
      for (const row of [one.title, ...one.rows]) if (row.length > 44) err(`[scraps/slips/${end}/${one.id}]: ${row.length} characters on a slip 44 wide ("${row}")`);
    }
  }
  for (const end of Object.keys(slips)) if (!['FIRED', 'TICKETS', 'RAGE', 'PARTY'].includes(end)) err(`[scraps/slips] ${end} is no ending`);
  for (const [id, by] of Object.entries(LOGS)) for (const [key, at] of Object.entries(by)) {
    const entry = entryOf(id, /^\d+$/.test(key) ? Number(key) : key), ctx = `[diary_sheets/${id}/${key}]`;
    if (!entry) { err(`${ctx}: there is no such answer with lines for the diary`); continue; }
    const lines = sentencesOf(entry);
    if (lines.length !== at.length) err(`${ctx}: ${at.length} times for ${lines.length} sentences (${lines.map(line => line.slice(0, 24)).join(' | ')})`);
  }
  for (const one of NO_NAPKIN) { const [id, key] = one.split('/'); if (!entryOf(id, Number(key))) err(`[diary_sheets/NO_NAPKIN] ${one}: there is no such answer`); }
}

/* ---------- 9d) What the others write into the diary (8.2) ---------- */
// data_margins.js names its answers from outside as well, and engine/diary_notes.js
// looks a note up by answer and writer: a second one of the same hand would
// never be read. A hand the page does not know is set like Müller's own.
const WRITERS = ['egon', 'elster', 'chef', 'kevin', 'chantal', 'markus', 'gabi', 'gunter', 'bello'];
{
  const { scenes = {}, pages = [], gunter = [], later = [] } = DB.margins ?? {};
  const where = new Map([...POOLS.concat('emails').flatMap(p => DB[p] ?? []), ...DB.talk.evening].map(ev => [ev.id, ev]));
  const entryOf = (id, key) => { const ev = where.get(id); return (key === 'fail' ? ev?.fail : typeof key === 'number' ? ev?.opts?.[key] : ev?.results?.[key])?.d?.[1]; };
  const note = (ctx, one, who) => {
    if (!WRITERS.includes(who)) err(`${ctx}: nobody writes as "${who}" (${WRITERS.join(', ')})`);
    if (who === 'bello') { if (one.text !== undefined) err(`${ctx}: Bello leaves a paw print, no words`); return; }
    for (const text of [one.text, ...(one.back === undefined ? [] : [one.back])]) {
      if (typeof text !== 'string' || !text.trim()) { err(`${ctx}: a line is missing`); continue; }
      if (text.length > 90) err(`${ctx}: ${text.length} characters in the margin, 90 at most ("${text}")`);
      if (/\p{Extended_Pictographic}/u.test(text)) err(`${ctx}: they write with pens, no emoji`);
      if (/[„“”’"{}~]/.test(text)) err(`${ctx}: quotes are single and straight ('...'), and no mark is filled here ("${text}")`);
    }
    if (who === 'kevin' && /[^.]\.$/.test(one.text)) err(`${ctx}: Kevin never puts a full stop at the end, and Gunter's story rests on it ("${one.text}")`);
  };
  for (const [id, notes] of Object.entries(scenes)) {
    const taken = new Set();
    for (const one of notes) {
      const ctx = `[margins/scenes/${id}/${one.who}]`;
      note(ctx, one, one.who);
      if (!one.on?.length) err(`${ctx}: 'on' names the answers it belongs to`);
      for (const key of one.on ?? []) {
        if (!entryOf(id, key)) err(`${ctx}: there is no answer ${JSON.stringify(key)} with lines for the diary`);
        if (taken.has(`${key}|${one.who}`)) err(`${ctx}: a second note on answer ${JSON.stringify(key)}, nobody would read it`);
        taken.add(`${key}|${one.who}`);
      }
    }
  }
  // Every view of a page a condition can get (diary_notes.js viewOf).
  const views = [];
  for (const end of ['WIN', 'RAGE', 'TICKETS', 'FIRED', 'PARTY']) for (const sheet of [null, 'tel', 'log', 'napkin', 'letter', end]) for (const drawing of [null, 'cup', 'dog'])
    for (const lines of [1, 2, 4, 7]) for (let day = 0; day < 5; day++) for (const on of [false, true]) views.push({ end, sheet, drawing, lines, day, week: on, stain: on, also: on, eared: on });
  const ids = new Set();
  for (const one of pages) {
    const ctx = `[margins/pages/${one.id}]`;
    if (!one.id || ids.has(one.id)) err(`${ctx}: an id is missing or there twice, a kept page could show either`);
    ids.add(one.id);
    if (!one.lines?.length) { err(`${ctx}: no lines`); continue; }
    for (const line of one.lines) note(ctx, line, one.who);
    let fits = [];
    try { fits = views.filter(one.when); } catch (e) { err(`${ctx}: the condition stumbles (${e.message})`); continue; }
    if (!fits.length) warn(`${ctx}: the condition fits no conceivable page - the lines never appear`);
    if (one.place === 'sheet' && fits.some(view => !['tel', 'log', 'napkin', 'letter'].includes(view.sheet))) err(`${ctx}: stands under a paper, and its condition does not ask for one`);
  }
  gunter.forEach((one, i) => note(`[margins/gunter/${i + 1}]`, one, one.who));
  later.forEach((text, i) => { if (text.split('{no}').length !== 2) err(`[margins/later/${i}]: names the page once, as {no} ("${text}")`); });
  if (!gunter.length || !later.length || !pages.length) err('[margins] gunter, later or pages is empty');
}

/* ---------- 10) Result keys: the res_ prefix ---------- */
// A readability convention, not a mechanic: since 4.1 the "..." badge in
// EventView looks the target up in ev.nodes the same way the engine routes,
// so a result named `truth` works and displays correctly. The prefix still
// helps anyone skimming a data file to see where a chain ends, which is why
// new results should follow it. The existing stock stays as it is - renaming
// a result means renaming every next that points at it, for zero effect.
{
  const stray = [];
  for (const p of POOLS)
    for (const ev of DB[p])
      for (const rid of Object.keys(ev.results ?? {}))
        if (!rid.startsWith('res_')) stray.push(`${p}/${ev.id}!${rid}`);
  if (stray.length)
    info(`${stray.length} result keys without the res_ prefix (style, not function - display and engine look them up structurally; please give new results the prefix)`);
}

/* ---------- 11) The diary ---------- */
// data_diary.js keeps its conditions next to its texts, which is what makes
// writing a new line a data change. The price is that a condition is code, so
// it gets exercised here: every fragment is run against a spread of synthetic
// days. A condition that throws would otherwise only surface at 16:30 on
// somebody's screen, and one that can never fit is a line nobody ever reads.
{
  // An opening and a closing have to fit every day: a day with nothing answered
  // has only them. The rest may stay empty.
  const SLOTS = { opening: true, detail: false, people: false, warnings: false, postscript: false, closing: true };
  const ENDS = ['WIN', 'RAGE', 'TICKETS', 'FIRED', 'PARTY'];
  const DIARY_MARKS = new Set(['up', 'down', 'upBy', 'downBy', 'tickets', 'coffee', 'mails', 'excuses', 'items', 'events', 'streak', 'restdays', 'weekday', 'party']);
  const achIds = new Set(DB.achievements.map(a => a.id));

  // A spread of days: every ending, both warnings, all three difficulties,
  // blind and sighted, and achievement/item sets from nothing to everything.
  //
  // The three event counts have to differ from one another, not just grow
  // together: a day is a server day or a phone day precisely because one
  // number outgrows the others, and every condition on the place slot compares
  // them. With server === calls === quests none of them could ever fit, and
  // the check reported three perfectly good fragments as unreachable.
  const SHAPES = [
    { server: 0,  calls: 0,  quests: 0  },   // nothing happened yet
    { server: 6,  calls: 5,  quests: 4  },   // an ordinary day
    { server: 9,  calls: 2,  quests: 3  },   // hiding in the server room
    { server: 2,  calls: 9,  quests: 3  },   // the phone never stopped
    { server: 2,  calls: 2,  quests: 9  },   // out on errands all day
    { server: 14, calls: 14, quests: 14 }    // a very long day
  ];
  // The figures of a day. Every fact a condition can read has to appear here
  // with a low, a middling and a high value - a fact that is always undefined
  // makes every condition on it false, and the check would report perfectly
  // good fragments as unreachable.
  const FIGURES = [
    { events: 4,  boss: 0, lunch: false, leet: false, vending: false, board: false, intranet: false, hrOwn: false, hrOther: false, hrStone: false, hrBoss: false, lore: false, coffee: 0, mailsIgnored: 0,
      tickets: 0,  excusesUsed: 0, items: 0,  endHour: 9,  peakHour: 9,  peakValue: 10,
      upBy: 0,  downBy: 0,  streak: 0 },
    { events: 18, boss: 1, lunch: true,  leet: false, vending: false, board: true,  intranet: false, hrOwn: false, hrOther: true, hrStone: true, hrBoss: true,  lore: false, coffee: 2, mailsIgnored: 1,
      tickets: 3,  excusesUsed: 1, items: 3,  endHour: 13, peakHour: 15, peakValue: 65,
      upBy: 7,  downBy: 6,  streak: 3 },
    { events: 34, boss: 2, lunch: true,  leet: true,  vending: true,  board: true,  intranet: true,  hrOwn: true,  hrOther: true, hrStone: true, hrBoss: true,  lore: true,  coffee: 6, mailsIgnored: 5,
      tickets: 9,  excusesUsed: 2, items: 7,  endHour: 16, peakHour: 10, peakValue: 92,
      upBy: 20, downBy: 25, streak: 7 }
  ];

  // Seeded, so a run is reproducible: the same 300 days every time, and a
  // fragment that only fits an unusual combination still finds one.
  let seed = 20260805;
  const rnd = () => (seed = (seed * 1103515245 + 12345) & 0x7fffffff) / 0x7fffffff;
  const between = (lo, hi) => lo + Math.floor(rnd() * (hi - lo + 1));

  // weekDay 0 means day mode; 1 to 5 are Monday through Friday of a week run.
  const weekFacts = (weekDay) => ({
    week: weekDay > 0,
    weekDay,
    weekRest: weekDay > 0 ? 5 - weekDay : 0,
  });

  // Who wrote in the book last night (section 9d).
  const NOTED = [null, ...WRITERS];

  const days = [];
  const achList = [...achIds], itemList = [...itemIds];

  for (let i = 0; i < 300; i++) {
    const end = ENDS[between(0, ENDS.length - 1)];
    const peakValue = between(0, 100);
    const owned = new Set(achList.filter(() => rnd() < 0.3));
    const carried = new Set(itemList.filter(() => rnd() < 0.3));
    days.push({
      end, difficulty: ['easy', 'normal', 'hard'][between(0, 2)],
      survived: end === 'WIN' || end === 'PARTY',
      server: between(0, 14), calls: between(0, 14), quests: between(0, 14),
      events: between(0, 40), boss: between(0, 3),
      lunch: rnd() < 0.6, leet: rnd() < 0.3,
      // Not drawn from rnd(): one more draw would shift every later day of
      // the seeded 300 and could cost a rare fragment its only fitting day.
      // Hence the easter eggs of 6.3 come from the day's number instead.
      vending: i % 7 === 0,
      board: i % 6 === 1, intranet: i % 6 === 2, lore: i % 5 === 3,
      hrOwn: i % 9 === 4, hrOther: i % 9 === 5, hrStone: i % 9 === 6, hrBoss: i % 9 === 7,
      coffee: between(0, 8), mailsIgnored: between(0, 6),
      tickets: between(0, 10), excusesUsed: between(0, 3), items: between(0, 8),
      // A day that was survived always ends at half past four; only a day
      // that ended early can end at any hour.
      endHour: (end === 'WIN' || end === 'PARTY') ? 16 : between(8, 16),
      peakHour: between(8, 16), peakValue,
      calm: peakValue < 40,
      upName: 'Kevin', upBy: between(0, 30),
      downName: 'Chantal', downBy: between(0, 30),
      streak: between(0, 9),
      rageWarned: rnd() < 0.4, chefWarned: rnd() < 0.4, blind: rnd() < 0.3,
      noted: NOTED[i % NOTED.length], notedFirst: i % 20 === 3,
      ach: (id) => owned.has(id), item: (id) => carried.has(id),
      // Week facts (engine_diary.factsOf). Without them every week fragment
      // looked unreachable and produced a warning that could never be fixed -
      // ten permanent false alarms are the fastest way to teach someone that
      // the warning list is safe to ignore.
      ...weekFacts(between(0, 5))
    });
  }

  for (const end of ENDS) {
    for (const difficulty of ['easy', 'normal', 'hard']) {
      for (const share of [0, 0.5, 1]) {
        const owned = new Set(achList.filter((_, i) => share === 1 || (share === 0.5 && i % 2 === 0)));
        const carried = new Set(itemList.filter((_, i) => share === 1 || (share === 0.5 && i % 3 === 0)));
        for (const shape of SHAPES) {
          for (const figures of FIGURES) {
            days.push({
              end, difficulty, survived: end === 'WIN' || end === 'PARTY',
              ...shape, ...figures,
              calm: figures.peakValue < 40,
              upName: 'Kevin', downName: 'Chantal',
              rageWarned: share > 0, chefWarned: share === 1, blind: share > 0,
              ach: (id) => owned.has(id), item: (id) => carried.has(id)
            });
          }
        }
      }
    }
  }

  const seenIds = new Set();
  for (const [slot, fragments] of Object.entries(DB.diary)) {
    if (!Array.isArray(fragments)) { err(`[diary/${slot}]: not an array`); continue; }

    fragments.forEach((f, i) => {
      const ctx = `[diary/${slot}#${f.id ?? i}]`;
      if (!f.id) err(`${ctx}: fragment with no id - the anti-repetition memory remembers ids`);
      else if (seenIds.has(f.id)) err(`${ctx}: id "${f.id}" exists twice`);
      else seenIds.add(f.id);

      if (typeof f.when !== 'function') { err(`${ctx}: when is missing or is not a function`); return; }
      if (!Array.isArray(f.lines) || f.lines.length === 0) { err(`${ctx}: no lines`); return; }
      f.lines.forEach((line, k) => {
        if (typeof line !== 'string' || !line.trim()) err(`${ctx} lines[${k}]: empty`);
        else checkText(ctx, `lines[${k}]`, line);
        if (String(line).split('~').length % 2 === 0) err(`${ctx} lines[${k}]: a ~ without its partner - the rest of the line would be crossed out`);
      });

      // Names that do not exist: ach('ach_typo') would never fire, and the only
      // symptom is a line that never shows up.
      const source = f.when.toString();
      for (const [, id] of source.matchAll(/\bach\(\s*['"]([^'"]+)['"]\s*\)/g))
        if (!achIds.has(id)) err(`${ctx}: achievement "${id}" does not exist`);
      for (const [, id] of source.matchAll(/\bitem\(\s*['"]([^'"]+)['"]\s*\)/g))
        if (!itemIds.has(id)) err(`${ctx}: item "${id}" does not exist`);

      let fitted = 0;
      for (const day of days) {
        try { if (f.when(day)) fitted++; }
        catch (e) { err(`${ctx}: the condition stumbles (${e.message})`); return; }
      }
      if (fitted === 0) warn(`${ctx}: the condition fits no conceivable day - the lines never appear`);

      // A mark the engine does not fill leaves a hole, and a page drops the
      // paragraph a hole stands in (renderDiary).
      for (const line of f.lines) for (const [, mark] of line.matchAll(/\{(\w+)\}/g))
        if (!DIARY_MARKS.has(mark)) err(`${ctx}: {${mark}} is no mark of the diary - the line would never be shown`);
    });
  }

  for (const [slot, always] of Object.entries(SLOTS)) {
    if (!DB.diary[slot]) { err(`[diary/${slot}]: the slot is missing`); continue; }
    const orphans = always ? days.filter(d => !DB.diary[slot].some(f => { try { return f.when(d); } catch { return false; } })) : [];
    if (orphans.length) {
      const ends = [...new Set(orphans.map(d => d.end))].join(', ');
      err(`[diary/${slot}]: no fragment fits ${ends} - a day with nothing answered would have an empty page`);
    }
  }
  for (const slot of Object.keys(DB.diary)) if (!(slot in SLOTS)) err(`[diary/${slot}]: a slot buildDiary() never draws from`);

  const total = Object.values(DB.diary).flat().reduce((n, f) => n + (f.lines?.length ?? 0), 0);
  info(`diary: ${Object.values(DB.diary).flat().length} fragments with ${total} lines in ${Object.keys(DB.diary).length} slots`);
}

/* ---------- 12) The vending machine (6.3) ---------- */
// data_vending.js is not an event pool, so nothing above reads it. These fail
// silently at runtime, which is why they are checked here:
//   - a `take` the engine does not accept: the compartment lights up and a
//     click does nothing (engine_vending.js, VENDING_TAKES)
//   - a take the engine accepts that no compartment offers: a button below
//     the glass with nothing behind it in the machine
//   - limitRule past the end of the list: rule 2 is never underlined, and the
//     either-or of every visit has no visible reason
//   - a crank that WAITS too long. Since 6.3.0 each line stays until the one
//     before it can have been read (crankDelays, engine_vending.js), and the
//     `ms` beats come on top of that. The beats are the time in which there
//     is nothing new to read - that sum keeps the old limit of twenty
//     seconds. The whole run, reading included, is held against a second
//     limit, measured with the window's own function.
{
  const V = DB.vending;
  const ctx = '[vending]';
  const CRANK_BEATS_MAX_MS = 20000;
  const CRANK_SCREEN_MAX_MS = 90000;
  const { crankDelays } = await import('../src/engine/engine_vending.js');
  const { VENDING_SOUNDS } = await import('../src/engine/engine_audio.js');
  if (!V) err(`${ctx}: the pool is missing - data_vending.js did not load`);
  else {
    const engineVending = readFileSync('src/engine/engine_vending.js', 'utf8');
    const listed = engineVending.match(/const VENDING_TAKES = \[([^\]]*)\]/);
    if (!listed) err(`${ctx}: VENDING_TAKES not found in engine_vending.js - the compartments cannot be checked`);
    const takes = new Set(listed ? [...listed[1].matchAll(/'([a-z0-9]+)'/g)].map(m => m[1]) : []);

    const ids = new Set(), offered = new Set();
    (V.slots ?? []).forEach((slot, i) => {
      const sctx = `${ctx} slots[${i}]`;
      if (!slot.id) err(`${sctx}: a compartment with no id`);
      else if (ids.has(slot.id)) err(`${sctx}: compartment "${slot.id}" appears twice`);
      else ids.add(slot.id);
      if (slot.take) {
        offered.add(slot.take);
        if (!takes.has(slot.take))
          err(`${sctx}: take "${slot.take}" is not one the engine accepts (${[...takes].join(', ')}) - a compartment that does nothing`);
        if (slot.take !== 'c4' && !slot.img) warn(`${sctx}: a "${slot.take}" compartment with no picture`);
      } else if (!slot.text) err(`${sctx}: a compartment with nothing to take needs a line saying what is in it`);
    });
    for (const k of takes)
      if (listed && !offered.has(k)) err(`${ctx}: no compartment offers "${k}" - the window has a button for it and the machine has nothing behind it`);

    // Every take leaves a note in the knowledge book (VENDING_FLAGS, read in
    // 3b). A take without a flag leaves nothing; a flag no note asks for is a
    // gap that can never close - the engine source names it, so 4b would not
    // call it orphaned, and nothing else would notice.
    const asked = new Set((DB.compendium ?? []).flatMap(e => (e.notes ?? []).map(n => n.flag)).filter(Boolean));
    for (const k of takes)
      if (!vendingFlags.has(k)) err(`${ctx}: take "${k}" has no entry in VENDING_FLAGS - it leaves no note in the knowledge book`);
    for (const [k, flag] of vendingFlags) {
      if (!takes.has(k)) err(`${ctx}: VENDING_FLAGS names "${k}", which is not a take`);
      if (!asked.has(flag)) err(`${ctx}: no knowledge note asks for "${flag}" - taking "${k}" leaves nothing in the book`);
    }

    const rules = V.rules?.list ?? [];
    const limit = V.rules?.limitRule;
    if (!Number.isInteger(limit) || limit < 0 || limit >= rules.length)
      err(`${ctx} rules.limitRule ${limit}: not a rule on the list (0-${rules.length - 1}) - the either-or would have no visible reason`);
    if (!(V.rules?.members ?? []).length) err(`${ctx} rules.members: the sheet has nobody on it`);

    let beats = 0, timed = true;
    const crankLines = [...(V.crank ?? []), ...(V.crankEnd ?? [])];
    crankLines.forEach((line, i) => {
      if (typeof line.ms !== 'number' || line.ms < 0) { err(`${ctx} crank line ${i}: "ms" has to be a number of milliseconds`); timed = false; }
      else beats += line.ms;
      if (!line.text) err(`${ctx} crank line ${i}: no text`);
      // playAudio() takes any name and simply makes no sound for one it does
      // not know - a misspelt clack is silence, at 0 errors and 0 warnings.
      if (line.sound !== undefined && !VENDING_SOUNDS.includes(line.sound))
        err(`${ctx} crank line ${i}: sound "${line.sound}" is not one the machine has (${VENDING_SOUNDS.join(', ')}) - the line would play nothing`);
    });
    if (beats > CRANK_BEATS_MAX_MS)
      err(`${ctx}: the crank's beats add up to ${(beats / 1000).toFixed(1)} s with nothing new to read (limit ${CRANK_BEATS_MAX_MS / 1000} s) - the player waits instead of reading`);
    const screen = timed ? crankDelays(crankLines).reduce((a, b) => a + b, 0) : 0;
    if (screen > CRANK_SCREEN_MAX_MS)
      err(`${ctx}: the crank runs ${(screen / 1000).toFixed(1)} s on screen, reading time included (limit ${CRANK_SCREEN_MAX_MS / 1000} s) - shorten the lines, not the beats`);

    // The roll is delivered at the closing line marked `lands`. None, and the
    // crank runs to its end and nothing reaches the backpack; two, and the
    // window only ever finds the first. On the first line it would land
    // before it fell, and the stairwell light would have no moment to stop.
    const landings = (V.crankEnd ?? []).map((line, i) => line.lands ? i : -1).filter(i => i >= 0);
    if (landings.length !== 1)
      err(`${ctx} crankEnd: ${landings.length} lines marked "lands" - exactly one has to be, or the roll ${landings.length ? 'lands twice' : 'never reaches the backpack'}`);
    else if (landings[0] === 0)
      err(`${ctx} crankEnd[0]: the roll lands on the first closing line - it has to fall first`);

    // The prose follows the same rules as every event. The type plate is the
    // machine talking and stays out; ids, pictures and emoji are not prose.
    const SKIP = new Set(['id', 'take', 'img', 'emoji', 'signoffEmoji', 'ms', 'lands', 'sound', 'plate']);
    const walk = (node, path) => {
      if (typeof node === 'string') { checkText(ctx, path, node); return; }
      if (Array.isArray(node)) { node.forEach((x, i) => walk(x, `${path}[${i}]`)); return; }
      if (node && typeof node === 'object')
        for (const [k, v] of Object.entries(node)) if (!SKIP.has(k)) walk(v, path ? `${path}.${k}` : k);
    };
    walk(V, '');
  }
}

/* ---------- 12b) Engine commands in result texts ---------- */
// A result that starts with CMD: is an instruction, not a sentence:
// resolveTerminal swaps it for a log line and opens a window. Only the
// commands it knows are swapped - any other, a typo or one the engine has
// dropped, reaches the player word for word, at 0 errors and 0 warnings. So
// every CMD: in the data has to be one engine_events.js handles, and every one
// it handles has to be used somewhere, or it is a door nobody can reach.
{
  const events = readFileSync('src/engine/engine_events.js', 'utf8');
  const known = new Set([...events.matchAll(/res === "(CMD:[A-Z_]+)"/g)].map(m => m[1]));
  if (!known.size) err('engine_events.js: no CMD: handler found - the commands cannot be checked');
  const used = new Map();
  const walk = (node, path) => {
    if (typeof node === 'string') {
      if (node.startsWith('CMD:')) (used.get(node) ?? used.set(node, []).get(node)).push(path);
      return;
    }
    // An entry with an id is named by it: "sidequests/sq_kevin_geheim_2" finds
    // the event, "sidequests[292]" sends you counting.
    if (Array.isArray(node)) { node.forEach((x, i) => walk(x, x?.id ? `${path}/${x.id}` : `${path}[${i}]`)); return; }
    if (node && typeof node === 'object') for (const [k, v] of Object.entries(node)) walk(v, `${path}.${k}`);
  };
  for (const [name, pool] of Object.entries(DB)) walk(pool, name);
  for (const [cmd, where] of used)
    if (!known.has(cmd)) err(`${where[0]}: "${cmd}" is not a command engine_events.js handles - the player would read it as text`);
  for (const cmd of known)
    if (!used.has(cmd)) warn(`"${cmd}" is handled in engine_events.js but no data file uses it - dead code, or an entrance nobody can reach`);
}

/* ---------- 12c) Encounter continuations against their own opener ---------- */
// The encounter pool is a LADDER: the opener wants 60, its option pays 15, and
// the continuation wants 80 - so one encounter cannot pay for its own
// follow-up, and the next step waits until the colleague likes the player
// more. engine_events.encounterEligible asks both gates since 6.4; until then
// the story flag returned first and the threshold was never read.
//
// Which means a wrong threshold used to be harmless and is now dead content:
// a continuation gated against the direction its own opener builds can never
// be drawn, at 0 errors and 0 warnings. Both halves are checked - the sign,
// and whether the opener asks about that character at all.
{
  const setters = {};
  const collect = (value, ev) => {
    if (!value || typeof value !== 'object') return;
    if (typeof value.next === 'string') (setters[value.next] ??= []).push(ev);
    for (const inner of Object.values(value)) collect(inner, ev);
  };
  for (const pool of POOLS) for (const ev of DB[pool]) collect(ev, ev);
  DB.emails.forEach(ev => collect(ev, ev));

  for (const ev of DB.reputation) {
    if (!ev.reqStory || !ev.reqRep) continue;
    const openers = setters[ev.reqStory] ?? [];
    if (!openers.length) continue;                 // section 2 reports the orphan itself

    for (const [char, want] of Object.entries(ev.reqRep)) {
      const asked = openers.map(o => o.reqRep?.[char]).filter(v => v !== undefined);
      if (!asked.length) {
        warn(`[reputation/${ev.id}] wants ${char} ${want}, but ${openers.map(o => o.id).join(', ')} `
           + `asks nothing of ${char} - the threshold may be out of reach from there`);
        continue;
      }
      if (asked.some(v => Math.sign(v) !== Math.sign(want))) {
        err(`[reputation/${ev.id}] wants ${char} ${want}, its opener wants ${asked.join('/')} - `
          + `the continuation is gated against the direction its own thread builds and can never be drawn`);
      }
    }
  }
}

/* ---------- 12d) GlobalCorp FM (7.2) ---------- */
// The radio's spots are recordings, chosen by the engine on fields nothing
// else reads - so every one of them fails in silence. An `if` with a typo
// is a condition that never holds, a `when` the wrong way round is a spot
// that never plays, a `day` written as the word is a spot for no day at all
// (CLAUDE.md: nothing language-dependent as a comparison value). A spot
// without `if.day` that names a weekday is wrong four days in five. A
// colleague in `if.rep` who is not in DB.chars, or an emergency in `if.seen`
// that is not in DB.bossfights, is a spot waiting for something that never
// comes - and a greeting without its standing plays to every player alike.
{
  // One list for the engine and the linter (src/engine/radio_kinds.js).
  const kinds = await import('../src/engine/radio_kinds.js');
  const RADIO_KINDS = new Set(kinds.RADIO_KINDS);
  const RADIO_LENGTHS = kinds.RADIO_LENGTHS;
  const RADIO_KIND_NEEDS = kinds.RADIO_KIND_NEEDS;
  const REP_NAMES = new Set(DB.chars.filter(c => !c.player).map(c => c.name));
  const EMERGENCY_IDS = new Set((DB.bossfights ?? []).map(b => b.id));
  const RADIO_FIELDS = new Set(['id', 'kind', 'when', 'if', 'text']);
  const RADIO_IF = { tickets: [1, 10], l: [1, 100], a: [1, 100], b: [1, 100] };
  const DAY_IDS = ['mon', 'tue', 'wed', 'thu', 'fri'];
  const DAY_START = 8 * 60, DAY_END = 16 * 60 + 30;
  // The words the check looks for, in the tree it is reading. German that is
  // the SUBJECT of a check, like the phrase patterns of report-prose.
  const WEEKDAY_WORDS = LANG === 'en'
    ? /\b(Monday|Tuesday|Wednesday|Thursday|Friday)s?\b/
    : /\b(Montag|Dienstag|Mittwoch|Donnerstag|Freitag)(s|morgen|abend|mittag|nachmittag)?\b/i;
  const spots = DB.radio;
  if (!Array.isArray(spots) || !spots.length) err('[radio] the pool is missing or empty');
  const seenIds = new Set();
  const seenTexts = new Map();
  (spots ?? []).forEach((sp, i) => {
    const ctx = `[radio/${sp?.id ?? i}]`;
    if (!sp || typeof sp !== 'object') { err(`[radio] entry ${i} is not a spot`); return; }
    for (const k of Object.keys(sp)) if (!RADIO_FIELDS.has(k)) err(`${ctx} unknown field "${k}" - allowed: ${[...RADIO_FIELDS].join(', ')}`);
    if (typeof sp.id !== 'string' || !/^fm_[a-z0-9_]+$/.test(sp.id)) err(`${ctx} the id must be fm_ followed by lower case, digits and underscores`);
    else if (seenIds.has(sp.id)) err(`${ctx} duplicate id`);
    else seenIds.add(sp.id);
    if (!RADIO_KINDS.has(sp.kind)) err(`${ctx} kind "${sp.kind}" - allowed: ${[...RADIO_KINDS].join(', ')}`);

    if (sp.when !== undefined) {
      const w = sp.when;
      const ok = Array.isArray(w) && w.length === 2 && w.every(Number.isInteger)
              && w[0] >= DAY_START && w[1] <= DAY_END && w[0] < w[1];
      if (!ok) err(`${ctx} when must be [from, to] in minutes of the working day, ${DAY_START} <= from < to <= ${DAY_END} - got ${JSON.stringify(w)}`);
    }

    if (sp.if !== undefined) {
      const c = sp.if;
      if (!c || typeof c !== 'object' || Array.isArray(c) || !Object.keys(c).length) err(`${ctx} if must be an object with at least one condition`);
      else for (const [k, v] of Object.entries(c)) {
        if (k === 'day') {
          if (!DAY_IDS.includes(v)) err(`${ctx} if.day "${v}" - a day id (${DAY_IDS.join(', ')}), never the word`);
        } else if (RADIO_IF[k]) {
          const [lo, hi] = RADIO_IF[k];
          if (!Number.isInteger(v) || v < lo || v > hi) err(`${ctx} if.${k} must be a whole number from ${lo} to ${hi} - got ${JSON.stringify(v)}`);
        } else if (k === 'rep') {
          // By name, which is the same in both trees; the player is not a
          // colleague. A positive threshold is "at least", a negative one
          // "at most" - so zero would mean either, and means nothing.
          if (!v || typeof v !== 'object' || Array.isArray(v) || !Object.keys(v).length) err(`${ctx} if.rep must name at least one colleague`);
          else for (const [name, n] of Object.entries(v)) {
            if (!REP_NAMES.has(name)) err(`${ctx} if.rep "${name}" is not a colleague in DB.chars - allowed: ${[...REP_NAMES].join(', ')}`);
            if (!Number.isInteger(n) || n === 0 || n < -100 || n > 100) err(`${ctx} if.rep.${name} must be a whole number from -100 to 100 and not 0 - got ${JSON.stringify(n)}`);
          }
        } else if (k === 'seen') {
          // An event the run can have had: an emergency, by id. A typo is a
          // spot that waits for something that never happens.
          if (!Array.isArray(v) || !v.length) err(`${ctx} if.seen must list at least one emergency`);
          else for (const id of v) if (!EMERGENCY_IDS.has(id)) err(`${ctx} if.seen "${id}" is not an emergency in DB.bossfights`);
        } else {
          err(`${ctx} unknown condition if.${k} - allowed: ${[...Object.keys(RADIO_IF), 'day', 'rep', 'seen'].join(', ')}`);
        }
      }
    }
    // A greeting needs somebody's standing, the house news something that
    // happened: without its condition the spot plays to every player alike.
    const needs = RADIO_KIND_NEEDS[sp.kind];
    if (needs && !sp.if?.[needs]) err(`${ctx} a ${sp.kind} answers if.${needs} and has none`);

    const text = sp.text;
    checkText(ctx, 'text', text);
    if (typeof text !== 'string') return;
    // Recorded months before it plays: a hole would be read out as braces,
    // and a door command as letters.
    if (text.includes('{')) err(`${ctx} text carries a placeholder - a spot is a recording`);
    if (/^CMD:/.test(text.trim())) err(`${ctx} text is an engine command, not a sentence`);
    // A recording is filed under its text, so two spots with the same words
    // share one file - and two kinds may be read by two voices.
    if (seenTexts.has(text.trim())) err(`${ctx} says word for word what ${seenTexts.get(text.trim())} says - one recording, one text`);
    else seenTexts.set(text.trim(), sp.id);
    const pic = text.match(/\p{Extended_Pictographic}/u);
    if (pic) err(`${ctx} emoji ${pic[0]} in a spot - it is spoken; describe it instead`);
    const named = text.match(WEEKDAY_WORDS);
    if (named && !sp.if?.day) warn(`${ctx} names "${named[0]}" but plays on any day - give it if.day, or say it without the weekday`);
    // Ten to twenty-five seconds is a spot. Under it the jingle is half the
    // spot; over it the narrator's next scene cuts most of it off. An ident
    // is a line, a story is half a minute and more - each kind its own range,
    // fifteen characters a second.
    const len = text.trim().length;
    const [lo, hi] = RADIO_LENGTHS[sp.kind] ?? RADIO_LENGTHS.spot;
    if (len < lo) warn(`${ctx} text is ${len} characters - a ${sp.kind} runs ${lo} at least`);
    if (len > hi) warn(`${ctx} text is ${len} characters - a ${sp.kind} runs ${hi} at most`);
  });
  info(`radio: ${(spots ?? []).length} spots, ${(spots ?? []).filter(s => s?.if).length} with a condition, ${(spots ?? []).filter(s => s?.when).length} with a time window`);
}

/* ---------- 12e) The credits of the week's film (8.1) ---------- */
// engine_film.js filmCredits() picks them by slot, and what it cannot place it
// leaves out: a scene that names no event never runs, a figure without its
// number neither, and a week that ends in a way no closing line knows has none.
{
  const SLOTS = { first: [], scene: ['seen'], crew: [], helped: ['whom'], hurt: ['whom'], figure: ['of', 'min'], last: ['ends'] };
  const FIGURES = ['coffee', 'emergencies', 'mails', 'tickets'], ENDS = ['won', 'rage', 'chef', 'tickets'];
  const ids = new Set();
  for (const c of DB.credits ?? []) {
    const ctx = `[credits/${c.id ?? '?'}]`, own = SLOTS[c.slot];
    if (!/^cr_[a-z0-9_]+$/.test(c.id ?? '')) err(`${ctx} the id must be cr_ followed by lower case, digits and underscores`);
    if (ids.has(c.id)) err(`${ctx} duplicate id`);
    ids.add(c.id);
    if (!own) { err(`${ctx} slot "${c.slot}" - allowed: ${Object.keys(SLOTS).join(', ')}`); continue; }
    for (const k of Object.keys(c)) if (!['id', 'slot', 'part', 'who', ...own].includes(k)) err(`${ctx} a ${c.slot} has no field "${k}"`);
    for (const k of ['part', 'who']) checkText(ctx, k, c[k]);
    if (c.slot === 'scene' && !c.seen?.length) err(`${ctx} seen must list at least one event`);
    for (const id of c.seen ?? []) if (!idMap.has(id)) err(`${ctx} seen "${id}" is no event`);
    if (c.slot === 'figure' && (!FIGURES.includes(c.of) || !(c.min >= 1))) err(`${ctx} a figure needs of (${FIGURES.join(', ')}) and min from 1 on`);
    if (/\{n\}/.test(c.who) !== (c.slot === 'figure') || /\{(?!n\})/.test(c.who)) err(`${ctx} {n} stands in a figure, and nothing else stands in braces`);
    if (c.slot === 'last' && !ENDS.includes(c.ends)) err(`${ctx} ends "${c.ends}" - allowed: ${ENDS.join(', ')}`);
    // half the picture is theirs, on the narrowest window with the pixel look
    if ((c.who ?? '').length > 36 || (c.part ?? '').length > 22) err(`${ctx} is too long for its column: 22 characters of part, 36 of who`);
  }
  const of = slot => (DB.credits ?? []).filter(c => c.slot === slot);
  if (of('first').length !== 1) err('[credits] one line opens the credits');
  for (const e of ENDS) if (of('last').filter(c => c.ends === e).length !== 1) err(`[credits] a week that ends with "${e}" needs one closing line`);
  for (const slot of ['helped', 'hurt']) for (const id of PEOPLE) if (of(slot).filter(c => c.whom === id).length !== 1) err(`[credits] whoever ${slot === 'helped' ? 'helps' : 'settles an account'} needs one line: ${slot}/${id}`);
  for (const c of [...of('helped'), ...of('hurt')]) if (!PEOPLE.includes(c.whom)) err(`[credits/${c.id}] whom "${c.whom}" - allowed: ${PEOPLE.join(', ')}`);
  if (of('crew').length < 5) err('[credits] a week without a scene of its own needs five of the crew');
  info(`credits: ${ids.size} lines, ${of('scene').length} of them for a scene`);
}

/* ---------- 12f. What the engine fills into the favours ---------- */
// The lines of data_favours.js are recorded, and a hole cannot be: until when
// and which things stand on the card beside them. Only Egon's own favour goes
// to the log instead, and there he names what he hands over.
{
  const FILLED = Object.fromEntries((DB.favours.egon?.use ?? []).flatMap((_, i) => [[`egon.use.${i}.text`, ['item']], [`egon.use.${i}.duo.elster`, ['item']]]));
  const seen = new Set();
  const walk = (node, path) => {
    if (typeof node !== 'string') { for (const [k, v] of Object.entries(node ?? {})) walk(v, path ? `${path}.${k}` : k); return; }
    const has = [...node.matchAll(/\{(\w+)\}/g)].map(m => m[1]), may = FILLED[path] ?? [];
    seen.add(path);
    for (const ph of has) if (!may.includes(ph)) err(`[favours] ${path}: placeholder {${ph}} is replaced by nobody`);
    for (const ph of may) if (!has.includes(ph)) err(`[favours] ${path}: says nothing of {${ph}}`);
  };
  walk(DB.favours, '');
  for (const path of Object.keys(FILLED)) if (!seen.has(path)) err(`[favours] ${path} is missing`);
  // told in turns (engine_favours tellOf): one version of the lot would tell
  // the same story every time
  for (const id of PEOPLE) for (const kind of ['use', 'bill', 'peace']) if (!Array.isArray(DB.favours[id]?.[kind]) || DB.favours[id][kind].length < 2) err(`[favours] ${id}.${kind} has one way to be told`);
}

/* ---------- 12h. What comes of an excuse (8.2) ---------- */
// The forty sentences are found by their place in data_excuses.js, what comes
// of them by the id at the same place in engine/excuses.js. A sentence more on
// one side, and every card after it is about something else, at 0 errors.
{
  const A = DB.alibis, line = (v, path) => { if (typeof v !== 'string' || !v.trim()) err(`[alibis] ${path} is missing`); };
  if (DB.excuses.length !== EXCUSES.length) err(`[excuses] ${DB.excuses.length} sentences for ${EXCUSES.length} rows in engine/excuses.js`);
  const ids = new Set(EXCUSES.map(x => x.id));
  if (ids.size !== EXCUSES.length) err('[excuses] an id stands twice in engine/excuses.js');
  for (const id of Object.keys(A.tales)) if (!ids.has(id)) err(`[alibis] tales.${id}: no excuse of that name`);
  for (const id of ids) for (const what of ['name', 'done', 'echo', 'd']) line(A.tales[id]?.[what], `tales.${id}.${what}`);
  for (const who of Object.keys(BELIEFS)) {
    const has = A.who[who] ?? {};
    for (const kind of [...KINDS, 'again']) for (const i of [0, 1]) line(has[kind]?.[i], `who.${who}.${kind}.${i}`);
    for (const how of ['likes', 'buys', 'doubts', 'again', 'back']) line(has.call?.[how], `who.${who}.call.${how}`);
    line(has.back, `who.${who}.back`);
    for (const id of Object.keys(has.own ?? {})) if (!ids.has(id)) err(`[alibis] who.${who}.own.${id}: no excuse of that name`);
  }
  for (const pool of ['coffee', 'server', 'calls', 'sidequest']) for (const i of [0, 1, 2]) line(A.nobody[pool]?.[i], `nobody.${pool}.${i}`);
  if (!A.earshot?.length) err('[alibis] earshot is missing');
  // {name} is what he said, and only a scene that comes back quotes it; {who} is the diary's and whoever overheard it
  const walk = (node, path) => {
    if (typeof node !== 'string') { for (const [k, v] of Object.entries(node ?? {})) walk(v, path ? `${path}.${k}` : k); return; }
    const want = /(^|\.)back(\.|$)/.test(path) ? 'name' : /^(tells|earshot)\./.test(path) ? 'who' : '';
    const has = [...node.matchAll(/\{(\w+)\}/g)].map(m => m[1]).join();
    if (has !== want) err(`[alibis] ${path}: ${want ? `needs {${want}} once` : `placeholder {${has}} is replaced by nobody`}`);
  };
  walk(A, '');
  info(`excuses: ${ids.size}, taken by ${Object.keys(BELIEFS).length} people`);
}

/* ---------- 12i. What the house writes about the day (8.2) ---------- */
// An article hangs on a scene by its id, and what a colleague says beneath it
// on the very answer. Rename the scene, or put an answer in ahead of another,
// and the article never comes or tells about the wrong one - at 0 errors.
{
  const P = DB.portal, scenes = new Map(), words = (v, path) => { if (typeof v !== 'string' || !v.trim()) err(`[portal] ${path} is missing`); };
  for (const pool of POOLS) for (const ev of DB[pool] ?? []) scenes.set(ev.id, ev.opts ? ev.opts.map((_, i) => String(i)) : Object.keys(ev.results ?? {}));
  const staff = new Set([...PEOPLE, ...Object.keys(P.voices), ...P.people.map(x => x.id)]);
  const says = (list, path) => {
    for (const [i, c] of (list ?? []).entries()) {
      if (!Array.isArray(c) || c.length !== 2) { err(`[portal] ${path}[${i}]: a comment is [who, text]`); continue; }
      if (!staff.has(c[0])) err(`[portal] ${path}[${i}]: nobody in the house is called "${c[0]}"`);
      words(c[1], `${path}[${i}]`);
    }
  };
  for (const id of Object.keys(P.news)) if (!NEWS[id]) err(`[portal] news.${id}: no scene leads to it (NEWS in engine/portal.js)`);
  let told = 0;
  for (const [id, [, ...from]] of Object.entries(NEWS)) {
    const a = P.news[id];
    if (!a) { err(`[portal] news.${id}: named in engine/portal.js and not written`); continue; }
    for (const what of ['from', 'head', 'text']) words(a[what], `news.${id}.${what}`);
    says(a.say, `news.${id}.say`);
    // every answer that leads to the article, as the save writes it down
    const ways = from.flatMap(s => {
      const [ev, key] = s.split('/'), all = scenes.get(ev);
      if (!all) { err(`[portal] news.${id}: there is no scene "${ev}"`); return []; }
      if (key != null && !all.includes(key)) { err(`[portal] news.${id}: "${ev}" has no answer "${key}"`); return []; }
      return (key != null ? [key] : all).map(k => `${ev}/${k}`);
    });
    for (const [way, c] of Object.entries(a.told ?? {})) {
      told++;
      if (!ways.includes(way)) err(`[portal] news.${id}.told: "${way}" is no answer that leads to this article`);
      says([c], `news.${id}.told["${way}"]`);
    }
    // the point of the page: whichever way he decided, somebody says how it was
    for (const way of ways) if (!a.told?.[way] && !a.say?.length) err(`[portal] news.${id}: nobody says a word about "${way}"`);
  }
  for (const saga of new Set([...Object.keys(SAGAS), ...Object.keys(P.saga)])) for (const [n, day] of PARTS.entries()) {
    const part = P.saga[saga]?.[day];
    if (!part || SAGAS[saga]?.[n] == null) { err(`[portal] saga.${saga}.${day}: ${part ? 'has no minute in engine/portal.js' : 'is missing'}`); continue; }
    if (!staff.has(part.who)) err(`[portal] saga.${saga}.${day}: nobody in the house is called "${part.who}"`);
    words(part.text, `saga.${saga}.${day}.text`); says(part.say, `saga.${saga}.${day}.say`);
  }
  for (const [i, p] of DB.intranet.feed.entries()) {
    if (!staff.has(p.who)) err(`[intranet/feed] ${p.id}: nobody in the house is called "${p.who}"`);
    words(p.text, `feed[${i}].text`); says(p.say, `feed[${i}].say`);
  }
  // the three answers of a survey are known to the rules by their place
  for (const q of P.surveys) if (q.opts.length !== VOTE_GIVES.length || q.opts.some(o => o.length !== 2)) err(`[portal] surveys.${q.id}: needs ${VOTE_GIVES.length} answers of [text, reply]`);
  for (const r of P.rooms) if (!r.taken) words(r.done, `rooms.${r.id}.done`);
  if (P.rating.length !== 5) err('[portal] rating: one line for each of the five stars');
  for (const p of P.people) if (p.call?.length !== 2) err(`[portal] people.${p.id}: needs two lines for the telephone`);
  uniqueBy(P.people, p => p.id, '[portal/people]', 'id');
  uniqueBy(P.surveys, q => q.id, '[portal/surveys]', 'id');
  uniqueBy(P.search, e => e.id, '[portal/search]', 'id');
  uniqueBy(P.search.flatMap(e => e.words.map(w => w.trim().toLowerCase())), w => w, '[portal/search]', 'word');
  for (const face of [...Object.values(P.voices), ...P.people].map(x => x.face))
    if (!PEOPLE.includes(face) && !['mueller', 'halgerd'].includes(face) && !PAGE_PICS.includes(face)) err(`[portal] face "${face}" is on no list of pictures (PAGE_PICS in engine/portal.js)`);
  // What a theme week does to the pages (8.3): a line over each of five, in both
  // tellings; and in the week of savings something less to eat every day.
  for (const id of THEME_IDS) {
    if (P.themePages?.[id]?.length !== 2) err(`[portal] themePages.${id}: needs two tellings`);
    for (const [n, lines] of (P.themePages?.[id] ?? []).entries())
      if (Object.keys(lines).sort().join() !== 'canteen,desk,hr,people,sales') err(`[portal] themePages.${id}[${n}]: needs a line for the canteen, the desk, HR, the directory and sales`);
  }
  for (const [n, days] of (P.themeMenu?.cuts ?? [[]]).entries()) if (days.length !== 5) err(`[portal] themeMenu.cuts[${n}]: needs a line for each of the five days`);
  if ((P.friendly?.length ?? 0) < 4 || !P.friendlyKpi?.value) err('[portal] friendly: needs at least four systems, and a figure');
  uniqueBy(P.friendly, r => r.label, '[portal/friendly]', 'label');
  // {holes} are filled by intranet_pages.js, and only on the frame's own lines
  const holes = { today: 'time', earlier: 'day,time', yesterday: 'time', likes: 'n', surveyShare: 'n', nomineeDone: 'name', roomDone: 'time', signedIn: 'day,time' };
  const nested = { 'comments.many': 'n', 'found.one': 'word', 'found.many': 'n,word' };
  const walk = (node, path) => {
    if (typeof node !== 'string') { for (const [k, v] of Object.entries(node ?? {})) walk(v, path ? `${path}.${k}` : k); return; }
    const has = [...node.matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join(), key = path.startsWith('page.') ? path.slice(5) : null;
    const want = (key && (holes[key] ?? nested[key])) || '';
    if (has !== want) err(`[portal] ${path}: ${want ? `needs {${want}}` : `placeholder {${has}} is replaced by nobody`}`);
  };
  walk(P, '');
  info(`portal: ${Object.keys(NEWS).length} articles, ${told} remarks on a single answer, ${DB.intranet.feed.length} posts, ${P.search.length} words of the search`);
}

/* ---------- 12j. What hangs on the noticeboard (8.2) ---------- */
// The rules know the notes by id and by the place of an answer (engine/board.js).
// A note on none of its lists never hangs, and one hung on the wrong answer
// tells what nobody did - both at 0 errors.
{
  const notes = new Map((DB.board ?? []).map(n => [n.id, n])), scenes = new Map(), text = (v) => typeof v === 'string' && !!v.trim();
  for (const pool of POOLS) for (const ev of DB[pool] ?? []) scenes.set(ev.id, ev);
  const { HUNG, OWN, OWN_GIVES, LISTS, LIST_GIVES, SLIPS, SAGAS: QUARRELS, GENERAL, THEMED } = BOARD;
  const own = Object.values(OWN).flat(), roles = { HUNG: Object.keys(HUNG), OWN: own, LISTS, SAGAS: QUARRELS, THEMED: Object.values(THEMED).flat(), GENERAL };
  for (const [list, ids] of Object.entries({ ...roles, SLIPS })) for (const id of ids) if (!notes.has(id)) err(`[board] ${list} in engine/board.js names "${id}", and nobody has written it`);
  // a prefix says what a note is, so one that is on no list is noticed
  for (const [prefix, list] of [['own_', 'OWN'], ['list_', 'LISTS'], ['saga_', 'SAGAS'], ['theme_', 'THEMED']])
    for (const id of notes.keys()) if (id.startsWith(prefix) !== roles[list].includes(id)) err(`[board/${id}] is ${id.startsWith(prefix) ? 'not ' : ''}in ${list} (engine/board.js), and its name says otherwise`);
  for (const [id, from] of Object.entries(HUNG)) for (const s of from) {
    const [ev, key] = s.split('/'), scene = scenes.get(ev);
    if (!scene) { err(`[board/${id}] hangs on "${ev}", and there is no such scene`); continue; }
    if (key != null && !scene.opts?.[key] && !scene.results?.[key]) err(`[board/${id}]: "${ev}" has no answer "${key}"`);
    if (Object.values(NEWS).some(([, ...told]) => told.some(t => t === s || t === ev || (key == null && t.startsWith(`${ev}/`))))) warn(`[board/${id}]: the portal writes about "${s}" already - it would be told twice`);
  }
  const kinds = new Set(['note', 'quote', 'official', 'tearoff', 'press', 'alert', 'list', 'own']);
  for (const [id, n] of notes) {
    const ctx = `[board/${id}]`, on = Object.keys(roles).filter(list => roles[list].includes(id));
    if (on.length !== 1) err(`${ctx}: is on ${on.length ? on.join(' and ') : 'none of the lists'} of engine/board.js, and has to be on one of them`);
    if (n.kind && !kinds.has(n.kind)) err(`${ctx}: kind "${n.kind}" has no layout in components/board/Paper.svelte`);
    if (!text(n.title)) err(`${ctx}: has no title`);
    if (n.pic && !existsSync(new URL(`../public/assets/img/motifs/${n.pic}.svg`, import.meta.url))) err(`${ctx}: there is no picture "${n.pic}"`);
    if (n.reqStory) err(`${ctx}: what a note answers stands in HUNG (engine/board.js), not in reqStory`);
    for (const [i, r] of (n.replies ?? []).entries()) if (!Array.isArray(r) || r.length !== 2 || !text(r[0])) err(`${ctx} replies[${i}]: is [text, signature]`);
    if (!!n.tabs !== SLIPS.includes(id)) err(`${ctx}: ${n.tabs ? 'has slips and is not in SLIPS' : 'is in SLIPS and has no slips'}`);
    if (n.tabs && (n.tabs.length !== 5 || !text(n.torn) || n.replies?.length !== 1)) err(`${ctx}: needs five slips, what he reads on tearing one (torn) and one reply`);
    if (own.includes(id) && (!text(n.t) || n.replies?.length !== 2 || n.kind !== 'own')) err(`${ctx}: a note of his own needs kind "own", a name for the choice (t) and two replies`);
    if (QUARRELS.includes(id) && n.replies?.length !== 4) err(`${ctx}: a quarrel needs four replies, one for each day after Monday`);
    if (LISTS.includes(id) && (n.kind !== 'list' || !n.names?.length || n.opts?.length !== LIST_GIVES.length || n.opts.some(o => !text(o.t) || !text(o.line) || o.after?.length !== 2))) err(`${ctx}: a list needs names and ${LIST_GIVES.length} entries of { t, line, after: [text, signature] }`);
  }
  for (const kind of Object.keys(OWN)) if (!OWN_GIVES[kind]) err(`[board] OWN.${kind} has no effect in OWN_GIVES`);
  info(`noticeboard: ${notes.size} notes, ${Object.keys(HUNG).length} of them on ${new Set(Object.values(HUNG).flat()).size} answers`);
}

/* ---------- 12k) Scenes that are a quiz (8.2) ---------- */
// One answer open to everybody that is no worse than every other one on all
// four bars, and better on at least one against each: whoever has met such a
// scene once never thinks about it again. 94 scenes of the stock were like
// that until 8.2, and nothing but playing them twice showed it. An answer that
// asks for an item is left out on both sides, because it is not everybody's.
// A find or standing with a colleague does not count as a way out: a scene
// needs a price on its bars. Mails and the gala are weighed the same way (30
// letters and 11 evenings were quizzes too); an emergency has its solution and
// is not looked at. At the gala no minute passes: laziness against aggro.
{
  // 'pool id' of a scene read by hand whose text allows no other numbers
  const READ = new Set([]);
  let looked = 0;
  for (const pool of ['coffee', 'server', 'calls', 'sidequests', 'lunch', 'reputation', 'emails', 'party']) for (const ev of DB[pool] ?? []) {
    const open = (ev.opts ? ev.opts.map((o, i) => [`opts[${i}]`, o]) : Object.entries(ev.results ?? {})).filter(([, o]) => !o.req && !o.rem);
    if (open.length < 2) continue;
    looked++;
    const bars = o => [o.m ?? 0, o.l ?? 0, o.a ?? 0, o.b ?? 0];
    const best = open.find(([name, o]) => open.every(([other, p]) => other === name
      || (bars(o).every((v, i) => v <= bars(p)[i]) && bars(o).some((v, i) => v < bars(p)[i]))));
    if (best && !READ.has(ev.id)) err(`[${pool}/${ev.id}] ${best[0]}: best of all answers on every bar (m ${bars(best[1])[0]}, l ${bars(best[1])[1]}, a ${bars(best[1])[2]}, b ${bars(best[1])[3]}) - give it a price the text shows, or another answer something it is better at`);
    if (!best && READ.has(ev.id)) err(`[${pool}/${ev.id}]: stands in READ (12k) and has no best answer any more - take it off the list`);
  }
  info(`scenes weighed for an answer that is best on every bar: ${looked}, ${READ.size} read and left`);
}

/* ---------- 12l) What a chat is made of (8.2) ---------- */
// The phone shows a chat message by message (engine/chat.js). It takes what it
// is given: a message of no kind is an empty bubble, one with two kinds shows
// the first, a photo without its drawing is a grey box, and "Markus: 'Hallo'"
// written out as it was up to 8.1 puts the name and the quotes into the bubble.
{
  const ALLOWED = [...LINE_KINDS, 'who', 're', 'bars'];
  const drawn = pic => existsSync(new URL(`../public/assets/img/${pic[0] === '@' ? `chars/${pic.slice(1)}.webp` : `motifs/${pic}.svg`}`, import.meta.url));
  let lines = 0;
  for (const ev of DB.sidequests) if (ev.kind === 'phone') for (const [nid, node] of [...Object.entries(ev.nodes ?? {}), ...Object.entries(ev.results ?? {}).filter(([, r]) => r.msgs)]) {
    const ctx = `[sidequests/${ev.id}]#${nid}`;
    if (node.txt && /^\[|^[^\s:]{2,20}: '/.test(node.txt)) err(`${ctx}: "${node.txt.slice(0, 40)}" - the last messages of a chat go into the result's \`msgs\``);
    if (!Array.isArray(node.msgs) || !node.msgs.length) { err(`${ctx}: a chat without messages (msgs: [...])`); continue; }
    node.msgs.forEach((l, i) => {
      lines++;
      const at = `${ctx} msgs[${i}]`, kind = kindOf(l);
      checkKeys(l, ALLOWED, at, 'on the message');
      if (!kind || !lineWords(l).trim()) { err(`${at}: a message that says nothing - one of ${LINE_KINDS.join(', ')}`); return; }
      if (LINE_KINDS.filter(k => l[k] !== undefined && !(kind === 'pic' && k === 'text')).length > 1) err(`${at}: two kinds of message in one (${LINE_KINDS.filter(k => l[k] !== undefined).join(', ')}) - only the first is shown`);
      if ((l.who || l.re) && !isTheirs(l)) err(`${at}: ${l.who ? 'who' : 're'} on something nobody else has sent`);
      if (kind === 'pic' && !drawn(l.pic)) err(`${at}: there is no drawing "${l.pic}"`);
      if ((kind === 'poll') !== !!l.bars || (l.bars && !(l.bars.length > 1 && l.bars.every(b => b?.length === 2 && typeof b[0] === 'string' && b[0].trim() && Number.isInteger(b[1]) && b[1] >= 0))))
        err(`${at}: a vote is \`poll\` (the question) with \`bars\` ([[choice, votes], ...], two at least)`);
      if (kind === 'voice' && !/^\d+:\d\d$/.test(l.voice)) err(`${at}: a voice message is given by its length ('0:47')`);
      if (isTheirs(l) && /^\s*\[|^[^\s:]{2,20}: ['"]|^'.*'$/.test(lineWords(l))) err(`${at}: "${lineWords(l).slice(0, 40)}" - the name goes into \`who\`, what the app says into \`sys\`, and a bubble has no quotes`);
      if (/\n/.test(lineWords(l))) err(`${at}: a line break - two messages are two bubbles`);
    });
    for (const o of node.opts ?? []) if (/^'.*'$/.test(sentForm(o.t).text) || !(sentForm(o.t).text || sentForm(o.t).deed)) err(`${ctx}: "${o.t}" - what he writes stands without quotes, what he does in [brackets]`);
  }
  if (lines < 200) err(`only ${lines} chat messages read - this check no longer looks at anything`);
}

/* ---------- 12g) Stories without a best answer (8.2) ---------- */
// A scene with one answer that is best on every bar is a quiz with the
// solution known (12k keeps the stock free of them). A story named here goes
// further than that. Every answer of its opening is told on in a scene of
// its own, that scene is owed to the player (`due`, engine_events.dueFollowUp)
// and has three answers, and nowhere is one answer simply better than another:
// each pays on one axis and costs on another, so which is right depends on
// how the day stands. None of this is visible at runtime. A story that loses
// a follow-up, or gains an answer nobody would not take, plays without a word.
{
  // the openings; their follow-ups are found by the flags the answers set
  const STORIES = ['cof_satz_1', 'cof_schatten_1', 'srv_kapsel_1', 'srv_chor_1', 'sq_ideen_1', 'sq_gruppe_1', 'call_mutter_1', 'call_fehler_1', 'lunch_tipp_1', 'lunch_angebot_1',
    // on the phone from the first message to the last (8.2)
    'sq_adria_1', 'sq_vertretung_1', 'sq_jubel_1', 'sq_egal_1', 'sq_fotos_1'];
  // a follow-up with two answers, because its question has two sides
  const TWO_SIDED = new Set([]);
  const POOLS = ['coffee', 'server', 'calls', 'sidequests', 'lunch'];
  const byId = new Map(), byFlag = new Map(), setBy = new Map();
  // an answer: an option of a plain scene, a result of a conversation
  const answersOf = ev => ev.opts ? ev.opts.map((o, i) => [`opts[${i}]`, o]) : Object.entries(ev.results ?? {});
  for (const pool of POOLS) for (const ev of DB[pool] ?? []) {
    byId.set(ev.id, [pool, ev]);
    if (ev.reqStory) byFlag.set(ev.reqStory, [...(byFlag.get(ev.reqStory) ?? []), [pool, ev]]);
    for (const [, o] of answersOf(ev)) if (o.next && !ev.nodes?.[o.next] && !ev.results?.[o.next]) setBy.set(o.next, [...(setBy.get(o.next) ?? []), ev.id]);
  }
  // What an answer costs on the axes a player weighs, smaller being better:
  // minutes, laziness, aggro, radar, standing (all colleagues in one sum) and
  // the backpack (a find is a gain, an item asked for is a price).
  const axes = o => [o.m ?? 0, o.l ?? 0, o.a ?? 0, o.b ?? 0,
    -Object.values(o.rep ?? {}).reduce((sum, v) => sum + v, 0), (o.loot ? -1 : 0) + (o.req || o.rem ? 1 : 0)];
  const beats = (x, y) => x.every((v, i) => v <= y[i]) && x.some((v, i) => v < y[i]);
  const plus = (x, y) => x.map((v, i) => v + y[i]);
  // within one scene: no answer that another beats on every axis
  const weigh = (ctx, list) => {
    for (const [name, o] of list) {
      const by = list.find(([other, p]) => other !== name && beats(axes(p), axes(o)));
      if (by) err(`${ctx} ${name}: "${o.t ?? name}" is beaten by ${by[0]} on every axis (minutes, laziness, aggro, radar, standing, backpack) - nobody who has seen both takes it`);
    }
  };
  let scenes = 0, bestOnTop = 0;
  const top = (list) => {
    if (list.length < 2 || !list.every(([name]) => name.startsWith('opts['))) return;
    const sum = ([, o]) => (o.l ?? 0) + (o.a ?? 0) + (o.b ?? 0) - (o.loot ? 10 : 0);
    scenes++;
    if (list.slice(1).every(x => sum(x) > sum(list[0]))) bestOnTop++;
  };

  for (const id of STORIES) {
    const hit = byId.get(id);
    if (!hit) { err(`[stories] ${id}: named as the opening of a story, and no such scene in ${POOLS.join(', ')}`); continue; }
    const [pool, ev] = hit, ctx = `[${pool}/${id}]`, list = answersOf(ev);
    if (ev.reqStory) err(`${ctx}: the opening of a story has a precondition of its own (${ev.reqStory})`);
    if (list.length < 3) err(`${ctx}: the opening of a story has ${list.length} answers - three or four`);
    weigh(ctx, list); top(list);
    const paths = [];
    for (const [name, o] of list) {
      if (!o.next) { err(`${ctx} ${name}: an answer of a story without \`next\` - every answer is told on`); continue; }
      if (setBy.get(o.next)?.length !== 1) err(`${ctx} ${name}: the flag ${o.next} is set by ${setBy.get(o.next)?.join(', ')} - a story's flag is its own`);
      const told = byFlag.get(o.next) ?? [];
      if (!told.length) { err(`${ctx} ${name}: no scene asks for ${o.next} - the answer leads nowhere`); continue; }
      const ends = [];
      for (const [fp, fu] of told) {
        const fctx = `[${fp}/${fu.id}]`, fl = answersOf(fu);
        if (!fu.due) err(`${fctx}: the follow-up of a story is not marked \`due\` - with the roll alone it mostly never comes`);
        if (fl.length < 3 && !TWO_SIDED.has(fu.id)) err(`${fctx}: ${fl.length} answers - a story's follow-up has three (or is named in TWO_SIDED)`);
        if (told.length > 1 && !told.every(([, other]) => other === fu || fu.blockStory)) err(`${fctx}: one of ${told.length} follow-ups to ${o.next} without a blockStory - both would come`);
        weigh(fctx, fl); top(fl);
        for (const [, f] of fl) ends.push(plus(axes(o), axes(f)));
      }
      paths.push([name, o, ends]);
    }
    // A path nobody needs: every one of its endings is beaten by an ending
    // of another path. Then the answer that opens it is the wrong one, however
    // well its own scene is balanced.
    for (const [name, o, ends] of paths) {
      const others = paths.filter(p => p[0] !== name).flatMap(p => p[2]);
      if (ends.length && ends.every(e => others.some(x => beats(x, e))))
        err(`${ctx} ${name}: every ending behind "${o.t ?? name}" is beaten by an ending behind another answer - the path is one nobody needs`);
    }
  }
  if (scenes >= 9 && bestOnTop * 3 > scenes)
    warn(`[stories] in ${bestOnTop} of ${scenes} scenes the answer with the lowest sum stands on top - a third at most, or the first button is the solution again`);
}

/* ---------- 12m) The theme weeks (8.3) ---------- */
// themes.js knows the cases and their answers, the chats are errands with a
// `theme`, and the sheets around them lie in data_weeks.js under the same
// names. Nothing at runtime holds the three together: a case without its chat
// is an errand like any other, an answer spelt differently saves no euro, and
// a sheet without its line is an empty box. So every week there can be is
// played through here, and whatever a sheet asks for has to be there - and
// whatever is there has to be asked for.
{
  const chats = new Map(DB.sidequests.filter(ev => ev.theme).map(ev => [ev.id, ev]));
  const axes = o => [o.m ?? 0, o.l ?? 0, o.a ?? 0, o.b ?? 0,
    -Object.values(o.rep ?? {}).reduce((sum, v) => sum + v, 0), (o.loot ? -1 : 0) + (o.req || o.rem ? 1 : 0)];
  const known = new Set();
  for (const id of THEME_IDS) {
    const theme = THEMES[id], cases = Object.entries(theme.cases);
    if (cases.length !== 2 * CASES) err(`[themes/${id}]: ${cases.length} cases - a theme that comes round has to bring four new ones, so eight`);
    for (const [name, about] of cases) {
      const chat = caseChat(id, name), ev = chats.get(chat), ctx = `[sidequests/${chat}]`;
      known.add(chat);
      if (!ev) { err(`[themes/${id}]: the case "${name}" has no chat "${chat}" with \`theme\``); continue; }
      const answers = Object.keys(ev.results ?? {}), whose = id === 'move' ? about[0] : null;
      const want = theme.answers ?? (id === 'cuts' ? Object.keys(about) : null);
      if (want && (want.length !== answers.length || want.some(a => !answers.includes(a)))) err(`${ctx}: answers ${answers.join(', ')} - themes.js knows ${want.join(', ')}`);
      if (whose && !answers.includes(whose)) err(`${ctx}: the box is ${whose}'s, and no answer says so`);
      if (answers.length < 3) err(`${ctx}: ${answers.length} answers - a case has three`);
    }
    if (theme.ends.length !== 2) err(`[themes/${id}]: ${theme.ends.length} Friday chats - one for either telling, or a theme comes round with the same one`);
    for (const chat of theme.ends) { known.add(chat); if (!chats.has(chat)) err(`[themes/${id}]: Friday's chat "${chat}" is missing`); }
  }
  for (const [chat, ev] of chats) {
    const ctx = `[sidequests/${chat}]`;
    if (!known.has(chat) || !THEMES[ev.theme]) err(`${ctx}: \`theme: "${ev.theme}"\` and no case of it in themes.js - it is never drawn`);
    if (ev.kind !== 'phone') err(`${ctx}: a case is a chat - anything else is read aloud, and is not recorded`);
    for (const k of ['reqStory', 'due', 'reqStoryAge', 'reqWeekDayMin', 'hours', 'blockStory']) if (ev[k] !== undefined) err(`${ctx}: \`${k}\` has no effect, the day hands the case out itself`);
    // No answer better than another on every axis. Friday's question about the
    // visitor is left out: there one answer is right, and he has to know which.
    if (THEMES.visit.ends.includes(chat)) {
      const want = Object.keys(THEMES.visit.cases).flatMap(c => [`${c}_right`, `${c}_wrong`]).sort().join(), have = Object.keys(ev.results ?? {}).sort().join(), asked = Object.values(ev.nodes ?? {}).flatMap(n => n.opts ?? []).map(o => o.next).sort().join();
      if (have !== want) err(`${ctx}: a right and a wrong end for each of the eight guests - it has ${have}`);
      if (asked !== Object.keys(THEMES.visit.cases).map(c => `${c}_right`).sort().join()) err(`${ctx}: it asks after ${asked}`);
      continue;
    }
    const list = Object.entries(ev.results ?? {});
    for (const [name, o] of list) {
      const by = list.find(([other, p]) => other !== name && axes(p).every((v, i) => v <= axes(o)[i]) && axes(p).some((v, i) => v < axes(o)[i]));
      if (by) err(`${ctx} ${name}: beaten by "${by[0]}" on every axis (minutes, laziness, aggro, radar, standing, backpack)`);
      if (o.next) err(`${ctx} ${name}: \`next\` - what comes of a case is told on the next morning's sheet`);
    }
  }

  // the sheets, over every week there can be
  const asked = new Set(), leaf = path => path.reduce((o, k) => o?.[k], DB.weeks);
  const ask = (line, where) => {
    if (!line || typeof line !== 'object') return;
    if (Array.isArray(line)) return line.forEach(l => ask(l, where));
    if (!line.ref) return Object.values(line).forEach(l => ask(l, where));
    const path = line.ref.path.join('.'), text = leaf(line.ref.path);
    if (typeof text !== 'string' || !text.trim()) { if (!asked.has(path)) err(`[weeks] ${path}: ${where} asks for a line that is not there`); }
    else for (const [hole] of text.matchAll(/\{(\w+)\}/g)) if (!(hole.slice(1, -1) in (line.v ?? {}))) err(`[weeks] ${path}: ${hole} is filled by nobody`);
    asked.add(path);
    ask(line.v, where);
  };
  for (const id of THEME_IDS) {
    const at = freshThemes(0);
    for (let nth = 0; nth < 8; nth++) for (let seed = 1; seed <= 12; seed++) {
      const theme = { id, nth, from: (at[id] + nth * CASES) % 8, career: seed, seed: seed * 7 + nth, opened: false }, cast = castOf(theme);
      const answersOf = name => [...Object.keys(chats.get(caseChat(id, name))?.results ?? {}), null];
      // twelve of the 256 ways through a week, others for every run
      for (let k = seed % 4; k < 256; k += 4 * 5 + 1) {
        const answers = {};
        cast.forEach((name, i) => { const given = answersOf(name)[(k >> (2 * i)) % 4]; if (given) answers[caseChat(id, name)] = [i + 1, given, 480]; });
        for (let day = 1; day <= 5; day++) {
          ask(sheetOf(theme, day, answers), `the sheet of day ${day}`);
          ask(newsOfDay(theme, day), `the news of day ${day}`);
          ask(casesOf(theme, day, answers), 'the folder'); ask(casesOf(theme, day, answers, true), 'the time card'); ask(knownOf(theme, day), 'the folder');
          ask(closingOf(theme, day, answers), 'the last sheet');
        }
        const friday = THEMES[id].ends[nth % THEMES[id].ends.length];
        ask(closingOf(theme, 5, { ...answers, [friday]: [5, 'x', 480] }), 'the last sheet');
      }
      // the four who came are the four asked after, and one of them is right
      if (id === 'visit') {
        const ev = chats.get(THEMES.visit.ends[nth % THEMES.visit.ends.length]), offered = Object.values(ev?.nodes ?? {}).flatMap(n => n.opts ?? []).filter(o => o.next in ev.results && offeredIn(theme, ev, o)), right = offered.filter(o => outcomeOf(theme, ev, o.next).endsWith('_right'));
        if (offered.length !== CASES || right.length !== 1 || right[0].next !== `${guestOf(theme)}_right`) err(`[sidequests/${ev?.id}]: ${offered.length} of the week's four are offered, ${right.length} of them right`);
      }
    }
  }
  // said by the folder itself, or only while something is missing
  for (const id of THEME_IDS) { asked.add(`${id}.name`); asked.add(`${id}.rule`); }
  asked.add('cuts.sum'); asked.add('cuts.cost');
  const walk = (o, path) => { for (const [k, v] of Object.entries(o)) { const here = [...path, k]; if (typeof v === 'string') { if (!asked.has(here.join('.'))) warn(`[weeks] ${here.join('.')}: no sheet ever asks for it`); } else walk(v, here); } };
  walk(DB.weeks, []);
  // the portal's line of the morning, five in either telling
  if (Object.keys(DB.portal.themes ?? {}).sort().join() !== [...THEME_IDS].sort().join()) err(`[portal/themes]: ${Object.keys(DB.portal.themes ?? {}).join(', ')} - themes.js has ${THEME_IDS.join(', ')}`);
  for (const [id, tellings] of Object.entries(DB.portal.themes ?? {})) if (tellings.length !== 2 || tellings.some(t => t.length !== 5 || t.some(line => !line?.trim()))) err(`[portal/themes/${id}]: a line for each of five days, in two tellings`);
  info(`theme weeks: ${chats.size} chats, ${asked.size} lines of the sheets`);
}

/* ---------- 12n) The development talk (8.3) ---------- */
// talk.js draws by place and by id out of data_talk.js, and nothing at runtime
// notices a gap: an article without a case is a blank sheet on the desk, a
// remark about another colleague than the one on the button accuses the wrong
// one, and a verdict without its evening is a page nobody wrote.
{
  const { talk } = DB, full = (v, where) => { if (typeof v !== 'string' || !v.trim()) err(`[talk] ${where}: no text`); else return v; return ''; };
  const list = (v, n, where) => { if (!Array.isArray(v) || v.length !== n) err(`[talk] ${where}: ${v?.length ?? 0} lines, and talk.js counts on ${n}`); (v ?? []).forEach((x, i) => full(x, `${where}/${i}`)); };
  const same = (have, want, where) => { const a = [...have].sort().join(', '), b = [...want].sort().join(', '); if (a !== b) err(`[talk] ${where}: ${a} - expected ${b}`); };
  same(Object.keys(NAMED), Object.keys(NEWS), 'whom he can name (talk.js CAN_NAME) against the articles of the portal');
  same(Object.keys(talk.cases), Object.keys(NEWS), 'cases');
  const NAMES = { elster: /Frau Elster|Ms Elster/, wichtig: /\b(ich|mich|mir|mein\w*|I|me|my|mine)\b/i };
  for (const [id, one] of Object.entries(talk.cases)) {
    for (const k of ['skill', 'ask', 'own', 'house', 'other']) if (full(one[k], `cases/${id}/${k}`).length > 130) err(`[talk] cases/${id}/${k}: ${one[k].length} characters - the form has room for 130`);
    const who = NAMED[id];
    if (who && !(NAMES[who] ?? new RegExp(`\\b${who}`, 'i')).test(one.other ?? '')) err(`[talk] cases/${id}/other: the button says ${who}, the remark does not`);
  }
  same(Object.keys(talk.goals), Object.keys(GOALS), 'goals');
  same(AIMS.flat(), Object.keys(GOALS), 'the three rows of targets (talk.js AIMS)'); for (const row of AIMS) if (row.length !== AIMS[0].length) err(`[talk] AIMS: a row of ${row.length} beside one of ${AIMS[0].length} - one of each lies on the desk`);
  for (const [id, goal] of Object.entries(talk.goals)) {
    for (const k of ['name', 'why', 'done', 'missed']) full(goal[k], `goals/${id}/${k}`);
    for (const k of ['done', 'missed']) if (([...(goal[k] ?? '').matchAll(/\{(\w+)\}/g)].map(m => m[1]).sort().join()) !== 'd,n') err(`[talk] goals/${id}/${k}: says {n} and {d} once each, how much it was and over how many days`);
  }
  const keys = [...STANCES.flatMap(stance => [`${stance}3`, `${stance}2`]), 'mixed'], people = Object.keys(NAME_OF);
  same(Object.keys(talk.verdicts), keys, 'verdicts'); for (const k of keys) list(talk.verdicts[k], talk.verdicts.mixed.length, `verdicts/${k}`);
  same(Object.keys(talk.titles), LEANS, 'titles'); for (const k of LEANS) list(talk.titles[k], talk.titles.mixed.length, `titles/${k}`);
  for (const k of ['back', 'praise']) { same(Object.keys(talk[k]), people, k); for (const id of people) list(talk[k][id], talk.praise.kevin.length, `${k}/${id}`); }
  full(talk.first, 'first');
  for (const k of ['open', 'aims', 'after', 'pay']) list(talk[k], talk[k]?.length, k);
  same(Object.keys(talk.evening?.[0]?.results ?? {}), keys.flatMap(k => (talk.verdicts[k] ?? []).map((_, i) => `${k}_${i}`)), 'the evening of a talk');
  for (const [k, r] of Object.entries(talk.evening?.[0]?.results ?? {})) list(r.d, 2, `evening/${k}/d`);
  // a line that stands there twice comes round sooner than its list is long
  const said = new Map();
  for (const [k, lines] of ['back', 'praise', 'verdicts'].flatMap(p => Object.entries(talk[p]).map(([id, l]) => [`${p}/${id}`, l])).concat([['evening', Object.values(talk.evening?.[0]?.results ?? {}).flatMap(r => r.d)]]))
    for (const text of lines) { if (said.has(text)) err(`[talk] ${k}: stands in ${said.get(text)} as well - ${text}`); said.set(text, k); }
  info(`development talk: ${Object.keys(talk.cases).length} articles, ${Object.keys(talk.goals).length} targets, ${LEANS.length * talk.titles.mixed.length} positions`);
}

/* ---------- 12o) The desk at rest (8.3) ---------- */
// The lock screen and the evenings (data_standby.js). Short lines in a narrow
// window, and noticeOf() counts on enough of them: with fewer, a fortnight shows
// one twice, at 0 errors. A notice never speaks of tickets or calls, or the phone
// tells him which of the four actions to take.
{
  const { standby } = DB, text = (v, most, where) => { if (typeof v !== 'string' || !v.trim()) err(`[standby] ${where}: no text`); else if (v.length > most) err(`[standby] ${where}: ${v.length} characters, ${most} fit`); };
  const once = (list, where) => { const seen = new Set(); for (const v of list) { if (seen.has(v)) err(`[standby] ${where}: twice - ${v}`); seen.add(v); } };
  standby.phone.forEach(({ a, s }, i) => {
    text(a, 22, `phone/${i}/a`); text(s, 78, `phone/${i}/s`);
    if (/ticket|anruf|mailbox|\bcalls?\b|voicemail/i.test(`${a} ${s}`)) err(`[standby] phone/${i}: speaks of tickets or calls - a notice asks for nothing: ${s}`);
  });
  once(standby.phone.map(n => n.s), 'phone');
  if (standby.phone.length < 42) err(`[standby] ${standby.phone.length} notices, and a fortnight takes 42`);
  const kinds = ['tickets', 'clean', 'aggro', 'radar', 'lazy', 'plain'];
  if (Object.keys(standby.night).join() !== kinds.join()) err(`[standby] night: ${Object.keys(standby.night)} - nightLead() knows ${kinds}`);
  for (const [kind, lines] of Object.entries(standby.night)) {
    if (lines.length !== 5) err(`[standby] night/${kind}: ${lines.length} lines, five are one for each day of a week`);
    lines.forEach((v, i) => { text(v, 120, `night/${kind}/${i}`); if (/[{}]/.test(v)) err(`[standby] night/${kind}/${i}: a hole nobody fills`); });
    once(lines, `night/${kind}`);
  }
  info(`the desk at rest: ${standby.phone.length} notices, ${kinds.length * 5} evenings`);
}

/* ---------- 13) Years the calendar can overtake ---------- */
// The game is played for years after a line is written. Three kinds of year
// go wrong on their own, at 0 errors and 0 warnings:
//   - one that lies ahead flips from "soon" to "over": 'taken into the 2027
//     procurement round. Until then...'
//   - one that means "now" is stale the January after: 'as of 2026'
//   - one with an age beside it is wrong a little more every year: 'PHOENIX -
//     1998 - ... running for 25 years' was right in 2023 and only then
// A past year on its own is left alone - it only grows older, which mostly
// makes it funnier ('a receipt from 2023'). Reviewed exceptions go into
// yearReviewed, the way clock times go into clockReviewed.
//
// The present is read from the clock. Warnings can therefore only disappear
// with time, never appear on their own: the gate cannot turn red on New
// Year's Day, and a year written today that lies ahead is caught today.
// Since 6.3, after thirteen such lines were found by hand (GLOSSAR, 6.3).
{
  const NOW = new Date().getFullYear();
  const YEAR = /(?<!\d)(1[89]\d\d|20\d\d)(?!\d)/g;
  // A sum of money is not a year: '2000€', '2000 Euro'.
  const MONEY_AFTER = /^\s?(€|Euro|EUR\b)/;
  const AGE = LANG === 'en' ? /\b\d+\s+years?\b/i : /\b\d+\s+Jahren?\b/;
  // Keys that hold identifiers, not text a player reads.
  const NOT_TEXT = new Set(['id', 'seen', 'next', 'reqStory', 'flag', 'img', 'startNode', 'startNodeGala',
    'nextEmail', 'senderId', 'loot', 'req', 'rem', 'char', 'onChar', 'kind', 'cat', 'effect', 'fn',
    'loc', 'checkPool', 'type', 'tone', 'icon', 'take']);
  // 'pool/id': why the year may stand. Empty since 6.3 - every year that was
  // found is either past or has been rewritten without one.
  const yearReviewed = new Map([]);

  const check = (text, where, path) => {
    if (yearReviewed.has(where)) return;
    const years = [...text.matchAll(YEAR)].filter(m => !MONEY_AFTER.test(text.slice(m.index + 4)));
    for (const m of years)
      if (+m[1] >= NOW)
        warn(`[${where}] ${path}: "${m[1]}" is this year or later - the sentence goes wrong once the calendar passes it. Say it without the year ('the procurement round after next'), or enter it in yearReviewed`);
    // The whole field, not the sentence: the case that prompted this check
    // put the year and the age in two sentences side by side ("'PHOENIX -
    // 1998 - Do Not Touch'. It has been running for 25 years."), and a
    // sentence-by-sentence check stayed silent on exactly that one - the
    // mutation probe caught it. Measured on the whole stock: no field
    // carries a year and an age that belong to different things.
    const age = years.length ? text.match(AGE) : null;
    if (age)
      warn(`[${where}] ${path}: a year and an age in one text ("${years[0][1]}" ... "${age[0]}") - the sum is right for one year only`);
  };
  const walk = (node, pool, id, path) => {
    const where = id ? `${pool}/${id}` : pool;
    if (typeof node === 'string') { check(node, where, path); return; }
    if (Array.isArray(node)) { node.forEach((x, i) => walk(x, pool, x?.id ?? id, x?.id ? '' : `${path}[${i}]`)); return; }
    if (node && typeof node === 'object')
      for (const [k, v] of Object.entries(node)) if (!NOT_TEXT.has(k)) walk(v, pool, id, path ? `${path}.${k}` : k);
  };
  for (const [pool, data] of Object.entries(DB)) walk(data, pool, '', '');

  // The interface strings too: a year in a label overtakes itself the same way.
  const dict = (await import(`../src/i18n/${LANG}.js`))[LANG] ?? {};
  for (const [key, text] of Object.entries(dict)) if (typeof text === 'string') check(text, `i18n/${key}`, '');
}

/* ---------- Output ---------- */
const section = (title, list, sym) => {
  console.log(`\n${title} (${list.length})`);
  list.forEach(m => console.log(` ${sym} ${m}`));
};
section('ERRORS', errors, '✗');
section('WARNINGS', warns, '!');
section('INFO', infos, 'i');
console.log(`\n${errors.length ? '❌ Faults found.' : '✅ The data is clean.'}`);
process.exit(errors.length ? 1 : 0);
