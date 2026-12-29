/**
 * What Miller glues into his diary (8.2).
 *
 * The page itself is written from the answers' own lines (`d`, see EVENTS.md);
 * these are the papers beside them. Which one a page gets is decided in
 * engine/engine_diary.js, how it looks in components/diary/. A printout of the
 * server room and a napkin need no words of their own, their timetable stands
 * in engine/diary_sheets.js.
 *
 * phone     the telephone note: `on` the answers it fits, `who` rang, and what
 *           he scribbled beside the ticks - 26 characters, it is a narrow slip
 * letters   letters he wrote and never sent: `on` as above, `to` the salutation
 * slips     what a day leaves in the hand when it ends badly or at the gala, by
 *           the ending; `rows` are printed, `foot` is his handwriting
 *
 * A letter adds to the entry it lies under. It does not tell it again.
 */
export const scraps = {
	phone: {
		call_meyer_1: { on: ["res_solved"], who: "Ms Meyer, Accounts", tick: "was the plug" },
		call_meyer_2: { on: ["lie"], who: "Egon", tick: "keeps a notebook" },
		call_kevin: { on: [0], who: "Kevin", tick: "in tears" },
		call_ceo: { on: [0], who: "Dr Wichtig, airport", tick: "solar winds" },
		call_markus: { on: [0], who: "Markus, Sales", tick: "a million at stake" },
		call_sekretary_1: { on: [0], who: "Gabi", tick: "no coffee yet" },
		call_egon: { on: [0], who: "Egon", tick: "neon green" },
		call_vip_1: { on: ["res_hangup"], who: "Unknown", tick: "name: sadly no" },
		call_chantal: { on: [1], who: "Chantal, Marketing", tick: "doing research" },
		call_sec: { on: [0], who: "IT Security, automatic", tick: "for the accounts" },
		call_drno: { on: [0], who: "Dr No, Research", tick: "has sent a link" },
		call_schmidt: { on: [0], who: "Mr Schmidt, Sales", tick: "looking for a note" },
		call_grandma_1: { on: ["restart"], who: "Gran Erna", tick: "Helmut has a bad hip" },
		call_junior: { on: [0], who: "the boss's son", tick: "is twelve" },
		call_silence_creepy: { on: ["res_weird"], who: "No number", tick: "breathing" },
		call_boss_wording: { on: [0], who: "Dr Wichtig", tick: "exciting challenge" },
		call_kevin_button_1: { on: ["res_panic"], who: "Kevin, server room", tick: "it was the elbow" },
		call_kevin_button_2: { on: ["truth"], who: "Fire control room", tick: "knows us" },
		call_gabi_sugar: { on: [0], who: "Gabi", tick: "low blood sugar" },
		call_canteen_fix: { on: [0], who: "Mr Löffel, canteen", tick: "schnitzel, twice" },
		call_elster_excel: { on: [0], who: "Ms Elster", tick: "the button with the ring" },
		call_boss_pocket: { on: [0], who: "Dr Wichtig, mobile", tick: "from his pocket" },
		call_intern_mom: { on: [0], who: "an intern", tick: "forgot to hang up" },
		call_budget_cut: { on: [0], who: "the Finance Director", tick: "got the sums wrong" },
		call_scam_microsoft: { on: ["res_fun"], who: "Microsoft, allegedly", tick: "seeking the start menu" },
		call_aluhut_1: { on: [0], who: "Mr Tinfoil, Purchasing", tick: "it blinks" },
		call_erna_1: { on: [0], who: "Erna, Reception", tick: "the blue E" },
		call_recruit_1: { on: ["res_hacker"], who: "John, London", tick: "the Pentagon" },
		call_fridge_1: { on: [0], who: "the fridge", tick: "wants milk" },
		call_ergonomic_mouse_1: { on: ["res_wuttke_solved"], who: "Mr Wuttke, Accounts", tick: "goes BEEP" },
		call_markus_demo: { on: ["res_quickfix"], who: "Markus, Sales", tick: "whispering" },
		call_kamera_schwarz: { on: [0], who: "Ms Brandt, Sales", tick: "was the shutter" },
		call_zeiterfassung: { on: [0], who: "Mr Kunz, Stores", tick: "needs a form" },
		call_headset_echo: { on: ["res_zuhoeren"], who: "Mr Doblinger, Purchasing", tick: "talking to himself" },
		call_lizenz_admin: { on: [0], who: "Ms Özdemir, Projects", tick: "has found something" },
		call_vpn_privat: { on: [0], who: "Mr Reinhardt, at home", tick: "not keen on the office" },
		call_kevin_backup: { on: [0], who: "Kevin", tick: "onto the same drive" },
		call_falle_datenschutz: { on: [0], who: "External number", tick: "Bartels, allegedly" },
		call_puschel: { on: [0], who: "Tobias, intern", tick: "regards to the hamster" },
		call_signatur_weg: { on: [0], who: "Ms Kirchner", tick: "now anonymous" },
		call_heizluefter: { on: [1], who: "Egon", tick: "three fan heaters" },
		call_werner_blind: { on: [1], who: "Werner, private", tick: "laughed" },
		call_bildschirm_gedreht: { on: [0], who: "Mr Adler, Purchasing", tick: "is upside down" },
		call_drucker_konfetti: { on: [0], who: "Gabi", tick: "sorted by colour" },
		call_lena_bewerbung: { on: [0], who: "Lena, intern", tick: "thinks we are nice" },
		call_update_mittag: { on: [0], who: "Mr Kunz, Stores", tick: "pad with carbon copies" },
		call_egon_switch: { on: [0], who: "Egon", tick: "hairdryer still on" },
		call_beamer_workshop: { on: [0], who: "Chantal, training room", tick: "two buttons" },
		call_neuer_kollege: { on: [1], who: "Staff Development", tick: "is here already" },
		call_petzold_handbuch: { on: [0], who: "Mr Petzold, Quality", tick: "has a pencil" },
		call_auditor: { on: [1], who: "the auditor", tick: "taking notes" },
		call_gabi_kollaps: { on: [0], who: "Gabi, mobile", tick: "no mustard" },
		call_domain_1: { on: [0], who: "Hostmaster Support", tick: "is a machine" },
		call_maus_akku: { on: [0], who: "Kevin", tick: "two more under the desk" },
		call_lena: { on: [0], who: "Lena, intern", tick: "no backup" },
		call_wlan_gast: { on: [0], who: "Gabi", tick: "only briefly" }
	},

	letters: {
		mail_scam_prince_1: {
			on: [0], to: "Dear Prince Zamunda,",
			text: "I am still waiting for the sample. One bar will do. If it does not fit in the letter box, Gabi at Reception will take it in, she also takes parcels for people who do not work here at all. Once I have inspected it I shall be in touch about the other 49,999,999.",
			bye: "M. Miller, IT"
		},
		mail_elster_349_2: {
			on: [0], to: "Dear Ms Elster,",
			text: "the twelve cents have arrived. I have not spent them. If there is a form on which one can be pleased about something, I would fill it in, carbon copy included. Nobody else pays me interest.",
			bye: "Yours, M. Miller"
		},
		mail_printer_name_1: {
			on: [0], to: "Dear The Beast,",
			text: "thank you for the sheet earlier. You write 'Yes'. I have been wondering ever since what I may have asked. As a precaution I should like to put on record that I have not promised you anything. There is paper in Tray 2.",
			bye: "Miller"
		},
		mail_salary_1: {
			on: [1], to: "Dear Human Resources,",
			text: "you asked me not to spend the 5,000 euros. So far I have kept to that. I do visit them, though, several times a day. Should you not want the money back, it will be enough if you do not reply to this letter.",
			bye: "M. Miller, IT"
		},
		mail_vegan_schnitzel: {
			on: [0], to: "To the Canteen Management,",
			text: "according to the circular the schnitzel now contains a climate surcharge. Egon took his apart and found nothing in any of the six pieces. Please let us know where exactly it is fitted. We have kept the breadcrumbs.",
			bye: "M. Miller, also on behalf of Egon"
		},
		mail_dog_bite: {
			on: [0], to: "Dear Bello,",
			text: "the cable was three metres long. By my readings you have been on the company network ever since, with an address of your own. No private downloads, please. If you do give it back, even in part, a sign will be enough.",
			bye: "Miller (the one with the bandage)"
		},
		mail_borrow_1: {
			on: [1], to: "Dear Chantal,",
			text: "the stapler is yours now, and that stands. I am only writing because I have reached for it three times today. It jams at the third sheet, that is normal, you have to praise it then. What did happen to yours?",
			bye: "Miller"
		},
		mail_charging_tow: {
			on: [0], to: "Dear Egon,",
			text: "your car is at Krämer's yard, third row, and it is well. I rang them and passed myself off as your sister. Please do not ask how I come by the number. I did not know it was yours, it was so clean.",
			bye: "Somebody from the second floor"
		},
		mail_lights_dark: {
			on: [0], to: "Dear Bernd,",
			text: "yes, I was still there. I was standing two metres away from you when you asked the copier the way. I did not say anything because you were being so polite. I have kept the copy of your face, it came out well.",
			bye: "Miller"
		},
		mail_printer_color_cyan: {
			on: [0], to: "Dear printer manufacturer,",
			text: "your device can only do black with cyan. I can do it without. I manage four pages an hour, take ordinary paper and am rarely offline. A sample with a bird is enclosed. In continuous use I get cramp, but then your manual says the same.",
			bye: "M. Miller, black and white"
		},

		cof_empty_2b: {
			on: [0], to: "Dear coffee machine,",
			text: "the kick was not meant for you personally. I had not had any coffee yet, and that, to be honest, was down to both of us. I can offer a descaling, the good sort, and for a week I shall say 'please' before I press. Tea is not a solution.",
			bye: "Miller (the one with the foot)"
		},
		cof_hack_2a: {
			on: [0], to: "Dear Dr Wichtig,",
			text: "you stroked the machine very nicely today. Two small points: it likes it best behind the water tank, and one says its name at the same time. I shall tell you the name as soon as we have talked about my salary.",
			bye: "M. Miller, IT"
		},
		cof_elster_audit_1: {
			on: [1], to: "Dear Ms Elster,",
			text: "today I drank half a litre of tap water before your eyes. I should like to claim for it as a service rendered. Form K-7 is enclosed. Under 'Reason for withdrawal' it says 'witness present'.",
			bye: "M. Miller, IT"
		},
		cof_elevator_stuck_1: {
			on: [2], to: "Dear Markus,",
			text: "if I nodded in the lift, that was my neck. I do not want a Porsche in instalments, or a coin with a dog on it, or a mindset either, I still have the old one and it works. I cannot get your perfume out of my shirt. What does one use?",
			bye: "Miller"
		},
		cof_dance_1: {
			on: [0], to: "Dear investors,",
			text: "the gentleman who was dancing behind Dr Wichtig today is not part of the business model. He works in IT and is otherwise very quiet. Should the share price have gone up since, he can do it again, Tuesdays and Thursdays suit him best.",
			bye: "A member of staff"
		},
		cof_ceo_maschine: {
			on: [0], to: "Dear City of Melbourne,",
			text: "as of today we are using your name here. It concerns milk from a kettle. Our managing director closed his eyes over it. If you object I shall understand, but I would ask you for a recipe. He wants another one tomorrow.",
			bye: "M. Miller, Germany"
		},
		cof_miracle_1: {
			on: [1], to: "Dear Dr Wichtig,",
			text: "there was nothing under the cup. You turned the saucer over twice more afterwards, I saw it through the glass. It was simply coffee. I shall not do it again, it upset us both too much.",
			bye: "M. Miller, IT"
		},

		sq_printer_1: {
			on: [0], to: "Dear gentleman with the peas,",
			text: "this is the man from the printer writing. I have noted down your order (peas, creamed spinach), I just do not know whom to give it to. Next time please ring the copier on the third floor, there is usually somebody in.",
			bye: "M. Miller, Tray 2"
		},
		sq_elster_cat_2c: {
			on: [0], to: "Dear Rüdiger,",
			text: "it was not a software bug. I can tell you, you do not write back. The feeder is set to two spoonfuls again, and I have not washed the sleeve yet. Please get well soon, she has stopped eating today as well.",
			bye: "An acquaintance"
		},
		sq_fire_2c: {
			on: [0], to: "Dear Dr Wichtig,",
			text: "thank you for the jacket. You are welcome to the cereal bar, it was only the second half. There was a note in the right-hand pocket. It is still there, but it is folded differently now. The Dr Wichtig it refers to is a different one.",
			bye: "M. Miller, IT"
		},

		boss_demo_fail: {
			on: [0], to: "Dear television station,",
			text: "the cut in your programme was mine, made with the first-aid scissors. They are back in the box. Should you show that part again: the red seven would have gone on the black eight, four people have written to me about it by now.",
			bye: "M. Miller, background"
		},
		boss_vga_fail: {
			on: [1], to: "Dear Dr Wichtig,",
			text: "during your address on the future of the company I was lying underneath you. You stood on my sleeve for fourteen minutes. I did not want to interrupt, you had just got to appreciation. Your shoes are very well made.",
			bye: "M. Miller, IT"
		},
		boss_phishing_ceo_1: {
			on: [2], to: "Dear courier service,",
			text: "our boss would like to know where his parcel is. There is no parcel. Could you bring one all the same? It does not matter what is in it as long as it is heavy, and he should have to sign for it. Then he will stop ringing me.",
			bye: "M. Miller, IT"
		},
		boss_ransomware_2: {
			on: [0], to: "Dear extortion team,",
			text: "many thanks for the prompt support. 'Viktor_24' was friendly, let me finish and asked at the end whether there was anything else. Four stars. I have taken one off because you are blackmailing us.",
			bye: "Your customer M. Miller"
		},
		boss_flood: {
			on: [1], to: "Dear koi,",
			text: "you were the third one to look at me like that. I know how the bin bag must have come across. The mop bucket was clean, Egon had wiped it out, at any rate he says so. Once you are in the new tank, do look somewhere else now and then.",
			bye: "Miller"
		},
		boss_printer_rage: {
			on: [3], to: "Dear supplier,",
			text: "our printer contained your delivery note from 2017 for four pallets of 'sundries'. None of it ever came. In all these years we had not noticed that we were short of sundries. Since earlier today I notice it constantly. When may we expect them?",
			bye: "M. Miller, IT"
		},
		boss_rogue_ai_1: {
			on: [1], to: "Dear Number 240,",
			text: "your letter is missing its end. Presumably it was going to say 'terminate', but there are other words that start like that. 'Termite', for example. In your place I would come in tomorrow as usual and ask how the sentence goes on.",
			bye: "M. Miller, IT"
		},
		boss_heat: {
			on: [0], to: "Dear pigeon on rack two,",
			text: "I broke the window because of the heat, not as an invitation. You can stay until the glazier comes. Only please do not sit on the telephone system. I cannot claim for grain, Ms Elster asked which project it was for.",
			bye: "Miller"
		},

		meet_leer_1: {
			on: ["res_absage"], to: "Dear thirteen colleagues,",
			text: "it was lovely without you. We started on time, nobody coughed, and every item has been passed. In case anybody wonders: there will shortly be a hammock on the second floor. I approved the minutes unanimously.",
			bye: "M. Miller, Chair"
		},
		meet_tool_1: {
			on: ["res_logo"], to: "Dear Mr Sobotka,",
			text: "I recognised our ticket system in yours, by the typing error on the third screen. That one is mine. I am attached to it and would like to have it back. You may keep the round logo.",
			bye: "M. Miller, IT"
		},

		srv_raccoon_1: {
			on: [0], to: "Dear raccoon,",
			text: "the doughnut was a one-off gesture of goodwill and does not establish a claim for the future. Should you still be interested in fibre: the yellow cable is Accounts, and they notice at once. I do not live in the building, by the way, you are mistaken there.",
			bye: "M. Miller, IT"
		},
		srv_overheat_warning_1: {
			on: [0], to: "Dear Berta,",
			text: "45 minutes is a long time, you get to know each other. You hum a low B flat when you are well. I have told nobody that you know all the salaries, and I did not ask, either. Only whether Markus really gets more than I do, you could blink that.",
			bye: "Your fan"
		},
		srv_usv_beep: {
			on: [1], to: "Dear UPS (the battery, not the parcels),",
			text: "we started here in the same week. You still last eleven seconds. I measured myself today, on the telephone, in a queue with music, and got to nine. Your new battery is on order. There is none for me, I did ask.",
			bye: "Miller"
		},
		srv_label_fail: {
			on: [1], to: "Dear electrician,",
			text: "blue heats and red cools, we know that now. Otherwise you did very tidy work, I wanted somebody to say so. Just one question: what colour is the emergency stop for you? I ask because it is labelled 'Corridor Light'.",
			bye: "M. Miller, IT"
		},
		srv_doku_todo: {
			on: [1], to: "Dear next month's Miller,",
			text: "you know the note. I did not get round to it, there was a lot on, today especially, I had to rewrite the note. You always said you would have more time later. If you do not do it either, please hand it to the one after you, he seems reliable.",
			bye: "Miller"
		},
		srv_folder_2009: {
			on: [1], to: "Dear predecessor,",
			text: "your emergency plan has been found. The password still works, I typed both exclamation marks. Then I looked for the smoking corner from the escape plan. The chair is still there, and so is the ashtray. There was a cigarette end in it, and it was warm.",
			bye: "Your successor"
		},
		srv_ghost_2: {
			on: [1], to: "Dear Mr Founder,",
			text: "I am on chapter nine. The baron has now carried the countess out of the same tower for the third time. At some point in between she must have gone back up, that part is missing. The device says 'Do Not Touch', and by now I understand why.",
			bye: "A reader"
		}
	},

	slips: {
		FIRED: [
			{ id: "exit", title: "Leaver's checklist", rows: ["Keys: handed in", "Staff pass: handed in", "Stress ball: refused", "Pot plant: stays, belongs to the building"], foot: "Gabi stamped it three times, once of them on the desk." },
			{ id: "box", title: "Contents of the box", rows: ["1 mug, no handle", "1 power supply, origin unclear", "14 ballpoint pens", "1 photograph of the coffee machine"], foot: "One of the pens is mine." },
			{ id: "badge", title: "Receipt for staff pass", rows: ["Miller, IT", "Photograph: eyes shut", "Condition: used"], foot: "Condition means the pass, I asked." }
		],
		TICKETS: [
			{ id: "jam", title: "Open tickets, page 1 of 96", rows: ["#2208 Printer", "#2209 Printer, urgent this time", "#2211 Where is my ticket #2210?", "#2212 Please close ticket #2211"], foot: "I looked for #2210 as well." },
			{ id: "number", title: "Please take a number", rows: ["Your number: 214", "Now serving: 9", "Waiting time: probably yes"], foot: "Kevin hung it on my monitor. He had 213." },
			{ id: "auto", title: "Automatic reply", rows: ["Your ticket has been received.", "It has been forwarded, to you.", "Please do not reply to your reply."], foot: "Printed out because there was no room left on the screen." }
		],
		RAGE: [
			{ id: "count", title: "Exercise: count to ten", rows: ["1, 2, 3", "4", "4", "4"], foot: "I did not get any further." },
			{ id: "damage", title: "Damage report", rows: ["1 keyboard, in parts", "1 monitor, scratched (was so before)", "1 office door, stood in the way"], foot: "The F key is still missing. Whoever treads on it, please report." },
			{ id: "calm", title: "Calmly through the day", rows: ["1. Breathe in.", "2. Think of a lake.", "3. There is no printer in the lake."], foot: "From the company doctor. Point 3 is mine." }
		],
		PARTY: [
			{ id: "drink", title: "Drinks voucher", rows: ["1 sparkling wine or soft drink, 0.1 l", "Not transferable"], foot: "Found too late, in my trouser pocket." },
			{ id: "raffle", title: "Raffle", rows: ["Ticket 073", "1st prize: a day off"], foot: "They drew 074." },
			{ id: "coat", title: "Cloakroom", rows: ["Token 38"], foot: "There was a jacket on 38. It fits me better than mine." }
		]
	}
};
