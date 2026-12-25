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
        use: {
            title: "Kevin takes over",
            text: "Kevin pulls your tickets onto his screen and cracks his knuckles. 'Easy, bro.' Ten minutes later they are marked 'resolved'. The field 'Solution' says 'lol' every time.",
            hook: "One of them he has only put on hold: {back}.",
            free: "None of them is left lying about this time. He has read your documentation, both pages.",
            duo: { chantal: "Kevin types, Chantal reads the tickets out to him, with feeling. 'Printer crying again, sad face.' They are done in a quarter of an hour. The video of it has forty likes already." }
        },
        bill: {
            title: "Kevin tried something out",
            text: "Kevin wanted to prove that he can manage without you. At two in the morning he put an update on the ticket system. Now anybody in the building can open a ticket with a single click. The button is large and red.",
            opt: "'Let me have a look.'",
            r: "You take the button out again. By then {n} people have pressed it, one of them only because it was such a lovely red."
        },
        peace: "'I told {name} it was me.' Kevin shrugs. 'Everybody always believes that, bro.'"
    },
    chantal: {
        can: "Singing bowl, unicorn blanket, aggro −20.",
        catch: "The boss sees you under the blanket. Radar +8.",
        bad: "Calls an open feedback circle. Aggro rises faster for 2 to 4 hours.",
        vex: "Gabi had to send everybody away meanwhile.",
        use: {
            title: "Safe space",
            text: "Chantal dims the light, puts a unicorn blanket round your shoulders and strikes the singing bowl. 'Breathe in. And now let go of the printer.' It is horribly embarrassing. It helps.",
            hook: "The boss comes past and sees you under the blanket. He says nothing. He takes a photo.",
            free: "For as long as you are breathing she stands in the doorway and lets nobody through.",
            duo: { kevin: "Chantal brings the singing bowl, Kevin the speakers. Your mindfulness exercise now has a bass line. The floor hums, Egon bangs on it from below with a broomstick, and you lie there with your eyes closed for the first time in weeks." }
        },
        bill: {
            title: "Open feedback circle",
            text: "Chantal has set up a circle of chairs. In the middle stands a single one with your name taped to it. 'This is a safe space, Miller. Today everybody may tell you quite honestly what you trigger in them.' There is a form, and a waiting list.",
            opt: "Sit down on the chair",
            r: "'You breathe so passive-aggressively,' says somebody you have never seen before. They all nod, Chantal takes notes. Whoever did not get a turn may tell you at your desk until {until}."
        },
        peace: "Chantal posts a picture of {name}, in soft focus, with the caption 'Forgiveness is the new detox'. After the thirtieth like there is no way back."
    },
    egon: {
        can: "Has the thing on him that an answer needs. In an emergency too.",
        catch: "He tells you about the boiler while he is at it. Aggro +8.",
        bad: "Takes stock. No item counts until 12 noon or later.",
        vex: "Chantal has been looking for her singing bowl ever since.",
        use: {
            title: "Egon has it on him",
            text: "Egon reaches into his boiler suit: {item}. 'You carry that sort of thing.'",
            hook: "He tells you about the boiler while he is at it. He starts in 1980.",
            free: "He does not mention the boiler this time.",
            duo: { elster: "Egon reaches into his boiler suit: {item}. Ms Elster stands beside him and enters it as a loan, return date open." }
        },
        bill: {
            title: "Egon takes stock",
            text: "Egon is kneeling in front of your desk with a clipboard and a roll of red stickers. 'Now then, there is stuff lying about here that is not entered anywhere. That gets counted now.' He puts a dot on your backpack. Then one on your mug.",
            opt: "Let him count",
            r: "Egon counts your cable ties one by one and loses his place at 43. 'Right, from the top.' Until {until} you touch nothing with a red dot on it."
        },
        peace: "Egon has lent {name} the key to the heated toilet in the basement. 'That settles that, then.'"
    },
    wichtig: {
        can: "Drives off to play golf for 1 hour. The radar does not rise meanwhile.",
        catch: "He has ideas on the course. Afterwards there is 1 more ticket.",
        bad: "Puts his chair next to yours. The radar rises faster for 2 to 4 hours.",
        vex: "Kevin was allowed to carry the clubs to the car.",
        use: {
            title: "Strategic exchange",
            text: "'Miller, I am needed at a strategic exchange.' He is already wearing the glove. Two minutes later the red car rolls out of the yard, the clubs strapped into the passenger seat. He cannot be reached until {at}.",
            hook: "The ideas come to him at the seventh hole. Back on your desk: {back}.",
            free: "'And Miller? Not a word to the board.' He means it as a promotion.",
            duo: { markus: "Markus gets in the back. 'Client meeting,' he says and holds up a golf ball. The red car rolls out of the yard, and you see neither of them until {at}. All at once you can hear the ventilation in the corridor." }
        },
        bill: {
            title: "The chair next to yours",
            text: "There is a second chair next to your desk, leather, with armrests. Dr Wichtig is already sitting in it and has brought coffee. 'Do not let me disturb you, Miller. I am only watching how you do it.' He does not watch. He commentates.",
            opt: "Work on as if nothing were wrong",
            r: "'Oh, one can do that with the mouse?' You type more slowly than you could, and he makes a note of it. The chair stays until he has seen enough. That will be {until}."
        },
        peace: "'{name}? I shall see to that.' Dr Wichtig sends round an email with the subject 'We are a family'. Below it stands who is to stop it at once."
    },
    elster: {
        can: "Cancels one answer. Its aggro and radar disappear.",
        catch: "She strikes out 1 of your excuses for it.",
        bad: "Audits your excuses. You have 1 to 3 fewer afterwards.",
        vex: "Markus has been waiting for the same signature since Easter.",
        use: {
            title: "Cancelled",
            text: "Ms Elster takes the matter from you with her fingertips. 'This does not exist, Mr Miller.' She stamps it.",
            hook: "'I am striking out one of your excuses for it. It has to be missing somewhere.'",
            free: "She does not want an excuse for it. 'Rüdiger likes you.'",
            duo: { egon: "Ms Elster stamps it, Egon takes the original straight down to the basement. 'The stove is drawing nicely today.'" }
        },
        bill: {
            title: "Audit of receipts",
            text: "There is a folder on your desk with your name on it. Ms Elster has printed out every excuse of the quarter, filed them by date and gone over them with a highlighter. 'Your grandmother has passed away three times this year, Mr Miller. I have only booked two wreaths.'",
            opt: "'We are a large family.'",
            r: "'Interesting.' She takes up the highlighter again. Whatever she marks now, nobody in this building will ever believe from you again.",
            r0: "There is nothing left of yours to strike out. So she puts the folder on the boss' desk, with a bookmark at the grandmother."
        },
        peace: "Ms Elster works out what {name} still owes the coffee kitty, seven years back. Nobody mentions you after that."
    },
    markus: {
        can: "Opens the cupboard with the client gifts. You take 1 of 2 items.",
        catch: "He shows you the presentation first. Aggro +8.",
        bad: "Borrows 1 to 3 items from your backpack. For good.",
        vex: "Egon built that cupboard. Nobody asked him.",
        use: {
            title: "The cupboard with the client gifts",
            text: "Markus unlocks the cupboard and stands beside it like a magician. 'Normally for A-clients only, Miller. Pick one.' What is left of another company's logo still sticks to everything.",
            r: "'Good choice. That is what everybody takes who does not sign in the end.' In your backpack there is now: {item}.",
            hook: "The presentation that went with it had forty-one slides. He was on every one.",
            free: "He lets you off the presentation. That has never happened in Sales before.",
            duo: {
                gabi: "Gabi keeps watch in the corridor while Markus unlocks it. 'If anybody asks, you two are a meeting.' He points at two things. 'One of them. The other one is already promised to somebody.'",
                wichtig: "Markus unlocks the cupboard. Dr Wichtig stands beside it as though he were seeing it for the first time. 'We have gifts?' Markus gives you a nod. Be quick."
            }
        },
        bill: {
            title: "Markus borrows something",
            text: "Your backpack is standing open on the desk. Beside it stands Markus, already in his coat. 'Miller, big meeting. I need something haptic for the client. You will get it back.' He still has your biro from last time.",
            opt: "'But only borrowed, mind.'",
            r: "'On my honour.' He has taken: {items}. You can hear him on the phone in the stairwell. He is selling it.",
            r0: "There is nothing in your backpack that would impress a client. He tells you so as well, for twenty minutes, with examples from the industry."
        },
        peace: "'{name} has a subscription now,' says Markus. 'I do not know what to yet either. But spirits are high.'"
    },
    gabi: {
        can: "Tells everybody how nice you are. All the others like you more (+6), and open accounts are forgotten.",
        catch: "She mixes something up with one of them, who is cross now (−8).",
        bad: "Has heard something about you. All the others like you less (−3 to −6).",
        vex: "She talked about Dr Wichtig while she was at it.",
        use: {
            title: "Gabi makes some calls",
            text: "Gabi leans back and dials the first number. 'I say, have you heard what Miller did for the intern?' Half an hour later the whole building knows. You have done nothing for the intern.",
            hook: "She slipped a line once. {name} has heard an entirely different story.",
            free: "Half of it is even true this time.",
            duo: { markus: "Gabi tells it at reception, Markus on the smokers' balcony. In his version it is three rescued interns already. An hour later you are the nicest person that nobody here has ever met." }
        },
        bill: {
            title: "Gabi has heard something",
            text: "The corridor falls silent as soon as you come in. So does the kitchenette. Gabi is polishing the desk bell and does not look at you. 'I am not saying anything. I am only saying what one hears.' It is about you, the copy room and a pot plant.",
            opt: "'It was not the way it sounds.'",
            r: "'That is what they all say.' She already has the receiver to her ear. By the time you reach the lift the pot plant has become a palm tree."
        },
        peace: "'I told {name} it was the intern.' Gabi hangs up. 'We do have an intern, do we not?'"
    }
};
