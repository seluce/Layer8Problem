// i18n-status: translated
//
// 1,786 text fields, 1,777 translated. Nine are deliberately identical, and all
// nine are `title` values that are already English in the German source:
//
//   "The Wolf of Server Room", "Winter Wonderland", "Heise Online News",
//   "Content is King", "Viral", "Port 23", "Port 24", "Autoplay", "Rack 7"
//
// "Viral" and "Autoplay" are the same word in both languages; "Port 23/24" and
// "Rack 7" are identifiers (GLOSSAR §1, digit stays, word is translated - and
// here the word is already English); "Heise Online News" is a brand name (§3).
//
// Only "The Wolf of Server Room" clears lint-parity's four-word threshold, so
// the pool reports 1 there and not 0. The broken English is the joke - it is
// the German source's own Scorsese pun and is left exactly as it stands.
//
// Two things in here are load-bearing and must never drift (GLOSSAR §2, §1):
// srv_label_fail carries 'BLUE heats (Warm)' and 'RED cools (Cold)' - the
// pairing makes the later choice in call_climate_emergency solvable, and
// nothing reports it if it is swapped. srv_alarm_stuck_1 uses 4711 as an ALARM
// code, while call_elster_excel_2a and the mails use it as a TICKET number:
// two different jokes, deliberately not unified. 0000 is the basement code.
//
// srv_dat_archiv, srv_kevin_eigenbau, srv_egon_foehn and srv_wlp_1 share their
// wording with already-English events in data_calls.js across silent links that
// carry no reqStory of their own: floppy images and the milling machine, the
// operating system of unclear origin, the hairdried switch, the takeaway smell.
export const server = [

    {
        id: "srv_lore_1",
        title: "The Forgotten Filing Cabinet",
        text: "Behind the mainframe stands a dusty cabinet marked 'CONFIDENTIAL'. It is slightly ajar. On top of it lies a roll of packing material.",
        opts: [
            { 
                t: "Rummage through the files", 
                loot: "secret_list", 
                next: "path_lore_list", 
                m: 20, l: 5, a: 0, b: 5, 
                r: "You dig through dusty invoices until you find it: HR's 'Blacklist'. That is pure dynamite. You pocket it, quickly.",
                d: ["The cabinet behind the mainframe", "There is a cabinet behind the mainframe marked 'CONFIDENTIAL', and it was open. Under the invoices lay a list from HR with names and remarks. Mine says 'probably reads along'. I pocketed it."] 
            },
            { 
                t: "Take the bubble wrap", 
                loot: "bubble_wrap", 
                next: "path_lore_bubble", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You go for the simple pleasure. The wrap goes into your bag. Plastic is worth more than knowledge today.",
                d: ["Files or bubble wrap", "The old filing cabinet in the server room was open, full of confidential things. On top lay a roll of bubble wrap. I took the bubble wrap. It was eleven pops to the lift."] 
            },
            { 
                t: "Touch nothing and leave", 
                next: "path_lore_ignore", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You let the ghosts of the past lie. Some doors are better left shut.",
                d: ["Not touched", "In the server room there is a cabinet marked 'CONFIDENTIAL', with its door ajar. I did not look inside. On my way out I pushed it shut with my foot, and it came open again."] 
            }
        ]
    },
    {
        id: "srv_lore_2a",
        title: "Internal Investigation",
        reqStory: "path_lore_list",
        text: "You hear heavy footsteps in the corridor. It is 'the Cleaner' from HR. He is looking for leaks. The 'Blacklist' in your bag suddenly weighs a ton.",
        opts: [
            { 
                t: "Hand the list back", 
                rem: "secret_list",
                m: 5, l: 0, a: -5, b: 0, 
                r: "You head him off. 'Found this. It was just lying about.' He takes it without a word, nods to you and goes. No evidence, no trouble.",
                d: ["It was just lying about", "The Cleaner from HR came down the aisle, and I had his blacklist in my bag. It was just lying about, I said, and handed it over. He nodded. He also looked at the other bag."] 
            },
            { 
                t: "Create a diversion with the fire extinguisher", 
                req: "fire_ext",
                m: 5, l: 0, a: -5, b: 5, 
                r: "One short blast of CO2 makes fog and confusion. 'Fire alarm? I am off!' he shouts, and runs. Chaos is your friend.",
                d: ["One blast of CO2", "Because HR had sent somebody to look for their list, I squeezed the fire extinguisher in the corridor. It went very white. 'Fire alarm? I am off!' You could hear him for another two floors. The list is a little damp."] 
            },
            { 
                t: "Hide in the cable duct", 
                m: 15, l: -5, a: 15, b: -5, 
                r: "You squeeze in between dusty bundles of cable. He walks past, sniffs the air for a moment, then disappears again. Your heart is hammering.",
                d: ["In the cable duct", "Stood among the cables and did not breathe while the man from HR walked past. He was after the list I had taken {since}. He sniffed for a moment. Afterwards my belt was caught on a bundle of Cat 5."] 
            }
        ]
    },
    {
        id: "srv_lore_2b",
        title: "Bag Search",
        reqStory: "path_lore_bubble",
        text: "The 'Cleaner' from HR heads you off in the corridor. 'Routine search. We are looking for stolen company property. Empty your pockets!' He stares at your bulging trouser pocket.",
        opts: [
            { 
                t: "Show your pockets willingly", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "He finds... bubble wrap. He wrinkles his nose. 'Only rubbish? You have no ambition at all.' He leaves you standing there, wrap and all.",
                d: ["Only rubbish?", "Pockets out in the corridor, the Cleaner from HR was looking for stolen property. I had bubble wrap. Had I no ambition at all, he asked. One of the bubbles went off, and we both jumped."] 
            },
            { 
                t: "Refuse, outraged", 
                m: 2, l: 0, a: 10, b: 5, 
                r: "'That is a breach of my rights!' He writes your name down on a list, but as he can prove nothing, he moves off.",
                d: ["Search refused", "The man from HR wanted to look in my pockets, and I refused, using the word 'rights'. He wrote my name down. There was only bubble wrap in them. He does not know that now, and it is keeping him busy."] 
            },
            { 
                t: "Offer the doughnut as a bribe", 
                rem: "donut",
                m: 2, l: 5, a: -10, b: -5, 
                r: "He stares at the stale doughnut. His stomach rumbles. 'Very well. One-off exception.' He takes the doughnut and disappears, chewing.",
                d: ["One-off exception", "Showed the Cleaner from HR a doughnut instead of my pockets. It was not from today. His stomach rumbled, we both heard it. 'One-off exception.' He was still chewing as he turned the corner."] 
            }
        ]
    },
    {
        id: "srv_sleep_1",
        title: "The Cardboard Store",
        text: "Behind the racks old server packaging is stacked to the ceiling. Strictly speaking you ought to take it out to the waste paper. But arranged cleverly it makes a cave nobody can see into...",
        opts: [
            { 
                t: "Build a secret fortress", 
                next: "path_sleep_fort", 
                m: 60, l: 35, a: -10, b: 10, 
                r: "You build yourself a snug nest behind the cardboard wall. Nobody can see you in here. You have a nap and leave the structure standing for 'future emergencies'.",
                d: ["A cave made of boxes", "Built a fortress out of server boxes behind the racks, with a roof. I slept in it. From the inside it says 'This way up' everywhere, in four languages. I left it standing."] 
            },
            { 
                t: "Get rid of it all straight away", 
                next: "path_sleep_trash", 
                m: 30, l: -10, a: 5, b: 0, 
                r: "You lug the boxes out to the skip. It is dull and you sweat, and the server room is properly empty again afterwards.",
                d: ["Out to the skip", "Carried all the old server boxes out to the waste paper, nine trips, and trod each one flat. There is an aisle behind the racks now. I never knew. On the wall hangs a calendar from 2009."] 
            },
            { 
                t: "Stick a 'RETURN' label on it", 
                next: "path_sleep_label", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "You stick notes on the piles at random. Now it looks like an important matter. A problem for your future self.",
                d: ["RETURN", "I stuck notes saying 'RETURN' on the pile of old boxes in the server room. Now it looks like a procedure. Kevin came past and added his empty can."] 
            }
        ]
    },
    {
        id: "srv_sleep_2a",
        title: "The Fortress Commander",
		char: "Kevin",
        reqStory: "path_sleep_fort",
        text: "Kevin is standing in front of your cardboard fortress. He has put up a password sign: 'Cool People Only'. 'Hey, boss! Nice den. I laid some Wi-Fi cable in there.'",
        opts: [
            { 
                t: "Praise him", 
                rep: { "Kevin": 5 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Good work, soldier.' You spend 10 minutes with him on fortress architecture. Productivity is on the floor, morale is up.",
                d: ["Cool People Only", "Kevin has found my cardboard fortress and put a sign on it. He has laid a cable, too. 'Good work, soldier,' I said, and then for ten minutes it was about a second storey."] 
            },
            { 
                t: "Tear the fortress down", 
                rep: { "Kevin": -10 },
                m: 15, l: -5, a: 5, b: 0,
                r: "You panic that the boss will see it. You kick the boxes over. Kevin very nearly cries. 'My castle...'",
                d: ["My castle", "Kicked down the fortress I had built out of boxes {since}, the boss might have seen it. Kevin stood there. He had painted a sign. 'My castle,' he said, and my foot was still in his window."] 
            }
        ]
    },
    {
        id: "srv_sleep_2b",
		char: "Dr. Wichtig",
        title: "Praise from the Boss",
        reqStory: "path_sleep_trash",
        text: "The boss walks down the empty, tidy aisle where the boxes used to be. He nods, satisfied. 'Some order in here at last. Miller, that was exemplary.'",
        opts: [
            { 
                t: "Nod modestly", 
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "You say nothing and enjoy the rare moment of recognition. Your standing in the firm has risen.",
                d: ["Some order at last", "The boss saw the empty aisle in the server room and called me exemplary. I nodded. He walked up and down it twice. The second time he ran his hand along the wall."] 
            },
            { 
                t: "Ask for a pay rise", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 5, 
                r: "'Over the boxes? Do not push it.' The mood turns again at once. Greed eats the brain.",
                d: ["Over the boxes?", "Praise from the boss for the tidy aisle, and I asked for a pay rise. 'Over the boxes?' Then he looked again, properly, and picked up a paper clip that was lying there."] 
            }
        ]
    },
    {
        id: "srv_sleep_2c",
        title: "The Logistics Error",
        reqStory: "path_sleep_label",
        text: "A courier stands before your 'Return' boxes, thoroughly baffled. 'I am supposed to collect these? But the delivery note says 2018... and why are they empty?'",
        opts: [
            { 
                t: "Talk him into taking them", 
                m: 10, l: 5, a: -5, b: 10, 
                r: "You talk at him until he loads them up in irritation. 'Not my problem.' Gone is gone.",
                d: ["Delivery note from 2018", "A courier stood in front of the empty boxes I had labelled 'RETURN' {since}. I talked until he took them. 'Not my problem.' Where they are off to now, neither of us knows."] 
            },
            { 
                t: "Tell the truth", 
                m: 30, l: -10, a: 5, b: -5, 
                r: "'All right, I was just too lazy.' You have to help him carry the lot out to the skip while he swears at you.",
                d: ["Just too lazy", "Explained to a courier why empty boxes say 'RETURN'. I had been too lazy. He swore, on every single stair, and carried the other end all the same. At the skip he offered me a chewing gum."] 
            }
        ]
    },
    {
        id: "srv_tool_1",
        title: "The External Engineer",
        text: "An outside contractor has left his tool case open in the server room. He has gone for a cigarette. A high-quality screwdriver glints at you.",
        opts: [
            { 
                t: "Sort out the chaos in the case", 
                next: "path_tool_sort", 
                m: 15, l: -5, a: -10, b: 0, 
                r: "You cannot look at the mess. You sort bits, pliers and cable ties by size. Deeply satisfying.",
                d: ["By size", "The case of that outside engineer stood open in the server room, and I tidied it. Bits, pliers, cable ties, everything by size. He was out smoking. Under the bits lay a milk tooth, I put it with the small ones."] 
            },
            { 
                t: "Shut the lid and wait", 
                next: "path_tool_wait", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "You close the case so that nobody else gets any ideas. Today you are the guardian of property.",
                d: ["Lid shut", "An engineer had left his tool case open in the server room, and I shut the lid. Then I stood next to it. Kevin asked what was in it, and I said 'nothing for you'."] 
            },
            { 
                t: "Pocket the tool", 
                loot: "screw", 
                next: "path_tool_theft", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Mine. Tools always come in handy. You leave the rest lying there, casually.",
                d: ["A good screwdriver", "I took the screwdriver out of an engineer's case while he was smoking. A very good one. It turns in your pocket when you walk. I pushed the rest about a little so that the gap does not show."] 
            }
        ]
    },
    {
        id: "srv_tool_2a",
        title: "Missing Persons Report",
        reqStory: "path_tool_theft",
        text: "The engineer comes back and rummages frantically in his case. 'Where is my Wera driver?! It was right here! That thing costs €40!' He stares at you.",
        opts: [
            { 
                t: "'It was on the floor.'", 
                rem: "screw", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "'Oh, that one I... er... secured.' You hand it back through gritted teeth. The engineer snatches it out of your hand. Your conscience is clean, your pockets are empty.",
                d: ["Secured", "The engineer was looking for his screwdriver, and I had it. I had secured it, I said. Forty euros. He held it up to the light first and then put it in his breast pocket, handle down."] 
            },
            { 
                t: "Lie stone-faced: 'No idea.'", 
                m: 2, l: 0, a: -5, b: 15, 
                r: "You shrug. 'Maybe the cleaners took it?' He swears and kicks the rack. He does not quite believe you, and he cannot prove a thing.",
                d: ["The cleaners, maybe?", "'Where is my Wera driver?!' No idea, I told the engineer, maybe the cleaners. He kicked the rack. The driver was in my back pocket. For half an hour I did not turn round."] 
            },
            { 
                t: "Blame Kevin", 
                m: 5, l: 5, a: -10, b: -5, 
                r: "'The apprentice was in here earlier...' The engineer goes red. 'I will kill the little...' He storms out. It gnaws at you for a moment. Then you remember the tool was free.",
                d: ["The apprentice was in here", "The engineer missed the screwdriver I had taken {since}, and I mentioned Kevin. He stormed out. Later Kevin came in and asked why a strange man wanted to see his pockets. All he had in there was jelly babies."] 
            }
        ]
    },
    {
        id: "srv_tool_2b",
        title: "The Genius Masters the Chaos",
        reqStory: "path_tool_sort",
        text: "The engineer comes back, looks into the perfectly sorted case and goes pale. 'Who... who has been at this? I cannot find ANYTHING any more! My system is built on heap logic!'",
        opts: [
            { 
                t: "'You are welcome.'", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Welcome?! It will take me hours to get that back into a mess!' He rings his boss to complain about 'internal sabotage'.",
                d: ["You are welcome", "Sorted the engineer's case, and he cannot find a thing any more. His system is based on heaps. You are welcome, I said. He rang his boss and used the word 'sabotage', looking for the tweezers all the while."] 
            },
            { 
                t: "Lecture him on efficiency", 
                m: 20, l: -10, a: 5, b: 5, 
                r: "You explain the 5S system to him. He is not listening at all, he just angrily throws the lot back into one heap. Pearls before swine.",
                d: ["The 5S system", "Explained the 5S system to the engineer after I had tidied his case. At 'sort' he threw the bits back on the heap. At 'standardise', the pliers. I got no further."] 
            },
            { 
                t: "Leave without a word", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "You leave the barbarian to his misery. Some people simply do not want saving.",
                d: ["Heap logic", "An engineer stood pale in front of his case, {since} I had sorted it by size. He cannot find anything. I left without a word. Through the door I heard a clatter, he was emptying it out."] 
            }
        ]
    },
    {
        id: "srv_tool_2c",
        title: "Search Party",
        reqStory: "path_tool_wait",
        text: "The engineer comes back and seems desperate. 'Damn it, I cannot find my crimping tool. I have to be finished in 10 minutes or there is a penalty clause.'",
        opts: [
            { 
                t: "Help him look", 
                loot: "energy", 
                m: 15, l: -10, a: 5, b: -5, 
                r: "The two of you crawl under the raised floor. You find the tool. 'Cheers, mate! Here, have this.' He tosses you an energy drink.",
                d: ["Under the raised floor", "Crawled about under the raised floor with a strange engineer until we had his crimping tool. He tossed me an energy drink. There is a shoe down there as well, just the one, size nine."] 
            },
            { 
                t: "Laugh at him", 
                m: 2, l: 5, a: -10, b: 5, 
                r: "'Professional at work, is it?' He gives you the finger. Your mood improves. Your list of friends does not.",
                d: ["Professional at work", "Laughed at the engineer who could not find his crimping tool, he had ten minutes left. The middle finger had a plaster on the tip. He did find it then, in his other hand."] 
            },
            { 
                t: "Give him the cable ties", 
                rem: "zip_ties", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "'Forget the tool, take these.' He beams. 'Cable ties solve everything.' He bodges the line together and leaves.",
                d: ["Cable ties solve everything", "The engineer was missing his crimping tool, and I gave him cable ties. He beamed. What he did with them looks like a bouquet. It works, and I am not going any closer."] 
            }
        ]
    },
    {
        id: "srv_bernd_1",
        title: "Tears and Whisky",
        text: "You find Bernd from Sales sitting between the warm server racks in tears, cracking open a bottle of 'Glenfiddich'. He slurs: 'My wife is gone, my sales are gone... it is all gone.'",
        opts: [
            { 
                t: "Give him an energy drink", 
                rem: "energy", 
                next: "path_bernd_hyper", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Here, drink this and pull yourself together, you wreck.' Bernd empties the can in tears. His eyes widen all at once. 'Sugar... caffeine... PERFORMANCE?!'",
                d: ["Sugar, caffeine, performance", "Bernd from Sales sat crying between the racks with a bottle of Glenfiddich. Wife gone, sales gone. I gave him an energy drink. His eyes went very big. Then he began to bounce, sitting down."] 
            },
            { 
                t: "Sit down and drink with him", 
                next: "path_bernd_drunk", 
                m: 45, l: 20, a: -50, b: 20, 
                r: "You empty the bottle between you. Bernd tells you about his dream of breeding alpacas. You tell him your root password (hopefully you only dreamt that part). You are best friends.",
                d: ["Alpacas", "Drank a bottle of whisky with Bernd in the server room, his wife has left him. He would like to breed alpacas. I told him my root password, or I dreamt that I told him. He thought it was lovely, anyhow."] 
            },
            { 
                t: "Grass him up to HR, stone cold", 
                next: "path_bernd_snitch", 
                m: 10, l: -5, a: 0, b: -15, 
                r: "You ring anonymously. Two minutes later security drags Bernd out. He shouts: 'Betrayal! Et tu, Brute?!'",
                d: ["Et tu, Brute", "Bernd from Sales sat drunk between the racks, crying, and I rang HR, no names. Two minutes. As they carried him out he shouted something in Latin. The bottle was still there, half full."] 
            }
        ]
    },
    {
        id: "srv_bernd_2a",
        title: "The Morning After",
        reqStory: "path_bernd_drunk",
        text: "Bernd materialises at your desk, beaming. He is wearing sunglasses and smells of mint. 'Hey, partner! About our idea... I have already registered the domain alpaka-server-farm.de!'",
        opts: [
            { 
                t: "'I was drunk!'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Bernd's face collapses. 'Oh. I thought... I thought that was real.' He shuffles sadly away. It was only a joke. His face will stay with you rather longer than that.",
                d: ["I was drunk", "Bernd has registered the domain alpaka-server-farm.de, for the idea we had in the server room {since}. I was drunk, I said. 'I thought that was real.' He already had business cards, with an animal on them."] 
            },
            { 
                t: "Ask whether he has more spirits", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 5, a: -10, b: 10, 
                r: "'Ha! Good one!' Bernd laughs loudly. Too loudly. The boss looks out of his office. Time to be elsewhere.",
                d: ["Ha! Good one!", "Bernd stood at my desk in sunglasses, talking about alpacas. Had he got any more spirits, I asked. He laughed so loudly that the boss's door opened. We both pointed at the printer."] 
            },
            { 
                t: "'Sure, count me in.'", 
                m: 15, l: 10, a: -5, b: 5, 
                r: "Bernd hugs you. 'We are going to be rich! I will handle the hay, you handle the IT.' He walks off whistling. You now have a side business.",
                d: ["You the hay, I the IT", "Bernd and I are starting an alpaca farm. He does the hay, I do the IT. He hugged me, he smelled of mint. I looked up what alpacas cost. You have to take at least three or they get sad."] 
            }
        ]
    },
    {
        id: "srv_bernd_2b",
        title: "The Fallen Man's Estate",
        reqStory: "path_bernd_snitch",
        text: "You walk past Bernd's empty desk. He has been 'released'. His office bits and pieces are still in his bin. On top of them, an almost new doughnut.",
        opts: [
            { 
                t: "Nick his stapler", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "It is a good stapler. Swingline. Red. You stroke it. Mine.",
                d: ["A red stapler", "Bernd has been released, because of my phone call, and his stapler was still on his desk. Red, a good one. I took it. It sounds different from mine. His name is on the underside."] 
            },
            { 
                t: "Have a guilty conscience", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "You stare at the empty chair. What if you are the next one? The thought spoils the whole day for you.",
                d: ["The empty chair", "Bernd's desk is empty, {since} I had rung HR. Everything was still in the bin. I looked at the chair for a while. It is set to a height that nobody else has."] 
            },
            { 
                t: "Loot the doughnut", 
                loot: "donut", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Tastes of victory and icing.",
                d: ["Out of the bin", "In Bernd's bin there was a doughnut, nearly new, right on top. He himself has been released. I ate the doughnut. At the second bite somebody walked by and asked if I was taking over the desk."] 
            }
        ]
    },
    {
        id: "srv_bernd_2c",
        title: "The Wolf of Server Room",
        reqStory: "path_bernd_hyper",
        text: "Bernd runs past you. He is practically vibrating. The mix of whisky and energy drink has changed something in him. He is shouting into the phone: 'BUY! SELL! IT ALL HAS TO GO!'",
        opts: [
            { 
                t: "Try to slow him down", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "You try to calm him. He stares at you, pupils wide open. 'Time is money! Out of the way, low earner!' He sprints for the lift.",
                d: ["Out of the way, low earner", "Bernd has whisky and my energy drink in his blood and is selling everything. I tried to slow him down. 'Time is money!' He ran to the lift and pressed so often that the door will not close any more."] 
            },
            { 
                t: "Sell him Wi-Fi passwords", 
                loot: "secret_list", 
                m: 15, l: 0, a: -5, b: 5, 
                r: "'Data! I need data!' He swaps HR's blacklist for the guest Wi-Fi password. How he came by it you do not ask. A fair deal between madmen.",
                d: ["Data! I need data!", "Sold the wired-up Bernd the password for the guest Wi-Fi. He gave me HR's blacklist for it, just like that, out of his inside pocket. The password is on a sign at Reception."] 
            },
            { 
                t: "Admire him", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "He has just sold the caretaker a lease agreement on a broom. Impressive.",
                d: ["A lease on a broom", "Bernd has been selling at a run, because {since} he had that energy drink. Egon now has a lease agreement on his own broom. Three years. He showed it to me and asked what a residual value is."] 
            }
        ]
    },
    {
        id: "srv_mining_1",
        title: "Hardware Find",
        text: "Behind a loose floor panel you find a clattering frame full of graphics cards. It is loud, hot and smells of burnt dust. A sticky note on it says: 'DO NOT TOUCH! MUM IS CALCULATING!'",
        opts: [
            { 
                t: "Let it run", 
                next: "path_mining_heat", 
                m: 5, l: 10, a: 0, b: 20, 
                r: "You cover it up again. Passive income! As long as the boss does not check the electricity bill, you are rich. (In theory, at least.)",
                d: ["MUM IS CALCULATING", "Under a floor panel in the server room is a frame full of graphics cards. 'DO NOT TOUCH! MUM IS CALCULATING!' it says. I covered it up again. It is very pleasant there, in socks, on the metal."] 
            },
            { 
                t: "Pull the plug", 
                next: "path_mining_crash", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Snap. Silence. The fans die with a sad whirr. Responsible, and entirely without fun.",
                d: ["Quiet under the panel", "Found a rattling frame under the floor, somebody is secretly working out money there. I pulled the plug. The fans got slower and slower. The note saying 'DO NOT TOUCH' was the last thing to drop off."] 
            },
            { 
                t: "Nick the memory stick on the side", 
                loot: "usb_stick", 
                next: "path_mining_wallet", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "That must be the wallet! You pull the stick out. The screen goes black. Never mind. Crypto millionaire, as of this moment.",
                d: ["The stick on the side", "Under the server room floor there was a memory stick in a machine full of graphics cards. That must be the wallet. I pulled it out. Then I walked through a house, in my head, and it had a bar in the cellar."] 
            }
        ]
    },
    {
        id: "srv_mining_2a",
        title: "Thermal Escalation",
        reqStory: "path_mining_heat",
        text: "The fire alarm goes off. Black smoke is rising out of the floor panel where the mining rig sits. There was rather more dust in those fans than was good for them.",
        opts: [
            { 
                t: "Point the fire extinguisher at it", 
                req: "fire_ext", 
                m: 10, l: 0, a: -5, b: -5, 
                r: "CO2 fog fills the room. The fire is out, the hardware is scrap. You report it as 'spontaneous self-ignition of a switch'.",
                d: ["Self-ignition", "The frame under the floor panel was on fire, and I pointed the extinguisher at it. The report says: a switch, spontaneous. One note survived, you can still read 'MUM' on it."] 
            },
            { 
                t: "Blow it out in a panic", 
                m: 5, l: 0, a: 20, b: 20, 
                r: "You flap a manual at it. It does nothing at all. The sprinkler system comes on. You are wet, the server room is wet, and the insurers will have some very specific questions.",
                d: ["Flapped with the manual", "Smoke came out from under the floor panel, and I flapped a manual at it. Then the sprinkler came on. The manual is wavy now. The man from the insurers means to ring tomorrow, he sounded well rested."] 
            },
            { 
                t: "Run and shout 'FIRE!'", 
                m: 2, l: 5, a: 10, b: 15, 
                r: "You evacuate yourself to working from home. The fire brigade will sort it out. Tomorrow there will be awkward questions.",
                d: ["FIRE", "Smoke from the server room floor, where {since} I had left that frame running. I shouted 'FIRE!' and drove home. At the lights the fire engines came towards me. I made way for them."] 
            }
        ]
    },
    {
        id: "srv_mining_2b",
		char: "Dr. Wichtig",
        title: "Critical Infrastructure",
        reqStory: "path_mining_crash",
        text: "Two hours after you switched the rig off, the boss storms in. 'Miller! The entire email archive from 1990 to 2005 is offline! That was running on the legacy cluster behind Rack 4!'",
        opts: [
            { 
                t: "'I switched it off.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: -5, a: 0, b: 20, 
                r: "The boss stares at you. 'You took the backup system for an illegal power draw? Miller, I do not know whether you are too clever or too stupid for this job.'",
                d: ["I switched it off", "The frame under the floor was no miner, it was the email archive from 1990 to 2005. I switched it off, I told the boss. He does not know yet if I am too clever or too stupid. He will let me know."] 
            },
            { 
                t: "Claim it was a hacker", 
                m: 5, l: 5, a: -5, b: 10, 
                r: "'The Russians, boss. Definitely.' He goes pale. 'Oh God. My emails to the receptionist...' He runs out. You quickly switch the thing back on.",
                d: ["The Russians, boss", "The email archive was gone, because {since} I had pulled the plug. The Russians, I said. The boss went pale, over his emails to a receptionist. I plugged it in again. I have not looked, but there are a lot."] 
            },
            { 
                t: "Look for the 'fault' and fix it", 
                req: "manual", 
                m: 30, l: -15, a: 10, b: -10, 
                r: "With the Windows 95 manual and a great deal of patience you boot the system again. It beeps cheerfully. The emails are back. Nobody thanks you.",
                d: ["With the manual from 95", "Got the firm's email archive running again, it was me who had switched it off. It only worked with the Windows 95 manual, page 214. Then it beeped. The oldest email in there asks if anybody can read this."] 
            }
        ]
    },
    {
        id: "srv_mining_2c",
        title: "The Crypto Hoard",
        reqStory: "path_mining_wallet",
        text: "You sit down in your break and put the stolen memory stick into your laptop. Your hands are shaking. Are there Bitcoins on it? Dogecoins? Your pension?",
        opts: [
            { 
                t: "Open the stick", 
                m: 10, l: 5, a: 10, b: 0, 
                r: "Folder: 'Holiday_Mallorca_98'. It is 500 pictures of Egon in swimming trunks and nothing else. Your trauma is beyond description. The stick is worthless.",
                d: ["Holiday_Mallorca_98", "On the stick I took for a treasure there was one folder. 'Holiday_Mallorca_98'. Five hundred pictures of Egon in swimming trunks. In number 340 he is wearing a sombrero and looks truly happy."] 
            },
            { 
                t: "Format the stick and destroy the evidence", 
                rem: "usb_stick", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "Best to be on the safe side. You wipe the lot and throw the stick in the bin. No riches. No evidence either.",
                d: ["Formatted", "Formatted the stick from the server room without looking what was on it, and threw it away. Millions, perhaps. Then I heard the bin lorry in the yard and wondered which day they empty ours."] 
            },
            { 
                t: "Sell the stick to Kevin", 
                rem: "usb_stick", 
                loot: "energy",
                rep: { "Kevin": -5 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Hey Kevin, there are cheat codes on this.' Kevin believes you and gives you his last can of energy drink for it. A good trade.",
                d: ["Cheat codes", "Sold Kevin the stick from the server room, for an energy drink. There are cheat codes on it, I said. After ten minutes he came back, very quiet. Was that the caretaker, he asked, in the one with the rubber ring."] 
            }
        ]
    },
    {
        id: "srv_cable_1",
        title: "Tangled Cables",
        text: "You trip over a loose fibre cable. An ugly crunch. A red light on the main switch blinks frantically. Half the network has just died.",
        opts: [
            { 
                t: "Patch it with tape", 
                req: "tape",
                next: "path_cable_fix", 
                m: 10, l: -5, a: -5, b: -5, 
                r: "You wind half a roll of duct tape around the break. It looks like a bandaged leg. The light goes green. Nothing lasts longer than a temporary fix.",
                d: ["Like a bandaged leg", "Tripped over a fibre cable, half the network was gone. I wrapped it in duct tape. It looks like a leg in plaster. Kevin wanted to sign it."] 
            },
            { 
                t: "Wiggle the connector", 
                next: "path_cable_wiggle", 
                m: 2, l: 5, a: 10, b: 0, 
                r: "You push, pull and pray. The light jumps to green. You breathe out. Whatever you do, do not breathe on it again.",
                d: ["Do not breathe on it", "I trod on a fibre cable, it crunched, and everything went red. Wiggled the connector until it was green. Then I walked out in slow motion and pulled the door to with two fingers."] 
            },
            { 
                t: "Run away and hide", 
                next: "path_cable_run", 
                m: 5, l: 10, a: -5, b: 15, 
                r: "You disappear into the shadow of the racks. Nobody saw you. From the corridor come the first shouts: 'The internet is gone!'",
                d: ["The internet is gone", "After tripping over the fibre cable I stood behind Rack 6 and heard somebody in the corridor scream that the internet was gone. It was still crunching under my shoe. I read a label there for eight minutes."] 
            }
        ]
    },
    {
        id: "srv_cable_2a",
        title: "ISO Certification",
        reqStory: "path_cable_fix",
        text: "An external ISO auditor is standing in front of your masterpiece in tape. He taps the silver lump on the fibre cable with his pen. 'Is that... to DIN standard?'",
        opts: [
            { 
                t: "Admit that it is holding the internet together", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "The auditor sighs deeply. 'I have seen nothing. But if that catches fire, I have never met you.' He moves on.",
                d: ["Is that to DIN standard?", "An auditor tapped the lump of tape on the fibre cable with his pen. That is holding the internet together, I said. He had seen nothing. As he moved on he went round it in a curve, as if it were a dog."] 
            },
            { 
                t: "Rip the tape off - away with the evidence", 
                m: 5, l: 0, a: 20, b: 10, 
                r: "You rip the tape off. The cable breaks again at once. The network dies a second time. The auditor stares at you in horror. 'That was... brave.'",
                d: ["That was brave", "Ripped off the tape I had patched the cable with {since}, in front of the auditor. The network went down at once. 'That was brave,' he said. We looked at the red light together, he still had four pages to go."] 
            },
            { 
                t: "Claim it is shielding", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Special shielding against cosmic radiation.' The auditor nods, impressed, and puts a tick in the box. Competence is a matter of standing there confidently.",
                d: ["Against cosmic radiation", "That is special shielding, I told the auditor, against cosmic radiation. It was duct tape. He nodded and ticked the box. Then he wanted to know where one orders it."] 
            }
        ]
    },
    {
        id: "srv_cable_2b",
		char: "Dr. Wichtig",
        title: "The Loose Connection",
        reqStory: "path_cable_wiggle",
        text: "The boss steps into the server room. He plants his foot on the floor. The vibration makes your merely 'wiggled' cable lose contact. The light on the switch jumps to red.",
        opts: [
            { 
                t: "Kick it, discreetly", 
                m: 2, l: 0, a: 5, b: 5, 
                r: "While he looks away you kick the rack. The light goes green. 'Self-healing powers,' you murmur. Phew.",
                d: ["Self-healing powers", "The cable I had wiggled {since} went out again when the boss came in. He treads heavily. I kicked the rack behind his back. Green. One notices straight away when he is in the room, he said."] 
            },
            { 
                t: "Fake an immediate emergency repair", 
				rep: { "Dr. Wichtig": -5 },
                m: 15, l: -5, a: 5, b: -5, 
                r: "'Alarm! Critical fault!' You shoo the boss out and wiggle the cable again. It holds... for now.",
                d: ["Emergency repair", "Critical fault, I shouted, and pushed the boss out of the server room. It was only a loose connector. Inside, I wiggled. Outside I could hear him telling everybody that he had been evacuated."] 
            },
            { 
                t: "Convince him he is statically charged", 
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: 10, 
                r: "'That is your aura, boss! Too much energy!' He looks flattered. 'Really? I do feel a sort of tingling myself.' He walks out carefully.",
                d: ["Your aura, boss", "The switch went red when the boss put his foot down, and I blamed his aura. Too much energy. He could feel a sort of tingling himself. He left on tiptoe and held the door handle with his sleeve."] 
            }
        ]
    },
    {
        id: "srv_cable_2c",
        title: "The Hacker Theory",
        reqStory: "path_cable_run",
        text: "There is panic in the corridor. Dr Wichtig is standing on a chair. 'We are under attack! This is cyber warfare! Somebody has physically cut the line!' Everyone eyes everyone else with suspicion.",
        opts: [
            { 
                t: "Lead the 'investigation'", 
                rep: { "Dr. Wichtig": 2 },
                m: 10, l: 5, a: -5, b: -10, 
                r: "You play Sherlock Holmes. 'It was... a rat. I saw teeth marks.' The boss nods. 'Buy poison.' You are in the clear.",
                d: ["Teeth marks", "The boss stood on a chair shouting 'cyber warfare' because the network was down. A rat, I found out, I had seen the teeth marks. Now I am to buy poison. My shoe has a sole that one might recognise."] 
            },
            { 
                t: "Blame Kevin", 
                m: 2, l: 5, a: -5, b: -5, 
                rep: { "Kevin": -15, "Dr. Wichtig": 10 },
                r: "'I saw Kevin near the rack...' The crowd roars. Kevin is dragged off to be questioned. Your karma is on the floor. You are safe.",
                d: ["I saw Kevin", "Somebody has cut the line, and I said Kevin had been near it. They took him to the meeting room. He was allowed to bring his cocoa. I held the door for him later, and he said 'thanks'."] 
            },
            { 
                t: "Stand quietly in the corner", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "You say nothing and hope nobody notices your shoe prints on the cable. Cold sweat runs down your back.",
                d: ["In the corner", "In the corridor they were looking for whoever had trodden on the fibre cable {since}. I stood in the corner and said nothing. The boss was up on a chair. He looked over all our heads, and I looked at the floor, there was my print."] 
            }
        ]
    },
    {
        id: "srv_drink_1",
        title: "Forgotten Snack",
        text: "A lone can of 'Cyber-Fuel' stands on a warm server rack. It is still sealed. Its best-before date is a distant memory.",
        opts: [
            { 
                t: "Pocket it for later", 
                loot: "energy", 
                next: "path_drink_keep", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Better equipped for a chemical emergency than caught out by one. Into the bag it goes.",
                d: ["For later", "On a warm server stood a can of Cyber-Fuel, the date is past reading. I pocketed it. It is warmer than I am. I have been walking a little lopsided ever since."] 
            },
            { 
                t: "Leave it standing there", 
                next: "path_drink_ignore", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "You do not trust any liquid that glows in the dark. You leave it for the server goblins.",
                d: ["For the goblins", "Left a can of Cyber-Fuel standing in the server room. It glows when you turn out the light. I turned it off and on twice, to be certain."] 
            },
            { 
                t: "Drink it on the spot", 
                next: "path_drink_now", 
                m: 5, l: -15, a: -15, b: 0, 
                r: "HISS. The warm brew tastes of jelly babies and palpitations. Invincible for about 20 minutes.",
                d: ["Jelly babies and palpitations", "Drank an ancient can of Cyber-Fuel out of a server rack, warm. It tasted of jelly babies. For twenty minutes I understood everything. I wrote it down, the note says: 'Cables are roads'."] 
            }
        ]
    },
    {
        id: "srv_drink_2a",
        title: "The Sugar Crash",
        reqStory: "path_drink_now",
        text: "Your stomach rumbles ominously. That 'Cyber-Fuel' was rather older than it looked. Or radioactive. Your left eyelid twitches beyond your control.",
        opts: [
            { 
                t: "Carry on working and shake", 
                m: 10, l: -10, a: 10, b: -10, 
                r: "You try to type. Your hands vibrate so hard that you accidentally close three tickets at once. Efficiency through panic.",
                d: ["Three tickets at once", "My hands are shaking from that old can of Cyber-Fuel. Typing, I closed three tickets at once. Nobody has complained. One of them now gives the solution as 'ggggg'."] 
            },
            { 
                t: "Drink some water after it", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You wash the chemical taste away at the water cooler. The twitching stops. You are still alive.",
                d: ["Four cups of water", "My left eyelid twitched, because of the can I had found on the server {since}. Four cups of water. Holger was behind me in the queue and asked if I had winked at him. I said yes, it was easier."] 
            },
            { 
                t: "Hide in the toilet", 
                m: 20, l: 15, a: -10, b: 0, 
                r: "Thorough beats brave. You spend 20 minutes in the tiled department. Productivity: nil. Will to live: high.",
                d: ["Twenty minutes of tiles", "The Cyber-Fuel did not agree with me, it was from 2012 or so. I spent twenty minutes in the toilet. There are 214 tiles, and one of them is the wrong way round. Next door somebody was on the phone, about me."] 
            }
        ]
    },
    {
        id: "srv_drink_2b",
        title: "A Sticky Matter",
        reqStory: "path_drink_keep",
        text: "You reach into your bag and put your hand in something wet. The can of 'Cyber-Fuel' evidently had a microscopic leak. Everything is sticky.",
        opts: [
            { 
                t: "Never mind, caffeine is caffeine", 
                rem: "energy", 
                m: 5, l: -10, a: -5, b: 5, 
                r: "You lick the residue off your fingers and drink the pitiful remainder out of the can. Undignified. Effective.",
                d: ["Off my fingers", "The can of Cyber-Fuel leaked in my bag. I drank what was left and licked my fingers. Kevin saw it. He nodded very slowly, like a colleague."] 
            },
            { 
                t: "Ask the apprentice for help",
                rep: { "Kevin": 5 }, 
                m: 5, l: 5, a: -5, b: -5, 
                r: "'Kevin, have you got any wet wipes?' Kevin grins. 'Course. Standard gamer kit.' He helps you clean out the sticky bag.",
                d: ["Standard gamer kit", "Everything in my bag was sticky, {since} there had been a full can in there. Kevin had wet wipes. Standard kit, he said. He wiped my front door key as well, every tooth of it."] 
            },
            {
                t: "Hang on... it is empty?",
                m: 2, l: 0, a: 5, b: 0, 
                r: "You realise it was only old residue. You drank that can a long time ago.",
                d: ["But it is empty", "Put my hand in my bag, all of it sticky, and then remembered that I drank that can of Cyber-Fuel long ago. So I have been carrying it about empty for hours. I also know again why I was so warm."]
            },
            { 
                t: "Clean the lot up", 
                rem: "energy", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "You swear and scrub at your trousers with paper towels. The can is empty and so is your patience.",
                d: ["Paper towels", "Scrubbed my trousers with paper towels, the old can of Cyber-Fuel had a hole. Now the paper is stuck to the trousers. In the lift a lady asked me if I had been doing crafts."] 
            }
        ]
    },
    {
        id: "srv_drink_2c",
		char: "Kevin",
        title: "Kevin's Find",
        reqStory: "path_drink_ignore",
        text: "Kevin comes out of the server room with his eyes wide open. He is holding the can. 'Whoa! Vintage Cyber-Fuel from 2012! Collector's item!'",
        opts: [
            { 
                t: "Tell him not to drink it", 
                rep: { "Kevin": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Too late!' Kevin empties the can. He begins to smell colours. You tried.",
                d: ["Too late", "Kevin had found the can I had left standing {since}. Do not drink that, I said. 'Too late!' Shortly afterwards he asked if I could smell the blue as well. I brought him a chair."] 
            },
            { 
                t: "Wish him all the best with it",
                rep: { "Kevin": -5 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Darwin will handle this, you decide, and go to fetch a coffee. From the kitchen shortly afterwards comes a triumphant 'WHOA, MENTAL'. The system is working.",
                d: ["WHOA, MENTAL", "Kevin came out of the server room with a can from 2012, a collector's item. I wished him joy of it. Fetching my coffee I heard him shout. Then it was quiet, and then he shouted again, an octave higher."] 
            },
            { 
                t: "Envy him the deposit", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "25 cents deposit, untouched since 2012. Kevin gets the collector's item AND the change. There is a lesson about life in that distribution, and you refuse to go looking for it.",
                d: ["25 cents", "Kevin has the old can of Cyber-Fuel and gets the deposit as well. It had stood there since 2012, I must have walked past it two thousand times. He asked me if I would like a sniff."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_1",
        title: "Safety Check",
        text: "Behind a yellowed CRT monitor you find a fire extinguisher. It is dusty. According to the label, it was last inspected in 1998.",
        opts: [
            { 
                t: "Take it with you", 
                loot: "fire_ext", 
                next: "path_ext_loot", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "You heave the heavy thing into your inventory. You never know when you will have to put out a fire (or break down a door).",
                d: ["Last inspected 1998", "Behind an old monitor stood a fire extinguisher, inspected in 1998. I took it with me. It fits in no bag, so I carry it. Two people have already stepped aside in the corridor, and one asked where the fire was."] 
            },
            { 
                t: "A quick function test", 
                next: "path_ext_trap", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "You squeeze the lever for barely an instant. A hiss... and then the valve jams. PFFFFFFT!",
                d: ["Only for an instant", "I just wanted to see if the extinguisher from 1998 still works. It works. The valve jammed, and then it went on until it was empty. There is one spot in the room that is not white, it has my shape."] 
            },
            { 
                t: "Carry out a full DIN audit", 
                next: "path_ext_audit", 
                m: 60, l: -30, a: 10, b: -20, 
                r: "You fetch cleaning kit, a magnifying glass and the inspection record. You spend an hour documenting patches of rust. Exemplary!",
                d: ["An hour of rust", "Spent an hour inspecting a fire extinguisher, with a magnifying glass and a form. Seven patches of rust. I numbered them. Number four looks like Denmark, and that is what I wrote down."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_2a",
		char: "Egon",
        title: "Heavy Haulage",
        reqStory: "path_ext_loot",
        text: "You lug the fire extinguisher down the corridor. It feels like 20 kilos and keeps banging against your shin. Egon the caretaker gives you a critical look.",
        opts: [
            { 
                t: "Use it as a doorstop", 
                rep: { "Egon": -2 },
                rem: "fire_ext", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "You have had enough of lugging. You stand it against the server room door. Now the door stays open and it gets cooler.",
                d: ["Doorstop", "Put the heavy fire extinguisher against the server room door, I did not want to carry it any further. Now it stands open. There is a pleasant draught. Three people have looked in and said 'Oh, so this is where it is'."] 
            },
            { 
                t: "Do bicep curls with the fire extinguisher", 
                rep: { "Egon": -5 },
                m: 20, l: -10, a: -20, b: 10, 
                r: "You use the weight for a spontaneous workout in the corridor. Your arms burn, your pulse settles with every repetition. Egon just shakes his head.",
                d: ["Two sets of twelve", "Trained with the fire extinguisher in the corridor, two sets of twelve. Egon shook his head. By the last one he was counting along. My signature has looked like a heart trace ever since."] 
            },
            { 
                t: "Say you are taking it away for servicing",
                rep: { "Egon": 5 }, 
                m: 10, l: -5, a: 5, b: -5, 
                r: "Egon nods his approval. 'Good man. Safety is not a toy.' He lets you pass.",
                d: ["Not a toy", "Egon wanted to know what I was doing with the extinguisher I had picked up {since}. Taking it for servicing, I said. 'Good man.' Now I have to go on carrying it until Egon stops looking. He is standing at the window."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_2b",
        title: "Winter Wonderland",
        reqStory: "path_ext_trap",
        text: "The 'quick test' from earlier has escalated. Half the server room is covered in white extinguisher powder. It looks like 'Scarface', only dustier. The fan is distributing it everywhere.",
        opts: [
            { 
                t: "Clean it all up yourself", 
                m: 120, l: -50, a: 30, b: -10, 
                r: "You crawl around the room with a cloth for two hours. Your arms shake, your mood is on the floor, and every minute of it is honest, unpaid humility.",
                d: ["Two hours with a cloth", "Half the server room was white, because {since} I had tried the fire extinguisher. Two hours with a cloth. The powder is in my sandwich as well. Afterwards I found footprints in the corridor, and they led to me."] 
            },
            { 
                t: "Flee and lock the door", 
                m: 5, l: 10, a: -5, b: 30, 
                r: "You run out. 'No idea, it must be a malfunction of the system!' Let us hope they believe you.",
                d: ["A malfunction of the system", "Locked the door of the white server room and said the system had a malfunction. Dr Wichtig nodded and looked at my shoulder. There was still powder on it, a good two centimetres."] 
            },
            { 
                t: "Sell it as an art installation", 
                m: 15, l: 5, a: 0, b: 15, 
                r: "You stick a sign on the rack: 'TRANSIENCE'. The boss comes by: 'Interesting. Now clear it away.' Time wasted.",
                d: ["TRANSIENCE", "After my test with the extinguisher there was powder everywhere, and I stuck a sign on the rack: 'TRANSIENCE'. The boss looked at it for a long time. 'Interesting. Now clear it away.' By then Chantal had a photo of it."] 
            }
        ]
    },
    {
        id: "srv_extinguisher_2c",
		char: "Dr. Wichtig",
        title: "The Bureaucrat",
        reqStory: "path_ext_audit",
        text: "After your hour-long audit, Dr Wichtig comes by. He sees your checklists and tables next to the fire extinguisher. He looks surprised.",
        opts: [
            { 
                t: "Claim overtime for it", 
				rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "'Overtime? For dusting? Keep dreaming.' The good impression has evaporated.",
                d: ["For dusting?", "Claimed overtime for the inspection record of a fire extinguisher. 'For dusting?' Dr Wichtig did not even read it. It had a table of contents."] 
            },
            { 
                t: "Ask him to sign the record", 
				rep: { "Dr. Wichtig": -5 },
                m: 30, l: -10, a: 5, b: 0, 
                r: "You force him into a 30-minute discussion of fire safety regulations. He signs, purely so that you will stop talking.",
                d: ["So that I would stop", "Talked to Dr Wichtig about fire safety for half an hour, I needed a signature. He signed so that I would stop. Then something else occurred to me about section nine, and he was already running."] 
            },
            { 
                t: "Present the report proudly", 
				rep: { "Dr. Wichtig": 10 },
                m: 15, l: -5, a: -5, b: -15, 
                r: "'The unit does not conform to standard DIN-1402.' The boss nods. 'Miller, I like your thoroughness. Carry on.'",
                d: ["Not to DIN-1402", "Showed the boss the record I had written about the fire extinguisher {since}. He likes my thoroughness. He put his finger on Denmark and asked what that was. Rust, I said."] 
            }
        ]
    },
    {
        id: "srv_manual_1",
        title: "Load-Bearing Knowledge",
        text: "A thick, yellowed book is wedged under a wobbly table leg: 'Windows 95 - The Manual'. It carries the load of three monitors and a switch.",
        opts: [
            { 
                t: "Leaf through it where it lies", 
                next: "path_man_study", 
                m: 30, l: 10, a: -10, b: 0, 
                r: "You crouch on the floor and read the chapter on 'IRQ conflicts'. A simpler time. Your legs have gone to sleep.",
                d: ["IRQ conflicts", "Sat on the floor and read the book that is holding up a table leg. Windows 95. The chapter on IRQ conflicts is gripping, you just have to keep your head tilted. When I got up, my left leg did not come."] 
            },
            { 
                t: "Pull it out and take it", 
                loot: "manual", 
                next: "path_man_taken", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "One tug and it is out. The table drops 2cm. The monitor on top of it sways ominously. Ancient knowledge, though!",
                d: ["Two centimetres lower", "Pulled the Windows 95 manual out from under the table leg and pocketed it. The table went down two centimetres. Three monitors nodded at me. I left very quietly."] 
            },
            { 
                t: "Leave it where it is", 
                next: "path_man_leave", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Never touch a running system. That goes for furniture too. You leave the structural integrity intact and the book to gather dust.",
                d: ["Load-bearing book", "Under the table in the server room there is a Windows 95 manual, so that it does not wobble. I left it. The spine says 'Volume 1'. Then I had a look at what is under the other tables."] 
            }
        ]
    },
    {
        id: "srv_manual_2a",
        title: "Out of True",
        reqStory: "path_man_taken",
        text: "Without the manual under its leg, the table vibrates with the server fans so badly that the expensive core switch is sliding slowly towards the edge. It is about to go.",
        opts: [
            { 
                t: "Fold up cardboard and push it under", 
                m: 15, l: -10, a: 5, b: 0, 
                r: "You improvise a replacement wedge out of a pizza box. It holds rather less well and looks dreadful. You do get to keep the book.",
                d: ["A wedge of pizza box", "The table was slipping, because {since} I had fancied the manual under it. I folded a wedge out of a pizza box. It smells slightly of salami now whenever the switch gets warm."] 
            },
            { 
                t: "Tape the switch down", 
                req: "tape", 
                m: 5, l: 5, a: 0, b: -5, 
                r: "If it moves and it should not move: duct tape. You simply stick the switch to the table. Problem solved.",
                d: ["Taped to the table", "The big switch was already halfway over the edge, the book under the table is gone. I taped it down with duct tape. Lift the table now, and the network comes too."] 
            },
            { 
                t: "Push the manual back under", 
                rem: "manual", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "You sacrifice the knowledge for the safety. The table is steady again. Your inventory is emptier, your conscience cleaner.",
                d: ["Back under the leg", "Pushed the Windows 95 manual back under the table, or the switch would have gone over. I was only on page 80. I turned down a corner, in case the table ever moves out."] 
            }
        ]
    },
    {
        id: "srv_manual_2b",
        title: "5S Audit",
        reqStory: "path_man_leave",
        text: "A 'lean management consultant' is crawling around the server room. He points at the manual under the table leg. 'That is not a defined storage location for documentation. That has to go.'",
        opts: [
            { 
                t: "Let him remove it", 
                m: 5, l: 10, a: 0, b: 0, 
                r: "He pulls it out in triumph. The table tips. The monitor lands on his foot. You laugh on the inside. The audit is over.",
                d: ["No defined storage location", "A consultant wanted the book under the table leg gone, it was no storage location. Go ahead, I said. The monitor fell on his foot. He hopped in a circle, a very regular one."] 
            },
            { 
                t: "Ignore him", 
                m: 2, l: 5, a: 5, b: 10, 
                r: "He writes 'inadequate order' in his report. That will mean trouble. On the other hand, you did not have to talk to him.",
                d: ["Inadequate order", "A lean consultant crawled through the server room telling me something about a book under a table. I did not answer. He wrote 'inadequate order'. Then he stood up, and had forgotten the table."] 
            },
            { 
                t: "Explain that it is a load spreader", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "You waffle something about 'vibration damping to DIN standard'. The consultant takes notes. 'Creative solution.' He sticks an 'Inspected' label on the book.",
                d: ["Inspected", "The book under the table damps vibrations, I explained to the consultant, to DIN standard. He took notes and put a sticker on it: 'Inspected'. It is the first thing in the server room that has one."] 
            }
        ]
    },
    {
        id: "srv_manual_2c",
		char: "Dr. Wichtig",
        title: "Legacy Support",
        reqStory: "path_man_study",
        text: "The boss looks in. 'Miller! We still have a 486 in the basement running the door control. It is asking for an IRQ assignment for the sound card. Do you happen to know what that is?'",
        opts: [
            { 
                t: "'Just buy something new.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "'No budget!' he barks back. A chance to shine, wasted.",
                d: ["No budget", "The old 486 in the basement wanted an IRQ, and the boss came to me with it. Buy something new, I said. 'No budget!' I had read that very chapter {since}. On the stairs it came back to me, word for word."] 
            },
            { 
                t: "Give him the answer at once", 
				rep: { "Dr. Wichtig": 10 },
                m: 5, l: -5, a: 10, b: -10, 
                r: "'IRQ 5, DMA 1, address 220.' You read it five minutes ago. The boss looks at you as though he had hired a prophet by accident. 'Miller, you are a genius.' You will live off that moment for months.",
                d: ["IRQ 5, DMA 1, address 220", "The boss asked about an IRQ for the 486 in the basement, and I knew it. 5, 1, 220. He looked at me as though I had turned water into something. Then, down in the basement, something played 'ta-daa'."] 
            },
            { 
                t: "Pretend you have to look it up", 
				rep: { "Dr. Wichtig": 5 },
                m: 60, l: 20, a: -20, b: -5, 
                r: "You know the answer. What you say is: 'That is highly complex. Two hours.' You go for a leisurely coffee. The boss waits in reverence.",
                d: ["Highly complex", "I knew at once which IRQ the old computer in the basement needs. That is highly complex, I told the boss, two hours. He held the kitchenette door open for me himself, and whispered."] 
            }
        ]
    },
    {
        id: "srv_rat_1",
        title: "The Strange Noise",
        text: "A scratching noise is coming from Rack 4. It does not sound like a fan. More like... sharp teeth on expensive fibre cable. Something alive is nesting in the firewall.",
        opts: [
            { 
                t: "Doughnut as bait", 
                req: "donut", 
                next: "path_rat_feed", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "You break off a piece and lay it in front of the cable duct. A shadow darts out, snatches the bait and vanishes without a sound. Quiet.",
                d: ["A shadow in Rack 4", "Something was scratching in Rack 4, and I put a bit of doughnut in front of it. A shadow came out and was gone again, and so was the bit. I ate the rest myself. Neither of us said a thing."] 
            },
            { 
                t: "Call pest control", 
                next: "path_rat_call", 
                m: 15, l: 5, a: 0, b: 5, 
                r: "You raise a ticket with facilities management. Priority: high. Status: 'In progress'. You have done your duty, and off you go.",
                d: ["Priority: high", "Wrote a ticket because something is gnawing in Rack 4. 'Rodent, presumably alive.' Status: in progress. It went on gnawing while I typed, at roughly the same speed."] 
            },
            { 
                t: "Give it a kick", 
                next: "path_rat_kick", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "BAM! You kick the panel hard. There is a panicked squeak, then absolute silence. You wait a moment... nothing more. Problem solved, pragmatically.",
                d: ["Against the panel", "There was a scratching from Rack 4, and I kicked it. It squeaked. Then it was quite silent, the fan too. I waited for another minute and said 'Hello?'."] 
            }
        ]
    },
    {
        id: "srv_rat_2a",
        title: "Collateral Damage",
        reqStory: "path_rat_kick",
        text: "Your monitoring dashboard is lit up red like a Christmas tree. The uplink in Rack 4 is dead. Your kick earlier evidently drove off more than the rat; it loosened something as well.",
        opts: [
            { 
                t: "Mend it with tape", 
                req: "tape", 
                m: 10, l: 0, a: 5, b: 5, 
                r: "You fiddle the wires together and tape them up. 'Temporary fix', you call it. It will hold. For a while. Probably.",
                d: ["Temporary fix", "Rack 4 was dead, most likely from my kick {since}. I fiddled the wires together and wound tape round them. In the documentation I wrote 'Temporary fix'. Above it, it already said 'Temporary fix' twice, from my predecessor."] 
            },
            { 
                t: "Blame it on 'solar wind'", 
                m: 2, l: 10, a: -5, b: 20, 
                r: "You send an all-staff email: 'Atmospheric interference'. People will believe anything as long as it sounds technical. You do nothing at all.",
                d: ["Atmospheric interference", "Solar wind, I wrote, to everyone, because Rack 4 is down. I had kicked it. Three colleagues thanked me for the warning. One has moved his laptop away from the window."] 
            },
            { 
                t: "Swap the cable", 
                req: "cable", 
                m: 15, l: -5, a: -5, b: -10, 
                r: "You find the severed cable (teeth marks or a tear?). Either way. You plug in a new patch cable. The link is up. Nobody saw a thing.",
                d: ["Teeth marks or a tear?", "Changed the cable in Rack 4, it was through. From the rat or from my shoe, one cannot see. I put the old piece in the drawer with the other questions."] 
            }
        ]
    },
    {
        id: "srv_rat_2b",
        title: "A New Friend",
        reqStory: "path_rat_feed",
        text: "You walk past Rack 4 again. There she is. The rat you fed. She looks well fed and relaxed. She has even 'caught' a dead cockroach for you.",
        opts: [
            { 
                t: "Keep her on as 'junior admin'", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "You call her 'Splinter'. She lives behind the patch panel now. The most effective anti-bug system in the company.",
                d: ["Splinter", "The rat from Rack 4 brought me a cockroach, because {since} I had fed her. I called her 'Splinter'. She lives behind the patch panel. On the organisation chart there is still a box free below mine."] 
            },
            { 
                t: "Call the caretaker",
                rep: { "Egon": 2 }, 
                m: 10, l: 0, a: 0, b: 0, 
                r: "On reflection, no pets. Egon comes and deals with it 'discreetly'. You look away.",
                d: ["Discreetly", "Egon has dealt with the rat from Rack 4, discreetly, he said. I looked away. Later he crossed the yard with a shoebox. The box had air holes, and on top of it a piece of cheese, I believe."] 
            }
        ]
    },
    {
        id: "srv_rat_2c",
        title: "Ticket Closed",
        reqStory: "path_rat_call",
        text: "An email pops up: 'Ticket #492 (rodent) closed. Reason: no access key.' At the same moment the internet goes down. The rat had plenty of time to chew.",
        opts: [
            { 
                t: "Blame the provider", 
                m: 5, l: 5, a: -5, b: 15, 
                r: "'Telekom digger cut the line.' The classic. Everyone nods in sympathy and goes home early. You are in the clear.",
                d: ["A digger", "The internet was gone, and the ticket about the rat is closed: 'no access key'. A digger, I said. Everybody went home early. From the window I saw two colleagues looking for the digger."] 
            },
            { 
                t: "Panic repair", 
				rep: { "Dr. Wichtig": -2 },
                m: 30, l: -20, a: 20, b: -10, 
                r: "You have to lay the whole cable run again with the boss breathing down your neck. You should have done it yourself in the first place.",
                d: ["The whole run", "Laid the whole cable run in Rack 4 again, the rat had had time. My ticket was closed without anybody having come. The boss stood behind me and breathed. At one point he asked what the little pile was."] 
            }
        ]
    },
    {
        id: "srv_cold_1",
        title: "The Cold Trap",
        text: "Somebody has set the air conditioning to 16 degrees and snapped the door handle off on the inside. You are locked in and freezing!",
        opts: [
            { 
                t: "Warm yourself on the servers", 
                m: 90, l: 20, a: 10, b: 0, 
                r: "You curled up behind the CPU exhaust and slept until somebody happened to open the door from outside. Cosy.",
                d: ["Behind the exhaust", "Locked in the server room, 16 degrees, the handle was off. I lay down behind the exhaust and slept. At some point somebody opened the door. He said 'Sorry' and very nearly shut it again."] 
            },
            { 
                t: "Smash the door in with the hammer", 
                req: "hammer",
                next: "path_cold_break", 
                m: 15, l: -5, a: -10, b: 20, 
                r: "BAM! Door open. For one moment you are Thor. There are wooden splinters everywhere. The boss will have questions about the door leaf. You are out.",
                d: ["Like Thor", "The server room door was shut, the handle snapped off, it was 16 degrees. I had a hammer. Now there is a hole you can walk through. There are splinters in my jumper, at the front and, surprisingly, at the back."] 
            },
            { 
                t: "Use your phone and call for help", 
                next: "path_cold_call", 
                m: 60, l: 0, a: 20, b: -10, 
                r: "You had to ring the caretaker. It took him 45 minutes to find the spare key. You have turned into a block of ice.",
                d: ["45 minutes", "Locked in the server room at 16 degrees and rang Egon. He looked for the key for 45 minutes. I talked to him through the door until my lips stopped working. He went on with the story by himself."] 
            }
        ]
    },
    {
        id: "srv_cold_2a",
        title: "The Joiner",
        reqStory: "path_cold_break",
        text: "An outside joiner stands in front of the server room door shaking his head; 'somebody' (you) opened it by force earlier. He swears about the splinters.",
        opts: [
            { 
                t: "Help sweep up the shavings", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "Your conscience is at you. You help him clear up. He grunts: 'At least somebody round here mucks in.'",
                d: ["Somebody who mucks in", "A joiner mended the server room door, and I swept up the splinters for him. 'At least somebody round here mucks in.' He swore about the stranger with the hammer. I nodded in the right places."] 
            },
            { 
                t: "Offer him duct tape", 
                req: "tape", 
                m: 5, l: 5, a: 0, b: -5, 
                r: "'That will sort it out, chief.' He glares at you. 'That is real wood veneer, not cardboard!' He declines with thanks.",
                d: ["Real wood veneer", "Offered the joiner duct tape for the door I had smashed in {since}. 'That is real wood veneer!' He laid his hand on the wood as if he had to calm it."] 
            },
            { 
                t: "Claim it was the fire brigade", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Imminent danger, you know how it is.' The joiner nods in sympathy. 'Ah, right. Yes, those lads are rough.' Your secret is safe.",
                d: ["Those lads are rough", "The hole in the server room door was the fire brigade, I told the joiner. He knows how it is. Those lads are rough. He spent half an hour telling me about a door in Bad Salzuflen, that was them as well."] 
            }
        ]
    },
    {
        id: "srv_cold_2b",
		char: "Egon",
        title: "Changing the Lock",
        reqStory: "path_cold_call",
        text: "Egon the caretaker is kneeling at the server room door fitting a new lock. He sees you coming. 'Well, thawed out again? I am putting one in that opens from the inside as well.'",
        opts: [
            { 
                t: "Talk shop about lock cylinders", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: 5, b: -5, 
                r: "'Is that a cylinder to DIN 18252, then?' Egon rolls his eyes. 'Just let me work.' You are getting on his nerves.",
                d: ["DIN 18252", "Egon was fitting a lock that opens from the inside too, so that I do not freeze solid again. Was the cylinder to DIN 18252, I wanted to know. 'Just let me work.' Then he did look. It is."] 
            },
            { 
                t: "Sneak quickly past", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "No eye contact, whatever happens. The embarrassment from earlier still sits deep. You slip into the server room.",
                d: ["Sneaked past", "Sneaked past Egon, who was kneeling at the door I had been frozen behind {since}. I did not want to talk about it. Then I was inside, and he was screwing, and I could not get out again."] 
            },
            { 
                t: "Bring him a tea",
                rep: { "Egon": 10 }, 
                m: 10, l: 0, a: -5, b: 5, 
                r: "You fetch him a tea from the machine. 'Cheers, lad.' He seems mollified. Small gifts keep a friendship alive (and a rescue quick).",
                d: ["A tea for Egon", "Egon got me out of the cold server room and is fitting a new lock now. I brought him a tea. 'Cheers, lad.' He locked and unlocked the cylinder twice for me, from the inside."] 
            }
        ]
    },
    {
        id: "srv_red_1",
        title: "The Red Liquid",
        text: "A puddle is forming under Rack 7. It is deep red and sticky. It smells sweet. Is that... blood? Hydraulic oil? Or syrup? There is no pipe running above you.",
        opts: [
            { 
                t: "Just mop it up and ignore it", 
                m: 15, l: 10, a: 0, b: -5, 
                r: "You wipe the puddle away with tissues. What you do not know cannot hurt you. The floor is still a little tacky. It looks clean.",
                d: ["Red and sticky", "Under Rack 7 there was a puddle, dark red and sweet. I wiped it up and did not ask. My shoes have been making a noise with every step since. The left is louder."] 
            },
            { 
                t: "Bravely dip a finger in and taste it", 
                next: "path_red_taste", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "It is... cherry slush?! Somebody has hidden an illegal slush machine in here. You quietly draw yourself a cup and move on, contented.",
                d: ["Cherry", "Put a finger in a red puddle under Rack 7 and tasted it. Cherry. Behind it there is a slush machine, it is on the uninterruptible power. I drew myself a cup. My tongue is red, I am not talking much today."] 
            },
            { 
                t: "Trigger the full alarm in a panic", 
                next: "path_red_alarm", 
                m: 10, l: -5, a: 10, b: 5, 
                r: "You hit the emergency button. Sirens wail. 'BIOHAZARD!' You run out and let the fire brigade do the rest. Safety first.",
                d: ["BIOHAZARD", "Under Rack 7 it was red and sticky, and I pressed the emergency button. Sirens, the whole building in the car park. A fireman came out in a suit and put his thumb up. I do not know what for."] 
            }
        ]
    },
    {
        id: "srv_red_2a",
        title: "The Great Crawl",
        reqStory: "path_red_taste",
        text: "You hear a rustling from Rack 7, where you found the slush earlier. Thousands of ants have been drawn by the sticky remains and are building a nest in the €10,000 switch.",
        opts: [
            { 
                t: "Strip it all out and clean it piece by piece", 
                m: 60, l: -25, a: 15, b: -5, 
                r: "For an hour you brush dead ants off circuit boards. It is revolting. You save the hardware. Nobody hears about the incident. Clean work.",
                d: ["With a brush", "Brushed ants off a circuit board for an hour, they had come for the slush in Rack 7. Nobody knows. The last one was still carrying something red. I put it on the window sill."] 
            },
            { 
                t: "Call Kevin the apprentice", 
                rep: { "Kevin": -10, "Dr. Wichtig": -10 },
                m: 10, l: 10, a: -15, b: 20, 
                r: "Kevin sees the ants and screams. The boss joins them. You get a dressing-down for 'inadequate supervision'. Kevin has to do the cleaning.",
                d: ["Inadequate supervision", "Ants are building a nest in Rack 7, and I fetched Kevin. He screamed. Then the boss came, and it was about inadequate supervision. Kevin is cleaning now, and singing, to keep them away."] 
            },
            { 
                t: "Reach for the insect spray", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "You spray until the fog hangs in the air. The ants are dead. The switch fan gums up a little and still runs. You disappear before anybody asks about the smell.",
                d: ["Until the fog hung", "There were a thousand ants in the switch, where {since} it had tasted of cherry. I sprayed. It is sticky in a different way now. The can says to air the room afterwards, and the room has no window."] 
            }
        ]
    },
    {
        id: "srv_red_2b",
		char: "Dr. Wichtig",
        title: "The Debrief",
        reqStory: "path_red_alarm",
        text: "The boss summons you to his office. The 'biological hazard' that brought the fire brigade out was leaked coolant with dye in it. He does not look happy.",
        opts: [
            { 
                t: "Offer the doughnut as a bribe", 
                rem: "donut",
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "You slide the doughnut across to him. 'Comfort food?' He bites into it, chews and grumbles: 'Get back to work.' Bribery always works.",
                d: ["Comfort food", "The hazardous substance I had called the fire brigade for {since} was cooling water with dye in it. I slid a doughnut across to the boss. He went on scolding with his mouth full. With icing on the lip it sounds less bad."] 
            },
            { 
                t: "Insist on the safety protocols", 
				rep: { "Dr. Wichtig": -5 },
                m: 10, l: 0, a: -5, b: 10, 
                r: "'Better safe than sorry, boss!' He massages his temples. 'Yes, quite... but next time smell first, then press.' You get away with it.",
                d: ["Smell first, then press", "The fire brigade had been, over a red puddle, and I quoted the safety protocols to the boss. He massaged his temples. Next time smell first. He showed me how, with his coffee cup."] 
            },
            { 
                t: "Apologise meekly", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 5, b: -10, 
                r: "'I am sorry.' The boss sighs. 'The call-out costs us €500. That comes off your budget for Christmas decorations.' Ouch.",
                d: ["The Christmas decorations", "Apologised to the boss, the red stuff under Rack 7 was only coolant. The call-out costs five hundred euros, and that comes off the money for Christmas decorations. It was five hundred and twenty. I am looking for something with lights for twenty euros."] 
            }
        ]
    },
    {
        id: "srv_illegal_1",
        title: "The Illegal Data Centre",
        text: "You lean against a shelf and a false wall suddenly swings open. Behind it: a hidden server room! On the screens flicker... well, some very 'explicit' adult films. The admin console is logged in: it belongs to the deputy boss.",
        opts: [
            { 
                t: "Keep quiet and use the hardware yourself", 
                next: "path_illegal_share", 
                m: 5, l: 20, a: -10, b: 20, 
                r: "You quietly install your private Minecraft server and a Bitcoin miner on the hardware. Free electricity, a high-speed line, and the deputy boss is in no position to report you.",
                d: ["A wall that opens", "Behind a shelf in the server room there is another room, with films running, and it belongs to the deputy boss. I kept my mouth shut and put my Minecraft server in with them. There is plenty of space. He even has a sofa."] 
            },
            { 
                t: "Secure the evidence and blackmail the deputy boss", 
                req: "secret_list",
                next: "path_illegal_blackmail", 
                m: 10, l: 30, a: 0, b: -30, 
                r: "You take photographs and wave the Blacklist from your bag. 'I know everything.' That is the jackpot. You close the door again, quietly.",
                d: ["I know everything", "The deputy boss runs a room full of films for adults behind a false wall. I took photos. My thumb is in three of them. The fourth is very sharp, in every respect."] 
            },
            { 
                t: "Pull the plug immediately", 
                next: "path_illegal_shutdown", 
                m: 20, l: -10, a: 10, b: 50, 
                r: "You do not hesitate. CLACK. The fuse goes. The screens go black. The fans die away. Total silence in the room.",
                d: ["CLACK", "A shelf swung open, and behind it twelve screens were showing something that has nothing to do with us. I pulled the fuse. Then it was dark, and I had to feel my way back along the wall, which is of course a door."] 
            }
        ]
    },
    {
        id: "srv_illegal_2a",
        title: "The Consultancy Fee",
        reqStory: "path_illegal_blackmail",
        text: "The deputy boss heads you off at the coffee machine. He is sweating heavily. 'Miller... about the... business in the server room. Give me the list and we will come to an arrangement.'",
        opts: [
            { 
                t: "Demand money", 
                rem: "secret_list",
                m: 5, l: 10, a: -20, b: -20, 
                r: "He snatches the list out of your hand and slips you a thick envelope. 'Expenses claim. Monthly. We never speak of this again.'",
                d: ["Expenses, monthly", "The deputy boss gave me an envelope and took the list, so that I forget his room. It is 'expenses'. He pressed my hand hard, his was very wet. I counted it in the car."] 
            },
            { 
                t: "Demand working from home", 
                rem: "secret_list",
                m: 5, l: 20, a: -15, b: -10, 
                r: "'Three days a week?' He nods hurriedly, grabs the list and shreds it on the spot. 'Approved. As of now.' He looks relieved. So do you.",
                d: ["Three days a week", "Asked the deputy boss for three days of working from home, on account of what I had seen behind the shelf {since}. Approved, as of now. He put the list in the shredder and then ran it backwards once more."] 
            },
            { 
                t: "Leave him dangling", 
                m: 2, l: 5, a: -5, b: 10, 
                r: "You just tap your breast pocket, where the list is, and wink. The pure panic in his eyes is priceless. From now on he will grant you anything you ask.",
                d: ["A tap on the breast pocket", "I only winked at the deputy boss and tapped the pocket with the list in it. He sweated through his jacket. Later there was a fruit basket on my desk, no card. The pineapple had been wrapped a second time."] 
            }
        ]
    },
    {
        id: "srv_illegal_2b",
        title: "The Tantrum",
        reqStory: "path_illegal_shutdown",
        text: "It takes a while before anybody notices. Then the deputy boss storms into the server room, scarlet. 'WHO DID THAT?! My... er... critical backup system is offline! Do you know how much traffic we are losing?!'",
        opts: [
            { 
                t: "Feign ignorance", 
                m: 5, l: 5, a: 5, b: 5, 
                r: "'Power fluctuation, boss. The wiring is old.' He rages and can prove nothing. He does not dare switch the server back on while you are standing there.",
                d: ["Power fluctuation", "The deputy boss's secret room is dark, because {since} I had pulled the fuse. He raged about his 'critical backup'. Power fluctuation, I said. He wanted to switch it back on and looked at me, and I stayed where I was."] 
            },
            { 
                t: "'It was a security risk.'", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "You look him straight in the eye. 'Too many open ports. I protected the firm.' He understands the threat, swallows hard and leaves without a word.",
                d: ["Too many open ports", "It was a security risk, I told the deputy boss, and looked him in the eye. He swallowed. You could hear it. Then he thanked me for my vigilance and walked into the shelf instead of the door."] 
            },
            { 
                t: "Laugh at him", 
                m: 2, l: 5, a: -10, b: 10, 
                r: "You cannot help yourself. 'Critical backup? Looked more like Backside Sluts 9 to me.' He goes white and runs out. This means war.",
                d: ["Critical backup", "Laughed at the deputy boss, his 'backup' behind the shelf had a title with a nine at the end. I said it out loud. First he went red, then white. I am on two mailing lists fewer as of today."] 
            }
        ]
    },
    {
        id: "srv_illegal_2c",
        title: "Bandwidth War",
        reqStory: "path_illegal_share",
        text: "You notice your Bitcoin miner slowing down. The deputy boss is evidently streaming 4K content on the hidden server again. The fans howl like jet engines.",
        opts: [
            { 
                t: "Overclock everything", 
                m: 5, l: -5, a: 10, b: -10, 
                r: "You turn the voltage up. There is a smell of scorching and both processes run smoothly. Let us hope the building does not burn down.",
                d: ["Overclocked", "The deputy boss watches in 4K, and my miner gets slow, we share the room behind the shelf. I turned everything right up. Now we are both running smoothly. The wall is so warm that two people are having their break against it."] 
            },
            { 
                t: "Throttle his processes", 
                m: 10, l: -10, a: -15, b: 10,
                r: "You prioritise your own traffic on the router with QoS. His stream now buffers every 3 seconds. Somewhere in the office you hear a howl of frustration. Glorious.",
                d: ["Every three seconds", "Throttled the deputy boss's line in the secret room, his film now stops every three seconds. Up on the second floor somebody screamed. A minute later, again. I looked at my watch, and it fits."] 
            },
            { 
                t: "A ceasefire by chat", 
                m: 5, l: 5, a: -5, b: -5, 
                r: "You open `notepad.exe` on the server and write: '50/50 split of resources?'. He replies: 'Deal. But wipe the history.' Honour among thieves.",
                d: ["50/50", "Left the deputy boss a message on his secret server, asking if we could share. 'Deal. But wipe the history.' He added a smiley and deleted it again, you could watch him do it."] 
            }
        ]
    },
    {
        id: "srv_raccoon_1",
        title: "The Masked Bandit",
        text: "The door is open. A fat raccoon is sitting on the main switch, gnawing with relish at a yellow fibre cable. It looks at you, hisses and shows no sign of leaving.",
        opts: [
            { 
                t: "Sacrifice the doughnut as a bribe", 
                rem: "donut",
                next: "path_raccoon_bribe", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "You throw the doughnut out into the corridor. The raccoon smells the fat, lets go of the cable and waddles off after the pastry. You shut the door quickly.",
                d: ["After the pastry", "A raccoon was sitting on the switch, chewing the fibre cable. I threw my doughnut out into the corridor. He went after it, in no hurry. At the corner he turned round and looked at me as if he now knew where I live."] 
            },
            { 
                t: "Door shut, eyes shut, hope", 
                next: "path_raccoon_ignore", 
                m: 2, l: 20, a: 0, b: 5, 
                r: "You pull the door quietly to and lock it. 'Not my problem. The night shift can deal with it.' You walk away whistling.",
                d: ["The night shift can deal with it", "There is a raccoon in the server room, and I locked the door from the outside. We have no night shift. He pressed the handle once from inside, I had not expected that."] 
            },
            { 
                t: "Assert dominance with the hammer", 
                req: "hammer",
                next: "path_raccoon_fight", 
                m: 10, l: -10, a: 20, b: 10, 
                r: "You draw back to strike! 'Clear off, you trash panda!' The raccoon does a Matrix dodge. CLANG. Your hammer hits the rack with full force. The raccoon flees, laughing.",
                d: ["Matrix", "Swung the hammer at a raccoon that was sitting on the switch. He bent to one side. I hit Rack 2. It rang for a long time, and he only left when the note was over."] 
            }
        ]
    },
    {
        id: "srv_raccoon_2a",
        title: "Stocktake Damage",
        reqStory: "path_raccoon_fight",
        text: "The head of IT is standing in front of Rack 2. There is an enormous dent in the metal, at exactly the height of a hammer. He gives you a questioning look. 'Tell me... do we have poltergeists in here?'",
        opts: [
            { 
                t: "'It was the raccoon!'", 
                m: 5, l: 0, a: 5, b: 10, 
                r: "'A raccoon with superhuman strength!' The head of IT shakes his head. 'Miller, cut down on your medication.' He does not believe a word of it.",
                d: ["Superhuman strength", "There is a dent in Rack 2 in the shape of my hammer. That was the raccoon, I said. I should cut down on my medication. He measured the height of it and then went and stood next to me."] 
            },
            { 
                t: "Cover the damage with a sticker", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "You stick an 'Intel Inside' label over the dent. 'Good as new, boss.' He narrows his eyes and lets it pass.",
                d: ["Intel Inside", "Stuck a label over the dent in Rack 2, 'Intel Inside'. It is still there, only shiny now. The head of IT ran a finger across it. 'Feels older,' he said."] 
            },
            { 
                t: "Confess and beat it out", 
                req: "hammer", 
                m: 30, l: -10, a: 0, b: -5, 
                r: "You explain the fight. Then you spend 30 minutes hammering the panel flat again from the inside. It is loud and it is embarrassing.",
                d: ["Beaten out", "Confessed to the fight with the raccoon and hammered out the dent in Rack 2 from the inside. Thirty minutes. The whole building heard it. In the canteen somebody was tapping the rhythm on his tray."] 
            }
        ]
    },
    {
        id: "srv_raccoon_2b",
        title: "The Regular",
        reqStory: "path_raccoon_bribe",
        text: "You hear scratching at the server room door. The raccoon is back. It has polished off the doughnut and apparently brought friends. Three raccoons are waiting for a refill.",
        opts: [
            { 
                t: "Call Egon the caretaker", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Egon comes. 'Ah, but they are sweet!' He feeds them the remains of his sandwiches. Now there is a raccoon colony outside IT. They do leave the cables alone.",
                d: ["Three raccoons", "The raccoon I had thrown the doughnut to {since} was back, with two more. Egon gave them his sandwiches. Now they are sitting in a row outside the door. The fat one lets the others go first."] 
            },
            { 
                t: "Scare them off with the fire extinguisher", 
                req: "fire_ext", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "PFFFFT! A cloud of CO2 ends the party. The beasts run off. The corridor looks like a ski resort and you have to sweep.",
                d: ["Like a ski resort", "Three raccoons outside the server room, and I took the fire extinguisher. Then the corridor was white. I swept, and followed the paw prints. They lead to the canteen, and none of them lead out again."] 
            }
        ]
    },
    {
        id: "srv_raccoon_2c",
        title: "Biohazard",
        reqStory: "path_raccoon_ignore",
        text: "The monitoring reports 'Temperature Critical'. You open the server room door. The stench is appalling. The trapped raccoon, in its fear, has defecated onto the mainframe fan. The result has been distributed around the entire room.",
        opts: [
            { 
                t: "Force the apprentice to clean it",
                rep: { "Kevin": -20 }, 
                m: 5, l: 10, a: -5, b: 10, 
                r: "Kevin has to go in wearing a protective suit. He cries while he does it. You stand outside and give instructions. Your karma drops through the floor. Your hands stay clean.",
                d: ["Kevin in a protective suit", "The raccoon I had locked in {since} was frightened, and then it hit the fan. I sent Kevin in, in the suit. He cried, the visor steamed up. I told him through the door where there was some more."] 
            },
            { 
                t: "Clean it yourself - penance is penance",
                m: 120, l: -50, a: 20, b: -10, 
                r: "Two hours. Toothbrush. Disinfectant. You question every life decision that led you here.",
                d: ["With a toothbrush", "Cleaned the server room for two hours, the raccoon had been locked in there, by me. With a toothbrush, right to the back of the last rack. It is not my toothbrush. I noticed that when I went to put it back."] 
            },
            { 
                t: "Seal the room and apply to work from home",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 20, a: 0, b: 20, 
                r: "'Health risk! Nobody goes in!' You flee. The problem will escalate tomorrow. Today you are free.",
                d: ["Room sealed", "There is tape across the server room door now, 'health risk', a raccoon had been in there for two hours. I am working from home. Kevin sent a photo. I did not enlarge it."] 
            }
        ]
    },
    {
        id: "srv_floppy_1",
        title: "A Message in a Bottle from the Past",
        text: "You find a 3.5-inch floppy disk labelled 'EMERGENCY PLAN 1999'. A note is stuck to it: 'If everything is on fire, press this button.' Next to it, on the wall, is a red, dusty mushroom-head button.",
        opts: [
            { 
                t: "Just press the button", 
                next: "path_floppy_button", 
                m: 5, l: 10, a: -20, b: 100, 
                r: "CLICK. A hiss. The old halon suppression system discharges! The oxygen is drawn out of the room. You hold your breath and stumble out. This will be expensive.",
                d: ["If everything is on fire", "Next to a floppy from 1999 there was a red button, and nothing was on fire, but I pressed it. The old halon system came on. I held my breath and looked for the door. One forgets how many racks we have."] 
            },
            { 
                t: "Read the floppy", 
                req: "manual",
                next: "path_floppy_read", 
                m: 30, l: -5, a: 0, b: -10, 
                r: "Thanks to the manual you can load the ancient drivers. The drive rattles like a coffee grinder and you get at the data.",
                d: ["EMERGENCY PLAN 1999", "Read a floppy from the server room, with the drivers out of the Windows 95 manual. The drive sounded like a coffee grinder. Files came out. Kevin asked why I was holding the save icon."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "You let the red button be red. Some things are better left untouched. On with the round.",
                d: ["Left it red", "On the server room wall is a red button, 'If everything is on fire', and I did not press it. I only wiped off the dust, with my sleeve, very carefully, from the side."] 
            }
        ]
    },
    {
        id: "srv_floppy_2a",
        title: "The Bill from the Authorities",
        reqStory: "path_floppy_button",
        text: "Sirens outside. The appliance has arrived because the sensors reported 'oxygen loss'. The officer in charge gives you a stern look. 'Who set it off?'",
        opts: [
            { 
                t: "Plead a technical fault", 
                m: 15, l: 0, a: 5, b: 10, 
                r: "'These old systems... ticking time bombs!' The firefighter nods. 'Aye, halon has been banned for 20 years. That has to come out anyway.' You get off with a caution.",
                d: ["Ticking time bombs", "The fire brigade came, because of the red button. A defect, I said. Halon has been banned for twenty years. The officer wrote me out a caution and then asked if he could have a look at the button."] 
            },
            { 
                t: "Disappear in the chaos", 
                m: 5, l: 10, a: -5, b: 20, 
                r: "You use the chaos and disappear. The bill for €3,000 in call-out costs lands with the IT department as a lump sum. Your budget weeps.",
                d: ["Three thousand euros", "I left in the confusion with the fire brigade, nobody asked who had pressed the button {since}. The bill came to IT. Three thousand euros. I put it in my own pigeonhole and then acted surprised."] 
            },
            { 
                t: "Use the smoke machine as an excuse", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "'We are only testing stage effects for the Christmas party!' The firefighter is baffled, packs up and leaves. Sheer nerve wins.",
                d: ["Stage fog", "We are testing effects for the Christmas party, I told the fire brigade, it was halon. The officer packed up. At the door he asked what we were putting on. 'The nativity,' I said."] 
            }
        ]
    },
    {
        id: "srv_floppy_2b",
        title: "The Y2K Patch",
        reqStory: "path_floppy_read",
        text: "You go through the files on the floppy. No high scores. There is one file called 'Y2K_FIX_FINAL.BAT'. A script meant to prevent the year 2000.",
        opts: [
            { 
                t: "Format the floppy", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You wipe the lot and save your own holiday photos onto it. 1.44 MB of storage reclaimed. Pure pragmatism.",
                d: ["1.44 MB", "Wiped the rescue plan for the year 2000 off a floppy and saved my holiday pictures on it. One fits, if you make it smaller. It shows a beach, or a wall."] 
            },
            { 
                t: "Run it out of curiosity", 
                m: 10, l: -10, a: 10, b: 50, 
                r: "You click on it. The system date jumps to 01/01/1900. Every certificate becomes invalid. Accounts crashes. Retro, though!",
                d: ["The first of January 1900", "On the old floppy was a file called 'Y2K_FIX_FINAL.BAT', and I ran it. Now we have 1900. None of Ms Elster's invoices is due yet. My holiday account stands at minus 43,000."] 
            },
            { 
                t: "Study the ancient code", 
                m: 60, l: -20, a: 0, b: -5, 
                r: "You study the ancient code. It is spaghetti code of the finest vintage, and you pick up a trick for manipulating the server logs. (Skill improved)",
                d: ["Spaghetti from 1999", "Read the old code that was meant to prevent the year 2000. In the middle there is a comment: 'Sorry, it is three in the morning.' One line shows how to make something vanish from the logs. That one I copied out."] 
            }
        ]
    },
    {
        id: "srv_loot_box_1",
        title: "The Open Toolbox",
        text: "An outside engineer has forgotten his box next to Rack 3. It stands open like a treasure chest. You can see useful things that make your IT heart beat faster.",
        opts: [
            { 
                t: "Take the screwdriver", 
                loot: "screw", 
                next: "path_loot_screw", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "A high-quality branded cross-head with a magnetic tip. It sits well in the hand. Now it sits in your bag.",
                d: ["With a magnetic tip", "Took a cross-head screwdriver out of an engineer's open box beside Rack 3. It has a magnetic tip. Two paper clips and my pass are now hanging from it."] 
            },
            { 
                t: "Leave it standing there", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You resist the temptation. You have enough clutter on your desk already.",
                d: ["Left standing", "Beside Rack 3 stood an open toolbox, very well sorted. I took nothing. I only touched everything once."] 
            },
            { 
                t: "Pocket the cable ties", 
                loot: "zip_ties", 
                next: "path_loot_zip", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "A pack of 100 black cable ties. Worth their weight in gold for the cable management at home! Into the bag with them, quickly.",
                d: ["A hundred of them", "Took a pack of cable ties out of an engineer's box, a hundred, black. At home I have four cables. I have been wondering ever since what else one could tie."] 
            }
        ]
    },
    {
        id: "srv_loot_box_2a",
        title: "The Return",
        reqStory: "path_loot_zip",
        text: "The engineer comes running up. He is sweating and looks extremely stressed. 'Damn it, where has that pack of cable ties gone? I am already late for my next customer!' He looks at you.",
        opts: [
            { 
                t: "Blame Kevin",
                rep: { "Kevin": -10 }, 
                m: 2, l: 5, a: -10, b: 0, 
                r: "'I think the apprentice had a tidy-up earlier...' The engineer shakes his head. 'No time to argue.' He clears off. You still have the loot.",
                d: ["The apprentice had a tidy-up", "The engineer was looking for his cable ties, and I said Kevin had been tidying up. Kevin never tidies up. The man had no time. A black end was sticking out of my pocket, and I put my hand over it."] 
            },
            { 
                t: "'I did not see anything.'", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "You raise your hands apologetically. 'Maybe the cleaning crew tidied up?' He swears, grabs his box and runs off. Your conscience pinches, briefly.",
                d: ["The cleaning crew?", "I did not see anything, I told the engineer, with the cable ties already in my pocket. He ran off to his next customer. His box came open on the way, you could hear it as far as the gate."] 
            },
            { 
                t: "'Find' the cable ties and hand them back", 
                rem: "zip_ties",
                m: 5, l: -5, a: -5, b: 0, 
                r: "'Oh, these were on the floor here. I was just about to secure them.' He breathes out. 'Cheers, mate! You are saving my backside.' And he is gone.",
                d: ["On the floor here", "Gave the engineer back the cable ties I had taken {since}. They were on the floor, I said. 'You are saving my backside.' As a thank-you he gave me five of them."] 
            }
        ]
    },
    {
        id: "srv_loot_box_2b",
        title: "The Missing Tool",
        reqStory: "path_loot_screw",
        text: "The engineer rummages frantically in his box. 'My Wera cross-head! The good one! Have you seen it? Without that I cannot get the customer's rack open!' He is close to despair.",
        opts: [
            { 
                t: "Whistle innocently", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "'Nope. Was it important?' He tears at his hair. 'Damn it!' He runs out swearing. You now have a superb tool and bad karma.",
                d: ["Was it important?", "An engineer was missing his cross-head, and I looked at the ceiling and whistled. He tore his hair. The screwdriver was up my sleeve, it is cold and longer than you would think."] 
            },
            { 
                t: "Hand it back", 
                rem: "screw",
                m: 5, l: 0, a: -5, b: 10, 
                r: "You pull it out of your bag. 'I only borrowed it.' He nearly snatches it out of your hand. 'Do not do that! But thank you.'",
                d: ["Only borrowed", "Gave back the cross-head I had borrowed from the box {since}. 'Do not do that! But thank you.' He wiped it. My two paper clips were still on it, and those he kept."] 
            },
            { 
                t: "'Help' him look", 
                m: 15, l: -5, a: 0, b: -10, 
                r: "You help him look for 15 minutes (while it is in your bag). 'Hopeless,' he says, resigned, and goes. You are a monster.",
                d: ["Helped him look", "Spent a quarter of an hour helping an engineer look for his cross-head, it was in my pocket. We looked under every rack. He gave me the torch and said I had the better eyes."] 
            }
        ]
    },
    {
        id: "srv_found_stuff",
        title: "Suspicious Finds",
        text: "There is stuff lying about between Rack 3 and Rack 4. It looks as though somebody left in a hurry.",
        opts: [
            { 
                t: "Take the heavy hammer", 
                loot: "hammer", 
                next: "found_hammer_2",
                m: 5, l: 5, a: 0, b: 0, 
                r: "A 500g engineer's hammer. On the handle, in marker pen: 'HARD RESET'. A reassuring tool to have in the server room.",
                d: ["HARD RESET", "Between Rack 3 and Rack 4 lay a hammer, 'HARD RESET' it says on the handle. I took it with me. As I walked back along the aisle one of the servers went quieter. That may be chance."] 
            },
            { 
                t: "Take the expensive headphones", 
                loot: "headphones", 
                next: "found_headphones_2",
                m: 5, l: 5, a: 0, b: 0, 
                r: "Sennheisers, noise-cancelling. Very smart. They are still slightly warm and smell faintly of hair gel. Free is free, though.",
                d: ["Still slightly warm", "Found expensive headphones in the server room, they were still warm. They smell of hair gel. I put them on, and it was whale song. I listened to the end."] 
            }
        ]
    },
    {
        id: "srv_found_stuff_2a",
        title: "The Audiophiles",
        reqStory: "found_headphones_2",
        text: "You walk down the corridor in your new headphones. A colleague from Marketing (hipster beard, mate tea) stops you. 'Hey! Those are my Sennheisers! I have been looking everywhere for them!'",
        opts: [
            { 
                t: "Frighten him with hygiene", 
                m: 5, l: 5, a: 10, b: 0, 
                r: "'Really? I have got a fungal infection in my ear at the moment, that is why I am wearing them.' He goes pale, backs away and mutters: 'Keep them. Please. Burn them.' Victory!",
                d: ["Burn them", "A bearded man from Marketing wanted his headphones back, I was wearing them. Fungal infection, I said, in the ear. 'Keep them. Please.' It really has been itching since, on the left."] 
            },
            { 
                t: "Hand them back", 
                rem: "headphones",
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Oh, they were in the server room.' He snatches them out of your hand, wipes them pointedly on his shirt and puts them on. 'Unbelievable, the thieves in this place.' No thank you.",
                d: ["Wiped on his shirt", "Gave back the headphones I had found in the server room {since}. He wiped them on his shirt, both sides, and looked at me while he did it. Unbelievable, the thieves in this place. I agreed with him."] 
            },
            { 
                t: "'They are mine.'", 
                m: 2, l: 0, a: 5, b: 5, 
                r: "'That is the XP-500 model. Mine.' He stares at you suspiciously. 'Mine had a scratch on the headband...' You move on quickly, before he spots it.",
                d: ["The XP-500 model", "They are mine, I told somebody from Marketing, they were his headphones. His had a scratch on the headband. I now always walk so that he sees me from the right."] 
            }
        ]
    },
    {
        id: "srv_found_stuff_2b",
        title: "Percussive Maintenance",
        reqStory: "found_hammer_2",
        text: "You hear loud swearing from the server room. A former admin (retired) is standing in front of an old server that has hung. He slaps it with the flat of his hand. 'WHERE IS MY PERSUADER?!'",
        opts: [
            { 
                t: "Offer to help", 
                req: "hammer",
                m: 10, l: -5, a: -5, b: 5, 
                r: "'Let me.' You give the server one precise blow in the right place (power supply). It runs. The admin nods his approval. 'Good technique.'",
                d: ["Good technique", "A retired admin was hitting an old server in the server room with the flat of his hand. I showed him where. Power supply, bottom left. It ran. He said 'Good technique' and signed a piece of paper, I do not know which."] 
            },
            { 
                t: "Walk away quickly", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Do not get involved, whatever you do. Behind you, you hear him start kicking the server. You stroke your new hammer.",
                d: ["The persuader", "An old admin was looking for his 'persuader' in the server room, and I had it in my jacket. 500 grams, 'HARD RESET'. I walked away quickly. Then he kicked, in time, for about two minutes."] 
            },
            { 
                t: "Give the hammer back", 
                rem: "hammer",
                m: 5, l: 0, a: -5, b: 5, 
                r: "You hand him the hammer. He grins nastily. 'Thanks.' CLANG! He hits the case once, hard. The hard disk spins up again. 'There we are.'",
                d: ["There we are", "Gave the old admin back his hammer, {since} I had found it between the racks. A single blow. The disk started up. 'There we are.' He is retired and only comes in for the difficult cases, he says."] 
            }
        ]
    },
    {
        id: "srv_loose_rack_1",
        title: "The Wobbly Rack",
        text: "Rack 5 is vibrating alarmingly in time with the fans. A load-bearing bolt is missing. If that goes over, it will domino the entire data centre.",
        opts: [
            { 
                t: "Secure it with cable ties", 
                req: "zip_ties",
                next: "path_rack_zip", 
                m: 5, l: 15, a: -5, b: 5,
                r: "Zip. You simply tie Rack 5 to Rack 4. That is what is known as 'structural redundancy' (or a bodge). It holds for now and looks wild.",
                d: ["Structural redundancy", "Rack 5 wobbles, so I tied it to Rack 4 with cable ties. Rack 4 is steady. Or it simply had not heard about it until now. They look as if they were holding hands."] 
            },
            { 
                t: "Look away and whistle", 
                m: 2, l: 10, a: -5, b: 10,
                r: "You turn round. If you cannot see it, it is not illegal. You simply hope that physics is on holiday today.",
                d: ["Physics is on holiday", "There is a bolt missing from Rack 5, and it sways in time with the fans. I turned round and whistled. Then I noticed that I was whistling in time as well."] 
            },
            { 
                t: "Bolt it down properly", 
                req: "screw",
                next: "path_rack_screw", 
                m: 25, l: -15, a: 5, b: -10,
                r: "You crawl about on the floor, align the rack and torque the bolt down. German craftsmanship. The thing does not move a millimetre any more.",
                d: ["Properly torqued", "Bolted Rack 5 down, properly, lying on my stomach. It does not move any more. I leaned against it to check and stayed like that for ten minutes. The old bolt was down there, it was made of plastic."] 
            }
        ]
    },
    {
        id: "srv_loose_rack_2a",
        title: "The Cleaning Accident",
        reqStory: "path_rack_screw",
        text: "A loud BANG! The cleaning crew have rammed Rack 5 at full speed with the heavy polishing trolley. Thanks to your bolt it held. The cleaner stares at the dent in shock.",
        opts: [
            { 
                t: "Tear a strip off him", 
                m: 5, l: 0, a: -20, b: 5, 
                r: "You shout at him for 5 minutes. It feels good! Your aggression evaporates completely. He apologises a thousand times.",
                d: ["Five minutes of shouting", "The cleaning trolley ran into Rack 5, and it held, because {since} I had bolted it down. I shouted all the same. Five minutes. The man apologised until I no longer knew what for. Then we looked at the dent together."] 
            },
            { 
                t: "Stay cool and check the kit", 
				rep: { "Dr. Wichtig": 2 },
                m: 15, l: -5, a: 5, b: -15, 
                r: "'It is fine, chief. That will hold.' You check the logs. No outages. The boss sees it and nods his approval. 'Good work, Miller. Solidly built.'",
                d: ["Solidly built", "A bang, the cleaning trolley was stuck in Rack 5. Not a single outage. The boss shook the rack, and when it did not wobble, he shook it again. 'Solidly built, Miller.' It was one bolt."] 
            },
            { 
                t: "Demand compensation", 
                m: 10, l: 5, a: 10, b: 0, 
                r: "You demand €20 for the paint damage. He hands it over, shaking. An arsehole you may be. A rich arsehole, though.",
                d: ["Twenty euros", "Demanded twenty euros from the cleaner for a dent in the rack. He gave me them, his hand was shaking. The note is still in my drawer. I have picked it up twice and bought nothing with it."] 
            }
        ]
    },
    {
        id: "srv_loose_rack_2b",
        title: "The Great Hum",
        reqStory: "path_rack_zip",
        text: "A deep droning fills the room. Your cable ties have transferred the vibration from Rack 5 to Rack 4. Now both are resonating together and making a hellish racket.",
        opts: [
            { 
                t: "Snip it all off again", 
                m: 20, l: -10, a: 20, b: -5, 
                r: "You have to undo your own bodge. You swear, cut yourself on the plastic and take forever. Convenience always sends its bill in the end.",
                d: ["Snipped it all off again", "Rack 4 and Rack 5 have been humming together, because {since} I had tied them up. I cut them loose again, and my thumb as well. The floor is full of little black ends. They go straight through a sock."] 
            },
            { 
                t: "Earplugs in and ignore it", 
                req: "headphones",
				rep: { "Dr. Wichtig": -2 },
                m: 2, l: 20, a: -10, b: 20, 
                r: "You put the noise-cancelling headphones on. Cotton wool around the world at last. At some point the boss is in the room bellowing something, but you cannot hear him. He looks furious.",
                d: ["Cotton wool round the world", "The server room is humming because I tied two racks together, and I put the headphones on. Then the boss was standing there moving his mouth. I said 'gladly'. That was probably not the question."] 
            },
            { 
                t: "More cable ties!", 
                rem: "zip_ties",
                m: 5, l: 10, a: 0, b: 10, 
                r: "More is more. You lash everything down so tightly that the plastic turns white. The noise rises, almost to a whistle. There is less wobble, though.",
                d: ["More cable ties", "Fought the humming of Rack 4 and Rack 5 with even more cable ties. The hum has turned into a whistle, a high B flat. Out in the street a dog stopped."] 
            }
        ]
    },
    {
        id: "srv_cable_mess_1",
        title: "The Cable Nightmare",
        text: "Behind Rack 3 a bundle of fibre cable hangs dangerously close to the spinning fan. One gust and there will be shredded data (in the literal sense).",
        opts: [
            { 
                t: "Just tape the bundle down", 
                req: "tape",
                next: "path_cable_tape", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "You simply stick the bundle to the side panel. 'That will hold,' you murmur. It looks ugly. The danger is averted for now.",
                d: ["That will hold", "A bundle of cables was hanging in front of the fan behind Rack 3, and I taped it to the wall. That will hold, I said. There was nobody there. I said it again, a bit louder."] 
            },
            { 
                t: "Break the fan guard out", 
                next: "path_cable_break", 
                m: 2, l: 10, a: 10, b: 15, 
                r: "CRACK. You rip the guard off in front of the fan. There is more room for the cables now, and the fan spins in the open like a shredder.",
                d: ["CRACK", "Broke the guard out in front of the fan in Rack 3 so that the cables have room. It turns freely now. It sucked in my tie, only for a moment. It is slightly shorter."] 
            },
            { 
                t: "Tie them neatly to one side", 
                req: "zip_ties",
                m: 15, l: -10, a: 0, b: -5, 
                r: "You take your time and lay the cables properly in the guide channel. Click, click. That will hold for eternity. Prussian order in the rack.",
                d: ["Click, click", "Laid the fibres behind Rack 3 in the duct, neatly, one after another. Each of them clicks. At the last one I was a little sad, so I took it out and did it again."] 
            }
        ]
    },
    {
        id: "srv_cable_mess_2a",
        title: "Sticky Heat",
        reqStory: "path_cable_tape",
        text: "The server has run hot. Your tape adhesive has liquefied. The cable bundle has come loose and is now slapping rhythmically against the fan. CLACK-CLACK-CLACK.",
        opts: [
            { 
                t: "Shut the door", 
                m: 2, l: 10, a: -5, b: 10, 
                r: "With the door shut you can hardly hear the clacking. Problem solved (for you).",
                d: ["Door shut", "Behind Rack 3 a cable bundle is slapping against the fan, the glue has melted. Clack, clack, clack. I shut the door. At lunch I noticed that I was chewing to the same beat."] 
            },
            { 
                t: "Fetch the cable ties after all", 
                req: "zip_ties", 
                m: 20, l: -10, a: 5, b: 0, 
                r: "You have to scrape the adhesive residue off first before you can do it properly. Twice the work, because once it was supposed to be easy.",
                d: ["Bits of glue", "Scraped off the melted glue I had put up behind Rack 3 {since}, and fetched cable ties after all. It took three times as long. There is a label stuck to my elbow: 'Rack 3, rear'."] 
            },
            { 
                t: "Just more tape over the top", 
                req: "tape", 
                m: 5, l: 5, a: 0, b: 5, 
                r: "More tape helps more. You wrap up half the server. It ends up looking embalmed. The noise is gone.",
                d: ["Embalmed", "The old tape behind Rack 3 did not hold, so I wound new tape over it. And then some more. You can hardly see the server. Kevin asked if it had been found in the pyramid."] 
            }
        ]
    },
    {
        id: "srv_cable_mess_2b",
		char: "Kevin",
        title: "The Finger Shredder",
        reqStory: "path_cable_break",
        text: "A scream from the server room! Kevin only wanted to feel how strong the draught was. With the guard gone, the fan caught his index finger.",
        opts: [
            { 
                t: "Tell him not to make a fuss", 
                rep: { "Kevin": -5 },
                m: 5, l: 5, a: 5, b: 10, 
                r: "'It is only a flesh wound. It builds character.' You give him a tissue. He goes off sulking.",
                d: ["Only a flesh wound", "Kevin put his finger in the fan I had taken the guard off {since}. He only wanted to feel it. I gave him a tissue. He carried the finger pointing upwards all day, as if he had a question."] 
            },
            { 
                t: "Fetch the first aid kit", 
                rep: { "Kevin": 5 },
                m: 10, l: 0, a: -5, b: 0, 
                r: "It is bleeding like anything. You patch him up. 'Do not tell the boss!' you whimper. Kevin nods through his tears.",
                d: ["Do not tell the boss", "Bandaged Kevin's index finger, it got into the fan with no guard. That it has no guard is my doing. We both said 'do not tell the boss', at the same time. The bandage came out very big, it fits through no sleeve."] 
            }
        ]
    },
    {
        id: "srv_door_stuck_1",
        title: "The Sticking Door",
        text: "The card reader beeps green, but the door handle will not move. The mechanism is jammed. Inside, the servers are blinking, and you need to get in.",
        opts: [
            { 
                t: "One aimed blow with the hammer", 
                req: "hammer",
                next: "path_door_hammer", 
                m: 5, l: -5, a: -10, b: 10, 
                r: "CLANG. One precise blow on the lock cylinder. Something cracks, then the door swings open. The handle hangs crooked. You are in.",
                d: ["One precise blow", "The server room door was stuck, the reader beeped green. One blow with the hammer on the cylinder. It opened. The handle points downwards now, like somebody who has given up."] 
            },
            { 
                t: "Strip the lock down and grease it", 
                req: "screw",
                next: "path_door_screw", 
                m: 30, l: -10, a: 5, b: 0, 
                r: "You unscrew the cover plate, straighten the springs and grease the bolt. Professional work. The door glides open and shut without a sound.",
                d: ["Greased", "Took the server room lock apart and greased it, it was sticking. Now the door glides without a sound. I opened and shut it so often that the light inside could not keep up."] 
            },
            { 
                t: "Throw your shoulder at it", 
                next: "path_door_force", 
                m: 10, l: 0, a: 20, b: 5, 
                r: "BAM! Your shoulder burns like fire. The door does not move a millimetre. You kick it in a rage and set off the tamper alarm.",
                d: ["With my shoulder", "Threw myself at the server room door, because it was stuck. It still is. Then I kicked it, and the alarm went off. A colleague stopped and said: 'It says pull.'"] 
            }
        ]
    },
    {
        id: "srv_door_stuck_2a",
        title: "The Security Engineer",
        reqStory: "path_door_hammer",
        text: "An engineer from the security firm is standing at the door examining the dent in the metal. He is taking photographs for the report. 'Looks like vandalism. Or a bear attack.'",
        opts: [
            { 
                t: "Blame it on 'metal fatigue'", 
                m: 5, l: 0, a: 0, b: 5, 
                r: "'The metal must have been brittle.' The engineer laughs drily. 'Of course. And the hammer print is art, is it?' The bill for the cylinder will be steep.",
                d: ["Metal fatigue", "The engineer photographed the dent in the door I had hammered open {since}. The metal was brittle, I said. 'And the hammer print?' You can even read the make, back to front."] 
            },
            { 
                t: "Distract him with coffee", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "You distract him with coffee and small talk. He writes 'mechanical defect' in the report instead of 'wilful damage'. Lucky.",
                d: ["Mechanical defect", "Brought an engineer a coffee so that he would not look too closely at the hammer mark on the server room door. He has twins. The report says 'mechanical defect'. There is a coffee stain under the full stop."] 
            },
            { 
                t: "Just leave", 
                m: 2, l: -5, a: 0, b: 0, 
                r: "You let him work. Later you find an invoice on your desk for 'locking system replacement (emergency call-out)'.",
                d: ["Emergency call-out", "Left the engineer alone with the dented door. Later there was an invoice on my desk, 'locking system replacement', emergency rate, with travel. He came from the building across the road."] 
            }
        ]
    },
    {
        id: "srv_door_stuck_2b",
        title: "Warranty Void",
        reqStory: "path_door_screw",
        text: "The security engineer is here because the 'case open' sensor tripped. He checks the lock. 'Hang on... that runs better than it did from the factory. Did you grease this?'",
        opts: [
            { 
                t: "Nod proudly", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "'I am in the trade.' The engineer nods his approval. 'Not bad. Strictly speaking the warranty is void now. I shall turn a blind eye.'",
                d: ["Better than new", "The engineer wanted to know who had greased the lock, it runs better than new. I am in the trade, I said. The warranty is void. He pressed the handle three more times, just because, and smiled."] 
            },
            { 
                t: "Look innocent", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "'No idea, it was like that already.' He shrugs. 'Well, if it works I shall not write a report.' Case closed.",
                d: ["It was like that already", "A sensor in the server room door had reported that somebody opened the lock. It was like that already, I said. My hands were black with grease. He shook them and wrote no report."] 
            }
        ]
    },
    {
        id: "srv_door_stuck_2c",
        title: "The Emergency Opening",
        reqStory: "path_door_force",
        text: "The engineer arrives, irritated. The tamper alarm is still howling. You are holding your aching shoulder. 'Did you try to run the door down? That is reinforced concrete, genius.'",
        opts: [
            { 
                t: "Shout at him: 'Get a move on!'", 
                m: 5, l: 0, a: -15, b: 10, 
                r: "Your shoulder hurts and you are angry. He deliberately works more slowly. 'Good tools take time,' he grins. You seethe.",
                d: ["Good tools take time", "Shouted at the engineer to get a move on, the alarm had been howling for half an hour, and {since} I had set it off myself. He got slower. He breathed on every screw, one at a time."] 
            },
            { 
                t: "Fight the frustration with the chocolate bar", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "You eat a snack while he works. Watching is remarkably relaxing, as long as you have not yet seen the invoice.",
                d: ["A chocolate bar", "Ate a chocolate bar and watched somebody drill open the door I had not managed to kick in. The alarm was going as well. I offered him half, he had one hand free, and his mouth."] 
            },
            { 
                t: "Watch him drill it out", 
                m: 45, l: 15, a: 5, b: -10, 
                r: "It takes him an eternity to drill the bolt out. You stand beside him, useless. That time is gone from your day.",
                d: ["Stood beside him", "Watched an engineer drill out the bolt of the server room. My shoulder hurt, and he took for ever. Once he gave me the drill to hold. I held it very well."] 
            }
        ]
    },
    {
        id: "srv_leak_1",
        title: "The Leaking Pipe",
        text: "Drip... drip... A condensate pipe from the air conditioning is leaking. It drips in slow motion straight into the ventilation slots of the €50,000 core switch. Every drop a potential write-off.",
        opts: [
            { 
                t: "Wrap it in duct tape", 
                req: "tape",
                next: "path_leak_tape", 
                m: 5, l: 0, a: -5, b: -10, 
                r: "You wind tape around the spot until nothing drips any more. Sealed! For today, at least. And temporary fixes are known to outlive civilisations.",
                d: ["Tight", "A pipe of the air conditioning was dripping on the expensive switch. I wound duct tape round it until nothing more came. Four layers. It looks as if the pipe had a muscle."] 
            },
            { 
                t: "Put a bin underneath", 
                next: "path_leak_bucket", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "Pling... pling... You fetched the bucket from the kitchen. It needs emptying every 2 hours. The hardware stays dry, and your nerves suffer under the noise.",
                d: ["Pling", "I put the kitchen bin under the dripping pipe in the server room. Pling. Every eight seconds. While I am writing I wait for the next one, and then it comes just when I"] 
            },
            { 
                t: "'Straighten' the pipe with the hammer", 
                req: "hammer",
                next: "path_leak_hammer", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "You set the hammer against it as a lever and push. CRACK! The rotten pipe snaps clean off. A wave of cold water pours over the rack. Catastrophe!",
                d: ["Straightened", "A pipe was dripping on the switch, and I meant to straighten it with the hammer. It snapped off. The water was very cold and came all at once. I still had the end of the pipe in my hand while I tried to explain it to Kevin."] 
            }
        ]
    },
    {
        id: "srv_leak_2a",
        title: "The Water Bomb Hazard",
        reqStory: "path_leak_tape",
        text: "You go and look at your tape construction. The water has backed up. The tape has stretched and now forms a taut bladder, a litre heavy, directly above the server. It looks like an udder.",
        opts: [
            { 
                t: "Wind more tape around it", 
                req: "tape", 
                m: 5, l: 10, a: 0, b: 5, 
                r: "You stabilise the bladder with yet more tape until a cocoon has formed. Let us hope it never bursts.",
                d: ["A cocoon", "My tape on the pipe has grown a bubble with a litre of water in it, right above the server. I wound more tape round it. It moves when you walk past. Kevin asks when it will hatch."] 
            },
            { 
                t: "Bowl underneath and run", 
                m: 2, l: 5, a: -5, b: 10, 
                r: "If that bursts you do not want to be in the room. You put a bowl on the floor to quiet your conscience and flee.",
                d: ["A bowl", "A bubble of water is hanging over the server, in the tape I had wound round the pipe {since}. I put a cereal bowl underneath and ran. The bowl is from the kitchenette, it has a bear on the inside."] 
            },
            { 
                t: "Pierce it carefully and drain it", 
                req: "screw",
                m: 15, l: -5, a: 5, b: 0, 
                r: "Very carefully... JAB. You catch the jet in a cup. It takes 20 cups, and the bladder is gone. Precision work.",
                d: ["Twenty cups", "Pierced a water bubble in the server room, very carefully, and caught it in cups. Twenty of them. Then they were all standing on the rack. Holger came in and took one before I could say anything."] 
            }
        ]
    },
    {
        id: "srv_leak_2b",
        title: "Flooded Out",
        reqStory: "path_leak_bucket",
        text: "You come back into the server room. It is quiet. No more 'pling'. That is because the bucket is full and has overflowed. A large puddle is spreading towards the power distribution board.",
        opts: [
            { 
                t: "Put up a 'Caution - Wet Floor' sign", 
                m: 2, l: 15, a: -5, b: 10, 
                r: "Legally you are covered. Technically the distribution board is still standing in water. Your day is over, though.",
                d: ["Caution, wet floor", "The bucket under the pipe was full and running over, towards the power distributor. I put up the yellow sign. It floated for a bit. Then I left, on my heels."] 
            },
            { 
                t: "Mop the lot up", 
                m: 30, l: -20, a: 10, b: -5, 
                r: "You crawl about on the floor with paper towels. Your trousers get wet, your back aches. The easy road sends its bill immediately.",
                d: ["With paper towels", "It was quiet in the server room, no more pling, and I knew. The bucket I had put there {since} had run over. Three packs of paper towels. My knees now have the pattern of the raised floor."] 
            },
            { 
                t: "Call the cleaning crew", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "'Something has... er... leaked in here.' The cleaner rolls her eyes and clears it up anyway. You stand beside her offering unnecessary tips.",
                d: ["There is some more", "The cleaner wiped up the puddle from the air conditioning pipe, and I stood beside it. There is some more, I said. For quite a while the mop was held out to me, without a word."] 
            }
        ]
    },
    {
        id: "srv_leak_2c",
        title: "Water Damage Bingo",
        reqStory: "path_leak_hammer",
        text: "The water is running. The switch is blinking wildly. There is a smell of ozone. You have to act before the €50,000 of damage becomes official.",
        opts: [
            { 
                t: "Blame it on a roof leak", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "You photograph the broken pipe. 'Building defect! Act of God!' The insurers pay. Nobody asks about the hammer.",
                d: ["Building defect", "Took photos of the pipe I had broken off with the hammer {since}. Act of God, I wrote. The insurance pays. The hammer is lying there in the third picture, I decided not to send that one."] 
            },
            { 
                t: "Bury it in rice", 
                m: 15, l: 5, a: -15, b: 10, 
                r: "You tip the canteen rice into the server. Technically it achieves nothing; it does look as though you have a plan. The switch dies anyway.",
                d: ["Canteen rice", "The wet switch is lying in rice, from the canteen, two kilos. It was already cooked. The cook asked how many people it was for. The switch died all the same, it smells of curry now."] 
            },
            { 
                t: "Dry it with a hairdryer", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "You blow-dry the circuit boards. It takes forever. The lights actually come back on! A miracle (or luck). Corrosion is a problem for later.",
                d: ["Hairdried", "Dried the wet core switch with the hairdryer, board by board. The lights came back on, one after another. I set the hairdryer to 'cold' and held it a little longer, to finish off."] 
            }
        ]
    },
    {
        id: "srv_pw_list_1",
        title: "Hidden Note",
        text: "A yellowed note is stuck behind Rack 5 with sticky tape. On it, in spidery handwriting: 'TOP SECRET - ADMINS ONLY'. The note looks as though it has hung there since Windows 95.",
        opts: [
            { 
                t: "Leave it hanging, reverently", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You press the tape down again. This is IT archaeology and part of the cultural heritage. Anyone who removes it probably deletes the backup by accident too.",
                d: ["TOP SECRET", "There is an old note stuck behind Rack 5, 'ADMINS ONLY'. I pressed the sticky tape down again and did not read it. It has been there since Windows 95. I have been wondering ever since what it says."] 
            },
            { 
                t: "Decipher the note out of curiosity", 
                next: "path_pw_decipher", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "There are no passwords on it. It is your predecessor's legacy: 'I have hidden the internet in a black box right at the bottom of the rack. If Google is down, you have to shake the box. P.S.: Never trust the printer.' Wise words.",
                d: ["Never trust the printer", "Behind Rack 5 hangs a note from my predecessor. The internet is in a black box, right at the bottom, and if Google is down one has to shake it. And not to trust the printer. I looked across at the printer. It was on."] 
            }
        ]
    },
    {
        id: "srv_pw_list_2a",
		char: "Dr. Wichtig",
        title: "The Google Crash",
        reqStory: "path_pw_decipher",
        text: "A shout echoes through the firm: 'GOOGLE IS DOWN!' Panic breaks out. The senior admins hammer at consoles: 'DNS error! Backbone timeout!' Nothing helps. The boss turns red.",
        opts: [
            { 
                t: "Proceed logically and restart the router", 
				rep: { "Dr. Wichtig": -2 },
                m: 20, l: -10, a: 5, b: 0, 
                r: "You ignore the occult advice and restart the Cisco router. It achieves... nothing. 20 minutes later it comes back by itself. The boss grumbles, dissatisfied: 'That took far too long.'",
                d: ["Proceeded logically", "Google was down, the whole building was shouting, and I restarted the router instead of shaking the box the note talks about. It did not help. After twenty minutes it came back by itself. Down in the rack something was blinking."] 
            },
            { 
                t: "Distrust the printer", 
				rep: { "Dr. Wichtig": -10 },
                m: 5, l: 10, a: -20, b: 10, 
                r: "The note warned about the printer as well. You glare at the device while the firm loses money. The boss shouts: 'Miller! What are you doing?! Fix the Wi-Fi!' That meant trouble.",
                d: ["Distrusted the printer", "When Google went down, I remembered the note behind Rack 5 and looked at the printer. For a long time. The boss shouted, what was I doing. Then the printer put out a blank page, unasked."] 
            },
            { 
                t: "Shake the 'black box'", 
				rep: { "Dr. Wichtig": 10 },
                m: 5, l: -5, a: 15, b: -10, 
                r: "You crawl down and shake the dusty black box. CLACK. The LEDs jump to green. The internet is back! The boss claps you on the shoulder, delighted: 'Witchcraft, Miller! Good work, though!'",
                d: ["The black box", "Google was down, and I crawled under the rack and shook a black box. That was in the note I had read {since}. It clacked, and the internet was back. There is something loose in the box, about the size of a walnut."] 
            }
        ]
    },
    {
        id: "srv_label_fail",
        title: "The Electrician's Blunder",
        text: "You stare at the air conditioning control panel. A handwritten note is stuck over the dials: 'WARNING: The electrician was colour-blind! BLUE heats (Warm) and RED cools (Cold)! Do not touch, not being repaired until the next refit.'",
        opts: [
            { 
                t: "Ignore the note", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "You walk on. Colours are standardised, after all, are they not? What could possibly go wrong.",
                d: ["Colours are standardised", "There is a note on the air conditioning, the electrician was colour-blind, blue heats and red cools. I walked on. Three steps later I no longer knew which was which."] 
            },
            { 
                t: "Examine the system more closely", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Sure enough. The wires are swapped. Red goes to the compressor (Cold), blue to the heating coil (Warm). Completely absurd. Just as well you looked.",
                d: ["BLUE heats", "Looked behind the air conditioning, because of the note. It is right. Blue goes to the heating and red to the cooling, the electrician was colour-blind. His name is in the corner, in green. Perhaps he thought it was black."] 
            }
        ]
    },
    {
        id: "srv_port_warning",
        title: "The Warning Sign on the Switch",
        text: "There is an enormous sign stuck on the main switch over Port 42: 'DO NOT USE! Short-circuit risk! Plug anything in here and you fry the whole switch!'",
        opts: [
            { 
                t: "Straighten the sign", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Port 42 is evil. Understood. Just as well the sign is hanging there.",
                d: ["Port 42", "There is a sign on the big switch, over Port 42, plug anything in here and you fry the lot. The sign was crooked. I straightened it, and my elbow came very close to Port 41."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "You are in a hurry. Let us hope you keep it in the back of your mind anyway.",
                d: ["No time for signs", "There is an enormous sign on the switch, and I was in a hurry. Some port or other that one is not to use. It was a number with a four in it. Or the number was twenty-four, and then it is one with a two."] 
            }
        ]
    },
    {
        id: "srv_crying_elster",
		char: "Frau Elster",
        title: "Tears in the Server Room",
        text: "You hear a quiet whimpering behind Rack 4. It is Ms Elster from Accounts. She is sitting on the floor with her face buried in her hands. 'I cannot do all of this any more...' she whispers.",
        opts: [
            { 
                t: "'Everything all right with the balance sheet?'", 
                rep: { "Frau Elster": -5 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "She looks at you, appalled. 'Is work more important to you than people?!' She runs out in tears.",
                d: ["And the balance sheet?", "Ms Elster was sitting behind Rack 4, crying. Was everything all right with the balance sheet, I asked. She ran out. Her handkerchief was still lying on the floor, ironed, with an E on it."] 
            },
            { 
                t: "'How is Rüdiger?'",
                rep: { "Frau Elster": 10 },
                m: 15, l: 10, a: -20, b: -5, 
                r: "She looks up, surprised. A small smile appears. 'Rüdiger... yes, he is waiting at home. He needs his food.' She wipes the tears away. 'Thank you, Mr Miller. I shall go home to him now.' You have saved her day.",
                d: ["He is waiting at home", "Ms Elster sat crying in the server room, behind Rack 4. I asked how Rüdiger was. Then she looked up. He needs his food. She went home, in the middle of the day, and she has never done that before."] 
            },
            { 
                t: "Quietly leave again", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You back out to the door and pull it shut as quietly as a server room door will shut. The hum of the racks covers the rest. Neither of you mentions it later.",
                d: ["Backwards to the door", "Somebody was crying in the server room, it was Ms Elster. I went out backwards, very quietly. Later at the copier she was just as formal as ever. But she let me go first."]
            }
        ]
    },
    {
        id: "srv_update_fail_1",
        title: "The Critical Patch",
        text: "The dashboard is blinking red: 'Critical security hole in the time system! Patch available.' Sales is standing a round of Döner and half the building is queueing for it. Nobody is logged in. The perfect moment?",
        opts: [
            { 
                t: "Install the update immediately", 
                next: "path_update_patch", 
                m: 20, l: -10, a: 20, b: -10, 
                r: "The update goes through! But: the 'clock in' button is now green instead of blue. An hour later total panic breaks out. 'IT ALL LOOKS DIFFERENT!' The phone glows. You changed the layout, you monster.",
                d: ["The button is green", "The time system had a hole, and I installed the update while everybody was queueing for kebabs. The button is green now instead of blue. 'IT ALL LOOKS DIFFERENT!' One of them asked if he still works here."] 
            },
            { 
                t: "Click it away - never change a running system", 
                next: "path_update_ignore", 
                m: 2, l: 10, a: -10, b: 0, 
                r: "You click the warning away. If Russian hackers turn up, that is a problem for your future self. Right now it is the break, and the Döner is going cold.",
                d: ["The kebab is getting cold", "Clicked away a red warning, critical security hole in the time system. There were kebabs. Over lunch I thought of it for a moment, then came the garlic sauce. It is on my shirt, and the warning is gone."] 
            }
        ]
    },
    {
        id: "srv_update_fail_2a",
        title: "Heise Online News",
        reqStory: "path_update_patch",
        text: "You read the IT news, irritated, while users are still complaining about the green button. Headline: 'Massive ransomware wave exploits hole in time-tracking software. Thousands of firms encrypted.' Not yours, though.",
        opts: [
            { 
                t: "Write an arrogant all-staff email", 
                m: 10, l: 0, a: -20, b: -5, 
                r: "'Subject: You are welcome.' You explain that the green button saved them from ruin. The complaints stop.",
                d: ["You are welcome", "Thousands of firms have been encrypted, through the hole I had closed {since}. I wrote an all-staff email, subject: 'You are welcome'. There was one single reply. Could one have the button in turquoise as well."] 
            },
            { 
                t: "Colour the button blue again with CSS", 
                m: 15, l: -5, a: -5, b: 0, 
                r: "You hack the CSS so that the button is blue again. The security stays, the users are happy. You are the silent guardian.",
                d: ["Blue again", "Coloured the green button in the time system blue, one line. The update is still in there, you just cannot see it. Everybody is happy. Somebody said: 'There, why not like that in the first place.'"] 
            },
            { 
                t: "Enjoy the schadenfreude", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "You lean back and read the reports of burning server rooms at the competition. The coffee tastes particularly good today.",
                d: ["The competition is on fire", "Read the news, half of Germany is encrypted and we are not, because of the update. I put my feet up and read out every company name aloud. I once applied to one of them."] 
            }
        ]
    },
    {
        id: "srv_update_fail_2b",
        title: "The New Colleagues",
        reqStory: "path_update_ignore",
        text: "You check the clocking times. Odd. Next to 'Miller' and 'Schmidt' there are suddenly 'Vladimir', 'Igor' and 'Botnet_Warrior_99'. They all work 24 hours a day and have admin rights.",
        opts: [
            { 
                t: "Ask HR: 'Have we expanded?'", 
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: 0, a: -5, b: 20, 
                r: "HR are astounded. The boss gets wind of it. 'Why do we have employees in St Petersburg?!' You are summoned to explain yourself.",
                d: ["Have we expanded?", "The time system now lists Vladimir, Igor and Botnet_Warrior_99, because {since} I had clicked the update away. They never take a break. I asked HR if we had expanded. The boss wanted to see their holiday requests."] 
            },
            { 
                t: "Just let the 'employees' carry on mining", 
                m: 5, l: 10, a: -10, b: 10, 
                r: "They only seem to be stealing computing power for crypto. You let them get on with it and skim 10% for yourself. A risky game to play with the Russian mafia.",
                d: ["Ten per cent", "Three new colleagues from Russia are working round the clock on our server, nobody hired them. I let them mine and take ten per cent. Botnet_Warrior_99 sent me a heart."] 
            },
            { 
                t: "Clean up the database and patch it, in a panic", 
                m: 60, l: -20, a: 20, b: 0, 
                r: "You quietly delete the accounts and apply the update. You sweat blood. Let us hope they did not leave a back door.",
                d: ["Vladimir deleted", "Quietly deleted Vladimir, Igor and Botnet_Warrior_99 from the time system and then ran the update I had put off {since}. My shirt was wet through. Igor had 312 hours of overtime, he does not have those any more."] 
            }
        ]
    },
    {
        id: "srv_consultant_fail_1",
        title: "The Expensive Consultant",
        text: "An external 'Senior Strategy Consultant' (day rate: €2,000) has just pulled the plug on the main server to charge his iPhone. Everything is off. The boss throws the door open: 'WHY HAS PRODUCTION STOPPED?!'",
        opts: [
            { 
                t: "Ram the plug back in", 
                next: "consultant_psu",
                m: 5, l: 0, a: 10, b: 20, 
                r: "Sparks fly. The server boots up, and the power supply has burnt out. The consultant taps at his phone: 'Hardware obsolete. Recommend replacement.' You grin nastily. 'Consider it done.'",
                d: ["A shower of sparks", "A consultant at two thousand euros a day unplugged the main server to charge his phone. I rammed the plug back in. It sparked. He recommends a replacement. He had started at four per cent battery, now it is six."] 
            },
            { 
                t: "Shout at the consultant", 
                next: "consultant_war",
				rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: -20, b: 50, 
                r: "You bellow at the guest. The boss goes pale. 'Miller! Behave yourself! A written warning for unprofessional conduct!' The consultant grins.",
                d: ["In front of the boss", "Shouted at the consultant who took the server off the mains for his iPhone. The boss went pale, because of me. There is a written warning. The consultant grinned and wound up his charging cable very slowly."] 
            },
            { 
                t: "Point at the consultant",
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: -5, a: 30, b: 10, 
                r: "The consultant laughs smoothly: 'Ah, Mr Miller was just demonstrating the UPS to me and evidently caught the wrong cable. Poor briefing!' The boss nods. You are boiling with rage.",
                d: ["Poor briefing", "The consultant unplugged the main server, and I pointed at him. I had been demonstrating the UPS, he said, and caught the wrong cable. The boss nodded. His charger was still in the socket."] 
            }
        ]
    },
    {
        id: "srv_consultant_fail_2b",
        title: "The Gold Power Supply",
        reqStory: "consultant_psu",
        text: "The spare part has arrived. Because the consultant said we needed 'high-end', you ordered the 'Titan-Master 9000': hand-soldered, RGB lighting, military grade. Price: €4,800. The boss stares at the invoice in disbelief.",
        opts: [
            { 
                t: "Quote the consultant", 
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: -5,
                r: "'The consultant said: spare no expense for stability.' The boss changes colour dangerously. 'That idiot! Still, if he recommended it...' You are in the clear.",
                d: ["Spare no expense", "4,800 euros for a power supply, hand-soldered, with lights. The consultant said high-end, I explained to the boss. He changed colour. 'That idiot!' He meant the consultant, I asked twice."] 
            },
            { 
                t: "Deploy some technical waffle", 
                m: 5, l: 5, a: -10, b: 0, 
				rep: { "Dr. Wichtig": 2 },
                r: "'That is the only model compatible with our legacy software, boss.' He sighs. 'Very well. Fit it.' He has no idea that a €50 part would have done.",
                d: ["The only model", "Told the boss that only the Titan-Master 9000 works with our old software. He sighed and signed. There was one for fifty euros too, it was on the shelf. I put a book in front of it."] 
            },
            { 
                t: "Fit it with relish", 
				rep: { "Dr. Wichtig": -2 },
                m: 30, l: -5, a: -15, b: 5, 
                r: "You bolt the monster into the rack. It glows in rainbow colours. It is wildly over-specified, but it is YOURS. Revenge is sweet (and expensive).",
                d: ["All the colours of the rainbow", "Fitted the Titan-Master 9000, because {since} the consultant had done for the old power supply. It lights up in every colour. Rack 2 next to it looks grey now. Kevin asked if it does music as well."] 
            }
        ]
    },
    {
        id: "srv_consultant_fail_2c",
        title: "The Official Complaint",
        reqStory: "consultant_war",
        text: "The consultant waves a laminated document about. 'Regarding our dispute. I have here a formal complaint about a 'toxic working atmosphere'. Sign it, or I recommend outsourcing to the board.'",
        opts: [
            { 
                t: "'Form 7b is missing.'", 
                m: 5, l: 10, a: 10, b: 10, 
                r: "You look at the paper. 'That is the old form from 2018. Without Permit A38 I cannot accept it.' The consultant is baffled and moves off.",
                d: ["Form 7b is missing", "The consultant wanted my signature under a complaint about me, laminated. That is the old form, I said, from 2018. He went off to check. A biro would not have written on it anyway."] 
            },
            { 
                t: "'Get out of my server room!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 2, l: 0, a: -20, b: 40, 
                r: "You throw him out. He threatens solicitors. The boss is furious. Your colleagues hail you as a hero of the resistance.",
                d: ["Get out of my server room", "Showed the consultant the door again, {since} I had already shouted at him. He threatened lawyers. In the corridor three people clapped, and one carried his case after him, so that he does not come back."] 
            },
            { 
                t: "Back down and sign", 
                m: 10, l: 5, a: -10, b: -20, 
                r: "You sign through gritted teeth. The consultant smiles smugly. 'There we are. Synergy through cooperation.' The boss is pacified for now. Your pride did not survive this meeting.",
                d: ["Synergy through cooperation", "Signed the complaint about myself, the consultant held out the pen. 'There we are.' The pen was metal and very heavy. I pocketed it by mistake and did not take it back."] 
            }
        ]
    },
    {
        id: "srv_dust_disaster_1",
        title: "The Dusty Server",
        text: "The old backup server 'Methuselah' is buried under a 5cm layer of dust. The fans are gasping and the temperature LED is blinking red. That is a fire risk!",
        opts: [
            { 
                t: "Clean it thoroughly with compressed air", 
                next: "srv_dust_2a",
                m: 20, l: -10, a: 5, b: 0, 
                r: "PFFFFT. A grey cloud engulfs you. You pull kilos of dust out of the cooling fins. The fans spin up, the LED goes green. The box runs as it did on its first day. Damn.",
                d: ["Five centimetres", "Blew out the old backup server, there were five centimetres of dust on it. It went very dark in the room. After that he ran like new. There is still some of it in my left ear, I can hear it when I nod."] 
            },
            { 
                t: "Draw patterns in the dust", 
                next: "srv_dust_2b",
                m: 5, l: 10, a: -5, b: 0, 
                r: "You draw a smiley with your finger in the thick dust on the case. It grins at you lopsidedly. Much friendlier already.",
                d: ["A smiley on Methuselah", "Methuselah is the name of the old backup server, and the dust on him is five centimetres thick. I drew a face in it. It came out a bit crooked. One eye is bigger, as if it suspected something."] 
            }
        ]
    },
    {
        id: "srv_dust_disaster_2a",
		char: "Dr. Wichtig",
        title: "The Budget Problem",
        reqStory: "srv_dust_2a",
        text: "The boss stops in the server room and listens to the powerful hum. 'Do you hear that, Miller? Methuselah is running like a new car! We can cancel the request for the new server (€15,000), then.' Your heart stops.",
        opts: [
            { 
                t: "Insist on the replacement anyway",
				rep: { "Dr. Wichtig": -2 },
                m: 15, l: 0, a: 10, b: 20,
                r: "'That is only the last rally before death!' The boss waves it away. 'As long as it blinks, it stays.' You now have a fast old server and an irritated boss.",
                d: ["As long as it blinks", "Methuselah has been purring, because {since} I had blown him out, and the boss is cancelling the new server. Fifteen thousand euros. That is only the last rally, I said. The boss held his hand to the metal, as one does with a horse."] 
            },
            { 
                t: "Quietly throttle the fan again", 
                m: 10, l: -5, a: -20, b: 10,
                r: "You quietly wedge a piece of cardboard into the fan. The server overheats at once. The boss sighs: 'Very well. I shall order a replacement.' He buys the cheapest 'refurbished' server on eBay. Now you have electronic waste on your hands.",
                d: ["A piece of cardboard", "Jammed cardboard in the fan of the old server so that we get a new one. It worked. The new one is from eBay and is older. The seller added: 'Ran to the last.'"] 
            },
            { 
                t: "Stick a Post-it on it: 'Legends never die'", 
				rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: 5, b: -10,
                r: "You accept your fate. You stick a Post-it on the server: 'Do not switch off, or he dies.' The boss nods, satisfied with the saving.",
                d: ["Legends never die", "The boss thinks Methuselah is wonderful and is buying nothing. I stuck a note on the case: do not switch off, or he dies. The boss read it and pressed it down harder with his thumb."] 
            }
        ]
    },
    {
        id: "srv_dust_disaster_2b",
        title: "Dust Therapy",
        reqStory: "srv_dust_2b",
        text: "You flee from a user ('My mouse pointer has gone!') into the server room. It is cool and loud in here. You see your dust smiley on the backup server.",
        opts: [
            { 
                t: "Refine the pattern into a zen garden", 
                m: 10, l: 5, a: -15, b: 0,
                r: "You draw further lines. A fractal in dust. There is something meditative about it, like a zen garden. Your pulse settles. The world is all right.",
                d: ["A zen garden on metal", "Fled into the server room from a man with no mouse pointer. The face was still there, {since} I had drawn it in the dust. I drew lines round it, one after another. He has found it by now, the pointer was on the second screen."] 
            },
            { 
                t: "Wipe it off with your sleeve", 
                m: 5, l: -5, a: -10, b: 0,
                r: "One wipe with the sleeve. The dust is gone (onto your jumper). A clean surface.",
                d: ["On my jumper", "Wiped away the face in Methuselah's dust I had drawn there {since}. With my sleeve. Outside, somebody was still looking for his mouse pointer. You can see half an eye on my jumper now."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_1",
        title: "Heat Shimmer",
        text: "Server 'Berta' (payroll) is glowing. The fan has stopped, there is an acrid smell of hot silicon. If Berta dies, the payroll data goes with her.",
        opts: [
            { 
                t: "Unscrew it and fan air in", 
                req: "screw", 
                m: 45, l: -15, a: 20, b: 0, 
                r: "You unscrew the case. You stand beside it for 45 minutes fanning fresh air in with a clipboard. Your arm nearly falls off, but Berta survives.",
                d: ["Fanned for 45 minutes", "Berta's fan had stopped, and Berta does the salaries. I opened her up and fanned her with a clipboard. 45 minutes. My right hand has been waving ever since unless I hold it. Two people have waved back."] 
            },
            { 
                t: "Nick the boss's Dyson fan", 
                next: "path_overheat_dyson",
                m: 20, l: -5, a: 5, b: 15, 
                r: "You fetch the €800 fan from the boss's office. Berta is cooled in luxury. Upstairs in the office, the great sweat begins.",
                d: ["A fan without blades", "Berta with the payroll on her was glowing, so I fetched the fan from the boss's office. It costs 800 euros and has a hole in the middle. Berta cooled down. Upstairs the first window opened."] 
            },
            { 
                t: "Door shut and hope for the best", 
                next: "path_overheat_ignore",
                m: 5, l: 10, a: 0, b: 50, 
                r: "You simply leave. 10 minutes later Berta dies of heat. Silence in the server room. Noise in the corridor instead.",
                d: ["Door shut", "Berta smelled of hot silicon, and I left. After ten minutes it was very quiet in the server room. Not in the corridor. Berta had the salaries on her."] 
            },
            { 
                t: "Brutal solution: CO2 extinguisher", 
                req: "fire_ext", 
                next: "path_overheat_co2",
                m: 5, l: -10, a: 10, b: -10, 
                r: "PFFFFT! An ice-cold blast of CO2 straight into the air intake. The temperature drops in shock to -10 degrees. Berta purrs again, and is now a block of ice.",
                d: ["Minus ten degrees", "Berta was on fire, nearly, and I held the CO2 extinguisher to her air intake. She is white now. You can write on her with a fingernail. I wrote 'salaries', so that nobody mixes her up."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_2a",
        title: "Ice Age",
        reqStory: "path_overheat_co2",
        text: "Berta is running beautifully, and the CO2 shock has formed condensation on the circuit board. It is beginning to drip. Water and electricity are not friends.",
        opts: [
            { 
                t: "Dry it with a hairdryer", 
                m: 15, l: -5, a: 10, b: 0, 
                r: "You fetch a hairdryer and carefully dry the puddles away. It is a dance on a volcano, and you prevent the short circuit.",
                d: ["Berta, blow-dried", "Berta was thawing, and the water was running onto the board. I blow-dried her, on the low setting, from the tips to the roots. Ms Elster stood in the doorway and waited until I was done. It was about her salary."] 
            },
            { 
                t: "Tip rice over it", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "The good old rice trick. It looks unprofessional and it does soak up the moisture. Let us hope the rice does not cook on the CPU.",
                d: ["Two kilos of rice", "Poured rice over Berta, she was still dripping, because {since} I had frozen her. After half an hour it smelled good. I tried a grain. It still had some bite."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 10, a: 0, b: 20, 
                r: "You chance it. BZZZT. A small spark. Berta restarts and carries on running. One sector of the hard disk is fried (employees A-F get no money).",
                d: ["A to F", "Condensation inside Berta, and I let it run. It fizzed once. Employees A to F are getting no money. Miller begins with M, I have checked that several times."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_2b",
		char: "Dr. Wichtig",
        title: "The Sweating Boss",
        reqStory: "path_overheat_dyson",
        text: "The boss storms into the server room scarlet and drenched in sweat. He sees his beloved Dyson standing in front of the server. 'MILLER! That is my private property! The sweat is running into my eyes!'",
        opts: [
            { 
                t: "'That was an emergency measure.'", 
				rep: { "Dr. Wichtig": 5 },		
                m: 5, l: 0, a: -5, b: -10, 
                r: "'Boss, without the Dyson all the payroll data would be gone!' He pauses, wipes the sweat away. 'Really? Very well. Save the data.' He moves off.",
                d: ["It was about Berta", "The boss stood in the server room in a wet shirt and wanted his fan back. Without it the salaries would be gone, I said. His too? His too. After that he moved it a bit closer to Berta himself."] 
            },
            { 
                t: "Give the fan back at once", 
                m: 5, l: 0, a: -10, b: 5, 
                r: "You pull the fan's plug. 'Sorry, boss.' He takes the thing and goes. Berta heats up again at once. Now you have to blow.",
                d: ["Blowing", "Gave the boss his fan back, {since} I had taken it from his office. He carried it like a child. Berta got hot at once. I blew until I saw little dots."] 
            },
            { 
                t: "'You are sweating for the firm.'", 
				rep: { "Dr. Wichtig": -15 },
                m: 2, l: 0, a: 10, b: 30, 
                r: "'Sacrifices have to be made.' The boss very nearly explodes. He snatches the fan to him and slams the door. He is probably writing the written warning as he walks.",
                d: ["You are sweating for the firm", "The sweat was running into the boss's eyes, and I said he was sweating for the firm. He took his fan and slammed the door. The handle is still warm. It was wet as well."] 
            }
        ]
    },
    {
        id: "srv_overheat_warning_2c",
		char: "Frau Elster",
        title: "The Payday Revolt",
        reqStory: "path_overheat_ignore",
        text: "Ms Elster is standing in the corridor shrieking: 'BERTA IS DEAD! NO MONEY THIS MONTH!' An angry mob of employees with torches (and staplers) gathers outside IT.",
        opts: [
            { 
                t: "Blame it on 'hackers'",
                rep: { "Frau Elster": -2 }, 
                m: 10, l: 5, a: -10, b: 10, 
                r: "'North Korean cyber attack!' Everyone nods, frightened. The boss half believes it and is annoyed about the PR. You are out of the firing line. The atmosphere is poisoned.",
                d: ["North Korea", "Berta is dead, there is no money this month, and in the corridor stood people with staplers. North Korea, I said. It went very quiet. One of them asked if they had his money now, and I nodded gravely."] 
            },
            { 
                t: "Hide in the toilet",
                rep: { "Frau Elster": -10 }, 
                m: 60, l: 10, a: -20, b: 40, 
                r: "You lock yourself in the loo and wait until the mob goes home. When you come out there is a note stuck to your monitor: 'We know where you live.'",
                d: ["Third cubicle", "Spent two hours in the third cubicle, outside they were looking for whoever had let Berta die. Afterwards there was a note on my monitor, they knew where I live. The house number is wrong."] 
            },
            { 
                t: "Type every transfer by hand",
                rep: { "Frau Elster": 10 }, 
                m: 120, l: -50, a: 20, b: -10, 
                r: "You sit there for 2 hours with Ms Elster typing IBANs. Your fingers bleed. The mob calms down, though.",
                d: ["One IBAN after another", "Paid all the salaries by hand with Ms Elster, because {since} I had let Berta overheat. She reads, I type. Twenty-two digits. At the boss's account number she paused for a moment and then whispered the amount."] 
            }
        ]
    },
    {
        id: "srv_night_shift_1",
        title: "Remains of the Night Shift",
        text: "You find a half-full, warm can of energy drink and a note on the server: 'RAID controller is playing up. Going home, not my problem.' A red lamp on the drive bay is blinking frantically.",
        opts: [
            { 
                t: "Pocket the energy drink", 
                loot: "energy", 
                next: "path_night_shift_loot",
                m: 5, l: -5, a: -5, b: 10, 
                r: "You pocket the can. Free is free. While you are bending down the blinking stops. The LED is off now. Dead. The drive has taken its leave.",
                d: ["Half full, warm", "The night shift left a note, 'not my problem', and a can of energy drink. I took the can. As I bent down the red light on the drive went out. For a while I thought that was good."] 
            },
            { 
                t: "Sigh and start the RAID rebuild", 
                next: "path_night_shift_fix",
                m: 60, l: -20, a: 10, b: -10, 
                r: "You hot-swap the disk and start the rebuild. It takes an hour, which you spend staring at a progress bar. The system is saved.",
                d: ["One bar, one hour", "The colleague on nights went home while the controller was blinking. I swapped the disk and watched the bar. One hour. At 43 per cent it twitched, and I stood up."] 
            },
            { 
                t: "Ring the colleague out of bed", 
                next: "path_night_shift_wake",
                m: 15, l: 0, a: -10, b: 5, 
                r: "You wake him up and bellow at him. He comes back to work exhausted and surly. 'All right, I am here.' You hand him the chaos and leave.",
                d: ["Rung out of bed", "The night shift had left a broken drive and a note, 'not my problem'. I rang him and shouted. He really did come in. Under his jacket he was wearing pyjamas with rockets on them."] 
            }
        ]
    },
    {
        id: "srv_night_shift_2a",
		char: "Dr. Wichtig",
        title: "The Missing Drive",
        reqStory: "path_night_shift_loot",
        text: "The boss appears in the doorway. 'Miller? Why can Marketing not get at drive X? Tomorrow's campaigns are on there!' He sees the dead LED.",
        opts: [
            { 
                t: "Heroically restore the backup", 
				rep: { "Dr. Wichtig": 5 },
                m: 45, l: -15, a: 5, b: -20, 
                r: "You change the tape and restore the backup. 'No panic, boss. Everything under control.' You save the day. The boss nods his approval.",
                d: ["Everything under control", "Marketing could not get at drive X, tomorrow's campaign was on it. I restored the backup. The boss nodded. The can from the night shift stood next to me the whole time, and the light next to that was out."] 
            },
            { 
                t: "Offer him the energy drink", 
				rem: "energy",
                rep: { "Dr. Wichtig": -2 },
				m: 2, l: 5, a: -5, b: 10, 
                r: "'Would you like a sip?' The boss's expression swings between concern and disbelief. 'Repair this! Now!' Evidently the wrong moment.",
                d: ["Would you like a sip?", "Drive X was gone, the boss was in the doorway, and I offered him some of the energy drink I had found {since}. He looked at the can. Then at me. 'Repair this!' But he did hesitate."] 
            },
            { 
                t: "Blame the night shift", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You point at your colleague's note. 'He simply left.' The boss rages. 'That good-for-nothing!' Your neck is out of the noose. Your colleague's is in it.",
                d: ["He simply left", "Showed the boss the night shift's note, 'Going home, not my problem'. He raged. The note did not say that I had already seen the dead disk {since}. I did not show him the back of it."] 
            }
        ]
    },
    {
        id: "srv_night_shift_2b",
        title: "Bright and Breezy",
        reqStory: "path_night_shift_fix",
        text: "The night shift colleague looks in again, well rested. He sees the green LEDs. 'Ah, fixed itself, did it? Told you, it was only a glitch.'",
        opts: [
            { 
                t: "Adjust his chair", 
                m: 2, l: 5, a: 5, b: 0, 
                r: "Quiet revenge. You wind his chair 5cm lower and set the mouse speed to 'snail'. That will drive him out of his mind.",
                d: ["Five centimetres lower", "The colleague on nights thinks the disk mended itself. I screwed his chair down five centimetres. The mouse is set to slow. Tonight his chin will just about reach the space bar."] 
            },
            { 
                t: "Grass him up to the boss", 
				rep: { "Dr. Wichtig": 2 },
                m: 10, l: -5, a: 5, b: 5, 
                r: "You tell on him. The boss shrugs. 'As long as it runs...' Evidently performance is not rewarded here.",
                d: ["As long as it runs", "Told the boss that the night shift simply leaves when something blinks, and that I swapped the disk. 'As long as it runs.' He patted my arm and asked after the night shift, they were always so quiet."] 
            },
            { 
                t: "Give him a piece of your mind", 
                m: 5, l: 0, a: -10, b: 0, 
                r: "You have it out with him. He waves you off. 'Chill out. Teamwork, yeah?'",
                d: ["Chill out", "Had it out with the colleague on nights, over the disk I had swapped {since}. 'Chill out. Teamwork, yeah?' He smelled of shower gel. He had slept for ten hours, he mentioned that twice."] 
            }
        ]
    },
    {
        id: "srv_night_shift_2c",
        title: "Handbags at Dawn",
        reqStory: "path_night_shift_wake",
        text: "An email to everyone (cc: boss, HR): 'Subject: Bullying by IT colleague'. Your colleague complains that you 'terrorised' him during his rest period even though the problem was 'not critical'.",
        opts: [
            { 
                t: "Lie in wait for him and sort it out", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "You head him off in the corridor. It gets loud. HR have to step in. Now you both have an entry in your personnel file.",
                d: ["Both on file", "Had a row in the corridor with the colleague on nights, {since} I had rung him he has written to everybody. HR stepped in. They gave us both the same form. We only had one pen."] 
            },
            { 
                t: "Set the record straight, factually - to everyone", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "You attach the error log. 'RAID 5 degraded is critical.' Silence in the inbox. Facts beat feelings. 1-0 to you.",
                d: ["RAID 5 degraded", "The colleague on nights wrote to everybody that I had terrorised him. I attached the error log, no greeting. No more replies came. Only Holger wanted to know who Raid is."] 
            },
            { 
                t: "Ignore it", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Let him cry about it. You delete the email. The boss does not ask either.",
                d: ["Subject: Bullying", "An email went round that I terrorise the colleague on nights. I deleted it. The boss said nothing, he was in copy. He only reads emails with his own name in the subject."] 
            }
        ]
    },
    {
        id: "srv_legacy_tape_1",
        title: "The Backup Tape",
        text: "The ancient tape drive hums, clicks and then falls silent. It will not spit the tape out any more. 'Error 08/15: Tape stuck'. It is the only full backup from yesterday. Break it and the data is gone.",
        opts: [
            { 
                t: "Apply brute force: 'GIVE IT HERE!'", 
                next: "path_legacy_tape_fail",
                m: 5, l: 0, a: 20, b: 30, 
                r: "You rip it out with both hands. RRRRIP. Tape spaghetti. The black magnetic tape distributes itself around the entire room. You throw the tangle deep into the bin, quickly.",
                d: ["RRRRIP", "The tape drive would not give up the backup, and I pulled with both hands. Now it is everywhere. It shines. I stuffed it all in the bin and pressed the lid down, and slowly it came up again."] 
            },
            { 
                t: "Leave it in and pray", 
                m: 2, l: 10, a: 0, b: 20, 
                r: "You simply ignore the error. Tonight's backup will fail, guaranteed. That is a problem for 'tomorrow's Miller', though.",
                d: ["Tape stuck", "Yesterday's tape is stuck in the drive, it will not come out. Error 08/15. I left it. Tonight the drive will want to back something up, and there will be somebody in there already."] 
            },
            { 
                t: "Lever it out surgically with the screwdriver", 
                req: "screw", 
                next: "path_legacy_tape_success",
                m: 20, l: -5, a: 0, b: -5, 
                r: "With surgical precision you lever the cover plate open. The tape slides out undamaged. Data saved. In your head an invisible audience applauds.",
                d: ["With precision", "Levered the stuck backup tape out with the screwdriver. Did not breathe in between. It slid out without a scratch. Then I took a small bow in front of the rack."] 
            },
            { 
                t: "Improvise a loop from a cable tie", 
                req: "zip_ties", 
                next: "path_legacy_tape_success",
                m: 10, l: 0, a: 5, b: 5, 
                r: "You make a loop, thread it in and pull carefully. Out it comes! The case has picked up scratches, but hey - it runs.",
                d: ["A loop", "The tape drive was holding on to the backup. I fished it out with a loop of cable tie, third attempt. Two scratches. When it came I fell over backwards, with the tape in the air."] 
            }
        ]
    },
    {
        id: "srv_legacy_tape_2ab",
		char: "Dr. Wichtig",
        title: "The Restore Test",
        reqStory: "path_legacy_tape_success",
        text: "Enter the boss. 'Miller! Good thing you have the tape. A customer has accidentally deleted his database. We need yesterday's state. Restore it.'",
        opts: [
            { 
                t: "Casually load the tape", 
				rep: { "Dr. Wichtig": 10 },
                m: 45, l: -20, a: -10, b: -20,
                r: "The drive hums. 'Restore completed'. The boss beams. 'You are a lifesaver, Miller!' Care pays for itself now and then.",
                d: ["Restore completed", "A customer deleted his database, and I had yesterday's tape, because {since} I had got it out of the drive in one piece. In, wait, done. 'You are a lifesaver, Miller!' The boss stroked the drive, not me."] 
            },
            { 
                t: "Ask for a pay rise",
                rep: { "Dr. Wichtig": -2 },				
                m: 5, l: 0, a: 5, b: 10,
                r: "'That costs extra, boss.' He laughs drily. 'Just do your job.' A chance wasted, but brave.",
                d: ["That costs extra", "The boss urgently needed yesterday's backup, and I asked for a pay rise. He laughed, drily, two syllables. I already had the tape in my hand. It would have been better if I had still had it in the drive."] 
            }
        ]
    },
    {
        id: "srv_legacy_tape_2c",
		char: "Dr. Wichtig",
        title: "Data Loss",
        reqStory: "path_legacy_tape_fail",
        text: "The boss practically breaks through the door. 'Catastrophe! A customer has deleted everything! Where is yesterday's backup?! We have to restore NOW!' He sees the empty drive.",
        opts: [
            { 
                t: "'The backup never ran!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 5, a: -10, b: 10, 
                r: "'Software fault, boss. The system failed.' He swears at the technology. 'Bloody computers!' You are in the clear. The trust in IT is not.",
                d: ["Bloody computers", "A customer has deleted everything, and the backup was in my bin. That never ran, I said. The boss swore at technology and hit the drive. It opened when he did that and was very empty."] 
            },
            { 
                t: "Fake a panic and cry", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You collapse theatrically. 'It is all so terrible!' The boss is so confused that he comforts you instead of sacking you. Pity always works.",
                d: ["A comforting pat", "Broke down in tears when the boss wanted the tape I had torn up {since}. He patted me on the back. 'There, there.' He has a handkerchief with a monogram. After a while a little of it was real."] 
            },
            { 
                t: "'The tape is... broken.'", 
				rep: { "Dr. Wichtig": -15 },
                m: 10, l: -5, a: 5, b: 30,
                r: "You fetch the tangle out of the bin. The boss goes chalk white. 'THAT WAS THE ONLY BACKUP?!' He shouts so loudly that the windows rattle in the building next door. That will mean a written warning.",
                d: ["The tangle", "Took the backup tape out of the bin and showed the boss, it was the only one. He went as white as the wall. Then very loud. A bit of tape was still stuck to his sleeve as he went out, getting longer and longer."] 
            }
        ]
    },
    {
        id: "srv_egon_stash_1",
		char: "Egon",
        title: "Egon's Secret Stash",
        text: "You lift a loose floor panel. Behind it: a dusty box belonging to Egon the caretaker. Contents: an opened bottle of cheap 'Korn', questionable magazines from the nineties and... a handwritten list of every door code in the firm.",
        opts: [
            { 
                t: "Take a deep swig of the Korn", 
                next: "path_egon_drink",
                m: 15, l: 10, a: -20, b: 10, 
                r: "You take a swig. It tastes like brake cleaner and burns like hell. You are slightly tipsy. The work is more bearable now; the smell on your breath is a risk.",
                d: ["Brake cleaner", "Under a floor panel in the server room is Egon's box, and I drank some of his Korn. It is still burning. I am talking with my hand over my mouth today. Kevin thinks I have toothache and brought me a clove."] 
            },
            { 
                t: "Report the find and grass Egon up", 
                next: "path_egon_snitch",
                rep: { "Egon": -15, "Dr. Wichtig": 5 },
                m: 15, l: 0, a: 10, b: -5, 
                r: "You lay the evidence before the boss. Egon gets into enormous trouble. He knows exactly who did it. His look in the corridor was icy.",
                d: ["Egon's box on the boss's desk", "Reported Egon's hiding place under the floor, with spirits and a list of all the door codes. There was big trouble. Afterwards he looked at me in the corridor. He did not stop mopping, always the same spot."] 
            },
            { 
                t: "Photograph the list, quickly", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Click. The photograph is safe. Unbelievable: the master code is '9999'. That will open a good few locked doors for you yet. You put the panel back.",
                d: ["9999", "In Egon's box under the floor panel lies a list of all the door codes, and I photographed it. The master is 9999. I put the panel back. Then I walked round for a while looking at doors."] 
            }
        ]
    },
    {
        id: "srv_egon_stash_2b",
		char: "Egon",
        title: "Message from Underground",
        reqStory: "path_egon_drink",
        text: "You look under the floor panel again. The bottle is gone. In its place lies a note in spidery handwriting: 'I know it was you. You owe me 5 marks. Otherwise I tell boss.'",
        opts: [
            { 
                t: "Write a note: 'It was tasty, thanks.'",
                rep: { "Egon": -10 }, 
                m: 5, l: 5, a: -15, b: 5, 
                r: "Pure provocation. Later you hear Egon swearing loudly in the corridor and kicking his cleaning trolley. There will be consequences.",
                d: ["It was tasty, thanks", "Egon knows who had been at his Korn {since}, he left a note. He wants five marks. 'It was tasty, thanks,' I wrote underneath. An hour later you could hear the cleaning trolley running into something, several times."] 
            },
            { 
                t: "Write a note: 'Prove it, then!'", 
                rep: { "Egon": -2 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "You put the note back. This is a war of nerves now. Who blinks first?",
                d: ["Prove it, then", "Under the floor panel lay a note from Egon, I had drunk his spirits. I wrote 'Prove it, then!' underneath. Only afterwards did it strike me that he now has a sample of my handwriting."] 
            },
            { 
                t: "Put €5 in as a peace offering",
                rep: { "Egon": 5 }, 
                m: 2, l: 0, a: 5, b: -5, 
                r: "You put a note in. The next day there is a boiled sweet lying there. Ceasefire accepted. Egon has his price.",
                d: ["A sweet", "Put five euros under the floor panel, for the Korn I helped myself to {since}. He wanted marks. I added 'keep the change'. Later he nodded to me in the corridor and jingled his hand in his pocket."] 
            }
        ]
    },
    {
        id: "srv_egon_stash_2c",
		char: "Egon",
        title: "The Sticking Office Door",
        reqStory: "path_egon_snitch",
        text: "Morning, outside your office: the key fits, but the door does not budge a millimetre. In the keyhole there is... chewing gum? Ten metres away, Egon is mopping the floor and whistling.",
        opts: [
            { 
                t: "Kick the door in", 
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 20, b: 20,
                r: "BAM. The lock breaks. The door is open, and the frame is ruined. Egon chuckles quietly: 'Oh, vandalism? I shall report that.'",
                d: ["Vandalism", "There was chewing gum in the lock of my office door. I kicked it in. Egon was mopping ten metres further on and giggled. 'Oh, vandalism? I shall report that.' He already had the form in his apron."] 
            },
            { 
                t: "Climb through the ventilation shaft", 
                req: "screw",
                m: 20, l: -10, a: 10, b: 10, 
                r: "Like Bruce Willis. You unscrew the grille and crawl in. You land on your desk, dusty. Egon has won. You have style.",
                d: ["Through the shaft", "Crawled into my own office through the ventilation shaft, because Egon gummed up the lock. I landed on the keyboard. An email went off, to Holger, it consisted of fourteen semicolons."] 
            },
            { 
                t: "Ask Egon for help, contritely",
                rep: { "Egon": 5 }, 
                m: 30, l: 0, a: 20, b: 0, 
                r: "You have to eat humble pie. Egon leans back and enjoys it. 'Well, old lock. That takes time.' He takes his time in the extreme while you have to work in the corridor.",
                d: ["That takes time", "Asked Egon for help, he had pressed chewing gum into my lock, because {since} I had reported him. 'Well, old lock. That takes time.' It did. I worked in the corridor, with the laptop on the fire hose cabinet."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_1",
		char: "Kevin",
        title: "The Hidden Miner",
        text: "A server is running at 100% load, the fans howling like a jet on take-off. You check the task manager: 'KevinCoin_Miner.exe' is eating every resource. The apprentice is mining crypto at the firm's expense! The CPU is already at a critical 98 degrees.",
        opts: [
            { 
                t: "Kill the process and have it out with Kevin", 
                next: "path_crypto_stop",
                rep: { "Kevin": -5 }, 
                m: 15, l: -5, a: 5, b: -5,                
                r: "Kevin whines: 'But the price is going to the moon right now! I was going to buy us all Lambos!' You hold firm. The server cools down, the Lambo has to wait.",
                d: ["The Lambo has to wait", "Kevin is mining money on our server, the program is called KevinCoin. 98 degrees. I stopped it and fetched him. He was going to buy us all Lambos. Mine would have been silver, there was a table."] 
            },
            { 
                t: "Quietly change the wallet address to yours", 
                req: "admin_pw",
                next: "path_crypto_hijack",
                rep: { "Kevin": -10 },
                m: 10, l: 20, a: -10, b: 25,
                r: "With a malicious grin you redirect the coins to your private wallet. Wicked? Yes. Profitable? Oh yes. Kevin is now mining for your early retirement. Let us hope Internal Audit does not notice.",
                d: ["KevinCoin to my account", "Kevin is secretly mining on the company server, and I swapped the address for mine. He told me that it is going particularly well today. I congratulated him. It is eleven cents already."] 
            },
            { 
                t: "Just let it keep running", 
                next: "path_crypto_crash",
                rep: { "Kevin": 2 },
                m: 2, l: 10, a: 0, b: 40, 
                r: "You ignore it. 30 minutes later the box shuts itself down on emergency stop from overheating. Unfortunately SAP was running on it too. The firm comes to a standstill. Everyone screams.",
                d: ["Everybody shouts SAP", "Let the server overheat that Kevin mines his money on. After thirty minutes it went off. SAP was on it too. You could tell by the sound of the building, first it was quiet, and then not at all, everywhere at once."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_2a",
		char: "Kevin",
        title: "Kevin's Investment",
        reqStory: "path_crypto_stop",
        text: "Kevin stands in front of you with watering eyes. He holds up three Hot Wheels toy cars. 'I already ordered the Lambos! On credit! If I am not allowed to keep mining, my financial plan collapses. Just 2 more hours?'",
        opts: [
            { 
                t: "Approve an exception",
                rep: { "Kevin": 10, "Dr. Wichtig": -2 }, 
                m: 5, l: 10, a: -10, b: 20, 
                r: "'All right, but only at night.' Kevin cheers. You know perfectly well that it is illegal. Who can resist those puppy eyes, though?",
                d: ["But only at night", "Kevin bought three toy cars on credit and held them out to me. I allowed him to mine again, at night. He cheered. One of the cars ran over my foot, it has a horn."] 
            },
            { 
                t: "Refuse flatly: 'No!'", 
                rep: { "Kevin": -5 }, 
                m: 5, l: 0, a: 5, b: -10,
                r: "'That is company property, Kevin.' He shuffles off, dejected. He will have to take the toy cars back. You have saved the power grid.",
                d: ["That is company property", "Kevin wanted another two hours of mining, for his Lambos. No, I said. He left very slowly. A small tyre fell out of his pocket, I picked it up and do not know how to give it back."] 
            },
            { 
                t: "Buy the toy off him",
                rep: { "Kevin": 6 }, 
                m: 5, l: 5, a: -15, b: 0, 
                r: "You give him €5 for the yellow toy Lambo. He beams. 'You are the best!' Now there is a car on your desk. Vroom vroom.",
                d: ["The yellow one", "Bought a toy Lambo off Kevin for five euros, {since} I had banned his mining he has been short of money. It stands next to the mouse. It rolls a very long way if you push it. I had to go under four desks."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_2b",
        title: "The Audit",
        reqStory: "path_crypto_hijack",
        text: "An email pops up: 'Internal Audit: unusual power consumption in server room B. We shall be along shortly to take measurements.' Your heart sinks into your boots. Your wallet is full and the auditors are on their way.",
        opts: [
            { 
                t: "'That is AI training.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 10, a: 0, b: 30, 
                r: "You let it run. When the auditors arrive you burble something about 'neural networks' and 'blockchain innovation'. They nod, none the wiser, and go. The risk paid off!",
                d: ["Neural networks", "Internal Audit came to measure the electricity, and my mining program was running on the server. AI training, I said. They nodded. One of them asked what it is learning. 'Patience,' I said."] 
            },
            { 
                t: "Delete everything and cover the tracks", 
                m: 10, l: -5, a: 10, b: -10, 
                r: "You delete the miner and the logs and format the temp folder for good measure. The money is safe, the income stream dries up. Phew. Just in time.",
                d: ["Logs, miner, temp", "Before the audit I deleted everything to do with the mining I had taken over from Kevin {since}. Miner, logs, even the temp folder. My shopping list was in there. I am missing something that begins with B."] 
            },
            { 
                t: "Pin the lot on Kevin, as a precaution", 
                rep: { "Kevin": -15 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "You rename the process back to 'Kevin_Test'. If they find it, it was the apprentice.",
                d: ["Kevin_Test", "The audit had been announced, so I renamed the mining program 'Kevin_Test'. It was named after him before, after all. He offered me a cereal bar in the corridor. I took it."] 
            }
        ]
    },
    {
        id: "srv_crypto_miner_2c",
        title: "SAP Emergency Service",
        reqStory: "path_crypto_crash",
        text: "The external SAP support is connected in over TeamViewer. The hourly rate is €250. He moves the mouse with agonising slowness. 'Oh, the database is inconsistent. That... could take a while.'",
        opts: [
            { 
                t: "Try to help him", 
                m: 20, l: -10, a: 10, b: -5, 
                r: "You give him access to the backups. 'Ah, thank you.' The system is back sooner. Lower costs, and you had to work for them.",
                d: ["250 euros an hour", "Gave the man from SAP support access to the backups, and then it went faster. He had been moving the mouse so slowly that I thought the picture had frozen. 'Ah, thank you.' After that the pointer rested on 'Save' for ten minutes."] 
            },
            { 
                t: "Invent a hardware excuse", 
                m: 10, l: 5, a: 5, b: 15, 
                r: "'It is the RAM!' The contractor does not contradict you. The boss orders new RAM at once. You have successfully covered up the heat problem.",
                d: ["It is the RAM", "SAP had crashed, because {since} I had let Kevin's mining run on. It is the RAM, I said. The expert did not contradict me. The boss has ordered some, for twelve machines, we have nine."] 
            },
            { 
                t: "Watch and drink coffee", 
				rep: { "Dr. Wichtig": -2 },
                m: 60, l: 20, a: -5, b: 20, 
                r: "You are effectively paid to do nothing while the contractor sweats. All the boss sees is 'professionals at work'. The most relaxing hour of the week.",
                d: ["Watching a pointer", "Watched SAP support for an hour over a coffee. He sits somewhere else and moves the mouse here. Once he put it on my recycle bin and waited. I emptied the bin."] 
            }
        ]
    },
    {
        id: "srv_intern_access",
        title: "Urgent Data",
        text: "The intern is off sick. The boss is standing in front of his PC: 'Miller! Crack the thing! The presentation is on it! I bet the idiot picked something complicated!'",
        opts: [
            { 
                t: "Type in 'Puschel123'",
				rep: { "Dr. Wichtig": 10 },
                m: 5, l: 10, a: -10, b: -5, 
                r: "You type it in without looking. 'ACCESS GRANTED'. The boss blinks: 'How did you...? Never mind. Good work, Miller!'",
                d: ["Typed blind", "The boss needed a presentation off the sick intern's computer. Puschel123, first time. 'How did you...? Never mind.' Afterwards he turned round and pushed his own keyboard further under the cabinet."] 
            },
            { 
                t: "Force an admin reset",
                req: "admin_pw",
				rep: { "Dr. Wichtig": 2 },
                m: 15, l: -5, a: 0, b: 0, 
                r: "Takes 15 minutes, works for certain. The boss drums his fingers impatiently.",
                d: ["Fifteen minutes of drumming", "Opened the intern's computer with the admin account, that takes a quarter of an hour. The boss drummed on the table. I know the piece now. It is the Radetzky March, but he does not know the middle section."] 
            },
            { 
                t: "Type in '123456'",
				rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15, 
                r: "Wrong. The PC locks itself for 1 hour. The boss explodes.",
                d: ["Locked for an hour", "Tried '123456' on the intern's computer, with the boss beside me. Wrong. Locked for one hour. The slides he needs in forty minutes are on it. In the end he told them with his hands."] 
            },
            { 
                t: "Type in 'Password'",
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "It was never going to be that. The boss shakes his head: 'Do you take me for an idiot? Try something proper!'",
                d: ["Do you take me for an idiot?", "The boss wanted to get into the intern's computer, and I typed 'Password'. He shook his head. I should try something proper. After that we spent a long time working out what the boy is actually called."] 
            }
        ]
    },
    {
        id: "srv_cable_spaghetti_1",
        title: "Cable Spaghetti",
        text: "The switch in the rack looks like a plate of spaghetti. One single knot of yellow, blue and grey cables. Port 42 is in there somewhere, buried deep in the chaos.",
        opts: [
            { 
                t: "Lash it with cable ties", 
                req: "zip_ties", 
                next: "path_cable_tidy",
                m: 15, l: 5, a: -5, b: 0, 
                r: "You take a handful of cable ties and lash the lot into one fat sausage. Not pretty. Air gets through and you can see the ports again.",
                d: ["One fat sausage", "Lashed all the cables on the switch into one sausage, I was looking for Port 42. You can see the ports now. It is as thick as my leg. Kevin lifted it and asked what it weighs."] 
            },
            { 
                t: "Just pull on it", 
                next: "path_cable_yank",
                m: 5, l: 5, a: 20, b: 10, 
                r: "You pull hard on the cable you need. RRRIP. Three other connectors come out with it. Oops. The lights on the phone system go out.",
                d: ["Three plugs too many", "Pulled on one cable in the switch, and three others came with it. The phones went dead. The building became very pleasant. Then you could hear somebody in the corridor saying 'Hello?', into a receiver."] 
            },
            { 
                t: "Untangle it patiently", 
                next: "path_cable_tidy",
                m: 45, l: -10, a: -10, b: -10, 
                r: "You put music on and sort cable after cable. After 45 minutes you have created perfect order. It looks beautiful. Almost too good to touch.",
                d: ["45 minutes of cable", "Put on some music and untangled the switch, cable by cable. Yellow to yellow, blue to blue. In the end they all lay in curves. I got myself a chair and sat down in front of it. Port 42 was empty."] 
            }
        ]
    },
    {
        id: "srv_cable_spaghetti_2ab",
        title: "The Museum Piece",
        reqStory: "path_cable_tidy",
        text: "The head of IT is standing in front of the rack. There are tears in his eyes. 'It is... beautiful. Nobody is to touch this again! I hereby declare this rack a restricted zone!'",
        opts: [
            { 
                t: "'We do have to work, though.'", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "'Boss, I need to get at Port 43.' He glares at you. 'Do not dare destroy the symmetry!' Wonderful. Now the rack is useless.",
                d: ["Not the symmetry", "The head of IT had tears in his eyes in front of my rack and has closed it off. But I need to get at Port 43. 'Do not dare!' He stood in front of it with his arms out. He is still there now."] 
            },
            { 
                t: "Salute proudly", 
                m: 5, l: 0, a: -5, b: -5, 
                r: "'At your command!' Your work is now treated like a holy shrine. Nobody re-patches anything in here again. Your work is for eternity.",
                d: ["At your command", "Nobody may touch the rack any more, because {since} I had sorted the cables, says the head of IT. I saluted. He now comes by in the morning and in the afternoon, and sometimes brings somebody. They whisper then."] 
            },
            { 
                t: "Put up a 'work of art' sign", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "You stick a sign on it: 'Modern Art - Do not touch'. Colleagues take photographs. You are the Michelangelo of IT.",
                d: ["Modern Art", "Put a sign on the tidy rack: 'Modern Art - Do not touch'. Colleagues are taking photos. Chantal asked what the artist is trying to say. I said that blue is going to the left today."] 
            }
        ]
    },
    {
        id: "srv_cable_spaghetti_2c",
        title: "Wrongly Connected",
        reqStory: "path_cable_yank",
        text: "You plug the cables back in, panicking. The system restarts. Phew! Except: you have evidently swapped the sockets. The whole building is now wrongly connected. Ring the canteen and you get the boss.",
        opts: [
            { 
                t: "Run round the building swapping plugs", 
                m: 60, l: -20, a: 20, b: 5, 
                r: "You run from office to office replugging telephones. 'Why is my rubber plant ringing?' asks a colleague. You are drenched in sweat by the time it is all right again.",
                d: ["Why is my rubber plant ringing?", "The phones were mixed up, because {since} I had pulled too hard, and I ran round the whole building with plugs. A colleague asked why her rubber plant was ringing. It was right, too, the call was for her."] 
            },
            { 
                t: "Send a new list: 'Numbers changed'", 
                m: 10, l: 10, a: -5, b: 10,
                r: "You send an email: 'Due to... sunspots we have new extension numbers.' The boss now receives pizza orders. The chaos is complete. You get a break.",
                d: ["New extension numbers", "An email to everyone, sunspots have given us new numbers. In truth {since} I had mixed up the plugs. The boss is getting pizza orders now. He has taken two and got one of them wrong."] 
            },
            { 
                t: "'That will sort itself out by tomorrow.'", 
                m: 5, l: 10, a: 0, b: 20, 
                r: "You simply lie. 'The digital synchronisation takes 24 hours.' Let us hope the boss does not notice that he is now reachable under 'caretaker'.",
                d: ["24 hours", "The phones end up everywhere except where they should. That is synchronising, I said, overnight. The boss can now be reached under 'caretaker'. He has already promised to look at a radiator."] 
            }
        ]
    },
    {
        id: "srv_disco_led_1",
        title: "Disco in the Server Room",
        text: "Every LED on the server racks is blinking in time, 4/4. It looks like a light organ in a village disco. The system is running extremely rough and humming a strange bass rhythm.",
        opts: [
            { 
                t: "Techno playlist on and dance", 
                next: "path_disco_dance",
				rep: { "Dr. Wichtig": -2 },
                m: 15, l: 10, a: -20, b: 20, 
                r: "You use the blinking as a light show and dance the robot with total abandon. Unfortunately the boss is suddenly in the doorway, staring at you, and asks drily: 'Are you having a stroke, Miller?'",
                d: ["The robot dance", "All the lights in the server room were blinking in time, and I danced. With the arms, square. The boss was in the doorway. Was I having a stroke, he wanted to know. I finished the move first."] 
            },
            { 
                t: "Brutally pull the plug", 
                next: "path_disco_plug",
                m: 5, l: 5, a: 10, b: 10, 
                r: "Clack. Quiet. Clack. Noise. The server boots again. The blinking is gone. The database does report 'Index Corruption' on start-up, and you ignore that with some skill.",
                d: ["Clack", "In the server room everything was blinking in four-four time, and I pulled the plug. Quiet. On the way back up it said something about 'Index Corruption'. The sentence was soon gone again, I pressed the space bar."] 
            },
            { 
                t: "Look it up in the manual", 
                req: "manual", 
                m: 20, l: -5, a: -5, b: -5, 
                r: "You leaf through wildly. Error code '0xPARTY'. A developer easter egg that fires at exactly 100 days of uptime. You press the key combination 'CTRL+ALT+NOFUN'. The blinking stops.",
                d: ["0xPARTY", "The manual says why all the lights are blinking in time today: whoever runs for a hundred days may celebrate. Error code 0xPARTY. CTRL, ALT and NOFUN turns it off. I let the song finish first."] 
            }
        ]
    },
    {
        id: "srv_disco_led_2b",
        title: "The Viral Hit",
        reqStory: "path_disco_dance",
        text: "You thought the telling-off from the boss was the end of it? Wrong. A colleague filmed your dance through the window in the server room door. The video 'Admin on Drugs' is now number 1 on the company intranet.",
        opts: [
            { 
                t: "Throttle the cameraman's internet", 
                m: 5, l: 5, a: -15, b: 5,
                r: "You identify your colleague's IP and throttle his port to 56k modem speed. He cannot upload the video any more. He cannot load anything at all any more. Justice.",
                d: ["56k", "Somebody filmed me dancing, the video was called 'Admin on Drugs'. I set his line to 56k. He has been waiting an hour for a page. You can see the top edge of it already."] 
            },
            { 
                t: "Own it: 'Those are moves!'", 
                m: 5, l: 0, a: -10, b: 5, 
				rep: { "Dr. Wichtig": -2 },
                r: "You comment on the video: 'Envy is the highest form of recognition.' Your colleagues laugh, and somehow they think you are cooler now. The boss just shakes his head.",
                d: ["Those are moves", "The intranet is showing the video of me, {since} I had danced between the racks. Envy is the highest form of recognition, I wrote underneath. In the canteen somebody did the robot for me. His elbows are better."] 
            },
            { 
                t: "Delete the IT intranet", 
                m: 10, l: -5, a: 10, b: 20, 
                r: "You use your admin rights and delete the video (and the backup). That is called the 'Streisand effect'. Now everyone thinks you really do have something to hide.",
                d: ["Gone, backup and all", "Deleted the dancing video from the intranet, and the backup. Now everybody asks me what was on it. There was an animal in it, I have heard. And Dr Wichtig."] 
            }
        ]
    },
    {
        id: "srv_disco_led_2c",
        title: "The Price Glitch",
        reqStory: "path_disco_plug",
        text: "The phone rings off the hook. 'The web shop is going mad!' Your hard restart has shifted the prices in the database. Every product now costs €0.00. Orders are coming in every second.",
        opts: [
            { 
                t: "Set the prices manually to €9,999", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "Quick and dirty SQL command: `UPDATE prices SET value = 9999`. Nobody buys anything any more, and the fault is 'fixed'. You are a genius of madness.",
                d: ["9,999 euros", "Everything in the web shop was free, because {since} I had pulled the plug. Now everything costs 9,999. The biros too. An order came in all the same, for three of them, a public authority."] 
            },
            { 
                t: "Take the web shop offline immediately", 
				rep: { "Dr. Wichtig": -2 },
                m: 10, l: -5, a: 5, b: 5, 
                r: "You cut the line. The shop is offline. The damage is contained, and the boss is shouting: 'We are losing thousands of euros a minute!' Well, then. Better than giving the goods away.",
                d: ["Offline", "The web shop was selling everything for zero euros, and I pulled the line. 'We are losing thousands a minute!' The boss counted along on his fingers. It had been thousands before, only with postage."] 
            },
            { 
                t: "Restore the backup", 
				rep: { "Dr. Wichtig": -2 },
                m: 60, l: -20, a: 10, b: 5, 
                r: "You have to fetch yesterday's backup. The progress bar crawls. The boss stands behind you breathing heavily: 'Every second costs money, Miller!' You sweat.",
                d: ["Every second costs money", "Restored the web shop's backup, the prices were at zero. The boss stood behind me and breathed. At 80 per cent he had ordered himself a printer, I saw it in the log."] 
            }
        ]
    },
    {
        id: "srv_ac_failure_1",
        title: "Air Conditioning Failure",
        text: "The air conditioning has failed. It feels like 50 degrees in the server room. The rack fans are running at maximum; it sounds like an aircraft carrier. The servers are sweating.",
        opts: [
            { 
                t: "Fetch ice cubes by the bucket", 
                next: "path_ac_ice",
                m: 10, l: -5, a: 5, b: 5, 
                r: "You put bowls of ice from the kitchenette straight into the racks. It does cool them, and the condensation is collecting. A dance on a razor blade.",
                d: ["Ice in the racks", "The air conditioning has failed, and I put bowls of ice in the racks. All of it from the kitchenette. It helped. One of the bowls was strawberry, I saw that too late."] 
            },
            { 
                t: "Wedge the security door open with a chair", 
                next: "path_ac_door",
                m: 5, l: 5, a: -5, b: 10, 
                r: "Fresh corridor air streams in. The temperature falls to a bearable 30 degrees. Except: a permanently open server room door is a massive security risk.",
                d: ["With the chair", "50 degrees in the server room, so I wedged the door open with a chair. It went down to 30. Anyone can walk in now. So far there have been four, all of them looking for the toilet."] 
            },
            { 
                t: "Improvise a USB fan", 
                req: "usb_stick", 
                m: 15, l: -5, a: -5, b: 0, 
                r: "You fiddle about with the connectors and improvise active cooling. It achieves almost nothing and looks extremely technical - and that is exactly how it feels: engineering with no measurable effect.",
                d: ["A USB fan", "The air conditioning dead, the racks as loud as an airfield. I built a fan on a USB port. It is as big as a biscuit. You can see it working if you hold a feather in front of it."] 
            }
        ]
    },
    {
        id: "srv_ac_failure_2a",
        title: "The Stickler for Regulations",
        reqStory: "path_ac_door",
        text: "The data protection officer eases himself into the doorway. He looks sweaty and unhappy. He taps his clipboard. 'Under ISO 27001 and GDPR Article 32, physical access is to be restricted. I have to report this. I hate my job, but rules are rules.'",
        opts: [
            { 
                t: "'Would you like an ice lolly?'", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "You offer him an ice lolly. He sighs, takes it and closes his eyes. 'I have seen nothing.' Corruption always works.",
                d: ["Ice lolly", "The data protection officer had to report that my server room door is open. I gave him an ice lolly. He closed his eyes. 'I have seen nothing.' Afterwards he had blue lips, and the stick is in his clipboard."] 
            },
            { 
                t: "Cite 'emergency clause 7b'", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You invent a rule: 'In the event of thermal overload the hardware protection clause applies.' He blinks, confused, then nods wearily. 'Very well. If you say so. I shall write... exception.' He shuffles off.",
                d: ["Emergency clause 7b", "The door I had wedged open with the chair {since} is a breach. I made up a clause, 7b, thermal overload. He wrote it down. Then he asked, quietly, if there is a 7a as well."] 
            },
            { 
                t: "Lecture him about heat", 
                m: 15, l: -5, a: 10, b: 15, 
                r: "You shout at him: 'Do you want the data to burn?!' He notes down 'uncooperative conduct' and leaves. That will mean paperwork.",
                d: ["Uncooperative conduct", "Shouted at the data protection officer, did he want the data to burn. He noted 'uncooperative'. He hates his job, he had told me that beforehand. His glasses were steamed up, perhaps from the room."] 
            }
        ]
    },
    {
        id: "srv_ac_failure_2c",
        title: "Wetland Habitat",
        reqStory: "path_ac_ice",
        text: "Physics is cruel. The ice melts faster than expected. Puddles form on the floor and creep dangerously close to the power strips. The humidity is at 99%.",
        opts: [
            { 
                t: "Build a drainage channel out of tape", 
                req: "tape", 
                m: 15, l: -5, a: 5, b: 5, 
                r: "You build a complex construction out of duct tape that leads the water into a plant pot. It is ugly, it is a bodge, and it works. Engineering!",
                d: ["Into the flowerpot", "The ice I had put in the racks {since} is water now. Out of duct tape I built a channel, it leads round two bends into a flowerpot. That is the ficus. He is standing up straight for the first time."] 
            },
            { 
                t: "Call Kevin in to mop", 
                rep: { "Kevin": -5 },
                m: 5, l: 10, a: -5, b: 0, 
                r: "'Kevin! Practical training: data centre cleaning!' The apprentice comes with the mop. He grumbles, and your feet stay dry.",
                d: ["Practical training", "Kevin is mopping the server room, the ice in the racks has melted. Data centre cleaning, I said, that comes up in the exam. He noted it and asked if one goes with the cables or against them."] 
            },
            { 
                t: "Put up a 'Wet Floor' sign", 
                m: 2, l: 15, a: 0, b: 10,
                r: "You put the yellow warning sign up. That puts you outside the reach of liability. The fact that the distribution board is about to go for a swim is a technical detail.",
                d: ["Sign is up", "There is water round the power strips, from the ice I had put in the racks {since}. I put up the yellow sign. It reflects beautifully. Seen from inside, it warns you about the corridor."] 
            }
        ]
    },
    {
        id: "srv_legacy_1",
        title: "The Sealed Shaft",
        text: "Behind a humming rack you discover an old ventilation hatch. A yellowed note is stuck to it: 'Only to be opened in the event of the end of the world or a stock market crash. Signed, Baron von Greed (founder).'",
        opts: [
            { 
                t: "Rattle it",
                m: 5, l: -5, a: 5, b: 0,
                r: "Locked. You will need a lever or a code. What you have got is a lungful of dust. *Cough*",
                d: ["Only at the end of the world", "Behind a rack there is a hatch, only to be opened at the end of the world or a stock market crash, signed Baron von Greed. I rattled it. Shut. Dust came out of the gap, and I breathed it in, it is over a hundred years old."]
            },
            { 
                t: "Open the ventilation hatch",
                next: "path_legacy_open",
                m: 5, l: 5, a: -10, b: 5,
                r: "The hatch gives with a grinding noise. That was loud! Let us hope nobody heard it. Behind it is a small, dark cavity.",
                d: ["It creaked", "Opened a hatch behind the rack, the founder had stuck a note on it, only at the end of the world. It creaked through the whole floor. Behind it is a dark space, about as big as a fridge. I said hello into it."]
            }
        ]
    },
    {
        id: "srv_legacy_2",
        title: "The Old Safe",
        reqStory: "path_legacy_open",
        text: "You crawl back into the shaft. The safe has a combination dial. Next to it is an engraving: 'The year the company was founded is the key.' (You do not know it, but Kevin scrawled '1899' on the toilet door the other day.)",
        opts: [
            { 
                t: "Enter code '1899'",
                loot: "corp_chronicles",
                m: 15, l: -5, a: -10, b: 0,
                r: "*Click*. The mechanism springs open! A feeling of triumph runs through you. It smells of old paper and greed.",
                d: ["1899", "In the shaft behind the rack stands a safe, and the founding year is the key. 1899. Kevin wrote it on the toilet door. It smelled of paper. I wiped my hands before I reached in."]
            },
            { 
                t: "Try code '1234'",
                m: 10, l: 0, a: 15, b: 0,
                r: "Nothing happens. You kick the safe in a rage. Your toe hurts.",
                d: ["1234", "Tried '1234' on the old safe behind the hatch. Nothing. Then I kicked it. It comes from a time when safes were still built to be kicked. My big toe knows that now as well."]
            }
        ]
    },
    {
        id: "srv_ghost_1",
        title: "The Unknown Blinking",
        text: "Right at the back in the dark corner, a green LED blinks on a device that appears on no inventory plan. It is covered in dust and hums quietly.",
        opts: [
            { 
                t: "Wipe the dust off and investigate",
                next: "path_ghost_found",
                m: 15, l: -10, a: 5, b: 0,
                r: "You wipe the dust away. Label: 'Project PHOENIX - 1998 - Do Not Touch'. It has been running ever since. Not one restart. Respect.",
                d: ["Project PHOENIX", "Right at the back of the server room runs a device that is on no list. Under the dust: 'Project PHOENIX - 1998 - Do Not Touch'. Never restarted. By then I had already touched it, and I took my hand away very slowly."]
            },
            { 
                t: "Ignore it",
                m: 2, l: 10, a: 0, b: 5,
                r: "Not my ticket, not my problem. You walk away.",
                d: ["Something green", "At the back, in the dark, something green was blinking that is not on the plan. Not my ticket. I left. At the door I looked back once more, and just then it did not blink."]
            }
        ]
    },
    {
        id: "srv_ghost_2",
        title: "PHOENIX Lives",
        reqStory: "path_ghost_found",
        text: "You are standing in front of the mysterious 1998 server again. Today it is making a strange noise. *Click-clack*. As though a hard disk were dying.",
        opts: [
            { 
                t: "Apply percussive maintenance",
                m: 5, l: 5, a: -15, b: 20,
                r: "BAM. The clicking stops. The humming settles. Nothing is as relaxing as violence against hardware.",
                d: ["One blow for PHOENIX", "The device from 1998 was clicking, {since} I had found it in the far corner. I hit it once. It stopped. It has been humming lower ever since, and I have caught myself humming along."]
            },
            { 
                t: "Connect a monitor and fix it",
                m: 45, l: -25, a: 10, b: -10,
                r: "You spend 45 minutes repairing sectors. It... it is hosting the founder's private fan fiction site?! Never mind, it runs again.",
                d: ["Fan fiction", "Repaired sectors for 45 minutes on the server from 1998. It is called PHOENIX, and it holds a story by the founder. It is about a baron with strong arms. There are 212 chapters. I am on nine."]
            }
        ]
    },
    {
        id: "srv_alarm_stuck_1",
        title: "EARS BLEEDING!",
        text: "A false alarm in the server room! The siren blares at 120 decibels. You cannot think. The keypad on the wall is blinking: 'ENTER CODE TO DEACTIVATE'.",
        opts: [
            { 
                t: "Type in 4711",
                m: 5, l: 5, a: -20, b: -10, 
                r: "Silence. Heavenly silence. You saved the day because you remembered the bollocking from the caretaker.",
                d: ["Heavenly silence", "False alarm in the server room, 120 decibels. I typed in 4711. Quiet. The caretaker once tore a strip off me for forgetting the code, it has stuck since. My lips went on swearing for a while without a sound."] 
            },
            { 
                t: "Hit it with the hammer",
                req: "hammer",
                next: "path_alarm_smashed",
                m: 5, l: 0, a: 10, b: 40, 
                r: "The siren is broken, and so is the wall now. Two invoices, one blow.",
                d: ["Two invoices, one blow", "The siren in the server room would not stop, and I had a hammer. It stopped. There is a hole in the wall now, you can see newspaper from 1974 in it. Schalke won."] 
            },
            { 
                t: "Run out",
                m: 30, l: 0, a: 10, b: 10, 
                r: "You wait outside for 30 minutes for the fire brigade. It was only dust in the sensor.",
                d: ["Dust in the sensor", "Fled from the siren in the server room and waited outside for the fire brigade, thirty minutes. It was dust. One of the men blew it away. He took his helmet off specially."] 
            },
            { 
                t: "Try 0000",
                m: 5, l: 0, a: 20, b: 0, 
                r: "WRONG. The siren gets even louder. Your ears ring for hours.",
                d: ["0000", "Tried 0000 on the alarm system in the server room. Wrong. The siren can go louder. I now hear everything with a note underneath, a G sharp, I think. At the baker's I said 'pardon?' twice."] 
            }
        ]
    },
    {
        id: "srv_alarm_stuck_2",
		char: "Egon",
        title: "Egon and the Hole",
        reqStory: "path_alarm_smashed",
        text: "Egon the caretaker is standing in front of the wreckage of the alarm system. He runs a finger over the deep dent in the wall. 'That was no technical defect. That was blunt force.' He turns slowly towards you. 'Did you see anything?'",
        opts: [
            { 
                t: "Offer him your duct tape as a bribe", 
                rem: "tape",
                rep: { "Egon": 10 },
                m: 5, l: 5, a: -10, b: -5, 
                r: "Egon's eyes light up. 'Proper gaffer? The good stuff?' He takes the roll, sticks a piece over the hole in the wall and grins. 'What hole? I see no hole.'",
                d: ["What hole?", "Egon stood in front of the dent I had knocked in the wall {since}. 'That was blunt force.' I gave him my duct tape. The good stuff. He stuck a piece over the hole and smoothed it down with his thumb, very tenderly."] 
            },
            { 
                t: "'There was an enormous rat!'",
                rep: { "Egon": -10 }, 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Egon raises an eyebrow. 'A rat with a hammer?' His look says everything. He writes a report about 'vandalism', and that one certainly does not end up in the filing tray but on the boss's desk.",
                d: ["A rat with a hammer", "That was an enormous rat, I told Egon, he was standing in front of the smashed alarm system. 'A rat with a hammer?' That is exactly how he put it in the report, question mark and all. The boss has it already."] 
            },
            { 
                t: "'It was an emergency...'", 
                rep: { "Egon": 5 },
                m: 10, l: -5, a: -10, b: -10, 
                r: "You explain about the bleeding ears. Egon nods with a grunt. 'Better the wall than your eardrum. You pay for the plaster, though.' He covers for you with the boss, and you owe him one.",
                d: ["Better the wall", "Egon covered for me, because {since} I had silenced the siren with the hammer. I am to pay for the plaster. 'Better the wall than your eardrum.' He had to say it twice, I cannot hear everything yet."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_1",
        title: "Scrapping the Hard Disks",
        text: "A box of 50 old hard disks stands in the server room. Label: 'Strictly confidential: destroy in compliance with data protection!'. Next to it lies the official 'hand degausser', which feels like it takes 100 turns of the crank per disk.",
        opts: [
            { 
                t: "Crank obediently, by the book", 
                next: "path_hdd_kurbel",
                m: 90, l: -20, a: 20, b: 0, 
                r: "You crank yourself a case of tennis elbow. After 90 agonising minutes you are drenched in sweat and your aggression is throbbing. The disks are dead, though. You drag yourself back to your desk.",
                d: ["A hundred turns a disk", "Degaussed fifty old hard disks, with a crank. Ninety minutes. Around disk thirty I started giving them names. That evening I could not turn my key any more, the neighbour let me in."] 
            },
            { 
                t: "Brute force!", 
                req: "hammer",
                next: "path_hdd_hammer",
                m: 15, l: -5, a: -30, b: 0, 
                r: "You lay the disks on the floor and smash them with the hammer. It crashes, splinters fly, your stress level drops. You leave the field of wreckage where it is and go back to work, contented.",
                d: ["With the hammer", "Fifty hard disks were to be destroyed, and I put the crank aside and took the hammer. Inside they are like mirrors. I saw myself a hundred times in the splinters, in one of them smiling."] 
            },
            { 
                t: "Just tip them into the general waste", 
                next: "path_hdd_trash",
                m: 5, l: 15, a: 0, b: 0, 
                r: "You tip the entire box into the black bin by the back entrance. Time saved! You wash your hands in innocence and walk back to your office, unremarkably.",
                d: ["Into the black bin", "Tipped the box of confidential hard disks into the general waste, by the back door. It clattered for a long time. Afterwards I washed my hands. A crow was sitting on the lid and had watched."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_2a",
		char: "Dr. Wichtig",
        title: "Aching Muscles and Praise",
        reqStory: "path_hdd_kurbel",
        text: "A little later the boss appears in your office. 'Miller, I saw the neatly degaussed disks in Stores earlier. That is what I call diligence! Real handwork!' He claps you hard on the shoulder, of all places on the cranking arm.",
        opts: [
            { 
                t: "Bear the pain with a smile", 
                rep: { "Dr. Wichtig": 15 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "You grit your teeth. The boss is seriously impressed by your commitment. That wretched cranking has at least earned you a large amount of credit with him.",
                d: ["That arm, of all arms", "The boss praised me for the hard disks and clapped me on the shoulder, the one with the crank. I smiled. Then he clapped it again, because I had looked so friendly."] 
            },
            { 
                t: "'That is a case for the workplace safety board!'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 5, a: -10, b: 5, 
                r: "The boss rolls his eyes. 'Always this self-pity in IT.' The praise has evaporated and your arm still hurts.",
                d: ["Self-pity in IT", "Held my arm and told the boss something about the workplace safety board, {since} I had cranked fifty disks. He rolled his eyes. Just before that he had said 'diligence'. He took the word away with him when he left."] 
            },
            { 
                t: "Use the goodwill: demand a break", 
                m: 30, l: 15, a: -15, b: 0, 
                r: "You demand an ergonomic recovery break. The boss nods graciously. You do nothing for 30 minutes and massage your forearm.",
                d: ["Ergonomic recovery", "Because the boss saw the clean hard disks, there was half an hour's break for the cranking arm. I massaged it, with the other one. Now they both hurt, but the left one started it."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_2b",
		char: "Egon",
        title: "The Field of Wreckage",
        reqStory: "path_hdd_hammer",
        text: "Some time after your work with the hammer, Egon the caretaker is on his round, standing in the server room shaking his head at the mountain of splintered plastic and bent metal. He rings you: 'Who has been rampaging in here?! I will never shift that with an ordinary broom!'",
        opts: [
            { 
                t: "Promise him an energy drink", 
                rem: "energy",
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'I will put a can out for you later, Egon.' He grunts. 'Very well. But never do that again.' Your hammer massacre goes unpunished.",
                d: ["A can for Egon", "Egon stood in front of the heap of splinters I had made with the hammer {since}. I promised him an energy drink. 'Very well.' He sweeps with a swing. His bucket is glittering like a funfair."] 
            },
            { 
                t: "Snap at him: 'That is what you are paid for!'",
                rep: { "Egon": -15 }, 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Egon hangs up without a word. Not 10 minutes later the light and the heating in your office go off for no reason. Never pick a fight with Egon.",
                d: ["Light and heating", "That is what you are paid for, I told Egon on the phone, it was about the wreckage in the server room. He hung up. Shortly afterwards my light went out. The heating as well. I am writing this in gloves."] 
            },
            { 
                t: "'That was only the data protection troll.'",
                rep: { "Egon": -10 }, 
                m: 2, l: 5, a: 5, b: 5, 
                r: "'The what?' Egon buys none of it and swears anyway — not at you, at 'IT' in general, which from now on means you. He does sweep the heap up. Slowly.",
                d: ["The data protection troll", "Egon asked who had been rampaging in the server room. The data protection troll, I said. He does not believe me. He swept it up all the same, very slowly, and with every stroke he said 'IT'."] 
            }
        ]
    },
    {
        id: "srv_hdd_destroy_2c",
        title: "Data Leak",
        reqStory: "path_hdd_trash",
        text: "A fair amount of time has passed since you disposed of the rubbish. Then comes a panicked email from the compliance officer: 'There are old hard disks blowing about the yard! Somebody has been through the bin! Who failed to destroy these?!'",
        opts: [
            { 
                t: "'I have certificates of destruction!'", 
                m: 5, l: 0, a: 10, b: 30, 
                r: "That was stupid. The compliance officer demands the documents at once. You have dug your own grave.",
                d: ["Certificates", "The hard disks are lying about the yard, {since} I had tipped them in the bin. I have certificates, I wrote. The man from Compliance would like to see them. I looked up what one of those looks like. It has an eagle."] 
            },
            { 
                t: "Push Kevin the apprentice forward", 
                rep: { "Kevin": -15 },
                m: 10, l: 5, a: 10, b: 20, 
                r: "You write back: 'Kevin was supposed to shred them!' Kevin gets a gigantic dressing-down.",
                d: ["Kevin was supposed to shred them", "The wind is blowing old hard disks across the yard, and I named Kevin. He got an almighty dressing-down. Then he asked me if I know where the shredder is. He wants to do it properly next time."] 
            },
            { 
                t: "Run out and collect the disks", 
                m: 30, l: -15, a: 20, b: 10, 
                r: "You race out into the yard, crawl about on the tarmac and gather the drives back up. The worst humiliation imaginable, and you avert the ultimate disaster.",
                d: ["On the tarmac", "Crawled across the yard on all fours collecting the hard disks I had thrown away {since}. 49 of them. There had been fifty. From the smoking corner somebody called: 'Cold! Colder!'"] 
            }
        ]
    },
    {
        id: "srv_paywall_1",
        title: "Ransomware from the Vendor",
        text: "An ancient piece of proprietary server software has started demanding a credit card authorisation for a 'mandatory licence renewal' (€499); otherwise it shuts down in 5 minutes. The boss is on a plane and unreachable. Nobody in Accounts is picking up the phone.",
        opts: [
            { 
                t: "Let it shut down", 
                next: "path_paywall_down", 
                m: 5, l: 10, a: 0, b: 30, 
                r: "No money, no service. You let the timer run out. The server shuts down. Logistics cannot send any more parcels today. Tomorrow there will be an enormous drama.",
                d: ["Timer run out", "An old piece of server software wanted 499 euros, at once, the boss was on a plane. I watched the counter until it was at zero. Now no parcels go out any more. At three I held my breath."] 
            },
            { 
                t: "Use the 'Black Card'", 
                req: "black_card", 
                next: "path_paywall_card", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "You type in the Nigerian prince's details. *Payment accepted*. Somewhere in Zamunda an offshore account is debited. The server purrs obediently on. No outage.",
                d: ["Payment accepted", "Paid for the licence of the old server with the prince's card, 499 euros. Payment accepted. Somewhere in Zamunda something goes ping now. I put the card away again with both hands."] 
            },
            { 
                t: "Reset the timer over and over with a script", 
                req: "admin_pw", 
                next: "path_paywall_hack", 
                m: 20, l: -5, a: 15, b: 5, 
                r: "You write a nasty script that winds the server's system clock back every 4 minutes. An extremely shaky hack, guaranteed to blow up in your face tomorrow.",
                d: ["Every four minutes", "A piece of server software wanted money or it would go off in five minutes. My script now turns the clock back every four. For the server it is always just before the break. I envy it a little."] 
            }
        ]
    },
    {
        id: "srv_paywall_2a",
        title: "Queries from Support",
        reqStory: "path_paywall_card",
        text: "The phone rings. It is support for the server software. 'Many thanks for the licence renewal. We do have to ask, though... why has your payment provider registered a billing address in Lagos, Nigeria?'",
        opts: [
            { 
                t: "'That is our new shell company.'", 
                m: 10, l: 0, a: -5, b: 5, 
                r: "The support agent clears his throat. 'Tax optimisation? I see. We shall not ask any further.' Phew. That went narrowly past a money-laundering investigation.",
                d: ["An address in Lagos", "The vendor rang, why is our billing address in Lagos. Our new shell company, I said. He cleared his throat. Then he wanted to know what the weather is like there, and I said 'tax-free'."] 
            },
            { 
                t: "Hang up without a word", 
                m: 2, l: -5, a: 5, b: 0, 
                r: "The licence is paid for. You do not have to talk to anybody about it. Click.",
                d: ["Click", "A very friendly person wanted to know why {since} I had paid for the licence with a card from Nigeria. I hung up. He rang twice more. The third time it was Gabi, and I hung up on her as well."] 
            }
        ]
    },
    {
        id: "srv_paywall_2b",
        title: "The Time Paradox",
        reqStory: "path_paywall_hack",
        text: "Your time-loop hack is running. Unfortunately the mail server has picked up the manipulated system time. The entire department is currently wondering why every freshly sent email carries the date '01/01/1970'.",
        opts: [
            { 
                t: "Stop the script and pay", 
                m: 20, l: -5, a: 15, b: 10, 
                r: "You stop the hack and force the boss into paying by text message. The emails have the right date again, and you are in serious trouble over the hack.",
                d: ["By text message", "All our emails were dated 1970, because of my script. I stopped it and got the boss to pay by text, he had just landed. He replied with a single letter. It was a capital M."] 
            },
            { 
                t: "'That is a feature.'", 
                m: 5, l: 10, a: 5, b: 10, 
                r: "You claim it is a 'retro encryption method'. A few colleagues believe it. The rest regard IT as a complete joke.",
                d: ["That is a feature", "Our emails come from the year 1970, because {since} I had been turning the clock. Retro encryption, I said. Two people believed it. Holger now writes 'Peace' under his messages."] 
            }
        ]
    },
    {
        id: "srv_paywall_2c",
        title: "Logistics on the Floor",
        reqStory: "path_paywall_down",
        text: "The head of logistics is standing in your office in tears. 'The lorries are backed up onto the main road! The barcode scanner server is offline! We are having to label the parcels with marker pens!'" ,
        opts: [
            { 
                t: "Feign sympathy: 'The boss did not pay.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -15, b: 15, 
                r: "You throw the CEO under the bus. The head of logistics rings Management in a fury. You lean back. Not your budget, not your problem.",
                d: ["The boss did not pay", "The head of Logistics cried in my office, the lorries are backed up to the main road. The boss did not pay, I said. He rang upstairs at once. Through the ceiling you could hear both halves of the conversation."] 
            },
            { 
                t: "Give him a stapler", 
                m: 2, l: 5, a: 5, b: 0, 
                r: "'Here, staple the delivery notes on.' He stares at you in disbelief. 'You are a monster, Miller.'",
                d: ["A stapler", "Gave the head of Logistics a stapler, his scanner is dead, because {since} I had let the server run out. One can staple delivery notes too. 'You are a monster, Miller.' He took it and asked about staples."] 
            }
        ]
    },
    {
        id: "srv_acid_1",
        title: "Corrosive Hazard",
        text: "The old emergency battery (UPS) has a leak! Yellowish battery acid is dripping onto the raised floor and hissing. It is eating its way through the metal grating, smoking, straight towards the unprotected mains cables. This is one step short of meltdown.",
        opts: [
            { 
                t: "Deploy the fire extinguisher", 
                req: "fire_ext", 
                next: "path_acid_freeze", 
                m: 5, l: 0, a: -10, b: 0, 
                r: "PFFFFT! You spray CO2 straight onto the puddle. The acid is blast frozen and sets into a harmless white lump. Clean, safe, solved stone cold.",
                d: ["Flash-frozen", "Acid was running out of the old UPS, straight for the main cables. I froze it with CO2. Now there is a white lump, and it crackles. It was four fingers short of the cable, I measured it, with a ruler."] 
            },
            { 
                t: "Soak it up with cardboard and old boxes", 
                next: "path_acid_cardboard", 
                m: 25, l: -10, a: 25, b: 0, 
                r: "You throw rubbish onto the acid. Your fingers sting slightly, your shoes now have white marks, and the mains cables are safe for the time being.",
                d: ["Cardboard on top", "Threw old boxes on the battery acid in the server room. It hissed and then it did not. My shoes have white dots. They are very even, Holger asked where one can buy those."] 
            },
            { 
                t: "Call Egon the caretaker", 
                next: "path_acid_egon", 
                rep: { "Egon": -5 },
                m: 15, l: 5, a: 5, b: 5, 
                r: "You fetch Egon. He sees the acid, swears for 10 minutes straight about 'this expensive electronic junk' and scatters cat litter over it. He hates you for it.",
                d: ["Cat litter", "A battery in the server room has leaked, and I fetched Egon. He swore for ten minutes without using a word twice. Then he poured cat litter on it. He has no cat. I did not ask."] 
            }
        ]
    },
    {
        id: "srv_acid_2a",
		char: "Egon",
        title: "Cleaning Duty",
        reqStory: "path_acid_freeze",
        text: "Egon comes into the server room to see that all is well. He looks at the frozen block of acid on the floor. He grabs a hand brush and dustpan and simply sweeps the harmless lump of ice up.",
        opts: [
            { 
                t: "Accept the applause", 
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Egon nods his approval at you. 'Cleverly done, IT boy. Nice and clean. No fumes.' You enjoy the moment of tradesman's respect.",
                d: ["Cleverly done, IT boy", "Egon simply swept up the frozen lump of acid I had made {since}. 'Nice and clean. No fumes.' He nodded to me. I kept the fire extinguisher in my hand a little longer, by the handle, as after a duel."] 
            }
        ]
    },
    {
        id: "srv_acid_2b",
        title: "Eaten Through",
        reqStory: "path_acid_cardboard",
        text: "The boxes were not enough. The corrosive liquid has eaten through the cardboard. It is dripping again. Worse: it is dripping onto a network rail. Two machines in Accounts lose their connection.",
        opts: [
            { 
                t: "Seal it with tape", 
                req: "tape",
                m: 15, l: -5, a: 10, b: 5, 
                r: "You wind acid-resistant (?) tape around the leak. The fumes sting your nose. All you have done is postpone the problem. The network is running again.",
                d: ["It stings the nose", "The cardboard on the acid is gone, eaten. I wound tape round the leak. The roll does not say if it can take acid. Two machines in Accounts are working again, my sense of smell is not."] 
            },
            { 
                t: "Ignore Accounts", 
                m: 2, l: 5, a: 5, b: 10, 
                r: "Two outages are acceptable collateral damage. Ms Elster will raise a ticket. That can wait until tomorrow.",
                d: ["Until tomorrow", "The cardboard I had thrown on the acid {since} is through. In Accounts two machines are down. I left it. Ms Elster is writing a ticket about it, by hand, from here you can hear her put the ruler down."] 
            }
        ]
    },
    {
        id: "srv_acid_2c",
		char: "Egon",
        title: "Egon's Revenge",
        reqStory: "path_acid_egon",
        text: "Egon has cleared up the acid damage, and he has left you a lesson. He has locked your office bin with a padlock. A note hangs from it: 'Hazardous waste disposal by request only.'",
        opts: [
            { 
                t: "Throw the rubbish into the corridor", 
                rep: { "Egon": -10 },
                m: 5, l: 5, a: 15, b: 5, 
                r: "You defiantly tip your waste paper outside the door. The cold war between you and facilities management is under way.",
                d: ["Waste paper in the corridor", "Egon put a padlock on my waste paper bin, because {since} he had had to clear up the acid. I tipped my rubbish out in front of the door. An hour later it was lying in front of the door, sorted by colour."] 
            },
            { 
                t: "Take the screwdriver to it", 
                req: "screw", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "You crack the cheap lock in two minutes. Egon is quietly impressed, and from then on he simply leaves the bin unemptied.",
                d: ["Two minutes", "Picked the lock that Egon hung on my waste paper bin. Hazardous waste by request only, said the note. He looked at the damage and said 'neat'. The bin is no longer emptied, I carry everything out in my jacket pocket."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_1",
        title: "A Severe Lean",
        text: "Somebody caught the levelling feet of Rack 2 while hoovering. The 500kg structure is listing and tipping forwards with agonising slowness. If it goes, it will tear the thick fibre trunk line out of the ceiling!",
        opts: [
            { 
                t: "Wedge the Windows 95 manual under it",
                rem: "manual", 
                next: "path_rack_manual", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "You ram the thick tome under the sinking corner with your foot. It stops the fall to the millimetre. Historical knowledge props up modern technology.",
                d: ["Windows 95 holds", "Rack 2 was tipping, 500 kilos, very slowly. I kicked the Windows 95 manual under it. It is standing. On the spine you can still read 'Getting Started'."] 
            },
            { 
                t: "Prop it up with your bare hands", 
                next: "path_rack_hold", 
                m: 45, l: -10, a: 30, b: 5, 
                r: "You push against the rack with all your strength until Egon finally arrives with a jack. You stand there shaking for 45 minutes. Your back is absolute pulp afterwards.",
                d: ["45 minutes of Atlas", "Rack 2 fell over, nearly, and I held it until Egon came with the jack. 45 minutes. In that time my phone rang three times. It was lying on top of the rack."] 
            },
            { 
                t: "Use it as a lasso: LAN cable", 
                rem: "cable", 
                next: "path_rack_cable", 
                m: 10, l: -5, a: 5, b: -10, 
                r: "You throw the LAN cable over the top edge of the rack like a cowboy and lash the other end to a thick heating pipe. The case creaks, and it holds!",
                d: ["Cowboy", "Threw a LAN cable round Rack 2 as it was going over, and tied it to the heating pipe. It holds. With the first throw I only got the lamp. Kevin says the pipe sounds like a guitar now, he has plucked it."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_2a",
        title: "ISO Pain",
        reqStory: "path_rack_cable",
        text: "In the afternoon an external ISO security auditor stares at the heavy rack, shaking his head; the only thing keeping it from going over is a ridiculous grey LAN cable tied to the heating pipe. He weeps quietly.",
        opts: [
            { 
                t: "'Better than dominoes.'", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "He has to agree through gritted teeth. Visually a nightmare, practically a masterstroke.",
                d: ["Better than dominoes", "An auditor cried because Rack 2 is hanging from a LAN cable, {since} I had thrown it. Better than dominoes, I said. He looked and counted the racks behind it. There are seven."] 
            },
            { 
                t: "'That is Cat7. It will hold.'", 
                m: 5, l: -5, a: 0, b: 5, 
                r: "The auditor takes notes, shaking. 'Load-bearing capacity of data cables... not standardised.' He fails you on the audit, and you did prevent a server crash.",
                d: ["Cat 7, it will hold", "Explained to the auditor that a network cable carries half a rack, it is Cat 7 after all. The load is not standardised. Failed. As a goodbye he touched the cable very lightly, with one finger, and let go at once."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_2b",
		char: "Kevin",
        title: "The Pressed Book",
        reqStory: "path_rack_manual",
        text: "Kevin discovers your propping manoeuvre. He sees how 500 kilos of server have compressed the ancient Windows 95 manual into a solid brick of paper. 'Mental. That is like one of those hydraulic press videos on YouTube!'",
        opts: [
            { 
                t: "Try to recover the book, riskily", 
                m: 10, l: -10, a: 5, b: 0, 
                r: "You kick the book to free it. The rack wobbles ominously. Better left. The manual is now an eternal foundation of IT.",
                d: ["An eternal foundation", "I wanted the Windows 95 manual back, {since} it had had to go under the rack, and I kicked it. The rack moved. I moved too. The book is staying there now, with one dog-ear sticking out."] 
            },
            { 
                t: "Leave it to Kevin", 
                rep: { "Kevin": 5 },
                m: 2, l: 10, a: -5, b: 0, 
                r: "Kevin is delighted by the destruction. He takes photographs for Reddit. You let him have his fun.",
                d: ["Photos for Reddit", "Kevin has discovered the manual with 500 kilos of server on top. It is as flat as a tile. He photographed it from every side, on his stomach. One comment already asks if you can still buy it."] 
            }
        ]
    },
    {
        id: "srv_rack_slip_2c",
        title: "Workplace Accident",
        reqStory: "path_rack_hold",
        text: "Your heroic effort of muscle exacts its tribute. You are lying flat on your back on the floor of the break room. An email from Sabine (HR) arrives on your phone: 'Mr Miller, please complete form AU-22 for the back pain. Standing up!'",
        opts: [
            { 
                t: "Tape your back with duct tape", 
                req: "tape",
                m: 10, l: -5, a: -10, b: 0, 
                r: "You quietly wind duct tape around your lumbar spine like a supporting corset. It helps surprisingly well! You can hobble again.",
                d: ["Standing up!", "My back has gone, {since} I had held up the rack. I wound duct tape round it, under my shirt. It makes you stand very straight. Two people asked if I had been promoted. I am afraid of this evening."] 
            },
            { 
                t: "Ignore it and go on lying there", 
                m: 20, l: 15, a: 10, b: 5, 
                r: "You simply stay lying on the floor. Half an hour of paid break. Somebody steps awkwardly over you.",
                d: ["On the floor", "Lay on my back in the break room for half an hour, because of the rack. Sabine wants me to fill in a form standing up. Somebody climbed over me and said 'enjoy your lunch'. There is a fork under the fridge."] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_1",
        title: "Mortal Danger in the Rack",
        text: "You step into the server room and your heart stops. Somebody has put a full, steaming mug of coffee directly on the ventilation grille of the core router.",
        opts: [
            { 
                t: "Punch the wall in rage", 
                next: "path_cup_rage", 
                m: 5, l: 0, a: -10, b: 5, 
                r: "This is sabotage! You rage for minutes before you take the mug away to safety.",
                d: ["Against the wall", "There was a full mug of coffee on the core router, steaming. I hit the wall. Then again. The mug trembled when I did it, and that is when I thought I had better take it away after all."] 
            },
            { 
                t: "Just drink the mug dry", 
                next: "path_cup_drink", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Coffee is coffee. You down it. It tastes of hazelnut, IT hazard and cowardice.",
                d: ["Hazelnut", "A mug of coffee on the router, filled to the brim, who does a thing like that. I drank it. Hazelnut. There was lipstick on the rim, I only saw that afterwards."] 
            },
            { 
                t: "Remove the mug in slow motion", 
                next: "path_cup_slow", 
                m: 10, l: -10, a: 10, b: -5, 
                r: "Your hands are shaking, but you lift the thing carefully. The core router is saved from death by liquid.",
                d: ["In slow motion", "Lifted a full mug of coffee off the core router. Very slowly. I did it from the knees. It is four steps to the table, and I took eleven."] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_2a",
		char: "Chantal",
        title: "The Culprit",
        reqStory: "path_cup_slow",
        text: "You are just about to take the mug to the sink when Chantal comes in. 'Oh, thanks, Miller! I put that there on purpose so the router keeps it warm!'",
        opts: [
            { 
                t: "Deliver a lecture on hardware prices", 
                rep: { "Chantal": -3 },
                m: 15, l: 5, a: -10, b: 0, 
                r: "You spend 15 minutes going through what a core router costs. She scrolls Insta throughout, irritated.",
                d: ["What a router costs", "Chantal puts her coffee on the router so that it stays warm. I spent a quarter of an hour working out for her what one costs. She scrolled. At the end she asked if it comes with a coaster too."] 
            },
            { 
                t: "Press the mug into her hand without a word", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Your look is lethal. She takes the coffee and flees.",
                d: ["Without a word", "The mug on the core router was Chantal's, the router was keeping it warm. I pressed it into her hand and said nothing. She walked off backwards. From the corridor I heard: 'But it is cold.'"] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_2b",
        title: "On Camera",
        reqStory: "path_cup_rage",
        text: "Your tantrum was recorded by the security camera in the server room. HR send you an email about 'aggressive conduct in the workplace' and demand a statement.",
        opts: [
            { 
                t: "Apologise through gritted teeth", 
                m: 5, l: 0, a: 15, b: -5, 
                r: "You swallow your pride. HR are satisfied. Your mood is foul.",
                d: ["A statement", "The camera in the server room filmed me, {since} I had hit the wall over a mug of coffee. HR wanted an apology. I wrote one. They did not say if it should go to the wall."] 
            },
            { 
                t: "Plead 'imminent danger'", 
                m: 10, l: 0, a: 5, b: 5, 
                r: "You write a dramatic report on hardware security. HR do not understand a word of it and drop the matter.",
                d: ["Imminent danger", "Sent HR a three-page report on why one has to hit the wall when there is a mug on the router. The word 'capillary' appears four times. They have dropped the matter. The video they would like to keep."] 
            }
        ]
    },
    {
        id: "srv_coffee_cup_2c",
        title: "Sugar Shock",
        reqStory: "path_cup_drink",
        text: "That evidently was not an ordinary coffee. There was a double espresso with four spoonfuls of sugar in that mug. Your pulse shoots to 180 and you start to sweat.",
        opts: [
            { 
                t: "Squeeze a stress ball", 
                req: "stressball", 
                m: 5, l: 0, a: -15, b: 0, 
                r: "You abuse the ball until your hands hurt. It does actually help to work the energy off.",
                d: ["Squeezed the ball", "The coffee I had drunk off the router {since} was a double espresso with four sugars. I squeezed a stress ball until it was another shape. It has kept it. It is a pear now."] 
            },
            { 
                t: "Use the hyperfocus on tickets", 
                m: 5, l: -10, a: 15, b: 0, 
                r: "In your frenzy you close five old tickets before the shakes set in. Your nerves are finished. The pile has visibly shrunk.",
                d: ["Five tickets", "My pulse was at 180, from somebody else's coffee. I closed five old tickets, one of them was from 2019. The man does not work here any more. I answered him anyway, in great detail."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_1",
        title: "Rodent in the System",
        text: "You hear a suspicious rustling and scratching under the raised floor. You lift a grating panel and see a fat rat working its way through the insulation of a fibre cable!",
        opts: [
            { 
                t: "Throw an old doughnut in as bait", 
                rem: "donut", 
                next: "path_rat_donut", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "The rat lets go of the cable, snatches the doughnut in a flash and disappears into the dark. Danger averted! (Doughnut used up)",
                d: ["In exchange for a doughnut", "Under the raised floor a rat was sitting at the fibre cable, and I threw her an old doughnut. She let go of the cable. You could hear her tugging. The doughnut would not go through the hole, so she turned it."] 
            },
            { 
                t: "Drive it off with the fire extinguisher", 
                req: "fire_ext", 
                next: "path_rat_ext", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "You spray hissing CO2 into the floor. A gigantic fog forms, and the rat flees in panic.",
                d: ["Fog under the floor", "A rat was chewing the fibre cable, and I sprayed CO2 under the floor. It came up again out of every hole, all over the room at once. Somewhere in the white, something sneezed."] 
            },
            { 
                t: "Shut the panel again, quickly", 
                next: "path_rat_ignore", 
                m: 2, l: 5, a: 10, b: 10, 
                r: "Out of sight, out of mind. Let us hope she does not gnaw all the way through the cable.",
                d: ["Panel shut", "I lifted a floor panel, and under it sat a rat with a cable in her mouth. We looked at each other. Then I put the panel back. She waited until it was shut, and carried on."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_2a",
        title: "The Pet",
        reqStory: "path_rat_donut",
        text: "The rat seems to have loved your doughnut. When you go back into the server room in the afternoon she is sitting in exactly the same spot, staring at you expectantly.",
        opts: [
            { 
                t: "Give her a name and ignore her", 
                m: 5, l: 10, a: -5, b: 5, 
                r: "You call her 'Cisco' and let her be. As long as she does not eat cables, you two get along.",
                d: ["Cisco", "The rat I had given the doughnut to {since} was sitting in the same place again. She is called Cisco now. I did not feed her. She looked at my pockets, the left one first."] 
            },
            { 
                t: "Fetch Egon with a mousetrap", 
                rep: { "Egon": 5 },
                m: 15, l: 0, a: 5, b: 0, 
                r: "Egon sets traps without mercy. Something in you says traitor.",
                d: ["Egon's traps", "Egon has set traps for the rat under the floor, I had fetched him. And she had only been waiting. He uses cheese for bait. I did not tell him that she prefers something sweet."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_2b",
        title: "False Alarm",
        reqStory: "path_rat_ext",
        text: "The CO2 fog from your fire extinguisher attack has set off the optical smoke detectors in the server room. The deafening sirens howl through the whole building.",
        opts: [
            { 
                t: "Acknowledge the alarm in a panic", 
                m: 10, l: 0, a: 20, b: 0, 
                r: "You run to the fire alarm panel and type the code in. You have tinnitus. The fire brigade stays at home.",
                d: ["Code typed in", "My fog against the rat set off the smoke detector. I ran and typed in the code. The fire brigade stayed at home. The sound has stayed too, in both ears, a little higher on the left."] 
            },
            { 
                t: "Act as though you were never there", 
                m: 5, l: 5, a: 10, b: 15, 
                r: "You sneak out. Shortly afterwards HR evacuate half the building.",
                d: ["Never was here", "Sirens were howling all over the building, because {since} I had gone for a rat with the fire extinguisher. I crept out. In the car park I stood among everybody and asked what was going on."] 
            }
        ]
    },
    {
        id: "srv_rat_cable_2c",
        title: "Bitten Through",
        reqStory: "path_rat_ignore",
        text: "Your wilful blindness is punished hard. The rat really has bitten through the fibre cable. The entire second floor is offline and the phone rings every second.",
        opts: [
            { 
                t: "Claim the provider has an outage", 
                m: 5, l: 5, a: 5, b: 15, 
                r: "You lie to the entire second floor. People calm down for the time being. The problem remains.",
                d: ["Outage at the provider", "The second floor has no network, the rat got through. The provider, I said, seven times, to seven people. The eighth really was the provider. He wanted to know if everything was all right at our end."] 
            },
            { 
                t: "Laboriously splice the cable", 
                m: 45, l: -10, a: 25, b: 0, 
                r: "You lie face down in the raised floor and mend the delicate fibre. Your back aches, and the network is running again.",
                d: ["Fibre by fibre", "Lay on my stomach in the raised floor and mended the fibre cable, the rat had bitten through it, {since} I had let her get on with it. A fibre is thinner than a hair. In one corner lay a crumb, she had eaten there."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_1",
        title: "The Screw Massacre",
        text: "You trip over a power cable and an open box of tiny case screws spills across the grated floor. Most of them fall clattering down into the darkness.",
        opts: [
            { 
                t: "Swear and leave the lot", 
                next: "path_screws_ignore", 
                m: 2, l: 5, a: 15, b: 5, 
                r: "So the next server will be a few screws short. The rack is hardly going to collapse.",
                d: ["Click, clack, gone", "Tripped over a cable and emptied out a box of a thousand little screws. Nearly all of them fell through the grille. You could hear them for a long time. The last one rolled, and I listened to it right to the end."] 
            },
            { 
                t: "Improvise a fishing rod from duct tape", 
                req: "tape", 
                next: "path_screws_tape", 
                m: 15, l: -5, a: 5, b: 0, 
                r: "You wind tape sticky side out around a pen and fish about blind. You rescue 80% of the screws.",
                d: ["Fishing in the raised floor", "Fished screws out from under the floor with duct tape and a pen, I had knocked over the box. Eight out of ten are back. A cogwheel came up as well. We have nothing here with cogwheels."] 
            },
            { 
                t: "Take a new set of screws", 
                loot: "screw", 
                next: "path_screws_loot", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Never mind. You reach into the shelf and simply take a new set, screwdriver included. Life is too short for searching.",
                d: ["A new set", "The box of screws fell over, all of them under the floor, so I took a new set. The screwdriver was lying right next to it. On the shelf there is now a clean rectangle in the dust."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_2a",
        title: "Dust and Dirt",
        reqStory: "path_screws_tape",
        text: "As well as the screws, your sticky rod has brought a few dead insects and enormous black dust bunnies out of the sub-floor. Your hands are extremely dirty.",
        opts: [
            { 
                t: "Just wipe them on your trousers", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You now look like a car mechanic. The admin look par excellence.",
                d: ["On my trousers", "On the sticky rod I had been fishing with {since} there were also two beetles and a dust bunny the size of a hamster. I wiped my hands on my trousers. You can see ten fingers on them now, all pointing down."] 
            },
            { 
                t: "Wash your hands thoroughly in the toilets", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "The water runs black, then grey, then for a long time not clear. The colleague at the next basin takes two steps back and asks no questions. Ten minutes later you smell of liquid soap instead of underfloor.",
                d: ["Black, grey, a long time not clear", "Washed my hands for ten minutes, it was very dirty under the floor. The colleague at the next basin moved two steps to the side. Then he pointed at the hand dryer, dripping, and let me go first."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_2b",
        title: "Shortage During the Rebuild",
        reqStory: "path_screws_loot",
        text: "You took the new pack of screws. Unfortunately that was the very last set! Later, during the rack rebuild, you find yourself exactly one screw short of fixing the rail.",
        opts: [
            { 
                t: "Let the case wobble", 
                m: 2, l: 5, a: 10, b: 5, 
                r: "The panel now vibrates with every burst of disk activity. It sounds dreadful.",
                d: ["It vibrates", "There is a screw missing on the rack, because {since} I had taken the last set. The panel now rattles whenever somebody saves something. For a few hours I have known all over the room when Ms Elster has her coffee."] 
            },
            { 
                t: "Use a cable tie instead", 
                req: "zip_ties", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "You lash the heavy panel down with plastic. A builder's bodge, and it does not wobble.",
                d: ["Plastic instead of metal", "Exactly one screw was missing when I rebuilt the rack. I took a cable tie and pulled it so tight that it sang. It is red. At least one can find the place again."] 
            }
        ]
    },
    {
        id: "srv_spilled_screws_2c",
		char: "Egon",
        title: "Landmine",
        reqStory: "path_screws_ignore",
        text: "Egon steps into the server room and treads squarely on one of the remaining sharp screws. It drills deep into the thick sole of his work boot. He bellows the whole corridor down.",
        opts: [
            { 
                t: "Bring him a tea by way of apology", 
                rep: { "Egon": 5 },
                m: 10, l: 0, a: 5, b: 0, 
                r: "You buy his forgiveness. Egon loves tea more than intact boots.",
                d: ["A tea for the sole", "Egon trod on one of the screws I had left lying {since}. I brought him tea. He drank it with his shoe in his hand and looked at the screw from time to time. 'M3,' he said."] 
            },
            { 
                t: "Hide quietly in your office", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: 5, b: 0, 
                r: "You take cover until the swearing in the corridor dies down.",
                d: ["Under cover", "Egon stood on one leg in the server room and bellowed down the corridor, one of my screws was in his shoe. I sat under my desk. There is one there too. I found it with my knee."] 
            }
        ]
    },
    {
        id: "srv_workout_2c",
		char: "Dr. Wichtig",
        title: "The Observer",
        reqStory: "path_workout_watch",
        text: "You are standing in the server room. A nasty email from the boss pops up on the monitor. 'Miller! Why were you standing in the corridor chewing for 30 minutes earlier, staring at Marketing, while the company network limps along?!'",
        opts: [
            { 
                t: "Delete the email pointedly", 
				rep: { "Dr. Wichtig": -10 },
                m: 2, l: 5, a: 5, b: 15, 
                r: "Lid on, problem deferred. That will certainly earn a verbal bollocking later. For now you have your peace.",
                d: ["Email deleted", "The boss wants to know why {since} I had stood in the corridor chewing for half an hour, looking at Marketing. I deleted the email. Then I emptied the bin. Then I wiped my mouth."] 
            },
            { 
                t: "'I was calibrating the Wi-Fi!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: 0, b: -5, 
                r: "You reply in a flash with fake technical facts. The boss buys it. 'So one calibrates the Wi-Fi standing up. Understood.'",
                d: ["Wi-Fi calibrated", "Replied to the boss that I had been calibrating the Wi-Fi in the corridor, for half an hour, next to Marketing. He believed it. 'Standing up, then.' Shortly afterwards he was in the corridor himself, holding up his phone."] 
            }
        ]
    },
    {
        id: "srv_awkward_1",
		char: "Kevin",
        title: "An Unfortunate Position",
        text: "Kevin has crawled under Rack 4 in the server room and got stuck. 'Boss, my jumper has caught in the fan guard! I cannot get my arm out!' You have to help him. You lean low over him and tug at his arm.",
        opts: [
            { 
                t: "Pull hard and puff", 
                next: "path_awkward_elster", 
                m: 10, l: 0, a: 5, b: 15, 
                r: "You are both panting with the effort. Kevin groans. At that moment the door opens. Ms Elster stares at you. You are hanging over Kevin. She goes chalk white, says 'Forgive the interruption' and slams the door shut again.",
                d: ["Forgive the interruption", "Kevin's jumper was stuck under Rack 4, and I pulled. We were both puffing hard. Then the door opened, Ms Elster. She knocked once she was outside again."] 
            },
            { 
                t: "Use a script off the boot stick", 
                rep: { "Kevin": 5 },
                req: "usb_stick",
                m: 5, l: -5, a: -5, b: 0, 
                r: "You reboot the server. The fan stops for 5 seconds. Kevin pulls his arm out. No embarrassing wrestling, no audience. Perfectly solved.",
                d: ["Five seconds", "Kevin's sleeve was caught in the fan of Rack 4. I restarted the server from the stick, and for five seconds the fan stood still. He got free. He smells of warm jumper now, and so does the fan."] 
            },
            { 
                t: "Laugh at him and take photographs", 
                rep: { "Kevin": -10 },
                next: "path_awkward_photo", 
                m: 2, l: 10, a: -10, b: 5, 
                r: "You whip out your phone. Kevin whimpers. 'Please not on the intranet!' That will make a splendid meme for the Christmas party.",
                d: ["Please not on the intranet", "Kevin was lying under the rack and could not get out, so I took photos of him. He whimpered. In the third one he is waving. That is the best."] 
            }
        ]
    },

    {
    id: "srv_tool_desk",
    title: "Tool Issue",
    text: "A new sign has appeared in the server room: 'TOOLS MAY ONLY BE WITHDRAWN ON FORM WZ-4'.\n\nNext to it a box with a lock. Next to that a stack of forms. Next to that a pen on a chain.",
    opts: [
        {
            t: "Fill in form WZ-4 correctly.",
            m: 25, l: -5, a: 20, b: -5,
            r: "You fill it in. Field 7 requires the signature of the tool officer. According to the notice, the tool officer is Mr Brunner. Mr Brunner is on sabbatical until the end of the month. The form now lies in a tray that nobody empties.",
            d: ["Box 7", "Anyone who wants a screwdriver now needs Form WZ-4 with the signature of Mr Brunner. Mr Brunner is on a sabbatical. I filled it in all the same. Under 'urgency' there was only one box, and it was already ticked."]
        },
        {
            t: "Just open the box.",
            loot: "hammer",
            m: 5, l: 10, a: -5, b: 10,
            r: "The lock is not locked. It never was locked. You take a hammer and put the form neatly back on the stack — there is no need to be disrespectful.",
            d: ["Never locked", "There is now a box with a lock for tools, and a form to go with it. The lock was open. I took a hammer and put the biro on its chain back straight."]
        },
        {
            t: "See what else is in there.",
            loot: "screw",
            m: 10, l: 5, a: 0, b: 10,
            r: "A set of screwdrivers, a roll of insulating tape and, for reasons, a single men's shoe. You take the screwdriver. You leave the shoe where it is, and it occupies you for a good while afterwards.",
            d: ["A single man's shoe", "In the new toolbox in the server room there are screwdrivers, insulating tape and a shoe. A left one. I took the screwdriver. On the way home I looked at people's feet."]
        }
    ]
},

/* ============================================================
   SERVER ROOM WAVE 1 (v4.0.0)
   Five base events with the characters the server room was
   missing so far (Chantal, Markus, Dr. Wichtig, Gabi) plus one
   find without a character as a second source of admin_pw.
   Every option sets a flag, every flag has a follow-up.
   ============================================================ */

{
    id: "srv_reel",
    char: "Chantal",
    title: "Content is King",
    text: "Chantal is standing between the racks with a ring light and a phone tripod. 'Miller! Perfect that you are here! This room has SUCH a vibe. I am making a recruitment reel: hashtag TechLife, hashtag ServerLove. You can be lighting assistant!'",
    opts: [
        {
            t: "Be lighting assistant",
            rep: { "Chantal": 6 },
            next: "path_reel_star",
            m: 15, l: 5, a: 0, b: 5,
            r: "You hold a ring light for fifteen minutes while Chantal laughs 'entirely spontaneously' in front of Rack 3. She films the labels as well. All the labels. Somebody out there might notice that.",
            d: ["Lighting assistant", "Held a ring light for a quarter of an hour while Chantal laughed spontaneously in front of Rack 3. Nineteen times. You can see all the labels in the shot. She told me to breathe less, it makes shadows."]
        },
        {
            t: "Point out data protection",
            rep: { "Chantal": -4 },
            next: "path_reel_dsgvo",
            m: 5, l: 0, a: 5, b: 0,
            r: "'Data-what?' Chantal rolls her eyes and packs up. 'This is exactly why nobody finds us on social media.' She heads off towards the open-plan office with the ring light. There is plenty to film in there too.",
            d: ["Data-what?", "Chantal wanted to shoot a reel between the racks, and I said data protection. She rolled her eyes and folded up the tripod. It flashed once more on its own. Then she moved on, to where there are more screens."]
        },
        {
            t: "Give a short tech tour, no camera",
            rep: { "Chantal": 3 },
            next: "path_reel_tour",
            m: 10, l: 0, a: -5, b: 0,
            r: "You explain to her why the little lights blink. Chantal actually listens. 'It is like an organism!' she says, reverently. She will reuse that sentence somewhere, that much is certain.",
            d: ["Like an organism", "I explained to Chantal why the lights blink, with no camera at all. She listened. 'It is like an organism!' Then she laid a hand on Rack 3 and asked if it is not too dark for him down here."]
        }
    ]
},
{
    id: "srv_reel_2a",
    title: "Viral",
    reqStory: "path_reel_star",
    text: "Chantal's reel already has 40,000 views. The audio is a trending sound, the comments are enthusiastic. All but one: 'Nice patch panel, very legible. Regards, your friendly neighbourhood pentester.'",
    opts: [
        {
            t: "Ask Chantal to delete it",
            rep: { "Chantal": -3 },
            m: 10, l: 0, a: 5, b: 0,
            r: "She deletes it. Under protest. '40,000 views, Miller. FORTY THOUSAND. Do you know what reach costs?' You know what a security incident costs. You keep that argument to yourself.",
            d: ["Forty thousand", "Chantal deleted her reel because I asked her to, it had 40,000 views. She told me the figure three times, more slowly each time. She wanted me to press the button with her."]
        },
        {
            t: "Secure everything that was filmed",
            m: 25, l: -5, a: 10, b: -5,
            r: "You change every password and every label that was visible in the video. Half an hour of work for fifteen seconds of fame. That comment can no longer touch you, though.",
            d: ["Everything relabelled", "In the reel I had held the light for {since}, you can read every label. A friendly pentester sent his regards. I spent half an hour changing it all. Rack 3 is called Rack 8 now, and Rack 8 is called 'Broom'."]
        },
        {
            t: "Report the comment and pray",
            m: 5, l: 10, a: 0, b: 5,
            r: "You report the comment as 'spam' and hope it was a joke. If it was not, you will find out soon enough. Probably at the least convenient moment.",
            d: ["Reported as spam", "Under Chantal's reel somebody praises our patch panel, it is very legible. I reported him as spam. A minute later he had looked at my profile. I swapped the profile picture for a flower."]
        }
    ]
},
{
    id: "srv_reel_2b",
    title: "The Fallback Content",
    reqStory: "path_reel_dsgvo",
    text: "Chantal shot her reel in the open-plan office instead. It looks good. In the background, however: screens. And on one of them, pin sharp, Ms Elster's open payroll list.",
    opts: [
        {
            t: "Warn Ms Elster discreetly",
            rep: { "Frau Elster": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Ms Elster goes pale, then very quiet. 'Thank you, Mr Miller.' She reaches for the receiver. Whatever she is about to discuss with Chantal: you are glad you are not Chantal.",
            d: ["Thank you, Mr Miller", "Behind Chantal's dance in the open-plan office you can see the salary list, open on a screen. I told Ms Elster. She went pale and then very calm. She picked up the receiver, and before that she put her ruler away."]
        },
        {
            t: "Offer to edit the video",
            rep: { "Chantal": 5 },
            next: "path_reel_cutter",
            m: 20, l: 10, a: 0, b: 5,
            r: "You cut the payroll list out, lay music under it and export in three formats. Chantal is delighted: 'That makes you my edit bro!' That title will have consequences.",
            d: ["The edit bro", "Cut the salary list out of Chantal's video, music under it, three formats. I am her 'edit bro' now. That is how she saved me in her phone, with a picture. In the picture you see me from behind."]
        },
        {
            t: "Say nothing, know nothing",
            m: 2, l: 5, a: 0, b: 5,
            r: "Perhaps nobody will notice. The video has only a few hundred views so far. And nobody is interested in salaries. In any company. Ever.",
            d: ["A few hundred views", "In Chantal's reel, {since} the server room had been out because of data protection, you can see the salary list at the back. I said nothing. I watched it four times and paused it. Holger earns more than he does."]
        }
    ]
},
{
    id: "srv_reel_2c",
    title: "Organic Reach",
    reqStory: "path_reel_tour",
    text: "In the marketing meeting Chantal quoted you: 'Our server is a living organism.' She introduced you as 'our server whisperer' while she was at it. Dr Wichtig thought that 'visionary' and would like a talk. For everyone.",
    opts: [
        {
            t: "Decline the title 'server whisperer'",
            rep: { "Chantal": -2 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'But personal branding, Miller!' Chantal is disappointed and accepts it. The meeting slide now says only 'IT'. Honest, if nothing else.",
            d: ["No server whisperer", "In Marketing I am the 'server whisperer', because {since} I had explained the lights to Chantal. I declined. The slide says 'IT' now. Next to it there is still the picture, a man with a horse."]
        },
        {
            t: "Give the talk",
            rep: { "Chantal": 3 },
            m: 25, l: 0, a: 10, b: -5,
            r: "You explain to thirty people what a server does. Two are listening, one of them is you. Dr Wichtig nods benevolently throughout, though, and in this firm that is the hardest currency there is.",
            d: ["A talk to thirty", "Explained to thirty people what a server does. Dr Wichtig nodded the whole time. At the end there was one question, from right at the back: could somebody turn the light on again. It had been on all along."]
        },
        {
            t: "Send Kevin up as the speaker",
            rep: { "Kevin": -3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin lectures proudly on 'turbo mode' and the 'weather cloud'. The audience applauds. Technically it was a write-off, and at some point that will come back to you.",
            d: ["The weather cloud", "Kevin gave the talk about our servers instead of me. There was a turbo mode and a weather cloud. Everybody clapped. Dr Wichtig noted down 'rain = data', I was sitting behind him."]
        }
    ]
},
{
    id: "srv_reel_3a",
    title: "The Edit Bro",
    reqStory: "path_reel_cutter",
    text: "Chantal is in the doorway again, this time with four memory cards. 'Edit bro! I have got more material from the summer party, from the onboarding and from the team event. You do it SO well.'",
    opts: [
        {
            t: "Make one video, in exchange for a favour",
            rep: { "Chantal": 4 },
            m: 20, l: 10, a: -10, b: 0,
            r: "You edit the summer party video, and in return Marketing now officially owe you a favour. Chantal seals the deal with a handshake. In this firm that binds harder than any contract.",
            d: ["On a handshake", "Edited the summer party video for Chantal, and now Marketing owes me one. We shook hands. The footage shows Holger entering a bouncy castle. It does not show him coming out."]
        },
        {
            t: "Draw a clear line",
            rep: { "Chantal": -3 },
            m: 5, l: -5, a: 5, b: -5,
            r: "'One-off, Chantal.' She sighs theatrically, takes her memory cards and goes. At the door she turns round: 'If you change your mind: I have got material from the Christmas party as well.' That was a threat.",
            d: ["One-off", "Chantal came with four memory cards, because {since} I had edited that one video for her. One-off, I said. At the door she mentioned that she has material from the Christmas party as well. She smiled as she said it."]
        }
    ]
},

{
    id: "srv_cloud",
    char: "Markus",
    title: "The Private Cloud",
    text: "Markus taps Rack 2 appraisingly, as though it were a bonnet. 'Miller, quick question, man to man: I have sold TechniPlast a private cloud. Premium package. Which of these boxes is the cloud, then?'",
    opts: [
        {
            t: "Present the backup server as the cloud",
            rep: { "Markus": 5 },
            next: "path_cloud_demo",
            m: 10, l: 5, a: 0, b: 5,
            r: "'THAT is it?' Markus photographs the backup server from every angle like a new car. 'Looks expensive. Perfect.' He sends the photographs straight to the customer. Straight. To the customer.",
            d: ["THAT is it?", "Markus has sold a private cloud and wanted to know which box it is. I pointed at the backup server. He photographed it, from underneath as well. The pictures went straight to the customer."]
        },
        {
            t: "Tell the truth: we do not have one",
            rep: { "Markus": -5 },
            next: "path_cloud_truth",
            m: 10, l: 0, a: 5, b: 0,
            r: "'Details, Miller. DETAILS.' Markus waves it away. 'The contract is signed. Time is money.' He leaves the room on the phone. You already have a fair idea whose desk this problem will land on.",
            d: ["Details, Miller", "We do not have a cloud, I told Markus, he has just sold one. 'Details.' The contract is signed. On his way out he patted Rack 2 on the side, as if it had fetched a good price."]
        },
        {
            t: "Present a memory stick as cloud access",
            rem: "usb_stick",
            rep: { "Markus": 7 },
            next: "path_cloud_stick",
            m: 5, l: 5, a: -5, b: 0,
            r: "You label a memory stick 'CLOUD - PREMIUM' and hand it over ceremonially. Markus receives it like the keys to a company car. 'THAT is why you are the engineer.' The stick is now in the hands of Sales. What could possibly happen.",
            d: ["CLOUD - PREMIUM", "Labelled a memory stick 'CLOUD - PREMIUM' and presented it to Markus, he has sold a customer a cloud. He took it in both hands. 'THAT is why you are the engineer.' It holds four gigabytes, one of them is a driver for a scanner."]
        }
    ]
},
{
    id: "srv_cloud_2a",
    title: "The Site Visit",
    reqStory: "path_cloud_demo",
    text: "Markus bursts in: 'Small update: TechniPlast want to VIEW the cloud. Tomorrow. With their technical department.' He says 'technical department' the way other people say 'tax inspection'.",
    opts: [
        {
            t: "Turn Rack 2 into a showcase cloud",
            rep: { "Markus": 4 },
            m: 20, l: 5, a: -5, b: 5,
            r: "You fit a brushed-metal sign ('PRIVATE CLOUD - PREMIUM ACCESS ONLY'), tidy the cables and add blue LED lighting. It is theatre. It is damned good theatre, though.",
            d: ["Premium access only", "TechniPlast want to look at the cloud tomorrow, the one that does not exist. I screwed a brushed metal sign to Rack 2 and put a blue light behind it. It looks very expensive. I caught myself lowering my voice."]
        },
        {
            t: "Confess to Markus that this will come out",
            rep: { "Markus": -4 },
            m: 10, l: 0, a: 5, b: 0,
            r: "'Come out? Miller, I have been selling things that do not exist for twenty years. The technical department only want to see blinking lights.' The unsettling part is: he is probably right.",
            d: ["Blinking lights", "Told Markus it will come out if the customer inspects the cloud. He has been selling things that do not exist for twenty years. He was quite calm. He asked me if the lights can go any faster."]
        },
        {
            t: "Schedule a maintenance window at short notice",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Regrettably the cloud is in maintenance tomorrow. Security updates, you understand.' The appointment is postponed. The problem is not. It only matures.",
            d: ["In maintenance", "The customer wanted to see the cloud Markus had photographed {since}, and I sent it into maintenance. Security updates. The new date is in two weeks. The calendar says 'Cloud' there now, and underneath, from me: 'Which?'"]
        }
    ]
},
{
    id: "srv_cloud_2b",
    title: "Escalation Level: Customer",
    reqStory: "path_cloud_truth",
    text: "A ticket from TechniPlast: 'Access to the private cloud we booked has been missing for three days. Urgent clarification requested.' In CC: Dr Wichtig. In CC, where else.",
    opts: [
        {
            t: "Quietly set up a real cloud",
            m: 30, l: -10, a: 5, b: -5,
            r: "Three hours later a clean cloud solution with customer access is running on the backup server. It technically IS a private cloud now. Markus turned out to be right, and that is the worst part of it.",
            d: ["Now it exists", "TechniPlast have been waiting three days for their cloud, and Dr Wichtig was in copy. So I built one. Three hours, on the backup server. Markus rang: 'Told you so.'"]
        },
        {
            t: "Forward the ticket to Markus",
            rep: { "Markus": -3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'Responsibility: Sales.' Click. Markus will answer the ticket with a discount voucher and pure charm. Nothing is solved by that, and it is now officially not your nothing any more.",
            d: ["Responsibility: Sales", "Forwarded the ticket about the missing cloud to Markus, he did sell it {since}, after all. Click. He answered the customer with a voucher, ten per cent. Off the next cloud."]
        },
        {
            t: "Answer the customer honestly",
            rep: { "Dr. Wichtig": -4 },
            m: 10, l: 0, a: 5, b: 10,
            r: "You write a polite, truthful reply. Two minutes later a one-word email arrives from Dr Wichtig: 'Office. Now.' That CC really was not a good idea.",
            d: ["Office. Now", "Wrote to a customer, honestly, that we do not have a cloud at all. Very polite, with kind regards. Two minutes later there was an email from Dr Wichtig, two words. He had been in copy."]
        }
    ]
},
{
    id: "srv_cloud_2c",
    title: "Premium Support",
    reqStory: "path_cloud_stick",
    text: "The phone: TechniPlast. A very patient voice: 'Your colleague handed us the cloud access. It does not fit in the SD card slot, though. Have we got the wrong subscription?'",
    opts: [
        {
            t: "Patiently talk them through logging in",
            m: 20, l: 0, a: 10, b: -5,
            r: "Forty-five minutes of telephone support. At minute thirty the customer says: 'Oh, USB! Why did you not say so straight away.' You did say so straight away. Three times. The customer is happy now, and that is all that counts. Allegedly.",
            d: ["Oh, USB!", "45 minutes on the phone to TechniPlast, the stick would not fit in the slot for the memory cards. USB, I said, three times. After half an hour he said it himself. He was as pleased as if he had invented it."]
        },
        {
            t: "Hand the case back to Markus",
            rep: { "Markus": -4 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Markus takes over the call and, in the same conversation, sells the customer a 'cloud adapter kit' for €89. You do not want to know what ends up in that box. You will find out when the next ticket arrives.",
            d: ["The adapter kit", "The customer could not get on with the cloud stick I had labelled {since}, and I put him through to Markus. He sold him a 'cloud adapter kit'. 89 euros. Later he stood at my desk and asked what we put in the box."]
        },
        {
            t: "Build an illustrated guide",
            m: 15, l: -5, a: -5, b: -5,
            r: "You produce a step-by-step guide with screenshots and big red arrows. The customer thanks you effusively. The guide will outlive you. It will outlive everyone.",
            d: ["With red arrows", "Made TechniPlast a guide to plugging in a memory stick. Six pages, red arrows. On page three you have to turn it round. On page four, again."]
        }
    ]
},

{
    id: "srv_ceo_visit",
    char: "Dr. Wichtig",
    title: "Red Is Failure",
    text: "Dr Wichtig is standing in the server room unannounced, surveying the racks like a bad quarterly report. 'Miller. Why is everything blinking RED in here? Red is the colour of failure. I want everything in here blinking GREEN. By the board meeting.'",
    opts: [
        {
            t: "Fetch Kevin: 'My colleague will explain'",
            rep: { "Kevin": -4 },
            next: "path_led_kevin",
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin beams and explains that red is 'turbo mode'. Dr Wichtig is delighted. Kevin is proud. You have a guilty conscience and, shortly, a considerably larger problem.",
            d: ["Turbo mode", "Dr Wichtig wanted to know why everything in the server room blinks red, the colour of failure. Kevin explained it to him. Red is turbo mode. Dr Wichtig was delighted, and Kevin looked at me to see if that was right."]
        },
        {
            t: "'Calibrate' the LEDs ceremonially",
            rep: { "Dr. Wichtig": 4 },
            next: "path_led_placebo",
            m: 10, l: 5, a: 0, b: -5,
            r: "You press a button that controls nothing three times, gravely, and nod like a professional. 'Calibrated.' Dr Wichtig nods back. 'You see. Leadership works.' He will tell this story again. Often.",
            d: ["Calibrated", "Dr Wichtig wants the lights in the server room to blink green. I pressed a button three times and nodded. 'Calibrated.' He nodded too. The button belongs to a fan that no longer exists."]
        },
        {
            t: "Explain what the LEDs really mean",
            rep: { "Dr. Wichtig": -3 },
            next: "path_led_lecture",
            m: 15, l: 0, a: 5, b: 5,
            r: "After ninety seconds of technical exposition he raises a hand. 'I understand. The red ones are the important ones.' That is not what you said. That is what he understood. Something is coming your way.",
            d: ["Ninety seconds", "Explained to the boss what the lights on the rack mean, he did not like the red. After ninety seconds he raised his hand. 'The red ones are the important ones.' I had just got to green."]
        }
    ]
},
{
    id: "srv_ceo_visit_2a",
    title: "The Success Story",
    reqStory: "path_led_placebo",
    text: "Dr Wichtig presented 'LED calibration by the Miller method' at the board meeting. The investors were delighted. Now they would like a white paper. About the method. Which does not exist.",
    opts: [
        {
            t: "Let Chantal write it",
            rep: { "Chantal": 4 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Chantal delivers eight pages with infographics, a Steve Jobs quotation and the word 'journey' in every other line. It is objectively dreadful and exactly what everyone wanted. She is happy, you are out of it.",
            d: ["A journey", "The board would like a white paper on the 'Miller method', that is the button I had pressed {since}. Chantal wrote eight pages, with Steve Jobs. Everybody is happy. On page five is a photo of a button, it is a different one."]
        },
        {
            t: "Write four pages of nothing",
            rep: { "Dr. Wichtig": 5 },
            m: 30, l: 10, a: 5, b: -5,
            r: "You write about 'proactive visual infrastructure governance' and 'signal-based leadership culture'. Not one sentence means anything. It will become the most quoted document of your career.",
            d: ["Four pages of nothing", "Wrote four pages on 'signal-based leadership culture', because Dr Wichtig has been selling my calibrated lights. Not one sentence means anything, I checked. I was not sure about one of them and cut it."]
        },
        {
            t: "Refuse and draw a line",
            rep: { "Dr. Wichtig": -5 },
            m: 10, l: 0, a: 5, b: 5,
            r: "'I cannot take responsibility for a white paper about an off switch.' Dr Wichtig looks at you for a long moment. 'Responsibility. An interesting word for somebody in your salary band.' The conversation is over.",
            d: ["An interesting word", "Dr Wichtig wanted a paper on the button I had pressed {since}. I cannot take responsibility for that, I said. 'Responsibility. An interesting word.' He looked at me for a long time, and then at the switch on his desk lamp."]
        }
    ]
},
{
    id: "srv_ceo_visit_2b",
    title: "The Important Red Ones",
    reqStory: "path_led_lecture",
    text: "An email from Dr Wichtig: 'As discussed I require a dashboard with all the red lights. But in green. With the company logo. For my tablet.' There is no context in which that sentence makes sense.",
    opts: [
        {
            t: "Answer 'It is on the cloud roadmap'",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Roadmap' is the magic word with which wishes are put to sleep in this firm. Dr Wichtig replies with a thumbs-up. The subject will come back. Subjects always come back.",
            d: ["On the roadmap", "Dr Wichtig wants all the red lights on his tablet, only in green. It is on the cloud roadmap, I wrote. He sent a thumb. We do have a road map, it hangs in Egon's room and shows the Harz."]
        },
        {
            t: "Build a dashboard that always shows green",
            m: 25, l: 5, a: 0, b: -10,
            r: "The dashboard permanently shows green circles, the logo and the legend 'ALL UNDER CONTROL'. It is connected to nothing. Dr Wichtig checks it every morning. It is the most reassuring tool in the history of the firm.",
            d: ["ALL UNDER CONTROL", "Built Dr Wichtig a dashboard that is always green. It is connected to nothing. He wants to look at it every morning from now on. I put it on my own phone as well, for the evenings."]
        },
        {
            t: "Set up real monitoring",
            m: 35, l: -10, a: 5, b: -5,
            r: "You take half the afternoon and build clean monitoring with a traffic-light view. Dr Wichtig only sees the traffic lights, you finally see everything. That investment will pay off yet.",
            d: ["Everything visible at last", "Spent half the afternoon building proper monitoring, because all Dr Wichtig remembered {since} was the red lights. He sees traffic lights. I see everything. I saw three things and then made the window a little smaller."]
        }
    ]
},
{
    id: "srv_ceo_visit_2c",
    title: "Turbo Mode for Everyone",
    reqStory: "path_led_kevin",
    text: "Dr Wichtig has sent an all-staff email: from now on all systems are to 'run in turbo mode like the server room'. Sales are already asking where you switch it on. Gabi has put three calls through about it.",
    opts: [
        {
            t: "Make Kevin the turbo officer",
            rep: { "Kevin": 4 },
            m: 5, l: 5, a: 0, b: 5,
            r: "From now on Kevin answers every turbo enquiry. With enthusiasm, his own email signature ('Turbo Officer') and completely invented facts. He is busy, happy and astonishingly convincing.",
            d: ["Turbo Officer", "An all-staff email says everybody is to work in turbo mode, that comes from what Kevin was saying {since}. He now answers the questions about it. His signature has a lightning bolt. He told Purchasing that turbo only works with the window open."]
        },
        {
            t: "Build a 'turbo button' for everyone",
            m: 15, l: 5, a: -5, b: 5,
            r: "You distribute a desktop shortcut called 'TURBO MODE'. It changes the wallpaper to a red gradient. Perceived system speed rises by thirty per cent company-wide. Placebo is performance too.",
            d: ["A red gradient", "Put a 'TURBO MODE' button on everybody's screen, Dr Wichtig had ordered it. It turns the background red. Ms Elster says the spreadsheets are faster now. I clicked it myself and sat up straighter."]
        },
        {
            t: "Correct the all-staff email, factually",
            rep: { "Dr. Wichtig": -4 },
            m: 10, l: 0, a: 5, b: 5,
            r: "Your reply to all begins with 'A small technical clarification' and ends in embarrassed silence across the distribution list. Dr Wichtig read it. Being corrected is not among his hobbies.",
            d: ["A small technical clarification", "Wrote to everybody that there is no turbo mode, Kevin had made it up {since}. Nobody replied. In the read receipts Dr Wichtig is right at the top, and an hour later once more."]
        }
    ]
},

{
    id: "srv_gabi_tipp",
    char: "Gabi",
    title: "The Back Channel",
    text: "Gabi from Reception puts her head into the server room and drops her voice. 'I am only telling you because it is you: the maintenance contract for the air conditioning expires TODAY. I happened to overhear it. The renewal has been sitting untouched in a pigeonhole for weeks.'",
    opts: [
        {
            t: "Ring the maintenance firm at once",
            rep: { "Gabi": 5 },
            next: "path_klima_call",
            m: 20, l: 0, a: 5, b: -5,
            r: "The firm renews over the phone, 'just send the signature on afterwards'. Gabi winks and disappears. You owe her one. And you owe Accounts an explanation of why you ordered around the official route.",
            d: ["Just send the signature on", "Gabi whispered to me that the maintenance contract for the air conditioning runs out today. I rang the firm at once. Renewed, on the phone. Accounts do not know yet. Gabi winked at me from the door, with both eyes."]
        },
        {
            t: "'Thanks, I will deal with it later'",
            rep: { "Gabi": -3 },
            next: "path_klima_later",
            m: 2, l: 10, a: 0, b: 0,
            r: "Gabi raises an eyebrow. 'Later. Right.' She knows that 'later'. The air conditioning hums away obliviously in the meantime. For now.",
            d: ["Later. Right", "The contract for the air conditioning runs out today, says Gabi. I will deal with it later. 'Later. Right.' She raised an eyebrow, and it stayed up until she was round the corner."]
        },
        {
            t: "Prepare a plan B with Egon",
            rep: { "Egon": 4 },
            next: "path_klima_egon",
            m: 10, l: 5, a: 0, b: 0,
            r: "Egon listens to the problem and nods slowly. 'Air conditioning. Newfangled rubbish.' He disappears towards the basement. Whatever he is fetching down there: it is from 1987, and it will work.",
            d: ["Newfangled rubbish", "The maintenance contract for the air conditioning is ending, and Egon knows what to do. 'Newfangled rubbish.' He went down to the cellar and did not come back for a long time. You could hear something very large being dragged across a floor."]
        }
    ]
},
{
    id: "srv_gabi_tipp_2a",
    title: "The Receipt",
    reqStory: "path_klima_call",
    text: "Ms Elster is standing in the server room with the invoice that arrived afterwards. She holds it with two fingers, like an exhibit. 'Mr Miller. Orders go through ME. I cannot find an order number on this. Is there something you would like to tell me?'",
    opts: [
        {
            t: "'It was an EMERGENCY'",
            rep: { "Frau Elster": -5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'An emergency.' She notes something in a small book. You have never seen that book before, and you know at once: that is not a book you want to be in.",
            d: ["A small book", "Ms Elster held out the invoice I had set off with a phone call {since}, between two fingers. It was an emergency, I said. She wrote something in a book I had never seen before. It is half full already."]
        },
        {
            t: "Name Gabi as the source",
            rep: { "Gabi": -4, "Frau Elster": -2 },
            m: 5, l: 5, a: 0, b: 0,
            r: "'So you had it from Reception.' Ms Elster moves off to follow another lead. You have just betrayed your best source of information. From now on Gabi greets you strictly on business terms.",
            d: ["So, from Reception", "Told Ms Elster that the tip about the maintenance contract came from Gabi. 'So you had it from Reception.' She went straight down. Afterwards Gabi handed me the post and called me 'Mr Miller'."]
        },
        {
            t: "Contritely submit every form afterwards",
            rep: { "Frau Elster": 4 },
            m: 15, l: 0, a: 5, b: -5,
            r: "You fill in the procurement form, retrospectively and in triplicate. Ms Elster checks every line and finally nods. 'Order is not harassment, Mr Miller. Order is care.' She very nearly smiled.",
            d: ["In triplicate", "Submitted the forms for the air conditioning, {since} I had renewed it with no order number. In triplicate and backdated. Ms Elster checked every line. At the copies she held the carbon paper up to the light and hummed."]
        }
    ]
},
{
    id: "srv_gabi_tipp_2b",
    title: "32 Degrees",
    reqStory: "path_klima_later",
    text: "It has got warm. Very warm. Rack 3 sounds like an Airbus taking off, the thermometer reads 32 degrees, and somewhere something is beeping that never beeped before.",
    opts: [
        {
            t: "Emergency renewal at an extortionate price",
            m: 10, l: 0, a: 5, b: 10,
            r: "The maintenance firm knows its negotiating position precisely: express surcharge, weekend flat rate, 'reactivation fee'. You sign everything. That invoice will raise questions in Accounts. Loud questions.",
            d: ["Reactivation fee", "32 degrees in the server room, because {since} I had said 'later'. The firm came at once, with an express surcharge, a weekend flat rate and a fee for the fee. It is not even the weekend, I said. 'It always is somewhere.'"]
        },
        {
            t: "Shut Server 3 down in a controlled way",
            m: 10, l: 0, a: -5, b: 10,
            r: "Less load, less heat, cleanly solved. Half of Sales now has 'no system', however. You count down inwardly until Markus rings in person. Three. Two. One.",
            d: ["Three, two, one", "Shut down Server 3, it was 32 degrees in there. Half of Sales has no system. I counted backwards. At one, Markus rang, he was out of breath, he must have run to the phone."]
        },
        {
            t: "Doors open, emergency fan installation",
            m: 20, l: -5, a: 10, b: 5,
            r: "You round up every fan in the building and build a wind corridor. The whole thing looks like an art installation, and the temperature falls. Half the corridor asks what is going on in here. Good question.",
            d: ["Nine fans", "Fetched every fan in the building, the air conditioning has no contract any more, and that is my doing. There are nine. The wind goes once round the room and then out into the corridor. Somebody out there is holding on to his papers."]
        }
    ]
},
{
    id: "srv_gabi_tipp_2c",
    title: "Built in '87",
    reqStory: "path_klima_egon",
    text: "Egon has installed an industrial fan the size of a small car. It runs. The whole corridor knows THAT it runs. You now have to think slightly louder in the server room.",
    opts: [
        {
            t: "Headphones on: problem solved",
            req: "headphones",
            m: 2, l: 5, a: -5, b: 0,
            r: "For you it is quiet now. Conveniently, you can no longer hear your colleagues' complaints either. Egon's fan and you: a marriage of convenience with an excellent soundscape.",
            d: ["A marriage of convenience", "Egon has put in a fan as big as a small car, built in 87. I put the headphones on. After that, people stood in front of me and moved their mouths. One of them had his tie over his shoulder."]
        },
        {
            t: "Talk Egon into throttling it",
            rep: { "Egon": -3 },
            m: 10, l: 0, a: 5, b: 0,
            r: "'Throttle it? That is running on ONE of THREE.' Egon reluctantly turns a Bakelite knob. It gets quieter. Egon mutters something about people who always knew better in the old days too.",
            d: ["One of three", "You cannot hear yourself speak, {since} Egon had fetched that fan up from the cellar. He was to throttle it. 'That is running on ONE.' He turned a knob made of Bakelite. Now I can hear that the radio is on as well."]
        },
        {
            t: "Sell the noise as a feature",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Chantal comes by, hears the fan and is electrified: 'That is so industrial! Like a techno club!' She wonders aloud whether one could offer 'deep work sessions' in here. The noise stays. It has branding now.",
            d: ["So industrial", "Chantal thinks Egon's fan is wonderful. Like a techno club. She would like to hold 'deep work sessions' in here, twelve places. I bellowed that it cannot be done. She held up her phone and recorded exactly that."]
        }
    ]
},

{
    id: "srv_folder_2009",
    title: "Emergency Plan 2009",
    text: "A dusty ring binder is wedged behind the rack: 'EMERGENCY PLAN 2009 - STRICTLY CONFIDENTIAL'. Your predecessor evidently deposited it there. Or hid it. In this firm the difference is fluid.",
    opts: [
        {
            t: "Wedge it back - one for Later-Miller",
            next: "path_folder_later",
            m: 2, l: 10, a: 0, b: 0,
            r: "The binder disappears behind the rack again. Later-Miller will deal with it. Later-Miller hates you already. And you are not the only one who occasionally roots about down here.",
            d: ["For Later-Miller", "There is a binder jammed behind a rack, 'EMERGENCY PLAN 2009'. I jammed it back again. Later-Miller will see to it. One corner sticks out, you could not see that before."]
        },
        {
            t: "Leaf through the binder",
            loot: "admin_pw",
            next: "path_folder_read",
            m: 15, l: -5, a: 5, b: 0,
            r: "Between fax instructions and an evacuation plan with the smoking corner marked on it, a Post-it is stuck: 'root PW - DO NOT LOSE!!'. It has survived every office move. It still works. It would, of course.",
            d: ["DO NOT LOSE", "Read an emergency plan from 2009. Between the fax instructions is the root password, with two exclamation marks. It still works. Somebody has drawn a smoking corner into the escape plan, with an ashtray and a chair."]
        },
        {
            t: "Shred it unread for data protection reasons",
            next: "path_folder_shred",
            m: 10, l: 0, a: -5, b: -5,
            r: "You commit the binder to proper data destruction. Very professional, very final. Somebody in this firm keeps a record of registered files, however. And you already know who.",
            d: ["Shredded unread", "The binder said 'EMERGENCY PLAN 2009 - STRICTLY CONFIDENTIAL', so I shredded it without looking inside. The shredder thought about the clip for a moment. There had been a sticker with a number on the spine, that came to me afterwards."]
        }
    ]
},
{
    id: "srv_folder_2009_2a",
    title: "Page 34",
    reqStory: "path_folder_read",
    text: "In the appendix of the emergency plan: a yellowed floor plan marked 'spare key to the server room - ceiling tile 4'. You look up. Ceiling tile 4 sits crooked. It has always sat crooked.",
    opts: [
        {
            t: "Mention 2009 to Egon in passing",
            rep: { "Egon": 5 },
            m: 20, l: 10, a: -5, b: 0,
            r: "Egon props himself against the door frame and talks about 2009 for twenty minutes. About the old boss, about the flood in the basement, about the colleague 'who could work the fax'. In passing you learn more about this firm than from any organisation chart.",
            d: ["Who could work the fax", "Egon told me about 2009, twenty minutes, in the door frame. About the flood in the cellar, about the old boss. And about a colleague who could work the fax. I asked what he could do. 'Well, work the fax.'"]
        },
        {
            t: "Climb on a chair and look",
            m: 10, l: 0, a: 5, b: 0,
            r: "No key. Only a note in neat handwriting: 'Lent to E.' The E has been gone over three times in pencil. E for Egon. The true ruler of the building, in office for decades.",
            d: ["Lent to E", "According to the plan I had read {since}, there is a key above ceiling tile 4. I got up on the chair. There was a note: 'Lent to E.' The E has been gone over three times. I still have mineral wool in my hair."]
        },
        {
            t: "Let the ceiling be a ceiling",
            m: 2, l: 5, a: 0, b: 0,
            r: "Some things are meant to stay crooked. You have enough building sites at floor level. Every time you step into the room, though, tile 4 will be looking at you. Crooked.",
            d: ["Tile 4", "The old emergency plan says what is lying above the crooked ceiling tile. I did not look. I sit with my back to it now. As I got up I did glance at it after all, and it was more crooked."]
        }
    ]
},
{
    id: "srv_folder_2009_2b",
    title: "The Destruction Record",
    reqStory: "path_folder_shred",
    text: "Ms Elster appears, inventory list at the ready. 'Mr Miller. You have destroyed a registered binder. Inventory number 2009-17. I require the destruction record. You DO have a destruction record?'",
    opts: [
        {
            t: "Submit the record properly afterwards",
            rep: { "Frau Elster": 4 },
            m: 15, l: 0, a: 5, b: -5,
            r: "Form DV-7, in triplicate, with date, time and a witness field. You leave the witness field blank and Ms Elster enters herself. 'I did more or less witness it.' Bureaucracy can be complicity too.",
            d: ["Entered as witness", "Ms Elster wanted a record for the binder I had shredded {since}. Form DV-7, in triplicate. I had nobody for the box 'Witness'. So she entered herself, in her best handwriting, and licked the pen."]
        },
        {
            t: "'What binder?'",
            rep: { "Frau Elster": -5 },
            m: 2, l: 5, a: 0, b: 5,
            r: "Ms Elster looks at you. Then she produces a small book and notes something down without lowering her gaze. That was a mistake. One does not lie to Ms Elster's face. One does not lie to Ms Elster at all.",
            d: ["What binder?", "Ms Elster asked after inventory number 2009-17, and I said 'What binder?'. She wrote something in a small book without looking at it. She was looking at me the whole time. There was a strip of paper hanging off my sleeve."]
        },
        {
            t: "Invite her for a coffee and explain everything",
            rep: { "Frau Elster": 6 },
            m: 20, l: 10, a: -10, b: 0,
            r: "Over a coffee you explain the data protection side of it. Ms Elster thaws, talks about mountains of files in the old days and at some point, quite casually, about Rüdiger. Her closing line is: 'You will submit the record all the same.' She is smiling as she says it.",
            d: ["About Rüdiger", "Took Ms Elster for a coffee, on account of the binder I destroyed. She talked about mountains of files, and at some point about Rüdiger. He only eats if she reads to him. I am to submit the record all the same."]
        }
    ]
},
{
    id: "srv_folder_2009_2c",
    title: "The Binder Travels",
    reqStory: "path_folder_later",
    text: "The binder is gone. In its place a sticky note is now wedged: 'Gripping stuff! Borrowed it for a bit. Cheers, Kevin :)' The smiley has been drawn with particular flourish.",
    opts: [
        {
            t: "Wait and see what happens",
            m: 2, l: 10, a: 0, b: 5,
            r: "Kevin. A binder full of legacy liabilities. No supervision. You actively decide not to make this your problem. It will become your problem anyway, only later and larger.",
            d: ["Cheers, Kevin", "Kevin has borrowed the emergency binder I had jammed back behind the rack {since}, the old root password is in it. There was a note with a smiley. I am waiting to see. A moment ago he asked me who used to live in the cellar."]
        },
        {
            t: "Hand the binder over to him officially",
            rep: { "Kevin": 4 },
            m: 10, l: 5, a: 0, b: 0,
            r: "'Kevin, this is your project now: digitising the emergency plan.' Kevin beams and from that moment scans every page individually. As its own PDF. Individually. He is busy, proud and completely harmless for weeks.",
            d: ["Every page separately", "Kevin is now officially digitising the emergency plan of 2009. He scans every page separately and sends it to me separately. 41 emails. With page 34 he wrote 'whoa', nothing else."]
        },
        {
            t: "Look for Kevin AT ONCE",
            rep: { "Kevin": -3 },
            m: 15, l: -5, a: 5, b: 0,
            r: "You find him in the kitchenette with the binder open at page 34. 'Did you know there is a spare key?' he calls across the room. Now the whole kitchenette knows. From now on the kitchenette knows everything.",
            d: ["Spare key, right across the room", "Kevin sat in the kitchenette with the binder I had jammed back behind the rack {since}. 'Did you know there is a spare key?' There were eight people in there. They all stopped stirring at once."]
        }
    ]
},


/* ============================================================
   SERVER ROOM WAVE 2 (v4.0.0)
   The UPS, Egon's shadow economy, the patch panel, the stranger's
   stick and the documentation to-do. New loot sources for
   fire_ext (2x), cable and usb_stick; gates on cable and
   headphones. Gabi and Kevin get more reputation moments, mostly
   positive ones.
   ============================================================ */

{
    id: "srv_usv_beep",
    title: "The Beeping",
    text: "The UPS is beeping. Every thirty seconds, exactly. No error code, no red lamp, just that one precise beep. It is day three. Nobody else seems to hear it. By now you hear it at home as well.",
    opts: [
        {
            t: "Headphones on and get on with life",
            req: "headphones",
            next: "path_usv_ignore",
            m: 2, l: 5, a: -5, b: 0,
            r: "With noise cancelling the beeping simply ceases to exist. An elegant solution for you personally. The UPS and its problem remain part of objective reality, however.",
            d: ["Beep", "The emergency power supply beeps, every thirty seconds, for three days now. I put the headphones on. Gone. I am wearing them at home as well, it does not stop there."]
        },
        {
            t: "Systematic fault finding",
            next: "path_usv_debug",
            m: 30, l: -10, a: 10, b: -5,
            r: "You go through cable by cable, log by log. After half an hour the realisation: battery self-test failed. The battery is as old as your employment. It needs replacing, and soon.",
            d: ["Started the same week as me", "Spent half an hour finding out why the UPS is beeping. It is the battery. The date is on the sticker, it started here in the same week as I did. It only lasts eleven seconds now."]
        },
        {
            t: "Stuff the buzzer with cotton wool",
            next: "path_usv_mute",
            m: 5, l: 10, a: 0, b: 5,
            r: "You stuff cotton wool into the speaker. Silence. Glorious, irresponsible silence. The UPS goes on dutifully reporting its emergency. Only to nobody at all now.",
            d: ["Cotton wool", "The buzzer in the UPS is full of cotton wool. I stuffed it, it had been beeping for three days. It is quiet now, but if I put my ear to it I can still hear it. It sounds hurt."]
        }
    ]
},
{
    id: "srv_usv_beep_2a",
    title: "The Replacement Battery",
    reqStory: "path_usv_debug",
    text: "The research turns up two options: an original battery for €340 with a six-week lead time, or a copy from an online retailer with reviews along the lines of 'arrived warm, works though'. The UPS beeps along in time.",
    opts: [
        {
            t: "Order the original, form marathon",
            rep: { "Frau Elster": 3 },
            m: 20, l: 0, a: 10, b: -5,
            r: "Form, sign-off, order number - all correct. Ms Elster nods her approval as the request crosses her desk. Six more weeks of beeping, with a clear conscience.",
            d: ["Six weeks of beeping", "Ordered the original battery for the UPS, 340 euros, with all the forms. Ms Elster nodded. Six weeks for delivery. That is 120,960 beeps, I worked it out while it was beeping."]
        },
        {
            t: "Risk the warm copy",
            m: 10, l: 5, a: 0, b: 5,
            r: "Two days' lead time, half the price, no order number. You buy at the firm's expense and around the process. The beeping will soon end - and the question of what turns up at the next stocktake begins.",
            d: ["Arrived warm", "I ordered a copy for the UPS, with no order number, {since} I had found the old battery it has been beeping in my head. One customer writes: 'arrived warm, works though'. He gave five stars and has not written anything after that."]
        },
        {
            t: "Let Kevin 'organise' a battery",
            rep: { "Kevin": -5 },
            m: 5, l: 10, a: 5, b: 0,
            r: "Kevin knows 'a bloke who knows a bloke'. The next day there is a used car battery with jump leads standing next to the UPS. You are absolutely not going to connect that. You hope.",
            d: ["A bloke who knows a bloke", "Kevin was to get hold of a battery for the UPS. It is one out of a car. The jump leads are still attached, and on the handle it says 'Uwe'. I am not connecting that. Kevin already had the clamps open."]
        }
    ]
},
{
    id: "srv_usv_beep_2b",
    title: "The Silent Alarm",
    reqStory: "path_usv_mute",
    text: "A brief power flicker in the building. The UPS takes over heroically - for eleven seconds. Then its tired battery is empty and Rack 5 simply goes off. The cotton wool in the speaker has meanwhile reliably swallowed every warning.",
    opts: [
        {
            t: "Boot everything, keep quiet about the cause",
            m: 20, l: 5, a: -10, b: 5,
            r: "Forty minutes of boot order, checking services, crossing fingers. Running again. Official cause: 'mains fluctuation'. You take the cotton wool out again, unremarkably. It has done enough.",
            d: ["Mains fluctuation", "The power twitched, and the UPS lasted eleven seconds. Rack 5 was off. It was me who had stuffed its buzzer with cotton wool {since}. The report says 'mains fluctuation'. I put the cotton wool in my trouser pocket, it feels like an animal."]
        },
        {
            t: "Document the incident honestly",
            m: 15, l: -10, a: 5, b: -5,
            r: "You write a clean incident report, cotton wool included. Honesty is documented guilt, and Dr Wichtig has taken to reading incident reports personally. At the next audit that very sheet of paper will save you, though.",
            d: ["Including the cotton wool", "Wrote a report on why Rack 5 went off, with the cotton wool in it. Point 3: 'For acoustic reasons the warning tone could not be heard.' Dr Wichtig reads these reports himself now. He underlined 'cotton wool' and drew a question mark next to it."]
        },
        {
            t: "Ask Egon for a replacement battery",
            rep: { "Egon": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Egon disappears into the basement without a word and comes back with a battery that still reads 'VEB'. 'Will outlast the firm.' You take him at his word.",
            d: ["VEB", "After the power cut the UPS is empty, and Egon brought me a battery up from the cellar. It says 'VEB' on it. 'Will outlast the firm.' It weighs as much as a child, and it was fully charged."]
        }
    ]
},
{
    id: "srv_usv_beep_2c",
    title: "Objective Reality",
    reqStory: "path_usv_ignore",
    text: "Gabi puts her head round the door: 'Here, is that beeping coming from you? I can hear it all the way to Reception, through the ventilation shaft. Ms Elster has already drafted a complaint email. I just wanted to give you warning.'",
    opts: [
        {
            t: "Give Gabi the headphones",
            rem: "headphones",
            rep: { "Gabi": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "'For Reception. Against the noise.' Gabi is genuinely touched and puts them on at once. The beeping still exists, so does the complaint email - but the firm's most important news exchange hears nothing more about it from now on.",
            d: ["For Reception", "Gabi can hear the UPS all the way to the front, through the ventilation shaft, and Ms Elster has already written an email. I gave Gabi the headphones. She put them on straight away. Now there are three people at Reception, waving."]
        },
        {
            t: "Thank Gabi and act at once",
            rep: { "Gabi": 5 },
            m: 15, l: 0, a: 10, b: -5,
            r: "You take the headphones off and deal with it. The beeping really is unbearable once you let it in again. Gabi holds Ms Elster's email back. You owe her one, again.",
            d: ["There is a beep", "Gabi warned me that the whole building can hear the UPS. I took off the headphones I had put on {since}. Beep. It was very close. I saw to it, with a finger in one ear."]
        },
        {
            t: "'What beeping?'",
            rep: { "Gabi": -5 },
            m: 2, l: 10, a: 0, b: 5,
            r: "Gabi looks at your headphones. Then at you. 'I see.' She goes. Ms Elster's drafted email will have your name added to it, of that you are certain.",
            d: ["What beeping?", "Was that beeping coming from me, Gabi asked. 'What beeping?' I said, rather loudly, I still had the headphones on. She nodded, very slowly. In Ms Elster's email a name is now being added."]
        }
    ]
},

{
    id: "srv_egon_deal",
    char: "Egon",
    title: "Canteen Stock",
    text: "Egon is in the server room with a brand-new fire extinguisher. 'Yours is out of date. Take this one. But shhh - it is meant for the canteen. They are getting new ones next week anyway, nobody knows that yet.'",
    opts: [
        {
            t: "Decline - rules are rules",
            rep: { "Egon": -5 },
            next: "path_exting_rules",
            m: 10, l: 0, a: 5, b: -5,
            r: "Egon looks at you as though you had given him a form as a present. 'Rules.' He carries the extinguisher off, shaking his head. Yours stays on the wall, out of date - you now have to request the replacement officially.",
            d: ["Rules", "Egon wanted to give me a new fire extinguisher, it belongs to the canteen. I declined. 'Rules.' He carried the word out like the extinguisher, at arm's length. Mine ran out in March."]
        },
        {
            t: "Ask what else he 'organises'",
            rep: { "Egon": 5 },
            next: "path_exting_lager",
            m: 15, l: 10, a: -5, b: 0,
            r: "Egon studies you for a long moment. Then, very quietly: 'Come down with me later. Room K3.' You have just opened a door you did not know existed.",
            d: ["Come down with me later", "Egon gets hold of fire extinguishers from the canteen, and I asked what else he has. He looked at me for a long time. 'Room K3.' Then he went through a door that I had thought was painted on."]
        },
        {
            t: "Accept it and ask no questions",
            loot: "fire_ext",
            rep: { "Egon": 5 },
            next: "path_exting_gift",
            m: 5, l: 5, a: 0, b: 0,
            r: "You take the extinguisher. Egon nods, satisfied - a deal between men who know how buildings really work. The canteen will count its stock at some point, however.",
            d: ["No questions", "Accepted a brand new fire extinguisher from Egon that is really meant for the canteen. We nodded, both of us. It is very red. There is still a sign on the back: 'For grease fires'."]
        }
    ]
},
{
    id: "srv_egon_deal_2a",
    title: "Stocktake Discrepancy",
    reqStory: "path_exting_gift",
    text: "All-staff email from Ms Elster: 'One fire extinguisher (inventory number K-FL-02) is missing from the canteen's interim stocktake. Any useful information to Accounts, please.' The extinguisher is standing next to your rack. With its inventory number.",
    opts: [
        {
            t: "Give Egon warning",
            rep: { "Egon": 5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Egon listens, nods: 'I will see to it.' The next morning the canteen has an extinguisher again, nobody knows where from, and the stocktake miraculously balances. Better not to ask.",
            d: ["Wherever from", "Ms Elster is looking for fire extinguisher K-FL-02, and it is standing in my room. I tipped Egon off. 'I will see to it.' There is one in the canteen now. It is a different red, once you know."]
        },
        {
            t: "Discreetly 'update' the label",
            m: 10, l: 10, a: 0, b: 5,
            r: "A fresh label, an invented number, a whiff of criminality. The extinguisher is now called SRV-FL-01. As long as nobody checks the labels against the asset list, all is well. Ms Elster enjoys checking labels.",
            d: ["SRV-FL-01", "The extinguisher Egon had given me {since} is missing from the canteen. I printed a new label and stuck it over the old one. SRV-FL-01. You can feel the old one underneath if you run your thumb across it."]
        },
        {
            t: "Report the transfer, without names",
            rep: { "Frau Elster": 3 },
            m: 15, l: 0, a: 5, b: 5,
            r: "You confess to a 'pragmatic immediate measure' - Egon's name is not mentioned. Ms Elster corrects the lists with her fingertips. 'Next time: report it BEFOREHAND.' The matter now has a file note.",
            d: ["Pragmatic immediate measure", "Confessed to Ms Elster that the canteen's extinguisher is standing next to my rack. I did not mention Egon's name. 'And you carried it all by yourself?' Yes. She looked at my arms and made a note."]
        }
    ]
},
{
    id: "srv_egon_deal_2b",
    title: "The Procurement Request",
    reqStory: "path_exting_rules",
    text: "Form B-27: 'Procurement of safety-relevant equipment'. Three signatures required, one of them from Dr Wichtig. The out-of-date extinguisher hangs next to the rack in the meantime, getting a little more decorative every day.",
    opts: [
        {
            t: "Knock on Egon's door after all",
            loot: "fire_ext",
            m: 10, l: 5, a: 5, b: 0,
            r: "Egon grins broadly. 'Oh. NO form after all?' He leaves you dangling for exactly one minute, then produces the canteen extinguisher again. You pay with a piece of your dignity. It was worth it.",
            d: ["NO form after all?", "A new extinguisher takes three signatures, so I went back to Egon after all. He left me standing for a minute and looked at his watch. Then he pulled the extinguisher out from under a blanket, it had been right beside him all along."]
        },
        {
            t: "See the request all the way through",
            m: 35, l: -10, a: 10, b: -5,
            r: "Three offices, three signatures, half an afternoon. What you hold at the end of it is an approved procurement: by the book, fireproof, unassailable. Very nearly a work of administrative art.",
            d: ["Three offices", "Requested a fire extinguisher properly, B-27, three signatures, {since} I had turned Egon's down. Half an afternoon. Dr Wichtig signed without reading it. I could have requested a horse."]
        },
        {
            t: "'Prepare' the request and leave it lying",
            m: 5, l: 10, a: 0, b: 5,
            r: "The form now lies filled in in your drawer, only the signatures are missing. That makes it officially 'in progress' - a state that can last years in this firm. The out-of-date extinguisher goes on hanging there in the meantime.",
            d: ["In progress", "The request for the fire extinguisher is lying in my drawer, filled in. Only the signatures are missing. That makes it officially in progress. Underneath it lies another one, from my predecessor, for the same extinguisher."]
        }
    ]
},
{
    id: "srv_egon_deal_2c",
    title: "Room K3",
    reqStory: "path_exting_lager",
    text: "You find a pretext to go down to the basement. Room K3: shelves to the ceiling. Toner from 2011, CRT monitors, an overhead projector, three coffee machines and things from the firm's founding years. Egon props himself against the door frame: 'My archive.'",
    opts: [
        {
            t: "Ask for spare parts for the server room",
            loot: "cable",
            rep: { "Egon": 3 },
            m: 15, l: 0, a: -5, b: 0,
            r: "Egon rummages briefly and presses a network cable in its original packaging into your hand. 'Cat 5. Good for anything.' It is not good for anything, and a free cable counts double. The rest of the shelf remains a bargaining position.",
            d: ["Good for anything", "In Room K3 there are overhead projectors, three coffee machines and toner up to the ceiling. Egon gave me a network cable, still in its wrapping. Cat 5. The price tag is in marks. I bowed, slightly."]
        },
        {
            t: "Carefully ask about the inventory list",
            rep: { "Egon": -5 },
            m: 5, l: 0, a: 5, b: 0,
            r: "Egon's look turns arctic. 'Inventory.' He eases you out of the room, gently and finally. From now on the door of K3 will always happen to be locked for you.",
            d: ["Inventory", "Egon had promised me his storeroom {since}, and then I asked about the list. He repeated the word. It got colder. He pushed me out by the shoulders, very gently, and locked the door from the inside."]
        },
        {
            t: "Marvel respectfully",
            rep: { "Egon": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "'Everything in here, the firm threw away once. And everything in here, it needed again at some point.' Egon taps a shelf. You are just now understanding why nothing in this building is ever finally broken.",
            d: ["My archive", "Looked round Egon's storeroom in the cellar, shelves up to the ceiling. Everything in it the firm once threw away and later needed again. I marvelled for a long time. In one bay is my old office chair, with a label: 'soon'."]
        }
    ]
},

{
    id: "srv_patch23",
    title: "Port 23",
    text: "Ticket: 'No network at Desk 14.' The trail leads to the patch panel: Port 23 is dead, and the cable behind it has the consistency of old liquorice. It is kinked in two places and in a third... nibbled?",
    opts: [
        {
            t: "Repatch the cable from Port 24",
            next: "path_patch_swap",
            m: 5, l: 10, a: 0, b: 5,
            r: "Port 24 looked unused. Desk 14 is online, the ticket closed. Whatever was on Port 24: you will find out as soon as somebody misses it.",
            d: ["Port 24 looked unused", "Desk 14 had no network, Port 23 is dead. I took the cable out of Port 24, there did not seem to be anything on it. Ticket closed. Somewhere in the building something stopped humming at the same moment."]
        },
        {
            t: "Press the liquorice remnant home with feeling",
            next: "path_patch_wackel",
            m: 15, l: 5, a: 10, b: 0,
            r: "After a quarter of an hour of millimetre work the connector clicks tiredly home. The connection is up. It is up the way a house of cards is up: technically yes, morally no.",
            d: ["Old liquorice", "The cable for Desk 14 is as soft as liquorice, and I pressed it back in. A quarter of an hour, by the millimetre. Click. I held my hand in front of it for a while and then left on tiptoe."]
        },
        {
            t: "Repatch it properly",
            rem: "cable",
            next: "path_patch_neu",
            m: 10, l: 0, a: -5, b: -5,
            r: "New cable, neatly laid, labelled with the date. Desk 14 has network again, and for the first time in years one label on this panel is correct. The question of the teeth marks remains open, however.",
            d: ["With the date", "Ran a new cable for Desk 14 and labelled it, with the date. It is the only label on the whole panel that is right. The old one had been bitten. I read the other labels, one of them says 'Uncle'."]
        }
    ]
},
{
    id: "srv_patch23_2a",
    title: "The Teeth Marks",
    reqStory: "path_patch_neu",
    text: "The old cable lies on your desk. The teeth marks are unmistakable: small, even, thorough. Something lives behind the patch panel. And it has developed a taste for network infrastructure.",
    opts: [
        {
            t: "Set a live trap",
            m: 15, l: -5, a: 5, b: 0,
            r: "You set a trap with peanut butter. The next morning: peanut butter gone, trap empty, another cable nibbled. You are playing against an opponent with home advantage here.",
            d: ["Peanut butter", "Something had bitten into the cable I had replaced {since}, so I set a trap, with peanut butter. An hour later the peanut butter was gone and the trap was shut. From the outside. It had been shut very neatly."]
        },
        {
            t: "Lay every cable in protective conduit",
            m: 30, l: -10, a: 10, b: -5,
            r: "Half an hour of cable trunking Tetris. Afterwards the panel is rodent-proof, tidy and almost handsome. Whatever lives in there needs a new hobby now. You hope it will not be the power distribution.",
            d: ["Conduits", "Put every cable behind the patch panel into conduit, because of the teeth marks. Half an hour. Nothing sticks out now. As I was clearing up I heard a knock on one of the pipes, twice, then nothing."]
        },
        {
            t: "Tell Egon - his territory",
            rep: { "Egon": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Egon studies the teeth marks like a forester. 'Know him. He has lived here longer than you.' He says HIM - with a familiarity that permits no follow-up questions. The problem is now a matter for the boss. The Egon kind of boss.",
            d: ["He lives here", "Egon had a look at the teeth marks, on the cable I had taken out {since}. He sniffed it. 'Know him. He has lived here longer than you.' He says 'he'. He put something in the corner for him, I was not allowed to see what."]
        }
    ]
},
{
    id: "srv_patch23_2b",
    title: "Port 24",
    reqStory: "path_patch_swap",
    text: "Ms Elster is in the doorway, unusually distraught: 'The fax is not working. The FAX, Mr Miller. The year-end document has to go to the tax office today, and the office accepts: fax.' The fax was on Port 24. It would be, the fax.",
    opts: [
        {
            t: "Repatch it back at once and confess",
            rep: { "Frau Elster": 3 },
            m: 10, l: 0, a: 5, b: 5,
            r: "You confess to the repatching and restore everything. The fax rattles, dials and transmits. Ms Elster notes nothing in her small book. That is her highest praise.",
            d: ["The FAX, Mr Miller", "The fax was on Port 24. Ms Elster stood in the doorway and had to reach the tax office, by fax. I confessed everything and plugged it back. It wheezed and dialled. She left her little book in her pocket."]
        },
        {
            t: "Claim an 'outage at the provider'",
            rep: { "Frau Elster": -5 },
            m: 5, l: 10, a: 0, b: 5,
            r: "Ms Elster listens to the excuse without blinking. 'At the provider. I see.' The fax works again an hour later 'by itself' - exactly after you have quietly repatched it. She knows. She would know.",
            d: ["At the provider. I see", "Told Ms Elster the fax has an outage, at the provider. In truth I had taken its port {since}. She did not blink. After an hour it started working by itself. She left a copy of the transmission report on my desk."]
        },
        {
            t: "Sacrifice Desk 14 again",
            m: 5, l: 5, a: 5, b: 5,
            r: "You plug it back: the fax runs, Desk 14 is offline again, and the old ticket opens like a tired curtain. You have moved a problem in a circle and got to know two departments better in the process.",
            d: ["In a circle", "The fax is running again, and in return Desk 14 has no network. That is how it began. I had done exactly the reverse {since}. The man at Desk 14 opened his old ticket and wrote 'ditto' underneath."]
        }
    ]
},
{
    id: "srv_patch23_2c",
    title: "House of Cards",
    reqStory: "path_patch_wackel",
    text: "A call from Desk 14: 'The network has gone again. It worked briefly, then there was a crack.' The liquorice cable has given up, finally this time - as you pull it out the connector head stays stuck in the port.",
    opts: [
        {
            t: "Declare Port 23 dead",
            m: 5, l: 10, a: 0, b: 5,
            r: "You stick a cross of insulating tape over the port and take Port 25. The panel now has a memorial. At some point somebody will ask why Port 23 has a grave. Not today, though.",
            d: ["A cross of insulating tape", "The connector has broken off in Port 23, the soft cable did not hold. I taped a cross over it and took Port 25. Kevin stood in front of it for a minute. He was holding his cap."]
        },
        {
            t: "Move Desk 14 to Wi-Fi",
            m: 10, l: 5, a: 0, b: 10,
            r: "'Temporarily,' you say. Wi-Fi in the office means: from now on your colleague freezes in every video conference and holds you responsible for it. The ticket is closed, though, and today only today counts.",
            d: ["Temporarily", "Desk 14 is on the Wi-Fi now, the cable I had pressed back in {since} is finished for good. Temporarily, I said. In the video conference he then stood still, with his mouth half open. The conference went well."]
        },
        {
            t: "Operate the connector remnant out",
            m: 20, l: -5, a: 15, b: 0,
            r: "With tweezers, a torch and held breath you operate the broken head out of Port 23. It is precision engineering on an open heart, and you swear quietly in three languages. The port lives, though.",
            d: ["Holding my breath", "Got the end of the connector out of Port 23 with tweezers, a torch between my teeth. I swore in three languages. With the torch they all sound the same. The little piece of plastic is still on my desk, in a saucer."]
        }
    ]
},

{
    id: "srv_fremder_stick",
    title: "The Stranger's Stick",
    text: "There is a memory stick in Server 3 that was not there yesterday. Hand-labelled: 'PRIVATE!! DO NOT OPEN!!' Two exclamation marks. Whoever forgot it there really meant it.",
    opts: [
        {
            t: "Leave it in. Not your circus.",
            next: "path_usbfund_leave",
            m: 2, l: 10, a: 0, b: 5,
            r: "You decide that other people's sticks are other people's problems. The stick stays where it is - plugged into your server, in your room, under your responsibility. Otherwise, though: absolutely not your circus.",
            d: ["Not my circus", "In Server 3 there is a stranger's memory stick, 'PRIVATE!! DO NOT OPEN!!' I left it in. Its little light blinks. It blinks when I look, and when I look away I do not see it."]
        },
        {
            t: "Pull it out and scan it in quarantine",
            loot: "usb_stick",
            next: "path_usbfund_scan",
            m: 15, l: -5, a: 5, b: 0,
            r: "The scan runs clean: no malware, only four hundred selfies of Markus in front of various company cars. You dutifully delete the lot and keep the freshly formatted stick. Its owner will come looking for it.",
            d: ["Four hundred selfies", "Pulled a stranger's stick out of Server 3 and checked it. No viruses. Four hundred times Markus in front of cars. I formatted it, as the rules require. At the one with the sunglasses I hesitated for a moment."]
        },
        {
            t: "Open it. Right on the server. Curiosity wins.",
            next: "path_usbfund_open",
            m: 10, l: 5, a: 0, b: 10,
            r: "You open an unknown storage device on a production system - every security training course in the world lets out a quiet scream. The contents: no malware, but folders with names like 'Key_Loans_2009.xlsx'. This is going to be interesting.",
            d: ["Right on the server", "The stick said 'DO NOT OPEN', and I opened it, right there on the server. Nothing but lists. One is called 'Key_Loans_2009'. I turned round before I clicked on it. Behind me was only Rack 4."]
        }
    ]
},
{
    id: "srv_fremder_stick_2a",
    title: "Missing Persons Report",
    reqStory: "path_usbfund_scan",
    text: "Markus combs the server room like a crime scene. 'Miller! Have you seen a stick in here? Black, labelled, PRIVATE. It has... sales documents on it. Very important sales documents.' He means the selfies.",
    opts: [
        {
            t: "Give it back and confess to the deletion",
            rem: "usb_stick",
            rep: { "Markus": -5 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'That had... there were...' Markus stares at the freshly formatted stick. You give a brief shrug: 'Standard quarantine process.' He mourns four hundred selfies. Sales will be unusually quiet today.",
            d: ["Standard process", "Markus was looking for his stick, with 'sales documents' on it. I gave it to him, empty. Quarantine, I said. He turned it over, as if the selfies might be on the other side."]
        },
        {
            t: "'Never seen it'",
            m: 2, l: 5, a: 0, b: 5,
            r: "Markus moves on through the building and by now suspects the cleaning crew. The formatted stick lies in your drawer in the meantime and now simply belongs... to the server room. That is evidently how inventory works around here.",
            d: ["Never seen it", "I have never seen that stick, I told Markus. It was in the drawer I was leaning on. Now he suspects the cleaners. He keeps saying 'documents', and each time he puts a hand on his hip."]
        },
        {
            t: "Organise a replacement photo shoot",
            rep: { "Markus": 10, "Chantal": 3 },
            m: 20, l: 10, a: 5, b: 0,
            r: "You organise a shoot in the car park with Chantal's ring light. Markus poses in front of every company car, the boss's included. The new pictures are objectively better. You have a friend for life and not one piece of work done.",
            d: ["In front of every company car", "Photographed Markus in front of all the company cars, with Chantal's ring light, because {since} I had wiped his four hundred selfies. The boss's as well. At the last one the alarm went off. He held the pose."]
        }
    ]
},
{
    id: "srv_fremder_stick_2b",
    title: "Key_Loans_2009",
    reqStory: "path_usbfund_open",
    text: "The spreadsheet is meticulously kept: who got which key and when, from 2009 to 2014. Column D: 'spare key to the server room - E.' After that the list breaks off. The stick evidently belonged to your predecessor. And he knew things.",
    opts: [
        {
            t: "Confront Egon with column D",
            rep: { "Egon": -5 },
            m: 10, l: 0, a: 10, b: 0,
            r: "'Where did you get THAT.' It is not a question. Egon does not take the stick off you - he only looks at it, and the stick visibly squirms. 'Some lists,' he says on his way out, 'break off for good reason.'",
            d: ["Where did you get THAT", "Showed Egon the list of who got which key in 2009. In column D there is an E. 'Where did you get THAT.' He looked at the stick until I put it behind my back. Some lists break off for good reason, he said."]
        },
        {
            t: "Format it and never have known",
            m: 5, l: 5, a: -5, b: 0,
            r: "Some doors you leave shut. You format the stick and decide never to have known about a list. The feeling of being watched as you pass the basement lasts a few days all the same.",
            d: ["Never known", "Formatted the stick I had opened on the server {since}. It was a list of keys, from my predecessor. I know nothing about it. I walked past the cellar faster all the same and said hello, though there was nobody there."]
        },
        {
            t: "Print it out and keep it safe",
            m: 10, l: -5, a: 0, b: 5,
            r: "Knowledge is power, paper is patient. The printout goes into your private filing, of whose existence nobody knows. One per cent more like your predecessor. Unclear whether that is a good sign.",
            d: ["Filed", "Printed the list of keys from 2009 and filed it where nobody will find it. My predecessor kept it until 2014. Then it breaks off, in the middle of a name. I closed the folder and went to see whose name badge is still hanging by the door."]
        }
    ]
},
{
    id: "srv_fremder_stick_2c",
    title: "Autoplay",
    reqStory: "path_usbfund_leave",
    text: "As of today, Server 3 has been behaving... musically. On every service restart a burst of schmaltzy pop tootles out of the internal speaker. The stranger's stick has an autostart file, and that file is homesick for 1978.",
    opts: [
        {
            t: "Disconnect the speaker",
            m: 5, l: 10, a: 0, b: 5,
            r: "You cut the small piezo speaker. Problem solved, in the worst imaginable way: the server can no longer produce warning tones either. No schmaltzy pop either, mind.",
            d: ["No buzzer, no pop song", "Server 3 played a schmaltzy pop song at every restart, because of the stick I had left in it {since}. I disconnected the speaker. Now it cannot warn anybody either. The chorus is going round in my head, that needs no speaker."]
        },
        {
            t: "Find out whose taste in music that is",
            rep: { "Gabi": 5 },
            m: 15, l: 0, a: -5, b: 0,
            r: "You ask the one person who knows everything: Gabi. She hears two bars and says at once: 'Egon's favourite song. It played at every Christmas party until 2019.' The case is solved - why Egon's music is on a stranger's stick in your server, however, is not solved at all.",
            d: ["Two bars", "A pop song was coming out of Server 3, and I asked Gabi. Two bars, then she had it. Egon's favourite. She sang the second verse at Reception afterwards, and a delivery man joined in."]
        },
        {
            t: "Remove the stick properly after all",
            loot: "usb_stick",
            m: 10, l: 0, a: 5, b: 0,
            r: "You pull the stick, scan it properly and end the concert. On it: a single MP3 and a lot of free space. That can be put to sensible use now. Server 3 sounds like a server again.",
            d: ["End of concert", "Took the stranger's stick out after all, it played music at every restart. There was a single file on it, from 1978. Server 3 is humming as usual again. Kevin asked if one can make requests."]
        }
    ]
},

{
    id: "srv_doku_todo",
    title: "The To-do from January",
    text: "While tidying up, a note in your own handwriting falls out at you: 'Document the server room!!! IMPORTANT!!! Beginning of January!!!' It has not been January for a long time. The note has more exclamation marks than the documentation has pages.",
    opts: [
        {
            t: "Now. At once. Completely.",
            next: "path_doku_jetzt",
            m: 35, l: -10, a: 10, b: -10,
            r: "You document every rack, every port, every password hiding place. After a good half hour there exists, for the first time, a truth about this room that does not live only in your head. It feels dangerously grown-up.",
            d: ["Every rack, every port", "Found a note from myself, 'Document the server room!!!', from January. I did it. Half an hour, everything. Afterwards I shook my own hand, nobody saw."]
        },
        {
            t: "Write a new note: 'September!!!'",
            next: "path_doku_september",
            m: 2, l: 10, a: 0, b: 5,
            r: "You transfer the task ceremonially onto a fresh note with a new date. That is not procrastination, that is diary management. The old note goes in the bin, where it can no longer look at you accusingly.",
            d: ["September!!!", "A note said I am to document the server room by January. New note, new month. The old one is in the bin. I kept the exclamation marks and added another, so that he notices it is serious."]
        },
        {
            t: "Promote Kevin to the 'documentation project'",
            rep: { "Kevin": 3 },
            next: "path_doku_kevin",
            m: 10, l: 5, a: 0, b: 5,
            r: "Kevin receives the commission like a knighthood. 'I am going to do this REALLY well!' You even believe him. The only question is what 'really well' means in Kevin's coordinate system.",
            d: ["I will do this REALLY well", "Kevin is documenting the server room now, that has been on a note of mine since January. He thanked me. Then he came back once more and asked what 'documenting' is exactly, I mean here."]
        }
    ]
},
{
    id: "srv_doku_todo_2a",
    title: "The Truth About Rack 5",
    reqStory: "path_doku_jetzt",
    text: "You noticed it while documenting, and now it will not let you go: there is a server running in Rack 5 that nobody knows about. No entry, no ticket, no label. Uptime: 743 days. Somebody is paying for its electricity.",
    opts: [
        {
            t: "Take it off the network at once",
            m: 5, l: 0, a: 5, b: -5,
            r: "You pull the plug. Somewhere in this firm a world has just ended, and you will never learn whose. Rack 5 is quiet again. Too quiet, you find, all of a sudden.",
            d: ["Too quiet", "In Rack 5 there was a server that nobody knows, for 743 days. I pulled the plug. Somewhere something is off now. I waited an hour for a phone call, and none came, that was worse."]
        },
        {
            t: "Enter it in the documentation as a 'legacy system'",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Legacy system, function: historically grown.' In this firm that sentence covers everything. The secret server carries on running, now with paperwork. You have not legalised it, only laminated it.",
            d: ["Historically grown", "While I was documenting I had found a server {since} that belongs to nobody. 'Legacy system, function: historically grown.' Entered. It gets a label now as well. I could not think of a name, so it is called 'Mr Five'."]
        },
        {
            t: "Carefully analyse what it does",
            m: 25, l: -5, a: 5, b: -5,
            r: "Network traffic, processes, open ports - you approach the thing like a sleeping animal. Result: it hosts a Minecraft world. A very large, very well-tended Minecraft world. With players. Every evening from 18:00.",
            d: ["Every evening from six", "Looked into what the unknown server in Rack 5 does. It has a Minecraft world, a very well-kept one. There is a town hall. In front of the town hall is our office building, true to scale, and there is a light on in my window."]
        }
    ]
},
{
    id: "srv_doku_todo_2b",
    title: "The Note Effect",
    reqStory: "path_doku_september",
    text: "Dr Wichtig, in passing, as casually as a guillotine: 'Miller, the insurers are asking about our IT documentation. Send it to me by Friday.' The September note in your pocket becomes very heavy all at once.",
    opts: [
        {
            t: "Hammer the documentation out in one go",
            m: 30, l: -5, a: 15, b: -5,
            r: "You hammer together a documentation that is eighty per cent correct. The remaining twenty per cent you word so vaguely that it cannot be wrong. The insurers get paper. Paper is reassuring.",
            d: ["Eighty per cent", "The insurers want our documentation by Friday, and all I had done {since} was write a new note. I typed one up. The rest of it goes like this: 'Technology may be located here.'"]
        },
        {
            t: "Recruit Kevin and Gabi as an emergency team",
            rep: { "Kevin": 3, "Gabi": 3 },
            m: 20, l: 0, a: 5, b: 0,
            r: "Kevin photographs every rack, Gabi - who knows everything anyway - dictates who is connected to what. In a short time there exists a document that is alarmingly good. Reception knows this firm better than any organisation chart.",
            d: ["Gabi dictates", "Kevin photographed every rack, and Gabi dictated what is connected to it. She sits at Reception and has never been in the server room. It is all correct. She even knew which light has been broken since May."]
        },
        {
            t: "Say 'the documentation is in the cloud'",
            m: 5, l: 10, a: 0, b: 10,
            r: "There is no cloud. There is no documentation. There is now a statement to the boss claiming both - and an insurer who will ask. You have bought time. The interest rate is unknown.",
            d: ["It is in the cloud", "Dr Wichtig asked about the IT documentation, for the insurers. It is in the cloud, I said. He noted that down, with a tick. In my pocket I was crumpling up the note, 'September!!!'."]
        }
    ]
},
{
    id: "srv_doku_todo_2c",
    title: "One Photograph",
    reqStory: "path_doku_kevin",
    text: "Kevin proudly presents the result of his documentation project: a photograph. One single photograph. Blurred, of half the server room, with his thumb in the frame. File name: 'docs_final_DONE(1).jpg'. 'Well?' he beams.",
    opts: [
        {
            t: "Give honest feedback",
            rep: { "Kevin": 3 },
            m: 15, l: 0, a: 5, b: 0,
            r: "You explain to him what documentation needs: structure, labelling, more than one thumb. Kevin nods gravely and takes notes. On his phone. In the notes app. As a voice message to himself. It is a start.",
            d: ["More than a thumb", "Kevin's documentation is one photo, blurred, with his thumb in it. I explained what is still missing. He took notes, as a voice message to himself. You can hear me on it, and him saying 'mental' the whole time."]
        },
        {
            t: "Submit the photograph as the official documentation",
            m: 2, l: 10, a: 0, b: 10,
            r: "You put 'docs_final_DONE(1).jpg' in the documentation folder and close the chapter. Should anybody ever need the documentation, they will find a thumb. The problem is deferred, and deferring has a tradition here.",
            d: ["docs_final_DONE(1)", "Kevin was given the documentation {since}, and now there is some: a picture of half the server room. I put it in the folder. Whoever takes over from us one day will wonder whose thumb that is."]
        },
        {
            t: "Praise him and quietly document it yourself",
            rep: { "Kevin": 5 },
            m: 25, l: -5, a: 10, b: 0,
            r: "'Strong start, Kevin.' He moves off happily and you quietly document it afterwards. The truth now exists in two versions: a correct one and one with a thumb. Kevin will think his is the real one for ever.",
            d: ["Two versions", "Praised Kevin for his documentation photo and then wrote it all up myself, in secret. There is a proper one now and one with a thumb. He printed his out and framed it. It hangs crooked, which suits the picture."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): the answer that sounds sensible is the
   expensive one. No free way out.
   ============================================================ */

{
    id: "srv_falle_update",
    title: "The Small Update",
    text: "A notice appears on the management console: 'Critical security update available. Installation time: approx. 2 minutes. Install now?' Two minutes. Security first. What can possibly happen in two minutes.",
    opts: [
        {
            t: "Install immediately - security first",
            m: 25, l: 0, a: 35, b: 15,
            r: "The two minutes are the manufacturer's estimate, measured on hardware that does not exist here. The update hangs at 67 per cent, restarts three times and takes the file server with it. Five calls later everything is running again. The lesson: 'approx. 2 minutes' is not a time, it is a horoscope.",
            d: ["At 67 per cent", "An update was meant to take two minutes. At 67 per cent it hung, then came a restart, and then two more. The file server went with it. Five people rang. The fifth only wanted to know if the others had already rung."]
        },
        {
            t: "Postpone it",
            m: 2, l: 5, a: 0, b: 10,
            r: "You click 'Remind me later' - the most honest button in the history of IT, because nobody is ever reminded. The system does record the postponement in the compliance report that group head office reads. 'Critical updates: 1 outstanding' now glows there in an unpleasant amber.",
            d: ["Remind me later", "Put off a critical update. The button is called 'Remind me later'. Head office can see that now, in orange. It is exactly the orange of Egon's safety vest."]
        },
        {
            t: "Plan a proper maintenance window for tonight",
            m: 10, l: 0, a: 5, b: 5,
            r: "The textbook route: announcement, time window, rollback plan. It costs you planning time now, an all-staff email and the question from three people whether 'tonight' really means at night. And at 23:00 you are sitting at home at your laptop. It is the right way, though. Sadly the right way is never the comfortable one.",
            d: ["If night means night", "Planned an update for tonight, with an all-staff email and a fallback plan. Three people wanted to know if 'night' really means at night. So at eleven I shall be sitting at the kitchen table. The alarm is set, it is called 'Night'."]
        }
    ]
},
{
    id: "srv_falle_tape",
    title: "The Drip",
    text: "A drop of condensation has formed on the cooling pipe above Rack 3. One falls every forty seconds; for now it lands on the cable trunking. You know this building: one drop becomes a trickle, one trickle becomes a ticket with the word 'unexplained' in it.",
    opts: [
        {
            t: "Bucket underneath, note attached",
            m: 5, l: 10, a: 10, b: 0,
            r: "The honest temporary fix. The bucket fills more slowly than your conscience, the note ('DO NOT REMOVE') yellows before your eyes, and from now on everyone who comes into the server room asks you about 'the bucket thing'. Temporary fixes are known to have the longest life expectancy in this building.",
            d: ["The bucket thing", "The cooling pipe is dripping, every forty seconds. I put a bucket there and a note with it, 'DO NOT REMOVE'. Everybody asks about it. One of them threw in a coin and shut his eyes."]
        },
        {
            t: "Instruct facilities management officially",
            m: 15, l: 0, a: 5, b: 10,
            r: "The official route: form FM-12, priority, cost centre. The reply is prompt: 'Refrigeration is a subcontracted trade, appointment in 3-5 working days.' Until then you are asked to take 'appropriate immediate measures' - which are exactly the other two answers. The circle closes. The drop falls.",
            d: ["FM-12", "Filled in form FM-12 for a drop above Rack 3. In three to five days somebody will come. Until then I am to take 'appropriate immediate measures'. I stood under the pipe with the letter, and it got wet."]
        },
        {
            t: "Wind the trusty duct tape around the pipe",
            rem: "tape",
            m: 5, l: 5, a: 30, b: 10,
            r: "Every admin's reflex - except that no tape in the world holds on a cooling pipe wet with condensation. The tape comes off within the hour, collects the water like a gutter on the way and delivers it unerringly into the fan of Rack 3. The duct tape is gone, the problem is bigger, and the fan now sounds like an espresso machine.",
            d: ["Into the fan", "Wound duct tape round the dripping cooling pipe. On wet metal it lasts an hour. After that it is a gutter, and the gutter pointed at the fan of Rack 3. It makes foam. Kevin brought a cup."]
        }
    ]
},
{
    id: "srv_falle_gruen",
    title: "All Green",
    text: "A rare sight: every single LED in the room glows green. No blinking, no amber, not one red eye. The monitoring dashboard shows zero open alerts. It is the most peaceful server room you have ever seen. Suspiciously peaceful.",
    opts: [
        {
            t: "Suspiciously check the monitoring itself",
            m: 15, l: 0, a: 10, b: 0,
            r: "Paranoia pays off: the monitoring service has been hung since 06:42 - that green was the green of a smoke detector with its battery out. You restart it and watch the dashboard jump to seven real alerts within seconds. The most peaceful room of the year was a quarter of an hour of work in camouflage.",
            d: ["Since 06:42", "Everything in the server room was green, and that struck me as odd. The monitoring had been hung since 06:42. After the restart there were seven alerts. One of them was the monitoring, it had reported itself and reached nobody."]
        },
        {
            t: "Trigger a test alarm to be sure",
            m: 10, l: 0, a: 5, b: 10,
            r: "Thorough: you throw a test alarm. It works - and lands, as it turns out, unfiltered in group head office's escalation distribution list, where at this hour somebody very real reacts very really. The all-clear takes longer than any actual fault. The monitoring is alive, at any rate. Everyone knows it now.",
            d: ["Test alarm", "All green, so I set off a test alarm, to be sure. It arrived at head office. Somebody there reacted very really. I spent an hour explaining that there is nothing. They wanted to know why I was so out of breath, then."]
        },
        {
            t: "Enjoy the moment and touch nothing",
            m: 5, l: 10, a: 15, b: 35,
            r: "Wisdom, you think. Until the afternoon, when it comes out why nothing was reporting: the monitoring service itself had been dead since the morning - zero alerts, because zero monitoring. Two outages went unnoticed for hours, and the question 'Why did nobody look at that?' has a very short answer with your name in it.",
            d: ["Zero alerts", "Not a single red light, and I enjoyed it. In the afternoon it came out that the monitoring was dead. Two things had been down for hours. In all that peace I had taken a photo, and you can even see it there."]
        }
    ]
},

{
    id: "srv_praktikant_zettel",
    title: "The Note Under the Keyboard",
    text: "At the spare workstation in the server room there is a note wedged under the keyboard. On it, in neat handwriting: the credentials of the administrator account, plus the date they were last changed. That was four years ago. Next to it: 'PLEASE DO NOT CHANGE - or Accounts stops working.'",
    opts: [
        {
            t: "Change the password, as one should",
            m: 20, l: -10, a: 15, b: -10,
            r: "Technically correct, in practice an avalanche: four line-of-business applications, two interfaces and a printer on the third floor knew that password. Accounts get in touch after eleven minutes. The note was right.",
            d: ["Eleven minutes", "Under a keyboard lay the admin password, with a request not to change it. I changed it. Eleven minutes, then Accounts rang. Then a printer on the third floor, it can do that these days."]
        },
        {
            t: "Take a photograph and leave it lying",
            next: "path_zettel_foto",
            m: 5, l: 10, a: -10, b: 0,
            r: "You photograph the note for emergencies and leave it where it is. The password now exists in two places instead of one. In security terms that is the worst of all worlds, and you have it to hand.",
            d: ["In two places", "In the server room there is a note with the admin password under the keyboard, for four years now. I took a photo and left it there. My shadow is in the photo too. The phone buzzed briefly as I put it away."]
        },
        {
            t: "Pocket the note - this does not belong here",
            loot: "admin_pw",
            next: "path_zettel_mit",
            m: 5, l: 5, a: 5, b: 0,
            r: "You take the note. That does not make the password any safer, and at least it is no longer on public display. Accounts will keep running, because you changed nothing - you are not insane.",
            d: ["Pocketed", "Took the note with the admin password from under the keyboard. 'PLEASE DO NOT CHANGE', it says, so I changed nothing. In my trouser pocket there are now the password and a till receipt, they look very much alike."]
        }
    ]
},
{
    id: "srv_praktikant_zettel_2a",
    title: "The Search for the Note",
    reqStory: "path_zettel_mit",
    text: "A young man stands at the spare workstation, at a loss, and lifts the keyboard. Again. And once more. It is the working student from Accounts whom nobody introduced. 'There was a note here,' he says, more to himself. 'There was always a note.'",
    opts: [
        {
            t: "Explain and set him up with his own access",
            rem: "admin_pw",
            m: 25, l: -10, a: 10, b: -10,
            r: "You explain to him why the note is gone and set him up with his own access carrying the rights he actually needs. It costs you half an hour and fixes a problem that has counted as a piece of furniture for four years. Nobody will ever notice.",
            d: ["His own access", "The student from Accounts was looking for the note I had pocketed {since}. I set him up with his own access. He introduced himself three times. The third time I remembered the name."]
        },
        {
            t: "Just tell him the password",
            rep: { "Frau Elster": -5 },
            m: 5, l: 5, a: 0, b: 15,
            r: "You give him the password in passing, verbally, in the server room, where nobody else can hear it. Except Ms Elster, who is standing in the doorway at exactly that moment because she is looking for a receipt. She says nothing. She writes something down.",
            d: ["In passing", "Simply told the student the admin password, out loud, in the server room. Ms Elster was in the doorway. She said nothing, she was writing. It has fourteen characters, and she moved the pen fourteen times."]
        },
        {
            t: "Say nothing and let him search",
            m: 5, l: 10, a: 5, b: 10,
            r: "You look at your screen while he lifts the keyboard for the third time. After ten minutes he leaves and reports to the head of Accounts that 'the credentials have disappeared'. That report takes its course. It takes it upwards.",
            d: ["There was always a note", "A young man lifted the keyboard three times, looking for the note I had taken {since}. I looked at the screen. It was off. He is going upstairs now to report it."]
        }
    ]
},


{
    id: "srv_schacht_3",
    title: "Rack 7",
    reqStory: "path_schacht_2",
    text: "Kevin is at the server cabinet looking at his clipboard. 'Hey, quick question - the server in rack seven, it has been running differently lately. Not broken. Just... different. And the logs just stop at night, shortly after three, and then start again.' He looks at you and waits for an answer. You have heard nothing else since. Four episodes are in your head, and every answer that occurs to you comes from the series.",
    opts: [
        {
            t: "Tell the boss about it - he needs to know",
            rep: { "Dr. Wichtig": -5 },
            m: 15, l: 0, a: 5, b: 25,
            r: "You explain to Dr Wichtig that something in rack seven is defying explanation and that the logs cease to exist at three in the morning. You use the word 'Schacht' while doing so. Twice. He listens to all of it, thanks you politely and closes the door behind you. In the afternoon he asks HR whether there are any stress prevention schemes on offer. For employees. By name.",
            d: ["'Schacht', twice", "Explained to the boss that the logs in Rack 7 stop at three in the morning. I have seen SCHACHT 7, four episodes. He listened kindly. In the afternoon there was a booklet on my desk, 'Coming to Rest', with a lake."]
        },
        {
            t: "Close your eyes for a moment and answer normally",
            m: 10, l: -5, a: 10, b: -5,
            r: "You take a breath, push the four episodes aside and answer like a professional: check the time synchronisation, look at the log rotation, done. Kevin moves off. It costs you more effort than the whole rest of the afternoon, and you now know that you will be watching episode five this evening. The moment you clock off.",
            d: ["Check the time synchronisation", "Kevin said the server in Rack 7 is running differently, and at night the logs stop. Exactly as in the series. I shut my eyes and said 'log rotation'. It was very hard. Episode five is on this evening."]
        },
        {
            t: "'The shaft does not forget, Kevin.'",
            m: 5, l: 5, a: 0, b: 0,
            r: "It slips out, in complete earnest, in the narrator's voice. Kevin looks at you for two seconds - and then his face lights up: 'YOU WATCH IT TOO?!' You spend the next ten minutes standing between the racks talking about episode four. The rack problem was a restart of the time synchronisation. Shortly after three. As it is every night.",
            d: ["YOU WATCH IT TOO?!", "Kevin asked about Rack 7, and I said the shaft does not forget. It slipped out. He watches it too! Ten minutes of episode four, between the racks. He does the narrator better, his pauses are deeper."]
        },
        {
            t: "'The question is not why. The question is when.'",
            rep: { "Kevin": 5 },
            m: 10, l: 0, a: -5, b: 0,
            r: "Kevin nods slowly and makes a note. 'Whoa. Deep.' He will actually answer the question: shortly after three, every night, the time synchronisation. You have led him to the correct diagnosis with a quotation from a television series, and you will never be able to tell anybody about it.",
            d: ["Whoa. Deep", "The logs in Rack 7 stop at night, and I answered Kevin with a line from SCHACHT 7. Not why, but when. He made a note and found the fault. He takes me for a teacher now."]
        }
    ]
},


{
    id: "srv_praktikant_zettel_2b",
    title: "The Photograph in the Cloud",
    reqStory: "path_zettel_foto",
    text: "A notification on your work phone: 'Your photos have been backed up successfully. 1 new image.' The automatic backup is running. It has been running for years. And it has just uploaded this building's administrator password to a data centre in Ireland.",
    opts: [
        {
            t: "Finally change the password - now there is a reason",
            m: 25, l: -10, a: 20, b: 0,
            r: "Once it is out, it is worth nothing. You change it, notify all the departments beforehand and spend the afternoon working through the four applications that hung on it. It is the right decision. It is nevertheless indistinguishable from a punishment.",
            d: ["Four applications", "My phone sent the photo of the admin password to Ireland, all by itself. I changed the password and warned everybody beforehand. The whole afternoon. Last of all the printer came back, it did a page with a single dot on it."]
        },
        {
            t: "Delete the photo and switch the backup off for the camera",
            m: 20, l: -10, a: 10, b: -5,
            r: "Delete, delete from the bin, delete from the cloud, switch the backup off, empty the cloud's bin. Twenty minutes for a mistake that took two seconds. That is what security work actually looks like: invisible, laborious and without applause.",
            d: ["Out of every bin", "Spent twenty minutes deleting a photo it had taken me two seconds to take {since}. It was the admin password. There were three bins. In the last one was also a picture of my knee, that one I restored."]
        },
        {
            t: "It is encrypted, it will be fine",
            m: 2, l: 10, a: 0, b: 15,
            r: "End to end, servers in the EU, all correct - and the administrator password is nevertheless now sitting in somebody else's data centre because you could not be bothered. Should an audit ever check the device backups, a very unpleasant conversation begins with exactly this image.",
            d: ["It is encrypted, after all", "The admin password is in a data centre in Ireland now, my phone backs up every photo. It is encrypted, it will be fine. The phone has made me a look back out of it, with music. 'Happy moments.'"]
        }
    ]
},


    {
        id: "srv_kevin_eigenbau",
        reqStory: "path_kevin_rack",
        char: "Kevin",
        title: "One Machine Too Many",
        text: "In the rack under the switch stands a case that does not belong there. A dragon sticker is stuck on it. It runs, it is cabled up, and it has an address in the server segment.\n\nIt is Kevin's machine. He wanted 'a short route to the network'.",
        opts: [
            {
                t: "Leave it, it runs",
                m: 5, l: 15, a: -5, b: 20,
                r: "The case with the dragon stays in the rack. Nobody notices, because nobody ever looks in the server room except you. That is exactly the reassuring part and the problem at the same time.",
                d: ["The one with the dragon", "Kevin's own computer is standing in the rack, the one with a dragon on it. 'A short route to the network.' I left it there. At night the dragon glows, you can see it under the door."]
            },
            {
                t: "Pull the network cable and take the machine with you",
                m: 15, l: -5, a: 5, b: -10,
                rep: { "Kevin": -5 },
                r: "You pull the cable and carry the case up to its proper place. Kevin protests briefly, then grasps that a desktop machine in the server segment makes about as much sense as a bicycle on the motorway.",
                d: ["A bicycle on the motorway", "Took Kevin's computer out of the rack and carried it to his desk. He had put it there in secret {since}. He walked beside me and held up the cable so that it did not drag along the floor."]
            },
            {
                t: "Move it to the desktop network",
                m: 25, l: -10, a: 0, b: -15,
                rep: { "Kevin": 5 },
                r: "You move it into the right segment, assign it a proper address and enter it in the list. Twenty-five minutes, and afterwards there stands a device that the network knows about.",
                d: ["A proper address", "Put Kevin's box with the dragon on the right network and entered it in the list. 25 minutes. Under 'Type' I wrote 'dragon', because it would not save with the field empty."]
            },
            {
                t: "Check what is actually running on the thing",
                m: 30, l: -15, a: 10, b: -10,
                r: "An operating system of unclear origin, no antivirus, and instead a program that sells computing power in the background to an address overseas. Kevin took it for a maintenance tool.",
                d: ["A maintenance tool", "Checked what is running on Kevin's computer, it has been in the rack for a while. Something is selling computing power overseas. He thought that was for maintenance. He had been pleased that it was so busy."]
            }
        ]
    },
    {
        id: "srv_egon_foehn",
        reqStory: "path_switch_bleibt",
        char: "Egon",
        title: "The Hairdried Switch",
        text: "The switch Egon dried out with a hairdryer runs. It runs conspicuously well, in fact.\n\nOn the side is a note in Egon's handwriting: 'SERVICED' and a date. The case screws lie next to it, in a jam jar.",
        opts: [
            {
                t: "Fit a replacement, archive the old one",
                m: 30, l: -15, a: 5, b: -15,
                rep: { "Egon": 5 },
                r: "You swap the device while it is running, which is possible with this model if you know how. The hairdried switch goes on the shelf, with Egon's note attached. He has earned it.",
                d: ["SERVICED", "Replaced the switch Egon had dried with a hairdryer {since}, while it was running. The old one is on the shelf with Egon's note: 'SERVICED'. He came by and straightened it there once more."]
            },
            {
                t: "Put the screws back in",
                m: 10, l: 0, a: 0, b: -5,
                rep: { "Egon": 5 },
                r: "You close the case and put the jam jar back in the workshop. The switch carries on running, dust-tight at last. It is the smallest possible improvement, and it is one.",
                d: ["In the jam jar", "Egon blow-dried a wet switch, and the screws lay beside it in a jam jar. I put them back in. There were eleven. The switch has ten holes. All the screws taste of strawberry, I had two in my mouth."]
            },
            {
                t: "Photograph the moisture marks",
                m: 15, l: -5, a: 5, b: -10,
                rep: { "Egon": -5 },
                r: "You document the water marks on the circuit board in case somebody later asks why the device failed. It is the least glamorous form of precaution and the only one that counts in court.",
                d: ["Water marks", "Photographed the water marks on the switch that Egon got dry. For the files. In one picture you can see the hairdryer too, it is pink and has a sticker: 'Property of Reception'."]
            }
        ]
    },
    {
        id: "srv_dat_archiv",
        reqStory: "path_cnc_emulator",
        title: "The Tape Archive",
        text: "Looking for somewhere to put the floppy images, you find yourself in front of the old tape archive. Forty cassettes, labelled with abbreviations that nobody can decode any more.\n\nRight at the bottom lies one that reads 'MILLING MACHINE / DO NOT THROW OUT'. In the same handwriting as Egon's note.",
        opts: [
            {
                t: "The archive is electronic waste",
                m: 15, l: 10, a: -5, b: 15,
                rep: { "Egon": -10 },
                r: "You report the forty cassettes for disposal. That is forty kilos less in the room and the only backup of machines that are still in production. It will not be noticed until the next outage.",
                d: ["Forty kilos less", "Reported the old tape archive as electronic waste, forty cassettes. One of them said 'MILLING MACHINE / DO NOT THROW OUT'. A man fetched them with a sack truck. He asked if he could keep the one with the writing."]
            },
            {
                t: "Read the tape in",
                m: 40, l: -20, a: 10, b: -20,
                rep: { "Egon": 5 },
                r: "The drive takes three attempts, then it reads. On the tape are the original floppies of all four machines, backed up in 2003 by somebody who knew what they were doing. Today's work would not have been necessary.",
                d: ["Backed up 2003", "In the tape archive lay a cassette for the milling machine. At the third try the drive read it: all four machines, since 2003. I had copied the very same floppies by hand {since}. The writing on the tape is Egon's."]
            },
            {
                t: "Label the archive and add it to the documentation",
                m: 30, l: -10, a: 0, b: -15,
                r: "You go through the forty cassettes, note down what can be decoded and hang the list on the shelving. The next person to stand here will not lose two hours over it.",
                d: ["A list on the shelving", "Went through all forty tapes in the archive and hung a list on the shelving. Nine I could not decode. One just says 'HDL'. I wrote 'Holger?' next to it and asked him later. He went red."]
            },
            {
                t: "Take just the one cassette",
                m: 10, l: 0, a: 0, b: -5,
                r: "You take the tape with the milling machine on it and leave the rest. Production is covered, the archive remains a riddle, and today both are the right decision.",
                d: ["Only the milling machine", "Took the one cassette out of the tape archive that says 'MILLING MACHINE'. The other 39 are still there. I filled the gap with a ruler so that they do not fall over, as with books."]
            }
        ]
    },

    /* ---------------------------------------------------------------------
       Dreiteiler wave 1 (v5.0): chains with time predicates. reqStoryAge
       counts nights since the trigger, reqWeekDayMin gates by weekday -
       both only ever open in week mode. Openers must stand alone as
       scenes: chains may starve (random draws, Friday), and that must
       never read as a bug. One follow-up lives in data_calls.js
       (call_wlp_geruch) - the building remembers across pools.

       Narrative duplicate check (editorial pass 3): the first drafts here
       had an AC-drip/bucket chain (twin of srv_leak) and a beeping-UPS
       chain (twin of srv_usv_beep) - both replaced. Before writing new
       server chains, check against: srv_leak, srv_overheat_warning,
       srv_usv_beep, the RAID note (line ~2279) and the tape archive.

       Stat doctrine (editorial pass 2): diligence LOWERS f, laziness and
       delegation raise it; deeds the firm or the boss profits from lower
       c; venting and relief lower a, the stupidity of things raises it.
       Delayed payoffs are real recovery (down to -15), delayed bills are
       real bills (up to +15) - the drama may be narrative, but the
       numbers must not whisper. -------------------------------------- */
    {
        id: "srv_wlp_1",
        title: "Rack 3 Is Getting Warm",
        text: "CPU 2 in Rack 3 is reporting 84 degrees. The heatsink is loose, which could be put right — except that the thermal paste has run out. The tube lies squeezed flat in the toolbox, next to it a Post-it: 'REORDER!!'. Dated three weeks ago.",
        opts: [
            {
                t: "Fetch ketchup from the canteen",
                m: 15, l: 5, a: -5, b: 5,
                next: "srv_wlp_ketchup",
                r: "Conducts heat, says the internet. You spread a thin layer, the fan settles, the curve falls to 71 degrees. Your hands smell of chips until you clock off.",
                d: ["Ketchup conducts", "CPU 2 was at 84 degrees, and we were out of thermal paste. I took ketchup from the canteen. 71 degrees. The cook asked if I did not want any chips with it. My fingers smell as if I had said yes."]
            },
            {
                t: "Order paste and throttle the clock",
                m: 25, l: -5, a: 5, b: 5,
                next: "srv_wlp_wait",
                r: "Express order out. Until it arrives Rack 3 computes in low gear, and somewhere in the building a report is getting slower. You hope it is not one of the ones with a cover sheet.",
                d: ["Gentle cycle", "Ordered thermal paste, express, Rack 3 was too hot. Until it comes it is running slowly. Somewhere in the building somebody said: 'Now it is loading like that again.' Next to the empty tube is a note from me, three weeks old."]
            },
            {
                t: "Screw the heatsink down and watch",
                m: 20, l: -5, a: 5, b: 0,
                r: "79 degrees. Without paste it stays patchwork, and it is watched patchwork. You put an ear to the panel and back out of the room.",
                d: ["Botch under observation", "Screwed down the heatsink in Rack 3 with no paste, we are out. 79 degrees. I laid my ear on the metal. It was hot. One of my ears is smoother than the other now."]
            }
        ]
    },
    {
        id: "srv_wlp_2",
        reqStory: "srv_wlp_ketchup",
        reqStoryAge: 1,
        title: "Rack 3 Smells of Takeaway",
        text: "The server room smells of a barbecue evening from the door onwards. Rack 3 is holding its temperature — for now. A brown crust has formed on the heatsink, and the fan sounds as though it has something to process.",
        opts: [
            {
                t: "Unscrew it and clean it",
                m: 35, l: -10, a: 5, b: 0,
                r: "The crust comes off in layers, the last one only with a fingernail. You spread fresh ketchup, thinner this time, more evenly, the edges drawn with a spatula. It is officially a recipe now.",
                d: ["It is a recipe now", "The server room smells like a chip shop, because {since} I had spread ketchup on the CPU. I scraped off the crust and put on fresh, thinner. With the spatula, right into the corners. Somebody in the corridor asked what is on today."]
            },
            {
                t: "Door shut. Nobody smells it but you.",
                m: 5, l: 5, a: 0, b: 5,
                r: "You clip an air freshener to the rack. Now it smells of a barbecue evening in a new car.",
                d: ["Barbecue in a new car", "Rack 3 smells of barbecue, that is the ketchup on the processor. I hung up an air freshener. 'New car'. Markus came in, stopped, and breathed in very deeply."]
            },
            {
                t: "Fan to maximum and door shut",
                m: 5, l: 5, a: 5, b: 5,
                r: "Full speed against the crust. Rack 3 now sounds like a light aircraft taking off, and out in the corridor somebody stops and listens. Temperature: stable. Situation: unstable.",
                d: ["Full speed", "Turned the fan right up against the crusted ketchup on the CPU. Rack 3 sounds like a plane that is about to be let go. Somebody in the corridor stopped and looked up."]
            }
        ]
    },
    {
        id: "srv_wlp_3",
        reqStory: "srv_wlp_ketchup",
        reqStoryAge: 2,
        title: "Rack 3 Clocks Off",
        text: "The thermal alarm goes through, then silence: CPU 2 has shut itself down. On the heatsink the ketchup has turned to lacquer. Nothing is dripping, and the rack looks as though it has bled.",
        opts: [
            {
                t: "Fetch emergency paste from the electrical shop",
                m: 45, l: -10, a: 10, b: 5,
                r: "Twenty minutes on foot, fourteen euros, one tube. The shop assistant asks whether it is urgent and you laugh slightly too long. As you fit it you notice how quiet a server room is when one rack is missing.",
                d: ["Fourteen euros", "The ketchup I had spread on the CPU {since} is varnish now, and Rack 3 is off. Twenty minutes to the electrical shop, fourteen euros. Was it urgent, the assistant asked. He sniffed at me and gave me a napkin."]
            },
            {
                t: "Let Kevin do the scrubbing",
                m: 20, l: 5, a: 0, b: 5,
                rep: { "Kevin": -5 },
                r: "Kevin does not even ask why there is ketchup on it. He fetches kitchen roll and starts. That worries you more than the outage.",
                d: ["With kitchen roll", "CPU 2 is off, the ketchup on the heatsink is as hard as glass. Kevin fetched kitchen roll and scrubbed. He did not ask why there is ketchup there. After a while he only said: 'Curry sauce would have been better.'"]
            },
            {
                t: "Report the outage officially, with everything",
                m: 15, l: 0, a: 5, b: 10,
                r: "You write the fault report, cause: 'thermal event'. The word ketchup does not appear, and the report lands in the distribution list, and the distribution list asks questions. It is a matter with a number now, if nothing else.",
                d: ["Thermal event", "Reported the outage of Rack 3, as a 'thermal event'. That {since} I had used ketchup is not in it. It has a number now. Somebody on the distribution list is asking why the photos are so red."]
            }
        ]
    },
    {
        id: "srv_wlp_4",
        reqStory: "srv_wlp_wait",
        reqStoryAge: 1,
        reqWeekDayMin: 3,
        title: "A Parcel for IT",
        text: "Reception rings through: a parcel for 'IT / server basement', soaked by the rain. Inside are three tubes of thermal paste and an invoice with an express surcharge. Rack 3 has been computing in low gear since the order went out.",
        opts: [
            {
                t: "Fit it immediately",
                m: 30, l: -10, a: -15, b: -5,
                loot: "bubble_wrap",
                r: "Heatsink off, old residue away, paste on, clock up. Rack 3 pulls through as it did on its first day, the fans wind down instead of up. The tubes were packed in an arm's length of bubble wrap — you keep that, for medicinal purposes. You stand there a moment longer and listen. It sounds like nothing. Exactly right.",
                d: ["It sounds like nothing", "The paste came, soaked by the rain, and I fitted it right away. Rack 3 is fast and quiet again. I stood beside it and listened. In my other hand I had the bubble wrap, and one of them did go off."]
            },
            {
                t: "Check the invoice first, then fit it",
                m: 35, l: -10, a: -10, b: -10,
                r: "The express surcharge costs more than the paste. You countersign the invoice properly, file it where Accounts expect it, and then get on with the screwdriver in peace. Two building sites fewer.",
                d: ["Dearer than the paste", "Three tubes of paste are here, and the express surcharge costs more than they do. I signed the invoice and hung it on the right hook. Then I got the screwdriver out. Ms Elster walked past the hook and then back again."]
            },
            {
                t: "Fit it and store the rest",
                m: 35, l: -10, a: -10, b: 0,
                r: "Heatsink off, paste on, clock up — and the two remaining tubes into the tool tray, labelled and visible. The old Post-it goes in the bin, a new one on the wall: 'IT IS HERE.' The next emergency will find a different firm.",
                d: ["IT IS HERE", "I had ordered paste {since}, and now we are rich: two tubes in the tray, labelled. The old 'REORDER!!' note is gone. There is a new one on the wall: 'IT IS HERE.' I opened and shut the drawer a few times."]
            }
        ]
    },
    {
        id: "srv_ntp_1",
        title: "The Server Clock Is Fast",
        text: "Something is wrong when you look at the log: the entries are coming from the future. Four minutes. The time server the box asks has not answered for weeks, and without a reference the clock drifts — a little further every day.",
        opts: [
            {
                t: "Enter a new time source and sync properly",
                m: 30, l: -10, a: -5, b: -5,
                r: "Two lines of configuration, a restart of the service, the clock slides back into the present. There is now a four-minute hole gaping in the log. You write a comment into it: 'Nothing is missing here.'",
                d: ["Nothing is missing here", "The server was writing entries from the future, four minutes ahead. I set the clock. Now there is a hole in the log. 'Nothing is missing here,' I wrote in it, and that looks a good deal more suspicious."]
            },
            {
                t: "Just put the clock back by hand",
                m: 10, l: 5, a: 5, b: 0,
                next: "srv_ntp_drift",
                r: "Four minutes wound back, problem solved. The fact that the clock goes on drifting without a reference is on another sheet of paper. One from the future.",
                d: ["Back by hand", "The server clock was four minutes fast, and I turned it back. I do know why it does that, it says so somewhere else. For four minutes it was then the same time all over again. I spent them with a biscuit."]
            },
            {
                t: "Four minutes. Who cares.",
                m: 5, l: 10, a: 0, b: 0,
                next: "srv_ntp_drift",
                r: "You live four minutes in the future from now on. It is not a head start.",
                d: ["Four minutes ahead", "Our server lives four minutes in the future. I left it. I had a look to see if it was home time there yet, but it was the same, only a little earlier."]
            }
        ]
    },
    {
        id: "srv_ntp_2",
        reqStory: "srv_ntp_drift",
        reqStoryAge: 2,
        title: "Twelve Minutes of Future",
        text: "The clock is now twelve minutes fast, and it has been noticed: the time system runs on the same server. According to the system, half the building clocked in before the start of work, and Ms Elster has a list. Sorted chronologically. By the wrong clock.",
        opts: [
            {
                t: "Fix the time source, correction email to the building",
                m: 40, l: -15, a: 5, b: -10,
                rep: { "Frau Elster": 5 },
                r: "Configuration, sync, an all-staff email with an apology and a corrected table. Ms Elster replies with a single word: 'Thanks.' You do not print it out. Very nearly, though.",
                d: ["Thanks", "The clock was twelve minutes fast by now, and Ms Elster had a list, half the building had supposedly come in too early. I corrected it all and apologised. She replied: 'Thanks.' I marked the email 'unread' so that I can open it again."]
            },
            {
                t: "Wind the twelve minutes back in silence",
                m: 10, l: 5, a: 5, b: 15,
                r: "The clock is right again, this morning's clocking entries are now doubly wrong. Somewhere in the building somebody is comparing two lists right now.",
                d: ["Two lists", "Turned back twelve minutes, on the quiet, the clock had been running further and further off, because {since} I had let it be. Now some people started twice today. By one of the lists Holger was here before he had set out."]
            },
            {
                t: "Give Ms Elster the raw data",
                m: 15, l: 5, a: -5, b: 0,
                rep: { "Frau Elster": 5 },
                r: "You send her the drift table with one line of explanation. Back comes a document with correction columns, footnotes and a version number. You enter the time source in passing — the table was the real mountain.",
                d: ["Version 1.3", "Sent Ms Elster the table of how far out the server clock was each day. She gave it back to me, with footnotes and a version number. My name is in footnote four, it is not underlined. I was glad of that."]
            }
        ]
    },
    {
        id: "srv_egon_kabel_1",
        char: "Egon",
        title: "Port 12 Is Dead",
        text: "The uplink on Port 12 is gone, and the patch cable for it crumbles in your hand. While you are rummaging in the empty cable box, Egon is in the doorway. 'I have got something. Cat 7, double shielded. Inherited from your predecessor.' He holds it like a relic.",
        opts: [
            {
                t: "Accept the cable with thanks",
                loot: "cable",
                m: 10, l: 5, a: 0, b: 0,
                next: "srv_egon_kabel",
                r: "It smells of decades in a basement and works first time. 'I want it back,' says Egon. It does not sound like a request.",
                d: ["I want it back", "Port 12 was dead, and Egon brought me a cable, inherited from my predecessor. It smells of cellar. It worked at once. 'I want it back.' He touched it once more before he went, on the plug."]
            },
            {
                t: "Decline and crimp your own",
                m: 30, l: -10, a: 5, b: -5,
                r: "Two half-dead cables make one three-quarters-dead one. The third connector seats only on the fifth attempt, and the crimping tool leaves a mark in your palm. Port 12 lives. Egon walks off shaking his head, the relic under his arm.",
                d: ["At the fifth attempt", "Made one cable out of two broken ones, for Port 12. Egon had offered me his, double shielded. I wanted to crimp it myself. The name of the pliers is in the palm of my hand now, back to front."]
            },
            {
                t: "Settle the terms first",
                m: 10, l: -5, a: 5, b: 0,
                loot: "cable",
                next: "srv_egon_kabel",
                r: "'Return on demand. Condition: inherited.' Egon hands the cable over like a chain of office. The terms remain unclear, and you are bound all the same. Verbally. Before witnesses, says Egon. Which witnesses, he does not say.",
                d: ["Condition: inherited", "Egon is lending me a cable, on terms. 'Return on demand. Before witnesses.' There was nobody else in the server room. He nodded briefly to one side all the same, and then so did I."]
            }
        ]
    },
    {
        id: "srv_egon_kabel_2",
        char: "Egon",
        reqStory: "srv_egon_kabel",
        reqStoryAge: 1,
        title: "Egon Wants His Cable Back",
        text: "Egon is standing at the rack looking at Port 12, where his cable hangs. 'Well?' he says. Nothing more. He has brought time with him.",
        opts: [
            {
                t: "Give the cable back",
                rem: "cable",
                m: 15, l: 0, a: 5, b: 0,
                rep: { "Egon": 5 },
                r: "You repatch onto what is left in stock, he coils his cable up the way other people coil a garden hose. 'Knew I could rely on you.'",
                d: ["Like a garden hose", "Egon wanted his cable back, the one I had put on Port 12 {since}. He just stood there and said: 'Well?' I gave it to him. He wound it over his elbow and counted to twelve as he did it."]
            },
            {
                t: "'That is infrastructure now.'",
                m: 5, l: 0, a: -5, b: 5,
                rep: { "Egon": -5 },
                r: "Egon nods slowly. He says nothing further. He will not forget it either.",
                d: ["That is infrastructure now", "Egon's inherited cable is infrastructure now, I told him as he stood in front of it. He nodded. Slowly. The handle on my office door has been a little lower since then, though I may be mistaken."]
            },
            {
                t: "'Cable? What cable?'",
                m: 5, l: 5, a: 0, b: 0,
                rep: { "Egon": -5 },
                r: "You both look at Port 12. The cable carries a hand-written label: EGON.",
                d: ["EGON", "What cable, I asked Egon. We were both looking at Port 12. He had lent it to me {since}, and there is a label on it with his name, in capitals. It turned until one could read it properly."]
            }
        ]
    },
    {
        id: "srv_marder_1",
        title: "Something Is Scratching in the Ventilation",
        text: "Above the rack, behind the ventilation panelling, something is scratching. Not electrical — claws. It moves from left to right, pauses, scratches on. The servers hum alongside as though nothing were happening.",
        opts: [
            {
                t: "Unscrew the grille and look",
                m: 25, l: -10, a: 5, b: 0,
                r: "Four screws, a cloud of dust, no animal. Only a passage leading deeper into the building, and a few tracks in the dust. You screw it shut again, a little more slowly than necessary.",
                d: ["Tracks in the dust", "There was a scratching in the ventilation above the rack, and I unscrewed the grille. No animal. A passage that leads into the building, with small tracks. One was bigger. I put all four screws back in and then a fifth."]
            },
            {
                t: "Report it to facilities management",
                m: 10, l: 0, a: 0, b: 0,
                next: "srv_marder_meldung",
                r: "Blaschke listens to the scratching down the phone. 'Marten. Or pigeon. I will come by this week and bring the trap.' He sounds almost eager.",
                d: ["Marten or pigeon", "Something is scratching in the ventilation, and I rang Mr Blaschke. He wanted to hear it. I held up the phone. 'Marten. Or pigeon.' Then for a moment all three of us were quiet."]
            },
            {
                t: "Music up and carry on working",
                m: 5, l: 10, a: -5, b: 0,
                next: "srv_marder_ignoriert",
                r: "Headphones work against claws. The animal carries on working, so do you, neither of you disturbs the other.",
                d: ["With headphones", "Something with claws is running about above the servers, from left to right. I turned the music up. After half an hour I noticed that we were in the same rhythm."]
            },
            {
                t: "One blow with the hammer against the panelling",
                req: "hammer",
                m: 5, l: 5, a: -5, b: 0,
                next: "srv_marder_ignoriert",
                r: "A solid strike on the metal, then silence. You stand the hammer down within reach. You have a language now.",
                d: ["A language", "Something was scratching in the ventilation, and I hit the panelling with the hammer. Silence. Then a single knock came back. I put the hammer within reach, and presumably so did he."]
            }
        ]
    },
    {
        id: "srv_marder_2",
        reqStory: "srv_marder_ignoriert",
        reqStoryAge: 1,
        title: "Something Is Trickling Out of the Grille",
        text: "Fine material is trickling out of the ventilation grille above the rack: dust, insulation wool, a little straw. There is a small heap on the case, tidy, almost decorative. Somebody up there is settling in.",
        opts: [
            {
                t: "Cover the rack and seal the grille",
                m: 25, l: -5, a: 5, b: 0,
                r: "Sheeting over the rack, the grille wedged with cardboard. Indignant scratching comes from above, then silence. The silence is worse.",
                d: ["Indignant scratching", "Straw is trickling out of the ventilation onto the rack, somebody is building something up there. I shut the grille with cardboard. There was scolding overhead. Then nothing at all, and I watched the cardboard the whole time."]
            },
            {
                t: "Blow it away and carry on",
                m: 5, l: 10, a: 0, b: 5,
                r: "Next time you pass, the heap is there again. Slightly bigger. With a paper clip in it that you recognise.",
                d: ["The paper clip", "There was a small heap of straw on the rack, and I blew it away. Half an hour later there was another one. There was a paper clip in it. It is mine, I always bend them like that."]
            },
            {
                t: "Put a biscuit on the rack. Diplomacy.",
                m: 5, l: 5, a: -5, b: 0,
                r: "If somebody lives up there, they should at least know that one is civilised. Next time you pass, the biscuit is gone. The heap is bigger. You have trade relations now.",
                d: ["Trade relations", "The stranger in the ventilation threw straw on the rack, and I put a biscuit out for him. The biscuit is gone. There was a screw in its place. I took it, it fits exactly."]
            }
        ]
    },
    {
        id: "srv_marder_3",
        reqStory: "srv_marder_ignoriert",
        reqStoryAge: 2,
        title: "The Extract Air Has Stopped",
        text: "The extract fan in the ventilation has stopped turning. Through the grille you can see why: nesting material is wound around the shaft, tight and expertly done. The server room smells of warm dust and a little of zoo.",
        opts: [
            {
                t: "Grille off, nest out, free the fan",
                m: 45, l: -15, a: 15, b: 5,
                r: "Gloves, ladder, half a bin bag of nesting material. The animal is not there, only its work. On the last handful you find a pen. Yours.",
                d: ["My pen", "There was a nest wound round the fan, made by whatever had been scratching in there {since}. Half a bin bag. Last of all I pulled out a pen, it was mine. It had been sharpened."]
            },
            {
                t: "Ring Blaschke, officially now",
                m: 15, l: 5, a: 5, b: 5,
                next: "srv_marder_meldung",
                r: "'NOW it is a marten,' says Blaschke. 'Earlier it would have been cheaper.' He comes anyway.",
                d: ["NOW it is a marten", "The extract fan has stopped, there is a nest in it. I rang Blaschke. 'NOW it is a marten. Earlier it would have been cheaper.' He is coming and bringing something, he did not say what."]
            },
            {
                t: "Window open, door shut, hope it moves out",
                m: 5, l: 10, a: 0, b: 5,
                r: "Fresh air for all concerned. The animal stays, the smell distributes itself more generously around the floor, and somewhere somebody sneezes pointedly. The plan has weaknesses; on the other hand it costs nothing. Not yet.",
                d: ["Somebody sneezes", "The animal from the ventilation has blocked up the fan, and I opened the window so that it moves out. It is staying. The whole floor smells of zoo. One of them sneezed loudly and looked at me as he did it, through two glass doors."]
            }
        ]
    },
    {
        id: "srv_marder_4",
        reqStory: "srv_marder_meldung",
        reqStoryAge: 1,
        reqWeekDayMin: 4,
        title: "Blaschke Brings the Trap",
        text: "Mr Blaschke from facilities management stands in the server room with a live trap and half a rusk, looking up at the ventilation grille the way an angler looks at water. 'Marten,' he says. 'You can hear it in the rhythm.'",
        opts: [
            {
                t: "Watch a professional at work",
                m: 15, l: 0, a: -10, b: 0,
                r: "Trap into the ventilation, rusk in, grille shut. 'He will go in tonight, they are curious.' On his way out Blaschke knocks twice on the panelling. Nothing knocks back.",
                d: ["You can hear it in the rhythm", "Mr Blaschke put a trap in the ventilation, with half a rusk. He looked up there like an angler. Then he knocked twice and waited. He put a finger to my lips, his, on mine."]
            },
            {
                t: "Ask whether this happens often",
                m: 10, l: 0, a: -10, b: 0,
                r: "'Third this year. They come in through the underground car park.' He says it like a weather report. You resolve to park the car somewhere else.",
                d: ["Through the car park", "This is the third marten this year, says Blaschke, they come in through the underground car park. He set the trap for ours. Afterwards I moved my car. There were already paws on the bonnet."]
            },
            {
                t: "Have the trapping explained to you",
                m: 15, l: -5, a: -10, b: 0,
                r: "Blaschke explains bait, wind direction and why the rusk is halved, in four sentences. In passing you learn more about this building than four years of intranet ever taught you. You memorise all of it. You never know who moves in next.",
                d: ["Why the rusk is halved", "Blaschke explained to me how one catches a marten, as I had called him in {since}. Bait, wind direction, and the rusk has to be half a one. A whole one looks desperate. He ate the other half himself."]
            }
        ]
    },
    {
        id: "srv_nachtjob_1",
        title: "The Night Job Is Hung",
        text: "Last night's backup sits at 61 per cent and does not move. The target directory will not disconnect, the job will not report in. A restart takes four hours — an abort means: there is no backup of this state.",
        opts: [
            {
                t: "Restart it and sit it out",
                m: 40, l: -10, a: 5, b: -5,
                r: "The job eats its way slowly through the shares. You work alongside it and check every few minutes, the way one checks on a cake.",
                d: ["Like looking in on a cake", "The backup was hung at 61 per cent, and I restarted it. Four hours. Every few minutes I looked to see if it was rising. At ninety I smelled that somebody in the kitchenette really was baking one."]
            },
            {
                t: "Crack open an energy drink and stay with it",
                rem: "energy",
                m: 20, l: -15, a: 5, b: -5,
                r: "The job runs, you run with it. From halfway on, your left eyelid shakes in time with the progress bar. The bar fills. You saw every second of it.",
                d: ["Saw every second of it", "Opened an energy drink and watched the backup run, it had got stuck in the night. My left eyelid was twitching in time with the bar. Then the bar was full. The lid went on for another two per cent."]
            },
            {
                t: "Abort it. Another one runs tonight anyway.",
                m: 5, l: 10, a: 0, b: 0,
                next: "srv_nachtjob_skip",
                r: "Job killed, console closed. A day without a backup is like a day without a network. You notice yourself that the sentence limps.",
                d: ["A day without a net", "Aborted last night's backup, at 61 per cent. There is another one tonight, after all. A day without a backup is like a day without a net, I told Kevin. He said: 'So, bad?'"]
            }
        ]
    },
    {
        id: "srv_nachtjob_2",
        char: "Gabi",
        reqStory: "srv_nachtjob_skip",
        reqStoryAge: 1,
        title: "Gabi Needs a File",
        text: "Gabi is in the doorway, for once without knocking. 'I overwrote the costing yesterday afternoon. The old version — that is in the backup, isn't it?' She looks at you the way one looks at somebody who makes backups.",
        opts: [
            {
                t: "Tell the truth",
                m: 10, l: 0, a: 5, b: 10,
                rep: { "Gabi": -5 },
                r: "Gabi says nothing for a while. 'And what do we have them for, then...' She does not finish the sentence, and you are grateful for that. On the way back to her office she takes a detour via the kitchenette. The one with the ears.",
                d: ["And what do we have them for, then", "Gabi had overwritten her costing and needed the old one, from the backup I had aborted {since}. I told her. She began a sentence and did not finish it. Then she went to the kitchenette, there were six people in there."]
            },
            {
                t: "Dig through the shadow copies",
                m: 35, l: -10, a: 5, b: -5,
                rep: { "Gabi": 5 },
                loot: "chocolate",
                r: "Previous version, 14:52. You restore it without explaining how close it was. Gabi puts a bar of chocolate on your desk without a word.",
                d: ["A previous version", "Rummaged through the shadow copies, because there is no backup of Gabi's file. Right at the bottom there was one, from the afternoon. She put chocolate on my desk. I said nothing, and to begin with I only looked at the chocolate."]
            },
            {
                t: "'As it happens I have something on a stick.'",
                rem: "usb_stick",
                m: 10, l: 0, a: -5, b: 0,
                rep: { "Gabi": 5 },
                r: "An older state, and better than none. Gabi takes the stick like a lottery win. You never see it again.",
                d: ["An older version", "Gabi was looking for her old costing, and as it happens I had something on a stick. She took it in both hands. It also has my tax return on it and a song that I sang myself. I shall never see that stick again."]
            }
        ]
    },

    /* Item discovery (v5.0), see the note in data_sidequests.js: the loot is
       in the opener so day mode can reach it, the aged part only adds
       consequence. Frau Sonntag returns from the coffee pool - the building
       remembers, but the scene stands on its own for anyone who missed her. */
    {
        id: "srv_puppe_1",
        title: "Memory Upgrade, Accounts",
        text: "The machine in Accounts is getting two sticks of memory. Routine: side panel off, earth yourself, fit them. Except that hanging inside the case, fastened to the drive cage with three cable ties, is a small cloth doll. Pinstripes drawn on with a pen, a tie knot made of thread, the face carefully embroidered. The likeness is undeniable.",
        opts: [
            {
                t: "Cut the cable ties and pocket the doll",
                m: 20, l: -5, a: -5, b: 0,
                loot: "voodoo_doll",
                next: "srv_puppe_genommen",
                r: "The memory is in within four minutes, the doll takes two. It is remarkably well made, the mouse-mat material neatly finished at the edges. Somebody in this building has time, talent and a very clear idea of the enemy.",
                d: ["A biro pinstripe", "In one of the Accounts computers hung a small doll, held up with cable ties, in a pinstripe suit. I know who that is. I took it with me. Inside my jacket it presses against my ribs, it has very pointed shoes."]
            },
            {
                t: "Fit the memory, leave the doll hanging",
                m: 15, l: -10, a: 0, b: 0,
                r: "You work around it the way an electrician works around a house spider. As you screw the panel back on you nod to it. You never know which systems are really running in here.",
                d: ["As if round a house spider", "Fitted two sticks of memory in an Accounts computer, around a cloth doll. It looks like somebody. I left it hanging and nodded to it. Once the panel was shut that seemed rude to me."]
            },
            {
                t: "Take a photograph. Just for you.",
                m: 10, l: 0, a: -10, b: 5,
                r: "You take three shots, one of them a close-up. Later at your desk you look at them again and find the pinstripes really very well caught. You will show that picture to nobody, and you will know that you have it.",
                d: ["Three exposures", "In the case of the Accounts computer hangs a cloth doll with a tie, a very good likeness. I photographed it, three times. When Dr Wichtig stood in the corridor later, he was standing exactly like that."]
            },
            {
                t: "Report the find, as the rules require",
                m: 25, l: -5, a: 5, b: 10,
                r: "You report 'an unknown object in the case of a company machine'. The follow-up question comes within the hour and wants to know whether the object depicts anybody. You write 'not clearly' and know as you send it that this is a lie.",
                d: ["Not clearly", "Reported an unknown object in a company computer, a small doll in a suit. Did it depict anybody, they wanted to know. 'Not clearly.' Now they want a picture. I am considering from which side it looks least like him."]
            }
        ]
    },
    {
        id: "srv_puppe_2",
        char: "Dr. Wichtig",
        reqStory: "srv_puppe_genommen",
        reqStoryAge: 1,
        title: "Back Trouble",
        text: "Dr Wichtig is standing in the door frame with a hand on his side. 'Tell me,' he begins, and it sounds unusually casual, 'these machines in Accounts — they are all on the same circuit, are they not?' He winces briefly. 'Since yesterday I have had a pulling in my back. I only ask.'",
        opts: [
            {
                t: "'Circuits do not cause back pain.'",
                m: 10, l: 0, a: -5, b: 0,
                r: "'So you say.' He straightens up, pauses briefly and then walks very upright down the corridor. In your bag is something roughly the size of his hand.",
                d: ["So you say", "Dr Wichtig's back hurts, and he asked about the circuits in Accounts. In my pocket was the doll I had found {since}. Circuits do not cause back pain, I said. While I said it I took my hand out of my pocket, very carefully."]
            },
            {
                t: "Offer to test the electrics through",
                m: 30, l: -10, a: 0, b: -10,
                r: "You spend two hours measuring sockets with nothing wrong with them and put a report on his desk. He studies it for a long time and looks noticeably relieved afterwards. His back, he says, is already better too.",
                d: ["Two hours of sockets", "Measured every socket in Accounts for the sake of Dr Wichtig's back. Nothing. He read the report twice and straightened up. In the meantime I have laid the doll on a cushion."]
            },
            {
                t: "'Perhaps the office chair. They are all from 2011.'",
                m: 10, l: 0, a: -5, b: -5,
                rep: { "Dr. Wichtig": 5 },
                r: "He takes up the thought at once, as though he had been waiting for an explanation with no needle in it. In the afternoon a request goes to Purchasing: ergonomic seating, priority high. Half the floor will thank you without ever finding out what for.",
                d: ["From 2011", "Dr Wichtig has a pulling in his back, and I blamed it on the chairs. I had the little doll in my jacket, it was lying a bit twisted. He is ordering new chairs for everybody. I bent it straight, and just then he said 'ah'."]
            }
        ]
    },

/* -------------------------------------------------------------------------
   Bossfight aftermaths (v5.1). Until now not one of the thirty fights had a
   consequence: yesterday's server fire had never happened by this morning.
   data_bossfights sets the flags, the next morning lives here. reqStoryAge: 1
   makes them arrive a day later, so they never fire in day mode - which is
   correct, because there is no yesterday there.
   ------------------------------------------------------------------------- */
{
    id: "srv_nach_brand",
    reqStory: "path_boss_fire_geloescht",
    reqStoryAge: 1,
    title: "The Smell Stays",
    text: "The server room still smells of the capacitor, and it will go on doing so for a week. On the empty space in the rack the soot clings in a neat rectangle. Egon stands beside it with a form: fire detector inspection record, triggered the previous day, cause to be stated.",
    opts: [
        { t: "Enter the cause: component failure", m: 10, l: -5, a: 0, b: -5,
          r: "You enter it correctly. Egon reads along, nods and fills in a second field underneath whose existence is news to you. The record goes to the insurers, and in it you are only a name on a line.",
          d: ["A clean rectangle", "The server room still smells of the fire, and Egon came with the inspection report. 'Component failure,' I entered. He folded out one more box at the bottom. It says: 'Did you see it coming? yes / no / perhaps'."] },
        { t: "Let him fill the form in", m: 5, l: 10, a: 0, b: 0,
          r: "Egon fills it in, in block capitals, and enters 'metal fatigue' as the cause. As he signs he says he has written that three times already, always for the same rack.",
          d: ["For the fourth time", "Egon filled in the report on the capacitor that had burned {since}. In block letters: 'metal fatigue'. He has written that three times already, always for this rack. He did not even have to look up the date, only change it."] },
        { t: "Look into why the capacitor burst", m: 25, l: -10, a: 5, b: 5,
          r: "The power supply is from 2009 and has three identical siblings in the same rack. You write the serial numbers down. It is the kind of note you find again in six months and are glad of.",
          d: ["Three siblings", "Looked into why it burned. The power supply is from 2009, and three just like it are still in the same rack. I wrote the numbers on a note. I stuck the note on the fourth, it was warm."] }
    ]
},
{
    id: "srv_nach_kois",
    reqStory: "path_boss_kois",
    reqStoryAge: 1,
    title: "The Koi in the Meeting Room",
    text: "The koi have been swimming in a water butt in meeting room Creative 2 since yesterday. The boss has looked in on them twice and asked after you once. The aquarium in the office is empty, the crack across the front pane taped over, and nobody knows who is putting the fish back.",
    opts: [
        { t: "Ring the specialist firm and get an appointment", m: 20, l: -5, a: 0, b: -5,
          r: "The specialist firm is coming in two weeks and wants photographs first. The boss finds two weeks long. The koi evidently find it all right; they eat more than they used to.",
          d: ["Photographs first", "The boss's koi are swimming in a water butt in the meeting room. The specialist firm is coming in two weeks and wants photos. I spent half an hour trying to get them to look this way. One of them has a good profile."] },
        { t: "Do nothing. They are fish, not servers.", m: 5, l: 10, a: 5, b: 5,
          r: "You do nothing, and nothing happens either. After four days the water butt is still standing there, and somebody has stuck a note beside it: 'Please do not feed, it is in hand.' It is not in hand.",
          d: ["Please do not feed", "In Creative 2 stands the water butt with the koi that had to move {since}. I did nothing. Later there was a note on it: 'it is in hand'. I do not know the handwriting. There is a blanket over it already, too."] },
        { t: "Ask Gabi who in the building keeps fish", m: 15, l: -5, a: -5, b: 0,
          rep: { "Gabi": 5 },
          r: "Gabi knows somebody in Accounts with a pond. In the afternoon two people are standing in the meeting room with buckets, and by the evening the water butt is empty. The boss learns of it from an all-staff email that Gabi wrote.",
          d: ["Two people with buckets", "Gabi knows somebody with a pond, and that is where the koi are now. Two people, four buckets. The boss learned of it from her all-staff email. He replied to all, just one word, it was the name of one of the fish."] }
    ]
},
{
    id: "srv_nach_lte",
    reqStory: "path_boss_lte",
    reqStoryAge: 1,
    title: "The Bill for the Emergency",
    text: "The LTE router kept the building online for a day. Now the usage summary has arrived: a quarter's data volume in one afternoon. Ms Elster has printed it out and attached a yellow sticky note with nothing on it but a question mark.",
    opts: [
        { t: "Lay the outage beside it and submit both together", m: 20, l: -5, a: 0, b: -5,
          rep: { "Frau Elster": 5 },
          r: "You lay the downtime beside it, in hours and in salaries. Ms Elster checks the arithmetic, crosses the question mark out and writes 'comprehensible' above it. The note stays stuck to the invoice, and that is as it should be.",
          d: ["Comprehensible", "Ms Elster put the bill for the LTE router in front of me, with a question mark. A quarter's worth of data in one afternoon. I laid the outage beside it, in salaries. She crossed out the question mark, with a ruler."] },
        { t: "Leave the invoice lying for now", m: 5, l: 10, a: 5, b: 5,
          r: "You put it in the pile. On Friday it is on top, with a second note over it bearing two question marks.",
          d: ["Two question marks", "The data bill for that afternoon with the LTE router was on my desk, with a question mark. I put it in the pile, near the bottom. When I came back from getting coffee it was on top. There are two of them now."] },
        { t: "Ask Egon how long the fibre will take", m: 15, l: -5, a: -5, b: 0,
          r: "Egon says: 'Three weeks, if they want to.' Asked whether they want to, he says nothing and goes back to the digger. It is still standing in the yard, with tape around it.",
          d: ["If they want to", "Asked Egon when we will have fibre again, the LTE router is expensive. 'Three weeks, if they want to.' Do they want to? He went back to the digger, it is still in the yard. He got in and wound the window up."] }
    ]
},
{
    id: "srv_nach_rollback",
    reqStory: "path_boss_rollback",
    reqStoryAge: 1,
    title: "Kevin Has Not Slept",
    text: "Kevin is at the machine before you, which has never happened before. He has spent the night writing down every step that led to the deletion script. It comes to four pages. On the last one is what he intends to do differently next time.",
    opts: [
        { t: "Go through the four pages", m: 25, l: -10, a: -5, b: 0,
          rep: { "Kevin": 10 },
          r: "You go through it together. In two places he is wrong, in one he has found something you had not seen yourself. He prints it out afterwards and hangs it above his desk, where it stays.",
          d: ["Four pages from Kevin", "Kevin spent the whole night writing down how the deletion script came about. We went through it. Twice he is wrong, and once he saw something that I had not seen. The pages hang over his desk now, with four drawing pins a sheet."] },
        { t: "Tell him the matter is closed", m: 5, l: 5, a: 0, b: 0,
          r: "'It is closed.' He nods and folds the four pages up. Later you see them lying in the bin, and it sits worse with you than it should.",
          d: ["Folded up", "Kevin was here before me, with four pages about the mistake he had made {since}. It is closed, I said. He nodded and folded the pages. Later they were in the bin. I took them out and did not know where to put them."] },
        { t: "Turn the pages into a guide for the team", m: 30, l: -10, a: 0, b: 10,
          rep: { "Kevin": 5 },
          r: "You make a guide out of it, two pages, with Kevin's name at the top. It hangs in the server room for three days until somebody takes it away. Six months later it turns up in an onboarding folder, without the name.",
          d: ["With Kevin's name at the top", "Turned Kevin's four pages into a guide, two pages, his name is at the top. It hangs in the server room. He has been in four times today to fetch something and came out without it every time."] }
    ]
},
{
    id: "srv_nach_wipe",
    reqStory: "path_boss_wipe",
    reqStoryAge: 1,
    title: "What the Logs Still Know",
    text: "The officers left without a result. In the morning it occurs to you what you did not think of yesterday: the mining machine is clean, but the router goes on logging, and has for years, into a directory that nobody has ever tidied.",
    opts: [
        { t: "Check the logs and keep them", m: 25, l: -10, a: 5, b: 0,
          r: "You go through them. It is all in there: times, data volumes, destinations. You put them somewhere only you know about. It is not a nice decision, and it is a decision.",
          d: ["A place only I know", "The router recorded everything, even the mining that the officers had not found {since}. I read the logs and hid them. The place I memorised. What I wrote down is that I have memorised it."] },
        { t: "Delete the logs as well", m: 15, l: -5, a: 5, b: -10,
          r: "Four years of traffic data are gone in eleven seconds. The router starts logging from scratch again, and from now on you are the one with something to hide.",
          d: ["Eleven seconds", "Deleted four years of logs from the router, so that nobody can see what was on the mining computer. Eleven seconds. The first new entry reads: 'Log deleted', with the time. My name is next to it."] },
        { t: "Tell Kevin what still exists", m: 15, l: -5, a: -5, b: 0,
          rep: { "Kevin": 5 },
          r: "Kevin goes very quiet and asks whether that is bad. You say it is not bad as long as nobody goes looking for it. He nods and never mines again. Not here, at any rate.",
          d: ["He asks if that is bad", "Told Kevin that the router still knows everything he mined. He went very quiet. Not bad as long as nobody looks, I said. He now says hello to the router when he walks past."] }
    ]
},
{
    id: "srv_nach_influencer",
    reqStory: "path_boss_influencer",
    reqStoryAge: 1,
    title: "The Video Is Online",
    text: "The video has two hundred thousand views overnight. You can see a man hanging from a rack by cable ties, and at the edge of the frame, for two seconds, you. The title reads: 'IT bloke loses it'. You are being discussed in the comments, and the majority is on your side.",
    opts: [
        { t: "Read the comments", m: 20, l: 5, a: -10, b: 0,
          r: "For twenty minutes you read comments from strangers who understand your profession. One writes that he went through the same thing, with an intern and an emergency stop button. It is the best working moment of the week and does not take place at work.",
          d: ["Twenty minutes of strangers", "The video of the man on the rack has two hundred thousand views, and two seconds of it are me. 'IT bloke loses it'. I read the comments. One had been through the same, with an intern. I gave him a heart and took it back at once."] },
        { t: "Ask Chantal whether the firm has to respond", m: 15, l: -5, a: 5, b: 5,
          r: "Chantal saw it long ago and already has a draft: 'We distance ourselves from the circumstances.' Asked which circumstances are meant, she says that is precisely the point.",
          d: ["From the circumstances", "Chantal already has a statement, on the video of me that has been going round {since}: 'We distance ourselves from the circumstances.' Which ones? That was the point. The draft said 'from Mr M.' at first, she has only greyed that out."] },
        { t: "Ignore it and work", m: 5, l: -5, a: 0, b: 0,
          r: "You work. In the afternoon the boss comes by, says nothing about the video and asks about something else. On his way out he turns round: 'Well done, by the way.' Then he is gone before you can answer.",
          d: ["Well done, by the way", "Everybody has seen the video of the man hanging from my rack by cable ties. I worked. In the afternoon the boss came, talked about the printer and turned round in the doorway. 'Well done, by the way.' I do not know if he meant the printer."] }
    ]
},

/* -------------------------------------------------------------------------
   Two more aftermaths (v5.1, wave 2). The phishing call becomes a three-part
   story because it is worth telling to the end: the call, the pattern, the
   answer. It carries a compendium entry, which only works because the whole
   chain hangs off a single fight - citing several different bossfights would
   make an entry practically unreachable (a specific fight comes up in about
   10% of weeks).
   ------------------------------------------------------------------------- */
{
    id: "srv_nach_update",
    reqStory: "path_boss_update_gestoppt",
    reqStoryAge: 1,
    title: "Why It Came Back",
    text: "The distribution server rolled the update out again by itself, and since yesterday you have not known why. Today you find it: a retry rule, created three years ago, that automatically reattempts failed distributions. A rollback counts as a failure to it.",
    opts: [
        { t: "Switch the rule off and document it", m: 25, l: -10, a: 0, b: -5,
          r: "You switch it off and write two sentences about it into the filing, with a date. It is a small change that stops somebody spending three days looking for the same thing one day. Probably you yourself.",
          d: ["Two sentences and a date", "Found out why the update had come back by itself {since}: a rule, three years old. I switched it off and wrote two sentences about it. The rule is mine. There had been no sentence with it."] },
        { t: "Keep the rule, but exclude rollbacks", m: 35, l: -15, a: 5, b: 5,
          r: "You take rollbacks out of the retry without losing the rule. It takes longer and is the better solution, because the rule makes sense for everything else. Nobody will ever notice.",
          d: ["Except for rollbacks", "The update kept coming back because a rule wanted it to. I taught it an exception, that took longer but it is cleaner. Then I tested it. It obeyed. I said 'well done', and Kevin said 'thanks'."] },
        { t: "Leave it, you know about it now", m: 5, l: 10, a: 10, b: 5,
          r: "You do not touch it. At the next failed update you will remember it, and at the one after that perhaps not. Nothing is written in the filing, and in a head that sort of thing does not last six months.",
          d: ["I know now, after all", "I know why the update comes back by itself, it is a retry rule. I left it as it is. One only has to think of it. I tied a knot in my shoelace, and there was one there already."] }
    ]
},
{
    id: "srv_nach_anruf",
    reqStory: "path_boss_anruf_geprueft",
    reqStoryAge: 1,
    title: "She Kept Ringing",
    text: "Gabi mentions in passing that a very friendly woman from head office rang yesterday and asked for IT's extension number. On further questioning it emerges: she reached at least four people in the building. Two of them answered her, one of them told her something.",
    opts: [
        { t: "Write down who she rang", m: 25, l: -10, a: 0, b: 0,
          next: "path_boss_anruf_liste",
          rep: { "Gabi": 5 },
          r: "Gabi goes through the list with you, from memory, in the right order. Four names, three departments, one pattern: she worked her way up from the bottom and on each call knew a little more than on the one before.",
          d: ["Four names", "The friendly woman from head office had rung four people in the building {since}. Gabi knows them all, in the right order. Gate, Stores, Sales, me. She could even do the laugh."] },
        { t: "Write a warning to everyone", m: 20, l: -5, a: 5, b: 5,
          r: "You write an all-staff email: calls from head office, call back via the internal list, no access details over the phone. It is read by the people who know already. It is in the inbox, though, and one can refer back to that later.",
          d: ["A warning to everyone", "Wrote an all-staff email that one does not give out passwords on the phone, not even to the nice woman from head office. Holger replied to ask if the password from last time is still valid. He had put it in."] },
        { t: "Let the matter rest", m: 5, l: 10, a: 10, b: 0,
          r: "You let it be. She got nothing, and a fuss only produces questions. Two weeks later somebody from Sales asks whether one may give a woman from head office remote access. Fortunately he asks first.",
          d: ["Fortunately he asks first", "Gabi told me about the woman who is phoning her way through the building, and I let it be. A little later somebody from Sales asked if he may give her remote access. She had asked so nicely after his dog."] }
    ]
},
{
    id: "srv_nach_anruf_2",
    reqStory: "path_boss_anruf_liste",
    reqStoryAge: 1,
    title: "From the Bottom Upwards",
    text: "The four names make a pattern. At the gate she asked about opening hours, in Stores about the caretaker's name, in Sales about the structure of IT. Every single call was harmless. Together they make a map of the building, and the last call went to you.",
    opts: [
        { t: "Give the reconstruction to Ms Elster", m: 30, l: -10, a: 0, b: 5,
          rep: { "Frau Elster": 10 },
          r: "Ms Elster reads the two pages twice and then puts them in a folder, which she labels. 'This ought to be reported,' she says, and not to the boss. Two weeks later a training session appears in the calendar that everybody has to attend.",
          d: ["This ought to be reported", "Gave Ms Elster my two pages about the friendly caller. She read them twice and put them in a folder. 'This ought to be reported.' On the folder she wrote a single letter in red. She did not say what it stands for."] },
        { t: "Hang it on the wall in the server room", m: 15, l: -10, a: -5, b: 0,
          r: "You hang the reconstruction up beside the racks, where nobody but you reads it. For you that is enough: on the next friendly call you will know which question will be the third, and you will ask it first.",
          d: ["Beside the racks", "The woman on the phone had asked her way from the gate up to me {since}, and I drew it, with arrows. It hangs in the server room. The last arrow ends at me. I made it a little thicker."] },
        { t: "Leave it there, she will not come back", m: 5, l: 10, a: 5, b: 0,
          r: "You put the notes away. She will not come back, at any rate not on this number. Whether she tries it on at another firm you will never learn, and that is the kind of question that comes back at night.",
          d: ["Not on this number", "Put away my notes on the caller. Four conversations, and with those she knows the building better than Purchasing does. She does not ring any more. Just now the phone went, and somebody laughed, but it was Gabi."] }
    ]
},
/* The orgone strand (6.3): the fruit bowl is empty, Purchasing has put the
   fruit on an orgone tray. Not the fruit BASKET of sq_obstkorb_*.
   orgone_tray -> hotline, barcodes; orgone_ordered -> parcel a night later;
   orgone_kept / _desk / _invoice -> purchasing / aura / invoice + board;
   orgone_mocked -> callback. */
{
    id: "srv_orgone_purchasing",
    title: "Delivery on Hold",
    reqStory: "orgone_kept",
    text: "The power supplies for the new switch are missing. According to the system they have been sitting in Purchasing for days, but they have not been released. You ring. Mr Tinfoil whispers: 'Mr Miller? The boxes have barcodes. You know what that means. I cannot release them like that, not in good conscience.'",
    opts: [
        {
            t: "Read him the declaration of conformity",
            m: 20, l: -5, a: 15, b: 0,
            r: "You read him the CE marking, the test number and the manufacturer's address. He listens patiently. 'A manufacturer would write that too.'",
            d: ["He would write that too", "Mr Tinfoil will not release my power supplies, the boxes have barcodes. I read him the whole declaration of conformity, address and all. 'A manufacturer would write that too.' Then he asked how my voice stays so calm."]
        },
        {
            t: "Lay the power supplies on the orgone accumulator",
            req: "orgone_accumulator",
            m: 15, l: -5, a: -10, b: -5,
            r: "In Purchasing you lay the power supplies on the tray, one after another, and ring him. A long silence. Then, whispered: 'Released. At last someone who takes precautions.'",
            d: ["Released", "Laid power supplies on a tray that collects rays, one by one, so that Mr Tinfoil releases them. It was me who had left him alone with that thing {since}. A long silence. 'At last someone who takes precautions.' My hand is tingling, I must have been lying on it."]
        },
        {
            t: "Fetch the power supplies from Purchasing without a release",
            m: 10, l: 0, a: -5, b: 10,
            r: "You hang up and fetch them from Purchasing yourself. Shortly afterwards a mail reports an 'unauthorised radiation leak in Purchasing', copied to Dr Wichtig.",
            d: ["Radiation leak", "Fetched the power supplies from Purchasing myself, Mr Tinfoil had misgivings about the barcodes. Now there is an email about an 'unauthorised radiation leak', Dr Wichtig is in copy. He asked if it burns on the skin."]
        }
    ]
},
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "srv_satz_2a",
        title: "Not for Miller",
        reqStory: "path_satz_eigen",
        due: true,
        text: "In front of rack 2 stands a wooden crate, waist-high, that was not there on your last visit. A drag mark leads from the basement stairs to your feet. On top is a note in Egon's block capitals: 'NOT FOR MILLER.' Through the slats you can see something white. It has a nose.",
        opts: [
            {
                t: "Use it as a step to reach the top rack unit",
                m: 10, l: -5, a: 0, b: 0,
                r: "With the crate under your feet you finally reach the top shelf, which nobody has been able to reach since the ladder moved out. You push home the patch cable that has been wobbling up there for months. Beneath you something crunches once, softly and for good. Two shoe prints stay on the lid, right under the word 'FRAGILE'.",
                d: ["Two shoe prints", "Stood on a crate that, according to Egon's note, is not for me, and finally pushed home the patch cable at the very top. What is in it, I do not know. It crunched once beneath me. My soles are on the lid now."]
            },
            {
                t: "Prise the crate open",
                loot: "bubble_wrap",
                m: 10, l: 5, a: -15, b: 10,
                r: "Two slats give way. Under three layers of bubble wrap stands Dr Wichtig in marble, life-size down to the chest, his gaze on the future and a price tag on the plinth. You keep the bubble wrap. The slats you nail back on with the handle of the screwdriver; one sits crooked. Through the gap he is looking at you now, wherever you stand.",
                d: ["The boss in marble", "In the server room stood a crate with Egon's note 'Not for Miller'. I prised it open. Inside is a bust of Dr Wichtig, white, with a price tag. I nailed one slat back on crooked. Through the gap you can see an eye."]
            },
            {
                t: "Carry the crate up to Dr Wichtig",
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: -10, a: 10, b: -5,
                r: "The lift will only take the crate on its end. Dr Wichtig opens the door himself, looks first at the crate, then at you, then down the corridor. 'That was to stay downstairs. Until the unveiling.' He thinks. 'You have not looked inside,' he establishes. You carry it back down, and he holds the door for you.",
                d: ["Up and back down", "Carried the crate from the server room up to Dr Wichtig, because it said 'Not for Miller' on it. It was meant to stay downstairs until the unveiling. I carried it back down. He held the door for me and asked whether it was heavy."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "srv_schatten_2a",
        title: "Two Hundred and Eleven Little Flags",
        reqStory: "path_schatten_lehrling",
        due: true,
        text: "In the server room a little white flag hangs from every cable. Block capitals, both sides, with port and far end. Millar has been here. You check three of them, then ten. They are all correct. On the cable you have called 'the grey one' for years it says where it leads. You never knew. On rack 1 lies a label printer, still warm, and beside it a note: 'You are welcome. M.'",
        opts: [
            {
                t: "Leave the flags where they are",
                m: 5, l: 10, a: -10, b: 10,
                r: "You work in a server room in which things can be found. It is restful and a little humiliating. Later Millar's interim report goes to the management, one line of it copied to you: 'Infrastructure now fully documented. Handover to third parties possible at any time.'",
                d: ["Handover possible at any time", "Millar has labelled every cable in the server room, and every flag is correct. I left them where they are. The grey one leads to the printer in Sales; I know that now. His report says a handover to third parties is possible at any time."]
            },
            {
                t: "Snip all the flags off again",
                m: 20, l: -10, a: 0, b: 0,
                r: "Two hundred and eleven little flags. You snip each one off and collect them in a bucket. Afterwards the room looks like yours again. At the next cable you go looking for, you stand in front of rack 3 for a long time. Then you take a single flag out of the bucket, look round and hang it back.",
                d: ["A bucketful", "Millar labelled every cable in the server room. I snipped all the flags off again, two hundred and eleven, into a bucket. Then I went looking for the cable to the printer and could not find it. One single flag is hanging there again. I looked round as I did it."]
            },
            {
                t: "Swap two of the flags",
                rep: { "Markus": -5 },
                m: 5, l: 5, a: -5, b: -10,
                r: "Port 14 and port 41, it takes no more than that. When Millar shows the boss round the room and pulls a cable to prove his point, the printer in Sales goes off. You can hear Markus all the way down in the basement. Dr Wichtig looks first at Millar, then at you. You shrug, as only a man can who has all of this in his head.",
                d: ["Port 14 and port 41", "Millar labelled the whole server room, correctly. I swapped two flags. At the demonstration for the boss he pulled a cable, and Markus's printer went off. I shrugged. Which two they were, I am no longer quite sure myself."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "kapsel" (no best answer, lint-data 12g)
    {
        id: "srv_kapsel_1",
        title: "The Time Capsule",
        text: "Behind the blanking plate at the very bottom of rack 3 sits a biscuit tin. The lid is soldered shut all round. On it, in marker pen: 'Time capsule of the Computing Department. Not to be opened until the paperless office has arrived.' Underneath are four signatures. One of them is Egon's, with the hook on the g that he still makes today. Out in the corridor the printer is drawing in paper. It does not sound as if the time had come.",
        opts: [
            {
                t: "Tuck a note of your own under the band and push it back",
                next: "path_kapsel_dazu",
                m: 5, l: -5, a: -5, b: 0,
                r: "Opening it is out of the question; the condition has not been met. On the back of a delivery note you write: 'As of today: it has not arrived. The printer lives. M.' You tuck the note under the rubber band and push the tin back behind the plate. You tighten the four screws harder than they were.",
                d: ["As of today", "In the rack sits a time capsule of the Computing Department, to be opened when the paperless office has arrived. I left it shut and tucked a note in with it: it has not arrived, the printer lives. Then I screwed the plate back on, tighter than before."]
            },
            {
                t: "Prise the tin open",
                next: "path_kapsel_offen",
                m: 10, l: 5, a: -10, b: 0,
                r: "The solder gives like old chewing gum. On top lies a photograph: four people in tank tops in front of a beige cabinet, one of them Egon with hair. Under it a floppy disk, a five-mark coin 'for the first coffee in the paperless office' and four sealed envelopes. One of them says: 'To me. Not to you lot. E.'",
                d: ["Egon with hair", "Behind a plate in the rack sat a soldered biscuit tin, the time capsule of the Computing Department. I prised it open. A photograph, a floppy disk, a five-mark coin and four envelopes. In the photograph Egon has hair. One of the envelopes he addressed to himself."]
            },
            {
                t: "Take it unopened to Dr Wichtig",
                next: "path_kapsel_chef",
                m: 10, l: 0, a: 5, b: -5,
                r: "Dr Wichtig holds the tin to his ear and shakes it. 'Miller, this is corporate culture you can touch.' He wants to open it ceremonially, in the foyer, before the staff and a photographer from the local paper. 'You will stand beside me. In case there is something technical in it.' He is already practising the face one lifts a lid with.",
                d: ["Culture you can touch", "In the rack lay a soldered biscuit tin, the time capsule of the Computing Department. I took it unopened to the boss. He wants to open it in the foyer, ceremonially, with a photographer. I am to stand beside him in case there is something technical in it. He did not hand the tin back."]
            }
        ]
    },
    {
        id: "srv_kapsel_2c",
        char: "Egon",
        title: "The Second Tin",
        reqStory: "path_kapsel_dazu",
        due: true,
        text: "The plate in rack 3 sits crooked. Somebody has been at the tin. Your note is still tucked under the rubber band, but beneath it there is now something in pencil, in a hand with a hook on the g: 'We know. Hence the tin.' Behind you Egon clears his throat. He is holding a second biscuit tin in his arm, a bigger one, and a soldering iron that is already warm. 'For the ones after us,' he says. 'What are you putting in?'",
        opts: [
            {
                t: "'A note. You write it.'",
                rep: { "Egon": 5 },
                m: 10, l: 0, a: -10, b: 0,
                r: "Egon writes for a long time, his tongue in the corner of his mouth, covering the sheet with his forearm. When he has finished, you may sign it but not read it. Your signature now stands under a text you do not know, in a tin nobody will open. Egon solders. 'Nothing bad in it,' he says. 'Only the truth.'",
                d: ["Only the truth", "Egon wants to put a second time capsule in the rack. He wrote the note for it himself and covered it with his arm. I was allowed to sign but not to read. There is nothing bad in it, he says, only the truth. Then he soldered it shut."]
            },
            {
                t: "'Nothing. One is enough.'",
                rep: { "Egon": -2 },
                m: 10, l: -10, a: 0, b: 0,
                r: "Egon looks at the tin, then at you. 'One is enough,' he repeats. He pulls the plug of the soldering iron and winds up the lead, very neatly. Into the free slot you fit the switch that has been lying on the floor for weeks. On his way out Egon puts the empty tin on your desk. There are still two biscuits in it.",
                d: ["Two biscuits", "Egon wanted to put a second time capsule in the rack. One is enough, I said, and into the free slot I fitted the switch that had been lying on the floor for weeks. Egon packed up the soldering iron and left me the empty tin. There were still two biscuits in it."]
            },
            {
                t: "Put in the stick with the emergency documentation",
                rem: "usb_stick",
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0,
                r: "'Everything is on there,' you say. 'How the place really runs.' Egon weighs the stick in his hand like a screw with the wrong thread. 'And what are they going to read that on?' You have no answer. He puts it in all the same, wrapped in a cloth handkerchief, and solders the lid. On it he writes: 'Not to be opened until the printer works.'",
                d: ["Until the printer works", "Egon stood in the server room with a second biscuit tin, for the ones after us. I put in the stick with the emergency documentation. What they are supposed to read it on, he wanted to know. He wrapped it in a handkerchief and soldered the tin shut. There is a new condition on the lid."]
            }
        ]
    },
    // end of story "kapsel"
    // story of 8.2 "chor" (no best answer, lint-data 12g)
    {
        id: "srv_chor_1",
        title: "The Rehearsal",
        text: "In the server room nine people stand in a semicircle, with folders. Accounts, Sales, two from Purchasing. Ms Sonntag strikes a tuning fork against the rack and holds it to her ear. 'The company choir,' she whispers, as if that settled everything. 'It is always eighteen degrees in here, and nobody hears us. We are rehearsing for the party. It is meant to be a surprise.' At the back, half hidden by rack 4, stands Egon, not looking at you.",
        opts: [
            {
                t: "'You are short of a bass.'",
                next: "path_chor_bass",
                m: 20, l: 10, a: -10, b: 0,
                r: "You take your place beside Egon. He shifts half a step; more agreement than that you will not get from him. Ms Sonntag raises her hand, and between the fans something arises that, with goodwill, can be called 'Die Gedanken sind frei'. The servers hum the low D along with it. It is the first time in months that anything in this room has been in tune.",
                d: ["The low D", "The company choir rehearses in secret in the server room, on account of the eighteen degrees. I stood beside Egon as a bass. He shifted half a step. We sang 'Die Gedanken sind frei', and the servers held the low D."]
            },
            {
                t: "Ask them to leave",
                next: "path_chor_raus",
                rep: { "Egon": -2 },
                m: 5, l: -5, a: 5, b: -5,
                r: "You say 'fire safety' and 'humidity' and even mean it. Nine people shut their folders. Ms Sonntag pockets the tuning fork like a confiscated knife. Egon is the last to go and switches off the light although you are still inside. Through the door you hear them humming on in the corridor, a little too high.",
                d: ["Fire safety", "In the server room stood the company choir, rehearsing, nine people with folders. I asked them to leave, on account of fire safety and humidity. Egon was the last to go and switched off the light. I was still inside. In the corridor they hummed on."]
            },
            {
                t: "'The room costs money.'",
                next: "path_chor_miete",
                m: 5, l: -5, a: -5, b: 0,
                r: "Ms Sonntag nods as if she had been waiting for that. In Accounts they know about such things. You agree on payment in kind: the choir will record the new hold music for the hotline. In return they go on rehearsing, twice a week. You sign a sheet headed 'Licence to Occupy'. Egon reads it over your shoulder and says nothing about it.",
                d: ["Licence to Occupy", "The company choir rehearses in the server room. I asked for rent, and Ms Sonntag nodded. In return they are recording the new hold music. I signed a licence to occupy that she already had with her, with my name printed on it."]
            }
        ]
    },
    {
        id: "srv_chor_2c",
        title: "Sixty-Eight Per Cent",
        reqStory: "path_chor_miete",
        due: true,
        text: "On rack 2 a sensor is blinking that you had taken for dead. The display says 'HUMIDITY 68% - WARNING'. A drop is running down the cold rear wall. Nine people have rehearsed in here today, twice a week is the plan, and the air conditioning cannot get rid of the breath even now. On the music stand in front of rack 4 lies the score of the new hold music. It has turned out beautifully. It even has a canon in it.",
        opts: [
            {
                t: "Leave the door open during rehearsals",
                m: 2, l: 5, a: -15, b: 5,
                r: "With the door open the humidity drops, and the canon drifts through the basement as far as the stairwell. At the next rehearsal people are sitting on the steps, listening, with coffee. Dr Wichtig joins them, stops, shuts his eyes. Then he asks you quietly since when the server room has actually been standing open and who in this building has a key.",
                d: ["An audience on the stairs", "The choir is breathing my server room damp, 68 per cent. I now leave the door open during rehearsals. People sat on the basement stairs and listened. The boss too, with his eyes shut. Afterwards he asked who has a key."]
            },
            {
                t: "Terminate the licence to occupy",
                m: 5, l: -5, a: 5, b: -5,
                r: "You lay the sheet on the music stand, crossed out. At the next rehearsal nine people stand in front of a locked door. They sing the canon to the end in the corridor before they go. Ms Sonntag withdraws the hold music. The hotline goes on playing the piece that has been sticking at second forty for years. The sensor is back on green.",
                d: ["Second forty", "On account of the humidity in the server room I gave the choir notice. They stood at the door and sang the canon to the end in the corridor. I am not getting the new hold music. The old one still sticks at second forty. The sensor is green."]
            },
            {
                t: "Set up a dehumidifier",
rep: { "Egon": 5 },
                m: 20, l: -10, a: 0, b: 0,
                r: "Egon has one in the basement, 'from the water damage that time'. The thing is as loud as two servers and fills a bucket per rehearsal. The choir now sings against it and has improved as a result, above all in the forte. The bucket is emptied by you. That is not in the licence to occupy, but it has turned out that way.",
                d: ["One bucket per rehearsal", "The choir makes the server room damp. Egon lent me his dehumidifier from the water damage. The thing is so loud that they have to sing against it. In the forte they are good now. After every rehearsal I carry a bucket of water to the sink."]
            }
        ]
    },
    // end of story "chor"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "srv_mutter_2d",
        char: "Kevin",
        title: "Knit Two, Purl Two",
        reqStory: "path_mutter_kevin",
        due: true,
        text: "Kevin is sitting on the floor of the server room in front of rack 2, the diagnostic laptop on his knees. On the screen is an old lady in reading glasses, very close and from below. 'Now the left needle through the loop, Kevin. Do not tug.' Kevin is knitting. It is something grey made of patch cable, twenty centimetres long already. 'She is teaching me,' he whispers. 'And she wanted to know whether I can do her Wi-Fi. I gave her ours.'",
        opts: [
            {
                t: "Take the laptop away from Kevin",
                rep: { "Kevin": -5 },
                m: 5, l: -5, a: 0, b: -5,
                r: "'The device is needed.' Kevin says 'Bye, Mrs Wichtig' into the camera, and she waves until you shut the lid. He winds up his knitting carefully and puts it in his rucksack. After that he works without having to be asked, and does not speak to you. He has never got so much done in one day.",
                d: ["Bye, Mrs Wichtig", "Kevin was sitting in the server room being taught to knit by the boss's mother over video, with patch cable. I took the laptop away from him. She waved until the lid was shut. Since then he has been working and not speaking to me."]
            },
            {
                t: "Sit down with them",
                m: 20, l: 5, a: -20, b: 5,
                r: "You sit down on the floor beside Kevin. Mrs Wichtig eyes you over her glasses. 'You are the one who passed me on.' She lets you cast on all the same, knit two, purl two, with a patch cable in yellow. After twenty minutes you have eight stitches and a cramp in your thumb. Kevin has half a scarf. 'The lad can do it,' she says. She does not mean you.",
                d: ["Eight stitches", "Kevin is learning to knit in the server room, over video, from the boss's mother. I sat down with them and was given a yellow patch cable. After twenty minutes I had eight stitches and a cramp. Kevin has half a scarf. 'The lad can do it,' she said."]
            },
            {
                t: "Change the Wi-Fi password",
                m: 15, l: -15, a: 5, b: -5,
                r: "You change it while the two of them go on knitting. All over the building the phones drop off the network. Your phone rings fourteen times, and the fifteenth time it is Mrs Wichtig herself, from Kevin's screen, with a raised forefinger. 'Young man. Kevin gave me that in confidence.' You spell out the new one for her. She writes it down, repeats every letter and by halfway has got one wrong again.",
                d: ["In confidence", "Kevin gave the boss's mother our Wi-Fi password while she was teaching him to knit over video. I changed it. Fourteen calls from the building, the fifteenth from her. I spelt out the new one for her. At the third letter I had to start again."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "srv_tipp_2a",
        title: "Disk 3",
        reqStory: "path_tipp_nie",
        due: true,
        text: "On rack 2 something is lit that was not lit earlier. Disk 3, yellow. The display says 'DISK 3: PREDICTIVE FAILURE'. Not broken yet, but soon. If you swap it now, the server is down for ten minutes, and ten minutes are an outage. Markus's envelope now holds over a hundred euros, and fourteen people are waiting for exactly that. If you do not swap it, it keeps running. Perhaps until the evening.",
        opts: [
            {
                t: "Wait until clocking-off",
                m: 5, l: 10, a: -10, b: 10,
                r: "You tell nobody. You merely put a chair in front of rack 2 and watch the yellow LED like a pan that must not boil over. It holds. Markus comes by, 'just to have a look', then Chantal, then somebody from Purchasing with a coffee for you, which you do not accept. You will swap the disk tonight, when nobody is watching. Until then you breathe shallowly.",
                d: ["A chair in front of rack 2", "I bet that the server will never go down, and then disk 3 reported an imminent failure. I did not swap it; I sat down in front of it. Markus and Chantal came to look. I am changing the disk tonight. I did not take my eyes off the LED."]
            },
            {
                t: "Swap the disk at once",
                m: 20, l: -15, a: 10, b: -5,
                r: "Ten minutes of downtime, properly announced. There is cheering in the building; you hear it through the ceiling. The winner is Chantal, with a heart. She collects the envelope and explains that the server 'simply had the energy'. Your five euros are gone. The new disk is running. On the old one somebody has written 'Thank you!' in marker pen and left it on your desk.",
                d: ["Thank you!", "I had bet that the server will never go down. Then disk 3 reported an imminent failure, and I swapped it. Ten minutes of downtime. There was cheering in the building; Chantal won the pot. Later the old disk lay on my desk, with 'Thank you!' written on it."]
            },
            {
                t: "Cover the LED with duct tape",
                rem: "tape",
                m: 5, l: 10, a: -15, b: 5,
                r: "One strip of duct tape, and the disk is healthy again, from the outside at any rate. Markus makes his inspection round and finds nothing. 'Runs like clockwork,' he says, disappointed. Behind the tape it goes on blinking yellow. You can see the glow at the edge when the light is off. You no longer switch the light off.",
                d: ["Behind the tape", "I bet that the server will never go down, and then disk 3 lit up yellow. I covered the LED with duct tape. Markus came to check and found nothing. At the edge of the tape you can see it blinking when it is dark. The light in the server room stays on now."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "srv_angebot_2a",
        char: "Kevin",
        title: "Borrowed",
        reqStory: "path_angebot_geh",
        due: true,
        text: "In front of rack 2 a collection is laid out on the floor, sorted by size. Three mice. A switch. The label printer. Your good side cutters, missing since the summer party. On each item is a note with a date and the word 'borrowed'. Kevin is just adding the last piece, the spare key to the server room. 'So that I leave clean,' he says. 'I have more at home. Most of it is yours.'",
        opts: [
            {
                t: "Book everything into the store",
                loot: "cable",
                m: 10, l: 5, a: -5, b: 5,
                r: "What nobody has missed for three years, nobody misses now. You book it all into the store as 'returns'. The stock is now correct down to the last piece, because it consists of other people's things. One LAN cable you pocket yourself; it is better than yours. Kevin watches. 'So I actually did something good, then,' he says. You do not contradict him loudly enough.",
                d: ["Returns", "Kevin wants to go to the competition and first brought back everything he had borrowed in three years. I booked it into the store as returns. The stock is correct now, with other people's things. I kept a LAN cable. And my side cutters."]
            },
            {
                t: "Take the things back in his name",
                rep: { "Kevin": 10 },
                m: 25, l: -10, a: 5, b: 0,
                r: "Ms Elster's mouse. Gabi's headset. Markus's charging cable, whose disappearance he has been blaming on three colleagues since the spring. You take each item back and say the same sentence every time: 'From Kevin, with thanks.' Ms Elster checks the mouse against her inventory list. It matches. By the time you are back downstairs, Kevin has a reputation in the building that he never had. He is considered reliable.",
                d: ["From Kevin, with thanks", "Before leaving, Kevin put back everything he had borrowed. I distributed the things around the building, in his name. Ms Elster checked her mouse against the inventory list. Markus has his charging cable back and has to apologise to three people."]
            },
            {
                t: "'You have not signed yet, have you?'",
                m: 5, l: 0, a: -10, b: 5,
                r: "Kevin freezes, the key still in his hand. He has not signed. He has not even replied; he wanted to tidy up first. Together you look at the pile. Then he takes everything back again, piece by piece, in reverse order, your side cutters last. 'Only until I know,' he says. He keeps the key as well.",
                d: ["In reverse order", "Kevin had put back in the server room everything he had ever borrowed, because he wants to go to the competition. I asked whether he has signed yet. He has not. He packed it all up again, my side cutters and the spare key included."]
            }
        ]
    },
    // end of story "angebot"
];
