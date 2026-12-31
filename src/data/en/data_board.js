/**
 * The community board (8.2): its papers.
 *
 * Which note hangs when is decided in engine/board.js by id: `HUNG` ties the
 * reactions to a scene and its answer, `OWN` names Miller's own notes, `LISTS`
 * the sheets with an empty line, `SAGAS` the quarrels that grow over a week,
 * `SLIPS` the notes with slips to tear off. Whatever is on none of these lists
 * is a general note and hangs on some days of a run.
 *
 * `kind` picks the layout in components/board/Paper.svelte:
 *   note      pin, heading, text, signature (the workhorse, and the default)
 *   quote     a letter from a customer
 *   official  letterhead, optional bullet list, footer
 *   tearoff   an ad with slips to tear off: `tabs`, `torn` is what he did,
 *             and its one reply comes when he has torn one
 *   press     a newspaper clipping with a stamped remark
 *   alert     a warning with a coloured edge
 *   list      a sheet with names and an empty line: `opts` are three ways to
 *             fill it, `line` what then stands there, `after` who minds
 *   own       a note of Miller's: `t` is what the choice is called
 *
 * `tone` is the paper (components/board/tones.js), `pic` a drawing of
 * assets/img/motifs, `scrawl` what somebody has written across it, `replies`
 * what is taped over it, each [text, signature]. How many of them are up is
 * the board's business: a colleague's note has its answers from the late
 * morning on, a quarrel one more every day.
 *
 * Nothing here is read aloud. The fields carry <strong>, <em> and <br>; they
 * are authored here and never player input.
 */
export const board = [

    // ---------- Everyday life at GlobalCorp ----------
    {
        id: "board_gala_rumour", tone: "pink",
        title: "A question for the room",
        body: "Has any of you actually ever been to this <strong>Synergy Gala</strong>? <br>Four years I have worked here and I have never seen an invitation. Word is not everybody gets one. <br>Word is you have to earn it. Off whom, exactly?",
        sign: "- (no name)"
    },
    {
        id: "board_yoghurt", tone: "yellow", pic: "sandwich",
        title: "To the yoghurt thief!!!",
        body: "Whoever took my <strong>Bi-Fi Roll</strong> out of the fridge: <br>I have hacked the canteen's security cameras. I know you wear red trainers. <br>Put it back. You have 24h.",
        sign: "- Kevin (IT)",
        replies: [["Dear Kevin,<br>1. That was not a Bi-Fi, that was an experiment belonging to the biology department (mould culture 'Delta-9').<br>2. If you have eaten it, you should be seeing a doctor as a matter of urgency rather than writing threatening letters.", "Best wishes, Dr Brinkmann"]]
    },
    {
        id: "board_quantum", kind: "quote", tone: "yellow",
        title: "Subj: Project 'Quantum Cloud'",
        body: "'Dear Sales Team,<br>many thanks for the implementation of the \"AI-driven real-time database\".<br><br>We do not in fact know why it looks like an Excel spreadsheet from 1998, or why one of your staff has to key data in by hand every morning, but the performance is impressive!<br>Happy to work with you again!'",
        sign: "- MegaCorp Industries CEO"
    },
    {
        id: "board_sleep", kind: "official", tone: "white", pic: "sleep",
        dept: "HR Management",
        title: "Initiative: 'Work-Life Integration'",
        body: "In order to reduce stress, we are introducing the 'sleep-at-your-desk' concept. <br><strong>The rules:</strong>",
        items: ["Three minutes per eye, maximum.", "The mouse must be moved throughout (use your reflexes).", "Dreaming about the competition is prohibited (breach of NDA)."],
        foot: "'He who sleeps commits no sin. But he does no work either. So you had better sin.' - Dr Wichtig"
    },
    {
        id: "board_shredder", kind: "tearoff", tone: "white", pic: "shredder",
        title: "Free to a good home", sub: "Shredder 'ShredMaster 3000'",
        body: "Technically it still works, but the blades are blunt. <br>It does not cut the paper, it merely <strong>chews</strong> it. The documents come back out warm, damp and in a lump.<br>It also makes noises that sound as though it were quietly weeping.",
        note: "To be given away only to tinkerers or exorcists. I cannot take it emotionally any more.",
        tabs: ["Take it!", "Free", "Please", "Help", "Dare"],
        torn: "You tear off a slip. Not because you want the thing. Somebody ought to have shown an interest once, that is all.",
        replies: [["One slip is missing!! I have already put it outside your door. It is looking forward to you. You will hear it as you come closer.", "- Accounts, first floor"]]
    },
    {
        id: "board_paperless", kind: "press", tone: "grey",
        title: "Weser-Kurier (Archive 1998)",
        sub: "'GlobalCorp promises: the paperless office is coming!'",
        body: "Visionary founder Dr Wichtig declared today that printers will soon be found only in museums. 'We are going all in on floppy disks and thought transference,' said the CEO at the opening of the new headquarters out on the moor.",
        stamp: "Aged well. - Kevin"
    },
    {
        id: "board_biohazard", kind: "alert", tone: "red", pic: "fridge",
        title: "Security Warning, Level Red",
        sub: "Subj: Biological hazard in fridge 2",
        body: "Following the 'Bi-Fi incident', the kitchenette on the second floor is a <strong>restricted zone</strong> until further notice. A team in protective suits is on its way.<br><br>Please breathe only shallowly in the corridor.",
        sign: "- Facilities Management (Egon)"
    },
    {
        id: "board_parking", tone: "yellow", pic: "parking",
        title: "Parking space 14",
        body: "To the colleague with the silver estate: parking space 14 is <strong>my</strong> parking space. It has been for eleven years. There is no sign, because there does not need to be one.<br>The building knows that. Now you know it too.",
        sign: "- A colleague from the third floor",
        replies: [["There is no sign because parking space 14 is a <strong>disabled parking space</strong>. It has been for four years. We have written to you twice.", "Kind regards, Facilities Management"]]
    },
    {
        id: "board_band", tone: "lilac", pic: "music",
        title: "Band practice: we want you",
        body: "The company band <strong>'The Cost Centres'</strong> is looking for a bass player. We rehearse on Thursdays in storeroom K3.<br>No experience necessary. Frankly none of us has any. You can hear that.",
        sign: "- Ronny (Sales)",
        scrawl: "On the second floor too. Regards, second floor"
    },
    {
        id: "board_plant", tone: "green", pic: "plant",
        title: "Wanted: plant guardian",
        body: "The ficus in the corridor on the second floor needs somebody from Monday. I am retiring.<br>His name is Hubert. He does not care for direct sunlight, nor for people who talk about him while he is listening.",
        sign: "- Ms Kowalski (37 years at GlobalCorp)"
    },
    {
        id: "board_printer_poem", tone: "white",
        title: "Ode to the printer on the third floor",
        body: "<em>You stand there, grey and making no sound,<br>I sent my document to you.<br>That was in May. It is autumn now.<br>I have given up on hope.</em><br><br>Whoever repairs the printer gets a cake. I mean that seriously.",
        sign: "- Anonymous (second floor, you know the one)",
        scrawl: "What sort of cake? - Egon"
    },
    {
        id: "board_lost_mug", tone: "blue", pic: "mug",
        title: "Missing: mug",
        body: "White mug, printed <strong>World's Okayest Employee</strong>, small crack on the handle.<br>Last seen on Tuesday in the dishwasher. The dishwasher denies everything.<br>No questions, no charges. I simply want it back.",
        sign: "- Accounts, first floor"
    },
    {
        id: "board_ergonomics", kind: "official", tone: "white", pic: "chair",
        dept: "Health and Safety",
        title: "New Seating Posture Policy",
        body: "Following the inspection by the external assessor, the following apply with immediate effect:",
        items: ["The back forms an angle of exactly 100 degrees with the thigh.", "Both feet rest flat on the floor (this also applies during video calls).", "The screen stands one arm's length away. Your arm's length, not the assessor's."],
        foot: "Breaches will not be penalised, but they will be noted. - Health and Safety"
    },
    {
        id: "board_chair", kind: "tearoff", tone: "cream", pic: "chair",
        title: "Free to a good home", sub: "Office chair, height-adjustable (allegedly)",
        body: "The chair sinks slowly while you are sitting on it. After about forty minutes you are sitting at knee height and looking up at the screen.<br>You get used to it. You get used to everything.",
        note: "Collection with a second person only. It is heavier than it looks.",
        tabs: ["Yes", "Why not", "Emergency", "Whatever", "No"],
        torn: "You tear off a slip. On the back is a telephone number, one digit short.",
        replies: [["Thank you for your interest. It went to two colleagues on trial today. Both are still sitting. We can hear them calling.", "- Customer Care, third floor"]]
    },
    {
        id: "board_press_moor", kind: "press", tone: "grey",
        title: "Regional-Anzeiger (Archive 2009)",
        sub: "'GlobalCorp opens the region's most modern data centre'",
        body: "The server room has been 'laid out to be future-proof for decades to come', Management stressed at the opening. Particular pride was expressed at the 'generous air conditioning'.",
        stamp: "Rack 3 sounds different. - IT"
    },
    {
        id: "board_survey", kind: "official", tone: "white", pic: "chart",
        dept: "Corporate Development",
        title: "Result of the Staff Survey",
        body: "Thank you for taking part. The key findings:",
        items: ["94% would like more appreciation.", "91% would like fewer meetings.", "We have accordingly introduced a meeting about appreciation."],
        foot: "The survey will be repeated next quarter. - Corporate Development"
    },
    {
        id: "board_microwave", kind: "alert", tone: "red", pic: "microwave",
        title: "Final Warning: Microwave",
        sub: "Subj: Fish",
        body: "There was an announcement. There was a second announcement. There was an all-staff email with a read receipt.<br>Whoever heated <strong>salmon</strong> at 12:40 on Tuesday knows who is meant.",
        sign: "- The entire second floor",
        replies: [["It was trout.", "- B."]]
    },
    {
        id: "board_carpool", tone: "yellow", pic: "car",
        title: "Car share from Bremen-Nord",
        body: "Still looking for two passengers. Departure 07:10.<br><strong>Conditions:</strong> no radio, no conversation before 08:00, no discussion of the route.<br>Otherwise a very pleasant atmosphere.",
        sign: "- H. Bergmann (Financial Control)"
    },
    {
        id: "board_language", kind: "official", tone: "white", pic: "shout",
        dept: "Internal Communications",
        title: "Language Guide, Version 4",
        body: "To sharpen our shared communication culture we are replacing, with immediate effect:",
        items: ["'problem' with 'challenge'", "'mistake' with 'learning curve'", "'we have no budget' with 'we are prioritising differently'"],
        foot: "The guide is binding. Queries are a challenge. - Internal Communications"
    },
    {
        id: "board_found_key", tone: "yellow", pic: "key",
        title: "Found: one key",
        body: "Small, silver, was lying outside the lift. It fits no lock in the building. <strong>I tried them all. There are 212.</strong>",
        sign: "- Egon",
        replies: [["That is my bicycle key.", "- Torben (Financial Control)"], ["The bicycle's been down here with me since April. The tyre's flat. It's waiting.", "- Egon"]]
    },
    {
        id: "board_quiet", tone: "white",
        title: "Quiet, please",
        body: "People are working here.",
        sign: "- Third floor",
        replies: [["Where?", "- First floor"]]
    },
    {
        id: "board_cactus", tone: "green",
        title: "To whoever is watering the cactus",
        body: "The cactus beside the copier is made of <strong>plastic</strong>. I have now emptied it three times. Last time something was swimming in it.",
        sign: "- Ms Kirchner (Order Processing)",
        replies: [["It looked thirsty.", ""]]
    },
    {
        id: "board_door_button", tone: "blue", pic: "elevator",
        title: "The 'Close doors' button",
        body: "The 'Close doors' button in the lift hasn't been connected since they put it in. I only mention it because somebody pressed it forty times today. <br>The door shuts by itself. <strong>It's waiting for you to stop.</strong>",
        sign: "- Egon"
    },
    {
        id: "board_guest_wifi", tone: "white", pic: "wifi",
        title: "Guest Wi-Fi",
        body: "For the password, please ask Reception. Reception asks IT. IT asks who wants to know.",
        sign: "- Gabi (Reception)",
        scrawl: "I have been waiting since March. - a guest"
    },
    {
        id: "board_collection", tone: "pink", pic: "piggy",
        title: "Birthday card for Sabine",
        body: "41 people have signed it and twelve have put something in the envelope. In one case it was a <strong>bottle deposit slip</strong>. <br>The card has turned out beautifully. It comes with a bar of soap.",
        sign: "- Ms Kirchner"
    },
    {
        id: "board_silence_room", kind: "official", tone: "white", pic: "calendar",
        dept: "Room Planning",
        title: "Bookings, Room of Silence",
        body: "With immediate effect, the Room of Silence is hosting the <strong>Room of Silence Working Group</strong>.",
        items: ["Monday to Thursday, all day.", "Friday: debriefing.", "Anybody needing silence should use the copier room."],
        foot: "The door stays open, so that people can hear how quiet it is. - Room Planning"
    },
    {
        id: "board_back_course", kind: "official", tone: "white", pic: "dumbbell",
        dept: "Workplace Health",
        title: "Back Class Cancelled",
        body: "The instructor has done her back in. We wish her a speedy recovery and recommend in the meantime:",
        items: ["Sit up straight.", "Stand up straight.", "Admit straight out that you never did the exercises."],
        foot: "The course fee will be refunded in resistance bands. - Workplace Health"
    },
    {
        id: "board_english", kind: "tearoff", tone: "blue", pic: "globe",
        title: "German for Meetings", sub: "Fluent in five words",
        body: "I spent two years at our branch in Bielefeld and this one sentence was all I ever needed there. I am passing it on, <strong>one word per person</strong>. Together you will be unbeatable.",
        note: "Please sit in the right order in the meeting.",
        tabs: ["Das", "nehmen", "wir", "mal", "mit."],
        torn: "You tear off your word and pocket it. On its own it sounds like nothing much. In the next meeting you will be waiting for your cue.",
        replies: [["All five words are taken now. We tried the sentence out in the budget round today. The budget has been postponed.", "- Project Office"]]
    },
    {
        id: "board_desk", kind: "tearoff", tone: "cream", pic: "desk",
        title: "New tenant wanted", sub: "Desk, window side, third floor",
        body: "Quiet location, view of parking space 14, occasional entertainment. I am moving to working from home, officially until Friday.<br><strong>Fixtures to be taken over:</strong> one pot plant, one cable with no device, one drawer that has stuck ever since something was put in it.",
        note: "No agents. No project managers.",
        tabs: ["Window!", "View", "Quiet", "Plant", "Drawer"],
        torn: "You tear off a slip and imagine a window for a moment. Then it occurs to you that somebody has to listen to the servers.",
        replies: [["Today's viewing went very well. Fourteen applicants. The desk did not survive it.", "- Third floor"]]
    },
    {
        id: "board_fax", kind: "tearoff", tone: "lilac", pic: "phone",
        title: "Fax Support Group", sub: "For sufferers and their families",
        body: "You have received a fax and do not know where to turn? You fax yourself, but only in the evenings? <br><strong>We do not judge.</strong> We confirm receipt.",
        note: "To register, please send a fax.",
        tabs: ["Me too", "Just once", "For Gran", "Beeeep", "Paper?"],
        torn: "You tear off a slip. It is printed on thermal paper and slowly turns black in your hand.",
        replies: [["Welcome! We have faxed you the date. Three times. Page 2 is still missing.", "- The Group"]]
    },
    {
        id: "board_lift_music", tone: "lilac", pic: "music",
        title: "Music in the Lift",
        body: "Who has switched off the music in the lift? Now you can hear what people are <strong>thinking</strong>.",
        sign: "- 3rd Floor",
        replies: [["There never was any music.", "- Egon"]]
    },
    {
        id: "board_silent_lunch", tone: "yellow", pic: "sandwich",
        title: "Lunch Group Seeks Members",
        body: "We meet every day at twelve to be silent together. One seat is free, ever since somebody said <strong>'Enjoy your meal'</strong> last week.",
        sign: "- The table by the window",
        replies: [["How do I sign up?", "- Order Processing"], ["A nod will do.", "- The table by the window"]]
    },
    {
        id: "board_stairs_light", kind: "official", tone: "white", pic: "bulb",
        dept: "Facility Management",
        title: "Lighting in the Stairwell",
        body: "The light in the stairwell responds to movement. Whoever stops will be standing in the dark. This is <strong>not a fault</strong> but an incentive.",
        foot: "If you have been standing there for some time: please wave."
    },
    {
        id: "board_whiteboard", tone: "blue", pic: "chart",
        title: "Whiteboard in Room 1.14",
        body: "Who wrote on the whiteboard in Room 1.14 last week? We take it to be a <strong>strategy</strong> and have been working to it ever since.",
        sign: "- Project Office",
        replies: [["That is the shopping list for the barbecue.", "- Sales"], ["That explains phase 3 (charcoal).", "- Project Office"]]
    },
    {
        id: "board_third_chair", kind: "alert", tone: "red", pic: "chair",
        title: "Warning: Room 2.07", sub: "Re: third chair from the left",
        body: "The chair makes a noise when you sit down. It sounds as if it had been <strong>you</strong>. Please seat clients elsewhere.",
        sign: "- Customer Care"
    },
    {
        id: "board_bicycle", tone: "green", pic: "key",
        title: "To the Blue Lady's Bicycle",
        body: "You have been standing in the bike cellar for seven years. We have pumped you up and oiled your chain. <strong>The next move is yours.</strong>",
        sign: "- The Cycling Group"
    },
    {
        id: "board_speech", tone: "cream", pic: "sheet",
        title: "Found: a Speech",
        body: "It was in the copier, nine pages. It begins with <strong>'I'll keep this brief'</strong>. Can be collected at reception.",
        sign: "- Gabi (Reception)",
        replies: [["I always speak without notes.", "- Dr. Wichtig"], ["Page 4: 'I always speak without notes.'", "- Gabi"]]
    },
    {
        id: "board_the_data", tone: "pink", pic: "question",
        title: "A Quick Question of Language",
        body: "Is it 'the data is' or 'the data are'? We took a vote on the 1st floor. It stands at <strong>7 to 7</strong>, and two people are no longer speaking.",
        sign: "- Accounts, 1st Floor",
        replies: [["It is 'the figures are'.", "- Petzold (QA)"], ["That doesn't help any more.", "- Accounts"]]
    },

    // ---------- More of everyday life ----------
    {
        id: "board_ladder", tone: "yellow", pic: "tools",
        title: "To whoever has my ladder",
        body: "The ladder's gone. I'm on the canopy. <br>I threw this note down, <strong>please pin it up</strong>.",
        sign: "- Egon",
        replies: [["Which canopy?", "- Gabi (Reception)"], ["Look up.", "- Egon"]]
    },
    {
        id: "board_teeth", tone: "blue",
        title: "Found: a set of dentures",
        body: "In Conference Room B, next to the biscuits. Would the owner please come forward. <strong>There is no need to say anything.</strong>",
        sign: "- Gabi (Reception)",
        replies: [["Thothe are mine.", "- Fourth floor"]]
    },
    {
        id: "board_pen_chain", tone: "white", pic: "pen",
        title: "The pen on the chain",
        body: "At Reception there used to be a pen on a chain, so that it wouldn't go missing. The pen is still there. <strong>The chain is gone.</strong>",
        sign: "- Gabi",
        replies: [["I needed a chain.", "- (no name)"]]
    },
    {
        id: "board_headlights", tone: "yellow", pic: "car",
        title: "Blue estate car, lights on",
        body: "The lights have been on since yesterday on the blue estate car in space 31.",
        sign: "- Security",
        replies: [["Thanks, I've switched them off.", "- Ronny (Sales)"], ["That isn't my car.", "- also Ronny"], ["How did you get in?", "- Space 31"]]
    },
    {
        id: "board_revolving", kind: "press", tone: "grey", pic: "door",
        title: "Weser-Kurier (Archive 2003)",
        sub: "'Modern revolving door ceremonially opened'",
        body: "The mayor was the first to pass through GlobalCorp's new revolving door. According to the fire brigade, he was also the second to the ninth.",
        stamp: "It's been sticking ever since. - Egon"
    },
    {
        id: "board_cheesecake", tone: "cream", pic: "cake",
        title: "Recipe: my cheesecake",
        body: "Since so many of you have asked: four eggs, some sugar, 500 grams of quark. You will find the quark in the fridge, second shelf, <strong>where it says 'Meyer'</strong>.",
        sign: "- R. Sonntag (Accounts)",
        replies: [["So THAT'S where it went.", "- Ms Meyer"], ["Was it good?", "- R. Sonntag"], ["Yes.", "- Ms Meyer"]]
    },
    {
        id: "board_haircut", kind: "tearoff", tone: "green", pic: "scissors",
        title: "Haircuts in the lunch break", sub: "Behind the copier, third floor",
        body: "I'm still learning, so it costs nothing. So far every customer has been <strong>speechless</strong>.",
        note: "Please bring a hat. For afterwards.",
        tabs: ["Just a trim", "Surprise me", "Shorter left", "Like before", "Beard?"],
        torn: "You tear off a slip. It has been cut crooked.",
        replies: [["Thank you for your trust! It takes ten minutes and grows back in eight weeks.", "- the barber"]]
    },
    {
        id: "board_crossword", tone: "white", pic: "question",
        title: "Crossword in the break room",
        body: "Who is filling that in with a <strong>ballpoint pen</strong>? 7 across, 'tropical fruit, five letters'. It now says RONNY.",
        sign: "- H. Wuttke (Accounts)",
        replies: [["Fits, doesn't it.", "- Ronny (Sales)"]]
    },
    {
        id: "board_same_to_you", tone: "pink", pic: "elevator",
        title: "An apology",
        body: "Dear colleague from the lift, you said: 'Fourth floor, please.' I said: '<strong>Thanks, you too.</strong>' <br>I have been thinking about it for eleven days.",
        sign: "- J.",
        replies: [["I thought it was nice.", "- Fourth floor"]]
    },
    {
        id: "board_stools", kind: "official", tone: "white", pic: "chair",
        dept: "Health and Safety",
        title: "Swivel Chairs Are Not Ladders",
        body: "Standing on swivel chairs is prohibited. For the avoidance of doubt:",
        items: ["This also applies to 'just for a second'.", "This also applies if somebody is holding it.", "This also applies to Mr Petzold, who wanted to check whether it was dangerous."],
        foot: "Mr Petzold is fine. It is dangerous. - Health and Safety"
    },
    {
        id: "board_wet_paint", kind: "alert", tone: "red",
        title: "Caution, wet paint",
        sub: "Wall on the first floor, opposite the copier",
        body: "Please <strong>do not touch</strong>.",
        sign: "- Egon",
        replies: [["True.", "- Ronny (Sales)"], ["True.", "- Björn (Marketing)"], ["Stop it.", "- Egon"]]
    },
    {
        id: "board_bet", tone: "green", pic: "clock",
        title: "A bet on the staff meeting",
        body: "How long will the boss talk? Stake: one biscuit. The highest guess so far is <strong>three hours</strong>.",
        sign: "- First floor",
        replies: [["Two biscuits on three hours ten.", "- Dr Wichtig"], ["Does that count?", "- First floor"]]
    },
    {
        id: "board_walkies", kind: "tearoff", tone: "cream", pic: "dog",
        title: "Dog walk without a dog", sub: "Lunchtime, once round the block",
        body: "My dachshund has retired and lives with my sister now. <strong>I still do the round.</strong> Anybody who likes may come along.",
        note: "Lead available. Not compulsory.",
        tabs: ["Count me in", "Only if sunny", "I'll throw", "I'll fetch", "Woof"],
        torn: "You tear off a slip. There is a dog hair stuck to the back.",
        replies: [["Lovely to have you with us! We stop briefly at every lamp post. You see so much more.", "- H. Bergmann (Financial Control)"]]
    },
    {
        id: "board_typewriter", kind: "quote", tone: "grey",
        title: "Typ writ r for sal ",
        body: "Works p&nbsp;rf&nbsp;ctly, &nbsp;xc&nbsp;pt for on&nbsp; l&nbsp;tt&nbsp;r. <strong>Pric&nbsp; is n&nbsp;gotiabl&nbsp;.</strong>",
        sign: "- P t r W b r, Archiv ",
        replies: [["Which letter?", "- Third floor"], ["Th  fifth on .", "- P t r W b r"]]
    },
    {
        id: "board_robot", tone: "yellow", pic: "robot",
        title: "Lost: robot vacuum cleaner",
        body: "Round, grey, answers to no name. Last seen at the lift, <strong>as the doors opened</strong>. It is friendly but bumps into things.",
        sign: "- Second floor",
        replies: [["It was with us. Looked under all the desks and moved on.", "- Fourth floor"], ["It's up here at the terrace door, looking out.", "- Fifth floor"]]
    },
    {
        id: "board_manfred", tone: "lilac",
        title: "My last day",
        body: "Dear colleagues, after 22 years I am saying goodbye. There is sparkling wine in the break room.",
        sign: "- Manfred (third floor)",
        replies: [["Who is Manfred?", "- Third floor"], ["The one who always bought the milk.", "- Gabi"], ["Oh no.", "- Third floor"]]
    },
    {
        id: "board_cleaning", tone: "white", pic: "note",
        title: "To the cleaners",
        body: "Please don't throw away the note on my desk. <strong>It is important.</strong>",
        sign: "- Project Office, window seat",
        replies: [["There were two. One is gone. It said: 'Please throw everything away.'", "- Your cleaners"]]
    },
    {
        id: "board_accident", kind: "official", tone: "green", pic: "firstaid",
        dept: "Health and Safety",
        title: "Days Without an Accident: 41",
        body: "We are proud of this number and have given it a sign of its own. It hangs over the door to the canteen.",
        replies: [["It fell on my foot.", "- Petzold (Quality Assurance)"], ["Days without an accident: 0", "- Health and Safety"]]
    },
    {
        id: "board_teabag", tone: "green", pic: "mug",
        title: "Tea bags",
        body: "Somebody here uses tea bags twice and then hangs them <strong>back in the box</strong>. I caught one today. It tasted of warm water and another life.",
        sign: "- Ms Özdemir (Project Office)",
        replies: [["Three times.", "- E. Elster (Accounts)"]]
    },
    {
        id: "board_font", tone: "blue", pic: "printer",
        title: "Who was that?",
        body: "Since this morning our payment reminders have been going out in <strong>Comic Sans</strong>. Twelve have already reached customers.",
        sign: "- R. Sonntag (Accounts)",
        replies: [["Eleven paid at once.", "- E. Elster"], ["And the twelfth?", "- Fourth floor"], ["Drew us a picture.", "- E. Elster"]]
    },
    {
        id: "board_quince", tone: "yellow", pic: "fruit",
        title: "Free to a good home: quince jelly",
        body: "64 jars. There are always some on the window sill, third floor. <strong>My mother-in-law has rung again.</strong> There will be more.",
        sign: "- Ms Kirchner",
        replies: [["What do you do with it?", "- First floor"], ["Give it to somebody else.", "- Ms Kirchner"]]
    },
    {
        id: "board_finnish", tone: "blue", pic: "book",
        title: "Looking for somebody who speaks Finnish",
        body: "The manual for the new telephone is here. By now I can say 'receiver', 'please' and '<strong>caution, hot</strong>'.",
        sign: "- Gabi (Reception)",
        replies: [["Hot?", "- Egon"], ["Page 4. With a drawing.", "- Gabi"]]
    },
    {
        id: "board_noon_person", kind: "quote", tone: "lilac",
        title: "Quote of the week",
        body: "'I'm not a morning person. I'm not an evening person either. <strong>There's a small window around noon.</strong>'",
        sign: "- Björn (Marketing), asked when he has time"
    },
    {
        id: "board_night_shift", tone: "grey", pic: "moon",
        title: "To whoever sits at my desk at night",
        body: "In the morning my chair is always adjusted <strong>better</strong> than it was the evening before. How do you do it?",
        sign: "- Ms Plomp (Customer Care)",
        replies: [["The wheel on the left under the seat, half a turn. Your chocolates have run out, by the way.", "- Security"]]
    },
    {
        id: "board_inventor", tone: "white", pic: "bulb",
        title: "Looking for partners",
        body: "I have invented something that keeps cables tidy. Unfortunately it is itself <strong>a cable</strong>.",
        sign: "- Torben (Financial Control)",
        replies: [["invented that too. mine's longer", "- kevin"], ["Mine's made of wire and it's called wire.", "- Egon"]]
    },
    {
        id: "board_compliments", kind: "tearoff", tone: "pink", pic: "heart",
        title: "Compliments to take away", sub: "One per person, please",
        body: "All of them are sincere. <strong>It just doesn't say who they are for.</strong>",
        note: "Will be refilled as required.",
        tabs: ["Nice writing", "Quiet on the phone", "Smells of cake", "Stands well", "Was missed"],
        torn: "You tear one off, read it twice, fold it up small and put it in your shirt pocket.",
        replies: [["Who took 'Stands well'? That was mine!", "- Bernd (Sales)"]]
    },
    {
        id: "board_bell", tone: "yellow", pic: "shout",
        title: "The bell at Reception",
        body: "Please ring only <strong>once</strong>. I sit right behind it. I can see you.",
        sign: "- Gabi",
        replies: [["Ding.", "- Björn (Marketing)"]]
    },
    {
        id: "board_time_course", kind: "official", tone: "white", pic: "calendar",
        dept: "Staff Training",
        title: "Lecture Series 'Time Management'",
        body: "Please note the following changes:",
        items: ["Part 1 is postponed, the speaker is running late.", "Part 2 will therefore take place before part 1.", "Part 3 was yesterday."],
        foot: "Anybody who attended part 3 is asked to tell us how it was. - Staff Training"
    },
    {
        id: "board_tie", tone: "blue", pic: "shredder",
        title: "Found: half a tie",
        body: "Was stuck in the shredder, first floor. Dark blue with stripes. <strong>The stripes were presumably wider before.</strong>",
        sign: "- R. Sonntag",
        replies: [["Mine! I had been wondering why everybody was looking at me like that.", "- Jürgen (Sales)"]]
    },
    {
        id: "board_fractions", kind: "tearoff", tone: "white", pic: "chart",
        title: "Fractions for adults", sub: "Discreet, in small groups",
        body: "Three quarters of our participants are very satisfied. <strong>The other half are coming again.</strong>",
        note: "Please tear off your share.",
        tabs: ["1/5", "1/5", "1/5", "1/5", "2/5"],
        torn: "You tear off a slip. On the back it says: 'If you noticed something, you don't need the course.'",
        replies: [["I didn't notice anything. When do we start?", "- Markus (Sales)"]]
    },
    {
        id: "board_open_door", tone: "cream", pic: "door",
        title: "My door is always open",
        body: "Just drop in.",
        sign: "- Dr Wichtig",
        replies: [["There's another door in front of it.", "- First floor"], ["And in front of that a lift that doesn't stop up there.", "- Second floor"], ["Precisely. Behind all that it is open.", "- Dr Wichtig"]]
    },
    {
        id: "board_kind_soul", tone: "pink", pic: "mug",
        title: "To the kind person with the coffee",
        body: "For two years there has been a coffee on my desk every morning. <strong>I don't drink coffee.</strong> I water the plant with it. It no longer sleeps.",
        sign: "- Petzold (Quality Assurance)",
        replies: [["That was always for me.", "- Ms Özdemir, next desk along"]]
    },
    {
        id: "board_computer", kind: "press", tone: "grey", pic: "screen",
        title: "Weser-Kurier (Archive 1987)",
        sub: "'Long-established firm buys computer'",
        body: "'This is a one-off purchase,' the director explained. 'After that we'll have one and won't need another.'",
        stamp: "It is still running. Nobody knows what it does. - IT"
    },
    {
        id: "board_twins", tone: "lilac", pic: "heart",
        title: "Congratulations!",
        body: "We hear that Ms Kirchner is expecting <strong>two</strong>. All the best for this exciting time!",
        sign: "- Your fourth floor",
        replies: [["I am expecting two chairs.", "- Ms Kirchner"], ["Do they have names yet?", "- Fourth floor"]]
    },
    {
        id: "board_canteen_hours", kind: "official", tone: "cream", pic: "pot",
        dept: "Canteen",
        title: "Our New Opening Hours",
        items: ["11.30: hot food.", "13.00: food.", "14.00: you can try."],
        body: "We have made the day easier to follow for you:",
        foot: "The salad is open all day. - Canteen"
    },
    {
        id: "board_fire_test", kind: "alert", tone: "red", pic: "fire",
        title: "Test alarm",
        sub: "Soon, unannounced",
        body: "We are testing the siren. Please remain seated. <br>Should there be a <strong>real</strong> fire at the same time, we will shout that as well.",
        sign: "- Fire Safety"
    },
    {
        id: "board_password_dog", tone: "white", pic: "lock",
        title: "Name wanted for a puppy",
        body: "We have a little dog now! He needs a name with at least eight characters, a number and a special character. <strong>I want to use it everywhere afterwards.</strong>",
        sign: "- Bernd (Sales)",
        replies: [["'Rover123!' has already been taken four times in this building.", "- H.A.L.G.E.R.D."]]
    },
    {
        id: "board_long_corridor", tone: "green", pic: "compass",
        title: "The way to the archive",
        body: "Left at the copier, past the plant, then straight on all the way. <strong>If you see this note a second time, something went wrong.</strong>",
        sign: "- First floor",
        replies: [["Fourth time.", "- Lena (intern)"], ["I'll take her there.", "- Egon"]]
    },

    // ---------- Because of him: engine/board.js, HUNG ----------
    // The kitchen
    {
        id: "board_vinegar", tone: "cream", pic: "mug",
        title: "Who 'optimised' the coffee?",
        body: "Recently the coffee has begun to taste of <strong>salad</strong>. Not of bad coffee. Of salad.<br>We are not investigating, we simply want it to stop.",
        sign: "- The entire second floor"
    },
    {
        id: "board_instant", tone: "white", pic: "mug",
        title: "Coffee for sale",
        body: "Instant, hot, available at once. <strong>50 cents</strong> a cup, every tenth one free.<br>Kettle standing ready. Cash only. No refunds.",
        sign: "- K. (apprentice office, back right)"
    },
    {
        id: "board_dancer", tone: "pink", pic: "play",
        title: "The dancer from Investor Day",
        body: "We have now watched the video eleven times. <strong>Please come forward.</strong> There are four of us, we rehearse on Wednesdays once the books are closed, and we have never had anybody who can do it backwards.",
        sign: "- The Accounts Dance Group",
        replies: [["He can do it forwards too. I saw him when he ran away.", "- Gabi"]]
    },
    {
        id: "board_sprinkles", tone: "white", pic: "camera",
        title: "To the gentleman with the doughnut",
        body: "I am not angry with you. I am freelance. I write an invoice, and on the invoice it says: <strong>lens cleaning, sprinkles, assorted.</strong>",
        sign: "- Camera 2"
    },
    {
        id: "board_beans", tone: "yellow", pic: "beans",
        title: "There were beans in it today",
        body: "Just like that. We have asked all over the floor, and nobody will admit to it. <strong>Mr Petzold has taken a sample as a precaution.</strong>",
        sign: "- Second floor",
        replies: [["Finding: coffee.", "- Petzold (Quality Assurance)"]]
    },
    {
        id: "board_kick", tone: "white", pic: "shoe",
        title: "Footprint on the coffee machine",
        body: "Bottom right, 'hiking' tread, estimated size 9. The angle suggests somebody who had <strong>been waiting a long time</strong>. I have traced it. It is a lovely print.",
        sign: "- Petzold (Quality Assurance)"
    },
    {
        id: "board_milk_gone", tone: "blue", pic: "milk",
        title: "Regarding the milk",
        body: "The long-life milk is finished. All of it is in <strong>one</strong> cup. It was fruit tea. We watched, and nobody said a word. We are now working through it together.",
        sign: "- Order Processing, third floor"
    },
    {
        id: "board_milk_floor", tone: "cream", pic: "milk",
        title: "Milk on the floor",
        body: "Nineteen years I've been mopping this place. Coffee, soup, an aquarium once. <strong>Milk with an announcement</strong> I hadn't had yet. <br>That was a loud sentence, Miller. They heard it down in the basement.",
        sign: "- Egon"
    },
    {
        id: "board_table_fixed", tone: "white",
        title: "The standing table",
        body: "It can no longer be moved. Nor can it be lifted. We only wanted to vacuum underneath it. <strong>We now vacuum around it, presumably for ever.</strong>",
        sign: "- The cleaners"
    },
    {
        id: "board_coaster", tone: "cream",
        title: "Wanted: beer mat",
        body: "Beige, 'Gasthof zur Post', grease spot top left. It dates from the evening of my engagement and was only in the kitchenette to dry. <br>I hear it was under a table. <strong>I would like it back. I would not like to know how it got there.</strong>",
        sign: "- H. Bergmann (Financial Control)"
    },
    {
        id: "board_table_down", tone: "yellow", pic: "tools",
        title: "The table doesn't wobble any more",
        body: "Correct. It's lying down. <br>Whoever did the 'repair' here, come and see me. You're not in trouble. <strong>There are three legs left.</strong>",
        sign: "- Egon"
    },
    {
        id: "board_cake_all", tone: "pink", pic: "cake",
        title: "The cake",
        body: "It said 'Help yourselves'. <strong>Selves.</strong> Plural. <br>There were eight of us. We had already fetched plates.",
        sign: "- Second floor"
    },
    {
        id: "board_choc_gone", tone: "white", pic: "microwave",
        title: "On top of the microwave",
        body: "On top of the microwave there is a <strong>rectangular patch with no dust on it</strong>. Something was lying there. It was flat, it was expensive, and it passed us by. We are disappointed, chiefly in ourselves.",
        sign: "- Third floor"
    },
    {
        id: "board_choc_all", tone: "yellow", pic: "chocolate",
        title: "'For everybody?'",
        body: "The question mark unsettled us. We called a meeting, heard two arguments against and after forty minutes took a vote: <strong>yes, for everybody.</strong><br>By then it had gone.",
        sign: "- Order Processing, third floor"
    },
    {
        id: "board_pastrami", tone: "blue", pic: "sandwich",
        title: "My pastrami",
        body: "That sandwich had 38 grams of protein and a <strong>business case</strong>. Whoever has it, get in touch by 14:00. No drama. I only want to understand how you got past my note. It had three exclamation marks.",
        sign: "- Markus (Sales)"
    },
    {
        id: "board_bread", tone: "cream", pic: "sandwich",
        title: "Thanks",
        body: "There's a sandwich in the fridge with my name on it. I didn't bring one. <strong>I'll have it anyway.</strong> <br>Whoever it was: no gherkin next time.",
        sign: "- Egon"
    },
    {
        id: "board_fridge", tone: "white", pic: "fridge",
        title: "Fridge 'out of order'",
        body: "It's cold. The light works. It does everything a fridge does. Then I had a look at the back of the vegetable drawer. <strong>The sign stays.</strong>",
        sign: "- Egon"
    },
    {
        id: "board_feeding", kind: "alert", tone: "red", pic: "mould",
        title: "Please Do Not Feed",
        sub: "Subj: Yoghurt, back row",
        body: "Somebody is giving it <strong>sugar</strong>. It has doubled in size. As of today it is asking for jam.",
        sign: "- Kitchenette, second floor"
    },
    {
        id: "board_confession", tone: "white", pic: "spill",
        title: "About the coffee on the floor",
        body: "That was me. I was standing behind the door when the colleague was mopping and the boss came past. I heard what he said to him. <br><strong>I should have come out.</strong> Instead I stirred, very quietly.",
        sign: "- (no name)"
    },
    {
        id: "board_warning", tone: "yellow", pic: "warning",
        title: "About the warning sign",
        body: "'CAUTION: LETHAL' is well meant. It was, however, standing <strong>in</strong> the puddle. To read it, you had to go in.",
        sign: "- The colleague with the wet knee"
    },
    {
        id: "board_camera", kind: "official", tone: "white", pic: "webcam",
        dept: "Data Protection",
        title: "Camera above the Coffee Kitty",
        body: "The camera records persons not paying. Persons not paying are <strong>particularly worthy of protection</strong>. Until this has been clarified:",
        items: ["Payment only with written consent.", "Anybody not paying should please turn their back to the camera.", "The pig has a right to its own image."],
        foot: "Queries in a sealed envelope, please. - Data Protection"
    },
    {
        id: "board_piggy", tone: "pink", pic: "piggy",
        title: "The pig is jingling again",
        body: "Somebody has filled up the coffee kitty. Without a word. <br>I should like to say thank you. And I also have the kitty from the summer party here, the one from the running club, and one that nobody knows <strong>what it is for</strong>.",
        sign: "- Gabi (Reception)"
    },
    {
        id: "board_last_sip", kind: "official", tone: "white", pic: "pot",
        dept: "Accounts",
        title: "Residual Quantity in the Pot",
        body: "The remainder has been measured: <strong>14 millilitres.</strong> For context:",
        items: ["From 125 millilitres, a pot is considered full.", "Below that it is considered empty, and a fresh one is to be made.", "At 14 millilitres one speaks of intent."],
        foot: "The matter has been booked. So has the name. - E. Elster"
    },
    {
        id: "board_my_mug", tone: "blue", pic: "mug",
        title: "My mug",
        body: "White, company logo, thick rim. Yes, there are forty of those. <strong>Mine was the third from the left.</strong><br>I know who has it. He is holding it wrong.",
        sign: "- Ms Kirchner, third floor"
    },
    {
        id: "board_canapes", kind: "alert", tone: "red", pic: "tray",
        title: "After the Meeting",
        sub: "Subj: 14 salmon rolls",
        body: "The leftovers from the management buffet had already been allocated. They were to be lunch at the <strong>next</strong> meeting. <br>We are looking for a shirt with tartare sauce on it.",
        sign: "- Executive Office, fifth floor"
    },
    {
        id: "board_lift_dent", tone: "cream", pic: "elevator",
        title: "Lift",
        body: "The door's got a notch in it now. <strong>Flat blade, six millimetres.</strong> I've got one of those, but mine's still in the box. <br>I was on my way. I had half a sandwich left.",
        sign: "- Egon"
    },
    {
        id: "board_lift_lunch", tone: "cream", pic: "elevator",
        title: "To the two in the lift",
        body: "I did hurry. It was egg, you don't bolt egg.<br>The emergency call comes <strong>straight through to me</strong>, by the way. I heard everything, the bit about the Porsche as well.",
        sign: "- Egon"
    },
    {
        id: "board_lift_pitch", tone: "blue", pic: "elevator",
        title: "One lift, one customer, no exit",
        body: "Best conversation of the quarter today. He <strong>nodded</strong> the whole way through. I'm riding more often from now on. If you want in: I'll be getting on.",
        sign: "- Markus (Sales)",
        replies: [["The lift is free again. Everybody is on the stairs.", "- Gabi"]]
    },
    {
        id: "board_slapped", tone: "white", pic: "beans",
        title: "About the coffee machine",
        body: "Somebody hit it. As a team we are against violence. <strong>It worked.</strong> We are now unsure and request a workshop.",
        sign: "- Second floor"
    },
    {
        id: "board_queue", tone: "yellow", pic: "crowd",
        title: "In front of the 'Out of order' sign",
        body: "We have been standing here for twenty minutes. Nobody wants to be the first to drink <strong>tea</strong>.",
        sign: "- Several",
        replies: [["I had a tea. It was exactly as you imagine it.", "- (no name)"]]
    },
    // The corridors
    {
        id: "board_meetingpoint", tone: "blue", pic: "parcel",
        title: "Reservation: Meetingpoint K1",
        body: "Thursday, 14:00, birthday gathering for Accounts. <strong>Please keep the box clear.</strong><br>The pot plant stays where it is on top, it is part of the furniture by now.",
        sign: "- Gabi (Reception)"
    },
    {
        id: "board_vibes", tone: "pink", pic: "lights",
        title: "RIP Mindfulness Corner",
        body: "Some people are frightened of energy. <br>The corner on the third floor was a <strong>Safe Space</strong>. Now it is a corridor with a network cabinet in it again.<br>#officevibes #rip",
        sign: "- Marketing"
    },
    {
        id: "board_phoenix", tone: "white",
        title: "Room 'Creative 2'",
        body: "The standing booking was cancelled without consultation.<br><strong>That was a mistake.</strong> Not formally. But a mistake.",
        sign: "- P."
    },
    {
        id: "board_audit", kind: "alert", tone: "red", pic: "eye",
        title: "Note from Internal Audit",
        sub: "Subj: Observed working practices",
        body: "During the most recent walk-round, a <strong>remarkable focus technique</strong> was documented in IT.<br>We request that the methodology be submitted for group-wide assessment.",
        sign: "- Group Internal Audit"
    },
    {
        id: "board_wiki", tone: "green", pic: "book",
        title: "New: the IT wiki",
        body: "There is now a <strong>guide to screen brightness</strong>. With pictures.<br>Further articles will follow as further problems arise. They will arise.",
        sign: "- Kevin from IT"
    },
    {
        // The orgone strand (6.3): the tray that went in with the others.
        id: "board_orgone_tray", tone: "cream", pic: "tray",
        title: "Whose is the tray with the coil?",
        body: "Among the trays in the kitchenette there is one with a <strong>copper coil</strong>. My marble cake tasted of coins on it.<br>Please collect or label it.",
        sign: "- R. Sonntag (Accounts)"
    },
    {
        id: "board_emergency", tone: "lilac", pic: "walk",
        title: "Thank you for the honesty",
        body: "Somebody pushed me aside in the corridor today with the words <strong>'BIOLOGICAL EMERGENCY'</strong>. At first I was hurt. Then I thought: that is a campaign.<br>We launch in spring.",
        sign: "- Björn (Marketing)"
    },
    {
        id: "board_sighting", tone: "lilac", pic: "question",
        title: "Who else saw him?",
        body: "Second floor, today, from behind only. He was very fast and heading for the gents. <strong>I pushed a business card under the door.</strong> He took it. He did not say anything.",
        sign: "- Björn (Marketing)"
    },
    {
        id: "board_last_piece", tone: "yellow", pic: "cake",
        title: "About the last slice",
        body: "One of us ate it while <strong>the boss was reaching for it</strong>. <br>We have had a whip-round. He is getting a whole one on Friday.",
        sign: "- (eleven signatures, all illegible)"
    },
    {
        id: "board_cream", kind: "official", tone: "white", pic: "cake",
        dept: "Quality Assurance",
        title: "Trail of Cream, Kitchenette to Server Room",
        body: "Eleven blobs were documented:",
        items: ["Distance between the first three: 70 centimetres. The culprit was walking.", "Distance between the rest: 1.40 metres. The culprit was running.", "Blob 9 shows a bite."],
        foot: "The trail ends at a door with a keypad. - Petzold (Quality Assurance)"
    },
    {
        id: "board_locusts", tone: "pink", pic: "cake",
        title: "To Sales",
        body: "I was not FINISHED yet. I had only got as far as the <strong>carbohydrates</strong>!! And then I turn round and the tray is clean. Not empty. CLEAN.",
        sign: "- Chantal (Marketing)",
        replies: [["Good talk. We had it in slices.", "- Sales"]]
    },
    {
        id: "board_lucky_mouse", tone: "green", pic: "mouse",
        title: "The lucky mouse is back",
        body: "She has been through the wash twice and still smells of Bello. <strong>She brings luck all the same.</strong> I found a button today, and it fits.",
        sign: "- Erna (Reception)"
    },
    {
        id: "board_barking", tone: "white", pic: "dog",
        title: "Noise on the ground floor",
        body: "There was barking at Reception today. It was two voices. <strong>One of them was asking questions.</strong>",
        sign: "- Post room"
    },
    {
        id: "board_crate", tone: "cream", pic: "parcel",
        title: "'Free to a good home'",
        body: "It said that on the box because I wanted to give away the <strong>box</strong>. The box. <br>What was in it was me moving house.",
        sign: "- A colleague from Stores"
    },
    {
        id: "board_scrap", tone: "cream", pic: "chair",
        title: "Bulky rubbish",
        body: "The boss's old armchair's gone. Trouble is, the collection was booked with an armchair. The rubbish man takes nothing that isn't on the slip, and he <strong>won't leave without</strong>. <br>I put mine out.",
        sign: "- Egon"
    },
    {
        id: "board_wheels", tone: "cream", pic: "chair",
        title: "Armchair without castors",
        body: "I wanted to wheel the boss's old armchair to the skip. <strong>No go.</strong> I carried it. Now my back's gone, and the class is cancelled.",
        sign: "- Egon"
    },
    {
        id: "board_tango", kind: "tearoff", tone: "pink", pic: "music",
        title: "Tango for Beginners", sub: "Thursdays, 19:00, canteen",
        body: "I was standing in front of a wall today. Somebody walked past and said five words. <strong>Now I am standing in front of a class.</strong><br>No previous experience. No more Gantt charts, please.",
        note: "The project manager leads. Gladly, for the first time.",
        tabs: ["One", "step", "forward,", "two", "back"],
        torn: "You tear off a slip. The project manager passes you in the corridor, sideways.",
        replies: [["There are nine of us now. The canteen has pushed the tables aside. Ms Elster is <strong>alarmingly</strong> good at it.", "- The project manager"]]
    },
    {
        id: "board_wasp", kind: "alert", tone: "red", pic: "wasp",
        title: "Aquarium: Keep Window Shut",
        sub: "Subj: Wasp",
        body: "The window was open and is now shut. At that point in time the wasp was <strong>inside</strong>.<br>The head of sales is speaking without an M until further notice. If you hear 'barket share', you know what is meant.",
        sign: "- Health and Safety"
    },
    {
        id: "board_dog", kind: "official", tone: "white", pic: "dog",
        dept: "Human Resources",
        title: "Our New Feel-Good Manager",
        body: "He is free of charge, he listens, and he has never sent out a survey. <strong>Office hours:</strong>",
        items: ["Mornings: yes.", "Afternoons: also.", "When the fridge opens: at once."],
        foot: "Please do not feed him at the table. He has a contract. - Human Resources"
    },
    {
        id: "board_taped_car", tone: "cream", pic: "tape",
        title: "Duct tape",
        body: "I'm down in the car park unwrapping a car. Door handles, wipers, exhaust. <strong>Neat work, not a single bubble.</strong><br>I'd just have liked to know before the rain.",
        sign: "- Egon"
    },
    {
        id: "board_not_nice", tone: "white", pic: "car",
        title: "Feedback",
        body: "There was a note under my windscreen wiper today: 'Not nice!' <br>I run this building. <strong>'Nice'</strong> has never appeared in any target agreement. The handwriting goes to Human Resources; the exclamation mark I take personally.",
        sign: "- Dr Wichtig"
    },
    {
        id: "board_mouse", tone: "yellow", pic: "parcel",
        title: "Looking for Mr M. Mouse",
        body: "According to the signature, he accepted a parcel at the back entrance. He is not in the telephone directory, and Payroll do not know him either. <br>Please report to Reception, <strong>we are still missing his date of birth.</strong>",
        sign: "- Gabi (Reception)",
        replies: [["18 November.", "- Kevin"]]
    },
    {
        id: "board_which_alarm", tone: "white", pic: "warning",
        title: "To the colleague who shouts 'Alarm'",
        body: "Anybody shouting 'ALARM' must also say <strong>which one</strong>. I have four lists. None of them says 'waking up'.",
        sign: "- Security, back entrance"
    },
    {
        id: "board_carried", tone: "green", pic: "parcel",
        title: "Yes I can",
        body: "I carried a parcel through the building today, and a colleague called out to me that I should believe in myself. I believed in myself. It took <strong>forty minutes</strong>. <br>The parcel had been cancelled.",
        sign: "- The intern"
    },
    {
        id: "board_other_end", tone: "blue", pic: "headset",
        title: "Grey cable, was in the corridor",
        body: "It was not just lying about. At the other end of it was <strong>me</strong>. I had a customer on the line, and he had just started to cry.",
        sign: "- Ms Plomp (Customer Care)"
    },
    {
        id: "board_carpet", tone: "yellow", pic: "tape",
        title: "Cable in the corridor",
        body: "that was my cable. i only put it down for a sec. the tape holds really well. <strong>the cable is floor now</strong>",
        sign: "- kevin (IT)"
    },
    // The server room
    {
        id: "board_egon_deal", tone: "cream", pic: "extinguisher",
        title: "To IT",
        body: "The stock in <strong>K3</strong> has been topped up again.<br>Two fire extinguishers, freshly tested.<br>I shall say nothing if you say nothing.",
        sign: "- E."
    },
    {
        id: "board_deputy", kind: "official", tone: "white", pic: "form",
        dept: "Tool Issue",
        title: "Cover for Mr Brunner",
        body: "The tool officer is on sabbatical until the end of the month. Please leave WZ-4 forms:",
        items: ["on the left if it is urgent", "on the right if it is not urgent", "It is one and the same tray."],
        foot: "The box is open. Please treat this as confidential. - Tool Issue"
    },
    {
        id: "board_shoe", tone: "white", pic: "shoe",
        title: "The shoe in the toolbox",
        body: "Single men's shoe, brown, size 9. It belongs to me. I have been informed in writing that somebody looked at it. <strong>Please do not move it.</strong> It is holding something.",
        sign: "- H. Brunner, currently Portugal"
    },
    {
        id: "board_beep", tone: "white", pic: "ear",
        title: "Can anybody else hear that?",
        body: "Every thirty seconds. One beep. For three days now. My colleagues say there is nothing there. My husband says I <strong>nod in my sleep</strong>.",
        sign: "- Ms Kirchner, third floor",
        replies: [["I can hear it too. I thought it was me.", "- Mr Petzold"]]
    },
    {
        id: "board_silence", tone: "white", pic: "ear",
        title: "The beeping has gone",
        body: "Every thirty seconds for three days, and now: nothing. I cannot work like this. <strong>I am still counting along.</strong>",
        sign: "- Ms Kirchner, third floor"
    },
    {
        id: "board_raccoon", tone: "green", pic: "raccoon",
        title: "The raccoon in the corridor",
        body: "He ate a doughnut, sat there quite calmly, and afterwards he <strong>washed his hands</strong>. I name no names, but not everybody here does that.",
        sign: "- The cleaners"
    },
    {
        id: "board_cave", tone: "yellow", pic: "parcel",
        title: "Bookings, cave",
        body: "mornings: kevin<br>lunchtime: kevin (maintenance)<br>afternoons: <strong>free</strong>, please knock (cardboard)<br><br>if you ask which cave, you are not getting in",
        sign: "- the management"
    },
    {
        id: "board_techno", kind: "official", tone: "white", pic: "firstaid",
        dept: "Company Doctor",
        title: "Emergency or Techno?",
        body: "At the request of Management, a guide to telling the two apart:",
        items: ["Ask the person to raise both arms. With techno, they are up already.", "Ask the person to smile. With techno, they do not.", "Switch the music off and ask again."],
        foot: "If in doubt, always 112. Then the music. - Company Doctor"
    },
    {
        id: "board_bucket", tone: "green", pic: "drip",
        title: "The bin from the kitchenette",
        body: "It has gone. Today we put everything in the <strong>plant tub</strong>. Hubert only takes coffee grounds. He gave us back the rest.",
        sign: "- Second floor"
    },
    // The lunch hour
    {
        id: "board_sample", kind: "official", tone: "white", pic: "fridge",
        dept: "Executive Office",
        title: "Correction",
        body: "In the kitchenette fridge there was a tub labelled 'Medical stool sample - Dr Wichtig'. On this matter we state:",
        items: ["It is not his.", "He was asked. He thought about it for a long time.", "He would like the results anyway."],
        foot: "Please refrain from sending get-well wishes. - Executive Office"
    },
    {
        id: "board_culture", tone: "blue", pic: "tupper",
        title: "My tub is missing",
        body: "There were five identical tubs in the kitchenette. One of them held a <strong>breeding experiment</strong>, four years old. Somebody has opened it. <br>If you have since developed an appetite for darkness, please ring me.",
        sign: "- Dr Brinkmann"
    },
    {
        id: "board_cod", kind: "official", tone: "white", pic: "extinguisher",
        dept: "Health and Safety",
        title: "Extinguishing Agents in the Kitchenette",
        body: "The CO2 extinguisher is approved for burning liquids and electrical equipment. <strong>Cod</strong> does not appear in the standard.",
        items: ["We enquired with the institute.", "The institute enquired whether we were serious.", "Kevin is well. He still smells."],
        foot: "The extinguisher is empty, the kitchen is cold. - Health and Safety"
    },
    {
        id: "board_chicken", tone: "yellow", pic: "microwave",
        title: "About the chicken",
        body: "Today I kept four colleagues waiting in order to defrost a chicken. It is now defrosted. <strong>It is for Sunday.</strong> Does anybody have a freezer compartment?",
        sign: "- Head of Sales"
    },
    {
        id: "board_chili", tone: "cream", pic: "pot",
        title: "The chilli pot",
        body: "We washed it. Twice. Then we put it outside, and then somebody put it outside <strong>again</strong>, further away.<br>Tomorrow there will be something with a lid.",
        sign: "- The canteen"
    },
    {
        id: "board_gym", tone: "lilac", pic: "heat",
        title: "Pop-up gym: thank you for joining in",
        body: "At 30 degrees, eleven participants gave up and two cried. The trainer speaks of a breakthrough. <strong>Next time 32.</strong>",
        sign: "- Sabine (Human Resources)"
    },
    {
        id: "board_page_214", tone: "white", pic: "book",
        title: "Found: page 214",
        body: "Page 214 of a manual, folded into an aeroplane, on my bonnet. It explains how to <strong>switch off</strong> the device. <br>Which device? This is not the first time I have asked.",
        sign: "- Dr Wichtig"
    },
    {
        id: "board_garage", tone: "white", pic: "sleep",
        title: "Underground car park, midday",
        body: "There was a man lying in a Corsa. I knocked. He said <strong>'Ticket?'</strong> and went back to sleep. <br>He is fine. I put his handbrake on for him.",
        sign: "- Security"
    },
    {
        id: "board_walnut", tone: "blue", pic: "kicker",
        title: "The table football ball",
        body: "It was taken off the pitch in the middle of a match, without a word. We are now playing with a <strong>walnut</strong>. It pulls to the left. We have worked that into the training.",
        sign: "- Sales"
    },
    {
        id: "board_ten_nil", tone: "blue", pic: "kicker",
        title: "On the table football result",
        body: "It was a friendly. There were no witnesses. <strong>This note is not a witness.</strong>",
        sign: "- Sales",
        replies: [["10-0", "- Everybody else"]]
    },
    {
        id: "board_low_e", tone: "lilac", pic: "music",
        title: "Fellow droners wanted",
        body: "After the Diversity Lunch a group has formed. We meet in the stairwell, for the acoustics. <br>A gentleman from IT has a <strong>low E</strong>. He may not know it.",
        sign: "- The Overtones"
    },

    // ---------- What he can pin up himself: engine/board.js, OWN ----------
    {
        id: "own_passwords", kind: "own", t: "Something about passwords",
        title: "Passwords",
        body: "There is a note stuck under 31 keyboards in this building. I was not looking. <strong>I replaced one keyboard and then I could not stop.</strong>",
        replies: [["Mine is not stuck under the keyboard.", "- Ms Özdemir"], ["No. It is stuck to the monitor.", "- M."]]
    },
    {
        id: "own_restart", kind: "own", t: "A question about restarting",
        title: "Have you restarted it?",
        body: "Please answer this question honestly. I can see it anyway. <strong>The computer knows when it was born.</strong>",
        replies: [["Yes.", "- Bernd (Sales)"], ["No.", "- Bernd (Sales), after consultation"]]
    },
    {
        id: "own_printer", kind: "own", t: "The truth about the printer",
        title: "The printer",
        body: "It is not broken. It is not offended. It is <strong>empty</strong>. <br>Paper is the white stuff in the cupboard you are standing in front of.",
        replies: [["Which cupboard?", "- Second floor"], ["I opened it. There's a coffee pot in there.", "- Egon"]]
    },
    {
        id: "own_corridor", kind: "own", t: "'Just very quickly'",
        title: "'Just very quickly'",
        body: "Anybody stopping me in the corridor with <strong>'Just very quickly'</strong> will get an answer. Just very quickly: no.",
        replies: [["Does that apply outside the gents too?", "- Björn (Marketing)"], ["Especially there.", "- M."]]
    },
    {
        id: "own_ticket", kind: "own", t: "What a ticket is",
        title: "What a ticket is",
        body: "A shout is not a ticket. An email is not a ticket. A bar of chocolate is not a ticket, <strong>but will be accepted</strong>.",
        replies: [["Is this note a ticket?", "- R. Sonntag (Accounts)"], ["If so, please close it. It is hanging over mine.", "- Ronny (Sales)"]]
    },
    {
        id: "own_window", kind: "own", t: "Announce some maintenance",
        title: "Maintenance window",
        body: "Between 12:00 and 16:00 today there will be waiting times. During this period <strong>my availability may be restricted</strong>.",
        replies: [["What are we waiting for?", "- Third floor"], ["Miller.", "- also third floor"]]
    },
    {
        id: "own_figures", kind: "own", t: "IT in figures",
        title: "IT in figures",
        body: "Availability: 99.9%<br>Satisfaction: 100%<br><strong>People asked: 1</strong>",
        replies: [["Strong. As a slide, please.", "- Dr Wichtig"], ["Who was asked?", "- Works Council"]]
    },
    {
        id: "own_tip", kind: "own", t: "A security tip",
        title: "Security tip of the week",
        body: "Lock your screen when you leave your desk. <strong>You may still leave your desk.</strong>",
        replies: [["Thank you! Have locked it. How do I get it open again?", "- Ms Plomp"], ["Sorted. It was Ms Kirchner's screen.", "- Ms Plomp"]]
    },
    {
        id: "own_green", kind: "own", t: "Everything on schedule",
        title: "Status: green",
        body: "All systems are running. All projects are on schedule. <strong>The schedule has been adjusted.</strong>",
        replies: [["Exemplary.", "- Dr Wichtig"], ["Which schedule? I have four here.", "- Project Office"]]
    },
    {
        id: "own_patience", kind: "own", t: "A thank-you",
        title: "Thank you",
        body: "IT thanks you for your patience. <strong>Further patience is on order.</strong>",
        replies: [["Delivery time?", "- Purchasing"], ["Six to eight weeks. In grey.", "- M."]]
    },
    {
        id: "own_enter", kind: "own", t: "A key somebody has lost",
        title: "Found: one Enter key",
        body: "Was lying by the copier. If you are missing it, you can tell by the way your sentences <strong>no longer come to an end</strong>",
        replies: [["i think that is mine i had been wondering why since yesterday everything has been on one line and the customer has stopped replying", "- ronny"], ["Thanks.<br>It is back<br>on.", "- Ronny"]]
    },
    {
        id: "own_evening", kind: "own", t: "A missing persons notice",
        title: "Missing: home time",
        body: "Last seen around 16:30 near the exit. <strong>Answers to no name.</strong> Information to desk 1, second floor.",
        replies: [["It came to us once this year.", "- Customer Care"], ["It's downstairs, smoking.", "- Egon"]]
    },
    {
        id: "own_swap", kind: "own", t: "A swap",
        title: "Will swap",
        body: "Offering three video conferences, one with compulsory camera. Seeking <strong>one filled roll</strong>. Will separate.",
        replies: [["Got one. Fish.", "- Bernd"], ["I am keeping the conferences.", "- M."]]
    },
    {
        id: "own_haiku", kind: "own", t: "A poem",
        title: "Haiku, second floor",
        body: "<em>Cable under desk.<br>Nobody knows where it goes.<br>Please do not pull it.</em>",
        replies: [["pulled it", "- kevin"], ["Ah, <strong>that</strong> is why.", "- Accounts"]]
    },
    {
        id: "own_hubert", kind: "own", t: "Something about the ficus",
        title: "Hubert",
        body: "The ficus on the second floor gets more encouragement than I do. People greet him. People water him. <strong>I request equal treatment.</strong>",
        replies: [["He listens better.", "- Chantal"], ["Greeted and watered Miller today. He took only one of the two well.", "- Gabi"]]
    },
    {
        id: "own_under_desk", kind: "own", t: "Something about cables",
        title: "Under your desk",
        body: "I was under fourteen desks today. There is life down there. <strong>If you are missing a biscuit: it belongs to somebody else now.</strong>",
        replies: [["Was it still good?", "- Ronny (Sales)"], ["It has a family.", "- M."]]
    },
    {
        id: "own_take_back", kind: "own", t: "A correction",
        title: "Correction",
        body: "The other day I said: 'We'll have that fixed in a minute.' <strong>I take back the 'in a minute'.</strong>",
        replies: [["And the 'we'?", "- Ms Plomp"], ["That too.", "- M."]]
    },
    {
        id: "own_update", kind: "own", t: "On the next update",
        title: "The update",
        body: "Yes, another one. No, I don't make them up. <strong>I find out from the same window as you.</strong>",
        replies: [["I always click 'Later'.", "- Third floor"], ["I know. 411 times.", "- M."]]
    },
    {
        id: "own_shared_screen", kind: "own", t: "What everybody can see",
        title: "Sharing your screen",
        body: "When you share your screen, we see it. All of it. Including the tab on the far left. <strong>Enjoy the camper van.</strong>",
        replies: [["That's for a friend.", "- Markus"], ["We've taken a vote. Get the one with the awning.", "- Sales"]]
    },
    {
        id: "own_lunch", kind: "own", t: "About the lunch break",
        title: "Lunch break",
        body: "I am eating. <strong>The sandwich is not a headset.</strong> You cannot reach me on it.",
        replies: [["What if it's urgent?", "- Björn (Marketing)"], ["Then I'll chew faster.", "- M."]]
    },
    {
        id: "own_walk_by", kind: "own", t: "A new service",
        title: "New: advice in passing",
        body: "As of now IT will advise you in passing. <strong>Please do not stop while this is happening.</strong>",
        replies: [["Walked past three times. Very helpful.", "- Dr Wichtig"], ["I wasn't even there.", "- M."]]
    },
    {
        id: "own_report", kind: "own", t: "The monthly report",
        title: "IT monthly report",
        body: "Requests received: 212.<br>Requests settled: 212.<br><strong>By us: some.</strong>",
        replies: [["Clear figures. Keep it up.", "- Dr Wichtig"], ["How many is 'some'?", "- E. Elster"]]
    },
    {
        id: "own_welcome", kind: "own", t: "A greeting to new staff",
        title: "Welcome aboard!",
        body: "Your access has been applied for, your computer has been ordered, and your chair is on its way. <strong>Make yourself at home.</strong>",
        replies: [["I've been standing for eight days.", "- the new one"], ["That's our STANDING CONCEPT! 💕", "- Chantal"]]
    },
    {
        id: "own_vision", kind: "own", t: "Our vision",
        title: "The IT vision",
        body: "To be invisible. <strong>On the way there we ask for fewer phone calls.</strong>",
        replies: [["Strong. That belongs on a poster.", "- Dr Wichtig"], ["It's up already. You just can't see it.", "- M."]]
    },
    {
        id: "own_praise", kind: "own", t: "Praise for everybody",
        title: "Well done",
        body: "For nine days nobody has poured a hot drink into a keyboard. <strong>That is a house record.</strong>",
        replies: [["Does soup count?", "- First floor"], ["For zero days.", "- M."]]
    },
    {
        id: "own_lonely_plug", kind: "own", t: "A lonely hearts ad",
        title: "Lonely power supply seeks",
        body: "19 volts, well kept, long cable, seeks matching device. <strong>Previous connections unknown.</strong>",
        replies: [["I'd have a device without a power supply. It's a little shy.", "- Mr Kunz (Stores)"], ["They met today. Sparks flew. I put them out.", "- M."]]
    },
    {
        id: "own_riddle", kind: "own", t: "A riddle",
        title: "Riddle",
        body: "I am on when I should be off. When the boss comes in, I go off. <strong>What am I?</strong>",
        replies: [["The projector!", "- Ms Özdemir"], ["me", "- kevin"]]
    },
    {
        id: "own_forecast", kind: "own", t: "A look into the future",
        title: "The IT horoscope",
        body: "<strong>Printer:</strong> avoid paper today.<br><strong>Router:</strong> an old connection gets back in touch.<br><strong>Miller:</strong> somebody is about to talk to you.",
        replies: [["Hey, Miller, is that true?", "- Second floor"], ["Yes.", "- M."]]
    },
    {
        id: "own_museum", kind: "own", t: "An exhibition",
        title: "New in my drawer",
        body: "Seven generations of charger cables, a ball out of a mouse and a plug for which there never was a socket. <strong>Admission: one biscuit.</strong>",
        replies: [["Very moving. Especially the ball.", "- Ms Kirchner"], ["Eleven biscuits. The museum shop opens next week.", "- M."]]
    },
    {
        id: "own_dictionary", kind: "own", t: "A small dictionary",
        title: "IT for beginners",
        body: "'Doesn't work': not plugged in.<br>'Worked yesterday': never worked.<br>'I didn't do anything': <strong>Kevin.</strong>",
        replies: [["oi", "- kevin"], ["What does 'urgent' mean?", "- First floor"]]
    },

    // ---------- The lists: engine/board.js, LISTS ----------
    {
        id: "list_cake", kind: "list", tone: "white", pic: "cake",
        title: "Cake list",
        body: "Who is bringing what? Legibly, please.",
        names: ["Gabi: marble cake", "Ronny: cola", "Ms Elster: a receipt", "Markus: good energy"],
        opts: [
            { t: "Put yourself down", line: "Miller: cake (bought)", after: ["Bought is not a cake. Bought is a receipt. Please submit it.", "- E. Elster"] },
            { t: "Put Kevin down", line: "Kevin: gateau, three tiers", after: ["three tiers??? i own a kettle", "- kevin"] },
            { t: "Put the boss down", line: "Dr Wichtig: does the washing-up", after: ["He asked where the kitchen is. He means it.", "- Gabi"] }
        ]
    },
    {
        id: "list_move", kind: "list", tone: "yellow", pic: "sofa",
        title: "Help wanted, moving house",
        body: "Saturday, fourth floor, no lift. There is a piano. There is also pizza.",
        names: ["Ronny (pizza only)", "Torben (moral support only)"],
        opts: [
            { t: "Put yourself down", line: "Miller (until the piano)", after: ["The piano comes first.", "- H. Bergmann (Financial Control)"] },
            { t: "Put Markus down", line: "Markus (can lift, says so daily)", after: ["Bro, I've got a shoulder. Since just now.", "- Markus"] },
            { t: "Put the piano down", line: "The piano (coming by itself)", after: ["It is now the only firm commitment. Thank you for that.", "- H. Bergmann"] }
        ]
    },
    {
        id: "list_tennis", kind: "list", tone: "green", pic: "ball",
        title: "Table tennis tournament",
        body: "Singles, in the basement, between the fire extinguishers. Seedings:",
        names: ["1. Ms Sonntag", "2. Ms Sonntag (left hand)", "3. Bernd", "4. The colleague from Security (sleeps standing up)"],
        opts: [
            { t: "Put yourself down", line: "5. Miller", after: ["First round: Sonntag against Miller. 11-0. He said thank you very nicely.", "- Tournament office"] },
            { t: "Put Dr Brinkmann down", line: "5. Dr Brinkmann", after: ["I have accepted. I am bringing my own ball. It is four years old and <strong>growing</strong>.", "- Dr Brinkmann"] },
            { t: "Put the boss down", line: "5. Dr Wichtig (wins)", after: ["He won. He did not play.", "- Tournament office"] }
        ]
    },
    {
        id: "list_firstaid", kind: "list", tone: "white", pic: "firstaid",
        title: "First aiders wanted",
        body: "We need one person per floor. The course takes two days and includes a dummy.",
        names: ["Ground floor: Gabi", "First floor: Ms Sonntag", "Third floor: Mr Petzold (cannot stand blood)"],
        opts: [
            { t: "Put yourself down", line: "Second floor: Miller", after: ["Very good! You know the drill already: off, wait, on again.", "- Health and Safety"] },
            { t: "Put Kevin down", line: "Second floor: Kevin (faints a lot, knows the procedure)", after: ["i took the dummy home with me. she has a name now", "- kevin"] },
            { t: "State the conditions", line: "Second floor: help only with a ticket number", after: ["Who wrote that? I have somebody lying here looking for their number.", "- Health and Safety"] }
        ]
    },
    {
        id: "list_lottery", kind: "list", tone: "cream", pic: "coin",
        title: "Lottery syndicate",
        body: "Every Friday, stake €5. Eleven years, not a single win. But the thought of handing in our notice together on a Monday keeps us alive.",
        names: ["Twelve colleagues, see overleaf"],
        opts: [
            { t: "Put yourself down", line: "Miller, €5", after: ["That makes thirteen of us. So much for luck, then.", "- The Twelve"] },
            { t: "Put Ms Elster down", line: "Ms Elster, €5, against a receipt", after: ["I have calculated the probability. Three colleagues cried.", "- E. Elster"] },
            { t: "Put the servers down", line: "Rack 3 (plays its error codes)", after: ["Four numbers right!!! ELEVEN YEARS, and then a <strong>cabinet</strong>.", "- The Twelve"] }
        ]
    },
    {
        id: "list_outing", kind: "list", tone: "blue", pic: "compass",
        title: "Works outing: your suggestions",
        body: "Please put yourself down. It will be decided democratically.",
        names: ["Bowling: 3 votes", "High ropes course: 1 vote (Markus)", "Staying at home: 28 votes"],
        opts: [
            { t: "Vote for home", line: "Staying at home: 29 votes", after: ["The result is in: high ropes course.", "- Human Resources"] },
            { t: "Suggest the server room", line: "Server room, guided by Kevin", after: ["Eleven have signed up. All of them ask whether it is cool in there.", "- Human Resources"] },
            { t: "Write 'without the boss'", line: "Anywhere, but without the boss", after: ["I quite understand. I voted for it too. Whom do you mean?", "- Dr Wichtig"] }
        ]
    },
    {
        id: "list_coffee_duty", kind: "list", tone: "cream", pic: "beans",
        title: "Coffee duty",
        body: "Who makes it when? Please sign up, don't just read.",
        names: ["Early shift: Gabi", "Late shift: Gabi as well"],
        opts: [
            { t: "Put yourself down", line: "In between: Miller", after: ["It has come out very strong. Nobody on the third floor is blinking any more.", "- Gabi"] },
            { t: "Put Egon down", line: "In between: Egon (by the bucket)", after: ["Holds more.", "- Egon"] },
            { t: "Put the machine down", line: "In between: the machine", after: ["We asked it. It says: 'MAYBE'.", "- Second floor"] }
        ]
    },
    {
        id: "list_room_name", kind: "list", tone: "blue", pic: "door",
        title: "Conference Room C needs a name",
        body: "Your suggestions here, please. The nicest one wins.",
        names: ["Synergia (Chantal)", "Room C (Petzold)", "Broom cupboard, it used to be one (Egon)"],
        opts: [
            { t: "Suggest 'The Miller Room'", line: "The Miller Room", after: ["Accepted. You are fully booked as of now.", "- Room Planning"] },
            { t: "Suggest 'The Kevin Room'", line: "The Kevin Room", after: ["there's no reception in the kevin room. so it fits", "- kevin"] },
            { t: "Suggest 'Room Without Meetings'", line: "Room Without Meetings", after: ["A wonderful thought. We shall discuss it there, all of us.", "- Dr Wichtig"] }
        ]
    },
    {
        id: "list_blood", kind: "list", tone: "white", pic: "drip",
        title: "Blood donation in the foyer",
        body: "It takes ten minutes, and there is a cheese roll afterwards.",
        names: ["Ms Sonntag (twice)", "Ronny (roll only)", "Mr Petzold (keeping count)"],
        opts: [
            { t: "Put yourself down", line: "Miller", after: ["Your blood is fine. The entire laboratory has been wide awake ever since.", "- Your blood donor service"] },
            { t: "Put the boss down", line: "Dr Wichtig (blue)", after: ["He would like to know whether he gets it back with interest.", "- Gabi"] },
            { t: "Put rack 3 down", line: "Rack 3 (coolant)", after: ["Would the donor 'Rack 3' please contact us <strong>urgently</strong>.", "- Your blood donor service"] }
        ]
    },
    {
        id: "list_chess", kind: "list", tone: "grey", pic: "chart",
        title: "Chess game, public",
        body: "White to move. One turn each.",
        names: ["1. e4 (Torben)", "1. ... e5 (Ms Elster)", "Knight missing (break room)"],
        opts: [
            { t: "Make a proper move", line: "2. Nf3 (Miller)", after: ["With which knight? It's gone.", "- Torben (Financial Control)"] },
            { t: "Move for Kevin", line: "2. Rook to fridge (Kevin)", after: ["check", "- kevin"] },
            { t: "Resign for White", line: "White resigns.", after: ["Noted. I am writing off the king.", "- E. Elster"] }
        ]
    },
    {
        id: "list_talent", kind: "list", tone: "lilac", pic: "mic",
        title: "Talent night in the break room",
        body: "Everybody can do something. Please write down what.",
        names: ["Ms Sonntag: mental arithmetic", "Gabi: knows everyone by their sneeze", "Björn: himself"],
        opts: [
            { t: "Put yourself down", line: "Miller: repairs things by standing next to them", after: ["Encore! My printer has been working ever since too.", "- Ms Plomp"] },
            { t: "Put Ms Elster down", line: "Ms Elster: reads payment reminders", after: ["After the second verse three members of the audience paid.", "- the audience"] },
            { t: "Put the copier down", line: "Copier, third floor: drums", after: ["Standing ovation. It has been jammed with emotion ever since.", "- Third floor"] }
        ]
    },
    {
        id: "list_station", kind: "list", tone: "green", pic: "car",
        title: "Lifts to the station",
        body: "Please say how many seats are free.",
        names: ["Markus: 3 seats, talks", "Ms Plomp: 2 seats, doesn't talk"],
        opts: [
            { t: "Put yourself down", line: "Miller: comes along, sleeps", after: ["He has done the round three times. We didn't want to wake him.", "- Ms Plomp"] },
            { t: "Put the boss down", line: "Dr Wichtig: 1 seat", after: ["Gladly. It is for my briefcase.", "- Dr Wichtig"] },
            { t: "Offer a wheelbarrow", line: "Wheelbarrow: 2 seats, open top", after: ["It left on time. I hadn't had that in years.", "- Ms Kirchner"] }
        ]
    },
    {
        id: "list_dish", kind: "list", tone: "yellow", pic: "pot",
        title: "Requests for the canteen",
        body: "We listen. Then we cook what there is.",
        names: ["Schnitzel (27 votes)", "Less cucumber (41 votes)"],
        opts: [
            { t: "Put down your own wish", line: "Pizza (Miller)", after: ["It's on the menu! The base is made of cucumber.", "- Canteen"] },
            { t: "Put one down for Markus", line: "Protein (Markus)", after: ["Somebody who thinks at last, bro.", "- Markus"] },
            { t: "Wish for 'something warm'", line: "Something warm", after: ["Your note is now hanging over the stove. It's quite warm already.", "- Canteen"] }
        ]
    },
    {
        id: "list_bike", kind: "list", tone: "white", pic: "key",
        title: "Company bicycle: loans",
        body: "Please enter name and destination. It has two tyres again.",
        names: ["Ronny: client meeting (pushed it)", "Mr Kunz: test ride in the stores (shelf 7)"],
        opts: [
            { t: "Put yourself down", line: "Miller: field service", after: ["Mileage: 0.4. In the basket: crumbs. Please specify the field.", "- E. Elster"] },
            { t: "Put the boss down", line: "Dr Wichtig: official visit", after: ["He has sat down on the back and is waiting.", "- Gabi"] },
            { t: "Give the bicycle a day off", line: "The bicycle is off today", after: ["We expressly support this.", "- Works Council"] }
        ]
    },
    {
        id: "list_film", kind: "list", tone: "grey", pic: "camera",
        title: "Film night in the training room",
        body: "What shall we watch? Everybody brings their own popcorn.",
        names: ["Something with horses (Ms Kirchner)", "The safety briefing, extended cut (Petzold)"],
        opts: [
            { t: "Put down your own wish", line: "Something without computers (Miller)", after: ["Sorry, can't be done. The projector is attached to one.", "- Training room"] },
            { t: "Put one down for Markus", line: "'The Closing', starring Markus", after: ["That actually exists. Four hours. Got it on my phone.", "- Markus"] },
            { t: "Suggest the lift camera", line: "Lift camera, the best of one year", after: ["Full house. Many recognised themselves and left early.", "- Training room"] }
        ]
    },
    {
        id: "list_drill", kind: "list", tone: "pink", pic: "extinguisher",
        title: "Cast wanted for the evacuation drill",
        body: "We would like it to be true to life this time.",
        names: ["Casualty: Ronny (so he needn't walk)", "Assembly point: Ms Elster (with list)"],
        opts: [
            { t: "Put yourself down", line: "Rescuer: Miller", after: ["The first thing he carried out was a server. We'll practise that again.", "- Fire Safety"] },
            { t: "Put Kevin down", line: "Smoke: Kevin", after: ["been practising. you can shut the windows again", "- kevin"] },
            { t: "Put the boss down", line: "Fire: Dr Wichtig", after: ["A role with radiance at last. I accept.", "- Dr Wichtig"] }
        ]
    },
    {
        id: "list_jubilee", kind: "list", tone: "cream", pic: "trophy",
        title: "Present for Ms Sonntag (25 years)",
        body: "Ideas here, please. She doesn't read this.",
        names: ["Flowers", "A calculator", "No calculator, please. - R. Sonntag"],
        opts: [
            { t: "Suggest a card", line: "A card signed by everybody", after: ["That is sweet. There are 139. One is missing.", "- R. Sonntag"] },
            { t: "Suggest something by Kevin", line: "A telephone, made by Kevin", after: ["it can already ring. it's still practising stopping", "- kevin"] },
            { t: "Suggest a day off", line: "A day off", after: ["Oh. That would be nice.", "- R. Sonntag"] }
        ]
    },
    {
        id: "list_tools", kind: "list", tone: "yellow", pic: "tools",
        title: "Who's got what of mine?",
        body: "I'm only asking. Nobody's in trouble. Egon.",
        names: ["Saw: canteen", "Spirit level: Petzold (daily)", "Crowbar: Sales (no comment)"],
        opts: [
            { t: "Put yourself down", line: "Side cutters: Miller", after: ["Been looking for those for three years. Keep them, lad. You're the first to own up.", "- Egon"] },
            { t: "Put Ms Elster down", line: "Hammer: Ms Elster", after: ["It lies next to the hole punch. The hole punch has been making more of an effort since.", "- E. Elster"] },
            { t: "Put Egon himself down", line: "Egon: needed by everybody", after: ["Aye.", "- Egon"] }
        ]
    },
    {
        id: "list_chair_race", kind: "list", tone: "blue", pic: "chair",
        title: "Third Floor Grand Prix",
        body: "Office chair race. Start at the copier, the finish is the wall.",
        names: ["Lane 1: Björn", "Lane 2: Torben (with rear-view mirror)"],
        opts: [
            { t: "Put yourself down", line: "Lane 3: Miller", after: ["Second place. He took two tickets on the way.", "- Race control"] },
            { t: "Put Ms Elster down", line: "Lane 3: Ms Elster", after: ["Disqualified, I'm afraid. She walked. And was faster.", "- Race control"] },
            { t: "Put an empty chair down", line: "Lane 3: an empty chair", after: ["It won. We would rather not talk about it.", "- Race control"] }
        ]
    },
    {
        id: "list_first_names", kind: "list", tone: "pink", pic: "handshake",
        title: "First names from now on!",
        body: "If you're in, sign up. From then on it counts.",
        names: ["Gabi", "Egon (never did it any other way)", "No. - E. Elster"],
        opts: [
            { t: "Put yourself down", line: "Miller", after: ["Lovely! What is your first name, actually?", "- Gabi"] },
            { t: "Put the boss down", line: "Dr Wichtig", after: ["Agreed. My first name is Doctor.", "- Dr Wichtig"] },
            { t: "Put H.A.L.G.E.R.D. down", line: "H.A.L.G.E.R.D.", after: ["Form of address changed. Hello, User 4. You have 31 windows open.", "- H.A.L.G.E.R.D."] }
        ]
    },

    // ---------- The quarrels of a week: engine/board.js, SAGAS ----------
    {
        id: "saga_ban", kind: "official", tone: "white",
        dept: "Facilities Management",
        title: "Ban on Notes",
        body: "Attaching notes to this board is <strong>prohibited</strong>. Approved notes are exempt.",
        foot: "Notice no. 1",
        replies: [
            ["Is this note approved?", "- Petzold (Quality Assurance)"],
            ["Yes. The approval is pinned underneath.", "- Facilities Management"],
            ["There is nothing underneath. We took it down and looked. Now there is a <strong>hole</strong>.", "- Third floor"],
            ["The hole is not approved either.", "- Facilities Management"]
        ]
    },
    {
        id: "saga_heating", tone: "yellow", pic: "thermostat",
        title: "Heating, third floor",
        body: "Please leave it on <strong>3</strong>. Thank you!",
        sign: "- Window seat",
        replies: [
            ["5.", "- Door seat"],
            ["We are not in the tropics here. 3!!", "- Window seat"],
            ["Had a look at that dial. It isn't connected to anything. Never was.", "- Egon"],
            ["Since I found that out, I have been cold.", "- Door seat"]
        ]
    },
    {
        id: "saga_spoons", tone: "blue",
        title: "Coffee spoons",
        body: "At the last count there were 24. Today there are <strong>three</strong>. Please bring them back, no questions asked.",
        sign: "- Gabi (Reception)",
        replies: [
            ["Today: two.", "- Gabi"],
            ["Today: five. One of them has a <strong>coat of arms</strong>. That one is not ours.", "- Gabi"],
            ["That is mine. An heirloom. Please handle this discreetly.", "- Fifth floor"],
            ["Today: none. But 31 forks. I am giving up counting.", "- Gabi"]
        ]
    },
    {
        id: "saga_chair", tone: "green", pic: "chair",
        title: "My chair",
        body: "Somebody has adjusted my chair. It was <strong>just right</strong>. Please put it back the way it was.",
        sign: "- Ms Kirchner (third floor)",
        replies: [
            ["How was it?", "- Third floor, at the back"],
            ["Just right.", "- Ms Kirchner"],
            ["Had a look. The lever's got three positions: up, down and broken. It's on broken.", "- Egon"],
            ["Then that was it. Please leave it like that.", "- Ms Kirchner"]
        ]
    },
    {
        id: "saga_biscuits", kind: "official", tone: "cream", pic: "cookie",
        dept: "Room Planning",
        title: "Biscuits in Conference Room B",
        body: "The biscuits on the table are <strong>for visitors only</strong>.",
        foot: "A visitor is anybody who signs in at Reception.",
        replies: [
            ["am visiting. from the second", "- kevin"],
            ["64 entries in the visitors' book today. All of them work here. Purpose of visit: 'biscuit'.", "- Gabi (Reception)"],
            ["As of now the biscuits are for customers only.", "- Room Planning"],
            ["A customer actually wanted one today. The plate was empty, and next to it sat Kevin.", "- Markus"]
        ]
    },
    {
        id: "saga_quietly", tone: "white", pic: "door",
        title: "Please!",
        body: "Please shut the door <strong>gentley</strong>.",
        sign: "- Third floor",
        replies: [
            ["gently.", "- Petzold (Quality Assurance)"],
            ["Who is Gentley?", "- First floor"],
            ["I am. And I always shut it.", "- Gentley (Archive)"],
            ["Thank you, Gentley. So the note was right after all.", "- Third floor"]
        ]
    },

    // ---------- The theme weeks: three of six a week (engine/board.js THEMED) ----------
    {
        id: "theme_visit_greeting", tone: "yellow",
        title: "Statistics",
        body: "I greeted <strong>47 people</strong> today. Nine greeted me back. One of them was a cardboard cut-out.",
        sign: "- Ms Kirchner, third floor",
        replies: [["The cut-out was me. I was just standing still.", "- Sales"]]
    },
    {
        id: "theme_visit_bet", tone: "green", pic: "coin",
        title: "Who is headquarters?",
        body: "One euro a bet, the box is at reception. Please do not bet on Dr Wichtig. He has already bet <strong>on himself</strong>.",
        sign: "- Kevin (IT)",
        replies: [["My money is on the postman. He comes every day and never says why.", "- Second floor"], ["Two euros on the potted plant. It's new.", "- Egon"]]
    },
    {
        id: "theme_visit_card", tone: "pink",
        title: "The card",
        body: "Who took the <strong>card</strong> out of the bouquet? It said who the flowers are for.",
        sign: "- Gabi (Reception)",
        replies: [["It said 'For'. Nothing else. I wrote it.", "- Front office, fifth floor"]]
    },
    {
        id: "theme_visit_wording", kind: "official", tone: "white",
        dept: "Office of the management",
        title: "Agreed wording",
        body: "When asked what GlobalCorp makes, please answer:",
        items: ["'Quite a lot.'", "'That would take us too far.'", "'Do ask on the third floor.'"],
        foot: "The third floor will please answer: 'Do ask in Sales.'"
    },
    {
        id: "theme_visit_badge", tone: "blue", pic: "badge",
        title: "Visitor's badge",
        body: "I wore a <strong>visitor's badge</strong> for two hours by mistake. Coffee at my desk, doors held open, three times 'How nice to have you here'. I have worked here for fourteen years. I am keeping the badge.",
        sign: "- First floor",
        replies: [["Which colour?", "- The entire second floor"]]
    },
    {
        id: "theme_visit_handshake", tone: "yellow", pic: "handshake",
        title: "Shaking hands",
        body: "While practising this morning Dr Wichtig also shook hands with the coat stand. They <strong>got on well</strong>.",
        sign: "- Front office, fifth floor",
        replies: [["Those two danced at the Christmas party as well.", "- Gabi"]]
    },
    {
        id: "theme_audit_punch", tone: "white", pic: "punch",
        title: "Hole punch",
        body: "To the auditors: the hole punch is <strong>private</strong>. The holes belong to the company.",
        sign: "- Accounts, first floor",
        replies: [["Noted.", "- N. (pencil, very straight)"]]
    },
    {
        id: "theme_audit_weich", tone: "yellow",
        title: "Question about Mr Weich",
        body: "Yesterday Mr Weich <strong>apologised</strong> to me before he opened the drawer. So I told him where the rest is. Is that his method?",
        sign: "- Ms Kirchner, third floor",
        replies: [["Yes.", "- Third floor"], ["No, I am like that. I'm sorry.", "- W."]]
    },
    {
        id: "theme_audit_gift", tone: "green", pic: "piggy",
        title: "Leaving present",
        body: "We are collecting for a present for the auditors. Upper limit <strong>five euros</strong>, or it is a bribe. Lower limit also five euros, or it is an insult.",
        sign: "- Gabi (Reception)",
        replies: [["With a receipt, please.", "- N."]]
    },
    {
        id: "theme_audit_leaflet", kind: "official", tone: "white",
        dept: "Office of the management",
        title: "Leaflet: auditors in the building",
        body: "In conversation please avoid:",
        items: ["'Actually.'", "'We have always done it like that.'", "'That was before my time', if you are Dr Wichtig."],
        foot: "Leave hanging after reading. Mr Weich has read it already."
    },
    {
        id: "theme_audit_pencil", tone: "blue", pic: "pen",
        title: "My pencil",
        body: "Ms Nagel borrowed my pencil and gave it back <strong>sharpened</strong>. With a note: 'There you are.' I have been tidying up ever since.",
        sign: "- Project office",
        replies: [["She kept mine. It was shorter than declared.", "- Sales"]]
    },
    {
        id: "theme_audit_wanted", tone: "pink",
        title: "Wanted",
        body: "Looking for somebody who <strong>remembers nothing</strong>. Part-time welcome. Today only.",
        sign: "- Fifth floor",
        replies: [["What was this about?", "- Egon"], ["You've got the job.", "- Fifth floor"]]
    },
    {
        id: "theme_move_kitchen", tone: "yellow", pic: "desk",
        title: "My desk",
        body: "Since today my desk has been in the <strong>kitchenette</strong>. I am not complaining. I only ask you to knock before you do the washing-up.",
        sign: "- Ms Kirchner, third floor",
        replies: [["Would you have any milk left?", "- Eleven people, since eight"]]
    },
    {
        id: "theme_move_found", tone: "white", pic: "door",
        title: "Found",
        body: "Behind the cupboard that had stood there since <strong>1997</strong> was a door. Behind it, a colleague with coffee. He asks whether the meeting is over.",
        sign: "- Egon",
        replies: [["What meeting?", "- Fifth floor"], ["That's what we asked him. He says we should put it in the minutes.", "- Egon"]]
    },
    {
        id: "theme_move_swap", tone: "green",
        title: "Swap",
        body: "Offering: a window seat with a view of another window seat. Looking for: <strong>my department</strong>.",
        sign: "- Purchasing",
        replies: [["We're in the cellar. Bring lamps.", "- Purchasing (the rest)"]]
    },
    {
        id: "theme_move_labels", tone: "blue", pic: "box",
        title: "Labels",
        body: "Please write on the boxes what is <strong>in</strong> them. Not how you feel about it.",
        sign: "- Removal team",
        replies: [["'Careful, old hopes' was my calculator.", "- Accounts, first floor"]]
    },
    {
        id: "theme_move_man", tone: "pink", pic: "chair",
        title: "On my chair",
        body: "Since yesterday a <strong>different gentleman</strong> has been sitting on my chair. He is friendly and has already answered my mails. Do I have to do anything?",
        sign: "- Order Processing, third floor",
        replies: [["No. Your mails have never been so nice.", "- Sales"]]
    },
    {
        id: "theme_move_clock", tone: "yellow", pic: "clock",
        title: "The clock",
        body: "Everything is back in its place, only the <strong>clock</strong> in the corridor now hangs the right way up. I have been late ever since.",
        sign: "- First floor",
        replies: [["I can change that back.", "- Egon"]]
    },
    {
        id: "theme_cuts_light", tone: "yellow", pic: "bulb",
        title: "Light",
        body: "Only <strong>every other lamp</strong> is on. I sit under the first one. If you need light: I'm renting it out.",
        sign: "- Kevin (IT)",
        replies: [["How much is a morning?", "- Ms Kirchner, third floor"]]
    },
    {
        id: "theme_cuts_coffee", tone: "white", pic: "mug",
        title: "The coffee",
        body: "The coffee is now made from <strong>yesterday's grounds</strong>. I read a mail through the cup. It was about coffee.",
        sign: "- Sales",
        replies: [["That's tea.", "- First floor"], ["That's water with memories.", "- Egon"]]
    },
    {
        id: "theme_cuts_piggy", tone: "pink", pic: "piggy",
        title: "Piggy bank",
        body: "The piggy bank from reception is gone. It was <strong>empty</strong>, but it always had such a friendly look.",
        sign: "- Gabi (Reception)",
        replies: [["It was sold. The proceeds are in the new piggy bank.", "- Accounts, first floor"]]
    },
    {
        id: "theme_cuts_leaflet", kind: "official", tone: "white",
        dept: "Office of the management",
        title: "Leaflet: saving at your desk",
        body: "Everybody can contribute:",
        items: ["Finish a thought before starting a new one.", "Spread sighs evenly over the breaks.", "Press stamps down only halfway. People will take our word for the other half."],
        foot: "This leaflet is printed on both sides. On the back is Mr Olschewski's payslip."
    },
    {
        id: "theme_cuts_mouse", tone: "blue", pic: "mouse",
        title: "Contribution",
        body: "Today I handed back <strong>my mouse</strong> without anybody asking me to. Do I get anything for it?",
        sign: "- Order Processing, third floor",
        replies: [["A certificate. It will be presented in the dark.", "- Kevin (IT)"]]
    },
    {
        id: "theme_cuts_answer", tone: "green",
        title: "My week",
        body: "I have saved: two pens, one breakfast and <strong>one answer</strong>.",
        sign: "- Ms Kirchner, third floor",
        replies: [["To which question?", "- Fifth floor"], ["Exactly.", "- Ms Kirchner"]]
    }
    // ---------- end of the theme weeks ----------
];
