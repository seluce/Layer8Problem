// What the side quests leave behind (src/traces/marks.js), one line per
// story flag, every event read in full (German tree, 14.12.2026). The forms
// are the coffee and server pools' (see src/traces/lines/server.js).
export const MARKS_SIDEQUESTS = {
  // ---- the IT floor ----
  // the cancelled booking: the morning after, Phoenix's post-it on the
  // monitor ('Die Buchung war ABSICHT. - P.')
  path_phoenix_storno: { thing: 'phoenixNote', at: 'muellerSeat', after: true },
  // the merger saved with Kevin's cable: from its follow-up on, inflatable
  // flamingos and pallets of tinned sausage in the office, and they stay
  path_merger_success: { thing: 'mergerJunk', at: 'itDoorIn', after: true, keeps: true },
  // the parcel thrown at the wall: glass dust and scrap in the corner, where
  // Müller points when the boss asks for his trackpad
  path_package_glass: { thing: 'glassHeap', at: 'muellerSeat', fate: { sq_package_open_2c: { 0: 'evening' } } },
  // the fifty mouse pads that smell of a chemical accident, open in the
  // corner until the smell fills the office
  path_package_stink: { thing: 'stinkBox', at: 'muellerSeat' },
  // the cartridge pierced with the key: the black trail behind him on the
  // way to the store, for the rest of the day
  path_package_toner: { thing: 'tonerTrail', at: 'itdoor', after: true },
  // 'Plastik splittert. Das Display wird schwarz': until the PrintHub stands there
  path_printer_smash: { thing: 'smashedPrinter', at: 'printer' },
  // the magenta cartridge swapped and the empty one left by the printer;
  // somebody treads in it before the follow-up
  path_printer_swap: { thing: 'magentaCartridge', at: 'printer', fate: { sq_toner_2a: { 0: 'evening' } } },

  // ---- the other floors ----
  // the thermostat taped over; Egon stands before it, and in one answer he
  // pulls the tape off, in the other he makes a note of it
  path_temp_tape: { thing: 'thermoTape', at: 'cooling', fate: { sq_temp_2c: { 0: 'stays', 1: 'gone' } } },
  // the shelf dowelled properly: the drill dust at its foot until the
  // facility man has found the hole in the fire wall
  path_shelf_bauamt: { thing: 'drillDust', at: 'archiveShelves', fate: { sq_shelf_2b: { 0: 'evening' } } },
  // the warning post-it; the TÜV's red tape over it during its follow-up
  // (the boss tears the tape off in one answer, IKEA replaces the shelf in
  // another, so the tape is not kept)
  path_shelf_a38: { thing: 'shelfWarning', at: 'archiveShelves', fate: { sq_shelf_2c: { 1: 'stays' } } },
  // the cable ties: the safety officer lets them stand in both answers, and
  // nothing lasts longer than a makeshift
  path_shelf_iso: { thing: 'shelfTies', at: 'archiveShelves', keeps: true },
  // the corridor cordoned off from the biogas follow-up on, for the day
  path_bio_hazard: { thing: 'bioCordon', at: 'meetingTable', after: true },
  // the wasp let in through the window circles in the meeting room until
  // the follow-up 'Stunden später': locked in with the board it goes on till
  // the evening, swatted with a file it is gone
  path_wasp_chaos: { thing: 'waspCircles', at: 'meetingTable', fate: { sq_fresh_air_wasp: { 0: 'evening', 1: 'gone' } } },
  // the snippets of the forced shredder from its scene on (vacuumed in one
  // answer, swept by Kevin in another by the evening)
  path_shred_force: { thing: 'shredSnow', at: 'oldCopier', after: 'scene', fate: { sq_shredder_2b: { 0: 'gone', 1: 'evening' } } },
  // the sandwich bag on the reception counter until somebody has
  // it, or overnight
  path_delivery_leave: { thing: 'pastramiBag', at: 'receptionDesk', fate: { sq_wrong_delivery_2c: { 1: 'evening' } } },
  // Egon's heater in the hall, from its follow-up on: he has given the door
  // up, and the heater stays (unplugged in one answer, but standing)
  path_door_egon: { thing: 'siteHeater', at: 'waiting', after: true, keeps: true },

  // ---- third group ----
  // the stripped cake tray on the kitchen table until Müller comes back to it
  path_cake_crumb: { thing: 'cakeTrayEmpty', at: 'ktable', fate: { sq_cake_2b: { 0: 'evening', 1: 'evening' } } },
  // the measuring cable taped down along the corridor wall, until the
  // technician kneels before it
  path_cable_stuck: { thing: 'wallCableTape', at: 'ctrA', fate: { sq_loose_cable_2a: { 0: 'gone', 1: 'stays' } } },
  // the chair saved from the boss's skip, Paw Patrol stickers and all: both
  // answers bring it to his desk, and it stays his
  path_chair_new: { thing: 'pawStickers', at: 'muellerSeat', keeps: true },
  // FIT IM BETRIEB: the basket stands, untouched, until the stand with the
  // QR code has taken its place (sq_obstkorb_3, which plays that itself)
  sq_obstkorb_steht: { thing: 'fruitBasket', at: 'ktable', until: ['sq_obstkorb_3'] },
  // the cables under his desk screwed and tied, the poetry Egon stumbles on;
  // nobody undoes it
  path_cable_order: { thing: 'cableOrder', at: 'muellerSeat', keeps: true },
  // the extinguisher on the smouldering bin: the office white until the
  // boss comes in sneezing
  path_fire_extinguisher: { thing: 'officePowder', at: 'muellerSeat', fate: { sq_smoke_2a: { 0: 'evening' } } },
  // office 312's toaster under the powder until Egon finds it
  path_sq_ext_spray: { thing: 'toasterPowder', at: 'eastSeat1', fate: { sq_fire_ext_2b: { 0: 'evening', 1: 'evening' } } },

  // ---- stage pieces of their own (their openings: lines/scenes.js) ----
  // the sick colleague's sit-stand desk: stopped at 1.80 m with the plug
  // out, under the ceiling (Kevin's tower on it from the follow-up), or
  // halfway with the manual in the panel; the follow-up's answer has it
  // mended, or standing like that for the days after
  path_desk_unplug: { thing: 'riserHigh', at: 'eastSeat2', fate: { sq_desk_rise_2a: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  path_desk_sit: { thing: 'riserCeiling', at: 'eastSeat2', fate: { sq_desk_rise_2b: { 0: 'evening', 1: 'gone', 2: 'stays' } } },
  path_desk_heavy: { thing: 'riserHalf', at: 'eastSeat2', fate: { sq_desk_rise_2c: { 0: 'gone', 1: 'stays', 2: 'stays' } } },
  // the canteen's door to the courtyard: tied shut (the guide rail bent by
  // the follow-up), or its sensor taped over (the smokers locked out behind
  // the glass by the follow-up); one answer each opens it
  // again, and the ties outlast the other
  path_door_zip: { thing: 'patioTied', at: 'patioDoor', fate: { sq_drafty_door_2a: { 0: 'stays', 1: 'gone' } } },
  path_door_tape: { thing: 'sensorTaped', at: 'patioDoor', fate: { sq_drafty_door_2b: { 0: 'evening', 1: 'gone' } } },
  // the smile gate hacked: 'Die Tür springt auf und bleibt offen stehen',
  // in its maintenance mode, and it is still open when Müller comes past
  // again, whatever he does about its voice; somebody sees to it overnight
  path_smile_hack: { thing: 'gateOpen', at: 'menuBoard', dx: -34, fate: { sq_smile_gate_2b: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // the birthday cake on the counter, whole until the guards carry it off,
  // or with Müller's piece out of it for the day
  path_cake_panic: { thing: 'cakeWhole', at: 'receptionDesk', dx: 0, days: 0, fate: { sq_bday_2b: { 0: 'gone', 1: 'gone' } } },
  path_cake_reception: { thing: 'cakeCut', at: 'receptionDesk', dx: 0, days: 0, fate: { sq_bday_2a: { 0: 'evening', 1: 'evening' } } },
  // the mindfulness corner on the third floor: the multi-plug compromise,
  // which by its follow-up has become the floor's socket, and one answer
  // sends it all home; or the tidy fixture under zip ties, which stays
  path_licht_deal: { thing: 'cornerPlug', at: 'mindCorner', fate: { sq_lichterkette_2b: { 0: 'stays', 1: 'stays', 2: 'gone' } } },
  path_licht_sauber: { thing: 'cornerTidy', at: 'mindCorner', keeps: true },
  // B-OSS 1 for the day: blocked in by Müller's Corsa (until the boss writes
  // to have it moved), or taped up (until the auditor finds it); its owner
  // drives off by the next morning
  sq_parking_2_blocked: { thing: 'suvBlocked', at: 'parking', days: 0, fate: { sq_phone_parking_blocked: { end_ignore: 'evening' } } },
  sq_parking_2_taped: { thing: 'suvTaped', at: 'parking', days: 0, fate: { sq_phone_parking_taped: { end_respect: 'evening', end_egon: 'evening', end_fear: 'evening' } } },

  // ---- on people ----
  // the switch back in: Chantal carries the dead string of lights round for
  // the day, 'like a wounded animal'
  path_licht_hart: { who: 'chantal', carries: 'lights' },
  // the toner trap opened: blue rims at his ears, a few hours later still
  path_toner_explosion: { who: 'mueller', wears: 'tonerRims', fate: { sq_toner_trap_2a: { 0: 'evening', 1: 'evening' } } },
  // the trap left to Frau Elster: her face turquoise, 'permanent', and it
  // does not come off the next days either
  path_toner_dodge: { who: 'elster', wears: 'tonerFace', keeps: true, days: 2 },
  // the server room cooled to sixteen degrees: Gabi in a scarf at the
  // reception until her scene, and the cold stays until then
  path_temp_freeze: { who: 'gabi', wears: 'scarf', days: 4, fate: { sq_temp_2a: { 0: 'evening', 1: 'evening' } } },
  // the open window suffered in hat and scarf, the polar explorer the boss
  // laughs at
  path_window_suffer: { who: 'mueller', wears: 'polar', days: 4, fate: { sq_window_2b: { 0: 'evening' } } },
  // the extinguisher taken off the wall in the fire drill, still in his
  // hand when the boss names him fire warden (he puts it on the boss's desk)
  path_fire_marshal: { who: 'mueller', carries: 'extinguisher' },
  // the consultant's headphones pocketed: worn through the afternoon until
  // she stands at his desk
  path_kopfhoerer_behalten: { who: 'mueller', wears: 'headphones', fate: { sq_kopfhoerer_fund_2a: { 0: 'evening', 1: 'gone', 2: 'evening' } } },
  // the printer printing black on, its ink dripping: 'Bitte warten Sie auf
  // Rückruf ... Die schwarzen Seiten kommen weiter', until the callback
  path_service_cloud_wait: { thing: 'cloudPages', at: 'printer', days: 1, fate: { sq_service_cloud_2a: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // the orgone tray under the monitor: 'Der Monitor steht jetzt vier
  // Zentimeter höher'; it stays there
  orgone_desk: { thing: 'orgoneTray', at: 'muellerSeat', keeps: true },
  // the cake grabbed with the bare hand: cream on him for the day
  path_cake_sugar: { who: 'mueller', wears: 'cream', fate: { sq_cake_2a: { 0: 'evening', 1: 'evening' } } },
};
