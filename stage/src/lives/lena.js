// Lena, the marketing intern: on the phone more than anybody (3.5), one of
// Chantal's smoothie round, locked in the basement once, and applying for the
// apprenticeship 'because everybody here is nice' (call_lena_bewerbung).
//
// Never shows a basement code: 0000 and 1234 are the player's to learn
// (sim/known.js), and nothing here draws them.
//
// Her desk is lenaSeat at the west end of the first floor; in at 8:40, out at
// 16:40, lunch at 12:16.

export default {
  id: 'lena',
  share: 0.45,
  addsVisits: true,

  rituals: [
    // after the rescue every morning a safety printout, filed (call_lena)
    { name: 'printout', at: [532, 548], place: 'markusPrinter', open: { seen: ['call_lena'] },
      steps: t => [['go', 'markusPrinter'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(2, 4)], ['hands', 'idle', 'paper'], ['go', 'files'], ['face', 1], ['hands', 'reach', 'paper'], ['wait', 1.2], ['hands', 'idle', null], ['home']] },
    // Monday and Wednesday at half past ten, the smoothie round at Chantal's
    // desk (cof_meeting_1, sq_workout_1)
    { name: 'smoothie', at: [628, 645], days: [0, 2], place: 'chantalSeat',
      steps: t => [['go', 'chantalSeat'], ['at', 170, 132], ['face', -1], ['hands', 'drink', 'smoothie'], ['wait', t.spell(3, 5)], ['hands', 'idle', 'smoothie'], ['emote', 'heart'], ['wait', t.spell(3, 5)], ['hands', 'drink', 'smoothie'], ['wait', 1.4], ['home']] },
    // Friday at home time, a selfie at the door, from the second week on
    { name: 'friday_selfie', at: [985, 996], days: [4], place: 'entrance', open: { tier: 'known' },
      steps: t => [['go', 'entrance'], ['face', -1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
  ],

  habits: [
    // a voice message at the corridor door, the phone flat in front of her mouth
    { name: 'voice_message', w: 1.4, at: [520, 720], place: 'og1Door',
      steps: t => [['go', 'og1Door'], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(4, 7)], ['hands', 'look', 'phone'], ['wait', 1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['home']] },
    // the phone at her desk, a lot
    { name: 'phone', again: 60, w: 1.2, place: 'lenaSeat',
      steps: t => [['home'], ['hands', 'call', 'phone'], ['wait', t.spell(6, 10)], ['emote', t.oneOf(['heart', '!', 'note'])], ['wait', t.spell(3, 5)], ['hands', 'type', null]] },
    // after the basement: a look at the ceiling for spiders (call_locked_in)
    { name: 'spiders', w: 0.6, at: [780, 990], place: 'lenaSeat', open: { seen: ['call_locked_in'] },
      steps: t => [['home'], ['hands', 'look', null], ['wait', t.spell(2, 3)], ['hands', 'shiver', null], ['wait', 1], ['emote', 'sweat'], ['hands', 'type', null]] },
    // the application handed in on the fourth floor (call_lena_bewerbung)
    { name: 'application', w: 1.2, again: 600, place: 'hrSeat', open: { seen: ['call_lena_bewerbung'] },
      steps: t => [['hands', 'idle', 'folder'], ['go', 'hrSeat'], ['at', 116, 132], ['face', -1], ['hands', 'show', 'folder'], ['wait', t.spell(2, 4)], ['hands', 'idle', null], ['emote', 'heart'], ['home']] },
  ],

  visits: [
    // the cake she promised, the morning after the rescue (call_lena, answer 1)
    { name: 'cake', w: 4, again: 600, at: [480, 720], place: 'coffee', open: { given: ['call_lena', 1, 'Kuchen'], ago: [1, 1] },
      steps: t => [['hands', 'idle', 'cake'], ['go', 'coffee'], ['face', -1], ['hands', 'push', 'cake'], ['wait', 1.2], ['hands', 'idle', null], ['go', 'itDoorIn'], ['face', 1], ['hands', 'wave', null], ['wait', 1.2], ['emote', 'heart'], ['wait', t.spell(1, 2)], ['home']] },
    // thanks in passing at the IT door, after she has been told how the code
    // was found (call_lena_keller)
    { name: 'thanks', w: 2, again: 600, place: 'itDoorIn', open: { seen: ['call_lena_keller'] },
      steps: () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'wave', null], ['wait', 1.2], ['emote', 'heart'], ['home']] },
  ],
};
