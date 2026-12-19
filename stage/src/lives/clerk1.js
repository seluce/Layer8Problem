// Herr Petzold, quality assurance on the third floor: on the phone, the free
// hand conducting an orchestra (cof_tasse_2), and he drinks from whichever
// cup stands there - Müller's cracked one included.
//
// His desk is openSeat1; in at 7:50, out at 16:40, lunch at 11:58.

export default {
  id: 'clerk1',
  share: 0.45,

  rituals: [
    // three o'clock, ticking off on a clipboard through the open-plan office
    { name: 'tick_off', at: [895, 915], place: 'openSeat3',
      steps: t => [['go', 'openSeat3'], ['at', 214, 132], ['face', -1], ['hands', 'write', 'clipboard'], ['wait', t.spell(3, 4)], ['go', 'besideFreeDesk'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', 2], ['hands', 'write', 'clipboard'], ['wait', 1.6], ['home']] },
  ],

  habits: [
    // the phone, and the free hand conducting
    { name: 'conductor', again: 90, w: 1.6, place: 'openSeat1',
      steps: t => [['home'], ['hands', 'call', 'handset'], ['wait', t.spell(2, 3)], ['hands', 'point', 'handset'], ['wait', 0.8], ['hands', 'call', 'handset'], ['wait', 0.8], ['hands', 'point', 'handset'], ['wait', 0.8], ['hands', 'call', 'handset'], ['wait', t.spell(3, 5)], ['emote', 'note'], ['hands', 'type', null]] },
    // a sheet held to the light at the old copier: quality, assured
    { name: 'inspection', w: 1, at: [780, 990], place: 'oldCopier',
      steps: t => [['go', 'oldCopier'], ['face', 1], ['hands', 'inspect', 'paper'], ['wait', t.spell(3, 5)], ['emote', t.oneOf(['...', '!'])], ['home']] },
    // the cup that stood there, with a biscuit beside it
    { name: 'biscuit', again: 150, w: 1, place: 'openSeat1',
      steps: t => [['home'], ['hands', 'drink', 'mug'], ['wait', 1.4], ['hands', 'idle', 'cookie'], ['wait', t.spell(2, 3)], ['hands', 'type', null]] },
    // Müller's cracked cup, milk foam and all: he was let drink from it
    // (cof_tasse_2, answer 2)
    { name: 'muellers_cup', w: 1.6, place: 'openSeat1', open: { given: ['cof_tasse_2', 2, 'Milchschaum'] },
      steps: t => [['home'], ['hands', 'drink', 'mug'], ['wait', 1.4], ['hands', 'point', 'handset'], ['wait', 1], ['hands', 'drink', 'mug'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['hands', 'type', null]] },
  ],
};
