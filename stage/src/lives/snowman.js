import { MAN } from '../sim/snow.js';

// The snowman of the lunch break (sim/snow.js says on which days there is
// snow enough, and which of the three he is): Lena rolls the first ball along
// the front of the cars, Torben the second from the other side and calls it a
// minimum viable product. Each has a ritual of their own, and they wait for
// each other by how far he has got; whoever does not find the other there
// goes on alone. If a scene takes them both away, he is finished by the time
// anybody looks again (stepSnow). render/snow.js draws him and the ball that
// is being rolled.

/** Where the two stand by him, and where each ball begins its way. */
export const MAKERS = { lena: { x: MAN.x - 18, from: MAN.x - 62 }, torben: { x: MAN.x + 18, from: MAN.x + 62 } };
const Y = MAN.y - 1;
const roll = (t, id) => {
  const m = MAKERS[id], dir = Math.sign(m.x - m.from);
  return [['at', m.from, Y], ['face', dir], t.low('kneel'), ['hands', 'reach', null], ['wait', 1.6], t.rise, t.cue(`roll_${id}`), ['hands', 'push', 'snowball'], ['wait', 0.3], t.straight(m.x, Y), ['face', dir], ['wait', 0.4], t.uncue(`roll_${id}`), ['hands', 'idle', null]];
};
/** Down for a handful, and up with it: his step `n`, if nobody else did it. */
const add = (t, n, hands, wait) => t.onlyIf(() => !t.manAt(n), [t.low('kneel'), ['hands', 'reach', null], ['wait', 1.5], t.rise, ['hands', ...hands], ['wait', wait], t.build(n), ['hands', 'idle', null], ['wait', 0.6]]);

export const buildsWithLena = t => [t.manBegins, ['go', 'parkingTwo'], ...roll(t, 'lena'), t.build(1), ['emote', 'note'], ['wait', 0.8],
  ...t.waitFor(() => t.manAt(2), 8), ...add(t, 2, ['push', null], 1), ...add(t, 3, ['reach', null], 1.2),
  ...t.waitFor(() => t.manAt(4), 6), ...add(t, 4, ['point', null], 1.6),
  // what he wears: whatever the two of them have found
  ...add(t, 5, ['reach', null], 1.6), ['emote', 'heart'], ['wait', 0.8], ['face', 1], ['hands', 'selfie', 'phone'], ['wait', t.spell(2, 3)], ['home']];

export const buildsWithTorben = t => [t.manBegins, ['go', 'parkingTwo'], ['at', MAKERS.torben.from, Y], ['face', -1], ['hands', 'look', null], ...t.waitFor(() => t.manAt(1), 10), ...add(t, 1, ['push', null], 1),
  ...roll(t, 'torben'), t.build(2), ['emote', 'idea'], ['wait', 1],
  ...t.waitFor(() => t.manAt(3), 6), ...add(t, 3, ['reach', null], 1.2), ...add(t, 4, ['point', null], 1.6), ['hands', 'nod', null],
  ...t.waitFor(() => t.manAt(5), 6), ...add(t, 5, ['reach', null], 1.6), ['hands', 'clap', null], ['wait', 1.4], ['emote', 'heart'], ['hands', 'thumbs', null], ['wait', 1.2], ['home']];

/** The line of the two in their files: every day there is snow for him. */
export const snowmanRitual = steps => ({ name: 'snowman', at: [MAN.asks, MAN.asks + 20], place: 'parkingTwo', gathers: true, keeps: t => t.manDay, when: t => t.manDay, steps });
