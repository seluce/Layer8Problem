// i18n-status: translated
/**
 * The frame of the diary: what stands around the scenes a page tells.
 *
 * What happened on a day is told by the answers themselves, in their field `d`
 * (a headline and an entry; see EVENTS.md). Here is the rest - how a page opens
 * and closes, one figure of the day, the colleague who moved most, a warning -
 * and no page has all of it (engine/engine_diary.js buildDiary()).
 *
 * A fragment carries its own condition, so writing one is writing data. `when`
 * receives the facts of the day (the full list is at the top of the engine file)
 * and returns whether the fragment fits:
 *
 *     { id: "open_coffee", rank: 2, when: d => d.ach('ach_coffee'), lines: [...] }
 *
 * Of everything in a slot that fits, the highest `rank` wins and a draw among
 * equals decides the rest. Rank is how special the day has to be for it: from 2
 * on an opening or a closing is written more often than not, a detail of rank 3
 * always. 0 fits any day and appears now and then.
 *
 * Lines may carry placeholders: {up} {down} for the colleagues who moved most
 * today, {upBy} {downBy} for how far, {tickets} {coffee} {mails} {excuses}
 * {items} {events} {streak} {restdays} for the day's figures, {weekday}, and
 * {party} for what a gala finale without lines of its own says.
 * ~So~ a word is crossed out: now and then, and only here.
 *
 * HOW IT IS WRITTEN: what he saw, did or has in his hand, not what it teaches.
 * No line ends on a verdict.
 *
 * One line per fragment is drawn. Ids are what the anti-repetition memory
 * remembers, so renaming one makes the game forget it was ever used.
 */
export const diary = {
    // How a page begins, if it does not begin with its first scene.
    opening: [
        {
            id: "open_monday", rank: 2, when: d => d.week ? d.weekDay === 1 : d.difficulty === 'hard',
            lines: [
                "The printer was the first to greet me today. It wanted paper.",
                "New week, new password. I took the old one and raised the number at the end by one.",
                "Monday. The coffee was gone, the grounds were still in there.",
                "At eight Markus told me about his weekend. It went on until half past."
            ]
        },
        {
            id: "open_friday", rank: 2, when: d => d.week ? d.weekDay === 5 : d.difficulty === 'easy',
            lines: [
                "Friday. From one o'clock on nobody spoke up any more, so that no one would have an idea.",
                "Markus wished me a nice weekend at nine this morning and then rang another three times.",
                "Friday. A note was already up in the kitchen, asking people not to leave the milk out over the weekend. The milk stood next to it."
            ]
        },
        {
            id: "open_streak", rank: 1, when: d => d.survived && d.streak >= 5,
            lines: [
                "{streak} days running. This is the third pen by now.",
                "Day {streak} without a break. Gabi has started patting me on the shoulder in passing."
            ]
        },
        {
            id: "open_rage", rank: 3, when: d => d.ach('ach_rage'),
            lines: [
                "The pen has gone through the paper. Please skip the next page.",
                "Clenched my teeth for hours. At dinner my jaw hurt.",
                "I was ~nice~ extremely polite today. Gabi asked who I was threatening."
            ]
        },
        {
            id: "open_lazy", rank: 2, when: d => d.ach('ach_lazy'),
            lines: [
                "I adjusted my chair three times today. That was the strenuous part.",
                "The same spreadsheet was on my screen all day. Nobody asked whose it was.",
                "Had plenty of time to ~sleep~ think. I thought about lunch."
            ]
        },
        {
            id: "open_ascetic", rank: 2, when: d => d.ach('ach_ascetic'),
            lines: [
                "No coffee today, all day. That is why the writing is so small.",
                "No coffee. Around eleven I called the monitor sir.",
                "Drank nothing but water all day. Around three the coffee machine rinsed itself."
            ]
        },
        {
            id: "open_coffee", rank: 2, when: d => d.ach('ach_coffee'),
            lines: [
                "The writing is shaky. That is the espresso, not the paper.",
                "I am writing this in one go, I am too fast for full stops",
                "Twice today I picked up the phone before it rang."
            ]
        },
        {
            id: "open_workaholic", rank: 2, when: d => d.ach('ach_workaholic'),
            lines: [
                "Two colleagues asked whether I was ill. I was only working.",
                "Got so much done today that in the evening I had to look up what.",
                "By noon the list was shorter than in the morning. I printed it out and showed nobody."
            ]
        },
        {
            id: "open_any", rank: 0, when: () => true,
            lines: [
                "In order today, or I will not believe it myself tomorrow.",
                "Only the essentials, I want to go home.",
                "Written in the kitchen. The phone at my desk is still ringing.",
                "The pen is Gabi's. It glitters.",
                "There is a page missing. Kevin used it as a coaster.",
                "As of today there is an inventory number on the cover of this book.",
                "The lights are off already, I am writing by the monitor.",
                "Nobody asked me today whether I had a minute. They just started talking.",
                "The pen leaks. It is a promotional one from a company that no longer exists.",
                "Nobody will believe half of this. I have left the other half out.",
                "Started writing in the lift, between two floors. It is moving again.",
                "Please ignore the coffee stain at the bottom right, that is from this morning."
            ]
        }
    ],

    // One figure or one find of the day.
    detail: [
        {
            id: "detail_coffee_many", rank: 2, when: d => d.coffee >= 4,
            lines: [
                "{coffee} cups of coffee. After the last one the machine asked whether I was still there.",
                "Coffee: {coffee}. Water: none. Gabi put a glass in front of me and waited until it was empty.",
                "By cup {coffee} I was blaming the tremor on the air conditioning."
            ]
        },
        {
            id: "detail_coffee_none", rank: 2, when: d => d.coffee === 0 && d.events >= 8,
            lines: [
                "No coffee today. I did not get round to it, and then it was too late for one.",
                "My cup stood clean on the desk all day. Ms Elster noticed.",
                "Got up twice to fetch coffee. Came back twice with a job."
            ]
        },
        {
            id: "detail_tickets_high", rank: 2, when: d => d.tickets >= 7,
            lines: [
                "{tickets} open tickets. The window has a scroll bar now.",
                "At {tickets} open tickets I began sorting them by length.",
                "Open: {tickets} tickets. Three of them are asking about the others."
            ]
        },
        {
            id: "detail_tickets_zero", rank: 2, when: d => d.tickets === 0 && d.survived,
            lines: [
                "No open tickets. I reloaded the view three times and then wiped the screen.",
                "The list was empty this evening. I took a photo, with the clock in it.",
                "Zero tickets. Kevin offered to write one, to be polite."
            ]
        },
        {
            id: "detail_mails", rank: 2, when: d => d.mailsIgnored >= 3,
            lines: [
                "Deleted {mails} mails unread. One came back, with 'reminder' in front of it.",
                "{mails} mails went into the bin today. In the corridor somebody asked me whether theirs had arrived. It had.",
                "Deleted: {mails} mails. Read: the subject lines."
            ]
        },
        {
            id: "detail_excuses", rank: 1, when: d => d.excusesUsed >= 1,
            lines: [
                "Excuses today: {excuses}. I am writing them down now, so that I do not tell Dr Wichtig the same one twice.",
                "Once again excused myself with an ~important~ urgent appointment. The appointment was a chair in the server room.",
                "The excuse held. I had to spend another twenty minutes behaving as if it were true."
            ]
        },
        {
            id: "detail_lunch", rank: 1, when: d => d.lunch,
            lines: [
                "Ate lunch, sitting down, with cutlery.",
                "Over lunch I sat by the window. Outside somebody spent twenty minutes trying to park.",
                "Nobody sat down with me in the canteen. I had seconds twice.",
                "Took a lunch break. On the way back I could not remember my password for a moment."
            ]
        },
        {
            id: "detail_items", rank: 1, when: d => d.items >= 5,
            lines: [
                "There are {items} things in my backpack now, and none of them is mine. One of them is sticky.",
                "The backpack is heavier in the evening than in the morning. Gabi looked at it and said nothing.",
                "Emptied the backpack at home and packed everything back in. {items} pieces."
            ]
        },
        {
            id: "detail_leet", rank: 1, when: d => d.leet,
            lines: [
                "Looked at the clock at 13:37. Told nobody.",
                "13:37. Kevin noticed it too, we looked at each other for a moment.",
                "It was 13:37 again today, for a whole minute."
            ]
        },
        {
            // The machine on the third floor (6.3). Mueller refuses to write it down - in
            // his own diary - which is Kevin's 'die lesen mit' taken seriously.
            id: "detail_vending", rank: 3, when: d => d.vending,
            lines: [
                "I am writing nothing about the third floor in here. You never know who is reading along.",
                "Today I was at the back of the third floor. This book has nothing more to say about it.",
                "I am leaving one part of this day out. Anyone in the club knows which."
            ]
        },
        {
            // The noticeboard, opened while the coffee machine dawdles
            // (cof_bulletin_board): a door (CMD:) has no lines of its own, this is its
            // place. Only when the scene opened it, not the side panel (7.1).
            id: "detail_board", rank: 3, when: d => d.board,
            lines: [
                "Read the noticeboard while waiting for the coffee. Somebody is selling an aquarium there, somebody else is looking for their fish.",
                "Stood in front of the noticeboard until the coffee was cold. I pinned one of the notes straight again, with four pins.",
                "Read everything on the noticeboard, the backs included."
            ]
        },
        {
            // The intranet, opened in a panic with Dr. Wichtig in the doorway
            // (sq_boss_snoop). Like the board, the scene only.
            id: "detail_intranet", rank: 3, when: d => d.intranet,
            lines: [
                "When Dr Wichtig stood in the doorway, the intranet happened to be open on my screen. He nodded and left again.",
                "Opened the intranet in a panic in front of Dr Wichtig. Then I had to read it as well, because he did not move.",
                "Read the Agile Kitchen's menu from top to bottom, with Dr Wichtig behind me."
            ]
        },
        {
            // Behind the HR login: Mueller's own file. A secret inside the intranet, and
            // rarer than anything else on the page.
            id: "detail_hr_own", rank: 4, when: d => d.hrOwn,
            lines: [
                "Read my own personnel file today. The photo is of somebody else.",
                "My personnel file is protected by the same password as all the others. I checked twice whether I set that up."
            ]
        },
        {
            // Behind the HR login: Schnösel's file, the password off the ticker.
            id: "detail_hr_other", rank: 4, when: d => d.hrOther,
            lines: [
                "I now know what is in Schnösel's personnel file. The password ran across the ticker.",
                "Read Schnösel's personnel file. Fourteen months' probation, three hours to get here."
            ]
        },
        {
            // Two more files behind the same login (8.3).
            id: "detail_hr_stone", rank: 4, when: d => d.hrStone,
            lines: [
                "Read Stefan's personnel file. He is a stone, and he is permanent.",
                "Stefan has no days off sick and thirty days of holiday. I read the file twice and then looked out of the window."
            ]
        },
        {
            id: "detail_hr_boss", rank: 4, when: d => d.hrBoss,
            lines: [
                "Dr Wichtig's personnel file contains his application. His mother has very beautiful handwriting.",
                "Dr Wichtig is still on probation too. For the 31st time. I won't tell anybody, but I shall walk past him differently tomorrow."
            ]
        },
        {
            id: "detail_lore", rank: 1, when: d => d.lore,
            lines: [
                "Read in the company chronicle. The Baron would have hired me, I fear.",
                "There is a coffee stain in the chronicle, on the page about the founding. It is older than I am.",
                "Took the company chronicle along on my break. There are still blank pages at the very back."
            ]
        },
        {
            id: "detail_streak", rank: 1, when: d => d.survived && d.streak >= 3,
            lines: [
                "Day {streak} in a row. The cactus on the windowsill made it too.",
                "Got through {streak} days in a row. Kevin is keeping a tally, I have seen it.",
                "{streak} days without a cardboard box in my hands."
            ]
        }
    ],

    // Who moved today, measured against this morning rather than against zero.
    // Three lines each at least: these fit on most days, and the memory can only
    // skip a line while another one is left.
    people: [
        {
            id: "people_both", rank: 3, when: d => d.upBy >= 5 && d.downBy >= 5,
            lines: [
                "{up} kept a chair for me today. {down} took it away.",
                "{up} says hello first now. {down} said hello through me today, to the wall.",
                "From {up} there was a biscuit. From {down} there was nothing, and clearly so."
            ]
        },
        {
            id: "people_up_strong", rank: 2, when: d => d.upBy >= 15,
            lines: [
                "{up} said 'my pleasure' to me today. I turned round to see who was standing behind me.",
                "In the afternoon there was a piece of cake on my desk, with a note from {up}: 'Thanks.'",
                "What I did for {up} today is all over the floor by now. In that version I can fly."
            ]
        },
        {
            id: "people_down_strong", rank: 2, when: d => d.downBy >= 15,
            lines: [
                "As of today {down} only speaks to me in writing. The first note was on my monitor.",
                "In the afternoon my cup was in the bin. It was ~{down}~ somebody.",
                "{down} said my name today like a diagnosis."
            ]
        },
        {
            id: "people_up", rank: 1, when: d => d.upBy >= 5,
            lines: [
                "{up} held the door for me today although I was still a long way off. I ran.",
                "{up} was conspicuously friendly. I expect to be asked a favour before the week is out.",
                "Got a coffee from {up}, unasked, with the right amount of milk."
            ]
        },
        {
            id: "people_down", rank: 1, when: d => d.downBy >= 5,
            lines: [
                "When I walked past {down} today, the conversation stopped and started again behind me.",
                "{down} said 'I see' and nothing else.",
                "{down} got into the lift ahead of me today and let the door close."
            ]
        },
        {
            id: "people_quiet", rank: 0, when: d => d.upBy < 5 && d.downBy < 5 && d.events >= 10,
            lines: [
                "Argued with nobody. Said 'enjoy your lunch' twice in the corridor, once of it at half past three.",
                "The colleagues and I worked politely past one another today.",
                "There were five of us in the lift, and all of us read the display."
            ]
        }
    ],

    // The valve and the written warning, on the day they happened.
    warnings: [
        {
            id: "warn_both", rank: 1, when: d => d.rageWarned && d.chefWarned,
            lines: [
                "First I blew up, then Dr Wichtig shouted at me. It was the same carpet both times.",
                "A written warning and a broken door in one day. I am paying for the door."
            ]
        },
        {
            id: "warn_rage", rank: 0, when: d => d.rageWarned,
            lines: [
                "At one point I had to step into the broom cupboard. From outside Egon asked whether he should come back later.",
                "Once I raised my voice. Afterwards the open-plan office was so quiet that you could hear the cooling.",
                "A hole punch did not survive the day. I ~threw it~ buried it, in the recycling."
            ]
        },
        {
            id: "warn_chef", rank: 0, when: d => d.chefWarned,
            lines: [
                "Got a written warning, with signature and carbon copy. The carbon copy is mine.",
                "Dr Wichtig was ~impossible~ very loud today. My name came up, the rest got lost in the corridor.",
                "Dr Wichtig told me that next time somebody goes. He was looking at me and pointing at Kevin."
            ]
        }
    ],

    // A note added afterwards, only on days that were survived.
    postscript: [
        {
            id: "blind_hard", rank: 2, when: d => d.survived && d.blind && d.difficulty === 'hard',
            lines: [
                "Postscript: did not see a single number all Monday. I read the day off the boss's door: open, closed, slammed.",
                "Postscript: blind through a Monday. Gabi's 'good morning' was enough to know how things stood.",
                "Postscript: every display was off, and it was Monday. Around four I could tell by the sound of the lift who was coming."
            ]
        },
        {
            id: "blind_easy", rank: 2, when: d => d.survived && d.blind && d.difficulty === 'easy',
            lines: [
                "Postscript: hid every display today. It was quiet in my head, like a car without a radio.",
                "Postscript: the whole day without numbers. How things stood with me, Ms Elster told me, unasked."
            ]
        },
        {
            id: "blind_normal", rank: 2, when: d => d.survived && d.blind,
            lines: [
                "Postscript: switched off every display today and worked by feel. The feeling was hunger.",
                "Postscript: worked blind, from eight until clocking off. At noon somebody asked how things stood. I said 'no idea', and that put them at ease.",
                "Postscript: no bar, no counter, all day long. I estimated the tickets by the sound of the telephone."
            ]
        },
        {
            // The colleagues have been at the book (data_margins.js), the evening before.
            id: "post_noted_first", rank: 3, when: d => d.survived && d.notedFirst,
            lines: [
                "Postscript: there is somebody else's writing in this book. I leafed back until I had found it, and read everything else in there along the way.",
                "Postscript: somebody has written in this book, on an older page. As of today it lives in the bottom drawer, under the cable ties.",
                "Postscript: there is a note in my diary that is not mine. I read it three times and then put the book in my jacket."
            ]
        },
        {
            id: "post_noted_egon", rank: 1, when: d => d.survived && d.noted === 'egon',
            lines: [
                "Postscript: Egon writes in here now, in capitals, as if on a box. The book was in the way, he says.",
                "Postscript: the pencil note further back is Egon's. He keeps the pencil behind his ear."
            ]
        },
        {
            id: "post_noted_elster", rank: 1, when: d => d.survived && d.noted === 'elster',
            lines: [
                "Postscript: Ms Elster has been at this book, with a red pen and a ruler. I asked whether she had read all of it. 'Spot checks', she said."
            ]
        },
        {
            id: "post_noted_kevin", rank: 1, when: d => d.survived && d.noted === 'kevin',
            lines: [
                "Postscript: Kevin is reading this. Hello, Kevin.",
                "Postscript: Kevin swears he has never seen my diary. His thumb is orange."
            ]
        },
        {
            id: "post_noted_chantal", rank: 1, when: d => d.survived && d.noted === 'chantal',
            lines: [
                "Postscript: there is a pink heart in this book now. Chantal asked me twice today whether I like reading."
            ]
        },
        {
            id: "post_noted_chef", rank: 1, when: d => d.survived && d.noted === 'chef',
            lines: [
                "Postscript: Dr Wichtig has written in my diary, with his fountain pen. You can still see it two pages on."
            ]
        },
        {
            id: "post_noted_gabi", rank: 1, when: d => d.survived && d.noted === 'gabi',
            lines: [
                "Postscript: Gabi only dusted the book, she says. Since then there has been something in purple in it."
            ]
        },
        {
            id: "post_noted_markus", rank: 1, when: d => d.survived && d.noted === 'markus',
            lines: [
                "Postscript: Markus has been reading my diary. He calls it 'content'."
            ]
        },
        {
            id: "post_noted_bello", rank: 1, when: d => d.survived && d.noted === 'bello',
            lines: [
                "Postscript: there is a paw print on one of the pages. It smells of pond."
            ]
        },
        {
            id: "post_noted_gunter", rank: 1, when: d => d.survived && d.noted === 'gunter',
            lines: [
                "Postscript: there is green writing in this book, very small and very polite. We do not even have green pens, I went and looked in Stores."
            ]
        },
        {
            id: "post_week_baggage", rank: 1, when: d => d.week && d.survived && d.weekDay < 5 && d.tickets > 1,
            lines: [
                "Postscript: {tickets} tickets are still open. I wished them good night, out loud, and Egon was standing in the doorway.",
                "Postscript: open tickets {tickets}. On the way home it occurred to me how to solve one of them. By the time I got there it was gone.",
                "Postscript: {tickets} tickets for tomorrow. I stuck a note on the monitor that says 'yes, yes'."
            ]
        },
        {
            id: "post_week_clean", rank: 1, when: d => d.week && d.survived && d.weekDay < 5 && d.tickets === 0,
            lines: [
                "Postscript: the queue is empty. I closed the computer quietly all the same.",
                "Postscript: no ticket is open overnight. Looked at my phone twice while brushing my teeth."
            ]
        }
    ],

    // How a page ends. A day that ended early always has one, and so has the gala;
    // {party} is what a finale without lines of its own says.
    closing: [
        {
            id: "end_week_won", rank: 2, when: d => d.week && d.weekDay === 5 && d.end === 'WIN',
            lines: [
                "The computer is off. On Monday I will switch it on again.",
                "Weekend. The work phone is in the drawer, under the stapler.",
                "Five days. Gabi wished me a nice weekend, and I forgot to say anything back. On the way home I wrote to her: 'You too.'"
            ]
        },
        {
            id: "end_week_thursday", rank: 2, when: d => d.week && d.weekDay === 4 && d.end === 'WIN',
            lines: [
                "Tomorrow is Friday. I have already ~ironed~ laid out the shirt.",
                "One more day. I checked the alarm three times and switched it off once in the process."
            ]
        },
        {
            id: "end_week_night", rank: 1, when: d => d.week && d.weekDay < 5 && d.end === 'WIN',
            lines: [
                "{restdays} days to go. I drew them on the desk pad and crossed out today.",
                "Laundry now. The shirt with the stain has to last until Friday.",
                "The computer will be working through the night. I left the window open a crack for it.",
                "There was bread at home."
            ]
        },
        {
            id: "end_win_empty", rank: 1, when: d => d.end === 'WIN' && d.tickets === 0,
            lines: [
                "The list is empty. It still was by the time I had my jacket on.",
                "Half past four and nothing left open. I stayed in my chair for another ten minutes to look at it."
            ]
        },
        {
            id: "end_win_close", rank: 1, when: d => d.end === 'WIN' && d.peakValue >= 85,
            lines: [
                "On my way out Gabi pressed a tissue into my hand. I do not know what she saw.",
                "There was an empty cardboard box at reception. Gabi said it was for something else."
            ]
        },
        {
            id: "end_win_more", rank: 0, when: d => d.end === 'WIN',
            lines: [
                "Clocked off at half past four. At 16:31 it rang once more.",
                "The light in the corridor went off by itself as I left. I said thank you.",
                "Washed my cup. Tomorrow it will be gone again.",
                "The lift came at once. I took the stairs all the same.",
                "Over dinner the phone buzzed until it fell off the table.",
                "Tomorrow I will see to the keyboard. There is something under the N.",
                "Just before I fell asleep it occurred to me that the kitchen window is still open.",
                "I will write down the rest tomorrow, in case nothing happens tomorrow."
            ]
        },
        {
            id: "end_rage", rank: 0, when: d => d.end === 'RAGE',
            lines: [
                "Written in the car park. The monitor is lying next to me.",
                "I said everything I have been wanting to say for months. At the end I even got round to the canteen menu.",
                "The door was made of glass. I knew that.",
                "Ms Elster invoiced me for the monitor. It was still lying on the stairs."
            ]
        },
        {
            id: "end_tickets", rank: 0, when: d => d.end === 'TICKETS',
            lines: [
                "In the end the ticket system sent me a ticket of its own. Subject: ticket system.",
                "Dr Wichtig pulled the plug. For the first time it was the right one.",
                "With the last ticket the window would not open any more. So I fetched my jacket."
            ]
        },
        {
            id: "end_fired", rank: 0, when: d => d.end === 'FIRED',
            lines: [
                "The box was already waiting at reception. My name was spelt wrong.",
                "My access was blocked before the lift came. IT has never been that fast, and I was not even at my desk.",
                "Egon carried the box to the barrier for me. On top lay a screwdriver that is not mine."
            ]
        },
        {
            id: "end_party", rank: 0, when: d => d.end === 'PARTY',
            lines: [
                "And in the evening the gala. {party}"
            ]
        }
    ]
};
