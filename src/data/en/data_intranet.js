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
        // What stands on the start page before the first article, another one
        // every day of the career (intranet_pages.js). A new one goes on the end.
        welcome: [
            { title: "Welcome to Q4!", text: "Our pivot to the \"AI-powered blockchain solution\" was a complete success! Even though our product team is still working out what exactly that means for our core software, marketing has already collected three industry awards for it. Remember: we are agile. We promise the future and deliver it as soon as it arrives." },
            { title: "We are growing!", text: "Three departments joined us in the last quarter. We have since met two of them. The third asks people to stop turning off its lights in the evening." },
            { title: "Our new mission statement is here", text: "Eighteen months, four agencies, one sentence: 'Together, more.' More of what will be added in the next financial year, funds permitting." },
            { title: "Thank you for your feedback", text: "We asked what we could do better, and 84 per cent of you replied. We have improved the question accordingly." },
            { title: "We are now paperless", text: "The changeover is complete. The leaflet about it (36 pages, please read both sides) is available at every printer." },
            { title: "A new culture of error, starting today", text: "Anyone who makes a mistake may be proud of it and reports it in writing by twelve o'clock. Anyone who makes none reports that too. We will then help." },
            { title: "Award-winning!", text: "GlobalCorp is 'Employer of the Year' in the category 'Took Part'. The certificate hangs in the foyer. The frame goes back on Friday." },
            { title: "Management's door is open", text: "With immediate effect, all colleagues may speak to Dr Wichtig in person, every Thursday from 12:00 to 12:01. Please form a queue and be brief as a group." }
        ],
        facility: [
            "The door to the main server room sticks from time to time. Egon the caretaker asks that people stop hitting it with the fire extinguisher. For now, please use the unsecured side entrance.",
            "The lift is currently stopping between the floors as well. According to the manufacturer this is not a fault but part of the comfort package.",
            "The light in the stairwell goes out after forty seconds. Egon recommends hurrying or singing, so that people can hear you.",
            "The smell on the second floor has been found. It was in the drawer of a colleague who has been on holiday since April. Egon has sent the drawer on holiday too.",
            "The heating can be adjusted again. From where is still being investigated.",
            "The car park has new markings. There are now two more spaces. On the other hand, no car fits into any of them.",
            "The drilling noises in the wall have stopped. Nobody had been drilling. Egon is getting to the bottom of it, with a drill.",
            "The revolving door in the foyer turns in both directions again, though not at the same time. Please agree among yourselves."
        ],
        page: {
            kind: "panel",
            facilityTitle: "Facility Update",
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
            // Every week another motto, the first without one. The dishes stay
            // what they are: GlobalCorp FM reads them out by the weekday, and
            // those spots are recorded. [Menu 1, menu 2] of each day.
            mottos: [
                {
                    id: "italy", lead: "This week's motto: Bella Italia. The dishes stay the same, the napkins are green, white and red.",
                    notes: {
                        mon: ["The right dish for once, by coincidence.", "Lentils al dente. So is the roll."],
                        tue: ["With a basil leaf. Please pass the leaf on.", "Practically a risotto, only separate."],
                        wed: ["The kitchen formally apologises to Italy.", "With a memory of balsamic vinegar."],
                        thu: ["'Milanese' today. It is the same schnitzel, we just pronounce it differently.", "Minestrone, as far as that is possible with one ingredient."],
                        fri: ["Frutti di mare, in finger form.", "Cold pizza, rolled up."]
                    }
                },
                {
                    id: "region", lead: "This week's motto: Short Distances. All ingredients come from within forty metres.",
                    notes: {
                        mon: ["The pasta comes from the left-hand shelf, the sauce from the right.", "Some of you will know the roll from last week."],
                        tue: ["The potatoes come from the freezer in the basement, vineyard: compartment 3.", "Defrosted in-house, stirred by hand."],
                        wed: ["The pineapple has come furthest: basement, right at the back.", "Freshly picked out of the bag."],
                        thu: ["Breaded by hand, within sight of the counter.", "The water comes from our own tap."],
                        fri: ["Caught in the freezer.", "Rolled where you are standing."]
                    }
                },
                {
                    id: "stars", lead: "This week's motto: Fine Dining. There is less of it, but the plates are bigger.",
                    notes: {
                        mon: ["Eleven strands of spaghetti with their sauce.", "The lentils have been counted. The roll will be explained to you."],
                        tue: ["Deconstructed: the curry follows later.", "One floret on a bed of rice. Please keep your voices down."],
                        wed: ["The chicken is introduced at the table.", "Three grains of sweetcorn, hand-picked. There have always been three."],
                        thu: ["Schnitzel, scent of schnitzel, schnitzel foam. The foam was an accident.", "Essence of potato, formerly potato soup."],
                        fri: ["Four fingers of fish, served one after the other.", "Open wrap. It came open by itself."]
                    }
                }
            ],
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
                    "we have a mascot! Stefan is a stone, he lies in the corridor on the first floor, and he embodies everything we stand for: he is stable, he listens, and he has no overtime owing. He even has a mailbox of his own by now: s_stone@globalcorp.internal.",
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
       THE INTERVIEWS
       Eight issues, the CEO and somebody else in turn, one a working day, in the career's own order
       (engine_portal). Each puts one extra question before the closing one
       if there is something to ask about, and carries an editorial note for
       anyone who has taken root on the network.
       ================================================================ */
    vision: {
        /* --------------------------------------------------------------
           Every issue is whole: who asks (`interviewer`), who answers
           (`speaker`, the person `who`), the pairs, and what only some players get to read -
           `boss` after a negotiation he lost, `good` and `bad` by how he
           takes to Müller, `talk` once a development talk has been held (ASKED_TOO in
           portal.js says who has which), `editorNote` for anyone with root. The extra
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
                    id: "visionary", who: "wichtig",
                    badge: "Exclusive interview",
                    headline: "\"If the ocean is a cloud, we are the windsurfing instructor.\"",
                    standfirst: "An extended conversation with our CEO, Dr Wichtig, from the current issue of 'Tech Visionary Quarterly'.",
                    interviewer: "Interviewer",
                    speaker: "Dr Wichtig",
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
                {
                    id: "closing", who: "markus",
                    badge: "From the trade press",
                    headline: "\"A no is a yes that's still stuck in traffic.\"",
                    standfirst: "Markus, Head of Sales, in conversation with 'Closed!', the magazine for people with headsets. Conducted in the car, because the reception is best there.",
                    interviewer: "Closed!",
                    speaker: "Markus",
                    turns: [
                        { q: "What is your secret?", a: "Listening. I listen to the client until he draws breath. Then it's my turn." },
                        { q: "What do you actually sell?", a: "What do you need?" },
                        { q: "We only wanted to know what your company makes.", a: "Exactly that. That's what we make. When do you need it by?" },
                        { q: "It is said that you sell products that don't exist yet.", a: "I like the 'yet', I'm putting that in. Look, the future doesn't exist yet either, and everybody still has a calendar." },
                        { q: "And if IT says it can't be done?", a: "I've never heard that one. I hang up first. <em>(The phone rings. He hangs up.)</em>" },
                        { q: "You have just driven past our exit.", a: "That wasn't an exit. That was an opening offer." },
                        { q: "One last question: what would you never sell?", a: "This car. <em>(pause)</em> What are you paying?" }
                    ],
                    good: { question: "Whom in the building do you rely on?", answer: "Miller, IT. On Monday I tell him what we can do, and on Wednesday we can do it. What he does on Tuesday, I've never asked." },
                    bad: { question: "Is there anybody in the building who holds you back?", answer: "One. He says: 'We haven't got a server for that.' I say: 'Then take two.' He hasn't said hello since." },
                    editorNote: "Editor's note: on the way back our reporter signed a subscription to our own magazine, arranged by Markus. An account with full access cancelled it during the night. The reporter says thank you."
                },
                /* A golf magazine that has looked up his handicap. */
                {
                    id: "golf", who: "wichtig",
                    badge: "From the trade press",
                    headline: "\"I do not lose balls. I release them.\"",
                    standfirst: "Dr Wichtig in conversation with 'Fairway & Leadership', the magazine for decision-makers with a club card. Recorded over a round of eighteen holes.",
                    interviewer: "Fairway & Leadership",
                    speaker: "Dr Wichtig",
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
                {
                    id: "form", who: "sabine",
                    badge: "The Questionnaire",
                    headline: "\"I can close a door in such a way that people say thank you afterwards.\"",
                    standfirst: "In every issue somebody from the company fills in our questionnaire. This time it is Sabine from Human Resources. She designed it herself years ago and finds it too long.",
                    interviewer: "Question 1",
                    speaker: "Sabine",
                    turns: [
                        { q: "Name and department?", a: "Sabine, Human Capital. It used to be called 'Personnel', and before that 'the people'." },
                        { q: "What do you value most in your colleagues?", a: "Complete paperwork." },
                        { q: "Your greatest strength?", a: "I can close a door in such a way that people say thank you afterwards." },
                        { q: "Your greatest weakness?", a: "We put that question to applicants. I know what we do with the answers." },
                        { q: "How many people have you dismissed?", a: "None. We speak of farewells. There is a candle for that, and two forms." },
                        { q: "How do you bring joy to others?", a: "With courgettes. <em>(Editor's query: 'In a cake?')</em> That too." },
                        { q: "What does your own personnel file say?", a: "That I am not allowed to see it. Page 3, at the bottom." },
                        { q: "What else would you like to say to the staff?", a: "My door is always open. It is jammed. The ticket has been with IT since March." }
                    ],
                    talk: { question: "What makes a good development talk?", answer: "That both sides survive it. Mr Miller had one recently. He came out with a new title and asked at Reception whether it could be exchanged." },
                    editorNote: "Editor's note: question 9 was 'How secure are our personnel files?'. Sabine had entered 'very'. An account with full access has turned that into 'very kind of you to ask'."
                },
                /* Two nine-year-olds. Short questions, and he has nothing to hide behind. */
                {
                    id: "school", who: "wichtig",
                    badge: "From the school paper",
                    headline: "\"I am the one who says that the others are doing it.\"",
                    standfirst: "Class 4b came to see us on careers day. Mia and Jonas interviewed our CEO for their school paper, 'The Pencil Case'. The press office could not be there, it had gone to fetch ice cream.",
                    interviewer: "Mia and Jonas",
                    speaker: "Dr Wichtig",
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
                        { q: "The note on your screen says 'ceo_wichtig'. What does that mean?", a: "That is me, in short. <em>(turns the screen to the wall)</em> Copying counts as teamwork here, by the way." },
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
                {
                    id: "people", who: "egon",
                    badge: "People in the Building",
                    headline: "\"Nope.\"",
                    standfirst: "In our series 'People in the Building' Chantal talks to colleagues about what drives them. Today: Egon the caretaker. Ninety minutes had been set aside.",
                    interviewer: "Chantal",
                    speaker: "Egon",
                    turns: [
                        { q: "Egon, to me you are the root this whole building grows out of. How does that feel?", a: "Back hurts." },
                        { q: "Fascinating! And when you walk into this energy in the morning, what is your very first thought?", a: "Who did that." },
                        { q: "I'm hearing so much mindfulness there. What gives you something to hold on to?", a: "Wall plugs. Eight mil." },
                        { q: "And what happens when you simply let go?", a: "Falls down." },
                        { q: "Wow. I'm just going to let that sink in for a moment.", a: "<em>(He goes and changes a light bulb and comes back.)</em> Done?" },
                        { q: "Is there anything you have never told anybody?", a: "Yes." },
                        { q: "Would you like to share it with us?", a: "Nope." },
                        { q: "Then to finish, quite spontaneously: what is happiness to you?", a: "When it doesn't leak." }
                    ],
                    good: { question: "Whom in the building would you trust with your bunch of keys?", answer: "Miller. Five minutes." },
                    bad: { question: "Is there anybody you would still like to say something to?", answer: "Miller. He knows what." },
                    editorNote: "Editor's note: the conversation took four minutes, light bulb included. The draft, which can only be reached with full access, still contains the question about Egon's favourite colour. Answer: 'Primer'."
                },
                /* The reporter was stuck in traffic. */
                {
                    id: "himself", who: "wichtig",
                    badge: "On our own behalf",
                    headline: "\"I did not go easy on myself.\"",
                    standfirst: "The reporter from 'Boardroom Today' was stuck in traffic. Dr Wichtig had already kept the hour free, so he did the interview himself. Both sides speak of an open atmosphere.",
                    interviewer: "Dr. Wichtig (asking)",
                    speaker: "Dr Wichtig (answering)",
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
                },
                {
                    id: "receipts", who: "chantal",
                    badge: "Minutes of the Accounts Department",
                    headline: "\"That isn't glitter. That's infrastructure.\"",
                    standfirst: "Ms Elster had questions about the Feel-Good department's expenses claim. Chantal took the appointment for an interview and cleared it for publication.",
                    interviewer: "Ms Elster",
                    speaker: "Chantal",
                    turns: [
                        { q: "Item 4: 'Crystals, 312 euros'.", a: "Oh, we're going really deep right away, I like that! They stand in the corners and hold the mood in the room." },
                        { q: "Where was the mood before?", a: "<em>(long pause)</em> Those are exactly the questions we need here." },
                        { q: "Item 9: 'Glitter, organic, six kilos'.", a: "That isn't glitter. That's infrastructure." },
                        { q: "It is in my keyboard.", a: "You see, it chooses its people." },
                        { q: "Item 12: 'Breathing together, two hours, 180 euros'. Breathing is free of charge.", a: "Breathing in, yes." },
                        { q: "I am striking out item 12.", a: "I'm sensing some resistance. Shall we have a look where in the body it sits?" },
                        { q: "In the folder marked 'Rejected', second shelf from the left.", a: "So strong of you to be able to name that." },
                        { q: "Please sign here that you have taken note of this.", a: "With a heart or without? <em>(She signed with a heart. The form had to be issued again.)</em>" }
                    ],
                    good: { question: "Under 'Witnesses' it says here: 'Miller, IT'.", answer: "He was there for the breathing! Well, he was standing in the room and he breathed. I think that counts." },
                    bad: { question: "Item 15: 'Karma cleansing after contact with Miller, IT, 40 euros'.", answer: "That was a friendly rate. It was really three chakras and a carpet." },
                    editorNote: "Editor's note: item 17 ('Laptop, colour holo pink, 2,899 euros') is missing from the published version. It was removed by an account with full access that evidently felt sorry for Ms Elster."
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
        // The deals that travel (8.3): one a day, in the career's own order
        // (engine/sales.js). Today Markus wants a sign-off, tomorrow it is a
        // pilot, and from the day after the wall says what became of it - by the
        // answer Miller gave. No answer counts as a yes, so `out.yes` must not
        // say that he agreed. Not one of the three is always the good one.
        // A new deal goes on the end: twenty are four weeks without a repeat.
        pool: [
            {
                id: "dentist", pic: "cloud", customer: "Dr Bohrmann, Dental Practice", product: "Silent Cloud",
                promise: "The cloud operates without any noise whatsoever and may be left running during treatment.",
                note: "They asked whether it hums. I kept perfectly still for ten seconds. Signed!",
                ask: "Can we get the cloud quiet?",
                pilot: "The practice is testing. Two patients have fallen asleep in the waiting room, one in the chair.",
                re: { yes: "Knew it! I'll put 'whisper-quiet'.", ask: "Where the cloud is? Good question. I thought at your place.", no: "Fine. Then I'll sell the humming as relaxation." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "The server now stands in the waiting room behind the aquarium. It hums. The patients think it is the fish." },
                    ask: { tone: "pilot", badge: "Ordered twice", text: "On enquiry it turned out that the practice had wanted a new compressor. It is now getting both. The compressor is louder." },
                    no: { tone: "bad", badge: "Fell through", text: "The client has gone to a competitor. Their cloud whistles." }
                }
            },
            {
                id: "weather", pic: "bulb", customer: "Nordstadt Lido", product: "Weather as a Service",
                promise: "Sunshine on at least forty opening days, otherwise a credit note.",
                note: "The sky carries the risk. I haven't listed it as a party to the contract.",
                ask: "Can we do weather?",
                pilot: "First day of testing: cloudy. The lido has raised a ticket.",
                re: { yes: "You've just promised weather. I have that in writing!", ask: "'What sort of weather?' That's how a professional talks. I'll check.", no: "Then I'll sell just the forecast and leave out the 'fore'." },
                out: {
                    yes: { tone: "good", badge: "Running, amazingly", text: "The sun has been shining on the lido for three days. The ice cream parlour across the road would like to buy in. The market garden next door is suing." },
                    ask: { tone: "good", badge: "Renegotiated", text: "The contract now simply says 'weather'. We have delivered without interruption ever since." },
                    no: { tone: "dead", badge: "Cancelled", text: "The lido cancelled and closed on the same day because of rain. Markus calls that proof." }
                }
            },
            {
                id: "seniors", pic: "key", customer: "Sunset Glow Retirement Home", product: "Passwordless Password",
                promise: "Signing in requires no password. The password for this will be sent by post.",
                note: "They loved it. Three of them wrote it down straight away.",
                ask: "Can it work without a password, but securely?",
                pilot: "The post with the passwords has arrived. It was raffled off at bingo.",
                re: { yes: "Brilliant! I'll say it's so secure there isn't even a password in it.", ask: "What it is they're signing in to? Hang on, I'll ring them again.", no: "Understood. Then without the 'less'." },
                out: {
                    yes: { tone: "pilot", badge: "Room to grow", text: "347 sign-ins on the first day, all of them by Mr Pohl. He thinks it is nice that somebody greets him by name." },
                    ask: { tone: "dead", badge: "Void", text: "The home does not have any computers. It was simply pleased that somebody had come to visit." },
                    no: { tone: "bad", badge: "Lost", text: "The home has introduced a system of its own. It is a key. It hangs on a hook." }
                }
            },
            {
                id: "funeral", pic: "calendar", customer: "Hush & Son, Funeral Directors", product: "Lifetime Licence",
                promise: "The licence is valid for life. It can be extended.",
                note: "I said 'returning customers'. After that it went very quiet.",
                ask: "Do we have anything that lasts for ever?",
                pilot: "The client is enquiring about the end of the term. He is asking professionally.",
                re: { yes: "For ever! I'm printing that on the invoice.", ask: "Whose life is meant? I did in fact leave that open.", no: "Then I'll sell them a licence on demand." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "The firm mostly uses the appointments calendar. So far no client has cancelled." },
                    ask: { tone: "pilot", badge: "Clarified", text: "The licence now ends with the contracting party. Hush & Son call that standard practice in the trade." },
                    no: { tone: "dead", badge: "Laid to rest", text: "The client sent condolences, with a card. It hangs in Sales and is in very good taste." }
                }
            },
            {
                id: "railway", pic: "clock", customer: "Platform 9 Model Railway Club", product: "Real-Time Logistics for Rail Traffic",
                promise: "All of the client's trains are tracked worldwide, around the clock.",
                note: "Huge client! 212 locomotives! We didn't discuss the size.",
                ask: "Can we handle 212 trains at once?",
                pilot: "The client reports a delay of four seconds. There was an announcement.",
                re: { yes: "212 trains! I can already see us at the central station!", ask: "Scale? What do you mean, scale?", no: "212 trains, Miller. You're breaking my heart." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "The system is working perfectly. The real railway has rung up and would like to know how we do it." },
                    ask: { tone: "pilot", badge: "Converted", text: "Markus now knows what 1:87 means. The price has been divided by 87." },
                    no: { tone: "good", badge: "Honorary", text: "The club was touched that somebody was honest for once. It has named an engine after Miller and is paying for the nameplate. The engine is mostly stationary." }
                }
            },
            {
                id: "bowling", pic: "robot", customer: "The All Nine Skittles Club", product: "AI-Powered Throw Analysis",
                promise: "The AI knows before every throw how many skittles will fall.",
                note: "The AI always says nine. It does wonders for morale.",
                ask: "Can the AI do other numbers as well?",
                pilot: "Accuracy: four per cent. Mood in the club: better than ever.",
                re: { yes: "All the others too? Then I'm charging extra!", ask: "How it can tell? From the name of the club, I thought.", no: "Then it stays at nine. Nine is a strong number." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "The club is now called 'All Nine, According to AI' and would like a second licence for the lane next door. It is meant to discourage the neighbours." },
                    ask: { tone: "good", badge: "Improved", text: "The AI now predicts 'nought to nine'. It has not been wrong once." },
                    no: { tone: "bad", badge: "Fell through", text: "The club played without AI and got all nine eleven times. It asks us never to ring again." }
                }
            },
            {
                id: "archive", pic: "drive", customer: "City Archive", product: "Lossless Deletion",
                promise: "Deleted data is preserved in full.",
                note: "The director had tears in his eyes. I passed him the pen quickly.",
                ask: "Delete it, but keep everything. No big deal, right?",
                pilot: "The archive deleted everything as a test and has been looking for it ever since.",
                re: { yes: "You see! Everybody says it can't be done. And you simply say yes.", ask: "Then why delete it? Miller, you don't ask a client that.", no: "Then we'll call it 'keeping' and leave the price as it is." },
                out: {
                    yes: { tone: "bad", badge: "Complaint", text: "Everything is indeed still there. The archive had been hoping to get rid of some of it." },
                    ask: { tone: "pilot", badge: "Two stages", text: "Things are now copied first, then deleted, then the copy is deleted. The archive has taken on two people to do it." },
                    no: { tone: "good", badge: "Filed", text: "The archive has filed the contract. Nobody has been able to find it since, and everyone simply goes on paying." }
                }
            },
            {
                id: "gym", pic: "heart", customer: "Ironheart Gym", product: "Muscle Backup",
                promise: "Training progress is backed up daily and can be restored after the holidays.",
                note: "I demonstrated it on myself. I was asked to put my shirt back on.",
                ask: "A backup is a backup, right?",
                pilot: "One member would like the version from before Christmas back. He is waiting in the changing room.",
                re: { yes: "I knew you worked out as well!", ask: "How you restore it? Orally?", no: "Pity. I'd have liked to back up my version from 2009." },
                out: {
                    yes: { tone: "bad", badge: "Rolled back", text: "After a power cut all the members were back to their version of 2 January. The gym asks us never to back anything up again." },
                    ask: { tone: "pilot", badge: "Restricted", text: "Only the weight is backed up now. There was more of it than expected, and the storage is full." },
                    no: { tone: "good", badge: "Running without us", text: "At the entrance the gym now shows everybody a photo of how they used to look. New memberships have doubled. We get a commission, and nobody dares to ask what for." }
                }
            },
            {
                id: "waterworks", pic: "drip", customer: "South City Waterworks", product: "Wi-Fi on Tap",
                promise: "Internet in every room with a tap.",
                note: "Water conducts. I still know that from school.",
                ask: "Water does conduct, doesn't it?",
                pilot: "The connection is up. So is the water, to the ankles, in the test household's kitchen.",
                re: { yes: "Physics! I love it when you agree with me.", ask: "Whether we mean the water or the pipe? Isn't that the same thing?", no: "Then I'll say the Wi-Fi isn't quite watertight yet." },
                out: {
                    yes: { tone: "bad", badge: "It's running", text: "Markus means the internet. The waterworks mean down the stairs." },
                    ask: { tone: "good", badge: "Running", text: "Officially we now mean the line. It already existed, it is called a telephone cable. The client is astounded." },
                    no: { tone: "dead", badge: "Turned off", text: "The waterworks turned it off. First the water, then the conversation." }
                }
            },
            {
                id: "orchestra", pic: "music", customer: "City Orchestra", product: "Mute Function for Brass Instruments",
                promise: "Every musician can be muted individually from outside.",
                note: "The conductor signed at once. With the baton.",
                ask: "A mute button for a tuba. Doable?",
                pilot: "At the first rehearsal everybody was mute. There was applause from the violas.",
                re: { yes: "I can't hear a thing already!", ask: "Who presses it? Well, everybody wants to press it.", no: "Then I'll just offer them some very good doors." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "First concert with a mute button. The paper praises the bold rests, above all the one lasting forty minutes." },
                    ask: { tone: "bad", badge: "Escalated", text: "The button is now with the musicians. They pressed it once, and the conductor has not said anything since." },
                    no: { tone: "bad", badge: "Called off", text: "The orchestra called it off by telephone. What with the tuba, we only caught half of it." }
                }
            },
            {
                id: "shipping", pic: "parking", customer: "Hansen Shipping", product: "Parking Assist for Container Ships",
                promise: "The ship parks itself at the touch of a button, in reverse as well.",
                note: "My car can do that too. The ship is just longer.",
                ask: "It's just like a car, isn't it?",
                pilot: "The ship is parked. It is parked in two harbours.",
                re: { yes: "And does it beep? Please tell me it beeps.", ask: "How long? I wrote down 'long'.", no: "The captain said the same. You two would get on." },
                out: {
                    yes: { tone: "bad", badge: "Run aground", text: "The ship now stops of its own accord, mostly in front of islands. The company is selling it as a cruise." },
                    ask: { tone: "pilot", badge: "Being measured", text: "The ship is 366 metres long. The system is still looking for a space." },
                    no: { tone: "dead", badge: "Cast off", text: "The captain goes on parking by hand. He says to tell us that this is the job." }
                }
            },
            {
                id: "sheep", pic: "crowd", customer: "Woolweaver Sheep Farm", product: "Herd Management 4.0",
                promise: "Every sheep is given a personal user account.",
                note: "340 new users in one go! The quarter is saved!",
                ask: "340 accounts by tomorrow, yes?",
                pilot: "All accounts have been created. 338 sheep have forgotten their password.",
                re: { yes: "You're the best! Nearly all of them are called Bertha, by the way.", ask: "Who types? Miller, they've got hooves.", no: "340 licences, and you're thinking of the sheep." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "The herd is our most active client. The administrator is the dog, and he takes it very seriously." },
                    ask: { tone: "bad", badge: "Overloaded", text: "The shepherd now signs in all 340 one by one in the morning. When he has finished, he signs them out again." },
                    no: { tone: "dead", badge: "Strayed", text: "The client has gone. There is now a gap in Markus' growth curve, and it is shaped like a sheep." }
                }
            },
            {
                id: "escape", pic: "door", customer: "Cellar 13 Escape Room", product: "One-Click Exit",
                promise: "Every user gets out again with a single click.",
                note: "A quick exit is THE selling point. They gave me a very odd look.",
                ask: "One click and you're out. Can we manage that?",
                pilot: "The first group had finished after eleven seconds. Four of those were the button.",
                re: { yes: "Out with one click! I'm as good as in.", ask: "What they do for a living? Something with rooms.", no: "You mean they don't want to get out? Miller, everybody wants to get out." },
                out: {
                    yes: { tone: "bad", badge: "Too quick", text: "All the guests are out at once. By now so is the owner, of business." },
                    ask: { tone: "good", badge: "Booked out", text: "The button was hidden in the third room. Nobody has come out since. Two colleagues from Sales are still in there." },
                    no: { tone: "good", badge: "Rebuilt", text: "The client bought our old login window instead. Nobody has ever got into that." }
                }
            },
            {
                id: "bees", pic: "bolt", customer: "Buzzbrook Apiary", product: "Swarm Intelligence",
                promise: "The client is given access to genuine swarm intelligence.",
                note: "He says he already has a swarm. Perfect, that makes him a returning customer!",
                ask: "Do we have a swarm?",
                pilot: "We delivered Kevin and two interns. The bees are training them up at the moment.",
                re: { yes: "Very good. How many of you are there down there, actually?", ask: "What the man does for a living? Something with honey, why?", no: "Then I'll send him the department meeting. That drones on too." },
                out: {
                    yes: { tone: "bad", badge: "Sent back", text: "The bees put our people out of the door after an hour. Professionally it had been all right, we were told, but as people." },
                    ask: { tone: "good", badge: "Reversed", text: "We now rent the client's swarm. It attended the last department meeting and was the only one with a result." },
                    no: { tone: "pilot", badge: "Bartered", text: "No contract, but the beekeeper now supplies the kitchenette. The honey is in the cupboard, the client in the statistics." }
                }
            },
            {
                id: "notary", pic: "pen", customer: "Seal & Partners, Notaries", product: "The Signature of the Future",
                promise: "Documents sign themselves.",
                note: "I put the contract down and waited. After ten minutes I helped it along.",
                ask: "Can documents do that by themselves?",
                pilot: "Three documents have signed one another. One of them would like to withdraw.",
                re: { yes: "Then sign that for me, please. Or no, wait, it's supposed to do it itself.", ask: "In whose name? In the nicest one.", no: "Pity. I'd hoped my expenses would do it too." },
                out: {
                    yes: { tone: "bad", badge: "Contested", text: "Overnight the system married two files to each other. The notaries send their congratulations and are suing." },
                    ask: { tone: "pilot", badge: "By proxy", text: "The documents now sign 'p.p.'. On whose behalf is still being established." },
                    no: { tone: "good", badge: "Relieved", text: "The notaries are glad we refused. They had only signed to be polite and now pay out of gratitude." }
                }
            },
            {
                id: "disco", pic: "moon", customer: "Delirium Nightclub", product: "Dark Mode",
                promise: "From the start of the contract all rooms are equipped with a dark mode.",
                note: "Easy. Lights off. Twelve thousand a month.",
                ask: "We do have dark mode, don't we?",
                pilot: "Dark mode is active. Two guests have been looking for the exit since yesterday, dancing as they go.",
                re: { yes: "And next quarter I'll sell them light mode!", ask: "Whether they already have a light switch? Please don't ask that out loud.", no: "Then it's a power cut with an invoice." },
                out: {
                    yes: { tone: "good", badge: "Running", text: "It is now so dark that nobody can see how empty the place is. It has been full ever since." },
                    ask: { tone: "bad", badge: "Seen through", text: "The question about the switch gave the client the idea of the switch." },
                    no: { tone: "bad", badge: "Fell through", text: "The nightclub took advice at a DIY store. €4.99, one-off." }
                }
            },
            {
                id: "dogs", pic: "paw", customer: "Sit & Stay Dog School", product: "Voice Control",
                promise: "The system responds reliably to 'sit', 'down' and 'off'.",
                note: "The trainer said 'off', and the projector went off. Coincidence, but what a coincidence!",
                ask: "Does the system obey commands?",
                pilot: "The system goes down on command. It does not respond to 'here', it is in the data centre.",
                re: { yes: "Good boy, Miller! Sorry. I was still in the meeting.", ask: "Who it obeys? It ought to obey everybody. Is that a problem?", no: "Off? Just like that, off? All right then. Off." },
                out: {
                    yes: { tone: "bad", badge: "Off", text: "At the first 'off' the entire system went off. So did 23 dogs, in all directions." },
                    ask: { tone: "good", badge: "Running", text: "The system now obeys only whoever has the treats. The trainer says it is no different with people." },
                    no: { tone: "good", badge: "Retrained", text: "The school goes on working with dogs, and as of late with our sales department. Markus can now stay seated for almost a minute." }
                }
            },
            {
                id: "monastery", pic: "mic", customer: "St Hush's Monastery", product: "Digital Assistant with a Vow of Silence",
                promise: "The assistant does not reply, around the clock.",
                note: "At last a client we can supply with exactly what we've got!",
                ask: "Not replying. We can do that, can't we?",
                pilot: "The assistant is reliably silent. First feedback from the monastery: none.",
                re: { yes: "You replied! That is exactly what it isn't allowed to do.", ask: "A question to a silent order. Well, have fun.", no: "Please tell them that yourself. Oh, I see. Yes. Tricky." },
                out: {
                    yes: { tone: "good", badge: "Total success", text: "The monastery is very satisfied. Presumably." },
                    ask: { tone: "pilot", badge: "Silent", text: "Our question was answered with silence. It is still going on and seems friendly." },
                    no: { tone: "bad", badge: "Gone quiet", text: "The monastery is silent without a contract again. Sales listens in every day all the same." }
                }
            },
            {
                id: "movers", pic: "trolley", customer: "Heave Removals", product: "Cloud to Go",
                promise: "The cloud is delivered to your door, fourth floor included.",
                note: "It doesn't weigh anything, I said. Everybody laughed. So did I.",
                ask: "A cloud on the fourth floor, that works?",
                pilot: "The cloud is on its way. It took a vase with it on the stairs.",
                re: { yes: "And who's carrying? Oh, the lads will sort that out on site.", ask: "What it weighs? Miller. It's a cloud.", no: "Third floor? Second? Miller, I'm negotiating here!" },
                out: {
                    yes: { tone: "bad", badge: "Delivered", text: "Two server cabinets were delivered, 640 kilos. Parts of the fourth floor are now the third." },
                    ask: { tone: "good", badge: "Installed", text: "What was delivered was a note with the cloud's address. The client praises the weight and the easy assembly." },
                    no: { tone: "pilot", badge: "Self-collection", text: "Heave came and collected our cloud themselves. Egon has been looking for his drinks machine ever since." }
                }
            },
            {
                id: "fortune", pic: "eye", customer: "Madame Zora, Life Guidance", product: "Predictive Maintenance",
                promise: "Faults are reported before they occur.",
                note: "She knew I was coming. I doubled the price. She knew that too.",
                ask: "Do we predict faults?",
                pilot: "Madame Zora reported a fault for Thursday. Thursday was the fault.",
                re: { yes: "She said you'd say yes!", ask: "She says the answer to your question is seventeen.", no: "She already knew that as well. She sends her regards." },
                out: {
                    yes: { tone: "bad", badge: "Reversed", text: "We now pay Madame Zora. Her accuracy is considerably better than that of our monitoring." },
                    ask: { tone: "good", badge: "Running", text: "It was seventeen licences. How she knew that before we did is being looked into by Controlling." },
                    no: { tone: "dead", badge: "Foreseen", text: "Madame Zora had already filed our refusal the week before." }
                }
            }
        ],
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
            // the deals that travel (engine/sales.js)
            signTitle: "Technical sign-off",
            signText: "Markus sold something last night. For it to count as feasible he needs a word from IT.",
            signNone: "No reply counts as enthusiasm.",
            promiseLabel: "Contractually guaranteed:",
            noteLabel: "Markus writes:",
            replyLabel: "Markus replies:",
            standLabel: "Status:",
            saidLabel: "Technical sign-off:",
            pilot: "Pilot phase",
            clear: { yes: "We can do that", ask: "Ask a question", no: "Can't be done" },
            said: { yes: "agreed", ask: "queried", no: "refused" },
            saidLong: {
                yes: "given by Miller, IT",
                ask: "queried by Miller, IT",
                no: "refused by Miller, IT. Sales is taking this as a suggestion.",
                none: "no reply, which counts as enthusiasm"
            },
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
        // The jobs in the house (8.3), one a day beside the login, in the
        // career's own order: twenty are four weeks. `r` is what comes back when
        // he puts himself down for it. A new one goes on the end.
        jobs: [
            { id: "silence", title: "Head of the Silent Room", dept: "Feel-Good", text: "You make sure that nothing happens in the silent room. Experience with nothing is an advantage.", r: "Your application was received with silence. We take that as a good sign." },
            { id: "nodder", title: "Full-Time Nodder", dept: "Management", text: "Attendance at up to eleven meetings a day. You nod when the boss draws breath. Please use up any opinions of your own before you start.", r: "Dr Wichtig saw your application and nodded. We are now checking whether the post has already been filled." },
            { id: "cable", title: "Cable Officer, Third Floor", dept: "Facility Management", text: "There is something lying under the desks. You find out what it is and where it leads.", r: "Rejected. You are already responsible for that. We didn't know either." },
            { id: "plant", title: "Holiday Cover for a Pot Plant", dept: "Reception", text: "Two weeks of standing at the window and looking healthy. The company will see to the watering.", r: "Many thanks. We have decided in favour of somebody with more leaves." },
            { id: "button", title: "Button Presser (temporary)", dept: "IT", text: "The button is red. The post is temporary, until somebody presses it.", r: "The post no longer exists. Kevin was in the room for a moment." },
            { id: "minutes", title: "Minute-Taker for Meetings Without a Result", dept: "Project Office", text: "You write down what nobody said. Please enclose three blank pages as a sample of your work.", r: "Your samples convinced us. Unfortunately somebody used them as printer paper." },
            { id: "sorry", title: "Apology Specialist", dept: "Customer Care", text: "Ms Plomp needs support on the telephone. We are sorry that we have to advertise this post.", r: "We are truly sorry. You see? That is how it's done. You should have started with that." },
            { id: "shadow", title: "Shadow to the Management", dept: "Management", text: "Dr Wichtig wishes to be followed. Two paces behind, six when the sun is low.", r: "You are on the shortlist. Please come for interview at twelve noon, when the conversation is shortest." },
            { id: "fridge", title: "Fridge Guard", dept: "Accounts", text: "On duty over lunch, torch provided. Being hungry is grounds for exclusion.", r: "Ms Elster has checked your name against a list. It was not the list of applicants." },
            { id: "interpreter", title: "Interpreter Sales – IT", dept: "Sales", text: "Languages: fluent Markus, written and spoken reality. You translate 'practically running already' in both directions.", r: "Markus has read your application and already assured the client that you exist." },
            { id: "lift", title: "Voice of the Lift", dept: "Facility Management", text: "You announce the floors. We are looking for somebody who also sounds reassuring in between.", r: "The interview will be held in the lift. Bring something to drink." },
            { id: "applause", title: "Applause on Call", dept: "Marketing", text: "You start clapping. It has to be exactly the right moment, or Dr Wichtig claps himself.", r: "Chantal applauded your application. Too early, unfortunately." },
            { id: "forecast", title: "Futurologist, Retrospective", dept: "Strategy", text: "You predict what should have happened last quarter. We need the results by yesterday.", r: "We already turned you down last month. Please have another look there." },
            { id: "stamps", title: "Keeper of the Stamps", dept: "Accounts", text: "You look after 34 rubber stamps, two of which jam. Access to the ink pad is a matter of trust.", r: "RECEIVED. URGENT. COPY. PAID. The new colleague is still practising." },
            { id: "watchman", title: "Night Watchman (daytime)", dept: "Facility Management", text: "Nothing happens here at night. We are looking for somebody who can manage that during the day as well.", r: "Egon says he knows you. He said nothing for a very long time while doing so. We are still evaluating that." },
            { id: "printer", title: "Attachment Figure for a Printer", dept: "Central Purchasing", text: "The printer on the third floor is shy of strangers. You speak calmly and stay even when it flashes.", r: "The printer has pulled in your application. We can't get it out." },
            { id: "spare", title: "Spare for All Eventualities", dept: "Human Capital", text: "You sit on a chair in the corridor. If somebody drops out, you move over. Please bring a chair.", r: "We like your chair very much. May we keep it?" },
            { id: "gossip", title: "Office Grapevine, Early Shift", dept: "Reception", text: "You know beforehand what is going to happen and act surprised afterwards. Training by Gabi.", r: "Gabi already knew that you would apply. She also knows how it will turn out, and has put a biscuit there for you." },
            { id: "taster", title: "Food Taster", dept: "Canteen", text: "You eat first. The others watch for ten minutes. No qualification required, insurance is.", r: "You're hired! One moment. Your predecessor has been in touch. He can stand again." },
            { id: "successor", title: "Systems Administration (successor)", dept: "IT", text: "As soon as possible. The post is still filled, and the holder knows nothing about this. We ask for discretion.", r: "Many thanks, Mr Miller, for your application for your job. Your documents are good. What we still need is somebody to say something nice about you." }
        ],
        page: {
            kind: "records",
            // Which user name opens which record. See the German file for
            // why this cannot live in the component: the second name is read
            // off the support line, so the two have to move together.
            accounts: [
                { user: "j_schnoesel", record: "schnoesel" },
                { user: "miller", record: "mueller" },
                { user: "s_stone", record: "stefan" },
                { user: "ceo_wichtig", record: "wichtig" }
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

            // The signed forms of the development talks (talk.js), put together
            // while the file is drawn, and what else the file remembers (8.3).
            forms: { name: "DevelopmentTalk_{n}.pdf", intro: "Held on working day {day}. Signed by both, read by neither.", title: "New title:", pay: "Remuneration:", goal: "Agreed target:" },
            titlesLabel: "Titles so far",
            jobTitle: "Internal Vacancies",
            jobApply: "Apply",
            jobLog: "Internal applications",
            dealLog: "Technical sign-offs",
            // Two more behind the same password (8.3). Stefan's user name is in
            // Chantal's post about him, Dr. Wichtig's in Stefan's file and in
            // the interview of the school paper.
            stefan: {
                recordId: "#0001-S",
                pic: "stone",
                name: "Stefan",
                role: "Mascot, first-floor corridor",
                status: "Status: permanent (probation passed)",
                master: [
                    { label: "Agreed salary", value: "€0.00 gross / month", tone: "amber", note: "(Doubled after probation.)" },
                    { label: "Home address", lines: ["First-floor corridor, left", "between copier and emergency exit"] },
                    { label: "Working hours", value: "168 hours / week", tone: "red", note: "(No complaint has been received.)" },
                    { label: "Holiday entitlement", value: "30 days / year", note: "(Not claimed so far.)" },
                    { label: "Reports to", value: "ceo_wichtig", note: "(There ought to be a name here. The system only knows user names. Ticket open.)" }
                ],
                documents: [
                    {
                        id: "zwischenzeugnis", pic: "sheet", name: "InterimReference_Stefan.pdf",
                        paragraphs: [
                            "Stefan has been with our company for nine weeks. He has been in his place punctually at all times.",
                            "Even in difficult conversations he has never interrupted anybody. He has reacted calmly to change. His resilience has been tested several times, most recently with a filing cabinet.",
                            "We would take him on again at any time, though half a metre further to the left."
                        ]
                    },
                    {
                        id: "gefaehrdung", pic: "folder", name: "RiskAssessment_Corridor.pdf",
                        intro: "Occasion: four falls in one week",
                        lead: "The following measures have been examined:",
                        items: [
                            "<strong>Relocation:</strong> Stefan was given a hearing and said nothing. The works council regards this as an objection.",
                            "<strong>High-visibility vest:</strong> Is being worn. Two colleagues picked it up because they thought somebody had dropped it. One back has been signed off sick.",
                            "<strong>Training course 'Lifting Your Feet':</strong> 34 participants, two injured.",
                            "<strong>Lighting:</strong> Stefan now has a lamp. People have been tripping over the cable ever since."
                        ]
                    }
                ],
                notes: [
                    { tone: "good", title: "Person of trust", text: "Eleven colleagues confided in him in the first week. Nothing has leaked out. Human Resources has enquired several times." },
                    { tone: "bad", title: "Lack of openness to change", text: "Was registered for three workshops and attended none of them." },
                    { tone: "neutral", title: "Staff survey", text: "Form returned blank. Counted as 'completely satisfied'." },
                    { tone: "good", title: "Days off sick: 0", text: "Best figure in the building. At the staff meeting Dr Wichtig held him up as an example and pointed at Mr Petzold." }
                ]
            },
            wichtig: {
                recordId: "#0000-A",
                pic: "throne",
                name: "Dr Wichtig",
                role: "Management",
                status: "Status: probation (extended for the 31st time)",
                master: [
                    { label: "Agreed salary", value: "##########", tone: "amber", note: "(The column is too narrow. A wider screen is on order.)" },
                    { label: "First name", value: "Dr", note: "(According to the birth certificate. His father had the same one.)" },
                    { label: "Home address", lines: ["not given", "post to his mother, please"] },
                    { label: "Working hours", value: "by feel", tone: "red" },
                    { label: "Holiday entitlement", value: "unlimited", note: "(Of which taken: yes.)" }
                ],
                documents: [
                    {
                        id: "bewerbung", pic: "sheet", name: "Application_Management.pdf",
                        intro: "Received by post, with a bar of chocolate.",
                        paragraphs: [
                            "'Dear Sir or Madam,",
                            "my son is a sweet boy and even at nursery school he liked telling the others what to build. He built less himself. He eats everything except Brussels sprouts. Please see to it that he puts on a jacket when he goes up on the roof.",
                            "I am not enclosing any certificates. He says they are still on their way.",
                            "Yours faithfully, his mother'",
                            "<em>Note by Human Resources: only application received. Invite him.</em>"
                        ]
                    },
                    {
                        id: "stellenbeschreibung", pic: "folder", name: "JobDescription_Management.pdf",
                        intro: "Confidential: core duties (level 99)",
                        lead: "The duties of management comprise:",
                        items: [
                            "<strong>Vision:</strong> One a day. Repeats are permitted as long as the gesture is a different one.",
                            "<strong>Presence:</strong> Is seen without being available. Glass doors have proved useful.",
                            "<strong>Decisions:</strong> Takes them as soon as they have resolved themselves.",
                            "<strong>Technology:</strong> Opens the device. For everything else see the job description for systems administration."
                        ]
                    }
                ],
                notes: [
                    { tone: "bad", title: "Complaints: 112", text: "All duly forwarded to the line manager. He is the line manager. He found them unobjective." },
                    { tone: "neutral", title: "Password reset: 11 times this quarter", text: "To the same one every time." },
                    { tone: "good", title: "Self-assessment", text: "Ticked 'exceeds expectations' in all forty boxes, 'date of birth' included." },
                    { tone: "neutral", title: "Latest searches in the personnel system", text: "'Miller'. 'Miller IT'. 'Miller, is he one of ours'." }
                ]
            },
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
