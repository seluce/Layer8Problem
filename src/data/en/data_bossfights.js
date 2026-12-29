// i18n-status: translated
//
// 338 text fields, 337 translated. One is deliberately identical:
// boss_printer_rage.opts[1].t "PERCUSSIVE MAINTENANCE!", which the German
// source already shouts in English. It is two words and never reaches
// lint-parity, so the pool reports 0 there.
//
// The 38 emergencies, each with a timer. What makes this pool different from
// the others is what is NOT text in it:
//
//   `opts[].rep` and `fail.rep` are objects whose KEYS are character names -
//   rep: { "Dr. Wichtig": -20 }, { "Frau Elster": -30 }, { "Egon": 5 },
//   { "Kevin": -30 }. Those are lookup keys against the save file, not display
//   text, and they stay German byte for byte (GLOSSAR §4, lint-data checks
//   them). They sit in quotation marks and contain spaces and full stops, so
//   they look exactly like prose to any character-based search - which is
//   precisely the trap. The prose beside them is a different matter and does
//   take the British address: Ms Elster in boss_db_corruption_1 and
//   boss_broadcast_storm, while the rep key three lines up stays Frau Elster.
//
// Machine voices are left as they stand (GLOSSAR §2a): 'Error 404: Company not
// found' on the dying database and FEED ME STRAY CAT on the printer display
// are already English in the German source and are not touched.
//
// boss_falsche_nummer is the event the compendium calls The Woman from Head
// Office (§3c) - "aus der Zentrale" is head office here and in srv_nach_anruf,
// which continues the same thread through path_boss_anruf_geprueft.
//
// Taken from the contract: Lüftungsschacht -> ventilation shaft, Chefbüro -> the
// boss's office, Teeküche -> kitchenette, Ostflügel -> the East Wing,
// Brandschutztür -> fire door, Berufsgenossenschaft -> workplace safety board,
// TÜV kept, Panzertape -> duct tape, Kabelbinder -> cable ties, Beamer ->
// projector, Abmahnung -> written warning, Rundmail -> all-staff email,
// Azubi -> apprentice, Sackkarre -> sack truck, Rack numbers unchanged (§1).
//
// The German source of boss_phishing_ceo_1 shouted 'STEKCER ZIEHEN' - a plain
// typo, not a device: the one deliberate misspelling in the whole corpus
// (data_excuses.js) carries a comment saying so, and this one never did. It is
// corrected in both trees rather than reproduced.

export const bossfights = [

   {
		id: "boss_ransomware",
		title: "The Skull on the Main Server",
		text: "There is a skull in ASCII characters on the main server. Underneath it: 'Send 10 Bitcoin or everything will be deleted.' A row of digits is counting backwards, and it is counting fast.",
		timer: 10,
		opts: [
			{ t: "Enter the admin code", req: "admin_pw", m: 5, l: 0, a: -10, b: -20, r: "You type the admin code, the countdown stops, and the skull disappears line by line. Nobody saw it. You sit still for two minutes afterwards, and nobody will ever learn how close that was.", d: ["The skull went line by line", "There was a skull made of characters on the main server, wanting ten Bitcoin. I typed the admin code and it dissolved, from the bottom up. I looked at the empty space for two minutes."] },
			{ t: "Pull the plug!", m: 10, l: -10, a: 20, b: 10, r: "You pull the plug in the middle of the encryption run. The server is off and so is the attack. Whether the data survived the interruption nobody will know before tomorrow, and nobody says it out loud today.", d: ["Plug versus skull", "Somebody was encrypting the main server and I pulled the plug halfway through. They are both off, the server and the attack. Nobody knows what is still on it, and in the corridor nobody asked."] }
		],
		fail: {rep: { "Dr. Wichtig": -20 }, m: 30, l: 0, a: 50, b: 50, r: "The counter runs out while you are still thinking. Afterwards every file is encrypted, the backup included, because it hung off the same network. The boss shouts his way to a volume audible two floors down.", d: ["Ten Bitcoin", "A skull was counting backwards and I was thinking. Then every file was encrypted, the backup too, it hung off the same network. The boss could be heard two floors down, which is where I was."] }
	},
	{
		id: "boss_fire",
		title: "Smoke in the Server Room",
		text: "It smells of burnt plastic before you see anything. A capacitor has burst, flames are coming out of the upper rack, and the smoke detectors have not gone off yet.",
		timer: 8,
		opts: [
			{ t: "Run away and hit the alarm", m: 60, l: 10, a: 10, b: 25, r: "The fire brigade takes seven minutes and turns up four strong. The building is standing in the car park, half the workforce in slippers, and you are in among them with the feeling of having done everything right.", d: ["Everybody in the car park", "The upper rack was on fire, so I ran and hit the alarm. Seven minutes, then the fire brigade was there. Half the building stood in the car park in slippers and looked at me."] },
			{ t: "Use the fire extinguisher", req: "fire_ext", m: 30, l: -10, a: 10, b: -20, r: "Two bursts from the extinguisher and it is out. You cough for half the afternoon and still smell of it that evening. Egon comes by later, looks the rack over and says: 'Neatly done.' He says nothing more.", d: ["Two bursts", "Flames were coming out of rack three. I took the extinguisher, two bursts, and it was over. Egon had a look at everything. 'Clean job', he said, and I coughed."],
				next: "path_boss_fire_geloescht" }
		],
		fail: { m: 120, l: -20, a: 30, b: 40, r: "The sprinkler system goes off, everywhere at once. It rains from the ceiling onto racks, box files and a carton of Christmas decorations. The fire is out. So is everything else.", d: ["Rain in the whole building", "A capacitor was burning, and then the sprinklers went off, everywhere at once. On the files too, and on the carton with the Christmas decorations. An angel floated past me."] }
	},
	{
		id: "boss_stream",
		char: "Dr. Wichtig",
		title: "The Picture Freezes",
		text: "The boss is presenting live to five thousand investors, and the picture has been standing still for four seconds. Your phone rings. He bellows into it without saying hello: 'Make it work!'",
		timer: 12,
		opts: [
			{ t: "Switch the backup line over with a spare cable", req: "cable", rep: { "Dr. Wichtig": 10 }, m: 5, l: -10, a: 0, b: -20, r: "A professional's reaction! The stream is running in 4K again. The CEO looks relieved (and sweaty).", d: ["Four thousand pixels", "The boss was speaking to five thousand investors and his picture had stopped. I plugged in the spare line. After that he was in focus again, and you could see how he was sweating."] },
			{ t: "Set the quality to 240p - 'potato' mode", rep: { "Dr. Wichtig": -5 }, m: 5, l: 5, a: 0, b: 25, r: "It runs smoothly again. But the CEO looks like a Lego figure. The stream chat rains blocky emojis.", d: ["The boss in blocks", "The stream to the investors was stuck, so I turned the quality down, all the way. It ran again. Dr Wichtig consisted of about forty squares, and one of them was smiling."] }
		],
		fail: { rep: { "Dr. Wichtig": -20 }, m: 20, l: 0, a: 40, b: 60, r: "The stream cuts out, and five thousand viewers see a black picture with an error number on it. The share price gives up ten per cent by close of trading. The boss does not arrive, he descends.", d: ["Black picture with a number", "Five thousand investors saw an error number today, a very large one. The share price lost ten per cent. Then the door opened down here, and it was not Egon."] }
	},
	{
		id: "boss_ddos",
		title: "The Fridges Are Attacking",
		text: "Traffic is at five thousand per cent. The sources are networked fridges, hundreds of thousands of them, worldwide. The firewall is still holding, but the graph only points one way.",
		timer: 15,
		opts: [
			{ t: "Pull the plug on the router", m: 5, l: 10, a: -5, b: 20, r: "The attack has been stopped. But we are offline. Technically a success, commercially a catastrophe.", d: ["Fridges against us", "Hundreds of thousands of fridges attacked our website, from all over the world. I unplugged the router. Nobody can reach us now, and that goes for the customers too."] },
			{ t: "Switch on geo-blocking", m: 10, l: -5, a: 5, b: -5, r: "There! All the overseas traffic is blocked. The site is running again. Collateral damage minimal.", d: ["Blocked overseas", "An attack by networked fridges. I blocked everything from overseas and the curve dropped like a stone. Our own one in the kitchenette was humming while I did it, so I had a brief look at it."] }
		],
		fail: { m: 60, l: -10, a: 30, b: 40, r: "The server goes to its knees and takes the company website with it. By evening the outage is a keyword of its own online, with screenshots, and Chantal answers comments until somebody takes her phone away.", d: ["A keyword of its own", "The fridges of the world knocked our server over. By the evening the outage had a name on the internet. Chantal went on answering comments until somebody took the phone off her."] }
	},
	{
		id: "boss_heat",
		title: "The Cooling Is Dead",
		text: "It is quiet in the server room, and that is what is wrong with it. The cooling is not running. The thermometer reads forty degrees and climbs by the second. At fifty everything shuts itself down.",
		timer: 10,
		opts: [
			{ t: "Break the window", req: "hammer", m: 5, l: 0, a: 20, b: 10, r: "Crash! Ice-cold air streams in (and a few pigeons). Hardware saved, window broken.", d: ["Pigeons in the server room", "The cooling was dead, forty degrees and rising. I broke the window. Cold air came in, and then three pigeons. One of them is still sitting on rack two, where it is warm."] },
			{ t: "Hit the emergency stop", m: 5, l: 5, a: 10, b: 25, r: "Everything shuts down. The silence is ghostly. Hardware safe, but the company is at a standstill.", d: ["The red button", "At forty degrees in the server room I pressed the emergency stop. Everything went out, one after the other, like the lights in a village. After that you could hear the clock in the corridor."] }
		],
		fail: { m: 120, l: -20, a: 50, b: 50, r: "At fifty-one degrees the first servers shut themselves down, at fifty-three it smells of scorched plastic. The smoke detector goes off, and you are the only one close enough to know that this time it is real.", d: ["Fifty-three degrees", "The cooling failed, and at fifty-one the first servers gave up. Then came the smell. The smoke detector went off, and upstairs they were all complaining about the drill."] }
	},
	{
		id: "boss_db_purge",
		char: "Kevin",
		title: "Kevin and the Deletion Script",
		text: "Kevin is standing very upright in front of his screen and saying nothing. On the screen a deletion script is running against the live database. The progress bar is at eleven per cent.",
		timer: 8,
		opts: [
			{
				t: "Build a network bridge",
				req: "cable",
				m: 10, l: -10, a: 10, b: 0,
				r: "You replug cables wildly and route the traffic onto the test server. The deletion runs into nothing. Kevin stares at you in admiration.",
				d: ["Kevin said nothing", "Kevin was standing very upright in front of his screen, with a deletion script running on it. I replugged the cables and sent it to the test server. It did a very thorough job there. Kevin began to breathe again."]
			},
			{
				t: "Admin override",
				req: "admin_pw",
				m: 5, l: 5, a: -10, b: -20,
				r: "With trembling hands you type the root password. 'ROLLBACK COMPLETE'. You are a god. The data is safe.",
				d: ["ROLLBACK COMPLETE", "Kevin's script was deleting the real database, eleven per cent. I got the root password right at the second attempt. Then there it was, in capitals, and we both looked at it."],
				next: "path_boss_rollback"
			},
			{
				t: "Rip out the whole extension lead",
				m: 45, l: 0, a: 20, b: 30,
				r: "CLACK. Sparks fly. The office is dark. The deletion has stopped... along with the rest of the company. The server check takes for ever (45 min), but the data is still alive.",
				d: ["The whole extension lead", "Kevin was deleting the database by mistake and I ripped the extension lead out of the wall. Sparks, then it was dark. Forty-five minutes of checking. Kevin held the torch, with both hands."]
			}
		],
		fail: {
			rep: { "Dr. Wichtig": -10 },
			m: 120, l: -50, a: 50, b: 80,
			r: "The script runs through. Afterwards the database reports no error at all, it reports nothing. 'Error 404: Company not found'. The boss stands weeping in the server room. You had better start updating your CV.",
			d: ["Company not found", "Kevin had started a deletion script and it ran right through, to a hundred. After that the database reported that we do not exist. Dr Wichtig stood in the server room crying. I pushed the swivel chair over to him."]
		}
	},
	{
		id: "boss_tiktok",
		title: "The Influencer in the Rack",
		text: "An influencer is standing between the racks filming himself. 'Check out these blinking lights. I'm gonna pull on this one, for the prank.' His hand is on the main switch.",
		timer: 12,
		opts: [
			{
				t: "Restrain him by citizen's arrest",
				req: "zip_ties",
				m: 15, l: -5, a: -20, b: 10,
				r: "You tied him to a rack with cable ties until security arrived. The video goes viral: 'Sigma male admin defends territory'. The comments are celebrating you.",
				d: ["Cable-tied to the rack", "An influencer wanted to pull on the main switch for fun. I tied him to the rack with cable ties until security came. He went on filming, as far as he could reach."],
				next: "path_boss_influencer"
			},
			{
				t: "'Fog' him with the fire extinguisher",
				req: "fire_ext",
				m: 10, l: 0, a: 30, b: 0,
				r: "WHOOSH! You have whited him out completely. He coughs and runs off: 'My merch is ruined!'. The servers are dusty, but safe.",
				d: ["A white prank", "A man was filming himself between the racks and reaching for our switch. I dusted him with the fire extinguisher. His merch was ruined, he shouted on the stairs. You can still see where he stood, as an outline."]
			},
			{
				t: "Stop him with a body check",
				m: 5, l: 0, a: 40, b: 20,
				r: "You ram him aside with full force before he can pull the plug. His smartphone flies into a rack (broken). He howls and threatens to bring a lawyer. You have bruises and you are furious.",
				d: ["Body check", "Knocked an influencer over before he could pull the switch. His phone flew into a rack. He wants to call a lawyer and asked whether he could borrow my phone for that."]
			}
		],
		fail: {
			m: 60, l: 0, a: 50, b: 50,
			rep: { "Dr. Wichtig": -10 },
			r: "He pulls the plug, holds it up to the camera and says: 'Oooops, only a prank.' The building is offline. That evening the clip runs under the title 'The Crying Admin', and it runs very well. The boss is 'not amused'.",
			d: ["Oooops", "An influencer pulled the plug in the server room and held it up to the camera. Tonight I am all over the internet as 'The Crying Admin'. I was not crying. It was dust."]
		}
	},
	{
		id: "boss_ups_battery",
		title: "The Battery Is Swelling Up",
		text: "The standby power battery has swollen up like a balloon and is hissing quietly. What is about to come out of it will rise up the ventilation shaft to the fifth floor. On the fifth floor is the boss's office.",
		timer: 10,
		opts: [
			{ t: "Throw it out of the window", m: 5, l: 10, a: 20, b: 20, r: "You threw the 20kg thing through the closed window. It explodes in the car park. Better there than here.", d: ["Twenty kilos through the window", "The standby battery had swollen up and was hissing. I threw it out, the window was shut. There was a bang in the car park. Somebody down there called 'thank you', very calmly."] },
			{ t: "Seal it MacGyver-style with duct tape", req: "tape", m: 10, l: 0, a: 0, b: -10, r: "You wind a whole roll of duct tape round it. It holds the pressure... only just. Time bomb defused (for today).", d: ["A whole roll of duct tape", "One of the standby batteries was as round as a ball. I wrapped it up, the whole roll. It is hissing more quietly now. I wrote a date on it, today's."] }
		],
		fail: { rep: { "Dr. Wichtig": -20 }, m: 240, l: -30, a: 40, b: 80, r: "The battery gives way. The acid stays down here, the fumes do not. They rise up the shaft and settle, six storeys higher, on a desk that nobody happens to be sitting at. The smell lasts three weeks.", d: ["The smell on the fifth floor", "The standby battery burst, and the fumes took the ventilation shaft. They came out in the boss's office. You can still smell it in the lift, from the third floor up."] }
	},
	{
		id: "boss_skynet_lock",
		title: "The Fire Doors Are Closing",
		text: "The fire doors are shutting, all of them at once, without there being a fire. Then the suppression system starts up and begins drawing the oxygen out of the room. You are still inside.",
		timer: 10,
		opts: [
			{
				t: "Break the pane with the hammer",
				req: "hammer",
				m: 5, l: 0, a: 10, b: 10,
				r: "Crash! You climb through the shards. Freedom! But you will have to explain the damage.",
				d: ["Through the pane", "The fire doors shut and the suppression system was taking my air. I broke the pane with the hammer. Afterwards I hung the hammer back up, next to the hole."]
			},
			{
				t: "Ram the pane with your elbow",
				m: 5, l: 0, a: 30, b: 10,
				r: "OW! With a shout you throw yourself at the glass. It splinters. Your arm is bleeding and throbbing wildly, but you can breathe.",
				d: ["With my elbow", "Locked in the server room with the suppression system running. I went through the pane elbow first. It is bleeding through the second plaster, but then I write with my right."]
			},
			{
				t: "Unscrew the door",
				req: "screw",
				m: 10, l: -10, a: 0, b: 0,
				r: "In record time you have the panel off and the wires shorted. Door open. You are alive!",
				d: ["Two wires", "When the fire doors shut I was inside and there was less and less air. I unscrewed the door panel and held two wires together. Four screws. They were still in my hand when I was sitting outside."]
			}
		],
		fail: {
			rep: { "Dr. Wichtig": -10 },
			m: 120, l: 30, a: 20, b: 50,
			r: "You wake up in hospital, with an oxygen mask and no memory of the last few minutes. The boss is standing by the bed and is genuinely concerned, until he asks whether this counts as an industrial accident.",
			d: ["With an oxygen mask", "Woke up in hospital. The fire doors had shut in the server room, after that I know nothing. Dr Wichtig was sitting by the bed holding my hand. Whether that counts as an accident at work, he asked."]
		}
	},
	{
		id: "boss_coffee_crisis",
		title: "The Machine Under Pressure",
		text: "Not the server room. The kitchen. The industrial machine is vibrating on the worktop and letting out hot steam, and the pressure gauge is in the red. Without that machine the department will not survive the day.",
		timer: 9,
		opts: [
			{ t: "Open the pressure relief valve", req: "screw", m: 5, l: -5, a: -10, b: -5, r: "The pressure escapes with a whistle. You are the hero of the workforce. Applause in the corridor!", d: ["Applause in the corridor", "The big coffee machine was under pressure, the needle in the red. I opened the valve. It whistled for an entire minute, and when it stopped they were clapping in the corridor."] },
			{ t: "Pull the plug and run", m: 5, l: 10, a: 25, b: 10, r: "The machine slowly calms down. But: NO MORE COFFEE TODAY. Your colleagues are looking at you with murder in their eyes.", d: ["No more coffee today", "The coffee machine was vibrating across the worktop, so I pulled the plug and ran. It has calmed down. My colleagues have not. Since noon I have been using the back way."] }
		],
		fail: { m: 60, l: 0, a: 50, b: 20, r: "The boiler gives way. Afterwards the kitchen is lined to the ceiling with coffee grounds, the machine is scrap, and within an hour everything in the building that could be measured has dropped.", d: ["Coffee grounds to the ceiling", "The boiler of the coffee machine burst. The kitchen is brown, evenly, and so is the inside of the closed cupboards. After that everything in the building went very slowly."] }
	},
	{
		id: "boss_printer_rage",
		title: "The Printer on Rapid Fire",
		text: "The office printer is rattling without pause and throwing out black pages, hundreds of them by now. Smoke is rising from the tray. On the display a message is flashing that has no business being there: FEED ME STRAY CAT.",
		timer: 15,
		opts: [
			{
				t: "Pull the plug",
				m: 5, l: 0, a: 10, b: 20,
				r: "You crawl under the desk and rip the cable out. In doing so you take the secretary's PC down with it. She screams. The printer is off, but the trouble is considerable.",
				d: ["FEED ME STRAY CAT", "The big printer threw out hundreds of black pages and smoked. I went under the desk and pulled a cable, and then the right one as well. The first belonged to the secretary."]
			},
			{
				t: "PERCUSSIVE MAINTENANCE!",
				req: "hammer",
				m: 5, l: 5, a: -20, b: 0,
				r: "BAM! One well-aimed blow with the hammer to the casing. Silence. The printer beeps peacefully: 'Ready'. Violence is a solution after all.",
				d: ["One blow with the hammer", "The printer was throwing out black pages and wanted a stray cat. I hit it once with the hammer, from the side. 'Ready', it said after that. It has been printing very straight ever since."]
			},
			{
				t: "Look for the paper jam",
				m: 10, l: -5, a: 20, b: 10,
				r: "You reach into the mechanism. The printer bites you! You have ink on your face and burns on your fingers. It stops of its own accord, because the paper has run out.",
				d: ["It bit me", "Looked for a paper jam in the raging printer. It snapped shut. It stopped of its own accord in the end, it had run out of paper. I have toner on my face, and you can see where I scratched."]
			},
			{
				t: "Put headphones on and search in peace",
				req: "headphones",
				m: 15, l: -5, a: -15, b: 0,
				r: "With headphones on it is merely a device doing something. After four minutes you find the crumpled remains of a delivery note in the feed. The printer beeps, prints one clean page and falls silent.",
				d: ["Half a delivery note", "With headphones on, even a smoking printer is only a device. Four minutes, then I had the crumpled delivery note out of the feed. It was from 2017, and the goods never arrived."]
			}
		],
		fail: { r: "The printer overheats, and what follows is more a dull thump than an explosion. The sprinklers go off regardless. Everything is wet, you are wet, and the day is finished.", d: ["A dull thump", "The big printer overheated. The bang was smaller than I had expected. The sprinklers went off all the same. The black pages have dissolved, and now the carpet is black as well."], m: 60, l: -10, a: 50, b: 50 }
	},
	{
		id: "boss_cable_mess",
		title: "The TÜV Man Is in the Corridor",
		text: "The inspector from the TÜV is standing in the corridor and heading purposefully for the server room. In there the cables hang from the ceiling like lianas. What he sees in the next two minutes decides the certification.",
		timer: 20,
		opts: [
			{
				t: "Lash everything down neatly",
				req: "zip_ties",
				m: 10, l: -5, a: -10, b: -5,
				r: "Zip, zip! In record time you bundle the cables into tidy runs. The inspector comes in: 'Exemplary! That is how it should look!' Phew.",
				d: ["Exemplary", "The TÜV man was already in the corridor, and our cables were hanging from the ceiling. Two minutes, one pack of cable ties. 'Exemplary', said the inspector. I still had one between my teeth."]
			},
			{
				t: "Stuff the lot in the cupboard",
				m: 5, l: 5, a: 10, b: 10,
				r: "You press the mass of cable into the cupboard and lean against the door. The inspector looks suspicious. The door creaks ominously. He moves on, but that was close.",
				d: ["Back against the cupboard", "Showed the TÜV a tidy server room. The cables were in the cupboard and I was leaning on the door. It was pushing. I made very relaxed conversation for twenty minutes."]
			},
			{
				t: "Distract him: 'Fire alarm!'",
				m: 5, l: 0, a: 0, b: 40,
				r: "You hit the fire alarm. Everybody has to go outside. Inspection abandoned. But now the fire brigade is coming (cost: €1,000). The boss is looking for the culprit.",
				d: ["A thousand-euro false alarm", "The TÜV inspector was on his way to the server room when I hit the fire alarm. Everybody out, inspection over. The fire brigade's bill is going round, and everyone checks which name is still missing."]
			}
		],
		fail: { rep: { "Dr. Wichtig": -10 }, r: "The inspector opens the door. He sees the chaos. He weeps quietly. 'Certificate withdrawn.' The boss rages.", d: ["The inspector wept", "The man from the TÜV opened the server room door and saw the cables. He wept quietly. I gave him a tissue, and he wrote 'withdrawn' on it."], m: 60, l: 0, a: 40, b: 60 }
	},
	{
		id: "boss_water_leak",
		title: "The Pipe in the Kitchenette",
		text: "A pipe has burst in the kitchenette. A jet of hot water is shooting right across the room, at a very straight angle, directly at the open extension lead of the floor distribution board.",
		timer: 15,
		opts: [
			{
				t: "Hold your thumb over it",
				m: 60, l: -20, a: 30, b: 0,
				r: "You hold the hole shut. You stand there for 60 minutes until the plumber comes. Your thumb is scalded, your mood is in the cellar. But the server is alive.",
				d: ["Sixty minutes of thumb", "A pipe had burst in the kitchenette and I held my thumb over it until the plumber came. An hour. Hot water. In that time two people reached past me and made themselves tea."]
			},
			{
				t: "Put a bucket underneath",
				m: 5, l: 5, a: 0, b: 20,
				r: "The bucket is full at once and overflows. The water hits the socket. Small bang, fuse blown. Not quite as bad as a fire, but embarrassing.",
				d: ["The bucket was full at once", "A burst pipe in the kitchenette, aimed straight at the sockets. I had a bucket. It was full in four seconds, then there was a bang, a small one. In the picture that is going round I am standing in the doorway, still holding the bucket."]
			},
			{
				t: "Seal it with tape",
				req: "tape",
				m: 5, l: 0, a: -10, b: 0,
				r: "You wind half a roll of tape round the pipe. It holds! It is only dripping slightly now. This temporary fix will still be here in 10 years.",
				d: ["A temporary fix", "Wound tape round the burst pipe in the kitchenette, half a roll. It is only dripping now. Egon knocked on it and hung a sign from it, 'temporary', in block letters."]
			}
		],
		fail: { rep: { "Dr. Wichtig": -10 }, r: "ZAP! Short circuit. Sparks. Darkness. The server is dead. The fridge is dead. The boss is standing in the dark bellowing your name.", d: ["Dark in the kitchenette", "A pipe burst and the water found the extension lead. One flash, then nothing. Dr Wichtig stood in the dark and called my name, and I kept still so that he would not hear me."], m: 60, l: 0, a: 50, b: 50 }
	},
	{
		id: "boss_vga_fail",
		title: "The Cable at the Annual Address",
		text: "In the middle of the annual address the projector flickers, the picture turns purple, then black. At the lectern the VGA plug is sitting loose; the thumbscrews have been missing for years. The boss carries on speaking and looks at nobody but you.",
		timer: 20,
		opts: [
			{
				t: "Wiggle and pray",
				m: 5, l: 0, a: 10, b: 30,
				r: "It works for a moment... then off again... then on... strobe effect. An investor has an epileptic fit. Abandoned.",
				d: ["Like a disco", "The projector went off during the annual address and I wiggled the cable. On, off, on, off. An investor had to be helped out. I stopped wiggling then, but by that time it was wiggling by itself."]
			},
			{
				t: "Screw the plug down",
				req: "screw",
				rep: { "Dr. Wichtig": 5 },
				m: 2, l: 5, a: -10, b: -10,
				r: "You crawl under the lectern, produce the screwdriver and fix the plug down rock solid. The picture is crystal clear. The boss whispers: 'Good man!'",
				d: ["Two thumbscrews", "Crawled under the lectern during the annual address and screwed the plug down. 'Good man', came from above, very softly. I could not get out straight away. He was standing on my sleeve."]
			},
			{
				t: "Hold the cable as a human tripod",
				m: 45, l: -15, a: 20, b: 0,
				r: "You have to hold the cable at a particular angle for the remaining 45 minutes of the presentation. Your hand cramps. You are visible in the shot on the livestream. Embarrassing.",
				d: ["Forty-five minutes a tripod", "The picture for the annual address only held if you held the cable at a certain angle. I held it. In the recording there is a hand on the left, and from minute twenty it is trembling."]
			}
		],
		fail: { rep: { "Dr. Wichtig": -10 }, r: "Picture gone. Boss: 'Er... technology...' Polite, deadly tittering begins in the hall. The share price falls 2%. The boss holds you personally liable.", d: ["Er, technology", "The projector stayed black in the middle of the annual address. 'Er, technology', said Dr Wichtig, and there was polite tittering in the hall. That cost two per cent. He already knows from whom he would like them back."], m: 60, l: 0, a: 40, b: 80 }
	},
	{
		id: "boss_audit",
		title: "The Data Protection Inspector",
		text: "An external inspector is standing unannounced in the server room asking for the emergency manual and the deletion log. Neither exists. He takes a red pen out of his inside pocket and waits pleasantly.",
		timer: 15,
		opts: [
			{
				t: "Show him the old manual",
				req: "manual",
				m: 5, l: 10, a: -10, b: -10,
				r: "You toss him the Windows 95 manual. He leafs through it... nods... 'Very classical. Approved.' Phew. Competence by age.",
				d: ["Very classical", "The data protection inspector wanted to see the emergency manual. I gave him the one for Windows 95. He leafed through it and nodded. 'Very classical', he wrote, with the red pen."]
			},
			{
				t: "Invite him for coffee and distract him",
				m: 10, l: 5, a: 5, b: 25,
				r: "You invite him for a coffee. He forgets the log, but complains about the taste. Inspection passed (narrowly).",
				d: ["The inspector and the coffee", "Kept inviting an inspector from data protection to coffee until he forgot about his log. The coffee did make it into the report, under 'deficiencies'. Nothing else did."]
			},
			{
				t: "Set off the fire alarm",
				req: "hammer",
				m: 5, l: 0, a: 10, b: 30,
				r: "You smash the call point. Inspection abandoned owing to evacuation. Radical, but effective.",
				d: ["Everybody out", "The data protection inspector was waiting, in a friendly way, for a manual that does not exist. I smashed the call point. At the assembly point he stood next to me and asked where the evacuation plan was posted."]
			}
		],
		fail: { r: "The inspector writes for forty minutes. The fine appears at the end beneath a line beginning 'repeatedly established'. The boss reads it three times, looking all the while for somebody to look at.", d: ["Repeatedly established", "The data protection inspector wrote for forty minutes, and I stood next to him. There is a fine. Dr Wichtig read the sentence three times and then looked round the room until he got to me."], m: 120, l: -50, a: 50, b: 100 }
	},
	{
		id: "boss_flood",
		title: "Five Hundred Litres of Ornamental Fish",
		text: "The ornamental fish tank in the boss's office has a crack in it, a finger wide, right across the front pane. Beneath it lie a Persian rug and the floor sockets. The boss is standing beside it shouting: 'Save the koi!'",
		timer: 12,
		opts: [
			{
				t: "Soak the water up with your own clothes",
				rep: { "Dr. Wichtig": 2 },
				m: 20, l: -10, a: 20, b: -5,
				r: "You throw your jumper into the puddle. It is not enough. The rug is ruined, but you have shown 'commitment'.",
				d: ["My jumper against five hundred litres", "The fish tank in the boss's office cracked and I threw my jumper into the puddle. It was full at once. The Persian rug is done for. I went about for the rest of the day in my shirt, a wet one."]
			},
			{
				t: "Save the koi with a landing net",
				rep: { "Dr. Wichtig": 10 },
				req: "zip_ties",
				m: 10, l: 0, a: -10, b: -10,
				r: "You build a landing net out of cable ties and a bin bag. Fish saved. The office is flooded, but the creatures are alive.",
				d: ["A net made of cable ties", "The boss's fish tank was running out. I built a landing net out of a bin bag and cable ties and got all the koi out. They were swimming in the mop bucket afterwards. One of them looked at me the whole time."],
				next: "path_boss_kois"
			},
			{
				t: "Tape up the crack",
				req: "tape",
				rep: { "Dr. Wichtig": 10 },
				m: 5, l: -5, a: 0, b: -20,
				r: "Duct tape holds everything! Even 500 litres of water pressure (for now). The koi are alive. The boss embraces you (wetly).",
				d: ["Duct tape on glass", "Five hundred litres of ornamental fish, a crack a finger wide, and I had tape on me. It is holding. Dr Wichtig embraced me, he was wet and then so was I. Over his shoulder I could see the koi hovering behind it."]
			}
		],
		 fail: { r: "The water runs out. Somewhere there is an electrical bang. Office destroyed. Koi dead. You will probably be sacked.", d: ["The koi", "The fish tank in the boss's office burst before anything occurred to me. First came the water, then the bangs from the sockets. Dr Wichtig was kneeling on the rug. I brought him towels, much too small ones."], m: 60, l: 0, a: 50, b: 100 }
	},
	{
	id: "boss_demo_fail",
	title: "The Error Message on Television",
	text: "The boss is presenting live on television. On the screen behind him your desktop appears, at full size, and on it a window with a half-finished game of Solitaire.",
	timer: 10,
	opts: [
		{
			t: "Cut the cable brutally with the scissors",
			rep: { "Dr. Wichtig": -2 },
			m: 5, l: -10, a: 25, b: 20,
			r: "Snip! Picture black. The boss stammers: 'Technical fault!'. The day is saved. Only one HDMI cable worth €50 destroyed.",
			d: ["A fifty-euro cable", "Behind Dr Wichtig, on television, was my desktop with the solitaire on it. I cut the cable with the scissors from the first-aid box. 'Technical fault', he said into the camera, very convincingly."]
		},
		{
			t: "Switch to Excel",
			rep: { "Dr. Wichtig": 2 },
			m: 5, l: 5, a: -5, b: -5,
			r: "In milliseconds you switch to a complicated spreadsheet. The viewers think it is part of the show. 'And here you see our efficiency!' calls the boss. Saved!",
			d: ["Our efficiency", "On television my half-finished solitaire was showing behind the boss. I switched to a spreadsheet. 'And here you see our efficiency', he said at once. It was the kitchenette rota."]
		}
	],
	fail: { m: 60, l: 0, a: 50, b: 80, r: "You click beside it, and specifically on 'New game'. The cards deal themselves out afresh in front of five thousand viewers. The investors laugh, and one of them applauds.", d: ["New game", "Dr Wichtig was on television, and behind him was my solitaire. I wanted to close it and hit 'New game'. The cards dealt themselves out one by one. One investor applauded, it was a good hand."] }
	},
    {
        id: "boss_ransomware_2",
        title: "Four Hundred Red Screens",
        text: "The same red skull is on all four hundred screens in the building. 'Your files have been encrypted.' You can hear the boss coming down the corridor long before you see him.",
        timer: 12,
        opts: [
            {
                t: "Negotiate with the hackers and play for time",
                m: 120, l: 20, a: 15, b: -5,
                r: "You write to the attackers in the ransomware's chat window. They give you 24 hours' grace. A feeble victory.",
                d: ["Chatting with the blackmailers", "A red skull on all four hundred screens. I wrote to the people behind it, and their support page is better than ours. Twenty-four hours' grace. They asked me for five stars."]
            },
            {
                t: "Use root access and kill the subnets",
                req: "admin_pw",
                m: 60, l: 10, a: 10, b: -15,
                r: "You use your master password and cut off the infected subnets. Some data is gone, but the company survives.",
                d: ["Three subnets fewer", "Red skulls all over the building. I used the master password to shut down the infected networks, one after the other. Some folders are gone. On the second floor a single screen went on glowing red for a long time."]
            },
            {
                t: "Pull the plug on the main server",
                m: 10, l: -5, a: 20, b: 20,
                r: "A brutal method. The file system is done for, but the encryption stops at once.",
                d: ["The main server went off", "Four hundred red screens, and you could already hear the boss in the corridor. I took the power away from the main server. The encryption stopped, and so did the file system."]
            }
        ],
        fail: { rep: { "Dr. Wichtig": -30 }, m: 180, l: 0, a: 40, b: 50, r: "You do not move while the counter runs down. Afterwards the entire company cloud is unreadable. The boss takes a deep breath, says three sentences and then a fourth, which he withdraws.", d: ["Three sentences and a fourth", "The company is encrypted, the entire cloud, I sat in front of it and watched. Dr Wichtig said three sentences. The fourth he took back, but I heard it."] }
    },
    {
        id: "boss_ceo_stream_1",
        title: "The Shared Screen",
        text: "The boss is sharing his screen on a stream with five thousand viewers. At this moment a private browser tab draws attention back to itself, one he had believed to be safe.",
        timer: 10,
        opts: [
            {
                t: "Choke the stream off with admin rights",
                req: "admin_pw",
                m: 10, l: 0, a: 5, b: -15,
                r: "Two clicks in the back end and the stream shows 'Technical Difficulties'. The CEO is grateful to you for ever.",
                d: ["Technical Difficulties", "Dr Wichtig shared his screen with five thousand people, along with a tab he had forgotten about. Two clicks, and there was a notice about a fault. He shook my hand later on and looked at the floor while he did it."]
            },
            {
                t: "Hard-shutdown the streaming PC in the next room",
                m: 5, l: -5, a: 15, b: 5,
                r: "You sprint off and hold the power button for three seconds. The stream cuts out. Close-run thing!",
                d: ["Three seconds on the button", "A private tab was visible in the boss's stream. I ran into the next room and switched the computer off. You have to hold it for three seconds. In that time you can hear people breathing next door."]
            },
            {
                t: "Watch and laugh",
                rep: { "Dr. Wichtig": -20 },
                m: 15, l: -10, a: -15, b: 30,
                r: "A historic moment for the corridor grapevine. The boss, however, will hold it against you for a very long time.",
                d: ["One tab too many", "Watched the boss share his private browser tab with five thousand viewers. I could have done something. I had hiccups from laughing, and he saw that through the glass wall."]
            }
        ],
        fail: { rep: { "Dr. Wichtig": -40 }, m: 30, l: 0, a: 30, b: 40, r: "Somebody recorded it. By evening the clip is circulating on a network where the boss maintains a profile, and beneath it people who know him are discussing it.", d: ["Somebody recorded it", "Five thousand people saw Dr Wichtig's private tab, and one of them was recording. His cousin has commented on the clip. I closed the page and then opened it again."] }
    },
    {
        id: "boss_water_leak_1",
        title: "Rusty Water Over Rack 3",
        text: "A heating pipe has opened up in the server room ceiling. Rusty water is running down the wall and collecting directly above the core switch. It is not dripping yet, but it is about to.",
        timer: 12,
        opts: [
            {
                t: "Fetch the big bin from the corridor",
                m: 15, l: -5, a: 15, b: 5,
                r: "You push the bin directly under the leak. The servers stay dry, but you have to empty it every 10 minutes.",
                d: ["Every ten minutes", "Rusty water above the core switch. I put the bin from the corridor underneath and emptied it every ten minutes until the pipe was shut. I am sure to dream about it. It has wheels, and one of them squeaks."]
            },
            {
                t: "Call Egon and wait",
                rep: { "Egon": 5 },
                m: 45, l: 0, a: 15, b: 15,
                r: "By the time Egon turns the water off, there are sparks in the rack. Two switches die a watery death.",
                d: ["Until Egon came", "A heating pipe was leaking over the rack, and I called Egon and waited. Two switches drowned. He turned the water off, looked at the pair of them and took his cap off."]
            },
            {
                t: "Seal the pipe with tape",
                req: "tape",
                m: 30, l: 10, a: 10, b: -5,
                r: "You climb a wobbly ladder and wind the tape round the wet pipe. Soaked through, but it holds.",
                d: ["On the wobbly ladder", "Hung from the server room ceiling wrapping a wet pipe. The water ran in at my sleeve and out again at my trouser leg. It is watertight. I dried in the course of the day, from top to bottom."]
},
{ t: "Move the connections over to the spare switch", req: "cable",
  m: 20, l: -10, a: -5, b: -10,
  r: "You move it over port by port, with the spare cable from the backpack, and leave the wet switch behind on its own. By the time the water reaches it, nothing is hanging off it any more. Egon finds it two days later and nods his approval.",
  d: ["Port by port", "The water was making for the core switch and I moved everything across, one cable after another. When it got there the switch was alone. It went on glowing for a moment, for nobody."] }
        ],
        fail: { m: 90, l: -10, a: 30, b: 40, r: "The water reaches the core switch. It makes no dramatic noise, only a brief crackle, and after that the whole building is without a network.", d: ["A brief crackle", "Water ran out of the ceiling into the core switch. I had thought that kind of thing was louder. It crackled once, and then you could hear chairs being pushed back all over the building."] }
    },
    {
        id: "boss_rogue_ai_1",
        title: "The Software Sacks Everybody",
        text: "The new HR software has assessed every employee overnight and arrived at 'unsatisfactory' for each and every one. It is sending out the letters right now. Two hundred and forty have already gone.",
        timer: 15,
        opts: [
            {
                t: "Intercept only your own dismissal",
                m: 20, l: 5, a: 15, b: 10,
                r: "You protect only yourself. The rest of the company burns. Selfish, but clever.",
                d: ["Only my own", "The HR software sacked everybody overnight. I intercepted one letter, mine. At lunch they asked me whether I had got one too. I chewed for a very long time."]
            },
            {
                t: "Physically pull the AI's LAN cable",
                rem: "cable",
                m: 10, l: 0, a: 5, b: -10,
                r: "You pull the patch cable, and the sending breaks off mid-word. Two hundred and forty letters are out, one hundred and sixty are not. Which half anyone belongs to will be decided on Monday.",
                d: ["Mid-word", "The new HR software was sending out dismissals and I pulled its cable. Two hundred and forty are out, a hundred and sixty are not. The last letter ends with 'we hereby termi'."]
            },
            {
                t: "Force a server restart",
                m: 45, l: 5, a: 10, b: 5,
                r: "Hundreds of employees now think they are unemployed before you stop the system. Pure chaos.",
                d: ["Hundreds of dismissals", "The software found everybody unsatisfactory and told them so in writing. By the time the server had restarted hundreds had read it. One of them had already carried his chair to the car, and then he carried it back."]
            }
        ],
        fail: { rep: { "Dr. Wichtig": -20 }, m: 120, l: 0, a: 25, b: 30, r: "Four hundred letters of dismissal have been delivered, every one correctly addressed. HR can no longer be reached by telephone, and there is a queue in the corridor stretching to the lift.", d: ["Correctly addressed", "Four hundred dismissals have been delivered, signed by a piece of software. The queue outside HR reaches the lift. I am in it too. It is surprising whom you get to know there."] }
    },
    {
        id: "boss_audit_surprise_1",
        title: "Three Suits Without an Appointment",
        text: "Three men in suits are standing unannounced between the racks. 'ISO 27001, spot check. We should like your documentation on network security.' One of them has already flipped open a clipboard.",
        timer: 10,
        opts: [
            {
                t: "Slam the fat Windows 95 manual on the table",
                req: "manual",
                m: 15, l: 0, a: -5, b: -15,
                r: "They are so bewildered by the sheer size of the document that they never read a word of it. Passed!",
                d: ["Eight hundred pages", "Three gentlemen in suits wanted our documentation. I dropped the Windows 95 manual on the table, and there was dust. The three of them looked at it and did not open it. Passed."]
            },
            {
                t: "Set off the fire alarm as a distraction",
                m: 10, l: -5, a: 25, b: 15,
                r: "You break the glass on the fire alarm. The audit is evacuated. Highly illegal, but it buys you 2 hours.",
                d: ["Bought two hours", "The audit was standing in the server room and I broke the glass on the fire alarm. Two hours. I used them to begin some documentation, and page one has turned out very well."]
            },
            {
                t: "Tell the truth: there is no documentation",
                m: 60, l: 15, a: 15, b: 25,
                r: "You fail on every count. Management gets a catastrophic report of deficiencies.",
                d: ["There is none", "Told the three inspectors that we have no documentation. The one with the clipboard smiled at first and then no longer. Failed on every count, but with no further questions."]
            }
        ],
        fail: { rep: { "Dr. Wichtig": -15 }, m: 45, l: 10, a: 25, b: 45, r: "You cannot find a single sentence. The inspector waits politely, then notes something down and reads the silence as what it is. The written warning does not land on you alone, but on the whole team.", d: ["Not a sentence", "Stood in front of the three inspectors and said nothing. I could not think of the name of the firewall, and after that not of mine either. The entire team has a written warning now, and Kevin asked whether one may frame it."] }
    },
    {
        id: "boss_lockdown_1",
        title: "The Locking System Has Decided",
        text: "A firmware update has taken over the electronic locking system and bolted every door in the building. From the inside as well as the outside. The first people who wanted to go home are gathering in the corridor.",
        timer: 12,
        opts: [
            {
                t: "Hack the door control with the laptop",
                m: 30, l: 10, a: 5, b: 0,
                r: "You connect straight to the controller and overwrite the lock code. The doors hum open.",
                d: ["All the doors at once", "An update had bolted the building, from the inside and the outside. I hooked the laptop up to the door controller and overwrote the code. It hummed on every floor at the same moment, and somebody shouted 'freedom'."]
            },
            {
                t: "Wait for the engineer",
                m: 120, l: 30, a: 25, b: 5,
                r: "Two hours of captivity. In the first there are still jokes in the corridor; in the second the colleagues start growling at one another. The engineer arrives, moves one cable and asks why nobody did that themselves.",
                d: ["Two hours with everybody", "Locked in our own building because of an update. In the second hour there was growling. The engineer moved one cable. Why had nobody done that themselves, he wanted to know, and they all looked at me."]
            },
            {
                t: "Fetch Egon - he has a key for everything",
                m: 15, l: 5, a: 0, b: -10,
                rep: { "Egon": 5 },
                r: "Egon arrives with a bunch that looks like the inventory of a cathedral and unlocks every door one by one. Analogue defeats digital, and the man nobody otherwise greets is for ten minutes the most important person in the building.",
                d: ["The bunch of keys", "Every door was locked electronically, so I fetched Egon. He opened them one at a time, from the basement to the roof. He was applauded on every floor. He was whistling."]
            }
        ],
        fail: { m: 180, l: 20, a: 40, b: 15, r: "Somebody calls the fire brigade. It arrives with three vehicles and opens the main door in the only way still available. The bill for it turns up weeks later on the distribution list.", d: ["Through the main door", "The locking system had shut us in, and the fire brigade opened the main door. It is two doors now. In the car park everybody took a very deep breath and then looked for their car keys, which were inside."] }
    },
    {
        id: "boss_ac_failure_1",
        title: "Forty-Eight Degrees",
        text: "The air conditioning has failed, and nobody knows since when. The thermostat reads forty-eight degrees. It smells of hot dust and of something else that one would rather not smell.",
        timer: 10,
        opts: [
            {
                t: "Throw the doors open and hope",
                m: 60, l: 15, a: 15, b: 10,
                r: "The warm office air streams in, and for an hour you stand in the doorway watching the thermostat count down a degree at a time. Several servers crash, the core just about survives.",
                d: ["A degree at a time", "Forty-eight degrees in the server room. I threw the doors open and watched the thermostat for an hour. Some of the servers dropped out. At thirty-one I sat down for the first time."]
            },
            {
                t: "Flash-freeze it with the fire extinguisher",
                rem: "fire_ext",
                m: 5, l: 0, a: 5, b: -10,
                r: "You blast CO2 into the intakes. The temperature plummets. Expensive, but life-saving.",
                d: ["Extinguisher into the intake", "The air conditioning was off, so I held the fire extinguisher to the intake. It went cold in an instant. I had frost on my eyelashes and was still sweating above them."]
            },
            {
                t: "Shut down the unimportant servers at once",
                m: 20, l: 10, a: 10, b: 5,
                r: "You switch off 50% of the hardware. The temperature stabilises, but many departments are offline.",
                d: ["Half of it off", "Switched off half the servers at forty-eight degrees, the unimportant half. Then fourteen departments rang. Each wanted to know who had decided that, and whether there was a list."]
            }
        ],
        fail: { m: 120, l: -10, a: 40, b: 60, r: "The emergency cut-out takes hold and takes everything off the network, simultaneously and without asking. The company is offline for today. It takes until evening before the room is cool enough to enter.", d: ["Everything off at once", "The air conditioning failed, and I was still in the doorway when the emergency cut-out kicked in. It was too hot to go inside until the evening. I sat in the corridor and looked in through the little window."] }
    },
    {
        id: "boss_ddos_1",
        title: "The Logs Are Falling Over Themselves",
        text: "The firewall logs are running through so fast that individual lines can no longer be read. An attack from abroad, spread across thousands of addresses. Nothing has worked in the building for two minutes.",
        timer: 12,
        opts: [
            {
                t: "Block it in Zen mode with the stress ball",
                req: "stressball",
                m: 45, l: 10, a: -15, b: -15,
                r: "You blank out the panic, knead the ball and write IP filters in record time. A perfect defence.",
                d: ["Filters and a stress ball", "Thousands of addresses from abroad, and the logs were running like a waterfall. Stress ball on the left, filters on the right. After twenty minutes it was quiet. The ball has a waist now."]
            },
            {
                t: "Panic and cut every external connection",
                m: 15, l: 0, a: 5, b: 20,
                r: "You block everything across the board. The attack fizzles out, but you are completely cut off from the internet. The boss bellows.",
                d: ["Everything across the board", "Cut every connection to the outside during today's attack. It fizzled out, and we were alone. Dr Wichtig bellowed, which still works without a network."]
            },
            {
                t: "Drink tea and sit it out",
                m: 60, l: 0, a: 10, b: 25,
                r: "Let the hackers get on with it. You have clocking-off time on your mind while the company burns.",
                d: ["Peppermint tea", "There was an attack on the firewall and I made myself a tea. It had to brew for six minutes. After that the network was gone and the tea was good."]
            }
        ],
        fail: { rep: { "Dr. Wichtig": -15 }, m: 60, l: 0, a: 40, b: 30, r: "The core router drops out under the load. Restarting takes seventeen minutes, during which nobody can do anything but watch. The customers write a very great many emails in that time.", d: ["Seventeen minutes to restart", "The core router gave up under the attack. It needs seventeen minutes to start, and for that time somebody stood behind me asking whether it goes faster if you click."] }
    },
    {
        id: "boss_excavator_1",
        title: "Egon and the Digger",
        text: "Egon is standing in the courtyard beside a mini digger, looking down at something protruding from the earth. It is the building's main fibre, cleanly severed. He slowly raises his head and seeks out your eye.",
        timer: 15,
        opts: [
            {
                t: "Declare the day over for everybody!",
                m: 10, l: -20, a: 15, b: 30,
                r: "'No network, no work!' The workforce cheers, the CEO nearly has a heart attack.",
                d: ["Home time for everybody", "Egon caught the fibre with the digger, and I shouted 'home time' across the courtyard. Three floors cheered. Dr Wichtig was holding on to the digger."]
            },
            {
                t: "Shout at Egon at the top of your voice",
                rep: { "Egon": -15 },
                m: 15, l: 0, a: -5, b: 10,
                r: "You shout across half the courtyard. Egon takes it without lowering his gaze, and afterwards says only: 'Finished?' The network is still gone, and it has done you good, which nobody counts against it.",
                d: ["Finished?", "Shouted at Egon in the courtyard for cutting through the fibre. He waited. 'Finished?', he asked then. I was, and he handed me the shovel."]
            },
            {
                t: "Bring up the LTE router with the guest Wi-Fi",
                rem: "wifi_note",
                m: 30, l: 5, a: 5, b: -10,
                r: "You sacrifice your Wi-Fi note for the emergency router. The bandwidth is rubbish, but the boss is online.",
                d: ["My Wi-Fi note", "The fibre was cut, with the digger. I started the emergency router and gave up my note with the guest password. Dr Wichtig is online. He can read half an email at a time."],
				next: "path_boss_lte"
            }
        ],
        fail: { m: 240, l: 20, a: 20, b: 30, r: "Without a network the building reverts to an earlier condition: notes in the corridors, people looking for one another, and an astonishing amount of conversation. No work gets done.", d: ["Without a network", "Ever since Egon hit the fibre people have been walking round the building looking for each other. Notes on the doors. Today I talked to three human beings I had only known as email addresses."] }
    },
    {
        id: "boss_db_corruption_1",
        title: "The Year-End Accounts Are Tomorrow",
        text: "The central finance database reports a checksum error when opened. The year-end accounts are tomorrow. Ms Elster is already on her way to you, you can hear it in the corridor.",
        timer: 12,
        opts: [
            {
                t: "Blame it on a Windows update",
                m: 15, l: 5, a: 15, b: 15,
                r: "Nobody can prove otherwise. You get away with it. The company loses money, and measurably so.",
                d: ["It was an update", "The finance database was broken, one day before the year-end accounts. I blamed a Windows update. Ms Elster nodded. Then she wrote down what time the update had been."]
            },
            {
                t: "Down an energy drink and work straight through",
                rem: "energy",
                m: 120, l: -10, a: 5, b: -20,
                r: "One can and a recovery run that aborts three times before it goes through. Then the checksum is right. Ms Elster gets the year-end accounts on time and never learns how close it was.",
                d: ["At the fourth attempt", "Sat at the finance database with a can, the year-end accounts are tomorrow. The recovery aborted three times. The fourth time the checksum was right, and Ms Elster was already in the doorway."]
            },
            {
                t: "Blindly overwrite with an old backup",
                m: 20, l: 0, a: 10, b: 10,
                r: "Ms Elster will simply have to key the missing days in again by hand. She will hate you for it.",
                d: ["By hand", "Put an old backup over the finance database. Four days are missing, and Ms Elster is keying them in again. You can hear it through the wall. She hits harder on the large amounts."]
            }
        ],
        fail: { rep: { "Frau Elster": -30, "Dr. Wichtig": -20 }, m: 60, l: 0, a: 30, b: 30, r: "You hesitate too long, and the database gives up altogether. The year-end accounts are tomorrow, and the auditors will ask questions to which there are no answers, only explanations.", d: ["The year-end accounts are tomorrow", "The finance database no longer exists, I thought about it for too long. Ms Elster took off her reading glasses and folded them. Then she unlocked the paper archive, for a long night."] }
    },
    {
        id: "boss_crypto_police_1",
        title: "Two Officers at Reception",
        text: "Two police officers are standing at Reception and they are in no hurry. A company IP address has been flagged for crypto mining. They ask where the server room is, and they ask only out of politeness.",
        timer: 10,
        opts: [
            {
                t: "Coldly hand over apprentice Kevin",
                rep: { "Kevin": -30 },
                m: 30, l: 0, a: -10, b: 10,
                r: "Kevin weeps. Your karma is pitch black, but the IT infrastructure stays standing.",
                d: ["Handed Kevin over", "Two officers asked about the crypto mining and I pointed at Kevin. He cried. The servers are still standing. So is his chair, with the jacket over it."]
            },
            {
                t: "Cooperate and open the doors",
                m: 180, l: 30, a: 25, b: 25,
                r: "They take three racks away, neatly packed and numbered. Afterwards the company is at a standstill, and nothing else is talked about in the corridor. The equipment comes back after eight months.",
                d: ["Three racks with numbers", "Unlocked the server room for the police, it was about crypto mining. They took three racks with them, neatly packed. You can see on the floor where they stood, it is still grey there."]
            },
            {
                t: "Run the USB wipe script on the mining PC",
                rem: "usb_stick",
                m: 10, l: 0, a: 15, b: 5,
                r: "Eleven seconds and the machine is clean. The officers look around, note down two serial numbers and withdraw again. Kevin stands beside it and only grasps that evening what has just happened.",
                d: ["Eleven seconds", "There were two officers at Reception because of the mining. I wiped Kevin's computer, eleven seconds, and you could already hear them on the stairs. They noted down two serial numbers. Kevin offered them coffee, in a steady voice."],
				next: "path_boss_wipe"
            }
        ],
        fail: { m: 240, l: 0, a: 40, b: 50, r: "The officers walk past you, pull the cables themselves and take away whatever they consider relevant. They are thorough, polite and finished in forty minutes.", d: ["Polite and thorough", "Two officers pulled our cables themselves, because of the crypto mining. Forty minutes. They coiled up each one separately, more neatly than I do. One of them asked what the box on the far left was for."] }
    },
    {
        id: "boss_phishing_ceo_1",
        title: "Track Your Parcel",
        text: "The boss has clicked on 'track your parcel'. Since then a script has been working its way through the intranet drive, deleting whatever it finds. You can watch the folders disappearing in Explorer.",
        timer: 8,
        opts: [
            {
                t: "Ring the CEO and shout at him",
                rep: { "Dr. Wichtig": -20 },
                m: 10, l: -10, a: 15, b: 5,
                r: "'PULL THE PLUG, YOU IDIOT!' you bellow. He actually does it. The data survives, your job wobbles.",
                d: ["Pull the plug, you idiot", "Dr Wichtig had clicked on 'track your parcel', and the folders were vanishing from the drive. I rang him and bellowed at him. He obeyed, at once. It has been very quiet on that line since."]
            },
            {
                t: "Run round in circles screaming",
                m: 45, l: 20, a: 25, b: 20,
                r: "You watch the script work its way through ten years. The folder names get older the further it gets, and on the last one there is a year that predates your time. Then the screen is empty.",
                d: ["Ran in circles", "A script ate its way through the drive, ten years of it, and I ran, in circles, on the spot. The last folder was named after a year in which I was still at school. The parcel, by the way, has not arrived."]
            },
            {
                t: "Kill the switch with the screwdriver",
                req: "screw",
                m: 10, l: 0, a: -5, b: 10,
                r: "You rip the power supply out of the switch. Everything offline, but the data is safe!",
                d: ["Power supply out of the switch", "The drive was deleting itself on account of one click by the boss. I ripped the power supply out of the switch, with a screwdriver. Everything stopped. I was still holding it when he rang to ask where his parcel was."]
            }
        ],
        fail: { rep: { "Dr. Wichtig": -10 }, m: 60, l: 0, a: 30, b: 40, r: "The drive is empty, and the backups carry the same script inside them. You are starting from nothing, with one folder that somebody happened to have privately on a stick.", d: ["One folder on a stick", "Dr Wichtig wanted to track a parcel, and now the drive is empty and so is the backup. We are starting again from one folder that Holger privately had on a stick. It is called 'Barbecue'."] }
    },
    {
        id: "boss_coffee_shortage_1",
        title: "No Coffee in the Building",
        text: "The supplier is on strike, and there is not a bean left in the entire building. The first of them are already standing in front of the empty machine pressing the buttons anyway. In an hour nobody here will be capable of conversation.",
        timer: 15,
        opts: [
            {
                t: "Barricade yourself in the server room",
                m: 60, l: 10, a: 15, b: 5,
                r: "You secure the door and wait until the withdrawal symptoms among your colleagues subside. For an hour you listen through the door as the building goes quieter, then louder. When you come out, nobody is pressing the machine any more. They are just sitting next to it.",
                d: ["Behind the door", "No coffee in the entire building, the supplier is on strike. I locked myself in the server room and waited an hour. First it went quiet and then loud. When I came out they were sitting on the floor next to the machine."]
            },
            {
                t: "Eat a doughnut to steady yourself",
                rem: "donut",
                m: 5, l: -5, a: -5, b: 0,
                r: "You fetch something sweet from the machine and watch the building decaffeinating. The mood holds for a while, after which the whole floor either whispers or bellows.",
                d: ["Whispering or bellowing", "Without coffee there are only two volumes, I know that now. I ate a doughnut and listened. Somebody was pressing the button on the machine, again and again, very tenderly."]
            },
            {
                t: "Brew up the emergency ration (instant) in the corridor",
                m: 30, l: 10, a: 15, b: -5,
                r: "It tastes of ashes, but the mob is pacified. You sacrifice yourself for the team.",
                d: ["Instant in the corridor", "The coffee had run out and I brewed the emergency ration in the corridor. It tastes of ashes. They queued up and held the cup with both hands, and one of them thanked me twice."]
            }
        ],
        fail: { m: 180, l: 30, a: 45, b: 15, r: "By the afternoon nobody is talking any more. Two people leave early, three pretend to be working, and you sit in front of a screen reading the same sentence four times.", d: ["The same sentence four times", "There was no coffee today. By the afternoon nobody was talking. I read one sentence, four times, and to this moment I do not know how it ends."] }
    },


	/* -------------------------------------------------------------------
	   Wave 2 (v5.1). Same shape as the existing thirty: at least one way
	   out through an item, one or two without that cost stats instead, and
	   a fail that is worse than every option (measured range: options -30
	   to +60 on a+c, fails 50 to 150). Duplicate check against the stock:
	   fire alarm, the TÜV inspector, the aquarium, ransomware, DDoS, the
	   frozen livestream and the coffee machine are taken.
	   ------------------------------------------------------------------- */
	{
		id: "boss_cert_expired",
		title: "The Certificate Has Expired",
		timer: 12,
		text: "For a minute now the customer shop has been showing a security warning, full-page, in red. The certificate expired overnight. There was a reminder for it in the calendar, entered eleven months ago, by somebody who no longer works here.",
		opts: [
			{ t: "Install the replacement certificate from the manual", req: "manual",
			  m: 10, l: -5, a: -5, b: -10,
			  r: "The emergency key is on page 61, added by hand. Four minutes later the shop is green again. That makes the manual worth more than any maintenance project for the second time.",
			  d: ["Page 61", "The shop was showing a red warning to every customer, the certificate had expired. The replacement key was in the manual on page 61, in pencil. Four minutes. I dusted the book afterwards."] },
			{ t: "Issue an emergency certificate with the admin account", req: "admin_pw",
			  m: 15, l: -5, a: 5, b: -5,
			  r: "You issue a certificate valid for thirty days. It is not pretty, but it is valid, and the warning disappears. In thirty days the same problem will come round again, and then it will be you who enters the reminder.",
			  d: ["Thirty days", "Issued the shop an emergency certificate, valid for thirty days. I put a reminder in the calendar. Under the last one was the name of somebody who no longer works here, and now mine is underneath it."] },
			{ t: "Take the shop offline until it is sorted", m: 20, l: 0, a: 15, b: 20,
			  r: "You take the shop off the network. No customer sees a warning any more, because no customer sees anything any more. Sales notice after eight minutes, and Markus rings three times before you can pick up.",
			  d: ["Eight minutes to Markus", "Took the shop off the network because of the expired certificate. Sales noticed after eight minutes. Markus rang three times, and by the third he was already standing next to me."] },
			{ t: "Let people click the warning away and send instructions", m: 10, l: 5, a: 20, b: 10,
			  r: "You write an all-staff email explaining how to click the warning away. With that you have taught one thousand two hundred customers to ignore security warnings. The shop is running again, and this victory tastes worse than any outage.",
			  d: ["Just click it away", "Explained to one thousand two hundred customers how to click away a security warning. With pictures. The shop is running. Eleven of them said thank you, and one asked whether it works with his bank too."] }
		],
		fail: {
			m: 25, l: 0, a: 40, b: 45,
			r: "The warning stands for three hours. In that time two hundred orders are abandoned, and two customers write friendly emails saying they have reported it to their own IT. Sales work out the lost revenue before the shop is back up.",
			d: ["Three hours of red", "For three hours the shop warned people, about us. Two hundred orders were abandoned. Two customers wrote in a very friendly way that they had reported us to their IT."]
		}
	},
	{
		id: "boss_broadcast_storm",
		title: "Both Ends in the Same Switch",
		timer: 10,
		text: "Every indicator in the rack is blinking at once, in the same rhythm, and the network is down. Somebody in the meeting room found a network cable and put both ends into the socket. Neatly, with a click, into both.",
		opts: [
			{ t: "Shut the port down through the admin account", req: "admin_pw",
			  m: 5, l: -5, a: -10, b: -5,
			  r: "One command, one port, quiet. The indicators settle within seconds, and in the meeting room nobody notices that anything has just happened. That is the job: it is only visible when it is missing.",
			  d: ["One port", "The entire network was down and everything in the rack was blinking in the same rhythm. Somebody had put both ends of a cable into the same socket. I shut down one port. In the meeting room they did not even look up."] },
			{ t: "Run to the meeting room and pull the cable", m: 15, l: -10, a: 5, b: 0,
			  r: "You run up two floors and pull the cable. Eight people are sitting in the room in a presentation, looking at you. One of them says: 'We thought that was how it was meant to be.' You say nothing and go back.",
			  d: ["We thought it was meant to be like that", "Ran up two floors because of a cable with both its ends in one socket. Eight people looked at me. 'We thought it was meant to be like that', said one. I took it with me."] },
			{ t: "Restart the whole switch", m: 10, l: 0, a: 20, b: 15,
			  r: "The restart brings quiet and takes half the floor with it. Four people lose unsaved work, one of them Ms Elster. The loop is gone, the cable is still plugged in.",
			  d: ["Four unsaved files", "The network was down, so I restarted the switch. Four people lost their work, and one of them is Ms Elster. The cable that caused it is still plugged in up in the meeting room, at both ends."] }
		],
		fail: {
			m: 20, l: 0, a: 50, b: 40,
			r: "The storm eats the network from the inside. After a quarter of an hour the first devices give up, then the telephone system. Who made the mistake nobody knows in the end, and in any case they are looking somewhere else.",
			d: ["The storm in the network", "One cable, plugged twice into the same socket, ate the network, and after a quarter of an hour the telephones as well. It was very pleasantly quiet. Then they came on foot."]
		}
	},
	{
		id: "boss_recall",
		title: "The Recall Concerns You",
		timer: 15,
		text: "A warning notice from the manufacturer: one series of power supplies may overheat, immediate withdrawal from service recommended. You check the serial numbers. Four units are affected, and all four are running here, in service, and have been for two years.",
		opts: [
			{ t: "Shut the four units down in a controlled way", m: 30, l: -10, a: 10, b: -10,
			  r: "You shut them down one at a time, with warning and in the order that hurts least. It costs half the afternoon and nobody an outage. The replacement parts arrive in two weeks.",
			  d: ["One at a time, with notice", "The manufacturer warns against four power supplies, and all four were ours. I shut them down one after the other, each with an email in advance. Nobody noticed. Somebody replied that I should write fewer emails."] },
			{ t: "Check the power supplies with the screwdriver", req: "screw",
			  m: 20, l: -10, a: 0, b: -5,
			  r: "You open all four. On three of them everything is unremarkable; on the fourth a capacitor is visibly bulging upwards. That unit comes off the network at once, the others carry on. A screwdriver has just bought two weeks.",
			  d: ["The fourth power supply", "Unscrewed four power supplies because of a warning from the manufacturer. Three were fine. In the fourth a capacitor was sitting there like a little hat. It is on my desk now, at a distance."] },
			{ t: "Pass the notice to the boss and wait", m: 5, l: 10, a: 15, b: 20,
			  r: "The boss reads the notice, asks whether it is urgent, and you say it is a recommendation. That settles it. Four units carry on running, and from now on you know that they are running.",
			  d: ["A recommendation", "The manufacturer recommends switching off four of our units. Was that urgent, asked Dr Wichtig. It was a recommendation, I said. They are running, and I walk past them more often now and sniff."] }
		],
		fail: {
			m: 25, l: 0, a: 45, b: 50,
			r: "Two days later there is a smell in the server room, and this time it is not one capacitor but two. The manufacturer points to the warning notice, and so does the insurer. The file records the date on which it reached you.",
			d: ["Two capacitors", "There was a smell in the server room, from the power supplies the manufacturer had warned us about. The insurance people asked for the date of the warning. It is at the top right of the page, easy to read."]
		}
	},
	{
		id: "boss_generator_test",
		char: "Egon",
		title: "The Annual Standby Power Test",
		timer: 12,
		text: "Egon has started the annual test of the standby generator, as he does every year, with a clipboard. The generator starts up. What does not happen: the changeover back to mains power. According to the sticker the diesel lasts forty-two minutes.",
		opts: [
			{ t: "Throw the changeover at the distribution board by hand", req: "screw",
			  m: 15, l: -10, a: 0, b: -10,
			  r: "Two screws, one lever, one clunk. The installation takes mains power again and the generator runs down. Egon watches you do it, says nothing and writes on his clipboard: passed.",
			  d: ["Passed", "The standby power test would not switch back to mains. Two screws, one lever, one clunk. Egon watched and wrote on his clipboard. I was allowed to sign, next to him."] },
			{ t: "Let Egon hit the emergency stop", m: 10, l: 5, a: 10, b: 5,
			  r: "Egon hits the emergency stop, and the building is completely dark for eleven seconds. Afterwards everything comes back except three machines in Accounts, which never entirely forgive that day.",
			  d: ["Eleven seconds of dark", "Egon hit the emergency stop during the generator test, I had nodded. Eleven seconds without light, in the whole building. Then everything came back except three computers in Accounts. You could hear my name from there."] },
			{ t: "Wait out the forty-two minutes and document it", m: 45, l: -5, a: 5, b: -5,
			  r: "You sit beside it for forty-two minutes writing down when what happens. The generator runs dry, the installation switches back of its own accord, and you have the first complete test record this building has ever seen.",
			  d: ["Forty-two minutes", "Sat next to Egon's generator and wrote things down until the diesel had run out. Forty-two minutes, as it says on the sticker. It is the first complete record. Egon has laminated it."] }
		],
		fail: {
			m: 30, l: 0, a: 45, b: 40,
			r: "The diesel runs out after forty-two minutes, and the changeover still does not take hold. What happens next happens to every device at once and without warning. Egon stands beside it and says: 'That is why you test it.'",
			d: ["That is why you test it", "The standby power ran during the test until the diesel was gone, and then nothing ran, in the whole building. 'That is why you test it', said Egon in the dark. I could hear him writing it down."]
		}
	},

	{
		id: "boss_frost",
		title: "Cooled Too Well",
		timer: 12,
		text: "Since the repair, the air conditioning has remembered something it was not supposed to remember. The server room is at two degrees, frost is forming in the cold aisles, and there is a trail of condensation on the floor leading to the rack.",
		opts: [
			{ t: "Unscrew the control panel and reset the controller", req: "screw",
			  m: 10, l: -5, a: -5, b: -10,
			  r: "Four screws, one menu, eighteen degrees, as it should be. Within an hour the frost is gone. Only the trail of water remains, and tomorrow morning it will strike somebody who does not know where it came from.",
			  d: ["Four screws, one menu", "Two degrees in the server room, and there was frost on the racks. I unscrewed the controller and set it to eighteen. Somebody had drawn a face in the frost beforehand, and that was the last bit to thaw."] },
			{ t: "Divert the condensation with duct tape", req: "tape",
			  m: 15, l: -10, a: 5, b: 0,
			  r: "You tape up a channel that carries the water past the rack and into a bucket. It looks like a makeshift solution because it is one, and it holds four weeks longer than intended.",
			  d: ["A gutter made of tape", "The server room was thawing and the water was heading for the rack. I taped it a gutter, out of duct tape, right into the bucket. With a gradient. Kevin put a paper boat in it."] },
			{ t: "Switch the system off completely", m: 5, l: 0, a: 15, b: 20,
			  r: "Off is off. The frost thaws, the water runs, and from midday the temperature climbs in the direction that has worried you for two years. You have swapped one problem for another.",
			  d: ["Off is off", "The air conditioning had taken the server room down to two degrees, and I switched it off. By midday the frost had gone. In the afternoon I took off my jacket and then my jumper."] },
			{ t: "Fetch Egon and throttle the system by hand", m: 25, l: -5, a: 0, b: 5,
			  rep: { "Egon": 5 },
			  r: "Egon arrives with a key that does not exist according to the plans and turns a valve back a quarter turn. 'It thinks better of it,' he says. Twenty minutes later the room is at seventeen degrees.",
			  d: ["A quarter turn", "The server room was too cold, two degrees, and Egon came with a key that according to the plans does not exist. A quarter turn. 'It thinks better of it', he said, and we waited until it had."] }
		],
		fail: {
			m: 25, l: 0, a: 40, b: 45,
			r: "The condensation finds its way into the rack, the way water always does. Two power supplies give up one after the other, the third holds until evening. Afterwards the room is warm, very warm, and the air conditioning has stopped for good.",
			d: ["First cold, then warm", "The server room was iced up, and then the meltwater ran into the rack. Two power supplies went, one after the other, and the third held until the evening. Now it is twenty-nine degrees in there, and my scarf is still hanging on the door."]
		}
	},
	{
		id: "boss_delivery_block",
		title: "The Delivery in the Escape Route",
		timer: 15,
		text: "Twenty-two boxes from a delivery nobody appears to have ordered are stacked outside the server room. They are standing in the escape route, across its full width. The workplace safety board is inspecting the building today, and it started on the ground floor.",
		opts: [
			{ t: "Stack them with the sack-truck trick and the cable ties", req: "zip_ties",
			  m: 20, l: -10, a: 0, b: -10,
			  r: "You bind the boxes into four stable towers against the wall, out of the walkway, labelled. When the inspection comes it sees a delivery waiting for collection, and writes nothing down.",
			  d: ["Four towers", "Twenty-two boxes in the escape route, and the safety inspection was in the building. I bound them into four towers with cable ties and labelled them. The inspector tapped one of them. It did not move."] },
			{ t: "Shove the lot into the server room", m: 15, l: -5, a: 10, b: 0,
			  r: "The escape route is clear, the server room no longer passable. The inspection sees the corridor and is satisfied. Four weeks later you are still standing among boxes whenever you need to get to Rack 4.",
			  d: ["Boxes in the server room", "Pushed twenty-two boxes into the server room because of the inspection. The corridor was clear. I can only get to rack four sideways now, having breathed out."] },
			{ t: "Steer the inspection past the floor", m: 25, l: 0, a: 15, b: 15,
			  r: "You lead the group up the stairwell in the East Wing and talk a great deal as you go. It works. On the way back one of the inspectors asks in passing what is on the floor you skipped.",
			  d: ["By way of the East Wing", "Took the safety inspection up the stairs in the East Wing, past the boxes, and talked, about the banisters among other things. At the end one of the inspectors asked what was on the floor in between. Offices, I said."] },
			{ t: "Track down the sender and have them collected", m: 30, l: -10, a: 5, b: -5,
			  r: "Two phone calls, one delivery note, one department that knows nothing about it. The boxes belong to Marketing and are collected within the hour. Chantal says she was 'storing them temporarily', and means it entirely without irony.",
			  d: ["Temporarily stored", "Twenty-two boxes were standing in the escape route and belonged to nobody. Two phone calls, and then they belonged to Marketing. Chantal had 'temporarily stored' them. One contained nine hundred biros with the old logo."] }
		],
		fail: {
			m: 20, l: 0, a: 40, b: 50,
			r: "The inspection finds the boxes in front of the fire door and measures: ninety centimetres of remaining width against a required one hundred and twenty. There is a deadline, a report and an appointment for a follow-up check. All three land with you.",
			d: ["Ninety centimetres", "The inspection measured our escape route, with a folding rule, in between the boxes. Ninety. It has to be a hundred and twenty. I have a deadline, a report and an appointment, and the boxes still belong to nobody."]
		}
	},

	{
		id: "boss_selbstlernend",
		title: "The Update Comes Back",
		timer: 12,
		text: "You rolled the faulty update back this morning, cleanly and with documentation. Now the administration software reports that it is distributing it again. The installation is already running on forty machines, and the list grows longer while you watch.",
		opts: [
			{ t: "Look up in the manual how to stop the distribution service", req: "manual",
			  m: 10, l: -5, a: 0, b: -10,
			  next: "path_boss_update_gestoppt",
			  r: "On page 88 there is the service name, corrected by hand. You stop it mid-run. Forty machines have the update, two hundred do not. Why it distributed it again at all appears in no log — and that is exactly what will not let you rest.",
			  d: ["Page 88", "The update I had rolled back distributed itself again. The name of the service was on page 88, and I stopped it. Forty machines have it. Who set it off is not recorded anywhere, I looked twice."] },
			{ t: "Pull the network cable on the distribution server", m: 5, l: -5, a: 10, b: 5,
			  next: "path_boss_update_gestoppt",
			  r: "You pull the cable, and the distribution ends in the middle of a transfer. Three machines are left in a state that does not appear in the manual. But the rest are safe, and that was the question.",
			  d: ["In the middle of a transfer", "An update that had been rolled back returned all by itself. I pulled the cable on the distribution server. Three machines are now in a state the manual does not know. One of them only shows a clock, and it is right."] },
			{ t: "Let it run through and roll it back again afterwards", m: 40, l: -10, a: 20, b: 10,
			  r: "You let it run and roll everything back afterwards, two hundred and forty machines, in batches. The state afterwards is the same as it was this morning, only you are years older.",
			  d: ["Two hundred and forty machines", "The broken update distributed itself again, and I let it finish and then rolled everything back, two hundred and forty times. It is all as it was first thing this morning. Only it is dark outside."] }
		],
		fail: {
			m: 30, l: 0, a: 45, b: 45,
			r: "The update reaches all two hundred and forty machines. The next morning nobody can log in, because that is exactly where the fault sits. The boss asks why it was rolled back if it came back anyway.",
			d: ["It came back", "The update I had rolled back is on every machine, by itself. Dr Wichtig asked why I had rolled it back if it was going to return anyway. I thought about that question for a while."]
		}
	},
	{
		id: "boss_falsche_nummer",
		title: "The Number Was Right",
		timer: 10,
		text: "On the telephone is a woman who has your extension and knows your name. She says she is ringing from head office, there has been an incident, and she needs remote access immediately. Everything fits: the tone, the terminology, the number on the display. Only there is no head office.",
		opts: [
			{ t: "Look the number up in the secret list", req: "secret_list",
			  m: 10, l: -5, a: -5, b: -10,
			  next: "path_boss_anruf_geprueft",
			  r: "This extension is not on the list, but a very similar one is, differing by a single digit. You hang up politely. That afternoon the same woman rings twice more, to other people in the building.",
			  d: ["One digit out", "A woman from head office needed remote access immediately. I looked the number up in the list, and it was right except for one digit. I hung up. Later I heard the phone ringing in the next room, and then another one."] },
			{ t: "Ask about something only a colleague could know", m: 10, l: 0, a: 5, b: -5,
			  next: "path_boss_anruf_geprueft",
			  r: "You ask who orders the coffee on the third floor. Two seconds of silence, then an answer that sounds plausible and is wrong. You say you will call back, and the line ends before you have finished speaking.",
			  d: ["Who orders the coffee on the third floor?", "A caller knew my name and wanted remote access. I asked about the coffee on the third floor. Two seconds of silence. 'Ms Schneider', she said. There is no Ms Schneider, and then there was no line either."] },
			{ t: "Give her the access, she sounds genuine", m: 5, l: 5, a: 25, b: 30,
			  r: "You give her the access. She thanks you, works for eleven minutes and says a friendly goodbye. What happened in those eleven minutes is in the logs, but only once somebody points it out to you.",
			  d: ["Eleven minutes of remote access", "Gave the access to a very friendly lady from head office. She worked for eleven minutes. The mouse pointer moved calmly and with no detours, she knew her way about. I wished her a nice day."] },
			{ t: "Hang up without saying anything", m: 5, l: 0, a: 10, b: 5,
			  r: "You hang up without a word. If it was genuine after all, somebody will be in touch. Nobody is in touch, and you still do not know whether that is the confirmation or merely silence.",
			  d: ["Hung up", "A woman wanted remote access, supposedly from head office. I hung up without a word. It has not rung since. I look at the phone, and it looks the way it always does."] }
		],
		fail: {
			m: 20, l: 0, a: 45, b: 50,
			r: "You say nothing, and she takes the silence for consent: 'I see the session is running.' It is not running, but at some point she finds a way in. On Friday the question stands in the room of who set the access up.",
			d: ["I can see the session is running", "There was a woman on the phone who wanted access, and nothing occurred to me. 'I can see the session is running', she said. I had not pressed anything. Later there was a login in the records, under my name."]
		}
	},
];
