// i18n-status: translated
/**
 * The lunch break.
 *
 * Sat in data_special.js as lunchEvents until v4.0.0. With 44 entries it has
 * long been a full event pool like coffee or the server room, and
 * triggerLunch() uses it exactly that way - so it belongs in a file of its own
 * and loads on demand like the others. It is needed at twelve at the earliest;
 * it has no business in the first load.
 *
 * --- ADDRESS AND REGISTER (6.0) ---
 *
 * German carries the distance between Dr Wichtig and the running club in the
 * pronoun. English has no such pronoun, and the bare surname is no help here:
 * this pool has Dr Wichtig, the running club and Sabine all calling him plain
 * "Müller". The distance therefore sits in the register - full forms and whole
 * sentences for anyone who would use "Sie", contractions and ellipsis for
 * anyone who would use "du". The form of address itself follows the source
 * word for word: "Müller" becomes "Miller", "Herr Müller" would become
 * "Mr Miller" (which never occurs in this pool). Nothing is added.
 *
 * Names stay German, including in prose - only the honorific goes British and
 * loses its full stop: Ms Elster, Dr Wichtig. The rep keys are identifiers and
 * keep the German spelling, which lint-parity enforces.
 */
export const lunch = [
	{
		id: "lunch_canteen",
		title: "LUNCH: CANTEEN",
		text: "Today it is 'Jägerschnitzel Surprise'. The pack is jostling at the counter. What do you do?",
		opts: [
			{
				t: "Headphones on, corner table",
				m: 30, l: 10, a: -10, b: 0,
				r: "You shut the room out, scroll through memes and ignore the world. Glorious quiet.",
				d: ["Jägerschnitzel Surprise", "Had lunch in the corner with my headphones on, Jägerschnitzel Surprise. I looked at pictures of cats in boxes. The surprise was a raisin."]
			},
			{
				t: "Sit with the others",
				m: 45, l: -5, a: 5, b: -5,
				r: "You listen to stories about Chantal's cat. Dull, but you were seen. Good for the 'team spirit'.",
				d: ["Chantal's cat", "Sat with the others in the canteen. Chantal's cat has its own heated blanket now. I said 'you don't say' twice, and once I was genuinely amazed."]
			}
		]
	},
	{
		id: "lunch_desk",
		title: "LUNCH: AT YOUR DESK",
		text: "You stay in the office to avoid people. In front of you lies a sad packed sandwich, already curling slightly at the edges.",
		opts: [
			{
				t: "Watch a series in a tiny window",
				rep: { "Dr. Wichtig": -5 },
				m: 60, l: 20, a: -20, b: 10,
				r: "Finger poised over 'Alt-Tab'. You get through two episodes. Unfortunately the picture is reflected in your glasses when the boss walks in. Trouble!",
				d: ["Reflected in my glasses", "Ate at my desk and watched two episodes, very small, in the corner. Dr Wichtig came in. He saw the film in my glasses, back to front."]
			},
			{
				t: "Keep working one-handed",
				rep: { "Dr. Wichtig": 2 },
				m: 30, l: -10, a: 20, b: -10,
				r: "Multitasking. You close tickets with your right hand and eat with your left. The boss nods approvingly on his way past. Your keyboard now crunches with crumbs.",
				d: ["Ate with my left hand", "Lunch at my desk: tickets on the right, sandwich on the left. Dr Wichtig nodded on his way past. The K key only works with some insistence now."]
			}
		]
	},
	{
		id: "lunch_vegan",
		title: "LUNCH: VEGAN DAY",
		text: "The canteen is serving nothing but lumps of tofu in house sauce. There is a conspicuous quiet at the tables, and the mood is tipping towards hostile.",
		opts: [
			{ t: "Run to the Döner place", m: 45, l: 10, a: -15, b: 5, r: "You come back reeking of garlic. You are happy; your colleagues wrinkle their noses.", d: ["Garlic", "There was only tofu in the canteen, so I went to the Döner place. With everything. On the way back I had the lift to myself."] },
			{ t: "Eat it and complain", m: 45, l: -5, a: 5, b: 0, r: "You sit down with them and push the tofu from one side of the plate to the other. After the third bite the table does start talking, exclusively about the food. Nothing bonds a team like complaining together.", d: ["Tofu in house sauce", "Everybody ate tofu and nobody spoke. At the third bite somebody began to complain, and then it turned into a nice lunch. Mine is under the lettuce leaf."] }
		]
	},
	{
		id: "lunch_client_emergency",
		title: "LUNCH: THE BOSS ALARM",
		text: "You are just unwrapping your sandwich when the boss appears in front of you, out of breath. 'Miller! Client Schmitz has a total internet outage! You will have to go there IMMEDIATELY! This is an emergency! You can eat your sandwich in the car!'",
		opts: [
			{
				t: "Insist on your statutory break",
				rep: { "Dr. Wichtig": -10 },
				m: 30, l: 5, a: -10, b: 15,
				r: "You bite into your sandwich with great deliberation and tap your watch. The boss goes red, snorts and storms off to do it himself. Your lunch suddenly tastes of victory.",
				d: ["Statutory break", "Dr Wichtig wanted me to drive out to Schmitz with the sandwich in my hand. I bit into it and pointed at my watch. He went himself in the end, in his slippers, I believe."]
			},
			{
				t: "Grab the sandwich and race off",
				rep: { "Dr. Wichtig": 10 },
				m: 60, l: -20, a: 25, b: -15,
				r: "You force the sandwich down at 180 on the motorway. At the client's, the plug was loose. You get heartburn; the boss celebrates your heroic dedication.",
				d: ["The plug at Schmitz", "Total outage at Schmitz, sandwich eaten at 180 on the motorway. The plug was loose. I pushed it in, and Mr Schmitz shook my hand for a very long time."]
			}
		]
	},
	{
		id: "lunch_pizza",
		title: "LUNCH: THE PIZZA DEBATE",
		text: "The team wants to order pizza. The debate has been running for 20 minutes. 'Pineapple does not belong on it!' versus 'I am lactose intolerant!'. Your break drains away.",
		opts: [
			{ t: "Drop out and eat your sandwich", m: 30, l: 10, a: -5, b: 0, r: "You eat your dry sandwich while the others are still arguing. Peaceful, and a little sad.", d: ["Pineapple or not", "They argued about pizza for twenty minutes. I ate my sandwich next to them. When I had finished they had got to whether sweetcorn is a vegetable."] },
			{ t: "'SALAMI FOR EVERYONE!'", m: 45, l: -5, a: 5, b: 0, r: "You have ordered. The vegans hate you and you are full. The steady grumbling in the background gets to you anyway.", d: ["Salami for everyone", "Ended the pizza debate with three words. What came was salami, six times. Behind me the vegans were counting the topping together."] }
		]
	},
	{
		id: "lunch_business",
		title: "LUNCH: THE BUSINESS LUNCH",
		text: "An oily sales rep invites you out to lunch. There is expensive sushi. What he actually wants is to sell you a wildly overpriced firewall solution.",
		opts: [
			{ t: "Take the free meal", next: "path_lunch_sushi", m: 90, l: 20, a: -10, b: -5, r: "The sushi was divine. You promised to 'give it some thought' (a lie). Break overrun.", d: ["Give it some thought", "A sales rep bought me sushi, very good sushi. He would like to sell us a firewall. I will give it some thought, I said, and took two more with salmon."] },
			{ t: "Decline politely", m: 30, l: -5, a: 0, b: 5, r: "You stay at your desk. Your integrity is intact. Your stomach is not.", d: ["No sushi", "A firewall rep wanted to take me out to lunch and I declined. My stomach went on commenting until three."] }
		]
	},
	{
		id: "lunch_doener",
		title: "LUNCH: DÖNER DAY",
		text: "The Döner shop round the corner is celebrating an anniversary. Döner for €2.50. The queue reaches out onto the street. The smell is persuasive.",
		opts: [
			{
				t: "Go to the bakery instead",
				m: 20, l: -5, a: 10, b: 0,
				r: "You fetch a dry cheese roll. It tastes of cardboard and responsibility. Envy of the Döner eaters gnaws at you.",
				d: ["A cheese roll of responsibility", "Döner for two euros fifty, and the queue went out into the street. I went to the bakery. Then they all carried their Döner in past my cheese roll."]
			},
			{
				t: "Join the queue! €2.50 is unbeatable!",
				m: 50, l: 10, a: -10, b: 5,
				r: "You waited 40 minutes and inhaled the lot in 5. You come back late, breathing garlic. But you saved money!",
				d: ["Two euros fifty", "Queued forty minutes for a half-price Döner and ate it in five, walking. My jumper still smells. I saved two euros."]
			}
		]
	},
	{
		id: "lunch_sleep",
		title: "LUNCH: FOOD COMA",
		text: "You have eaten too much. The 'schnitzel coma' sets in. Your eyelids weigh tonnes. The server room is nice and cool...",
		opts: [
			{ t: "Power nap in the server room", m: 45, l: 25, a: -20, b: 10, r: "You fell asleep! You wake up with a keyboard imprint on your face. Hopefully nobody saw you.", d: ["Keyboard imprint", "Fell asleep in the server room after the schnitzel, it is so nice and cool in there. When I woke up it said QWERTZ on my cheek. It was legible until the afternoon."] },
			{ t: "Double espresso", m: 10, l: -5, a: 5, b: 0, r: "The palpitations arrive. You are awake. Your hands are shaking. Productivity: questionable.", d: ["Double espresso", "Nothing helped against the schnitzel but a double espresso. After that my hands were shaking, and an email went out with eleven exclamation marks."] }
		]
	},
	{
		id: "lunch_foodtruck",
		title: "LUNCH: STREET FOOD FESTIVAL",
		text: "There are food trucks in the car park. It smells of 'pulled jackfruit' and 'artisan burgers'. The prices are high, the queues enormous. Your colleagues call over: 'Coming with us? It's the big thing right now!'",
		opts: [
			{
				t: "Stay in and eat leftovers",
				m: 10, l: -5, a: 10, b: -5,
				r: "You eat an old cereal bar from your drawer while the others enjoy themselves outside. You resisted the hype. You are still hungry.",
				d: ["An old cereal bar", "There were food trucks in the car park and everybody went down. I ate a cereal bar out of my drawer. The smell of burgers came through the window, so I shut it, and then opened it again."]
			},
			{
				t: "Get the 'organic burger' for €15",
				rep: { "Dr. Wichtig": -2 },
				m: 75, l: 10, a: -20, b: 10,
				r: "You waited 60 minutes. The burger was tiny and delicious. You come back massively late. The boss taps his watch: 'Was the burger made of gold, Miller?'",
				d: ["Fifteen euros", "Queued an hour for an organic burger the size of a beer mat. Dr Wichtig asked whether it was made of gold. Nearly, I said, fifteen euros."]
			},
			{
				t: "Take the cheap hot dog stand",
				m: 20, l: 10, a: -5, b: 0,
				r: "No queue, only €2. A bargain! After the first bite your stomach starts making threats. The afternoon is going to be... explosive.",
				d: ["The hot dog stand", "Two euros, no queue, I should have known. I worked the rest of the day in stages. I am now familiar with the doormat outside the gents."]
			}
		]
	},
	{
		id: "lunch_ceo_table",
		char: "Dr. Wichtig",
		title: "LUNCH: THE CEO WAVES",
		text: "You walk into the canteen with your tray (lentil stew). Dr Wichtig waves you over from the 'board table'. 'Miller! Come and sit with me! You and I must have a talk.' Everyone in the room is staring at you.",
		opts: [
			{
				t: "Bring up a pay rise",
				rep: { "Dr. Wichtig": -15 },
				m: 45, l: 0, a: 10, b: 50,
				r: "Very bad idea. He chokes on his prawn. 'Miller, not while we are eating!' The mood turns on the spot. He makes a note of it, and not a kind one.",
				d: ["Not while we are eating", "Dr Wichtig waved me over to the board table and I asked about a pay rise. He choked on his prawn. Somebody slapped him on the back, it was not me."]
			},
			{
				t: "Pretend you are getting a call",
				rep: { "Dr. Wichtig": -2 },
				m: 5, l: 10, a: -5, b: 5,
				r: "You hold the phone to your ear: 'Oh, server emergency! Have to run!' You leave with the tray still in your hands. A narrow escape, and he looks offended.",
				d: ["Fled with the tray", "The board table waved. I held the phone to my ear, called 'server emergency' and ran for it with the lentil stew. I lost lentils on the way."]
			},
			{
				t: "Sit down and risk the small talk", next: "path_lunch_vorstandstisch",
				rep: { "Dr. Wichtig": 5 },
				m: 60, l: -10, a: 20, b: -25,
				r: "You sweat through your shirt. You laugh at his unfunny jokes. It pays off: he considers you a 'good man' now, and that goodwill carries for weeks. Your food, meanwhile, has gone cold.",
				d: ["A good man", "Sat with the board and laughed at Dr Wichtig's jokes, including the one about the accountant. I am a good man, he said. By then the lentil stew had a skin on it."]
			}
		]
	},
	{
		id: "lunch_microwave_war",
		title: "LUNCH: MICROWAVE WAR",
		text: "Two microwaves are broken, one still works. A queue of 10 people. At the front, someone from Sales is heating up fish (timer: 10 minutes). The stench is spreading. The mood is highly explosive.",
		opts: [
			{
				t: "Escape to the Döner shop",
				m: 45, l: 10, a: -5, b: 0,
				r: "You hold your breath and run for it, away from the stench. The Döner outside tastes of freedom (and onions).",
				d: ["Fish, ten minutes", "There were ten people at the only microwave, and fish going round inside it. I held my breath and made for the Döner shop. I breathed in again at the traffic lights."]
			},
			{
				t: "Just pull the plug",
				m: 5, l: 5, a: -10, b: 10,
				r: "You pull the plug on your way past. 'Whoops, must have tripped a fuse.' The fish man swears and can prove nothing. The crowd cheers you quietly. You are the hero of the day.",
				d: ["Whoops, the fuse", "The fish in the microwave had eight minutes to go. I caught the plug on my way past, with my hand. At the back of the queue somebody clapped quietly."]
			},
			{
				t: "Kick up a loud fuss",
				m: 30, l: 0, a: 25, b: 0,
				r: "You bellow across the kitchen: 'FISH?! SERIOUSLY?! ARE WE AT THE DOCKS?!' A heated debate breaks out. Your food is still cold.",
				d: ["Are we at the docks", "Bellowed across the kitchen about the fish in the microwave. It turned into a debate, with people raising their hands. I ate my food cold afterwards. The fish was warm."]
			}
		]
	},
	{
		id: "lunch_jogging",
		title: "LUNCH: THE RUNNING GROUP",
		text: "The 'high performers' are lacing up their running shoes. 'All right, Miller? Coming along? 10k on your lunch break! Clears the head for maximum productivity!' They look fit, and slightly manic.",
		opts: [
			{
				t: "Run with them! 10k is nothing!", next: "path_lunch_gelaufen",
				m: 70, l: -20, a: 30, b: -10,
				r: "You die. Twice. You come back drenched in sweat with a scarlet face. You can barely type from exhaustion. But they accept you as one of their own now.",
				d: ["Ten kilometres", "Ran with the high performers in my lunch break. At kilometre seven a woman with a walking frame said hello to me. They take me seriously now, and I cannot raise my arm to my mouth."]
			},
			{
				t: "Watch from the window",
				m: 30, l: 10, a: -10, b: 0,
				r: "You eat a chocolate bar with relish and watch them suffer outside in the drizzle. This is true relaxation.",
				d: ["Drizzle", "The running group did ten kilometres in the drizzle. I watched from the window and ate a chocolate bar. I waved once."]
			},
			{
				t: "'Sorry, my knee...'",
				m: 5, l: 5, a: 0, b: 0,
				r: "The classic. They nod sympathetically, and slightly contemptuously. You shuffle off towards the canteen at your leisure.",
				d: ["My knee", "Told the running group that my knee is bad. Then I went to the canteen. On the stairs it occurred to me that I have to limp, on the right, I think."]
			}
		]
	},
	{
		id: "lunch_no_money",
		title: "LUNCH: WALLET LEFT UPSTAIRS",
		text: "You have loaded up the expensive schnitzel. At the till you reach into your pocket... EMPTY! The wallet is upstairs. The queue behind you is getting restless. The cashier, Ms 'Dragon', drums her fingers.",
		opts: [
			{
				t: "Put the food back",
				m: 15, l: 0, a: 15, b: 0,
				r: "You have to carry the schnitzel back while everybody stares. 'Shame! Shame!' You eat dry bread at your desk.",
				d: ["Carried the schnitzel back", "At the till my wallet was not there and the schnitzel was. I took it back, past the whole queue. There was bread at my desk."]
			},
			{
				t: "'I'll fetch it right now!'",
				m: 20, l: -10, a: 10, b: 0,
				r: "You run up, get money, run down. Your seat is gone, the schnitzel is cold. Pure stress.",
				d: ["Up and down", "At the till with a schnitzel and no money. I ran up and down again. The seat was gone, the schnitzel cold, and the cashier pointed at the clock."]
			},
			{
				t: "Tap Kevin the apprentice for cash",
				m: 10, l: 10, a: -5, b: 0,
				r: "Kevin is standing behind you. 'Could you just...?' He pays for you, proudly. Now you owe the apprentice one. He will make it count ('Could you just fix my printer?').",
				d: ["Borrowed from Kevin", "Kevin paid for my lunch because my wallet was upstairs. He put the coins down one by one. Ten minutes later he turned up with his printer."]
			}
		]
	},
	{
		id: "lunch_boring_cake",
		title: "LUNCH: THE DRY CAKE",
		text: "Sabine from HR herds everybody into the kitchen. 'I have baked! Vegan courgette cake, no sugar!' She expects everyone to sing 'Happy Birthday'. The silence is excruciating.",
		opts: [
			{
				t: "Eat a slice and fake an 'mmm'",
				m: 20, l: 0, a: 10, b: -5,
				r: "The cake tastes of cardboard and sadness. Sabine beams: 'Thanks, Miller, you're the only one here with any taste!' You force it down.",
				d: ["The only one with any taste", "Sabine had baked a courgette cake with no sugar. 'Mmm', I said. I am the only one here with any taste, she said, and cut me another slice."]
			},
			{
				t: "Fake an escape",
				m: 5, l: 5, a: -5, b: 0,
				r: "You mumble 'Meeting!' and hurry out. You hear Sabine sigh behind you. A narrow escape.",
				d: ["Meeting!", "There was vegan courgette cake in the kitchen, with singing. I called out 'Meeting!' and ran. Then I sat down in an empty room, for the sake of credibility."]
			},
			{
				t: "'I hate courgette.'",
				m: 5, l: 0, a: -5, b: 10,
				r: "Sabine almost starts crying. Your colleagues glare at you. At least you do not have to eat the stuff.",
				d: ["I hate courgette", "Told Sabine that I hate courgette while everybody was standing round her cake. It went quiet. I think the others hate it too, they just had their mouths full."]
			}
		]
	},
	{
		id: "lunch_server_fire",
		title: "LUNCH: RED ALERT",
		text: "You have just bitten into your sandwich when the sirens go off. Push notification: 'SERVER ROOM TEMPERATURE CRITICAL! EMERGENCY SHUTDOWN IN 60 SECONDS!' If the server goes down, the company stops.",
		opts: [
			{
				t: "Run for it! The sandwich comes along!",
				m: 10, l: -20, a: 20, b: -20,
				r: "You sprint off, sandwich in hand. You kick the door open and throw the window wide. The temperature drops. You have crumbs in your beard and the day is saved. The boss nods his approval.",
				d: ["With the sandwich in my hand", "In the middle of lunch the server room announced 60 seconds to shutdown. I ran, kicked the door in and threw the window open. I ate the rest there, in the draught."]
			},
			{
				t: "Stay seated. I am on my break.",
				m: 30, l: 10, a: -10, b: 80,
				r: "You carry on chewing with relish. Then the lights go out. Silence. The UPS starts beeping. The boss comes running in: 'MILLER?! WHERE WERE YOU?!' That is going to be a hefty written warning.",
				d: ["I was on my break", "The alarm came at the second bite and I went on chewing. Then the lights went out. Dr Wichtig stood in front of me with a torch and asked where I had been. Here, I said."]
			},
			{
				t: "Send Kevin the apprentice",
				m: 5, l: 5, a: 10, b: 10,
				r: "You ring Kevin: 'Run, lad!'. He stumbles in, panics and pulls the wrong plug. Chaos breaks out. Officially, though, it was not you.",
				d: ["Run, lad!", "Sent Kevin to the overheating server room, by phone. He pulled a plug, only the wrong one. I was standing beside him when they asked, and I closed my sandwich."]
			}
		]
	},
	{
		id: "lunch_merger_rumor",
		title: "LUNCH: THE RUMOUR MILL EXPLODES",
		text: "There is panic in the canteen. Somebody found 'secret files' in the photocopier. The company is supposedly being sold to a Chinese conglomerate tomorrow. Everyone is shaking for their jobs. 'Are we all getting sacked?!'",
		opts: [
			{
				t: "Corner the boss at the counter",
				rep: { "Dr. Wichtig": 2 },
				m: 10, l: 0, a: 0, b: 10,
				r: "You back the boss into the corner between the salad and the soup. He laughs nervously: 'No comment.' Aha! The silence confirms everything!",
				d: ["No comment", "The canteen had it that we were being sold to China. I cornered Dr Wichtig between the salad and the soup. 'No comment', he said, and took soup twice."]
			},
			{
				t: "Call out: 'I'm already learning Mandarin!'",
				rep: { "Dr. Wichtig": -5 },
				m: 30, l: 10, a: -10, b: 20,
				r: "You tell wild horror stories about labour camps. Your colleagues are close to tears. The chaos is glorious. Productivity for the afternoon: zero. The boss is furious.",
				d: ["Already learning Mandarin", "Everybody was afraid of the takeover and I told stories. The table got quieter with each one. Nobody worked in the afternoon, and three people were learning vocabulary."]
			},
			{
				t: "'It's all just rumours.'",
				m: 30, l: -5, a: 10, b: -5,
				r: "You play the rock in the surf: 'That was probably just a misprint.' People calm down a little. Dull, but responsible.",
				d: ["A misprint", "Calmed the rumour about the company being sold. It was only a misprint, I said. Holger breathed out. Afterwards I went and checked the copier for anything else lying there."]
			}
		]
	},
	{
		id: "lunch_schnitzel_gate",
		weekDay: 4,
		title: "LUNCH: THE LAST SCHNITZEL",
		text: "It is 'Schnitzel Thursday'. The sacred tradition. You are at the serving hatch. There is exactly ONE schnitzel left. You reach for it... at the same moment as sales manager 'Muscle Markus'. He glares at you.",
		opts: [
			{
				t: "Back down and take the salad",
				m: 10, l: 0, a: 20, b: 0,
				r: "You pull your hand back, nervously. Markus laughs in triumph: 'Victim!' You grind through dry leaves without enthusiasm and hate your life. Your anger boils.",
				d: ["Victim", "There was a single schnitzel left and Markus had his hand on it too. I let go. He shouted 'Victim!'. The salad had radishes in it, and I bit through them one at a time."]
			},
			{
				t: "'I was first!'",
				m: 20, l: -5, a: 10, b: 5,
				r: "You plant your feet. The canteen lady steps in, exasperated: 'Pipe down, the pair of you! I'm cutting it in half!' You get half a schnitzel. A grubby partial victory.",
				d: ["Half a schnitzel", "Markus and I were holding the same schnitzel. The canteen lady divided it with one blow, between our fingers. My half was the one without the lemon."]
			},
			{
				t: "Cough on the schnitzel 'by accident'",
				m: 5, l: 5, a: -5, b: 20,
				r: "You cough loudly and wetly straight onto the breadcrumbs. Markus recoils in disgust: 'Revolting, keep the muck!' You have the schnitzel. You are also patient zero in everyone's mind now.",
				d: ["Coughed on the breadcrumbs", "The last schnitzel is mine because I coughed on it. Markus backed away. At the table two chairs stayed empty, one on either side of me."]
			}
		]
	},
	{
		id: "lunch_leftovers",
		title: "LUNCH: THE BATTLE OF THE LEFTOVERS",
		text: "The secretary calls out: 'There are canapés left over from the board meeting! In Room 302!' That is the signal. The entire workforce charges off like a zombie apocalypse. Free salmon canapés!",
		opts: [
			{
				t: "Run with them! Elbows out!",
				m: 15, l: -5, a: -10, b: 0,
				r: "You throw yourself bodily into the scrum. You come away with three salmon rolls and a muffin. A complete success!",
				d: ["Room 302", "There were canapés left over from the board, and the entire building ran. Three salmon rolls and a muffin. I have somebody's elbow in my back and somebody has mine."]
			},
			{
				t: "Go later. I am not an animal.",
				m: 10, l: 0, a: 10, b: 0,
				r: "You stroll over once the mob has gone. All that is left is a half-eaten cucumber sandwich and crumbs. Well. Life punishes those who come late.",
				d: ["A bitten cucumber sandwich", "I walked to the canapés in Room 302, I did not run. There was one cucumber sandwich left with a bite out of it. It was a small bite, my guess is Accounts."]
			},
			{
				t: "Use the chaos and steal the good coffee",
				m: 5, l: 0, a: -5, b: 0,
				r: "While everybody fights over the food, you calmly help yourself to the expensive jug milk and the premium coffee. Strategically sound.",
				d: ["Jug milk", "While they were fighting over the salmon I decanted the board's coffee. Calmly, with the good milk. Behind me a chair broke."]
			}
		]
	},
	{
		id: "lunch_rooftop",
		title: "LUNCH: THE SECRET ROOF",
		text: "You know a trick for getting onto the flat roof. A view across the grey city. Nobody bothers you. The wind is cold, though.",
		opts: [
			{ t: "Enjoy the view", m: 60, l: 20, a: -30, b: 0, r: "You sit down with your back against the warm ventilation shaft and watch the city being grey. You almost lose track of time. You come back 10 minutes late and relaxed.", d: ["Back against the ventilation", "Lunch on the roof with my back against the warm shaft. The city is just as grey from above, only quieter. A pigeon sat down next to me and looked at my sandwich."] },
			{ t: "Throw paper aeroplanes", req: "manual", m: 30, l: 10, a: -10, b: 0, r: "You tear pages out of the manual and fold them into gliders. They sail down onto the boss's parking space. Risky, and funny.", d: ["Gliders out of the manual", "Threw paper aeroplanes off the roof, made from the pages on Windows ME. One is stuck to Dr Wichtig's car, behind the wiper. It looks like a parking ticket."] },
			{ t: "Energy drink in the sun", rem: "energy", m: 30, l: 0, a: -20, b: 0, r: "Caffeine and UV. You are vibrating with energy.", d: ["Taurine with a view", "Had an energy drink on the roof, in the sun. I could hear my heart and at first took it for the ventilation."] }
		]
	},
	{
		id: "lunch_tupper_gamble",
		title: "LUNCH: TUPPERWARE ROULETTE",
		text: "There are 5 identical unlabelled tubs in the kitchen. Your colleagues are playing 'Russian roulette'. One holds excellent lasagne. One holds mould from 2021.",
		opts: [
			{ t: "Do not play", m: 10, l: 0, a: 5, b: 0, r: "You stick with the dry sandwich you brought. No risk, no glory, no mould.", d: ["No risk", "There were five identical tubs in the kitchen with no names on them, and mould in one. I ate my sandwich and watched Bernd open one. He closed it again."] },
			{ t: "Open tub 1", m: 30, l: 0, a: -10, b: 0, r: "Jackpot! Lasagne! The day is saved.", d: ["Tub one, lasagne", "Out of five tubs with no names I opened the first. Lasagne, with a crust. I do not know whose it was. It was well seasoned."] },
			{ t: "Open tub 3", m: 45, l: -20, a: 30, b: 0, r: "It was the mould. You spend the break retching in the toilets. Saved: €3. Lost: the afternoon.", d: ["Tub three", "Played Tupperware roulette and lost. It was mould from 2021, and I had my eyes shut. The tiles in the toilets are twelve by twenty."] }
		]
	},
	{
		id: "lunch_fancy_restaurant",
		title: "LUNCH: THE POSH ITALIAN",
		text: "Your colleagues want to go to 'Il Prezzo', the upmarket Italian. A pizza costs €25. Everyone looks at you expectantly: 'Coming, or are you skint?'",
		opts: [
			{
				t: "Slap the 'Black Card' on the table",
				req: "black_card",
				m: 90, l: 50, a: -50, b: -20,
				r: "You casually pay for the ENTIRE TABLE with the prince's card. Your colleagues nearly drop to their knees. As of today you are the king of the office.",
				d: ["The entire bill", "Paid for the whole table at Il Prezzo with the prince's card. It worked. It went very quiet, and then somebody pulled my chair out for me."],
				next: "prince_active"
			},
			{
				t: "'Too expensive for dough.'",
				m: 30, l: 5, a: -5, b: 0,
				r: "You get a Döner instead. Better looking. And filling. And it does not cost €25.",
				d: ["Too expensive for dough", "A pizza for twenty-five euros, and I did not go along. The Döner man asked, the usual? The usual, I said."]
			},
			{
				t: "Go along and order only water",
				m: 60, l: -5, a: 10, b: 0,
				r: "You sip a glass of tap water for 60 minutes while the others feast on truffle pasta. Utterly humiliating.",
				d: ["Tap water", "Sat at the posh Italian's for an hour with a glass of water. Truffle was being grated next to me. The waiter topped me up, every time, with a bow."]
			}
		]
	},
	{
		id: "lunch_sleep_car",
		title: "LUNCH: SLEEPING IN THE CAR",
		text: "You sneak into the underground car park like a criminal. Your car is your fortress. You put the seat back. Silence at last, only the distant hum of the ventilation.",
		opts: [
			{
				t: "Sleep without an alarm",
				rep: { "Dr. Wichtig": -10 },
				m: 90, l: 30, a: -30, b: 20,
				r: "You fall into a coma. You wake up completely fogged. What year is it? You look at the clock: SH*T! You were gone for 90 minutes. The boss has been looking for you.",
				d: ["Ninety minutes", "Slept in the car over lunch, in the underground car park, no alarm. When I woke up I did not know the year. Dr Wichtig had been looking for me, there was a handprint on the window."]
			},
			{
				t: "Leave the engine running for the air conditioning",
				m: 45, l: 20, a: -15, b: 0,
				r: "Beautifully cool. You listen to the radio quietly and relax. Unfortunately the lights are sucking at the battery. Here's hoping the thing still starts this evening.",
				d: ["With the air conditioning on", "Lay in the car in the underground car park with the radio low and the air on. It was the nicest part of the day. The battery sees it differently, I shall find out when I start her up."]
			},
			{
				t: "Set an alarm for 20 minutes",
				m: 30, l: 5, a: -5, b: 0,
				r: "The perfect power nap. You wake up exactly on time, wipe the drool from the corner of your mouth and go back to work refreshed.",
				d: ["Twenty minutes exactly", "Slept in the car, with an alarm. I was awake before it rang and listened to it for a bit. I rubbed the seat belt mark off my face in the lift."]
			}
		]
	},
	{
		id: "lunch_gym",
		title: "LUNCH: CORPORATE FITNESS",
		text: "HR has set up a 'pop-up gym' in the conference room. 'Sweat for success'. The trainer is already shouting.",
		opts: [
			{ t: "Sabotage it", m: 10, l: 5, a: -5, b: 10, r: "You turn the heating up to 30 degrees. The session is called off. Thank you, hero.", d: ["Thirty degrees", "HR had set up a gym in the conference room. I turned the heating up. After six minutes the trainer came out and sat down on the floor."] },
			{ t: "Take part", rep: { "Dr. Wichtig": 2 }, m: 45, l: -10, a: 10, b: -5, r: "You did press-ups in a suit. You now smell like a polecat. The boss saw it, though.", d: ["Press-ups in a suit", "Sweat for success, in the conference room. I managed eleven. Dr Wichtig gave me a thumbs up, and since then he has been keeping his distance in the lift."] },
			{ t: "Watch and eat a doughnut", rem: "donut", m: 30, l: 10, a: -10, b: 5, r: "You eat a doughnut while your colleagues suffer. HR gives you a look.", d: ["Spectator with doughnut", "Watched the others do corporate fitness, with a doughnut. Somebody from HR pointed at the doughnut. I took a bite, at that very spot."] }
		]
	},
	{
		id: "lunch_supermarket",
		title: "LUNCH: SUPERMARKET COMBAT",
		text: "Just a quick roll from the supermarket - what could possibly happen? Pensioner invasion! All three tills are jammed with people determined to pay the exact amount ('Hold on, I have it in coins!').",
		opts: [
			{
				t: "'MAKE WAY! I'M A DOCTOR!'",
				m: 15, l: 5, a: -5, b: 10,
				r: "The crowd parts reverently like the Red Sea. You scan your Mettbrötchen like a cardiac surgeon. Behind you, a pensioner shakes her head very slowly.",
				d: ["I'm a doctor", "All the tills at the supermarket were jammed and I shouted that I was a doctor. They let me through. With a raw mince roll. One woman asked whether I would look at her knee."]
			},
			{
				t: "Dump the shopping on a shelf and flee",
				m: 10, l: 0, a: 10, b: 0,
				r: "You leave the banana among the shampoos and run for the door. Hunger is bad. This queue is worse.",
				d: ["The banana among the shampoos", "I only wanted to buy a roll and fled without one, because of the tills. The banana is among the shampoos. I am a little sorry, for both of us."]
			},
			{
				t: "Queue up properly and wait",
				m: 40, l: -5, a: 20, b: 0,
				r: "The lady in front of you pays €4.99 entirely in 1 and 2 cent coins. You stare at the clock. Getting back in time will be tight, and the roll tastes of pure rage.",
				d: ["Hold on, I have it exactly", "The lady in front of me paid 4.99 in one and two cent coins. She lost count at 4.61. I ate my roll on the way back, running."]
			}
		]
	},
	{
		id: "lunch_canteen_crash",
		title: "LUNCH: SYSTEM FAILURE",
		text: "You are at the front of the canteen queue with your tray. The till crashes. Windows updates are installing (1 of 45). The queue behind you grumbles. The cashier looks at you pleadingly: 'You're from IT, though, aren't you?'",
		opts: [
			{
				t: "Wait your turn",
				m: 45, l: 10, a: 20, b: 0,
				r: "You stare at the progress bar for 45 minutes while your food goes cold. The colleagues behind you hold YOU responsible for the update. The mood is at rock bottom.",
				d: ["1 of 45", "The canteen till was installing updates, with me first in the queue. 'You're from IT, aren't you?', said the cashier. I waited until the food was cold and everybody looked at me."]
			},
			{
				t: "Abandon the tray and go to the bakery",
				m: 25, l: 0, a: 5, b: 5,
				r: "You leave, exasperated. 25 minutes of walking and queueing at the bakery for a dry cheese roll. At least you escaped the update.",
				d: ["To the bakery", "Left my tray in the canteen because the till was doing updates. Twenty-five minutes for a cheese roll. When I came back it was at 31 of 45."]
			},
			{
				t: "Rebuild the till",
				rep: { "Dr. Wichtig": 5 },
				m: 40, l: -15, a: 15, b: -10,
				r: "You spend 40 minutes of your break debugging the till system. Your food is free and you have effectively worked straight through. Your break is gone.",
				d: ["The food was free", "Rebuilt the canteen till, leaning over the counter with my tie in the gravy. I did not have to pay. I ate at half past one, standing up, next to the till."]
			}
		]
	},
	{
		id: "lunch_microwave_queue",
		title: "LUNCH: MICROWAVE QUEUE",
		text: "Your pasta is cold, and only one of the three microwaves still works. There is a queue of 4 people in front of it. At the head of it, the sales manager is patiently defrosting an entirely frozen chicken.",
		opts: [
			{
				t: "Wait, grinding your teeth",
				m: 35, l: 10, a: 25, b: 0,
				r: "You stand in the corridor for 35 minutes. By the time it is your turn you have exactly 3 minutes to force down the boiling hot pasta. Awful.",
				d: ["A frozen chicken", "Waited at the microwave because Markus was defrosting an entire chicken. Thirty-five minutes. That left me three for the pasta, and it was very hot."]
			},
			{
				t: "Bribe your way forward with the doughnut",
				rem: "donut",
				m: 15, l: 5, a: -10, b: 0,
				r: "You hand the bloke in front of you the doughnut. He lets you through. 15 minutes later you are fed and relaxed. Here's to corruption!",
				d: ["Bribery with icing", "Traded a doughnut at the microwave for a place further forward. The man inspected it first and then took one step back. Pasta, warm, at noon."]
			},
			{
				t: "Eat the pasta stone cold",
				m: 10, l: 0, a: 30, b: 0,
				r: "You have no time for this nonsense. You eat the pasta straight out of the fridge. It takes 10 minutes and leaves you queasy and thoroughly aggressive.",
				d: ["Pasta out of the fridge", "Ate cold pasta because the queue for the microwave was too long. It hung off the fork in one piece. After that nobody was to speak to me for an hour."]
			}
		]
	},
	{
		id: "lunch_smalltalk_hell",
		title: "LUNCH: THE TALKER",
		text: "You have found yourself a quiet corner in the kitchen. Then Sabine (HR) sits down with you, uninvited. 'Oh, good, just the person! I absolutely have to tell you about my yoga retreat in Bali!' She takes a deep breath.",
		opts: [
			{
				t: "Headphones on and nod",
				req: "headphones",
				m: 30, l: 20, a: -10, b: 0,
				r: "You listen to gentle death metal while Sabine moves her mouth silently for 30 minutes. You eat in peace and she thinks you are a wonderful listener.",
				d: ["Death metal on Bali", "Sabine told me about her yoga holiday over lunch. I had music in my ears and nodded whenever she breathed. I am a wonderful listener, said a note on my monitor afterwards."]
			},
			{
				t: "'I feel sick!'",
				m: 5, l: 0, a: 20, b: 10,
				r: "You run to the toilets after 5 minutes and leave your food behind. Your break is over. You are hungry and angry with yourself.",
				d: ["I feel sick", "Fled from Sabine's Bali holiday to the toilets after five minutes. My food was still on the table. Through the crack of the door I saw her sitting beside it, waiting."]
			},
			{
				t: "Listen politely",
				m: 40, l: 15, a: 15, b: 0,
				r: "You nod for 40 minutes. You now know the names of every stray dog on Bali and their spirit animals. Your brain is mush.",
				d: ["The stray dogs of Bali", "Forty minutes of Bali with Sabine. The dogs are called Ketut, Wayan and Brigitte. My spirit animal is supposedly a badger, I had not asked."]
			}
		]
	},
	{
		id: "lunch_slow_delivery",
		title: "LUNCH: LIEFERANDO DRAMA",
		text: "You have ordered a pizza. The app says: '2 minutes away'. The driver's GPS dot has been circling the block for 20 minutes. He cannot find the entrance.",
		opts: [
			{
				t: "Wait at the window out of sheer stubbornness",
				m: 45, l: 10, a: 20, b: 0,
				r: "After a full 45 minutes he finally turns up. You spent your entire break waiting and swearing out of the window. Your stomach is growling ominously.",
				d: ["2 minutes away", "Ordered a pizza and watched the dot on the map drive round the building. Forty-five minutes. Once I waved at the driver, and he waved back and drove on."]
			},
			{
				t: "Cancel the order and eat a snack",
				m: 10, l: 5, a: 25, b: 0,
				r: "You cancel, get a chocolate bar from the machine and carry on working. You only lost 10 minutes; the hunger makes you unbearable until clocking-off time.",
				d: ["Cancelled", "The pizza did not come, so I cancelled it and ate a chocolate bar. As I bit into the wrapper the bell rang downstairs."]
			},
			{
				t: "Go outside and find him",
				m: 30, l: -10, a: 15, b: 0,
				r: "You wander through the drizzle for 30 minutes until you find him two streets away. The pizza is lukewarm and you are completely out of breath. Worst break ever.",
				d: ["Two streets away", "Went looking for the pizza man, half an hour in the drizzle. He was outside the driving school. We were both very pleased. The pizza was lukewarm and folded in on one side."]
			}
		]
	},
	{
		id: "lunch_boss_table",
		title: "LUNCH: THE BOSS'S TABLE",
		text: "The canteen is packed. The only free seat is directly opposite Dr Wichtig. He waves you over: 'Miller! Come over here and keep me company!'",
		opts: [
			{
				t: "Turn round and eat in the server room",
				rep: { "Dr. Wichtig": -10 },
				m: 25, l: 15, a: -5, b: 15,
				r: "You act as though you had not seen him. You hide in the dark server room for 25 minutes. Peaceful; the boss noticed your escape precisely.",
				d: ["Eaten in the dark", "The only free seat was opposite Dr Wichtig. I failed to see him as best I could and ate in the server room. He had still been waving, with his fork."]
			},
			{
				t: "Sit down and endure the mentoring",
				rep: { "Dr. Wichtig": 15 },
				m: 45, l: -10, a: 20, b: -20,
				r: "You sit bolt upright for 45 minutes while he tells you about his triumphs at golf. Your food sits in your stomach, undigested. Pure stress, and good for the career.",
				d: ["Golf", "Dr Wichtig told me about his golf over lunch, hole by hole. I sat up straight for three quarters of an hour. On the fourteenth there was wind."]
			},
			{
				t: "Bolt your food and escape",
				rep: { "Dr. Wichtig": -5 },
				m: 15, l: 0, a: 25, b: 5,
				r: "You inhale your schnitzel in record time. 'Got to see to the server, chief!' He looks at your empty plates, puzzled. You have heartburn for the rest of the day.",
				d: ["Schnitzel, inhaled", "Ate at Dr Wichtig's table in four minutes and had to see to the server. He was still unfolding his napkin. The schnitzel has been on its way ever since."]
			}
		]
	},
	{
		id: "lunch_mandatory_walk",
		title: "LUNCH: THE COMPULSORY LAP",
		text: "You are about to take a bite when the agile project lead grabs your arm. 'Right then, Miller, you have sat down long enough! We are doing the 'Healthy Brain Walk' round the block! Come along, fresh air makes you productive!'",
		opts: [
			{
				t: "Give in to the peer pressure and go",
				m: 40, l: -15, a: 15, b: -5,
				r: "You march through the industrial estate for 40 minutes. You come back sweaty, with blisters, and hungrier than before. The team loves you for it.",
				d: ["Healthy Brain Walk", "Marched through the industrial estate for forty minutes, for my brain. I have a blister on the left now. Outside the tyre dealer's we breathed out together."]
			},
			{
				t: "Peel off halfway",
				m: 20, l: 10, a: -5, b: 5,
				r: "The moment he looks away, you slip off towards the Döner shop. 20 minutes later you are sitting on a bench with hot food. Here's hoping he does not notice you are missing.",
				d: ["Turned left", "There was the Döner shop on the corner during the group walk, and nobody was looking. Twenty minutes later the group came past my bench. I held the Döner behind my back."]
			},
			{
				t: "Refuse, aggressively",
				m: 5, l: 0, a: 10, b: 15,
				r: "You pull free. 'I am not paid to go for walks!' He calls you a 'drag on the corporate culture' on the intranet. You are back at your desk within 5 minutes.",
				d: ["Not paid to go for walks", "Refused to walk round the block for my brain. The intranet now calls me a 'drag on the corporate culture'. There are nine thumbs under the post, I do not know for whom."]
			}
		]
	},
	{
		id: "lunch_throat_singing",
		title: "LUNCH: A CULTURAL BREAK",
		text: "HR has come up with something special for the 'Diversity Lunch'. In the middle of the canteen sits a Mongolian throat-singing band, droning extremely loudly. The tables are vibrating. Nobody dares say anything.",
		opts: [
			{
				t: "Just drone along",
				m: 45, l: -10, a: -15, b: 15,
				r: "You close your eyes and join the deep 'Ooooommmm'. The vibrations loosen the knots in your back. The Sales lot stare at you, disturbed. You could not care less. You are one with the server.",
				d: ["Ooooommmm", "There was a Mongolian throat-singing band in the canteen and I droned along. It loosens something between the shoulder blades. Sales picked up their trays and moved."]
			},
			{
				t: "Leave the room at speed",
				m: 30, l: 5, a: 10, b: 0,
				r: "This is simply too much for a lunch break. You turn on your heel, buy a dry cheese roll at the kiosk and eat it shivering in the car park. At least you have absolute quiet out there.",
				d: ["A cheese roll, outdoors", "Four men sang so low in the canteen that there were rings in the soup. I ate in the car park. You could hear it there too, in the ground."]
			},
			{
				t: "Put on the noise-cancelling headphones",
				req: "headphones",
				m: 30, l: -15, a: -10, b: 0,
				r: "You press the button and the world falls silent. All you can see is four wildly gesticulating men in traditional dress while you chew your pasta undisturbed.",
				d: ["No sound", "Diversity Lunch with throat singing, and I had my headphones on. Four men, deeply moved, and not a note. My glass was slowly travelling across the table."]
			}
		]
	},
	{
		id: "lunch_chili_war",
		title: "LUNCH: THE FIGHT FOR THE CHILLI",
		text: "The canteen is serving the legendary chilli con carne. There is one ladleful left in the pot. Sales manager Markus is standing next to you, growling: 'I closed three deals today. I need this.'",
		opts: [
			{
				t: "Shove him aside and take it",
				rep: { "Markus": -15 },
				m: 30, l: -10, a: 5, b: 5,
				r: "IT priority beats Sales! You take the last ladleful without a shred of remorse. The chilli is heavenly and warms your soul. Markus watches you chew, eyes narrowed, full of hate. It was worth it.",
				d: ["The last ladleful", "There was one ladleful of chilli left in the pot and Markus had closed three deals. I had the ladle. He sat opposite me and followed every spoonful."]
			},
			{
				t: "Unwrap your own sandwich",
				rem: "sandwich",
				m: 30, l: -15, a: -5, b: 0,
				r: "'Go on, Markus. You look pale.' You open your backpack and bite into your own, perfect pastrami sandwich. He is completely thrown by the generosity while you chew on cloud nine.",
				d: ["Go on, Markus", "Let Markus have the last ladleful of chilli and unwrapped my pastrami. He thanked me and then he saw the sandwich. After that he did not enjoy the chilli."]
			},
			{
				t: "Sneeze very loudly over the pot",
				m: 20, l: 0, a: -5, b: 15,
				r: "'Haaaa-tchoo!' You fake a massive, wet sneeze directly over the pot. Markus recoils in disgust and loses his appetite. The chilli is all yours, and HR will certainly hear about the incident.",
				d: ["Haaaa-tchoo", "Sneezed over the chilli so that it would be mine. It was acting, but good acting. I ate alone, the whole pot, the whole table."]
			}
		]
	},
	{
		id: "lunch_fish_microwave",
		title: "LUNCH: BIOLOGICAL WEAPON",
		text: "Halfway to the microwave you walk into a wall of stench. Kevin the apprentice is reheating yesterday's cod. The smell genuinely stings the eyes.",
		opts: [
			{
				t: "Pull the microwave's plug",
				rep: { "Kevin": -10 },
				m: 30, l: -5, a: 5, b: 0,
				r: "You walk over without a word and pull the plug. 'Fish is a sackable offence, Kevin. Learn the unwritten rules.' You eat your own food cold today, but at least you are not breathing that cloud.",
				d: ["Unwritten rules", "Kevin was doing cod in the microwave. I pulled the plug and explained the first unwritten rule to him. He wrote it down. My food stayed cold."]
			},
			{
				t: "Leave the building, retching",
				m: 45, l: 10, a: -5, b: 0,
				r: "The stench triggers your escape reflex. You storm out of the building and buy a wildly overpriced Döner from the place round the corner. It costs money and time and saves you from genuine trauma.",
				d: ["Away from the cod", "Kevin's fish drove me out of the building. The Döner cost seven euros ninety. I ate it facing into the wind."]
			},
			{
				t: "Ventilate with the fire extinguisher",
				req: "fire_ext",
				m: 10, l: 0, a: -5, b: 10,
				r: "HISS! One short, hard blast of CO2 into the kitchen drives out the biting fish smell and Kevin with it, coughing, into the corridor. Undeniably aggressive, and absolutely effective for the air quality.",
				d: ["Aired with the extinguisher", "What helped against Kevin's cod was a short blast from the fire extinguisher. Kevin came out coughing, white up to the eyebrows. After that nothing smelled of anything, the food included."]
			}
		]
	},
	{
		id: "lunch_tupperware",
		title: "LUNCH: THE RELIC",
		text: "Right at the back of the fridge stands an unlabelled tub. The contents are unidentifiable, greyish-green, extremely swollen and apparently moving very slightly. An ecosystem in its own right.",
		opts: [
			{
				t: "Seal it with duct tape",
				req: "tape",
				m: 15, l: -5, a: 0, b: 5,
				r: "You get out your faithful roll of duct tape and wrap three thick layers around the tub as a precaution, so it cannot burst. You feel like a bomb disposal officer. The problem is preserved for posterity.",
				d: ["Three layers of tape", "There is a tub with no name swelling at the back of the fridge. I wrapped it in duct tape, three times, very slowly. It is still making noises, only muffled ones."]
			},
			{
				t: "Open the lid, bravely",
				m: 30, l: 20, a: 0, b: 5,
				r: "PFFFFT! A foul, sour overpressure hisses out into the room. You are immediately and violently unwell, your stomach turns and your entire lunch break is finished. You need to sit by an open window, urgently.",
				d: ["The lid came off easily", "Opened a tub with no name that had already begun to bulge. After that I sat at the open window for a long time. Egon walked past below and looked up, he could smell it too."]
			},
			{
				t: "Summon Egon with a priority ticket",
				rep: { "Egon": 5 },
				m: 30, l: -10, a: 5, b: 0,
				r: "This is a case for facility management. Egon arrives in heavy work gloves. He seizes the cursed thing and disposes of it in the hazardous waste, swearing throughout. A genuine team effort that saves the department.",
				d: ["Hazardous waste", "Called Egon about a tub that was moving. He came in the thick gloves and carried it out like a nest. He was talking to it on the stairs."]
			}
		]
	},
	{
		id: "lunch_kicker_bros",
		title: "LUNCH: THE ALPHA TOURNAMENT",
		text: "You want to sit in peace, but the Sales bros drag you over to the table football. 'Come on, IT! Show us whether you've got analogue reflexes too!' They grin down at you.",
		opts: [
			{
				t: "Pocket the ball and walk away",
				m: 15, l: -5, a: 10, b: 5,
				r: "You do not say a single word, reach into the pitch mid-game, take the ball, put it in your pocket and stroll off to eat your sandwich. Ultimate dominance. They stare after you, speechless.",
				d: ["Pocketed the ball", "Sales wanted to force me into table football. I took the ball and went to eat. It is lying next to me. From over there I can hear them trying it with a walnut."]
			},
			{
				t: "Down the energy drink and destroy them",
				rem: "energy",
				m: 30, l: -15, a: -10, b: 5,
				r: "The taurine hits hard. Your reactions multiply tenfold. You play like a god unleashed and destroy them 10-0. They stand there in silence, humiliated. The honour of IT shines brighter than ever.",
				d: ["Ten-nil", "Drank an energy drink and beat Sales at table football, ten-nil. Afterwards the goalkeeper turned once on his own axis, all by himself."]
			},
			{
				t: "Play extremely badly on purpose",
				m: 30, l: -5, a: 5, b: 0,
				r: "You have absolutely no appetite for this contest. You deliberately score three embarrassing own goals. They lose all respect for you and all interest in you on the spot. They leave you alone for the rest of the year.",
				d: ["Three own goals", "Lost at table football on purpose so that they would leave me alone. The third own goal was not on purpose at all. They patted me on the shoulder and went to find somebody else."]
			}
		]
	},
	{
		id: "lunch_mettigel",
		title: "LUNCH: RAW DANGER",
		text: "It is Ms Elster's birthday, and she has put a traditional 'Mettigel' out in the unrefrigerated kitchenette. It is high summer. It has been standing there for 4 hours.",
		opts: [
			{
				t: "Eat chocolate from your own supply instead",
				rem: "chocolate",
				m: 30, l: -15, a: -5, b: 0,
				r: "You are not risking your life for an office snack. You ignore the ticking biological time bomb and reach for your own, shelf-stable sugar reserves. Better safe than sorry.",
				d: ["Four hours of high summer", "It was Ms Elster's birthday and she had put a raw mince hedgehog in the kitchen, unrefrigerated. I ate my own chocolate. The onions already had a shine to them."]
			},
			{
				t: "Eat a large piece of it",
				m: 45, l: 20, a: 10, b: 0,
				r: "The meat tastes surprisingly good. It takes under 20 minutes to put you flat on the floor of the company toilets, drenched in sweat, begging for release.",
				d: ["It tasted good", "Took a large piece of the mince hedgehog, which had stood in the heat for four hours. Twenty minutes later I was lying on the tiles, wishing Ms Elster many happy returns through the door."]
			},
			{
				t: "Throw the hedgehog in the bin",
				rep: { "Frau Elster": -20 },
				m: 15, l: 0, a: 5, b: 15,
				r: "You save the entire company from a certain wave of salmonella and sink the meat. Ms Elster catches you at it and weeps bitter tears, because 'nobody in this building appreciates her traditional handiwork'.",
				d: ["The hedgehog in the bin", "Threw Ms Elster's mince hedgehog away before anybody could eat it. She was in the doorway. Nobody appreciates her handiwork, she said. The olive eyes were looking out of the bin."]
			}
		]
	},
	{
		id: "lunch_nap_attack",
		title: "LUNCH: INTERRUPTED SLEEP",
		text: "You are lying on the sofa in the dark break room, almost asleep. The door flies open. Chantal turns on the brutally bright light and starts recording voice messages at volume.",
		opts: [
			{
				t: "Get up and growl at her",
				rep: { "Chantal": -10 },
				m: 15, l: 5, a: 15, b: 0,
				r: "Your pulse goes from nought to a hundred. 'OUT!' you bellow, in the raw, scratchy voice of the sleep-deprived. She drops her phone and runs. Your territory is defended; you are now wide awake and furious.",
				d: ["Out!", "I was nearly asleep, and then Chantal came into the break room with light and voice messages. I bellowed 'Out!'. Her phone was still lying there, recording."]
			},
			{
				t: "Throw the stress ball at the light switch",
				req: "stressball",
				m: 30, l: -10, a: -5, b: 5,
				r: "THWACK! A perfect blind throw. The ball hits the switch and the light goes out. Chantal squeaks in panic and flees the supposed 'poltergeist'. You sink back into sleep, grinning.",
				d: ["Poltergeist", "Chantal turned on the light in the break room and I threw the stress ball lying down. Hit the switch, darkness. She screamed and is telling people that the place is haunted."]
			},
			{
				t: "Build a sleep mask out of duct tape",
				req: "tape",
				m: 45, l: -15, a: 5, b: 0,
				r: "Arguing only costs energy. You tear off a strip and stick it over your eyes as a mask. Chantal giggles and takes a photo of you for Instagram, and it bothers you not at all - you can carry on sleeping.",
				d: ["Sleep mask", "Taped my eyes shut with duct tape in the break room because Chantal left the light on. I slept well. Not all of my eyebrows came through the removal."]
			}
		]
	},
	{
		id: "lunch_teambuilding_pizza",
		title: "LUNCH: THE PIZZA TRAP",
		text: "The CEO has ordered pizza! It is a trap: while everyone is chewing, he switches on the projector. 'Let us talk about the new KPIs in the ticket system!'",
		opts: [
			{
				t: "Argue against the KPIs with your mouth full",
				rep: { "Dr. Wichtig": 10 },
				m: 60, l: 10, a: 10, b: 5,
				r: "Something in you snaps. Mouth full, you start tearing into the new rules. Your colleagues roll their eyes. Your restful break is gone; the CEO appreciates your 'passionate commitment'.",
				d: ["With my mouth full", "The pizza was a trap, it was about KPIs. I spoke against them, chewing. A piece of pepper landed on slide four. Dr Wichtig called it passion."]
			},
			{
				t: "Open the Windows 95 manual and read",
				req: "manual",
				m: 45, l: -10, a: 0, b: -5,
				r: "You open the great tome and pretend to be studying ancient network protocols. The boss respects this 'self-directed professional development' and leaves you entirely alone with his tiresome questions.",
				d: ["Self-directed development", "Opened the Windows 95 manual during the KPIs and read. Dr Wichtig nodded and asked me nothing. Chapter seven, printers, hardly anything has changed."]
			},
			{
				t: "Grab two slices and escape",
				m: 15, l: -5, a: 5, b: 10,
				r: "The hit-and-run! You snatch two large slices of salami pizza and flee to the server room. It costs you on team spirit and it saves your hard-earned free time.",
				d: ["Two slices of salami", "There was pizza, and then the projector came on. I already had two slices in my hand and was at the door. I kept them warm in the server room, on a switch."]
			}
		]
	},
	{
		id: "lunch_fridge_thief",
		title: "LUNCH: THE THIEF",
		text: "Somebody has been stealing food lately. You have brought in an expensive chocolate pudding and you are afraid to leave it unguarded in the fridge.",
		opts: [
			{
				t: "Stick a false label on it",
				m: 30, l: 5, a: -10, b: 5,
				r: "You take a Post-it and write 'Medical stool sample - Dr Wichtig' on it in spidery handwriting. Nobody in the entire building dares so much as look at the thing. Pure psychological warfare.",
				d: ["Medical sample", "Somebody is stealing food from the fridge. My chocolate pudding now says 'Medical stool sample' on it. It has the entire shelf to itself."]
			},
			{
				t: "Hide and lie in wait for the thief",
				m: 45, l: 10, a: 0, b: 0,
				r: "You spend your entire break kneeling behind the door next to the fridge. Your legs go numb and the thief simply does not appear. You sacrificed your precious free time for absolutely nothing.",
				d: ["Behind the door", "Spent a whole lunch break kneeling behind the kitchen door to catch the food thief. Nobody came. When I wanted to stand up my legs were no longer there."]
			},
			{
				t: "Secure the tub with cable ties",
				req: "zip_ties",
				m: 30, l: -5, a: -5, b: 0,
				r: "It is a maximum security wing now. You lash the container shut in every direction. The thief would have to bring loppers to get at it. Your pudding is entirely safe and tastes all the better for it.",
				d: ["Maximum security pudding", "Lashed my pudding shut with cable ties, in every direction, because of the thief in the fridge. It was still there at noon. It took me seven minutes to get in myself."]
			}
		]
	},
	{
		id: "lunch_server_zen",
		title: "LUNCH: THE IT TEMPLE",
		text: "Two departments are shouting at each other in the corridor. You have no strength left for people. You take your food and go into the cool server room.",
		opts: [
			{
				t: "Sit on the floor and stare into space",
				m: 30, l: -10, a: -5, b: 0,
				r: "You do not eat at all. You sit cross-legged on the cool raised floor and stare into the dark. Thirty minutes without a single human voice.",
				d: ["Thirty minutes without a voice", "There was shouting in the corridor and I went into the server room. I sat on the raised floor and did nothing. I did not eat either. A green light was blinking in front of me and I was in agreement."]
			},
			{
				t: "Untangle cables and meditate",
				req: "cable",
				m: 45, l: -15, a: -10, b: 0,
				r: "While you eat slowly, you arrange the patch cables in the rack, lovingly and with extreme symmetry. The monotonous hum of the fans and the rhythmic blinking of the LEDs heal your broken admin soul, piece by piece.",
				d: ["Patch cables by colour", "Sorted the patch cables in the server room over lunch, blue to blue, and ate while I was at it. When I looked up my break had been over for ten minutes. It looks combed."]
			},
			{
				t: "Sacrifice a doughnut and relax",
				rem: "donut",
				m: 30, l: -15, a: -15, b: 0,
				r: "Cool, filtered air, the hypnotic rush of heavy machinery and pure, unhealthy sugar in your veins. You have sealed yourself off and arrived in absolute sysadmin heaven.",
				d: ["A doughnut in the cold aisle", "Sat on the floor between the racks with a doughnut and the fans at my back. Outside two departments were fighting. All you could see of it was the shadows under the door."]
			}
		]
	},
	{
		id: "lunch_cheap_ceo",
		title: "LUNCH: PROFIT SHARING",
		text: "The CEO emails: 'Thanks to record revenue, lunch is on the company!' In the canteen there is a single box from McDonald's. That is ONE lukewarm cheeseburger per person. The box is nearly empty.",
		opts: [
			{
				t: "Let Kevin the apprentice go first",
				rep: { "Kevin": 5 },
				m: 5, l: 0, a: 10, b: 0,
				r: "You step back and leave the last of the food to the hungry apprentice. You smile bravely while the bottomless, disrespectful cheek of the wealthy management makes your blood boil.",
				d: ["Kevin was hungry", "Record revenue, and for that there was one cheeseburger per person, lukewarm, out of a box. I let Kevin have the last one. He cut it in half and gave me the gherkin."]
			},
			{
				t: "Unwrap your gourmet sandwich",
				rem: "sandwich",
				m: 30, l: -15, a: -10, b: 0,
				r: "You withdraw from the scrum, pointedly, and bite into your excellent pastrami sandwich, grinning. While the others squabble over sad leftovers, you have escaped the system in style.",
				d: ["Pastrami beside the box", "The profit sharing was a box of cheeseburgers. I unwrapped my own sandwich, right next to it. The box was already empty, and they were still looking inside."]
			},
			{
				t: "Snatch the last burger from Markus",
				rep: { "Markus": -5 },
				m: 10, l: -5, a: 15, b: 0,
				r: "Survival of the fittest! You secure the lukewarm patty. It tastes of pure stinginess and disappointment, and at least you won this small, primitive power struggle against the arrogant sales manager.",
				d: ["The last burger", "Markus and I both reached for the last of the profit-sharing burgers. Mine. It was lukewarm and wet on one side, and I ate all of it in front of Markus."]
			}
		]
	},
	{
		id: "lunch_sponsorenlauf",
		title: "LUNCH: THE PARTNERS' BUFFET",
		text: "A buffet has been set up in the canteen: 'Free for all employees - presented by our new IT services provider!' There is fillet of beef, three kinds of dessert and a display stand carrying the logo of a company that put in a bid last week to replace the internal IT department. Which is to say, to replace you.",
		opts: [
			{
				t: "Walk past the buffet, pointedly",
				m: 30, l: -5, a: 10, b: -10,
				r: "You get a roll from the vending machine and eat it visibly next to the display stand. A gesture nobody understands except you - and the sales rep, who understands it perfectly well and avoids you from then on. Hunger and principle are rarely the same thing.",
				d: ["A roll beside the display stand", "The provider that would like to take over my job laid on a buffet. I ate a roll from the vending machine, right next to their logo. Only their rep understood."]
			},
			{
				t: "Draw the sales rep into a technical conversation",
				m: 60, l: -10, a: 10, b: -15,
				r: "You ask about migration paths, legacy interfaces and support for line-of-business applications from 2009. After forty minutes he is visibly worn down and you know their weak points. You missed the food entirely. You have ammunition.",
				d: ["Questions for the provider", "Spent forty minutes asking the rep of the company that wants to replace us about legacy systems. There was sweat on his lip. I ate nothing, and I have two pages of notes."]
			},
			{
				t: "Photograph everything and send it to Ms Elster",
				m: 20, l: 0, a: 0, b: -10,
				r: "You document the buffet like a loss adjuster and send the pictures to Accounts with a question about the hospitality threshold. Ms Elster's reply arrives within minutes: 'I will take it from here.' By the afternoon the buffet is being dismantled 'for formal reasons'. The provider has not sold anything yet and already has an enemy.",
				d: ["I shall take it from here", "Photographed the provider's buffet and asked Ms Elster about the hospitality threshold. 'I shall take it from here', she wrote. An hour later the fillet of beef was wheeled out."]
			},
			{
				t: "Free is free - dig in",
				m: 45, l: 10, a: -20, b: 15,
				r: "The fillet is outstanding, and at the precise moment you go back for seconds, the provider's sales rep takes a photograph 'for the record'. It surfaces later in his presentation, slide 12: 'The IT department is already looking forward to working with us.' Dr Wichtig has seen that slide.",
				d: ["Slide 12", "Helped myself to the provider's buffet, twice. Somebody took a photograph. I am on slide 12 now, looking forward to working together, with fillet in my mouth."]
			}
		]
	},
	{
		id: "lunch_thermomix",
		title: "LUNCH: THE DEMONSTRATION",
		text: "Somebody from Admin has brought in an all-in-one cooking machine and is cooking for everybody in the kitchenette. It smells fantastic. There is a catch: the machine is on the only free socket in the kitchen - and the fridge holding a colleague's insulin is on an extension lead that is growing noticeably warm.",
		opts: [
			{
				t: "Sort the power out first, eat afterwards",
				m: 30, l: -10, a: 5, b: -10,
				r: "You run an extension cable in from the corridor, put the machine on a circuit of its own and label the fridge's supply. Ten minutes of work in your break - and a plate that is still warm when you finally sit down. Nobody noticed that something just failed to happen.",
				d: ["A second circuit", "Somebody was cooking in the kitchenette, and the extension lead with the fridge on it was warm. I ran a cable in from the corridor. Meanwhile my plate stood on the windowsill with another plate on top."]
			},
			{
				t: "Have the demonstration stopped",
				m: 15, l: 0, a: 30, b: 0,
				r: "You pull the plug and explain the wiring. Technically unassailable, socially a disaster: twelve hungry people watch their lunch go cold half-cooked, and the woman from Admin packs up without a word. You are right. You eat alone.",
				d: ["Half-cooked", "Pulled the plug on a colleague in the middle of her cooking, because of the extension lead. I explained it. Twelve people already had their spoons in their hands. Afterwards I had a table for four to myself."]
			},
			{
				t: "Eat with the others, it will sort itself out",
				m: 45, l: 15, a: 10, b: 25,
				r: "The food is excellent. The extension lead gives up at 13:40, the fridge stands dead for two hours without anyone noticing, and the question of why IT did not see this coming is asked by precisely the colleague whose medication was inside it. It turned out all right this time. The sentence 'IT was eating too' stays in the room regardless.",
				d: ["IT was eating as well", "Somebody cooked for everybody in the kitchenette and I had two helpings. At 13:40 the fridge was off, with insulin in it. It turned out all right. I still did not ask for the recipe after that."]
			}
		]
	},
	{
		id: "lunch_gruppenfoto",
		title: "LUNCH: THE GROUP PHOTO",
		text: "Chantal intercepts you with your plate in your hand: 'We're doing the team photo for the careers page NOW! Everyone's out in the courtyard already!' It is six degrees outside. Your food is warm. Both of those will change over the next twenty minutes.",
		opts: [
			{
				t: "Send Kevin instead, he has more hair",
				m: 10, l: 10, a: 0, b: 10,
				r: "Kevin is delighted and ends up in the front row of the final picture, captioned: 'Our IT'. He is in his third month of training. On the careers page he is the face of your department now, and two applications come in addressed to 'Dear Mr Kevin'.",
				d: ["Dear Mr Kevin", "I sent Kevin to the group photo. He is right at the front, captioned 'Our IT'. Today an application came: 'Dear Mr Kevin'. He has printed it out."]
			},
			{
				t: "Put the headphones on and pretend you heard nothing",
				req: "headphones",
				m: 5, l: 15, a: -15, b: 5,
				r: "The oldest trick in the open-plan office, executed with the calm of a professional: eyes on the screen, headphones on, a slight nod to the beat. Chantal waves twice, shrugs and moves on. You eat hot food in peace and nobody can hold anything against you. Only you know that you heard every word.",
				d: ["Nodding slightly in time", "Chantal wanted to fetch me for the group photo and I had my headphones on. Nothing was playing. She waved twice and I nodded, in time to nothing at all."]
			},
			{
				t: "Go along and smile",
				m: 40, l: -5, a: 20, b: -10,
				r: "Twenty minutes in the courtyard, eighty exposures, because Markus blinks in every one. Your food is cold, your fingers are numb, and in the final picture you are at the back left, half hidden behind Kevin. The caption on the careers page reads: 'A team that sticks together.'",
				d: ["Eighty exposures", "Twenty minutes in the courtyard at six degrees, for one photo. Markus is blinking in every one. I am at the back on the left, you can tell me by the ear."]
			},
			{
				t: "Refuse - a break is a break",
				m: 5, l: 5, a: -10, b: 20,
				r: "You finish your food in peace. IT is missing from the photo entirely - which nobody notices until Dr Wichtig spots it six weeks later on the finished careers page and asks, in the departmental meeting, whether 'IT does not see itself as part of the team'. The question sounds harmless. It is not.",
				d: ["The photo without IT", "Did not go out for the group photo, my food was warm. Through the window I saw them move up until there was no gap left. It did not take them long."]
			}
		]
	},

/* -------------------------------------------------------------------------
   Multi-day lunches (v5.1). The pool had no chain at all, although lunch is
   the one thing that happens every single day - which makes it the most
   natural place for a "yesterday over food". The openers above set the flags,
   the next midday lives here. Gated in engine_events.triggerLunch, with the
   same FOLLOWUP_CHANCE the action pools use.
   ------------------------------------------------------------------------- */
	{
		id: "lunch_nach_lauf",
		reqStory: "path_lunch_gelaufen",
		reqStoryAge: 1,
		title: "LUNCH: THE ACHE",
		text: "Ten kilometres turned out to be considerably further yesterday than they sounded in the invitation. You took the stairs down to the ground floor sideways this morning. In the canteen the running group is waving at you from a distance, and one of them is holding up two pairs of shoes.",
		opts: [
			{ t: "Run with them again", m: 45, l: -10, a: 10, b: 0,
			  r: "You run again. After four kilometres the pain stops and turns into something else that almost feels good. Back at your desk you sit motionless for half an hour, regretting nothing, and not quite nothing either.",
			  d: ["Kilometre four", "Ran with them again, still aching from the ten kilometres. From the fourth on nothing hurt. Afterwards I sat in front of my screen for half an hour and had forgotten to switch it on."] },
			{ t: "Say no and stay seated", m: 30, l: 5, a: -10, b: 0,
			  r: "You decline without justifying yourself. One of the runners says 'Shame' and even means it. Over your food you realise they are going to ask you every time from now on, and that is not bad news.",
			  d: ["Shame, said one of them", "The running group were already holding up shoes for me, and I said no. 'Shame', said one of them. Then I took the stairs, sideways, one step after the other."] },
			{ t: "Ask whether there is a shorter route", m: 35, l: -5, a: -5, b: 0,
			  r: "There is. Five kilometres, Tuesdays, smaller group, less conversation about metrics. Two people from Accounts have been running it for months, and nobody in the building knew.",
			  d: ["Five kilometres, Tuesdays", "There is a shorter route, you only have to ask. Two people from Accounts have been running it for months. They asked me not to pass it on, because of the metrics."] }
		]
	},
	{
		id: "lunch_nach_sushi",
		reqStory: "path_lunch_sushi",
		reqStoryAge: 1,
		title: "LUNCH: THE FOLLOW-UP",
		text: "The sushi was excellent, the firewall solution was not. Today there is an email in the inbox: a summary of yesterday's conversation, three pages, with a quotation attached and one sentence you do not like. 'As discussed.' Nothing was discussed.",
		opts: [
			{ t: "Set out plainly what was actually discussed", m: 20, l: -5, a: 5, b: 5,
			  r: "You reply in four sentences: no requirement, no commitment, no meeting. The answer comes back within minutes and is exceptionally friendly. The quotation remains valid. It will always remain valid.",
			  d: ["No need, no commitment", "The sushi rep wrote 'as discussed' and meant a three-page quotation. I replied in four sentences that nothing had been discussed. He thanked me very warmly."] },
			{ t: "Do not reply", m: 5, l: 10, a: 0, b: 5,
			  r: "You do not reply. After three days the reminder arrives, after two weeks the phone call, after a month the quotation is sitting in the boss's inbox. 'As discussed' is still in it.",
			  d: ["As discussed", "The firewall rep's email is sitting unanswered in my inbox, three pages, 'as discussed'. I marked it as unread. It has a red exclamation mark and looks at me."] },
			{ t: "Forward the email to Ms Elster", m: 15, l: -5, a: -5, b: 0,
			  rep: { "Frau Elster": 5 },
			  r: "Ms Elster reads what was supposedly discussed yesterday and rings him herself. What she says, nobody knows. The rep never gets in touch again, and in hindsight that sushi was the most expensive meal you have ever had for free.",
			  d: ["She rang him herself", "Ms Elster answered the man with the sushi, by phone, with the door shut. It took two minutes. Afterwards she cleaned her reading glasses and said that was dealt with."] }
		]
	},
	{
		id: "lunch_nach_vorstand",
		reqStory: "path_lunch_vorstandstisch",
		reqStoryAge: 1,
		title: "LUNCH: THE SEAT IS FREE",
		text: "You arrive at the counter, take a tray, and see that there is a free chair at the board table. Dr Wichtig does not look up, but the chair stands a little way out, the way a chair is pulled out when somebody is meant to come. At your old table, Kevin and Chantal have already made room.",
		opts: [
			{ t: "Sit with Kevin and Chantal", m: 30, l: 0, a: -10, b: 0,
			  rep: { "Kevin": 5, "Chantal": 5 },
			  r: "You sit down with the two of them. It gets loud, it is about nothing at all, and it is the first break in weeks that feels like one. The chair at the board table stays empty and is pushed back in eventually.",
			  d: ["The chair stayed empty", "A chair had been pulled out for me at the board table. I sat down with Kevin and Chantal. The question was whether ducks have knees. At some point somebody over there pushed the chair back in."] },
			{ t: "Take the seat at the board table", m: 35, l: -5, a: 5, b: -10,
			  rep: { "Dr. Wichtig": 5, "Kevin": -5 },
			  r: "You sit down. The talk is about figures you can say nothing about, and about people sitting two tables away. Afterwards you know three things you would rather not know, and all three of them concern colleagues.",
			  d: ["Three things", "Ate at the board table again. They talked about people sitting two tables away. One of them waved to me, and I looked at my plate."] },
			{ t: "Take the tray and eat at your desk", m: 20, l: 10, a: 5, b: 0,
			  r: "You take the tray back to your desk. From there you can see both tables through the glass wall, and neither of them misses you. It is a quiet half hour and not a good one.",
			  d: ["Through the glass wall", "Took my tray back to my desk, past the board and past Kevin and Chantal. You can see both tables from here. The mashed potato still had the shape of the ladle."] }
		]
	},
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "lunch_tipp_1",
        char: "Markus",
        title: "LUNCH: THE SWEEPSTAKE",
        text: "In the canteen an envelope is going from table to table. Markus keeps the list. 'Miller! Just the man.' He turns the sheet towards you. The question is at the top, underlined: 'When will the server next go down?' Under it are fourteen names and fourteen guesses. Most are betting on this week. Chantal has written 'today', with a heart. In the envelope there are eighty-five euros.",
        opts: [
            {
                t: "Confiscate the pot",
                next: "path_tipp_weg",
                rep: { "Markus": -5 },
                m: 30, l: 0, a: 5, b: -5,
                r: "'Gambling on company infrastructure,' you say, and take charge of the envelope. The table goes quiet. Markus raises both hands. 'Miller, this is team building!' You pocket the envelope, and the list too. Fourteen people watch you go as you take your tray back. Eighty-five euros weigh more in a breast pocket than one would think.",
                d: ["Team building", "In the canteen a bet was running on when my server will next go down. Eighty-five euros, fourteen guesses, Markus keeping the list. I confiscated the envelope. Fourteen people watched me go. It is in my breast pocket and heavier than expected."]
            },
            {
                t: "Put five euros on 'never'",
                next: "path_tipp_nie",
                m: 30, l: 5, a: -10, b: 5,
                r: "'Never?' Markus laughs so loudly that the next table turns round. 'The man believes in himself!' He enters you, in block capitals, and holds up the list. Fourteen people now know that you have bet against them and that they only win if something goes wrong on your side. The schnitzel is good. You eat it with your back to the wall.",
                d: ["On 'never'", "In the canteen they are betting on when my server will next go down. I put five euros on 'never'. Markus held up the list. Fourteen people now only win if something goes wrong on my side. I ate the schnitzel with my back to the wall."]
            },
            {
                t: "Ask who bet on today",
                next: "path_tipp_heute",
                m: 30, l: -5, a: 5, b: 0,
                r: "Markus taps the list. 'Only one. Chantal.' You look across to the Marketing table. Chantal waves, too cheerfully. It occurs to you that earlier she asked where exactly the server room is and whether one can 'just walk in'. You took it for interest. You leave the schnitzel where it is and count through the keys in your head.",
                d: ["With a heart", "In the canteen they are betting on the next server outage. Only Chantal bet on today, with a heart. Earlier she asked me whether one can just walk into the server room. I left the schnitzel and counted the keys. None is missing. I think."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "lunch_angebot_1",
        char: "Kevin",
        title: "LUNCH: KEVIN'S OFFER",
        text: "Kevin sits down opposite you and pushes his tray so far forward that it touches yours. He has taken nothing but pudding. 'I have to tell you something. But not here.' He tells you here. 'The people at NetzWerk Nord have written to me. They want me. As a junior. With a work phone.' He shows you the email under the table, the way notes used to be shown. It is genuine. 'Should I?'",
        opts: [
            {
                t: "'What do they pay?'",
                next: "path_angebot_zahl",
                m: 30, l: -5, a: 5, b: 0,
                r: "Kevin names the figure. You put your fork down. It is not much money, but it is a starting salary, and it lies closer to yours than is good for either of you. 'Is that a lot?' Kevin asks. 'It is all right,' you say, and drink some water. He wants to know why you are looking like that. You say it is the fish. There is no fish today.",
                d: ["It is the fish", "Kevin has an offer from NetzWerk Nord, as a junior, with a work phone. I asked what they pay. The figure lies closer to my salary than I care for. He wanted to know why I was looking like that. I blamed the fish. It was pasta."]
            },
            {
                t: "'Take it.'",
                next: "path_angebot_geh",
                rep: { "Kevin": 5 },
                m: 30, l: 5, a: 0, b: 0,
                r: "Kevin looks at you as if you had given him something and taken something away in the same breath. 'Really?' 'With a work phone,' you say. He nods slowly. Then he eats the pudding, for the first time with a straight back, and asks how one actually resigns and whether a voice message will do. You explain to him what an envelope is.",
                d: ["By voice message", "Kevin has an offer from the competition and wanted to know whether he should take it. I said yes. He ate his pudding with a straight back and asked whether one can resign by voice message. I explained an envelope to him."]
            },
            {
                t: "'Stay.'",
                next: "path_angebot_bleib",
                rep: { "Kevin": 5 },
                m: 30, l: 5, a: -10, b: 5,
                r: "It slips out, faster than you thought. Kevin beams. 'Really? You need me?' At the next table Gabi turns round. She has heard the word 'need', and she needs no more than that. Before the pudding is finished, the building knows that IT is fighting for its apprentice. Kevin eats more slowly than usual. He is taking his time over it.",
                d: ["You need me", "Kevin has an offer from the competition. 'Stay,' I said, before I had thought. Gabi was sitting at the next table and heard it. Now the building knows that IT is fighting for its apprentice. Kevin took a quarter of an hour over the pudding."]
            }
        ]
    },
    // end of story "angebot"
];
