/**
 * The lunch break.
 *
 * Sat in data_special.js as lunchEvents until v4.0.0. With 44 entries it has
 * long been a full event pool like coffee or the server room, and
 * triggerLunch() uses it exactly that way - so it belongs in a file of its own
 * and loads on demand like the others. It is needed at twelve at the earliest;
 * it has no business in the first load.
 */
export const lunch = [
		{
			id: "lunch_canteen",
			title: "MITTAG: KANTINE",
			text: "Es gibt heute 'Jägerschnitzel Surprise'. Die Meute drängelt am Buffet. Was tust du?",
			opts: [
				{ 
					t: "Kopfhörer auf & ab in die Ecke",
					m: 30, l: 5, a: -10, b: 0, 
					r: "Du schirmst dich ab, scrollst durch Memes und ignorierst die Welt. Herrliche Ruhe.",
					d: ["Jägerschnitzel Surprise", "Mittags mit Kopfhörern in der Ecke gegessen, Jägerschnitzel Surprise. Ich habe Bilder von Katzen in Kartons angesehen. Die Überraschung war eine Rosine."] 
				},
				{ 
					t: "Zu den Kollegen setzen", 
					m: 45, l: -5, a: 10, b: -5, 
					r: "Du hörst dir Geschichten über Chantals Katze an. Langweilig, aber man hat dich gesehen. Gut für das 'Team-Gefühl'.",
					d: ["Chantals Katze", "In der Kantine habe ich mich zu den anderen gesetzt. Chantals Katze hat jetzt eine eigene Heizdecke. Ich habe zweimal 'Ach was' gesagt und einmal wirklich gestaunt."] 
				}
			]
		},
		{
			id: "lunch_desk",
			title: "MITTAG: AM PLATZ",
			text: "Du bleibst im Büro, um Menschen zu meiden. Vor dir liegt ein trauriges Pausenbrot, das schon leicht wellig ist.",
			opts: [
				{ 
					t: "Serie im Minifenster gucken",
					rep: { "Dr. Wichtig": -5 },	
					m: 60, l: 20, a: -20, b: 10, 
					r: "Finger auf 'Alt-Tab' bereit. Du schaffst zwei Folgen. Leider spiegelt sich der Film in deiner Brille, als der Chef reinkommt. Ärger!",
					d: ["Spiegelung in der Brille", "Am Platz gegessen und dabei zwei Folgen gesehen, ganz klein in der Ecke. Dr. Wichtig kam herein. Er sah den Film in meiner Brille, spiegelverkehrt."] 
				},
				{ 
					t: "Einhändig weiterarbeiten",
					rep: { "Dr. Wichtig": 2 },	
					m: 30, l: -10, a: 20, b: -10, 
					r: "Multitasking. Du löst Tickets mit rechts, isst mit links. Der Chef nickt anerkennend im Vorbeigehen. Deine Tastatur knirscht jetzt vor Krümeln.",
					d: ["Mit links gegessen", "Mittagspause am Platz: rechts Tickets, links das Brot. Dr. Wichtig hat im Vorbeigehen genickt. Die Taste mit dem K geht jetzt nur noch mit Nachdruck."] 
				}
			]
		},
		{
			id: "lunch_vegan",
			title: "MITTAG: VEGANER TAG",
			text: "Die Kantine serviert heute ausschließlich Tofu-Klumpen in Sauce nach Hausart. An den Tischen wird auffällig leise gegessen, und die Stimmung kippt Richtung aggressiv.",
			opts: [
				{ t: "Zum Döner-Mann rennen", m: 45, l: 5, a: -20, b: 5, r: "Du kommst mit Knoblauchfahne zurück. Du bist glücklich, die Kollegen rümpfen die Nase.", d: ["Knoblauch", "In der Kantine gab es nur Tofu, also war ich beim Döner-Mann. Mit allem. Auf dem Rückweg hatte ich den Aufzug für mich allein."] },
				{ t: "Mitessen und meckern", m: 45, l: 0, a: 15, b: 0, r: "Du setzt dich dazu und schiebst den Tofu von einer Tellerseite auf die andere. Nach dem dritten Bissen wird am Tisch doch geredet, ausschließlich über das Essen. Gemeinsames Meckern verbindet das Team.", d: ["Tofu nach Hausart", "Alle haben Tofu gegessen und keiner hat gesprochen. Beim dritten Bissen fing jemand an, sich zu beschweren, und dann wurde es ein schöner Mittag. Meiner liegt unter dem Salatblatt."] }
			]
		},
		{
			id: "lunch_client_emergency",
			title: "MITTAG: DER CHEF-ALARM",
			text: "Du packst gerade dein Brot aus, da steht der Chef atemlos vor dir. 'Müller! Kunde Schmitz hat totalen Internet-Ausfall! Sie müssen SOFORT hin! Das ist ein Notfall! Das Brot können Sie im Auto essen!'",
			opts: [
				{ 
					t: "Auf die gesetzliche Pause bestehen",
					rep: { "Dr. Wichtig": -10 },	
					m: 30, l: 5, a: -10, b: 15, 
					r: "Du beißt betont langsam in dein Brot und tippst auf die Uhr. Der Chef läuft rot an, schnaubt und rennt wütend selbst los. Dein Essen schmeckt plötzlich nach Sieg.",
					d: ["Gesetzliche Pause", "Dr. Wichtig wollte, dass ich mit dem Brot in der Hand zum Kunden Schmitz fahre. Ich habe hineingebissen und auf die Uhr gezeigt. Er ist dann selbst gefahren, in Hausschuhen, glaube ich."] 
				},
				{ 
					t: "Brot schnappen und losrasen",
					rep: { "Dr. Wichtig": 10 },	
					m: 60, l: -20, a: 25, b: -15, 
					r: "Du würgst dein Brot bei Tempo 180 runter. Beim Kunden war nur der Stecker locker. Du hast Sodbrennen, aber der Chef feiert deinen heldenhaften Einsatz.",
					d: ["Der Stecker bei Schmitz", "Totalausfall beim Kunden Schmitz, Brot bei Tempo 180 gegessen. Der Stecker war locker. Ich habe ihn hineingedrückt, und Herr Schmitz hat mir die Hand geschüttelt, sehr lange."] 
				}
			]
		},
		{
			id: "lunch_pizza",
			title: "MITTAG: PIZZA-DISKUSSION",
			text: "Das Team will Pizza bestellen. Die Diskussion dauert schon 20 Minuten. 'Ananas gehört nicht drauf!' vs 'Ich bin laktoseintolerant!'. Deine Pause verrinnt.",
			opts: [
				{ t: "Aussteigen & Brot essen", m: 30, l: 10, a: -10, b: 0, r: "Du isst dein trockenes Brot, während die anderen noch streiten. Friedlich, aber traurig.", d: ["Ananas oder nicht", "Zwanzig Minuten lang haben sie über Pizza gestritten. Ich habe daneben mein Brot gegessen. Als ich fertig war, waren sie bei der Frage, ob Mais ein Gemüse ist."] },
				{ t: "'SALAMI FÜR ALLE!'", m: 45, l: -5, a: 10, b: 0, r: "Du hast bestellt. Die Veganer hassen dich, aber du bist satt. Das Dauergemecker im Hintergrund nagt trotzdem an den Nerven.", d: ["Salami für alle", "Die Pizzadiskussion mit zwei Wörtern beendet. Es kam Salami, sechsmal. Hinter mir haben die Veganer gemeinsam den Belag gezählt."] }
			]
		},
		{
			id: "lunch_business",
			title: "MITTAG: GESCHÄFTSESSEN",
			text: "Ein schmieriger Vertreter lädt dich zum Lunch ein. Es gibt teures Sushi. Er will dir aber eigentlich nur eine völlig überteuerte Firewall-Lösung andrehen.",
			opts: [
				{ t: "Gratis Essen abgreifen", next: "path_lunch_sushi", m: 90, l: 20, a: -10, b: -5, r: "Das Sushi war göttlich. Du hast ihm versprochen, 'mal drüber nachzudenken' (Lüge). Pause überzogen.", d: ["Mal drüber nachdenken", "Ein Vertreter hat mir Sushi bezahlt, sehr gutes. Er möchte eine Firewall verkaufen. Ich denke darüber nach, habe ich gesagt, und noch zwei mit Lachs genommen."] },
				{ t: "Dankend ablehnen", m: 30, l: -5, a: 0, b: 5, r: "Du bleibst im Büro. Deine Integrität ist gewahrt, aber dein Magen knurrt.", d: ["Kein Sushi", "Ein Firewall-Vertreter wollte mich zum Essen einladen, und ich habe abgelehnt. Mein Magen hat bis drei Uhr dazu Stellung genommen."] }
			]
		},
		{
			id: "lunch_doener",
			title: "MITTAG: DÖNER-TAG",
			text: "Der Döner-Laden um die Ecke hat Jubiläum. Döner für 2,50€. Die Schlange geht bis auf die Straße. Der Duft ist verführerisch.",
			opts: [
				{ 
					t: "Lieber zum Bäcker gehen", 
					m: 20, l: 5, a: 5, b: 5, 
					r: "Du holst dir ein trockenes Käsebrötchen. Es schmeckt nach Pappe und Verantwortung. Der Neid auf die Döner-Esser nagt an dir.",
					d: ["Käsebrötchen der Verantwortung", "Döner für zwei Euro fünfzig, und die Schlange reichte bis auf die Straße. Ich bin zum Bäcker. An meinem Käsebrötchen vorbei haben sie dann alle ihren Döner hereingetragen."] 
				},
				{ 
					t: "Anstellen! 2,50€ sind unschlagbar!", 
					m: 50, l: 10, a: 15, b: 5, 
					r: "Du hast 40 Minuten gewartet und alles in 5 Minuten runtergeschlungen. Du kommst zu spät und dünstest Knoblauch aus. Aber du hast gespart!",
					d: ["Zwei Euro fünfzig", "Vierzig Minuten für einen Döner zum halben Preis angestanden und ihn in fünf gegessen, im Gehen. Der Pulli riecht noch. Gespart habe ich zwei Euro."] 
				}
			]
		},
		{
			id: "lunch_sleep",
			title: "MITTAG: SUPPENKOMA",
			text: "Du hast zu viel gegessen. Das 'Schnitzel-Koma' setzt ein. Deine Augenlider wiegen Tonnen. Der Serverraum ist schön kühl...",
			opts: [
				{ t: "Power-Nap im Serverraum", m: 45, l: 25, a: -20, b: 10, r: "Du bist eingeschlafen! Du wachst mit Tastatur-Abdruck im Gesicht auf. Hoffentlich hat dich keiner gesehen.", d: ["Tastenabdruck", "Nach dem Schnitzel im Serverraum eingeschlafen, es ist dort so schön kühl. Beim Aufwachen stand auf meiner Wange QWERTZ. Man konnte es bis zum Nachmittag lesen."] },
				{ t: "Doppelter Espresso", m: 10, l: -5, a: 5, b: 0, r: "Das Herzrasen setzt ein. Du bist wach, aber deine Hände zittern. Produktivität: Fragwürdig.", d: ["Doppelter Espresso", "Gegen das Schnitzel hat nur ein doppelter Espresso geholfen. Danach haben meine Hände gezittert, und eine Mail ging mit elf Ausrufezeichen hinaus."] }
			]
		},
		{
			id: "lunch_foodtruck",
			title: "MITTAG: STREET FOOD FESTIVAL",
			text: "Auf dem Parkplatz stehen Food Trucks. Es duftet nach 'Pulled Jackfruit' und 'Artisan Burgern'. Die Preise sind hoch, die Schlangen riesig. Deine Kollegen rufen: 'Kommst du mit? Das ist total in!'",
			opts: [
				{ 
					t: "Im Büro bleiben & Reste essen",
					m: 10, l: -5, a: 5, b: -5, 
					r: "Du isst einen alten Riegel aus der Schublade, während die anderen draußen Spaß haben. Dem Hype widerstanden – hungrig bist du trotzdem.",
					d: ["Ein alter Riegel", "Auf dem Parkplatz standen Food Trucks, und alle sind hinunter. Ich habe einen Riegel aus der Schublade gegessen. Durch das Fenster roch es nach Burger, ich habe es zugemacht und dann wieder auf."] 
				},
				{ 
					t: "Den 'Bio-Burger' für 15€ holen",
					rep: { "Dr. Wichtig": -2 },	
					m: 75, l: 10, a: -10, b: 10, 
					r: "Du hast 60 Minuten gewartet. Der Burger war winzig, aber lecker. Du kommst massiv zu spät zurück. Der Chef tippt auf seine Uhr: 'War der Burger aus Gold, Müller?'",
					d: ["Fünfzehn Euro", "Eine Stunde für einen Bio-Burger angestanden, so groß wie ein Bierdeckel. Dr. Wichtig fragte, ob er aus Gold war. Fast, habe ich gesagt, fünfzehn Euro."] 
				},
				{ 
					t: "Den billigen Hot-Dog-Stand nehmen",
					m: 20, l: 0, a: 20, b: 0, 
					r: "Keine Schlange, nur 2 Euro. Ein Schnäppchen! Aber nach dem ersten Bissen rumort dein Magen bedrohlich. Der Nachmittag wird... explosiv.",
					d: ["Der Hot-Dog-Stand", "Zwei Euro, keine Schlange, ich hätte es wissen müssen. Den Rest des Tages habe ich in Etappen gearbeitet. Ich kenne jetzt die Fußmatte vor der Herrentoilette."] 
				}
			]
		},
		{
			id: "lunch_ceo_table",
			char: "Dr. Wichtig",
			title: "MITTAG: DER CEO WINKT",
			text: "Du betrittst die Kantine mit deinem Tablett (Linseneintopf). Vom 'Vorstands-Tisch' winkt Dr. Wichtig zu dir herüber. 'Müller! Setzen Sie sich zu mir! Wir müssen uns mal unterhalten.' Alle im Raum starren dich an.",
			opts: [
				{ 
					t: "Über Gehaltserhöhung reden", 
					rep: { "Dr. Wichtig": -15 },
					m: 45, l: 0, a: 10, b: 50, 
					r: "Ganz schlechte Idee. Er verschluckt sich an seiner Garnele. 'Müller, nicht beim Essen!' Die Stimmung kippt sofort. Er merkt sich das negativ vor.",
					d: ["Nicht beim Essen", "Dr. Wichtig hat mich an den Vorstandstisch gewinkt, und ich habe nach einer Gehaltserhöhung gefragt. Ihm blieb die Garnele stecken. Jemand hat ihm auf den Rücken geklopft, ich war es nicht."] 
				},
				{ 
					t: "So tun als hättest du einen Anruf", 
					rep: { "Dr. Wichtig": -2 },
					m: 5, l: 10, a: -5, b: 5, 
					r: "Du hältst das Handy ans Ohr: 'Oh, Server-Notfall! Muss los!' Du rennst mit dem Tablett raus. Knapp entkommen, aber er wirkt beleidigt.",
					d: ["Mit dem Tablett geflohen", "Der Vorstandstisch winkte. Ich habe mir das Telefon ans Ohr gehalten, 'Server-Notfall' gerufen und bin mit dem Linseneintopf davongerannt. Unterwegs habe ich Linsen verloren."] 
				},
				{ 
					t: "Hinsetzen & Smalltalk wagen", next: "path_lunch_vorstandstisch", 
					rep: { "Dr. Wichtig": 5 },
					m: 60, l: -10, a: 20, b: -25, 
					r: "Du schwitzt Blut und Wasser. Du lachst über seine unlustigen Witze. Aber es lohnt sich: Er hält dich jetzt für einen 'Guten Mann', und dieses Wohlwollen trägt wochenlang. Dein Essen ist allerdings kalt geworden.",
					d: ["Guter Mann", "Beim Vorstand gesessen und über Dr. Wichtigs Witze gelacht, auch über den mit dem Controller. Ich sei ein guter Mann, sagte er. Der Linseneintopf hatte da schon eine Haut."] 
				}
			]
		},
		{
			id: "lunch_microwave_war",
			title: "MITTAG: MIKROWELLEN-KRIEG",
			text: "Zwei Mikrowellen sind kaputt, nur eine geht. Eine Schlange von 10 Leuten. Ganz vorne steht jemand aus dem Vertrieb und wärmt Fisch auf (Timer: 10 Minuten). Der Gestank breitet sich aus. Die Stimmung ist hochexplosiv.",
			opts: [
				{ 
					t: "Flucht zum Döner-Laden", 
					m: 45, l: 10, a: -5, b: 0, 
					r: "Du hältst die Luft an und rennst raus, weg von dem Gestank. Der Döner draußen schmeckt nach Freiheit (und Zwiebeln).",
					d: ["Fisch, zehn Minuten", "Vor der einzigen Mikrowelle standen zehn Leute, und drinnen drehte sich Fisch. Ich habe die Luft angehalten und bin zum Döner. Wieder eingeatmet habe ich an der Ampel."] 
				},
				{ 
					t: "Einfach den Stecker ziehen",
					m: 5, l: 5, a: -10, b: 10, 
					r: "Du ziehst im Vorbeigehen den Stecker. 'Huch, Sicherung wohl raus.' Der Fisch-Typ flucht, kann aber nichts beweisen. Die Menge jubelt dir leise zu. Du bist der Held des Tages.",
					d: ["Huch, die Sicherung", "Der Fisch in der Mikrowelle hatte noch acht Minuten. Ich bin am Stecker hängen geblieben, mit der Hand. Hinten in der Schlange hat jemand leise geklatscht."] 
				},
				{ 
					t: "Lautstark herumpöbeln",
					m: 30, l: 0, a: 25, b: 0, 
					r: "Du brüllst durch die Küche: 'FISCH?! ERNSTHAFT?! SIND WIR HIER AM HAFEN?!' Es entsteht eine hitzige Debatte. Dein Essen ist immer noch kalt.",
					d: ["Sind wir hier am Hafen", "Wegen des Fischs in der Mikrowelle durch die Küche gebrüllt. Daraus wurde eine Debatte mit Wortmeldungen. Mein Essen habe ich danach kalt gegessen, der Fisch war warm."] 
				}
			]
		},
		{
			id: "lunch_jogging",
			title: "MITTAG: DIE LAUFGRUPPE",
			text: "Die 'High-Performer' ziehen sich Laufschuhe an. 'Na Müller? Kommst du mit? 10km in der Mittagspause! Das klärt den Geist für maximale Productivity!' Sie sehen fit, aber manisch aus.",
			opts: [
				{ 
					t: "Mitlaufen! 10km sind doch nix!", next: "path_lunch_gelaufen",
					m: 70, l: -20, a: 30, b: -10, 
					r: "Du stirbst. Zweimal. Du kommst schweißgebadet und mit hochrotem Kopf wieder. Du kannst kaum noch tippen vor Erschöpfung. Aber sie akzeptieren dich jetzt als einen von ihnen.",
					d: ["Zehn Kilometer", "Mit den High-Performern gelaufen, in der Mittagspause. Bei Kilometer sieben hat mich eine Frau mit Rollator gegrüßt. Sie nehmen mich jetzt ernst, und ich kann den Arm nicht zum Mund heben."] 
				},
				{ 
					t: "Vom Fenster aus zuschauen", 
					m: 30, l: 10, a: -10, b: 0, 
					r: "Du isst genüsslich einen Schokoriegel und siehst zu, wie sie draußen im Nieselregen leiden. Das ist wahre Entspannung.",
					d: ["Nieselregen", "Die Laufgruppe ist zehn Kilometer gerannt, im Nieselregen. Ich habe vom Fenster aus zugesehen und einen Riegel gegessen. Einmal habe ich gewunken."] 
				},
				{ 
					t: "'Sorry, mein Knie...'",
					m: 5, l: 5, a: 0, b: 0, 
					r: "Der Klassiker. Sie nicken mitleidig (und etwas verächtlich). Du schlurfst entspannt Richtung Kantine.",
					d: ["Mein Knie", "Der Laufgruppe gesagt, mein Knie sei schlecht. Dann bin ich zur Kantine gegangen. Auf der Treppe fiel mir ein, dass ich hinken muss, und zwar rechts, glaube ich."] 
				}
			]
		},
		{
			id: "lunch_no_money",
			title: "MITTAG: PORTEMONNAIE VERGESSEN",
			text: "Du hast dir das teure Schnitzel aufgeladen. An der Kasse greifst du in die Tasche... LEER! Das Portemonnaie liegt oben. Die Schlange hinter dir wird unruhig. Die Kassiererin, Frau 'Drache', tippt ungeduldig mit den Fingern.",
			opts: [
				{ 
					t: "Essen zurückstellen", 
					m: 15, l: 0, a: 20, b: 0, 
					r: "Du musst das Schnitzel zurücktragen, während alle dich anstarren. 'Schande! Schande!' Du isst trockenes Brot am Platz.",
					d: ["Das Schnitzel zurückgetragen", "An der Kasse war mein Portemonnaie nicht da, das Schnitzel aber schon. Ich habe es zurückgebracht, an der ganzen Schlange vorbei. Am Platz gab es Brot."] 
				},
				{ 
					t: "'Ich hol's gleich!'", 
					m: 20, l: -5, a: 10, b: 0, 
					r: "Du rennst hoch, holst Geld, rennst runter. Dein Platz ist weg, das Schnitzel ist kalt. Stress pur.",
					d: ["Rauf und runter", "Mit dem Schnitzel an der Kasse und ohne Geld. Ich bin hochgerannt und wieder hinunter. Der Platz war weg, das Schnitzel kalt, und die Kassiererin hat auf die Uhr gezeigt."] 
				},
				{ 
					t: "Azubi Kevin anpumpen", 
					m: 10, l: 5, a: -5, b: 0, 
					r: "Kevin steht hinter dir. 'Kannst du mal...?' Er zahlt stolz für dich. Jetzt schuldest du dem Azubi was. Er wird dich dafür ausnutzen ('Kannst du mal meinen Drucker fixen?').",
					d: ["Von Kevin geliehen", "Kevin hat mir das Mittagessen bezahlt, weil mein Portemonnaie oben lag. Er hat die Münzen einzeln hingelegt. Zehn Minuten später kam er mit seinem Drucker."] 
				}
			]
		},
		{
			id: "lunch_boring_cake",
			title: "MITTAG: TROCKENER KUCHEN",
			text: "Sabine aus der Personalabteilung nötigt alle in die Kaffeeküche. 'Ich habe gebacken! Veganen Zucchini-Kuchen ohne Zucker!' Sie erwartet, dass alle 'Happy Birthday' singen. Es ist peinlich still.",
			opts: [
				{ 
					t: "Stück essen & 'Mmmh' heucheln", 
					m: 20, l: 0, a: 10, b: -5, 
					r: "Der Kuchen schmeckt nach Pappe und Traurigkeit. Aber Sabine strahlt: 'Danke Müller, du bist der Einzige, der Geschmack hat!' Du würgst es runter.",
					d: ["Der Einzige mit Geschmack", "Sabine hatte Zucchinikuchen ohne Zucker gebacken. 'Mmmh', habe ich gesagt. Ich sei der Einzige mit Geschmack, sagte sie, und schnitt mir noch ein Stück ab."] 
				},
				{ 
					t: "Flucht vortäuschen", 
					m: 5, l: 5, a: -5, b: 0, 
					r: "Du murmelst 'Meeting!' und rennst raus. Du hörst Sabine hinter dir seufzen. Knapp entkommen.",
					d: ["Meeting!", "Es gab veganen Zucchinikuchen in der Kaffeeküche, mit Gesang. Ich habe 'Meeting!' gerufen und bin gerannt. Auf dem Flur habe ich mich dann in einen leeren Raum gesetzt, wegen der Glaubwürdigkeit."] 
				},
				{ 
					t: "'Ich hasse Zucchini.'", 
					m: 5, l: 0, a: -5, b: 10, 
					r: "Sabine fängt fast an zu weinen. Die Kollegen starren dich böse an. Wenigstens musst du den Mist nicht essen.",
					d: ["Ich hasse Zucchini", "Zu Sabine gesagt, dass ich Zucchini hasse, als alle um ihren Kuchen standen. Es wurde still. Ich glaube, die anderen hassen sie auch, sie hatten nur den Mund voll."] 
				}
			]
		},
		{
			id: "lunch_server_fire",
			title: "MITTAG: ALARM STUFE ROT",
			text: "Du hast gerade in dein Sandwich gebissen, da heulen die Sirenen. Push-Nachricht: 'SERVERRAUM TEMPERATUR KRITISCH! NOTABSCHALTUNG IN 60 SEKUNDEN!' Wenn der Server ausgeht, steht die Firma still.",
			opts: [
				{ 
					t: "Sofort hinrennen! Das Sandwich kommt mit!",
					m: 10, l: -20, a: 20, b: -20, 
					r: "Du sprintest los, Sandwich in der Hand. Du trittst die Tür ein und reißt das Fenster auf. Temperatur sinkt. Du hast Krümel im Bart, aber den Tag gerettet. Der Chef nickt anerkennend.",
					d: ["Mit dem Sandwich in der Hand", "Mitten im Mittagessen meldete der Serverraum 60 Sekunden bis zur Abschaltung. Ich bin gerannt, habe die Tür eingetreten und das Fenster aufgerissen. Gegessen habe ich dann dort, im Durchzug."] 
				},
				{ 
					t: "Sitzen bleiben. Ich habe Pause.",
					m: 30, l: 10, a: -10, b: 80, 
					r: "Du kaust genüsslich weiter. Plötzlich geht das Licht aus. Stille. USV piept. Chef kommt reingerannt: 'MÜLLER?! WO WAREN SIE?!' Das gibt eine saftige Abmahnung.",
					d: ["Ich hatte Pause", "Der Alarm kam beim zweiten Bissen, und ich habe weitergekaut. Dann ging das Licht aus. Dr. Wichtig stand mit einer Taschenlampe vor mir und fragte, wo ich gewesen sei. Hier, sagte ich."] 
				},
				{ 
					t: "Den Azubi Kevin hinschicken", 
					m: 5, l: 5, a: 10, b: 10, 
					r: "Du rufst Kevin an: 'Lauf, Junge!'. Er stolpert rein und zieht vor Panik den falschen Stecker. Chaos bricht aus. Aber offiziell warst du es nicht.",
					d: ["Lauf, Junge!", "Kevin zum überhitzten Serverraum geschickt, telefonisch. Er hat einen Stecker gezogen, nur den falschen. Ich stand daneben, als sie ihn fragten, und habe mein Sandwich zugeklappt."] 
				}
			]
		},
		{
			id: "lunch_merger_rumor",
			title: "MITTAG: FLURFUNK EXPLODIERT",
			text: "In der Kantine herrscht Panik. Jemand hat 'Geheimakten' im Kopierer gefunden. Angeblich wird die Firma morgen an einen chinesischen Großkonzern verkauft. Alle zittern um ihre Jobs. 'Werden wir alle gefeuert?!'",
			opts: [
				{ 
					t: "Den Chef am Buffet abfangen",
					rep: { "Dr. Wichtig": 2 },	
					m: 10, l: 0, a: 0, b: 10, 
					r: "Du drängst den Chef zwischen Salat und Suppe in die Ecke. Er lacht nervös: 'Kein Kommentar.' Aha! Das Schweigen bestätigt alles!",
					d: ["Kein Kommentar", "In der Kantine hieß es, wir würden nach China verkauft. Ich habe Dr. Wichtig zwischen Salat und Suppe gestellt. 'Kein Kommentar', sagte er und nahm sich zweimal Suppe."] 
				},
				{ 
					t: "Laut rufen: 'Ich lerne schon Mandarin!'",
					rep: { "Dr. Wichtig": -5 },	
					m: 30, l: 10, a: -10, b: 20, 
					r: "Du erzählst wilde Horror-Stories über Arbeitslager. Die Kollegen weinen fast. Das Chaos ist herrlich. Produktivität am Nachmittag: Null. Der Chef tobt.",
					d: ["Ich lerne schon Mandarin", "Alle hatten Angst vor dem Verkauf, und ich habe Geschichten erzählt. Mit jeder wurde es leiser am Tisch. Am Nachmittag hat niemand gearbeitet, drei haben Vokabeln gelernt."] 
				},
				{ 
					t: "'Alles nur Gerüchte.'",
					m: 30, l: -5, a: 10, b: -5, 
					r: "Du spielst den Fels in der Brandung: 'Das war bestimmt nur ein fehlerhafter Ausdruck.' Die Leute beruhigen sich etwas. Langweilig, aber verantwortungsvoll.",
					d: ["Ein fehlerhafter Ausdruck", "Das Gerücht vom Verkauf der Firma beruhigt. Das sei nur ein Fehldruck gewesen. Holger hat aufgeatmet. Hinterher habe ich am Kopierer nachgesehen, ob noch etwas daliegt."] 
				}
			]
		},
		{
			id: "lunch_schnitzel_gate",
			weekDay: 4,
			title: "MITTAG: DAS LETZTE SCHNITZEL",
			text: "Es ist 'Schnitzel-Donnerstag'. Die heilige Tradition. Du stehst an der Ausgabe. Es ist nur noch EIN Schnitzel da. Du greifst danach... gleichzeitig mit dem Vertriebsleiter 'Muskel-Markus'. Er funkelt dich an.",
			opts: [
				{ 
					t: "Klein beigeben & Salat nehmen",
					m: 10, l: 0, a: 20, b: 0, 
					r: "Du ziehst die Hand ängstlich zurück. Markus lacht triumphierend: 'Opfer!' Du mahlst lustlos trockene Blätter und hasst dein Leben. Deine Wut kocht.",
					d: ["Opfer", "Es war ein einziges Schnitzel da, und Markus hatte die Hand auch schon daran. Ich habe losgelassen. Er hat 'Opfer!' gerufen. Der Salat hatte Radieschen, die habe ich einzeln zerbissen."] 
				},
				{ 
					t: "'Ich war zuerst!'",
					m: 20, l: -5, a: 10, b: 5, 
					r: "Du stellst dich breitbeinig hin. Die Kantinen-Frau mischt sich genervt ein: 'Ruhe im Karton! Ich teil das jetzt!' Du kriegst ein halbes Schnitzel. Ein schmutziger Teilsieg.",
					d: ["Ein halbes Schnitzel", "Markus und ich hielten dasselbe Schnitzel. Die Frau an der Ausgabe hat es geteilt, mit einem Hieb, zwischen unseren Fingern hindurch. Meine Hälfte war die ohne Zitrone."] 
				},
				{ 
					t: "Das Schnitzel 'versehentlich' anhusten", 
					m: 5, l: 5, a: -5, b: 20, 
					r: "Du hustest laut und feucht direkt auf die Panade. Markus weicht angewidert zurück: 'Ekelhaft, behalt den Fraß!' Du hast das Schnitzel. Aber jetzt hält dich jeder für Patient Null.",
					d: ["Auf die Panade gehustet", "Das letzte Schnitzel gehört mir, weil ich darauf gehustet habe. Markus ist zurückgewichen. Am Tisch blieben links und rechts von mir zwei Stühle frei."] 
				}
			]
		},
		{
			id: "lunch_leftovers",
			title: "MITTAG: DIE RESTE-SCHLACHT",
			text: "Die Sekretärin ruft: 'Schnittchen vom Vorstands-Meeting sind übrig! In Raum 302!' Das ist das Signal. Wie bei einer Zombie-Apokalypse stürmen alle Mitarbeiter los. Gratis Lachs-Häppchen!",
			opts: [
				{ 
					t: "Mitrennen! Ellbogen raus!", 
					m: 15, l: -5, a: -10, b: 0, 
					r: "Du wirfst dich körperlich ins Getümmel. Du erbeutest drei Lachs-Brötchen und einen Muffin. Ein voller Erfolg!",
					d: ["Raum 302", "Es waren Schnittchen vom Vorstand übrig, und das ganze Haus ist gerannt. Drei Lachsbrötchen und ein Muffin. Ich habe einen fremden Ellbogen im Rücken und jemand meinen."] 
				},
				{ 
					t: "Später hingehen. Ich bin doch kein Tier.",
					m: 10, l: 0, a: 10, b: 0, 
					r: "Du schlenderst erst hin, als der Mob weg ist. Es gibt nur noch ein angebissenes Gurken-Sandwich und Krümel. Tja. Wer zu spät kommt, den bestraft das Leben.",
					d: ["Eine angebissene Gurke", "Zu den Schnittchen in Raum 302 bin ich gegangen, nicht gerannt. Es war noch ein Gurkensandwich da, mit einem Biss darin. Der Biss war klein, ich tippe auf die Buchhaltung."] 
				},
				{ 
					t: "Das Chaos nutzen & den guten Kaffee klauen", 
					m: 5, l: 0, a: -5, b: 0, 
					r: "Während alle um das Essen kämpfen, füllst du dir seelenruhig die teure Kannen-Milch und den Premium-Kaffee ab. Strategisch klug.",
					d: ["Kannenmilch", "Während sie um die Lachshäppchen kämpften, habe ich den Vorstandskaffee umgefüllt. In Ruhe, mit der guten Milch. Hinter mir ging ein Stuhl kaputt."] 
				}
			]
		},
		{
			id: "lunch_rooftop",
			title: "MITTAG: DAS GEHEIME DACH",
			text: "Du kennst einen Trick, wie man auf das Flachdach kommt. Aussicht über die graue Stadt. Niemand nervt dich. Aber der Wind ist kalt.",
			opts: [
				{ t: "Aussicht genießen", m: 60, l: 20, a: -30, b: 0, r: "Du setzt dich mit dem Rücken an den warmen Lüftungsschacht und siehst der Stadt beim Grausein zu. Fast vergisst du die Zeit. Du kommst 10 Minuten zu spät, aber entspannt.", d: ["Rücken an der Lüftung", "Mittags auf dem Dach, mit dem Rücken am warmen Schacht. Die Stadt ist von oben genauso grau, aber leiser. Eine Taube hat sich neben mich gesetzt und mein Brot angesehen."] },
				{ t: "Papierflieger werfen", req: "manual", m: 30, l: 10, a: -10, b: 0, r: "Du reißt Seiten aus dem Handbuch und baust Flieger. Sie segeln auf den Parkplatz des Chefs. Riskant, aber lustig.", d: ["Flieger aus dem Handbuch", "Vom Dach Papierflieger geworfen, aus den Seiten über Windows ME. Einer steckt am Wagen von Dr. Wichtig, hinter dem Scheibenwischer. Er sieht aus wie ein Strafzettel."] },
				{ t: "Energy Drink in der Sonne", rem: "energy", m: 30, l: 0, a: -20, b: 0, r: "Koffein und UV-Strahlung. Du vibrierst vor Energie.", d: ["Taurin mit Aussicht", "Einen Energy Drink auf dem Dach getrunken, in der Sonne. Ich konnte mein Herz hören und dachte erst, es sei die Lüftung."] }
			]
		},
		{
			id: "lunch_tupper_gamble",
			title: "MITTAG: TUPPER-ROULETTE",
			text: "In der Küche stehen 5 identische Dosen ohne Namen. Die Kollegen spielen 'Russisch Roulette'. Eine enthält leckere Lasagne, eine enthält Schimmel-Pilz von 2021.",
			opts: [
				{ t: "Nicht mitspielen", m: 10, l: 0, a: 5, b: 0, r: "Du bleibst beim mitgebrachten trockenen Brot. Kein Risiko, kein Ruhm, kein Schimmel.", d: ["Kein Risiko", "In der Küche standen fünf gleiche Dosen ohne Namen, in einer davon Schimmel. Ich habe mein Brot gegessen und zugesehen, wie Bernd eine öffnete. Er hat sie wieder zugemacht."] },
				{ t: "Dose 1 öffnen", m: 30, l: 0, a: -10, b: 0, r: "Jackpot! Lasagne! Der Tag ist gerettet.", d: ["Dose eins, Lasagne", "Von fünf Dosen ohne Namen habe ich die erste geöffnet. Lasagne, mit Kruste. Ich weiß nicht, wem sie gehört hat, sie war gut gewürzt."] },
				{ t: "Dose 3 öffnen", m: 45, l: -20, a: 30, b: 0, r: "Es war der Schimmel. Du verbringst die Pause würgend auf dem Klo. Gespart: 3 Euro. Verloren: der Nachmittag.", d: ["Dose drei", "Tupper-Roulette gespielt und verloren. Es war Schimmel von 2021, und ich hatte die Augen zu. Die Kacheln auf der Toilette sind zwölf mal zwanzig."] }
			]
		},
		{
			id: "lunch_fancy_restaurant",
			title: "MITTAG: DER NOBLE ITALIENER",
			text: "Die Kollegen wollen zum Edel-Italiener 'Il Prezzo'. Eine Pizza kostet 25 Euro. Alle gucken dich erwartungsvoll an: 'Kommst du mit oder bist du etwa pleite?'",
			opts: [
				{ 
					t: "Die 'Black Card' auf den Tisch knallen",
					req: "black_card", 
					m: 90, l: 50, a: -50, b: -20, 
					r: "Du zahlst lässig für den GANZEN TISCH mit der Karte vom Prinzen. Die Kollegen fallen fast auf die Knie. Du bist ab heute der König des Büros.",
					d: ["Die ganze Rechnung", "Bei Il Prezzo für den ganzen Tisch bezahlt, mit der Karte des Prinzen. Sie ging. Es wurde sehr still, und dann hat mir jemand den Stuhl zurückgezogen."], 
					next: "prince_active"
				},
				{ 
					t: "'Zu teuer für Teig.'", 
					m: 30, l: 5, a: -5, b: 0, 
					r: "Du holst dir lieber einen Döner. Der macht schöner. Und satt. Und kostet keine 25 Euro.",
					d: ["Zu teuer für Teig", "Eine Pizza für fünfundzwanzig Euro, da bin ich nicht mitgegangen. Der Döner-Mann hat gefragt, wie immer? Wie immer, habe ich gesagt."] 
				},
				{ 
					t: "Mitgehen und nur Wasser bestellen", 
					m: 60, l: -5, a: 10, b: 0, 
					r: "Du nippst 60 Minuten lang an einem Glas Leitungswasser, während die anderen Trüffel-Pasta schlemmen. Absolut demütigend.",
					d: ["Leitungswasser", "Eine Stunde beim Edel-Italiener gesessen, vor einem Glas Wasser. Neben mir wurde Trüffel gerieben. Der Kellner hat nachgeschenkt, jedes Mal, mit Verbeugung."] 
				}
			]
		},
		{
			id: "lunch_sleep_car",
			title: "MITTAG: AUTO-SCHLAF",
			text: "Du schleichst dich wie ein Krimineller in die Tiefgarage. Dein Auto ist deine Festung. Du stellst den Sitz nach hinten. Endlich Stille, nur das ferne Surren der Lüftung.",
			opts: [
				{ 
					t: "Ohne Wecker schlafen", 
					rep: { "Dr. Wichtig": -10 },	
					m: 90, l: 30, a: -30, b: 20, 
					r: "Du fällst in ein Koma. Du wachst völlig vernebelt auf. Was für ein Jahr haben wir? Blick auf die Uhr: SCHEI**E! Du warst 90 Minuten weg. Der Chef hat dich gesucht.",
					d: ["Neunzig Minuten", "Mittags im Auto geschlafen, in der Tiefgarage, ohne Wecker. Beim Aufwachen wusste ich das Jahr nicht. Dr. Wichtig hatte mich gesucht, auf der Scheibe war ein Handabdruck."] 
				},
				{ 
					t: "Motor für die Klimaanlage laufen lassen", 
					m: 45, l: 20, a: -10, b: 0, 
					r: "Herrlich temperiert. Du hörst leise Radio und entspannst. Leider nuckelt das Licht an der Batterie. Hoffentlich startet die Karre heute Abend noch.",
					d: ["Mit laufender Klimaanlage", "In der Tiefgarage im Auto gelegen, das Radio leise, die Lüftung an. Es war der schönste Teil des Tages. Die Batterie sieht es anders, das merke ich beim Anlassen."] 
				},
				{ 
					t: "Wecker auf 20 Minuten stellen", 
					m: 30, l: 15, a: -10, b: 0, 
					r: "Der perfekte Power-Nap. Du wachst punktgenau auf, wischst den Sabber vom Mundwinkel und gehst erfrischt zurück an die Arbeit.",
					d: ["Zwanzig Minuten, genau", "Im Auto geschlafen, mit Wecker. Als er klingelte, war ich schon wach und habe noch zugehört. Den Abdruck vom Gurt habe ich mir im Aufzug aus dem Gesicht gerieben."] 
				}
			]
		},
		{
			id: "lunch_gym",
			title: "MITTAG: FIRMEN-FITNESS",
			text: "HR hat ein 'Pop-Up Gym' im Konferenzraum aufgebaut. 'Schwitzen für den Erfolg'. Der Trainer brüllt schon.",
			opts: [
				{ t: "Sabotieren", m: 10, l: 5, a: -5, b: 10, r: "Du drehst die Heizung auf 30 Grad. Das Training wird abgebrochen. Danke, Held.", d: ["Dreißig Grad", "HR hatte ein Fitnessstudio im Konferenzraum aufgebaut. Ich habe die Heizung hochgedreht. Nach sechs Minuten kam der Trainer heraus und setzte sich auf den Boden."] },
				{ t: "Teilnehmen", rep: { "Dr. Wichtig": 2 }, m: 45, l: -10, a: 10, b: -5, r: "Du hast Liegestütze im Anzug gemacht. Jetzt riechst du nach Iltis. Aber der Chef hat's gesehen.", d: ["Liegestütze im Anzug", "Schwitzen für den Erfolg, im Konferenzraum. Ich habe elf geschafft. Dr. Wichtig hat den Daumen gehoben, und seitdem hält er im Aufzug Abstand."] },
				{ t: "Zuschauen & Donut essen", rem: "donut", m: 30, l: 10, a: -10, b: 5, r: "Du isst einen Donut, während die Kollegen leiden. HR guckt böse.", d: ["Zuschauer mit Donut", "Den anderen beim Firmensport zugesehen, mit einem Donut. Jemand von HR hat auf den Donut gezeigt. Ich habe abgebissen, an der Stelle."] }
			]
		},
		{
			id: "lunch_supermarket",
			title: "MITTAG: SUPERMARKT-KAMPF",
			text: "Nur schnell ein Brötchen aus dem Supermarkt - was soll schon passieren? Rentner-Invasion! Alle drei Kassen sind voll mit Leuten, die passend zahlen wollen ('Warten Sie, ich hab's klein!').",
			opts: [
				{ 
					t: "'PLATZ DA! ICH BIN ARZT!'",
					m: 15, l: 5, a: -5, b: 10, 
					r: "Die Menge teilt sich ehrfürchtig wie das Rote Meer. Du scannst dein Mettbrötchen wie ein Herzchirurg. Hinter dir schüttelt eine Rentnerin sehr langsam den Kopf.",
					d: ["Ich bin Arzt", "Im Supermarkt waren alle Kassen voll, und ich habe gerufen, ich sei Arzt. Sie haben mich vorgelassen. Mit einem Mettbrötchen. Eine Frau fragte noch, ob ich mir ihr Knie ansehe."] 
				},
				{ 
					t: "Ware ins Regal werfen & flüchten", 
					m: 10, l: 0, a: 10, b: 0, 
					r: "Du legst die Banane zu den Shampoos und rennst raus. Hunger ist schlimm, aber dieser Kassen-Stress ist schlimmer.",
					d: ["Die Banane bei den Shampoos", "Ich wollte nur ein Brötchen kaufen und bin ohne geflohen, wegen der Kassen. Die Banane liegt bei den Shampoos. Es tut mir ein wenig leid, um beide."] 
				},
				{ 
					t: "Brav anstellen und warten",
					m: 40, l: -5, a: 20, b: 0, 
					r: "Die Dame vor dir zahlt 4,99€ ausschließlich in 1- und 2-Cent-Münzen. Du starrst auf die Uhr. Die Rückkehr wird knapp, und das Brötchen schmeckt nach purer Wut.",
					d: ["Ich hab's klein", "Vor mir hat eine Dame 4,99 Euro in Ein- und Zwei-Cent-Münzen bezahlt. Bei 4,61 hat sie sich verzählt. Ich habe mein Brötchen auf dem Rückweg im Laufen gegessen."] 
				}
			]
		},
		{
			id: "lunch_canteen_crash",
			title: "MITTAG: SYSTEMAUSFALL",
			text: "Du stehst in der Kantine ganz vorne in der Schlange mit deinem Tablett. Die Kasse stürzt ab. Windows-Updates werden installiert (1 von 45). Die Schlange hinter dir murrt. Die Kassiererin guckt dich flehend an: 'Sie sind doch von der IT?'",
			opts: [
				{ 
					t: "Brav warten", 
					m: 45, l: 10, a: 20, b: 0, 
					r: "Du starrst 45 Minuten auf den Ladebalken, während dein Essen kalt wird. Die Kollegen hinter dir machen DICH für das Update verantwortlich. Die Stimmung ist auf dem Tiefpunkt.",
					d: ["1 von 45", "Die Kasse in der Kantine hat Updates installiert, mit mir als Erstem in der Schlange. 'Sie sind doch von der IT', sagte die Kassiererin. Ich habe gewartet, bis das Essen kalt war, und alle haben mich angesehen."] 
				},
				{ 
					t: "Tablett stehen lassen & zum Bäcker gehen", 
					m: 25, l: 0, a: 5, b: 5, 
					r: "Du gehst entnervt. 25 Minuten Fußweg und Schlangestehen beim Bäcker für ein trockenes Käsebrötchen. Immerhin bist du dem Update-Terror entkommen.",
					d: ["Zum Bäcker", "Mein Tablett in der Kantine stehen lassen, weil die Kasse Updates machte. Fünfundzwanzig Minuten für ein Käsebrötchen. Als ich zurückkam, stand sie bei 31 von 45."] 
				},
				{ 
					t: "Kasse neu aufsetzen", 
					rep: { "Dr. Wichtig": 5 },
					m: 40, l: -15, a: 15, b: -10, 
					r: "Du verbringst 40 Minuten deiner Pause damit, das Kassensystem zu debuggen. Du kriegst dein Essen gratis, hast aber quasi durchgearbeitet. Deine Pause ist gelaufen.",
					d: ["Das Essen war gratis", "Die Kantinenkasse neu aufgesetzt, über den Tresen gebeugt, mit der Krawatte in der Soße. Bezahlen musste ich nicht. Gegessen habe ich um halb zwei, im Stehen, neben der Kasse."] 
				}
			]
		},
		{
			id: "lunch_microwave_queue",
			title: "MITTAG: MIKROWELLEN-STAU",
			text: "Deine Nudeln sind kalt, und von drei Mikrowellen geht nur noch eine. Davor steht eine Schlange von 4 Leuten. Ganz vorne steht der Vertriebsleiter und taut geduldig ein komplett gefrorenes Hähnchen auf.",
			opts: [
				{ 
					t: "Zähneknirschend warten", 
					m: 35, l: 10, a: 25, b: 0, 
					r: "Du stehst 35 Minuten im Flur und wartest. Als du endlich dran bist, hast du noch genau 3 Minuten Zeit, um die kochend heißen Nudeln runterzuwürgen. Schrecklich.",
					d: ["Ein gefrorenes Hähnchen", "Vor der Mikrowelle gewartet, weil Markus ein ganzes Hähnchen auftaute. Fünfunddreißig Minuten. Für die Nudeln blieben mir drei, und sie waren sehr heiß."] 
				},
				{ 
					t: "Mit Donut bestechen & vordrängeln", 
					rem: "donut",
					m: 15, l: 5, a: -10, b: 0, 
					r: "Du gibst dem Typen vor dir den Donut. Er lässt dich vor. In 15 Minuten bist du satt und entspannt. Ein Hoch auf die Korruption!",
					d: ["Bestechung mit Zuckerguss", "An der Mikrowelle einen Donut gegen einen Platz weiter vorn getauscht. Der Mann hat ihn erst geprüft und dann einen Schritt zurück gemacht. Nudeln, warm, um zwölf."] 
				},
				{ 
					t: "Die Nudeln eiskalt essen", 
					m: 10, l: 0, a: 30, b: 0, 
					r: "Du hast keine Zeit für den Quatsch. Du isst die Nudeln direkt aus dem Kühlschrank. Es dauert nur 10 Minuten, aber dir wird schlecht und du bist furchtbar aggressiv.",
					d: ["Nudeln aus dem Kühlschrank", "Kalte Nudeln gegessen, weil die Schlange vor der Mikrowelle zu lang war. Sie hingen als ein Stück an der Gabel. Danach sollte mich eine Stunde lang niemand ansprechen."] 
				}
			]
		},
		{
			id: "lunch_smalltalk_hell",
			title: "MITTAG: DIE LABERTASCHE",
			text: "Du hast dir ein ruhiges Eckchen in der Küche gesucht. Da setzt sich Sabine (HR) unaufgefordert zu dir. 'Ach, gut dass ich dich treffe! Ich muss dir unbedingt von meinem Yoga-Retreat auf Bali erzählen!' Sie holt tief Luft.",
			opts: [
				{ 
					t: "Kopfhörer auf & nicken", 
					req: "headphones",
					m: 30, l: 20, a: -10, b: 0, 
					r: "Du hörst sanften Death Metal, während Sabine 30 Minuten stumm ihren Mund bewegt. Du hast entspannt gegessen und sie denkt, du bist ein toller Zuhörer.",
					d: ["Death Metal auf Bali", "Sabine hat mir beim Essen von ihrem Yoga-Urlaub erzählt. Ich hatte Musik auf den Ohren und habe genickt, wenn sie atmete. Ich sei ein toller Zuhörer, stand danach auf einem Zettel an meinem Monitor."] 
				},
				{ 
					t: "'Mir ist schlecht!'", 
					m: 5, l: 0, a: 20, b: 10, 
					r: "Du rennst nach 5 Minuten aufs Klo und lässt dein Essen stehen. Du hast die Pause abgebrochen. Du hungerst und bist wütend auf dich selbst.",
					d: ["Mir ist schlecht", "Vor Sabines Bali-Urlaub auf die Toilette geflohen, nach fünf Minuten. Das Essen stand noch am Tisch. Ich habe durch den Türspalt gesehen, wie sie danebensaß und wartete."] 
				},
				{ 
					t: "Höflich zuhören", 
					m: 40, l: 15, a: 15, b: 0, 
					r: "Du nickst 40 Minuten lang. Du kennst jetzt die Namen aller Straßenhunde auf Bali und ihr Seelentier. Dein Gehirn ist Matsch.",
					d: ["Die Straßenhunde von Bali", "Vierzig Minuten Bali mit Sabine. Die Hunde heißen Ketut, Wayan und Brigitte. Mein Seelentier ist angeblich ein Dachs, ich hatte nicht gefragt."] 
				}
			]
		},
		{
			id: "lunch_slow_delivery",
			title: "MITTAG: LIEFERANDO-DRAMA",
			text: "Du hast dir eine Pizza bestellt. Die App sagt: 'Noch 2 Minuten'. Aber der GPS-Punkt des Fahrers kreist seit 20 Minuten wild um den Firmenblock. Er findet den Eingang nicht.",
			opts: [
				{ 
					t: "Stur am Fenster warten", 
					m: 45, l: 10, a: 20, b: 0, 
					r: "Nach satten 45 Minuten steht er endlich da. Du hast deine komplette Pause mit Warten und Fluchen aus dem Fenster verbracht. Dein Magen knurrt bedrohlich.",
					d: ["Noch zwei Minuten", "Eine Pizza bestellt und dem Punkt auf der Karte zugesehen, wie er um das Haus fuhr. Fünfundvierzig Minuten. Einmal habe ich dem Fahrer gewunken, er hat zurückgewunken und ist weitergefahren."] 
				},
				{ 
					t: "Bestellung stornieren & Snack essen", 
					m: 10, l: 5, a: 25, b: 0, 
					r: "Du brichst ab, holst dir einen Schokoriegel aus dem Automaten und arbeitest weiter. Du hast nur 10 Minuten verloren, aber der Hunger macht dich bis Feierabend ungenießbar.",
					d: ["Storniert", "Die Pizza kam nicht, also habe ich sie abbestellt und einen Riegel gegessen. Als ich in das Papier biss, klingelte es unten."] 
				},
				{ 
					t: "Ihn draußen suchen gehen", 
					m: 30, l: -10, a: 15, b: 0, 
					r: "Du irrst 30 Minuten durch den Nieselregen, bis du ihn zwei Straßen weiter findest. Die Pizza ist lauwarm und du bist völlig außer Atem. Schlimmste Pause ever.",
					d: ["Zwei Straßen weiter", "Den Pizzaboten gesucht, eine halbe Stunde im Nieselregen. Er stand vor der Fahrschule. Wir haben uns beide sehr gefreut. Die Pizza war lauwarm und an einer Seite zusammengeklappt."] 
				}
			]
		},
		{
			id: "lunch_boss_table",
			title: "MITTAG: DER CHEF-TISCH",
			text: "Die Kantine ist brechend voll. Der einzige freie Platz ist direkt gegenüber von Dr. Wichtig. Er winkt dir zu: 'Müller! Kommen Sie her, leisten Sie mir Gesellschaft!'",
			opts: [
				{ 
					t: "Umkehren und im Serverraum essen", 
					rep: { "Dr. Wichtig": -10 },
					m: 25, l: 15, a: -5, b: 15, 
					r: "Du tust so, als hättest du ihn nicht gesehen. Du versteckst dich 25 Minuten im dunklen Serverraum. Friedlich, aber der Chef hat deine Flucht genau bemerkt.",
					d: ["Im Dunkeln gegessen", "Der einzige freie Platz war gegenüber von Dr. Wichtig. Ich habe ihn übersehen, so gut es ging, und im Serverraum gegessen. Er hatte noch gewunken, mit der Gabel."] 
				},
				{ 
					t: "Hinsetzen & Mentoring ertragen", 
					rep: { "Dr. Wichtig": 15 },
					m: 45, l: -10, a: 20, b: -20, 
					r: "Du sitzt 45 Minuten gerade wie ein Brett, während er dir von seinen Golf-Erfolgen erzählt. Dein Essen bleibt unverdaut im Magen liegen. Stress pur, aber gut für die Karriere.",
					d: ["Golf", "Dr. Wichtig hat mir beim Essen von seinem Golf erzählt, Loch für Loch. Ich habe gerade gesessen, eine Dreiviertelstunde. Bei Loch vierzehn hatte er Wind."] 
				},
				{ 
					t: "Essen runterschlingen & flüchten", 
					rep: { "Dr. Wichtig": -5 },
					m: 15, l: 0, a: 25, b: 5, 
					r: "Du atmest dein Schnitzel in Rekordzeit ein. 'Muss an den Server, Chef!' Er guckt irritiert auf deine leeren Teller. Du hast Sodbrennen für den Rest des Tages.",
					d: ["Schnitzel, eingeatmet", "Bei Dr. Wichtig am Tisch in vier Minuten gegessen und zum Server gemusst. Er war noch bei der Serviette. Das Schnitzel ist seitdem unterwegs."] 
				}
			]
		},
		{
			id: "lunch_mandatory_walk",
			title: "MITTAG: DIE ZWANGS-RUNDE",
			text: "Du willst gerade reinbeißen, da greift dich der agile Projektleiter am Arm. 'So Müller, genug gesessen! Wir machen jetzt den 'Healthy-Brain-Walk' um den Block! Kommen Sie, frische Luft macht produktiv!'",
			opts: [
				{ 
					t: "Dem Gruppenzwang nachgeben und mitlaufen", 
					m: 40, l: -15, a: 15, b: -5, 
					r: "Du latscht 40 Minuten im Stechschritt durchs Industriegebiet. Du kommst verschwitzt zurück, hast Blasen an den Füßen und bist hungriger als vorher. Aber das Team liebt dich.",
					d: ["Healthy-Brain-Walk", "Vierzig Minuten durch das Industriegebiet marschiert, für das Gehirn. Ich habe jetzt eine Blase links. Vor dem Reifenhandel haben wir gemeinsam ausgeatmet."] 
				},
				{ 
					t: "Auf halber Strecke abseilen", 
					m: 20, l: 10, a: -5, b: 5, 
					r: "Als er nicht guckt, biegst du heimlich zum Dönerladen ab. 20 Minuten später sitzt du mit warmem Essen auf einer Bank. Hoffentlich merkt er nicht, dass du fehlst.",
					d: ["Links abgebogen", "Beim gemeinsamen Spaziergang war an der Ecke der Döner-Laden, und niemand sah her. Zwanzig Minuten später kam die Gruppe an meiner Bank vorbei. Ich habe den Döner hinter dem Rücken gehalten."] 
				},
				{ 
					t: "Aggressiv ablehnen", 
					m: 5, l: 0, a: 10, b: 15, 
					r: "Du reißt dich los. 'Ich werde nicht fürs Spazierengehen bezahlt!' Er nennt dich im Intranet einen 'Bremser der Unternehmenskultur'. Du bist in 5 Minuten wieder am PC.",
					d: ["Nicht fürs Spazieren bezahlt", "Mich geweigert, für mein Gehirn um den Block zu laufen. Im Intranet stehe ich jetzt als 'Bremser der Unternehmenskultur'. Unter dem Beitrag sind neun Daumen, ich weiß nicht, für wen."] 
				}
			]
		},
		{ 
			id: "lunch_throat_singing", 
			title: "MITTAG: KULTURELLE PAUSE", 
			text: "HR hat sich für den 'Diversity Lunch' etwas Besonderes ausgedacht. In der Mitte der Kantine sitzt eine mongolische Kehlkopfgesang-Band und brummt extrem laut. Die Tische vibrieren. Niemand traut sich, etwas zu sagen.", 
			opts: [ 
				{  
					t: "Einfach mitbrummen",  
					m: 45, l: -10, a: -15, b: 15,  
					r: "Du schließt die Augen und stimmst in das tiefe 'Ooooommmm' ein. Die Vibrationen lösen deine Verspannungen. Die Kollegen vom Vertrieb starren dich verstört an. Es ist dir vollkommen gleichgültig. Du bist eins mit dem Server.",
					d: ["Ooooommmm", "In der Kantine saß eine mongolische Kehlkopfgesang-Gruppe, und ich habe mitgebrummt. Es löst etwas zwischen den Schulterblättern. Der Vertrieb hat sein Tablett genommen und sich umgesetzt."]  
				}, 
				{  
					t: "Fluchtartig den Raum verlassen",  
					m: 30, l: 5, a: 10, b: 0,  
					r: "Das ist dir einfach zu wild für eine Mittagspause. Du drehst auf dem Absatz um, kaufst dir am Kiosk ein trockenes Käsebrötchen und isst es frierend auf dem Parkplatz. Wenigstens hast du dort deine absolute Ruhe.",
					d: ["Käsebrötchen, draußen", "Vier Männer haben in der Kantine so tief gesungen, dass die Suppe Ringe machte. Ich habe auf dem Parkplatz gegessen. Man hörte es auch dort, im Boden."]  
				}, 
				{  
					t: "Noise-Cancelling Kopfhörer aufsetzen", 
					req: "headphones", 
					m: 30, l: -15, a: -10, b: 0,  
					r: "Du drückst den Knopf und die Welt verstummt. Du siehst nur noch vier wild gestikulierende Männer in traditioneller Tracht, während du ungestört deine Nudeln kaust.",
					d: ["Ohne Ton", "Diversity Lunch mit Kehlkopfgesang, ich hatte die Kopfhörer auf. Vier Männer, sehr bewegt, und kein Laut. Mein Glas ist dabei langsam über den Tisch gewandert."]  
				} 
			] 
		},
		{ 
			id: "lunch_chili_war", 
			title: "MITTAG: KAMPF UMS CHILI", 
			text: "In der Kantine gibt es das legendäre Chili con Carne. Es ist nur noch eine Kelle im Topf. Vertriebsleiter Markus steht neben dir und knurrt: 'Ich hatte heute drei Deals. Ich brauche das.'", 
			opts: [ 
				{  
					t: "Ihn zur Seite schieben und nehmen", 
					rep: { "Markus": -15 }, 
					m: 30, l: -10, a: 5, b: 5,  
					r: "IT-Priorität sticht Vertrieb! Du sicherst dir rücksichtslos die letzte Kelle. Das Chili ist absolut himmlisch und wärmt deine Seele. Markus starrt dir mit zusammengekniffenen Augen hasserfüllt beim Kauen zu. Das war es wert.",
					d: ["Die letzte Kelle", "Es war noch eine Kelle Chili im Topf, und Markus hatte drei Deals. Ich hatte die Kelle. Er hat mir beim Essen gegenübergesessen und jeden Löffel mitverfolgt."]  
				}, 
				{  
					t: "Gesundes Sandwich auspacken", 
					rem: "sandwich", 
					m: 30, l: -15, a: -5, b: 0,  
					r: "'Gönn dir, Markus. Du siehst blass aus.' Du öffnest deinen Rucksack und beißt genüsslich in dein eigenes, perfektes Pastrami-Sandwich. Er ist völlig perplex von deiner Großzügigkeit, während du auf Wolke sieben kaust.",
					d: ["Gönn dir, Markus", "Markus die letzte Kelle Chili überlassen und mein Pastrami ausgepackt. Er hat sich bedankt und dann das Sandwich gesehen. Danach hat ihm das Chili nicht mehr geschmeckt."]  
				}, 
				{  
					t: "Extrem laut über den Topf niesen",  
					m: 20, l: 0, a: -5, b: 15,  
					r: "'Haaaa-tschi!' Du fälschst einen massiven, feuchten Nieser direkt über dem Topf. Markus weicht angewidert zurück und verliert den Appetit. Du hast das Chili für dich allein, aber HR wird garantiert von diesem Vorfall hören.",
					d: ["Haaaa-tschi", "Über dem Chili geniest, damit es mir gehört. Es war gespielt, aber gut gespielt. Ich habe allein gegessen, der ganze Topf, der ganze Tisch."]  
				} 
			] 
		},
		{ 
			id: "lunch_fish_microwave", 
			title: "MITTAG: BIO-WAFFE", 
			text: "Auf halbem Weg zur Mikrowelle trifft dich eine Wand aus Gestank. Azubi Kevin macht sich Kabeljau vom Vortag in der Mikrowelle warm. Der Geruch brennt regelrecht in den Augen.", 
			opts: [ 
				{  
					t: "Den Stecker der Mikrowelle ziehen", 
					rep: { "Kevin": -10 }, 
					m: 30, l: -5, a: 5, b: 0,  
					r: "Du gehst stumm zur Mikrowelle und ziehst den Stecker. 'Fisch ist ein Kündigungsgrund, Kevin. Lern die ungeschriebenen Gesetze.' Du isst dein eigenes Essen heute kalt, aber immerhin musst du nicht in dieser Wolke atmen.",
					d: ["Ungeschriebene Gesetze", "Kevin hat Kabeljau in der Mikrowelle gemacht. Ich habe den Stecker gezogen und ihm das erste ungeschriebene Gesetz erklärt. Er hat es aufgeschrieben. Mein Essen blieb kalt."]  
				}, 
				{  
					t: "Das Gebäude würgend verlassen",  
					m: 45, l: 0, a: 10, b: 0,  
					r: "Der Gestank triggert deinen Fluchtreflex. Du stürmst aus dem Gebäude und holst dir beim Imbiss um die Ecke einen viel zu teuren Döner. Das kostet Geld und Zeit, bewahrt dich aber vor einem handfesten Trauma.",
					d: ["Weg vom Kabeljau", "Kevins Fisch hat mich aus dem Haus getrieben. Der Döner kostete sieben Euro neunzig. Ich habe ihn mit dem Gesicht zum Wind gegessen."]  
				}, 
				{  
					t: "Mit dem Feuerlöscher lüften", 
					req: "fire_ext", 
					m: 10, l: 0, a: -5, b: 10,  
					r: "ZISCH! Ein kurzer, harter CO2-Sprühstoß direkt in die Küche vertreibt nicht nur den beißenden Fischgeruch, sondern treibt auch Kevin hustend in den Flur. Das ist zweifellos aggressiv, aber absolut effektiv für das Raumklima.",
					d: ["Mit dem Feuerlöscher gelüftet", "Gegen Kevins Kabeljau half ein kurzer Stoß aus dem Feuerlöscher. Kevin kam hustend heraus, weiß bis zu den Augenbrauen. Es roch dann nach nichts mehr, auch das Essen."]  
				} 
			] 
		},
		{ 
			id: "lunch_tupperware", 
			title: "MITTAG: DAS RELIKT", 
			text: "Ganz hinten im Kühlschrank steht eine Tupperdose ohne Namen. Der Inhalt ist unkenntlich, grau-grünlich, extrem aufgebläht und bewegt sich scheinbar ganz leicht. Ein eigenes Ökosystem.", 
			opts: [ 
				{  
					t: "Mit Panzertape versiegeln", 
					req: "tape", 
					m: 15, l: -5, a: 0, b: 5,  
					r: "Du holst deine treue Rolle Panzertape heraus und wickelst präventiv drei dicke Schichten um die Dose, damit sie nicht platzt. Du fühlst dich wie ein Bombenentschärfer. Das Problem ist für die Nachwelt gesichert.",
					d: ["Drei Lagen Klebeband", "Hinten im Kühlschrank bläht sich eine Dose ohne Namen. Ich habe sie mit Panzertape umwickelt, dreimal, ganz langsam. Sie gibt noch Geräusche von sich, aber dumpf."]  
				}, 
				{  
					t: "Den Deckel mutig öffnen",  
					m: 30, l: 10, a: 15, b: 10,  
					r: "PFFFFT! Ein übler, säuerlicher Überdruck entweicht zischend in den Raum. Dir wird sofort extrem schlecht, dein Magen dreht sich um und deine gesamte Mittagspause ist gelaufen. Du musst dich dringend am offenen Fenster setzen.",
					d: ["Der Deckel ging leicht auf", "Eine Dose ohne Namen geöffnet, die sich schon gewölbt hatte. Danach saß ich lange am offenen Fenster. Egon ging unten vorbei und sah hoch, er roch es auch."]  
				}, 
				{  
					t: "Egon per Eil-Ticket rufen", 
					rep: { "Egon": 5 }, 
					m: 30, l: -10, a: -5, b: 0,  
					r: "Das ist ein Fall fürs Facility Management. Egon rückt mit dicken Arbeitshandschuhen an. Er packt das verfluchte Ding und entsorgt es fluchend im Sondermüll. Ein wahrer Team-Effort, der die Abteilung rettet.",
					d: ["Sondermüll", "Egon gerufen wegen einer Tupperdose, die sich bewegte. Er kam mit den dicken Handschuhen und trug sie hinaus wie ein Nest. Im Treppenhaus hat er mit ihr geredet."]  
				} 
			] 
		},
		{ 
			id: "lunch_kicker_bros", 
			title: "MITTAG: ALPHA-TURNIER", 
			text: "Du willst in Ruhe sitzen, aber die Bros vom Vertrieb zerren dich an den Tischkicker. 'Komm schon, IT! Zeig mal, ob du auch analoge Reflexe hast!' Sie grinsen herablassend.", 
			opts: [ 
				{  
					t: "Den Ball einstecken und weggehen",  
					m: 15, l: -5, a: 10, b: 5,  
					r: "Du sagst kein einziges Wort, greifst mitten im Spiel in das Feld, nimmst den Ball, steckst ihn in deine Tasche und gehst entspannt dein Brot essen. Ultimative Dominanz. Sie schauen dir völlig fassungslos hinterher.",
					d: ["Den Ball eingesteckt", "Der Vertrieb wollte mich zum Tischkicker zwingen. Ich habe den Ball genommen und bin essen gegangen. Er liegt neben mir. Von drüben höre ich, wie sie es mit einer Nuss versuchen."]  
				}, 
				{  
					t: "Energy Drink exen und sie vernichten", 
					rem: "energy", 
					m: 30, l: -15, a: -10, b: 5,  
					r: "Das Taurin kickt heftig. Deine Reaktionen verzehnfachen sich. Du spielst wie ein entfesselter Gott und vernichtest sie 10:0. Sie stehen schweigend und gedemütigt da. Die Ehre der IT strahlt heller denn je.",
					d: ["Zehn zu null", "Einen Energy Drink getrunken und den Vertrieb am Kicker geschlagen, zehn zu null. Der Torwart hat sich danach einmal um sich selbst gedreht, von allein."]  
				}, 
				{  
					t: "Absichtlich extrem schlecht spielen",  
					m: 30, l: -5, a: 5, b: 0,  
					r: "Du hast absolut keine Lust auf diesen Wettbewerb. Du schießt absichtlich drei peinliche Eigentore. Sie verlieren sofort jeglichen Respekt und das Interesse an dir. Für den Rest des Jahres lassen sie dich in Ruhe.",
					d: ["Drei Eigentore", "Beim Kickern absichtlich verloren, damit sie mich in Ruhe lassen. Das dritte Eigentor war gar keine Absicht. Sie haben mir auf die Schulter geklopft und jemand anderen gesucht."]  
				} 
			] 
		},
		{ 
			id: "lunch_mettigel", 
			title: "MITTAG: ROHE GEFAHR", 
			text: "Frau Elster hat Geburtstag und einen traditionellen 'Mettigel' in die ungekühlte Teeküche gestellt. Es ist Hochsommer. Er steht da seit 4 Stunden.", 
			opts: [ 
				{  
					t: "Lieber Schokolade aus dem Vorrat essen", 
					rem: "chocolate", 
					m: 30, l: -15, a: -5, b: 0,  
					r: "Du riskierst nicht dein Leben für einen Büro-Snack. Du ignorierst die tickende biologische Zeitbombe und greifst stattdessen zu deinem eigenen, haltbaren Zucker-Vorrat. Sicher ist sicher.",
					d: ["Vier Stunden Hochsommer", "Frau Elster hatte Geburtstag und einen Mettigel in die Küche gestellt, ohne Kühlung. Ich habe meine eigene Schokolade gegessen. Der Igel hatte schon Glanz auf den Zwiebeln."]  
				}, 
				{  
					t: "Ein großes Stück davon essen",  
					m: 45, l: 20, a: 10, b: 0,  
					r: "Das Fleisch schmeckt überraschend gut. Keine 20 Minuten später liegst du schweißgebadet auf der Firmen-Toilette und flehst um Erlösung.",
					d: ["Er schmeckte gut", "Vom Mettigel ein großes Stück genommen, er stand seit vier Stunden in der Hitze. Zwanzig Minuten später lag ich auf den Fliesen und habe Frau Elster gratuliert, durch die Tür."]  
				}, 
				{  
					t: "Den Igel in den Müll werfen", 
					rep: { "Frau Elster": -20 }, 
					m: 15, l: 0, a: 5, b: 15,  
					r: "Du bewahrst die gesamte Firma vor einer sicheren Salmonellen-Welle und versenkst das Fleisch. Frau Elster erwischt dich dabei und weint bittere Tränen, weil 'niemand in diesem Haus ihre traditionelle Handarbeit schätzt'.",
					d: ["Der Igel im Müll", "Frau Elsters Mettigel weggeworfen, bevor ihn jemand essen konnte. Sie stand in der Tür. Niemand schätze ihre Handarbeit, sagte sie. Die Olivenaugen sahen noch aus dem Eimer."]  
				} 
			] 
		},
		{ 
			id: "lunch_nap_attack", 
			title: "MITTAG: UNTERBROCHENER SCHLAF", 
			text: "Du liegst auf der Couch im dunklen Pausenraum und schläfst fast ein. Die Tür fliegt auf. Chantal macht das extrem grelle Licht an und nimmt lautstark Sprachnachrichten auf.", 
			opts: [ 
				{  
					t: "Aufstehen und sie anknurren", 
					rep: { "Chantal": -10 }, 
					m: 15, l: 5, a: 15, b: 0,  
					r: "Dein Puls schießt von null auf hundert. 'RAUS!', brüllst du mit rauer, kratziger Schlafmangel-Stimme. Sie lässt ihr Handy fallen und rennt weg. Dein Revier ist verteidigt, aber du bist jetzt hellwach und furchtbar wütend.",
					d: ["Raus!", "Fast geschlafen, dann kam Chantal mit Licht und Sprachnachrichten in den Pausenraum. Ich habe 'Raus!' gebrüllt. Ihr Telefon lag noch da und hat aufgenommen."]  
				}, 
				{  
					t: "Stressball an den Lichtschalter werfen", 
					req: "stressball", 
					m: 30, l: -10, a: -5, b: 5,  
					r: "ZACK! Ein perfekter, blinder Wurf. Der Ball knallt auf den Schalter und das Licht geht aus. Chantal quiekt panisch auf und flüchtet vor dem vermeintlichen 'Poltergeist'. Du sinkst grinsend zurück in den Schlaf.",
					d: ["Poltergeist", "Chantal machte im Pausenraum das Licht an, und ich habe im Liegen den Stressball geworfen. Schalter getroffen, dunkel. Sie hat geschrien und erzählt jetzt, dass es hier spukt."]  
				}, 
				{  
					t: "Mit Panzertape eine Schlafmaske bauen", 
					req: "tape", 
					m: 45, l: -15, a: 5, b: 0,  
					r: "Streiten kostet nur Energie. Du reißt dir Tape ab und klebst es dir als Maske über die Augen. Chantal macht ein kicherndes Foto von dir für Instagram, aber das ist dir egal – du kannst weiter schlafen.",
					d: ["Schlafmaske", "Mir im Pausenraum die Augen mit Panzertape verklebt, weil Chantal das Licht anließ. Geschlafen habe ich gut. Die Augenbrauen kamen beim Abziehen nicht ganz mit."]  
				} 
			] 
		},
		{ 
			id: "lunch_teambuilding_pizza", 
			title: "MITTAG: DIE PIZZA-FALLE", 
			text: "Der CEO hat Pizza bestellt! Es ist eine Falle: Während alle kauen, schaltet er den Beamer an. 'Lasst uns über die neuen KPIs im Ticket-System sprechen!'", 
			opts: [ 
				{  
					t: "Mit vollem Mund gegen KPIs argumentieren", 
					rep: { "Dr. Wichtig": 10 }, 
					m: 60, l: 10, a: 10, b: 5,  
					r: "Dir platzt der Kragen. Mit vollem Mund fängst du an, die neuen Regeln hart zu kritisieren. Die Kollegen rollen genervt mit den Augen. Deine Erholungs-Pause ist dahin, aber der CEO schätzt deinen 'leidenschaftlichen Einsatz'.",
					d: ["Mit vollem Mund", "Die Pizza war eine Falle, es ging um Kennzahlen. Ich habe dagegen gesprochen, kauend. Ein Stück Paprika ist auf Folie vier gelandet. Dr. Wichtig nannte es Leidenschaft."]  
				}, 
				{  
					t: "Windows-95-Handbuch aufschlagen und lesen",
					req: "manual", 
					m: 45, l: -10, a: 0, b: -5,  
					r: "Du schlägst den dicken Wälzer auf und tust so, als würdest du antike Netzwerk-Protokolle studieren. Der Chef respektiert diese 'eigenverantwortliche Weiterbildung' und lässt dich mit seinen lästigen Fragen völlig in Ruhe.",
					d: ["Eigenverantwortliche Weiterbildung", "Während der Kennzahlen das Windows-95-Handbuch aufgeschlagen und gelesen. Dr. Wichtig hat genickt und mich nichts gefragt. Kapitel sieben, Drucker, es hat sich kaum etwas geändert."]  
				}, 
				{  
					t: "Zwei Stücke Pizza schnappen und flüchten",  
					m: 15, l: -5, a: 5, b: 10,  
					r: "Die Hit-and-Run-Taktik! Du grapschst dir blitzschnell zwei große Stücke Salami-Pizza und flüchtest in den Serverraum. Das gibt Minuspunkte beim Team-Geist, aber du rettest erfolgreich deine hart verdiente freie Zeit.",
					d: ["Zwei Stück Salami", "Es gab Pizza, und dann ging der Beamer an. Ich hatte schon zwei Stücke in der Hand und war an der Tür. Im Serverraum habe ich sie auf einem Switch warm gehalten."]  
				} 
			] 
		},
		{ 
			id: "lunch_fridge_thief", 
			title: "MITTAG: DER DIEB", 
			text: "Jemand klaut in letzter Zeit Essen. Du hast dir einen teuren Schokopudding mitgebracht und hast Angst, ihn unbewacht im Kühlschrank zu lassen.", 
			opts: [ 
				{  
					t: "Falschen Zettel draufkleben",  
					m: 30, l: -10, a: -5, b: 0,  
					r: "Du nimmst einen Post-it und schreibst in krakeliger Schrift 'Medizinische Stuhlprobe - Dr. Wichtig' darauf. Niemand im ganzen Gebäude wagt es, das Ding auch nur anzusehen. Pure psychologische Kriegsführung.",
					d: ["Medizinische Probe", "Jemand klaut Essen aus dem Kühlschrank. Auf meinem Schokopudding steht jetzt 'Medizinische Stuhlprobe'. Er hat das ganze Fach für sich."]  
				}, 
				{  
					t: "Verstecken und dem Dieb auflauern",  
					m: 45, l: 10, a: 10, b: 5,  
					r: "Du verbringst deine komplette Pause kniend und lauernd hinter der Tür neben dem Kühlschrank. Dir schlafen die Beine ein, aber der Dieb taucht einfach nicht auf. Du hast deine wertvolle Freizeit völlig umsonst geopfert.",
					d: ["Hinter der Tür", "Eine Mittagspause lang hinter der Küchentür gekniet, um den Essensdieb zu fassen. Niemand kam. Als ich aufstehen wollte, waren die Beine nicht mehr da."]  
				}, 
				{  
					t: "Mit Kabelbindern die Tupperdose sichern", 
					req: "zip_ties", 
					m: 30, l: -10, a: 0, b: 0,  
					r: "Das ist jetzt ein Hochsicherheitstrakt. Du zurrst das Gefäß kreuz und quer zu. Der Dieb müsste schon eine Astschere mitbringen, um da ranzukommen. Dein Pudding ist absolut sicher und schmeckt danach umso besser.",
					d: ["Hochsicherheitspudding", "Meinen Pudding mit Kabelbindern verschnürt, kreuz und quer, wegen des Diebs im Kühlschrank. Er war mittags noch da. Ich brauchte sieben Minuten, um selbst hineinzukommen."]  
				} 
			] 
		},
		{ 
			id: "lunch_server_zen", 
			title: "MITTAG: DER IT-TEMPEL", 
			text: "Im Flur schreien sich zwei Abteilungen an. Du hast keine Kraft mehr für Menschen. Du nimmst dein Essen und gehst in den kühlen Serverraum.", 
			opts: [ 
				{  
					t: "Auf dem Boden sitzen und ins Leere starren",  
					m: 30, l: -10, a: -5, b: 0,  
					r: "Du isst gar nicht. Du setzt dich einfach im Schneidersitz auf den kühlen Gitterboden und starrst ins dunkle Nichts. Dreißig Minuten keine einzige menschliche Stimme.",
					d: ["Dreißig Minuten keine Stimme", "Im Flur wurde geschrien, ich bin in den Serverraum. Dort habe ich auf dem Gitterboden gesessen und nichts getan. Gegessen auch nicht. Vor mir blinkte eine grüne Lampe, und ich war einverstanden."]  
				}, 
				{  
					t: "Kabel entwirren und meditieren", 
					req: "cable", 
					m: 45, l: -15, a: -10, b: 0,  
					r: "Während du langsam isst, ordnest du liebevoll und extrem symmetrisch die Patchkabel im Rack. Das monotone Surren der Lüfter und das rhythmische Blinken der LEDs heilen deine gebrochene Admin-Seele Stück für Stück.",
					d: ["Patchkabel nach Farben", "Mittags im Serverraum die Patchkabel geordnet, Blau zu Blau, und dabei gegessen. Als ich aufsah, war die Pause seit zehn Minuten vorbei. Es sieht aus wie gekämmt."]  
				}, 
				{  
					t: "Einen Donut opfern und entspannen", 
					rem: "donut", 
					m: 30, l: -15, a: -15, b: 0,  
					r: "Kühle, gefilterte Luft, das hypnotische Rauschen schwerer Maschinen und der pure, ungesunde Zucker in deinen Adern. Du hast dich abgekapselt und bist im absoluten SysAdmin-Himmel angekommen.",
					d: ["Donut im kalten Gang", "Zwischen den Racks auf dem Boden gesessen, mit einem Donut, die Lüfter im Rücken. Draußen stritten zwei Abteilungen. Man sah nur die Schatten unter der Tür."]  
				} 
			] 
		},
		{ 
			id: "lunch_cheap_ceo", 
			title: "MITTAG: GEWINNBETEILIGUNG", 
			text: "Der CEO mailt: 'Dank Rekordumsatz gibt die Firma Mittagessen aus!' In der Kantine steht ein Karton von McDonald's. Es gibt EINEN lauwarmen Cheeseburger pro Person. Der Karton ist fast leer.", 
			opts: [ 
				{  
					t: "Azubi Kevin den Vortritt lassen", 
					rep: { "Kevin": 5 }, 
					m: 5, l: 0, a: 10, b: 0,  
					r: "Du trittst zurück und überlässt dem hungrigen Azubi das letzte Essen. Du lächelst tapfer, aber diese bodenlose, respektlose Unverschämtheit der reichen Geschäftsführung lässt dein Blut förmlich kochen.",
					d: ["Kevin hatte Hunger", "Rekordumsatz, und dafür gab es einen Cheeseburger pro Person, lauwarm, aus einem Karton. Den letzten habe ich Kevin gelassen. Er hat ihn halbiert und mir die Gurke gegeben."]  
				}, 
				{  
					t: "Dein Gourmet-Sandwich auspacken", 
					rem: "sandwich", 
					m: 30, l: -15, a: -10, b: 0,  
					r: "Du ziehst dich demonstrativ aus dem Gerangel zurück und beißt grinsend in dein exzellentes Pastrami-Sandwich. Während sich die anderen um traurige Reste streiten, bist du dem System meisterhaft entkommen.",
					d: ["Pastrami neben dem Karton", "Die Gewinnbeteiligung war ein Karton mit Cheeseburgern. Ich habe mein eigenes Sandwich ausgepackt, direkt daneben. Der Karton war schon leer, sie haben noch hineingesehen."]  
				}, 
				{  
					t: "Letzten Burger vor Markus wegschnappen", 
					rep: { "Markus": -5 }, 
					m: 10, l: -5, a: 15, b: 0,  
					r: "Überleben des Stärkeren! Du sicherst dir das lauwarme Patty. Es schmeckt nach purem Geiz und Enttäuschung, aber wenigstens hast du diesen kleinen, primitiven Machtkampf gegen den arroganten Vertriebsleiter gewonnen.",
					d: ["Der letzte Burger", "Markus und ich haben beide nach dem letzten Gewinnbeteiligungs-Burger gegriffen. Meiner. Er war lauwarm und an einer Seite nass, und ich habe ihn vor Markus ganz aufgegessen."]  
				} 
			] 
		},
		{
			id: "lunch_sponsorenlauf",
			title: "MITTAG: DAS BUFFET DER PARTNER",
			text: "In der Kantine ist ein Buffet aufgebaut: 'Kostenlos für alle Mitarbeitenden - präsentiert von unserem neuen IT-Dienstleister!' Es gibt Rinderfilet, drei Sorten Dessert und einen Aufsteller mit dem Logo einer Firma, die letzte Woche ein Angebot für die Ablösung der internen IT abgegeben hat. Also für deine Ablösung.",
			opts: [
				{
					t: "Demonstrativ am Buffet vorbeigehen",
					m: 30, l: 0, a: 20, b: -10,
					r: "Du holst dir ein Brötchen aus dem Automaten und isst es sichtbar neben dem Aufsteller. Eine Geste, die niemand versteht außer dir - und dem Vertriebler, der sie sehr wohl versteht und dich fortan meidet. Hunger und Haltung sind selten dasselbe.",
					d: ["Brötchen neben dem Aufsteller", "Der Dienstleister, der meine Stelle übernehmen möchte, hat ein Buffet spendiert. Ich habe ein Brötchen aus dem Automaten gegessen, direkt neben seinem Logo. Nur er hat es verstanden."]
				},
				{
					t: "Den Vertriebler in ein Fachgespräch verwickeln",
					m: 60, l: -10, a: 10, b: -15,
					r: "Du fragst nach Migrationspfaden, Altsystem-Schnittstellen und der Betreuung von Fachanwendungen aus 2009. Nach vierzig Minuten ist er sichtlich zermürbt und du kennst ihre Schwachstellen. Das Essen hast du komplett verpasst. Aber du hast Munition.",
					d: ["Fragen an den Dienstleister", "Den Vertreter der Firma, die uns ablösen will, vierzig Minuten nach Altsystemen gefragt. Er hatte Schweiß auf der Lippe. Gegessen habe ich nichts, aber ich habe zwei Seiten Notizen."]
				},
				{
					t: "Alles fotografieren und Frau Elster schicken",
					m: 20, l: 0, a: -5, b: -20,
					r: "Du dokumentierst das Buffet wie ein Gutachter und schickst die Bilder an die Buchhaltung mit der Frage nach der Zuwendungsgrenze. Frau Elsters Antwort kommt binnen Minuten: 'Ich übernehme.' Am Nachmittag wird das Buffet 'aus formalen Gründen' abgebaut. Der Dienstleister hat noch nichts verkauft und schon einen Feind.",
					d: ["Ich übernehme", "Das Buffet des Dienstleisters fotografiert und Frau Elster nach der Zuwendungsgrenze gefragt. 'Ich übernehme', schrieb sie. Eine Stunde später wurde das Rinderfilet hinausgerollt."]
				},
				{
					t: "Kostenlos ist kostenlos - zugreifen",
					m: 45, l: 10, a: -15, b: 30,
					r: "Das Filet ist hervorragend, und genau in dem Moment, in dem du dir nachnimmst, macht der Vertriebler des Dienstleisters ein Foto 'für die Doku'. Es taucht später in seiner Präsentation auf, Folie 12: 'Die IT-Abteilung freut sich bereits auf die Zusammenarbeit.' Dr. Wichtig hat diese Folie gesehen.",
					d: ["Folie 12", "Beim Buffet des Dienstleisters zugegriffen, zweimal. Jemand hat ein Foto gemacht. Ich bin jetzt auf Folie 12 und freue mich dort auf die Zusammenarbeit, mit Filet im Mund."]
				}
			]
		},
		{
			id: "lunch_thermomix",
			title: "MITTAG: DIE VORFÜHRUNG",
			text: "Jemand aus der Verwaltung hat einen Küchen-Vollautomaten mitgebracht und kocht damit in der Teeküche für alle. Es riecht fantastisch. Es gibt aber einen Haken: Das Gerät hängt an der einzigen freien Steckdose der Küche - und der Kühlschrank mit dem Insulin einer Kollegin an einer Mehrfachleiste, die dadurch spürbar warm wird.",
			opts: [
				{
					t: "Erst die Stromverteilung retten, dann essen",
					m: 30, l: -10, a: 5, b: -10,
					r: "Du legst ein Verlängerungskabel aus dem Flur, hängst das Gerät auf einen eigenen Stromkreis und beschriftest die Kühlschrank-Leitung. Zehn Minuten Arbeit in der Pause - und ein Teller, der noch warm ist, als du dich endlich setzt. Niemand hat gemerkt, dass hier gerade etwas nicht passiert ist.",
					d: ["Eine zweite Leitung", "In der Teeküche wurde gekocht, und die Leiste, an der der Kühlschrank hing, war warm. Ich habe ein Kabel aus dem Flur gelegt. Mein Teller stand so lange auf der Fensterbank, mit einem zweiten Teller darüber."]
				},
				{
					t: "Die Vorführung abbrechen lassen",
					m: 15, l: 0, a: 30, b: 0,
					r: "Du ziehst den Stecker und erklärst die Leitungslage. Fachlich unangreifbar, sozial eine Katastrophe: Zwölf hungrige Menschen sehen zu, wie ihr Mittagessen halbgar erkaltet, und die Verwaltungskollegin packt wortlos ein. Du hast recht. Du isst allein.",
					d: ["Halbgar", "Einer Kollegin mitten im Kochen den Stecker gezogen, wegen der Stromleiste. Ich habe es erklärt. Zwölf Leute hatten die Löffel schon in der Hand. Ich saß dann allein am Vierertisch."]
				},
				{
					t: "Mitessen, das regelt sich schon",
					m: 45, l: 15, a: 10, b: 25,
					r: "Das Essen ist ausgezeichnet. Die Mehrfachleiste gibt um 13:40 Uhr auf, der Kühlschrank steht zwei Stunden unbemerkt still, und die Frage, warum die IT das nicht gesehen hat, wird von genau der Kollegin gestellt, deren Medikament darin lag. Es ist noch einmal gutgegangen. Der Satz 'die IT hat mitgegessen' bleibt trotzdem im Raum.",
					d: ["Die IT hat mitgegessen", "In der Teeküche wurde für alle gekocht, und ich habe zweimal genommen. Um 13:40 Uhr war der Kühlschrank aus, darin lag Insulin. Es ging gut aus. Ich habe trotzdem nicht mehr nach dem Rezept gefragt."]
				}
			]
		},
		{
			id: "lunch_gruppenfoto",
			title: "MITTAG: DAS GRUPPENFOTO",
			text: "Chantal fängt dich mit dem Teller in der Hand ab: 'Wir machen JETZT das Team-Foto für die Karriereseite! Alle sind schon draußen im Innenhof!' Draußen sind es sechs Grad. Dein Essen ist warm. Beides wird sich in den nächsten zwanzig Minuten ändern.",
			opts: [
				{
					t: "Kevin vorschicken, er hat mehr Haare",
					m: 10, l: 10, a: 0, b: 10,
					r: "Kevin ist begeistert und steht auf dem finalen Bild in der vordersten Reihe, Bildunterschrift: 'Unsere IT'. Er ist im dritten Lehrmonat. Auf der Karriereseite ist er jetzt das Gesicht deiner Abteilung, und zwei Bewerbungen kommen mit der Anrede 'Sehr geehrter Herr Kevin' herein.",
					d: ["Herr Kevin", "Zum Gruppenfoto habe ich Kevin geschickt. Er steht ganz vorn, darunter 'Unsere IT'. Heute kam eine Bewerbung: 'Sehr geehrter Herr Kevin'. Er hat sie ausgedruckt."]
				},
				{
					t: "Mit Kopfhörern so tun, als hättest du nichts gehört",
					req: "headphones",
					m: 5, l: 15, a: -15, b: 5,
					r: "Der älteste Trick des Großraumbüros, ausgeführt mit der Ruhe eines Profis: Blick auf den Bildschirm, Kopfhörer auf, leicht im Takt nickend. Chantal winkt zweimal, zuckt mit den Schultern und zieht weiter. Du isst warm, in Frieden, und niemand kann dir etwas vorwerfen. Nur du weißt, dass du jedes Wort gehört hast.",
					d: ["Leicht im Takt genickt", "Chantal wollte mich für das Gruppenfoto holen, ich hatte die Kopfhörer auf. Es lief nichts. Sie hat zweimal gewunken, und ich habe genickt, im Takt von gar nichts."]
				},
				{
					t: "Mitkommen und mitlächeln",
					m: 40, l: -5, a: 20, b: -10,
					r: "Zwanzig Minuten Innenhof, achtzig Aufnahmen, weil Markus auf jeder blinzelt. Dein Essen ist kalt, deine Finger sind klamm, und auf dem finalen Bild stehst du hinten links halb hinter Kevin. Auf der Karriereseite steht darunter: 'Ein Team, das zusammenhält.'",
					d: ["Achtzig Aufnahmen", "Zwanzig Minuten im Innenhof bei sechs Grad, für ein Foto. Markus blinzelt auf jedem. Ich stehe hinten links, man erkennt mich am Ohr."]
				},
				{
					t: "Ablehnen - Pause ist Pause",
					m: 5, l: 5, a: -10, b: 20,
					r: "Du isst in Ruhe zu Ende. Auf dem Foto fehlt die IT vollständig - was niemandem auffällt, bis Dr. Wichtig es sechs Wochen später auf der fertigen Karriereseite bemerkt und in der Abteilungsrunde fragt, ob 'die IT sich nicht als Teil des Teams sieht'. Die Frage klingt harmlos. Sie ist es nicht.",
					d: ["Das Foto ohne die IT", "Nicht mit aufs Gruppenfoto gegangen, mein Essen war warm. Durch das Fenster sah ich sie draußen aufrücken, bis keine Lücke mehr war. Das ging recht schnell."]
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
    title: "MITTAG: DER MUSKELKATER",
    text: "Zehn Kilometer sind gestern deutlich weiter gewesen als in der Ankündigung. Die Treppe ins Erdgeschoss hast du heute im Seitwärtsschritt genommen. In der Kantine winkt die Laufgruppe schon von weitem, und einer hält zwei Paar Schuhe hoch.",
    opts: [
        { t: "Wieder mitlaufen", m: 45, l: -10, a: 10, b: 0,
          r: "Du läufst wieder. Nach vier Kilometern hört der Schmerz auf und wird zu etwas anderem, das sich fast gut anfühlt. Zurück am Platz sitzt du eine halbe Stunde bewegungslos und bereust nichts, aber auch nicht nichts.",
          d: ["Kilometer vier", "Wieder mitgelaufen, mit dem Muskelkater von den zehn Kilometern. Ab dem vierten tat nichts mehr weh. Danach saß ich eine halbe Stunde vor dem Bildschirm und hatte vergessen, ihn einzuschalten."] },
        { t: "Absagen und sitzen bleiben", m: 30, l: 5, a: -10, b: 0,
          r: "Du sagst ab, ohne dich zu rechtfertigen. Einer der Läufer sagt 'Schade' und meint es sogar. Beim Essen merkst du, dass sie dich ab jetzt jedes Mal fragen werden, und das ist keine schlechte Nachricht.",
          d: ["Schade, sagte einer", "Die Laufgruppe hielt schon Schuhe für mich hoch, ich habe abgesagt. 'Schade', sagte einer. Ich habe dann die Treppe genommen, seitwärts, eine Stufe nach der anderen."] },
        { t: "Fragen, ob es die Strecke auch kürzer gibt", m: 35, l: -5, a: -5, b: 0,
          r: "Es gibt sie. Fünf Kilometer, dienstags, kleinere Gruppe, weniger Gespräch über Kennzahlen. Zwei aus der Buchhaltung laufen mit, seit Monaten, und niemand im Haus wusste davon.",
          d: ["Fünf Kilometer, dienstags", "Es gibt eine kürzere Strecke, man muss nur fragen. Zwei aus der Buchhaltung laufen sie seit Monaten. Sie haben mich gebeten, es nicht weiterzusagen, wegen der Kennzahlen."] }
    ]
},
{
    id: "lunch_nach_sushi",
    reqStory: "path_lunch_sushi",
    reqStoryAge: 1,
    title: "MITTAG: DIE NACHFASSUNG",
    text: "Das Sushi war ausgezeichnet, die Firewall-Lösung nicht. Heute liegt eine Mail im Postfach: Zusammenfassung des gestrigen Gesprächs, drei Seiten, mit einem Angebot im Anhang und einem Satz, der dir nicht gefällt. 'Wie besprochen.' Besprochen wurde nichts.",
    opts: [
        { t: "Sachlich richtigstellen, was besprochen wurde", m: 20, l: -5, a: 5, b: 5,
          r: "Du antwortest in vier Sätzen: kein Bedarf, keine Zusage, kein Termin. Die Antwort kommt binnen Minuten und ist ausgesprochen freundlich. Das Angebot bleibt gültig. Es wird immer gültig bleiben.",
          d: ["Kein Bedarf, keine Zusage", "Der Sushi-Vertreter schrieb 'wie besprochen' und meinte ein Angebot über drei Seiten. Ich habe in vier Sätzen geantwortet, dass nichts besprochen wurde. Er hat sich sehr herzlich bedankt."] },
        { t: "Nicht antworten", m: 5, l: 10, a: 0, b: 5,
          r: "Du antwortest nicht. Nach drei Tagen kommt die Erinnerung, nach zwei Wochen der Anruf, nach einem Monat steht das Angebot im Verteiler des Chefs. 'Wie besprochen' steht immer noch darin.",
          d: ["Wie besprochen", "Die Mail des Firewall-Vertreters liegt unbeantwortet im Postfach, drei Seiten, 'wie besprochen'. Ich habe sie als ungelesen markiert. Sie hat ein rotes Ausrufezeichen und sieht mich an."] },
        { t: "Die Mail an Frau Elster weiterleiten", m: 15, l: -5, a: -5, b: 0,
          rep: { "Frau Elster": 5 },
          r: "Frau Elster liest, was gestern angeblich besprochen wurde, und ruft selbst an. Was sie sagt, weiß niemand. Der Vertreter meldet sich nie wieder, und das Sushi war rückblickend das teuerste, das du je umsonst gegessen hast.",
          d: ["Sie hat selbst angerufen", "Dem Mann mit dem Sushi hat Frau Elster geantwortet, telefonisch, bei geschlossener Tür. Es dauerte zwei Minuten. Danach hat sie ihre Lesebrille geputzt und gesagt, das sei erledigt."] }
    ]
},
{
    id: "lunch_nach_vorstand",
    reqStory: "path_lunch_vorstandstisch",
    reqStoryAge: 1,
    title: "MITTAG: DER PLATZ IST FREI",
    text: "Du kommst mit dem Tablett in die Kantine, und am Vorstandstisch ist ein Stuhl frei. Dr. Wichtig sieht nicht auf, aber der Stuhl steht ein Stück heraus, so wie man ihn herausstellt, wenn jemand kommen soll. An deinem alten Tisch sitzen Kevin und Chantal und haben schon Platz gemacht.",
    opts: [
        { t: "Zu Kevin und Chantal setzen", m: 30, l: 0, a: -10, b: 0,
          rep: { "Kevin": 5, "Chantal": 5 },
          r: "Du setzt dich zu den beiden. Es wird laut, es wird über nichts geredet, und es ist die erste Pause seit Wochen, die sich wie eine anfühlt. Der Stuhl am Vorstandstisch bleibt leer und wird irgendwann zurückgeschoben.",
          d: ["Der Stuhl blieb leer", "Am Vorstandstisch stand ein Stuhl für mich heraus. Ich habe mich zu Kevin und Chantal gesetzt. Es ging darum, ob Enten Knie haben. Irgendwann hat drüben jemand den Stuhl herangeschoben."] },
        { t: "Sich an den Vorstandstisch setzen", m: 35, l: -5, a: 5, b: -10,
          rep: { "Dr. Wichtig": 5, "Kevin": -5 },
          r: "Du setzt dich. Es wird über Zahlen geredet, über die du nichts sagen kannst, und über Leute, die zwei Tische weiter sitzen. Danach weißt du drei Dinge, die du lieber nicht wüsstest, und alle drei betreffen Kollegen.",
          d: ["Drei Dinge", "Wieder am Vorstandstisch gegessen. Es wurde über Leute gesprochen, die zwei Tische weiter saßen. Einer davon hat mir zugewunken, und ich habe auf meinen Teller gesehen."] },
        { t: "Das Tablett nehmen und am Platz essen", m: 20, l: 10, a: 5, b: 0,
          r: "Du gehst mit dem Tablett zurück an deinen Schreibtisch. Von dort siehst du beide Tische durch die Glaswand, und keiner von beiden vermisst dich. Es ist eine ruhige halbe Stunde und keine gute.",
          d: ["Durch die Glaswand", "Mit dem Tablett zurück an den Schreibtisch, vorbei am Vorstand und vorbei an Kevin und Chantal. Von hier sieht man beide Tische. Der Kartoffelbrei hatte noch die Form der Kelle."] }
    ]
},
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "lunch_tipp_1",
        char: "Markus",
        title: "MITTAG: DER TIPP-TOPF",
        text: "In der Kantine geht ein Umschlag von Tisch zu Tisch. Markus führt die Liste. 'Müller! Genau der Richtige.' Er dreht das Blatt zu dir. Die Frage steht oben, unterstrichen: 'Wann fällt der Server das nächste Mal aus?' Darunter stehen vierzehn Namen und vierzehn Tipps. Die meisten setzen auf diese Woche. Chantal hat 'heute' geschrieben, mit Herz. Im Umschlag sind fünfundachtzig Euro.",
        opts: [
            {
                t: "Den Topf einziehen",
                next: "path_tipp_weg",
                rep: { "Markus": -5 },
                m: 30, l: 0, a: 5, b: -5,
                r: "'Glücksspiel auf Firmeninfrastruktur', sagst du und nimmst den Umschlag an dich. Am Tisch wird es still. Markus hebt beide Hände. 'Müller, das ist Teambuilding!' Du steckst den Umschlag ein, die Liste auch. Vierzehn Leute sehen dir nach, als du das Tablett wegbringst. Fünfundachtzig Euro wiegen in der Brusttasche mehr, als man denkt.",
                d: ["Teambuilding", "In der Kantine lief eine Wette, wann mein Server das nächste Mal ausfällt. Fünfundachtzig Euro, vierzehn Tipps, Markus führte die Liste. Ich habe den Umschlag eingezogen. Vierzehn Leute haben mir nachgesehen. Er steckt in meiner Brusttasche und ist schwerer als gedacht."]
            },
            {
                t: "Fünf Euro auf 'nie' setzen",
                next: "path_tipp_nie",
                m: 30, l: 5, a: -10, b: 5,
                r: "'Nie?' Markus lacht so laut, dass sich der Nachbartisch umdreht. 'Der Mann glaubt an sich!' Er trägt dich ein, in Druckbuchstaben, und hält die Liste hoch. Vierzehn Leute wissen jetzt, dass du gegen sie gewettet hast und dass sie nur gewinnen, wenn bei dir etwas schiefgeht. Das Schnitzel ist gut. Du isst es mit dem Rücken zur Wand.",
                d: ["Auf 'nie'", "In der Kantine wetten sie, wann mein Server das nächste Mal ausfällt. Ich habe fünf Euro auf 'nie' gesetzt. Markus hat die Liste hochgehalten. Vierzehn Leute gewinnen jetzt nur, wenn bei mir etwas schiefgeht. Das Schnitzel habe ich mit dem Rücken zur Wand gegessen."]
            },
            {
                t: "Fragen, wer auf heute gesetzt hat",
                next: "path_tipp_heute",
                m: 30, l: -5, a: 5, b: 0,
                r: "Markus tippt auf die Liste. 'Nur eine. Chantal.' Du siehst zum Marketingtisch hinüber. Chantal winkt, zu fröhlich. Dir fällt ein, dass sie vorhin gefragt hat, wo der Serverraum eigentlich genau ist und ob man da 'einfach so reinkann'. Du hast es für Interesse gehalten. Du lässt das Schnitzel stehen und zählst im Kopf die Schlüssel durch.",
                d: ["Mit Herz", "In der Kantine wetten sie auf den nächsten Serverausfall. Nur Chantal hat auf heute gesetzt, mit Herz. Vorhin hat sie mich gefragt, ob man in den Serverraum einfach so hineinkann. Ich habe das Schnitzel stehen lassen und die Schlüssel durchgezählt. Es fehlt keiner. Glaube ich."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "lunch_angebot_1",
        char: "Kevin",
        title: "MITTAG: KEVINS ANGEBOT",
        text: "Kevin setzt sich dir gegenüber und schiebt sein Tablett so weit vor, dass es deins berührt. Er hat nur Pudding genommen. 'Ich muss dir was sagen. Aber nicht hier.' Er sagt es hier. 'Die von NetzWerk Nord haben mir geschrieben. Die wollen mich. Als Junior. Mit Diensthandy.' Er zeigt dir die Mail unter dem Tisch, wie man früher Zettel gezeigt hat. Sie ist echt. 'Soll ich?'",
        opts: [
            {
                t: "'Was zahlen die?'",
                next: "path_angebot_zahl",
                m: 30, l: -5, a: 5, b: 0,
                r: "Kevin nennt die Zahl. Du legst die Gabel hin. Es ist nicht viel Geld, aber es ist ein Einstiegsgehalt, und es liegt näher an deinem, als gut für euch beide ist. 'Ist das viel?', fragt Kevin. 'Es ist in Ordnung', sagst du und trinkst Wasser. Er will wissen, warum du so guckst. Du sagst, es sei der Fisch. Es gibt heute keinen Fisch.",
                d: ["Es ist der Fisch", "Kevin hat ein Angebot von NetzWerk Nord, als Junior, mit Diensthandy. Ich habe gefragt, was sie zahlen. Die Zahl liegt näher an meinem Gehalt, als mir lieb ist. Er wollte wissen, warum ich so gucke. Ich habe es auf den Fisch geschoben. Es gab Nudeln."]
            },
            {
                t: "'Nimm es.'",
                next: "path_angebot_geh",
                rep: { "Kevin": 5 },
                m: 30, l: 5, a: -10, b: 0,
                r: "Kevin sieht dich an, als hättest du ihm etwas geschenkt und im selben Zug etwas weggenommen. 'Echt?' 'Mit Diensthandy', sagst du. Er nickt langsam. Dann isst er den Pudding, zum ersten Mal mit geradem Rücken, und fragt, wie man eigentlich kündigt und ob das per Sprachnachricht geht. Du erklärst ihm, was ein Briefumschlag ist.",
                d: ["Per Sprachnachricht", "Kevin hat ein Angebot von der Konkurrenz und wollte wissen, ob er es nehmen soll. Ich habe Ja gesagt. Er hat seinen Pudding mit geradem Rücken gegessen und gefragt, ob man per Sprachnachricht kündigen kann. Ich habe ihm einen Briefumschlag erklärt."]
            },
            {
                t: "'Bleib.'",
                next: "path_angebot_bleib",
                rep: { "Kevin": 5 },
                m: 30, l: 0, a: 0, b: 0,
                r: "Es rutscht dir heraus, schneller als gedacht. Kevin strahlt. 'Echt? Du brauchst mich?' Am Nachbartisch dreht sich Gabi um. Sie hat das Wort 'brauchst' gehört, und mehr braucht sie nicht. Bevor der Pudding leer ist, weiß das Haus, dass die IT um ihren Azubi kämpft. Kevin isst langsamer als sonst. Er lässt sich Zeit damit.",
                d: ["Du brauchst mich", "Kevin hat ein Angebot von der Konkurrenz. 'Bleib', habe ich gesagt, bevor ich nachgedacht hatte. Gabi saß am Nachbartisch und hat es gehört. Jetzt weiß das Haus, dass die IT um ihren Azubi kämpft. Kevin hat für den Pudding eine Viertelstunde gebraucht."]
            }
        ]
    },
    // end of story "angebot"
];
