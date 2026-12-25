// i18n-status: translated
//
// The numbers in `can`, `catch` and `bad` are the rules' (engine/favours.js)
// and the same as in the German tree; the week suite holds both against them.
// "Feierabend" in the German head is "closing time" here, from the dictionary.

export const favours = {
    // What he has written on the cork board himself (TeamView.svelte).
    board: {
        me: "me",
        notes: [
            "WHO ate\nmy yoghurt?",
            "are they talking\nabout me??",
            "Rüdiger: cat\nor code name?",
            "It's Kevin.\n(for now)",
            "Printer is\nlistening!",
            "Who eats all\nthat fruit?",
            "Wed 2 pm:\nneed alibi!",
            "Coffee decaf\nsince Monday?!",
            "Key no. 47:\nwhat for??",
            "NOT the\nred button"
        ]
    },
    kevin: {
        can: "Takes 2 tickets off you. Do not ask what he does with them.",
        catch: "One of them comes back after 2 hours. With questions.",
        bad: "Tries something out overnight. You start with 2 to 3 tickets more.",
        vex: "Ms Elster has to book the overtime.",
        use: [
            {
                title: "Kevin takes over",
                text: "Kevin pulls your tickets onto his screen and cracks his knuckles. 'Easy, bro.' Ten minutes later they are marked 'resolved'. The field 'Solution' says 'lol' every time.",
                hook: "One of them he has only put on hold.",
                free: "None of them is left lying about this time. He has read your documentation, both pages.",
                duo: { chantal: "Kevin types, Chantal reads the tickets out to him, with feeling. 'Printer crying again, sad face.' They are done in a quarter of an hour. The video of it has forty likes already." }
            },
            {
                title: "Miller, version 2",
                text: "'I have rebuilt you.' A chat window with your photo on it is blinking on Kevin's screen. Whatever anybody writes, the bot answers: 'Have you tried turning it off and on again?' One after the other the tickets close. Two people write back that you have never been this friendly.",
                hook: "Somebody has turned it off. Now they would like to know how to turn it on again.",
                free: "To any further question the bot sends a shrug. It is your own, Kevin filmed it in secret.",
                duo: { chantal: "Chantal goes live. 'Today we are fixing something, my lovelies!' Kevin holds two cables up to the camera, a red one and a grey one, and the viewers vote on which of them he pulls. It is the red one, by a single vote. Somewhere in the building a printer stops beeping." }
            }
        ],
        bill: [
            {
                title: "Kevin tried something out",
                text: "Kevin wanted to prove that he can manage without you. At two in the morning he put an update on the ticket system. Now anybody in the building can open a ticket with a single click. The button is large and red.",
                opt: "'Let me have a look.'",
                r: "You take the button out again. By then several people have pressed it, one of them only because it was such a lovely red."
            },
            {
                title: "The devices report themselves",
                text: "Since last night the devices in the building have been writing their own tickets. Kevin calls it 'smart'. The coffee machine reports: 'NEED BEANS.' The copier reports: 'PAPER JAM. AGAIN. WHY ME.' At three in the morning the lift wrote: 'ARE YOU AWAKE?'",
                opt: "Lock the devices out",
                r: "You take their accounts away, one after the other. By then the lift has complained about you, on every floor. Whatever has come in so far you still have to work through."
            }
        ],
        peace: [
            "'I just said it was me.' Kevin shrugs. 'Everybody always believes that, bro.'",
            "Kevin puts two energy drinks on the table and sits down beside them. For a quarter of an hour nobody says a word. Then it is all right."
        ]
    },
    chantal: {
        can: "Time out, with accessories. Aggro −20.",
        catch: "The boss sees you at it. Radar +8.",
        bad: "Has everybody say openly what they think of you. Aggro rises faster for 2 to 4 hours.",
        vex: "Gabi had to send everybody away meanwhile.",
        use: [
            {
                title: "Safe space",
                text: "Chantal dims the light, puts a unicorn blanket round your shoulders and strikes the singing bowl. 'Breathe in. And now let go of the printer.' It is horribly embarrassing. It helps.",
                hook: "The boss comes past and sees you under the blanket. He says nothing. He takes a photo.",
                free: "For as long as you are breathing she stands in the doorway and lets nobody through.",
                duo: { kevin: "Chantal brings the singing bowl, Kevin the speakers. Your mindfulness exercise now has a bass line. The floor hums, Egon bangs on it from below with a broomstick, and you lie there with your eyes closed for the first time in weeks." }
            },
            {
                title: "Sigrid is listening",
                text: "Chantal puts a cactus on your desk. 'This is Sigrid. Just tell her everything.' You feel silly and begin with the printer. Twenty minutes later you have got as far as your schooldays. Sigrid has not interrupted you once.",
                hook: "The boss comes in just as you are telling her about him. He waits politely until you have finished.",
                free: "Chantal has hung a sign on the door: 'Miller is opening up.' Even the boss turns round in front of it.",
                duo: { kevin: "Kevin puts a pair of goggles on you, Chantal points a hairdryer at your face. 'You are at the seaside.' The waves judder a little, and in the sand there is a printer that Kevin forgot to take out. You bury it." }
            }
        ],
        bill: [
            {
                title: "Open feedback circle",
                text: "Chantal has set up a circle of chairs. In the middle stands a single one with your name taped to it. 'This is a safe space, Miller. Today everybody may tell you quite honestly what you trigger in them.' There is a form, and a waiting list.",
                opt: "Sit down on the chair",
                r: "'You breathe so passive-aggressively,' says somebody you have never seen before. They all nod, Chantal takes notes. Whoever did not get a turn may tell you at your desk later."
            },
            {
                title: "The Miller wall",
                text: "Chantal has pushed a pinboard up beside your desk. Along the top it says: 'What I have always wanted to tell Miller.' Pens are provided, and so are drawing pins. Three cards are up already. 'Smiles wrong.' 'Only ever says hello back.' 'Which one is Miller?'",
                opt: "Read the cards",
                r: "They go on on the back. 'Let it work on you,' says Chantal and puts a glass of water in front of you. Every few minutes somebody comes past, picks up a pen and gives you a thoughtful look."
            }
        ],
        peace: [
            "Chantal posts a picture of the two of you, in soft focus, with the caption 'Forgiveness is the new detox'. After the thirtieth like there is no way back.",
            "'We are letting go of this now.' Chantal writes the quarrel on a slip of paper and sets fire to it. Shortly afterwards the whole building is standing in the yard and has something else to talk about."
        ]
    },
    egon: {
        can: "Has the thing on him that an answer needs. In an emergency too.",
        catch: "He tells you about the boiler while he is at it. Aggro +8.",
        bad: "Takes stock. No item counts until 12 noon or later.",
        vex: "Chantal has been looking for her singing bowl ever since.",
        use: [
            {
                title: "Egon has it on him",
                text: "Egon reaches into his boiler suit: {item}. 'You carry that sort of thing.'",
                hook: "He tells you about the boiler while he is at it. He starts in 1980.",
                free: "He does not mention the boiler this time.",
                duo: { elster: "Egon reaches into his boiler suit: {item}. Ms Elster stands beside him and enters it as a loan, return date open." }
            },
            {
                title: "Egon turns out his pockets",
                text: "Egon turns out his pockets: a folding rule, half a sandwich and, right at the bottom: {item}. 'You need that more than I do.'",
                hook: "The sandwich he keeps. You get the story of the circulation pump, with sound effects.",
                free: "He puts the rest away again and goes. Not a word about the boiler.",
                duo: { elster: "Egon has it on him: {item}. Ms Elster has the receipt for it on her. It is dated yesterday." }
            }
        ],
        bill: [
            {
                title: "Egon takes stock",
                text: "Egon is kneeling in front of your desk with a clipboard and a roll of red stickers. 'Now then, there is stuff lying about here that is not entered anywhere. That gets counted now.' He puts a dot on your backpack. Then one on your mug.",
                opt: "Let him count",
                r: "Egon counts your cable ties one by one and loses his place at 43. 'Right, from the top.' Until he is through you touch nothing with a red dot on it."
            },
            {
                title: "Egon has a scanner now",
                text: "Egon has been given a scanner, and it has to be tried out. He holds it to your backpack. 'UNKNOWN ITEM.' Red sticker. He holds it to your mug. 'UNKNOWN ITEM.' Red sticker. Then he holds it to you. 'FURNITURE, USED.'",
                opt: "'That thing is broken.'",
                r: "'Now then, what the box says goes.' So now he has to add it all by hand, in duplicate. Whatever has a sticker on it stays put until then. None of them will stick to you, he says, you do not hold still."
            }
        ],
        peace: [
            "Egon lends out the key to the heated toilet in the basement for it. 'That settles that, then.'",
            "'You two, come along.' Egon has the three of you carry a cabinet down to the basement. At the bottom nobody can remember what it was about. Then the cabinet has to go back up."
        ]
    },
    wichtig: {
        can: "Drives off to play golf for 1 hour. The radar does not rise meanwhile.",
        catch: "He has ideas on the course. Afterwards there is 1 more ticket.",
        bad: "Puts his chair next to yours. The radar rises faster for 2 to 4 hours.",
        vex: "Kevin was allowed to carry the clubs to the car.",
        use: [
            {
                title: "Strategic exchange",
                text: "'Miller, I am needed at a strategic exchange.' He is already wearing the glove. Two minutes later the red car rolls out of the yard, the clubs strapped into the passenger seat. For an hour he cannot be reached.",
                hook: "The ideas come to him at the seventh hole. The first of them lands on your desk.",
                free: "'And Miller? Not a word to the board.' He means it as a promotion.",
                duo: { markus: "Markus gets in the back. 'Client meeting,' he says and holds up a golf ball. The red car rolls out of the yard, and for an hour you see neither of them. All at once you can hear the ventilation in the corridor." }
            },
            {
                title: "An urgent call",
                text: "Dr Wichtig walks through your office with the phone to his ear. 'Of course, Mr Chairman! At once, Mr Chairman!' Then it rings in his ear. He looks at the phone for a moment, says 'second phone' and walks on. Under his coat he is wearing checked trousers. Shortly afterwards the red car rolls out of the yard.",
                hook: "He comes back with an idea. He has written it on the scorecard, directly under his result. Both are well over par.",
                free: "At the door he turns round once more. 'You hold the fort, Miller. I am working on my handicap.'",
                duo: { markus: "'We are looking into a partnership with a green space,' says Markus. Dr Wichtig nods so gravely that you almost believe it. He already has one golf shoe on, the other he puts on in the car. For an hour nobody asks where you are." }
            }
        ],
        bill: [
            {
                title: "The chair next to yours",
                text: "There is a second chair next to your desk, leather, with armrests. Dr Wichtig is already sitting in it and has brought coffee. 'Do not let me disturb you, Miller. I am only watching how you do it.' He does not watch. He commentates.",
                opt: "Work on as if nothing were wrong",
                r: "'Oh, one can do that with the mouse?' You type more slowly than you could, and he makes a note of it. The chair stays until he has seen enough. That can take a while."
            },
            {
                title: "The new intern",
                text: "Dr Wichtig has rolled his leather armchair up beside your desk. There is a badge on his jacket: 'Intern'. 'Forget who I am, Miller. I want to understand all this from the ground up.' He points at the wall. 'What is that?'",
                opt: "'A socket, Dr Wichtig.'",
                r: "'Fascinating.' He writes it down and draws something beside it. The cable is next, and after that the chair you are sitting on. He has brought a fresh notepad."
            }
        ],
        peace: [
            "'I shall see to that.' Dr Wichtig sends round an email with the subject 'We are a family'. Below it stands who is to stop it at once.",
            "Dr Wichtig turns the quarrel into a project, with a name of its own and a steering committee. Nobody may quarrel again until after the first meeting. He cannot find a date for it."
        ]
    },
    elster: {
        can: "Cancels one answer. Its aggro and radar disappear.",
        catch: "She strikes out 1 of your excuses for it.",
        bad: "Audits your excuses. You have 1 to 3 fewer afterwards.",
        vex: "Markus has been waiting for the same signature since Easter.",
        use: [
            {
                title: "Cancelled",
                text: "Ms Elster takes the matter from you with her fingertips. 'This does not exist, Mr Miller.' She stamps it.",
                hook: "'I am striking out one of your excuses for it. It has to be missing somewhere.'",
                free: "She does not want an excuse for it. 'Rüdiger likes you.'",
                duo: { egon: "Ms Elster stamps it, Egon takes the original straight down to the basement. 'The stove is drawing nicely today.'" }
            },
            {
                title: "Illegible",
                text: "Ms Elster takes off her glasses. 'Without my glasses I am afraid I cannot read this, Mr Miller. And what I cannot read I cannot book.' The matter disappears into the slot for illegible post. Underneath it the shredder is humming.",
                hook: "'One of your excuses has gone in with it. These things happen.'",
                free: "Rüdiger is asleep on the carbon copy. 'Then I suppose there is none,' she says quietly.",
                duo: { egon: "'I would need the original for that,' says Ms Elster. Egon is chewing. 'What original?'" }
            }
        ],
        bill: [
            {
                title: "Audit of receipts",
                text: "There is a folder on your desk with your name on it. Ms Elster has printed out every excuse of the quarter, filed them by date and gone over them with a highlighter. 'Your grandmother has passed away three times this year, Mr Miller. I have only booked two wreaths.'",
                opt: "'We are a large family.'",
                r: "'Interesting.' She takes up the highlighter again. Whatever she marks now, nobody in this building will ever believe from you again.",
                r0: "There is nothing left of yours to strike out. So she puts the folder on the boss' desk, with a bookmark at the grandmother."
            },
            {
                title: "Ms Elster went to have a look",
                text: "Ms Elster puts a photo on your desk. It shows an empty garden. 'I called on your dog at the weekend, Mr Miller. The one that ate the travel expenses. Your neighbour says you have a goldfish.'",
                opt: "'It is a big goldfish.'",
                r: "She has you show her how big, with your hands, and takes the measurement. After that she would like to see the other excuses as well, one at a time and in the original.",
                r0: "You have no other excuses left for her to check. So the boss gets the photo. On the back it says: 'Goldfish, allegedly big.'"
            }
        ],
        peace: [
            "Ms Elster works out what the other side still owes the coffee kitty, seven years back. Nobody mentions you after that.",
            "'For a grudge I need the form in triplicate.' Ms Elster pushes it across the table. At 'Witnesses' the pen slows down. At 'Enclosures' it is back on the table."
        ]
    },
    markus: {
        can: "Opens the cupboard with the client gifts. You take 1 of 2 items.",
        catch: "He shows you the presentation first. Aggro +8.",
        bad: "Borrows 1 to 3 items from your backpack. For good.",
        vex: "Egon built that cupboard. Nobody asked him.",
        use: [
            {
                title: "The cupboard with the client gifts",
                text: "Markus unlocks the cupboard and stands beside it like a magician. 'Normally for A-clients only, Miller. Pick one.' What is left of another company's logo still sticks to everything.",
                r: "'Good choice. That is what everybody takes who does not sign in the end.'",
                hook: "The presentation that went with it had forty-one slides. He was on every one.",
                free: "He lets you off the presentation. That has never happened in Sales before.",
                duo: {
                    gabi: "Gabi keeps watch in the corridor while Markus unlocks it. 'If anybody asks, you two are a meeting.' He points at two things. 'One of them. The other one is already promised to somebody.'",
                    wichtig: "Markus unlocks the cupboard. Dr Wichtig stands beside it as though he were seeing it for the first time. 'We have gifts?' Markus gives you a nod. Be quick."
                }
            },
            {
                title: "Door one or door two",
                text: "The cupboard with the client gifts has two doors, and Markus makes a show of it. 'Door one or door two, Miller?' He hums the music himself. Then he flings both of them open and shines his phone on what is behind them.",
                r: "'A fantastic choice!' He shakes your hand, turns you towards the security camera and smiles for the two of you.",
                hook: "Before that came the commercial break, twenty-seven slides long. It was advertising Markus.",
                free: "He skips the commercial break. 'You never buy anything anyway, Miller. That is what I like about you.'",
                duo: {
                    gabi: "Gabi has the key to the cupboard. She does not say where from, and Markus goes red. 'Go on, take something. He never notices when anything is missing.' 'I am standing right here, Gabi,' says Markus. 'Exactly.'",
                    wichtig: "Dr Wichtig has released the cupboard in person and is holding the door open for you. Markus is taking the photo, for the annual report. 'And once more, Miller,' says the boss. 'As if you were pleased.' The fourth one will do. Then you may take something."
                }
            }
        ],
        bill: [
            {
                title: "Markus borrows something",
                text: "Your backpack is standing open on the desk. Beside it stands Markus, already in his coat. 'Miller, big meeting. I need something haptic for the client. You will get it back.' He still has your biro from last time.",
                opt: "'But only borrowed, mind.'",
                r: "'On my honour.' Shortly afterwards you can hear him on the phone in the stairwell. He is selling it.",
                r0: "There is nothing in your backpack that would impress a client. He tells you so as well, for twenty minutes, with examples from the industry."
            },
            {
                title: "Today only, here only",
                text: "In the corridor there is a folding table with a white cloth on it. Behind it stands Markus, on top of it stands your backpack. 'Genuine IT, hardly used, everything must go!' A queue has already formed. A lady from Accounts is testing the zips.",
                opt: "'Those are my things.'",
                r: "'Borrowed, Miller, only borrowed. By me, from you, for ever.' He presses a voucher into your hand, ten per cent off your next purchase from him.",
                r0: "There is nothing in the backpack that anybody would want. Markus tells the whole queue so, and then he explains to them whose fault that is. He fetches a flip chart for it."
            }
        ],
        peace: [
            "'I sold them a subscription,' says Markus. 'To what, I do not know yet either. But spirits are high.'",
            "Markus negotiates a settlement: twenty per cent less trouble if it is signed at once. The offer is good for today only. It is signed."
        ]
    },
    gabi: {
        can: "Tells everybody how nice you are. All the others like you more (+6), and open accounts are forgotten.",
        catch: "She mixes something up with one of them, who is cross now (−8).",
        bad: "Has heard something about you. All the others like you less (−3 to −6).",
        vex: "She talked about Dr Wichtig while she was at it.",
        use: [
            {
                title: "Gabi makes some calls",
                text: "Gabi leans back and dials the first number. 'I say, have you heard what Miller did for the intern?' Half an hour later the whole building knows. You have done nothing for the intern.",
                hook: "She slipped a line once. An entirely different story arrived there.",
                free: "Half of it is even true this time.",
                duo: { markus: "Gabi tells it at reception, Markus on the smokers' balcony. In his version it is three rescued interns already. An hour later you are the nicest person that nobody here has ever met." }
            },
            {
                title: "Gabi makes an announcement",
                text: "'Dear colleagues, it is our Miller's birthday today!' The whole building drops by. Somebody sings, somebody has brought a cake, and the card has been signed by people you have never said hello to. It is not your birthday. The cake is good.",
                hook: "One person got the announcement the wrong way round. They now believe that you have forgotten theirs.",
                free: "With the candles she has miscounted in your favour.",
                duo: { markus: "Gabi is making a collection for you, and so is Markus. What it is for they have not agreed between them. With her it is your appendix, with him your anniversary with the company. In the end you have a teddy bear, forty euros and a building full of people who hold the door open for you." }
            }
        ],
        bill: [
            {
                title: "Gabi has heard something",
                text: "The corridor falls silent as soon as you come in. So does the kitchenette. Gabi is polishing the desk bell and does not look at you. 'I am not saying anything. I am only saying what one hears.' It is about you, the copy room and a pot plant.",
                opt: "'It was not the way it sounds.'",
                r: "'That is what they all say.' She already has the receiver to her ear. By the time you reach the lift the pot plant has become a palm tree."
            },
            {
                title: "Strictly between us",
                text: "Gabi tells just one single colleague. The microphone for the announcements is still on. And so the whole building learns that you live in the server room, have cried in the boss' office and secretly play the accordion. Only the part about the accordion is not true.",
                opt: "Switch the microphone off",
                r: "It crackles, then there is silence. To everybody else that sounds like a confession. On the second floor somebody is already looking for the accordion."
            }
        ],
        peace: [
            "'I said it was the intern.' Gabi hangs up. 'We do have an intern, do we not?'",
            "Gabi makes coffee, shuts the door and talks about her sister for forty minutes. When the door opens again, nobody wants to quarrel with anybody any more."
        ]
    }
};
