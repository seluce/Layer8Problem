/**
 * The company portal (8.2): what the house writes about Müller's day, and
 * everything on the pages one can do something with.
 *
 * The intranet is the OFFICIAL voice, as data_intranet.js says: an article is
 * the company's version of a scene the player has just played, and the comments
 * under it are the colleagues, who were there. `told` is the comment on that
 * very answer ('scene/answer' as in state.answers), `say` stands under it
 * whichever way it went. An article must not say what the noticeboard says
 * about the same scene.
 *
 * Which scenes an article belongs to, its picture, and when it and its comments
 * appear is engine/portal.js, by the ids used here; lint-data holds the two
 * together. Nobody reads any of this aloud.
 *
 * The articles, posts and comments are typed by the people in them, so Kevin
 * writes small and Chantal uses emojis. The words of the page itself do not.
 */
export const portal = {

    /* ================================================================
       THE WORDS OF THE PORTAL ITSELF
       ================================================================ */
    page: {
        search: { hint: "People, rooms, culprits", go: "Go", title: "Search", none: "No results" },
        breaking: "Breaking",
        fresh: "NEW",
        leadTitle: "News from the House",
        moreNews: "All articles",
        noNews: "Nothing has happened yet today. The editorial team takes this for a transmission error.",
        newsTitle: "Articles",
        newsIntro: "Everything that has occurred in the building, in the version of the department responsible.",
        comments: { none: "No comments yet", one: "1 comment", many: "{n} comments" },
        today: "Today, {time}",
        earlier: "{day}, {time}",
        yesterday: "Yesterday, {time}",
        likes: "Liked by {n}",
        likesAll: "Liked by everybody (mandatory)",
        like: "Like",
        liked: "You like this",
        visitors: "You are visitor no.",
        visitorsNote: "Congratulations! You are our 1,000,000th visitor. Like everybody today.",
        surveyTitle: "Question of the Day",
        surveyThanks: "Thank you! Your answer is anonymous, Mr Miller.",
        surveyShare: "{n}%",
        surveyResult: "Result (as of before the vote)",
        peopleTitle: "Directory",
        peopleIntro: "Who in the building could be reached where.",
        ext: "Extension",
        call: "Call",
        nomineeTitle: "Nominate an Employee of the Month",
        nomineeText: "Every vote counts. Counting takes place next quarter.",
        nominee: "Nominate",
        nomineeDone: "Your nomination of {name} is with the jury. The jury is on holiday.",
        deskTitle: "Self-Service",
        deskIntro: "Many matters can be dealt with online. So can the rest, they are just not dealt with afterwards.",
        roomTitle: "Book a Room",
        roomText: "Whoever has booked a room counts as busy for half an hour. During that time not even management asks questions.",
        roomBook: "Book",
        roomBusy: "Taken",
        roomDone: "Booked until {time}. You are in a meeting. Whatever comes in meanwhile can wait.",
        roomOver: "Your meeting has ended. Nothing was decided.",
        ticketTitle: "Raise a Ticket",
        ticketText: "Please report technical problems here. Your matter goes straight to the person responsible.",
        ticketDone: "Ticket raised. Responsible: Miller, IT. You have just been notified.",
        rateTitle: "How Was Your Meal?",
        rateDone: "Thank you. The average remains at 4.8 stars.",
        searchLog: "Last searched for",
        voteLog: "Anonymous survey",
        pinLog: "Notice without approval",
        once: "Possible once a day.",
        costs: { ticket: "+1 ticket" },
        locked: "During working hours only.",
        full: "The system is not accepting anything at present. Reason: you.",
        signedIn: "{day}, {time}. Signed in as: Miller, IT",
        quickTitle: "Quick Links",
        quick: { people: "Who is responsible?", room: "Book a room", ticket: "Report a fault (to me)", canteen: "Menu", impressum: "Legal" },
        lunchTitle: "Canteen Today",
        older: "Older posts",
        found: { one: "1 result for '{word}'", many: "{n} results for '{word}'" },
        kinds: { page: "Page", people: "Directory", room: "Room", news: "Article", word: "Lexicon" },
        tracesTitle: "Digital Traces"
    },

    /** Who writes without having an entry in the directory: a name and a drawing. */
    voices: {
        facility:   { name: "Facilities Management", face: "tools" },
        purchasing: { name: "Central Purchasing", face: "trolley" },
        audit:      { name: "Internal Audit", face: "binder" },
        fire:       { name: "Fire Safety Officer", face: "extinguisher" }
    },

    /* The first line of a day in a theme week, in two tellings (engine/portal.js). */
    themes: {
        visit: [
            [
                "Distinguished visitor expected. How distinguished is still unclear.",
                "Headquarters confirms: there is a headquarters.",
                "Red carpet rolled out, one colleague still inside.",
                "Four guests, three colours, one suspicion.",
                "Dr Wichtig is bowing to everybody as a precaution."
            ],
            [
                "Headquarters is sending somebody who has been here before. Or somebody else.",
                "Foyer freshly painted. Please do not lean, not even if you are important.",
                "Rumour: the visitor left long ago. The rumour is being checked, and so is the visitor.",
                "Flowers for the visitor have arrived. Canteen announces salad.",
                "Welcome today. Stand on the right, hope on the left."
            ]
        ],
        audit: [
            [
                "Auditors in the building. We have nothing to hide and are not showing it.",
                "Auditors consider our coffee machine inexplicable.",
                "Mr Weich asks for receipts. He is given recipes.",
                "Ms Nagel is counting again. The building is counting along.",
                "Audit ends today. Sighs of relief after closing time only, please."
            ],
            [
                "Follow-up audit: Ms Nagel recognises us.",
                "Stocktaking finds one colleague too many. He is asked to come forward.",
                "Folder 23 has turned up. Inside: folder 22.",
                "Auditors praise our filing. We are auditing what they mean.",
                "Result today. Dr Wichtig is on a training course in the next room."
            ]
        ],
        move: [
            [
                "We are moving. Please keep your back straight.",
                "Third floor temporarily on the second.",
                "Tape running low. Canteen recommends caramel.",
                "Missing: the purchasing department, last seen at the lift.",
                "Move completed. If you are reading this in a box, please knock."
            ],
            [
                "About turn. Literally.",
                "Lift refuses boxes and two colleagues.",
                "New room numbers apply retroactively.",
                "Box in the corridor now has its own extension.",
                "Everything back in its place. Place is being looked for."
            ]
        ],
        cuts: [
            [
                "We are saving. This headline therefore ends h",
                "Every other lamp off. Every other colleague has tripped.",
                "Savings tip of the day: tomorrow.",
                "Thin coffee saves 40 per cent of the taste.",
                "Savings target reached. Which one will follow."
            ],
            [
                "Savings week II: now with less week.",
                "Please straighten used staples and hand them in.",
                "Dr Wichtig is saving himself a remark. It appears tomorrow as a circular.",
                "Ms Elster is smiling. Accounts asks for quiet.",
                "Final reckoning today. No sudden expenses, please."
            ]
        ]
    },
    /* end of the theme weeks */

    /* What a theme week does to the pages, in two tellings: a line over each of
       five of them (engine/intranet_pages.js). */
    themePages: {
        visit: [
            {
                canteen: "For the duration of the visit the canteen is called 'the restaurant'. To this end every plate stands on a second plate.",
                sales: "For the duration of the visit all deals count as successes. Those that fell through count as great successes.",
                people: "This week please answer the telephone with your full name and a smile. Random calls will be made to check the smile.",
                hr: "Headquarters may wish to look at personnel files. Please have been nice, with retrospective effect.",
                desk: "During the visit faults are not reported but mentioned in passing."
            },
            {
                canteen: "The visitors may be eating with us. Please praise the food within earshot, but in such a way that you are believed.",
                sales: "Markus is showing the visitors along this wall in person. Two square metres of it have already been sold.",
                people: "Please do not transfer calls from headquarters. The last one was put through to itself and is still going on.",
                hr: "Should you be asked whether you like working here: the answer is posted on every floor beside the fire extinguisher.",
                desk: "Rooms can still be booked. Please look busy in them. Folders for carrying are available at Reception."
            }
        ],
        audit: [
            {
                canteen: "The auditors have asked for the recipe of the sauce. The kitchen is refusing to give evidence.",
                sales: "Blacked out for the audit. Please do not select the bars with the mouse, that would constitute access to the files.",
                people: "Questions from the auditors are answered by Ms Elster only. If you are not Ms Elster, you are in a meeting.",
                hr: "Mr Weich has counted more personnel files than we have staff. One of them belongs to a stone.",
                desk: "Receipts can no longer be handed in late. Please hand them in early."
            },
            {
                canteen: "Ms Nagel has recounted the fish fingers. There are four again.",
                sales: "After the last audit all that was left of this page was a comma. This time we have blacked it out ourselves. Do not select.",
                people: "Please do not ring the auditors and then hang up. They file it.",
                hr: "All files have been put in order for the follow-up audit, by colour. It looks very nice.",
                desk: "Applications in triplicate, please: one for us, one for the auditors, one to mislay."
            }
        ],
        move: [
            {
                canteen: "The canteen is not moving. The queue is, it now starts in the stairwell.",
                sales: "The wall of deals has been packed. You are looking at a photograph of the wall.",
                people: "Room details are corrected every night and are then right until morning.",
                hr: "Your personnel file has moved. Where to is stated in your personnel file.",
                desk: "Booked rooms will take place. You will find out where when you get there."
            },
            {
                canteen: "The cutlery is in box 8. That one is in box 9.",
                sales: "Sales is back on its old floor. It had let it out in the meantime.",
                people: "After the move back all room details are as wrong as before, only for different colleagues.",
                hr: "Human Capital is temporarily based in the lift. Office hours are whenever it stops.",
                desk: "Anyone working in a box is asked to book it in advance. Yesterday two colleagues were sitting in the same one."
            }
        ],
        cuts: [
            {
                canteen: "In the week of savings the menu gets a little lighter every day. The price remains stable.",
                sales: "With immediate effect contracts are printed on one side only. Nobody had ever read the back anyway.",
                people: "Telephone calls are limited to ninety seconds. Please combine hello and goodbye: 'Hellbye'.",
                hr: "This week praise is being collected and will be given once on Friday, for everybody.",
                desk: "This form saves paper by being deleted in the evening."
            },
            {
                canteen: "Dessert has been cut. There wasn't any, but it was in the budget.",
                sales: "This week Markus is taking the bus to the client. The bus driver has already signed.",
                people: "Every other extension has been switched off. Please always dial both.",
                hr: "This week posts are not being advertised, only mentioned, and quietly.",
                desk: "Rooms are no longer heated but filled."
            }
        ]
    },

    /* What the week of savings takes off the plan, day by day, in two tellings. */
    themeMenu: {
        cuts: [
            ["Without parmesan. It will be shown round, though.", "The chips are handed out one at a time.", "Instead of pineapple there is pineapple juice today, sliced.", "The schnitzel can now be used on both sides.", "Two fish fingers each. The other two are reserves."],
            ["Spaghetti is charged by length.", "Curry or wurst.", "One chicken for everybody. Please think of those behind you.", "We provide the breadcrumbs, you bring the schnitzel.", "The spinach is decoration and stays on the plate."]
        ]
    },

    /* While headquarters is in the house, the systems are all well. */
    friendly: [
        { label: "Coffee machine (IT)", value: "Looks forward to you", tone: "good" },
        { label: "Main Server", value: "Faintly fragrant", tone: "good" },
        { label: "Printer (3rd floor)", value: "At peace with itself", tone: "good" },
        { label: "Backup", value: "But of course", tone: "good" },
        { label: "Phone system", value: "Audibly smiling", tone: "good" },
        { label: "Air con (server room)", value: "Like family", tone: "good" },
        { label: "Emergency power", value: "Raring to go", tone: "good" },
        { label: "Door (server room)", value: "Very attached", tone: "good" }
    ],
    friendlyKpi: { value: "0", text: "For the duration of the visit open tickets are listed as 'guests'." },

    /* ================================================================
       BREAKING NEWS
       One line over the page, three of them a day. No times of day and
       no weekdays in them: nobody knows when they are read.
       ================================================================ */
    breaking: [
        "The copier on the third floor is printing again. What, is not yet clear.",
        "Canteen reports dessert. Details to follow.",
        "The last breaking news was not.",
        "Room 1.14 is occupied. By whom is being looked into.",
        "Parking space 7 is free. Not any more.",
        "The next fire alarm is a drill. The one after that is not.",
        "The Wi-Fi password has been changed. You will find the new one on the Wi-Fi.",
        "Management denies what is about to appear on the intranet.",
        "Found: one left shoe. First floor, Sales.",
        "Heating on the second floor warmer by request, colder by complaint.",
        "The escalator has been repaired. Please come forward if you have seen one.",
        "New ballpoint pens have arrived. Please fill in the requisition slip, in ballpoint pen.",
        "The lift is stopping by request today. Whose request is not known.",
        "Works Council available. False alarm, it was the answering machine.",
        "The manual for the new telephone has arrived. The telephone will follow.",
        "Visitors' parking closed. Reason: visitors.",
        "The light is on in Conference Room B. Whoever it was may keep it.",
        "The shredder on the first floor is empty again. Please do not all come at once.",
        "Missing: one meeting. When last seen it had been going on for two hours.",
        "No incidents today. A list is on display.",
        "The water cooler is gurgling again. Experts speak of a relapse.",
        "New record in the stairwell. In which direction is under investigation.",
        "The printer on the ground floor reports a paper jam. The paper reports a printer jam.",
        "All waste bins now have names. Please remain polite.",
        "Invitations to last year's summer party have gone out. It is said to have been lovely.",
        "As of today two colleagues are called Thomas. One of them already was.",
        "Smoke alarm on the second floor tested. It passed, the birthday cake did not.",
        "The parking ticket machine is giving change again. Whose, is not clear.",
        "The emergency exits have been counted. Please return the missing one.",
        "The staff outing is back. Two are missing, three are new.",
        "For the avoidance of doubt: the fire extinguisher is not a doorstop. The door is fond of it all the same.",
        "The new telephone list is here. It is sorted by volume.",
        "The stores report: found. Nobody had been looking.",
        "The office grapevine is temporarily out of order. Please use the intranet in the meantime.",
        "There is a boat in the bicycle cellar. Would the owner please repark it.",
        "Management is in the building. Please behave as usual, only differently.",
        "Weather for the fourth floor: stuffy, door opening later.",
        "Headache tablets available at Reception again. The meeting from earlier will be continued.",
        "The ballpoint pen from room 1.14 is back. It had been to Frankfurt.",
        "Please stop replying to breaking news.",
        "The napkin dispensers have been refilled. With minutes.",
        "The company logo has moved by two millimetres. A search is under way.",
        "Lift B has got faster. Lift A would rather not talk about it.",
        "An echo has been noticed in the open-plan office. It disagreed.",
        "New rule for the stairwell: walk on the right. Stand there too.",
        "The defibrillator is charged. The atmosphere will follow.",
        "There is a screw lying outside the lift. There is presumably no connection.",
        "The canteen has been given a star. It was left over from Christmas.",
        "The intern from the other day is now head of department. It all went very quickly.",
        "Closed due to overcrowding: the Room of Silence.",
        "All lost property has been collected. Lost Property would like to know by whom.",
        "The fax machine has been in touch. It is doing well.",
        "The dishwasher is finished. The Works Council is looking into who drove it that far.",
        "Visitors in the foyer: please look busy. Thank you, that will do.",
        "The bin lorry has been. If you are looking for something: no.",
        "The windows have been cleaned. There is a tree outside.",
        "A customer has lost his way and has been working in Accounts since today.",
        "Mr Petzold has found nothing to object to. A doctor is on the way.",
        "The stapler on the third floor is empty. The next of kin have been informed.",
        "The light is on in the basement. The caretaker says it isn't one of his."
    ],

    /* ================================================================
       SIX STORIES IN FIVE PARTS
       Five parts, told one a day: the six take turns, three at a time in a
       week, and whoever plays single days gets the next part with the next
       day. So each part has to stand on its own, and none names a weekday or
       a week. The keys mon to fri are the order, not the day.
       ================================================================ */
    saga: {
        umbrella: {
            mon: { who: "gabi", text: "The umbrella with the frogs on it is still here with me. It is dripping. It has not rained for a fortnight.",
                   say: [["egon", "That's not water."], ["kevin", "what do you mean not water"]] },
            tue: { who: "elster", text: "The frog umbrella from reception has been entered in the inventory: FU-01, nine frogs. Until it is collected it counts as company property and will be depreciated over five years.",
                   say: [["gabi", "It's ten frogs. One is on the inside."]] },
            wed: { who: "chantal", text: "My lovelies, the frog umbrella at reception needs a NAME! Suggestions by this afternoon please 🐸☂️",
                   say: [["kevin", "umbrella corp"], ["wichtig", "We already have a corporation."]] },
            thu: { who: "gabi", text: "A gentleman came to collect the frog umbrella today. He did not know how many frogs are on it. I sent him away.",
                   say: [["elster", "Correct."], ["markus", "That was a CLIENT."]] },
            fri: { who: "gabi", text: "The frog umbrella is gone! All that was left in the stand was a thank-you card. It is damp.",
                   say: [["egon", "Put it by the pond."], ["kevin", "WE HAVE A POND?"]] }
        },
        kitchen: {
            mon: { who: "chantal", text: "As of today the kitchenette is called NOURISH HUB ✨ The sign is on order!",
                   say: [["egon", "Door says kitchenette. That's glued."]] },
            tue: { who: "egon", text: "Sign for the kitchenette is here. What they delivered is NOURISH HUP. It's up.",
                   say: [["markus", "Hup."], ["kevin", "hup"], ["chantal", "It's HUB 😭"]] },
            wed: { who: "wichtig", text: "I visited the Nourish Hup today. A strong room. What is it for?",
                   say: [["gabi", "Tea."]] },
            thu: { who: "elster", text: "For the cost centre 'Kitchenette' there is no longer a room, and for the room 'Nourish Hup' there is no cost centre. Milk cannot be booked today.",
                   say: [["markus", "What if somebody just buys some?"], ["elster", "I have not read that."]] },
            fri: { who: "egon", text: "The sign with the hup has fallen down. Underneath it says kitchenette. Leaving it like that.",
                   say: [["chantal", "Back to our ROOTS!! That was the idea all along 🌱"]] }
        },
        smiles: {
            mon: { who: "wichtig", text: "I am counting the smiles in the lift. As of this morning: none. I rode alone.",
                   say: [["chantal", "The mirror counts too!! 🪞"]] },
            tue: { who: "wichtig", text: "My count in the lift: three smiles so far. Two of them were for a phone.",
                   say: [["kevin", "one was mine. it was a video with a goat"]] },
            wed: { who: "wichtig", text: "In the lift today a member of staff smiled, got out and then stopped. I saw it through the gap in the door.",
                   say: [["gabi", "That was me. And that's how it stays."]] },
            thu: { who: "sabine", text: "Smiling in the lift is voluntary and will be recorded with immediate effect. Please state your staff number on entering.",
                   say: [["markus", "Does laughing count double?"], ["elster", "No."]] },
            fri: { who: "wichtig", text: "The final count from the lift: seventeen smiles, sixteen of them today and all on the way down.",
                   say: [["egon", "There's stairs as well."]] }
        },
        parcel: {
            mon: { who: "gabi", text: "I've got a parcel here for a Mr Pemberton. Do we have a Mr Pemberton?",
                   say: [["sabine", "Not in the files."], ["egon", "Not in the basement."]] },
            tue: { who: "sabine", text: "To clear up the Pemberton matter, a personnel file has been opened as a precaution. He has thirty days of leave remaining.",
                   say: [["markus", "Congratulations, Pemberton."]] },
            wed: { who: "markus", text: "Pemberton is a good man. Sent him three emails, got an answer to each within a second. Some people here could learn from that.",
                   say: [["halgerd", "It is an out-of-office reply."], ["markus", "A friendly one, though."]] },
            thu: { who: "wichtig", text: "Mr Pemberton is my employee of the week. I have been watching him for a long time. He does not push himself forward.",
                   say: [["sabine", "We still need a photograph for the notice."], ["egon", "Use the parcel."]] },
            fri: { who: "gabi", text: "The courier came back. Mr Pemberton works next door, and the parcel is over there now. It was a hole punch.",
                   say: [["chantal", "He was always such a quiet person 😢"], ["sabine", "His remaining leave is forfeited."]] }
        },
        beep: {
            mon: { who: "petzold", text: "Something is beeping on the second floor. Every eleven minutes, once.",
                   say: [["kevin", "not where i am"], ["kevin", "now it is"]] },
            tue: { who: "facility", text: "The beeping has been located. It is coming from the room next door.",
                   say: [["gabi", "Which one?"], ["facility", "That depends on where you are standing."]] },
            wed: { who: "chantal", text: "The beeping is a GIFT! At every beep we all breathe in together 🧘‍♀️",
                   say: [["elster", "And when do we breathe out?"]] },
            thu: { who: "egon", text: "Swapped the smoke alarm, the clock and a colleague. Still beeping.",
                   say: [["oezdemir", "I am the colleague. It is beeping down here as well."]] },
            fri: { who: "egon", text: "It was Facility Management's detector. It beeps for as long as it hasn't found anything.",
                   say: [["petzold", "What was it looking for?"], ["facility", "The beeping."]] }
        },
        clock: {
            mon: { who: "gabi", text: "The clock at reception is four minutes fast. Since this morning everybody has been late.",
                   say: [["markus", "I was on time. On my phone."]] },
            tue: { who: "elster", text: "Four minutes times 140 employees makes nine hours and twenty minutes a day. I would like to know where they are.",
                   say: [["egon", "In the clock."]] },
            wed: { who: "wichtig", text: "We are not putting the clock back. We are ahead of our time. Please bring all the other clocks into line.",
                   say: [["kevin", "how many others"], ["egon", "31."]] },
            thu: { who: "egon", text: "Put all 31 clocks forward. The one at reception as well.",
                   say: [["gabi", "That one was already fast."], ["egon", "All of them, I was told."]] },
            fri: { who: "gabi", text: "The clock at reception is away being repaired. There's a pale circle on the wall now. People look at it, nod and walk on.",
                   say: [["markus", "Does it say three yet?"], ["gabi", "Nearly."]] }
        },
        goose: {
            mon: { who: "egon", text: "There's a goose sitting in the car park. Space 9. It's got no pass on it.",
                   say: [["gabi", "Shall I make it one?"]] },
            tue: { who: "facility", text: "On the goose in space 9: parking spaces are allocated by waiting time. The goose has been entered on the list.",
                   say: [["juergen", "Where on the list?"], ["facility", "Above you."]] },
            wed: { who: "markus", text: "The goose from the car park walked a customer all the way to the entrance today. He signed at once. He didn't want to go back out.",
                   say: [["wichtig", "Hire it."]] },
            thu: { who: "sabine", text: "The goose from the car park was presented with an employment contract. It ate it. We have been advised that this counts as acceptance.",
                   say: [["council", "We are happy to represent it."]] },
            fri: { who: "egon", text: "The goose from the car park has flown on. Heading south. There's an egg in space 9.",
                   say: [["leuchter", "We have a goose at Reception down here. It says it has been transferred."]] }
        },
        bust: {
            mon: { who: "purchasing", text: "The bust of the management has arrived. It weighs 90 kilos and looks to the left.",
                   say: [["wichtig", "To the right would be more dynamic."]] },
            tue: { who: "egon", text: "The boss's bust is in the foyer now. It's looking straight at the gents.",
                   say: [["juergen", "I go up to the third these days."]] },
            wed: { who: "gabi", text: "Four visitors had a chat with the bust in the foyer today. One of them said nobody here had ever listened to him that well.",
                   say: [["wichtig", "It was my pleasure."]] },
            thu: { who: "chantal", text: "I've knitted a hat for the bust in the foyer!! It's so much more approachable now 🧶",
                   say: [["wichtig", "Who is the gentleman in the hat?"]] },
            fri: { who: "wichtig", text: "Today I stood in the foyer before my bust for a long time. That bearing! That calm!",
                   say: [["egon", "That was the coat stand. The bust's away being polished."]] }
        },
        holdmusic: {
            mon: { who: "gabi", text: "The switchboard is getting new hold music. Suggestions to me, please. No recordings of your own.",
                   say: [["markus", "Too late. Already sung it."]] },
            tue: { who: "markus", text: "As of today the singing on hold is me! Two minutes forty, second verse with feeling.",
                   say: [["plomp", "People have stopped hanging up. They're asking if he's all right."]] },
            wed: { who: "plomp", text: "Because of the singing on hold, somebody rang today who isn't even a customer. He wanted to play it to his wife.",
                   say: [["markus", "Number??"]] },
            thu: { who: "elster", text: "I have received an invoice from the artist for the singing on hold. The artist is employed here and writes 'cash preferred'.",
                   say: [["markus", "That's how it's done in the business."]] },
            fri: { who: "gabi", text: "The old piano is back on hold. One gentleman wept with relief and then forgot why he was ringing.",
                   say: [["markus", "Philistines."]] }
        },
        hole: {
            mon: { who: "egon", text: "There's a hole in the wall between Accounts and Sales. Size of a fist. I'll fill it once somebody tells me which side it came from.",
                   say: [["elster", "The other one."], ["markus", "The other one!"]] },
            tue: { who: "markus", text: "You can push receipts through the hole in the wall to Accounts. Best idea this building has ever had!",
                   say: [["elster", "They are all coming back."]] },
            wed: { who: "elster", text: "The hole in the wall to Sales now has opening hours. They are posted next to it.",
                   say: [["juergen", "It says 'No'."]] },
            thu: { who: "sabine", text: "Because of the hole in the wall, building regulations regard Accounts and Sales as one room. Congratulations on the merger.",
                   say: [["elster", "I am lodging an objection."], ["markus", "So am I! That's the first time we've ever agreed."]] },
            fri: { who: "egon", text: "The hole between Accounts and Sales is filled. Then I thought I'd hang a picture over it. Now there's two.",
                   say: [["elster", "Two pictures?"], ["egon", "Holes."]] }
        },
        step: {
            mon: { who: "petzold", text: "The stairs from the second to the third floor have 21 steps. The stairs from the third to the second have 20. I am following this up.",
                   say: [["egon", "Up or down?"]] },
            tue: { who: "petzold", text: "Stairs between the second and third floors, recount with a witness: 21 steps up, 20 down.",
                   say: [["kirchner", "I made it 22. But I was on the phone for part of it."]] },
            wed: { who: "aluhut", text: "A stair that is only there on the way up. I have worked in Purchasing for years and I am telling you: you cannot order something like that.",
                   say: [["purchasing", "You can. Six weeks' delivery."]] },
            thu: { who: "elster", text: "Should the missing stair turn up: it was written off years ago and may be stepped on free of charge.",
                   say: [["wichtig", "Could it be moved to the fifth floor?"]] },
            fri: { who: "egon", text: "That business with the stair is settled. Walked down behind Mr Petzold. He jumps the last one.",
                   say: [["petzold", "That is correct."], ["gabi", "He lands very elegantly."]] }
        },
        pens: {
            mon: { who: "purchasing", text: "5,000 ballpoint pens with the company name have arrived. What was printed is 'GlobalCrop'. They cannot be exchanged.",
                   say: [["kunz", "They write, though."]] },
            tue: { who: "chantal", text: "'GlobalCrop' on the ballpoint pens is an OPPORTUNITY! Crop, as in harvest! We're something to do with nature now 🌾",
                   say: [["wichtig", "I am looking into it as a line of business."]] },
            wed: { who: "markus", text: "A farmer rang today because of the GlobalCrop pens. He'll take twelve tonnes!",
                   say: [["elster", "Twelve tonnes of what?"], ["markus", "He didn't ask."]] },
            thu: { who: "kunz", text: "There's a tractor at the loading ramp. The driver's got one of our pens and wants to know what we grow.",
                   say: [["canteen", "We could do cucumbers."]] },
            fri: { who: "sabine", text: "The replacements for the GlobalCrop pens are here. This time they say 'GobalCorp'. Please treat this as confidential.",
                   say: [["egon", "I'll fetch the old ones back up."]] }
        }
    },

    /* ================================================================
       QUESTION OF THE DAY
       Three answers in the same order every time: the honest one, the one
       they want, the odd one. The rules know them by that place.
       ================================================================ */
    surveys: [
        { id: "mood", q: "How do you feel at your workplace today?", opts: [
            ["Tired.", "Your tiredness has been counted as 'deep attachment'."],
            ["Seen.", "We are glad. We see you too. Camera 4."],
            ["Like carpet.", "The carpet on the second floor gave the same answer."] ] },
        { id: "coffee", q: "How satisfied are you with the coffee?", opts: [
            ["Not at all.", "Your criticism now hangs next to the machine. The machine has read it."],
            ["It brings us together.", "Beautifully put! May we print that on a mug? It has already been printed."],
            ["What coffee?", "A fair question. It has been passed on to the laboratory."] ] },
        { id: "meetings", q: "How many meetings would you like per day?", opts: [
            ["None.", "We invite you to a talk about your answer. It takes ninety minutes."],
            ["One more.", "Thank you! It is already in your calendar."],
            ["One, but endless.", "That meeting has been running in room 1.14 since March."] ] },
        { id: "leader", q: "How would you describe the leadership style of management?", opts: [
            ["Absent.", "Unfortunately management was not available to receive your answer."],
            ["Inspiring.", "Your answer has been framed."],
            ["Back to the door.", "The door has been asked. It does not wish to comment."] ] },
        { id: "break", q: "What do you do in your break?", opts: [
            ["Have a break.", "Thank you for your openness. The length has been noted."],
            ["I look forward to work.", "In that case we could shorten the break."],
            ["I listen to the fans.", "The fans have missed you."] ] },
        { id: "warmth", q: "How do you find the room temperature?", opts: [
            ["Too cold.", "Please move closer together. That strengthens the team as well."],
            ["Communal.", "That is exactly how it was meant."],
            ["I am the room temperature.", "Facilities Management will be in touch to adjust you."] ] },
        { id: "slogan", q: "Which slogan suits us?", opts: [
            ["'It works. Mostly.'", "The suggestion is with the legal team, because of 'works'."],
            ["'Tomorrow begins yesterday.'", "The slogan is management's own. You have taste."],
            ["'Please turn over.'", "The suggestion is now on the back of the brochure."] ] },
        { id: "trust", q: "Do you trust this survey to be anonymous?", opts: [
            ["No.", "A pity, Mr Miller."],
            ["Yes. Signed: Miller, IT", "Many thanks. Your signature has been anonymised."],
            ["Who is asking?", "For data protection reasons we cannot tell you that."] ] },
        { id: "future", q: "Where do you see yourself in five years?", opts: [
            ["At home.", "Working from home is not envisaged at present."],
            ["Right here.", "So do we. Your chair has been extended until then."],
            ["Under the desk.", "Please clear that with fire safety."] ] },
        { id: "lift", q: "Do you take the lift or the stairs?", opts: [
            ["The lift.", "Your legs have been informed."],
            ["The stairs, twice a day.", "Splendid! Then we can let your place in the lift to somebody else."],
            ["I am still in it.", "Help is on its way. It is taking the stairs."]
        ] },
        { id: "desk", q: "How often do you tidy your desk?", opts: [
            ["Never.", "Thank you. Your desk is now listed as an archive."],
            ["Daily, gladly before an audience.", "Exemplary! The audience has been invited."],
            ["It tidies me.", "We have looked into it. You were in the second drawer."] ] },
        { id: "values", q: "Which of our company values means the most to you?", opts: [
            ["Which ones are there?", "Four. They hang in the corridor you walk through every morning. In gold."],
            ["All of them equally.", "Correct. The other answers were only there to test you."],
            ["The residual value.", "Accounts would like to get to know you."] ] },
        { id: "feedback", q: "How do you most like to give feedback?", opts: [
            ["I don't. Nothing changes anyway.", "Thank you for this feedback."],
            ["Appreciatively, and on slides.", "Wonderful. Forty at most, please. The hall is booked."],
            ["Through the wall.", "The room next door confirms this. It asks for shorter sentences."] ] },
        { id: "unread", q: "How many unread emails do you have at the moment?", opts: [
            ["Too many.", "This answer has just been confirmed to you by email."],
            ["None. I read everything.", "Then you will know the attachment from the other day. How did you like page 90?"],
            ["The emails read me.", "True. In your case they fell asleep on page 4."] ] },
        { id: "homeoffice", q: "How do you feel about working from home?", opts: [
            ["As of now, please.", "Your application has been turned down. You may collect the letter in person at the office."],
            ["I like it here best.", "We were moved. Your chair is being bolted down."],
            ["I already live here.", "We know. The toothbrush in the archive was noticed."] ] },
        { id: "event", q: "What would you like from the next team event?", opts: [
            ["For it to be cancelled.", "This wish received the most votes. We are going to talk about it. On the high ropes course."],
            ["Even more team.", "Great! You will be tied to eleven colleagues. The rope is at Reception."],
            ["An event without a team.", "We offer that too. Please bring yourself and a sandwich."] ] },
        { id: "health", q: "What do you do for your health at work?", opts: [
            ["I leave on time.", "We have noticed."],
            ["I breathe mindfully.", "Very good. Please go on breathing in meetings as well."],
            ["I avoid the canteen.", "The canteen has read that. Today it is cooking just for you."] ] },
        { id: "idea", q: "Where did you have your last good idea?", opts: [
            ["In the shower.", "We are looking into whether this makes the shower part of the workplace."],
            ["In a meeting.", "Do you remember which one? We are looking for it."],
            ["Tomorrow.", "Noted. We will remind you in good time."] ] },
        { id: "commute", q: "How do you get to work?", opts: [
            ["Reluctantly.", "You are not alone in this. There is a car pool."],
            ["With joy.", "Please report to Reception. We should like to see you for ourselves."],
            ["Backwards.", "That explains the camera footage. It always looked like closing time."] ] },
        { id: "esteem", q: "Do you feel sufficiently appreciated?", opts: [
            ["No.", "Thank you for telling us. This was the appreciation."],
            ["Yes, every day.", "How lovely. Then the programme for it can come to an end."],
            ["By the coffee machine.", "It has been asking after you too."] ] }
    ],

    /* ================================================================
       THE DIRECTORY
       `call` is what one hears on ringing up, two of them in turn. Nothing
       comes of a call. `face` is a colleague's id, or a drawing's name.
       ================================================================ */
    people: [
        { id: "wichtig", face: "wichtig", name: "Dr Wichtig", role: "Management", ext: "501", where: "Fifth floor, at the back, behind everything", note: "Please only call if you are already connected.",
          call: ["'You have reached the mailbox of Dr Wichtig. Do not leave a message.'", "'Wichtig.' A pause. 'That was my name, not your matter.' Click."] },
        { id: "sabine", face: "form", name: "Sabine", role: "HR", ext: "402", where: "Fourth floor", note: "Office hours by appointment. Appointments in office hours only.",
          call: ["'Lovely that you're ringing. I'll just take notes.'", "Relaxation music plays. Then it plays backwards."] },
        { id: "council", face: "folder", name: "Works Council", role: "Meets monthly", ext: "414", where: "Fourth floor, the door with the poster", note: "Every matter is taken very seriously and then filed.",
          call: ["'We take this very seriously. Item nineteen on the agenda.'", "Somebody picks up, says 'meeting' and hangs up."] },
        { id: "kirchner", face: "sheet", name: "Ms Kirchner", role: "Order Processing", ext: "307", where: "Third floor, open-plan office", note: "Status: away. Sitting at her desk.",
          call: ["'I didn't do anything.' Four minutes later: 'I did.'", "'One moment, I'm just reading.' You can hear paper."] },
        { id: "petzold", face: "folder", name: "Mr Petzold", role: "Quality Assurance", ext: "311", where: "Third floor, behind the folders", note: "Picks up after the fourth ring. This is documented.",
          call: ["'Petzold. Before we begin: with what intention are you calling? I have a box for that here.'", "He lets it ring four times, as documented. Then it is lunchtime."] },
        { id: "oezdemir", face: "chart", name: "Ms Özdemir", role: "Project Office", ext: "318", where: "Third floor", note: "Password: see monitor.",
          call: ["'I've already solved it. Don't ask how.'", "'In short: yes. I haven't got time for long.'"] },
        { id: "plomp", face: "headset", name: "Ms Plomp", role: "Customer Care", ext: "322", where: "Third floor, window side", note: "Knows every customer by first name. The customers do not know that.",
          call: ["'The cup holder won't come out again. But that's why YOU'RE ringing, isn't it.'", "'Customer Care, Plomp, how may I help y… oh, it's you.'"] },
        { id: "mueller", face: "badge", name: "Miller", role: "IT", ext: "200", where: "Second floor, next to the server room", note: "Responsible.",
          call: ["Engaged.", "A phone rings on your own desk. You do not pick up."] },
        { id: "kevin", face: "kevin", name: "Kevin", role: "IT, trainee", ext: "201", where: "Second floor, under desk 2", note: "Please speak slowly. He takes notes.",
          call: ["'IT, Kevin, have you tried … oh, it's you. I'm sitting opposite.'", "It rings at the desk opposite. Kevin looks at the receiver, then at you, then at the receiver again."] },
        { id: "halgerd", face: "halgerd", name: "H.A.L.G.E.R.D.", role: "System Monitoring", ext: "299", where: "everywhere", note: "Will call you.",
          call: ["'I know why you are calling. I have known since Tuesday.'", "It does not ring. She is already on the line."] },
        { id: "accounts", face: "elster", name: "Ms Elster", role: "Accounts", ext: "101", where: "First floor, first desk, with a view of all the others", note: "Calls are recorded with date and duration.",
          call: ["'Elster. You have been speaking for four seconds.'", "'Do you have a receipt for that?' You had not said anything yet."] },
        { id: "sonntag", face: "calendar", name: "Ms Sonntag", role: "Accounts", ext: "102", where: "First floor", note: "Her name means Sunday. Available on Mondays too.",
          call: ["'One moment, I'll give this call a number.'", "'Have you tried switching it off and on again twice?'"] },
        { id: "meyer", face: "clock", name: "Ms Meyer", role: "Accounts", ext: "104", where: "First floor", note: "Has an appointment in ten minutes.",
          call: ["'I've got an appointment in ten minutes! Ring back in eleven!'", "'It's black again. No, not the screen. The coffee. Yes, on top of it.'"] },
        { id: "wuttke", face: "mail", name: "H. Wuttke", role: "Accounts", ext: "105", where: "First floor", note: "Please do not answer emails with the subject HELP. They are shopping lists.",
          call: ["'Wuttke. Who's got column G?'", "'Butter, eggs, ring Miller back. Oh, that's you already.'"] },
        { id: "markus", face: "markus", name: "Markus", role: "Head of Sales", ext: "120", where: "First floor, mostly in the car", note: "Will call back. Always just then.",
          call: ["'Bad line, I'm just driving into a tunnel.' You can hear the coffee machine.", "'Miller! Listen, I've just promised you to somebody.'"] },
        { id: "juergen", face: "play", name: "Jürgen", role: "Sales", ext: "124", where: "First floor", note: "Please bring time.",
          call: ["'Miller! Good that you're ringing. Sit down. It's about the robot mower.'", "'I hadn't told you nearly everything about the flow temperature.'"] },
        { id: "chantal", face: "chantal", name: "Chantal", role: "Marketing & Feel-Good", ext: "140", where: "First floor, the desk with the lights", note: "Answers with an affirmation.",
          call: ["'You are enough! Who is this?'", "'I'm live right now, say something positive!' Two thousand people hear you breathe."] },
        { id: "lena", face: "bulb", name: "Lena", role: "Marketing, intern", ext: "143", where: "First floor, the folding chair", note: "Asks first.",
          call: ["'Am I allowed to answer this? I've already answered it. Was that wrong?'", "'Marketing, Lena, I haven't deleted anything!' A pause. 'This time.'"] },
        { id: "aluhut", face: "wifi", name: "Mr Tinfoil", role: "Purchasing", ext: "–", where: "not disclosed", note: "Is called something else. Does not wish to be listed.",
          call: ["Foil rustles. Somebody whispers: 'Not on this line.'", "'There is nobody here.' He speaks considerably more quietly than nobody."] },
        { id: "gabi", face: "gabi", name: "Gabi", role: "Reception & Switchboard", ext: "0", where: "Ground floor, at the front", note: "Puts you through. Listens in briefly to see whether it worked.",
          call: ["'Switchboard, putting you … oh, Miller. Have you heard?'", "'Hold on a tick, I've got something MUCH better on the other line.'"] },
        { id: "canteen", face: "tray", name: "Canteen", role: "Senior Nutrition Artist", ext: "030", where: "just follow the smell", note: "Complaints before the meal, please.",
          call: ["'Senior Nutrition Artist Löffel. There is no cook here.'", "'There's some left.' He does not say of what."] },
        { id: "egon", face: "egon", name: "Egon", role: "Caretaker", ext: "001", where: "Basement, workshop", note: "Let it ring for a long time. Then he comes up.",
          call: ["'Yes.' Silence. 'What.'", "It rings eleven times. After that you hear him on the stairs."] },
        { id: "kunz", face: "trolley", name: "Mr Kunz", role: "Stores", ext: "010", where: "Basement, ramp", note: "When he calls, somebody is already standing in the yard.",
          call: ["'Kunz. Quick, I've got a lorry.'", "Something is beeping backwards in the background. 'Later!'"] },
        { id: "blaschke", face: "paw", name: "Mr Blaschke", role: "Building Management", ext: "external", where: "on the roof or underneath it", note: "Can tell animals by their scratching, even over the phone.",
          call: ["'Hold the receiver up to the ceiling for me.' You hold it. 'Pigeon.'", "'Blaschke. I'm in a shaft at the moment, the signal is surprisingly good.'"] },
        { id: "leuchter", face: "question", name: "Mr Leuchter", role: "Southern Branch", ext: "engaged", where: "the south", note: "Is on a call.",
          call: ["Engaged.", "Still engaged. He is on the phone, they say, with you."] },
        { id: "schmidt", face: "parcel", name: "R. Schmidt", role: "has left", ext: "217", where: "a box in the corridor", note: "The entry will be deleted as soon as somebody knows how.",
          call: ["'The number you have dialled is not in use.' From the corridor comes a muffled ringing.", "Somebody picks up. You can hear cardboard."] }
    ],

    /* ================================================================
       SELF-SERVICE
       The rooms and the ticket to himself. Which room one takes makes no
       difference; two of them are never free.
       ================================================================ */
    rooms: [
        { id: "arche", name: "Ark", note: "Two seats from every department.", done: "You sit in the Ark for half an hour. Nobody comes, not even two by two." },
        { id: "fokus", name: "Focus", note: "Between the copier and the table football.", done: "You sit in 'Focus' and listen to the table football. It is four all." },
        { id: "aquarium", name: "Aquarium", note: "Glass on all sides. Please do not tap.", done: "You sit in the Aquarium looking focused. Two people tap." },
        { id: "stille", name: "Room of Silence", note: "Please take off your shoes. Projector available.", done: "In the Room of Silence the projector is running. You watch it ventilate." },
        { id: "k1", name: "Meetingpoint K1", note: "Room for three, standing. No socket.", done: "You stand at Meetingpoint K1. After ten minutes you nod to the box." },
        { id: "kreativ2", name: "Creative 2", taken: true, note: "Project Phoenix, all day, recurring." },
        { id: "r114", name: "Room 1.14", taken: true, note: "Free according to the schedule. There is somebody in it." }
    ],
    ticket: [
        { id: "slow", t: "My computer is slow", r: "Query from the person handling it: 'Slow compared to whom?' You wonder who wrote that, and recognise your style." },
        { id: "gone", t: "Something is gone", r: "The ticket has been raised. After that it is gone. You raise a second one to look for the first, and withdraw it again." },
        { id: "other", t: "Other", r: "You write 'Other' in the box and send it to yourself. A minute later you are honestly annoyed with the man." }
    ],

    /* ================================================================
       THE SEARCH
       `words` are compared with what somebody types, so they belong to the
       language, like the account names of the personnel files. The first of
       them is what the personnel file shows afterwards.
       ================================================================ */
    search: [
        { id: "holiday", words: ["Holiday", "leave", "vacation"], title: "Holiday request (Form U-17)", text: "The request is to be made three months before the wish. Reasons must be given for the wish. Days off: see 'Days off'." },
        { id: "daysoff", words: ["Days off"], title: "Days off", text: "See 'Holiday'." },
        { id: "salary", words: ["Salary", "pay rise", "money", "wages"], title: "Pay rise", text: "Did you mean: appreciation? There are 214 results for 'appreciation'." },
        { id: "praise", words: ["Appreciation", "praise", "thanks"], title: "Appreciation", text: "214 documents. All of them are drafts." },
        { id: "sense", words: ["Meaning", "meaning of life", "why"], title: "Meaning", text: "The folder 'Meaning' was not taken along when the drive was moved. Related topics: earmarking, leasing." },
        { id: "synergy", words: ["Synergy", "synergies"], title: "Synergy", text: "1,204 results in 1,190 documents. A definition is not among them." },
        { id: "blame", words: ["Blame", "guilt", "culprit", "culprits", "who did it"], title: "Culprits", text: "One result: Miller, IT. The list of results is generated automatically." },
        { id: "quit", words: ["Resignation", "resign"], title: "Resignation", text: "The form is out of stock. Rüdiger Schmidt took the last one in 2019." },
        { id: "gala", words: ["Gala", "Synergy Gala", "party", "celebration"], title: "Synergy Gala", text: "Access to this result is restricted to those invited. Those invited already know." },
        { id: "password", words: ["Password", "passcode", "passwords"], title: "Password", text: "For security reasons passwords are not displayed here. You will find them under the keyboards." },
        { id: "coffee", words: ["Coffee", "coffee machine"], title: "Coffee", text: "In our experience the search for coffee takes eleven minutes and ends on the second floor." },
        { id: "wifi", words: ["Wi-Fi", "wifi", "internet"], title: "Internet", text: "You are on the intranet. The internet begins behind the revolving door." },
        { id: "printer", words: ["Printer", "print"], title: "Printer", text: "Found: 3 printers. Of these online: one. Of these approachable: see 'Culprits'." },
        { id: "rack5", words: ["Rack 5"], title: "Rack 5", text: "There is a document on Rack 5. It is lying in Rack 5." },
        { id: "phoenix", words: ["Phoenix", "Project Phoenix"], title: "Project Phoenix", text: "Your search for 'Project Phoenix' has been set up as a recurring meeting." },
        { id: "founder", words: ["Baron", "von Gier", "founder"], title: "Baron von Gier", text: "The founder of the house. His portrait hangs wherever money is being saved." },
        { id: "help", words: ["Help", "sos"], title: "Help", text: "Help is available on extension 200. That is yours." },
        { id: "home", words: ["Working from home", "home time", "go home"], title: "Home time", text: "Did you mean: working from home? There are no results for 'working from home'. Did you mean: home time?" },
        { id: "cat", words: ["Cat", "cats", "Rüdiger"], title: "Cat", text: "One photo, 14 MB, is on the Accounts drive under 'annual_accounts_final_2'." },
        { id: "mueller", words: ["Miller"], title: "Miller", text: "Responsible." },
        { id: "bug", words: ["Error", "bug", "404"], title: "Error", text: "This page was found." },
        { id: "search", words: ["Search", "find", "Google"], title: "Search", text: "You are searching at the moment. Please wait until you have finished." },
        { id: "nothing", words: ["Nothing", "none", "nobody"], title: "Nothing", text: "One result. More on this in the annual report." },
        { id: "help2", words: ["Works outing", "outing"], title: "Works outing", text: "The last outing went to the third floor. Everybody is back, except the fruit basket." }
    ],
    searchNone: [
        "Your department has been informed of your search. It asked what you need that for.",
        "Perhaps ask Gabi.",
        "The search was thorough. Behind Rack 4 as well.",
        "The term is new. It has been earmarked for abolition."
    ],

    /** What the canteen makes of one to five stars. */
    rating: [
        "One star. The head of the kitchen has cut it out and hung it on the extractor hood.",
        "Two stars. The canteen asks whether that makes four altogether.",
        "Three stars. Somebody in the kitchen shouted 'Three!' out loud and was pleased.",
        "Four stars. Your verdict is being checked.",
        "Five stars. The head of the kitchen would like to know whether you are all right."
    ],

    /* ================================================================
       THE ARTICLES
       ================================================================ */
    news: {
        // ---------- The emergencies ----------
        ransom: {
            from: "Corporate Communications", head: "Brief Change of Wallpaper",
            text: "For a time today the main server displayed the design of an external provider. There is no business relationship with the provider. He had proposed ten Bitcoin.",
            say: [["markus", "Ten? I'd have got him down to four."]],
            told: {
                "boss_ransomware/0": ["halgerd", "There was no incident. An administrator sat still for two minutes afterwards. This was booked as a break."],
                "boss_ransomware/1": ["egon", "Plug was out. I didn't touch it."]
            }
        },
        ransomAll: {
            from: "Corporate Communications", head: "Uniform Screen Design Introduced",
            text: "In the course of standardisation, four hundred workstations temporarily wore the same design today. The feedback was uniform as well. The original wallpapers will be restored step by step, provided they still exist.",
            say: [["chantal", "That was NOT our red, by the way. Our red has more warmth. 🙏"]],
            told: {
                "boss_ransomware_2/0": ["markus", "A 24-hour extension for nothing in return. Who negotiated that? I want them in Sales."],
                "boss_ransomware_2/1": ["kevin", "we have 3 networks fewer now. was too much choice anyway"],
                "boss_ransomware_2/2": ["elster", "My computer is asking whether I would like to repair the file system. I ticked Yes. It goes on asking."]
            }
        },
        fire: {
            from: "Facilities Management", head: "Operating Temperature Exceeded for a Time",
            text: "Heat developed in the server room today, some of it visible. The smoke detectors remained calm and did not alarm anybody unnecessarily. A check of their batteries has been requested.",
            say: [["gabi", "Some of it visible. It was ON FIRE, people."]],
            told: {
                "boss_fire/0": ["elster", "For the record: I stood in the car park in slippers. They are private slippers."],
                "boss_fire/1": ["egon", "Two bursts with the extinguisher. Clean job."]
            }
        },
        stream: {
            from: "Office of the Chief Executive", head: "Still Image Convinces Five Thousand Investors",
            text: "During today's broadcast Dr Wichtig deliberately relied on the power of the pause for four seconds. Five thousand viewers paused with him. A repeat is not planned, but possible.",
            say: [["wichtig", "It was a stylistic device. It was mine."]],
            told: {
                "boss_stream/0": ["chantal", "Afterwards everything was in 4K and you could see him sweat. Well, I found it approachable. 💦"],
                "boss_stream/1": ["kevin", "the boss as a lego figure is my profile picture now"]
            }
        },
        ddos: {
            from: "Marketing", head: "Record Interest in Our Website",
            text: "Our site recorded the highest number of visitors in the company's history today. Most of the guests were with us for the first time and asked a great many questions in a very short time.",
            say: [["chantal", "I ALWAYS said the new slogan pulls people in!! 🚀"]],
            told: {
                "boss_ddos/0": ["markus", "Does anybody else have no internet? Please reply by fax."],
                "boss_ddos/1": ["gabi", "Overseas can't get through at the moment. A gentleman from Boston was very composed on the phone."],
                "boss_ddos_1/0": ["halgerd", "Defence successful. Tool used, according to the log: a ball."],
                "boss_ddos_1/1": ["wichtig", "I hear we are completely cut off from the internet. From mine as well?"],
                "boss_ddos_1/2": ["kevin", "miller was drinking TEA the whole time. i feel fear and respect"]
            }
        },
        heat: {
            from: "Facilities Management", head: "Server Room Switches to Natural Ventilation",
            text: "The cooling of the server room went into retirement today. Until further notice the room is run on the 'surroundings' principle. The principle is considered particularly economical.",
            say: [["elster", "Where do I find the contract with the surroundings?"]],
            told: {
                "boss_heat/0": ["egon", "Two pigeons are back outside. The third one's on Rack 3 and doesn't see why."],
                "boss_heat/1": ["markus", "Is it normal that you can hear the wall clock in Sales?"]
            }
        },
        purge: {
            from: "Staff Development", head: "Data Minimisation Exercise a Success",
            text: "In an unannounced exercise our IT showed today how quickly a data stock can be reduced. The exercise was ended at eleven per cent. Its aim was considered understood.",
            say: [["elster", "Eleven per cent of what?"]],
            told: {
                "boss_db_purge/0": ["kevin", "he moved 3 cables and then it was only the test server. it was like in a film"],
                "boss_db_purge/1": ["kevin", "ROLLBACK COMPLETE. ive set that as my ringtone"],
                "boss_db_purge/2": ["gabi", "If anybody is looking for the light: it's coming back, says Egon. He doesn't say when."]
            }
        },
        influencer: {
            from: "Marketing", head: "Reach in the Server Room Increased",
            text: "A content partner visited our infrastructure today without registering. The encounter with our staff was intense. The material is available and is being viewed.",
            say: [["chantal", "Why does NOBODY tell me we have creators in the building?? 😩"]],
            told: {
                "boss_tiktok/0": ["kevin", "3 million views. the top comment says 'hire that man'. he already works here"],
                "boss_tiktok/1": ["egon", "Whoever sprayed the powder sweeps the powder."],
                "boss_tiktok/2": ["elster", "A claim for one mobile phone has been received. The emotional damage is itemised separately."]
            }
        },
        battery: {
            from: "Facilities Management", head: "Emergency Battery Laid to Rest with Dignity",
            text: "One unit of the emergency power supply visibly gained in volume today and was then taken out of stock. The smell on the upper floors is harmless and is described as mineral.",
            say: [["wichtig", "I smell nothing. I have smelled nothing at all for an hour."]],
            told: {
                "boss_ups_battery/0": ["markus", "There's a scorch mark in the car park. Does that count as a marked space?"],
                "boss_ups_battery/1": ["egon", "Where's the roll of duct tape? That was new."]
            }
        },
        doors: {
            from: "Health and Safety", head: "Fire Doors Pass Practical Test",
            text: "Our fire doors demonstrated today that they close, all at once and for no reason. The extinguishing system joined in the test. One person present in the room was not part of the test plan.",
            say: [["kevin", "the person was miller btw"]],
            told: {
                "boss_skynet_lock/0": ["egon", "The window wasn't part of the test plan either."],
                "boss_skynet_lock/1": ["chantal", "Miller has a bandage and doesn't want to talk about it. I'm holding the space. 🙏"],
                "boss_skynet_lock/2": ["egon", "Panel unscrewed nice and clean. Screws were lying in a row. You don't see that often."]
            }
        },
        steam: {
            from: "Facilities Management", head: "Coffee Machine Outperforms Its Gauge",
            text: "The machine in the kitchenette briefly reached a pressure today for which the scale is not intended. The appliance has been with us for eleven years and had never asked for attention before.",
            say: [["gabi", "You could hear the whistling all the way to reception. Two people had already fetched their coats."]],
            told: {
                "boss_coffee_crisis/0": ["chantal", "The applause in the corridor was SO real. I had goosebumps. 👏"],
                "boss_coffee_crisis/1": ["markus", "No more coffee today. I repeat that for everybody who is still hoping: NO COFFEE."]
            }
        },
        printer: {
            from: "Corporate Development", head: "Printer Surprises with a Contribution of Its Own",
            text: "The printer in the open-plan office produced several hundred pages today on its own initiative. In terms of content they are black. It is being examined whether they are suitable as notepaper.",
            say: [["elster", "One black page costs four cents. I have started counting."], ["kevin", "the display said FEED ME STRAY CAT. has anyone seen the cat from the yard"]],
            told: {
                "boss_printer_rage/0": ["gabi", "My computer went off along with it. The screaming was me."],
                "boss_printer_rage/1": ["egon", "With the hammer. There you go."],
                "boss_printer_rage/2": ["chantal", "Can somebody tell Miller he has ink on his face? I don't dare."],
                "boss_printer_rage/3": ["halgerd", "The administrator was wearing headphones. The device put forward its arguments. Agreement after four minutes."]
            }
        },
        tuev: {
            from: "Corporate Communications", head: "Safety Inspector Visits: A Tour in a Pleasant Atmosphere",
            text: "A TÜV inspector visited our server room today. We are delighted at the interest in our cabling. Would anybody else who is interested please register beforehand, ideally by several days.",
            say: [["wichtig", "Cables are the nerve pathways of a company. I say that on panels too."]],
            told: {
                "boss_cable_mess/0": ["elster", "The report says 'exemplary'. I read it twice, and the third time out loud."],
                "boss_cable_mess/1": ["egon", "The cabinet doesn't open any more. If it does: don't stand in front of it."],
                "boss_cable_mess/2": ["elster", "Fire brigade call-out, €1,000. Under 'reason' there is a question mark. It is the fire brigade's."]
            }
        },
        pipe: {
            from: "Facilities Management", head: "Hot Water in the Kitchenette with Extended Range",
            text: "The hot water of the kitchenette was available throughout the room for a time today. Supplying the power strip was not intended and will not become standard.",
            say: [["chantal", "For a moment it was like a spa 🧖‍♀️"]],
            told: {
                "boss_water_leak/0": ["gabi", "Miller kept his thumb on it for an hour. I gave him something to drink in between. With a straw."],
                "boss_water_leak/1": ["kevin", "a bucket holds 10 litres. the pipe didnt know that"],
                "boss_water_leak/2": ["egon", "The tape stays on. It'll outlast the pipe."]
            }
        },
        speech: {
            from: "Office of the Chief Executive", head: "Annual Address Sets Accents in Colour",
            text: "Dr Wichtig's annual address was accompanied today by a changing colour concept. Purple stands for new beginnings. Black stands for concentrating on the essentials.",
            say: [["wichtig", "I went on speaking. I always go on speaking."]],
            told: {
                "boss_vga_fail/0": ["gabi", "Broken off after all that flickering. The canapés are all still here. ALL of them. Reception, left-hand side."],
                "boss_vga_fail/1": ["elster", "One screw, tightened. Costs: none. I mention this with approval."],
                "boss_vga_fail/2": ["chantal", "Who is the man holding a cable for 45 minutes in the live stream? He's getting fan mail. 💌"]
            }
        },
        privacy: {
            from: "Compliance", head: "Data Protection More Thorough Than Expected",
            text: "An external auditor enquired today about our emergency manual and the deletion log. The deletion log cannot be found. Its effectiveness is thereby considered proven.",
            say: [["elster", "Who logged the deletion of the log?"]],
            told: {
                "boss_audit/0": ["kevin", "the windows 95 manual is officially approved now. we are allowed floppies"],
                "boss_audit/1": ["gabi", "The only thing the auditor had to criticise was the coffee. It is in the report now, though. With a photo."],
                "boss_audit/2": ["egon", "Alarm glass smashed. I know who it was. Not saying. Costs money all the same."]
            }
        },
        koi: {
            from: "Office of the Chief Executive", head: "Boss's Office Gets an Open Concept",
            text: "A larger area of water was added to Dr Wichtig's office today. The Persian carpet has absorbed the concept completely. Condolences for the carpet may be left at reception.",
            say: [["wichtig", "Their names are Return and Yield, and they have been through a great deal."]],
            told: {
                "boss_flood/0": ["chantal", "Miller without his jumper, soaking wet, in the middle of the boss's office. SUCH a strong image for team spirit 😭"],
                "boss_flood/1": ["egon", "Landing net out of cable ties and a bin bag. I made a sketch of that."],
                "boss_flood/2": ["gabi", "The boss HUGGED him. Wet. I need a moment myself now."]
            }
        },
        solitaire: {
            from: "Corporate Communications", head: "Live on Television: Our Working Methods",
            text: "During a television appearance by management, an administrator's screen could be seen today. The card game shown is used for prioritisation.",
            say: [["markus", "The red seven would have gone on the black eight. Millions of people saw that."]],
            told: {
                "boss_demo_fail/0": ["elster", "One HDMI cable, €50. Cause of death: scissors."],
                "boss_demo_fail/1": ["wichtig", "'And here you see our efficiency.' The sentence was spontaneous. Please feel free to quote it."]
            }
        },
        tab: {
            from: "Office of the Chief Executive", head: "Management Commits to Transparency",
            text: "Dr Wichtig gave five thousand viewers an unfiltered insight into his working day today. The browser tab shown in the process was not part of the official programme. Questions about the tab will not be answered.",
            say: [["gabi", "All I'll say is: it was NOT the weather forecast."]],
            told: {
                "boss_ceo_stream_1/0": ["halgerd", "Two clicks. The matter has been filed under 'Technical Difficulties'. So has the tab."],
                "boss_ceo_stream_1/1": ["kevin", "miller RAN. i didnt know he could"],
                "boss_ceo_stream_1/2": ["wichtig", "Somebody laughed. I recognise laughter again when I hear it."]
            }
        },
        rust: {
            from: "Facilities Management", head: "Server Room Tests Liquid Cooling",
            text: "Since today, additional coolant has been available on the ceiling of the server room. It is rust-coloured and comes of its own accord. The application for approval will follow.",
            say: [["egon", "That's heating water."]],
            told: {
                "boss_water_leak_1/0": ["gabi", "Miller comes past here every ten minutes with a full bin. We've stopped saying hello."],
                "boss_water_leak_1/1": ["elster", "Two switches. To be depreciated over five years. Used: one month."],
                "boss_water_leak_1/2": ["chantal", "Miller is SOAKED and smiling. I think he is finally letting go. 💧"],
                "boss_water_leak_1/3": ["kevin", "he moved them port by port. at 23 i forgot to breathe"]
            }
        },
        dismissed: {
            from: "HR", head: "HR Software Impresses with Its Clarity",
            text: "Our new HR software assessed the entire workforce for the first time today and has already been in touch in two hundred and forty cases. The letters are to be understood as an invitation to talk. The words 'without notice' are not meant literally.",
            say: [["elster", "My letter contains a comma error. I do not recognise it."], ["markus", "'Inadequate'?? I've got TROPHIES standing here."]],
            told: {
                "boss_rogue_ai_1/0": ["gabi", "Miller is the only one who didn't get one. I'm just putting that out there."],
                "boss_rogue_ai_1/1": ["kevin", "mine stops at 'we are pleased to inform you that you' and then nothing. is that good?"],
                "boss_rogue_ai_1/2": ["chantal", "I've already taken down my vision board!!! Can somebody PLEASE tell me whether I still work here 😭"]
            }
        },
        iso: {
            from: "Compliance", head: "ISO Spot Check: A Dialogue Between Equals",
            text: "Three gentlemen in suits asked for our documentation on network security today. We would point out that documentation is something we live. It gets written later.",
            say: [["wichtig", "Paper is patient. I am not."]],
            told: {
                "boss_audit_surprise_1/0": ["markus", "Passed because of its WEIGHT. That's going in the sales guide."],
                "boss_audit_surprise_1/1": ["elster", "Two hours of evacuation times eighty-four people. I have the figure. I am not writing it here."],
                "boss_audit_surprise_1/2": ["egon", "He told them there isn't any. Well, that's true."]
            }
        },
        locked: {
            from: "Feel-Good Management", head: "More Time for One Another: Doors Stay Shut",
            text: "The locking system set an example of togetherness on every floor today, from the inside as well as the outside. Any overtime arising from it counts as a voluntary encounter.",
            say: [["gabi", "Outside stood the parcel man, inside stood me. We got on very well through the glass."]],
            told: {
                "boss_lockdown_1/0": ["kevin", "he plugged his laptop into the DOOR. the door hummed"],
                "boss_lockdown_1/1": ["markus", "Two hours. I now know everybody's children. Names, ages, intolerances."],
                "boss_lockdown_1/2": ["egon", "Key. Doesn't need updates."]
            }
        },
        warm: {
            from: "Facilities Management", head: "Server Room Outdoes Popular Holiday Destinations",
            text: "Forty-eight degrees were reached in the server room today. Since when the air conditioning has not been working is unknown. It had not said anything.",
            say: [["chantal", "Couldn't we do hot yoga in there?? 🧘‍♀️ Just an idea!"]],
            told: {
                "boss_ac_failure_1/0": ["gabi", "Miller has been standing in the doorway for an hour, looking at the thermometer. He says it helps."],
                "boss_ac_failure_1/1": ["egon", "CO2 into the intake. You don't do that. It helped."],
                "boss_ac_failure_1/2": ["markus", "My system is gone. Who decided that my server is 'unimportant'? WHO?"]
            }
        },
        digger: {
            from: "Facilities Management", head: "Fibre Expansion Begins with Removal",
            text: "During excavation work in the yard today, the building's main line was exposed and divided into two handy halves. Both ends are in good condition.",
            say: [["egon", "Wasn't on the plan."]],
            told: {
                "boss_excavator_1/0": ["wichtig", "Somebody announced 'home time for all'. That was not me. I do not announce such things."],
                "boss_excavator_1/1": ["gabi", "You could hear Miller all the way to reception. Egon said 'Finished?', and then it was finished."],
                "boss_excavator_1/2": ["markus", "The guest Wi-Fi manages one email per quarter of an hour. From now on I'm writing shor"]
            }
        },
        books: {
            from: "Finance", head: "Finance Database Asks for Time to Think",
            text: "The central finance database calculated a checksum today and did not agree with the result. The annual accounts are not affected, as long as nobody starts on them.",
            say: [["wichtig", "Figures are always a snapshot, too."]],
            told: {
                "boss_db_corruption_1/0": ["elster", "A Windows update, then. I have made a note of the date, the time and the facial expression."],
                "boss_db_corruption_1/1": ["kevin", "theres an empty energy drink on millers desk. its still trembling"],
                "boss_db_corruption_1/2": ["elster", "I am re-entering several days. By hand. With a view of your door, Mr Miller."]
            }
        },
        police: {
            from: "Corporate Communications", head: "Authorities Show Interest in Our Computing Power",
            text: "Two officers informed themselves about our systems on site today. Contact came about through a company IP address. We value the exchange and are not answering any questions.",
            say: [["gabi", "Very polite, the two of them. They signed the visitors' list. With their badge numbers."]],
            told: {
                "boss_crypto_police_1/0": ["kevin", "i dont want to talk about it. i want EVERYBODY to know that i dont want to talk about it"],
                "boss_crypto_police_1/1": ["elster", "Three racks are missing. There is a receipt. It has been filled in in an exemplary manner."],
                "boss_crypto_police_1/2": ["kevin", "huh why have they gone again? and why is my computer so clean"]
            }
        },
        parcel: {
            from: "Office of the Chief Executive", head: "Boss Tidies the Drive in Person",
            text: "Dr Wichtig started a parcel tracking today and thereby set the overdue clean-up of the intranet drive in motion. The parcel is still on its way.",
            say: [["wichtig", "It was golf gloves."]],
            told: {
                "boss_phishing_ceo_1/0": ["gabi", "'Pull the plug, you idiot' could be heard throughout the building. The boss pulled it. He is very proud of himself."],
                "boss_phishing_ceo_1/1": ["elster", "Ten years of files. I have everything on paper. I have always said that I have everything on paper."],
                "boss_phishing_ceo_1/2": ["kevin", "the switch hasnt got a power supply any more. well it has. its lying next to it"]
            }
        },
        beans: {
            from: "Feel-Good Management", head: "Supplier Supports Deceleration",
            text: "No coffee is available anywhere in the building today. We see this as an impulse. Water is still to be had on every floor, warm on request.",
            say: [["elster", "I have tea. I have counted it."]],
            told: {
                "boss_coffee_shortage_1/0": ["chantal", "Miller has locked himself in. Somebody knocked on his door and whispered 'Bean?'. I think it was Markus."],
                "boss_coffee_shortage_1/1": ["markus", "Miller is eating a doughnut and WATCHING US WHILE HE DOES IT."],
                "boss_coffee_shortage_1/2": ["gabi", "Miller's instant coffee tastes of chimney. I had three."]
            }
        },
        cert: {
            from: "Sales", head: "Customer Shop Now in Eye-Catching Red",
            text: "The customer shop greeted its guests today with a full-page message about security. A reminder of the certificate's expiry date had been given in good time, in the calendar of a former colleague.",
            say: [["chantal", "Red actually sells well though??"]],
            told: {
                "boss_cert_expired/0": ["kevin", "the key was HANDWRITTEN on page 61. what kind of people were you back then"],
                "boss_cert_expired/1": ["halgerd", "The emergency certificate is valid for thirty days. I have entered a reminder. In your calendar, Mr Miller."],
                "boss_cert_expired/2": ["markus", "The shop is GONE. I rang three times. THREE TIMES."],
                "boss_cert_expired/3": ["halgerd", "One thousand two hundred customers have been trained to click security warnings away. Passed: all of them."]
            }
        },
        loop: {
            from: "Corporate Development", head: "Meeting Room Discovers the Circular Economy",
            text: "Both ends of a network cable were put into the same outlet today, tidily and with a click. The building's data traffic accepted the offer and went round in circles for a time.",
            say: [["markus", "Both ends had a plug on them. What are we supposed to think?"]],
            told: {
                "boss_broadcast_storm/0": ["halgerd", "One command, one port. Nobody in the meeting room noticed anything. They seldom do in there."],
                "boss_broadcast_storm/1": ["chantal", "Miller walked right into the presentation, pulled out a cable and left without a word. It was the strongest slide. 🔌"],
                "boss_broadcast_storm/2": ["elster", "Unsaved work, lost. I am not asking who restarted it. I know."]
            }
        },
        recall: {
            from: "Central Purchasing", head: "Manufacturer Gets in Touch with a Friendly Recommendation",
            text: "The manufacturer of a series of power supplies advises taking them out of service immediately because of overheating. We are pleased about the close contact. Four of the units mentioned have been running here for two years to our complete satisfaction.",
            say: [["elster", "Are they still under guarantee? I ask because I know the answer."]],
            told: {
                "boss_recall/0": ["gabi", "Miller told people BEFOREHAND which server would be off when. I've kept the note."],
                "boss_recall/1": ["egon", "One of the four was swollen. He looked inside instead of guessing."],
                "boss_recall/2": ["wichtig", "It is a recommendation. I recommend a great many things too."]
            }
        },
        generator: {
            from: "Facilities Management", head: "Annual Emergency Power Test Passed",
            text: "The emergency generator started reliably at today's annual test. The return to mains power was not part of the test.",
            say: [["egon", "Starts. That's all it says on the slip."]],
            told: {
                "boss_generator_test/0": ["kevin", "2 screws 1 lever. i would NEVER have put my hand in there"],
                "boss_generator_test/1": ["elster", "Eleven seconds of darkness. Three of our computers have not got over it."],
                "boss_generator_test/2": ["halgerd", "For the first time there is a complete test report. No place to file it has been provided for."]
            }
        },
        frost: {
            from: "Facilities Management", head: "Server Room Reaches Cooling Target of the Next Decade",
            text: "At two degrees the server room is well below every requirement. The frost on the racks is a sign of quality. Persons enter in their own socks.",
            say: [["markus", "Can I put sparkling wine in there? For clients."]],
            told: {
                "boss_frost/0": ["egon", "Four screws, eighteen degrees. Water's still on the floor. No running."],
                "boss_frost/1": ["chantal", "That gutter made of tape is somehow totally Bauhaus 😍"],
                "boss_frost/2": ["halgerd", "The unit is off. The temperature is rising. I am using the forecast from last time."],
                "boss_frost/3": ["gabi", "Egon had a key that doesn't exist for a valve that isn't on any plan. Twenty minutes."]
            }
        },
        cartons: {
            from: "Health and Safety", head: "Escape Route Temporarily Well Stocked",
            text: "In front of the server room today stood twenty-two boxes from a delivery that nobody ordered. The escape route was available at all times, just not in that place.",
            say: [["elster", "Twenty-two boxes and no delivery note on my desk. There is no such thing as an ownerless box."]],
            told: {
                "boss_delivery_block/0": ["egon", "Four towers, labelled. They can stay like that."],
                "boss_delivery_block/1": ["kevin", "im in the server room. i think. all i can see is cardboard"],
                "boss_delivery_block/2": ["gabi", "One of the inspectors asked at reception about the floor they'd been taken past. I said it's new."],
                "boss_delivery_block/3": ["chantal", "Hi, those were mine 🙈 I was only storing them there for a bit! They're balloons."]
            }
        },
        update: {
            from: "IT Steering Committee", head: "Management Software Shows Initiative",
            text: "An update that had already been withdrawn distributed itself again today. The software gave no reasons for the step. Staff Development is examining whether it might be considered for a leadership role.",
            say: [["halgerd", "It was not me."]],
            told: {
                "boss_selbstlernend/0": ["kevin", "the name of the service was handwritten on page 88. that book is starting to scare me"],
                "boss_selbstlernend/1": ["kevin", "3 computers are now in a state that doesnt exist. one of them is mine. it hums"],
                "boss_selbstlernend/2": ["elster", "My computer installed itself twice today and apologised twice."]
            }
        },
        caller: {
            from: "Data Protection", head: "Caller from Head Office Sought",
            text: "A lady from head office asked for remote access today. There is no such head office. Please accept calls from there only after consulting head office.",
            say: [["gabi", "I AM head office."]],
            told: {
                "boss_falsche_nummer/0": ["markus", "She rang me as well. Nice woman. I sold her two licences."],
                "boss_falsche_nummer/1": ["kevin", "'who orders the coffee on the third floor' is our security question from now on"],
                "boss_falsche_nummer/2": ["halgerd", "Eleven minutes of remote access. She said thank you and renamed a folder. I am still looking for which one."],
                "boss_falsche_nummer/3": ["elster", "Hung up on without a word. Should it have been one of us after all, I request an apology on paper."]
            }
        },

        // ---------- The kitchenette ----------
        descale: {
            from: "Facilities Management", head: "Coffee Machine Asks for Affection",
            text: "The appliance in the kitchenette has been showing a red light since today. On this model red means 'Please clean' and not, as repeatedly reported, 'Please raise your voice'.",
            told: {
                "cof_descaling_1/0": ["gabi", "There's a note on it saying 'OUT OF ORDER'. Miller's handwriting. I'm only saying."],
                "cof_descaling_1/1": ["markus", "45 minutes of cleaning. AT THIS TIME OF DAY. We booed, and I stand by it."],
                "cof_descaling_1/2": ["kevin", "miller stood in front of it for 5 min waiting for it to drip. like an angler"]
            }
        },
        strong: {
            from: "Staff Development", head: "Productivity at a Ten-Year High",
            text: "Since the coffee machine was serviced the building has been working noticeably faster. Marketing alone scheduled four meetings today. Any connection is expressly welcomed.",
            say: [["kevin", "I HAVE SORTED THE ENTIRE STORE ROOM!!! BY COLOUR!!!"]],
            told: {
                "cof_entkalken_2a/0": ["egon", "Who polished the stairwell? It's slippery."],
                "cof_entkalken_2a/1": ["chantal", "The 'CAUTION: STRONG' sign is my wallpaper now!! 💪☕"],
                "cof_entkalken_2a/2": ["elster", "Since this afternoon it has tasted as it always did. I am not complaining. I am recording it."]
            }
        },
        lastcup: {
            from: "Facilities Management", head: "Long-Serving Coffee Machine Takes a Break",
            text: "The machine in the kitchenette fell silent today in the middle of a cup. We thank it for many thousands of them. The building remains operational.",
            say: [["wichtig", "I have one of my own."]],
            told: {
                "cof_entkalken_2b/0": ["markus", "When is the engineer coming? I'll ask again tomorrow."],
                "cof_entkalken_2b/1": ["gabi", "Miller took a stone out of it the size of a walnut. We all held our breath."],
                "cof_entkalken_2b/2": ["kevin", "the 10th cup is free. loyalty cards available from me. exact change please"]
            }
        },
        grinder: {
            from: "Facilities Management", head: "Coffee Machine Maintenance in Experienced Hands",
            text: "The machine is currently being repaired in-house. In the process a piece of chewing gum was secured. Its owner may collect it from the gate.",
            told: {
                "cof_egon_fix_1/0": ["egon", "Descaler. Don't start."],
                "cof_egon_fix_1/1": ["kevin", "since today the coffee comes with a RUN-UP. one cup fell over"],
                "cof_egon_fix_1/2": ["egon", "Had help. Was all right."]
            }
        },
        gasket: {
            from: "Health and Safety", head: "Water and Electricity: A Note on the Kitchenette",
            text: "For a given reason we remind you that coffee and power strips do not get along. The given reason was today.",
            told: {
                "cof_machine_broke_1/0": ["chantal", "The coffee machine is wearing a BANDAGE now 😭 Get well soon, you fighter!"],
                "cof_machine_broke_1/1": ["markus", "The groaning in the corridor was me. And forty others."],
                "cof_machine_broke_1/2": ["wichtig", "My document was almost finished. It already had a heading."]
            }
        },
        xmas: {
            from: "Feel-Good Management", head: "Christmas Preparations Ahead of Schedule",
            text: "In July the first box of festive decorations was opened in the kitchenette. That puts the house around five months ahead of the industry.",
            say: [["elster", "There is tinsel in the sugar bowl."]],
            told: {
                "cof_advent_july/0": ["chantal", "Some people see a calendar. I see JOY. The box stays."],
                "cof_advent_july/1": ["egon", "It's crooked."],
                "cof_advent_july/2": ["gabi", "He was going to fetch a hammer. For fairy lights. And then he was gone, hammer and all."]
            }
        },
        fund: {
            from: "Finance", head: "Coffee Kitty: Discrepancy Explained",
            text: "The recurring fluctuations of the coffee kitty towards the end of the month have been cleared up. No names will be mentioned. Please do not guess any either.",
            say: [["gabi", "I'm not guessing. I've known since March."]],
            told: {
                "cof_kaffeekasse_2a/0": ["elster", "Four instalments. The first has come in, on time, in coins."],
                "cof_kaffeekasse_2a/1": ["elster", "Next to the kitty stands a second tin. It has not been registered. I have not seen it yet."],
                "cof_kaffeekasse_2a/2": ["kevin", "some people here are actually ok. thats all im saying"]
            }
        },
        sensor: {
            from: "Financial Control", head: "Premium Roast: Consumption Back to Normal",
            text: "The unusually high outflow of premium beans came to a halt today. The cause lay in the operation.",
            told: {
                "cof_kaffeetrick_schlange/0": ["kevin", "the trick doesnt work any more?? who put duct tape there. i had told 40 people about it"],
                "cof_kaffeetrick_schlange/3": ["markus", "IT took our coffee away. In front of our eyes. There were seven of us standing there."]
            }
        },
        fourteen: {
            from: "Office of the Chief Executive", head: "Coffee Competence: New Machine Closes the Gap",
            text: "With immediate effect the workforce has a machine at its disposal with fourteen buttons and seven languages. The gap in competence that led to its purchase is being monitored.",
            say: [["elster", "Four thousand euros. That is two hundred and eighty-five euros seventy-one per button."]],
            told: {
                "cof_ceo_maschine_2b/0": ["chantal", "Button 9 tastes the warmest to me. Button 3 is a bit too much in its head."],
                "cof_ceo_maschine_2b/1": ["elster", "The boss ordered it. Mr Miller asked for it. I am keeping a file on both."],
                "cof_ceo_maschine_2b/2": ["halgerd", "Training documented. Twenty minutes, fourteen buttons. Since then only button 1 has been pressed."]
            }
        },
        milk: {
            from: "Facilities Management", head: "Milk Now Subject to Registration",
            text: "Following the wilful destruction of dairy products, the fridge in the kitchenette is being monitored. Private milk is to be registered at reception, stating fat content and best-before date.",
            say: [["gabi", "I have a MILK LIST now. That was not in my job description."]],
            told: {
                "cof_milk_2c/0": ["egon", "Miller stood in front of the sign and nodded."],
                "cof_milk_2c/1": ["kevin", "why is everybody asking me about milk. i am LACTOSE INTOLERANT"]
            }
        },
        sugar: {
            from: "Central Purchasing", head: "Sugar Supply Restored",
            text: "The sugar shortage is over. A private interim store was dissolved today with lively participation. Copier paper is back in stock as well.",
            say: [["egon", "The throne of copier paper has gone too. I needed the paper."]],
            told: {
                "cof_sugar_2b/0": ["markus", "It RAINED SUGAR. I've still got some in my shirt."]
            }
        },
        mett: {
            from: "Feel-Good Management", head: "Birthday Table in the Kitchenette",
            text: "For Ms Elster's birthday a traditionally made mince hedgehog stood ready today, at summery temperatures and for several hours. Our warmest congratulations.",
            told: {
                "lunch_mettigel/0": ["kevin", "miller looked at the hedgehog and then very slowly unwrapped some chocolate"],
                "lunch_mettigel/1": ["gabi", "Does anybody know where Miller is? His jacket is still here. And one of the toilets has been engaged for an hour."],
                "lunch_mettigel/2": ["elster", "It had olives for eyes. I do not wish to write any more about it."]
            }
        },
        list: {
            from: "Finance", head: "Fridge: Labelling Requirement Taking Effect",
            text: "The proportion of properly labelled food stands at ninety-seven per cent. The remaining three per cent are being worked on by name.",
            told: {
                "cof_elster_razzia_2b/0": ["elster", "A fresh yoghurt, with today's date. There is such a thing as insight after all."],
                "cof_elster_razzia_2b/1": ["elster", "On the objection in the matter of the yoghurt: footnote 3 contradicts footnote 1."],
                "cof_elster_razzia_2b/2": ["elster", "The notice has disappeared. Version two is laminated."]
            }
        },
        decaf: {
            from: "HR", head: "CLEAR HEAD: Pilot Project Launched Successfully",
            text: "Since today decaffeinated coffee has been served throughout the building on a trial basis. There has been a great deal of feedback. Some of it could be read out.",
            say: [["markus", "I fell asleep on the phone at ten. The CLIENT woke me up."]],
            told: {
                "cof_deka_1/0": ["gabi", "Miller just drinks it. Without a word. I'm worried."],
                "cof_deka_1/1": ["egon", "Smells of coffee in the server room. There's only a tin of screws in there. I said nothing."],
                "cof_deka_1/2": ["elster", "The Works Council has confirmed. Item 14 on the agenda. Item 13 is the biscuits."]
            }
        },

        // ---------- The server room ----------
        raccoons: {
            from: "Facilities Management", head: "Biodiversity Around IT on the Rise",
            text: "Three raccoons were sighted outside the server room today. They seemed interested and well fed. How they come to have the address is not known.",
            say: [["chantal", "OMG can we put them on the team calendar 🦝🦝🦝"]],
            told: {
                "srv_raccoon_2b/0": ["egon", "They like liver sausage. Not cheese."],
                "srv_raccoon_2b/1": ["gabi", "The corridor outside IT is white. Miller is sweeping. It looks like a skiing holiday, just without the holiday."]
            }
        },
        odour: {
            from: "Facilities Management", head: "Odour in the Server Room: Cause Found",
            text: "The odour reported today has a natural cause. The cause has been escorted outside. The fan saw to an even distribution.",
            say: [["wichtig", "Has it reached the lounge where you are as well?"]],
            told: {
                "srv_raccoon_2c/0": ["kevin", "i can still smell it. i can smell it when i close my eyes"],
                "srv_raccoon_2c/1": ["elster", "Mr Miller has submitted a toothbrush for reimbursement. I did not enquire further."],
                "srv_raccoon_2c/2": ["egon", "There's a seal on the door. It's parcel tape."]
            }
        },
        rat: {
            from: "Health and Safety", head: "Note on Dealing with Small Animals",
            text: "A rodent without a building pass was encountered in the server room. Please do not leave any food lying around in there, doughnuts in particular.",
            told: {
                "srv_rat_cable_2a/0": ["kevin", "her name is CISCO. shes in the network plan now"],
                "srv_rat_cable_2a/1": ["egon", "Six traps. Kevin found one of them."]
            }
        },
        button: {
            from: "Health and Safety", head: "Labelling Tested for Clarity",
            text: "The words 'DO NOT TOUCH' on the red button in the server room proved to be ambiguous today. A translation has been commissioned, with pictures.",
            say: [["egon", "Nobody pressed that for twenty years."]],
            told: {
                "call_kevin_button_1/res_panic": ["kevin", "it was my ELBOW. i have witnesses. well one. the elbow"],
                "call_kevin_button_1/res_disaster": ["kevin", "he said 'yes, go ahead and press it'!!! on the phone that sounded like a yes"]
            }
        },
        rig: {
            from: "IT Steering Committee", head: "Switch Ignites Spontaneously",
            text: "In the floor area of the server room a network device went up in smoke today without any outside influence. The device is not listed in the records. This makes it difficult to offer condolences.",
            say: [["elster", "This switch had six graphics cards?"]],
            told: {
                "srv_mining_2a/0": ["halgerd", "Power consumption has fallen by nineteen per cent since the incident. I refrain from interpreting this."],
                "srv_mining_2a/1": ["gabi", "Miller came past here dripping, with a charred manual under his arm. He said hello."],
                "srv_mining_2a/2": ["egon", "He was the first one outside. By a distance."]
            }
        },
        cloud: {
            from: "Sales", head: "TechniPlast Interested in Our Cloud",
            text: "A valued client would like to view our cloud and is bringing his specialist department along. Until then we ask everybody to assume that there is a cloud.",
            told: {
                "srv_cloud_2a/0": ["markus", "BLUE LIGHT. Miller has put blue light in there. I could cry, it's so beautiful."],
                "srv_cloud_2a/1": ["markus", "Twenty years in the business, people. They want to see it blink, that's all."],
                "srv_cloud_2a/2": ["markus", "The cloud is under MAINTENANCE. On the one day. I told the client it just shows how real it is."]
            }
        },
        fans: {
            from: "Facilities Management", head: "Server Room Opts for Fresh Air",
            text: "Maintenance of the air conditioning has been delayed because the invoice was being checked. The server room is using the time to warm up.",
            say: [["elster", "The invoice was wrong. I am aware of the temperature."]],
            told: {
                "srv_gabi_tipp_2b/0": ["elster", "'Reactivation fee'. I read the words three times and then let my tea go cold."],
                "srv_gabi_tipp_2b/1": ["markus", "NO SYSTEM IN SALES. Miller picks up on the first ring. As if he'd been waiting."],
                "srv_gabi_tipp_2b/2": ["chantal", "Thirty fans in the corridor, all pointing the same way. I stood in front of them and made a reel 💨"]
            }
        },
        rackart: {
            from: "Office of the Chief Executive", head: "Rack Declared an Exclusion Zone",
            text: "One of the building's server cabinets was placed under protection today on account of its extraordinary symmetry. Touching, replugging and using it are prohibited.",
            told: {
                "srv_cable_spaghetti_2ab/0": ["halgerd", "Access to port 43 was refused on aesthetic grounds. I have no code for that."],
                "srv_cable_spaghetti_2ab/1": ["gabi", "Miller SALUTED. To a cabinet."],
                "srv_cable_spaghetti_2ab/2": ["chantal", "At first I thought the 'Modern Art' sign was Marketing. But it's Miller. I'm a little bit in love with that rack."]
            }
        },
        psu: {
            from: "Central Purchasing", head: "Investment in Stability: Power Supply Has Arrived",
            text: "On external recommendation a power supply from the 'Titan-Master 9000' series has been procured. It is hand-soldered and glows in the colours of the rainbow. The price matches the recommendation.",
            say: [["elster", "€4,800. The old one cost fifty and did not glow either, which I regard as an advantage."]],
            told: {
                "srv_consultant_fail_2b/0": ["wichtig", "I have nothing more to say to the consultant. He invoiced me for that."],
                "srv_consultant_fail_2b/1": ["kevin", "what is 'legacy compatibility for electricity'? miller says ill learn that later"],
                "srv_consultant_fail_2b/2": ["kevin", "it makes a RAINBOW on the wall. im not allowed near it"]
            }
        },

        // ---------- Around the house ----------
        toner: {
            from: "Central Purchasing", head: "Leasing Partner Visits Printer",
            text: "An employee of Print & Pray Solutions found a non-certified ink cartridge today and lectured the device about it. In future clause 128 of the leasing contract will be read out before printing.",
            told: {
                "sq_printer_2a/0": ["elster", "Where the printer stood, there is nothing. Six to eight weeks. I am writing with carbon paper again."],
                "sq_printer_2a/1": ["markus", "Miller bribed the man with an old cartridge. He SNIFFED it."]
            }
        },
        hub: {
            from: "Corporate Development", head: "Printing Becomes an Experience",
            text: "The new 'PrintHub 360 AI' manages entirely without buttons. For €19.99 per page it will even print on request. The first colleagues have already decided in favour of reading on screen.",
            say: [["elster", "Per PAGE?"]],
            told: {
                "sq_printer_2c/0": ["egon", "Network cable out, paper in, prints. Just don't let it notice."],
                "sq_printer_2c/1": ["gabi", "'Pen and paper', it says on the note. From IT. Signed."]
            }
        },
        carton: {
            from: "Facilities Management", head: "Corridor Gets Its Box Back",
            text: "A removal box of many years' standing was professionally disposed of today. Two hours later a new one stood in its place. The gap had evidently been noticed.",
            told: {
                "sq_moving_box/0": ["egon", "The new one wasn't me."]
            },
            say: [["gabi", "R. Schmidt resigned in 2019. I did NOT see him at reception. And I see everybody."]]
        },
        fruit: {
            from: "Feel-Good Management", head: "FIT AT WORK: The Fruit Basket Is Here",
            text: "In the kitchenette a fruit basket with a ribbon awaits the workforce. Participation will be counted tomorrow, in pieces.",
            told: {
                "sq_obstkorb_1/0": ["chantal", "Miller took the FIRST APPLE!! Just like that!! Role model 🍎"],
                "sq_obstkorb_1/1": ["chantal", "Where is the pineapple. People. It was the CENTREPIECE."],
                "sq_obstkorb_1/2": ["egon", "Bananas go brown. Just so you know."]
            }
        },
        chair: {
            from: "Office of the Chief Executive", head: "Preventive Health Care Begins at the Top",
            text: "An armchair with a massage function arrived in the boss's office today. It serves the posture of the company. An extension to further floors is not planned.",
            told: {
                "sq_boss_chair/0": ["gabi", "There's been this popping noise coming from IT for an hour."],
                "sq_boss_chair/1": ["chantal", "The door was shut, so he was in a sitting. Sitting down. Well, it fits now."],
                "sq_boss_chair/2": ["wichtig", "The armchair was already warm. An astonishing technology."]
            }
        },
        vest: {
            from: "Health and Safety", head: "New Fire Safety Officer Sought and Appointed",
            text: "Management made an appointment to the post of unpaid Fire Safety Officer today. The duties include a hi-vis vest and the obligation to be unpopular.",
            told: {
                "sq_fire_drill_2a/0": ["gabi", "He took the TOASTER away. 'Fire load.' I still had bread in there."],
                "sq_fire_drill_2a/1": ["wichtig", "There is a fire extinguisher on my desk. I interpret this as trust."]
            }
        },
        gate: {
            from: "Data Protection", head: "Smile Gate More Talkative Than Intended",
            text: "The gate outside the canteen addressed all its guests as administrator today and held out the prospect of codes. The canteen does not possess codes of that kind.",
            say: [["egon", "It said hello to me too. I said hello back."]],
            told: {
                "sq_smile_gate_2b/0": ["markus", "'Voice control defective'. Shame. I'd just told the client we do defence as well now."],
                "sq_smile_gate_2b/1": ["kevin", "now it only says 'mmmpf'. duct tape"],
                "sq_smile_gate_2b/2": ["chantal", "Selfie with the nuclear gate, queue all the way to the stairs 📸 Best event in years"]
            }
        },
        rail: {
            from: "Facilities Management", head: "Courtyard Door a Matter of Opinion for Now",
            text: "The sliding door to the courtyard changed shape today under the influence of force. Smokers are asked to use the front door or the opportunity.",
            told: {
                "sq_drafty_door_2a/0": ["wichtig", "Somebody documented the damage with photographs. That is how I imagine ownership."],
                "sq_drafty_door_2a/1": ["egon", "There were cut cable ties on the floor. I swept them up. Wasn't anything."]
            }
        },
        deskbook: {
            from: "Health and Safety", head: "Height-Adjustable Desk Reaches Final Position",
            text: "A standing desk took a manual into itself today. The two are considered inseparable. Manufacturer and publisher have been informed.",
            told: {
                "sq_desk_rise_2c/0": ["elster", "One desk, knee height, a write-off. One book, saved. It dates from 1995."],
                "sq_desk_rise_2c/1": ["chantal", "'The Pressure of Knowledge'. 340 likes. I had GOOSEBUMPS. 📖"],
                "sq_desk_rise_2c/2": ["markus", "The desk is at 1.20 metres. For ever. I can get my chin on it."]
            }
        },
        seats: {
            from: "Health and Safety", head: "Office Chairs on the Move",
            text: "Several seats changed their place of work today without an application. We remind you that a chair is not a pool vehicle.",
            told: {
                "sq_furniture_1/0": ["gabi", "Miller is sitting on a wooden chair with the look of a saint."],
                "sq_furniture_1/1": ["kevin", "im doing 'asset recovery'. that means i walk around looking at peoples bottoms. its awful"],
                "sq_furniture_1/2": ["chantal", "Now there's one missing HERE as well?? The one with the lumbar support!! Who does that 😤"]
            }
        },
        bay: {
            from: "Facilities Management", head: "Parking Space 2 Reallocated",
            text: "The parking space next to management's was allocated today until revoked. The matter is not public. The parking space is.",
            say: [["markus", "I have been on the waiting list for space 2 for FOUR YEARS."]],
            told: {
                "call_diskret_3/0": ["gabi", "The pass was back in the internal post. No note. You have to hand it to him, he has style."],
                "call_diskret_3/1": ["elster", "Mr Miller parks at the front. I draw no conclusion from this. I am noting the number plate."],
                "call_diskret_3/2": ["kevin", "the boss said hello to me. i said hello back. we park next to each other"]
            }
        },
        poster: {
            from: "Marketing", head: "'Courage to Innovate' Campaign Is Up",
            text: "Since this morning a poster on every floor has been promoting more openness. The picture came about spontaneously and shows a colleague at lunch.",
            say: [["egon", "The kebab came out well."]],
            told: {
                "rep_chantal_nemesis_1/0": ["chantal", "He TORE THEM DOWN. With the camera running. 2,000 views in an hour 😱"],
                "rep_chantal_nemesis_1/1": ["gabi", "Chantal can't get into her account any more. 'Suspected botnet.' I laughed out loud and then put the phone down."],
                "rep_chantal_nemesis_1/2": ["chantal", "There is such a thing as insight after all!! Thank you, Miller. That was SO brave. 🫶"]
            }
        },
        labels: {
            from: "Stores", head: "Until Further Notice, Please Print Nothing, Boss",
            text: "Since today management's printouts have been reaching us as shipping orders. We have dispatched everything. We have delivered the golf balls too. Please.",
            say: [["wichtig", "My wife rang from Timbuktu. She likes it there."]],
            told: {
                "sq_cable_hunt_2c/0": ["gabi", "FIVE HUNDRED golf balls. They are still rolling."],
                "sq_cable_hunt_2c/1": ["kevin", "one pallet said 'secret affair confidential'. they drove it through the whole building. with a flashing light"]
            }
        },
        pallet: {
            from: "Central Purchasing", head: "Fridge Places Its First Order",
            text: "Five pallets of UHT milk arrived by express today. They were ordered by a household appliance on the second floor. Its purchasing authority is being checked.",
            told: {
                "call_fridge_2a/0": ["chantal", "MILK MONDAY!!! Can we please do that every week?? 🥛"],
                "call_fridge_2a/1": ["elster", "North Korea, then. Internal Audit has asked for a picture of the attack."]
            }
        },
        survey: {
            from: "Feel-Good Management", head: "Satisfaction Survey: We Know What You Think",
            text: "This year's survey is completely anonymous. For the follow-up we will contact the participants in person.",
            told: {
                "call_chantal_umfrage/0": ["halgerd", "One reply has been received. It praises IT. Its origin cannot be established. I have tried several times."],
                "call_chantal_umfrage/1": ["chantal", "Now I know EXACTLY how you all feel 💛 Jürgen, let's talk."],
                "call_chantal_umfrage/2": ["gabi", "The box is here with me in the foyer. There is one slip in it. It has a cat on it."],
                "call_chantal_umfrage/3": ["chantal", "All right, REALLY anonymous then. But I do think it's a shame."]
            }
        },
        soot: {
            from: "Facilities Management", head: "Reception Temporarily in Black",
            text: "While a toner cartridge was being changed at reception, it was applied across the board. Visitors are currently asked not to touch anything and not to put anything down.",
            told: {
                "call_sekretary_2b/0": ["gabi", "Miller and I scrubbed for an hour. We look as if we'd come off a shift. From now on he always gets the good pen."],
                "call_sekretary_2b/1": ["gabi", "I DO NOT WANT TO HEAR A WORD ABOUT IT. Least of all that it's toxic."],
                "call_sekretary_2b/2": ["egon", "Black footprints up to the second floor. Size nine. I know whose they are."]
            }
        },
        rattle: {
            from: "Finance", head: "Copier in the Corridor: Vibrations Reach Accounts",
            text: "The large copier made itself felt through the floor today. In Accounts two folders walked off the shelf. They were labelled 'Provisions'.",
            told: {
                "call_printer_noise/0": ["elster", "I am wearing ear defenders. Please write to me. Please write clearly."],
                "call_printer_noise/1": ["kevin", "ONE punch. on the side. and everybody clapped. i want to learn that"],
                "call_printer_noise/2": ["egon", "Felt and tape under the feet. That'll do."]
            }
        },
        smart: {
            from: "Corporate Development", head: "Smart Office Asks for Consent",
            text: "The new building control system kept blinds, coffee machine and toilet doors shut today until its licence terms had been accepted. The provider calls this 'customer retention'.",
            say: [["markus", "I was in the TOILET. Don't ask."]],
            told: {
                "call_skynet/0": ["halgerd", "For the first time a human being has read licence terms. Two hours. I watched."],
                "call_skynet/1": ["egon", "Plug. What do I always say."],
                "call_skynet/2": ["elster", "Ten thousand euros. Weapon used: hammer. It is not on any inventory list, I have checked."]
            }
        },
        dial: {
            from: "Facilities Management", head: "Climate Dial: Colours Will Not Be Changed",
            text: "The dial in the server room stays the way it is. Repainting the red and blue areas would only lead to mix-ups.",
            told: {
                "call_climate_emergency/0": ["egon", "Pulled the plug. Had asked him first, he didn't mind."],
                "call_climate_emergency/1": ["gabi", "Egon is sitting with me under two blankets, thawing. He only says one word. It is 'Red'."],
                "call_climate_emergency/2": ["egon", "Blue was warm. Miller knew. Respect."]
            }
        },
        arm: {
            from: "Sales", head: "Meeting Room: Screen Seeks Eye Contact",
            text: "For the past three years the monitor arm in the meeting room has bowed during every presentation. Clients found this polite.",
            told: {
                "call_monitor_arm/0": ["markus", "The screen stays up. I have seen my last slide for the first time."],
                "call_monitor_arm/1": ["kevin", "the monitor runs on windows 95 now. i mean its standing on the book"],
                "call_monitor_arm/2": ["markus", "According to IT that is an 'ergonomic viewing angle' now. My neck disagrees."]
            }
        },
        foil: {
            from: "Central Purchasing", head: "Purchasing Tests Reduced Radiation",
            text: "Three of Purchasing's routers have been dressed in kitchen foil. Since then the Wi-Fi can no longer be measured. Opinions on the result differ.",
            told: {
                "sq_alufolie_einkauf/0": ["egon", "Now there's a cable right across the office. Taped down. At least."],
                "sq_alufolie_einkauf/1": ["kevin", "ive still got the foil. does the radio thing work on my brother too"],
                "sq_alufolie_einkauf/2": ["halgerd", "The routers now hang two metres higher. This has not changed the radiation. It has changed the mood."],
                "sq_alufolie_einkauf/3": ["gabi", "Purchasing now has an officer for shielding matters. He asked for a business card. In foil."]
            }
        },
        trucks: {
            from: "Feel-Good Management", head: "Street Food in the Car Park",
            text: "Several food trucks stood on the premises at lunchtime today. The waiting time was up to an hour and counted as a team experience.",
            say: [["markus", "Artisan burger. Artisan means: small."]],
            told: {
                "lunch_foodtruck/0": ["gabi", "Miller ate a bar indoors. At the window. With a view of us."],
                "lunch_foodtruck/1": ["wichtig", "Sixty minutes for a burger. I tapped my watch. I shall say no more."],
                "lunch_foodtruck/2": ["kevin", "the hot dog for 2 euros had no queue. miller didnt ask why"]
            }
        },
        lunchfire: {
            from: "Corporate Communications", head: "Lunch Break with an Announcement",
            text: "The server room got in touch during the lunch break today and announced a shutdown in sixty seconds. We are grateful for the announcement. The timing will be discussed.",
            told: {
                "lunch_server_fire/0": ["chantal", "Miller ran into the server room with a SANDWICH. The canteen cheered 🥪"],
                "lunch_server_fire/1": ["halgerd", "The administrator went on chewing during the alarm. Fourteen times. Then it was dark."],
                "lunch_server_fire/2": ["kevin", "i pulled ONE plug. there were two to choose from"]
            }
        },
        grey: {
            from: "Office of the Chief Executive", head: "Transformation Project Off to a Good Start",
            text: "The kick-off of the Transformation Project took place in room 1.14 today. Three circles have already been drawn. Would whoever commissioned the gentleman in grey please get in touch about the invoice.",
            say: [["elster", "There is no commission on file. There is a catering bill on file."]],
            told: {
                "sq_berater_3/0": ["gabi", "Miller asked whether the man has a pass. Now one of the circles is called SECURITY CULTURE."],
                "sq_berater_3/1": ["gabi", "There's a notice in the kitchenette about first results. I read it twice. There aren't any in it."],
                "sq_berater_3/2": ["wichtig", "Miller is now on the mailing list too. A good sign. Of what, we shall clarify in the project."]
            }
        },

        // ---------- The ten stories: the beginning alone, the rest is theirs to tell ----------
        grounds: {
            from: "Feel-Good Management", head: "New Advisory Service at Reception",
            text: "Since today coffee grounds have been read at reception. The statements are not binding. Investment decisions should continue to be based on the quarterly report, which comes about in a similar way.",
            told: {
                "cof_satz_1/0": ["gabi", "Miller's cup was highly interesting. All I'll say is: from above."],
                "cof_satz_1/1": ["gabi", "I read ONE cup I should not have read. You don't know which one. It had a gold rim."],
                "cof_satz_1/2": ["gabi", "I'm getting post! From far away! WITH FEATHERS!"],
                "cof_satz_1/3": ["elster", "One cup was washed up and hung on its hook. That is also possible."]
            }
        },
        shadow: {
            from: "Staff Development", head: "Welcome, Millar",
            text: "An external colleague is accompanying IT through its working day today. Please do not approach him about faults. He is not responsible, he only looks it.",
            say: [["kevin", "ive called him boss twice today already"]],
            told: {
                "cof_schatten_1/0": ["elster", "'Project Redundancy'. There is a cost centre for it. It has been allocated twice."],
                "cof_schatten_1/1": ["egon", "The new one can do the nudge with the hip on the machine. Picked that up fast."],
                "cof_schatten_1/2": ["chantal", "There are TWO Millers walking through the building one behind the other. In step. It's like ballet 🩰"]
            }
        },
        capsule: {
            from: "Corporate Communications", head: "Computing Department's Time Capsule Discovered",
            text: "During work on Rack 3 a biscuit tin was found, soldered shut. According to the label it may be opened as soon as the paperless office has arrived. A circular with the details is available at reception, printed out.",
            say: [["egon", "That it's still there."]],
            told: {
                "srv_kapsel_1/0": ["egon", "He left it shut. Added a note of his own. That's how it's done."],
                "srv_kapsel_1/1": ["gabi", "In the photo EGON HAS HAIR. I need a print. I need three."],
                "srv_kapsel_1/2": ["wichtig", "We are opening it in the foyer. The local paper is coming. I shall wear blue."]
            }
        },
        choir: {
            from: "Facilities Management", head: "Sound Phenomenon Near the Server Room",
            text: "Several members of staff report humming in several voices on the second floor. The fans have been checked. They do hum, but not in a major key.",
            told: {
                "srv_chor_1/0": ["egon", "Wasn't me. There was no Miller there either."],
                "srv_chor_1/1": ["markus", "Nine people with folders came out of IT looking as if they'd been to a funeral. What do you do up there?"],
                "srv_chor_1/2": ["kevin", "the hold music sings now. i dont hang up on purpose"]
            }
        },
        ideas: {
            from: "Office of the Chief Executive", head: "Suggestion Box: Overwhelming Response",
            text: "Forty-one submissions have been received in the new suggestion box. They are being digitised and then submitted on paper. In future please hand in shopping lists separately.",
            told: {
                "sq_ideen_1/0": ["elster", "Three ideas have reached management. I have calculated the difference."],
                "sq_ideen_1/1": ["wichtig", "Somebody writes that IT needs a second man. The handwriting is that of a child. Touching."],
                "sq_ideen_1/2": ["wichtig", "One of the suggestions is a balloon. It has my hair."]
            }
        },
        vibes: {
            from: "Data Protection", head: "Note on Groups in Messaging Services",
            text: "Before sending, please check which group you are in. The group 'Team Vibes' has thirty-four members. The persons concerned are reading along.",
            told: {
                "sq_gruppe_1/res_humor": ["markus", "I sent an iron. As a picture. It was meant kindly."],
                "sq_gruppe_1/res_grau": ["chantal", "Asking for a friend: can you see whether somebody has read something if they say NOTHING about it?? 🙈"],
                "sq_gruppe_1/res_screenshot": ["gabi", "I'm saying nothing at all. I had written 'May I?', and nobody said no."]
            }
        },
        mother: {
            from: "Office of the Chief Executive", head: "Private Calls via the Switchboard",
            text: "With immediate effect, private calls for management will no longer be put through to meetings in progress. The rule applies to all mothers equally.",
            told: {
                "call_mutter_1/0": ["markus", "'Poppet, you sound as if you have a cold.' On SPEAKERPHONE. During the quarterly figures. I bit the table."],
                "call_mutter_1/1": ["gabi", "She rang again, just to say that the grandson is the right way up again. The one from Computing is so patient, she says."],
                "call_mutter_1/2": ["elster", "For an hour an elderly lady could be heard from IT, talking about a cellar with a letterhead. It was very interesting."],
                "call_mutter_1/3": ["kevin", "we talk on thursdays now"]
            }
        },
        payroll: {
            from: "Data Protection", head: "Recall of a Circular Email",
            text: "A file distributed by mistake today is void. Should you have opened it, please forget columns C to H.",
            say: [["markus", "What was in column H?"]],
            told: {
                "call_fehler_1/0": ["gabi", "Miller looked at me in such a way in the corridor today. As if I had an amount on my forehead."],
                "call_fehler_1/1": ["halgerd", "Eighty-three mailboxes cleaned. In one of them it had already been read. I shall not give the number. It is sixty-one."],
                "call_fehler_1/2": ["elster", "I wrote the recall myself. The report as well. In triplicate."]
            }
        },
        sweep: {
            from: "Compliance", head: "No Gambling on Company Premises",
            text: "We would point out that betting on the availability of our systems is prohibited. The current odds on 'this week' are, incidentally, no longer attractive.",
            told: {
                "lunch_tipp_1/0": ["markus", "The envelope is GONE. Eighty-five euros. My entire team building."],
                "lunch_tipp_1/1": ["markus", "Miller put five euros on 'never'. Since then fourteen people have been looking at him like a vase at the edge of a table."],
                "lunch_tipp_1/2": ["chantal", "Why is Miller looking at me like that 😅 I just had a FEELING about today."]
            }
        },
        offer: {
            from: "HR", head: "Staff Retention: We Remain in Dialogue",
            text: "A competitor has expressed interest in one of our young talents. We welcome this as confirmation of our training. A company phone cannot be promised at present.",
            say: [["egon", "The boy can hand you a screwdriver. Not easy to find."]],
            told: {
                "lunch_angebot_1/0": ["kevin", "miller only asked about the NUMBER and then drank a lot of water"],
                "lunch_angebot_1/1": ["gabi", "Kevin ate his pudding with a straight back today. Something is up."],
                "lunch_angebot_1/2": ["gabi", "Miller said 'Stay'. Out loud. In the canteen. I only passed it on."]
            }
        }
    }
};
