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
		{ a: "Bildschirmzeit", s: "Deine Bildschirmzeit ist um 12 % gesunken. Du hast das Ladekabel vergessen." },
		{ a: "Kalender", s: "Erinnerung: Erinnerungen ausmisten. Überfällig seit 212 Tagen." },
		{ a: "Fitness", s: "Zeit aufzustehen. Das stand gestern auch schon hier." },
		{ a: "Akku", s: "Noch 20 %. Das Ladegerät liegt zu Hause auf dem Sofa." },
		{ a: "Fotos", s: "Heute vor drei Jahren hast du 14 Bilder von einem Typenschild gemacht." },
		{ a: "Sprachkurs", s: "Dein Spanischkurs hat sich abgemeldet. Adiós." },
		{ a: "Bank", s: "Dein Gehalt war kurz da." },
		{ a: "Karten", s: "In vier Wochen 20-mal besucht: Arbeit. Bewertung abgeben?" },
		{ a: "Einkaufsliste", s: "Mama hat 'Obst' hinzugefügt." },
		{ a: "Podcast", s: "Neue Folge: 'Abschalten lernen', 3 Std. 40 Min." },
		{ a: "Meditation", s: "Atme ein. Atme aus. Dein Probeabo endet in zwei Tagen." },
		{ a: "System", s: "Update bereit. Neu: ein anderes Blau." },
		{ a: "Kontakte", s: "'Drucker 3. OG' wurde zur Gruppe 'Familie' hinzugefügt." },
		{ a: "Sprachmemos", s: "Aufnahme von 06:12 Uhr. Zu hören ist nur ein Lüfter." },
		{ a: "Paketdienst", s: "Bei einem Nachbarn abgegeben. Viel Erfolg." },
		{ a: "Paketdienst", s: "Ihr Paket ist unterwegs. Wie gestern." },
		{ a: "Zahnarzt", s: "Ihr Termin war vor zwei Jahren. Wir warten noch." },
		{ a: "Nachbarschaft", s: "Wem gehört der Kater im Treppenhaus? Er hat jetzt einen Schlüssel." },
		{ a: "Wecker", s: "Für morgen sind 9 Wecker gestellt. Der letzte heißt 'JETZT'." },
		{ a: "Taschenlampe", s: "Eingeschaltet seit gestern, 23:40 Uhr." },
		{ a: "Speicher", s: "Fast voll. Größter Posten: Fotos von Kabeln." },
		{ a: "Papa", s: "Video, 11 Minuten. Betreff: Ventil." },
		{ a: "Tante Gerda", s: "Du machst doch was mit Computern." },
		{ a: "Kleinanzeigen", s: "Ist der Röhrenmonitor noch da? Tausche gegen Kanu." },
		{ a: "Musik", s: "Dein Jahr in Musik, Platz 1 bis 3: Warteschleife." },
		{ a: "Hausverwaltung", s: "Treppenhausordnung, 14. Fassung. Bitte bestätigen." },
		{ a: "Stromanbieter", s: "Ihr Verbrauch ist auffällig niedrig. Wohnen Sie noch dort?" },
		{ a: "Fahrrad", s: "Andere in deiner Nähe sind heute schon 40 km gefahren. Nur so." },
		{ a: "Bücherei", s: "'Endlich pünktlich' ist 412 Tage überfällig." },
		{ a: "Notizen", s: "Unbenannt, 03:14 Uhr: 'Es ist doch der Switch'." },
		{ a: "Pflanzen", s: "Deine Zimmerpflanze braucht Wasser. Sie hat es selbst gemeldet." },
		{ a: "Karriere", s: "Dein Profil wurde dreimal angesehen. Zweimal warst du das." },
		{ a: "Standort", s: "14 Apps fragen, wo du bist. Es hat sich nichts geändert." },
		{ a: "Sicherheit", s: "Wie hieß dein erstes Haustier? Deine Antwort war falsch." },
		{ a: "Tarif", s: "Du hast 3 % deines Datenvolumens genutzt. Geh mal raus." },
		{ a: "Lieferdienst", s: "Dein Stammlokal vermisst dich. Es sind 19 Stunden." },
		{ a: "Geburtstage", s: "Heute hat jemand aus der Firma Geburtstag. Der Kuchen ist schon weg." },
		{ a: "Schlaf", s: "Letzte Nacht: 5 Std. 10 Min. Davon Server: 40 Min." },
		{ a: "Rezepte", s: "Deine Suche nach 'Nudeln ohne alles' ergab 1 Treffer." },
		{ a: "Saugroboter", s: "Ich stecke unter dem Sofa fest. Seit vorgestern." },
		{ a: "Türklingel", s: "Bewegung erkannt. Das waren Sie, heute früh." },
		{ a: "Waschmaschine", s: "Programm beendet. Gestern." },
	],
	night: {
		tickets: [
			"Drei Tickets nimmst du mit ins Bett.",
			"Drei Tickets sind noch offen. Deine Privatnummer haben sie noch nicht.",
			"Auf dem Heimweg zählst du Laternen und kommst immer auf drei Tickets.",
			"Drei Tickets bleiben liegen. Eins davon hat sich schon nach morgen erkundigt.",
			"Beim Zähneputzen fallen dir drei Absender ein. Es sind die von den offenen Tickets.",
		],
		clean: [
			"Keine offenen Tickets. Das gab es lange nicht.",
			"Die Ticketliste ist leer. Du lädst sie neu, und sie bleibt leer.",
			"Null Tickets. Du traust der Anzeige nicht und gehst trotzdem.",
			"Alles abgearbeitet. Morgen fällt das jemandem auf und wird ein Ticket.",
			"Kein Ticket offen. Du machst ein Foto davon.",
		],
		aggro: [
			"Der Puls ist immer noch oben.",
			"Du hupst an der Ampel. Du bist zu Fuß.",
			"Zu Hause schließt du die Tür leise. Beim zweiten Versuch.",
			"Unter der Dusche streitest du mit dem Drucker weiter und gewinnst.",
			"Im Supermarkt fragt jemand, ob du dort arbeitest. Du gehst ohne Butter.",
		],
		radar: [
			"Der Chef hat sich deinen Namen notiert.",
			"Dein Name steht für morgen in einem Kalender, der nicht deiner ist.",
			"Das Handy brummt. Es ist nur der Akku, aber du stehst schon stramm.",
			"Der Chef hat dir einen schönen Feierabend gewünscht. Mit vollem Namen.",
			"Der Wagen vom Chef grüßt dich mit der Lichthupe. Es sitzt niemand drin.",
		],
		lazy: [
			"Du hast heute wenig bewegt und viel überstanden.",
			"Dein Stuhl ist heute weiter gekommen als du.",
			"Müde bist du nicht. Das wäre auch schwer zu erklären.",
			"Du warst den ganzen Tag da. Das lässt sich belegen, mehr nicht.",
			"Jemand fragt, was du heute gemacht hast. Du holst weit aus und bist schnell fertig.",
		],
		plain: [
			"16:30 Uhr.",
			"16:30 Uhr. Der Bildschirm geht aus, der Lüfter braucht noch einen Moment.",
			"Nichts Besonderes heute, davon aber reichlich.",
			"Du sagst Tschüss in ein leeres Büro. Jemand antwortet.",
			"Deine Jacke hängt, wo sie immer hängt. Du siehst trotzdem jeden Abend nach.",
		],
	}
};
