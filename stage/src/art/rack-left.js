// What the server room keeps of a scene until the evening or for days, where
// the scene left it. The scene (staging/acts-*.js) and the trace that stands
// after it (art/leftovers.js) both draw from here, so the picture does not
// jump when the scene closes. Plain data: the staging reads it too.

// Kevin's carton fort kicked over (srv_sleep_2a)
export const FORT_DOWN = [[662, 144], [692, 138], [712, 130]];
// the tape torn off the fibre, on the floor below rack 1 (srv_cable_2a)
export const TORN = { x: 540, y: 142 };
// the hammer's dent from the night with the raccoon (srv_raccoon_2a), and the cleaners'
// polisher against rack 5, as high as its housing (srv_loose_rack_2a)
export const BUMP = { x: 662, y: 84 }, KNOCK = { x: 662, y: 107 };
// the water bubble under the cooling pipe, taped or bowled (srv_leak_2a)
// (over rack 6, whose switch it drips into: srv_leak_1; it hung in the archive)
export const BUBBLE = { x: 701, y: 69 };
export const BOWL = { x: 701, y: 142 };
// the cooling unit's pipe it hangs from, its near end and the unit's riser
export const AC_PIPE = { x: 697, y: 64, to: 729 };
export const CUPS = [[704, 142], [716, 144]], CUPS_EACH = 10;
// the Titan-Master 9000 in rack 5, in all its colours (srv_consultant_fail_2b)
export const TITAN_IN = { x: 653, y: 112 };
// the cable art declared a no-go zone, or a work of art (srv_cable_spaghetti_2ab)
export const SHRINE = { x: 650, y: 138, w: 40 };
export const ART_SIGN = { x: 669, y: 114 };
// the rat at its place, named, or the traps set for it (srv_rat_cable_2a)
export const CISCO = { x: 672, y: 140, signY: 112 };
export const TRAPS = [[706, 141], [624, 142]];
// rack 5 as the cloud for the visitors, or closed for maintenance (srv_cloud_2a)
export const CLOUD_SIGN = { x: 669, y: 84 };
export const CLOUD_GLOW = { x: 651, y: 60, w: 36, h: 64 };
export const CLOUD_BEAT = { x: 660, y: 96, w: 16, h: 18 };
export const MAINT_SIGN = { x: 668, y: 92 };
// the second-hand car battery beside the UPS (srv_usv_beep_2a)
export const CAR_BATTERY = { x: 686, y: 141 };
// port 23 with its grave (srv_patch23_2c)
export const PANEL_AT = { x: 657, y: 86 };
// the honest makeshift under the drip: bucket and note (srv_falle_tape)
// (in its scene the drop hangs under the cooling pipe, which reaches as far as
// `pipe`; what is left of it falls from the ceiling: other things stand up there)
export const DRIP_AT = { x: 662, top: 71, pipe: 652, ceiling: 40 };
export const DRIP_BUCKET = { x: 662, y: 139 };
export const DRIP_NOTE = { x: 672, y: 102 };
// Kevin's computer in the rack under the switch (srv_kevin_eigenbau)
export const KEVIN_PC = { x: 657, y: 74 };
// the reconstruction of the four calls, by the racks (srv_nach_anruf_2)
export const CALL_MAP = { x: 660, y: 86, n: 2 };
// Kevin's four pages made a guide for the team, three days on rack 2's door
// (srv_nach_rollback)
export const GUIDE = { x: 570, y: 84, n: 2 };
// the leak over the core switch (boss_water_leak_1)
export const LEAK_BUCKET = { x: 657, y: 133 };
export const LEAK_DEAD = { x: 656 };
// the frost's water and what was done with it (boss_frost)
export const FROST_TRAIL = { x: 712, y: 137, w: 70 };
export const FROST_BUCKET = { x: 700, y: 140 };
export const FROST_GUTTER = { x: 714, y: 141, w: 40 };

// ---------- the day's disasters ----------
// the mining rig on the floor plate, burnt out, or the sprinklers' pool
// (srv_mining_2a)
export const RIG_AT = { x: 656, y: 140 };
export const SPRINKLED = { x: 640, y: 140, w: 170 };
// the overflowing bucket, its pool and the sign in it (srv_leak_2b)
export const SLIP = { bucket: { x: 691, y: 137 }, pool: { x: 698, y: 139, w: 104 }, sign: { x: 660, y: 143 } };
// the canteen's rice in the core switch, dead anyway (srv_leak_2c)
export const RICE = { dead: 686, bowl: { x: 704, y: 140 }, inRack: { x: 690, y: 118, w: 18 }, spilt: { x: 690, y: 141, w: 26 }, cols: ['#f4f4ef', '#e2dccb', '#ffffff'] };
// every fan of the house in a lane through the room (srv_gabi_tipp_2b)
export const FANS = { dysons: [[586, 142], [606, 139], [712, 142]], wind: { x: 650, y: 130, w: 130 } };
// the swollen UPS battery, wrapped in a roll of tape (boss_ups_battery)
export const UPS_BATTERY = { x: 658, y: 132 };
// the neon green energy drink through the ceiling onto a switch (call_egon)
export const NEON = { col: '#6dff4a', pool: '110,255,74', drip: { x: 716, y: 136 }, puddle: { x: 712, y: 137, w: 54 }, burnt: { x: 706, y: 96 } };
// the wet ceiling tile pulled, and the floor above it (call_egon)
export const TILE = { x: 714, w: 16 };
export const STAIN = { x: 214, y: 154, w: 40 };
// where the pieces of the burst pipes fly from (the scene), the rime along
// the wall, and the ice along the cooling unit's top (call_climate_emergency)
export const BURST = { x: 742, y: 92, floorY: 132, rime: { x: 640, y: 130, w: 118 }, ice: { x: 729, y: 74, w: 26 } };
// the main valve of the water cooling, on top of the cooling unit where its
// pipe goes up: the scene's jet comes from it, the tape goes round it, and
// the bang left the black on rack 6
// (call_egon_cooling_trap_1)
export const VALVE = { x: 741, y: 64, scorch: { x: 700, y: 108 } };
export const COOLANT = { x: 690, y: 138, w: 80 };
// the switch Kevin's miner melted (sq_phone_kevin_crypto)
export const MELT = { x: 664, y: 112 };
// the raccoon locked in, on the core switch (srv_raccoon_1)
export const COON_IN = { x: 576, y: 116 };

// ---------- the basement's rest ----------
// the old table with the handbook pulled from under its leg: it leans, and the
// monitor lies on the floor before it in its shards (srv_manual_2b [0])
export const TABLE_DOWN = { x: 654, y: 141, lean: 8, monitor: { x: 664, y: 141 }, shards: { x: 668, y: 130, floorY: 141 } };
// the delivery in four towers of five against the corridor's wall, the door
// to the stairs free, labelled and waiting (boss_delivery_block [0])
export const TOWERS = { at: [357, 407, 430, 493], y: 126, high: 5 };
// the bubble wrap Chantal popped half the afternoon, flat on the floor where
// she sat (call_chantal_breakdown_2a [0])
export const POPPED = { x: 606, y: 141 };
// lit over the first racks once the extinguishing gas has gone off,
// for the rest of the day (call_kevin_button_1 res_disaster)
export const GAS_SIGN = { x: 566, y: 62, text: 'GAS RELEASED\nKEEP OUT' };
