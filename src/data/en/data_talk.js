/**
 * The development talk (8.3): what Dr Wichtig asks and writes down.
 *
 * Every few weeks he puts three of the portal's articles in front of Müller
 * (engine/talk.js), and Müller stands by his own version, confirms the
 * company's or names somebody else. `cases` is keyed like the portal's
 * articles (NEWS in engine/portal.js): his question, and what he writes on
 * the form for each of the three. It answers the ARTICLE and never one answer
 * of the scene, because nobody knows which one was given. The remarks are his,
 * so 'I' is Dr Wichtig.
 *
 * What he SAYS is read aloud, and what the terminal says after it: `ask`,
 * `open`, `aims`, `first`, `back`, `praise`, `verdicts`, `pay` and `after`
 * (talkPieces in tools/voice-text.mjs). Rewrite one, and it is silent until it
 * is recorded again. His notes are read on the form, and so are the targets.
 * {n} and {d} are the count and the days since the last talk.
 */
export const talk = {
    cases: {
        ransom: {
            skill: "Dealing with business partners",
            ask: "Ten bitcoin. Did we at least ask for a discount?",
            own: "Calls the partner a blackmailer. Keep away from customers for now.",
            house: "Only saw a picture. Did not think it was pretty either.",
            other: "Says Kevin opened the attachment. Kevin opens everything. I call that openness."
        },
        ransomAll: {
            skill: "Consistent appearance",
            ask: "Four hundred identical screens. We have never been so united. Why was it stopped?",
            own: "Reported unity as damage. Does not understand branding.",
            house: "Misses the red picture too. Has printed himself a copy.",
            other: "Says Chantal chose the red. Chantal denies everything, the shade most of all."
        },
        fire: {
            skill: "Handling warmth",
            ask: "It says 'some of it visible' here. Was that fire, or was it performance?",
            own: "Says 'fire'. We stopped using that word in the spring.",
            house: "Noticed warmth and burdened nobody with it. Exemplary.",
            other: "Says Egon should have tested the smoke detectors. Egon sniffed at them. That counts."
        },
        stream: {
            skill: "Presence before an audience",
            ask: "Four seconds of silence before five thousand people. How did you experience me?",
            own: "Claims the picture froze. I was perfectly calm. There is a difference.",
            house: "Was moved. Knows a stylistic device when he sees one.",
            other: "Says it was me. Correct. At last somebody has said it."
        },
        ddos: {
            skill: "Hospitality",
            ask: "The most visitors in the history of the company, and you shut the door?",
            own: "Takes visitors for an attack. Cannot be used at reception.",
            house: "Was delighted by every single guest. Could not name one.",
            other: "Blames Chantal's slogan. Chantal confirmed that at once and wants it in writing."
        },
        heat: {
            skill: "Thrift",
            ask: "The 'surroundings' principle costs nothing. Why don't we have it everywhere?",
            own: "Demands an air conditioner. Named the price without blushing.",
            house: "Praises the surroundings. Wiped his forehead while doing so, with my tablecloth.",
            other: "Says Ms Elster cancelled the service contract. She had the letter with her. Beautiful handwriting."
        },
        purge: {
            skill: "Letting go",
            ask: "You stopped at eleven per cent. What held you back?",
            own: "Says it was not an exercise at all. Then it was talent.",
            house: "Confirms the exercise. Cannot remember what was in the eleven per cent. Target met.",
            other: "Says Kevin pressed the wrong key. Eleven per cent wrong is eighty-nine right."
        },
        influencer: {
            skill: "Effect on others",
            ask: "I have seen the footage. You come across well. He does not. Was that agreed?",
            own: "He saw an intruder, I saw a multiplier. We are both right, I slightly more so.",
            house: "Speaks of a partnership. The partner speaks through a lawyer.",
            other: "Says Gabi let him in. Gabi says he said hello. We ask no more of anybody."
        },
        battery: {
            skill: "Saying goodbye",
            ask: "It visibly gained volume. I wish everybody here would.",
            own: "Says 'bloated'. That is no way to speak of departing colleagues.",
            house: "Gave the battery a dignified farewell. Still carries the smell. A loyal soul.",
            other: "Says Egon should have replaced it. Egon had made a note. The note was stuck to the battery."
        },
        doors: {
            skill: "Composure in closed rooms",
            ask: "You were not part of the test plan. Then why were you in the room?",
            own: "Claims to have been locked in. Others would have called it focus.",
            house: "Accompanied the test from the inside. Nobody has been that close to the product in years.",
            other: "Says Kevin clicked 'Close all'. Well, that is what it said."
        },
        steam: {
            skill: "Working under pressure",
            ask: "The machine achieved more than intended. When may I expect that of you?",
            own: "Spoke of mortal danger. Under pressure he tends to be accurate.",
            house: "Admires the machine. Is still well within the scale himself.",
            other: "Says Gabi left it running too long. Gabi would like to know who else ever runs it. So would I."
        },
        printer: {
            skill: "Active listening",
            ask: "The printer had something to contribute. Did you let it finish?",
            own: "Considers the contribution a fault. It was black, but it was thorough.",
            house: "Already uses the pages as notepaper. Has applied for a white pen.",
            other: "Says Kevin promised the device a cat. The device is waiting. The cat has been told."
        },
        tuev: {
            skill: "Showing guests around",
            ask: "The safety inspector wrote four pages about us. Nobody else writes that much.",
            own: "Calls the report a list of defects. I had already ordered a frame.",
            house: "Confirms the pleasant atmosphere. The inspector forgot to mention it.",
            other: "Says Egon laid the cables like that. Egon says they lay down like that."
        },
        pipe: {
            skill: "Generosity",
            ask: "Hot water throughout the room. Only good hotels have that. Why did you turn it off?",
            own: "Reports water damage. Not a word about how pleasant it was.",
            house: "Praises the reach of the hot water. His shoes still squeak.",
            other: "Says Chantal turned it into a spa. Chantal has been giving out appointments. Mine is on Thursday."
        },
        speech: {
            skill: "Technical support on stage",
            ask: "I am told that purple and black were not planned at all. Is that true?",
            own: "It was the cable. He might have told me before the three interviews about the symbolism.",
            house: "Understood the black. Not everybody in the hall managed that.",
            other: "Says I was standing on the cable. I am always standing somewhere."
        },
        privacy: {
            skill: "The art of forgetting",
            ask: "The deletion log has been deleted. Is that good or very good?",
            own: "Says there never was a log. That is even more thorough.",
            house: "Cannot recall any log. Did not even have to think about it.",
            other: "Says Ms Elster filed it. She did. It is under 'Cannot be found'."
        },
        koi: {
            skill: "Care for the management",
            ask: "Yield is eating again. Return no longer looks at me. What do you say to the two of them?",
            own: "Says 'water damage'. Yield and Return called it home.",
            house: "Finds the open-plan concept a success. Was silent for a moment at the carpet. I shall not forget that.",
            other: "Says I overfilled the tank. I filled the tank. The 'over' was the tank's doing."
        },
        solitaire: {
            skill: "Setting priorities",
            ask: "Millions saw your screen. Why was the red seven still lying there?",
            own: "Admits he was playing. Honest. And then he lost, too.",
            house: "Prioritised on live television. The black eight was not important enough to him.",
            other: "Says Markus showed him the game. Markus holds the house record. One hears things."
        },
        tab: {
            skill: "Discretion",
            ask: "Questions about the tab will not be answered. Do you have any questions about the tab?",
            own: "Knows what was on it. Told me. I knew already.",
            house: "Saw no tab. Not even when asked. Not even the third time. Good.",
            other: "Says it was mine. The talk was interrupted at this point for four minutes."
        },
        rust: {
            skill: "Suggestions for improvement",
            ask: "Cooling from above, without any electricity. Whose idea was it?",
            own: "Says 'leaking'. I had already written 'innovative' in the box.",
            house: "Supports the method. Has put out buckets for the results.",
            other: "Egon says it is heating water. So we heat and cool at once. Nobody else can do that."
        },
        dismissed: {
            skill: "Taking criticism",
            ask: "You were dismissed without notice. How did you handle that?",
            own: "Took the letter for a mistake and stayed. Counts as diligence.",
            house: "Read 'without notice' as an invitation and was on time. The only one.",
            other: "But for Ms Elster the letters would be valid. One comma wrong. Two hundred and forty times the same one."
        },
        iso: {
            skill: "Documentation",
            ask: "The three gentlemen wanted to see something in writing. What did you show them?",
            own: "Says we have no documentation. And then he wrote that down.",
            house: "Lives the documentation. Lived it for me on request, for about four minutes.",
            other: "Says Gabi let the gentlemen in. They wore suits. That is how I got in here."
        },
        locked: {
            skill: "Team spirit",
            ask: "The whole building was there for each other, for hours. Why did you put an end to it?",
            own: "Calls it a breakdown. That day I learned the name of my own front office.",
            house: "Made the most of it. Knows two more colleagues now and does not want to see them again.",
            other: "Says Gabi had the key. It hangs at reception so that everybody can find it. From outside."
        },
        warm: {
            skill: "Climate awareness",
            ask: "Forty-eight degrees. Other people pay for that. What did you make of it?",
            own: "Speaks of a failure. Was badly shaved and very red. Not fit for the brochure.",
            house: "Raves about the climate in the server room. Smells of sun lotion.",
            other: "Says Chantal rolled out mats in there. Eleven have signed up. I am on the waiting list."
        },
        digger: {
            skill: "Expanding the infrastructure",
            ask: "One line became two. I call that expansion. You were critical?",
            own: "Insists on a line in one piece. Thinks in old structures.",
            house: "Praises both halves. Could not decide which is the better one.",
            other: "Says Egon had the plan. The plan had a coffee stain there. The digger hit it exactly."
        },
        books: {
            skill: "A head for figures",
            ask: "The database did not agree with the result. Neither did I. Which of us is right?",
            own: "Says the data is corrupted. That explains the whole of my last year.",
            house: "Is giving the database time to think. It has been thinking since the first quarter.",
            other: "Says Ms Elster booked too precisely. She has filed the accusation. Under 'Praise'."
        },
        police: {
            skill: "Contact with the authorities",
            ask: "Two officers in the building, and nobody tells me. What did they want, and did they ask for me?",
            own: "Speaks of an investigation. They did not ask for me. I had to open a window.",
            house: "Values the exchange. Answered no questions, not even mine.",
            other: "Says something of Kevin's was running. Kevin has been running ever since."
        },
        parcel: {
            skill: "Trust in leadership",
            ask: "I tidied up the drive. Personally. Where is the gratitude?",
            own: "Says the link was wrong. It was blue and underlined. It cannot get more right than that.",
            house: "Thanks me for the clean-up. Looked at his shoes as he said it, he was so moved.",
            other: "Says it was me. That is what it says there. So he did read the article."
        },
        beans: {
            skill: "Resilience",
            ask: "A day without coffee. How many colleagues did you shout at?",
            own: "Calls the day a disaster. Gave the figure. It has two digits.",
            house: "Embraced the impulse. His hands were shaking, but in time.",
            other: "Says Gabi forgot the order. I passed that on to Gabi. We now place orders together."
        },
        cert: {
            skill: "A feeling for colour",
            ask: "The shop was red. The figures were red as well. Do you see a concept there?",
            own: "It was an expired certificate. He says he reminded me. I do not remember.",
            house: "Praises the red. Says it left nobody cold who still wanted to order something.",
            other: "Says Chantal wants to keep the red. Chantal has already ordered mugs."
        },
        loop: {
            skill: "Circular economy",
            ask: "Nothing was lost, everything came back. Why did you pull the cable?",
            own: "Calls it a loop. I had taken it for customer retention.",
            house: "Followed the cable twice and ended up here again. Has understood the principle.",
            other: "Says Markus plugged in both ends. Markus does not do things by halves."
        },
        recall: {
            skill: "Supplier relations",
            ask: "The manufacturer got in touch unprompted. Nobody else does that. Did you return the greeting?",
            own: "Wants the devices replaced because they run hot. I run hot too sometimes.",
            house: "Is very happy with the four devices. Keeps two metres away, out of respect.",
            other: "Says Ms Elster bought them because they were cheap. They were not cheap. They were reduced."
        },
        generator: {
            skill: "Reliability",
            ask: "It started. I cannot say that of everybody here. So where is the problem?",
            own: "Complains that the power did not come back afterwards. Nobody had ordered that.",
            house: "Considers the test passed. Signed in the dark, hence the edge of the desk.",
            other: "Says Egon only tested the starting. Egon's slip says 'starts'. There was no room for more."
        },
        frost: {
            skill: "A cool head",
            ask: "Two degrees. That was the target for the next decade. What do we do until then?",
            own: "Complains about ice on the equipment. I thought it was festive.",
            house: "Stands by the cooling target. Came to the talk in two pairs of socks, one of them on his hands.",
            other: "Says Markus turned the dial down for his sparkling wine. It was very good sparkling wine."
        },
        cartons: {
            skill: "Flexibility",
            ask: "The escape route was there, just elsewhere. Are you flexible enough for that?",
            own: "Calls twenty-two boxes an obstacle. I call them stock.",
            house: "Found the escape route at all times. It led to the kitchen.",
            other: "Says Markus ordered the boxes. Markus says he only said 'yes'. On the phone. Very often."
        },
        update: {
            skill: "Initiative",
            ask: "This software acts without asking. It is being considered for a management role. And you?",
            own: "Wanted to stop the update. Holds talent back.",
            house: "Congratulated the software. It did not say thank you but restarted. Very assured.",
            other: "Says Kevin pressed 'Remind me later'. Later just happened to be today."
        },
        caller: {
            skill: "Availability",
            ask: "A lady from a headquarters that does not exist. Did she leave a message for me?",
            own: "Takes the caller for a fraud. She did sound very much like headquarters.",
            house: "Will in future ask headquarters whether headquarters exists. The line was busy.",
            other: "Says Gabi put her through. Gabi is headquarters, in a sense. That would make the call genuine."
        },
        descale: {
            skill: "Showing you care",
            ask: "It was showing red. Did you talk to it or just press buttons?",
            own: "Says 'furred up'. That is no way to speak of somebody who is there every morning.",
            house: "Spoke kindly to it. Since then it has made foam for him. Not for me.",
            other: "Says Chantal stuck a heart over the warning light. So that was not affection after all."
        },
        strong: {
            skill: "Drive",
            ask: "A ten-year high. What was in that coffee, and can we have it more often?",
            own: "Calls it an overdose. I had entered it as a quarterly target.",
            house: "Has worked noticeably faster since. Filled in this form before I did.",
            other: "Says Kevin set the machine. Kevin confirmed that in one sentence, without breathing."
        },
        lastcup: {
            skill: "Honouring long service",
            ask: "The building remained operational. I noticed nothing at all. Did you notice anything?",
            own: "Says it is dead. The article says 'break'. One of the two will have to apologise.",
            house: "Respects the machine's break. Gave up his own in return. We shall remember that.",
            other: "Says Egon opened it up once more. There were more parts afterwards than before. That is growth."
        },
        grinder: {
            skill: "Respect for others' property",
            ask: "There is a piece of chewing gum at the gate. Is it yours?",
            own: "Says it is not his. Described it in great detail, however.",
            house: "Praises the experienced hands. Kept his own in his pockets.",
            other: "Says Kevin lost it. Kevin has collected it. He is chewing."
        },
        gasket: {
            skill: "Mediating in conflicts",
            ask: "Coffee and electricity do not get along, it says here. Did you try to mediate?",
            own: "Says 'mortal danger'. So he cannot mediate.",
            house: "Is grateful for the reminder. Asks what the given occasion was. I looked at him.",
            other: "Says Egon put the socket there. There was never any coffee there. Then the coffee came."
        },
        xmas: {
            skill: "Planning ahead",
            ask: "Five months ahead of the industry. When do we start on Easter?",
            own: "Finds July too early. Had tinsel on his sleeve.",
            house: "Wished me a merry Christmas. It was thirty degrees. I accepted.",
            other: "Says Chantal opened the box. It said 'Not before December'. It did not say of which year."
        },
        fund: {
            skill: "Confidentiality",
            ask: "The case is closed, and nobody tells me the name. Do you know the name?",
            own: "Knows the name and will not say it. I took notes anyway.",
            house: "Claims to know no name. Looked out of the window for a long time. There is a wall there.",
            other: "Says Gabi has known since March. Gabi says three euros forty are still missing, and looked at me."
        },
        sensor: {
            skill: "A sure touch",
            ask: "Board coffee for everybody, you only had to hold your hand in front of it. How long have you known?",
            own: "Explained the trick to me. In detail. I practised it twice afterwards.",
            house: "Regrets the operating error. Raised his hand as he said so, all by itself.",
            other: "Says Markus passed the trick on. To forty people. In Sales they call that closing."
        },
        fourteen: {
            skill: "Coffee competence",
            ask: "Fourteen buttons. How many of them have you mastered?",
            own: "Has mastered one button. It is the off switch.",
            house: "Has mastered all fourteen. Recited them for me, in Finnish.",
            other: "Says Ms Elster begrudges us the machine. She has worked out for me what my cappuccino costs. Each one."
        },
        milk: {
            skill: "Registration procedures",
            ask: "'Wilful destruction of dairy products.' I read that and think of you. Why?",
            own: "Has confessed. It was one carton. I had been expecting a cow.",
            house: "Has registered his milk. One and a half per cent, good until Thursday. Exemplary.",
            other: "Says it was Kevin. Kevin does not drink milk at all. That makes it more suspicious."
        },
        sugar: {
            skill: "Fair distribution",
            ask: "A private sugar store in my building. Are we talking grams or character?",
            own: "Reported a leap into the sugar. With a run-up. I did not know his athletic side.",
            house: "Praises the lively participation. His sleeve is still trickling.",
            other: "Says Egon cleared the throne away before I could see it. I would only have sat for a moment."
        },
        mett: {
            skill: "Taking part in company life",
            ask: "A hedgehog made of raw mince, several hours in the sun. And how is the rest of the department?",
            own: "Advises against the hedgehog. Late. I had eaten two of its eyes.",
            house: "Thought the spread a success. Went a little pale at the word 'onion'.",
            other: "Says Ms Elster did not chill it. She says nobody used to in the old days. She is the only one left from them."
        },
        list: {
            skill: "Sense of order",
            ask: "Ninety-seven per cent labelled. Who are the three per cent, and is one of them sitting in front of me?",
            own: "Owns up to a yoghurt. Had it with him. It was still not labelled.",
            house: "Praises the rate. Since the notice his sandwich has worn a name badge.",
            other: "Says Ms Elster has something against him. She has. It fills a folder, and the folder is labelled."
        },
        decaf: {
            skill: "A clear head",
            ask: "It says here that some of the responses could be read aloud. Was yours among them?",
            own: "Read his response to me. My front office closed the door.",
            house: "Feels clearer than ever. Called me 'Mum' twice.",
            other: "Says Gabi has hidden the real coffee. Gabi is selling it. All I know is what it costs."
        },
        grounds: {
            skill: "Foresight",
            ask: "Gabi read that I shall lose something I have never used. Do you know what she means?",
            own: "Does not believe in coffee grounds. Yet he knew what this form would say today.",
            house: "Finds the service non-binding. Says the quarterly report is too. Nobody asked him that.",
            other: "Says Gabi is only guessing. So am I. Gabi is right more often. She is getting my quarterly report."
        },
        shadow: {
            skill: "Being unmistakable",
            ask: "Are you Miller? I have asked everybody since that Möller was here.",
            own: "Made a credible case for being Miller. The other one was friendlier.",
            house: "Welcomed the colleague. Or the colleague welcomed him. One of the two has signed.",
            other: "Says Ms Elster has billed the external man as Miller. Then I would have this form twice."
        },
        raccoons: {
            skill: "Attracting new talent",
            ask: "Three applicants at the door, and you did not ask them in?",
            own: "Fed the first one himself. That is how it started, he says. That is how I started too.",
            house: "Finds the three well fed. Has nothing to add, he is hungry.",
            other: "Says Egon gave them his sandwich. He has never offered me one."
        },
        odour: {
            skill: "Indoor climate",
            ask: "The fan ensured an even distribution. I call that fair. Do you?",
            own: "Named the thing that was distributed. I had a biscuit in my mouth.",
            house: "Speaks of a natural cause. Did not come any closer as he said it. I thank him for that.",
            other: "Says Kevin cleaned up. Kevin smells it differently. Kevin smells different altogether."
        },
        rat: {
            skill: "Handling small animals",
            ask: "A rodent without a pass. Did you offer it one?",
            own: "Gave it a doughnut and a name. I have waited years for either.",
            house: "No longer leaves anything lying about in the server room. He eats it first now.",
            other: "Says Egon set traps. One of them found Egon. He still wears the shoe."
        },
        rig: {
            skill: "Building assets",
            ask: "A switch with six graphics cards burned without external influence. What was it earning?",
            own: "Says it was not a switch. Told me the exchange rate. I had to sit down.",
            house: "Mourns the switch. Has a very expensive photo of it.",
            other: "Says the switch was Kevin's. Kevin has asked whether he can settle the damage in bitcoin."
        },
        cloud: {
            skill: "Credibility",
            ask: "I have praised this cloud in public three times. I am now told I have never seen it.",
            own: "Says there is no cloud. He might have said so before my speech 'We are the cloud'.",
            house: "Continues to assume a cloud. Pointed upwards as he said it. Convincing.",
            other: "Says Markus sold it. Twice. To the same customer. I call that sales."
        },
        fans: {
            skill: "Perseverance in warm times",
            ask: "The server room was warming up. Athletes do that too. What was it for?",
            own: "Had put off the maintenance himself. Admits it. One is not often surprised these days.",
            house: "Praises the fresh air. Nine fans, and mine was one of them. I had been missing it.",
            other: "Says Ms Elster checked the invoice. It was wrong by four cents. The repair costs more than four cents."
        },
        rackart: {
            skill: "Artistic expression",
            ask: "A server rack under a preservation order. May I do the opening?",
            own: "Wants to use the rack. Some artists have no relationship with their own work.",
            house: "Touches nothing, replugs nothing, uses nothing. Has the quietest area in the building.",
            other: "Says Egon donated the cable ties. Egon would like to be named on the plaque, but in small letters."
        },
        psu: {
            skill: "Willingness to invest",
            ask: "Four thousand eight hundred euros, and it glows. Does it also glow when we make a profit?",
            own: "Admits that one for fifty would have done. That is now on the form. I did not want to know.",
            house: "Stands by the purchase. Had his picture taken in front of it, in the green light.",
            other: "Says Markus recommended the consultant. The consultant recommended Markus. I recommend a pause."
        },
        capsule: {
            skill: "Preserving and renewing",
            ask: "The paperless office has been announced on paper. Do you have a copy for me?",
            own: "Says the paperless office will never come. Needed three pages to say so.",
            house: "Is looking forward to the paperless office. Has put it in his diary. In pencil.",
            other: "Says Egon soldered the tin shut back then. Egon knows what is in it. He says there is no hurry."
        },
        choir: {
            skill: "Harmony in the team",
            ask: "The server room is humming in a major key. Is it true that somebody has taken the bass part?",
            own: "Says there are people singing. In my server room. I asked whether they know any carols.",
            house: "Says it is the fans. Demonstrated the second part for me. The fans' second part.",
            other: "Says Egon is humming. Egon has always hummed. The only new thing is that somebody sings along."
        },
        toner: {
            skill: "Honouring contracts",
            ask: "Paragraph 128. I never read past four. What do the others say?",
            own: "Put the foreign ink in himself. It was cheaper. That has never done anybody any good here.",
            house: "Has read the paragraph. Aloud. My front office can now recite it with him.",
            other: "Says Ms Elster ordered the cheap cartridge. She does not call it cheap, she calls it cyan."
        },
        hub: {
            skill: "Digital openness",
            ask: "No more buttons. I liked the buttons. Did you like the buttons?",
            own: "Hit the old printer. Then the new one came. It is much the same with superiors.",
            house: "No longer prints. Held up his self-assessment on a screen.",
            other: "Says Markus took out the subscription. He gets a cut of every page. He prints a great deal."
        },
        carton: {
            skill: "Dealing with the past",
            ask: "R. Schmidt left in 2019, and his box was more diligent than some people here. Why did it have to go?",
            own: "Disposed of the box. It said 'DO NOT THROW AWAY'. Does not read to the end.",
            house: "Noticed the gap and greeted the new box. The new one did not greet him back.",
            other: "Says Gabi must have seen who brought the new one. Gabi sees everybody. Gabi saw nobody."
        },
        fruit: {
            skill: "Health awareness",
            ask: "Participation is counted in pieces. There is a question mark next to your name. What does it mean?",
            own: "Commented on the business with the fruit. At length. I only wanted a number.",
            house: "Approves of fruit. Was looking at a doughnut as he said so. It was mine.",
            other: "Says Chantal only put the basket there for the photo. The kiwis are made of wax. I have eaten one."
        },
        chair: {
            skill: "Posture",
            ask: "My chair was already warm the first time I sat in it. How do you explain that?",
            own: "Told me where he was. Knew about setting three. Setting three is not in the manual.",
            house: "Welcomes prevention from the top. Sat very straight as he said it. Conspicuously straight.",
            other: "Says I left the door open. I always leave every door open. People walk past all the same."
        },
        vest: {
            skill: "Willingness to volunteer",
            ask: "A vest and the duty to be unpopular. How is the vest working out?",
            own: "Did not want the post. The best never do. I did not want mine either, everybody says.",
            house: "Bears his duty with composure. He had already mastered the second half.",
            other: "Says Egon is far more unpopular. Egon thanked him for that and now wants a vest too."
        },
        gate: {
            skill: "Culture of welcome",
            ask: "The gate addressed me as 'Administrator'. I accepted the codes. Where do I hand them in?",
            own: "Changed something about the gate. Cannot change it back. Honest right up to the canteen door.",
            house: "Feels welcome. Has gone to lunch four times a day since the change.",
            other: "Says Kevin taught the gate to speak. It greets him back. Kevin has somebody now."
        },
        rail: {
            skill: "Open doors",
            ask: "The door changed its shape under the use of force. Which of the two started it?",
            own: "Had tied the door shut with cable ties. Twelve of them. Not a man to leave a door ajar.",
            house: "Uses the opportunity. Does not smoke at all. Just likes standing in a draught.",
            other: "Says Egon should have straightened the rail long ago. Egon says it is straight. The building is crooked."
        },
        deskbook: {
            skill: "Attachment to the workplace",
            ask: "A desk and a manual are considered inseparable. It took my wife and me longer.",
            own: "Hit the button with the manual until it stayed there. That is how one absorbs a subject.",
            house: "Still works at the desk. Now knows what is on page 40. Just not what is on 41.",
            other: "Says Chantal declared it art. There has been an offer. The desk stays, the colleague is available."
        },
        seats: {
            skill: "Mobile working",
            ask: "A chair is not a pool vehicle. How many chairs are you running at present?",
            own: "Says his was stolen. Describes it like a relative. I passed him a tissue.",
            house: "Has not moved any chair. Rolled into the talk on one.",
            other: "Says Chantal has two now. Chantal says the second one is for her reach."
        },
        poster: {
            skill: "Photogenic qualities",
            ask: "The picture was spontaneous. You are eating very boldly in it. Was that the whole kebab?",
            own: "Wants the posters taken down. Yet it is the only picture in which he looks innovative.",
            house: "Stands by the campaign. Signed one for me. In sauce.",
            other: "Says Chantal takes photos without asking. Chantal photographed this talk. I look good."
        },
        labels: {
            skill: "Logistical thinking",
            ask: "Everything I print gets shipped. My wife was in Timbuktu. What do you have to say to that?",
            own: "Set up the redirection himself. Offers to undo it. My wife is against that.",
            house: "Praises the delivery times. Three days to Timbuktu. The internal post takes five.",
            other: "Says Kevin mixed up the printers. I printed out Kevin's name. He was collected around eleven."
        },
        foil: {
            skill: "Shielding",
            ask: "Three routers in kitchen foil. How long do they stay fresh?",
            own: "Says no signal gets through foil. My sandwich confirmed that it has never received anything.",
            house: "Considers the matter open. Wore a cap to the talk. It crackled.",
            other: "Says Ms Elster approved the foil. One roll, household size, charged to the wireless."
        },
        grey: {
            skill: "Capacity for transformation",
            ask: "The gentleman in grey called me 'circle two'. Is that above or below 'circle one'?",
            own: "Says the man is not one of us. Yesterday I asked him to call me by my first name.",
            house: "Feels transformed. Could not say from what. Nor into what.",
            other: "Says Gabi let him in. He had said 'kick-off'. That word opens every door here."
        },
        ideas: {
            skill: "Wealth of ideas",
            ask: "Forty-one ideas, and one of them shows me as a balloon. Have you evaluated it?",
            own: "Says three of the ideas are usable. The balloon is not one of them. I think it is a good likeness.",
            house: "Overwhelmed by the response. Could say nothing about any of the slips. Overwhelmed again.",
            other: "Says the balloon is Chantal's. Chantal says she never draws without glitter. The case remains open."
        },
        vibes: {
            skill: "Written expression",
            ask: "Thirty-four colleagues were reading along. I am not in that group. Why am I not in that group?",
            own: "Read out to me what it said about him. It was accurate. I have adopted it.",
            house: "Says it was nothing, and deleted anyway. Two good reasons. One would have been enough.",
            other: "Says Chantal picked the wrong group. Chantal has explained that in a third group."
        },
        button: {
            skill: "Plain language",
            ask: "'DO NOT TOUCH' is said to be ambiguous. What did you take it to mean?",
            own: "Considers the label clear. It was pressed all the same. So he is wrong.",
            house: "Welcomes the translation with pictures. Has drawn one. I would have pressed it.",
            other: "Says it was Kevin. Kevin says the button had such a lovely glow. I want to see that."
        },
        bay: {
            skill: "Closeness to the management",
            ask: "Somebody has recently been parking next to me. Subject to recall. Do you know who approved that? I do not.",
            own: "Told me what he got the space for. I asked for that not to be written down.",
            house: "Knows of no such matter. Was playing with a car key as he said it.",
            other: "Says Markus has been on the waiting list for four years. Markus is standing there now. I can see him from here."
        },
        pallet: {
            skill: "Purchasing authority",
            ask: "Five pallets of milk, ordered by a fridge. Did it ask for a discount?",
            own: "Read the password out to the fridge. It listened. I cannot say that of any colleague.",
            house: "Supports the fridge's decision. Has been drinking against the pallets ever since.",
            other: "Says Egon accepted the delivery. Egon signed for it, as 'fridge'. Legally that is interesting."
        },
        survey: {
            skill: "Open feedback",
            ask: "One anonymous answer read: 'It's me, Miller.' Would you like to comment?",
            own: "Does not consider the survey anonymous. Wrote that in the survey, which is how I know.",
            house: "Praises the anonymity. Asked first whether the microphone was on.",
            other: "Says Chantal reads everything. Chantal replied 'Not true' before he had finished."
        },
        soot: {
            skill: "Coverage",
            ask: "Reception was black for a whole day. Did it suit anybody?",
            own: "Had been giving a lecture on toner, and then the toner came. Strong teaching.",
            house: "Speaks of an application. Shows where it ends on his shirt. It does not end.",
            other: "Says Gabi shook it. Gabi says the packet reads 'Shake before use'. That was the orange juice."
        },
        rattle: {
            skill: "Keeping your feet on the ground",
            ask: "Two folders went wandering. They were filed under 'Provisions'. Where are they now?",
            own: "Says the copier is done for. It once gave me a firm handshake. The copier did.",
            house: "Enjoyed the vibrations. His cup made it to the next room meanwhile.",
            other: "Says Ms Elster copies too much. She copies every copy once more, in case the copy gets lost."
        },
        smart: {
            skill: "Ability to consent",
            ask: "Every door stayed shut until somebody agreed. That is how I picture leadership. Did you agree?",
            own: "Speaks of false imprisonment. Markus spoke of a toilet. They need to agree on a version.",
            house: "Agreed without reading. We probably belong to somebody now.",
            other: "Says Markus recommended the system. From inside. Through the door."
        },
        dial: {
            skill: "Clear instructions",
            ask: "Red or blue. There are only two possibilities. How did you arrive at the third?",
            own: "Says the dial is labelled wrongly. The dial is not labelled at all. That was what he meant.",
            house: "Leaves the colours as they are. In return he now mixes them up reliably.",
            other: "Says Egon turned it. Egon asked, then turned, then froze. In the right order."
        },
        arm: {
            skill: "Courtesy",
            ask: "For three years the screen has been bowing. To me, I thought. To whom?",
            own: "It was a loose screw. I should have liked to know that before my speech of thanks.",
            house: "Considers the bow appropriate. Bowed himself. Had trouble getting back up.",
            other: "Says Markus was holding on to the arm. While closing a deal. It was a big deal."
        },
        mother: {
            skill: "Family friendliness",
            ask: "You have spoken to my mother. Did she say anything about me?",
            own: "Passed on what she said. I am now wearing a jacket.",
            house: "Supports the rule for all mothers. Mine sent him a cake all the same. Him.",
            other: "Says I never answer the phone. At that moment it rang. We both looked at the phone."
        },
        payroll: {
            skill: "Keeping things confidential",
            ask: "Have you forgotten columns C to H? All of them? G as well?",
            own: "Still knew what was in G. Asks what it is for. I ask myself that every month.",
            house: "Has forgotten everything. Including our appointment. Had to be fetched.",
            other: "Says Ms Elster sent it. Ms Elster has never made a mistake in this building. That is now my problem."
        },
        trucks: {
            skill: "Team experience",
            ask: "An hour in a queue counts as a team experience. Whom did you experience it with?",
            own: "Worked out for me what the hour cost. The burger was cheaper. The burger was small.",
            house: "Raves about the team spirit in the queue. Is on first-name terms with the man in front by now.",
            other: "Says Markus jumped the queue. Markus calls it 'pipeline'."
        },
        lunchfire: {
            skill: "Break culture",
            ask: "The server room called during the lunch break. Who gave it the number?",
            own: "Says the server room knows no breaks. Then it should talk to Human Resources.",
            house: "Is grateful for the notice. Says sixty seconds is a lot. Kept chewing as he said so.",
            other: "Says Kevin was nearest. Kevin was in the canteen. Then he was very fast."
        },
        sweep: {
            skill: "Appetite for risk",
            ask: "People are betting on your outages. I have put my money on Friday. Can anything be done?",
            own: "Knows about the bets and knows the odds. Knows them better than he knows the server.",
            house: "Condemns gambling. The server ran the whole time. Fourteen people are annoyed.",
            other: "Says Markus keeps the list. I know. He owes me eighty-five euros."
        },
        offer: {
            skill: "Staff retention",
            ask: "A competitor wanted one of our young talents. Did he ask about me as well?",
            own: "Told the boy what he thinks. Told me too. It was not the same thing.",
            house: "Confirms the quality of our training. Asked what the company phone costs. I changed the subject.",
            other: "Says Kevin showed the mail around. Under the table. At every table. A hard-working boy."
        }
    },
    open: [
        "Sit down, Miller. We do this in writing. I have read that people listen to each other better that way.",
        "There you are again. I have read your file. It is thinner than last time. Did you take something out?",
        "Take a seat. Not the armchair. The armchair is for talks that end well.",
        "I have kept half an hour free for you. You are four minutes early. We shall both sit here for a moment.",
        "The outcome of this talk is open. I have already entered the outcome, but in pencil.",
        "Let us start with something positive. I am waiting. Very well, we shall take the articles.",
        "My consultant says I should merely mirror you today. So: good afternoon, Miller. Your turn.",
        "I am holding four of these talks today. Two are over. There were tears in one of them. I shall not say on which side of the desk."
    ],
    aims: [
        "Let us come to your future. I have printed out three. Take one, I need the others for your colleagues.",
        "A target is only a target once it is written down. I have written it down. All you have to do is want it.",
        "Pick something. There is no wrong target. There is only the one you do not meet.",
        "Three targets, one of them can be met. My consultant says I should not tell you which. He does not know either.",
        "I believe in you, Miller. But I prefer to measure."
    ],
    after: [
        "The form goes into a drawer that already holds a great many. Dr Wichtig pushes it shut with his knee.",
        "You sign. The pen belongs to Dr Wichtig, who does not let go of it, and so both of you sign a little.",
        "The next one is already sitting in the front office. He looks at you as if you had come from the dentist.",
        "Dr Wichtig gets up and shakes your hand. Then he remembers that the talk is being held in writing, and he writes 'handshake' on the form.",
        "You are given a carbon copy. All that can be read on it are the answers of the man before last.",
        "In the corridor the right answer to the first question comes to you. You tell it to the lift."
    ],
    first: "According to your file this is your first development talk. According to another file you have had eleven and were happy with all of them.",
    back: {
        kevin: [
            "Kevin has been here too. Asked about his weaknesses, he said your name. Then he asked whether that counts.",
            "Kevin brought a list: 'Things that were really Miller'. Two pages. One of them with drawings.",
            "Kevin brought his mother to his talk. She asked some very good questions. I now have a target as well.",
            "Kevin is no longer speaking to you. He asked me to pass that on. And whether you could help him with the printer later."
        ],
        chantal: [
            "Chantal has re-enacted your last talk as a short video. She plays you. She bought a shirt specially.",
            "Chantal says you give off bad vibes. I have moved the chair further away since.",
            "Chantal has cut you out of a photo. Your hand is still on Egon's shoulder.",
            "Chantal is planning a campaign for more trust among colleagues. On the draft you have a black bar across your eyes."
        ],
        egon: [
            "Egon said one single sentence in his talk: 'That Miller.' When asked, he repeated it.",
            "Egon has been at your radiator. He says it is broken as of now. He also knew for how long.",
            "Egon showed me the key to your office. He did not want anything. I was merely to know that he has it.",
            "Egon said nothing in his talk for eight minutes. I have never learned so much about you."
        ],
        gabi: [
            "Gabi told me what you said in the kitchen when you thought she had gone. Gabi is never gone.",
            "Since your last talk Gabi has been putting every polling company through to you. She lists it under 'service'.",
            "Gabi now spells your name differently on the phone. Your parcels have been going to a Mr Milner in Bremen ever since. He has written to thank us.",
            "Gabi says she is not cross with you. She said it four times, more quietly each time."
        ],
        markus: [
            "Markus has offered you to a customer as a free extra. The customer is still thinking about it.",
            "Markus says he lost a deal because of you. He showed me the spot where he was standing.",
            "Markus brought a presentation to his talk. Fourteen slides. On thirteen of them you are the problem, on the last one he is the solution.",
            "Markus demands an apology from you. Failing that, he will take your office chair. I believe it was about the chair all along."
        ],
        elster: [
            "Ms Elster has re-examined an old expense claim of yours. It was about a bread roll. It is about it again now.",
            "Ms Elster said nothing about you. She put a folder on the desk and left.",
            "Ms Elster showed me your leave request. It is still with her. I was to see how well it lies there.",
            "Ms Elster has worked out what you cost the company per sentence. I would ask you for short answers today."
        ],
        wichtig: [
            "Last time you said it was me. I have thought about it. It is in my CV now.",
            "My mother asked the name of the gentleman who tells me the truth. She would like to invite you to dinner. Not me.",
            "Last time you put the blame on me. I then asked myself in for a talk. It went well. I have promoted myself.",
            "The other day you said it was me. I have replaced the chair I was sitting in at the time. It has been quiet since."
        ]
    },
    praise: {
        kevin: [
            "Kevin said he learned everything from you. I then went and had a look at the server room.",
            "Kevin named you as his role model, ahead of a cat from the internet. It was close.",
            "Kevin brought a picture of you, he had painted it himself. You are wearing a cape. I am in the background and very small.",
            "Kevin wants to be like you one day. I advised him to think it over carefully. He nodded and went on eating."
        ],
        chantal: [
            "Chantal called you 'authentic'. I did not know we were allowed to be.",
            "Chantal wants you on the next poster. With your mouth closed this time.",
            "Chantal gave you five stars out of five. I asked what I would get. She then had to leave urgently.",
            "Chantal says one knows where one stands with you. I asked where. She said it was just a feeling."
        ],
        egon: [
            "Egon nodded when your name came up. Then he nodded again. I had it minuted.",
            "Egon says you can stay. I had not asked him.",
            "Egon lends you the good screwdriver. I did not know there was a good one. He never told me.",
            "I asked Egon about you. He took off his cap, thought about it and put it back on. I entered 'very good'."
        ],
        gabi: [
            "Gabi had only good things to say about you. For forty minutes. There were also many good things about others that I did not want to know.",
            "Gabi says you say good morning. None of the others had that in their file.",
            "Gabi only puts calls through to you once you have finished eating. This week she has twice connected me to my soup.",
            "Gabi has your birthday in her calendar, with a heart. Mine is in there too, under 'Deliveries'."
        ],
        markus: [
            "Markus would sell you on at any time. Coming from him that is the highest praise.",
            "Markus says one can work with you. He looked at his watch as he said it, but it was an expensive watch.",
            "Markus gives you the staff discount. I asked why I do not get one. He says I never haggled.",
            "Markus called you 'my friend' in front of a customer. The invoice for that came to me."
        ],
        elster: [
            "Ms Elster found nothing wrong with your last claim. She looked twice. It made her uneasy.",
            "Ms Elster said: 'Mr Miller is in good order.' She also told me on which shelf.",
            "Ms Elster gave you a ballpoint pen without a form. I offered her a doctor.",
            "Ms Elster said your name and did not sigh. With me she starts sighing when I knock."
        ],
        wichtig: [
            "Nobody said anything about you. I did. I mentioned you in a speech. It was the speech about expenses.",
            "I thought about you, in the shower. Please do not read anything into that.",
            "I asked around for somebody who has something good to say about you. In the end I asked myself. I need a little more time.",
            "I have put your name into my phone. Until now you were in there as 'man with cable'."
        ]
    },
    goals: {
        coffee: {
            name: "Coffee: six cups a day on average, at most",
            why: "Coffee is an expense one can smell.",
            done: "{n} cups in {d} days, as agreed. Ms Elster measured all the same, by the rings.",
            missed: "{n} cups in {d} days. The target was exceeded, only in the other direction."
        },
        server: {
            name: "Server room: six visits a day on average, at least",
            why: "I want people to see you working. Nobody sees you in there. That is my concession.",
            done: "{n} visits in {d} days. The server room has not complained. It has not said thank you either.",
            missed: "{n} visits in {d} days. The server room says it noticed."
        },
        calls: {
            name: "Telephone: twelve calls a day on average, at least",
            why: "The system was expensive. I want it to ring.",
            done: "{n} calls in {d} days. At that rate the system will have paid for itself in eighty years.",
            missed: "{n} calls in {d} days. I rang once myself. Nobody was there. I was very friendly."
        },
        walks: {
            name: "Errands: four a day on average, at most",
            why: "Whoever walks through the building gets seen. Whoever gets seen gets asked something. Then it comes to me.",
            done: "{n} errands in {d} days. On the fourth floor they now take you for a rumour. That was the idea.",
            missed: "{n} errands in {d} days. I met you three times on the way here. I was sitting down."
        },
        excuses: {
            name: "Excuses: one a day on average, at most",
            why: "I know them all by now. The dentist rang me back.",
            done: "{n} excuses in {d} days. So you nearly always told us why you did not want to. That was not pleasant either.",
            missed: "{n} excuses in {d} days. I have collected them. I now use two of them at home."
        },
        tickets: {
            name: "Tickets: five open in the evening on average, at most",
            why: "Nought looks suspicious. Six looks human. Five is a compromise.",
            done: "{n} an evening on average, over {d} days. I wrote a few myself in that time so that nobody would notice.",
            missed: "{n} an evening on average, over {d} days. One of them is mine. It is the one with the exclamation marks."
        },
        stays: {
            name: "Attendance: until half past four on four days out of five",
            why: "At half past four I look out of the window and count. It is my favourite part of the day.",
            done: "Stayed to the end on {n} of {d} days. I waved to you. You were in a hurry.",
            missed: "Stayed to the end on {n} of {d} days. On the others we could hear you up here."
        },
        mails: {
            name: "Mail: leave one unread every third day, at most",
            why: "I write these mails at night. It would be nice if somebody read them.",
            done: "Unread in {d} days: {n}. So you read the newsletter. Voluntarily. I had never dared to ask anybody.",
            missed: "Unread in {d} days: {n}. One of them said that this talk was cancelled."
        },
        finds: {
            name: "Lost property: one item a day on average, at least",
            why: "You are always finding things. I have been looking for my fountain pen since March.",
            done: "{n} items in {d} days. The pen was not among them. Please go on looking, discreetly.",
            missed: "{n} items in {d} days. I have since found the pen myself. It was in my hand."
        },
        lazy: {
            name: "Commitment: 45 per cent laziness in the evening on average, at most",
            why: "Nought per cent would be unnatural. I am at forty-four myself, a doctor has confirmed it.",
            done: "{n} per cent on average, over {d} days. That makes you harder-working than me. It stays between us and the file.",
            missed: "{n} per cent on average, over {d} days. The motion sensor in your office has reported a fault: it has nothing to do."
        },
        radar: {
            name: "Distance: 35 per cent Boss Radar in the evening on average, at most",
            why: "I think of you too often in the evening. That has to stop, and it has to start with you.",
            done: "{n} per cent on average, over {d} days. This morning I had to look up who you are.",
            missed: "{n} per cent on average, over {d} days. I have even dreamed about you. You had handed in your notice. Then the alarm went off."
        },
        calm: {
            name: "Composure: 50 per cent Aggro at most, every other evening",
            why: "My consultant is counting how often your door slams. He has asked me for a second pen.",
            done: "Stayed calm on {n} of {d} evenings. Two colleagues have asked whether you are ill.",
            missed: "Stayed calm on {n} of {d} evenings. On the others my portrait fell off the wall up here."
        }
    },
    verdicts: {
        own3: [
            "Mr Miller always says what happened. In doing so he has helped to settle many questions that we had not asked.",
            "Mr Miller has an excellent memory. He has shown no consideration in using it.",
            "Mr Miller corrected three articles. The press office asks that he be consulted before publication in future. We have refused the request.",
            "Mr Miller contradicted us three times without raising his voice. This was felt to be threatening. It was Dr Wichtig who felt it.",
            "Mr Miller's statements can be relied upon. The company is examining whether it can afford that."
        ],
        own2: [
            "Mr Miller was honest in the main. The other part was the most pleasant of the talk.",
            "Mr Miller made an effort to break the truth to us gently. Twice he did not succeed.",
            "Mr Miller distinguishes reliably between what happened and what is on the portal. In one case he let us persuade him.",
            "Mr Miller corrected two statements made by the portal. The portal was asked about this and stands by its account.",
            "Mr Miller is capable of being other than honest. In two cases out of three he chose not to be."
        ],
        house3: [
            "Mr Miller has confirmed every version the company gave. He was so convincing that we now believe them ourselves.",
            "Mr Miller and the company are of one mind on every point. The mind is the company's. It suits him.",
            "Mr Miller enriched the talk by not prolonging it.",
            "Mr Miller agreed to all three points, to the first while he was still standing.",
            "Mr Miller's statements match the portal word for word, including the typing error. We had overlooked that until now."
        ],
        house2: [
            "Mr Miller has largely adapted to circumstances. Once he remembered something. We are carrying that as a residual risk.",
            "Mr Miller is flexible. Two thirds of his memory is as well.",
            "Mr Miller toes the company line and trips over it in only one place.",
            "Mr Miller confirmed two articles and sighed at one. The sigh has been placed on file.",
            "Mr Miller stands behind the company. The distance has been measured and is permissible."
        ],
        other3: [
            "Mr Miller was not involved in any of the incidents. He was merely present at all of them.",
            "Mr Miller knows his colleagues well and speaks openly about them. At their own request they no longer greet him.",
            "Mr Miller gave us three names. We have noted and invited them. It is getting crowded in the front office.",
            "With every question Mr Miller thinks of others first. The others have been notified in writing.",
            "By his own account Mr Miller was not in the building at all during the period in question. The time clock sees it differently. It is being checked."
        ],
        other2: [
            "Mr Miller has a keen eye for responsibilities. Once he found his own.",
            "Mr Miller passes a great deal on to the team. The team has asked to be given less.",
            "Mr Miller likes to work in a team, particularly when something goes wrong.",
            "Mr Miller praises nobody, but he does not forget anybody either.",
            "For two of the incidents a name occurred to Mr Miller at once. He spelled it each time without being asked."
        ],
        mixed: [
            "Mr Miller gave three kinds of answers to three questions. We now have a complete picture and do not know of whom.",
            "Mr Miller is versatile. Depending on the question, somebody else is sitting there. We should like to go on working with the second one.",
            "Mr Miller cannot be classified. We tried three folders. He is now on top of the cabinet.",
            "Mr Miller told the truth, confirmed the company and incriminated somebody. The form does not provide for anything else.",
            "The consultant made a chart out of Mr Miller's answers. It turned out to be a circle."
        ]
    },
    titles: {
        own: [
            "Officer for Inconvenient Details",
            "Head of Plain Speaking (No Team)",
            "Specialist in What Really Happened",
            "Senior Witness",
            "Officer for 'I Did Say So'",
            "Chief Investigator in His Own Case"
        ],
        house: [
            "First Confirmer",
            "Head of Agreement",
            "Officer for the Official Version",
            "Full-Time Nodder",
            "Echo of the Board",
            "Acting Head of Consent"
        ],
        other: [
            "Head of Forwarding",
            "Coordinator for Other People's Mistakes",
            "Officer for Others' Responsibilities",
            "Senior Finger-Pointer",
            "Specialist in Proof of Origin",
            "Distributor of Credit"
        ],
        mixed: [
            "Senior Miller",
            "Deputy to Himself",
            "General Specialist",
            "Miller on Duty",
            "Miller (Assorted)",
            "Specialist in Everything Else"
        ]
    },
    pay: [
        "The pay rise is 0.3 per cent. It applies retroactively as soon as it has been decided.",
        "Instead of a pay rise there is a new title. The old one is to be handed in by Friday.",
        "A rise is possible. This refers to the desk.",
        "The rise was approved and shared among everybody. That left one cent a head. It is at reception.",
        "Money was discussed. Dr Wichtig did the discussing. It was his.",
        "The bonus equals one month's pay. It is an apprentice's pay and goes to Kevin.",
        "The budget for rises has been used up. It now has a massage function.",
        "Instead of money Miller receives trust. It is not transferable and expires at the end of the quarter.",
        "Pay will be brought into line with performance as soon as a method is found by which neither of them notices.",
        "In recognition Miller may leave on time on a Friday of his choice. Fridays are currently out of stock."
    ],
    evening: [
        {
            id: "talk_day",
            t: "Gave the name in the development talk.",
            results: {
                own3_0: {
                    d: [
                        "The truth, three times",
                        "Development talk with Dr Wichtig, in writing, so that we listen to each other better. Three times I said how it really was. Three times he changed his pen. By the end he was writing with a highlighter."
                    ]
                },
                own3_1: {
                    d: [
                        "I have a memory",
                        "Development talk. For every article from the portal I told him what had actually been going on. At the third one he looked out of the window and asked whether I had any hobbies."
                    ]
                },
                own3_2: {
                    d: [
                        "He did ask",
                        "Dr Wichtig wanted to know how the three articles came about, and I told him, one after the other. He said: 'I did not want to know in that much detail', and wrote down precisely that."
                    ]
                },
                own3_3: {
                    d: [
                        "Contradicted, quietly",
                        "Development talk. I said how it was with all three articles, at a normal volume. Each time Dr Wichtig rolled back a little in his chair. For the last one I had to shout."
                    ]
                },
                own3_4: {
                    d: [
                        "My share",
                        "Dr Wichtig questioned me about three articles, and I did not gloss over anything, not even the part that was down to me. That was when he started taking notes."
                    ]
                },
                own2_0: {
                    d: [
                        "Almost honest",
                        "Development talk, three articles, three questions. Twice I said how it was. The other time he smiled, and now I don't know whether to be annoyed."
                    ]
                },
                own2_1: {
                    d: [
                        "Form 12/B",
                        "Went to the development talk. The form has a very small box for 'What really happened'. I needed it twice, and the second time I went on in the margin."
                    ]
                },
                own2_2: {
                    d: [
                        "Two out of three",
                        "Development talk. I contradicted two of the articles, for the remaining one I was too tired. That is the only one he marked, and he wrote 'potential' beside it."
                    ]
                },
                own2_3: {
                    d: [
                        "The shorter version",
                        "In the development talk I corrected two articles from the portal. He put my version next to the printed one and counted the lines. They are going with the shorter one."
                    ]
                },
                own2_4: {
                    d: [
                        "No, twice",
                        "Development talk with Dr Wichtig, three articles. Twice I said no and explained why. Once I was hungry and took a short cut."
                    ]
                },
                house3_0: {
                    d: [
                        "All is well",
                        "Development talk. Dr Wichtig put three articles in front of me, and three times I said: that is exactly how it was. In the lift on the way back it occurred to me that I had been there."
                    ]
                },
                house3_1: {
                    d: [
                        "Of one mind",
                        "At the development talk I agreed with everything. It went very quickly. We had eleven minutes left over and sat them out in silence."
                    ]
                },
                house3_2: {
                    d: [
                        "Nodded",
                        "Development talk with Dr Wichtig. I nodded three times. The third time he had not asked anything yet. He let it count all the same."
                    ]
                },
                house3_3: {
                    d: [
                        "Still warm",
                        "I had prepared three answers for the development talk. I needed one, three times. When I left, the chair was still warm from the man before me."
                    ]
                },
                house3_4: {
                    d: [
                        "Nice picture",
                        "Development talk. Three articles, 'correct' three times. Dr Wichtig wanted to know whether I had noticed anything at all while reading. I said it was a nice picture."
                    ]
                },
                house2_0: {
                    d: [
                        "As per the file",
                        "Development talk. Twice I confirmed the version from the portal, it was shorter than mine. The third time something else slipped out. He noted it down in pencil."
                    ]
                },
                house2_1: {
                    d: [
                        "Two thirds of it",
                        "Dr Wichtig wanted to know whether the articles on the portal are right. I let two of them be right. He said 'Thank you'. I think it was meant for those two."
                    ]
                },
                house2_2: {
                    d: [
                        "Two ticks",
                        "At the development talk I ticked off two articles as though they were true. One I could not. The tick now looks like a question mark, and that is how he read it out, too."
                    ]
                },
                house2_3: {
                    d: [
                        "Breathed out",
                        "Development talk. Twice I said the portal was right. At one article I first breathed out for a long time. 'How do you spell that?' asked Dr Wichtig."
                    ]
                },
                house2_4: {
                    d: [
                        "One more sheet",
                        "Went to the development talk. Two of the three articles I left as they were, they no longer hurt anybody. For the other one he had to fetch another sheet."
                    ]
                },
                other3_0: {
                    d: [
                        "It wasn't me",
                        "Development talk. To three questions I said three names. It was surprisingly easy. On the way back all three of them said hello to me, one after the other."
                    ]
                },
                other3_1: {
                    d: [
                        "Three names",
                        "In the development talk I pointed at others three times. Dr Wichtig took notes without looking up. This afternoon the kitchen was empty when I came in. It had been full a moment before."
                    ]
                },
                other3_2: {
                    d: [
                        "Collegial",
                        "Dr Wichtig asked, and three times I named somebody else. He said it was the shortest appraisal in years. There are now three names on my form, and mine is only at the top."
                    ]
                },
                other3_3: {
                    d: [
                        "Always the others",
                        "Three times Dr Wichtig asked who that had been, and three times I knew. I looked at my shoes while I said it. They could do with a polish."
                    ]
                },
                other3_4: {
                    d: [
                        "Out and about",
                        "The development talk was about three incidents, and I had somebody for each of them. When he asked where I had been, I said 'out and about'. He noted down 'business trip'."
                    ]
                },
                other2_0: {
                    d: [
                        "Forwarded",
                        "Development talk. Twice I said who else it might have been. The first time it was a little bit true. I am having my coffee at my desk today."
                    ]
                },
                other2_1: {
                    d: [
                        "Responsibilities",
                        "Dr Wichtig read out three articles, and two of them made me think of a colleague. He underlined both names. With a ruler, that was the unpleasant part."
                    ]
                },
                other2_2: {
                    d: [
                        "Two summonses",
                        "Development talk. Because of my answers two others have to go now. I told them it does not take long and the biscuits are for the board."
                    ]
                },
                other2_3: {
                    d: [
                        "Two kind words",
                        "Development talk. I said two names, and both times I quickly added something nice. Only the names are on the form."
                    ]
                },
                other2_4: {
                    d: [
                        "Dictation",
                        "In the development talk Dr Wichtig asked me to speak more slowly, he could not keep up. I was just on the second name. So I said it again, clearly."
                    ]
                },
                mixed_0: {
                    d: [
                        "A bit of everything",
                        "Development talk. I told the truth once, agreed once and pointed at somebody else once. Dr Wichtig thought that was balanced. I now have a title and a target agreement."
                    ]
                },
                mixed_1: {
                    d: [
                        "Three questions, three Millers",
                        "Went to the development talk. The first Miller was honest, the second was tired and the third wanted to get back to his desk. It was the third who signed."
                    ]
                },
                mixed_2: {
                    d: [
                        "Balanced",
                        "Dr Wichtig read my form twice and asked whether somebody had helped me. Three answers, and none of them matched the others. He wants to use it as a model."
                    ]
                },
                mixed_3: {
                    d: [
                        "A cross in every column",
                        "Development talk. Every column on my form now has a cross in it. Dr Wichtig held it up to the light at an angle and said it looked like a constellation."
                    ]
                },
                mixed_4: {
                    d: [
                        "With arrows",
                        "Dr Wichtig laid my three answers side by side and joined them up with arrows. I was supposed to tell him where to begin. Then we turned the sheet round."
                    ]
                }
            }
        }
    ]
};
