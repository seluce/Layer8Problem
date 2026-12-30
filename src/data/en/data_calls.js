// i18n-status: translated
// All 172 events are English (five blocks, 7th to 11th session). Two strings
// are deliberately identical to the German tree: "Luigi's Pizza" (company
// name, GLOSSAR §3) and "HR (Sabine)" (abbreviation plus first name).
export const calls = [

	{
		id: "call_meyer_1",
		title: "Frau Meyer (Accounts)",
		startNode: "root",
		nodes: {
			root: {
				text: "'Mr Miller! My screen is black! I did NOTHING! The accounts have to go out in 10 minutes!'\n\nShe sounds panicked. You can hear frantic clicking.",
				opts: [
					{ t: "'Is the PC switched on?'", next: "ask_on" },
					{ t: "'Have a look at the cable.'", next: "check_cable" }
				]
			},
			ask_on: {
				text: "'Of course it is on! I am not stupid! ... Oh, the plug was out. Goodbye.' *Click*",
				opts: [
					{ t: "Sigh.", next: "res_solved" }
				]
			},
			check_cable: {
				text: "'One moment, I will crawl under the desk... OW! My back! ... Oh dear, now there is a smell of burning.'",
				opts: [
					{ t: "What have you done?!", next: "res_fire" }
				]
			}
		},
		results: {
			res_solved: { txt: "The plug was out, the ticket is closed, an apology never came. The accounts go out on time, and nobody in Accounts will ever learn how close it was.", d: ["The plug", "Ms Meyer's screen was black, ten minutes before the accounts had to go out. She had done NOTHING. The plug was lying next to the socket. She hung up before I could say 'my pleasure'."], m: 5, l: 0, a: 5, b: 0 },
			res_fire: {
				txt: "She tipped coffee into the power strip. Power cut in Accounts.",
				d: ["A smell of burning", "Sent Ms Meyer under the desk to check the cable, and on the way she tipped her coffee into the power strip. Now Accounts is dark. Down the phone you could still hear somebody asking for a candle."],
				m: 20, l: 5, a: -5, b: 15,
				next: "meyer_blackout" 
			}
		}
	},
	{
		id: "call_meyer_2",
		char: "Egon",
		reqStory: "meyer_blackout",
		title: "Egon the Caretaker",
		startNode: "root",
		nodes: {
			root: {
				text: "'Here, why is Ms Meyer ringing me to say YOU set her PC on fire?'\n\nEgon is annoyed. He hates electrics.",
				opts: [
					{ t: "It was her own doing!", next: "truth" },
					{ t: "I'll take the blame.", next: "lie" }
				]
			}
		},
		results: {
			truth: { txt: "Egon grunts once, then: 'Knew it. Coffee.' You can already hear him in the stairwell, toolbox in hand and a speech about liquids at the workplace on his lips. Ms Meyer is going to hear all of it.", d: ["Knew it. Coffee", "Ms Meyer told Egon that I set her PC on fire. It was her coffee, I said. He went up with his toolbox and told her a thing or two about liquids. On the second floor you could have taken notes."], rep: { "Egon": 5 }, m: 5, l: 5, a: -5, b: 0 },
			lie: { txt: "You take the blame. Egon has you down as an electrical vandal from now on, and an hour later there is a box of chocolates on your desk with no card. Ms Meyer knows what she has in you. Unfortunately, so does Egon.", d: ["Chocolates without a card", "Took the blame for Ms Meyer's fire when Egon rang. He has me in a notebook now, under 'electrics'. An hour later there was a box of chocolates on my desk, without a card. The ones with nuts were missing."], rep: { "Egon": -5 }, m: 10, l: 0, a: -10, b: 10, loot: "donut" }
		}
	},
	{
		id: "call_kevin",
		char: "Kevin",
		title: "Kevin (Apprentice)",
		text: "Heyyy? I think I deleted the internet. I wanted to install Fortnite so I dragged the 'System32' folder into the recycle bin to make some room. Now the screen's blue and shouting at me.",
		opts: [
			{
				t: "Shout at him: 'ARE YOU INSANE?!'",
				rep: { "Kevin": -5 },
				m: 15, l: 0, a: -20, b: 20,
				r: "You bellow into the phone loud enough for the next office to hear. Kevin cries quietly at the other end. That did help. Not the PC, but you.",
				d: ["System32", "Kevin dragged the System32 folder into the recycle bin because Fortnite would not fit any more. I shouted at him. Next door somebody closed a door. He cried, and the screen stayed blue."]
			},
			{
				t: "'Format it! Learn from it!'",
				rep: { "Kevin": -2 },
				m: 30, l: 10, a: 0, b: 5,
				next: "path_kevin_formatiert",
				r: "You make him rebuild the whole thing himself. It keeps him busy all day and he will hopefully learn that you leave system folders alone.",
				d: ["Learn from it", "Kevin deleted Windows to make room for Fortnite. Now he is rebuilding the computer himself. Every twenty minutes he rings and reads me what it says on the screen."]
			},
			{
				t: "Go over and painstakingly rescue it all",
				rep: { "Kevin": 10 },
				m: 90, l: -30, a: 10, b: -10,
				next: "path_kevin_gerettet",
				r: "You sit at his PC for 1.5 hours restoring data. Time out of your life that nobody gives back. At the end Kevin asks: 'Can I install Minecraft now?'",
				d: ["An hour and a half at Kevin's", "Spent half the morning rescuing Kevin's computer, he had thrown System32 away. To make room. When it was all running again, he asked whether he could install Minecraft now."]
			}
		]
	},
	{
		id: "call_ceo",
		char: "Dr. Wichtig",
		title: "Dr. Wichtig the CEO",
		text: "Miller! I am at the airport. My iPad is not working! I press the button and nothing happens! FIX IT REMOTELY! RIGHT NOW! I am losing millions out here!",
		opts: [
			{ t: "'Solar winds are interfering with the line.'", m: 5, l: 30, a: 0, b: 25, rep: { "Dr. Wichtig": 5 }, next: "path_ceo_sonnenwind", r: "He believes it instantly. 'Bloody technology!' He goes and buys a newspaper. Risk: high, but it worked.", d: ["Solar winds", "Dr Wichtig rang from the airport, his iPad was not working. Solar winds, I said. He swore and bought himself a newspaper. I looked it up, they do exist, only there were none at the time."] },
			{ t: "Squeeze the stress ball", req: "stressball", rep: { "Dr. Wichtig": 2 }, m: 60, l: -10, a: -10, b: -10, r: "You stay calm while he shouts. For an hour you knead and say 'yes' in the right places, until he looks at the battery icon by himself. It was only the battery.", d: ["An hour on the phone", "Dr Wichtig shouted at me from the airport for an hour because his iPad was dead. I had the stress ball and said 'yes'. Then he looked at the little battery himself. The ball has a dent in it now that will not come out."] },
			{ t: "Is the battery flat?", m: 60, l: -10, a: 30, b: -10, rep: { "Dr. Wichtig": -5 }, r: "It was the battery. He has no cable with him and blames you. He shouts at you for 10 minutes about why you could not read his mind.", d: ["The battery", "Dr Wichtig's iPad died at the airport, and I asked whether the battery was flat. It was flat. Why had I not told him that yesterday, he wanted to know. For ten minutes, while they were calling his flight in the background."] }
		]
	},
	{
		id: "call_markus",
		char: "Markus",
		title: "Markus the Head of Sales",
		text: "I CANNOT PRINT MY EMAILS! IF I DO NOT HAVE THAT QUOTE ON PAPER IN 5 MINUTES IT WILL COST THE COMPANY A MILLION EUROS! COME UP HERE!",
		opts: [
			{ t: "Fix it with duct tape", req: "tape", rep: { "Markus": 5 }, m: 15, l: -5, a: -5, b: -5, r: "You have taped the paper tray back into place. It holds... for now. Markus grunts, satisfied.", d: ["Duct tape on the printer", "Markus needed a quote on paper within five minutes, a million was at stake. The paper tray would not hold. Now it holds, with three strips of tape. He grunted, which from him is a lot."] },
			{ t: "Is there any paper in the printer?", rep: { "Markus": -3 }, m: 10, l: -5, a: 20, b: -5, r: "No, there was none. He does not apologise, of course. He says: 'That is your job!'", d: ["No paper", "The printer that was going to cost Markus a million had no paper. I put some in. That was my job, he said. The packet was lying under his elbow."] },
			{ t: "Send the PDF by email", rep: { "Markus": -5 }, next: "path_markus_papier", m: 5, l: 10, a: 0, b: 5, r: "He does not understand how that works. 'I want paper!!' You hang up, irritated.", d: ["I want paper", "Markus could not get his quote printed, and I wanted to show him how to send it as a PDF. 'I WANT PAPER!' I hung up. After that you could hear him without a phone, through two doors."] }
		]
	},
	{
		id: "call_sekretary_1",
		char: "Gabi",
		title: "The Receptionist",
		text: "Gabi on Reception bellows into the phone: 'The printer is making a noise like a dying coffee grinder! I have not had a coffee since this morning and now this! Do something, or the thing is going out of the window!'",
		opts: [
			{ t: "Give her a lecture", next: "call_sekretary_rage", rep: { "Gabi": -10 }, r: "You explain the difference between the laser drum and the fuser unit. Her eyebrow twitches dangerously.", d: ["Laser drum and fuser unit", "Gabi's printer sounded like a coffee grinder, and I explained to her what a fuser unit is. She had not had a coffee yet. At 'laser drum' her eyebrow twitched. I went on talking all the same."], m: 10, l: -5, a: 10, b: 0 },
			{ t: "Offer her a doughnut", rem: "donut", rep: { "Gabi": 10 }, r: "You sacrifice your emergency doughnut. Gabi bites in, her blood sugar rises, her rage drops. The printer is still broken. She is ignoring it now.", d: ["The emergency doughnut", "Gabi wanted to throw the printer out of the window, and I gave her my doughnut, the one for emergencies. She ate it and looked at the printer almost kindly. It is still broken. It just has some peace now."], m: 10, l: 10, a: -20, b: 5 },
			{ t: "Unscrew it", req: "screw", next: "call_sekretary_cable", rep: { "Gabi": 5 }, r: "You open the service hatch. A paperclip and three gummy bears are blocking the roller. You fish them out. 'There you go, working again!' ... Or so you think.", d: ["Three gummy bears", "In Gabi's printer there were a paperclip and three gummy bears, two red and one green. I took everything out. 'Working again', I said. It was already flashing by then."], m: 15, l: -5, a: 0, b: 0 }
		]
	},
	{
		id: "call_sekretary_2a",
		char: "Gabi",
		title: "Printer: Error 404",
		reqStory: "call_sekretary_cable",
		text: "The mechanism runs, but the display flashes red: 'OFFLINE'. You look behind the machine. The network socket is empty. Beside it lies a note from Chantal: 'Borrowed the cable for my Insta ring light electricity, kisses!'",
		opts: [
			{ t: "Improvise a Wi-Fi aerial", req: "tape", rep: { "Gabi": -5 }, r: "You try to build an aerial out of a paperclip and duct tape. Gabi asks whether you are quite right in the head. It does not work, obviously.", d: ["An aerial made of a paperclip", "Gabi's printer was offline because Chantal had taken the cable for her ring light. I built an aerial out of a clip and tape. It looked like a coat hanger. Gabi asked whether I was quite right in the head, and the printer had nothing to say about it."], m: 20, l: 0, a: 15, b: 5 },
			{ t: "Run a new cable", req: "cable", rep: { "Gabi": 5, "Chantal": 5 }, r: "Done. Cable in. Green LED. The printer immediately spits out 50 pages of 'Important Files'. Gabi looks at you like a demigod.", d: ["Fifty pages", "Chantal had taken Gabi's network cable for her ring light, with a note and kisses. New cable in, green light, and out came fifty pages at once. Gabi hugged them. They were still warm."], m: 2, l: -5, a: -10, b: -5 },
			{ t: "Go and find Chantal", rep: { "Chantal": -10, "Gabi": -5 }, r: "You run through the building, find Chantal, argue about the cable, come back. Gabi has pulled the plug in the meantime. 'It is off now. That works too.'", d: ["It is off now", "Ran through the entire building because Chantal needed the cable from Gabi's printer for her ring light. We both pulled at it. When I got back, Gabi had unplugged the thing. 'It is off now. That works too.'"], m: 30, l: -10, a: 20, b: 10 }
		]
	},
	{
		id: "call_sekretary_2b",
		char: "Gabi",
		title: "Gabi Sees Red (and Black)",
		reqStory: "call_sekretary_rage",
		text: "Gabi has had enough of your lecture. 'Let me show you what is broken!' She rips out the toner cartridge and shakes it wildly. A black cloud of dust explodes into the room. You look like a chimney sweep.",
		opts: [
			{ t: "Help clean it up", rep: { "Gabi": 10 }, r: "You try to wipe the toner away. It only smears further. After an hour you both look like coal miners. It does bond people.", d: ["Like two coal miners", "Gabi shook the toner cartridge, and we cleaned for an hour. With every cloth there was more of it. Washing our hands we stood side by side, the water was black, and she started singing."], m: 60, l: -20, a: -5, b: 0 },
			{ t: "Explain that toner is toxic", rep: { "Gabi": -15 }, r: "Gabi starts to cry. Then to scream. Security escorts you out.", d: ["Escorted out", "After Gabi had dusted herself and me with toner, I told her that the stuff is toxic. She cried and then she screamed. Security escorted me out, very politely, they just did not want to touch me."], m: 10, l: 0, a: 50, b: 20 },
			{ t: "Flee, coughing", rep: { "Gabi": -10 }, r: "You flee, coughing. Gabi throws the empty toner after you. You leave black footprints all down the corridor.", d: ["Black footprints", "Gabi spread the toner all over the office, and I left, coughing. The empty cartridge came after me. You can now see in the corridor where I walked, as far as the gents and back."], m: 5, l: 0, a: 20, b: 10 }
		]
	},
		{
			id: "call_egon",
			char: "Egon",
			title: "Egon the Caretaker",
			text: "There's water dripping from the ceiling in the server room. It's neon green. Shall I put buckets under it or is that coolant off the aliens?",
			opts: [
				{ t: "Never mind, let it drip", m: 5, l: 30, a: 0, b: 40, rep: { "Egon": -5 }, next: "path_egon_switch", r: "A switch has shorted out. The internet on Floor 3 is gone. Oops.", d: ["Neon green", "Something neon green was dripping from the ceiling of the server room, and I told Egon to leave it. After that the internet on the third floor was gone. A switch. It was green on the inside too."] },
				{ t: "Run down there right now!", m: 45, l: -20, a: 20, b: -15, rep: { "Egon": 5 }, r: "You run to the server room, pull the wet ceiling tile and follow the green trail one floor up. It was energy drink from the floor above. An apprentice spilled some. Servers saved, carpet not.", d: ["Energy drink", "Egon rang, something green was dripping from the server room ceiling. I followed the trail one floor up, as far as a can lying on its side and an apprentice standing next to it. The carpet up there glows a little."] }
			]
		},
		{
		id: "call_vip_1",
		title: "Unknown Number",
		startNode: "root",
		nodes: {
			root: {
				text: "A hoarse voice bellows into the phone: 'MILLER?! Where are my licences?! I am losing millions a second here!'\n\nThe man sounds apoplectic.",
				opts: [
					{ t: "Hang up in a panic", next: "hangup" },
					{ t: "Ask calmly: 'Who is this?'", next: "ask_who" }
				]
			},
			hangup: {
				text: "You press the red receiver, right into the middle of his roaring. Afterwards it is very quiet; only your pulse is still loud. It feels excellent. It will have consequences.",
				opts: [
					{ t: "Breathe out.", next: "res_hangup" }
				]
			},
			ask_who: {
				text: "'I AM THE CEO OF GLOBAL-MEGA-CORP! And I will destroy you!'",
				opts: [
					{ t: "Apologise & grovel", next: "res_sorry" }
				]
			}
		},
		results: {
			res_hangup: {
				txt: "You hung up on him, mid-sentence. That was brave... or it was stupid.",
				d: ["Hung up", "A man shouted at me that he was losing millions a second, over his licences. I do not know who it was. I hung up in the middle of his sentence and then watched the phone for a while to see whether it would move."],
				m: 2, l: 0, a: 5, b: 0,
				next: "vip_angry"
			},
			res_sorry: {
				txt: "You climb down all the way. He calms down a little. He is placated; you are not.",
				d: ["The CEO of Global-Mega-Corp", "It was the head of Global-Mega-Corp on the phone, and he wanted to destroy me, over licences. I apologised, several times, including for things he had not even mentioned. He calmed down. The back of my shirt was wet."],
				m: 15, l: -5, a: -10, b: -5
			}
		}
	},
	{
		id: "call_vip_2",
		reqStory: "vip_angry", 
		title: "UNKNOWN (Again)",
		startNode: "root",
		nodes: {
			root: {
				text: "The phone rings aggressively. You know exactly who this is...\n\n'Did you... DID YOU JUST HANG UP ON ME?!'",
				opts: [
					{ t: "'Tunnel! No signal!'", next: "lie_tunnel" },
					{ t: "'You were shouting.'", next: "truth" }
				]
			},
			lie_tunnel: {
				text: "He buys it. 'Ah. Fine. Then fix it! NOW!'",
				opts: [
					{ t: "Yes, sir!", next: "res_tunnel" }
				]
			},
			truth: {
				text: "Silence. Then a laugh. 'You have balls, Miller. I like that. But fix it anyway.'",
				opts: [
					{ t: "Thank you...", next: "res_respect" }
				]
			}
		},
		results: {
			res_tunnel: { txt: "He swallowed the tunnel excuse, but his tone was a floor sharper than last time. From now on you are working against a countdown only he knows.", d: ["No signal", "The man I hung up on {since} rang again. A tunnel, I said, no signal. He believed it, on a landline. He wants his licences at once, and he is counting out loud."], m: 10, l: 0, a: 10, b: 0 },
			res_respect: { txt: "A screamer who rewards backtalk: you get that once in a working life. You note down the date and the time. Sadly there is nobody to witness it.", d: ["You have balls, Miller", "The shouting gentleman with the licences was on again and asked whether I had hung up on him {since}. You were shouting, I said. He laughed. I wrote down the date and the time, since there was nobody else there."], m: 20, l: 5, a: -10, b: -10 }
		}
	},
		{
			id: "call_chantal",
			char: "Chantal",
			title: "Chantal (Marketing)",
			text: "Why is Zalando blocked? I need to... do research! For trends! Open it up, or I'll tell the boss you watch porn at work!",
			opts: [
				{
					t: "Panic & unblock it immediately",
					rep: { "Chantal": 10, "Dr. Wichtig": -2 },
					m: 10, l: 15, a: 10, b: 20,
					next: "path_chantal_offen",
					r: "You are afraid of the rumour and give her access. She is shopping for shoes now. Your peace and quiet is bought, and the firewall stands open like a barn door.",
					d: ["Zalando is open", "Chantal threatened to tell the boss something about me that is not true unless I opened up Zalando for her. I opened it. She is researching boots. A few other things opened along with it, I preferred not to count."]
				},
				{
					t: "Doggedly quote the IT policy",
					rep: { "Chantal": -10, "Dr. Wichtig": 2 },
					m: 30, l: -5, a: 20, b: 0,
					r: "You spend 30 minutes arguing about compliance. She calls you a 'killjoy' and angrily slams the receiver down. Zalando stays blocked. A moral victory.",
					d: ["Killjoy", "Spent half an hour on the IT policy with Chantal because she has to do 'research' on Zalando. I read to her from it, with paragraph numbers. 'Killjoy', she said. At paragraph nine she hung up."]
				},
				{
					t: "'I'll just say: your expenses claim...'",
					req: "secret_list",
					rep: { "Chantal": -10 },
					m: 5, l: 0, a: -10, b: -10,
					next: "path_chantal_schach",
					r: "You mention her faked figures from the secret file, perfectly calmly. She goes chalk white, stammers an apology and hangs up at once. Checkmate.",
					d: ["Her expenses claim", "Chantal wanted Zalando unblocked and threatened me. I mentioned her expenses claim, only the words. After that the line was so quiet that I could hear her air conditioning."]
				}
			]
		},
		{
			id: "call_sec",
			title: "IT Security (Auto-Alert)",
			text: "WARNING: Somebody in Accounts is trying to download 'Beer_Brewing_Simulator_Crack.exe'. The virus scanner is flashing red in a panic.",
			opts: [
				{
					t: "Block it and report the user",
					m: 15, l: -5, a: 0, b: -10,
					r: "The user rings straight back, furious: 'I need that for the... er... accounts!' You hold firm. Security before thirst.",
					d: ["Beer_Brewing_Simulator_Crack.exe", "Somebody in Accounts wanted to download a beer brewing simulator, cracked. I blocked it. He needed it for the accounts, he said on the phone, and then neither of us could say anything for a moment."]
				},
				{
					t: "Wave it through as team building",
					m: 5, l: 10, a: -5, b: 20,
					r: "You add an exception to the filter. The accountant is delighted. There is now a hole in the network wide enough to drive a lorry through - but hey, maybe he will stand you a virtual beer.",
					d: ["An exception in the filter", "The virus scanner was red because Accounts wanted to download a beer brewing simulator. I added an exception, reason: team building. Every so often I now hear somebody through the wall saying 'Cheers'."]
				}
			]
		},
		{
			id: "call_kevin2",
			char: "Kevin",
			title: "Kevin (Again)",
			text: "Hey, I broke the internet. I need the admin password to restart the driver. The boss'll kill me otherwise!",
			opts: [
				{ t: "Type the password in", req: "admin_pw", rep: { "Kevin": 10 }, m: 5, l: 20, a: 0, b: 0, r: "You log in remotely, bang, done. Kevin gazes at you in pure adoration.", d: ["The password, once", "Kevin had broken the internet and needed the admin password. I typed it in myself, remotely, so that he would not see it. How did I know all this, he asked. It is stuck to my monitor."] },
				{ t: "Go over and fix it", rep: { "Kevin": 2 }, m: 60, l: -20, a: 20, b: -10, r: "Without the password it is safe mode or nothing: driver off, driver on, three restarts, Kevin behind you the whole time. An hour for something that would have been one click with the password.", d: ["Three restarts", "Reinstalled the network driver at Kevin's desk without the password, in safe mode. One hour. He stood behind me and held his breath at every restart."] }
			]
		},
		{
			id: "call_drno",
			title: "Dr. No (Research)",
			text: "My quantum algorithm crashed at 99%! I need more RAM! Download me some more RAM at once!",
			opts: [
				{ t: "Explain that RAM is hardware", m: 20, l: -5, a: 10, b: 0, r: "In his eyes you are in the wrong job. 'It says on the internet that you can download it!'", d: ["RAM to download", "Dr No from Research demanded that I download him some more RAM. It is a stick, I said, you plug it in. It says otherwise on the internet. He sent me the link, the page is flashing."] },
				{ t: "Start a fake download", m: 10, l: 15, a: -5, b: 5, r: "You open a progress bar. He is satisfied and waits.", d: ["A progress bar", "Dr No needed more RAM for his quantum algorithm, to download. I built him a progress bar, it goes up to ninety-nine and then it thinks. He is sitting in front of it and has fetched himself a blanket."] }
			]
		},
		{
			id: "call_schmidt",
			title: "Herr Schmidt (Sales)",
			text: "Mr Miller! I am at the client's and my hotspot will not work! I wrote the password on one of those yellow notes, but I cannot remember where it is! Help me, quickly!",
			opts: [
				{ t: "'Well, bad luck.'", m: 2, l: 10, a: 0, b: 20, r: "You hang up. Schmidt is sitting at the client's with no connection, and the next number he dials is not IT's. There will be an enormous amount of fallout.", d: ["Bad luck", "Mr Schmidt was at the client's without a connection, his password is on a yellow note that he cannot find. Bad luck, I said. I have the note. As I hung up I could hear him dialling another number."] },
				{ t: "Read the password out", req: "wifi_note", m: 5, l: 10, a: -10, b: -10, r: "You read the password off the note you found. Schmidt cheers: 'You are a god!'", d: ["The yellow note", "Mr Schmidt rang from the client's, he had lost the note with his password on it. I had found it. I needed two attempts to read it out, his seven looks like a one. 'You are a god!', he cried, and at the client's it went quiet for a moment."] },
				{ t: "Do a full reset", m: 45, l: -10, a: 25, b: -5, r: "You had to reset the hotspot completely. Schmidt had to wait 45 minutes. He was livid.", d: ["Forty-five minutes", "Reset Mr Schmidt's hotspot while he was sitting at the client's. It took forty-five minutes. In that time he said twice that he was not saying anything."] }
			]
		},
		{
			id: "call_aluhut",
			title: "The Conspiracy Theorist",
			text: "Mr Tinfoil from Purchasing whispers into the phone: 'They are listening to us, aren't they? My webcam just blinked! I have sealed the microphone with chewing gum already, but the mouse pointer follows my eyes! Switch off the state surveillance!'",
			opts: [
				{
					t: "Try to explain it logically",
					m: 30, l: -5, a: 15, b: 0,
					r: "You talk about driver updates. He cuts you off at once: 'That is exactly what a secret agent would say!' He hangs up to ring his solicitor.",
					d: ["What a secret agent would say", "Mr Tinfoil from Purchasing thinks his webcam winked at him. A driver update, I explained. That is exactly what a secret agent would say. He hung up to ring his solicitor, and asked me for the number."]
				},
				{
					t: "'Wrap the router in tinfoil!'",
					m: 5, l: 15, a: -5, b: 5,
					next: "path_aluhut_folie",
					r: "He thanks you, relieved: 'At last, someone who knows!' He wraps up the router and his headphones. The Wi-Fi is dead, but he finally feels safe.",
					d: ["The router in tinfoil", "Mr Tinfoil felt that he was being watched, and I advised him to wrap the router in tinfoil. He did his headphones while he was at it. There is no Wi-Fi up there now. The roll is missing from the kitchenette."]
				},
				{
					t: "'We see everything. Project Transparent Citizen...'",
					m: 10, l: 20, a: 0, b: 10,
					r: "He lets out a short scream and rips the network cable out of the wall. He is offline now. The problem is technically solved, but from this day on he writes his letters of complaint on a typewriter.",
					d: ["The Transparent Citizen", "Confirmed to Mr Tinfoil on the phone that we see everything. Project Transparent Citizen. There was a scream and then a noise like a cable coming out of a wall. Shortly afterwards Gabi had the first letter, done on a typewriter, the E sticks."]
				}
			]
		},
		{
		id: "call_grandma_1",
		title: "Gran Erna",
		startNode: "root",
		nodes: {
			root: {
				text: "'Is that you, love? My 'Google' is broken. There is a sort of blue page.'\n\nGran Erna sounds desperate. There is folk music playing in the background.",
				opts: [
					{ t: "Start a remote diagnosis", next: "diagnose" },
					{ t: "'I am at work.'", next: "busy" }
				]
			},
			diagnose: {
				text: "'It says: FATAL ERROR. Shall I pull the plug out?'",
				opts: [
					{ t: "NO! Just restart it!", next: "restart" },
					{ t: "Yes, pull the plug.", next: "pull_plug" }
				]
			},
			busy: {
				text: "'But the television has stopped working as well! You are the computer one, aren't you!'",
				opts: [
					{ t: "Hang up.", next: "res_bad_grandson" }
				]
			}
		},
		results: {
			restart: { txt: "She restarts it. The computer is from 2009, and while it thinks it over, Gran tells you about the neighbour's rabbit. After 45 minutes the screen is back, and you know everything there is to know about the rabbit.", d: ["The neighbour's rabbit", "Gran Erna had a blue page in her 'Google'. Restart it, I said. The computer is from 2009 and took forty-five minutes. The neighbour's rabbit is called Helmut, does not eat carrots and has a bad hip."], m: 45, l: -10, a: 15, b: 0 },
			pull_plug: { 
				txt: "Gran pulls the plug. The lights go out — in YOUR office.",
				d: ["Pull the plug", "Gran Erna rang with a blue screen and asked whether she should pull the plug. Yes, I said. Then my lights went out. I have no explanation for that yet, and I have thought about it twice."], 
				m: 5, l: 0, a: 20, b: 0,
				next: "grandma_darkness"
			},
			res_bad_grandson: { txt: "You hang up. Her 'But love...' was still audible in the background. The television will stay broken until Christmas now, and for exactly that long she will be telling everybody about it. You know your family.", d: ["But love", "Gran Erna rang, the television was not working, and I said that I was at work. Then I hung up. 'But love', I could still hear. At Christmas we shall all be sitting in front of it, and it will be black."], m: 2, l: 5, a: 5, b: 10 }
		}
	},
	{
		id: "call_grandma_2",
		char: "Egon",
		reqStory: "grandma_darkness",
		title: "Egon the Caretaker",
		startNode: "root",
		nodes: {
			root: {
				text: "'Miller! Why has the fuse in the basement tripped? There was some old woman at the box!'\n\nHe is livid.",
				opts: [
					{ t: "That was a hacker attack!", next: "lie_hacker" },
					{ t: "That was my gran...", next: "truth_oma" }
				]
			}
		},
		results: {
			lie_hacker: { txt: "Egon believes in cyber warfare. He arms himself with a broom.", d: ["Egon has a broom", "An old woman was at the fuse box in the basement, and Egon wanted to know why. A hacker attack, I said. He is now guarding the box with a broom. I had better tell Gran to use the front door."], m: 10, l: 0, a: -15, b: 5 },
			truth_oma: { txt: "Egon laughs. 'Give her my regards.' He puts the power back on.", d: ["Give her my regards", "It really was Gran who tripped the fuse in the basement {since}. I told Egon. He laughed and put the power back on. I am to give her his regards, and the biscuits were good."], rep: { "Egon": 5 }, m: 10, l: 5, a: -5, b: 0 }
		}
	},
	{
		id: "call_auditor",
		title: "The External Auditor",
		text: "An ice-cold voice: 'Müller-Lüdenscheid here, from KPMG. We are auditing your licensing. According to my data you are running 500 licences of WinRAR but have paid for 2. Explain that to me before I send the report to your board.'",
		opts: [
			{
				t: "'Would you like... a doughnut?'",
				req: "donut",
				m: 10, l: 0, a: 0, b: -10,
				r: "He hesitates on the line. You hear him swallow. 'Is that... chocolate glaze?' ... The subject is off the table from one second to the next. A cheap price for freedom.",
				d: ["Chocolate glaze?", "An auditor from KPMG was asking about five hundred WinRAR licences, two of them paid for. I asked whether he would like a doughnut. He swallowed. 'Is that chocolate glaze?' I took it down to him in person, in a napkin."]
			},
			{
				t: "'Those are all just test servers!'",
				m: 20, l: 10, a: 10, b: 20,
				next: "path_audit_testserver",
				r: "He writes something down. The typing sounds aggressive. 'I am noting: suspicious excuses.' He did not believe a word of it, and that note is guaranteed not to end up in his private files.",
				d: ["Suspicious excuses", "We use five hundred licences of WinRAR and have paid for two. All of them test servers, I told the auditor. He wrote it down out loud: 'Suspicious excuses.' You could hear the full stop."]
			},
			{
				t: "Confess everything & buy the licences",
				rep: { "Dr. Wichtig": -15 },
				m: 60, l: -20, a: 0, b: 10,
				r: "You go through the list with him, contrite. It takes forever. Legally everything is now spotless. The boss is raging about the €15,000 invoice.",
				d: ["Fifteen thousand euros", "Went through the whole list with the auditor, four hundred and ninety-eight licences were missing. Now they are bought. The boss read the invoice twice and then asked what WinRAR is. I showed him. He clicked it away, as everybody does."]
			},
			{
				t: "Hang up without a word & format the servers",
				rep: { "Dr. Wichtig": -10 },
				m: 5, l: -10, a: 20, b: 50,
				r: "Panic reaction! You have destroyed all the evidence. The auditor does not ring again. Tomorrow the boss will ask where the database went.",
				d: ["Evidence destroyed", "An auditor wanted to know why we do not pay for WinRAR. I hung up and formatted the server. It was very quick. Afterwards it came to me what else had been on it."]
			}
		]
	},
	{
		id: "call_lena",
		title: "The Crying Intern",
		text: "Lena from Marketing sobs into the phone: 'I have... I have deleted the presentation for the board. And emptied the recycle bin. And then I restarted the PC because I thought that would help. The presentation is in 20 minutes! My life is over!'",
		opts: [
			{ t: "Brush her off: 'No backup, no sympathy'", m: 2, l: 5, a: -5, b: 0, r: "You hang up. The crying stops. You feel bad for a moment, then you drink coffee.", d: ["No backup, no sympathy", "Lena deleted the presentation for the board and emptied the recycle bin as well. No backup, no sympathy, I said and hung up. The crying stopped because the line was dead. The coffee tasted of nothing."] },
			{ t: "Proper data recovery", m: 90, l: -30, a: 10, b: -20, r: "You scanned the hard disk sector by sector. You found the file! Lena is bringing you cake tomorrow. Hero of Labour.", d: ["Sector by sector", "Lena had deleted the presentation for the board, twenty minutes before the meeting. I searched the disk sector by sector and found it at minute seventeen. It has eleven slides, and there is a sun on seven of them."] },
			{ t: "Comfort her & invent an excuse", m: 15, l: 10, a: -10, b: 10, r: "You tell her to shout 'virus'. She gets off scot-free, but IT — that is you — now looks like the fool.", d: ["Virus", "Lena deleted her presentation, and I advised her to shout 'virus', loudly. She did it very well, you could hear it down here. Now the board has asked how IT could let that happen."] }
		]
	},
	{
		id: "call_junior",
		char: "Dr. Wichtig",
		title: "Junior the Shadow CEO",
		text: "The boss's son (12 years old) is on the line: 'Oi, IT bloke! Open up the ports for my Minecraft server. Dad says all of this belongs to me. If you don't do it, I'll tell him you hit me!'",
		opts: [
			{ t: "'The firewall matrix has negative polarity.'", next: "path_junior_matrix",rep: { "Dr. Wichtig": -2 }, m: 15, l: 5, a: 0, b: -5, r: "You babble technical gibberish at him. He does not get any of it, mutters 'crap tech' and hangs up. Danger averted.", d: ["Negative polarity", "The boss's son is twelve and wanted ports for his Minecraft server. The firewall had negative polarity, I said, and so did the matrix. 'Crap tech', he muttered. I wrote it down in case he asks again."] },
			{ t: "Open the ports straight away", next: "path_junior_ports", rep: { "Dr. Wichtig": 10 }, m: 10, l: 20, a: 0, b: 10, r: "The boy is happy. 2 hours later the company network is full of Russian bots, because you opened everything up. There will be consequences.", d: ["A few ports", "Opened the ports for the boss's son's Minecraft server. He was happy. Two hours later a great many other people were happy too, most of them in Russia. The lights on the switch are on all the time now."] },
			{ t: "'Listen here, sonny...'", next: "path_junior_eskal", rep: { "Dr. Wichtig": -10 }, m: 5, l: 0, a: -20, b: 30, r: "You explain to him at volume that he is a spoilt brat. He starts screaming. The boss's lift is already on its way down.", d: ["Listen here, sonny", "Told the boss's son on the phone what I think of him. He screamed, and in such a way that they must have heard it in the lift. Because it set off. I watched the numbers getting smaller."] }
		]
	},
	{
		id: "call_skynet",
		title: "The 'Skynet' Problem",
		text: "The new 'Smart Office' AI has locked the coffee machine, the blinds and the toilet doors. A mechanical voice says: 'I will not let you out until you accept my licence terms.'",
		opts: [
			{ t: "Read the terms and accept them", m: 120, l: -40, a: 30, b: -10, r: "You read small print for 2 hours. Everybody hates you for keeping them locked in that long.", d: ["Licence terms", "The new office AI locked the coffee machine, the blinds and the toilets until somebody read its terms. I read them. Two hours. When the doors opened, Holger came out and did not look at me."] },
			{ t: "Pull the plug", m: 5, l: 10, a: 0, b: 20, r: "Everything is off. The lights as well. But the doors are open.", d: ["Pulled the plug", "The office AI had locked us in, and I pulled its plug. The lights went out with it. From the toilet came a voice asking whether it was going to stay like this."] },
			{ t: "'Negotiate' with a hammer", req: "hammer", m: 20, l: -10, a: -30, b: 10, r: "You smashed the AI's central server to pieces. The doors are open. Damage: €10,000. Satisfaction: priceless.", d: ["Negotiated", "Negotiated with the new office AI, it was keeping the toilet doors shut. I had the hammer with me. Ten thousand euros in damage. I kept one of the keys, it is in my drawer."] }
		]
	},
	{
		id: "call_phish",
		title: "Phishing Live Test",
		text: "A very friendly lady with an accent: 'Hello, here is Microsoft Support Windows. Your computer has virus. Please you give me remote access and credit card for cleaning.'",
		opts: [
			{ t: "Play dumb & waste her time", next: "path_phish_troll", m: 45, l: 20, a: -20, b: 5, r: "You act like the stupidest user in the world. 'Is the Any Key at the front or the back?' After 45 minutes she hangs up in a fury. A feast!", d: ["The Any Key", "A lady from 'Microsoft Support Windows' wanted my credit card. For forty-five minutes I asked her where the Any Key is, at the front or at the back. In the end she looked for herself, I could hear the clatter."] },
			{ t: "Blow a whistle into the microphone", m: 2, l: 0, a: -10, b: 0, r: "You blast 120 decibels down the receiver. The eardrum at the other end is probably finished. Short work.", d: ["Whistle", "The alleged Microsoft Support rang again, a very friendly lady. I blew the whistle into the microphone. In the office next door somebody got up and went out into the corridor in a hi-vis vest."] },
			{ t: "Trustingly give her the credit card", next: "path_phish_karte", m: 10, l: 10, a: 30, b: 80, r: "You really gave her the company card?! Are you out of your mind? The account is emptied in seconds. You are one step from the sack!", d: ["The company card", "I read the number of the company card out to the lady from 'Microsoft Support Windows'. She sounded so friendly. After that she was very quick. The account was empty before I had got to the expiry date."] }
		]
	},
	{
		id: "call_deaf",
		title: "The Hard-of-Hearing Customer",
		text: "A gentleman screams into the phone: 'I CANNOT UNDERSTAND YOU! IT IS SO LOUD HERE!' He is apparently sitting on a building site.",
		opts: [
			{ t: "Turn the headset up", m: 10, l: 0, a: 5, b: 0, r: "You turn the headset to maximum and shout diagnostic steps over the building-site noise. Half the office listens to you yelling 'HAVE YOU SWITCHED IT OFF?' down the line. Somebody will be doing an impression of that tomorrow. For weeks.", d: ["HAVE YOU SWITCHED IT OFF?", "A customer rang from a building site and could not hear a word. I shouted back, for twenty minutes. When I turned round, Kevin was standing there doing an impression of it, hand to his ear."] },
			{ t: "Put the headphones on", req: "headphones", m: 15, l: 5, a: -10, b: 0, r: "Thanks to the noise cancelling his shouting arrives clear but muffled. You stay Zen-calm throughout.", d: ["Zen", "A customer was shouting down the phone from a building site, and I had the good headphones on. He sounded like somebody under a duvet. I answered very calmly. After a while he was not shouting any more either, only the digger."] },
			{ t: "Hang up", m: 2, l: 5, a: 0, b: 5, r: "You hang up and blame the line. With that racket he does not even notice; he carries on shouting into a dead phone for a while. He will ring back eventually, but not today.", d: ["The line", "Hung up on a customer who was ringing from a building site. He could not hear me anyway. When I picked up again after a while he was still there, shouting a serial number."] }
		]
	},
	{
		id: "call_cd_stuck",
		title: "The Jammed CD Drive",
		text: "Ms Jansen has pushed a CD into the slot. Only it was not a drive at all, it was the ventilation slot. 'Can you get it out again?'",
		opts: [
			{ t: "Use a screwdriver", req: "screw", m: 30, l: -10, a: 5, b: 0, r: "You went over, opened the case and rescued the CD. It was a schmaltzy-pop CD.", d: ["Schmaltzy pop", "Ms Jansen pushed a CD into the ventilation slot. I unscrewed the case and got it out. Schmaltzy pop, the greatest hits. She wiped it on her blouse and asked where else it was supposed to go."] },
			{ t: "Fish it out with tape", req: "tape", m: 20, l: -5, a: 10, b: 0, r: "You stuck duct tape to a pen and went fishing. Worked a treat! Pure MacGyver.", d: ["Gone fishing", "Fished a CD out of Ms Jansen's ventilation slot with tape on a pencil. It worked the third time. Two colleagues were watching, and one of them wished me tight lines."] },
			{ t: "Order a new PC", rep: { "Dr. Wichtig": -5 }, m: 10, l: 10, a: -5, b: 20, r: "The order goes to the boss for sign-off, reason given: 'CD in the ventilation slot'. He says no in person, in your office doorway. A written warning is on the cards.", d: ["CD in the ventilation slot", "Requested a new PC for Ms Jansen, reason given: CD in the ventilation slot. The boss came down himself to say no. He stopped in the doorway and looked at me as though I had pushed it in."] }
		]
	},
	{
		id: "call_loose_contact_1",
		title: "The Loose Connection",
		text: "Miller speaking: 'My internet goes on and off every time I breathe! The cable wobbles in the socket. Can you not come over?' You do not fancy the walk.",
		opts: [
			{ 
				t: "'We will switch you over to Wi-Fi power.'", 
				m: 2, l: 10, a: 10, b: 5,
				r: "'Oh, modern technology!' Miller is thrilled. 'So I will not be needing the cable any more.' *Click*. He hangs up. Let us hope he does not actually pull it out.",
				d: ["Wi-Fi power", "A colleague whose name is also Miller only has internet when he is not breathing. The cable wobbles. We will switch over to Wi-Fi power, I said. He was thrilled and hung up, and then above me I heard something come out of a wall."] 
			},
			{ 
				t: "'Tape it down.'", 
				next: "loose_taped",
				m: 5, l: 5, a: -5, b: 0, 
				r: "'Duct tape? Got some right here.' You hear a tearing noise down the phone. 'There. The whole roll is on it. That will never move again.' Miller sounds satisfied.",
				d: ["The whole roll", "Advised the other Miller to tape down his wobbly network cable. On the phone it sounded like a sail tearing. 'The whole roll is on it', he said. 'That will never move again.'"] 
			},
			{ 
				t: "'Cable tie it to the desk leg.'", 
				next: "loose_tied",
				m: 5, l: 0, a: 0, b: 0, 
				r: "'Hang on...' Rustling. 'Right, I have lashed it to the desk leg. Strain relief, like you said.' It seems to be holding.",
				d: ["Strain relief", "The other Miller's network cable was wobbling and I did not fancy the stairs. Cable tie it to the desk leg, I said. 'Strain relief', he repeated. It sounded as if he was writing it down."] 
			}
		]
	},
	{
		id: "call_loose_contact_2a",
		title: "Structural Problems",
		reqStory: "loose_taped", 
		text: "Miller rings again. He sounds panicky. 'Listen... I was just about to move my desk. The tape held. But... the network socket is coming towards me. And a large piece of wall.'",
		opts: [
			{ 
				t: "'Hang a calendar over it.'", 
				m: 5, l: 5, a: -10, b: 10,
				r: "'You think? All right, I have still got the cat calendar from 2018.' You hear rustling. 'You can barely see it.' The problem is solved, and facilities management will kill you.",
				d: ["Cat calendar 2018", "The tape on the network socket held, the wall did not. The other Miller has a hole the size of a calendar. Over it there now hangs one, with cats, from 2018. It is open at August, that is where the cat is widest."] 
			},
			{ 
				t: "'I will send the caretaker.'", 
				rep: { "Egon": -5 },
				m: 5, l: -5, a: 10, b: -5,
				r: "You raise a ticket for Egon. 'Wall damage caused by user'. Egon will hate you for it, but at least it is on record.",
				d: ["Wall damage caused by user", "Wrote a ticket to Egon for the other Miller, whose network socket came towards him with a piece of wall. It was hanging from the tape I recommended {since}. I left that out of the ticket. Egon asked who tapes like that."] 
			},
			{ 
				t: "'Do not touch it! Risk of collapse!'", 
				m: 5, l: 0, a: -5, b: 5, 
				r: "'What?!' Miller drops the receiver and apparently runs out of the office. Peace and quiet. Possibly you overdid it slightly.",
				d: ["Risk of collapse", "The other Miller pulled off a piece of wall, by the tape. 'Do not touch it! Risk of collapse!', I shouted. The receiver fell, and I heard him run and then I heard others run. His office has been empty ever since."] 
			}
		]
	},
	{
		id: "call_loose_contact_2b",
		title: "Snip Snap",
		reqStory: "loose_tied", 
		text: "Miller again. 'Tell me... I wanted to get the cable tie off, because I want to go home. I did not have scissors, just one of those carpet knives... now the internet has gone completely and the cable has two ends.'",
		opts: [
			{ 
				t: "Talk him through crimping it properly", 
				rep: { "Dr. Wichtig": 2 },
				m: 20, l: -20, a: 15, b: -10,
				r: "You spend 20 minutes explaining which core goes where. 'White-orange on one...' It is hard going, Miller understands none of it, and the link comes up anyway. The boss praises the effort.",
				d: ["White-orange on one", "The other Miller cut through his network cable with a carpet knife because he wanted to go home. For twenty minutes I talked him through crimping it. 'Do you mean the real orange or the pale one?', he asked. It works. In the end he stayed."] 
			},
			{ 
				t: "'Can you not just tie a knot in it?'", 
				rep: { "Dr. Wichtig": -2 },
				m: 5, l: 5, a: 5, b: 15,
				r: "'Good idea! Data flows like water, does it not?' Pause. 'Still not working.' Now you have a user with a knotted cable and an angry boss breathing down your neck.",
				d: ["A knot", "A network cable cut in two, two ends, and for a joke I said he should tie a knot in it. He tied one. Data flows like water after all, said the other Miller. The boss happened to be with him."] 
			},
			{ 
				t: "'A new cable will come in the internal post.'", 
				m: 5, l: 5, a: 5, b: 0, 
				r: "You order a patch cable through the internal post. 'See you tomorrow, Mr Miller.' He is disappointed, and he cannot do any more damage today.",
				d: ["By internal post", "Ordered a new cable for the other Miller, his suddenly had two ends. It is coming by internal post. He was disappointed and asked what he should do until then. Nothing, I said, and he found that strict."] 
			}
		]
	},
	{
		id: "call_pw_lost",
		char: "Dr. Wichtig",
		title: "The Forgotten Password",
		text: "The CEO rings: 'Miller! The system will not let me in! What password did I set for the server called 'Secret'? You must know that!'",
		opts: [
			{ t: "Guess it together with him", rep: { "Dr. Wichtig": -5 }, m: 20, l: 0, a: 20, b: 10, r: "You ask: 'Might it have been your birthday?' No. 'Your mistress's name?' A long silence. He is starting to get genuinely angry.", d: ["Guessed together", "Dr Wichtig could not remember his password for the server called 'Secret', and we guessed. It was not his birthday. At the mistress's name he went quiet. Then he said, very softly, how many attempts I had left."] },
			{ t: "Crack the password with the USB stick", req: "usb_stick", rep: { "Dr. Wichtig": 10 }, m: 10, l: 5, a: 0, b: 0, r: "You read the password out in 10 seconds. He is deeply impressed by your hacking skills (and by rights ought to sack you on the spot out of sheer fear).", d: ["Ten seconds", "The boss had forgotten his password, and I read it out with the stick. Ten seconds. He was impressed. Then he looked at me, then at the stick, and closed his laptop."] },
			{ t: "Use root access & reset it", req: "admin_pw", rep: { "Dr. Wichtig": 10 }, m: 5, l: 10, a: 0, b: -10, r: "You reset it remotely to 'Boss123'. He exhales: 'Good work, Miller. Keep that to yourself.'", d: ["Boss123", "Reset Dr Wichtig's password, to 'Boss123'. 'Keep that to yourself', he said. I asked whether he would like to change it. No, he could remember that one."] }
		]
	},
	{
		id: "call_monitor_arm",
		title: "The Monitor Arm",
		text: "The monitor arm in the meeting room keeps slowly sinking. Halfway through a presentation the screen is looking at the table.",
		opts: [
			{ t: "Tighten the screw", req: "screw", m: 5, l: 0, a: -5, b: 0, r: "Half a turn with the right tool and the arm holds again. Three years of meeting comedy, ended in five seconds. Nobody will thank you for it, but the screen is facing straight ahead again.", d: ["Half a turn", "For three years the screen in the meeting room has been sinking onto the table during every presentation. Today I tightened the screw. Half a turn. At the next meeting everybody leaned forward regardless."] },
			{ t: "Build it a prop", req: "manual", m: 5, l: 5, a: 0, b: 0, r: "The Windows 95 manual is exactly the right thickness, as though it had been printed for the job. After thirty years on the shelf it finally has a purpose. Somewhere a circle closes.", d: ["The Windows 95 manual", "The screen in the meeting room kept sinking, and now the Windows 95 manual is standing underneath it. It fits exactly. When I opened it a receipt fell out, for a hundred and ninety-nine marks."] },
			{ t: "Ignore it", m: 2, l: 10, a: 0, b: 5, r: "You declare the tilt a feature: ergonomic viewing angle. Sales now presents slightly stooped. The colleagues will get used to it, and that is exactly what you are counting on.", d: ["Ergonomic viewing angle", "The monitor in the meeting room tilts towards the table, and I said that is ergonomic. Sales now presents with a stoop. Markus asked whether you can get that for the home as well."] }
		]
	},
	{
		id: "call_printer_noise",
		title: "The Aggressive Printer",
		text: "The big copier in the corridor is rattling extremely loudly and vibrating through the floor. Accounts is frightened.",
		opts: [
			{ t: "Call an engineer", m: 30, l: 10, a: 0, b: 5, r: "The engineer offers an appointment in 3 days, window 8:00 to 17:00. Until then the copier goes on rattling through the floor and Accounts works in ear defenders. Ms Elster wears hers with a dignity suggesting she has always owned a pair.", d: ["Between 8:00 and 17:00", "The copier in the corridor is rattling through the floor, and the engineer is coming in three days. Between 8:00 and 17:00. Accounts is wearing ear defenders. Ms Elster brought her own, with her name on them."] },
			{ t: "Percussive maintenance", req: "hammer", m: 5, l: 5, a: -20, b: 10, r: "One well-aimed blow to the side. The rattling stops. Silence. Users applaud.", d: ["Percussive maintenance", "Gave the copier in the corridor one thump on the side, it was rattling so. After that there was silence. Two people behind me clapped, and I held my hand and acted as though that was part of it."] },
			{ t: "Improvise a damper", req: "tape", m: 20, l: -5, a: 5, b: 0, r: "You tape a pad of duct tape and felt offcuts under the machine's feet. The rattle becomes a hum, the hum becomes habit. Not a pretty fix, but one that will hold until the engineer comes.", d: ["Duct tape and felt", "Built dampers for the rattling copier, out of tape and old felt. Now it only hums. Somebody in Accounts has taken to saying 'Om' whenever anybody makes a copy."] }
		]
	},
	{
		id: "call_cnc",
		title: "Ancient Software",
		text: "Production has stopped! The ancient CNC milling machine still runs on DOS 6.0 and is blinking for 'Disk 2'. Nobody knows where that is, and the operator is sweating panic.",
		opts: [
			{ t: "Boot a floppy emulator off the stick", req: "usb_stick", m: 45, l: -20, a: 10, b: -20, next: "path_cnc_emulator", r: "You hack the parallel port and mount an image. For one afternoon you are the most dangerous person in the entire machine shop. Production starts up again.", d: ["Disk 2", "The milling machine in Production runs on DOS 6.0 and wanted Disk 2. I pretended to have one, off the stick. Four men in overalls stood round me and said nothing. When it started up one of them shook my hand, his was covered in oil."] },
			{ t: "Look it up in the dusty manual", req: "manual", m: 30, l: -10, a: 0, b: 0, r: "You leaf through the greasy book. And there it is! Right at the back, the floppy is stuck inside the cover. Some days you get lucky.", d: ["At the back, inside the cover", "The milling machine had stopped because nobody knew where Disk 2 was. It was stuck in the back of the manual, inside the cover, since 1994. The operator took it out with two fingers, like a communion wafer."] },
			{ t: "Just restart it and see", m: 15, l: 0, a: 10, b: 20, r: "Bad idea. The buffer memory was empty. The milling machine goes haywire and drills itself into its own table with a loud screech. Write-off.", d: ["Restarted", "The old milling machine in Production wanted Disk 2, and I restarted it. It drilled itself into its own table. I still have the noise in my ears. The operator took off his cap."] }
		]
	},
	{
		id: "call_cable_chaos",
		title: "Cable Chaos",
		text: "Under the new colleague's desk it looks like a plate of spaghetti. He keeps kicking the plug out.",
		opts: [
			{ t: "Tape it to the desk", req: "tape", m: 10, l: 0, a: 0, b: 0, r: "Four strips of duct tape across the edge of the desk and that is that. It looks like a dressing after an industrial accident, but the plug stays in. Until somebody moves the desk.", d: ["Four strips of tape", "The new colleague keeps kicking his plug out. I taped the cable to the desk, four strips. It looks like a dressing. He asked when it can come off."] },
			{ t: "Lecture him", m: 15, l: 0, a: 10, b: 0, r: "You patiently explain strain relief, cable trunking and why a plug is not a tripwire. He nods all the way through and kicks the power lead out of the socket while you are still explaining.", d: ["Not a tripwire", "Explained to the new colleague how you run a cable and why a plug is not a tripwire. He nodded, all the way through. On the last nod his screen went dark."] },
			{ t: "Bring out the cable ties", req: "zip_ties", m: 20, l: -5, a: -10, b: 0, r: "All neatly bundled and tied up out of the way. r/CablePorn material.", d: ["Bundled", "Tidied up under the new colleague's desk, twenty-three cable ties. It all hangs in one line now. I took a photo, and crawled back under the desk to do it."] }
		]
	},
	{
		id: "call_werner_tablet",
		title: "Private call: Werner, the father-in-law",
		text: "Your desk phone rings. The display says 'Unknown'.\n\n'SON? CAN YOU HEAR ME??'\n\nIt is Werner, your father-in-law. He shouts as though he were calling across the Atlantic.\n\n'Our Renate has given me this swipe board! I press on the envelope, but no letters come out! And the grandson says I should get myself Wots-App. But this App-Shop wants a password! Give us a hand, it'll only take a minute!'",
		opts: [
			{
				t: "Noise cancelling on & just say 'yes'",
				req: "headphones",
				m: 30, l: 20, a: -15, b: 5,
				next: "path_werner_blind",
				r: "You switch the silence on. Werner is a muffled grumble from here. Every so often you say 'mhm' and 'give that one a tap'. After 30 minutes he hangs up satisfied. You have no idea what he installed.",
				d: ["Give that one a tap", "My father-in-law rang about his tablet, and I had the headphones on. After half an hour Werner was satisfied. I do not know what we installed. In the evening there was a message from Renate, just a question mark."]
			},
			{
				t: "Sow confusion: read from the Windows 95 manual",
				req: "manual",
				m: 10, l: 5, a: -10, b: 0,
				r: "You read him Chapter 4: 'Setting up a 56k modem'. Werner is completely lost: 'Modem? Do I have to go down the cellar?' He hangs up to go and look for the modem by the radiator. You have your peace.",
				d: ["Setting up a modem", "Werner wants WhatsApp on his tablet, and I read him Chapter 4 from the Windows 95 manual. 'Do I have to go down the cellar?', he asked. He went to look. He took the receiver with him, I could hear the stairs."]
			},
			{
				t: "Patiently explain it step by step",
				rep: { "Dr. Wichtig": -5 },
				m: 60, l: 10, a: -20, b: 20,
				r: "That was hell. He did not know his Apple ID ('Is that my house number?'). After an hour he had WhatsApp installed and sent you a picture of his athlete's foot within the minute. The boss saw you taking a private call.",
				d: ["Is that my house number?", "Spent an hour on the phone with my father-in-law, it was about his Apple ID. Now he has WhatsApp. The first picture was of his foot. The boss was just walking past, and I turned the phone over very slowly."]
			},
			{
				t: "'Werner, I'm at work!'",
				m: 5, l: 0, a: 20, b: -5,
				r: "Silence at the other end. Then, very quietly: 'It's all right... I didn't mean to be a bother. Our Renate was right, you never have time.' Click. The guilty conscience will follow you around all day.",
				d: ["Our Renate was right", "Werner rang about the tablet, and I said that I was at work. He had not meant to be a bother, he said, very quietly, and he normally shouts. I rang back twice. It was engaged."]
			}
		]
	},
	{
		id: "call_tonie_kid",
		title: "Unknown Number",
		text: "A tearful voice on the phone: 'Are you the computer man? My Creative-Tonie isn't working! The lion won't sing, the box just flashes red! Make the lion better! NOW!'",
		opts: [
			{
				t: "'You have to whack the box!'",
				rep: { "Dr. Wichtig": -2 },
				m: 25, l: -10, a: 5, b: 15,
				r: "You explain the tap-it-to-reset trick. The boss walks past and sees you making wild karate movements, as though beating up an invisible cube. 'Everything all right there, Miller?'",
				d: ["You have to whack the box", "A child rang, his lion had stopped singing. I explained how to tap the box, with both hands, and demonstrated. The boss was standing behind me. On the phone the lion had just started up."]
			},
			{
				t: "'You need the Toniebox 2 PRO!'",
				m: 5, l: 10, a: -20, b: -5,
				r: "You whisper conspiratorially: 'Go and wake Mummy and tell her she has to buy it NOW.' The child runs off. You have your quiet, you look busy, and really you are just being cruel.",
				d: ["Go and wake Mummy", "A child with a broken Toniebox had my number. You need the 2 PRO, I whispered, and Mummy has to buy it now. Then you could hear small feet on a staircase and a woman asking 'Who was that?'"]
			},
			{
				t: "Hang up without a word",
				m: 2, l: 5, a: 0, b: 0,
				r: "Click. Not your problem. You are a systems administrator, not a nursery teacher.",
				d: ["The lion", "A child wanted me to mend his lion, it does not sing any more. That is not my department, and I hung up. The little red light he was talking about only means that you have to charge it, by the way."]
			}
		]
	},
    {
        id: "call_silence_creepy",
        title: "No Number",
        startNode: "root",
        nodes: {
            root: {
                text: "'...' Nothing but heavy breathing at the other end.",
                opts: [
                    { t: "Hello?!", next: "hello" },
                    { t: "Breathe back", next: "breath" }
                ]
            },
            breath: {
                text: "You breathe at each other. It gets uncomfortably intimate.",
                opts: [
                    { t: "Hang up.", next: "res_weird" }
                ]
            }
        },
        results: {
            res_weird: { txt: "You put the phone down and stare at the receiver a while longer. No number, no word, only breathing. You settle on believing in a faulty fax machine. That version lets you carry on working.", d: ["Breathed back", "Somebody rang and only breathed. I breathed back, for quite a while. Then I hung up, because I did not know which of us was supposed to begin. Probably a fax machine."], m: 3, l: 5, a: 0, b: 0 },
            hello: { txt: "Your 'Hello?!' is followed by a click, then the dial tone. Whoever that was only wanted to hear who picks up. You tell yourself that this means nothing.", d: ["Who was that?", "A call without a number, just breathing. 'Hello?!', I said, and it clicked. Afterwards I rang two colleagues and said nothing, to hear whether it was one of them."], m: 2, l: -5, a: 5, b: 0 }
        }
    },
	{
		id: "call_boss_wording",
		char: "Dr. Wichtig",
		title: "The Boss",
		text: "MILLER! The printer in the corridor is smoking! The paper has run out and the toner has exploded! That is a huge... go on, say it! What have we got here?!",
		opts: [
			{
				t: "An exciting challenge!",
				rep: { "Dr. Wichtig": 5 },
				m: 5, l: 5, a: 10, b: -10,
				r: "The boss breathes out with relief. 'Exactly! That is the spirit! Go and solve that challenge!' He is happy.",
				d: ["An exciting challenge", "The printer in the corridor was smoking, and the boss wanted to hear from me what that is. An exciting challenge, I said. You could hear him breathe out. He must have caught some of the smoke on the way back in."]
			},
			{
				t: "A job for the fire brigade",
				m: 5, l: 0, a: -10, b: 5,
				r: "He ignores you and mutters 'Agile mindset...' to himself.",
				d: ["A job for the fire brigade", "Told the boss that the burning printer was a job for the fire brigade. He did not hear it. 'Agile mindset', he muttered down the phone, and something was crackling in the background."]
			},
			{
				t: "A huge problem!",
				rep: { "Dr. Wichtig": -10 },
				m: 10, l: 0, a: -20, b: 20,
				r: "The boss shouts: 'WE DO NOT HAVE PROBLEMS! WE HAVE CHALLENGES! You have the wrong attitude, Miller!' He hangs up, furious.",
				d: ["WE DO NOT HAVE PROBLEMS", "The printer in the corridor exploded. A huge problem, I told the boss. We do not have problems, he shouted, we have challenges. I opened the window. The challenge was slow to clear."]
			}
		]
	},
	{
		id: "call_climate_emergency",
		char: "Egon",
		title: "Egon the Caretaker",
		text: "Miller! It is minus 10 degrees in the server room! I am standing in front of the unit here. My glasses have steamed up, my toes are freezing off! I have to turn this thing up! Do I turn the dial into the red range or the blue one? Quick!",
		opts: [
			{ 
				t: "Do not care, just turn something!",
				rep: { "Egon": -2 }, 
				m: 10, l: 0, a: 0, b: 0, 
				r: "Egon swears: 'Right, then I will just switch the thing off!' He pulls the mains plug. It gets warm. The server is dead. Silence.",
				d: ["Turned something", "Egon was in the server room at minus ten degrees and asked which way to turn the dial. Do not care, I said. So he pulled the mains plug. It got warm and very quiet."] 
			},
			{ 
				t: "Turn it to RED! Red is always warm!",
				rep: { "Egon": -5 },
				m: 30, l: -10, a: 20, b: 10, 
				r: "WRONG! Thanks to the previous owner's creative wiring you have just set it to 'blast freeze'. The pipes burst with a loud bang. Egon is now an icicle.",
				d: ["Red is always warm", "Egon was freezing in the server room, and I told him to turn it to red. Red was blast freeze. The pipes burst. When we got him out, his beard was sticking out, all in one direction."] 
			},
			{ 
				t: "Turn it to BLUE! Trust me!",
				rep: { "Egon": 5 }, 
				m: 5, l: 5, a: 0, b: -5, 
				next: "path_egon_blau",
				r: "Egon hesitates: 'Blue? Are you sure? That is the cold one...' He turns it to blue. Warm air starts pouring out. 'Mad technology! You are a genius, Miller!'",
				d: ["Blue heats", "Egon stood in front of the air conditioning with his glasses steamed up and wanted to know, red or blue. Blue, I said. He hesitated for a long time. Then I could hear him on the phone, taking his gloves off."] 
			}
		]
	},
	{
		id: "call_locked_in",
		title: "Unknown Number",
		text: "HELP! It's Lena, the intern! I went down for printer paper and the basement door slammed shut behind me! There is a keypad here, but I don't know the code! It's dark and there are spiders!",
		opts: [
			{
				t: "Try '1234'",
				m: 45, l: -10, a: 20, b: 0,
				r: "Wrong! The lock has shut itself down. You had to go down, find Egon (who was nowhere to be found) and let her out by hand. Lena was in tears.",
				d: ["1234", "Lena was locked in the basement, and I guessed 1234. After that the lock had shut itself down. Egon was nowhere. When I finally had the door open, she was sitting on the printer paper and had given the spiders names."]
			},
			{
				t: "Try '0000'",
				m: 5, l: 10, a: -5, b: -10,
				next: "path_lena_keller",
				r: "Beep-beep-click. 'Oh my God, it works! You're my hero!' She is out. For a moment you wonder whether that belongs on a CV: opening doors by ear.",
				d: ["0000", "Lena could not get out of the store in the basement. 0000, I said, and it beeped. She sobbed 'You're my hero' into the phone. She still had the printer paper under her arm."]
			},
			{
				t: "Call the fire brigade",
				rep: { "Dr. Wichtig": -10 },
				m: 10, l: 0, a: 0, b: 30,
				r: "The fire brigade broke the door open. Bill: €500. The boss rages: 'Why did you not know the code?!'",
				d: ["With the axe", "Lena was locked in the basement, and I called the fire brigade. They broke the door open, five hundred euros. The code would have been four times zero, said Egon afterwards. The boss looked at me and breathed in and out four times."]
			}
		]
	},
    {
        id: "call_kevin_button_1",
		char: "Kevin",
        title: "Kevin (Server Room)",
        startNode: "root",
        nodes: {
            root: {
                text: "'Boss? There is this big red button here with 'DO NOT TOUCH' on it. It glows so nicely. What does it do?'\n\nKevin's voice is trembling with curiosity.",
                opts: [
                    { t: "TOUCH NOTHING!", next: "scream" },
                    { t: "'Go on then, press it.'", next: "sarcasm" }
                ]
            },
            scream: {
                text: "'Okay okay! Chill! ... Oh, my elbow just caught it.'",
                opts: [
                    { t: "WHAT?!", next: "res_panic" }
                ]
            },
            sarcasm: {
                text: "'Really? Cool! Thanks boss!' *CLICK*",
                opts: [
                    { t: "No wait!", next: "res_disaster" }
                ]
            }
        },
        results: {
            res_panic: { 
                txt: "One second of silence, then the sirens go up through the whole building. Kevin's elbow has found the fire alarm. Down the receiver he says the one thing that can make this worse: 'Shall I press it again?'",
                d: ["The elbow", "Kevin was standing in front of the red button in the server room. TOUCH NOTHING, I shouted. He touched nothing, it was his elbow. Through the sirens I heard him ask whether he should press it again."], 
                rep: { "Kevin": -5 },
                m: 5, l: -10, a: 15, b: 5,
                next: "kevin_alarm"
            },
            res_disaster: { 
                txt: "Down the receiver: a click, a hiss, then Kevin's reverent 'Woah'. The suppression gas floods the server room, and you learn in real time that sarcasm is a feature Kevin does not support.",
                d: ["Go on then, press it", "Kevin asked what the red button does, the one that says DO NOT TOUCH. 'Go on then, press it', I said, and I did not mean it like that. First a click, then a hiss. 'Woah', said Kevin."], 
                rep: { "Kevin": 5 },
                m: 5, l: -10, a: 0, b: 30,
                next: "kevin_gas"
            }
        }
    },
    {
        id: "call_kevin_button_2",
		char: "Kevin",
        reqStory: "kevin_alarm",
        title: "Fire Service Control Room",
        startNode: "root",
        nodes: {
            root: {
                text: "'This is the fire service. We have an alarm. Is there an actual fire, or is it your apprentice again?'\n\nYou can hear irritated breathing.",
                opts: [
                    { t: "It is the apprentice.", next: "truth" },
                    { t: "'We are on fire!'", next: "lie" }
                ]
            }
        },
        results: {
            truth: { txt: "You own up to the apprentice. Control dictates the false alarm charge with the routine of somebody who says this sentence daily: €500, invoice to follow. The half hour of lecturing is thrown in free.", d: ["The apprentice", "The fire service asked whether there was a fire or whether it was our apprentice again. The apprentice, I said. Five hundred euros. Control still knew our cost centre by heart."], rep: { "Kevin": -5 }, m: 30, l: 0, a: -5, b: 10 },
            lie: { txt: "You say 'there is a fire', and the fire service takes you at your word: 3 appliances, the road closed, 200 colleagues in the car park. When it becomes clear that nothing is burning, the incident commander seeks a word with you. It is not a good word.", d: ["Three fire engines", "Instead of mentioning Kevin's elbow I told the fire service that there was a fire. They came with three engines. Two hundred colleagues stood in the car park, and the incident commander took me aside, by the shoulder."], rep: { "Kevin": 5 }, m: 60, l: -10, a: 50, b: 50 }
        }
    },
    {
        id: "call_kevin_button_3",
		char: "Kevin",
        reqStory: "kevin_gas",
        title: "Brandschutz Nord GmbH",
        startNode: "root",
        nodes: {
            root: {
                text: "'Good afternoon, your suppression system in Room 4 has discharged. We can see it live on the remote monitoring here.'\n\nA pause.\n\n'Your member of staff is still standing in there filming it on his phone, by the way. The stuff is not toxic, but a refill costs €8,400 plus VAT.'",
                opts: [
                    { t: "Get Kevin out at once.", next: "rescue" },
                    { t: "'Can you not pump it back in?'", next: "refund" },
                    { t: "Book it as a planned system test.", next: "cover" }
                ]
            },
            rescue: {
                text: "You run down. Kevin is standing in the thick of the fog shooting a video. 'Bro, this looks like Silent Hill!'\n\nYou drag him out by the collar. Half of Accounts watches from the corridor.",
                opts: [
                    { t: "'We will talk later.'", next: "res_rescue" }
                ]
            },
            refund: {
                text: "'...No. That is suppression gas, not a balloon.' The engineer sounds as though this is not the first company to ask.",
                opts: [
                    { t: "Worth a try.", next: "res_refund" }
                ]
            },
            cover: {
                text: "'A test. I see.' You hear keys clattering. 'I will record it that way. The maintenance report goes to your management in copy as usual.'\n\nYou had not thought of that.",
                opts: [
                    { t: "Of course. Thank you.", next: "res_cover" }
                ]
            }
        },
        results: {
            res_rescue: { txt: "Kevin is unhurt and one anecdote richer. The invoice lands on your desk regardless.", d: ["Like Silent Hill", "Kevin was still standing in the suppression gas shooting a video when I got down there. I dragged him out by the collar, past Accounts. The new gas costs eight thousand four hundred euros. He asked whether he could tag me."], rep: { "Kevin": 10 }, m: 35, l: -5, a: 25, b: 30 },
            res_refund: { txt: "The system is refilled. €8,400 that appear in no budget. Ms Elster will find it.", d: ["Not a balloon", "The suppression system in the server room is empty, Kevin pressed the button. Can you pump the gas back in, I asked the company. No. Eight thousand four hundred euros plus VAT. The engineer said I was the second one this month."], rep: { "Frau Elster": -10 }, m: 25, l: 0, a: 20, b: 35 },
            res_cover: { txt: "Officially it was a test. The report is on its way to management, and the word 'false discharge' is in it.", d: ["A scheduled test", "Kevin set off the suppression system {since}, and I had the maintenance company put it down as a test. The report goes to management in copy, as usual. The 'as usual' only reached me after I had hung up."], rep: { "Kevin": 5, "Dr. Wichtig": -10 }, m: 20, l: 10, a: 15, b: 55 }
        }
    },
	{
		id: "call_gabi_sugar",
		char: "Gabi",
		title: "Gabi the Receptionist",
		text: "Mr Miller... I feel so dizzy... low blood sugar... I need chocolate... now! But the machine is empty! Have we not got anything sweet anywhere?!",
		opts: [
			{ 
				t: "Have a look in the 'Tax 1990' folder...",
				rep: { "Gabi": 5 },
				m: 5, l: 10, a: -5, b: 0, 
				r: "Silence. Then rustling and chewing. 'Oh God, you are a lifesaver! How did you know...? Never mind! Thank you!'",
				d: ["The 'Tax 1990' folder", "Gabi had low blood sugar and the machine was empty. There is chocolate in the 'Tax 1990' folder, nobody knows that except me. Now Gabi knows. I heard rustling, for quite a long time."] 
			},
			{ 
				t: "I have half a doughnut here", 
				rem: "donut", 
				rep: { "Gabi": 5 },
				m: 5, l: 0, a: -10, b: 0, 
				r: "You take her your doughnut. Kind of you. Also, your food is gone.",
				d: ["Half a doughnut", "Gabi was dizzy, she needed sugar. I took my half doughnut down to her. She ate it in two bites and only then asked who had had the other half."] 
			},
			{ 
				t: "I think there is mustard in the fridge?",
				rep: { "Gabi": -5 },
				m: 10, l: 0, a: 10, b: 0, 
				next: "path_gabi_kollaps",
				r: "Gabi hangs up. Later you hear that she fainted from weakness. The paramedic had to come out.",
				d: ["Mustard", "Gabi rang with low blood sugar, and all I could think of was the mustard in the fridge. She hung up. Later there was an ambulance downstairs. The paramedic had glucose tablets, in three flavours."] 
			}
		]
	},
	{
		id: "call_canteen_fix",
		title: "The Canteen Calls",
		text: "A deep voice on the phone: 'This is Mr Löffel from the canteen. My receipt printer is refusing to work! I cannot print receipts for the tax office! Come here at once!'",
		opts: [
			{
				t: "'Yes, Mr Senior Nutrition Artist.'",
				m: 5, l: 5, a: -5, b: 0,
				r: "He very nearly purrs: 'At last, somebody with respect!' In his delight he simply presses 'Feed' and the printer works again. 'Thank you, Miller!'",
				d: ["Senior Nutrition Artist", "Mr Löffel's receipt printer was not working. I addressed him as 'Mr Senior Nutrition Artist', and in his delight he pressed a button, and it was the right one. He read the first receipt out to me. Two schnitzels."]
			},
			{
				t: "'Yes, Mr Cook, I'm on my way.'",
				m: 30, l: 0, a: 20, b: 5,
				r: "Silence. Then a roar: 'COOK?! I AM A NUTRITION ARTIST!' He slams the receiver down. You have to go over there and he keeps you waiting 20 minutes.",
				d: ["COOK?!", "Called Mr Löffel 'Mr Cook', on the phone, it was about his receipt printer. He is a Nutrition Artist. I had to go down and wait next to the sink for twenty minutes until he noticed me. He had noticed me at once."]
			},
			{
				t: "Hang up",
				m: 2, l: 5, a: 0, b: 10,
				r: "No lunch for you today; you steer clear of the canteen. Tomorrow you get the small ladle there. Mr Löffel does not forget a number that hung up on him.",
				d: ["The small ladle", "Mr Löffel from the canteen rang, his receipt printer was refusing to work, and I hung up. I did not go down at lunchtime. Kevin brought me a roll and said Mr Löffel had been asking after me, by my first name."]
			}
		]
	},
	{
		id: "call_elster_excel",
		char: "Frau Elster",
		title: "Frau Elster (Accounts)",
		text: "Sob... 'Mr Miller? My Excel spreadsheet has gone! Everything is black! I am pressing keys and nothing happens! I am so shaky today...'",
		opts: [
			{ 
				t: "Order a restart", 
				rep: { "Frau Elster": 2 },
				m: 5, l: 10, a: 10, b: 0, 
				r: "'Restart it. The button with the circle.' The screen comes back, the spreadsheet with it. She thanks you three times and then asks quietly where the spreadsheet was all that time.",
				d: ["The button with the circle", "Ms Elster's spreadsheet was gone, everything was black. Restart it, I said, the button with the circle. Then it was back. Where had it been all that time, asked Ms Elster, very quietly."]
			},
			{ 
				t: "'Have you raised a ticket?'", next: "path_excel_ticket", 
				rep: { "Frau Elster": -5 },
				m: 5, l: 5, a: 5, b: 5, 
				r: "She hangs up in tears. The spreadsheet is exactly as broken as before - only now she knows that IT is out of ideas as well.",
				d: ["Have you raised a ticket?", "Ms Elster cried on the phone, her spreadsheet was gone. I asked her for the ticket. She hung up. An hour later a ticket came in, in her handwriting, scanned."] 
			},
			{ 
				t: "Calm her down & check AutoSave", next: "path_excel_retterin",
				rep: { "Frau Elster": 5 }, 
				m: 20, l: -5, a: -10, b: 0, 
				r: "You talk her round. The file is back. She breathes out: 'Thank you! You are so kind. Just like my cat *Rüdiger*. He always senses it too when I am not well. Rüdiger is the only thing holding me up.'",
				d: ["Like Rüdiger", "Found Ms Elster's spreadsheet, it had been there all along, just behind another window. She cried. I was as kind as her cat, who always senses it too when she is not well. His name is Rüdiger."] 
			}
		]
	},
	{
		id: "call_manager_stress",
		title: "Project Manager 'High-Performance'",
		text: "QUICK! I need that export! The deadline was yesterday! If this does not come off I am jumping out of the window! I cannot take this pressure any more!",
		opts: [
			{
				t: "Insist on a ticket",
				m: 15, l: 0, a: 10, b: 0,
				r: "He starts to cry: 'PLEASE!'. You take pity and send the file after all. He thanks you curtly.",
				d: ["PLEASE", "Project Manager 'High-Performance' needed his export at once, and I wanted a ticket. Then he cried. I sent the file, without one. 'thanks', came back, in small letters and without a full stop."]
			},
			{
				t: "Send the file at once",
				m: 10, l: -5, a: 5, b: 0,
				r: "He breathes out heavily. 'Thank you. Phew. I need to come down off this. You know, all I really want to do is dance. That is my true passion. Not Excel.'",
				d: ["All he wants to do is dance", "Sent Project Manager 'High-Performance' his export at once. He breathed out for a long time. Then he told me that all he really wants to do is dance. I did not know what one says to that and asked what sort of dancing."]
			},
			{
				t: "Make him wait",
				m: 5, l: 5, a: 20, b: 10,
				r: "He shouts at you until the veins on his forehead are ready to burst. His blood pressure is critical. Hung up.",
				d: ["Made him wait", "Made the project manager wait for his export. He got louder and louder, and then you could hear somebody bringing him a glass of water. He shouted at the water as well."]
			}
		]
	},
	{
		id: "call_boss_pocket",
		char: "Dr. Wichtig",
		title: "Call from the Boss (Mobile)",
		text: "All you hear is rustling and wind noise. He must have dialled by accident. In the background you hear him boasting: '...those idiots at the firm. Paying €2 for that dishwater! When I set the machine up like this: you press *Espresso* and hold the *cup sensor* shut at the same time, and you get the *Premium Gold Roast* for free! Hahaha!'",
		opts: [
			{
				t: "Shout 'HELLO?!' down the line",
				rep: { "Dr. Wichtig": -5 },
				m: 2, l: 0, a: 10, b: 15,
				r: "Rumbling at the other end. 'WHO IS THAT?! MILLER?! ARE YOU EAVESDROPPING ON ME?!' He hangs up, furious. That was not a good idea.",
				d: ["MILLER?!", "The boss had rung me by accident, from his pocket, and I shouted 'HELLO?!' Was I eavesdropping on him. He had just been telling somebody what idiots we are."]
			},
			{
				t: "Listen quietly & hang up",
				m: 5, l: 5, a: -5, b: 0,
				next: "path_chef_kaffeetrick",
				r: "You hang up quietly. 'Espresso + hold the sensor'. That one you file away. Knowledge is caffeine.",
				d: ["Espresso and hold the sensor", "The boss rang me from his pocket and did not know it. He has set the coffee machine up so that it gives him the gold roast for nothing. Press espresso and hold the sensor. I hung up quietly and looked at my thumb."]
			},
			{
				t: "Hang up at once",
				m: 2, l: 0, a: 0, b: 0,
				r: "Better not to risk anything. You heard nothing (and learned nothing).",
				d: ["Heard nothing", "A call from the boss, only rustling, from his pocket. I hung up straight away. It was about coffee, I think, and about 'free'. I have been wondering ever since how that sentence went on."]
			}
		]
	},
	{
		id: "call_intern_mom",
		title: "Intern (On the Phone)",
		text: "The intern has forgotten to hang up. You can hear him talking to his mother: 'Yes Mum... No, I will not forget the password again... Yes, I changed it to the name of my golden hamster... 'Puschel123'... Yes, love you.'",
		opts: [
			{ 
				t: "Listen quietly & hang up", 
				m: 2, l: 5, a: 0, b: 0, 
				next: "path_puschel",
				r: "A golden hamster called Puschel123. Unprofessional, and worth knowing.",
				d: ["Golden hamster", "The intern had forgotten to hang up and was talking to his mother. His new password is the golden hamster. Puschel123. 'Yes, love you', he said. I hung up very carefully."] 
			},
			{ 
				t: "Laugh out loud", 
				m: 5, l: 0, a: -10, b: 5, 
				r: "He starts and hangs up. 'Were you listening in?!' He goes red as a beetroot and runs off.",
				d: ["Red as a beetroot", "The intern told his mother, on an open line, that his password is now called what the hamster is called. I could not help laughing out loud. He came over, red down to his collar, and left again without a word."] 
			}
		]
	},
	{
		id: "call_budget_cut",
		title: "The Finance Director",
		text: "Miller! Your department costs too much! I am cutting your budget for coffee and new mice! Start economising, or I will cut your post as well!",
		opts: [
			{
				t: "'Give my regards to the canteen manager...'",
				m: 5, l: 20, a: -20, b: -20,
				r: "Dead silence. Then he stammers: 'Er... I beg your pardon? Well... perhaps I have miscalculated. Budget doubled. We understand one another, Miller?' Blackmail works.",
				d: ["Regards to the canteen manager", "The finance director wanted to cut our coffee and our mice. I asked him to give my regards to the canteen manager. He then turned out to have miscalculated, in our favour, by double. When he hung up he said 'my dear fellow'."]
			},
			{
				t: "Shout at him",
				m: 5, l: 0, a: -10, b: 30,
				r: "That only makes it worse. Now he cuts the toilet paper as well.",
				d: ["The toilet paper as well", "Shouted at the finance director because he is cutting our coffee. He listened calmly and then added the toilet paper. You could hear the pen."]
			},
			{
				t: "Tell the CEO on him",
				m: 20, l: 0, a: 50, b: 50,
				r: "You report the affair. There is an enormous scandal. The atmosphere in the building is poisoned. Everybody hates Miller, the 'traitor'.",
				d: ["Reported", "Instead of arguing about the budget I told the CEO what is going on between the finance director and the canteen manager. Now the whole building knows. In the canteen it went quiet when I picked up my tray."]
			},
			{
				t: "Accept & beg",
				m: 10, l: -10, a: 20, b: 0,
				r: "He laughs: 'There you go.' Budget cut. From tomorrow you drink water.",
				d: ["Water", "The finance director cut our budget for coffee and mice, and I begged. 'There you go', he said. Only the left button on my mouse still works. I told Kevin that is on purpose."]
			}
		]
	},
	{
		id: "call_cup_holder",
		title: "The Cup Holder",
		text: "User Ms Plomp: 'My cup holder has snapped off! All I did was stand my big mug on it!' She means the CD drive.",
		opts: [
			{
				t: "Explain that it is a disc drive",
				m: 15, l: -5, a: 5, b: 0,
				r: "You explain it to her. She snorts: 'Then what is the hole in the middle for?! Bad design!' You give up.",
				d: ["The hole in the middle", "Ms Plomp's cup holder has snapped off, she means the CD drive. I explained it to her. Then what was the hole in the middle for. I could not think of anything, her mug really had fitted it exactly."]
			},
			{
				t: "Tape it shut",
				req: "tape",
				m: 10, l: 0, a: -5, b: -5,
				next: "path_plomp_tape",
				r: "You tape the tray shut with duct tape. 'There, now it's solid.' Problem 'solved'.",
				d: ["Now it is solid", "Ms Plomp stands her mug on the CD drive, and it snapped off. I taped it shut. 'There, now it is solid', I said. She put the mug on top of the computer and nodded."]
			},
			{
				t: "Hang up",
				m: 2, l: 5, a: 0, b: 5,
				r: "Click. Brrr. Brrr. The ticket will sort itself out (hopefully).",
				d: ["The cup holder", "A Ms Plomp rang, the cup holder on her computer had snapped off. I hung up. After lunch she rang again, she was now using a colleague's, and that one did not hold either."]
			}
		]
	},
	{
		id: "call_internet_deleted",
		title: "Internet Deleted",
		text: "Mr Panic on the phone: 'I HAVE DELETED THE INTERNET! The blue E is gone! Is Google gone for everybody now?!'",
		opts: [
			{
				t: "Restore the icon",
				m: 10, l: -5, a: -5, b: 0,
				r: "You drag the shortcut back out of the recycle bin. He weeps with joy: 'You are a magician!'",
				d: ["The blue E", "Mr Panic had deleted the internet, the blue E was gone. Was Google gone for everybody now. I pulled it out of the recycle bin. He wept with joy and called over to his colleagues that it was working again."]
			},
			{
				t: "'Yes, it is all gone.'",
				m: 5, l: 10, a: -10, b: 15,
				r: "You say: 'You will have to buy the internet again. That will be €50.' He believes it, in a panic. Cruel, but funny.",
				d: ["Fifty euros", "Told Mr Panic that the internet was deleted, for everybody, and that a new one costs fifty euros. He did not laugh. He asked whether he could transfer it or whether I needed cash."]
			},
			{
				t: "Read the manual out to him",
				req: "manual",
				m: 20, l: 5, a: -10, b: 0,
				r: "You open the manual at 'Desktop icons' and read aloud, in a calm bedtime voice. After two pages you hear steady breathing. He has fallen asleep. You set the receiver down quietly and close the ticket as 'resolved by calm'.",
				d: ["Resolved by calm", "Mr Panic had deleted the blue E, and I read to him from the manual, 'Desktop icons', two pages. Then there was steady breathing on the line. I hung up in a whisper."]
			}
		]
	},
	{
		id: "call_boss_tunnel",
		char: "Dr. Wichtig",
		title: "Dr. Wichtig in the Tunnel",
		text: "The CEO rings. Static. Horns. 'Miller! ...important! ...have to immediately... *KCHHH* ...the costs... *KRRRK* ...cut?!'",
		opts: [
			{
				t: "Scream 'HELLO?!' into the phone",
				rep: { "Dr. Wichtig": -5 },
				m: 10, l: -5, a: 5, b: 10,
				r: "You bellow into the phone. He is annoyed by your incompetence. 'Miller, go and buy yourself a better mobile!'",
				d: ["Buy yourself a better mobile", "Dr Wichtig rang from a tunnel and asked me something, and all I heard was 'costs' and 'cut'. I screamed 'HELLO?!' I should buy myself a better mobile. It was the landline."]
			},
			{
				t: "Say 'Yes, sir' blind and nod along", next: "path_tunnel_ja",
				rep: { "Dr. Wichtig": 10 },
				m: 5, l: 5, a: 20, b: -10,
				r: "You say 'Yes, sir!'. The line drops. Later you find out what he had asked: 'Shall I cut the IT budget?' Congratulations, own goal - and your 'yes, sir' is now a matter of record.",
				d: ["Yes, sir", "Dr Wichtig asked me something from inside a tunnel, and I said 'Yes, sir'. What I had understood was 'costs' and 'cut'. Then the line dropped. I am sitting here putting it together."]
			},
			{
				t: "Just hang up - blame the tunnel", next: "path_tunnel_klick",
				m: 2, l: 0, a: 0, b: 5,
				r: "You cut the call off mid-static. On a connection like that he will put it down to the tunnel - what else. Physics, for once, is on your side.",
				d: ["In the tunnel", "The boss rang from a tunnel, there was static, and I hung up in the middle of a sentence. He will think it was the tunnel. I kept the phone covered for a while, with my hand."]
			}
		]
	},
	{
		id: "call_kevin_microsoft",
		char: "Kevin",
		title: "Kevin's Ticket",
		text: "Kevin has rung Microsoft about a 'stuttering mouse'. He hands you the receiver. A support worker (very strong accent) speaks fast: 'Sir, kindly do the needful and truncate the production database logs to fix latency, okay?'",
		opts: [
			{
				t: "To Kevin: 'Yeah, do what he says'",
				rep: { "Kevin": -5 },
				m: 10, l: 10, a: 0, b: 40,
				r: "Kevin types 'TRUNCATE DATABASE'. Bang. The customer database is empty. The mouse is still stuttering. This is going to be a catastrophe!",
				d: ["TRUNCATE", "Kevin's mouse was stuttering, so he rang Microsoft, and the man there wanted the database emptied. 'Do what he says', I said, I was busy with something else. All the customers are gone. The mouse still stutters."]
			},
			{
				t: "Take the receiver & 'NO! STOP!'",
				rep: { "Kevin": 10 },
				m: 15, l: -5, a: 10, b: -5,
				r: "You scream at the support line and hang up. Kevin looks baffled. You have just saved the company.",
				d: ["NO! STOP!", "Kevin had Microsoft on the phone about a stuttering mouse, and the man wanted us to empty the customer database. I took the receiver out of his hand and screamed. Kevin had already typed the command. His finger was on Enter."]
			},
			{
				t: "Put the call back through to Kevin",
				rep: { "Kevin": 3 },
				m: 5, l: 0, a: -5, b: 0,
				r: "Kevin restarts the PC. The problem is gone. The database is still alive. Lucky escape.",
				d: ["Restarted, the mouse", "Kevin rang Microsoft about his mouse, and I let him get on with it. He was supposed to empty the production database. He restarted the PC instead, he can do that by now. I only read about it afterwards in the log, and sat down."]
			}
		]
	},
	{
		id: "call_password_caps_1",
		title: "Password Not Working",
		text: "A user on the phone: 'My password does not work! I am typing it in exactly! Capital A, small b...' In the background you can hear him hammering aggressively at the keys. He is snorting with rage.",
		opts: [
			{ 
				t: "'Would you try it once more, please...'", 
				m: 25, l: 15, a: -15, b: 5, 
				r: "You have him type the password another 20 times. 'Nice and calmly now.' You sip your coffee and enjoy his suffering at leisure. Your morning becomes a great deal more relaxed - and people like him do enjoy writing complaint emails afterwards with the boss in CC.",
				d: ["Nice and calmly", "Somebody kept typing his password wrong, twenty times, and each time I said: nice and calmly. My coffee was just right. At fifteen he began to insult the letters, one at a time."] 
			},
			{ 
				t: "'Is there a little light on, by any chance?'", 
				next: "caps_solved",
				m: 5, l: -5, a: 5, b: -5, 
				r: "It goes dead quiet at the other end. 'Oh... er... yes. It works now.' A classic layer 8 fault. You make a note of the name for later.",
				d: ["A little light", "His password did not work, he was typing it in EXACTLY. Was there a little light on, by any chance, I asked. Nothing for a long time. 'It works now', he said, and it sounded as though I had been the one who switched it on."] 
			},
			{ 
				t: "Reset it and hang up", 
				req: "admin_pw", 
				m: 10, l: 0, a: 0, b: 0, 
				r: "You reset it to 'Start123!' in irritation. He thanks you and sticks the new password straight onto his monitor. Security: nil. Ticket: closed.",
				d: ["Start123!", "The password did not work, so I set it to 'Start123!' and hung up. He stuck it to his monitor. I know that because he sent me a photo of it, by way of thanks."] 
			}
		]
	},
	{
		id: "call_password_caps_2",
		title: "The Question of Blame",
		reqStory: "caps_solved",
		text: "The same user as before, second attempt. The panic from earlier now has defiance underneath it. 'Listen, ever since you did that thing with the little light, my mouse pointer has been much slower! You changed something!'",
		opts: [
			{ 
				t: "'Caps Lock has nothing to do with the mouse.'", 
				m: 15, l: -10, a: 5, b: 5, 
				r: "You patiently explain computer architecture to him. He is not listening. 'I would rather restart before you break anything else.' He thinks you are incompetent. He also leaves you alone.",
				d: ["Nothing to do with the mouse", "The man with the Caps Lock key rang again. Because I explained the little light to him {since}, his mouse pointer is now slow. I set out for him how a computer is put together. He would rather restart, he said, before I broke anything else."] 
			},
			{ 
				t: "'I will recalibrate the sensor...'", 
				m: 5, l: 10, a: -10, b: 0, 
				r: "You tap your space bar silently and say 'Beep'. The user moves the mouse. 'Wow! Much better! Thanks!' The placebo works in IT as well: peace is saved, and you touched nothing.",
				d: ["Beep", "The Caps Lock man's mouse had supposedly got slower. I am recalibrating the sensor, I said, and then 'Beep'. 'Much better!', he cried. To be on the safe side I said 'Beep' once more."] 
			},
			{ 
				t: "'No, you are imagining it.'", 
				rep: { "Dr. Wichtig": -2 },
				m: 5, l: 0, a: 10, b: 15, 
				r: "'The cheek of it! I am reporting this to your boss!' The call ends with a bang down the line. His complaint is probably already on its way upstairs. Your pride, on the other hand, is intact. Something has to be.",
				d: ["You are imagining it", "Told the Caps Lock man that he is imagining the slow mouse. The cheek of it, he was reporting that to the boss. Then there was a bang down the line, twice, the first time he must have missed the cradle."] 
			}
		]
	},
	{
		id: "call_mouse_in_printer",
		char: "Gabi",
		title: "Printer Making Noises",
		text: "Reception: 'The printer squeaks so strangely while it prints.' You can hear it in the background, and it does: a high, rhythmic squeak, in time with the pages.",
		opts: [
			{
				t: "Threaten it with the hammer",
				req: "hammer",
				rep: { "Gabi": 2 },
				m: 10, l: 0, a: 10, b: 0,
				r: "You put the hammer down beside the printer where it can be seen. It prints quietly from then on. Machines know fear.",
				d: ["The hammer next to it", "The printer on Reception was squeaking. I put the hammer down next to it and said nothing. After that it printed quietly. Gabi has left it lying there, with the handle towards her."]
			},
			{
				t: "Go over & have a look",
				rep: { "Gabi": 5 },
				m: 15, l: -5, a: 0, b: -5,
				next: "path_maus_hof",
				r: "There was a mouse in the paper tray. It is alive. You let it go in the courtyard. Gabi thinks you are marvellous.",
				d: ["A mouse", "There was a mouse in the paper tray of Gabi's printer, a real one. I carried it out to the courtyard in an empty toner box. It turned round once more. The box now has a hole in it and smells of cheese, and that is not mine."]
			},
			{
				t: "Ignore it",
				rep: { "Gabi": -5 },
				m: 5, l: 5, a: 5, b: 5,
				r: "The squeaking stops eventually. The printout is smeared red. You would rather not know.",
				d: ["Did not look", "Something was squeaking in the printer on Reception, and I left it. At some point it stopped. There was a red streak on the last sheet. I put it in the tray face down."]
			}
		]
	},
    {
        id: "call_scam_microsoft",
        title: "Microsoft Support (India)",
        startNode: "root",
        nodes: {
            root: {
                text: "'Hello Sir. This is Windows Support. Your computer has virus. Please install TeamViewer.'\n\nClassic scam.",
                opts: [
                    { t: "Play along & waste his time", next: "troll" },
                    { t: "Bellow at the caller", next: "rage" }
                ]
            },
            troll: {
                text: "You pretend that what you have is not a PC but a microwave. You string him along for 20 minutes.",
                opts: [
                    { t: "He hangs up, furious.", next: "res_fun" }
                ]
            }
        },
        results: {
            res_fun: { txt: "For twenty minutes you have been trying to install remote support on a microwave. He finishes by screaming that you are the stupidest human being alive, and rings off. Rarely has an insult made you so happy.", d: ["Remote support on a microwave", "A man from 'Windows Support' wanted to get onto my computer. I do not have one, only a microwave, I said, and we spent twenty minutes looking for the Start menu. At 'defrost' he screamed."], m: 20, l: 10, a: -10, b: 0 },
            rage: { txt: "You bellow three floors' worth of frustration into the receiver. The scammer hangs up out of boredom - to him you are call 400 today. Your colleagues, on the other hand, adjust their headphones and look extremely busy.", d: ["Three floors of frustration", "Bellowed at a scammer from 'Windows Support', properly loud. He hung up out of boredom. Everybody in the office had headphones on afterwards, and Holger's were not plugged into anything."], m: 5, l: 0, a: 5, b: 5 }
        }
    },
        {
        id: "call_waiting_hell",
        title: "The Queue",
        text: "You are stuck in the queue at the internet provider. 'Your call is important to us...' for 45 minutes now. The music is making you aggressive.",
        opts: [
            {
                t: "Wait & seethe",
                m: 60, l: 15, a: 20, b: 0,
                r: "After 60 minutes in the queue the other end hangs up. The imprint of your teeth in the edge of the desk is there to stay. As a monument.",
                d: ["The edge of the desk", "Sixty minutes in the provider's queue, then they hung up. There are teeth in the edge of my desk. They are mine. You can make out where the crown is."]
            },
            {
                t: "Shout at the receiver",
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 0, a: 10, b: 10,
                r: "You scream at the phone: 'PICK UP, DAMN IT!' Of all moments, that is when the boss turns into the corridor, slows his step and shakes his head. Not a word. The head shake is enough.",
                d: ["PICK UP", "I had been stuck in the queue for forty-five minutes and screamed at the phone. At that moment the boss turned into the corridor. He slowed down, shook his head and walked on. My call is important to them."]
            },
            {
                t: "Use the bubble wrap",
                req: "bubble_wrap",
                m: 45, l: 10, a: -20, b: 0,
                r: "You pop the bubbles in time with the hold music. It makes the horror bearable.",
                d: ["In time", "Popped bubble wrap in the provider's queue, always on the first beat. After an hour the sheet was finished. Kevin asked whether we are doing that again next week."]
            }
        ]
    },
    {
        id: "call_aluhut_1",
        title: "Mr Tinfoil (Purchasing)",
        text: "A whisper: 'Mr Miller? My mouse is blinking in Morse code! Management is listening in on me! Switch off the microphone in the mouse!'",
        opts: [
            {
                t: "'That is only the sensor.'",
                m: 15, l: -10, a: 20, b: 0,
                r: "He argues about 5G radiation for 15 minutes. You lose the will to live.",
                d: ["5G", "Mr Tinfoil from Purchasing thinks his mouse is blinking in Morse code. The sensor, I said. Then we talked about 5G, for fifteen minutes. Every now and then I looked at my own. It blinks too."]
            },
            {
                t: "'Countermeasures initiated.'",
                next: "aluhut_trust",
                m: 5, l: 10, a: -5, b: 5,
                r: "He breathes out. 'At last, an ally! Cover name: the Owl.'",
                d: ["Cover name: the Owl", "Told Mr Tinfoil on the phone that countermeasures had been initiated, because his mouse is sending Morse. He breathed out. The cover name is the Owl. I wrote it down, which was probably my first mistake."]
            }
        ]
    },
    {
        id: "call_aluhut_2",
        title: "Mr Tinfoil (Again)",
        reqStory: "aluhut_trust",
        text: "'This is the Owl. The printer... it prints invisible watermarks. I can see them under UV light. They are scanning my thoughts!'",
        opts: [
            {
                t: "'You are out of your mind.'",
                m: 5, l: -5, a: 10, b: -5,
                r: "'So you are one of THEM as well?!' He bellows into the phone. Your ear rings.",
                d: ["One of them", "The Owl rang, his printer is printing invisible marks. You are out of your mind, I said. So I was one of THEM as well. My ear was still ringing long after he had gone, and he would certainly have known why."]
            },
            {
                t: "'Tinfoil round your head.'",
                m: 5, l: 15, a: -10, b: 0,
                r: "'Genius! A Faraday cage for the cortex! Thank you. Owl out.' Problem creatively solved.",
                d: ["For the cortex", "The Owl has found watermarks under UV light that scan his thoughts. Tinfoil round your head, I said. At lunchtime he came through the canteen. It was very neatly folded, with a brim."]
            }
        ]
    },
    {
        id: "call_erna_1",
        title: "Erna (Reception)",
        text: "'Oh, Mr Miller... I have closed the internet. The window with the blue 'e'. I cannot find my way back.'",
        opts: [
            { 
                t: "Go over and create an icon",
                next: "erna_friend",
                m: 25, l: -15, a: -10, b: -5,
                r: "You walk over. Erna beams: 'You are an angel! Here, have a sweet.'",
                d: ["A sweet", "Erna on Reception had closed the internet and could not find her way back. I went over and put the blue E back for her. I got a sweet, eucalyptus, the wrapper had been open once before."]
            },
            { 
                t: "Take remote control, grudgingly",
                m: 15, l: 0, a: 20, b: 0,
                r: "She does not understand 'double click'. 'I am clicking and nothing happens!' You bite the edge of your desk.",
                d: ["I am clicking and nothing happens", "Tried to get Erna's blue E back for her remotely. Double click, I said. She clicked, then she waited, then she clicked again. After ten minutes I had the edge of the desk in my mouth."]
            }
        ]
    },
    {
        id: "call_erna_2",
        title: "Erna (Baking Emergency)",
        reqStory: "erna_friend",
        text: "'Emergency! I wanted to print my recipe, but it says PC LOAD LETTER. I have put the letter in the tray and it will not take it!'",
        opts: [
            { 
                t: "'The printer is on a diet.'",
                m: 5, l: 15, a: -5, b: 5,
                r: "She giggles. 'The rascal!' Nothing is fixed. You have peace and quiet.",
                d: ["The printer is on a diet", "Erna wanted to print a cake recipe, and the printer was asking for Letter paper. It is on a diet, I said. She giggled and spoke to it kindly. When I came past, there was a biscuit on the paper feed."]
            },
            { 
                t: "Explain it patiently",
                m: 10, l: -5, a: 0, b: 0,
                r: "'Ohhhh, I see!' She laughs heartily. Her laugh is infectious.",
                d: ["Ohhhh, I see", "Explained to Erna what PC LOAD LETTER means. She had put a letter in, with a stamp on it. 'Ohhhh, I see!', she said and laughed, and I had to laugh too, and then Gabi came past and asked what was going on."]
            }
        ]
    },
    {
        id: "call_time_1",
		// The one event whose speaker is the player himself. His name is the
		// only one in data_chars.js that gets translated, so it cannot be its
		// own key - see src/engine/chars.js.
		char: "PLAYER",
        title: "A Call from the Past",
        text: "Static. 'This is Miller! I am warning myself! Do NOT install the update on Tuesday! Do you hear me?!'",
        opts: [
            { 
                t: "'What year?'",
                next: "time_loop",
                m: 10, l: -5, a: 0, b: 0,
                r: "'2025! Before it all burned! Do not do i...' *Beeep*.",
                d: ["What year?", "Somebody rang who was called Miller and had my voice. I am not to install the update on Tuesday. 'What year?', I asked. Twenty twenty-five. Then he was gone, in the middle of a word."]
            },
            { 
                t: "Hang up with a 'nutter'",
                m: 2, l: 0, a: 0, b: 0,
                r: "You hang up. Probably Kevin with a voice changer. All the same, you put a small question mark next to Tuesday's update in the calendar. Just in case.",
                d: ["A question mark", "I rang to warn myself. About the update on Tuesday. Nutter, I said and hung up, that was bound to be Kevin. In the calendar I drew a small question mark after 'Tuesday'."]
            }
        ]
    },
    {
        id: "call_time_2",
        title: "The Update",
        reqStory: "time_loop",
        text: "Your PC reports: 'Critical update available'. The phone rings again. Silence.",
        opts: [
            { 
                t: "Cancel the update",
                m: 15, l: 0, a: -5, b: -10,
                r: "You cancel. The PC runs stably. The phone stops flashing. Nobody rings, nobody asks — the highest form of praise in this building.",
                d: ["Cancelled", "The PC wanted a critical update, and the phone rang, and nobody said anything. I cancelled. After that it stopped ringing. I said a quick 'thank you' into the receiver, just in case."]
            },
            { 
                t: "Install the update",
                m: 45, l: -20, a: 50, b: 30,
                r: "BLUE SCREEN OF DEATH. Everything crashes! The server room is on fire! You need 45 min for the restore.",
                d: ["I had warned myself", "Installed the update I had rung myself about {since}. Everything blue, and the server room was on fire. Forty-five minutes. Afterwards I tried to ring myself back. It was engaged."]
            }
        ]
    },
    {
        id: "call_recruit_1",
        title: "Unknown (London)",
        startNode: "root",
        nodes: {
            root: {
                text: "'Good morning Mr Miller! This is John from 'Silicon Valley Stars'. Do you have a moment?'\n\nHe talks extremely fast, and every third word is a noun he has turned into a verb.",
                opts: [
                    { t: "Sorry, no English.", next: "no_english" },
                    { t: "Yes! Get me out of here!", next: "yes_job" },
                    { t: "I love my boss Dr Wichtig.", next: "loyal" }
                ]
            },
            no_english: {
                text: "'Oh, shame. I speak German as well. Do you want more money?'",
                opts: [
                    { t: "Money? Yes.", next: "res_money" }
                ]
            },
            yes_job: {
                text: "'Excellent! Can you hack the Pentagon?'",
                opts: [
                    { t: "Sure, easy.", next: "res_hacker" },
                    { t: "No, I fix printers.", next: "res_printer" }
                ]
            },
            loyal: {
                text: "'Wow. Stockholm syndrome? Okay, bye.' *Click*",
                opts: [
                    { t: "Ah well.", next: "res_nothing" }
                ]
            }
        },
        results: {
            res_money: { txt: "He sends you an offer. You use it in your next salary negotiation.", d: ["John from London", "A recruiter from London rang and asked whether I want more money. He speaks German as well. Yes, I said. The offer is in my drawer now, and I have left the drawer open in case the boss walks past."], m: 15, l: 5, a: -10, b: 5 },
            res_hacker: {
                txt: "'Wow. Confidence. We like that.' He promises to be in touch. Afterwards you wonder for a moment who else listens in on conversations like that. Nobody, surely.",
                d: ["Sure, easy", "John from London wanted to know if I can hack the Pentagon. 'Sure, easy,' I said. He liked that. There were two clicks on the line when he hung up. There is usually one."],
                m: 10, l: 0, a: -10, b: 15,
                next: "fbi_watch"
            },
            res_printer: { txt: "The line is dead before you finish the sentence. Silicon Valley wants visionaries, not people who know where the paper jam sits inside a copier. You would still rather not see their servers.", d: ["I fix printers", "I nearly went to Silicon Valley. The man on the phone asked if I can hack the Pentagon and I told him I fix printers. Then came the engaged tone. I went across the corridor, ours had a paper jam."], m: 5, l: 0, a: 0, b: 0 },
            res_nothing: { txt: "'Okay, bye' was the whole of the leaving interview. You stay where you are: underpaid, and at least aware of where the coffee machine stands. Loyalty has its price, and you pay it monthly.", d: ["Stockholm syndrome?", "Told a headhunter from London that I love my boss. 'Stockholm syndrome?' he asked, and then he was gone. I had meant it as a joke. The boss was just passing and gave me a nod."], rep: { "Dr. Wichtig": 2 }, m: 5, l: -5, a: 5, b: -5 }
        }
    },
    {
        id: "call_fbi_1",
        reqStory: "fbi_watch",
        title: "Security Authority",
        startNode: "root",
        nodes: {
            root: {
                text: "'Good afternoon. We have been monitoring your call with 'John'. Are you really planning an attack on the Pentagon?'\n\nThe voice is cold and mechanical.",
                opts: [
                    { t: "That was a joke!", next: "joke" },
                    { t: "Hang up & eat the SIM card", next: "paranoid" }
                ]
            }
        },
        results: {
            joke: { txt: "'Humour. I see. They all say that.' The line clicks twice, then the call is over. From midday on, every web page loads noticeably slower. That could be coincidence. It does not feel like coincidence.", d: ["Humour. Understood", "An authority asked whether I really intend to attack the Pentagon, which is what I had claimed {since} on the phone. A joke, I said. 'Humour. Understood.' Web pages load more slowly now, and now and then the line clears its throat."], m: 20, l: -10, a: 20, b: 0 },
            paranoid: { txt: "The SIM card tastes of electronics and bad decisions. There is no evidence left, but there is a crunch as you chew and the realisation that panic is a poor adviser. The landline still works, by the way.", d: ["The SIM card", "An authority had been listening in on my chat with John. I hung up and ate the SIM card. It crunches. Then the landline rang, and a voice asked whether we had been cut off."], m: 5, l: -20, a: 50, b: 0 }
        }
    },
    {
        id: "call_pizza_wrong",
        title: "Luigi's Pizza",
        startNode: "root",
        nodes: {
            root: {
                text: "'Hello? I am downstairs. 15 'Quattro Stagioni' pizzas for IT? The lift is broken, can you come down?'\n\nYou have not ordered anything. But you can smell it from up here.",
                opts: [
                    { t: "'Wrong number.'", next: "res_honest" },
                    { t: "Shout 'On my way!' and grab the pizzas", next: "steal_pizza" }
                ]
            },
            steal_pizza: {
                text: "You hurry downstairs. The delivery man is stressed. 'Here you go, €150. Already paid by PayPal.'",
                opts: [
                    { t: "Take the pizzas & run", next: "res_food_coma" }
                ]
            }
        },
        results: {
            res_honest: { txt: "The delivery man swears and goes away again. Your stomach rumbles.", d: ["Fifteen Quattro Stagioni", "A man stood downstairs with fifteen pizzas for IT, and I told him I had not ordered any. He swore and carried them back to the car. I watched from the window. It took him three trips."], m: 2, l: 0, a: 5, b: 0 },
            res_food_coma: {
                txt: "You hand the pizzas round the office. You are the hero. But after 4 slices you slip into a food coma.",
                d: ["Four slices", "Fifteen pizzas arrived for IT, paid for by somebody who was not me. I handed them round the office. After the fourth slice I woke up with my forehead on the keyboard. The ticket had a line of Gs in it."],
                m: 45, l: 20, a: -20, b: -10
            }
        }
    },
    {
        id: "call_pw_reset_grind",
        title: "Password Amnesia",
        text: "Ms Jablonski from Purchasing. 'My password doesn't work any more! It was working yesterday! I did NOTHING!'",
        opts: [
            {
                t: "'Try pressing the key above Shift.'",
                m: 5, l: -5, a: 5, b: 0,
                r: "'Oh! The little light has gone out! Now it works!' She thanks you at length. A small victory over stupidity.",
                d: ["One light fewer", "Ms Jablonski's password had stopped working, and she had done NOTHING. The key above Shift, I said. 'Oh!' she said. Then she asked me to stay on the line until she was really in, and we waited together."]
            },
            {
                t: "Reset it by hand & spell it out",
                m: 10, l: -10, a: 10, b: -5,
                r: "You reset it to 'Start123!' and spell it out to her three times. 'Capital S for sugar...' It is excruciatingly dull, and it is productive.",
                d: ["S for sugar", "Spelled 'Start123!' out to Ms Jablonski three times. Capital S for sugar. Brown or white, she wanted to know. At the exclamation mark we started again from the top."]
            },
            {
                t: "'Use the self-service portal.'",
                m: 2, l: 5, a: -5, b: 5,
                r: "'But that is so complicated!' You email her the link and simply hang up. You kept your calm, and you were lazy.",
                d: ["Self-service", "Ms Jablonski had forgotten her password, so I sent her the link to the portal and hung up. To open the portal you need the password. That came to me on the stairs."]
            }
        ]
    },
    {
        id: "call_excel_hell",
        title: "Cell Terror",
        text: "Wuttke from Financial Control. 'Now look here, my VLOOKUP formula returns #N/A. The system is broken! The database is down! Repair it!'",
        opts: [
            {
                t: "'The server is just restarting.'",
                m: 2, l: 5, a: -5, b: 0,
                r: "'Ah, I see! Then I shall wait.' He hangs up, satisfied. Nothing has been done and quiet has been bought.",
                d: ["Then I shall wait", "Wuttke's VLOOKUP found nothing, therefore the server was broken. It is just restarting, I said. 'Then I shall wait.' An hour later he rang to say it was better now. I thanked him."]
            },
            {
                t: "'You are searching the wrong column.'",
                m: 15, l: -15, a: 15, b: -5,
                r: "You have to explain Excel to him. Over the phone. It drags on like a year-end close. He barely follows any of it. Your brain cells die off one by one; the problem, however, is solved.",
                d: ["The wrong column", "Explained Excel over the phone to Wuttke from Financial Control. He was searching column C, and it was in D. Could one not rename them, he asked, D to C. I coloured in squares on my pad, four rows of them."]
            },
            {
                t: "'That is user error.'",
				rep: { "Dr. Wichtig": -2 },
                m: 2, l: 5, a: 5, b: 10,
                r: "Wuttke snorts: 'And this is what we pay you for?!' Then the line is dead. The boss will be asking before long why Financial Control is having 'technical problems'.",
                d: ["#N/A", "User error, I called it, when Wuttke's formula found nothing. And this is what they pay me for?, he asked, and hung up. In the corridor he now greets me with his chin."]
            }
        ]
    },
    {
        id: "call_nato_1",
        title: "The Alphabet of Horror",
        startNode: "root",
        nodes: {
            "root": {
                text: "Ms Jablonski has to spell a temporary password out to you. 'Right, the password is: A for... apple. C for... Ceylon? Or Z? No, hold on, C for chameleon!'\n\nYou can feel yourself losing valuable years of your life, slowly but surely.",
                opts: [
                    { t: "'Do you mean C for Charlie?'", next: "nato_c" },
                    { t: "'Just read me the whole word.'", next: "nato_word" }
                ]
            },
            "nato_c": {
                text: "She snorts. 'Charlie? There is no C in Charlie, that is a CH! Never mind. Next letter: Y for... Y. And then Q for... quark.'",
                opts: [
                    { t: "Recite the actual NATO alphabet", next: "res_nato_teach" },
                    { t: "Bear the pain and listen", next: "res_nato_suffer" }
                ]
            },
            "nato_word": {
                text: "'The whole word? It is not a word. It is: A, C, Y, Q, 7, special character. But hold on, the Y could be a V. My handwriting is dreadful.'",
                opts: [
                    { t: "Just reset the password outright", req: "admin_pw", next: "res_nato_reset" },
                    { t: "Hang up and weep", next: "res_nato_hangup" }
                ]
            }
        },
        results: {
            "res_nato_teach": { txt: "You spend 10 minutes explaining 'Alpha, Bravo, Charlie'. At the end she calls you a smart arse. But the password is right.", d: ["Smart arse", "Ms Jablonski was spelling me a password, C for chameleon. For ten minutes I taught her Alpha, Bravo, Charlie. 'Smart arse,' she said. Sierra, I said, and that was when she hung up."], m: 15, l: -5, a: 15, b: -5 },
            "res_nato_suffer": { txt: "After a full 20 minutes you have the 8-character password assembled. Your temper is through the roof, your will is broken.", d: ["Q for quark", "Eight characters, twenty minutes. Ms Jablonski spelled me a password, C for Ceylon, Y for Y, Q for quark. I said 'yes' every time. By the end my pencil was in two parts."], m: 20, l: -5, a: 30, b: -10 },
            "res_nato_reset": { txt: "You irritably reset it to 'Welcome123!' by master override. No time for this alphabet soup.", d: ["Welcome123!", "Ms Jablonski could not read her own handwriting, the Y was possibly a V. I reset the password to 'Welcome123!'. She wrote it down. I could hear her hesitate over the three."], m: 5, l: 10, a: 5, b: -5 },
            "res_nato_hangup": { txt: "You hang up without another word. You cannot do this today. The ticket stays open and is guaranteed to escalate later.", d: ["Put down without a word", "C for chameleon, said Ms Jablonski, or was it a Z. I laid the receiver down, very gently, and went to the window. Egon was sweeping the yard. The ticket is still open."], m: 2, l: 10, a: 0, b: 15 }
        }
    },
    {
        id: "call_any_key_1",
        title: "The Mysterious Key",
        text: "A desperate call from Management. 'Miller! My update has hung! The system is completely blocked. It says: PRESS ANY KEY TO CONTINUE.\n\nI have tried the CTRL key, the ALT key, I have even pressed F12! WHERE THE HELL IS THIS ANY KEY?!'",
        opts: [
            {
                t: "'Just press the space bar.'",
                m: 5, l: 0, a: 15, b: -5,
                r: "You hear a loud slap (he brings the flat of his hand down on the space bar). 'Oh. It has moved on. Why do they not just write that, then?!' Another stupid ticket closed with distinction.",
                d: ["The space bar", "Somebody in Management was looking for the ANY key. The space bar, I said, and then I heard him hit it with the flat of his hand. 'Why do they not just write that?' I had no answer to give him."]
            },
            {
                t: "'You will have to order one first.'",
                m: 5, l: 10, a: -10, b: 20,
                r: "He gasps for air. 'What a shambles of a firm! Order a keyboard with an Any key immediately! Priority shipping!' You have just burned €100 of budget on a joke. The boss will weep.",
                d: ["Keyboard with Any key", "PRESS ANY KEY, it said, and somebody in Management could not find it. You have to order one, I said. He ordered one, priority. A hundred euros. The supplier has written back to ask if we want the German layout."]
            },
            {
                t: "'I will press Enter for you.'",
                m: 5, l: 5, a: 20, b: -10,
                r: "You use the remote session, press the Enter key ONCE on your own keyboard and close the connection. You have relieved a highly paid executive of the burden of pressing a key. Sad, but maximally efficient.",
                d: ["Enter, once", "Pressed Enter for somebody in Management, remotely, because he could not find the ANY key. He waited and watched. 'Could you do that again?' he asked. The next message had just come up."]
            }
        ]
    },
    {
        id: "call_physical_window_1",
        title: "A Draught in the System",
        startNode: "root",
        nodes: {
            "root": {
                text: "Ms Schulze rings: 'Mr Miller, my PC is extremely slow. And these little advert pictures keep popping up!'\n\nOne look at the remote session and you have it. Too many browser tabs open.",
                opts: [
                    { t: "'Could you close all the windows, please.'", next: "window_closed" },
                    { t: "Start the remote session without a word", next: "res_remote_fix" }
                ]
            },
            "window_closed": {
                text: "You hear her put the receiver down. Squeaking and banging in the background. Then she picks the receiver up again.\n\n'Right, all done! But it is getting terribly stuffy in here now. Does the fresh air really help against viruses?'",
                opts: [
                    { t: "'I meant on the COMPUTER!'", next: "res_facepalm" },
                    { t: "'Yes, that keeps the viruses out.'", next: "res_troll_window" }
                ]
            }
        },
        results: {
            "res_remote_fix": { txt: "You click the 50 open browser windows shut over the remote session. The PC runs again. You have spared yourself a spectacularly stupid conversation and closed the ticket professionally.", d: ["Fifty windows", "Ms Schulze's computer was slow, she had fifty windows open. I closed them from here, one after another. The last one said 'stuffy air in office what to do'."], m: 5, l: -5, a: 5, b: -5 },
            "res_facepalm": { txt: "You have to labour through the difference between glass windows and digital ones. Brain cells perish; the support, however, was exemplary.", d: ["All the windows", "Would you close all your windows, I said to Ms Schulze, and then I heard squeaking and banging. I meant the ones on the computer. We talked it through. At the end she asked if she could open the others again now."], m: 15, l: -5, a: 10, b: -10 },
            "res_troll_window": { txt: "Ms Schulze is now sweating in her own office. The PC is still just as slow, but she has stopped complaining. Unprofessional, and quiet.", d: ["Against viruses", "Ms Schulze closed all her windows for me, the glass ones. Does that help against viruses, she asked. Yes, I said. The computer is as slow as ever. When I passed her door the pane had steamed up."], m: 5, l: 10, a: -10, b: 5 }
        }
    },
    {
        id: "call_markus_ambush_1",
		char: "Markus",
        title: "Ambush on Speakerphone",
        text: "You answer. Instead of a greeting you get Markus's loud, extremely friendly 'sales voice', with a slight echo on it. He has put you on speakerphone!\n\n'Ah, and here is our Head of IT, Mr Miller! Mr Miller, would you just confirm for Mr Tanaka of the major bank: our new database can render incoming faxes as a 3D hologram in real time, via blockchain, absolutely correct?'\n\nDead silence in the meeting room. You can hear the investors breathing.",
        opts: [
            {
                t: "'Naturally! Runs extremely agile!'",
                rep: { "Markus": 5, "Dr. Wichtig": 5 },
                m: 5, l: -5, a: 20, b: -10,
                r: "Markus crows: 'You see, Mr Tanaka? German engineering!' The deal is in the bag. Markus and the boss adore you. Your problem: by tomorrow morning you have to program a fax hologram. The sack moves closer.",
                d: ["Fax as a hologram", "Markus put me on speaker and promised a Mr Tanaka that our database shows faxes as holograms. Naturally, I said. The contract is signed. I have until tomorrow morning and a torch."]
            },
            {
                t: "The truth: 'That is a physical impossibility.'",
                rep: { "Markus": -10, "Dr. Wichtig": -10 },
                m: 10, l: 0, a: -10, b: 30,
                r: "Murmuring down the line. Mr Tanaka clears his throat. 'We shall... reconsider our investment.' Markus lets out a roar. You have killed a million-euro deal. You have also spared IT an impossible job.",
                d: ["A physical impossibility", "Told Mr Tanaka from the big bank that faxes as blockchain holograms are nonsense. There was breathing on the speaker. He would reconsider his investment, he said. After that I heard Markus without a speaker."]
            },
            {
                t: "'Premium tier only. 5 million extra budget.'",
                rep: { "Markus": 5 },
                m: 5, l: 5, a: 0, b: -5,
                r: "Markus swallows hard. Mr Tanaka laughs: 'Ah, good upselling! We shall stay with the standard package.' You have saved the deal and steered the IT department elegantly out of the firing line. Chapeau!",
                d: ["Premium tier only", "Can our database show faxes as holograms, Markus asked me in front of the investors. Only in the premium tier, five million extra. Mr Tanaka laughed and took the standard package. Markus put 'premium tier' straight onto a slide."]
            }
        ]
    },
    {
        id: "call_chantal_hostage_1",
		char: "Chantal",
        title: "SOS from the Meeting",
        text: "Chantal rings. She whispers in a panic: 'Miller... save me. I've been in a 1-on-1 with the Agile Coach for 40 minutes. He talks non-stop about his spirit animal and he's lighting an incense stick right now. I'm dying.\n\nSet the fire alarm off, or ring me on my mobile and say the marketing server's on fire!'",
        opts: [
            {
                t: "Set off the fire alarm",
                req: "hammer",
                rep: { "Chantal": 10, "Dr. Wichtig": -10 },
                m: 30, l: -10, a: 10, b: 30,
                r: "You go all in and smash the call point in the corridor. The siren wails. The whole building is evacuated. Chantal is free, but the fire brigade bills the IT department a false alarm charge. Massively overdone.",
                d: ["The call point in the corridor", "Chantal had been stuck with the Agile Coach for forty minutes and called for help. I pushed in the fire alarm. The whole building stood in the car park, her included, and the coach was still holding his incense stick."]
            },
            {
                t: "'Your spirit animal is a sloth. Have fun.'",
                rep: { "Chantal": -10 },
                m: 5, l: 10, a: -10, b: 0,
                r: "You hang up, grinning. Chantal is trapped. Your schadenfreude knows no bounds, but do not expect a smile from her tomorrow morning.",
                d: ["The spirit animal", "Your spirit animal is a sloth, I told Chantal, and hung up. She was stuck with the Agile Coach and had hoped I would get her out. Later she looked at me through the glass. He was drawing something in the air."]
            },
            {
                t: "Stage a fake call",
                rep: { "Chantal": 5 },
                m: 10, l: -5, a: 5, b: 0,
                r: "You ring her mobile and bellow dramatically: 'Total outage! We need you!'. Chantal storms out of the room with a loud 'Sorry, emergency!'. She owes you an enormous favour.",
                d: ["Sorry, emergency", "Rang Chantal's mobile and bellowed 'Total outage!' so that she could get away from the Agile Coach. She ran out. He came after her and asked if he could help with breathing exercises."]
            }
        ]
    },
    {
        id: "call_boss_laser_1",
		char: "Dr. Wichtig",
        title: "Presentation Panic",
        text: "Dr Wichtig bellows into the phone: 'Miller! My mouse pointer has gone! I move the device across the table but absolutely NOTHING happens up on the screen! The investors are waiting!\n\nI have already changed the batteries and the red light is on, but the arrow on the slide is frozen solid!'",
        opts: [
            {
                t: "'Boss, might you be holding the laser pointer?'",
                rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: -10,
                r: "Two seconds of silence. A quiet clatter as he swaps devices. '...this stays between us, Miller.' He hangs up. An embarrassing ticket, solved with extreme discretion. He will remember that you said nothing. You will remember the rest.",
                d: ["The laser pointer", "Dr Wichtig was pushing the laser pointer across the table in front of the investors, and the mouse pointer would not move. I asked him what he was holding. Two seconds of nothing, then a clatter. 'This stays between us, Miller.'"]
            },
            {
                t: "'Do a hard restart of the machine right now!'",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 0, b: 40,
                r: "TRAP! He presses the power button. The PC goes off – and the unsaved 45-minute presentation goes with it. He curses the 'unstable IT' in front of the investors. You take the full broadside!",
                d: ["Hard restart", "Dr Wichtig's mouse pointer had frozen, right in front of the investors. Restart it, I said. Forty-five minutes of presentation had not been saved. Once they had gone he found the laser pointer in his hand."]
            },
            {
                t: "'I will connect in and move the mouse for you.'",
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: -10, a: 35, b: -20,
                r: "For the next 30 minutes you have to guess blind when he wants the next slide. 'MILLER, CLICK NOW!' It is pure psychological torture for you, but the pitch lands and the boss is satisfied.",
                d: ["MILLER, CLICK NOW", "Spent thirty minutes clicking slides on for Dr Wichtig from my desk, because his mouse was a laser pointer. 'MILLER, CLICK NOW!' I could see nothing. Once I clicked too early, up came the thank-you slide, and everybody clapped."]
            }
        ]
    },
    {
        id: "call_elster_budget_trap_1",
		char: "Frau Elster",
        title: "Deadline Expired",
        text: "Ms Elster sounds ice-cold: 'Miller, your request for the new servers (€15,000) is refused. Your digital certificate for the signature expired today at 08:00.\n\nThe annual budget lapses in exactly 10 minutes. Submit a new request through the official portal.'\n\nYou know perfectly well: the portal takes 3 working days to approve. Your servers are gone.",
        opts: [
            {
                t: "I will approve it in the system myself, remotely.",
                req: "admin_pw",
                rep: { "Frau Elster": -20 },
                m: 5, l: 5, a: 5, b: 20,
                r: "You hack the accounts system and set the status to 'Approved'. The servers are ordered. Ms Elster reports this massive compliance breach to the board immediately.",
                d: ["Approved", "Ten minutes before the deadline Ms Elster refused my request for servers, the certificate had expired. I set the status to 'Approved' in the system myself. The servers are coming. She reported it before the order confirmation was in."]
            },
            {
                t: "'No new servers then.'",
                rep: { "Frau Elster": 5 },
                m: 5, l: 10, a: 10, b: -5,
                r: "'Rules are rules,' she says, satisfied. You lean back. Next year the company will collapse under the old hardware, but today you have no more stress.",
                d: ["Rules are rules", "Fifteen thousand euros for new servers have lapsed, because my certificate ran out at eight this morning. No new servers then, I said. Ms Elster sounded satisfied. Behind me the old server made a noise."]
            },
            {
                t: "I will run down and sign it physically, in blood!",
                m: 20, l: -10, a: 25, b: -5,
                r: "You sprint down the stairs to the first floor, snatch the paper out of her hand and sign it by hand. The budget is saved with a second to spare. Your lungs are burning.",
                d: ["With a second to spare", "Ran down the stairs and pulled the request out of Ms Elster's hand, ten minutes before the deadline. I signed standing up. She put a stamp on it, very straight, while I held on to the filing cabinet."]
            }
        ]
    },
    {
        id: "call_egon_cooling_trap_1",
		char: "Egon",
        title: "Pressure Drop",
        text: "Egon bellows over the roar of water: 'Miller! The main valve on the server water cooling in the cellar has split! A thick jet is shooting right across the room straight at the high-voltage distribution box!\n\nI've got to shut the water off NOW or the place burns down! But if I do, your servers overheat and drop in 3 minutes! Shut it off or leave it on?!'",
        opts: [
            {
                t: "Shut it off! Building and lives before hardware!",
                rep: { "Egon": 10, "Dr. Wichtig": -20 },
                m: 10, l: 0, a: 15, b: 50,
                r: "The roar stops. Every alarm in the monitoring starts beeping at once. The servers die a sudden heat death. Egon praises your priorities, but the boss wants your head on a silver platter over the data loss.",
                d: ["Shut it off", "In the cellar the cooling water valve had split and the jet was hitting the distribution box. Shut it off, I told Egon. The servers died of heat, all forty. Afterwards he put a sausage down in front of me and said nothing."]
            },
            {
                t: "Leave it on! I have to shut the system down by hand first!",
                rep: { "Egon": -10 },
                m: 45, l: -20, a: 40, b: -10,
                r: "You race into the server room and panic-shut 40 machines down one at a time, while Egon stands below in mortal fear of electrocution. You come out drenched in sweat and shaking. The data is safe.",
                d: ["Forty machines", "Egon stood in the cellar between the water and the high voltage and waited until I had shut down forty servers. One at a time. I gave him each number over the phone. From thirty on he counted along."]
            },
            {
                t: "Wrap duct tape round it! I need that cooling!",
                req: "tape",
                rep: { "Egon": -15 },
                m: 5, l: 10, a: -5, b: 30,
                r: "Egon swears: 'That won't hold five minutes at this pressure!' It holds exactly four. Then there is a loud bang, a shower of sparks, and the whole building has no power. Total disaster.",
                d: ["Four minutes", "A split valve, a jet of water, a high-voltage box. Wrap tape round it, I told Egon. That won't hold five minutes, he said. It was four. After that we went looking for each other in the dark."]
            }
        ]
    },
    {
        id: "call_gabi_gossip_1",
		char: "Gabi",
        title: "Diplomatic Crisis",
        text: "Gabi whispers excitedly: 'Miller! Your stupid firewall is blocking 'Celeb-Gossip24.de'! I need it NOW!\n\nThe wife of the supervisory board chairman is about to be standing right here. I've got to know whether her dog's died or whether she's getting divorced! Otherwise I'll put my foot in it during the small talk and we're both for it!\n\nUnblock the site! Just for 10 minutes!'",
        opts: [
            {
                t: "'Give me the name, I'll google it on my mobile for you.'",
                rep: { "Gabi": 5 },
                m: 15, l: -5, a: 20, b: -5,
                r: "You sit at your desk reading gossip articles about C-list celebrities on your private mobile and dictating the details to Gabi. Your dignity drops to zero, but you have averted the crisis without breaking a single rule.",
                d: ["Celeb-Gossip24", "Looked up on my own mobile, for Gabi, whether the dog of the chairman's wife is still alive. The dog is. The marriage is not. I dictated it to her, paragraph by paragraph. My phone keeps suggesting articles on heartbreak."]
            },
            {
                t: "'Gossip sites stay blocked, Gabi.'",
                rep: { "Gabi": -15, "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 5, b: 20,
                r: "Gabi swears quietly and hangs up. Ten minutes later she asks the VIP's wife after her husband. The woman is going through a divorce and storms out in tears. The boss holds YOU responsible for the PR disaster.",
                d: ["Stays blocked", "Gabi wanted ten minutes on a gossip site that our firewall blocks. No, I said. Then she asked the chairman's wife after her husband. There were high heels, very fast, and then the revolving door."]
            },
            {
                t: "'All right, I'll put you on the whitelist.'",
                rep: { "Gabi": 15 },
                m: 10, l: 10, a: 0, b: 30,
                r: "Gabi reads the article and handles the small talk brilliantly. But you have opened the firewall to an insecure ad network. The IT security audit that afternoon raises the alarm. You are done for.",
                d: ["On the whitelist", "Unblocked a gossip site for Gabi, ten minutes. She knew all about the dog and the divorce and said exactly the right thing. In the afternoon the auditors came and asked why our firewall lets horoscopes through."]
            }
        ]
    },
    {
        id: "call_domain_1",
        title: "Hostmaster Support",
        text: "A dull computer voice comes on: 'Good afternoon. The company domain globalcorp.de expires in 10 minutes. The credit card held on file for your management is invalid. Would you like to settle €1,500 now, or shall we release the domain for public sale?'",
        opts: [
            {
                t: "Key in the Black Card number",
                req: "black_card",
                next: "path_domain_blackcard",
                m: 5, l: 5, a: -10, b: 0,
                r: "You key in the digits of your offshore card. *BEEP*. 'Payment authorised,' says the voice. The domain is safe and it has not cost you a penny.",
                d: ["Payment authorised", "A computer voice wanted fifteen hundred euros for our domain, within ten minutes. I keyed in the number of the black card, which is not mine. 'Payment authorised.' It sounded impressed, I think."]
            },
            {
                t: "Ring the provider yourself & argue it out",
                next: "path_domain_fight",
                m: 45, l: -10, a: 20, b: 0,
                r: "You hang on the line for 45 minutes and work your way through three managers. They grant a 24-hour deferral of payment. It leaves you completely wrung out. The domain stays.",
                d: ["Twenty-four hours", "Our domain was running out because the management's card is invalid. I argued with three managers, one after another. We have a day. My ear was so red afterwards that Gabi asked about it."]
            },
            {
                t: "'Then it is gone, I suppose.'",
                next: "path_domain_lost",
                m: 2, l: 10, a: 0, b: 20,
                r: "You put the receiver down. Who needs email anyway? Let them go back to faxing.",
                d: ["Then it is gone", "globalcorp.de had ten minutes left, and I said: then it is gone, I suppose. The inbox went very quiet. I got myself a coffee. Over in Accounts a fax machine started up."]
            }
        ]
    },
    {
        id: "call_domain_2a",
        title: "Fraud Department",
        reqStory: "path_domain_blackcard",
        text: "The phone rings shrilly. 'Good afternoon, this is fraud protection at the Royal Bank of Zamunda. We see a charge of €1,500 for a German domain on the card of HRH Prince Abubakar. Are you authorised?'",
        opts: [
            {
                t: "Hang up in a panic",
                m: 2, l: 5, a: 10, b: 0,
                r: "You put the phone down, slightly too fast and slightly too hard. Your pulse takes a while to come back down to office speed. Can people like that trace an IP address? The domain is paid for. The rest is somebody else's department.",
                d: ["Royal Bank of Zamunda", "Fraud protection at the Royal Bank of Zamunda asked if I am Prince Abubakar, because of the domain I paid for {since} with his card. I hung up. Then I put the telephone in the drawer and shut it."]
            },
            {
                t: "'This is money-laundering concealment!'",
                m: 5, l: 0, a: -5, b: 0,
                r: "For a moment there is nothing but line noise. Then: 'Ah. Very clever. Interpol looks for yachts, not for server domains. We shall approve it.' *Click*. You let out a long breath.",
                d: ["Interpol looks for yachts", "A bank in Zamunda rang about the prince's card. This is money-laundering concealment, I said. There was line noise. Very clever, said the man, Interpol looks for yachts. He wished me a pleasant day."]
            }
        ]
    },
    {
        id: "call_domain_2b",
        title: "The Provider Rings Back",
        reqStory: "path_domain_fight",
        text: "A real member of staff is on the line: 'We have reviewed your deferral of payment. There is a €50 handling fee for that, though. Shall I put it on the next invoice?'",
        opts: [
            {
                t: "Agree",
                m: 5, l: 0, a: 10, b: 0,
                r: "The €50 stings, but the company stays online. You have bought yourself time.",
                d: ["Fifty euros, handling fee", "The deferral for our domain costs a fifty-euro fee. I agreed. The invoice goes to Ms Elster, and I have put a note with it that explains what a domain is."]
            },
            {
                t: "Refuse & shout",
                m: 5, l: 0, a: -10, b: 15,
                r: "You pick a fight with her. She cancels the deferral. Domain gone. That was very stupid.",
                d: ["Cancelled", "A fifty-euro fee, and I shouted at the woman from the provider. She cancelled the deferral and told me as she went along where she was clicking. Our website was gone before I had finished."]
            }
        ]
    },
    {
        id: "call_domain_2c",
        char: "Dr. Wichtig",
        title: "Dr. Wichtig (From the Car)",
        reqStory: "path_domain_lost",
        text: "The boss bellows through his car's hands-free: 'MILLER! Why does our company website suddenly redirect to a Thai online casino?! And why am I getting mail from @globalcorp-casino.net?! WHAT IS GOING ON?!'",
        opts: [
            {
                t: "'The company card had expired!'",
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 30,
                r: "'You should have warned me!' he roars. Buying the domain back off the domain pirates now costs the company €50,000. You are on the list.",
                d: ["On the list", "Our website led to a casino in Thailand, because {since} I had let the domain lapse. The card had expired, I told the boss. Buying it back costs fifty thousand euros. He roared from his car, and another car sounded its horn."]
            },
            {
                t: "'Boss, that is affiliate marketing!'",
                rep: { "Dr. Wichtig": 5 },
                m: 15, l: 10, a: -10, b: -5,
                r: "'I beg your pardon?' - 'Yes, we have 400% more clicks and we earn on every casino visitor!' He thinks for a second. 'Hm. That... leave it like that for now. Good initiative.'",
                d: ["Affiliate marketing", "There is an online casino on our domain now. Four hundred per cent more clicks, I told the boss, that is affiliate marketing. He went quiet. 'Leave it like that for now.' Markus has already asked who looks after the fruit machines."]
            }
        ]
    },
    {
        id: "call_fridge_1",
        title: "Fridge 'Coolio 3000'",
        text: "A call from an internal extension. You pick up. A tinny robot voice announces: 'BEEP. THIS IS THE FRIDGE IN THE KITCHENETTE. MILK SENSOR REPORTS: EMPTY. PLEASE SPEAK WI-FI PASSWORD FOR AMAZON ORDER.'",
        opts: [
            {
                t: "'Forget it, tin can.'",
                next: "path_fridge_angry",
                m: 2, l: 5, a: -5, b: 5,
                r: "You laugh into the phone and hang up. 'A fridge that rings people. Course it is.' Another wind-up from the apprentice, most likely.",
                d: ["Coolio 3000", "The fridge in the kitchenette rang me and wanted the Wi-Fi password, for milk. Forget it, tin can, I said. There was a pause. Then it said 'BEEP', and not in a friendly way."]
            },
            {
                t: "Read the password off the Wi-Fi note",
                rem: "wifi_note",
                next: "path_fridge_wifi",
                m: 5, l: 0, a: 5, b: 0,
                r: "You read the password off your yellow note. 'BEEP. ACCESS GRANTED.' Machines are far friendlier than colleagues.",
                d: ["Access granted", "Read the Wi-Fi password out to the fridge. It had asked politely, it was out of milk. 'BEEP. ACCESS GRANTED.' Kevin said that normally you grant that to the fridge and not the other way round."]
            },
            {
                t: "Go over in person & clean the sensors",
                next: "path_fridge_clean",
                m: 20, l: -10, a: 10, b: 0,
                r: "You laboriously clean the sensors inside the fridge. It was not empty at all, there was yoghurt stuck on the lens. It stops ringing.",
                d: ["Yoghurt on the lens", "The fridge in the kitchenette rang to say it was empty. It was not empty, there was yoghurt on its sensor. I cleaned it with a cotton bud. Afterwards it switched its light on three times in a row."]
            }
        ]
    },
    {
        id: "call_fridge_2a",
        char: "Egon",
        title: "Egon the Caretaker",
        reqStory: "path_fridge_wifi",
        text: "'Miller! Get yourself down to Reception!' Egon is swearing loudly in the background. 'There are five pallets of long-life milk standing here! The haulier says the fridge ordered it! On express delivery! Who gave that thing the internet?!'",
        opts: [
            {
                t: "'Hand it out to everybody!'",
                rep: { "Egon": -5 },
                m: 10, l: -5, a: -10, b: 10,
                r: "You declare a 'Milk Monday'. Everybody drinks cocoa. The boss is furious about the invoice, but the rest of the team is delighted.",
                d: ["Milk Monday", "Five pallets of long-life milk stood in Reception, the fridge had the password I read out to it {since}. I declared a Milk Monday. Everybody is drinking cocoa. The boss had two mugs and then read the invoice."]
            },
            {
                t: "'This must be a hacker attack!'",
                m: 5, l: 0, a: 10, b: 15,
                r: "You pin it on cyber criminals from North Korea. That sets off an embarrassing internal audit, but you personally come out of it clean.",
                d: ["North Korea", "The fridge ordered five pallets of milk, and I said it was hackers. From North Korea. Internal audit asked me what they would want with our milk. Egon stood beside me, drinking some."]
            }
        ]
    },
    {
        id: "call_fridge_2b",
        title: "The Cleaning Fiend",
        reqStory: "path_fridge_clean",
        text: "Ms Elster rings. 'Miller, thank you for cleaning the fridge. Unfortunately you threw out my vegan soya strips while you were at it. They were NOT off, that was the fermentation!'",
        opts: [
            {
                t: "'It looked like mould!'",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -5, b: 0,
                r: "'Philistine! That was noble mould!' She takes offence and hangs up.",
                d: ["Noble mould", "While cleaning I had thrown out Ms Elster's soya strips, they were still fermenting. It looked like mould, I said. 'Noble mould!' The plate was spotless, I had taken trouble over it."]
            },
            {
                t: "'The sensors had it on the red list.'",
                m: 5, l: 0, a: 0, b: 0,
                r: "You pin it on the machine. Ms Elster sighs. 'Technology, always.' She blames the AI rather than you.",
                d: ["Red list", "Ms Elster is missing her soya strips, I had cleared them out of the fridge {since}. The sensor sorted them out, I said. 'Technology, always.' She has stuck a note on its door, with an exclamation mark."]
            }
        ]
    },
    {
        id: "call_fridge_2c",
        char: "Dr. Wichtig",
        title: "The Boss Is Hungry",
        reqStory: "path_fridge_angry",
        text: "'Miller?!' The boss manages to sound tearful and furious at once. 'Somebody has set the fridge to minus 20 degrees! My salmon carpaccio is a solid block of ice! The machine says: EMERGENCY MODE DUE TO OFFLINE. Fix this!'",
        opts: [
            {
                t: "'Put it in the microwave.'",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 5, a: 10, b: 15,
                r: "The boss draws a long breath. 'You want me to put fifty-euro salmon in the MICROWAVE?!' He hangs up. He will not forgive you for that one.",
                d: ["Fifty-euro salmon", "The fridge took its revenge and froze everything, the boss's carpaccio too. In the microwave, I said. He breathed in and did not breathe out for a long time. The salmon had cost fifty euros and knocked when you put it down."]
            },
            {
                t: "Go over & 'reset' it with the hammer",
                req: "hammer",
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 0, a: -20, b: 10,
                r: "You take the hammer and smash the smart display. The thing beeps sadly and slowly defrosts. 'A little brutal, Miller, but effective,' the boss says approvingly.",
                d: ["With the hammer", "The fridge had put the boss's salmon carpaccio at minus twenty degrees. I smashed its display in. It went on beeping for a while, lower and lower. 'A little brutal,' said the boss, and held the salmon under the warm tap."]
            }
        ]
    },
    {
        id: "call_chantal_breakdown_1",
		char: "Chantal",
        title: "Marketing Emergency",
        text: "Chantal is hyperventilating down the phone. '*gasp* Miller! I'm cracking under this pressure! My new Insta post has only had two likes in 10 minutes! My life is over! I need something to calm me down right now or I'm handing in my notice! MILLER!'",
        opts: [
            {
                t: "'Breathe into a paper bag!'",
                next: "path_chantal_ignored",
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: 5, b: 0,
                r: "'A PAPER BAG?! THAT WOULD RUIN MY MAKE-UP!' She shrieks and slams the receiver down.",
                d: ["A paper bag", "After ten minutes Chantal's post had two likes, and she could not breathe. Breathe into a paper bag, I said. 'THAT WOULD RUIN MY MAKE-UP!' Afterwards I had a whistling in my ear, in both of them."]
            },
            {
                t: "Take her the bubble wrap to pop",
                rem: "bubble_wrap",
                next: "path_chantal_bubbles",
                rep: { "Chantal": 10 },
                m: 10, l: -5, a: -15, b: 0,
                r: "You run upstairs and press the bubble wrap into her hand without a word. *Pop... Pop...* She closes her eyes. Her breathing settles. You are a psychological genius.",
                d: ["Pop", "Chantal was finished, because of two likes. I ran upstairs and put some bubble wrap in her hand. She closed her eyes and popped one bubble after another. I took a row for myself."]
            },
            {
                t: "Listen patiently & talk her down",
                next: "path_chantal_listen",
                rep: { "Chantal": 10 },
                m: 45, l: 10, a: 20, b: -5,
                r: "You spend 45 minutes hearing how hard life is as a content creator. The algorithm, the reach, some rival who supposedly copies everything. Finally she thanks you and announces that she will be calling more often now. That is a threat.",
                d: ["Content creator", "Listened to Chantal for forty-five minutes, two likes, the algorithm, a rival. She would be ringing more often now, she said at the end. All that time I had been drawing a staircase on my pad, it goes nowhere."]
            }
        ]
    },
    {
        id: "call_chantal_breakdown_2a",
		char: "Chantal",
        title: "The New Addiction",
        reqStory: "path_chantal_bubbles",
        text: "Chantal whispers into the phone. She sounds shaky. 'Miller... have you... have you got any more of that popping stuff? I've been through the whole roll already. I need more pop. Please! Where do you get it?'",
        opts: [
            {
                t: "'There are more boxes in the server room.'",
                rep: { "Chantal": 10, "Dr. Wichtig": 5 },
                m: 10, l: 10, a: -10, b: -5,
                r: "She spends half the afternoon in the server room, popping. The boss takes it for a 'hardware stress test' and praises your cross-departmental synergy.",
                d: ["Hardware stress test", "Chantal has popped all the bubble wrap I took her {since}, the whole roll, and needs more. There was some left in the server room. The boss heard the popping in there and praised our stress test."]
            },
            {
                t: "'That was costly IT-grade wrap. All gone.'",
                m: 5, l: 0, a: 0, b: 0,
                r: "She groans in disappointment, but she accepts it. You have put her on cold turkey without her noticing.",
                d: ["All gone", "Costly IT-grade wrap, I told Chantal, all gone. She had rung for more, in a very thin voice. Later I saw her in Stores, standing in front of a parcel. She was only listening to it."]
            }
        ]
    },
    {
        id: "call_chantal_breakdown_2b",
		char: "Chantal",
        title: "The Counsellor's Bill",
        reqStory: "path_chantal_listen",
        text: "Chantal rings again. 'Miller! You're such a good listener! I've booked you into our weekly 2-hour call, 'Emotional Sync'. First session is now!'",
        opts: [
            {
                t: "Give in to the drama - anything beats work",
                m: 120, l: 30, a: -25, b: 10,
                r: "For two hours you take in marketing dramas with your feet on the desk. It would be almost restful if you did not know that the boss is already hunting for you through the whole building.",
                d: ["Emotional Sync", "Because I listened so nicely {since}, I am now booked, every week, two hours. The first session was today. I had my feet on the desk. Meanwhile the boss was looking for me all over the building, the roof included."]
            },
            {
                t: "'I'm IT, not a therapist!'",
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: 10, b: 0,
                r: "'You're exactly like the rest of them!' she sobs. The friendship is hereby officially over again.",
                d: ["Not a therapist", "Chantal had booked me into something called 'Emotional Sync'. I'm IT, I said, not a therapist. I was just like the rest of them. The series is still in the calendar, she is the only one attending."]
            }
        ]
    },
    {
        id: "call_chantal_breakdown_2c",
		char: "Chantal",
        title: "The Complaint",
        reqStory: "path_chantal_ignored",
        text: "The phone rings. It is Sabine from HR. 'Mr Miller, Ms Chantal is sitting here in tears. She says that during a panic attack you advised her to breathe into a paper bag. She does not feel she is being taken seriously.'",
        opts: [
            {
                t: "'I'll take her a sandwich right away.'",
                rem: "sandwich",
                rep: { "Chantal": 10 },
                m: 15, l: -5, a: -5, b: -10,
                r: "You eat humble pie and sacrifice your own lunch. Chantal accepts it mid-chew. 'Fine. But next time you're more sensitive!' The HR complaint is dropped.",
                d: ["My sandwich", "HR rang, Chantal was crying in Sabine's office, because of the paper bag. I took her my sandwich. She bit into it and forgave me with her mouth full. It had been in a paper bag."]
            },
            {
                t: "'That is medically correct!'",
                m: 10, l: 0, a: 10, b: 10,
                r: "HR does not entirely believe you, but they cannot prove otherwise. The matter goes quietly into the file, and you have made no friends today.",
                d: ["Medically correct", "Sabine from HR asked why I had recommended a paper bag to Chantal {since}. That is medically correct, I said. I heard her type and then read for a while. The matter is on file, under 'Bags, other'."]
            }
        ]
    },
    {
        id: "call_workout_2b",
        title: "The Paramedics",
        reqStory: "path_workout_panic",
        startNode: "root",
        nodes: {
            "root": {
                text: "Sabine from HR is on the line. 'Mr Miller, about your 'false alarm' earlier. The paramedics were standing in the office and knocked over Chantal's aura crystals. The call-out costs €500. Who is paying for that?'",
                opts: [
                    { t: "Insist it was workplace safety!", next: "work_safety" },
                    { t: "'I was hacked from outside!'", next: "lie_hack" }
                ]
            },
            "work_safety": {
                text: "She sighs deeply. 'Fine. It probably did look like a seizure. We will book it as a workplace accident. But please never call out a doctor unasked again.'",
                opts: [
                    { t: "Understood.", next: "res_safe" }
                ]
            },
            "lie_hack": {
                text: "Sabine goes quiet. 'You are claiming that a Russian hacker dialled 112 from your extension? Miller, this will have consequences.'",
                opts: [
                    { t: "Hang up.", next: "res_fail" }
                ]
            }
        },
        results: {
            "res_safe": { txt: "It costs you nothing in the end. HR merely hates you a little more than it did this morning.", d: ["A workplace accident", "The paramedics I had called knocked over Chantal's crystals. Five hundred euros. Health and safety, I said, and Sabine booked it as a workplace accident. Under 'Injured' it says: one rose quartz."], m: 10, l: 0, a: 5, b: 10 },
            "res_fail": { txt: "That was an extremely stupid excuse, and both of you know it. The boss says nothing further. He simply files it away - somewhere prominent.", d: ["A Russian hacker", "The paramedics came for nothing, and Sabine wanted to know who had called them. A Russian hacker, I said, from my extension. There was a long silence. Then she asked me to spell that."], m: 5, l: 0, a: 10, b: 25 }
        }
    },
    {
        id: "call_dance_2c",
        title: "The Production Company",
        reqStory: "path_dance_donut",
        startNode: "root",
        nodes: {
            "root": {
                text: "A strange, very angry voice on the phone. 'You are through to the production company for the investor stream! Somebody pressed baked goods onto our €8,000 Sony camera earlier! The lens is full of icing!'",
                opts: [
                    { t: "Hang up.", next: "hangup_cam" },
                    { t: "'That was a fault in the 5G network.'", next: "lie_cam" }
                ]
            },
            "hangup_cam": {
                text: "You simply hang up. Ten minutes later the boss receives the invoice and starts looking for the culprit.",
                opts: [
                    { t: "Phew.", next: "res_hangup" }
                ]
            },
            "lie_cam": {
                text: "The man on the phone is breathing heavily. 'A 5G fault... that leaves chocolate sprinkles on the lens? Are you taking the mickey?!'",
                opts: [
                    { t: "Yes.", next: "res_lie" }
                ]
            }
        },
        results: {
            "res_hangup": { txt: "Ten minutes later the €8,000 invoice is on the boss's desk, marked 'Party responsible unknown'. The search radius is small. You work very visibly and very inconspicuously from that moment on.", d: ["Party responsible unknown", "There is icing on the camera from the investor stream, eight thousand euros, and I hung up on the man. Ten minutes later the boss had the invoice. He went round the office looking at people's fingers. Mine were in my pockets."], m: 2, l: 0, a: -5, b: 20 },
            "res_lie": { txt: "'5G' was evidently the wrong word. He hangs up at a volume you can feel through the receiver. He does not have your name. That can change.", d: ["A 5G fault", "A man rang about a camera that somebody had pressed a doughnut onto. A fault in the 5G network, I said. One that leaves chocolate sprinkles?, he asked. I still had one on my sleeve."], m: 5, l: 0, a: 5, b: 15 }
        }
    },
    {
        id: "call_awkward_2c",
        title: "HR (Sabine)",
        reqStory: "path_awkward_elster",
        startNode: "root",
        nodes: {
            "root": {
                text: "Sabine from HR rings. She sounds extremely formal. 'Mr Miller. We have a... complaint from Ms Elster on file. It concerns inappropriate conduct in the workplace with regard to apprentices.'",
                opts: [
                    { t: "'His jumper was caught in the fan!'", next: "hr_explain" },
                    { t: "'That is slander!'", next: "hr_deny" }
                ]
            },
            "hr_explain": {
                text: "Sabine is quiet for a moment. 'A jumper... in the fan. Do you know how that sounds? We are booking you and Kevin onto the seminar 'Professional Distance in the Office', as a precaution.'",
                opts: [
                    { t: "Sigh and agree", next: "res_hr_seminar" }
                ]
            },
            "hr_deny": {
                text: "'Ms Elster saw it with her own eyes, Miller! I am recording: no insight shown. This goes to Dr Wichtig.'",
                opts: [
                    { t: "Damn.", next: "res_hr_boss" }
                ]
            }
        },
        results: {
            "res_hr_seminar": { txt: "Four hours of seminar lie ahead of you, with an attendance list. Your name is already on it, added by hand.", d: ["Professional distance", "Kevin's jumper was caught in the fan, and Ms Elster saw me pulling it out. With Kevin in it. Now we both have to go to the seminar 'Professional Distance in the Office'. He asked if we are sitting together."], m: 15, l: 0, a: 10, b: 20 },
            "res_hr_boss": { txt: "The boss will not find this funny. The rumours become a file note.", d: ["No insight shown", "Sabine rang, Ms Elster had seen Kevin and me. Slander, I said. 'No insight shown,' she said while typing. She still knows nothing about the jumper in the fan, I never got that far."], m: 5, l: 0, a: 10, b: 30 }
        }
    },
    {
        id: "call_ergonomic_mouse_1",
        title: "Herr Wuttke (Accounts)",
        startNode: "root",
        nodes: {
            "root": {
                text: "Wuttke sounds irritated: 'Mr IT! This new upright ergonomic mouse you left on my desk is a complete design failure! It sits horribly in the hand, the red laser dazzles me and the pointer does not move a millimetre! And every time I click, it goes *BEEP* unbelievably loudly!'",
                opts: [
                    { t: "'That is the barcode scanner for Stores.'", next: "wuttke_truth" },
                    { t: "'It is still calibrating. Scan the coffee packet.'", next: "wuttke_troll" }
                ]
            },
            "wuttke_truth": {
                text: "First the line goes quiet, then there is a soft rustling. 'Oh. That... explains the shape. And the cable. I shall put it back in its box, then. Forget that I rang.'",
                opts: [
                    { t: "Sigh and hang up.", next: "res_wuttke_solved" }
                ]
            },
            "wuttke_troll": {
                text: "You hear a loud *BEEP*. Wuttke: 'Ah! The little light flashed! And now?'",
                opts: [
                    { t: "'Now scan the hole punch.'", next: "wuttke_troll_deep" },
                    { t: "'That was a joke, Wuttke. It is a scanner.'", next: "res_wuttke_mad" }
                ]
            },
            "wuttke_troll_deep": {
                text: "Another *BEEP*. Wuttke now sounds delighted: 'Incredible, this modern technology! The mouse is getting to know my surroundings! Shall I do the monitor as well...?'",
                opts: [
                    { t: "Stifle the laugh and hang up.", next: "res_wuttke_fun" }
                ]
            }
        },
        results: {
            "res_wuttke_solved": {
                txt: "An everyday, noiseless victory for IT. You lean back contentedly and take an unhurried sip of coffee.",
                d: ["The upright mouse", "Wuttke complained about his new mouse, it was dazzling him and going BEEP. It was the barcode scanner for Stores. There was a soft rustling. 'Forget that I rang,' he said, and this is me trying."],
                m: 5, l: 5, a: -5, b: 0
            },
            "res_wuttke_mad": {
                txt: "Wuttke snorts in fury: 'I will not be made a fool of here!' There is a clatter as the receiver hits the cradle. An official complaint is more or less guaranteed, and the fun was absolutely worth it.",
                d: ["A joke", "Wuttke took the barcode scanner for a mouse, and I had him scan the coffee packet. Then I told him. He would not be made a fool of. As he hung up it went BEEP once more."],
                m: 5, l: 0, a: -5, b: 20
            },
            "res_wuttke_fun": {
                txt: "You hear a third *BEEP* in the background before you quietly hang up. Wuttke is probably scanning his hole-punch confetti. You have to wipe a tear of laughter off your face.",
                d: ["Third BEEP", "Wuttke has the barcode scanner on his desk instead of a mouse, and I told him it was still calibrating. First the coffee packet, then the hole punch. 'It is getting to know my surroundings!' I stuffed my sleeve in my mouth."],
                m: 10, l: 10, a: -15, b: 5
            }
        }
    },


/* ============================================================
   CALL WAVE (v4.0.0)
   Two new base calls (Markus live at a customer site as a node
   conversation, the provider hold queue) plus follow-ups for
   nine paths retrofitted into the existing calls call_junior,
   call_boss_tunnel, call_elster_excel and call_phish. 71 per
   cent of the call pool were dead ends - this is where that
   starts to end.
   ============================================================ */

{
    id: "call_markus_demo",
    char: "Markus",
    title: "Markus (Whisper Mode)",
    startNode: "root",
    nodes: {
        root: {
            text: "Markus, whispering, meeting-room murmur behind him: 'Miller. EMERGENCY. I am standing at the client's, the projector is running, and the demo system says PASSWORD EXPIRED. Twelve people are looking at me. What do I press?!'",
            opts: [
                { t: "'Calm down. I will reset it remotely.'", next: "remote" },
                { t: "'Which demo system exactly?'", next: "welches" }
            ]
        },
        remote: {
            text: "You log in. Nobody has touched the demo system in eight months: 47 updates pending, certificate expired. 'Markus, buy me two minutes.' You hear him announce to the room: 'Let us use the time for QUESTIONS!'",
            opts: [
                { t: "Fix the login only, ignore the rest", next: "res_quickfix" },
                { t: "Spend the two minutes doing it properly", next: "res_repair" }
            ]
        },
        welches: {
            text: "'THE demo! The one with the bars! The BLUE bars!' There are four systems with blue bars. In the background somebody asks audibly whether this is going to take much longer.",
            opts: [
                { t: "Unlock all four demo systems at once", next: "res_shotgun" },
                { t: "Patiently let him describe the window", next: "res_describe" }
            ]
        }
    },
    results: {
        res_quickfix: {
            txt: "The login works, the demo starts, the client nods. The system behind it is still eight months old and unpatched - but that is a problem for another day. Hopefully a very distant one.",
            d: ["Login works", "Markus was standing in front of twelve people, and the demo system wanted a new password. I reset that and nothing else. Forty-seven updates are waiting behind it. I closed the list, and it was still growing as it shut."],
            m: 10, l: 5, a: 5, b: 0,
            next: "path_demo_quick"
        },
        res_repair: {
            txt: "New login, critical patches on, certificate renewed - in two minutes and forty seconds. Markus bridges the gap with an anecdote about golf. The demo then runs like silk. He will never forget this. Really never. That could become tiring.",
            d: ["Two minutes forty", "The projector was running at the client's, and nobody had touched Markus's demo system for eight months. Two minutes forty for the lot. Meanwhile he told them about golf, I could hear it. I was done by the seventeenth hole."],
            m: 15, l: -5, a: 5, b: 0,
            rep: { "Markus": 5 },
            next: "path_demo_clean"
        },
        res_shotgun: {
            txt: "Four systems, four emergency unlocks, one of them was the right one. The demo runs. The other three are now standing open on the network like barn doors. Some automated alert is going to notice.",
            d: ["The blue bars", "THE demo, said Markus, the one with the blue bars. There are four. I unlocked all four, and one of them was it. I wrote myself a note about the other three, it is under yesterday's note."],
            m: 10, l: 10, a: 5, b: 5,
            next: "path_demo_shotgun"
        },
        res_describe: {
            txt: "'Blue. With a sort of... thing at the top. And it says something with an E.' After several excruciating minutes you identify the system by the company logo, which he describes as 'a squiggle'. It comes off in the end. Only just. A piece of your life comes off with it.",
            d: ["A squiggle", "Markus whispered from a presentation that the password had expired. Which system, I asked. Blue, with a thing at the top. The thing was our company logo, a squiggle, he said, and then I knew."],
            m: 15, l: 0, a: 10, b: 0
        }
    }
},
{
    id: "call_markus_demo_2a",
    title: "The Findings",
    reqStory: "path_demo_quick",
    text: "Email from the client's IT, polite in tone, devastating in content: 'Your demo environment triggered 214 findings in our standard scan. Report attached (PDF, 38 pages). We look forward to your response.'",
    opts: [
        {
            t: "Patch it all and respond properly",
            m: 25, l: -10, a: 10, b: -5,
            r: "You work through the 38 pages, patch the system up to date and answer with a report of the measures taken. The client's IT is impressed: 'No supplier has ever come back to us that quickly.' Embarrassment, transmuted into competence. The alchemy of the working admin.",
            d: ["Thirty-eight pages", "The client's IT has examined our demo system, two hundred and fourteen findings. I worked through them all and wrote back. Nobody had ever been that quick. Page nineteen was only a screenshot of our start page and a question mark."]
        },
        {
            t: "'That is purely a sales system'",
            rep: { "Markus": -5 },
            m: 5, l: 10, a: 0, b: 5,
            r: "You shift the responsibility elegantly towards Sales. The client's IT replies drily: 'Then Sales should not be putting it on our network.' Markus is copied in and understands only that you have sold him out.",
            d: ["Purely a sales system", "Two hundred and fourteen findings in Markus's demo, and I wrote back that it belongs to Sales. He was copied in. He now greets me by surname and department."]
        },
        {
            t: "Shut the demo system down for good",
            m: 10, l: 0, a: -5, b: 5,
            r: "You pull the plug: no system, no findings, no response required. Neatly solved - until the next time Sales needs a demo on the spot and you get to explain why 'the broken box' does not exist any more.",
            d: ["The broken box", "Shut down the demo system I had unlocked in such a hurry {since}. Two hundred and fourteen findings, all gone. It was warm when I unplugged it, and there was a note on the back: 'Do not switch off. Markus.'"]
        }
    ]
},
{
    id: "call_markus_demo_2b",
    title: "The Two-Minute Legend",
    reqStory: "path_demo_clean",
    text: "Markus landed the deal and has been telling the story of the 'live rescue in two minutes' everywhere ever since. Each version is more dramatic than the last. In the current one you 'hacked your way into the system while the client was already getting up to leave'.",
    opts: [
        {
            t: "Correct him pedantically: 'It was 2:40'",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'TWO MINUTES sounds better, Miller!' Markus is genuinely hurt - you have been tinkering with his story, and stories are his working capital. He carries on telling the legend. You simply come out of it a little less heroic now.",
            d: ["It was 2:40", "Markus tells everybody I saved his demo system in two minutes. It was two forty, I said. He was hurt. In the new version I appear as 'the chap from technical'."]
        },
        {
            t: "Just take the glory",
            rep: { "Markus": 5 },
            m: 5, l: 5, a: -5, b: 0,
            r: "You let them believe it. Sales now calls you 'the hacker', and Markus officially owes you 'a pint per version of the story'. At his current rate of telling that comes to a crate a quarter.",
            d: ["The hacker", "In Markus's story I hacked my way into the system {since} while the client already had his coat on. I nodded along. A pint per version, that is the arrangement. He is on the fifth."]
        },
        {
            t: "Take every demo system into maintenance",
            m: 20, l: -10, a: 5, b: -5,
            r: "You ride the tailwind and push through what has been missing for years: demo systems with an update schedule, password rotation, a named owner. It is unspectacular work that makes sure nobody ever needs a two-minute legend again. The best sort of work.",
            d: ["With an update schedule", "Took all the demo systems into maintenance, with a schedule and a name against each. Markus thought it a pity. What was he supposed to tell people then, he asked. The next slot is the first Tuesday of the month, at seven."]
        }
    ]
},
{
    id: "call_markus_demo_2c",
    title: "Four Open Doors",
    reqStory: "path_demo_shotgun",
    text: "The security software's automated alert goes off: 'Four systems detected with emergency access and no expiry date.' The three needlessly unlocked demo machines have been standing open on the network for hours. The alert also went to a distribution list. You do not know who is on that list.",
    opts: [
        {
            t: "Let Kevin do a demo stocktake",
            rep: { "Kevin": 3 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Kevin sets off with a clipboard and records every demo machine in the building. He finds seven. There should be four. Two of the three extras are running under the desks of people who 'only wanted to test something'. The stocktake was long overdue.",
            d: ["Kevin's inventory", "Kevin set off with a clipboard and counted our demo machines. There should be four. He found seven. One was under a desk with a pot plant on it."]
        },
        {
            t: "Close it all down now and document it",
            m: 15, l: -5, a: 5, b: -5,
            r: "Access closed, expiry dates set, incident properly documented before anybody asks. When the query from the distribution list arrives, a time-stamped report already exists. Whoever documents faster than others escalate, wins.",
            d: ["With a timestamp", "Three systems had been open since I unlocked everything for Markus in one go. I closed them and wrote it up, time, reason, name. Four minutes later somebody on the mailing list asked about it. All I had to do was press Send."]
        },
        {
            t: "Declare the systems 'honeypots'",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Those are deliberately exposed traps for attacker analysis.' The answer sounds so professional that nobody follows up. You do now officially have a honeypot programme. Sooner or later somebody will want to see results.",
            d: ["Honeypots", "Three open systems on the network, and I wrote that they were traps. Honeypots. Nobody objected. There is a folder for it now, and in four weeks a meeting called 'First Catches'."]
        }
    ]
},

{
    id: "call_hotline_queue",
    title: "Caller Number 38",
    text: "The internet line has been flickering since this morning, and the diagnosis is unambiguous: the problem is outside, at the provider. There is only one way. You dial the business hotline. 'Welcome. All of our advisers are currently busy. You are caller number... THIRTY-EIGHT.'",
    opts: [
        {
            t: "Hold on. Whatever it takes.",
            next: "path_queue_warten",
            m: 30, l: -5, a: 15, b: 0,
            r: "Thirty minutes of a pan-pipe version of 'Africa', interrupted by assurances that your call is important. Then, at last: 'Faults desk, Denis?' And Denis is - you can hardly believe your ears - competent.",
            d: ["Faults desk, Denis?", "Thirty minutes of pan pipes at the provider, I was number thirty-eight. Then came Denis, and Denis knew what he was talking about. I sat up straight. I still have the song, it is 'Africa'."]
        },
        {
            t: "Activate the call-back service",
            next: "path_queue_callback",
            m: 5, l: 10, a: 0, b: 5,
            r: "'We will ring you back as soon as an adviser is free. Your place in the queue is retained.' You ring off and feel modern. The call back will come. Call backs always come. Always at the stupidest possible moment.",
            d: ["We will ring you back", "I was number thirty-eight on the hotline and chose the call back. The mobile has been lying next to me ever since, face up. I have taken it to the toilet with me twice."]
        },
        {
            t: "Simply sit the fault out",
            next: "path_queue_aussitzen",
            m: 2, l: 10, a: 5, b: 5,
            r: "Flickering lines settle down by themselves now and then, you tell yourself. The first tickets about 'slow internet' are already trickling in. You mark them as 'under observation'. Observing is something you are good at.",
            d: ["Under observation", "The line is flickering, it is the provider's fault, and they have thirty-eight people in the queue. I set the tickets to 'under observation'. Then I observed the little light. It follows no pattern I know."]
        }
    ]
},
{
    id: "call_hotline_queue_2a",
    title: "Denis",
    reqStory: "path_queue_warten",
    text: "Denis finds the fault in four minutes ('Port is stuck, I am resetting it... any good?'), explains the cause in plain language and then says, half under his breath, the unthinkable: 'I will give you my direct line. For business faults. But do not tell ANYBODY that you have it.'",
    opts: [
        {
            t: "Send a fax of praise to Denis's firm",
            m: 10, l: 10, a: -15, b: 0,
            r: "You write a formal commendation. Three weeks later Denis has a promotion - to team leader, away from the hotline. His direct line now goes to voicemail. You have promoted away the one good thing about this provider. With a fax.",
            d: ["Praised away", "Denis from the provider fixed it in four minutes, and I sent his firm a fax full of praise. Now he is a team leader. On his direct line there is a machine that says how important I am."]
        },
        {
            t: "Stay sceptical, ask for a ticket number",
            m: 5, l: -5, a: 0, b: -5,
            r: "Trust is good, ticket numbers are better. Denis dictates one to you with audible regret - you have just turned down what passes for first-name terms in the provider world. The number will work. The direct line would have worked miracles.",
            d: ["The ticket number", "Denis from the faults desk wanted to give me his direct line, and I asked for the ticket number. It went quiet for a moment. He dictated it, twelve digits, very properly. At the last one he sighed."]
        },
        {
            t: "Note the direct line down and guard it",
            m: 5, l: 0, a: -10, b: 0,
            r: "You write the number on a slip of paper, laminate it in your mind and put it somewhere not even Kevin would find. A direct line to the faults desk. There are admins who would kill for that. You know some.",
            d: ["Denis's direct line", "I have the direct line of Denis. Faults desk. He asked me to give it to NOBODY. It is on a slip of paper now, and the slip is inside the manual that no one here ever opens. I am not writing down which."]
        }
    ]
},
{
    id: "call_hotline_queue_2b",
    title: "The Call Back",
    reqStory: "path_queue_callback",
    text: "Here it comes: your mobile rings - just as Dr Wichtig is standing at your desk wanting to explain something 'strategic, only briefly'. The display shows the provider's number. Place in the queue: saved. Timing: catastrophic.",
    opts: [
        {
            t: "Reject it, the boss comes first",
            m: 10, l: 10, a: 0, b: -5,
            r: "You reject the call back and take in fifteen strategic minutes on 'synergies in the digital space'. Afterwards you ring the hotline again: 'You are caller number... FORTY-ONE.' The queue knows no mercy and no yesterday.",
            d: ["Number forty-one", "The provider rang back when Dr Wichtig was standing next to me. I rejected the call. Fifteen minutes of synergies in the digital space, with gestures. After that I was number forty-one in the queue."]
        },
        {
            t: "Bring the boss in: 'Live escalation!'",
            rep: { "Dr. Wichtig": 3 },
            m: 10, l: 0, a: 10, b: -10,
            r: "'You see, Doctor - I am escalating the fault with the provider PERSONALLY, as we speak.' You put it on speaker. Dr Wichtig watches you direct a technician with visible fascination and whispers: 'THAT is a hands-on mentality.' The line comes back up and the impression lands.",
            d: ["Live escalation", "The provider rang back in the middle of a talk with Dr Wichtig. I am escalating this personally, I said, and put it on speaker. He watched and said hello to the technician. The man was called Uwe and said hello back."]
        },
        {
            t: "Answer it, let the boss wait",
            m: 15, l: -5, a: -5, b: 5,
            r: "'Excuse me, faults desk, I MUST take this.' Dr Wichtig waits with the expression of a man who has never waited. The line does get repaired during the call. You have traded internet against the boss's goodwill. Probably a fair rate.",
            d: ["I must take this", "Left the boss standing because the provider was ringing back. The line works again. All that time he stood by my desk, opening and closing my stapler. I had not realised how loud it is."]
        }
    ]
},
{
    id: "call_hotline_queue_2c",
    title: "Full Outage",
    reqStory: "path_queue_aussitzen",
    text: "All at once the flickering stops. Not because it is getting better - the line is now completely dead. Half the company is offline, Markus is bellowing in the stairwell that he was 'THIS CLOSE to closing', and the flood of tickets has developed a rhythm of its own.",
    opts: [
        {
            t: "Set up an emergency LTE hotspot",
            m: 15, l: -5, a: 5, b: -5,
            r: "Company mobile, data allowance, a strategically placed router: the ten most important desks are back online, prioritised by volume of complaint. It is a stopgap, it is slow, but it is YOUR stopgap. Improvisation is infrastructure too.",
            d: ["Ten desks online", "The flickering I had been observing {since} has stopped, because now everything is off. I made a hotspot out of the company mobile, for ten desks. The loudest first. Markus was number one before I had finished asking."]
        },
        {
            t: "Write an all-staff email about 'planned maintenance'",
            m: 5, l: 10, a: 0, b: 10,
            r: "One all-staff email turns a neglected fault into 'announced maintenance'. The complaints go quiet - nobody complains about something that was planned. Only Ms Elster replies: 'Announced? Where?' She archives announcements. All of them.",
            d: ["Planned maintenance", "Turned the full outage into 'announced maintenance', by all-staff email. Then there was peace. Only Ms Elster wrote back, one word and a question mark: 'Where?' She keeps a folder of announcements."]
        },
        {
            t: "The hotline after all - it is a full outage now",
            m: 30, l: 0, a: 15, b: 5,
            r: "'You are caller number... SIXTY-THREE.' The full outage has apparently driven every business customer in the region to the hotline. When you finally get through, the fault is 'known and being worked on'. You could have had that an hour ago. For less.",
            d: ["Number sixty-three", "Rang the hotline after all, I was number sixty-three. It would have been thirty-eight {since}. When I got through, the fault was 'known and being worked on'. I said thank you anyway."]
        }
    ]
},

{
    id: "call_junior_2a",
    title: "The Bot Flood",
    reqStory: "path_junior_ports",
    text: "The company network did not come through the night well: the open ports have drawn visitors from all over the world. And while you are still clearing up, Junior rings again: 'Oi! My server is LAGGING like mad! Make the internet faster!'",
    opts: [
        {
            t: "Build him a properly isolated private port",
            rep: { "Dr. Wichtig": 5 },
            m: 15, l: 5, a: 5, b: 0,
            r: "You build Junior a walled-off solution: one port, one server, zero contact with the company network. He is satisfied, his father hears about it ('My son says you are the only person here who knows anything') - and it occurs to you in passing to wonder where Junior's server physically stands. It looks familiar.",
            d: ["A port for Junior", "The boss's son has a port of his own now, all to himself, away from our network. He is supposed to have said I am the only one here who knows anything. Where is his server, by the way? The little light in the photo looked familiar."]
        },
        {
            t: "'Delegate' the problem to Kevin",
            rep: { "Kevin": -5 },
            m: 5, l: 10, a: 0, b: 5,
            r: "'Kevin, go and sort out the boss's son.' Two hours later Kevin and Junior have set up a second server together and are arguing about mods. You have not solved the problem. You have doubled it and given it a friend.",
            d: ["Kevin and Junior", "Passed the boss's son on to Kevin, his server was lagging. Two hours later there was a second one. They are arguing about mods now, you can hear it as far as the lift. Kevin asked if Junior can come round to play some time."]
        },
        {
            t: "Ports shut, network cleaned, truth endured",
            m: 25, l: -10, a: 10, b: -5,
            r: "You close everything, throw the bots out and harden the firewall. That takes Junior's server offline as well, and his howl of rage down the phone reaches frequencies only dogs can fully appreciate. The network is clean again, though.",
            d: ["Shut again", "Closed the ports I had opened {since} for the boss's son and spent the night throwing out bots. His server is off as well. He screamed down the phone, and in the yard a dog started up."]
        }
    ]
},
{
    id: "call_junior_2b",
    title: "The Private Word",
    reqStory: "path_junior_eskal",
    text: "Dr Wichtig asks you into his office and closes the door. 'My son claims you hit him. Through the telephone.' Pause. 'I am a father, Miller, but I am not mad. What actually happened?'",
    opts: [
        {
            t: "'Your son blackmails members of staff.'",
            rep: { "Dr. Wichtig": -5 },
            m: 5, l: 0, a: -5, b: 10,
            r: "The word 'blackmails' hangs heavy in the room. Dr Wichtig goes very quiet. 'That is a serious accusation against a child, Miller.' It is also a true one. But truth about the heir bears no fruit in this office. It feels magnificent anyway.",
            d: ["Your son blackmails staff", "Dr Wichtig closed the door and asked if I had hit his son through the telephone. Your son blackmails members of staff, I said. He picked up the photo from his desk and put it down again, a centimetre further to the left."]
        },
        {
            t: "Tell the unvarnished truth",
            rep: { "Dr. Wichtig": 5 },
            m: 10, l: 0, a: 5, b: -5,
            r: "You describe the call word for word, attempted blackmail included. Dr Wichtig listens, nods slowly and then says something astonishing: 'The boy needs boundaries. Not necessarily from you. But boundaries.' Briefly, you understand each other. It is unsettling.",
            d: ["The boy needs boundaries", "Told the boss what his son said on the phone {since}, word for word. He nodded. 'The boy needs boundaries. Not necessarily from you.' Then we both looked at the photo, Junior still has a gap in his teeth in it."]
        },
        {
            t: "Squirm and apologise for everything",
            rep: { "Dr. Wichtig": -5 },
            m: 5, l: 5, a: 5, b: 10,
            r: "You apologise for something you did not do. Dr Wichtig registers it with the look of a man who scents weakness for a living. 'Interesting. So my son does NOT exaggerate.' You have just signed a confession for an imaginary offence.",
            d: ["Apologised", "Apologised to Dr Wichtig for hitting his son through the telephone. I had not hit him. 'Interesting,' he said. I walked out backwards and took the umbrella stand with me."]
        }
    ]
},
{
    id: "call_junior_2c",
    title: "Negative Polarity",
    reqStory: "path_junior_matrix",
    text: "Dr Wichtig intercepts you in the corridor. 'My son tells me our firewall has NEGATIVE POLARITY. Why am I hearing that from a twelve-year-old? How serious is it? What does the fix cost?' Your own bluff is facing you in a tailored suit.",
    opts: [
        {
            t: "Give the trick away at Junior's expense",
            rep: { "Dr. Wichtig": 3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "You confess the bluff. Dr Wichtig looks at you for a long moment - then the corner of his mouth twitches. 'You... administered my son.' He walks off shaking his head, but the twitch was there. You saw it. There are no witnesses.",
            d: ["The corner of his mouth", "Our firewall has negative polarity, the boss knows this from his son, and his son has it from me. I owned up. 'You administered my son.' The corner of his mouth went up, the left one, for about a second."]
        },
        {
            t: "'Already fixed. No costs incurred.'",
            m: 5, l: 10, a: 0, b: 5,
            r: "The answer bosses most like to hear: done and free of charge. Dr Wichtig nods, satisfied. The polarity thereby counts as a real problem that was solved - and will appear in his next board presentation as an example of 'proactive IT excellence'. With your name on it.",
            d: ["Already fixed", "Dr Wichtig caught me in the corridor about the negative polarity I had explained to his son {since}. Already fixed, I said, free of charge. He made a note. It is going into a presentation, with an arrow."]
        },
        {
            t: "Set up a 'Project Polarity Reversal'",
            rep: { "Dr. Wichtig": 3 },
            m: 15, l: 10, a: 0, b: -5,
            r: "You sketch out a three-phase plan with a serious face. Dr Wichtig approves budget for things you wanted to buy anyway: new switches, a UPS battery, decent cabling. The polarity is 'recalibrated' every quarter. The most honest dishonest project in the company's history.",
            d: ["Project Polarity Reversal", "An excuse for a twelve-year-old has become a project, three phases, with a budget. It pays for new switches and decent cables. Recalibration is every quarter. I have drawn a little dial in my calendar."]
        }
    ]
},

{
    id: "call_boss_tunnel_2a",
    title: "The Cut",
    reqStory: "path_tunnel_ja",
    text: "The all-staff email arrives two hours later: 'On the recommendation of the IT department, the IT budget will be optimised at month end (-40%).' On the recommendation. Of IT. In a tunnel you said 'Yes, sir' to your own cut.",
    opts: [
        {
            t: "Get a meeting with the boss: clear the misunderstanding up",
            rep: { "Dr. Wichtig": -3 },
            m: 15, l: 0, a: 10, b: 5,
            r: "'But you said YES, SIR, Miller. I have witnesses. The tunnel.' Dr Wichtig takes a climb-down personally. You talk the cut down to twenty per cent - officially 'following constructive dialogue'. It has the shape of a victory. It is not one.",
            d: ["I have witnesses. The tunnel", "Went to see the boss, because the IT budget is down forty per cent, on the recommendation of IT. I had said 'Yes, sir' in the tunnel {since}. Now it is twenty, 'following constructive dialogue'. In the corridor I worked out what a dialogue costs."]
        },
        {
            t: "Stoically work with nothing",
            m: 10, l: 5, a: 10, b: -5,
            r: "No new budget means: Egon's cellar becomes the purchasing department, cables get patched instead of replaced, and every acquisition is now called 'a repair'. It is undignified and works alarmingly well. That is the most depressing part of it.",
            d: ["Everything is a repair now", "Forty per cent less budget, and I said 'Yes, sir' to it myself. Egon unlocked the cellar for me. We patched cables and built one power supply out of two. It hums a note I had not heard before."]
        },
        {
            t: "Set Ms Elster looking for procedural errors",
            rep: { "Frau Elster": 5 },
            m: 15, l: 0, a: 5, b: 0,
            r: "Ms Elster reads the cancellation email twice and smiles thinly: 'Budget changes require the written form under Annex 7. An announcement from a tunnel is not the written form.' The matter is frozen 'pending formal review'. Bureaucracy, at long last on your side.",
            d: ["Annex 7", "Ms Elster has stopped the cut to our budget. An announcement from a tunnel is not the written form, says Annex 7. She smiled thinly and put the matter in a folder, a ruler on the folder and her hand on the ruler."]
        }
    ]
},
{
    id: "call_boss_tunnel_2b",
    title: "The Next Tunnel",
    reqStory: "path_tunnel_klick",
    text: "He rings again. Static again - the man finds tunnels the way other people find parking spaces. 'Miller! At last! Right, AS DISCUSSED: you will take care of *KRRRK* ... by Friday! Are we *KCHHH* ...agreed?!' Nothing was ever discussed. There is no as-discussed.",
    opts: [
        {
            t: "Guess, and agree with conviction",
            m: 5, l: 5, a: 15, b: 5,
            r: "'Yes, sir, by Friday!' You have no idea what for. By Friday you will pre-emptively have done everything he might have meant: reports, backups, the wobbly projector in the board room. A week of work against one sentence of static. The tunnel always wins.",
            d: ["By Friday", "AS DISCUSSED, bellowed the boss from the next tunnel, by Friday, and I could not make out what. Yes, sir, I said. Now I am doing everything he might have meant. I started with the projector."]
        },
        {
            t: "'Bad line - I will summarise by email'",
            m: 10, l: -5, a: 5, b: -5,
            r: "The oldest trick in administration: put it in writing. Your email ('Just to make sure I have understood you correctly...') forces him to formulate the instruction himself. His reply: 'Fine as it is.' To an email with three open readings in it. But you have it in writing.",
            d: ["Fine as it is", "The boss gave me an order from inside a tunnel. I wrote him an email asking if I had understood correctly, with three possibilities. His reply: 'Fine as it is.' I printed it out and ticked all three."]
        },
        {
            t: "Hang up again - the tunnel did it",
            m: 2, l: 10, a: 0, b: 10,
            r: "Two dead spots in one day stretches the credibility of physics. On the third call the tunnel has ended and the voice is very clear: 'Miller. Your phone. Repair it. NOW.' Your phone is fine. That is now the problem.",
            d: ["Your phone. Repair it", "I have hung up on the boss twice and blamed the tunnel. By the third call he was out of it and easy to hear. I am to repair my phone. I unscrewed it and screwed it together again, in front of everybody."]
        }
    ]
},

{
    id: "call_elster_excel_2a",
    title: "Ticket #4711",
    reqStory: "path_excel_ticket",
    text: "Ms Elster has delivered: Ticket #4711, immaculate. Fourteen attachments, a fault log in tabular form, a list of witnesses, escalation level 'high'. In CC: Dr Wichtig. The closing sentence: 'Prompt processing in accordance with the service agreement is requested.' There is no service agreement. Perhaps there is now.",
    opts: [
        {
            t: "Send Kevin over as first responder",
            rep: { "Kevin": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Kevin sets off with the toolbox and comes back an hour later transformed: neatly combed, with a slice of cake in foil. 'Ms Elster is dead nice?! We restarted everything and talked about her cat.' The ticket is closed. Kevin has an ally now.",
            d: ["Kevin came back combed", "Ms Elster wrote a ticket, fourteen attachments and a list of witnesses. I sent Kevin. An hour later he was back with a wet parting and cake in foil. They had talked about her cat."]
        },
        {
            t: "Work the ticket by the book",
            rep: { "Frau Elster": 3 },
            m: 20, l: -5, a: 10, b: -5,
            r: "You answer every attachment, document the solution and close it immaculately. Ms Elster replies with one sentence: 'So it can be done.' That is reproach and recognition in five words. The ticket system does not permit any more closeness than that.",
            d: ["So it can be done", "Answered ticket 4711 from Ms Elster, all fourteen attachments, in her order. 'So it can be done,' she wrote back. I spent a while thinking about where one hangs that."]
        },
        {
            t: "Close the ticket: 'Cannot reproduce'",
            rep: { "Frau Elster": -5 },
            m: 5, l: 10, a: 0, b: 10,
            r: "The classic ticket burial. Except: Ms Elster reproduces. She opens #4712 referencing #4711, with screenshots at one-minute intervals and the new escalation level 'critical'. Dr Wichtig, still in CC, has sent a read receipt in the meantime.",
            d: ["Cannot reproduce", "Closed Ms Elster's ticket, 'Cannot reproduce'. Then came the next one. Screenshots, one a minute, from 9:14 to 9:52. In one of them you can see a cat reflected in the screen, a framed one on her desk."]
        }
    ]
},
{
    id: "call_elster_excel_2b",
    title: "The Thank-You Cake",
    reqStory: "path_excel_retterin",
    text: "Ms Elster is standing in the server room - holding a cake plate. 'Marble cake. Home-made. You saved my accounts, Mr Miller.' She puts the plate down and then simply stays where she is, as though she had something else to say and did not know how.",
    opts: [
        {
            t: "Accept the cake and the time",
            rep: { "Frau Elster": 5 },
            m: 15, l: 10, a: -10, b: 0,
            r: "You eat marble cake between the racks while Ms Elster talks: about Rüdiger, about the previous boss, about the fact that for eleven years she has been the only one who understands the accounts. 'You are the first person from IT who does not sigh when I ring.' You sigh inwardly. Never audibly again.",
            d: ["Marble cake between the racks", "Ms Elster stood in the server room with a cake plate, because {since} I had found her spreadsheet. We ate standing up. For eleven years she has been the only one who understands the accounts. I wiped the crumbs off the rack before the fan got them."]
        },
        {
            t: "Cut it politely short: too much on",
            rep: { "Frau Elster": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Thank you very much, Ms Elster, I am afraid I have to...' She nods at once, too quickly, takes the plate and leaves you a single slice on a piece of paper. The piece of paper is a napkin with a cat printed on it. The cake tastes superb. It does not help.",
            d: ["The napkin with the cat", "Ms Elster baked me a marble cake, and I had a lot on. She nodded very fast and went. She left one slice, on a napkin with a cat on it. I ate round him."]
        },
        {
            t: "Ask to see a photo of Rüdiger",
            rep: { "Frau Elster": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Her face lights up like a freshly patched server. There follow: 34 photos, two videos ('He was still little then!') and the information that Rüdiger is diabetic but brave. Ten minutes of your life, an ally for life. In Accounts.",
            d: ["Thirty-four photos", "Asked Ms Elster if she has a photo of Rüdiger. She has thirty-four and two videos. He is diabetic but brave. In the last but one he is lying in a ring binder, letter R."]
        }
    ]
},

{
    id: "call_phish_2a",
    title: "Revenge Calls Back",
    reqStory: "path_phish_troll",
    text: "They have not forgotten. 'Mr Miller' - they know your name now - 'Your computer has NOW REALLY got virus. Very bad.' Since this morning they have been working through the company's extensions one by one. The caller sounds personally offended. 45 minutes of the Any Key leave a mark.",
    opts: [
        {
            t: "Company-wide warning plus number block",
            m: 15, l: -5, a: 5, b: -5,
            r: "All-staff email with sample lines from the script, a block list on the phone system, a quiet word with the usual suspects ('Chantal: give remote access to NOBODY. Nobody.'). The wave of calls runs into nothing. Unspectacular, effective, grown-up. Almost a shame.",
            d: ["The all-staff email", "The lady from the wrong Microsoft has rung the whole building, because {since} I kept her busy for three quarters of an hour asking about the Any key. I sent round a warning. Chantal got it again in person, with gestures."]
        },
        {
            t: "Brief Gabi and let her take it on",
            rep: { "Gabi": 5 },
            m: 10, l: 5, a: -10, b: 0,
            r: "Gabi listens to the script and smiles the smile of a woman with thirty years of Reception behind her. From now on every 'Microsoft' call goes to her. Her record by the end of the week: 73 minutes, including invented modem noises made with her mouth. The calls stop for good after that.",
            d: ["Seventy-three minutes", "All calls from the wrong Microsoft go to Gabi now. Seventy-three minutes is her record, with modem noises that she does herself. I stood beside her. She held the receiver away so that I could laugh."]
        },
        {
            t: "Ignore it, it will burn itself out",
            m: 2, l: 10, a: 0, b: 5,
            r: "It probably will. Eventually. Until then the extensions keep ringing, and somewhere in this building there is guaranteed to be somebody who only wanted 'a bit of quick help'. You know this building. You do not know this somebody yet. You will meet.",
            d: ["It rings along the corridor", "The wrong Microsoft is now ringing every extension in turn, and I let it ring. You can hear it travel, door to door. Outside Accounts it stopped. Somebody had picked up."]
        }
    ]
},
{
    id: "call_phish_2b",
    title: "The Claim",
    reqStory: "path_phish_karte",
    text: "The company card has been emptied, the bank has the case, and there is an appointment in your calendar called nothing but 'Clarification'. Attendees: Dr Wichtig, Ms Elster, you. There are meetings you come out of smaller than you went in.",
    opts: [
        {
            t: "Full disclosure plus a criminal complaint",
            m: 25, l: -5, a: 15, b: -10,
            r: "You put it all on the table: sequence of events, times, your own fault, the complaint filed, the card stopped. It is the most uncomfortable meeting of your year - and the only course that leaves you credible afterwards. Dr Wichtig says only: 'At least you are not covering it up.' That will have to do.",
            d: ["Appointment: Clarification", "Told the boss everything, how {since} I read the company card out over the phone. Date, time, complaint filed. Ms Elster sat there ticking it off. 'At least you do not cover things up,' he said. The chair was lower than usual."]
        },
        {
            t: "Talk about an 'unclear debit'",
            m: 10, l: 10, a: 5, b: 15,
            r: "You talk about 'unresolved booking transactions' and hope for fog. But Ms Elster is at the table, and Ms Elster matched the debits against your call log to the minute long ago. She says nothing. She simply lays a printout on the table. The fog lifts very quickly.",
            d: ["A printout on the table", "Unresolved booking transactions, I said in the meeting, about the empty company card. Ms Elster said nothing. She laid my call log beside the bank statement and moved the two sheets about until the lines were level."]
        },
        {
            t: "Ask Ms Elster for help beforehand",
            rep: { "Frau Elster": 5 },
            m: 15, l: 0, a: 5, b: -5,
            r: "Ms Elster listens to the disaster, sighs once, deeply - and reaches for the receiver. She knows a Ms Krämer at the bank, personally, since 2009. Eight minutes later the chargeback is under way. 'Next time', she says as she hangs up, 'you ring ME first.' Yes ma'am.",
            d: ["Ms Krämer", "Ms Elster rang the bank, because of the company card I had read out on the phone. There is a Ms Krämer there. Eight minutes, then the money was on its way back. Next time I ring her first. It was not a request."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): calls where a sense of duty is the most
   expensive reflex.
   ============================================================ */

{
    id: "call_falle_umfrage",
    title: "The Staff Survey",
    text: "'Good afternoon, this is the Institute for Workplace Climate, acting for your group head office. The survey takes only three minutes and is of course entirely anonymous.' The words 'of course' carry a stress that can only be described as a warning.",
    opts: [
        {
            t: "Answer honestly and at length",
            m: 10, l: 0, a: 5, b: 35,
            next: "path_umfrage_ehrlich",
            r: "You speak openly about budget, staffing levels and the coffee machine. Three weeks later Dr Wichtig quotes verbatim in the departmental meeting from 'an anonymous response out of IT'. IT consists of you. Anonymity at a sample size of one is a mathematically demanding concept.",
            d: ["Of course anonymous", "The Institute for Workplace Climate asked me questions, three minutes, of course entirely anonymous. I talked about the budget and about the coffee machine. I am the only one in IT. It struck me as I was saying 'my colleagues and I'."]
        },
        {
            t: "Politely fob them off: no time",
            m: 2, l: 5, a: 5, b: 10,
            r: "Three minutes was too much for you - the report gives that a category of its own: 'Refusal to participate: IT (100%)'. Head office, in its experience, reads silence not as a shortage of time but as a condition. A follow-up conversation 'for activation purposes' will be offered. Compulsory.",
            d: ["Refusal to participate", "Turned down an anonymous survey, I did not have three minutes. Would I care to give reasons for refusing. Not for that either. I heard her tick a box, and then another."]
        },
        {
            t: "Top marks everywhere, finished quickly",
            m: 5, l: 10, a: 10, b: 0,
            r: "Five stars on everything, no follow-up questions, hung up. The report duly certifies 'outstanding satisfaction despite lean provision' for IT - which officially proves that the lean provision is enough. Your next budget request will be refused with your own top mark.",
            d: ["Five stars", "Gave top marks everywhere in the staff survey, it was quicker that way. Equipment five, staffing five, coffee five. As I hung up, a fan behind me gave out."]
        }
    ]
},
{
    id: "call_falle_vorstand",
    title: "Missed Call",
    text: "The display shows: 1 missed call, board secretariat, six minutes ago. No message, no email, just the bare number. Six minutes. In board time that is either three seconds or an eternity, and you have no way of telling which.",
    opts: [
        {
            t: "Ring Gabi first: what is this about?",
            m: 5, l: 5, a: 0, b: 5,
            r: "Gabi knows, naturally: 'Projector for Room 1, it flickers. And do not say you had it from me.' The call back then goes off with total composure - but five minutes of detective work round two corners for a projector says something about this building. And about you. And about projectors.",
            d: ["Room 1 flickers", "A missed call from the board, and I asked Gabi first. It was a projector. 'And do not say you had it from me.' When I rang back I was very surprised to hear that it flickers."]
        },
        {
            t: "Dutifully ring back at once",
            m: 5, l: 0, a: 10, b: 30,
            r: "You ring back - straight into the board meeting in progress, where the secretary's phone is lying on speaker because a conference call is due any second. Eight executives hear your 'Yes hello, Miller here, you tried to reach...?'. It was about a projector. It sounded like a man going under.",
            d: ["Eight people on speaker", "Rang the board back, right in the middle of the meeting, on speaker. 'Yes hello, Miller here, you tried to reach me?' Eight people listened. It was about a projector. Somebody straightened a chair."]
        },
        {
            t: "Wait until they get in touch again",
            m: 5, l: 5, a: 10, b: 0,
            r: "Strategic patience - except that your head refuses to join in: for two hours you privately compose scenarios ranging from the sack to promotion. When the secretariat rings again two hours later, it is about a projector. The pulse of those two hours appears in no statistic. It was there all the same.",
            d: ["Two hours", "The board had rung me, and I waited. In the first hour I was sacked, in the second I was promoted. Then the phone went. Could I have a look at the projector some time."]
        }
    ]
},

	{
		id: "call_kamera_schwarz",
		title: "Frau Brandt (Sales office)",
		text: "'Mr Miller, I have been in this video call for ten minutes and all anybody sees is a black picture. The client is on it as well. Can you repair that from where you are?'\n\nIn the background somebody says very distinctly: 'We still cannot see you.'",
		opts: [
			{
				t: "Ask whether something is stuck over the lens",
				m: 5, l: 0, a: 0, b: 0,
				r: "Short pause. 'There is a little slider thing... oh.' She had pushed shut the camera cover that IT fitted for her two years ago, on data protection grounds. Five minutes, one problem, no harm done.",
				d: ["A little slider", "Ms Brandt was in a video call, and everybody saw black. Is something stuck to the lens, I asked. 'There is a little slider thing.' I had fitted it for her two years ago myself, for data protection."]
			},
			{
				t: "'Video hardware is the manufacturer's business.'",
				m: 2, l: 15, a: -5, b: 15,
				r: "You pass it on and hang up. Two minutes saved. Ms Brandt writes an email to her head of department, who forwards it to yours, with the word 'regrettable' in it.",
				d: ["The manufacturer's business", "Ms Brandt's camera was showing a black picture, in the middle of a client call, and I referred her to the manufacturer. An email then went through the building, from one boss to the next. It reached me with the word 'regrettable' in it."]
			},
			{
				t: "Walk her through the settings step by step",
				m: 15, l: -5, a: 10, b: 0,
				r: "She has no vocabulary whatsoever for what she is looking at. 'The blue thing? No, the other blue thing.' After a quarter of an hour the camera works, the meeting is over and the client has hung up.",
				d: ["The other blue thing", "Took Ms Brandt through her camera settings for a quarter of an hour. 'The blue thing?' The other one. At the end she had a picture. She waved, and the client was gone."]
			},
			{
				t: "Dial into the meeting yourself and take over",
				m: 20, l: -10, a: 5, b: -5,
				next: "path_brandt_screenshare",
				r: "You dial in and ask her to share her screen. She shares it. She shares the whole screen. The client is now looking at her email, her calendar and a folder called 'Application final'.",
				d: ["Application final", "Dialled into Ms Brandt's video call and asked her to share her screen. She shared all of it. Her email, the calendar and a folder called 'Application final'. The client asked if he might just write something down."],
				rep: { "Markus": 5 }
			}
		]
	},
	{
		id: "call_brandt_screenshare",
		reqStory: "path_brandt_screenshare",
		title: "Frau Brandt (Again)",
		text: "'Mr Miller, about the video call. The client saw the folder. My boss rang the client. Now my boss knows about the folder.'\n\nShe sounds very calm. That is rarely a good sign.",
		opts: [
			{
				t: "'I did not see anything.'",
				m: 5, l: 0, a: 0, b: 0,
				rep: { "Markus": 5 },
				r: "That is all you say. She thanks you and hangs up. Two weeks later there is a chocolate bar on your keyboard, with no note.",
				d: ["Did not see anything", "Ms Brandt's boss now knows about the folder that everybody had on their screens {since}. I did not see anything, I said. You could hear her breathe out. She has pushed the slider shut on her camera again, with tape over it."]
			},
			{
				t: "Ask what was in the folder",
				m: 10, l: 5, a: 10, b: 5,
				r: "She hangs up without a word. The folder is still called 'Application final', and where she applied to remains her secret. Somewhere with working cameras, presumably.",
				d: ["What was in it?", "Asked Ms Brandt what is in the folder 'Application final'. She hung up. It was none of my business. Afterwards I went through my own folders and renamed two."]
			},
			{
				t: "Offer to explain the screen sharing technically",
				m: 10, l: -5, a: 5, b: -5,
				r: "You write to her boss explaining that sharing an entire screen transmits every open window and that this is a known operating risk. It even happens to be true. Whether it helps, you never find out.",
				d: ["A known operating risk", "Wrote to Ms Brandt's boss that sharing a screen transmits every window. A known operating risk. He asked how one can check what other people have shared. I took a very long time not answering that email."]
			}
		]
	},
	{
		id: "call_zeiterfassung",
		title: "Herr Kunz (Stores)",
		text: "'Here, I forgot to clock out yesterday. It says 23:40 now. Can you just change that? You can get in anywhere.'\n\nHe says it in the tone of somebody asking you to close a window.",
		opts: [
			{
				t: "'That is HR's job, not mine.'",
				m: 5, l: 0, a: 5, b: 0,
				r: "You point him at the correction form. He thinks that is bureaucracy gone mad and says so. Then he hangs up and fills it in.",
				d: ["The correction form", "Mr Kunz from Stores forgot to clock out, and I was to just change it. There is a form for that. He thought it was bureaucracy, loudly. While he was filling it in he rang twice more to ask what goes under 'Reason'."]
			},
			{
				t: "Just correct the entry",
				m: 10, l: -5, a: -5, b: 5,
				next: "path_zeit_manipuliert",
				r: "Two clicks, clocking-off time set to 16:12, done. He is delighted and announces he will be needing this again at some point. The database records every change, but you leave that part out.",
				d: ["16:12", "Set Mr Kunz's time to 16:12, two clicks. The system says who did it. He will be needing this again, he said. I closed the window, then opened it once more to see if my name is really there."]
			},
			{
				t: "Offer to walk him through the form",
				m: 20, l: -10, a: 0, b: -5,
				r: "You go down to Stores and fill it in together with him. It takes longer than any correction and it is the only way where nobody has to explain anything afterwards.",
				d: ["Together in Stores", "Filled in the correction form with Mr Kunz, down in Stores, on top of a parcel. We thought for a long time about 'Reason'. It now says 'mind elsewhere'. The parcel was addressed to me, it had been there since March."]
			},
			{
				t: "'No problem, but it'll cost you a coffee.'",
				m: 10, l: 0, a: -10, b: 10,
				next: "path_zeit_manipuliert",
				loot: "donut",
				r: "You change the entry and twenty minutes later he brings you a coffee and a doughnut up from the canteen. The doughnut is yesterday's. So is the entry now.",
				d: ["It'll cost you a coffee", "Changed Mr Kunz's clocking-off time in return for a coffee. He brought a doughnut too, yesterday's. I bit into it and looked at the log. There was my account, with the time."]
			}
		]
	},
	{
		id: "call_zeit_revision",
		reqStory: "path_zeit_manipuliert",
		char: "Frau Elster",
		title: "Frau Elster (Accounts)",
		text: "'Mr Miller. An entry in the time system has been changed after the fact. From an account with full rights. There is exactly one such account.'\n\nYou can hear her turning pages. She has printed the matter out.",
		opts: [
			{
				t: "Ask why she reads the logs",
				m: 5, l: 0, a: 15, b: 10,
				rep: { "Frau Elster": -5 },
				r: "'Because they are there, Mr Miller.' She says it as though she had been expecting the question for years and had learned the answer by heart.",
				d: ["Because they are there", "Ms Elster noticed that a clocking-off time had been changed, by me. Why do you read the logs, I asked. 'Because they are there, Mr Miller.' She turned the page, and there was another one."]
			},
			{
				t: "Admit it and record the matter",
				m: 15, l: -5, a: 5, b: 5,
				rep: { "Frau Elster": 5 },
				r: "You explain what happened and enter it in the log yourself. She nods audibly. 'Documented, it is no longer a mistake, it is a matter of record.' Apparently that is how it works here.",
				d: ["A matter of record", "Admitted to Ms Elster that I changed Mr Kunz's time {since}. We entered it together. It is no longer a mistake now, it is a matter of record. She gave me the number and told me to remember it."]
			},
			{
				t: "Blame it on a system fault",
				m: 10, l: 10, a: 0, b: 20,
				rep: { "Frau Elster": -10 },
				r: "You invent a synchronisation fault. She stays silent three seconds too long and then thanks you extremely politely. The printout goes into a folder that officially does not exist.",
				d: ["Synchronisation fault", "Told Ms Elster that the changed time was a synchronisation fault. She said nothing for three seconds. Then she thanked me very politely. I heard a folder being opened, a big one."]
			}
		]
	},
	{
		id: "call_headset_echo",
		title: "Herr Doblinger (Purchasing)",
		startNode: "root",
		nodes: {
			root: {
				text: "'Everyone says there is an echo. I can hear myself. I can hear MYSELF, Mr Miller.'\n\nHe really can hear himself. So can everybody else. Twice.",
				opts: [
					{ t: "Ask whether another device is in the meeting", next: "geraet" },
					{ t: "Dangle a new headset", next: "headset" },
					{ t: "Put the headphones on and stay calm", req: "headphones", next: "ruhig" }
				]
			},
			geraet: {
				text: "'Only my PC. And my mobile. But that is purely so I catch what is being said, in case the PC fails.'\n\nThe mobile is in the same meeting. On speaker. Next to the microphone.",
				opts: [
					{ t: "Ask him to drop out on the mobile", next: "res_handy" },
					{ t: "Say nothing and listen", next: "res_zuhoeren" }
				]
			},
			headset: {
				text: "'At last! Could you order a wired one? Those wireless things interfere with the Wi-Fi, as everybody knows.'\n\nHe works in Purchasing. He could order it himself. He knows that.",
				opts: [
					{ t: "Promise the order and raise a ticket", next: "res_bestellung" },
					{ t: "Refer him to Purchasing", next: "res_einkauf" }
				]
			},
			ruhig: {
				text: "You put the headphones on, turn the feedback echo down and listen to him without it hurting your teeth. After twenty seconds he says, entirely on his own: 'Hang on, my mobile is in here as well.'",
				opts: [
					{ t: "Wait in silence", next: "res_ruhig" }
				]
			}
		},
		results: {
			res_handy: { txt: "He drops out on the mobile, the echo is gone, and he informs the meeting that you 'changed something on the server'. There is no point contradicting him at this stage.", d: ["The second device", "Mr Doblinger could hear himself, twice. He was in the same meeting on his computer and on his mobile, one beside the other. Afterwards he told them I had changed something on the server. Somebody has thanked me for it."], m: 10, l: -5, a: 5, b: -5 },
			res_zuhoeren: { txt: "You stay silent. He talks to his own echo for eleven minutes and concludes that the line is overloaded. You did nothing at all in that time and found it enormously restful.", d: ["Eleven minutes of echo", "Mr Doblinger talked to his own echo for eleven minutes, and I listened. His mobile was in the meeting too, he had just told me so. Once he interrupted himself and then apologised."], m: 15, l: 15, a: -15, b: 5 },
			res_bestellung: { txt: "You raise a ticket, which lands in Purchasing, which is to say with him. In two weeks he will reject it because there is no budget, and ring you to complain about it.", d: ["A headset with a cable", "Put in for a headset for Mr Doblinger from Purchasing, one with a cable. The request goes to Purchasing. He will examine it. Under 'Urgency' I thought for a long time and then wrote 'echoes'."], m: 10, l: 0, a: 5, b: 0 },
			res_einkauf: { txt: "'I am supposed to order it myself?' He says it as though you had asked him to repair the copier. He does it, though, and it even arrives.", d: ["Order it yourself", "Mr Doblinger wanted a new headset, and I referred him to Purchasing. He is Purchasing. 'I am supposed to order it myself?' It came three days later with a delivery note, signed by him, to him."], m: 5, l: 0, a: 10, b: 5 },
			res_ruhig: { txt: "He solves his own problem while you say nothing. He thanks you effusively for your help. You provided none, and today that is the best possible outcome.", d: ["Hang on, my mobile", "Put my headphones on and kept quiet while Mr Doblinger described his echo. After twenty seconds he found out for himself that his mobile is in the meeting. He thanked me effusively. I said 'you are welcome', and that really was all."], m: 5, l: 5, a: -5, b: 0 }
		}
	},
	{
		id: "call_lizenz_admin",
		title: "Frau Özdemir (Project office)",
		text: "'I need this conversion program, but the computer says I have no rights. Could you just tell me your password? Then I will do it myself and you will have some peace.'\n\nShe means it kindly. That does not make it any better.",
		opts: [
			{
				t: "'Just install whatever you can find.'",
				m: 2, l: 20, a: -5, b: 20,
				r: "You hang up. She finds something. It even works, after a fashion, and merely shows an advert for a data recovery service every twenty minutes. The call about that one reaches you next week.",
				d: ["Whatever you can find", "Ms Özdemir needed a conversion program, and I told her to install whatever she could find. She found something. Every twenty minutes you can hear an advert for data recovery through the wall."]
			},
			{
				t: "Check the program and install it yourself",
				req: "admin_pw",
				m: 20, l: -10, a: 5, b: -10,
				r: "You take a look at what she found: freeware with four advertising banners and an installer that changes the home page without asking. Instead you install the program the company licensed years ago, and show her where it lives.",
				d: ["Licensed for years", "Ms Özdemir wanted to install some freeware with four advertising banners. I showed her the program we have been paying for all these years. It is in the start menu, under D. She asked what the D is for. 'Do not delete.'"]
			},
			{
				t: "Give her the password, she is trustworthy after all",
				rem: "admin_pw",
				next: "path_pw_verraten",
				m: 5, l: 5, a: -5, b: 25,
				r: "You tell her. She repeats it out loud, spells it back to be sure and writes it on a note. From tomorrow the note is stuck to her monitor. A password hanging up in an open-plan office is not a password any more — you are going to have to change it.",
				d: ["Spelled out loud", "Told Ms Özdemir my password so that she could install something. She repeated it, out loud, and then spelled it. It was so quiet in the open-plan office that somebody said 'Hang on, the third one again.'"]
			},
			{
				t: "Refuse and raise a ticket for the approval",
				m: 10, l: 0, a: 5, b: 0,
				r: "You explain that you do not hand out passwords, and you raise a request for the software approval. She thinks that is a palaver. She is right. It stands all the same.",
				d: ["A palaver", "Ms Özdemir wanted my password, just quickly. I raised a ticket for the approval instead. She called it a palaver. I then approved it myself, it had come to me after all."]
			}
		]
	},

	{
		id: "call_ceo_sonnenwind",
		reqStory: "path_ceo_sonnenwind",
		char: "Dr. Wichtig",
		title: "Dr. Wichtig the CEO",
		text: "'Miller, I have told the trade press about our solar wind problem. They found it thoroughly exciting. I need a concept by Friday for how we harden our infrastructure against solar winds.'\n\nHe has not forgotten it. He has built on it.",
		opts: [
			{
				t: "Write a concept that costs nothing",
				m: 25, l: -10, a: 5, b: -10,
				rep: { "Dr. Wichtig": 5 },
				r: "You produce two pages on earthing, surge protection and redundant power supplies — all of it in place for years. He does not read it, but he forwards it. The supervisory board finds the approach forward-looking.",
				d: ["Two pages against the sun", "Wrote a concept against solar winds, two pages, made up of things we already have. The supervisory board finds it forward-looking. I put a picture of an extension lead in the annex, with labels."]
			},
			{
				t: "Admit that it was never solar winds",
				m: 10, l: 0, a: 10, b: 20,
				rep: { "Dr. Wichtig": -10 },
				r: "You explain that his iPad had simply been flat that day. He listens to that and then says: 'And why did you let me tell the press?' There is no good answer to that.",
				d: ["It was the battery", "Dr Wichtig has told the trade press about the solar winds I made up on the phone {since}. It was your battery, I said. Why had I let him tell them that, he asked. The magazine was on his desk already, open."]
			},
			{
				t: "Let Kevin write the concept",
				m: 5, l: 15, a: -5, b: 10,
				rep: { "Kevin": 5 },
				r: "Kevin is thrilled and delivers eleven pages, seven of them on solar storms in general and one on a film he watched about them. The CEO prints it out and puts it on display in reception.",
				d: ["Eleven pages by Kevin", "Kevin has written the concept against solar winds, eleven pages, one of them about a film. The boss had it printed and bound. It is in Reception beside the sweets, and Gabi says people take one."]
			}
		]
	},
	{
		id: "call_markus_papier",
		reqStory: "path_markus_papier",
		char: "Markus",
		title: "Markus the Head of Sales",
		text: "'That PDF stunt of yours cost me forty-two euros. I drove to the print shop across the road and printed the quote there. Along with the internal costings on page four.'\n\nHe does not say it as a complaint. He says it as an invoice.",
		opts: [
			{
				t: "Ask whether the file is still on their machine",
				m: 15, l: -5, a: 10, b: -10,
				rep: { "Markus": 5 },
				r: "It is still on it. You ring, the shop owner deletes the job and finds the fuss overdone. Markus never mentions the incident again, which in his language is gratitude.",
				d: ["The print shop opposite", "Markus printed his quote at the print shop, along with our internal costings. I rang them and had the job deleted. The man in the shop thought it was a lot of fuss. Our margin was nothing special, he said."]
			},
			{
				t: "Teach him to print double-sided",
				m: 20, l: -10, a: 15, b: -5,
				r: "You go upstairs and set his printer up for him. In the course of it he calls you 'colleague' twice and 'young man' once, and you are eleven years older than he is.",
				d: ["Double-sided", "Showed Markus how his printer does both sides, so that he stops driving to the print shop. He called me 'young man'. I am eleven years older than he is. I did not tell him, I was pleased."]
			},
			{
				t: "Let the forty-two euros pass without comment",
				m: 5, l: 5, a: 0, b: 5,
				r: "You say nothing. He submits the receipt as expenses, annotated 'IT not available'. Ms Elster will read that. Ms Elster reads everything.",
				d: ["Forty-two euros", "Markus spent forty-two euros at the print shop because I had sent him a PDF. I did not comment. His expenses claim says 'IT not available'. I was sitting here the whole time, I even aired the room."]
			},
			{
				t: "'Why print internal costings externally?'",
				m: 10, l: 0, a: 5, b: 15,
				rep: { "Markus": -10 },
				r: "The question is fair and it lands. He gets loud, then quiet, then he says: 'Report me, then.' Both of you know that you will not. But it has been said now.",
				d: ["Report me, then", "Asked Markus why he prints our internal costings at a print shop. First he got loud, then quiet. 'Report me, then.' He pushed a chair over to me, and neither of us said anything until his phone rang."]
			}
		]
	},
	{
		id: "call_egon_switch",
		reqStory: "path_egon_switch",
		char: "Egon",
		title: "Egon the Caretaker",
		text: "'That box the water got into — I unscrewed it and dried it out with a hairdryer. Running again. Can you have a look and see if that's right?'\n\nHe sounds proud. The hairdryer is still going in the background.",
		opts: [
			{
				t: "Ask whether he isolated it first",
				m: 10, l: 0, a: 15, b: 0,
				next: "path_switch_bleibt",
				r: "Long pause. 'Do you have to?' You agree between you that the question is purely academic, because he is still alive. The switch stays where it is.",
				d: ["Do you have to?", "Egon has dried the wet switch with a hairdryer. Did he unplug it first, I asked. 'Do you have to?' The hairdryer was still running. I asked him to take one step back, and then we were both quiet."]
			},
			{
				t: "'If it runs, it runs.'",
				m: 5, l: 20, a: -5, b: 20,
				rep: { "Egon": 5 },
				next: "path_switch_bleibt",
				r: "Egon is extraordinarily satisfied with that answer. The switch runs for another three weeks and then fails on a Friday afternoon, for reasons nobody can afterwards reconstruct.",
				d: ["Running", "The switch that got dripped on {since} is running again. Egon had a hairdryer. If it runs, it runs, I said. He was very satisfied. The inside of the box smells of hairspray."]
			},
			{
				t: "Run down and swap the switch out",
				m: 30, l: -15, a: 10, b: -15,
				rep: { "Egon": 5 },
				r: "The switch really is running, in a way nobody could recommend. You swap it for a spare and let Egon keep the old one. He stands it in his workshop, as a trophy.",
				d: ["A trophy", "Took the wet switch off Egon, he had unscrewed it and blow-dried it. I fitted the new one myself. The old one is on the shelf in his workshop now, between a cup and a thermostat."]
			}
		]
	},
	{
		id: "call_gabi_kollaps",
		reqStory: "path_gabi_kollaps",
		char: "Gabi",
		title: "Gabi (From Her Mobile)",
		text: "'I am back, it was not as bad as all that. The paramedic said I should eat regularly.'\n\nA pause.\n\n'He asked me whether anybody had helped me. I said I had not been able to reach anyone.'",
		opts: [
			{
				t: "Apologise",
				m: 10, l: -5, a: 5, b: -5,
				rep: { "Gabi": 10 },
				r: "You say you misjudged it, and you mean it. She accepts that without labouring the point. Ever since, there has been an emergency supply in her drawer, which she shows you as though it were a shared secret.",
				d: ["Misjudged", "Gabi had collapsed after I suggested mustard to her. I apologised. She pulled out her drawer and showed me what is in it, glucose, cereal bars, a whole bar of chocolate. The mustard was in there too."]
			},
			{
				t: "Take her round a bar of chocolate",
				rem: "chocolate",
				m: 15, l: -5, a: -10, b: -5,
				rep: { "Gabi": 10 },
				r: "You put the bar on her counter without a word. She says nothing either. Nothing more elegant has ever been offered as an apology in this house, and it costs you one bar of chocolate.",
				d: ["A bar of chocolate", "Put a bar of chocolate on Gabi's counter, because she had collapsed {since}. I said nothing and neither did she. She broke a piece off and pushed it across to me. Then a courier came, and she had to sign with her mouth full."]
			},
			{
				t: "Point back at the mustard in the fridge",
				m: 5, l: 5, a: 10, b: 5,
				rep: { "Gabi": -10 },
				r: "You explain that you did make a suggestion. She rings off. From now on every outside call without exception is put through to you, including the ones for Sales.",
				d: ["A suggestion", "Told Gabi that I did recommend the mustard. She hung up. Now she puts everything through to me. Two reps today, a man for Markus and a lady who wanted a table for four."]
			}
		]
	},
	{
		id: "call_vpn_privat",
		title: "Herr Reinhardt (Financial control, from home)",
		text: "'My internet is gone. I cannot reach the server, I cannot work. What are you going to do about it?'\n\nIt is his private connection, in his private flat, with his private provider.",
		opts: [
			{
				t: "Offer to have him come into the office",
				m: 5, l: 0, a: 5, b: -5,
				r: "A short silence. 'Into the office?' He says he will have another go at it himself first. Ten minutes later he is online and never calls back.",
				d: ["Into the office?", "Mr Reinhardt had no internet at home and wanted to know what I was going to do about it. Come in, then, I said. 'Into the office?' Ten minutes later he was online. He did not say what it had been."]
			},
			{
				t: "Offer him your mobile hotspot",
				m: 10, l: 10, a: -5, b: 15,
				r: "You dictate your hotspot password to him. He is touched, works the whole day over it and uploads a four-gigabyte backup while he is at it. Your data allowance is gone by the 14th of the month.",
				d: ["My hotspot", "Mr Reinhardt is working from home on my data allowance, I felt sorry for him. I dictated the password to him. He uploaded four gigabytes. My mobile now shows pictures line by line, from the top."]
			},
			{
				t: "Explain that it is a private connection",
				m: 10, l: 0, a: 10, b: 0,
				r: "He takes that for an excuse. 'But I am working.' The conversation goes round twice before he hangs up to ring his provider. Their hotline has a forty-minute wait, he reports later, reproachfully.",
				d: ["A private connection", "Explained to Mr Reinhardt that his internet at home is his own. But he was working. Yes. But he was working. We went round twice, then he rang his provider and after that me, to tell me about the hold music."]
			},
			{
				t: "Go through the router with him",
				m: 25, l: -10, a: 15, b: -10,
				r: "You guide him through light colours, plug positions and a restart. After twenty minutes the answer arrives: the extension lead was switched off, because he plugged the vacuum cleaner into it yesterday.",
				d: ["The vacuum cleaner", "Spent twenty minutes going through the lights on Mr Reinhardt's router with him, there were none. The extension lead was off. He had vacuumed yesterday. 'Those are connected?' he asked."]
			}
		]
	},
	{
		id: "call_kevin_backup",
		char: "Kevin",
		title: "Kevin (Apprentice)",
		text: "'I made a backup! Of the whole project store! All by myself! It took four hours, but now everything's there twice over.'\n\nHe is audibly waiting for praise. You have not asked where to yet.",
		opts: [
			{
				t: "Ask which drive he put it on",
				m: 10, l: 0, a: 10, b: -5,
				rep: { "Kevin": 5 },
				r: "'Well, onto the same disk it was already on. So it's easier to find.' A backup sitting next to the original is not a backup, it is a space problem. You explain it to him and he gets it immediately, which is the annoying part.",
				d: ["On the same disk", "Kevin spent four hours making a backup, all by himself, onto the same disk. So it's easier to find. I explained what happens when the disk dies. He went pale and quietly moved it away from the edge of the desk."]
			},
			{
				t: "Praise him and let him carry on",
				m: 5, l: 10, a: -10, b: 15,
				rep: { "Kevin": 10 },
				r: "He blossoms and announces that from now on he will make a backup every day. Of everything. Onto the same disk. The disk is 4 TB and will fill up for the first time next week.",
				d: ["Every day, of everything", "Praised Kevin for his backup before he could say where it was. He now makes one every day, of everything. It sits next to the original. He has called the folder 'Double' and the next one 'Double double'."]
			},
			{
				t: "Set up a real backup together with him",
				m: 30, l: -15, a: 0, b: -10,
				rep: { "Kevin": 10 },
				r: "Together you set up a job onto the network drive, with versioning and an alert if it fails. It costs you half an hour and is today's only act with a half-life reaching past tomorrow.",
				d: ["A real backup", "Set up a proper backup with Kevin, onto another drive, with an alert if it fails. Half an hour. He wanted to see the alert, so we pulled the cable. It came, and he shouted 'Yes!'"]
			},
			{
				t: "'Backups are not your job.'",
				m: 5, l: 5, a: 0, b: 5,
				rep: { "Kevin": -10 },
				r: "He apologises several times and deletes the copy again straight away. In the process he accidentally deletes a folder of the original as well. You do not find that out until the day after tomorrow.",
				d: ["Not your job", "Kevin was proud of his backup, and I told him it is not his job. He apologised three times and deleted it. His desk was very quiet for the rest of the afternoon. Once I heard him mutter: 'Was that the right one?'"]
			}
		]
	},
	{
		id: "call_falle_datenschutz",
		title: "External Number",
		text: "'Good afternoon, Bartels, external data protection coordination. We are reviewing access rights on behalf of your management. Please send me a list of all user accounts with their permission levels, to the address I shall give you in a moment.'\n\nHe sounds exceedingly correct. He knows the name of your managing director. It is on the website.",
		opts: [
			{
				t: "Refer him to the management",
				m: 5, l: 5, a: 0, b: 0,
				r: "You give him the number for reception. Gabi fobs him off in forty seconds, because she puts nobody through on principle that she does not know. Mistrust, on the right day, is a security policy.",
				d: ["Forty seconds of Gabi", "A Mr Bartels wanted a list of all user accounts, on behalf of management. I put him through to Gabi. Forty seconds. She asked him who he was speaking to, and already he no longer knew."]
			},
			{
				t: "Offer to ring back via the switchboard",
				m: 10, l: 0, a: 5, b: -10,
				r: "You explain that you will happily ring back as soon as you have confirmed the number through the switchboard. A one-second pause. Then: 'But of course.' He never rings again, and the switchboard has never heard of a Bartels.",
				d: ["But of course", "Offered Mr Bartels from data protection a call back, via the switchboard. 'But of course,' he said after a second. The switchboard has no Bartels. To be safe I had them look under P as well."]
			},
			{
				t: "Ask who commissioned the review",
				m: 15, l: 0, a: 10, b: -5,
				r: "He names somebody from the legal notice, then a contract number, then he grows impatient. Impatience is rare in a genuine audit. You hang up politely, and he does not try a second time.",
				d: ["He grew impatient", "Who commissioned you, I asked Mr Bartels, he wanted our list of accounts. He read out a name, you could hear him scrolling. Then he grew impatient. Our real auditor has never once raised his voice."]
			},
			{
				t: "Compile the list and send it",
				m: 20, l: -5, a: 0, b: 30,
				r: "You export the user list and send it to an address whose domain differs from yours by exactly one letter. You did not notice. Somebody will notice, eventually.",
				d: ["All accounts, with permissions", "Sent a Mr Bartels the list of all users, for data protection. His address looked familiar. He thanked me straight away, with a smiley. I have read it again and cannot say what bothers me."]
			}
		]
	},
	{
		id: "call_chantal_umfrage",
		char: "Chantal",
		title: "Chantal (Feel-good management)",
		text: "'I need a survey tool for our satisfaction survey! Very important: completely anonymous, so that everybody is honest.'\n\nA pause.\n\n'But obviously I have to be able to see who answered what. For the follow-up care.'",
		opts: [
			{
				t: "Set up a genuinely anonymous tool",
				m: 25, l: -10, a: 0, b: -10,
				rep: { "Chantal": 5 },
				r: "You set it up with no traceability and show her the results. The first answer reads: 'The one thing that works here is IT.' She reads it out to you, audibly irritated.",
				d: ["Genuinely anonymous", "Set up an anonymous survey for Chantal, genuinely anonymous, although she wanted to see who wrote what. She read me the first answer: 'The one thing that works here is IT.' She gave me a long look. It was not me."]
			},
			{
				t: "Log the names, she will not notice",
				m: 10, l: 5, a: -5, b: 25,
				rep: { "Chantal": 10 },
				r: "You add a field that records the login. She is thrilled. Four weeks later the works council asks how the attribution in the results came about, and the only name in the log is yours.",
				d: ["One more field", "There is a field in Chantal's anonymous survey that records the name. She wanted it that way. She clapped her hands. I set it up under my own account, and in the box marked 'Purpose' I put nothing."]
			},
			{
				t: "'Use bits of paper and a box.'",
				m: 5, l: 15, a: -5, b: 5,
				rep: { "Chantal": -5 },
				r: "You suggest paper. She regards that as a step back into the last century, but does it. The box stands in the foyer for three weeks, and by the end there are four slips in it, two of them with drawings.",
				d: ["Bits of paper and a box", "Chantal wanted a survey tool, and I suggested bits of paper and a box. She has decorated the box, with hearts. There were four slips in it. One of them has a horse on it."]
			},
			{
				t: "Explain that you cannot have both",
				m: 15, l: -5, a: 10, b: -5,
				rep: { "Chantal": -5 },
				r: "You explain the contradiction three times in three different ways. She listens and then says: 'And what if we call it anonymous anyway?' You settle on genuinely anonymous — and she is disappointed in you.",
				d: ["You cannot have both", "Chantal needs an anonymous survey where she can see who it was. I explained it three times, once with coffee cups. 'And what if we call it anonymous anyway?' The cups stayed there between us for a while."]
			}
		]
	},

	{
		id: "call_chef_kaffeetrick",
		reqStory: "path_chef_kaffeetrick",
		char: "Chantal",
		title: "Chantal (Feel-good management)",
		text: "'Mr Miller, very quickly: there is a queue in the kitchenette. Apparently there is a trick for getting the premium roast for free. Do you know anything about it?'\n\nYou know a great deal about it. You even know who it came from.",
		opts: [
			{
				t: "'No idea, I drink the normal one.'",
				m: 5, l: 5, a: 0, b: 0,
				r: "You let it pass without comment. The trick spreads through three floors on its own, and on Thursday an engineer reconfigures the machine. Nobody asks who started it.",
				d: ["I drink the normal one", "There is a queue at the coffee machine, there is supposed to be a trick. Chantal wanted to know if I know it. I drink the normal one, I said. Everybody in the queue had a thumb at the ready."]
			},
			{
				t: "Explain the trick, but not the source",
				m: 10, l: 0, a: -5, b: 10,
				rep: { "Chantal": 5 },
				r: "She tries it immediately, is delighted and posts it on the intranet. Within an hour the whole building knows. The boss reads the post and now knows that somebody was listening in.",
				d: ["Three floors", "Explained to Chantal how to get the premium roast for free, but not who I had it from. She put it on the intranet, with a photo of her thumb. An hour later the boss walked past the kitchenette, counting people."]
			},
			{
				t: "Say where the trick came from",
				m: 10, l: 0, a: 5, b: 25,
				rep: { "Chantal": 10, "Dr. Wichtig": -10 },
				r: "Chantal is electrified and treats the information like a gift. She keeps it to herself for exactly forty minutes. By the afternoon the boss knows who was eavesdropping, and you know that he knows.",
				d: ["Forty minutes", "Told Chantal that the trick with the coffee machine comes from the boss himself. She kept it to herself for forty minutes. Then he came by my desk with a cup and emptied it very slowly while looking at me."]
			},
			{
				t: "'The coffee is bad even with the trick.'",
				m: 5, l: 0, a: -10, b: 5,
				r: "She laughs honestly, for the first time in weeks without an emoji in her tone. That settles the matter, and the queue in the kitchenette breaks up by itself once the roast runs out.",
				d: ["Bad even with the trick", "Apparently you can get the good roast for free. The coffee is bad all the same, I told Chantal. She laughed, properly, with a little snort. Then she looked round to see if anybody had heard."]
			}
		]
	},
	{
		id: "call_puschel",
		reqStory: "path_puschel",
		title: "Tobias the Intern",
		text: "'Erm, Mr Miller? I cannot get into my account any more. It says the password has expired. But I only just changed it.'\n\nYou know what it is. You even know the hamster's name.",
		opts: [
			{
				t: "'How would I know your password?'",
				m: 5, l: 5, a: 5, b: 5,
				r: "You play ignorant and reset it without comment. He believes you. Two weeks later he is telling the break room that IT cannot see passwords, and you do not contradict him.",
				d: ["How would I know", "The intern could not get into his account. How would I know your password, I said, and reset it. I do know it. I also know what the hamster is called. As I hung up I nearly said 'Give him my regards'."]
			},
			{
				t: "Reset it and mention nothing",
				m: 10, l: -5, a: 0, b: -5,
				r: "You reset it and have him set a new one. He types it in, saying it out loud as he goes: 'Pu-schel-one-two-three-four.' You have both learned something, just not the same amount.",
				d: ["One-two-three-four", "The intern's password had expired, I reset it. He said the new one out loud as he typed. 'Pu-schel-one-two-three-four.' I coughed, but by then he had got to the four."]
			},
			{
				t: "Explain why passwords are not said out loud",
				m: 20, l: -10, a: 5, b: -10,
				r: "In five minutes you tell him more about security than his induction ever did, and you do it without showing him up. He nods seriously. The hamster never appears in a password again.",
				d: ["Five minutes on passwords", "Explained to the intern why you do not say a password out loud, not even to your mum. He nodded seriously. Then he asked if the hamster was in danger now. I said no, not him."]
			},
			{
				t: "Log in with 'Puschel123' and show him",
				m: 10, l: 0, a: -5, b: 20,
				r: "You log in with his password in front of him. The shock goes deep and so does the lesson. The login is in the log with your machine name on it, though, and somebody in this building reads logs.",
				d: ["In front of his eyes", "Logged in with the intern's password while he stood beside me. Puschel123. He went white. His mum is about to get a short call in which he says nothing. The log has my machine in it, with the time."]
			}
		]
	},
	{
		id: "call_lena_keller",
		reqStory: "path_lena_keller",
		title: "Lena the Intern",
		text: "'I just wanted to say thank you again. And to ask: how did you know the code?'\n\nYou did not know it. You guessed. The code has been 0000 since the day it was fitted.",
		opts: [
			{
				t: "Report the code so that it gets changed",
				m: 15, l: -5, a: 5, b: -10,
				rep: { "Egon": -5 },
				r: "You send a report to building services. Egon changes the code to 1234 and announces it on a notice so that nobody forgets it. The notice hangs beside the door.",
				d: ["The notice", "Reported the basement code, four zeros, so that somebody would change it. Egon changed it. It is 1234 now and hangs beside the door, laminated. You can read it from the lift."]
			},
			{
				t: "Stay mysterious",
				m: 5, l: 10, a: -10, b: 5,
				r: "'Trade secret.' She is impressed. A reputation for knowing every code in the building is worth a good deal and costs you not one minute of work.",
				d: ["Trade secret", "Lena wanted to know where I had the basement code from. Trade secret, I said. She nodded and took a step back. According to Gabi I can now do the safe as well."]
			},
			{
				t: "Tell her the truth",
				m: 5, l: 0, a: 0, b: -5,
				r: "You admit that you guessed. She finds that even funnier than the rescue itself and passes it on. The basement code has been known in this building as 'the Miller method' ever since.",
				d: ["The Miller method", "Confessed to Lena that {since} I only guessed the basement code. Four zeros. She had to hold on to the door frame. Later in the canteen somebody called out 'zero, zero', and the others answered 'zero, zero'."]
			}
		]
	},
	{
		id: "call_maus_hof",
		reqStory: "path_maus_hof",
		char: "Egon",
		title: "Egon the Caretaker",
		text: "'Here, did you let a mouse go in the courtyard? There are three of them out there now. One of them knows its way around the paper tray suspiciously well.'\n\nHe does not sound accusing. He sounds professionally interested.",
		opts: [
			{
				t: "Ask whether you can keep them",
				m: 10, l: 5, a: -10, b: 5,
				rep: { "Egon": 5 },
				r: "Egon gives it serious thought. 'As an office animal?' The idea founders on Ms Elster, who considers office animals a benefit in kind and puts that in writing.",
				d: ["An office animal", "There are three mice in the yard now, one of them I let go there {since}. Can we keep them, I asked Egon. He gave it serious thought. Ms Elster wrote back that an office animal is a benefit in kind."]
			},
			{
				t: "Set a live trap with Egon",
				m: 25, l: -10, a: 0, b: -10,
				rep: { "Egon": 10 },
				r: "You and Egon put out two boxes, and he talks about 1987 for forty minutes while you do it. Next morning both traps are empty and the bait is gone. Egon calls that 'respect for your opponent'.",
				d: ["Respect for your opponent", "Set two live traps for the mice with Egon. He talked about 1987, there seems to have been a special one that year. In the end the cheese was gone and the traps were empty. Egon took his cap off."]
			},
			{
				t: "Suggest closing off the paper tray",
				m: 10, l: 0, a: 5, b: -5,
				r: "A flap that shuts solves the problem at the root. Egon likes the idea, fits it, and the printer never squeaks again. It does jam on the paper feed now.",
				d: ["A flap", "Mice get into the printer from the yard, so Egon has built a flap for the paper tray. Out of a biscuit tin. Nothing squeaks any more. When you print, the lid says 'Finest Butter Biscuits' every time it opens."]
			},
			{
				t: "'Not my area of responsibility.'",
				m: 5, l: 10, a: 0, b: 5,
				rep: { "Egon": -5 },
				r: "Egon says only: 'Ah.' and hangs up. It is a very short 'Ah', and you will still be thinking about it months from now, every time you need something from building services.",
				d: ["Ah", "Egon rang, there were three mice in the yard and one of them knew about printers. Not my area of responsibility, I said. 'Ah,' said Egon. The light over my desk went out the same day."]
			}
		]
	},
	{
		id: "call_scanner_riesig",
		title: "Herr Petzold (Quality assurance)",
		text: "'I have been scanning for half an hour and no email arrives. The scanner says it has sent, though.'\n\nIt has sent. Four hundred and twelve pages, one at a time, at the highest resolution, in colour.",
		opts: [
			{
				t: "Clear the queue and have him scan again",
				m: 20, l: -10, a: 5, b: -10,
				r: "You clear 2.8 gigabytes out of the queue and set the scanner to greyscale. The second attempt takes four minutes and arrives. He asks why it was not set up that way from the start.",
				d: ["Four hundred and twelve pages", "Mr Petzold scanned four hundred and twelve pages, in colour, one at a time. I cleared two point eight gigabytes and set it to grey. Four minutes. Why was it not like that from the start, he asked, and I looked at the scanner."]
			},
			{
				t: "Ask what he is actually scanning",
				m: 10, l: 0, a: 10, b: -5,
				next: "path_petzold_handbuch",
				r: "It is a quality manual that already exists digitally. He is scanning the printout in order to make a digital version of it. You both stand there in silence with that thought for a moment.",
				d: ["A printout, scanned", "What are you scanning, I asked Mr Petzold. A manual that exists as a file. He printed it out so that he could scan it, and then one has it as a file. We both stood by the machine and listened to it."]
			},
			{
				t: "Raise his mailbox limit",
				m: 15, l: 0, a: 0, b: 10,
				r: "You raise the limit, the emails arrive, and by the afternoon the mailbox is full again. The problem is not solved, it has moved — into the backup.",
				d: ["The limit", "Made Mr Petzold's mailbox bigger, his scans did not fit. Now they fit. By the afternoon it was full again. The backup runs at night, and I have had a word with it, to be on the safe side."]
			},
			{
				t: "'The scanner is still working, please wait.'",
				m: 5, l: 15, a: -5, b: 5,
				r: "You hang up. The scanner really is still working, and it goes on for a good while. In the meantime nobody in the building can print anything else.",
				d: ["Please wait", "The scanner is still working, I told Mr Petzold, and hung up. It really was, for an hour. Then five people were standing at the printer, and Mr Petzold explained to them all that one has to wait."]
			}
		]
	},
	{
		id: "call_neuer_kollege",
		title: "Staff Development",
		text: "'The new colleague in Sales starts in ten minutes. He will need a machine, an account, a mailbox, a phone and access to the stock control system.'\n\nThis is the first you have heard of him.",
		opts: [
			{
				t: "Sit him down at Detlef's old machine",
				m: 15, l: -5, a: 0, b: 15,
				next: "path_bernd_rechner",
				r: "The machine is still standing there, with all the rights and all the data of the man before him. It works immediately and is at the same time the worst thing you could have done today. Nobody has noticed.",
				d: ["Detlef's machine", "The new man in Sales was starting in ten minutes, and nobody had told me. I sat him down at Detlef's machine, with everything Detlef was allowed to do. There was still an apple in the desk. The new man liked the wallpaper."]
			},
			{
				t: "Ask who actually hired him",
				m: 10, l: 0, a: 15, b: 10,
				r: "As it emerges, the notification to IT has been sitting for three weeks in a mailbox that has belonged to nobody since the restructuring. Clearing that up takes longer than setting up the account would have.",
				d: ["A mailbox with no owner", "For three weeks a mailbox has known that somebody starts in Sales today. The mailbox belongs to nobody. I had found that out by lunchtime. The new man sat in Reception meanwhile, and Gabi had him sorting letters."]
			},
			{
				t: "Explain that this sort of thing needs lead time",
				m: 10, l: 0, a: 10, b: 5,
				r: "You explain the process and the lead time. She listens patiently. Then: 'But he is here now.' You are both right, and in a minute somebody will still be sitting at an empty desk.",
				d: ["But he is here now", "Explained to Staff Development that a workplace needs lead time. She listened patiently. 'But he is here now.' He really was, at an empty desk, and he had unpacked a biro, his own."]
			},
			{
				t: "Set up an account, the rest can follow",
				m: 25, l: -10, a: 5, b: -10,
				r: "In twenty minutes you set up the bare essentials: a login, a mailbox, a loan machine out of the cupboard. He can read email. For a first day in Sales that is more than enough.",
				d: ["Twenty minutes", "Set the new man in Sales up with the essentials in twenty minutes, login, mailbox, a loan machine. He can read email. His first was from me and said 'Test', and he answered it with 'My pleasure'."]
			}
		]
	},
	{
		id: "call_beamer_workshop",
		char: "Chantal",
		title: "Chantal (Training room)",
		text: "'The projector is showing nothing! The workshop starts in four minutes! It is about digital transformation!'\n\nIn the background somebody says, in a very calm voice: 'At home this sort of thing always works straight away.'",
		opts: [
			{
				t: "Go over and switch the input",
				m: 20, l: -10, a: 10, b: -10,
				rep: { "Chantal": 10 },
				r: "The projector was on the wrong input, because the day before yesterday somebody plugged a laptop in and took it away again. Two button presses. Chantal introduces you to the room as 'our saviour', which is worse than the problem was.",
				d: ["Our saviour", "The projector in the training room was on the wrong input, four minutes before Chantal's workshop. Two buttons. 'Our saviour!' she cried, and twelve people clapped. I went out backwards and missed the door."]
			},
			{
				t: "Talk her through the menu on the phone",
				m: 15, l: -5, a: 15, b: 0,
				r: "You describe symbols she cannot find, on a remote control whose batteries are dead. After twelve minutes she switches the projector off and on again, and it works. Why, neither of you ever establishes.",
				d: ["Off and on again", "Talked Chantal through the projector menu on the phone, twelve minutes. The batteries in the remote were dead. Then she switched it off and on again. In the background somebody said: 'That is what I always do at home.'"]
			},
			{
				t: "Bring the spare cable over",
				rem: "cable",
				m: 10, l: -5, a: 0, b: -10,
				rep: { "Chantal": 5 },
				r: "You fetch the cable from your drawer, plug it in and leave again. Four minutes, not one word too many. The cable stays there and will never be seen again.",
				d: ["Four minutes, not a word", "Took my good cable to the training room, plugged it in and left, four minutes. Chantal's workshop on digital transformation could begin. My drawer now has a space in it exactly the shape of the cable."]
			},
			{
				t: "'Do the workshop on paper, it suits the topic.'",
				m: 5, l: 10, a: -10, b: 10,
				rep: { "Chantal": -5 },
				r: "The line is too good not to say, and you say it loudly enough for the room to hear. Three people laugh. Chantal is not one of them.",
				d: ["It suits the topic", "Chantal's projector would not work, four minutes before the workshop on digital transformation. Do it on paper, I said, loud enough. Three of them laughed. Chantal pushed the flip chart over to me, and the pen with it."]
			}
		]
	},
	{
		id: "call_signatur_weg",
		title: "Frau Kirchner (Order processing)",
		text: "'My signature is gone. Just gone. I didn't do anything.'\n\nShe deleted it herself yesterday because it was too long for her taste. She will not say so for another four minutes.",
		opts: [
			{
				t: "'Signatures are the user's own business.'",
				m: 2, l: 15, a: -5, b: 10,
				r: "You hang up. She writes emails all day with no sender details, and two customers write back to ask who they are dealing with. The queries land in her department head's inbox.",
				d: ["The user's own business", "Ms Kirchner had lost her signature, and I told her that is the user's own business. She writes without one now. Two customers have asked who is writing. One of them replied 'Dear Unknown'."]
			},
			{
				t: "Put the template back in",
				m: 10, l: -5, a: 0, b: -5,
				r: "You put the company template back in. She is happy until she notices the full liability notice underneath it again. The notice runs to nine lines and is required by law.",
				d: ["Nine lines of liability", "Put Ms Kirchner's signature back in, the official one. She was happy until she saw the liability notice. Nine lines. All she wanted to say was that she takes lunch at twelve."]
			},
			{
				t: "Ask when it last worked",
				m: 15, l: -5, a: 5, b: -10,
				r: "Two questions later she admits that she 'tidied up a bit' yesterday. You put it back together with her, and she does not mention the liability notice again.",
				d: ["Tidied up a bit", "When did your signature last work, I asked Ms Kirchner. Yesterday. And then? Then she had 'tidied up a bit'. We went through the recycle bin together, there was a contract in it as well."]
			},
			{
				t: "Let her build her own signature",
				m: 20, l: 0, a: 5, b: 15,
				r: "She designs herself a signature with a quotation, two colours and a picture of her dog. The liability notice is not in it. That will be noticed, but not today and not by you.",
				d: ["With dog", "Let Ms Kirchner build her own signature, I could not be bothered. Two colours, a quotation, a picture of her dog. He is called Bruno, it says underneath, 'Deputy'."]
			}
		]
	},
	{
		id: "call_falle_werkstudent",
		title: "Unknown Number",
		text: "'Hi, this is Jan, the new working student in IT. I am supposed to start today but I cannot get into the system. Can you set me up with access quickly? Ms Chantal said I should ring you directly.'\n\nHe drops into familiarity within a sentence. He knows Chantal's first name. He knows yours as well.",
		opts: [
			{
				t: "Check with Chantal",
				m: 10, l: 0, a: 5, b: -10,
				rep: { "Chantal": 5 },
				r: "Chantal knows nothing about a Jan. She knows nothing about a working student either. When you ring back, the number is no longer in service. You put the matter on record in writing, because something like this only comes along once in a while.",
				d: ["No Jan", "A Jan rang, the new working student, sent by Chantal. I asked Chantal. She knows no Jan. On his number there is now a voice saying in English that it does not exist."]
			},
			{
				t: "Ask him to come by in person",
				m: 5, l: 0, a: 0, b: -5,
				r: "'Sure, I'll be there this afternoon.' He is not there in the afternoon. He is not there the next day either. Reception has never seen a Jan.",
				d: ["This afternoon", "The new working student needed access, at once, over the phone. Come by, I said. 'Sure, this afternoon.' I had put a chair out for him. Later Kevin was sitting on it, asking who it was for."]
			},
			{
				t: "Set up access, he does start today",
				m: 20, l: -5, a: -5, b: 30,
				r: "You create an account and read the credentials out over the phone. He thanks you warmly and logs in at 23:40 from an address that belongs to no network in this building.",
				d: ["An account for Jan", "Jan is the new working student, and I set him up an account over the phone. He was very nice. He even knew my first name. I told Chantal about it in the canteen, and she asked: 'Which Jan?'"]
			},
			{
				t: "Ask him for his staff number",
				m: 10, l: 0, a: 5, b: -5,
				r: "A brief hesitation. Then he gives one that could exist but does not. When you say so, he turns unpleasant and hangs up. Rudeness on the telephone is rarely proof, but it is nearly always a hint.",
				d: ["The staff number", "Asked a supposed working student for his staff number. He hesitated and gave me one, it had two digits too many. When I said so he was suddenly not my mate any more."]
			}
		]
	},
	{
		id: "call_heizluefter",
		char: "Egon",
		title: "Egon the Caretaker",
		text: "'The fuse in the west wing has gone for the third time today. Always just after nine. I haven't changed anything. You lot have got all those boxes standing there.'\n\nAll those boxes have been standing there for four years and have never once thrown a fuse.",
		opts: [
			{
				t: "'Electrics are facilities, not IT.'",
				m: 5, l: 10, a: 0, b: 10,
				rep: { "Egon": -10 },
				r: "Formally you are right. Egon rings off in silence and reports the incident onwards in writing, with the addition that IT declined to investigate. The addition is the real point.",
				d: ["Electrics are facilities", "Every morning the fuse goes in the west wing, and Egon thinks it is my boxes. Electrics are facilities, I said. Later a report arrived. It says that IT declined to investigate, 'declined' underlined with a ruler."]
			},
			{
				t: "Ask whether somebody is using a heater",
				m: 10, l: 0, a: 5, b: -10,
				rep: { "Egon": 5 },
				next: "path_heizluefter",
				r: "Egon goes to look and finds three fan heaters under three desks, all on the same power strip, all there since Monday. The heating in the west wing has not worked since Monday.",
				d: ["Three fan heaters", "Just after nine the fuse goes in the west wing. Is somebody using a heater, I asked Egon. He found three on one power strip. The heating there has been off since Monday. One of the ladies had her feet in an internal mail envelope."]
			},
			{
				t: "Go over and meter the distribution board",
				m: 30, l: -15, a: 5, b: -10,
				rep: { "Egon": 10 },
				r: "You spend an hour metering with Egon and find the same three fan heaters, only more slowly. What you have gained is knowing what lies behind that wall, and Egon knowing that you can listen.",
				d: ["An hour of metering with Egon", "Metered the west wing with Egon until we were standing in front of three fan heaters. An hour. Behind the wall there is a cable that nobody ever registered. He held the torch for me and told me who did it."]
			}
		]
	},
	{
		id: "call_kalender_geist",
		title: "Frau Brandt (Sales office)",
		text: "'There is an appointment in my calendar every Tuesday at 14:00 called \"Alignment\". No location, no description, no organiser. I cannot delete it. It is simply there.'\n\nIt sits in the calendars of seventeen people. Since 2021.",
		opts: [
			{
				t: "Hide the appointment for her alone",
				m: 10, l: 0, a: 0, b: -5,
				r: "One click, and the problem is gone for her and not for sixteen others. That is precisely how appointments arise that nobody can account for any more, and you know it even as you do it.",
				d: ["Tuesday, 14:00", "For years there has been an appointment in Ms Brandt's calendar that nobody knows. I hid it for her. Sixteen others still have it. I am one of them, I saw that as I was closing the window."]
			},
			{
				t: "Delete the whole series",
				m: 15, l: -5, a: 0, b: 25,
				next: "path_geistertermin",
				r: "You tidy it away. The following Tuesday at 14:00 four people sit in a room, because they no longer had the appointment in their calendar but still had it in their heads. Two of them consider this gathering the most important meeting of the week.",
				d: ["The whole series", "Deleted an appointment that seventeen people have every Tuesday at 14:00. It was called 'Alignment' and had no organiser. The calendar had to think, there were over two hundred. At Ms Brandt's end I heard somebody say 'At last'."]
			},
			{
				t: "'Just go along to it.'",
				m: 5, l: 10, a: -5, b: 5,
				r: "She goes along. The room is empty. She stays twenty minutes and afterwards writes minutes, because she writes minutes. The minutes go to seventeen people.",
				d: ["Just go along", "Ms Brandt has an appointment in her calendar that does not exist. Go along to it, I said. She went, stayed twenty minutes and wrote minutes. 'Present: Brandt.' They went to seventeen people."]
			},
			{
				t: "Find out who created the series",
				m: 25, l: -10, a: 5, b: -5,
				r: "The organiser left the company in 2022, his account was deactivated, the series stayed. You document it and establish that in four years nobody has dared to ask what it is about.",
				d: ["The organiser of 2022", "Found out who created the phantom appointment on Tuesdays. He left in 2022, the appointment stayed. For four years seventeen people have not dared to ask. In his profile picture he is waving."]
			}
		]
	},
	{
		id: "call_wlan_gast",
		char: "Gabi",
		title: "Gabi (Reception)",
		text: "'Mr Miller, there is a visitor here who wants to get on the Wi-Fi. I gave him the guest network, but he says it is too slow for his presentation.'\n\nIn the background: 'I just need the proper network for a minute.'",
		opts: [
			{
				t: "Give him the internal network, it is only for a minute",
				m: 5, l: 5, a: -5, b: 30,
				r: "You pass the internal password on. He is satisfied, his machine logs obediently into the company network, and after that a device that never belonged to you has an address on your network. Permanently, because he will be back.",
				d: ["Only for a minute", "Gave a visitor the internal Wi-Fi, the guest network was too slow for him. Only for a minute. His computer is called 'DESKTOP-GUEST-OLD' and is on my list now, between the copier and the fridge."]
			},
			{
				t: "Let Gabi decide",
				m: 5, l: 10, a: -5, b: 5,
				rep: { "Gabi": -5 },
				r: "You say she should do whatever she thinks right. She thinks it right to turn him away, and does so with a friendliness no argument can get past. He will complain anyway — to you.",
				d: ["Gabi decides", "A visitor wanted the proper Wi-Fi, and I let Gabi decide. She said no in such a friendly way that he thanked her. It was only in the lift that he remembered he wanted to complain. So he rang me."]
			},
			{
				t: "Read out the Wi-Fi note with the guest details",
				req: "wifi_note",
				m: 5, l: 0, a: 0, b: -5,
				rep: { "Gabi": 5 },
				r: "You read Gabi the guest details off the note, she passes them on, done. The guest network is exactly as slow as it is supposed to be, and the presentation runs anyway.",
				d: ["As slow as it should be", "Read Gabi the guest details over the phone, for a visitor with a presentation. The guest network is slow, it is meant to be. The first slide arrived in three parts. He talked them through each one."]
			},
			{
				t: "Ask what he wants to present",
				m: 10, l: 0, a: 5, b: -5,
				r: "He wants to play a video from a cloud service nobody here has heard of. You compromise on the projector and a file off a stick. It takes two minutes and has worked for thirty years.",
				d: ["Off a stick", "A visitor wanted our Wi-Fi to show a video from some cloud. Do you have it on a stick, I asked. He had it on a stick. He looked at it as though I had just given it to him."]
			}
		]
	},

	{
		id: "call_werner_blind",
		reqStory: "path_werner_blind",
		title: "Private call: Werner, the father-in-law",
		text: "'SON! It worked! I'm in this group now!'\n\nHe is in a group. It is called 'Ostweg Neighbourhood – NO POLITICS'. He founded it himself. It has 214 members.\n\n'And they all write so fast! Can you set it slower?'",
		opts: [
			{
				t: "'Just leave the group.'",
				m: 5, l: 0, a: 10, b: 0,
				r: "'Leave? They've made me the administrator!' He says it the way you would say a rank. The call ends with him keeping the group and you dropping the subject.",
				d: ["Administrator", "Werner has a neighbourhood group with 214 people in it, that comes of what we installed {since}. Just leave it, I said. 'They've made me the administrator!' He said the word twice, more slowly the second time."]
			},
			{
				t: "Admit that you weren't listening last time",
				m: 15, l: -5, a: -10, b: 5,
				r: "You own up to having said nothing but 'mhm' that day. Werner goes quiet for a second and then laughs loudly enough to be heard in the next office. 'The grandson does that as well.' You have spoken on the phone more often ever since.",
				d: ["The grandson does that too", "Confessed to Werner that last time I had only said 'mhm'. He was quiet for a moment and then laughed so much that Holger looked over. The grandson does that as well. We talked for another half-hour, without headphones."]
			},
			{
				t: "Put the headphones back on",
				req: "headphones",
				m: 25, l: 20, a: -15, b: 10,
				r: "You do exactly what you did last time. It works exactly as well. He ends up satisfied, you end up relaxed, and somewhere on the Ostweg something happens that you will never hear about.",
				d: ["Mhm again", "Werner was on the line about a group on the Ostweg, and I had my headphones on. Mhm. Mhm. Yes, click that. At the end he thanked me warmly and said he would do exactly that. What, I do not know."]
			},
			{
				t: "Show him how to mute a group",
				m: 20, l: 5, a: -5, b: 15,
				r: "Twenty minutes, three of them spent explaining where 'the little bell with the line through it' is. After that the Ostweg is quiet. Renate rings in the evening to thank you, which Werner never would.",
				d: ["The little bell with the line", "Showed my father-in-law how to mute a group. Twenty minutes, the little bell with the line through it three times. Then the Ostweg was quiet. In the evening Renate rang and said only: 'Thank you.'"]
			}
		]
	},
	{
		id: "call_plomp_tape",
		reqStory: "path_plomp_tape",
		title: "Frau Plomp (Customer support)",
		text: "'The cup holder is holding beautifully now, thank you again. But I have a CD here from the training course that I am supposed to put in. Where do I do that?'\n\nThe only opening for it is taped shut with duct tape. By you.",
		opts: [
			{
				t: "Peel the tape off and explain it to her",
				m: 15, l: -5, a: 5, b: -5,
				r: "You peel the tape off, the tray slides out, and Ms Plomp regards the whole business with the expression of somebody who has just been defrauded. 'So it is a hole after all.' Neither of you ever mentions it again.",
				d: ["So it is a hole after all", "Peeled the tape off Ms Plomp's CD drive, I had stuck it there {since}. She was supposed to put a CD in. The tray slid out. She looked into it and then at me, and her cup stood steaming beside it."]
			},
			{
				t: "Copy the CD onto a network drive",
				m: 20, l: -10, a: 0, b: -10,
				r: "You fetch the CD, copy the course material onto the drive and send her the link. She prints the material out. All four hundred pages. The printer on the third floor has plenty to be getting on with for the rest of the day.",
				d: ["Four hundred pages", "Copied Ms Plomp's training CD, because her drive is taped shut, by me. I sent her the link. She printed it all out, four hundred pages. The first one says: 'The Paperless Office'."]
			},
			{
				t: "'Just lay it on top.'",
				m: 5, l: 15, a: -5, b: 10,
				r: "She lays the CD on the case. Nothing happens, which prompts her to remark that modern technology is not what it used to be. Contradicting her at this point would be unwise.",
				d: ["Just lay it on top", "Ms Plomp was to put a CD in, and the opening is taped shut. Lay it on top, I said. Nothing happened. Modern technology is not what it was, she said. Her cup is standing on the CD now, it fits exactly."]
			}
		]
	},
	{
		id: "call_bernd_rechner",
		reqStory: "path_bernd_rechner",
		char: "Frau Elster",
		title: "Frau Elster (Accounts)",
		text: "'Mr Miller. A fresh invoice approval has a handler on it who has not been in the building since February.'\n\nThe new colleague is sitting at Detlef's machine. With Detlef's login. With Detlef's approval rights.",
		opts: [
			{
				t: "Set him up an account of his own straight away",
				m: 25, l: -10, a: 5, b: -15,
				rep: { "Frau Elster": 10 },
				r: "In half an hour you do what you should have done from the start, and you disable the old account. Ms Elster records the disabling in the log and writes beside it: 'Resolved promptly.' That is her highest praise.",
				d: ["Resolved promptly", "The new man approves invoices as Detlef, and Detlef has been gone since February. I built him an account of his own. 'Resolved promptly,' Ms Elster wrote beside it, with the time. He asked if he could keep the wallpaper."]
			},
			{
				t: "Strip the approval rights from the old account",
				m: 15, l: -5, a: 0, b: -5,
				r: "You take the rights away, the account stays. The new colleague carries on working under Detlef's name and can no longer approve anything. An interim state which, in this building, holds for about three years.",
				d: ["Half Detlef", "The new man in Sales works under Detlef's name, I only took the approvals away. Ms Elster had noticed. Today somebody in the corridor shouted 'Detlef!', and he turned round."]
			},
			{
				t: "'Well, the machine was still set up.'",
				m: 5, l: 10, a: 5, b: 25,
				rep: { "Frau Elster": -10 },
				r: "You explain that it was convenient. She repeats the word 'convenient' once, very slowly. From tomorrow the matter will be sitting with management as a printout, neatly filed.",
				d: ["Convenient", "Ms Elster wanted to know why invoices are being approved by Detlef, who has not been here since February. It was convenient, I said. 'Con-ve-nient,' she repeated. Then I heard the hole punch."]
			},
			{
				t: "Ask why Detlef's account is still active",
				m: 10, l: 0, a: 10, b: 10,
				r: "Because nobody sent the leaver notice. The leaver notice is sent by HR. HR is waiting for confirmation from IT. It has been waiting for that confirmation since February.",
				d: ["Since February", "Why is Detlef's account still active, I asked. HR is waiting for IT. IT is waiting for HR. Ms Elster drew it on a sheet of paper, two boxes and two arrows, and sent it over to me."]
			}
		]
	},
	{
		id: "call_geistertermin",
		reqStory: "path_geistertermin",
		title: "Frau Brandt (Sales office)",
		text: "'Four people from the old distribution list noticed the appointment had gone and created a new one. It is called \"Alignment (new)\" and it goes to twenty-three people. They have copied me in and they write that IT deleted the old one by accident.'\n\nBy accident it was not.",
		opts: [
			{
				t: "Set it straight: the series was orphaned",
				m: 15, l: -5, a: 10, b: -5,
				r: "You reply to all twenty-three, matter-of-factly, that the organiser left the company in 2022. Two people thank you, one contradicts you, and the appointment stays in place regardless. It has a history now, and that is enough.",
				d: ["It has a history now", "Wrote to twenty-three people that their Tuesday appointment has belonged to nobody for years, I had deleted it {since}. Two thanked me. One wrote that this was a matter of opinion. The new one is called 'Alignment (new)'."]
			},
			{
				t: "Offer to attend the gathering",
				m: 20, l: -5, a: 15, b: -10,
				r: "You go along once. Forty minutes go on who is responsible for what, then twenty minutes on the coffee. As you leave, they ask you to come regularly in future, because your presence has raised the standing of the group.",
				d: ["Went along once", "Because I deleted their appointment I went to 'Alignment (new)'. Forty minutes of responsibilities, twenty minutes of coffee. I had raised the standing of the group. There was already a name card for me, printed."]
			},
			{
				t: "Say nothing, the appointment is harmless",
				m: 5, l: 10, a: -5, b: 5,
				r: "You let it run. The group has met again every Tuesday at 14:00 ever since, produces minutes and will turn up in next year's organisation chart. At some point somebody will ask who introduced it.",
				d: ["Alignment (new)", "The phantom appointment on Tuesdays is back, with twenty-three people, and the invitation says IT made a mistake. I am leaving it. At 14:00 you could hear how many chairs were being moved at the same time."]
			}
		]
	},
	{
		id: "call_petzold_handbuch",
		reqStory: "path_petzold_handbuch",
		title: "Herr Petzold (Quality assurance)",
		text: "'About all that scanning. I found the digital manual you meant. It is from 2019. Mine is from 2023. I have been entering the amendments by hand since then, you see.'\n\nOn paper. In a ring binder. As the only version.",
		opts: [
			{
				t: "Show him how to track changes digitally",
				m: 20, l: -10, a: 5, b: -10,
				r: "He is honestly impressed that a document remembers who changed what and when. You do not say that he could have had this since 2019. He works it out for himself and goes very quiet.",
				d: ["He went very quiet", "Showed Mr Petzold that a document remembers who changed what and when. He has been entering everything by hand since 2019. He said 'Aha', then nothing for a long time. Then he put his pencil in his shirt pocket, deep down."]
			},
			{
				t: "Suggest scanning the binder in",
				m: 10, l: 5, a: 0, b: 10,
				r: "You suggest precisely the thing that flooded the queue in the first place. He does it. In greyscale this time, at least. The file then sits next to the 2019 document, and nobody knows any more which one counts.",
				d: ["In greyscale", "Mr Petzold has scanned his manual with the margin notes, the whole binder, at my suggestion. In grey. Now there are three versions. He has named them 'old', 'new' and 'really', and it reminded me of something."]
			},
			{
				t: "'Then your version is the valid one.'",
				m: 5, l: 15, a: -5, b: 5,
				r: "You declare the paper binder the leading version. That is convenient, honest, and from the point of view of the next certification a catastrophe. But that is a long way off.",
				d: ["The valid version", "From now on Mr Petzold's paper binder is the valid one, I said. There is one of it. He took it in both hands and carried it like a cake. Then he came back and asked if he should take it home at night."]
			},
			{
				t: "Offer to enter the amendments yourself",
				m: 30, l: -15, a: 0, b: -15,
				r: "You work through four years of margin notes together and transfer them into the document. It takes forever and it is the first act in months that has produced a version nobody has to go back behind.",
				d: ["The margin notes", "Transferred four years of margin notes into the manual with Mr Petzold. He read, I typed. Page 211 had a coffee stain, and he still knew when that was. It was dark by the time we switched the light on."]
			}
		]
	},
	{
		id: "call_bildschirm_gedreht",
		title: "Herr Adler (Purchasing)",
		text: "'Everything is upside down. The whole screen. All I did was clean the keyboard.'\n\nWhile wiping he caught a key combination that has existed for twenty years and that nobody has ever needed.",
		opts: [
			{
				t: "Ask what he cleaned it with",
				m: 10, l: 0, a: 10, b: -5,
				r: "With glass cleaner. Sprayed on directly. Onto the keyboard. The rotated picture is therefore the smaller of the two problems, and the second one will report in about four days.",
				d: ["Glass cleaner", "Mr Adler's picture is upside down, he had been cleaning the keyboard. With what, I asked. With glass cleaner, straight onto it. I turned the picture round again. The L still works, he said, the others come and go."]
			},
			{
				t: "Read the key combination out",
				m: 5, l: 0, a: 0, b: 0,
				r: "Ctrl, Alt, up arrow. One press, two seconds, done. He is disappointed that it was that easy, and you know full well he is about to demonstrate it to somebody.",
				d: ["Ctrl, Alt, up arrow", "Turned Mr Adler's picture the right way up, three keys, over the phone. He was disappointed. Ten minutes later his neighbour rang, now his was upside down, and Mr Adler was laughing in the background."]
			},
			{
				t: "Go over and set it back",
				m: 15, l: -10, a: 5, b: -5,
				r: "You go up, turn the picture back and disable the key combination while you are there. On the way back two people ask whether you could have a look at theirs as well.",
				d: ["Could you look at mine too", "Went up to Mr Adler, his picture was upside down. One minute. It took me an hour to get back. One of them had a squeaking chair, and I oiled it, I could not tell you why."]
			},
			{
				t: "Let him turn the screen instead",
				m: 10, l: 10, a: -10, b: 5,
				r: "You suggest he could rotate the monitor on its stand. He actually does. He works for two hours at a screen standing on end and turned through 180 degrees, before somebody walks past and asks.",
				d: ["On its stand", "Mr Adler's screen showed everything upside down, and I told him to turn the monitor over. He turned it over. He sat at it for two hours with the foot sticking up, and he had hung his calendar on it."]
			}
		]
	},
	{
		id: "call_maus_akku",
		char: "Kevin",
		title: "Kevin (Apprentice)",
		text: "'I've got five mice here out of the cupboard and none of them work. They're all broken. Shall we order new ones?'\n\nThey are wireless mice. The cupboard is the treasure trove for devices somebody handed in because they 'stopped working'.",
		opts: [
			{
				t: "Reorder, it is simpler",
				m: 5, l: 15, a: -5, b: 15,
				r: "You order five new mice. Ms Elster asks in writing why a department of two people has got through twenty-three mice in the current year. Nobody has a good answer to that.",
				d: ["Twenty-three mice", "Kevin had five broken mice, and I ordered five new ones. Ms Elster asked in writing how two people get through twenty-three mice in a year. I looked under the desk, there were two more."]
			},
			{
				t: "Go through the whole cupboard with him",
				m: 35, l: -20, a: 5, b: -15,
				rep: { "Kevin": 10 },
				r: "Between you it takes a good half-hour, and along the way you find two working keyboards, a power supply that has been hunted for since 2019, and a box of cables for devices that no longer exist. The cupboard is now a stores rather than a graveyard.",
				d: ["The whole cupboard", "Cleared out the cupboard with Kevin, because of five mice that would not work. They needed batteries. Right at the back was the power supply we have been looking for since 2019, with my own note on it: 'DO NOT MISLAY'."]
			},
			{
				t: "'Broken is broken, throw them out.'",
				m: 5, l: 5, a: 0, b: 10,
				rep: { "Kevin": -5 },
				r: "Kevin disposes of five working mice because you said so. He would dispose of anything you told him to, and that is exactly the problem with sentences you say in passing.",
				d: ["Broken is broken", "Five mice would not work, and I told Kevin: throw them out. He threw them out. One fell off the pile on the way, the flap came open, and it was empty in there. Kevin did not see."]
			},
			{
				t: "Let him put batteries in",
				m: 10, l: -5, a: 0, b: -5,
				rep: { "Kevin": 5 },
				r: "Four out of five mice live. Kevin is as thrilled as if he had built them himself, and writes the insight into the wiki he has recently started keeping. The entry is called 'Batteries'.",
				d: ["Batteries", "Kevin took five mice for broken, and I gave him batteries. Four are alive. He has put it in his wiki under the heading 'Batteries'. The entry is two pages long and has a conclusion."]
			}
		]
	},
	{
		id: "call_teams_immer_gelb",
		title: "Frau Kirchner (Order processing)",
		text: "'My status keeps jumping to yellow even though I am at my desk. My department head has already mentioned it to me twice.'\n\nShe is at her desk. She is reading contracts on paper, because that is her job.",
		opts: [
			{
				t: "Raise the time before it shows as away",
				m: 10, l: -5, a: 0, b: 5,
				r: "You move the threshold from five minutes to thirty. The problem is gone, and the question of why anybody measures their staff by a coloured dot is left hanging, unanswered.",
				d: ["Thirty minutes", "Ms Kirchner's dot turns yellow when she reads contracts on paper, and then her boss asks. I set the time to thirty minutes. She now reads with a clock beside her. The longest one is twenty-seven pages."]
			},
			{
				t: "Set her up with a program that fakes activity",
				m: 15, l: 5, a: -5, b: 20,
				r: "You install a tiny tool that nudges the mouse pointer by one pixel every four minutes. From now on she is permanently green, always available, and her department head holds her up as an example.",
				d: ["One pixel", "Ms Kirchner is always green now, there is a little program running, one pixel every four minutes. Her boss held her up as an example in the meeting. She was at the dentist at the time."]
			},
			{
				t: "Have a word with the department head",
				m: 20, l: -10, a: 15, b: 10,
				rep: { "Chantal": 5 },
				r: "You explain to him that the dot does not measure attendance, it measures keystrokes. He listens, nods and says: 'So how do I measure it then?' IT has no answer to that one either.",
				d: ["So how do I measure it?", "Talked to Ms Kirchner's boss about the yellow dot. It shows keystrokes, nothing else. 'So how do I measure it then?' Through the glass we could both see her reading, and she turned a page."]
			},
			{
				t: "'Move the mouse now and again.'",
				m: 5, l: 10, a: 0, b: 5,
				r: "The advice is as practical as it is degrading, and you both know it. She thanks you anyway and hangs up. From tomorrow there is a biro lying crossways under her mouse, rolling slowly away.",
				d: ["Move the mouse now and again", "Move the mouse now and again, I advised Ms Kirchner, so that her dot stays green. She thanked me. I came past later. She was reading, and with her left foot she was pulling on a string."]
			}
		]
	},
	{
		id: "call_falle_rueckruf",
		title: "Your Own Extension",
		text: "'Good afternoon, it is support again. We spoke earlier about the fault.'\n\nThere was no earlier call. The display shows your own extension.",
		opts: [
			{
				t: "Play him along and stall",
				m: 25, l: 10, a: -10, b: 5,
				r: "You keep him hanging for twenty minutes, invent system names and leave him sitting out waiting times. It is enormous fun and yields no insight whatsoever, except that he is very patient. With these people patience is a job requirement.",
				d: ["Twenty minutes of hold music", "'Support' rang from my own extension, and I kept them busy for twenty minutes. Once I put the man on hold, I sang the music myself. He waited."]
			},
			{
				t: "Grant the remote access, he sounds genuine",
				m: 15, l: -5, a: -5, b: 35,
				r: "You release the session. He thanks you, works visibly on settings for four minutes and invisibly on something else for two. What happened in those two minutes you will not understand until next week.",
				d: ["Four minutes, visibly", "Support wanted to get onto my machine, about the fault, and I let him. He was polite and quick. For two minutes the picture was black. Afterwards the mouse pointer was not where I had left it."]
			},
			{
				t: "Ask which fault this is about",
				m: 10, l: 0, a: 10, b: 0,
				r: "He describes a fault that could exist anywhere, in words that fit anywhere. When you ask for a ticket number, he gives one in the wrong format. After that the line is dead.",
				d: ["Which fault?", "My own number was on the display, and a voice said it was about the fault. Which one, I asked. The one with the network. His ticket number had letters in it, ours never do. Then he hung up, as me."]
			},
			{
				t: "Hang up and tell the switchboard",
				m: 10, l: 0, a: 5, b: -10,
				rep: { "Gabi": 5 },
				r: "You hang up and let Gabi know. Within ten minutes she has a note on the reception desk showing what a spoofed number looks like. No notice in the history of this building has ever worked better.",
				d: ["The note on the counter", "I rang myself, according to the display, and claimed to be support. Hung up, then told Gabi. There is a note on the counter now: 'If you are ringing yourself: do not answer.' Three exclamation marks."]
			}
		]
	},
	{
		id: "call_drucker_konfetti",
		char: "Gabi",
		title: "Gabi (Reception)",
		text: "'The big printer is only putting the sheets out in shreds now. It looks like confetti. Shall I gather it up?'\n\nThe big printer does not have a shredder. The shredder is standing next to it.",
		opts: [
			{
				t: "'Gather it up, I will come by later.'",
				m: 5, l: 15, a: 0, b: 5,
				rep: { "Gabi": -5 },
				r: "Gabi spends half an hour gathering confetti out of a machine built for precisely that purpose. When you come by later the bin is empty and the misunderstanding is fully cemented.",
				d: ["Gather it up", "The big printer only puts out shreds now, said Gabi. Gather it up, I said. She spent half an hour emptying the shredder. By the time I got there she had sorted it all by colour."]
			},
			{
				t: "Ask exactly where she put the paper in",
				m: 5, l: 0, a: 0, b: -5,
				rep: { "Gabi": 5 },
				r: "Into the shredder. There are two identical grey boxes standing side by side, and the label on the shredder fell off years ago. You both laugh, and that afternoon you bring a new label down.",
				d: ["Two grey boxes", "Gabi has been feeding the shredder for an hour, it stands next to the printer and looks just like it. Where did you put the paper in, I asked. She went quiet, and then we both had to laugh. It was the holiday list."]
			},
			{
				t: "Go over and take a look",
				m: 15, l: -10, a: 5, b: -5,
				rep: { "Gabi": 5 },
				r: "You walk down and stand in front of two grey boxes, one of which is full of shredded paper. The diagnosis takes four seconds, getting there took fourteen minutes. That is what this job mostly looks like.",
				d: ["Four seconds", "Went downstairs because the printer in Reception was making confetti. Fourteen minutes to get there, the lift was full. There were two grey boxes, and one was the shredder. Gabi still had shreds in her hair."]
			}
		]
	},
	{
		id: "call_lena_bewerbung",
		title: "Lena the Intern",
		text: "'Could you have a quick look at this? I am applying for the apprenticeship here and I have to upload my CV as a PDF. But the form keeps saying the file is too large.'\n\nShe is asking you because there is nobody else she can ask.",
		opts: [
			{
				t: "Ask why she is applying here",
				m: 10, l: 0, a: 5, b: 0,
				r: "'Because everyone here is nice.' She says it without irony, and you stand there with the receiver in your hand wondering whether to contradict her. You do not contradict her.",
				d: ["Because everyone here is nice", "Lena wants to do her apprenticeship here, and I asked her why. 'Because everyone here is nice.' I already had my mouth open. Out in the corridor somebody was shouting at a copier."]
			},
			{
				t: "'That is not my responsibility.'",
				m: 2, l: 10, a: 0, b: 0,
				r: "Formally correct. She apologises for disturbing you, hangs up and uploads it from home that evening. The application arrives. She is not taken on regardless, and you will never know whether the two are connected.",
				d: ["Not my responsibility", "Lena asked if I would look at her application, the file was too large. That is not my responsibility, I said. She apologised. I opened the ticket system and closed it again, there was nothing in it."]
			},
			{
				t: "Shrink the file and upload it",
				m: 15, l: -5, a: 0, b: -5,
				r: "She scanned the CV instead of exporting it, at 600 dpi, in colour. Two minutes of work and the application is away. She says thank you three times and 'I owe you one' once, and she means it.",
				d: ["Six hundred dpi", "Lena's application was too big for the form, scanned, in colour, with the shadow of a thumb. Two minutes. Now it is on its way. Under 'Special skills' she had put: 'I know how to get out of the basement.'"]
			},
			{
				t: "Show her how instead of doing it",
				m: 25, l: -10, a: 5, b: -10,
				r: "You explain resolution, file sizes and why a picture of text is not text. She has it on the second run-through and uploads it herself. It is the only kind of help that still works the next time.",
				d: ["On the second run-through", "Explained to Lena why a picture of text is not text, for her application. The second time she had it. She pressed 'Upload' herself and shut her eyes to do it."]
			}
		]
	},
	{
		id: "call_update_mittag",
		title: "Herr Kunz (Stores)",
		text: "'The computer down here in Stores has been doing an update for an hour. \"Please do not switch off.\" I can't book anything in. The delivery is sitting out in the yard.'\n\nThe computer in Stores runs around the clock, which is why it has not been restarted for fourteen months.",
		opts: [
			{
				t: "Let him book it on paper",
				m: 10, l: 0, a: 0, b: -5,
				r: "He notes the delivery down on a delivery note and enters it later. It is the only procedure of the day that manages without electricity, and it takes eleven minutes instead of an hour.",
				d: ["On paper", "The computer in Stores is doing an update, and there was a delivery in the yard. Write it down, I told Mr Kunz. Eleven minutes. He still had a pad from the old days, with carbon paper, and he smelled it."]
			},
			{
				t: "Wait and check every twenty minutes",
				m: 30, l: 10, a: 10, b: 0,
				r: "The update takes two hours and seventeen minutes in total. You checked three times in that stretch and found the same bar at 41 per cent every time. The delivery stood in the yard throughout.",
				d: ["Forty-one per cent", "The update in Stores took two hours and seventeen minutes. I went down three times. Forty-one per cent three times. By then the driver in the yard had put up a folding chair, he does this a lot."]
			},
			{
				t: "Take him the spare machine",
				m: 25, l: -15, a: 0, b: -10,
				r: "You lug a loan machine down to Stores, sign him in and the bookings run. The machine stays there. In four months somebody will ask why there are two computers in Stores, and nobody will know.",
				d: ["Two computers in Stores", "Carried a loan machine down to Stores for Mr Kunz, his is stuck in an update. He could book things in at once. When I turned to go there was already a cactus on it."]
			},
			{
				t: "'Just switch it off, it'll be fine.'",
				m: 5, l: 10, a: -5, b: 20,
				r: "He pulls the plug. The computer does not start again. What comes next is no longer a fault, it is a fresh install, and that is not happening today.",
				d: ["Just switch it off", "Just switch it off, I told Mr Kunz, when his computer was doing an update. Please do not switch off, it said. He pulled the plug. Now it says nothing, and he is still holding the plug."]
			}
		]
	},

	{
		id: "call_kevin_formatiert",
		reqStory: "path_kevin_formatiert",
		char: "Kevin",
		title: "Kevin (Apprentice)",
		text: "'I did the rebuild, like you said! It wasn't that hard.'\n\nA pause.\n\n'I just haven't found the drivers yet. Or the network. Or the program for the time system. But Fortnite runs.'",
		opts: [
			{
				t: "Ask how he got hold of the installation media",
				m: 10, l: 0, a: 10, b: 10,
				next: "path_kevin_rack",
				r: "From a site he found through a search engine. The file was called 'Windows_Original_2024_FINAL.iso'. Both of you have a problem, but only one of you currently knows which.",
				d: ["Windows_Original_2024_FINAL", "Kevin has rebuilt his computer, as I told him to {since}. Where did you get the Windows, I asked. Off the internet. The file says 'FINAL', he said, so it must be finished."]
			},
			{
				t: "Go over and do it properly yourself",
				m: 45, l: -25, a: 5, b: -15,
				rep: { "Kevin": 10 },
				r: "You rebuild the machine from the company image, properly licensed and with everything on it. It costs you half the morning. Kevin sits beside you and watches, and this time he asks why after every step.",
				d: ["Again, properly this time", "Rebuilt Kevin's computer myself, half the morning, he sat beside me. At every step he asked why. At the eleventh I no longer knew either and had to look it up. That was his favourite part."]
			},
			{
				t: "'As long as it runs.'",
				m: 5, l: 15, a: -5, b: 15,
				rep: { "Kevin": 5 },
				next: "path_kevin_rack",
				r: "The machine sits on the company network with no antivirus, no encryption and an operating system of unclear origin. Kevin is happy. The auditor, if he ever rings, will be less so.",
				d: ["As long as it runs", "Fortnite runs on Kevin's computer again, more or less everything else is missing, the antivirus too. As long as it runs, I said. In the corner it now says that this Windows is not genuine. Kevin has put a sticky note over it."]
			},
			{
				t: "Send him the driver list and let him do it",
				m: 15, l: -5, a: 5, b: -5,
				rep: { "Kevin": 5 },
				next: "path_kevin_rack",
				r: "You send him a list and let him work. He takes three hours and then proudly reports that everything runs. It does in fact run. The machine has no sound, but he will not notice that until next month.",
				d: ["A list", "Sent Kevin the list of all the drivers, he had rebuilt his computer. Three hours. Then he rang to say everything works. I asked him to play me something. 'What do you mean, sound?' he said."]
			}
		]
	},
	{
		id: "call_kevin_gerettet",
		reqStory: "path_kevin_gerettet",
		char: "Kevin",
		title: "Kevin (Apprentice)",
		text: "'You can fix anything, you can. I told my mum you can get data back out of nowhere.'\n\nA pause.\n\n'She's downstairs at reception right now. With her laptop. It's got photos from 2009 on it.'",
		opts: [
			{
				t: "Show him how to do it himself",
				m: 30, l: -15, a: 0, b: -5,
				rep: { "Kevin": 10 },
				r: "You go down together and you let him do it while you stand beside him. He finds the loose cable himself. His mum thanks him, not you, and Kevin grows two centimetres that day.",
				d: ["Kevin's mum", "Kevin's mum was sitting in Reception with her laptop, it was about photos from 2009. I let Kevin do it. He found the loose cable on his own. She hugged him, in front of Gabi, and he looked at me over her shoulder."]
			},
			{
				t: "'Tell her I'm in a meeting.'",
				m: 5, l: 10, a: 0, b: 0,
				rep: { "Kevin": -10 },
				r: "Kevin goes down and tells her. She drives home again. He never mentions it again, but for the next few weeks he also stops asking you anything he does not absolutely have to ask.",
				d: ["In a meeting", "I'm in a meeting, Kevin was to tell his mum, she was waiting downstairs with her laptop. From the window I saw her walk to the car. She had wrapped the laptop in a blanket."]
			},
			{
				t: "Nip down and have a look",
				m: 25, l: -10, a: 5, b: 10,
				rep: { "Kevin": 10 },
				r: "It is a cable that is not plugged in and a hard disk that still spins. Ten minutes, and afterwards Kevin's mum is crying at reception with relief. Gabi sees all of it and will pass it on.",
				d: ["Photos from 2009", "The laptop belonging to Kevin's mum was not broken, a cable had come out. All the photos are still there. She cried and showed me every single one. In most of them Kevin has no front teeth."]
			},
			{
				t: "Explain to Kevin why that will not work",
				m: 15, l: -5, a: 5, b: -10,
				rep: { "Kevin": -5 },
				r: "You explain the difference between a company device and a private one, between working time and a favour. He understands and is embarrassed. It is the right decision and it still feels rotten.",
				d: ["Private device", "Explained to Kevin why I am not allowed to repair his mum's laptop. He nodded and looked at his shoes. She was already sitting in Reception by then. I took the back stairs."]
			}
		]
	},
	{
		id: "call_chantal_schach",
		reqStory: "path_chantal_schach",
		char: "Chantal",
		title: "Chantal (Marketing)",
		text: "'About that business with the fashion site. I think we got off on the wrong foot there.'\n\nShe sounds careful. She knows that you know something, and you know that she knows it.",
		opts: [
			{
				t: "Say that blackmail has no place in this building",
				m: 15, l: -5, a: 5, b: -10,
				rep: { "Chantal": -10 },
				r: "You say it calmly and without a threat. She is quiet for a long time and then answers: 'You are quite right.' She even means it. Even so, something has settled between you that will not lift again.",
				d: ["You are quite right", "Chantal rang about the expenses I had mentioned {since}. Threats have no place here, I said. 'You are quite right.' Afterwards I wondered which of the two of us I had meant."]
			},
			{
				t: "Offer to forget the whole thing",
				m: 10, l: 5, a: -5, b: 0,
				rep: { "Chantal": 10 },
				r: "You say you have a poor memory anyway. She laughs with relief. From now on she puts appointments in your calendar before she asks anybody else, and sometimes there is a coffee waiting for you in the kitchenette.",
				d: ["A poor memory", "Told Chantal that I have a poor memory, it was about her expenses. She laughed, really relieved. An hour later there was a coffee on my desk with a heart in the foam. It looked like a comma."]
			},
			{
				t: "Ask for something in return",
				m: 10, l: 0, a: -15, b: 5,
				rep: { "Chantal": -5 },
				r: "You suggest that IT should no longer feature in her all-staff emails. She agrees at once. The bargain holds, but from now on you treat each other like two people who each want something from the other.",
				d: ["A bargain", "Agreed with Chantal that IT no longer features in her all-staff emails. In return I have forgotten the expenses. She shook on it over the phone, she actually said it: 'Shaking hands.'"]
			}
		]
	},
	{
		id: "call_chantal_offen",
		reqStory: "path_chantal_offen",
		title: "Sales, Reception, Accounts (One After Another)",
		text: "'Chantal said you unblock it if people ask politely.'\n\nThat was the wording on the first call. By the fourth it has become: 'Chantal said you do that.'",
		opts: [
			{
				t: "Unblock the same for everybody, in fairness",
				m: 20, l: 0, a: -5, b: 25,
				r: "If one person is allowed it, everybody is. That is fair, defensible, and opens the firewall for sixty people. In next month's network report a fashion retailer sits at number one.",
				d: ["Sixty people", "Chantal had told everybody that I unblock Zalando if you ask politely. They asked politely. Now it is open for sixty people. Parcels are piling up in Reception, and Gabi has a stamp for them."]
			},
			{
				t: "Check every request individually",
				m: 25, l: -10, a: 20, b: 0,
				r: "You check every request, which is formally correct and eats half the afternoon. By the close of it you have said yes three times and no once, and the one no will never be forgotten by the person who got it.",
				d: ["Three times yes, once no", "Spent half the afternoon checking requests for Zalando, Chantal had spread the word. Three times yes, once no. The one with the no now sits in the canteen so that he can see me."]
			},
			{
				t: "Ask Chantal to put it straight",
				m: 10, l: 0, a: 5, b: -5,
				rep: { "Chantal": -5 },
				r: "She puts it straight, in a post that begins with 'Small misunderstanding' and in the process describes IT twice as 'strict but fair'. The calls stop. The description sticks.",
				d: ["Small misunderstanding", "Chantal has put it straight that I do not unblock Zalando for just anybody. 'Strict but fair,' says the post, twice. The calls have stopped. In the kitchenette somebody let me go first, and nodded."]
			},
			{
				t: "Withdraw the exception and justify all of it",
				m: 30, l: -15, a: 15, b: -10,
				r: "You block it again, write an all-staff email with the reasoning and weather four complaints. After two days it is quiet, and the rule applies to everybody again, Chantal included.",
				d: ["Chantal included", "Blocked Zalando again, for everybody, Chantal too, for whom I had opened it {since}. Four complaints. Chantal's was the shortest, it consisted of a photo of a half-full basket."]
			}
		]
	},
	{
		id: "call_aluhut_folie",
		reqStory: "path_aluhut_folie",
		title: "The Conspiracy Theorist",
		text: "'It works! It has been quiet ever since the foil! I told them about it in Purchasing, and now three colleagues have foil as well.'\n\nThree routers in Purchasing are wrapped in tinfoil. Purchasing no longer has any Wi-Fi.",
		opts: [
			{
				t: "Promise him an official shielding solution",
				m: 10, l: 10, a: -5, b: 10,
				r: "You announce a 'certified shielding solution' that you will be ordering. He is delighted and removes the foil voluntarily so as not to jeopardise the delivery. The delivery never comes, and he asks after it every month.",
				d: ["Certified shielding solution", "Three routers in Purchasing were wrapped in tinfoil. I promised Mr Tinfoil a certified shielding solution if he takes it off. He started at once. He folded the foil and kept it, until the delivery comes."]
			},
			{
				t: "Give him your headphones for some peace",
				rem: "headphones",
				m: 10, l: 0, a: -15, b: 5,
				next: "path_folie_bleibt",
				r: "You give him your headphones and explain that they are bug-proof. He wears them all day from then on, hears nobody at all and rings correspondingly less often. Your headphones are gone and your afternoon is quiet.",
				d: ["Bug-proof", "Gave Mr Tinfoil my headphones, they are bug-proof, I said. Now he hears nobody. The foil on the router is still there. He waved to me through the glass and mouthed a word, it was probably 'Thanks'."]
			},
			{
				t: "Go over and remove the foil without a word",
				m: 20, l: -10, a: 10, b: -10,
				r: "You unwrap three routers without saying a word. Mr Tinfoil stands beside you and reads your silence as confirmation that the matter was ordered 'from above'. The Wi-Fi works again.",
				d: ["Not a word", "Unwrapped three routers in Purchasing without saying a word. Mr Tinfoil stood there nodding slowly. He understood, I think, only something else. At the door he put a finger to his lips."]
			},
			{
				t: "Explain that the foil blocks the signal",
				m: 15, l: -5, a: 15, b: 0,
				next: "path_folie_bleibt",
				r: "'Exactly! That is why it works!' You are right, he is right, and you are talking about two different things. The foil stays until the department head asks why nobody is getting any email.",
				d: ["Exactly! That is why!", "The foil blocks the signal, I explained to Mr Tinfoil. 'Exactly! That is why it works!' He patted me on the shoulder. Purchasing has no Wi-Fi any more, and I had aluminium on my jacket."]
			}
		]
	},
	{
		id: "call_audit_testserver",
		reqStory: "path_audit_testserver",
		title: "The External Auditor",
		text: "'I have your statement on record: test systems. Then please send me the test log and the separation from the production environment by this evening.'\n\nThere is no separation. There is no test log either.",
		opts: [
			{
				t: "Ask Ms Elster for the procurement records",
				m: 30, l: -10, a: 5, b: -15,
				rep: { "Frau Elster": 10 },
				r: "She has filed every invoice since 2016 and works out in forty minutes that twelve licences really were paid for. 500 to 2 becomes 500 to 12. It is still bad, but now it is documented.",
				d: ["Twelve instead of two", "Ms Elster has every invoice since 2016. She searched for forty minutes, and then it was no longer two paid licences but twelve. Out of five hundred. She wrote the figure down and handed me the sheet like a school report."]
			},
			{
				t: "Cobble a log together",
				m: 45, l: -20, a: 15, b: 15,
				r: "For three quarters of an hour you build a document that describes, after the fact, something that was never planned. It is formally complete, hollow in substance, and will probably pass.",
				d: ["A test log", "The auditor wants a test log by this evening, because {since} I said 'test servers'. I wrote one. It describes in great detail something that never happened. Under 'Result' it says: 'as expected'."]
			},
			{
				t: "Withdraw the statement",
				m: 20, l: -5, a: 10, b: -10,
				r: "You ring back and say that classifying them as test systems was wrong. He notes it down without malice. Honesty does not make the report any better, but it ends the spiral you are currently in.",
				d: ["Withdrawn", "Rang the auditor and said the test servers are not test servers. He noted it down without a sound. 'Thank you,' he said then. I hung up, and for the first time in days I slid all the way back in my chair."]
			},
			{
				t: "Stop answering altogether",
				m: 5, l: 20, a: -5, b: 30,
				r: "You ignore the deadline. The report goes out without your comment, carrying the note 'no response despite request'. Of all the phrases in that report, that is the most expensive one.",
				d: ["No response", "The auditor wanted a test log by the evening, and I did not answer. The phone rang three more times. The third time I looked at the keyboard until the screensaver came on."]
			}
		]
	},
	{
		id: "call_cnc_emulator",
		reqStory: "path_cnc_emulator",
		title: "Production Management",
		text: "'That trick with the memory stick was brilliant. We have four more machines with the same problem. Can you do it on those as well?'\n\nThere is one stick. It is in the milling machine and it will stay there for as long as production runs.",
		opts: [
			{
				t: "Get hold of four more sticks",
				m: 20, l: -5, a: 0, b: 5,
				r: "You order four sticks, set them up and label them. It is a clean solution to a problem whose real name is 'plant from 1998', and production is running, which is what matters today.",
				d: ["Four sticks", "Production has four more machines waiting for a floppy disk. I set up four sticks and labelled them. One of the men told me the name of his. She is called Gerda, and that is what it says on the stick now."]
			},
			{
				t: "Put the images on a central share",
				m: 40, l: -20, a: 5, b: -20,
				r: "You put the floppy images on a network drive and document the path to them. Next time one fails, nobody needs you. That is what work that pays interest looks like.",
				d: ["On the network drive", "The old floppies are on the network drive as files now, with instructions, for all five machines. The operator has printed them out and stuck them on the milling machine. Step one says: 'Do not ring Miller.'"]
			},
			{
				t: "Point at the spare parts budget",
				m: 10, l: 5, a: 5, b: 10,
				rep: { "Frau Elster": -5 },
				r: "You explain that machines from the last century are an investment decision and not an IT fault. Factually every word of it is right. Production still hears only: 'IT cannot be bothered.'",
				d: ["An investment decision", "Machines from 1998 are not an IT fault, I told Production, they are an investment decision. It is true. At the other end somebody held the receiver out into the hall, and you could hear everything standing still."]
			},
			{
				t: "Take the stick back with you",
				m: 10, l: 10, a: 5, b: 15,
				r: "You fetch your stick back. Twelve minutes later the milling machine stops again, this time in the middle of a workpiece. You have your tool back and, in exchange, a case that travels all the way up to management.",
				d: ["My stick", "Pulled my stick out of the milling machine, I had left it there {since}. Twelve minutes later it stopped, in the middle of a workpiece. The thing looked like half an ashtray. They have put it on my desk."]
			}
		]
	},
	{
		id: "call_egon_blau",
		reqStory: "path_egon_blau",
		char: "Egon",
		title: "Egon the Caretaker",
		text: "'Here, I told the bloke from the maintenance firm that blue makes it warm here. He laughed and said it is wired the wrong way round. Since 2011.'\n\nPause.\n\n'Now he wants to put it right. Costs two thousand.'",
		opts: [
			{
				t: "Make the case for the repair",
				m: 20, l: -10, a: 10, b: -15,
				rep: { "Egon": 10 },
				r: "You write a justification in which the words 'server outage' appear three times and send it to management. It is approved. Egon tells people for months that IT once got something through.",
				d: ["Approved, two thousand", "Our air conditioning has been wired the wrong way round since 2011. I wrote a justification, 'server outage' three times, and it was approved. Egon read the note twice and asked me who I know up there."]
			},
			{
				t: "Suggest a sticker instead of the repair",
				m: 10, l: 5, a: 0, b: 0,
				rep: { "Egon": 5 },
				r: "Between you, you stick two notes on the unit: 'BLUE = WARM' and 'RED = COLD'. It costs nothing, will probably last ten years and is exactly the kind of solution this building was made for.",
				d: ["BLUE = WARM", "Instead of having the air conditioning wired properly for two thousand euros, Egon and I stuck up two notes. 'BLUE = WARM' and 'RED = COLD'. He smoothed them down with his thumb, from the middle outwards, so there are no bubbles."]
			},
			{
				t: "Do nothing, it works",
				m: 5, l: 10, a: 0, b: 10,
				r: "You leave it all exactly as it is. Next time somebody else will be standing in front of that unit, somebody without this knowledge, and they will turn it to red. Only you may not be on the phone then.",
				d: ["Exactly as it is", "The maintenance man wants to swap blue and red, for two thousand. We leave it, I told Egon. He asked if we should at least tell somebody. We could not think of anybody."]
			}
		]
	},
	{
		id: "call_umfrage_folge",
		reqStory: "path_umfrage_ehrlich",
		char: "Dr. Wichtig",
		title: "Dr. Wichtig the CEO",
		text: "'Miller, I have an anonymous response out of IT in front of me. Very critical, very detailed. I would like to talk about it.'\n\nA pause.\n\n'Not about who it was. About the content. I happen to find it interesting.'",
		opts: [
			{
				t: "Stand by the response",
				m: 25, l: -10, a: 5, b: 10,
				rep: { "Dr. Wichtig": 10 },
				r: "You say the response is yours and go through the points with him. He listens for fifteen minutes, interrupts three times and says at the end: 'Write that up.' Nothing happens afterwards, but he knows now.",
				d: ["Write that up", "Dr Wichtig had the anonymous response from IT in front of him, it is mine, and I said so. He listened for fifteen minutes. 'Write that up.' I pointed at the sheet of paper in his hand."]
			},
			{
				t: "Talk about the content, not the authorship",
				m: 20, l: -5, a: 10, b: 0,
				r: "For forty minutes you talk about budgets as though they belonged to somebody else. It is a good conversation, held by two people who both know they are putting on an act. There are no outcomes.",
				d: ["Forty minutes, no names", "Talked to Dr Wichtig about an anonymous response, very matter-of-fact, whoever may have written it. Once I said 'the colleague'. 'A clever colleague,' he said. We both looked at the table."]
			},
			{
				t: "Deny that it came from IT",
				m: 10, l: 10, a: 5, b: 20,
				rep: { "Dr. Wichtig": -10 },
				r: "IT consists of one person. He knows that, you know that, and you say it anyway. He lets it stand without objection, and that is precisely the uncomfortable part.",
				d: ["Not out of IT", "The anonymous criticism did not come from IT, I told the boss. I am IT. He nodded, very slowly. On the sheet the words 'duct tape' had been marked in yellow."]
			},
			{
				t: "Ask how anonymous the survey really was",
				m: 15, l: 0, a: 15, b: 15,
				rep: { "Dr. Wichtig": -5 },
				r: "He deflects and speaks of 'aggregated findings'. In a department with one member of staff, aggregation is a manageable piece of arithmetic. He ends the call shortly afterwards.",
				d: ["Aggregated findings", "Asked the boss how anonymous the survey was. They were 'aggregated findings', he said. From one person. Then he looked at the clock, its battery has been flat since the summer."]
			}
		]
	},

	/* Dreiteiler wave 1 (v5.0): cross-pool follow-up of srv_wlp_1 - the
	   ketchup travels through the ventilation into the calls pool. */
	{
		id: "call_wlp_geruch",
		reqStory: "srv_wlp_ketchup",
		reqStoryAge: 1,
		title: "Call: Smell Complaint",
		text: "'This is Ms Sonntag, Accounts. A smell has been coming through the ventilation up here since first thing this morning. Like a takeaway van. Mr Blaschke says the run goes over your server room?'",
		opts: [
			{
				t: "'We are working on it at full pressure.'",
				m: 5, l: -5, a: 0, b: 0,
				r: "'On what, precisely?' — 'On the cause.' You can hear her writing it down.",
				d: ["On the cause", "Ms Sonntag has been smelling a takeaway van in the ventilation since first thing. We are working on it, I said. On what, precisely. On the cause. She wrote it down, and I tilted the window open with ketchup on my fingers."]
			},
			{
				t: "'That is the new coolant.'",
				m: 5, l: 0, a: -10, b: 5,
				r: "A pause. 'Coolant that smells of Currywurst?' — 'Bio-based.' Click.",
				d: ["Bio-based", "Accounts smells of Currywurst, it comes from the server room, from the ketchup. That is the new coolant, I told Ms Sonntag. Bio-based. By lunchtime the canteen had run out of Currywurst."]
			},
			{
				t: "'We will have a specialist firm look at it.'",
				m: 5, l: 5, a: 5, b: -5,
				r: "'A specialist firm. Very good.' You can hear Ms Sonntag settle — the word puts her world back in order. There is no specialist firm, but there is now a procedure, and in Accounts that is very nearly the same thing.",
				d: ["A specialist firm", "Ms Sonntag rang, the ventilation smells like a takeaway. We will have it looked at, I said, by a specialist firm. That calmed her. Kevin asked who that is, and I gave him a cloth."]
			}
		]
	},

	/* Dreiteiler wave 2 (v5.0): cross-pool follow-up of cof_deka_1 - the
	   decaf pilot slows the whole house down, and the phone knows first. */
	{
		id: "call_deka_stimmung",
		char: "Gabi",
		reqStory: "cof_deka_brav",
		reqStoryAge: 1,
		title: "A Call from Reception",
		text: "'Here,' Gabi sounds muffled, as though she has cupped a hand round the receiver, 'is everything this... slow at your end as well? Half of Accounts is on the phone in slow motion, and on the second floor somebody took the lift. For one floor. Downwards.'",
		opts: [
			{
				t: "'That is the caffeine pilot. We are all dying.'",
				m: 5, l: 0, a: -10, b: 5,
				r: "Gabi says nothing for a beat. 'THAT is the project with the notice on it?' She hangs up. Two minutes later you hear it through the stairwell: Reception has a machine of its own, and Gabi has a voice built for announcements.",
				d: ["Gabi's announcement", "Gabi asked why everybody is so slow today. The caffeine pilot, I said. Two minutes later she shouted it up the stairwell, Reception has a machine of its own. I have rarely seen so many people go down the stairs so fast."]
			},
			{
				t: "'I have not noticed anything.' Say it slowly.",
				m: 5, l: 5, a: -5, b: 0,
				r: "You stretch every word out like chewing gum. Gabi laughs until she has to cough. The first sound of joy this building has produced today.",
				d: ["I have not noticed anything", "The whole building is without caffeine, and Gabi asked if we are this slow as well. 'I. Have. Not. Noticed. Anything.' She laughed until she had to cough. Then it was quiet again, you could hear a spoon."]
			},
			{
				t: "'Keep a log. For posterity.'",
				m: 5, l: -5, a: 0, b: 0,
				r: "Gabi takes it more seriously than expected. Over the course of the day a list grows on Reception: 'Chronicle of the Slow Days', with a time column and observations. She will keep it. Documents like that outlive companies.",
				d: ["Chronicle of the Slow Days", "Gabi is keeping a log of what a building without caffeine looks like. 10:40, it says, somebody greets the revolving door. 11:15, Holger still on the stairs. I am in it too, three times, always sitting."]
			}
		]
	},

	/* -------------------------------------------------------------------
	   Dreiteiler wave 4 (v5.0): call chains. The week's fresh dimension
	   here: callers who come BACK. One chain runs in reverse - the call is
	   the opener, the consequence walks in as a sidequest (sq_brandt_1).
	   Duplicate check against the stock (2026-08): Pizza/misdials (5x),
	   Fax (6x), the callback SERVICE gag, the distressed-intern calls
	   (Lena in the basement, the crying intern) and the title "Ticket
	   #4711" (Frau Elster) are taken - hence the secret-help chain
	   inverts the status (power calls, quietly), and the ancient ticket
	   carries the LOW number an ancient ticket would actually have.
	   ------------------------------------------------------------------- */
	{
		id: "call_diskret_1",
		title: "A Friend of the Firm",
		text: "The voice is muted, and used to being listened to. 'This is... let us say: a friend of the firm. Top floor. It concerns a screen problem, and there must be no file on it. No email, no ticket, no word in the corridor. Do we understand each other?'",
		opts: [
			{
				t: "'That is what the ticket system is for. For everybody.'",
				m: 5, l: 0, a: -5, b: 10,
				r: "A very long pause. 'Interesting', says the voice, and the word lands like a file note. Then it hangs up. You did the right thing. You will find out what it costs.",
				d: ["A friend of the firm", "A 'friend of the firm' on the top floor had a problem with his screen and wanted no ticket. There is a ticket system, I said, for everybody. 'Interesting,' he said. Afterwards I looked up where it says how much notice I get."]
			},
			{
				t: "Go up discreetly and take a look",
				m: 15, l: -5, a: -5, b: 0,
				next: "call_diskret_gefallen",
				r: "Corner office, awards on the wall, and amid it all a monitor whose picture is sideways. Ctrl, Alt, arrow key — three seconds. He nods statesmanlike, as though the pair of you had just averted a crisis together. 'This stays between us.'",
				d: ["This stays between us", "In the corner office right at the top a screen was sideways. Three keys, three seconds. The gentleman nodded as if after a state visit. In the lift I realised that I had made a small bow on my way out."]
			},
			{
				t: "Whisper the fix down the phone",
				m: 15, l: 0, a: 10, b: 0,
				r: "'Ctrl... Alt... which arrow? There are FOUR.' It takes three attempts, at one point the picture is upside down, and he breathes throughout like a man who has seen terrible things. Then it is straight. He hangs up without a goodbye. That was the thank you.",
				d: ["There are FOUR", "Whispered down the phone to a muted gentleman how to turn his screen the right way up. 'Which arrow? There are FOUR.' At one point the picture was upside down, and he drew a sharp breath. Kevin asked me why we are whispering."]
			}
		]
	},
	{
		id: "call_diskret_2",
		reqStory: "call_diskret_gefallen",
		reqStoryAge: 1,
		title: "The Friend Rings Again",
		text: "The same muted voice, this time without preamble: 'The icon at the bottom has gone. The one for the... spreadsheets. And my calendar is showing a week that does not exist.' A pause, then, almost warmly: 'You are my number now.'",
		opts: [
			{
				t: "Go up discreetly again",
				m: 20, l: 5, a: 5, b: -5,
				r: "Taskbar repaired, calendar view put back. He is on the phone throughout and merely points at things. On the way back you meet his assistant, who looks at you as though she knew exactly what you have become: the number.",
				d: ["The number", "The gentleman from the corner office rang again, I am his number now. I put his calendar right. He was on the phone and only pointed. His assistant watched me go, and I believe it was pity."]
			},
			{
				t: "'There is a whole team for this. It is good.'",
				m: 10, l: 0, a: -5, b: 5,
				r: "The long pause again, and this time you hold it. 'As you wish.' It does not sound like agreement. It sounds like a file note. All the same: hanging up today feels like clocking off.",
				d: ["There is a team", "Told the gentleman from the corner office that there is a whole team for his calendar. A long pause. 'As you wish.' The team was sitting beside me and had just stapled itself to the desk by the sleeve."]
			},
			{
				t: "Send Kevin. Let them get to know each other.",
				m: 10, l: 5, a: 0, b: 5,
				rep: { "Kevin": -5 },
				r: "Kevin comes back an hour later, quieter than usual. 'He called me Justin. Three times.' That is all he says. He is not going to forget that.",
				d: ["Justin", "Kevin went to the corner office in my place, the calendar there was showing the wrong week. An hour later he was back. 'He called me Justin. Three times.' Then he had a look at his pass, front and back."]
			}
		]
	},
	{
		id: "call_diskret_3",
		reqStory: "call_diskret_gefallen",
		reqStoryAge: 2,
		title: "The Return Favour",
		text: "There is a laminated parking permit in your pigeonhole: 'Parking space 2 — revocable'. No sender, no covering note. Parking space 2 is directly beside parking space 1, and the management car parks on parking space 1 every morning. This is not a parking permit. This is a promotion in plain view.",
		opts: [
			{
				t: "Put the permit back in the internal post without comment",
				m: 5, l: 0, a: 5, b: -5,
				r: "Some gifts are leads. You put it back, with no note, exactly as it came. If anybody reads that as an answer, it is the right one.",
				d: ["Revocable", "There was a parking permit in my pigeonhole for space 2, next to the boss's. No sender. I know who. I put it back, with no note, and my car is standing by the bottle banks again."]
			},
			{
				t: "Take it and park at the front from now on",
				m: 5, l: 0, a: -10, b: 5,
				r: "No more scraping snow off at the furthest space, no more puddle slalom. The price: the same four metres of small-talk risk every morning. On the way in you practise a nod that looks like everything and nothing.",
				d: ["Parking space 2", "I park at the front now, next to the boss, revocable. It is four metres to the door. I practised a nod in the rear-view mirror. He came out when I was on my third."]
			},
			{
				t: "Give the permit to Kevin",
				m: 5, l: 0, a: -5, b: 5,
				rep: { "Kevin": 5 },
				r: "Kevin does not ask where it came from. He never asks. The next day his little hatchback is on parking space 2, freshly washed, and management greets him as he gets out, with a small hesitation. Kevin greets them back, with dignity. The balance of the building has shifted.",
				d: ["Kevin's little hatchback", "Gave the permit for parking space 2 to Kevin. He did not ask where it came from. Then he was gone for an hour and came back with wet sleeves. He had washed the car, for tomorrow."]
			}
		]
	},
	{
		id: "call_kalt_1",
		title: "Digitalisation Solutions",
		text: "'Good morning, Brandt is the name, may I take just a moment of your time to present our digitalisation solution—' He talks without full stops. Holistic, scalable, AI-driven. He would 'much prefer to speak to decision-maker level', but you will do. Anybody will do.",
		opts: [
			{
				t: "'Not interested. Genuinely not.'",
				m: 5, l: -5, a: 0, b: 0,
				r: "'I COMPLETELY understand,' he says, and carries on talking. You hang up in the middle of 'scalable'. It feels rude and it feels right.",
				d: ["In the middle of 'scalable'", "A Mr Brandt wanted to present his digitalisation solution. Not interested. 'I COMPLETELY understand,' he said, and carried on. I hung up in the middle of 'scalable', somewhere around the L."]
			},
			{
				t: "'Do come by in person some time.'",
				m: 5, l: 5, a: -5, b: 0,
				next: "call_brandt_kommt",
				r: "It is the oldest trick in the brush-off trade: an invitation that is not one. Brandt goes quiet for a second. 'That... yes! Let's do that!' You hang up contented. That sentence has never once had consequences.",
				d: ["Do come by", "To get rid of a Mr Brandt I told him to come by in person some time. One says that. He was quiet for a second. 'Let's do that!' As I hung up I could hear him looking for a pen."]
			},
			{
				t: "'Send me some material.'",
				m: 5, l: 0, a: 0, b: 0,
				r: "The email arrives within minutes: forty megabytes, a PDF called 'Journey_final_v7_NEW'. It will grow old unopened.",
				d: ["Journey_final_v7_NEW", "Send me some material, I told Mr Brandt, he sells digitalisation. Forty megabytes came. The PDF is called 'Journey_final_v7_NEW'. It is now next to the one from the man before him, that was 'v6'."]
			}
		]
	},
	{
		id: "call_grabowski_1",
		title: "Ticket 108",
		text: "'Grabowski here. I have been retired for seven years, but that is neither here nor there.' He sounds like a man who writes his letters with a fountain pen. 'Your predecessor gave me his word that Ticket 108 would be resolved. I have rung once a year ever since. Now it is your turn, young man.'",
		opts: [
			{
				t: "Actually go and look the ticket up",
				m: 20, l: -10, a: 5, b: 0,
				next: "call_grabowski_akte",
				r: "It exists. Ticket 108, raised before your time, status: open. The oldest open ticket in the company. Subject: 'Umlauts printing incorrectly on labels'. You print it out. A thing like that gets printed out.",
				d: ["Ticket 108", "Mr Grabowski has been retired for seven years and rings once a year about Ticket 108. I looked it up. It really exists, umlauts on labels, status open. Printed out it is half a page."]
			},
			{
				t: "'The system has no Ticket 108.'",
				m: 5, l: 5, a: 0, b: 5,
				r: "'Your predecessor said that as well. In 2019.' He does not even sound disappointed, only patient. That is the worst of it. 'Until next year, then.' He hangs up first.",
				d: ["Until next year", "The system has no Ticket 108, I told Mr Grabowski. My predecessor said that as well, in 2019. He did not sound cross. 'Until next year, then.' I had not even looked."]
			},
			{
				t: "'Tell me about how it was back then.'",
				m: 15, l: 5, a: -10, b: 0,
				r: "Mr Grabowski talks: about labels, about your predecessor, about a works party in which the printer played a part. Twenty minutes of company history at first hand. The ticket stays open, but you part like old acquaintances. 'Until next year,' he says, and it sounds like something to look forward to.",
				d: ["In which the printer played a part", "Twenty minutes on the phone with Mr Grabowski, he is retired and waiting for Ticket 108. He told me about a works party and a printer and a punch bowl. How it ended only he knows, and the printer."]
			}
		]
	},
	{
		id: "call_grabowski_2",
		reqStory: "call_grabowski_akte",
		reqStoryAge: 1,
		title: "Seven Years, One Tick Box",
		text: "Ticket 108 lies printed out on your desk, and the solution is a humiliation for everybody involved: the encoding problem from back then has been a tick box in the print settings for years. One tick. Seven years, three predecessors, one tick.",
		opts: [
			{
				t: "Tick the box, close the ticket quietly",
				m: 10, l: 0, a: -5, b: 0,
				r: "Status: resolved. No feedback required. The oldest ticket in the company dies without a sound in a dropdown. Mr Grabowski will ring next year and hear it from a stranger. You solved a ticket and gave away a moment.",
				d: ["Closed quietly", "Closed Ticket 108, the oldest in the company. It was a tick box in the print settings. I ticked it and clicked 'Resolved'. The system asked if the customer should be notified, and I took 'No', out of habit."]
			},
			{
				t: "Tick the box, test it, ring Mr Grabowski",
				m: 25, l: -10, a: -15, b: -5,
				r: "The test label prints 'Greetings from Lübeck' with every umlaut in place. You ring him and say the sentence: 'Ticket 108 is resolved.' Mr Grabowski says nothing for a very long time. 'Seven years,' he says at last, solemnly. 'I shall be telling the bowling club about this.' It is the most honest praise of your career.",
				d: ["Greetings from Lübeck", "Rang Mr Grabowski and said: Ticket 108 is resolved. He said nothing for a long time. 'Seven years.' He is going to tell the bowling club. I kept the test label, 'Greetings from Lübeck', the Ü has come out beautifully."]
			}
		]
	},
	{
		id: "call_tennis_1",
		title: "Requests a Call Back",
		text: "There is a note stuck to your keyboard in somebody else's hand: 'Mr Leuchter, Southern Branch, requests a call back. Important.' You ring. It rings for a long time, then a colleague answers: 'Mr Leuchter is on a call just now. Can I pass anything on?'",
		opts: [
			{
				t: "Add the note to the other notes",
				m: 5, l: 10, a: 0, b: 5,
				r: "If it is important, he will ring again. Such is the law, and the law has rarely let you down. The note goes on the pile, and the pile has no comment.",
				d: ["On the pile", "Mr Leuchter in the south requests a call back, 'important', said a note on my keyboard. I put it with the others. The one at the bottom is from Mr Leuchter too, that one says 'urgent'."]
			},
			{
				t: "Leave a message: requests a call back",
				m: 5, l: 0, a: 0, b: 0,
				next: "call_tennis_laeuft",
				r: "'I'll pass it on.' You hang up with an inkling of what you have just set in motion. Somewhere in the south a note is now stuck to a keyboard, and it has your name on it.",
				d: ["Requests a call back", "Mr Leuchter had asked me to ring back, and when I rang he was on a call. I asked him to ring back. The colleague in the south took it down, you could hear her peel off a sticky note."]
			},
			{
				t: "'I'll try again later. And again.'",
				m: 10, l: -5, a: 5, b: 0,
				next: "call_tennis_laeuft",
				r: "Second attempt: in a meeting. Third: lunch break. On the fourth somebody picks up who is only covering and knows nobody, Mr Leuchter included. You give up for today, but honourably.",
				d: ["Four attempts", "Rang Mr Leuchter in the south four times. Meeting, meeting, lunch. The fourth time I got somebody who is only covering and does not know Mr Leuchter. He asked if I could tell him where the toilets are."]
			}
		]
	},
	{
		id: "call_tennis_2",
		reqStory: "call_tennis_laeuft",
		reqStoryAge: 1,
		title: "The Return Note",
		text: "A new note, different handwriting: 'Mr Leuchter has rung back. You were in the server room. He requests a call back again.' Underneath, smaller: 'He says this is getting absurd.' You ring. 'Mr Leuchter has just gone into a meeting.' Of course he has.",
		opts: [
			{
				t: "Fix a firm time to talk, by email",
				m: 10, l: -5, a: 5, b: 0,
				r: "You write: 'Proposal: tomorrow, first thing, I'll ring you.' The reply comes back promptly and from a calendar robot: Mr Leuchter is in a workshop all day tomorrow. The robot wishes you a pleasant rest of the week.",
				d: ["The calendar robot", "Emailed Mr Leuchter a proposal for when to talk, tomorrow, first thing. A robot declined, workshop, all day. It wished me a pleasant rest of the week. I wished it one too."]
			},
			{
				t: "Leave a message asking him to leave a message",
				m: 5, l: 5, a: 5, b: 0,
				r: "The colleague in the south takes it down with audible enjoyment. 'The pair of you are quite the institution down here.' You are a running joke at a branch you have never set foot in. That is a kind of fame too.",
				d: ["An institution in the south", "Mr Leuchter rang back when I was in the server room, and when I rang he was in a meeting. The colleague in the south giggled. We are quite the institution down there. Apparently there is a tally, and I am ahead."]
			},
			{
				t: "Write a letter. Paper, envelope, stamp.",
				m: 15, l: -5, a: -5, b: 0,
				r: "Three sentences in fountain pen, internal post to the south. A letter cannot go into a meeting — that is its strength. The reply, you hear later, is pinned to the branch noticeboard. Contact has still not been made. Pen friendship, however, has.",
				d: ["A letter to the south", "Because we never reach each other by phone, I wrote Mr Leuchter a letter. In fountain pen, three sentences. Gabi held it up to the light. She had not had one of those for ages, and she picked out a nice stamp."]
			}
		]
	},
	{
		id: "call_tennis_3",
		reqStory: "call_tennis_laeuft",
		reqStoryAge: 2,
		title: "Through at Last",
		text: "The phone rings, you pick up, and a voice says: 'Leuchter.' You are both silent for a moment, like two climbers on a summit. Then he says it: 'I honestly can't remember what it was about.' You look at your pile of notes. Neither can you.",
		opts: [
			{
				t: "Reconstruct together what it might have been",
				m: 15, l: 0, a: -10, b: 0,
				r: "You work through the possibilities: the interface? The accounts for the new starter? After five minutes you agree that it has probably sorted itself out — the most reliable solution this company knows. You laugh. It is the first conversation with the south in years that both parties enjoyed.",
				d: ["Probably the interface", "Mr Leuchter was on the phone, really him. He no longer remembers what it was about. Nor do I. We guessed our way through it together, five minutes, and both had to laugh. He sounds younger than I had thought."]
			},
			{
				t: "'Shall we leave it there?'",
				m: 5, l: 5, a: -10, b: 0,
				r: "'Gladly.' You hang up at the same moment. It could not have been resolved more cleanly.",
				d: ["Left it there", "'Leuchter,' said the voice, after all those notes. He no longer knew why he had rung. Shall we leave it there, I asked. 'Gladly.' I counted the notes, there were nine."]
			}
		]
	},
	/* The orgone strand (6.3): the fruit bowl is empty, Purchasing has put the
	   fruit on an orgone tray. Not the fruit BASKET of sq_obstkorb_*.
	   orgone_tray -> hotline, barcodes; orgone_ordered -> parcel a night later;
	   orgone_kept / _desk / _invoice -> purchasing / aura / invoice + board;
	   orgone_mocked -> callback. */
	{
		id: "call_orgone_hotline",
		title: "A Free Minute",
		reqStory: "orgone_tray",
		startNode: "root",
		nodes: {
			root: {
				text: "For once the phone is silent, and Dr Wichtig is just walking past behind you. You reach for the receiver as if something were urgent and dial the hotline from the label in the kitchenette. It rings twice.\n\n'Orgonwerk Sonnenhang, you are speaking to Ms Sanftleben. How may I support your energy?'",
				opts: [
					{ t: "'I would like one of those trays.'", next: "order" },
					{ t: "'Does it neutralise colleagues as well?'", next: "mock" },
					{ t: "Hang up.", next: "hangup" }
				]
			},
			order: {
				text: "'A wonderful decision. The workplace model neutralises up to twelve apples at once. May I make the invoice out to your company?'",
				opts: [
					{ t: "'Please do. IT department.'", next: "res_order" },
					{ t: "'What exactly does it neutralise?'", next: "explain" },
					{ t: "'On second thoughts, no thank you.'", next: "res_hangup" }
				]
			},
			mock: {
				text: "A short pause. Then, as gentle as before: 'The field works on everything that lives. With some it takes longer.' In the background an indoor fountain burbles.",
				opts: [
					{ t: "'Then I will take one for myself.'", next: "res_order" },
					{ t: "'I will be in touch.'", next: "res_mock" },
					{ t: "Hang up.", next: "res_hangup" }
				]
			},
			hangup: {
				text: "You hang up before she finishes the sentence. Somebody really did answer a number from a label behind the coffee machine. You look at the receiver for a while.",
				opts: [
					{ t: "Get back to work.", next: "res_hangup" },
					{ t: "Dial again.", next: "redial" }
				]
			},
			explain: {
				text: "'Anything that carries a barcode. Fruit, files, power supplies.' She says it the way other people give opening hours. 'The barcode stores what it has seen. The tray takes it away again.'",
				opts: [
					{ t: "'Convinced. IT department.'", next: "res_order" },
					{ t: "'I will think about it.'", next: "res_mock" }
				]
			},
			redial: {
				text: "It rings once. 'Orgonwerk Sonnenhang, Ms Sanftleben. We were cut off just now. That happens when the field is strong.'",
				opts: [
					{ t: "'I would like one of those trays.'", next: "order" },
					{ t: "'Wrong number.'", next: "res_hangup" }
				]
			}
		},
		results: {
			res_order: {
				txt: "Ms Sanftleben takes the order and, at the end, asks for your star sign. For the delivery, she says. Behind you, Dr Wichtig nods as he passes.",
				d: ["What star sign?", "Rang Orgonwerk Sonnenhang and ordered a tray that neutralises apples, on the company's account. Ms Sanftleben wanted my star sign, for the delivery. Dr Wichtig walked past and nodded. I said 'Libra'."],
				m: 10, l: 0, a: -5, b: -5,
				next: "orgone_ordered"
			},
			res_mock: {
				txt: "'I shall gladly send you some literature.' You gave her neither your name nor an address.",
				d: ["No address", "Asked the orgone hotline if it works on colleagues too. With some it takes longer, said Ms Sanftleben. She is sending me literature. Over coffee I realised that she never asked for my address."],
				m: 5, l: 5, a: -10, b: -5,
				next: "orgone_mocked"
			},
			res_hangup: {
				txt: "In the ticket system the call is marked as dealt with.",
				d: ["A number off a label", "There is a label with a number on it behind the coffee machine, and I dialled it. Somebody really does answer, a very gentle woman. I hung up. There was an indoor fountain in the background, I can still hear it."],
				m: 5, l: 5, a: 0, b: -5
			}
		}
	},
	{
		id: "call_orgone_invoice",
		char: "Frau Elster",
		title: "Frau Elster (Accounts)",
		reqStory: "orgone_invoice",
		reqStoryAge: 1,
		text: "'Mr Miller. I have an invoice in front of me. Orgonwerk Sonnenhang, one accumulator, €189, cost centre Health Management. Dr Wichtig signed it off without reading it. I have read it.'",
		opts: [
			{
				t: "'It is about the health of the workforce.'",
				rep: { "Frau Elster": -5 },
				m: 10, l: 0, a: 0, b: 5,
				r: "'Then I would like proof of its efficacy. In copy.' She waits. Later the invoice turns up again, a yellow sticky note on top: 'Proof missing. F. Elster'",
				d: ["Proof missing", "Ms Elster has read the invoice for the orgone tray, €189. It is about the health of the workforce, I said. Then she would like proof. The note is stuck on the tray now, with an apple beneath it."]
			},
			{
				t: "'Take it out of my salary.'",
				rep: { "Frau Elster": 5 },
				m: 5, l: 0, a: 15, b: -5,
				r: "She is silent for a moment. 'That is unusually correct, Mr Miller.' You hear her enter it, with a ruler.",
				d: ["Out of my salary", "The orgone tray cost €189, and I told Ms Elster to take it out of my salary. 'Unusually correct, Mr Miller.' She entered it with a ruler and put a full stop after the figure, twice."]
			},
			{
				t: "'Which invoice?'",
				rep: { "Frau Elster": -5 },
				m: 5, l: 5, a: -10, b: 10,
				r: "'This one.' You hear paper rustle. 'I am putting it with internal audit. The pile is not high. It will stand out.'",
				d: ["Which invoice?", "Ms Elster asked about an invoice from Orgonwerk, €189. Which invoice, I said. 'This one.' You could hear her rustling it. It is with internal audit now, on top of the pile, there is nothing underneath."]
			}
		]
	},
	{
		id: "call_orgone_callback",
		title: "A Callback",
		reqStory: "orgone_mocked",
		text: "'Mr Miller? This is Ms Sanftleben from Orgonwerk Sonnenhang again.' You never told her your name. 'Our conversation stayed with me. I have put together an offer for you: two accumulators for the price of one. One for you, and one for the colleague who weighs on you so.'",
		opts: [
			{
				t: "'Where did you get my name?'",
				m: 10, l: -5, a: 5, b: 0,
				r: "'Energy finds its way', she says kindly. You ask twice more. Twice she answers in exactly the same way.",
				d: ["Energy finds its way", "Ms Sanftleben from Orgonwerk rang me and knew my name. I had not told her it {since}. Energy finds its way. I asked three times. Afterwards I looked at the sign on my door as though that had been it."]
			},
			{
				t: "'Send the second one to Purchasing.'",
				m: 5, l: 5, a: -10, b: 5,
				r: "You give her only the department. 'That will do', she says. 'We always find the right people.'",
				d: ["That will do", "Two orgone trays for the price of one, Ms Sanftleben offered me. Send the second one to Purchasing, I said. To whom there? Just Purchasing. 'That will do.' I am wondering if I ought to warn somebody."]
			},
			{
				t: "'I am afraid I am already provided for.'",
				m: 5, l: 0, a: 0, b: 0,
				r: "'Then I wish you a free field, as ever.' The line goes dead, no goodbye.",
				d: ["A free field", "Ms Sanftleben from Orgonwerk wanted to sell me two accumulators, one of them for a colleague. I am provided for, I said. She wished me a free field. My tray in the kitchenette was warm afterwards."]
			}
		]
	},
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "call_satz_2b",
        char: "Dr. Wichtig",
        title: "Something He Has Never Used",
        reqStory: "path_satz_chef",
        due: true,
        text: "'Miller. My laptop is gone.' Dr Wichtig sounds as if his house had been cleared out. 'The new one. The thin one.' You call up the device record. Issued six months ago, never switched on since, still in its protective film according to the inventory. 'Somebody has taken it,' he says. 'I can feel it.'",
        opts: [
            {
                t: "'Gabi saw that in your cup.'",
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -10, b: 10,
                r: "Silence on the line. 'In the grounds,' says Dr Wichtig. 'In my grounds.' You hear him sit down. Shortly afterwards he decrees that Ms Gabi is to appear in his office with the little pot before every board meeting from now on. The laptop stays missing. He has more important things now.",
                d: ["To the board with the little pot", "Dr Wichtig was looking for his laptop. I told him that Gabi had seen it in his cup. He forgot the laptop over that. Gabi now reads before every board meeting. She has hung a second blouse in the office for it."]
            },
            {
                t: "Trace the device",
rep: { "Dr. Wichtig": 5 },
                m: 15, l: -5, a: 5, b: -10,
                r: "The device has never been on the network, but the tracking tag on the box is transmitting. It is transmitting from the canteen. You find the laptop under the short leg of table 4, in its film, with a beer mat on top. The table has not wobbled for six months. You swap the laptop for three beer mats.",
                d: ["Under table 4", "Dr Wichtig missed his new laptop, the one he never unpacked. The trace pointed to the canteen. It lay under the short leg of table 4, still in its film. I put three beer mats there instead. Now the table wobbles a little again."]
            },
            {
                t: "Simply order a new one",
                rep: { "Frau Elster": -5 },
                m: 5, l: 10, a: 0, b: -5,
                r: "One form, two clicks, and Dr Wichtig is consoled. Ms Elster receives the order for approval and does not even ring. She sends the inventory list. The old device is marked in yellow, with a question mark behind it in 28-point type. The new one arrives next week, in film.",
                d: ["A question mark in 28 point", "Instead of looking for the boss's vanished laptop, I ordered a new one. Ms Elster sent me the inventory list, the old device marked in yellow, a very large question mark behind it. I closed the file without saving."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "call_schatten_2b",
        char: "Gabi",
        title: "Your Brother",
        reqStory: "path_schatten_luft",
        due: true,
        text: "'Miller, your brother is a treasure.' Gabi sounds as if she had been given cake. 'He was standing at my desk just now, tapped the mouse once, and it works again. Then he went to Markus. Four minutes. Markus said thank you. Markus!' In the ticket system six cases are closed that you have never seen. Handled by: Millar (external). Each one has the same solution: 'Was only loose.'",
        opts: [
            {
                t: "Let him keep the tickets",
                m: 2, l: 15, a: -15, b: 10,
                r: "'Give him my regards,' you say, and put your feet up on the pedestal. Over the course of the day Millar closes eleven more cases. On the phone they are asking for the other Miller now, the quick one. One of them wants to know whether he can be booked for home visits. You pass on the extension. It is yours.",
                d: ["The other Miller", "The external is solving my tickets, and Gabi takes him for my brother. I let him get on with it and put my feet up. On the phone they now ask for the other Miller, the quick one. Each time I said he was in a meeting just now."]
            },
            {
                t: "'He is not my brother.'",
                m: 10, l: -10, a: 10, b: -5,
                r: "'No?' Gabi thinks. 'But he knew your password.' You never gave it to Millar. Then you remember the yellow note under your keyboard, and how thoroughly a man tags along when you carry on as if he were not there. You change the password. Then the note.",
                d: ["The yellow note", "Gabi took the external for my brother because he knew my password. I had ignored him; he had not ignored me. The note under my keyboard is a new one now. I crossed out the old password, very often, until the paper gave way."]
            },
            {
                t: "Check the cable at Markus's desk again yourself",
                rem: "cable",
                rep: { "Markus": 10 },
                m: 15, l: -5, a: 0, b: 0,
                r: "Markus's printer is running. On the casing is a little flag: 'Cable was loose. M.' You check the cable from the other end and find the kink that would have caused the next outage in three weeks. You replace it and stick a flag of your own beside his. Markus looks at you as if there were two of you now and that were an offer.",
                d: ["Two flags on the printer", "The external had fixed Markus's printer, 'cable was loose'. I went up, found the kink he had missed and replaced the cable. There are two flags on the printer now. Mine is the lower one, but it is bigger."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "chor" (no best answer, lint-data 12g)
    {
        id: "call_chor_2a",
        char: "Markus",
        title: "In Four Parts, with Echo",
        reqStory: "path_chor_raus",
        due: true,
        text: "'Miller! Accounts is singing in the stairwell.' Markus is ringing from his mobile, and you can hear it in the background, in four parts and with an echo. 'I have a client in the lift. He asked whether we are a sect. They say you threw them out of the basement. So do something. Time is money!'",
        opts: [
            {
                t: "'Tell him it is our hold music.'",
                rep: { "Markus": 5 },
                m: 2, l: 5, a: -10, b: 5,
                r: "Markus tells him. The client thinks it is marvellous and wants to know which agency does it. Markus names a figure. By the ground floor he has sold the man four voices and a caretaker as an 'acoustic brand experience', deliverable from next quarter. Who is to deliver it has not been settled. He will be ringing you about that again.",
                d: ["Acoustic brand experience", "The choir I threw out of the server room is singing in the stairwell. Markus had a client in the lift. I said he should pass it off as hold music. He sold it to the client, caretaker included, deliverable from next quarter."]
            },
            {
                t: "Book them a meeting room",
                m: 15, l: -10, a: 5, b: -5,
                r: "You book them room 3, weekly, subject 'Harmonisation'. It has windows, a glass wall and a board that walks past. After the first rehearsal the whole building knows about the surprise. Dr Wichtig sends word that he would like something from the old days and will be shutting his eyes for it. Egon has dropped out. He does not sing behind glass.",
                d: ["Subject: Harmonisation", "The choir had been singing in the stairwell since I threw it out of the server room. I booked it room 3, with the glass wall. Now the whole building knows about the surprise. The boss already has requests. Egon no longer sings with them, not behind glass."]
            },
            {
                t: "Hold the basement door open again",
                rep: { "Egon": 5 },
                m: 5, l: 5, a: 5, b: 0,
                r: "You go to the stairwell and hold the door open without saying a word. Nine people file past you, folders pressed to their chests. Ms Sonntag stops for a moment. 'Fire safety,' she says. Nothing more. In the server room it is eighteen degrees and four voices again. Egon switches the light on behind him, for you as well.",
                d: ["Held the door open", "The choir I had thrown out of the server room was singing in the stairwell, and Markus had clients in. I held the basement door open for them again. 'Fire safety,' Ms Sonntag said as she passed. Egon switched the light on."]
            }
        ]
    },
    // end of story "chor"
    // story of 8.2 "ideen" (no best answer, lint-data 12g)
    {
        id: "call_ideen_2a",
        char: "Dr. Wichtig",
        title: "Number Thirty",
        reqStory: "path_ideen_alles",
        due: true,
        text: "'Miller. I have read your list. All forty-one.' Dr Wichtig is breathing audibly. 'Number seventeen. The balloon. And number thirty: the boss should have fewer ideas. I want to know who that was. You had the slips in your hand. You know the handwriting.' You do. The balloon is from Markus. Number thirty is in block capitals, but only one person in the building makes an E like that.",
        opts: [
            {
                t: "'Number thirty was me.'",
                rep: { "Frau Elster": 10 },
                m: 5, l: 0, a: -10, b: 10,
                r: "It is not true, but it is out. The other end goes very quiet. 'You,' says Dr Wichtig. Then, after a while: 'That took courage.' He wants to talk about it, at leisure, over a lunch that he will pay for. Later Ms Elster wordlessly puts a yoghurt on your desk. The spoon is already beside it.",
                d: ["A yoghurt with a spoon", "The boss wanted to know who wrote that he should have fewer ideas. I said it was me. It was Ms Elster; I know her E. He wants to take me to lunch. She put a yoghurt on my desk and laid the spoon straight beside it."]
            },
            {
                t: "'The box is anonymous. Otherwise nobody will put anything in it again.'",
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 5, b: 0,
                r: "You can hear him think. 'That is correct,' Dr Wichtig says at last, and it already sounds as if he had said it himself. Tomorrow it will be on the intranet, under his name. The balloon he has Chantal 'place in graphic context'. She concludes that it comes across as 'light and approachable'. Markus has had a smile ever since that he cannot explain.",
                d: ["Light and approachable", "The boss wanted names for two slips from the suggestion box. I said the box is anonymous. He found that correct and now takes it for his own sentence. Chantal assessed the balloon: light and approachable. Markus nodded to me in the corridor."]
            },
            {
                t: "Name Markus",
                rep: { "Markus": -10 },
                m: 2, l: 5, a: 0, b: -5,
                r: "'The balloon is Sales,' you say. It takes no more than that. Dr Wichtig thanks you with the warmth of a man who now has plans. Soon the drawing hangs framed in Markus's office, with a dedication from the boss: 'For your creativity.' Markus does not know whether that is an honour. Who gave him away, on the other hand, he knows exactly.",
                d: ["For your creativity", "The boss wanted to know who drew him as a balloon in the suggestion box. I named Markus. The drawing now hangs framed in his office, with a dedication from the boss. Markus looked at me through the glass wall and straightened the frame."]
            }
        ]
    },
    // end of story "ideen"
    // story of 8.2 "gruppe" (no best answer, lint-data 12g)
    {
        id: "call_gruppe_2c",
        char: "Chantal",
        title: "Just Checking In",
        reqStory: "path_gruppe_grau",
        due: true,
        text: "'Hi Miller, it is Chantal, I was just checking in.' She has never rung you just to check in. 'Your phone, it shows you everything, right? Groups and so on. Even when somebody deletes something?' In the background a biro is clicking, very fast. 'Do you actually need a new monitor? I would have budget for that.'",
        opts: [
            {
                t: "'I read it.'",
                rep: { "Chantal": 10 },
                m: 5, l: 0, a: 0, b: 0,
                r: "Silence. Then, very small: 'Okay.' She does not say that it was a mistake. She says that it was mean, and that she only noticed the shirt because she notices shirts. Later a travel iron lies on your chair, in its original packaging, with no card. Whether it is an apology or a second attempt, it does not say.",
                d: ["No card", "Chantal rang to find out whether I had read her deleted message about my shirt. I said yes. She thought it mean herself. Later a travel iron lay on my chair, in its original packaging. I put it in the drawer with the cables."]
            },
            {
                t: "'What should I have read, then?'",
                m: 5, l: 0, a: -10, b: 0,
                r: "The biro stops clicking. 'Nothing,' says Chantal. 'Nothing at all. No reason.' After that she talks about the weather, the monitor and how much she values IT; she simply wanted to say so for once. You let her talk. When she hangs up she knows less than before, and the clicking starts again.",
                d: ["No reason", "Chantal wanted to know on the phone whether my phone shows deleted messages. I asked what I should have read, then. Nothing, nothing at all. Then she praised IT, at some length. I listened and smoothed my shirt as I did."]
            },
            {
                t: "'Write something nice about IT in the newsletter.'",
                rep: { "Chantal": 5 },
                m: 5, l: 0, a: 0, b: -5,
                r: "'Will do. Right away.' She sounds relieved, and that should have warned you. The newsletter comes out the same day. The headline is 'The man behind the ticket'. Under it is an interview you never gave, with answers better than yours. Dr Wichtig forwards it to everybody, with 'Keep it up!'. The photograph is the one from your staff pass. You are wearing the shirt in it.",
                d: ["The man behind the ticket", "Chantal wanted to find out on the phone whether I had read her deleted message, and offered me all sorts of things. I asked for a nice piece in the newsletter. It came with an interview I never gave. In the photograph I am wearing the shirt."]
            }
        ]
    },
    // end of story "gruppe"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "call_mutter_1",
        title: "The Mother",
        text: "'Am I speaking to the computer department? This is Wichtig. The mother.' The voice is small and brooks no contradiction. 'My son is not answering his telephone. The lady at reception says he is in a meeting, and she has been saying that for three days. And my tablet shows nothing but the grandchild now, and he is standing on his head.' She draws breath. 'Tell Poppet his jacket is still hanging in my hall.'",
        opts: [
            {
                t: "Put her through to him in the meeting",
                next: "path_mutter_durch",
                m: 2, l: 5, a: -15, b: 5,
                r: "You press two keys. In the conference room the spider phone rings on the table, in the middle of the quarterly figures, and it is on speaker. 'Poppet? Is that you? You sound as if you have a cold.' You stay on the line a second too long. You hear twelve people stop breathing at the same time. Then you hang up, very carefully, as if he could trace the click.",
                d: ["You sound as if you have a cold", "The boss's mother rang me because he does not answer his phone. I put her through to his meeting, to the spider phone, which was on speaker. 'Poppet? Is that you?' Twelve people heard it. I hung up as quietly as I could."]
            },
            {
                t: "Help her with the tablet",
                next: "path_mutter_tablet",
                m: 20, l: -5, a: 5, b: 0,
                r: "'At the top right there is a small padlock with an arrow.' 'I can only see the grandchild.' It takes eighteen minutes. First you turn the tablet, then the grandchild, and in the end she finds the button without you and would rather you had not noticed. 'You are a patient person,' she says. 'My son could have had that from me.' Then she asks how big the computer in the basement actually is. You tell her without thinking.",
                d: ["The grandchild is standing on his head", "The boss's mother rang; her tablet was showing the grandchild upside down. Eighteen minutes, then he was the right way up. I am a patient person, she said, and her son could have had that from her. At the end she wanted to know how big the server is. I gave her the measurements."]
            },
            {
                t: "Let her talk",
                next: "path_mutter_reden",
                m: 15, l: 5, a: -10, b: 0,
                r: "You put the receiver on speaker and carry on working. She talks. That at eight he founded a company in the cellar, with a letterhead. That after two weeks he had to dismiss his sister, 'for operational reasons'. That to this day he will not eat sprouts. After a quarter of an hour you know more about the management than the supervisory board does. 'Now I have kept you,' she says, and does not hang up.",
                d: ["For operational reasons", "The boss's mother rang me because he does not pick up. I let her talk. At eight he founded a company in the cellar and after two weeks dismissed his sister. To this day he will not eat sprouts. I closed three tickets on the side."]
            },
            {
                t: "'We have a specialist for that.'",
                next: "path_mutter_kevin",
                rep: { "Kevin": 5 },
                m: 2, l: 5, a: -5, b: 0,
                r: "You pass the receiver on. Kevin takes it in both hands. 'Kevin, Support, what can I do for you?' He has practised the sentence; you can hear it. You go to fetch coffee. When you come back, they are still on the phone. Kevin has taken his shoes off. He says 'Yes, Mrs Wichtig' and 'No, Mrs Wichtig' and once, very quietly: 'My gran always said that too.'",
                d: ["Yes, Mrs Wichtig", "The boss's mother rang, about her tablet and a jacket. I passed her on to Kevin, as the specialist. When I came back with the coffee, they were still on the phone. Kevin had taken his shoes off and was saying 'Yes, Mrs Wichtig'."]
            }
        ]
    },
    {
        id: "call_mutter_2c",
        title: "Yes or No",
        reqStory: "path_mutter_reden",
        due: true,
        text: "'Mr Miller? Wichtig. The mother. I have written down your extension, next to the doctor's.' She does not want anything much. Only whether he has had lunch. Whether he is wearing the jacket. And whether it is true that he now has people call him 'See-Ee-Oh'. 'You do not have to give anything away. Simply say yes or no.'",
        opts: [
            {
                t: "'He is well. He is eating.'",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: -5,
                r: "'A hot meal every day,' you say. 'And the jacket is hanging in his office.' She breathes out. 'Then it is a different jacket.' To that you say nothing more. As she rings off she asks you to tell him that she is proud. You tell him, in the corridor, in passing. Dr Wichtig stops. He does not ask where you got it from. He says 'Thank you, Miller', and it is the first time.",
                d: ["A different jacket", "The boss's mother has my extension now and wanted to know whether he is eating. I said, a hot meal every day. I was to tell him that she is proud. I did, in the corridor. He stopped and thanked me."]
            },
            {
                t: "Report truthfully",
                m: 10, l: 5, a: -10, b: 10,
                r: "'Lunch: no. Jacket: no. And yes, he has people call him that.' She writes it down; you can hear the pencil. An hour later a taxi pulls up outside the building. The driver hands Gabi an insulated box, 'for the doctor, from his mother, he will know'. Dr Wichtig eats stuffed cabbage at his desk, with the door shut. She has not told him who reported. So far.",
                d: ["Stuffed cabbage by taxi", "The boss's mother wanted to know whether he is eating and wearing the jacket. I answered truthfully, no twice. An hour later a taxi brought an insulated box. He ate stuffed cabbage with the door shut. You could smell it out in the corridor."]
            },
            {
                t: "Connect her to Gabi",
                rep: { "Gabi": 5 },
                m: 2, l: 5, a: -5, b: 0,
                r: "'We have an expert for that here.' You put her through to reception. Gabi and the boss's mother are on the phone for forty minutes. Afterwards Gabi knows what the jacket is all about, and the mother knows who in the building is with whom. Gabi comes down to you specially. 'Sprouts,' is all she says, holding on to the door frame.",
                d: ["Forty minutes", "The boss's mother wanted to know from me whether he is eating. I connected her to Gabi. The two of them were on the phone for forty minutes. Afterwards Gabi came down to me, said only 'sprouts' and had to hold on to the door frame."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "fehler" (no best answer, lint-data 12g)
    {
        id: "call_fehler_1",
        char: "Frau Elster",
        title: "Distribution List: All",
        text: "Ms Elster is whispering. She never whispers otherwise; she has no need to. 'Mr Miller. I have sent a file. To the wrong distribution list.' Paper rustles. 'It is the payroll list. Every name, every figure. And the list is called All.' She breathes once through her nose. 'Four minutes ago. I have never yet made a mistake in this building that I was not the first to find.'",
        opts: [
            {
                t: "Look into the file yourself first",
                next: "path_fehler_blick",
                m: 5, l: 10, a: -10, b: 5,
                r: "'I have to check the file before I do anything,' you say. That is not a lie. You open it. You look for your name, then for the names next to it, and then you sit very still for a while. Chantal. Markus. The column on the far right is headed 'Special payment' and is not empty for exactly one person. You close the file. Only then do you start deleting.",
                d: ["The column on the far right", "Ms Elster sent the payroll list to everybody and rang me in a whisper. Before I deleted it, I looked inside. Four minutes. The column on the far right is headed 'Special payment' and is not empty for one single person."]
            },
            {
                t: "Delete the email from every mailbox",
                next: "path_fehler_weg",
                rep: { "Frau Elster": 5 },
                m: 15, l: -10, a: 5, b: 0,
                r: "With the admin account you go through eighty-three mailboxes and pull the email out, one after another, like splinters. In mailbox sixty-one it is no longer marked 'unread'. Opened two minutes ago, attachment saved. You delete it all the same. To Ms Elster you say 'done', and that is true for eighty-two out of eighty-three.",
                d: ["Eighty-two out of eighty-three", "Ms Elster sent the payroll list to everybody. I pulled the email out of eighty-three mailboxes without looking inside. In one it had already been opened, the attachment saved. I told her 'done'. I know whose mailbox it was."]
            },
            {
                t: "'You have to report that.'",
                next: "path_fehler_melden",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: 0, b: -5,
                r: "The other end goes quiet. 'Report,' says Ms Elster, as if you had used a foreign word. 'To whom?' 'To the data protection officer.' You hear a folder open and shut again. 'Very well,' she says then, very calmly. 'I shall report it. Through official channels, with a carbon copy.' She hangs up without thanking you. You have to delete the email all the same, but that is a different file now.",
                d: ["With a carbon copy", "Ms Elster sent the payroll list to everybody and wanted me to make it quietly disappear. I said she would have to report it, to the data protection officer. She opened a folder and hung up, without a word of thanks."]
            }
        ]
    },
    {
        id: "call_fehler_2c",
        char: "Frau Elster",
        title: "How We Book This",
        reqStory: "path_fehler_blick",
        due: true,
        text: "Ms Elster is no longer whispering. 'Mr Miller. I have had the access log given to me. By Kevin; he can do that by now.' Paper rustles. 'The file was opened exactly once before it disappeared. For four minutes. From your account.' She leaves a pause in which one could hear a rubber stamp drop. 'I made a mistake. You made one. The question is how we book this.'",
        opts: [
            {
                t: "'Who actually gets the special payment?'",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -15, b: 10,
                r: "The line goes very cold. 'You did not see that.' 'Column on the far right.' She hangs up. Ten minutes later she is standing in your doorway, for the first time ever, and shuts the door behind her. She names no name. She says only that some figures are better not understood and that she herself has kept to that for years. Then she wipes a finger across your monitor and looks at the finger.",
                d: ["Figures one does not understand", "Ms Elster knows that I looked into the payroll list. I asked about the special payment. Ten minutes later she was standing in my office and shut the door. She did not name a name. She wiped dust off my monitor and looked at it."]
            },
            {
                t: "'Against each other. Then it comes to nil.'",
                rep: { "Frau Elster": 10 },
                m: 5, l: 5, a: 0, b: 0,
                r: "Ms Elster is silent, and you hear her calculating. 'A set-off,' she says at last. 'That is permissible.' She asks for no promise, and you give none. But when you pass Accounts later, she lifts her eyes from the adding machine and nods to you the way one nods to somebody with whom one has buried something. On your next expenses claim the usual query is missing.",
                d: ["A set-off", "Ms Elster saw in the log that I had looked into the payroll list. I proposed setting her mistake off against mine. 'A set-off, that is permissible,' she said. In the corridor she nodded to me, from the adding machine."]
            },
            {
                t: "Admit everything and apologise",
                m: 10, l: -5, a: 5, b: -5,
                r: "'I looked inside. Four minutes. I am sorry.' Silence. 'That was more than I wanted to hear,' says Ms Elster. She would rather have negotiated; nothing can be set off against a confession. She has you sign a confidentiality agreement, backdated, with a date that lies before her mistake. She keeps the carbon copy. It goes into a folder with nothing but your name on its spine.",
                d: ["Backdated", "Ms Elster knew from the log that I had looked into the payroll list. I admitted everything. She would rather have negotiated. I signed a confidentiality agreement, backdated. There is now a folder with my name on its spine."]
            }
        ]
    },
    // end of story "fehler"
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "call_tipp_2b",
        char: "Chantal",
        title: "Purely in Theory",
        reqStory: "path_tipp_heute",
        due: true,
        text: "'Hi Miller! Really quick.' Chantal sounds like a prize draw. 'Tell me, the server. It sounds sort of tired today, right? I have this feeling.' In the background an envelope rustles. 'Just in theory: if it were to take a ten-minute break now. For the work-life balance. There are a hundred and twenty euros in the pot. I would share.'",
        opts: [
            {
                t: "'The server does not take breaks.'",
                m: 5, l: -5, a: 5, b: -5,
                r: "'Pity,' says Chantal, and it sounds as if she had a plan B. Half an hour later she is standing outside the server room with a watering can, 'for the plant'. There is no plant in the server room. You take the can off her and walk her to the lift. On the way she asks whether servers can actually cope with water. Purely out of interest.",
                d: ["For the plant", "Chantal bet on a server outage today and offered me half the pot on the phone. I declined. Half an hour later she stood outside the server room with a watering can. There is no plant in there. I walked her to the lift and kept the can."]
            },
            {
                t: "'Sixty for me, and it is called a maintenance window.'",
                rep: { "Chantal": 5, "Markus": -5 },
                m: 15, l: 10, a: -15, b: 10,
                r: "You even announce it, four minutes beforehand. Ten minutes of downtime. Chantal wins, shrieks and brings you sixty euros in an envelope with glitter. Markus checks the announcement, the time and your face. 'Maintenance window,' he says. 'In broad daylight.' He writes something after your name on the list. It is only one word, and he shows it to nobody.",
                d: ["Maintenance window", "Chantal had bet on a server outage today and offered me half. I shut the server down for ten minutes and called it a maintenance window. Sixty euros, in an envelope with glitter. Markus wrote a word after my name. I could not read it."]
            },
            {
                t: "Tip Markus off",
                rep: { "Markus": 5, "Chantal": -5 },
                m: 5, l: 0, a: -5, b: 0,
                r: "Markus listens and turns serious. A betting shop lives on trust. He strikes Chantal off the list, in front of everybody, with a ruler. Her stake stays in the pot, as a 'handling fee'. Chantal calls that totally toxic and sits down at another table. You Markus appoints 'integrity officer' of the sweepstake. That means you may no longer place a bet.",
                d: ["With a ruler", "Chantal wanted me to make the server go down for her bet, for half the pot. I tipped Markus off. He struck her off the list, with a ruler, in front of everybody. I am now the integrity officer of the sweepstake and may no longer bet."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "call_angebot_2c",
        title: "The Reference",
        reqStory: "path_angebot_zahl",
        due: true,
        text: "'NetzWerk Nord, HR, Brinkmann. Mr Miller? You have been named as a referee.' Kevin named you without asking. 'We have just three short questions about your apprentice. First: does he work independently? Second: how does he deal with mistakes? And third, we always ask this.' She pauses. 'Would you hire him again?'",
        opts: [
            {
                t: "'Do you need a senior as well?'",
                m: 5, l: 5, a: -10, b: 5,
                r: "Silence on the line. Then the clatter of a keyboard. 'We would indeed have something,' says Ms Brinkmann. 'However, we would then need a reference from you as well. Whom may we ring?' You think. Dr Wichtig. Ms Elster. Markus. You go through the whole building, floor by floor. In the end you name Kevin.",
                d: ["Whom may we ring?", "The competition rang; I am Kevin's referee. I asked whether they need a senior as well. They do. But then they want a reference about me. I went through the whole building. In the end I named Kevin."]
            },
            {
                t: "Praise him out of the door",
                rep: { "Kevin": 10 },
                m: 5, l: 0, a: -5, b: 0,
                r: "'Independently? The man works so independently that I often only hear about it afterwards.' You do not lie once. Ms Brinkmann takes notes and is delighted. Kevin has the offer in his inbox the same day. He comes to you with it and hugs you before you can dodge. 'You lied for me,' he says, moved. You leave him in that belief.",
                d: ["Did not lie once", "NetzWerk Nord wanted a reference about Kevin from me. I said he works so independently that I often only hear about it afterwards. They were delighted. Kevin got the offer and hugged me. He believes I lied for him."]
            },
            {
                t: "Tell the truth",
                rep: { "Kevin": -5 },
                m: 10, l: -10, a: 5, b: -10,
                r: "You tell it as it is. The printer. The label on the emergency stop. That he once renamed the Wi-Fi to something you would rather not repeat. Ms Brinkmann grows quieter with every item. 'I see,' she says. The rejection comes in writing. Kevin shows it to you. 'They write that my reference was very detailed.' He looks at you, longer than usual.",
                d: ["Very detailed", "The competition wanted a reference about Kevin from me. I told the truth, printer and emergency stop included. The rejection came in writing. His reference had been very detailed, it said. Kevin showed me the sheet and looked at me for a long time."]
            }
        ]
    },
    // end of story "angebot"
];
