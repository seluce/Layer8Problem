/**
 * The theme weeks (8.3): everything around their chats. The rules, who comes
 * when and where the auditors look, are engine/themes.js; the chats themselves
 * stand in data_sidequests.js under `theme`.
 *
 * Read on paper only: the company's sheet on the morning screen, and the
 * folder it is put into. None of it is read aloud, so holes ({n}, {cost}) are
 * allowed. `days` is the sheet of each morning, in two tellings, because a
 * theme comes round again; `next` is what became of yesterday's answer.
 *
 * Miller, and Dr Wichtig without a full stop, as everywhere in the English prose.
 */
export const weeks = {
    visit: {
        name: "The Visit",
        rule: "Everybody is nervous: the boss radar rises faster and falls faster.",
        task: "Every day a stranger stands at reception. On the first errand you hand out the badge. On Friday the boss asks who was headquarters. There is a hint here every morning.",
        from: "Office of the Management",
        days: [
            [
                {
                    head: "Headquarters is coming",
                    text: "This week headquarters is sending somebody. It does not say who. So far we have assumed that there is no headquarters. We hereby take that back. The visitor badges are printed by the IT, in gold, blue and yellow."
                },
                {
                    head: "Greeting",
                    text: "Since nobody knows who it is, everybody in the building is to be greeted with immediate effect. Including people you know."
                },
                { head: "Carpet", text: "The red carpet now lies in front of all four entrances. It has become very short as a result." },
                {
                    head: "Plants",
                    text: "The office plants were replaced overnight. The new ones are made of cloth and do not need to be motivated."
                },
                { head: "Flowers", text: "Today the visitor will be revealed. The flowers have been ordered. The recipient has not." }
            ],
            [
                {
                    head: "Headquarters is coming again",
                    text: "Headquarters is sending somebody again. The last report is said to have left questions open, for example what we produce. The badges are printed by the IT again. They are the same three colours, and once more they mean nothing official."
                },
                { head: "Being busy", text: "Please look busy with immediate effect. Anybody who already is should do it a little louder." },
                { head: "Corridors", text: "Walk briskly in the corridors. Anybody without a destination carries a folder." },
                {
                    head: "Handshake",
                    text: "Dr Wichtig is practising his handshake today. Volunteers report to the third floor and bring a second hand."
                },
                {
                    head: "Speech",
                    text: "Today there will be a welcome. Dr Wichtig has finished the speech. There is one place where a name still has to go in."
                }
            ]
        ],
        hints: {
            tea: [
                "The travel office of headquarters asks for hot water. 'Our guest will bring the rest.'",
                "An invoice for headquarters came to us by mistake. Item 1: camomile, 40 bags."
            ],
            coffee: [
                "The travel office of headquarters wanted to know which beans we have. Then it sighed.",
                "An invoice for headquarters came to us by mistake. Item 1: filter papers, size 4, 40 pieces."
            ],
            wheels: [
                "The driver from headquarters reports that the boot was full.",
                "Egon has found two narrow tracks on the freshly mopped floor, straight as rails."
            ],
            free: [
                "The driver from headquarters reports that the boot stayed empty.",
                "Egon has examined the freshly mopped floor. Shoes yes, wheels no."
            ],
            writes: [
                "The first interim report has arrived at headquarters. It has nine pages, on both sides.",
                "The kiosk across the road has sold out of writing paper."
            ],
            quiet: [
                "Headquarters has received no interim report and does not expect one. 'Our guest remembers such things.'",
                "Gabi has been through the waste-paper baskets in the foyer. No note, no pen, not even a receipt."
            ]
        },
        traits: {
            tea: "drinks tea",
            coffee: "drinks coffee",
            wheels: "wheeled suitcase",
            free: "no luggage",
            writes: "writes everything down",
            quiet: "writes nothing down"
        },
        answers: { gold: "Gold", blue: "Blue", yellow: "Yellow", none: "no badge" },
        cases: {
            thermos: {
                name: "The gentleman with the thermos flask",
                next: {
                    gold: "Since last night there has been a timetable on the lift. It is being kept to.",
                    blue: "Accounts has reserved the window on the first floor for today.",
                    yellow: "Since yesterday the yard has had two platforms. Parking is on platform 2.",
                    none: "The gentleman with the thermos flask has painted himself a badge. It is nicer than ours."
                },
                really: "has been counting trains since he retired and takes our foyer for a station. So far nobody has contradicted him.",
                word: {
                    gold: "The tour was varied, the lift compatible with no timetable. Your managing director goes on speaking even when everybody has got off.",
                    blue: "The seat at the window is the best in the whole group. With immediate effect it is a department of its own.",
                    yellow: "Since this week your yard has been running on time. It is the first department in the building of which we can write that.",
                    none: "I was not given a badge. I was there for five days. Please count again."
                }
            },
            hotel: {
                name: "The lady with the wheeled suitcase",
                next: {
                    gold: "Until further notice Dr Wichtig can be reached in the anteroom. Please knock quietly.",
                    blue: "Breakfast is served in the meeting room until ten. After that, meetings may resume.",
                    yellow: "If you are missing your mug: it is in the cupboard, by size, handle to the right.",
                    none: "The lady with the wheeled suitcase took the key off the board herself. It fits."
                },
                really: "had booked the 'Headquarters Hotel'. It was pulled down years ago. We have been standing there since.",
                word: {
                    gold: "Room spacious, with a desk. The gentleman outside was polite and explained something to me several times. Four stars out of five.",
                    blue: "The bed was a table, and a quarter was discussed over breakfast. Three stars, one of them for the bathrobe.",
                    yellow: "I was asked to tidy up myself. In no house of the group has anybody ever trusted me so much. Five stars.",
                    none: "No welcome, no key, no pillow. Only two stars off all the same, because of the quiet."
                }
            },
            clipboard: {
                name: "The young man with the clipboard",
                next: {
                    gold: "The young man asks for a second clipboard. The first is taken up by Dr Wichtig's answer.",
                    blue: "Ms Elster has been smiling since yesterday. Please do not mention it to her.",
                    yellow: "A ticket was solved yesterday, and it was none of us. The IT is asked for a statement.",
                    none: "The young man with the clipboard questioned the snack machine instead. The conversation is said to have been productive."
                },
                really: "is in his first term of anthropology. His essay is called 'Rituals without Occasion' and now has 140 pages.",
                word: {
                    gold: "Question 1 was answered at length by the managing director. We are still examining whether it was an answer.",
                    blue: "One person in the building knows what she is doing. Headquarters considers that sufficient.",
                    yellow: "Our member of staff solved a ticket at your place. Since then he has been asking us what exactly headquarters does. We would like the old one back.",
                    none: "Nobody let me in, so I asked from outside. The answers were the same."
                }
            },
            knitting: {
                name: "The old lady with the knitting",
                next: {
                    gold: "Dr Wichtig had lunch yesterday. Sitting down.",
                    blue: "Two resignations have been withdrawn. The third is remarkably well written.",
                    yellow: "There is something long and blue with eyes lying outside the server room. It belongs there.",
                    none: "The old lady was given no badge and left a pot holder at reception in return."
                },
                really: "is Egon's mother. She wanted to check whether he wears a hat.",
                word: {
                    gold: "The boy does not eat regularly. From Monday we will send him a packed lunch. It will have his name on it.",
                    blue: "Your people are nice, they just tell you everything too late. I will be back when the scarf is finished.",
                    yellow: "At last somebody gave me something to do. Here at headquarters it is always just: do stay seated, Madam Chairwoman.",
                    none: "I was left sitting there. I knitted a scarf in the meantime. It is for whoever apologises first."
                }
            },
            ladder: {
                name: "The man with the ladder",
                next: {
                    gold: "With immediate effect speeches by the management are given no higher than the third rung.",
                    blue: "The corridor is clear again. According to Markus the bad luck has spread evenly.",
                    yellow: "Since yesterday a church clock can be seen from the second floor. The clocks in the building remain authoritative.",
                    none: "The man with the ladder came in through a window. He says he is used to it."
                },
                really: "is a window cleaner. He has been coming every quarter for six years and has made it past reception for the first time.",
                word: {
                    gold: "Your managing director gets up there easily. He only comes down with help. We knew both.",
                    blue: "I was avoided for a whole day. I have not had that much peace since we were founded. Thank you.",
                    yellow: "Clear view established. Invoice to follow.",
                    none: "I did not find the entrance, but I did find the windows. One of them does not shut. You know which."
                }
            },
            interpreter: {
                name: "The gentleman with the interpreter",
                next: {
                    gold: "Dr Wichtig is applying for an interpreter for his next address. The staff support this unanimously.",
                    blue: "The quarterly review had a result yesterday. We are looking into how that could happen.",
                    yellow: "The hotline was empty for half an hour yesterday. Three colleagues checked whether the telephone was still plugged in.",
                    none: "The two gentlemen waited in vain yesterday. The interpreter translates: 'It was very nice.'"
                },
                really: "sells translation devices. The interpreter was the demonstration model.",
                word: {
                    gold: "'A house with a future.' Interpreter's note: he ate well.",
                    blue: "'Your meetings are exemplary.' Interpreter's note: that was me.",
                    yellow: "'They took my interpreter away.' The rest of the letter is written in a language nobody knows.",
                    none: "'A very reserved house.' Interpreter's note: there was a draught."
                }
            },
            rule: {
                name: "The woman with the folding rule",
                next: {
                    gold: "Dr Wichtig has had his desk moved to the middle of the room. There is as yet no explanation of the number thirteen.",
                    blue: "Since yesterday there has been a border between Kevin and Markus. Please do not take copier paper from it.",
                    yellow: "The door to the server room will not get wider, nor the rack narrower. That settles the matter.",
                    none: "The woman with the folding rule measured our front door yesterday. It is shut, she says."
                },
                really: "builds sets for television. The series is set in an office, and she had been told that nowhere looks like that.",
                word: {
                    gold: "The managing director fits into his office. That is not the case everywhere.",
                    blue: "It is 31 metres from the first desk to the last. At your place a message takes nine days to get there.",
                    yellow: "For the first time somebody actually needed the measurements. I recommend the house, and a wider door.",
                    none: "Measured from outside, the house is smaller than in your reports."
                }
            },
            cuff: {
                name: "The gentleman with the suitcase",
                next: {
                    gold: "Wanted: a small silver key. It was lost eleven years ago. Please check your drawers all the same.",
                    blue: "Since yesterday the canteen has been laying a place for the suitcase. It gets the small portion.",
                    yellow: "There is an open suitcase in the workshop. Looking inside is not forbidden. It is just that nobody has talked about it yet.",
                    none: "The gentleman with the suitcase knocked with the handcuff yesterday. It could be heard as far as the third floor."
                },
                really: "is a magician. The trick went wrong at a wedding, and he has been looking for somebody with tools ever since.",
                word: {
                    gold: "The suitcase has seen everything. It contains a stamp, a telephone and a potted plant. There is no other headquarters.",
                    blue: "Thank you for the second plate. Headquarters is in the suitcase, and people seldom think of it getting hungry, too.",
                    yellow: "The suitcase is open and headquarters is exposed: a stamp, a telephone, a potted plant. Your caretaker has watered it.",
                    none: "Headquarters stood in your car park for two hours. It rained. It is not waterproof."
                }
            }
        },
        end: {
            head: "Letter from headquarters",
            was: "Headquarters was: {who}.",
            others: "And the others?",
            booked: "Headquarters had booked for {day}. It turned back on the way and sends its regards.",
            early: "The week was over before the boss could ask. Headquarters wrote all the same.",
            unasked: [
                "On Friday the boss stood in the foyer with flowers. Nobody came to tell him who they were for.",
                "On Friday the boss stood at the lectern, and nobody came to tell him who he was welcoming. He read out 'INSERT NAME'. All four of them nodded."
            ]
        },
        news: [
            [
                "Addendum to the house rules: doors are to be held open for visitors. Since anybody might be a visitor, every door has stood open since eight, and nobody goes through.",
                "The greeting is going well. On the second floor two colleagues have introduced themselves who have been sitting next to each other for eleven years.",
                "The fruit basket in the canteen is for our visitor only. It is counted every hour. One grape is missing.",
                "The model of the new head office is back in the foyer. The old head office has been covered with a cloth for the occasion.",
                "The brass band for the welcome has arrived. It knows one piece. It is not the one we ordered, but everybody stands up for it."
            ],
            [
                "In its last report headquarters praised our smile. It has been enlarged and now hangs in the stairwell.",
                "Please do not ask visitors what they are doing here. Yesterday one of them asked back.",
                "The drill for a distinguished visit was a success. The building was tidy within four minutes. The cupboards have not opened since.",
                "There is a visitors' book in the foyer. So far it has been signed by Egon, Egon and a fly.",
                "At today's welcome we ask for warm applause. For whom will be displayed in good time."
            ]
        ]
    },
    audit: {
        name: "The Audit",
        rule: "In the mornings the boss sits with the auditors and sees little. From twelve on he looks for somebody to blame.",
        task: "Every day something has to disappear, on the first errand: cellar, roof or, quite openly, the books. The auditors search in a different place each day. The hint in the morning gives away where.",
        from: "Office of the Management",
        days: [
            [
                {
                    head: "Audit",
                    text: "Since this morning there have been two auditors in the meeting room: Ms Nagel and Mr Weich. We have nothing to hide. Should you have anything to hide, please contact the IT."
                },
                {
                    head: "Folders",
                    text: "The auditors asked for 40 folders. We delivered 40 folders. Please get in touch if you are missing one today."
                },
                { head: "Information", text: "Questions from the auditors are to be passed on, politely and in full, to another department." },
                { head: "Coffee", text: "The auditors are to be offered coffee. Not from our machine, it should not look like a threat." },
                {
                    head: "Conclusion",
                    text: "The audit ends today. The result will be given to the IT. All other departments have been in meetings since a moment ago."
                }
            ],
            [
                {
                    head: "Follow-up audit",
                    text: "Ms Nagel and Mr Weich are back. There were contradictions, they say, mainly between what we say and what is there. For everything that is not supposed to be there, the IT is responsible once more."
                },
                {
                    head: "Chairs",
                    text: "Two chairs are missing from the meeting room. The auditors have seized them because the inventory lists them twice."
                },
                { head: "Whistling", text: "Please do not whistle in the presence of the auditors. It was noted down as a signal." },
                {
                    head: "Vision",
                    text: "Yesterday Dr Wichtig explained the vision to the auditors. They asked for a break and then for a different room."
                },
                { head: "Signature", text: "Today it will be signed. Ms Nagel is bringing the report, Mr Weich the pen." }
            ]
        ],
        hints: {
            cellar: [
                "Ms Nagel came in wellingtons today.",
                "Mr Weich asked at reception for a torch and how long the battery lasts.",
                "The auditors enquired about spiders. Strikingly casually.",
                "Ms Nagel is wearing a cardigan. It is warm all over the building. Nearly all over the building."
            ],
            roof: [
                "Mr Weich wanted to know whether his hat needs a string.",
                "Ms Nagel asked who has a head for heights, and looked at Mr Weich as she did.",
                "The auditors are wearing windcheaters today. Even while sitting down.",
                "Mr Weich has asked about the lightning conductor twice."
            ],
            books: [
                "Today the auditors have brought nothing but a calculator and two sandwiches.",
                "Ms Nagel has been sharpening pencils since she arrived. There are fourteen of them.",
                "Mr Weich is cleaning his reading glasses. First one side, then the other for a very long time.",
                "The auditors have asked for quiet, and for the big folders."
            ]
        },
        answers: { cellar: "in the cellar", roof: "on the roof", books: "in the books", none: "nobody helped" },
        found: "FOUND",
        kept: "NOT FOUND",
        cases: {
            hens: {
                name: "Seven hens",
                next: {
                    found: "Found: seven hens. Ms Nagel questioned them one by one. Mr Weich has had two eggs in his briefcase ever since and does not wish to talk about it.",
                    kept: "Not found: seven hens. The auditors merely praise the boiled eggs."
                }
            },
            beach: {
                name: "A beach chair",
                next: {
                    found: "Found: one beach chair, striped. Mr Weich tested it for load-bearing capacity. That took from one until half past two.",
                    kept: "Not found: one beach chair. Ms Nagel does, however, have sand in her shoes and a question about it."
                }
            },
            powder: {
                name: "40 boxes of protein powder",
                next: {
                    found: "Found: 40 boxes of protein powder. Ms Nagel tried some and said 'hm'. She has been carrying the folders by herself since.",
                    kept: "Not found: 40 boxes of protein powder. The record only says: 'There is a smell of cake. Where is the cake?'"
                }
            },
            cents: {
                name: "Three cents too many",
                next: {
                    found: "Found: an envelope with three cents. Ms Nagel and Ms Elster looked at each other for a long time. They are on first-name terms now.",
                    kept: "Not found: three cents. Ms Elster walked the auditors home last night to make sure."
                }
            },
            niemann: {
                name: "Herr Niemann, strategy",
                next: {
                    found: "Found: Herr Niemann. He commented on none of the allegations and made a very good impression on both auditors.",
                    kept: "Not found: Herr Niemann. In his case that is normal and gives no cause for complaint."
                }
            },
            pinball: {
                name: "Gabi's pinball machine",
                next: {
                    found: "Found: one pinball machine. Mr Weich now leads with 14.2 million. Gabi is not speaking to him.",
                    kept: "Not found: one pinball machine. The auditors wanted to know what was ringing. We referred them to the church."
                }
            },
            pool: {
                name: "Kevin's hot tub",
                next: {
                    found: "Found: one hot tub, in operation. Mr Weich checked the temperature, first with a finger, then more thoroughly.",
                    kept: "Not found: one hot tub. The only entry was an 'unusually relaxed IT'."
                }
            },
            gnomes: {
                name: "Sixty garden gnomes",
                next: {
                    found: "Found: 60 garden gnomes. Dr Wichtig was questioned about them and asked the price of another 60.",
                    kept: "Not found: 60 garden gnomes. There are 59 by now. One is in Ms Nagel's front garden, says Gabi."
                }
            }
        },
        end: {
            head: "Audit report",
            early: "The week was over before the auditors had finished. They pushed the report under the door.",
            unasked: "The auditors still had a question on Friday. They waited until the lights went out.",
            stand: "Findings: {n}",
            word: [
                "Findings: none. That has not happened in 26 years of service. We will therefore drop by again next week, privately.",
                "Findings: one. That is a good figure. You have to leave people something, says Ms Nagel, and she means us.",
                "Findings: two. Plus a commendation for the tidiness of the folders with nothing in them.",
                "Findings: three. Mr Weich found a fourth himself and would like to keep it.",
                "Findings: all of them. For the first time we had to reorder forms. There was a small party at the office."
            ]
        },
        news: [
            [
                "The auditors have asked what it is that we do. Five departments have answered, each on behalf of another.",
                "Ms Nagel was seen reading the menu. She underlined something. The canteen is preparing a statement.",
                "The works outings of past years are to be called 'site inspections' with immediate effect. Please adjust your photos.",
                "Mr Weich smiled today. The legal department is checking whether we signed anything for it.",
                "There is cake for the auditors' farewell. It has been registered, stamped and cut into twelve equal pieces. Eleven are left. Please remain calm."
            ],
            [
                "On her way in this morning Ms Nagel lifted the doormat. We are looking for a new place for everything that was under it.",
                "From the series 'Questions that are not questions': 'Interesting that you do it that way.' Please do not reply.",
                "The shredder is booked up until the end of the week. Anybody who has an appointment and does not need it may auction it on the intranet.",
                "Mr Weich asked the way to the toilet. Three departments then confessed as a precaution.",
                "The result of the audit will be announced today. Anybody who is nervous presumably has a reason and will please keep it to themselves."
            ]
        ]
    },
    move: {
        name: "The Move",
        rule: "Nothing is where it was: aggro rises faster. In return the boss has trouble finding you.",
        task: "Every day on the first errand a box without a name ends up with you, and three people want it. Read what is inside. You need not worry about box 17 until Friday.",
        from: "Relocation Project Office",
        days: [
            [
                {
                    head: "We are moving",
                    text: "Dr Wichtig has decided that we must get moving. From today every department moves one door to the left. The aim is to be somewhere else by Friday. Boxes without a name go to the IT."
                },
                {
                    head: "Left",
                    text: "Some departments have moved to the right. Left and right will be explained on the third floor today, with a diagram."
                },
                { head: "Door signs", text: "The door signs will not move until next week. Until then please knock and ask who you are." },
                { head: "Toilets", text: "The toilets are staying where they are. Thank you for the numerous letters." },
                { head: "Arrived", text: "The move is complete. Anybody who has not arrived yet should report to wherever they are standing." }
            ],
            [
                {
                    head: "We are moving back",
                    text: "The move was a success and will therefore be undone. Every department moves one door to the right. Boxes that changed owners on the way go to the IT again."
                },
                { head: "Tape", text: "We have run out of tape. Please hold your boxes shut yourselves." },
                {
                    head: "Neighbours",
                    text: "Two departments have moved into the building next door by mistake. They are happy with them there and would like to keep them."
                },
                { head: "Lift", text: "The lift is closed to boxes. Boxes with a name badge count as visitors." },
                { head: "Round trip", text: "Everything is back where it started. Dr Wichtig calls it a round trip." }
            ]
        ],
        seventeen: [
            [
                "Box 17 is in the corridor. Nobody knows whose it is. Please do not open it.",
                "Box 17 is on the third floor today. Nobody carried it.",
                "Box 17 was seen in the canteen. It was in the queue.",
                "Box 17 is on the roof. It must have taken the stairs. The lift knows nothing about it.",
                "Box 17 is outside the IT."
            ],
            [
                "Box 17 has turned up again. It will not say where it was.",
                "Box 17 is in the cellar. It is a little damp and seems offended.",
                "Box 17 attended a meeting yesterday. The minutes list it as 'present, quiet'.",
                "Box 17 is standing in Dr Wichtig's parking space. It has a ticket.",
                "Box 17 is outside the IT. This time there is something stuck to it."
            ]
        ],
        answers: {
            elster: "to Ms Elster",
            kevin: "to Kevin",
            markus: "to Markus",
            egon: "to Egon",
            chantal: "to Chantal",
            boss: "to Dr Wichtig",
            gabi: "to Gabi",
            me: "to me",
            none: "not delivered"
        },
        found: "CORRECT",
        kept: "WRONG",
        cases: {
            rattle: {
                name: "The rattling box",
                next: {
                    elster: "Ms Elster's stock is right again, bar one paper clip. She knows where it is.",
                    kevin: "Last night Ms Elster found a chain of paper clips and wound it up all the way home.",
                    markus: "Accident report: 'Ruler, second. The injured party states that it came at him.'",
                    none: "Yesterday's box is still there and rattles when you walk past. Ms Elster walked past it seventeen times."
                }
            },
            warm: {
                name: "The warm box",
                next: {
                    egon: "Since yesterday the workshop has been very quiet and very warm. Please leave it that way.",
                    chantal: "The marketing department's new arrival slept through the night for the first time. Chantal did not.",
                    kevin: "Since yesterday there has been a device called 'chick' on the IT network. It has the best connection in the building.",
                    none: "Yesterday's warm box delivered itself during the night. It is sitting on Egon's shoulder."
                }
            },
            heavy: {
                name: "The heavy box",
                next: {
                    kevin: "There is no more room under Kevin's desk for Kevin.",
                    boss: "The work of art on the third floor became two cables lighter overnight. Kevin knows nothing about it.",
                    markus: "Markus is free again. He has the imprint of a printer cable on his forehead and does not wish to be asked about it.",
                    none: "The heavy box is still there. Egon looked at it and said it is fine where it is."
                }
            },
            ticking: {
                name: "The ticking box",
                next: {
                    gabi: "Since yesterday reception has known again when you are coming. Do not be surprised by the coffee that is already there.",
                    boss: "There is ringing from several pockets. Please swap the clocks among yourselves until everybody knows again who they are.",
                    elster: "All members of staff were on time this morning. All it took was one glance from Ms Elster.",
                    none: "The ticking box stopped ticking overnight. Reception has been at a loss since and has missed Markus twice."
                }
            },
            singing: {
                name: "The singing box",
                next: {
                    boss: "Singing could be heard from the third floor yesterday. It was a conference call.",
                    markus: "The fish at the open-plan office was shut down to protect the staff. During the night somebody brought it a new battery.",
                    chantal: "The video with the fish was watched 212 times last night. 200 of those were from the third floor.",
                    none: "The singing box is still in the corridor. During the night somebody put a blanket over it."
                }
            },
            mirror: {
                name: "The box with the mirror",
                next: {
                    chantal: "Chantal straightened the collars of nine colleagues yesterday. We have looked like a company ever since.",
                    boss: "Dr Wichtig granted a pay rise yesterday. The employee was very moved, both of them were.",
                    kevin: "Kevin is wearing a shirt today. Please do not be alarmed.",
                    none: "According to several colleagues there is somebody sitting in yesterday's box. It is somebody different each time."
                }
            },
            damp: {
                name: "The damp box",
                next: {
                    markus: "The open-plan office can be entered again. Two plants did not make it.",
                    kevin: "Kevin's catfish ate for the first time yesterday. It was tuna.",
                    egon: "Something has grown behind the building overnight. Egon says that is normal and waters it.",
                    none: "The damp box is still in the corridor. The corridor is no longer in service."
                }
            },
            mine: {
                name: "The dusty box",
                next: {
                    me: "Nothing was found behind the cupboard in the IT during the move. Egon has signed for that.",
                    kevin: "Kevin will not part with the mug without a handle. He says it belonged to somebody who knew what he was doing.",
                    gabi: "There is an old cushion at reception. Under it is a note that Gabi shows nobody. That has never happened before.",
                    none: "Nobody came forward for the dusty box. Egon put it back behind the cupboard and said 'not yet'."
                }
            }
        },
        end: {
            head: "Relocation record",
            early: "The week was over before everything had arrived. Box 17 carried on by itself.",
            unasked: "On Friday box 17 stood outside your door all day. In the evening it was gone. A note hung on the handle: 'Pity.'",
            stand: "Delivered correctly: {n} of 4",
            word: [
                "Delivered correctly: none of four. Everybody now has something that is not theirs. The mood is excellent.",
                "Delivered correctly: one of four. The recipient was so surprised that they had to sit down.",
                "Delivered correctly: two of four. That is more than the post office manages, says Gabi. She keeps a record.",
                "Delivered correctly: three of four. There is a working group about the fourth.",
                "Delivered correctly: four of four. Nobody had expected that. The apology to the staff that had been prepared is cancelled."
            ]
        },
        news: [
            [
                "200 boxes are ready for the move. They are exactly where they are needed, which is in the way.",
                "The open plan is in the meeting room today, and the meeting room is in the corridor. Meetings are held in passing.",
                "To everybody who carried a piano yesterday: we did not have one. Please tell us where it is now.",
                "The extensions are moving too. Anybody who calls you today will reach the room you were in yesterday.",
                "14 things were left over from the move, among them a door. At present it leads nowhere. Please close it all the same."
            ],
            [
                "The move back begins today. Please pack everything the way it came. Most of it is still packed.",
                "Two departments mixed up their boxes during the move. They have worked with each other's files ever since and have better figures.",
                "A diversion has been set up for the third floor. It leads via the fourth.",
                "The colleague who wanted a short rest in a box on Monday has arrived safely in Gütersloh.",
                "The removal company says goodbye. It has taken one box more than we gave it, and does not want to keep it."
            ]
        ]
    },
    cuts: {
        name: "Savings Week",
        rule: "The coffee is thinner and calms you less. In return only every other lamp is on, and the boss sees less.",
        task: "You are the savings sponsor. Every day on the first errand a proposal is waiting for your signature. The savings week itself cost {cost} euros. On Friday somebody will want to know the total.",
        from: "Savings Unit",
        days: [
            [
                {
                    head: "Savings week",
                    text: "We are saving. The savings week was opened with posters, a consultant and a cake. The IT was elected savings sponsor because it had not sent anybody to the vote."
                },
                {
                    head: "Posters",
                    text: "The posters for the savings week were printed in colour by mistake. Please look at them only briefly."
                },
                {
                    head: "Pens",
                    text: "With immediate effect ballpoint pens are to be used to the end. The end is to be presented to Ms Elster."
                },
                { head: "Consultancy", text: "The consultant recommends doing without consultants. He will stay until Friday to oversee this." },
                { head: "Result", text: "The result will be announced today. Dr Wichtig gave the speech yesterday to save electricity." }
            ],
            [
                {
                    head: "Savings week II",
                    text: "After the success of the first savings week we are short of money. We are therefore saving once more. The cake was cheaper this time because we took two. The IT remains savings sponsor, which saves the vote."
                },
                { head: "Light", text: "Anybody who works in the dark will receive a certificate. It will be presented in the dark." },
                {
                    head: "Suggestions",
                    text: "There was one suggestion in the savings suggestion box: sell the box. It has been gone since last night."
                },
                { head: "Applause", text: "With immediate effect applause may be given with one hand. This saves wear on the other." },
                { head: "Cashing up", text: "Today we add it all up. Ms Elster has fetched the good calculator for it." }
            ]
        ],
        answers: {},
        sum: "Saved so far",
        cost: "Cost of the savings week",
        unsigned: "not signed",
        cases: {
            paper: {
                name: "Toilet paper",
                next: {
                    single: "For a given reason: napkins, forms and the workplace-climate handbook are not intended for the toilets.",
                    split: "Kevin separated 32 rolls yesterday. He asks not to be spoken to during the second round.",
                    keep: "The toilet paper stays two-ply. There was applause in several cubicles."
                }
            },
            chairs: {
                name: "Chairs",
                next: {
                    all: "The chairs are back. Please sit down carefully at first all the same.",
                    half: "Ms Elster is still sitting.",
                    his: "Dr Wichtig asks for shorter appointments. We have all agreed."
                }
            },
            plants: {
                name: "Office plants",
                next: {
                    sponsors: "Overnight Arnold pushed a leaf through the ceiling tile. The third floor sends its regards.",
                    sold: "The walls have been freshly painted. Please do not lean on anybody who has leaned on them.",
                    plastic: "The plants are plastic. We repeat: plastic. Please put down the watering can."
                }
            },
            lift: {
                name: "Lift",
                next: {
                    off: "The trial without the lift is over. Dr Wichtig recommends climbing stairs, for others.",
                    down: "The lift goes in both directions again. Two colleagues have stayed at the bottom all the same.",
                    coins: "The lift sent Markus a reminder yesterday. Three euros forty are outstanding."
                }
            },
            water: {
                name: "Water cooler",
                next: {
                    spring: "Anybody who drank from the cellar spring yesterday and understands Latin today, please contact HR.",
                    rain: "No rain is forecast for today. Please drink yesterday.",
                    ration: "The water trade in the corridor is over. Kevin has lost everything and is now drinking it."
                }
            },
            biscuits: {
                name: "Biscuits",
                next: {
                    cut: "A pencil that somebody had bitten into was found in the meeting room yesterday.",
                    half: "Since yesterday there have been whole complaints about the half biscuits.",
                    more: "All meeting rooms are booked out until Friday. No agendas have been submitted."
                }
            },
            clean: {
                name: "Cleaning",
                next: {
                    ourselves: "On the third floor a broom has been running since last night. Dr Wichtig found a socket.",
                    visible: "Please do not lift the carpet in the corridor.",
                    robot: "Norbert has been missing since this morning. He was last seen on his way to the car park."
                }
            },
            vowels: {
                name: "Vowels",
                next: { all: "Gd mrnng. Ths s nt n rrr.", only_e: "The E is back. A transeetion peeriod is plaanned.", his: "Dr Wchtg wshs y nc dy." }
            }
        },
        none: "Nobody signed yesterday. That did at least save the ink.",
        end: {
            head: "Final account",
            early: "The week was over before the accounts could be settled. Ms Elster settled them all the same.",
            unasked: "On Friday somebody wanted to know the total. None came. Ms Elster drew a line and wrote 'to follow' underneath.",
            stand: "Saved: {n} euros",
            word: {
                more: "Saved: {n} euros. Cost of the savings week: {cost} euros. So saving has paid off for the first time. The next savings week has been approved, with a bigger cake.",
                less: "Saved: {n} euros. Cost of the savings week: {cost} euros. According to the consultant the difference is an investment in saving.",
                minus: "Saved: {n} euros. Cost of the savings week: {cost} euros. The consultant calls this the usual case. The bill for that will follow separately."
            }
        },
        news: [
            [
                "At the opening of the savings week the red ribbon was not cut but rolled up. It will be needed again.",
                "With immediate effect emails go without a salutation. That saves four hours a year. The complaints about it take six.",
                "The drinks machine now fills cups only two thirds full. The last third is anticipation.",
                "The newsletter 'Saving with Dr Wichtig' appears for the fourth time this week today, on 32 pages and in colour.",
                "The savings week will close with fireworks. They consist of one sparkler. Please be on time."
            ],
            [
                "The second savings week is using the posters of the first. With a felt pen 'We are saving' was turned into 'We are still saving'.",
                "The air conditioning now runs only while somebody is talking about the weather. Please take turns.",
                "Overtime will no longer be paid but honoured. The honouring takes place after closing time.",
                "Ms Elster has found eleven cents in the building. They were booked one by one and now have a cost centre of their own.",
                "The savings are being added up today. Anybody who still has some should hand them in to Ms Elster."
            ]
        ]
    }
};
