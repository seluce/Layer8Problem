// Where what the third floor keeps of a scene stands, read by the scene's
// staging and by the trace it leaves (art/leftovers.js), so that the picture
// does not jump when the scene closes. Plain numbers, as it-left.js.

// purchasing's routers in tinfoil: Herr Aluhut's on the sill of the east
// window, behind his desk (call_aluhut), and two more from call_aluhut_folie
// on - beside it on the sill, and on top of the old copier. Off the desks:
// the toaster's powder lies on the first one's right end, and the second
// one rises
export const ROUTERS = [{ x: 578, y: 90, w: 14, h: 8 }, { x: 600, y: 90, w: 12, h: 7 }, { x: 712, y: 94, w: 12, h: 7 }];
// and where they hang once they are out of the foil, on brackets high on the
// wall over the window, away from the desks - and from the sit-stand desk,
// which can go up nearly to the ceiling (sq_alufolie_einkauf)
export const ROUTER_WALL = { xs: [575, 591, 607], y: 57 };
// the network cable taped across purchasing's floor, from the wall socket
// past both east desks (sq_alufolie_einkauf)
export const FLOOR_CABLE = { x: 540, y: 140, w: 150 };
// the colleague's note with Müller's password, on the left edge of her
// monitor from the next morning (call_lizenz_admin)
export const PASSWORD_NOTE = { x: 566, y: 101 };
// the yellow note with the root password on the first open-plan monitor
// (sq_zettel_monitor)
export const ROOT_NOTE = { x: 58, y: 96 };
// the hole where the network socket came out of the wall beside the second
// open-plan desk, its rubble on the floor (call_loose_contact_2a): over the
// floor pole whose cable it fed, and right of the ring light srv_reel leaves
// there
export const WALL_HOLE = { x: 172, y: 64, floorY: 130 };
// the three fan heaters under the west desks, each on a labelled strip of
// its own (sq_westfluegel_heizung); the third left of the bin under Bernd's
// desk
export const HEATERS = [44, 126, 205];
export const HEATER_Y = 134;
// the yellow cable along the renovation corner's ceiling, short of the bulb
// that hangs there (sq_phone_egon_cable)
export const EGON_CABLE = { x: 788, y: 50, len: 44 };
// the lava lamp left standing on the corridor floor beside the locked
// cabinet (sq_lichterkette_2b)
export const LAVA = { x: 381, y: 122 };
// the copier's four hundred pages: the stack on the floor left of it, the
// side tray a page at a time comes out of (call_plomp_tape)
export const PRINT_RUN = { x: 687, y: 126, tray: { x: 700, y: 106 } };
// Frau Meyer's power strip with the coffee in it, on the floor right of the
// heater and the fired colleague's box under her desk (call_meyer_1); the
// cord runs back under the desk
export const SCORCH = { x: 242, y: 132 };
