// What the server pool's decisions leave behind (src/traces/marks.js), one
// line per story flag, every event read in full (German tree, 14.12.2026).
// `thing` is drawn at the place `at` (art/things.js); `rack` counts the
// basement's racks from the door, 1 to 6, and a text's rack 7 is the last.
// `who` is a person, with what they `wears` or `carries`: on the day of the
// answer only, unless `days` says otherwise or `later` names the thing that
// stands on the mornings after. `keeps`: it stays after the follow-up's
// scene, up to `days` mornings.
export const MARKS_SERVER = {
  // half a roll of tape round the broken fibre: the auditor taps the lump
  path_cable_fix: { thing: 'tapeLump', at: 'racks', rack: 1, keeps: true, fate: { srv_cable_2a: { 1: 'gone' } } },
  // the extinguisher's valve stuck: half the server room under white powder
  path_ext_trap: { thing: 'powder', at: 'racks', fate: { srv_extinguisher_2b: { 1: 'evening' } } },
  // the hammer missed the raccoon and hit rack 2
  path_raccoon_fight: { thing: 'dent', at: 'racks', rack: 2, keeps: true, fate: { srv_raccoon_2a: { 2: 'gone' } } },
  // the door shut on the raccoon: it sits on the core switch and gnaws till
  // the follow-up finds what it did there (srv_raccoon_2c)
  path_raccoon_ignore: { thing: 'coonLocked', at: 'racks', rack: 2 },
  // the hard drives smashed on the floor and left there for Egon
  path_hdd_hammer: { thing: 'shards', at: 'rackFront', fate: { srv_hdd_destroy_2b: { 1: 'evening' } } },
  // fed with a donut, the rat sits at rack 4 again
  path_rat_feed: { thing: 'rat', at: 'racks', rack: 4, fate: { srv_rat_2b: { 0: 'stays', 1: 'gone' } } },
  // the slushie machine hidden in the last rack still drips: the red pool
  // under it, and the first ants of the follow-up's thousands
  path_red_taste: { thing: 'slush', at: 'racks', rack: 6 },
  // rack 5 tied to rack 4 with cable ties
  path_rack_zip: { thing: 'ties', at: 'racks', rack: 4, fate: { srv_loose_rack_2b: { 0: 'gone', 1: 'stays', 2: 'stays' } } },
  // the headphones found in the server room, worn down the corridor; his
  // now, so worn every day until their owner stops him
  found_headphones_2: { who: 'mueller', wears: 'headphones', days: 4, fate: { srv_found_stuff_2a: { 0: 'stays', 1: 'gone', 2: 'stays' } } },
  // the old extinguisher taken along, heavy against the shin, and put down
  // by his desk for the night until it goes down the corridor
  path_ext_loot: { who: 'mueller', carries: 'extinguisher', later: { thing: 'extinguisher', at: 'muellerSeat', dx: -16 } },
  // noise-cancelling against the beeping UPS, every day it goes on beeping,
  // until Gabi looks at them
  path_usv_ignore: { who: 'mueller', wears: 'headphones', days: 4, fate: { srv_usv_beep_2c: { 0: 'gone', 1: 'gone', 2: 'stays' } } },
  // the cardboard fort at the end of the row, left standing 'for future
  // emergencies'; Kevin's sign on it once he has found it
  path_sleep_fort: { thing: 'fort', at: 'racks', rack: 6, keeps: true, fate: { srv_sleep_2a: { 1: 'gone' } } },
  // the same cartons with RETURN slips on them, until the courier comes
  path_sleep_label: { thing: 'returns', at: 'racks', rack: 6 },
  // the extinguisher audited, polished, the checklists round it, until
  // Dr. Wichtig has seen them
  path_ext_audit: { thing: 'audit', at: 'racks', rack: 3 },
  // the fibre bundle behind rack 3 taped to its side, until the glue melts
  path_cable_tape: { thing: 'cableTape', at: 'racks', rack: 3, fate: { srv_cable_mess_2a: { 0: 'evening', 2: 'stays' } } },
  // the smiley in the dust of the backup server
  srv_dust_2b: { thing: 'dustSmiley', at: 'racks', rack: 5, keeps: true, fate: { srv_dust_disaster_2b: { 1: 'gone' } } },
  // the switch's cables tied into one bundle or untangled one by one: the
  // morning after only the flag is known, so one look for both answers, and
  // the head of IT has declared it a museum piece
  path_cable_tidy: { thing: 'tidyCables', at: 'racks', rack: 4, keeps: true },
  // ketchup for thermal paste on rack 3: red, then a crust (srv_wlp_2), then
  // as if it had bled (srv_wlp_3), which is where it ends; the call about the
  // smell in the ventilation does not
  srv_wlp_ketchup: { thing: 'ketchup', at: 'racks', rack: 3, until: ['srv_wlp_3'], fate: { srv_wlp_3: { 2: 'evening' } } },
  // bowls of ice in a rack, sweating, until the meltwater spreads
  path_ac_ice: { thing: 'iceBowls', at: 'racks', rack: 4, fate: { srv_ac_failure_2c: { 0: 'evening', 2: 'evening' } } },
  // the founder's hatch behind rack 1 wrenched open, until Müller crawls in
  path_legacy_open: { thing: 'hatch', at: 'racks', rack: 1, fate: { srv_legacy_2: { 0: 'evening', 1: 'evening' } } },
  // the acid under the UPS in rack 5 (the house draws none of its own; the
  // last rack's foot is the slush's) frozen white, until Egon sweeps it up
  path_acid_freeze: { thing: 'acidLump', at: 'racks', rack: 5 },
  // or cardboard on it, eaten through, until it drips again
  path_acid_cardboard: { thing: 'acidCardboard', at: 'racks', rack: 5, fate: { srv_acid_2b: { 1: 'evening' } } },
  // the Windows 95 manual holding rack 2 up, pressed into a brick
  path_rack_manual: { thing: 'manualBrick', at: 'racks', rack: 2, keeps: true },
  // rack 2 lassoed to the heating pipe with a LAN cable, until the auditor
  path_rack_cable: { thing: 'lasso', at: 'racks', rack: 2, fate: { srv_rack_slip_2a: { 0: 'stays', 1: 'stays' } } },
  // the screws left on the grating, until Egon steps on one
  path_screws_ignore: { thing: 'screws', at: 'rackFront', dx: -70 },
  // Egon's fan from 1987: the answer only sends him off for it, the
  // follow-up finds it running, and it stays. By the door, where the whole
  // corridor hears it, and not in front of the cooling unit, whose dials
  // carry the electrician's note
  path_klima_egon: { thing: 'bigFan', at: 'racks', rack: 1, keeps: true, after: true },
  // the canteen's extinguisher by the first rack, inventory number and all
  path_exting_gift: { thing: 'canteenExtinguisher', at: 'racks', rack: 1, dx: -8, keeps: true, fate: { srv_egon_deal_2a: { 0: 'evening' } } },
  // the gnawed patch cable taken up to Müller's desk
  path_patch_neu: { thing: 'gnawedCable', at: 'muellerSeat' },
  // the marten's heap on rack 5 from the morning after, a nest by the next,
  // until the fan in the duct stops (srv_marder_3)
  srv_marder_ignoriert: { thing: 'nestPile', at: 'racks', rack: 5, from: 1, until: ['srv_marder_3'], fate: { srv_marder_3: { 1: 'evening', 2: 'stays' } } },
  // --- the door, the people, the yard ---
  // the door leaf broken from inside: its splinters across the corridor
  path_cold_break: { thing: 'splinters', at: 'serverDoor', dx: -40 },
  // the door wedged open with a chair, until the data protection officer
  path_ac_door: { thing: 'wedgeChair', at: 'serverDoor', dx: -27, fate: { srv_ac_failure_2a: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // the alarm by the door smashed, the wall with it, until Egon sees it
  path_alarm_smashed: { thing: 'smashedAlarm', at: 'racks', rack: 1, dx: -14, fate: { srv_alarm_stuck_2: { 0: 'stays', 1: 'stays', 2: 'stays' } } },
  // the car jack Egon brought for rack 2, left under it
  path_rack_hold: { thing: 'carJack', at: 'racks', rack: 2, fate: { srv_rack_slip_2c: { 0: 'evening', 1: 'evening' } } },
  // the empty bottle Bernd and Müller drank between the racks
  path_bernd_drunk: { thing: 'whisky', at: 'racks', rack: 5, fate: { srv_bernd_2a: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // Bernd's desk cleared by security (the free desk of the open-plan
  // office, where the stage plays srv_bernd_2b)
  path_bernd_snitch: { thing: 'firedDesk', at: 'openSeat3', fate: { srv_bernd_2b: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // the carton of drives in the black bin by the first pillar (between the
  // parked cars a drive would lie unseen), all over the yard once mailed about
  path_hdd_trash: { thing: 'binDrives', at: 'entrance', dx: 44, fate: { srv_hdd_destroy_2c: { 0: 'evening', 1: 'evening' } } },
  // the scanners down: from the next morning the lorries queue on the road
  path_paywall_down: { thing: 'lorry', at: 'parking', dx: 14, from: 1, fate: { srv_paywall_2c: { 0: 'evening', 1: 'evening' } } },
  // the lock struck with the hammer, 'Der Griff hängt schief', till the
  // security firm's man has photographed it and the cylinder is replaced
  path_door_hammer: { thing: 'doorDent', at: 'serverDoor', dx: -18, fate: { srv_door_stuck_2a: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // a cool pack on the shoulder that hit the door, for the day (once that
  // scene has closed: he runs at the door without one)
  path_door_force: { closed: true, who: 'mueller', carries: 'coolpack', fate: { srv_door_stuck_2c: { 0: 'evening', 1: 'evening', 2: 'evening' } } },
  // and on the arm that cranked fifty drives
  path_hdd_kurbel: { closed: true, who: 'mueller', carries: 'coolpack', fate: { srv_hdd_destroy_2a: { 0: 'evening', 1: 'evening' } } },
  // Chantal's ring light set up in the open-plan office, where she films
  // instead (srv_reel_2b): in her hand it would vanish whenever she sits
  path_reel_dsgvo: { thing: 'ringLight', at: 'openSeat2', dx: 50 },
};
