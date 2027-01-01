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
        boss_fire: [{ on: [1], who: "egon", text: "Löscher nachgefüllt. Macht ja sonst keiner." }],
        boss_stream: [{ on: [1], who: "chef", text: "Ich sah gut aus." }],
        boss_ddos: [{ on: [1], who: "kevin", text: "der kühlschrank in der küche ist unschuldig, ich hab ihn gefragt" }],
        boss_heat: [{ on: [0], who: "egon", text: "Die auf Rack zwei heißt Gerda." }],
        boss_db_purge: [{ on: [0], who: "kevin", text: "ich hab geatmet. nur leise" }],
        boss_tiktok: [
            { on: [1], who: "egon", text: "Umriss geht nicht raus. Dreimal gewischt." },
            { on: ["fail"], who: "kevin", text: "hat jetzt 2 mio aufrufe!!" }
        ],
        boss_skynet_lock: [
            { on: [0], who: "egon", text: "Hammer hängt verkehrt herum." },
            { on: ["fail"], who: "elster", text: "Arbeitsunfall: nein." }
        ],
        boss_printer_rage: [
            { on: [1], who: "egon", text: "Hammer gehört an Haken vier." },
            { on: [3], who: "elster", text: "Die Ware ist 2017 bezahlt worden. Bitte melden." }
        ],
        boss_water_leak: [
            { on: [0], who: "chantal", text: "einer davon war ich, sorry" },
            { on: ["fail"], who: "chef", text: "Ich habe Sie atmen gehört." }
        ],
        boss_vga_fail: [
            { on: [1], who: "chef", text: "Das war IHR Ärmel?" },
            { on: [2], who: "chantal", text: "die Hand hat jetzt eigene Fans" }
        ],
        boss_flood: [{ on: [1], who: "chef", text: "Er sieht jeden so an." }],
        boss_demo_fail: [
            { on: [0], who: "elster", text: "Im Verbandskasten fehlt die Schere." },
            { on: ["fail"], who: "chef", text: "Schwarze Zehn auf den roten Buben." }
        ],
        boss_ransomware_2: [{ on: [0], who: "kevin", text: "kann man da anfangen??" }],
        boss_ceo_stream_1: [{ on: [0, 1, 2], who: "chef", text: "Diese Seite bitte entfernen.", back: "Es ist ein Tagebuch." }],
        boss_water_leak_1: [{ on: [0], who: "egon", text: "Rolle geölt." }],
        boss_rogue_ai_1: [
            { on: [1], who: "elster", text: "'kün' ist nicht rechtsverbindlich. Ich habe gefragt." },
            { on: [0], who: "gabi", text: "Ich hatte auch eins. Hab's abgeheftet." }
        ],
        boss_audit_surprise_1: [
            { on: [1], who: "elster", text: "Und Seite zwei?" },
            { on: ["fail"], who: "kevin", text: "hängt jetzt über meinem bett" }
        ],
        boss_lockdown_1: [{ on: [0], who: "gabi", text: "'Freiheit' war Holger." }],
        boss_ac_failure_1: [{ on: [2], who: "elster", text: "Ich warte noch auf die Liste." }],
        boss_excavator_1: [
            { on: [1], who: "egon", text: "Schaufel fehlt." },
            { on: [0], who: "chef", text: "Das habe ich gehört." }
        ],
        boss_db_corruption_1: [{ on: [0], who: "elster", text: "14:07 Uhr. Da gab es kein Update." }],
        boss_crypto_police_1: [{ on: [2], who: "kevin", text: "der eine wollte noch einen" }],
        boss_phishing_ceo_1: [{ on: [0, 1, 2], who: "chef", text: "Das Paket ist immer noch nicht da." }],
        boss_cert_expired: [{ on: [2], who: "markus", text: "Sieben. Eine Minute hab ich gewählt." }],
        boss_broadcast_storm: [{ on: [2], who: "elster", text: "Der Satz war vorher besser." }],
        boss_recall: [{ on: [0], who: "elster", text: "Das war ich." }],
        boss_generator_test: [
            { on: [2], who: "egon", text: "Laminiert hält der länger als der Generator." },
            { on: [1], who: "elster", text: "Drei Rechner. Ich habe laut gezählt." }
        ],
        boss_frost: [
            { on: [1], who: "kevin", text: "es hieß titanic" },
            { on: [0], who: "gunter", text: "Das war ein Selbstbildnis." }
        ],
        boss_delivery_block: [{ on: [3], who: "chantal", text: "die Kulis schreiben alle noch!!" }],
        boss_selbstlernend: [{ on: [0], who: "gunter", text: "Entschuldigung." }],
        boss_falsche_nummer: [{ on: [1], who: "gabi", text: "Den bestell ich. Schön, dass mal einer fragt." }],
        lunch_canteen: [{ on: [1], who: "chantal", text: "die Decke hat jetzt auch eine Decke" }],
        lunch_desk: [
            { on: [0], who: "chef", text: "Die zweite Folge ist besser." },
            { on: [1], who: "kevin", text: "k geht wieder, da war ein krümel drunter" }
        ],
        lunch_client_emergency: [{ on: [0], who: "chef", text: "Es waren Slipper." }],
        lunch_sleep: [{ on: [0], who: "kevin", text: "auf der anderen seite stand ASDF" }],
        lunch_ceo_table: [
            { on: [0], who: "chef", text: "Nein." },
            { on: [1], who: "egon", text: "Linsen bis in den zweiten Stock." }
        ],
        lunch_microwave_war: [{ on: [1], who: "egon", text: "Sicherung war in Ordnung." }],
        lunch_jogging: [{ on: [1], who: "markus", text: "Hab dich gesehen. Kilometer neun." }],
        lunch_no_money: [{ on: [2], who: "kevin", text: "4,80 sind noch offen. kein stress" }],
        lunch_server_fire: [{ on: [2], who: "kevin", text: "es war der zweitrichtigste" }],
        lunch_merger_rumor: [{ on: [0], who: "chef", text: "Die Suppe war gut." }],
        lunch_schnitzel_gate: [{ on: [1], who: "markus", text: "Mit Zitrone war es super." }],
        lunch_leftovers: [{ on: [1], who: "elster", text: "Es war nicht die Buchhaltung." }],
        lunch_rooftop: [{ on: [1], who: "chef", text: "Ich habe 20 Euro überwiesen. An wen?" }],
        lunch_tupper_gamble: [{ on: [1], who: "gabi", text: "Das war meine. Muskat, oder?" }],
        lunch_sleep_car: [{ on: [1], who: "egon", text: "Starthilfekabel hängt an Haken neun." }],
        lunch_gym: [{ on: [1], who: "chef", text: "Es waren neun." }],
        lunch_microwave_queue: [{ on: [0], who: "markus", text: "War innen noch gefroren." }],
        lunch_boss_table: [
            { on: [1], who: "chef", text: "Bei Loch sechzehn auch." },
            { on: [2], who: "chef", text: "Vier Minuten! Vorbildlich. Wer ist das?" },
            { on: [0], who: "chef", text: "Ich habe gewunken." }
        ],
        lunch_mandatory_walk: [{ on: [1], who: "chantal", text: "der Döner hat oben rausgeguckt" }],
        lunch_chili_war: [{ on: [0], who: "markus", text: "Vierzehn Löffel." }],
        lunch_fish_microwave: [{ on: [0, 1, 2], who: "kevin", text: "es war gar kein kabeljau" }],
        lunch_tupperware: [{ on: [2], who: "egon", text: "Dem geht es gut." }],
        lunch_kicker_bros: [{ on: [0], who: "markus", text: "Mit der Nuss lief es besser." }],
        lunch_mettigel: [
            { on: [0, 1], who: "elster", text: "Er stand dreieinhalb Stunden." },
            { on: [2], who: "elster", text: "Nächstes Jahr gibt es zwei." }
        ],
        lunch_nap_attack: [{ on: [1], who: "chantal", text: "WUSSTE ICH ES" }],
        lunch_fridge_thief: [{ on: [0, 2], who: "gunter", text: "Vanille wäre auch schön." }],
        lunch_cheap_ceo: [
            { on: [0], who: "kevin", text: "die gurke war das beste" },
            { on: [2], who: "markus", text: "Neun Bissen." }
        ],
        lunch_gruppenfoto: [
            { on: [0], who: "kevin", text: "hängt am spiegel" },
            { on: [1], who: "chantal", text: "da lief gar nichts, man hört das" },
            { on: [2], who: "markus", text: "Auf 71 nicht." }
        ],
        party_start: [{ on: [1], who: "chef", text: "Ich war erst bei Punkt zwei." }],
        party_bar_1: [
            { on: [0], who: "kevin", text: "danke. hatte ihm schon 40 euro überwiesen" },
            { on: [2], who: "markus", text: "Stand heute: 11.200 Bohnen." },
            { on: [3], who: "kevin", text: "die zeichen hießen HILFE" }
        ],
        party_bar_2: [{ on: [1], who: "egon", text: "Ficus stand am Montag woanders." }],
        party_bar_3: [{ on: [0], who: "kevin", text: "45 grad. steht auf meinem arm" }],
        party_bar_5: [
            { on: [0], who: "chef", text: "Was wurde da eigentlich gefeiert?" },
            { on: [1], who: "chef", text: "Ein sehr aufmerksamer Kellner. Name?", back: "Müller." },
            { on: [2], who: "elster", text: "Drei Mojitos, 37,50 Euro. Wir sprechen uns." }
        ],
        party_bar_7: [{ on: [1], who: "chantal", text: "ich hab ZWANZIG MINUTEN gewartet" }],
        party_buffet_1: [{ on: [2], who: "egon", text: "Da ist gar kein Siphon." }],
        party_buffet_2: [{ on: [0], who: "elster", text: "Der Lachs war gut." }],
        party_buffet_4: [{ on: [1], who: "kevin", text: "das mit der melone war ein unfall" }],
        party_buffet_5: [{ on: [1], who: "chef", text: "Der Eintopf war hervorragend." }],
        party_buffet_7: [{ on: [0], who: "kevin", text: "meine oma sagt das stimmt gar nicht" }],
        party_dance_1: [{ on: [1], who: "chantal", text: "DU???" }],
        party_dance_2: [
            { on: [1], who: "chef", text: "Löschen Sie das.", back: "Gern. Nach dem Gehaltsgespräch." },
            { on: [2], who: "chef", text: "Die Hose war schon vorher kaputt." }
        ],
        party_dance_5: [
            { on: [0], who: "kevin", text: "sie führt echt gut" },
            { on: [1], who: "egon", text: "Wir schreiben uns." }
        ],
        party_lounge_1: [{ on: [2], who: "gabi", text: "Mit der Buchhaltung war ich noch nicht fertig." }],
        party_lounge_2: [{ on: [1], who: "gabi", text: "Der Smiley war von mir." }],
        party_lounge_7: [{ on: [0], who: "chef", text: "Das fand ich auch." }],
        party_outside_2: [{ on: [2], who: "egon", text: "Er hat die Leiter umarmt." }],
        party_outside_3: [
            { on: [0], who: "kevin", text: "ich dachte ihr winkt" },
            { on: [1], who: "chantal", text: "es hätte eine geben KÖNNEN" }
        ],
        party_outside_4: [{ on: [0], who: "markus", text: "Montag hat er angerufen." }],
        party_outside_5: [{ on: [0], who: "elster", text: "Kabelbinder sind Firmeneigentum." }],
        party_toilet_6: [{ on: [1], who: "kevin", text: "hat nicht funktioniert" }],
        party_toilet_7: [
            { on: [1], who: "egon", text: "Kenne ich." },
            { on: [2], who: "egon", text: "Saubere Arbeit." }
        ],
        cof_note: [
            { on: [0], who: "kevin", text: "das ist auch mein passwort. also war" },
            { on: [1], who: "gabi", text: "Und? Wer hatte?" }
        ],
        cof_donut_1: [{ on: [0], who: "elster", text: "Serviette: eine. Donut: nicht erfasst." }],
        cof_boss_1: [
            { on: [0], who: "chef", text: "Zwölf Minuten. Ich habe gestoppt." },
            { on: [2], who: "chef", text: "Der Berater hat sich nie gemeldet." }
        ],
        cof_empty_1: [
            { on: [0], who: "egon", text: "Ab zwei Ausrufezeichen lese ich nicht mehr." },
            { on: [2], who: "egon", text: "Neue Delle. Die alte war von mir." }
        ],
        cof_newbie_1: [{ on: [0], who: "elster", text: "In welche Kasse?" }],
        cof_worker_1: [{ on: [1], who: "egon", text: "Der Mann sucht seinen Hammer." }],
        cof_revolte_1: [{ on: [2], who: "egon", text: "Riss geklebt." }],
        cof_meeting_1: [
            { on: [0], who: "chantal", text: "das war Grünkohl. und du warst richtig gut" },
            { on: [1], who: "chantal", text: "gemerkt haben wir es schon" }
        ],
        cof_milk_1: [{ on: [1], who: "egon", text: "Kühlschrank vorgezogen. Und wieder zurück." }],
        cof_loot_1: [
            { on: [0], who: "egon", text: "Meine war auch fast voll." },
            { on: [1], who: "egon", text: "Ich stand hinter der Tür." }
        ],
        cof_table_1: [
            { on: [0], who: "egon", text: "Zu fest." },
            { on: [2], who: "elster", text: "Abgang Stehtisch, 189 Euro. Grund?", back: "Er hat gewackelt." }
        ],
        cof_hack_1: [{ on: [1], who: "kevin", text: "du hast B und A vergessen" }],
        cof_premium_hack_1: [{ on: [2], who: "chef", text: "Wer war an meiner Tasse?" }],
        cof_descaling_1: [{ on: [0], who: "egon", text: "Gutes Schild. Bleibt." }],
        cof_spill_1: [{ on: [2], who: "gabi", text: "Das war Herr Wuttke. Geht ihm gut." }],
        cof_elster_fight_1: [
            { on: [0], who: "elster", text: "Ich hatte sie ausgespült." },
            { on: [1], who: "elster", text: "Der Hals ist wieder abgeschwollen." }
        ],
        cof_salary_rumor_1: [
            { on: [0], who: "elster", text: "Es waren 480." },
            { on: [1], who: "chantal", text: "hab dir eine Tabelle gemacht. mit Farben" }
        ],
        cof_markus_flex_1: [{ on: [1], who: "markus", text: "36 Raten. Ist fast dasselbe." }],
        cof_gabi_sad_1: [
            { on: [0], who: "gabi", text: "Stachi der Zweite steht am Fenster. Er kennt dich schon." },
            { on: [2], who: "gabi", text: "Bis zum Parkplatz und dreimal drumherum." }
        ],
        cof_machine_broke_1: [
            { on: [0], who: "egon", text: "Hält. Nicht anfassen." },
            { on: [2], who: "chef", text: "Es waren vierzehn Seiten." }
        ],
        cof_kevin_learn_1: [
            { on: [1], who: "kevin", text: "ich hab ihn GESEHEN" },
            { on: [2], who: "kevin", text: "wo kommt die post raus wenn man urlaub hat" }
        ],
        cof_kevin_learn_2c: [{ on: [0], who: "gunter", text: "Das waren meine." }],
        cof_birthday_cake_1: [{ on: [2], who: "chantal", text: "DU warst das?? ich hatte noch keins" }],
        cof_elevator_stuck_1: [
            { on: [1], who: "egon", text: "Es waren zwei." },
            { on: [2], who: "markus", text: "Du hast genickt. Vertrag kommt." }
        ],
        cof_miracle_1: [
            { on: [1], who: "chef", text: "Und was lag darunter?" },
            { on: [2], who: "egon", text: "Das Telefon war ich." }
        ],
        cof_silence_1: [{ on: [2], who: "gabi", text: "Betriebsversammlung. Stand im Kalender." }],
        cof_cookie_luck_1: [{ on: [0], who: "elster", text: "Kekse gehören nicht zur Dienstkleidung." }],
        cof_disaster_1: [{ on: [1], who: "kevin", text: "eine ist noch da. war ein schlimmer tag" }],
        cof_sugar_1: [{ on: [2], who: "elster", text: "Zucker: 214 Päckchen Fehlbestand." }],
        cof_mold_1: [
            { on: [1], who: "gunter", text: "Er ist sehr nett, wenn man ihn kennt." },
            { on: [2], who: "egon", text: "Abfluss aufgemacht. Abfluss zugemacht." }
        ],
        cof_catering_1: [{ on: [0], who: "chef", text: "Das ist die Liste für das Golfturnier." }],
        cof_bulletin_board: [{ on: [0], who: "kevin", text: "er kann jetzt regenbogen" }],
        cof_kevin_hack_1: [
            { on: [1], who: "kevin", text: "ok es läuft jetzt auf dem drucker" },
            { on: [2], who: "elster", text: "Stromverbrauch Kühlschrank: plus 400 Prozent." }
        ],
        cof_chantal_tiktok_1: [
            { on: [0], who: "chantal", text: "das war nicht gespielt, ich hatte Schaum in der Lunge" },
            { on: [2], who: "chantal", text: "der Rücken hat mehr Herzen als ich. bin nicht sauer" }
        ],
        cof_ceo_trap_1: [
            { on: [0], who: "chef", text: "Nein." },
            { on: [1], who: "chef", text: "Das macht 5,60 Euro." }
        ],
        cof_egon_fix_1: [
            { on: [1], who: "egon", text: "Schraube bitte zurück. Sie pfeift." },
            { on: [2], who: "egon", text: "Stimmt noch." }
        ],
        cof_elster_audit_1: [
            { on: [0], who: "elster", text: "Ich habe nicht gelächelt." },
            { on: [2], who: "elster", text: "0,34 Euro." }
        ],
        cof_markus_pitch_1: [{ on: [1], who: "markus", text: "Es ist ein TRAPEZ." }],
        cof_descale_absurd_1: [{ on: [2], who: "egon", text: "Meine Zahnbürste." }],
        cof_swiss_choc_1: [
            { on: [0], who: "elster", text: "Fundsachen sind binnen drei Tagen abzugeben. Enthält sie Nüsse?" },
            { on: [1], who: "kevin", text: "ich dachte das fragezeichen ist für mich" }
        ],
        cof_stolen_sandwich_1: [
            { on: [0], who: "markus", text: "Das war MEIN Pastrami.", back: "Es hatte keine Inventarnummer." },
            { on: [1], who: "egon", text: "War gut." }
        ],
        cof_dance_1: [{ on: [0], who: "chef", text: "Zwei Investoren haben nach Ihnen gefragt." }],
        cof_advent_july: [{ on: [1], who: "chantal", text: "die bleibt jetzt bis Ostern" }],
        cof_elster_razzia: [
            { on: [0], who: "elster", text: "Ich habe das gesehen.", back: "Er war noch gut." },
            { on: [1], who: "elster", text: "Die Schokolade steht nicht auf der Liste." }
        ],
        cof_ceo_maschine: [{ on: [0], who: "chef", text: "Was ist Knopf 1?" }],
        cof_entkalken: [{ on: [2], who: "chef", text: "Endlich ein Kaffee mit Charakter." }],
        cof_markus_termin: [
            { on: [0], who: "markus", text: "Hab ihn. Den Kunden." },
            { on: [2], who: "markus", text: "Und was macht Knopf 3?" }
        ],
        cof_kaffeekasse: [
            { on: [1], who: "gabi", text: "Das Wetter war aber auch wirklich schön." },
            { on: [3], who: "elster", text: "Überschuss: 3,20 Euro. Bitte aufklären." }
        ],
        cof_falle_bio: [{ on: [1], who: "chantal", text: "ich hab es GEWUSST. (hab ich nicht)" }],
        cof_falle_letzte_tasse: [{ on: [1], who: "elster", text: "0,9 Zentimeter." }],
        cof_schacht_1: [{ on: [0], who: "elster", text: "Er vergisst wirklich nicht." }],
        cof_deka_1: [{ on: [1], who: "egon", text: "In 'MUTTERN M6' ist Kakao." }],
        cof_automat_1: [{ on: [0], who: "elster", text: "Herr Kowalski schickt Rechnungen." }],
        cof_orgone_1: [{ on: [2], who: "markus", text: "DA WAREN AUCH BIRNEN DABEI." }],
        srv_lore_1: [{ on: [0], who: "elster", text: "Über mich steht dort auch etwas. Es ist falsch." }],
        srv_sleep_1: [
            { on: [0], who: "egon", text: "Dach war schief. Hab eine Latte eingezogen." },
            { on: [1], who: "egon", text: "Kalender hängen lassen." }
        ],
        srv_bernd_1: [{ on: [1], who: "kevin", text: "du hast es ihm gesagt" }],
        srv_mining_1: [{ on: [0], who: "kevin", text: "nicht meins. (frag nicht)" }],
        srv_cable_1: [{ on: [0], who: "kevin", text: "hab jetzt doch unterschrieben" }],
        srv_drink_1: [{ on: [1], who: "gunter", text: "Vielen Dank für die Dose." }],
        srv_extinguisher_1: [
            { on: [1], who: "egon", text: "Die Stelle ist noch da." },
            { on: [2], who: "egon", text: "Acht. Unter dem Griff." }
        ],
        srv_manual_1: [{ on: [1], who: "egon", text: "Tisch steht wieder. Auf Band 2." }],
        srv_rat_1: [
            { on: [0], who: "gunter", text: "Er mag die mit Streuseln lieber." },
            { on: [2], who: "gunter", text: "Bitte nicht treten." }
        ],
        srv_cold_1: [
            { on: [1], who: "egon", text: "Tür ist da. Rechnung hat die Elster." },
            { on: [2], who: "egon", text: "Du hast den Schluss verpasst. Sie haben geheiratet." }
        ],
        srv_red_1: [{ on: [2], who: "chef", text: "Der Daumen galt mir." }],
        srv_illegal_1: [{ on: [0], who: "elster", text: "Das Sofa ist inventarisiert." }],
        srv_raccoon_1: [
            { on: [0], who: "egon", text: "Weiß er." },
            { on: [1], who: "egon", text: "Er hat den Müll getrennt." }
        ],
        srv_floppy_1: [
            { on: [1], who: "kevin", text: "ok aber wo steckt man das rein" },
            { on: [2], who: "egon", text: "Danke." }
        ],
        srv_found_stuff: [{ on: [1], who: "markus", text: "Die suche ich seit Tagen! Der Wal ist fürs Mindset.", back: "Liegen bei Gabi." }],
        srv_loose_rack_1: [{ on: [0], who: "egon", text: "Süß." }],
        srv_cable_mess_1: [{ on: [0], who: "egon", text: "Hält nicht." }],
        srv_door_stuck_1: [{ on: [2], who: "egon", text: "Steht da seit 2003." }],
        srv_pw_list_1: [{ on: [1], who: "gunter", text: "Der Drucker ist in Ordnung." }],
        srv_crying_elster: [
            { on: [1], who: "elster", text: "Es geht ihm besser. Danke." },
            { on: [2], who: "elster", text: "Sie sind gegen den Eimer gelaufen." }
        ],
        srv_update_fail_1: [{ on: [0], who: "elster", text: "Ich hätte gern das Blau zurück." }],
        srv_consultant_fail_1: [{ on: [0], who: "elster", text: "Das macht 1.000 Euro pro Prozent." }],
        srv_dust_disaster_1: [{ on: [1], who: "egon", text: "Hab dem Auge eine Braue gemacht." }],
        srv_overheat_warning_1: [
            { on: [0], who: "kevin", text: "ich dachte du winkst MIR" },
            { on: [1], who: "chef", text: "WO ist mein Ventilator?" }
        ],
        srv_legacy_tape_1: [{ on: [0], who: "egon", text: "Deckel ist wieder oben." }],
        srv_egon_stash_1: [
            { on: [0], who: "egon", text: "Der zum Trinken steht links." },
            { on: [2], who: "egon", text: "Ist jetzt 9998." }
        ],
        srv_crypto_miner_1: [
            { on: [0], who: "kevin", text: "silber ODER matt schwarz, kannst du noch ändern" },
            { on: [1], who: "kevin", text: "hä heute nur drei cent" }
        ],
        srv_intern_access: [{ on: [3], who: "chef", text: "Er heißt nicht Kevin. Das habe ich geprüft." }],
        srv_cable_spaghetti_1: [{ on: [0], who: "kevin", text: "14 kilo" }],
        srv_disco_led_1: [{ on: [0], who: "chef", text: "War es denn einer?" }],
        srv_ac_failure_1: [{ on: [0], who: "kevin", text: "erdbeere war meins" }],
        srv_legacy_1: [{ on: [1], who: "gunter", text: "Guten Tag zurück." }],
        srv_ghost_1: [{ on: [1], who: "gunter", text: "Ich habe geblinzelt." }],
        srv_alarm_stuck_1: [{ on: [1], who: "egon", text: "Drei zu eins. Ich war da." }],
        srv_hdd_destroy_1: [{ on: [2], who: "elster", text: "In WELCHE Tonne?" }],
        srv_acid_1: [{ on: [2], who: "elster", text: "Rüdiger vermisst einen Sack." }],
        srv_rack_slip_1: [
            { on: [1], who: "egon", text: "Hab erst noch den Reifen fertig gemacht." },
            { on: [2], who: "kevin", text: "kann jetzt smoke on the water" }
        ],
        srv_coffee_cup_1: [{ on: [1], who: "chantal", text: "DAS WAR MEINER", back: "Er war sehr gut." }],
        srv_spilled_screws_1: [
            { on: [0], who: "gunter", text: "Danke, das reicht jetzt." },
            { on: [1], who: "gunter", text: "Das Zahnrad bitte zurück." }
        ],
        srv_awkward_1: [
            { on: [0], who: "elster", text: "Ich habe nichts gesehen." },
            { on: [2], who: "kevin", text: "bild 3 ist echt gut, schickst du mir das" }
        ],
        srv_tool_desk: [{ on: [2], who: "egon", text: "Den anderen hab ich." }],
        srv_reel: [
            { on: [0], who: "chantal", text: "du HAST geatmet" },
            { on: [2], who: "chantal", text: "ich hab ihm eine Lampe hingestellt" }
        ],
        srv_cloud: [
            { on: [0], who: "markus", text: "Der Kunde fragt, ob es sie auch in Weiß gibt." },
            { on: [2], who: "markus", text: "Kunde ist begeistert. Er scannt jetzt." }
        ],
        srv_ceo_visit: [{ on: [1], who: "chef", text: "Seit der Kalibrierung schlafe ich besser." }],
        srv_gabi_tipp: [
            { on: [0], who: "elster", text: "Welche Unterschrift?" },
            { on: [1], who: "gabi", text: "Sie ist immer noch oben." }
        ],
        srv_folder_2009: [{ on: [1], who: "egon", text: "Der Stuhl steht noch." }],
        srv_usv_beep: [{ on: [0], who: "kevin", text: "piep" }],
        srv_egon_deal: [{ on: [2], who: "egon", text: "Kantine fragt." }],
        srv_patch23: [
            { on: [0], who: "gabi", text: "Das war mein Radio." },
            { on: [2], who: "egon", text: "Der Onkel stimmt auch." }
        ],
        srv_fremder_stick: [{ on: [1], who: "markus", text: "Das waren 400 Erinnerungen, Mann.", back: "Die mit der Sonnenbrille habe ich noch." }],
        srv_doku_todo: [{ on: [2], who: "kevin", text: "bin bei rack 1" }],
        srv_falle_tape: [
            { on: [0], who: "kevin", text: "hab mir was gewünscht" },
            { on: [1], who: "elster", text: "FM-12 ist veraltet. Bitte FM-12b." }
        ],
        srv_praktikant_zettel: [{ on: [0], who: "elster", text: "Mich hat er auch angerufen." }],
        srv_wlp_1: [{ on: [0], who: "kevin", text: "mayo soll besser sein" }],
        srv_ntp_1: [{ on: [2], who: "gunter", text: "Ich brauche die vier Minuten." }],
        srv_egon_kabel_1: [{ on: [0], who: "egon", text: "Hab es nicht vergessen." }],
        srv_marder_1: [
            { on: [0], who: "gunter", text: "Die große ist nicht von mir." },
            { on: [3], who: "gunter", text: "Zweimal heißt ja." }
        ],
        srv_nachtjob_1: [{ on: [0], who: "gabi", text: "Zitrone. Du hättest nur kommen müssen." }],
        srv_egon_foehn: [{ on: [1], who: "egon", text: "Die elfte ist vom Toaster. Zurück an mich." }],
        rep_kevin_story_1: [
            { on: [1], who: "kevin", text: "hab gesehen dass du nachgeguckt hast, sensei" },
            { on: [2], who: "kevin", text: "ich" }
        ],
        rep_kevin_story_2a: [{ on: [0], who: "kevin", text: "hast du den noch", back: "Liegt in der Schublade, vorn." }],
        rep_kevin_story_2b: [
            { on: [1], who: "egon", text: "Loch bleibt. Sizilien hab ich dazugemalt." },
            { on: [2], who: "elster", text: "Die Grüße habe ich erwidert." }
        ],
        rep_kevin_story_2c: [{ on: [0], who: "kevin", text: "das mit der kappe hättest du weglassen können" }],
        rep_kevin_simple_good_2a: [{ on: [0], who: "kevin", text: "oma sagt du sollst mal zum essen kommen" }],
        rep_kevin_simple_good_2b: [{ on: [1], who: "kevin", text: "DU HAST DOCH ANGEFANGEN" }],
        rep_kevin_simple_good_2c: [{ on: [0], who: "kevin", text: "47 abonnenten, 46 davon aus omsk" }],
        rep_kevin_simple_bad_1: [{ on: [2], who: "kevin", text: "der daumen ist jetzt mein hintergrundbild" }],
        rep_kevin_simple_bad_2b: [{ on: [1], who: "kevin", text: "REVANCHE" }],
        rep_kevin_simple_bad_2c: [
            { on: [0], who: "kevin", text: "bin bei 60 prozent" },
            { on: [1], who: "elster", text: "Dürfte ich es einmal sehen?" }
        ],
        rep_kevin_nemesis_1: [{ on: [2], who: "kevin", text: "der kaffee war gut. sag ich aber keinem" }],
        rep_kevin_nemesis_2a: [{ on: [1], who: "kevin", text: "den spachtel hab ich behalten" }],
        rep_kevin_nemesis_2b: [{ on: [1], who: "kevin", text: "einen hab ich noch" }],
        rep_kevin_nemesis_2c: [{ on: [2], who: "kevin", text: "ich wär nr 215 gewesen. hab's dann gelassen" }],
        rep_kevin_filler_good_1: [
            { on: [0], who: "kevin", text: "es gibt jetzt auch LILA!! hab dir eins hingestellt" },
            { on: [2], who: "chef", text: "Ich war noch nie so produktiv." }
        ],
        rep_kevin_filler_good_2: [{ on: [1], who: "kevin", text: "welcher topf" }],
        rep_kevin_filler_bad_1: [{ on: [0], who: "kevin", text: "hab's geändert!! jetzt mit 2 am ende" }],
        rep_kevin_filler_bad_2: [{ on: [2], who: "kevin", text: "hab das brot trotzdem gegessen" }],
        rep_chantal_story_1: [{ on: [1], who: "chantal", text: "den Kaffee geb ich dir wieder. irgendwann" }],
        rep_chantal_story_2a: [{ on: [0], who: "chantal", text: "echtes Gold!! (fast)" }],
        rep_chantal_story_2b: [{ on: [1], who: "chantal", text: "sie drücken" }],
        rep_chantal_story_2c: [{ on: [0], who: "chef", text: "Fast." }],
        rep_chantal_simple_good_1: [{ on: [1], who: "chantal", text: "New York fragt nach dem Hund" }],
        rep_chantal_simple_good_2a: [{ on: [2], who: "chantal", text: "Kurkuma lässt grüßen" }],
        rep_chantal_simple_good_2c: [{ on: [1], who: "chantal", text: "es LAG am Licht" }],
        rep_chantal_bad_2a: [
            { on: [0], who: "chef", text: "Woher kommt eigentlich der Glitzer?" },
            { on: [1], who: "elster", text: "Tisch, Tacker, Tasse: ab sofort ein Inventarstück." }
        ],
        rep_chantal_bad_2b: [{ on: [0], who: "chef", text: "Die 38 passt." }],
        rep_chantal_bad_2c: [{ on: [2], who: "chantal", text: "inzwischen 512, ich hab den Hund dazugestellt" }],
        rep_chantal_nemesis_1: [{ on: [0], who: "gabi", text: "Eins hab ich aufgehoben. Für deinen Geburtstag." }],
        rep_chantal_nemesis_2a: [{ on: [1], who: "chantal", text: "danke. echt" }],
        rep_chantal_nemesis_2c: [{ on: [1], who: "chantal", text: "am Freitag komm ich gucken" }],
        rep_chantal_filler_good_1: [{ on: [0], who: "elster", text: "Welcher Betrag stand vorher dort?" }],
        rep_chantal_filler_bad_1: [{ on: [0], who: "chantal", text: "es fließt wieder" }],
        rep_egon_story_1: [
            { on: [0], who: "egon", text: "Die Zange hast du noch." },
            { on: [2], who: "egon", text: "Prinzessin." }
        ],
        rep_egon_story_2a: [
            { on: [0], who: "kevin", text: "es waren nur zwei stunden" },
            { on: [2], who: "egon", text: "Nicht die dritte Tür." }
        ],
        rep_egon_story_2c: [{ on: [1], who: "egon", text: "Zwei hab ich noch." }],
        rep_egon_simple_good_1: [{ on: [1], who: "egon", text: "Strich geht nicht ab." }],
        rep_egon_simple_good_2a: [{ on: [0], who: "egon", text: "Besen hält." }],
        rep_egon_simple_good_2b: [
            { on: [1], who: "egon", text: "Hab eine Tür reingemacht." },
            { on: [2], who: "egon", text: "Heft 12 ist neu." }
        ],
        rep_egon_simple_bad_1: [
            { on: [0], who: "egon", text: "9,2." },
            { on: [1], who: "egon", text: "Größe 43. Linker Absatz ist schief." }
        ],
        rep_egon_simple_bad_2a: [{ on: [1], who: "egon", text: "Was?" }],
        rep_egon_simple_bad_2b: [{ on: [1], who: "egon", text: "Schere war im Müll. Geht wieder." }],
        rep_egon_simple_bad_2c: [
            { on: [1], who: "egon", text: "Der Blaumann ist gut." },
            { on: [2], who: "egon", text: "Steht dir, der Hut." }
        ],
        rep_egon_nemesis_2a: [{ on: [2], who: "egon", text: "44. Einer fehlt." }],
        rep_egon_nemesis_2b: [{ on: [2], who: "egon", text: "Dritter Platz." }],
        rep_egon_filler_good_2: [{ on: [1], who: "egon", text: "Und?" }],
        rep_egon_filler_bad_1: [{ on: [1], who: "egon", text: "Guter Ventilator." }],
        rep_ceo_story_1: [
            { on: [0], who: "chef", text: "Das Lied kenne ich nicht." },
            { on: [1], who: "elster", text: "Es gibt eine zweite Aufnahme." }
        ],
        rep_ceo_story_2a: [
            { on: [0], who: "elster", text: "Die sechs Prozent liegen noch bei mir." },
            { on: [1], who: "gabi", text: "Die Ecke war ich." }
        ],
        rep_ceo_story_2b: [{ on: [2], who: "chef", text: "Es ist wieder da." }],
        rep_ceo_story_2c: [
            { on: [0], who: "kevin", text: "akhjdf874 läuft bei mir durch" },
            { on: [1], who: "kevin", text: "ich lauf noch" }
        ],
        rep_ceo_simple_good_1: [
            { on: [1], who: "chef", text: "Ich spüre sie noch." },
            { on: [2], who: "elster", text: "Links drei Millimeter zu breit." }
        ],
        rep_ceo_simple_good_2a: [{ on: [1], who: "bello" }],
        rep_ceo_simple_good_2c: [{ on: [2], who: "chef", text: "Können Sie auch Sushi?" }],
        rep_ceo_simple_bad_1: [{ on: [1], who: "elster", text: "Der Rasenmäher ist da. Wohin damit?" }],
        rep_ceo_simple_bad_2b: [{ on: [2], who: "chef", text: "Die Inspektion dauert recht lange." }],
        rep_ceo_simple_bad_2c: [{ on: [2], who: "chef", text: "Bis wann?" }],
        rep_ceo_nemesis_1: [{ on: [1], who: "chef", text: "Was genau wissen Sie?", back: "Genug." }],
        rep_ceo_filler_good_1: [{ on: [1], who: "chef", text: "Genial! Von wem ist das?" }],
        rep_ceo_filler_good_2: [{ on: [1], who: "chef", text: "Die Lampe stand falsch." }],
        rep_ceo_filler_bad_2: [{ on: [0], who: "chef", text: "Wo waren Sie bei Punkt vier?" }],
        rep_elster_story_1: [
            { on: [0], who: "elster", text: "Ich habe Hobbys." },
            { on: [1], who: "elster", text: "Es sind inzwischen 64." }
        ],
        rep_elster_story_2a: [{ on: [1], who: "elster", text: "Minus 300 Gramm." }],
        rep_elster_story_2b: [{ on: [1], who: "elster", text: "Er wiegt 5,8 Kilo. Das ist Fell." }],
        rep_elster_story_2c: [{ on: [2], who: "elster", text: "Einer hat sich gefunden. In meinem Ordner." }],
        rep_elster_simple_good_1: [{ on: [0], who: "elster", text: "Die Münze liegt noch da." }],
        rep_elster_simple_good_2b: [{ on: [1], who: "elster", text: "Auch das Duplikat nicht." }],
        rep_elster_simple_good_2c: [{ on: [1], who: "elster", text: "Es gibt noch ein zweites Video." }],
        rep_elster_simple_bad_1: [
            { on: [0], who: "elster", text: "0,20 Euro unter dem Kopierer. Sichergestellt." },
            { on: [1], who: "elster", text: "2019 hatte der Automat eine andere Schrift." }
        ],
        rep_elster_simple_bad_2b: [{ on: [1], who: "elster", text: "Meine Augen sind ausgezeichnet." }],
        rep_elster_nemesis_1: [{ on: [1], who: "elster", text: "Vier Minuten über dem Schnitt." }],
        rep_elster_nemesis_2a: [{ on: [1], who: "elster", text: "Ich beobachte Sie weiterhin.", back: "Ich Sie auch." }],
        rep_elster_nemesis_2b: [{ on: [0], who: "kevin", text: "welcher drehstuhl" }],
        rep_elster_nemesis_2c: [{ on: [0], who: "elster", text: "Der Durchschlag war für die Akten." }],
        rep_elster_filler_good_2: [{ on: [0], who: "elster", text: "Er war nur kurz bei den Nachbarn." }],
        rep_elster_filler_bad_1: [{ on: [0], who: "elster", text: "402-B. Bitte berichtigen und abzeichnen." }],
        rep_elster_filler_bad_2: [{ on: [0], who: "elster", text: "Das Brüllen: 11 Sekunden." }],
        rep_markus_story_1: [{ on: [0], who: "markus", text: "Der Kunde sagt, sie denkt sehr gründlich." }],
        rep_markus_story_2c: [{ on: [0], who: "kevin", text: "ich träum in gelb" }],
        rep_markus_simple_good_1: [{ on: [2], who: "markus", text: "Im Besprechungsraum geht der Beamer nicht mehr aus." }],
        rep_markus_simple_good_2b: [{ on: [2], who: "markus", text: "Staffel 4 ist schwach." }],
        rep_markus_simple_good_2c: [{ on: [2], who: "elster", text: "Elf Headsets?" }],
        rep_markus_simple_bad_1: [{ on: [0], who: "kevin", text: "hab auch hallo gesagt. jetzt läuft musik" }],
        rep_markus_simple_bad_2b: [
            { on: [0], who: "markus", text: "Der Stuhl hat wenigstens zugehört." },
            { on: [2], who: "markus", text: "Inzwischen vier. Und zwei U-Boote." }
        ],
        rep_markus_simple_bad_2c: [{ on: [2], who: "markus", text: "Dein Angebot ist mir zu teuer." }],
        rep_markus_nemesis_1: [{ on: [1], who: "markus", text: "Reinigung: 84 Euro. Kai-Uwe weint noch." }],
        sq_cake_1: [
            { on: [0], who: "chef", text: "Es ist IMMER NOCH meins." },
            { on: [2], who: "chantal", text: "du hast ZUGEHÖRT??" }
        ],
        sq_cake_2a: [{ on: [0], who: "kevin", text: "stuhl steht wieder da. sorry nochmal" }],
        sq_cake_2c: [{ on: [1], who: "chef", text: "Meine Frau fragt nach dem Rezept." }],
        sq_fire_1: [{ on: [1], who: "elster", text: "Die Kekse waren abgezählt." }],
        sq_fire_2b: [{ on: [1], who: "kevin", text: "ich weiß bis heute nicht wer mir die geschickt hat" }],
        sq_fire_2c: [{ on: [0], who: "chef", text: "Haben Sie noch so einen Riegel?" }],
        sq_usb_1: [{ on: [0], who: "egon", text: "Da unten liegen vier." }],
        sq_usb_2a: [{ on: [0], who: "chef", text: "Wie weit sind Sie? Und wie finden Sie den Hausmeister?" }],
        sq_usb_2b: [{ on: [1], who: "gabi", text: "Der zweite Track war gar nicht schlecht." }],
        sq_printer_1: [{ on: [2], who: "chef", text: "Ich dachte, das sei ansteckend." }],
        sq_printer_2b: [{ on: [1], who: "kevin", text: "hab die schneeschuhe extra von zuhause geholt" }],
        sq_investigation: [
            { on: [0], who: "bello" },
            { on: [1], who: "chef", text: "Hat er gestanden?" }
        ],
        sq_investigation_2a: [
            { on: [0], who: "chantal", text: "ich hatte ihn FAST" },
            { on: [1], who: "chef", text: "Er ist aber auch ein Feiner." },
            { on: [2], who: "bello" }
        ],
        sq_investigation_2b: [{ on: [2], who: "chef", text: "Neunmal?" }],
        sq_investigation_2c: [{ on: [1], who: "kevin", text: "der donut war noch gut" }],
        sq_loose_cable_2b: [{ on: [1], who: "chef", text: "Man erkennt auch die Uhrzeit." }],
        sq_package_open_2a: [{ on: [0], who: "chef", text: "Können wir davon noch welche bekommen?" }],
        sq_package_open_2c: [{ on: [2], who: "chef", text: "Es sind jetzt drei Teile übrig." }],
        sq_shelf_1: [{ on: [0], who: "egon", text: "Murmel liegt noch." }],
        sq_shelf_2b: [{ on: [1], who: "gabi", text: "Das war MEIN Tipp-Ex." }],
        sq_chair_1: [
            { on: [0], who: "chef", text: "Bei mir hat er nie geseufzt." },
            { on: [2], who: "egon", text: "Guter Sessel." }
        ],
        sq_chair_2: [{ on: [1], who: "chef", text: "Zweite Strophe war falsch." }],
        sq_janitor_talk: [
            { on: [0], who: "egon", text: "KEINEM. Auch keinem Buch." },
            { on: [1], who: "egon", text: "Das Beste kam nach der Ecke." }
        ],
        sq_archive_find: [
            { on: [0], who: "gabi", text: "Eine fehlt." },
            { on: [1], who: "gabi", text: "Den Daumen kenn ich." }
        ],
        sq_archive_find_2a: [{ on: [1], who: "gabi", text: "Das Tütchen hab ich noch." }],
        sq_toner_trap: [
            { on: [0], who: "elster", text: "Es war ein sehr leises Husten." },
            { on: [1], who: "elster", text: "Huch." }
        ],
        sq_toner_trap_2b: [{ on: [0], who: "elster", text: "Es ging nach vier Tagen weg." }],
        sq_fresh_air: [{ on: [1], who: "markus", text: "Meine Lippe hatte Donnerstag wieder Normalgröße." }],
        sq_package_help: [{ on: [1], who: "chantal", text: "ich hatte es WIRKLICH storniert" }],
        sq_alarm_fail_1: [{ on: [1], who: "egon", text: "Depp." }],
        sq_alarm_fail_2: [{ on: [1], who: "kevin", text: "der helm hat mir gepasst. nur mal so" }],
        sq_elster_blockade_1: [
            { on: [0], who: "elster", text: "Die Nieren haben sich erholt." },
            { on: [3], who: "elster", text: "Vollmilch wäre auch gegangen." }
        ],
        sq_elster_blockade_2: [{ on: [0], who: "kevin", text: "es war das beste croissant meines lebens" }],
        sq_manual_read_1: [{ on: [1], who: "chef", text: "Welches Level haben Sie jetzt?" }],
        sq_manual_read_2a: [{ on: [1], who: "kevin", text: "die andere hälfte war auch noch nicht durch" }],
        sq_lost_stick_1: [{ on: [2], who: "gabi", text: "AUF DEM KLO?" }],
        sq_cable_hunt_1: [
            { on: [0], who: "elster", text: "500 Etiketten. Kostenstelle?" },
            { on: [1], who: "kevin", text: "ich hab ihm gesagt es wird wieder" }
        ],
        sq_fire_drill_1: [
            { on: [0], who: "chef", text: "Ich habe 'Papierkorb' notiert." },
            { on: [1], who: "elster", text: "Sie wurden unter V abgeheftet." },
            { on: [2], who: "chef", text: "Acht. Ich habe zu spät gedrückt." }
        ],
        sq_fire_drill_2b: [{ on: [0], who: "kevin", text: "die nelke war von mir. ich dachte halt" }],
        sq_perfect_script_1: [{ on: [2], who: "kevin", text: "und?? was kam raus" }],
        sq_security_audit_2a: [{ on: [1], who: "kevin", text: "es gab da wenigstens kekse" }],
        sq_gabi_pc: [
            { on: [0], who: "gabi", text: "Der Knicks war ernst gemeint." },
            { on: [1], who: "gabi", text: "Es waren die mit Marmelade." },
            { on: [2], who: "gabi", text: "Die Maus lag zwei Zentimeter weiter links." }
        ],
        sq_boss_chair: [
            { on: [0], who: "chef", text: "Wo ist meine Folie?" },
            { on: [1], who: "chef", text: "Ich saß darin." },
            { on: [2], who: "chef", text: "Stufe drei ist besser." }
        ],
        sq_dog_found_1: [{ on: [0], who: "chef", text: "Er hat die besten Zahlen im Haus." }],
        sq_dog_found_2a: [{ on: [0], who: "elster", text: "2019 ist wellig." }],
        sq_dog_found_2b: [{ on: [0], who: "bello" }],
        sq_parking_1: [
            { on: [1], who: "egon", text: "Schleife war sauber." },
            { on: [2], who: "chef", text: "Doch." }
        ],
        sq_smile_gate_2a: [{ on: [2], who: "kevin", text: "ich hatte an dem tag ANGST" }],
        sq_smile_gate_2c: [{ on: [1], who: "chef", text: "Ich habe an dem Tag nichts gegessen." }],
        sq_desk_rise_1: [{ on: [1], who: "egon", text: "Der Käsekuchen gehört mir." }],
        sq_desk_rise_2b: [
            { on: [0], who: "kevin", text: "gab dann doch noch pommes. danke" },
            { on: [1], who: "egon", text: "Größe 43." }
        ],
        sq_desk_rise_2c: [{ on: [1], who: "chantal", text: "bei 90 Euro, soll ich??" }],
        sq_shredder_2a: [{ on: [0], who: "egon", text: "Halben Namen gefunden." }],
        sq_shredder_2b: [{ on: [2], who: "kevin", text: "sind jetzt drei. eine ist von 2014" }],
        sq_shredder_2c: [
            { on: [0], who: "elster", text: "Ich habe es geändert." },
            { on: [2], who: "chef", text: "In Staffel zehn verkauft sie die Praxis." }
        ],
        sq_elster_cat_2a: [{ on: [0], who: "elster", text: "Rüdiger hatte den Rest." }],
        sq_elster_cat_2c: [{ on: [1], who: "elster", text: "Der Umschlag war aus Ihrer Schublade." }],
        sq_shredder_puzzle_1: [{ on: [1], who: "elster", text: "Mit den Ecken fängt man immer an." }],
        sq_shredder_puzzle_2a: [{ on: [2], who: "elster", text: "Es waren drei Kerzen." }],
        sq_shredder_puzzle_2c: [
            { on: [0], who: "elster", text: "Der Kugelschreiber war geliehen." },
            { on: [2], who: "kevin", text: "sie hat mir einen tee gemacht" }
        ],
        sq_fragile_drive_1: [{ on: [1], who: "egon", text: "Danke. Waren reduziert." }],
        sq_fragile_drive_2c: [{ on: [1], who: "chantal", text: "das Schaf heißt Uwe" }],
        sq_boss_fight_hallway_1: [{ on: [0], who: "markus", text: "War mein Raum." }],
        sq_printer_jam_2a: [{ on: [1], who: "chef", text: "Ihr Haar war sehr weich." }],
        sq_printer_jam_2b: [{ on: [1], who: "elster", text: "Kostenstelle 0815, Panik." }],
        sq_crying_intern_1: [{ on: [0], who: "kevin", text: "ich weiß wie das ist" }],
        sq_wrong_delivery_1: [
            { on: [0], who: "elster", text: "Bei mir haben Sie nicht gefragt." },
            { on: [1], who: "gabi", text: "In die SONNE." }
        ],
        sq_wrong_delivery_2a: [{ on: [1], who: "elster", text: "Man hat es gehört." }],
        sq_wrong_delivery_2c: [{ on: [0], who: "egon", text: "Beim vierten 'Unglaublich' wusste ich es." }],
        sq_drafty_door_1: [
            { on: [0], who: "egon", text: "Zeh war gebrochen." },
            { on: [1], who: "egon", text: "Der Spatz heißt Horst." }
        ],
        sq_elearning_1: [{ on: [2], who: "kevin", text: "darf ich mir die uhr mal leihen" }],
        sq_elearning_2c: [
            { on: [0], who: "markus", text: "Du redest übrigens im Schlaf, Tiger." },
            { on: [1], who: "markus", text: "Einmal hab ich geblutet." }
        ],
        sq_workout_1: [
            { on: [1], who: "chantal", text: "du bist jetzt im Verteiler. jeden Dienstag" },
            { on: [2], who: "chantal", text: "wir haben dich gehört" }
        ],
        sq_dance_2a: [{ on: [1], who: "chantal", text: "die Rückwärtsversion ist auch super" }],
        sq_awkward_2b: [{ on: [1], who: "kevin", text: "die tür war sehr sauber" }],
        sq_fire_ext_1: [{ on: [2], who: "egon", text: "In 312 fehlt einer." }],
        sq_fire_ext_2a: [{ on: [1], who: "kevin", text: "krieg ich das ladekabel wieder" }],
        sq_fire_ext_2b: [{ on: [0], who: "egon", text: "Waren keine Schuppen." }],
        sq_temp_1: [{ on: [1], who: "gabi", text: "Geht mit Nagellackentferner ab." }],
        sq_salary_leak: [
            { on: ["loot_it"], who: "kevin", text: "die gefahrenzulage ist wegen DIR" },
            { on: ["leak_who"], who: "elster", text: "Ihre Anfrage liegt vor. Bearbeitung: nein." }
        ],
        sq_phone_parking_taped: [{ on: ["end_egon"], who: "egon", text: "Band war meins." }],
        sq_phone_parking_blocked: [{ on: ["end_key"], who: "chef", text: "Der zweite Gang klemmt." }],
        sq_food_bowl_delivery: [{ on: ["bowl_birds"], who: "egon", text: "Die Avocado liegt da noch." }],
        sq_chantal_help: [{ on: ["insta_model"], who: "chantal", text: "du blinzelst auf ALLEN" }],
        sq_team_gossip_2: [{ on: ["gossip_tie"], who: "chef", text: "Es sind Stockenten." }],
        sq_phone_ceo_smarthome: [
            { on: ["res_fix"], who: "chef", text: "Es heißt jetzt Wichtig1234." },
            { on: ["res_refuse"], who: "chef", text: "Von hinten. Rein theoretisch." },
            { on: ["robot_sofa"], who: "chef", text: "Der Pokal war für Anwesenheit." }
        ],
        sq_phone_kevin_crypto: [
            { on: ["res_blackmail"], who: "kevin", text: "sechs cent jetzt, pate" },
            { on: ["res_ignore"], who: "kevin", text: "es sind 71 grad. falls es dich interessiert" }
        ],
        sq_phone_chantal_home: [
            { on: ["res_chan_mad"], who: "chantal", text: "Manno" },
            { on: ["res_chan_happy"], who: "elster", text: "Stiefel, Größe 39. Kostenstelle?" }
        ],
        sq_teams_ceo_panic: [
            { on: ["pull_cable"], who: "chef", text: "Ich hasse Sie nicht mehr." },
            { on: ["mac_guess"], who: "chef", text: "Der Bagger heißt Bodo." }
        ],
        sq_crypto_kai: [{ on: ["funny"], who: "markus", text: "Hol das nächste Mal die Schlossallee raus." }],
        sq_bday_1: [
            { on: [0], who: "gabi", text: "Den Locher hab ich immer noch dabei." },
            { on: [1], who: "chantal", text: "DA STAND MEIN NAME DRAUF" }
        ],
        call_kevin: [
            { on: [0], who: "kevin", text: "ich bin dann später wieder aufgestanden" },
            { on: [1], who: "kevin", text: "bin auf seite 41" }
        ],
        call_ceo: [{ on: [2], who: "chef", text: "Heute sind es 84." }],
        call_markus: [
            { on: [0], who: "markus", text: "Unterschrieben. Mitsamt dem Tape." },
            { on: [2], who: "markus", text: "ICH WILL IMMER NOCH PAPIER." }
        ],
        call_sekretary_1: [
            { on: [1], who: "gabi", text: "Der war mit Schokostreuseln. Weiß ich noch genau." },
            { on: [2], who: "gabi", text: "Die Gummibärchen hatte ich gesucht." }
        ],
        call_egon: [
            { on: [0], who: "egon", text: "Hab es gelassen." },
            { on: [1], who: "kevin", text: "war die noch halb voll" }
        ],
        call_chantal: [
            { on: [1], who: "chantal", text: "Absatz 4 war am schlimmsten" },
            { on: [2], who: "chantal", text: "welche Spesen" }
        ],
        call_kevin2: [{ on: [0], who: "kevin", text: "es fängt mit P an oder" }],
        call_lena: [{ on: [0], who: "chef", text: "Welche Präsentation?" }],
        call_deaf: [{ on: [0], who: "kevin", text: "WAS HAST DU GESCHRIEBEN" }],
        call_waiting_hell: [{ on: [2], who: "kevin", text: "zwei und vier hatte ich schon geübt" }],
        call_kevin_microsoft: [{ on: [0], who: "kevin", text: "er war echt nett aber" }],
        call_mouse_in_printer: [{ on: [1], who: "gabi", text: "Sie war am Freitag wieder da." }],
        call_kevin_button_1: [{ on: ["res_panic"], who: "kevin", text: "der ellbogen zählt nicht" }],
        call_gabi_sugar: [
            { on: [0], who: "gabi", text: "Ich hab einen neuen Ordner. Du findest ihn nicht." },
            { on: [1], who: "gabi", text: "Du hast was gut bei mir." },
            { on: [2], who: "gabi", text: "SENF." }
        ],
        call_elster_excel: [
            { on: [1], who: "elster", text: "Das Ticket ist noch offen." },
            { on: [2], who: "elster", text: "Er hat Sie seitdem zweimal erwähnt." }
        ],
        call_climate_emergency: [{ on: [2], who: "egon", text: "Zettel hängt. BLAU heizt." }],
        call_boss_pocket: [
            { on: [0], who: "chef", text: "Was haben Sie gehört?" },
            { on: [2], who: "chef", text: "Gut." }
        ],
        call_boss_tunnel: [{ on: [1], who: "chef", text: "Dann ist das ja beschlossen." }],
        call_pw_lost: [
            { on: [0], who: "chef", text: "Diese Zeile bitte schwärzen." },
            { on: [2], who: "elster", text: "Mir hat er es auch gesagt." }
        ],
        call_time_1: [{ on: [1], who: "kevin", text: "ich war das NICHT" }],
        call_locked_in: [{ on: [1], who: "egon", text: "Woher weißt du das?" }],
        call_recruit_1: [{ on: ["res_nothing"], who: "chef", text: "Das hätten Sie mir auch sagen können." }],
        call_canteen_fix: [{ on: [2], who: "kevin", text: "du schuldest mir noch 2,20" }],
        call_gabi_gossip_1: [{ on: [0], who: "gabi", text: "Sie sind wieder zusammen!" }],
        call_junior_2a: [{ on: [1], who: "kevin", text: "er darf kommen. seine mama hat ja gesagt" }],
        mail_borrow_1: [{ on: [1], who: "chantal", text: "er ist jetzt rosa" }],
        mail_borrow_2: [{ on: [0], who: "egon", text: "Tacker geht noch." }],
        mail_plant_1: [{ on: [0], who: "gabi", text: "Er steht jetzt hinter Glas." }],
        mail_plant_2: [{ on: [0], who: "gabi", text: "Ein Blatt ist grün. Ich sag nur." }],
        mail_egon_ball: [
            { on: [0], who: "egon", text: "Er schläft damit." },
            { on: [1], who: "egon", text: "Er sucht ihn noch." }
        ],
        mail_dog_1: [
            { on: [0], who: "bello" },
            { on: [1], who: "chantal", text: "du hast wirklich geniest?" }
        ],
        mail_dog_bite: [{ on: [0], who: "bello" }],
        mail_chantal_mac: [{ on: [0], who: "chantal", text: "es ruckelt immer noch" }],
        mail_chantal_cat: [{ on: [0], who: "chantal", text: "sie hat dir verziehen" }],
        mail_thought_parking: [
            { on: [0], who: "chef", text: "Es war mein Leihwagen." },
            { on: [1], who: "chef", text: "Was stand eigentlich auf Ihrem Block?" }
        ],
        mail_meeting_1: [{ on: [0], who: "chef", text: "Ich habe es für Fernweh gehalten." }],
        mail_bonus_fail: [{ on: [0], who: "elster", text: "Der Gutschein war übertragbar." }],
        mail_bet_1: [{ on: [0], who: "kevin", text: "niemals ist kein datum" }],
        mail_xmas_vote: [
            { on: [0], who: "egon", text: "Hängt jetzt im Rahmen." },
            { on: [2], who: "kevin", text: "streber" }
        ],
        mail_ceo_blockchain: [{ on: [0], who: "chef", text: "Man schmeckt es." }],
        mail_key_2: [{ on: [0], who: "gabi", text: "Grüß die Nichte." }],
        mail_krause_fridge: [{ on: [0], who: "egon", text: "Dose ist sauber. Riecht noch." }],
        mail_cleaner_fridge: [{ on: [0], who: "elster", text: "Ich hatte eine Klammer auf der Nase." }],
        mail_legal_warning: [{ on: [0], who: "kevin", text: "teil 6 war besser" }],
        mail_kevin_noise: [{ on: [0], who: "kevin", text: "bin bis zum bäcker gekommen" }],
        meet_review_1: [
            { on: ["res_klartext"], who: "kevin", text: "der daumen war ernst gemeint" },
            { on: ["res_nicken"], who: "egon", text: "Neunundvierzig. Eine liegt bei mir." }
        ],
        meet_synergie_1: [
            { on: ["res_vorfall"], who: "chantal", text: "acht. einmal war was im Flur" },
            { on: ["res_stift"], who: "chef", text: "Schreibt er gut?" },
            { on: ["res_chantal_allein"], who: "chantal", text: "vier Zeilen und drei Smileys. die waren wichtig" }
        ],
        meet_kennzahlen_1: [
            { on: ["res_konzentrier"], who: "kevin", text: "blau heißt gerd" },
            { on: ["res_wirken"], who: "kevin", text: "das wasser war eiskalt" },
            { on: ["res_uhr_kenn"], who: "chef", text: "Vier Minuten?" }
        ],
        meet_beamer_1: [
            { on: ["res_leiter"], who: "egon", text: "Der Knopf ist elektrisch." },
            { on: ["res_aufloesen"], who: "egon", text: "War trotzdem die Elektrik." },
            { on: ["res_weggesehen"], who: "egon", text: "Danke." }
        ],
        meet_tool_1: [
            { on: ["res_zuklappen"], who: "elster", text: "Er hat sich nicht gemeldet." },
            { on: ["res_preis"], who: "elster", text: "Mein Kessel klingt anders." },
            { on: ["res_elster_macht"], who: "elster", text: "Es waren fünf. Eine war eine Feststellung." },
            { on: ["res_nichts"], who: "elster", text: "2,3 Kilogramm." }
        ],
        meet_neuling_1: [{ on: ["res_markus"], who: "markus", text: "Elf STARKE Minuten." }],
        meet_leer_1: [
            { on: ["res_mit_mir"], who: "gabi", text: "Nächsten Freitag bring ich Kuchen mit." },
            { on: ["res_serientermin"], who: "gabi", text: "Ich lach immer noch." },
            { on: ["res_ueberlassen"], who: "gabi", text: "Zweimal." }
        ],
        meet_audit_1: [
            { on: ["res_weiter"], who: "elster", text: "Es waren zwölf." },
            { on: ["res_alle"], who: "elster", text: "Es ist noch immer dasselbe Blatt." },
            { on: ["res_elster_rat"], who: "elster", text: "Den Bleistift hätte ich gern zurück." }
        ],
        meet_video_1: [
            { on: ["res_vortrag"], who: "chef", text: "Ich kann ihn noch einmal halten." },
            { on: ["res_antwort"], who: "chef", text: "Und?" }
        ],
        meet_ki_1: [{ on: ["res_haftung"], who: "chef", text: "Die Wand haftet nicht. Ich habe gefragt." }],
        meet_kultur_1: [{ on: ["res_warum"], who: "chef", text: "Ich kann auch so herum lesen." }],
        meet_umfrage_1: [{ on: ["res_app"], who: "chantal", text: "WIE heißt sie??" }],
        talk_day: [
            { on: ["own3_0"], who: "chef", text: "Der Kugelschreiber war leer." },
            { on: ["own3_1"], who: "chef", text: "Die Frage war ernst gemeint.", back: "Eins. Dieses Buch." },
            { on: ["own3_2"], who: "chef", text: "Und dann haben Sie weitergeredet." },
            { on: ["own3_3"], who: "chef", text: "Die Rollen sind neu. Ich habe sie getestet." },
            { on: ["own3_4"], who: "elster", text: "Der eigene Anteil wird gesondert abgelegt." },
            { on: ["own2_1"], who: "elster", text: "Ränder werden nicht archiviert." },
            { on: ["own2_4"], who: "gabi", text: "Ich hatte Kuchen. Sag doch was." },
            { on: ["house3_0"], who: "kevin", text: "ich war auch dabei. es war schlimmer" },
            { on: ["house3_1"], who: "chef", text: "Es waren neun." },
            { on: ["house3_2"], who: "elster", text: "Genickt wird nicht abgelegt." },
            { on: ["house3_4"], who: "chantal", text: "danke!! das bild ist von mir" },
            { on: ["house2_2"], who: "chef", text: "'Trifft zu?' Das fragen wir uns hier oben auch." },
            { on: ["house2_3"], who: "chef", text: "Mit drei h. Ich habe nachgefragt." },
            { on: ["other3_0"], who: "gabi", text: "Wir hatten uns abgesprochen." },
            { on: ["other3_1"], who: "chantal", text: "wir waren alle im Besprechungsraum. es ging um dich" },
            { on: ["other3_4"], who: "elster", text: "Für diese Dienstreise fehlt mir der Antrag." },
            { on: ["other2_0"], who: "gabi", text: "Dein Löffel liegt am Empfang." },
            { on: ["other2_1"], who: "elster", text: "Das war mein Lineal." },
            { on: ["other2_2"], who: "kevin", text: "es gab wirklich keine kekse", back: "Ich weiß." },
            { on: ["other2_3"], who: "kevin", text: "was war denn das nette", back: "Such dir was aus." },
            { on: ["other2_4"], who: "markus", text: "Meinen bitte mit k." },
            { on: ["mixed_1"], who: "kevin", text: "welcher von denen hat mein ladekabel" },
            { on: ["mixed_2"], who: "elster", text: "Das Muster wurde verteilt. Mit Namen." },
            { on: ["mixed_3"], who: "chef", text: "Der Kleine Wagen. Ich fahre den großen." },
            { on: ["mixed_4"], who: "egon", text: "Oben ist, wo das Loch ist." }
        ]
    },

    pages: [
        { id: "stain_egon", who: "egon", rank: 1, when: p => p.stain, lines: [{ text: "Da gehört ein Untersetzer drunter." }] },
        { id: "stain_elster", who: "elster", rank: 1, when: p => p.stain, lines: [{ text: "Kaffee gehört in die Tasse." }] },
        { id: "stain_gabi", who: "gabi", rank: 1, when: p => p.stain, lines: [{ text: "Geht mit Natron raus. Glaub ich." }] },
        { id: "tel_gabi", who: "gabi", rank: 1, place: "sheet", when: p => p.sheet === 'tel', lines: [
            { text: "Das war MEIN Block." },
            { text: "Den Zettel hab ich zwei Tage gesucht." }
        ] },
        { id: "tel_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'tel', lines: [{ text: "Telefonnotizen sind aufzubewahren. Nicht hier." }] },
        { id: "napkin_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'napkin', lines: [{ text: "Servietten sind zum Essen da." }] },
        { id: "napkin_egon", who: "egon", rank: 1, place: "sheet", when: p => p.sheet === 'napkin', lines: [{ text: "Riecht noch nach Kantine." }] },
        { id: "napkin_gabi", who: "gabi", rank: 1, place: "sheet", when: p => p.sheet === 'napkin', lines: [{ text: "Auf der Rückseite ist Soße." }] },
        { id: "log_kevin", who: "kevin", rank: 1, place: "sheet", when: p => p.sheet === 'log', lines: [{ text: "wie hast du den drucker dazu gekriegt" }] },
        { id: "log_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'log', lines: [{ text: "Wie viele Seiten waren das insgesamt?", back: "Eine." }] },
        { id: "letter_gabi", who: "gabi", rank: 1, place: "sheet", when: p => p.sheet === 'letter', lines: [{ text: "Soll ich den mit rausgeben? Porto wär da.", back: "Nein!" }] },
        { id: "letter_elster", who: "elster", rank: 1, place: "sheet", when: p => p.sheet === 'letter', lines: [{ text: "Nicht abgeschickt. Gut so." }] },
        { id: "letter_chantal", who: "chantal", rank: 1, place: "sheet", when: p => p.sheet === 'letter', lines: [{ text: "SCHICK IHN AB" }] },
        { id: "rage_egon", who: "egon", rank: 1, when: p => p.end === 'RAGE', lines: [{ text: "Tür hängt wieder." }] },
        { id: "rage_elster", who: "elster", rank: 1, when: p => p.end === 'RAGE', lines: [{ text: "Die Rechnung liegt bei Ihnen im Fach." }] },
        { id: "rage_gabi", who: "gabi", rank: 1, when: p => p.end === 'RAGE', lines: [{ text: "Ich hab dir Baldrian in die Schublade gelegt." }] },
        { id: "tickets_kevin", who: "kevin", rank: 1, when: p => p.end === 'TICKETS', lines: [{ text: "ich hab zwei zugemacht. glaub ich" }] },
        { id: "tickets_markus", who: "markus", rank: 1, when: p => p.end === 'TICKETS', lines: [{ text: "Drei davon waren von mir. Sorry, Mann." }] },
        { id: "tickets_chef", who: "chef", rank: 1, when: p => p.end === 'TICKETS', lines: [{ text: "Eins davon war meins. Es ist noch offen." }] },
        { id: "fired_chef", who: "chef", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "Das nehmen wir zurück." }] },
        { id: "fired_egon", who: "egon", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "Acht Uhr. Wie immer." }] },
        { id: "fired_gabi", who: "gabi", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "Den Karton hab ich aufgehoben. Für alle Fälle." }] },
        { id: "fired_kevin", who: "kevin", rank: 1, when: p => p.end === 'FIRED', lines: [{ text: "ich hab deinen stuhl bewacht" }] },
        { id: "gala_chantal", who: "chantal", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "ich hab ALLES auf Video" }] },
        { id: "gala_egon", who: "egon", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "Zwei Säcke Konfetti." }] },
        { id: "gala_chef", who: "chef", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "Ein gelungener Abend. Ich habe NICHT getanzt." }] },
        { id: "gala_gabi", who: "gabi", rank: 1, when: p => p.end === 'PARTY', lines: [{ text: "Deine Jacke hängt noch bei mir." }] },
        { id: "ear_elster", who: "elster", rank: 1, when: p => p.eared, lines: [{ text: "Es gibt Lesezeichen. Bitte anfordern." }] },
        { id: "ear_kevin", who: "kevin", rank: 1, when: p => p.eared, lines: [{ text: "gute stelle" }] },
        { id: "ear_gabi", who: "gabi", rank: 1, when: p => p.eared, lines: [{ text: "Die hab ich auch zweimal gelesen." }] },
        { id: "drawn_chantal", who: "chantal", rank: 1, when: p => p.drawing, lines: [{ text: "du kannst ja ZEICHNEN" }] },
        { id: "drawn_kevin", who: "kevin", rank: 1, when: p => p.drawing && !['dog', 'rat', 'raccoon'].includes(p.drawing), lines: [{ text: "ist das ein hund", back: "Nein." }] },
        { id: "drawn_egon", who: "egon", rank: 1, when: p => p.drawing, lines: [{ text: "Perspektive stimmt nicht." }] },
        { id: "drawn_chef", who: "chef", rank: 1, when: p => p.drawing, lines: [{ text: "Soll ich das sein?" }] },
        { id: "drawn_markus", who: "markus", rank: 1, when: p => p.drawing, lines: [{ text: "Bestes Logo seit Jahren. Was willst du dafür?" }] },
        { id: "drawn_elster", who: "elster", rank: 1, when: p => p.drawing, lines: [{ text: "In der Arbeitszeit?" }] },
        { id: "short_egon", who: "egon", rank: 1, when: p => p.lines < 3 && p.end === 'WIN', lines: [{ text: "Kurzer Tag." }] },
        { id: "short_gabi", who: "gabi", rank: 1, when: p => p.lines < 3 && p.end === 'WIN', lines: [{ text: "Und der Rest?" }] },
        { id: "short_chef", who: "chef", rank: 1, when: p => p.lines < 3 && p.end === 'WIN', lines: [{ text: "War an dem Tag sonst nichts?" }] },
        { id: "long_chef", who: "chef", rank: 1, when: p => p.lines > 5, lines: [{ text: "Wird das ein Roman?" }] },
        { id: "long_markus", who: "markus", rank: 1, when: p => p.lines > 5, lines: [{ text: "Gibt's das auch als Präsentation?" }] },
        { id: "long_kevin", who: "kevin", rank: 1, when: p => p.lines > 5, lines: [{ text: "bis hier hab ich gelesen" }] },
        { id: "notes_kevin", who: "kevin", rank: 1, when: p => p.also, lines: [{ text: "wo kriegt man die gelben zettel" }] },
        { id: "notes_elster", who: "elster", rank: 1, when: p => p.also, lines: [{ text: "Haftnotizen, gelb: ein Blatt." }] },
        { id: "friday_gabi", who: "gabi", rank: 1, when: p => p.day === 4, lines: [{ text: "Freitags schreibst du viel schöner." }] },
        { id: "monday_gabi", who: "gabi", rank: 1, when: p => p.day === 0, lines: [{ text: "Montags drückst du so fest auf, das fühlt man eine Seite weiter." }] },
        { id: "monday_chantal", who: "chantal", rank: 1, when: p => p.day === 0, lines: [{ text: "montags bist du immer so" }] },
        { id: "any_chef", who: "chef", rank: 0, when: () => true, lines: [
            { text: "Ich lese das hier nicht." },
            { text: "Wer hat Ihnen das genehmigt?", back: "Sie." },
            { text: "Bin ich auf jeder Seite so?", back: "Nein. Auf der letzten waren Sie im Urlaub." }
        ] },
        { id: "any_elster", who: "elster", rank: 0, when: () => true, lines: [
            { text: "Zwei Kommafehler." },
            { text: "Die Seitenzahlen stimmen. Ich habe nachgezählt." },
            { text: "Der Kugelschreiber ist Firmeneigentum.", back: "Die Hand ist meine." }
        ] },
        { id: "any_egon", who: "egon", rank: 0, when: () => true, lines: [
            { text: "Heft lag auf der Heizung." },
            { text: "Schublade klemmt nicht mehr.", back: "Woher weißt du, wo es liegt?" },
            { text: "Schönes Heft. Gute Bindung." }
        ] },
        { id: "any_kevin", who: "kevin", rank: 0, when: () => true, lines: [
            { text: "ich les nur ganz kurz" },
            { text: "darf ich das meiner oma zeigen", back: "Nein." },
            { text: "wusste gar nicht dass du so viel denkst" }
        ] },
        { id: "any_gabi", who: "gabi", rank: 0, when: () => true, lines: [
            { text: "Ich war nur zum Abstauben hier." },
            { text: "Ich hab nichts gelesen. Nur das hier. Und das davor." },
            { text: "Wenn das verfilmt wird, spiel ich mich selbst." }
        ] },
        { id: "any_chantal", who: "chantal", rank: 0, when: () => true, lines: [
            { text: "das ist mein LIEBLINGSTAG" },
            { text: "mehr Absätze!! das liest sonst keiner", back: "Das soll auch keiner lesen." }
        ] },
        { id: "any_markus", who: "markus", rank: 0, when: () => true, lines: [
            { text: "Darf ich das zitieren?", back: "Nein." },
            { text: "Da steckt ein Podcast drin." }
        ] },
        { id: "any_bello", who: "bello", rank: 0, when: () => true, lines: [{}] }
    ],

    gunter: [
        { who: "gunter", text: "Guten Tag. Ich heiße wirklich so. — G.", back: "Sehr witzig, Kevin." },
        { who: "kevin", text: "ich war das nicht. ich mach NIE einen punkt am ende" },
        { who: "gunter", text: "Man darf mich übrigens füttern. Nougat. — G.", back: "Kevin, ich kenne deine Schrift." },
        { who: "elster", text: "Zu einem Gunter liegt keine Personalakte vor." },
        { who: "gunter", text: "Sie haben neulich das Licht brennen lassen. Ich habe es ausgemacht. — G.", back: "Kevin war in der Berufsschule. Ich habe dort angerufen." },
        { who: "chef", text: "Wer ist G.? Arbeitet der hier?", back: "Nachts, glaube ich." },
        { who: "egon", text: "Den kenn ich. Ordentlicher Kerl." },
        { who: "gunter", text: "Der Lüfter in Rack 3 schleift. Ich habe etwas Butter genommen. — G.", back: "Er schleift nicht mehr." },
        { who: "gabi", text: "Für G. ist ein Päckchen da. Kein Absender. Riecht nach Nougat." },
        { who: "gunter", text: "Vielen Dank für das Päckchen. — G.", back: "Das war nicht von mir." },
        { who: "kevin", text: "das war von mir. aber psst" },
        { who: "gunter", text: "Sie schreiben in letzter Zeit freundlicher. — G.", back: "Du auch." },
        { who: "elster", text: "Personalakte Gunter angelegt. Eintritt: unbekannt. Urlaub bisher: keiner." },
        { who: "gunter", text: "Urlaub? — G.", back: "Nimm dir mal einen Tag." },
        { who: "gunter", text: "Es war ein schöner Tag. Ich war am Fenster. — G." }
    ],

    later: [
        "Es ging weiter, siehe Seite {no}.",
        "Das war noch nicht alles. Seite {no}.",
        "Ich hatte ja keine Ahnung. Seite {no}.",
        "Dazu inzwischen mehr auf Seite {no}.",
        "Von wegen erledigt. Seite {no}.",
        "Das kam zurück, siehe Seite {no}.",
        "Siehe Seite {no}. Ich hätte es wissen können."
    ]
};
