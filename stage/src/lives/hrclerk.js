// Sabine, human resources on the fourth floor: a Granny Smith eaten loudly
// (cof_chewing_1), a red lunchbox with her name on it, vegan courgette cake
// 'just one piece' (cof_catering_2c), and a printer that 'makes noises'.
// Afraid of spiders.
//
// The Christmas bonus list is never readable. Her desk is hrSeat; in at 7:56,
// out at 16:30, lunch at 12:10.

export default {
  id: 'hrclerk',
  share: 0.45,
  addsVisits: true,

  rituals: [
    // ten o'clock, the apple, loudly
    { name: 'apple', at: [596, 612], place: 'hrSeat',
      steps: t => [['home'], ['hands', 'drink', 'apple'], ['wait', 1.2], ['hands', 'idle', 'apple'], ['wait', 0.8], ['hands', 'drink', 'apple'], ['wait', t.spell(2, 3)], ['emote', 'note'], ['hands', 'type', null]] },
  ],

  habits: [
    // the files in the cabinet, and a spider behind them
    { name: 'spider', w: 0.6, place: 'hrCabinet',
      steps: t => [['go', 'hrCabinet'], ['face', -1], ['hands', 'reach', 'folder'], ['wait', 1.2], ['emote', '!'], ['hands', 'shiver', null], ['wait', t.spell(1, 2)], ['at', 60, 132], ['emote', 'sweat'], ['wait', 1.2], ['home']] },
    // a list on the clipboard, held to the chest
    { name: 'list', w: 1, place: 'hrSeat',
      steps: t => [['home'], ['hands', 'write', 'clipboard'], ['wait', t.spell(4, 6)], ['hands', 'idle', 'clipboard'], ['wait', 1.2], ['hands', 'type', null]] },
  ],

  visits: [
    // the red lunchbox into the IT floor's fridge in the morning
    { name: 'lunchbox', w: 3, again: 600, at: [480, 540], place: 'fridge',
      steps: () => [['hands', 'idle', 'tupper'], ['go', 'fridge'], ['face', -1], ['hands', 'reach', 'tupper'], ['wait', 1.2], ['hands', 'idle', null], ['home']] },
    // after the fridge business (cof_chewing_2a): a formal complaint delivered
    { name: 'complaint', w: 1.6, again: 600, place: 'itDoorIn', open: { seen: ['cof_chewing_2a'] },
      steps: t => [['hands', 'idle', 'paper'], ['go', 'itDoorIn'], ['face', 1], ['hands', 'show', 'paper'], ['wait', t.spell(2, 3)], ['emote', 'anger'], ['hands', 'idle', null], ['home']] },
    // an ear to the IT floor's printer, which 'makes noises' (cof_catering_2c)
    { name: 'printer_ear', w: 1.2, again: 240, at: [780, 870], place: 'printer', open: { seen: ['cof_catering_2c'] },
      steps: t => [['go', 'printer'], ['face', 1], ['hands', 'lean', null], ['wait', t.spell(3, 5)], ['emote', '?'], ['home']] },
  ],
};
