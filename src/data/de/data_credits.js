/**
 * The credits of the week's film (8.1), beside the one lit window: what
 * somebody did (`part`) and who or what it was (`who`). Which of them run is
 * src/engine/engine_film.js filmCredits():
 *
 *   first    opens every film
 *   scene    one of the events in `seen` was answered this week
 *   crew     fits any week, and fills what the scenes leave free
 *   helped   this colleague (`whom`) did him a favour this week, or settled one
 *   hurt     and this one settled their account with him
 *   figure   a number of the week (`of`), from `min` on, as {n}
 *   last     closes the film, by how the week ended (`ends`)
 *
 * Three stand on a page. Labels and names, no sentences: each is read in a
 * second or two over a moving picture.
 */
export const credits = [
    { id: "cr_director", slot: "first", part: "Regie", who: "Dr. Wichtig" },

    { id: "cr_printer", slot: "scene", seen: ["boss_printer_rage", "sq_printer_jam_1", "call_printer_noise", "call_mouse_in_printer"], part: "Drucker", who: "macht seine Stunts selbst" },
    { id: "cr_excavator", slot: "scene", seen: ["boss_excavator_1"], part: "Bagger", who: "ohne Drehgenehmigung" },
    { id: "cr_fire", slot: "scene", seen: ["boss_fire"], part: "Pyrotechnik", who: "ein Kondensator" },
    { id: "cr_koi", slot: "scene", seen: ["boss_flood"], part: "Unterwasserszenen", who: "die Kois von Dr. Wichtig" },
    { id: "cr_rain", slot: "scene", seen: ["boss_water_leak_1"], part: "Regen", who: "über Rack 3" },
    { id: "cr_lift", slot: "scene", seen: ["cof_elevator_stuck_1"], part: "Drehort", who: "zwischen 2. und 3. Stock" },
    { id: "cr_cake", slot: "scene", seen: ["cof_birthday_cake_1", "sq_cake_1"], part: "Catering", who: "ein Kuchen unbekannter Herkunft" },
    { id: "cr_toner", slot: "scene", seen: ["sq_toner_trap"], part: "Maske", who: "Toner, cyan" },
    { id: "cr_cat", slot: "scene", seen: ["rep_elster_story_2b", "rep_elster_simple_good_2c"], part: "Tiere", who: "Kater Rüdiger" },
    { id: "cr_skull", slot: "scene", seen: ["boss_ransomware"], part: "Grafik", who: "ein Totenkopf, Urheber unbekannt" },
    { id: "cr_influencer", slot: "scene", seen: ["boss_tiktok"], part: "Zweites Kamerateam", who: "ein Influencer im Rack" },
    { id: "cr_script", slot: "scene", seen: ["boss_db_purge"], part: "Schnitt", who: "Kevins Löschskript" },

    { id: "cr_kevin", slot: "crew", part: "Stunts", who: "Kevin" },
    { id: "cr_markus", slot: "crew", part: "Ton", who: "Markus, durch zwei Wände" },
    { id: "cr_egon", slot: "crew", part: "Licht", who: "Egon" },
    { id: "cr_gabi", slot: "crew", part: "Pressestelle", who: "Gabi, ungefragt" },
    { id: "cr_elster", slot: "crew", part: "Budget", who: "abgelehnt, Frau Elster" },
    { id: "cr_chantal", slot: "crew", part: "Kostüme", who: "Chantal" },

    // the colleagues of this week (engine_favours.js): who helped, who settled an account
    { id: "cr_helped_kevin", slot: "helped", whom: "kevin", part: "Ticketabbau", who: "Kevin, Lösung: lol" },
    { id: "cr_helped_chantal", slot: "helped", whom: "chantal", part: "Ruheraum", who: "Chantal und die Einhorndecke" },
    { id: "cr_helped_egon", slot: "helped", whom: "egon", part: "Werkzeug", who: "aus Egons Blaumann" },
    { id: "cr_helped_wichtig", slot: "helped", whom: "wichtig", part: "Drehpause", who: "Dr. Wichtig, am siebten Loch" },
    { id: "cr_helped_elster", slot: "helped", whom: "elster", part: "Storno", who: "Frau Elster, dreimal gestempelt" },
    { id: "cr_helped_markus", slot: "helped", whom: "markus", part: "Kundengeschenke", who: "aus dem Schrank von Markus" },
    { id: "cr_helped_gabi", slot: "helped", whom: "gabi", part: "Guter Ruf", who: "Gabi, zur Hälfte wahr" },
    { id: "cr_hurt_kevin", slot: "hurt", whom: "kevin", part: "Spezialeffekte", who: "Kevins roter Knopf" },
    { id: "cr_hurt_chantal", slot: "hurt", whom: "chantal", part: "Kritiken", who: "Chantals Stuhlkreis" },
    { id: "cr_hurt_egon", slot: "hurt", whom: "egon", part: "Inventar", who: "von Egon gezählt, zweimal" },
    { id: "cr_hurt_wichtig", slot: "hurt", whom: "wichtig", part: "Publikum", who: "Dr. Wichtig, eigener Stuhl" },
    { id: "cr_hurt_elster", slot: "hurt", whom: "elster", part: "Kürzungen", who: "Frau Elster, mit Textmarker" },
    { id: "cr_hurt_markus", slot: "hurt", whom: "markus", part: "Verleih", who: "Markus, bisher ohne Rückgabe" },
    { id: "cr_hurt_gabi", slot: "hurt", whom: "gabi", part: "Drehbuch", who: "Gabi, nach Hörensagen" },

    { id: "cr_coffee", slot: "figure", of: "coffee", min: 3, part: "Kaffee", who: "{n} Tassen" },
    { id: "cr_boss", slot: "figure", of: "emergencies", min: 2, part: "Notfälle", who: "{n}" },
    { id: "cr_mails", slot: "figure", of: "mails", min: 2, part: "Ungelesen", who: "{n} Mails" },
    { id: "cr_tickets", slot: "figure", of: "tickets", min: 1, part: "Offene Tickets", who: "{n}" },

    { id: "cr_monday", slot: "last", ends: "won", part: "Fortsetzung", who: "Montag, 8 Uhr" },
    { id: "cr_rage", slot: "last", ends: "rage", part: "Requisite", who: "ein Monitor, aus dem Fenster" },
    { id: "cr_chef", slot: "last", ends: "chef", part: "Hauptrolle", who: "wird neu besetzt" },
    { id: "cr_full", slot: "last", ends: "tickets", part: "Schluss", who: "wird als Ticket nachgereicht" },
];
