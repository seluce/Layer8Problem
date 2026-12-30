/**
 * What comes of an excuse (8.2). The sentence he says is data_excuses.js, which
 * is recorded and never changed; everything in here is only read on the screen.
 *
 *   tales    by the id of the excuse (engine/excuses.js):
 *              name   on its card, and where somebody quotes it back at him
 *              done   what he really does then, on the result card. The house
 *                     plays it (stage/src/staging/acts-excuses.js): what
 *                     changes here changes there.
 *              echo   what the house reports of it later, in the ticker
 *              d      his line in the diary that evening
 *   who      by the colleague he says it to: two lines for each sort of excuse,
 *            two for one they have had from him before (`again`), one for when
 *            the scene comes back (`back`, with {name}), `own` for the excuses
 *            that are their business, and `call` for the same on the telephone,
 *            by how they take it
 *   nobody   by the pool, when the scene has no colleague in it
 *   back     the line over a scene he has already run from
 *   tells    what the diary says about how it was taken
 */
export const alibis = {
    tales: {
        lasagne: {
            name: "Securing the lasagne",
            done: "You press the lid down until it clicks. Then the four tubs beside it. One of them makes a noise back.",
            echo: "The fridge regulations have been amended: lids are now to be pressed down twice. Inspections will be carried out by Mr Miller from IT.",
            d: "Pressed down five lids in the fridge. Four of them are not mine."
        },
        sockets: {
            name: "Counting sockets",
            done: "You go to the table football room and count. There are fourteen. The ninth is painted on, and somebody has left a charger lying in front of it.",
            echo: "Fire Safety reports completion: fourteen sockets in the table football room, one of them painted on. The charger can be collected from reception.",
            d: "Fourteen sockets in the table football room. One of them is painted on. Rather well, actually."
        },
        microwave: {
            name: "Upgrading the microwave",
            done: "You turn the microwave round and look for the switch that says 800 watts. There is a note stuck to the back in Egon's handwriting: 'No.'",
            echo: "For the avoidance of doubt: the microwave in the kitchen delivers 600 watts. Applications for 800 watts are no longer being accepted.",
            d: "There is a note from Egon on the back of the microwave. All it says is 'No', and I knew at once that it was meant for me."
        },
        desk: {
            name: "Waiting for the measuring service",
            done: "You stand beside your desk with one hand on the edge, so that it does not drift any further to the left. No sign of the measuring service.",
            echo: "New in the building: a measuring service for desks. The post was created today, because somebody was waiting for it.",
            d: "Waited a quarter of an hour for the measuring service I had made up. By the end I was properly annoyed with them."
        },
        windows: {
            name: "Cleaning windows",
            done: "In Room 104 you clean a window, from the inside, with your sleeve. The view comes up clear. It is the bins.",
            echo: "Room 104 has a view again. The head of department asks for it to be put back the way it was.",
            d: "Cleaned a window in Room 104. You can now see the bins in every detail."
        },
        soymilk: {
            name: "Mediating with the soya milk",
            done: "You open the fridge and hear both sides. The soya milk is demanding daylight. You adjourn until Thursday and close the door very quietly.",
            echo: "Industrial dispute in the fridge: talks have been adjourned until Thursday. Until then a no-strike agreement applies to shelf two.",
            d: "Mediated between the soya milk and the rest of the fridge. It makes some good points."
        },
        decaf: {
            name: "Running on emergency power",
            done: "You drink two double espressos to cancel out the one cup of nothing. Halfway through the second you can briefly hear the strip lights thinking.",
            echo: "Risk of confusion in the kitchen: from tomorrow the pot of decaffeinated coffee will be wearing a black ribbon.",
            d: "Told them I had drunk from the wrong pot. Then had two double espressos on top, to keep it believable. It is late now and I am very awake."
        },
        pigeon: {
            name: "Standing up to the pigeon",
            done: "You take up position at the window and hold its gaze. After six minutes the pigeon tilts its head. So do you.",
            echo: "Wildlife: there is a pigeon with a remarkably steady gaze at the IT window. Please do not stare back.",
            d: "Six minutes in a staring match with a pigeon. Then a second one turned up and took over from it."
        },
        wastepaper: {
            name: "Deciphering a note",
            done: "You hold the note from the paper skip up to the light. The first line might be 'onions'. The third is 'ring her', and that is where you stop reading.",
            echo: "The note on the paper skip has been deciphered. It is a shopping list. The onions are still being looked for.",
            d: "Deciphered a note on the paper skip. Onions, sticky tape, 'ring her'. I hung it back up."
        },
        sunburn: {
            name: "First aid for the plant",
            done: "You spray the plant, leaf by leaf. It is made of plastic. The dust comes off, and underneath it is a great deal greener than you thought.",
            echo: "Plant care: a plant in IT has been treated successfully. Facility management points out that it is made of plastic.",
            d: "Treated a plastic plant for sunburn. It really did look better afterwards."
        },
        rissole: {
            name: "Digesting the rissole",
            done: "You sit on the bench at reception, one hand on your stomach, and let the meeting run. Item one on the agenda asks for the floor straight away.",
            echo: "Canteen: the recipe for the rissole remains unchanged. Complaints will be recorded as repeat orders, as always.",
            d: "Had a private word with the rissole. A quarter of an hour, on the bench at reception. It had the last one."
        },
        throat: {
            name: "Quarantine",
            done: "You go and stand in the furthest corner and pull your collar up over your nose. Two colleagues give you a wide berth. One puts throat sweets down for you from a distance.",
            echo: "Health: the new carpet cleaner is harmless. The corner at the back of IT is being kept clear as a precaution.",
            d: "A quarter of an hour of quarantine in the corner. Somebody put throat sweets down for me and ran."
        },
        fengshui: {
            name: "Waiting out the magnetic field",
            done: "You turn slowly on the spot until the current is right. It is right at the copier. You stay there and decide nothing.",
            echo: "Our feng shui consultants recommend turning the copier on the second floor by eleven degrees. It has been printing at an angle ever since.",
            d: "Stood next to the copier for ten minutes and decided nothing, on the advice of my feng shui consultant. I ought to get one."
        },
        hello: {
            name: "Looking for the intern",
            done: "You step out into the corridor and call 'Hello?'. From the far end somebody calls 'Hello?' back. This goes on for a while.",
            echo: "There is calling in the second-floor corridor. Anybody missing an intern is asked to come to reception.",
            d: "Called 'Hello?' in the corridor. Somebody answered. We did not find each other."
        },
        blind: {
            name: "Blind at half mast",
            done: "You pull at the blind. It will not go up, it will not go down, it goes sideways. You tilt your head until it hangs straight again.",
            echo: "The blind in IT is at half mast. Nobody has died. No wreaths, please.",
            d: "The blind now hangs crooked instead of halfway. Three people have offered me their condolences."
        },
        scissors: {
            name: "Calibrating the scissors",
            done: "You cut a sheet of A4 straight. Then the other edge. Then the first one again. In the end there is a postage stamp in front of you, exactly ninety degrees at every corner.",
            echo: "Safety at work: scissors are now to be calibrated once a quarter. A sample is on display in IT. It is very small.",
            d: "Kept straightening a sheet of A4 until it was a postage stamp. All four angles are right."
        },
        noodles: {
            name: "Talking the noodle salad in",
            done: "You stand outside the entrance and wave a delivery van in. It is the wrong one. It parks very well all the same.",
            echo: "There was some exemplary parking at the main entrance today. Our thanks go to a member of staff without a high-vis vest.",
            d: "Waved in a delivery van that did not want to come to us at all. The driver thanked me, and I thanked him."
        },
        static: {
            name: "Statically charged",
            done: "You feel your way along the corridor with your eyes on the floor. At the copier there is a bang. You are discharged, and the copier prints a test page.",
            echo: "Brief voltage spike on the second floor. IT has looked into the incident. It was also IT.",
            d: "Discharged myself on the copier. It printed a page with nothing on it but 'test page'. I have kept it."
        },
        spelling: {
            name: "Finding the allways culprit",
            done: "You compare the writing on the note with the names on the yoghurts. Three shelves in you have a suspect, and a spoon in your hand.",
            echo: "Regarding the note in the kitchen: it is spelt 'always'. We thank you for twenty-one tip-offs, eight of them with mistakes of their own.",
            d: "Took handwriting samples from yoghurt lids. 'Allways' with two l's, 'yoggurt' with two g's. That is the same hand."
        },
        clock: {
            name: "Checking the clock",
            done: "The clock in the big meeting room is still two minutes fast. You stand underneath it and wait until it is right.",
            echo: "The clock in the big meeting room is two minutes fast. All meetings there will now begin early and end late, as always.",
            d: "Waited under the clock in the meeting room until it was right. By then it was two minutes further on."
        },
        bless: {
            name: "Saying bless you after all",
            done: "You ask your way along the corridor to find out who sneezed. Nobody will admit to it. To be on the safe side you say 'bless you' to everyone, the copier included.",
            echo: "The second floor says thank you for the many blessings received. Nobody had sneezed.",
            d: "Said 'bless you' to half the corridor. Shortly afterwards somebody really did sneeze, but by then I had gone."
        },
        tube: {
            name: "Conducting the strip light",
            done: "You have no baton, only a ruler. The tube keeps the tempo. You lose your place in the second chorus.",
            echo: "Arts: the strip light in IT is giving an encore today. Its replacement has been postponed at the request of one gentleman.",
            d: "Conducted a strip light with a ruler. It knew the words better than I did."
        },
        notepad: {
            name: "Applying for blank pages",
            done: "At Stores you fill in a form to be given blank pages. The form is thicker than the pad.",
            echo: "Stores: blank pages are only issued on return of the full ones. Please rub them out first.",
            d: "Applied for blank pages. The form for it was thicker than the pad. I took it with me and am writing on the back."
        },
        water: {
            name: "Tracing the residual water",
            done: "You shine a light behind the coffee machine. There is no water there. There is a half-full mug with a name on it that nobody here knows any more.",
            echo: "The coffee machine's missing residual water has been found. It was in the coffee all along.",
            d: "Behind the coffee machine there was a half-full mug that says 'Heinz'. We have never had a Heinz."
        },
        earlobe: {
            name: "Silence for the earlobe",
            done: "You put on headphones, without music, and hold your earlobe. It is very quiet. Then somebody asks what you are listening to.",
            echo: "The quiet zone in IT is taken today. Enquiries about the earlobe in writing, please.",
            d: "Listened to ten minutes of absolute silence. Somebody in the background keeps saying 'touch base'."
        },
        cushion: {
            name: "Straightening the seat cushion",
            done: "You carry the cushion under your shirt to an empty room, tug it straight and carry it back. In the corridor somebody holds the door for you and asks when it is due.",
            echo: "Room bookings: the training room is now available for the straightening of seat cushions. Please knock.",
            d: "Carried my seat cushion through the building under my shirt. Two people congratulated me."
        },
        signature: {
            name: "Practising the signature",
            done: "You sign a scrap of paper eighteen times. The twelfth is really good. It is Dr. Wichtig's.",
            echo: "A scrap of paper with eighteen signatures has been found in IT. One of them has already approved somebody's holiday.",
            d: "Signed my name eighteen times, no two the same. One of them is Dr. Wichtig's, and better than his own."
        },
        iron: {
            name: "Getting over the iron",
            done: "You sit down on the floor and breathe until the shock about the iron has passed. Then you remember the cooker.",
            echo: "Safety notice: irons are to be switched off before work, including those that do not exist.",
            d: "Got over the shock about an iron I do not own. About the cooker I am genuinely not sure."
        },
        cooler: {
            name: "Observing the water cooler",
            done: "You stand beside the water cooler with a tally sheet. Four cups, nine gurgles. The fourth cup was yours, you have to make a note of that.",
            echo: "Findings from the water cooler: 2.25 gurgles per cup. The standard allows two.",
            d: "Kept a tally at the water cooler, nine marks for four cups. As a witness I was neutral, as a drinker I was not."
        },
        jacket: {
            name: "Rehanging the jacket",
            done: "You move your jacket three hooks along. Then two back. On the hook that feels right, Egon's overall is already hanging.",
            echo: "Cloakroom: hook seven is free of dissonance again. Please avoid hook four for the time being.",
            d: "Rehung my jacket three times. It is now hanging where it hung this morning, only differently."
        },
        punch: {
            name: "Comforting the hole punch",
            done: "You tap the hole punch out. Confetti from several financial years comes with it. You tell it that it did well, and punch one hole to see.",
            echo: "Cleanliness: the confetti in IT is not from a party. There was no occasion.",
            d: "Cleaned the hole punch and talked to it kindly. The confetti is in my keyboard now, enough for two anniversaries."
        },
        eye: {
            name: "The warning from the universe",
            done: "You cover your left eye and read the ticket list with the right one. Now the right one is twitching too.",
            echo: "Occupational health: twitching eyes are not Morse code. Two colleagues have replied anyway.",
            d: "My left eye only twitches when I work. I have checked this several times, with long breaks in between."
        },
        radiator: {
            name: "Talking to the radiator",
            done: "You kneel in front of the radiator and promise it that somebody is coming next week. It gurgles. It sounds as if it has heard that before.",
            echo: "Building services: the plumber is coming next week. The radiator in IT has been informed in person.",
            d: "Knelt in front of the radiator and calmed it down. It now goes warm when I arrive and cold when I leave."
        },
        clips: {
            name: "Sorting paperclips",
            done: "You sort them by size, then by angle of bend. One is left over that fits in no row. You put it in your pocket.",
            echo: "Stocktaking: there are 214 paperclips in IT, sorted by size and angle. One is reported missing.",
            d: "Sorted 214 paperclips. The last one has an angle there is no word for. It is in here as a bookmark."
        },
        roll: {
            name: "Settling the toilet paper",
            done: "You hang the roll the right way round and wash your hands. When you turn back, it is the wrong way round again. There is nobody there but you.",
            echo: "There will be a vote on how toilet paper is hung on the second floor. Both camps have announced posters.",
            d: "The toilet paper hung wrong, then right, then wrong. There was nobody there the whole time except me."
        },
        mug: {
            name: "Working through the mug betrayal",
            done: "You wash your favourite mug, slowly, with your back to the door. There is lipstick on the rim. That narrows it down to eleven people.",
            echo: "The dishwasher in the kitchen is not full. Nor was it yesterday. The culprit knows who is meant.",
            d: "Somebody drank from my mug and left it standing. Lipstick on the rim, coral. I am looking at mouths now."
        },
        shredder: {
            name: "Guarding the shredder",
            done: "You sit down with the shredder and keep an eye on it. As a test you feed it one sheet. It purrs. It was a holiday request.",
            echo: "The shredder is out of danger. Anyone who handed in a holiday request today is asked to hand it in again.",
            d: "Kept watch over the shredder. It is fine. A holiday request is not."
        },
        soap: {
            name: "Testing the soap dispenser",
            done: "You press three times, then three more as a control. On the eleventh press nothing comes out, and you are standing there in foam up to the elbows.",
            echo: "The soap dispenser in the gents delivers eleven squirts. After that it is empty. The test has been completed.",
            d: "The soap dispenser manages eleven squirts. I smell of peach up to the elbows."
        },
        shoe: {
            name: "Relieving the shoe",
            done: "You take off your left shoe and shake it. A paperclip falls out. The shoe stays off a while longer anyway.",
            echo: "For the avoidance of doubt: shoes must be worn in the corridors. This applies to both feet.",
            d: "There was a paperclip in my left shoe. Kevin says he always thought I walked like that on purpose."
        },
        pens: {
            name: "Setting the pens parallel",
            done: "You line the pens up with a set square, to within half a degree. Then somebody comes by and borrows one.",
            echo: "There is a desk tidy with perfectly parallel pens in IT. Viewing by appointment, please do not remove anything.",
            d: "Set all the pens parallel, to within half a degree. One is missing now. I know who has it, and I know at what angle."
        }
    },

    who: {
        kevin: {
            house: ["Kevin lifts one headphone off his ear. 'Need any tools, boss?' By then you are in the corridor.", "'Sure, go', says Kevin. 'A building is a building.' He carries on chewing."],
            office: ["Kevin looks at your desk, then at you. 'Bro. You have never tidied that.'", "'Right', says Kevin. He makes it last a very long time."],
            food: ["'Dude, go!', says Kevin at once. He does not joke about food.", "Kevin jumps up and holds the door for you. 'There's something at stake here, boss.'"],
            body: ["Kevin looks you up and down. 'I had that too. Monday, just before the stand-up.'", "'Just don't google it', says Kevin, grinning. He googles it."],
            odd: ["Kevin thinks it over for a moment. It seems to make sense to him.", "'Sick', says Kevin. He wants to see photos later."],
            again: ["Kevin moves his lips along while you talk. He knows it by heart.", "'Bro, that was your line last time as well', says Kevin."],
            back: "'{name}', says Kevin. 'So, boss? How was it?'",
            own: { mug: "Kevin very slowly moves his mug behind his back. 'Sick, boss. Who would do a thing like that.'" },
            call: {
                likes: "'Dude, hang up and run!', Kevin shouts into the receiver.",
                buys: "'No worries, boss', says Kevin. He is chewing. Then there is a click.",
                doubts: "'Sure thing, boss', says Kevin. Until the click you can hear him grinning.",
                again: "'Boss, I've got that text already', says Kevin. 'You put more feeling into it last time.'",
                back: "Kevin is on the line again. '{name}', he says. 'All done, boss?'"
            }
        },
        chantal: {
            house: ["Chantal tilts her head. 'Don't we have Egon for that?'", "'Sounds totally like Facilities', says Chantal and texts somebody. Presumably Facilities."],
            office: ["'Cute', says Chantal. 'That is your excuse?'", "Chantal takes a photo of your desk. In the photo everything looks perfectly all right."],
            food: ["'Go, go', says Chantal. 'I'm a different person too when I'm hungry.'", "Chantal nods, full of understanding, and only asks whether it is vegan."],
            body: ["Chantal puts a hand on her heart. 'Listen to your body. I'll cover for you.'", "'Self-care', breathes Chantal and clears the way for you."],
            odd: ["Chantal's eyes go wide. 'That is a sign', she says.", "'Energetically I totally get that', says Chantal."],
            again: ["'Sweetie', says Chantal, 'that is a repost.'", "Chantal has already used your excuse from last time, in three slides."],
            back: "Chantal has made a story out of your escape. It is called '{name}'.",
            call: {
                likes: "'Oh no, you poor thing!', cries Chantal. 'Hang up, drink something, breathe!'",
                buys: "'Totally fine', says Chantal. In the background she is already typing again.",
                doubts: "'Right', says Chantal. 'Hang on, let me put you on speaker.'",
                again: "'Sweetie', says Chantal, 'I've already posted that story.'",
                back: "Chantal is calling back. '{name}', she reads out. 'My God, was it bad?'"
            }
        },
        wichtig: {
            house: ["Dr. Wichtig looks up at the ceiling as if it belonged to him. 'Good. The building comes first.'", "'Then see to it, Miller', says Dr. Wichtig and brushes something off his sleeve."],
            office: ["Dr. Wichtig gives a curt nod. 'Order in the workplace. Quite right.'", "'Do that', says Dr. Wichtig. 'And send me a slide about it.'"],
            food: ["'Food', repeats Dr. Wichtig. He looks at his watch, then at your stomach.", "Dr. Wichtig is silent for so long that it could go in the minutes."],
            body: ["'I have not been ill for eleven years, Miller', says Dr. Wichtig.", "Dr. Wichtig takes a step back and makes a note of something."],
            odd: ["Dr. Wichtig lowers his voice. 'We had something like that in Davos. Go. I want a report.'", "'Disruptive', says Dr. Wichtig and watches you go with something close to respect."],
            again: ["'Miller', says Dr. Wichtig, 'you have told me that one before.'", "Dr. Wichtig raises an eyebrow. The other one follows."],
            back: "'You were busy, of course', says Dr. Wichtig and reads from his phone: '{name}.'",
            own: {
                signature: "'Mine was perfect from the start', says Dr. Wichtig. He signs it in the air.",
                windows: "'Milky', repeats Dr. Wichtig. 'I thought it was fog.' He wants you to start at once."
            },
            call: {
                likes: "'Something like that cannot wait', says Dr. Wichtig and hangs up before you do.",
                buys: "'Fine. Keep it short, Miller', says Dr. Wichtig. There is a click.",
                doubts: "Dr. Wichtig breathes into the receiver. He breathes very distinctly.",
                again: "'Miller, I am having this minuted', says Dr. Wichtig. Somebody in the background confirms it.",
                back: "Dr. Wichtig is on the line again. 'You were busy, of course', he says. '{name}.'"
            }
        },
        egon: {
            house: ["Egon takes his cap off. 'About time somebody noticed.' He would love to come along.", "Egon presses a folding rule into your hand. 'Take the good one, lad.'"],
            office: ["Egon snorts. 'And they pay you for that?'", "'Paperwork', says Egon. It sounds as if he had spat on the floor."],
            food: ["'Food is food', says Egon and unwraps his sandwich.", "Egon waves you off. 'Off you go. It gets cold by itself.'"],
            body: ["Egon claps you on the back, precisely where it did not hurt until now.", "'Put some schnapps on it', says Egon. He means it medically."],
            odd: ["Egon gives you a long look. 'Have you been drinking?' He asks it kindly.", "'I see', says Egon. 'And who does this here, then? The caretaker?'"],
            again: ["Egon counts on his fingers how often he has heard that. He brings in the second hand.", "'You were only on about that yesterday', says Egon. Or earlier. He remembers it, anyway."],
            back: "'{name}', says Egon. 'Took you long enough.'",
            own: {
                wastepaper: "'On the paper skip', says Egon. 'That is my note. I can read it.'",
                microwave: "'Eight hundred', says Egon and laughs until he has to hold on to something. 'Take a look at the back.'",
                radiator: "'Give her my regards', says Egon. He means the radiator."
            },
            call: {
                likes: "'About time somebody saw to it', says Egon. 'Ring me if you need tools.'",
                buys: "'Aye', says Egon and hangs up.",
                doubts: "Egon snorts into the receiver. It takes him a while to finish and hang up.",
                again: "'You had that one last time', says Egon. 'I'm old, lad, not forgetful.'",
                back: "Egon is ringing again. '{name}', he growls. 'Well, is it working?'"
            }
        },
        elster: {
            house: ["Ms Elster draws her pad. 'And you will be bringing me the receipt for that when?'", "'That is not your cost centre, Mr Miller', says Ms Elster."],
            office: ["Ms Elster's face softens. 'That somebody here still cares about such things.'", "'Take your time', says Ms Elster. 'I shall enter it as official business.'"],
            food: ["'The lunch break has a time, Mr Miller', says Ms Elster.", "Ms Elster works out what this is costing you. She does not tell you."],
            body: ["Ms Elster hands you a tissue, individually folded. 'Do not fall ill. We are out of the form.'", "'My predecessor had that too', says Ms Elster. She says no more than that."],
            odd: ["Ms Elster nods slowly. 'There is an account for that', she says. 'Miscellaneous.'", "'That explains a few things', says Ms Elster and writes it down."],
            again: ["Ms Elster leafs back. 'You have already claimed for that once.'", "'Double entry', says Ms Elster."],
            back: "Ms Elster has kept the matter open. On her pad it says: '{name}.' After it there is room for a signature.",
            own: {
                signature: "'Forged?' Ms Elster takes your holiday request back out of the folder, almost tenderly. 'Practise. I shall wait.'",
                notepad: "'Blank pages', says Ms Elster and smiles. One rarely sees it. 'Do you have the full ones with you?'"
            },
            call: {
                likes: "'Exemplary, Mr Miller', says Ms Elster. She puts the receiver down very softly.",
                buys: "'I shall note: unavailable', says Ms Elster.",
                doubts: "You can hear Ms Elster writing down the time. With seconds.",
                again: "'You have used that reason before, Mr Miller', says Ms Elster. 'Please choose another.'",
                back: "Ms Elster is on the line again. 'We were interrupted, Mr Miller', she says. '{name}.'"
            }
        },
        markus: {
            house: ["'Good stuff, Miller', says Markus, already half on the phone again.", "Markus nods without listening. 'You do that. Location is everything.'"],
            office: ["'Structure!', says Markus and points at you with both index fingers.", "'Good tools, good close', says Markus and straightens his ballpoint pen."],
            food: ["'Food is networking, Miller!', Markus calls after you. 'Bring me something back!'", "Markus claps you on the shoulder. 'I made the best deal of my life over a schnitzel.'"],
            body: ["Markus smiles his salesman's smile. 'Good one, Miller. And now the truth.'", "'Objection handling, slide one', says Markus. 'Claims a physical complaint.'"],
            odd: ["'Miller', says Markus, 'I sell hot air for a living. I know it when I see it.'", "Markus waits for the punchline. It does not come. He looks disappointed."],
            again: ["'The same argument twice', says Markus. 'Beginner's mistake, Miller.'", "Markus raises a finger. 'I know this pitch.'"],
            back: "'Miller! The man with the appointment!', cries Markus. '{name}, wasn't it?'",
            call: {
                likes: "'Enjoy your meal, Miller!', cries Markus. 'Give it everything at dessert!'",
                buys: "'No stress, I've got one on the other line anyway', says Markus.",
                doubts: "'Miller, I'm on the phone for a living', says Markus. 'Nobody who really has to go hangs up like that.'",
                again: "'Your standard objection', says Markus. 'It's in my database by now.'",
                back: "'Miller! I stay on the line, that's the secret of my success!' Markus laughs. '{name}, wasn't it?'"
            }
        },
        gabi: {
            house: ["Gabi checks her list. 'Funny. I've got nobody down for that.'", "'Right', says Gabi and chews more slowly. 'And that couldn't possibly wait?'"],
            office: ["'You do that', says Gabi and carries on filing.", "Gabi looks up from her nails. 'Sounds deadly boring. I believe every word.'"],
            food: ["'Eat something, you look dreadful', says Gabi.", "Gabi slides a biscuit across the counter to you. 'For the road.'"],
            body: ["Gabi already has the drawer open. Drops, ointment, little sugar pills. 'Don't you dare sit back down.'", "'You poor thing', says Gabi, and then she tells you about her aunt. Fortunately while you are walking."],
            odd: ["'Miller', says Gabi, 'I sit on reception. I hear everything here. Not that one, though.'", "Gabi pops her gum. 'Anything else?'"],
            again: ["'You do know I write these down?', asks Gabi and leafs through.", "Gabi holds up two fingers. For the second time, that means."],
            back: "Gabi has told everybody. People in the corridor have been asking you ever since: '{name}, eh?'",
            call: {
                likes: "'Oh dear', says Gabi. 'Lie down. I'll send you some drops up.'",
                buys: "'Right you are', says Gabi and already has the next one on the line.",
                doubts: "'I'll put you through to Egon, he knows about that', says Gabi. You are quicker to hang up.",
                again: "'Number two', says Gabi. You can hear her making a tally mark.",
                back: "Gabi is on the line again. '{name}?', she asks. 'Everybody on reception knows already.'"
            }
        }
    },

    nobody: {
        coffee: ["The kitchen goes quiet for a moment. Then it carries on behind you, without you.", "You say it to nobody in particular and are out of the kitchen.", "The coffee machine beeps. That could mean anything."],
        server: ["You say it into the roar of the fans and pull the door shut behind you.", "A rack blinks after you.", "The problem goes on glowing. You do not."],
        calls: ["The other end goes quiet for a moment. You hang up while it stays that way.", "'I beg your pardon?', asks the receiver. By then it is back on its cradle.", "You say it quickly and clearly and hang up."],
        sidequest: ["The matter stays lying where it is. You are gone.", "Before anybody can say 'hang on', you are round the corner.", "Nobody objects. You leave before that changes."]
    },
    // Nobody stood in front of him, but somebody was within earshot: this line
    // comes ahead of what they say to it (`who`, never `call`).
    earshot: [
        "{who} was just walking past and heard every word.",
        "{who} is standing in the doorway. Since when is not clear.",
        "You are not alone. {who} was listening."
    ],
    back: [
        "You have had this in front of you before. Back then it was: {name}.",
        "Nothing has sorted itself out. You were busy, after all: {name}.",
        "It has been waiting for you. Your excuse the other time: {name}.",
        "There it is again, exactly where you left it. Keyword: {name}."
    ],
    tells: {
        likes: ["{who} would have loved to help me.", "{who} let me go, almost moved."],
        buys: ["{who} believed it.", "{who} nodded and asked nothing else."],
        doubts: ["{who} did not believe a word of it.", "{who} watched me go for a very long time."],
        again: ["{who} knew that number already.", "That does not work on {who} any more."]
    }
};
