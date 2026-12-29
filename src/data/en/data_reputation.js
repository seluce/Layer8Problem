// i18n-status: translated
//
// 1,120 text fields, 1,111 translated. Nine are deliberately identical, all of
// them `title`, and all of them already English in the German source:
//
//   "Loot Sharing", "Health Food", "Buzzword Bingo", "Digital Native",
//   "Scope Creep", "Black Hat Ops", "Candid Camera",
//   "Finale: Quantum Sheets", "Finale: Operation 'Men in Black'"
//
// The last one is the only one lint-parity ever reports: the other eight sit
// below its four-word threshold. Everything else in the pool differs.
//
// Two scenes are REBUILT rather than translated, because the mechanism dies at
// the language border (GLOSSAR §3c, the "neu gebaut / gerade übersetzt" line):
//   - rep_egon_filler_good_1: the German scene lives on Egon being unable to
//     read an English machine message. The display now speaks abbreviation
//     ("FLT MNT REQ"), so all three options answer the same question.
//   - rep_gabi_filler_bad_2: the German refuses a parcel because the label
//     says "Muller" without the umlaut, and Miller has no umlaut to lose. The
//     pretext is now "Millar" with an a - one letter, the same pedantry.
//
// `char` stays German ("Frau Elster", "Dr. Wichtig"): lint-parity carries it
// in ID_KEYS and `reqRep` keys off the same names. The prose beside it writes
// "Ms Elster" and "Dr Wichtig" (GLOSSAR §4). Rüdiger, Döner and TÜV keep their
// umlauts on purpose - they are the only German characters left in the pool.

export const reputation = [

    // === KEVIN: THE APPRENTICE ===
	{
        id: "rep_kevin_story_1",
	    char: "Kevin",
        title: "Kevin's Secret",
        reqRep: { "Kevin": 60 },
        text: "Kevin pulls you into a corner, jumpy. 'Bro, I have to show you something. I wrote a script out of boredom that cleans up the firewall logs automatically and optimises them. Is that... illegal? Or good?' He shows you the code. It is chaotic, and brilliant underneath.",
        opts: [
            { 
                t: "'That is a security risk! Delete it!'", 
                next: "path_kevin_strict",
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Kevin looks let down, then nods, obedient. 'Understood. Security first.' He deletes his masterpiece. What you have created is a good soldier. Not a hacker.",
                d: ["Security first", "Asked Kevin to delete his script, he wrote it out of boredom, it cleans up the firewall logs. He did so at once. Before that he scrolled right to the bottom once more, there was a comment I was not allowed to read."] 
            },
            { 
                t: "'That is good. Let us improve it together.'", 
                next: "path_kevin_mentor",
                rep: { "Kevin": 15 },
                m: 20, l: -10, a: -10, b: 0, 
                r: "You go through the code line by line together. Kevin soaks up everything you know like a sponge. 'Sick. Cheers, Sensei.' He looks up to you now.",
                d: ["Line by line", "Went through Kevin's script for the firewall logs with him, he had built it out of boredom. Underneath it is better than mine. He calls me Sensei now. At line forty I looked something up and pretended I had to cough."] 
            },
            { 
                t: "'Install it on my machine right now, I want to clock off early.'", 
                next: "path_kevin_lazy",
                rep: { "Kevin": 10 },
                m: 5, l: 20, a: 0, b: 0, 
                r: "Kevin grins. 'Easy, bro. Threw in an aimbot for Solitaire while I was at it.' Your workload drops. His sense of responsibility does not move.",
                d: ["An aimbot for Solitaire", "Kevin's script cleans up my firewall logs now, there is nothing left for me to do. He threw in an aimbot for Solitaire as well. I won seven times, and the eighth time I wondered who is actually playing here."] 
            }
        ]
    },
    {
        id: "rep_kevin_story_2a",
		char: "Kevin",
        title: "Finale: The Cyber Attack",
        reqRep: { "Kevin": 80 },
        reqStory: "path_kevin_mentor",
        text: "ALARM! A massive DDoS attack from overseas! The firewall is burning (metaphorically). You cannot type fast enough. Kevin is suddenly beside you, laptop at the ready. 'I rebuilt the script from the other day into a defence! Let me at it, I will flatten them!'",
        opts: [
            { 
                t: "Blind trust: 'Do it, Kevin!'", 
                loot: "kevin_ram", 
                rep: { "Kevin": 20, "Dr. Wichtig": 10 },
                m: 5, l: -5, a: -40, b: -20, 
                r: "Kevin types like a young god. Enter. Silence. The attack stops. He grins wide: 'Learnt that off you, bro.' He gives you his old stick of RAM as a lucky charm.",
                d: ["Kevin types", "Let Kevin at the keyboard, it was an attack from overseas, the firewall could not keep up. One key, and it was quiet. He gave me his old stick of RAM, as a lucky charm, it was still warm from his trouser pocket."] 
            },
            { 
                t: "'Fine, but I am watching!'", 
                rep: { "Kevin": -5, "Dr. Wichtig": 5 },
                m: 15, l: -10, a: 10, b: -10, 
                r: "You stand behind him correcting every typo. 'Not so fast! Syntax!' The attack stops. Kevin is not grateful. 'I would have managed on my own, boss...'",
                d: ["Syntax", "Kevin wanted to see off the attack on the firewall by himself, and I stood behind him calling out every semicolon. It worked. Afterwards he took a very long time to shut his laptop, millimetre by millimetre."] 
            },
            { 
                t: "'Out of the way, too dangerous!'", 
                rep: { "Kevin": -20, "Dr. Wichtig": -5 },
                m: 60, l: -10, a: 20, b: 10, 
                r: "You shove him aside and do it yourself. It takes an hour. The damage is done. Kevin looks at you, hurt. 'You do not trust me at all.' The chance of glory is gone.",
                d: ["An hour", "Saw off the attack from overseas myself, I had pushed Kevin off the chair, he had a finished script with him. It took me an hour. He sat beside me with the laptop on his knees, and after ten minutes he switched it off."] 
            }
        ]
    },
    {
        id: "rep_kevin_story_2b",
		char: "Kevin",
        title: "Finale: The Endless Loop",
        reqRep: { "Kevin": 80 },
        reqStory: "path_kevin_lazy",
        text: "Kevin bursts into your office, white as a sheet. 'Boss! That script I gave you... I 'optimised' something. It answers every email automatically now.' Your inbox has gone mad. It has just sent the CEO a marriage proposal.",
        opts: [
            { 
                t: "Blame it on a virus", 
                rep: { "Kevin": 5, "Dr. Wichtig": -5 },
                m: 5, l: 15, a: -5, b: 20, 
                r: "You report an 'AI virus'. Kevin plays along: 'Yeah, proper nasty trojan!' The boss believes it and has every PC wiped. The afternoon is yours. IT burns.",
                d: ["The AI virus", "The script that Kevin had put on my machine {since} now answers every email, it has made the boss a marriage proposal. An AI virus, we said. Now all the computers are being wiped. The boss still asked who had worded the proposal, it was good."] 
            },
            { 
                t: "'PULL THE PLUG!'", 
                rep: { "Kevin": -10, "Dr. Wichtig": -10 },
                m: 10, l: -5, a: 10, b: 10, 
                r: "You rip the network cable out of the wall together. Quiet. That was close. Kevin is breathing hard: 'Efficient though, was it not?' The boss asks later why the internet dropped out for a minute.",
                d: ["Both on the cable", "Kevin's script sent the boss a marriage proposal from my inbox, so we tore the network cable out of the wall, him on the left, me on the right. The plaster came too. The hole looks like Italy, only without Sicily."] 
            },
            { 
                t: "Fix it together over an energy drink", 
                loot: "energy",
                rep: { "Kevin": 10 },
                m: 30, l: -15, a: -10, b: 0, 
                r: "You sit down together and debug the madness over a can. You both laugh until you cry at the generated emails. 'On the bright side, no open tickets left.'",
                d: ["No open tickets", "My inbox spent the whole day answering by itself, that was Kevin's script, and we mended it over a can of energy drink. First we read everything. It had sent Ms Elster's paperwork its warmest regards. We had to stop twice, because of Kevin's stomach."] 
            }
        ]
    },
    {
        id: "rep_kevin_story_2c",
		char: "Kevin",
        title: "Finale: The Test",
        reqRep: { "Kevin": 80 },
        reqStory: "path_kevin_strict",
        text: "An external security auditor tries to slip into the building as a 'Telekom engineer' (social engineering). Nobody suspects a thing... except Kevin. He blocks the corridor and demands Permit A38, exactly as you taught him.",
        opts: [
            { 
                t: "Step in, proud: 'He is right.'", 
                rep: { "Dr. Wichtig": 15, "Kevin": 10 },
                m: 10, l: 0, a: -5, b: -10, 
                r: "The auditor drops the act. 'Test passed! Outstanding staff training.' The boss claps you on the shoulder. Kevin salutes, rigid. You have created a guard dog.",
                d: ["Permit A38", "A man from Telekom wanted to come into the building, and Kevin would not let him, not without Permit A38. It was an auditor. Passed. Kevin saluted and knocked his own cap off doing it."] 
            },
            { 
                t: "Leave the field to Kevin", 
                rep: { "Kevin": 20, "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -10, b: -10, 
                r: "You lean back and watch Kevin grind the auditor down with regulations. The man leaves close to tears. Kevin comes over: 'Did I do that well?' He did.",
                d: ["Close to tears", "Watched Kevin wear down a fake Telekom engineer with regulations, he has them all from me. After a quarter of an hour the man only wanted to go home. Had he done that well, Kevin wanted to know. I gave him my pudding."] 
            },
            { 
                t: "Step in and take over yourself", 
                rep: { "Kevin": -15, "Dr. Wichtig": 5 },
                m: 5, l: -10, a: 10, b: -5, 
                r: "You push Kevin aside. 'Leave it to the professionals.' You unmask the auditor yourself. The boss praises you. Kevin mutters: 'Great, I already had him...' He feels useless.",
                d: ["Leave it to the professionals", "Kevin already had an auditor in disguise on the hook when I pushed him aside and unmasked the man myself. The boss praised me, loudly, over Kevin's head. Kevin was still standing there with his finger on section four."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_1",
		char: "Kevin",
        title: "The Twitch Tip",
        reqRep: { "Kevin": 20 },
        text: "Kevin leans over to you, conspiratorial. 'Here, boss? I want to take my stream professional. Reckon the Shure SM7B mic is worth it, or will my old headset do? You know about tech.'",
        opts: [
            { 
                t: "'Get the Shure, quality is everything.'", 
                next: "path_kevin_tech_tip",
                rep: { "Kevin": 10 },
                m: 10, l: 0, a: -10, b: 0, 
                r: "Kevin beams. 'Knew it! Cheers for the tip.' He orders it there and then on the company laptop. A small bonding moment.",
                d: ["Quality is everything", "Kevin wanted to know if he needs an expensive microphone for his stream, and I said yes. He ordered it there and then, on the company laptop. After that he practised by talking into a stapler, very deep."] 
            },
            { 
                t: "'Let us have a game instead.'", 
                next: "path_kevin_game_night",
                rep: { "Kevin": 5 },
                m: 20, l: 10, a: -10, b: 15, 
                r: "His eyes shine. 'Really? Now? Okay, one game!' You spend 20 minutes secretly playing 'Minesweeper Battle Royale'. Productivity down, morale up.",
                d: ["Battle Royale", "Spent twenty minutes playing Minesweeper against Kevin while three tickets were blinking in the system. There is a version for a hundred people now. I came eighty-ninth, a lady from Korea sent me her condolences."] 
            },
            { 
                t: "'Google it.'", 
                next: "path_kevin_tech_fail",
				rep: { "Kevin": -2 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Okay, sorry...' He turns away, deflated. He opens AliExpress.",
                d: ["Google it", "He should google it, I told Kevin, it was about a microphone. He turned away. You could hear him typing, fast at first, then for a long time not at all, and then he quietly said 'Ooh, 3.50'."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_2a",
		char: "Kevin",
        title: "Loot Sharing",
        reqRep: { "Kevin": 40 },
        reqStory: "path_kevin_tech_tip",
        text: "Kevin comes out of the kitchen grinning. 'Hey! My first stream had 3 viewers! The mic really does make a difference. Here, I 'rescued' you something off the catering as a thank you.'",
        opts: [
            { 
                t: "'Legend!'", 
                loot: "donut", 
                rep: { "Kevin": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "A fresh doughnut! Kevin nods at you. 'Us techies have to stick together.'",
                d: ["Three viewers", "Kevin had three viewers at his first stream, because of the microphone I had recommended to him {since}. For that I was given a doughnut off the catering. One of the three was his gran. She stuck it out to the end."] 
            },
            { 
                t: "'I am on a diet.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Kevin shrugs and bites into it himself. 'More loot for me.' He seems content enough.",
                d: ["On a diet", "A doughnut from Kevin, as thanks for a piece of advice. I am on a diet, I said. He ate it in front of me. It was the kind with a filling. I got a rice cake out of the drawer, it dates from whoever sat here before me."] 
            },
            { 
                t: "'Did you nick that?'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "'God, do not be such a square.' He pockets the doughnut. The good mood is gone.",
                d: ["A square", "Asked if the doughnut Kevin was holding out to me was stolen. He put it away again, in his jacket pocket, without a napkin. Later he stood at the printer losing sugar, a little with every step."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_2b",
		char: "Kevin",
        title: "The Energy Deal",
        reqRep: { "Kevin": 40 },
        reqStory: "path_kevin_game_night",
        text: "Kevin rolls his chair over to you. 'Yo, pro gamer. I have seen your APM (actions per minute) dropping. You need fuel.' He holds out a can.",
        opts: [
            { 
                t: "Offer something back: 'I will take a ticket off you'", 
                rep: { "Kevin": 10 },
                m: 15, l: -5, a: 10, b: -10, 
                r: "You clear a printer problem for him in no time. Kevin is delighted: 'Best team ever!' True friendship.",
                d: ["A ticket for a can", "Kevin brought me a can of energy drink, and in return I took a printer off his hands that only prints halves these days. Best team ever, he said. It was the mango flavour. There was no mango involved."] 
            },
            { 
                t: "'Gaming on work time is not allowed.'", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Kevin stares at you. 'You started it?!' He rolls back, shaking his head. That one is on you.",
                d: ["You started it", "Told Kevin that gaming on work time is not allowed, and yet we had played Minesweeper for twenty minutes {since}, and it had been my idea. He rolled back, very slowly, and did not take his eyes off me until he hit the cupboard."] 
            },
            { 
                t: "Accept with thanks", 
                loot: "energy",
                rep: { "Kevin": 5 }, 
                m: 2, l: 0, a: -5, b: 0, 
                r: "HISS. 'That is the good stuff,' Kevin whispers. The tickets suddenly look beatable again.",
                d: ["The good stuff", "My clicks per minute are dropping, says Kevin, he has measured it, and then he gave me a can. It hissed. After that I closed four tickets in a row and only noticed at the fifth that I was standing up."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_2c",
		char: "Kevin",
        title: "AliExpress Disaster",
        reqRep: { "Kevin": 40 },
        reqStory: "path_kevin_tech_fail",
        text: "Kevin proudly holds out a pink lump of plastic that smells like a chemical spill. 'Listened to you and googled it! The 'Super Studio Mic 9000' for €3.50 from China! Only... the instructions say 'Do not eat' and it picks up Russian radio.'",
        opts: [
            { 
                t: "'That is lo-fi aesthetic! Bang on trend!'", 
                rep: { "Kevin": 10 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Kevin looks unsure, then beams. 'True! Vintage vibes! I am calling my channel 'Radio Moscow'.' He is happy with his junk. You are a good friend. A lying one.",
                d: ["Radio Moscow", "Kevin's new microphone cost 3.50, smells like an accident and picks up Russian radio. That is lo-fi, I said, it is meant to be like that. He has named his channel after it. We went on listening for a while, it was about potatoes, I think."] 
            },
            { 
                t: "'Buy cheap, buy twice.'", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "'Yeah, yeah, laugh it up.' Kevin looks stung. He drops the thing in the bin. 'Next time I will ask someone else.' Chance wasted.",
                d: ["Buy cheap", "Kevin listened to me and googled it, now he has a pink microphone that says 'Do not eat'. I laughed. He threw it in the bin, and until I went home a male voice choir sang quietly out of the bucket."] 
            },
            { 
                t: "'Let me try soldering it.'", 
				rep: { "Kevin": 2 },
                m: 30, l: -10, a: 10, b: 0, 
                r: "You spend 30 minutes fiddling with the thing. It crumbles to dust. Kevin sighs: 'Guess not. Thanks for trying though.'",
                d: ["To dust", "Spent half an hour soldering Kevin's microphone, it came from China for 3.50. Then it fell apart, just like that, in my hand. He thanked me all the same. I had to air the soldering iron, and myself as well."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_1",
		char: "Kevin",
        title: "TikTok in the Server Room",
        reqRep: { "Kevin": -20 },
        text: "You walk into the server room. Kevin is dancing in front of the blinking lights, phone held up, filming. When he sees you he swings the camera straight onto your irritated face. 'And here we have the grumpy admin in his natural habitat! Say hi!'",
        opts: [
            { 
                t: "Try to look cool - it comes out as a grimace", 
                next: "path_kevin_viral",
                rep: { "Kevin": -5 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "You pull a 'funny' face and throw a peace sign. Kevin lowers the phone slowly. 'Cringe. Just cringe, mate.' He walks off shaking his head. Age arrives all at once.",
                d: ["Cringe", "Pulled a face for Kevin's camera and put two fingers up in peace, he was filming me in the server room. He lowered the phone. Afterwards I did the face again in the toilet mirror. He is right."] 
            },
            { 
                t: "'OUT! NOW!'", 
                next: "path_kevin_war",
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 20, b: 0, 
                r: "Kevin flinches, then rolls his eyes. 'God, chill out. You are ruining my vibe.' He shuffles out. There will be a sequel.",
                d: ["The grumpy admin in the wild", "Kevin dances in front of the little lights in the server room and films it, and when he got me in the picture I threw him out. I am ruining his vibe. His music was still running on the speaker, and I did not know where one switches it off."] 
            },
            { 
                t: "Take the phone and delete the video", 
                next: "path_kevin_troll",
                rep: { "Kevin": -15 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "You rip the phone out of his hand. Kevin goes pale. 'Hey! That is my property! Data protection!' You delete the video. He stares at you with pure hatred. 'You will regret that.'",
                d: ["His property", "Took Kevin's phone off him, he had filmed me in the server room, and deleted the video. 'You will regret that.' I gave it back to him, and there was my thumbprint on it, very large, right across his face."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_2a",
		char: "Kevin",
        title: "The Cable Thief",
        reqRep: { "Kevin": -40 },
        reqStory: "path_kevin_war",
        text: "Your second monitor stays black. The HDMI cable is gone. You look over at Kevin. He has three monitors set up now and is playing 'Fortnite'. Your cable is quite obviously in his console.",
        opts: [
            { 
                t: "Take the cable back without a word", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You walk over, pull the plug mid-match (his screen goes black) and take your cable. Kevin yells: 'OI! I was top 3! You boomer!' A small, dirty win.",
                d: ["Top 3", "My cable was in Kevin's console, so I pulled it out, in the middle of the game. He was down to the last three. He called me a boomer. My second monitor works again, for an hour now it has been showing my calendar."] 
            },
            { 
                t: "Go and tell the boss", 
                rep: { "Kevin": -20, "Dr. Wichtig": 5 },
                m: 15, l: 0, a: -5, b: 0, 
                r: "The boss comes over and takes Kevin apart. Kevin has to bring the cable back and apologise. On his way out he whispers: 'Snitch.'",
                d: ["Snitch", "Told the boss that Kevin had taken my monitor cable. There was a speech. Kevin had to hand it over to me and apologise, in front of everyone, like in nursery school, and I said 'Never mind' and held the plug the wrong way round."] 
            },
            { 
                t: "Change his Wi-Fi password", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "You block his MAC address. He keeps the cable. Without internet the thing is worthless to him. He swears, loudly. Justice.",
                d: ["Without Wi-Fi", "Kevin pinched my monitor cable, so I blocked his Wi-Fi. He has been swearing, you can make out every word. Once he came past holding his phone up to various parts of the ceiling. He still has the cable."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_2b",
		char: "Kevin",
        title: "Desktop Terror",
        reqRep: { "Kevin": -40 },
        reqStory: "path_kevin_troll",
        text: "Break is over and your desktop is full of icons, none of which can be clicked. Kevin has set a screenshot of your desktop as the wallpaper and hidden the real icons. He sits there in his headphones, grinning.",
        opts: [
            { 
                t: "Hard-reboot the PC and give up", 
                m: 15, l: 0, a: 20, b: 0, 
                r: "It takes you 15 minutes to undo all of it. Kevin types at you in the chat: 'Problem, officer? Thought you knew about tech?' You are boiling.",
                d: ["Problem, officer?", "None of the icons on my screen could be clicked, it was a photo of them, that was Kevin. It took me a quarter of an hour. By then I had double-clicked the recycle bin forty-eight times and stroked it once."] 
            },
            { 
                t: "Counter-attack by taping over his mouse", 
                rep: { "Kevin": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "You stick a scrap of Post-it over his mouse sensor. Next time he moves the mouse, nothing happens. He hammers the desk in fury. A draw, for now.",
                d: ["Under the sensor", "Kevin had replaced my desktop with a photo, and in return I stuck a note under his mouse. He banged on the desk. The note said 'A draw', he only found it when he had taken the mouse apart."] 
            },
            { 
                t: "Get him a written warning", 
                m: 20, l: 0, a: 10, b: 5, 
                r: "You run to HR. Since it was 'only a joke', nothing happens, except that the humourless one is suddenly you. Kevin has won.",
                d: ["Only a joke", "Went to HR, because Kevin had covered my desktop with a photo of itself. The lady wanted to see it. She laughed. Then she asked how one does that, and I explained it to her, step by step."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_2c",
		char: "Kevin",
        title: "The Meme",
        reqRep: { "Kevin": -40 },
        reqStory: "path_kevin_viral",
        text: "A new GIF turns up in the company group chat. It shows you trying to be 'cool', with a filter that makes you look like a clown. Caption: 'When the admin tries to seem young'. Chantal and Markus have already sent laughing emojis.",
        opts: [
            { 
                t: "Throttle Kevin's internet to 'modem'", 
                rep: { "Kevin": -15 },
                m: 5, l: 0, a: -10, b: 0, 
                r: "His upload dies. His Spotify stops. He looks up in a panic. You give him a nasty smile and a little wave. He knows exactly who did that.",
                d: ["Modem", "There is a picture of me as a clown in the company chat, that is the face I had pulled when Kevin filmed me {since}. I throttled his line. He looked up. I waved. His next picture is still loading, from top to bottom, you can already make out hair."] 
            },
            { 
                t: "Simply delete the chat", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 20, b: 0, 
                r: "You delete the message as admin. Kevin posts within seconds: 'Censorship!' Now everyone laughs harder. Streisand effect.",
                d: ["Censorship", "Deleted the clown picture of me from the company chat, an admin can do that. Kevin wrote 'Censorship!'. Now people are asking for it who had never seen it. Two have had it described to them, and one of them has drawn it."] 
            },
            { 
                t: "'Clown is my second job.'", 
                rep: { "Kevin": 5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "You play along. Kevin is confused. 'Eh? I thought you would lose it.' The joke fizzles out because nobody feeds it. Handled with authority.",
                d: ["My second job", "It is my second job, I wrote, Kevin had put me in the company chat as a clown. He was at a loss. At the printer somebody from Financial Control asked me if I do children's parties too, in March."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_1",
		char: "Kevin",
        title: "The Coup Attempt",
        reqRep: { "Kevin": -60 },
        text: "You come into the office. Kevin has pushed his desk out into the corridor. Above it hangs a sign: 'BETTER IT SUPPORT (No boomer moods)'. A queue of colleagues is waiting at it. He is handing out admin passwords like sweets.",
        opts: [
            { 
                t: "Physical violence: tear the sign down", 
                next: "path_kevin_glue",
                rep: { "Kevin": -15 },
                m: 5, l: 0, a: 20, b: 5, 
                r: "You storm over, rip the sign down and crumple it. Kevin grins nastily. 'Anger issues? That goes on your file.' The colleagues boo you.",
                d: ["No boomer moods", "Kevin has opened an IT desk of his own in the corridor, with a sign and a queue, and hands out admin passwords there. I tore the sign down. They all booed. Somebody queued up behind me all the same, he thought it was my turn to serve now."] 
            },
            { 
                t: "Digital lockout: disable his account", 
                next: "path_kevin_ddos_kid",
                rep: { "Kevin": -15 },
                m: 10, l: -5, a: -10, b: 15, 
                r: "You return to your machine and disable his user in AD. Kevin calls over: 'Oh no, now I have to get my hacker tools out.' That sounded like a threat.",
                d: ["Account disabled", "Kevin was handing out admin passwords in the corridor, under a sign that says I am a boomer. I disabled his account. Then he would have to get his hacker tools out, he called. He cracked his knuckles as he said it, one of them would not go."] 
            },
            { 
                t: "'Respect. Want a coffee?'",
                rep: { "Kevin": 10 },
                m: 10, l: 5, a: -20, b: 0, 
                r: "You go and stand with him. 'Good service, Kevin. Here, a coffee for the head of shadow IT.' Kevin is completely thrown. 'Er... thanks?' He takes the sign down himself later.",
                d: ["Head of shadow IT", "There is a second IT desk in the corridor, that is Kevin's, 'No boomer moods'. I took him a coffee. He had not reckoned with that. Later he took the sign down himself and asked me where we keep the hole punch."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_2a",
		char: "Kevin",
        title: "The Superglue Trap",
        reqRep: { "Kevin": -80 },
        reqStory: "path_kevin_glue",
        text: "You drop into your office chair with some momentum... and stick. Kevin has smeared superglue across the seat. He leans in the doorway, filming. 'Well? Is the backside stuck to the responsibility?'",
        opts: [
            { 
                t: "Sacrifice the trousers and chase Kevin", 
                rep: { "Kevin": -15 },
                m: 10, l: -10, a: 30, b: 0, 
                r: "Rip. Your trousers tear open at the seat. You sprint after Kevin in your underwear. He escapes into the stairwell, laughing. The war goes on.",
                d: ["Rip", "There was superglue on my chair, because of the sign of Kevin's that I had torn down {since}. I got up, the trousers did not. Then I ran after him, as far as the stairwell. Coming the other way was the Works Council, three of them."] 
            },
            { 
                t: "Laugh and applaud: 'That was a good one!'",
                rep: { "Kevin": 15 },
                m: 5, l: 0, a: -15, b: 0, 
                r: "You burst out laughing. '1-0 to you, kid. Respect.' Kevin lowers the phone. 'Seriously? You are not losing it?' He even helps you with the solvent. Ceasefire?",
                d: ["1-0 to you", "Stuck to my chair, that was Kevin, he was filming. I laughed. He did not know what to do with that. Then he fetched some solvent, and we worked on me for half an hour, he used a scraper, very considerately."] 
            },
            { 
                t: "Plan revenge: hide his phone", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "You stay put and wait until he leaves his phone lying about. Then it goes into the shredder bin. An eye for an eye.",
                d: ["The shredder bin", "Stayed sitting on a chair full of superglue and waited for Kevin to leave his phone lying about. It is in the shredder bin now. It rang three more times in there, 'Gran', it said, and I looked away."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_2b",
		char: "Kevin",
        title: "Script Kiddie Revenge",
        reqRep: { "Kevin": -80 },
        reqStory: "path_kevin_ddos_kid",
        text: "Every printer in the building starts up at once. They print thousands of pages of one image: your face on a clown's body. Kevin has turned a 'Low Orbit Ion Cannon' tool loose on the print server. The boss is coming down the corridor!",
        opts: [
            { 
                t: "Grass Kevin up: 'HE DID IT!'", 
                next: "path_kevin_trap", 
                rep: { "Kevin": -20, "Dr. Wichtig": 10 },
                m: 5, l: 5, a: 15, b: -20, 
                r: "The boss sees Kevin at his laptop. Kevin gets sacked (or nearly). He will hate you properly for this. That was the point of no return.",
                d: ["He did it", "Every printer in the building was printing my face on a clown, that was Kevin's answer to the blocked account, and I told the boss. It was very loud in that room. Kevin came out and looked at me, and one of the printers was still running."] 
            },
            { 
                t: "Cover for him: 'It is a virus, boss!'",
                rep: { "Kevin": 25 },
                m: 10, l: -5, a: 0, b: 10, 
                r: "You lie to the boss and pin it on 'security'. Kevin stares at you open-mouthed. Later he whispers: 'Why did you do that? Thanks...' He deletes his tools.",
                d: ["A virus, boss", "Thousands of clowns with my face, out of every printer in the building, and Kevin sitting beside one. A virus, I told the boss. Later Kevin asked why. Nothing came to mind. He then collected up all the clowns, even the ones under the radiator."] 
            },
            { 
                t: "Surrender and pull the plugs", 
                m: 10, l: -5, a: 20, b: 10, 
                r: "You run around pulling plugs. The floor is carpeted in clown pictures. Kevin stands in the corridor and applauds slowly.",
                d: ["Slow applause", "Ran through the whole building pulling the plugs on printers, they were printing me as a clown, by the page. Kevin stood in the corridor clapping. On my way back I slipped on myself, in the kitchenette, on about forty of me."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_2c",
		char: "Kevin",
        title: "The Petition",
        reqRep: { "Kevin": -80 },
        reqStory: "path_kevin_trap",
        text: "Kevin has started an online petition: 'Miller must go!'. 80% of the workforce have signed (many thought it was about free beer). The sheet is up on the noticeboard.",
        opts: [
            { 
                t: "Confront Kevin: 'You little...'", 
                rep: { "Kevin": -20 },
                m: 10, l: 5, a: 30, b: 20, 
                r: "It almost comes to blows. HR has to step between you. Both of you get a final written warning. The war has escalated.",
                d: ["You little", "'Miller must go!' is up on the noticeboard, eighty per cent have signed, and I had Kevin by the collar. HR stepped in. Now we both have a final written warning. There was only one biro left, we passed it to each other."] 
            },
            { 
                t: "Tear the sheet down in a rage", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "You tear the paper to shreds. Your colleagues study the floor. You come across as a dictator days from the fall.",
                d: ["To shreds", "Tore Kevin's petition against me off the board, in front of everybody. Nobody said anything, they looked at their shoes. One of the shreds stuck to my sleeve, it said 'Holger, for the free beer'."] 
            },
            { 
                t: "'Count me in!'",
                rep: { "Kevin": 15 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "You take a pen and sign your own dismissal petition. Kevin starts laughing. 'Okay, you are cool after all.' He takes the sheet down.",
                d: ["Signature number 214", "Signed my own dismissal, Kevin is collecting names for it, and I borrowed a pen. That made him laugh. He took the sheet down. A lot of them seem to have thought it was about free beer, they are a little disappointed now."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_good_1",
		char: "Kevin",
        title: "Energy Experiment",
        reqRep: { "Kevin": 10 }, 
        text: "Kevin brings a lurid green, unlabelled can into your office. 'Bro, I ordered this energy drink off the dark web. It is called 'Nuclear Sludge'. Want a go? I do not dare go first.'",
        opts: [
            { 
                t: "'Sure, hand it over.'", 
                rep: { "Kevin": 5 },
                m: 10, l: -15, a: 10, b: 0, 
                r: "You take a mouthful. It tastes of battery and sour apple. Your heart rate doubles on the spot. Kevin marvels: 'Sick, you are still alive!'",
                d: ["Nuclear Sludge", "Drank something green, Kevin had ordered it off the dark web and did not dare. It tastes of battery and apple. My heart did two beats at once straight away. After that I put Stores in alphabetical order, the screws as well."] 
            },
            { 
                t: "'Are you trying to poison me?'", 
                rep: { "Kevin": -2 },
                m: 2, l: 0, a: -5, b: 0, 
                r: "Kevin snorts. 'Coward.' He drinks it himself and then shakes uncontrollably at his desk for 2 hours.",
                d: ["Coward", "A green can with no label, from Kevin, I was to be the first to drink. No, thank you. He emptied it himself. He shook for two hours. In that time he signed everything on his desk, it looks like an ECG."] 
            },
            { 
                t: "'Put it on the boss's desk.'", 
                rep: { "Kevin": 10, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 5, b: 10, 
                r: "You sneak into the boss's office together and leave the can there. An hour later the boss is bellowing something in the corridor about a 'synergy explosion'. You both snigger in the server room.",
                d: ["Synergy explosion", "Put a green can on the boss's desk with Kevin, off the dark web, no label. After an hour you could hear him, in the corridor first, then in the stairwell, then on the roof. We sat in the server room and stuffed our sleeves in our mouths."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_good_2",
		char: "Kevin",
        title: "Tinder Support",
        reqRep: { "Kevin": 30 }, 
        text: "Kevin looks desperate. 'You are wise and that. My Tinder profile is not working. I have got a photo of my PC setup and for a bio: 'Looking for Player 2'. What am I doing wrong?'",
        opts: [
            { 
                t: "'Everything. You are doing everything wrong.'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Kevin takes offence. 'You just do not understand my target group. Real gamer girls are into that!' He carries on swiping right, frustrated.",
                d: ["Looking for Player 2", "Kevin's profile on Tinder consists of a photo of his computer. He wanted to know what he is doing wrong. Everything, I said. I do not understand his target group. He goes on swiping with his thumb, and there is a plaster on the other one."] 
            },
            { 
                t: "'Let us make a proper profile out of it!'", 
                rep: { "Kevin": 15 },
                m: 15, l: 10, a: -10, b: 0, 
                r: "You spend 15 minutes of work time photographing him in the corridor in front of a plant. 'Put down that you like cooking,' you advise. He has a match straight away.",
                d: ["In front of a plant", "Photographed Kevin, in the corridor, in front of the ficus, for his profile. He is to write that he likes cooking. After four minutes he had a match. Then he asked me how one makes pasta, and wrote it on his forearm."] 
            },
            { 
                t: "'Buy Tinder Gold.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "He sighs. 'That is €30! A new skin in Valorant costs less than that...' He is genuinely weighing it up. Priorities.",
                d: ["30 euros", "Advised Kevin to spend money on finding a partner, 30 euros, then more people will see him. For that he gets a new costume in his game. He thought about it for a long time. The costume has a cape."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_bad_1",
		char: "Kevin",
        title: "The Keyboard from Hell",
        reqRep: { "Kevin": -10 }, 
        text: "Kevin has bought himself a new mechanical keyboard with blue switches. Every keystroke sounds like a shot from a small-calibre rifle. *CLACK CLACK CLACK*. Concentration is out of the question.",
        opts: [
            { 
                t: "Quietly swap two keycaps", 
                rep: { "Kevin": -10 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "While he is in the toilet you swap 'N' and 'M'. It takes 15 minutes before he gives up shouting, because his password no longer works. Beautiful.",
                d: ["N and M", "Kevin's new keyboard sounds like a rifle range, so I swapped two of the keys while he was out. For a quarter of an hour his password did not work. In the end he read it out loud, letter by letter, it is 'mummy'."] 
            },
            { 
                t: "Put up with it and put headphones on", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "You try to ignore it. The *CLACK CLACK* drills into your brain regardless.",
                d: ["CLACK", "Kevin has a keyboard with blue switches, and I put headphones on. You can hear it all the same, through the desk. At some point I was typing in time with it. Then he stopped, and I went on alone."] 
            },
            { 
                t: "'Bin that thing!'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Kevin rolls his eyes. 'That is tactile feedback! You have just got no feel for good hardware.' He types demonstratively louder.",
                d: ["Tactile feedback", "Told Kevin to bin his loud keyboard. I have no feel for good hardware. He has been typing with all ten fingers ever since, he could not do that before, and at the end of every sentence he looks across."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_bad_2",
		char: "Kevin",
        title: "The Dumping Ground",
        reqRep: { "Kevin": -30 }, 
        text: "You come back from getting a coffee. On your desk sit an empty, sticky yoghurt pot and a banana skin. Kevin is two desks away, whistling innocently and staring at his monitor.",
        opts: [
            { 
                t: "Direct confrontation: shout at him", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 15, b: 5, 
                r: "You throw the pot onto his desk. 'Is your bin broken?!' The boss hears it and pulls YOU up about raised voices in the office.",
                d: ["About the tone", "There was a yoghurt pot on my desk and a banana skin, both of them Kevin's, and I gave them back to him loudly. I was the one who was told off. The boss spoke to me very quietly, to show me how it is done, I only understood half of it."] 
            },
            { 
                t: "Clear it all away without a word", 
                rep: { "Kevin": 5 },
                m: 5, l: -5, a: 10, b: 0, 
                r: "You bin it yourself. Kevin smirks in the background: 'Cheers for the room service!' Whatever respect was left went with it.",
                d: ["Room service", "Cleared Kevin's yoghurt pot off my desk, without a word. He thanked me for the room service. My list was stuck to the underside of it, so I read today's jobs off the remains of a cherry."] 
            },
            { 
                t: "Put it in his backpack, no comment", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "You let the rubbish disappear quietly into his bag. Unpacking tomorrow morning will be a very nasty surprise. Perfect revenge.",
                d: ["Into his backpack", "Kevin's rubbish is in his backpack now, the pot and the skin, he had put it on my desk. He will only notice at home. I laid the skin at the bottom, under his sandwich, and then moved the sandwich to one side after all."] 
            }
        ]
    },
    // === CHANTAL: THE MARKETING QUEEN  ===
    {
        id: "rep_chantal_story_1",
		char: "Chantal",
        title: "Chantal Without a Filter",
        reqRep: { "Chantal": 60 },
        text: "Chantal is standing at the coffee machine. She looks wrecked. The mask slips. 'God, this whole fake world in here... everybody smiles, everybody lies. Some days I just want to scream. The boss wants me to sell his idiotic 'blockchain toilet seats' as 'innovation'. I cannot do it any more.'",
        opts: [
            { 
                t: "'Not my problem, Chantal.'", 
                next: "path_chantal_enemy",
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "The ice-cold marketing woman is back within a second. 'Forget I said anything. Go and do some work, nerd.' The chance of a friendship has gone.",
                d: ["Go and do some work, nerd", "Chantal was at the coffee machine and at the end of her tether, the boss wants toilet seats with blockchain, and she is supposed to sell that. Not my problem, I said. She was smiling again at once. It came on like a lamp."] 
            },
            { 
                t: "'I will help you kill the idea.'", 
                next: "path_chantal_ally",
                rep: { "Chantal": 15 },
                m: 15, l: 5, a: -10, b: 5, 
                r: "She looks at you, surprised. 'Really? You would help me leave the boss high and dry?' A wicked grin spreads across her face. 'Okay, partner. Let us play at war.'",
                d: ["Let us play at war", "The boss wants toilet seats with blockchain, Chantal is to advertise them, and I am helping her to prevent it. She called me partner. Then she gave a wicked grin and tipped her coffee down the sink, and mine too."] 
            },
            { 
                t: "'I will do it, and then you owe me.'", 
                next: "path_chantal_user",
                rep: { "Chantal": 5 },
                m: 5, l: 10, a: 0, b: 5, 
                r: "Chantal snorts. 'Typical. Nothing for nothing, is it? Fine. You keep my back clear, I see to your budget.' A deal between wolves.",
                d: ["Between wolves", "Made a deal with Chantal, I keep her back clear, on account of the toilet seats with blockchain, and she sees to my budget. We shook hands. Hers was cold, and a little gold dust stayed on mine."] 
            }
        ]
    },
    {
        id: "rep_chantal_story_2a",
		char: "Chantal",
        title: "Finale: The Sabotage",
        reqRep: { "Chantal": 80 },
        reqStory: "path_chantal_ally",
        text: "Chantal comes into your office holding a gold-wrapped parcel. 'It is done. Thanks to your technical 'expertise', the boss believes the toilet seats are impossible to build. The project is dead. We have won.'",
        opts: [
            { 
                t: "Open the present and seal the pact", 
                loot: "golden_stapler", 
                rep: { "Chantal": 20, "Dr. Wichtig": -5 },
                m: 5, l: -20, a: -30, b: -10, 
                r: "It is a solid gold-plated stapler. 'Siphoned off the marketing budget,' she winks. 'Nobody takes the two of us on.' The most powerful ally in the company is now yours.",
                d: ["The golden stapler", "The toilet seats with blockchain are dead, I had found technical reasons for it {since}. Chantal brought me a gold-plated stapler, out of the marketing budget. It is heavy. To try it I stapled two empty sheets together, and I am keeping them."] 
            },
            { 
                t: "'It was a pleasure.'", 
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Chantal nods. 'You are okay, Miller. Genuinely okay.' She keeps the stapler. What you get is her lasting respect.",
                d: ["Genuinely okay", "Chantal and I have talked the boss out of the toilet seats. She had brought a golden stapler and then kept it after all. I am okay, she said, genuinely okay. You could still hear her stapling in the corridor, just into the air."] 
            },
            { 
                t: "'I am telling the boss you lied.'", 
                rep: { "Chantal": -40, "Dr. Wichtig": 20 },
                m: 10, l: 0, a: 20, b: -30, 
                r: "Chantal's face freezes. 'You would not dare.' You would. The boss loves you for it. You have also just made an enemy for life.",
                d: ["You would not dare", "Told the boss that Chantal had lied, the toilet seats could have been built. He shook my hand. I had been lying along with her {since}, that did not occur to him. She took her parcel with the golden ribbon away again."] 
            }
        ]
    },
    {
        id: "rep_chantal_story_2b",
		char: "Chantal",
        title: "Finale: You Scratch My Back",
        reqRep: { "Chantal": 70 },
        reqStory: "path_chantal_user",
        text: "Chantal is leaning in your doorway, casual. 'Right. The toilet seat campaign is running. It is embarrassing and the boss is happy. And as promised: I have... optimised your IT budget a little.'",
        opts: [
            { 
                t: "Push for more: 'I want the new office chair as well.'", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Chantal rolls her eyes. 'Greedy. We will see.' She leaves, irritated. That may have been one step too far.",
                d: ["Greedy", "Chantal got me my budget, as we had agreed {since}, and I wanted the new office chair on top. She rolled her eyes. On her way out she looked at my old one, turned it round once and said there was nothing wrong with it."] 
            },
            { 
                t: "'I do not want dirty money.'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Tough. I will buy shoes with it then.' She shrugs and goes. Your integrity is intact and the server cabinet stays empty.",
                d: ["New shoes", "Took no dirty money, Chantal would have topped up my budget from the toilet seat campaign. She is buying shoes with it now. Four shelves in the server cabinet are empty. I put my lunch box on one of them, it stayed nice and cool."] 
            },
            { 
                t: "'Pleasure doing business.'", 
                loot: "energy",
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: -5, 
                r: "She throws you an energy drink. 'On the company. We understand each other.' Not a friendship. A solid partnership.",
                d: ["On the company", "Chantal is advertising toilet seats with blockchain, and in return there is money in the IT budget. We drank to that with an energy drink. We are not friends. Afterwards she wiped the can, because of the fingerprints, and mine as well while she was at it."] 
            }
        ]
    },
    {
        id: "rep_chantal_story_2c",
		char: "Chantal",
        title: "Finale: The Pawn Sacrifice",
        reqRep: { "Chantal": 60 },
        reqStory: "path_chantal_enemy",
        text: "The boss barges in. 'Miller! Chantal says YOU are the reason the toilet seats are not 'smart'! That you blocked the interface!' Chantal stands behind him, grinning.",
        opts: [
            { 
                t: "'The project is nonsense!'", 
                rep: { "Dr. Wichtig": -20 },
                m: 5, l: 0, a: 50, b: 50, 
                r: "You go all in. The boss turns red. 'YOU ARE FIRED... nearly!' That was too much truth in one go. Chantal laughs out loud.",
                d: ["You are fired, nearly", "The boss blamed me for his stupid toilet seats, Chantal had run me down to him, and I said what I think of them. He went red. Fired, he bellowed, and then, after a long pause, nearly. Chantal laughed so much that she had to sit down."] 
            },
            { 
                t: "'Chantal knows nothing about technology.'", 
                rep: { "Dr. Wichtig": 5, "Chantal": -20 },
                m: 15, l: 0, a: 10, b: -10, 
                r: "You explain to the boss in technical terms why Chantal is lying. He nods, confused. 'Hm. Fine.' Chantal glares at you with pure hatred. Declaration of war accepted.",
                d: ["In technical terms", "Chantal claimed that I am blocking the boss's toilet seats. I explained to him why that is not true, with eleven abbreviations. Two of them exist. He nodded, and she looked at me as if she was memorising my face."] 
            },
            { 
                t: "'Yes, sorry about that.'", 
                rep: { "Dr. Wichtig": -10, "Chantal": 10 },
                m: 5, l: 5, a: 15, b: 20, 
                r: "You take it on the chin for a bit of peace. Chantal winks at you: 'Good boy.' You hate yourself for it.",
                d: ["Good boy", "Took the blame for the toilet seats, for a bit of peace, Chantal had told the boss it was me. 'Good boy', she said, and winked. I have my peace. It is a very quiet kind of peace."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_1",
		char: "Chantal",
        title: "The Filter Emergency",
        reqRep: { "Chantal": 20 },
        text: "Chantal storms up to your desk, holding her tablet like a mirror. 'Miller! Emergency! My picture in the Teams meeting looks completely washed out. The lighting in here is neon hell! Can you program a 'glow-up' filter straight into the webcam for me? I have a call with New York in a minute!'",
        opts: [
            { 
                t: "'You do not need a filter.'", 
                next: "path_chantal_flatter",
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "She stops and checks her reflection. 'Really? You think? ... True, actually you are right. Natural beauty and all that.' She leaves beaming. Problem solved by flattery.",
                d: ["Natural beauty", "Chantal wanted a glow-up filter in her webcam, before a call with New York. She does not need one, I said. She checked in the dark tablet and thought so too. Afterwards I looked in it myself. It did nothing for me."] 
            },
            { 
                t: "'I will install Snap Camera.'", 
                next: "path_chantal_gadget",
                rep: { "Chantal": 5 },
                m: 15, l: -5, a: 5, b: 5, 
                r: "You set up a virtual camera for her. She can now attend a meeting as a potato or with dog ears. 'OMG! You are a wizard!' She giggles and runs off.",
                d: ["As a potato", "Chantal now has a camera that lets her go to a meeting as a potato. Or with dog ears. She called me a wizard. There were nine serious people waiting in New York, and through the wall you could hear the potato welcoming them."] 
            },
            { 
                t: "'Stick a Post-it over the lens.'", 
                next: "path_chantal_tape",
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: -5, b: 10, 
                r: "'Eh? Then nobody can see me at all?' She looks baffled. 'You know nothing about personal branding.' She stalks off, offended.",
                d: ["Personal branding", "Stick a Post-it over the lens, that was my advice, Chantal thought she looked too pale on camera. But then nobody can see her. I know nothing about personal branding. She took the Post-it all the same, the whole pad."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_2a",
		char: "Chantal",
        title: "Health Food",
        reqRep: { "Chantal": 40 },
        reqStory: "path_chantal_flatter",
        text: "Chantal comes past with two cups. 'Hey! Here is a 'green detox matcha latte' for you. About the other day. You were right, my complexion was superb on the call. New York loved it.'",
        opts: [
            { 
                t: "'Is it organic?'", 
                rep: { "Chantal": 5 },
                m: 10, l: 10, a: -10, b: 5, 
                r: "'Of course! Hand-picked by moonlight!' You spend 10 minutes on superfoods together. No work gets done. Your social score climbs.",
                d: ["By moonlight", "Ten minutes with Chantal on the subject of green powder, it is picked by hand, at night. Is it organic, I had asked. That was all. In the end she sent me a list of seeds, the third one is for canaries."] 
            },
            { 
                t: "Accept it and drink bravely", 
                loot: "energy",
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "It tastes of meadow and algae. Chantal is smiling expectantly. 'Mmm, healthy!' you lie. Strangely, the energy is real.",
                d: ["Like meadow", "Chantal brought me a green latte, because I had told her {since} that she does not need a filter. It tastes of meadow, with algae. 'Healthy', I said. I was very wide awake after that and checked on my forearm if it was turning green."] 
            },
            { 
                t: "'Coffee, thanks.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Chantal waves it away, offended. 'Your funeral. The dog can have it.' She moves on. You stay with your dishwater.",
                d: ["The dog can have it", "Turned down Chantal's matcha latte and stayed with my coffee. Then the dog can have it, she said. I did not know she had one. His name is Turmeric, she showed me four photos."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_2b",
		char: "Chantal",
        title: "The Unboxing",
        reqRep: { "Chantal": 40 },
        reqStory: "path_chantal_gadget",
        text: "Chantal drops a parcel on your desk. 'You are the tech nerd. I ordered this 'smart water bottle' that lights up when I need to drink. The app is a nuisance though. Do you want it? I will go back to drinking out of a glass.'",
        opts: [
            { 
                t: "'Have you got doughnuts as well?'", 
                loot: "donut",
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Keep the bottle, I will take that doughnut you have got there.' Chantal laughs. 'Deal. You really are greedy.'",
                d: ["Greedy after all", "Chantal wanted to give me a water bottle that lights up when you are supposed to be thirsty. I asked for her doughnut. I got it. The bottle was still flashing in her handbag as she went down the corridor, she hissed at it."] 
            },
            { 
                t: "Accept the present", 
                rep: { "Chantal": 5 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Cool, thanks.' It is an €80 water bottle. You hack the firmware and set the glow to 'Matrix green'. A nice toy, which gives up after a few minutes...",
                d: ["Matrix green", "Was given Chantal's smart water bottle, 80 euros, and changed the firmware, after that it lit up green. It was beautiful. After a few minutes it went out. Water had got into it, they had not reckoned with that."] 
            },
            { 
                t: "'Electronic waste.'", 
                rep: { "Chantal": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Pff. I will bin it then.' She goes. €80 of hardware turned down, pride intact.",
                d: ["Electronic waste", "Turned down a water bottle that lights up, from Chantal, it had cost 80 euros. Electronic waste, I said. She threw it away. Now the bin in the corridor flashes every twenty minutes, and two people have had a drink because of it."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_2c",
		char: "Chantal",
        title: "The Tape Fail",
        reqRep: { "Chantal": 30 },
        reqStory: "path_chantal_tape",
        text: "Chantal is back. A huge strip of duct tape is stuck over her webcam. 'So I did what you said. Now the people in the meeting say my picture is black. Are they winding me up? Is this bullying?'",
        opts: [
            { 
                t: "Laugh in her face", 
                rep: { "Chantal": -15 },
                m: 2, l: 0, a: -10, b: 0, 
                r: "You laugh in her face. 'I hate IT,' she mutters, and leaves. So much for the friendship.",
                d: ["Laughed in her face", "Chantal had duct tape over her webcam, because I had recommended a Post-it to her {since}, and wondered why nobody could see her. I laughed. Too long. She hates IT, she said, and all the while the tape was sticking to her elbow."] 
            },
            { 
                t: "Explain and take the tape off", 
                rep: { "Chantal": 5 },
                m: 5, l: -5, a: 5, b: -5, 
                r: "You peel the tape off. The picture is back. Chantal marvels: 'Oh! It was the lighting, was it? Thanks, Miller!' She simply does not get it.",
                d: ["It was the lighting", "Peeled the duct tape off Chantal's camera, and the picture was back. It had been the lighting, she thinks. I nodded. There is still something stuck to the edge of the lens, in every meeting she has a little beard now."] 
            },
            { 
                t: "'The line is broken.'", 
                rep: { "Chantal": -5 },
                m: 5, l: 10, a: -5, b: 10, 
                r: "'Knew it! Bloody internet!' She runs off to shout at the provider. You have your peace. You have also created a monster.",
                d: ["The line is broken", "It is the line, I told Chantal, her camera was taped over with duct tape. She rang the provider and shouted. For an hour. The man apologised and credited her with three months."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_1",
		char: "Chantal",
        title: "The Insta Story",
        reqRep: { "Chantal": -20 },
        text: "Chantal is in your office unannounced, filming on her phone. 'And here, my loves, is the lair of the IT goblins! It smells of despair and cold pizza crust. Say hello to my followers!' She holds the camera right in your face.",
        opts: [
            { 
                t: "'Peace, everyone!'", 
                next: "path_chantal_sellout",
                rep: { "Chantal": 15, "Dr. Wichtig": -10 },
                m: 5, l: 10, a: 15, b: 10, 
                r: "You force a grin and throw the peace sign. Chantal squeals: 'OMG, the goblin is tame! #OfficePet'. Something in you dies.",
                d: ["The goblin is tame", "Chantal was filming in my office, it smells of pizza in there, she tells her people, and I grinned and put up two fingers. Now I am a tame goblin. I smelled my jumper. It was salami."] 
            },
            { 
                t: "Knock the phone away", 
                next: "path_chantal_glitter",
                rep: { "Chantal": -15 },
                m: 5, l: -5, a: 20, b: 5, 
                r: "You swat at the phone on reflex. She pulls it back. 'HELP! VIOLENCE!' The video cuts out. She glares at you. 'You will regret that, you freak.'",
                d: ["Help, violence", "Swiped at Chantal's phone, she was holding it in my face, for her followers. What I hit was the lamp. The video stops in the middle, all you can see is my hand, it is very big and coming closer."] 
            },
            { 
                t: "Block Wi-Fi for her phone", 
                next: "path_chantal_offline",
                rep: { "Chantal": -10 },
                m: 5, l: 5, a: -15, b: 0, 
                r: "You type a quick command. Her live stream freezes. 'Eh? No signal? MILLER?!' You just grin, satisfied, and turn away. The grin lasts until clocking-off time.",
                d: ["No signal", "Took Chantal's Wi-Fi away, with one line, she was broadcasting live from my office. Her picture froze, mouth open. She called for me, and I was sitting right there. I turned to the monitor and grinned at my reflection."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_2a",
		char: "Chantal",
        title: "The Glitter Attack",
        reqRep: { "Chantal": -40 },
        reqStory: "path_chantal_glitter",
        text: "After the break your desk is sparkling: keyboard, mouse, chair... all of it under a fine pink glitter dust. A note with a lipstick kiss sits beside it: 'For a bit more sparkle in your drab little life! xoxo'.",
        opts: [
            { 
                t: "Report it to the boss", 
                rep: { "Chantal": -2 , "Dr. Wichtig": -2 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "The boss just laughs. 'Oh come on, a bit of colour does this place good!' He takes Chantal's side. You are left standing there as the humourless killjoy.",
                d: ["A bit of colour", "There is pink glitter all over my desk, that was Chantal, and I reported it to the boss. He thought it was cheerful. After that there was some of it on his sleeve too. I said nothing, he was about to leave for a funeral."] 
            },
            { 
                t: "Revenge with duct tape", 
                req: "tape", 
                rep: { "Chantal": -15 },
                m: 10, l: -5, a: -20, b: 0, 
                r: "Like for like. You sneak over to her office and tape her stapler and her coffee mug to the desk. The glitter will never come off. Neither will the tape.",
                d: ["Stuck for ever", "Chantal scattered glitter over my desk, so I fixed her stapler and her mug to the desk with duct tape. There was still tea in the mug. She has to drink it with a straw now, and the tape is glittering, that was me."] 
            },
            { 
                t: "Throw the lot in the bin", 
                rep: { "Chantal": -5 },
                m: 15, l: -10, a: 30, b: 0, 
                r: "You bin the keyboard and mouse and fetch replacements from Stores. Weeks later you are still finding glitter in your eyebrows. Your rage has no bottom.",
                d: ["In the eyebrows", "Threw away the keyboard and mouse, they were pink with Chantal's glitter, and fetched new ones from Stores. The note with the lipstick kiss as well. I have washed my face, three times. When I frown there is still a little fall of it."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_2b",
		char: "Chantal",
        title: "Digital Counter-Attack",
        reqRep: { "Chantal": -40 },
        reqStory: "path_chantal_offline",
        text: "Chantal has taken her revenge. She has signed your email address up to the 'Daily Cat Facts' and 'Yoga for Seniors' newsletters. Your inbox is overflowing. She has also posted on the intranet that you only fix PC problems in exchange for chocolate today.",
        opts: [
            { 
                t: "Redirect her emails in retaliation", 
                rep: { "Chantal": -20 },
                m: 10, l: 0, a: -10, b: -10, 
                r: "You forward every email from 'Zalando' and 'Douglas' to the boss. That is wicked. Chantal has a very uncomfortable conversation coming.",
                d: ["Redirected", "I am getting daily cat facts now, that was Chantal, because of the Wi-Fi I had blocked for her {since}. In return her shoe orders go to the boss. He has already answered one of them and asked for a size smaller."] 
            },
            { 
                t: "Put up a sign: 'NO CHOCOLATE!'", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "You write an angry sign for your door. Your colleagues are disappointed. Your reputation as a grump is set in concrete.",
                d: ["No chocolate", "Chantal has written on the intranet that I only help in exchange for chocolate today. I put a sign on my door. Three people were already standing outside, with bars of it, and put them away again, one of them was nougat."] 
            },
            { 
                t: "Configure the spam filter", 
                m: 20, l: -5, a: 20, b: 0, 
                r: "It takes you 20 minutes to block the newsletters. Annoying, but doable. Chantal grins at you in the corridor.",
                d: ["Yoga for Seniors", "Spent twenty minutes blocking newsletters, Chantal has signed me up everywhere, for the cats and for Yoga for Seniors. I did one of the exercises first, the one with the neck. I have not quite got my head round to the front again."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_2c",
		char: "Chantal",
        title: "The Viral Cringe",
        reqStory: "path_chantal_sellout",
        text: "Chantal storms in, delighted. 'Miller! Your peace sign has 500 likes! People love the 'Grumpy Cat' vibe! Come on, we are doing a TikTok dance to 'Savage Love'! The boss is watching too!'",
        opts: [
            { 
                t: "'Only for a budget increase.'", 
                rep: { "Chantal": 5, "Dr. Wichtig": 5 },
                m: 10, l: 5, a: 10, b: 5, 
                r: "You drive a hard bargain. One dance for one new monitor. Chantal pays out of her own budget. Your soul is sold. The new monitor is 4K.",
                d: ["One dance, one monitor", "My peace sign has 500 likes, and Chantal wanted to dance. Only for a monitor, I said. She is paying. Now I have 4K and can see very precisely on it how I dance, it runs in a loop, 15 seconds."] 
            },
            { 
                t: "Join in and dance, goodbye dignity", 
                rep: { "Chantal": 20, "Dr. Wichtig": -15 },
                m: 15, l: 10, a: 30, b: 20, 
                r: "You dance as stiffly as a robot. Chantal cheers. The boss shakes his head in the background: 'I do not pay you to wiggle, Miller.' Your reputation as a serious admin is destroyed. Chantal adores you.",
                d: ["For wiggling", "Did a TikTok dance with Chantal, on account of a goblin, which is me. She cheered. The boss was watching and said he does not pay me to wiggle. My hip has been clicking ever since, you can hear it on the video, she thinks it is the beat."] 
            },
            { 
                t: "'Enough is enough.'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Oh nooo, do not be a spoilsport!' She sulks off. Your internet fame was a brief thing.",
                d: ["No dance", "No, I said, Chantal wanted to dance with me, for the internet. 500 people had liked me. An hour later it was 480. I caught myself pressing 'refresh'."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_1",
		char: "Chantal",
        title: "The Pile-On",
        reqRep: { "Chantal": -60 },
        text: "In the morning there are posters everywhere with an unflattering photo of you (eating a Döner with your mouth open). Under it, in pink: 'IT blocks innovation! #Blocker #Boomer #SadVibes'. Chantal stands beside them filming your reaction live for Insta.",
        opts: [
            { 
                t: "Tear the posters down in a fury", 
                next: "path_chantal_war",
                rep: { "Chantal": -15 },
                m: 5, l: -5, a: 20, b: 5, 
                r: "You rip the sheets off the wall. Chantal zooms in on your red face. 'Do you see the violence? The toxic masculinity?' She has content. You have rage.",
                d: ["With my mouth open", "Tore down posters, in front of Chantal's camera, they were all over the building, I am eating a Döner on them. She wanted my red face. One was hanging over the counter in the canteen, somebody had written 'Today with sauce' underneath."] 
            },
            { 
                t: "Lock her account 'by accident'", 
                next: "path_chantal_ban",
                req: "admin_pw", 
                rep: { "Chantal": -20 },
                m: 10, l: -5, a: -5, b: 10, 
                r: "Back at your desk you disable her AD user on 'suspicion of a bot network'. Chantal shrieks in the corridor: 'My access?!' The war moves to the digital.",
                d: ["Suspicion of a bot network", "Chantal is putting up posters against me, with a Döner and pink lettering, and I locked her account, by accident. Her scream could be heard on two floors. I gave the proper grounds for it, the form had a box for that."] 
            },
            { 
                t: "Stream a live apology", 
                next: "path_chantal_makeover",
                rep: { "Chantal": 15, "Dr. Wichtig": -5 }, 
                m: 5, l: 5, a: 20, b: 5, 
                r: "You look into her camera and say: 'I was a blocker. Chantal is right.' Chantal is thrown, then thrilled. 'Oh wow! Self-awareness! #CharacterArc'.",
                d: ["I was a blocker", "Apologised live to Chantal's followers, behind me a poster of me eating a Döner. She was so surprised that she forgot to be nasty. Self-awareness, she said. I went on to wave, but the broadcast was over by then."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_2a",
		char: "Chantal",
        title: "The Tribunal",
        reqRep: { "Chantal": -70 },
        reqStory: "path_chantal_war",
        text: "The canteen is full. Chantal is standing on a table delivering a tirade against you. At that exact moment Dr Wichtig walks in. He sees Chantal on the table and turns red. 'MS CHANTAL! GET DOWN! IS THIS A ZOO?!'",
        opts: [
            { 
                t: "'Yes, sir! You tell her!'", 
                rep: { "Chantal": -30, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -20, b: 0, 
                r: "You stay seated and enjoy the show. The boss takes Chantal apart. She runs out in tears and throws you a look that could kill. That was total war.",
                d: ["Is this a zoo", "Chantal was giving a speech against me in the canteen, on a table, and then the boss came in. I agreed with him. She ran out crying. She had left her marks on the table, two heels, right in my mashed potato."] 
            },
            { 
                t: "Lie to the boss and cover for her", 
                rep: { "Chantal": 40, "Dr. Wichtig": -20 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "You jump up: 'Wait, boss! That was my idea! An... er... agile stand-up exercise!' The boss stares at you. 'Miller, you are an idiot.' He walks off shaking his head. Chantal cannot close her mouth. 'You saved me? Why?'",
                d: ["An agile stand-up exercise", "Chantal was standing on a canteen table talking against me, and when the boss shouted at her I said it had been my idea. A stand-up exercise. I am an idiot, he says. Then I gave her my hand, the table was wobbling."] 
            },
            { 
                t: "Simply leave", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You leave the room. Not your circus, not your monkeys.",
                d: ["Not my circus", "Left the canteen, Chantal was up on a table in there giving a speech against me, and the boss was bellowing at her. I took my tray with me. I ate on the stairs, even there you could understand nearly all of it."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_2b",
		char: "Chantal",
        title: "The Marketing Blackout",
        reqRep: { "Chantal": -70 },
        reqStory: "path_chantal_ban",
        text: "Chantal is standing outside the boss's office in tears. 'I cannot post! Our campaign is dying!' The boss comes over to you: 'Miller! Why is the marketing network down? If this is your mistake, heads will roll!'",
        opts: [
            { 
                t: "'My mistake, boss. Wrong config.'", 
                rep: { "Chantal": 35, "Dr. Wichtig": -15 },
                m: 5, l: -5, a: 10, b: 30, 
                r: "You take the blame. The boss bellows: 'Incompetent!' You unlock her account. Chantal comes to you later, eyes red: 'Thank you. I thought I was out.' Peace.",
                d: ["Wrong config", "Chantal could not post any more, because I had locked her account {since}, and stood crying outside the boss's office. My mistake, I said. He bellowed. Later she came to me and thanked me. I gave her a tissue, it was the cloth for my glasses."] 
            },
            { 
                t: "Distract with technical waffle", 
                m: 10, l: 0, a: 0, b: 10, 
                r: "You talk about DNS propagation. Nobody understands a word. The account 'starts working again by itself'. The conflict carries on smouldering.",
                d: ["DNS propagation", "Explained to the boss why nothing works in Marketing, it is the DNS servers, that sort of thing spreads. Under the table I was unlocking Chantal's account while I talked. Then it suddenly worked again. She was looking at my hand, not at my face."] 
            },
            { 
                t: "'Chantal must have downloaded a virus.'", 
                rep: { "Chantal": -30, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -10, b: -5, 
                r: "You pin it on her. 'User error.' The boss believes you. Chantal is banned from posting. She holds your gaze a beat too long. You open your ticket system.",
                d: ["User error", "Chantal's account was locked, by me, and I told the boss she had downloaded a virus. Now she is not allowed to post at all. She looked at me for a long time. I opened a ticket, any ticket, and read the heading for a while."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_2c",
		char: "Chantal",
        title: "Project: Glow-Up",
        reqRep: { "Chantal": -50 },
        reqStory: "path_chantal_makeover",
        text: "Chantal appears in your office. She is not hostile any more, more... pitying. 'Okay, since you are behaving... we have to work on your image. Put this on.' She throws you a pink polo shirt with 'Team Love' across the front.",
        opts: [
            { 
                t: "'That is a step too far.'", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Pff. Stay ugly then.' She takes the shirt and goes. The ceasefire is thin.",
                d: ["Stay ugly then", "Chantal wanted to work on my image, with a pink polo shirt, 'Team Love' it says on the front. That was a step too far for me. Then I should stay ugly. She folded the shirt very neatly, with the lettering on top."] 
            },
            { 
                t: "'Fridays only.'", 
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "A compromise. She accepts graciously. 'Okay. Casual Friday is mine.' You have bought time.",
                d: ["Casual Friday", "Agreed with Chantal that I wear the pink shirt on Fridays only. 'Team Love'. She nodded graciously and hung it over the back of my chair. Now somebody sits behind me all day, in pink, without a head."] 
            },
            { 
                t: "Put the thing on without resisting", 
                rep: { "Chantal": 25 },
                m: 5, l: 10, a: 30, b: 0, 
                r: "You put it on. It strains across the stomach. Chantal claps: 'Slay! We have a mascot!' She posts a selfie with you in it. #BFF",
                d: ["We have a mascot", "Put on a pink polo shirt, 'Team Love', Chantal is working on my image. It is tight across the stomach. She took a selfie of the two of us. I got stuck taking it off, and Holger asked who was in there."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_good_1",
		char: "Chantal",
        title: "Excel for Influencers",
        reqRep: { "Chantal": 10 }, 
        text: "Chantal is standing over you with her MacBook. 'Miller, you speak fluent nerd. How do I make this cell go red when the budget for vegan snacks is over? It has to pop!'",
        opts: [
            { 
                t: "Set up conditional formatting", 
                rep: { "Chantal": 10 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "You set the formatting up. Chantal claps her hands. 'OMG, it is magic! You have saved my day!' She goes off happy.",
                d: ["It has to pop", "Made a cell go red in Chantal's spreadsheet as soon as the money for vegan snacks is used up. She clapped. The cell was red at once. She then changed the figure until it was white again, and left happy."] 
            },
            { 
                t: "'Buy a red pen.'", 
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "She pouts. 'Always so helpful, IT. I will ask the working student then.' A chance at credit, missed.",
                d: ["A red pen", "A cell that goes red by itself, that is what Chantal wanted. There are pens for that, I said. Now she is asking the working student. You can hear the two of them laughing. That working student used to be mine."] 
            },
            { 
                t: "'Watch, this is how it works...'", 
                rep: { "Chantal": 5 },
                m: 15, l: -5, a: 5, b: 0, 
                r: "You try to explain it to her. She switches off mentally after 10 seconds and nods along. 'Yeah, yeah, just do it.' She did say thank you, at least.",
                d: ["Conditional formatting", "Explained conditional formatting to Chantal, from the beginning, with examples. After ten seconds she was gone, only her head went on nodding. I explained it to the end. Holger took notes, he says he has finally understood it."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_good_2",
		char: "Chantal",
        title: "The Outfit Check",
        reqRep: { "Chantal": 30 }, 
        text: "Chantal looks you up and down. 'We have clients in the building shortly. That T-shirt with the 'There is no Place like 127.0.0.1' line... is that irony or do you mean it? You need an upgrade.'",
        opts: [
            { 
                t: "'Have you got something better?'", 
                rep: { "Chantal": 15 },
                m: 10, l: 5, a: 5, b: 5, 
                r: "She beams, rummages in a box and throws you a far too tight 'GlobalCorp Innovator' polo. You look dreadful. She is happy.",
                d: ["GlobalCorp Innovator", "My T-shirt was not smart enough for Chantal's clients, and I was given a polo shirt, 'GlobalCorp Innovator', far too tight. I am breathing with the top half. The clients said hello to me. One wanted to know what I innovate, and at that a button came off."] 
            },
            { 
                t: "'My clothes, my business.'", 
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "She raises her hands. 'It was only a tip. Don't shoot the messenger.' She trots off shaking her head.",
                d: ["My clothes", "My T-shirt says that there is no place like 127.0.0.1, and Chantal wanted me to change it. I kept it on. One of the clients got it. He opened his jacket, he was wearing the same one."] 
            },
            { 
                t: "'This is high fashion!'", 
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "She laughs. 'Okay, at least you own your cringe. Just stay behind the server cabinet when the clients arrive.'",
                d: ["Behind the server cabinet", "Explained to Chantal that my T-shirt is high fashion. She laughed. I am to stay behind the server cabinet as long as the clients are here. That is my place, I would have been there anyway, but now I was holding my breath as well."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_bad_1",
		char: "Chantal",
        title: "Hardware Aesthetics",
        reqRep: { "Chantal": -10 }, 
        text: "Chantal stands at your desk, irritated. 'That black box under my desk... the computer. It ruins the feng shui. Can you not spray it white? Or swap it for an iMac?'",
        opts: [
            { 
                t: "Push the PC further under the desk", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "You crawl under her desk and shove the tower right back into the corner. 'Out of sight, out of mind.' She is moderately satisfied.",
                d: ["Out of sight", "Chantal's computer is spoiling her feng shui, so I pushed it right back into the corner, on my knees. There was a salt crystal there. She says it has to be. I put it back, with the point to the east, just as it had been lying."] 
            },
            { 
                t: "'That is a company PC, not an ornament.'", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'God, you are uncreative,' she moans. 'I will stick rhinestones on it then.' (Please do not...)",
                d: ["Rhinestones", "A company PC in white, or an iMac straight away: no, I told Chantal. Then she will stick rhinestones on it. She already has some. They are on the ventilation slots, in the shape of a heart."] 
            },
            { 
                t: "Ignore her and carry on working", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "You act as though you have not heard her. She stands there snorting for another minute, then clacks away in a fury.",
                d: ["Heard nothing", "Chantal was standing at my desk, it was about the colour of her computer, and I acted as though I had not heard. A whole minute. I was typing. What I typed was 'go away go away', it was in the subject line of an email to Purchasing."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_bad_2",
		char: "Chantal",
        title: "The Priority Problem",
        reqRep: { "Chantal": -30 }, 
        text: "A ticket from Chantal pops up, priority CRITICAL: 'My second monitor has the wrong colour temperature! The blue is too cool!' You are in the middle of an actual server outage.",
        opts: [
            { 
                t: "Go over and click about for show", 
                rep: { "Chantal": 5 },
                m: 15, l: -5, a: 10, b: -5, 
                r: "You break off the work that matters, walk over and set the monitor 2% warmer. 'Much better!' she says. You want to cry.",
                d: ["Two per cent warmer", "Went over to Chantal in the middle of a server outage, her second monitor was too blue. I set it warmer, by two per cent. 'Much better!' On the way back the telephones were ringing in every office, I walked in time with them."] 
            },
            { 
                t: "Put the boss in CC: 'Please adjust the priority'", 
                rep: { "Chantal": -10, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: -5, 
                r: "You report the waste of resources to the boss. He agrees with you. Chantal sends you a Teams message full of hate.",
                d: ["Please adjust the priority", "Put the boss in CC, because Chantal's monitor is too blue, priority CRITICAL, while I had a server down. He agreed with me. Then she wrote to me. The message was so long that Teams cut it into three."] 
            },
            { 
                t: "Close the ticket: 'No technical fault.'", 
                rep: { "Chantal": -15 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "You close the ticket without mercy. Two minutes later Chantal is shouting down the corridor that IT is deliberately sabotaging the marketing department.",
                d: ["No technical fault", "Closed a ticket of Chantal's, her blue was too cool for her. No technical fault. Then she was shouting down the corridor that IT is sabotaging Marketing. Two doors opened. One closed again, and out of the other somebody nodded."] 
            }
        ]
    },
    // === EGON: THE KEEPER OF THE KEYS  ===
    {
        id: "rep_egon_story_1",
		char: "Egon",
        title: "Flooded Out",
        reqRep: { "Egon": 60 },
        text: "You come into the kitchenette. Egon is lying on his back under the sink in the dirty water, swearing quietly. His legs block the way to the coffee machine. He looks you over.",
        opts: [
            { 
                t: "'Give us the pliers!'", 
                next: "path_egon_handyman",
                rep: { "Egon": 15 },
                m: 20, l: -10, a: 5, b: 0, 
                r: "You throw your jacket aside and reach into the filthy water. Egon grins wide. 'Finally, somebody who works!' You fix the leak between you. A moment between men.",
                d: ["Give us the pliers", "Lay in the dirty water with Egon, under the sink, in my shirt. Between us we had the leak stopped after half an hour. He grinned. We stayed lying there for a while, it was not uncomfortable at all."] 
            },
            { 
                t: "'I will ring the emergency plumber.'", 
                next: "path_egon_official",
                rep: { "Egon": -5, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "Egon rolls his eyes. 'Typical pen-pusher. Never take any responsibility.' He packs up, irritated. The boss praises your 'adherence to process' later.",
                d: ["Emergency plumber", "The kitchenette was under water, Egon was lying in it, and I rang an emergency plumber, as one should. He packed up his pliers. The boss praises my adherence to process. The plumber was called Egon too, he is a cousin."] 
            },
            { 
                t: "'Ugh, I only wanted tea.'", 
                next: "path_egon_snob",
                rep: { "Egon": -15 },
                m: 2, l: 5, a: 0, b: 5, 
                r: "You step carefully over his legs. Egon spits into the bucket with contempt. 'Get out of my light, princess.' That did not land well.",
                d: ["Princess", "Stepped over Egon's legs, for a cup of tea, he was under the sink, there was water everywhere. He called me princess. After that the tea was not even hot. My socks got wet, the left one more."] 
            }
        ]
    },
    {
        id: "rep_egon_story_2a",
		char: "Egon",
        title: "Finale: A Matter of Trust",
        reqRep: { "Egon": 80 },
        reqStory: "path_egon_handyman",
        text: "Egon waves you into his cubbyhole. It smells of cleaning fluid and stale smoke. 'Listen. I am retiring soon. You are the only one here who is not a complete idiot.' He holds out a heavy old bunch of keys. 'For emergencies. Officially you do not have them.'",
        opts: [
            { 
                t: "'That is too much responsibility.'", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Egon shrugs. 'Suit yourself. The apprentice can have them then, once he is old enough.' He pockets them. Does he mean Kevin?",
                d: ["Once he is old enough", "Egon is retiring soon and wanted to give me his bunch of keys, for emergencies. Too much responsibility, I said. Then the apprentice can have them. Kevin locked himself in the lift today, I do not know how that was possible."] 
            },
            { 
                t: "'Is that even allowed?'", 
                rep: { "Egon": -20, "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 5, b: -10, 
                r: "Egon goes cold. 'Forget it. You are just one of them after all.' He throws you out. The trust has gone.",
                d: ["One of them", "Asked if that is allowed, when Egon held out his old bunch of keys to me. He put them away again. And yet we had been lying under the sink together {since}. He sent me out and locked up from the inside, with three different keys."] 
            },
            { 
                t: "Pocket them and nod, no words", 
                loot: "master_key", 
                rep: { "Egon": 20 },
                m: 5, l: -20, a: -30, b: 0, 
                r: "You take the bunch. Egon claps you firmly on the shoulder. 'Look after the place.' Every door in the building is open to you now.",
                d: ["Look after the place", "Egon has given me his bunch of keys, he is retiring soon, officially I know nothing about it. They weigh almost a kilo. I tried two doors. Behind the first there was a broom, behind the second another corridor."] 
            }
        ]
    },
    {
        id: "rep_egon_story_2b",
		char: "Egon",
        title: "Finale: Egon and the Tablet",
        reqRep: { "Egon": 60 },
        reqStory: "path_egon_official",
        text: "You meet Egon in the corridor. He is hammering at the new 'smart heating' panel on the wall with a sausage of a forefinger. 'Rotten thing! It is 12 degrees in here and this lump wants to do a firmware update first! I am freezing! You do it, you are IT!'",
        opts: [
            { 
                t: "'Hit it with the hammer.'", 
                req: "hammer",
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Egon grins for a second, then shakes his head. 'Too dear. The boss would take it off my wages.' A brief moment of fellowship.",
                d: ["Too dear", "With a hammer, I advised Egon, at twelve degrees the new heating wanted to do an update first. He grinned for a second. The boss would take it off his wages. Then we both stood in front of it and watched it get to three per cent."] 
            },
            { 
                t: "'I will get round the lock.'", 
                rep: { "Egon": 15 },
                m: 10, l: -5, a: -5, b: 5, 
                r: "You type in an admin override. The heating starts up at once. Egon beams: 'You are a wizard! Sod the regulations, warm is what matters!' Respect earned.",
                d: ["Warm is what matters", "The new heating wanted an update, Egon was freezing, and I got round the lock. It was warm at once. I am a wizard. He held his hands up to the display, and the display asked how many stars we would give it."] 
            },
            { 
                t: "'Update running... it takes 2 hours.'", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 10, b: -5, 
                r: "Egon groans. 'I will go down to the boiler room then.' He stamps off in a temper. Correct conduct. Nobody helped.",
                d: ["Two hours", "The update for the heating takes two hours, I told Egon, he wanted it warm. He went down to the boiler room. Those are the regulations. I waited in front of the panel, in my coat, at 98 per cent it started again from the beginning."] 
            }
        ]
    },
    {
        id: "rep_egon_story_2c",
		char: "Egon",
        title: "Finale: The 'Faulty' Valve",
        reqRep: { "Egon": 50 },
        reqStory: "path_egon_snob",
        text: "It has been 14 degrees in your office since this morning. You are shivering. Egon leans on his broom in the corridor looking very satisfied. 'Well. Your heating seems to be broken. Spare part comes... well... when the lorry comes. Could be a while.' He grins nastily.",
        opts: [
            { 
                t: "Repair it yourself", 
                req: "screw",
                m: 30, l: -10, a: -10, b: 0, 
                r: "You crawl under the radiator and bleed it yourself. Dirty work, and the room warms up. Egon looks disappointed that you could help yourself.",
                d: ["Bled it myself", "It was 14 degrees in my office, the heating is broken, says Egon, and I had stepped over his legs {since}. I bled it myself. Black hands, warm room. He took a long look at the radiator and then at the rag, that was my scarf."] 
            },
            { 
                t: "'Have this doughnut.'",
                rem: "donut", 
                rep: { "Egon": 10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You sacrifice your food. Egon takes it. 'Oh, look at that! Found the valve in my pocket after all!' The heating works again. Corruption wins.",
                d: ["The valve in the pocket", "Had Egon repair the heating for a doughnut, the spare part was supposed to come by lorry. He had it in his trouser pocket. The whole time. It was still warm when he screwed it in, and there is icing sugar on the valve now."] 
            },
            { 
                t: "'I am telling the boss!'", 
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 10, b: -5, 
                r: "'Go on then.' Egon is unmoved. He turns the corridor heating up full so that you can tell what you are missing. You carry on freezing.",
                d: ["Go on then", "Threatened to tell the boss that Egon will not repair my heating. So he turned it up in the corridor, as far as it goes. I worked with the door open, as near to it as the cable would reach. My front was hot."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_1",
		char: "Egon",
        title: "The Crossword",
        reqRep: { "Egon": 20 },
        text: "Egon is sitting on a crate in the boiler room chewing a pencil. 'Now then, you went to university. 6 across: 'Ancient reckoning device'. 6 letters. I tried 'PHONE', it does not fit.'",
        opts: [
            { 
                t: "Suggest 'SYSTEM'", 
                next: "path_egon_joke",
                rep: { "Egon": 15 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Egon gives a dirty laugh. 'System... aye, that is ancient and it does not reckon right either.' He actually writes it in. 'Wrong, and true all the same.'",
                d: ["Wrong, and true all the same", "Egon was sitting in the boiler room over a crossword, ancient reckoning device, six letters, and I suggested 'SYSTEM'. He wrote it in. That makes the Greek god of wine 'Dionysom', but we both stood by it."] 
            },
            { 
                t: "Suggest 'ABACUS'", 
                next: "path_egon_smart",
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Egon slaps his forehead. 'Abacus! That is the one. Those Greeks. Cheers, lad, there is something in that head of yours.' He scribbles it in.",
                d: ["Abacus", "An ancient reckoning device, six letters, Egon was short of that one, I was not. He slapped his forehead. With the pencil in his hand. He now has a line over one eye and thinks there is something in that head of mine."] 
            },
            { 
                t: "'Just google it.'", 
                next: "path_egon_google",
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Google... pff. People used to think for themselves.' Egon looks disappointed by your mental idleness.",
                d: ["In the old days", "Google it, I advised Egon, he was short of a word with six letters, for his puzzle. People used to think for themselves. He looked at his pencil as if that would be next."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_2a",
		char: "Egon",
        title: "The Prize",
        reqRep: { "Egon": 40 },
        reqStory: "path_egon_smart",
        text: "Egon catches you in the corridor, waving a magazine. 'I sent the puzzle in! And won! Only the consolation prize, mind, but a joy shared is a joy doubled.'",
        opts: [
            { 
                t: "'You keep it.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Suit yourself. I will tape the broom handle with it then.' He walks on, whistling.",
                d: ["Then I will tape the broom", "Egon won the consolation prize with my abacus, a roll of duct tape, and I said he should keep it. Now it is on the broom. He showed me where it had been broken, and then where it might still break."] 
            },
            { 
                t: "'Told you!'", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Aye, aye, Professor.' He pockets the tape. Arrogance does not go down well with Egon.",
                d: ["Professor", "'Told you', I said, when Egon let me know that he had won with the puzzle. He put the tape away again. He calls me Professor now and holds the door open for me, but only half way."] 
            },
            { 
                t: "Accept the prize", 
                loot: "tape",
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "He presses a roll of premium duct tape into your hand. 'Came in the DIY set. I have got plenty. Take it.'",
                d: ["A joy shared", "Egon sent in the puzzle I had helped him with {since}, and won the consolation prize. Half of it is mine. It was a roll of duct tape, he did not divide it, he gave it to me, he already had the other half."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_2b",
		char: "Egon",
        title: "Secret Knowledge",
        reqRep: { "Egon": 40 },
        reqStory: "path_egon_joke",
        text: "Egon waves you behind a pillar. 'Since you are so good at a bit of gossip... I found something. Third floor, gents, middle cubicle. The flush sticks, and behind it there is a void. Perfect for... breaks.'",
        opts: [
            { 
                t: "'The Chamber of Secrets?'", 
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Egon grins. 'That is the one. Initiates only.' There is a secret between you now.",
                d: ["Initiates only", "Egon knows of a void behind the middle cubicle on the third floor, for breaks, and let me in on it. I asked if there is a snake living there. He did not know the joke and said no, but a trainee once."] 
            },
            { 
                t: "Report it anyway", 
                rep: { "Egon": -20 },
                m: 5, l: 0, a: 5, b: -15, 
                r: "You report the void to facilities management. They brick it up. Egon never speaks to you again.",
                d: ["Bricked up", "Reported a void to Facilities Management that Egon had shown me, behind the toilet on the third floor. They bricked it up straight away. Egon had to carry the bricks. He did not look at me while he did it, not for a single one of them."] 
            },
            { 
                t: "Say thanks and use it", 
                m: 30, l: 20, a: -20, b: 0, 
                r: "You find the hideaway. A folding chair, old comics and absolute quiet. You skive for 30 minutes. Nobody finds you. Glorious.",
                d: ["A folding chair and comics", "Spent half an hour behind a toilet cubicle on the third floor, Egon has a folding chair there and old comics. Not a soul found me. In one of them somebody did the puzzle in 1987, in biro, and got it all right."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_2c",
		char: "Egon",
        title: "Uncharted Territory",
        reqRep: { "Egon": 30 },
        reqStory: "path_egon_google",
        text: "Egon holds out his ancient button phone. 'Tried to google, like you said. Now something is flashing and it beeps funny. Have I broken the internet?'",
        opts: [
            { 
                t: "'Only the alarm.'", 
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "You press two buttons. The beeping stops. Egon lets out a breath. 'Devil's work. Cheers.' He trusts you a shade more again.",
                d: ["Only the alarm", "Egon thought he had broken the internet, his phone was beeping, and I had told him to google something {since}. It was the alarm. It was set to 1999. Egon breathed out and wrapped the phone up in a handkerchief again."] 
            },
            { 
                t: "'Self-destruct!'", 
                rep: { "Egon": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Egon nearly throws the phone away. 'Idiot!' He works out that you are having him on. Bad atmosphere.",
                d: ["Self-destruct", "'Self-destruct', I shouted, when Egon's phone was beeping. He nearly threw it. Then he saw my face. He says I am an idiot, and the phone beeped as if it agreed with him."] 
            },
            { 
                t: "Explain that he is using WAP", 
                m: 10, l: 0, a: 5, b: 5, 
                r: "You explain mobile data as of 2005. He switches off. 'Just make it stop.' You fix it. The technology has annoyed him regardless.",
                d: ["Mobile data as of 2005", "Egon had been googling, on a phone with buttons, and I explained to him what WAP is. With a drawing. He only wanted it to stop. I switched it off, it played a little song before it went."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_1",
		char: "Egon",
        title: "Just Mopped",
        reqRep: { "Egon": -20 },
        text: "You are in a hurry to get to the server room. Egon is blocking the passage with his mop. The floor is dry and the yellow warning sign is standing there. 'No way through. Drying time: 20 minutes.' He grins nastily.",
        opts: [
            { 
                t: "Jump over it", 
                next: "path_egon_fail",
                rep: { "Egon": -5 },
                m: 2, l: 5, a: 10, b: 5, 
                r: "You take a run-up... and slip on the one wet patch. You land on your backside. Egon gives a dirty laugh. 'Break a leg, athlete!'",
                d: ["The one wet patch", "Jumped over the corridor Egon had mopped, it was dry, except for one patch. That is the one I landed on. 'Break a leg, athlete.' I was still on the floor saying I was fine when a sales rep stepped over me."] 
            },
            { 
                t: "Just walk through", 
                next: "path_egon_mess",
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "You ignore him and tramp across. Egon bellows: 'OI! That will streak!' You leave dirty prints behind you. The war has begun.",
                d: ["That will streak", "Walked along the corridor Egon had closed, twenty minutes of drying time. He bellowed. There were prints behind me, from the door to the server room, one could have found me by them. And he did."] 
            },
            { 
                t: "'It is dry!'" , 
                next: "path_egon_lecture",
                m: 10, l: -5, a: 10, b: 0, 
                r: "'Rules are rules, DIN 1234.' Egon delivers a 10-minute lecture on liability insurance. You arrive late and irritated.",
                d: ["DIN 1234", "The floor was dry, I told Egon so, and then he explained liability insurance to me for ten minutes. There are cases. One is about a man with a cake. I wanted to get to the server room and now know three sections by heart."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_2a",
		char: "Egon",
        title: "The Bin Strike",
        reqRep: { "Egon": -40 },
        reqStory: "path_egon_mess",
        text: "Your bin is overflowing. It smells of old banana. Every other bin in the office is empty. Only yours is not. Egon leans in the doorway. 'Well. Your bin was standing 2cm too far to the left. I cannot get the trolley to it. Health and safety.'",
        opts: [
            { 
                t: "Tip the rubbish into the corridor", 
                rep: { "Egon": -10, "Dr. Wichtig": -5 },
                m: 5, l: -5, a: 10, b: 10, 
                r: "Escalation. Now the rubbish is in the corridor. 'Oops, fell over.' Egon goes red with rage. There will be trouble with the building management.",
                d: ["Oops, fell over", "Egon will not empty my bin any more, it is two centimetres too far to the left, so I tipped it out in the corridor. Egon went red. The banana skin was lying where three offices could see it, and all three closed their doors."] 
            },
            { 
                t: "Shout at Egon", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "You bellow. Egon turns his hearing aid down. 'Cannot hear a thing, the ventilation is so loud.' Pointless.",
                d: ["Hearing aid", "Bellowed at Egon, because my bin is the only one that is full. He turned his hearing aid down. I went on bellowing, for a good while, and then he turned it up again and asked: 'Was there something else?'"] 
            },
            { 
                t: "Take the rubbish out yourself", 
                m: 15, l: -10, a: 10, b: 10, 
                r: "You carry your rubbish past the boss to the skip, demonstratively. Egon waves you off cheerfully.",
                d: ["To the skip", "My rubbish is not being collected any more, because I had walked across Egon's corridor {since}, so I took it down myself. Past the boss, slowly. He held the door open for me. I think he took it for a delivery."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_2b",
		char: "Egon",
        title: "Energy-Saving Measure",
        reqRep: { "Egon": -40 },
        reqStory: "path_egon_lecture",
        text: "Your second monitor is black. The plug has been pulled and secured with a cable tie. A note from Egon is stuck to it: 'Unauthorised appliance. See house rules, section 9.'",
        opts: [
            { 
                t: "Complain to the boss", 
                rep: { "Egon": -5 },
                m: 15, l: 0, a: 5, b: -5, 
                r: "The boss sighs. 'Settle it between yourselves, Miller. Do not trouble me with sockets.' No help from above.",
                d: ["Between yourselves", "Egon has pulled the plug on my monitor and secured it with a cable tie, house rules, section nine. I went to the boss. He does not want to be troubled with sockets. Then I read the house rules. Section nine is about bicycles."] 
            },
            { 
                t: "Cut the cable tie off", 
                m: 10, l: 0, a: 10, b: 0, 
                r: "You fiddle about with scissors for 10 minutes. The monitor is back. Egon got what he was after all the same.",
                d: ["Ten minutes of scissors", "Cut through a cable tie with a pair of craft scissors, Egon had secured my monitor plug with it. It was a good cable tie. After ten minutes it gave way, and so did the scissors. I kept his note, 'Unauthorised appliance'."] 
            },
            { 
                t: "Fetch an extension lead from the corridor", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "You run a trailing lead straight across the corridor. It is a trip hazard now. Egon will rage about that, and you have power.",
                d: ["A trailing lead", "My monitor has no power, because of Egon, and now there is a cable right across the corridor. Four people have stepped over it so far. One of them raised his hat as he did it. The fifth was Egon, I saw the light flicker."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_2c",
		char: "Egon",
        title: "The Warning Sign",
        reqRep: { "Egon": -30 }, 
        reqStory: "path_egon_fail",
        text: "A yellow warning sign saying 'Caution - Wet Floor' now stands permanently outside your office. Egon has also drawn a stick man on it falling flat on his face. There is a resemblance.",
        opts: [
            { 
                t: "Hide the sign",
                rep: { "Egon": -2 }, 
                m: 2, l: 0, a: 0, b: 0, 
                r: "You put it in the broom cupboard. 5 minutes later it is back. Egon has more stamina than you.",
                d: ["In the broom cupboard", "Hid the yellow warning sign outside my office, Egon has drawn a stick man on it, falling, and it is meant to be me. After five minutes it was back. I took it away twice more. The third time it had a brother."] 
            },
            { 
                t: "Paint over the drawing", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "You give the stick man a boiler suit and a broom. Now it is Egon going down. A small, childish win.",
                d: ["With broom and boiler suit", "On the warning sign outside my door a stick man is falling over, that is me, I had slipped on Egon's floor {since}. I drew him a boiler suit and a broom. The broom turned out well, it flies very nicely."] 
            },
            { 
                t: "Laugh it off", 
                rep: { "Egon": 5 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "You grin at Egon: 'Good likeness.' He grunts, surprised: 'He has got a sense of humour, at any rate.' The ice thaws by a millimetre.",
                d: ["A good likeness", "On Egon's new warning sign I am falling over, he drew me himself. A good likeness, I said. I have a sense of humour, he grunted. Later the little man had a hat on. I do not wear one, but it suited me."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_1",
		char: "Egon",
        title: "Ice Age",
        reqRep: { "Egon": -60 },
        text: "It is 8 degrees in your office. The radiator has been physically removed. All that is left on the floor is a note: 'Maintenance work. Duration: unknown.' Egon stands in the corridor spooning hot soup and grinning at you.",
        opts: [
            { 
                t: "Tamper with his clocking records", 
                next: "path_egon_sabotage",
                req: "admin_pw", 
                rep: { "Egon": -15 },
                m: 15, l: -5, a: 10, b: 10, 
                r: "You log into the HR system and delete last week's overtime. 'System fault,' you mutter. Egon will rage when he sees his payslip.",
                d: ["System fault", "Deleted Egon's overtime in the HR system, he has taken my radiator off the wall, it was eight degrees. With numb fingers, one hour after another. There were nine. He was standing outside eating soup, the steam came as far as my window."] 
            },
            { 
                t: "'I will mop the corridor for you!'", 
                next: "path_egon_slave",
                rep: { "Egon": 15 }, 
                m: 30, l: -20, a: 10, b: 0, 
                r: "You offer to do his job. Egon stops grinning. 'The whole corridor? With a toothbrush?' You nod, desperate. He throws you a brush. 'Get started.'",
                d: ["With a toothbrush", "My radiator has been unscrewed, so I offered Egon to clean the corridor for him. All of it, with a toothbrush. I got as far as the copier. On your knees you can see that the carpet was once blue."] 
            },
            { 
                t: "Steal his master key", 
                next: "path_egon_war",
                rep: { "Egon": -20 },
                m: 10, l: -5, a: 20, b: 10, 
                r: "You wait for your moment and pinch his bunch of keys off the cleaning trolley. The power is yours! Egon notices at once and bellows through the building. This will get ugly.",
                d: ["Off the cleaning trolley", "Eight degrees in the office, Egon has taken the radiator, and in return I stole the master key off his cleaning trolley. He noticed straight away. He was bellowing through three floors, and with every step I jingled in my pocket."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_2a",
		char: "Egon",
        title: "Walled In",
        reqRep: { "Egon": -80 },
        reqStory: "path_egon_war",
        text: "You want to leave the server room and the door will not move. A wooden beam has been nailed across it from outside. Egon calls through the door, muffled: 'Keys, or you stay in there until Christmas!' Outside, the boss's voice: 'Hello? Why is this door barricaded?'",
        opts: [
            { 
                t: "Drop Egon in it: 'HE LOCKED ME IN!'", 
                rep: { "Egon": -30, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 20, b: -20, 
                r: "The boss has the door forced. Egon gets a written warning. As he leaves he whispers: 'Keep an eye on your brake lines...' The war is total.",
                d: ["Brake lines", "Egon shut me in the server room, with a beam, because of the keys I had stolen from him {since}, and I called it out to the boss. A written warning. I am to keep an eye on my brake lines. I came by bus, he does not know that."] 
            },
            { 
                t: "'I am repairing the door!'", 
                rep: { "Egon": 35, "Dr. Wichtig": -15 },
                m: 10, l: 0, a: -5, b: 15, 
                r: "You cover for Egon. 'All fine, boss! I am testing the... structure!' The boss decides you are simple and leaves. Egon takes the beam off. 'Right. You are all right. Keys here, and we are square.'",
                d: ["The structure", "Testing the structure, I told the boss, there was a beam across the server room door, I was sitting behind it. He left. Egon took the beam down and got his keys. We are square. The beam is beech, he showed it to me."] 
            },
            { 
                t: "Push the keys under the door", 
                rep: { "Egon": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You give up. Egon opens the door, laughs at you and takes the keys. You are free.",
                d: ["Under the door", "Gave Egon his bunch of keys back, under the door, he had nailed me into the server room. The bunch would not go through. We had to take every key off separately, I pushed, he counted. 43."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_2b",
		char: "Egon",
        title: "The Rubbish Avalanche",
        reqRep: { "Egon": -80 },
        reqStory: "path_egon_sabotage",
        text: "You open your office. It is full. To the ceiling. Egon has tipped 3 years of waste paper into your office. He leans on the door frame. 'Well. My chip for the baler would not work today. Odd, is it not?'",
        opts: [
            { 
                t: "'I will put your hours back!'", 
                rep: { "Egon": 25 },
                m: 10, l: -5, a: 10, b: 20, 
                r: "You buckle. 'And I will add another 10 on top!' Egon nods. 'Good. I will clear it away then. It was only waste paper anyway.' Peace bought.",
                d: ["Ten hours on top", "My office was full to the ceiling with waste paper, three years of it, because I had deleted Egon's overtime {since}. He has it back, and ten more. Then he cleared it. Right at the bottom was my chair, and my jacket was still sitting on it."] 
            },
            { 
                t: "Set the rubbish alight", 
                rep: { "Egon": 5, "Dr. Wichtig": -20 },
                m: 5, l: 0, a: 20, b: 40, 
                r: "You hold a lighter to it. Egon goes pale. 'Are you insane?!' You put it out together. This has gone too far. A ceasefire out of pure fear of you.",
                d: ["A lighter", "Held a lighter to the waste paper Egon had filled my office with. We put it out together, with his coffee and mine. He has stopped saying anything. My eyebrows are shorter on one side."] 
            },
            { 
                t: "Work in the rubbish", 
                m: 60, l: -30, a: 30, b: 0, 
                r: "You shovel a path to the PC and work in the heap. Egon takes photographs for the caretakers' WhatsApp group. You have lost.",
                d: ["In the heap", "Dug myself a way through three years of waste paper to the computer, Egon had tipped it into my office. He is taking photos for the caretakers' group. I waved. Next to me lay the minutes of a meeting on using less paper."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_2c",
		char: "Egon",
        title: "Waste Separation 2.0",
        reqRep: { "Egon": -50 },
        reqStory: "path_egon_slave",
        text: "Egon arrives with a box of batteries, cables and banana skins. 'Since you like tidying up so much: here. Sort it. Properly, mind! Heaven help you if a battery ends up in the food waste.' He folds his arms and waits.",
        opts: [
            { 
                t: "'Come on, coffee first.'", 
                rep: { "Egon": 15 }, 
                m: 20, l: 10, a: -10, b: 5, 
                r: "You ignore the rubbish and fetch two cups. Egon hesitates, then accepts. 'Fine. Sorting afterwards though.' The ice is broken. The rubbish stays your problem.",
                d: ["Sorting afterwards", "Fetched two coffees first, Egon was standing there with a box of rubbish, batteries, cables, banana skins. He took his. Sorting afterwards, he says. We both looked at the box and drank very slowly."] 
            },
            { 
                t: "Sort it, meek and obedient", 
                rep: { "Egon": 20 },
                m: 30, l: -15, a: 15, b: 0, 
                r: "You sit there for 30 minutes sorting rubbish. Egon looks in now and then and nods. 'The lad can learn.' Rehabilitated. Your hands smell strange.",
                d: ["The lad can learn", "Spent half an hour sorting rubbish for Egon, there was a battery under a banana skin, that was the test. I found it. He nodded. My hands smell of something that does not really exist, fruit and electricity."] 
            },
            { 
                t: "'I am no binman.'", 
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Shame. I was just starting to think you were all right.' Egon tips the box out over your desk and goes. Back to square one.",
                d: ["Back to square one", "I am no binman, I told Egon, and yet I had wanted to clean the corridor for him {since}. He tipped the box out over my desk. One battery rolled to the edge, stayed there, and we both waited."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_good_1",
		char: "Egon",
        title: "Translation Help",
        reqRep: { "Egon": 10 }, 
        text: "Egon scratches his head and stares at the display of the new air-conditioning unit. 'Now then. It says 'FLT MNT REQ'. Does that mean the thing is about to explode, or does it just want attention?'",
        opts: [
            { 
                t: "'It means you have to change the filter.'", 
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Egon grunts in agreement. 'Thought as much. Devil's work, all these abbreviations. Cheers.' He heads off with his toolbox.",
                d: ["The filter", "Egon was standing in front of the new air conditioning, it wanted something in abbreviations, and I translated, it is the filter. He went off with his toolbox. Later the old filter was on my desk, on newspaper. I think it is a present."] 
            },
            { 
                t: "'It is becoming self-aware.'", 
                rep: { "Egon": -5 },
                m: 2, l: 5, a: 5, b: 0, 
                r: "Egon gives you a grim look. 'I am old, not stupid.' He turns round and tries brute force.",
                d: ["It is becoming self-aware", "It is becoming self-aware, I told Egon about the new air conditioning. He is old, not stupid. Then he hit it with his fist. 'Thank you', it said on the display, and at that we both took a step back."] 
            },
            { 
                t: "'I am no tradesman.'", 
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Helping each other has gone out of fashion round here,' he mutters, and presses buttons at random.",
                d: ["No tradesman", "I am no tradesman, I told Egon, he wanted to know what it says on the air conditioning. So he pressed buttons, all of them. On the first floor it got very warm. One door along it was snowing, says Gabi, but only briefly."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_good_2",
		char: "Egon",
        title: "Soft Gold",
        reqRep: { "Egon": 30 }, 
        text: "Egon is sweeping outside your office. When nobody is looking he slides a roll of three-ply toilet paper across your desk. 'From the board's toilet. The workforce only gets sandpaper. Keep it to yourself.'",
        opts: [
            { 
                t: "Accept with thanks", 
                rep: { "Egon": 10 },
                m: 2, l: 0, a: -10, b: 0, 
                r: "You hide the roll in your drawer sharpish. 'You are a true hero of the working class, Egon,' you whisper. He grins, proud.",
                d: ["Three-ply", "Egon slipped me a roll of toilet paper, three-ply, from the board. It is in the drawer, behind the cables. I called him a hero. I opened the drawer once, only to run a finger over it."] 
            },
            { 
                t: "'That is theft!'", 
                rep: { "Egon": -15 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "Egon snorts. 'Scratch your backside raw then, Mr Squeaky Clean.' He takes the roll away with him, annoyed.",
                d: ["Mr Squeaky Clean", "A roll of the soft paper from the board's toilet, Egon wanted me to have it. Theft, I said. He took it away again. An hour later I was in the toilet. I thought about him in there for a very long time."] 
            },
            { 
                t: "'Do you want a doughnut for it?'", 
                rem: "donut",
                rep: { "Egon": 15 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "A fair trade on the office black market. Egon takes the doughnut, you take the soft paper. Win-win.",
                d: ["A fair trade", "Gave Egon a doughnut and got a roll of three-ply toilet paper for it, from the board. We both looked left and right. He bit into the doughnut to check that it was genuine, and I peeled off one ply."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_bad_1",
		char: "Egon",
        title: "Climate Dictatorship",
        reqRep: { "Egon": -10 }, 
        text: "You are sweating in the office because the sun is hammering in. You have switched on your own desk fan. Egon marches in and simply pulls the plug. 'Fire risk! Private appliances without a TÜV mark are strictly forbidden!'",
        opts: [
            { 
                t: "Plug it back in as soon as he leaves", 
                rep: { "Egon": -10 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "The moment he is out of the door you plug it back in. Half an hour later Egon trips the breaker for the room from outside.",
                d: ["The breaker", "Egon unplugged my fan, no TÜV mark, and I waited until he had gone. Then it was running again. For half an hour. After that the power was off in the whole room, and out in the corridor somebody was whistling a tune."] 
            },
            { 
                t: "'It is brand new!'", 
                rep: { "Egon": -5 },
                m: 10, l: 0, a: 10, b: 0, 
                r: "You argue about fire safety standards for 10 minutes. He takes the fan away with him regardless. You carry on sweating.",
                d: ["Brand new", "Argued with Egon about fire safety for ten minutes, it was about my fan, and he took it away all the same. I am sweating. Through the door of his workshop I saw a calendar moving in there, page by page."] 
            },
            { 
                t: "Back down: 'Fine...'", 
                rep: { "Egon": 5 },
                m: 5, l: -5, a: 5, b: 0, 
                r: "You let him take the thing away to avoid the aggravation. Egon nods, condescending. 'Good. Safety first.'",
                d: ["Safety first", "Let Egon have my desk fan, it was easier that way. He nodded as one does to a dog. I folded myself a fan out of an invoice. It is for 1,200 euros, you could see that for a moment with every flap."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_bad_2",
		char: "Egon",
        title: "The Tripwire",
        reqRep: { "Egon": -30 }, 
        text: "Egon has fixed a loose LAN cable to the floor right outside your office door with three rolls of signal-red hazard tape. The door now opens halfway. He grins at you from a distance.",
        opts: [
            { 
                t: "Remove it with a Stanley knife", 
                rep: { "Egon": -10 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "You cut the tape away, laboriously. Egon calls from down the corridor: 'Criminal damage! That goes in a report!' Your door opens. The war climbs a step.",
                d: ["Criminal damage", "Cut up three rolls of hazard tape, with the Stanley knife, they were outside my door so that it only opens half way. Egon is reporting that. The door opens fully again. I still had a metre of it on my shoe, as far as the canteen."] 
            },
            { 
                t: "Fetch the boss: 'That is a fire escape route!'", 
                rep: { "Egon": -15, "Dr. Wichtig": 5 },
                m: 15, l: 0, a: -5, b: -5, 
                r: "The boss makes Egon take the tape off (health and safety). Egon is boiling, because he was shown up in front of the boss.",
                d: ["An escape route", "Fetched the boss, Egon had half taped up my door with hazard tape. That is an escape route. Egon had to pull it off himself, on his knees, and we stood beside him. He rolled it into a ball, a very tight one."] 
            },
            { 
                t: "Squeeze through it every day", 
                m: 2, l: 5, a: 15, b: 0, 
                r: "You ignore it and squeeze through the gap every day. It is monumentally irritating, and he never gets the satisfaction of a reaction.",
                d: ["Through the gap", "My office door only opens half way, Egon has slowed it down with hazard tape, and I squeeze through without a word. Sideways, stomach first. Once I got stuck. I then made a phone call in the door frame, as if that had been the idea."] 
            }
        ]
    },
    // === DR. WICHTIG: THE VISIONARY ===
    {
        id: "rep_ceo_story_1",
		char: "Dr. Wichtig",
        title: "Vision and Panic",
        reqRep: { "Dr. Wichtig": 60 },
        text: "Dr Wichtig waves you into his office. 'Miller! I have had a vision: walking meetings on treadmills!' Mid-sentence he goes pale and stares at his tablet. 'Oh God... The internet! There is a video... I am singing 'Barbie Girl'?! This is a deepfake attack by the competition! Miller, do something!'",
        opts: [
            { 
                t: "'I will delete it. Nobody has seen it.'", 
                next: "path_ceo_saved",
                rep: { "Dr. Wichtig": 15 },
                m: 10, l: -5, a: 5, b: -10, 
                r: "You take the tablet off him. 'Only a cache error, boss. I am cleaning up the Matrix.' You clear the history. He lets out a long breath. 'Miller, you are a rock in the surf. I will not forget this.'",
                d: ["Only a cache error", "Deleted a video of the boss singing 'Barbie Girl', he thinks it is an attack. I am a rock in the surf. On my way out I hummed the song. Then he was humming too, the second voice."] 
            },
            { 
                t: "'That was the 2018 Christmas party...'", 
                next: "path_ceo_shame",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "He turns red. 'OUT! And forget what you saw!' You told the truth and wounded his ego with it. Now he wants the evidence destroyed.",
                d: ["The 2018 Christmas party", "Dr Wichtig thinks the video in which he sings 'Barbie Girl' is fake, and I reminded him of the 2018 Christmas party. He went red. Out, he shouted. The wig was still on the shelf behind him, it had been combed."] 
            },
            { 
                t: "'The treadmills are a brilliant idea!'", 
                next: "path_ceo_treadmill",
                rep: { "Dr. Wichtig": 5 },
                m: 20, l: -10, a: 10, b: 5, 
                r: "He forgets the video instantly. 'Yes, exactly! Order three of them! Now! We will be the fittest company in the world!' The video is off the table. A hardware problem has taken its place.",
                d: ["Three treadmills", "The boss had a vision, meetings on treadmills, and in the same moment he found himself singing on the internet. I praised the treadmills. With that the video was forgotten. I am to order three. The salesman asked if it was for a gym."] 
            }
        ]
    },
    {
        id: "rep_ceo_story_2a",
		char: "Dr. Wichtig",
        title: "Finale: The Annual Review",
        reqRep: { "Dr. Wichtig": 80 },
        reqStory: "path_ceo_saved",
        text: "The boss is in a good mood. 'Miller! Ever since you saw off that 'cyber attack' (the video) discreetly, I have been sleeping better. You are a high performer. But you know how it is... the economy. I am afraid I cannot give you a pay rise.' He smiles apologetically.",
        opts: [
            { 
                t: "Produce the record of achievement", 
                req: "arg_list_1",
                loot: "contract", 
                rep: { "Dr. Wichtig": 20 },
                m: 15, l: -5, a: -10, b: 20, 
                r: "You present the list: overtime, servers saved, discretion. The boss nods, impressed. 'Numbers do not lie, Miller. I will give you 6% and the parking space right by the entrance.' An honest win.",
                d: ["Six per cent", "Put a list in front of the boss, with overtime and rescued servers, he was just about to give me no money. Now it is six per cent and the parking space by the entrance. I went and stood in it straight away, on foot, the car was still at the back."] 
            },
            { 
                t: "Negotiate without evidence", 
                rep: { "Dr. Wichtig": -2 },
                m: 15, l: -5, a: 10, b: 0, 
                r: "He sighs theatrically. 'I would love to, but my hands are tied. Do have a biscuit.' You leave with nothing.",
                d: ["A biscuit", "Asked for more money with nothing in my hand, and the boss sighed that his were tied. As he said it he held the plate out to me. It was a butter biscuit. One corner was missing, somebody before me had negotiated that."] 
            },
            { 
                t: "Produce the 'secret list'", 
                req: "arg_list_2",
                loot: "contract", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 5, a: -50, b: 15, 
                r: "You produce the PDF showing that the apprentice earns more than you. The boss goes chalk white. 'Er. That is a... system fault! We will correct that immediately, obviously! Say... 20% more? Right now?' He signs with a shaking hand.",
                d: ["Twenty per cent", "Showed the boss a list on which Kevin earns more than I do, and he went white. A system fault. I am getting twenty per cent more. His signature went over the edge of the paper and some way along the desk."] 
            }
        ]
    },
    {
        id: "rep_ceo_story_2b",
		char: "Dr. Wichtig",
        title: "Finale: Operation 'Men in Black'",
        reqRep: { "Dr. Wichtig": 50 },
        reqStory: "path_ceo_shame",
        text: "Dr Wichtig is wearing sunglasses in the office. 'Miller. That business the other day. I no longer trust the cloud. I want us to delete the internet. All the pictures from 2018, at the very least. Make a start.'",
        opts: [
            { 
                t: "'That cannot be done.'", 
                rep: { "Dr. Wichtig": -20 },
                m: 5, l: 0, a: 10, b: 20, 
                r: "'You are fired! ... No, wait, you know too much. You are demoted to changing toner!' The boss is your enemy from here on.",
                d: ["Demoted to toner", "Dr Wichtig wants me to delete the internet, at least the part from 2018. That cannot be done, I said. Fired, then not after all, I know too much. I am demoted to changing toner. That was me before as well, but without the title."] 
            },
            { 
                t: "'Look, a new chart!'", 
                m: 2, l: 5, a: 0, b: -5, 
                r: "You show him a colourful graphic. He forgets the internet for a while. 'Oh, the curve is going up! I like that.' Danger postponed.",
                d: ["The curve is going up", "The boss was sitting there in sunglasses and wanted the internet deleted, and I showed him a colourful chart. It goes up. He liked that. It was the outages, but all he asked about was the colour."] 
            },
            { 
                t: "'I am starting the deletion algorithm.'", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 10, a: 5, b: -10, 
                r: "You open a terminal and ping Google. 'You see, boss? All gone.' He nods, satisfied. 'Good. Nobody may see my... er... the company secrets.' It is quiet again. He has lost his mind.",
                d: ["All gone", "Deleted the internet, for Dr Wichtig, he is embarrassed because I had reminded him of a party {since}. I pinged Google. He watched the lines run. Then he took out his phone to tell his wife about it, in the chat, and it went through."] 
            }
        ]
    },
    {
        id: "rep_ceo_story_2c",
		char: "Dr. Wichtig",
        title: "Finale: The Accident",
        reqRep: { "Dr. Wichtig": 60 },
        reqStory: "path_ceo_treadmill",
        text: "Three treadmills stand in the server room. 'Miller! Test run! Connect your laptop and program on the move! Speed 10! Agility begins in the legs!' The boss presses the start button.",
        opts: [
            { 
                t: "Genuinely try to work", 
                m: 30, l: -20, a: 30, b: -10, 
                r: "You try to type while jogging. Your code looks like 'akhjdf874'. You sweat onto the keyboard. The boss is thrilled: 'Look at that energy!' Your life is hell from here.",
                d: ["akhjdf874", "There are three treadmills in the server room, I had praised them myself {since}, and now I was supposed to program while running. Speed ten. I wrote 'akhjdf874'. The boss was thrilled. It ran without errors too, I do not know what it does."] 
            },
            { 
                t: "Put Kevin on it", 
                rep: { "Kevin": -10, "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: 10, 
                r: "'Kevin is young, he can manage it.' Kevin now jogs 8 hours a day. He is fit and he hates you. You have your peace.",
                d: ["Kevin is young", "Kevin is now programming on the new treadmill, the boss wanted to see somebody do it. He is still running. If you call something to him he answers in half sentences. I put some water there for him, he keeps just failing to reach it."] 
            },
            { 
                t: "Join in and fall off on purpose", 
                m: 10, l: -5, a: 10, b: 5, 
                r: "You let the belt throw you off, theatrically. You land softly in a heap of cables. 'Workplace accident, boss!' He stops the machine. 'Right, perhaps it is too dangerous after all. Project halted.' You have saved IT.",
                d: ["Workplace accident", "Let the treadmill throw me off, on purpose, into a heap of cables. The boss has halted the project. Too dangerous. I stayed down a little longer than necessary, for effect, and then because a network cable had wound itself round my knee."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_1",
		char: "Dr. Wichtig",
        title: "The Big Picture",
        reqRep: { "Dr. Wichtig": 20 },
        text: "Dr Wichtig intercepts you. 'Miller! I need a dashboard for the board. One-pager. High level. Traffic-light system. I want to see that everything is green. Do you understand? Everything. Green.' His eyes twitch slightly.",
        opts: [
            { 
                t: "Show him the real, red live data", 
                next: "path_ceo_real_panic",
                rep: { "Dr. Wichtig": -5 },
                m: 15, l: -5, a: -5, b: 10,
                r: "You build him a link to the monitoring. It flashes red (server load) and amber (storage). The boss goes pale. 'Oh God... are we finished?' He looks shaken.",
                d: ["Are we finished", "Showed Dr Wichtig the real figures, he wanted an overview for the board in which everything is green. Red and amber. He sat down. He was holding on to the monitor with both hands, and the red shone in his face."] 
            },
            { 
                t: "Matrix code as a screensaver", 
                next: "path_ceo_cyber",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 5, a: 5, b: -15,
                r: "You install a terminal with green code running down it. It does nothing whatsoever. The boss stares at it, fascinated. 'That is it. That is the cloud. I can feel it.'",
                d: ["That is the cloud", "Gave the boss a screen with green code running down it, it has no function. He can feel it, he says, the cloud. He stood very close to it. When I left his lips were moving, I think he was reading along."] 
            },
            { 
                t: "Knock up a static green image", 
                next: "path_ceo_fake_green",
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: -5, a: -5, b: -10,
                r: "You open Paint and draw an enormous green dot. Underneath you write 'ALL SYSTEMS: GO'. The boss looks at it. 'Perfect. That is the clarity I need.'",
                d: ["Everything. Green", "Painted a big green dot in Paint, for the board, underneath it says 'ALL SYSTEMS: GO'. That is the clarity he needs, says Dr Wichtig. It is not quite round. On the left it has a bump, that is where Holger came in."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_2a",
		char: "Dr. Wichtig",
        title: "The Presentation",
        reqRep: { "Dr. Wichtig": 40 },
        reqStory: "path_ceo_fake_green",
        text: "The boss comes out of the board meeting beaming. 'Miller! Your green dot went down brilliantly! But the supervisory board is asking whether we could make the dot... more dynamic? Flashing, perhaps? For the synergy?'",
        opts: [
            { 
                t: "'That would eat too much performance.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: -5, b: -5,
                r: "'I see. Resource efficiency. Good point, Miller.' He nods, convinced. The lazy road wins.",
                d: ["Resource efficiency", "The supervisory board liked my green dot, now it is supposed to flash. That costs performance, I said. The boss wrote it down. I went back to my desk and put my feet up, that saves some too."] 
            },
            { 
                t: "Give him a laser pointer", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 0, a: -5, b: -10,
                r: "'Waggle it about on the screen, boss. That is interactivity.' He tries it and giggles like a child. 'Brilliant!'",
                d: ["Interactivity", "Gave the boss a laser pointer, so that the green dot I had painted {since} can move. He giggled. He sent it across the screen, then down the corridor, and there sat the dog. The dog did not want to leave after that."] 
            },
            { 
                t: "Build in an animated GIF", 
                rep: { "Dr. Wichtig": 15 },
                m: 10, l: 5, a: 10, b: -15,
                r: "You swap the image for a flashing GIF. The boss nods with reverence. 'Now it lives. That is digitalisation 4.0.' A small part of you dies.",
                d: ["Now it lives", "The green dot for the board is flashing, I have made a GIF out of it. Digitalisation 4.0, says the boss. He took off his glasses in front of it. I set it to one second, and after a while we were both blinking in time."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_2b",
		char: "Dr. Wichtig",
        title: "Panic Room",
        reqRep: { "Dr. Wichtig": 40 },
        reqStory: "path_ceo_real_panic",
        text: "The boss is standing in your office, shaking. 'I looked at the dashboard. There was an amber bar next to 'printer toner'. Do we have to file for insolvency? I have already rung my wife!'",
        opts: [
            { 
                t: "Rig the dashboard to all green", 
                rep: { "Dr. Wichtig": 20 },
                m: 5, l: -5, a: 5, b: -20,
                r: "You raise the warning threshold. Everything goes green. 'You see? Problem solved.' The boss beams: 'You are a magician, Miller!'",
                d: ["You are a magician", "Dr Wichtig was thinking of insolvency, because there was an amber bar on his overview, the toner. I raised the warning threshold. All green. The printer on the first floor prints in pale grey now, but that is not written down anywhere."] 
            },
            { 
                t: "'That is only a warning.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: 10, b: -5,
                r: "You explain the traffic-light system to him as though to a toddler. 'Amber only means: caution.' He breathes out. 'Phew. I thought it was like a reactor meltdown. Thank you, Miller.'",
                d: ["Amber means caution", "Explained to the boss what amber means, he had already rung his wife about the toner. I did it with a traffic light, made out of three coffee lids. He breathed out. He took the traffic light with him, it is on his desk, on amber."] 
            },
            { 
                t: "Offer coffee and lie", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 5, a: -5, b: -10, 
                r: "You hand him a coffee. 'All fine, boss. That is... er... the angle of the sun.' He relaxes instantly. 'Ah. Well then.'",
                d: ["The angle of the sun", "An amber bar on the overview I had shown the boss {since}, and he was shaking. I gave him coffee. That is the angle of the sun, I said. 'Ah.' He went to the window and looked out for a moment, to check."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_2c",
		char: "Dr. Wichtig",
        title: "The Chosen One",
        reqRep: { "Dr. Wichtig": 40 },
        reqStory: "path_ceo_cyber",
        text: "Dr Wichtig is wearing sunglasses now. In the office. 'Miller. Ever since I started seeing the code, I understand everything. We have to go deeper. Hack the competition! Or order pizza. Digitally, though!'",
        opts: [
            { 
                t: "'I am in.'", 
                loot: "energy",
                rep: { "Dr. Wichtig": 15 },
                m: 5, l: 10, a: 10, b: -15,
                r: "You type `ping google.de`. He marvels. 'Incredible.' He throws you a can of energy drink. 'Fuel for the mainframe.'",
                d: ["I am in", "The boss wears sunglasses now, he has seen green code, and wanted to hack the competition. I pinged Google. 'Incredible.' He threw me a can of energy drink. He does not see much with the glasses on, it hit the window."] 
            },
            { 
                t: "'Take the glasses off.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 2, l: 0, a: -5, b: 10,
                r: "He pushes the glasses up. 'Spoilsport. You have no vision.' The magic has gone.",
                d: ["No vision", "Asked Dr Wichtig to take off the sunglasses, it was in the office. He pushed them up and blinked. I have no vision, he says. After that he looked round as if somebody had moved the furniture."] 
            },
            { 
                t: "Order pizza through the app", 
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: 5, a: -10, b: -10,
                r: "You order pizza. The boss takes this for hacking. 'How did you materialise the food?!' He pays, out of sheer enthusiasm.",
                d: ["Pizza, digitally", "Ordered a pizza for the boss, with the app, he thinks it is hacking. How I had materialised the food, he wanted to know. He paid. The delivery man was still in the doorway, and the boss carefully touched his sleeve."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_1",
		char: "Dr. Wichtig",
        title: "The Time and Motion Study",
        reqRep: { "Dr. Wichtig": -20 },
        text: "Dr Wichtig is standing directly behind your office chair with a stopwatch, breathing on your neck. 'Miller, I have read that a mouse click may take no more than 0.4 seconds. That one took you 1.2 seconds. We need to work on your efficiency.'",
        opts: [
            { 
                t: "'The mouse is out of date.'", 
                next: "path_ceo_mouse",
                m: 10, l: 5, a: 0, b: 0,
                r: "'That is the latency, boss. Old hardware.' The boss frowns. 'A material defect? In my company? I will not tolerate that! I shall see to it.'",
                d: ["The latency", "The boss stood behind me with a stopwatch, 1.2 seconds for a mouse click, 0.4 are allowed. It is the mouse, I said. He will not tolerate that. He looked into its sensor and said 'You should be ashamed', I was not sure to whom."] 
            },
            { 
                t: "'I will click faster, boss!'", 
                next: "path_ceo_log",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: -10, a: 15, b: -10,
                r: "You hammer at the mouse like a woodpecker. Click-click-click. The boss nods, satisfied. 'You see? There you go. Motivation is everything.'",
                d: ["Like a woodpecker", "Dr Wichtig timed my mouse clicks, they are too slow, so I hammered. He was very satisfied. In the process I opened twelve windows and ordered a lawnmower, I noticed when the confirmation came."] 
            },
            { 
                t: "'I am not a robot!'", 
                next: "path_ceo_poster",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 15,
                r: "You turn round. 'Would you like to click?!' The boss steps back. 'Oho, temperament! That is unprofessional, Miller. Very bad for the chi of the office.'",
                d: ["Temperament", "Asked the boss if he would like to do some clicking himself, he was standing behind me with a stopwatch, breathing. He stepped back. Bad for the chi of the office. The stopwatch was still running, he stopped it out in the corridor and shook his head."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_2a",
		char: "Dr. Wichtig",
        title: "Motivation Offensive",
        reqRep: { "Dr. Wichtig": -40 },
        reqStory: "path_ceo_poster",
        text: "The boss comes back with an enormous poster under his arm. 'Miller, your negative aura is slowing the server down. We are putting this up.' He sticks a picture of a cat dangling from a branch ('Hang in there!') directly above your monitor.",
        opts: [
            { 
                t: "Tear it down as soon as he leaves", 
                m: 5, l: 0, a: -15, b: 5,
                r: "Rip. The poster lands in the bin. Relief, instantly. Heaven help you if he notices.",
                d: ["Rip", "A cat on a branch above my monitor, 'Hang in there!', the boss had put it up, because of my aura. When he had gone it went in the bin. Four strips of tape are left. Now I keep looking at the rectangle in between."] 
            },
            { 
                t: "'Thank you, I am cured.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -5, b: 10,
                r: "'Inspiring, boss. Truly.' He looks at you with suspicion. 'I can sense your cynicism, Miller. Cynicism is the rust on the gearbox of success.'",
                d: ["Rust on the gearbox", "Thanked the boss for the cat poster, I was cured, I said. He could sense my cynicism. Cynicism is the rust on the gearbox of success, he said, and he liked that so much that he wrote it on his hand."] 
            },
            { 
                t: "Leave it up and suffer", 
                m: 2, l: 0, a: 20, b: -10,
                r: "The cat stares at you. Every day. Every hour. Your rage grows beyond measure. The boss is pleased with the decor.",
                d: ["Hang in there", "There is a cat hanging from a branch above my monitor, that is a motivational poster from the boss, because I had told him {since} that I am not a robot. I left it up. It looks at me. It has one claw more on the left than on the right."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_2b",
		char: "Dr. Wichtig",
        title: "The Upgrade",
        reqRep: { "Dr. Wichtig": -30 },
        reqStory: "path_ceo_mouse",
        text: "Dr Wichtig slams a box onto your desk. 'Here! The fastest mouse in the world! RGB lighting, 12,000 DPI. I expect double the productivity from this!' It is a cheap Chinese model shaped like a racing car that flashes extremely brightly.",
        opts: [
            { 
                t: "Use it despite the eye strain", 
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: 0, a: 20, b: -15,
                r: "The thing is unergonomic and dazzles you. Your hand cramps after 5 minutes. The boss nods on his way past: 'Sleek!'",
                d: ["Sleek", "The boss has bought me the fastest mouse in the world, it is shaped like a racing car and flashes. I used it. After five minutes I had cramp in my hand and bright spots everywhere. It does not hoot, I tried."] 
            },
            { 
                t: "'Sadly it is faulty.'", 
                m: 5, l: 5, a: -5, b: 5,
                r: "You quietly nick the cable. 'Oh dear, boss. Cheap goods.' He sighs. 'One can rely on nothing any more. Take the old one.'",
                d: ["Cheap goods", "Nicked the cable of the boss's new mouse, it was flashing so brightly that I could no longer see the keys. Cheap goods, I said. He sighed, one can rely on nothing any more. Later it flashed once more in the drawer."] 
            },
            { 
                t: "Give it to Kevin", 
                rep: { "Kevin": 5, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Kevin loses it: 'Whoa! RGB!' The boss sees it later. 'Miller? Why does the apprentice have your high-performance hardware?!' Awkward.",
                d: ["12,000 DPI", "Gave the boss's racing car mouse to Kevin, it lights up in every colour. He said 'Whoa'. Then the boss saw it on his desk. It was only there for its service, I explained, and Kevin made an engine noise to go with that."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_2c",
		char: "Dr. Wichtig",
        title: "The Click Log",
        reqRep: { "Dr. Wichtig": -30 },
        reqStory: "path_ceo_log",
        text: "The boss hands you a stack of forms. 'Since you are clicking faster now, Miller, I would like to measure it. Please enter every mouse click on this list. With the time and the reason. For transparency.'",
        opts: [
            { 
                t: "'That costs more time than it saves!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 0, b: 20,
                r: "'Backchat? I see you are blocking progress.' He takes the sheets away with him, angry. That will cost you at the annual review.",
                d: ["For transparency", "I was supposed to enter every mouse click on a list, with the time and the reason, because I had been clicking so fast {since}. That costs more than it saves, I said. The boss took the sheets away again, angry, except for one, it was stuck to my elbow."] 
            },
            { 
                t: "Fill them in obediently", 
                m: 60, l: -30, a: 30, b: -20,
                r: "You spend an hour making tally marks. 'Click (close window)'. 'Click (open email)'. You can feel the will to live draining out of you. The boss files it away happily.",
                d: ["Click, close window", "Spent an hour writing down every mouse click, with the time and the reason, that is how the boss wants it. To write it down you have to change windows. That is another click. He filed it all away and hummed as he did it."] 
            },
            { 
                t: "Enter made-up data", 
                m: 10, l: 10, a: -5, b: -10,
                r: "You simply write '1000 clicks' and 'Reason: world domination'. The boss only skims it. 'Very good. Numbers matter.' With luck he will never read it properly.",
                d: ["Reason: world domination", "'1000 clicks', reason: world domination, that is what it says on the list the boss wanted from me. Numbers matter, he says. He punched holes in the sheet and filed it. The folder is labelled 'Motivation'."] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_1",
		char: "Dr. Wichtig",
        title: "The Dismissal",
        reqRep: { "Dr. Wichtig": -60 },
        text: "Dr Wichtig places a sheet of paper on your desk. 'Summary dismissal. Already signed. I only have to fill in the date. Give me ONE single reason why I should not do that this very moment. And do not come to me with 'competence'.' He draws his fountain pen.",
        opts: [
            { 
                t: "'I will do anything! Even the washing-up!'", 
                next: "path_ceo_slave",
                rep: { "Dr. Wichtig": 15 },
                m: 5, l: -10, a: 20, b: -20,
                r: "You crawl. 'I will change!' The boss pauses. A cruel smile appears. 'Anything? I see. Well now, that is an offer.'",
                d: ["Even the washing-up", "The dismissal was already on my desk, signed, only the date was missing, and I promised to do anything. Even the washing-up. At that the boss smiled. There were 19 cups in the kitchenette, so I made a start."] 
            },
            { 
                t: "'I know your browser history.'", 
                next: "path_ceo_blackmail",
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 5, a: -5, b: 5,
                r: "He freezes. The pen hovers over the paper. 'That... is a bluff.' You say nothing and smile meaningfully. He puts the pen away, slowly. 'We need to talk.'",
                d: ["The pen in mid-air", "I know his browser history, I told Dr Wichtig, he wanted to throw me out on the spot. I do not know it. The pen stopped in mid-air. We need to talk, he says. There is a blot on the paper, exactly where the date belongs."] 
            },
            { 
                t: "'Without me this place burns down.'", 
                next: "path_ceo_sabotage",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 15,
                r: "You laugh in his face. 'Who is going to fix the Wi-Fi? Kevin? Good luck.' The boss goes red. 'Are you threatening me?! We shall see about that!'",
                d: ["Good luck", "Laughed in the boss's face, he wanted to dismiss me on the spot. Who would do the Wi-Fi then, I asked, Kevin perhaps? He went red. Kevin was standing in the door, he had heard it all, and said: 'He has a point.'"] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_2a",
		char: "Dr. Wichtig",
        title: "The Stress Test",
        reqRep: { "Dr. Wichtig": -80 },
        reqStory: "path_ceo_sabotage",
        text: "The boss comes in like a thunderstorm and rips the main network cable out of the wall. Sparks fly. 'Right then, Mr Super-Admin! If you are so indispensable: repair that in 5 minutes! Otherwise you are out!' He starts the clock.",
        opts: [
            { 
                t: "'Oops, broken.'", 
                rep: { "Dr. Wichtig": -20 },
                m: 2, l: 0, a: -20, b: 30,
                r: "You simply cut the cable through. 'Well. Write-off. We will be needing outside help.' The boss screams: 'OUT!' He cannot sack you while the system is down, though. A dangerous game.",
                d: ["Cut through", "The boss ripped the main cable out of the wall, I was to repair it in five minutes, and I cut it through. He screamed. He cannot throw me out as long as nothing works. So I sat between two ends of a cable and held on to both."] 
            },
            { 
                t: "Call Kevin", 
                rep: { "Kevin": -10, "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: -5,
                r: "'Kevin! Teaching moment!' Kevin patches the cable. You stand beside him nodding importantly. The boss mutters: 'He can delegate, at any rate.' You are saved.",
                d: ["Teaching moment", "The boss gave me five minutes for the cable he had ripped out of the wall himself, because I had laughed at him {since}. I called Kevin. He patched, I nodded. I can delegate, the boss mutters, and Kevin wrote the word down."] 
            },
            { 
                t: "Repair it under pressure", 
                m: 10, l: -20, a: 10, b: -10,
                r: "You crimp the cable again with shaking hands. 'Done!' The boss checks the internet. It works. 'Hm. Lucky. Carry on.' The job is still yours. Your nerves are gone.",
                d: ["Five minutes", "Crimped a network cable again, the boss stood beside me with the clock, he had ripped it out of the wall. It works. Lucky, he says. My hands went on crimping for a while after that, first a biro, then the chocolate."] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_2b",
		char: "Dr. Wichtig",
        title: "The Lackey",
        reqRep: { "Dr. Wichtig": -50 },
        reqStory: "path_ceo_slave",
        text: "Dr Wichtig summons you with a bell (he has a bell for you now). 'Miller! My shoes are dusty. And after that you will sort my business cards by postcode. Chop chop! Show some gratitude!'",
        opts: [
            { 
                t: "Spit on them 'by accident'", 
                rep: { "Dr. Wichtig": -30 },
                m: 5, l: 0, a: -20, b: 40,
                r: "You spit on his expensive leather loafer. 'Oh! I was only polishing!' The boss aims a kick at you. 'OUT!'",
                d: ["Only polishing", "Spat on the boss's shoe, as if by accident, I was supposed to clean it. He has a bell for me now. He aimed a kick at me and lost the loafer doing it. It flew right into the business cards I was meant to sort afterwards."] 
            },
            { 
                t: "Clean the shoes and smile", 
                rep: { "Dr. Wichtig": 20 },
                m: 30, l: -10, a: 30, b: -30,
                r: "You kneel down. It is the low point of your career. The boss pats you on the head. 'Good Miller. The dismissal is off the table for now.' The job is saved. Of the pride there is nothing left.",
                d: ["Good Miller", "Cleaned the boss's shoes on my knees, because I had promised {since} to do anything. He patted me on the head. There is no more talk of the dismissal. I saw myself in the left shoe, quite clearly, it is good polish."] 
            },
            { 
                t: "'I am an IT admin!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 20,
                r: "You throw the cloth away. 'I think not!' The boss goes cold. 'Back to the PC then. And I am watching you!'",
                d: ["Chop chop", "Threw the cloth away, the boss had rung for me, about his dusty shoes. I am an IT admin. He is watching me now. Later the bell went again, I stayed in my chair, and Kevin got up."] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_2c",
		char: "Dr. Wichtig",
        title: "Hush Money",
        reqRep: { "Dr. Wichtig": -70 },
        reqStory: "path_ceo_blackmail",
        text: "The boss comes into your office and closes the door. He puts an envelope on the desk. 'Miller. I do not know what you think you know. But here is €50 of meal money. We forget about the dismissal, and you forget... the history.'",
        opts: [
            { 
                t: "Take the money as a ceasefire", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 5, a: -15, b: -10,
                r: "You take the envelope. 'What history, boss?' He breathes out. 'Good. Carry on.' There is a dirty secret between you. (Crisis averted).",
                d: ["Meal money", "Fifty euros in an envelope, from the boss, so that I forget his browser history. I took them. What history, I asked. That is even true, I have never seen one. On the outside of the envelope it said 'Food', with a smiley."] 
            },
            { 
                t: "'I want a new chair.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 10, l: 0, a: -5, b: 10,
                r: "'You are greedy, Miller.' He writes it down. 'The chair is ordered. Heaven help you if you talk!'",
                d: ["What colour", "The boss wanted to give me fifty euros to keep quiet, and I asked for a new chair. I am greedy. He wrote it down all the same. Then he asked what colour, and I was so surprised that I said 'any'."] 
            },
            { 
                t: "Raise the bluff: 'That is not enough.'", 
                rep: { "Dr. Wichtig": -15 },
                m: 5, l: 0, a: -5, b: 30,
                r: "He slams his fist on the desk. 'Enough! I will not be blackmailed! I am having IT audited!' Oops. Overplayed.",
                d: ["Not enough", "Told the boss that fifty euros is too little, and yet I know nothing at all about his browser history, I had only claimed that {since}. Fist on the desk. He is having IT audited now. He put the envelope back in his pocket."] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_good_1",
		char: "Dr. Wichtig",
        title: "Buzzword Bingo",
        reqRep: { "Dr. Wichtig": 10 }, 
        text: "The boss stops you in the corridor. 'Miller! I read in a magazine about 'hyper-agile cloud synergising'. We need that as well! Are our servers hyper-agile yet?'",
        opts: [
            { 
                t: "'That makes no technical sense.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "His smile disappears. 'You simply do not think visionarily enough, Miller. Always the naysayers.' He turns away.",
                d: ["Hyper-agile", "The boss wanted to know if our servers are hyper-agile, he has that out of a magazine, and I said it makes no sense. I do not think visionarily. The magazine was in the waste paper later, it was the free one from a chemist's."] 
            },
            { 
                t: "'Only if we use the blockchain.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "His eyes widen. 'Blockchain! Brilliant! Take that down for the next all-hands meeting!' He is thrilled. You may have just bought yourself extra work.",
                d: ["For the all-hands", "Advised the boss to do hyper-agile only with blockchain, it was a joke. 'Brilliant!' Now it is an item for the all-hands meeting, with my name after it. I then looked the word up, and the page wanted to sell me something."] 
            },
            { 
                t: "'Absolutely, boss. Fully synergistic.'", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: -5, a: -5, b: -5, 
                r: "He nods gravely. 'Excellent. I knew I could count on you. Carry on!' He walks off satisfied. Nothing done, points scored.",
                d: ["Fully synergistic", "Fully synergistic, I told the boss, he had asked me in the corridor if our servers are hyper-agile. He walked on satisfied. Holger was standing behind me with a delivery note and wanted to know if we have that in Stores."] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_good_2",
		char: "Dr. Wichtig",
        title: "Private IT Support",
        reqRep: { "Dr. Wichtig": 30 }, 
        text: "Dr Wichtig calls you into his office. He looks desperate. 'Miller, utmost discretion. My golf app on my private iPad has stopped syncing with my Rolex. This is an emergency!'",
        opts: [
            { 
                t: "Ask for something back: 'That will cost you.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: 0, b: 0, 
                r: "You ask for an extra day off. He grumbles. 'Outrageous. Very well.' He respects your negotiating.",
                d: ["A day off", "Asked for a day off in return for the boss's golf app, it had stopped speaking to his Rolex. He grumbled and then agreed. I may choose the day, he says, only not one on which he plays golf, there might be something again."] 
            },
            { 
                t: "'One restart, boss.'", 
                rep: { "Dr. Wichtig": 15 },
                m: 15, l: -10, a: -5, b: -10, 
                r: "You solve the problem in two minutes. The boss breathes out. 'You are my saviour. My handicap was at risk!' You are his secret hero.",
                d: ["The handicap", "Restarted the boss's iPad, his golf app would not get on with the watch. Two minutes. I am his saviour. He then showed me how he tees off, without a club, and hit the lamp doing it, it was still swinging when I left."] 
            },
            { 
                t: "'I am only responsible for company hardware.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 2, l: 0, a: 5, b: 15, 
                r: "He stares at you. 'I AM the company, Miller!' He prods at the iPad himself, furious. Not a good idea.",
                d: ["He is the company", "Only responsible for company hardware, I told the boss, it was about golf on his private iPad. He is the company, he said. Then he prodded at it himself. You could hear it clicking through the door for a long time, and at the end a woman's voice said: 'Please select a language.'"] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_bad_1",
		char: "Dr. Wichtig",
        title: "Micromanagement",
        reqRep: { "Dr. Wichtig": -10 }, 
        text: "The boss stands silently behind your chair watching you type. After two minutes he clears his throat. 'You are not using your little finger for the Shift key at all. That is inefficient.'",
        opts: [
            { 
                t: "'I work best this way.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Impervious to advice!' he snorts. 'This is why Germany gets nowhere.' He notes something on his clipboard.",
                d: ["The little finger", "The boss stood behind me and watched me type, I do not use my little finger for the Shift key. I work best this way, I said. That went on his clipboard. He himself writes with his whole fist."] 
            },
            { 
                t: "Pointedly google touch typing", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "You open a typing tutorial. He watches briefly. 'You see? Training on the job.' He is satisfied and you lose time.",
                d: ["asdf jkl", "Started a typing course in front of the boss, because my little finger was too lazy for him. Training, he says. It took a while, 'asdf jkl', over and over. In the end I got a certificate with a frog on it, he asked to see it."] 
            },
            { 
                t: "Endure it and nod", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: 15, b: 0, 
                r: "You force out a smile. 'I will practise, boss.' He pats you on the shoulder, patronising, and leaves. You are boiling inside.",
                d: ["I will practise", "Promised the boss to practise with my little finger, he had been watching me type for two minutes. He patted me on the shoulder. I then did use the finger, for the Escape key, very often and very hard."] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_bad_2",
		char: "Dr. Wichtig",
        title: "The Impromptu Speech",
        reqRep: { "Dr. Wichtig": -30 }, 
        text: "You are on your way to the toilet. The boss intercepts you. 'Miller! Good that I have caught you. I need a sounding board.' He delivers a 20-minute monologue on the 'philosophy of the agile hot beverage'.",
        opts: [
            { 
                t: "Sneak off without a word", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: -10, b: 10, 
                r: "While he has his eyes shut to form a thought, you turn quietly off into the corridor. He notices much later and is too proud to admit it.",
                d: ["Quietly off", "The boss was giving me a speech on hot beverages, I was on my way to the toilet, and when he shut his eyes I turned off. On tiptoe. When I came back he was still talking. There was a parcel courier in my place now."] 
            },
            { 
                t: "Listen and applaud", 
                rep: { "Dr. Wichtig": 10 },
                m: 25, l: 10, a: 5, b: -5, 
                r: "You lose half an hour of working time. The boss gets to feel like Steve Jobs. 'Good conversation, Miller!'",
                d: ["A sounding board", "Twenty minutes on the philosophy of the agile hot beverage, from the boss, I had really been on my way to the toilet. At the end I clapped. 'Good conversation, Miller!' I had not said a word. After that I ran."] 
            },
            { 
                t: "'My server is on fire!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -5, b: 15, 
                r: "You lie to escape. 'Always the excuses,' he mutters, offended, and lets you go. He says it quietly enough that you are meant to hear it.",
                d: ["In the wrong direction", "'My server is on fire', I shouted, so that the boss would stop his lecture on coffee. He was offended. The server room is on the left. I ran to the right, to the toilet, and he watched me go."] 
            }
        ]
    },
    // === FRAU ELSTER: THE KEEPER OF THE NUMBERS ===
    {
        id: "rep_elster_story_1",
		char: "Frau Elster",
        title: "The Stocktake",
        reqRep: { "Frau Elster": 60 },
        text: "Ms Elster is standing with a magnifying glass at the coffee machine. 'The coffee bean ratio does not comply with standard DIN-404. That is waste!' She produces her black notebook. You notice fine white hairs on her otherwise immaculate blazer.",
        opts: [
            { 
                t: "'Do you not have any hobbies?'", 
                next: "path_elster_audit",
                rep: { "Frau Elster": -15 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "She gives you an icy look. 'My hobby is efficiency. And I believe I have just found an inefficiency in your personnel file.' She writes your name down in red.",
                d: ["In red", "Did she not have any hobbies, I asked Ms Elster, she was checking the coffee beans with a magnifying glass, against DIN-404. Now my name is in her black notebook. In red. She underlined it with a ruler and then measured it once more."] 
            },
            { 
                t: "'Are those cat hairs?'", 
                next: "path_elster_cat",
                rep: { "Frau Elster": 15 },
                m: 15, l: 5, a: 5, b: 0, 
                r: "She freezes. Her face softens. 'That is Rüdiger. He moults terribly in winter.' She shows you 50 photographs on her phone there and then. You listen patiently. Ice broken.",
                d: ["Rüdiger is moulting", "There were white hairs on Ms Elster's blazer, and I asked if they are from a cat. His name is Rüdiger. Fifty photographs. In the twenty-first he is asleep on a file, there she handed me the magnifying glass so that I could see the paws."] 
            },
            { 
                t: "'I will fill in Form 7B.'", 
                next: "path_elster_frame",
                rep: { "Frau Elster": 5 },
                m: 10, l: -5, a: 10, b: -5, 
                r: "She nods, impressed. 'Good. Somebody who understands process at last. Come to my office later, I have a... technical matter.'",
                d: ["Form 7B", "The coffee bean ratio does not meet the standard, says Ms Elster, and I offered to fill in Form 7B. Nobody here has ever looked at me like that. I am to come to her office later. The form really exists, it has a box for miscellaneous."] 
            }
        ]
    },
    {
        id: "rep_elster_story_2a",
		char: "Frau Elster",
        title: "Finale: The Red Pen",
        reqRep: { "Frau Elster": 80 },
        reqStory: "path_elster_cat",
        text: "Big budget meeting. Ms Elster sits at the table like a judge. She holds her red pen over the line marked 'IT department', threatening. She looks at you. Your existence is on the table (and your new server).",
        opts: [
            { 
                t: "'We need that money!'", 
                rep: { "Frau Elster": -5 },
                m: 10, l: 0, a: 10, b: 0, 
                r: "She shrugs. 'Numbers do not lie. And your numbers are weak.' She cuts it by 20%. Well.",
                d: ["Minus twenty per cent", "We need that money, I said in the budget meeting, Ms Elster had her red pen over IT. Minus twenty per cent. I did not ask after Rüdiger. As I got up a cat hair fell off my sleeve, right onto our line."] 
            },
            { 
                t: "Ask after Rüdiger", 
                loot: "cat_pic", 
                rep: { "Frau Elster": 20, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -20, b: -10, 
                r: "You ask, loudly: 'Did Rüdiger cope with the diet?' She sighs theatrically. 'Oh, he suffers so!' She cuts the marketing budget instead. 'IT is essential.' She slides a photo of Rüdiger across to you, discreetly.",
                d: ["He suffers so", "Asked out loud in the budget meeting if Rüdiger is coping with the diet. He suffers. Ms Elster then cut Marketing instead of us. A photo came across to me under the table, he is sitting in front of an empty bowl and looking at you."] 
            },
            { 
                t: "'I know about your personal phone calls!'", 
                rep: { "Frau Elster": -30, "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 30, b: 20, 
                r: "Her look turns lethal. 'Insinuations? I am opening compliance proceedings immediately.' She cuts your budget entirely. The boss nods at her. That backfired.",
                d: ["Insinuations", "Threatened Ms Elster with her personal phone calls in the budget meeting, it was supposed to help. She crossed out the whole IT line, with a ruler. The boss nodded. The new server was in that line too, you could still read it under the red."] 
            }
        ]
    },
    {
        id: "rep_elster_story_2b",
		char: "Frau Elster",
        title: "Finale: A Confidential Matter",
        reqRep: { "Frau Elster": 70 },
        reqStory: "path_elster_frame",
        text: "Ms Elster waves you into her office and closes the blinds. 'This stays between us. My digital picture frame... it no longer shows Rüdiger. When I cannot see Rüdiger, I become... difficult. It is an unauthorised private device. Help me.'",
        opts: [
            { 
                t: "'Private hardware is forbidden.'", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "She goes red. 'Out! And forget the budget for the new printer.' You kept to the rules. What you made was a powerful enemy.",
                d: ["Private hardware", "Ms Elster had closed the blinds, her picture frame no longer shows Rüdiger, that is her cat. Private devices are forbidden, I said. Out. I can forget the new printer as well. Later the old one reported 'Paper empty', it was full."] 
            },
            { 
                t: "'Is the cat a little... fat?'", 
                rep: { "Frau Elster": -20 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Dead silence. 'Rüdiger is fluffy, not fat!' She throws you out. That was a fatal mistake.",
                d: ["Fluffy, not fat", "Asked Ms Elster in her own office if her cat is not a little fat. It went very quiet. And yet she had invited me there specially {since}. Then I was standing outside, still holding the screwdriver, and inside she was speaking kindly to the picture frame."] 
            },
            { 
                t: "'Formatting fixed. There he is again.'", 
                rep: { "Frau Elster": 15 },
                m: 20, l: -5, a: 10, b: -5, 
                r: "Rüdiger appears in HD. Ms Elster smiles (it is unsettling). 'He is so majestic. Thank you. I shall review your next expenses claim... favourably.'",
                d: ["Majestic", "Formatted Ms Elster's picture frame, with the blinds closed, now it shows Rüdiger again, in HD. She smiled. One of her canines shows when she does. She means to review my next expenses claim favourably, she made a note of that, in pencil."] 
            }
        ]
    },
    {
        id: "rep_elster_story_2c",
		char: "Frau Elster",
        title: "Finale: The Special Audit",
        reqRep: { "Frau Elster": 50 },
        reqStory: "path_elster_audit",
        text: "Ms Elster is sitting in YOUR chair when you come in. 'Good morning. In view of your disrespectful conduct I am carrying out a spot stocktake of your office supplies. Where are the 3 pens from Q1 2023?'",
        opts: [
            { 
                t: "'Have you not got a hairdresser's appointment?'", 
                rep: { "Frau Elster": -20, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 30, b: 20, 
                r: "That was too much. She writes a report for 'insubordination'. The boss summons you later. You now have a war on two fronts.",
                d: ["No hairdresser's appointment", "Ms Elster was sitting in my chair counting my pens, and I asked if she has not got a hairdresser's appointment. She wrote a report, and I had to go to the boss. When I came back my chair had been set very high, I cannot find the lever."] 
            },
            { 
                t: "Shout 'Fire alarm!' and hit the button", 
                m: 5, l: 5, a: 0, b: 30, 
                r: "You set off the alarm to escape the situation. Expensive, stupid, effective. Ms Elster runs out (with the file).",
                d: ["The red button", "Pressed the fire alarm, because Ms Elster was sitting in my chair looking for three pens from 2023. The whole building stood in the car park. She had the file with her. She looked at me across all the heads and went on counting."] 
            },
            { 
                t: "Apologise and fetch coffee", 
                rep: { "Frau Elster": 5 },
                m: 15, l: -5, a: 10, b: 0, 
                r: "You back down. 'I am sincerely sorry.' She sips the coffee. 'Very well. I shall leave it at a caution. But my eyes are everywhere.'",
                d: ["Three pens", "I am missing three pens from the first quarter of 2023, Ms Elster went through my desk because I had asked about her hobbies {since}. I apologised and fetched coffee. A caution. I signed for it with one of the three."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_1",
		char: "Frau Elster",
        title: "The Two-Cent Mystery",
        reqRep: { "Frau Elster": 20 },
        text: "Ms Elster is in the corridor, completely undone. She is tearing at her hair (a strand has come loose!). 'Miller! The petty cash! €0.02 is missing! I have counted it three times. If the balance sheet does not add up, I cannot sleep!'",
        opts: [
            { 
                t: "'Here, 2 cents.'", 
                next: "path_elster_coin",
                m: 2, l: 5, a: -5, b: 5, 
                r: "You rummage in your trouser pocket and hold out a coin. She stares at it as though it were radioactive. 'You want to... simply balance it out? Without a receipt?'",
                d: ["Without a receipt", "Two cents were missing from Ms Elster's petty cash, she was quite undone, and I held out a coin. Just like that, without a receipt. She did not touch it. We stood there, and after a while my arm grew heavy, from two cents."] 
            },
            { 
                t: "'What would Rüdiger do?'", 
                next: "path_elster_chill",
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Her look softens. 'Rüdiger? He would kick the coin under the sofa.' She smiles dreamily. 'He is such a little rebel.'",
                d: ["Under the sofa", "Ms Elster was looking for two cents and tearing at her hair, so I asked what Rüdiger would do. He would kick them under the sofa. She smiled. Then she pinned one strand back up, and another came down on the other side."] 
            },
            { 
                t: "'I will write a search script.'", 
                next: "path_elster_excel",
                rep: { "Frau Elster": 10 },
                m: 15, l: -5, a: 10, b: -5,
                r: "You open Excel. 'Let me have a go.' She watches over your shoulder, breathing hard. 'Do be careful with the macros!'",
                d: ["Careful with the macros", "Wrote a script for Ms Elster that searches the petty cash for two cents. She stood behind me, breathing. Every time I pressed Enter she held on to my shoulder. 1,400 rows went through, and she read every one of them along with it."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_2a",
		char: "Frau Elster",
        title: "Excel Magic",
        reqRep: { "Frau Elster": 40 },
        reqStory: "path_elster_excel",
        text: "Ms Elster beams at you. 'You found it! A rounding error in cell Z99! That is... beautiful. I have never seen anyone use VLOOKUP so elegantly.'",
        opts: [
            { 
                t: "'Data never lies.'", 
                loot: "energy",
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "'Here, take this energy drink. I confiscated it from Kevin. You need fuel for that brain.'",
                d: ["Fuel", "A rounding error in cell Z99, that was Ms Elster's two cents, my script found it. She gave me an energy drink, confiscated, from Kevin. He came past while I was drinking it and recognised the can, by a dent."] 
            },
            { 
                t: "'Call me the number whisperer.'", 
                rep: { "Frau Elster": 10 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "She giggles (!). 'Do not exaggerate. But yes, you have talent. Perhaps you should transfer to Financial Control?' Good God, no.",
                d: ["Number whisperer", "Ms Elster giggled, because I called myself the number whisperer, the two cents were in cell Z99. Then she wanted me for Financial Control. I walked past their door once. There was nothing to be heard, nothing at all, and yet they were all in."] 
            },
            { 
                t: "Invoice her: 'That will be a €50 consultancy fee.'", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 5, b: 10, 
                r: "Her smile disappears. 'Humour has no place in cash handling.' She goes back to work. Mood killed.",
                d: ["Net or gross", "Found two cents for Ms Elster and charged her fifty euros for it, as a joke. Humour has no place in cash handling. She was at the door already when she came back once more and asked if that was net or gross."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_2b",
		char: "Frau Elster",
        title: "The Journal Entry",
        reqRep: { "Frau Elster": 30 },
        reqStory: "path_elster_coin",
        text: "Ms Elster comes over with a form. 'I have posted your 2 cents as 'Extraordinary income from an employee donation'. Here is the receipt. Thank you. And never do that again, it disturbs my spreadsheets.'",
        opts: [
            { 
                t: "'Claim it against tax.'", 
                rep: { "Frau Elster": 2 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "She sighs. 'Tax law is no joking matter, Miller.' There is a faint smile with it, though. She secretly values your pragmatism.",
                d: ["An employee donation", "My two cents have been posted, as extraordinary income, Ms Elster brought me a receipt. She should claim it against tax, I said. No joking matter, she says. The corner of her mouth went up all the same, she covered it with the form."] 
            },
            { 
                t: "Eat the receipt", 
                rep: { "Frau Elster": -10 },
                m: 2, l: -5, a: -10, b: 10, 
                r: "You put the slip in your mouth. Elster shrieks: 'THAT WAS A DOCUMENT!' She runs off to produce a duplicate. You freak.",
                d: ["Not for consumption", "Ate the receipt for my two cents, in front of Ms Elster. It tastes of rubber stamp. She shrieked and ran off to make a duplicate. That one now says 'Not for consumption' at the top, with the date and a signature."] 
            },
            { 
                t: "'It will not happen again.'", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "She nods sternly. 'Good. Order must be kept. Even in chaos.' She files the receipt away. Being told off has never felt so much like approval.",
                d: ["A very wide spine", "Ms Elster has posted the two cents I had held out to her {since}, and I am never to do that again. I promised. She put the receipt in a new file. My name is on it, and the spine is very wide."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_2c",
		char: "Frau Elster",
        title: "Cat Content",
        reqRep: { "Frau Elster": 40 },
        reqStory: "path_elster_chill",
        text: "Ms Elster has forgotten the 2 cents. Instead she shows you a video on her phone. 'Do look. Rüdiger shredded a cardboard box yesterday. Is that not pure joy of life? I wish I were that wild.'",
        opts: [
            { 
                t: "'Better than Kevin at work.'", 
                rep: { "Frau Elster": 5, "Kevin": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "She actually laughs. 'Oh yes! Rüdiger is far more competent.' You spend 5 minutes gossiping about apprentices. That builds a bond.",
                d: ["Far more competent", "Rüdiger shreds a cardboard box, Ms Elster has a video of it. Better than Kevin at work, I said. She laughed out loud. Five minutes on apprentices. Then Kevin came in, with a cardboard box, and did not know why we both stopped."] 
            },
            { 
                t: "Back to work: 'I have to go.'", 
                m: 2, l: -5, a: 5, b: -5, 
                r: "She looks disappointed. 'I see. Yes, naturally. Duty calls.' The magic moment has passed.",
                d: ["I see", "Ms Elster wanted to show me her cat with a cardboard box, and I said I have to go. 'I see.' She put the phone away. I did not have to go at all. At my desk I then folded a box flat and thought of him."] 
            },
            { 
                t: "'A magnificent cat.'", 
                rep: { "Frau Elster": 10 },
                m: 10, l: 10, a: 5, b: 0, 
                r: "She beams. 'Yes, is he not? Thank you for listening. The others do not understand.' Accounts is on your side from now on.",
                d: ["A magnificent cat", "Watched a video of Rüdiger, he is shredding a cardboard box, with the sound on. A magnificent cat, I said. Ms Elster beamed. She would like to be that wild herself, she says. Later there was an envelope on her desk, it had not been opened, it had been torn open."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_1",
		char: "Frau Elster",
        title: "The Missing Receipt",
        reqRep: { "Frau Elster": -20 },
        text: "Ms Elster blocks your way, waving a file. 'Miller! Your 2019 travel expenses are missing a parking ticket for €1.50! That is tax fraud! If you do not produce it by midday, I am opening a special audit!'",
        opts: [
            { 
                t: "Throw the change at her feet", 
                next: "path_elster_coins",
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: -5, b: 5,
                r: "You rummage in your pocket and throw €2 down at her feet. 'There! Keep the change!' She stares at the coins on the floor in horror. 'That... is a bribe! And disrespect!'",
                d: ["Keep the change", "Ms Elster was missing a parking ticket from 2019, for 1.50 euros, and I threw some change at her feet. A bribe, she says. Neither of us wanted to bend down. One of the coins rolled under the copier, she made a note of that too."] 
            },
            { 
                t: "Knock up a new receipt", 
                next: "path_elster_fake",
                m: 10, l: 5, a: 5, b: 0, 
                r: "You go to the PC, open Photoshop and knock up a convincing parking ticket in 5 minutes. 'There, by email.'",
                d: ["With a crease", "Made a parking ticket in five minutes, from 2019, for 1.50 euros, Ms Elster had threatened me with a special audit. It turned out very nicely. Only the time was difficult, I no longer know when I parked in 2019."] 
            },
            { 
                t: "'I will look in the basement archive!'", 
                next: "path_elster_dust",
                rep: { "Frau Elster": 5 },
                m: 30, l: -10, a: 20, b: 0,
                r: "You spend 30 minutes in the dusty archive. You cough, you sweat, you hunt for a scrap of paper from 5 years ago. Ms Elster waits upstairs with her arms folded.",
                d: ["Half an hour of dust", "Looked for a parking ticket in the archive, 1.50 euros, from 2019, Ms Elster calls it tax fraud. Half an hour. I came across my own contract as well and read some of it. She was waiting at the top of the stairs with her arms folded."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_2a",
		char: "Frau Elster",
        title: "The Written Warning",
        reqRep: { "Frau Elster": -40 },
        reqStory: "path_elster_coins",
        text: "An official letter lies on your desk. 'Reprimand for improper transfer of funds and disruption of workplace harmony.' Ms Elster smiles coolly from the doorway. 'Order must be kept, Mr Miller.'",
        opts: [
            { 
                t: "Fake an apology", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'I am sorry.' She nods graciously. 'Insight is the first step towards improvement.' You make a fist in your pocket.",
                d: ["Insight", "There was a reprimand on my desk, because of the change I had thrown at Ms Elster's feet {since}. I am sorry, I said. She nodded graciously. In my trouser pocket I had my fist, and in my fist an old boiled sweet."] 
            },
            { 
                t: "Tear the letter up", 
                m: 2, l: 0, a: 5, b: 5,
                r: "You tear the paper up. Elster does not even flinch. 'The original is safe in the strongbox. That was only the copy for your file.' She has won.",
                d: ["Only the copy", "Tore up a reprimand from Ms Elster, before her very eyes, into eight pieces. The original is in the safe. Then she put the sticky tape in front of me, I still had to sign for it, and the box for that was on piece seven."] 
            },
            { 
                t: "Hide her stapler in revenge", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "You sneak into her office and put her stapler on the very top of the cupboard. She is short. She will never reach it. A childish win, and a sweet one.",
                d: ["On top of the cupboard", "Ms Elster's stapler is now on the very top of the cupboard, she has written me a reprimand. She is short. I had to climb on a chair myself. There was already a hole punch up there and a ruler, it seems I am not the first."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_2b",
		char: "Frau Elster",
        title: "CSI: Accounts",
        reqRep: { "Frau Elster": -30 },
        reqStory: "path_elster_fake",
        text: "Ms Elster arrives at your desk with a magnifying glass, carrying your printed fake receipt. 'Curious. The paper feels too new for 2019. And the typeface... is that Arial 11 or 11.5? I shall have it examined in the laboratory.'",
        opts: [
            { 
                t: "Panic and tip coffee over it", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 10, b: 5,
                r: "You knock your cup over 'by accident'. The receipt is ruined. 'Oops!' Elster shrieks: 'Destruction of evidence!' She can no longer prove a thing, though.",
                d: ["Destruction of evidence", "Ms Elster came with the magnifying glass, about the parking ticket I had knocked up {since}, and I tipped coffee over it. She shrieked. She hung what was left at the window to dry. Now it really does look as if it were from 2019."] 
            },
            { 
                t: "'You need new glasses.'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "'That is standard thermal paper, Ms Elster. Are your eyes getting worse?' She blinks, unsettled. 'Perhaps...'",
                d: ["Arial 11.5", "Asked Ms Elster if her eyes are getting worse, she had my home-made parking ticket under the magnifying glass. She blinked and polished her glasses for a long time. I looked at the floor. It is 11.5, you can see that straight away."] 
            },
            { 
                t: "Avoid confessing and flee",
                m: 2, l: 5, a: 0, b: 0, 
                r: "'Server emergency!' You run. She stands there analysing the pixels. A narrow escape.",
                d: ["Server emergency", "Ran away from Ms Elster, she was examining the typeface on a parking ticket I had made myself. Server emergency, I shouted. Then I was standing in the server room, and everything was running. I waited for a while and straightened a cable."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_2c",
		char: "Frau Elster",
        title: "Paperwork",
        reqRep: { "Frau Elster": -30 },
        reqStory: "path_elster_dust",
        text: "You place the crumpled, dusty parking ticket on her desk in triumph. 'There! €1.50! Are you satisfied now?' Ms Elster picks it up with her fingertips. 'It is creased. And there is a coffee stain. I shall have to iron it before I can file it.'",
        opts: [
            { 
                t: "'Rüdiger would eat it.'", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "You play the cat card. She smiles briefly. 'Yes... Rüdiger loves paper.' The situation is defused.",
                d: ["Rüdiger loves paper", "The parking ticket out of the archive was too creased for Ms Elster, she wanted to iron it first, and I said Rüdiger would eat it. She smiled. Briefly. In the photo she then showed me he is sitting on a hole punch."] 
            },
            { 
                t: "'Shall I iron it for you as well?'", 
                rep: { "Frau Elster": 10 },
                m: 10, l: -10, a: 15, b: 0,
                r: "You stand in the break room ironing a till receipt. Your colleagues laugh at you. Elster nods, satisfied: 'Very tidy, Miller.'",
                d: ["No steam", "Ironed a parking ticket in the break room, from 2019, for 1.50 euros. People laughed. Ms Elster was satisfied. Then somebody put his tie down in front of me as well, seeing that the iron was hot, and I did that too."] 
            },
            { 
                t: "'JUST FILE THE THING!'", 
                rep: { "Frau Elster": -5, "Dr. Wichtig": -2 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "You lose your nerve. She flinches. 'No call for that tone.' She punches the holes (crooked). Revenge in miniature.",
                d: ["Crooked holes", "Shouted at Ms Elster just to file the parking ticket, I had spent half an hour looking for it {since}. She flinched. Then she punched the holes, crooked, and looked at me while she did it. One of them goes right through the 1.50."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_1",
		char: "Frau Elster",
        title: "The Budget Embargo",
        reqRep: { "Frau Elster": -60 },
        text: "An email from Ms Elster (CC: boss, HR, caretaker): 'Owing to chaotic conditions in IT, the budget is frozen until further notice. Every pencil must be requested from me individually (Form 12-B, in triplicate).'",
        opts: [
            { 
                t: "'We will just nick office supplies then.'", 
                next: "path_elster_theft",
                rep: { "Frau Elster": -20 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "You organise a raid on the stores. Toner, paper, staplers. 'Help yourselves!' you call. This is anarchy.",
                d: ["Help yourselves", "Ms Elster has frozen the budget, every pencil needs a form, so we cleared out the stores. Toner, paper, staplers. It was a great muddle. I now have four staplers and not one staple."] 
            },
            { 
                t: "'I will fill in the requests...'", 
                next: "path_elster_forms",
                rep: { "Frau Elster": 15 }, 
                m: 30, l: -20, a: 20, b: 0,
                r: "For half an hour you fill in forms for a rubber. Ms Elster stands beside you timing it. 'Write more legibly!'",
                d: ["A rubber", "Spent half an hour filling in forms for a rubber, 12-B, in triplicate, the budget is frozen. Ms Elster timed it. On the third sheet I made a mistake, and for that I would have needed the rubber."] 
            },
            { 
                t: "Malicious compliance: 'I will send her ALL the logs!'", 
                next: "path_elster_spam",
                rep: { "Frau Elster": -10 },
                m: 20, l: -10, a: -5, b: 5,
                r: "You print the server logs of the last 10 years. 5000 pages. 'There, for your audit.' She is buried under paper. That is a declaration of war.",
                d: ["5000 pages", "Printed the server logs of ten years for Ms Elster, 5000 pages, for her audit, because she has frozen our money. I came with the sack truck. After that all you could see of her was her forehead, and it was moving slowly from left to right."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_2a",
		char: "Frau Elster",
        title: "The Needle in the Haystack",
        reqRep: { "Frau Elster": -80 },
        reqStory: "path_elster_spam",
        text: "Ms Elster enters your office without knocking. She looks tired and triumphant. 'I have read your 5000 pages. On page 4021, line 12, you ordered a mouse in 2018 and never put it on the inventory. That is misappropriation. I am calling Internal Audit.'",
        opts: [
            { 
                t: "'Misprint.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 20, b: 30, 
                r: "She does not believe you. The matter goes to the boss. It will sit in your file for ever.",
                d: ["Page 4021", "Ms Elster has read the 5000 pages I had brought her {since}, and on page 4021 there is a mouse missing from 2018. Misprint, I said. Now the boss has it. There was a bookmark in the pile, made of cloth, with a cat on it."] 
            },
            { 
                t: "'You read my logs? Data protection!'", 
                m: 10, l: 0, a: 0, b: 10, 
                r: "Stalemate. She hesitates. 'We are watching each other, Miller.' The cold war continues.",
                d: ["Stalemate", "I never put a mouse from 2018 on the inventory, it says so in my logs, and Ms Elster has read them. Data protection, I shouted. She hesitated. Now we are watching each other. Later in the kitchenette we were both stirring at the same moment."] 
            },
            { 
                t: "'I am an idiot! My mistake!'", 
                rep: { "Frau Elster": 30, "Dr. Wichtig": -10 }, 
                m: 10, l: 0, a: 10, b: 20, 
                r: "You bow your head. 'I lost it! I am unworthy!' You pay for the mouse yourself. She nods mildly. 'At least you own up to it.' Prosecution averted.",
                d: ["Unworthy", "Bowed my head before Ms Elster, over a mouse I ordered in 2018 and never entered. I am paying for it myself. She nodded mildly and wrote out a receipt. I think the mouse is at home, there is a clock radio standing on its cable."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_2b",
		char: "Frau Elster",
        title: "Bag Search",
        reqRep: { "Frau Elster": -80 },
        reqStory: "path_elster_theft",
        text: "Ms Elster and the security service are standing at the exit. 'Bag search! We are missing 5 packs of copier paper.' Your bag is suspiciously angular.",
        opts: [
            { 
                t: "Blame Kevin", 
                rep: { "Kevin": -20 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "'Kevin planted it on me!' They do not really believe you. Kevin gets questioned anyway. You are a terrible colleague.",
                d: ["The business with the chair", "At the exit they found five packs of copier paper in my bag, and I said that was Kevin. They questioned him. He confessed to everything, including some business with a swivel chair that nobody had known about."] 
            },
            { 
                t: "Hand it all back with a doughnut on top", 
                rem: "donut",
                rep: { "Frau Elster": 25 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You unpack. And add your break-time snack as 'interest'. 'I had... a moment of weakness.' She takes the doughnut. 'Very well. I shall forget this. Once.'",
                d: ["Interest", "Gave back five packs of copier paper, at the exit, in front of the security service, and put a doughnut on top, as interest. She will forget it once, says Ms Elster. She weighed the doughnut in her hand for a moment and then wrapped it in a form."] 
            },
            { 
                t: "Just run!", 
                m: 2, l: 10, a: -5, b: 50, 
                r: "You sprint past the gatehouse. You get away. Officially, a criminal in your own building.",
                d: ["2500 sheets", "Ran past the gatehouse with five packs of copier paper, Ms Elster wanted to look in my bag because I had raided the stores {since}. Paper is heavy. Then I was sitting behind the skips and had to go back in, my jacket was still upstairs."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_2c",
		char: "Frau Elster",
        title: "Procedural Error",
        reqRep: { "Frau Elster": -50 },
        reqStory: "path_elster_forms",
        text: "Ms Elster comes back with your requests. All of them are marked in red. 'You signed in blue pen. The rule is black (document authenticity). All of it again. And staple it straight this time.'",
        opts: [
            { 
                t: "Snap and eat the paper", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: -10, b: 20, 
                r: "You stuff the request into your mouth. She stares at you in horror. 'You are an animal.' She backs out of the room. Peace at last, and the taste of paper.",
                d: ["Like an animal", "My requests came back, all of them in red, because I had signed them in blue pen {since}, and I ate one. Ms Elster backed out of the room. The carbon copy tastes different from the original."] 
            },
            { 
                t: "Burst into tears", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "You break down. 'I cannot do this any more!' She looks embarrassed. 'Very well. I shall... I shall turn a blind eye. Keep the blue pen.' Pity works.",
                d: ["One tissue", "Cried in front of Ms Elster, because my requests are in blue and have to be in black. She is turning a blind eye. I may keep the blue pen. She gave me a tissue, a single one, and ticked it off on a little list."] 
            },
            { 
                t: "'Yes, Ms Elster.'", 
                rep: { "Frau Elster": 20 },
                m: 45, l: -20, a: 30, b: -10,
                r: "You write it all out again. 45 minutes of your life gone. She checks it. 'Better. Budget for one pencil is signed off.'",
                d: ["One pencil", "Spent three quarters of an hour writing out requests again, in black, and stapled them straight, as Ms Elster wants it. One pencil has been signed off. It came with the internal post. It is not sharpened, there is a separate form for the sharpener."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_good_1",
		char: "Frau Elster",
        title: "The Thrifty Type",
        reqRep: { "Frau Elster": 10 }, 
        text: "Ms Elster studies you at the printer. 'I have seen in the logs that you print your manuals double-sided and in greyscale by default. Exemplary.'",
        opts: [
            { 
                t: "'I only use half sheets, too.'", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "She raises an eyebrow. 'Sarcasm. How regrettable.' You have ruined the good mood.",
                d: ["Half sheets", "Ms Elster praised me at the printer, because I print double-sided and in grey. I only use half sheets, too, I said. How regrettable. She left, and at that moment the printer pulled in a sheet and tore it exactly down the middle."] 
            },
            { 
                t: "'Environmental protection and cost control.'", 
                rep: { "Frau Elster": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "A rare, genuine smile flickers across her face. 'If only marketing thought that way. Keep it up.' You are on the right track.",
                d: ["A rare smile", "I print double-sided and in greyscale, Ms Elster found that in the logs, and I said something about cost control. She smiled. Behind her somebody from Marketing was taking a poster out of the tray, all in pink, and held it in front of their stomach."] 
            },
            { 
                t: "'The colour cartridge is empty anyway.'", 
                rep: { "Frau Elster": 2 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Pragmatism born of necessity. Acceptable.' She returns to her files.",
                d: ["Born of necessity", "The colour cartridge is empty, that was the truth when Ms Elster praised me for printing in greyscale. Acceptable. She took it out, shook it next to her ear and then handed it back to me."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_good_2",
		char: "Frau Elster",
        title: "A New Toy",
        reqRep: { "Frau Elster": 30 }, 
        text: "Ms Elster is holding a small, glittering object. 'Mr Miller. Do look. A new collar for Rüdiger. With a GPS tracker. Can you set the app up on my phone?'",
        opts: [
            { 
                t: "'Sure, let me see.'", 
                rep: { "Frau Elster": 15 },
                m: 15, l: -5, a: -5, b: 0, 
                r: "You set the app up. Rüdiger is in the kitchen at this moment. Ms Elster is enchanted. 'You are a treasure, Mr Miller.'",
                d: ["Rüdiger is in the kitchen", "Set up the app for Rüdiger's new collar, with GPS, Ms Elster was enchanted. He was in the kitchen. We watched the dot for a while. Then it moved very fast into the hall, and she cried 'No!'."] 
            },
            { 
                t: "Raise data protection concerns", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'The servers are in China, Ms Elster.' She snatches the collar away. 'Rüdiger has nothing to hide!' Subject closed.",
                d: ["Nothing to hide", "Told Ms Elster that the servers for Rüdiger's new collar are in China. He has nothing to hide. That closed the subject. At the door she turned round once more and asked if they can see his weight there too."] 
            },
            { 
                t: "'Kevin can do it.'", 
                rep: { "Frau Elster": -2 },
                m: 2, l: 10, a: 0, b: 0, 
                r: "She wrinkles her nose. 'I am not entrusting Rüdiger's data to that apprentice. We shall leave it then.' Work saved, no credit earned.",
                d: ["Rüdiger's data", "Rüdiger has been given a collar with GPS, and Kevin can set up the app, I told Ms Elster. She will not give him the data. Kevin was standing next to us. He wanted to know who Rüdiger is and if he could have a collar like that himself."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_bad_1",
		char: "Frau Elster",
        title: "Stapler Inspection",
        reqRep: { "Frau Elster": -10 }, 
        text: "Ms Elster stands at your desk holding your stapler up. 'Inventory number 402-A. That belongs in Room 12. Why is it on your desk?'",
        opts: [
            { 
                t: "Apologise and take it back", 
                rep: { "Frau Elster": 5 },
                m: 10, l: -5, a: 10, b: 0, 
                r: "You stand up and carry the stapler two rooms along in person. Ms Elster nods. 'Order must be kept.' Your patience is being tested.",
                d: ["Number 402-A", "Carried a stapler two rooms along, inventory number 402-A, Ms Elster came with me. There is a table in Room 12, nothing else. I put it down there. She moved it a little until it was straight and then switched off the light."] 
            },
            { 
                t: "'I have always had that one!'", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "'Custom and practice does not exist here!' She confiscates the stapler without mercy. You will be folding your papers from now on.",
                d: ["Custom and practice", "Ms Elster has taken my stapler away, it belongs in Room 12, and yet I have always had it. I fold my papers over at the corner now. Twice, then they hold. One of them ended up looking like a swan, I handed it in like that."] 
            },
            { 
                t: "Simply ignore her", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "You just carry on typing. She snorts, takes the stapler and adds you to her blacklist.",
                d: ["Room 12", "Carried on typing while Ms Elster stood beside me holding up my stapler, it belongs in Room 12, she said. She snorted and took it with her. I am on her blacklist now. All I had been typing was spaces, four lines of them."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_bad_2",
		char: "Frau Elster",
        title: "The Stopwatch",
        reqRep: { "Frau Elster": -30 }, 
        text: "You come back to your desk with a coffee. Ms Elster pointedly clicks a stopwatch. '7 minutes and 43 seconds for a hot drink. The allowance for screen breaks is 5 minutes.'",
        opts: [
            { 
                t: "'I WORK PAST 16:30 AS WELL!'", 
                rep: { "Frau Elster": -10, "Dr. Wichtig": 5 },
                m: 5, l: -5, a: 20, b: 5, 
                r: "You get loud. She does not so much as blink. 'Unpaid overtime is a compliance risk. I am reporting that to HR.'",
                d: ["7 minutes 43", "Bellowed that I work past half past four as well, Ms Elster was timing how long I take over a coffee. She is reporting that too now. The stopwatch went on running, she timed the bellowing along with the rest."] 
            },
            { 
                t: "Down the coffee and get straight to work", 
                rep: { "Frau Elster": 10 },
                m: 2, l: -10, a: 15, b: -5, 
                r: "You swallow the hot coffee in one. It burns your tongue. She is satisfied. 'Exemplary.'",
                d: ["In one go", "I take seven minutes and 43 seconds over a coffee, Ms Elster has timed it, so I drank it in one go. It was hot. 'Exemplary.' I wanted to answer, but my tongue would not do an S."] 
            },
            { 
                t: "'The machine had to heat up.'", 
                rep: { "Frau Elster": 2 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "She writes it down. 'Technical failure. Acceptable, if borderline.'",
                d: ["The machine had to heat up", "Ms Elster was standing at my desk with the stopwatch, five minutes are allowed, I had taken nearly eight. The machine had to heat up, I said. Borderline. Later she was standing at the coffee machine, clicking the watch again."] 
            }
        ]
    },
    // === MARKUS: THE CLOSER ===
    {
        id: "rep_markus_story_1",
		char: "Markus",
        title: "Markus in Attack Mode",
        reqRep: { "Markus": 60 },
        text: "Markus intercepts you and straightens his tie. 'Miller! Good that I have spotted you. I am off to the big client in a minute. I need admin rights to get round the firewall. The client wants to see our 'cloud AI' (which we do not have). Build me something!'",
        opts: [
            { 
                t: "'I will build you an HTML dummy.'", 
                next: "path_markus_success",
                rep: { "Markus": 15 },
                m: 20, l: -10, a: -10, b: 10, 
                r: "You throw together a web page that blinks and displays 'Loading data...'. Markus slaps your back, hard. 'Good man! That is mindset! See you on the yacht!'",
                d: ["Loading data", "Built Markus a web page that blinks and says 'Loading data...', he wants to show it to a big client as AI. He slapped me on the back, hard. See you on the yacht. I still have the window open here, it is loading."] 
            },
            { 
                t: "'Security risk. No.'", 
                next: "path_markus_failure",
                rep: { "Markus": -10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Markus snorts with contempt. 'Typical IT. Naysayers! People like you are why Germany makes no revenue!' He storms off, furious.",
                d: ["Cloud AI", "No admin rights for Markus, he wanted to get past the firewall, for an AI that we do not have. I am why Germany makes no revenue. He stormed round the corner, his tie followed a little later."] 
            },
            { 
                t: "'Just sell him Excel as AI.'", 
                next: "path_markus_joke",
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus stops. His eyes light up. 'Excel... with macros? That is genius! 'Quantum Sheets'! Cheers, Miller!' He runs off. Oh no.",
                d: ["Quantum Sheets", "Just sell him Excel, I advised Markus, a client wanted an AI. His eyes lit up. Then he ran off. I called after him that it was a joke, but he already had the phone to his ear."] 
            }
        ]
    },
    {
        id: "rep_markus_story_2a",
		char: "Markus",
        title: "Finale: Commission",
        reqRep: { "Markus": 80 },
        reqStory: "path_markus_success",
        text: "Markus comes into your office. He is wearing sunglasses (indoors). 'Miller. They signed. 10 million in volume. The client was thrilled by the loading bar. I am getting a bonus you could buy a house with.' He puts a heavy bottle on the desk.",
        opts: [
            { 
                t: "Ask for a cut: 'I want 10%.'", 
                rep: { "Markus": -10 },
                m: 10, l: 0, a: 20, b: 10, 
                r: "Markus laughs, cold. 'Do not push it, keyboard jockey. Be glad they let you work here.' He takes the bottle away with him. Greed is punished.",
                d: ["Ten per cent", "Ten million, the client has signed, because of the web page I had built for Markus {since}. I wanted ten per cent. At that he took the bottle away again. He was wearing sunglasses indoors and walked into the door frame with them."] 
            },
            { 
                t: "'I am only doing my job.'", 
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "Markus shrugs. 'Your loss. More for me.' He walks off shaking his head. You have your integrity. You do not have whisky.",
                d: ["More for him", "Markus has sold a loading bar of mine for ten million and wanted to give me a heavy bottle. I am only doing my job, I said. More for him. There is still a round mark from it on my desk."] 
            },
            { 
                t: "Take the bottle", 
                loot: "scotch_bottle", 
                rep: { "Markus": 20 },
                m: 5, l: -20, a: -30, b: -20, 
                r: "It is a 30-year-old single malt. 'For the nerves,' Markus winks. 'We understand each other.' The 'inner circle' has a new member.",
                d: ["For the nerves", "Got a bottle of whisky from Markus, thirty years old, the client took the loading bar for an AI. I am in the 'inner circle' now. As far as I can see that is Markus and me and the bottle, and it is behind the toner."] 
            }
        ]
    },
    {
        id: "rep_markus_story_2b",
		char: "Markus",
        title: "Finale: Lost Revenue",
        reqRep: { "Markus": 50 },
        reqStory: "path_markus_failure",
        text: "Markus slams the door first, then his folder onto your desk. 'The client pulled out. He wanted to see innovation, all I could show him was security protocols. Do you know what you have just cost this company?!'",
        opts: [
            { 
                t: "'Well. No skill, no deal.'", 
                rep: { "Markus": -20 },
                m: 5, l: 5, a: -10, b: 10, 
                r: "One word too many. 'You want to be careful, Miller. The wind can turn.' You now have an enemy in Sales.",
                d: ["No skill, no deal", "Markus has lost the big client, because I had not given him admin rights {since}, and then I went and laughed as well. The wind can turn, he says. His folder was still here. In it were security protocols and a golf glove."] 
            },
            { 
                t: "'Rules are rules.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus waves the subject away. 'Bore.' He leaves to go and bribe somebody on a golf course.",
                d: ["Bore", "Markus has lost his client, all he could show him was security protocols. Rules are rules, I said. He waved it away and went off to play golf. The door was still open, I closed it, quietly."] 
            },
            { 
                t: "'I saved us from a lawsuit.'", 
                rep: { "Dr. Wichtig": 5, "Markus": -5 },
                m: 10, l: 0, a: 10, b: -5, 
                r: "'Pff. Lawyer talk. Success needs risk!' He is still furious. The point has landed all the same.",
                d: ["Lawyer talk", "Markus slammed the door open, the client has pulled out, and I said I had saved us from a lawsuit. He was still angry when he left. Outside I then heard him asking somebody what a lawsuit like that actually costs."] 
            }
        ]
    },
    {
        id: "rep_markus_story_2c",
		char: "Markus",
        title: "Finale: Quantum Sheets",
        reqRep: { "Markus": 65 },
        reqStory: "path_markus_joke",
        text: "Markus leans against the door. 'Miller! Excel was a smash! The client thought the coloured cells were neural networks. We have the contract! But now we actually have to build it. Can you teach Excel AI?'",
        opts: [
            { 
                t: "Give the job to Kevin", 
                rep: { "Kevin": -10, "Markus": 5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Kevin can do it.' Kevin is now sitting in tears in front of a spreadsheet with 10,000 rows. Markus is satisfied.",
                d: ["10,000 rows", "Markus has sold Excel as AI, and now somebody has to build it. Kevin can do it. He was sitting in tears in front of a spreadsheet with 10,000 rows. I showed him how to make a cell yellow, after that it went better for a while."] 
            },
            { 
                t: "'Sure, it will take 2 years though.'", 
                rep: { "Markus": 10 },
                m: 5, l: 10, a: -5, b: 0, 
                r: "'Good. I will have been promoted long before then.' He winks. The problem has been moved into the future.",
                d: ["Two years", "Markus has a contract for 'Quantum Sheets', that is Excel, and I am supposed to teach it AI. Two years, I said. He will have been promoted by then. I put it in the calendar, with a reminder a week before."] 
            },
            { 
                t: "'That was a joke!'", 
                rep: { "Markus": -5 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "'Not funny. Now I have to explain to the client why the AI crashes when you divide by zero.' He leaves, stressed.",
                d: ["By zero", "Told Markus that Excel as AI was a joke, I had made it {since}, and he sold it. Not funny. Now he has to explain to the client why you cannot divide by zero. He came back once more and asked why."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_1",
		char: "Markus",
        title: "The Laser Emergency",
        reqRep: { "Markus": 20 },
        text: "Markus stands in front of you clicking frantically. 'Miller! My presenter is dead! I am pitching to the board in 5 minutes! Without the laser pointer I am naked! Make it light up!'",
        opts: [
            { 
                t: "'Only the batteries.'", 
                next: "path_markus_battery",
                rep: { "Markus": 10 },
                m: 5, l: -5, a: 5, b: 0, 
                r: "You swap in batteries from your drawer. Markus presses the button. A red dot appears on your forehead. 'Boom! Headshot! Cheers, Miller! You are a lifesaver!'",
                d: ["Headshot", "Markus had to be with the board in five minutes, and his laser pointer was dead. I gave him batteries out of my drawer. The first red dot was on my forehead. Holger, who was just coming in, went straight behind the printer."] 
            },
            { 
                t: "'Use the phone app.'", 
                next: "path_markus_app",
                m: 5, l: 5, a: -5, b: 0, 
                r: "You show him the remote app. 'Modern and sustainable.' Markus stares at his phone. 'Wow. Tech voodoo. That will impress the old boys. Good call!'",
                d: ["Tech voodoo", "Markus' laser pointer would not work, so I showed him that he can move his slides on with his phone. He practised straight away, on the screen in the corridor. The canteen menu ran back and forth on it until somebody shouted 'Stop!', at lasagne."] 
            },
            { 
                t: "'That will be a €5 express fee.'", 
                next: "path_markus_cash",
                rep: { "Markus": 5 },
                m: 2, l: 5, a: -10, b: 0,
                r: "Markus stops and grins. 'Ah! A capitalist! I like it.' He slaps a fiver on your desk. 'Batteries. Now.'",
                d: ["Express fee", "Got five euros from Markus, for two batteries, he had to be with the board in five minutes. I am a capitalist, he likes that. The batteries were from the remote control in the meeting room, it only ever shows the one channel now."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_2a",
		char: "Markus",
        title: "The VIP Lounge",
        reqRep: { "Markus": 40 },
        reqStory: "path_markus_battery",
        text: "Markus steers you into his office (the one with the carpet). 'The pitch was a home run! And that was purely down to your batteries. Sit down. Want an espresso from my private machine? None of that canteen sludge.'",
        opts: [
            { 
                t: "Ask about gadgets", 
                loot: "stressball",
                rep: { "Markus": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "'Sure! Here, take the stress ball from the last trade fair. 'Squeeze the Deal'. Suits you.'",
                d: ["Squeeze the Deal", "There is a carpet in Markus' office, and I asked him about gadgets there, he had been to the board with my batteries {since}. I got a stress ball. I squeezed it all the way back, every second time it squeaks."] 
            },
            { 
                t: "Accept and take it easy", 
                m: 20, l: 15, a: -20, b: 0, 
                r: "The espresso is strong and good. You talk about cars for 20 minutes. This is the good life.",
                d: ["Torque", "Sat with Markus for twenty minutes, with an espresso from his own machine, as thanks for the batteries. He likes to talk about cars. I kept saying 'torque'. Once too often, then he wanted to know how much mine has."] 
            },
            { 
                t: "'Got to work.'", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Markus shakes his head. 'You have the mindset of an employee, Miller. Shame.' You go back to your grey office.",
                d: ["The wrong mindset", "Markus wanted to make me an espresso, in his office, the one with the carpet, and I said I have got to work. I have the mindset of an employee, he said. That is what I am. By then my own coffee was cold and had a skin on it."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_2b",
		char: "Markus",
        title: "Digital Native",
        reqRep: { "Markus": 40 },
        reqStory: "path_markus_app",
        text: "Markus comes over with his tablet. 'The app was a smash! The board thought I had programmed it myself. But now... how do I get Netflix on it? For... er... market research?'",
        opts: [
            { 
                t: "Install it without comment", 
                m: 10, l: -5, a: 5, b: -5, 
                r: "You set it up. Markus nods, satisfied. 'Discretion, Miller. We understand each other.' He winks.",
                d: ["Market research", "Set up Netflix on Markus' tablet, for market research, as he puts it. I made no comment. He winked. You can hear the market research through the wall now, there is a lot of shooting, and once he blew his nose."] 
            },
            { 
                t: "'Company policy.'", 
                rep: { "Markus": -2 },
                m: 5, l: 0, a: 0, b: 5, 
                r: "'Oh come on, do not be so square.' He leaves, disappointed. Your reputation as the cool IT bloke is crumbling.",
                d: ["Company policy", "Netflix does not go on a company tablet, I told Markus, and at once I was square. And yet he had found me modern {since}, because of the app. Later three people in the corridor were talking about a series. When I joined them it went quiet."] 
            },
            { 
                t: "'Lend' him your password", 
                rep: { "Markus": 15 },
                m: 5, l: 5, a: 0, b: 10,
                r: "You give him your Netflix login. 'Top man! I owe you one.' He goes off to watch films. You hope he logs out again.",
                d: ["My profile", "Markus has my Netflix password now, it was easier than saying no. He owes me one. There is a new profile on my account, 'The Boss', and all of a sudden I am being recommended films about yachts."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_2c",
		char: "Markus",
        title: "The Side Hustle",
        reqRep: { "Markus": 40 },
        reqStory: "path_markus_cash",
        text: "Markus leans on your desk. 'You have got the right nose, Miller. I have a box here of 'faulty' headsets. The company has written them off. If you... repair them... we could shift them on eBay. 50/50?'",
        opts: [
            { 
                t: "Turn it down", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Too hot for me.' Markus shrugs. 'That is your loss. Risk is money.' He takes the box away again.",
                d: ["A box of headsets", "Markus wanted to sell written-off headsets on eBay with me, fifty-fifty, and it was too hot for me. Risk is money, he says. As he left with the box there was music coming out of it, quietly, one of them was still on."] 
            },
            { 
                t: "Report him", 
                rep: { "Markus": -20, "Dr. Wichtig": 5 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "You go to the boss. He is... mildly interested. 'Markus brings in revenue, Miller. Let him play.' Markus finds out and is livid.",
                d: ["Let him play", "Reported to the boss that Markus wants to sell company headsets on eBay. He brings in revenue, says the boss. Markus knew about it before I was back at my desk. He came past with the box, very close, and brushed me with it."] 
            },
            { 
                t: "Get in on it", 
                loot: "headphones",
                rep: { "Markus": 2 },
                m: 30, l: -10, a: -10, b: -10, 
                r: "You take the box. 'I will have a look.' Markus grins. 'My partner.' You keep the best headset for yourself.",
                d: ["Fifty-fifty", "In business with Markus, because I had charged him five euros for batteries {since}, we are selling 'faulty' headsets. I had a look, eleven of them work. I am wearing the best one myself. It is so good that I did not hear what else he wanted."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_1",
		char: "Markus",
        title: "The Phantom Feature",
        reqRep: { "Markus": -20 },
        text: "Markus bursts in. He is sweating. 'Miller! I have just sold the client 'Voice Control 3000'. For the old database. The contract is signed. You have until tomorrow morning to program it. Otherwise we are both for it.'",
        opts: [
            { 
                t: "Knock together a soundboard", 
                next: "path_markus_demo",
                m: 15, l: 5, a: 5, b: 0, 
                r: "You write a script that plays an MP3 when it hears 'hello'. 'There. That is as good as it gets.' Markus grabs it. 'Good enough! As long as it blinks!'",
                d: ["Hello", "Markus has sold a client a voice control that does not exist, and I built a script that plays an MP3 when it hears 'hello'. It blinks too. That is enough for him. To test it I said 'hello' a great many times, and Holger said it back every time."] 
            },
            { 
                t: "Get down to it at once", 
                next: "path_markus_more",
                rep: { "Markus": 5 },
                m: 30, l: -20, a: 20, b: -10,
                r: "You drop everything and code a wrapper that really wants a whole night. Your eyes are swimming. Markus just nods. 'There we go. Why not straight away?'",
                d: ["Voice Control 3000", "Built 'Voice Control 3000', for the old database, Markus had sold it before there was one. My eyes are swimming. He just nodded. It understands 'search' and 'stop' now, and when somebody sneezes it sorts by postcode."] 
            },
            { 
                t: "'Are you out of your mind?!'", 
                next: "path_markus_bus",
                rep: { "Markus": -10 },
                m: 5, l: 0, a: -10, b: 10,
                r: "You shout at him. 'That is technically impossible!' Markus goes cold. 'Your attitude makes me sick. Then I suppose I will have to tell the client who failed here.'",
                d: ["Somebody has failed here", "Shouted at Markus, I am to program something by tomorrow morning that he has already sold and that does not exist. He went quite cold. He will tell the client who failed. For that he had me spell my surname."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_2a",
		char: "Markus",
        title: "The Scapegoat",
        reqRep: { "Markus": -40 },
        reqStory: "path_markus_bus",
        text: "The phone shrills. Markus has put it on speaker. The client is bellowing. Markus says calmly: 'Yes, Mr Client. I am sorry. My admin, Mr Miller... he is cognitively out of his depth, I am afraid. He is sabotaging the project.' He grins at you while he says it.",
        opts: [
            { 
                t: "Pull the phone cable", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Silence. Markus stares at the dead phone. 'Technical fault? Lucky, Miller. Next time I hang you out to dry.'",
                d: ["Silence", "Markus was telling a client on the phone that I am sabotaging the project, on speaker, so I pulled the cable. Next time he hangs me out to dry, he says. I still had the plug in my hand and held it behind my back."] 
            },
            { 
                t: "'HE IS LYING!'", 
                rep: { "Dr. Wichtig": -10, "Markus": -20 },
                m: 5, l: 0, a: -5, b: 20,
                r: "You bellow into the phone. The client hangs up. Markus sighs theatrically. 'Well. Deal dead because of a choleric admin. That is going to HR.'",
                d: ["He is lying", "Bellowed into Markus' phone, he had just explained to the client that I am out of my depth. The client hung up. Now it is going to HR. There were a lot of small drops on the handset afterwards, I wiped them off with my sleeve."] 
            },
            { 
                t: "Swallow it and say nothing", 
                m: 5, l: 0, a: 20, b: -5,
                r: "You let yourself be insulted. Markus hangs up. 'See, Miller? That is how you manage expectations. You play the villain, I play the rescuer. Learn from it.'",
                d: ["Cognitively out of my depth", "Stood by while Markus told a client that I am cognitively out of my depth. He grinned at me as he said it. I am to learn from that. I looked up 'cognitive' later, just to be safe, and had to read the sentence twice."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_2b",
		char: "Markus",
        title: "The Demo Effect",
        reqRep: { "Markus": -30 },
        reqStory: "path_markus_demo",
        text: "Markus storms in, chalk white. 'What have you done?! I said 'Computer, analyse!' and your script played 'Atemlos durch die Nacht'! In front of the board! They think we run a carnival club!'",
        opts: [
            { 
                t: "Hide", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You crawl under the desk. Markus shouts at the empty chair and leaves. Problem postponed.",
                d: ["Under the desk", "My script played schmaltzy pop to the board instead of an analysis, and when Markus came in I was already under the desk. He shouted at my chair. The chair turned a little while he did it, that was my knee."] 
            },
            { 
                t: "'Feature, not a bug.'", 
                rep: { "Markus": -10 },
                m: 2, l: 10, a: -10, b: 5, 
                r: "You laugh until you cry. Markus is shaking with rage. 'You think that is funny? I am losing my commission! You are dead to me!'",
                d: ["Atemlos", "'Computer, analyse!', Markus called out in front of the board, and the script I had built him {since} played 'Atemlos durch die Nacht'. I laughed until I cried. To him I am dead. You can hear him in the corridor, he is humming it."] 
            },
            { 
                t: "'Virus in the system.'", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "'A Russian hacker attack!' Markus considers this. 'That... sounds good. That sells. All right, Miller. Play along and we both survive.'",
                d: ["Three hackers and a submarine", "Why Markus' voice control plays schmaltzy pop to the board: a Russian hacker attack. It just came to me. That sells, he thinks. By the second telling there were three hackers and a submarine."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_2c",
		char: "Markus",
        title: "Scope Creep",
        reqRep: { "Markus": -30 },
        reqStory: "path_markus_more",
        text: "Markus comes in with a coffee (for himself). 'Miller. The voice control is running. But the client wants VR headset support as well now. Today, that is. You will manage, you are in the flow.'",
        opts: [
            { 
                t: "Crash his machine", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Oops. Blue screen. Sorry, Markus. It is all gone.' Markus stares at the black screen. 'You... you bungler!' He clears off.",
                d: ["Blue screen", "Markus wanted VR headsets on top of his voice control, the same day, so I made his computer crash. First blue, then black. A bungler, he called me. He quickly did his hair in the black screen before he left."] 
            },
            { 
                t: "'I will try...'", 
                rep: { "Markus": 10 },
                m: 40, l: -20, a: 30, b: -10,
                r: "You work until you drop. Markus sells it as his own success. His technical serf is official from today.",
                d: ["In the flow", "After the voice control I had built {since} Markus wanted VR headsets as well, and I tried. It works. He is selling it as his own. I still had the headset on when he left, and made my complaint to a coat stand."] 
            },
            { 
                t: "'That is enough!'", 
                rep: { "Markus": -15 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Refusal to work?' Markus taps at his phone. 'Shame. I thought we were a team. I suppose I will have to outsource.'",
                d: ["A quote", "VR headsets as well, that was enough for me, and I said so to Markus. Then he will have to outsource. He tapped at his phone, and a moment later mine buzzed. It was his enquiry, he still has me under 'IT external'."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_1",
		char: "Markus",
        title: "The Replacement",
        reqRep: { "Markus": -60 },
        text: "Markus does not come alone. He has a young man in a slim-fit suit with him. 'Miller. This is Kai-Uwe from 'Cloud-Force'. He is taking over your duties. He is agile. You are... legacy code. Pack your things.'",
        opts: [
            { 
                t: "'I can hack the competition for you.'", 
                next: "path_markus_blackhat",
                rep: { "Markus": 10 },
                m: 10, l: -10, a: -5, b: 0, 
                r: "Markus pauses. He sends Kai-Uwe out. 'Hack? You mean... industrial espionage? Tell me more. If that is true, Kai-Uwe stays outside.'",
                d: ["Kai-Uwe waits outside", "A young man in a slim-fit suit was to take over my work, and I offered Markus to hack the competition. At that Kai-Uwe had to go out. He stood behind the glass door and waved. I am to tell him more, says Markus. Nothing has come to me yet."] 
            },
            { 
                t: "Pour coffee over Kai-Uwe 'by accident'", 
                next: "path_markus_coffee", 
                rep: { "Markus": -20 },
                m: 2, l: 5, a: -20, b: 20, 
                r: "'Oops! Slipped!' The brown stain spreads across the beige suit. Kai-Uwe whimpers. Markus rages: 'That is Italian silk! You will pay for that!'",
                d: ["Italian silk", "Poured coffee over the man who is to have my job, as if I had slipped. His name is Kai-Uwe and he whimpered. That was silk, Markus is raging. It was also the good coffee, out of the pot for guests."] 
            },
            { 
                t: "'The bloke has no idea!'", 
                next: "path_markus_outsourcing",
                rep: { "Markus": -10 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "You put a trick DNS question to Kai-Uwe. He stammers. Markus waves it off. 'Details! Kai-Uwe has vision! You are a dinosaur. I will make sure your budget gets cut.'",
                d: ["A dinosaur", "DNS is what I asked Kai-Uwe about, from 'Cloud-Force', he is to take over my duties. He stammered. Details, says Markus, Kai-Uwe has vision. He then wanted to know where one can charge a tablet here, and I showed him."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_2a",
		char: "Markus",
        title: "Budget Cut",
        reqRep: { "Markus": -80 },
        reqStory: "path_markus_outsourcing",
        text: "Markus has convinced the boss that internal IT is 'uneconomic'. Your monitor has been collected. 'Cost savings, Miller. Kai-Uwe does it on an iPad now. You can always... do the filing.'",
        opts: [
            { 
                t: "Leak his expenses claim", 
                rep: { "Markus": -50, "Dr. Wichtig": -20 },
                m: 10, l: -5, a: -30, b: 50,
                r: "You send the receipts from 'Club Velvet' to the boss. Markus storms in, red with rage. 'You are dead! Do you hear me?! I will destroy you!' (State of war).",
                d: ["Club Velvet", "They have collected my monitor, internal IT is too expensive, so I sent the boss Markus' expenses, from 'Club Velvet'. Markus was red with rage. He will destroy me. All that came from the boss was one line, if that is the one with the velvet armchairs."] 
            },
            { 
                t: "Fetch Kai-Uwe his coffee like a good boy", 
                rep: { "Markus": 10 },
                m: 5, l: -5, a: 30, b: -10, 
                r: "You wait on the consultant. Markus grins. 'See? Everybody has a place in the food chain.'",
                d: ["With oat milk", "Took Kai-Uwe his coffee, he does my work now, on an iPad, and my monitor has gone. Everybody has a place in the food chain, says Markus. When he was outside Kai-Uwe asked me quietly what a server is."] 
            },
            { 
                t: "Lock Kai-Uwe's iPad", 
                m: 5, l: 0, a: 0, b: 10, 
                r: "'Wrong password?' You shrug. Kai-Uwe is nearly in tears. Markus rages and can prove nothing.",
                d: ["Wrong password", "Locked Kai-Uwe's iPad, it is all he has to do my work with. He was nearly in tears. Markus is raging and can prove nothing. There is a dog in sunglasses on the lock screen, we looked at it together for a while."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_2b",
		char: "Markus",
        title: "Black Hat Ops",
        reqRep: { "Markus": -50 },
        reqStory: "path_markus_blackhat",
        text: "Markus locks your office door. He whispers: 'Right, Miller. Let us cut to it. Get me the client list from 'Competitor AG'. If you do that, we are partners. If not... Kai-Uwe comes back.'",
        opts: [
            { 
                t: "Deliver fake data and play for time", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "You give him a list of generated names. He only notices when he starts ringing them. There will be real trouble later. For today it is quiet and Kai-Uwe has gone.",
                d: ["Nothing but new clients", "Wrote Markus a client list from the competition, every name invented. Kai-Uwe has gone. It was a quiet day until Markus started telephoning. Through the door I heard him ask: 'Am I speaking to Mr Sample?'"] 
            },
            { 
                t: "Go through with it and deliver the data - illegal", 
                rep: { "Markus": 30 }, 
                m: 20, l: -10, a: -20, b: 20,
                r: "You use an exploit and pull the CSV. Markus almost kisses the monitor. 'YES! That is millions! Miller, you are a genius! Forget Kai-Uwe. We share the glory!' (Rehabilitated, and blackmailable).",
                d: ["Competitor AG", "Pulled the client list of 'Competitor AG' for Markus, I had offered it to him {since}, and it is illegal. He almost kissed the monitor. After that I deleted the history and carried out the waste paper bin, it was empty."] 
            },
            { 
                t: "'Too dangerous.'", 
                rep: { "Markus": -20 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus's face turns to stone. 'Coward. I knew it. You have no bite.' He rings Kai-Uwe. You are finished.",
                d: ["No bite", "Too dangerous to hack the competition, I told Markus, and yet it had been my idea {since}. Coward. He rang Kai-Uwe at once. The mailbox was full, and we both stood there and did not know if I should go now."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_2c",
		char: "Markus",
        title: "The Bill",
        reqRep: { "Markus": -70 },
        reqStory: "path_markus_coffee",
        text: "Markus slams a sheet of paper onto your desk. Kai-Uwe stands shivering in the background in a bin-bag poncho. 'Cleaning: €250. Call-out: €50. Emotional damage: priceless. Pay up. Cash. Now.'",
        opts: [
            { 
                t: "Offer replacement clothing: 'Company hoodie, XL'", 
                rep: { "Markus": 10 }, 
                m: 10, l: 5, a: -5, b: 0, 
                r: "You throw Kai-Uwe an 'IT Support' hoodie. Markus laughs: 'My God, Kai-Uwe, you look like a sack of potatoes. All right, Miller, we are square. The sight was worth it.'",
                d: ["Hoodie, XL", "Markus wanted 300 euros for the coffee on Kai-Uwe's suit, and I threw the poor fellow a hoodie, 'IT Support'. Markus laughed so much that we are square. In the corridor somebody asked Kai-Uwe about a password straight away."] 
            },
            { 
                t: "Pay it yourself - the holiday is off", 
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 20, b: 0, 
                r: "You raid your emergency stash. It hurts. Markus counts the notes, satisfied. 'There we go. Kai-Uwe, stop crying, we are going shopping.' You are broke and the problem has gone.",
                d: ["Cash", "Paid for a suit I had poured coffee over {since}, 300 euros, in cash. That was the holiday. Markus went shopping with Kai-Uwe. He was wearing a poncho made out of a bin bag, and at the door he smoothed it down once more."] 
            },
            { 
                t: "'Operational risk!'", 
                rep: { "Markus": -10, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "'So sue me!' Markus turns red. 'I will, Miller! My solicitor eats people like you for breakfast!' He storms out.",
                d: ["For breakfast", "Go ahead, I said, Markus wants to sue me, over coffee on Italian silk. His solicitor eats people like me for breakfast. Kai-Uwe was standing there, in a bin bag, and asked if we could close the window."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_good_1",
		char: "Markus",
        title: "The Dongle Saviour",
        reqRep: { "Markus": 10 }, 
        text: "Markus storms in, tie slightly loosened. 'Miller! Client pitch in 2 minutes! The blasted projector cable does not fit my Mac. Have you got one of those... dongle thingies?'",
        opts: [
            { 
                t: "'One ought to know one's own setup.'", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Smart-arse!' he calls, and storms on to annoy somebody else. You let him run into the wall.",
                d: ["Smart-arse", "Markus needed an adapter for the projector within two minutes. One ought to know one's own setup, I said, and he stormed on. I had the adapter in my hand the whole time. It has a little lid, open, shut, open, shut."] 
            },
            { 
                t: "'Get me an ice cream later.'", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "He laughs. 'Deal!' He takes the adapter. Later a Magnum really does appear on your desk.",
                d: ["A Magnum", "Lent Markus an adapter, for an ice cream, I had only said that in passing. Later there really was a Magnum on my desk, or rather on the keyboard, and I was not there at the time. The space bar sticks."] 
            },
            { 
                t: "'Here, take the adapter.'", 
                rep: { "Markus": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "You throw him the USB-C adapter. He catches it, casual. 'Miller, you are the MVP! I will mention you when the commission comes in!' (He will not, but he likes you.)",
                d: ["Caught with his left", "I threw Markus the adapter, right across the office, and he caught it, with his left hand. I am the MVP. Afterwards Kevin and I acted it out, with a mouse. We need a new mouse."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_good_2",
		char: "Markus",
        title: "High-Class Leftovers",
        reqRep: { "Markus": 30 }, 
        text: "Markus enters your office and puts a smart cardboard box on the desk. 'The investor meeting is done. There are three premium truffle sandwiches left over. For the elite IT.'",
        opts: [
            { 
                t: "Share with Kevin", 
                rep: { "Kevin": 10, "Markus": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "You call Kevin over. Markus rolls his eyes. 'Pearls before swine,' he mutters, and goes.",
                d: ["Pearls before swine", "Ate truffle sandwiches with Kevin, there were three left over from the investors. Pearls before swine, Markus muttered. Kevin asked if the black bits are mould. We drew lots for the third, he ate it with ketchup."] 
            },
            { 
                t: "Eat them gratefully", 
                rep: { "Markus": 5 },
                m: 15, l: 10, a: -15, b: 0, 
                r: "You eat truffle. It is unbelievable. Markus leans on the door frame and tells you about his new Porsche. A good life.",
                d: ["Truffle", "Ate truffle, on three sandwiches, they were left over from Markus' investors. He leaned on the door frame and told me about his new Porsche. The cup holders are heated. I nodded with my mouth full, that worked for a surprisingly long time."] 
            },
            { 
                t: "'I am vegetarian.'", 
                rep: { "Markus": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "He raises an eyebrow. 'Weak. Very weak, Miller.' He takes the carton away with him.",
                d: ["Vegetarian", "I am vegetarian, I told Markus, he had put down a box of truffle sandwiches for me. Weak, he says, and took it away again. Truffles are mushrooms. That came to me when he was already in the lift."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_bad_1",
		char: "Markus",
        title: "Priority 1: Mouse Battery",
        reqRep: { "Markus": -10 }, 
        text: "Your phone rings off the hook. It is Markus. 'Miller! Total outage! My wireless mouse is flat. I cannot do any business like this! Bring batteries at once! Priority 1!'",
        opts: [
            { 
                t: "'Get them from reception.'", 
                rep: { "Markus": -10 },
                m: 2, l: 0, a: 0, b: 5, 
                r: "'This place is a service desert!' he barks, and hangs up. Quiet returns. So does the complaint, on its way.",
                d: ["A service desert", "Markus' mouse is flat, total outage, and I sent him to Reception for batteries. He barked and hung up. It got nice and quiet. Then the complaint arrived, two pages, I had no idea he can write that fast without a mouse."] 
            },
            { 
                t: "'Use the touchpad.'", 
                rep: { "Markus": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Touchpad? Do I look like a student in Starbucks?' He is outraged.",
                d: ["Without a mouse", "Use the touchpad, I told Markus, his mouse was flat. Did he look like a student, he asked. After that he telephoned standing up, very loudly, and drew circles on the desk with the flat mouse."] 
            },
            { 
                t: "Trudge over there", 
                rep: { "Markus": 5 },
                m: 15, l: -5, a: 15, b: 0, 
                r: "You break off your work and change his batteries like a butler. He taps at his phone while you do it. 'About time.'",
                d: ["Like a butler", "Dropped everything to change the batteries in Markus' mouse, priority 1. He did not look up from his phone. About time, he says. The old ones were nearly full, there is a switch on the underside, and it was set to 'OFF'."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_bad_2",
		char: "Markus",
        title: "The Feature Lie",
        reqRep: { "Markus": -30 }, 
        text: "Markus slaps you hard on the shoulder as he passes. 'Landed the deal! Promised the client our software can now do blockchain and brew AI coffee. Build that in by Friday. Ciao!'",
        opts: [
            { 
                t: "Simply ignore it", 
                rep: { "Markus": 5 },
                m: 2, l: 10, a: 5, b: 10, 
                r: "You do nothing at all. When the client rings on Friday it will burn. That is a problem for future Miller.",
                d: ["By Friday", "Our software can do blockchain and brew AI coffee as of Friday, that is what Markus has promised a client. I am doing nothing at all. I watched myself do it for a while, then I went to get a coffee, here one still presses the button by hand."] 
            },
            { 
                t: "Call after him: 'That does not exist!'", 
                rep: { "Markus": -5 },
                m: 5, l: 0, a: 15, b: 0, 
                r: "He does not even turn round. 'Make it possible, Miller! Mindset!' You rub your temples, lost for words.",
                d: ["That does not exist", "Markus has sold a client an AI that brews coffee, it is to be ready by Friday. 'That does not exist!', I called after him, all the way down the corridor. He raised a hand without turning round, as if I had congratulated him."] 
            },
            { 
                t: "Put the boss in CC straight away", 
                rep: { "Markus": -15, "Dr. Wichtig": 10 },
                m: 10, l: -5, a: 5, b: -10, 
                r: "You write a formal email saying it cannot be done. Markus comes in later, furious. 'You little rat...' The war rages.",
                d: ["Why not", "Wrote a formal email, with the boss in CC, saying that our software cannot brew AI coffee. Little rat, Markus called me. There was an answer from the boss as well. He wanted to know why not."] 
            }
        ]
    },
    // === GABI: THE SOUL OF THE COMPANY ===
    {
        id: "rep_gabi_story_1",
		char: "Gabi",
        title: "Emergency Call from Reception",
        reqRep: { "Gabi": 60 },
        text: "The phone rings. It is Gabi, and her voice is shaking dangerously. 'There are five couriers standing here, the phone will not stop and my Outlook has frozen. If one more person asks me where the toilet is, I am going to start screaming.'",
        opts: [
            { 
                t: "'I will divert your phone to me.'", 
                next: "path_gabi_rocker",
                rep: { "Gabi": 10 },
                m: 10, l: -10, a: -5, b: -5, 
                r: "You hear her breathe out, deeply. 'Silence... Thank you. You are my salvation.' You take calls for 10 minutes.",
                d: ["Ten minutes of Reception", "There were five couriers at Gabi's desk, and she was close to screaming, so I diverted her phone to mine. For ten minutes I was Reception. Nine people wanted to speak to Gabi. The tenth wanted to know where the toilet is."] 
            },
            { 
                t: "Force a remote restart", 
                next: "path_gabi_anger",
                rep: { "Gabi": -10 },
                m: 2, l: 5, a: 5, b: 10, 
                r: "You click. Her PC shuts down. Gabi screams in the background: 'NO! I had an email open!' *Click*. She hangs up.",
                d: ["She had an email open", "Restarted Gabi's PC from here, her Outlook had frozen, there were five couriers standing there. She had an email open. I heard the 'NO!' twice, first in the phone and right after that through the stairwell."] 
            },
            { 
                t: "'Raise a ticket.'", 
                next: "path_gabi_ticket",
                rep: { "Gabi": -5 },
                m: 2, l: 10, a: 0, b: 5, 
                r: "She draws a sharp breath. 'Right. Thanks for nothing.' She hangs up calmly. Too calmly.",
                d: ["Too calmly", "Nothing was working at Gabi's any more, five couriers at the counter, and I told her to raise a ticket. She hung up very calmly. No ticket came. I looked several times, in the spam as well."] 
            }
        ]
    },
    {
        id: "rep_gabi_story_2a",
		char: "Gabi",
        title: "Finale: Noise Control",
        reqRep: { "Gabi": 75 },
        reqStory: "path_gabi_rocker",
        text: "Gabi has headphones on and is drumming aggressively on the counter with two pens. She spots you, grins and throws the horns. Dr Wichtig shoots out of his office into the corridor: 'Who is making that infernal racket?!'",
        opts: [
            { 
                t: "'Gabi did it.'", 
                rep: { "Gabi": -30, "Dr. Wichtig": 5 },
                m: 2, l: 0, a: 0, b: -10,
                r: "The boss takes Gabi apart. She gives you a look that freezes your blood. That was the end of the friendship.",
                d: ["Two pens", "Gabi was playing the drums on the counter, with two pens, and when the boss came I said it was her. He took her apart. She only looked at me. Afterwards the pens were lying exactly side by side, with their points towards me."] 
            },
            { 
                t: "Rock along and headbang", 
                loot: "mixtape",
                rep: { "Gabi": 15, "Dr. Wichtig": -10 },
                m: 5, l: 5, a: -30, b: 15,
                r: "You shake your mane. The boss stares at the pair of you, appalled. 'A madhouse...' he mutters, and flees. Gabi gives a dirty laugh: 'Soulmate! Here, take the tape. Only the elite understand that one.'",
                d: ["Soulmate", "Did some headbanging with Gabi at Reception, the music was only in her headphones, I had the drumming. The boss called it a madhouse and fled. She has given me her tape. I own nothing that would play it, I carry it in my breast pocket."] 
            },
            { 
                t: "'That was my server test!'", 
                rep: { "Gabi": 10, "Dr. Wichtig": -2 },
                m: 5, l: -5, a: -10, b: 5, 
                r: "You cover for her, professionally. The boss looks puzzled. 'An acoustic test? Well. Carry on.' Gabi wipes off the sweat. 'Phew. Thanks for the cover, partner.'",
                d: ["An acoustic test", "A server test, I said, the boss had shot out of his office because Gabi was drumming on the counter. For the acoustics. Carry on, he says. So we carried on, I had the ruler, and he walked off in time."] 
            }
        ]
    },
    {
        id: "rep_gabi_story_2b",
		char: "Gabi",
        title: "Finale: Permit A38",
        reqRep: { "Gabi": 55 },
        reqStory: "path_gabi_ticket",
        text: "A quick Döner run, you thought. Gabi is blocking the exit. 'Have you got a ticket for leaving the building? No? Well. Rules are rules. Raise one with HR, processing time 3 working days.'",
        opts: [
            { 
                t: "'I was an idiot.'", 
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Gabi sighs. 'Fine. Just this once.' She opens the barrier. 'But next week I want to see chocolate.'",
                d: ["Just this once", "I only wanted to get a Döner, but Gabi would not let me out, because I had fobbed her off with a ticket {since}. I was an idiot, I said. The barrier went up. I brought her back a chilli, as a down payment."] 
            },
            { 
                t: "Take the back entrance", 
                rep: { "Gabi": -5 },
                m: 10, l: -5, a: 10, b: 5, 
                r: "You sneak through the basement. It is dark and it smells of Egon. You get out. Beaten, but out.",
                d: ["Out the back", "Sneaked through the basement to get a Döner, Gabi is at the front and wants a ticket for leaving the building. It is dark down there. I came out by the skips, with cobwebs in my hair. On the way back I had to go past her after all."] 
            },
            { 
                t: "Capitulate and raise a ticket", 
                rep: { "Gabi": 5 },
                m: 15, l: -10, a: 20, b: 0, 
                r: "You type the ticket on your phone. Gabi reviews it, slowly. 'Typo on line 3. Rejected.' No Döner for you.",
                d: ["Typo on line 3", "Gabi will not let me out of the building without a ticket any more, so I wrote one, on my phone, in front of her. Rejected. I had typed 'Dönre'. There was a courier standing behind me who had one with him, with everything, you could smell it."] 
            }
        ]
    },
    {
        id: "rep_gabi_story_2c",
		char: "Gabi",
        title: "Finale: Unreachable",
        reqRep: { "Gabi": 45 },
        reqStory: "path_gabi_anger",
        text: "An important call from support is not getting through. You go down to reception. Gabi is filing her nails. The phone flashes silently. 'Oh, was that for you? Oops. My PC has been playing up ever since your restart.'",
        opts: [
            { 
                t: "Bellow at the handset", 
                rep: { "Gabi": -5 },
                m: 2, l: 0, a: -10, b: 10, 
                r: "You bellow at the handset. Gabi is unmoved. 'Bad vibes, Miller. Very bad vibes.'",
                d: ["Bad vibes", "My important call did not get through, Gabi says her PC is playing up, because I had restarted it {since}. I bellowed at the handset. She went on filing her nails. There was still somebody on the line, he apologised."] 
            },
            { 
                t: "Fix the PC as penance", 
                rep: { "Gabi": 10 },
                m: 30, l: -20, a: 20, b: 0, 
                r: "You check her PC. There is nothing whatsoever wrong with it. You pretend to fix something. 'Working again.' Gabi grins: 'Thanks. Bound to have been a layer 8 problem.'",
                d: ["Working again", "Repaired Gabi's PC, there was nothing wrong with it, but I had something to make up for. One window open, one window shut. Bound to have been a layer 8 problem, she says, and grins. I was hardly back upstairs when my phone rang, and then it did not stop."] 
            },
            { 
                t: "Fetch the boss", 
                rep: { "Gabi": -15, "Dr. Wichtig": 5 },
                m: 10, l: 0, a: -5, b: -5, 
                r: "The boss arrives. 'Ms Gabi! Put it through!' She obeys through gritted teeth. Your reputation is finished.",
                d: ["For you, Mr Miller", "Fetched the boss, because Gabi has stopped putting calls through to me. She obeys now. She puts everything through, a survey, a man with stairlifts, somebody who had the wrong number, and each time she says my full name first."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_1",
		char: "Gabi",
        title: "The Personal Parcel",
        reqRep: { "Gabi": 20 },
        text: "Gabi waves you over. She looks around conspiratorially. 'Psst. There is an Amazon parcel here for you. Strictly speaking private post is banned and I should send it back or burn it. But it rattles so interestingly.'",
        opts: [
            { 
                t: "'There is chocolate in it.'", 
                next: "path_gabi_candy",
                rep: { "Gabi": 10 },
                m: 10, l: 5, a: -10, b: 5, 
                r: "You open it and give her some. 'Oh, nougat!' She is delighted. 'Wait, I have got a biscuit left over from the meeting. Trade!'",
                d: ["Nougat", "Private parcels are banned, Gabi ought to have burned mine really, but there was chocolate in it. We shared. In return I got a biscuit from the meeting. The post book now says 'contents damaged', she wrote that with her mouth full."] 
            },
            { 
                t: "'Return to sender.'", 
                next: "path_gabi_rule",
                m: 5, l: 0, a: 5, b: -5,
                r: "Gabi rolls her eyes. 'Bore. I will fill in the returns form then.' She stamps it aggressively.",
                d: ["Return to sender", "Had my own parcel sent back, private post is banned. Bore, says Gabi, and stamped it so hard that the counter shook. It rattled so nicely. I cannot think what I had ordered."] 
            },
            { 
                t: "Take it and say thanks", 
                next: "path_gabi_secret",
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -5, b: 5,
                r: "'Thanks, Gabi!' You make it disappear quickly. Gabi winks. 'I saw nothing.'",
                d: ["Saw nothing", "Gabi slipped me my parcel, even though private post is banned, and she saw nothing. I carried it to my desk under my jumper. It rattled with every step. The boss asked me if I had seen a doctor about that."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_2a",
		char: "Gabi",
        title: "The Office Grapevine",
        reqRep: { "Gabi": 40 },
        reqStory: "path_gabi_secret",
        text: "Gabi leans right over the counter. 'Since you can keep your mouth shut... I have just seen a fax. Dr Wichtig has ordered a 'stress management coach'. For himself. And he wrote 'urgent' on it.'",
        opts: [
            { 
                t: "Use it: raise it with the boss", 
                rep: { "Gabi": -10, "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15,
                r: "You ask the boss about his stress. He goes pale. 'How?! GABI!' There is trouble for everybody.",
                d: ["How", "I know from Gabi that Dr Wichtig has ordered a stress management coach, and I raised his stress with him. He went pale. Then he bellowed for Gabi. In the middle of the bellowing the fax came through a second time, with 'urgent' on it."] 
            },
            { 
                t: "'What he needs is a holiday.'", 
                rep: { "Gabi": 5 },
                m: 10, l: 10, a: -10, b: 0,
                r: "You giggle about the boss for 10 minutes. It helps, not being alone with the madness.",
                d: ["Urgent", "Giggled with Gabi for ten minutes, the boss has ordered himself a coach against stress by fax, 'urgent'. Then he came past. We looked very attentively into an empty envelope. He looked into it as well."] 
            },
            { 
                t: "'No time, I have work.'", 
                m: 2, l: -5, a: 5, b: 0, 
                r: "Gabi looks disappointed. 'You are not curious at all.' She turns back to her crossword.",
                d: ["What fax", "Gabi wanted to tell me something, because I had kept my mouth shut so well {since}, it was about the boss and a fax. No time, I said. She picked up her crossword. On the stairs I stopped and stood there for quite a while."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_2b",
		char: "Gabi",
        title: "Leftovers",
        reqRep: { "Gabi": 40 },
        reqStory: "path_gabi_candy",
        text: "Gabi rings you. 'Code Delicious. The clients have left meeting room B. They barely touched the canapés. Salmon, brie, the lot. I am giving you a 2 minute head start on the sales lot.'",
        opts: [
            { 
                t: "Run down and plunder", 
                m: 10, l: 5, a: -20, b: 0,
                r: "You run. Gabi keeps watch. You stuff yourself. 'Bon appétit,' she whispers as you come out, full and content.",
                d: ["Code Delicious", "Ran, the clients had left meeting room B and the canapés had not. Gabi kept watch. Salmon, brie, the lot. At the end I rearranged the parsley, so that the platter would not look so empty."] 
            },
            { 
                t: "Bring Gabi something back", 
                rep: { "Gabi": 10 },
                m: 15, l: 5, a: -15, b: 0, 
                r: "You secure a 'best of' plate for Gabi. She is touched. 'You are my favourite colleague. Genuinely.'",
                d: ["A plate for Gabi", "I saved Gabi a plate of the canapés from meeting room B, the best of everything. I am her favourite colleague. Then Sales came round the corner, and she went on eating under the counter and took a call from down there."] 
            },
            { 
                t: "Not hungry", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "You stay at your desk. Later you hear Markus bellowing: 'Who ate the salmon?!' Chance wasted.",
                d: ["Not hungry", "Gabi rang, there was still salmon in meeting room B, and I was not hungry. Shortly afterwards I was. By then I could hear Markus bellowing who had eaten the salmon. All that was left on the platter was a slice of lemon, with a bite in it."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_2c",
		char: "Gabi",
        title: "The VIP Visit",
        reqRep: { "Gabi": 30 },
        reqStory: "path_gabi_rule",
        text: "An important client is at reception and has forgotten his pass. He is raging. Gabi sees you coming. 'Ah, Mr Miller! You are such a stickler. Can you confirm that this gentleman has NO access authorisation?'",
        opts: [
            { 
                t: "Let the client in anyway", 
                rep: { "Gabi": -10, "Markus": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "You wave him through. Gabi snorts. 'Wonderful. Now I look like the cow.' Markus thanks you, Gabi is furious.",
                d: ["Waved through", "A client without a pass was raging at Reception, and I waved him through. Markus is grateful, Gabi looks like the cow. Later the client could not find his way out. He came past the counter three times, and three times Gabi gave him a friendly nod."] 
            },
            { 
                t: "'Looks like a spy to me.'", 
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Gabi laughs. The client does not. But the pair of you have fun at his expense.",
                d: ["Like a spy", "Gabi wanted me to confirm that a client without a pass may not come in, and I thought he looked like a spy. She laughed. He did not. He was wearing gloves indoors, though, and carrying a newspaper, it was last week's."] 
            },
            { 
                t: "'Sorry, regulations.'", 
                rep: { "Gabi": 10 },
                m: 5, l: -5, a: 5, b: -5,
                r: "Gabi grins in triumph. 'There you are. Even IT says no.' The client has to wait outside. Gabi loves it when you play bad cop.",
                d: ["Even IT says no", "Told a client without a pass that he has to wait outside. Gabi was proud of me. He stood in front of the glass door and breathed on it. Then he wrote something with his finger, from our side it was back to front, three words."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_1",
		char: "Gabi",
        title: "The Parcel Hostage",
        reqRep: { "Gabi": -20 },
        text: "You see an Amazon parcel with your name on it behind the counter. Gabi lays a protective hand on it. 'Well, Mr Miller. Under house rules, section 4, private post is prohibited. I shall have to... dispose of it thermally. Or donate it to the 'needy'.'",
        opts: [
            { 
                t: "Wait until she goes to the toilet", 
                next: "path_gabi_cam",
                m: 15, l: 10, a: 0, b: 0, 
                r: "You lurk behind a plant for 15 minutes. When she has gone you grab the parcel and run. The perfect heist. You think.",
                d: ["The perfect heist", "Crouched behind a plant for a quarter of an hour, because Gabi will not hand over my parcel, private post is prohibited. When she went to the toilet I leapt. Nobody noticed a thing. Only Holger wanted to know why I have a leaf in my hair."] 
            },
            { 
                t: "'Hand it over or there will be trouble!'", 
                next: "path_gabi_denied",
                rep: { "Gabi": -10 },
                m: 5, l: 0, a: -5, b: 5,
                r: "You raise your voice. Gabi smiles, ice cold. 'Threats? Noted. The parcel stays here. To preserve the evidence.'",
                d: ["To preserve the evidence", "Got loud at Reception, Gabi has my parcel behind the counter. Noted, she says. Now it is a piece of evidence. She tied a tag to it, with a number, and I put my finger on the string for her while she did the knot."] 
            },
            { 
                t: "'Please! It is medication!' - a lie", 
                next: "path_gabi_beg",
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "She looks you over. 'You do look terrible, actually. Very well. But you will fill in Form 'Special Authorisation A'. Right now.'",
                d: ["It is medication", "Lied, so that Gabi would not dispose of my parcel thermally, I said there was medication in it. I do look terrible, she says. There is a form for that. I coughed a few times while I filled it in. It is a string of fairy lights."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_2a",
		char: "Gabi",
        title: "Delivery Refused",
        reqRep: { "Gabi": -40 },
        reqStory: "path_gabi_denied",
        text: "You are waiting urgently on spare parts for the server. You ask at reception. Gabi is filing her nails. 'Oh, the UPS man? I sent him away. 'Recipient unknown'. You are hardly ever at your desk, so I assumed you did not work here any more.'",
        opts: [
            { 
                t: "Drive to the depot yourself", 
                m: 60, l: -20, a: 20, b: 0,
                r: "You drive around the town for 1 hour to collect the parcel. You have the part. Your day is gone.",
                d: ["Recipient unknown", "Drove around the town for an hour, to the depot, Gabi had sent the courier with my spare part away. I am hardly ever at my desk, she says. At the depot they wanted to see my ID, and the man compared the photo with me for a very long time."] 
            },
            { 
                t: "Rage and shout", 
                rep: { "Gabi": -5, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10,
                r: "You lose your composure. Gabi hums a tune. 'Shall I call security? You seem hysterical.'",
                d: ["A tune", "The spare part for the server is on its way again, only in the wrong direction, Gabi did not accept it. I shouted. She hummed. After a while I noticed that I was shouting in time with it."] 
            },
            { 
                t: "Complain to the boss", 
                m: 10, l: 0, a: 5, b: 0, 
                r: "The boss shrugs. 'Gabi is only doing her job. Sort it out. I need harmony in the foyer.'",
                d: ["Harmony in the foyer", "Complained to the boss, Gabi is sending my deliveries away because I had got loud at the counter {since}. He needs harmony in the foyer. He gave me a brochure for indoor fountains, I am to ask her which one she likes."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_2b",
		char: "Gabi",
        title: "Permit A38",
        reqRep: { "Gabi": -30 },
        reqStory: "path_gabi_beg",
        text: "Gabi holds out the form. 'You have missed field 4b (mother's maiden name) and field 9 (shoe size). Without complete data I cannot release the parcel. General Data Protection Regulation.'",
        opts: [
            { 
                t: "Fill it all in obediently", 
                rep: { "Gabi": 5 },
                m: 20, l: -10, a: 15, b: 0, 
                r: "You enter your shoe size. Gabi examines it critically. '43? Looks more like 44 to me. Very well.' She throws you the parcel.",
                d: ["Size 43", "For my parcel Gabi wanted my mother's maiden name as well, and my shoe size. I filled it all in. Looks more like 44, she says. I measured afterwards, in the toilet, with a ruler. It is 44."] 
            },
            { 
                t: "'This is harassment!'", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'This is quality assurance.' She shreds the form. 'Fresh attempt. Here is a clean sheet.'",
                d: ["A clean sheet", "This is harassment, I said, Gabi wants to know my shoe size for a parcel. It is called quality assurance. Then she shredded the form, very slowly. I could read myself once more, in strips, and was given a new one."] 
            },
            { 
                t: "Enter made-up data", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Mother: 'Godzilla'. Shoe size: 'clown'. Gabi does not notice and stamps it. A small win against the system.",
                d: ["Godzilla", "My mother is called 'Godzilla', and my shoe size is 'clown', that is what it says on the form, and Gabi has stamped it. I have my parcel. Right at the bottom it said, in small print: 'To be kept for ten years'."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_2c",
		char: "Gabi",
        title: "Candid Camera",
        reqRep: { "Gabi": -30 },
        reqStory: "path_gabi_cam",
        text: "An email from Gabi. Subject: 'Thief in the foyer'. Attached is a grainy piece of CCTV footage of you leaping out from behind the plant and taking the parcel. Body: 'Shall I forward this to HR, or will you be bringing me chocolate?'",
        opts: [
            { 
                t: "Bring the demanded chocolate", 
                rep: { "Gabi": 5 },
                m: 10, l: 0, a: 10, b: 0, 
                r: "You buy her a bar from the machine. She deletes the email in front of you. 'There you go. Honesty is the best policy.'",
                d: ["One bar", "There is a video of me leaping out from behind a plant and stealing my own parcel, Gabi wanted chocolate for it. She got a bar. Before she deleted it we watched it once more. She thinks I land well."] 
            },
            { 
                t: "'That is my twin brother.'", 
                rep: { "Gabi": -5 },
                m: 5, l: 5, a: 0, b: 5, 
                r: "'Nice try.' She keeps the video. Blackmail material, filed.",
                d: ["My twin brother", "The man in the video who takes a parcel from Reception is my twin brother, I told Gabi, and yet that had been me {since}. Nice try. She wanted to know his name. All I could think of was 'Rolf', she wrote it down."] 
            },
            { 
                t: "'Filming is illegal!'", 
                rep: { "Gabi": -10, "Dr. Wichtig": -5 },
                m: 10, l: 0, a: 5, b: 10, 
                r: "You threaten her with the Works Council. Gabi goes pale, and now she loathes you to the bone. 'You just watch yourself, Miller...'",
                d: ["The plant", "Threatened Gabi with the Works Council, she had filmed me fetching my parcel from behind the plant. She went pale. I am to watch myself. The plant is now on the other side of the foyer, right up against the wall."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_1",
		char: "Gabi",
        title: "Communications Blackout",
        reqRep: { "Gabi": -60 },
        text: "You wonder why your phone is dead. Gabi has diverted your extension to 'Number not in service'. Visitors for IT are turned away with: 'Mr Miller? I am afraid he has passed away.'",
        opts: [
            { 
                t: "'I know who is stealing the milk.'", 
                next: "path_gabi_spy",
                rep: { "Gabi": 10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Gabi pauses. Her eyes flash. 'Information? Interesting. Come into my office. We need to talk.'",
                d: ["Sadly passed away", "My phone was dead, and Gabi is telling visitors that so am I. So I let her know that I know who is stealing the milk. I am to come into her office. There was a condolence card on the counter already, four people had signed."] 
            },
            { 
                t: "Hack her phone system", 
                next: "path_gabi_war",
                rep: { "Gabi": -10 },
                m: 10, l: -5, a: -10, b: 10,
                r: "You divert every reception call to her private mobile. Gabi storms into the corridor going red. 'This is war, Miller!'",
                d: ["Call diversion", "My extension no longer exists, that was Gabi, and now every call to Reception ends up on her mobile, that was me. War, she shouted, red in the face. Then it rang in her hand, and she answered, very friendly, with the company name."] 
            },
            { 
                t: "Bring flowers, contrite", 
                next: "path_gabi_sub",
                rep: { "Gabi": 5 },
                m: 15, l: 0, a: 10, b: 0, 
                r: "You buy a bunch at the petrol station. Gabi wrinkles her nose. 'Carnations? Am I dead? Still, I will unblock the line. On probation.'",
                d: ["Carnations", "Got a bunch of flowers from the petrol station, for Gabi, she had cut off my phone and declared me dead. Carnations. Was she dead, she asked. The line is working again, on probation. The price was still on the paper."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_2a",
		char: "Gabi",
        title: "Announcement for Mr Miller",
        reqRep: { "Gabi": -80 },
        reqStory: "path_gabi_war",
        text: "The PA system crackles. Gabi's voice echoes through the whole building: 'Attention! Mr Miller from IT invites all colleagues to free beer and pizza! In his office, right now! Thank you, Mr Miller!'",
        opts: [
            { 
                t: "Barricade the door", 
                m: 10, l: 5, a: 20, b: 0, 
                r: "The horde rattles your door. 'Beer! Beer!' You sit in the dark and sweat. Gabi has won.",
                d: ["Beer, beer", "Free beer and pizza at Miller's, Gabi announced to the whole building, because of the calls I had put on her mobile {since}. I sat in the dark, the door barricaded. They were rattling at it. One of the voices was the boss."] 
            },
            { 
                t: "Counter over the PA: 'Gabi is paying!'", 
                rep: { "Gabi": -20, "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 20,
                r: "You hack into the PA system. 'Correction! Gabi is celebrating her lottery win at reception!' Now everybody runs to her. Pure chaos.",
                d: ["Correction", "They were all on their way to me, Gabi had promised free beer, so I hacked into the PA system. Gabi is celebrating her lottery win, I said. You could hear them turn round on the stairs. Two came all the same and had brought cups."] 
            },
            { 
                t: "Escape through the window", 
                m: 5, l: 10, a: 0, b: 0, 
                r: "You climb out. Clocking off. Let them look.",
                d: ["Through the window", "Climbed out of the window, because Gabi had invited the whole building to my office over the PA, for beer and pizza. Let them look. I was still hanging from the ledge when Accounts came across the car park below and waved up at me."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_2b",
		char: "Gabi",
        title: "Miller the Receptionist",
        reqRep: { "Gabi": -50 },
        reqStory: "path_gabi_sub",
        text: "Gabi takes the flowers and puts them straight in the bin. 'Nice. But I have to get to my manicure. You are taking reception. And heaven help you if you are rude to the guests.'",
        opts: [
            { 
                t: "Pull the phone cable and leave", 
                rep: { "Gabi": -5 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "You sabotage the desk and go. Gabi has to work late. You have no pangs of conscience at all, and that does not trouble you in the slightest.",
                d: ["The flowers", "I was to take Reception, Gabi had to go to her manicure, and I pulled the phone cable and left. The flowers I had brought her {since} were lying in the bin. I took them with me again, they are on my desk now."] 
            },
            { 
                t: "Do the job through gritted teeth", 
                rep: { "Gabi": 10 },
                m: 60, l: -30, a: 30, b: -10,
                r: "You sit there for an hour smiling at delivery drivers. 'Sign here, please.' Gabi comes back and inspects your work. 'There you go.'",
                d: ["Sign here, please", "Was the receptionist for an hour, Gabi was at her manicure. I smiled at every delivery driver. One of them asked if I was in pain. Gabi came back smelling of varnish and counted the pens."] 
            },
            { 
                t: "Drive the guests away", 
                rep: { "Gabi": -10, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "You tell every visitor: 'The company is bankrupt.' Gabi comes back and has a fit. 'What have you done?!'",
                d: ["The company is bankrupt", "Gabi was at her manicure, I was sitting at Reception and told everybody the company is bankrupt. She had a fit, with wet nails, her fingers spread wide. By then one visitor had already offered me twenty euros for the coffee machine."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_2c",
		char: "Gabi",
        title: "The Black Book",
        reqRep: { "Gabi": -50 },
        reqStory: "path_gabi_spy",
        text: "Gabi closes the door. She takes out a notebook. 'Right, little bird. Sing. I need the chat logs from Accounts. Who is slagging off whom? Give me that and we are square. If not...'",
        opts: [
            { 
                t: "Forge the logs: 'Everybody loves Gabi.'", 
                rep: { "Gabi": -5 },
                m: 15, l: -5, a: 5, b: 0, 
                r: "You forge the chats. Gabi reads them and frowns. 'That sounds too nice. You are lying.' She is suspicious, and the war is on pause.",
                d: ["Everybody loves Gabi", "Invented some chats from Accounts, by hand, because Gabi wanted some. Everybody loves her in them. That sounds too nice, she says, I am lying. Then she read it once more, more slowly, and put the sheet in her pocket."] 
            },
            { 
                t: "A moral withdrawal", 
                rep: { "Gabi": -20 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "'I am not an informer.' Gabi shuts the book. 'Then you are useless. Out.' The blockade continues.",
                d: ["Not an informer", "I had offered it to Gabi {since} myself, and then, when she opened the black notebook, I could not. I am not an informer. Out. My phone is still dead. I picked it up once more and listened to it."] 
            },
            { 
                t: "Deliver the real logs", 
                rep: { "Gabi": 35 }, 
                m: 10, l: -5, a: -10, b: 30,
                r: "You give her the stick. Gabi reads and gives an evil giggle. 'Oh... Ms Elster has something going with the caretaker?! That is worth gold, Miller! You are my new favourite.' (Peace made, and you are a pig.)",
                d: ["Worth gold", "Gave Gabi the chats from Accounts, on a stick, now I am her favourite. Ms Elster has something going with the caretaker. Shortly afterwards the two of them came towards me in the corridor, a long way apart, and he was carrying her file."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_good_1",
		char: "Gabi",
        title: "The Doorman",
        reqRep: { "Gabi": 10 }, 
        text: "Gabi rings. 'Miller, there is a very pushy rep here for printer leasing. He wants to come straight through to you. Shall I get rid of him, or are you bored?'",
        opts: [
            { 
                t: "'Let him in, I need friends.'", 
                rep: { "Gabi": -2 },
                m: 15, l: 0, a: 15, b: 0, 
                r: "'Suit yourself, masochist.' The rep comes in and steals 15 minutes of your life with glossy brochures.",
                d: ["Company", "Let the rep for printer leasing in, Gabi would have got rid of him, but I was bored. A quarter of an hour of glossy paper. After that I knew four tariffs and that his youngest is teething."] 
            },
            { 
                t: "'Send him to Markus.'", 
                rep: { "Gabi": 5, "Markus": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Gabi giggles. 'Evil. I like it.' The salesman annoys the salesman. A poetic end.",
                d: ["Evil", "On my advice Gabi sent the pushy rep for printer leasing to Markus. She giggled. When I came past later they were still sitting together, both talking at once, and each of them was pushing something across for the other to sign."] 
            },
            { 
                t: "'Send him packing!'", 
                rep: { "Gabi": 10 },
                m: 5, l: -5, a: -10, b: 0, 
                r: "Gabi laughs out loud. 'Right you are, I will tell him you are in exile indefinitely.' You hear her turn authoritative in the background. Perfect assistance.",
                d: ["In exile", "In exile indefinitely, that is how Gabi made my excuses to a rep, it was about printer leasing. You could hear her all the way up here. He left a card, he wishes me strength, and the tariffs are on the back."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_good_2",
		char: "Gabi",
        title: "Gossip Update",
        reqRep: { "Gabi": 30 }, 
        text: "You collect post at reception. Gabi leans over the counter and whispers: 'Have you heard? Chantal from marketing was crying in the toilets this morning because her smoothie had sold out.'",
        opts: [
            { 
                t: "'Oh, the poor thing.'", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "Gabi gives a short snort. 'Pff, pity? That is natural selection in an office.' You are not toxic enough for her grapevine.",
                d: ["The poor thing", "Chantal was crying in the toilets because her smoothie had sold out, and when Gabi told me I felt sorry for her. Gabi snorted. On the way back Chantal came towards me with a carrot juice, she was carrying it like an urn."] 
            },
            { 
                t: "Listen and join in", 
                rep: { "Gabi": 10 },
                m: 15, l: 10, a: -10, b: 0, 
                r: "You analyse the psychological stability of the marketing department together. Utterly unproductive and immensely satisfying.",
                d: ["A curve", "Went through the marketing department with Gabi at the counter, I had only wanted to collect the post. It was about tears and a smoothie. She drew a curve on a delivery note, it points downwards. The post is still there."] 
            },
            { 
                t: "'Rumours do not interest me.'", 
                rep: { "Gabi": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "She narrows her eyes. 'Fine, Mr Square. No more insider information for you then.' Killjoy.",
                d: ["Mr Square", "Rumours do not interest me, I told Gabi, it would have been about Chantal and something in the toilets. So I am not getting any more. I took my post and left, slowly, in case she changed her mind."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_bad_1",
		char: "Gabi",
        title: "The Spam Gate",
        reqRep: { "Gabi": -10 }, 
        text: "Your phone rings. Again. It is the fifth time today that Gabi has put an obvious spam call ('Win an iPhone') through to your extension instead of killing it.",
        opts: [
            { 
                t: "Simply stop answering", 
                rep: { "Dr. Wichtig": -5 },
                m: 10, l: 5, a: 5, b: 10, 
                r: "You ignore the phone. Later the boss complains that IT cannot be reached by telephone. A points win for reception.",
                d: ["Cannot be reached", "I could have won an iPhone five times, Gabi puts every spam call through to me, so I stopped answering the phone. The boss complained. He had tried three times, he says, it was about an iPhone."] 
            },
            { 
                t: "Draw the spammer into a conversation", 
                m: 20, l: -10, a: -5, b: 0, 
                r: "You explain the server architecture to the call centre worker at length. He eventually hangs up in tears. Time wasted, and funny.",
                d: ["At the backup", "Explained our server architecture to a man from a call centre, he wanted to give me an iPhone, Gabi had put him through. At the storage he went quiet. At the backup he cried. When he hung up I had not even got to the basement."] 
            },
            { 
                t: "Ring Gabi and snap at her", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 15, b: 0, 
                r: "'Why are you putting that through?!' Gabi answers sweetly: 'Oh, it sounded like IT matters. Sorry.' She is doing it on purpose.",
                d: ["Sounded like IT", "Snapped at Gabi, why was she putting all that spam through to me. She thought it was something for IT, she said it very sweetly. I hung up, and it rang again at once. A recorded voice congratulated me."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_bad_2",
		char: "Gabi",
        title: "Working to Rule",
        reqRep: { "Gabi": -30 }, 
        text: "An email from Gabi: 'Dear Mr Miller, a parcel for you has been refused, as your name appeared on the label as 'Millar' (with an a). Not permissible under protocol 7B. It is going back to the depot.'",
        opts: [
            { 
                t: "Email the boss: 'This is sabotage!'", 
                rep: { "Gabi": -5, "Dr. Wichtig": -5 },
                m: 10, l: 0, a: 10, b: 10, 
                r: "The boss replies, irritated: 'Sort your private affairs out in your own time, Miller.' Nobody helps you.",
                d: ["Dear Mr Millar", "Wrote to the boss that this is sabotage, Gabi has refused a parcel for me, because the label had an a where the e belongs. I am to sort that out in my own time. His answer began with 'Dear Mr Millar'."] 
            },
            { 
                t: "Give up and order the parcel again", 
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: 15, b: 0, 
                r: "You give up and click 'send again'. Gabi watches your resignation through the glass door and smiles thinly.",
                d: ["With an e", "It said 'Millar' on my parcel, with an a, so Gabi sent it back, and I ordered it again. She watched me through the glass door. This time I typed the e with great care, and the page asked: 'Did you mean Millar?'"] 
            },
            { 
                t: "Storm down to reception, furious", 
                rep: { "Gabi": -10 },
                m: 10, l: 0, a: 20, b: 5, 
                r: "You stand in front of her, ranting. Gabi files her nails, unmoved. 'Incorrect addressing. My condolences.' She is enjoying her power.",
                d: ["My condolences", "Ranted at Reception, a parcel for me went back, because one letter in the name was wrong. Gabi was filing her nails. It says 'Gaby' on her own badge, by the way, with a y, I noticed that for the first time."] 
            }
        ]
    }
    
];
