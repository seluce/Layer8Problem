// What the basement keeps of a scene until the evening or for days, where the
// scene left it. The scene (staging/acts-*.js) and the trace that stands after
// it (art/leftovers.js, art/things.js) both draw from here, so the picture does
// not jump when the scene closes. Plain data: the staging reads it too.

// the old extinguisher holding the server room's door open (srv_extinguisher_2a)
export const STOPPER = { x: 515, y: 134 };
// the raccoons at the server room's door, and what Egon fed them (srv_raccoon_2b)
export const COONS = [459, 433, 406];
export const COON_Y = 141;
export const COON_CRUMBS = { x: 396, y: 143, w: 84 };
// the server room sealed off with what it holds (srv_raccoon_2c)
export const SEAL = { x: 528, y: 137, w: 24 };
export const SEAL_MESS = { x: 618, y: 140, w: 76, col: '120,84,40' };
// the lock in the server room's cut wall, struck or forced (srv_door_stuck_1,
// rep_egon_nemesis_2a), and the archive's (call_locked_in)
export const SERVER_LOCK = { x: 516, y: 92 };
export const ARCHIVE_LOCK = { x: 756, y: 92, side: 1 };
// the planks Egon nailed across the door, on the floor beside it
export const BEAM_DOWN = { x: 474, y: 121, w: 40 };
// the pane of the server room's door, out on the floor (boss_skynet_lock)
export const DOOR_PANE = { x: 526, y: 104 };
// the firemen's way into the archive (call_locked_in)
export const ARCHIVE_PANE = { x: 772, y: 100, floorY: 136, spread: 2, rows: 3 };
// the door kicked in from the corridor: its splinters inside, as dx, dy, w
// and colour from (KICKED.x, KICKED.y) (lunch_server_fire)
export const KICKED = { x: 527, y: 134 };
export const KICKED_BITS = [[0, 2, 3, 0], [4, 6, 2, 1], [7, 1, 4, 0], [10, 8, 1, 1], [12, 4, 3, 0], [15, 7, 2, 0], [17, 2, 2, 1], [20, 6, 4, 0], [22, 0, 1, 1], [25, 4, 2, 0], [27, 6, 3, 1], [30, 2, 2, 0], [33, 6, 1, 0], [6, 10, 5, 1]];
// and the window torn open beside the cooling unit
export const CELLAR_WINDOW = { x: 689 };
// the old switch, mounted on a shield in Egon's workshop (call_egon_switch)
export const TROPHY = { x: 124, y: 56 };
// the carton with Detlef's name on it, in the store (sq_bernd_schreibtisch)
export const NAMED_BOX = { x: 776, y: 128, text: ['DETLEF', 'DETLEF'] };
// the prints across the mopped corridor, beside Egon's sign (rep_egon_simple_bad_1)
export const PRINTS = { x: 330, y: 139, w: 84 };
export const WET_SIGN = { x: 384, y: 136 };

// ---------- the store's rest ----------
// the loaner left in the store, open on the crate by the ladder
// (call_update_mittag [2])
export const LOANER = { x: 866, y: 102 };
// the Billy shelf Müller put up at night beside the closed one
// (sq_shelf_2c [2])
export const BILLY = { x: 842, y: 139 };
