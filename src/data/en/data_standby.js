/**
 * What stands there while he does nothing (8.3): the notices on the phone's lock
 * screen, and the line under the headline of a night in the week.
 *
 * All of it is read and never read aloud. The rules are in engine/lockscreen.js
 * and engine_week.nightLead(): which one stands there follows from where the
 * career is in its orders (engine/turn.js), so a new entry goes on the end of its
 * list and none comes off.
 *
 *   phone    { a: the app, s: what it says }. Nothing about the weather, a
 *            weekday or a colleague: the texts of the day know those better. And
 *            nothing of tickets or calls: a notice is a joke and never a hint at
 *            what to do next.
 *   night    five lines for each thing a day can end on; how many nights are left
 *            is said behind it. `tickets` is said of three open ones and no other
 *            number.
 */
export const standby = {
	phone: [
		{ a: "Screen time", s: "Your screen time is down 12%. You forgot the charger." },
		{ a: "Calendar", s: "Reminder: clear out reminders. Overdue by 212 days." },
		{ a: "Fitness", s: "Time to stand up. It said so here yesterday, too." },
		{ a: "Battery", s: "20% left. The charger is at home on the sofa." },
		{ a: "Photos", s: "Three years ago today you took 14 pictures of a rating plate." },
		{ a: "Language course", s: "Your Spanish course has signed off. Adiós." },
		{ a: "Bank", s: "Your salary was here briefly." },
		{ a: "Maps", s: "Visited 20 times in four weeks: work. Leave a review?" },
		{ a: "Shopping list", s: "Mum added 'fruit'." },
		{ a: "Podcast", s: "New episode: 'Learning to switch off', 3 hrs 40 min." },
		{ a: "Meditation", s: "Breathe in. Breathe out. Your free trial ends in two days." },
		{ a: "System", s: "Update ready. New: a different blue." },
		{ a: "Contacts", s: "'Printer, 3rd floor' has been added to the group 'Family'." },
		{ a: "Voice memos", s: "Recording from 06:12. All you can hear is a fan." },
		{ a: "Parcel service", s: "Left with a neighbour. Good luck." },
		{ a: "Parcel service", s: "Your parcel is on its way. Like yesterday." },
		{ a: "Dentist", s: "Your appointment was two years ago. We are still waiting." },
		{ a: "Neighbours", s: "Whose is the tomcat on the stairs? He has a key now." },
		{ a: "Alarm", s: "9 alarms set for tomorrow. The last one is called 'NOW'." },
		{ a: "Torch", s: "On since yesterday, 23:40." },
		{ a: "Storage", s: "Nearly full. Largest item: photos of cables." },
		{ a: "Dad", s: "Video, 11 minutes. Subject: valve." },
		{ a: "Aunt Gerda", s: "You do something with computers, don't you." },
		{ a: "Classifieds", s: "Is the old monitor still there? Will swap for a canoe." },
		{ a: "Music", s: "Your year in music, places 1 to 3: hold music." },
		{ a: "Property management", s: "Stairwell rules, 14th version. Please confirm." },
		{ a: "Electricity", s: "Your usage is remarkably low. Do you still live there?" },
		{ a: "Cycling", s: "Others near you have already ridden 40 km today. Just saying." },
		{ a: "Library", s: "'Finally on Time' is 412 days overdue." },
		{ a: "Notes", s: "Untitled, 03:14: 'It is the switch after all'." },
		{ a: "Plants", s: "Your houseplant needs water. It reported this itself." },
		{ a: "Careers", s: "Your profile was viewed three times. Twice it was you." },
		{ a: "Location", s: "14 apps are asking where you are. Nothing has changed." },
		{ a: "Security", s: "What was your first pet called? Your answer was wrong." },
		{ a: "Mobile plan", s: "You have used 3% of your data. Do go out." },
		{ a: "Food delivery", s: "Your regular place misses you. It has been 19 hours." },
		{ a: "Birthdays", s: "Somebody at work has a birthday today. The cake has already gone." },
		{ a: "Sleep", s: "Last night: 5 hrs 10 min. Of which servers: 40 min." },
		{ a: "Recipes", s: "Your search for 'pasta with nothing' returned 1 result." },
		{ a: "Robot vacuum", s: "I am stuck under the sofa. Since the day before yesterday." },
		{ a: "Doorbell", s: "Motion detected. It was you, this morning." },
		{ a: "Washing machine", s: "Programme finished. Yesterday." },
	],
	night: {
		tickets: [
			"You are taking three tickets to bed.",
			"Three tickets are still open. They do not have your private number yet.",
			"On the way home you count lamp posts and keep arriving at three tickets.",
			"Three tickets stay behind. One of them has already asked about tomorrow.",
			"Brushing your teeth, you think of three senders. They are the ones with the open tickets.",
		],
		clean: [
			"No open tickets. That has not happened in a while.",
			"The ticket list is empty. You refresh it, and it stays empty.",
			"Zero tickets. You do not trust the display and leave anyway.",
			"Everything done. Tomorrow somebody will notice and open a ticket about it.",
			"Not one ticket open. You take a picture of it.",
		],
		aggro: [
			"Your pulse is still up.",
			"You honk at the traffic lights. You are on foot.",
			"At home you close the door quietly. At the second attempt.",
			"In the shower you carry on the argument with the printer, and win.",
			"In the supermarket somebody asks whether you work there. You leave without the butter.",
		],
		radar: [
			"The boss has made a note of your name.",
			"Your name is down for tomorrow in a calendar that is not yours.",
			"Your mobile buzzes. It is only the battery, but you are already standing to attention.",
			"The boss wished you a pleasant evening. By your full name.",
			"The boss's car flashes its lights at you. Nobody is sitting in it.",
		],
		lazy: [
			"You moved little today and endured a lot.",
			"Your chair got further today than you did.",
			"You are not tired. That would be hard to explain, too.",
			"You were there all day. That much can be proved, and no more.",
			"Somebody asks what you did today. You start at the very beginning and are soon done.",
		],
		plain: [
			"16:30.",
			"16:30. The screen goes dark, the fan needs another moment.",
			"Nothing special today, but plenty of it.",
			"You say goodbye to an empty office. Somebody answers.",
			"Your jacket hangs where it always hangs. You still check every evening.",
		],
	}
};
