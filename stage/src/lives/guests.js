// The guests' own (stage/eigenleben/nebenfiguren.md in the working copy):
// what the house's guests do at their place when their round leaves them
// time, and how a visitor from outside is known again. sim/lives.js runs it,
// in the game alone; sim/guests.js has their rounds, and every place, pose
// and step below is in its words (deedSteps).
//
// For each guest, by their walk-on id:
//   share    how often a look at them finds them doing something of their own
//   rituals  once a day in a window of the game's minutes, from their place
//   habits   drawn by weight when they stand at their place with time on their hands
//   meets    somebody of the house passing them (`who`, `near` in pixels), or
//            something happening (`when`): answered at once
//   signs    joining one of their rounds (`round` its index in ROUNDS, or the
//            name of one of `rounds`) after the stop `after` (-1: before the
//            first, left out: after the last)
//   rounds   a round of their own for a visitor, { name, at, days, open, stops }
//            with stops as in ROUNDS
// and every deed is { name, at, days, open, place, w, again, when, leaves, steps }
// as in a life (sim/lives.js); `leaves` ends their day with it.
//
// One step more than sim/guests.js deedSteps knows: ['react', who, steps],
// somebody within reach answers - one of the house at leisure, or a guest at
// their place - and nobody answers if nobody is there. ['until'] waits as it
// does for the house (sim/offstage.js nextHouseStep), whose steps the guests
// walk in.
//
// Never shows what a text keeps from the player: nothing here draws a code or
// a secret before its event, and the deputy's server is a wall.

import { BERND_AT } from './circle.js';
import { K1_CUES, K1_OPEN, k1Off, k1Stands } from './k1.js';

const MON = 0, TUE = 1, WED = 2, THU = 3, FRI = 4;
/** To the koi barrel beside the meeting table with a bucket, a scoop, and
 *  the bucket carried out to the stairs before going back to one's place. */
const KOI_BUCKET = (dx, dy) => [['hands', 'idle', 'bucket'], ['go', 'meetingTable', dx, dy], ['face', -1], ['hands', 'reach', 'bucket'], ['wait', 2.2],
  ['hands', 'idle', 'bucket'], ['emote', '...'], ['wait', 1], ['go', 'og1Door', 24], ['wait', 1.4]];

export const GUEST_LIVES = {
  // ---------- of the house ----------

  // Sarah from HR: 'Na, Held der IT?', a strand of hair twisted, leaning on
  // the machine (cof_flirt_1, cof_flirt_2a). Shows nothing the game does not
  // have: a wave after the friendly answer, a look at the clock on the Friday
  // after the date, and after a refusal only politeness.
  sarah: {
    share: 0.3,
    signs: [
      { name: 'strand', round: 0, w: 2, steps: t => [['hands', 'scratch', null], ['wait', t.spell(1.5, 2.5)], ['hands', 'lean', 'mug'], ['wait', t.spell(2, 4)]] },
      { name: 'wave', round: 0, w: 5, open: { given: ['cof_flirt_1', 1, 'Feuer'], not: [{ given: ['cof_flirt_2a', 1, 'raiden'] }, { given: ['cof_flirt_2a', 2, 'Überstunden'] }] },
        steps: [['go', 'itDoorIn', -10], ['face', 1], ['hands', 'wave', 'mug'], ['wait', 1.4], ['emote', 'heart'], ['wait', 1]] },
      { name: 'polite', round: 0, w: 8, open: [{ given: ['cof_flirt_2a', 1, 'raiden'] }, { given: ['cof_flirt_2a', 2, 'Überstunden'] }], steps: [['hands', 'nod', 'mug'], ['wait', 1.5]] },
    ],
    habits: [
      { name: 'pen', w: 1.2, steps: t => [['hands', 'write', 'pen'], ['wait', t.spell(3, 5)], ['hands', 'inspect', 'folder'], ['wait', 1]] },
      { name: 'sabine', w: 0.8, steps: t => [['go', 'hrSeat', 30, 4], ['face', -1], ['hands', 'show', 'folder'], ['say', t.spell(3, 5)], ['react', 'hrclerk', [['hands', 'nod', null], ['wait', 1.2]]], ['wait', 1]] },
    ],
    rituals: [
      { name: 'friday', at: [978, 992], days: [FRI], leaves: true, open: { given: ['cof_flirt_2a', 0, 'Pub'] },
        steps: [['go', 'entrance', -14], ['face', -1], ['hands', 'look', 'watch'], ['wait', 2], ['hands', 'wave', null], ['wait', 1.4], ['emote', 'heart'], ['wait', 1]] },
    ],
  },

  // The data protection officer: sweats, taps his clipboard, quotes ISO 27001
  // and hates his job (srv_ac_failure_2a), where he took the ice lolly.
  dpo: {
    share: 0.3,
    habits: [
      { name: 'brow', w: 1.4, steps: t => [['emote', 'sweat'], ['hands', 'scratch', null], ['wait', t.spell(1.5, 2.5)], ['hands', 'write', 'clipboard'], ['wait', 1]] },
      { name: 'tap', w: 1, steps: t => [['hands', 'point', 'clipboard'], ['wait', 0.6], ['hands', 'write', 'clipboard'], ['wait', 0.5], ['hands', 'point', 'clipboard'], ['wait', t.spell(1, 2)]] },
      { name: 'icelolly', w: 3, again: 600, at: [720, 960], open: { given: ['srv_ac_failure_2a', 0, 'Eis'], weather: ['clear'] },
        steps: t => [['hands', 'idle', 'icelolly'], ['wait', t.spell(2, 3)], ['hands', 'drink', 'icelolly'], ['wait', 1.2], ['hands', 'idle', 'icelolly'], ['wait', t.spell(3, 5)]] },
    ],
    rituals: [
      // the clean desk round on the third floor at four: an open screen noted
      { name: 'clean_desk', at: [955, 972], steps: t => [['go', 'besideFreeDesk', 0, 6], ['face', 1], ['hands', 'write', 'clipboard'], ['wait', t.spell(2, 3)],
        ['go', 'openSeat1', 26, 6], ['face', -1], ['hands', 'point', 'clipboard'], ['emote', '!'], ['wait', 1.4], ['hands', 'write', 'clipboard'], ['wait', 2]] },
      // Tuesday: the visitors' list at reception covered with his hand; Gabi writes on
      { name: 'visitors_list', at: [700, 740], days: [TUE], steps: [['go', 'receptionDesk', 50, -6], ['face', -1], ['hands', 'reach', 'clipboard'], ['wait', 3], ['emote', '...'], ['wait', 1.5]] },
    ],
    signs: [
      { name: 'sigh', round: 0, steps: [['hands', 'shrug', 'clipboard'], ['wait', 1.4]] },
    ],
  },

  // HR's 'Cleaner', on Thursdays: in black, goatee, sunglasses he never takes
  // off; sniffs for leaks, writes names on a list, can be bought with a donut
  // (srv_lore_2a, srv_lore_2b).
  fixer: {
    share: 0.35,
    habits: [
      { name: 'sniff', w: 1.4, steps: t => [['hands', 'look', null], ['emote', '?'], ['wait', t.spell(2, 3)], ['hands', 'cross', null], ['wait', 1]] },
      { name: 'list', w: 1, steps: t => [['hands', 'write', 'paper'], ['wait', t.spell(2, 4)], ['hands', 'cross', null], ['wait', 1]] },
      { name: 'donut', w: 3, again: 600, open: { given: ['srv_lore_2b', 2, 'Donut'] },
        steps: t => [['hands', 'idle', 'donut'], ['wait', t.spell(2, 3)], ['hands', 'drink', 'donut'], ['wait', 1.2], ['hands', 'idle', 'donut'], ['wait', t.spell(2, 3)]] },
    ],
    rituals: [
      // eleven o'clock: motionless in a corner of the third floor
      { name: 'corner', at: [658, 676], steps: t => [['go', 'mindCorner', 0, 4], ['face', -1], ['hands', 'cross', null], ['wait', t.spell(6, 9)]] },
      // going home, from his second week: the bags looked into at the door
      { name: 'bags', at: [990, 999], leaves: true, open: { tier: 'known' }, steps: t => [['go', 'entrance', -20], ['face', -1], ['hands', 'inspect', null], ['wait', t.spell(3, 4)], ['emote', '...'], ['wait', 1]] },
    ],
    signs: [
      // past the IT floor's door, once the list has gone missing (srv_lore_2a)
      { name: 'it_door', round: 0, open: { seen: ['srv_lore_2a'] }, steps: [['go', 'itDoorIn', 4], ['face', 1], ['hands', 'look', null], ['emote', '?'], ['wait', 2.5]] },
    ],
  },

  // The deputy: sweats, dabs his forehead, jumps up when the boss passes. His
  // server behind the false wall stays a wall (srv_illegal_*).
  vicechef: {
    share: 0.35,
    habits: [
      { name: 'hanky', w: 1.6, steps: t => [['hands', 'scratch', 'hanky'], ['wait', t.spell(1.5, 2.5)], ['hands', 'type', null], ['wait', 1]] },
    ],
    meets: [
      { name: 'jump_up', who: 'wichtig', near: 200, again: 30, steps: [['stand'], ['face', 1], ['hands', 'idle', null], ['emote', 'sweat'], ['wait', 2]] },
    ],
    rituals: [
      // the consultant with the boss: he stands behind the boss and nods
      { name: 'shadow', at: [574, 592], days: [MON], when: t => t.guestOn('consultant', 'og5'), steps: t => [['go', 'ceoCarpet', 26, 2], ['face', -1], ['hands', 'nod', null], ['wait', t.spell(6, 9)]] },
      { name: 'shadow_wed', at: [848, 862], days: [WED], when: t => t.guestOn('consultant', 'og5'), steps: t => [['go', 'ceoCarpet', 26, 2], ['face', -1], ['hands', 'nod', null], ['wait', t.spell(5, 8)]] },
      // the day after the backup went dark ('Es war ein Sicherheitsrisiko'): a coffee nobody asked for at the IT door
      { name: 'coffee_for_it', at: [620, 700], open: { given: ['srv_illegal_2b', 1, 'Sicherheitsrisiko'], ago: [1, 1] },
        steps: [['go', 'coffee', 27, 4], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'idle', 'mug'], ['go', 'itDoorIn', -6], ['face', 1], ['hands', 'reach', 'mug'], ['wait', 1], ['hands', 'idle', null], ['emote', 'sweat'], ['wait', 0.8]] },
    ],
    signs: [
      // in the archive on Wednesdays: a look at the door
      { name: 'archive_door', round: 1, steps: [['face', -1], ['hands', 'look', null], ['emote', '!'], ['wait', 1.5]] },
    ],
  },

  // Frau Gräte: gossip at the water cooler, 'Herausforderung' instead of
  // 'Problem' (cof_gossip_1); and Gabi knows it all already (fm_staff_gabi).
  graete: {
    share: 0.3,
    signs: [
      { name: 'behind_hand', round: 0, w: 2, steps: t => [['hands', 'phoneup', null], ['say', t.spell(2, 3)], ['wait', 1]] },
      // the date agreed (cof_flirt_2a): whispered about at the cooler
      { name: 'whisper', round: 0, w: 5, open: { given: ['cof_flirt_2a', 0, 'Pub'] }, steps: [['hands', 'phoneup', null], ['emote', 'heart'], ['say', 2], ['wait', 1]] },
    ],
    habits: [
      { name: 'finger', w: 0.5, steps: [['hands', 'point', null], ['emote', '!'], ['wait', 1.4], ['hands', 'type', null]] },
    ],
    rituals: [
      // three in the afternoon: the news taken down to reception; Gabi shrugs
      { name: 'news_for_gabi', at: [893, 912], steps: t => [['go', 'receptionDesk', -46, -6], ['face', 1], ['hands', 'phoneup', null], ['say', t.spell(3, 4)],
        ['react', 'gabi', [['hands', 'shrug', null], ['emote', '...'], ['wait', 1.6]]], ['wait', 1.5]] },
    ],
  },

  // Sandal Jörg, who runs IT: the tidy rack is a shrine to him
  // (srv_cable_spaghetti_2ab), the dent a poltergeist (srv_raccoon_2a), and
  // a biscuit gets crumbs everywhere (sq_manual_read_2b).
  joerg: {
    share: 0.3,
    habits: [
      { name: 'biscuits', w: 1.4, at: [780, 990], steps: t => [['hands', 'idle', 'cookie'], ['wait', t.spell(1.5, 2.5)], ['hands', 'drink', 'cookie'], ['wait', 1], ['hands', 'type', null], ['wait', t.spell(3, 5)]] },
    ],
    signs: [
      { name: 'devotion', round: 1, w: 1, steps: t => [['hands', 'look', null], ['emote', 'heart'], ['wait', t.spell(2, 3)]] },
      { name: 'dent', round: 1, w: 3, open: { seen: ['srv_raccoon_2a'] }, steps: [['go', 'racks', -30, 6], ['face', 1], ['hands', 'reach', null], ['wait', 1.4], ['emote', '?'], ['wait', 1.5]] },
    ],
    rituals: [
      { name: 'shrine', at: [700, 740], open: { answered: 'srv_cable_spaghetti_2ab' }, steps: t => [['go', 'rackFront', -12, 4], ['face', 1], ['hands', 'cross', null], ['wait', t.spell(8, 12)], ['emote', 'heart'], ['wait', 1]] },
    ],
  },

  // The working student nobody introduced, who lifts the keyboard again and
  // again: 'Da war immer ein Zettel' (srv_praktikant_zettel_2a).
  student: {
    share: 0.45,
    habits: [
      { name: 'keyboard', w: 1.5, steps: t => [['go', 'besideFreeDesk', 0, 6], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'look', null], ['emote', '?'], ['wait', t.spell(1.5, 2.5)]] },
      { name: 'wander', w: 1, steps: t => [['go', t.oneOf(['openSeat2', 'openSeat3']), 24, 6], ['face', -1], ['hands', 'inspect', 'paper'], ['wait', t.spell(4, 7)]] },
      { name: 'greeting', w: 1, at: [548, 640], steps: [['hands', 'wave', 'paper'], ['wait', 1.4], ['emote', '...'], ['wait', 1]] },
      // found at last: the colleague at the next desk nods back
      { name: 'nod_back', w: 2, again: 600, open: { seen: ['srv_praktikant_zettel_2a'] },
        steps: [['go', 'eastSeat1', 34, 6], ['face', -1], ['hands', 'wave', 'paper'], ['react', 'clerk2', [['hands', 'nod', null], ['wait', 1.2]]], ['wait', 1.4], ['emote', 'heart'], ['wait', 1]] },
    ],
    rituals: [
      // Tuesday: a paper for Frau Elster, who does not know him
      { name: 'elster', at: [600, 640], days: [TUE], steps: [['go', 'elsterSeat', 24, 6], ['face', -1], ['hands', 'show', 'paper'], ['react', 'elster', [['hands', 'look', null], ['emote', '?'], ['wait', 1.6]]], ['wait', 2], ['hands', 'shrug', 'paper'], ['wait', 1.2]] },
    ],
  },

  // The hipster from marketing: beard, maté, the Sennheisers that smell of
  // hair gel (srv_found_stuff_2a). The green bottle is a hint, never proof.
  hipster: {
    share: 0.35,
    habits: [
      { name: 'laptop', w: 1.4, at: [562, 700], steps: t => [['hands', 'type', 'laptop'], ['wait', t.spell(6, 10)], ['hands', 'idle', 'can'], ['wait', 1]] },
      { name: 'beard', w: 1, steps: t => [['hands', 'scratch', null], ['wait', t.spell(1.5, 2.5)], ['hands', 'idle', 'can'], ['wait', 1]] },
      { name: 'nod_along', w: 1, steps: t => [['hands', 'nod', 'can'], ['wait', t.spell(4, 7)], ['hands', 'idle', 'can']] },
    ],
    signs: [
      { name: 'mate', round: 0, w: 1, steps: [['hands', 'drink', 'can'], ['wait', 1.2], ['hands', 'idle', 'can'], ['wait', 0.6]] },
      // the green bottle gone from the fridge (fm_mandy_smoothie, on the air today)
      { name: 'green_bottle', round: 0, w: 5, open: { heard: 'fm_mandy_smoothie' }, steps: [['hands', 'look', null], ['emote', 'sweat'], ['wait', 1.4]] },
    ],
    rituals: [
      { name: 'bag_check', at: [990, 1001], leaves: true, open: { answered: 'srv_found_stuff_2a' },
        steps: [['stand'], ['hands', 'inspect', 'bag'], ['wait', 1.6], ['hands', 'idle', null], ['wait', 0.6], ['hands', 'inspect', 'bag'], ['wait', 1.6], ['emote', '...'], ['wait', 1]] },
    ],
  },

  // The new intern: two cappuccinos drawn by mistake (cof_empty_2a), and
  // 'Okay, Boomer'.
  intern: {
    share: 0.35,
    signs: [
      { name: 'second_cup', w: 2, steps: [['hands', 'idle', 'mugs'], ['go', 'lenaSeat', 26, 6], ['face', -1], ['hands', 'show', 'mug'],
        ['react', 'lena', [['hands', 'drink', 'mug'], ['emote', 'heart'], ['wait', 1.4]]], ['wait', 1], ['hands', 'idle', 'mug'], ['wait', 0.6]] },
    ],
    habits: [
      { name: 'selfie', w: 1.2, at: [700, 800], place: 'og1Door', steps: t => [['go', 'og1Door', 16], ['face', -1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['emote', 'heart'], ['wait', 1]] },
      { name: 'one_ear', w: 1, at: [820, 960], steps: t => [['hands', 'phone', 'phone'], ['wait', t.spell(5, 8)], ['hands', 'write', 'paper']] },
    ],
    rituals: [
      // 'MAHLZEIT!' through the floor before noon (holger, mahlzeit): an eye roll
      { name: 'eye_roll', at: [690, 704], steps: [['hands', 'shrug', null], ['emote', '...'], ['wait', 1.6], ['hands', 'write', 'paper']] },
    ],
  },

  // The new man in controlling, also a Torben: lost at the machine, no soy
  // milk, vegan smoothies (cof_newbie_1, cof_newbie_2a, cof_newbie_2b).
  newbie: {
    share: 0.3,
    signs: [
      { name: 'soy_milk', round: 0, w: 2, steps: [['go', 'fridge', 10], ['face', -1], ['hands', 'reach', null], ['wait', 1.2], ['hands', 'look', null], ['wait', 1], ['hands', 'shrug', null], ['emote', '?'], ['wait', 1.4]] },
    ],
    habits: [
      { name: 'smoothie', w: 1.4, at: [494, 620], again: 600, steps: t => [['hands', 'drink', 'smoothie'], ['wait', 1.4], ['hands', 'idle', 'smoothie'], ['wait', t.spell(3, 5)], ['hands', 'type', null]] },
      { name: 'storno', w: 2, at: [780, 1000], again: 600, open: { given: ['cof_newbie_2b', 2, 'Witz'] }, steps: t => [['hands', 'write', 'paper'], ['wait', t.spell(3, 5)], ['emote', '...'], ['wait', 1], ['hands', 'type', null]] },
      // lost: Frau Elster points at the files without a word
      { name: 'ask_elster', w: 1, steps: [['go', 'elsterSeat', 24, 6], ['face', -1], ['emote', '?'], ['react', 'elster', [['hands', 'point', null], ['wait', 1.6]]], ['wait', 1.8],
        ['go', 'files', -18, 8], ['face', 1], ['hands', 'look', null], ['wait', 3]] },
    ],
  },

  // Frau R. Sonntag from accounts: E-52, everything switched off and on
  // twice, twelve thousand steps, a marble cake (cof_sonntag_1, cof_sonntag_2).
  sonntag: {
    share: 0.3,
    signs: [
      { name: 'e52', round: 1, steps: [['hands', 'point', null], ['emote', '?'], ['wait', 1], ['hands', 'push', null], ['wait', 0.6], ['hands', 'idle', null], ['wait', 0.6], ['hands', 'push', null], ['wait', 0.8]] },
      { name: 'off_on', round: 2, steps: [['hands', 'push', 'paper'], ['wait', 0.6], ['hands', 'idle', 'paper'], ['wait', 0.6], ['hands', 'push', 'paper'], ['wait', 1]] },
    ],
    rituals: [
      { name: 'steps', at: [748, 762], steps: [['go', 'og1Door', 30], ['go', 'meetingTable', 20, 8], ['go', 'og1Door', 30], ['hands', 'look', 'watch'], ['wait', 1.4], ['go', 'meetingTable', 20, 8], ['hands', 'look', 'watch'], ['wait', 1.2]] },
      { name: 'marble_cake', at: [470, 500], days: [FRI], open: { seen: ['cof_sonntag_2'] }, steps: [['hands', 'idle', 'cake'], ['go', 'itDoorIn', -8], ['face', 1], ['hands', 'reach', 'cake'], ['wait', 1.2], ['hands', 'idle', null], ['wait', 0.6]] },
      { name: 'signature', at: [470, 520], days: [MON], steps: [['go', 'board', 2, 27], ['face', -1], ['hands', 'write', 'pen'], ['wait', 2.5]] },
      // Thursday at two the birthday round at box K1 (lives/k1.js): her marble
      // cake up to the IT floor and onto the box, a piece once Holger has had
      // his two, and the plate back down with whatever is left on it
      { name: 'birthday', at: [830, 840], days: [THU], open: K1_OPEN, when: k1Stands,
        steps: t => [['hands', 'idle', 'loaf'], k1Off('sonntag'), ['face', -1], ['hands', 'reach', 'loaf'], ['wait', 1.2], t.cue('k1Cake'), ['hands', 'idle', null], ...t.waitFor(() => t.cued('k1Cut'), 10),
          ...t.onlyIf(() => t.cued('k1Cut'), [...t.waitFor(() => t.cued('k1Piece2'), 4), ['hands', 'reach', null], ['wait', 0.8], t.cue('k1Piece3'), ['hands', 'drink', 'marble'], ['wait', 1.2],
            ['hands', 'idle', 'marble'], ['wait', t.spell(2, 3)], ['hands', 'drink', 'marble'], ['wait', 1]]),
          ['hands', 'reach', null], ['wait', 0.8], ...K1_CUES.map(c => t.uncue(c)), ['hands', 'idle', 'plate'], ['wait', 0.6]] },
      // the koi fetched for a pond in accounts (srv_nach_kois, Gabi asked): one of the two with buckets
      { name: 'koi_buckets', at: [878, 905], open: { given: ['srv_nach_kois', 2, 'Eimern'] }, when: t => t.shows('koiBarrel'), steps: KOI_BUCKET(70, 2) },
    ],
    habits: [
      // the Junior Happiness Officer in his basket by the copier (sq_dog_found_2b): a treat
      { name: 'treat', w: 2, again: 240, open: { flag: 'path_dog_official' }, steps: [['go', 'dogBed', 14], ['face', -1], ['hands', 'reach', 'cookie'], ['wait', 1.4], ['emote', 'heart'], ['wait', 1]] },
    ],
  },

  // Funny Holger from accounts: creeps up, 'MAHLZEIT!!!', 'Hahaha, hast du
  // gezuckt!' (cof_silence_2a); first in the canteen.
  holger: {
    share: 0.3,
    signs: [
      { name: 'joke_sheet', round: 0, steps: t => [['hands', 'show', 'paper'], ['say', t.spell(2, 3)], ['hands', 'clap', null], ['wait', 1.2]] },
      { name: 'mahlzeit', round: 2, after: -1, steps: [['go', 'chantalSeat', 30, 6], ['face', -1], ['hands', 'tread', null], ['wait', 1.4], ['hands', 'yell', null], ['say', 1],
        ['react', 'chantal', [['emote', '!'], ['wait', 1.2]]], ['wait', 0.6], ['hands', 'clap', null], ['emote', 'note'], ['wait', 1.4], ['go', 'counter', 30, 6], ['face', -1], ['hands', 'idle', 'mug'], ['wait', 2]] },
      { name: 'markus', round: 3, steps: [['hands', 'yell', null], ['say', 1], ['react', 'markus', [['hands', 'cross', null], ['wait', 1.6]]], ['wait', 1.2], ['hands', 'idle', 'mug'], ['emote', '...'], ['wait', 1]] },
      { name: 'elster', round: 4, steps: [['hands', 'yell', null], ['say', 1], ['react', 'elster', [['emote', '!'], ['wait', 0.8], ['hands', 'cross', null], ['wait', 1.4]]], ['wait', 1.4], ['emote', 'sweat'], ['wait', 0.8]] },
    ],
    habits: [
      { name: 'quiet_mug', w: 1, at: [840, 980], steps: t => [['hands', 'drink', 'mug'], ['wait', 1.2], ['hands', 'idle', 'mug'], ['wait', t.spell(3, 5)]] },
      // 'Bitte nicht füttern, ist geregelt' (srv_nach_kois, nothing done): he feeds them anyway
      { name: 'koi_crumbs', w: 2, again: 240, at: [600, 960], open: { given: ['srv_nach_kois', 1, 'Zettel'] }, when: t => t.shows('koiBarrel'),
        steps: [['go', 'meetingTable', 70, 2], ['face', -1], ['hands', 'look', null], ['wait', 1], ['hands', 'reach', 'crumbs'], ['wait', 1.2], ['hands', 'idle', null], ['emote', 'note'], ['wait', 1.4]] },
    ],
    rituals: [
      { name: 'koi_buckets', at: [908, 935], open: { given: ['srv_nach_kois', 2, 'Eimern'] }, when: t => t.shows('koiBarrel'), steps: KOI_BUCKET(66, 10) },
      // Tuesday, a receipt for the sales printer's toner ('Toner gibt es bei
      // Frau Elster gegen Beleg', fm_ad_printer): over to her desk once she
      // is at it (not while she airs the IT floor), and there until she hands
      // him a cartridge (lives/elster.js), then to the printer with it
      { name: 'toner', at: [600, 624], days: [TUE], when: t => t.near('elster', 'elsterSeat'),
        steps: t => [['go', 'elsterSeat', 24, 6], ['face', -1], ['hands', 'show', 'paper'], ['wait', 1.2], ['hands', 'idle', 'paper'], ...t.waitFor(() => t.cued('tonerOut'), 9),
          ...t.onlyIf(() => t.cued('tonerOut'), [['hands', 'idle', 'toner'], ['emote', 'note'], ['wait', 0.8], ['go', 'markusPrinter', 10, 4], ['face', -1], ['hands', 'reach', 'toner'], ['wait', 2.2], ['hands', 'idle', null], ['wait', 0.8]]),
          ...t.onlyIf(() => !t.cued('tonerOut'), [['emote', '...'], ['wait', 1]])] },
      // Thursday at two the birthday round at box K1 (lives/k1.js): two pieces
      // of the marble cake, one straight after the other
      { name: 'birthday', at: [834, 844], days: [THU], open: K1_OPEN, when: k1Stands,
        steps: t => [k1Off('holger'), ['face', 1], ['hands', 'idle', null], ...t.waitFor(() => t.cued('k1Cut'), 12),
          ...t.onlyIf(() => t.cued('k1Cut'), [['hands', 'reach', null], ['wait', 0.8], t.cue('k1Piece1'), ['hands', 'drink', 'marble'], ['wait', 1], ['hands', 'idle', 'marble'], ['wait', 1.2], ['hands', 'drink', 'marble'], ['wait', 1],
            ['hands', 'reach', null], ['wait', 0.6], t.cue('k1Piece2'), ['hands', 'drink', 'marble'], ['wait', 1], ['hands', 'drink', 'marble'], ['wait', 0.8], ['emote', 'heart'], ['wait', 1.2]]),
          ...t.onlyIf(() => !t.cued('k1Cut'), [['hands', 'shrug', null], ['emote', '?'], ['wait', 1.2]])] },
    ],
  },

  // Bernd from sales: fish in the microwave, the milk duel, the coin, the
  // sugar baron, the donation list, the alpacas (cof_milk_*, cof_sugar_*,
  // cof_falle_spende, srv_bernd_1). Walked out after the betrayal (goneAfter).
  bernd: {
    share: 0.3,
    rituals: [
      // Thursday, called to Chantal's circle (lives/circle.js): 'Ein Kollege
      // aus dem Vertrieb hat geweint' - it was the air conditioning, he says,
      // and points at it
      { name: 'circle', at: [727, 766], days: [THU], when: t => t.cued('circle') && !t.cued('circleOver'),
        steps: t => [BERND_AT, ['face', -1], t.cue('circleBernd'), ['hands', 'look', null], ...t.waitFor(() => t.cued('praiseBernd'), 12), ...t.onlyIf(() => t.cued('praiseBernd'), [['hands', 'scratch', 'hanky'], ['emote', 'sweat'], ['wait', 2.2], ['hands', 'idle', 'hanky'], ['wait', 1]]),
          ...t.waitFor(() => t.cued('circleOver'), 6), ['hands', 'point', 'hanky'], ['emote', '...'], ['wait', 1.8]] },
    ],
    signs: [
      // two answer to the name since the dog got it (sq_dog_found_2a): somebody
      // of the IT floor calls it across the floor, and both turn round - the
      // one at the microwave with his fish and the one sitting in front of it
      // (sim/lives.js petWants has the dog there while he stands at it)
      { name: 'two_bernds', round: 1, p: 0.6, open: { seen: ['sq_dog_found_2a'] },
        steps: t => [['wait', 1.5], t.bubble(['kevin', 'markus', 'chantal'], '!'), ['wait', 0.7], ['face', 1], ['emote', '?'], t.bubble('dog', '?'), ['wait', 2.2], ['face', -1], ['wait', 0.6]] },
    ],
    habits: [
      { name: 'coin', w: 1.2, at: [498, 716], steps: t => [['hands', 'show', 'coin'], ['wait', 0.5], ['hands', 'point', 'coin'], ['wait', 0.4], ['hands', 'look', 'coin'], ['wait', t.spell(1, 2)], ['hands', 'look', 'paper']] },
      // heads or tails with Markus: Markus wins, as ever
      { name: 'coin_markus', w: 1, steps: [['go', 'markusSeat', 26, 6], ['face', -1], ['hands', 'show', 'coin'], ['say', 1.5], ['react', 'markus', [['hands', 'thumbs', null], ['wait', 1.4]]], ['wait', 1.6], ['hands', 'shrug', 'coin'], ['wait', 1.2]] },
      { name: 'donations', w: 2, again: 180, open: { answered: 'cof_falle_spende' }, steps: t => [['hands', 'idle', 'clipboard'], ['go', t.oneOf(['elsterSeat', 'lenaSeat']), 24, 6], ['face', -1], ['hands', 'show', 'clipboard'], ['say', 2], ['wait', 1.5]] },
      { name: 'alpacas', w: 2, at: [700, 860], again: 240, open: { given: ['srv_bernd_1', 1, 'mittrinken'] }, steps: t => [['hands', 'look', 'phone'], ['wait', t.spell(3, 5)], ['emote', 'heart'], ['wait', 1.4], ['hands', 'look', 'paper']] },
      { name: 'sugar', w: 2, again: 120, open: [{ answered: 'cof_sugar_2a' }, { answered: 'cof_sugar_2b' }, { answered: 'cof_sugar_2c' }], steps: t => [['hands', 'show', 'sugar'], ['wait', t.spell(2, 3)], ['emote', 'money'], ['wait', 1], ['hands', 'look', 'paper']] },
    ],
  },

  // Jürgen from sales: the mowing robot, the heat pump, the tablet with the
  // datasheets, 'Männers', the coffee for a colleague with sugar and no milk
  // (cof_juergen_*).
  juergen: {
    share: 0.3,
    signs: [
      { name: 'courier', round: 0, steps: [['go', 'markusPrinter', -40, 16], ['face', 1], ['hands', 'show', 'mug'], ['react', 'bernd', [['hands', 'drink', 'mug'], ['wait', 1.4]]], ['say', 2], ['wait', 1]] },
    ],
    habits: [
      { name: 'maenners', w: 1, at: [520, 620], steps: [['hands', 'wave', 'mug'], ['say', 1.4], ['wait', 1], ['hands', 'idle', 'mug']] },
      { name: 'robot', w: 1.6, open: { weather: ['rain'] }, place: 'og1Door', steps: t => [['go', 'og1Door', -16], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['hands', 'shrug', 'phone'], ['wait', 1.2]] },
      { name: 'datasheets', w: 1, steps: t => [['hands', 'show', 'tablet'], ['say', t.spell(3, 5)], ['wait', 1], ['hands', 'idle', 'mug']] },
      { name: 'pool', w: 2, again: 180, open: { answered: 'cof_juergen_2c' }, steps: [['hands', 'idle', 'clipboard'], ['go', 'markusSeat', 26, 6], ['face', -1], ['hands', 'show', 'clipboard'], ['say', 2], ['react', 'markus', [['hands', 'show', 'coin'], ['wait', 1.2]]], ['wait', 1.2]] },
    ],
    rituals: [
      // Thursday: the heat pump explained at Egon's workbench; Egon nods once
      { name: 'heat_pump', at: [780, 800], days: [THU], steps: t => [['go', 'workbench', 40, 6], ['face', -1], ['hands', 'show', 'tablet'], ['say', t.spell(4, 6)], ['react', 'egon', [['hands', 'nod', null], ['wait', 1.2]]], ['wait', 2]] },
    ],
  },

  // The head of logistics, who wept in Müller's office about the trucks
  // (srv_paywall_2c): the car park is his, and the post van waved in.
  logistics: {
    share: 0.35,
    habits: [
      { name: 'radio', w: 1.4, at: [440, 720], steps: t => [['hands', 'phoneup', 'phone'], ['wait', t.spell(3, 5)], ['emote', 'sweat'], ['wait', 1], ['hands', 'write', 'clipboard']] },
      { name: 'counting', w: 1.2, at: [780, 1000], steps: [['hands', 'point', 'clipboard'], ['wait', 0.6], ['hands', 'write', 'clipboard'], ['wait', 0.4], ['hands', 'point', 'clipboard'], ['wait', 0.6], ['hands', 'write', 'clipboard'], ['wait', 0.4], ['hands', 'point', 'clipboard'], ['wait', 1]] },
      { name: 'tired', w: 2, again: 120, open: { answered: 'srv_paywall_2c' }, steps: t => [['hands', 'scratch', null], ['wait', t.spell(2, 3)], ['emote', '...'], ['wait', 1], ['hands', 'write', 'clipboard']] },
    ],
    meets: [
      { name: 'wave_in', when: t => t.vanComing, again: 120, steps: [['hands', 'point', null], ['wait', 0.8], ['hands', 'wave', null], ['wait', 1.4], ['hands', 'wave', null], ['wait', 1], ['hands', 'write', 'clipboard']] },
    ],
    signs: [
      // at reception at ten past one: Gabi hands him a cup without a word
      { name: 'gabi_cup', round: 1, steps: [['react', 'gabi', [['hands', 'show', 'mug'], ['wait', 1.4]]], ['wait', 1.4], ['hands', 'drink', 'mug'], ['wait', 1.6], ['hands', 'idle', 'clipboard']] },
    ],
  },

  // The carpenter of the third floor's renovation, Monday to Thursday:
  // 'Echtholzfurnier, kein Karton!' (srv_cold_2a).
  carpenter: {
    share: 0.35,
    // Tuesdays at Egon's workbench (sim/guests.js): two knocks on its top, a
    // nod - real wood - and Egon, if he is there, nods back
    signs: [
      { name: 'real_wood', round: 0, after: 0, steps: [['hands', 'push', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.4], ['hands', 'push', null], ['wait', 0.8], ['hands', 'nod', null], ['wait', 0.6],
        ['react', 'egon', [['hands', 'nod', null], ['wait', 1.2]]], ['hands', 'idle', null], ['wait', 1.6]] },
    ],
    habits: [
      { name: 'splinter', w: 1, steps: t => [['hands', 'tinker', 'hammer'], ['wait', t.spell(2, 3)], ['hands', 'wave', null], ['emote', 'anger'], ['wait', 1.4], ['hands', 'tinker', null]] },
      { name: 'measure', w: 1.2, at: [486, 720], steps: t => [['hands', 'reach', 'ruler'], ['wait', t.spell(2, 3)], ['hands', 'write', 'pen'], ['wait', 1.4], ['hands', 'tinker', null]] },
      { name: 'knock', w: 1, steps: [['go', 'oldCopier', -26, 6], ['face', 1], ['hands', 'push', null], ['wait', 0.5], ['hands', 'idle', null], ['wait', 0.4], ['hands', 'push', null], ['wait', 0.8], ['hands', 'shrug', null], ['wait', 1.2]] },
    ],
    signs: [
      // at Egon's bench: knocked on, real wood, a nod; Egon nods back
      { name: 'real_wood', round: 0, steps: [['hands', 'push', 'hammer'], ['wait', 0.5], ['hands', 'idle', 'hammer'], ['wait', 0.4], ['hands', 'push', 'hammer'], ['wait', 0.8], ['hands', 'nod', 'hammer'],
        ['react', 'egon', [['hands', 'nod', null], ['wait', 1.2]]], ['wait', 1.4]] },
    ],
  },

  // ---------- from outside ----------

  // the courier: drums on Gabi's counter, scans what he brings; the
  // 'Rücksendung' cartons from 2018 (srv_sleep_2c)
  courier: {
    signs: [
      { name: 'drum', round: 0, w: 1, steps: t => [['hands', 'tinker', 'box'], ['wait', t.spell(1.5, 2.5)]] },
      // the label on the top carton, read with the hand scanner: it beeps, he looks, it beeps again
      { name: 'scan', round: 0, w: 2, steps: t => [['hands', 'point', 'scanner'], ['wait', 0.7], ['hands', 'look', 'scanner'], ['wait', t.spell(0.8, 1.4)], ['hands', 'point', 'scanner'], ['wait', 0.6], ['emote', 'note'], ['hands', 'idle', 'box'], ['wait', 0.8]] },
      { name: 'date', round: 0, w: 3, open: { seen: ['srv_sleep_2c'] }, steps: [['hands', 'inspect', 'box'], ['wait', 1.6], ['hands', 'scratch', null], ['emote', '?'], ['wait', 1.4], ['hands', 'idle', 'box']] },
      // Wednesday, Gabi's crossword day: asked for a word over the counter,
      // he scratches his head and has it (lives/gabi.js clue)
      { name: 'clue', round: 0, w: 12, days: [WED], open: { tier: 'known' }, steps: [['hands', 'scratch', null], ['emote', '?'], ['wait', 1.6], ['emote', 'idea'], ['say', 1.4], ['hands', 'idle', 'box'], ['wait', 0.8]] },
    ],
  },
  // the technician: the screwdriver, a donut against his low blood sugar, and
  // since the stuck lift (cof_elevator_2b) a look at its door before the stairs
  technician: {
    signs: [
      { name: 'donut', w: 1, steps: t => [['hands', 'idle', 'donut'], ['wait', 1], ['hands', 'drink', 'donut'], ['wait', 1.2], ['hands', 'idle', 'donut'], ['wait', t.spell(1, 2)]] },
      { name: 'lift_look', round: 0, w: 3, open: { seen: ['cof_elevator_2b'] }, steps: [['go', 'elevWait', 12], ['face', -1], ['hands', 'look', 'driver'], ['emote', '?'], ['wait', 1.6]] },
    ],
  },
  // the ISO auditor on Thursdays: everything put square; at the racks a quiet
  // moment after the cable or the tape (srv_rack_slip_2a, srv_cable_2a)
  auditor: {
    signs: [
      { name: 'square', after: 0, w: 1, steps: [['hands', 'reach', null], ['wait', 0.8], ['hands', 'push', null], ['wait', 0.8], ['hands', 'reach', null], ['wait', 0.6], ['emote', 'note'], ['wait', 1]] },
      { name: 'weep', w: 3, open: { seen: ['srv_rack_slip_2a', 'srv_cable_2a'] }, steps: [['go', 'racks', -22, 6], ['face', 1], ['hands', 'idle', 'clipboard'], ['emote', '...'], ['wait', 3]] },
    ],
  },
  // the consultant: a socket wanted for his phone; and, Kai-Uwe of Cloud-Force
  // since rep_markus_nemesis_1, once through the first floor behind Markus
  consultant: {
    signs: [
      { name: 'socket', round: 0, after: 0, steps: [['hands', 'look', 'cable'], ['go', 'waiting', 30], ['hands', 'reach', 'cable'], ['emote', '?'], ['wait', 1.6]] },
      { name: 'kai_uwe', round: 1, open: { seen: ['rep_markus_nemesis_1'] }, steps: [['go', 'markusSeat', -40, 6], ['face', 1], ['hands', 'look', 'laptop'], ['react', 'markus', [['hands', 'thumbs', null], ['wait', 1.2]]], ['wait', 2]] },
    ],
  },
  // the vendor's slide held out to Gabi, who has seen it; and sent on to
  // sales (rep_gabi_filler_good_1, answer 1: 'Schick ihn zu Markus'), up to
  // Markus after her, who pitches back while he pitches ('Der Vertriebler
  // nervt den Vertriebler', lives/markus.js vendor) until he gives up
  vendor: {
    signs: [
      { name: 'slide', steps: [['hands', 'show', 'folder'], ['react', 'gabi', [['hands', 'look', null], ['emote', '...'], ['wait', 1.4]]], ['wait', 1.6]] },
      { name: 'to_sales', round: 0, after: 1, w: 50, open: { given: ['rep_gabi_filler_good_1', 1, 'Markus'] },
        steps: t => [['go', 'markusSeat', 26, 6], ['face', -1], ['hands', 'show', 'folder'], ['say', 2], ...t.waitFor(() => t.cued('pitchBack'), 10),
          ...t.onlyIf(() => t.cued('pitchBack'), [['say', 1.6], ['hands', 'show', 'folder'], ['say', 1.4], ['emote', '?'], ['wait', 1.4], ['say', 1.2]]),
          ['hands', 'idle', 'folder'], ['emote', '...'], ['wait', 1], t.cue('vendorGives')] },
    ],
  },
  // Herr Kowalski, posing as in his brochure (cof_automat_2)
  kowalski: {
    signs: [
      { name: 'brochure', steps: [['hands', 'thumbs', null], ['wait', 1.6], ['hands', 'show', 'card'], ['wait', 1]] },
    ],
  },
  // the security firm: the torch into every corner; and the bag check at the
  // exit once Frau Elster has missed her copier paper (rep_elster_nemesis_2b)
  security: {
    signs: [
      { name: 'torch', after: 0, steps: [['hands', 'inspect', 'torch'], ['wait', 2], ['face', -1], ['wait', 1], ['hands', 'idle', null]] },
    ],
    rounds: [
      { name: 'exit_check', at: 978, open: { answered: 'rep_elster_nemesis_2b' }, stops: [['entrance', 10, 'inspect', 'torch', { dx: -18, dir: -1, emote: '...' }]] },
    ],
  },
  // the boss's son, twelve, on the bench (sq_wc_fall_3): the green can opened
  // and set down beside him, where it stays; the phone, the beat, the feet;
  // and 'Ey' to whoever of the IT comes by
  junior: {
    share: 0.45,
    rituals: [
      { name: 'can', at: [870, 1000], steps: t => [['hands', 'idle', 'can'], ['wait', 1.2], ['hands', 'drink', 'can'], ['wait', 1.4], ['hands', 'reach', 'can'], ['wait', 0.8], t.cue('sonCan'), ['hands', 'look', 'phone'], ['wait', 1]] },
    ],
    habits: [
      { name: 'beat', w: 1.4, again: 20, steps: t => [['hands', 'nod', 'phone'], ['wait', t.spell(3, 5)], ['emote', 'note'], ['hands', 'nod', 'phone'], ['wait', t.spell(2, 4)]] },
      { name: 'bored', w: 1, again: 30, steps: t => [['hands', 'lean', null], ['wait', t.spell(2, 4)], ['emote', '...'], ['wait', t.spell(2, 3)]] },
      { name: 'door', w: 1, again: 40, steps: t => [['hands', 'idle', null], ['face', 1], ['wait', 1], ['hands', 'look', 'watch'], ['wait', t.spell(1.4, 2)], ['hands', 'shrug', null], ['wait', 1.2]] },
    ],
    meets: [
      { name: 'ey', who: 'mueller', near: 70, again: 60, steps: [['hands', 'wave', null], ['say', 0.8], ['wait', 0.6]] },
      { name: 'egon', who: 'egon', near: 60, again: 120, steps: [['hands', 'look', null], ['emote', 'sweat'], ['wait', 1.6]] },
    ],
  },
  // the retired admin on Fridays: the rack slapped flat on its side, 'Gute Technik' (srv_found_stuff_2b)
  oldadmin: {
    signs: [
      { name: 'slap', after: 0, steps: [['hands', 'push', null], ['wait', 0.4], ['hands', 'idle', null], ['wait', 0.5], ['hands', 'push', null], ['say', 1], ['wait', 1], ['emote', 'heart'], ['wait', 1]] },
      // at the workbench Egon and he talk shop, each nodding (stage/EIGENLEBEN.md §8)
      { name: 'shop', after: 1, w: 1.5, steps: [['hands', 'nod', null], ['say', 1.4], ['react', 'egon', [['hands', 'nod', null], ['wait', 1.4], ['emote', '...'], ['wait', 0.8], ['hands', 'nod', null], ['wait', 1]]], ['wait', 1.6], ['hands', 'nod', null], ['wait', 1.2]] },
    ],
  },
  // Herr Blaschke of building management: two knocks on every cover, an ear
  // to the wall; after the marten report an ear to the vent (srv_marder_*)
  blaschke: {
    signs: [
      { name: 'knock', round: 0, after: 0, w: 1, steps: [['hands', 'point', 'clipboard'], ['wait', 0.4], ['hands', 'idle', 'clipboard'], ['wait', 0.3], ['hands', 'point', 'clipboard'], ['wait', 1], ['hands', 'lean', null], ['wait', 2], ['hands', 'idle', 'clipboard']] },
      { name: 'marten', round: 0, after: 0, w: 3, open: [{ flag: 'srv_marder_meldung' }, { seen: ['srv_marder_4'] }], steps: [['go', 'racks', -10, 6], ['face', 1], ['hands', 'look', null], ['emote', '?'], ['wait', 2], ['hands', 'idle', 'clipboard']] },
    ],
  },
  // the cleaner: humming over the mop; and since the floor polisher met rack
  // 5 (srv_loose_rack_2a), a wide way round the racks, and three bows
  cleaner: {
    signs: [
      { name: 'hum', w: 1, steps: [['emote', 'note'], ['hands', 'mop', null], ['wait', 1.6], ['hands', 'idle', 'bucket'], ['wait', 0.6]] },
      { name: 'bows', open: { seen: ['srv_loose_rack_2a'] }, steps: [['go', 'rackFront', 40, 8], ['face', -1], ['hands', 'nod', 'bucket'], ['wait', 0.8], ['hands', 'idle', 'bucket'], ['wait', 0.4],
        ['hands', 'nod', 'bucket'], ['wait', 0.8], ['hands', 'idle', 'bucket'], ['wait', 0.4], ['hands', 'nod', 'bucket'], ['wait', 1]] },
    ],
  },
};
