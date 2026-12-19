// Gabi at reception: the best-informed person in the house, the house's
// switchboard and its early warning. Her own portafilter on the counter, never
// the IT floor's machine ('Dann trink weiter das da oben.', cof_empfang_1);
// headphones round her neck, drums with two pens when nobody is looking
// (rep_gabi_story_2a). Sitting, she watches two doors: the entrance and the lift.
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.gabi.<name>`.
//
// Her floor is the ground floor: the counter (gabiSeat behind it,
// receptionDesk in front), the portafilter at its left end, the bench by the
// door, her parcel corner by the washroom (goings.js CORNER). The IT floor's
// own day has her at 10:00 with the post and at 14:40 with a pink parcel
// (sim/life.js ROUTINE), lunch at 12:36: her rituals keep clear of all three.

// the portafilter stands at the counter's left end (art/fixtures.js, x 381)
const PORTA = [388, 124];
const espresso = t => [['go', 'gabiSeat'], ['at', ...PORTA], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'push', null], ['wait', 0.8], ['hands', 'push', null], ['wait', 0.6],
  ['hands', 'idle', null], ['wait', t.spell(3, 5)], ['hands', 'drink', 'mug'], ['wait', 1.6], ['emote', 'heart'], ['hands', 'idle', 'mug'], ['wait', t.spell(2, 3)]];

export default {
  id: 'gabi',
  share: 0.5,

  rituals: [
    // in at 7:32: the portafilter first, a cup for herself, then the chair
    { name: 'espresso', at: [452, 470], place: 'gabiSeat',
      steps: t => [...espresso(t), ['home'], ['hands', 'call', null]] },
    // the morning parade: everybody coming in is looked at over the counter
    { name: 'parade', at: [472, 515], place: 'gabiSeat',
      steps: t => [['home'], ['hands', 'lean', null], ['wait', t.spell(2, 3)], ['emote', 'note'], ['wait', 1.4], ['hands', 'wave', null], ['wait', 1.2], ['hands', 'lean', null], ['wait', t.spell(3, 5)],
        ['emote', t.oneOf(['heart', '...', '!'])], ['wait', 1.6], ['hands', 'lean', null], ['wait', t.spell(3, 5)], ['emote', 'note'], ['hands', 'call', null]] },
    // 9:15, after Müller handed her the briefing (cof_ceo_maschine_2a, answer
    // 2): the flask of tea up to the fifth floor, onto the desk outside his
    // door, and down again before he comes at 9:26
    { name: 'tea', at: [552, 563], place: 'anteDesk', open: { given: ['cof_ceo_maschine_2a', 2, 'Tee'] },
      steps: t => [['hands', 'idle', 'thermos'], ['go', 'anteDesk'], ['face', -1], ['hands', 'push', 'thermos'], ['wait', 1], ['hands', 'idle', null], ['wait', 0.8], ['emote', 'note'], ['wait', t.spell(1, 2)], ['home']] },
    // 16:28 to 16:46 in front of the counter, the day's news ready for
    // whoever goes home (fm_countdown_way_out)
    { name: 'closing', at: [988, 1006], place: 'receptionDesk',
      steps: t => [['go', 'receptionDesk'], ['face', 1], ['hands', 'cross', null], ['wait', t.spell(5, 8)], ['hands', 'point', null], ['wait', 1.4], ['emote', '!'], ['hands', 'cross', null], ['wait', t.spell(5, 8)], ['home']] },
    // and the plant by the bench before she goes
    { name: 'plant', at: [1008, 1018], place: 'waiting',
      steps: t => [['go', 'waiting'], ['face', 1], ['hands', 'reach', 'wateringcan'], ['wait', t.spell(3, 4)], ['hands', 'idle', 'wateringcan'], ['wait', 1], ['emote', 'note'], ['hands', 'idle', null], ['home']] },
    // Friday from three is the lost property's deadline (sq_kopfhoerer_fund):
    // an old umbrella held up, a shake of the head
    { name: 'lost_property', at: [905, 935], days: [4], place: 'receptionDesk',
      steps: t => [['go', 'receptionDesk'], ['face', -1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'show', 'umbrella'], ['wait', 2], ['face', 1], ['wait', 0.4], ['face', -1], ['wait', 0.4], ['face', 1],
        ['emote', '...'], ['hands', 'reach', 'umbrella'], ['wait', 1], ['hands', 'show', 'umbrella'], ['wait', t.spell(2, 3)], ['emote', '?'], ['hands', 'idle', null], ['home']] },
  ],

  habits: [
    // put through: the receiver, a word, the button
    { name: 'put_through', w: 1.8, place: 'gabiSeat',
      steps: t => [['home'], ['hands', 'call', null], ['wait', t.spell(2.5, 4)], ['emote', '...'], ['wait', 1], ['hands', 'push', null], ['wait', 0.6], ['hands', 'call', null], ['wait', t.spell(1.5, 2.5)], ['emote', 'note']] },
    // the portafilter again; the counter's phone may ring meanwhile (cof_empfang_2)
    { name: 'espresso_again', w: 0.8, again: 150, place: 'gabiSeat',
      steps: t => [...espresso(t), ['home'], ['hands', 'call', null]] },
    // the lean over the counter and a '!': her signature (rep_gabi_filler_good_2)
    { name: 'lean', again: 90, w: 1, place: 'gabiSeat',
      steps: t => [['home'], ['hands', 'lean', null], ['wait', t.spell(2, 3)], ['emote', '!'], ['wait', 1.4], ['hands', 'call', null]] },
    // after lunch, headphones on, nodding to the beat
    { name: 'headphones', w: 2, at: [796, 840], place: 'gabiSeat',
      steps: t => [['home'], ['hands', 'nod', 'headphones'], ['wait', t.spell(6, 9)], ['emote', 'note'], ['wait', t.spell(4, 6)], ['hands', 'idle', null], ['hands', 'call', null]] },
    // the crossword in the quiet of the afternoon (rep_gabi_simple_good_2a)
    { name: 'crossword', w: 1.2, at: [780, 930], place: 'gabiSeat', open: { tier: 'known' },
      steps: t => [['home'], ['hands', 'write', 'paper'], ['wait', t.spell(3, 5)], ['hands', 'scratch', null], ['wait', 1.2], ['emote', '?'], ['wait', 1.6], ['emote', 'idea'], ['hands', 'write', 'paper'], ['wait', 2], ['hands', 'call', null]] },
    // every parcel in her corner shaken, held to the ear, stacked again
    // ('es rasselt so interessant', rep_gabi_simple_good_1)
    { name: 'parcels', w: 1, place: 'gabiSeat', open: { tier: 'known' },
      steps: t => [['go', 'gabiSeat'], ['at', 330, 124], ['face', -1], ['hands', 'reach', null], ['wait', 1], ['hands', 'show', 'parcel'], ['wait', 0.6], ['hands', 'shiver', 'parcel'], ['wait', 1.2],
        ['hands', 'look', 'parcel'], ['wait', 1.4], ['emote', t.oneOf(['note', 'idea', '?'])], ['wait', 1.2], ['hands', 'reach', 'parcel'], ['wait', 0.8], ['hands', 'idle', null], ['home'], ['hands', 'call', null]] },
    // something sweet at the counter
    { name: 'sweets', w: 0.9, at: [780, 1000], place: 'gabiSeat', open: { tier: 'known' },
      steps: t => [['home'], ['hands', 'drink', 'chocolate'], ['wait', 1.2], ['hands', 'idle', 'chocolate'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['hands', 'drink', 'chocolate'], ['wait', 1], ['hands', 'call', null]] },
    // the rubber stamp, three to five times, quickly (rep_gabi_simple_bad_2b)
    { name: 'stamp', again: 120, w: 0.5, place: 'gabiSeat',
      steps: t => [['home'], ...Array.from({ length: Math.round(t.spell(3, 5)) }, () => [['hands', 'push', 'stamp'], ['wait', 0.35], ['hands', 'idle', 'stamp'], ['wait', 0.3]]).flat(), ['emote', t.oneOf(['anger', 'note'])], ['wait', 1], ['hands', 'call', null]] },
    // cool between them: the nail file, eyes nowhere near the door
    { name: 'nail_file', w: 1.6, place: 'gabiSeat', open: { regard: 'cool' },
      steps: t => [['home'], ['hands', 'tinker', 'nailfile'], ['wait', t.spell(6, 10)], ['hands', 'look', null], ['wait', 1.2], ['hands', 'tinker', 'nailfile'], ['wait', t.spell(5, 8)], ['hands', 'call', null]] },
    // war: the private call finished, the plant watered, and only then the
    // button for the IT (fm_gossip_gabi)
    { name: 'slow_transfer', w: 1.4, place: 'gabiSeat', open: { regard: 'hostile' },
      steps: t => [['home'], ['hands', 'phone', null], ['wait', t.spell(5, 8)], ['emote', 'heart'], ['go', 'waiting'], ['face', 1], ['hands', 'reach', 'wateringcan'], ['wait', t.spell(3, 4)], ['hands', 'idle', null],
        ['home'], ['wait', 1.6], ['hands', 'push', null], ['wait', 0.6], ['hands', 'call', null]] },
    // the day 'fm_talk_gloves' was on: the glove on the counter gets a high five
    { name: 'glove', w: 1.6, again: 90, place: 'receptionDesk', open: { heard: 'fm_talk_gloves' },
      steps: () => [['go', 'receptionDesk'], ['face', -1], ['hands', 'push', null], ['wait', 0.6], ['emote', 'note'], ['hands', 'idle', null], ['wait', 1], ['home'], ['hands', 'call', null]] },
    // aggro up in the house: the red stress ball (fm_ad_stress_ball)
    { name: 'stress_ball', w: 1.8, place: 'gabiSeat', open: { vals: { a: ['>', 70] } },
      steps: t => [['home'], ...Array.from({ length: 4 }, () => [['hands', 'push', 'ball'], ['wait', 0.5], ['hands', 'idle', 'ball'], ['wait', 0.5]]).flat(), ['emote', 'anger'], ['wait', t.spell(2, 3)], ['hands', 'call', null]] },
    // laziness up: she points the boss to the stairs before anybody asked
    { name: 'cover', w: 1.4, place: 'receptionDesk', open: { vals: { l: ['>', 60] } },
      steps: t => [['go', 'receptionDesk'], ['face', 1], ['hands', 'point', null], ['wait', 1.6], ['emote', '!'], ['hands', 'cross', null], ['wait', t.spell(2, 4)], ['home'], ['hands', 'call', null]] },
    // the Mon Chéri in 'Steuererklärung 1990' in the archive (sq_archive_find);
    // after the theft (path_archive_stolen) the folder is looked into, empty
    { name: 'mon_cheri', w: 1, again: 600, at: [610, 690], place: 'archiveShelves', open: { seen: ['sq_archive_find', 'call_gabi_sugar'], not: { flag: 'path_archive_stolen' } },
      steps: t => [['go', 'archiveShelves'], ['face', 1], ['hands', 'reach', 'folder'], ['wait', 1.4], ['hands', 'drink', 'candy'], ['wait', 1.2], ['emote', 'heart'], ['wait', t.spell(1.5, 2.5)], ['hands', 'reach', 'folder'], ['wait', 1], ['home']] },
    { name: 'mon_cheri_gone', w: 1, again: 600, at: [610, 690], place: 'archiveShelves', open: { flag: 'path_archive_stolen' },
      steps: t => [['go', 'archiveShelves'], ['face', 1], ['hands', 'reach', 'folder'], ['wait', 1.2], ['hands', 'inspect', 'folder'], ['wait', t.spell(2, 3)], ['emote', 'anger'], ['wait', 1.2], ['home']] },
    // the announcement voice (call_deka_stimmung, rep_gabi_nemesis_2a): once a morning
    { name: 'announcement', w: 1.4, again: 600, at: [540, 720], place: 'gabiSeat', open: [{ given: ['call_deka_stimmung', 0] }, { seen: ['rep_gabi_nemesis_2a'] }],
      steps: t => [['home'], ['hands', 'call', 'mic'], ['wait', t.spell(5, 7)], ['emote', '!'], ['wait', 1.4], ['hands', 'idle', null], ['hands', 'call', null]] },
    // the 'Chronik der langsamen Tage', kept with a column for the time
    { name: 'slow_days', w: 1.2, place: 'gabiSeat', open: { given: ['call_deka_stimmung', 2, 'Chronik der langsamen Tage'] },
      steps: t => [['home'], ['hands', 'look', null], ['wait', 1.2], ['hands', 'write', 'paper'], ['wait', t.spell(3, 5)], ['emote', 'note'], ['hands', 'call', null]] },
    // the black notebook (rep_gabi_nemesis_2c), while things stand badly
    { name: 'black_book', w: 1.4, place: 'gabiSeat', open: { seen: ['rep_gabi_nemesis_2c'], regard: 'cool' },
      steps: t => [['home'], ['hands', 'write', 'book'], ['wait', t.spell(3, 5)], ['emote', 'anger'], ['wait', 1], ['hands', 'call', null]] },
    // after the drums (rep_gabi_story_2a, rocked or covered) or the mixtape:
    // two pens on the counter at lunchtime's end
    { name: 'drums', w: 3, at: [796, 840], place: 'gabiSeat', open: [{ given: ['rep_gabi_story_2a', 1] }, { given: ['rep_gabi_story_2a', 2] }, { badge: 'ach_rockstar' }],
      steps: t => [['home'], ['hands', 'nod', 'headphones'], ['wait', 1.2], ...Array.from({ length: 6 }, () => [['hands', 'push', 'pen'], ['wait', 0.25], ['hands', 'idle', 'pen'], ['wait', 0.25]]).flat(),
        ['emote', 'note'], ['wait', t.spell(2, 3)], ['hands', 'call', null]] },
    // sun outside: longer on her phone in the afternoon ('Gabi_Rockt')
    { name: 'sun_phone', w: 1.4, at: [800, 990], place: 'gabiSeat', open: { weather: ['clear'] },
      steps: t => [['home'], ['hands', 'phone', null], ['wait', t.spell(5, 8)], ['emote', 'heart'], ['wait', t.spell(2, 4)], ['hands', 'call', null]] },
  ],

  visits: [
    // the IT floor's water, with a look at the machine she despises
    { name: 'cooler', w: 2, place: 'cooler',
      steps: t => [['go', 'cooler'], ['face', -1], ['hands', 'idle', 'mug'], ['wait', t.spell(9, 18)], ['home']] },
    { name: 'machine', w: 1.2, place: 'kwin',
      steps: t => [['go', 'cooler'], ['face', 1], ['hands', 'reach'], ['wait', 2], ['hands', 'idle', 'mug'], ['go', 'kwin'], ['face', -1], ['hands', 'cross'], ['wait', 1.4], ['emote', '...'], ['hands', 'idle', 'mug'], ['wait', t.spell(6, 12)], ['home']] },
    { name: 'wc', w: 0.6, place: 'wcDoor',
      steps: () => [['go', 'wcQueue'], ['wc'], ['home']] },
    // after her collapse (path_gabi_kollaps): the emergency supply under the
    // kitchen sink, chocolate (call_gabi_sugar, cof_gabi_vorrat)
    { name: 'stash', w: 1.4, again: 150, place: 'sink', open: { flag: 'path_gabi_kollaps' },
      steps: t => [['go', 'sink'], ['face', -1], ['hands', 'reach', null], ['wait', 1.6], ['hands', 'drink', 'chocolate'], ['wait', 1.2], ['hands', 'idle', 'chocolate'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['home']] },
  ],
};
