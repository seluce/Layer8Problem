// i18n-status: translated
// True since the 14th session. It said so from the 2nd, while half the file was
// still German - lint-parity counted 146 identical prose strings for `intranet`,
// and 139 of them were work. It now counts 7, and every one is a decision:
//
//   employee.Markus.role / sales.page.leader / hr.page.schnoesel.role
//       the satirical job titles - the Denglisch IS the joke, like
//       "Senior Nutrition Artist" (GLOSSAR §3c)
//   sales.page.title "🏆 Wall of Deals" / canteen.page.title "The Agile Kitchen"
//       already English in the German source
//   impressum §1 "GlobalCorp International Synergy GmbH & Co. KGaA"
//       company name including its legal form (GLOSSAR §3)
//   dashboard.page.visionAuthor "— Dr. Wichtig, CEO"
//       a caption, so a card head: the name keeps its German form while the
//       prose beside it says "Dr Wichtig" (GLOSSAR §3b)
//
// Below lint-parity's four-word threshold another 80 strings stay identical on
// purpose - the seven colleague names in the feed bylines and their initials
// (they key state.reputation), the already-English handles, company and product
// names, the three HR login identifiers, record numbers and emoji. GLOSSAR §3c,
// "Nachgetragen aus dem Intranet-Block", lists them.
//
// Three pairs have to stay word for word identical or they drift apart in
// silence: visions[0] = dashboard.page.visionFallback, hygiene[0] starts with
// canteen.page.hygieneFallback, and in the interview 'visionary'
// good.question = bad.question.
/**
 * What the intranet knows about you.
 *
 * The company pages used to say the same thing forever. As data they can react
 * to the save: to reputation, to the story flags of today, and to the counters
 * in the archive.
 *
 * The rule that makes this readable: the intranet is the OFFICIAL voice. The
 * bulletin board comments on the same events privately and honestly - a note
 * from a colleague who was there. The intranet reports the same event the way
 * a company reports it: as a process, a success, or something that was never
 * a problem to begin with. Where both react to one flag, they must not say
 * the same thing twice.
 *
 * Colours are plain hex values, never Tailwind class names. Class names built
 * in data files depend on the scanner finding them, which fails silently for
 * new files - the avatar then has no colour at all. Badge styling goes through
 * a `tone` key that the component maps to whole class names.
 *
 * reqStory works exactly as on the board: the entry only appears once the
 * player has actually tripped that flag. tools/lint-data.mjs verifies that
 * every flag named here can be set somewhere.
 */
export const intranet = {

    /* ================================================================
       MITARBEITER DES MONATS
       Chosen by reputation in engine_ui.buildIntranet(): whoever stands
       highest, provided they clear the "FREUNDLICH" threshold of 20 that
       the team view uses. Below that the award is not given - and if the
       whole house is on your side, the jury runs out of alternatives.
       ================================================================ */
    employee: {
        // The keys are reputation keys and must stay German - engine_ui reads
        // them against DB.chars, lint-data checks it. Only role and reason are
        // read by anyone.
        "Kevin": {
            role: "IT — apprentice, year 3",
            reason: "For carrying a burning waste-paper bin outside on his own initiative. The jury expressly commends the calm with which he walked past four fire extinguishers on the way."
        },
        "Chantal": {
            role: "Marketing & feel-good management",
            reason: "For introducing the term 'intensive growth opportunity'. The number of reported cases of stress has fallen to zero since."
        },
        "Egon": {
            role: "Facilities Management",
            reason: "For forty-one years of service without a single complaint. The jury points out that Mr Egon does not take complaints either."
        },
        "Dr. Wichtig": {
            role: "Chief Executive Officer",
            reason: "For visionary leadership in a challenging market environment. The award was decided unanimously by management. Management consists of Dr Wichtig."
        },
        "Gabi": {
            role: "Reception & Switchboard",
            reason: "For putting through 1,400 calls in one month, 1,390 of them to IT. The jury praises her unwavering clarification of responsibility."
        },
        "Frau Elster": {
            role: "Accounts",
            reason: "For clearing up a receipt matter of €3.49 without a single gap. The work took eleven hours. The jury commends the attitude, not the balance."
        },
        "Markus": {
            role: "Senior VP of Synergies",
            reason: "For signing a contract for a product that is at present still in the concept phase. Rollout: as soon as technically possible."
        }
    },

    // Everyone likes you. The jury has nobody left to choose.
    employeeSelf: {
        name: "Miller",
        role: "Systems administration",
        reason: "The jury asked in every department this month and got the same answer everywhere. No photograph is available; the recipient was in the server room at the time of the shoot. He was in the server room for the second appointment as well."
    },

    // Nobody clears the bar.
    employeeNone: {
        title: "Not awarded",
        reason: "The award is being withheld this month. The jury refers to ongoing proceedings and thanks all staff for their understanding."
    },

    /* ================================================================
       COMPANY FEED
       What the house posts, `who` an id of a colleague or of a voice of
       data_portal.js, `say` who comments on it. An entry with reqStory only
       comes once the player has caused it, half an hour later; of the rest
       a day has five, at hours of its own (engine/portal.js, feedOf). The
       tone is the point: every one of these events also reaches the
       noticeboard, where it is told truthfully.
       ================================================================ */
    feed: [

        // ---------- Always available ----------
        { id: "feed_gala", who: "sabine",
          text: "Regarding the repeated enquiries about the Synergy Gala: invitations are issued to staff who have proven themselves across departments. Assessment is ongoing. We ask that you refrain from individual requests.",
          say: [["markus", "Is a whole table an individual request?"]] },
        { id: "feed_tasse", who: "chantal",
          text: "Who took my 'Good Vibes Only' mug out of the dishwasher without emptying the rest of it? The vibes are in the negative now!! 😭🧘‍♀️",
          say: [["egon", "It's in the store. Had dirt in it."]] },
        { id: "feed_wasser", who: "egon",
          text: "The water in the kitchenette on the second floor is switched off. Reason: somebody tipped ground coffee straight into the sink.",
          say: [["kevin", "i thought that was a short cut"]] },
        { id: "feed_kuehlschrank", who: "elster",
          text: "The fridge in the kitchenette will be emptied on Friday at 14:30. Anything without a name on it will be thrown away. Anything with a name on it will be noted.",
          say: [["kevin", "the mustard says 'mustard'. does that count as a name"], ["elster", "No."]] },
        { id: "feed_fundbuero", who: "gabi",
          text: "Sitting at reception for three weeks now: a charging cable, a pair of reading glasses and a single roller skate. Please don't all come at once.",
          say: [["egon", "The roller skate is for the cupboards."]] },
        { id: "feed_drucker", who: "markus",
          text: "To whoever it was: the first-floor printer is back on double-sided. We negotiate contracts up here, not leaflets.",
          say: [["elster", "Double-sided saves 0.4 cents. It stays that way."]] },
        { id: "feed_backup", who: "wichtig",
          text: "A brief thought from the lounge in Zurich: if we all had just ten per cent more courage, we would need half as many backups. Have a think about that.",
          say: [["halgerd", "I have thought about it. It took four milliseconds."]] },
        { id: "feed_rack5", who: "kevin",
          text: "Quick one for the room: does anyone know what the server in Rack 5 is actually for? Asking for a friend. The friend is me. It's urgent.",
          say: [["halgerd", "The question was already asked in 2011. By your predecessor. Also urgently."]] },
        { id: "feed_abkuerzung", who: "egon",
          text: "The passage through to Store K3 is not a route to the canteen. It is not a short cut either. It is a store room." },
        { id: "feed_obstkorb", who: "chantal",
          text: "Tiny reminder about our fruit basket scheme: whoever finds a pear may keep it, but has to log it here because it counts as a benefit in kind. Entries so far: none. Pears gone missing: eleven. 🍐",
          say: [["elster", "Twelve."]] },
        { id: "feed_telefon", who: "gabi",
          text: "Somebody rang the switchboard again today to ask whether their phone was working. We were able to settle that during the call." },
        { id: "feed_belege", who: "elster",
          text: "I point this out once more: a receipt without a date is not a receipt. It is paper. Paper is not reimbursed.",
          say: [["markus", "What about a napkin with a date?"], ["elster", "Please come and see me."]] },
        { id: "feed_adapter", who: "markus",
          text: "URGENTLY NEED an adapter, HDMI to anything. Client meeting in twenty minutes. Straight to my mobile please, I don't follow this feed.",
          say: [["egon", "Got one."], ["egon", "He doesn't follow this feed."]] },
        { id: "feed_kilometer", who: "elster",
          text: "In one travel expense claim the word 'far' has been entered under 'Distance'. Please enter kilometres.",
          say: [["markus", "It was far, though."]] },
        { id: "feed_schild", who: "facility",
          text: "The label 'DO NOT SWITCH OFF' on the units in the plant room is not a recommendation. It is a label.",
          say: [["kevin", "where exactly is that. just asking"]] },
        { id: "feed_halgerd", who: "halgerd",
          text: "Your average response time has improved by 12% over the current quarter. The target value has accordingly been adjusted by 15%. Congratulations." },
        { id: "feed_paket", who: "gabi",
          text: "I've got a parcel here 'for the bloke with the cables'. Four people have come forward. Please bring cables.",
          say: [["egon", "Five."]] },
        { id: "feed_aufzug_hoehe", who: "egon",
          text: "Lift A stops level with the floors again. The step was not intended, even if some people had got used to it." },
        { id: "feed_lizenzen", who: "markus",
          text: "Big deal closed today! 40,000 licences to a company with twelve employees. They're hungry for growth, you can feel it.",
          say: [["elster", "They are hungry for a credit note. I have it here."]] },
        { id: "feed_rack5_warm", who: "kevin",
          text: "Rack 5 gets warm when you talk to it. I tested it three times. The fourth time it went cold, but I was talking about the printer." },
        { id: "feed_klammer", who: "elster",
          text: "On the inventory: the stock of paper clips is correct except for one. I am waiting.",
          say: [["gabi", "She's sitting here at reception, watching."]] },
        { id: "feed_lachyoga", who: "chantal",
          text: "Laughter yoga in the meeting room in a moment! Please only come if you're serious about it 🧘‍♀️😂",
          say: [["egon", "I heard that through the door and rang the emergency number."]] },
        { id: "feed_passwoerter", who: "halgerd",
          text: "214 passwords have been changed, as required. 213 of them now end in 2. One has been forgotten.",
          say: [["kevin", "yeah that was me"]] },
        { id: "feed_montag", who: "wichtig",
          text: "Vision: we abolish Monday. And Friday. What remains is a week of pure core. HR, please implement.",
          say: [["sabine", "We have looked into it. Monday has protected status."]] },
        { id: "feed_sprechstunde", who: "council",
          text: "The Works Council's consultation hour is taking place. You will learn when at the consultation hour." },
        { id: "feed_suppe", who: "canteen",
          text: "For current reasons: the soup is not yesterday's. Yesterday's is the bake.",
          say: [["gabi", "And the rissole?"], ["canteen", "No comment."]] },
        { id: "feed_leitung4", who: "gabi",
          text: "There's been somebody on hold on line 4 since yesterday, and by now he's humming the second part. If anybody wants him: he's nice.",
          say: [["markus", "Put him through. Anybody who waits that long will buy."]] },
        { id: "feed_handschuh", who: "egon",
          text: "There's a glove on parking space 14. Left hand. I'll leave it there in case the man drives past again." },
        { id: "feed_schoner", who: "facility",
          text: "The screensaver in the foyer has been running for 2,110 days. It is hereby included in the house rules.",
          say: [["kevin", "today it almost hit the corner. everybody clapped"]] },
        { id: "feed_praktikum", who: "lena",
          text: "Day 9 of my internship: today I was given a task for the first time. I am to find out who gives me my tasks.",
          say: [["sabine", "Please share the result with us."]] },
        { id: "feed_stempel", who: "kirchner",
          text: "The 'Urgent' stamp is gone. There is no hurry.",
          say: [["egon", "Stuck to the 'Done' stamp."]] },
        { id: "feed_tuer", who: "petzold",
          text: "Today's inspection: the door to the stairwell. Finding: it is a door. The next inspection is due in six months.",
          say: [["kevin", "and if it isn't one any more by then"], ["petzold", "There is a form for that."]] },
        { id: "feed_ampel", who: "oezdemir",
          text: "Status of Project Northern Light: the traffic light is on green. We have unscrewed the other two bulbs.",
          say: [["wichtig", "Exemplary."]] },
        { id: "feed_dank", who: "plomp",
          text: "A client rang today to say thank you. We were not prepared for that and put her through to somebody else.",
          say: [["gabi", "She's on line 4 now. She won't be lonely there."]] },
        { id: "feed_jacke", who: "juergen",
          text: "Has anybody seen my jacket? Navy blue, looks like all the others.",
          say: [["egon", "Yes."]] },
        { id: "feed_klicken", who: "aluhut",
          text: "Purchasing has ordered ballpoint pens without a click for the whole building. Clicks can be counted. That is all I am saying here.",
          say: [["halgerd", "It was 3,112."]] },
        { id: "feed_regal", who: "kunz",
          text: "There's room in the stores again. Shelf 7 has fallen over.",
          say: [["elster", "Onto what?"], ["kunz", "Shelf 8."]] },
        { id: "feed_fluchtplan", who: "fire",
          text: "The escape plan on the first floor has been hanging upside down since the refurbishment. Anyone who followed it, please report in from the roof.",
          say: [["egon", "There's three of them. They want to stay."]] },
        { id: "feed_verschiedenes", who: "audit",
          text: "The spot check turned up eleven folders labelled 'Miscellaneous'. The contents were the same in all eleven." },
        { id: "feed_kopfhoerer", who: "kevin",
          text: "To everyone: when I've got my headphones on, there's usually nothing playing. I'm only saying it because you're next door talking about me right now.",
          say: [["gabi", "Only nice things!"], ["kevin", "i heard"]] },
        { id: "feed_gurken", who: "canteen",
          text: "Instead of 40 cucumbers, 40 crates of cucumbers were delivered. The menu has been adjusted. For the next eleven weeks.",
          say: [["gabi", "The dessert as well?"], ["canteen", "Especially the dessert."]] },
        { id: "feed_kleidung", who: "sabine",
          text: "On the dress code: 'business casual' does not mean that you may pick one of the two.",
          say: [["juergen", "What if I haven't got either?"], ["sabine", "Then we have a form and a tie on loan."]] },
        { id: "feed_fenster", who: "blaschke",
          text: "The windows on the third floor can be opened again. Closing them will follow next quarter.",
          say: [["elster", "An invoice of mine has flown away."], ["markus", "Which one? Asking for myself."]] },
        { id: "feed_serviette", who: "markus",
          text: "The client from Bielefeld has signed! On the napkin, on the contract and on my arm.",
          say: [["elster", "Please submit the original."]] },
        { id: "feed_gaestebuch", who: "gabi",
          text: "A visitor drew five stars in the guest book today and wrote 'Would come again'. It was the bailiff.",
          say: [["markus", "Who was he here to see?"], ["gabi", "The copier."]] },
        { id: "feed_nichts", who: "wichtig",
          text: "Today I did nothing for an hour and was exhausted afterwards. My respect goes to everyone who manages that daily.",
          say: [["council", "We are taking that as an offer."]] },
        { id: "feed_palette", who: "purchasing",
          text: "The order '1 pallet' has arrived. It is the pallet. What was meant to be on it was not specified.",
          say: [["kunz", "Good pallet."]] },
        { id: "feed_stuhl", who: "halgerd",
          text: "At 3:14 this morning an office chair in the open-plan office turned by 40 degrees. Nobody was present. I merely mention it.",
          say: [["aluhut", "I knew it."]] },
        { id: "feed_handtuch", who: "elster",
          text: "The towel in the first-floor kitchenette has been in the inventory since the building opened. Please advise whether it is still to be listed as a towel.",
          say: [["egon", "It stands up by itself."]] },
        { id: "feed_moebel", who: "chantal",
          text: "I've sorted your desks by ENERGY! If you're looking for yours: there is a plan. In watercolour! 🎨",
          say: [["markus", "Mine is in the lift."]] },

        // ---------- Reacts to today ----------,
        { id: "feed_leaning_pile", who: "kirchner",
          text: "My filing gave way today. To the left. If you were with Mr Petzold at the time, you are now with me as well.",
          say: [["petzold", "I have minuted the noise."]] },
        { id: "feed_wrench", who: "egon",
          text: "To whoever borrowed the pipe wrench: keep it. I've borrowed your bicycle for it.",
          say: [["juergen", "Oh, THAT'S what happened."]] },
        { id: "feed_cards", who: "purchasing",
          text: "The new business cards are here. Owing to a mistake at the printer's, everybody is called Dr Wichtig. Until the reprint, please correct them by hand.",
          say: [["markus", "Not a chance. I had three meetings today."], ["wichtig", "So did I. Nobody was surprised."]] },
        { id: "feed_silent_caller", who: "gabi",
          text: "Who keeps ringing the switchboard and saying nothing? Seven times today. The last time I said nothing back. He hung up first." },
        { id: "feed_listening", who: "sabine",
          text: "Fourteen people attended today's training course 'Active Listening'. Asked what it had been about, two put their hands up. One of them was the trainer.",
          say: [["markus", "What course?"]] },
        { id: "feed_buffer", who: "oezdemir",
          text: "The Northern Light project plan now has a line called 'Buffer'. The buffer has already been used up.",
          say: [["wichtig", "Then please plan a buffer for the buffer."], ["oezdemir", "That is line 40."]] },
        { id: "feed_assembly_point", who: "fire",
          text: "At today's evacuation drill the building was empty after eleven minutes. After twelve minutes the canteen was full. The canteen is not an assembly point.",
          say: [["canteen", "It is to us."]] },
        { id: "feed_mr_test", who: "plomp",
          text: "For your information: the customer really is called Mr Test. Please restore his orders. All of them, going back eleven years.",
          say: [["kevin", "oh"], ["halgerd", "I did point this out."]] },
        { id: "feed_roof_lamp", who: "blaschke",
          text: "A lamp on the roof has been changed. For twelve years nobody ever saw the old one. Nobody can see the new one either, but it's brighter.",
          say: [["elster", "What is it for?"], ["blaschke", "The seagull."]] },
        { id: "feed_stocktaking", who: "kunz",
          text: "Stocktaking in the stores is done. Should be: 4,000 boxes. Are: 4,001. The one is mine.",
          say: [["elster", "What is in it?"], ["kunz", "Pillow."]] },
        { id: "feed_all_yours", who: "markus",
          text: "To everyone in Sales: when I say 'I'm right there with you' on the phone, please don't shout from the back that I'm in the car.",
          say: [["juergen", "But you WERE in the car."]] },
        { id: "feed_ruler", who: "elster",
          text: "A ruler belonging to Accounts has been returned measuring 29 centimetres. I shall file it as soon as I know under which length.",
          say: [["egon", "Still got the centimetre. It's in the workshop."]] },
        { id: "feed_internship_12", who: "lena",
          text: "Day 12 of my internship: I was allowed to take the minutes of a meeting today. The sheet says 'Yes, exactly' and has 41 tally marks on it.",
          say: [["chantal", "Those are BRILLIANT minutes!! 📝"]] },
        { id: "feed_internship_15", who: "lena",
          text: "Day 15 of my internship: somebody asked me where Human Resources is, and I knew! He has worked here for nine years.",
          say: [["sabine", "He was very nice. We didn't know him."]] },
        { id: "feed_filters", who: "aluhut",
          text: "The coffee filters now come individually wrapped. Ask yourselves who has the time for something like that. And why.",
          say: [["elster", "I do. There were always some missing."]] },
        { id: "feed_doormat", who: "facility",
          text: "Since it was cleaned, the 'WELCOME' doormat at the main entrance had been lying the wrong way round. For two weeks it greeted everybody who was trying to go home.",
          say: [["council", "Some of them went back in. We are looking into it."]] },
        { id: "feed_surprise_dish", who: "canteen",
          text: "On today's menu: 'Surprise'. Several guests wanted to know beforehand what it was. It is the fish from the other day, with cheese. You did ask.",
          say: [["gabi", "I'd already finished mine."]] },
        { id: "feed_blank_paper", who: "petzold",
          text: "Spot check, printer paper: of 500 sheets, 500 were blank. No objections.",
          say: [["kirchner", "And how do you know there were 500?"], ["petzold", "I numbered them."]] },
        { id: "feed_signature", who: "kirchner",
          text: "File 2217 spent three weeks upstairs waiting to be signed. It came back today. It was signed by the messenger.",
          say: [["wichtig", "Good man. Swift."]] },
        { id: "feed_no_birthday", who: "halgerd",
          text: "Nobody in the building has a birthday today. Nevertheless, two cakes have been carried in through the front door. I am monitoring the situation.",
          say: [["gabi", "That's called looking forward to it."]] },
        { id: "feed_charger", who: "kevin",
          text: "Who took my charger? White, two metres. I'm down to one per cent so I'll keep this sh",
          say: [["gabi", "Keep it what?"], ["egon", "He's not writing any more today."]] },
        { id: "feed_haha", who: "sabine",
          text: "For the avoidance of doubt: 'Haha' is not a valid reply to an invitation from Human Resources.",
          say: [["markus", "What about 'lol'?"], ["sabine", "For that you will receive an invitation of your own."]] },
        { id: "feed_unknown_door", who: "egon",
          text: "Found a door in the basement today that I'd never seen. There's a room behind it. In the room there's a door.",
          say: [["halgerd", "Please do not go any further."], ["aluhut", "Please go further."]] },
        { id: "feed_zero_reminder", who: "elster",
          text: "We have received a reminder for 0.00 euros, second notice. I transferred the sum today. I am invoicing them for the bank charge." },
        { id: "feed_the_boss", who: "plomp",
          text: "A customer asked for 'whoever's in charge of the whole thing' today. I put him through to Egon. Both were very happy.",
          say: [["egon", "His window's sticking. I'll pop round later."]] },
        { id: "feed_branch_south", who: "leuchter",
          text: "Greetings from the Southern Branch! We are still here. We only mention it because on the map in the foyer there is now a fire extinguisher where we are.",
          say: [["fire", "The position is prescribed."]] },
        { id: "feed_without", who: "canteen",
          text: "Anybody ordering 'without onions' gets the onions on a separate plate. We don't throw anything away here.",
          say: [["juergen", "I had 'without fish'."], ["canteen", "It's there too."]] },
        { id: "feed_ninth_voice", who: "oezdemir",
          text: "According to the list, today's conference call had eight participants. Nine spoke. The ninth had the best suggestions and is kindly asked to come forward.",
          say: [["aluhut", "That wasn't me. Don't ask any further."]] },
        { id: "feed_hundred_percent", who: "markus",
          text: "Sales has reached 100 per cent of its target! The target was to set one.",
          say: [["wichtig", "Strong. Two next time."]] },
        { id: "feed_envelope", who: "sonntag",
          text: "In the internal post there was an envelope with 23 names on it, all crossed out. I am the 24th. It was empty. I passed it on.",
          say: [["kunz", "Thanks. Post at last."]] },
        { id: "feed_alarm_word", who: "blaschke",
          text: "The alarm system is armed again and the password has been changed. Everybody who needs to know it heard it when I shouted it up the stairwell.",
          say: [["egon", "Came through nice and clear."]] },
        { id: "feed_reply_all", who: "juergen",
          text: "I pressed 'Reply all' by mistake today. Thank you for the 60 get-well messages. It was about my dog.",
          say: [["plomp", "How is he?"], ["juergen", "Better. He's read all of them."]] },
        { id: "feed_meyer", who: "meyer",
          text: "I am Meyer with a y. Mr Meier with an i sits on the third floor. Today each of us had the other one's payslip in the post. Mr Meier, we need to talk.",
          say: [["elster", "You do not. Both payslips to me, please."]] },
        { id: "feed_drawer", who: "wuttke",
          text: "After 31 years I have discovered that my desk drawer has a false bottom. Underneath was a note: 'False bottom!' In my handwriting.",
          say: [["sonntag", "And?"], ["wuttke", "I was delighted again."]] },
        { id: "feed_search_word", who: "halgerd",
          text: "Evaluation of the search function: the most frequent search term in the building is 'search'. It was entered 88 times and found 88 times. I am counting this as a success." },
        { id: "feed_empty_table", who: "halgerd",
          text: "Today a user looked at an empty spreadsheet for 46 minutes. I did not interrupt the session.",
          say: [["wichtig", "That was strategy."]] },
        { id: "feed_unanimous", who: "council",
          text: "The Works Council passed a unanimous resolution today. What about will be settled at the next meeting." },
        { id: "feed_wide_folders", who: "purchasing",
          text: "To save costs, 100 folders of twice the width were ordered instead of 200. Please share one between two.",
          say: [["kirchner", "My partner is in Accounts."], ["sonntag", "I'd like it back by noon."]] },
        { id: "feed_positive", who: "chantal",
          text: "CHALLENGE!! Today we only say POSITIVE sentences! 🌞 Everyone who manages it gets a sticker!",
          say: [["elster", "Your expenses are positively wrong."], ["chantal", "'Positively'!! That counts!! 🌟"]] },
        { id: "feed_listener", who: "chantal",
          text: "Our company podcast has its first listener!!! 🎧 Who are you? Get in touch, we want you in episode 2!",
          say: [["halgerd", "That was me. I have to."]] },
        { id: "feed_destination", who: "sabine",
          text: "A business trip application gave the destination as 'we'll see'. It was approved because nobody read the box. The colleague has written today, from Lisbon.",
          say: [["elster", "What does he write?"], ["sabine", "That you can see the sea."]] },
        { id: "feed_crooked", who: "egon",
          text: "The picture on the third floor was crooked. Straightened it. Now you can see that the wall's crooked.",
          say: [["blaschke", "The whole building's crooked. The picture was right."]] },
        { id: "feed_birds", who: "wichtig",
          text: "I am reading a book about migratory birds. They simply set off, without a single meeting. I have called a meeting about it.",
          say: [["oezdemir", "With an agenda?"], ["wichtig", "Like the birds."]] },
        { id: "feed_phone_man", who: "gabi",
          text: "There's a gentleman from the phone company here, looking for our telephone system. I asked him whether he couldn't ring it.",
          say: [["egon", "Basement corridor, third door. The one with the ringing behind it."]] },
        { id: "feed_stain", who: "petzold",
          text: "The coffee stain on page 12 of the quality manual was already on the master copy. It is therefore in all 140 copies, and it applies.",
          say: [["kevin", "mine's on page 13"], ["petzold", "Please send it in at once."]] },
        { id: "feed_horn", who: "kunz",
          text: "The forklift's got a horn now. I'm writing this so you know what that's about to be." },
        { id: "feed_promise", who: "markus",
          text: "I promised a customer something on the phone today, completely without obligation. Did anybody happen to hear what?",
          say: [["gabi", "He's downstairs. With a trailer."]] },
        { id: "feed_hiss", who: "aluhut",
          text: "For twenty years there was a hiss on our telephones. As of today it is gone. Either the line has been repaired or we have become boring.",
          say: [["egon", "Line."], ["aluhut", "So you say."]] },
        { id: "feed_four_seconds", who: "kirchner",
          text: "Today it was completely quiet in the open-plan office for four seconds. Three colleagues got such a fright that they hung up." },
        { id: "feed_seals", who: "facility",
          text: "Every device now carries an inspection sticker. The copier on the second floor also carries two of the inspector's fingers. He is asking for warm water.",
          say: [["egon", "On my way."]] },
        { id: "feed_kalk_essig", reqStory: "path_kalk_essig", who: "facility",
          text: "Notice regarding the coffee machine on the second floor: an employee today took it upon himself to apply a cleaning product from the cleaning cupboard. Management thanks him for the initiative and asks that the result not be drunk.",
          say: [["egon", "That was MY cleaning cupboard."]] },
        { id: "feed_kalk_ignor", reqStory: "path_kalk_ignor", who: "purchasing",
          text: "Good news: the request for descaler has been taken into the procurement round after next. Until then, holding the button down counts as an officially signed-off interim solution. Many thanks to IT for the pragmatic attitude.",
          say: [["gabi", "My thumb is pragmatic too. It's blue."]] },
        { id: "feed_karton", reqStory: "path_karton_kult", who: "facility",
          text: "Meetingpoint K1 has been added to the room booking system. Capacity: three standing places, no socket. The copier wrapped up inside it remains part of the furnishings until responsibility has been clarified.",
          say: [["markus", "Just held an appraisal there. Went well, there's something to lean on."]] },
        { id: "feed_licht", reqStory: "path_licht_hart", who: "chantal",
          text: "The mindfulness corner on the third floor was taken down today for 'infrastructural reasons'. I don't want to point the finger at anybody. I only want to put on record that the energy on this floor has been measurably different ever since. 🕯️",
          say: [["halgerd", "It is 2.4 kilowatts lower."]] },
        { id: "feed_phoenix", reqStory: "path_phoenix_storno", who: "audit",
          text: "The recurring booking of room 'Creative 2' was released without sign-off. We ask whoever is responsible for Project Phoenix to reply, so that the matter can be allocated. Replies so far: none." },
        { id: "feed_exting", reqStory: "path_exting_lager", who: "fire",
          text: "The inspection found the inventory to be out by two fire extinguishers. As both units are tested and carry a valid label, the discrepancy was booked as positive and the matter closed.",
          say: [["egon", "We've never had too many before."]] },
        { id: "feed_gemba", reqStory: "path_gemba_show", who: "wichtig",
          text: "I was down in IT today. What I saw there was world class: latency anomalies in the east cluster, in real time, on three screens at once. This is exactly the culture I mean. I have already put the east cluster team forward for the innovation prize.",
          say: [["kevin", "are we the east cluster"]] },
        { id: "feed_wiki", reqStory: "path_kevin_tutorial", who: "kevin",
          text: "Fixed a fault in the field of display technology together with my supervisor today and wrote the solution up in the new IT wiki. Article 1 of many! 💪",
          say: [["elster", "The solution reads 'plug in'. I have printed it out."]] }
    ],

    /* ================================================================
       VISION DES TAGES
       One quote per visit. The panel is the most prominent thing on the
       start page, and a page that greets you with the same sentence
       forever stops being a place after the second visit.
       ================================================================ */
    visions: [
        // The first line is also dashboard.page.visionFallback, shown before
        // the pool has been drawn from. The two have to stay word for word
        // identical, in both trees.
        "We do not build software. We weave the digital garment of the future, in which the human being is merely a plugin.",
        "A problem is only a solution nobody has invoiced yet.",
        "I do not read reports. I feel figures.",
        "Anyone who needs breaks has not yet found their why.",
        "Failure is a gift. Wrap it up and put it on my desk. I will sell it on.",
        "Our clients do not buy a product. They buy permission to belong.",
        "I have no strategy. I have a direction, and it changes with the light.",
        "Clocking off is a rumour that refuses to die.",
        "Innovation does not arise in the budget. So we are cutting it.",
        "If you lie awake at night thinking about our quarterly targets: that reassures me enormously.",
        "Our hierarchy is flat. Mine is the flattest, because I am standing on top of it.",
        "Data is the new oil. And as with oil, nobody asks where exactly it came from.",
        "A backup is essentially a vote of no confidence in the future.",
        "I delegate responsibility, but not authority. Anything else would be negligent.",
        "The client is always right. From the moment he has signed, he is right in particular.",
        "Work-life balance means both of them happening under the same roof.",
        "We are not a business. We are a narrative with a VAT number.",
        "You have to pick people up where they stand. Mostly they are standing in the way.",
        "I believe in flat processes, short paths and long working days.",
        "For us, sustainability means above all this: we can sustain it."
    ],

    /* ================================================================
       SYSTEM-STATUS
       Three of these per visit. `tone` is a key; whole class names live
       in the component.
       ================================================================ */
    status: [
        { label: "Coffee machine (IT)",      value: "Out of order",      tone: "bad" },
        { label: "Coffee machine (Sales)",   value: "Serviced",          tone: "good" },
        { label: "Main Server",              value: "Smoking slightly",  tone: "warn" },
        { label: "Printer (3rd floor)",      value: "Spare part from 2021", tone: "warn" },
        { label: "Backup",                   value: "Runs unchecked",    tone: "warn" },
        { label: "Guest Wi-Fi",              value: "Password: guest",   tone: "bad" },
        { label: "Phone system",             value: "Reachable",         tone: "good" },
        { label: "Fax machine (Reception)",  value: "Ready for use",     tone: "good" },
        { label: "Air con (server room)",    value: "Window open",       tone: "warn" },
        { label: "Ticket system",            value: "Available",         tone: "good" },
        { label: "Time system",              value: "Always available",  tone: "good" },
        { label: "Intranet search",          value: "Still searching",   tone: "warn" },
        { label: "Emergency power",          value: "Untested",          tone: "warn" },
        { label: "Door (server room)",       value: "Sticks",            tone: "warn" },
        { label: "Password policy",          value: "In force since 2019", tone: "neutral" }
    ],

    /* ================================================================
       KENNZAHL DES TAGES
       The one place where the intranet reads the running workday rather
       than the save. Anyone playing without a ticket counter must not
       get it back through the back door - the company then simply does
       not disclose the figure, which is entirely in character.
       ================================================================ */
    kpi: {
        blind: {
            value: "—",
            text: "At the request of the division head, the figure is not being disclosed at present. The metric is of course still recorded."
        },
        levels: [
            { min: 7, text: "The figure lies well above target. As an immediate measure the metric has been set to 'under observation'." },
            { min: 4, text: "The deviation has been reported to the division head. A reply is not provided for." },
            { min: 1, text: "Deviation within range. No action is required at present." },
            { min: 0, text: "The target has been reached. To avoid raising expectations, the metric will no longer be collected." }
        ]
    },

    /* ================================================================
       SYSTEM STATUS (the counter)
       The counter beside "Tage ohne Vorfall im Serverraum" reads the
       streak from the archive, so for most players it says zero. That is
       the joke; the remarks make it one.
       ================================================================ */
    incident: [
        { min: 10, note: "Close to a record. Management is examining whether the server room is being fully used." },
        { min:  5, note: "Stable. Please do not talk about it." },
        { min:  1, note: "Upward trend detected." },
        { min:  0, note: "The counter was reset this morning. As on most days." }
    ],

    /* ================================================================
       CHANTALS BLOG
       The top post follows her reputation. Below the thresholds of the
       team view (+20 / -20) the ordinary post stays in place.
       ================================================================ */
    dashboard: {
        page: {
            kind: "panel",
            welcomeTitle: "Welcome to Q4!",
            welcomeText: "Our pivot to the \"AI-powered blockchain solution\" was a complete success! Even though our product team is still working out what exactly that means for our core software, marketing has already collected three industry awards for it. Remember: we are agile. We promise the future and deliver it as soon as it arrives.",
            facilityTitle: "Facility Update",
            facilityText: "The door to the main server room sticks from time to time. Egon the caretaker asks that people stop hitting it with the fire extinguisher. For now, please use the unsecured side entrance.",
            employeeTitle: "Employee of the Month",
            feedTitle: "House Post",
            visionTitle: "Vision of the Day",
            // Shown when the pool has not been drawn from yet.
            visionFallback: "We do not build software. We weave the digital garment of the future, in which the human being is merely a plugin.",
            visionAuthor: "— Dr. Wichtig, CEO",
            statusTitle: "System Status",
            // Two lines, because the label breaks in a narrow column.
            incidentLabel: ["Days Without an Incident", "in the Server Room:"],
            kpiTitle: "Metric of the Day",
            kpiLabel: "Open tickets",
            kpiTargetLabel: "Target",
            kpiTarget: "0"
        }
    },

    canteen: {
        page: {
            kind: "menu",
            title: "Cafeteria: \"The Agile Kitchen\"",
            dayLabel: "Weekday",
            classicLabel: "Menu 1 (classic)",
            veggieLabel: "Menu 2 (vegetarian)",
            todayLabel: "Today",
            hygieneTitle: "Hygiene Notice from Egon",
            hygieneFallback: "The microwave in the east wing remains out of use until further notice.",
            menu: [
                {
                    id: "mon",
                    day: "Monday",
                    classic: { name: "Spaghetti bolognese", note: "The pasta is soft. There is plenty of sauce." },
                    veggie:  { name: "Lentil stew", note: "Hearty, but barely salted. Comes with a stale roll." }
                },
                {
                    id: "tue",
                    day: "Tuesday",
                    classic: { name: "Currywurst and chips", note: "The classic. Sadly the chips are no longer crisp." },
                    veggie:  { name: "Steamed broccoli with rice", note: "No sauce. Very healthy. Very dry." }
                },
                {
                    id: "wed",
                    day: "Wednesday",
                    classic: { name: "Chicken breast 'Hawaii'", note: "Baked under pineapple and processed cheese." },
                    veggie:  { name: "Large salad bowl", note: "Plenty of iceberg lettuce, three grains of sweetcorn. Oil and vinegar dressing (sold out)." }
                },
                {
                    id: "thu",
                    day: "Thursday",
                    classic: { name: "Schnitzel 'Viennese style'", note: "The breadcrumbs come away easily. Potato salad out of a bucket." },
                    veggie:  { name: "Potato soup", note: "Watery, but warming." }
                },
                {
                    id: "fri",
                    day: "Friday",
                    classic: { name: "Fish fingers (4)", note: "With mashed potato (from powder) and a little spinach." },
                    veggie:  { name: "Vegetable wraps", note: "Served cold. Heavy on the cream cheese." }
                }
            ],
            saturday: {
                id: "sat",
                day: "Saturday",
                sub: "Agile weekend",
                classic: { name: "Lukewarm filter coffee", note: "Has been on the hotplate since Friday, 15:00." },
                veggie:  { name: "Dry marble cake", note: "Left over from the management meeting." }
            }
        }
    },

    chantal: {
        /* --------------------------------------------------------------
           The header and the sign-off, from IntranetChantal.svelte. The
           sign-off is a list because it breaks across two lines - one string
           with a <br> in it would need {@html} for nothing.
           -------------------------------------------------------------- */
        page: {
            kind: "header",
            title: "Mindful Workspace",
            subtitle: "Your digital safe space for agile mindfulness.",
            signoff: [
                "In deep connection with your KPIs,",
                "Your Chantal 💕"
            ]
        },
        // The older post underneath, one per visit.
        older: [
            {
                title: "The Power of Silent Meetings 🤫",
                time: "Posted 3 weeks ago",
                paragraphs: [
                    "Good morning, Corporate Family!",
                    "Our pilot project 'Silent Sync' was an enormous success. Twelve members of staff from Sales and Marketing spent an hour together in Conference Room B without exchanging a single word. We communicated purely through telepathic mind maps and energetic presence.",
                    "The result was breathtaking: nobody argued, there were no pointless questions, and the aura in the room was extremely agile. We are rolling the format out for all quarterly reports with immediate effect.",
                    "Remember: silence gives consent!"
                ]
            },
            {
                title: "The Appreciation Circle 🪑",
                time: "Posted 2 weeks ago",
                paragraphs: [
                    "Lovely people!",
                    "On Thursday we put our chairs in a circle and each of us got to tell another person what they value about them. It was very moving. A colleague from Sales cried, which I count as great progress, even though he said afterwards it had been the air conditioning.",
                    "For organisational reasons the circle took place during the lunch break. Appreciation should not be a drag on productivity, after all. 💫"
                ]
            },
            {
                title: "Why 'No' Is Only an Unfinished 'Yes' 🌱",
                time: "Posted 4 weeks ago",
                paragraphs: [
                    "Namaste, you radiant ones.",
                    "I have been hearing a great deal of 'no' in this building lately. 'No, that cannot be done.' 'No, there is no budget for it.' 'No, that is physically impossible.'",
                    "But is a no not simply a yes that is still short on enthusiasm? I invite you to go this whole week without saying no once. Watch what happens. I promise you: plenty happens."
                ]
            },
            {
                /* The German post is about the company making "du" compulsory,
                   with management exempted so appreciation is not diluted.
                   English has no T/V pair, so the joke is rebuilt on the thing
                   a British office actually mandates - first names - and keeps
                   both halves: the compulsion, and the exception at the top. */
                title: "Our New First-Name Culture – Compulsory from Today 🤝",
                time: "Posted 6 weeks ago",
                paragraphs: [
                    "Hello lovely people — and yes, I am dropping the surnames quite deliberately!",
                    "From today we are on first names throughout the building. Flat hierarchies begin with language! Management is of course exempt and continues to be addressed by title and surname, so that appreciation is not watered down.",
                    "Anyone who finds first names difficult is welcome to come to me in confidence. I will then pass it on."
                ]
            },
            {
                title: "Digital Detox: Our Screen-Free Friday Afternoon ☀️",
                time: "Posted 5 weeks ago",
                paragraphs: [
                    "You wonderful people,",
                    "from today, Fridays from 15:00: screens off, minds clear! We are calling it the 'Analogue Hour'. Go for a walk, draw something, breathe.",
                    "The handling of incoming requests is of course untouched by this. We ask you to deal with those on your mobile during the Analogue Hour. 🌞"
                ]
            },
            {
                title: "Barefoot into the Meeting 🦶",
                time: "Posted 7 weeks ago",
                paragraphs: [
                    "My lovelies,",
                    "for two weeks now we have been entering Conference Room B without shoes. You can really feel the grounding, especially where the carpet ends and the power strip begins.",
                    "Three pairs of shoes are still standing outside the door. Their owners seem to have left the meeting some other way. The room is on the first floor, so I call that brave. 🌿"
                ]
            },
            {
                title: "Your Gratitude Journals: the Results 📔",
                time: "Posted 8 weeks ago",
                paragraphs: [
                    "Hello, you dear hearts!",
                    "Thank you for handing in your gratitude journals. That they were private only struck me while I was reading them out.",
                    "First place goes to home time, followed by the weekend and 'that Chantal isn't in today'. I thought about third place for a long while. I think you miss me. 💛"
                ]
            },
            {
                title: "May I Introduce: Stefan 🪨",
                time: "Posted 9 weeks ago",
                paragraphs: [
                    "Lovely people,",
                    "we have a mascot! Stefan is a stone, he lies in the corridor on the first floor, and he embodies everything we stand for: he is stable, he listens, and he has no overtime owing.",
                    "In his first week eleven colleagues poured their hearts out to him. Four tripped over him. That, too, is an encounter."
                ]
            }
        ],

        high: {
            title: "Here's to Our Quiet Heroes! 🙌",
            time: "Posted today, 11:40",
            paragraphs: [
                "Lovely people, something personal today for a change.",
                "There is a person in this building who repairs things before we notice that they are broken. I am deliberately not saying a name, but you all know who I mean. This person did something for me today that was technical and that I did not understand, and afterwards it worked again.",
                "<strong>Which is why I am proposing this to management:</strong> let us send this person a sign of appreciation. I have already set up a digital greetings card. It costs nothing and comes from the heart all the same.",
                "Appreciation is the new currency! 💕"
            ]
        },
        low: {
            title: "On People Who Have 'No Time' ⏳",
            time: "Posted today, 11:40",
            paragraphs: [
                "Namaste, you wonderful people.",
                "I would like to talk today about a word I have come across very often of late: <em>'shortly'</em>. Some departments use this word like a piece of furniture. You stand it in the room and hope it fills the gap.",
                "I am naming no names and no departments on purpose. I will say only this: understanding technology is a long way from understanding people. And anyone who does not understand people should perhaps work less with cables and more on themselves.",
                "I am not angry. I am energetically disappointed. 🙏"
            ]
        }
    },

    /* ================================================================
       CEO-INTERVIEW
       Four issues, one a working day, in the career's own order
       (engine_portal). Each puts one extra question before the closing one
       if there is something to ask about, and carries an editorial note for
       anyone who has taken root on the network.
       ================================================================ */
    vision: {
        /* --------------------------------------------------------------
           Every issue is whole: who asks (`interviewer`), who answers
           (`ceo`), the pairs, and what only some players get to read -
           `boss` after a negotiation he lost, `good` and `bad` by how he
           takes to Müller, `editorNote` for anyone with root. The extra
           question is put BEFORE the last pair: it is an interview, and
           nothing follows the last question.

           `a` is rendered through {@html} because the answers carry inline
           emphasis - the laugh, the editorial aside about the yacht. `q` is
           plain text and must stay that way. A new issue goes on the end.
           -------------------------------------------------------------- */
        page: {
            kind: "interview",
            issues: [
                {
                    id: "visionary",
                    badge: "Exclusive interview",
                    headline: "\"If the ocean is a cloud, we are the windsurfing instructor.\"",
                    standfirst: "An extended conversation with our CEO, Dr Wichtig, from the current issue of 'Tech Visionary Quarterly'.",
                    interviewer: "Interviewer",
                    ceo: "Dr. Wichtig",
                    turns: [
                        {
                            q: "Dr Wichtig, your company is growing enormously. But many people are wondering: what exactly is your product? What does GlobalCorp actually make?",
                            a: "You know, when I was heli-skiing in the Andes the other day, standing there looking out over all that untouched snow, I thought to myself: rate of descent is really just a metaphor for Q3 revenue. We do not make 'products'. That is an analogue thought pattern from the nineteenth century! We orchestrate holistic data paradigms. We take the synergy of the blockchain, pair it with agile AI infrastructure and pour the whole thing into a scalable mindset framework."
                        },
                        {
                            q: "Honestly... I do not follow. Are you selling software? Storage?",
                            a: "Storage? <em>(laughs loudly)</em> We do not store data, we liberate it! We have created an ecosystem in which the user no longer consumes but transcends. Picture a doughnut. The middle is empty. That emptiness is our USP. We fill the nothing with infinite potential through machine learning. That is what our investors love so much."
                        },
                        {
                            q: "Speaking of machine learning. Everybody is talking about artificial intelligence. How does GlobalCorp integrate AI into everyday work?",
                            a: "For us AI is not a tool, it is a colleague. We did not programme our AI, we coached it. Last week our algorithm matrix decided to take some time out in order to focus on its core business. The server was down for two days. Now that is real machine empowerment! The competition forces its AI to work. We give ours the space to disrupt itself."
                        },
                        {
                            q: "There were reports of a massive data loss last month. Thousands of customer records turned up on the dark web.",
                            a: "Data loss? Please. The framing from legacy media is so exhausting. That was not a loss, that was an 'open-source data synergy event'. We freed our customers' data from its silos and gave it back to the global information ecosystem. Transparency is the new gold! Our customers ought to be thanking us that their data is now agile and decentralised across the entire world."
                        },
                        {
                            q: "And your employees? There were reports of 80-hour weeks and broken coffee machines.",
                            a: "My door is always open. Always. <em>(Editor's note: Dr Wichtig currently works from his yacht in the Bahamas)</em>. We are not a company here. We are an organism. If a cell in the organism has to work 80 hours, then it does so because the DNA of disruption demands it! And as for the coffee machine: we are currently evaluating a liquid-food start-up that atomises nutrients directly through the air conditioning. It saves the walk to the kitchen."
                        },
                        {
                            q: "Final question: where do you see GlobalCorp in five years?",
                            a: "Physical locations are so 2019. In five years we will mint our headquarters as an NFT on the Ethereum blockchain. Employees will then log in directly through their pineal gland. We will keep redefining the word 'work' until nobody knows what they are actually being paid for any more. That is absolute synergy."
                        }
                    ],
                    // Placed BEFORE the closing question about the next five years - it is
                    // an interview, and nothing follows "letzte Frage".
                    boss: {
                        question: "You have a reputation as a hard negotiator. Have there been negotiations that turned out other than you had planned?",
                        answer: "Turned out other than planned? Negotiations do not turn out, they ripen. There was an internal conversation recently in which I gave ground on purpose, so that the person across from me could have a sense of achievement. That is what empowerment means. The fact that I signed something in the process, the terms of which my in-house solicitor read out to me afterwards, changes none of that. A good leader never loses. He delegates the victory."
                    },
                    good: {
                        // Same question as `bad`, word for word, in both trees - the
                        // interview asks it once and the answer depends on reputation.
                        question: "GlobalCorp sells state-of-the-art infrastructure. Do you actually run these technologies for your own internal processes as well?",
                        answer: "Naturally, we are our own reference client! Although I have to be honest: most of what runs here runs not because of the technology but because of a single member of staff in the basement. I asked him the other day how long he had been with us. He simply laughed. That kind of attachment cannot be bought. We do not even try."
                    },
                    bad: {
                        question: "GlobalCorp sells state-of-the-art infrastructure. Do you actually run these technologies for your own internal processes as well?",
                        answer: "Internally? <em>(pause)</em> Look, in a genuinely agile organisation technology is not a place, it is an attitude. We have an area for it in the basement, two people I believe. One? Fine. We are looking into whether that attitude could not be bought in externally at lower cost in any case. Purely strategically. There are no names on the table. There are figures."
                    },
                    editorNote: "Editor's note: this interview was altered in one place after being signed off. The access came from an account with full rights. The editors could not establish which one — everybody has them."
                },

                /* A golf magazine that has looked up his handicap. */
                {
                    id: "golf",
                    badge: "From the trade press",
                    headline: "\"I do not lose balls. I release them.\"",
                    standfirst: "Dr Wichtig in conversation with 'Fairway & Leadership', the magazine for decision-makers with a club card. Recorded over a round of eighteen holes.",
                    interviewer: "Fairway & Leadership",
                    ceo: "Dr. Wichtig",
                    turns: [
                        {
                            q: "Dr Wichtig, you signed up with us as a 4 handicap. The association has you down as 41.",
                            a: "The association counts strokes. That is a very simple view of a complex process. I count hits. There is exactly one hit per hole, the last one, and so far I have managed it every time."
                        },
                        {
                            q: "What can a company learn from golf?",
                            a: "Humility. Patience. And that you need somebody to carry the bag. At our place everybody carries by now, and hardly any of them know that it is mine."
                        },
                        {
                            q: "Your ball is in a pond at the moment.",
                            a: "It is not in a pond, it has changed markets. <em>(waves to the caddie)</em> Others would climb in after it. I take a new one. That is how we renewed our intranet as well. The old one is still down there somewhere."
                        },
                        {
                            q: "Is it true that you practise in the office?",
                            a: "I hold conversations there, and I have a club in my hand while I do. The conversations have been considerably shorter since. The floor drops four millimetres towards the window, IT measured that for me. They only had the one server outage that morning."
                        },
                        {
                            q: "The gentleman playing with you has just been counting out loud. He got to eleven.",
                            a: "That is my tax adviser, he counts out of habit. But he also knows that a number can be moved into next year. Put down four."
                        },
                        {
                            q: "To finish: is there a dream you would still like to fulfil on the course?",
                            a: "A hole-in-one with witnesses. Without witnesses I have had nine. <em>(Editor's note: the conversation ended here because the course closes at 7 pm. We were on the third hole.)</em>"
                        }
                    ],
                    boss: {
                        question: "They say in the clubhouse that you lost a negotiation the other day. To an employee.",
                        answer: "You have only lost once you sign the card. <em>(pause)</em> I did sign, that is correct. But with a pen from the club, and those write very faintly."
                    },
                    good: {
                        question: "Who from your company would you like to take round the course one day?",
                        answer: "My Mr Miller from IT. He stands next to loud machines all day and says nothing, and that is just who you need on the tee. He declined. He said he was on call, on every one of the days I suggested."
                    },
                    bad: {
                        question: "Who from your company would you not take round the course?",
                        answer: "There is somebody in IT. The name is neither here nor there, it begins with an M. He would stand on the first tee and ask what we need this for, and then he would want it in writing."
                    },
                    editorNote: "Editor's note: the printed issue still said a handicap of 4. The figure in the portal was put right afterwards, through an account with full rights. The association sends its thanks."
                },

                /* Two nine-year-olds. Short questions, and he has nothing to hide behind. */
                {
                    id: "school",
                    badge: "From the school paper",
                    headline: "\"I am the one who says that the others are doing it.\"",
                    standfirst: "Class 4b came to see us on careers day. Mia and Jonas interviewed our CEO for their school paper, 'The Pencil Case'. The press office could not be there, it had gone to fetch ice cream.",
                    interviewer: "Mia and Jonas",
                    ceo: "Dr. Wichtig",
                    turns: [
                        { q: "What do you do all day?", a: "I lead." },
                        { q: "Where to?", a: "Forward. <em>(points forward)</em>" },
                        { q: "That's the loo.", a: "I meant it in a figurative sense. That sort of thing is called a vision." },
                        { q: "My gran gets those too, she has drops for them. So what does the company make?", a: "We make solutions." },
                        { q: "What for?", a: "That is a very good question. It has come up in the building before, and not only from others." },
                        {
                            q: "The man with the mop said he doesn't know either, but he wipes it up.",
                            a: "Egon has a sense of humour of his own. I believe it is in his contract."
                        },
                        {
                            q: "Have you got a computer?",
                            a: "Naturally. Here, it is very thin. <em>(opens it)</em> You can switch it on as well. I have somebody for that."
                        },
                        {
                            q: "Last question: what did you want to be when you were our age?",
                            a: "A digger driver. <em>(pause)</em> Are you writing that down?"
                        }
                    ],
                    boss: {
                        question: "The lady at reception says you once lost to somebody who works here. Is that true?",
                        answer: "We negotiated, and afterwards one of us was very pleased. Is the ice cream here yet, by the way?"
                    },
                    good: {
                        question: "Who is the nicest person here?",
                        answer: "Mr Miller from IT. He found my password for me the other day. It was stuck underneath the keyboard. I had already looked there, but under the wrong keyboard."
                    },
                    bad: {
                        question: "Who gets detention here?",
                        answer: "Nobody gets detention here. We do have somebody in IT, though, who stays behind every evening for a very long time all by himself. I have not found out yet what he did."
                    },
                    editorNote: "Note from the school paper: our photo of Dr Wichtig had a moustache in the portal for an hour. That was not us, you need an account with full rights for it. We would have drawn glasses as well."
                },

                /* The reporter was stuck in traffic. */
                {
                    id: "himself",
                    badge: "On our own behalf",
                    headline: "\"I did not go easy on myself.\"",
                    standfirst: "The reporter from 'Boardroom Today' was stuck in traffic. Dr Wichtig had already kept the hour free, so he did the interview himself. Both sides speak of an open atmosphere.",
                    interviewer: "Dr. Wichtig (asking)",
                    ceo: "Dr. Wichtig (answering)",
                    turns: [
                        {
                            q: "Dr Wichtig, thank you for taking the time.",
                            a: "My pleasure. I have been following your work for years."
                        },
                        {
                            q: "You are known for your modesty. Where does that come from?",
                            a: "This is the first I have heard of it, but I do not like to contradict you. I would say: talent."
                        },
                        {
                            q: "Critics say that you are rarely seen in the building.",
                            a: "Which critics?"
                        },
                        {
                            q: "I would rather not comment on that here.",
                            a: "Then I would rather not answer it either. <em>(both are silent for a while)</em>"
                        },
                        {
                            q: "I have to press you all the same. What was your biggest mistake?",
                            a: "Now you are getting personal. I had been promised a pleasant conversation. By me, I know. That is what makes it hurt."
                        },
                        {
                            q: "Final question: would you hire yourself again?",
                            a: "After this conversation? I would have to have a word with myself first. <em>(Editor's note: Dr Wichtig was sent the interview for approval. He struck out two questions and complained about the tone.)</em>"
                        }
                    ],
                    boss: {
                        question: "Let us talk about the negotiation you lost in this building.",
                        answer: "How do you know about that? Only three people know, and two of them are sitting here."
                    },
                    good: {
                        question: "Who in the building could you not do without? You may not name yourself.",
                        answer: "Miller from IT, in that case. He switched the recorder on for me earlier. Without him the two of us would have been talking for twenty minutes for nothing."
                    },
                    bad: {
                        question: "Who in the building could you part with? You may not name yourself.",
                        answer: "Miller from IT switched the recorder on for me earlier, and he sighed as he did it. Did you hear that too? Good. Then I have a witness."
                    },
                    editorNote: "Editor's note: the first version had one more question. It read 'And where is Miller, by the way?' and has been missing from the portal since early this morning. It was deleted by an account with full rights."
                }
            ]
        }
    },

    /* ================================================================
       WALL OF DEALS
       An extra card at the top of the wall, depending on how Markus is
       doing with you, plus the aftermath of a cancelled series booking.
       `tone` is a key, not a class name.
       ================================================================ */
    sales: {
        /* --------------------------------------------------------------
           The five printed deals. Lived in IntranetSales.svelte until 6.0,
           where the file comment already said this was the next step.

           `tone` maps to whole class names in the component. Class names in
           a data file are invisible to the Tailwind scanner, so the badge
           would silently lose its colour - the same rule the rest of this
           file follows.
           -------------------------------------------------------------- */
        page: {
            kind: "deals",
            title: "Wall of Deals",
            subtitle: "Successfully closed deals. What our sales team has secured for GlobalCorp.",
            leaderLabel: "Team leader",
            leader: "Markus (Senior VP of Synergies)",
            customerLabel: "Client:",
            productLabel: "Product sold:",
            deals: [
                {
                    pic: "handshake",
                    customer: "MegaCorp Industries",
                    badge: "Contract signed",
                    tone: "signed",
                    product: "Predictive Blockchain Infrastructure",
                    rows: [
                        { label: "Contractually guaranteed:", text: "The system detects server failures 24 hours before they happen and repairs the hardware on its own through machine learning." },
                        { label: "Rollout:", text: "End of the month. The client expects the login link on Friday." }
                    ]
                },
                {
                    pic: "parcel",
                    customer: "Global Logistics",
                    badge: "Live",
                    tone: "good",
                    product: "Pre-Crime Delivery AI",
                    rows: [
                        { label: "Contractually guaranteed:", text: "The software knows what the end customer will order before they have even thought of it, and starts the shipping process proactively." },
                        { label: "Markus' note on the win:", text: "\"Told the client our algorithm reads brainwaves. We just send parcels to random addresses and call it Proactive Synergy. The board loved it!\"" }
                    ]
                },
                {
                    pic: "safe",
                    customer: "Local Bank Ltd.",
                    badge: "SLA active",
                    tone: "signed",
                    product: "100% Unhackable Offline Cloud Storage",
                    rows: [
                        { label: "Contractually guaranteed:", text: "The client's data is available worldwide in real time via the app, while sitting physically separated from the internet in a vacuum." },
                        { label: "Client note:", text: "The bank's CIO was thrilled by Markus' concept of the 'wireless cable'." }
                    ]
                },
                {
                    pic: "printer",
                    customer: "Bundesamt für Digitalisierung",
                    badge: "Pilot project",
                    tone: "pilot",
                    product: "Fax-to-Blockchain Bridge",
                    rows: [
                        { label: "Contractually guaranteed:", text: "A firmware update connects the authority's conventional fax machines natively to the crypto cloud. Rubber stamps are stored as NFTs." },
                        { label: "Markus' note on the win:", text: "\"Easiest pitch of the year. The authority was desperate to do 'something with crypto'. We just print QR codes.\"" }
                    ]
                },
                {
                    pic: "floppy",
                    customer: "Startup XYZ",
                    badge: "Proof of concept",
                    tone: "dead",
                    product: "Agile Legacy Integration",
                    dim: true,
                    rows: [
                        { label: "Contractually guaranteed:", text: "Our cloud software is natively backwards compatible with MS-DOS 6.22." },
                        { label: "Status:", text: "Awaiting sign-off. The client is still looking for a 5.25-inch floppy drive to install it from." }
                    ]
                }
            ]
        },
        good: {
            pic: "fire",
            customer: "Nordwind Handel KG",
            badge: "Secured at the last minute",
            tone: "good",
            product: "Fail-Safe Real-Time Synchronisation",
            rows: [
                { label: "Contractually guaranteed:", text: "The client receives a permanently available connection with no maintenance window." },
                { label: "Markus' note on the win:", text: "'Client was halfway out the door, I pulled the thing out of the fire on my own. Sometimes you just need somebody who takes responsibility.'" }
            ]
        },
        bad: {
            pic: "extinguisher",
            customer: "Bremer Zulieferer GmbH",
            badge: "Fallen through",
            tone: "bad",
            product: "Process Optimisation 360°",
            rows: [
                { label: "Root cause analysis (Sales):", text: "The meeting could not go ahead. The internal department responsible was unreachable during the decisive window." },
                { label: "Action taken:", text: "The matter has been passed to management for assessment. No statement from the department concerned is on file, and none was requested." }
            ]
        },
        phoenix: {
            pic: "question",
            customer: "Project Phoenix",
            badge: "Cancelled",
            tone: "dead",
            product: "not ascertainable",
            rows: [
                { label: "Contractually guaranteed:", text: "No services are recorded in the system. No client is recorded. A budget is recorded." },
                { label: "Status:", text: "The recurring meeting in room 'Creative 2' was dissolved today. The matter stays open until somebody claims responsibility for it. It has been open for four months." }
            ]
        }
    },

    /* ================================================================
       KANTINE
       The plan hangs on the wall for the whole week, so it does not
       change with the clock - only the issue line above it does.
       ================================================================ */
    hygiene: [
        // The first sentence is also canteen.page.hygieneFallback, shown before
        // the pool has been drawn from. It has to stay word for word identical.
        "The microwave in the east wing remains out of use until further notice. Somebody tried to cook frozen fish on the 'defrost' setting for 45 minutes. The smell has settled into the paint on the walls.",
        "The fridge in the canteen has been defrosted. Part of the contents was older than the fridge. The remainder was not identified.",
        "Whoever heats fish in the microwave is known here. Not by name. But known.",
        "The jug on the hotplate is not a supply. It is a condition. Whoever empties it should please put a fresh one on.",
        "The water cooler in the foyer has been disconnected. Somebody tried to plumb it straight into the coffee machine. The idea was not stupid. The execution was.",
        "Leftover food does not belong in the bin under your desk. Nor in a colleague's bin. Nor in the server room.",
        "The dishwasher is not a shelf. Its cycle runs for 84 minutes, not 'shortly'.",
        "The toaster on the second floor has been withdrawn from service. Management has the reasoning on file. It runs to two pages."
    ],

    service: {
        before: { label: "Serving from 11:45", note: "Experience shows the queue starts at 11:31.", tone: "wait" },
        open:   { label: "Serving now", note: "Estimated wait according to the system: 8 minutes.", tone: "open" },
        after:  { label: "Serving finished", note: "Leftovers are in the kitchenette fridge. Unlabelled. Eat at your own risk.", tone: "closed" },
        done:   "Already taken up today."
    },

    /* ================================================================
       IMPRESSUM
       The clauses replace one another instead of stacking, and only the
       version number grows. Nobody was ever told what changed.
       ================================================================ */
    impressum: {
        baseVersion: 47,
        page: {
            kind: "sections",
            title: "Legal Notice & Terms",
            subtitle: "Legal advises against reading this page.",
            sections: [
                {
                    title: "§1 Company details",
                    tone: "slate",
                    block: [
                        "GlobalCorp International Synergy GmbH & Co. KGaA",
                        "(Operations: Building 3, basement)",
                        "42 Tax Haven Road",
                        "Cayman Islands",
                        "",
                        "Represented by: Dr. Wichtig (CEO & Chief Visionary Dictator)",
                        "Contact: If it matters, we will ring you. Not the other way round."
                    ]
                },
                {
                    title: "§2 Disclaimer (body & mind)",
                    tone: "red",
                    items: [
                        "GlobalCorp accepts no liability whatsoever for any loss of sanity arising from the use of our intranet, from reading emails sent by Sales, or from eating in the canteen.",
                        "Spontaneous combustion of hardware manufactured after 1998 counts as an 'act of God' and is to be reimbursed by the employee privately.",
                        "Inhaling toner dust counts as a benefit in kind ('complimentary office make-up') and must be declared on your tax return.",
                        "Should an employee, through an overdose of company coffee, acquire the ability to hear colours or travel through time, any insights so obtained are the property of the company."
                    ]
                },
                {
                    title: "§3 Data protection & monitoring",
                    tone: "blue",
                    paragraphs: [
                        "We take the protection of your personal data very seriously. That is why we keep it safe on our internal servers. For additional redundancy the data is backed up externally – a friendly advertising partner has generously made server capacity available for this purpose."
                    ],
                    lead: "By entering the company building you automatically agree that:",
                    items: [
                        "Your keystrokes will be analysed to calculate your motivation (fewer than 8 keystrokes per second counts as a refusal to work).",
                        "Your seat cushion will collect biometric data in order to predict trips to the toilet and deduct them from your break.",
                        "Your DNA becomes the property of GlobalCorp the moment you lick an envelope from the company post room."
                    ]
                },
                {
                    title: "§4 IT resources & wear-and-tear charge",
                    tone: "amber",
                    paragraphs: [
                        "The hardware provided at your workstation is the exclusive property of the company. We regard mouse clicks and keystrokes as finite resources. Excessive scrolling, unnecessary double-clicking or the purely private refreshing of web pages leads to premature hardware wear. From the 10,000th mouse click per calendar month, GlobalCorp reserves the right to deduct a wear charge of €0.02 per click directly from your net pay."
                    ]
                }
            ],
            closing: {
                label: "§5 Severability clause:",
                text: "Should individual provisions of these terms be invalid or unenforceable, management will shout at you until you agree that they are valid after all. Place of jurisdiction is Dr Wichtig's office."
            },
            // {version} and {note} are filled in by the component. Same
            // placeholder convention as the diary, and for the same reason:
            // the English sentence needs a different word order.
            versionLine: "Version {version}. Last amended today. {note}"
        },
        versionNote: "Separate notification of employees is not provided for.",
        clauses: [
            {
                minRage: 10,
                title: "§2c Mobile staff",
                text: "Staff who have left the company premises more than ten times without signing out count as 'mobile' in employment law. Mobile staff forfeit any claim to a fixed workstation. The chair will be withdrawn during the current quarter."
            },
            {
                minRage: 3,
                title: "§2b Spontaneous changes of location",
                text: "Leaving your workstation without notice counts as an unpaid break and is entered as a day of leave when the Christmas bonus is calculated. An objection may be lodged and will be archived."
            }
        ]
    },

    /* ================================================================
       HUMAN CAPITAL
       GlobalCorp hands out one initial password for every account and has
       never changed it - which is what makes a second file reachable at
       all. The credentials come over the news ticker; the account name
       is in the support line at the bottom of Schnösel's file.
       ================================================================ */
    hr: {
        page: {
            kind: "records",
            // Which user name opens which record. See the German file for
            // why this cannot live in the component: the second name is read
            // off the support line, so the two have to move together.
            accounts: [
                { user: "j_schnoesel", record: "schnoesel" },
                { user: "miller",      record: "mueller" }
            ],
            login: {
                title: "Restricted Access",
                subtitle: "Please authenticate in order to access personnel records.",
                userLabel: "User name",
                passLabel: "Password",
                denied: "Access denied.",
                submit: "LOG IN"
            },
            fileTitle: "Personnel record",
            logout: "Log out",
            sectionMaster: "Core data",
            sectionDocuments: "Personal documents",
            sectionBehaviour: "Behaviour & working practice",

            schnoesel: {
                recordId: "#8472-B",
                pic: "tears",
                name: "J.-A. Schnösel",
                role: "Junior Agile Synergy Facilitator",
                status: "Status: probation (month 1/14)",
                master: [
                    { label: "Agreed salary", value: "€2,411.00 gross / month", tone: "amber",
                      note: "(40-hour week. Plus up to 80 unpaid mandatory overtime hours per month)" },
                    // A joke name whose meaning IS the name (§3c), like
                    // Mr Tinfoil and Celeb-Gossip24.de: the wording is
                    // translated, the German postcode keeps it a German
                    // address. Untranslated the three-hour commute has no
                    // punchline in English.
                    { label: "Home address", lines: ["4 Backwoods South", "17398 Nowhere"] },
                    { label: "Commute", value: "3h 15min (one way)", tone: "red" },
                    { label: "Holiday entitlement", value: "14 days / year" }
                ],
                documents: [
                    {
                        id: "motivation",
                        pic: "sheet",
                        name: "CoveringLetter.pdf",
                        paragraphs: [
                            "\"Dear Human Capital Committee of GlobalCorp,",
                            "with a burning passion for cross-functional synergies and an unshakeable belief in the transformative power of agile workflows, I hereby apply for the position at your organisation.",
                            "My goal is to drive real disruption within your company. I want to shift outdated paradigms, break open isolated data silos and, through proactive mindset engineering, implement sustainable, scalable value chains. In my previous role (as Assistant Shift Manager at a large fast-food chain) I already proved that I can gamify complex supply-chain problems under extreme pressure.",
                            "I regard a private life as an unmonetised window of time. I am ready at any moment to invest my entire mental and physical capital 100% in the global mission of GlobalCorp.\""
                        ]
                    },
                    {
                        id: "arbeitsanweisung",
                        pic: "folder",
                        name: "Official_WorkInstruction_v4.pdf",
                        intro: "Confidential: core duties (level 1)",
                        lead: "Until further notice, the duties of the 'Junior Agile Synergy Facilitator' comprise the following manual processes:",
                        items: [
                            "<strong>Coffee filter optimisation:</strong> To protect the sustainability budget, used coffee filters from the Sales department are to be dried on the radiator on the second floor, knocked out and laid ready for reuse.",
                            "<strong>Physical pinging:</strong> Should a colleague's Teams status in the open-plan office remain on \"Away\" for longer than 45 seconds, that colleague is to be visited immediately and tapped on the shoulder with a standardised wooden stick (length: 1.20m) in order to reactivate agility.",
                            "<strong>Plant synergy:</strong> The plastic plants in the entrance area are to be watered twice a week with tap water. This serves to maintain the illusion of an organically growing company for arriving investors.",
                            "<strong>Acoustic archiving:</strong> As the department head's dictaphone is broken, the employee is required to attend strategic meetings and count every spoken vowel in real time. The total is to be submitted as an Excel sheet on Fridays."
                        ]
                    }
                ],
                notes: [
                    { tone: "bad", title: "Visual loss of productivity",
                      text: "Employee blinks on average 18 times per minute. That adds up to 2.4 working hours lost per year. An official written warning is in preparation." },
                    { tone: "neutral", title: "Lack of resilience (incident 01-A)",
                      text: "Was found crying under the desk on his first day, after being asked to print out the internet for the weekend archive." },
                    { tone: "bad", title: "Toilet inconsistency",
                      text: "Average time spent in the sanitary facilities is 4 minutes and 12 seconds. The GlobalCorp standard is 2 minutes and 30 seconds. From tomorrow the access code will only be issued on request." },
                    { tone: "good", title: "Loyalty metric (positive)",
                      text: "Successfully cancelled his private streaming account in order to prepare for unpaid overtime in the evenings with greater focus. This was rewarded with a virtual high five on the intranet." }
                ]
            },

            mueller: {
                recordId: "#0404-A",
                pic: "skull",
                name: "Miller",
                role: "Systems administration",
                // {month} is filled in by the component - the English
                // sentence needs a different word order.
                statusTemplate: "Status: probation (month {month}/14)",
                salaryLabel: "Agreed salary",
                standbyLabel: "On-call duty",
                standbyValue: "Not agreed. In practice, permanent.",
                holidayLabel: "Holiday entitlement",
                holidayValue: "14 days / year",
                holidayNote: "(Of which 14 days are tied to the company shutdown.)",
                loyaltyLabel: "Loyalty index"
            }
        },
        /* --------------------------------------------------------------
           The notes the company keeps on Müller. Assembled in
           engine_ui.buildIntranet() until 6.0, which put five paragraphs
           of HR prose in an engine file - the condition belongs there,
           the wording does not. {count} is filled in by the engine.
           -------------------------------------------------------------- */
        careerNotes: {
            warningsChef: {
                tone: "bad",
                title: "Written warnings: {count}",
                text: "All issued verbally and recorded in writing afterwards. No objection was received, as nobody was informed of the records."
            },
            rage: {
                tone: "bad",
                title: "Leaving the workplace without notice: {count}",
                text: "The employee left the building before the end of the working day without signing out. In every case he was present again punctually the following morning, which HR notes without comment."
            },
            ventSaves: {
                tone: "neutral",
                title: "Programme \"Mindfulness in the Cable Duct\": {count} attendances",
                text: "The employee has repeatedly made use of the company option to withdraw briefly before an escalation. The measure is considered effective, as no escalation followed."
            },
            streakBest: {
                tone: "good",
                title: "Longest run without incident: {count} working days",
                text: "A conspicuously quiet period. HR is examining whether the employee was under-utilised during this time."
            },
            survived: {
                tone: "good",
                title: "Working days completed as scheduled: {count}",
                text: "The employee left the building at the scheduled time on these days. No separate recognition is provided for, as this is what the contract requires."
            }
        },
        // Ticket #4711 is a ticket number, not the alarm code of the same
        // digits in the server room - two different jokes, never merged.
        policy: "Password policy: for reasons of system stability, IT issues the same initial password for every account. Changing it is technically possible but not provided for (Ticket #4711, open since 2019).",
        support: "For technical problems please contact: miller@globalcorp.internal",

        salary: "€3,150.00 gross / month",
        salaryNote: "(Last adjusted in 2019. The next adjustment depends on the company targets being met.)",

        // Loyalty index, derived from the average reputation across the team.
        loyalty: [
            {
                min: 20,
                label: "securely attached",
                text: "The employee is held in high regard across departments. A move elsewhere is unlikely, as he feels responsible for the local procedures. A salary adjustment is therefore not required."
            },
            {
                min: -19,
                label: "unremarkable",
                text: "The employee stands out neither positively nor negatively. HR records this as the ideal state."
            },
            {
                min: -100,
                label: "flight risk elevated",
                text: "There are reservations among his colleagues. As a countermeasure, a personal meeting has been scheduled. The appointment falls in the fourth quarter, three years from now."
            }
        ],

        // Behaviour notes. Only what actually happened shows up.
        traitsNone: {
            tone: "good",
            title: "Nothing to report",
            text: "Nothing has been recorded in the file so far. HR reads an empty file as an indication that the employee has not been observed closely enough. A review has been initiated."
        },

        documents: [
            {
                id: "hr_doc_stelle",
                pic: "folder",
                name: "JobDescription_SystemsAdministration.pdf",
                intro: "Confidential: core duties (level 3)",
                // The lead deliberately repeats the boilerplate of Schnösel's
                // level 1 instruction - same form, other end of the ladder.
                lead: "Until further notice, the duties of systems administration comprise every activity arising in the building that could not be allocated to any other department. In particular:",
                items: [
                    "<strong>Fault clearance:</strong> All devices with a mains connection. The demarcation from facilities is settled case by case, by shouting.",
                    "<strong>Support for the senior team:</strong> Availability during core hours and outside them, where the matter appears urgent. The urgency is judged by the caller.",
                    "<strong>Backup:</strong> Execution, verification and responsibility. No budget is provided for this, as no data loss has occurred to date.",
                    "<strong>Passing on knowledge:</strong> Instruction of the apprentice. Time creditable for this: none."
                ]
            },
            {
                id: "hr_doc_entwurf",
                pic: "sheet",
                name: "ResignationLetter_DRAFT_final_v3.docx",
                intro: "Last modified 14 months ago. Not sent.",
                paragraphs: [
                    "'Dear Dr Wichtig,",
                    "I hereby give notice to end my present employment, duly and within the notice period, with effect from'",
                    "<em>The sentence ends there. The document sits in the employee's personal folder and has been opened three times since, but not altered. System monitoring logs every one of those sessions and scores them positively as 'engagement with one's own future'.</em>"
                ]
            }
        ]
    }
};
