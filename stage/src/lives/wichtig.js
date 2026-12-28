// Dr. Wichtig, the boss: a vision a week, a portrait from 2011, koi, golf and
// a telephone that is always in a tunnel. He decides by nodding. The tie is
// dark blue (the item 'tie' is a copy of it, sq_brandtuer_1).
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.wichtig.<name>`.
//
// His floor is the fifth: the anteroom with its desk and bench, his portrait
// in the corridor, the office with the window, the aquarium, the carpet and
// the putting green. In at 9:26, out at 18:05, on Wednesday to the golf club
// at half past three. The IT floor's own day may
// fetch him at 12:40 and 15:25, when the radar is up (sim/life.js ROUTINE):
// his rituals keep clear of both.

const [MON, TUE, WED, THU, FRI] = [0, 1, 2, 3, 4];

export default {
  id: 'wichtig',
  share: 0.5,

  rituals: [
    // 'Das Übliche' (cof_ceo_maschine_2a): the flask stands on the anteroom's
    // desk when he comes, he takes it in passing and nods as if he had decided
    // something. Put there by Müller (answer 0) or, unknown to him, by Gabi (2).
    { name: 'the_usual', at: [568, 585], place: 'anteDesk', open: [{ given: ['cof_ceo_maschine_2a', 0, 'Thermoskanne'] }, { given: ['cof_ceo_maschine_2a', 2, 'Tee'] }],
      steps: t => [['go', 'anteDesk', 52], ['face', -1], ['hands', 'reach', null], ['wait', 0.8], t.cue('flaskTaken'), ['hands', 'idle', 'thermos'], ['go', 'ceoSeat'], ['sit', -1], ['hands', 'drink', 'mug'], ['wait', 1.4],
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
    // The vision of the week (fm_board_paperless: a paperless office by the end
    // of the year, printed in colour for every department). Monday half past
    // ten an idea at the window, written down and handed in at the anteroom
    { name: 'vision', at: [630, 652], days: [MON], place: 'ceoWindow', keeps: true,
      steps: t => [['go', 'ceoWindow'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(3, 4)], ['emote', 'idea'], ['hands', 'write', 'paper'], ['wait', t.spell(3, 4)], ['go', 'anteDesk', 52], ['face', -1], ['hands', 'push', 'paper'], ['wait', 1], ['hands', 'idle', null], ['home']] },
    // Tuesday it is there, printed in colour, and stays on the anteroom's desk
    // (art/fixtures.js reads the cues)
    { name: 'vision_print', at: [630, 642], days: [TUE], place: 'anteDesk', keeps: true,
      steps: t => [['go', 'anteDesk'], ['at', 176, 137], ['face', -1], ['hands', 'reach', null], ['wait', 1], ['hands', 'show', 'vision'], ['wait', t.spell(3, 4)], ['emote', 'heart'], ['hands', 'reach', 'vision'], ['wait', 1], t.cue('visionOut'), ['hands', 'thumbs', null], ['wait', 1.6], ['home']] },
    // and at eleven Frau Elster comes up with a folder: whispering at his
    // portrait, a look left and right first (rep_elster_story_2a,
    // fm_gossip_wichtig). Which cost centre it is, one of them points at:
    // down, once either has had enough of the IT
    { name: 'whisper', at: [652, 668], days: [TUE], place: 'og5Portrait', keeps: true, gathers: true, when: t => t.cued('whisperElster') || t.near('elster', 'og5Portrait', 40),
      steps: t => [['go', 'og5Portrait', -9], ['face', 1], ...t.waitFor(() => t.cued('whisperElster'), 4), t.cue('whisperBoss'), ['face', -1], ['wait', 0.8], ['face', 1], ['wait', 0.8], ['hands', 'look', null], ...t.waitFor(() => t.cued('whisperFolder'), 5), ['wait', 1.4],
        ['hands', 'nod', null], ['wait', 1.8], ...t.onlyIf(() => t.regard('wichtig', 'cool') || t.regard('elster', 'cool'), [['hands', 'point', null], ['wait', 1.4]]), t.cue('whisperOver'), ['hands', 'idle', null], ['wait', 0.8], ['home']] },
    // Wednesday, once Herr Brandt has been in the house (sq_brandt_1): the
    // consultant's synergy goes up on the wall, three circles and an arrow
    // that points at itself
    { name: 'synergy', at: [864, 880], days: [WED], place: 'ceoAquarium', keeps: true, open: { seen: ['sq_brandt_1'] },
      steps: t => [['go', 'ceoAquarium'], ['at', 712, 128], ['face', 1], ['hands', 'reach', 'paper'], ['wait', 1.4], t.cue('synergy'), ['hands', 'idle', null], ['at', 702, 134], ['face', 1], ['hands', 'cross', null], ['wait', t.spell(3, 4)], ['emote', 'idea'], ['wait', 1.2], ['home']] },
    // Wednesday, a quarter to three: a putt for Chantal's reel (srv_reel_2c,
    // fm_ad_magazine). It misses, so there is another take, three at most;
    // the last ball lies just short of the hole, and he cheers anyway
    { name: 'reel', at: [886, 906], days: [WED], place: 'ceoGolf', keeps: true, gathers: true, when: t => t.near('chantal', 'ceoGolf', 60) && t.greenFree,
      steps: t => [['stand'], ...t.golf({ film: true,
        miss: [['hands', 'cross', 'putter'], ['emote', 'anger'], ['wait', 1.2], ['hands', 'point', 'putter'], ['wait', 0.8]],
        last: [t.cue('reelDone'), ['hands', 'cheer', 'putter'], ['emote', 'heart'], ['wait', 2.6]] })] },
    // and at half past three to the golf club, unless it rains (sq_phone_parking_blocked):
    // a look at the watch, the bag over the shoulder, down to his car, the bag
    // into the boot, and he is gone for the day (sim/golfclub.js). If the cat
    // sits on the roof of it, he waits until she has made up her mind. Not
    // on the day his son waits for him upstairs
    { name: 'golf_club', at: [935, 970], days: [WED], place: 'parkingCeo', keeps: true, gathers: true, open: { not: { weather: ['rain', 'snow'] } }, when: t => !t.cued('sonMet') && !t.shows('suvBlocked') && !t.shows('suvTaped'),
      steps: t => [['stand'], ['hands', 'look', 'watch'], ['wait', 1.4], ['emote', '!'], ['wait', 0.8], ['hands', 'idle', 'golfbag'], ['go', 'entrance'], ['at', 640, 152],
        ...t.onlyIf(() => t.moment === 'cat', [['face', 1], ['hands', 'cross', 'golfbag'], ['wait', 1], ['emote', '...'], ...t.waitFor(() => t.moment !== 'cat', 8)]),
        ['face', 1], ['hands', 'carry', 'golfbag'], ['wait', 1.2], ['hands', 'reach', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.4], ['at', 684, 153], ['face', -1], ['hands', 'reach', null], ['wait', 0.7], t.driveOff] },
    // Thursday it is carried out: he takes the sheet to the third floor and
    // asks how far they are, and nobody knows with what
    { name: 'vision_tour', at: [632, 660], days: [THU], place: 'eastSeat1', keeps: true, gathers: true, open: { not: { seen: ['sq_gemba_walk'] } },
      steps: t => [['go', 'eastSeat1'], ['at', 533, 134], ['face', 1], ['hands', 'show', 'vision'], t.cue('visionAsk'), ...t.waitFor(() => t.cued('visionShrug'), 5), ['wait', t.spell(2, 2.6)], ['emote', '?'], ['wait', 1.2],
        ['go', 'oldCopier'], ['face', 1], ['hands', 'show', 'vision'], ['wait', t.spell(2, 3)], ['hands', 'thumbs', null], ['wait', 1.4], ['home']] },
    // or as a gemba walk, once he has read the book (sq_gemba_walk): a metre
    // behind people on the third floor, nodding with dignity, writing
    { name: 'gemba', at: [632, 660], days: [THU], place: 'eastSeat1', keeps: true, gathers: true, open: { seen: ['sq_gemba_walk'] },
      steps: t => [['go', 'eastSeat1'], ['at', 576, 134], ['face', -1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 5)], ['hands', 'nod', null], ['wait', 1], ['hands', 'write', 'clipboard'], ['wait', 2],
        ['go', 'oldCopier'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 4)], ['hands', 'write', 'clipboard'], ['wait', 1.6], ['emote', 'idea'], ['home']] },
    // Thursday at two, his hour at the patch panel with Kevin, who calls him
    // 'Doc' (sq_gemba_walk_2c, answer 0), with a small screwdriver of his own
    { name: 'doc', at: [842, 858], days: [THU], where: 'og2', place: 'itDoorIn', keeps: true, open: { given: ['sq_gemba_walk_2c', 0, 'Patch-Buddy'] },
      steps: t => [['go', 'itDoorIn'], ['at', 578, 134], ['face', 1], ['hands', 'idle', 'driver'], t.cue('docHere'), ...t.waitFor(() => t.cued('docCable'), 6), ['wait', 1], ['hands', 'reach', 'driver'], ['wait', 1.6],
        t.cue('docClick'), ['hands', 'cheer', 'driver'], ['emote', 'heart'], ['wait', 2.6], ['hands', 'idle', null], ['home']] },
    // a quarter to four, when his son is on the bench outside (sq_wc_fall_3):
    // out of the door, and whether he has done his homework. A shrug
    { name: 'homework', at: [938, 958], days: [MON, TUE, THU], place: 'anteBench', keeps: true, open: { seen: ['sq_wc_fall_3'] }, awaits: ['junior'], when: t => t.guestNear('junior', 'anteBench'),
      steps: t => [['go', 'anteBench', 56, 8], ['face', -1], ['hands', 'cross', null], ['wait', 1.4], ['hands', 'point', null], ['emote', '?'], ['wait', 0.6],
        ['react', 'junior', [['hands', 'look', null], ['wait', 1.2], ['hands', 'shrug', null], ['wait', 1.8], ['hands', 'look', 'phone'], ['wait', 1]]], ['wait', 2.6], ['hands', 'idle', null], ['emote', '...'], ['wait', 1.4], ['hands', 'nod', null], ['wait', 1], ['home']] },
    // Friday it is forgotten: what is this sheet? The back of it is free, and
    // the next one goes with him to the desk, for the gala
    { name: 'vision_forgotten', at: [630, 646], days: [FRI], place: 'anteDesk', keeps: true,
      steps: t => [['go', 'anteDesk'], ['at', 176, 137], ['face', -1], ['hands', 'look', null], ['wait', 1.4], ['emote', '?'], ['wait', 1.6], ['hands', 'reach', null], ['wait', 0.8], t.cue('visionGone'), ['hands', 'show', 'vision'], ['wait', t.spell(2, 3)], ['hands', 'shrug', 'vision'], ['wait', 1.4],
        ['emote', 'idea'], ['hands', 'write', 'paper'], ['wait', t.spell(3, 4)], ['hands', 'idle', 'paper'], ['go', 'ceoSeat'], ['home']] },
    // Friday at eleven Markus brings a putter of his own and lets him win:
    // his ball stays just short, and he shrugs (rep_markus_story_2b)
    { name: 'golf_markus', at: [654, 674], days: [FRI], place: 'ceoGolf', keeps: true, gathers: true, when: t => t.near('markus', 'ceoGolf', 100) && t.greenFree,
      steps: t => [['stand'], ['at', 796, 145], ['face', 1], ['hands', 'idle', 'putter'], ...t.golf({ sure: true, win: [['hands', 'cheer', 'putter'], ['emote', 'heart'], t.cue('golfWon'), ['wait', 3]] },
        [t.cue('golfOpen'), ...t.waitFor(() => t.cued('golfMarkus'), 8), ['emote', 'money'], ['wait', 1]])] },
    // in the summer, arms out before his fan without blades (sim/fans.js)
    { name: 'breeze', at: [684, 738], place: 'ceoSeat', when: t => t.bossFan,
      steps: t => [['home'], ['stand'], ['face', -1], ['hands', 'reach', null], ['wait', 1], ['hands', 'cheer', null], ['wait', t.spell(3, 4)], ['emote', 'heart'], ['wait', 1.4], ['hands', 'nod', null], ['wait', 1.2], ['home']] },
    // a quarter past two on a summer's day: Gabi brings a letter, and he does not
    // notice what sits on his head (sim/fly.js, lives/gabi.js fly)
    { name: 'fly', at: [848, 872], days: [MON, TUE, FRI], place: 'ceoSeat', keeps: true, when: t => t.flyAt('og5'),
      steps: t => [['home'], t.cue('flyBoss'), ['hands', 'look', 'phone'], ...t.waitFor(() => t.cued('flyDone'), 18), ['wait', 1.5], ['home']] },
    // Friday afternoon, the gala speech rehearsed on the carpet, to the window
    // (party_start, meet_kennzahlen_1)
    { name: 'speech', at: [880, 912], days: [FRI], place: 'ceoCarpet',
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
