/**
 * The two windows a scene finds and the career keeps: the intranet, opened in
 * a panic with the boss in the doorway, and the noticeboard, read while the
 * coffee machine dawdles. Shut until then; from then on they stand in the side
 * panel and on the floor, whatever day or week it is (archive.doors).
 *
 * `option` and `count` are for backfillDoors() (engine_ui.js), which reads a
 * find out of archive.seenOptions. They describe the scene as it stands;
 * week-flow.test holds them against both trees, so a rewrite of either scene
 * fails there instead of quietly losing the find.
 */
export const DOORS = {
    intranet: { event: 'sq_boss_snoop',      option: 0, count: 3 },
    board:    { event: 'cof_bulletin_board', option: 2, count: 3 },
};

/**
 * How often a visit to its pool brings the scene of a window still shut.
 *
 * Drawn like any other scene, half of all careers had the noticeboard by day
 * 14 and the intranet by day 25, one in ten not before day 26 and 57 - too
 * late for windows that tell every day anew (8.5). At this share it is day 2
 * and day 4 for a curious player (npm run sim:coverage); whoever passes the
 * answer by meets the scene again in the next run.
 */
export const DOOR_CHANCE = 0.15;

/** The scene in this pool whose window the career has not found, or null. */
export const doorScene = (pool, found) =>
    pool.find(ev => Object.entries(DOORS).some(([door, d]) => d.event === ev.id && !found?.includes(door))) ?? null;
