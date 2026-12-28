// Egon, the caretaker: the house's real ruler, a man of few words and fixed
// times ('fm_mandy_podcast': the firmest routine in the building). Tea from a
// flask, never the machine's coffee (meet_beamer_1, sq_raum_phoenix_2b); a
// telephone on the wall of the workshop, never one in his hand.
//
// What the steps are and what `open` asks: sim/lives.js and sim/unlock.js.
// Every name is a line under the picture, `life.egon.<name>` in the stage's
// words (text/de.js, text/en.js).
//
// His floor is the basement: the workshop (his chair at egonSeat, the
// workbench), the corridor with the fuse box, the server room behind the
// door, the archive at the end. The IT floor sees him on visits.

import { W } from '../sim/state.js';
import { sweeps, sweepsAgain } from './leaves.js';
import { pathY } from '../sim/snow.js';
import { EMPTIED } from '../sim/desk.js';
import { LADDER_IT } from '../sim/paperplane.js';

const sip = t => [['hands', 'drink', 'thermos'], ['wait', t.spell(1.8, 2.6)], ['hands', 'idle', 'thermos'], ['wait', t.spell(3, 6)]];

// what he comes up for, in fresh prints; and where the bucket stands: past the
// counter, where the last stroke ends
const MUD_IS_ENOUGH = 9;
export const BUCKET_AT = [386, 152];
const mudUp = t => {
  const [x, y] = BUCKET_AT, over = () => t.steppedOver('eg');
  return [['hands', 'idle', 'mopbucket'], ['go', 'receptionDesk'], ['at', x + 9, y - 1], ['face', -1], ['wait', 0.5], t.bucketDown('egon', 'mud', 'eg', x, y), ['hands', 'idle', 'mop'], ['wait', 0.4],
    ['go', 'waiting'], ['at', 508, 142], ['face', -1], t.mopUp('eg'), t.mopped,
    // done: both hands at the top of it, and an eye on the door
    ['at', x + 16, y - 6], ['face', 1], ['hands', 'idle', 'mop'], ['until', over, t.spell(9, 13)],
    ...t.onlyIf(over, [['emote', '!'], t.caught('eg'), ['wait', 1.2], ['emote', 'anger'], ['wait', 1.6], t.mopUp('eg', 6), ['at', x + 16, y - 6], ['face', 1], ['hands', 'idle', 'mop'], ['emote', '...'], ['wait', 1.6]]),
    ['at', x + 9, y - 1], ['face', -1], ['wait', 0.5], t.bucketUp, ['hands', 'idle', 'mopbucket'], ['go', 'workbench'], ['home']];
};

// from the door along the path in four pushes, each swung aside at its end
const PUSH_TO = [560, 584, 610, 638];
const shovel = t => [['go', 'entrance'], t.straight(534, 133), ['face', 1], ['hands', 'look', null], ['wait', 1.2], ['emote', '...'], ['wait', 1.2], ['hands', 'reach', null], ['wait', 0.6], ['hands', 'idle', 'snowshovel'], ['wait', 0.4],
  ...PUSH_TO.flatMap((x, i) => [t.straight(x, Math.round(pathY(x))), ['face', 1], ['hands', 'shovel', 'snowshovel'], ['wait', i === 2 ? 1.5 : 3], ['hands', 'idle', 'snowshovel'], ...(i === 2 ? [['emote', 'sweat'], ['wait', t.spell(2, 3)]] : [])]),
  // back over it, and the shovel stands by the door again
  ['wait', 0.6], ...PUSH_TO.slice(0, -1).reverse().map(x => t.straight(x, Math.round(pathY(x)))), t.straight(534, 133), ['face', 1], ['wait', 0.8], ['hands', 'idle', null], ['wait', t.spell(1.5, 2.5)], ['hands', 'nod', null], ['wait', 1], ['home']];

export default {
  id: 'egon',
  cup: 'thermos',
  refuses: ['phone'],
  share: 0.45,
  // aggro that high: his visits upstairs wait until it has come down
  holdVisits: { vals: { a: ['>=', 80] } },

  rituals: [
    // the workshop's breakfast, roll and flask: what breaks now waits
    { name: 'breakfast', at: [570, 600], place: 'egonSeat',
      steps: t => [['home'], ...sip(t), ['hands', 'drink', 'bread'], ['wait', 1.2], ['hands', 'idle', 'bread'], ['wait', t.spell(5, 8)],
        ['hands', 'drink', 'bread'], ['wait', 1.2], ['emote', 'note'], ['hands', 'idle', 'bread'], ['wait', t.spell(6, 10)], ...sip(t), ['hands', 'type', null]] },
    // at the canteen's door to the yard; the lighter needs four goes
    // (sq_janitor_talk). In the rain he stays in the doorway and shivers.
    // Not before 10:25: at 10:10 the IT floor's lamp is his (sim/life.js).
    // not on Fridays: the old admin comes at 10:36 (shop_talk)
    { name: 'smoke', at: [625, 658], days: [0, 1, 2, 3], place: 'patioDoor', steps: t => smoke(t) },
    { name: 'smoke_late', at: [870, 905], place: 'patioDoor', steps: t => smoke(t) },
    // his lunch is the house's: the sandwich on the roof's bench and the
    // crusts for the pigeons (sim/goings.js feed), not a ritual of his own
    // Monday's round with the clipboard: the fuse box, the cooling, the racks
    { name: 'check_round', at: [510, 570], days: [0], place: 'fuseBox',
      steps: t => [['go', 'fuseBox'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(3, 5)], ['hands', 'write', 'clipboard'], ['wait', 2],
        ['go', 'cooling'], ['face', 1], ['hands', 'look', 'clipboard'], ['wait', t.spell(3, 5)], ['hands', 'write', 'clipboard'], ['wait', 2],
        ['go', 'rackFront'], ['face', 1], ['hands', 'inspect', 'clipboard'], ['wait', t.spell(3, 5)], ['emote', '...'], ['hands', 'write', 'clipboard'], ['wait', 2], ['home']] },
    // Tuesdays and Thursdays Herr Blaschke of building management does the
    // fuse box (sim/guests.js): the two men of the building, arms folded.
    // Blaschke knocks twice and puts his ear to the wall (lives/guests.js),
    // Egon knocks twice back, and not a word (stage/EIGENLEBEN.md §8).
    // Should Blaschke not come, Egon has knocked on a cover the way he does.
    { name: 'blaschke', at: [486, 494], days: [1, 3], place: 'fuseBox', keeps: true,
      // Egon knocks the moment Blaschke stands there - his stop is nine stage
      // seconds - and Blaschke knocks back after it and puts his ear to the
      // wall (his sign `knock`; on a day he draws another he is not waited
      // for long). The waits end on the game's clock: his round is at 8:15
      // and up to eight minutes late
      steps: t => [['go', 'fuseBox'], ['at', 366, 124], ['face', 1], ['hands', 'cross', null], ['until', () => t.guestNear('blaschke', 'fuseBox') || t.time > 512, 900], ['wait', 0.6],
        ['hands', 'push', null], ['wait', 0.4], ['hands', 'cross', null], ['wait', 0.3], ['hands', 'push', null], ['wait', 0.8], ['hands', 'cross', null],
        ...t.waitFor(() => t.guestPose('blaschke', 'lean'), 3), ['wait', t.spell(2, 3)],
        ['face', -1], ['wait', 0.4], ['face', 1], ['wait', 0.4], ['face', -1], ['wait', 0.4], ['face', 1], ['emote', '...'], ['wait', 1.4], ['hands', 'idle', null], ['home']] },
    // Friday the week's lost and found goes up to Gabi in its box: the
    // umbrella waits with her, the bunch of forty keys goes back with him
    // (fm_notice_lost_found). Since she knew his song off the stray stick
    // (srv_fremder_stick_2c, 'Egons Lieblingslied') they hum it at each other.
    { name: 'box_to_gabi', at: [540, 568], days: [4], place: 'receptionDesk', keeps: true,
      steps: t => { const hum = t.given('srv_fremder_stick_2c') === 1;
        return [['go', 'workbench'], ['face', -1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'carry', 'box'], ['go', 'receptionDesk'], ['at', 462, 136], ['face', -1],
          // she answers the moment she is free: looks up while he lifts the
          // box onto the counter, reaches for it as he lets go
          ['until', () => t.there('gabi', 'gabiSeat') || t.time > 596, 900],
          ['react', 'gabi', [['hands', 'look', null], ['wait', 1.2], ['hands', 'reach', null], ['wait', 1.4], ['emote', hum ? 'note' : '!'], ['wait', 1.4]]],
          ['hands', 'carry', 'box'], ['wait', 1.4], ['hands', 'idle', null], ['wait', 1.4],
          ['hands', 'show', 'keyring'], ['wait', 1.2], ['emote', hum ? 'note' : '...'], ['wait', 1.2], ['hands', 'idle', null], ['home']]; } },
    // Fridays the old admin comes down (sim/guests.js, 10:36): first the racks,
    // then Egon's workbench, where the two talk shop and nod (stage/EIGENLEBEN.md §8)
    { name: 'shop_talk', at: [624, 640], days: [4], place: 'workbench', keeps: true,
      steps: t => [['go', 'workbench'], ['face', -1], ['hands', 'tinker', 'driver'], ['until', () => t.guestNear('oldadmin', 'workbench', 60) || t.time > 676, 900], ['wait', 0.8],
        ['face', 1], ['hands', 'idle', null], ['wait', 1.2], ['hands', 'nod', null], ['wait', t.spell(2, 3)], ['emote', '...'], ['wait', 1.2], ['hands', 'nod', null], ['wait', 1.6],
        ['hands', 'point', null], ['wait', 1], ['hands', 'nod', null], ['wait', 1.4], ['hands', 'idle', null], ['home']] },
    // Tuesdays the carpenter of the third floor comes down with a board
    // (sim/guests.js, 13:48): knocks on the bench, real wood, and nods
    // (lives/guests.js real_wood); Egon nods back
    { name: 'real_wood', at: [820, 834], days: [1], place: 'workbench', keeps: true,
      steps: t => [['go', 'workbench'], ['face', -1], ['hands', 'tinker', 'driver'], ['until', () => t.guestNear('carpenter', 'workbench', 60) || t.time > 862, 900], ['wait', 0.8],
        ['face', 1], ['hands', 'idle', null], ...t.waitFor(() => t.guestPose('carpenter', 'nod'), 4), ['wait', 0.5], ['hands', 'nod', null], ['wait', 1.4], ['hands', 'idle', null], ['wait', 1], ['home']] },
    // Thursdays Jürgen from sales explains his heat pump at the bench
    // (lives/guests.js heat_pump): arms folded, and one nod at the end of it
    { name: 'heat_pump', at: [852, 864], days: [3], place: 'workbench', keeps: true, awaits: ['juergen'],
      steps: t => [['go', 'workbench'], ['face', -1], ['hands', 'tinker', 'driver'], ['until', () => t.guestNear('juergen', 'workbench', 60) || t.time > 884, 900], ['wait', 0.8],
        ['face', 1], ['hands', 'cross', null], ['wait', t.spell(4, 6)], ['emote', '...'], ['wait', 1.6], ['hands', 'nod', null], ['wait', 1.4], ['hands', 'idle', null], ['home']] },
    // Wednesdays the IT floor's radiator, under the window: bled with the key,
    // a mug under the valve - 'Egon sagt, das ist Luft im System'
    // (fm_talk_radiator) - and turned down from Müller's five to two
    // (sq_window_2c: 'auf Anschlag gedrehte Heizkörper'). The day it is gone for
    // 'Wartungsarbeiten' (rep_egon_nemesis_1) he looks at the bare wall.
    { name: 'radiator', at: [540, 566], days: [2], where: 'og2', place: 'iwin', keeps: true, open: { tier: 'known' },
      steps: t => (t.shows('noRadiator')
        ? [['go', 'iwin'], ['at', 772, 126], ['face', 1], ['hands', 'cross', null], ['wait', t.spell(2, 3)], ['emote', '...'], ['wait', 1.4], ['hands', 'idle', null], ['home']]
        : [['go', 'iwin'], ['at', 798, 126], ['face', 1], t.low('kneel'), ['hands', 'tinker', 'key'], ['wait', t.spell(2.5, 3.5)], ['hands', 'show', 'mug'], ['wait', 2.4],
          ['hands', 'tinker', 'key'], ['wait', 1.2], t.rise, ['hands', 'reach', null], ['wait', 1.2], ['hands', 'idle', null], ['emote', '...'], ['wait', 1.2], ['home']]) },
    // the IT office's basket in the afternoon (sim/desk.js): into the bag with
    // it, and what lies beside it as well. At odds with Müller he has a look,
    // and it stays as it is ('Dein Eimer stand 2cm zu weit links',
    // rep_egon_simple_bad_2a)
    { name: 'basket', at: [EMPTIED.from, EMPTIED.to], where: 'og2', place: 'basket', when: t => t.toEmpty,
      steps: t => (t.binStrike
        ? [['go', 'basket'], ['face', 1], ['hands', 'look', null], ['wait', 1.6], ['hands', 'cross', null], ['wait', t.spell(1.6, 2.4)], ['emote', '...'], ['wait', 1.4], ['hands', 'idle', null], ['home']]
        : [['hands', 'idle', 'binbag'], ['go', 'basket'], ['face', 1], ['wait', 0.6],
          ...t.onlyIf(() => t.missed > 0, [['emote', '...'], ['wait', 0.8], t.low('crouch'), ['wait', 1], t.sweptUp, ['wait', 0.4], t.rise, ['wait', 0.3]]),
          ['hands', 'push', 'binbag'], ['wait', 1], t.emptied, ['wait', 0.6], ['hands', 'idle', 'binbag'], ['wait', 0.4], ['home']]) },
    // Thursday morning the archive's waste paper goes out of the front door
    // for the collection, with a puff, short of the cars
    { name: 'waste_paper', at: [500, 560], days: [3], place: 'archiveShelves',
      steps: t => [['go', 'archiveShelves'], ['face', 1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'carry', 'box'], ['go', 'entrance'], ['at', 588, 140],
        ['face', 1], ['hands', 'push', null], ['wait', 1], ['emote', 'sweat'], ['hands', 'idle', null], ['wait', t.spell(2, 4)], ['home']] },
    // the training room's chairs have stood empty under 'Projekt Phoenix' for
    // months: it is his midday rest (sq_raum_phoenix_2b). Answered there: not
    // on Wednesdays (1), not on Tuesdays and Thursdays (2), never again (0).
    { name: 'nap', at: [772, 800], place: 'trainingSeats',
      open: { seen: ['sq_raum_phoenix_2b'], not: { any: [{ given: ['sq_raum_phoenix_2b', 0] }, { given: ['sq_raum_phoenix_2b', 1], days: [2] }, { given: ['sq_raum_phoenix_2b', 2], days: [1, 3] }] } },
      steps: t => [['go', 'trainingSeats'], ['sit', -1], ['hands', 'look', 'paper'], ['wait', t.spell(3, 5)], ['hands', 'lean', 'paper'], ['emote', 'zzz'], ['wait', t.spell(12, 18)],
        ['emote', 'zzz'], ['wait', t.spell(8, 12)], ['hands', 'look', 'paper'], ['wait', 2], ['stand'], ['hands', 'idle', null], ['home']] },
  ],

  habits: [
    // after two days of snow (sim/snow.js): the shovel by the front door, and
    // a path to where the cars stand before the others come. What the blade
    // has passed is clear (sim/snowprints.js)
    { name: 'snow', at: [450, 600], again: 40, place: 'entrance', when: t => t.toShovel, steps: t => shovel(t) },
    // October and November (sim/leaves.js): what lies in front of the cars is
    // swept into a heap in the morning, and in the afternoon once more
    { name: 'leaves', at: [500, 690], again: 40, place: 'entrance', when: t => t.toSweep, steps: t => sweeps(t) },
    { name: 'leaves_again', at: [850, 925], again: 600, place: 'entrance', when: t => t.toSweepAgain, steps: t => sweepsAgain(t) },
    // the mast was hit and the lights went (sim/storm.js): he knew it would,
    // and goes to see which fuse it was
    { name: 'outage', again: 600, place: 'fuseBox', when: t => t.outage,
      steps: t => [['emote', '...'], ['go', 'fuseBox'], ['face', 1], ['hands', 'look', null], ['wait', 1.4], ['emote', '!'], ['wait', 1.2], ['hands', 'reach', null], ['wait', 1.6], t.mended,
        ['hands', 'idle', null], ['wait', 1], ['hands', 'cross', null], ['wait', t.spell(2, 3)], ['hands', 'nod', null], ['wait', 1.2], ['hands', 'idle', null], ['home']] },
    // a wet morning's mud in the reception (sim/tracks.js): up with the bucket
    // as soon as there is enough of it and he is free, the mop from the door
    // inwards, and then he leans on it and looks who is the first to walk
    // across. Again in the afternoon, for what has come in since.
    { name: 'mud', at: [498, 965], again: 110, place: 'waiting', when: t => t.mud('eg') > MUD_IS_ENOUGH, steps: t => mudUp(t) },
    // the bunch before every locked door: two wrong ones, the third fits
    { name: 'keys', again: 120, w: 1.4, place: 'serverDoor',
      steps: t => [['go', 'serverDoor'], ['face', 1], ['hands', 'show', 'keyring'], ['wait', 1.6], ['hands', 'push', 'keyring'], ['wait', 1], ['emote', '?'], ['wait', 1],
        ['hands', 'show', 'keyring'], ['wait', 1.2], ['hands', 'push', 'keyring'], ['wait', 1], ['emote', 'anger'], ['wait', 1], ['hands', 'push', 'keyring'], ['wait', 1.2], ['emote', '!'], ['wait', 1.4], ['hands', 'idle', null], ['home']] },
    // his rest: both hands at the top of the broom
    { name: 'broom', again: 90, w: 1.2, place: 'fuseBox', floor: 'ug',
      steps: t => [['go', 'fuseBox'], ['face', -1], ['hands', 'sweep', 'broom'], ['wait', t.spell(4, 7)], ['hands', 'idle', 'broom'], ['wait', t.spell(8, 14)], ['emote', '...'], ['wait', 2],
        ['hands', 'sweep', 'broom'], ['wait', t.spell(3, 5)], ['hands', 'idle', null], ['home']] },
    // the rack is not to be trusted: an ear to it, three seconds
    { name: 'listen', again: 120, w: 1, place: 'rackFront',
      steps: t => [['go', 'rackFront'], ['face', 1], ['hands', 'inspect', null], ['wait', 3], ['emote', '...'], ['wait', 1.6], ['hands', 'scratch'], ['wait', 1.6], ['home']] },
    // the corridor wiped in the morning, and he stands guard by it
    { name: 'mop', w: 1, at: [480, 700], place: 'og1Door',
      steps: t => [['go', 'og1Door'], ['face', -1], ['hands', 'mop', 'mop'], ['wait', t.spell(6, 10)], ['hands', 'idle', 'mop'], ['wait', t.spell(6, 10)], ['emote', '...'],
        ['hands', 'mop', 'mop'], ['wait', t.spell(3, 6)], ['hands', 'idle', null], ['home']] },
    // the plastic plant on the fourth floor gets its water all the same
    { name: 'plants', w: 0.8, at: [800, 990], place: 'og4Plant',
      steps: t => [['go', 'og4Plant'], ['face', 1], ['hands', 'reach', 'bucket'], ['wait', t.spell(3, 5)], ['hands', 'idle', 'bucket'], ['wait', 1.6], ['emote', 'note'], ['wait', 1.4], ['hands', 'idle', null], ['home']] },
    // electrics with the tips of his fingers, the arm at full stretch
    { name: 'fuse', w: 0.9, place: 'fuseBox', open: { tier: 'known' },
      steps: t => [['go', 'fuseBox'], ['face', 1], ['hands', 'look', null], ['wait', 2], ['hands', 'point', null], ['wait', 1.4], ['emote', 'sweat'], ['wait', 1.2], ['hands', 'reach', null], ['wait', 1.6], ['hands', 'idle', null], ['wait', 1.4], ['home']] },
    // what he picks up on his way goes into the box in the workshop
    { name: 'lost_found', w: 0.8, place: 'waiting', open: { tier: 'known' },
      steps: t => { const found = t.oneOf(['shoe', 'cassette', 'computermouse', 'key', 'toycar']);
        return [['go', 'waiting'], ['face', -1], ['hands', 'reach', null], ['wait', 1.4], ['hands', 'look', found], ['wait', 2], ['emote', '?'], ['hands', 'idle', found], ['go', 'workbench'], ['face', -1], ['hands', 'push', found], ['wait', 1], ['hands', 'idle', null], ['home']]; } },
    // a note in block capitals, at the workbench
    { name: 'note', w: 0.8, place: 'workbench', open: { tier: 'known' },
      steps: t => [['go', 'workbench'], ['face', -1], ['hands', 'write', 'paper'], ['wait', t.spell(5, 8)], ['hands', 'look', 'paper'], ['wait', 2], ['emote', '!'], ['hands', 'write', 'paper'], ['wait', 2], ['hands', 'idle', null], ['home']] },
    // Thursdays the canteen's chairs, one after the other, are pulled firm
    { name: 'chairs', w: 1.2, at: [540, 680], days: [3], place: 'canteenTable1', open: { tier: 'known' },
      steps: t => [['go', 'canteenTable1'], ['face', 1], ['hands', 'push', null], ['wait', 1.2], ['hands', 'tinker', null], ['wait', 1.4], ['go', 'canteenTable2'], ['face', 1], ['hands', 'push', null], ['wait', 1.2], ['hands', 'tinker', null], ['wait', 1.4], ['emote', 'note'], ['home']] },
    // the crossword, the pencil at his mouth
    { name: 'crossword', w: 1, place: 'egonSeat', open: { tier: 'familiar' },
      steps: t => [['home'], ['hands', 'look', 'paper'], ['wait', t.spell(5, 8)], ['emote', '?'], ['wait', 2], ['hands', 'write', 'paper'], ['wait', 1.6], ['hands', 'look', 'paper'], ['wait', t.spell(4, 6)], ['emote', 'idea'], ['hands', 'write', 'paper'], ['wait', 1.4], ['hands', 'type', null]] },
    // he reads the new cooling's display, scratches his head and presses two
    // buttons at random (rep_egon_filler_good_1)
    { name: 'display', w: 0.9, place: 'cooling', open: { seen: ['rep_egon_filler_good_1'] },
      steps: t => [['go', 'cooling'], ['face', 1], ['hands', 'look', null], ['wait', t.spell(3, 5)], ['hands', 'scratch', null], ['wait', 1.6], ['hands', 'push', null], ['wait', 0.6], ['hands', 'idle', null], ['wait', 0.4], ['hands', 'push', null], ['wait', 0.8], ['emote', '?'], ['wait', 1.4], ['home']] },
    // the boss's radar high: he stands to attention at the broom until it passes
    { name: 'attention', w: 1.6, place: 'fuseBox', floor: 'ug', open: { vals: { b: ['>=', 70] } },
      steps: t => [['go', 'fuseBox'], ['face', -1], ['hands', 'idle', 'broom'], ['wait', t.spell(10, 16)], ['emote', '...'], ['wait', 2], ['hands', 'idle', null], ['home']] },
  ],

  visits: [
    // the pipes behind the water cooler, with his bucket
    { name: 'pipes', w: 1.2, place: 'cooler',
      steps: t => [['hands', 'idle', 'bucket'], ['go', 'cooler'], ['face', 1], ['hands', 'tinker'], ['wait', t.spell(6, 10)], ['emote', '...'], ['home']] },
    // the kitchen's bin emptied
    { name: 'bin', w: 1, place: 'bin',
      steps: () => [['go', 'bin'], ['face', -1], ['hands', 'carry', 'box'], ['wait', 2], ['home']] },
    // the IT floor's rack, the same distrust as his own
    { name: 'it_rack', w: 0.7, place: 'pipe',
      steps: t => [['go', 'pipe'], ['face', 1], ['hands', 'inspect', null], ['wait', t.spell(4, 6)], ['emote', '...'], ['wait', 1.4], ['home']] },
    // the plant beside the server rack: it is plastic, he waters it. Hubert,
    // who is not, he passes with the can in hand (sim/hubert.js)
    { name: 'plastic', w: 1.6, place: 'plasticPlant',
      steps: t => [['hands', 'idle', 'wateringcan'], ...(t.hubertDry ? [['go', 'ficusPot'], ['face', 1], ['hands', 'look', 'wateringcan'], ['wait', 2.4], ['emote', '...'], ['wait', 1.4], ['hands', 'idle', 'wateringcan']] : []),
        ['go', 'plasticPlant'], ['face', 1], ['hands', 'inspect', 'wateringcan'], ['wait', t.spell(3, 5)], ['hands', 'nod', 'wateringcan'], ['emote', 'note'], ['wait', 1.4], ['home']] },
    // 'Montags grüßt er' (meet_beamer_1): in at the IT door, a nod, out
    { name: 'greet', w: 2, at: [480, 720], days: [0], place: 'itDoorIn', open: { tier: 'known' },
      steps: () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'nod', null], ['wait', 1.4], ['hands', 'idle', null], ['wait', 0.8], ['home']] },
    // laziness up: he stops in the IT door and shakes his head (rep_egon_story_1)
    { name: 'headshake', w: 1.4, place: 'itDoorIn', open: { vals: { l: ['>=', 70] } },
      steps: () => [['go', 'itDoorIn'], ['face', 1], ['hands', 'cross', null], ['wait', 1.6], ['face', -1], ['wait', 0.5], ['face', 1], ['wait', 0.5], ['face', -1], ['wait', 0.5], ['face', 1], ['emote', '...'], ['wait', 1.4], ['home']] },
    // cold between them: he mops right in front of the IT door
    { name: 'mop_it', w: 1.4, place: 'itDoorOut', open: { regard: 'cool' },
      steps: t => [['go', 'itDoorOut'], ['face', 1], ['hands', 'mop', 'mop'], ['wait', t.spell(8, 12)], ['hands', 'idle', 'mop'], ['wait', 2], ['emote', 'anger'], ['hands', 'mop', 'mop'], ['wait', 3], ['home']] },
    // war: he leans in the IT door and spoons his soup (rep_egon_nemesis_1)
    { name: 'soup', w: 2, place: 'itDoorIn', open: { regard: 'hostile', seen: ['rep_egon_nemesis_1'] },
      steps: t => [['go', 'itDoorIn'], ['face', 1], ['hands', 'idle', 'bowl'], ['wait', 1.4], ['hands', 'drink', 'bowl'], ['wait', 1.2], ['hands', 'idle', 'bowl'], ['wait', t.spell(4, 6)], ['hands', 'drink', 'bowl'], ['wait', 1.2], ['emote', '...'], ['hands', 'idle', 'bowl'], ['wait', t.spell(4, 6)], ['home']] },
    // after his story (ach_keymaster): a look at the master key on its nail
    { name: 'master_key', w: 1.6, place: 'behind', open: { badge: 'ach_keymaster' },
      steps: () => [['go', 'behind'], ['face', 1], ['hands', 'look', null], ['wait', 2.4], ['hands', 'nod', null], ['wait', 1.2], ['hands', 'idle', null], ['home']] },
  ],
};

function smoke(t) {
  const rain = t.wet;
  // the courtyard door tied shut or its sensor taped over (sim/broken.js):
  // he has given that door up, and smokes at the front one
  const door = t.out?.('patio') ? 'entrance' : 'patioDoor';
  return [['go', door], ['face', 1], ['hands', 'tinker', 'cigarette'], ['wait', 0.8], ['emote', '...'], ['wait', 0.8], ['hands', 'tinker', 'cigarette'], ['wait', 0.8], ['emote', 'anger'], ['wait', 0.8],
    ['hands', 'tinker', 'cigarette'], ['wait', 0.9], ['hands', 'drink', 'cigarette'], ['wait', 1.4], ['hands', rain ? 'shiver' : 'idle', 'cigarette'], ['wait', t.spell(6, 10)],
    ['hands', 'drink', 'cigarette'], ['wait', 1.2], ['hands', rain ? 'shiver' : 'idle', 'cigarette'], ['wait', t.spell(5, 9)], ['hands', 'drink', 'cigarette'], ['wait', 1], ['hands', 'idle', null], ['home']];
}

// ---------- the corridor lamp on the IT floor, as a week ----------
// On the recorded days he fixes it every morning at 10:10 (sim/life.js
// ROUTINE) and it flickers again from 15:05. In the game it takes him the
// week: on Monday he looks up at it, on Tuesday it goes into his book, on
// Wednesday the ladder leans against the wall, on Thursday he fixes it and
// it stays fixed, and on Friday it flickers again and he nods at it. The
// floor's own step words (sim/life.js nextStep), run in place of the
// routine's line by sim/lives.js lifeRoutine; `t` are the lives' tools.
/** Where the ladder leans from Wednesday until he climbs it: against the
 *  wall between the noticeboard and the copier (render/live.js draws it). */
export const LEAN = { x: 393, y: 121, top: 92 };
const toLamp = [['stairsOut'], ['go', 'ladder'], ['face', 1]];
const back = [['pose', 'idle', null], ['go', 'stairs'], ['stairsIn']];
const forThePlane = t => [['go', [LADDER_IT.x, LADDER_IT.y + 1]], ['face', -1], t.ladderInIT(true), ['pose', 'push', null], ['wait', 0.8],
  ['note', 'routine.egon.lamp_plane', 2], ['lift', LADDER_IT.up], t.bubble('kevin', '!'), ['pose', 'reach'], ['wait', 1.8], ['pose', 'idle'], ['wait', 0.6], ['pose', 'reach'], ['wait', 1.8],
  ['pose', 'idle'], ['emote', '...', 1.6], ['wait', 1.4], ['lift', 0], t.ladderInIT(false), ['prop', 'ladder']];
export const LAMP_WEEK = {
  egon: { at: 610, name: 'lamp', days: [
    // Monday: it flickers, and he looks up
    () => [...toLamp, ['pose', 'look'], ['note', 'routine.egon.lamp_look', 2], ['wait', 3], ['emote', '?', 1.5], ['wait', 2], ...back],
    // Tuesday: into the book with it
    () => [...toLamp, ['pose', 'look', 'clipboard'], ['wait', 1.6], ['pose', 'write', 'clipboard'], ['note', 'routine.egon.lamp_note', 2], ['wait', 3.5], ['emote', '...', 1.2], ['wait', 1], ...back],
    // Wednesday: the ladder, for tomorrow. Up here with it anyway, he tries for
    // Kevin's paper plane in the IT office's lamp first (sim/paperplane.js)
    t => [['stairsOut'], ['prop', 'ladder'], ...(t.planeUp ? forThePlane(t) : []), ['go', [LEAN.x + 12, LEAN.y + 4]], ['face', -1], ['pose', 'push', 'ladder'], ['wait', 1], t.cue('ladderLeans'), ['prop', null],
      ['note', 'routine.egon.lamp_ladder', 2], ['pose', 'idle'], ['wait', 1.5], ['emote', 'note', 1.2], ...back],
    // Thursday: up the ladder that has waited since yesterday, and it stays fixed
    t => [['stairsOut'], ['go', [LEAN.x + 12, LEAN.y + 4]], ['face', -1], ['pose', 'push'], ['wait', 0.8], t.uncue('ladderLeans'), ['do', () => { W.ladder = true; }],
      ['note', 'routine.egon.lamp_climbs', 2], ['go', 'ladder'], ['face', 1], ['lift', 13], ['pose', 'reach'], ['wait', 7],
      ['do', () => { W.flicker = false; W.flickOn = 1; W.flickerBack = true; }], ['emote', 'idea', 1.5], ['pose', 'thumbs'], ['wait', 1.5], ['lift', 0],
      ['do', () => { W.ladder = false; }], ['note', 'routine.egon.lamp_fixed', 1], ...back],
    // Friday: it flickers again
    () => [...toLamp, ['pose', 'look'], ['wait', 2.4], ['note', 'routine.egon.lamp_again', 2], ['pose', 'nod'], ['emote', 'note', 1.6], ['wait', 2], ...back],
  ] },
};
/** What stands on the IT floor before anybody comes, for the week's line
 *  (src/embed.js startDay): on Thursday the ladder still leans there. */
export const LAMP_MORNING = { egon: { 3: ['ladderLeans'] } };
