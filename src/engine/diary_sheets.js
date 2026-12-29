/**
 * The papers in the diary that need no words of their own (8.2): the printout of
 * the server room and the napkin. Those that do stand in data_scraps.js.
 *
 * Under each scene the answers a printout fits, and how many minutes after the
 * first line each sentence of the entry was printed. One number per sentence, in
 * both languages: lint-data counts them. srv_ntp_1 runs backwards on purpose,
 * the clock is what the scene is about.
 */
export const LOGS = {
    srv_coffee_cup_1: { 0: [0, 1, 1, 2], 2: [0, 0, 1, 2] },
    srv_cold_1: { 0: [0, 4, 52, 52] },
    srv_red_1: { 0: [0, 3, 5, 6] },
    srv_raccoon_1: { 0: [0, 1, 1, 2] },
    srv_floppy_1: { 0: [0, 0, 0, 2] },
    srv_cable_1: { 0: [0, 4, 9, 11] },
    srv_leak_1: { 0: [0, 3, 8, 9] },
    srv_alarm_stuck_1: { 0: [0, 1, 1, 2, 3] },
    srv_overheat_warning_1: { 0: [0, 5, 50, 51, 58] },
    srv_overheat_warning_2a: { 0: [0, 2, 17, 31] },
    srv_loose_rack_1: { 0: [0, 1, 1, 4] },
    srv_disco_led_1: { 0: [0, 1, 3, 3, 4] },
    srv_ac_failure_1: { 0: [0, 6, 14, 31] },
    srv_ghost_2: { 1: [0, 45, 46, 47, 63] },
    srv_acid_1: { 0: [0, 1, 2, 5] },
    srv_rack_slip_1: { 0: [0, 0, 0, 3] },
    srv_rat_cable_1: { 0: [0, 1, 1, 4] },
    srv_rat_cable_2b: { 0: [0, 1, 2, 40] },
    srv_spilled_screws_1: { 0: [0, 0, 1, 3] },
    srv_awkward_1: { 0: [0, 4, 5, 6] },
    srv_falle_update: { 0: [0, 2, 31, 33, 41] },
    srv_falle_tape: { 0: [0, 3, 20, 44] },
    srv_falle_gruen: { 0: [0, 4, 9, 10] },
    srv_praktikant_zettel: { 0: [0, 1, 12, 14] },
    srv_wlp_3: { 1: [0, 3, 4, 19] },
    srv_wlp_4: { 0: [0, 12, 13, 15] },
    srv_ntp_1: { 0: [4, 0, 0, 1] },
    srv_doku_todo_2a: { 0: [0, 1, 1, 61] },
    srv_doku_todo: { 0: [0, 1, 31, 32] },
    srv_marder_2: { 0: [0, 3, 3, 6] },
    srv_marder_4: { 0: [0, 4, 9, 9] },
    srv_nach_wipe: { 1: [0, 0, 1, 1] },
    srv_patch23: { 0: [0, 4, 5, 5] },
    srv_patch23_2a: { 1: [0, 30, 31, 34] },
    srv_gabi_tipp_2b: { 1: [0, 0, 0, 1] },
    srv_dust_disaster_1: { 0: [0, 0, 6, 9] },
    srv_legacy_tape_1: { 0: [0, 1, 1, 6] },
    srv_door_stuck_1: { 0: [0, 2, 2, 3] },
    srv_leak_2b: { 0: [0, 1, 1, 2] },
    srv_found_stuff: { 0: [0, 1, 2, 2] },
    srv_drink_2c: { 1: [0, 1, 8, 11] },
    srv_rat_1: { 0: [0, 2, 3, 3] },
    srv_crypto_miner_1: { 0: [0, 1, 6, 8, 9] },
    srv_cable_spaghetti_2ab: { 0: [0, 2, 2, 3, 48] },
    srv_extinguisher_2a: { 0: [0, 1, 2, 38] },
    srv_nach_update: { 1: [0, 25, 31, 31, 32] },
    srv_egon_kabel_1: { 0: [0, 1, 2, 2, 3] }
};

/** Lunches that go on after lunch: what a napkin tells was written at the table. */
export const NO_NAPKIN = ['lunch_sleep/0', 'lunch_foodtruck/2', 'lunch_merger_rumor/1', 'lunch_gym/1', 'lunch_boss_table/2', 'lunch_sponsorenlauf/2', 'lunch_smalltalk_hell/0', 'lunch_nach_lauf/0'];

/**
 * The sentences of an entry, for the printout that times each of them. A title
 * is no end of a sentence; a quotation mark after the stop belongs to it.
 */
export function sentencesOf(text) {
    const out = [];
    for (const piece of text.split(/(?<=[.!?…]['"]?)\s+/)) {
        if (/(^|\s)(Dr|Mr|Ms|Mrs|Nr|No|St)\.$/.test(out.at(-1) ?? '')) out[out.length - 1] += ` ${piece}`;
        else out.push(piece);
    }
    return out;
}
