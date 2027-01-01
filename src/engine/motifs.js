/**
 * What stands beside a scene's text: the picture of what it is about.
 *
 * A scene with a colleague in `char` shows their portrait. Up to 7.2.2 every
 * other one - two scenes in three - showed the drawing of its KIND: the same
 * coffee pot for the empty bean box, the mould in the fridge and the cake in
 * the corridor. This table names the picture instead, scene by scene. It was
 * written from the texts, not by a pattern over them.
 *
 * Left of the colon is the picture: a drawing in public/assets/img/motifs/
 * (made by tools/make-motifs.mjs), `@` and an id of data_chars for the
 * portrait of somebody who stands in the scene from its first sentence, or
 * `party/` and a station of the gala. In a meeting it stands beside the lines
 * nobody in particular says. A scene that is in no line keeps the
 * drawing of its kind; the week suite holds which ones those are, and that
 * every id here exists.
 *
 * It stands outside both data trees because it is the same in both languages.
 * And a picture may not give away what the text only tells at its end or in
 * an answer: a puddle nobody can explain yet is a question mark, not a drink.
 */
const TABLE = `
machine: tut_coffee_1 cof_newbie_1 cof_sticky_1 cof_descaling_1 cof_entkalken cof_ceo_maschine_2b cof_automat_1 cof_falle_letzte_tasse cof_miracle_1 cof_ceo_maschine_2c boss_coffee_crisis
beans: cof_empty_1 cof_empty_2a boss_coffee_shortage_1
spill: cof_table_1 cof_spill_1 cof_entkalken_2c srv_coffee_cup_1
milk: cof_milk_1 cof_milk_2a cof_milk_2b
fridge: cof_silence_1 lunch_fridge_thief call_fridge_1 boss_ddos
mould: cof_mold_1 cof_mold_2a cof_mold_2b cof_mold_2c cof_elster_razzia_2c lunch_tupperware
cake: cof_birthday_cake_1 cof_sonntag_2 lunch_boring_cake sq_cake_1 sq_cake_2a sq_bday_1 sq_bday_2a sq_falle_kuchen sq_kopierer_karton_2c call_elster_excel_2b
cookie: cof_cookie_luck_1 cof_cookie_2a cof_cookie_2b cof_machine_broke_2c cof_kevin_learn_2c sq_cake_2b sq_fire_2b srv_kapsel_1 sq_cuts_biscuits
donut: tut_sq_1 cof_donut_1
chocolate: cof_swiss_choc_1 cof_swiss_choc_2b cof_swiss_choc_2c sq_crying_intern_2a
sandwich: cof_stolen_sandwich_1 lunch_desk lunch_leftovers sq_wrong_delivery_1 sq_wrong_delivery_2b sq_wrong_delivery_2c
sugar: cof_sugar_1 cof_sugar_2a
mug: cof_tasse_1 cof_tasse_2 cof_tasse_3 cof_juergen_2c
fruit: cof_chewing_1 cof_chewing_2c cof_orgone_1 cof_orgone_barcodes sq_obstkorb_1
piggy: cof_kaffeekasse cof_kaffeekasse_2a sq_cuts_end_2
ball: cof_ball_1 cof_chewing_2b
glass: srv_bernd_1 srv_bernd_2a cof_birthday_cake_2a party_bar_7
can: srv_bernd_2c srv_drink_1 srv_drink_2a srv_drink_2b sq_sleeping_guard_2a

note: cof_note cof_empty_2c cof_chantal_tiktok_2c srv_pw_list_1 srv_folder_2009_2c srv_doku_todo srv_praktikant_zettel srv_praktikant_zettel_2a sq_raum_phoenix_2a sq_zettel_monitor call_tennis_1 call_tennis_2 sq_ideen_1
notice: cof_milk_2c cof_sticky_2b cof_sugar_2b cof_elster_razzia_2b cof_deka_1 cof_deka_3 srv_tool_desk sq_elster_blockade_2 sq_window_2a sq_gruppe_2b
form: call_awkward_2c cof_newbie_2b cof_ceo_trap_2a cof_elster_audit_2b srv_cable_2a srv_manual_2b srv_consultant_fail_2c srv_rack_slip_2a srv_egon_deal_2b sq_shelf_2a sq_shelf_2c sq_obstkorb_2 sq_printer_2a call_auditor call_lena_bewerbung call_audit_testserver call_grabowski_1 boss_audit sq_schatten_2c sq_fehler_2b sq_audit_end_2 talk_day
folder: srv_lore_1 call_brandt_screenshare sq_audit_end_1
binder: meet_audit_1 srv_folder_2009 sq_archive_find
book: srv_manual_1 srv_manual_2a srv_ac_failure_2a sq_desk_rise_2c call_petzold_handbuch
mail: cof_premium_hack_2a cof_markus_pitch_2a cof_ceo_trap_2c srv_night_shift_2c srv_crypto_miner_2b srv_ceo_visit_2c srv_hdd_destroy_2c sq_smile_gate_2c sq_brandtuer_2 call_scanner_riesig call_signatur_weg
calendar: meet_leer_1 cof_salary_rumor_2b cof_ceo_maschine_2a sq_raum_phoenix call_kalender_geist call_geistertermin
chart: meet_kennzahlen_1 meet_umfrage_1 cof_deka_4 srv_ceo_visit_2b sq_cable_hunt_2b sq_toner_2c
sheet: srv_fremder_stick_2b call_excel_hell call_elster_excel_2a call_diskret_2 boss_db_corruption_1
stage: meet_synergie_1 meet_beamer_1 sq_toilet_2a sq_crying_intern_2b sq_kopierer_karton_2b sq_intel_2a sq_falle_meeting sq_berater_3 lunch_teambuilding_pizza boss_vga_fail sq_visit_end_2
clock: meet_kultur_1 cof_bulletin_board srv_update_fail_2b srv_paywall_2b srv_ntp_1 srv_ntp_2 sq_fire_drill_1 sq_fragile_drive_2b sq_elearning_2b call_manager_stress call_time_1 call_hotline_queue_2c call_zeiterfassung

heat: srv_cable_mess_2a srv_overheat_warning_1 srv_ac_failure_1 srv_gabi_tipp_2b srv_wlp_1 srv_wlp_3 boss_heat boss_ac_failure_1
cold: cof_egon_fix_2a srv_cold_1 srv_overheat_warning_2a sq_temp_2a sq_window_2b sq_drafty_door_2b boss_frost party_outside_5
thermostat: cof_juergen_2b cof_kevin_hack_2a srv_label_fail sq_temp_1 sq_temp_2c sq_window_2c
fan: srv_cable_mess_1 srv_legacy_1 srv_gabi_tipp_2c srv_marder_3 sq_drafty_door_2c
wind: cof_meeting_2b lunch_rooftop sq_fresh_air sq_window_1 sq_drafty_door_1
drip: srv_leak_1 srv_leak_2a srv_falle_tape boss_water_leak srv_chor_2c
puddle: cof_iot_fail_2b cof_machine_broke_1 srv_leak_2b srv_leak_2c srv_ac_failure_2c boss_water_leak_1
fire: cof_silence_2b cof_kevin_hack_2b cof_grinder_2c lunch_server_fire sq_alarm_fail_2 boss_fire party_finale_rage
smoke: srv_mining_2a srv_rat_cable_2b srv_nach_brand sq_fire_1 sq_fire_ext_1 sq_smoke_1 sq_smoke_2b
extinguisher: srv_extinguisher_1 srv_extinguisher_2b srv_egon_deal_2a sq_fire_ext_2c sq_smoke_2a
warning: cof_descaling_2a cof_disaster_1 cof_sonntag_1 srv_red_1 srv_raccoon_2a srv_loose_rack_2b srv_acid_2b srv_rack_slip_1 sq_package_open_2a sq_shelf_1 sq_fresh_air_bio call_sec call_markus_demo_2a boss_cert_expired
smartplug: cof_iot_fail_1 srv_consultant_fail_1 srv_consultant_fail_2b sq_lichterkette_2b boss_recall
battery: srv_acid_1 srv_usv_beep srv_usv_beep_2a srv_usv_beep_2b boss_ups_battery
bulb: call_orgone_callback sq_move_warm

tangle: srv_cable_1 srv_cable_spaghetti_1 srv_cable_spaghetti_2c sq_loose_cable sq_manual_read_2a sq_cable_1 call_loose_contact_2b call_cable_chaos boss_cable_mess sq_move_heavy
port: srv_port_warning srv_patch23 srv_patch23_2c call_loose_contact_1 boss_broadcast_storm srv_schatten_2a
wifi: sq_alufolie_einkauf call_schmidt call_vpn_privat call_aluhut_folie
ram: srv_puppe_1 call_drno
drive: srv_hdd_destroy_1 sq_fragile_drive_1 srv_tipp_2a
floppy: srv_floppy_1 srv_floppy_2b call_cnc
tape: srv_legacy_tape_1 srv_dat_archiv
disc: call_cd_stuck call_cup_holder call_plomp_tape
usb: cof_hack_1 srv_mining_2c srv_fremder_stick srv_fremder_stick_2c sq_usb_1 sq_usb_2a sq_lost_stick_1 call_cnc_emulator
coin: cof_iot_fail_2a srv_mining_1 sq_cuts_end_1
update: cof_descale_absurd_1 srv_update_fail_1 srv_falle_update srv_nachtjob_1 srv_nach_update call_time_2 call_update_mittag call_grabowski_2 boss_selbstlernend
screen: meet_tool_1 call_meyer_1 cof_revolte_2c cof_disaster_2a cof_disaster_2b srv_ghost_2 lunch_canteen_crash sq_manual_read_2b sq_lost_stick_2a sq_gabi_pc call_monitor_arm call_bildschirm_gedreht boss_demo_fail
skull: sq_lost_stick_2b sq_fire_drill_2b sq_security_audit_2a boss_ransomware boss_ransomware_2
robot: meet_ki_1 cof_empty_2b cof_revolte_1 sq_printer_2c sq_perfect_script_1 call_skynet call_junior_2a boss_rogue_ai_1
globe: tut_call_1 call_grandma_1 call_physical_window_1 srv_update_fail_2a sq_manual_read_1 call_internet_deleted call_erna_1 call_domain_1 boss_ceo_stream_1 boss_ddos_1
cloud: srv_cloud_2b srv_cloud_2c srv_praktikant_zettel_2b sq_service_cloud_2a
lights: srv_disco_led_1 srv_falle_gruen sq_lichterkette_2a
password: call_nato_1 srv_intern_access sq_shredder_2c call_password_caps_1 call_password_caps_2 call_pw_reset_grind call_puschel

lock: srv_door_stuck_2b srv_orgone_purchasing sq_security_audit_1 call_markus_demo_2c call_chantal_offen boss_lockdown_1
door: srv_cold_2a srv_door_stuck_1 srv_door_stuck_2a sq_smile_gate_2b sq_drafty_door_2a sq_falle_tuer sq_brandtuer_1 boss_skynet_lock party_outside_3 party_finale_houdini
key: srv_folder_2009_2a call_locked_in call_lizenz_admin call_lena_keller srv_egon_deal_2c
safe: srv_legacy_2
cctv: cof_kaffeekasse_2b srv_coffee_cup_2b sq_loose_cable_2b
eye: call_fbi_1 srv_lore_2a srv_lore_2b srv_illegal_1 srv_nach_wipe sq_investor_wifi_2c sq_wc_fall_2 sq_gemba_walk_2a call_aluhut_1 call_teams_immer_gelb
mask: call_scam_microsoft srv_nach_anruf_2 sq_secret_meeting_1 sq_sleeping_guard_2b call_phish call_phish_2a call_domain_2a call_falle_datenschutz call_falle_werkstudent call_falle_rueckruf call_diskret_1 boss_falsche_nummer
police: sq_security_audit_2b boss_crypto_police_1
question: cof_disaster_2c srv_found_stuff srv_ghost_1 srv_doku_todo_2a sq_investigation sq_wc_fall_3 sq_obstkorb_3 call_any_key_1 call_falle_umfrage

rat: srv_rat_1 srv_rat_2a srv_rat_2b srv_rat_2c srv_rat_cable_1 srv_rat_cable_2a srv_rat_cable_2c srv_patch23_2a
raccoon: srv_raccoon_1 srv_raccoon_2b srv_raccoon_2c
paw: srv_marder_1 srv_marder_4 sq_investigation_2c
bug: srv_red_2a sq_plant_2a
wasp: sq_fresh_air_wasp
dog: sq_investigation_2a sq_investigation_2b sq_dog_found_1 sq_dog_found_2a
fish: srv_nach_kois lunch_fish_microwave sq_move_singing
aquarium: boss_flood

tools: cof_worker_1 cof_worker_2a cof_worker_2b cof_loot_1 srv_tool_1 srv_tool_2a srv_tool_2b srv_tool_2c srv_loot_box_1 srv_loot_box_2a srv_loot_box_2b srv_found_stuff_2b sq_loose_cable_2a sq_shelf_2b sq_handwerker_wagen
screws: cof_grinder_2a srv_loose_rack_1 srv_spilled_screws_1 srv_spilled_screws_2b
dust: srv_loose_rack_2a srv_dust_disaster_1 srv_dust_disaster_2b srv_spilled_screws_2a srv_marder_2 call_fridge_2b
parcel: cof_spill_2a cof_automat_2 srv_sleep_1 srv_sleep_2c srv_paywall_2c srv_wlp_4 sq_package_open_1 sq_loot_crate_1 sq_package_help sq_package_return sq_cable_hunt_2c sq_boss_fight_hallway_2c sq_delivery_2c sq_moving_box sq_kopierer_karton sq_orgone_parcel boss_phishing_ceo_1 boss_delivery_block srv_satz_2a sq_mutter_2b
printer: cof_catering_2c sq_printer_1 sq_printer_2b sq_printer_jam_1 sq_service_cloud_1 sq_kopierer_karton_2a call_printer_noise call_canteen_fix call_aluhut_2 call_erna_2 boss_printer_rage sq_cuts_vowels
toner: sq_package_open_2b sq_toner_1 sq_toner_2a sq_toner_2b
shredder: sq_shredder_1 sq_shredder_2a sq_shredder_2b
chair: sq_chair_2 sq_boss_chair sq_furniture_1 sq_chair_2a sq_cuts_chairs
desk: srv_bernd_2b sq_desk_rise_1 sq_desk_rise_2a sq_empty_desk sq_bernd_schreibtisch call_loose_contact_2a sq_audit_niemann
plant: lunch_vegan sq_plant_1 sq_plant_2b sq_plant_2c sq_falle_pflanze sq_cuts_plants
elevator: cof_elevator_2b cof_elevator_2c sq_cuts_lift
party/toilet: sq_toilet_1 sq_wc_1 sq_wc_2a sq_secret_meeting_2b sq_wc_fall_1
badge: meet_neuling_1 cof_praktikant_verlegen sq_dog_found_2b sq_sleeping_guard_2c sq_crying_intern_2c sq_raum_phoenix_2c sq_handwerker_wagen_2a sq_berater_1 call_neuer_kollege boss_audit_surprise_1 cof_schatten_1 sq_visit_end_1
digger: sq_noise_1 sq_noise_2a sq_noise_2b sq_noise_2c boss_excavator_1
car: lunch_sleep_car sq_starthilfe_2a party_outside_2 party_outside_6
parking: sq_parking_1 call_diskret_3

phone: cof_chantal_tiktok_2b lunch_slow_delivery sq_perfect_script_2a sq_service_cloud_2b sq_alpha_2a call_werner_tablet call_boss_tunnel_2b call_falle_vorstand party_lounge_6 call_mutter_1 call_mutter_2c call_angebot_2c
mouse: call_ergonomic_mouse_1
headset: call_headset_echo srv_crypto_miner_2c srv_paywall_2a sq_temp_2b sq_delivery_2b call_waiting_hell call_hotline_queue sq_visit_interpreter
webcam: meet_video_1 sq_smile_gate_1 call_aluhut call_kamera_schwarz
camera: call_dance_2c cof_miracle_2a lunch_gruppenfoto boss_tiktok
play: srv_illegal_2c srv_disco_led_2b srv_reel_2a srv_reel_2b srv_nach_influencer sq_elearning_1
headphones: cof_juergen_2a cof_dance_1 srv_found_stuff_2a sq_kopfhoerer_fund sq_kopfhoerer_fund_2a
music: lunch_throat_singing sq_dance_2a call_tonie_kid party_hub party_dance_3 srv_chor_1
gamepad: sq_meta_donation

gossip: cof_juergen_1 cof_chewing_2a cof_gossip_1 cof_kaffeekasse_2c cof_orgone_aura lunch_merger_rumor lunch_smalltalk_hell call_werner_blind party_finale_gossip party_toilet_3
shout: cof_silence_2a cof_grinder_1 srv_illegal_2b srv_alarm_stuck_1 sq_alarm_fail_1 sq_investor_wifi_1 call_deaf call_kalt_1 party_outside_7
crowd: cof_sticky_2a cof_grinder_2b cof_kaffeetrick_schlange cof_freischalt_schlange sq_printer_jam_2c
handshake: meet_review_1 cof_newbie_2a sq_cable_hunt_2a sq_handwerker_wagen_2b sq_brandt_1 call_tennis_3
heart: cof_flirt_1 cof_flirt_2a cof_revolte_2a cof_egon_fix_2b cof_entkalken_2a srv_coffee_cup_2c sq_perfect_script_2b sq_fragile_drive_2a call_intern_mom
tears: sq_sad_manager sq_crying_intern_1 call_lena party_lounge_4
sleep: lunch_sleep sq_sleeping_guard_1 sq_gemba_walk_2d party_lounge_2
firstaid: call_workout_2b cof_descaling_2c cof_deka_2 srv_door_stuck_2c srv_rack_slip_2c lunch_nach_lauf sq_fragile_drive_2c sq_chair_2b sq_ersthelfer_1 sq_ersthelfer_2
trophy: cof_premium_hack_1 cof_descale_absurd_2a cof_markus_termin_2c srv_cable_spaghetti_2ab sq_cable_2b sq_gemba_walk_2b call_hotline_queue_2a party_finale_hero
moon: srv_night_shift_1 srv_night_shift_2b
money: cof_sugar_2c cof_kaffeekasse_2d srv_illegal_2a srv_floppy_2a srv_paywall_1 srv_nach_lte sq_secret_meeting_2a sq_investor_wifi_2a sq_printer_jam_2b call_budget_cut call_domain_2b call_boss_tunnel_2a
wallet: lunch_no_money lunch_fancy_restaurant call_phish_2b party_bar_5
trolley: srv_disco_led_2c lunch_supermarket

tray: cof_catering_1 lunch_canteen lunch_schnitzel_gate lunch_sponsorenlauf
pizza: lunch_pizza call_pizza_wrong
sushi: lunch_business lunch_nach_sushi
doener: lunch_doener
burger: srv_wlp_2 lunch_foodtruck lunch_cheap_ceo call_wlp_geruch
microwave: lunch_microwave_war lunch_microwave_queue
pot: cof_chef_title lunch_chili_war lunch_thermomix
tupper: cof_elster_razzia_2a lunch_tupper_gamble
mettigel: lunch_mettigel
kicker: lunch_kicker_bros
sofa: lunch_nap_attack
shoe: cof_falle_spende lunch_jogging sq_markus_schritte_2 sq_move_damp
walk: lunch_mandatory_walk
dumbbell: lunch_gym sq_workout_1

party/bar: party_bar_2 party_bar_4 party_bar_6
party/buffet: party_buffet_3 party_buffet_5 party_buffet_6
party/dance: party_dance_4 party_dance_5 party_dance_6 party_dance_7
party/lounge: party_lounge_3 party_lounge_5
party/outside: party_outside_1 party_outside_4
party/toilet: party_toilet_1 party_toilet_2 party_toilet_4 party_toilet_5 party_toilet_7

@wichtig: cof_hack_2a srv_cable_2c srv_ceo_visit_2a srv_doku_todo_2b lunch_client_emergency lunch_boss_table lunch_nach_vorstand sq_smile_gate_2a sq_bday_2c sq_cable_2a sq_lichterkette_2c call_hotline_queue_2b call_junior_2b call_junior_2c party_start
@kevin: cof_hack_2b cof_kevin_hack_2c cof_entkalken_2b srv_doku_todo_2c srv_schacht_3 srv_nach_rollback sq_desk_rise_2b sq_toilet_2c
@chantal: srv_reel_2c srv_reel_3a
@markus: cof_markus_termin_2a cof_markus_termin_2b srv_cloud_2a srv_fremder_stick_2a call_markus_demo_2b
@elster: srv_gabi_tipp_2a srv_folder_2009_2b srv_patch23_2b sq_wc_2b
@egon: sq_schacht_2
@gabi: cof_empfang_2 srv_usv_beep_2c srv_nach_anruf sq_kopfhoerer_fund_2b
thermos: sq_visit_thermos
suitcase: sq_visit_hotel
clipboard: sq_visit_clipboard
knitting: sq_visit_knitting
ladder: sq_visit_ladder
rule: sq_visit_rule
cuff: sq_visit_cuff
hen: sq_audit_hens
beachchair: sq_audit_beach
tub: sq_audit_powder
envelope: sq_audit_cents
pinball: sq_audit_pinball
pool: sq_audit_pool
gnome: sq_audit_gnomes
clip: sq_move_rattle
alarm: sq_move_ticking
mirror: sq_move_mirror
cushion: sq_move_mine
box: sq_move_end_1 sq_move_end_2
roll: sq_cuts_paper
cooler: sq_cuts_water
broom: sq_cuts_clean
`;

/** scene id -> picture */
export const MOTIFS = {};
for (const line of TABLE.split('\n')) {
    const at = line.indexOf(':');
    if (at < 0) continue;
    for (const id of line.slice(at + 1).trim().split(/\s+/)) MOTIFS[id] = line.slice(0, at);
}

/** Who stands beside the text, by their id in data_chars, or null. */
export const faceOf = (id) => (MOTIFS[id]?.startsWith('@') ? MOTIFS[id].slice(1) : null);

/** The drawing's path, or null where the scene keeps the one of its kind. */
export function motifOf(id) {
    const motif = MOTIFS[id];
    if (!motif || motif.startsWith('@')) return null;
    return motif.startsWith('party/') ? `assets/img/${motif}.webp` : `assets/img/motifs/${motif}.svg`;
}
