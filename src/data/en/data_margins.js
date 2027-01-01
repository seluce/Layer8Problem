/**
 * What the others write into Müller's diary (8.2): he leaves it lying about, and
 * the house reads. Nobody writes on the evening's own page; the notes turn up
 * overnight on older ones (engine/diary_notes.js).
 *
 *   scenes  beside an entry, by event id: `on` names the answers it belongs to
 *           as state.answers does. One note per answer and writer.
 *   pages   beside what else is on a page: `when` gets a view of it
 *           (diary_notes.js viewOf), rank 0 fits any and comes less often,
 *           `place: "sheet"` puts it under the paper it is about.
 *   gunter  the notes of the goblin Müller made up for Kevin, in this order and
 *           no other, and only for whoever played that scene
 *   later   Müller himself, where a story went on: {no} is the page
 *
 * `back` is what Müller writes under it some evenings later. The writers and
 * their hands: egon (pencil, capitals), elster (red, a ruler), chef (fountain
 * pen), kevin (small letters, never a full stop at the end), chantal, markus,
 * gabi, gunter (green, polite); bello leaves a paw print and no words.
 *
 * HOW IT IS WRITTEN: what that person noticed, corrects or wants back. Ninety
 * characters at most, no verdict on Müller, no code or password he has not
 * told already.
 */
export const margins = {
    scenes: {
        boss_fire: [{ on: [1], who: "egon", text: "Refilled the extinguisher. Nobody else does it." }],
        boss_stream: [{ on: [1], who: "chef", text: "I looked good." }],
        boss_ddos: [{ on: [1], who: "kevin", text: "the fridge in the kitchen is innocent, i asked it" }],
        boss_heat: [{ on: [0], who: "egon", text: "The one on rack two is called Gerda." }],
        boss_db_purge: [{ on: [0], who: "kevin", text: "i did breathe. just quietly" }],
        boss_tiktok: [
            { on: [1], who: "egon", text: "Outline won't come off. Mopped it three times." },
            { on: ["fail"], who: "kevin", text: "it's on 2 million views now!!" }
        ],
        boss_skynet_lock: [
            { on: [0], who: "egon", text: "Hammer's hanging the wrong way round." },
            { on: ["fail"], who: "elster", text: "Accident at work: no." }
        ],
        boss_printer_rage: [
            { on: [1], who: "egon", text: "Hammer goes on hook four." },
            { on: [3], who: "elster", text: "The goods were paid for in 2017. Please get in touch." }
        ],
        boss_water_leak: [
            { on: [0], who: "chantal", text: "one of them was me, sorry" },
            { on: ["fail"], who: "chef", text: "I heard you breathing." }
        ],
        boss_vga_fail: [
            { on: [1], who: "chef", text: "That was YOUR sleeve?" },
            { on: [2], who: "chantal", text: "the hand has its own fans now" }
        ],
        boss_flood: [{ on: [1], who: "chef", text: "He looks at everybody like that." }],
        boss_demo_fail: [
            { on: [0], who: "elster", text: "The scissors are missing from the first-aid box." },
            { on: ["fail"], who: "chef", text: "Black ten on the red jack." }
        ],
        boss_ransomware_2: [{ on: [0], who: "kevin", text: "do they take trainees??" }],
        boss_ceo_stream_1: [{ on: [0, 1, 2], who: "chef", text: "Kindly remove this page.", back: "It is a diary." }],
        boss_water_leak_1: [{ on: [0], who: "egon", text: "Oiled the castor." }],
        boss_rogue_ai_1: [
            { on: [1], who: "elster", text: "'termi' is not legally binding. I have asked." },
            { on: [0], who: "gabi", text: "I got one too. Filed it." }
        ],
        boss_audit_surprise_1: [
            { on: [1], who: "elster", text: "And page two?" },
            { on: ["fail"], who: "kevin", text: "it's hanging over my bed now" }
        ],
        boss_lockdown_1: [{ on: [0], who: "gabi", text: "'Freedom' was Holger." }],
        boss_ac_failure_1: [{ on: [2], who: "elster", text: "I am still waiting for the list." }],
        boss_excavator_1: [
            { on: [1], who: "egon", text: "One shovel missing." },
            { on: [0], who: "chef", text: "I heard that." }
        ],
        boss_db_corruption_1: [{ on: [0], who: "elster", text: "14:07. There was no update at that time." }],
        boss_crypto_police_1: [{ on: [2], who: "kevin", text: "one of them wanted another one" }],
        boss_phishing_ceo_1: [{ on: [0, 1, 2], who: "chef", text: "The parcel still has not come." }],
        boss_cert_expired: [{ on: [2], who: "markus", text: "Seven. One minute was me dialling." }],
        boss_broadcast_storm: [{ on: [2], who: "elster", text: "The sentence was better before." }],
        boss_recall: [{ on: [0], who: "elster", text: "That was me." }],
        boss_generator_test: [
            { on: [2], who: "egon", text: "Laminated, it'll outlast the generator." },
            { on: [1], who: "elster", text: "Three computers. I counted out loud." }
        ],
        boss_frost: [
            { on: [1], who: "kevin", text: "it was called titanic" },
            { on: [0], who: "gunter", text: "That was a self-portrait." }
        ],
        boss_delivery_block: [{ on: [3], who: "chantal", text: "the pens all still work!!" }],
        boss_selbstlernend: [{ on: [0], who: "gunter", text: "Sorry about that." }],
        boss_falsche_nummer: [{ on: [1], who: "gabi", text: "I'm ordering that one. Nice to be asked for once." }],
        lunch_canteen: [{ on: [1], who: "chantal", text: "the blanket has a blanket now" }],
        lunch_desk: [
            { on: [0], who: "chef", text: "The second episode is better." },
            { on: [1], who: "kevin", text: "k works again, there was a crumb under it" }
        ],
        lunch_client_emergency: [{ on: [0], who: "chef", text: "They were loafers." }],
        lunch_sleep: [{ on: [0], who: "kevin", text: "the other side said ASDF" }],
        lunch_ceo_table: [
            { on: [0], who: "chef", text: "No." },
            { on: [1], who: "egon", text: "Lentils all the way up to the second floor." }
        ],
        lunch_microwave_war: [{ on: [1], who: "egon", text: "Fuse was fine." }],
        lunch_jogging: [{ on: [1], who: "markus", text: "Saw you. Kilometre nine." }],
        lunch_no_money: [{ on: [2], who: "kevin", text: "still 4.80 to go. no stress" }],
        lunch_server_fire: [{ on: [2], who: "kevin", text: "it was the second most right one" }],
        lunch_merger_rumor: [{ on: [0], who: "chef", text: "The soup was good." }],
        lunch_schnitzel_gate: [{ on: [1], who: "markus", text: "It was great with lemon." }],
        lunch_leftovers: [{ on: [1], who: "elster", text: "It was not Accounts." }],
        lunch_rooftop: [{ on: [1], who: "chef", text: "I have transferred 20 euros. To whom?" }],
        lunch_tupper_gamble: [{ on: [1], who: "gabi", text: "That was mine. Nutmeg, right?" }],
        lunch_sleep_car: [{ on: [1], who: "egon", text: "Jump leads are on hook nine." }],
        lunch_gym: [{ on: [1], who: "chef", text: "It was nine." }],
        lunch_microwave_queue: [{ on: [0], who: "markus", text: "Was still frozen in the middle." }],
        lunch_boss_table: [
            { on: [1], who: "chef", text: "Same at the sixteenth." },
            { on: [2], who: "chef", text: "Four minutes! Exemplary. Who is this?" },
            { on: [0], who: "chef", text: "I did wave." }
        ],
        lunch_mandatory_walk: [{ on: [1], who: "chantal", text: "the Döner was sticking out of the top" }],
        lunch_chili_war: [{ on: [0], who: "markus", text: "Fourteen spoonfuls." }],
        lunch_fish_microwave: [{ on: [0, 1, 2], who: "kevin", text: "it wasn't even cod" }],
        lunch_tupperware: [{ on: [2], who: "egon", text: "He's doing fine." }],
        lunch_kicker_bros: [{ on: [0], who: "markus", text: "It ran better with the nut." }],
        lunch_mettigel: [
            { on: [0, 1], who: "elster", text: "It stood for three and a half hours." },
            { on: [2], who: "elster", text: "There will be two next year." }
        ],
        lunch_nap_attack: [{ on: [1], who: "chantal", text: "I KNEW IT" }],
        lunch_fridge_thief: [{ on: [0, 2], who: "gunter", text: "Vanilla would be nice too." }],
        lunch_cheap_ceo: [
            { on: [0], who: "kevin", text: "the gherkin was the best bit" },
            { on: [2], who: "markus", text: "Nine bites." }
        ],
        lunch_gruppenfoto: [
            { on: [0], who: "kevin", text: "it's on my mirror" },
            { on: [1], who: "chantal", text: "nothing was running, you can hear it" },
            { on: [2], who: "markus", text: "Not in 71." }
        ],
        party_start: [{ on: [1], who: "chef", text: "I had only got to point two." }],
        party_bar_1: [
            { on: [0], who: "kevin", text: "thanks. had already sent him 40 euros" },
            { on: [2], who: "markus", text: "As of today: 11,200 beans." },
            { on: [3], who: "kevin", text: "the signs meant HELP" }
        ],
        party_bar_2: [{ on: [1], who: "egon", text: "Ficus was somewhere else on Monday." }],
        party_bar_3: [{ on: [0], who: "kevin", text: "45 degrees. it's on my arm" }],
        party_bar_5: [
            { on: [0], who: "chef", text: "What were we celebrating, by the way?" },
            { on: [1], who: "chef", text: "A most attentive waiter. Name?", back: "Miller." },
            { on: [2], who: "elster", text: "Three mojitos, 37.50 euros. We shall talk." }
        ],
        party_bar_7: [{ on: [1], who: "chantal", text: "i waited TWENTY MINUTES" }],
        party_buffet_1: [{ on: [2], who: "egon", text: "There's no siphon in there." }],
        party_buffet_2: [{ on: [0], who: "elster", text: "The salmon was good." }],
        party_buffet_4: [{ on: [1], who: "kevin", text: "the melon was an accident" }],
        party_buffet_5: [{ on: [1], who: "chef", text: "The stew was outstanding." }],
        party_buffet_7: [{ on: [0], who: "kevin", text: "my gran says that's not even true" }],
        party_dance_1: [{ on: [1], who: "chantal", text: "YOU???" }],
        party_dance_2: [
            { on: [1], who: "chef", text: "Delete that.", back: "Gladly. After the pay review." },
            { on: [2], who: "chef", text: "Those trousers were already torn." }
        ],
        party_dance_5: [
            { on: [0], who: "kevin", text: "she's actually a really good lead" },
            { on: [1], who: "egon", text: "We write to each other." }
        ],
        party_lounge_1: [{ on: [2], who: "gabi", text: "I wasn't finished with Accounts." }],
        party_lounge_2: [{ on: [1], who: "gabi", text: "The smiley was from me." }],
        party_lounge_7: [{ on: [0], who: "chef", text: "I thought so too." }],
        party_outside_2: [{ on: [2], who: "egon", text: "He was hugging the ladder." }],
        party_outside_3: [
            { on: [0], who: "kevin", text: "i thought you were waving" },
            { on: [1], who: "chantal", text: "there COULD have been one" }
        ],
        party_outside_4: [{ on: [0], who: "markus", text: "He rang on Monday." }],
        party_outside_5: [{ on: [0], who: "elster", text: "Cable ties are company property." }],
        party_toilet_6: [{ on: [1], who: "kevin", text: "didn't work" }],
        party_toilet_7: [
            { on: [1], who: "egon", text: "I do." },
            { on: [2], who: "egon", text: "Clean job." }
        ],
        cof_note: [
            { on: [0], who: "kevin", text: "that's my password too. well, was" },
            { on: [1], who: "gabi", text: "Well? Whose was it?" }
        ],
        cof_donut_1: [{ on: [0], who: "elster", text: "Serviettes: one. Doughnut: not on record." }],
        cof_boss_1: [
            { on: [0], who: "chef", text: "Twelve minutes. I timed it." },
            { on: [2], who: "chef", text: "The consultant never got in touch." }
        ],
        cof_empty_1: [
            { on: [0], who: "egon", text: "I stop reading at two exclamation marks." },
            { on: [2], who: "egon", text: "New dent. The old one was mine." }
        ],
        cof_newbie_1: [{ on: [0], who: "elster", text: "Into which till?" }],
        cof_worker_1: [{ on: [1], who: "egon", text: "The man's looking for his hammer." }],
        cof_revolte_1: [{ on: [2], who: "egon", text: "Glued the crack." }],
        cof_meeting_1: [
            { on: [0], who: "chantal", text: "that was kale. and you were really good" },
            { on: [1], who: "chantal", text: "we did notice" }
        ],
        cof_milk_1: [{ on: [1], who: "egon", text: "Pulled the fridge out. Pushed it back." }],
        cof_loot_1: [
            { on: [0], who: "egon", text: "Mine was nearly full too." },
            { on: [1], who: "egon", text: "I was behind the door." }
        ],
        cof_table_1: [
            { on: [0], who: "egon", text: "Too tight." },
            { on: [2], who: "elster", text: "High table written off, 189 euros. Reason?", back: "It wobbled." }
        ],
        cof_hack_1: [{ on: [1], who: "kevin", text: "you forgot B and A" }],
        cof_premium_hack_1: [{ on: [2], who: "chef", text: "Who has been at my cup?" }],
        cof_descaling_1: [{ on: [0], who: "egon", text: "Good sign. It stays." }],
        cof_spill_1: [{ on: [2], who: "gabi", text: "That was Mr Wuttke. He's all right." }],
        cof_elster_fight_1: [
            { on: [0], who: "elster", text: "I had rinsed it out." },
            { on: [1], who: "elster", text: "My throat has gone down again." }
        ],
        cof_salary_rumor_1: [
            { on: [0], who: "elster", text: "It was 480." },
            { on: [1], who: "chantal", text: "made you a spreadsheet. in colour" }
        ],
        cof_markus_flex_1: [{ on: [1], who: "markus", text: "36 instalments. Practically the same thing." }],
        cof_gabi_sad_1: [
            { on: [0], who: "gabi", text: "Spike the Second is on the windowsill. I've told him about you." },
            { on: [2], who: "gabi", text: "To the car park and three times round it." }
        ],
        cof_machine_broke_1: [
            { on: [0], who: "egon", text: "It'll hold. Don't touch." },
            { on: [2], who: "chef", text: "It was fourteen pages." }
        ],
        cof_kevin_learn_1: [
            { on: [1], who: "kevin", text: "i SAW him" },
            { on: [2], who: "kevin", text: "where does the post come out if you're on holiday" }
        ],
        cof_kevin_learn_2c: [{ on: [0], who: "gunter", text: "Those were mine." }],
        cof_birthday_cake_1: [{ on: [2], who: "chantal", text: "that was YOU?? i hadn't had any" }],
        cof_elevator_stuck_1: [
            { on: [1], who: "egon", text: "There were two of them." },
            { on: [2], who: "markus", text: "You nodded. Contract's on its way." }
        ],
        cof_miracle_1: [
            { on: [1], who: "chef", text: "And what was underneath it?" },
            { on: [2], who: "egon", text: "The phone was me." }
        ],
        cof_silence_1: [{ on: [2], who: "gabi", text: "Staff meeting. It was in the calendar." }],
        cof_cookie_luck_1: [{ on: [0], who: "elster", text: "Biscuits are not part of the dress code." }],
        cof_disaster_1: [{ on: [1], who: "kevin", text: "there's one left. i had a bad day" }],
        cof_sugar_1: [{ on: [2], who: "elster", text: "Sugar: 214 sachets short." }],
        cof_mold_1: [
            { on: [1], who: "gunter", text: "He is very nice once you know him." },
            { on: [2], who: "egon", text: "Opened the drain. Closed the drain." }
        ],
        cof_catering_1: [{ on: [0], who: "chef", text: "That is the list for the golf tournament." }],
        cof_bulletin_board: [{ on: [0], who: "kevin", text: "it does rainbow now" }],
        cof_kevin_hack_1: [
            { on: [1], who: "kevin", text: "ok it runs on the printer now" },
            { on: [2], who: "elster", text: "Electricity, fridge: up 400 per cent." }
        ],
        cof_chantal_tiktok_1: [
            { on: [0], who: "chantal", text: "that wasn't acting, i had foam in my lungs" },
            { on: [2], who: "chantal", text: "your back got more hearts than me. i'm not cross" }
        ],
        cof_ceo_trap_1: [
            { on: [0], who: "chef", text: "No." },
            { on: [1], who: "chef", text: "That will be 5.60 euros." }
        ],
        cof_egon_fix_1: [
            { on: [1], who: "egon", text: "Need that screw back. It's whistling." },
            { on: [2], who: "egon", text: "Still true." }
        ],
        cof_elster_audit_1: [
            { on: [0], who: "elster", text: "I did not smile." },
            { on: [2], who: "elster", text: "0.34 euros." }
        ],
        cof_markus_pitch_1: [{ on: [1], who: "markus", text: "It's a TRAPEZIUM." }],
        cof_descale_absurd_1: [{ on: [2], who: "egon", text: "My toothbrush." }],
        cof_swiss_choc_1: [
            { on: [0], who: "elster", text: "Lost property is to be handed in within three days. Does it contain nuts?" },
            { on: [1], who: "kevin", text: "i thought the question mark was for me" }
        ],
        cof_stolen_sandwich_1: [
            { on: [0], who: "markus", text: "That was MY pastrami.", back: "It had no inventory number." },
            { on: [1], who: "egon", text: "It was good." }
        ],
        cof_dance_1: [{ on: [0], who: "chef", text: "Two investors asked after you." }],
        cof_advent_july: [{ on: [1], who: "chantal", text: "it's staying up till Easter" }],
        cof_elster_razzia: [
            { on: [0], who: "elster", text: "I saw that.", back: "It was still good." },
            { on: [1], who: "elster", text: "The chocolate is not on the list." }
        ],
        cof_ceo_maschine: [{ on: [0], who: "chef", text: "What is button 1?" }],
        cof_entkalken: [{ on: [2], who: "chef", text: "A coffee with character at last." }],
        cof_markus_termin: [
            { on: [0], who: "markus", text: "Got him. The client." },
            { on: [2], who: "markus", text: "And what does button 3 do?" }
        ],
        cof_kaffeekasse: [
            { on: [1], who: "gabi", text: "The weather really was lovely, though." },
            { on: [3], who: "elster", text: "Surplus: 3.20 euros. Please account for this." }
        ],
        cof_falle_bio: [{ on: [1], who: "chantal", text: "i KNEW it. (i didn't)" }],
        cof_falle_letzte_tasse: [{ on: [1], who: "elster", text: "0.9 centimetres." }],
        cof_schacht_1: [{ on: [0], who: "elster", text: "It really does not forget." }],
        cof_deka_1: [{ on: [1], who: "egon", text: "'NUTS M6' has cocoa in it." }],
        cof_automat_1: [{ on: [0], who: "elster", text: "Mr Kowalski is sending invoices." }],
        cof_orgone_1: [{ on: [2], who: "markus", text: "THERE WERE PEARS IN THERE TOO." }],
        srv_lore_1: [{ on: [0], who: "elster", text: "There is something about me in there too. It is wrong." }],
        srv_sleep_1: [
            { on: [0], who: "egon", text: "Roof was crooked. Put a batten in." },
            { on: [1], who: "egon", text: "Leave the calendar." }
        ],
        srv_bernd_1: [{ on: [1], who: "kevin", text: "you did tell him" }],
        srv_mining_1: [{ on: [0], who: "kevin", text: "not mine. (don't ask)" }],
        srv_cable_1: [{ on: [0], who: "kevin", text: "signed it after all" }],
        srv_drink_1: [{ on: [1], who: "gunter", text: "Thank you very much for the can." }],
        srv_extinguisher_1: [
            { on: [1], who: "egon", text: "The patch is still there." },
            { on: [2], who: "egon", text: "Eight. Under the handle." }
        ],
        srv_manual_1: [{ on: [1], who: "egon", text: "Table's level again. On volume 2." }],
        srv_rat_1: [
            { on: [0], who: "gunter", text: "He prefers the ones with sprinkles." },
            { on: [2], who: "gunter", text: "Please do not kick." }
        ],
        srv_cold_1: [
            { on: [1], who: "egon", text: "Door's come. Elster's got the bill." },
            { on: [2], who: "egon", text: "You missed the end. They got married." }
        ],
        srv_red_1: [{ on: [2], who: "chef", text: "The thumbs-up was for me." }],
        srv_illegal_1: [{ on: [0], who: "elster", text: "The sofa is on the inventory." }],
        srv_raccoon_1: [
            { on: [0], who: "egon", text: "He does." },
            { on: [1], who: "egon", text: "He sorted the recycling." }
        ],
        srv_floppy_1: [
            { on: [1], who: "kevin", text: "ok but where does it go in" },
            { on: [2], who: "egon", text: "Thanks." }
        ],
        srv_found_stuff: [{ on: [1], who: "markus", text: "Been looking for those for days! The whale's for my mindset.", back: "They are at reception." }],
        srv_loose_rack_1: [{ on: [0], who: "egon", text: "Sweet." }],
        srv_cable_mess_1: [{ on: [0], who: "egon", text: "It won't." }],
        srv_door_stuck_1: [{ on: [2], who: "egon", text: "It's said that since 2003." }],
        srv_pw_list_1: [{ on: [1], who: "gunter", text: "The printer is all right." }],
        srv_crying_elster: [
            { on: [1], who: "elster", text: "He is better. Thank you." },
            { on: [2], who: "elster", text: "You walked into the bucket." }
        ],
        srv_update_fail_1: [{ on: [0], who: "elster", text: "I should like the blue back." }],
        srv_consultant_fail_1: [{ on: [0], who: "elster", text: "That comes to 1,000 euros for each per cent." }],
        srv_dust_disaster_1: [{ on: [1], who: "egon", text: "Gave the eye an eyebrow." }],
        srv_overheat_warning_1: [
            { on: [0], who: "kevin", text: "i thought you were waving at ME" },
            { on: [1], who: "chef", text: "WHERE is my fan?" }
        ],
        srv_legacy_tape_1: [{ on: [0], who: "egon", text: "Lid's up again." }],
        srv_egon_stash_1: [
            { on: [0], who: "egon", text: "The one for drinking is on the left." },
            { on: [2], who: "egon", text: "It's 9998 now." }
        ],
        srv_crypto_miner_1: [
            { on: [0], who: "kevin", text: "silver OR matt black, you can still change it" },
            { on: [1], who: "kevin", text: "huh only three cents today" }
        ],
        srv_intern_access: [{ on: [3], who: "chef", text: "He is not called Kevin. I have checked." }],
        srv_cable_spaghetti_1: [{ on: [0], who: "kevin", text: "14 kilos" }],
        srv_disco_led_1: [{ on: [0], who: "chef", text: "Well, was it one?" }],
        srv_ac_failure_1: [{ on: [0], who: "kevin", text: "the strawberry was mine" }],
        srv_legacy_1: [{ on: [1], who: "gunter", text: "Good day to you too." }],
        srv_ghost_1: [{ on: [1], who: "gunter", text: "I blinked." }],
        srv_alarm_stuck_1: [{ on: [1], who: "egon", text: "Three one. I was there." }],
        srv_hdd_destroy_1: [{ on: [2], who: "elster", text: "In WHICH bin?" }],
        srv_acid_1: [{ on: [2], who: "elster", text: "Rüdiger is one bag short." }],
        srv_rack_slip_1: [
            { on: [1], who: "egon", text: "Finished the tyre first." },
            { on: [2], who: "kevin", text: "can do smoke on the water now" }
        ],
        srv_coffee_cup_1: [{ on: [1], who: "chantal", text: "THAT WAS MINE", back: "It was very good." }],
        srv_spilled_screws_1: [
            { on: [0], who: "gunter", text: "Thank you, that is enough now." },
            { on: [1], who: "gunter", text: "The cog back, please." }
        ],
        srv_awkward_1: [
            { on: [0], who: "elster", text: "I saw nothing." },
            { on: [2], who: "kevin", text: "photo 3 is actually good, can you send me it" }
        ],
        srv_tool_desk: [{ on: [2], who: "egon", text: "I've got the other one." }],
        srv_reel: [
            { on: [0], who: "chantal", text: "you DID breathe" },
            { on: [2], who: "chantal", text: "i've put a lamp next to it" }
        ],
        srv_cloud: [
            { on: [0], who: "markus", text: "Client wants to know if it comes in white." },
            { on: [2], who: "markus", text: "Client's thrilled. He's scanning now." }
        ],
        srv_ceo_visit: [{ on: [1], who: "chef", text: "I have slept better since the calibration." }],
        srv_gabi_tipp: [
            { on: [0], who: "elster", text: "What signature?" },
            { on: [1], who: "gabi", text: "It's still up." }
        ],
        srv_folder_2009: [{ on: [1], who: "egon", text: "The chair's still there." }],
        srv_usv_beep: [{ on: [0], who: "kevin", text: "beep" }],
        srv_egon_deal: [{ on: [2], who: "egon", text: "Canteen's asking." }],
        srv_patch23: [
            { on: [0], who: "gabi", text: "That was my radio." },
            { on: [2], who: "egon", text: "The uncle's right too." }
        ],
        srv_fremder_stick: [{ on: [1], who: "markus", text: "That was 400 memories, man.", back: "I still have the one with the sunglasses." }],
        srv_doku_todo: [{ on: [2], who: "kevin", text: "i'm on rack 1" }],
        srv_falle_tape: [
            { on: [0], who: "kevin", text: "i made a wish" },
            { on: [1], who: "elster", text: "FM-12 is out of date. Please use FM-12b." }
        ],
        srv_praktikant_zettel: [{ on: [0], who: "elster", text: "It rang me as well." }],
        srv_wlp_1: [{ on: [0], who: "kevin", text: "mayo's supposed to be better" }],
        srv_ntp_1: [{ on: [2], who: "gunter", text: "I need those four minutes." }],
        srv_egon_kabel_1: [{ on: [0], who: "egon", text: "Haven't forgotten." }],
        srv_marder_1: [
            { on: [0], who: "gunter", text: "The big one is not mine." },
            { on: [3], who: "gunter", text: "Twice means yes." }
        ],
        srv_nachtjob_1: [{ on: [0], who: "gabi", text: "Lemon. All you had to do was come over." }],
        srv_egon_foehn: [{ on: [1], who: "egon", text: "The eleventh is off the toaster. Back to me." }],
        rep_kevin_story_1: [
            { on: [1], who: "kevin", text: "saw you look it up, sensei" },
            { on: [2], who: "kevin", text: "me" }
        ],
        rep_kevin_story_2a: [{ on: [0], who: "kevin", text: "have you still got it", back: "In the drawer, at the front." }],
        rep_kevin_story_2b: [
            { on: [1], who: "egon", text: "Hole stays. I've painted Sicily in." },
            { on: [2], who: "elster", text: "I returned the regards." }
        ],
        rep_kevin_story_2c: [{ on: [0], who: "kevin", text: "you could've left out the bit with the cap" }],
        rep_kevin_simple_good_2a: [{ on: [0], who: "kevin", text: "gran says you should come round for dinner" }],
        rep_kevin_simple_good_2b: [{ on: [1], who: "kevin", text: "YOU STARTED IT" }],
        rep_kevin_simple_good_2c: [{ on: [0], who: "kevin", text: "47 subscribers, 46 of them from omsk" }],
        rep_kevin_simple_bad_1: [{ on: [2], who: "kevin", text: "the thumb's my wallpaper now" }],
        rep_kevin_simple_bad_2b: [{ on: [1], who: "kevin", text: "REMATCH" }],
        rep_kevin_simple_bad_2c: [
            { on: [0], who: "kevin", text: "it's at 60 per cent" },
            { on: [1], who: "elster", text: "Might I see it?" }
        ],
        rep_kevin_nemesis_1: [{ on: [2], who: "kevin", text: "the coffee was good. not telling anyone though" }],
        rep_kevin_nemesis_2a: [{ on: [1], who: "kevin", text: "kept the scraper" }],
        rep_kevin_nemesis_2b: [{ on: [1], who: "kevin", text: "i've still got one" }],
        rep_kevin_nemesis_2c: [{ on: [2], who: "kevin", text: "i'd have been no 215. left it in the end" }],
        rep_kevin_filler_good_1: [
            { on: [0], who: "kevin", text: "they do PURPLE now!! left one on your desk" },
            { on: [2], who: "chef", text: "I have never been so productive." }
        ],
        rep_kevin_filler_good_2: [{ on: [1], who: "kevin", text: "which pan" }],
        rep_kevin_filler_bad_1: [{ on: [0], who: "kevin", text: "changed it!! it's got a 2 on the end now" }],
        rep_kevin_filler_bad_2: [{ on: [2], who: "kevin", text: "ate the sandwich anyway" }],
        rep_chantal_story_1: [{ on: [1], who: "chantal", text: "i'll pay you back for the coffee. some time" }],
        rep_chantal_story_2a: [{ on: [0], who: "chantal", text: "real gold!! (nearly)" }],
        rep_chantal_story_2b: [{ on: [1], who: "chantal", text: "they pinch" }],
        rep_chantal_story_2c: [{ on: [0], who: "chef", text: "Almost." }],
        rep_chantal_simple_good_1: [{ on: [1], who: "chantal", text: "New York's asking after the dog" }],
        rep_chantal_simple_good_2a: [{ on: [2], who: "chantal", text: "Turmeric says hi" }],
        rep_chantal_simple_good_2c: [{ on: [1], who: "chantal", text: "it WAS the light" }],
        rep_chantal_bad_2a: [
            { on: [0], who: "chef", text: "Where does the glitter come from, by the way?" },
            { on: [1], who: "elster", text: "Desk, stapler, cup: one item on the inventory from now on." }
        ],
        rep_chantal_bad_2b: [{ on: [0], who: "chef", text: "The 38 fits." }],
        rep_chantal_bad_2c: [{ on: [2], who: "chantal", text: "512 by now, i put the dog in" }],
        rep_chantal_nemesis_1: [{ on: [0], who: "gabi", text: "I've kept one. For your birthday." }],
        rep_chantal_nemesis_2a: [{ on: [1], who: "chantal", text: "thanks. really" }],
        rep_chantal_nemesis_2c: [{ on: [1], who: "chantal", text: "i'm coming to check on Friday" }],
        rep_chantal_filler_good_1: [{ on: [0], who: "elster", text: "What figure was in there before?" }],
        rep_chantal_filler_bad_1: [{ on: [0], who: "chantal", text: "it's flowing again" }],
        rep_egon_story_1: [
            { on: [0], who: "egon", text: "You've still got the pliers." },
            { on: [2], who: "egon", text: "Princess." }
        ],
        rep_egon_story_2a: [
            { on: [0], who: "kevin", text: "it was only two hours" },
            { on: [2], who: "egon", text: "Not the third door." }
        ],
        rep_egon_story_2c: [{ on: [1], who: "egon", text: "Got two more." }],
        rep_egon_simple_good_1: [{ on: [1], who: "egon", text: "Line won't come off." }],
        rep_egon_simple_good_2a: [{ on: [0], who: "egon", text: "Broom's holding." }],
        rep_egon_simple_good_2b: [
            { on: [1], who: "egon", text: "Put a door in." },
            { on: [2], who: "egon", text: "Issue 12 is new." }
        ],
        rep_egon_simple_bad_1: [
            { on: [0], who: "egon", text: "9.2." },
            { on: [1], who: "egon", text: "Size nine. Left heel's worn." }
        ],
        rep_egon_simple_bad_2a: [{ on: [1], who: "egon", text: "What?" }],
        rep_egon_simple_bad_2b: [{ on: [1], who: "egon", text: "Scissors were in the bin. Fixed them." }],
        rep_egon_simple_bad_2c: [
            { on: [1], who: "egon", text: "The boiler suit is good." },
            { on: [2], who: "egon", text: "Suits you, the hat." }
        ],
        rep_egon_nemesis_2a: [{ on: [2], who: "egon", text: "44. One's missing." }],
        rep_egon_nemesis_2b: [{ on: [2], who: "egon", text: "Third place." }],
        rep_egon_filler_good_2: [{ on: [1], who: "egon", text: "Well?" }],
        rep_egon_filler_bad_1: [{ on: [1], who: "egon", text: "Good fan." }],
        rep_ceo_story_1: [
            { on: [0], who: "chef", text: "I do not know that song." },
            { on: [1], who: "elster", text: "There is a second recording." }
        ],
        rep_ceo_story_2a: [
            { on: [0], who: "elster", text: "The six per cent is still on my desk." },
            { on: [1], who: "gabi", text: "The corner was me." }
        ],
        rep_ceo_story_2b: [{ on: [2], who: "chef", text: "It is back." }],
        rep_ceo_story_2c: [
            { on: [0], who: "kevin", text: "akhjdf874 runs fine on mine" },
            { on: [1], who: "kevin", text: "still running" }
        ],
        rep_ceo_simple_good_1: [
            { on: [1], who: "chef", text: "I can still feel it." },
            { on: [2], who: "elster", text: "Three millimetres too wide on the left." }
        ],
        rep_ceo_simple_good_2a: [{ on: [1], who: "bello" }],
        rep_ceo_simple_good_2c: [{ on: [2], who: "chef", text: "Can you do sushi as well?" }],
        rep_ceo_simple_bad_1: [{ on: [1], who: "elster", text: "The lawnmower has arrived. Where do you want it?" }],
        rep_ceo_simple_bad_2b: [{ on: [2], who: "chef", text: "It is taking a while, this inspection." }],
        rep_ceo_simple_bad_2c: [{ on: [2], who: "chef", text: "By when?" }],
        rep_ceo_nemesis_1: [{ on: [1], who: "chef", text: "What exactly do you know?", back: "Enough." }],
        rep_ceo_filler_good_1: [{ on: [1], who: "chef", text: "Brilliant! Whose idea was this?" }],
        rep_ceo_filler_good_2: [{ on: [1], who: "chef", text: "The lamp was in the wrong place." }],
        rep_ceo_filler_bad_2: [{ on: [0], who: "chef", text: "Where were you for point four?" }],
        rep_elster_story_1: [
            { on: [0], who: "elster", text: "I do have hobbies." },
            { on: [1], who: "elster", text: "There are 64 by now." }
        ],
        rep_elster_story_2a: [{ on: [1], who: "elster", text: "Minus 300 grams." }],
        rep_elster_story_2b: [{ on: [1], who: "elster", text: "He weighs 5.8 kilos. That is fur." }],
        rep_elster_story_2c: [{ on: [2], who: "elster", text: "One has turned up. In my folder." }],
        rep_elster_simple_good_1: [{ on: [0], who: "elster", text: "The coin is still there." }],
        rep_elster_simple_good_2b: [{ on: [1], who: "elster", text: "Nor is the duplicate." }],
        rep_elster_simple_good_2c: [{ on: [1], who: "elster", text: "There is a second video." }],
        rep_elster_simple_bad_1: [
            { on: [0], who: "elster", text: "0.20 euros under the copier. Secured." },
            { on: [1], who: "elster", text: "In 2019 the machine used a different typeface." }
        ],
        rep_elster_simple_bad_2b: [{ on: [1], who: "elster", text: "My eyes are excellent." }],
        rep_elster_nemesis_1: [{ on: [1], who: "elster", text: "Four minutes above average." }],
        rep_elster_nemesis_2a: [{ on: [1], who: "elster", text: "I am still watching you.", back: "Likewise." }],
        rep_elster_nemesis_2b: [{ on: [0], who: "kevin", text: "what swivel chair" }],
        rep_elster_nemesis_2c: [{ on: [0], who: "elster", text: "The carbon copy was for the files." }],
        rep_elster_filler_good_2: [{ on: [0], who: "elster", text: "He was only next door for a moment." }],
        rep_elster_filler_bad_1: [{ on: [0], who: "elster", text: "402-B. Please correct and initial." }],
        rep_elster_filler_bad_2: [{ on: [0], who: "elster", text: "The shouting: 11 seconds." }],
        rep_markus_story_1: [{ on: [0], who: "markus", text: "Client says it thinks very thoroughly." }],
        rep_markus_story_2c: [{ on: [0], who: "kevin", text: "i dream in yellow" }],
        rep_markus_simple_good_1: [{ on: [2], who: "markus", text: "Can't switch the projector off in the meeting room." }],
        rep_markus_simple_good_2b: [{ on: [2], who: "markus", text: "Series 4 is weak." }],
        rep_markus_simple_good_2c: [{ on: [2], who: "elster", text: "Eleven headsets?" }],
        rep_markus_simple_bad_1: [{ on: [0], who: "kevin", text: "said hello too. now there's music" }],
        rep_markus_simple_bad_2b: [
            { on: [0], who: "markus", text: "At least the chair listened." },
            { on: [2], who: "markus", text: "Four by now. And two submarines." }
        ],
        rep_markus_simple_bad_2c: [{ on: [2], who: "markus", text: "Your quote's too high." }],
        rep_markus_nemesis_1: [{ on: [1], who: "markus", text: "Dry cleaning: 84 euros. Kai-Uwe's still crying." }],
        sq_cake_1: [
            { on: [0], who: "chef", text: "It is STILL mine." },
            { on: [2], who: "chantal", text: "you were LISTENING??" }
        ],
        sq_cake_2a: [{ on: [0], who: "kevin", text: "chair's back. sorry again" }],
        sq_cake_2c: [{ on: [1], who: "chef", text: "My wife is asking for the recipe." }],
        sq_fire_1: [{ on: [1], who: "elster", text: "The biscuits had been counted." }],
        sq_fire_2b: [{ on: [1], who: "kevin", text: "i still don't know who sent me those" }],
        sq_fire_2c: [{ on: [0], who: "chef", text: "Have you got another of those bars?" }],
        sq_usb_1: [{ on: [0], who: "egon", text: "There's four under there." }],
        sq_usb_2a: [{ on: [0], who: "chef", text: "How far have you got? And what do you think of the caretaker?" }],
        sq_usb_2b: [{ on: [1], who: "gabi", text: "The second track wasn't bad at all." }],
        sq_printer_1: [{ on: [2], who: "chef", text: "I thought it was catching." }],
        sq_printer_2b: [{ on: [1], who: "kevin", text: "went home specially for those snowshoes" }],
        sq_investigation: [
            { on: [0], who: "bello" },
            { on: [1], who: "chef", text: "Did he confess?" }
        ],
        sq_investigation_2a: [
            { on: [0], who: "chantal", text: "i NEARLY had it" },
            { on: [1], who: "chef", text: "Well, he IS a fine one." },
            { on: [2], who: "bello" }
        ],
        sq_investigation_2b: [{ on: [2], who: "chef", text: "Nine times?" }],
        sq_investigation_2c: [{ on: [1], who: "kevin", text: "that doughnut was still good" }],
        sq_loose_cable_2b: [{ on: [1], who: "chef", text: "One can also make out the time." }],
        sq_package_open_2a: [{ on: [0], who: "chef", text: "Can we get any more of those?" }],
        sq_package_open_2c: [{ on: [2], who: "chef", text: "There are three parts left over now." }],
        sq_shelf_1: [{ on: [0], who: "egon", text: "Marble's still there." }],
        sq_shelf_2b: [{ on: [1], who: "gabi", text: "That was MY Tipp-Ex." }],
        sq_chair_1: [
            { on: [0], who: "chef", text: "It never sighed for me." },
            { on: [2], who: "egon", text: "Good chair." }
        ],
        sq_chair_2: [{ on: [1], who: "chef", text: "You got the second verse wrong." }],
        sq_janitor_talk: [
            { on: [0], who: "egon", text: "NOBODY. That includes books." },
            { on: [1], who: "egon", text: "The best bit came after the corner." }
        ],
        sq_archive_find: [
            { on: [0], who: "gabi", text: "There's one missing." },
            { on: [1], who: "gabi", text: "I know that thumb." }
        ],
        sq_archive_find_2a: [{ on: [1], who: "gabi", text: "I've still got the little bag." }],
        sq_toner_trap: [
            { on: [0], who: "elster", text: "It was a very quiet cough." },
            { on: [1], who: "elster", text: "Whoops." }
        ],
        sq_toner_trap_2b: [{ on: [0], who: "elster", text: "It came off after four days." }],
        sq_fresh_air: [{ on: [1], who: "markus", text: "My lip was back to its normal size by Thursday." }],
        sq_package_help: [{ on: [1], who: "chantal", text: "i really HAD cancelled it" }],
        sq_alarm_fail_1: [{ on: [1], who: "egon", text: "Clown." }],
        sq_alarm_fail_2: [{ on: [1], who: "kevin", text: "the helmet fitted me. just saying" }],
        sq_elster_blockade_1: [
            { on: [0], who: "elster", text: "The kidneys have recovered." },
            { on: [3], who: "elster", text: "Plain milk chocolate would have done as well." }
        ],
        sq_elster_blockade_2: [{ on: [0], who: "kevin", text: "it was the best croissant of my life" }],
        sq_manual_read_1: [{ on: [1], who: "chef", text: "What level are you on now?" }],
        sq_manual_read_2a: [{ on: [1], who: "kevin", text: "the other half wasn't done yet either" }],
        sq_lost_stick_1: [{ on: [2], who: "gabi", text: "IN THE TOILET?" }],
        sq_cable_hunt_1: [
            { on: [0], who: "elster", text: "500 labels. Cost centre?" },
            { on: [1], who: "kevin", text: "i told him it'd be all right" }
        ],
        sq_fire_drill_1: [
            { on: [0], who: "chef", text: "I wrote down 'waste paper basket'." },
            { on: [1], who: "elster", text: "You were filed under M for missing." },
            { on: [2], who: "chef", text: "Eight. I pressed it too late." }
        ],
        sq_fire_drill_2b: [{ on: [0], who: "kevin", text: "the carnation was from me. i just thought" }],
        sq_perfect_script_1: [{ on: [2], who: "kevin", text: "and?? what did it say" }],
        sq_security_audit_2a: [{ on: [1], who: "kevin", text: "at least there were biscuits" }],
        sq_gabi_pc: [
            { on: [0], who: "gabi", text: "I meant that curtsy." },
            { on: [1], who: "gabi", text: "They were the jam ones." },
            { on: [2], who: "gabi", text: "The mouse was two centimetres further to the left." }
        ],
        sq_boss_chair: [
            { on: [0], who: "chef", text: "Where is my bubble wrap?" },
            { on: [1], who: "chef", text: "I was in it." },
            { on: [2], who: "chef", text: "Setting three is better." }
        ],
        sq_dog_found_1: [{ on: [0], who: "chef", text: "He has the best figures in the building." }],
        sq_dog_found_2a: [{ on: [0], who: "elster", text: "2019 has gone wavy." }],
        sq_dog_found_2b: [{ on: [0], who: "bello" }],
        sq_parking_1: [
            { on: [1], who: "egon", text: "Clean bow." },
            { on: [2], who: "chef", text: "It was." }
        ],
        sq_smile_gate_2a: [{ on: [2], who: "kevin", text: "i was SCARED that day" }],
        sq_smile_gate_2c: [{ on: [1], who: "chef", text: "I had nothing to eat that day." }],
        sq_desk_rise_1: [{ on: [1], who: "egon", text: "The cheesecake's mine." }],
        sq_desk_rise_2b: [
            { on: [0], who: "kevin", text: "got chips in the end. thanks" },
            { on: [1], who: "egon", text: "Size nine." }
        ],
        sq_desk_rise_2c: [{ on: [1], who: "chantal", text: "it's at 90 euros, shall i??" }],
        sq_shredder_2a: [{ on: [0], who: "egon", text: "Found half a name." }],
        sq_shredder_2b: [{ on: [2], who: "kevin", text: "done three now. one's from 2014" }],
        sq_shredder_2c: [
            { on: [0], who: "elster", text: "I have changed it." },
            { on: [2], who: "chef", text: "In series ten she sells the practice." }
        ],
        sq_elster_cat_2a: [{ on: [0], who: "elster", text: "Rüdiger had the rest." }],
        sq_elster_cat_2c: [{ on: [1], who: "elster", text: "The envelope came from your drawer." }],
        sq_shredder_puzzle_1: [{ on: [1], who: "elster", text: "One always starts with the corners." }],
        sq_shredder_puzzle_2a: [{ on: [2], who: "elster", text: "There were three candles." }],
        sq_shredder_puzzle_2c: [
            { on: [0], who: "elster", text: "The pen was a loan." },
            { on: [2], who: "kevin", text: "she made me a tea" }
        ],
        sq_fragile_drive_1: [{ on: [1], who: "egon", text: "Thanks. They were on offer." }],
        sq_fragile_drive_2c: [{ on: [1], who: "chantal", text: "the sheep is called Uwe" }],
        sq_boss_fight_hallway_1: [{ on: [0], who: "markus", text: "It was my room." }],
        sq_printer_jam_2a: [{ on: [1], who: "chef", text: "Your hair was very soft." }],
        sq_printer_jam_2b: [{ on: [1], who: "elster", text: "Cost centre 0815, panic." }],
        sq_crying_intern_1: [{ on: [0], who: "kevin", text: "i know what that's like" }],
        sq_wrong_delivery_1: [
            { on: [0], who: "elster", text: "You did not ask me." },
            { on: [1], who: "gabi", text: "In the SUN." }
        ],
        sq_wrong_delivery_2a: [{ on: [1], who: "elster", text: "One could hear it." }],
        sq_wrong_delivery_2c: [{ on: [0], who: "egon", text: "By the fourth 'Unbelievable' I knew." }],
        sq_drafty_door_1: [
            { on: [0], who: "egon", text: "Toe was broken." },
            { on: [1], who: "egon", text: "The sparrow's called Horst." }
        ],
        sq_elearning_1: [{ on: [2], who: "kevin", text: "can i borrow that watch" }],
        sq_elearning_2c: [
            { on: [0], who: "markus", text: "You talk in your sleep, by the way, tiger." },
            { on: [1], who: "markus", text: "I bled once." }
        ],
        sq_workout_1: [
            { on: [1], who: "chantal", text: "you're on the list now. every Tuesday" },
            { on: [2], who: "chantal", text: "we could hear you" }
        ],
        sq_dance_2a: [{ on: [1], who: "chantal", text: "the backwards one's great too" }],
        sq_awkward_2b: [{ on: [1], who: "kevin", text: "the door was really clean" }],
        sq_fire_ext_1: [{ on: [2], who: "egon", text: "There's one missing from 312." }],
        sq_fire_ext_2a: [{ on: [1], who: "kevin", text: "can i have the charger back" }],
        sq_fire_ext_2b: [{ on: [0], who: "egon", text: "Wasn't dandruff." }],
        sq_temp_1: [{ on: [1], who: "gabi", text: "Comes off with nail polish remover." }],
        sq_salary_leak: [
            { on: ["loot_it"], who: "kevin", text: "the danger money's because of YOU" },
            { on: ["leak_who"], who: "elster", text: "Your enquiry has been received. Processing: no." }
        ],
        sq_phone_parking_taped: [{ on: ["end_egon"], who: "egon", text: "That was my tape." }],
        sq_phone_parking_blocked: [{ on: ["end_key"], who: "chef", text: "Second gear sticks." }],
        sq_food_bowl_delivery: [{ on: ["bowl_birds"], who: "egon", text: "The avocado is still lying there." }],
        sq_chantal_help: [{ on: ["insta_model"], who: "chantal", text: "you're blinking in ALL of them" }],
        sq_team_gossip_2: [{ on: ["gossip_tie"], who: "chef", text: "They are mallards." }],
        sq_phone_ceo_smarthome: [
            { on: ["res_fix"], who: "chef", text: "It is Wichtig1234 now." },
            { on: ["res_refuse"], who: "chef", text: "From behind. Purely in theory." },
            { on: ["robot_sofa"], who: "chef", text: "The trophy was for attendance." }
        ],
        sq_phone_kevin_crypto: [
            { on: ["res_blackmail"], who: "kevin", text: "six cents now, godfather" },
            { on: ["res_ignore"], who: "kevin", text: "it's 71 degrees. in case you're interested" }
        ],
        sq_phone_chantal_home: [
            { on: ["res_chan_mad"], who: "chantal", text: "Meanie" },
            { on: ["res_chan_happy"], who: "elster", text: "Boots, size 39. Cost centre?" }
        ],
        sq_teams_ceo_panic: [
            { on: ["pull_cable"], who: "chef", text: "I no longer hate you." },
            { on: ["mac_guess"], who: "chef", text: "The digger is called Bodo." }
        ],
        sq_crypto_kai: [{ on: ["funny"], who: "markus", text: "Offer him Mayfair next time." }],
        sq_bday_1: [
            { on: [0], who: "gabi", text: "I still carry the hole punch." },
            { on: [1], who: "chantal", text: "IT HAD MY NAME ON IT" }
        ],
        call_kevin: [
            { on: [0], who: "kevin", text: "i did get up again later" },
            { on: [1], who: "kevin", text: "i'm on page 41" }
        ],
        call_ceo: [{ on: [2], who: "chef", text: "It is at 84 today." }],
        call_markus: [
            { on: [0], who: "markus", text: "Signed. Tape and all." },
            { on: [2], who: "markus", text: "I STILL WANT PAPER." }
        ],
        call_sekretary_1: [
            { on: [1], who: "gabi", text: "It had chocolate sprinkles. I remember exactly." },
            { on: [2], who: "gabi", text: "I'd been looking for those gummy bears." }
        ],
        call_egon: [
            { on: [0], who: "egon", text: "Left it alone." },
            { on: [1], who: "kevin", text: "was it still half full" }
        ],
        call_chantal: [
            { on: [1], who: "chantal", text: "paragraph 4 was the worst" },
            { on: [2], who: "chantal", text: "what expenses" }
        ],
        call_kevin2: [{ on: [0], who: "kevin", text: "it starts with a P right" }],
        call_lena: [{ on: [0], who: "chef", text: "What presentation?" }],
        call_deaf: [{ on: [0], who: "kevin", text: "WHAT DID YOU WRITE" }],
        call_waiting_hell: [{ on: [2], who: "kevin", text: "i'd already practised two and four" }],
        call_kevin_microsoft: [{ on: [0], who: "kevin", text: "he was really nice though" }],
        call_mouse_in_printer: [{ on: [1], who: "gabi", text: "She was back on Friday." }],
        call_kevin_button_1: [{ on: ["res_panic"], who: "kevin", text: "elbows don't count" }],
        call_gabi_sugar: [
            { on: [0], who: "gabi", text: "I've got a new folder. You won't find it." },
            { on: [1], who: "gabi", text: "I owe you one." },
            { on: [2], who: "gabi", text: "MUSTARD." }
        ],
        call_elster_excel: [
            { on: [1], who: "elster", text: "The ticket is still open." },
            { on: [2], who: "elster", text: "He has mentioned you twice since." }
        ],
        call_climate_emergency: [{ on: [2], who: "egon", text: "Note's up. BLUE heats." }],
        call_boss_pocket: [
            { on: [0], who: "chef", text: "What did you hear?" },
            { on: [2], who: "chef", text: "Good." }
        ],
        call_boss_tunnel: [{ on: [1], who: "chef", text: "Then that is settled." }],
        call_pw_lost: [
            { on: [0], who: "chef", text: "Kindly black out this line." },
            { on: [2], who: "elster", text: "He told me as well." }
        ],
        call_time_1: [{ on: [1], who: "kevin", text: "that was NOT me" }],
        call_locked_in: [{ on: [1], who: "egon", text: "How do you know that?" }],
        call_recruit_1: [{ on: ["res_nothing"], who: "chef", text: "You might have told me that." }],
        call_canteen_fix: [{ on: [2], who: "kevin", text: "you still owe me 2.20" }],
        call_gabi_gossip_1: [{ on: [0], who: "gabi", text: "They're back together!" }],
        call_junior_2a: [{ on: [1], who: "kevin", text: "he's allowed. his mum said yes" }],
        mail_borrow_1: [{ on: [1], who: "chantal", text: "it's pink now" }],
        mail_borrow_2: [{ on: [0], who: "egon", text: "Stapler still works." }],
        mail_plant_1: [{ on: [0], who: "gabi", text: "It's behind glass now." }],
        mail_plant_2: [{ on: [0], who: "gabi", text: "One leaf's green. Just saying." }],
        mail_egon_ball: [
            { on: [0], who: "egon", text: "He sleeps with it." },
            { on: [1], who: "egon", text: "He's still looking for it." }
        ],
        mail_dog_1: [
            { on: [0], who: "bello" },
            { on: [1], who: "chantal", text: "you actually sneezed?" }
        ],
        mail_dog_bite: [{ on: [0], who: "bello" }],
        mail_chantal_mac: [{ on: [0], who: "chantal", text: "it's still stuttering" }],
        mail_chantal_cat: [{ on: [0], who: "chantal", text: "she's forgiven you" }],
        mail_thought_parking: [
            { on: [0], who: "chef", text: "It was my courtesy car." },
            { on: [1], who: "chef", text: "What did you write on that pad, by the way?" }
        ],
        mail_meeting_1: [{ on: [0], who: "chef", text: "I took it for wanderlust." }],
        mail_bonus_fail: [{ on: [0], who: "elster", text: "The voucher was transferable." }],
        mail_bet_1: [{ on: [0], who: "kevin", text: "never isn't a date" }],
        mail_xmas_vote: [
            { on: [0], who: "egon", text: "Got it framed now." },
            { on: [2], who: "kevin", text: "swot" }
        ],
        mail_ceo_blockchain: [{ on: [0], who: "chef", text: "One can taste it." }],
        mail_key_2: [{ on: [0], who: "gabi", text: "Say hello to the niece." }],
        mail_krause_fridge: [{ on: [0], who: "egon", text: "Tub's clean. Still smells." }],
        mail_cleaner_fridge: [{ on: [0], who: "elster", text: "I was wearing a peg on my nose." }],
        mail_legal_warning: [{ on: [0], who: "kevin", text: "part 6 was better" }],
        mail_kevin_noise: [{ on: [0], who: "kevin", text: "made it as far as the baker's" }],
        meet_review_1: [
            { on: ["res_klartext"], who: "kevin", text: "i meant that thumbs-up" },
            { on: ["res_nicken"], who: "egon", text: "Forty-nine. I've got one of them downstairs." }
        ],
        meet_synergie_1: [
            { on: ["res_vorfall"], who: "chantal", text: "eight. something happened in the corridor" },
            { on: ["res_stift"], who: "chef", text: "Does it write well?" },
            { on: ["res_chantal_allein"], who: "chantal", text: "four lines and three smileys. those were important" }
        ],
        meet_kennzahlen_1: [
            { on: ["res_konzentrier"], who: "kevin", text: "blue is called gerd" },
            { on: ["res_wirken"], who: "kevin", text: "the water was freezing" },
            { on: ["res_uhr_kenn"], who: "chef", text: "Four minutes?" }
        ],
        meet_beamer_1: [
            { on: ["res_leiter"], who: "egon", text: "The button's wired." },
            { on: ["res_aufloesen"], who: "egon", text: "It was still the wiring." },
            { on: ["res_weggesehen"], who: "egon", text: "Thanks." }
        ],
        meet_tool_1: [
            { on: ["res_zuklappen"], who: "elster", text: "He has not been in touch." },
            { on: ["res_preis"], who: "elster", text: "My kettle sounds quite different." },
            { on: ["res_elster_macht"], who: "elster", text: "There were five. One was a statement." },
            { on: ["res_nichts"], who: "elster", text: "2.3 kilograms." }
        ],
        meet_neuling_1: [{ on: ["res_markus"], who: "markus", text: "Eleven STRONG minutes." }],
        meet_leer_1: [
            { on: ["res_mit_mir"], who: "gabi", text: "I'll bring cake next Friday." },
            { on: ["res_serientermin"], who: "gabi", text: "I'm still laughing." },
            { on: ["res_ueberlassen"], who: "gabi", text: "Twice." }
        ],
        meet_audit_1: [
            { on: ["res_weiter"], who: "elster", text: "There were twelve." },
            { on: ["res_alle"], who: "elster", text: "It is still the same sheet." },
            { on: ["res_elster_rat"], who: "elster", text: "I should like the pencil back." }
        ],
        meet_video_1: [
            { on: ["res_vortrag"], who: "chef", text: "I can give it again." },
            { on: ["res_antwort"], who: "chef", text: "Well?" }
        ],
        meet_ki_1: [{ on: ["res_haftung"], who: "chef", text: "The wall is not liable. I asked." }],
        meet_kultur_1: [{ on: ["res_warum"], who: "chef", text: "I can read it that way up too." }],
        meet_umfrage_1: [{ on: ["res_app"], who: "chantal", text: "WHAT is it called??" }],
        talk_day: [
            { on: ["own3_0"], who: "chef", text: "The pen had run dry." },
            { on: ["own3_1"], who: "chef", text: "The question was meant seriously.", back: "One. This book." },
            { on: ["own3_2"], who: "chef", text: "And then you went on talking." },
            { on: ["own3_3"], who: "chef", text: "The castors are new. I was testing them." },
            { on: ["own3_4"], who: "elster", text: "One's own share is filed separately." },
            { on: ["own2_1"], who: "elster", text: "Margins are not archived." },
            { on: ["own2_4"], who: "gabi", text: "I had cake. You only had to say." },
            { on: ["house3_0"], who: "kevin", text: "i was there too. it was worse" },
            { on: ["house3_1"], who: "chef", text: "It was nine." },
            { on: ["house3_2"], who: "elster", text: "Nods are not filed." },
            { on: ["house3_4"], who: "chantal", text: "thanks!! the picture is mine" },
            { on: ["house2_2"], who: "chef", text: "'Applies?' We ask ourselves that up here as well." },
            { on: ["house2_3"], who: "chef", text: "With three h. I asked." },
            { on: ["other3_0"], who: "gabi", text: "We had arranged it." },
            { on: ["other3_1"], who: "chantal", text: "we were all in the meeting room. it was about you" },
            { on: ["other3_4"], who: "elster", text: "I do not have a request for this business trip." },
            { on: ["other2_0"], who: "gabi", text: "Your spoon is at reception." },
            { on: ["other2_1"], who: "elster", text: "That was my ruler." },
            { on: ["other2_2"], who: "kevin", text: "there really were no biscuits", back: "I know." },
            { on: ["other2_3"], who: "kevin", text: "what was the nice thing", back: "Take your pick." },
            { on: ["other2_4"], who: "markus", text: "Mine with a k, please." },
            { on: ["mixed_1"], who: "kevin", text: "which one of them has my charging cable" },
            { on: ["mixed_2"], who: "elster", text: "The sample has been circulated. With the name." },
            { on: ["mixed_3"], who: "chef", text: "The Little Bear. I am the other one." },
            { on: ["mixed_4"], who: "egon", text: "Top is where the hole is." }
        ]
    },

    pages: [
        { id: "stain_egon", who: "egon", rank: 1, when: p => p.stain, lines: [{ text: "That wants a coaster." }] },
        { id: "stain_elster", who: "elster", rank: 1, when: p => p.stain, lines: [{ text: "Coffee belongs in the cup." }] },
        { id: "stain_gabi", who: "gabi", rank: 1, when: p => p.stain, lines: [{ text: "Baking soda gets that out. I think." }] },
        { id: "tel_gabi", who: "gabi", rank: 1, place: "sheet", when: p => p.sheet === 'tel', lines: [
            { text: "That was MY pad." },
            { text: "I looked for that note for two days." }
        ] },
        { id: "tel_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'tel', lines: [{ text: "Telephone messages are to be kept. Not here." }] },
        { id: "napkin_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'napkin', lines: [{ text: "Serviettes are for meals." }] },
        { id: "napkin_egon", who: "egon", rank: 1, place: "sheet", when: p => p.sheet === 'napkin', lines: [{ text: "Still smells of canteen." }] },
        { id: "napkin_gabi", who: "gabi", rank: 1, place: "sheet", when: p => p.sheet === 'napkin', lines: [{ text: "There's gravy on the back." }] },
        { id: "log_kevin", who: "kevin", rank: 1, place: "sheet", when: p => p.sheet === 'log', lines: [{ text: "how did you get the printer to do that" }] },
        { id: "log_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'log', lines: [{ text: "How many pages was that altogether?", back: "One." }] },
        { id: "letter_gabi", who: "gabi", rank: 1, place: "sheet", when: p => p.sheet === 'letter', lines: [{ text: "Shall I put that in the post? I've got stamps.", back: "No!" }] },
        { id: "letter_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'letter', lines: [{ text: "Not sent. Good." }] },
        { id: "letter_chantal", who: "chantal", rank: 1, place: "sheet", when: p => p.sheet === 'letter', lines: [{ text: "SEND IT" }] },
        { id: "rage_egon", who: "egon", rank: 1, when: p => p.end === 'RAGE', lines: [{ text: "Door's back on." }] },
        { id: "rage_elster", who: "elster", rank: 1, when: p => p.end === 'RAGE', lines: [{ text: "The invoice is in your pigeonhole." }] },
        { id: "rage_gabi", who: "gabi", rank: 1, when: p => p.end === 'RAGE', lines: [{ text: "I've put some valerian in your drawer." }] },
        { id: "tickets_kevin", who: "kevin", rank: 1, when: p => p.end === 'TICKETS', lines: [{ text: "i closed two. i think" }] },
        { id: "tickets_markus", who: "markus", rank: 1, when: p => p.end === 'TICKETS', lines: [{ text: "Three of those were mine. Sorry, man." }] },
        { id: "tickets_chef", who: "chef", rank: 1, when: p => p.end === 'TICKETS', lines: [{ text: "One of those was mine. It is still open." }] },
        { id: "fired_chef", who: "chef", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "We take that back." }] },
        { id: "fired_egon", who: "egon", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "Eight o'clock. Same as ever." }] },
        { id: "fired_gabi", who: "gabi", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "I kept the box. Just in case." }] },
        { id: "fired_kevin", who: "kevin", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "i guarded your chair" }] },
        { id: "gala_chantal", who: "chantal", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "i've got ALL of it on video" }] },
        { id: "gala_egon", who: "egon", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "Two bags of confetti." }] },
        { id: "gala_chef", who: "chef", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "A successful evening. I did NOT dance." }] },
        { id: "gala_gabi", who: "gabi", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "I've still got your jacket." }] },
        { id: "ear_elster", who: "elster", rank: 1, when: p => p.eared, lines: [{ text: "Bookmarks are available. Please put in a request." }] },
        { id: "ear_kevin", who: "kevin", rank: 1, when: p => p.eared, lines: [{ text: "good bit" }] },
        { id: "ear_gabi", who: "gabi", rank: 1, when: p => p.eared, lines: [{ text: "I read this one twice as well." }] },
        { id: "drawn_chantal", who: "chantal", rank: 1, when: p => p.drawing, lines: [{ text: "you can DRAW" }] },
        { id: "drawn_kevin", who: "kevin", rank: 1, when: p => p.drawing && !['dog', 'rat', 'raccoon'].includes(p.drawing), lines: [{ text: "is that a dog", back: "No." }] },
        { id: "drawn_egon", who: "egon", rank: 1, when: p => p.drawing, lines: [{ text: "Perspective's off." }] },
        { id: "drawn_chef", who: "chef", rank: 1, when: p => p.drawing, lines: [{ text: "Is that supposed to be me?" }] },
        { id: "drawn_markus", who: "markus", rank: 1, when: p => p.drawing, lines: [{ text: "Best logo in years. What do you want for it?" }] },
        { id: "drawn_elster", who: "elster", rank: 1, when: p => p.drawing, lines: [{ text: "During working hours?" }] },
        { id: "short_egon", who: "egon", rank: 1, when: p => p.lines < 3 && p.end === 'WIN', lines: [{ text: "Short day." }] },
        { id: "short_gabi", who: "gabi", rank: 1, when: p => p.lines < 3 && p.end === 'WIN', lines: [{ text: "And the rest?" }] },
        { id: "short_chef", who: "chef", rank: 1, when: p => p.lines < 3 && p.end === 'WIN', lines: [{ text: "Did nothing else happen that day?" }] },
        { id: "long_chef", who: "chef", rank: 1, when: p => p.lines > 5, lines: [{ text: "Is this going to be a novel?" }] },
        { id: "long_markus", who: "markus", rank: 1, when: p => p.lines > 5, lines: [{ text: "Is there a slide version?" }] },
        { id: "long_kevin", who: "kevin", rank: 1, when: p => p.lines > 5, lines: [{ text: "read as far as here" }] },
        { id: "notes_kevin", who: "kevin", rank: 1, when: p => p.also, lines: [{ text: "where do you get the yellow notes" }] },
        { id: "notes_elster", who: "elster", rank: 1, when: p => p.also, lines: [{ text: "Sticky notes, yellow: one sheet." }] },
        { id: "friday_gabi", who: "gabi", rank: 1, when: p => p.day === 4, lines: [{ text: "Your writing's much nicer on Fridays." }] },
        { id: "monday_gabi", who: "gabi", rank: 1, when: p => p.day === 0, lines: [{ text: "You press so hard on Mondays, one can feel it on the next page." }] },
        { id: "monday_chantal", who: "chantal", rank: 1, when: p => p.day === 0, lines: [{ text: "you're always like this on mondays" }] },
        { id: "any_chef", who: "chef", rank: 0, when: () => true, lines: [
            { text: "I am not reading this." },
            { text: "Who authorised this?", back: "You did." },
            { text: "Am I like this on every page?", back: "No. On the last one you were on leave." }
        ] },
        { id: "any_elster", who: "elster", rank: 0, when: () => true, lines: [
            { text: "Two misplaced commas." },
            { text: "The page numbers are correct. I counted." },
            { text: "The pen is company property.", back: "The hand is mine." }
        ] },
        { id: "any_egon", who: "egon", rank: 0, when: () => true, lines: [
            { text: "Book was on the radiator." },
            { text: "Drawer doesn't stick any more.", back: "How do you know where I keep it?" },
            { text: "Nice book. Good binding." }
        ] },
        { id: "any_kevin", who: "kevin", rank: 0, when: () => true, lines: [
            { text: "just having a quick read" },
            { text: "can i show this to my gran", back: "No." },
            { text: "didn't know you think this much" }
        ] },
        { id: "any_gabi", who: "gabi", rank: 0, when: () => true, lines: [
            { text: "I was only dusting." },
            { text: "I haven't read a thing. Just this. And the one before." },
            { text: "If they film this, I'm playing myself." }
        ] },
        { id: "any_chantal", who: "chantal", rank: 0, when: () => true, lines: [
            { text: "this day is my FAVOURITE" },
            { text: "more paragraphs!! nobody will read it otherwise", back: "Nobody is meant to read it." }
        ] },
        { id: "any_markus", who: "markus", rank: 0, when: () => true, lines: [
            { text: "Can I quote that?", back: "No." },
            { text: "There's a podcast in this." }
        ] },
        { id: "any_bello", who: "bello", rank: 0, when: () => true, lines: [{}] }
    ],

    gunter: [
        { who: "gunter", text: "Good day. That really is my name. — G.", back: "Very funny, Kevin." },
        { who: "kevin", text: "that wasn't me. i NEVER put a full stop at the end" },
        { who: "gunter", text: "One may feed me, by the way. Nougat. — G.", back: "Kevin, I know your handwriting." },
        { who: "elster", text: "There is no personnel file for a Gunter." },
        { who: "gunter", text: "You left the light on the other day. I switched it off. — G.", back: "Kevin was at college that day. I rang them." },
        { who: "chef", text: "Who is G.? Does he work here?", back: "Nights, I think." },
        { who: "egon", text: "I know him. Decent sort." },
        { who: "gunter", text: "The fan in Rack 3 was rubbing. I used a little butter. — G.", back: "It has stopped rubbing." },
        { who: "gabi", text: "There's a parcel for G. No sender. Smells of nougat." },
        { who: "gunter", text: "Thank you very much for the parcel. — G.", back: "It was not from me." },
        { who: "kevin", text: "it was from me. but shh" },
        { who: "gunter", text: "You have been writing more kindly of late. — G.", back: "So have you." },
        { who: "elster", text: "File opened for Gunter. Start date: unknown. Leave taken so far: none." },
        { who: "gunter", text: "Leave? — G.", back: "Take a day some time." },
        { who: "gunter", text: "It was a lovely day. I went to the window. — G." }
    ],

    later: [
        "There was more to come, see page {no}.",
        "That was not all of it. Page {no}.",
        "I had no idea. Page {no}.",
        "More about this by now on page {no}.",
        "Dealt with, my foot. Page {no}.",
        "This came back, see page {no}.",
        "See page {no}. I might have known."
    ]
};
