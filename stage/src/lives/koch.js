// Herr Löffel, the canteen: 'Senior Nutrition Artist', never a cook
// (cof_chef_title). What the board calls fresh comes out of the freezer.
// The ladle is his baton, the receipt printer for the tax office his most
// important machine (call_canteen_fix), and there is a little ladle for
// whoever hangs up on him.
//
// Behind the counter he walks his own line (sim/everyday.js cookDeed): every
// deed at the counter begins with `home`, which brings him round its end from
// a table or the board, as cookDeed does.

const coffee = t => [['go', 'coffee'], ['face', -1], ['hands', 'look', null], ['wait', t.spell(2.5, 4)], ['hands', 'idle', 'mug'], ['go', t.oneOf(['ktable', 'kwin'])], ['face', -1], ['wait', t.spell(7, 16)], ['hands', 'drink', 'mug'], ['wait', 1.4], ['hands', 'idle', null], ['home']];

export default {
  id: 'koch',
  share: 0.35,

  rituals: [
    // the board of the day (fm_canteen_mon ... fri), first thing
    { name: 'menu_board', at: [446, 470], place: 'menuBoard',
      steps: t => [['go', 'menuBoard'], ['face', -1], ['hands', 'write', 'pen'], ['wait', t.spell(4, 6)], ['hands', 'look', null], ['wait', 1.4], ['home']] },
    // the hat put right before the doors open
    { name: 'hat', at: [683, 692], place: 'counter',
      steps: () => [['home'], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'cross', null], ['wait', 1.4], ['emote', 'idea']] },
    // after lunch the receipt printer: wiped, a receipt held to the light
    { name: 'receipts', at: [823, 840], place: 'counter',
      steps: t => [['home'], ['hands', 'wash', null], ['wait', t.spell(3, 4)], ['hands', 'inspect', 'paper'], ['wait', t.spell(2, 3)], ['emote', t.oneOf(['money', '...'])], ['hands', 'cross', null]] },
    // closing: the counter wiped
    { name: 'closing', at: [893, 903], place: 'counter',
      steps: t => [['home'], ['hands', 'wash', null], ['wait', t.spell(4, 6)], ['hands', 'cross', null], ['wait', 1.2], ['emote', 'note']] },
    // a saucer for the house cat, who waits outside the patio door after the
    // lunch's receipts (render/animals.js draws her, the door and the saucer
    // by the cues; sim/moments.js CAT_AT_DOOR keeps the car park's cat out of
    // these minutes). In the rain she sits under the boss's car, and he only
    // looks out.
    { name: 'cat_bowl', at: [856, 868], place: 'patioDoor',
      steps: t => (t.rain
        ? [['go', 'patioDoor'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['emote', '?'], ['wait', 1], ['home']]
        : [['go', 'patioDoor'], ['face', 1], ['hands', 'idle', 'bowl'], ['wait', 0.8], t.cue('patioOpen'), t.low('kneel'), ['hands', 'reach', 'bowl'], ['wait', 1.4], t.cue('catBowl'),
          ['hands', 'idle', null], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['wait', 1.2], t.rise, t.cue('patioShut'), ['wait', 0.6], ['home']]) },
  ],

  habits: [
    // the ladle raised like a baton, at lunch
    { name: 'baton', w: 1.6, at: [690, 810], place: 'counter',
      steps: t => [['home'], ['hands', 'point', 'ladle'], ['wait', t.spell(2, 3)], ['hands', 'idle', 'ladle'], ['wait', 1], ['hands', 'point', 'ladle'], ['wait', 1.4], ['hands', 'cross', null]] },
    // Friday's fish fingers, four each, counted out on the tray (fm_canteen_fri)
    { name: 'counting', w: 2, again: 90, at: [690, 810], days: [4], place: 'counter',
      steps: () => [['home'], ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'point', null], ['wait', 0.8], ['emote', '!'], ['hands', 'cross', null]] },
    // 'Maestro' (cof_chef_title, answer 1): the hat put right, a thumb up
    { name: 'maestro', w: 1.2, again: 150, place: 'counter', open: { given: ['cof_chef_title', 1, 'Maestro'] },
      steps: t => [['home'], ['hands', 'reach', null], ['wait', 0.8], ['hands', 'thumbs', null], ['wait', 1.4], ['emote', 'heart'], ['wait', t.spell(1, 2)], ['hands', 'cross', null]] },
    // the little ladle (call_canteen_fix, answer 2; cof_chef_title, answer 0):
    // arms crossed, a narrow look
    { name: 'little_ladle', w: 1.2, again: 150, place: 'counter', open: [{ given: ['call_canteen_fix', 2, 'kleine Kelle'] }, { given: ['cof_chef_title', 0, 'schwarze'] }],
      steps: t => [['home'], ['hands', 'cross', null], ['wait', t.spell(3, 5)], ['emote', 'anger'], ['wait', 1.2], ['hands', 'idle', 'ladle']] },
  ],

  // A coffee in the IT floor's kitchen, as the house's KITCHEN has for him
  // (sim/everyday.js), but never in the lunch hour: then he is behind his
  // counter (Markus' schnitzel on Thursday, lunch_schnitzel_gate). In place
  // of KITCHEN, whose soup in the microwave is not a cook's.
  visits: [
    { name: 'coffee_morning', w: 2, at: [436, 700], place: 'coffee', steps: t => coffee(t) },
    { name: 'coffee_afternoon', w: 2, at: [800, 900], place: 'coffee', steps: t => coffee(t) },
  ],
};
