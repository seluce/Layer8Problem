// What an opening shows while its scene is open, before there is an answer
// (src/traces/marks.js): the thing its text puts in the room, by the event's
// id. An answer whose line takes the same spot takes the room over from it
// at once; after an answer that sets no flag it stands until the scene
// closes. Nothing here stands on a later day.
export const MARK_SCENES = {
  // the sick colleague's sit-stand desk going up by itself, the keyboard at
  // chest height already and the stop button stuck
  sq_desk_rise_1: { thing: 'riserGoing', at: 'eastSeat2' },
  // the canteen's door to the courtyard stuck open, the cold coming in
  sq_drafty_door_1: { thing: 'patioOpen', at: 'patioDoor' },
  // Chantal's mindfulness corner by the third floor's network cabinet, its
  // lights fed from the open cabinet, the floor switch beside them off
  sq_lichterkette: { thing: 'cornerSetUp', at: 'mindCorner' },
  // a fat SUV across two places, Müller's one of them, plate B-OSS 1
  sq_parking_1: { thing: 'bossSuv', at: 'parking' },
  // 'Die Kaffeemaschine ist zerlegt. Egon stochert mit einem Schraubenzieher
  // im Mahlwerk.'
  // (outside the chain: its day's line takes the machine over once the
  // scene has closed, `closed` in lines/days.js)
  cof_egon_fix_1: { thing: 'machineApart', at: 'coffee' },
  // the basket is there when Müller comes in, before anybody has touched it
  sq_obstkorb_1: { thing: 'fruitBasket', at: 'ktable' },
};
