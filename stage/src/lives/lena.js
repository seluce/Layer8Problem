// Lena, the marketing intern: on the phone more than anybody (3.5), one of
// Chantal's smoothie round, locked in the basement once, and applying for the
// apprenticeship 'because everybody here is nice' (call_lena_bewerbung).
//
// Never shows a basement code: 0000 and 1234 are the player's to learn
// (sim/known.js), and nothing here draws them.
//
// Her desk is lenaSeat at the west end of the first floor; in at 8:40, out at
// 16:40, lunch at 12:16.

import { toCircle } from './circle.js';
import { buildsWithLena, snowmanRitual } from './snowman.js';
import { leaps, leapRitual } from './leaves.js';

const WED = 2, THU = 3, FRI = 4;

export default {
  id: 'lena',
  share: 0.45,
  addsVisits: true,

  rituals: [
    // after the rescue every morning a safety printout, filed (call_lena)
    { name: 'printout', at: [532, 548], place: 'markusPrinter', open: { seen: ['call_lena'] },
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(2, 4)], ['hands', 'idle', 'paper'], ['go', 'files'], ['face', 1], ['hands', 'reach', 'paper'], ['wait', 1.2], ['hands', 'idle', null], ['home']] },
    // Wednesday and Friday at half past ten, the smoothie round at Chantal's
    // desk (cof_meeting_1); each waits for the other, whoever is there first
    { name: 'smoothie', at: [628, 645], days: [WED, FRI], place: 'chantalSeat', keeps: true, gathers: true,
      steps: t => [['go', 'chantalSeat'], ['at', 170, 138], ['face', -1], ['hands', 'idle', 'smoothie'], ...t.waitFor(() => t.doing('chantal', 'smoothie') && t.near('chantal', 'chantalSeat', 40), 10), ['hands', 'drink', 'smoothie'], ['wait', t.spell(3, 5)], ['hands', 'idle', 'smoothie'], ['emote', 'heart'], ['wait', t.spell(3, 5)], ['hands', 'drink', 'smoothie'], ['wait', 1.4], ['home']] },
    // Wednesday the floor pilates beside Chantal (sq_workout_1), a beat behind
    { name: 'pilates', at: [866, 880], days: [WED], place: 'beanbag', keeps: true, gathers: true, open: { seen: ['sq_workout_1'] }, when: t => t.cued('pilates'),
      steps: t => [['go', 'beanbag'], ['at', 286, 147], ['face', -1], t.low('flat'), t.cue('pilatesLena'),
        ...[0, 1, 2, 3].flatMap(() => [['wait', 0.5], ['hands', 'cheer', null], ['wait', 1.2], ['hands', 'reach', null], ['wait', 0.7]]), ...t.waitFor(() => t.cued('pilatesOver'), 6), ['hands', 'reach', null], ['wait', 0.8], ['emote', 'sweat'], ['wait', 1.4], t.rise, ['home']] },
    // Thursday Chantal's circle in the lunch break (circle.js)
    { name: 'circle', at: [725, 736], days: [THU], place: 'meetingTable', keeps: true, gathers: true,
      steps: t => [...toCircle('lena'), t.cue('circleLena'), ...t.waitFor(() => t.cued('praiseLena'), 14), ...t.onlyIf(() => t.cued('praiseLena'), [['emote', 'heart'], ['hands', 'clap', null], ['wait', 1.4], ['hands', 'idle', null]]),
        ...t.waitFor(() => t.cued('circleOver'), 12), ['hands', 'clap', null], ['wait', 1], ['stand']] },
    // the cherry blossom behind the car park in April (sim/season.js), and
    // herself with it; some of it comes back in with her
    { name: 'blossom', at: [655, 690], place: 'entrance', when: t => t.trees === 'blossom' && !t.wet,
      steps: t => [['go', 'entrance'], ['at', 578, 141], ['face', 1], ['hands', 'look', null], ['wait', 1.4], ['emote', 'heart'], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 4)], ['face', -1], ['hands', 'selfie', 'phone'], ['wait', t.spell(3, 4)],
        t.leafIn('lena', 90), ['emote', 'heart'], ['wait', 1.2], ['go', 'entrance'], ['home']] },
    // the snowman, after lunch on a day with snow enough (snowman.js)
    snowmanRitual(buildsWithLena),
    // and into Egon's heap of leaves, on a day in autumn (leaves.js)
    leapRitual(leaps),
    // Friday at home time, a selfie at the door, from the second week on
    { name: 'friday_selfie', at: [985, 996], days: [FRI], place: 'entrance', keeps: true, open: { tier: 'known' },
      steps: t => [['go', 'entrance'], ['face', -1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
  ],

  habits: [
    // a voice message at the corridor door, the phone flat in front of her mouth
    { name: 'voice_message', w: 1.4, at: [520, 720], place: 'og1Door',
      steps: t => [['go', 'og1Door'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(4, 7)], ['hands', 'look', 'phone'], ['wait', 1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['home']] },
    // the phone at her desk, a lot
    { name: 'phone', again: 60, w: 1.2, place: 'lenaSeat',
      steps: t => [['home'], ['hands', 'call', 'phone'], ['wait', t.spell(6, 10)], ['emote', t.oneOf(['heart', '!', 'note'])], ['wait', t.spell(3, 5)], ['hands', 'type', null]] },
    // after the basement: a look at the ceiling for spiders (call_locked_in)
    { name: 'spiders', w: 0.6, at: [780, 990], place: 'lenaSeat', open: { seen: ['call_locked_in'] },
      steps: t => [['home'], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['hands', 'shiver', null], ['wait', 1], ['emote', 'sweat'], ['hands', 'type', null]] },
    // the application handed in on the fourth floor (call_lena_bewerbung)
    { name: 'application', w: 1.2, again: 600, place: 'hrSeat', open: { seen: ['call_lena_bewerbung'] },
      steps: t => [['hands', 'idle', 'folder'], ['go', 'hrSeat'], ['at', 116, 138], ['face', -1], ['hands', 'show', 'folder'], ['wait', t.spell(2, 4)], ['hands', 'idle', null], ['emote', 'heart'], ['home']] },
  ],

  visits: [
    // the cake she promised, the morning after the rescue (call_lena, answer 1)
    { name: 'cake', w: 4, again: 600, at: [480, 720], place: 'coffee', open: { given: ['call_lena', 1, 'Kuchen'], ago: [1, 1] },
      steps: t => [['hands', 'idle', 'cake'], ['go', 'coffee'], ['face', -1], ['hands', 'push', 'cake'], ['wait', 1.2], ['hands', 'idle', null], ['go', 'itDoorIn'], ['face', 1], ['hands', 'wave', null], ['wait', 1.2], ['emote', 'heart'], ['wait', t.spell(1, 2)], ['home']] },
    // thanks in passing at the IT door, after she has been told how the code
    // was found (call_lena_keller)
    { name: 'thanks', w: 2, again: 600, place: 'itDoorIn', open: { seen: ['call_lena_keller'] },
      steps: () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'wave', null], ['wait', 1.2], ['emote', 'heart'], ['home']] },
  ],
};
