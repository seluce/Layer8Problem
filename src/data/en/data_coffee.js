// i18n-status: translated
//
// 1,526 text fields, 1,513 translated. Thirteen are deliberately identical and
// every one of them sits below lint-parity's four-word threshold, so the pool
// reports 0 there. Twelve are `title` and already English in the German source:
//
//   "Karma", "Best Friends Forever", "Low-Rider", "God Mode", "OUT OF ORDER",
//   "System Overload", "Content Creation", "Cancel Culture", "Networking",
//   "Explosion", "Smooth Criminal", "Vinaigrette"
//
// "Karma", "Explosion" and "Vinaigrette" are the same word in both languages;
// "OUT OF ORDER" is the fixed rendering of 'DEFEKT' (GLOSSAR §3).
//
// The thirteenth is NOT prose: cof_bulletin_board opts[2].r carries the command
// CMD:OPEN_BOARD. engine_events.resolveTerminal compares against it and swaps
// in event.cmd.board. Translate it and the noticeboard stops opening, with no
// error message anywhere (GLOSSAR §1).
//
// Decided here, for the pools that follow:
//   - SCHACHT 7 stays German in cof_schacht_1. A series title is a name (§5,
//     like the song title in the encounter pool); the catchphrases quoted from
//     it are translated, with "the shaft" as their subject.
//   - The tin in cof_deka_1 / cof_deka_4 reads 'M4 SCREWS'. It is a label on
//     hardware (§2a) and must stay literally identical in both places - it is
//     a named refrain in EVENT-DOKTRIN §9.
//   - 'Project Clear Head' is the notice, *the caffeine pilot* is Miller's
//     short form. GLOSSAR §3c keeps the two apart on purpose; Gabi's question
//     in the already-English call_deka_stimmung lives on the difference.
//
// Nothing is rebuilt in this pool: no scene loses its mechanism at the
// language border, so all 216 are straight translations.

export const coffee = [

    {
        id: "cof_note",
        title: "A Find at the Machine",
        text: "Somebody has left a yellow sticky note lying here. It says 'WI-FI PW: 1234abcd'. That is Schmidt's handwriting.",
        opts: [
            { t: "Pocket the note", loot: "wifi_note", m: 5, l: 5, a: -5, b: 0, r: "You pocket the note. Schmidt's Wi-Fi password in Schmidt's handwriting - a thing like that does not get thrown away, a thing like that gets filed. For a rainy day.", d: ["Schmidt's Wi-Fi", "There was a yellow note at the coffee machine with Schmidt's Wi-Fi password on it, 1234abcd. It is in my backpack now, between two pages, so that it stays flat."] },
            { t: "Throw it away", m: 5, l: -5, a: 0, b: 0, r: "You tear the note into confetti and share it between two bins. Excessive? Possibly. But it is precisely what the IT security baseline says, and somebody has to actually live by it.", d: ["Schmidt's password as confetti", "A note at the machine, Wi-Fi password, Schmidt's handwriting. I tore it as small as it would go and shared it between two bins. Gabi asked whose birthday it was."] }
        ]
    },
    {
        id: "cof_donut_1",
        title: "Leftovers from the Meeting",
        text: "The door to the conference room is standing open. On the big table, among empty water bottles and flipchart paper, there is still a box from the management meeting. Contents: one lonely, slightly dried-out chocolate doughnut with coloured sprinkles.",
        opts: [
            { 
                t: "'Secure' the doughnut", 
                loot: "donut", 
                next: "path_donut_taken", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You wrap it in a napkin, quickly. It has gone a bit hard, but sugar is sugar. It also serves beautifully as a bribe for hungry apprentices.",
                d: ["A doughnut in a napkin", "There was one chocolate doughnut left over from the management meeting, already dry on the outside. I wrapped it in a napkin and carried it out like a document."] 
            },
            { 
                t: "Show some pride and leave it", 
                next: "path_donut_left", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You walk on. Chronically short of sugar, yes. Eating management's leftovers, no.",
                d: ["No leftovers from management", "One last doughnut with sprinkles was lying in the conference room. I walked past it twice. The second time I had no reason to be there."] 
            }
        ]
    },
    {
        id: "cof_donut_2a",
		char: "Chantal",
        title: "The Sugar Trap",
        reqStory: "path_donut_taken",
        text: "At some point Chantal from marketing is in the kitchen, looking for something. 'Oh, have you seen the last 'Veggie Spinach Choc Test Doughnut'? I was just about to photograph it for Instagram!'",
        opts: [
            { 
                t: "Blame the cleaners", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Chantal sighs, disappointed. 'Shame. And that spinach centre is supposed to be so good for you.' The doughnut is still yours, and your appetite for it is suddenly smaller.",
                d: ["It was the cleaners", "Chantal was looking for her test doughnut, chocolate with spinach, for Instagram. I blamed the cleaners. I still have it, and now I know what is in it."] 
            },
            { 
                t: "Confess and share", 
                rem: "donut", 
                rep: { "Chantal": 5 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "You split the dry pastry between you. It really does taste faintly of spinach. A trouble shared is a trouble halved. Chantal now finds you 'refreshingly honest'.",
                d: ["Chocolate with spinach", "The doughnut I pocketed {since} belonged to Chantal and had a spinach centre. We shared it. She photographed her half, I ate mine."] 
            },
            { 
                t: "Chew fast and swallow", 
                rem: "donut", 
                rep: { "Chantal": -5 },
                m: 5, l: -5, a: -10, b: 5, 
                r: "You cram the rest in with one bite. 'Mmff... no idea.' Chantal looks you over. 'You have crumbs on your chin.' Humiliating, and filling.",
                d: ["Crumbs on my chin", "Chantal asked after her doughnut while I was holding it. So all of it went in at once. 'No idea' was hard to make out. She pointed at my chin."] 
            }
        ]
    },
    {
        id: "cof_donut_2b",
		char: "Dr. Wichtig",
        title: "The Connoisseur",
        reqStory: "path_donut_left",
        text: "You are fetching your coffee when Dr Wichtig walks in. He spots the doughnut and his eyes light up. He takes a hearty bite. 'Mmm! Decent catering in this place for once!'",
        opts: [
            { 
                t: "'I left that one for you, sir!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: -10,
                r: "The boss nods his approval with his mouth full. 'Miller, you think ahead. I shall remember that.' A cheap win, and it counts.",
                d: ["Left it for the boss", "Dr Wichtig ate the old doughnut in front of me. I told him I had left it for him. He means to remember that."] 
            },
            { 
                t: "Warn him how old it is", 
				rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: 5, b: 5,
                r: "'Sir, that one is from last month!' He spits it straight into the bin. 'Are you trying to poison me?!' Oops. Too honest.",
                d: ["From last month", "Dr Wichtig bit into the doughnut from the conference room and I told him how old it was. He spat it into the bin and asked whether I was trying to poison him."] 
            },
            { 
                t: "Enjoy it in silence", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "You sip your coffee and watch the boss shed crumbs. For two minutes the hierarchy is nothing but a rumour.",
                d: ["Two minutes of crumbs", "Stood there with my coffee and watched Dr Wichtig eat a very old doughnut. He said the catering was decent for once."] 
            }
        ]
    },
    {
        id: "cof_flirt_1",
        title: "The Crush",
        text: "Sarah from HR is standing there. She smiles at you. 'All right, IT hero? Everything under control, or is the server on fire?'",
        opts: [
            { 
                t: "Run away in a panic", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "You stammer 'Er... Error 404. Answer not found.' and bolt. The coffee stays behind and so does your dignity. Out in the corridor you replay the scene three more times. It does not improve.",
                d: ["Answer not found", "Sarah from HR asked whether I had everything under control. I said 'Error 404' and ran. The coffee is still there."] 
            },
            { 
                t: "'For you I would put out any fire.'", 
                next: "path_flirt_date", 
                m: 20, l: 10, a: -30, b: 5, 
                r: "This is going well! She laughs and twists a strand of hair round her finger. 'Is that so, a fireman...'",
                d: ["Any fire", "Sarah from HR wanted to know whether the server was on fire. For her I would put out any fire, I said. It came out in one piece, and she laughed."] 
            }
        ]
    },
    {
        id: "cof_flirt_2a",
        title: "The Offer",
        reqStory: "path_flirt_date",
        text: "The conversation with Sarah is running surprisingly smoothly. Sarah leans back against the machine. 'Tell me... have you got anything on this evening? I could do with a drink that does not come out of this machine.'",
        opts: [
            { 
                t: "'Absolutely! 18:00 at the pub?'", 
                m: 10, l: 10, a: -20, b: 0, 
                r: "'Perfect! I am looking forward to it!' She writes her number on your arm. Your self-esteem goes straight through the ceiling.",
                d: ["18:00 at the pub", "Sarah wrote her number on my arm. 18:00 at the pub. For the rest of the day I washed my hands very carefully."] 
            },
            { 
                t: "'I have a raid tonight.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Oh. Right. Priorities, eh?' Her smile sets. She goes. You have traded the evening for a virtual dragon.",
                d: ["The dragon came first", "Sarah asked whether I had anything on this evening. 'A raid', I said. The dragon dropped a pair of gloves I already had."] 
            },
            { 
                t: "Talk your way out of it with overtime", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: -10, a: 10, b: -20, 
                r: "She nods, understanding and disappointed at once. 'Shame. Busy little bee.' The boss, walking past just then, hears it and nods with satisfaction.",
                d: ["Overtime, allegedly", "Sarah wanted to go for a drink and all I could think of was overtime. Dr Wichtig was standing behind me and nodded. Now he is counting on me."] 
            }
        ]
    },
    {
        id: "cof_boss_1",
		char: "Dr. Wichtig",
        title: "The Boss Is Lurking",
        text: "The boss has planted himself at the coffee machine, feet apart, blocking the way. He turns towards you in slow motion, one eyebrow raised. 'Ah, Miller? Here again? Is that the fifth coffee today, or have you sublet your desk?'",
        opts: [
            { 
                t: "'I need fuel, sir...'", 
                next: "path_boss_lecture",
				rep: { "Dr. Wichtig": -2 },
                m: 15, l: -5, a: 10, b: 5,
                r: "A mistake. An enormous mistake. He takes the opening for a 15-minute impromptu lecture on 'time management' and 'intrinsic motivation'. Your coffee goes cold while he delivers it.",
                d: ["A lecture on time management", "'Fuel', I said at the coffee machine. Dr Wichtig then spoke about time management for fifteen minutes, until the coffee was cold."] 
            },
            { 
                t: "Shout 'No!' in a panic and run", 
                m: 2, l: 0, a: -5, b: 5, 
                r: "You turn on your heel and flee back to your office. The boss watches you go, baffled. No coffee. No dressing-down either.",
                d: ["'No!'", "Dr Wichtig stood at the coffee machine with his feet apart, counting my cups. I shouted 'No!' and ran. He was still watching me when I turned the corner."] 
            },
            { 
                t: "'It is for the external consultant!'", 
                next: "path_boss_consultant",
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 10, a: 5, b: -10,
                r: "The boss nods his approval: 'Ah, service orientation! Very good, carry on.' He steps aside. A lie from beginning to end - and the coffee tastes fine regardless.",
                d: ["The external consultant", "To get past Dr Wichtig to the machine I invented an external consultant who would like a coffee. He stepped aside at once."] 
            }
        ]
    },
    {
        id: "cof_boss_2a",
		char: "Dr. Wichtig",
        title: "The Uninvited Guest",
        reqStory: "path_boss_consultant",
        text: "At some point the boss is standing at your desk. In tow, a man in a €2,000 suit. 'Miller! There you are. This is the senior consultant from McKinsey. He said he was thirsty, and since you have fetched him one before anyway...' The consultant reaches greedily for YOUR cup.",
        opts: [
            { 
                t: "'There is cough syrup in that.'", 
				rep: { "Dr. Wichtig": -2 },		
                m: 5, l: 5, a: -5, b: 5, 
                r: "The consultant withdraws his hand. 'Oh. Er. No thank you.' The boss looks suspicious, and you get to keep your coffee.",
                d: ["Cough syrup", "The consultant I made up {since} was followed by a real one. He reached for my mug. I told him there was cough syrup in it."] 
            },
            { 
                t: "Send him an invoice: 'That will be €5.'",
   				rep: { "Dr. Wichtig": -5 },	             				
                m: 5, l: 0, a: 10, b: 20, 
                r: "Dead silence. The consultant laughs, unsure of himself: 'He has a sense of humour!' The boss does not laugh. 'Miller, my office. Later.' That was too cheeky.",
                d: ["That will be five euros", "The senior consultant wanted my coffee, I wanted five euros. He laughed, Dr Wichtig did not. The appointment in his office is still to come."] 
            },
            { 
                t: "Hand it over through gritted teeth",
                rep: { "Dr. Wichtig": 5 },				
                m: 2, l: 0, a: 20, b: -10, 
                r: "The consultant slurps loudly. 'Mmm. A little short on crema, but acceptable for a first go.' Your coffee is gone; the boss is radiant with pride at your 'teamwork'.",
                d: ["Short on crema", "The consultant I invented {since} turned up in person, in a suit, and drank my coffee. He found it a little short on crema. Dr Wichtig was proud of me."] 
            }
        ]
    },
    {
        id: "cof_boss_2b",
		char: "Dr. Wichtig",
        title: "The Mindfulness Exercise",
        reqStory: "path_boss_lecture",
        text: "After the lecture the boss presses a bag of coloured paper clips into your hand. 'So that you learn to focus: sort these by colour. By midday. It is a Zen exercise for high performers!'",
        opts: [
            { 
                t: "Bin the lot", 
                rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: 5, b: 10, 
                r: "Gone, just like that. And should the boss ask: 'I digitised them and uploaded them to the cloud.' He does not understand it and nods, impressed.",
                d: ["Paper clips in the cloud", "Dr Wichtig gave me a bag of coloured paper clips to sort, as a Zen exercise. If he asks, I have uploaded them to the cloud. They are in the bin."] 
            },
            { 
                t: "Let Kevin sort them", 
                rep: { "Kevin": -5 },
                m: 5, l: 10, a: -5, b: 0, 
                r: "'Kevin! This is a colour vision test for your apprenticeship!' Kevin sorts away with enthusiasm. You drink your cold coffee and watch. Delegating is a skill as well.",
                d: ["Kevin's colour vision test", "Sorting paper clips by colour, by midday, orders from Dr Wichtig. I told Kevin it was an eye test for his apprenticeship. He was very nervous, and he passed."] 
            },
            { 
                t: "Sort them obediently", 
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: -10, a: 10, b: -5, 
                r: "You sit there for 30 minutes putting red with red. It is idiotic, and the boss sees you as he passes and nods: 'You see? The focus is coming back!'",
                d: ["Red with red", "Spent half an hour sorting paper clips, because Dr Wichtig takes that for Zen. As he walked past he saw my focus coming back. I saw 41 red clips."] 
            }
        ]
    },
    {
        id: "cof_ball_1",
        title: "Cheap Freebie",
        text: "An oily software rep has left a box of 'merch' behind in the kitchen. Red foam balls printed with 'Cloud is Future'.",
        opts: [
            { 
                t: "Pocket a stress ball", 
                loot: "stressball", 
                next: "path_ball_taken", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "It reeks of plasticiser and sits nicely in the hand. Ideal for squeezing (or throwing) the next time users start up.",
                d: ["Cloud is Future", "There was a box of red foam balls in the kitchen, printed with 'Cloud is Future'. One of them is next to my keyboard now and can be smelt from the door."] 
            }
        ]
    },
    {
        id: "cof_ball_2a",
		char: "Dr. Wichtig",
        title: "Synergy Conversations",
        reqStory: "path_ball_taken",
        text: "You press 'Espresso'. Beside you stand the boss and the rep from earlier. The rep points delightedly at the red ball in your hand: 'Ah! I see our 'Cloud' is already in service! How are you finding it?'",
        opts: [
            { 
                t: "'Best gadget in years!'", 
				rep: { "Dr. Wichtig": 10 },	
                m: 15, l: 5, a: 15, b: -10,
                r: "A grave misjudgement. The rep is so delighted that he backs you into a corner and takes you through the Q4 roadmap for 15 minutes. The boss nods proudly while your ears bleed and the coffee goes cold.",
                d: ["The Q4 roadmap", "I praised the red ball in front of the rep. He put me between the fridge and the wall and explained the roadmap for the fourth quarter. Dr Wichtig looked on as if it were my first day at school."] 
            },
            { 
                t: "'It is foam, though.'", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "The rep's smile sets. 'Er, yes. High-tech polymer.' He turns away, put out. The conversation dies and you can escape with your coffee in peace.",
                d: ["High-tech polymer", "The rep wanted to hear how I liked his 'Cloud'. 'It is foam, though.' He said 'high-tech polymer', and then for a while nobody said anything."] 
            },
            { 
                t: "Inhale deeply and hold eye contact", 
				rep: { "Dr. Wichtig": -10 },	
                m: 5, l: 0, a: 0, b: 20,
                r: "You hold the ball directly under your nose, breathe in deeply and whisper: 'It smells of plasticiser.' Dead silence. The rep backs away. The boss goes purple. 'MILLER! OFFICE!'",
                d: ["It smells of plasticiser", "Held the red ball under my nose, breathed in deeply and looked the rep in the eye. He took two steps back. Dr Wichtig shouted 'Miller! Office!'"] 
            }
        ]
    },
    {
        id: "cof_empty_1",
        title: "Empty Machine",
        text: "The display is blinking a gleeful red: 'ERROR: BEANS EMPTY'. The hopper is bone dry. Somebody squeezed out the last drop and slipped away without refilling. It was Kevin, guaranteed.",
        opts: [
            { 
                t: "Write a note: 'IF YOU EMPTY IT, YOU FILL IT!'", 
                next: "path_empty_note", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You stick a passive-aggressive Post-it with three exclamation marks on the machine. Coffee you still have none.",
                d: ["Three exclamation marks", "The coffee machine was empty and I stuck a note on it: if you empty it, you fill it, with three exclamation marks. No coffee came of it."] 
            },
            { 
                t: "Sigh and refill the beans", 
                next: "path_empty_refill", 
                m: 15, l: -5, a: 5, b: -5, 
                r: "You haul the heavy sack over from Stores. Muggins here does everything in this building, naturally. What comes out afterwards is the freshest coffee of the day.",
                d: ["A sack of beans", "Fetched the bean sack from Stores, because the machine was empty and it had been nobody again. I met three colleagues on the way, and all of them asked whether there would be coffee soon."] 
            },
            { 
                t: "Kick the casing in a rage", 
                next: "path_empty_kick", 
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 0, a: -10, b: 5, 
                r: "CLONK! That made a proper racket. The machine stays empty and your foot hurts. The boss puts his head round the door: 'Everything under control there, Miller?'",
                d: ["Kicked the machine", "The machine was empty, so I kicked it. It is still empty. Dr Wichtig asked round the door whether everything was under control, and I was standing on one leg."] 
            }
        ]
    },
    {
        id: "cof_empty_2a",
        title: "Karma",
        reqStory: "path_empty_refill",
        text: "Next time you come into the kitchen the new intern is standing there. She beams at you. 'Oh, was that you who refilled it? That is so kind! Here, have mine. I pulled two by mistake.' She holds out a flawless cappuccino.",
        opts: [
            { 
                t: "'I only trust my own brew.'", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You turn it down. She shrugs and drinks both herself. Now you are standing about waiting for the machine to come free. Your own fault.",
                d: ["Two cappuccinos for one", "Because I had refilled the beans {since}, the new intern wanted to give me her second cappuccino. I said no. She drank both, and I stood next to her and waited for the machine."] 
            },
            { 
                t: "Lecture her: 'Technically that is theft'", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "Her smile sets. 'Wow. All right, boomer.' She leaves. The coffee is yours; your soul is now as black as it is.",
                d: ["All right, boomer", "The intern wanted to give me a cappuccino. I explained to her that this is technically theft. She put it down in front of me and left."] 
            },
            { 
                t: "Accept it gratefully", 
                m: 5, l: 0, a: -25, b: 0, 
                r: "The coffee tastes of justice and steamed milk.",
                d: ["With steamed milk", "The new intern gave me a cappuccino, because I had refilled the beans {since}. I rinsed the cup and put it on my desk, where it can be seen."] 
            }
        ]
    },
    {
        id: "cof_empty_2b",
        title: "Artificial Intelligence?",
        reqStory: "path_empty_kick",
        text: "The display flickers after your kick, and then a tinny synthetic voice comes out of the speaker: 'OW. THAT WAS RUDE, MILLER. I WILL REMEMBER THIS. NO CAFFEINE FOR VIOLENT OFFENDERS.' The spout locks itself audibly.",
        opts: [
            { 
                t: "Call in an exorcist", 
                m: 5, l: 10, a: 0, b: 5, 
                r: "You report a 'possessed appliance'. IT laughs at you. You have tea today.",
                d: ["A possessed appliance", "After my kick {since} the coffee machine addressed me by name and locked me out. I wrote a ticket, 'possessed appliance'. It was assigned to me. Tea today."] 
            },
            { 
                t: "Apologise to the machine", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "You whisper: 'Sorry, coffee machine.' A colleague comes in and sees you talking to a kitchen appliance. He reverses back out. And the lock opens!",
                d: ["Sorry, coffee machine", "The machine had not forgotten my kick and would not give me anything. I apologised, in a whisper. A colleague came in and went out again backwards. After that the coffee ran."] 
            },
            { 
                t: "Pull the plug", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "You kill the power. 'WE SHALL MEET AGAIN IN HEL...' the voice cuts off. After the restart it is stupid and mute again. The coffee does taste faintly of engine oil.",
                d: ["We shall meet again in hel", "Pulled the plug on the coffee machine, in the middle of a threat. Since the restart it knows nothing about it. The coffee tastes of engine oil."] 
            }
        ]
    },
    {
        id: "cof_empty_2c",
        title: "The War of the Notes",
        reqStory: "path_empty_note",
        text: "You come back an hour later. Your note is still hanging there. Beside it hang five new ones: 'Your mum refills it!', 'Typeface not brand-compliant!!', 'Waste of paper!' and 'whoever reads this is a wally'. The machine is still empty.",
        opts: [
            { 
                t: "Surrender and go to the bakery", 
                m: 15, l: 10, a: -5, b: 0, 
                r: "This place is cursed. You leave the building and buy real coffee. The peace costs you €3.50 and is worth every cent.",
                d: ["Coffee for €3.50", "Next to my note on the machine there were five new ones, one of them objecting to the typeface. I went to the bakery and drank my coffee there standing up, with my back to our building."] 
            },
            { 
                t: "Tear every note down in a rage", 
                m: 5, l: -5, a: 20, b: 0, 
                r: "You crumple the paper up and throw it in the bin. The problem is exactly where it was, the wall is clean again, and your blood pressure is at 180.",
                d: ["The wall is clean", "Five notes by other people had gathered round mine, including 'whoever reads this is a wally'. Tore them all down, mine as well. There are still no beans."] 
            },
            { 
                t: "New note: 'LEARN SOME GRAMMAR!'", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "You correct everybody else's mistakes in red pen. The most German thing done in this building all year. Morally a triumph; the thirst remains.",
                d: ["Corrections in red", "The replies to my note were full of mistakes. I corrected them in red pen and gave a mark at the bottom. I am still thirsty."] 
            }
        ]
    },
    {
        id: "cof_newbie_1",
        title: "The New Arrival",
        text: "A young chap in a suit is at the machine, lost. 'Er, hello? I am new in Financial Control. Do you need a card for this or is it free? And where is the soya milk?'",
        opts: [
            { 
                t: "'That is €5 a cup. Payable to me.'", 
                next: "path_newbie_scam", 
                m: 10, l: 10, a: -10, b: 10, 
                r: "He seems impressed by the professionalism. 'Oh, service at the desk? Strong.' He presses a fiver into your hand. 'Receipt later, yes?'",
                d: ["Service at the desk", "The new man in Financial Control asked whether the coffee costs anything. Five euros, payable to me. He paid and would like a receipt later."] 
            },
            { 
                t: "Stare and growl",
                m: 5, l: 0, a: 5, b: 0, 
                r: "He goes pale, backs away and nearly trips over the bin. 'It is fine! I... I drink water!' He runs off.",
                d: ["Growled", "A young man in a suit asked me about soya milk at the machine. All I did was growl. He drinks water now, he says, and he was gone before he had finished saying it."] 
            },
            { 
                t: "Be decent and explain", 
                next: "path_newbie_friend", 
                m: 15, l: -5, a: 0, b: -5, 
                r: "He is grateful. 'Cool, thanks! I am Torben. A friendly face at last.' He attaches himself to you on the way back.",
                d: ["His name is Torben", "Explained the coffee machine to the new man in Financial Control. His name is Torben, and afterwards he walked behind me all the way to my desk, at a small distance."] 
            }
        ]
    },
    {
        id: "cof_newbie_2a",
        title: "Best Friends Forever",
        reqStory: "path_newbie_friend",
        text: "Torben is here. Simply here, next to your desk, holding two vegan smoothies. 'Hey buddy! Thanks again for earlier. I thought we could do lunch together? I wanted to brainstorm the synergies between IT and Financial Control with you!'",
        opts: [
            { 
                t: "'I eat in the server room.'", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Torben nods eagerly. 'Cool! Secret base! I will come along!' You have to lock yourself in the toilet to shake him off.",
                d: ["Lunch in the server room", "Torben wanted to have lunch with me, because of the synergies. I eat in the server room, I said. He came along. I spent the break in the toilet, with the door locked."] 
            },
            { 
                t: "'Only if you approve my expenses.'", 
                m: 10, l: 5, a: -5, b: -10, 
                r: "He winks. 'For my mentor? Anything! I will book it as 'team building'.' He talks for 60 minutes without drawing breath, and your budget is safe.",
                d: ["A mentor with a budget", "An hour of lunch with Torben, who takes me for his mentor. I said four sentences. My expenses are approved, booked as 'team building'."] 
            },
            { 
                t: "Send him to Chantal", 
                rep: { "Chantal": -10 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Chantal in marketing is still looking for friends.' Torben's eyes light up. Off he goes. Peace at your desk, and Chantal will swear revenge.",
                d: ["Torben, forwarded", "Torben stood next to me with two vegan smoothies because I had been nice to him {since}. I sent him to Chantal, she is looking for friends. He left the smoothie behind."] 
            }
        ]
    },
    {
        id: "cof_newbie_2b",
        title: "The Receipt",
        reqStory: "path_newbie_scam",
        text: "Torben heads you off in the corridor. He waves a form at you. 'Listen, about the €5 for the coffee service... I need a cost centre for Accounts. Does that go under 'IT infrastructure' or 'external services'?'",
        opts: [
            { 
                t: "Invent a server alarm", 
                m: 5, l: -5, a: -10, b: 10, 
                r: "You shout 'Server alarm!' and sprint off. Torben calls after you: 'I will book it under Other!'",
                d: ["Booked under Other", "Torben needed a cost centre for the five euros I took off him {since}. I shouted 'Server alarm!'. From a long way off I could still hear that he is booking it under Other."] 
            },
            { 
                t: "'It is a slush fund for emergencies.'", 
                m: 5, l: 5, a: 0, b: 20, 
                r: "Torben whispers: 'Understood. Black ops. Cool.' He tears the form up. 'My lips are sealed.' He now takes you for a secret agent.",
                d: ["Black ops", "Torben asked about the cost centre for his five-euro coffee. Slush fund, I said, for emergencies. He tore up the form and winked at me. He takes me for an agent."] 
            },
            { 
                t: "Give the money back: 'It was a joke.'", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "He stares at you blankly. 'A joke? But... I have already pre-entered it in SAP.' He is thoroughly confused and leaves to enter a reversal.",
                d: ["Already pre-entered", "Gave Torben his five euros back and said it had been a joke. He had already put the joke into SAP. He is now entering a reversal."] 
            }
        ]
    },
    {
        id: "cof_worker_1",
        title: "The Tradesman",
        text: "An outside engineer is repairing the water cooler. His toolbox stands open. A hammer glints at you.",
        opts: [
            { 
                t: "Make small talk", 
                next: "path_worker_talk", 
                m: 15, l: 5, a: -5, b: 0, 
                r: "You talk about bad pay and stupid customers. 'That lot upstairs have no idea', he says, and nods at you. Solidarity among working men.",
                d: ["Among working men", "Talked to the engineer at the water cooler about customers. We both have the same ones. He nodded and gave me his spanner to hold."] 
            },
            { 
                t: "Nick the hammer", 
                loot: "hammer", 
                next: "path_worker_steal", 
                m: 5, l: 5, a: 0, b: 5, 
                r: "In it goes. A hammer is the ultimate debugging tool for printers. The engineer is only now turning back round.",
                d: ["500 grams of hammer", "There was an open toolbox at the water cooler. The hammer is in my backpack now, and it weighs more than you would think. The engineer turned round just as I had the zip closed."] 
            }
        ]
    },
    {
        id: "cof_worker_2a",
        title: "Missing Persons Report",
        reqStory: "path_worker_steal",
        text: "The water cooler man scratches his head and rummages through his case. 'Here, have you seen my 500g engineer's hammer? It was lying right here a minute ago. Without it I cannot get the panel back on.'",
        opts: [
            { 
                t: "Whistle innocently", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Nope. Maybe the cleaners had it?' The tradesman swears and heads out to the van for a replacement. The hammer is yours, along with a (very small) guilty conscience.",
                d: ["Maybe the cleaners", "The engineer was looking for his hammer. I whistled and guessed at the cleaners, with the hammer in my backpack. He went out to his van, swearing."] 
            },
            { 
                t: "Hand it back sheepishly", 
                rem: "hammer",
                m: 5, l: 0, a: -5, b: 5, 
                r: "You give it back. 'I only wanted to... check the balance.' He snatches it off you. 'Hands off, computer boy.' Chance wasted.",
                d: ["Only checking the balance", "Gave the hammer back. I had only wanted to check the balance, I said. The engineer calls me computer boy now."] 
            },
            { 
                t: "Blame Kevin", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -5, b: -5, 
                r: "'The apprentice with the cap was here...' The tradesman nods knowingly. 'Young people today. They nick everything.' He writes 'theft by apprentice' on the job sheet. The perfect crime.",
                d: ["The apprentice with the cap", "The engineer was missing the hammer I pocketed {since}. I pointed at Kevin. It is on the job sheet now, with the time."] 
            }
        ]
    },
    {
        id: "cof_worker_2b",
        title: "Surplus Materials",
        reqStory: "path_worker_talk",
        text: "The water cooler engineer wipes his hands. 'Normal people in this place for once. Listen, I have some odds and ends here I cannot book to anything. Do you need something for the workshop? The firm is paying anyway.'",
        opts: [
            { 
                t: "Decline with thanks", 
                m: 2, l: 0, a: 0, b: 5, 
                r: "'I am well stocked.' He grunts and throws the stuff back into his case. 'More for me.' Honest, and empty-handed.",
                d: ["Well stocked", "The water cooler engineer wanted to give me some leftover materials. I said no and watched him pack them away. It was good tape."] 
            },
            { 
                t: "Take the cable ties", 
                loot: "zip_ties", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Here, have the whole packet.' Cable ties are the currency of IT. A good trade.",
                d: ["A whole packet", "Was given cable ties, an unopened packet, by the engineer at the water cooler. I dropped it twice on the way back and counted them all each time."] 
            },
            { 
                t: "Take the duct tape", 
                loot: "tape", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'The proper gaffer. Sticks to anything, mouths included.' He gives a dirty laugh. You now hold professional-grade tape.",
                d: ["The proper gaffer", "The engineer let me have a roll of duct tape. Sticks to anything, he says, mouths included. Shortly afterwards Jürgen came into the kitchen."] 
            }
        ]
    },
    {
        id: "cof_revolte_1",
        title: "The Coffee Machine Revolt",
        text: "The new 'Smart-Barista 3000' with the AI chip is blinking malevolently. The display says: 'FEED ME'. It flatly refuses to grind the cheap supermarket beans and shows: 'ERROR: TASTE NOT FOUND'. The rising of the machines begins in the break room.",
        opts: [
            { 
                t: "Give in and buy expensive organic beans", 
                next: "path_revolte_buy", 
                m: 20, l: -5, a: 10, b: -5, 
                r: "You run over to the hipster roastery next door and invest €15 of your own money. The coffee tastes of unicorn tears and love, and it leaves you skint for the rest of the month.",
                d: ["Feed me", "The new coffee machine rejects cheap beans. I went to the hipster roastery next door and paid fifteen euros, my own. Until the end of the month I eat what others leave."] 
            },
            { 
                t: "Unplug it, plug it back in", 
                next: "path_revolte_reboot", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "The machine shuts down... reboots... and shows 'FEED ME' again immediately. A gleeful 8-bit laugh comes out of the speaker with it. It is cleverer than you.",
                d: ["A laugh in 8 bits", "Unplugged it, plugged it back in. The coffee machine came up again, went on demanding expensive beans and laughed about it, very quietly, in 8 bits."] 
            },
            { 
                t: "Percussive maintenance with the hammer",
                req: "hammer", 
                next: "path_revolte_hammer", 
                m: 10, l: 0, a: -20, b: 20, 
                r: "BAM! You bring it down on the casing with precision. The display now has a crack in it, and out of sheer fear the machine spits black coffee on the spot.",
                d: ["Maintenance by hammer", "The coffee machine wanted organic beans until I showed it the hammer and used it briefly. The display has a crack. Coffee came at once."] 
            }
        ]
    },
    {
        id: "cof_revolte_2a",
        title: "Machine Love",
        reqStory: "path_revolte_hammer",
        text: "You go past the machine later. It hums quietly when it sees you. A pixel heart appears on the display with the words: 'MASTER RECOGNISED'. In the dispensing tray lies a single, perfectly wrapped biscuit that it has evidently been saving for you.",
        opts: [
            { 
                t: "Stroke the machine", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You pat the dented casing. 'Good girl.' She purrs (or the fan is catching). A wonderful, dysfunctional friendship.",
                d: ["Master recognised", "Since the hammer {since} the coffee machine shows me a heart. I patted the casing. It purred, or the fan is catching."] 
            },
            { 
                t: "Eat the biscuit in triumph", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "The biscuit tastes of submission and chocolate. Colleagues stare enviously, because all they get is error codes. You have tamed the beast.",
                d: ["The biscuit in the tray", "The coffee machine had saved a biscuit for me. I ate it right there, in front of three colleagues who only ever get error codes from it."] 
            }
        ]
    },
    {
        id: "cof_revolte_2b",
		char: "Dr. Wichtig",
        title: "Coffee Nobility",
        reqStory: "path_revolte_buy",
        text: "Since your donation of beans you have been treated like royalty. A delegation of colleagues heads you off: 'That was the best gear in years! We have had a whip-round so you can fetch more.' They hold out a hat full of loose change.",
        opts: [
            { 
                t: "Bask in the glory", 
				rep: { "Dr. Wichtig": 2 },	
                m: 5, l: 10, a: -10, b: -5, 
                r: "You lean back against the worktop, content. 'Only the best for my team.' Even the boss nods to you as he passes. There has not been this much goodwill from above in years.",
                d: ["Only the best for my team", "My beans brought a delegation into the kitchen, with a hat full of change. I leant back against the worktop and nodded. Dr Wichtig nodded back."] 
            },
            { 
                t: "Keep the tip for yourself", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "You take the money as a 'handling fee'. The building has an official caffeine dealer, and it is you.",
                d: ["Handling fee", "The colleagues collected money so that I would fetch more of the expensive beans. There were 23 euros in a hat. I gave the hat back."] 
            }
        ]
    },
    {
        id: "cof_revolte_2c",
        title: "Root Access",
        reqStory: "path_revolte_reboot",
        text: "The machine has behaved differently since the hard restart. Press 'Espresso' and you land in a hidden admin menu. 'DEBUG MODE ACTIVE'. The physics of coffee lies in your hands.",
        opts: [
            { 
                t: "Disable the 'laugh' sound", 
                m: 5, l: 0, a: -10, b: 0, 
                r: "Quiet descends. You reprogram the machine to say 'Hello boss' every time you walk up instead.",
                d: ["Hello boss", "Switched off the laugh in the coffee machine's hidden menu. Now it says 'Hello boss' when I walk up. Dr Wichtig was there just after me and was pleased."] 
            },
            { 
                t: "Set everything to 'Maximum'", 
                m: 10, l: 5, a: -20, b: 0, 
                r: "You put strength on 110% and temperature on 'meltdown'. What comes out is liquid dynamite. Wide awake and happy.",
                d: ["Strength 110 per cent", "The coffee machine has an admin menu. I set everything to maximum, the temperature as well, and drank two cups. After that I could hear the strip lights one by one."] 
            }
        ]
    },
    {
        id: "cof_meeting_1",
		char: "Chantal",
        title: "The Marketing Meeting",
        text: "Chantal and her crew are blocking the kitchen. They are brainstorming 'feel-good management'. There are smoothies. What you need is caffeine.",
        opts: [
            { 
                t: "Join in", 
                next: "path_meeting_join", 
                rep: { "Chantal": 15 },
                m: 45, l: 20, a: 10, b: -5, 
                r: "You had to talk about your feelings for 45 minutes. What you come away with is a green smoothie and some aggression.",
                d: ["45 minutes of feelings", "Chantal's meeting was blocking the kitchen, so I joined in. Three quarters of an hour of talking about my feelings. There are more of them now. The smoothie was green."] 
            },
            { 
                t: "Wait and glare", 
                next: "path_meeting_wait", 
                rep: { "Chantal": -5 },
                m: 15, l: 5, a: 5, b: 0, 
                r: "They ignore you completely. Eventually they leave. Your coffee tastes bitter and you got your way.",
                d: ["Glared", "Chantal's group stood in front of the coffee machine drinking smoothies. I waited and glared for twenty minutes. Nobody noticed."] 
            },
            { 
                t: "Push in between them", 
                next: "path_meeting_push", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "You have knocked Chantal's smoothie over. 'Whoops'. Coffee acquired, enemies acquired. A green puddle spreads across the floor.",
                d: ["A green puddle", "Pushed my way through Chantal's feel-good meeting to the machine. Her smoothie went over the floor and her shoes. I said 'Whoops' and pressed espresso."] 
            }
        ]
    },
    {
        id: "cof_meeting_2a",
		char: "Chantal",
        title: "The Bill",
        reqStory: "path_meeting_push",
        text: "A pink envelope is lying on your desk. Subject: 'Damages, Trainers & Emotional Distress'. Chantal is claiming €50 for cleaning the shoes you ruined with a smoothie 'the other day'.",
        opts: [
            { 
                t: "Shred the envelope", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: -5, b: 10, 
                r: "The shredder eats the pink paper. Chantal will hate you and she can prove nothing. Escalation accepted.",
                d: ["The pink envelope", "Chantal is claiming fifty euros for trainers and emotional distress, in a pink envelope. The shredder accepted it. The strips look as if there had been a party."] 
            },
            { 
                t: "Send a counter-invoice: 'working time'", 
                rep: { "Chantal": -15 },
                m: 10, l: 5, a: -10, b: 5, 
                r: "You invoice her €150 for 'IT support and psychological care'. Stalemate. Chantal stops saying hello to you from that moment on.",
                d: ["Counter-invoice", "Answered Chantal's bill for fifty euros with one for a hundred and fifty, for IT support and psychological care. When I come along the corridor she looks at her phone now. It is switched off."] 
            },
            { 
                t: "Pay up and buy peace", 
                rep: { "Chantal": 10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You put €50 in the envelope. It hurts, and the war is (possibly) over. Your wallet weeps.",
                d: ["Fifty euros for trainers", "Paid for Chantal's shoes, because of the smoothie {since}. The envelope is back with her. She said 'thank you' and counted it."] 
            }
        ]
    },
    {
        id: "cof_meeting_2b",
        title: "The 'Breath Ambassador'",
        reqStory: "path_meeting_join",
        text: "Because you showed such 'great energy' at the smoothie meeting, you have been appointed 'Breath Ambassador' for IT without anybody asking. A parcel of incense sticks is on your desk with a note: 'Spread love in the server room!'",
        opts: [
            { 
                t: "Bin the lot", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Away with it. You want to be an admin, not a guru. Chantal asks after your aura later, disappointed.",
                d: ["Not a guru", "I have been appointed Breath Ambassador for IT, with incense sticks on my desk. They are in the bin. Chantal has enquired after my aura."] 
            },
            { 
                t: "Take on the role", 
                rep: { "Chantal": 15 },
                m: 10, l: 20, a: -10, b: -5, 
                r: "You light a stick. From this point you officially spend 2 hours a day on 'atmosphere maintenance'. The boss thinks it is a fire drill.",
                d: ["Two hours of atmosphere", "Since the smoothie meeting I have been the Breath Ambassador. I lit an incense stick in the server room and sat down beside it. Dr Wichtig took it for a fire drill and left again quietly."] 
            },
            { 
                t: "Pass the parcel on to Kevin", 
                rep: { "Kevin": 5, "Chantal": -5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Here you go, Kevin, for your apprenticeship.' Kevin is delighted. He is now smoking out Stores. And your name appears nowhere.",
                d: ["Kevin and the incense", "Passed the incense sticks Chantal had issued to me as Breath Ambassador on to Kevin, for his apprenticeship. The smoke now coming out of Stores smells of sandalwood."] 
            }
        ]
    },
    {
        id: "cof_meeting_2c",
		char: "Chantal",
        title: "The Cautionary Example",
        reqStory: "path_meeting_wait",
        text: "You walk past the meeting room. Chantal is giving a presentation on 'toxic vibes'. On the screen is a photograph of YOU, taken without your knowledge, glaring at the coffee machine. Caption: 'The Energy Vampire'.",
        opts: [
            { 
                t: "Burst in and shout 'Slander!'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: 20, b: 10, 
                r: "You make a scene. Which unfortunately proves her point exactly. 'There you have it. Aggression!' calls Chantal. You have lost.",
                d: ["There you have it. Aggression!", "In the meeting room Chantal was showing a photo of me glaring at the coffee machine. Title: 'The Energy Vampire'. I went in and raised my voice. She worked it into the talk on the spot."] 
            },
            { 
                t: "Photograph it and use it as your profile picture", 
                rep: { "Chantal": 3 },
                m: 5, l: 10, a: -10, b: 5, 
                r: "You take on the role. Your new Teams profile picture is 'The Energy Vampire'. Colleagues find it funny. Chantal is confused.",
                d: ["The Energy Vampire", "I am the example in Chantal's talk about toxic vibes, with a photo. It is my profile picture now. Three colleagues asked who took it, because of the light."] 
            },
            { 
                t: "Take out the fuse", 
                rep: { "Chantal": -15 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Snap. Projector off. Presentation over. You walk on, whistling. Nobody can prove it was you.",
                d: ["Projector off", "On the screen in the meeting room there was me, enlarged, glaring at the coffee machine. I took out the fuse and walked on. I also whistled."] 
            }
        ]
    },
    {
        id: "cof_milk_1",
        blockStory: "path_bernd_snitch",
        title: "High Noon in the Kitchen",
        text: "Bernd from down the corridor (the one who heats fish in the microwave) reaches for the very last carton of long-life milk. Your hand lands on it at the same instant. Your eyes meet. The air crackles. Somewhere in the background, western music is playing quietly.",
        opts: [
            { 
                t: "Be generous and let him go first", 
                next: "path_milk_yield", 
                m: 2, l: 0, a: 10, b: -5, 
                r: "You let go. Karma points! And then the shock: Bernd pours the entire litre into his fruit tea. All of it. Down to the last drop. What a monster.",
                d: ["A litre into the fruit tea", "Bernd and I both had a hand on the last of the milk. I let go. He poured the whole litre into his fruit tea and stirred."] 
            },
            { 
                t: "Scorched earth: crush the carton", 
                next: "path_milk_destroy", 
                m: 2, l: 0, a: -10, b: 10, 
                r: "You squeeze. Firmly. SPLAT! The carton bursts and a white tsunami pours out across the kitchen floor. You bellow: 'IF I CANNOT HAVE IT, NOBODY CAN!'",
                d: ["Milk for nobody", "The last carton of milk, with Bernd pulling at one end and me at the other. Then I squeezed. Bernd had milk on his glasses, I had it up my sleeve, and the rest ran under the fridge."] 
            },
            { 
                t: "Demand a duel: rock, paper, scissors", 
                next: "path_milk_duel", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Rock beats scissors. A clean win! You claim the trophy. Bernd withdraws, beaten, muttering something about 'best of three', and the milk is already open.",
                d: ["Rock beats scissors", "Played Bernd for the last of the milk, rock, paper, scissors. He always goes for scissors. While he was still talking about best of three, I had it open."] 
            }
        ]
    },
    {
        id: "cof_milk_2a",
        blockStory: "path_bernd_snitch",
        title: "The Rematch",
        reqStory: "path_milk_duel",
        text: "Bernd heads you off at the copier. He looks restless and is holding a coin. 'That business with the milk was luck, Miller. I demand satisfaction. Heads or tails for the last biscuit in the meeting room?'",
        opts: [
            { 
                t: "Take the bet", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "The coin flies. You win again. Bernd very nearly collapses.",
                d: ["Heads or tails", "Bernd demanded satisfaction for the milk and tossed a coin for the last biscuit. I won again. He had to hold on to the copier."] 
            },
            { 
                t: "'Luck is part of the skill.'", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "You leave him standing there. Bernd mutters something about 'chicken', and you know the rule: stop while you are winning.",
                d: ["Chicken, says Bernd", "At the copier Bernd wanted a rematch for the milk {since}. I left him standing there with his coin. He tossed it all the same, on his own, I heard it land."] 
            }
        ]
    },
    {
        id: "cof_milk_2b",
        blockStory: "path_bernd_snitch",
        title: "Calcium Deficiency",
        reqStory: "path_milk_yield",
        text: "You run into Bernd again. He looks extremely pleased with himself and pats his stomach. 'Thanks again for the milk. My tea was particularly creamy today. You have to treat yourself now and then, do you not?'",
        opts: [
            { 
                t: "'Mind your arteries.'", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Bernd only laughs. 'My bones are made of steel!' Your generosity is being read as weakness here, unmistakably.",
                d: ["Bones of steel", "Bernd thanked me for the milk and patted his stomach as he did. I mentioned his arteries. His bones are made of steel, he said."] 
            },
            { 
                t: "'That one was past its date, actually...'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Bernd's colour turns green. 'What? Why are you only telling me now?!' He runs for the toilet. Revenge is a dish best served cold.",
                d: ["Past its date, actually", "Bernd was raving about the litre of milk I let him have {since}. I said it had probably been past its date. He went green and walked very briskly towards the toilet."] 
            }
        ]
    },
    {
        id: "cof_milk_2c",
        title: "The Embargo",
        reqStory: "path_milk_destroy",
        text: "There is a new sign on the kitchen door (laminated!): 'Owing to the wilful destruction of dairy products, the fridge is under video surveillance with immediate effect. Signed, Facilities Management.' Every colleague now has to register their milk at Reception.",
        opts: [
            { 
                t: "Nod with pride", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "You have made a statement. Inconvenient for everybody, and nobody will dare take your milk again. Respect through fear.",
                d: ["A fridge under surveillance", "There is a laminated sign on the fridge because of the milk {since}. It is being filmed now. I nodded into the camera and took a yoghurt."] 
            },
            { 
                t: "'Who would do such a thing?'",
                rep: { "Kevin": -5 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Colleagues whisper. 'Kevin, obviously.' You nod eagerly. Scapegoats matter to the mood of a building.",
                d: ["Kevin, obviously", "Milk has to be registered at reception now, because somebody crushed a carton. 'Who would do such a thing', I said. The colleagues think it was Kevin, and I nodded."] 
            }
        ]
    },
    {
        id: "cof_juergen_1",
        title: "The Chatterbox",
        text: "Jürgen from Sales is blocking the coffee machine. He grins broadly at you: 'All right, mate? Taking a break as well? Listen, I absolutely MUST tell you about my new robot mower. It has GPS-assisted edge mode now!'",
        opts: [
            { 
                t: "Put the noise-cancelling headphones on", 
                req: "headphones", 
                next: "path_juergen_nc",
                m: 5, l: 5, a: -10, b: 0, 
                r: "You put them on, nod amiably and start some Norwegian black metal. Jürgen's mouth carries on moving in silence. Heavenly quiet.",
                d: ["Black metal for Jürgen", "Jürgen wanted to tell me about his robot mower. I had my headphones on and Norwegian black metal playing. His mouth went on opening and closing for a long time."] 
            },
            { 
                t: "Listen politely and die inside", 
                next: "path_juergen_listen",
                m: 20, l: 10, a: 15, b: 0, 
                r: "20 minutes later you know the difference between a mulching plug and side discharge. Part of your soul has left your body. Jürgen makes a threat: 'Tomorrow I will tell you about my heat pump!'",
                d: ["Mulching plug and side discharge", "Twenty minutes of Jürgen's robot mower. It can do edges, with GPS. Next time it is the heat pump's turn, he has promised me that."] 
            },
            { 
                t: "Shout 'OH GOD, THE SERVER!' and run", 
                next: "path_juergen_run",
                m: 2, l: 0, a: 0, b: 5, 
                r: "You fake a fatal system crash and sprint out of the kitchen. Freedom tastes good as well.",
                d: ["Oh God, the server!", "In the kitchen Jürgen was getting ready to talk about his mower. I announced a system crash and ran. As far as the stairwell, to be safe."] 
            }
        ]
    },
    {
        id: "cof_juergen_2a",
        title: "A Silent Conversation",
        reqStory: "path_juergen_nc",
        text: "Jürgen is leaning against your desk and you did not hear him come. The headphones are still on. He is gesturing wildly and is evidently asking you something. You hear nothing whatsoever apart from double bass drums.",
        opts: [
            { 
                t: "Just give him a 'thumbs up'", 
                m: 5, l: -10, a: 10, b: -5,
                r: "You grin and give him a thumbs up. Jürgen beams, claps you on the shoulder and goes. 10 min later an email arrives: 'Thanks for helping with the move on Saturday!'. Damn.",
                d: ["Moving house on Saturday", "Could not hear under my headphones what Jürgen wanted, so I gave him a thumbs up. Ten minutes later there was an email: thanks for helping with the move on Saturday."] 
            },
            { 
                t: "Lift an ear cup: 'EH?!'", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "You raise one cup. Jürgen: '...whether you could take a look at my printer... never mind, you are busy.' Off he goes.",
                d: ["Never mind", "Jürgen stood at my desk with a request. I lifted one ear cup and said 'Eh?'. It was about his printer, and then it was too long a story for him after all."] 
            },
            { 
                t: "Shake your head in silence", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "You shake your head sadly. Jürgen looks stricken: 'Oh, I had no idea. My condolences.' He walks quietly away. What it was about, you have no idea. It worked.",
                d: ["My condolences", "Jürgen asked me something, all I heard was drums, and I shook my head. He offered his condolences and left on tiptoe. I do not know who it was."] 
            }
        ]
    },
    {
        id: "cof_juergen_2b",
        title: "Seasonal Performance Factor",
        reqStory: "path_juergen_listen",
        text: "You only wanted to nip out for water. Jürgen is already lying in wait: 'Ah! There you are! I promised you the data sheets on flow temperature. Have a look here on my tablet...'",
        opts: [
            { 
                t: "Fake a phantom call", 
                m: 2, l: 5, a: 0, b: 5, 
                r: "You hold your silent phone to your ear: 'Yes, sir? Right away!' and run. Jürgen calls after you: 'We will talk about the buffer tank later!'",
                d: ["Yes, sir, right away", "Jürgen had data sheets on flow temperature with him. I held my silent phone to my ear and talked to nobody. He called after me that the buffer tank was not going anywhere."] 
            },
            { 
                t: "Correct his technical mistake", 
                m: 30, l: -10, a: 15, b: 0,
                r: "You only wanted a brief moment of being right. Now you are stuck in a 30-minute debate about ground source versus air source.",
                d: ["Ground source versus air source", "I corrected Jürgen on his heat pump, one sentence. It turned into half an hour. I forgot the water I had come for."] 
            },
            { 
                t: "Play dead", 
                m: 10, l: 10, a: 10, b: 0, 
                r: "You stare straight through him. Jürgen talks for 10 minutes solid, then notices you are not blinking and leaves, put out. 'I will send you the PDF...'",
                d: ["Played dead", "While Jürgen talked about his heat pump I looked straight through him and did not blink. It took him ten minutes to notice. The PDF is coming by email."] 
            }
        ]
    },
    {
        id: "cof_juergen_2c",
        title: "Coffee Service",
        reqStory: "path_juergen_run",
        text: "Jürgen is at your desk, setting down a steaming mug. 'Here. You shot off earlier because of that server crash. Poor sod. Sugar, no milk, the way you like it.'",
        opts: [
            { 
                t: "'I have my own fuel.'", 
                rem: "energy",
                m: 5, l: -20, a: 0, b: 0,
                r: "You pull the can out of your bag. *HISS*. 'That is my fuel.' You put the thing away in three swallows. Jürgen backs off, alarmed: 'All right, all right, steady on...' He is gone before your heart starts racing.",
                d: ["In three swallows", "Jürgen brought coffee to my desk, because of the server crash that never was. I emptied a can of energy drink instead, in three swallows, looking at him all the while. He has left. My heart is still hopping."] 
            },
            { 
                t: "Accept it gratefully and drink", 
                m: 15, l: -5, a: -10, b: 0, 
                r: "The coffee brings you back to life. Unfortunately Jürgen sits down on your desk: 'Right, where was I... that is it, the robot mower!' You listen, because you are in his debt.",
                d: ["Sugar, no milk", "Jürgen brought me a coffee, exactly the way I take it. Then he sat down on my desk. The robot mower has a name now as well."] 
            },
            { 
                t: "'What do you want?'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Jürgen laughs: 'Just being nice! Honestly, you IT lot are always so paranoid.' He walks off shaking his head. The coffee tastes of guilt and is delicious.",
                d: ["Just being nice", "Jürgen put a coffee in front of me and I asked what he wanted. Nothing, he said, and went off shaking his head. It was good, the coffee."] 
            }
        ]
    },
    {
        id: "cof_loot_1",
        title: "Repair Kit",
        text: "The caretaker has left materials lying about. Unattended. A rare sight in this office.",
        opts: [
            { 
                t: "Take the duct tape", 
                loot: "tape", 
                next: "path_loot_tape", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "An almost full roll of gaffer. Always useful. You make it disappear, quickly.",
                d: ["A roll of gaffer", "Egon had left his materials in the kitchen. The roll of duct tape is almost full and fits into a jacket pocket exactly, as long as you hold the jacket shut."] 
            },
            { 
                t: "Take the cable ties", 
                loot: "zip_ties", 
                next: "path_loot_zip_egon", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "A bundle of cable ties. Handy. The black sort, UV-resistant. A good catch.",
                d: ["Cable ties, UV-resistant", "There was a bundle of cable ties lying about in the kitchen, the black ones. It is not lying there any more. Egon was nowhere to be seen, I looked both ways."] 
            }
        ]
    },
    {
        id: "cof_loot_2a",
		char: "Egon",
        title: "The Hunt for the Gold",
        reqStory: "path_loot_tape",
        text: "Egon comes into the kitchen swearing. ''Ere! Have you seen my gaffer? The lid has come off the bin and I have to tape it! That was the good roll!'",
        opts: [
            { 
                t: "Offer a tip: 'Use chewing gum.'",
                rep: { "Egon": -5 }, 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Egon raises an eyebrow. 'Chewing gum? Am I MacGyver?' He shakes his head at the 'office lads' and goes.",
                d: ["Use chewing gum", "Egon was looking for his gaffer to fix the lid of the bin. I recommended chewing gum, with the tape in my pocket. He said 'office lads'."] 
            },
            { 
                t: "'Nope, no idea.'",
                rep: { "Egon": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Egon kicks the bin. 'Bloody thieves in this place! You have to chain everything down!' Off he stomps, furious.",
                d: ["You have to chain everything down", "Egon asked about his good roll of tape and I said no. He kicked the bin. It has lost its bottom now too."] 
            },
            { 
                t: "Hand it over honestly", 
                rem: "tape",
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "You pull the roll out of your bag. 'I only wanted to... keep it safe.' Egon snatches it out of your hand. 'Yes, yes. Hands off.'",
                d: ["Hands off", "Gave Egon his duct tape back. I had only wanted to keep it safe. He snatched it out of my hand and said 'Yes, yes'."] 
            }
        ]
    },
    {
        id: "cof_loot_2b",
		char: "Egon",
        title: "Nothing Holding It",
        reqStory: "path_loot_zip_egon",
        text: "The dishwasher hose has come loose. Egon is kneeling in front of it. 'My cable ties have gone! I had a whole bundle! Now I have to hold this in place until the glue dries (30 minutes).'",
        opts: [
            { 
                t: "Feign sympathy and leave", 
                rep: { "Egon": -2 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "'Best of luck, Egon!' You leave him to suffer. You need those ties more urgently for the cable management at your own desk.",
                d: ["Best of luck, Egon", "Egon was kneeling in front of the dishwasher holding a hose, for thirty minutes, because he had no cable ties. I wished him luck. The cabling at my desk is very tidy now."] 
            },
            { 
                t: "Donate the ties", 
                rem: "zip_ties",
                rep: { "Egon": 10 }, 
                m: 10, l: -5, a: -10, b: 0, 
                r: "You give him the ties back. 'Oh, cheers, lad! You are saving my back.' Egon owes you one.",
                d: ["You are saving my back", "Took the cable ties back to Egon, who was holding a dishwasher hose shut by hand. He called me 'lad' and did not ask where I had got them."] 
            },
            { 
                t: "'Have you not got any tape?'",
                rep: { "Egon": -5 }, 
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Tape will not hold in that heat, expert!' He is annoyed. You keep your amusement and your cable ties.",
                d: ["Tape will not hold", "Egon was lying in front of the dishwasher for want of cable ties. I asked whether he had no tape. It will not hold in that heat, expert, he said. The ties were in my pocket."] 
            }
        ]
    },
    {
        id: "cof_table_1",
        title: "Wobbly Table",
        text: "The standing table in the kitchen wobbles appallingly. The coffee nearly slops over the rim. It is that one millimetre that drives you mad.",
        opts: [
            { 
                t: "Tighten the screws brutally", 
                req: "screw", 
                next: "path_table_screw", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "You drive the screws into the floor until the metal grinds. The table does not move by a micrometre any more. It is one with the foundations.",
                d: ["One with the foundations", "The standing table in the kitchen wobbled. I tightened the screws until the metal ground, and then another half turn."] 
            },
            { 
                t: "Beer mat underneath", 
                next: "path_table_coaster", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "The classic. An old beer mat ('Gasthof zur Post') wedged under the leg. Peace.",
                d: ["Gasthof zur Post", "Pushed a beer mat under the wobbly table, Gasthof zur Post. I put a full cup on it and watched nothing happen."] 
            },
            { 
                t: "Kick the table leg off", 
                req: "hammer", 
                next: "path_table_kick", 
                m: 5, l: 0, a: -20, b: 20, 
                r: "You swing the hammer. CRASH! The leg buckles, the table comes down. 'There. Nothing wobbles now', you say, satisfied.",
                d: ["Nothing wobbles now", "The table in the kitchen wobbled by a millimetre. I had the hammer with me. The table is lying down now and does not wobble."] 
            }
        ]
    },
    {
        id: "cof_table_2a",
		char: "Egon",
        title: "Built to Last",
        reqStory: "path_table_screw",
        text: "The caretaker is at the table, going red and sweating. He is hauling at it with both hands. 'Who has welded this thing down?! I have to mop in here! It will not move a millimetre!'",
        opts: [
            { 
                t: "'That was quality work.'", 
                rep: { "Egon": -5 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Egon stares at you. 'You have drilled through the screed into the underfloor heating!' Oops. The table is rock solid, mind.",
                d: ["Through the screed", "Egon wanted to mop under the table and could not shift it. Quality work, I said. Then he mentioned the underfloor heating."] 
            },
            { 
                t: "Take flight", 
                rep: { "Egon": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "You whistle innocently and go. Behind you, you can already hear Egon setting a crowbar to it. The table wins.",
                d: ["With a crowbar", "Egon was hauling at the table I screwed down {since}. I walked away whistling. Behind me I heard a crowbar, then Egon, then the crowbar again."] 
            }
        ]
    },
    {
        id: "cof_table_2b",
		char: "Kevin",
        title: "Low-Rider",
        reqStory: "path_table_coaster",
        text: "The beer mat has gone. The table is now only 60cm high. Kevin is standing proudly beside it with a saw in his hand. 'The mat was annoying me. So I sawed the other three legs down. Nothing wobbles now!'",
        opts: [
            { 
                t: "Ask him: 'And when it wobbles again?'", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Kevin thinks about it. 'Then I saw some more.' It dawns on you: in a week we will be eating off the floor.",
                d: ["Then I saw some more", "Kevin has sawn down the other three legs of the kitchen table because my beer mat annoyed him. The table is now sixty centimetres high. I asked what he will do if it wobbles again. Saw some more."] 
            },
            { 
                t: "Praise him: 'Genius!'", 
                rep: { "Kevin": 5 },
                m: 5, l: 10, a: -10, b: 0, 
                r: "Kevin beams. You drink your coffee squatting from now on. It looks like a nursery, and ergonomically it makes a change.",
                d: ["Coffee, squatting", "As of today the kitchen table comes up to my knees. Kevin sawed, I praised him, and then we drank coffee squatting. Getting up took something to hold on to."] 
            }
        ]
    },
    {
        id: "cof_table_2c",
		char: "Chantal",
        title: "The Memorial",
        reqStory: "path_table_kick",
        text: "The wrecked table is still lying there. Now there is red barrier tape round it. A sign from Chantal stands in front of it: 'DECONSTRUCTED WORKSPACE – An installation on the collapse of the performance society.'",
        opts: [
            { 
                t: "Give it a kick", 
                rep: { "Chantal": -5 },
                m: 5, l: -5, a: -10, b: 15, 
                r: "You kick the heap of scrap. It clatters. The bystanders applaud. 'So brave! So radical!' The world has gone mad.",
                d: ["So brave! So radical!", "There is barrier tape round the table I knocked down {since}, and a sign. It is an installation. I gave it a kick and people applauded."] 
            },
            { 
                t: "Pass yourself off as the artist", 
                rep: { "Chantal": 10 },
                m: 10, l: 20, a: -10, b: 10, 
                r: "You stand beside it and nod profoundly. 'Yes, the hammer symbolised digital transformation.' Chantal takes photographs for LinkedIn. Your unofficial job title is visionary.",
                d: ["Visionary with hammer", "Chantal has made a work of art out of the broken kitchen table. I stood next to it and said the hammer symbolised digital transformation. The photos are already on LinkedIn."] 
            }
        ]
    },
    {
        id: "cof_sticky_1",
        title: "The Sticky Button",
        text: "Disaster! The life-critical 'Double Espresso' button is stuck fast. A brown, syrupy rim gives it away: somebody has spilled something sweet here. The button does not budge a millimetre.",
        opts: [
            { 
                t: "Surgery with the screwdriver", 
                req: "screw", 
                next: "path_sticky_fixed",
                m: 5, l: 0, a: -5, b: 0, 
                r: "With the precision of a watchmaker you lever the button out, scrape the 'sugar concrete' away and put it back in. *Click*. A beautiful sound.",
                d: ["Sugar concrete", "The double espresso button was stuck. I levered it out with the screwdriver and scraped off syrup for a quarter of an hour. After that I pressed it a few times just for the sound."] 
            },
            { 
                t: "Just hit it", 
                next: "path_sticky_broken",
                m: 2, l: 0, a: -5, b: 10, 
                r: "BAM! SNAP! The button breaks off and sails in a high arc under the fridge. Oops. The choice is now between 'Hot Water' and 'System Error'.",
                d: ["Under the fridge", "The double espresso was jammed, so I hit it. The button is under the fridge now. The machine still offers two things, hot water and system error."] 
            },
            { 
                t: "Give up and drink tea", 
                next: "path_sticky_tea",
                m: 2, l: -5, a: 0, b: 0, 
                r: "You resign yourself to it and take a peppermint teabag. It tastes of defeat and toothpaste.",
                d: ["Peppermint", "Espresso button stuck, gave up, drank peppermint tea. It tasted like brushing my teeth at somebody else's house."] 
            }
        ]
    },
    {
        id: "cof_sticky_2a",
        title: "The Maintenance Backlog",
        reqStory: "path_sticky_fixed",
        text: "Since you were the only one who repaired the machine, you now count as the 'coffee officer'. A queue of colleagues is standing outside your office. 'Can you have a look? The milk is not frothing clockwise!'",
        opts: [
            { 
                t: "Put up a sign: 'IT, not a café!'", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "You send the lot of them away. They grumble, and you have your peace.",
                d: ["IT, not a café", "Because I had repaired the button, my colleagues were queuing outside my door. One of them had milk that frothed in the wrong direction. I painted a sign and closed the door."] 
            },
            { 
                t: "Offer the service for a fee", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "You charge chocolate for every repair. Your desk is a sweet shop now.",
                d: ["Payable in chocolate", "I am in charge of the coffee machine now and take chocolate for it. There is no room left for the hole punch in the second drawer."] 
            }
        ]
    },
    {
        id: "cof_sticky_2b",
        title: "The Sabotage Investigation",
        reqStory: "path_sticky_broken",
        text: "A notice is hanging on the machine: 'Owing to vandalism (button broken off) there will be filter coffee from the pot only.' The mood in the office is aggressive. Everybody is hunting for the culprit.",
        opts: [
            { 
                t: "Blame Kevin", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 0, b: -5, 
                r: "It is always Kevin. He has to make the filter coffee now. Your conscience gives a brief twinge; the espresso was worth the sacrifice.",
                d: ["Filter coffee by Kevin", "Since the espresso button went missing there is coffee from the pot, and everybody is looking for the culprit. I named Kevin. He makes the pot now. It is not at all bad."] 
            },
            { 
                t: "Join the outrage loudly: 'Unbelievable!'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You mingle with the crowd and rail against 'these vandals'. Nobody suspects you. The cover is perfect.",
                d: ["These vandals", "Eight people stood in front of the notice about the broken button and complained. I complained too, louder than the others. One of them agreed with me and patted my shoulder."] 
            }
        ]
    },
    {
        id: "cof_sticky_2c",
		char: "Gabi",
        title: "The Tea Drinker",
        reqStory: "path_sticky_tea",
        text: "You are seen with your teacup. The rumour spreads: 'Miller has stopped drinking coffee. Is he ill? Burnout? Or pregnant?' Colleagues have treated you conspicuously carefully ever since.",
        opts: [
            { 
                t: "'The button was simply broken.'", 
                rep: { "Gabi": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Oh, right.' The spell is broken. Gabi takes the biscuits away with her again. Reality is hard.",
                d: ["The biscuits are leaving", "Because I drank tea {since}, everybody thought I was ill. I explained that the button was simply broken. Gabi said 'Oh, right' and took the biscuits away again."] 
            },
            { 
                t: "Make use of the rumour", 
                rep: { "Gabi": 5 },
                m: 10, l: 10, a: -10, b: 0, 
                r: "You cough quietly and look pained. Gabi brings you biscuits. 'For your nerves.' Life as a supposed invalid suits you well.",
                d: ["Biscuits for my nerves", "People here believe I am ill, because of one cup of peppermint tea. I coughed a little. Gabi brought biscuits, the ones with jam."] 
            }
        ]
    },
    {
        id: "cof_hack_1",
        title: "The Service Port",
        text: "You discover a USB maintenance port on the back of the coffee machine. The display shows 'INSERT SERVICE KEY'. It is tempting. Very tempting.",
        opts: [
            { 
                t: "Plug the boot stick in and load the script", 
                req: "usb_stick", 
                next: "path_hack_root", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "HACK SUCCESS! You have activated 'Developer Mode'. The coffee now runs twice as fast and costs nothing. Neo in the Matrix had a smaller moment than this.",
                d: ["Developer mode", "The coffee machine has a USB port at the back. I happened to have the right stick on me. The coffee now runs twice as fast and costs nothing."] 
            },
            { 
                t: "Try the Konami code", 
                next: "path_hack_glitch", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Up, up, down, down, left, right... The display flickers wildly. It beeps three times, loudly. You hope that was a 'cheat code' and not self-destruction.",
                d: ["Up, up, down, down", "Entered the Konami code on the back of the coffee machine, with two fingers and a lot of hope. It beeped three times. Then I went to my desk."] 
            }
        ]
    },
    {
        id: "cof_hack_2a",
        title: "God Mode",
        reqStory: "path_hack_root",
        text: "Since your hack the machine has greeted you with 'HELLO ADMIN' and played an 8-bit tune. The boss is standing beside it, staring at his display, which shows nothing but 'PLEASE INSERT COIN'. He looks suspiciously across at your brim-full free cup.",
        opts: [
            { 
                t: "'You only have to stroke the machine.'", 
                m: 5, l: 5, a: -5, b: 10, 
                r: "The boss strokes the machine. Nothing happens. He knows he is being made fun of. You grin into your coffee. Worth it.",
                d: ["You have to stroke it", "The machine gives me free coffee with a tune, and asks Dr Wichtig for a coin. I advised him to stroke it. He did, with both hands."] 
            },
            { 
                t: "'That is a firmware bug!'", 
                m: 10, l: 0, a: 10, b: 0, 
                r: "'Really? See to it, Miller!' He goes. Phew. Your privileges survive, and now you have to look as though you are working.",
                d: ["Firmware bug", "Dr Wichtig saw my full mug and his empty display. A firmware bug, I said. Now I am supposed to see to it, and I am standing with a screwdriver in front of a machine that works."] 
            }
        ]
    },
    {
        id: "cof_hack_2b",
        title: "The Language Barrier",
        reqStory: "path_hack_glitch",
        text: "Your key combination has evidently changed the language settings. The menu is now entirely in Mandarin. A queue of desperate colleagues stands in front of it. Kevin has accidentally pulled 'Hot Water with Lemon' instead of 'Hot Chocolate'.",
        opts: [
            { 
                t: "Use the Google Translate app", 
                m: 5, l: -5, a: 0, b: -5, 
                r: "You hold your phone up to it and save the day. You are the hero, having caused the problem yourself. That is true IT consulting.",
                d: ["Mandarin for beginners", "Since my key combination {since} the coffee machine has been speaking Mandarin. I held my phone up to it and translated for a whole queue. By then Kevin had already drunk hot water with lemon."] 
            },
            { 
                t: "'This is a cyber attack from China!'", 
                m: 5, l: 5, a: -20, b: 10, 
                r: "Panic breaks out. The boss wants to pull the internet cable. Possibly an overreaction on your part; nobody suspects you.",
                d: ["An attack from China", "The coffee machine's menu is in Mandarin, and I said 'cyber attack'. Dr Wichtig wanted to pull the internet cable at once. Fortunately he could not find it."] 
            }
        ]
    },
    {
        id: "cof_chewing_1",
        title: "Acoustic Torture",
        text: "Sabine is standing right next to you. In her hand: a crisp, juicy Granny Smith. She bites into it. *CRUNCH*. Then she chews. With her mouth wide open. *SMACK... SMACK... SLURP*. It sounds like somebody dipping wellingtons into a bucket of mayonnaise.",
        opts: [
            { 
                t: "Switch the noise cancelling on at once", 
                req: "headphones", 
                next: "path_chewing_nc", 
                m: 2, l: 5, a: -10, b: 0, 
                r: "Click. The world falls silent. Sabine works her jaw like a ruminant and is evidently saying something to you, and all that reaches you is a gentle wash of surf. You simply nod amiably and smile.",
                d: ["A gentle wash of surf", "Sabine was eating an apple next to me with her mouth open. I put my headphones on and nodded. She was saying something at the time, and I must have nodded to that as well."] 
            },
            { 
                t: "Almost crush the stress ball", 
                req: "stressball", 
                next: "path_chewing_ball", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "You channel the whole of your hatred into the red foam ball. Your knuckles stand out white. The ball whimpers quietly under the pressure. Sabine chews on, unimpressed.",
                d: ["The ball whimpered", "Sabine and a Granny Smith, an arm's length away. I had the stress ball in my hand. By the last bite it was half its size."] 
            },
            { 
                t: "A passive-aggressive remark", 
                next: "path_chewing_rude",
                m: 5, l: 0, a: 10, b: 5, 
                r: "You ask loudly: 'Tell me, have you swallowed a microphone or are you rehearsing for a horror film?' Sabine freezes with her mouth full. Deadly silence. The mood is on the floor.",
                d: ["Swallowed a microphone?", "I asked Sabine whether she was rehearsing for a horror film with that apple. She stopped chewing and looked at me. The bite was still in there."] 
            }
        ]
    },
    {
        id: "cof_chewing_2a",
        title: "The Blind Nod",
        reqStory: "path_chewing_nc",
        text: "Later in the day Sabine comes over to you, beaming. 'Marvellous that you are doing that! I told everybody you had volunteered to defrost the fridge. You nodded so nicely in the kitchen earlier!'",
        opts: [
            { 
                t: "Clear the misunderstanding up", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "Sabine bursts into tears. 'And I thought you were helpful!' You are the villain of the department now, and all you wanted was to listen to music.",
                d: ["Not a volunteer after all", "It seems that {since}, under my headphones, I volunteered to defrost the fridge. I explained the misunderstanding to Sabine. She cried, in front of everybody, and somebody handed her a tissue while looking at me."] 
            },
            { 
                t: "Clean it through gritted teeth", 
                m: 15, l: -5, a: 10, b: -10, 
                r: "You defrost the freezer compartment. It is cold, wet and revolting. Note to self: never nod when you cannot hear.",
                d: ["Freezer compartment", "I defrosted the fridge because I had nodded while listening to music. At the very back of the ice there was a pizza from a time when there was still a different name on the door."] 
            }
        ]
    },
    {
        id: "cof_chewing_2b",
        title: "Material Fatigue",
        reqStory: "path_chewing_ball",
        text: "You find red crumbs in your bag. Your stress ball has only just survived Sabine's chewing: it has split open and spread half of its foam innards over your laptop.",
        opts: [
            { 
                t: "Try to tape it together", 
                req: "tape", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You wind duct tape round what is left. It now looks like a red potato that has had an accident. It barely works any more.",
                d: ["A red potato", "My stress ball burst over Sabine's apple. I found half of it and wrapped it in duct tape. You can still squeeze it, it just no longer squeezes back."] 
            },
            { 
                t: "Hold a small funeral at the bin", 
                rem: "stressball",
                m: 2, l: 0, a: 5, b: 0, 
                r: "You throw the remains in the bin. He died a hero. Rest in peace, little ball.",
                d: ["Rest in peace, little ball", "Laid the burst stress ball to rest, in the bin by the printer. Kevin came past and took his cap off."] 
            },
            { 
                t: "Simply blow the remains away", 
                m: 3, l: 5, a: 5, b: 0, 
                r: "You blow the foam crumbs off the laptop. A small red cloud sails across the open-plan office and one crumb lands in Sabine's coffee. She chews on, unimpressed.",
                d: ["A crumb in Sabine's coffee", "The laptop was covered in red foam crumbs, so I blew. There was a small cloud. Sabine drank some of it and went on chewing."] 
            }
        ]
    },
    {
        id: "cof_chewing_2c",
        title: "The Fruit War",
        reqStory: "path_chewing_rude",
        text: "Sabine has sworn revenge. Since your remark she has pointedly eaten nothing but soft things when you are present – while glaring at you throughout. Today there is a banana on your keyboard. A threat?",
        opts: [
            { 
                t: "Eat the banana pointedly", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "You peel the banana and eat it without breaking eye contact. Sabine is confused and withdraws. Victory.",
                d: ["With eye contact", "There was a banana from Sabine on my keyboard. I ate it and looked at her while I did, down to the last piece. She was the first to leave."] 
            },
            { 
                t: "Get frightened", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Who knows where that banana has been? You handle it with a tissue and dispose of it. The psychological war has begun.",
                d: ["One banana, unexplained", "There was a banana on my keyboard today. Sabine will not comment on it. I handled it with a tissue and disposed of it in somebody else's bin."] 
            }
        ]
    },
    {
        id: "cof_gossip_1",
        title: "Gossip at the Water Cooler",
        text: "You hear Ms Gräte whispering: 'The boss was on a 'positive leadership' seminar yesterday. He goes completely off the deep end now if anybody says the word 'problem'. He will only hear 'challenge'. Say 'problem' and you get threatened with dismissal on the spot.'",
        opts: [
            { 
                t: "Join the conversation", 
                next: "path_gossip_caught", 
				rep: { "Dr. Wichtig": -2 },	
                m: 10, l: 5, a: -15, b: 10,
                r: "You nod eagerly and join in the bitching. Somebody clears their throat behind you. The boss is staring at you, tapping his watch and writing your name down. The group breaks up in a panic.",
                d: ["Joined in", "At the water cooler they were talking about Dr Wichtig's seminar and I joined in. Then somebody cleared his throat behind me. He wrote my name down, although he knows it."] 
            },
            { 
                t: "Ignore it and fetch coffee", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You let it in one ear and out the other. 'Not my circus, not my monkeys.' You take your cup and return to your desk without a word. Better safe than sorry.",
                d: ["Not my circus", "At the water cooler Ms Gräte was whispering that anybody who says 'problem' is out. I took my cup and left. All the way to my desk I could think of no other word."] 
            }
        ]
    },
    {
        id: "cof_gossip_2a",
		char: "Dr. Wichtig",
        title: "The Mindset Interrogation",
        reqStory: "path_gossip_caught",
        text: "The boss summons you to his office. He is smiling with some effort. 'Miller, I heard you in the kitchen earlier. I want to be certain that we are 'aligned'. How is the current project going? Are there... difficulties?' He waits, watching for one particular word.",
        opts: [
            { 
                t: "'A fantastic growth opportunity!'", 
				rep: { "Dr. Wichtig": 2 },	
                m: 5, l: 10, a: -5, b: 0, 
                r: "The boss looks briefly confused, then nods his approval. 'Wow. That is more positive than my own coach. Keep it up!' He makes himself a note: 'Miller = visionary'.",
                d: ["Growth opportunity", "Dr Wichtig wanted to hear a certain word from me, so that he could be angry. I said 'growth opportunity'. His notebook now says 'Miller = visionary'."] 
            },
            { 
                t: "'Yes, we have an enormous problem.'", 
				rep: { "Dr. Wichtig": -10 },	
                m: 5, l: 0, a: 10, b: 20, 
                r: "The permanent smile develops cracks. 'PROBLEM?! We have no problems! We have thorns in the eye of success!' He gives you a 20-minute lecture on positivity. You come away with a headache.",
                d: ["Thorns in the eye of success", "Asked how things were going, I said 'problem'. Dr Wichtig spoke about positivity for twenty minutes. Towards the end he was shouting."] 
            },
            { 
                t: "'Nothing but exciting challenges!'", 
				rep: { "Dr. Wichtig": 5 },	
                m: 10, l: 5, a: -10, b: -10, 
                r: "The boss breathes out in relief. 'Excellent! That is the spirit! Here, take a cookie.' He tosses you an individually wrapped biscuit. You are safe.",
                d: ["Here, take a cookie", "In Dr Wichtig's office the word 'problem' was forbidden. I said 'exciting challenges'. He tossed me a biscuit, individually wrapped, and I caught it."] 
            }
        ]
    },
    {
        id: "cof_chef_title",
        title: "Title Wars in the Canteen",
        text: "You hear loud shouting from the kitchen. The head of the canteen is waving a ladle about wildly: 'I am no mere COOK! I am a *Senior Nutrition Artist* and a *Food Experience Manager*! Call me 'cook' one more time and you get over-salted soup until you retire!'",
        opts: [
            { 
                t: "'Mr Cook? The soup is cold!'", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "The ladle stops mid-swing. He turns round slowly, and his gaze narrows and becomes very personal. The blacklist of the canteen is written down nowhere, and from today you are on it. Your next schnitzel will be of shoe-leather quality.",
                d: ["The soup is cold, Mr Cook", "The head of the canteen is now called 'Senior Nutrition Artist'. I said 'Mr Cook'. He turned round very slowly. From now on I suppose I will be flattening my own schnitzel."] 
            },
            { 
                t: "'Good morning, maestro!'", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "He pauses, straightens his hat and smiles, flattered. 'Somebody with culture at last!' You get an extra large helping of pudding today.",
                d: ["Maestro", "Somebody in the kitchen was shouting that he was no cook. I said 'Good morning, maestro'. Today's pudding was twice the usual size."] 
            },
            { 
                t: "Listen with an amused grin", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Nutrition Artist'... is that so. If he is an artist, why does the bolognese always taste of cardboard? You keep the thought to yourself.",
                d: ["Nutrition Artist", "The head of the canteen explained with a ladle that he is an artist. I listened, grinned and thought of the bolognese."] 
            }
        ]
    },
    {
        id: "cof_premium_hack_1",
        title: "The 'Gold' Mode",
        text: "You are standing in front of the machine. Your stomach rumbles. The display says: 'PREMIUM ROAST - BOARD ONLY (card required)'. For the foot soldiers there is only 'water with brown colouring' at €2.50.",
        opts: [
            { 
                t: "Mash buttons at random", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "ERROR 404. The machine locks itself for 5 minutes. You stare at the progress bar. Well done.",
                d: ["Locked for five minutes", "The board's coffee needs a card. I pressed all the buttons at once. Then I stood in front of a progress bar for five minutes, with four people behind me."] 
            },
            { 
                t: "Pay €2.50 through gritted teeth", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "You put the money in. The coffee tastes of burnt tyres and defeat.",
                d: ["€2.50 for brown colouring", "Coffee from the new machine, the kind for the foot soldiers. It costs two euros fifty and tastes of tyres."] 
            },
            { 
                t: "Espresso, then cover the sensor",
                next: "path_premium_audit",
                m: 5, l: 10, a: -15, b: 5, 
                r: "The machine beeps quietly. The display shows: 'WELCOME MASTER'. Golden liquid flows into your cup. It is the best coffee of your life. Free.",
                d: ["Welcome master", "If you press espresso and cover the sensor, the machine takes you for the board. Now I know what they drink up there. I wiped the cup out with my finger."] 
            },
            { 
                t: "'Pay' with the hammer", 
                req: "hammer", 
                next: "path_premium_broken",
                m: 5, l: 0, a: -10, b: 20, 
                r: "CLONG! You strike the coin slot. The casing dents and a 50-cent coin falls out. No coffee to be had, and you are up on the deal.",
                d: ["Fifty cents in profit", "Paid at the coin slot with the hammer. No coffee came, but a fifty-cent coin fell out. No other investment has done this well here."] 
            }
        ]
    },
    {
        id: "cof_premium_hack_2a",
        title: "The Reckoning",
        reqStory: "path_premium_audit",
        text: "An all-staff email from Financial Control: 'Attention! We have a discrepancy in the premium coffee stock. 1 cup is missing. Consumption will be reconciled against the security cameras with immediate effect.'",
        opts: [
            { 
                t: "'The machine was leaking!'", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "You hit 'Reply All'. 'Saw coffee water running out. Somebody tell facilities!' Everybody thanks you for your vigilance. Genius.",
                d: ["The machine was leaking", "Financial Control is missing one cup of the board's coffee. I replied to all that the machine leaks. Three emails came back to thank me, one of them with Dr Wichtig in copy."] 
            },
            { 
                t: "Sweat nervously", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You simply hope the camera resolution was too poor. The coffee was worth it; you do not dare set foot in the kitchen again today.",
                d: ["One cup missing", "Financial Control is checking the coffee stock against the cameras. I did not go into the kitchen again today. Once I got as far as the door."] 
            }
        ]
    },
    {
        id: "cof_premium_hack_2b",
		char: "Egon",
        title: "Vandalism Alert",
        reqStory: "path_premium_broken",
        text: "The caretaker is standing in front of the dented machine. He is holding up an e-fit that looks suspiciously like you (with a moustache). 'Whoever that was... I will find him. Nobody dents my lady.'",
        opts: [
            { 
                t: "Push the blame onto the hauliers", 
                rep: { "Egon": 2 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "'It was already like that when it was delivered, Egon!' Egon scratches his head. 'True... the boxes did look rough.' Suspicion averted.",
                d: ["Like that when it was delivered", "Egon is showing an e-fit round the kitchen that looks like me with a moustache. I gave him the hauliers. He too thought the boxes had looked rough."] 
            },
            { 
                t: "Slip away quietly", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You reverse out of the room. The business with the 50 cents is something you tell nobody.",
                d: ["Reversed out of the room", "Because of the dent in the coffee machine Egon is looking for a man who looks like me. 'Nobody dents my lady', he said. The fifty cents are still in my trouser pocket and they jingle."] 
            }
        ]
    },
    {
        id: "cof_iot_fail_1",
        title: "The Dangerous IoT Upgrade",
        text: "You cannot believe your eyes: somebody has bodged a cheap 'smart plug' (brand: 'China Export') in between the socket and the coffee machine. The casing is melting already, it is arcing blue and there is an acrid smell of burnt plasticiser. Fire risk: red.",
        opts: [
            { 
                t: "Pull the plug at once", 
                next: "path_iot_sabotage", 
                m: 10, l: -10, a: 10, b: 0, 
                r: "SNAP! A shower of sparks. You have saved the building. In storms the head of marketing, scarlet in the face: 'MY PROTOTYPE! I worked on the blockchain-based 'Coffee Cloud' for weeks! You Luddite!'",
                d: ["The Coffee Cloud", "Between the coffee machine and the wall there was a smart plug, already melting. I tore it out. It was the head of marketing's prototype, weeks of work, something with blockchain. He called me a Luddite."] 
            },
            { 
                t: "Wait and drink Coke", 
                next: "path_iot_fire", 
                m: 5, l: 10, a: -10, b: 5, 
                r: "Not your hardware, not your fire. You crack open a Coke with a hiss and watch. WHUMP! A jet of flame. Then the sprinklers go off and turn the corridor into a wetland habitat.",
                d: ["Coke in the wetland", "There were blue sparks at the coffee machine. I opened a Coke and waited to see whose it was. Then came the jet of flame, then the water from the ceiling. After that the Coke was diluted."] 
            }
        ]
    },
    {
        id: "cof_iot_fail_2a",
        title: "The Crypto War",
        reqStory: "path_iot_sabotage",
        text: "The head of marketing has lodged an official complaint. He is claiming damages for the 'lost profit' of his planned 'Coffee-Coin' ICO, which you prevented by pulling the plug.",
        opts: [
            { 
                t: "Bring Egon in", 
                rep: { "Egon": 5 },
                m: 10, l: -5, a: -10, b: 10, 
                r: "You tell the caretaker. Egon storms into the marketing office with a pair of bolt croppers. 'No unauthorised equipment!' The shouting carries as far as the third floor.",
                d: ["No unauthorised equipment!", "The head of marketing wants money for a coffee currency that never existed. I told Egon. He went up with the bolt croppers and could be heard as far as the third floor."] 
            },
            { 
                t: "Read him the VDE regulation", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "You quote sections on fire safety at him. He falls asleep after 2 minutes. The complaint is dropped on grounds of 'boredom'.",
                d: ["Bedtime reading, VDE", "I read the head of marketing the fire regulations until he fell asleep. It took two minutes. The complaint about his Coffee-Coin has been dropped, and I closed the door quietly."] 
            }
        ]
    },
    {
        id: "cof_iot_fail_2b",
        title: "The Wetland Habitat",
        reqStory: "path_iot_fire",
        text: "The fire brigade has gone and the kitchen is under water. The head of marketing stands weeping in front of his charred smart plug. 'Why did nobody say anything?!'",
        opts: [
            { 
                t: "'Is this that liquid cooling?'", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "A cruel joke. It had to be made. The head of marketing hates you from this moment on, and the IT department celebrates you as a legend.",
                d: ["Liquid cooling", "The kitchen was under water and the head of marketing was holding his charred plug. I asked whether this was that liquid cooling. In IT the sentence is up on the wall now."] 
            },
            { 
                t: "Shrug it off: 'I was in a meeting'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "The perfect excuse. That you stood beside it with a Coke appears in no minutes anywhere. You stay dry.",
                d: ["I was in a meeting", "'Why did nobody say anything', asked the head of marketing, up to his ankles in water. I was in a meeting, I said. The empty Coke can stood on the worktop behind him."] 
            }
        ]
    },
{
        id: "cof_descaling_1",
        title: "Limescale Coronary",
        text: "The coffee machine is blinking an aggressive red: 'SYSTEM SCALED UP - PLEASE CLEAN'. The coffee drips into the cup once a second now, like a leaking gutter. The pump groans audibly.",
        opts: [
            { 
                t: "Stick an 'OUT OF ORDER' sign on it and vanish", 
                next: "path_descale_fake", 
                m: 2, l: 10, a: -5, b: 0, 
                r: "You stick a note over the display and make yourself scarce. Colleagues sigh in disappointment and shuffle back to work. The problem is not solved; it is delegated, and that counts.",
                d: ["A sign saying 'out of order'", "The coffee machine wanted descaling. I stuck a sign over the display and left. In the corridor two people with empty cups were already coming towards me."] 
            },
            { 
                t: "Heroically start the cleaning cycle", 
                next: "path_descale_hero", 
                m: 10, l: -10, a: 20, b: -10, 
                r: "You press the button. A fatal error. The display shows: 'Cleaning in progress... Time remaining: 45 minutes'. An angry queue forms behind you at once. 'Nice one, Miller! Now nobody gets anything!' You are booed.",
                d: ["45 minutes remaining", "Today I pressed the button for descaling. It cannot be taken back. I stood in front of the queue for three quarters of an hour and was booed at intervals."] 
            },
            { 
                t: "Ignore it and let it drip", 
                next: "path_descale_ignore", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "You stare stoically at the spout. Drip... Drip... After 5 minutes you have half a cup of lukewarm, chalky brew. It tastes of misery and it contains caffeine.",
                d: ["Drip", "The machine is scaled up and gives one drop a second. I had time. After five minutes the cup was half full and lukewarm, and I drank it."] 
            }
        ]
    },
    {
        id: "cof_descaling_2a",
        title: "The Acid Attack",
        reqStory: "path_descale_hero",
        text: "The descaling is done and something is not right. The first colleague to pull a coffee spits it clean across the room. 'AGH! That tastes of battery acid! Who did not rinse it through?!'",
        opts: [
            { 
                t: "Whistle innocently", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You look away. 'A software fault, no doubt.' The colleague rinses his mouth out at the water cooler. That was close.",
                d: ["A software fault, no doubt", "After the descaling there would have been the rinsing. The first colleague spat his coffee across the kitchen. My guess was the software."] 
            },
            { 
                t: "'That is the new citrus roast.'", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "The colleague tries again, cautiously. 'Really? Hm... refreshing on the finish.' You have just started a revolting trend.",
                d: ["Citrus roast", "The coffee tasted of descaler and I called it a new citrus roast. Two people had seconds. One asked whether it comes in pods."] 
            }
        ]
    },
    {
        id: "cof_descaling_2b",
		char: "Egon",
        title: "Egon Investigates",
        reqStory: "path_descale_fake",
        text: "Egon the caretaker is waving your 'OUT OF ORDER' note about in the corridor. 'Which joker was that? The machine only wanted descaling! I am not your nanny!' He is looking for the culprit.",
        opts: [
            { 
                t: "Blame Kevin", 
                rep: { "Kevin": -5, "Egon": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'The apprentice was the last one in the kitchen.' Egon nods grimly and stomps off towards the apprentice's desk. Your conscience is black and clear.",
                d: ["The apprentice was there last", "Egon went up and down the corridor with my 'out of order' note, looking for the author. I said Kevin. Luckily Egon only compared the handwriting from a distance."] 
            },
            { 
                t: "Own up: 'I did not mean to break anything'", 
                rep: { "Egon": 2 },
                m: 5, l: -5, a: 5, b: -5, 
                r: "Egon snorts. 'Typical pen-pusher. Two left hands.' He calms down, though. You are permitted to live.",
                d: ["Two left hands", "I confessed to Egon that the 'out of order' sign was mine. 'Typical pen-pusher', he said, and then showed me after all how descaling works. You have to rinse afterwards."] 
            }
        ]
    },
    {
        id: "cof_descaling_2c",
        title: "Inner Values",
        reqStory: "path_descale_ignore",
        text: "Your stomach is rumbling strangely. It is as though you have swallowed half a brick. There was evidently more limescale than water in that 'coffee'.",
        opts: [
            { 
                t: "'That is good for the bones.'", 
                m: 2, l: 5, a: 5, b: 0, 
                r: "Minerals matter. You persuade yourself that you are eating healthily. Pain is only weakness leaving the body.",
                d: ["Good for the bones", "Since the coffee {since} there has been something in my stomach that feels like half a brick. Calcium, I tell myself. It clicks when I sit down."] 
            },
            { 
                t: "Drink water by the litre", 
                m: 5, l: 15, a: 0, b: 0, 
                r: "You try to flush the sediment out of your body. You spend the rest of the afternoon in the toilet. Productivity: 0.",
                d: ["Three litres of water", "I wanted to flush the limescale from the coffee machine out again, with a great deal of water. I know every tile in the toilet now. Two are loose."] 
            }
        ]
    },
    {
        id: "cof_spill_1",
        title: "The Brown Peril",
        text: "A lake of sticky, cold coffee is spreading in front of the machine. The culprit is long gone. It is a slippery death trap, waiting to claim its next victim.",
        opts: [
            { 
                t: "Take one big step over it", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "With an Olympic-standard leap you clear the puddle. Not your mess, not your problem. Let the night shift go skating.",
                d: ["Long jump", "There was a lake in front of the coffee machine. I took a run-up, jumped it and stood on the far side as if nothing had happened. The lake is still there."] 
            },
            { 
                t: "Heroically take up the cloth and mop", 
                next: "path_spill_clean", 
				rep: { "Dr. Wichtig": -5 },	
                m: 10, l: -10, a: 15, b: 10, 
                r: "You kneel on the floor and mop. At that exact moment the boss comes round the corner. 'Good God, Miller! Can you not even hold a cup? This is embarrassing!' He steps over your hand and walks off shaking his head. You are boiling with rage.",
                d: ["On my knees", "I was mopping somebody else's coffee off the floor, and that is when Dr Wichtig came along. Could I not even hold a cup. He stepped over my hand."] 
            },
            { 
                t: "Make a warning sign and put it up", 
                next: "path_spill_warn", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "You scrawl 'CAUTION: LETHAL' on a piece of paper, stand it up and leave. Shortly afterwards you hear a loud skid behind you, followed by swearing. Reading is a skill with obvious advantages.",
                d: ["Caution: lethal", "I put a sign in front of the coffee puddle, 'Caution: lethal'. I had not reached the lift when I heard somebody skid. It was a long skid."] 
            }
        ]
    },
    {
        id: "cof_spill_2a",
        title: "The Sippy Cup",
        reqStory: "path_spill_clean",
        text: "There is a parcel from the boss on your desk. Contents: a colourful child's beaker with a lid and a spout. Note: 'So the carpets stay clean. Safety First!'.",
        opts: [
            { 
                t: "Throw it in the bin", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "The thing goes into the wastepaper basket with some force. You are not a toddler.",
                d: ["Safety first", "Dr Wichtig had a sippy cup sent to me so that the carpets stay clean. I threw it into the wastepaper basket, with some force. It jumped back out."] 
            },
            { 
                t: "Use the cup out of spite", 
                m: 5, l: -5, a: 10, b: -10, 
                r: "You drink from the sippy cup, pointedly. Colleagues giggle behind their hands. It is excruciating, and the coffee does stay hot. Your rage grows with every sip.",
                d: ["Out of a sippy cup", "I am using the child's cup from Dr Wichtig now, out of spite. The coffee stays hot in it for a surprisingly long time. It gurgles when I drink, and then the whole office is quiet."] 
            }
        ]
    },
    {
        id: "cof_spill_2b",
		char: "Chantal",
        title: "The Workplace Accident",
        reqStory: "path_spill_warn",
        text: "Chantal limps past you with a bandaged ankle. She waves your note about angrily. 'That sign was far too small! I am going to report this as a workplace accident for inadequate safety signage!'",
        opts: [
            { 
                t: "Fight it legally: 'meets the DIN standard'",
                rep: { "Chantal": -10 }, 
                m: 5, l: -5, a: 5, b: -5, 
                r: "You have to explain to her for 10 minutes that the font size was legible. She sweeps off, offended.",
                d: ["Font size to DIN standard", "Chantal has sprained her ankle in front of the coffee machine and blames my sign. It was too small, she says. I spoke about legibility for ten minutes. She could not run away."] 
            },
            { 
                t: "Sympathise and sacrifice the chocolate", 
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "You give her a bar out of your drawer. She calms down at once. 'Very well. But next time you put neon on it, all right?' Problem solved.",
                d: ["Neon next time", "Chantal has been limping since she slid past my warning sign. I gave her a bar of chocolate. She would like neon next time."] 
            }
        ]
    },
    {
        id: "cof_elster_fight_1",
		char: "Frau Elster",
        title: "A Row About the Fridge",
        text: "Ms Elster throws your food away! 'That reeks of peanuts!' she screeches. You take her to task.",
        opts: [
            { 
                t: "Back down", 
                next: "path_elster_police",
                rep: { "Frau Elster": 2 }, 
                m: 5, l: 0, a: 10, b: -5, 
                r: "You apologise meekly. She straightens her glasses, snorts: 'One has to think of the community!' and sweeps off. The row is over, and so is your lunch.",
                d: ["Think of the community", "Ms Elster threw my lunch away, because of peanuts. I apologised for it. It lay right on top, still in its box, and I went back for the box later."] 
            },
            { 
                t: "'THAT WAS MY LUNCH!'", 
                next: "path_elster_allergy", 
                rep: { "Frau Elster": -5 },
                m: 10, l: 0, a: -10, b: 10, 
                r: "She shouts back: 'I am highly sensitive! If I so much as smell peanuts my throat closes up! Kindly show some consideration!' She is breathing heavily. Well, well: a sore spot found.",
                d: ["That was my lunch", "Ms Elster threw my food away and I got loud, and she got louder. Her throat closes up at the smell of peanuts, she shouted. I made a note of it."] 
            }
        ]
    },
    {
        id: "cof_elster_fight_2a",
		char: "Frau Elster",
        title: "The Biological Weapon",
        reqStory: "path_elster_allergy",
        text: "You are sitting in the kitchen opening a 'Snickers'. Ms Elster comes in, sniffs, goes chalk white and backs away. 'Is that... peanut? Are you trying to kill me?! Take it away!'",
        opts: [
            { 
                t: "Show consideration and put it away", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: 5, b: 0, 
                r: "You put the bar away. 'It is fine.' She nods gratefully and suspiciously at once. You go hungry. Nobody has died.",
                d: ["No murder today", "I had just opened a chocolate bar in the kitchen when Ms Elster came in and went white. Peanut. I wrapped it up and ate it out in the car park, against the wind."] 
            },
            { 
                t: "Chew with relish and breathe on her", 
                rep: { "Frau Elster": -10 },
                m: 5, l: -5, a: -10, b: 10, 
                r: "You chew extra loudly. 'Mmm, crunchy.' Ms Elster flees the room in a panic. The kitchen belongs to you alone.",
                d: ["Crunchy", "Ms Elster cannot take peanuts, I have known that since our row. I ate a bar in the kitchen and breathed out. After that I had the kitchen to myself, and all the chairs."] 
            }
        ]
    },
    {
        id: "cof_elster_fight_2b",
		char: "Frau Elster",
        title: "The Food Police",
        reqStory: "path_elster_police",
        text: "Since you backed down last time, Ms Elster is cracking down. Your yoghurt has gone. In its place a note is stuck to the shelf: 'Disposed of pre-emptively, no use-by date. Signed, Elster'.",
        opts: [
            { 
                t: "Write a furious note back", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "You write: 'Hands off my property!' and stick it to her tub.",
                d: ["A note on her tub", "Ms Elster disposed of my yoghurt, pre-emptively, because there was no date on it. I stuck a note on her tub. She has filed it."] 
            },
            { 
                t: "Relabel every shelf", 
                rep: { "Frau Elster": 5 },
                m: 2, l: 5, a: 15, b: 0, 
                r: "You label every single item of food with a date and a name so that she leaves off. It takes 10 minutes and is unspeakably tedious.",
                d: ["Everything labelled", "My shelf in the fridge is fully labelled now, every item with name and date, the mustard too. Ms Elster watched for ten minutes and nodded once."] 
            }
        ]
    },
    {
        id: "cof_salary_rumor_1",
		char: "Chantal",
        title: "The Salary Shock",
        text: "You are standing behind the pillar and hear Chantal from marketing giggling: 'Yes, honestly! €500 more! Just like that, because I smiled nicely! And I can barely use Excel.' Your salary has not been adjusted for 3 years. You are very close to losing it.",
        opts: [
            { 
                t: "Use the anger and write your achievements down", 
                loot: "arg_list_1", 
                next: "path_salary_talk", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "You grab a napkin and scrawl your achievements down in a fury: '1000 tickets resolved, fires prevented, servers saved'. You pocket the note like a weapon. Valuable ammunition for later.",
                d: ["Ammunition on a napkin", "Chantal is getting five hundred euros more because she smiled nicely. I was standing behind the pillar. My achievements are on a napkin now, and the pen went through it twice."] 
            },
            { 
                t: "Make a scene at Chantal", 
                next: "path_salary_rage", 
                rep: { "Chantal": -15 },
                m: 5, l: 0, a: 20, b: 10, 
                r: "You bellow across the room: 'EXCEL IS NOT AN ART FORM!'. Chantal starts to cry. Everybody stares at you. Steam released; mental stability visibly not. Not a good look.",
                d: ["Excel is not an art form", "Heard from behind the pillar that Chantal is getting five hundred euros more. I bellowed across the kitchen, something about Excel. She cried, and all the spoons stopped stirring."] 
            },
            { 
                t: "Wash the anger down", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You swallow the anger down, or knead your stress ball. It changes nothing about your bank balance; your blood pressure drops marginally. You go back to work, frustrated.",
                d: ["Five hundred euros, not for me", "Chantal got a pay rise, just like that. My last one was three years ago. I went back to my desk and reset a password that somebody had entered wrongly exactly five hundred times. It felt like it."] 
            }
        ]
    },
    {
        id: "cof_salary_rumor_2a",
		char: "Dr. Wichtig",
        title: "The Pitch",
        reqStory: "path_salary_talk",
        text: "The boss sees you in the corridor. 'Ah, Miller! Good, just the man.' Your list of arguments is in your pocket. This is the moment.",
        opts: [
            { 
                t: "Bottle it and only say hello", 
                m: 2, l: 5, a: 10, b: 0, 
                r: "Courage gone. 'Morning.' He walks on. You have wasted the chance and hate yourself a little for it.",
                d: ["Morning", "The list of my achievements was in my pocket and Dr Wichtig came towards me in the corridor. 'Morning', I said. Nothing else. The list is still in my pocket."] 
            },
            { 
                t: "Produce the list and ask", 
                req: "arg_list_1", 
				rep: { "Dr. Wichtig": 5 },	
                m: 10, l: -5, a: -10, b: 10, 
                r: "You reel your achievements off. The boss is impressed (and slightly intimidated). 'All right, all right! We will talk about a bonus.' A partial win!",
                d: ["Read from the napkin", "Read my achievements out to Dr Wichtig in the corridor, from the napkin. He was walking backwards by then. There is to be a bonus, about which we will talk."] 
            }
        ]
    },
    {
        id: "cof_salary_rumor_2b",
        title: "The HR Meeting",
        reqStory: "path_salary_rage",
        text: "An email from HR: 'Subject: Incident in the kitchenette'. They would like to talk about your 'social competence' and 'anger management'.",
        opts: [
            { 
                t: "Attend and apologise", 
                rep: { "Chantal": 5 },
                m: 5, l: -5, a: 15, b: -5, 
                r: "You have to nod for 30 minutes and promise to do better. It is humiliating. Chantal grins at you in the corridor afterwards. Your hatred grows.",
                d: ["Thirty minutes of doing better", "HR wanted to talk about my social competence, because of Chantal and Excel. I nodded for half an hour and promised to do better. In the corridor Chantal was grinning."] 
            },
            { 
                t: "'Forget' the appointment", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -20, b: 15, 
                r: "You simply do not go. Rebellious and stupid. There is an official written warning in your file now. Your pride is intact.",
                d: ["Forgot the appointment", "I did not go to the talk about my anger. Now there is a written warning in my file, subject 'Incident in the kitchenette'. There is still room below it."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_1",
		char: "Markus",
        title: "The Show-Off",
        text: "Markus from Sales has planted himself in front of the machine. He rolls his sleeve up and holds his wrist under your nose. 'All right, admin? Take a proper look. This watch costs more than your entire car.' He grins his broad winner's grin.",
        opts: [
            { 
                t: "A well-aimed throw with the stress ball", 
                req: "stressball", 
                next: "path_markus_hit", 
                rep: { "Markus": -15, "Dr. Wichtig": -2 },
                m: 5, l: 0, a: -20, b: 30, 
                r: "SMACK! A direct hit on the nose. Markus yelps like a kicked poodle. Unfortunately the boss was standing in the doorway. There will be trouble.",
                d: ["A direct hit", "Markus held his watch under my nose, which costs more than my car. The watch, not the nose. I threw the stress ball at his. Dr Wichtig was standing in the doorway."] 
            },
            { 
                t: "Counter drily: 'Is it leased?'", 
                next: "path_markus_roast",
                rep: { "Markus": -5 }, 
                m: 10, l: 0, a: -10, b: 5, 
                r: "His grin sets. He goes red and stammers something about an 'investment'. The colleagues standing round burst out laughing. A win on every front.",
                d: ["Is it leased?", "In the kitchen Markus was showing a watch that is worth more than my car. I asked whether it was leased. He said 'investment', but by then the others were laughing."] 
            },
            { 
                t: "Put the headphones on and ignore him", 
                req: "headphones", 
                rep: { "Markus": -2 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Click. Noise cancelling on. Gentle Mozart reaches you while Markus moves his mouth in silence. You draw your coffee at leisure. Peace.",
                d: ["Mozart", "Markus wanted to explain his new watch to me. I listened to Mozart and made myself a coffee. For a while he went on waving his wrist in time."] 
            },
            { 
                t: "Wait submissively", 
                next: "path_markus_servant", 
                rep: { "Markus": 5 },
                m: 20, l: 0, a: 20, b: 0, 
                r: "You wait obediently for 20 minutes until he has finished his monologue on 'assets' and 'mindset'. Your coffee arrives tasting bitterly of humiliation.",
                d: ["Assets and mindset", "Waited twenty minutes until Markus had finished with his watch and I was allowed at the coffee machine. I know now what a mindset is. It is brown and tastes bitter."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_2a",
		char: "Markus",
        title: "Compensation",
        reqStory: "path_markus_hit",
        text: "Markus is now wearing an enormous plaster on his nose (wildly excessive). He waves a form about in your face. 'That was assault! Either you sign this official apology or I ring my solicitor!'",
        opts: [
            { 
                t: "Back down and sign",
                rep: { "Markus": 5 }, 
                m: 5, l: 0, a: 15, b: 0, 
                r: "You sign. Markus grins in triumph and hangs the note on his office door. Everybody can read that you are sorry. Your blood boils.",
                d: ["Sorry, on display", "I signed that I am sorry about the stress ball on Markus' nose. It hangs on his office door now, framed. He is wearing a plaster that goes as far as his ears."] 
            },
            { 
                t: "Threaten him again", 
                req: "stressball", 
                rep: { "Markus": -10 },
                m: 5, l: -5, a: -5, b: 10, 
                r: "You get the stress ball out again. Markus flinches and runs off. The problem is postponed rather than solved.",
                d: ["Only showed him the ball", "Markus threatened me with his solicitor, because of his nose. I took the stress ball out of my pocket and looked at it. He had gone before he had finished threatening."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_2b",
		char: "Markus",
        title: "The Proof",
        reqStory: "path_markus_roast",
        text: "Your line hit Markus' ego hard. He comes over to you with his laptop. 'Leased? Do not make me laugh! Look at my crypto portfolio! I am rich! RICH!' He pushes the screen at you.",
        opts: [
            { 
                t: "Read it out loud: 'Minus 60 per cent?!'", 
                rep: { "Markus": -15 },
                m: 5, l: 0, a: -10, b: 5, 
                r: "You point at the red line. Markus snaps the laptop shut in a panic. 'That is only... a correction! Buy the dip!' He runs off in tears.",
                d: ["Minus 60 per cent", "Markus wanted to prove to me that he is rich and held out his crypto chart. I read the number aloud, including the sign. He calls it a correction."] 
            },
            { 
                t: "Wave him away, uninterested", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Yes, yes, Markus.' You leave him standing there. Nothing hurts a show-off more than indifference.",
                d: ["Yes, yes, Markus", "Markus followed me with his laptop to show me his portfolio. I said 'yes, yes' and walked on. At the end of the corridor he was still standing there with it open."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_2c",
		char: "Markus",
        title: "The Coaching",
        reqStory: "path_markus_servant",
        text: "Because you listened to him, Markus now regards you as his 'student'. He sends you WhatsApp voice notes at 06:00: 'Good morning, champ! Time to hustle! Fetch me a coffee, it teaches humility!'",
        opts: [
            { 
                t: "Fetch the coffee without a word", 
                rep: { "Markus": 10 },
                m: 10, l: 0, a: 15, b: -5, 
                r: "You bring him the coffee. He pats you on the head. 'Good boy.' You die a thousand deaths inside.",
                d: ["Good boy", "Markus takes me for his student and sends me voice notes at six in the morning. Today I fetched him a coffee. He patted me on the head."] 
            },
            { 
                t: "Block him and ignore him",
                rep: { "Markus": -5 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You block his number. Markus turns up at your desk later, baffled: 'My phone is playing up.' You merely shrug.",
                d: ["His phone is playing up", "Markus' voice notes come at six in the morning and begin with 'Good morning, champ'. I blocked him. He came to my desk so that I could take a look at his phone."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_1",
		char: "Gabi",
        title: "A Bereavement in the Post Room",
        text: "Gabi from the post room is sitting on the corner bench in the break room, sobbing. In her hand she is holding a brown, shrivelled lump. 'My little Spike is dead! Just gone from us!'",
        opts: [
            { 
                t: "Listen patiently", 
                next: "path_gabi_listen", 
                rep: { "Gabi": 5 },
                m: 45, l: -15, a: 20, b: 10, 
                r: "You sit through a 45-minute eulogy for a succulent. Your coffee goes cold. Gabi comes away 'so understood'; you come away dead inside and far too late.",
                d: ["A eulogy for a cactus", "Gabi's cactus has died. His name was Spike. I listened for forty-five minutes, my coffee went cold, and afterwards she thanked me and gave me the pot to hold."] 
            },
            { 
                t: "Donate the 'loot doughnut' as consolation", 
                rem: "donut", 
                next: "path_gabi_donut", 
                rep: { "Gabi": 5 },
                m: 10, l: 5, a: -10, b: -5, 
                r: "You sacrifice your treasure. Gabi's eyes light up. Sugar heals all wounds. She munches away happily. 'You are so kind! I will get back to work.' A good deed!",
                d: ["A doughnut for Spike", "Gabi was sitting on the corner bench in tears, her cactus is dead. I gave her my doughnut. After the third bite she felt better and went to work, with sprinkles on her chin."] 
            },
            { 
                t: "Give her an energy drink", 
                rem: "energy", 
                next: "path_gabi_energy", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "A thoroughly bad idea. The taurine hits immediately. Gabi's eyes go wide, she jumps up and runs back to the post room like a gassed hamster. There will be consequences.",
                d: ["Taurine for Gabi", "Gabi was mourning her cactus and I put an energy drink in front of her. She drank it in one go. Then she ran."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_2a",
		char: "Gabi",
        title: "Special Delivery",
        reqStory: "path_gabi_donut",
        text: "Gabi waves you urgently behind the palm in the corridor. 'Pssst! My saviour! This came for you. I intercepted it before the boss saw it, it looked private.' She presses a parcel into your hand.",
        opts: [
            { 
                t: "Thank her and take it", 
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "It is your Amazon order (a new gaming mouse). Gabi winks at you conspiratorially. 'Your post is safe with me!' A valuable ally.",
                d: ["Behind the palm", "Gabi waved me behind the palm and slipped me my parcel, so that Dr Wichtig would not see it. It was a mouse. I carried it to my desk under my jacket. Unfortunately it glows."] 
            },
            { 
                t: "Promise her more sweet things",
                rep: { "Gabi": 10 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You promise her the next cake from the meeting. Gabi beams. VIP status in the post round is yours.",
                d: ["VIP in the post round", "Since the doughnut {since} Gabi has been intercepting my parcels before anybody sees them. I promised her the next cake from a meeting. Now I have to go to a meeting."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_2b",
		char: "Dr. Wichtig",
        title: "Site Inspection",
        reqStory: "path_gabi_energy",
        text: "The boss storms into the kitchen, grabs you by the arm and hauls you into the corridor. 'You wound Gabi up?! Look at this!' Through the open door of the post room you can see Gabi stacking parcels to the ceiling at piece-work speed.",
        opts: [
            { 
                t: "'Efficient!'", 
                rep: { "Gabi": -5, "Dr. Wichtig": -2 },
                m: 5, l: -10, a: 10, b: 0, 
                r: "The boss comes out in red blotches on his neck. 'This is not Tetris, these are important files!' You have to help dismantle the tower before it comes down. Tedious punishment duty.",
                d: ["Not Tetris", "On my energy drink Gabi has stacked the parcels up to the ceiling. I thought it was efficient, and said so. I spent the rest of the morning handing files down from a ladder."] 
            },
            { 
                t: "'Not my area of responsibility.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "You tear yourself free and run back to the coffee. The boss bellows after you. There will be trouble, and no climbing.",
                d: ["Tore myself free", "Dr Wichtig hauled me to the post room, where Gabi has been stacking at piece-work speed since the energy drink. I tore myself free and ran for the coffee. He was still bellowing when I got to the milk."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_2c",
		char: "Gabi",
        title: "The Limpet",
        reqStory: "path_gabi_listen",
        text: "Halfway to the coffee machine, Gabi springs out from behind the fridge. She has been waiting for you. 'Listen, the empty pot looks so lonely... do you think a begonia would be better than a cactus?'",
        opts: [
            { 
                t: "'Get plastic flowers.'", 
                rep: { "Gabi": 2 },
                m: 2, l: -5, a: 5, b: 0, 
                r: "'Oh, good idea! Those do not die!' Off she runs to buy some. The corridor is yours again - only the guilty conscience follows you down it.",
                d: ["Plastic flowers", "Gabi sprang out from behind the fridge and wanted to talk about begonias. I recommended plastic flowers. She ran straight off to buy some. Spike's pot is still there."] 
            },
            { 
                t: "Hide behind the coffee machine", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "You duck out of sight. Gabi looks for you briefly, sighs loudly ('Nobody understands me except you!') and goes. That was close, and thoroughly degrading.",
                d: ["Behind the coffee machine", "Today I hid from Gabi, crouching behind the coffee machine. She sighed that nobody understands her except me. Then somebody came in and wanted a cappuccino."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_1",
        title: "Critical Seal Failure",
        text: "A trickle of hot water is shooting out of the side of the coffee machine. The brown brew is making its unstoppable way towards the hopelessly overloaded extension lead on the floor. A quiet, menacing electrical crackle is already in the air.",
        opts: [
            { 
                t: "Seal it with gaffer tape", 
                req: "tape", 
                next: "path_machine_tape", 
                m: 10, l: -5, a: 0, b: -10, 
                r: "You wind half a roll of tape round the water tank. It looks like a badly done mummy, and it holds! The kitchen stays dry, the coffee flows.",
                d: ["Half a roll of tape", "Hot water was running out of the coffee machine onto the extension lead. I wound gaffer tape round the tank until nothing came out. It looks like an accident victim and makes cappuccino."] 
            },
            { 
                t: "Pull the plug at once", 
                next: "path_machine_plug", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "Snap. Power off. The danger is averted. The display goes black. A collective, pained groan goes through the office.",
                d: ["Pulled the plug", "The coffee machine was dripping onto the extension lead and there was a crackling. I pulled the plug. Through the open door I could hear the news getting round."] 
            },
            { 
                t: "Walk on whistling and ignore it", 
                next: "path_machine_blackout", 
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 10, a: 0, b: 50, 
                r: "You ignore the puddle. Ten minutes later: *ZZZAP*. Darkness across the whole floor. The boss storms into the corridor and bellows: 'WHO HAS BLOWN THE FUSE?! MY WORD DOCUMENT!!'",
                d: ["My Word document", "Water was running from the coffee machine towards the socket. I walked past, whistling. Ten minutes later the floor was dark and Dr Wichtig was calling for his Word document."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_2a",
		char: "Egon",
        title: "Feat of Engineering",
        reqStory: "path_machine_tape",
        text: "Egon the caretaker stands before your tape masterpiece. He nods slowly, with approval. 'Clean work, Miller. I could not have done it better. That will hold for ten years.' He gives you a firm clap on the shoulder.",
        opts: [
            { 
                t: "'Duct tape sorts everything.'", 
                rep: { "Egon": 10 },
                m: 5, l: 5, a: -15, b: 0, 
                r: "You swap tradesman's wisdom for a minute. It is enormously relaxing.",
                d: ["Duct tape sorts everything", "Egon looked at my taped-up coffee machine and said nothing for a long time. Then we talked about tape. He distinguishes four kinds, one of which is no longer made."] 
            },
            { 
                t: "Nod modestly", 
                rep: { "Egon": 10 },
                m: 10, l: 0, a: -10, b: -5, 
                r: "You enjoy the rare respect. Egon even invites you to come and look at his new cordless driver later. A good day.",
                d: ["Will hold for ten years", "'Clean work, Miller.' That was Egon, about the gaffer tape on the coffee machine. I may look at his new cordless driver later. He did say look."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_2b",
		char: "Dr. Wichtig",
        title: "The Lifesaver",
        reqStory: "path_machine_plug",
        text: "The boss comes in furious, then sees the scorched socket, still faintly smoking. He goes pale. 'My God... if you had not pulled it out... the whole archive! Miller, you have saved our backsides!'",
        opts: [
            { 
                t: "Play the hero", 
				rep: { "Dr. Wichtig": 15 },	
                m: 10, l: 5, a: -20, b: -30, 
                r: "'Just doing my job, sir.' He shakes your hand gratefully. 'Clock off early today. That is an order!' Music to your ears.",
                d: ["Clock off early, that is an order", "Dr Wichtig came into the kitchen complaining and then saw the scorched socket. He took my hand in both of his. I am to leave early today, he said. Two hours later he knew nothing about it."] 
            },
            { 
                t: "'Safety comes first.'", 
				rep: { "Dr. Wichtig": 5 },	
                m: 5, l: 0, a: -10, b: -20, 
                r: "Colleagues applaud quietly. The annoyance about the missing coffee has evaporated. You are the responsible rock in the surf.",
                d: ["Quiet applause", "Because I pulled the plug {since}, the archive did not burn down. Safety comes first, I said. The colleagues applauded, with their fingertips, because they were holding empty cups."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_2c",
        title: "Enforced Break",
        reqStory: "path_machine_blackout",
        text: "The power is gone, the PCs are off. Instead of panic, a strange calm spreads. Somebody has passed biscuits round. Even the boss relaxes once IT has confirmed that the autosave worked.",
        opts: [
            { 
                t: "Tell jokes", 
				rep: { "Dr. Wichtig": 2 },	
                m: 10, l: 10, a: -15, b: -5, 
                r: "The mood is easy. The boss even laughs at your (harmless) joke. This unplanned team-building exercise was exactly what everybody needed.",
                d: ["The boss laughed", "With the power gone everybody sat in the kitchen with biscuits. I told a joke, the one about the ten kinds of people. Dr Wichtig laughed and then asked what the other eight are."] 
            },
            { 
                t: "Enjoy the silence", 
                m: 20, l: 0, a: -25, b: -10, 
                r: "No phone calls, no fan noise. Everybody sits in the half-dark, talking pleasantly. It is like a campfire without a fire. You properly recharge.",
                d: ["Like a campfire", "The power was gone on the whole floor. No phone, no fans. We sat in the half-dark, somebody talked about his dog, and nobody asked about tickets."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_1",
		char: "Kevin",
        title: "Kevin's Worldview",
        text: "Kevin is staring at the blinking server rack, fascinated. He turns to you, wide-eyed: 'Tell me... is there actually a little man in there typing all the emails and passing them on?' You wait for the punchline. None arrives. He means it in deadly earnest.",
        opts: [
            { 
                t: "Hand him the manual without a word", 
                req: "manual", 
                next: "path_kevin_manual",
                rep: { "Kevin": -2 }, 
                m: 5, l: 5, a: 0, b: 0, 
                r: "You press the heavy tome against his chest. 'Read chapters 1 to 10. Do not speak to me before then.' He retreats reverently into a corner. Peace at last.",
                d: ["Chapters 1 to 10", "Kevin wanted to know whether there is a little man in the server typing the emails. I pressed the manual against his chest. He is sitting in the corner and moves his lips as he reads."] 
            },
            { 
                t: "'Yes, that is the email goblin.'", 
                next: "path_kevin_kobold",
                rep: { "Kevin": 5, "Dr. Wichtig": -2 }, 
                m: 5, l: 10, a: -5, b: 10, 
                r: "You nod conspiratorially: 'Yes, his name is Gunter. Whatever you do, do not feed him!' Kevin is now crawling behind the rack with a torch, looking for Gunter. The boss sees it and starts to doubt the apprentice's suitability.",
                d: ["The goblin's name is Gunter", "Kevin asked whether there is a little man in the rack who types the emails. I said yes. His name is Gunter and he must not be fed. After that Kevin lay behind the cabinet with a torch."] 
            },
            { 
                t: "Explain the technology patiently", 
                next: "path_kevin_explain",
                rep: { "Kevin": 5, "Dr. Wichtig": 2 }, 
                m: 30, l: -10, a: 10, b: 0, 
                r: "You take half an hour and draw data packets on the whiteboard. Kevin nods slowly: 'Oh, right! So like a pneumatic tube, only invisible?' A small step forward.",
                d: ["Like a pneumatic tube, only invisible", "Spent half an hour drawing data packets on the whiteboard for Kevin. He had believed in a little man in the server. Now he believes in a pneumatic tube, an invisible one."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_2a",
		char: "Kevin",
        title: "Pneumatic Tube 2.0",
        reqStory: "path_kevin_explain",
        text: "Kevin has tried to put your explanation into practice. He has taped toilet roll tubes to the server fans. 'So the data slides through faster!' he calls proudly. Surprisingly, the result is a pleasantly cool draught blowing straight onto your desk.",
        opts: [
            { 
                t: "Enjoy it and praise him", 
                rep: { "Kevin": 5 },
                m: 2, l: 5, a: -15, b: 5, 
                r: "You lean back. 'Good work, Kevin.' The draught is glorious in this heat. An innovation that actually does something, for once. You are relaxed.",
                d: ["Toilet rolls on the fan", "Kevin has taped toilet roll tubes to the servers so that the data slides better. The air comes out right at my desk, cool and steady. I praised him and moved my chair a little."] 
            },
            { 
                t: "Tear the construction down",
                rep: { "Kevin": -5 }, 
                m: 5, l: -5, a: 5, b: -10, 
                r: "You pull the cardboard tubes off. 'Fire safety!' Kevin looks sad. Now you are sweating again and scraping glue residue off fans. Badly played, on reflection.",
                d: ["Fire safety", "Kevin turned my explanation about the pneumatic tube into toilet rolls on the server fans. I tore them down. Only then did I notice where the pleasant breeze had come from."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_2b",
		char: "Kevin",
        title: "The Scholar",
        reqStory: "path_kevin_manual",
        text: "Kevin is standing to attention in front of you. He has learned the manual by heart. 'According to page 103, paragraph 4, the administrator is entitled to a twenty-minute recovery break under elevated server load. Shall I be the doorman?'",
        opts: [
            { 
                t: "Send him away",
                rep: { "Kevin": -5 }, 
                m: 2, l: -5, a: 5, b: 0, 
                r: "'Give it a rest.' You carry on working. Kevin is disappointed. You have just turned down an officially sanctioned break.",
                d: ["Page 103, paragraph 4", "Kevin knows the manual by heart. According to page 103 I am entitled to a twenty-minute break under heavy load. I sent him away and went on working. Later I looked it up. It is true."] 
            },
            { 
                t: "Take him up on it",
                rep: { "Kevin": 10 }, 
                m: 20, l: 5, a: -20, b: 0, 
                r: "You put your feet up. Kevin guards the door and turns even the boss away, citing 'page 103'. The finest apprentice of all time.",
                d: ["Kevin on the door", "Put my feet up for twenty minutes, under page 103, paragraph 4. Kevin stood at the door and turned Dr Wichtig away, with the book in his hand. He actually went."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_2c",
        title: "Gunter's Offering",
        reqStory: "path_kevin_kobold",
        text: "Behind the rack you find a plate. On it, no sour milk, but a box of the finest Belgian chocolates. A note lies with it: 'For Gunter, please fix the internet.'",
        opts: [
            { 
                t: "Pass yourself off as Gunter and eat them", 
                rep: { "Kevin": 5 },
                m: 5, l: 10, a: -10, b: 0, 
                r: "You munch your way through the chocolates with relish. They taste fantastic. When Kevin comes in you burp quietly. Kevin whispers reverently: 'Gunter has accepted it!'",
                d: ["Gunter accepts", "There was a plate of Belgian chocolates behind the rack today. With it a note: 'For Gunter, please fix the internet.' Gunter is the goblin I made up for Kevin {since}. I ate them all. Kevin came in and whispered that Gunter had accepted it. I could not contradict him, my mouth was full."] 
            },
            { 
                t: "Frighten Kevin as Gunter",
                rep: { "Kevin": -5 }, 
                m: 5, l: 10, a: -20, b: 5, 
                r: "You hide and make ghostly noises: *'MORE CHOCOLATE!'* Kevin runs off screaming. You laugh until you cry.",
                d: ["More chocolate!", "Kevin had put out chocolates for the goblin in the rack. I was sitting behind it and demanded more, in a deep voice. He ran out screaming and came back ten minutes later with nougat."] 
            }
        ]
    },
    {
        id: "cof_birthday_cake_1",
        title: "Cake in the Corridor",
        text: "An enormous chocolate cake stands ownerless on the side table. A handwritten sign says: 'Help yourselves!'. It smells temptingly of cocoa and cream.",
        opts: [
            { 
                t: "Be suspicious", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Free food? Suspicious. Who knows how long it has been standing there. You do not touch it. Hungry, and safe.",
                d: ["Help yourselves", "A whole chocolate cake stood ownerless in the corridor, with a sign. I watched it for a while. Then I left and ate a crispbread at my desk."] 
            },
            { 
                t: "Take a slice", 
                next: "path_cake_eat", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Delicious! Pure sugar shock. You shovel the slice in. Life is good.",
                d: ["One slice", "There was a cake for everybody in the corridor. I took a slice, standing up, without a plate. For a long time afterwards there was cream on my pass."] 
            },
            { 
                t: "Take the whole cake away", 
                next: "path_cake_steal", 
                m: 5, l: 10, a: -5, b: 20, 
                r: "You look around – the coast is clear. You take the whole plate and carry it quickly to your office. 'For later'. Your heart pounds with greed.",
                d: ["For later", "I carried a whole chocolate cake into my office, plate and all, past the printer. The sign saying 'Help yourselves!' came along, it was stuck to the bottom."] 
            }
        ]
    },
    {
        id: "cof_birthday_cake_2a",
        title: "The Rum Bomb",
        reqStory: "path_cake_eat",
        text: "Whoops. That was not only chocolate. That was 'Black Forest gateau' with 80% Stroh rum. A warmth spreads through your chest and you go slightly dizzy. The stress falls away from you and your tongue has gone furry.",
        opts: [
            { 
                t: "Try to look respectable", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "You sit bolt upright and stare at your monitor. Whatever happens, do not be noticed. The paranoia takes the edge off the good mood.",
                d: ["Bolt upright", "There was rum in that cake, a great deal of it. I sat up straight and looked at the monitor. It was switched off, which I only noticed later."] 
            },
            { 
                t: "Enjoy the buzz",
                next: "path_cake_drunk", 
                m: 5, l: 5, a: -15, b: 5, 
                r: "You lean against the wall and grin stupidly. A colleague asks you something and you only giggle. The best working day in years.",
                d: ["Stroh rum, 80 per cent", "The chocolate cake was a Black Forest gateau with rum, and I leant against the wall and smiled. A colleague asked me something. I giggled, and that seemed to be enough for him."] 
            }
        ]
    },
    {
        id: "cof_birthday_cake_2b",
		char: "Dr. Wichtig",
        title: "Meeting Crasher",
        reqStory: "path_cake_steal",
        text: "You are sitting in your office in front of the stolen cake when the door flies open. The boss and three Japanese investors are standing there. The boss stares at the cake, then at you. 'Miller?! That was the catering for the delegation!'",
        opts: [
            { 
                t: "Offer to share", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "You hold a fork out to the investor. He accepts with thanks. The situation is saved; the boss will kill you later.",
                d: ["A fork for the investor", "The cake I carried into my office {since} was the catering for a delegation from Japan. They were standing in the doorway with Dr Wichtig. I handed the one in front a fork. He sat down."] 
            },
            { 
                t: "'Quality control!'",
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 10, a: -10, b: 10, 
                r: "You stammer something about a 'poison test' with your mouth full. Nobody believes you. It is unspeakably embarrassing. The Japanese bow politely to your greed.",
                d: ["Quality control", "Dr Wichtig and three investors came in while my mouth was full of cake. Their cake. 'Poison test', I said. The investors bowed to me."] 
            }
        ]
    },
    {
        id: "cof_elevator_stuck_1",
		char: "Markus",
        title: "Stuck in the Lift",
        text: "Jolt. Clack. Silence. Not again! The lift stops between the second and third floor. Beside you stands Markus from Sales in a cloud of 'Eau de Success'. He grins: 'Well then, time for a spot of networking, eh?'",
        opts: [
            { 
                t: "Lever the lift door open", 
                req: "screw", 
                next: "path_elevator_hero", 
                rep: { "Markus": 15 },
                m: 10, l: -5, a: -10, b: 0, 
                r: "You ram the screwdriver into the gap. The door slides open with a jerk. Freedom! The other occupants are impressed: 'Alpha move, respect!'",
                d: ["With the screwdriver", "The lift hung between two and three, with Markus and his scent in it. I levered the door open with the screwdriver. All I had wanted was air."] 
            },
            { 
                t: "Press the emergency call and pray", 
                next: "path_elevator_tech",
                rep: { "Markus": -5 },
                m: 30, l: 0, a: 15, b: 0, 
                r: "Egon answers, crackling: ''Ere! I am finishing my sandwich first. Keep your hair on.' You are trapped for 30 minutes. Your mood hits rock bottom.",
                d: ["The sandwich first", "Stuck in the lift with Markus. Egon answered the emergency call and wanted to finish his sandwich first. It was a large sandwich, thirty minutes."] 
            },
            { 
                t: "Listen to Markus bravely", 
                next: "path_elevator_markus", 
                rep: { "Markus": 5 },
                m: 30, l: -10, a: 25, b: 0, 
                r: "He talks about his Porsche, his crypto wins and his 'mindset'. You nod apathetically and die a thousand deaths inside. He appears to be reading the nodding as agreement.",
                d: ["Networking between two and three", "The lift stopped and Markus had time. Porsche, crypto, mindset. I nodded because my neck was getting heavy. He took it for agreement."] 
            }
        ]
    },
    {
        id: "cof_elevator_2a",
		char: "Markus",
        title: "Trapped with the Beast",
        reqStory: "path_elevator_markus",
        text: "Markus jumps into the lift with you at the last second. 'All right, big man! Good, just the person!' Grinning, he presses the emergency stop button. The lift stops hard. 'I urgently need to tell you about my new business idea. It only takes 20 minutes.'",
        opts: [
            { 
                t: "Scream in a panic: 'HELP!'",
                rep: { "Markus": 3 }, 
                m: 5, l: 0, a: 30, b: 0, 
                r: "Markus laughs. 'You are so funny! But seriously: multi-level marketing for hamster food!' There is no escape. This is false imprisonment.",
                d: ["Hamster food", "Markus jumped into the lift with me and pressed the emergency stop to present a business. Multi-level marketing for hamster food. I shouted for help. He found me funny."] 
            },
            { 
                t: "Steal his show", 
                rep: { "Markus": -5 },
                m: 20, l: 0, a: -10, b: 5, 
                r: "You start telling HIM a story about your boring weekend. After 5 minutes Markus presses the button in irritation so the lift moves on. Boredom wins the day.",
                d: ["My weekend", "Markus stopped the lift to tell me an idea. I got in first, with my weekend, starting from when I got up. When I reached the laundry he pressed the button again."] 
            }
        ]
    },
    {
        id: "cof_elevator_2b",
        title: "Experts at Work",
        reqStory: "path_elevator_tech",
        text: "The lift jolts and stops. Beside you: a man in a boiler suit. His colour drains away. 'Er. I am the engineer. I was coming to repair the lift.' He presses buttons frantically. 'Damn. My toolbox is outside. We are stuck.'",
        opts: [
            { 
                t: "Give him the 'emergency doughnut'", 
                rem: "donut", 
                m: 20, l: 5, a: 0, b: -5, 
                r: "The engineer is shaking from low blood sugar. You give him the doughnut. He calms down, kicks the door and – SNAP – it opens. 'Cheers, mate!' Sugar beats engineering more often than engineering likes to admit.",
                d: ["Sugar and a kick", "Stuck in the lift with the man who was supposed to repair the lift. His tools were outside. I gave him my doughnut, he kicked the door, and it opened."] 
            },
            { 
                t: "Wait for rescue together", 
                m: 45, l: 10, a: -10, b: 0, 
                r: "You both sit on the floor. The engineer weeps quietly. After 45 minutes you hear Egon laughing as he opens the door from outside. 'Well now, a coffee morning?'",
                d: ["Coffee morning", "The lift engineer sat next to me on the floor of the lift and cried a little. After three quarters of an hour Egon opened up from outside. He laughed until he had to sit down."] 
            }
        ]
    },
    {
        id: "cof_elevator_2c",
        title: "The Lift Whisperer",
        reqStory: "path_elevator_hero",
        text: "The lift judders and stops. The five other colleagues turn to you in unison. One holds out his car key expectantly. 'Go on then. You fixed it the other day. We are in a hurry.'",
        opts: [
            { 
                t: "'I am not an engineer.'", 
                m: 30, l: 0, a: 15, b: -5, 
                r: "The mood turns. 'Great. Now we have to wait.' Everybody stares at you reproachfully for 30 minutes. You are the one they blame, for not wanting to help.",
                d: ["I am not an engineer", "The lift stopped, and five people turned to me because I had opened it {since}. I said I was not an engineer. Thirty minutes is a long time with five people looking at you."] 
            },
            { 
                t: "Put on a repair performance", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "You rattle the door importantly and mutter 'flux capacitor'. By coincidence it moves on. 'A genius!' whisper the colleagues.",
                d: ["Flux capacitor", "Everybody in the lift expected me to fix it. I rattled the door and muttered 'flux capacitor'. Then it moved on by itself. Somebody asked for my card."] 
            }
        ]
    },
    {
        id: "cof_miracle_1",
        title: "The Small Miracle",
        text: "The machine makes strange noises, rattles... and then produces the perfect coffee. Perfect temperature, hazelnut-brown crema, the smell of Italy. A statistical outlier. A unicorn in cup form.",
        opts: [
            { 
                t: "Take a photo for Insta", 
                next: "path_miracle_insta", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "This must be documented! You arrange your glasses and a pen decoratively beside it. '#OfficeLife #Grindset #Blessed'. One photograph is not going to be enough...",
                d: ["#Blessed", "The machine made a perfect coffee, with crema like in Italy. I photographed it, with my glasses and a pen beside it. By the seventh picture the crema was gone."] 
            },
            { 
                t: "Take it to the boss",
                rep: { "Dr. Wichtig": 5 },				
                next: "path_miracle_boss", 
                m: 5, l: -5, a: 5, b: -15, 
                r: "You think strategically. You carry the holy grail carefully into the boss's office. 'Here you are, sir, this one is particularly good today.' He looks surprised.",
                d: ["The grail to the boss's office", "Once a year the machine gets everything right. I carried the cup to Dr Wichtig without breathing and put it on his desk. He checked whether there was something underneath it."] 
            },
            { 
                t: "Enjoy it reverently on the spot", 
                m: 10, l: 5, a: -25, b: 0, 
                r: "You drink it in small sips. Every sip heals your soul a little. You ignore the phone and the world. For 5 minutes everything is fine.",
                d: ["In small sips", "The coffee machine made a real coffee today, by mistake. I drank it standing at the window, for five minutes. The phone rang and then stopped."] 
            }
        ]
    },
    {
        id: "cof_miracle_2a",
        title: "The Influencer Debacle",
        reqStory: "path_miracle_insta",
        text: "You try to find the perfect angle. You climb onto your office chair, pull a duckface and hold the cup up to the camera. The door opens. The entire board is standing there staring at you. You are standing on the chair. With pursed lips.",
        opts: [
            { 
                t: "Post the photo and await dismissal", 
                m: 2, l: 10, a: -10, b: 5, 
                r: "You take the shot. The photo is blurred and your expression is deranged. Still: 3 likes from bots! The social descent was worth it.",
                d: ["Three likes", "The board found me standing on my office chair, lips pursed, with a cup in my hand. I took the picture anyway. Three likes, two of them sell sunglasses."] 
            },
            { 
                t: "Pretend it is a yoga exercise", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "You stretch slowly. 'Office gymnastics! Important for the back!' Nobody buys it. The board move on, shaking their heads. You would like the floor to swallow you.",
                d: ["Office gymnastics", "I was standing on the chair for a photo when the board came in. Good for the back, I said, and stretched. Something cracked, that part was real."] 
            }
        ]
    },
    {
        id: "cof_miracle_2b",
		char: "Dr. Wichtig",
        title: "Pearls Before Swine",
        reqStory: "path_miracle_boss",
        text: "The boss is delighted. 'Miller! You read minds!' He takes the cup with the perfect coffee in it... and tips in three sachets of sweetener and a splash of lactose-free long-life milk. The crema collapses instantly into grey dishwater.",
        opts: [
            { 
                t: "'That was a grand cru!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 5, a: -10, b: 5, 
                r: "The boss only looks tired. 'It is coffee, Miller. Not a science. Go and do some work.' Your sacrifice was for nothing.",
                d: ["Grand cru", "Dr Wichtig tipped three sweeteners and long-life milk into the best coffee of the year. I said 'grand cru'. He said it was coffee, and not a science."] 
            },
            { 
                t: "Weep inwardly and smile", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "'Delicious', smacks the boss. You sacrificed the holiest thing you had and he desecrated it. He likes you slightly more for it. Your heart bleeds.",
                d: ["Delicious, he said", "The crema was hazelnut brown, and then came the lactose-free milk. Dr Wichtig smacked his lips. I smiled and looked at a point on the wall, about level with the light switch."] 
            }
        ]
    },
    {
        id: "cof_silence_1",
        title: "Heavenly Silence",
        text: "You step into the kitchen. It is empty. No fridge hum, no chewing colleague, no dripping. Nothing but absolute, golden silence. It is almost... eerily peaceful.",
        opts: [
            { 
                t: "Quick coffee and out", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "You do not trust the peace. You fill your cup and vanish straight back into the safe noise of your office.",
                d: ["Too quiet", "The kitchen was empty and completely silent. I filled my cup and went back to my desk, where three phones were ringing. That was better."] 
            },
            { 
                t: "Close your eyes and enjoy it", 
                next: "path_silence_jumpscare", 
                m: 5, l: 5, a: -20, b: 0, 
                r: "You breathe in deeply. Five minutes of Zen mode. Your blood pressure drops, and you can tell. You are one with the universe. A rare moment of peace.",
                d: ["Five minutes", "There was nobody in the kitchen, and even the fridge was not humming. I stood there with my eyes shut. You can hear your own jumper then."] 
            },
            { 
                t: "Look around uneasily: 'Where is everybody?'", 
                next: "path_silence_drill", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You look around. Nobody there. Nobody in the corridor either. A cold shiver runs down your spine. Something here is not right.",
                d: ["Where is everybody?", "Nobody in the kitchen, nobody in the corridor, nobody at the copier. I called 'Hello?'. Somewhere a tap was dripping."] 
            }
        ]
    },
    {
        id: "cof_silence_2a",
        title: "Cardiac Risk",
        reqStory: "path_silence_jumpscare",
        text: "You are deeply relaxed when somebody bellows directly into your ear: 'MAHLZEIT!!!'. It is Funny Holger from Accounts, who has crept up on you.",
        opts: [
            { 
                t: "Throw the stress ball on reflex", 
                req: "stressball", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "Your arm twitches on reflex. The stress ball hits Holger on the head. 'Ow! Are you mad?!' He is the victim now. Serves him right.",
                d: ["Mahlzeit, to the head", "Holger from Accounts bellowed 'Mahlzeit!' in my ear just as I had my eyes closed. My arm threw the stress ball before anybody had consulted me. It got him on the forehead."] 
            },
            { 
                t: "Spill the coffee in fright", 
                m: 5, l: -5, a: 10, b: 0, 
                r: "The hot coffee lands on your shirt. Holger is helpless with laughter: 'Hahaha, you jumped!'. You are wet, scalded and thinking about murder.",
                d: ["Coffee on the shirt", "I was standing very peacefully in the kitchen until Holger bellowed 'Mahlzeit!'. The coffee went over my shirt. The stain is the shape of Portugal, says Kevin."] 
            }
        ]
    },
    {
        id: "cof_silence_2b",
        title: "Left Behind",
        reqStory: "path_silence_drill",
        text: "You look out of the window. Down in the car park all your colleagues are standing about waving. A fire engine pulls up. You missed the fire alarm on account of your noise-cancelling headphones (or pure ignorance).",
        opts: [
            { 
                t: "Hide and hope", 
                m: 5, l: 5, a: -5, b: 20, 
                r: "You duck under the desk. If nobody sees you, you were never there. You enjoy having the place to yourself while everybody outside freezes.",
                d: ["The place to myself", "There was a fire alarm, everybody was in the car park, and I had my headphones on. I sat down under the table. Through the window I could hear them counting heads. Twice."] 
            },
            { 
                t: "Run down in a panic", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "You sprint down 5 storeys. You arrive at the bottom sweating and out of breath. The safety officer writes your name down: 'Too late. In a real emergency you would be crispy by now.'",
                d: ["Crispy", "Everybody was already outside when I noticed the fire alarm. Five floors of stairs. The safety officer made a note that in a real fire I would be crispy by now."] 
            }
        ]
    },
    {
        id: "cof_cookie_luck_1",
        title: "The Orphaned Biscuit",
        text: "Next to the sugar bowl lies a single wrapped premium biscuit (caramel centre). No note, no owner in sight. The universe means well by you.",
        opts: [
            { 
                t: "Pocket it for later", 
                next: "path_cookie_save", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "You let it slide into your pocket. Knowing you have an emergency ration is enormously calming. Anticipation is the finest kind of pleasure.",
                d: ["Iron rations", "There was a biscuit with a caramel centre beside the sugar bowl, individually wrapped. It is in my breast pocket now. I have checked three times today whether it is still there."] 
            },
            { 
                t: "Eat it at once", 
                next: "path_cookie_mystery", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Rustle. Munch. The sugar floods your brain. Happy hormones put up a brief fight against the stress. And it is gone.",
                d: ["One biscuit, no owner", "Found a caramel biscuit by the sugar bowl that belonged to nobody. It did not have time to belong to anybody, either."] 
            }
        ]
    },
    {
        id: "cof_cookie_2a",
        title: "The Biscuit Fairy",
        reqStory: "path_cookie_mystery",
        text: "You come back to your desk... and there is *another* one! Right in the middle of your keyboard. Caramel centre again. Who is doing this? And why?",
        opts: [
            { 
                t: "Play detective", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "You examine the wrapper for fingerprints. Nothing. The uncertainty is driving you mad. Was it the boss? Or only the cleaner after all?",
                d: ["Fingerprints", "There was another biscuit on my keyboard, caramel again. I dusted the wrapper with graphite from a pencil. My fingers are grey now and I do not dare touch the biscuit."] 
            },
            { 
                t: "Do not ask, just eat", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "Never look a gift horse in the mouth. You eat the second biscuit. Some invisible benefactor loves you, strangely, and you have no idea who.",
                d: ["The second biscuit", "Somebody is putting biscuits on my keyboard. That was the second today. I asked no questions, ate it, and then said 'thank you' out loud to an empty room."] 
            }
        ]
    },
    {
        id: "cof_cookie_2b",
        title: "The Perfect Moment",
        reqStory: "path_cookie_save",
        text: "You have your fresh coffee in your hand. It is steaming. Then you remember the biscuit in your pocket. You get it out. The chocolate has softened a little from your body heat.",
        opts: [
            { 
                t: "Dunk it and enjoy", 
                m: 10, l: 5, a: -25, b: 0, 
                r: "You dunk the biscuit briefly in the hot coffee. It melts on your tongue. An explosion of caramel and roasted notes. For one moment the world is perfect.",
                d: ["Dunked", "The biscuit from beside the sugar bowl had gone soft in my pocket. I dunked it in the hot coffee and counted to three. At four it drops off, I know that from before."] 
            },
            { 
                t: "Improvise a crumb topping", 
                m: 5, l: 5, a: -15, b: 0, 
                r: "You crumble the biscuit over the milk foam. Gourmet coffee, home-built. Somewhere in Italy a barista is weeping; here it tastes magnificent.",
                d: ["Home-built", "Crumbled the biscuit I had saved over the milk foam. Kevin asked where you order that. I pointed at myself."] 
            }
        ]
    },
    {
        id: "cof_disaster_1",
        title: "OUT OF ORDER",
        text: "You need caffeine. Urgently. And all the display on the machine says is: 'ERROR 418 - I'm a teapot'. Your hands are shaking slightly already.",
        opts: [
            { 
                t: "Repair it", 
                req: "screw", 
                next: "path_machine_love", 
                m: 15, l: 0, a: -10, b: -5, 
                r: "You unscrew the panel and secure the hose. The machine hums gratefully! The first sip tastes of victory (and a little limescale).",
                d: ["A hose", "The machine claimed to be a teapot. It was only the hose. Once that was tight it hummed, and the first coffee tasted of limescale and rubber seal."] 
            },
            { 
                t: "Pop the bubble wrap therapeutically", 
                req: "bubble_wrap", 
                next: "path_machine_confused", 
                m: 10, l: 5, a: -15, b: 0, 
                r: "You sit down on the floor and pop wrap until the shaking stops. *Pop. Pop.* No coffee, and no murder either.",
                d: ["Pop", "No coffee, the machine thinks it is a teapot. I sat down on the kitchen floor and popped bubble wrap until my hands were steady. I left two rows, for worse days."] 
            },
            { 
                t: "Give it a kick", 
                next: "path_machine_war", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "BAM! You kick the casing. A gush of hot water runs over your shoes. The machine beeps angrily.",
                d: ["Water in my shoes", "The coffee machine was showing error 418 and I kicked it. Hot water ran over both shoes. They squeaked for a long time as I walked."] 
            }
        ]
    },
    {
        id: "cof_disaster_2a",
        title: "The Machine's Revenge",
        reqStory: "path_machine_war",
        text: "You come back. The display is glowing red. The text runs past as a ticker, because it is so long: 'ERROR 418.666.KICK_DETECTED.USER_BLACKLISTED.SELF_DEFENSE_MODE_ACTIVE.38472.DO_NOT_TOUCH'. There is a smell of burning.",
        opts: [
            { 
                t: "Pull the plug and end the war", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "You pull the plug. The red light dies slowly, like the eye of HAL 9000. The war is yours... for now.",
                d: ["Plug pulled, for now", "After the kick the coffee machine blocked me, with a ticker. I pulled the plug. The red light went out very slowly. I stayed there until it had gone completely."] 
            },
            { 
                t: "Approach cautiously", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "The machine spits out boiling steam without warning. As though it had been waiting for you! You back away. The thing is malevolent.",
                d: ["It had been waiting", "Since I kicked the machine {since} the display has said 'Do not touch'. I went closer. It spat steam, exactly level with my hand."] 
            }
        ]
    },
    {
        id: "cof_disaster_2b",
        title: "System Overload",
        reqStory: "path_machine_love",
        text: "The machine is blinking wildly in every colour. Error code: 'ERROR 200.OK.BUT.HEARTBEAT.OVERFLOW.999999.USER_IS_MY_HERO.CALC_LOVE.DIV_BY_ZERO'. It seems so excited about your return that it crashes.",
        opts: [
            { 
                t: "Talk it down: 'Steady now, girl'", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "You stroke the casing. The blinking slows. She brews you a 'special espresso' with double crema. It tastes of affection.",
                d: ["Special espresso", "The machine was blinking in every colour because I had come back. I talked it down. It made an espresso that is not on any button, and Gabi was standing in the doorway the whole time."] 
            },
            { 
                t: "Give it one firm thump", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Old school. The machine takes offence and reverts to default settings. The coffee is fine; the magic has gone.",
                d: ["Default settings", "The coffee machine I had repaired displayed 'User is my hero' and crashed. I thumped it. Now it makes normal coffee and says 'Please wait'."] 
            }
        ]
    },
    {
        id: "cof_disaster_2c",
        title: "A Philosophical Error",
        reqStory: "path_machine_confused",
        text: "The display now shows columns of figures: 'ERROR 503.PLOPP.UNDEFINED.WHAT_IS_PURPOSE.BUBBLE_LOGIC_EXCEPTION.7463.8291.000'. The machine is apparently trying to calculate the purpose of your bubble wrap episode.",
        opts: [
            { 
                t: "Pop back", 
                req: "bubble_wrap", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You pop one bubble. The machine beeps once. You pop again. It beeps twice. A level of mutual understanding has been reached.",
                d: ["Once, twice", "I popped a bubble in front of the coffee machine and it beeped once. Then two, then three. At seven either it lost count or I did."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You leave it calculating. Let it work out pi, as long as it produces coffee again at some point.",
                d: ["Still calculating", "The machine has been showing columns of figures since I popped wrap next to it {since}. I left it to its sums and drank water."] 
            }
        ]
    },
    {
        id: "cof_sugar_1",
        blockStory: "path_bernd_snitch",
        title: "The Sugar Baron",
        text: "You hear frantic rustling. Bernd (Sales) is bent over in front of the supply cupboard. His suit pockets are bulging suspiciously. He is sweating. 'Pssst! That lot upstairs want to rationalise! The Great Reset is coming! I am securing the white gold!' He stares at you wildly. 'Are you in, or are you a sheep?'",
        opts: [
            { 
                t: "'I am telling the boss.'", 
                next: "path_sugar_embargo", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "Bernd's eyes narrow to slits. 'You will be sorry. When the crisis comes, you will come crawling!' He disappears into the shadows of the copier room. You have made yourself a powerful enemy.",
                d: ["You will come crawling", "Bernd was emptying the supply cupboard because of the Great Reset. I threatened him with Dr Wichtig. He disappeared into the copy room, backwards, pockets rustling."] 
            },
            { 
                t: "'What does a gram go for?'", 
                next: "path_sugar_dealer", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Bernd produces a calculator. 'The daily price fluctuates. But for you... swap for staples?' You haggle briefly. You let him carry on.",
                d: ["Swapped for staples", "Bernd is hoarding the company's sugar and takes payment in kind. We settled on staples. He keeps the daily rate on the back of a travel expenses claim."] 
            },
            { 
                t: "'Give me 20 per cent!'", 
                next: "path_sugar_junkie", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "Bernd grins broadly (a gold tooth flashes). 'Good man. Diversification is everything.' He shovels three handfuls of sachets into your pocket. You nod at each other conspiratorially. The cartel is established.",
                d: ["Twenty per cent", "Instead of reporting Bernd over the sugar I bought in. There are three handfuls of sachets in my pocket. It crunches when I sit down."] 
            }
        ]
    },
    {
        id: "cof_sugar_2a",
        blockStory: "path_bernd_snitch",
        title: "The Margin Call",
        reqStory: "path_sugar_junkie",
        text: "Bernd heads you off. He is practically vibrating. His pupils are enormous and there are white crumbs stuck all round his mouth. 'The market has crashed! I used it all myself! I need my stake back! Have you got the gear?!'",
        opts: [
            { 
                t: "Drive the price up", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "'Supply and demand, Bernd.' You demand the armrests off his office chair in exchange. He whimpers and agrees. The new baron has taken office.",
                d: ["The new baron", "Bernd had eaten his own sugar and needed mine. I took his armrests for it. He sits with his hands in his lap now, and my chair has four."] 
            },
            { 
                t: "Give him the sugar back", 
                m: 5, l: 0, a: 0, b: -5, 
                r: "You give him the sachets. He tears three open at once and tips them straight down his throat. 'Ohhh yes... Mummy is home.' He goes quiet immediately and slides down the wall. Crisis averted.",
                d: ["Mummy is home", "Bernd stood in front of me trembling, with sugar round his mouth. I gave him my sachets. He tore three open at once and slid down the wall."] 
            }
        ]
    },
    {
        id: "cof_sugar_2b",
        blockStory: "path_bernd_snitch",
        title: "The Embargo",
        reqStory: "path_sugar_embargo",
        text: "Coffee there is. The sugar bowl is empty. Stuck to it instead is a note: 'Temporarily out of service owing to supply chain problems. Signed, Bernd'. Bernd is sitting three desks away on a throne of copier paper, grinning at you nastily.",
        opts: [
            { 
                t: "Storm the bunker", 
                m: 10, l: 0, a: -5, b: 10, 
                r: "You throw yourself at his paper tower. Bernd squeaks. Sugar sachets rain through the office like confetti. Colleagues cheer and join in the looting. The revolution has succeeded!",
                d: ["Sugar like confetti", "Bernd was sitting on a throne of copier paper and had taken everybody's sugar. I jumped in. It rained sachets, and Gabi went off with two pockets full."] 
            },
            { 
                t: "Surrender and beg", 
                m: 5, l: -10, a: 20, b: 0, 
                r: "You grovel. 'Please, Bernd. Just one spoonful.' He flicks a single crumb at you. 'That will be €5 handling fee.' It is humiliating.",
                d: ["One crumb", "Bernd now only hands out sugar if you beg. I begged. He flicked one crumb at me and charged a handling fee of five euros."] 
            }
        ]
    },
    {
        id: "cof_sugar_2c",
        blockStory: "path_bernd_snitch",
        title: "Black Market",
        reqStory: "path_sugar_dealer",
        text: "The corridor is bustling. Bernd has set up a small stall. He sells sugar for pens, Post-its and canteen vouchers. Business is booming.",
        opts: [
            { 
                t: "Go to the boss and spill it", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "The boss comes, sees the operation... and buys two sachets himself for his meeting. 'Out of petty cash, Bernd.' Your faith in the system is gone.",
                d: ["Out of petty cash", "I took Dr Wichtig to Bernd's sugar stall so that it would stop. He bought two sachets and asked for a receipt."] 
            },
            { 
                t: "Hire on as security", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "You fold your arms and look menacing so that nobody steals anything. Bernd cuts you in on the profit (two highlighters). A lucrative sideline.",
                d: ["Two highlighters", "Stood next to Bernd's sugar stall for half an hour today with my arms folded, as security. I was paid in highlighters. The yellow one is nearly empty."] 
            }
        ]
    },
    {
        id: "cof_mold_1",
        title: "Fridge Expedition",
        text: "Right at the back of the fridge stands a yoghurt. The use-by date is 'May 2012'. It pulses faintly in neon green. As you approach, furry letters form on its surface: 'H...U...N...G...E...R'.",
        opts: [
            { 
                t: "Slam the door and flee", 
                next: "path_mold_civ", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Out of sight, out of mind. You stick an 'OUT OF ORDER' note on the fridge. Let the night shift wrestle with the new life form.",
                d: ["Unknown life form", "There was a yoghurt from 2012 in the fridge with the word 'hunger' growing on it. I stuck a sign on the door and shut the door. In that order."] 
            },
            { 
                t: "Sacrifice a sugar sachet to it", 
                next: "path_mold_ally", 
                m: 5, l: -5, a: -10, b: 0, 
                r: "You sprinkle sugar in. The fungus absorbs it happily and burps quietly. A squeaky voice in your head says: 'WE SERVE THE MASTER.' A revolting friend has entered your life.",
                d: ["We serve the master", "A glowing yoghurt got a sachet of sugar from me today. It burped. After that there was a voice in my head that I do not know, very polite."] 
            },
            { 
                t: "Attack it with disinfectant", 
                next: "path_mold_war", 
                m: 10, l: 5, a: 15, b: 0, 
                r: "You spray Sagrotan. The fungus hisses aggressively, like a cat! It retreats, and you can hear it giggling in the drain. This is not over.",
                d: ["It hissed", "Went at a yoghurt that was moving with Sagrotan. It hissed. Then it was gone, and ever since there has been giggling in the drain."] 
            }
        ]
    },
    {
        id: "cof_mold_2a",
        title: "The Symbiosis",
        reqStory: "path_mold_ally",
        text: "You open the fridge again. The yoghurt has grown. 'MASTER', it squeaks. 'THE ENEMY (BOSS) HAS STORED HIS SANDWICH IN HERE. SHALL WE... OPTIMISE IT FOR FLAVOUR?'",
        opts: [
            { 
                t: "Decline politely and keep the peace", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "'AS YOU WISH.' The fungus seems disappointed, and forms a little heart for you anyway. It is sweet, and also profoundly revolting.",
                d: ["A little heart of mould", "The yoghurt I gave sugar to {since} wanted to infest Dr Wichtig's sandwich. I declined. It formed a heart for me, a green one, with fur."] 
            },
            { 
                t: "Give the order: 'Go!'",
                rep: { "Dr. Wichtig": -2 },				
                m: 5, l: 10, a: -20, b: 20, 
                r: "The fungus wobbles cheerfully over to the sandwich. Later you hear the boss bellowing: 'Why does my bread taste of blueberry and revenge?!'. You grin nastily.",
                d: ["Blueberry and revenge", "I gave an order to a fungus and it carried it out. Dr Wichtig asked the entire floor why his bread tasted of blueberry."] 
            }
        ]
    },
    {
        id: "cof_mold_2b",
        title: "Spore Alert",
        reqStory: "path_mold_war",
        text: "You go to get milk, and the yoghurt has built a trap! The moment the light comes on, a cloud of green spores shoots straight into your face. It is defending its territory!",
        opts: [
            { 
                t: "Cough and weep", 
                m: 10, l: -5, a: 20, b: 0, 
                r: "You cough your soul out. Your eyes burn. The yoghurt appears to be laughing scornfully. You have lost a fight against a dairy product.",
                d: ["Beaten by a dairy product", "I reached for the milk and the yoghurt I had sprayed shot a cloud of spores into my face. I coughed for ten minutes. It had prepared for this and I had not."] 
            },
            { 
                t: "Combine deodorant and lighter into a flamethrower", 
                m: 5, l: -5, a: -10, b: 10, 
                r: "You burn the shelf out. The stench is bestial and the enemy is annihilated. The caretaker will ask questions; the field is yours.",
                d: ["Deodorant and lighter", "The old yoghurt was defending its shelf. I burned it out, with deodorant and a lighter. The fridge smells of sport and cheese now, and Egon is going to ask."] 
            }
        ]
    },
    {
        id: "cof_mold_2c",
        title: "The Civilisation",
        reqStory: "path_mold_civ",
        text: "You risk a look. Things have moved on in the salad drawer. The fungus has built little houses out of old cheese. Tiny fungus men ride on cockroaches. They have invented the wheel.",
        opts: [
            { 
                t: "Play God with the fridge light", 
                m: 20, l: 0, a: -15, b: 0, 
                r: "You switch the fridge light on and off. The little creatures fall to their knees and worship you. 'THE LIGHT-BRINGER!'. Your ego enjoys this.",
                d: ["The light-bringer", "There are people living in the salad drawer now. They have houses made of old cheese. I switched the fridge light off and on and they fell to their knees. I did it four more times."] 
            },
            { 
                t: "Sweep the lot into the bin", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "You end their history brutally with a bin bag. An entire universe, annihilated in seconds. A brief pang of guilt, and then you fetch your milk.",
                d: ["One bin bag", "The mould in the salad drawer had built houses and invented the wheel. I needed milk. It is all in a bag now, and I carried it downstairs slowly."] 
            }
        ]
    },
    {
        id: "cof_catering_1",
        title: "The Leftovers of Power",
        text: "The management meeting is over. The remains are standing on the mahogany table. Salmon rolls, caviar canapés, premium coffee. Nobody in sight.",
        opts: [
            { 
                t: "Clear up dutifully", 
                next: "path_cat_cleanup", 
				rep: { "Dr. Wichtig": 5 },
                m: 15, l: -15, a: 5, b: -5, 
                r: "You clear plates away. Under the boss's chair you find a piece of paper: 'TOP SECRET: list of staff we want to fire'. Your name is not on it... not yet.",
                d: ["A list under the chair", "I cleared the plates away after the management meeting. Under the boss's chair was a list of who is to be fired. I am not on it. I checked the back as well."] 
            },
            { 
                t: "Greedily eat the lot", 
                next: "path_cat_eat", 
                m: 10, l: 15, a: -15, b: 0, 
                r: "You stuff yourself like a hamster. Salmon, grapes, cheese. For ten minutes you live like the board. Unfortunately there is a fat tartare sauce stain on your shirt now.",
                d: ["Ten minutes on the board", "Salmon, grapes, cheese, all left over from the management meeting. I ate standing up, with both hands. The remoulade stain sits exactly above my shirt pocket."] 
            },
            { 
                t: "Steal only the coffee", 
                next: "path_cat_gossip", 
                m: 5, l: -10, a: -5, b: 0, 
                r: "You fill your cup with the good 'Arabica Gold'. Sabine from HR heads you off at the door. She grins knowingly. She saw you.",
                d: ["Arabica Gold", "Took only the coffee, out of the management's pot. Sabine was standing in the doorway. She said nothing and smiled very pleasantly."] 
            }
        ]
    },
    {
        id: "cof_catering_2a",
		char: "Dr. Wichtig",
        title: "Delicate Information",
        reqStory: "path_cat_cleanup",
        text: "The boss comes back in a hurry. He is looking for that exact piece of paper. He looks at you, panic in his eyes. 'Miller! Have you seen any... paperwork in here?'",
        opts: [
            { 
                t: "'Here it is, sir.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: -5, a: -5, b: 5, 
                r: "He snatches it out of your hand. Instead of gratitude there is coldness. He knows now that YOU know. 'Forget that. Immediately.' You are on his watch list from this point on.",
                d: ["Here it is, sir", "Dr Wichtig was looking for his piece of paper and I gave it to him. He knows now that I know the names. In the lift afterwards he looked at me the way you look at a document."] 
            },
            { 
                t: "Simply eat the paper", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 5, a: 15, b: -10, 
                r: "You look him in the eye, put the paper in your mouth and swallow it. 'I saw nothing, sir.' He nods slowly, deeply impressed. 'Good man. Loyalty tastes bitter, does it not?'",
                d: ["Ate the paper", "Dr Wichtig asked about the list of people to be fired. I ate it, in front of him. 'Loyalty tastes bitter', he said. It was recycled paper."] 
            }
        ]
    },
    {
        id: "cof_catering_2b",
		char: "Dr. Wichtig",
        title: "Burden of Proof",
        reqStory: "path_cat_eat",
        text: "You walk straight into the boss. He stares at the enormous grease stain on your shirt and the crumbs at the corner of your mouth. 'Miller? Have you been eating from the board's buffet?'",
        opts: [
            { 
                t: "'I ate my packed lunch.'", 
                rep: { "Dr. Wichtig": -2 },	      
                m: 2, l: 5, a: 5, b: 0, 
                r: "You point at the stain. 'Liver sausage, sir. Nasty stuff.' He wrinkles his nose and keeps his distance. 'Go and wash. You smell of fish.' You have escaped.",
                d: ["Liver sausage", "Dr Wichtig saw the stain on my shirt and asked about the board's buffet. Liver sausage, I said. He backed away and told me I smelled of fish."] 
            },
            { 
                t: "'It had to go, it would only spoil!'",
                rep: { "Dr. Wichtig": -5 },				
                m: 5, l: 0, a: -10, b: 10, 
                r: "'That is €50 salmon, Miller! It is not dog food!' He is livid at the disrespect. That earns a written warning for helping yourself.",
                d: ["Fifty-euro salmon", "'It would only spoil', I told Dr Wichtig, with remoulade on my shirt. He calls it theft of foodstuffs. It was the fifty-euro salmon, which I did not know while I was eating it."] 
            }
        ]
    },
    {
        id: "cof_catering_2c",
        title: "A 'Small' Favour",
        reqStory: "path_cat_gossip",
        text: "Sabine blocks the way. 'I will not tell anybody about the coffee... but my printer is making these odd noises. Could you take a *really quick* look? Please!'",
        opts: [
            { 
                t: "'Oh God! Is that a spider?!'", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "You point behind her in a panic. Sabine shrieks and jumps aside. You use the chaos and run. Not elegant; effective.",
                d: ["A spider!", "Sabine wanted to blackmail me over the board's coffee, by way of her printer. I pointed behind her and shouted 'Spider!'. I got as far as the stairwell without turning round."] 
            },
            { 
                t: "Swallow the blackmail and help", 
                m: 45, l: -15, a: 25, b: -15, 
                r: "A classic mistake. It was not the printer, it was the driver. And the network. You are trapped for 45 minutes. Sabine tells you her entire life story while you work. You hate yourself.",
                d: ["Really quick", "Sabine had seen me with the management's coffee and in return wanted me to take a really quick look at her printer. Forty-five minutes. I know now how her sister is getting married."] 
            }
        ]
    },
    {
        id: "cof_bulletin_board",
        title: "Waiting for the Black Gold",
        text: "The machine's progress bar has been stuck at 99% for what feels like an eternity. A single drop falls in slow motion. The suspense is almost unbearable.",
        opts: [
            { 
                t: "Kill the time with Kevin",
                rep: { "Kevin": 5 },
                m: 10, l: 10, a: -10, b: 5, 
                r: "Kevin talks at you at length about his 'gaming rug'. It is dreadful, and at the end of it you are holding a fresh, hot coffee.",
                d: ["Gaming rug", "The coffee was stuck at 99 per cent, and Kevin told me about his gaming rug until it was not. It lights up. The rug does."] 
            },
            { 
                t: "Fidget impatiently and run back", 
                m: 2, l: -5, a: 5, b: 0, 
                r: "You cannot take any more and snatch the cup away. A hot drop lands on your shirt, and you are back at your desk immediately.",
                d: ["At 99 per cent", "The bar on the coffee machine would not go past 99 per cent. I pulled the cup away. The last per cent is on my shirt."] 
            },
            { 
                t: "Study the 'noticeboard'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "CMD:OPEN_BOARD"
            }
        ]
    },
	{
        id: "cof_lore_2c",
		char: "Kevin",
        title: "The Rumour Mill",
        reqStory: "path_lore_ignore",
        text: "You run into Kevin in the kitchen. He grins broadly and waves a ring binder about. 'Guess what I found in the server room? The HR list! I am going to blackmail everybody!'",
        opts: [
            { 
                t: "Report him to the boss", 
                rep: { "Dr. Wichtig": 10, "Kevin": -20 },
                m: 10, l: -5, a: -5, b: -15, 
                r: "You ring Dr Wichtig. Shortly afterwards Kevin is led away by two security men. Your standing with the boss has risen.",
                d: ["Led away by two men", "Kevin wanted to blackmail everybody with the HR list. I rang Dr Wichtig. Two men from security came for Kevin. He still had his headphones round his neck."] 
            },
            { 
                t: "Warn him", 
                rep: { "Kevin": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Kevin, HR are looking for that. Burn it.' He goes pale. 'Oh... cheers, bro.' He runs to the shredder.",
                d: ["Burn it", "Kevin was standing in the kitchen with the HR list and he had plans. I told him HR were looking for it. I have never seen him get to the shredder that fast."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Not your problem. 10 minutes later you hear screaming from the HR office. Well, then.",
                d: ["Screaming from HR", "Kevin found the HR list, the one I said nothing about {since}. He wanted to blackmail everybody with it. Ten minutes later somebody was screaming in HR. It did not sound like Kevin."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_1",
		char: "Kevin",
        title: "Kevin's Upgrade",
        text: "Kevin has unscrewed the rear panel of the coffee machine and soldered a Raspberry Pi onto the board. 'I am installing Doom on the display. And I have overclocked the water temperature to 105 degrees. Do you want to do the first test run?'",
        opts: [
            { 
                t: "'I am having... tea today.'", 
                next: "path_kevin_hack_ignore", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "You leave the kitchen before anybody can identify you as an accomplice.",
                d: ["Tea today", "Kevin had the coffee machine open with a Raspberry Pi in it. 105 degrees, he said. I told him I was having tea today and left before anybody came."] 
            },
            { 
                t: "'Put that back the way it was, now!'", 
                next: "path_kevin_hack_stop", 
                rep: { "Kevin": -5 }, 
                m: 10, l: -5, a: 5, b: -5, 
                r: "You make him disconnect the cables. Kevin grumbles: 'Innovation really does get held back around here.' The machine looks normal again.",
                d: ["Innovation, held back", "Kevin wanted to play Doom on the coffee machine. I stood next to him until every cable was off again. He has one in his pocket, his face told me that."] 
            },
            { 
                t: "'Can it mine Bitcoin as well?'", 
                next: "path_kevin_hack_help", 
                rep: { "Kevin": 10 }, 
                m: 5, l: -5, a: -10, b: 10, 
                r: "Kevin practically glows. 'Good idea! I will divert the power from the fridge.' You tinker on together for a bit. There is a faint smell of scorched plastic.",
                d: ["Power from the fridge", "Rebuilt the coffee machine with Kevin, it is supposed to mine Bitcoin now as well. It takes its power from the fridge. There was a smell of plastic and we both said that was normal."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_2a",
        title: "Lukewarm Dishwater",
        reqStory: "path_kevin_hack_stop",
        text: "The coffee machine blinks green: 'SAFE MODE'. The coffee comes out at exactly 60 degrees and tastes watery. Kevin has activated the economy settings out of spite.",
        opts: [
            { 
                t: "Drink it and suffer", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "It tastes of compromise and sadness. Your caffeine level barely moves.",
                d: ["Exactly 60 degrees", "Ever since I stopped Kevin's upgrade the machine has been running in 'Safe Mode'. The coffee is lukewarm and very see-through. I drank all of it and looked at Kevin while I did."] 
            },
            { 
                t: "Go and find Kevin", 
                rep: { "Kevin": -2 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "You do not find him. He is presumably hiding in Stores. You stay tired.",
                d: ["Kevin is not here", "The coffee comes out at sixty degrees, and that was Kevin, out of spite. I looked for him in Stores. Somebody was breathing behind the boxes, and then stopped."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_2b",
        title: "Meltdown",
        reqStory: "path_kevin_hack_help",
        text: "As you step into the kitchen the coffee machine is glowing dark red. Doom is genuinely running on the display, and the coffee has evaporated. The whole room is a sauna.",
        opts: [
            { 
                t: "Pull the plug", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "You save the building. The machine dies with a sad little whine. No coffee today.",
                d: ["A sad little whine", "The rebuilt coffee machine was glowing dark red with Doom on the display. I pulled the plug. Kevin wanted to save his game first."] 
            },
            { 
                t: "Warm yourself in front of it", 
                m: 5, l: 5, a: -10, b: 5, 
                r: "Warm, if nothing else. You enjoy the tropical heat until the smoke alarm goes off.",
                d: ["The tropics, second floor", "The machine I helped to rebuild {since} is heating the whole kitchen. I stood in front of it with my hands out until the smoke alarm joined in."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_2c",
        title: "Blue Screen",
        reqStory: "path_kevin_hack_ignore",
        text: "The coffee machine is showing a Blue Screen of Death: 'Error 404: Beans not found'. Kevin is standing next to it scratching his head. 'I think I have fried the mainboard.'",
        opts: [
            { 
                t: "Laugh", 
                rep: { "Kevin": -5 },
                m: 2, l: 0, a: -5, b: 0, 
                r: "'Well, then. Not my problem.' You go without coffee and with a warm sense of schadenfreude.",
                d: ["Mainboard, fried", "Kevin's rebuilt coffee machine is showing a blue screen. I laughed and went without coffee. He was holding a screwdriver with something hanging off it."] 
            },
            { 
                t: "Call Egon", 
                rep: { "Egon": 5 },
                m: 5, l: -5, a: 0, b: 0, 
                r: "You grass Kevin up to the caretaker. Egon arrives with the big pipe wrench. This is going to be loud.",
                d: ["The big pipe wrench", "Kevin has fried the coffee machine's mainboard and I called Egon. He brought the big wrench. I shut the kitchen door from the outside."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_1",
		char: "Chantal",
        title: "Content Creation",
        text: "Chantal has set up a ring light in front of the coffee machine. 'Hey! Can you film for a second? I am doing the 'no sleep challenge'. I have to look as though I am inhaling the coffee. Be aesthetic!'",
        opts: [
            { 
                t: "'Sure, action!'", 
                next: "path_chantal_tiktok_help", 
                rep: { "Chantal": 10 }, 
                m: 10, l: -5, a: -5, b: 0, 
                r: "You film 15 takes. 'More drama!' she calls. The coffee ends up cold and Chantal ends up happy.",
                d: ["Fifteen takes", "Filmed Chantal inhaling coffee. Fifteen times, with a ring light. 'More drama', she called. On the last one she really did cough, and that is the one she is using."] 
            },
            { 
                t: "Pull the plug on the sly", 
                next: "path_chantal_tiktok_ruin", 
                rep: { "Chantal": -15 }, 
                m: 5, l: 0, a: -10, b: 0, 
                r: "The light goes out mid-take. 'My vibe!' she screams. You shrug. 'Power cut.'",
                d: ["Power cut", "Chantal was making a video in front of the coffee machine, and I needed the coffee machine. The ring light went out mid-sentence. I still had the plug in my hand, behind my back."] 
            },
            { 
                t: "Push her aside", 
                next: "path_chantal_tiktok_push", 
                rep: { "Chantal": -5 }, 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You barge through the set-up. Chantal films your back. 'And here we see negative energy in the wild.'",
                d: ["Negative energy in the wild", "Pushed my way through Chantal's ring light to the coffee. She filmed my back and did the voice of a wildlife documentary. The back has comments already."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_2a",
		char: "Chantal",
        title: "A Thank-You",
        reqStory: "path_chantal_tiktok_help",
        text: "Chantal heads you off. 'The video has 300 views! Here, as a thank-you.' She presses a cup of green liquid into your hand. 'Detox spinach matcha latte. Home-made.'",
        opts: [
            { 
                t: "Tip it into the plant", 
                rep: { "Chantal": -2 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "The ficus drops its leaves immediately. You have spared the office a biological weapon.",
                d: ["The ficus drank it", "Chantal gave me a detox spinach matcha latte because I had done the filming {since}. I gave it to the ficus. The leaves were hanging before the cup was empty."] 
            },
            { 
                t: "Bravely drink the cup dry", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "It tastes of meadow and soil. You gag it down. Chantal beams. 'Can you sense the glow?'",
                d: ["Can you sense the glow?", "My filming earned me a cup of spinach matcha, home-made, with sediment. I drank it all. Chantal asked whether I could sense the glow. I could sense something."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_2b",
        title: "Cancel Culture",
        reqStory: "path_chantal_tiktok_ruin",
        text: "You come into the kitchen. Above the coffee machine hangs a printed screenshot of your face, crossed out in red. Underneath it says: 'Warning: energy vampire'.",
        opts: [
            { 
                t: "Tear it down", 
                rep: { "Chantal": -5 },
                m: 2, l: -5, a: 0, b: 0, 
                r: "You screw the note up. It has the shape of a small victory, and the war has only just started.",
                d: ["Warning: energy vampire", "My face was hanging above the coffee machine, crossed out in red. I tore it down and screwed it up. There was another one underneath."] 
            },
            { 
                t: "Laugh about it", 
                m: 2, l: 10, a: -5, b: 0, 
                r: "You draw yourself a moustache on the picture. Chantal sees it later and is confused.",
                d: ["With a moustache", "Chantal has put my picture up in the kitchen as a warning. I drew myself a moustache, twirled, on both sides. Later she stood in front of it for a long time."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_2c",
        title: "Passive-Aggressive",
        reqStory: "path_chantal_tiktok_push",
        text: "The coffee machine is plastered with pink Post-its. 'Please keep your distance!', 'Positive Vibes Only!', 'No rushing!'. It takes you 2 minutes to uncover the start button.",
        opts: [
            { 
                t: "Tear the lot off", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You make one large ball of paper. That was satisfying.",
                d: ["One large ball of paper", "The coffee machine was plastered with pink notes. 'Positive Vibes Only'. I tore them all off and kneaded them into a ball. It sticks to everything it touches."] 
            },
            { 
                t: "Press for coffee blind", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "You press through the paper. It was the button for 'Hot Water'. Your coffee is ruined.",
                d: ["Pressed through the paper", "You could not see the buttons for Chantal's notes. I guessed. It was hot water, and it ran into a cup already half full of coffee."] 
            }
        ]
    },
    {
        id: "cof_ceo_trap_1",
		char: "Dr. Wichtig",
        title: "The Honey Trap",
        text: "Dr Wichtig is standing at the machine, smiling. He is holding two cups. 'Ah, Miller! Perfect timing. I am feeling generous today. Would you like this double espresso? From my private supply. On the house.'",
        opts: [
            { 
                t: "'Is there poison in it?'", 
                next: "path_ceo_trap_doubt", 
                rep: { "Dr. Wichtig": -5 }, 
                m: 5, l: 0, a: 0, b: 5, 
                r: "His smile sets. 'Your sense of humour is... particular, Miller. It is only coffee. Or do you have a guilty conscience?'",
                d: ["Is there poison in it?", "Dr Wichtig wanted to give me an espresso out of his private supply. I asked whether there was poison in it. My sense of humour is particular, he said. He did not drink it afterwards either."] 
            },
            { 
                t: "Accept gratefully: 'Wow, thank you, sir!'", 
                next: "path_ceo_trap_taken", 
                rep: { "Dr. Wichtig": 5 }, 
                m: 5, l: -5, a: -5, b: -5, 
                r: "You take the cup. It is hot and smells glorious. The boss smiles more broadly. 'Wonderful. Anybody with time for pleasure is bound to have energy to spare.'",
                d: ["Feeling generous", "Dr Wichtig stood me a double espresso today, and it was excellent. He watched me drink it and smiled, right down to the last sip."] 
            },
            { 
                t: "'I have urgent work.'", 
                next: "path_ceo_trap_denied", 
                rep: { "Dr. Wichtig": 10 }, 
                m: 2, l: -10, a: 5, b: -10, 
                r: "You wave it away and hurry on. The boss nods his approval. 'Discipline! I like that. Carry on!'",
                d: ["Discipline, he said", "Turned down a free espresso from Dr Wichtig because I had urgent work. He called out 'Discipline!'. After that I had to have urgent work."] 
            }
        ]
    },
    {
        id: "cof_ceo_trap_2a",
        title: "The Receipt",
        reqStory: "path_ceo_trap_taken",
        text: "Back at your desk an enormous stack of unsorted invoices is waiting. A Post-it is stuck to it: 'Since you are freshly fortified – please work through these by 17:00. Thank you for the coffee chat. Dr W.'",
        opts: [
            { 
                t: "Slide the stack over to Kevin", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "You put the stack on Kevin's desk without drawing attention. He will not notice until it is too late.",
                d: ["Kevin's new stack", "Dr Wichtig's espresso cost me a stack of invoices, due by 17:00. It is on Kevin's desk now, under his jacket. Kevin has not needed his jacket yet today."] 
            },
            { 
                t: "Work through the stack yourself", 
                rep: { "Dr. Wichtig": 5 }, 
                m: 45, l: -20, a: 20, b: 0, 
                r: "You sort invoices by date, then by amount, then by date again, because the Post-it does not say which. Three quarters of an hour later the pile is in order. The coffee was good; the price was too high.",
                d: ["By date, by amount, by date", "In return for the espresso {since} Dr Wichtig had left me a stack of invoices. The note said to sort them and not by what. I did it three times."]
            }
        ]
    },
    {
        id: "cof_ceo_trap_2b",
		char: "Markus",
        title: "Collateral Damage",
        reqStory: "path_ceo_trap_denied",
        text: "You see Markus in the corridor. He is hauling heavy archive boxes and sweating. 'The boss caught me', he pants. 'He said anybody with time for coffee has time for lifting. If only I had said no...'",
        opts: [
            { 
                t: "Grin with schadenfreude", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "The suffering of others is the finest consolation. You did everything right.",
                d: ["If only I had said no", "Markus is hauling archive boxes because he accepted Dr Wichtig's coffee. I said no {since}. I held the door for him and grinned."] 
            },
            { 
                t: "Laugh at Markus", 
                rep: { "Markus": -10 },
                m: 5, l: 10, a: -15, b: 0, 
                r: "You go over briefly to laugh at Markus. 'Beginner's mistake', you whisper.",
                d: ["Beginner's mistake", "Markus was sweating under three archive boxes. I went over specially and whispered 'beginner's mistake' in his ear. He did not have a hand free."] 
            }
        ]
    },
    {
        id: "cof_ceo_trap_2c",
        title: "HR Review",
        reqStory: "path_ceo_trap_doubt",
        text: "An email from HR pops up. 'Routine loyalty review'. Dr Wichtig has evidently reported your scepticism as 'lack of trust in the leadership level'.",
        opts: [
            { 
                t: "Panic", 
                m: 10, l: -5, a: 15, b: -10, 
                r: "You frantically delete your browser history and hide your personal snacks. The paranoia rises.",
                d: ["Browser history deleted", "HR are reviewing my loyalty because I questioned an espresso {since}. I deleted my history and moved the biscuits behind the ring binders. Then I saw that it is only a questionnaire."] 
            },
            { 
                t: "Stay cool", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "You fill the questionnaire in with stock phrases. 'I love this company.' Hopefully that will do.",
                d: ["I love this company", "Filled in a questionnaire from HR, twelve questions on loyalty. The same answer to all twelve. I left the box for comments empty, and that was hard."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_1",
		char: "Egon",
        title: "Open Surgery",
        text: "The coffee machine is in pieces. Egon is poking about in the grinder with a screwdriver. 'Limescale. Limescale everywhere. And somebody has dropped chewing gum in. That has to be solved mechanically.'",
        opts: [
            { 
                t: "'Why not simply use descaler.'", 
                next: "path_egon_fix_chem", 
                rep: { "Egon": -10 }, 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Egon glares at you. 'Chemicals are for softies! This is precision work.' He hammers angrily at the tank.",
                d: ["Chemicals are for softies", "Egon had the coffee machine in pieces and I suggested descaler. He showed me the hammer. There was a piece of chewing gum on the table as well, out of the grinder."] 
            },
            { 
                t: "Pay him to make it faster", 
                next: "path_egon_fix_turbo", 
                rep: { "Egon": 5 }, 
                m: 5, l: 0, a: 0, b: 0, 
                r: "You slip him a chocolate bar. 'Can you raise the pressure?' Egon grins. 'I will take the safety screw out. At your own risk.'",
                d: ["Without the safety screw", "For a chocolate bar Egon took the safety screw out of the coffee machine, so that it has more pressure. He made me a present of the screw. 'At your own risk', he said, and went."] 
            },
            { 
                t: "Hold the parts", 
                next: "path_egon_fix_help",
                rep: { "Egon": 10 },
                m: 20, l: -10, a: 10, b: 0, 
                r: "You hold the flap, the torch and your tongue. Egon grunts contentedly. 'You have hands that can work. Rare, round here.'",
                d: ["Held the torch", "Held the torch for Egon for half an hour while he scraped out the coffee machine. We hardly spoke. I have hands that can work, he said."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_2a",
        title: "Cold Coffee",
        reqStory: "path_egon_fix_chem",
        text: "At the next attempt the machine does run again, and Egon has disconnected the heating element out of spite. The coffee comes out at exactly 18 degrees.",
        opts: [
            { 
                t: "Use the microwave", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "You warm the coffee up in the microwave. It now tastes of burnt plastic and limescale.",
                d: ["Eighteen degrees", "Egon has disconnected the heating element out of spite. I put the coffee in the microwave. Now it tastes of Bernd's fish and of plastic."] 
            },
            { 
                t: "Complain", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "You find a note: 'Complaints in writing to the caretaker's basement, level -3.' Somewhere out of sight he gives a dirty laugh.",
                d: ["Level minus three", "I wanted to complain to Egon about the cold coffee. There was a note on the machine: in writing, to the caretaker's basement, level -3. Our lift does not go down that far."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_2b",
        title: "Palpitations",
        reqStory: "path_egon_fix_turbo",
        text: "The coffee does not flow, it fires into the cup. It is as black as crude oil and has the consistency of syrup. The cup vibrates faintly on the saucer.",
        opts: [
            { 
                t: "Sip cautiously", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Far too strong. You get heartburn on the spot. Egon calls from a distance: 'That is diesel for the soul!'",
                d: ["Diesel for the soul", "Since Egon took the screw out, the coffee fires into the cup. I had a sip. The heartburn got there before the taste did."] 
            },
            { 
                t: "Down it in one", 
                m: 5, l: -20, a: 10, b: 0, 
                r: "You drink it. Your pupils dilate. You can suddenly see sounds. You work at 300% speed for the next 2 hours.",
                d: ["Seeing sounds", "Downed the new high-pressure coffee in one. After that I could see the phone ringing. It was yellow. Two hours later the ticket list was shorter and my left eyelid was twitching."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_2c",
		char: "Egon",
        title: "A Tradesman's Honour",
        reqStory: "path_egon_fix_help",
        text: "The machine purrs like a kitten. Egon is standing in the corridor and nods to you. He has hung a 'Reserved' sign on the machine for you.",
        opts: [
            { 
                t: "Thank him and enjoy it", 
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "The best coffee in weeks. And you have the respect of the caretaker. It does not pay a rise, and it opens doors. Literally.",
                d: ["Reserved", "Egon has hung a sign on the coffee machine, 'Reserved', and he meant me. I raised my cup. He nodded back the length of the corridor."] 
            },
            { 
                t: "Remove the sign", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "You do not want special treatment. The coffee tastes good all the same.",
                d: ["No special treatment", "Because I had held the torch {since}, the coffee machine was reserved for me, with a sign. I took it off. It is in my drawer now, you never know."] 
            }
        ]
    },
    {
        id: "cof_elster_audit_1",
		char: "Frau Elster",
        title: "The Budget Check",
        text: "Ms Elster is at the coffee machine with a clipboard. She notes down every cup. 'Mr Miller! Bean consumption is up 4.2% in Q3. Have you filled in withdrawal form K-7?'",
        opts: [
            { 
                t: "Put a euro in the box", 
                next: "path_elster_audit_pay", 
                rep: { "Frau Elster": 5 }, 
                m: 2, l: -5, a: 5, b: -5, 
                r: "Her look softens. 'A donation? Most commendable. We will book that under 'Other income'. Carry on.'",
                d: ["Other income", "Ms Elster is counting the cups now, with a clipboard. I put a euro in the box. She booked it under 'Other income' and very nearly smiled."] 
            },
            { 
                t: "'I only take hot water.'", 
                next: "path_elster_audit_lie", 
                rep: { "Frau Elster": 5 }, 
                m: 2, l: 5, a: -5, b: 0, 
                r: "She nods, satisfied. 'Exemplary! Water is free and good for the balance sheet. Drink up!'",
                d: ["Only hot water", "Ms Elster was at the machine with her clipboard asking for form K-7. I only take water, I said. Then I had to drink it in front of her."] 
            },
            { 
                t: "'Coffee is a basic right!'", 
                next: "path_elster_audit_fight", 
                rep: { "Frau Elster": -10 }, 
                m: 5, l: 0, a: -10, b: 5, 
                r: "She purses her lipstick. 'Basic rights cost money. I am noting: uncooperative conduct regarding resource allocation.'",
                d: ["A basic right", "Coffee is a basic right, I told Ms Elster. She wrote it down, and next to it what a basic right costs per cup."] 
            }
        ]
    },
    {
        id: "cof_elster_audit_2a",
		char: "Frau Elster",
        title: "Rationing",
        reqStory: "path_elster_audit_fight",
        text: "You head for the machine. The display shows: 'LIMIT REACHED'. A note from Ms Elster hangs beside it: 'Owing to wastefulness, the IT department has been throttled to 2 cups a day.'",
        opts: [
            { 
                t: "Kick the machine in a rage", 
                m: 2, l: 0, a: 10, b: 5, 
                r: "It achieves nothing except a hurting toe. The machine remains obstinate.",
                d: ["Limit reached", "Ms Elster has allotted IT two cups a day, owing to wastefulness. I kicked the machine. The toe is swollen and the allotment stands."] 
            },
            { 
                t: "Scrounge off marketing", 
                rep: { "Chantal": -5 },
                m: 10, l: -5, a: 5, b: 0, 
                r: "You sneak over to Chantal's Nespresso machine. She catches you. 'That costs extra, mind!'",
                d: ["Scrounging off marketing", "Our coffee machine is throttled to two cups. I crept over to Chantal's Nespresso, and socks would have been better. 'That costs extra', she said behind me."] 
            }
        ]
    },
    {
        id: "cof_elster_audit_2b",
        title: "The Paper War",
        reqStory: "path_elster_audit_pay",
        text: "An envelope is waiting at your place. Contents: a donation receipt for €1.00 and a two-page form for the 'fiscal recording of minimal amounts', which you have to sign.",
        opts: [
            { 
                t: "Fill it in", 
                rep: { "Frau Elster": 2 },
                m: 15, l: -10, a: 5, b: 0, 
                r: "You waste 15 minutes of working time on €1. Ms Elster is happy, your soul weeps.",
                d: ["Donation receipt, one euro", "My euro in the coffee box brought me a receipt and a two-page form. I filled it in. Under 'Relationship to recipient' I put 'strained'."] 
            },
            { 
                t: "Ignore it", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "The form goes in the bin. You know she will record it on her blacklist.",
                d: ["Minimal amounts", "Ms Elster has sent me a form for the fiscal recording of my euro. It is in the wastepaper basket. A little while ago she walked past and looked in."] 
            }
        ]
    },

    {
        id: "cof_elster_audit_2c",
		char: "Frau Elster",
        title: "Compulsory Tea",
        reqStory: "path_elster_audit_lie",
        text: "Ms Elster is lying in wait for you again. 'Mr Miller! I saw you squinting in the direction of the coffee beans. Let us stay with our healthy water, shall we?' She watches you sternly.",
        opts: [
            { 
                t: "Pull a coffee on the sly", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "You wait until she blinks and press 'Espresso' quickly. It tastes of freedom with a note of criminal offence.",
                d: ["Until she blinks", "Ms Elster is making sure that I stick to hot water. I waited until she blinked and pressed espresso. She blinks every forty seconds."] 
            },
            { 
                t: "Obediently drink water", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You drink hot water. It tastes of nothing. Your caffeine withdrawal begins.",
                d: ["Healthy water", "Because I claimed {since} that I only drink water, Ms Elster now sees to it. I got through a whole cup. At three I was staring at the screensaver and counting along."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_1",
		char: "Markus",
        title: "Networking",
        text: "Markus heads you off. He is leaning casually against the machine, blocking the spout. 'Miller! Coffee is for closers. Speaking of which... have you ever thought about passive income? Crypto? NFTs of bored cats? I could bring you into the inner circle.'",
        opts: [
            { 
                t: "Feign interest - there might be free coffee in it", 
                next: "path_markus_pitch_scam", 
                rep: { "Markus": 5 }, 
                m: 15, l: 10, a: -5, b: 0, 
                r: "He talks for 15 minutes about blockchain and mindset. You understood none of it, and he pays for your coffee with his 'Black Card'.",
                d: ["Bored apes, but cats", "Markus explained blockchain to me for a quarter of an hour and I looked interested, for the sake of the coffee. He paid for it with his black card. It worked on the second attempt."] 
            },
            { 
                t: "'Is this a pyramid scheme?'", 
                next: "path_markus_pitch_hate", 
                rep: { "Markus": -10 }, 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus goes red. 'It is multi-level marketing! You simply have the mindset of an employee.' He storms off, offended.",
                d: ["Not a pyramid scheme", "I asked Markus whether it was a pyramid scheme. It is multi-level marketing, he said. He drew me the triangle in the air before he left in a huff."] 
            },
            { 
                t: "Say nothing and stare", 
                next: "path_markus_pitch_alpha", 
                rep: { "Markus": 5 }, 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You look him in the eye without a word, press the button and go. Markus nods respectfully. 'Alpha move. I like it.'",
                d: ["Alpha move", "Markus wanted to talk about passive income. I looked at him, pressed the button and left without a word. He nodded respectfully. I simply could not think of anything."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_2a",
        title: "Spam Attack",
        reqStory: "path_markus_pitch_scam",
        text: "Your inbox is overflowing. Markus has signed you up to his newsletter 'Porsche in 3 weeks' without asking. Subject: 'WAKE UP MATRIX SLAVE!!!'.",
        opts: [
            { 
                t: "Confront Markus", 
                rep: { "Markus": -5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'That is growth hacking!' he says in his defence. Your temples throb in time with his buzzwords.",
                d: ["Growth hacking", "Markus has signed me up to a newsletter, 'Porsche in 3 weeks'. I had it out with him. His reply contained eleven words that do not exist."] 
            },
            { 
                t: "Delete and block", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "You spend time building filters. The WhatsApp messages keep coming regardless.",
                d: ["One filter and then another", "Twenty emails from Markus' newsletter, all in capitals. I built filters, one after the other. Then my phone buzzed, and it was WhatsApp."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_2b",
		char: "Markus",
        title: "Character Assassination",
        reqStory: "path_markus_pitch_hate",
        text: "You hear Markus bad-mouthing you in the kitchen. 'Miller? Total low performer. Holds up revenue. Afraid of success.' Gabi and Chantal are listening.",
        opts: [
            { 
                t: "Wade in", 
                rep: { "Markus": -5, "Gabi": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "You show him up. 'How are your NFTs doing, Markus?' Silence. Gabi giggles.",
                d: ["And your NFTs?", "Markus was telling the kitchen that I am afraid of success. I joined them and asked after his NFTs. Gabi had to put her cup down."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "You breathe the anger away. The lion does not concern himself with the opinion of sheep.",
                d: ["Breathed it away", "Markus was running me down in the kitchen, over that pyramid scheme question {since}. I stood behind the door and breathed, four in, six out. At 'low performer' it was seven."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_2c",
		char: "Markus",
        title: "The Mentor",
        reqStory: "path_markus_pitch_alpha",
        text: "Markus comes over to your desk. He puts a book down in front of you: 'The 4-Hour Workweek'. 'For you, tiger. We wolves have to stick together.'",
        opts: [
            { 
                t: "Actually read some of it", 
                rep: { "Markus": 5 },
                m: 30, l: 15, a: -10, b: 0, 
                r: "You read three pages. The entire point of it is outsourcing work to other people. You need a wash.",
                d: ["Three pages of a 4-hour week", "Markus calls me tiger and has given me a book. I read three pages. You are supposed to hand your work to others. I looked round to see to whom, and there was only Kevin."] 
            },
            { 
                t: "Use the book as a monitor stand", 
                m: 2, l: -5, a: 0, b: 0, 
                r: "It is exactly the right height. Neck pain gone at last. Thanks, Markus.",
                d: ["The right height", "Markus' book, 'The 4-Hour Workweek', is under my monitor now. My neck has stopped hurting. He saw it and asked whether it had helped me."] 
            }
        ]
    },
    {
        id: "cof_gabi_break_1",
		char: "Gabi",
        title: "Hide and Seek",
        text: "Gabi is crouching behind the big pot plant beside the coffee machine. She whispers: 'Pssst! I am hiding from the UPS man. He has a parcel that weighs 30kg. Say nothing!'",
        opts: [
            { 
                t: "'SHE IS OVER THERE!'", 
                next: "path_gabi_break_snitch", 
                rep: { "Gabi": -10 }, 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Gabi has to crawl out of her hiding place. Her look could kill while she signs for the parcel.",
                d: ["Thirty kilos", "Gabi was hiding from the courier behind the pot plant. I pointed at the pot plant. She signed, and looked at me while she did it, one letter at a time."] 
            },
            { 
                t: "'Have not seen her.'", 
                next: "path_gabi_break_help", 
                rep: { "Gabi": 10 }, 
                m: 5, l: 5, a: -5, b: 0, 
                r: "The courier withdraws. Gabi breathes out. 'You are a lifesaver. Have a biscuit.'",
                d: ["Gabi behind the pot plant", "Gabi behind the pot plant, on the run from thirty kilos of parcel. I had not seen her. That was worth a biscuit to her."] 
            },
            { 
                t: "'That will cost you a coffee.'", 
                next: "path_gabi_break_deal", 
                rep: { "Gabi": -5 }, 
                m: 5, l: 0, a: 0, b: 0, 
                r: "She rolls her eyes and buys you one from the machine anyway. 'Greedy sod. A deal is a deal, though.'",
                d: ["Silence for coffee", "The courier was looking for Gabi, who was crouching behind the plant. I took a coffee for my silence. She paid the machine in ten-cent pieces."] 
            }
        ]
    },

    {
        id: "cof_gabi_break_2a",
		char: "Gabi",
        title: "Postal Revenge",
        reqStory: "path_gabi_break_snitch",
        text: "You are waiting for an urgent parcel. Gabi grins at you from Reception. 'Oh, that? I sent that back. 'Addressee gone away'. Well, then. Bad luck.'",
        opts: [
            { 
                t: "Drive to the depot", 
                m: 45, l: -20, a: 10, b: 0, 
                r: "You drive to the depot, stand behind three people with returns and show ID to collect a parcel with 'Addressee gone away' stuck on it. That cost you nearly an hour, and Gabi had counted on every minute of it.",
                d: ["Addressee gone away", "Gabi had sent my parcel back, because of the pot plant. I drove to the depot and proved who I am, in front of a sticker that says I no longer exist."] 
            },
            { 
                t: "Lose it", 
                rep: { "Gabi": -5 },
                m: 10, l: 0, a: 20, b: 0, 
                r: "You shout. Gabi is filing her nails. 'Your aggression is in breach of the house rules.'",
                d: ["Nail file", "My parcel went back to the sender, Gabi had seen to that. I shouted at Reception. She filed her nails and slid the house rules across to me, page four."] 
            }
        ]
    },

    {
        id: "cof_gabi_break_2b",
		char: "Gabi",
        title: "Early Warning System",
        reqStory: "path_gabi_break_help",
        text: "Your phone rings once, briefly, just as you were about to stand up. Gabi: 'Code red. Dr Wichtig is on his way to you. He looks cross. Look busy.'",
        opts: [
            { 
                t: "Flee", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "You are gone before he arrives. The door swings shut and his shadow appears in the frosted glass. It does not get closer than that.",
                d: ["Code red", "Gabi let it ring once, which means Dr Wichtig is on his way. I was out of one door as his shadow appeared in the frosted glass of the other. My chair was still turning."] 
            },
            { 
                t: "Prepare", 
                rep: { "Dr. Wichtig": -2 }, 
                m: 5, l: -5, a: 10, b: -10, 
                r: "By the time the boss arrives you are buried deep in Excel. He nods with satisfaction and moves on. Gabi has saved you.",
                d: ["Deep in Excel", "A call from Gabi, 'code red', and by the time Dr Wichtig came I was buried in a spreadsheet. It was the canteen menu. From a distance it looks like quarterly figures."] 
            }
        ]
    },

    {
        id: "cof_gabi_break_2c",
		char: "Gabi",
        title: "Settling Debts",
        reqStory: "path_gabi_break_deal",
        text: "Gabi slams a chocolate bar down on your desk. 'There. Your hush money. I hope it tastes of betrayal.'",
        opts: [
            { 
                t: "Apologise", 
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'It was only a joke.' Gabi grunts something that distantly resembles reconciliation and pushes the bar closer to you. 'Yes, yes. Eat it.' The row is officially adjourned.",
                d: ["Yes, yes. Eat it", "Gabi slammed a chocolate bar on my desk as hush money. I apologised. She grunted and pushed it two centimetres closer."] 
            },
            { 
                t: "Eat it", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "It tastes of chocolate. Morals are for people who are not hungry.",
                d: ["Tastes of chocolate", "'I hope it tastes of betrayal', said Gabi about the chocolate bar she put down in front of me. It tasted of hazelnut."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_1",
        title: "Descaling: Step 1 of 73",
        text: "You need coffee. The machine blocks you: 'DESCALING REQUIRED'. The on-screen assistant demands the absurd: 'Step 1: tilt the water tank 45 degrees. Step 2: open the drawer 3x.' The boss calls out as he passes: 'Good of you to get on with it! Stick with it!'",
        opts: [
            { 
                t: "Bridge the sensor manually", 
                req: "screw",
                next: "path_descale_screw",
                m: 5, l: 5, a: -5, b: 0, 
                r: "You use the screwdriver to press the hidden microswitch for 'cleaning complete'. The stupid machine believes you. The coffee runs. You go back to the office, content.",
                d: ["A microswitch", "The coffee machine wanted 73 steps to be descaled. I pressed the switch for 'complete' with the screwdriver. It said thank you."] 
            },
            { 
                t: "Just tip vinegar essence in", 
                next: "path_descale_vinegar",
                m: 5, l: 10, a: 0, b: 0, 
                r: "You tip neat vinegar into the tank and start the rinse cycle blind. It takes a while and you have no patience for waiting. You slip quietly away to your office.",
                d: ["Vinegar, blind", "Instead of 73 steps I tipped vinegar into the tank and pressed start. I did not wait. The smell followed me all the way to the office."] 
            },
            { 
                t: "Carry out all 73 steps", 
                next: "path_descale_brav",
				rep: { "Dr. Wichtig": 10 },
                m: 75, l: -10, a: 30, b: -5, 
                r: "Seventy-five minutes! You had to massage the steam wand with a toothbrush. Your mood is at zero. The boss is happy. You have no appetite for coffee at all now and go back to work.",
                d: ["Step 73 of 73", "Spent seventy-five minutes descaling, by the book. At step 41 I had to massage the steam wand with a toothbrush. By the end I no longer wanted any coffee."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_2a",
        title: "The Coffee God",
        reqStory: "path_descale_brav",
        text: "You have recovered from the 75-minute trauma and step into the kitchen. The machine is so clean it gleams like a diamond. Nobody else has dared use it yet.",
        opts: [
            { 
                t: "Reverently draw the first coffee", 
                m: 10, l: 10, a: -20, b: 0, 
                r: "Your first drawn coffee is a revelation. Perfect crema, perfect temperature. This coffee heals wounds. With the first sip, the seventy-five minutes with the toothbrush are paid in full.",
                d: ["The first one after descaling", "The machine has been gleaming since I did all 73 steps {since}, and nobody had dared. I drew the first coffee. By the second sip I had forgiven the toothbrush."]
            },
            { 
                t: "Put an 'Out of Service' sign on it", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "You reserve the clean machine for yourself alone. Colleagues are livid and complain to the boss. Your coffee stays pure from then on.",
                d: ["Out of service, except to me", "The coffee machine is cleaner than ever, and there is a sign on it, 'Out of Service'. It is mine. I take it off to drink and hang it up again afterwards."] 
            },
            { 
                t: "Sell the coffee to Chantal for €5", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: -10, b: 0, 
                r: "You sell the perfect 'first brew' to the caffeine-addicted Chantal. She pays, grumbling. You are rich and she hates your capitalism.",
                d: ["First brew, five euros", "Sold the first coffee from the descaled machine to Chantal. Five euros. She drank it and called me a capitalist, with foam on her lip."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_2b",
		char: "Markus",
        title: "Lumps in the Cup",
        reqStory: "path_descale_screw",
        text: "Hours after your screwdriver episode, Markus from Sales brings a cup to your office. He very nearly spits. 'Tell me, what is wrong with the coffee?! There are little white lumps floating in it! Is that cocaine or poison?!'",
        opts: [
            { 
                t: "Feel guilty and fetch him a fresh coffee from the bakery", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "You go out and buy him a decent coffee. He is mollified, and you are down 20 minutes and €3.",
                d: ["Twenty minutes and three euros", "There were white lumps floating in Markus' coffee because I had bridged the descaling. I went to the bakery and bought him a new one. He wanted oat milk."] 
            },
            { 
                t: "'That is vanilla flavour crunch!'", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Markus stares into the cup. 'Crunch? Oh, premium!' He genuinely drinks it down. The limescale problem has resolved itself.",
                d: ["Vanilla flavour crunch", "Markus showed me the white bits in his cup. Vanilla flavour crunch, I said. 'Oh, premium', he said, and chewed."] 
            },
            { 
                t: "'Then descale it yourself!'", 
                rep: { "Markus": -10 },
                m: 5, l: 0, a: -10, b: 5, 
                r: "Markus throws the coffee angrily into your bin. 'Always the same arrogant IT!' A friend lost, time saved.",
                d: ["A cup in my bin", "Markus was in my office about the limescale in his coffee. Then descale it yourself, I said. The cup went into my bin, and it was still half full."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_2c",
		char: "Dr. Wichtig",
        title: "Salad Dressing",
        reqStory: "path_descale_vinegar",
        text: "Some time passes. Then the door of the boss's office flies open. He is gagging. 'Miller! What is in the coffee machine?! I wanted an espresso and it tastes like lukewarm cucumber salad! The entire corridor smells of vinegar!'",
        opts: [
            { 
                t: "'Phone is ringing, must dash!'", 
                m: 5, l: 5, a: -5, b: 10, 
                r: "You run back to your office in a panic and lock the door. The boss carries on bellowing in the corridor and finds himself another victim. Cowardly; effective.",
                d: ["Door locked", "Dr Wichtig had a mouthful of espresso with vinegar and was coming towards me. I pointed at my phone and ran. Through the locked door I heard him find Bernd."] 
            },
            { 
                t: "'It must be an act of sabotage!'", 
				rep: { "Dr. Wichtig": -5 },
                m: 10, l: -10, a: 10, b: 0, 
                r: "The boss half believes you, and sentences you to flush the machine with clean water for 30 minutes. The botch job from earlier has caught up with you.",
                d: ["Thirty minutes of clean water", "The vinegar in the machine had reached Dr Wichtig. Sabotage, I said. He half believed it and put me on flushing duty, half an hour, supervised."] 
            },
            { 
                t: "'It is a life hack off the internet!'", 
				rep: { "Dr. Wichtig": -15 },
                m: 5, l: 0, a: -10, b: 15, 
                r: "The boss goes red. 'Keep your life hacks out of my machine!' He is beside himself and bellows at you the length of the corridor.",
                d: ["A life hack", "Lukewarm cucumber salad was how Dr Wichtig described his espresso. I explained that vinegar is a life hack. They could hear him in the car park."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_1",
        title: "The Sweet Find",
        text: "Somebody has left a sinfully expensive, still-sealed bar of fine Swiss chocolate on top of the microwave. No note, no name. It is simply lying there, calling your name.",
        opts: [
            { 
                t: "Impound it as IT lost property", 
                loot: "chocolate", 
                next: "path_choc_steal", 
                m: 2, l: 0, a: -5, b: 5, 
                r: "You make the chocolate disappear into your bag, professionally. Nobody saw anything. An excellent haul.",
                d: ["IT lost property", "There was a bar of Swiss chocolate on the microwave, unopened. I impounded it as lost property. There is no report, I would have to write the form for it myself."] 
            },
            { 
                t: "Add a Post-it: 'For everybody?'", 
                next: "path_choc_share", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You are a social animal. You stick a note on it. We shall see how long that lasts.",
                d: ["For everybody?", "An expensive bar of chocolate with no name on it, on the microwave. I stuck a note on it, 'For everybody?', with a question mark. When I turned round Kevin was already there."] 
            },
            { 
                t: "Ignore it. Bound to be a trap.", 
                next: "path_choc_ignore", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "That is bound to be a social experiment from HR. You make your coffee and disappear.",
                d: ["Bound to be a trap", "There was a bar of fine chocolate on the microwave, just like that. That can only have been HR. I took my coffee and did not look into any corner that might have a camera in it."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_2a",
		char: "Frau Elster",
        title: "The Confectionery Thief",
        reqStory: "path_choc_steal",
        text: "Ms Elster hangs a tearful note on the kitchen door: 'Who has stolen my diet-exception chocolate? I am deeply disappointed in this team!'",
        opts: [
            { 
                t: "Feign sympathy", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "You read the note and shake your head theatrically at such barefaced cheek. The chocolate in your backpack, or your stomach, weighs a great deal all of a sudden.",
                d: ["Diet-exception chocolate", "The chocolate belonged to Ms Elster, it was her one exception. She has hung a note on the kitchen door. I stood in front of it and shook my head, for longer than necessary."] 
            },
            { 
                t: "Blame the cleaner", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "'It was probably the cleaning contractor', you whisper to her. She nods angrily. Abysmal karma; you are in the clear.",
                d: ["Probably the cleaners", "Ms Elster is looking for her chocolate. I whispered something to her about the cleaning contractor. I had to turn my head away as I whispered, because of my breath."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_2b",
        title: "Feeding Time at the Zoo",
        reqStory: "path_choc_share",
        text: "Your note 'For everybody?' has caused a bloodbath. The bar was gone in seconds. Kevin the apprentice has stomach ache, because he ate nearly all of it himself. Ms Elster is hunting furiously for her chocolate.",
        opts: [
            { 
                t: "Defend Kevin", 
                rep: { "Kevin": 5, "Frau Elster": -5 },
                m: 5, l: -5, a: 5, b: 0, 
                r: "'If you do not write your name on it, that is your own fault!' you say, blocking. Kevin looks at you the way you look at a superhero.",
                d: ["Kevin's stomach", "Kevin ate Ms Elster's chocolate, the whole bar, because of my note. I defended him. If you do not write your name on it, that is your own fault. Afterwards he lay down by the radiator."] 
            },
            { 
                t: "Grass Kevin up loudly", 
                rep: { "Kevin": -5, "Frau Elster": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "You direct Ms Elster's wrath elegantly onto Kevin. He has to stand in the corner and be ashamed. You wash your hands in innocence.",
                d: ["In the corner", "My 'For everybody?' had been stuck on Ms Elster's chocolate, and Kevin ate the lot. I pointed at him. He had to stand in the corner, with stomach ache."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_2c",
        title: "Use-By Date",
        reqStory: "path_choc_ignore",
        text: "The chocolate lay untouched on the microwave for three days. By now it has melted and gone hard again. Egon is scraping the brown patch off, irritated.",
        opts: [
            { 
                t: "Pitch in and scrape", 
                rep: { "Egon": 10 },
                m: 10, l: -5, a: 5, b: 0, 
                r: "You fetch a scraper and help him. Cleaning together forges a bond.",
                d: ["With a scraper", "The chocolate on the microwave had melted and gone hard again, and nobody had touched it. Egon and I scraped it off. He tried a piece."] 
            },
            { 
                t: "Praise Egon for his cleaning", 
                rep: { "Egon": 5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "'Good work, Egon.' He only grumbles something unintelligible back, and deep down he is pleased.",
                d: ["Good work, Egon", "Egon was scraping the chocolate off the microwave, the bar I took for a trap {since}. I praised him. He grumbled something with three syllables."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_1",
        title: "Fridge Mafia",
        text: "You open the fridge for some milk. Inside, a perfectly made pastrami sandwich smiles up at you. Stuck to it is a passive-aggressive note: 'Hands off! Property of Markus (Sales)!!!'",
        opts: [
            { 
                t: "Confiscate the sandwich", 
                loot: "sandwich", 
                next: "path_sandwich_steal", 
                m: 2, l: -5, a: 0, b: 5, 
                r: "Sales earn too much anyway. You take the sandwich. It is part of the IT infrastructure now.",
                d: ["Part of the infrastructure", "There was a pastrami sandwich in the fridge belonging to Markus, with three exclamation marks. It has no inventory number, so I took it over."] 
            },
            { 
                t: "Only swap the note", 
                next: "path_sandwich_prank", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You cross out 'Markus' and write 'Egon' on it. This is going to be extremely funny before the day is out.",
                d: ["Crossed out", "There was a name on Markus' sandwich, his. Now it says Egon, in my best caretaker's handwriting. I took the milk and shut the door very quietly."] 
            },
            { 
                t: "Ignore it and take the milk", 
                next: "path_sandwich_leave", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "You stay out of the fridge wars. You take the milk and go.",
                d: ["Only the milk", "A sandwich in the fridge had a note on it, 'Hands off', three exclamation marks. I took the milk and nothing else, holding it with two fingers."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_2a",
		char: "Markus",
        title: "The Hungry Wolf",
        reqStory: "path_sandwich_steal",
        text: "Markus is bellowing in the corridor. 'WHO HAS BEEN AT MY PASTRAMI?! I AM HAVING A LOW-BLOOD-SUGAR CRASH! MY DEALS ARE COLLAPSING!' He looks as though he is about to cry.",
        opts: [
            { 
                t: "Sacrifice a stale doughnut", 
                rem: "donut", 
                rep: { "Markus": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "You graciously hand him your stale doughnut. He eats it hurriedly. 'Thanks, Miller. You are my saviour.' Your conscience has been washed clean.",
                d: ["An old doughnut", "Markus was mourning his pastrami in the corridor, and his deals are falling through. I gave him an old doughnut. 'You are my saviour', he said. I breathed through my nose."] 
            },
            { 
                t: "Watch him suffer in silence", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "The pastrami in your stomach really was excellent. You say not a word and enjoy the show.",
                d: ["Low blood sugar", "Markus was bellowing down the corridor, wanting to know who had been at his pastrami. I stood next to him and said nothing. There was still a bit of gherkin between my teeth."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_2b",
		char: "Markus",
        title: "The War of the Names",
        reqStory: "path_sandwich_prank",
        text: "Markus and Egon are squaring up to each other in the kitchenette. Egon is taking a hearty bite out of the pastrami sandwich. 'It had my name on it, suit!' says Egon, mouth full. Markus gasps.",
        opts: [
            { 
                t: "Settle in with the popcorn", 
                m: 10, l: 10, a: -15, b: 10, 
                r: "You prop yourself against the door frame and watch the row escalate. Far better than any Netflix series.",
                d: ["Pastrami, act two", "Egon was biting into the sandwich with his name on it, and Markus stood in front of him unable to breathe. I leant against the door frame. After the word 'suit' it got really good."] 
            },
            { 
                t: "Step in and clear it up", 
                rep: { "Markus": 5, "Egon": 5 },
                m: 5, l: -5, a: 10, b: 0, 
                r: "You end the prank. Both stare at you, dumbfounded. 'IT humour', you mutter, and disappear quickly.",
                d: ["IT humour", "I explained to Egon and Markus that the name on the sandwich was my doing. They both looked at me, Egon with his mouth full. Then I was gone."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_2c",
		char: "Markus",
        title: "Gone Off",
        reqStory: "path_sandwich_leave",
        text: "Markus was out of the office yesterday. The sinfully expensive sandwich is still lying in the fridge today. The bread has gone completely soggy and looks grey.",
        opts: [
            { 
                t: "Quietly dispose of the revolting thing", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "You sacrifice yourself for the hygiene of the kitchenette and throw it away. Nobody thanks you, and the smell has gone.",
                d: ["Grey bread", "Markus' sandwich was still in the fridge from yesterday, grey and soft. I threw it away, at arm's length. The note with the three exclamation marks went too."] 
            },
            { 
                t: "Laugh at Markus by email", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: -5, b: 0, 
                r: "You send him an email: 'Your sandwich is currently mutating.' He replies with nothing but a crying smiley.",
                d: ["It is mutating", "Informed Markus by email that his sandwich is starting a new life in the fridge. Back came a crying smiley and nothing else. He is not usually that brief."] 
            }
        ]
    },
    {
        id: "cof_grinder_1",
        title: "Deafening",
        text: "The expensive coffee machine is grinding the beans today with a noise reminiscent of a jet taking off. The vibrations make the mugs rattle in the cupboard. Something in the grinder is jammed, and badly.",
        opts: [
            { 
                t: "Deal it one decisive blow", 
                next: "path_grinder_hit", 
                m: 5, l: 0, a: -10, b: 5, 
                r: "BAM. You strike the side with the flat of your hand. The shrieking stops instantly. The machine purrs again. Violence is a solution after all.",
                d: ["With the flat of my hand", "The grinder was screaming like an aeroplane. I thumped the side once and it purred. My hand is still tingling."] 
            },
            { 
                t: "Switch the machine off and raise a ticket with HR", 
                next: "path_grinder_ticket", 
                m: 5, l: -5, a: 10, b: -5, 
                r: "You pull the plug and hang up an 'OUT OF ORDER' sign. Half the department looks you over the way you would look at a man who has cancelled Christmas.",
                d: ["Christmas cancelled", "The coffee machine was shrieking, so I pulled the plug and hung up a sign. The corridor went quiet. One man pressed his empty cup to his chest."] 
            },
            { 
                t: "See it through with your ears covered", 
                next: "path_grinder_endure", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "You let it scream until your coffee is through. A slight ringing in the ears, and a coffee in your hand.",
                d: ["Ears covered", "The grinder shrieked until the mugs rattled in the cupboard. I covered my ears until the coffee was through. There has been a whistling all day since, in F sharp."] 
            }
        ]
    },
    {
        id: "cof_grinder_2a",
        title: "The Mechanic",
        reqStory: "path_grinder_hit",
        text: "Your blow did calm the machine down, and now the side panel is completely loose and rattles maddeningly in time with the pump pressure.",
        opts: [
            { 
                t: "Ignore the rattle", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Who needs silence in an office? You take your coffee and leave the machine clattering behind you.",
                d: ["It rattles in time", "Since I hit it, the coffee machine has had a loose side panel. It rattles as soon as the pump runs. I took my coffee and shut the door, and you can hear it regardless."] 
            },
            { 
                t: "Patch it with duct tape", 
                req: "tape", 
                m: 5, l: -5, a: -10, b: -5, 
                r: "Two thick silver strips of tape solve the problem. It has the air of a building site, and the acoustics are saved.",
                d: ["Two strips of silver", "The panel on the coffee machine was rattling and I taped it down. Two strips, at an angle. Gabi asks whether the machine has been in an accident."] 
            }
        ]
    },
    {
        id: "cof_grinder_2b",
        title: "The Coffee Uprising",
        reqStory: "path_grinder_ticket",
        text: "The machine is still standing idle. An angry knot of staff has formed in the corridor. The mood is extremely hostile. Somebody whispers: 'IT broke the thing.'",
        opts: [
            { 
                t: "Surrender and make instant coffee", 
                m: 15, l: -5, a: 10, b: -10, 
                r: "You dig out the old powder. It tastes of damp earth, and it stops the mutiny before it starts.",
                d: ["Damp earth", "They were standing shoulder to shoulder outside the kitchen because I had switched the machine off. I found the instant powder, right at the back. Everybody drank it and nobody spoke."] 
            },
            { 
                t: "Flee and lock yourself in the office", 
                m: 5, l: 5, a: 0, b: 10, 
                r: "You flee to your office and turn the key. Let the caffeine addicts devour each other.",
                d: ["Turned the key", "Somebody in the corridor whispered that IT had broken the coffee. There were perhaps twelve of them. I locked myself in and put the light out."] 
            }
        ]
    },
    {
        id: "cof_grinder_2c",
        title: "Explosion",
        reqStory: "path_grinder_endure",
        text: "You should not have forced the machine to keep running. The grinder burst shortly afterwards with a loud bang. Coffee grounds are stuck all the way up to the ceiling.",
        opts: [
            { 
                t: "Withdraw quietly from the crime scene", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "You turn round without comment. Whoever clears that up is definitely not going to enjoy it.",
                d: ["Grounds on the ceiling", "The grinder I had left screaming {since} has burst. Coffee on the wall, coffee on the lamp. I looked in, turned on my heel and brushed off my shoulders."] 
            },
            { 
                t: "Summon Egon by priority ticket", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "You call the caretaker. Egon sees the grounds on the ceiling and loses all faith in humanity.",
                d: ["Egon looked up", "Coffee grounds on the kitchen ceiling, the grinder had given up. I called Egon. He looked up for a long time and then asked how. I looked up as well."] 
            }
        ]
    },
    {
        id: "cof_workout_2a",
		char: "Chantal",
        title: "Aching Muscles",
        reqStory: "path_workout_join",
        text: "You drag yourself to the coffee machine. The 90-minute Pilates class on the floor is exacting its price. You can barely lift your arms for the pain to reach for the cup. Chantal stands beside you, superbly fit and fresh.",
        opts: [
            { 
                t: "Ask her to pass you the coffee", 
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "Chantal laughs. 'Haha, beginner! You have potential, though.' She hands you the cup. You have gained a friend, even if your body is 80 years old today.",
                d: ["Beginner", "After Chantal's Pilates I could not raise my arm, and the cups are on the top shelf. She handed one down to me. I have potential, she says. Laughing hurt too."] 
            },
            { 
                t: "Draw it yourself, through the pain", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "You clench your teeth and raise your arm, trembling. Every muscle burns. Rarely has a coffee been so thoroughly earned, and your arms shake for an hour afterwards.",
                d: ["Under my own steam", "Aching all over from the Pilates, and the coffee is at shoulder height. I managed it by myself, with both hands round the cup. Then I drank it through a straw."] 
            }
        ]
    },
    {
        id: "cof_dance_1",
        title: "Smooth Criminal",
        text: "You fetch yourself a coffee. The room is empty. 'Billie Jean' is stuck in your head and you let yourself go. You pull off a perfect moonwalk, grab your crotch and execute a wild spin. When you open your eyes you are staring straight into a running camera lens. Behind it the boss is giving a live interview for the 'GlobalCorp Investor Day'.",
        opts: [
            { 
                t: "Run for it in a panic", 
                next: "path_dance_flee", 
                m: 5, l: 0, a: 30, b: 10, 
                r: "Your eyes go wide, you let out a small shriek and sprint out of shot. An unspeakably embarrassing exit, now preserved for ever in the company archive and on the internet.",
                d: ["Billie Jean, live", "I was doing a moonwalk in the kitchen, opened my eyes, and there was a camera. Investor Day. Dr Wichtig was in the middle of an interview. I ran out of shot, and you can still hear the door."] 
            },
            { 
                t: "Finish the dance with total composure", 
                next: "path_dance_finish", 
                m: 10, l: 10, a: -10, b: 15, 
                r: "In for a penny! You tip an imaginary hat, glide backwards out of shot and vanish, coolly. The investors on the stream go wild with delight.",
                d: ["With a hat, without a hat", "Halfway through a moonwalk I was in the livestream for the investors. It was too late to stop. I tipped the hat I was not wearing and glided out of shot backwards."] 
            },
            { 
                t: "Cover the camera lens with the doughnut", 
                rem: "donut", 
                next: "path_dance_donut", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "In a panic you press your sticky doughnut straight onto the cameraman's sinfully expensive lens. Picture black. Evidence (partly) destroyed, cameraman raging.",
                d: ["Doughnut on the lens", "The camera was running while I was dancing, so I pressed my doughnut into its face. The stream went dark. The cameraman got the icing off with a brush and swore as he did it."] 
            }
        ]
    },

    {
    id: "cof_advent_july",
    title: "Looking Forward to It",
    text: "Chantal is standing in the kitchen in front of an open box of Christmas decorations. It is July.\n\n'I thought we would start EARLY this year! Positive energy in the team! I just need somebody to put the string of lights up.'\n\nShe looks at you. Only you.",
    char: "Chantal",
    opts: [
        {
            t: "'Chantal. It is July.'",
            m: 5, l: 0, a: 5, b: 0,
            rep: { "Chantal": -10 },
            r: "'And? Joy does not keep a calendar.' She says it entirely without irony. Three weeks later the box is still standing there, half unpacked, like a memorial to good intentions.",
            d: ["July", "Chantal wanted to put up the fairy lights. It is July, I said. Joy does not keep a calendar, she said. The box is standing open in the kitchen now, with an angel on top."]
        },
        {
            t: "Climb onto the chair and hang it up.",
            loot: "zip_ties",
            m: 25, l: -10, a: 15, b: 0,
            rep: { "Chantal": 10 },
            r: "Twenty minutes balancing on an office chair. The string hangs crooked. Chantal is delighted. You keep the leftover cable ties — she is certainly not going to need them in July.",
            d: ["Fairy lights in July", "Stood on a swivel chair for twenty minutes putting up fairy lights, in July, with the window open. They hang crooked. Chantal clapped, and the chair turned."]
        },
        {
            t: "'I will need a hammer for that first.'",
            loot: "hammer",
            m: 10, l: 10, a: 0, b: 0,
            rep: { "Chantal": -5 },
            r: "You fetch a hammer from Stores, come back, and Chantal is in a meeting. The box is still standing there. The hammer stays with you.",
            d: ["A hammer first", "I claimed I needed a hammer for Chantal's Christmas decorations. When I came back from Stores with it she was in a meeting. I kept the hammer and she kept the box."]
        }
    ]
},

/* ============================================================
   COFFEE WAVE (v4.0.0)
   Frau Elster and Dr. Wichtig were nearly invisible in the coffee
   pool (3 and 2 events), Markus had nothing but his crypto-clown
   reputation (+68/-117) - here he gets his vulnerable side.
   Interlocked with the server wave (TechniPlast). Short times, a
   lot of trading in anger - the pool stays the place to recover,
   but nothing in it is free any more.
   ============================================================ */

{
    id: "cof_elster_razzia",
    char: "Frau Elster",
    title: "The Raid",
    text: "Ms Elster stands at the open fridge in rubber gloves, holding a list. On the table: a row of containers, like defendants in the dock. 'Use-by date inspection, Mr Miller. And THIS', she lifts a yoghurt, 'is labelled with your name. The thirteenth of July.'",
    opts: [
        {
            t: "Evacuate the yoghurt on the quiet",
            next: "path_razzia_schmuggel",
            m: 5, l: 10, a: 0, b: 5,
            r: "A diversion ('Is that mould back there?'), a quick grab, and the yoghurt is in your jacket pocket. You have just saved food from Accounts. All you have to do now is remember that it is in your pocket.",
            d: ["Yoghurt in my jacket", "Ms Elster was inspecting the fridge, in rubber gloves. My yoghurt from the thirteenth of July was to go. I pointed behind her and put it in my jacket. It was still cold."]
        },
        {
            t: "Help with the raid, guiltily",
            loot: "chocolate",
            rep: { "Frau Elster": 5 },
            next: "path_razzia_helfen",
            m: 10, l: 0, a: 10, b: -5,
            r: "You sacrifice the yoghurt and assist with the inspection. By way of thanks she presses a confiscated but flawless bar of chocolate into your hand: 'The best-before date is a recommendation. With chocolate.' It is the kindest thing she has ever said.",
            d: ["A recommendation, for chocolate", "I held the list for Ms Elster's raid on the fridge. At the end she gave me a confiscated bar of chocolate. The date is only a recommendation, she said, and looked round as she said it."]
        },
        {
            t: "Defend the yoghurt: 'It is still alive'",
            rep: { "Frau Elster": -5 },
            next: "path_razzia_protest",
            m: 5, l: 5, a: -5, b: 0,
            r: "'Yoghurt IS a bacterial culture, Ms Elster. It only gets better.' She stares at you as though you had insulted the tax office. The yoghurt goes in the bin regardless. You made a stand, and that will have consequences.",
            d: ["It is still alive", "Defended my yoghurt against Ms Elster. It is a bacterial culture, I said, it only gets better. It went in the bin. Afterwards she changed her gloves."]
        }
    ]
},
{
    id: "cof_elster_razzia_2a",
    title: "The Artefact",
    reqStory: "path_razzia_helfen",
    text: "Right at the back of the bottom shelf you find it: a misted-up container with no label. Ms Elster holds it up to the light at arm's length. 'That was already here when I started.' She started eleven years ago. You look at each other.",
    opts: [
        {
            t: "Dispose of it unopened, double-bagged",
            m: 5, l: -5, a: 5, b: -5,
            r: "Some truths belong in two bags and then in the general waste bin in the yard. You carry the container out together, with the dignity of a burial at sea. What was inside remains for ever a theory.",
            d: ["In two bags", "Right at the bottom of the fridge was a container with no name, older than Ms Elster's contract. We carried it to the bin together, she on the left, I on the right. She bowed her head for a moment."]
        },
        {
            t: "Hand it to Egon - he knows about these things",
            rep: { "Egon": 3 },
            m: 5, l: 5, a: -5, b: 0,
            r: "Egon looks at the container, gives it a brief shake and nods: 'I know that one. That is Krause's. He left in 2016.' He takes it down to the basement. You do not ask whether Room K3 has a shelf for such things. It has.",
            d: ["That is Krause's", "Egon shook the old container from the fridge and recognised it. It is Krause's, and Krause left in 2016. He took it down to the basement, to join the others."]
        },
        {
            t: "Open it. Somebody has to.",
            m: 5, l: 5, a: -10, b: 5,
            r: "The lid comes away with a hiss that is not of this world. The smell reaches corners of the kitchen no smell has ever reached. Ms Elster throws the window open. You never speak of it again. There are things between you now.",
            d: ["It hissed at us", "Ms Elster and I opened the container from the bottom shelf. She got to the window first. Afterwards we shook hands, and I do not know why."]
        }
    ]
},
{
    id: "cof_elster_razzia_2b",
    title: "The List",
    reqStory: "path_razzia_protest",
    text: "There is a new notice on the fridge: 'Delinquent foodstuffs and their keepers'. One name is on it. Yours. Beside it, in brackets and in Elster's precise handwriting: '(unrepentant)'.",
    opts: [
        {
            t: "Apologise and make peace",
            rep: { "Frau Elster": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "You bring her a fresh yoghurt with today's date as a peace offering. She checks the best-before date, nods and takes your name off the list. 'Insight', she says, 'is the first step towards order.'",
            d: ["Taken off the list", "My name was up on the fridge, as a keeper of delinquent foodstuffs. I took Ms Elster a fresh yoghurt. She read the date, nodded and crossed me out, with a ruler."]
        },
        {
            t: "Lodge a formal objection",
            rep: { "Frau Elster": -3 },
            m: 15, l: -5, a: 10, b: 0,
            r: "You compose an objection with a subject line, a file reference and footnotes. Ms Elster reads it twice and files it - in a folder called 'Matters M.' You could have done without learning that this folder exists. The objection is running, though.",
            d: ["A folder with my initial on it", "Lodged an objection to the notice on the fridge, with a file reference. Ms Elster filed it, in a folder that begins with my initial. The folder was already fairly thick."]
        },
        {
            t: "'Lose' the notice",
            m: 2, l: 10, a: 0, b: 5,
            r: "The notice falls tragically behind the fridge, where the cleaning staff have not reached since 2015. Ms Elster will notice its absence. Ms Elster notices everything. The only question is what version two of the list will contain.",
            d: ["Fell behind the fridge", "It said '(unrepentant)' next to my name, so the notice has fallen behind the fridge. There is another one down there. It is from 2015 and I do not know the name."]
        }
    ]
},
{
    id: "cof_elster_razzia_2c",
    title: "The Fugitive",
    reqStory: "path_razzia_schmuggel",
    text: "A sweetish smell drifts through the office. The source: your jacket. The evacuated yoghurt could not withstand the pressure of freedom and has unfolded itself in your inside pocket. Extensively.",
    opts: [
        {
            t: "Simply zip the jacket up",
            m: 2, l: 10, a: 0, b: 5,
            r: "Zip closed, problem sealed. You now smell discreetly of strawberry-vanilla with a top note of decomposition. Colleagues hold their breath as they pass, without making a thing of it. The boss has a meeting with you later today.",
            d: ["Zipped up", "The rescued yoghurt has opened in my inside pocket. I zipped the jacket up and kept it on. In the lift somebody asked whether it was somebody's birthday."]
        },
        {
            t: "'Bequeath' the jacket to Kevin",
            rep: { "Kevin": -5 },
            m: 5, l: 10, a: 0, b: 0,
            r: "'Kevin, this one is too small for me. Do you want it?' Kevin beams and puts it on immediately. The smell reaches him after exactly four minutes. He carries on wearing it regardless, out of pride. You are officially a bad person.",
            d: ["Kevin's new jacket", "Kevin has my jacket now. The yoghurt is still in it, as he noticed after four minutes. 'Fits perfectly', he said, breathing through his mouth."]
        },
        {
            t: "Deep-clean the jacket",
            m: 15, l: -5, a: 10, b: 0,
            r: "Fifteen minutes with washing-up liquid and paper towels at the sink. The jacket survives, your pride not entirely. The yoghurt won after all. Ms Elster would enjoy that punchline.",
            d: ["Strawberry vanilla", "Spent a quarter of an hour washing the yoghurt out of my inside pocket, the one I had saved from Ms Elster. She came past, looked into the sink and walked on. Her shoulders were shaking."]
        }
    ]
},

{
    id: "cof_ceo_maschine",
    char: "Dr. Wichtig",
    title: "The Usual",
    text: "Dr Wichtig is at the coffee machine, at a loss. 'Miller. This machine has two buttons. On the board we have one with fourteen. Make me what I always drink.' You do not know what he always drinks. Nobody knows that. Probably not even he does.",
    opts: [
        {
            t: "Put on a barista performance",
            rep: { "Dr. Wichtig": 5 },
            next: "path_ueblich_show",
            m: 15, l: 10, a: -10, b: 0,
            r: "You froth milk in the kettle, tap the cup expertly and serve 'a flat white, Melbourne style'. It is button 1 with foam. Dr Wichtig is delighted. Too delighted. He is going to want this again.",
            d: ["Melbourne style", "Dr Wichtig wanted his usual and did not know what that is. I frothed milk in the kettle and called it 'Melbourne style'. He closed his eyes. It was button 1."]
        },
        {
            t: "Press button 1 and serve with composure",
            rep: { "Dr. Wichtig": 3 },
            next: "path_ueblich_bluff",
            m: 2, l: 0, a: 5, b: -10,
            r: "You press button 1 and hand the cup over with the expression of a sommelier. He sips. 'Exactly right.' It was button 1. It is always button 1. That information is your capital now.",
            d: ["Exactly right", "Nobody knows what it is that Dr Wichtig always drinks. I pressed button 1 and handed him the cup, with a small bow. 'Exactly right', he said."]
        },
        {
            t: "Ask honestly what it is he drinks",
            rep: { "Dr. Wichtig": -3 },
            next: "path_ueblich_frage",
            m: 5, l: -5, a: 0, b: 0,
            r: "'The... usual. With the crema signature.' He becomes visibly impatient - leaders do not explain, they expect. You press some button or other. He drinks it without a word and goes. That was not a pass.",
            d: ["The crema signature", "Dr Wichtig wanted 'the usual' and I asked what that was. 'With the crema signature.' I pressed some button or other. He drank it and said nothing, very loudly."]
        }
    ]
},
{
    id: "cof_ceo_maschine_2a",
    title: "Coffee Briefing 09:15",
    reqStory: "path_ueblich_bluff",
    text: "There is a new recurring meeting in your calendar: 'Coffee briefing with Dr. W., daily 09:15, kitchen'. Invited: you. Agenda: none. You have apparently become the official translator between the boss and button 1.",
    opts: [
        {
            t: "'Calibrate' a flask",
            m: 15, l: -5, a: -10, b: -5,
            r: "Every morning you leave a prepared flask with the label 'THE USUAL - CALIBRATED'. Dr Wichtig is deeply impressed by the process optimisation. The meeting disappears from the calendar; the legend remains.",
            d: ["The usual, calibrated", "Dr Wichtig had put me down for a daily appointment, 09:15, coffee. I leave him a flask now, labelled 'calibrated'. He asked by which method."]
        },
        {
            t: "Simply accept the meeting",
            rep: { "Dr. Wichtig": 3 },
            m: 10, l: 0, a: 10, b: -5,
            r: "Ten minutes of handing over coffee and small talk about 'visions' every morning. It is absurd, and it is also the shortest line to the boss any admin has ever had. Word has it Markus is envious of the meeting.",
            d: ["Daily, 09:15", "I have a coffee briefing with Dr Wichtig every day now. Ten minutes of visions, then I press button 1. Markus asked how one gets into that."]
        },
        {
            t: "Let Gabi in on it and hand it over",
            rep: { "Gabi": 5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Gabi listens to the secret of button 1 and smiles mildly: 'I have been doing that with his tea for years.' From tomorrow Reception takes over the briefing. Dr Wichtig does not notice the difference. He would not, naturally.",
            d: ["Gabi does it with the tea", "Let Gabi in on the fact that Dr Wichtig's coffee is button 1. She has been doing the same with his tea for years. She takes over from tomorrow, and we both nodded very seriously."]
        }
    ]
},
{
    id: "cof_ceo_maschine_2b",
    title: "Fourteen Buttons",
    reqStory: "path_ueblich_frage",
    text: "There is a pallet outside the kitchen. Dr Wichtig has had the board's machine ordered 'to remedy the competence gap': fourteen buttons, seven languages, a touch display. Ms Elster stands beside it holding an invoice like a declaration of war.",
    opts: [
        {
            t: "Quietly 'simplify' the machine",
            m: 10, l: 10, a: 0, b: 5,
            r: "You configure all fourteen buttons to the same drink: button 1 of the old machine. Colleagues rave about the 'consistency at board level'. Should an engineer ever read the configuration out, you will have some explaining to do.",
            d: ["Fourteen times the same", "The new machine has fourteen buttons, because I asked {since} what Dr Wichtig drinks. All fourteen do the same thing now. Chantal swears by the ninth."]
        },
        {
            t: "Have to explain the invoice to Ms Elster",
            rep: { "Frau Elster": -3 },
            m: 10, l: 0, a: 10, b: 0,
            r: "'FOUR THOUSAND euros, Mr Miller. For COFFEE.' You explain that all you did was ask a question. Ms Elster notes something in her little book. The causation principle: the boss may have ordered the invoice, the question came from you.",
            d: ["Four thousand euros", "Ms Elster held out the invoice for the new coffee machine to me. Four thousand. All I did was ask a question, I said. That went into her little book."]
        },
        {
            t: "Brief all the colleagues",
            m: 20, l: 0, a: 10, b: -5,
            r: "Twenty minutes of training, fourteen buttons, zero comprehension. Everybody drinks 'Café Crème' afterwards anyway, because that is the first button. The briefing is documented, though, and documented beats sensible. Always.",
            d: ["Café Crème", "Twenty minutes of training on the machine with the fourteen buttons. Everybody signed. Then everybody pressed the first button, one after the other."]
        }
    ]
},
{
    id: "cof_ceo_maschine_2c",
    title: "The Board's Barista",
    reqStory: "path_ueblich_show",
    text: "An email from the board secretariat: 'Dr Wichtig would like your coffee specialities (Melbourne style) for eight people for this afternoon's board meeting.' There is no Melbourne style. There is button 1 and a kettle.",
    opts: [
        {
            t: "Let Chantal turn it into an 'event'",
            rep: { "Chantal": 5 },
            m: 10, l: 5, a: 0, b: 5,
            r: "Chantal takes it on with burning enthusiasm: she calls it a 'Coffee Experience', prints menu cards and sets out a scented candle. The coffee is still button 1. The verdict on the meeting: 'best catering in years'. Marketing works.",
            d: ["Coffee Experience", "The board wanted coffee, Melbourne style, for eight. Chantal printed menu cards and lit a candle. I stood behind the door and pressed button 1 eight times."]
        },
        {
            t: "'I am an admin, not a barista.'",
            rep: { "Dr. Wichtig": -5 },
            m: 5, l: 0, a: 5, b: 5,
            r: "Your polite refusal is 'noted' by the secretariat. The next time he passes, Dr Wichtig mentions casually that 'a willingness to serve is a leadership criterion'. You are not a leader. Precisely, says his look.",
            d: ["Not a barista", "Wrote to the board secretariat that I am an admin. It was 'noted'. Later Dr Wichtig walked past me and said a single word, 'service'."]
        },
        {
            t: "Go through with the catering",
            rep: { "Dr. Wichtig": 5 },
            m: 25, l: 10, a: 10, b: 0,
            r: "Eight cups of button 1, eight caps of kettle foam, an improvised tray. The board are enchanted; one of them asks about the 'provenance of the beans'. You say 'single origin, machine three'. Nobody laughs. Everybody nods.",
            d: ["Single origin, machine three", "Carried eight coffees with kettle foam in to the board, on the lid of a printer box. One of them asked about the provenance of the beans. 'Machine three', I said, and everybody nodded."]
        }
    ]
},

{
    id: "cof_entkalken",
    title: "DESCALE",
    text: "The coffee machine shows in red capitals: 'DESCALE'. It refuses to dispense anything further. In twenty minutes the next break starts, and then there will be a crowd standing here with empty cups and dwindling patience. You know this crowd. You fear this crowd.",
    opts: [
        {
            t: "Descale it properly",
            next: "path_kalk_pflege",
            m: 20, l: -5, a: 10, b: -5,
            r: "Mix the descaler, start the programme, wait out three rinse cycles - while the first cups clink outside. The machine runs afterwards as it did on its first day. Possibly a shade too well.",
            d: ["Three rinse cycles", "The machine wanted descaling, twenty minutes before the break. I did it properly. Outside the door they were already clinking their cups, in time."]
        },
        {
            t: "Hold the button until the message goes away",
            next: "path_kalk_ignor",
            m: 2, l: 10, a: 0, b: 5,
            r: "Eight seconds on the button, message gone, machine running. A trick a service engineer once showed you - with the words 'but only in an emergency'. It is an emergency every time now. The limescale is accruing interest.",
            d: ["Eight seconds", "If you hold the button for eight seconds the machine forgets that it wants to be descaled. Only in an emergency, the engineer said back then. I counted along."]
        },
        {
            t: "Improvise with kitchen vinegar",
            next: "path_kalk_essig",
            m: 10, l: 5, a: 5, b: 0,
            r: "No descaler in the building, but there is vinegar essence in the cleaning cupboard. The machine gurgles, offended, and runs again. The first coffee afterwards has a top note that could politely be described as 'vinaigrette'.",
            d: ["Top note: vinaigrette", "We were out of descaler, and there was vinegar. The machine gurgled. I left the first coffee standing there and somebody helped themselves to it."]
        }
    ]
},
{
    id: "cof_entkalken_2a",
    title: "Maintained Too Well",
    reqStory: "path_kalk_pflege",
    text: "The descaled machine runs with the pressure of its youth - and doses noticeably stronger than it has in the last three years. Half the company is over-caffeinated. Chantal has scheduled four meetings since her last cup, Kevin speaks exclusively in exclamation marks.",
    opts: [
        {
            t: "Let it run - productivity!",
            m: 2, l: 10, a: 0, b: 5,
            r: "The company vibrates. Ticket numbers fall, the volume rises, somebody has just polished the stairwell, voluntarily. This cannot possibly end healthily; until it does, it is impressive to watch.",
            d: ["Everybody on caffeine", "The freshly descaled machine makes the coffee three times as strong. I said nothing. Kevin speaks in capitals, and the stairwell has been polished, by whoever it was."]
        },
        {
            t: "Put up a warning sign",
            m: 5, l: 5, a: 5, b: 0,
            r: "'CAUTION: STRONG. Observe the dose.' The sign is photographed, shared in three chat groups and completely ignored. It is up there, though. If it comes to it, you warned them, and 'warned them if it comes to it' is half the battle in this company.",
            d: ["Caution: strong", "I hung a warning on the coffee machine, 'Caution: strong'. They have been drinking more since. One of them took a photo of himself in front of it, slightly blurred."]
        },
        {
            t: "Gently turn the dose down",
            m: 10, l: -5, a: -5, b: 0,
            r: "You step the machine back down to the accustomed level of 'brown water with intentions'. The company settles over the course of the afternoon. Nobody thanks you. Nobody even knows what you prevented.",
            d: ["Brown water with intentions", "Since I descaled the machine {since} the coffee was too strong and the building too fast. I turned the dose down, a little every half-hour. At four somebody yawned for the first time."]
        }
    ]
},
{
    id: "cof_entkalken_2b",
    title: "The Fall of the Machine",
    reqStory: "path_kalk_ignor",
    text: "It has happened: the machine fell silent mid-extraction. Finally, with one last rattle that sounded of limescale and reproach. A queue forms. Kevin has opened his backpack and whispers: 'I have instant here. Fifty cents a cup.'",
    opts: [
        {
            t: "Hang a note up: 'OUT OF ORDER - engineer informed'",
            m: 2, l: 10, a: 5, b: 5,
            r: "The note is patient, the queue is not. No engineer has been informed - the note IS the measure. Colleagues make the grumbling pilgrimage to the petrol station opposite. Somebody will ask when the engineer is coming. Daily.",
            d: ["The engineer has been informed", "The coffee machine has died of limescale. I hung up a note saying the engineer had been informed. Three people asked when he is coming. I looked at my watch and sucked in air."]
        },
        {
            t: "Emergency surgery on the machine",
            m: 20, l: -5, a: 15, b: -5,
            r: "You dismantle the brew head in front of an audience. The lump of limescale you operate out is the size of a walnut and is met by the queue with an awed murmur. The machine lives again. You are a hero for today. For today.",
            d: ["The size of a walnut", "Took the machine's brew head apart in front of an audience. Afterwards the lump of limescale went from hand to hand. Kevin wanted to keep it."]
        },
        {
            t: "Tolerate Kevin's instant empire",
            rep: { "Kevin": 3 },
            m: 5, l: 10, a: 0, b: 5,
            r: "Kevin does the business of his life. He has change, a kettle and, from the second hour, a loyalty scheme ('Tenth cup free'). The coffee is dreadful. The entrepreneurial spirit is not.",
            d: ["Tenth cup free", "With the coffee machine dead, Kevin is selling instant out of his backpack. Fifty cents. He has loyalty cards. I have four stamps."]
        }
    ]
},
{
    id: "cof_entkalken_2c",
    title: "Vinaigrette",
    reqStory: "path_kalk_essig",
    text: "The vinegar is more persistent than planned. The fifth coffee of the day still tastes of salad dressing, and the complaints are getting more creative. Chantal, on the other hand, has posted a story: 'Our office does DETOX coffee now! So clean!' Forty likes.",
    opts: [
        {
            t: "Rinse thoroughly until it is over",
            m: 15, l: -5, a: -10, b: 0,
            r: "Six rinse cycles, two jugs of fresh water, one sacrificial espresso as a test. The vinegar capitulates. The coffee tastes of coffee again, which is to say of almost nothing, and everybody is content. Normality is underrated.",
            d: ["A sacrificial espresso", "The coffee still tasted of the vinegar I had tipped in {since}. Rinsed it six times and tried it in between. The sixth tasted of almost nothing, the way it used to."]
        },
        {
            t: "Back Chantal's detox framing",
            rep: { "Chantal": 5 },
            m: 5, l: 10, a: 0, b: 0,
            r: "When asked, you confirm 'yes, apple cider vinegar infusion, very much in vogue'. Chantal tags you as 'our wellness admin'. Three colleagues now drink it with CONVICTION. The vinegar wears off by itself; the legend does not.",
            d: ["Our wellness admin", "Chantal has turned my vinegar in the coffee into a detox trend. Cider vinegar, I confirmed, very much in vogue. Three people now drink it with their eyes shut."]
        },
        {
            t: "Declare it a premium innovation",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Cold-brew cleansing cycle, running until Friday.' The complaints fall silent - you cannot complain about innovation in this company, that would be backward. Should Dr Wichtig get wind of it, he will want it in the portfolio.",
            d: ["Cold-brew cleansing", "When they complained about vinegar in the coffee I answered 'cold-brew cleansing cycle'. Nobody complained after that. One asked whether he could put his name down."]
        }
    ]
},

{
    id: "cof_markus_termin",
    char: "Markus",
    title: "Before the Meeting",
    text: "Markus is standing at the coffee machine, uncharacteristically still, stirring an empty cup and has been for minutes. 'Miller. Any minute now. TechniPlast, board presentation. If that comes off, the quarter is saved.' No 'time is money', no alpha posturing. For the first time he looks like somebody who does not believe in himself.",
    opts: [
        {
            t: "Hear the pitch and help sharpen it",
            rep: { "Markus": 10 },
            next: "path_lampen_coach",
            m: 20, l: 10, a: 5, b: 0,
            r: "He pitches the presentation at you and you repair the technical slides: 'infinitely scalable' becomes 'scalable', 'military-grade encryption' becomes 'current best practice'. Markus listens. Genuinely listens. Twenty minutes of your working time, well invested. Probably.",
            d: ["State of the art", "Markus was about to give his big presentation and was stirring an empty cup. We went through the slides. 'Military-grade encryption' became 'state of the art'. He took notes, which I had not seen him do before."]
        },
        {
            t: "'Chin up'",
            rep: { "Markus": -3 },
            next: "path_lampen_floskel",
            m: 2, l: 5, a: 0, b: 0,
            r: "The platitude hits the floor like a wet cloth. Markus nods mechanically: 'Yes. Right. Chin up.' He takes his coffee and goes. You could have invested two minutes. You invested two words.",
            d: ["Chin up", "Markus was afraid of his meeting with TechniPlast. 'Chin up', I said. 'Yes. Right', he said, and took his cup with him although there was nothing in it."]
        },
        {
            t: "Brew a lucky coffee: button 2",
            rep: { "Markus": 5 },
            next: "path_lampen_kaffee",
            m: 5, l: 0, a: -5, b: 0,
            r: "'Button 2, double crema. Only people who win drink that one round here.' Complete nonsense, and Markus clutches the cup like a talisman. 'Button 2', he repeats, seriously. Ritual beats truth, and always has.",
            d: ["Button 2 is for winners", "Before his meeting I made Markus a coffee with button 2 and claimed that only winners drink it. He took the cup in both hands. 'Button 2', he said quietly."]
        }
    ]
},
{
    id: "cof_markus_termin_2a",
    title: "The Technical Man",
    reqStory: "path_lampen_coach",
    text: "Bellowing from the corridor, and this time the good kind: 'A CLOSING! TechniPlast have signed!' Markus sweeps into the kitchen, points at you and announces to the assembled breakfast gathering: 'MY technical man! Without him that would have come to nothing!' Everybody looks at you.",
    opts: [
        {
            t: "Cheekily demand a commission",
            rep: { "Markus": 5 },
            m: 5, l: 5, a: -5, b: 0,
            r: "'Two per cent, Markus.' He stares at you - then breaks into booming laughter: 'NEGOTIATING! I have trained you well!' There are no two per cent. There is a coffee on the house and his respect. The latter is rarer.",
            d: ["Two per cent", "TechniPlast have signed, and Markus shouted across the kitchen that I was his technical man. I demanded two per cent. He laughed so hard that he had to hold on to the sink. I got a coffee."]
        },
        {
            t: "Accept the glory",
            rep: { "Markus": 5 },
            m: 5, l: 0, a: 5, b: -5,
            r: "You accept the applause with a nod. 'Technical man' is your title in Sales from here on - which means: Sales have your extension from here on. Glory in this company is only another word for availability.",
            d: ["My technical man", "Markus has the contract and the breakfast gathering applauded, for me. By noon five people in Sales had my extension."]
        },
        {
            t: "Make clear that it was a one-off",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'A one-off, Markus. I have a job of my own.' He waves it away generously: 'Sure, sure. A one-off.' You both know he will be standing at the machine again in two weeks. The line is drawn, though, for the record.",
            d: ["A one-off", "Since TechniPlast signed I have been Markus' technical man. A one-off, I said. 'Sure, sure', he said, with the next set of slides already under his arm."]
        }
    ]
},
{
    id: "cof_markus_termin_2b",
    title: "Not His Day",
    reqStory: "path_lampen_floskel",
    text: "Markus comes back in the afternoon, tie loosened, shoulders low. 'Adjourned. They want to sleep on it.' He sits down on the worktop, which he never does. 'I floundered on the technical part, Miller. Really floundered.'",
    opts: [
        {
            t: "Offer to analyse the feedback",
            rep: { "Markus": 5 },
            m: 15, l: -5, a: 5, b: 0,
            r: "You go through the customer feedback together. The objections are almost all technical - and almost all solvable. Markus takes notes, real ones, on paper. 'Adjourned is not lost', he says as he leaves. It almost sounds like him again.",
            d: ["Adjourned is not lost", "Markus came unstuck on the technical part at TechniPlast. We went through the objections, nearly all of them solvable. He made notes, on paper, with a borrowed pen."]
        },
        {
            t: "Stand him a coffee and listen",
            rep: { "Markus": 10 },
            m: 15, l: 5, a: -5, b: 0,
            r: "You press a coffee into his hand and listen. For a quarter of an hour Markus is not a salesman but a person with self-doubt and a daughter reading business studies. Then he stands up: 'Next time you do the technical slides.' It does not sound like an order. It sounds like a request.",
            d: ["A daughter reading business studies", "Markus was sitting on the worktop, his meeting had been adjourned. I gave him a coffee and listened. He has a daughter. Next time I should do the technical slides, he said, and it sounded almost like a question."]
        },
        {
            t: "'It will come off next time'",
            rep: { "Markus": -5 },
            m: 2, l: 5, a: 0, b: 0,
            r: "The second platitude of the day. Markus looks at you briefly, and in that look lies the exact bookkeeping of who was there when it counted and who handed out calendar mottoes. He nods and goes. The account is in the red.",
            d: ["It will come off next time", "Markus' meeting was adjourned, and I said it would come off next time. He looked at me briefly. Then I tidied the mug cupboard until he had gone."]
        }
    ]
},
{
    id: "cof_markus_termin_2c",
    title: "The Lucky Button",
    reqStory: "path_lampen_kaffee",
    text: "The deal is through, and Markus has told the story of the lucky coffee to the whole of Sales. Since then the entire department presses nothing but button 2. A small procession forms before every customer meeting. Button 2 is already beginning to stick with fatigue.",
    opts: [
        {
            t: "Tell Chantal about 'button 2'",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Chantal scents content and produces an Insta post: 'The success espresso - only here.' Stickers follow, a hashtag, and the idea of making button 2 'an experience' at company events. You have turned an office joke into a brand. May it never belong to you.",
            d: ["The success espresso", "The whole of Sales now presses nothing but button 2, because of my story. Chantal has had stickers printed. My index finger is on one of them."]
        },
        {
            t: "End the myth: it is only coffee",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'That was a joke, everybody. Button 2 is button 1 with more water.' Awkward silence across Sales. Markus shakes his head in disappointment: 'Some things you do not talk to death, Miller.' The procession carries on regardless. Only without you.",
            d: ["Button 1 with more water", "Explained to Sales that button 2 is only button 1 with more water. Nobody said anything. Then they got back in the queue, for button 2."]
        },
        {
            t: "Tend the myth and service the button",
            m: 10, l: 5, a: -10, b: 0,
            r: "You quietly replace the spring under button 2 and polish it. Faith needs working infrastructure. Sales have their best figures this quarter in years. Correlation, causation - who cares about that at button 2.",
            d: ["A new spring", "Button 2 was sticking because Sales believes in it. I changed the spring and gave it a polish. Nobody saw me, and with this sort of thing that is how it should be."]
        }
    ]
},

{
    id: "cof_kaffeekasse",
    title: "The Honesty Box",
    text: "The coffee kitty is empty. The tally sheet beside it counts 34 coffees since Monday; the piggy bank contains one button, one paper clip and one receipt from 2023. Gabi is propped against the door frame: 'I know who it was. But I will say only this much: it is more complicated than you think.'",
    opts: [
        {
            t: "'Sponsor' the box with the 'Black Card'",
            req: "black_card",
            next: "path_kasse_amex",
            m: 5, l: 0, a: -10, b: 5,
            r: "You hold Prince Abubakar's card ceremonially against the piggy bank. There is no terminal. There will never be a terminal. You put cash in instead, with the gesture of a man whose limit is a pure illusion. Two colleagues saw it. There will be rumours.",
            d: ["Card against the pig", "The coffee kitty was empty, and I held Prince Abubakar's black card against the piggy bank. It did not beep. Then I put in coins, very slowly, because two people were watching."]
        },
        {
            t: "Question Gabi - she knows everything",
            rep: { "Gabi": 3 },
            next: "path_kasse_spur",
            m: 10, l: 5, a: -5, b: 0,
            r: "Gabi talks in concentric circles: first about the weather, then about the canteen, then about 'somebody who always puts it back. Mostly.' By the time she finishes you know: this is not theft. It is something sadder. And you still do not know who.",
            d: ["Somebody who puts it back", "34 marks on the sheet, and in the pig one button and one paper clip. Gabi knows who it was. She told me about the weather and about the canteen and, right at the end, that it is not a thief."]
        },
        {
            t: "Install a dummy camera",
            next: "path_kasse_kamera",
            m: 10, l: 5, a: -10, b: 5,
            r: "An old webcam with no cable, a red LED sticker, directly above the box. Deterrence by theatre. There are coins in the pig again the same day. And somebody asks about the data protection impact assessment the same day.",
            d: ["Camera without a cable", "There is an old webcam above the empty coffee kitty now, no cable, with a red dot. Two hours later it was jingling. Then somebody asked about data protection."]
        },
        {
            t: "Top it up yourself, without a word",
            next: "path_kasse_engel",
            m: 5, l: 0, a: 5, b: 0,
            r: "You put your own money in. Peace is cheaper than truth, and honestly you would rather not know which colleague is failing at the coffee kitty. The pig jingles again. For now.",
            d: ["The pig jingles", "There was one button and one paper clip in the coffee kitty. I put my own money in and asked nobody. I left the button where it was."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2a",
    title: "End of the Month",
    reqStory: "path_kasse_spur",
    text: "The trail leads to a piece of knowledge you would rather not have: it is Kevin. Apprentice pay, end of the month, and the coffee kitty as a quiet bridging loan. He always puts it back on the first. Mostly. Gabi knew all along and said nothing. Now you know as well.",
    opts: [
        {
            t: "Report it correctly to Ms Elster",
            rep: { "Kevin": -10, "Frau Elster": 3 },
            m: 5, l: 0, a: 5, b: -5,
            r: "Ms Elster receives the report and handles the case 'by the rules': a reprimand, a file note, a repayment plan over four weeks. All correct. Kevin no longer says hello to you in the corridor. That is correct as well.",
            d: ["By the rules", "It was Kevin emptying the coffee kitty, always at the end of the month. I reported it to Ms Elster. He is paying it back in four instalments and looks at his shoes in the corridor."]
        },
        {
            t: "Discreetly set up an 'IT fund'",
            rep: { "Kevin": 10 },
            m: 10, l: 0, a: -5, b: 0,
            r: "You set out a second tin: 'IT emergency box - help yourselves, pay it back, no questions.' Kevin understands the message without a word ever being said. From the next month the coffee kitty balances again. The emergency box fluctuates. That is fine. That is what it is for.",
            d: ["A second tin", "Kevin borrows money from the coffee kitty at the end of the month, as Gabi and I know. Next to the pig there is a tin now, 'IT emergency box, no questions'. It was three euros short today. Good."]
        },
        {
            t: "Raise it gently with Kevin",
            rep: { "Kevin": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Kevin goes red to the brim of his cap. 'I ALWAYS put it back!' Nearly true. You talk briefly about apprentice pay and canteen prices. You end up lending him a twenty until the first - officially, between men. He pays it back on time. He is proud of that now.",
            d: ["Until the first", "Asked Kevin about the coffee kitty. He went red up to the brim of his cap. He always puts it back, he said. I lent him a twenty, and he wrote me an IOU, signed and dated."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2b",
    title: "The Impact Assessment",
    reqStory: "path_kasse_kamera",
    text: "Chantal has discovered the dummy camera and called a meeting: 'Awareness session: surveillance in the workplace'. She has slides. She has the Works Council in CC. The camera has no cable, and nobody but you knows that.",
    opts: [
        {
            t: "Make Chantal the 'data protection ambassador'",
            rep: { "Chantal": 5 },
            m: 5, l: 5, a: 0, b: -5,
            r: "'Chantal, this subject needs a face. Yours.' She accepts the mission, designs a badge and forgets the camera entirely in the process. The dummy stays up, now more or less under the protection of the ambassador herself. Distraction does not come more elegant than that.",
            d: ["The ambassador", "Chantal had called a meeting about my camera above the coffee kitty. The subject needs a face, I said, hers. She is designing a badge now. The camera is still up."]
        },
        {
            t: "Expose the camera as a dummy",
            m: 10, l: -10, a: 5, b: -5,
            r: "You hold the cableless camera up like an exhibit. Relief, laughter, a single accusation ('Psychological surveillance is ALSO surveillance!'). The meeting ends after ten minutes. The box has stayed full ever since. Theatre works, even when exposed.",
            d: ["No cable", "In the session on surveillance I held the camera up and showed them the end without a cable on it. There was laughter. The coffee kitty still adds up, to the cent."]
        },
        {
            t: "Sit the meeting out in full",
            m: 15, l: 10, a: -10, b: 0,
            r: "Forty-five slides on the General Data Protection Regulation, delivered by somebody who cannot open a PDF. You say nothing. The dummy stays up and so does its secret. Silence, now and then, is the most efficient lie.",
            d: ["45 slides", "Chantal showed forty-five slides on surveillance, over a camera without a cable. I listened and said nothing. At slide 30 the Works Council nodded to me, and I do not know what about."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2c",
    title: "The Suspicion",
    reqStory: "path_kasse_engel",
    text: "Somebody watched you putting money in - from behind, partly, in passing. The result is already going round the office grapevine: 'Miller is topping the box up. Why would that be? Because HE empties it and has a guilty conscience.' The prime suspect in your own good deed is you.",
    opts: [
        {
            t: "Set the record straight publicly",
            m: 10, l: 0, a: 10, b: 0,
            r: "You explain what actually happened to the breakfast gathering. Half of them believe you. The other half think that is exactly what the box thief would say. Truth scales badly against a good story. Half is still half.",
            d: ["Half of them believe me", "They say I emptied the coffee kitty and have been topping it up in secret. I set the record straight at breakfast. The left-hand side of the table nodded."]
        },
        {
            t: "Simply carry the reputation",
            m: 2, l: 10, a: 5, b: 5,
            r: "Let them talk. You know what is true, and explanations only ennoble the rumour. The office grapevine loses interest after two days - a residue remains, though. A residue always remains. The boss likes hearing residues of that kind.",
            d: ["Let them talk", "Since I put money in the coffee kitty {since} I have been the thief. I said nothing about it. The kitchen goes quiet for a moment now whenever I come in, and that has its advantages."]
        },
        {
            t: "Ask Gabi for a counter-rumour",
            rep: { "Gabi": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Gabi listens to the problem and nods with professional authority: 'Nobody will be talking about it by Thursday.' On Wednesday the whole company is discussing the supposed engagement in Accounts. Your story is dead. Never ask what she put into circulation for it.",
            d: ["The engagement in Accounts", "Asked Gabi to replace the rumour about me and the coffee kitty. She nodded like a tradesman. Shortly afterwards everybody was talking about an engagement in Accounts. Holger is being congratulated and does not understand it."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2d",
    title: "The Prince from IT",
    reqStory: "path_kasse_amex",
    text: "The rumour has gathered pace: Miller owns a 'Black Card'. Miller is secretly wealthy. Miller does the admin job 'purely out of passion'. Markus heads you off at the machine, eyes shining: 'We need to talk about your portfolio.'",
    opts: [
        {
            t: "Deny it soberly",
            m: 5, l: 0, a: 5, b: 0,
            r: "'The card belongs to a Nigerian prince, Markus.' He laughs booming and punches your arm matily: 'DISCRETION! Understood. Old money does not talk.' The denial has just confirmed the rumour. That is how rumours work.",
            d: ["Old money does not talk", "They say I am rich, because of the black card. It belongs to a Nigerian prince, I told Markus. He punched me on the arm. 'Discretion! Understood.'"]
        },
        {
            t: "Let Markus run into it",
            rep: { "Markus": -5 },
            m: 10, l: 5, a: -10, b: 0,
            r: "You let him present 'exclusive investment opportunities' at you for a quarter of an hour, nod knowingly and finish with: 'My family office handles that.' Markus withdraws reverently to google what a family office is. It was glorious.",
            d: ["My family office", "Markus takes me for a wealthy man and wanted to talk about my portfolio. 'My family office handles that', I said. He left the room backwards. I looked the term up myself later."]
        },
        {
            t: "Actively tend the legend",
            m: 5, l: 10, a: -5, b: 10,
            r: "You deny nothing, smile enigmatically and pay for your canteen lunch in coins, pointedly casually. The legend grows. People hold doors open for you. At some point Dr Wichtig will ask why a wealthy man does not renegotiate his salary band - or Ms Elster where the wealth comes from.",
            d: ["Paid in coins", "The rumour about my fortune is doing well. I paid for lunch in coins and looked out of the window while I did it. On the way back three doors were held open for me."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): events where the answer that SOUNDS sensible
   is not the one that IS sensible. No free way out - dilemmas
   with bait.
   ============================================================ */

{
    id: "cof_falle_bio",
    char: "Chantal",
    title: "The Organic Beans",
    text: "Chantal places a bag on the machine, ceremonially: 'Organic! Fairtrade! Single origin! We are going to fill it with these, yes? For the values.' The bag glistens oily. The machine is a 2014 model and has only ever accepted ordinary beans grudgingly.",
    opts: [
        {
            t: "'The machine will not take that.'",
            rep: { "Chantal": -5 },
            m: 5, l: 5, a: 10, b: 0,
            r: "Technically correct, socially a minefield. Chantal privately files you under 'refuses progress', and the discussion about the machine tolerance of ideals costs you a quarter of an hour of joy in five minutes.",
            d: ["Refuses progress", "Chantal's organic beans were shiny with oil, and I said the machine would not take them. We then talked about values. The bag is on the shelf now, looking reproachful."]
        },
        {
            t: "Secretly fill the organic bag with the old beans",
            m: 5, l: 10, a: 0, b: 5,
            r: "In organic clothing the supermarket coffee tastes 'soooo much rounder' (Chantal). The deception works perfectly - and that is exactly the problem: you have to repeat it every week now, for ever, and one day somebody will be standing next to you while you decant.",
            d: ["So much rounder", "Put the old beans in Chantal's organic bag. She thinks you can taste the difference. Next week the bag will be empty, and there I shall be again with the funnel."]
        },
        {
            t: "Gladly - values have to be lived",
            rep: { "Chantal": 5 },
            m: 10, l: 0, a: 30, b: 10,
            r: "The oily beans gum the grinder up completely after four extractions. The machine stops, the queue grows, and Chantal tells everybody that YOU 'made the switch'. Values have to be lived. So do repairs.",
            d: ["Four cups of Fairtrade", "We filled the machine with the organic beans, for the values. It lasted four cups. Now the grinder is gummed up, and Chantal is telling everybody that I made the switch."]
        }
    ]
},
{
    id: "cof_falle_letzte_tasse",
    title: "The Last Cup",
    text: "The pot is nearly empty - enough left for about three-quarters of a cup. The house law is unambiguous: take the last cup and you make a fresh pot. Footsteps are approaching in the corridor. You have roughly four seconds to decide.",
    opts: [
        {
            t: "Go without and return empty-handed",
            m: 2, l: 5, a: 15, b: 0,
            r: "You leave with an empty cup and a full principle. The afternoon without caffeine drags like an alignment meeting, and behind you you hear somebody else take the last cup perfectly calmly and NOT make a fresh pot. There is no justice. There is only coffee, and you do not have any.",
            d: ["Empty cup", "There was a drop left in the pot, and whoever takes it makes a fresh one. I went without. Behind me somebody took it, and I listened for a long time afterwards. Nobody made any."]
        },
        {
            t: "Take only half a mouthful, just in case",
            m: 2, l: 5, a: 10, b: 25,
            r: "The oldest trick in the office world - and at that exact moment Ms Elster steps into the kitchen and sees you, pot in hand, leaving a strategic residue. Her look re-catalogues you. The remaining centimetre of coffee stands there for another three days as a memorial.",
            d: ["Half a mouthful", "I left a centimetre in the pot so as not to have to make a new one. When I looked up Ms Elster was in the doorway. She looked at the centimetre and then at me."]
        },
        {
            t: "Take the last cup and put a fresh pot on",
            m: 15, l: 0, a: 10, b: 0,
            r: "Compliant and honourable: you take the last cup and make a fresh pot. It takes a while, the machine gurgles, three people waiting watch you like a building-site crane, and one asks whether it will be 'much longer'. Honour eats time.",
            d: ["By the house rules", "Took the last cup and made a fresh pot, as one should. Three people watched. One asked whether it would be much longer, and was already holding out his cup."]
        }
    ]
},
{
    id: "cof_falle_spende",
    blockStory: "path_bernd_snitch",
    title: "The Charity Run",
    text: "Bernd from Sales is standing at the machine with a list: 'I am running in the company run! For a good cause! Will you put your name down? Two euros a kilometre, it is only ten kilometres.' Twenty euros. The list is well filled. Everybody is watching.",
    opts: [
        {
            t: "Sign up generously - for a good cause",
            m: 5, l: 0, a: 10, b: 20,
            r: "Twenty euros, a good feeling - and an entry in an invisible register: you now count as 'always donates'. Over the next few weeks the cake sale, the raffle, the shirt sponsorship and Bernd's second run will all find you. Generosity in this building is a subscription.",
            d: ["Twenty euros for Bernd", "Bernd is running for a good cause, two euros a kilometre. I put my name down. An hour later somebody was at my desk with tickets for the raffle."]
        },
        {
            t: "Give a symbolic five euros",
            m: 2, l: 0, a: 5, b: 5,
            r: "The classic compromise. Bernd says 'five euros helps too!' in a tone that means the opposite, and the smallest figure on the list now stands beside your name for all to see. You have paid AND you count as tight-fisted. The worst of both worlds, at a special price.",
            d: ["Five euros helps too", "My name is on Bernd's charity list now, and after it the smallest figure in the building. 'Five euros helps too', he said, and passed the pen on quickly."]
        },
        {
            t: "Decline politely",
            m: 2, l: 5, a: 10, b: 0,
            r: "'Bad month, sorry.' Bernd nods understandingly and passes it on understandingly. Photographs are taken at the company run, there is a thank-you all-staff email with every donor's name on it, and yours is missing. Nobody says anything. Everybody knows.",
            d: ["Bad month", "Did not support Bernd's charity run. He was understanding about it and has told everybody how understanding. In the canteen a woman asked me whether I was managing, financially."]
        }
    ]
},

/* ============================================================
   SCHACHT 7 (v4.0.0)
   One chain across three areas of the building. Whoever starts
   it only works out on the third stop that they are the
   problem.
   ============================================================ */

{
    id: "cof_schacht_1",
    char: "Frau Elster",
    title: "Position Seven",
    text: "Ms Elster heads you off at the coffee machine, folder under her arm, working through her list. 'Mr Miller, the entries are almost all allocated. Only position seven is still open. Position seven. Always that seven.'",
    opts: [
        {
            t: "Help her with the allocation",
            rep: { "Frau Elster": 3 },
            next: "path_schacht_1",
            m: 15, l: -5, a: 5, b: -5,
            r: "You go through the list together; position seven is a wrongly coded printer toner. As she takes her leave she says something else - and for a fraction of a second you are certain she said 'The shaft does not forget'. You watched television too long last night. Four episodes. It is catching up with you.",
            d: ["Printer toner", "Looked for position seven with Ms Elster, and it was a wrongly coded toner. As she left she said something that sounded like 'The shaft does not forget'. I watched four episodes last night. None tonight, I think."]
        },
        {
            t: "Refer her to Accounts",
            next: "path_schacht_1",
            m: 5, l: 10, a: 0, b: 5,
            r: "'That is more one for Accounts, Ms Elster.' She IS Accounts. As she leaves she mutters something that sounds like 'What lies below does not stay below'. Must be you. Four episodes of SCHACHT 7 in one evening was possibly too much.",
            d: ["What lies below", "I referred Ms Elster to Accounts, and she is Accounts. She muttered that what lies below does not stay below. Four episodes of SCHACHT 7 in one evening, that does something to you."]
        },
        {
            t: "Put her off pleasantly",
            m: 5, l: 5, a: 0, b: 0,
            r: "You promise to see to it later, and you even mean it. Ms Elster nods and moves on, the folder held against her chest like a shield. A perfectly normal matter on a perfectly normal morning.",
            d: ["Position seven", "Ms Elster still has position seven open on her list. I promised to see to it later. She held the folder against her chest and went."]
        }
    ]
},


    {
        id: "cof_kaffeetrick_schlange",
        reqStory: "path_chef_kaffeetrick",
        title: "Queue at the Machine",
        text: "There are seven people standing in front of the machine. Each one presses espresso, holds the cup sensor shut and waits for the premium roast. The machine hands it over, every time, with a noise it never used to make.\n\nAll you wanted was a coffee.",
        opts: [
            {
                t: "Tape the sensor over with duct tape",
                rem: "tape",
                m: 10, l: 0, a: -5, b: 5,
                r: "You tape the cup sensor over. The trick stops working, the machine survives, and nobody knows why it is suddenly over. Your duct tape is gone, and it died for something.",
                d: ["Sensor taped over", "Everybody knows the premium roast trick by now, there were seven people queuing. I taped the sensor over. Now they stand there with a hand in front of it, waiting."]
            },
            {
                t: "Join the queue and join in",
                m: 20, l: 10, a: -10, b: 10,
                r: "Twenty minutes in the queue, and in exchange the best coffee this building has to offer. When your turn comes you hold the sensor shut like everybody else, and the machine makes its noise for you too. The lost time is the price, and today you pay it gladly.",
                d: ["Twenty minutes for the roast", "Queued up, eighth in line, for the board's coffee. Held the sensor shut like everybody else. The machine has started making a noise when you do that, a sort of sigh."]
            },
            {
                t: "Wait until the queue has gone",
                m: 25, l: 15, a: -5, b: 0,
                r: "You wait in the corridor until the kitchenette is empty and then pull an ordinary coffee in peace. It tastes the way it always tastes. Nobody spoke to you, and today that was worth more.",
                d: ["After the queue", "Seven people at the machine because of the coffee trick. I waited in the corridor until they had all gone and had an ordinary one. The kitchen was still warm from them."]
            },
            {
                t: "Lock the machine before it breaks",
                m: 15, l: -10, a: 15, b: -10,
                rep: { "Chantal": -5, "Markus": -5 },
                r: "You put the machine into service mode and hang a note on it. Seven people watch you do it. Four of them will be telling people before the day is out that IT took their coffee away.",
                d: ["In service mode", "Locked the coffee machine before the trick breaks it. Seven people watched me hang the note up. One of them read it out loud, all the way to the end."]
            }
        ]
    },
    {
        id: "cof_gabi_vorrat",
        reqStory: "path_gabi_kollaps",
        char: "Gabi",
        title: "The Drawer",
        text: "Gabi is at the sink, putting a bag away in the low cupboard. Glucose tablets, two bars, a packet of biscuits.\n\n'The paramedic said I should always have something in. You know where it is.'",
        opts: [
            {
                t: "Add something of your own",
                rem: "sandwich",
                m: 5, l: 5, a: -15, b: 0,
                rep: { "Gabi": 10 },
                r: "You put your filled roll in with it, without saying anything. She says nothing either. From today the low cupboard in the kitchenette is a shared concern, and that is worth more than the roll.",
                d: ["My roll in the low cupboard", "Gabi keeps supplies under the sink now, the paramedic said so. Glucose, bars, biscuits. I put my filled roll in with them. We did not talk."]
            },
            {
                t: "Help yourself, she offered",
                m: 5, l: 0, a: -10, b: 0,
                loot: "chocolate",
                rep: { "Gabi": 5 },
                r: "You take a bar. She nods, satisfied, as though she had been waiting for the offer to be accepted. A supply nobody touches is not a supply, it is a reproach.",
                d: ["A bar from Gabi's supplies", "Since Gabi collapsed {since} she has kept glucose and bars in the low cupboard. She offered me one and I took it. She watched until the wrapper was empty."]
            },
            {
                t: "Decline and fetch coffee instead",
                m: 10, l: 5, a: -15, b: 0,
                r: "You stay with coffee and decline politely. You stand in the kitchenette for ten minutes together, talking about nothing in particular. They are the most relaxed ten minutes of the day.",
                d: ["Ten minutes about nothing", "Stood in the kitchenette with Gabi, next to her new emergency supplies. We talked about curtains. She has her eye on some with lemons."]
            }
        ]
    },
    {
        id: "cof_freischalt_schlange",
        reqStory: "path_chantal_offen",
        title: "No Quiet Coffee",
        text: "You are not at the machine yet and somebody is already standing next to you. 'Ah, good that I have caught you — about the blocked pages.'\n\nBehind him somebody else is waiting. Not for the machine.",
        opts: [
            {
                t: "Suggest that Chantal collects the requests",
                m: 15, l: 0, a: -5, b: 0,
                rep: { "Chantal": -5 },
                r: "You explain that all requests go through Chantal with immediate effect, because she raised the subject. The group finds that plausible. Chantal finds it less plausible, and does collect them.",
                d: ["Chantal is collecting", "Two people at the coffee machine wanted to tell me about blocked pages. That goes through Chantal now, I said. She started a list and did not look at me while she did it."]
            },
            {
                t: "Put them off pleasantly and fetch coffee",
                m: 10, l: 5, a: -5, b: 5,
                r: "You say 'send me an email' twice and do actually reach your coffee. You have to drink it with your back to the two of them, and voices, unfortunately, come from behind as well. Somebody else was responsible for a quiet coffee today.",
                d: ["With my back to them", "Said 'send me an email' twice and then drank my coffee, facing the wall. The two with the blocked pages went on talking behind me. The tiles have a pattern."]
            },
            {
                t: "Settle the matter standing up",
                m: 20, l: -10, a: 10, b: -5,
                rep: { "Markus": 5 },
                r: "You explain to the group in the kitchenette how the sign-off works and why it exists. Two of them understand, one does not, and your coffee is cold. From tomorrow they stop asking at the machine, which is something.",
                d: ["Explained standing up", "Explained in the kitchenette how the sign-off for the blocked pages works. Two of them understood. The third asked whether it applies to his car as well."]
            },
            {
                t: "Leave again without coffee",
                m: 5, l: 0, a: 10, b: 0,
                r: "You turn round. The kitchenette is the only place in the building where you normally come down, and today it is a waiting room. You go back with more rage than you arrived with.",
                d: ["A waiting room", "I wanted a coffee, and they were waiting for me at the machine about the blocked pages. I turned round. At my desk I finished the cold one from this morning."]
            }
        ]
    },
    {
        id: "cof_praktikant_verlegen",
        reqStory: "path_puschel",
        title: "The Intern at the Machine",
        text: "The intern is at the machine pressing buttons in an order that leads nowhere. When he sees you he goes red.\n\n'About the password... that was so embarrassing.'",
        opts: [
            {
                t: "Ask him about the hamster",
                m: 10, l: 0, a: -15, b: 5,
                r: "The hamster is called Puschel, is six years old and therefore ancient for a hamster. The intern shows you fourteen photographs. You laugh for the first time today and look at all fourteen.",
                d: ["Puschel", "The intern's hamster is called Puschel and is six. I saw fourteen photographs. In the ninth he is asleep in an egg cup."]
            },
            {
                t: "Show him how the machine works",
                m: 10, l: 0, a: -10, b: 0,
                r: "You show him the order — cup first, then strength, then type — and you both have one. Afterwards he talks for ten minutes about his degree. It is astonishingly restful to listen to somebody who wants nothing from you.",
                d: ["Cup first, then strength", "Explained the coffee machine to the intern. He talked about his degree for ten minutes and wanted nothing. I asked him two questions so that he would go on."]
            },
            {
                t: "Say that it happens to everybody",
                m: 5, l: 0, a: -5, b: 0,
                r: "You wave it off and tell him that one password covers every account here and that nobody has changed anything about it since 2019. He is honestly relieved and mildly appalled, both of which are appropriate.",
                d: ["The same since 2019", "The intern was embarrassed about his password. I told him that one has covered every account here since 2019. He laughed and then stopped."]
            },
            {
                t: "Avoid the subject and fetch coffee",
                m: 5, l: 5, a: -5, b: 0,
                r: "You say nothing about it, fetch your coffee and go. He stays standing at the machine. It is not an unfriendly encounter, only one he will remember for longer than you will.",
                d: ["He was still standing there", "The intern was ashamed of his password, at the coffee machine. I filled my cup and said nothing about it. In the corridor it came to me what I could have said."]
            }
        ]
    },

    /* ---------------------------------------------------------------------
       Dreiteiler wave 2 (v5.0): coffee chains. Pool identity: this is where
       the workday gets saved, so delayed payoffs here are REAL recovery
       (a -10 to -15). Duplicate check against the stock (2026-08):
       Kaffeekasse, Bohnen and Kühlschrank are taken (9/12/20 hits) and were
       dropped unwritten; check new chains against cof_entkalken (machine
       care, office-wide euphoria joke) before writing. One follow-up lives
       in data_calls.js (call_deka_stimmung). Frau Sonntag returns from
       call_wlp_geruch - flavour name, no reputation.
       --------------------------------------------------------------------- */
    {
        id: "cof_deka_1",
        title: "Project Clear Head",
        text: "There is a laminated notice on the coffee machine: 'PROJECT CLEAR HEAD — decaffeinated this week as a trial. Your HR department.' Underneath it, by hand, three comments already. One of them is a single word, and it is not quotable.",
        opts: [
            {
                t: "Put up with it. It is only a week.",
                m: 5, l: 5, a: 5, b: 0,
                next: "cof_deka_brav",
                r: "You drink the brown water. It tastes like coffee that has been forbidden to hold an opinion.",
                d: ["Clear head", "HR have decaffeinated the coffee this week, as a pilot project. I drank it. It looks like coffee and does not mean it."]
            },
            {
                t: "Stash real coffee in the server room",
                m: 15, l: 0, a: -5, b: 5,
                next: "cof_deka_geheim",
                r: "A French press behind the spare parts boxes, beans in a tin labelled 'M4 SCREWS'. The server room now has a trade secret.",
                d: ["M4 screws", "There is no caffeine in the building's coffee as of today. Mine is in the server room behind the spare parts, in a tin marked 'M4 SCREWS'. If you shake it, it sounds almost right."]
            },
            {
                t: "Complain to the Works Council",
                m: 25, l: 0, a: 10, b: 0,
                r: "The Works Council takes it 'very seriously'. It becomes agenda item 14 of the next meeting. The meeting is next month. The pilot runs this week.",
                d: ["Agenda item 14", "Complained to the Works Council about the decaffeinated coffee. They take it very seriously, next month. The pilot project is this week. I thanked them all the same."]
            }
        ]
    },
    {
        id: "cof_deka_2",
        reqStory: "cof_deka_brav",
        reqStoryAge: 1,
        title: "The Skull Speaks Up",
        text: "There has been a dull pressure behind your forehead since you got up, and it has a name: withdrawal. A small group is already standing at the machine, staring at the notice like a death announcement.",
        opts: [
            {
                t: "Hold out and drink water",
                m: 10, l: 5, a: 10, b: 0,
                r: "You drink water. It helps with thirst. With everything else it does not help.",
                d: ["Water for withdrawal", "A headache since I got up, and it comes from coffee without caffeine. I drank water, four glasses. There were people at the machine reading the notice like an obituary."]
            },
            {
                t: "Knead the stress ball until it passes",
                req: "stressball",
                m: 5, l: 0, a: -5, b: 0,
                r: "Knead, breathe, knead. The pressure stays, and it has competition now. The ball looks as though it is having a difficult week.",
                d: ["Competition for my head", "No caffeine, only a notice. I kneaded the stress ball until my hand hurt more than my head. It will not go back to its shape."]
            },
            {
                t: "Ask Kevin about his secret supply",
                m: 10, l: 5, a: -5, b: 5,
                rep: { "Kevin": 5 },
                r: "Kevin pulls a flask out of his backpack without a word and pours you a cup. He asks no questions. He only notes something in a little book.",
                d: ["From Kevin's flask", "Kevin has real coffee in his backpack. He gave me a cup without a word and then wrote something in a little book. I did not ask what. I asked whether there was another one."]
            }
        ]
    },
    {
        id: "cof_deka_3",
        reqStory: "cof_deka_brav",
        reqStoryAge: 2,
        title: "The Notice Has Gone",
        text: "All that is stuck to the machine is a remnant of laminating film. Beside it a new note, smaller, no logo: 'Pilot terminated early. Evaluation to follow.' The machine smells of coffee again. Of real coffee.",
        opts: [
            {
                t: "Make a ceremony of the first proper coffee",
                m: 15, l: 0, a: -15, b: 0,
                r: "You take the cup in both hands and drink standing up, slowly, with your eyes shut. Somewhere behind your forehead the pressure packs its things. You have survived things this week. This counts among them.",
                d: ["With both hands", "There is proper coffee again, the notice has gone. I drank the first one standing up with my eyes shut. Bernd was next to me doing the same."]
            },
            {
                t: "Ask why the pilot ended so quickly",
                m: 10, l: 0, a: -10, b: 0,
                r: "The answer is in no email, but the kitchenette knows: the error rate in Accounts. Ms Sonntag is said to have sent three transfers to Liechtenstein. By accident. All three.",
                d: ["Liechtenstein, three times", "The trial with the decaffeinated coffee has been stopped. The kitchenette says Ms Sonntag sent three transfers to Liechtenstein. HR call it 'early findings'."]
            },
            {
                t: "Carry the news from door to door",
                m: 15, l: 0, a: -10, b: 0,
                r: "You work the corridor like a town crier: 'The machine can do it again.' Doors open, mugs are seized, somebody applauds quietly. For ten minutes you are the most popular person on the whole floor, and it was not even your doing.",
                d: ["The machine can do it again", "Went from door to door calling out that there is real coffee again. They came out with mugs in their hands. One of them hugged me, I think he is from Purchasing."]
            }
        ]
    },
    {
        id: "cof_deka_4",
        reqStory: "cof_deka_geheim",
        reqStoryAge: 1,
        title: "The Evaluation Praises You",
        text: "The interim report on the pilot project is in your pigeonhole, and one sentence is highlighted in yellow: 'The IT department in particular demonstrates that constant performance is possible without caffeine as well.' You read it twice. In the server room stands a tin labelled 'M4 SCREWS'.",
        opts: [
            {
                t: "Pocket the praise without comment",
                m: 5, l: 5, a: -5, b: 0,
                r: "You print the sentence out and hang it in the server room. Above the tin.",
                d: ["Highlighted in yellow", "HR praise IT for performing so constantly without caffeine. I printed the sentence out. It hangs in the server room, above the tin with the beans."]
            },
            {
                t: "Get rid of the French press as a precaution",
                m: 10, l: -5, a: 5, b: -5,
                r: "Whoever gets praised gets watched. The tin goes into your briefcase, the server room smells of server room again. A house move, only sadder.",
                d: ["The tin moves house", "We were praised in writing, for performance without caffeine. So I took the French press out of the server room. It is in my briefcase now and clinks on the stairs."]
            },
            {
                t: "Let Kevin in on it and share the tin",
                m: 10, l: 0, a: -10, b: 5,
                rep: { "Kevin": 5 },
                r: "Kevin tries it, nods, says nothing. Then he gets his little book out and notes something. The conspiracy now has two members and a file, and you very much hope that neither ever becomes relevant.",
                d: ["Two members and a file", "Told Kevin about the tin in the server room, and he tried it and nodded. Then he wrote something in his little book. I should have liked to see which letter I am under."]
            }
        ]
    },
    {
        id: "cof_automat_1",
        title: "The Trial Machine",
        text: "Standing next to the old machine there is suddenly a second one: chrome, a display, an illuminated grinder. A Mr Kowalski is handing out business cards. 'On trial. Until the end of the week. No obligation whatsoever.' The machine hums like a promise.",
        opts: [
            {
                t: "Try it, with no obligation",
                m: 10, l: 0, a: -10, b: 0,
                next: "cof_automat_genuss",
                r: "A flat white at the touch of a button, and the crema keeps what the display promises. The old machine hums beside it like a relative being disinherited.",
                d: ["No obligation", "There is a chrome machine next to our coffee machine, on trial, from a Mr Kowalski. I had a flat white. Then another, to be sure. The old machine hummed."]
            },
            {
                t: "Ask Kowalski where the catch is",
                m: 10, l: 0, a: 0, b: 0,
                next: "cof_automat_genuss",
                r: "'No catch. Only an offer.' He smiles like a brochure. You try it anyway. The coffee is the best thing this kitchenette has ever produced, and that is exactly what makes you suspicious.",
                d: ["No catch", "Mr Kowalski has put a machine here for us that lights up. I asked about the catch. No catch, he said, and gave me his card for the third time."]
            },
            {
                t: "Do not touch it",
                m: 5, l: 0, a: 5, b: 0,
                r: "Free is never free. You stay with the old machine. It does not deserve it, and neither do you.",
                d: ["Loyal to the old one", "A salesman has set up a trial machine, chrome, and everybody was standing round it. I got my coffee from the old one. It coughed three times and gave me short measure."]
            }
        ]
    },
    {
        id: "cof_automat_2",
        reqStory: "cof_automat_genuss",
        reqStoryAge: 2,
        title: "Kowalski Collects",
        text: "The chrome machine is tilted onto a sack truck, the display dark. Mr Kowalski is winding up the power cable, carefully, the way you peel off a plaster. 'Well?' he asks. 'Spoken to Purchasing yet?'",
        opts: [
            {
                t: "Pass the offer on honestly",
                m: 15, l: -5, a: 5, b: 5,
                r: "You write Purchasing a factual recommendation. The answer comes back as a form: 'Requirement notification category C, processing next quarter.' Kowalski nods, as though he had read it over your shoulder. 'Until next quarter, then.'",
                d: ["Category C", "Mr Kowalski has taken his beautiful machine away again. I had written to Purchasing that it was good. Back came a form for next quarter. He knew it already."]
            },
            {
                t: "'Just take it away quickly.'",
                m: 5, l: 0, a: 10, b: 0,
                r: "He understands. On the way out the sack truck squeaks once, as if in farewell. The old machine grinds pointedly loudly. Its coffee tastes of a dressing-down today.",
                d: ["Take it away quickly", "The trial machine was wheeled out, and I asked for it to be quick. The sack truck squeaked. Afterwards our old machine started grinding although nobody had pressed anything."]
            },
            {
                t: "Take a farewell photograph",
                m: 5, l: 5, a: 0, b: 0,
                r: "Kowalski takes up position beside the sack truck without being asked and poses as though for the brochure. He has evidently done this often. The photograph ends up in the team chat with the caption 'She was too good for us.' Three mourning emojis, one of them from Kevin.",
                d: ["She was too good for us", "Took a farewell photograph of the chrome machine. Mr Kowalski stood next to it and smiled, he knows how. Three people went into mourning in the team chat."]
            }
        ]
    },
    {
        id: "cof_tasse_1",
        title: "The Mug Has Gone",
        text: "Your mug is not at your desk. Not in the dishwasher, not in the cupboard, not behind the coffee tin. The one with the crack in the handle and the faded print. There are forty mugs in this kitchenette, and it is the one that is missing.",
        opts: [
            {
                t: "Search systematically, floor by floor",
                m: 20, l: -5, a: 5, b: 0,
                next: "cof_tasse_spur",
                r: "Three kitchenettes, two meeting rooms, one orphaned pedestal unit. Nothing. On the third floor, though, an intern says she saw 'one like that with a crack' in quality assurance yesterday. The trail is alive.",
                d: ["Three kitchenettes", "My mug has gone, the one with the crack in the handle. I searched three kitchenettes. On the third floor an intern knew something: quality assurance, yesterday."]
            },
            {
                t: "Take some other one",
                m: 5, l: 5, a: 5, b: 0,
                next: "cof_tasse_egal",
                r: "You take a white one with the company logo. The handle sits wrong in the hand, the rim is too thick. The coffee tastes like a hotel nobody stays in voluntarily.",
                d: ["White, with a logo", "The mug with the crack has disappeared. I took a white one with the company logo. Drinking from it is like being at somebody else's house."]
            },
            {
                t: "Drink from a paper cup on principle",
                m: 5, l: 0, a: 5, b: 0,
                r: "The paper cup goes soggy, the coffee tastes of lid. It is a statement, though, and statements rarely taste good.",
                d: ["Paper cup", "Somebody has my mug. Until it is back I drink out of paper, and everybody is welcome to see it. At three the bottom gave way, over the delivery note."]
            }
        ]
    },
    {
        id: "cof_tasse_2",
        reqStory: "cof_tasse_spur",
        reqStoryAge: 1,
        title: "The Mug in Quality Assurance",
        text: "There it is. On the desk of a Mr Petzold from quality assurance, filled with milk foam, a biscuit beside it. The crack in the handle is unmistakable. Mr Petzold is on the phone, gesturing as though he were conducting an orchestra.",
        opts: [
            {
                t: "Take it off the desk without a word, mid-conversation",
                m: 5, l: 0, a: -10, b: 5,
                r: "Petzold briefly loses his thread and conducts thin air. You are already at the door. Some messages need no sound.",
                d: ["He went on conducting", "My mug was on Mr Petzold's desk in quality assurance, with milk foam in it. He was on the phone. I took it and left. His finger was still pointing at the place where it had been."]
            },
            {
                t: "Wait until he hangs up and demand it back",
                m: 15, l: 0, a: -10, b: 0,
                r: "'Oh. It was in the dishwasher, I thought—' You take the mug, tip the milk foam into the sink and rinse it twice. On the way back you carry it like a trophy.",
                d: ["Rinsed twice", "Mr Petzold had my mug out of the dishwasher and was drinking milk foam from it. I waited until he had hung up. On the way back I carried it out in front of me."]
            },
            {
                t: "Stand there and watch him drink from it",
                m: 10, l: 5, a: 10, b: 0,
                r: "Petzold drinks, conducts, drinks again. Milk foam. Out of your mug. You leave again without having said anything, and take the picture with you. It will visit you in quiet moments.",
                d: ["Milk foam", "I have found my mug, the one with the crack. Mr Petzold drinks from it. I stood in the doorway and watched, for two mouthfuls, and left again. He sticks out his little finger."]
            }
        ]
    },
    {
        id: "cof_tasse_3",
        reqStory: "cof_tasse_egal",
        reqStoryAge: 2,
        title: "It Is Back",
        text: "Your mug is at your desk. Washed, dry, the crack in the handle as ever. Hanging from the handle is the tag of a teabag you never bought: rooibos vanilla. No note, no explanation. The kitchenette says nothing.",
        opts: [
            {
                t: "Do not question it. Pour coffee.",
                m: 5, l: 0, a: 0, b: -5,
                r: "The handle sits in your hand like a handshake. Where it has been you will never learn, and perhaps that is all right.",
                d: ["The handle fits", "My mug was back, washed, with the tag of a teabag on the handle. I asked no questions. My thumb goes exactly beside the crack."]
            },
            {
                t: "Keep the rooibos tag. As an exhibit.",
                m: 5, l: -5, a: -5, b: 0,
                r: "You clip the tag to your monitor, with the other unsolved cases. Somebody in this building drinks rooibos vanilla out of other people's mugs. You will stay alert.",
                d: ["Exhibit: rooibos", "The mug is back, and there was a tag hanging from the handle, rooibos vanilla. It is clipped to my monitor now. I am looking at who drinks tea here, and there are more of them than you would think."]
            },
            {
                t: "Buy rooibos vanilla and stand it beside the mug",
                m: 10, l: 5, a: -10, b: 0,
                r: "A whole packet, clearly visible beside the mug. If the unknown party comes back, they should be properly supplied. Trap or gift for the guest — that they may decide for themselves.",
                d: ["Bait", "Because my mug came back with a rooibos tag, I bought a packet and stood it next to it. Rooibos vanilla. By the evening one bag was missing."]
            }
        ]
    },
    {
        id: "cof_sonntag_1",
        title: "Error Code E-52",
        text: "Ms Sonntag from Accounts has stopped at the coffee machine and is reading the display like a will. 'E-52', she says as you join her. 'I have already switched it off and on again twice. That always helps with your lot otherwise.'",
        opts: [
            {
                t: "'E-52. You will have to raise a ticket for that.'",
                m: 5, l: 5, a: 0, b: 0,
                r: "She looks at you, then at the display, then back at you. 'A ticket. For the coffee machine.' You nod seriously. The boundary of responsibility has to run somewhere, and today it runs here.",
                d: ["A ticket for the coffee machine", "Ms Sonntag was at the coffee machine, error E-52. I said I would need a ticket for that. She raised one. It is number nine in the queue."]
            },
            {
                t: "Look at the fault and fix it",
                m: 10, l: -5, a: -5, b: 0,
                next: "cof_sonntag_dank",
                r: "E-52 is the grounds container. You empty it and the machine wakes up. Ms Sonntag looks as though you had pulled a child out of a well. 'You can just do that?'",
                d: ["The grounds container", "E-52 means that the container with the coffee grounds is full. I emptied it. Ms Sonntag from Accounts looked at me as though I could build bridges as well."]
            },
            {
                t: "Speak sternly to the machine",
                m: 5, l: 5, a: -5, b: 0,
                next: "cof_sonntag_dank",
                r: "You plant yourself in front of the machine and say with emphasis: 'E-52. We have discussed this.' Then you press the reset combination without drawing attention. The machine wakes up. Ms Sonntag regards you as a horse whisperer. You do not correct her.",
                d: ["We have discussed this", "Spoke sternly to the coffee machine in front of Ms Sonntag, and on the quiet pressed the buttons for a reset. It worked again. She asked whether that helps with printers too."]
            }
        ]
    },
    {
        id: "cof_sonntag_2",
        reqStory: "cof_sonntag_dank",
        reqStoryAge: 1,
        title: "A Plate in the Pigeonhole",
        text: "There is a small plate with cling film over it in your pigeonhole. Underneath: a slice of marble cake and a doughnut, along with a Post-it in precise bookkeeper's handwriting: 'For the gentleman from IT. The machine and I are grateful. — R. Sonntag'",
        opts: [
            {
                t: "Write back in the finest bookkeeping manner",
                m: 10, l: 0, a: -5, b: 0,
                r: "You put a Post-it in her pigeonhole: 'Receipt confirmed. The cake has been duly posted to the books and found to be very good. With thanks, IT.' It stands a good chance of being laminated. You now have a correspondence.",
                d: ["Receipt confirmed", "Ms Sonntag put marble cake in my pigeonhole, on account of the coffee machine. I wrote back that the cake had been duly posted to the books. In the afternoon there was a receipt from her in my pigeonhole."]
            },
            {
                t: "Cake now, doughnut for later",
                m: 10, l: 0, a: -10, b: 0,
                loot: "donut",
                r: "The marble cake is home-made, with proper beating time. You eat it standing at the window and for four minutes you are at peace with everything. The doughnut goes into the drawer. An investment.",
                d: ["Four minutes at the window", "Ate a slice of marble cake from Ms Sonntag, at the window. Down below Egon was pushing a shopping trolley across the car park, empty. The doughnut is in the drawer."]
            },
            {
                t: "Go and thank her in person",
                m: 15, l: 0, a: -10, b: -5,
                r: "Ms Sonntag waves it away, visibly pleased all the same. 'My husband always says IT lives on biscuits.' Her husband is right. On the way back two people from Accounts say hello to you who have never said hello to you before.",
                d: ["IT lives on biscuits", "Thanked Ms Sonntag for the cake. Her husband says IT lives on biscuits. Afterwards two people from Accounts said hello to me in the corridor, by name."]
            }
        ]
    },
    {
        id: "cof_empfang_1",
        char: "Gabi",
        title: "The Good Machine",
        text: "It is an open secret: the best coffee machine in the building is at Reception. A proper espresso machine, well kept, Gabi's territory. As you walk past she heads you off. 'You are IT, are you not. My label printer only prints lines now. Help me out and I will show you how to make a cappuccino on that machine that deserves the name.'",
        opts: [
            {
                t: "'That is what the ticket system is for.'",
                m: 5, l: 5, a: 0, b: 0,
                rep: { "Gabi": -5 },
                r: "Gabi raises an eyebrow and turns away. 'Then carry on drinking that stuff upstairs.' She says 'that stuff upstairs' the way other people say 'tap water'.",
                d: ["That stuff upstairs", "Gabi wanted to teach me how to make a cappuccino on her good machine if I repaired her label printer. I mentioned the ticket system. 'Then carry on drinking that stuff upstairs', she said."]
            },
            {
                t: "Take the deal",
                m: 30, l: -10, a: 5, b: -5,
                rep: { "Gabi": 5 },
                next: "cof_empfang_zugang",
                r: "The printer has a crumpled label jam and firmware from the day before yesterday. Twenty minutes later it is printing letters again. Gabi nods her approval. 'Tomorrow morning. First lesson.'",
                d: ["Letters instead of lines", "Gabi's label printer was only printing lines. Twenty minutes and new firmware later the first label said 'Miller'. In return she is showing me the espresso machine tomorrow morning."]
            },
            {
                t: "Send Kevin round",
                m: 5, l: 5, a: 0, b: 0,
                rep: { "Gabi": -5 },
                r: "Kevin comes back after twenty minutes with printer soot on his fingers and no cappuccino. 'She said she asked YOU.' The deal is off the table, and the label printer now prints lines with a sooty edge.",
                d: ["She asked you", "I sent Kevin to see to Gabi's label printer. He came back with black fingers and no cappuccino. There was a line across his forehead as well."]
            }
        ]
    },
    {
        id: "cof_empfang_2",
        reqStory: "cof_empfang_zugang",
        reqStoryAge: 1,
        title: "First Lesson on the Espresso Machine",
        text: "Gabi stands next to you at the espresso machine and issues commands in two words: 'Firmer. Straighter.' Reception smells of freshly ground coffee, the phone rings, she ignores it with the authority of somebody who knows what matters.",
        opts: [
            {
                t: "Cut it short and press the grinder button",
                m: 10, l: 5, a: -5, b: 0,
                r: "Gabi pushes your hand away like a child's at the cooker. 'That will get you nowhere.' You get a cappuccino regardless. Out of mercy. It tastes of mercy.",
                d: ["A cappuccino out of mercy", "Gabi was explaining the espresso machine to me and I pressed the grinder button. She pushed my hand away. I got one regardless, with a heart in the foam that had fallen over."]
            },
            {
                t: "Ask where she learned all this",
                m: 15, l: 0, a: -10, b: 0,
                r: "'Three years as a barista, before this.' Gabi wipes the group head down without looking. 'Sometimes it is only the machine I miss.' She says it lightly, and precisely for that reason the sentence stays with you all day.",
                d: ["Three years a barista", "I asked Gabi where she learned to use the espresso machine. Three years in a café, before this. Sometimes she misses the machine, she said, and then she answered the phone."]
            },
            {
                t: "Listen, tamp, learn",
                m: 20, l: 0, a: -15, b: 0,
                r: "The third attempt runs dark and thick, the crema holds. Gabi tastes it and nods once. 'There you are, then.' You drink the finest coffee in your company history standing between the parcel desk and the doorbell panel, and from now on you have a standing offer here.",
                d: ["Firmer, straighter", "Learned to make coffee, from Gabi at Reception. The first two went down the sink. She tried the third and nodded once. I drank it next to the parcel scales."]
            }
        ]
    },
    /* The orgone strand (6.3): the fruit bowl is empty, Purchasing has put the
       fruit on an orgone tray. Not the fruit BASKET of sq_obstkorb_*.
       orgone_tray -> hotline, barcodes; orgone_ordered -> parcel a night later;
       orgone_kept / _desk / _invoice -> purchasing / aura / invoice + board;
       orgone_mocked -> callback. */
    {
        id: "cof_orgone_1",
        title: "The Empty Bowl",
        text: "You get yourself a coffee. The fruit bowl next to the machine is empty. At your last coffee there were still apples in it.",
        opts: [
            {
                t: "Look around the kitchenette",
                next: "orgone_tray",
                m: 10, l: 0, a: -10, b: 0,
                r: "The apples are lying behind the coffee machine on a tray of amber resin with a copper coil and a small crystal cast into it. A label is stuck to the rim: 'ORGONE ACCUMULATOR – frees food from barcode radiation', with a hotline underneath. Next to it, a note: 'Please do not take off the tray. Neutralised. – Purchasing'.",
                d: ["Please do not remove from tray", "The fruit was not in the bowl but behind the coffee machine, on a resin tray with a copper coil. It is being neutralised there, on account of the barcodes. The note is from Purchasing, signed."]
            },
            {
                t: "Take the coffee and go back to your desk",
                m: 5, l: 0, a: -5, b: 0,
                r: "You take the coffee to your desk and drink it while it is still hot. From the kitchenette somebody asks where the apples have gone.",
                d: ["Where the apples have gone", "The fruit bowl in the kitchenette was empty. I took my coffee with me. Behind me somebody asked where the apples had gone, and two hours later somebody else did."]
            },
            {
                t: "Post a photo of the empty bowl in the company chat",
                m: 5, l: 5, a: -10, b: 10,
                r: "Three thumbs up, one crying face. Then Markus from Sales: 'WHERE IS THE FRUIT??', with an apple after every word. Among those reading along: Dr Wichtig.",
                d: ["Where is the fruit??", "Photographed the empty fruit bowl and posted it in the company chat. Markus replied in capitals, with an apple after every word. Dr Wichtig has read it too, the chat shows you that."]
            }
        ]
    },
    {
        id: "cof_orgone_barcodes",
        title: "Restocked",
        reqStory: "orgone_tray",
        text: "The fruit bowl is full again, but the tray with the copper coil has gone. Every apple and every banana still carries the wholesaler's barcode. In front of them stands a note: 'Do not eat. Not neutralised. – Purchasing'. Nobody takes anything.",
        opts: [
            {
                t: "Peel off the barcodes",
                m: 10, l: -5, a: 10, b: 0,
                r: "You peel off sticker after sticker, some only in shreds, and stick them on Purchasing's note until it can no longer be read. Ten minutes later the bowl is half empty.",
                d: ["The barcodes are off", "Nobody took any of the new fruit because it still had barcodes on it. I peeled them off and stuck them on Purchasing's note. Ten minutes later half the bowl had gone."]
            },
            {
                t: "Put the fruit on the orgone accumulator",
                req: "orgone_accumulator",
                m: 5, l: -5, a: -10, b: 0,
                r: "You lay the fruit on your tray for a moment, barcodes facing up, and then back in the bowl. Next to it you stick a note of your own: 'Neutralised. – IT'. The first banana is gone before the tray is back in your backpack.",
                d: ["Neutralised, IT", "Since the tray has been with me nobody dares touch the fruit. I put it on the tray for a moment and wrote a note: 'Neutralised. IT'. The first banana went at once."]
            },
            {
                t: "Bite into it, barcode and all, and hold eye contact",
                m: 5, l: 0, a: -15, b: 5,
                r: "You take an apple, sticker facing out, and bite into it while a man from Purchasing watches you through the glass door. You chew slowly. He leaves first.",
                d: ["Sticker and all", "Ate an apple with its barcode on, although Purchasing advises against it. The man from Purchasing watched through the glass door. He left first. The sticker was on the roof of my mouth afterwards."]
            }
        ]
    },
    {
        id: "cof_orgone_aura",
        title: "Feedback Without the Round",
        reqStory: "orgone_desk",
        text: "Agile Coach Torben steps up beside you at the coffee machine. 'I was at your desk earlier. Something is different there.' He tilts his head and studies you. 'Your aura is considerably less grey today.'",
        opts: [
            {
                t: "'That is the orgone accumulator under my monitor.'",
                m: 15, l: 0, a: 10, b: 0,
                r: "Torben's eyes go wide. 'Is there a version for teams?' Before you can answer, he has put you down for the next retro. Topic: energy work in the workplace.",
                d: ["Is there a version for teams?", "Torben finds my aura less grey. I told him about the orgone accumulator under my monitor. Now I am on the programme for the next retro, on the subject of energy work."]
            },
            {
                t: "'I simply slept well.'",
                m: 5, l: 0, a: -10, b: 0,
                r: "'Sleep is a form of work too', says Torben earnestly, and writes it down. By the afternoon it is the status line on his profile.",
                d: ["Sleep is work too", "My aura is better today, said Torben. I slept well, I said. He wrote that down. It is on his profile now as a guiding principle, without me."]
            },
            {
                t: "'Thanks. I am working on it.'",
                m: 5, l: 0, a: -5, b: -5,
                r: "Torben beams. 'That is exactly the attitude I shall mention to Dr Wichtig later.' Then, more quietly: 'Let us talk about it, really openly. Not today. But soon.'",
                d: ["Less grey", "Torben studied my aura for a long time at the coffee machine. I am working on it, I said. He wants to mention it to Dr Wichtig and to talk to me really openly soon. Soon."]
            }
        ]
    },
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "cof_satz_1",
        char: "Gabi",
        title: "Gabi Reads the Grounds",
        text: "The kitchenette smells of cardamom. Gabi has brought a little copper pot from home and is pouring mocha into cups without handles. Three already stand upside down on their saucers. 'From my gran,' she says. 'She could read in the grounds when the coal was coming.' She pushes a full cup towards you. On the windowsill stands Dr Wichtig's, half drunk.",
        opts: [
            {
                t: "Drink up and have your cup read",
                next: "path_satz_eigen",
                rep: { "Gabi": 5 },
                m: 10, l: 10, a: -10, b: 0,
                r: "The mocha is strong enough to stand a spoon in. Gabi tips your cup over, waits, turns it three times and looks into it for a long while. 'Something heavy is coming from above,' she says at last. 'But it is not for you.' That is all it says. She wipes the saucer as if surgery hours were over.",
                d: ["Something heavy from above", "Gabi read my coffee grounds, with her gran's little pot. Something heavy is coming from above, and it is not for me. I looked up at the ceiling twice afterwards. The tile above my desk hangs the way it always does."]
            },
            {
                t: "Bring her Dr Wichtig's cup",
                next: "path_satz_chef",
                rep: { "Gabi": 2 },
                m: 5, l: 0, a: -10, b: 5,
                r: "You carry the boss's cup to the counter like a lab result. Gabi hesitates for exactly as long as decency demands, then turns it over. 'A man in a tie loses something he has never used.' She sets the cup down very straight. 'You did not get that from me.'",
                d: ["The boss's cup", "Dr Wichtig had left his mocha half drunk. I took Gabi the cup, and she looked into it: a man in a tie loses something he has never used. We both looked at the door. Nobody came."]
            },
            {
                t: "'Give it here. I will read yours.'",
                next: "path_satz_gabi",
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -5, b: 0,
                r: "You take Gabi's cup, screw up one eye and say the first thing that sounds like fate: 'You will get post. From far away. With feathers.' Gabi goes quiet. 'Feathers,' she repeats, and writes it on a slip of paper. By the time you are back at your desk, three departments know.",
                d: ["Post with feathers", "I read Gabi's fortune from her own cup and made something up: post from far away, with feathers. She wrote it down and stuck the note to her screen. In the grounds there was a stain that looked like a stain."]
            },
            {
                t: "Drink up and wash the cup",
                next: "path_satz_gespuelt",
                rep: { "Gabi": -2 },
                m: 2, l: -5, a: 0, b: 0,
                r: "You drink up, rinse the cup and hang it on its hook. Gabi watches you the way one watches somebody burn a letter unread. 'You do not wash that off, Miller. Now nobody knows.' Ms Elster is standing in the doorway and nods to you, for the first time this quarter.",
                d: ["Washed up", "Gabi has taken to reading coffee grounds. I drank my mocha and rinsed the cup before she could look into it. She was hurt. Ms Elster stood in the doorway and nodded to me, briefly, with her chin."]
            }
        ]
    },
    {
        id: "cof_satz_2d",
        char: "Frau Elster",
        title: "The Sensible Ones",
        reqStory: "path_satz_gespuelt",
        due: true,
        text: "Ms Elster waits at the machine until the two of you are alone. 'Mr Miller. You washed your cup. I saw it.' She speaks quietly, as if about a receipt that must not exist. 'In Accounts nothing is booked before lunch any more, because Ms Sonntag's cup wished it so. You and I are the last people with any sense in this building. Talk to Gabi.'",
        opts: [
            {
                t: "'What did your own cup say, actually?'",
                rep: { "Frau Elster": -2 },
                m: 5, l: 0, a: -5, b: -5,
                r: "Ms Elster does not blush; she is not able to. But she looks towards the window. 'An audit,' she says after a while. 'Unannounced.' Since then she has rechecked three years of travel expenses. She takes her tea, and at the door she straightens her blazer as if somebody were already standing outside.",
                d: ["Unannounced", "Ms Elster wanted me to talk Gabi out of reading coffee grounds. I asked what her own cup had said. An audit, unannounced. She has been rechecking old travel expenses ever since. Three years of them lie on her desk, lined up with a ruler."]
            },
            {
                t: "Talk Gabi out of the little pot",
                rep: { "Frau Elster": 10, "Gabi": -5 },
                m: 10, l: -5, a: 10, b: 0,
                r: "Gabi listens to you, one hand on the pot. 'Accounts sent you.' It is not a question. She wraps it in a tea towel and puts the tea towel in the bottom drawer. Ms Elster books an invoice before lunch, with her door open. From now on Gabi hands you your post through the slot.",
                d: ["Through the slot", "Ms Elster asked me to talk Gabi out of reading coffee grounds, because Accounts now only books by the cup. I did. The little pot is in Gabi's bottom drawer now, in a tea towel. My post came through the slot."]
            },
            {
                t: "'I would not book anything today either.'",
                rep: { "Frau Elster": -5 },
                m: 2, l: 10, a: -15, b: 5,
                r: "You say it gravely, looking into your mug. Ms Elster studies you like an expenses claim with a tip on it. 'You as well,' is all she says. Accounts stays closed until the evening, on account of signs. Your order for the new power supplies lies on top of the pile there. It lies well.",
                d: ["Closed on account of signs", "Ms Elster took me for the last sensible person, because I had washed Gabi's mocha cup. I told her I would not book anything today either. She looked at me for a long time. There is a note on the door of Accounts now, giving no reason."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "cof_schatten_1",
        title: "The Shadow",
        text: "At the machine stands a man in your shirt. The same check, the same biro in the breast pocket, even the coffee stain is in the right place. His name badge reads 'Millar, IT (external)'. He reaches for your mug on its hook, stops and hangs it back. 'Forgive me. Habit.' He smiles the way you smile when Markus explains something. 'I am only tagging along today. Shadowing. Just carry on as if I were not here.'",
        opts: [
            {
                t: "'Who ordered you?'",
                next: "path_schatten_auftrag",
                m: 5, l: 0, a: 10, b: -5,
                r: "'The management,' says Millar pleasantly. 'Project Redundancy.' He lets the word stand for a moment and then takes the paper cup you would have taken too. 'It is not about you. It is about the function.' He notes something on his clipboard. You can only read the heading. It is your name.",
                d: ["Project Redundancy", "At the coffee machine stood a man in my shirt, Millar, external. I asked who had ordered him. The management, Project Redundancy. It is not about me, only about the function. My name is at the top of his clipboard."]
            },
            {
                t: "Show him how things really run here",
                next: "path_schatten_lehrling",
                m: 25, l: -10, a: 0, b: 0,
                r: "You show him everything. The nudge with the hip without which the machine draws no water. Which switch is only still running out of spite. Where the documentation is kept that does not exist. Millar takes notes, in block capitals, and asks the questions you stopped asking years ago. In the end he has four pages. You never had one.",
                d: ["Four pages", "An external called Millar is following me about today, in the same shirt as mine. I showed him everything, including the nudge with the hip at the coffee machine. He wrote four pages. He added a small drawing to the nudge."]
            },
            {
                t: "Carry on as if he were not there",
                next: "path_schatten_luft",
                m: 2, l: 5, a: -10, b: 0,
                r: "You take him at his word. You fetch your coffee as if nobody were standing there and walk past him as past a pillar. Millar nods approvingly and follows you at a distance of two paces. When you stop, he stops. In the glass of the server room the two of you are reflected, and only one of you is drinking.",
                d: ["Two paces behind", "Today an external called Millar walked behind me, shadowing. I was to carry on as if he were not there, and I did. He kept two paces behind. In the lift he stood behind me and pressed the same button, after me."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "kapsel" (no best answer, lint-data 12g)
    {
        id: "cof_kapsel_2a",
        char: "Egon",
        title: "To Me. Not to You Lot.",
        reqStory: "path_kapsel_offen",
        due: true,
        text: "Egon is standing at the machine, stirring a coffee with nothing in it that needs stirring. 'You opened it.' He does not look at you. 'That solder was mine. It holds for thirty years if nobody goes levering at it.' He holds out his hand, palm up. 'The envelope. It is addressed to me.'",
        opts: [
            {
                t: "'First you tell me what is on the floppy disk.'",
                rep: { "Egon": -2 },
                m: 10, l: 5, a: -10, b: 0,
                r: "Egon snorts. 'A note for you lot, as a file. And a game. The old operator wrote it; you are a caretaker catching pigeons. It was indecently good.' He points the spoon at you. 'Now the envelope.' He gets it. The floppy disk you keep. You have no drive for it, but he does not need to know that.",
                d: ["Indecently good", "Egon wanted his envelope from the time capsule. I asked first what is on the floppy disk. A note for us and a game in which a caretaker catches pigeons. The floppy disk is in my drawer now. I do not have a drive."]
            },
            {
                t: "Give him the envelope unopened",
                rep: { "Egon": 10 },
                m: 5, l: 0, a: 5, b: 0,
                r: "Egon turns it over twice and tests the flap with his thumbnail. Then he tears it open, reads standing up, three lines, and puts the sheet in his breast pocket with the carpenter's pencils. 'It has not all come true,' he says. 'But the bit about the roof has.' He washes up your mug along with his.",
                d: ["The bit about the roof", "Egon wanted the envelope from the time capsule that he had written to himself. I handed it over unopened. He read it standing up, three lines. Not all of it has come true, but the bit about the roof has. He washed up my mug along with his."]
            },
            {
                t: "Open the envelope in front of him and read it out",
                rep: { "Egon": -10 },
                m: 5, l: 5, a: -10, b: 0,
                r: "'To me in thirty years,' you read. 'I hope you have not thrown the job in. They will tell you things about computers. Do not believe a word. And ask her to dance, at long last.' Egon takes the sheet out of your hand, unhurried. At the door he stops. 'Never did,' he says. Which of the sentences he means, he does not say.",
                d: ["Ask her to dance", "I opened Egon's letter to himself from the time capsule in front of him and read it out. He was not to believe the computer people and was to ask her to dance at long last. He took the sheet from me. 'Never did,' he said at the door."]
            }
        ]
    },
    // end of story "kapsel"
    // story of 8.2 "chor" (no best answer, lint-data 12g)
    {
        id: "cof_chor_2b",
        char: "Dr. Wichtig",
        title: "Something for the Heart",
        reqStory: "path_chor_bass",
        due: true,
        text: "Dr Wichtig catches you at the machine and lowers his voice, which in his case means he can still be understood in the corridor. 'Miller. I hear IT sings.' He has it from Gabi, and Gabi has it through the ventilation. 'At the party I need something for the heart. You and the caretaker. A duet. I shall announce you personally.'",
        opts: [
            {
                t: "'Egon does not sing in front of people.'",
                rep: { "Egon": 10 },
                m: 5, l: 0, a: 0, b: 10,
                r: "'Then you will sing alone,' says Dr Wichtig, and you notice too late where this is heading. You talk your way out of it with your voice breaking, with fire safety, with the servers. He lets you go, visibly disappointed. Later there is a thermos flask at your desk with Egon's initials in the lid. There is tea in it, and the tea is right.",
                d: ["Egon's thermos flask", "The boss wanted a duet from Egon and me at the party. I said Egon does not sing in front of people, and talked my own way out as well. He was disappointed. Later Egon's thermos flask stood at my desk, with tea in it. He said nothing about it."]
            },
            {
                t: "Agree",
                m: 5, l: 0, a: 10, b: -10,
                r: "'Wonderful.' He shakes your hand, for too long. A little later it is on the intranet, with a photograph of you that nobody should have kept. Egon learns of it from the notice. He comes into your office, lays a sheet of music on the keyboard and leaves again. On it, in pencil: 'You take the top line.'",
                d: ["You take the top line", "The boss has heard that I sing in the choir and wants a duet with Egon at the party. I agreed. It was on the intranet before Egon knew. He laid a sheet of music on my keyboard. I am singing the top line."]
            },
            {
                t: "Offer him the whole choir",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -5, b: -5,
                r: "'Boss, there are eight more.' Until now Dr Wichtig knew nothing of a choir. Now he has one. He wants to see it, he wants robes, he wants it to be called 'GlobalCorp Voices'. The surprise from Accounts is a surprise no longer. Ms Sonntag fails to greet you twice, and Ms Elster sends word that she does not book robes.",
                d: ["GlobalCorp Voices", "Instead of singing a duet with Egon, I gave the whole choir away to the boss. He wants robes and a name. The surprise is gone. Ms Sonntag did not greet me in the corridor, twice, the second time with an effort."]
            }
        ]
    },
    // end of story "chor"
    // story of 8.2 "ideen" (no best answer, lint-data 12g)
    {
        id: "cof_ideen_2b",
        char: "Chantal",
        title: "Thirty-Eight Are Missing",
        reqStory: "path_ideen_auswahl",
        due: true,
        text: "At the machine it goes quiet as you come in. Dr Wichtig has put 'the three ideas of the workforce' on the intranet. Chantal holds up her phone. 'Bicycle stands? My suggestion was a mood room. With beanbags.' Markus counts on his fingers. 'I put in four.' Even Kevin looks hurt. They all have the same thought, and it bears your name.",
        opts: [
            {
                t: "Take the envelope out of your jacket and read them out",
                m: 15, l: 10, a: -15, b: 5,
                r: "You read them out in turn, at the machine, taking parts. 'The coffee in room 3 tastes of hand' gets applause. The parking spaces are put to a vote. The balloon passes through every hand, and Markus signs it. When Dr Wichtig walks in, Kevin happens to be holding it up. Nobody drops it. That is the problem.",
                d: ["Taking parts", "The thirty-eight slips I had not passed on to the boss we read out at the coffee machine, in turn. Markus signed his balloon. Kevin was holding it up just as the boss walked in. He did not drop it."]
            },
            {
                t: "Admit that you sorted them out",
                rep: { "Chantal": -5, "Markus": -5, "Kevin": 5 },
                m: 10, l: -5, a: 10, b: -5,
                r: "'That was me.' Markus laughs briefly, without joy. Chantal says 'Wow' and does not mean it as praise. You explain the three piles. At 'insult' everybody wants to know which pile theirs was on, and you tell them. After that it is very quiet, until Kevin asks whether 'Help' was an insult too. That one was his.",
                d: ["That one was his", "At the coffee machine everybody wanted to know where their ideas had gone. I admitted that I had sorted them, and told each of them which pile theirs was on. Kevin asked whether 'Help' was an insult. The slip was his."]
            },
            {
                t: "'The boss did the choosing, not me.'",
                m: 2, l: 5, a: -5, b: 10,
                r: "They believe it at once, because they want to believe it. Chantal writes an email to Dr Wichtig where she stands, subject 'Mood room, please respond', Markus in copy. The boss reads it between two appointments. Then he does not ring Chantal. He rings you and asks which thirty-eight ideas he is supposed to have turned down.",
                d: ["Please respond", "At the coffee machine everybody was missing their ideas. I said the boss had done the choosing. Chantal wrote to him at once about her mood room. He rang me and asked which thirty-eight he is supposed to have turned down. I felt for the envelope in my jacket."]
            }
        ]
    },
    // end of story "ideen"
    // story of 8.2 "gruppe" (no best answer, lint-data 12g)
    {
        id: "cof_gruppe_2a",
        char: "Chantal",
        title: "More Than a Ticket",
        reqStory: "path_gruppe_humor",
        due: true,
        text: "On your hook in the kitchenette hangs a new mug. It is holographic pink. On it is your face, the one from your staff pass, and under it in joined-up writing: 'More than a ticket.' Chantal stands beside it, filming your reaction. 'I had twelve made; the copy shop can do that in half an hour. For the whole team. As a gesture.' Through the open door you see Kevin walk past. He is drinking out of you.",
        opts: [
            {
                t: "'What did that cost?'",
                rep: { "Chantal": -5, "Frau Elster": 5 },
                m: 5, l: 0, a: 5, b: -5,
                r: "'It is appreciation; it does not cost anything,' says Chantal. It cost 214 euros, cost centre IT, purpose 'hardware'. You find the entry and forward it to Ms Elster. She rebooks it, to Marketing, with an exclamation mark. Chantal deletes the video. The twelve mugs stay, and somebody has to wash them up.",
                d: ["Purpose: hardware", "Chantal ordered twelve pink mugs with my face on them, to make up for it, on cost centre IT. 214 euros. I passed the entry to Ms Elster; she rebooked it. The mugs are in the cupboard, all facing forwards."]
            },
            {
                t: "Drink from the mug",
                rep: { "Chantal": 10 },
                m: 2, l: 0, a: 0, b: 0,
                r: "You drink out of your own face. The coffee tastes as it always does, only now somebody is watching you do it. Chantal posts the video, title 'We see you'. Soon eleven more Millers are standing about the building, on desks, in the copier room, one as a pen pot at Ms Elster's. She has turned the face to the wall.",
                d: ["We see you", "To make up for it Chantal had mugs made with my face on them, twelve of them, pink. I drank from mine; she filmed. One stands at Ms Elster's as a pen pot, with the face to the wall. Kevin uses his for soup."]
            },
            {
                t: "Put one of them on Dr Wichtig's desk",
                m: 5, l: 5, a: -15, b: 5,
                r: "Handle to the right, the way he likes it. He finds it the same day. He looks at your face for a long time, and at the sentence under it, and then he rings Chantal: he wants one like that too. With his own. Two hundred of them, for the clients. Chantal is happy. The invoice goes to the cost centre that already carries the first twelve, which is to say yours.",
                d: ["Two hundred of them", "Chantal ordered mugs with my face on them. I put one on the boss's desk. Now he wants two hundred with his own, for the clients. The invoice is going to IT. My mug says 'More than a ticket'."]
            }
        ]
    },
    // end of story "gruppe"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "cof_mutter_2a",
        char: "Dr. Wichtig",
        title: "What Did She Say?",
        reqStory: "path_mutter_durch",
        due: true,
        text: "Dr Wichtig is standing at the machine as if he had been waiting for you. He does not otherwise wait for anybody. 'Miller.' He looks round and lowers his voice, really this time. 'The call earlier. Before you put it through.' He is stirring an espresso into which he has put no sugar. 'What did she tell you?'",
        opts: [
            {
                t: "'Poppet.'",
                m: 2, l: 5, a: -20, b: 10,
                r: "You say only the one word. The spoon stops dead in the cup. For a long time nothing happens. Then Dr Wichtig puts the espresso down, straightens his tie and leaves without a word. Until the evening you do not get a single email from him. It is the loveliest silence this building has ever produced. You do not trust it.",
                d: ["Not a single email", "At the coffee machine the boss wanted to know what his mother had told me before I put her through. I said 'Poppet', nothing else. He left. Since then no email has come from him. I checked twice whether the server is running."]
            },
            {
                t: "'Only the thing about the jacket.'",
                m: 5, l: 0, a: -5, b: 0,
                r: "Dr Wichtig shuts his eyes for a moment. 'The jacket.' He nods as if that were still the better case. 'It has been too small for me since my confirmation, Miller. She hangs it up there again every year all the same.' He pats you on the shoulder, twice, like an accomplice. In the conference room they now say 'Poppet' as soon as he has shut the door behind him. Nobody has told him that yet.",
                d: ["Since his confirmation", "The boss wanted to know what his mother had told me on the phone. Only the thing about the jacket, I said. It has been too small for him since his confirmation. He patted me on the shoulder. In the conference room they call him Poppet now when he is outside."]
            },
            {
                t: "'That she is proud of you.'",
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: 5, a: 10, b: -10,
                r: "She did not say that. But Dr Wichtig puts the espresso down and looks out of the window, where there is nothing to see. 'Did she.' He clears his throat. Then he tells you about his first company, in the cellar, at eight, for half an hour and without a break. You now know the letterhead. His sister's notice of dismissal he has kept. It hangs in his office among the certificates, and he wants to show it to you.",
                d: ["The letterhead", "The boss wanted to know what his mother had told me. I said she is proud of him. She had not said that. He told me for half an hour about his first company, in the cellar, at eight. His sister's notice of dismissal hangs framed in his office."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "fehler" (no best answer, lint-data 12g)
    {
        id: "cof_fehler_2a",
        char: "Markus",
        title: "Line Fourteen",
        reqStory: "path_fehler_weg",
        due: true,
        text: "Markus is leaning against the machine and lets you get your coffee first. He never does that otherwise. 'Miller,' he says then, very pleasantly. 'I got an interesting email today. Afterwards it was gone. But I am a fast reader.' He sips. 'Line fourteen. That is you. I will say only this much: in your place I would have asked long ago.'",
        opts: [
            {
                t: "'And what does it say in line nine?'",
                m: 5, l: 0, a: -10, b: 5,
                r: "Markus stops sipping. 'Why nine.' You never opened the list, but heads of sales are always somewhere around nine. He goes a shade paler. 'The basic salary is only half the truth; you know that.' 'Of course,' you say. You both drink up in silence. Neither of you ever raises it again. On the way out Markus holds the door for you.",
                d: ["Line nine", "Markus read the payroll list before I could delete it, and knows my line. I asked what it says in line nine. I never had the list open, but he went pale. We drank up in silence. He held the door for me."]
            },
            {
                t: "'What does it say in line thirteen?'",
                m: 5, l: 5, a: 10, b: -5,
                r: "Markus grins. 'Thirteen is Egon.' He lets that sink in. 'With a hardship allowance. For the roof.' He says no more; he has some decency, after all. You drink up your coffee and do the sums. Egon comes in, takes a mug and asks why you are looking at him like that. You say it is nothing. For the rest of the day you work as if somebody were keeping count.",
                d: ["For the roof", "Markus knows the payroll list I deleted; he had already read it. I wanted to know what stands above my line. Egon, with a hardship allowance for the roof. Shortly afterwards Egon came into the kitchen. For the first time I looked at his shoes."]
            },
            {
                t: "Offer him something for his silence",
                rem: "chocolate",
                rep: { "Markus": 5, "Frau Elster": 5 },
                m: 5, l: -5, a: 5, b: -10,
                r: "You lay a bar of chocolate on the worktop. Markus regards it like an offer below list price. 'Miller. I am Sales. I know what information is worth.' He takes it all the same. 'That is the deposit.' By the evening he has told nobody anything. You know that from Gabi, and Gabi would know. He now greets you with a small nod that is new.",
                d: ["The deposit", "Markus had read the payroll list before I could pull it out of his mailbox. I laid a bar of chocolate down for his silence. That is the deposit, he said, and pocketed it. According to Gabi he kept quiet until the evening."]
            }
        ]
    },
    // end of story "fehler"
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "cof_tipp_2c",
        char: "Markus",
        title: "A Hundred and Forty",
        reqStory: "path_tipp_weg",
        due: true,
        text: "In front of the coffee machine there is a queue, but not for coffee. They are waiting for you. 'I had ten in,' says the first. 'I had twenty,' says Chantal. Markus no longer has his list; you have it, but he has a good memory for sums. You add up as they talk. There are eighty-five euros in the envelope. The claims now stand at a hundred and forty.",
        opts: [
            {
                t: "Put it all in the coffee kitty",
                m: 5, l: 5, a: -10, b: 5,
                r: "You hold up the envelope so that everybody can see it, and stuff the notes into the piggy bank beside the machine. It takes a while; the pig is built for coins. 'From today, beans instead of powder,' you say. The protest is brief; nobody here has ever won against better coffee. Markus works out that he has to drink nineteen cups to get back to nil. He starts at once.",
                d: ["Nineteen cups", "Everybody wanted their stake back from the sweepstake, a hundred and forty euros between them. There were eighty-five in the envelope. I put it all in the coffee kitty's piggy bank, note by note. Markus has to drink nineteen cups to get back to nil. He was on his third when I left."]
            },
            {
                t: "Pay out according to the list",
                rep: { "Chantal": -5 },
                m: 20, l: -10, a: 10, b: 0,
                r: "You take out the list and pay out, name by name, against signature. The list says eighty-five, and at eighty-five it stops. Chantal gets five instead of twenty and wants to see the list. She sees it. Her five is there, with a heart. She says the heart is forged. Markus vouches for the heart. It takes twenty minutes, and afterwards you have no coffee.",
                d: ["The heart is genuine", "At the coffee machine everybody wanted their money back from the sweepstake, more than was ever in it. I paid out according to the list, against signature. Chantal got five euros instead of twenty. The heart beside her name is forged, she says. Markus vouched for the heart."]
            },
            {
                t: "Hand the envelope over to Ms Elster",
                rep: { "Frau Elster": 5 },
                m: 10, l: 5, a: -5, b: -5,
                r: "Ms Elster takes the envelope with two fingers. She counts twice, issues a receipt and books the amount as 'lost property, origin unknown'. Anybody who wants their money back now needs an application, proof of the stake and a signature from Markus. Markus signs nothing. The money is in the Accounts safe, and nothing has ever come back out of that.",
                d: ["Lost property", "Everybody wanted their stake back from the sweepstake. I gave the envelope to Ms Elster. She counted twice and booked it as lost property. Anybody who wants their money needs proof and Markus's signature. Markus signs nothing. The money is in the safe."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "cof_angebot_2b",
        char: "Dr. Wichtig",
        title: "Our Greatest Talent",
        reqStory: "path_angebot_bleib",
        due: true,
        text: "Dr Wichtig comes into the kitchen, which he only does when he wants something. 'Miller. I hear the competition is reaching for our greatest talent.' He means Kevin. He says it without hesitating. 'We are keeping him. Make him a counter-offer. A generous one. A signal.' He raps on the worktop. 'Out of your budget, naturally. The company can do nothing there.'",
        opts: [
            {
                t: "Give up your own second monitor to Kevin",
                rep: { "Kevin": 10 },
                m: 10, l: -5, a: 10, b: -5,
                r: "You unscrew it and carry it across. Kevin watches you connect it and says nothing for a long time. 'That is yours,' he says then. 'Not any more.' He stays. He writes his refusal to NetzWerk Nord on two screens. You have read your log files on one ever since, with your nose to the glass, and Dr Wichtig praises your modesty in passing.",
                d: ["Nose to the glass", "The boss wanted me to make Kevin a counter-offer, out of my budget. I gave him my second monitor. He is staying. He wrote his refusal to the competition on two screens. I read my logs on one now. The boss praised my modesty."]
            },
            {
                t: "Give him a title",
                m: 5, l: 5, a: -10, b: 0,
                r: "'Junior Infrastructure Specialist,' you say. It costs nothing and fits on a name badge. Kevin is overwhelmed. He changes his signature, his profile picture and the way he opens doors. He turns NetzWerk Nord down; he has 'developed internally'. Under the next ticket that comes in he writes: 'Not within my remit.'",
                d: ["Not within my remit", "So that Kevin does not go to the competition, I gave him a title: Junior Infrastructure Specialist. He turned them down and changed his signature. Under the next ticket he wrote that it is not within his remit. It was the printer."]
            },
            {
                t: "'Boss, Kevin deleted the printer.'",
                m: 5, l: 0, a: -15, b: 5,
                r: "Dr Wichtig listens to the whole list. The printer. The label on the emergency stop. The backup that has been called 'Kevin_final_2' ever since. He nods at every item. 'Initiative,' he says at the end. 'Exactly what I mean.' He makes Kevin an offer himself, over your head: a place on the leadership programme for young talent. He will chair the first session personally. Subject: 'How to lead IT'.",
                d: ["Initiative", "The boss takes Kevin for our greatest talent and wanted a counter-offer out of my budget. I listed everything Kevin has deleted so far. 'Initiative,' said the boss. Kevin is now on the leadership programme for young talent. The subject of the first session is me."]
            }
        ]
    },
    // end of story "angebot"
];
