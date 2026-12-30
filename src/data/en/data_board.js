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
    }
];
