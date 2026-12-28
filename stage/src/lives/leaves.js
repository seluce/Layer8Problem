import { HEAP, HEAP_NEAR, LEAP } from '../sim/leaves.js';

// The heap of leaves in October and November (sim/leaves.js): Egon sweeps it
// together in the morning, from either side along the front of the cars. On
// some days Lena jumps into it after lunch while Torben films, on others the
// cat or a gust is at it, and in the afternoon he does it all again.
// render/season.js draws what lies there.

const Y = HEAP.lane;
/** One side of the lane, in so many strokes: he stands behind the broom. */
const side = (t, name, [from, to], strokes) => {
  const dir = Math.sign(to - from), at = i => Math.round(from + (to - from) * i / strokes), back = 8 * dir;
  return Array.from({ length: strokes }, (_, i) => i + 1).flatMap(i => [t.straight(at(i - 1) - back + 4 * dir, Y), ['face', dir], ['hands', 'sweep', 'broom'], ['wait', t.spell(1.5, 2.3)], t.swept(name, at(i)), ['hands', 'idle', 'broom']]);
};
// out of the door and to the front at once: what is dug up or taped off by an
// answer lies further back
const there = t => [['hands', 'idle', 'broom'], ['go', 'entrance'], t.straight(538, 152)];

export const sweeps = t => [...there(t), ['face', 1], ['hands', 'look', 'broom'], ['wait', 1.4], ['emote', '...'], ['wait', 1.2],
  ...side(t, 'west', HEAP.west, 5), ['wait', 0.6],
  ...side(t, 'east', HEAP.east, 4), ['wait', 0.6],
  // done, and well done: a step back, and a nod at it
  t.straight(HEAP.x + 46, Y + 1), ['face', -1], ['emote', 'sweat'], ['wait', t.spell(2, 3)], ['hands', 'nod', 'broom'], ['wait', 1.6], ['hands', 'idle', 'broom'], ['go', 'entrance'], ['home']];

/** The second time he sees first what has become of it. */
export const sweepsAgain = t => [...there(t), t.straight(HEAP.x - 74, Y), ['face', 1], ['hands', 'look', 'broom'], ['wait', 1], ['emote', '!'], ['wait', 1.4], ['emote', 'anger'], ['wait', 1.6],
  ...side(t, 'west', HEAP_NEAR.west, 2), ...side(t, 'east', HEAP_NEAR.east, 2),
  // it lies there. And then one more comes down
  t.straight(HEAP.x + 40, Y + 1), ['face', -1], ['hands', 'nod', 'broom'], ['wait', 1.2], ['hands', 'idle', 'broom'], t.lastLeaf, ['wait', 3.8], ['emote', '...'], ['wait', 2.4], ['go', 'entrance'], ['home']];

/** Lena: a look round, a run-up, and in. */
export const leaps = t => [t.leapBegins, ['go', 'entrance'], ['at', HEAP.x - 82, Y + 1], ['face', 1], ['emote', '!'], ['wait', 0.8], ...t.waitFor(() => t.cued('leafFilm'), 6), t.leapBegins, ['hands', 'wave', null], ['wait', 1], ['hands', 'idle', null], ['wait', 0.4],
  ...t.onlyIf(() => t.leafHeap, [
    t.straight(HEAP.x - 30, Y - 3), t.takeOff, t.straight(HEAP.x - 5, HEAP.y + 1), ['wait', Math.max(0, LEAP.secs - 0.55)], t.burst('lena'), t.low('huddle'), t.cue('leafLeap'), ['hands', 'cheer', null], ['wait', 1.6], ['emote', 'heart'], ['wait', 1.8],
    t.leafIn('lena', 70), t.rise, ['hands', 'cheer', null], ['wait', 1.2], ['hands', 'idle', null], ['wait', 0.6]]),
  ['go', 'entrance'], ['home']];

/** Torben films it, and gets some of it himself. */
export const filmsLeap = t => [t.leapBegins, ['go', 'entrance'], ['at', HEAP.x + 52, Y + 1], ['face', -1], ['hands', 'phoneup', 'phone'], ['wait', 0.6], t.cue('leafFilm'), ...t.waitFor(() => t.cued('leafLeap'), 7),
  ...t.onlyIf(() => t.cued('leafLeap'), [['wait', 0.5], t.leafIn('torben', 40), ['wait', 1.2], ['hands', 'clap', null], ['wait', 1.4], ['emote', 'idea'], ['hands', 'show', 'phone'], ['wait', t.spell(2, 3)]]),
  ['hands', 'idle', null], ['go', 'entrance'], ['home']];

/** The line of the two in their files, on a day that is theirs. */
export const leapRitual = steps => ({ name: 'leaves', at: [783, 803], place: 'entrance', gathers: true, keeps: t => t.leapDay, when: t => t.leapDay, steps });
