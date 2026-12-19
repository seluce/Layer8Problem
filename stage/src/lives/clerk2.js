// The colleague at the east end of the third floor, with no name and no
// event of her own: on the phone a lot, parcels, visitors. The radio is her
// part - the corridors' plants are plastic (fm_notice_plants), and the
// heating goes off at half past four (fm_countdown_overtime).
//
// Her desk is eastSeat1; in at 8:08, out at 16:50, lunch at 12:06.

export default {
  id: 'clerk2',
  share: 0.4,

  rituals: [
    // the heating goes off at half past four: cold, a little before
    { name: 'cold', at: [980, 998], place: 'eastSeat1',
      steps: t => [['home'], ['hands', 'shiver', null], ['wait', t.spell(2, 3)], ['emote', '...'], ['wait', 1], ['hands', 'type', null]] },
  ],

  habits: [
    // the phone on her shoulder, head on one side
    { name: 'shoulder_phone', again: 90, w: 1.4, place: 'eastSeat1',
      steps: t => [['home'], ['hands', 'call', 'handset'], ['wait', t.spell(6, 10)], ['emote', t.oneOf(['note', '!', '...'])], ['wait', t.spell(2, 4)], ['hands', 'type', null]] },
    // her neighbour shown something on the screen
    { name: 'neighbour', w: 0.8, place: 'eastSeat2',
      steps: t => [['go', 'eastSeat2'], ['at', 616, 132], ['face', 1], ['hands', 'point', null], ['wait', t.spell(2, 3)], ['emote', 'idea'], ['wait', 1.2], ['home']] },
  ],
};
