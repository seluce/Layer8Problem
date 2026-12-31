// i18n-status: translated
//
// 93 text fields, 85 translated. Eight are deliberately identical, and every
// one of them is a `title` the German source already writes in English:
//
//   MacGyver · Mr. Robot · Ninja · Inbox Zero · Metal Queen · Keymaster ·
//   The Closer · Wolf of Wall Street
//
// "Mr. Robot" and "Wolf of Wall Street" are a programme and a film title and
// travel as names (GLOSSAR §3) - "Mr." keeps its full stop for that reason,
// against the British rule that governs the prose. Only "Wolf of Wall Street"
// reaches lint-parity's four-word floor, so the pool reports 1 there, not 0.
// Every `desc`, `hint` and `toast` is translated.
//
// Two decisions taken from the contract rather than made here:
//
//   "Faulpelz" -> Sloth, and NOT Laziness. GLOSSAR §3a splits these on
//   purpose: the status value is Laziness everywhere (fl measures unwillingness
//   to work, not acedia), but the achievement carries a sloth in its name, the
//   badge shows a sloth, and English is the one language where the pun lands
//   in a single word. So the wordplay moves from the value to the achievement.
//   The `desc` beside it still says "80% Laziness", because that is the bar.
//
//   "Streber" -> Swot, British, and already the word Kevin uses for Miller in
//   data_coffee.js.
//
// ach_cat_whisperer is one of the ten address places listed for this block:
// "Frau Elster" is prose here, not a card heading, so it becomes Ms Elster in
// both desc and toast (GLOSSAR §3c, the title-against-prose rule). Likewise
// ach_week's hint says Müller and therefore Miller (§3.2).

export const achievements = [

	// WEEK MODE (v5.0) - earned through engine_week.recordWeekResult()
	{ id: "ach_week", icon: "🗓️", img: "assets/img/achievements/ach_week.svg", title: "Weekended", desc: "Monday to Friday survived in one piece. This time the weekend is earned.", hint: "Hold out until Miller goes into a weekend with nothing left owing." },
	{ id: "ach_week_iron", icon: "🧊", img: "assets/img/achievements/ach_week_iron.svg", title: "Cast Iron", desc: "Five days without a valve and without a written warning. HR is unsettled.", hint: "Get through the long haul without once letting off steam or being asked in for a word." },
	{ id: "ach_week_clean", icon: "🧹", img: "assets/img/achievements/ach_week_clean.svg", title: "Clean Friday", desc: "Friday evening, queue empty. For the first time Monday starts at zero.", hint: "Leave the office on the last day with nothing whatsoever left open." },

	// EXTREME PLAYSTYLE
	{ id: "ach_ascetic", icon: "🧘", img: "assets/img/achievements/ach_ascetic.svg", title: "The Ascetic", desc: "16:00 and not a drop of coffee. You consist of pure willpower.", hint: "Get through almost the whole day without touching the 'black gold'." },
	{ id: "ach_coffee", icon: "🫀", img: "assets/img/achievements/ach_coffee.svg", title: "Palpitations", desc: "8 cups drunk. You can hear colours and stop time.", hint: "Drink a medically inadvisable quantity of coffee in one day." },
	{ id: "ach_ignore", icon: "👻", img: "assets/img/achievements/ach_ignore.svg", title: "Ghosting Pro", desc: "5 mails ignored. Your Del key is glowing.", hint: "Leave your inbox well alone and ignore requests on principle." },
	{ id: "ach_hoarder", icon: "🛒", img: "assets/img/achievements/ach_hoarder.svg", title: "Loot Goblin", desc: "5 items in the inventory. Your backpack is bursting.", hint: "Collect everything that is not nailed down, until nothing more will fit.", toast: "Your backpack is bursting. Do you really still need that stale doughnut?" },

	// STATS
	{ id: "ach_lazy", icon: "🦥", img: "assets/img/achievements/ach_lazy.svg", title: "Sloth", desc: "80% Laziness. You have raised doing nothing to an art form.", hint: "Avoid work for so long that your productivity approaches zero." },
	{ id: "ach_rage", icon: "🤬", img: "assets/img/achievements/ach_rage.svg", title: "Pulse 180", desc: "One more stupid phone call and it goes off. (95% Aggro)", hint: "Let yourself be provoked until you are on the very edge of losing it." },

	// ITEMS & SKILLS
	{ id: "ach_macgyver", icon: "🛠️", img: "assets/img/achievements/ach_macgyver.svg", title: "MacGyver", desc: "Tape, cable, screwdriver and manual. You do not need IT, you need chewing gum.", hint: "Collect the complete tool set for technical emergencies." },
	{ id: "ach_rich", icon: "💸", img: "assets/img/achievements/ach_rich.svg", title: "The Millionaire", desc: "You trusted the Prince. Your notice is in the post!", hint: "Ignore common sense and the spam filter." },
	{ id: "ach_hacker", icon: "💻", img: "assets/img/achievements/ach_hacker.svg", title: "Mr. Robot", desc: "Root privileges obtained. The network is yours now.", hint: "Find a way to help yourself to illegal admin rights." },

	// END GAME / TIME-DEPENDENT
	{ id: "ach_ninja", icon: "🥷", img: "assets/img/achievements/ach_ninja.svg", title: "Ninja", desc: "Almost invisible to the boss (unnoticed until 14:00).", hint: "Stay completely under the radar until early afternoon.", toast: "Almost invisible to the boss." },
	{ id: "ach_zen", icon: "🕊️", img: "assets/img/achievements/ach_zen.svg", title: "Zen Master", desc: "15:00 and calm itself (0 Aggro). Are you even awake?", hint: "Reach the afternoon in a state of absolute inner peace.", toast: "15:00 and calm itself. Are you even awake?" },
	{ id: "ach_workaholic", icon: "👔", img: "assets/img/achievements/ach_workaholic.svg", title: "Swot", desc: "Almost no Laziness by 16:00. You are making the rest of us look bad!", hint: "Work hard and keep your Laziness extremely low until just before clocking off.", toast: "You actually worked? You are making the rest of us look bad!" },
	{ id: "ach_risk", icon: "🎢", img: "assets/img/achievements/ach_risk.svg", title: "High-Wire Act", desc: "Clocking off with 9 tickets open. That was uncomfortably close.", hint: "Finish the day at the absolute limit of the tickets you are allowed to leave open." },
	{ id: "ach_clean", icon: "✨", img: "assets/img/achievements/ach_clean.svg", title: "Inbox Zero", desc: "Every ticket done? The system thinks it is a bug.", hint: "Work through them! The ticket counter has to be empty." },
	{ id: "ach_survivor", icon: "🌋", img: "assets/img/achievements/ach_survivor.svg", title: "Dancing on the Volcano", desc: "Maximum stress (90/90) just before clocking off. You need a holiday.", hint: "End the day with maximum stress and maximum fury at the same time.", toast: "Maximum stress just before clocking off. You need a holiday." },

	// STORY ACHIEVEMENTS
	{ id: "ach_mentor", icon: "👨‍👦", img: "assets/img/achievements/ach_mentor.svg", title: "The Mentor", desc: "You and Kevin: from chaos apprentice to a real admin.", hint: "Help the apprentice out of a tight spot in IT.", toast: "You saved Kevin. He will never forget it (sadly)." },
	{ id: "ach_ally", icon: "🤝", img: "assets/img/achievements/ach_ally.svg", title: "Marketing Alliance", desc: "You and Chantal: a deadly team. The budget is yours.", hint: "Strike a pact with the marketing department.", toast: "You and Chantal: a deadly team." },
	{ id: "ach_rockstar", icon: "🤘", img: "assets/img/achievements/ach_rockstar.svg", title: "Metal Queen", desc: "You and Gabi: loud, fast and against the rest of the world.", hint: "Save Reception from a nervous collapse.", toast: "Loud, fast and loyal." },
	{ id: "ach_keymaster", icon: "🚪", img: "assets/img/achievements/ach_keymaster.svg", title: "Keymaster", desc: "You and Egon: a quiet alliance. Every door stands open to you.", hint: "Win the caretaker's trust.", toast: "Egon trusts you blindly." },
	{ id: "ach_closer", icon: "💼", img: "assets/img/achievements/ach_closer.svg", title: "The Closer", desc: "You and Markus: money never sleeps. The two of you saved the deal.", hint: "Help the sales team close when it counts.", toast: "Markus and you: a profitable team." },
	{ id: "ach_cat_whisperer", icon: "🐈", img: "assets/img/achievements/ach_cat_whisperer.svg", title: "Cat Whisperer", desc: "You and Ms Elster: friends for life (and for Rüdiger).", hint: "Solve the cat problem in Accounts.", toast: "Rüdiger likes you. So does Ms Elster." },
	{ id: "ach_lore", icon: "🕯️", img: "assets/img/achievements/ach_lore.svg", title: "The Historian", desc: "You have read the chronicle. Now you know why we worship floppy disks.", hint: "Find and read the secret history of the company.", toast: "You know the truth now. Some doors are better left shut." },
	{ id: "ach_wolf", icon: "📈", img: "assets/img/achievements/ach_wolf.svg", title: "Wolf of Wall Street", desc: "You have beaten the boss. The contract is yours.", hint: "Win the hard negotiation against the final boss." },

	// THE HOUSE (8.0) - earned through engine_stage.stagePoked(), while looking around in the pixel look
	{ id: "ach_department", icon: "👆", img: "assets/img/achievements/ach_department.svg", title: "Not My Department", desc: "Touched something on every floor that is none of your business. From the basement to the roof.", hint: "Look around the house and touch something that isn't yours, on every floor.", toast: "Egon will wipe off the fingerprints tomorrow." },

	// THE COLLEAGUES (8.1) - earned through engine_favours: beginFavour() and recordDayResult()
	{ id: "ach_favours", icon: "💊", img: "assets/img/achievements/ach_favours.svg", title: "Friends in Low Places", desc: "All seven have done you a favour at some point. Three of them are not on any file.", hint: "Let every one of your colleagues help you out once.", toast: "Ms Elster has set up a form for it." },
	{ id: "ach_trio", icon: "🫂", img: "assets/img/achievements/ach_trio.svg", title: "Three's a Meeting", desc: "Two colleagues turned up at the same time to help you. The rest of the building took it for a strike.", hint: "Call in a favour that somebody else comes along for.", toast: "The works council would like to know who approved this." },
	{ id: "ach_hated", icon: "🎯", img: "assets/img/achievements/ach_hated.svg", title: "Persona Non Grata", desc: "Closing time, and not one of the seven can stand you. Somebody held the lift for you anyway. They didn't know you.", hint: "Get through a day on which all seven of them dislike you.", toast: "There's a photo of you in the kitchen. With darts in it." },

	// THE PORTAL AND THE THEME WEEKS (8.3) - earned through engine_themes.themeSettled() and engine_portal.noteHrRecord()
	{ id: "ach_themes", icon: "🗂️", img: "assets/img/achievements/ach_themes.svg", title: "Theme Park", desc: "Distinguished visitors, the audit, the move and the week of savings, each of them as far as Friday. For the fifth theme you would like to be on holiday.", hint: "See each of the four theme weeks through to its Friday.", toast: "Four folders, four stickers. The company is already looking for a fifth theme." },
	{ id: "ach_files", icon: "🪨", img: "assets/img/achievements/ach_files.svg", title: "For the Record", desc: "All four personnel files read. The stone has the best appraisal.", hint: "Four files lie behind the login of the HR department. One password will do for all of them, the user names are scattered about the house.", toast: "The fact that you have read this is now in a file as well." },

	// GALA PARTY
	{ id: "ach_party", once: true, icon: "🎉", img: "assets/img/achievements/ach_party.svg", title: "Synergy Veteran", desc: "You survived the legendary company party and passed into history.", hint: "Win over everyone in the house - and find out what the company is not saying." }

];
