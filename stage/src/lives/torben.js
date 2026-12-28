// Torben, the agile coach on the fourth floor: the feelings dance meeting
// (mail_meeting_1), auras ('distinctly less grey', cof_orgone_aura), three
// hearts on the intranet. Never touches technology, never offended.
//
// His desk is torbenDesk; the board, the beanbag and the training screen are
// his room. In at 9:22, out at 16:52, lunch at 12:22.

import { toCircle } from './circle.js';
import { buildsWithTorben, snowmanRitual } from './snowman.js';
import { filmsLeap, leapRitual } from './leaves.js';

const MON = 0, THU = 3;

export default {
  id: 'torben',
  share: 0.5,
  addsVisits: true,

  rituals: [
    // the stand-up, alone: the notes on his board moved round
    { name: 'standup', at: [572, 592], place: 'torbenBoard',
      steps: t => [['go', 'torbenBoard'], ['face', -1], ['hands', 'reach', 'paper'], ['wait', 1.2], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['hands', 'reach', 'paper'], ['wait', 1.2], ['emote', 'idea'], ['hands', 'clap', null], ['wait', 1], ['home']] },
    // Monday's feelings round at the training screen (mail_meeting_1)
    { name: 'feelings', at: [600, 618], days: [MON], place: 'trainingScreen', keeps: true,
      steps: t => [['go', 'trainingScreen'], ['face', 1], ['hands', 'clap', null], ['wait', 1.4], ['hands', 'dance', null], ['wait', t.spell(3, 5)], ['emote', 'heart'], ['hands', 'clap', null], ['wait', 1.2], ['home']] },
    // Thursday down to Chantal's circle in the lunch break (circle.js), where
    // he nods at everything - until she has had to be rescued from him
    // (call_chantal_hostage_1): then nobody asks him any more
    { name: 'circle', at: [721, 740], days: [THU], place: 'meetingTable', keeps: true, gathers: true, open: { not: { seen: ['call_chantal_hostage_1'] } },
      steps: t => [...toCircle('torben'), ...t.waitFor(() => t.cued('praiseLena'), 14), ['hands', 'nod', null], ['wait', 2], ['emote', 'heart'], ...t.waitFor(() => t.cued('circleOver'), 14), ['hands', 'clap', null], ['wait', 1.4], ['stand']] },
    // the snowman, after lunch on a day with snow enough (snowman.js)
    snowmanRitual(buildsWithTorben),
    // and into Egon's heap of leaves, on a day in autumn (leaves.js)
    leapRitual(filmsLeap),
    // two o'clock, breathing on the beanbag, the hands folded
    { name: 'breathing', at: [838, 858], place: 'torbenBeanbag',
      steps: t => [['go', 'torbenBeanbag'], ['sit', 1], ['hands', 'nod', null], ['wait', t.spell(8, 12)], ['emote', 'zzz'], ['wait', t.spell(4, 6)], ['emote', 'heart'], ['home']] },
  ],

  habits: [
    // feedback at somebody's desk on his floor: a thumb up and a heart
    { name: 'heart_feedback', w: 1.2, at: [780, 1000], place: 'hrSeat',
      steps: t => [['go', 'hrSeat'], ['at', 116, 138], ['face', -1], ['hands', 'thumbs', null], ['wait', 1.4], ['emote', 'heart'], ['wait', t.spell(1, 2)], ['home']] },
    // the council table: a workshop being planned
    { name: 'workshop', w: 1, place: 'councilTable',
      steps: t => [['go', 'councilTable'], ['face', 1], ['hands', 'write', 'paper'], ['wait', t.spell(4, 6)], ['emote', 'idea'], ['wait', 1.2], ['home']] },
  ],

  visits: [
    // the aura of whoever stands at the IT floor's machine: the head on one
    // side, a long look (cof_orgone_aura)
    { name: 'aura', w: 1.2, at: [600, 720], place: 'coffeeSide',
      steps: t => [['go', 'coffeeSide'], ['face', -1], ['hands', 'look', null], ['wait', t.spell(5, 8)], ['emote', '?'], ['wait', 1.2], ['hands', 'idle', 'mug'], ['home']] },
    // after the accumulator under Müller's monitor (orgone_desk): a long look
    // in through the IT door, once a day
    { name: 'aura_it', w: 1.6, again: 600, place: 'itDoorIn', open: { flag: 'orgone_desk' },
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(5, 8)], ['emote', 'heart'], ['home']] },
  ],
};
