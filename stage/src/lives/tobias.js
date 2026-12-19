// Tobias, the intern on the third floor: a hamster called Puschel, six years
// old, fourteen photos of him. Studies on the side, takes the stairs, presses
// the machine's buttons 'in an order that leads nowhere' and goes red
// (cof_praktikant_verlegen).
//
// Hamster, photo and note only once the player has heard of Puschel
// (call_intern_mom; sim/known.js 'hamster').
//
// His desk is openSeat2; in at 8:25, out at 16:30, lunch at 11:58.

export default {
  id: 'tobias',
  share: 0.45,
  addsVisits: true,

  rituals: [],

  habits: [
    // the photo of Puschel shown to a neighbour (call_intern_mom)
    { name: 'hamster', w: 1.4, again: 600, place: 'openSeat1', open: { seen: ['call_intern_mom'] },
      steps: t => [['go', 'openSeat1'], ['at', 52, 132], ['face', -1], ['hands', 'show', 'phone'], ['wait', t.spell(3, 4)], ['emote', 'heart'], ['wait', 1.2], ['home']] },
    // flash cards for his course
    { name: 'flashcards', w: 1, place: 'openSeat2',
      steps: t => [['home'], ['hands', 'write', 'paper'], ['wait', t.spell(4, 6)], ['hands', 'look', 'paper'], ['wait', t.spell(2, 3)], ['hands', 'type', null]] },
    // the old copier that is on no network, waited at anyway
    { name: 'copier', w: 1, at: [780, 990], place: 'oldCopier',
      steps: t => [['go', 'oldCopier'], ['face', 1], ['hands', 'inspect', null], ['wait', t.spell(4, 7)], ['emote', '?'], ['wait', 1], ['home']] },
  ],

  visits: [
    // the machine's buttons, five of them, and nothing comes
    // (cof_praktikant_verlegen)
    { name: 'buttons', w: 1.4, place: 'coffee',
      steps: t => [['go', 'coffee'], ['face', -1], ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3],
        ['hands', 'point', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.3], ['hands', 'point', null], ['wait', 1.2], ['emote', 'sweat'], ['wait', t.spell(1, 2)], ['home']] },
  ],
};
