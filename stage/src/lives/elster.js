// Frau Elster, head of accounts: formal, not unkind ('Ordnung ist Fürsorge',
// srv_gabi_tipp_2a), reads everything and notes everything, small, cold and
// alone with Rüdiger at home. Rüdiger never comes into the house: he is on
// her phone and in a frame, nothing more (srv_crying_elster, fm_staff_ruediger).
// No nuts near her, no tears outside the scenes.
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.elster.<name>`.
//
// Her floor is the first: the office at elsterSeat, the shelves (`files`), the
// meeting room's table, the printer at the far end. She always takes the
// stairs. The IT floor's own day already has her at the fridge at 8:40 and
// 15:35 and at the bin at 11:40 (sim/life.js ROUTINE), and lunch at 11:52:
// her rituals keep clear of all four, but for Friday's lunch, which she eats
// at her desk after the deadline.
//
// Her week: Monday the fridge's inventory for the week, Tuesday the
// stationery and Holger's toner, Wednesday the sparkling wine for the
// hump-day party looked for, Thursday the week filed and the birthday round
// at box K1 (lives/k1.js), Friday the deadline at twelve.
import { W } from '../sim/state.js';
import { K1_AT, K1_OPEN, k1Stands } from './k1.js';

const MON = 0, TUE = 1, WED = 2, THU = 3, FRI = 4;

// the events in which Rüdiger is named, at the earliest she may look at him
const RUEDIGER = [{ seen: ['rep_elster_story_2a', 'rep_elster_story_2b', 'call_elster_excel_2b'] }, { given: ['rep_elster_story_1', 1] },
  { given: ['srv_crying_elster', 1] }, { given: ['call_elster_excel', 2] }, { heard: 'fm_staff_ruediger' }];
// at her desk, upright, the clipboard flat on the table
const atDesk = [['home'], ['hands', 'type', null]];

export default {
  id: 'elster',
  // 'kein Handy': the phone at the desk only for Rüdiger, and that is hers
  refuses: ['phone'],
  share: 0.5,
  // aggro that high: she keeps off the IT floor until it has come down
  holdVisits: { vals: { a: ['>=', 85] } },
  // Friday's deadline is at twelve: she eats at her desk once it has passed
  noLunch: [{ open: { days: [FRI] } }],

  rituals: [
    // in at 7:38: the pens laid parallel, three seconds, then the computer
    { name: 'tidy_desk', at: [460, 490], place: 'elsterSeat',
      steps: t => [['home'], ['hands', 'tinker', 'pen'], ['wait', t.spell(2.6, 3.4)], ['hands', 'idle', null], ['wait', 0.8], ['hands', 'tinker', 'pen'], ['wait', 1.4], ['emote', 'note'], ...atDesk] },
    // Wednesday, when a cold goes round (sim/cold.js): a line on the floor in
    // the way to her desk, a hand's breadth at a time and straight, and she
    // looks along it from her side
    { name: 'distance', at: [530, 562], days: [WED], place: 'elsterSeat', keeps: true, when: t => t.lineDue,
      steps: t => [['hands', 'idle', 'tape'], ['at', 704, 128], ['face', 1], ['hands', 'look', 'tape'], ['wait', 1], t.lineBegins, t.low('crouch'), ['hands', 'tinker', 'tape'], ['wait', 1.2], t.rise, ['hands', 'idle', 'tape'],
        ['at', 702, 146], ['face', 1], t.low('crouch'), ['hands', 'tinker', 'tape'], ['until', () => t.lineAt(8), 12], t.rise, ['hands', 'idle', 'tape'], ['wait', 0.8], ['hands', 'look', null], ['wait', 1.4], ['emote', 'note'], ['wait', 1], ...atDesk] },
    // eleven o'clock on a summer's day, the fly on her files (sim/fly.js):
    // with the folder, and it is not there any more
    { name: 'fly', at: [656, 690], days: [MON, THU, FRI], place: 'elsterSeat', keeps: true, when: t => t.flyAt('og1'),
      steps: t => [['home'], ['hands', 'look', null], t.flyTo('desk'), ...t.waitFor(() => t.flyOn('desk'), 6),
        ...t.onlyIf(() => t.flyOn('desk'), [['wait', 1], ['hands', 'look', 'folder'], ['wait', 0.8], ['hands', 'cheer', 'folder'], ['wait', 0.7], ['hands', 'push', 'folder'], t.flyOff, ['wait', 0.5], ['hands', 'idle', 'folder'], ['emote', 'anger'], ['wait', 1.6]]), ...atDesk] },
    // 9:40 airing on the IT floor: the window tilted, the stopwatch set, closed
    // again five minutes later and written down (fm_weather_draft, sq_window_1).
    // Cold or not; in the rain she shivers through it.
    { name: 'airing', at: [578, 598], where: 'og2', place: 'kwin',
      steps: t => [['go', 'kwin'], ['face', 1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'look', 'watch'], ['wait', 1.6], ['hands', t.rain ? 'shiver' : 'idle', 'watch'], ['wait', t.spell(12, 16)],
        ['hands', 'look', 'watch'], ['wait', 1.2], ['emote', '!'], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'write', 'clipboard'], ['wait', 2], ['home']] },
    // Tuesday, the day for stationery: Holger comes with a receipt ('Toner gibt
    // es bei Frau Elster gegen Beleg', fm_ad_printer), she reads it, notes it,
    // and fetches him a cartridge from the shelves (his half: lives/guests.js)
    { name: 'toner', at: [600, 626], days: [TUE], place: 'elsterSeat', keeps: true, when: t => t.guestNear('holger', 'elsterSeat', 40),
      steps: t => [['home'], ['hands', 'look', null], ['wait', t.spell(1.6, 2.2)], ['emote', '?'], ['wait', 0.8], ['hands', 'write', 'clipboard'], ['wait', 1.2],
        ['go', 'files'], ['face', 1], ['hands', 'tinker', 'key'], ['wait', 1.2], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'carry', 'toner'],
        ['at', 674, 138], ['face', 1], ['hands', 'push', 'toner'], ['wait', 0.6], t.cue('tonerOut'), ['hands', 'idle', null], ['wait', 0.8], ['emote', 'note'], ['home']] },
    // Tuesday at eleven, up to the boss with a folder: a look left and right
    // at his portrait, the folder, and he nods (lives/wichtig.js whisper)
    { name: 'whisper', at: [646, 660], days: [TUE], place: 'og5Portrait', keeps: true, gathers: true,
      steps: t => [['hands', 'idle', 'folder'], ['go', 'og5Portrait', 14], ['face', -1], t.cue('whisperElster'), ...t.waitFor(() => t.cued('whisperBoss'), 10), ...t.onlyIf(() => t.cued('whisperBoss'), [['face', 1], ['wait', 0.8], ['face', -1], ['wait', 0.8],
        ['hands', 'show', 'folder'], t.cue('whisperFolder'), ['wait', 2.4], ['hands', 'nod', 'folder'], ...t.waitFor(() => t.cued('whisperOver'), 5)]), ['hands', 'idle', 'folder'], ['wait', 0.6], ['home']] },
    // Wednesday, the hump-day party: is there sparkling wine in the IT floor's
    // kitchen ('Sekt in der Kaffeeküche nicht abgerechnet werden kann. Wir haben
    // trotzdem welchen gesehen.', fm_wednesday)? She does not find it.
    { name: 'sparkling', at: [640, 690], days: [WED], where: 'og2', place: 'fridge',
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'inspect', null], ['wait', t.spell(3, 4)], ['emote', '?'], ['wait', 1.2], ['hands', 'cross', null], ['wait', 1.4], ['home']] },
    // Friday at twelve the week's deadline runs out (mail_elster_349,
    // 'Fristsetzung: Freitag, 12:00 Uhr'): upright at her desk, the watch, and
    // at one minute past the red pen
    { name: 'deadline', at: [712, 720], days: [FRI], place: 'elsterSeat', keeps: true,
      steps: t => [['home'], ['hands', 'idle', null], ['wait', 1.2], ['hands', 'look', 'watch'], ['wait', t.spell(1.6, 2.2)], ['hands', 'idle', null],
        ...t.waitFor(() => t.time >= 720, 8), ['hands', 'look', 'watch'], ...t.waitFor(() => t.time >= 721, 2), ['emote', '!'], ['wait', 0.6],
        ['hands', 'write', 'redpen'], ['wait', t.spell(2.4, 3.2)], ['hands', 'idle', null], ['emote', 'note'], ...atDesk] },
    // and then her lunch, out of the box she fetched from the fridge upstairs
    { name: 'desk_lunch', at: [722, 744], days: [FRI], place: 'elsterSeat', keeps: true,
      steps: t => [['home'], ['hands', 'idle', 'tupper'], ['wait', 1.4],
        ...Array.from({ length: 4 }, () => [['hands', 'drink', 'tupper'], ['wait', 0.9], ['hands', 'idle', 'tupper'], ['wait', t.spell(1.8, 2.6)]]).flat(), ['hands', 'idle', null], ...atDesk] },
    // Thursday at two the birthday round at box K1 (lives/k1.js): she waits for
    // the cake and its candles, takes the candles off, lays the ruler on twice
    // and cuts, and writes it down. No cake: the empty box written down.
    { name: 'birthday', at: [828, 838], days: [THU], where: 'og2', place: 'board', keeps: true, gathers: true, open: K1_OPEN, when: k1Stands,
      steps: t => [['go', 'board'], ['at', ...K1_AT.elster], ['face', 1], ['hands', 'idle', 'ruler'],
        ...t.waitFor(() => t.cued('k1Cake'), 12), ...t.waitFor(() => t.cued('k1Candles') || t.time >= 842, 12),
        ...t.onlyIf(() => t.cued('k1Cake'), [['emote', 'note'], ['wait', t.spell(2, 3)], ['hands', 'reach', 'ruler'], t.uncue('k1Candles'), ['wait', 1],
          ['hands', 'tinker', 'ruler'], ['wait', 1.4], ['hands', 'push', 'ruler'], ['wait', 0.8], ['hands', 'tinker', 'ruler'], ['wait', 1.2], ['hands', 'push', 'ruler'], t.cue('k1Cut'), ['wait', 1],
          ['hands', 'write', 'clipboard'], ['wait', t.spell(1.6, 2.2)], ['emote', 'note'], ['wait', 1.4]]),
        ...t.onlyIf(() => !t.cued('k1Cake'), [['hands', 'look', null], ['wait', 1.4], ['emote', '...'], ['hands', 'write', 'clipboard'], ['wait', 2]]),
        ['home']] },
    // after the radio has said it (fm_notice_fridge, 'heute um vierzehn Uhr'):
    // the fridge is cleared at two, the notes come off with it. Friday has its
    // own clearing at half past two (traces/friday.js).
    { name: 'fridge_purge', at: [838, 866], days: [MON, TUE, WED, THU], where: 'og2', place: 'fridge', open: { heard: 'fm_notice_fridge' },
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(4, 6)], ['do', () => { W.fridgeNotes = 0; }],
        ['hands', 'carry', 'box'], ['go', 'bin'], ['face', -1], ['wait', 2], ['emote', 'note'], ['hands', 'idle', null], ['home']] },
    // 15:00 filing: punched, stapled twice, the ruler laid against it, and the
    // top shelf reached with the arm at full stretch (rep_elster_simple_bad_2a)
    { name: 'filing', at: [880, 912], place: 'files',
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'tinker', 'papers'], ['wait', t.spell(3, 5)], ['hands', 'tinker', 'stapler'], ['wait', 0.7], ['hands', 'idle', 'stapler'], ['wait', 0.4],
        ['hands', 'tinker', 'stapler'], ['wait', 0.7], ['hands', 'look', 'file'], ['wait', 2], ['hands', 'reach', 'file'], ['wait', 2.2], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'idle', null], ['wait', 1], ['home']] },
    // Friday at four the desk is cleared for the weekend, to the last sheet: a
    // look, everything into the shelves, the top wiped down, and a look again
    { name: 'friday_desk', at: [958, 973], days: [FRI], place: 'elsterSeat', keeps: true,
      steps: t => [['home'], ['hands', 'look', null], ['wait', 1.2], ['hands', 'tinker', 'papers'], ['wait', t.spell(2, 3)], ['hands', 'reach', null], ['wait', 0.8], t.cue('deskClear'),
        ['hands', 'idle', 'folder'], ['go', 'files'], ['face', 1], ['hands', 'reach', 'folder'], ['wait', 1.6], ['hands', 'idle', null], ['wait', 0.6], ['home'],
        ['hands', 'push', null], ['wait', 1.2], ['hands', 'look', null], ['wait', 1.4], ['emote', 'note'], ['wait', 1], ['hands', 'nod', null], ['wait', 1.4], ...atDesk] },
    // 16:30 the petty cash in columns, counted three times, the box locked and
    // the lock tried twice (rep_elster_simple_good_1)
    { name: 'cash_count', at: [975, 992], place: 'elsterSeat',
      steps: t => [['home'], ['hands', 'tinker', 'coins'], ['wait', t.spell(3, 4)], ['emote', 'note'], ['hands', 'tinker', 'coins'], ['wait', t.spell(3, 4)], ['emote', 'note'],
        ['hands', 'tinker', 'coins'], ['wait', t.spell(3, 4)], ['emote', '!'], ['hands', 'push', null], ['wait', 0.6], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'push', null], ['wait', 0.6], ...atDesk] },
    // the desk cleared, one look at the phone, and home: Rüdiger needs his food
    { name: 'phone_home', at: [994, 1004], place: 'elsterSeat', open: RUEDIGER,
      steps: t => [['home'], ['hands', 'look', 'phone'], ['wait', t.spell(2.4, 3.2)], ['emote', 'heart'], ['wait', 1.4], ['hands', 'idle', null], ...atDesk] },
  ],

  habits: [
    // the adding machine: the strip grows, is torn off and pinned to the receipt
    { name: 'adder', again: 60, w: 1.6, place: 'elsterSeat',
      steps: t => [['home'], ['hands', 'type', null], ['wait', t.spell(6, 10)], ['hands', 'tinker', 'paper'], ['wait', 1.4], ['hands', 'tinker', 'stapler'], ['wait', 0.8], ['emote', 'note'], ...atDesk] },
    // the magnifier over a receipt, then the book (rep_elster_simple_bad_2b);
    // the mornings are for receipts
    { name: 'magnifier', again: 90, w: 1.4, at: [480, 720], place: 'elsterSeat',
      steps: t => [['home'], ['hands', 'inspect', 'magnifier'], ['wait', t.spell(3.6, 4.6)], ['emote', '?'], ['wait', 1], ['hands', 'write', 'book'], ['wait', t.spell(2, 3)], ...atDesk] },
    // question marks in pencil, the folder on her lap at the meeting table
    // (meet_audit_1), in the quiet of the afternoon
    { name: 'margins', w: 1.2, at: [840, 960], place: 'meetingTable',
      steps: t => [['go', 'meetingTable'], ['at', 610, 139], ['sit', -1], ['hands', 'look', 'folder'], ['wait', t.spell(4, 6)], ['hands', 'write', 'folder'], ['wait', 1.6], ['emote', '?'],
        ['wait', 1.2], ['hands', 'write', 'folder'], ['wait', t.spell(3, 5)], ['stand'], ['hands', 'idle', null], ['home']] },
    // inventory numbers: the printer, the shelves, ticked off on the clipboard;
    // once a day at most (rep_elster_filler_bad_1)
    { name: 'inventory', w: 0.8, again: 600, place: 'markusPrinter',
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(2.4, 3.4)], ['hands', 'write', 'clipboard'], ['wait', 1.4],
        ['go', 'files'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(2, 3)], ['hands', 'write', 'clipboard'], ['wait', 1.4], ['emote', 'note'], ['home']] },
    // Tuesday is for stationery: the cupboard open, a box out, the cupboard shut
    { name: 'stationery', again: 600, w: 1.6, days: [TUE], place: 'files',
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'reach', null], ['wait', 1.6], ['hands', 'carry', 'box'], ['wait', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(2, 3)],
        ['hands', 'write', 'clipboard'], ['wait', 1.2], ['hands', 'push', null], ['wait', 0.8], ['home']] },
    // Thursday files the week: once more to the shelves, the arms full
    { name: 'files_more', w: 1.4, days: [THU], place: 'files',
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'carry', 'papers'], ['wait', 1.4], ['hands', 'reach', 'file'], ['wait', t.spell(2, 3)], ['hands', 'tinker', 'stapler'], ['wait', 0.8], ['hands', 'reach', 'file'], ['wait', 2], ['home']] },
    // Rüdiger on the radio (fm_staff_ruediger): she stops typing and listens
    { name: 'radio', w: 4, again: 600, place: 'elsterSeat', open: { heard: 'fm_staff_ruediger' },
      steps: t => [['home'], ['hands', 'idle', null], ['wait', 1.2], ['emote', 'heart'], ['wait', t.spell(5, 7)], ['hands', 'look', 'phone'], ['wait', 2], ...atDesk] },
    // her stapler on top of the cupboard (rep_elster_simple_bad_2a, answer 2):
    // on tiptoe, the arm at full stretch, and she gives up
    { name: 'stapler', w: 1.2, again: 150, place: 'files', open: { given: ['rep_elster_simple_bad_2a', 2, 'Tacker'] },
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'reach', null], ['wait', 1.6], ['hands', 'idle', null], ['wait', 0.4], ['hands', 'reach', null], ['wait', 1.8], ['emote', 'anger'], ['hands', 'cross', null], ['wait', t.spell(2, 3)], ['home']] },
    // the folder 'Vorgänge M.' (cof_elster_razzia_2b, answer 1), taken out and read
    { name: 'folder_m', w: 1, again: 150, place: 'files', open: { given: ['cof_elster_razzia_2b', 1, 'Vorgänge M.'] },
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'reach', 'file'], ['wait', 1.2], ['hands', 'look', 'file'], ['wait', t.spell(3, 5)], ['hands', 'write', 'file'], ['wait', 1.6], ['emote', 'note'], ['hands', 'reach', 'file'], ['wait', 1], ['home']] },
    // the boss's radar high: the meeting room, the folder open, looking busy
    { name: 'meeting_folder', w: 1.8, place: 'meetingTable', open: { vals: { b: ['>=', 70] } },
      steps: t => [['go', 'meetingTable'], ['at', 610, 139], ['sit', -1], ['hands', 'look', 'folder'], ['wait', t.spell(8, 12)], ['hands', 'write', 'folder'], ['wait', 2], ['stand'], ['hands', 'idle', null], ['home']] },
    // after the cat whisperer: Rüdiger's photos, and the glasses pushed back up
    { name: 'photos', w: 1, again: 90, place: 'elsterSeat', open: { badge: 'ach_cat_whisperer' },
      steps: t => [['home'], ['hands', 'look', 'phone'], ['wait', t.spell(3, 4)], ['emote', 'heart'], ['wait', 1.6], ['hands', 'look', 'phone'], ['wait', 1.4], ['hands', 'scratch', null], ['wait', 0.8], ...atDesk] },
  ],

  visits: [
    // the fridge and its yoghurts, with the clipboard (as before her own day)
    { name: 'fridge', w: 1.6, place: 'fridge',
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(3, 6)], ['hands', 'write', 'clipboard'], ['wait', 2.5], ['emote', 'anger'], ['home']] },
    { name: 'board', w: 1, place: 'board',
      steps: t => [['go', 'board'], ['face', -1], ['hands', 'write', 'clipboard'], ['wait', t.spell(4, 7)], ['home']] },
    { name: 'desks', w: 1, place: 'itDoorIn',
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 6)], ['hands', 'write', 'clipboard'], ['wait', 2.5], ['emote', '...'], ['home']] },
    { name: 'sink', w: 0.8, place: 'sink',
      steps: t => [['go', 'sink'], ['face', -1], ['hands', 'wash', null], ['wait', t.spell(4, 7)], ['home']] },
    // a cup fished out of the paper bin with two fingers, looked at, sorted
    { name: 'sorting', w: 1, place: 'bin',
      steps: () => [['go', 'bin'], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'look', 'mug'], ['wait', 1.6], ['emote', '!'], ['hands', 'push', 'mug'], ['wait', 0.8], ['home']] },
    // Monday: the week's fridge inventory, longer, on a new list
    { name: 'fridge_week', w: 2.4, at: [480, 720], days: [MON], place: 'fridge',
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(8, 12)], ['hands', 'write', 'clipboard'], ['wait', 3],
        ['hands', 'inspect', 'clipboard'], ['wait', t.spell(5, 8)], ['emote', 'note'], ['hands', 'write', 'clipboard'], ['wait', 2], ['home']] },
    // after her audit at the machine (cof_elster_audit_1): the tally checked
    { name: 'tally', w: 1.2, at: [780, 990], place: 'coffee', open: { seen: ['cof_elster_audit_1'] },
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 4)], ['hands', 'write', 'pen'], ['wait', 1.4], ['hands', 'write', 'pen'], ['wait', 1.2], ['emote', 'note'], ['home']] },
    // the bean ratio (rep_elster_story_1): the magnifier at the machine, a shake of the head
    { name: 'ratio', w: 1, at: [480, 720], place: 'coffee', open: [{ seen: ['rep_elster_story_1'] }, { heard: 'fm_talk_pumpkin' }],
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'inspect', 'magnifier'], ['wait', t.spell(3, 5)], ['hands', 'write', 'book'], ['wait', 1.6],
        ['face', 1], ['wait', 0.4], ['face', -1], ['wait', 0.4], ['face', 1], ['wait', 0.4], ['face', -1], ['emote', '...'], ['home']] },
    // cool between them, and the floor lazy: the stopwatch beside the machine
    // (rep_elster_filler_bad_2)
    { name: 'stopwatch', w: 1.6, place: 'coffeeSide', open: { regard: 'cool', vals: { l: ['>', 50] } },
      steps: t => [['go', 'coffeeSide'], ['face', 1], ['hands', 'show', 'watch'], ['wait', 1.4], ['hands', 'look', 'watch'], ['wait', t.spell(6, 9)], ['emote', '!'], ['hands', 'write', 'clipboard'], ['wait', 2], ['home']] },
    // on good terms: a short nod in at the IT door
    { name: 'nod', w: 1.4, place: 'itDoorIn', open: { regard: 'friendly' },
      steps: () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'nod', null], ['wait', 1.2], ['hands', 'idle', null], ['wait', 0.6], ['home']] },
    // close: a plate on a cat napkin behind Müller's desk (call_elster_excel_2b)
    { name: 'plate', w: 1.2, again: 600, place: 'behind', open: { regard: 'close' },
      steps: () => [['go', 'behind'], ['face', 1], ['hands', 'carry', 'cake'], ['wait', 1.2], ['hands', 'push', 'cake'], ['wait', 1], ['hands', 'idle', null], ['emote', 'heart'], ['wait', 1], ['home']] },
    // war: she watches from the IT door, writing (rep_elster_nemesis_2a)
    { name: 'watching', w: 1.6, place: 'itDoorIn', open: { regard: 'hostile' },
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(4, 6)], ['hands', 'write', 'clipboard'], ['wait', 1.6], ['emote', 'anger'], ['face', -1], ['wait', 0.8], ['face', 1], ['wait', 1.2], ['home']] },
  ],
};
