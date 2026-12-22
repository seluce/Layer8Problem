// Markus, sales: the phone at his ear, the watch on show, 'Zeit ist Geld!'
// (data_chars) and the first to go home. Always the lift. He never opens a
// printer, he rings somebody (call_markus, call_markus_papier). No sunglasses
// before he has earned them (path_markus_success, ach_closer).
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.markus.<name>`.
//
// His floor is the first: the sales office at the east end (markusSeat, the
// printer at its wall, the deal bell above it), the meeting table, the
// corridor to the stairs. The IT floor's own day has him at 9:05, 13:10 and at
// its printer at 16:00 (sim/life.js ROUTINE), lunch at 12:04: his rituals
// keep clear of all four.
//
// His week, 'the deal of the week': on Monday he asks Müller about the
// weekend on his way out of the lift (mood_normal_5); on Tuesday the
// printer-leasing man Gabi sent up meets him (rep_gabi_filler_good_1, answer
// 1: 'Der Vertriebler nervt den Vertriebler'); on Wednesday a second duel
// with the printer; on Thursday the last schnitzel at the counter
// (lunch_schnitzel_gate) and the bell for it; on Friday two meetings at two
// (fm_friday), and gone by half past three.

import { CH, W, env } from '../sim/state.js';
import { emote, note, printerJam, say } from '../sim/life.js';

const MON = 0, TUE = 1, WED = 2, THU = 3, FRI = 4;
// the sales team's bell on the wall (render/pokes.js dealBell, x 842)
const BELL = [846, 130];
const pace = t => [['hands', 'phone', 'phone'], ['wait', t.spell(2, 4)]];

export default {
  id: 'markus',
  share: 0.5,
  // the first to go: straight after the IT floor's printer at 16:00, and
  // before Chantal (16:05). Not earlier: that printer is his in the floor's
  // own day, and it would fetch him back out of the lift after he had gone.
  // On Friday at half past three (fm_friday, EIGENLEBEN 9.4), and the floor's
  // printer at four goes without him (routineWeek).
  daytime: [{ leave: 930, open: { days: [FRI] } }, { leave: 962 }],
  // the boss's radar high: being seen with IT is no good to him
  holdVisits: { vals: { b: ['>=', 70] } },

  rituals: [
    // 8:25, the printer duel: pressed, waited, arms crossed, a kick, and the
    // red light stays red; then he rings somebody instead of opening a flap
    { name: 'printer_duel', at: [505, 530], place: 'markusPrinter',
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'push', null], ['wait', 1], ['hands', 'cross', null], ['wait', t.spell(3, 5)], ['hands', 'kick', null], ['wait', 0.8], ['emote', 'anger'],
        ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 4)], ['emote', '!'], ['hands', 'idle', null], ['home']] },
    // Wednesday 15:00 the second duel (EIGENLEBEN 9.4: 'Mi: zwei
    // Druckerduelle'); once he has seen the boss lose to it
    // (boss_printer_rage) he no longer speaks to it, he turns his back on it
    { name: 'printer_again', at: [896, 914], days: [WED], place: 'markusPrinter', keeps: true, open: { not: { seen: ['boss_printer_rage'] } },
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'push', null], ['wait', 1], ['hands', 'cross', null], ['wait', t.spell(3, 5)], ['hands', 'push', null], ['wait', 0.6], ['hands', 'kick', null], ['wait', 0.8], ['emote', 'anger'],
        ['hands', 'phoneup', 'phone'], ['wait', t.spell(2, 3)], ['emote', '!'], ['hands', 'idle', null], ['home']] },
    { name: 'printer_back', at: [896, 914], days: [WED], place: 'markusPrinter', keeps: true, open: { seen: ['boss_printer_rage'] },
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'push', null], ['wait', 1], ['face', -1], ['hands', 'cross', null], ['wait', t.spell(4, 6)], ['emote', '...'], ['wait', 1],
        ['hands', 'phoneup', 'phone'], ['wait', t.spell(2, 3)], ['hands', 'idle', null], ['home']] },
    // Thursday after the schnitzel, the bell for it: rung twice, both arms
    // up, a look round the office for anybody who saw
    { name: 'schnitzel_bell', at: [806, 824], days: [THU], place: 'markusSeat', keeps: true,
      steps: t => [['home'], ['emote', 'money'], ['wait', 0.8], ['go', 'markusSeat'], ['at', ...BELL], ['face', 1], ['hands', 'reach', null], ['wait', 0.6], ['hands', 'idle', null], ['wait', 0.4], ['hands', 'reach', null], ['wait', 0.8],
        ['hands', 'cheer', null], ['wait', t.spell(1.6, 2.2)], ['face', -1], ['wait', 0.8], ['emote', '!'], ['face', 1], ['wait', 0.6], ['home']] },
    // Tuesday, the printer-leasing man Gabi sent up (rep_gabi_filler_good_1,
    // answer 1, his sign `to_sales` in lives/guests.js): up out of his chair
    // at him, pitching back while the other pitches, until the man gives up
    { name: 'vendor', at: [812, 876], days: [TUE], place: 'markusSeat', keeps: t => !!t.guestWhere('vendor'), open: { given: ['rep_gabi_filler_good_1', 1, 'Markus'] }, when: t => t.guestNear('vendor', 'markusSeat', 50),
      steps: t => [['home'], ['stand'], ['face', 1], ['hands', 'point', null], ['wait', 1.2], t.cue('pitchBack'), ['emote', 'money'], ['wait', 1.4], ['hands', 'show', 'watch'], ['wait', 1.4],
        ['hands', 'point', null], ['wait', 1.2], ...t.waitFor(() => t.cued('vendorGives') || !t.guestNear('vendor', 'markusSeat', 60), 3), ['emote', '!'], ['hands', 'phoneup', 'phone'], ['wait', t.spell(1.6, 2.4)],
        t.uncue('pitchBack'), t.uncue('vendorGives'), ['home']] },
    // 10:28, 'Ich habe zehn Minuten' (meet_neuling_1): at the head of the
    // meeting table, pointing, staying eleven, out on the phone
    { name: 'ten_minutes', at: [628, 652], place: 'meetingTable',
      steps: t => [['go', 'meetingTable'], ['at', 610, 139], ['sit', -1], ['hands', 'point', null], ['wait', 1.6], ['emote', '!'], ['wait', t.spell(4, 6)], ['hands', 'point', null], ['wait', 1.4],
        ['emote', 'money'], ['wait', t.spell(3, 5)], ['stand'], ['hands', 'phone', 'phone'], ['wait', 1.2], ['home']] },
    // 14:00 in the IT floor's stairwell, passing through: the phone up, loud
    // (call_hotline_queue_2c). Friday the sales team has two meetings at two
    // (fm_friday), and he walks between them.
    // Not on the Tuesday the printer-leasing man comes up to him (vendor).
    { name: 'stair_call', at: [836, 852], days: [MON, TUE, WED, THU], where: 'og2', place: 'stairs', open: { not: { days: [TUE], given: ['rep_gabi_filler_good_1', 1, 'Markus'] } },
      steps: t => [['go', 'stairs'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['hands', 'yell', 'phone'], ['wait', 1.6], ['emote', '!'], ['hands', 'phoneup', 'phone'], ['wait', t.spell(2, 4)], ['home']] },
    // Friday at eleven, up to the boss's green with a putter of his own: his
    // ball stays just short of the hole, a shrug, and the boss may win
    // (lives/wichtig.js golf_markus)
    { name: 'golf', at: [652, 668], days: [FRI], place: 'ceoGolf', keeps: true, gathers: true,
      steps: t => [['hands', 'idle', 'putter'], ['go', 'ceoGolf', -80], ['face', 1], ...t.waitFor(() => t.cued('golfOpen'), 10), ...t.onlyIf(() => t.cued('golfOpen'), [...t.guestPutt(), ['hands', 'shrug', 'putter'], ['emote', '...'], ['wait', 1.4], t.cue('golfMarkus'),
        ['at', 776, 139], ['face', 1], ['hands', 'idle', 'putter'], ...t.waitFor(() => t.cued('golfWon'), 6), ['hands', 'clap', null], ['wait', 2.2]]), ['hands', 'idle', 'putter'], ['home']] },
    { name: 'two_meetings', at: [836, 852], days: [FRI], place: 'meetingTable', keeps: true,
      steps: t => [['go', 'meetingTable'], ['face', 1], ['hands', 'point', null], ['wait', t.spell(2, 3)], ['go', 'og1Door'], ['face', -1], ['hands', 'phone', 'phone'], ['wait', t.spell(2, 3)],
        ['go', 'meetingTable'], ['face', -1], ['hands', 'point', null], ['wait', t.spell(2, 3)], ['go', 'og1Door'], ['emote', 'sweat'], ['wait', 1], ['home']] },
    // from 15:25 Solitaire on the phone, leaning back; 'Zeit ist Geld!' now
    // and then without looking up (fm_countdown_coats)
    { name: 'solitaire', at: [925, 948], days: [MON, TUE, WED, THU], place: 'markusSeat',
      steps: t => [['home'], ['hands', 'lean', 'phone'], ['wait', t.spell(8, 12)], ['emote', 'money'], ['wait', 1.4], ['hands', 'look', 'phone'], ['wait', t.spell(6, 9)], ['hands', 'lean', 'phone'], ['wait', t.spell(5, 8)], ['hands', 'idle', null], ['hands', 'type', null]] },
  ],

  habits: [
    // the sleeve pushed back, the watch held up for two seconds (cof_markus_flex_1)
    { name: 'watch', again: 90, w: 1, place: 'markusSeat',
      steps: () => [['home'], ['hands', 'show', 'watch'], ['wait', 2], ['emote', 'money'], ['hands', 'idle', null], ['hands', 'type', null]] },
    // after a call, the deal bell, a cheer, and a look round; twice a day at most
    { name: 'deal_bell', w: 1.2, again: 240, place: 'markusPrinter',
      steps: t => [['home'], ['hands', 'call', null], ['wait', t.spell(3, 5)], ['emote', 'money'], ['go', 'markusSeat'], ['at', ...BELL], ['face', 1], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'cheer', null], ['wait', 1.4],
        ['face', -1], ['wait', 0.6], ['face', 1], ['emote', '!'], ['wait', 1], ['home']] },
    // up and down the first floor's corridor on the phone (call_markus_ambush_1)
    { name: 'corridor_call', w: 1.6, at: [520, 720], place: 'og1Door',
      steps: t => [['go', 'og1Door'], ...pace(t), ['at', 380, 128], ...pace(t), ['at', 520, 128], ...pace(t), ['hands', 'yell', 'phone'], ['wait', 1.6], ['emote', t.oneOf(['money', '!'])], ['home']] },
    // a selfie in front of the cars, three times; dry days only (srv_fremder_stick_2a)
    { name: 'selfie', w: 0.7, at: [500, 560], place: 'parking', open: { not: { weather: ['rain'] } },
      steps: t => [['go', 'parking'], ['face', -1], ...[0, 1, 2].flatMap(() => [['hands', 'selfie', 'phone'], ['wait', t.spell(1.2, 1.8)], ['hands', 'idle', 'phone'], ['wait', 0.8]]), ['emote', 'heart'], ['home']] },
    // after the cloud (srv_cloud): he knocks on things as on a bonnet
    { name: 'knock', w: 1, place: 'markusPrinter', open: { seen: ['srv_cloud'] },
      steps: () => [['go', 'markusPrinter'], ['face', 1], ['hands', 'push', null], ['wait', 0.4], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'push', null], ['wait', 0.4], ['hands', 'nod', null], ['wait', 1.2], ['emote', 'money'], ['home']] },
    // dictating to his phone on the way ('PUNKT. Ausrufezeichen.', mail_markus_siri)
    { name: 'dictation', w: 1, place: 'og1Door', open: { seen: ['mail_markus_siri'] },
      steps: t => [['go', 'og1Door'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(2, 3)], ['emote', '!'], ['wait', 1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(2, 3)], ['emote', '!'], ['home']] },
    // 'Squeeze the Deal', in the free hand while he talks (rep_markus_simple_good_2a)
    { name: 'stress_ball', w: 1.2, at: [500, 720], place: 'markusSeat', open: { given: ['rep_markus_simple_good_2a', 0, 'Squeeze the Deal'] },
      steps: t => [['home'], ['hands', 'call', null], ['wait', 1], ...[0, 1, 2].flatMap(() => [['hands', 'push', 'ball'], ['wait', 0.5], ['hands', 'idle', 'ball'], ['wait', 0.5]]), ['emote', 'money'], ['wait', t.spell(1, 2)], ['hands', 'type', null]] },
    // the espresso machine in his office (rep_markus_simple_good_2a)
    { name: 'espresso', w: 1, place: 'markusSeat', open: { seen: ['rep_markus_simple_good_2a'] },
      steps: t => [['home'], ['hands', 'drink', 'mug'], ['wait', 1.4], ['hands', 'idle', 'mug'], ['wait', t.spell(3, 5)], ['emote', 'heart'], ['hands', 'drink', 'mug'], ['wait', 1], ['hands', 'type', null]] },
    // the gym signal on the hour (sq_alpha_2a): a flexed arm for the phone
    { name: 'gym_signal', w: 1.2, place: 'markusSeat', open: { seen: ['sq_alpha_2a'] },
      steps: t => [['home'], ['stand'], ['hands', 'selfie', 'phone'], ['wait', 1.2], ['hands', 'cheer', null], ['wait', 1.2], ['hands', 'selfie', 'phone'], ['wait', t.spell(1, 2)], ['emote', 'money'], ['home']] },
    // The Closer (ach_closer): a glass of whisky at his desk on Friday at three
    { name: 'whiskey', w: 3, at: [900, 928], days: [4], place: 'markusSeat', open: { badge: 'ach_closer' },
      steps: t => [['home'], ['hands', 'drink', 'whiskey'], ['wait', 1.4], ['hands', 'idle', 'whiskey'], ['wait', t.spell(5, 8)], ['hands', 'drink', 'whiskey'], ['wait', 1.2], ['emote', 'money'], ['hands', 'type', null]] },
    // after the adjourned deal (cof_markus_termin_2b): alone at the meeting
    // table before he goes, the phone flat on it
    { name: 'alone', w: 0.8, at: [900, 958], place: 'meetingTable', open: { seen: ['cof_markus_termin_2b'] },
      steps: t => [['go', 'meetingTable'], ['at', 568, 134], ['sit', 1], ['hands', 'look', 'phone'], ['wait', t.spell(6, 9)], ['emote', '...'], ['wait', t.spell(4, 6)], ['stand'], ['home']] },
  ],

  visits: [
    // up and down the IT floor's corridor on the phone (as before his own day)
    { name: 'pacing', w: 2.4, place: 'hallMid',
      steps: t => [['go', 'hallMid'], ...[0, 1, 2].flatMap(i => [...pace(t), ['go', i % 2 ? 'hallMid' : 'ficusPhoto']]), ['hands', 'yell'], ['wait', 2], ['emote', t.oneOf(['money', 'anger', '!'])], ['home']] },
    { name: 'printer', w: 1, place: 'printer',
      steps: t => [['go', 'printer'], ['face', 1], ['hands', 'cross'], ['wait', t.spell(3, 6)], ['emote', 'anger'], ['hands', 'look', 'paper'], ['wait', 2], ['home']] },
    { name: 'coffee', w: 1, place: 'coffee',
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'look'], ['wait', t.spell(2.5, 4)], ['hands', 'idle', 'mug'], ['hands', 'drink'], ['wait', 2], ['home']] },
    // leaning in the IT door, grinning, saying nothing (sq_elearning_2c)
    { name: 'doorframe', w: 1.2, at: [780, 960], place: 'itDoorIn',
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'lean', null], ['wait', t.spell(8, 14)], ['emote', 'money'], ['wait', t.spell(4, 8)], ['home']] },
    // leaning on the coffee machine with a pitch, the spout covered (cof_markus_pitch_1)
    { name: 'coffee_hog', w: 1.2, at: [540, 660], place: 'coffee',
      steps: t => [['go', 'coffee'], ['face', 1], ['hands', 'lean', null], ['wait', t.spell(6, 10)], ['hands', 'phone', 'phone'], ['wait', t.spell(3, 5)], ['emote', 'money'], ['wait', 1.4], ['home']] },
    // the pastrami sandwich in the fridge (cof_stolen_sandwich_1), and after
    // Egon ate it (cof_stolen_sandwich_2b) the look in there is a cross one
    { name: 'pastrami', w: 1.2, again: 150, place: 'fridge', open: { seen: ['cof_stolen_sandwich_1'], not: { seen: ['cof_stolen_sandwich_2b'] } },
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
    { name: 'pastrami_gone', w: 1.2, again: 150, place: 'fridge', open: { seen: ['cof_stolen_sandwich_2b'] },
      steps: t => [['go', 'fridge'], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['emote', 'anger'], ['hands', 'cross', null], ['wait', 1.4], ['home']] },
    // the book left on Müller's desk ('Die 4-Stunden-Woche', cof_markus_pitch_2c)
    { name: 'book_gift', w: 1, again: 600, place: 'behind', open: { seen: ['cof_markus_pitch_2c'] },
      steps: () => [['go', 'behind'], ['face', 1], ['hands', 'push', 'book'], ['wait', 1], ['hands', 'idle', null], ['emote', 'money'], ['wait', 0.8], ['home']] },
    // button 2 (path_lampen_kaffee): pressed once, the cup held to his chest
    { name: 'button_two', w: 1.4, place: 'coffee', open: { flag: 'path_lampen_kaffee' },
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'push', null], ['wait', 0.6], ['hands', 'idle', 'mug'], ['wait', t.spell(3, 5)], ['emote', '...'], ['home']] },
    // on good terms: a thumbs up into the IT room (fm_gossip_markus)
    { name: 'thumbs', w: 1.4, place: 'itDoorIn', open: { regard: 'friendly' },
      steps: () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'thumbs', null], ['wait', 1.4], ['emote', 'money'], ['hands', 'idle', null], ['home']] },
    // badly: turned away, louder on the phone (fm_shout_markus)
    { name: 'loud_call', w: 1.6, place: 'hallMid', open: { regard: 'cool' },
      steps: t => [['go', 'hallMid'], ['face', -1], ['hands', 'phone', 'phone'], ['wait', t.spell(3, 5)], ['hands', 'yell', 'phone'], ['wait', 2], ['emote', 'money'], ['hands', 'yell', 'phone'], ['wait', 1.6], ['home']] },
  ],

  // Thursday is schnitzel Thursday (lunch_schnitzel_gate): at the counter he
  // points at the last one, the cook crosses his arms, and he takes it anyway
  counter: [
    { name: 'schnitzel', days: [THU], food: 'schnitzel',
      // the cook may be at the back table with his cloth: he points at it until
      // the man is back behind the counter
      steps: t => [['hands', 'point', null], ['wait', 1.2], ...t.waitFor(() => t.there('koch', 'cookSpot', 60), 4), ['react', 'koch', [['hands', 'cross', null], ['wait', 2]]], ['emote', 'money'], ['wait', 1.4], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'cross', null], ['wait', 1.2]] },
  ],

  // the IT floor's own lines of his (sim/life.js ROUTINE), in its step words
  routineWeek: [
    // Monday 9:05, out of the lift: the weekend asked after at Müller's desk
    // ('Und, gutes Wochenende gehabt?' - 'Mhm.', mood_normal_5), and then the
    // printer as on every other morning
    // - but only if Müller is at his desk; he waits three minutes for him,
    // and asks an empty chair nothing
    { at: 545, name: 'weekend', days: [
      () => {
        const there = c => { const m = CH.mueller; return !!m && m.visible && !m.off && Math.abs(m.x - c.x) < 40; };
        let from = 0, asked = false;
        return [['elevOut'], ['prop', 'phone'], ['pose', 'phone'], ['go', 'behind'], ['face', 1], ['pose', 'idle'], ['do', () => { from = env.time; }], ['until', () => there(CH.markus) || env.time - from > 3, 60],
          ['do', c => { asked = there(c); if (asked) { say(c, 2); note('routine.markus.weekend', c.x, 2, c.id); } else emote(c, '?', 1.4); }], ['wait', 1.4],
          ['do', c => { if (asked && there(c)) emote(CH.mueller, '...', 1.8); }], ['wait', 1.6],
          ['pose', 'phone'], ['go', 'printer'], ['face', 1], ['pose', 'idle'], ['do', () => { W.printer = 'printing'; W.printT = 4; }], ['wait', 4], ['do', c => printerJam(c)]];
      },
    ] },
    // Friday he has gone by half past three: the printer at four without him
    { at: 960, name: 'print2', days: [, , , , () => []] },
  ],
};
