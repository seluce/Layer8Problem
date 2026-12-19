// Dr. Wichtig, the boss: a vision a day, a portrait from 2011, koi, golf and
// a telephone that is always in a tunnel. He decides by nodding. The tie is
// dark blue (the item 'tie' is a copy of it, sq_brandtuer_1).
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.wichtig.<name>`.
//
// His floor is the fifth: the anteroom with its desk and bench, his portrait
// in the corridor, the office with the window, the aquarium, the carpet and
// the putting green. In at 9:26, out at 18:05. The IT floor's own day may
// fetch him at 12:40 and 15:25, when the radar is up (sim/life.js ROUTINE):
// his rituals keep clear of both.

export default {
  id: 'wichtig',
  share: 0.5,

  rituals: [
    // 'Das Übliche' (cof_ceo_maschine_2a): the flask stands on the anteroom's
    // desk when he comes, he takes it in passing and nods as if he had decided
    // something. Put there by Müller (answer 0) or, unknown to him, by Gabi (2).
    { name: 'the_usual', at: [568, 585], place: 'anteDesk', open: [{ given: ['cof_ceo_maschine_2a', 0, 'Thermoskanne'] }, { given: ['cof_ceo_maschine_2a', 2, 'Tee'] }],
      steps: t => [['go', 'anteDesk'], ['face', -1], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'idle', 'thermos'], ['go', 'ceoSeat'], ['sit', 1], ['hands', 'drink', 'mug'], ['wait', 1.4],
        ['hands', 'nod', null], ['wait', 1.2], ['emote', 'idea'], ['wait', t.spell(2, 3)], ['hands', 'type', null]] },
    // 9:46 at the window with the clipboard, now and then a look down
    // (mood_radar_5, mood_noexcuse_2)
    { name: 'window', at: [586, 600], place: 'ceoWindow',
      steps: t => [['go', 'ceoWindow'], ['face', 1], ['hands', 'write', 'clipboard'], ['wait', t.spell(3, 5)], ['hands', 'look', null], ['wait', t.spell(3, 5)], ['hands', 'write', 'clipboard'], ['wait', 2], ['hands', 'look', null], ['wait', 2], ['home']] },
    // the green dashboard on his tablet every morning (srv_ceo_visit_2b, answer 1)
    { name: 'dashboard', at: [600, 615], place: 'ceoSeat', open: { given: ['srv_ceo_visit_2b', 1, 'Grün'] },
      steps: t => [['home'], ['hands', 'show', 'laptop'], ['wait', t.spell(3, 4)], ['hands', 'cheer', null], ['wait', 1.2], ['hands', 'thumbs', null], ['wait', 1.4], ['emote', 'money'], ['hands', 'type', null]] },
    // the portrait from 2011 put straight, a step back, arms crossed
    // (meet_kennzahlen_1, fm_ad_magazine)
    { name: 'portrait', at: [615, 630], place: 'og5Portrait',
      steps: t => [['go', 'og5Portrait'], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'idle', null], ['face', 1], ['wait', 0.5], ['face', -1], ['hands', 'cross', null], ['wait', t.spell(3, 5)], ['emote', 'heart'], ['home']] },
    // 10:30, the vision of the day: an idea at the window, written down, and
    // handed in at the anteroom (fm_board_paperless)
    { name: 'vision', at: [630, 652], place: 'ceoWindow',
      steps: t => [['go', 'ceoWindow'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(3, 4)], ['emote', 'idea'], ['hands', 'write', 'paper'], ['wait', t.spell(3, 4)], ['go', 'anteDesk'], ['face', -1], ['hands', 'push', 'paper'], ['wait', 1], ['hands', 'idle', null], ['home']] },
    // Friday afternoon, the gala speech rehearsed on the carpet, to the window
    // (party_start, meet_kennzahlen_1)
    { name: 'speech', at: [880, 912], days: [4], place: 'ceoCarpet',
      steps: t => [['go', 'ceoCarpet'], ['face', -1], ['hands', 'show', 'mic'], ['wait', t.spell(4, 6)], ['emote', '!'], ['wait', 1.4], ['hands', 'cheer', 'mic'], ['wait', 1.2], ['hands', 'show', 'mic'], ['wait', t.spell(4, 6)], ['emote', 'idea'],
        ['hands', 'cheer', 'mic'], ['wait', 1.4], ['emote', 'money'], ['hands', 'idle', null], ['home']] },
  ],

  habits: [
    // the tie, a hand to the chest, before he leaves the office (party_dance_2)
    { name: 'tie', again: 120, w: 0.8, place: 'ceoSeat',
      steps: () => [['home'], ['stand'], ['hands', 'reach', null], ['wait', 0.6], ['hands', 'idle', null], ['wait', 0.6], ['hands', 'nod', null], ['wait', 0.8], ['home']] },
    // the koi fed, then a heart; before the flood (boss_flood)
    { name: 'koi', w: 1.2, again: 240, place: 'ceoAquarium', open: { not: { seen: ['boss_flood'] } },
      steps: t => [['go', 'ceoAquarium'], ['face', 1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'look', null], ['wait', t.spell(3, 5)], ['emote', 'heart'], ['wait', 1], ['home']] },
    // after it: the tank looked into, long
    { name: 'koi_after', w: 1, again: 240, place: 'ceoAquarium', open: { seen: ['boss_flood'] },
      steps: t => [['go', 'ceoAquarium'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(5, 8)], ['emote', '...'], ['wait', 1.2], ['home']] },
    // a putt, and after it a look at the Rolex, shaken (rep_ceo_filler_good_2)
    { name: 'rolex', w: 1.2, place: 'ceoGolf', open: { seen: ['rep_ceo_filler_good_2'] },
      steps: t => [['go', 'ceoGolf'], ['face', 1], ['hands', 'push', 'putter'], ['wait', 1.2], ['hands', 'look', 'watch'], ['wait', 1.2], ['hands', 'shiver', 'watch'], ['wait', 0.8], ['emote', 'sweat'], ['wait', t.spell(1, 2)], ['home']] },
    // the six levers of the Ergonomic 3000 (sq_chair_1, fm_ad_chair)
    { name: 'levers', w: 1, again: 240, place: 'ceoSeat', open: { seen: ['sq_chair_1'] },
      steps: t => [['home'], ['hands', 'tinker', null], ['wait', t.spell(2, 3)], ['emote', '?'], ['wait', 1], ['hands', 'tinker', null], ['wait', t.spell(2, 3)], ['hands', 'type', null]] },
    // after lunch: his own magazine, MEHRWERT (fm_ad_magazine)
    { name: 'magazine', again: 150, w: 1.4, at: [780, 860], place: 'ceoSeat',
      steps: t => [['home'], ['hands', 'show', 'paper'], ['wait', t.spell(4, 6)], ['emote', 'heart'], ['hands', 'look', 'paper'], ['wait', t.spell(4, 6)], ['hands', 'type', null]] },
    // Thursday's gemba walk (sq_gemba_walk): a metre behind people on the
    // third floor, nodding with dignity, writing
    { name: 'gemba', w: 2, again: 600, at: [600, 690], days: [3], place: 'eastSeat1', open: { seen: ['sq_gemba_walk'] },
      steps: t => [['go', 'eastSeat1'], ['at', 576, 134], ['face', -1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 5)], ['hands', 'nod', null], ['wait', 1], ['hands', 'write', 'clipboard'], ['wait', 2],
        ['go', 'oldCopier'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 4)], ['hands', 'write', 'clipboard'], ['wait', 1.6], ['emote', 'idea'], ['home']] },
    // a devotion at the racks in the basement (srv_ceo_visit): red blinks, he leaves
    { name: 'racks', w: 0.8, again: 600, place: 'racks', open: { seen: ['srv_ceo_visit'] },
      steps: t => [['go', 'racks'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(3, 5)], ['emote', '!'], ['wait', 1], ['emote', 'sweat'], ['home']] },
  ],

  visits: [
    // his round of the IT floor (as before his own day)
    { name: 'round', again: 90, w: 1, place: 'behind',
      steps: t => [['hands', 'phoneup', 'phone'], ['go', 'itDoorIn'], ['hands', 'look', 'folder'], ['wait', t.spell(3, 6)], ['go', 'behind'], ['face', 1], ['hands', 'cross'], ['wait', t.spell(3, 6)], ['emote', t.oneOf(['?', '...', 'money'])], ['home']] },
    // button 1 at the IT floor's machine, legs apart, arms crossed; whoever
    // waits, waits (cof_boss_1: 'der fünfte Kaffee')
    { name: 'button_one', w: 1.2, at: [600, 720], place: 'coffee',
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'push', null], ['wait', 0.6], ['hands', 'cross', null], ['wait', t.spell(8, 12)], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'drink', 'mug'], ['wait', 1.4], ['emote', 'money'], ['home']] },
    // badly between them, and after the stopwatch (rep_ceo_simple_bad_1):
    // the stopwatch behind Müller's chair
    { name: 'stopwatch', w: 1.6, place: 'behind', open: { regard: 'cool', seen: ['rep_ceo_simple_bad_1'] },
      steps: t => [['go', 'behind'], ['face', 1], ['hands', 'show', 'watch'], ['wait', t.spell(6, 9)], ['emote', '...'], ['wait', 1.2], ['home']] },
    // the cat poster on Müller's wall (path_ceo_poster): a thumbs up
    { name: 'poster', w: 1.4, place: 'behind', open: { flag: 'path_ceo_poster' },
      steps: () => [['go', 'behind'], ['face', 1], ['hands', 'look', null], ['wait', 1.6], ['hands', 'thumbs', null], ['wait', 1.4], ['emote', 'heart'], ['home']] },
  ],
};
