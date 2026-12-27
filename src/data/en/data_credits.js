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
    { id: "cr_director", slot: "first", part: "Director", who: "Dr. Wichtig" },

    { id: "cr_printer", slot: "scene", seen: ["boss_printer_rage", "sq_printer_jam_1", "call_printer_noise", "call_mouse_in_printer"], part: "Printer", who: "does its own stunts" },
    { id: "cr_excavator", slot: "scene", seen: ["boss_excavator_1"], part: "Excavator", who: "no filming permit" },
    { id: "cr_fire", slot: "scene", seen: ["boss_fire"], part: "Pyrotechnics", who: "one capacitor" },
    { id: "cr_koi", slot: "scene", seen: ["boss_flood"], part: "Underwater unit", who: "Dr. Wichtig's koi" },
    { id: "cr_rain", slot: "scene", seen: ["boss_water_leak_1"], part: "Rain", who: "above rack 3" },
    { id: "cr_lift", slot: "scene", seen: ["cof_elevator_stuck_1"], part: "Location", who: "between 2nd and 3rd floor" },
    { id: "cr_cake", slot: "scene", seen: ["cof_birthday_cake_1", "sq_cake_1"], part: "Catering", who: "a cake of unknown origin" },
    { id: "cr_toner", slot: "scene", seen: ["sq_toner_trap"], part: "Make-up", who: "toner, cyan" },
    { id: "cr_cat", slot: "scene", seen: ["rep_elster_story_2b", "rep_elster_simple_good_2c"], part: "Animals", who: "Rüdiger the cat" },
    { id: "cr_skull", slot: "scene", seen: ["boss_ransomware"], part: "Graphics", who: "a skull, artist unknown" },
    { id: "cr_influencer", slot: "scene", seen: ["boss_tiktok"], part: "Second unit", who: "an influencer in the rack" },
    { id: "cr_script", slot: "scene", seen: ["boss_db_purge"], part: "Editing", who: "Kevin's delete script" },

    { id: "cr_kevin", slot: "crew", part: "Stunts", who: "Kevin" },
    { id: "cr_markus", slot: "crew", part: "Sound", who: "Markus, through two walls" },
    { id: "cr_egon", slot: "crew", part: "Lighting", who: "Egon" },
    { id: "cr_gabi", slot: "crew", part: "Press office", who: "Gabi, unasked" },
    { id: "cr_elster", slot: "crew", part: "Budget", who: "declined, Frau Elster" },
    { id: "cr_chantal", slot: "crew", part: "Costumes", who: "Chantal" },

    // the colleagues of this week (engine_favours.js): who helped, who settled an account
    { id: "cr_helped_kevin", slot: "helped", whom: "kevin", part: "Ticket removal", who: "Kevin, resolution: lol" },
    { id: "cr_helped_chantal", slot: "helped", whom: "chantal", part: "Quiet room", who: "Chantal and the unicorn blanket" },
    { id: "cr_helped_egon", slot: "helped", whom: "egon", part: "Tools", who: "from Egon's boiler suit" },
    { id: "cr_helped_wichtig", slot: "helped", whom: "wichtig", part: "Break in filming", who: "Dr. Wichtig, on the seventh hole" },
    { id: "cr_helped_elster", slot: "helped", whom: "elster", part: "Cancellations", who: "Frau Elster, stamped three times" },
    { id: "cr_helped_markus", slot: "helped", whom: "markus", part: "Client gifts", who: "from Markus' cupboard" },
    { id: "cr_helped_gabi", slot: "helped", whom: "gabi", part: "Good reputation", who: "Gabi, half of it true" },
    { id: "cr_hurt_kevin", slot: "hurt", whom: "kevin", part: "Special effects", who: "Kevin's red button" },
    { id: "cr_hurt_chantal", slot: "hurt", whom: "chantal", part: "Reviews", who: "Chantal's circle of chairs" },
    { id: "cr_hurt_egon", slot: "hurt", whom: "egon", part: "Inventory", who: "counted by Egon, twice" },
    { id: "cr_hurt_wichtig", slot: "hurt", whom: "wichtig", part: "Audience", who: "Dr. Wichtig, own chair" },
    { id: "cr_hurt_elster", slot: "hurt", whom: "elster", part: "Cuts", who: "Frau Elster, with a highlighter" },
    { id: "cr_hurt_markus", slot: "hurt", whom: "markus", part: "Rentals", who: "Markus, nothing returned so far" },
    { id: "cr_hurt_gabi", slot: "hurt", whom: "gabi", part: "Screenplay", who: "Gabi, based on hearsay" },

    { id: "cr_coffee", slot: "figure", of: "coffee", min: 3, part: "Coffee", who: "{n} cups" },
    { id: "cr_boss", slot: "figure", of: "emergencies", min: 2, part: "Emergencies", who: "{n}" },
    { id: "cr_mails", slot: "figure", of: "mails", min: 2, part: "Unread", who: "{n} emails" },
    { id: "cr_tickets", slot: "figure", of: "tickets", min: 1, part: "Open tickets", who: "{n}" },

    { id: "cr_monday", slot: "last", ends: "won", part: "To be continued", who: "Monday, 8 a.m." },
    { id: "cr_rage", slot: "last", ends: "rage", part: "Props", who: "one monitor, out of the window" },
    { id: "cr_chef", slot: "last", ends: "chef", part: "Lead role", who: "to be recast" },
    { id: "cr_full", slot: "last", ends: "tickets", part: "Ending", who: "will follow as a ticket" },
];
