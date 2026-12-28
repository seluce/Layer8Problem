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
// (sim/life.js ROUTINE), lunch at 12:36: her rituals keep clear of all three,
// but for Thursday's and Friday's lunch, which she eats at the counter.
//
// Her week: Monday the weekend's news (and Chantal's photos, lives/chantal.js),
// Tuesday the door kept against the vendor and the heavy parcel ducked,
// Wednesday the crossword, Thursday the parcel again, lunch at the counter
// and the box K1 kept free for accounts' birthday round (lives/k1.js),
// Friday lunch there too, the lost property, and gone at 16:55.
import { K1_AT, K1_OPEN, k1Stands } from './k1.js';

// the portafilter stands at the counter's left end (art/fixtures.js, x 381)
const PORTA = [388, 124];
const MON = 0, TUE = 1, WED = 2, THU = 3, FRI = 4;
// on the phone until the courier stands at the counter: his round begins up
// to eight minutes late at the barrier, and the walk from there takes six;
// counted in the game's minutes (t.waitFor: an `until`'s own limit is stage
// seconds, six to a game minute while the player watches)
const courier = (t, minutes) => [['hands', 'call', null], ...t.waitFor(() => t.guestNear('courier', 'receptionDesk', 64), minutes)];
// straight along behind the counter (the cook's way, sim/everyday.js behind)
const behind = (x, y) => ['do', p => { p.path = [{ x, y, way: true }]; }];
const espresso = t => [['go', 'gabiSeat'], ['at', ...PORTA], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'push', null], ['wait', 0.8], ['hands', 'push', null], ['wait', 0.6],
  ['hands', 'idle', null], ['wait', t.spell(3, 5)], ['hands', 'drink', 'mug'], ['wait', 1.6], ['emote', 'heart'], ['hands', 'idle', 'mug'], ['wait', t.spell(2, 3)]];

export default {
  id: 'gabi',
  share: 0.5,
  // Thursday and Friday she eats at the counter (counter_lunch)
  noLunch: [{ open: { days: [THU, FRI] } }],
  // Friday at 16:55 she is gone, five minutes before everybody else
  daytime: [{ leave: 1015, open: { days: [FRI] } }],

  rituals: [
    // in at 7:32: the portafilter first, a cup for herself, then the chair
    { name: 'espresso', at: [452, 470], place: 'gabiSeat',
      steps: t => [...espresso(t), ['home'], ['hands', 'call', null]] },
    // the morning parade: everybody coming in is looked at over the counter
    { name: 'parade', at: [472, 515], place: 'gabiSeat',
      steps: t => [['home'], ['hands', 'lean', null], ['wait', t.spell(2, 3)], ['emote', 'note'], ['wait', 1.4], ['hands', 'wave', null], ['wait', 1.2], ['hands', 'lean', null], ['wait', t.spell(3, 5)],
        ['emote', t.oneOf(['heart', '...', '!'])], ['wait', 1.6], ['hands', 'lean', null], ['wait', t.spell(3, 5)], ['emote', 'note'], ['hands', 'call', null]] },
    // 9:15, after Müller handed her the briefing (cof_ceo_maschine_2a, answer
    // 2): the flask of tea up to the fifth floor, onto the end of the desk
    // outside his door (his deputy sits at it), and down again before he
    // comes at 9:28
    { name: 'tea', at: [552, 563], place: 'anteDesk', open: { given: ['cof_ceo_maschine_2a', 2, 'Tee'] },
      steps: t => [['hands', 'idle', 'thermos'], ['go', 'anteDesk', 52], ['face', -1], ['hands', 'push', 'thermos'], ['wait', 1], t.cue('flaskOut'), ['hands', 'idle', null], ['wait', 0.8], ['emote', 'note'], ['wait', t.spell(1, 2)], ['home']] },
    // Thursday and Friday, when a cold has gone round (sim/cold.js): tea for
    // whoever comes past, three cups along the counter
    { name: 'cold_tea', at: [516, 551], days: [THU, FRI], place: 'gabiSeat', keeps: true, when: t => t.teaDue,
      steps: t => [['go', 'gabiSeat'], ['hands', 'idle', 'thermos'], ['face', 1], ['wait', 1], ['hands', 'push', 'thermos'], ['wait', 1.4], ['hands', 'idle', 'thermos'], ['wait', 0.5], ['hands', 'push', 'thermos'], ['wait', 1.4], t.teaServed,
        ['hands', 'show', 'tea'], ['wait', 1.6], ['emote', 'heart'], ['wait', 1], ['home'], ['hands', 'call', null]] },
    // 9:45, the daily courier at the counter: a biscuit across it. Only the
    // heavy one on Tuesdays and Thursdays is ducked (duck)
    // (he brings the post she takes up at ten: until then she stays, and the
    // floor's line waits for her)
    { name: 'biscuit', at: [576, 590], days: [MON, TUE, THU, FRI], place: 'gabiSeat', keeps: true,
      steps: t => [['home'], ...courier(t, 20), ['hands', 'lean', null], ['wait', 0.8], ['hands', 'reach', 'cookie'], ['wait', 1.4],
        ['hands', 'idle', null], ['emote', 'heart'], ['wait', t.spell(1.5, 2.5)], ['hands', 'call', null]] },
    // Monday at ten past ten Chantal comes down with the weekend on her phone
    // (lives/chantal.js weekend): Gabi leans over the counter, '!', and once
    // Chantal has gone types on at once, '...' - about Chantal too (EIGENLEBEN §8)
    { name: 'photos', at: [612, 632], days: [MON], place: 'gabiSeat', keeps: true, when: t => t.near('chantal', 'receptionDesk', 56),
      steps: t => [['home'], ['hands', 'lean', null], ['wait', 1.2], ['emote', '!'], ['wait', 1.6], ['hands', 'look', null], ['wait', 1.4],
        ['emote', 'heart'], ...t.waitFor(() => !t.near('chantal', 'receptionDesk', 56), 4), ['wait', 0.6], ['hands', 'type', null], ['wait', 1.6], ['emote', '...'], ['wait', 1.4], ['hands', 'call', null]] },
    // Wednesday is her crossword day, and the courier is asked for a word:
    // the paper held out, a '?', and she waits until he has scratched his head
    // (his sign `clue`, lives/guests.js)
    { name: 'clue', at: [576, 590], days: [WED], place: 'gabiSeat', keeps: true, open: { tier: 'known' },
      steps: t => [['home'], ...courier(t, 20), ['hands', 'lean', null], ['wait', 0.6], ['hands', 'show', 'paper'], ['emote', '?'], ['wait', 1.6],
        ['hands', 'look', 'paper'], ...t.waitFor(() => t.guestPose('courier', 'scratch'), 3), ['wait', 1.8], ['hands', 'write', 'paper'], ['wait', 1.4], ['emote', 'idea'], ['wait', 1.2], ['hands', 'call', null]] },
    // Tuesday 13:38 the printer-leasing man waits on the bench (vendor), and
    // she keeps the door: arms crossed, a call, a shake of the head. Sent on
    // to sales (rep_gabi_filler_good_1, answer 1: 'Schick ihn zu Markus'),
    // she points him upstairs
    { name: 'doorkeeper', at: [814, 834], days: [TUE], place: 'gabiSeat', keeps: true, when: t => t.guestNear('vendor', 'waiting', 30),
      steps: t => [['home'], ['face', 1], ['hands', 'cross', null], ['wait', t.spell(2.5, 3.5)], ['hands', 'look', null], ['wait', 1.4],
        ['hands', 'call', null], ['wait', t.spell(1.6, 2.4)], ['hands', 'shrug', null], ['emote', '...'], ['wait', 1.4], ['hands', 'cross', null],
        ...t.waitFor(() => t.guestNear('vendor', 'receptionDesk', 60), 25), ['face', -1], ['wait', 0.8],
        ...(t.given('rep_gabi_filler_good_1') === 1 ? [['hands', 'raise', null], ['emote', '!'], ['wait', 1.8]] : [['hands', 'cross', null], ['emote', '...'], ['wait', 1.6]]),
        ['hands', 'idle', null], ['wait', 1], ['hands', 'call', null]] },
    // Thursday the box K1 she reserved for accounts' birthday round (lives/k1.js):
    // up before two to keep it free, arms crossed, the candles lit on Frau
    // Sonntag's cake, a song, and back down before the heavy parcel comes
    { name: 'birthday', at: [824, 834], days: [THU], where: 'og2', place: 'board', keeps: true, gathers: true, open: K1_OPEN, when: k1Stands,
      // the candles at two, not before, whenever the cake came
      steps: t => [['go', 'board'], ['at', ...K1_AT.gabi], ['face', -1], ['hands', 'cross', null], ...t.waitFor(() => (t.cued('k1Cake') && t.time >= 839) || t.time >= 842, 18),
        ...t.onlyIf(() => t.cued('k1Cake'), [['hands', 'reach', null], ['wait', 1.4], t.cue('k1Candles'), ['hands', 'idle', null], ['emote', 'note'], ['wait', t.spell(2, 3)], ['emote', 'note'],
          ...t.waitFor(() => t.cued('k1Cut') || t.time >= 844, 4), ['emote', 'heart'], ['wait', 1.2]]),
        ['emote', '!'], ['wait', 0.6], ['home']] },
    // the heavy one, Tuesdays and Thursdays at 14:02, thirty kilos: since she
    // hid from it (cof_gabi_break_1) she ducks behind the counter the moment
    // he comes in at the barrier, and is up again once he stands at the lift
    // with his back to her. Off the chair and down at the counter's left
    // half, straight there behind it (a walk of the house went round the
    // front): only her hair shows above it, by the label printer
    { name: 'duck', at: [840, 850], days: [TUE, THU], place: 'gabiSeat', keeps: true, open: { seen: ['cof_gabi_break_1'] },
      steps: t => [['home'], ['hands', 'call', null], ...t.waitFor(() => t.guestOn('courier', 'eg'), 18), ['wait', 0.6], ['hands', 'idle', null], ['emote', '!'],
        behind(404, 131), ['face', -1], t.low('huddle'),
        ...t.waitFor(() => { const c = t.guestWhere('courier'); return !c || c.floor !== 'eg' || c.x < 380; }, 8),
        ['wait', t.spell(1.4, 2.2)], t.rise, behind(420, 124), ['face', 1], ['wait', 0.8], ['emote', '...'], ['home'], ['hands', 'call', null]] },
    // Thursday and Friday lunch at the counter, headphones on, nodding in
    // time (the house's canteen is left out, noLunch above)
    { name: 'counter_lunch', at: [756, 772], days: [THU, FRI], place: 'gabiSeat', keeps: true,
      steps: t => [['home'], ...Array.from({ length: 4 }, () => [['hands', 'drink', 'bread'], ['wait', 0.8], ['hands', 'idle', 'bread'], ['wait', t.spell(1.6, 2.6)]]).flat(),
        ['hands', 'idle', null], ['hands', 'nod', 'headphones'], ['wait', t.spell(6, 9)], ['emote', 'note'], ['wait', t.spell(4, 6)], ['hands', 'nod', 'headphones'], ['wait', t.spell(3, 5)], ['hands', 'call', null]] },
    // 16:28 to 16:46 in front of the counter, the day's news ready for
    // whoever goes home (fm_countdown_way_out); on Fridays the headphones
    // already in her hand, and the weekend wished to everybody (weekend)
    { name: 'closing', at: [988, 1006], days: [MON, TUE, WED, THU], place: 'receptionDesk',
      steps: t => [['go', 'receptionDesk'], ['face', 1], ['hands', 'cross', null], ['wait', t.spell(5, 8)], ['hands', 'point', null], ['wait', 1.4], ['emote', '!'], ['hands', 'cross', null], ['wait', t.spell(5, 8)], ['home']] },
    { name: 'weekend', at: [988, 1006], days: [FRI], place: 'receptionDesk', keeps: true,
      steps: t => [['go', 'receptionDesk'], ['face', 1], ['hands', 'idle', 'headphones'], ['wait', t.spell(3, 5)], ['hands', 'wave', null], ['wait', 1.2], ['emote', 'heart'], ['hands', 'idle', 'headphones'], ['wait', t.spell(4, 6)],
        ['hands', 'wave', null], ['wait', 1.2], ['emote', 'note'], ['hands', 'idle', 'headphones'], ['wait', t.spell(2, 3)], ['home']] },
    // and the plant by the bench before she goes
    { name: 'plant', at: [1006, 1014], place: 'waiting',
      steps: t => [['go', 'waiting'], ['face', 1], ['hands', 'reach', 'wateringcan'], ['wait', t.spell(3, 4)], ['hands', 'idle', 'wateringcan'], ['wait', 1], ['emote', 'note'], ['hands', 'idle', null], ['home']] },
    // Friday from three is the lost property's deadline (sq_kopfhoerer_fund):
    // an old umbrella held up, a shake of the head
    // a quarter past two on a summer's day, a letter for the boss, and the fly sits
    // on his head (sim/fly.js): she sees it, points, and rather says nothing
    { name: 'fly', at: [850, 870], days: [MON, TUE, FRI], place: 'ceoCarpet', where: 'og5', keeps: true, gathers: true, when: t => t.cued('flyBoss') && t.flyAt('og5'),
      steps: t => [['hands', 'idle', 'letter'], ['go', 'ceoCarpet', -34], ['face', 1], t.flyTo('wichtig'), ['hands', 'show', 'letter'], ['wait', 1.4], ['hands', 'look', 'letter'], ...t.waitFor(() => t.flyOn('wichtig'), 5),
        ...t.onlyIf(() => t.flyOn('wichtig'), [['emote', '!'], ['wait', 1.6], ['hands', 'point', null], ['wait', 0.9], ['hands', 'idle', null], ['emote', '...'], ['wait', 2]]), t.cue('flyDone'), ['home']] },
    { name: 'lost_property', at: [905, 935], days: [4], place: 'receptionDesk', keeps: true,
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
    // Monday: the weekend's news, down the line one call after another
    { name: 'weekend_news', w: 2.6, at: [480, 760], days: [MON], place: 'gabiSeat',
      steps: t => [['home'], ['hands', 'call', null], ['wait', t.spell(1.4, 2)], ['emote', '!'], ['wait', 1.6], ['hands', 'lean', null], ['wait', 1.2], ['emote', 'heart'], ['wait', 1.4],
        ['hands', 'call', null], ['wait', t.spell(1.6, 2.4)], ['emote', t.oneOf(['note', '!', '...'])], ['wait', 1.4], ['hands', 'push', null], ['wait', 0.6], ['hands', 'call', null]] },
    // the crossword in the quiet of the afternoon (rep_gabi_simple_good_2a);
    // on Wednesday, her crossword day, from the morning on
    { name: 'crossword_day', w: 3, at: [480, 990], days: [WED], place: 'gabiSeat', open: { tier: 'known' },
      steps: t => [['home'], ['hands', 'write', 'paper'], ['wait', t.spell(3, 5)], ['hands', 'scratch', null], ['wait', 1.2], ['emote', '?'], ['wait', 1.6], ['hands', 'write', 'paper'], ['wait', t.spell(2, 3)],
        ['hands', 'look', 'paper'], ['wait', 1.4], ['emote', t.oneOf(['idea', '?'])], ['wait', 1.2], ['hands', 'call', null]] },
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
