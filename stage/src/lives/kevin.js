// Kevin, the trainee: energy drinks, voice messages, a cap, the buttons of
// every machine pressed in turn. Gunter lives behind the rack, the Lambos are
// on order, and 13:37 is a time of day.
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.kevin.<name>`.
//
// He is the IT floor's own, so all of it happens there: his desk at kevinSeat,
// the kitchen, the rack, the second printer, the board, the ficus. His fixed
// day (sim/life.js ROUTINE) is untouched - late in at 8:32, the coffee at 9:20,
// a can at 10:40, the microwave at 12:25, the can at 14:30, gone at 16:50 -
// and his rituals keep clear of every one of those minutes.

const [MON, TUE, WED, THU, FRI] = [0, 1, 2, 3, 4];
const BY_THE_FAN = [656, 131];

export default {
  id: 'kevin',
  share: 0.45,

  rituals: [
    // Thursday at two the boss, whom he calls 'Doc' (sq_gemba_walk_2c, answer
    // 0): that cable there (lives/wichtig.js doc)
    { name: 'doc', at: [838, 860], days: [THU], place: 'kevinSeat', keeps: true, open: { given: ['sq_gemba_walk_2c', 0, 'Patch-Buddy'] }, when: t => t.cued('docHere'),
      steps: t => [['home'], ['hands', 'point', null], ['emote', '!'], ['wait', 1.4], t.cue('docCable'), ...t.waitFor(() => t.cued('docClick'), 4), ['hands', 'thumbs', null], ['emote', 'idea'], ['wait', 2], ['hands', 'type', null]] },
    // in, and only now really here: stretched, the cap put right, a yawn
    { name: 'settle', at: [524, 548], place: 'kevinSeat',
      steps: t => [['home'], ['stand'], ['hands', 'reach', null], ['wait', 1], ['hands', 'scratch', null], ['wait', 1.2], ['emote', 'zzz'], ['wait', t.spell(1.5, 2.5)], ['hands', 'drink', 'can'], ['wait', 1.4], ['home']] },
    // 13:37: up, pointing at his own screen, and down again, content
    // (detail_leet, mail_kevin_anhang_3)
    { name: 'leet', at: [817, 820], place: 'kevinSeat',
      steps: () => [['home'], ['stand'], ['hands', 'point', null], ['wait', 1.2], ['emote', '!'], ['hands', 'cheer', null], ['wait', 1.4], ['home']] },
    // Friday's tech talk for Chantal's channel in front of the ficus
    // (sq_kevin_voice_2a, answer 1: 'jeden Freitag'): she stands there with the
    // microphone (lives/chantal.js), and he talks into it with both hands
    { name: 'tech_talk', at: [826, 858], days: [FRI], place: 'ficusPhoto', keeps: true, open: { given: ['sq_kevin_voice_2a', 1, 'Voice-Content'] }, when: t => t.cued('techTalk'),
      steps: t => [['go', 'ficusPhoto'], ['face', -1], t.cue('techTalkKevin'), ['hands', 'show', null], ['wait', t.spell(3, 4)], ['emote', 'note'], ['hands', 'point', null], ['wait', 1.4], ['hands', 'show', null], ['wait', t.spell(3, 4)], ['emote', 'idea'], ['wait', 1], t.cue('techTalkOver'), ['home']] },
    // Monday, the weekend on his phone, held out over Müller's desk: he goes
    // only when Müller sits there, who stays and hears it out. A yawn after it
    { name: 'weekend_story', at: [572, 628], days: [MON], place: 'behind', when: t => t.muellerIn,
      steps: t => [['hands', 'idle', 'phone'], ['go', 'behind'], ['face', 1],
        ...t.waitFor(() => t.muellerHears([['face', -1], t.cue('weekend'), ['hands', 'look', null], ['wait', 3.4], ['emote', '...'], ['wait', 3.4], ['hands', 'nod', null], ['wait', 1.4]]), 5),
        ...t.onlyIf(() => t.cued('weekend'), [['hands', 'show', 'phone'], ['emote', 'note'], ['wait', 2.2], ['hands', 'cheer', 'phone'], ['wait', 1.4], ['hands', 'show', 'phone'], ['wait', 1.8], ['emote', 'heart'], ['wait', 1.4]]),
        ['hands', 'scratch', null], ['emote', 'zzz'], ['wait', 1.6], ['home']] },
    // the summer's fan between the two desks (sim/fans.js): turned to him.
    // Müller turns it to himself without getting up, and in the end it swings
    { name: 'fan_mine', at: [650, 687], place: 'kevinSeat', when: t => t.itFan && t.muellerIn,
      steps: t => [['at', ...BY_THE_FAN], ['face', 1], ['hands', 'reach', null], ['wait', 0.8], t.turnFan(-1), ['hands', 'cheer', null], ['wait', 1.2], ['home'], ['wait', t.spell(3, 4)],
        ...t.waitFor(() => !t.fanAt(-1) || t.muellerHears([['stand'], ['face', -1], ['hands', 'look', null], ['wait', 1.2], ['emote', '...'], ['wait', 1], ['hands', 'reach', null], ['wait', 0.8], t.turnFan(1), ['hands', 'idle', null], ['wait', 0.6]]), 6),
        ...t.waitFor(() => t.fanAt(1), 5), ...t.onlyIf(() => t.fanAt(1), [['wait', 1.4], ['emote', 'anger'], ['wait', 1.6], ['at', ...BY_THE_FAN], ['face', 1], ['hands', 'cross', null], ['wait', 1.8], ['emote', 'idea']]),
        ['hands', 'reach', null], ['wait', 0.8], t.turnFan(0), ['hands', 'nod', null], ['wait', 1.2], ['home']] },
    // Monday the sheet from the data protection training, folded: a loop over
    // Müller's desk, and up into the lamp (sim/paperplane.js). A long
    // window: a walk to the coffee begun just before it takes half an hour
    { name: 'paper_plane', at: [700, 734], days: [MON], place: 'kevinSeat', keeps: true, when: t => !t.planeUp,
      steps: t => [['home'], ['hands', 'look', 'paper'], ['wait', 2], ['emote', '...'], ['wait', 1.2], ['hands', 'write', 'paper'], ['wait', t.spell(2.4, 3.4)], ['stand'], ['hands', 'show', 'plane'], ['emote', 'idea'], ['wait', 1.4],
        t.throwPlane, ['hands', 'reach', null], ['wait', 0.6], ['hands', 'cheer', null], ['wait', 1.8], ['hands', 'idle', null], ['wait', 0.8], ['emote', '!'], t.bubble('mueller', '...'), ['wait', 1.6], ['hands', 'reach', null], ['wait', 0.8], ['emote', 'sweat'], ['wait', 1.2], ['home']] },
    // Friday he gets it out with a ball of paper. It sails through the window,
    // and he looks after it: the car park, the red car
    { name: 'plane_free', at: [700, 732], days: [FRI], place: 'kevinSeat', keeps: true, when: t => t.planeUp,
      steps: t => [['home'], ['stand'], ['hands', 'point', null], ['emote', '!'], ['wait', 1.2], ['hands', 'reach', null], t.freePlane, ['wait', 0.5], ['hands', 'cheer', null], ['wait', 1.6], ['emote', '?'], ['hands', 'idle', null],
        ['go', 'iwin'], ['face', 1], ['hands', 'look', null], ...t.waitFor(() => t.planeDown, 6), ['wait', 0.6], ['emote', '!'], ['wait', 1.6], ['emote', 'sweat'], ['wait', 1.4], ['home']] },
    // Tuesday an old fan taken apart, to see what is in it
    { name: 'fan_apart', at: [688, 706], days: [TUE], place: 'kevinSeat', keeps: true,
      steps: t => [['home'], ['hands', 'show', 'fan'], ['wait', 1.6], ['hands', 'tinker', 'driver'], ['wait', t.spell(3, 5)], ['hands', 'look', 'fan'], ['wait', 1.2], ['hands', 'tinker', 'driver'], ['wait', t.spell(3, 5)], ['emote', '!'], ['wait', 1], ['hands', 'look', 'screw'], ['emote', 'sweat'], ['wait', 1.4], ['hands', 'type', null]] },
    // Wednesday it is put together again and stands on his monitor, turning,
    // for the rest of the week (render/live.js reads the cue). One screw is
    // left over; nobody has seen it
    { name: 'fan_whole', at: [688, 706], days: [WED], place: 'kevinSeat', keeps: true,
      steps: t => [['home'], ['hands', 'tinker', 'driver'], ['wait', t.spell(3, 5)], ['hands', 'show', 'fan'], ['wait', 1.4], ['hands', 'reach', 'fan'], ['wait', 0.8], t.cue('fanUp'), ['hands', 'cheer', null], ['wait', 1.4], ['hands', 'look', 'screw'], ['emote', '?'], ['wait', 1.8],
        ['face', -1], ['wait', 0.8], ['face', 1], ['hands', 'idle', null], ['emote', '...'], ['wait', 1.2], ['hands', 'type', null]] },
    // Thursday, tonight's stream set up (rep_kevin_simple_good_1: 'Ich will
    // meinen Stream professionalisieren'): headphones, a wave to nobody yet
    { name: 'stream', at: [896, 916], days: [THU], place: 'kevinSeat', keeps: true,
      steps: t => [['home'], ['hands', 'type', 'headphones'], ['wait', t.spell(2, 3)], ['hands', 'wave', 'headphones'], ['emote', 'note'], ['wait', 1.8], ['hands', 'nod', 'headphones'], ['wait', t.spell(2, 3)], ['hands', 'wave', 'headphones'], ['wait', 1.4], t.bubble('mueller', '...'), ['hands', 'cheer', 'headphones'], ['emote', 'heart'], ['wait', 1.6], ['hands', 'type', null]] },
    // Friday the backpack is on his knees two hours early
    { name: 'countdown_early', at: [892, 912], days: [FRI], place: 'kevinSeat', keeps: true,
      steps: t => [['home'], ['hands', 'reach', 'rucksack'], ['wait', 1], ['hands', 'idle', 'rucksack'], ['wait', t.spell(4, 6)], ['hands', 'look', 'phone'], ['wait', 1.6], ['emote', '...'], ['hands', 'idle', 'rucksack'], ['wait', t.spell(3, 5)], ['hands', 'type', null]] },
    // the countdown: sitting on the edge of the chair, the phone, half an hour early
    { name: 'countdown', at: [975, 998], place: 'kevinSeat',
      steps: t => [['home'], ['hands', 'phone', 'phone'], ['wait', t.spell(6, 9)], ['emote', '...'], ['wait', t.spell(4, 6)], ['hands', 'look', 'phone'], ['wait', 2], ['hands', 'type', null]] },
  ],

  habits: [
    // the machine's buttons, three or four, a pause, a question, then a mug
    // (cof_hack_2b, the compendium)
    { name: 'buttons', again: 120, w: 1, place: 'coffee',
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'push', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'push', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'push', null], ['wait', 1.2],
        ['emote', '?'], ['wait', t.spell(2, 3)], ['hands', 'idle', 'mug'], ['home']] },
    // a voice message, the phone flat in front of his mouth, at the window
    // (sq_phone_kevin_voice, srv_doku_todo_2c)
    { name: 'voice_message', again: 90, w: 1.4, place: 'iwin',
      steps: t => [['go', 'iwin'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(5, 9)], ['hands', 'look', 'phone'], ['wait', 1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(4, 7)], ['home']] },
    // headphones on, typing and nodding to it (rep_kevin_simple_bad_2b)
    { name: 'headphones', again: 90, w: 1, place: 'kevinSeat',
      steps: t => [['home'], ['hands', 'type', 'headphones'], ['wait', t.spell(3, 5)], ['hands', 'nod', 'headphones'], ['wait', t.spell(3, 5)], ['hands', 'type', 'headphones'], ['wait', t.spell(4, 6)], ['hands', 'type', null]] },
    // the second printer's toner, his office: the cartridge rattled, a sigh
    { name: 'toner', again: 240, w: 0.8, place: 'printer2',
      steps: t => [['go', 'printer2'], ['face', 1], ['hands', 'tinker', null], ['wait', t.spell(3, 5)], ['emote', '...'], ['wait', 1], ['home']] },
    // his own flask out of the backpack (cof_deka_2, answer 2)
    { name: 'thermos', w: 1, place: 'kevinSeat', open: { given: ['cof_deka_2', 2, 'Thermoskanne'] },
      steps: t => [['home'], ['hands', 'reach', 'thermos'], ['wait', 1], ['hands', 'drink', 'mug'], ['wait', t.spell(2, 3)], ['hands', 'type', null]] },
    // a little book: whatever Müller says on the phone goes in it
    // (cof_deka_2, answer 2: 'Er notiert nur etwas in einem kleinen Buch')
    { name: 'notebook', w: 0.8, place: 'kevinSeat', open: { given: ['cof_deka_2', 2, 'kleinen Buch'] },
      steps: t => [['home'], ['hands', 'write', 'book'], ['wait', t.spell(2, 4)], ['emote', 'note'], ['hands', 'type', null]] },
    // a biscuit for Gunter, behind the rack, by torchlight
    // (cof_kevin_learn_2c, answer 0: Gunter took it)
    { name: 'gunter', w: 1.2, again: 240, place: 'rack', open: { given: ['cof_kevin_learn_2c', 0, 'Gunter'] },
      steps: t => [['go', 'rack'], ['face', -1], ['hands', 'look', 'torch'], ['wait', t.spell(2, 3)], ['hands', 'reach', 'cookie'], ['wait', 1.2], ['hands', 'idle', null], ['wait', 1], ['emote', 'heart'], ['home']] },
    // after the fright: a long look at the rack from a safe distance (answer 1)
    { name: 'gunter_wary', w: 0.8, place: 'iwin', open: { given: ['cof_kevin_learn_2c', 1, 'erschrecken'] },
      steps: t => [['go', 'iwin'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(3, 5)], ['emote', 'sweat'], ['home']] },
    // the rack watch with the clipboard (srv_schacht_3)
    { name: 'rack_watch', again: 150, w: 1, place: 'rack', open: { seen: ['srv_schacht_3'] },
      steps: t => [['go', 'rack'], ['face', -1], ['hands', 'write', 'clipboard'], ['wait', t.spell(3, 5)], ['hands', 'look', 'clipboard'], ['wait', 2], ['emote', '?'], ['home']] },
    // a wiki page printed and pinned to the board (path_kevin_tutorial)
    { name: 'wiki_page', w: 1.2, again: 600, place: 'board', open: { flag: 'path_kevin_tutorial' },
      steps: t => [['go', 'printer2'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['hands', 'idle', 'paper'], ['go', 'board'], ['face', -1], ['hands', 'reach', 'paper'], ['wait', 1.2], ['hands', 'cheer', null], ['wait', 1.2], ['home']] },
    // the dating profile's photo wall, the ficus, several takes
    // (rep_kevin_filler_good_2, answer 1)
    { name: 'profile_photo', w: 1, again: 150, place: 'ficusPhoto', open: { given: ['rep_kevin_filler_good_2', 1, 'Pflanze'] },
      steps: t => [['go', 'ficusPhoto'], ['face', 1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['hands', 'look', 'phone'], ['wait', 1.2], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
    // a toy Lambo driven over the edge of the desk (srv_crypto_miner_2a)
    { name: 'lambo', again: 150, w: 0.8, place: 'kevinSeat', open: { seen: ['srv_crypto_miner_2a'] },
      steps: t => [['home'], ['hands', 'push', 'toycar'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['hands', 'type', null]] },
    // yesterday's cod in the microwave, before his lunch (lunch_fish_microwave)
    { name: 'cod', w: 2, again: 600, at: [715, 738], place: 'micro', open: { seen: ['lunch_fish_microwave'] },
      steps: t => [['go', 'micro'], ['face', 1], ['hands', 'reach', 'fish'], ['wait', 1], ['hands', 'look', null], ['wait', t.spell(4, 6)], ['emote', 'stink'], ['wait', 1.2], ['home']] },
    // Nuclear Sludge: he drank it himself, and shakes at his desk for hours
    // (rep_kevin_filler_good_1, answer 1)
    { name: 'sludge', w: 1.4, at: [880, 990], place: 'kevinSeat', open: { given: ['rep_kevin_filler_good_1', 1, 'zittert'] },
      steps: t => [['home'], ['hands', 'shiver', 'can'], ['wait', t.spell(3, 5)], ['emote', 'sweat'], ['hands', 'type', null]] },
    // rain: up at the window to see whether the cloud is all right, then a
    // hand on the rack
    { name: 'the_cloud', w: 1.6, again: 150, place: 'rack', open: { weather: ['rain'] },
      steps: t => [['go', 'iwin'], ['face', -1], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['emote', '?'], ['go', 'rack'], ['face', -1], ['hands', 'inspect', null], ['wait', t.spell(2, 3)], ['emote', 'sweat'], ['home']] },
  ],

  // off the IT floor for a while, by the stairs: `steps` is what the house's
  // figure does down there, `back` what he does on coming up again
  // (sim/lives.js startTrip; one an hour at most, the routine waits for him)
  trips: [
    // the Club: the dead snack machine at the back of the third floor still
    // gets deliveries to C4 (sq_kevin_geheim_2: he looks round twice although
    // nobody is there). Down on his heels, the stuck coil turned by hand, a
    // roll out of the flap (data_vending.js: 'Das Brötchen bleibt in der
    // Klappe'), eaten at his desk. Never with the boss's radar up
    { name: 'club', floor: 'og3', place: 'snackFront', w: 1, again: 600, often: 0.5, at: [570, 990], open: { seen: ['sq_kevin_geheim_2'], vals: { b: ['<=', 60] } },
      steps: t => [['go', 'snackFront'], ['face', -1], ['wait', 0.8], ['face', 1], ['wait', 0.7], ['face', -1], ['wait', 0.7], ['face', 1], ['wait', 0.4], t.low('crouch'), ['hands', 'tinker', null], ['wait', t.spell(3, 5)],
        ['hands', 'reach', null], ['wait', 1], ['hands', 'idle', 'bread'], t.rise, ['emote', 'heart'], ['wait', 0.8]],
      back: t => [['prop', 'bread'], ['go', 'kevinSeat'], ['sit', 1, 'idle'], ['hands', 'drink', 'bread'], ['wait', 1], ['hands', 'idle', 'bread'], ['wait', t.spell(2, 3)], ['hands', 'drink', 'bread'], ['wait', 1], ['hands', 'type', null]] },
    // his little hatchback on place 2, next to the boss's (call_diskret_3,
    // answer 2: 'Anderntags steht sein Kleinwagen auf Stellplatz 2, frisch
    // gewaschen'): after his lunch down with a cloth, both ends of it polished
    // once more, a step back to look at it
    { name: 'car', floor: 'eg', place: 'parkingTwo', w: 1, again: 600, often: 0.6, at: [760, 835],
      open: { given: ['call_diskret_3', 2, 'schenken'], ago: [1, 4], vals: { b: ['<=', 60] } },
      steps: t => [['at', 734, 158], ['face', 1], ['hands', 'wash', 'towel'], ['wait', t.spell(3, 4)], ['hands', 'idle', 'towel'], ['at', 756, 158], ['face', -1], ['hands', 'wash', 'towel'], ['wait', t.spell(3, 4)],
        ['hands', 'idle', 'towel'], ['at', 745, 167], ['face', -1], ['wait', 1], ['emote', 'heart'], ['wait', 1.2], ['hands', 'idle', null]],
      back: [['home']] },
  ],
};
