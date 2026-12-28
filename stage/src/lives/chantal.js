// Chantal, marketing: the phone first, then the day; everything is content.
// Not stupid: she knows exactly what she is doing (rep_chantal_story_*).
// Pink, the iced latte, the ring light; candles and crystals at her desk.
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.chantal.<name>`.
//
// Her floor is the first: her desk at chantalSeat, the beanbag beside it, the
// meeting table and its screen, the window at the west end. The IT floor's own
// day has her at 8:55, 11:00 and 13:50 (sim/life.js ROUTINE), lunch at 12:15:
// her rituals keep clear of all four. She comes at 8:46 and goes at 16:05.
//
// Her week: Monday the weekend for Gabi and the week's motto on the flipchart,
// Tuesday the feel-good round with the one apple, Wednesday the smoothies with
// Lena and the floor pilates (once the player has walked in on it), Thursday
// the circle of appreciation in the lunch break (circle.js), Friday the tech
// talk with Kevin and the analogue hour.

import { toCircle } from './circle.js';

const MON = 0, TUE = 1, WED = 2, THU = 3, FRI = 4;

// the window at the west end of the first floor, beside her desk
const WINDOW = [196, 130];

export default {
  id: 'chantal',
  cup: 'iced',
  share: 0.55,

  rituals: [
    // back from her first round upstairs: the workspace set up, the crystals
    // turned to the light (fm_weather_pollen, call_workout_2b)
    { name: 'workspace', at: [548, 600], place: 'chantalSeat',
      steps: t => [['home'], ['stand'], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'inspect', 'crystal'], ['wait', t.spell(2, 3)], ['emote', 'idea'], ['hands', 'reach', 'crystal'], ['wait', 1], ['hands', 'look', null], ['wait', 1.6], ['emote', 'heart'], ['home']] },
    // Monday after her first round: down to reception with the weekend on
    // her phone, and Gabi has it from her (lives/gabi.js photos)
    { name: 'weekend', at: [612, 624], days: [MON], place: 'receptionDesk', keeps: true,
      steps: t => [['hands', 'idle', 'phone'], ['go', 'receptionDesk'], ['at', 466, 138], ['face', -1],
        // until Gabi has turned to her (the counter's phone may hold her a while)
        ...t.waitFor(() => t.doing('gabi', 'photos'), 8),
        ['hands', 'show', 'phone'], ['wait', 1.8], ['hands', 'selfie', 'phone'], ['wait', 1.6], ['emote', 'note'], ['hands', 'show', 'phone'], ['wait', 2.4], ['emote', 'heart'], ['wait', 1.2], ['hands', 'idle', 'phone'], ['wait', 0.6], ['home']] },
    // 10:28 brainstorming at the meeting table, the laptop open, pointing at
    // the screen (cof_meeting_1)
    { name: 'brainstorm', at: [628, 648], days: [TUE, THU], place: 'meetingScreen', keeps: true,
      steps: t => [['go', 'meetingScreen'], ['face', 1], ['hands', 'show', 'laptop'], ['wait', t.spell(3, 5)], ['hands', 'point', null], ['wait', 1.6], ['emote', 'idea'], ['wait', 1.4], ['hands', 'point', null], ['wait', t.spell(2, 4)], ['emote', '!'], ['home']] },
    // Wednesday and Friday at the same hour the smoothies with Lena, at her
    // own desk (lives/lena.js smoothie; cof_meeting_1: 'Es gibt Smoothies')
    { name: 'smoothie', at: [628, 645], days: [WED, FRI], place: 'chantalSeat', keeps: true,
      steps: t => [['home'], ['hands', 'idle', 'smoothie'], ...t.waitFor(() => t.near('lena', 'chantalSeat', 40), 8), ['hands', 'drink', 'smoothie'], ['wait', 1.4], ['hands', 'phoneup', 'phone'], ['wait', t.spell(1.6, 2.4)], ['emote', 'heart'],
        ['hands', 'idle', 'smoothie'], ['wait', t.spell(2, 3)], ['hands', 'drink', 'smoothie'], ['wait', 1.4], ['emote', 'note'], ['hands', 'type', null]] },
    // Monday before lunch the week's motto on the flipchart, a heart and a sun
    // and not a word (art/fixtures.js draws them): it stands there all week
    { name: 'motto', at: [690, 703], days: [MON], place: 'meetingTable', keeps: true,
      steps: t => [['go', 'meetingTable'], ['at', 514, 128], ['face', 1], ['hands', 'look', null], ['wait', 1.4], ['emote', 'idea'], ['hands', 'write', 'pen'], ['wait', t.spell(2, 3)], t.cue('mottoHeart'), ['wait', t.spell(2, 3)], t.cue('mottoSun'),
        ['hands', 'idle', 'pen'], ['wait', 1], ['hands', 'selfie', 'phone'], ['wait', t.spell(1.6, 2.4)], ['emote', 'heart'], ['home']] },
    // Tuesday's feel-good round (fm_notice_feelgood): 'Es gibt Obst. Das Obst
    // ist ein Apfel, und der Apfel ist für Chantal.' The new man in controlling
    // sits at that table all day and reaches for it
    { name: 'feelgood', at: [690, 703], days: [TUE], place: 'meetingTable', keeps: true, awaits: ['newbie'],
      steps: t => [['go', 'meetingTable'], ['at', 616, 143], ['face', -1], ['hands', 'cheer', null], ['wait', 1.4], ['hands', 'show', 'apple'], ['wait', t.spell(1.6, 2.4)],
        ['react', 'newbie', [['hands', 'reach', null], ['emote', 'heart'], ['wait', 2.4], ['hands', 'look', null], ['emote', '...'], ['wait', 1.6]]], ['wait', 1.8], ['hands', 'drink', 'apple'], ['wait', 1.4], ['emote', 'heart'], ['hands', 'drink', 'apple'], ['wait', 1.2], ['home']] },
    // Wednesday afternoon, agile floor pilates by the beanbag with Lena, the
    // legs in the air - once the player has taken it for an exorcism
    // (sq_workout_1). The hipster on the beanbag looks on, and tries an arm
    { name: 'pilates', at: [866, 878], days: [WED], place: 'beanbag', keeps: true, gathers: true, awaits: ['hipster'], open: { seen: ['sq_workout_1'] },
      steps: t => [['go', 'beanbag'], ['at', 208, 147], ['face', 1], t.low('flat'), ['hands', 'reach', null], t.cue('pilates'), ...t.waitFor(() => t.cued('pilatesLena'), 6),
        ...[0, 1, 2, 3, 4, 5].flatMap(i => [['hands', 'cheer', null], ['wait', 1.2], ['hands', 'reach', null], ['wait', 1.2], ...(i === 1 ? [['react', 'hipster', [['hands', 'look', 'can'], ['emote', '?'], ['wait', 1.6], ['hands', 'cheer', 'can'], ['wait', 1.4], ['hands', 'idle', 'can'], ['wait', 1]]]] : [])]),
        t.rise, t.cue('pilatesOver'), ['hands', 'clap', null], ['wait', 1.2], ['emote', 'heart'], ['home']] },
    // and a quarter to three up to the boss's green: a putt for the reel, as
    // many takes as it needs, three at most (lives/wichtig.js reel)
    { name: 'reel', at: [882, 896], days: [WED], place: 'ceoGolf', keeps: true, gathers: true,
      steps: t => [['hands', 'idle', 'phone'], ['go', 'ceoGolf', 36], ['face', -1], ['hands', 'phoneup', 'phone'], ...t.waitFor(() => t.cued('reelDone'), 16), ['wait', 1], ...t.onlyIf(() => t.cued('reelDone'), [['hands', 'thumbs', null], ['emote', 'heart'], ['wait', 2]]), ['hands', 'idle', 'phone'], ['home']] },
    // Thursday the circle of appreciation, in the lunch break (circle.js): she
    // claps it open, praises Lena, then Bernd, and photographs the tears
    { name: 'circle', at: [727, 735], days: [THU], place: 'meetingTable', keeps: true, gathers: true, awaits: ['newbie'],
      steps: t => [...toCircle('chantal'), ['hands', 'clap', null], t.cue('circle'), ['react', 'newbie', [['hands', 'look', null], ['emote', '?'], ['wait', 2]]], ['wait', 1.4], ['hands', 'idle', null], ...t.waitFor(() => t.cued('circleLena'), 8), ['wait', 0.8],
        ['hands', 'point', null], ['emote', 'heart'], ['wait', 1.8], t.cue('praiseLena'), ['hands', 'idle', null], ['wait', 2.2], ...t.waitFor(() => t.cued('circleBernd'), 6),
        ['face', 1], ['hands', 'point', null], ['emote', 'heart'], ['wait', 1.8], t.cue('praiseBernd'), ['hands', 'idle', null], ['wait', 2], ...t.onlyIf(() => t.cued('circleBernd'), [['hands', 'phoneup', 'phone'], ['wait', 1.8], ['emote', 'heart']]),
        ['hands', 'clap', null], ['wait', 1.4], t.cue('circleOver'), ['stand']] },
    // Friday at three, the 'analogue hour': the monitor off, demonstratively
    // (art/screens.js keeps it black), and the work goes on on the phone,
    // walking (intranet blog: 'einfach mobil zu erledigen')
    { name: 'analogue_hour', at: [900, 918], days: [FRI], place: 'chantalSeat', keeps: true,
      steps: t => [['home'], ['hands', 'push', null], ['wait', 0.8], t.cue('analogue'), ['emote', 'note'], ['stand'], ['hands', 'phone', 'phone'], ['go', 'og1Door'], ['face', -1], ['wait', t.spell(4, 6)], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['home']] },
    // the summer's fan on her desk (sim/fans.js) is a wind machine
    { name: 'breeze', at: [670, 689], place: 'chantalSeat', when: t => t.fansTurn,
      steps: t => [['home'], ['stand'], ['face', 1], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'selfie', 'phone'], ['wait', t.spell(3, 4)], ['hands', 'scratch', 'phone'], ['wait', 1.2], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['wait', 1], ['home']] },
    // 15:25 golden hour at the window, against the light; sunny days only
    // (rep_chantal_simple_good_1: 'Neon-Hölle')
    { name: 'golden_hour', at: [925, 945], place: 'chantalSeat', open: { weather: ['clear'] },
      steps: t => [['go', 'chantalSeat'], ['at', ...WINDOW], ['face', -1], ['hands', 'selfie', 'phone'], ['wait', t.spell(3, 4)], ['face', 1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['wait', 1.2], ['home']] },
    // 15:50, the story for the evening: the candle blown out, a last selfie,
    // a wave to the camera
    { name: 'evening_story', at: [948, 962], place: 'chantalSeat',
      steps: t => [['home'], ['stand'], ['hands', 'reach', null], ['wait', 1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['hands', 'wave', null], ['wait', 1.2], ['emote', 'heart'], ['home']] },
  ],

  // the IT floor's own lines of hers (sim/life.js ROUTINE), in its step words
  routineWeek: [
    // Friday at ten to two, instead of the gossip at the cooler: the tech talk
    // ('Tech-Talk mit Kevin', jeden Freitag - sq_kevin_voice_2a, answer 1).
    // She holds the microphone, he talks (his half is lives/kevin.js)
    { at: 830, name: 'tech_talk', days: [, , , , t => (t.given('sq_kevin_voice_2a') !== 1 ? null : [
      ['elevOut'], ['prop', 'mic'], ['go', [458, 129]], ['face', 1], ['pose', 'idle'], ['note', 'routine.chantal.tech_talk', 2], t.cue('techTalk'),
      ...t.waitFor(() => t.cued('techTalkKevin'), 8), ['pose', 'show', 'mic'], ...t.waitFor(() => t.cued('techTalkOver') || !t.cued('techTalkKevin'), 16),
      t.uncue('techTalk'), ['pose', 'cheer', 'mic'], ['emote', 'heart'], ['wait', 1.6], ['pose', 'idle', 'mic'], ['go', 'elev'], ['elevIn']])] },
  ],

  habits: [
    // the phone as a mirror, head on one side, before every way anywhere
    { name: 'mirror', again: 90, w: 1.2, place: 'chantalSeat',
      steps: () => [['home'], ['hands', 'look', 'phone'], ['wait', 1.5], ['hands', 'scratch', null], ['wait', 0.8], ['hands', 'look', 'phone'], ['wait', 1], ['emote', 'heart'], ['hands', 'type', null]] },
    // a voice message, the phone flat in front of her mouth, up and down the corridor
    { name: 'voice_message', again: 90, w: 1, place: 'og1Door',
      steps: t => [['go', 'og1Door'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['at', 380, 128], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['emote', '!'], ['home']] },
    // affirmations on pink notes round the monitor (cof_chantal_tiktok_2c)
    { name: 'affirmations', again: 150, w: 1, at: [560, 735], place: 'chantalSeat',
      steps: t => [['home'], ['hands', 'write', 'paper'], ['wait', t.spell(2, 3)], ['hands', 'reach', 'paper'], ['wait', 1], ['emote', 'heart'], ['hands', 'type', null]] },
    // staring at the second monitor's colour temperature (rep_chantal_filler_bad_2)
    { name: 'colour_temp', again: 120, w: 0.6, place: 'chantalSeat',
      steps: t => [['home'], ['hands', 'cross', null], ['wait', t.spell(3, 5)], ['emote', '...'], ['wait', 1.2], ['hands', 'type', null]] },
    // the ring light beside the beanbag, twenty to forty seconds of content
    { name: 'ring_light', w: 1.2, at: [780, 960], place: 'beanbag', open: { tier: 'known' },
      steps: t => [['go', 'beanbag'], ['face', -1], ['hands', 'selfie', 'phone'], ['wait', t.spell(5, 8)], ['hands', 'wave', null], ['wait', 1.2], ['hands', 'selfie', 'phone'], ['wait', t.spell(5, 8)], ['emote', 'heart'], ['home']] },
    // the vision board on the wall behind her desk: one picture more (fm_mandy_chair)
    { name: 'vision_board', w: 1, again: 600, at: [560, 735], place: 'chantalSeat', open: { tier: 'known' },
      steps: t => [['home'], ['stand'], ['face', -1], ['hands', 'reach', 'paper'], ['wait', t.spell(2, 3)], ['hands', 'look', null], ['wait', 1.4], ['emote', 'idea'], ['home']] },
    // the rhinestones on the tower under her desk (rep_chantal_filler_bad_1, answer 1)
    { name: 'rhinestones', w: 1.6, again: 600, place: 'chantalSeat', open: { given: ['rep_chantal_filler_bad_1', 1, 'Glitzersteine'] },
      steps: t => [['home'], ['stand'], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'tinker', 'crystal'], ['wait', t.spell(4, 6)], ['emote', 'heart'], ['home']] },
    // the smart bottle as a glass at her desk (rep_chantal_simple_good_2b)
    { name: 'glass', w: 1, place: 'chantalSeat', open: { seen: ['rep_chantal_simple_good_2b'] },
      steps: t => [['home'], ['hands', 'drink', 'glass'], ['wait', 1.4], ['hands', 'idle', 'glass'], ['wait', t.spell(2, 4)], ['hands', 'type', null]] },
    // the mindfulness corner on the third floor (sq_lichterkette), while it
    // stands: not after the hard light (path_licht_hart)
    { name: 'mindful', w: 1.2, again: 600, at: [840, 900], place: 'mindCorner', open: { seen: ['sq_lichterkette'], not: { flag: 'path_licht_hart' } },
      steps: t => [['go', 'mindCorner'], ['face', 1], ['hands', 'look', 'phone'], ['wait', t.spell(8, 12)], ['emote', 'heart'], ['wait', t.spell(4, 6)], ['home']] },
    // the boss's radar high: typing, the phone away
    { name: 'busy', w: 1.8, place: 'chantalSeat', open: { vals: { b: ['>=', 70] } },
      steps: t => [['home'], ['hands', 'type', null], ['wait', t.spell(10, 14)], ['emote', 'sweat'], ['hands', 'type', null]] },
    // the golden stapler kept (rep_chantal_story_2a, answer 1), on her desk
    { name: 'golden_stapler', w: 1, place: 'chantalSeat', open: { given: ['rep_chantal_story_2a', 1, 'Tacker'] },
      steps: t => [['home'], ['hands', 'show', 'stapler'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['hands', 'type', null]] },
  ],

  visits: [
    // as before her own day: the phone at the water cooler, a selfie by the
    // ficus, a coffee, the washroom
    { name: 'phone', w: 2, place: 'cooler',
      steps: t => [['reads', true], ['go', 'cooler'], ['face', 1], ['hands', 'chat'], ['wait', t.spell(7, 14)], ['emote', 'heart'], ['wait', 3], ['home']] },
    { name: 'selfie', w: 1.2, place: 'ficusPhoto',
      steps: t => [['go', 'ficusPhoto'], ['face', 1], ['hands', 'selfie'], ['wait', t.spell(3, 5)], ['emote', 'heart'], ['hands', 'chat'], ['wait', t.spell(3, 6)], ['home']] },
    { name: 'coffee', w: 1, place: 'coffee',
      steps: t => [['reads', true], ['go', 'coffee'], ['reads', false], ['face', -1], ['hands', 'look'], ['wait', t.spell(2.5, 4)], ['hands', 'idle', 'mug'], ['go', 'kwin'], ['face', -1], ['hands', 'chat'], ['wait', t.spell(6, 12)], ['home']] },
    { name: 'wc', w: 0.8, place: 'wcDoor',
      steps: () => [['reads', true], ['go', 'wcQueue'], ['wc'], ['home']] },
    // a coffee left on the kitchen table for him (call_chantal_schach, answer 1)
    { name: 'coffee_for_it', w: 1.4, again: 600, at: [480, 720], place: 'ktable', open: { given: ['call_chantal_schach', 1, 'Teekü'] },
      steps: () => [['go', 'ktable'], ['face', -1], ['hands', 'push', 'mug'], ['wait', 1], ['hands', 'idle', null], ['emote', 'heart'], ['home']] },
    // matcha for two, one left at Müller's desk (rep_chantal_simple_good_2a)
    { name: 'matcha', w: 1.2, again: 600, place: 'behind', open: { regard: 'friendly', flag: 'path_chantal_flatter' },
      steps: () => [['go', 'behind'], ['face', 1], ['hands', 'push', 'smoothie'], ['wait', 1], ['hands', 'idle', 'smoothie'], ['emote', 'heart'], ['home']] },
    // the radio's cake on the kitchen table (fm_notice_cake): photographed, not eaten
    { name: 'cake_photo', w: 3, again: 600, place: 'ktable', open: { heard: 'fm_notice_cake' },
      steps: t => [['go', 'ktable'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['wait', 1], ['home']] },
    // on good terms: a heart for IT on the board (fm_gossip_chantal)
    { name: 'it_heart', w: 1.2, again: 600, place: 'board', open: { regard: 'friendly' },
      steps: t => [['go', 'board'], ['face', -1], ['hands', 'write', 'pen'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
    // aggro high: filming Müller from the door, 'negative energy in the wild'
    // (cof_chantal_tiktok_1)
    { name: 'filming', w: 1.6, place: 'itDoorIn', open: { vals: { a: ['>=', 75] } },
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(4, 6)], ['emote', 'note'], ['home']] },
    // badly between them: the smile 'trotz allem', and at once the arms crossed
    // (fm_shout_chantal)
    { name: 'smile_anyway', w: 1.4, place: 'itDoorIn', open: { regard: 'cool' },
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'wave', null], ['wait', 1], ['hands', 'cross', null], ['wait', t.spell(2, 3)], ['emote', 'anger'], ['home']] },
    // the mascot (rep_chantal_nemesis_2c, answer 2): a selfie with Müller now and then
    { name: 'mascot', w: 1, again: 600, place: 'behind', open: { given: ['rep_chantal_nemesis_2c', 2, 'Maskottchen'] },
      steps: t => [['go', 'behind'], ['face', 1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
  ],
};
