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
// her rituals keep clear of all four.
import { W } from '../sim/state.js';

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

  rituals: [
    // in at 7:38: the pens laid parallel, three seconds, then the computer
    { name: 'tidy_desk', at: [460, 490], place: 'elsterSeat',
      steps: t => [['home'], ['hands', 'tinker', 'pen'], ['wait', t.spell(2.6, 3.4)], ['hands', 'idle', null], ['wait', 0.8], ['hands', 'tinker', 'pen'], ['wait', 1.4], ['emote', 'note'], ...atDesk] },
    // 9:40 airing on the IT floor: the window tilted, the stopwatch set, closed
    // again five minutes later and written down (fm_weather_draft, sq_window_1).
    // Cold or not; in the rain she shivers through it.
    { name: 'airing', at: [578, 598], where: 'og2', place: 'kwin',
      steps: t => [['go', 'kwin'], ['face', 1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'look', 'watch'], ['wait', 1.6], ['hands', t.rain ? 'shiver' : 'idle', 'watch'], ['wait', t.spell(12, 16)],
        ['hands', 'look', 'watch'], ['wait', 1.2], ['emote', '!'], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'write', 'clipboard'], ['wait', 2], ['home']] },
    // after the radio has said it (fm_notice_fridge, 'heute um vierzehn Uhr'):
    // the fridge is cleared at two, the notes come off with it. Friday has its
    // own clearing at half past two (traces/friday.js).
    { name: 'fridge_purge', at: [838, 866], days: [0, 1, 2, 3], where: 'og2', place: 'fridge', open: { heard: 'fm_notice_fridge' },
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(4, 6)], ['do', () => { W.fridgeNotes = 0; }],
        ['hands', 'carry', 'box'], ['go', 'bin'], ['face', -1], ['wait', 2], ['emote', 'note'], ['hands', 'idle', null], ['home']] },
    // 15:00 filing: punched, stapled twice, the ruler laid against it, and the
    // top shelf reached with the arm at full stretch (rep_elster_simple_bad_2a)
    { name: 'filing', at: [880, 912], place: 'files',
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'tinker', 'papers'], ['wait', t.spell(3, 5)], ['hands', 'tinker', 'stapler'], ['wait', 0.7], ['hands', 'idle', 'stapler'], ['wait', 0.4],
        ['hands', 'tinker', 'stapler'], ['wait', 0.7], ['hands', 'look', 'file'], ['wait', 2], ['hands', 'reach', 'file'], ['wait', 2.2], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'idle', null], ['wait', 1], ['home']] },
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
      steps: t => [['go', 'meetingTable'], ['at', 550, 139], ['sit', 1], ['hands', 'look', 'folder'], ['wait', t.spell(4, 6)], ['hands', 'write', 'folder'], ['wait', 1.6], ['emote', '?'],
        ['wait', 1.2], ['hands', 'write', 'folder'], ['wait', t.spell(3, 5)], ['stand'], ['hands', 'idle', null], ['home']] },
    // inventory numbers: the printer, the shelves, ticked off on the clipboard;
    // once a day at most (rep_elster_filler_bad_1)
    { name: 'inventory', w: 0.8, again: 600, place: 'markusPrinter',
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(2.4, 3.4)], ['hands', 'write', 'clipboard'], ['wait', 1.4],
        ['go', 'files'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(2, 3)], ['hands', 'write', 'clipboard'], ['wait', 1.4], ['emote', 'note'], ['home']] },
    // Tuesday is for stationery: the cupboard open, a box out, the cupboard shut
    { name: 'stationery', again: 600, w: 1.6, days: [1], place: 'files',
      steps: t => [['go', 'files'], ['face', 1], ['hands', 'reach', null], ['wait', 1.6], ['hands', 'carry', 'box'], ['wait', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(2, 3)],
        ['hands', 'write', 'clipboard'], ['wait', 1.2], ['hands', 'push', null], ['wait', 0.8], ['home']] },
    // Thursday files the week: once more to the shelves, the arms full
    { name: 'files_more', w: 1.4, days: [3], place: 'files',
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
    { name: 'fridge_week', w: 2.4, at: [480, 720], days: [0], place: 'fridge',
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(8, 12)], ['hands', 'write', 'clipboard'], ['wait', 3],
        ['hands', 'inspect', 'clipboard'], ['wait', t.spell(5, 8)], ['emote', 'note'], ['hands', 'write', 'clipboard'], ['wait', 2], ['home']] },
    // Wednesday: is there sparkling wine for the hump-day party (fm_wednesday)?
    { name: 'sparkling', w: 1.6, days: [2], place: 'fridge',
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'inspect', null], ['wait', t.spell(3, 4)], ['emote', '?'], ['wait', 1.2], ['hands', 'cross', null], ['wait', 1.4], ['home']] },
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
