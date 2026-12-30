export const calls = [

	{
		id: "call_meyer_1",
		title: "Frau Meyer (Buchhaltung)",
		startNode: "root",
		nodes: {
			root: {
				text: "'Herr Müller! Mein Bildschirm ist schwarz! Ich habe NICHTS gemacht! Die Bilanzen müssen in 10 Minuten raus!'\n\nSie klingt panisch. Man hört hektisches Klicken.",
				opts: [
					{ t: "'Ist der PC an?'", next: "ask_on" },
					{ t: "'Prüfen Sie mal das Kabel.'", next: "check_cable" }
				]
			},
			ask_on: {
				text: "'Natürlich ist er an! Ich bin doch nicht blöd! ... Oh, der Stecker war draußen. Tschüss.' *Klick*",
				opts: [
					{ t: "Seufzen.", next: "res_solved" }
				]
			},
			check_cable: {
				text: "'Moment, ich krieche mal unter den Tisch... AUA! Mein Rücken! ... Huch, jetzt riecht es verbrannt.'",
				opts: [
					{ t: "Was haben Sie getan?!", next: "res_fire" }
				]
			}
		},
		results: {
			res_solved: { txt: "Der Stecker war draußen, das Ticket ist zu, eine Entschuldigung kam nicht. Die Bilanzen gehen pünktlich raus, und niemand in der Buchhaltung wird je erfahren, wie knapp es war.", d: ["Der Stecker", "Frau Meyers Bildschirm war schwarz, zehn Minuten vor der Bilanz. Sie habe NICHTS gemacht. Der Stecker lag neben der Dose. Aufgelegt hat sie, bevor ich 'gern' sagen konnte."], m: 5, l: 0, a: 5, b: 0 },
			res_fire: { 
				txt: "Sie hat Kaffee in die Steckdosenleiste gekippt. Stromausfall in der Buchhaltung.",
				d: ["Es riecht verbrannt", "Frau Meyer unter den Tisch geschickt, das Kabel prüfen, und sie hat dabei ihren Kaffee in die Steckdosenleiste gekippt. Jetzt ist die Buchhaltung dunkel. Durchs Telefon hörte man noch, wie jemand nach einer Kerze fragte."], 
				m: 20, l: 5, a: -5, b: 15,
				next: "meyer_blackout" 
			}
		}
	},
	{
		id: "call_meyer_2",
		char: "Egon",
		reqStory: "meyer_blackout",
		title: "Hausmeister Egon",
		startNode: "root",
		nodes: {
			root: {
				text: "'Sag mal, warum ruft mich Frau Meyer an, dass DU ihren PC angezündet hast?'\n\nEgon ist genervt. Er hasst Elektrik.",
				opts: [
					{ t: "Sie war es selbst!", next: "truth" },
					{ t: "Ich übernehme die Schuld.", next: "lie" }
				]
			}
		},
		results: {
			truth: { txt: "Egon brummt kurz, dann: 'Wusste ich's doch. Kaffee.' Man hört ihn schon im Treppenhaus, den Werkzeugkoffer in der Hand und eine Ansprache über Flüssigkeiten am Arbeitsplatz auf den Lippen. Frau Meyer wird sie vollständig hören.", d: ["Wusste ich's doch. Kaffee", "Frau Meyer hat Egon erzählt, ich hätte ihren PC angezündet. Es war ihr Kaffee, habe ich gesagt. Er ist mit dem Werkzeugkoffer hinaufgegangen und hat ihr etwas über Flüssigkeiten erzählt. Man konnte es im zweiten Stock mitschreiben."], rep: { "Egon": 5 }, m: 5, l: 5, a: -5, b: 0 },
			lie: { txt: "Du nimmst die Schuld auf dich. Egon führt dich ab sofort als Elektro-Vandalen, dafür steht eine Stunde später eine Pralinenschachtel ohne Karte auf deinem Tisch. Frau Meyer weiß, was sie an dir hat. Egon leider auch.", d: ["Pralinen ohne Karte", "Den Brand bei Frau Meyer auf mich genommen, Egon gegenüber. Er hat mich seitdem in einem Heft stehen, unter 'Elektro'. Auf meinem Tisch lag eine Stunde später eine Schachtel Pralinen, ohne Karte. Die mit Nuss fehlten."], rep: { "Egon": -5 }, m: 10, l: 0, a: -10, b: 10, loot: "donut" }
		}
	},
	{
		id: "call_kevin",
		char: "Kevin",
		title: "Kevin (Azubi)",
		text: "Duuu? Ich hab glaub ich das Internet gelöscht. Ich wollte Fortnite installieren und hab den Ordner 'System32' in den Papierkorb geschoben, um Platz zu machen. Jetzt ist der Bildschirm blau und schreit mich an.",
		opts: [
			{ 
				t: "Ihn anschreien: 'BIST DU WAHNSINNIG?!'",
				rep: { "Kevin": -5 }, 
				m: 15, l: 0, a: -20, b: 20,
				r: "Du brüllst so laut ins Telefon, dass man es im Nachbarbüro hört. Kevin weint leise am anderen Ende. Geholfen hat es. Dem PC nicht, aber dir.",
				d: ["System32", "Kevin hat den Ordner System32 in den Papierkorb geschoben, weil Fortnite nicht mehr draufpasste. Ich habe ihn angeschrien. Nebenan ging eine Tür zu. Er hat geweint, und der Bildschirm blieb blau."]
			},
			{ 
				t: "'Formatieren! Lern was draus!'", 
				rep: { "Kevin": -2 },
				m: 30, l: 10, a: 0, b: 5,
				next: "path_kevin_formatiert",
				r: "Du zwingst ihn, alles selbst neu aufzusetzen. Er ist den ganzen Tag beschäftigt und lernt hoffentlich, dass man Systemordner in Ruhe lässt.",
				d: ["Lern was draus", "Kevin hat Windows gelöscht, um Platz für Fortnite zu haben. Er setzt den Rechner jetzt selbst neu auf. Alle zwanzig Minuten ruft er an und liest mir vor, was auf dem Bildschirm steht."] 
			},
			{ 
				t: "Hingehen und alles mühsam retten", 
				rep: { "Kevin": 10 },
				m: 90, l: -30, a: 10, b: -10,
				next: "path_kevin_gerettet",
				r: "Du sitzt 1,5 Stunden an seinem PC und stellst Daten wieder her. Lebenszeit, die dir niemand zurückgibt. Kevin fragt am Ende: 'Darf ich jetzt Minecraft installieren?'",
				d: ["Anderthalb Stunden bei Kevin", "Den halben Vormittag Kevins Rechner gerettet, er hatte System32 weggeworfen. Um Platz zu machen. Als alles wieder lief, fragte er, ob er jetzt Minecraft installieren darf."] 
			}
		]
	},
	{
		id: "call_ceo",
		char: "Dr. Wichtig",
		title: "CEO Dr. Wichtig",
		text: "Müller! Ich bin am Flughafen. Mein iPad geht nicht! Ich drücke den Knopf und nichts passiert! FIXEN SIE DAS REMOTE! SOFORT! Ich verliere hier Millionen!",
		opts: [
			{ t: "'Sonnenwinde stören die Leitung.'", m: 5, l: 30, a: 0, b: 25, rep: { "Dr. Wichtig": 5 }, next: "path_ceo_sonnenwind", r: "Er glaubt es sofort. 'Verdammte Technik!' Er kauft sich eine Zeitung. Risiko: Hoch, aber erfolgreich.", d: ["Sonnenwinde", "Dr. Wichtig rief vom Flughafen an, sein iPad ging nicht. Sonnenwinde, habe ich gesagt. Er hat geflucht und sich eine Zeitung gekauft. Ich habe nachgesehen, es gibt sie wirklich, nur waren gerade keine."] },
			{ t: "Stressball kneten", req: "stressball", rep: { "Dr. Wichtig": 2 }, m: 60, l: -10, a: -10, b: -10, r: "Du bleibst ruhig, während er schreit. Eine Stunde lang knetest du und sagst an den richtigen Stellen 'Ja', bis er von selbst auf das Akkusymbol schaut. Es war nur der Akku.", d: ["Eine Stunde am Telefon", "Eine Stunde lang hat Dr. Wichtig mich vom Flughafen aus angeschrien, weil sein iPad tot war. Ich hatte den Stressball und habe 'Ja' gesagt. Dann sah er selbst auf das Symbol mit dem Akku. Der Ball hat jetzt eine Delle, die nicht mehr herausgeht."] },
			{ t: "Ist der Akku leer?", m: 60, l: -10, a: 30, b: -10, rep: { "Dr. Wichtig": -5 }, r: "Es war der Akku. Er hat kein Kabel dabei und gibt dir die Schuld. Er schreit dich 10 Min an, warum du nicht hellsehen konntest.", d: ["Zwei Prozent", "Das iPad von Dr. Wichtig ging am Flughafen aus, und ich habe gefragt, ob der Akku leer ist. Er war leer. Warum ich ihm das nicht gestern gesagt habe, wollte er wissen. Zehn Minuten lang, im Hintergrund wurde sein Flug aufgerufen."] }
		]
	},
	{
		id: "call_markus",
		char: "Markus",
		title: "Vertriebsleiter Markus",
		text: "ICH KANN MEINE E-MAILS NICHT DRUCKEN! WENN ICH DAS ANGEBOT NICHT IN 5 MINUTEN AUF PAPIER HABE, KOSTET DAS DIE FIRMA EINE MILLION EURO! KOMMEN SIE HER!",
		opts: [
			{ t: "Mit Panzertape fixen", req: "tape", rep: { "Markus": 5 }, m: 15, l: -5, a: -5, b: -5, r: "Du hast die Papierkassette mit Tape festgeklebt. Es hält... vorerst. Markus grunzt zufrieden.", d: ["Panzertape am Drucker", "Markus brauchte in fünf Minuten ein Angebot auf Papier, es ging um eine Million. Die Papierkassette hielt nicht. Jetzt hält sie, mit drei Streifen Tape. Er hat gegrunzt, das ist bei ihm viel."] },
			{ t: "Ist Papier im Drucker?", rep: { "Markus": -3 }, m: 10, l: -5, a: 20, b: -5, r: "Nein, war keins drin. Er entschuldigt sich natürlich nicht, sondern sagt: 'Das ist Ihre Aufgabe!'", d: ["Kein Papier", "Der Drucker, der Markus eine Million kosten sollte, hatte kein Papier. Ich habe welches eingelegt. Das sei meine Aufgabe, sagte er. Das Paket lag unter seinem Ellbogen."] },
			{ t: "PDF per Mail senden", rep: { "Markus": -5 }, next: "path_markus_papier", m: 5, l: 10, a: 0, b: 5, r: "Er versteht nicht, wie das geht. 'Ich will Papier!!' Du legst genervt auf.", d: ["Ich will Papier", "Markus bekam sein Angebot nicht gedruckt, und ich wollte ihm zeigen, wie man es als PDF verschickt. 'ICH WILL PAPIER!' Ich habe aufgelegt. Man hörte ihn dann ohne Telefon, durch zwei Türen."] }
		]
	},
	{
		id: "call_sekretary_1",
		char: "Gabi",
		title: "Die Sekretärin",
		text: "Gabi vom Empfang brüllt ins Telefon: 'Der Drucker macht Geräusche wie eine sterbende Kaffeemühle! Ich habe seit heute Morgen keinen Kaffee und jetzt das! Tu was, sonst fliegt das Ding aus dem Fenster!'",
		opts: [
			{ t: "Vortrag halten", next: "call_sekretary_rage", rep: { "Gabi": -10 }, r: "Du erklärst ihr den Unterschied zwischen Lasertrommel und Fixiereinheit. Ihre Augenbraue zuckt gefährlich.", d: ["Lasertrommel und Fixiereinheit", "Gabis Drucker klang wie eine Kaffeemühle, und ich habe ihr erklärt, was eine Fixiereinheit ist. Sie hatte noch keinen Kaffee gehabt. Bei 'Lasertrommel' zuckte ihre Augenbraue. Ich habe trotzdem weitergeredet."], m: 10, l: -5, a: 10, b: 0 },
			{ t: "Donut anbieten", rem: "donut", rep: { "Gabi": 10 }, r: "Du opferst deinen Notfall-Donut. Gabi beißt rein, ihr Blutzucker steigt, die Wut sinkt. Der Drucker ist immer noch kaputt, aber sie ignoriert es jetzt.", d: ["Der Notfall-Donut", "Gabi wollte den Drucker aus dem Fenster werfen, und ich habe ihr meinen Donut gegeben, den für Notfälle. Sie hat ihn gegessen und den Drucker angesehen, fast milde. Kaputt ist er noch. Er steht jetzt nur in Ruhe da."], m: 10, l: 10, a: -20, b: 5 },
			{ t: "Aufschrauben", req: "screw", next: "call_sekretary_cable", rep: { "Gabi": 5 }, r: "Du öffnest die Wartungsklappe. Eine Büroklammer und drei Gummibärchen blockieren die Walze. Du holst sie raus. 'So, geht wieder!' ... Denkste.", d: ["Drei Gummibärchen", "In Gabis Drucker steckten eine Büroklammer und drei Gummibärchen, zwei rote und ein grünes. Ich habe alles herausgeholt. 'Geht wieder', habe ich gesagt. Da blinkte er schon."], m: 15, l: -5, a: 0, b: 0 }
		]
	},
	{
		id: "call_sekretary_2a",
		char: "Gabi",
		title: "Drucker: Fehler 404",
		reqStory: "call_sekretary_cable",
		text: "Die Mechanik läuft, aber das Display blinkt rot: 'OFFLINE'. Du schaust hinter das Gerät. Die LAN-Buchse ist leer. Daneben liegt ein Zettel von Chantal: 'Hab das Kabel für meinen Insta-Ringlicht-Strom gebraucht, Bussi!'",
		opts: [
			{ t: "WLAN-Antenne basteln", req: "tape", rep: { "Gabi": -5 }, r: "Du versuchst, aus einer Büroklammer und Tape eine Antenne zu bauen. Gabi fragt, ob du noch ganz dicht bist. Es funktioniert natürlich nicht.", d: ["Antenne aus Büroklammer", "Gabis Drucker war offline, weil Chantal das Kabel für ihr Ringlicht genommen hat. Ich habe aus Klammer und Tape eine Antenne gebaut. Sie sah aus wie ein Kleiderbügel. Ob ich noch ganz dicht bin, fragte Gabi, und der Drucker sagte dazu nichts."], m: 20, l: 0, a: 15, b: 5 },
			{ t: "Neues Kabel legen", req: "cable", rep: { "Gabi": 5, "Chantal": 5 }, r: "Zack. Kabel rein. Grüne LED. Der Drucker spuckt sofort 50 Seiten 'Wichtige Akten' aus. Gabi schaut dich an wie einen Halbgott.", d: ["Fünfzig Seiten", "Chantal hatte Gabis Netzwerkkabel für ihr Ringlicht mitgenommen, mit Zettel und Bussi. Neues Kabel hinein, grünes Licht, und es kamen fünfzig Seiten auf einmal. Gabi hat sie an sich gedrückt. Sie waren noch warm."], m: 2, l: -5, a: -10, b: -5 },
			{ t: "Chantal suchen", rep: { "Chantal": -10, "Gabi": -5 }, r: "Du rennst durchs Haus, findest Chantal, streitest dich um das Kabel, kommst zurück. Gabi hat in der Zwischenzeit den Stecker gezogen. 'Jetzt ist er aus. Auch gut.'", d: ["Jetzt ist er aus", "Durchs ganze Haus gelaufen, weil Chantal das Kabel von Gabis Drucker für ihr Ringlicht brauchte. Wir haben beide daran gezogen. Als ich zurückkam, hatte Gabi den Stecker gezogen. 'Jetzt ist er aus. Auch gut.'"], m: 30, l: -10, a: 20, b: 10 }
		]
	},
	{
		id: "call_sekretary_2b",
		char: "Gabi",
		title: "Gabi sieht rot (und schwarz)",
		reqStory: "call_sekretary_rage",
		text: "Gabi hat genug von deinem Vortrag. 'Ich zeig dir mal, was kaputt ist!' Sie reißt die Toner-Kartusche raus und schüttelt sie wild. Eine schwarze Staubwolke explodiert im Raum. Du siehst aus wie ein Schornsteinfeger.",
		opts: [
			{ t: "Putzen helfen", rep: { "Gabi": 10 }, r: "Du versuchst, den Toner wegzuwischen. Er schmiert nur noch mehr. Nach einer Stunde sehen ihr beide aus wie Bergarbeiter. Aber das schweißt zusammen.", d: ["Wie zwei Bergleute", "Gabi hat die Tonerkartusche geschüttelt, und wir haben eine Stunde geputzt. Mit jedem Lappen wurde es mehr. Beim Händewaschen standen wir nebeneinander, das Wasser war schwarz, und sie hat angefangen zu singen."], m: 60, l: -20, a: -5, b: 0 },
			{ t: "Erklären, dass Toner giftig ist", rep: { "Gabi": -15 }, r: "Gabi fängt an zu weinen. Dann zu schreien. Der Sicherheitsdienst begleitet dich raus.", d: ["Hinausbegleitet", "Nachdem Gabi sich und mich mit Toner bestäubt hatte, habe ich ihr gesagt, dass das Zeug giftig ist. Sie hat geweint und dann geschrien. Der Sicherheitsdienst brachte mich hinaus, sehr höflich, er wollte nur nicht an mich kommen."], m: 10, l: 0, a: 50, b: 20 },
			{ t: "Hustend das Weite suchen", rep: { "Gabi": -10 }, r: "Du fliehst hustend. Gabi wirft dir den leeren Toner hinterher. Du hinterlässt schwarze Fußabdrücke im Flur.", d: ["Schwarze Fußabdrücke", "Gabi hat den Toner im Büro verteilt, und ich bin gegangen, hustend. Die leere Kartusche flog hinterher. Im Flur kann man jetzt sehen, wohin ich gelaufen bin, bis zur Herrentoilette und zurück."], m: 5, l: 0, a: 20, b: 10 }
		]
	},
		{
			id: "call_egon",
			char: "Egon",
			title: "Hausmeister Egon",
			text: "Im Serverraum tropft es von der Decke. Das Wasser ist neongrün. Soll ich Eimer drunterstellen oder ist das Kühlflüssigkeit von den Aliens?",
			opts: [
				{ t: "Egal, lass tropfen", m: 5, l: 30, a: 0, b: 40, rep: { "Egon": -5 }, next: "path_egon_switch", r: "Ein Switch ist kurzgeschlossen. Das Internet in Etage 3 ist weg. Ups.", d: ["Neongrün", "Im Serverraum tropfte es neongrün von der Decke, und ich habe Egon gesagt, er soll es lassen. Danach war im dritten Stock das Internet weg. Ein Switch. Er war innen auch grün."] },
				{ t: "Sofort hinrennen!", m: 45, l: -20, a: 20, b: -15, rep: { "Egon": 5 }, r: "Du rennst in den Serverraum, ziehst die nasse Deckenplatte und folgst der grünen Spur ein Stockwerk nach oben. Es war Energy-Drink vom Stockwerk drüber. Ein Azubi hat gekleckert. Server gerettet, Teppich nicht.", d: ["Energy-Drink", "Egon rief an, von der Decke im Serverraum tropfe etwas Grünes. Ich bin der Spur ein Stockwerk hinauf gefolgt, bis zu einer Dose, die auf der Seite lag, und einem Azubi, der danebenstand. Der Teppich dort leuchtet ein wenig."] }
			]
		},
		{
		id: "call_vip_1",
		title: "Unbekannte Nummer",
		startNode: "root",
		nodes: {
			root: {
				text: "Eine heisere Stimme brüllt ins Telefon: 'MÜLLER?! Wo sind meine Lizenzen?! Ich verliere hier Millionen pro Sekunde!'\n\nDer Mann klingt cholerisch.",
				opts: [
					{ t: "Panisch auflegen", next: "hangup" },
					{ t: "Ruhig nachfragen: 'Wer sind Sie?'", next: "ask_who" }
				]
			},
			hangup: {
				text: "Du drückst den roten Hörer, mitten in sein Gebrüll hinein. Danach ist es sehr still, nur dein Puls ist noch laut. Es fühlt sich ausgezeichnet an. Es wird Folgen haben.",
				opts: [
					{ t: "Durchatmen.", next: "res_hangup" }
				]
			},
			ask_who: {
				text: "'ICH BIN DER CEO VON GLOBAL-MEGA-CORP! Und ich werde Sie vernichten!'",
				opts: [
					{ t: "Entschuldigen & Kriechen", next: "res_sorry" }
				]
			}
		},
		results: {
			res_hangup: { 
				txt: "Du hast aufgelegt. Das war mutig... oder dumm.",
				d: ["Aufgelegt", "Ein Mann hat mich angeschrien, er verliere Millionen pro Sekunde, wegen seiner Lizenzen. Ich weiß nicht, wer es war. Ich habe mitten im Satz aufgelegt und dann eine Weile auf das Telefon gesehen, ob es sich bewegt."], 
				m: 2, l: 0, a: 5, b: 0,
				next: "vip_angry" 
			},
			res_sorry: { 
				txt: "Du kriechst zu Kreuze. Er beruhigt sich etwas. Er ist besänftigt, du bist es nicht.",
				d: ["Der CEO von Global-Mega-Corp", "Am Telefon war der Chef von Global-Mega-Corp und wollte mich vernichten, wegen Lizenzen. Ich habe mich entschuldigt, mehrmals, auch für Dinge, die er gar nicht erwähnt hatte. Er wurde ruhiger. Mein Hemd war am Rücken nass."], 
				m: 15, l: -5, a: -10, b: -5
			}
		}
	},
	{
		id: "call_vip_2",
		reqStory: "vip_angry", 
		title: "UNBEKANNT (Wieder)",
		startNode: "root",
		nodes: {
			root: {
				text: "Das Telefon klingelt aggressiv. Du weißt genau, wer das ist...\n\n'Haben Sie... HABEN SIE GERADE AUFGELEGT?!'",
				opts: [
					{ t: "'Tunnel! Funkloch!'", next: "lie_tunnel" },
					{ t: "'Sie haben geschrien.'", next: "truth" }
				]
			},
			lie_tunnel: {
				text: "Er kauft es dir ab. 'Ach so. Na gut. Dann fixen Sie das! SOFORT!'",
				opts: [
					{ t: "Jawohl!", next: "res_tunnel" }
				]
			},
			truth: {
				text: "Stille. Dann ein Lachen. 'Sie haben Eier, Müller. Gefällt mir. Aber fixen Sie es trotzdem.'",
				opts: [
					{ t: "Danke...", next: "res_respect" }
				]
			}
		},
		results: {
			res_tunnel: { txt: "Er hat die Tunnel-Ausrede geschluckt, aber sein Ton war eine Etage schärfer als beim letzten Mal. Du arbeitest ab jetzt gegen einen Countdown, den nur er kennt.", d: ["Funkloch", "Der Mann, bei dem ich {since} aufgelegt habe, rief wieder an. Ein Tunnel, habe ich gesagt, ein Funkloch. Er hat es geglaubt, am Festnetz. Seine Lizenzen will er sofort, und er zählt laut mit."], m: 10, l: 0, a: 10, b: 0 },
			res_respect: { txt: "Ein Choleriker, der Widerworte belohnt: Das erlebt man einmal im Berufsleben. Du notierst dir Datum und Uhrzeit. Bezeugen kann es leider niemand.", d: ["Sie haben Eier, Müller", "Der cholerische Herr mit den Lizenzen war wieder dran und fragte, ob ich {since} aufgelegt hätte. Sie haben geschrien, sagte ich. Er hat gelacht. Datum und Uhrzeit habe ich mir aufgeschrieben, es war ja keiner dabei."], m: 20, l: 5, a: -10, b: -10 }
		}
	},
		{
			id: "call_chantal",
			char: "Chantal",
			title: "Chantal (Marketing)",
			text: "Wieso ist Zalando gesperrt? Ich muss... Recherche machen! Für Trends! Mach das auf, sonst sag ich dem Chef, du guckst Pornos auf der Arbeit!",
			opts: [
				{ 
					t: "Angst haben & sofort freischalten",
					rep: { "Chantal": 10, "Dr. Wichtig": -2 },
					m: 10, l: 15, a: 10, b: 20, 
					next: "path_chantal_offen",
					r: "Du hast Angst vor dem Gerücht und gibst ihr Zugriff. Sie shoppt jetzt Schuhe. Du hast deine Ruhe, aber die Firewall ist jetzt offen wie ein Scheunentor.",
					d: ["Zalando ist offen", "Chantal drohte, dem Chef etwas über mich zu erzählen, das nicht stimmt, wenn ich ihr Zalando nicht aufmache. Ich habe es aufgemacht. Sie recherchiert jetzt Stiefel. Mit dem Filter ist dabei noch einiges andere aufgegangen, ich habe lieber nicht gezählt."] 
				},
				{ 
					t: "Stur die IT-Richtlinie zitieren",
					rep: { "Chantal": -10, "Dr. Wichtig": 2 },
					m: 30, l: -5, a: 20, b: 0, 
					r: "Du diskutierst 30 Minuten lang über Compliance. Sie nennt dich 'Spaßbremse' und knallt wütend den Hörer auf. Zalando bleibt zu. Ein moralischer Sieg.",
					d: ["Spaßbremse", "Eine halbe Stunde mit Chantal über die IT-Richtlinie geredet, weil sie auf Zalando 'Recherche' machen muss. Ich habe daraus vorgelesen, mit Absatznummern. 'Spaßbremse', sagte sie. Bei Absatz neun hat sie aufgelegt."] 
				},
				{ 
					t: "'Ich sag nur: Deine Spesenabrechnung...'",
					req: "secret_list", 
					rep: { "Chantal": -10 },
					m: 5, l: 0, a: -10, b: -10, 
					next: "path_chantal_schach",
					r: "Du erwähnst ganz ruhig ihre gefälschten Zahlen aus der Geheimakte. Sie wird kreidebleich, stammelt eine Entschuldigung und legt sofort auf. Schachmatt.",
					d: ["Ihre Spesenabrechnung", "Chantal wollte Zalando freigeschaltet haben und hat mir gedroht. Ich habe ihre Spesenabrechnung erwähnt, nur das Wort. Danach war es so still in der Leitung, dass ich ihre Klimaanlage gehört habe."] 
				}
			]
		},
		{
			id: "call_sec",
			title: "IT-Sicherheit (Auto-Alert)",
			text: "WARNUNG: Jemand aus der Buchhaltung versucht, 'Bier_Brauen_Simulator_Crack.exe' herunterzuladen. Der Virenscanner blinkt hektisch rot.",
			opts: [
				{ 
					t: "Sofort blockieren & User melden", 
					m: 15, l: -5, a: 0, b: -10, 
					r: "Der User ruft sofort wütend an: 'Das brauche ich für die... äh... Bilanz!' Du bleibst hart. Sicherheit geht vor Durst.",
					d: ["Bier_Brauen_Simulator_Crack.exe", "Jemand aus der Buchhaltung wollte einen Bierbrau-Simulator herunterladen, gecrackt. Ich habe es gesperrt. Er brauche ihn für die Bilanz, sagte er am Telefon, und dann mussten wir beide kurz nichts sagen."] 
				},
				{ 
					t: "Als Team-Building durchwinken",
					m: 5, l: 10, a: -5, b: 20, 
					r: "Du fügst eine Ausnahme im Filter hinzu. Der Buchhalter ist glücklich. Du hast ein Sicherheitsrisiko geschaffen, aber hey – vielleicht lädt er dich ja auf ein virtuelles Bier ein.",
					d: ["Eine Ausnahme im Filter", "Der Virenscanner war rot, weil die Buchhaltung einen Bierbrau-Simulator laden wollte. Ich habe eine Ausnahme eingetragen, Begründung: Team-Building. Seither höre ich durch die Wand manchmal jemanden 'Prost' sagen."] 
				}
			]
		},
		{
			id: "call_kevin2",
			char: "Kevin",
			title: "Kevin (Wieder)",
			text: "Du, ich hab das Internet kaputt gemacht. Ich brauch das Admin-Passwort um den Treiber neu zu starten. Der Chef killt mich sonst!",
			opts: [
				{ t: "Passwort eingeben", req: "admin_pw", rep: { "Kevin": 10 }, m: 5, l: 20, a: 0, b: 0, r: "Du loggst dich remote ein, zack, fertig. Kevin himmelt dich an.", d: ["Einmal das Passwort", "Kevin hatte das Internet kaputt gemacht und brauchte das Admin-Passwort. Ich habe es selbst eingegeben, aus der Ferne, damit er es nicht sieht. Woher ich das alles weiß, fragte er. Es klebt an meinem Monitor."] },
				{ t: "Hingehen und fixen", rep: { "Kevin": 2 }, m: 60, l: -20, a: 20, b: -10, r: "Ohne das Passwort bleibt nur der abgesicherte Modus: Treiber runter, Treiber drauf, drei Neustarts, Kevin die ganze Zeit hinter dir. Eine Stunde für etwas, das mit dem Passwort ein Klick gewesen wäre.", d: ["Drei Neustarts", "Ohne Passwort bei Kevin den Netzwerktreiber neu aufgesetzt, im abgesicherten Modus. Eine Stunde. Er stand hinter mir und hat bei jedem Neustart die Luft angehalten."] }
			]
		},
		{
			id: "call_drno",
			title: "Dr. No (Forschung)",
			text: "Mein Quanten-Algorithmus ist bei 99% abgestürzt! Ich brauche mehr RAM! Laden Sie mir sofort mehr RAM herunter!",
			opts: [
				{ t: "Erklären, dass RAM Hardware ist", m: 20, l: -5, a: 10, b: 0, r: "In seinen Augen bist du eine Fehlbesetzung. 'Im Internet steht, man kann das downloaden!'", d: ["RAM zum Herunterladen", "Dr. No aus der Forschung verlangte, dass ich ihm mehr RAM herunterlade. Das ist ein Riegel, habe ich gesagt, den steckt man hinein. Im Internet stehe das anders. Er hat mir den Link geschickt, die Seite blinkt."] },
				{ t: "Fake-Download starten", m: 10, l: 15, a: -5, b: 5, r: "Du öffnest einen Ladebalken. Er ist zufrieden und wartet.", d: ["Ein Ladebalken", "Dr. No brauchte mehr RAM für seinen Quanten-Algorithmus, zum Herunterladen. Ich habe ihm einen Ladebalken gebaut, er läuft bis neunundneunzig und denkt dann nach. Er sitzt davor und hat sich eine Decke geholt."] }
			]
		},
		{
			id: "call_schmidt",
			title: "Herr Schmidt (Vertrieb)",
			text: "Herr Müller! Ich bin beim Kunden und mein Hotspot geht nicht! Ich hab das Kennwort auf so einen gelben Zettel geschrieben, aber ich weiß nicht mehr wo der ist! Helfen Sie mir, schnell!",
			opts: [
				{ t: "'Tja, Pech gehabt.'", m: 2, l: 10, a: 0, b: 20, r: "Du legst auf. Schmidt sitzt beim Kunden ohne Netz, und die nächste Nummer, die er wählt, ist nicht die der IT. Das wird ein riesiges Nachspiel haben.", d: ["Tja", "Herr Schmidt saß beim Kunden ohne Netz, sein Kennwort steht auf einem gelben Zettel, den er nicht findet. Pech, habe ich gesagt. Der Zettel liegt bei mir. Beim Auflegen hörte ich ihn schon eine andere Nummer tippen."] },
				{ t: "Kennwort vorlesen", req: "wifi_note", m: 5, l: 10, a: -10, b: -10, r: "Du liest das Passwort vom Zettel vor, den du gefunden hast. Schmidt jubelt: 'Sie sind ein Gott!'", d: ["Der gelbe Zettel", "Herr Schmidt rief vom Kunden an, er hatte seinen Zettel mit dem Kennwort verloren. Ich hatte ihn gefunden. Beim Vorlesen musste ich zweimal ansetzen, seine Sieben sieht aus wie eine Eins. 'Sie sind ein Gott!', rief er, und beim Kunden wurde es kurz still."] },
				{ t: "Reset durchführen", m: 45, l: -10, a: 25, b: -5, r: "Du musstest den Hotspot komplett zurücksetzen. Schmidt musste 45 Min warten. Er war stinksauer.", d: ["Fünfundvierzig Minuten", "Den Hotspot von Herrn Schmidt zurückgesetzt, während er beim Kunden saß. Es dauerte fünfundvierzig Minuten. Er hat in der Zeit zweimal gesagt, dass er nichts sagt."] }
			]
		},
		{
			id: "call_aluhut",
			title: "Der Verschwörungstheoretiker",
			text: "Herr Aluhut aus dem Einkauf flüstert ins Telefon: 'Sie hören uns ab, oder? Meine Webcam hat gerade geblinkt! Ich habe das Mikrofon schon mit Kaugummi zugeklebt, aber der Mauszeiger folgt meinen Augen! Deaktivieren Sie die staatliche Überwachung!'",
			opts: [
				{ 
					t: "Versuchen, es logisch zu erklären",
					m: 30, l: -5, a: 15, b: 0, 
					r: "Du redest über Treiber-Updates. Er unterbricht dich sofort: 'Das würde ein Geheimagent auch sagen!' Er legt auf, um seinen Anwalt anzurufen.",
					d: ["Das würde ein Agent auch sagen", "Herr Aluhut aus dem Einkauf glaubt, die Webcam habe ihm zugezwinkert. Ein Treiber-Update, habe ich erklärt. Genau das würde ein Agent auch sagen. Er hat aufgelegt, um seinen Anwalt anzurufen, und mich dafür nach der Nummer gefragt."] 
				},
				{ 
					t: "'Wickeln Sie den Router in Alufolie!'", 
					m: 5, l: 15, a: -5, b: 5, 
					next: "path_aluhut_folie",
					r: "Er bedankt sich erleichtert: 'Endlich ein Wissender!' Er wickelt Router und Kopfhörer ein. Das WLAN ist tot, aber er fühlt sich endlich sicher.",
					d: ["Der Router in Alufolie", "Herr Aluhut fühlte sich überwacht, und ich habe ihm geraten, den Router in Alufolie zu wickeln. Den Kopfhörer hat er gleich mit eingepackt. WLAN gibt es dort jetzt keins. In der Teeküche fehlt die Rolle."] 
				},
				{ 
					t: "'Wir sehen alles. Projekt Gläserner Bürger...'", 
					m: 10, l: 20, a: 0, b: 10, 
					r: "Er schreit kurz auf und reißt das Netzwerkkabel aus der Wand. Er ist jetzt offline. Das Problem ist technisch gelöst, aber er schreibt ab sofort Beschwerdebriefe auf der Schreibmaschine.",
					d: ["Der Gläserne Bürger", "Herrn Aluhut am Telefon bestätigt, dass wir alles sehen. Projekt Gläserner Bürger. Es gab einen Schrei und dann ein Geräusch wie ein Kabel, das aus der Wand kommt. Kurz darauf lag bei Gabi der erste Brief, mit der Maschine geschrieben, das E hängt."] 
				}
			]
		},
		{
		id: "call_grandma_1",
		title: "Oma Erna",
		startNode: "root",
		nodes: {
			root: {
				text: "'Junge? Bist du das? Mein 'Google' ist kaputt. Da ist so eine blaue Seite.'\n\nOma Erna klingt verzweifelt. Im Hintergrund läuft Volksmusik.",
				opts: [
					{ t: "Ferndiagnose starten", next: "diagnose" },
					{ t: "'Ich arbeite gerade.'", next: "busy" }
				]
			},
			diagnose: {
				text: "'Da steht: FATAL ERROR. Soll ich den Stecker ziehen?'",
				opts: [
					{ t: "NEIN! Nur neu starten!", next: "restart" },
					{ t: "Ja, zieh den Stecker.", next: "pull_plug" }
				]
			},
			busy: {
				text: "'Aber der Fernseher geht auch nicht mehr! Du bist doch dieser IT-Mensch!'",
				opts: [
					{ t: "Auflegen.", next: "res_bad_grandson" }
				]
			}
		},
		results: {
			restart: { txt: "Sie startet neu. Der Rechner ist von 2009, und während er nachdenkt, erzählt Oma vom Kaninchen der Nachbarin. Nach 45 Minuten ist der Bildschirm wieder da, und du weißt alles über das Kaninchen.", d: ["Das Kaninchen der Nachbarin", "Oma Erna hatte eine blaue Seite im 'Google'. Neu starten, habe ich gesagt. Der Rechner ist von 2009 und brauchte fünfundvierzig Minuten. Das Kaninchen der Nachbarin heißt Helmut, frisst keine Möhren und hat es an der Hüfte."], m: 45, l: -10, a: 15, b: 0 },
			pull_plug: { 
				txt: "Oma zieht den Stecker. Plötzlich geht in DEINEM Büro das Licht aus.",
				d: ["Zieh den Stecker", "Oma Erna rief mit einem blauen Bildschirm an und fragte, ob sie den Stecker ziehen soll. Ja, habe ich gesagt. Dann ging bei mir das Licht aus. Ich habe noch keine Erklärung dafür, und ich habe zweimal nachgedacht."], 
				m: 5, l: 0, a: 20, b: 0,
				next: "grandma_darkness"
			},
			res_bad_grandson: { txt: "Du legst auf. Im Hintergrund war noch ihr 'Aber Junge...' zu hören. Der Fernseher bleibt jetzt bis Weihnachten kaputt, und genau so lange wird sie es jedem erzählen. Du kennst die Familie.", d: ["Aber Junge", "Oma Erna rief an, der Fernseher ging nicht, und ich habe gesagt, dass ich arbeite. Dann habe ich aufgelegt. 'Aber Junge', war noch zu hören. Zu Weihnachten sitzen wir alle davor, und er wird schwarz sein."], m: 2, l: 5, a: 5, b: 10 }
		}
	},
	{
		id: "call_grandma_2",
		char: "Egon",
		reqStory: "grandma_darkness",
		title: "Hausmeister Egon",
		startNode: "root",
		nodes: {
			root: {
				text: "'Müller! Warum ist die Sicherung im Keller rausgeflogen? Da war so ne alte Frau am Kasten!'\n\nEr ist stinksauer.",
				opts: [
					{ t: "Das war ein Hacker-Angriff!", next: "lie_hacker" },
					{ t: "Das war meine Oma...", next: "truth_oma" }
				]
			}
		},
		results: {
			lie_hacker: { txt: "Egon glaubt an Cyber-Krieg. Er bewaffnet sich mit einem Besen.", d: ["Egon hat einen Besen", "Eine alte Frau war im Keller an der Sicherung, und Egon wollte wissen, warum. Ein Hacker-Angriff, habe ich gesagt. Er bewacht den Kasten jetzt mit einem Besen. Ich sollte Oma sagen, dass sie vorn klingeln muss."], m: 10, l: 0, a: -15, b: 5 },
			truth_oma: { txt: "Egon lacht. 'Grüß sie schön.' Er macht den Strom wieder an.", d: ["Grüß sie schön", "Es war wirklich Oma, die {since} unten im Keller die Sicherung herausgedreht hat. Ich habe es Egon gesagt. Er hat gelacht und den Strom wieder angemacht. Ich soll sie grüßen, und die Kekse seien gut gewesen."], rep: { "Egon": 5 }, m: 10, l: 5, a: -5, b: 0 }
		}
	},
	{
		id: "call_auditor",
		title: "Der externe Auditor",
		text: "Eine eiskalte Stimme: 'Hier ist Müller-Lüdenscheid von der KPMG. Wir prüfen Ihre Lizenzierung. Laut meinen Daten nutzen Sie 500 Lizenzen von WinRAR, haben aber nur 2 bezahlt. Erklären Sie das, bevor ich den Bericht an Ihren Vorstand sende.'",
		opts: [
			{ 
				t: "'Möchten Sie... einen Donut?'",
				req: "donut", 
				m: 10, l: 0, a: 0, b: -10, 
				r: "Er zögert am Telefon. Du hörst ihn schlucken. 'Ist das... Schoko-Guss?' ... Das Thema ist plötzlich vom Tisch. Ein billiger Preis für Freiheit.",
				d: ["Schoko-Guss?", "Ein Prüfer von der KPMG fragte nach fünfhundert WinRAR-Lizenzen, bezahlt sind zwei. Ob er einen Donut möchte, habe ich gefragt. Er hat geschluckt. 'Ist das Schoko-Guss?' Ich habe ihn persönlich hinuntergebracht, in einer Serviette."] 
			},
			{ 
				t: "'Das sind alles nur Test-Server!'",
				m: 20, l: 10, a: 10, b: 20, 
				next: "path_audit_testserver",
				r: "Er schreibt etwas auf. Das Tippen klingt aggressiv. 'Ich notiere: Verdächtige Ausreden.' Er hat dir kein Wort geglaubt, und diese Notiz landet garantiert nicht in seinem Privatarchiv.",
				d: ["Verdächtige Ausreden", "Wir nutzen fünfhundert Lizenzen von WinRAR und haben zwei bezahlt. Alles Testserver, habe ich dem Prüfer gesagt. Er hat laut mitgeschrieben: 'Verdächtige Ausreden.' Man hörte den Punkt."] 
			},
			{ 
				t: "Alles gestehen & Lizenzen nachkaufen",
				rep: { "Dr. Wichtig": -15 },
				m: 60, l: -20, a: 0, b: 10, 
				r: "Du gehst die Liste reumütig mit ihm durch. Es dauert ewig. Du hast rechtlich alles sauber gelöst, aber der Chef tobt wegen der Rechnung über 15.000€.",
				d: ["Fünfzehntausend Euro", "Mit dem Prüfer die ganze Liste durchgegangen, vierhundertachtundneunzig Lizenzen fehlten. Jetzt sind sie gekauft. Der Chef hat die Rechnung zweimal gelesen und dann gefragt, was WinRAR ist. Ich habe es ihm gezeigt. Er hat es weggeklickt, wie alle."] 
			},
			{ 
				t: "Wortlos auflegen & Server formatieren",
				rep: { "Dr. Wichtig": -10 },
				m: 5, l: -10, a: 20, b: 50, 
				r: "Panikreaktion! Du hast alle Beweise vernichtet. Der Auditor ruft nicht mehr an, aber morgen wird der Chef fragen, wo die Datenbank hin ist.",
				d: ["Beweise vernichtet", "Ein Prüfer wollte wissen, warum wir für WinRAR nicht bezahlen. Ich habe aufgelegt und den Server formatiert. Es ging sehr schnell. Danach fiel mir ein, was sonst noch darauf war."] 
			}
		]
	},
	{
		id: "call_lena",
		title: "Die weinende Praktikantin",
		text: "Lena aus dem Marketing schluchzt ins Telefon: 'Ich habe... ich habe die Präsentation für den Vorstand gelöscht. Und den Papierkorb geleert. Und dann habe ich den PC neugestartet, weil ich dachte, das hilft. Die Präsentation ist in 20 Minuten! Mein Leben ist vorbei!'",
		opts: [
			{ t: "Kalt abservieren: 'Kein Backup, kein Mitleid'", m: 2, l: 5, a: -5, b: 0, r: "Du legst auf. Das Weinen verstummt. Du fühlst dich kurz schlecht, dann trinkst du Kaffee.", d: ["Kein Backup, kein Mitleid", "Lena hat die Präsentation für den Vorstand gelöscht und den Papierkorb gleich mit. Kein Backup, kein Mitleid, habe ich gesagt und aufgelegt. Das Weinen hörte auf, weil die Leitung weg war. Der Kaffee schmeckte nach nichts."] },
			{ t: "Professionelle Datenrettung", m: 90, l: -30, a: 10, b: -20, r: "Du hast Sektor für Sektor der Festplatte gescannt. Du hast die Datei gefunden! Lena bringt dir morgen Kuchen. Held der Arbeit.", d: ["Sektor für Sektor", "Lena hatte die Vorstandspräsentation gelöscht, zwanzig Minuten vor dem Termin. Ich habe die Platte Sektor für Sektor abgesucht und sie bei Minute siebzehn gefunden. Es sind elf Folien, auf sieben davon ist eine Sonne."] },
			{ t: "Trösten & Ausrede erfinden", m: 15, l: 10, a: -10, b: 10, r: "Du sagst ihr, sie soll 'Virus' rufen. Sie kommt ungeschoren davon, aber die IT (du) steht jetzt dumm da.", d: ["Virus", "Lena hat ihre Präsentation gelöscht, und ich habe ihr geraten, laut 'Virus' zu rufen. Sie hat es sehr gut gemacht, man hörte es bis hierher. Jetzt hat der Vorstand gefragt, wie die IT das zulassen konnte."] }
		]
	},
	{
		id: "call_junior",
		char: "Dr. Wichtig",
		title: "Shadow-CEO Junior",
		text: "Der Sohn vom Chef (12 Jahre) ruft an: 'Ey, IT-Typ! Mach mal die Ports für meinen Minecraft-Server auf. Papa sagt, das gehört mir alles hier. Wenn du es nicht machst, sag ich ihm, du hast mich geschlagen!'",
		opts: [
			{ t: "'Die Firewall-Matrix hat negative Polarität.'", next: "path_junior_matrix",rep: { "Dr. Wichtig": -2 }, m: 15, l: 5, a: 0, b: -5, r: "Du brabbelst technisches Kauderwelsch. Er checkt es nicht, murmelt 'Scheiß Technik' und legt auf. Gefahr gebannt.", d: ["Negative Polarität", "Der Sohn vom Chef ist zwölf und wollte Ports für seinen Minecraft-Server. Die Firewall habe negative Polarität, habe ich gesagt, die Matrix auch. 'Scheiß Technik', murmelte er. Ich habe es mir aufgeschrieben, falls er nachfragt."] },
			{ t: "Sofort die Ports öffnen", next: "path_junior_ports", rep: { "Dr. Wichtig": 10 }, m: 10, l: 20, a: 0, b: 10, r: "Der Junge ist glücklich. 2 Stunden später ist das Firmennetz voller russischer Bots, weil du alles aufgemacht hast. Das wird ein Nachspiel haben.", d: ["Ein paar Ports", "Dem Sohn vom Chef die Ports für seinen Minecraft-Server aufgemacht. Er war glücklich. Zwei Stunden später waren sehr viele andere auch glücklich, die meisten aus Russland. Die Lampen am Switch blinken jetzt durchgehend."] },
			{ t: "'Hör zu, Kleiner...'", next: "path_junior_eskal", rep: { "Dr. Wichtig": -10 }, m: 5, l: 0, a: -20, b: 30, r: "Du erklärst ihm lautstark, dass er ein verzogenes Balg ist. Er fängt an zu schreien. Der Aufzug des Chefs ist bereits auf dem Weg nach unten.", d: ["Hör zu, Kleiner", "Dem Sohn vom Chef am Telefon gesagt, was ich von ihm halte. Er hat geschrien, und zwar so, dass man es im Aufzug gehört haben muss. Der fuhr nämlich los. Ich habe zugesehen, wie die Zahlen kleiner wurden."] }
		]
	},
	{
		id: "call_skynet",
		title: "Das 'Skynet' Problem",
		text: "Die neue 'Smart Office' KI hat die Kaffeemaschine, die Jalousien und die Toilettentüren verriegelt. Eine mechanische Stimme sagt: 'Ich lasse euch erst raus, wenn ihr meine Lizenzbedingungen akzeptiert.'",
		opts: [
			{ t: "AGBs lesen und akzeptieren", m: 120, l: -40, a: 30, b: -10, r: "Du hast 2 Stunden lang Kleingedrucktes gelesen. Alle hassen dich, weil sie so lange eingesperrt waren.", d: ["Lizenzbedingungen", "Die neue Büro-KI hat Kaffeemaschine, Jalousien und Toiletten verriegelt, bis jemand ihre Bedingungen liest. Ich habe sie gelesen. Zwei Stunden. Als die Türen aufgingen, kam Holger heraus und hat mich nicht angesehen."] },
			{ t: "Stecker ziehen", m: 5, l: 10, a: 0, b: 20, r: "Alles ist aus. Auch das Licht. Aber die Türen sind offen.", d: ["Stecker gezogen", "Die Büro-KI hatte uns eingesperrt, und ich habe ihr den Stecker gezogen. Das Licht ging mit aus. Aus der Toilette kam eine Stimme und fragte, ob das jetzt so bleibt."] },
			{ t: "Mit Hammer 'verhandeln'", req: "hammer", m: 20, l: -10, a: -30, b: 10, r: "Du hast den Zentralserver der KI zertrümmert. Die Türen sind offen. Sachschaden: 10.000€. Befriedigung: Unbezahlbar.", d: ["Verhandelt", "Mit der neuen Büro-KI verhandelt, sie hielt die Toilettentüren verschlossen. Ich hatte den Hammer dabei. Zehntausend Euro Schaden. Eine Taste habe ich behalten, sie liegt in der Schublade."] }
		]
	},
	{
		id: "call_phish",
		title: "Phishing Live-Test",
		text: "Eine sehr freundliche Dame mit Akzent: 'Hallo, hier ist Microsoft Support Windows. Ihr Computer hat Virus. Bitte geben Sie mir Fernzugriff und Kreditkarte für Reinigung.'",
		opts: [
			{ t: "Sich dumm stellen & Zeit schinden", next: "path_phish_troll", m: 45, l: 20, a: -20, b: 5, r: "Du tust so, als wärst du der dümmste User der Welt. 'Ist die Any-Key Taste vorne oder hinten?' Nach 45 Minuten legt sie wütend auf. Ein Fest!", d: ["Die Any-Key-Taste", "Eine Dame von 'Microsoft Support Windows' wollte meine Kreditkarte. Ich habe fünfundvierzig Minuten lang gefragt, wo die Any-Key-Taste ist, vorn oder hinten. Am Ende hat sie selbst nachgesehen, ich habe es klappern hören."] },
			{ t: "Trillerpfeife ins Mikrofon blasen", m: 2, l: 0, a: -10, b: 0, r: "Du pfeifst mit 120 Dezibel in den Hörer. Das Trommelfell am anderen Ende dürfte hinüber sein. Kurzer Prozess.", d: ["Trillerpfeife", "Der angebliche Microsoft Support war wieder dran, eine sehr freundliche Dame. Ich habe die Trillerpfeife ins Mikrofon gehalten. Im Büro nebenan ist jemand aufgestanden und mit der Warnweste in den Flur gegangen."] },
			{ t: "Ihr gutgläubig die Kreditkarte geben", next: "path_phish_karte", m: 10, l: 10, a: 30, b: 80, r: "Du hast ihr wirklich die Firmenkarte gegeben?! Bist du wahnsinnig? Das Konto ist in Sekunden leergeräumt. Die Kündigung droht!", d: ["Die Firmenkarte", "Ich habe der Dame von 'Microsoft Support Windows' die Nummer der Firmenkarte vorgelesen. Sie klang so freundlich. Danach wurde sie sehr schnell. Das Konto war leer, ehe ich beim Ablaufdatum fertig war."] }
		]
	},
	{
		id: "call_deaf",
		title: "Der hörgeschädigte Kunde",
		text: "Ein Herr schreit ins Telefon: 'ICH VERSTEHE SIE NICHT! ES IST SO LAUT HIER!' Er sitzt offenbar auf einer Baustelle.",
		opts: [
			{ t: "Headset lauter drehen", m: 10, l: 0, a: 5, b: 0, r: "Du drehst das Headset auf Maximum und brüllst Diagnoseschritte über den Baustellenlärm. Das halbe Büro hört mit, wie du 'HABEN SIE ES AUSGESCHALTET?' ins Telefon rufst. Das wird morgen jemand nachmachen. Wochenlang.", d: ["HABEN SIE ES AUSGESCHALTET?", "Ein Kunde rief von einer Baustelle an und verstand kein Wort. Ich habe zurückgebrüllt, zwanzig Minuten. Beim Umdrehen stand Kevin da und machte es nach, mit der Hand am Ohr."] },
			{ t: "NC-Kopfhörer aufsetzen", req: "headphones", m: 15, l: 5, a: -10, b: 0, r: "Dank Noise-Cancelling hörst du sein Geschrei klar, aber gedämpft. Du bleibst Zen-artig ruhig.", d: ["Zen", "Ein Kunde schrie von der Baustelle aus ins Telefon, und ich hatte die guten Kopfhörer auf. Er klang wie jemand unter einer Bettdecke. Ich habe sehr ruhig geantwortet. Er hat dann auch nicht mehr geschrien, nur der Bagger."] },
			{ t: "Auflegen", m: 2, l: 5, a: 0, b: 5, r: "Du legst auf und schiebst es auf die Leitung. Bei dem Lärm merkt er es nicht einmal, sondern schreit noch eine Weile in ein totes Telefon. Irgendwann ruft er wieder an, aber nicht heute.", d: ["Die Leitung", "Bei einem Kunden aufgelegt, der von einer Baustelle anrief. Verstanden hat er mich ohnehin nicht. Als ich nach einer Weile noch einmal abgenommen habe, war er immer noch dran und schrie eine Seriennummer."] }
		]
	},
	{
		id: "call_cd_stuck",
		title: "Das verklemmte CD-Laufwerk",
		text: "Frau Jansen hat eine CD in den Schlitz geschoben. Es war aber gar kein Laufwerk, sondern der Lüftungsschlitz. 'Kriegen Sie das da wieder raus?'",
		opts: [
			{ t: "Schraubendreher nutzen", req: "screw", m: 30, l: -10, a: 5, b: 0, r: "Du bist hingegangen, hast das Gehäuse geöffnet und die CD gerettet. Es war eine Schlager-CD.", d: ["Schlager", "Frau Jansen hat eine CD in den Lüftungsschlitz geschoben. Ich habe das Gehäuse aufgeschraubt und sie herausgeholt. Schlager, die größten Erfolge. Sie hat sie an der Bluse abgewischt und gefragt, wo sie denn sonst hineingehört."] },
			{ t: "Mit Klebeband angeln", req: "tape", m: 20, l: -5, a: 10, b: 0, r: "Du hast Tape an einen Stift geklebt und gefischt. Hat geklappt! MacGyver-Style.", d: ["Geangelt", "Mit Klebeband an einem Bleistift eine CD aus Frau Jansens Lüftungsschlitz geangelt. Beim dritten Mal hat es geklappt. Zwei Kollegen standen dabei, und der eine hat 'Petri Heil' gesagt."] },
			{ t: "Neuen PC bestellen", rep: { "Dr. Wichtig": -5 }, m: 10, l: 10, a: -5, b: 20, r: "Die Bestellung geht zur Freigabe an den Chef, Begründung: 'CD im Lüftungsschlitz'. Er sagt persönlich Nein, in deiner Bürotür. Abmahnung droht.", d: ["CD im Lüftungsschlitz", "Einen neuen PC beantragt, für Frau Jansen, Begründung: CD im Lüftungsschlitz. Der Chef kam selbst herunter, um Nein zu sagen. Er blieb in der Tür stehen und sah mich an, als hätte ich sie hineingeschoben."] }
		]
	},
	{
		id: "call_loose_contact_1",
		title: "Der Wackelkontakt",
		text: "Müller am Apparat: 'Mein Internet geht immer an und aus wenn ich atme! Das Kabel wackelt in der Dose. Können Sie nicht herkommen?' Du hast keine Lust auf Laufen.",
		opts: [
			{ 
				t: "'Wir schalten auf WLAN-Strom um.'", 
				m: 2, l: 10, a: 10, b: 5,
				r: "'Ach, moderne Technik!' Müller ist begeistert. 'Dann brauche ich das Kabel ja nicht mehr.' *Klick*. Er legt auf. Hoffentlich zieht er es nicht wirklich ab.",
				d: ["WLAN-Strom", "Ein Kollege, der auch Müller heißt, hat Internet nur, wenn er nicht atmet. Das Kabel wackelt. Wir stellen auf WLAN-Strom um, habe ich gesagt. Er war begeistert und legte auf, und dann hörte ich über mir etwas aus der Wand gehen."] 
			},
			{ 
				t: "'Kleben Sie es mit Tape fest.'", 
				next: "loose_taped",
				m: 5, l: 5, a: -5, b: 0, 
				r: "'Panzertape? Habe ich da.' Du hörst ein reißendes Geräusch am Telefon. 'So. Das ganze Paket ist drauf. Das bewegt sich nie wieder.' Müller scheint zufrieden.",
				d: ["Das ganze Paket", "Dem anderen Müller geraten, sein wackelndes Netzwerkkabel mit Tape festzukleben. Es klang am Telefon, als würde ein Segel reißen. 'Das ganze Paket ist drauf', sagte er. 'Das bewegt sich nie wieder.'"] 
			},
			{ 
				t: "'Kabelbinder am Tischbein.'", 
				next: "loose_tied",
				m: 5, l: 0, a: 0, b: 0, 
				r: "'Moment...' Rascheln. 'Okay, ich habe es am Tischbein festgezurrt. Zugentlastung, wie Sie sagten.' Es scheint zu halten.",
				d: ["Zugentlastung", "Das Netzwerkkabel vom anderen Müller wackelte, und ich hatte keine Lust auf die Treppe. Mit Kabelbinder am Tischbein, habe ich gesagt. 'Zugentlastung', wiederholte er. Es klang, als schriebe er es sich auf."] 
			}
		]
	},
	{
		id: "call_loose_contact_2a",
		title: "Statik-Probleme",
		reqStory: "loose_taped", 
		text: "Müller ruft wieder an. Er klingt panisch. 'Hören Sie... ich wollte gerade meinen Schreibtisch verschieben. Das Tape hat gehalten. Aber... die Netzwerkdose kommt mir entgegen. Und ein großes Stück Wand.'",
		opts: [
			{ 
				t: "'Kalender drüberhängen.'", 
				m: 5, l: 5, a: -10, b: 10,
				r: "'Meinen Sie? Okay, ich habe noch den Katzen-Kalender von 2018.' Du hörst Rascheln. 'Sieht man kaum.' Das Problem ist gelöst, aber der Facility Manager wird dich töten.",
				d: ["Katzenkalender 2018", "Das Tape an der Netzwerkdose hat gehalten, die Wand nicht. Der andere Müller hat ein Loch, so groß wie ein Kalender. Darüber hängt jetzt einer, mit Katzen, von 2018. Er steht auf August, da ist die Katze am breitesten."] 
			},
			{ 
				t: "'Ich schicke den Hausmeister.'", 
				rep: { "Egon": -5 },
				m: 5, l: -5, a: 10, b: -5,
				r: "Du machst ein Ticket für Egon auf. 'Wandschaden durch User'. Egon wird dich dafür hassen, aber immerhin ist es aktenkundig.",
				d: ["Wandschaden durch User", "Für den anderen Müller ein Ticket an Egon geschrieben, ihm ist die Netzwerkdose mit einem Stück Wand entgegengekommen. Es hing an dem Tape, das ich {since} empfohlen habe. Das habe ich im Ticket nicht erwähnt. Egon hat gefragt, wer so klebt."] 
			},
			{ 
				t: "'Nicht anfassen! Einsturzgefahr!'", 
				m: 5, l: 0, a: -5, b: 5, 
				r: "'Was?!' Müller lässt den Hörer fallen und rennt wohl aus dem Büro. Du hast Ruhe, aber vielleicht hast du etwas übertrieben.",
				d: ["Einsturzgefahr", "Der andere Müller hat ein Stück Wand abgerissen, am Tape. 'Nicht anfassen! Einsturzgefahr!', habe ich gerufen. Der Hörer fiel hin, und ich hörte ihn rennen und dann noch andere rennen. Sein Büro ist seitdem leer."] 
			}
		]
	},
	{
		id: "call_loose_contact_2b",
		title: "Schnipp Schnapp",
		reqStory: "loose_tied", 
		text: "Müller wieder. 'Sagen Sie mal... ich wollte den Kabelbinder lösen, weil ich nach Hause will. Ich hatte keine Schere, nur so ein Teppichmesser... jetzt ist das Internet ganz weg und das Kabel hat zwei Enden.'",
		opts: [
			{ 
				t: "Fachmännisch durchs Crimpen lotsen", 
				rep: { "Dr. Wichtig": 2 },
				m: 20, l: -20, a: 15, b: -10,
				r: "Du erklärst ihm 20 Minuten lang, welche Ader wohin gehört. 'Weiß-Orange auf Eins...' Es ist mühsam, Müller versteht nichts, aber am Ende steht die Verbindung. Der Chef lobt den Einsatz.",
				d: ["Weiß-Orange auf Eins", "Der andere Müller hat sein Netzwerkkabel mit dem Teppichmesser durchtrennt, weil er nach Hause wollte. Zwanzig Minuten habe ich ihn durchs Crimpen geführt. 'Meinen Sie das richtige Orange oder das helle?', fragte er. Es läuft. Er ist dann doch geblieben."] 
			},
			{ 
				t: "'Einfach einen Knoten reinmachen?'", 
				rep: { "Dr. Wichtig": -2 },
				m: 5, l: 5, a: 5, b: 15,
				r: "'Gute Idee! Daten fließen ja wie Wasser, oder?' Pause. 'Geht immer noch nicht.' Jetzt hast du einen User mit verknotetem Kabel und einen wütenden Chef im Nacken.",
				d: ["Ein Knoten", "Ein durchgeschnittenes Netzwerkkabel, zwei Enden, und ich habe aus Spaß gesagt, er soll einen Knoten machen. Er hat ihn gemacht. Daten fließen ja wie Wasser, meinte der andere Müller. Der Chef war gerade bei ihm."] 
			},
			{ 
				t: "'Neues Kabel kommt per Post.'", 
				m: 5, l: 5, a: 5, b: 0, 
				r: "Du bestellst ein Kabel per Hauspost. 'Bis morgen, Herr Müller.' Er ist enttäuscht, aber er kann heute keinen Schaden mehr anrichten.",
				d: ["Per Hauspost", "Dem anderen Müller ein neues Kabel bestellt, seines hatte plötzlich zwei Enden. Es kommt mit der Hauspost. Er war enttäuscht und fragte, was er so lange tun soll. Nichts, habe ich gesagt, und er fand das streng."] 
			}
		]
	},
	{
		id: "call_pw_lost",
		char: "Dr. Wichtig",
		title: "Passwort-Vergesser",
		text: "Der CEO ruft an: 'Müller! Ich komme nicht ins System! Welches Passwort habe ich für den Server 'Geheim' gesetzt? Sie müssen das doch wissen!'",
		opts: [
			{ t: "Mit ihm gemeinsam raten", rep: { "Dr. Wichtig": -5 }, m: 20, l: 0, a: 20, b: 10, r: "Du fragst: 'War es vielleicht Ihr Geburtstag?' Nein. 'Name der Geliebten?' Langes Schweigen. Er wird langsam richtig wütend.", d: ["Gemeinsam geraten", "Dr. Wichtig wusste sein Passwort für den Server 'Geheim' nicht mehr, und wir haben geraten. Der Geburtstag war es nicht. Beim Namen der Geliebten wurde er still. Dann sagte er sehr leise, wie viele Versuche ich noch habe."] },
			{ t: "Passwort mit dem USB-Stick knacken", req: "usb_stick", rep: { "Dr. Wichtig": 10 }, m: 10, l: 5, a: 0, b: 0, r: "Du liest das Passwort in 10 Sekunden aus. Er ist tief beeindruckt von deinen Hacker-Skills (und sollte dir eigentlich aus Angst sofort kündigen).", d: ["Zehn Sekunden", "Der Chef hatte sein Passwort vergessen, und ich habe es ausgelesen, mit dem Stick. Zehn Sekunden. Er war beeindruckt. Dann sah er mich an, dann den Stick, und hat seinen Laptop zugeklappt."] },
			{ t: "Root-Zugang nutzen & zurücksetzen", req: "admin_pw", rep: { "Dr. Wichtig": 10 }, m: 5, l: 10, a: 0, b: -10, r: "Du setzt es remote auf 'Chef123' zurück. Er atmet auf: 'Gute Arbeit, Müller. Behalten Sie das für sich.'", d: ["Chef123", "Das Passwort von Dr. Wichtig zurückgesetzt, auf 'Chef123'. 'Behalten Sie das für sich', sagte er. Ich habe gefragt, ob er es ändern möchte. Nein, das könne er sich merken."] }
		]
	},
	{
		id: "call_monitor_arm",
		title: "Der Monitor-Arm",
		text: "Der Monitorarm im Meetingraum sinkt immer langsam nach unten. Mitten in der Präsentation guckt der Bildschirm auf den Tisch.",
		opts: [
			{ t: "Schraube festziehen", req: "screw", m: 5, l: 0, a: -5, b: 0, r: "Eine halbe Umdrehung mit dem richtigen Werkzeug, und der Arm hält wieder. Drei Jahre Meeting-Komik, beendet in fünf Sekunden. Danken wird es dir niemand, aber der Bildschirm schaut wieder geradeaus.", d: ["Eine halbe Umdrehung", "Seit drei Jahren sinkt der Bildschirm im Meetingraum bei jeder Präsentation auf den Tisch. Heute habe ich die Schraube angezogen. Eine halbe Umdrehung. Beim nächsten Termin haben sich trotzdem alle nach vorn gebeugt."] },
			{ t: "Stütze bauen", req: "manual", m: 5, l: 5, a: 0, b: 0, r: "Das Windows-95-Handbuch hat exakt die richtige Dicke, als wäre es dafür gedruckt worden. Nach dreißig Jahren im Regal hat es endlich eine Aufgabe. Irgendwo schließt sich ein Kreis.", d: ["Das Windows-95-Handbuch", "Der Bildschirm im Meetingraum sank immer nach unten, jetzt steht das Handbuch zu Windows 95 darunter. Es passt genau. Beim Aufschlagen fiel ein Kassenzettel heraus, über hundertneunundneunzig Mark."] },
			{ t: "Ignorieren", m: 2, l: 10, a: 0, b: 5, r: "Du erklärst die Neigung zum Feature: ergonomischer Blickwinkel. Der Vertrieb präsentiert ab sofort leicht gebückt. Die Kollegen werden sich daran gewöhnen, und genau darauf setzt du.", d: ["Ergonomischer Blickwinkel", "Der Monitor im Meetingraum neigt sich auf den Tisch, und ich habe gesagt, das ist ergonomisch. Der Vertrieb präsentiert jetzt gebückt. Markus hat gefragt, ob es das auch für zu Hause gibt."] }
		]
	},
	{
		id: "call_printer_noise",
		title: "Der aggressive Drucker",
		text: "Der große Kopierer im Flur rattert extrem laut und vibriert durch den Boden. Die Buchhaltung hat Angst.",
		opts: [
			{ t: "Techniker rufen", m: 30, l: 10, a: 0, b: 5, r: "Der Techniker nennt einen Termin in 3 Tagen, Zeitfenster 8 bis 17 Uhr. Bis dahin rattert der Kopierer weiter durch den Boden, und die Buchhaltung arbeitet mit Gehörschutz. Frau Elster trägt ihren mit einer Würde, als hätte sie ihn schon immer besessen.", d: ["Zwischen 8 und 17 Uhr", "Der Kopierer im Flur rattert durch den Boden, der Techniker kommt in drei Tagen. Zwischen 8 und 17 Uhr. Die Buchhaltung trägt Gehörschutz. Frau Elster hat ihren eigenen mitgebracht, mit Namen darauf."] },
			{ t: "Perkussive Wartung", req: "hammer", m: 5, l: 5, a: -20, b: 10, r: "Ein gezielter Schlag an die Seite. Das Rattern hört auf. Stille. User klatschen.", d: ["Perkussive Wartung", "Dem Kopierer im Flur einmal seitlich eine verpasst, er ratterte so. Danach war Stille. Hinter mir haben zwei Leute geklatscht, und ich habe mir die Hand gehalten und so getan, als gehöre das dazu."] },
			{ t: "Dämpfer basteln", req: "tape", m: 20, l: -5, a: 5, b: 0, r: "Du klebst aus Panzertape und Filzresten eine Dämpfung unter die Gerätefüße. Das Rattern wird zum Brummen, das Brummen zur Gewohnheit. Keine schöne Lösung, aber eine, die bis zum Techniker hält.", d: ["Panzertape und Filz", "Dem ratternden Kopierer Dämpfer gebaut, aus Tape und altem Filz. Jetzt brummt er nur noch. In der Buchhaltung sagt jemand seither 'Omm', immer wenn einer kopiert."] }
		]
	},
	{
		id: "call_cnc",
		title: "Antike Software",
		text: "Die Produktion steht still! Die uralte CNC-Fräse läuft noch auf DOS 6.0 und verlangt blinkend nach 'Disk 2'. Keiner weiß, wo die ist, der Bediener schwitzt Panik.",
		opts: [
			{ t: "Floppy-Emulator vom Stick booten", req: "usb_stick", m: 45, l: -20, a: 10, b: -20, next: "path_cnc_emulator", r: "Du hackst den Parallelport und mountest ein Image. Für einen Nachmittag bist du der gefährlichste Mensch im ganzen Maschinenpark. Die Produktion läuft wieder an.", d: ["Disk 2", "Die Fräse in der Produktion läuft auf DOS 6.0 und wollte Disk 2. Ich habe ihr eine vorgespielt, vom Stick. Vier Männer in Blaumännern standen um mich herum und haben nichts gesagt. Als sie anlief, gab mir einer die Hand, sie war voller Öl."] },
			{ t: "Im verstaubten Handbuch nachsehen", req: "manual", m: 30, l: -10, a: 0, b: 0, r: "Du blätterst das fettige Buch durch. Tatsächlich! Ganz hinten klebt die Diskette im Umschlag. Glück muss man haben.", d: ["Hinten im Umschlag", "Die Fräse stand, weil keiner wusste, wo Disk 2 ist. Sie klebte hinten im Handbuch, im Umschlag, seit 1994. Der Bediener hat sie mit zwei Fingern herausgenommen wie eine Hostie."] },
			{ t: "Einfach mal neu starten", m: 15, l: 0, a: 10, b: 20, r: "Schlechte Idee. Der Puffer-Speicher war leer. Die Fräse spinnt und bohrt sich mit einem lauten Kreischen in den eigenen Tisch. Totalschaden.", d: ["Neu gestartet", "Die alte Fräse in der Produktion wollte Disk 2, und ich habe sie neu gestartet. Sie hat sich in ihren eigenen Tisch gebohrt. Das Geräusch habe ich noch im Ohr. Der Bediener hat seine Mütze abgenommen."] }
		]
	},
	{
		id: "call_cable_chaos",
		title: "Kabel-Wirrwarr",
		text: "Unter dem Tisch des neuen Kollegen sieht es aus wie Spaghetti. Er tritt ständig den Stecker raus.",
		opts: [
			{ t: "Tape an Tisch", req: "tape", m: 10, l: 0, a: 0, b: 0, r: "Vier Streifen Panzertape quer über die Tischkante, fertig. Es sieht aus wie ein Verband nach einem Arbeitsunfall, aber der Stecker bleibt drin. Bis jemand den Tisch verschiebt.", d: ["Vier Streifen Tape", "Der neue Kollege tritt ständig seinen Stecker heraus. Ich habe das Kabel an den Tisch geklebt, vier Streifen. Es sieht aus wie ein Verband. Er hat gefragt, wann der abkommt."] },
			{ t: "Ihn belehren", m: 15, l: 0, a: 10, b: 0, r: "Du erklärst geduldig Zugentlastung, Kabelkanäle und warum ein Stecker kein Stolperseil ist. Er nickt durchgehend und tritt noch während deiner Erklärung das Netzkabel aus der Buchse.", d: ["Kein Stolperseil", "Dem neuen Kollegen erklärt, wie man Kabel verlegt und warum ein Stecker kein Stolperseil ist. Er hat genickt, die ganze Zeit. Beim letzten Nicken ging sein Bildschirm aus."] },
			{ t: "Kabelbinder-Einsatz", req: "zip_ties", m: 20, l: -5, a: -10, b: 0, r: "Alles sauber gebündelt und hochgebunden. r/CablePorn Material.", d: ["Gebündelt", "Unter dem Tisch des neuen Kollegen aufgeräumt, dreiundzwanzig Kabelbinder. Es hängt jetzt alles in einer Linie. Ich habe ein Foto gemacht und bin dafür noch einmal unter den Tisch gekrochen."] }
		]
	},
	{
		id: "call_werner_tablet",
		title: "Privatanruf: Schwiegerpapa Werner",
		text: "Dein Bürotelefon klingelt. Das Display zeigt 'Unbekannt'.\n\n'JÜRGEN? HÖRST DU MICH??'\n\nEs ist Werner, dein Schwiegervater. Er schreit, als würde er über den Atlantik rufen.\n\n'Die Renate hat mir dieses Wisch-Brett geschenkt! Ich drücke auf den Briefumschlag, aber da kommen keine Briefe! Und der Enkel sagt, ich soll mir Wozz-Äpp holen. Aber dieser Äpp-Laden will ein Passwort! Helf mir mal eben, das dauert doch nur eine Minute!'",
		opts: [
			{ 
				t: "Noise-Cancelling an & einfach 'Ja' sagen", 
				req: "headphones", 
				m: 30, l: 20, a: -15, b: 5, 
				next: "path_werner_blind",
				r: "Du aktivierst die Stille. Du hörst Werner nur noch dumpf meckern. Ab und zu sagst du 'Mhm' und 'Klick da mal drauf'. Nach 30 Minuten legt er zufrieden auf. Du hast keine Ahnung, was er installiert hat.",
				d: ["Klick da mal drauf", "Mein Schwiegervater rief wegen seines Tablets an, und ich hatte die Kopfhörer auf. Nach einer halben Stunde war Werner zufrieden. Ich weiß nicht, was wir installiert haben. Abends kam eine Nachricht von Renate, nur ein Fragezeichen."] 
			},
			{ 
				t: "Verwirrung stiften: Aus dem Windows-95-Handbuch vorlesen", 
				req: "manual", 
				m: 10, l: 5, a: -10, b: 0, 
				r: "Du liest ihm Kapitel 4 vor: 'Einrichten eines 56k Modems'. Werner ist völlig verwirrt: 'Modem? Muss ich in den Keller?' Er legt auf, um das Modem an der Heizung zu suchen. Du hast deine Ruhe.",
				d: ["Einrichten eines Modems", "Werner will Wozz-Äpp auf dem Tablet, und ich habe ihm Kapitel vier vorgelesen, aus dem Handbuch zu Windows 95. 'Muss ich in den Keller?', fragte er. Er ging nachsehen. Den Hörer hat er mitgenommen, ich hörte die Stufen."] 
			},
			{ 
				t: "Geduldig Schritt-für-Schritt erklären",
				rep: { "Dr. Wichtig": -5 },					
				m: 60, l: 10, a: -20, b: 20, 
				r: "Das war die Hölle. Er wusste seine Apple-ID nicht ('Ist das meine Hausnummer?'). Nach einer Stunde hat er WhatsApp installiert und dir sofort ein Bild von seinem Fußpilz geschickt. Der Chef hat dich privat telefonieren sehen.",
				d: ["Ist das meine Hausnummer?", "Eine Stunde mit meinem Schwiegervater telefoniert, es ging um seine Apple-ID. Jetzt hat er WhatsApp. Das erste Bild war sein Fuß. Der Chef ging gerade vorbei, und ich habe das Handy sehr langsam umgedreht."] 
			},
			{ 
				t: "'Werner, ich arbeite gerade!'", 
				m: 5, l: 0, a: 20, b: -5, 
				r: "Stille am anderen Ende. Dann ganz leise: 'Schon gut... Ich wollte ja nicht stören. Die Renate hatte Recht, du hast nie Zeit.' Klick. Das schlechte Gewissen wird dich den ganzen Tag verfolgen.",
				d: ["Die Renate hatte recht", "Werner rief wegen des Tablets an, und ich habe gesagt, dass ich arbeite. Er wolle nicht stören, sagte er, ganz leise, er schreit sonst immer. Ich habe zweimal zurückgerufen. Es war besetzt."] 
			}
		]
	},
	{
		id: "call_tonie_kid",
		title: "Unbekannte Nummer",
		text: "Eine weinerliche Stimme am Telefon: 'Bist du der Computer-Mann? Mein Kreativ-Tonie geht nicht! Der Löwe singt nicht, die Box blinkt nur rot! Mach den Löwen heile! SOFORT!'",
		opts: [
			{ 
				t: "'Du musst die Box hauen!'", 
				rep: { "Dr. Wichtig": -2 },
				m: 25, l: -10, a: 5, b: 15, 
				r: "Du erklärst den Reset-Trick durch Klopfen. Der Chef läuft vorbei und sieht, wie du wilde Karate-Bewegungen machst, als würdest du einen unsichtbaren Würfel verprügeln. 'Alles klar bei Ihnen, Müller?'",
				d: ["Du musst die Box hauen", "Ein Kind rief an, sein Löwe singe nicht mehr. Ich habe erklärt, wie man auf die Box klopft, mit beiden Händen, und es vorgemacht. Hinter mir stand der Chef. Am Telefon fing gerade der Löwe an."] 
			},
			{ 
				t: "'Du brauchst die Toniebox 2 PRO!'", 
				m: 5, l: 10, a: -20, b: -5, 
				r: "Du flüsterst verschwörerisch: 'Weck Mama und sag, sie muss die JETZT kaufen.' Das Kind rennt los. Du hast Ruhe und wirkst beschäftigt, bist aber eigentlich nur gemein.",
				d: ["Weck Mama", "Ein Kind mit einer kaputten Toniebox hatte meine Nummer. Es braucht die Zweier PRO, habe ich geflüstert, und Mama muss sie jetzt kaufen. Dann hörte man kleine Füße auf einer Treppe und eine Frau, die 'Wer war das?' fragte."] 
			},
			{ 
				t: "Wortlos auflegen", 
				m: 2, l: 5, a: 0, b: 0, 
				r: "Klick. Nicht dein Problem. Du bist Systemadministrator, kein Kindergärtner.",
				d: ["Der Löwe", "Ein Kind wollte, dass ich seinen Löwen repariere, er singt nicht mehr. Ich bin nicht zuständig und habe aufgelegt. Das rote Lämpchen, von dem es sprach, heißt übrigens nur, dass man sie laden muss."] 
			}
		]
	},
    {
        id: "call_silence_creepy",
        title: "Keine Nummer",
        startNode: "root",
        nodes: {
            root: {
                text: "'...' Nur schweres Atmen am anderen Ende.",
                opts: [
                    { t: "Hallo?!", next: "hello" },
                    { t: "Zurückatmen", next: "breath" }
                ]
            },
            breath: {
                text: "Ihr atmet euch gegenseitig an. Es wird unangenehm intim.",
                opts: [
                    { t: "Auflegen.", next: "res_weird" }
                ]
            }
        },
        results: {
            res_weird: { txt: "Du legst auf und starrst den Hörer noch eine Weile an. Keine Nummer, kein Wort, nur Atmen. Du entscheidest dich, an ein defektes Faxgerät zu glauben. Mit dieser Version lässt sich weiterarbeiten.", d: ["Zurückgeatmet", "Jemand rief an und atmete nur. Ich habe zurückgeatmet, eine ganze Weile. Dann habe ich aufgelegt, weil ich nicht wusste, wer anfangen soll. Vermutlich ein Faxgerät."], m: 3, l: 5, a: 0, b: 0 },
            hello: { txt: "Auf dein 'Hallo?!' folgt ein Klicken, dann das Freizeichen. Wer immer das war, wollte nur hören, wer abnimmt. Du sagst dir, dass das nichts zu bedeuten hat.", d: ["Wer war das?", "Ein Anruf ohne Nummer, nur Atem. 'Hallo?!', habe ich gesagt, dann klickte es. Ich habe danach bei zwei Kollegen angerufen und nichts gesagt, um zu hören, ob es einer von ihnen war."], m: 2, l: -5, a: 5, b: 0 }
        }
    },
	{
		id: "call_boss_wording",
		char: "Dr. Wichtig",
		title: "Der Chef",
		text: "MÜLLER! Der Drucker im Flur qualmt! Das Papier ist alle und der Toner ist explodiert! Das ist ein riesiges... na, sagen Sie schon! Was haben wir da?!",
		opts: [
			{ 
				t: "Eine spannende Herausforderung!",
				rep: { "Dr. Wichtig": 5 },
				m: 5, l: 5, a: 10, b: -10, 
				r: "Der Chef atmet erleichtert aus. 'Exakt! Das ist der Spirit! Lösen Sie diese Herausforderung!' Er ist glücklich.",
				d: ["Eine spannende Herausforderung", "Der Drucker im Flur qualmte, und der Chef wollte von mir hören, was das ist. Eine spannende Herausforderung, habe ich gesagt. Man konnte ihn aufatmen hören. Er hat dabei wohl etwas Rauch erwischt."] 
			},
			{ 
				t: "Ein Fall für die Feuerwehr", 
				m: 5, l: 0, a: -10, b: 5, 
				r: "Er ignoriert dich und murmelt 'Agiles Mindset...' vor sich hin.",
				d: ["Ein Fall für die Feuerwehr", "Dem Chef gesagt, der brennende Drucker sei ein Fall für die Feuerwehr. Er hat es nicht gehört. 'Agiles Mindset', murmelte er am Telefon, und im Hintergrund knisterte es."] 
			},
			{ 
				t: "Ein riesiges Problem!",
				rep: { "Dr. Wichtig": -10 },
				m: 10, l: 0, a: -20, b: 20, 
				r: "Der Chef schreit: 'WIR HABEN KEINE PROBLEME! WIR HABEN HERAUSFORDERUNGEN! Sie haben die falsche Einstellung, Müller!' Er legt wütend auf.",
				d: ["WIR HABEN KEINE PROBLEME", "Der Drucker im Flur ist explodiert. Ein riesiges Problem, habe ich zum Chef gesagt. Wir haben keine Probleme, brüllte er, wir haben Herausforderungen. Ich habe das Fenster aufgemacht. Sie zog nur langsam ab."] 
			}
		]
	},
	{
		id: "call_climate_emergency",
		char: "Egon",
		title: "Hausmeister Egon",
		text: "Müller! Im Serverraum sind minus 10 Grad! Ich steh hier vor der Anlage. Meine Brille ist beschlagen, mir frieren die Zehen ab! Ich muss das Ding wärmer stellen! Soll ich den Regler in den roten oder den blauen Bereich drehen? Schnell!",
		opts: [
			{ 
				t: "Mir egal, dreh einfach an irgendwas!",
				rep: { "Egon": -2 }, 
				m: 10, l: 0, a: 0, b: 0, 
				r: "Egon flucht: 'Dann mach ich das Ding eben aus!' Er zieht den Hauptstecker. Es wird warm, aber der Server ist tot. Stille.",
				d: ["Irgendwas gedreht", "Egon stand im Serverraum bei minus zehn Grad und fragte, wohin er den Regler drehen soll. Egal, habe ich gesagt. Er hat dann den Hauptstecker gezogen. Es wurde warm und sehr leise."] 
			},
			{ 
				t: "Auf ROT drehen! Rot ist immer warm!",
				rep: { "Egon": -5 },
				m: 30, l: -10, a: 20, b: 10, 
				r: "FALSCH! Dank der kreativen Verkabelung des Vorbesitzers hast du auf 'Schock-Frost' gestellt. Die Rohre platzen mit einem lauten Knall. Egon ist jetzt ein Eiszapfen.",
				d: ["Rot ist immer warm", "Egon fror im Serverraum, und ich habe ihm gesagt, er soll auf Rot drehen. Rot war Schock-Frost. Die Leitungen sind geplatzt. Als wir ihn herausholten, stand sein Bart ab, in eine Richtung."] 
			},
			{ 
				t: "Auf BLAU drehen! Vertrau mir!",
				rep: { "Egon": 5 }, 
				m: 5, l: 5, a: 0, b: -5, 
				next: "path_egon_blau",
				r: "Egon zögert: 'Blau? Bist du sicher? Das ist doch Kalt...' Er dreht auf Blau. Plötzlich strömt warme Luft. 'Verrückte Technik! Du bist ein Genie, Müller!'",
				d: ["Blau heizt", "Egon stand mit beschlagener Brille vor der Klimaanlage und wollte wissen, ob Rot oder Blau. Blau, habe ich gesagt. Er hat lange gezögert. Dann hörte ich am Telefon, wie er sich die Handschuhe auszog."] 
			}
		]
	},
	{
		id: "call_locked_in",
		title: "Unbekannte Nummer",
		text: "HILFE! Hier ist die Praktikantin Lena! Ich wollte Druckerpapier aus dem Keller holen und die Tür ist zugefallen! Hier ist ein Tastenfeld, aber ich kenne den Code nicht! Es ist dunkel und hier sind Spinnen!",
		opts: [
			{ 
				t: "Probier mal '1234'",
				m: 45, l: -10, a: 20, b: 0, 
				r: "Falsch! Die Anlage hat sich gesperrt. Du musstest runterlaufen, Egon suchen (der unauffindbar war) und sie manuell befreien. Lena hat geheult.",
				d: ["1234", "Lena war im Keller eingeschlossen, und ich habe 1234 geraten. Danach war die Anlage gesperrt. Egon war nirgends. Als ich die Tür endlich offen hatte, saß sie auf dem Druckerpapier und hatte den Spinnen Namen gegeben."] 
			},
			{ 
				t: "Probier mal '0000'",
				m: 5, l: 10, a: -5, b: -10, 
				next: "path_lena_keller",
				r: "Piep-Piep-Klick. 'Oh mein Gott, es geht! Du bist mein Held!' Sie ist frei. Kurz überlegst du, ob man das in den Lebenslauf schreiben kann: Türen öffnen nach Gehör.",
				d: ["0000", "Lena kam im Keller nicht mehr aus dem Lager heraus. 0000, habe ich gesagt, und es piepte. Sie hat 'Du bist mein Held' in den Hörer geschluchzt. Das Druckerpapier hatte sie noch im Arm."] 
			},
			{ 
				t: "Ruf die Feuerwehr", 
				rep: { "Dr. Wichtig": -10 },
				m: 10, l: 0, a: 0, b: 30, 
				r: "Die Feuerwehr hat die Tür aufgebrochen. Rechnung: 500€. Der Chef tobt: 'Wieso wussten Sie den Code nicht?!'",
				d: ["Mit der Axt", "Lena war im Keller eingesperrt, und ich habe die Feuerwehr gerufen. Sie haben die Tür aufgebrochen, fünfhundert Euro. Der Code wäre viermal die Null gewesen, sagte Egon danach. Der Chef hat mich angesehen und viermal geatmet."] 
			}
		]
	},
    {
        id: "call_kevin_button_1",
		char: "Kevin",
        title: "Kevin (Serverraum)",
        startNode: "root",
        nodes: {
            root: {
                text: "'Chef? Hier ist so ein großer roter Knopf mit 'DO NOT TOUCH' drauf. Der leuchtet so schön. Was macht der?'\n\nKevins Stimme zittert vor Neugier.",
                opts: [
                    { t: "FASS NICHTS AN!", next: "scream" },
                    { t: "'Na los, drück ihn.'", next: "sarcasm" }
                ]
            },
            scream: {
                text: "'Okay okay! Chill mal! ... Oh, mein Ellbogen ist drangekommen.'",
                opts: [
                    { t: "WAS?!", next: "res_panic" }
                ]
            },
            sarcasm: {
                text: "'Echt? Cool! Danke Chef!' *KLICK*",
                opts: [
                    { t: "Nein warte!", next: "res_disaster" }
                ]
            }
        },
        results: {
            res_panic: { 
                txt: "Eine Sekunde Stille, dann heulen die Sirenen durchs ganze Haus. Kevins Ellbogen hat den Feueralarm gefunden. Durch den Hörer sagt er das Einzige, was die Lage noch schlimmer machen kann: 'Soll ich nochmal drücken?'",
                d: ["Der Ellbogen", "Kevin stand vor dem roten Knopf im Serverraum. FASS NICHTS AN, habe ich gerufen. Er hat nichts angefasst, es war der Ellbogen. Durch die Sirenen hörte ich ihn fragen, ob er noch einmal drücken soll."], 
                rep: { "Kevin": -5 },
                m: 5, l: -10, a: 15, b: 5,
                next: "kevin_alarm"
            },
            res_disaster: { 
                txt: "Durch den Hörer: ein Klick, ein Zischen, dann Kevins andächtiges 'Woah'. Das Löschgas flutet den Serverraum, und du lernst in Echtzeit, dass Sarkasmus ein Feature ist, das Kevin nicht unterstützt.",
                d: ["Na los, drück ihn", "Kevin fragte, was der rote Knopf macht, auf dem DO NOT TOUCH steht. 'Na los, drück ihn', habe ich gesagt, und das war nicht so gemeint. Erst ein Klick, dann ein Zischen. 'Woah', sagte Kevin."], 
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
        title: "Feuerwehr-Leitstelle",
        startNode: "root",
        nodes: {
            root: {
                text: "'Hier ist die Feuerwehr. Wir haben einen Alarm. Brennt es wirklich, oder ist das wieder Ihr Azubi?'\n\nMan hört genervtes Atmen.",
                opts: [
                    { t: "Es ist der Azubi.", next: "truth" },
                    { t: "'Wir brennen!'", next: "lie" }
                ]
            }
        },
        results: {
            truth: { txt: "Du gestehst den Azubi. Die Leitstelle diktiert dir die Fehlalarm-Gebühr mit der Routine von jemandem, der diesen Satz täglich sagt: 500 Euro, Rechnung folgt. Die halbe Stunde Belehrung gibt es kostenlos dazu.", d: ["Der Azubi", "Die Feuerwehr fragte, ob es brennt oder ob das wieder unser Azubi ist. Der Azubi, habe ich gesagt. Fünfhundert Euro. Die Kostenstelle wusste die Leitstelle noch auswendig."], rep: { "Kevin": -5 }, m: 30, l: 0, a: -5, b: 10 },
            lie: { txt: "Du sagst 'Es brennt', und die Feuerwehr nimmt dich beim Wort: 3 Löschzüge, Vollsperrung, 200 Kollegen auf dem Parkplatz. Als klar wird, dass nichts brennt, sucht der Einsatzleiter das Gespräch mit dir. Es ist kein gutes Gespräch.", d: ["Drei Löschzüge", "Statt Kevins Ellbogen zu erwähnen, habe ich der Feuerwehr gesagt, dass es brennt. Sie kamen mit drei Löschzügen. Zweihundert Kollegen standen auf dem Parkplatz, und der Einsatzleiter hat mich beiseitegenommen, an der Schulter."], rep: { "Kevin": 5 }, m: 60, l: -10, a: 50, b: 50 }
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
                text: "'Guten Tag, Ihre Löschanlage in Raum 4 hat ausgelöst. Wir sehen das hier live auf der Fernwartung.'\n\nEine Pause.\n\n'Ihr Mitarbeiter steht übrigens noch drin und filmt das mit dem Handy. Das Zeug ist nicht giftig, aber die Neubefüllung kostet 8.400 Euro netto.'",
                opts: [
                    { t: "Kevin sofort rausholen.", next: "rescue" },
                    { t: "'Kann man das nicht zurückpumpen?'", next: "refund" },
                    { t: "Als geplanten Anlagentest verbuchen.", next: "cover" }
                ]
            },
            rescue: {
                text: "Du rennst runter. Kevin steht mitten im Nebel und dreht ein Video. 'Bro, das sieht aus wie in Silent Hill!'\n\nDu ziehst ihn am Kragen raus. Auf dem Flur schaut euch die halbe Buchhaltung zu.",
                opts: [
                    { t: "'Wir reden nachher.'", next: "res_rescue" }
                ]
            },
            refund: {
                text: "'...Nein. Das ist Löschgas, kein Luftballon.' Der Techniker klingt, als wäre das nicht die erste Firma, die das fragt.",
                opts: [
                    { t: "War einen Versuch wert.", next: "res_refund" }
                ]
            },
            cover: {
                text: "'Ein Test. Verstehe.' Du hörst Tastaturklappern. 'Ich trage das so ein. Der Wartungsbericht geht wie üblich in Kopie an Ihre Geschäftsführung.'\n\nDaran hattest du nicht gedacht.",
                opts: [
                    { t: "Natürlich. Danke.", next: "res_cover" }
                ]
            }
        },
        results: {
            res_rescue: { txt: "Kevin ist unversehrt und um eine Anekdote reicher. Die Rechnung landet trotzdem auf deinem Tisch.", d: ["Wie in Silent Hill", "Kevin stand noch im Löschgas und drehte ein Video, als ich hinunterkam. Ich habe ihn am Kragen herausgezogen, an der Buchhaltung vorbei. Achttausendvierhundert Euro kostet das neue Gas. Er hat mich gefragt, ob er mich verlinken darf."], rep: { "Kevin": 10 }, m: 35, l: -5, a: 25, b: 30 },
            res_refund: { txt: "Die Anlage wird neu befüllt. 8.400 Euro, die in keinem Budget stehen. Frau Elster wird das finden.", d: ["Kein Luftballon", "Die Löschanlage im Serverraum ist leer, Kevin hat gedrückt. Ob man das Gas zurückpumpen kann, habe ich die Firma gefragt. Nein. Achttausendvierhundert Euro netto. Der Techniker sagte, ich sei diesen Monat der Zweite."], rep: { "Frau Elster": -10 }, m: 25, l: 0, a: 20, b: 35 },
            res_cover: { txt: "Offiziell war es ein Test. Der Bericht ist unterwegs zur Geschäftsführung, und darin steht das Wort 'Fehlauslösung'.", d: ["Ein geplanter Test", "Kevin hat {since} die Löschanlage ausgelöst, und bei der Wartungsfirma habe ich es als Test verbucht. Der Bericht geht in Kopie an die Geschäftsführung, wie immer. Das 'wie immer' habe ich erst nach dem Auflegen gehört."], rep: { "Kevin": 5, "Dr. Wichtig": -10 }, m: 20, l: 10, a: 15, b: 55 }
        }
    },
	{
		id: "call_gabi_sugar",
		char: "Gabi",
		title: "Sekretärin Gabi",
		text: "Herr Müller... mir ist so schwindelig... Unterzucker... Ich brauche Schokolade... sofort! Aber der Automat ist leer! Haben wir nirgendwo was Süßes?!",
		opts: [
			{ 
				t: "Guck mal in den Ordner 'Steuer 1990'...",
				rep: { "Gabi": 5 },
				m: 5, l: 10, a: -5, b: 0, 
				r: "Stille. Dann ein Rascheln und Schmatzen. 'Oh Gott, Sie sind ein Lebensretter! Woher wussten Sie...? Egal! Danke!'",
				d: ["Ordner 'Steuer 1990'", "Gabi hatte Unterzucker, und der Automat war leer. Im Ordner 'Steuer 1990' liegt Schokolade, das weiß außer mir niemand. Jetzt weiß es Gabi. Ich hörte es rascheln, ziemlich lange."] 
			},
			{ 
				t: "Ich hab hier einen halben Donut", 
				rem: "donut", 
				rep: { "Gabi": 5 },
				m: 5, l: 0, a: -10, b: 0, 
				r: "Du bringst ihr deinen Donut. Nett, aber du bist dein Essen los.",
				d: ["Ein halber Donut", "Gabi war schwindelig, sie brauchte Zucker. Ich habe ihr meinen halben Donut hinuntergebracht. Sie hat ihn in zwei Bissen gegessen und dann erst gefragt, wer die andere Hälfte hatte."] 
			},
			{ 
				t: "Ich glaube im Kühlschrank ist Senf?",
				rep: { "Gabi": -5 },
				m: 10, l: 0, a: 10, b: 0, 
				next: "path_gabi_kollaps",
				r: "Gabi legt auf. Später hörst du, dass sie vor Schwäche ohnmächtig geworden ist. Der Sanitäter musste kommen.",
				d: ["Senf", "Gabi rief mit Unterzucker an, und mir fiel nur der Senf im Kühlschrank ein. Sie hat aufgelegt. Später stand unten ein Rettungswagen. Der Sanitäter hatte Traubenzucker, in drei Geschmacksrichtungen."] 
			}
		]
	},
	{
		id: "call_canteen_fix",
		title: "Die Kantine ruft an",
		text: "Eine tiefe Stimme am Telefon: 'Hier ist Herr Löffel aus der Kantine. Mein Bondrucker streikt! Ich kann keine Belege für das Finanzamt drucken! Kommen Sie sofort her!'",
		opts: [
			{ 
				t: "'Ja, Herr Senior Nutrition Artist.'",
				m: 5, l: 5, a: -5, b: 0, 
				r: "Er schnurrt fast: 'Endlich jemand mit Respekt!' Er drückt vor Freude einfach mal auf 'Feed' und der Drucker geht wieder. 'Danke, Müller!'",
				d: ["Senior Nutrition Artist", "Der Bondrucker von Herrn Löffel ging nicht. Ich habe ihn mit 'Herr Senior Nutrition Artist' angeredet, da hat er vor Freude auf einen Knopf gedrückt, und es war der richtige. Er hat mir den ersten Bon vorgelesen. Zweimal Schnitzel."] 
			},
			{ 
				t: "'Ja, Herr Koch, ich komme.'",
				m: 30, l: 0, a: 20, b: 5, 
				r: "Stille. Dann Gebrüll: 'KOCH?! ICH BIN NUTRITION ARTIST!' Er knallt den Hörer auf. Du musst hingehen und er lässt dich 20 Minuten warten.",
				d: ["KOCH?!", "Zu Herrn Löffel 'Herr Koch' gesagt, am Telefon, es ging um seinen Bondrucker. Er ist Nutrition Artist. Ich musste hinuntergehen und zwanzig Minuten neben der Spüle warten, bis er mich bemerkte. Er hatte mich sofort bemerkt."] 
			},
			{ 
				t: "Auflegen", 
				m: 2, l: 5, a: 0, b: 10, 
				r: "Kein Mittagessen für dich heute; du meidest die Kantine. Morgen bekommst du dort die kleine Kelle. Herr Löffel vergisst keine Nummer, die aufgelegt hat.",
				d: ["Die kleine Kelle", "Herr Löffel aus der Kantine rief an, sein Bondrucker streikte, und ich habe aufgelegt. Mittags war ich nicht unten. Kevin hat mir ein Brötchen mitgebracht und gesagt, Herr Löffel habe nach mir gefragt, mit Vornamen."]
			}
		]
	},
	{
		id: "call_elster_excel",
		char: "Frau Elster",
		title: "Frau Elster (Buchhaltung)",
		text: "Schluchz... 'Herr Müller? Meine Excel-Tabelle ist weg! Alles schwarz! Ich drücke Tasten, aber nichts passiert! Ich bin so zittrig heute...'",
		opts: [
			{ 
				t: "Neustart befehlen", 
				rep: { "Frau Elster": 2 },
				m: 5, l: 10, a: 10, b: 0, 
				r: "'Neu starten. Der Knopf mit dem Kreis.' Der Bildschirm kommt zurück, die Tabelle auch. Sie bedankt sich dreimal und fragt dann leise, wo die Tabelle die ganze Zeit war.",
				d: ["Der Knopf mit dem Kreis", "Frau Elsters Tabelle war weg, alles schwarz. Neu starten, habe ich gesagt, der Knopf mit dem Kreis. Dann war sie wieder da. Wo sie denn die ganze Zeit gewesen sei, fragte Frau Elster, sehr leise."]
			},
			{ 
				t: "'Haben Sie ein Ticket?'", next: "path_excel_ticket", 
				rep: { "Frau Elster": -5 },
				m: 5, l: 5, a: 5, b: 5, 
				r: "Sie legt weinend auf. Die Tabelle ist noch genauso kaputt wie vorher - nur weiß sie jetzt, dass auch die IT ratlos ist.",
				d: ["Haben Sie ein Ticket?", "Frau Elster hat am Telefon geweint, ihre Tabelle war weg. Ich habe sie nach dem Ticket gefragt. Sie hat aufgelegt. Eine Stunde später kam ein Ticket, in ihrer Handschrift, eingescannt."] 
			},
			{ 
				t: "Beruhigen & Auto-Save prüfen", next: "path_excel_retterin",
				rep: { "Frau Elster": 5 }, 
				m: 20, l: -5, a: -10, b: 0, 
				r: "Du redest ihr gut zu. Die Datei ist wieder da. Sie atmet auf: 'Danke! Sie sind so lieb. Genau wie mein Kater *Rüdiger*. Der spürt auch immer, wenn es mir schlecht geht. Rüdiger ist mein einziger Halt.'",
				d: ["Wie Rüdiger", "Frau Elsters Tabelle wiedergefunden, sie war die ganze Zeit da, nur hinter einem Fenster. Sie hat geweint. Ich sei so lieb wie ihr Kater, der spüre auch immer, wenn es ihr schlecht geht. Er heißt Rüdiger."] 
			}
		]
	},
	{
		id: "call_manager_stress",
		title: "Projektleiter 'High-Performance'",
		text: "SCHNELL! Ich brauche diesen Export! Deadline war gestern! Wenn das nicht klappt, springe ich aus dem Fenster! Ich halte diesen Druck nicht mehr aus!",
		opts: [
			{ 
				t: "Auf Ticket bestehen",
				m: 15, l: 0, a: 10, b: 0, 
				r: "Er fängt an zu weinen: 'BITTE!'. Du hast Mitleid und schickst die Datei doch. Er bedankt sich kurz angebunden.",
				d: ["BITTE", "Der Projektleiter 'High-Performance' brauchte seinen Export sofort, und ich wollte ein Ticket. Da hat er geweint. Ich habe die Datei geschickt, ohne. 'Danke', kam zurück, klein geschrieben und ohne Punkt."] 
			},
			{ 
				t: "Datei sofort senden",
				m: 10, l: -5, a: 5, b: 0,
				r: "Er atmet schwer aus. 'Danke. Puh. Ich muss runterkommen. Wissen Sie, eigentlich will ich nur tanzen. Das ist meine wahre Leidenschaft. Nicht Excel.'",
				d: ["Eigentlich will er tanzen", "Dem Projektleiter 'High-Performance' seinen Export geschickt, sofort. Er hat lange ausgeatmet. Dann hat er mir erzählt, dass er eigentlich nur tanzen will. Ich wusste nicht, was man da sagt, und habe gefragt, was für Tänze."] 
			},
			{ 
				t: "Ihn warten lassen",
				m: 5, l: 5, a: 20, b: 10, 
				r: "Er schreit dich an, bis die Adern an seiner Stirn platzen. Sein Blutdruck ist kritisch. Aufgelegt.",
				d: ["Warten lassen", "Den Projektleiter mit seinem Export warten lassen. Er wurde immer lauter, und dann hörte man, wie jemand ihm ein Glas Wasser brachte. Er hat auch das Wasser angeschrien."] 
			}
		]
	},
	{
		id: "call_boss_pocket",
		char: "Dr. Wichtig",
		title: "Anruf vom Chef (Handy)",
		text: "Du hörst nur Rascheln und Windgeräusche. Er hat wohl aus Versehen gewählt. Im Hintergrund hörst du ihn prahlen: '...diese Idioten in der Firma. Zahlen 2 Euro für die Plörre! Dabei hab ich die Maschine so eingestellt: Wenn man *Espresso* drückt und gleichzeitig den *Becher-Sensor* zuhält, gibt's den *Premium-Gold-Röstung* umsonst! Hahaha!'",
		opts: [
			{ 
				t: "Laut 'HALLO?!' rufen", 
				rep: { "Dr. Wichtig": -5 },
				m: 2, l: 0, a: 10, b: 15, 
				r: "Gerumpel am anderen Ende. 'WER IST DA?! MÜLLER?! LAUSCHEN SIE MIR ETWA NACH?!' Er legt wütend auf. Das war keine gute Idee.",
				d: ["MÜLLER?!", "Der Chef hatte mich versehentlich angerufen, aus der Hosentasche, und ich habe laut 'HALLO?!' gesagt. Ob ich ihm etwa nachlausche. Er war gerade dabei, jemandem zu erzählen, was wir für Idioten sind."] 
			},
			{ 
				t: "Still zuhören & auflegen",
				m: 5, l: 5, a: -5, b: 0, 
				next: "path_chef_kaffeetrick",
				r: "Du legst leise auf. 'Espresso + Sensor zuhalten'. Das merkst du dir. Wissen ist Koffein.",
				d: ["Espresso und den Sensor zuhalten", "Der Chef hat mich aus der Hosentasche angerufen und nichts davon gewusst. Er hat die Kaffeemaschine so eingestellt, dass sie ihm die Gold-Röstung schenkt. Espresso drücken und den Sensor zuhalten. Ich habe leise aufgelegt und auf meinen Daumen gesehen."] 
			},
			{ 
				t: "Sofort auflegen", 
				m: 2, l: 0, a: 0, b: 0, 
				r: "Besser nichts riskieren. Du hast nichts gehört (und nichts gelernt).",
				d: ["Nichts gehört", "Ein Anruf vom Chef, nur Rascheln, aus der Hosentasche. Ich habe gleich aufgelegt. Es ging um Kaffee, glaube ich, und um 'umsonst'. Seitdem überlege ich, wie der Satz weiterging."] 
			}
		]
	},
	{
		id: "call_intern_mom",
		title: "Praktikant (Telefoniert)",
		text: "Der Praktikant hat vergessen aufzulegen. Du hörst ihn mit seiner Mutter reden: 'Ja Mama... Nein, ich vergesse das Passwort nicht mehr... Ja, ich habe es geändert auf den Namen von meinem Goldhamster... 'Puschel123'... Ja, hab dich lieb.'",
		opts: [
			{ 
				t: "Still zuhören & auflegen", 
				m: 2, l: 5, a: 0, b: 0, 
				next: "path_puschel",
				r: "Goldhamster Puschel123. Unprofessionell, aber gut zu wissen.",
				d: ["Goldhamster", "Der Praktikant hatte vergessen aufzulegen und sprach mit seiner Mutter. Sein neues Passwort ist der Goldhamster. Puschel123. 'Ja, hab dich lieb', sagte er. Ich habe sehr vorsichtig aufgelegt."] 
			},
			{ 
				t: "Laut lachen", 
				m: 5, l: 0, a: -10, b: 5, 
				r: "Er erschrickt und legt auf. 'Haben Sie gelauscht?!' Er ist rot wie eine Tomate und rennt weg.",
				d: ["Rot wie eine Tomate", "Der Praktikant hat seiner Mutter am offenen Telefon gesagt, dass sein Passwort jetzt wie der Hamster heißt. Ich musste laut lachen. Er kam herüber, rot bis zum Kragen, und ging ohne ein Wort wieder."] 
			}
		]
	},
	{
		id: "call_budget_cut",
		title: "Der Finanzchef",
		text: "Müller! Ihre Abteilung kostet zu viel! Ich streiche Ihnen das Budget für Kaffee und neue Mäuse! Sparen Sie gefälligst, oder ich streiche Ihre Stelle auch noch!",
		opts: [
			{ 
				t: "'Grüße an die Kantinen-Chefin...'",
				m: 5, l: 20, a: -20, b: -20, 
				r: "Totenstille. Dann stammelt er: 'Äh... wie bitte? Also... vielleicht habe ich mich verrechnet. Budget verdoppelt. Wir verstehen uns doch, Müller?' Erpressung funktioniert.",
				d: ["Grüße an die Kantinen-Chefin", "Der Finanzchef wollte uns Kaffee und Mäuse streichen. Ich habe Grüße an die Kantinen-Chefin ausgerichtet. Er hat sich dann verrechnet, zu unseren Gunsten, um das Doppelte. Beim Auflegen hat er 'mein Lieber' gesagt."] 
			},
			{ 
				t: "Ihn anschreien",
				m: 5, l: 0, a: -10, b: 30, 
				r: "Das macht es nur schlimmer. Jetzt streicht er auch noch das Klopapier.",
				d: ["Auch das Klopapier", "Den Finanzchef angeschrien, weil er uns den Kaffee streicht. Er hat ruhig zugehört und dann das Klopapier dazugeschrieben. Man hörte den Stift."] 
			},
			{ 
				t: "Dem CEO petzen",
				m: 20, l: 0, a: 50, b: 50, 
				r: "Du meldest die Affäre. Es gibt einen riesigen Skandal. Das Betriebsklima ist vergiftet. Alle hassen den 'Verräter' Müller.",
				d: ["Gemeldet", "Statt über das Budget zu streiten, habe ich dem CEO gemeldet, was der Finanzchef mit der Kantinen-Chefin hat. Jetzt weiß es das ganze Haus. In der Kantine wurde es still, als ich mein Tablett nahm."] 
			},
			{ 
				t: "Akzeptieren & Betteln",
				m: 10, l: -10, a: 20, b: 0, 
				r: "Er lacht: 'Geht doch.' Budget gestrichen. Du trinkst ab morgen Wasser.",
				d: ["Wasser", "Der Finanzchef hat uns das Budget für Kaffee und Mäuse gestrichen, und ich habe gebettelt. 'Geht doch', sagte er. Meine Maus hat nur noch die linke Taste. Ich habe Kevin gesagt, das sei Absicht."] 
			}
		]
	},
	{
		id: "call_cup_holder",
		title: "Der Getränkehalter",
		text: "Userin Frau Plomp: 'Mein Getränkehalter ist abgebrochen! Ich habe nur meine große Tasse draufgestellt!' Sie meint das CD-Laufwerk.",
		opts: [
			{ 
				t: "Erklären, dass es ein Laufwerk ist", 
				m: 15, l: -5, a: 5, b: 0, 
				r: "Du erklärst es ihr. Sie schnaubt: 'Wozu ist das Loch in der Mitte dann da?! Fehlkonstruktion!' Du gibst auf.",
				d: ["Das Loch in der Mitte", "Frau Plomp ist der Getränkehalter abgebrochen, sie meint das CD-Laufwerk. Ich habe es ihr erklärt. Wozu das Loch in der Mitte dann da sei. Mir fiel nichts ein, ihre Tasse hatte wirklich genau hineingepasst."] 
			},
			{ 
				t: "Mit Tape kleben", 
				req: "tape", 
				m: 10, l: 0, a: -5, b: -5, 
				next: "path_plomp_tape",
				r: "Du klebst die Lade mit Panzertape zu. 'So, jetzt ist er stabil.' Problem 'gelöst'.",
				d: ["Jetzt ist er stabil", "Frau Plomp stellt ihre Tasse auf das CD-Laufwerk, und es ist abgebrochen. Ich habe es mit Tape zugeklebt. 'So, jetzt ist er stabil', habe ich gesagt. Sie hat die Tasse oben auf den Rechner gestellt und genickt."] 
			},
			{ 
				t: "Auflegen", 
				m: 2, l: 5, a: 0, b: 5, 
				r: "Klick. Tuut. Tuut. Das Ticket löst sich von selbst (hoffentlich).",
				d: ["Der Getränkehalter", "Eine Frau Plomp rief an, ihr Getränkehalter am Computer sei abgebrochen. Ich habe aufgelegt. Nach dem Mittag rief sie wieder an, sie habe jetzt den vom Kollegen, der halte auch nicht."] 
			}
		]
	},
	{
		id: "call_internet_deleted",
		title: "Internet gelöscht",
		text: "Herr Panik am Telefon: 'ICH HABE DAS INTERNET GELÖSCHT! Das blaue E ist weg! Ist Google jetzt für alle weg?!'",
		opts: [
			{ 
				t: "Icon wiederherstellen", 
				m: 10, l: -5, a: -5, b: 0, 
				r: "Du schiebst die Verknüpfung aus dem Papierkorb zurück. Er weint vor Glück: 'Sie sind ein Magier!'",
				d: ["Das blaue E", "Herr Panik hatte das Internet gelöscht, das blaue E war weg. Ob Google jetzt für alle weg sei. Ich habe es aus dem Papierkorb gezogen. Er hat vor Freude geweint und seinen Kollegen zugerufen, dass es wieder geht."] 
			},
			{ 
				t: "'Ja, alles weg.'", 
				m: 5, l: 10, a: -10, b: 15, 
				r: "Du sagst: 'Sie müssen das Internet neu kaufen. Kostet 50€.' Er glaubt es panisch. Böse, aber lustig.",
				d: ["Fünfzig Euro", "Herrn Panik gesagt, das Internet sei gelöscht, für alle, ein neues koste fünfzig Euro. Er hat nicht gelacht. Er hat gefragt, ob er es überweisen darf oder ob ich es bar brauche."] 
			},
			{ 
				t: "Handbuch vorlesen", 
				req: "manual", 
				m: 20, l: 5, a: -10, b: 0, 
				r: "Du schlägst das Handbuch bei 'Desktop-Symbole' auf und liest vor, mit ruhiger Vorlesestimme. Nach zwei Seiten hörst du gleichmäßiges Atmen. Er ist eingeschlafen. Du legst leise auf und schließt das Ticket als 'gelöst durch Ruhe'.",
				d: ["Gelöst durch Ruhe", "Herr Panik hatte das blaue E gelöscht, und ich habe ihm aus dem Handbuch vorgelesen, 'Desktop-Symbole', zwei Seiten. Dann kam ruhiges Atmen aus dem Hörer. Ich habe flüsternd aufgelegt."] 
			}
		]
	},
	{
		id: "call_boss_tunnel",
		char: "Dr. Wichtig",
		title: "Dr. Wichtig im Tunnel",
		text: "Der CEO ruft an. Rauschen. Hupen. 'Müller! ...wichtig! ...müssen sofort... *KCHHH* ...die Kosten... *KRRRK* ...streichen?!'",
		opts: [
			{ 
				t: "Laut 'HALLO?!' schreien", 
				rep: { "Dr. Wichtig": -5 },
				m: 10, l: -5, a: 5, b: 10, 
				r: "Du brüllst ins Telefon. Er ist genervt von deiner Inkompetenz. 'Müller, kaufen Sie sich ein besseres Handy!'",
				d: ["Kaufen Sie sich ein besseres Handy", "Dr. Wichtig rief aus einem Tunnel an und fragte etwas, ich hörte nur 'Kosten' und 'streichen'. Ich habe 'HALLO?!' geschrien. Ich solle mir ein besseres Handy kaufen. Es war das Festnetz."] 
			},
			{ 
				t: "Blind 'Jawohl' sagen und nicken", next: "path_tunnel_ja", 
				rep: { "Dr. Wichtig": 10 },
				m: 5, l: 5, a: 20, b: -10, 
				r: "Du sagst 'Jawohl, Chef!'. Die Leitung bricht ab. Später erfährst du, was er gefragt hatte: 'Soll ich das IT-Budget streichen?' Glückwunsch, Eigentor - und an deine Zustimmung wird er sich erinnern.",
				d: ["Jawohl, Chef", "Dr. Wichtig hat mich aus dem Tunnel etwas gefragt, und ich habe 'Jawohl' gesagt. Verstanden hatte ich 'Kosten' und 'streichen'. Danach riss die Leitung ab. Ich sitze hier und setze es zusammen."] 
			},
			{ 
				t: "Einfach auflegen - der Tunnel war schuld", next: "path_tunnel_klick", 
				m: 2, l: 0, a: 0, b: 5, 
				r: "Du beendest das Gespräch mitten im Rauschen. Bei dieser Verbindung wird er es für den Tunnel halten - was auch sonst. Manchmal ist die Physik auf deiner Seite.",
				d: ["Im Tunnel", "Der Chef rief aus dem Tunnel an, es rauschte, und ich habe mitten im Satz aufgelegt. Er wird denken, es war der Tunnel. Ich habe das Telefon noch eine Weile zugedeckt gelassen, mit der Hand."] 
			}
		]
	},
	{
		id: "call_kevin_microsoft",
		char: "Kevin",
		title: "Kevins Ticket",
		text: "Kevin hat wegen einer 'ruckelnden Maus' Microsoft angerufen. Er reicht dir den Hörer. Ein Support-Mitarbeiter (sehr starker Akzent) spricht schnell: 'Sir, kindly do the needful and truncate the production database logs to fix latency, okay?'",
		opts: [
			{ 
				t: "Zu Kevin: 'Ja, mach was er sagt'",
				rep: { "Kevin": -5 }, 
				m: 10, l: 10, a: 0, b: 40, 
				r: "Kevin tippt 'TRUNCATE DATABASE'. Zack. Die Kundendatenbank ist leer. Die Maus ruckelt immer noch. Das gibt eine Katastrophe!",
				d: ["TRUNCATE", "Kevins Maus ruckelte, also hat er Microsoft angerufen, und der Mann dort wollte die Datenbank leeren. 'Mach, was er sagt', habe ich gesagt, ich war mit etwas anderem beschäftigt. Alle Kunden sind weg. Die Maus ruckelt noch."] 
			},
			{ 
				t: "Hörer nehmen & 'NO! STOP!'",
				rep: { "Kevin": 10 }, 
				m: 15, l: -5, a: 10, b: -5, 
				r: "Du schreist den Support an und legst auf. Kevin guckt verdattert. Du hast gerade die Firma gerettet.",
				d: ["NO! STOP!", "Kevin hatte wegen einer ruckelnden Maus Microsoft am Telefon, und der Mann wollte, dass wir die Kundendatenbank leeren. Ich habe ihm den Hörer aus der Hand genommen und geschrien. Kevin hatte den Befehl schon fertig getippt. Der Finger lag auf Enter."] 
			},
			{ 
				t: "Das Gespräch an Kevin durchstellen",
				rep: { "Kevin": 3 }, 
				m: 5, l: 0, a: -5, b: 0, 
				r: "Kevin startet den PC neu. Das Problem ist weg. Die Datenbank lebt noch. Glück gehabt.",
				d: ["Neu gestartet, die Maus", "Kevin hat Microsoft angerufen, wegen seiner Maus, und ich habe ihn machen lassen. Er sollte die Produktivdatenbank leeren. Er hat stattdessen den PC neu gestartet, das kann er inzwischen. Ich habe es erst danach im Protokoll gelesen und mich hingesetzt."] 
			}
		]
	},
	{
		id: "call_password_caps_1",
		title: "Passwort geht nicht",
		text: "User am Telefon: 'Mein Passwort geht nicht! Ich tippe es genau ein! Großes A, kleines b...' Du hörst im Hintergrund, wie er aggressiv auf die Tasten hämmert. Er schnauft vor Wut.",
		opts: [
			{ 
				t: "'Probieren Sie es bitte noch einmal...'", 
				m: 25, l: 15, a: -15, b: 5, 
				r: "Du lässt ihn das Passwort noch 20 Mal eingeben. 'Ganz ruhig tippen.' Du nippst am Kaffee und genießt sein Leiden in aller Ruhe. Entspannter wird dein Vormittag dadurch sehr - aber Menschen wie er schreiben hinterher gerne Beschwerdemails mit dem Chef im CC.",
				d: ["Ganz ruhig tippen", "Einer hat sein Passwort immer wieder falsch eingegeben, zwanzigmal, und ich habe jedes Mal gesagt: ganz ruhig. Mein Kaffee war genau richtig. Bei fünfzehn hat er angefangen, die Buchstaben zu beschimpfen, einzeln."] 
			},
			{ 
				t: "'Leuchtet da zufällig ein Lämpchen?'", 
				next: "caps_solved",
				m: 5, l: -5, a: 5, b: -5, 
				r: "Am anderen Ende wird es totenstill. 'Oh... äh... ja. Jetzt geht's.' Ein klassischer Layer-8-Fehler. Du notierst dir den Namen für später.",
				d: ["Ein Lämpchen", "Sein Passwort ging nicht, er tippte es GENAU ein. Ob da zufällig ein Lämpchen leuchtet, habe ich gefragt. Lange nichts. 'Jetzt geht's', sagte er, und es klang, als hätte ich es angemacht."] 
			},
			{ 
				t: "Sofort zurücksetzen & auflegen", 
				req: "admin_pw", 
				m: 10, l: 0, a: 0, b: 0, 
				r: "Du setzt es genervt auf 'Start123!' zurück. Er bedankt sich und klebt das neue Passwort direkt an den Monitor. Sicherheit: Null, aber Ticket zu.",
				d: ["Start123!", "Das Passwort ging nicht, also habe ich es auf 'Start123!' gesetzt und aufgelegt. Er hat es an den Monitor geklebt. Das weiß ich, weil er mir ein Foto geschickt hat, zum Dank."] 
			}
		]
	},
	{
		id: "call_password_caps_2",
		title: "Die Schuldfrage",
		reqStory: "caps_solved",
		text: "Derselbe User von vorhin, zweiter Anlauf. Die Panik von eben ist jetzt mit Trotz unterlegt. 'Hören Sie, seit Sie das mit dem Lämpchen gemacht haben, ist mein Mauszeiger viel langsamer! Sie haben da was verstellt!'",
		opts: [
			{ 
				t: "'Capslock hat nichts mit der Maus zu tun.'", 
				m: 15, l: -10, a: 5, b: 5, 
				r: "Du erklärst ihm geduldig Computer-Architektur. Er hört nicht zu. 'Ich starte lieber neu, bevor Sie noch mehr kaputt machen.' Er hält dich für inkompetent, aber er lässt dich in Ruhe.",
				d: ["Hat nichts mit der Maus zu tun", "Der Mann mit der Feststelltaste rief wieder an. Weil ich ihm {since} das Lämpchen erklärt habe, sei jetzt der Mauszeiger langsam. Ich habe ihm auseinandergesetzt, wie ein Computer aufgebaut ist. Er starte lieber neu, sagte er, bevor ich noch mehr kaputt mache."] 
			},
			{ 
				t: "'Ich kalibriere den Sensor neu...'", 
				m: 5, l: 10, a: -10, b: 0, 
				r: "Du tippst lautlos auf deine Leertaste und sagst 'Beep'. Der User bewegt die Maus. 'Wow! Viel besser! Danke!' Placebo wirkt auch in der IT: Der Frieden ist gerettet, und angefasst hast du nichts.",
				d: ["Beep", "Die Maus vom Mann mit der Feststelltaste war angeblich langsamer geworden. Ich kalibriere den Sensor, habe ich gesagt, und dann 'Beep'. 'Viel besser!', rief er. Ich habe zur Sicherheit noch einmal 'Beep' gesagt."] 
			},
			{ 
				t: "'Nein, Sie bilden sich das ein.'", 
				rep: { "Dr. Wichtig": -2 },
				m: 5, l: 0, a: 10, b: 15, 
				r: "'Unverschämtheit! Ich melde das dem Chef!' Das Gespräch endet mit einem Knall in der Leitung. Seine Beschwerde ist vermutlich schon unterwegs nach oben, aber dein Stolz bleibt intakt. Irgendwas muss es ja.",
				d: ["Das bilden Sie sich ein", "Dem Mann mit der Feststelltaste gesagt, dass er sich die langsame Maus einbildet. Unverschämtheit, er melde das dem Chef. Dann knallte es in der Leitung, zweimal, beim ersten Mal hat er wohl die Gabel nicht getroffen."] 
			}
		]
	},
	{
		id: "call_mouse_in_printer",
		char: "Gabi",
		title: "Drucker macht Geräusche",
		text: "Sekretariat: 'Der Drucker quiekt so komisch beim Drucken.' Im Hintergrund ist es tatsächlich zu hören: ein hohes, rhythmisches Quietschen, im Takt der Seiten.",
		opts: [
			{ 
				t: "Mit Hammer drohen", 
				req: "hammer", 
				rep: { "Gabi": 2 },
				m: 10, l: 0, a: 10, b: 0, 
				r: "Du stellst den Hammer demonstrativ neben den Drucker. Er druckt plötzlich leise. Maschinen haben Angst.",
				d: ["Der Hammer daneben", "Der Drucker im Sekretariat quietschte. Ich habe den Hammer danebengelegt und nichts gesagt. Er druckte dann leise. Gabi hat ihn dort liegen lassen, mit dem Stiel zu sich."] 
			},
			{ 
				t: "Hingehen & Prüfen", 
				rep: { "Gabi": 5 },
				m: 15, l: -5, a: 0, b: -5, 
				next: "path_maus_hof",
				r: "Eine Maus war im Papierschacht. Sie lebt. Du setzt sie im Hof aus. Gabi findet dich toll.",
				d: ["Eine Maus", "Im Papierschacht von Gabis Drucker saß eine Maus, eine echte. Ich habe sie in einem leeren Tonerkarton in den Hof getragen. Sie hat sich noch einmal umgedreht. Der Karton hat jetzt ein Loch und riecht nach Käse, von mir ist der nicht."] 
			},
			{ 
				t: "Ignorieren",
				rep: { "Gabi": -5 }, 
				m: 5, l: 5, a: 5, b: 5, 
				r: "Das Quieken hört irgendwann auf. Der Ausdruck ist rot verschmiert. Du willst es nicht wissen.",
				d: ["Nicht nachgesehen", "Aus dem Drucker im Sekretariat quiekte es, und ich habe es gelassen. Irgendwann hörte es auf. Auf dem letzten Blatt war ein roter Streifen. Ich habe es umgedreht in die Ablage gelegt."] 
			}
		]
	},
    {
        id: "call_scam_microsoft",
        title: "Microsoft Support (Indien)",
        startNode: "root",
        nodes: {
            root: {
                text: "'Hello Sir. This is Windows Support. Your computer has virus. Please install TeamViewer.'\n\nKlassischer Scam.",
                opts: [
                    { t: "Mitspielen & Zeit verschwenden", next: "troll" },
                    { t: "Den Anrufer anbrüllen", next: "rage" }
                ]
            },
            troll: {
                text: "Du tust so, als hättest du keinen PC, sondern eine Mikrowelle. Du hältst ihn 20 Minuten hin.",
                opts: [
                    { t: "Er legt wütend auf.", next: "res_fun" }
                ]
            }
        },
        results: {
            res_fun: { txt: "Zwanzig Minuten lang hast du versucht, eine Fernwartung auf einer Mikrowelle zu installieren. Am Ende schreit er, du seist der dümmste Mensch der Welt, und legt auf. Selten hat dich eine Beleidigung so glücklich gemacht.", d: ["Fernwartung einer Mikrowelle", "Ein Mann vom 'Windows Support' wollte auf meinen Computer. Ich habe keinen, nur eine Mikrowelle, habe ich gesagt, und wir haben zwanzig Minuten nach dem Startmenü gesucht. Bei 'Auftauen' hat er geschrien."], m: 20, l: 10, a: -10, b: 0 },
            rage: { txt: "Du brüllst drei Stockwerke Frust in den Hörer. Der Scammer legt gelangweilt auf - für ihn bist du Anruf 400 heute. Deine Kollegen hingegen rücken ihre Kopfhörer zurecht und tun sehr beschäftigt.", d: ["Drei Stockwerke Frust", "Einen Betrüger vom 'Windows Support' angebrüllt, richtig laut. Er hat gelangweilt aufgelegt. Alle im Büro hatten danach Kopfhörer auf, bei Holger war das Kabel nirgends eingesteckt."], m: 5, l: 0, a: 5, b: 5 }
        }
    },
        {
        id: "call_waiting_hell",
        title: "Die Warteschleife",
        text: "Du hängst beim Internet-Provider in der Warteschleife. 'Ihr Anruf ist uns wichtig...' seit 45 Minuten. Die Musik macht dich aggressiv.",
        opts: [
            { 
                t: "Warten & Wüten", 
                m: 60, l: 15, a: 20, b: 0,
                r: "Nach 60 Minuten Warteschleife legt die Gegenseite auf. Der Abdruck deiner Zähne in der Tischkante wird bleiben. Als Mahnmal.",
                d: ["Die Tischkante", "Sechzig Minuten in der Warteschleife vom Provider, dann haben sie aufgelegt. In meiner Tischkante sind Zähne. Es sind meine. Man kann erkennen, wo die Krone sitzt."] 
            },
            { 
                t: "Hörer anschreien", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 0, a: 10, b: 10,
                r: "Du schreist das Telefon an: 'GEH DRAN, VERDAMMT!' Ausgerechnet jetzt biegt der Chef in den Flur ein, verlangsamt den Schritt und schüttelt den Kopf. Kein Wort. Das Kopfschütteln reicht.",
                d: ["GEH DRAN", "Seit fünfundvierzig Minuten hing ich in der Warteschleife und habe das Telefon angeschrien. In dem Augenblick bog der Chef in den Flur. Er ging langsamer, schüttelte den Kopf und ging weiter. Mein Anruf ist ihnen wichtig."] 
            },
            { 
                t: "Folie nutzen", 
                req: "bubble_wrap", 
                m: 45, l: 10, a: -20, b: 0,
                r: "Du drückst die Bläschen im Takt der Warteschleifen-Musik. Das macht den Horror erträglich.",
                d: ["Im Takt", "In der Warteschleife vom Provider Luftpolsterfolie zerdrückt, immer auf die Eins. Nach einer Stunde war die Bahn leer. Kevin hat gefragt, ob wir das nächste Woche noch einmal machen."] 
            }
        ]
    },
    {
        id: "call_aluhut_1",
        title: "Herr Aluhut (Einkauf)",
        text: "Flüsterton: 'Herr Müller? Meine Maus blinkt im Morse-Code! Die Geschäftsleitung hört mich ab! Deaktivieren Sie das Mikrofon in der Maus!'",
        opts: [
            { 
                t: "'Das ist nur der Sensor.'",
                m: 15, l: -10, a: 20, b: 0,
                r: "Er diskutiert 15 Minuten lang über 5G-Strahlung. Du verlierst Lebenswillen.",
                d: ["5G", "Herr Aluhut aus dem Einkauf glaubt, seine Maus blinke im Morse-Code. Der Sensor, habe ich gesagt. Dann haben wir über 5G geredet, fünfzehn Minuten. Ich habe zwischendurch auf meine eigene gesehen. Sie blinkt auch."]
            },
            { 
                t: "'Gegenmaßnahmen eingeleitet.'",
                next: "aluhut_trust",
                m: 5, l: 10, a: -5, b: 5,
                r: "Er atmet auf. 'Endlich ein Verbündeter! Codewort: Eule.'",
                d: ["Codewort Eule", "Herrn Aluhut am Telefon gesagt, die Gegenmaßnahmen seien eingeleitet, seine Maus morst nämlich. Er hat aufgeatmet. Das Codewort ist Eule. Ich habe es mir aufgeschrieben, was wohl schon der erste Fehler war."]
            }
        ]
    },
    {
        id: "call_aluhut_2",
        title: "Herr Aluhut (Wieder)",
        reqStory: "aluhut_trust",
        text: "'Hier ist Eule. Der Drucker... er druckt unsichtbare Wasserzeichen. Ich sehe sie im Schwarzlicht. Sie scannen meine Gedanken!'",
        opts: [
            { 
                t: "'Sie spinnen.'",
                m: 5, l: -5, a: 10, b: -5,
                r: "'Sie gehören auch zu DENEN?!' Er brüllt ins Telefon. Dein Ohr klingelt.",
                d: ["Einer von denen", "Eule rief an, der Drucker drucke unsichtbare Zeichen. Sie spinnen, habe ich gesagt. Also gehörte ich auch zu DENEN. Mein Ohr hat noch gepfiffen, als er längst weg war, und er hätte bestimmt gewusst, warum."]
            },
            { 
                t: "'Alufolie um den Kopf.'",
                m: 5, l: 15, a: -10, b: 0,
                r: "'Genial! Faradayscher Käfig für den Cortex! Danke, Eule Ende.' Problem kreativ gelöst.",
                d: ["Für den Cortex", "Eule hat im Schwarzlicht Wasserzeichen gefunden, die seine Gedanken scannen. Alufolie um den Kopf, habe ich gesagt. Mittags kam er durch die Kantine. Sie war sehr ordentlich gefaltet, mit einer Krempe."]
            }
        ]
    },
    {
        id: "call_erna_1",
        title: "Erna (Empfang)",
        text: "'Ach Herr Müller... ich habe das Internet zugemacht. Das Fenster mit dem blauen 'e'. Ich finde den Weg nicht mehr zurück.'",
        opts: [
            { 
                t: "Hingehen und Icon erstellen",
                next: "erna_friend",
                m: 25, l: -15, a: -10, b: -5,
                r: "Du läufst hin. Erna strahlt: 'Sie sind ein Engel! Hier, ein Bonbon.'",
                d: ["Ein Bonbon", "Erna am Empfang hatte das Internet zugemacht und fand nicht mehr zurück. Ich bin hingegangen und habe ihr das blaue E wieder hingelegt. Es gab ein Bonbon, Eukalyptus, das Papier war schon einmal offen gewesen."]
            },
            { 
                t: "Genervt fernsteuern",
                m: 15, l: 0, a: 20, b: 0,
                r: "Sie versteht 'Doppelklick' nicht. 'Ich klicke, aber nichts passiert!' Du beißt in die Tischkante.",
                d: ["Ich klicke, aber nichts passiert", "Erna wollte ich das blaue E aus der Ferne zurückholen. Doppelklick, habe ich gesagt. Sie hat geklickt, dann hat sie gewartet, dann hat sie wieder geklickt. Nach zehn Minuten hatte ich die Tischkante im Mund."]
            }
        ]
    },
    {
        id: "call_erna_2",
        title: "Erna (Back-Notfall)",
        reqStory: "erna_friend",
        text: "'Notfall! Ich wollte mein Rezept drucken, aber da steht PC LOAD LETTER. Ich habe den Brief in das Fach gelegt, aber er nimmt ihn nicht!'",
        opts: [
            { 
                t: "'Der Drucker hat Diät.'",
                m: 5, l: 15, a: -5, b: 5,
                r: "Sie kichert. 'Der Schelm!' Das Problem ist nicht gelöst, aber du hast Ruhe.",
                d: ["Der Drucker hat Diät", "Erna wollte ein Kuchenrezept drucken, und der Drucker verlangte Papier im Letter-Format. Er sei auf Diät, habe ich gesagt. Sie hat gekichert und ihm gut zugeredet. Als ich vorbeikam, lag ein Keks auf dem Einzug."]
            },
            { 
                t: "Geduldig erklären",
                m: 10, l: -5, a: 0, b: 0,
                r: "'Achsooo!' Sie lacht herzlich. Ihre Lache ist ansteckend.",
                d: ["Achsooo", "Erna erklärt, was PC LOAD LETTER heißt. Sie hatte einen Brief hineingelegt, mit Marke. 'Achsooo!', sagte sie und lachte, und ich musste auch, und dann lief auch noch Gabi vorbei und fragte, was los ist."]
            }
        ]
    },
    {
        id: "call_time_1",
		// The one event whose speaker is the player himself. His name is the
		// only one in data_chars.js that gets translated, so it cannot be its
		// own key - see src/engine/chars.js.
		char: "PLAYER",
        title: "Anruf aus der Vergangenheit",
        text: "Es rauscht. 'Hier ist Müller! Ich warne mich selbst! Installiere NICHT das Update am Dienstag! Hörst du?!'",
        opts: [
            { 
                t: "'Welches Jahr?'",
                next: "time_loop",
                m: 10, l: -5, a: 0, b: 0,
                r: "'2025! Bevor alles brannte! Tu es ni...' *Tuuut*.",
                d: ["Welches Jahr?", "Jemand rief an, der Müller hieß und meine Stimme hatte. Ich soll das Update am Dienstag nicht installieren. 'Welches Jahr?', habe ich gefragt. Zweitausendfünfundzwanzig. Dann war er weg, mitten im Wort."]
            },
            { 
                t: "Mit einem 'Spinner' auflegen",
                m: 2, l: 0, a: 0, b: 0,
                r: "Du legst auf. Vermutlich Kevin mit einem Stimmverzerrer. Trotzdem versiehst du das Dienstag-Update im Kalender mit einem kleinen Fragezeichen. Nur zur Sicherheit.",
                d: ["Ein Fragezeichen", "Ich habe angerufen, um mich zu warnen. Vor dem Update am Dienstag. Spinner, habe ich gesagt und aufgelegt, das war bestimmt Kevin. In den Kalender habe ich hinter 'Dienstag' ein kleines Fragezeichen gemalt."]
            }
        ]
    },
    {
        id: "call_time_2",
        title: "Das Update",
        reqStory: "time_loop",
        text: "Dein PC meldet: 'Kritisches Update verfügbar'. Das Telefon klingelt wieder. Stille.",
        opts: [
            { 
                t: "Update abbrechen",
                m: 15, l: 0, a: -5, b: -10,
                r: "Du brichst ab. PC läuft stabil. Das Telefon hört auf zu blinken. Niemand ruft an, niemand fragt nach — die höchste Form von Lob in diesem Haus.",
                d: ["Abgebrochen", "Der PC wollte ein kritisches Update, und das Telefon klingelte, und keiner sagte etwas. Ich habe abgebrochen. Danach hörte es auf zu klingeln. Ich habe noch kurz 'Danke' in den Hörer gesagt, für alle Fälle."]
            },
            { 
                t: "Update installieren",
                m: 45, l: -20, a: 50, b: 30,
                r: "BLUE SCREEN OF DEATH. Alles stürzt ab! Der Serverraum brennt! Du brauchst 45 Min für Restore.",
                d: ["Ich hatte mich gewarnt", "Das Update installiert, vor dem ich mich {since} selbst angerufen hatte. Alles blau, und der Serverraum hat gebrannt. Fünfundvierzig Minuten. Ich habe dann versucht, mich zurückzurufen. Es war besetzt."]
            }
        ]
    },
    {
        id: "call_recruit_1",
        title: "Unbekannt (London)",
        startNode: "root",
        nodes: {
            root: {
                text: "'Good morning Mr. Muller! This is John from 'Silicon Valley Stars'. Do you have a moment?'\n\nEr spricht extrem schnell Englisch.",
                opts: [
                    { t: "I don't speak English.", next: "no_english" },
                    { t: "Yes! Get me out of here!", next: "yes_job" },
                    { t: "I love my boss Dr. Wichtig.", next: "loyal" }
                ]
            },
            no_english: {
                text: "'Oh, schade. Ich spreche auch Deutsch. Wollen Sie mehr Geld?'",
                opts: [
                    { t: "Geld? Ja.", next: "res_money" }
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
                text: "'Wow. Stockholmsyndrom? Okay, bye.' *Klick*",
                opts: [
                    { t: "Tja.", next: "res_nothing" }
                ]
            }
        },
        results: {
            res_money: { txt: "Er schickt dir ein Angebot. Du nutzt es für die nächste Gehaltsverhandlung.", d: ["John aus London", "Ein Personalvermittler aus London rief an und fragte, ob ich mehr Geld will. Er spricht auch Deutsch. Ja, habe ich gesagt. Das Angebot liegt jetzt in meiner Schublade, und ich habe die Schublade offen gelassen, falls der Chef vorbeikommt."], m: 15, l: 5, a: -10, b: 5 },
            res_hacker: { 
                txt: "'Wow. Confidence. We like that.' Er verspricht, sich zu melden. Du legst auf und fragst dich einen Moment lang, wer solche Gespräche eigentlich noch mithört. Bestimmt niemand.",
                d: ["Sure, easy", "John aus London wollte wissen, ob ich das Pentagon hacken kann. 'Sure, easy', habe ich gesagt. Er fand das gut. Beim Auflegen knackte es zweimal, sonst knackt es einmal."], 
                m: 10, l: 0, a: -10, b: 15,
                next: "fbi_watch" 
            },
            res_printer: { txt: "Die Leitung ist tot, bevor du den Satz beendet hast. Das Silicon Valley sucht Visionäre, keine Leute, die wissen, wo im Kopierer der Papierstau sitzt. Ihre Server möchte man trotzdem nicht sehen.", d: ["I fix printers", "Beinahe wäre ich ins Silicon Valley gegangen. Der Mann am Telefon fragte, ob ich das Pentagon hacken kann, und ich habe gesagt, ich repariere Drucker. Danach kam das Besetztzeichen. Ich bin dann hinübergegangen, der im Flur hatte Papierstau."], m: 5, l: 0, a: 0, b: 0 },
            res_nothing: { txt: "'Okay, bye' war das ganze Abschiedsgespräch. Du bleibst, wo du bist: unterbezahlt, aber du weißt hier wenigstens, wo die Kaffeemaschine steht. Loyalität hat ihren Preis, und du zahlst ihn monatlich.", d: ["Stockholmsyndrom?", "Einem Headhunter aus London gesagt, dass ich meinen Chef liebe. 'Stockholmsyndrom?', fragte er, und dann war er weg. Ich hatte es eigentlich als Scherz gemeint. Der Chef ging gerade vorbei und hat mir zugenickt."], rep: { "Dr. Wichtig": 2 }, m: 5, l: -5, a: 5, b: -5 }
        }
    },
    {
        id: "call_fbi_1",
        reqStory: "fbi_watch",
        title: "Behörde für Sicherheit",
        startNode: "root",
        nodes: {
            root: {
                text: "'Guten Tag. Wir haben Ihren Anruf mit 'John' abgehört. Planen Sie wirklich einen Angriff auf das Pentagon?'\n\nDie Stimme ist kalt und mechanisch.",
                opts: [
                    { t: "Das war ein Witz!", next: "joke" },
                    { t: "Auflegen & SIM-Karte essen", next: "paranoid" }
                ]
            }
        },
        results: {
            joke: { txt: "'Humor. Verstehe. Das sagen alle.' Die Leitung knackt zweimal, dann ist das Gespräch beendet. Ab mittags lädt jede Webseite spürbar langsamer. Das kann Zufall sein. Es fühlt sich nicht wie Zufall an.", d: ["Humor. Verstehe", "Eine Behörde fragte, ob ich wirklich das Pentagon angreifen will, das hatte ich {since} am Telefon behauptet. Ein Witz, habe ich gesagt. 'Humor. Verstehe.' Seitdem laden die Seiten langsamer, und manchmal räuspert sich die Leitung."], m: 20, l: -10, a: 20, b: 0 },
            paranoid: { txt: "Die SIM-Karte schmeckt nach Elektronik und schlechten Entscheidungen. Beweise gibt es keine mehr, dafür ein Knirschen beim Kauen und die Erkenntnis, dass Panik kein guter Berater ist. Das Festnetz funktioniert übrigens noch.", d: ["Die SIM-Karte", "Eine Behörde hat mein Gespräch mit John mitgehört. Ich habe aufgelegt und die SIM-Karte gegessen. Sie knirscht. Danach klingelte das Festnetz, und eine Stimme fragte, ob die Verbindung unterbrochen wurde."], m: 5, l: -20, a: 50, b: 0 }
        }
    },
    {
        id: "call_pizza_wrong",
        title: "Luigi's Pizza",
        startNode: "root",
        nodes: {
            root: {
                text: "'Hallo? Ich stehe unten. 15 Pizzen 'Quattro Stagioni' für die IT? Der Aufzug ist kaputt, können Sie runterkommen?'\n\nDu hast nichts bestellt. Aber es riecht bis hier oben.",
                opts: [
                    { t: "'Falsch verbunden.'", next: "res_honest" },
                    { t: "'Ich komme!' rufen und die Pizza abgreifen", next: "steal_pizza" }
                ]
            },
            steal_pizza: {
                text: "Du eilst nach unten. Der Lieferant ist gestresst. 'Hier, 150 Euro. Wurde schon per PayPal bezahlt.'",
                opts: [
                    { t: "Pizzen nehmen & rennen", next: "res_food_coma" }
                ]
            }
        },
        results: {
            res_honest: { txt: "Der Lieferant flucht und geht wieder. Dein Magen knurrt.", d: ["Fünfzehnmal Quattro Stagioni", "Unten stand jemand mit fünfzehn Pizzen für die IT, und ich habe gesagt, dass ich keine bestellt habe. Er hat geflucht und sie wieder ins Auto getragen. Ich habe vom Fenster aus zugesehen. Es waren drei Wege."], m: 2, l: 0, a: 5, b: 0 },
            res_food_coma: { 
                txt: "Du verteilst die Pizzen im Büro. Du bist der Held. Aber nach 4 Stücken fällst du ins Fresskoma.",
                d: ["Vier Stücke", "Es kamen fünfzehn Pizzen für die IT, bezahlt von jemandem, der nicht ich war. Ich habe sie im Büro verteilt. Nach dem vierten Stück bin ich mit dem Kopf auf der Tastatur aufgewacht. Im Ticket stand eine Zeile G."], 
                m: 45, l: 20, a: -20, b: -10
            }
        }
    },
    {
        id: "call_pw_reset_grind",
        title: "Passwort-Amnesie",
        text: "Frau Jablonski aus dem Einkauf. 'Mein Passwort geht nicht mehr! Gestern ging es noch! Ich habe NICHTS gemacht!'",
        opts: [
            { 
                t: "'Drücken Sie mal die Taste über Shift.'", 
                m: 5, l: -5, a: 5, b: 0,
                r: "'Oh! Das Lämpchen ist ausgegangen! Jetzt geht es!' Sie bedankt sich überschwänglich. Ein kleiner Sieg gegen die Dummheit.",
                d: ["Ein Lämpchen weniger", "Frau Jablonskis Passwort ging nicht mehr, sie habe NICHTS gemacht. Die Taste über Shift, habe ich gesagt. 'Oh!', sagte sie. Sie hat mich dann noch gebeten zu warten, bis sie wirklich drin ist, und wir haben zusammen gewartet."] 
            },
            { 
                t: "Manuell zurücksetzen & buchstabieren", 
                m: 10, l: -10, a: 10, b: -5,
                r: "Du setzt es auf 'Start123!' zurück und buchstabierst es ihr dreimal. 'Großes S wie Siegfried...' Es ist qualvoll langweilig, aber produktiv.",
                d: ["S wie Siegfried", "Frau Jablonski dreimal 'Start123!' buchstabiert. Großes S wie Siegfried. Wer Siegfried sei, wollte sie wissen. Beim Ausrufezeichen haben wir noch einmal von vorn angefangen."] 
            },
            { 
                t: "'Benutzen Sie das Self-Service-Portal.'", 
                m: 2, l: 5, a: -5, b: 5,
                r: "'Aber das ist so kompliziert!' Du legst einfach auf, nachdem du den Link gemailt hast. Ruhe bewahrt, aber faul gewesen.",
                d: ["Self-Service", "Frau Jablonski hatte ihr Passwort vergessen, und ich habe ihr den Link zum Portal geschickt und aufgelegt. Um das Portal zu öffnen, braucht man das Passwort. Das ist mir auf der Treppe eingefallen."] 
            }
        ]
    },
    {
        id: "call_excel_hell",
        title: "Zellen-Terror",
        text: "Wuttke vom Controlling. 'Hören Sie mal, meine SVERWEIS-Formel gibt #NV zurück. Das System ist kaputt! Die Datenbank ist down! Reparieren Sie das!'",
        opts: [
            { 
                t: "'Der Server wird gerade neu gestartet.'", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "'Ach so! Na dann warte ich.' Er legt zufrieden auf. Du hast nichts getan, aber Ruhe erkauft.",
                d: ["Na dann warte ich", "Wuttkes SVERWEIS fand nichts, also sei der Server kaputt. Der wird gerade neu gestartet, habe ich gesagt. 'Na dann warte ich.' Eine Stunde später rief er an, jetzt sei es besser. Ich habe mich bedankt."] 
            },
            { 
                t: "'Sie suchen in der falschen Spalte.'", 
                m: 15, l: -15, a: 15, b: -5,
                r: "Du musst ihm Excel erklären. Am Telefon. Es zieht sich wie ein Jahresabschluss. Er versteht es kaum. Du spürst, wie deine Gehirnzellen absterben, aber du hast das Problem gelöst.",
                d: ["Die falsche Spalte", "Wuttke vom Controlling am Telefon Excel erklärt. Er suchte in Spalte C, und es stand in D. Ob man das nicht umbenennen könne, fragte er, D in C. Ich habe auf dem Block Kästchen ausgemalt, vier Reihen."] 
            },
            { 
                t: "'Das ist ein Anwenderfehler.'", 
				rep: { "Dr. Wichtig": -2 },
                m: 2, l: 5, a: 5, b: 10,
                r: "Wuttke schnaubt: 'Dafür werden Sie bezahlt?!' Dann ist die Leitung tot. Der Chef wird sicher bald fragen, warum das Controlling 'technische Probleme' hat.",
                d: ["#NV", "Einen Anwenderfehler habe ich es genannt, als Wuttkes Formel nichts fand. Dafür werde ich bezahlt?, fragte er und legte auf. Auf dem Flur grüßt er mich jetzt mit dem Kinn."] 
            }
        ]
    },
    {
        id: "call_nato_1",
        title: "Das Alphabet des Grauens",
        startNode: "root",
        nodes: {
            "root": {
                text: "Frau Jablonski muss dir ein temporäres Passwort buchstabieren. 'Also, das Passwort ist: A wie... Apfel. C wie... Ceylan? Oder Z? Nein, Moment, C wie Chamäleon!'\n\nDu spürst, wie du langsam aber sicher wertvolle Lebenszeit verlierst.",
                opts: [
                    { t: "'Meinen Sie C wie Cäsar?'", next: "nato_c" },
                    { t: "'Lesen Sie einfach das ganze Wort vor.'", next: "nato_word" }
                ]
            },
            "nato_c": {
                text: "Sie schnaubt. 'Cäsar? Das schreibt man doch mit Z! Egal. Nächster Buchstabe: Ypsilon wie... Ypsilon. Und dann Q wie... Quark.'",
                opts: [
                    { t: "Das echte NATO-Alphabet aufsagen", next: "res_nato_teach" },
                    { t: "Die Schmerzen ertragen und zuhören", next: "res_nato_suffer" }
                ]
            },
            "nato_word": {
                text: "'Das ganze Wort? Das ist kein Wort. Das ist: A, C, Y, Q, 7, Sonderzeichen. Aber Moment, das Y könnte auch ein V sein. Meine Handschrift ist furchtbar.'",
                opts: [
                    { t: "Passwort einfach komplett zurücksetzen", req: "admin_pw", next: "res_nato_reset" },
                    { t: "Auflegen und weinen", next: "res_nato_hangup" }
                ]
            }
        },
        results: {
            "res_nato_teach": { txt: "Du erklärst ihr 10 Minuten lang 'Alpha, Bravo, Charlie'. Sie nennt dich am Ende einen 'Klugscheißer'. Aber das Passwort stimmt.", d: ["Klugscheißer", "Frau Jablonski sollte mir ein Passwort buchstabieren, C wie Chamäleon. Zehn Minuten habe ich ihr Alpha, Bravo, Charlie beigebracht. 'Klugscheißer', sagte sie. K wie Kilo, sagte ich, und da hat sie aufgelegt."], m: 15, l: -5, a: 15, b: -5 },
            "res_nato_suffer": { txt: "Nach ungelogen 20 Minuten hast du das 8-stellige Passwort zusammen. Deine Aggression ist durch die Decke, dein Wille gebrochen.", d: ["Q wie Quark", "Acht Zeichen, zwanzig Minuten. Frau Jablonski hat mir ein Passwort buchstabiert, C wie Ceylan, Ypsilon wie Ypsilon, Q wie Quark. Ich habe jedes Mal 'ja' gesagt. Mein Bleistift war am Ende in zwei Teilen."], m: 20, l: -5, a: 30, b: -10 },
            "res_nato_reset": { txt: "Du setzt es genervt per Master-Override auf 'Willkommen123!' zurück. Keine Zeit für diesen Buchstabiersalat.", d: ["Willkommen123!", "Frau Jablonski konnte ihre Handschrift nicht lesen, das Y war vielleicht ein V. Ich habe das Passwort zurückgesetzt, auf 'Willkommen123!'. Sie hat es mitgeschrieben. Man hörte sie bei der Drei zögern."], m: 5, l: 10, a: 5, b: -5 },
            "res_nato_hangup": { txt: "Du legst auf, ohne ein weiteres Wort. Du kannst das heute nicht. Das Ticket bleibt offen und wird später garantiert eskalieren.", d: ["Aufgelegt, ohne ein Wort", "C wie Chamäleon, sagte Frau Jablonski, oder war es ein Z. Ich habe den Hörer hingelegt, ganz vorsichtig, und bin ans Fenster gegangen. Unten hat Egon den Hof gefegt. Das Ticket ist noch offen."], m: 2, l: 10, a: 0, b: 15 }
        }
    },
    {
        id: "call_any_key_1",
        title: "Die mysteriöse Taste",
        text: "Ein verzweifelter Anruf aus dem Management. 'Müller! Mein Update hängt! Das System blockiert komplett. Da steht: PRESS ANY KEY TO CONTINUE.\n\nIch habe die STRG-Taste probiert, die ALT-Taste, ich habe sogar F12 gedrückt! WO VERDAMMT NOCHMAL IST DIESE ANY-TASTE?!'",
        opts: [
            { 
                t: "'Drücken Sie einfach die Leertaste.'", 
                m: 5, l: 0, a: 15, b: -5, 
                r: "Du hörst ein lautes Klatschen (er haut mit der flachen Hand auf die Leertaste). 'Oh. Es geht weiter. Warum schreiben die das dann nicht so hin?!' Ein weiteres dummes Ticket bravourös geschlossen.",
                d: ["Die Leertaste", "Jemand aus dem Management suchte die ANY-Taste. Die Leertaste, habe ich gesagt, und dann hörte ich ihn draufhauen, mit der flachen Hand. 'Warum schreiben die das dann nicht so hin?' Ich hatte darauf keine Antwort."] 
            },
            { 
                t: "'Die müssen Sie erst bestellen.'", 
                m: 5, l: 10, a: -10, b: 20, 
                r: "Er schnappt nach Luft. 'Was für ein Saftladen! Bestellen Sie sofort eine Tastatur mit Any-Taste! Priority-Versand!' Du hast gerade 100€ Budget für einen Gag verbrannt. Der Chef wird weinen.",
                d: ["Tastatur mit Any-Taste", "PRESS ANY KEY, stand da, und einer aus dem Management fand sie nicht. Die muss man bestellen, habe ich gesagt. Er hat sie bestellt, Priority. Hundert Euro. Der Lieferant hat zurückgeschrieben, ob es die deutsche sein soll."] 
            },
            { 
                t: "'Ich drücke für Sie Enter.'", 
                m: 5, l: 5, a: 20, b: -10, 
                r: "Du nutzt die Fernwartung, drückst EINMAL die Enter-Taste auf deinem Keyboard und beendest die Sitzung. Du hast einer hochbezahlten Führungskraft das Drücken einer Taste abgenommen. Traurig, aber maximal effizient.",
                d: ["Einmal Enter", "Für jemanden aus dem Management Enter gedrückt, aus der Ferne, weil er die ANY-Taste nicht fand. Er hat gewartet und zugesehen. 'Können Sie das noch mal machen?', fragte er dann. Es kam gerade die nächste Meldung."] 
            }
        ]
    },
    {
        id: "call_physical_window_1",
        title: "Zugluft im System",
        startNode: "root",
        nodes: {
            "root": {
                text: "Frau Schulze ruft an: 'Herr Müller, mein PC ist extrem langsam. Und da poppen ständig diese kleinen Werbebildchen auf!'\n\nDu hast den Fehler per Fernwartung sofort erkannt. Zu viele Browser-Tabs offen.",
                opts: [
                    { t: "'Schließen Sie bitte mal alle Fenster.'", next: "window_closed" },
                    { t: "Wortlos Fernwartung starten", next: "res_remote_fix" }
                ]
            },
            "window_closed": {
                text: "Du hörst, wie sie den Hörer ablegt. Es quietscht und knallt im Hintergrund. Dann nimmt sie den Hörer wieder auf.\n\n'So, erledigt! Aber jetzt wird es hier drinnen furchtbar stickig. Hilft das mit der frischen Luft wirklich gegen Viren?'",
                opts: [
                    { t: "'Ich meinte am COMPUTER!'", next: "res_facepalm" },
                    { t: "'Ja, das hält die Viren draußen.'", next: "res_troll_window" }
                ]
            }
        },
        results: {
            "res_remote_fix": { txt: "Du klickst die 50 offenen Browser-Fenster per Fernwartung zu. PC läuft wieder. Du hast dir eine furchtbar dumme Konversation erspart und das Ticket professionell geschlossen.", d: ["Fünfzig Fenster", "Frau Schulzes Rechner war langsam, sie hatte fünfzig Fenster offen. Ich habe sie von hier aus geschlossen, eins nach dem anderen. Beim letzten stand 'Stickige Luft im Büro was tun'."], m: 5, l: -5, a: 5, b: -5 },
            "res_facepalm": { txt: "Du musst ihr mühsam den Unterschied zwischen Glasfenstern und digitalen Fenstern erklären. Deine Gehirnzellen sterben ab, aber der Support war vorbildlich.", d: ["Alle Fenster", "Schließen Sie bitte alle Fenster, habe ich zu Frau Schulze gesagt, und dann hörte ich es quietschen und knallen. Ich meinte die am Computer. Wir haben es besprochen. Zum Schluss fragte sie, ob sie die anderen jetzt wieder aufmachen darf."], m: 15, l: -5, a: 10, b: -10 },
            "res_troll_window": { txt: "Frau Schulze schwitzt jetzt in ihrem Büro. Der PC ist zwar immer noch langsam, aber sie beschwert sich nicht mehr. Unprofessionell, aber du hast Ruhe.", d: ["Gegen Viren", "Frau Schulze hat für mich alle Fenster geschlossen, die aus Glas. Ob das gegen Viren hilft. Ja, habe ich gesagt. Der Rechner ist immer noch langsam. Als ich an ihrer Tür vorbeikam, war die Scheibe beschlagen."], m: 5, l: 10, a: -10, b: 5 }
        }
    },
    {
        id: "call_markus_ambush_1",
		char: "Markus",
        title: "Überfall auf Lautsprecher",
        text: "Du nimmst ab. Statt einer Begrüßung hörst du Markus' laute, extrem freundliche 'Verkäufer-Stimme', die leicht hallt. Er hat dich auf Freisprechen geschaltet!\n\n'Ah, und hier ist unser Head of IT, Herr Müller! Herr Müller, bitte bestätigen Sie Herrn Tanaka von der Großbank kurz: Unsere neue Datenbank kann Fax-Eingänge per Blockchain in Echtzeit als 3D-Hologramm rendern, absolut korrekt?'\n\nTotenstille im Konferenzraum. Du hörst die Investoren atmen.",
        opts: [
            { 
                t: "'Selbstverständlich! Läuft extrem agil!'", 
                rep: { "Markus": 5, "Dr. Wichtig": 5 },
                m: 5, l: -5, a: 20, b: -10, 
                r: "Markus jubelt: 'Sehen Sie, Herr Tanaka? Deutsche Ingenieurskunst!' Der Deal ist im Sack. Markus und der Chef lieben dich. Dein Problem: Du musst bis morgen früh ein Fax-Hologramm programmieren. Die Kündigung rückt näher.",
                d: ["Fax als Hologramm", "Markus hat mich auf Lautsprecher gestellt und einem Herrn Tanaka versprochen, unsere Datenbank zeige Faxe als Hologramm. Selbstverständlich, habe ich gesagt. Der Vertrag ist unterschrieben. Ich habe bis morgen früh und eine Taschenlampe."] 
            },
            { 
                t: "Die Wahrheit: 'Das ist physikalischer Unsinn.'", 
                rep: { "Markus": -10, "Dr. Wichtig": -10 },
                m: 10, l: 0, a: -10, b: 30, 
                r: "Geraune am anderen Ende. Herr Tanaka räuspert sich. 'Wir... überdenken unser Investment.' Markus brüllt auf. Du hast einen Millionen-Deal gekillt, aber die IT vor einer unmöglichen Aufgabe bewahrt.",
                d: ["Physikalischer Unsinn", "Vor Herrn Tanaka von der Großbank gesagt, dass Faxe per Blockchain als Hologramm Unsinn sind. Auf dem Lautsprecher wurde geatmet. Er überdenke sein Investment, sagte er. Markus hörte ich dann ohne Lautsprecher."] 
            },
            { 
                t: "'Nur im Premium-Tier. 5 Millionen Extra-Budget.'", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: 0, b: -5, 
                r: "Markus schluckt schwer. Herr Tanaka lacht: 'Ah, gutes Upselling! Wir bleiben beim Standard-Paket.' Du hast den Deal gerettet und die IT-Abteilung elegant aus der Schusslinie manövriert. Chapeau!",
                d: ["Nur im Premium-Tier", "Ob unsere Datenbank Faxe als Hologramm zeigen kann, fragte Markus mich vor den Investoren. Nur im Premium-Tier, fünf Millionen extra. Herr Tanaka hat gelacht und das Standardpaket genommen. Markus hat 'Premium-Tier' gleich auf eine Folie geschrieben."] 
            }
        ]
    },
    {
        id: "call_chantal_hostage_1",
		char: "Chantal",
        title: "SOS aus dem Meeting",
        text: "Chantal ruft an. Sie flüstert panisch: 'Müller... rette mich. Ich sitze seit 40 Minuten in einem 1-on-1 mit dem Agilen Coach. Er redet ununterbrochen über sein Seelentier und zündet gerade ein Räucherstäbchen an. Ich sterbe.\n\nLass den Feueralarm losgehen oder ruf mich auf dem Handy an und sag, der Marketing-Server brennt!'",
        opts: [
            { 
                t: "Feueralarm auslösen", 
                req: "hammer",
                rep: { "Chantal": 10, "Dr. Wichtig": -10 },
                m: 30, l: -10, a: 10, b: 30, 
                r: "Du gehst aufs Ganze und drückst den Melder auf dem Flur ein. Die Sirene heult. Das ganze Gebäude wird evakuiert. Chantal ist frei, aber die Feuerwehr berechnet der IT-Abteilung einen Fehlalarm. Völlig überreagiert.",
                d: ["Der Melder im Flur", "Chantal saß seit vierzig Minuten beim Agilen Coach fest und rief um Hilfe. Ich habe den Feuermelder eingedrückt. Das ganze Haus stand auf dem Parkplatz, sie auch, und der Coach hatte sein Räucherstäbchen noch in der Hand."] 
            },
            { 
                t: "'Dein Seelentier ist ein Faultier. Viel Spaß.'", 
                rep: { "Chantal": -10 },
                m: 5, l: 10, a: -10, b: 0, 
                r: "Du legst grinsend auf. Chantal ist gefangen. Deine Schadenfreude ist grenzenlos, aber erwarte morgen früh auf keinen Fall ein Lächeln von ihr.",
                d: ["Das Seelentier", "Dein Seelentier ist ein Faultier, habe ich zu Chantal gesagt und aufgelegt. Sie saß beim Agilen Coach fest und hatte gehofft, dass ich sie heraushole. Durch die Glasscheibe hat sie mich später angesehen. Er zeichnete gerade etwas in die Luft."] 
            },
            { 
                t: "Fake-Anruf starten", 
                rep: { "Chantal": 5 },
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du rufst sie auf dem Handy an und brüllst dramatisch: 'Totalausfall! Wir brauchen dich!'. Chantal stürmt mit einem lauten 'Sorry, Notfall!' aus dem Raum. Sie schuldet dir einen massiven Gefallen.",
                d: ["Sorry, Notfall", "Bei Chantal auf dem Handy angerufen und 'Totalausfall!' gebrüllt, damit sie vom Agilen Coach wegkommt. Sie rannte hinaus. Er kam hinterher und fragte, ob er mit Atemübungen helfen kann."] 
            }
        ]
    },
    {
        id: "call_boss_laser_1",
		char: "Dr. Wichtig",
        title: "Präsentations-Panik",
        text: "Dr. Wichtig brüllt ins Telefon: 'Müller! Mein Mauszeiger ist weg! Ich bewege das Gerät über den Tisch, aber auf der Leinwand passiert absolut NICHTS! Die Investoren warten!\n\nIch habe schon die Batterien gewechselt und das rote Licht leuchtet, aber der Pfeil auf der Folie ist wie eingefroren!'",
        opts: [
            { 
                t: "'Chef, haben Sie vielleicht den Laserpointer in der Hand?'", 
                rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "Zwei Sekunden Stille. Ein leises Klappern, als er das Gerät wechselt. '...das bleibt unter uns, Müller.' Er legt auf. Ein peinliches Ticket, extrem diskret gelöst. Er wird sich daran erinnern, dass du geschwiegen hast. Du wirst dich an den Rest erinnern.",
                d: ["Der Laserpointer", "Dr. Wichtig schob vor den Investoren den Laserpointer über den Tisch, und der Mauszeiger rührte sich nicht. Ich habe gefragt, was er da in der Hand hat. Zwei Sekunden nichts, dann ein Klappern. 'Das bleibt unter uns, Müller.'"] 
            },
            { 
                t: "'Starten Sie den Rechner sofort hart neu!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 0, b: 40, 
                r: "FALLE! Er drückt den Power-Knopf. Der PC geht aus – und die ungespeicherte 45-minütige Präsentation gleich mit. Er flucht vor den Investoren über die 'instabile IT'. Du kriegst die volle Breitseite ab!",
                d: ["Hart neu gestartet", "Der Mauszeiger von Dr. Wichtig war eingefroren, mitten vor den Investoren. Neu starten, habe ich gesagt. Fünfundvierzig Minuten Präsentation waren nicht gespeichert. Als sie weg waren, fand er den Laserpointer in seiner Hand."] 
            },
            { 
                t: "'Ich schalte mich auf und bewege die Maus für Sie.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: -10, a: 35, b: -20, 
                r: "Du musst die nächsten 30 Minuten blind erraten, wann er auf die nächste Folie will. 'MÜLLER, JETZT KLICKEN!' Es ist pure psychologische Folter für dich, aber der Pitch gelingt und der Chef ist zufrieden.",
                d: ["MÜLLER, JETZT", "Dreißig Minuten lang für Dr. Wichtig aus der Ferne weitergeklickt, weil seine Maus ein Laserpointer war. 'MÜLLER, JETZT!' Sehen konnte ich nichts. Einmal habe ich zu früh geklickt, da kam die Folie mit dem Dank, und alle haben geklatscht."] 
            }
        ]
    },
    {
        id: "call_elster_budget_trap_1",
		char: "Frau Elster",
        title: "Fristablauf",
        text: "Frau Elster klingt eiskalt: 'Müller, Ihr Antrag für die neuen Server (15.000€) wird abgelehnt. Ihr digitales Zertifikat für die Unterschrift ist heute um 08:00 Uhr abgelaufen.\n\nDas Jahresbudget verfällt in exakt 10 Minuten. Machen Sie einen neuen Antrag über das offizielle Portal.'\n\nDu weißt ganz genau: Das Portal braucht 3 Werktage für die Freigabe. Deine Server sind weg.",
        opts: [
            { 
                t: "Ich genehmige das remote im System selbst.", 
                req: "admin_pw",
                rep: { "Frau Elster": -20 },
                m: 5, l: 5, a: 5, b: 20, 
                r: "Du hackst das Buchhaltungssystem und setzt den Status auf 'Genehmigt'. Die Server werden bestellt. Frau Elster meldet diesen massiven Compliance-Verstoß sofort dem Vorstand.",
                d: ["Genehmigt", "Zehn Minuten vor Fristende hat Frau Elster meinen Serverantrag abgelehnt, das Zertifikat war abgelaufen. Ich habe den Status im System selbst auf 'Genehmigt' gesetzt. Die Server kommen. Sie hat es gemeldet, noch vor der Bestellbestätigung."] 
            },
            { 
                t: "'Dann eben keine neuen Server.'", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 10, a: 10, b: -5, 
                r: "'Regeln sind Regeln', sagt sie zufrieden. Du lehnst dich zurück. Im nächsten Jahr wird die Firma unter der alten Hardware zusammenbrechen, aber heute hast du keinen Stress mehr.",
                d: ["Regeln sind Regeln", "Fünfzehntausend Euro für neue Server verfallen, weil mein Zertifikat heute um acht abgelaufen ist. Dann eben nicht, habe ich gesagt. Frau Elster klang zufrieden. Der alte Server hat hinter mir ein Geräusch gemacht."] 
            },
            { 
                t: "Ich renne runter und unterschreibe physisch mit Blut!", 
                m: 20, l: -10, a: 25, b: -5, 
                r: "Du sprintest die Treppe hinunter in den 1. Stock, reißt ihr das Papier aus der Hand und unterschreibst händisch. Das Budget ist in der letzten Sekunde gerettet. Deine Lunge brennt.",
                d: ["In der letzten Sekunde", "Die Treppe hinuntergerannt und Frau Elster den Antrag aus der Hand gezogen, zehn Minuten vor Fristende. Unterschrieben habe ich im Stehen. Sie hat einen Stempel daraufgesetzt, sehr gerade, während ich mich am Aktenschrank festhielt."] 
            }
        ]
    },
    {
        id: "call_egon_cooling_trap_1",
		char: "Egon",
        title: "Druckabfall",
        text: "Egon brüllt gegen ein lautes Rauschen an: 'Müller! Das Hauptventil der Server-Wasserkühlung im Keller ist gerissen! Ein dicker Strahl schießt quer durch den Raum direkt auf den Starkstrom-Verteilerkasten!\n\nIch muss das Wasser SOFORT abdrehen, sonst brennt die Hütte! Aber wenn ich das tue, fallen in 3 Minuten eure Server wegen Überhitzung aus! Abdrehen oder anlassen?!'",
        opts: [
            { 
                t: "Dreh ab! Das Gebäude und Leben gehen vor Hardware!", 
                rep: { "Egon": 10, "Dr. Wichtig": -20 },
                m: 10, l: 0, a: 15, b: 50, 
                r: "Das Rauschen stoppt. Sofort piepen alle Alarme im Monitoring. Die Server sterben den plötzlichen Hitzetod. Egon lobt deine Prioritäten, aber der Chef verlangt deinen Kopf auf einem Silbertablett wegen des Datenverlusts.",
                d: ["Dreh ab", "Im Keller war das Kühlwasserventil gerissen, der Strahl ging auf den Verteilerkasten. Dreh ab, habe ich zu Egon gesagt. Die Server sind den Hitzetod gestorben, alle vierzig. Er hat mir danach eine Bockwurst hingestellt, ohne etwas zu sagen."] 
            },
            { 
                t: "Lass an! Ich muss das System erst händisch runterfahren!", 
                rep: { "Egon": -10 },
                m: 45, l: -20, a: 40, b: -10, 
                r: "Du hetzt in den Serverraum und fährst 40 Maschinen panisch einzeln herunter, während Egon unten Todesangst vor einem Stromschlag aussteht. Du bist nassgeschwitzt und zitterst, aber die Daten sind sicher.",
                d: ["Vierzig Maschinen", "Egon stand im Keller neben dem Wasserstrahl und dem Starkstrom und wartete, bis ich vierzig Server heruntergefahren hatte. Einzeln. Bei jedem habe ich ihm durchs Telefon die Nummer gesagt. Ab dreißig hat er mitgezählt."] 
            },
            { 
                t: "Wickel Panzertape drum! Ich brauche die Kühlung!", 
                req: "tape",
                rep: { "Egon": -15 },
                m: 5, l: 10, a: -5, b: 30, 
                r: "Egon flucht: 'Das hält keine fünf Minuten bei dem Druck!' Es hält genau vier. Dann gibt es einen lauten Knall, Funkenflug und das Gebäude ist komplett stromlos. Totales Desaster.",
                d: ["Vier Minuten", "Ein gerissenes Ventil, ein Wasserstrahl, ein Starkstromkasten. Wickel Tape drum, habe ich zu Egon gesagt. Das hält keine fünf Minuten, sagte er. Es waren vier. Danach haben wir uns im Dunkeln gesucht."] 
            }
        ]
    },
    {
        id: "call_gabi_gossip_1",
		char: "Gabi",
        title: "Diplomatische Krise",
        text: "Gabi flüstert aufgeregt: 'Müller! Eure blöde Firewall blockiert 'Promi-Klatsch24.de'! Ich brauche das JETZT!\n\nDie Frau vom Aufsichtsratsvorsitzenden steht gleich hier. Ich muss wissen, ob ihr Hund gestorben ist oder ob sie sich scheiden lässt! Sonst trete ich beim Smalltalk ins Fettnäpfchen und wir sind beide dran!\n\nSchalt die Seite frei! Nur für 10 Minuten!'",
        opts: [
            { 
                t: "'Sag mir den Namen, ich google es am Handy für dich.'", 
                rep: { "Gabi": 5 },
                m: 15, l: -5, a: 20, b: -5, 
                r: "Du sitzt an deinem Platz und musst für Gabi auf deinem Privathandy Klatsch-Artikel über C-Promis lesen und ihr die Infos diktieren. Deine Würde sinkt auf den Nullpunkt, aber du hast die Krise regelkonform abgewendet.",
                d: ["Promi-Klatsch24", "Für Gabi auf meinem Handy nachgelesen, ob der Hund der Frau vom Aufsichtsrat noch lebt. Er lebt. Die Ehe nicht. Ich habe es ihr diktiert, Absatz für Absatz. Das Handy schlägt mir seither Liebeskummer vor."] 
            },
            { 
                t: "'Klatsch-Seiten bleiben gesperrt, Gabi.'", 
                rep: { "Gabi": -15, "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 5, b: 20, 
                r: "Gabi flucht leise und legt auf. Zehn Minuten später fragt sie die VIP-Gattin nach ihrem Mann. Die lässt sich gerade scheiden und stürmt weinend raus. Der Chef macht DICH für das PR-Desaster verantwortlich.",
                d: ["Bleibt gesperrt", "Gabi wollte zehn Minuten auf eine Klatschseite, die unsere Firewall sperrt. Nein, habe ich gesagt. Dann hat sie die Frau vom Aufsichtsrat nach ihrem Mann gefragt. Man hörte hohe Absätze, sehr schnell, und dann die Drehtür."] 
            },
            { 
                t: "'Na gut, ich setze dich auf die Whitelist.'", 
                rep: { "Gabi": 15 },
                m: 10, l: 10, a: 0, b: 30, 
                r: "Gabi liest den Artikel und meistert den Smalltalk brillant. Aber du hast die Firewall für ein unsicheres Werbenetzwerk geöffnet. Das IT-Sicherheits-Audit am Nachmittag schlägt Alarm. Du bist fällig.",
                d: ["Auf der Whitelist", "Eine Klatschseite für Gabi freigegeben, zehn Minuten. Sie wusste dann alles über den Hund und die Scheidung und hat genau das Richtige gesagt. Am Nachmittag kam die Prüfung und fragte, warum unsere Firewall Horoskope durchlässt."] 
            }
        ]
    },
    {
        id: "call_domain_1",
        title: "Hostmaster Support",
        text: "Eine dumpfe Computer-Stimme meldet sich: 'Guten Tag. Die Firmen-Domain globalcorp.de läuft in 10 Minuten ab. Die hinterlegte Kreditkarte der Geschäftsführung ist ungültig. Wollen Sie jetzt 1.500 Euro begleichen, oder sollen wir die Domain für den öffentlichen Verkauf freigeben?'",
        opts: [
            { 
                t: "Die Nummer der Schwarzen Karte eintippen", 
                req: "black_card", 
                next: "path_domain_blackcard",
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du tippst die Ziffern deiner Offshore-Karte ein. *PIEP*. 'Zahlung autorisiert', sagt die Stimme. Die Domain ist sicher und es hat dich keinen Cent gekostet.",
                d: ["Zahlung autorisiert", "Eine Computerstimme wollte fünfzehnhundert Euro für unsere Domain, in zehn Minuten. Ich habe die Nummer der schwarzen Karte eingetippt, die mir nicht gehört. 'Zahlung autorisiert.' Sie klang beeindruckt, glaube ich."] 
            },
            { 
                t: "Manuell den Provider anrufen & streiten", 
                next: "path_domain_fight",
                m: 45, l: -10, a: 20, b: 0, 
                r: "Du hängst 45 Minuten in der Warteschleife und diskutierst mit drei Managern. Sie gewähren einen Zahlungsaufschub von 24 Stunden. Du bist völlig erschöpft, aber die Domain bleibt.",
                d: ["Vierundzwanzig Stunden", "Unsere Domain lief ab, weil die Karte der Geschäftsführung ungültig ist. Ich habe mit drei Managern gestritten, einer nach dem anderen. Einen Tag haben wir noch. Mein Ohr war danach so rot, dass Gabi gefragt hat."] 
            },
            { 
                t: "'Dann ist sie halt weg.'", 
                next: "path_domain_lost",
                m: 2, l: 10, a: 0, b: 20, 
                r: "Du hängst den Hörer ein. Wer braucht schon E-Mails? Sollen sie doch wieder anfangen zu faxen.",
                d: ["Dann ist sie halt weg", "globalcorp.de lief in zehn Minuten ab, und ich habe gesagt: Dann ist sie halt weg. Es wurde sehr still im Posteingang. Ich habe mir einen Kaffee geholt. In der Buchhaltung ging ein Fax an."] 
            }
        ]
    },
    {
        id: "call_domain_2a",
        title: "Betrugsabteilung",
        reqStory: "path_domain_blackcard",
        text: "Das Telefon klingelt schrill. 'Guten Tag, hier spricht der Betrugsschutz der Royal Bank of Zamunda. Wir sehen eine Belastung von 1.500 Euro für eine deutsche Domain auf der Karte S.K.H. Prinz Abubakar. Sind Sie autorisiert?'",
        opts: [
            { 
                t: "Panisch auflegen", 
                m: 2, l: 5, a: 10, b: 0, 
                r: "Du legst auf, etwas zu schnell und etwas zu fest. Der Puls braucht eine Weile zurück aufs Bürotempo. Ob die wohl IP-Adressen zurückverfolgen können? Die Domain ist bezahlt, der Rest ist dir egal.",
                d: ["Royal Bank of Zamunda", "Der Betrugsschutz der Royal Bank of Zamunda fragte, ob ich Prinz Abubakar bin, wegen der Domain, die ich {since} mit seiner Karte bezahlt habe. Ich habe aufgelegt. Dann habe ich das Telefon in die Schublade gelegt und sie zugemacht."] 
            },
            { 
                t: "'Das ist eine Geldwäsche-Verschleierung!'", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Für einen Moment nur das Rauschen der Leitung. Dann: 'Ah. Sehr clever. Interpol sucht nach Yachten, nicht nach Server-Domains. Wir genehmigen das.' *Klick*. Du atmest tief durch.",
                d: ["Interpol sucht Yachten", "Eine Bank aus Zamunda rief an, wegen der Karte des Prinzen. Das sei eine Geldwäsche-Verschleierung, habe ich gesagt. Es rauschte. Sehr clever, sagte der Mann, Interpol suche nach Yachten. Er hat mir einen schönen Tag gewünscht."] 
            }
        ]
    },
    {
        id: "call_domain_2b",
        title: "Der Provider ruft zurück",
        reqStory: "path_domain_fight",
        text: "Eine echte Mitarbeiterin ist am Apparat: 'Wir haben Ihren Zahlungsaufschub geprüft. Das kostet aber 50 Euro Bearbeitungsgebühr. Soll ich das auf die nächste Rechnung schreiben?'",
        opts: [
            { 
                t: "Zustimmen", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Die 50 Euro tun weh, aber die Firma bleibt online. Du hast dir Zeit gekauft.",
                d: ["Fünfzig Euro Gebühr", "Der Aufschub für unsere Domain kostet fünfzig Euro Bearbeitung. Ich habe zugestimmt. Die Rechnung geht an Frau Elster, und ich habe ihr einen Zettel dazugelegt, auf dem steht, was eine Domain ist."] 
            },
            { 
                t: "Ablehnen & Brüllen", 
                m: 5, l: 0, a: -10, b: 15, 
                r: "Du legst dich mit ihr an. Sie storniert den Aufschub. Domain weg. Das war sehr dumm.",
                d: ["Storniert", "Fünfzig Euro Gebühr, und ich habe die Frau vom Provider angebrüllt. Sie hat den Aufschub storniert und mir dabei erklärt, wo sie klickt. Unsere Webseite war weg, ehe ich fertig war."] 
            }
        ]
    },
    {
        id: "call_domain_2c",
        char: "Dr. Wichtig",
        title: "Dr. Wichtig (Aus dem Auto)",
        reqStory: "path_domain_lost",
        text: "Der Chef brüllt über die Freisprechanlage seines Autos: 'MÜLLER! Warum leitet unsere Firmenwebseite plötzlich auf ein thailändisches Online-Casino um?! Und warum kriege ich Mails von @globalcorp-casino.net?! WAS IST DA LOS?!'",
        opts: [
            { 
                t: "'Die Firmenkarte war abgelaufen!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 10, b: 30, 
                r: "'Sie hätten mich warnen müssen!' brüllt er. Der Rückkauf der Domain von den Domain-Piraten kostet die Firma jetzt 50.000€. Du stehst auf der Abschussliste.",
                d: ["Auf der Abschussliste", "Unsere Webseite führte zu einem Casino in Thailand, weil ich die Domain {since} habe auslaufen lassen. Die Karte war abgelaufen, habe ich dem Chef gesagt. Fünfzigtausend Euro kostet der Rückkauf. Er hat aus dem Auto geschrien, und ein anderes Auto hat gehupt."] 
            },
            { 
                t: "'Chef, das ist Affiliate-Marketing!'", 
                rep: { "Dr. Wichtig": 5 },
                m: 15, l: 10, a: -10, b: -5, 
                r: "'Wie bitte?' - 'Ja, wir haben 400% mehr Klicks und verdienen an jedem Casino-Besucher!' Er überlegt kurz. 'Hm. Das... lassen Sie das vorerst so. Gutes Mitdenken.'",
                d: ["Affiliate-Marketing", "Auf unserer Domain ist jetzt ein Online-Casino. Vierhundert Prozent mehr Klicks, habe ich dem Chef gesagt, das ist Affiliate-Marketing. Er wurde still. 'Lassen Sie das vorerst so.' Markus hat schon gefragt, wer die Einarmigen Banditen betreut."] 
            }
        ]
    },
    {
        id: "call_fridge_1",
        title: "Kühlschrank 'Coolio 3000'",
        text: "Ein Anruf von einer internen Nebenstelle. Du gehst ran. Eine blecherne Roboter-Stimme ertönt: 'BEEP. HIER SPRICHT DER KÜHLSCHRANK AUS DER TEEKÜCHE. MILCH-SENSOR MELDET: LEER. BITTE WLAN-PASSWORT EINSPRECHEN FÜR AMAZON-BESTELLUNG.'",
        opts: [
            { 
                t: "'Vergiss es, Blechbüchse.'", 
                next: "path_fridge_angry",
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du lachst ins Telefon und legst auf. 'Ein Kühlschrank, der anruft. Is klar.' Wahrscheinlich wieder ein Scherz vom Azubi.",
                d: ["Coolio 3000", "Der Kühlschrank aus der Teeküche rief an und wollte das WLAN-Passwort, für Milch. Vergiss es, Blechbüchse, habe ich gesagt. Es gab eine Pause. Dann sagte er 'BEEP', und es klang nicht freundlich."] 
            },
            { 
                t: "Das Passwort vom WLAN-Zettel ablesen", 
                rem: "wifi_note", 
                next: "path_fridge_wifi",
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du liest das Passwort von deinem gelben Zettel ab. 'BEEP. ZUGANG GEWÄHRT.' Maschinen sind viel freundlicher als Kollegen.",
                d: ["Zugang gewährt", "Dem Kühlschrank das WLAN-Passwort vorgelesen. Er hatte höflich gefragt, die Milch war leer. 'BEEP. ZUGANG GEWÄHRT.' Kevin sagte, normalerweise gewährt man den dem Kühlschrank und nicht umgekehrt."] 
            },
            { 
                t: "Persönlich hingehen & Sensoren putzen", 
                next: "path_fridge_clean",
                m: 20, l: -10, a: 10, b: 0, 
                r: "Du putzt mühsam die Sensoren im Kühlschrank. Er war gar nicht leer, es klebte nur Joghurt auf der Linse. Er hört auf anzurufen.",
                d: ["Joghurt auf der Linse", "Der Kühlschrank in der Teeküche rief an, er sei leer. Er war nicht leer, auf seinem Sensor klebte Joghurt. Ich habe ihn geputzt, mit einem Wattestäbchen. Er hat danach dreimal hintereinander das Licht angemacht."] 
            }
        ]
    },
    {
        id: "call_fridge_2a",
        char: "Egon",
        title: "Hausmeister Egon",
        reqStory: "path_fridge_wifi",
        text: "'Müller! Beweg deinen Hintern zum Empfang!' Egon flucht lautstark im Hintergrund. 'Hier stehen fünf Paletten H-Milch! Der Spediteur sagt, der Kühlschrank hat bestellt! Auf Express-Rechnung! Wer hat dem Ding Internet gegeben?!'",
        opts: [
            { 
                t: "'Teil das an alle aus!'", 
                rep: { "Egon": -5 },
                m: 10, l: -5, a: -10, b: 10, 
                r: "Du rufst einen 'Milch-Montag' aus. Alle trinken Kakao. Der Chef ist stinksauer wegen der Rechnung, aber das restliche Team freut sich.",
                d: ["Milch-Montag", "Fünf Paletten H-Milch standen am Empfang, der Kühlschrank hatte das Passwort, das ich ihm {since} vorgelesen habe. Ich habe einen Milch-Montag ausgerufen. Alle trinken Kakao. Der Chef hat zwei Becher getrunken und dann die Rechnung gelesen."] 
            },
            { 
                t: "'Das muss ein Hacker-Angriff sein!'", 
                m: 5, l: 0, a: 10, b: 15, 
                r: "Du schiebst es auf Cyberkriminelle aus Nordkorea. Das löst eine peinliche Untersuchung durch die Revision aus, aber du bist persönlich fein raus.",
                d: ["Nordkorea", "Der Kühlschrank hat fünf Paletten Milch bestellt, und ich habe gesagt, das waren Hacker. Aus Nordkorea. Die Revision hat mich gefragt, was die mit unserer Milch wollen. Egon stand daneben und trank welche."] 
            }
        ]
    },
    {
        id: "call_fridge_2b",
        title: "Der Putzteufel",
        reqStory: "path_fridge_clean",
        text: "Frau Elster ruft an. 'Müller, danke, dass Sie den Kühlschrank geputzt haben. Leider haben Sie dabei mein veganes Soja-Geschnetzeltes weggeworfen. Es war NICHT abgelaufen, das war die Fermentation!'",
        opts: [
            { 
                t: "'Das sah aus wie Schimmel!'", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Banause! Das war Edelschimmel!' Sie ist beleidigt und legt auf.",
                d: ["Edelschimmel", "Beim Putzen habe ich Frau Elsters Soja-Geschnetzeltes weggeworfen, es fermentierte noch. Es sah aus wie Schimmel, habe ich gesagt. 'Edelschimmel!' Der Teller war sauber, das hatte ich extra gemacht."] 
            },
            { 
                t: "'War auf der roten Liste der Sensoren.'", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Du schiebst es auf die Maschine. Frau Elster seufzt. 'Immer diese Technik.' Sie gibt der KI die Schuld, nicht dir.",
                d: ["Rote Liste", "Frau Elster fehlt ihr Soja-Geschnetzeltes, ich hatte es {since} aus dem Kühlschrank geräumt. Der Sensor habe es aussortiert, habe ich gesagt. 'Immer diese Technik.' Sie hat ihm einen Zettel an die Tür geklebt, mit Ausrufezeichen."] 
            }
        ]
    },
    {
        id: "call_fridge_2c",
        char: "Dr. Wichtig",
        title: "Der Chef ist hungrig",
        reqStory: "path_fridge_angry",
        text: "'Müller?!' Der Chef klingt weinerlich und wütend zugleich. 'Jemand hat den Kühlschrank auf minus 20 Grad gestellt! Mein Lachs-Carpaccio ist ein massiver Eisblock! Die Maschine sagt: NOTFALL-MODUS WEGEN OFFLINE. Fixen Sie das!'",
        opts: [
            { 
                t: "'Legen Sie es in die Mikrowelle.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 5, a: 10, b: 15, 
                r: "Der Chef atmet tief ein. 'Sie wollen, dass ich 50-Euro-Lachs in die MIKROWELLE lege?!' Er legt auf. Das wird er dir nicht verzeihen.",
                d: ["Fünfzig-Euro-Lachs", "Der Kühlschrank hat aus Rache alles eingefroren, auch das Carpaccio vom Chef. In die Mikrowelle, habe ich gesagt. Er atmete ein und lange nicht wieder aus. Der Lachs war fünfzig Euro wert und klopfte, wenn man ihn hinlegte."] 
            },
            { 
                t: "Hingehen & mit Hammer 'resetten'", 
                req: "hammer", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 0, a: -20, b: 10, 
                r: "Du nimmst den Hammer und zertrümmerst das smarte Display. Das Ding piept traurig und taut langsam ab. 'Etwas brachial, Müller, aber effektiv', lobt der Chef.",
                d: ["Mit dem Hammer", "Der Kühlschrank hatte das Lachs-Carpaccio vom Chef auf minus zwanzig Grad gestellt. Ich habe sein Display eingeschlagen. Er piepte noch eine Weile, immer tiefer. 'Etwas brachial', sagte der Chef und hielt den Lachs unter warmes Wasser."] 
            }
        ]
    },
    {
        id: "call_chantal_breakdown_1",
		char: "Chantal",
        title: "Marketing-Notruf",
        text: "Chantal hyperventiliert am Telefon. '*Schnapp* Müller! Ich zerbreche unter diesem Druck! Mein neuer Insta-Post hat nach 10 Minuten erst zwei Likes! Mein Leben ist vorbei! Ich brauche sofort was zur Beruhigung, sonst kündige ich! MÜLLER!'",
        opts: [
            { 
                t: "'Atme in eine Papiertüte!'", 
                next: "path_chantal_ignored",
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "'EINE PAPIERTÜTE?! DAS RUINIERT MEIN MAKE-UP!' Sie kreischt auf und knallt den Hörer auf die Gabel.",
                d: ["Eine Papiertüte", "Chantals Beitrag hatte nach zehn Minuten zwei Likes, und sie bekam keine Luft. Atme in eine Papiertüte, habe ich gesagt. 'DAS RUINIERT MEIN MAKE-UP!' Danach hatte ich ein Pfeifen im Ohr, auf beiden Seiten."] 
            },
            { 
                t: "Ihr die Luftpolsterfolie zum Ploppen bringen", 
                rem: "bubble_wrap", 
                next: "path_chantal_bubbles",
                rep: { "Chantal": 10 },
                m: 10, l: -5, a: -15, b: 0, 
                r: "Du rennst hoch und drückst ihr wortlos die Luftpolsterfolie in die Hand. *Plopp... Plopp...* Sie schließt die Augen. Ihr Atem beruhigt sich. Du bist ein psychologisches Genie.",
                d: ["Plopp", "Chantal war am Ende, wegen zwei Likes. Ich bin hinaufgelaufen und habe ihr Luftpolsterfolie in die Hand gedrückt. Sie hat die Augen zugemacht und eine Blase nach der anderen zerdrückt. Ich habe mir auch eine Reihe genommen."] 
            },
            { 
                t: "Geduldig zuhören & beruhigen", 
                next: "path_chantal_listen",
                rep: { "Chantal": 10 },
                m: 45, l: 10, a: 20, b: -5, 
                r: "Du musst dir 45 Minuten lang anhören, wie hart das Leben als Content-Creator ist. Der Algorithmus, die Reichweite, irgendeine Konkurrentin, die angeblich alles kopiert. Zum Schluss bedankt sie sich und kündigt an, sich jetzt öfter zu melden. Das ist eine Drohung.",
                d: ["Content-Creator", "Fünfundvierzig Minuten Chantal zugehört, zwei Likes, der Algorithmus, eine Konkurrentin. Sie wolle sich jetzt öfter melden, sagte sie zum Schluss. Ich habe auf dem Block die ganze Zeit eine Treppe gezeichnet, sie führt nirgendwohin."]
            }
        ]
    },
    {
        id: "call_chantal_breakdown_2a",
		char: "Chantal",
        title: "Die neue Sucht",
        reqStory: "path_chantal_bubbles",
        text: "Chantal flüstert ins Telefon. Sie klingt zittrig. 'Müller... hast du... hast du noch mehr von diesem Plopp-Zeug? Ich habe die ganze Rolle schon zerdrückt. Ich brauche mehr Plopp. Bitte! Wo hast du das her?'",
        opts: [
            { 
                t: "'Im Serverraum liegen noch Kartons.'", 
                rep: { "Chantal": 10, "Dr. Wichtig": 5 },
                m: 10, l: 10, a: -10, b: -5, 
                r: "Sie verbringt den halben Nachmittag im Serverraum und ploppt. Der Chef hält das für einen 'Stresstest der Hardware' und lobt eure abteilungsübergreifende Synergie.",
                d: ["Stresstest der Hardware", "Chantal hat die Luftpolsterfolie zerdrückt, die ich ihr {since} gebracht habe, die ganze Rolle, und braucht mehr. Im Serverraum lag noch welche. Der Chef hörte es dort ploppen und lobte unseren Stresstest."] 
            },
            { 
                t: "'Das war teure IT-Spezialfolie. Ist alle.'", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Sie stöhnt enttäuscht auf, akzeptiert es aber. Du hast sie erfolgreich auf kalten Entzug gesetzt.",
                d: ["Ist alle", "Teure IT-Spezialfolie, habe ich zu Chantal gesagt, ist alle. Sie rief wegen Nachschub an, mit ganz dünner Stimme. Später sah ich sie im Lager vor einem Paket stehen. Sie hat nur daran gehorcht."] 
            }
        ]
    },
    {
        id: "call_chantal_breakdown_2b",
		char: "Chantal",
        title: "Die Seelsorger-Rechnung",
        reqStory: "path_chantal_listen",
        text: "Chantal ruft wieder an. 'Müller! Du bist so ein guter Zuhörer! Ich hab dich für unseren wöchentlichen 2-Stunden-Call 'Emotional Sync' eingebucht. Erste Session ist jetzt!'",
        opts: [
            { 
                t: "Sich dem Drama widmen - alles besser als Arbeit", 
                m: 120, l: 30, a: -25, b: 10, 
                r: "Zwei Stunden lang hörst du dir Marketing-Dramen an, die Füße auf dem Tisch. Es wäre beinahe erholsam, wüsstest du nicht, dass der Chef dich bereits im ganzen Haus sucht.",
                d: ["Emotional Sync", "Weil ich {since} so gut zugehört habe, bin ich jetzt gebucht, jede Woche, zwei Stunden. Die erste Sitzung war heute. Ich hatte die Füße auf dem Tisch. Der Chef suchte mich derweil im ganzen Haus, auch auf dem Dach."] 
            },
            { 
                t: "'Ich bin IT, kein Therapeut!'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Du bist genau wie die anderen!', schluchzt sie. Die Freundschaft ist hiermit offiziell wieder beendet.",
                d: ["Kein Therapeut", "Chantal hatte mich für einen Termin namens 'Emotional Sync' gebucht. Ich bin IT, habe ich gesagt, kein Therapeut. Ich sei wie die anderen. Der Serientermin steht noch im Kalender, sie ist die einzige Teilnehmerin."] 
            }
        ]
    },
    {
        id: "call_chantal_breakdown_2c",
		char: "Chantal",
        title: "Die Beschwerde",
        reqStory: "path_chantal_ignored",
        text: "Das Telefon klingelt. Es ist Sabine von HR. 'Herr Müller, Frau Chantal sitzt weinend hier. Sie sagt, Sie hätten ihr während einer Panikattacke geraten, in eine Papiertüte zu atmen. Sie fühlt sich nicht ernst genommen.'",
        opts: [
            { 
                t: "'Ich bringe ihr sofort ein Sandwich.'", 
                rem: "sandwich",
                rep: { "Chantal": 10 },
                m: 15, l: -5, a: -5, b: -10, 
                r: "Du kriechst zu Kreuze und opferst dein Pausenbrot. Chantal nimmt es kauend an. 'Okay. Aber das nächste Mal bist du sensibler!' Die HR-Beschwerde wird fallen gelassen.",
                d: ["Mein Pausenbrot", "HR rief an, Chantal weinte bei Sabine, wegen der Papiertüte. Ich habe ihr mein Pausenbrot gebracht. Sie hat hineingebissen und mir verziehen, mit vollem Mund. Es war in einer Papiertüte."] 
            },
            { 
                t: "'Das ist medizinisch korrekt!'", 
                m: 10, l: 0, a: 10, b: 10, 
                r: "HR glaubt dir nicht ganz, aber sie können es nicht beweisen. Die Sache wird zu den Akten gelegt, aber du hast dir keine Freunde gemacht.",
                d: ["Medizinisch korrekt", "Sabine von HR fragte, warum ich Chantal {since} zu einer Papiertüte geraten habe. Das ist medizinisch korrekt, habe ich gesagt. Ich hörte sie tippen und dann eine Weile lesen. Der Vorgang ist abgelegt, unter 'Sonstige Tüten'."] 
            }
        ]
    },
    {
        id: "call_workout_2b",
        title: "Die Sanitäter",
        reqStory: "path_workout_panic",
        startNode: "root",
        nodes: {
            "root": {
                text: "Sabine von HR ist am Apparat. 'Herr Müller, wegen Ihres 'Fehlalarms' vorhin. Die Sanitäter standen im Büro und haben Chantals Aura-Kristalle umgestoßen. Der Einsatz kostet 500 Euro. Wer zahlt das?'",
                opts: [
                    { t: "Auf Arbeitsschutz pochen!", next: "work_safety" },
                    { t: "'Ich wurde von außen gehackt!'", next: "lie_hack" }
                ]
            },
            "work_safety": {
                text: "Sie seufzt tief. 'Gut. Es sah wohl wirklich wie ein Anfall aus. Wir buchen es als Betriebsunfall ab. Aber bitte rufen Sie nie wieder ungefragt Ärzte.'",
                opts: [
                    { t: "Verstanden.", next: "res_safe" }
                ]
            },
            "lie_hack": {
                text: "Sabine schweigt. 'Sie behaupten, ein russischer Hacker hat von Ihrem Apparat die 112 gewählt? Müller, das wird Konsequenzen haben.'",
                opts: [
                    { t: "Auflegen.", next: "res_fail" }
                ]
            }
        },
        results: {
            "res_safe": { txt: "Du kommst ohne Kosten davon, aber HR hasst dich jetzt noch ein bisschen mehr.", d: ["Ein Betriebsunfall", "Die Sanitäter, die ich gerufen hatte, haben Chantals Kristalle umgestoßen. Fünfhundert Euro. Arbeitsschutz, habe ich gesagt, und Sabine hat es als Betriebsunfall gebucht. In der Spalte 'Verletzte' steht: ein Rosenquarz."], m: 10, l: 0, a: 5, b: 10 },
            "res_fail": { txt: "Das war eine extrem dumme Ausrede, und ihr wisst es beide. Der Chef sagt nichts weiter. Er merkt es sich nur - und zwar an prominenter Stelle.", d: ["Ein russischer Hacker", "Die Sanitäter kamen umsonst, und Sabine wollte wissen, wer sie gerufen hat. Ein russischer Hacker, habe ich gesagt, von meinem Apparat. Es blieb lange still. Dann hat sie mich gebeten, das zu buchstabieren."], m: 5, l: 0, a: 10, b: 25 }
        }
    },
    {
        id: "call_dance_2c",
        title: "Die Produktionsfirma",
        reqStory: "path_dance_donut",
        startNode: "root",
        nodes: {
            "root": {
                text: "Eine fremde, sehr wütende Stimme am Telefon. 'Hier spricht die Produktionsfirma des Investor-Streams! Jemand hat vorhin Backwaren auf unsere 8.000 Euro teure Sony-Kamera gedrückt! Die Linse ist voller Zuckerguss!'",
                opts: [
                    { t: "Auflegen.", next: "hangup_cam" },
                    { t: "'Das war ein Fehler im 5G-Netz.'", next: "lie_cam" }
                ]
            },
            "hangup_cam": {
                text: "Du legst einfach auf. Zehn Minuten später erhält der Chef die Rechnung und sucht nach dem Täter.",
                opts: [
                    { t: "Uff.", next: "res_hangup" }
                ]
            },
            "lie_cam": {
                text: "Der Typ am Telefon atmet schwer. 'Ein 5G-Fehler... der Schokostreusel auf der Linse hinterlässt? Wollen Sie mich verarschen?!'",
                opts: [
                    { t: "Ja.", next: "res_lie" }
                ]
            }
        },
        results: {
            "res_hangup": { txt: "Zehn Minuten später liegt die Rechnung über 8.000 Euro beim Chef, Vermerk: 'Verursacher unbekannt'. Der Suchradius ist klein. Du arbeitest ab sofort sehr sichtbar und sehr unauffällig zugleich.", d: ["Verursacher unbekannt", "Auf der Kamera vom Investor-Stream ist Zuckerguss, achttausend Euro, und ich habe bei dem Anruf aufgelegt. Zehn Minuten später hatte der Chef die Rechnung. Er ging durchs Büro und sah allen auf die Finger. Meine hatte ich in den Taschen."], m: 2, l: 0, a: -5, b: 20 },
            "res_lie": { txt: "'5G' war offenbar das falsche Wort. Er legt mit einer Lautstärke auf, die man durch den Hörer hindurch spürt. Immerhin kennt er deinen Namen nicht. Das kann sich ändern.", d: ["Ein 5G-Fehler", "Ein Mann rief wegen einer Kamera an, auf die jemand einen Donut gedrückt hat. Ein Fehler im 5G-Netz, habe ich gesagt. Der Schokostreusel hinterlässt?, fragte er. Ich hatte noch einen am Ärmel."], m: 5, l: 0, a: 5, b: 15 }
        }
    },
    {
        id: "call_awkward_2c",
        title: "HR (Sabine)",
        reqStory: "path_awkward_elster",
        startNode: "root",
        nodes: {
            "root": {
                text: "Sabine von HR ruft an. Sie klingt extrem formell. 'Herr Müller. Wir haben eine... Beschwerde von Frau Elster vorliegen. Es geht um unangemessenes Verhalten am Arbeitsplatz in Bezug auf Auszubildende.'",
                opts: [
                    { t: "'Sein Pulli hing im Lüfter!'", next: "hr_explain" },
                    { t: "'Das ist Verleumdung!'", next: "hr_deny" }
                ]
            },
            "hr_explain": {
                text: "Sabine schweigt kurz. 'Ein Pulli... im Lüfter. Wissen Sie, wie das klingt? Wir buchen Sie und Kevin vorsorglich für das Seminar 'Professionelle Distanz im Büro'.'",
                opts: [
                    { t: "Seufzen und zustimmen", next: "res_hr_seminar" }
                ]
            },
            "hr_deny": {
                text: "'Frau Elster hat es mit eigenen Augen gesehen, Müller! Ich vermerke: Keine Einsicht. Das geht an Dr. Wichtig.'",
                opts: [
                    { t: "Verdammt.", next: "res_hr_boss" }
                ]
            }
        },
        results: {
            "res_hr_seminar": { txt: "Vier Stunden Seminar stehen dir bevor, mit Anwesenheitsliste. Dein Name steht schon drauf, handschriftlich ergänzt.", d: ["Professionelle Distanz", "Kevins Pulli hing im Lüfter, und Frau Elster hat gesehen, wie ich ihn herausgezogen habe. Mit Kevin darin. Jetzt müssen wir beide zum Seminar 'Professionelle Distanz im Büro'. Er hat gefragt, ob wir nebeneinandersitzen."], m: 15, l: 0, a: 10, b: 20 },
            "res_hr_boss": { txt: "Der Chef wird das nicht lustig finden. Die Gerüchte werden zur Aktennotiz.", d: ["Keine Einsicht", "Sabine rief an, Frau Elster habe Kevin und mich gesehen. Verleumdung, habe ich gesagt. 'Keine Einsicht', sagte sie beim Tippen. Von dem Pulli im Lüfter weiß sie immer noch nichts, ich kam nicht mehr dazu."], m: 5, l: 0, a: 10, b: 30 }
        }
    },
    {
        id: "call_ergonomic_mouse_1",
        title: "Herr Wuttke (Buchhaltung)",
        startNode: "root",
        nodes: {
            "root": {
                text: "Wuttke klingt genervt: 'Herr IT! Diese neue, senkrechte Ergonomie-Maus, die Sie mir hingelegt haben, ist eine komplette Fehlkonstruktion! Sie liegt furchtbar in der Hand, der rote Laser blendet total und der Mauszeiger bewegt sich keinen Millimeter! Und jedes Mal, wenn ich klicke, macht sie unfassbar laut *BIEP*!'",
                opts: [
                    { t: "'Das ist der Barcode-Scanner fürs Lager.'", next: "wuttke_truth" },
                    { t: "'Die kalibriert sich noch. Scannen Sie die Kaffeepackung.'", next: "wuttke_troll" }
                ]
            },
            "wuttke_truth": {
                text: "Erst ist es still in der Leitung, dann raschelt es leise. 'Oh. Das... erklärt die Form. Und das Kabel. Ich lege ihn dann mal wieder in den Karton. Vergessen Sie, dass ich angerufen habe.'",
                opts: [
                    { t: "Seufzen und auflegen.", next: "res_wuttke_solved" }
                ]
            },
            "wuttke_troll": {
                text: "Du hörst ein lautes *BIEP*. Wuttke: 'Ah! Das Lämpchen hat kurz geblinkt! Und jetzt?'",
                opts: [
                    { t: "'Jetzt noch den Locher scannen.'", next: "wuttke_troll_deep" },
                    { t: "'Das war ein Scherz, Wuttke. Das ist ein Scanner.'", next: "res_wuttke_mad" }
                ]
            },
            "wuttke_troll_deep": {
                text: "Wieder ein *BIEP*. Wuttke klingt jetzt begeistert: 'Wahnsinn, diese moderne Technik! Die Maus lernt meine Umgebung kennen! Soll ich den Monitor auch noch...?'",
                opts: [
                    { t: "Lachen verkneifen und auflegen.", next: "res_wuttke_fun" }
                ]
            }
        },
        results: {
            "res_wuttke_solved": { 
                txt: "Ein alltäglicher, geräuschloser Sieg der IT. Du lehnst dich zufrieden zurück und nimmst einen entspannten Schluck Kaffee.",
                d: ["Die senkrechte Maus", "Wuttke beschwerte sich über seine neue Maus, sie blende und mache BIEP. Es war der Barcode-Scanner fürs Lager. Es raschelte leise. 'Vergessen Sie, dass ich angerufen habe', sagte er, und ich habe es hiermit versucht."], 
                m: 5, l: 5, a: -5, b: 0 
            },
            "res_wuttke_mad": { 
                txt: "Wuttke schnaubt wütend auf: 'Ich lasse mich hier nicht zum Narren halten!' Es scheppert, als der Hörer die Gabel trifft. Eine offizielle Beschwerde ist dir vermutlich sicher, aber der Spaß war es absolut wert.",
                d: ["Ein Scherz", "Wuttke hielt den Barcode-Scanner für eine Maus, und ich habe ihn die Kaffeepackung scannen lassen. Dann habe ich es ihm gesagt. Er lasse sich nicht zum Narren halten. Beim Auflegen hat es noch einmal BIEP gemacht."], 
                m: 5, l: 0, a: -5, b: 20 
            },
            "res_wuttke_fun": { 
                txt: "Du hörst im Hintergrund noch ein drittes *BIEP*, bevor du leise auflegst. Wuttke scannt wahrscheinlich gerade sein Locher-Konfetti. Du musst dir eine Lachträne aus dem Gesicht wischen.",
                d: ["Drittes BIEP", "Wuttke hat statt einer Maus den Barcode-Scanner auf dem Tisch, und ich habe ihm gesagt, die kalibriert sich noch. Erst die Kaffeepackung, dann der Locher. 'Sie lernt meine Umgebung kennen!' Ich habe mir den Ärmel in den Mund gesteckt."], 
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
    title: "Markus (Flüstermodus)",
    startNode: "root",
    nodes: {
        root: {
            text: "Markus, geflüstert, im Hintergrund Konferenzraum-Gemurmel: 'Müller. NOTFALL. Ich steh beim Kunden, der Beamer läuft, und das Demo-System sagt PASSWORT ABGELAUFEN. Zwölf Leute gucken mich an. Was drück ich?!'",
            opts: [
                { t: "'Ruhig. Ich setze es remote zurück.'", next: "remote" },
                { t: "'Welches Demo-System denn genau?'", next: "welches" }
            ]
        },
        remote: {
            text: "Du loggst dich ein. Das Demo-System wurde seit acht Monaten nicht angefasst: 47 Updates ausstehend, Zertifikat abgelaufen. 'Markus, kauf mir zwei Minuten.' Man hört ihn laut in den Raum sagen: 'Wir nutzen die Zeit für FRAGEN!'",
            opts: [
                { t: "Nur den Login fixen, Rest ignorieren", next: "res_quickfix" },
                { t: "Die sauberen zwei Minuten investieren", next: "res_repair" }
            ]
        },
        welches: {
            text: "'Na DAS Demo! Das mit den Balken! Den BLAUEN Balken!' Es gibt vier Systeme mit blauen Balken. Im Hintergrund fragt jemand hörbar, ob es noch lange dauert.",
            opts: [
                { t: "Alle vier Demo-Systeme parallel entsperren", next: "res_shotgun" },
                { t: "Ihn geduldig das Fenster beschreiben lassen", next: "res_describe" }
            ]
        }
    },
    results: {
        res_quickfix: {
            txt: "Login läuft, die Demo startet, der Kunde nickt. Das System dahinter ist weiterhin acht Monate alt und ungepatcht - aber das ist ein Problem für einen anderen Tag. Hoffentlich für einen sehr fernen.",
            d: ["Login läuft", "Markus stand vor zwölf Leuten, und das Demo-System wollte ein neues Passwort. Ich habe nur das zurückgesetzt. Dahinter warten siebenundvierzig Updates. Ich habe die Liste zugeklappt, sie hat sich beim Schließen noch aktualisiert."],
            m: 10, l: 5, a: 5, b: 0,
            next: "path_demo_quick"
        },
        res_repair: {
            txt: "Login neu, kritische Patches drauf, Zertifikat verlängert - in zwei Minuten und vierzig Sekunden. Markus überbrückt mit einer Anekdote über Golf. Die Demo läuft anschließend butterweich. Er wird das nie vergessen. Wirklich nie. Das könnte anstrengend werden.",
            d: ["Zwei Minuten vierzig", "Beim Kunden lief der Beamer, und Markus' Demo-System war seit acht Monaten nicht angefasst. Zwei Minuten vierzig für alles. In der Zeit hat er den Leuten vom Golf erzählt, ich konnte mithören. Ich bin beim siebzehnten Loch fertig geworden."],
            m: 15, l: -5, a: 5, b: 0,
            rep: { "Markus": 5 },
            next: "path_demo_clean"
        },
        res_shotgun: {
            txt: "Vier Systeme, vier Notfall-Entsperrungen, eins davon war das richtige. Die Demo läuft. Die anderen drei stehen jetzt allerdings offen im Netz wie Scheunentore. Irgendein Auto-Alert wird das merken.",
            d: ["Der blaue Balken", "DAS Demo, sagte Markus, das mit dem blauen Balken. Es gibt vier. Ich habe alle vier aufgesperrt, eines davon war es. Zu den anderen drei habe ich mir einen Zettel geschrieben, der liegt unter dem Zettel von gestern."],
            m: 10, l: 10, a: 5, b: 5,
            next: "path_demo_shotgun"
        },
        res_describe: {
            txt: "'Blau. Mit so nem... Ding oben. Und da steht was mit E.' Nach quälenden Minuten identifizierst du das System anhand des Firmenlogos, das er als 'Kringel' beschreibt. Es klappt am Ende. Knapp. Deine Lebenszeit klappt mit.",
            d: ["Ein Kringel", "Markus flüsterte aus einer Vorführung, das Passwort sei abgelaufen. Welches System, habe ich gefragt. Blau, mit einem Ding oben. Das Ding war unser Firmenlogo, ein Kringel, sagte er, und da wusste ich es."],
            m: 15, l: 0, a: 10, b: 0
        }
    }
},
{
    id: "call_markus_demo_2a",
    title: "Der Befund",
    reqStory: "path_demo_quick",
    text: "Mail von der IT des Kunden, höflich im Ton, vernichtend im Inhalt: 'Ihre Demo-Umgebung hat bei unserem Standard-Scan 214 Findings ausgelöst. Anbei der Bericht (PDF, 38 Seiten). Wir freuen uns auf Ihre Stellungnahme.'",
    opts: [
        {
            t: "Alles patchen und sauber Stellung nehmen",
            m: 25, l: -10, a: 10, b: -5,
            r: "Du arbeitest die 38 Seiten ab, patchst das System auf Stand und antwortest mit einem Maßnahmenbericht. Die Kunden-IT ist beeindruckt: 'So schnell hat noch kein Anbieter reagiert.' Peinlichkeit, in Kompetenz umgewandelt. Alchemie des Admin-Alltags.",
            d: ["Achtunddreißig Seiten", "Die IT vom Kunden hat unser Demo-System geprüft, zweihundertvierzehn Mängel. Ich habe alle abgearbeitet und geantwortet. So schnell sei noch keiner gewesen. Seite neunzehn bestand nur aus einem Screenshot unseres Startbildschirms und einem Fragezeichen."]
        },
        {
            t: "'Das ist ein reines Vertriebssystem'",
            rep: { "Markus": -5 },
            m: 5, l: 10, a: 0, b: 5,
            r: "Du schiebst die Verantwortung elegant Richtung Vertrieb. Die Kunden-IT antwortet trocken: 'Dann sollte der Vertrieb es nicht in unser Netz stellen.' Markus bekommt die Mail in Kopie und versteht nur, dass du ihn verkauft hast.",
            d: ["Ein reines Vertriebssystem", "Zweihundertvierzehn Mängel in Markus' Demo, und ich habe zurückgeschrieben, das gehöre dem Vertrieb. Er stand in Kopie. Jetzt grüßt er mich mit vollem Nachnamen und Abteilung."]
        },
        {
            t: "Das Demo-System endgültig abschalten",
            m: 10, l: 0, a: -5, b: 5,
            r: "Du ziehst den Stecker: kein System, keine Findings, keine Stellungnahme. Sauber gelöst - bis der Vertrieb das nächste Mal spontan eine Demo braucht und du erklären darfst, warum es 'die kaputte Kiste' nicht mehr gibt.",
            d: ["Die kaputte Kiste", "Das Demo-System abgeschaltet, das ich {since} so eilig aufgesperrt hatte. Zweihundertvierzehn Mängel, alle weg. Es war warm, als ich es abstöpselte, und hinten klebte ein Zettel: 'Nicht ausschalten. Markus.'"]
        }
    ]
},
{
    id: "call_markus_demo_2b",
    title: "Die Zwei-Minuten-Legende",
    reqStory: "path_demo_clean",
    text: "Markus hat den Deal geholt und erzählt seitdem überall die Geschichte von der 'Live-Rettung in zwei Minuten'. Mit jeder Version wird sie dramatischer. In der aktuellen Fassung hast du dich 'ins System gehackt, während der Kunde schon aufstehen wollte'.",
    opts: [
        {
            t: "Pedantisch korrigieren: 'Es waren 2:40'",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'ZWEI MINUTEN klingt besser, Müller!' Markus ist ehrlich gekränkt - du hast an seiner Geschichte herumgeschraubt, und Geschichten sind sein Betriebskapital. Die Legende erzählt er weiter. Nur kommst du darin jetzt etwas weniger heldenhaft vor.",
            d: ["Es waren 2:40", "Markus erzählt überall, ich hätte sein Demo-System in zwei Minuten gerettet. Es waren zwei vierzig, habe ich gesagt. Er war gekränkt. In der neuen Fassung komme ich als 'der von der Technik' vor."]
        },
        {
            t: "Den Ruhm einfach mitnehmen",
            rep: { "Markus": 5 },
            m: 5, l: 5, a: -5, b: 0,
            r: "Du lässt sie in dem Glauben. Im Vertrieb bist du jetzt 'der Hacker', und Markus schuldet dir offiziell 'ein Bier pro Version der Geschichte'. Bei aktuellem Erzähltempo entspricht das einem Kasten pro Quartal.",
            d: ["Der Hacker", "In Markus' Geschichte habe ich mich {since} ins System gehackt, während der Kunde schon im Mantel war. Ich habe dazu genickt. Ein Bier pro Version, das haben wir abgemacht. Er ist bei der fünften."]
        },
        {
            t: "Alle Demo-Systeme in die Wartung aufnehmen",
            m: 20, l: -10, a: 5, b: -5,
            r: "Du nutzt den Rückenwind und setzt durch, was seit Jahren fehlt: Demo-Systeme mit Update-Plan, Passwort-Rotation, Verantwortlichem. Es ist unspektakuläre Arbeit, die verhindert, dass es je wieder eine Zwei-Minuten-Legende braucht. Die beste Sorte Arbeit.",
            d: ["Mit Update-Plan", "Alle Demo-Systeme in die Wartung genommen, mit Plan und Namen dahinter. Markus fand es schade. Wovon er dann erzählen soll, fragte er. Der nächste Termin ist der erste Dienstag im Monat, um sieben."]
        }
    ]
},
{
    id: "call_markus_demo_2c",
    title: "Vier offene Türen",
    reqStory: "path_demo_shotgun",
    text: "Der Auto-Alert der Sicherheitssoftware schlägt an: 'Vier Systeme mit Notfall-Zugang ohne Ablaufdatum erkannt.' Die drei überflüssig entsperrten Demo-Maschinen stehen seit Stunden offen im Netz. Der Alert ging auch an einen Verteiler. Du weißt nicht, wer in dem Verteiler ist.",
    opts: [
        {
            t: "Kevin eine Demo-Inventur machen lassen",
            rep: { "Kevin": 3 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Kevin zieht mit Klemmbrett los und erfasst jede Demo-Maschine im Haus. Er findet sieben. Es sollten vier sein. Zwei der drei zusätzlichen laufen unter Schreibtischen von Leuten, die 'nur mal was testen wollten'. Die Inventur war überfällig.",
            d: ["Kevins Inventur", "Kevin ist mit einem Klemmbrett losgezogen und hat unsere Demo-Maschinen gezählt. Vier sollten es sein. Er fand sieben. Eine stand unter einem Schreibtisch und trug eine Topfpflanze."]
        },
        {
            t: "Sofort alles dichtmachen und dokumentieren",
            m: 15, l: -5, a: 5, b: -5,
            r: "Zugänge geschlossen, Ablaufdaten gesetzt, Vorfall sauber dokumentiert, bevor jemand fragt. Als die Nachfrage aus dem Verteiler kommt, existiert bereits ein Bericht mit Zeitstempel. Wer schneller dokumentiert, als andere eskalieren, gewinnt.",
            d: ["Mit Zeitstempel", "Drei Systeme standen offen, seit ich {since} für Markus alles auf einmal entsperrt hatte. Ich habe sie zugemacht und es aufgeschrieben, Zeit, Grund, Name. Vier Minuten später fragte jemand aus dem Verteiler danach. Ich habe nur noch auf Senden gedrückt."]
        },
        {
            t: "Die Systeme zu 'Honeypots' erklären",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Das sind absichtlich exponierte Fallen zur Angreifer-Analyse.' Die Antwort klingt so professionell, dass niemand nachhakt. Du hast jetzt allerdings offiziell ein Honeypot-Programm. Irgendwer wird irgendwann Ergebnisse sehen wollen.",
            d: ["Honeypots", "Drei offene Systeme im Netz, und ich habe geschrieben, das seien Fallen. Honeypots. Niemand hat widersprochen. Jetzt gibt es dafür einen Ordner und in vier Wochen einen Termin mit dem Titel 'Erste Fänge'."]
        }
    ]
},

{
    id: "call_hotline_queue",
    title: "Anrufer Nummer 38",
    text: "Die Internetleitung flackert seit dem Morgen, und die Diagnose ist eindeutig: Das Problem liegt draußen, beim Provider. Es gibt nur einen Weg. Du wählst die Business-Hotline. 'Herzlich willkommen. Alle unsere Mitarbeitenden sind derzeit im Gespräch. Sie sind Anrufer Nummer... ACHTUNDDREISSIG.'",
    opts: [
        {
            t: "Durchhalten. Koste es, was es wolle.",
            next: "path_queue_warten",
            m: 30, l: -5, a: 15, b: 0,
            r: "Dreißig Minuten Panflöten-Version von 'Africa', unterbrochen von der Versicherung, dein Anruf sei wichtig. Dann, endlich: 'Störungsstelle, Denis?' Und Denis ist - du traust deinen Ohren kaum - kompetent.",
            d: ["Störungsstelle, Denis?", "Dreißig Minuten Panflöte beim Provider, ich war Nummer achtunddreißig. Dann kam Denis, und Denis wusste, wovon er redet. Ich habe mich aufrecht hingesetzt. Das Lied habe ich immer noch, es ist 'Africa'."]
        },
        {
            t: "Den Rückruf-Service aktivieren",
            next: "path_queue_callback",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Wir rufen Sie zurück, sobald ein Mitarbeitender frei ist. Ihre Wartezeit bleibt erhalten.' Du legst auf und fühlst dich modern. Der Rückruf wird kommen. Rückrufe kommen immer. Immer im dümmsten Moment.",
            d: ["Sie werden zurückgerufen", "Bei der Hotline war ich Nummer achtunddreißig und habe den Rückruf gewählt. Seitdem liegt das Handy neben mir, mit dem Gesicht nach oben. Ich habe es zweimal mit auf die Toilette genommen."]
        },
        {
            t: "Die Störung einfach aussitzen",
            next: "path_queue_aussitzen",
            m: 2, l: 10, a: 5, b: 5,
            r: "Flackernde Leitungen beruhigen sich manchmal von selbst, sagst du dir. Die ersten Tickets über 'langsames Internet' trudeln bereits ein. Du markierst sie als 'in Beobachtung'. Beobachten kannst du gut.",
            d: ["In Beobachtung", "Die Leitung flackert, es liegt am Provider, und der hat achtunddreißig Leute in der Schlange. Ich habe die Tickets auf 'in Beobachtung' gesetzt. Dann habe ich das Lämpchen beobachtet. Es geht nach keinem Muster, das ich kenne."]
        }
    ]
},
{
    id: "call_hotline_queue_2a",
    title: "Denis",
    reqStory: "path_queue_warten",
    text: "Denis findet den Fehler in vier Minuten ('Port hängt, ich resette... läuft's?'), erklärt die Ursache verständlich und sagt dann, halblaut, das Unfassbare: 'Ich geb Ihnen mal meine Durchwahl. Für Business-Störungen. Aber sagen Sie NIEMANDEM, dass Sie die haben.'",
    opts: [
        {
            t: "Ein Lob-Fax an Denis' Firma senden",
            m: 10, l: 10, a: -15, b: 0,
            r: "Du schreibst eine förmliche Belobigung. Drei Wochen später hat Denis eine Beförderung - zum Teamleiter, weg von der Hotline. Seine Durchwahl führt jetzt auf eine Mailbox. Du hast das einzig Gute an diesem Provider wegbefördert. Mit einem Fax.",
            d: ["Weggelobt", "Denis vom Provider hat in vier Minuten geholfen, und ich habe seiner Firma ein Lob gefaxt. Jetzt ist er Teamleiter. Unter seiner Durchwahl meldet sich eine Maschine und sagt, wie wichtig ich bin."]
        },
        {
            t: "Skeptisch bleiben, Ticketnummer verlangen",
            m: 5, l: -5, a: 0, b: -5,
            r: "Vertrauen ist gut, Ticketnummern sind besser. Denis diktiert sie dir mit hörbarem Bedauern - du hast gerade das Du-Angebot der Provider-Welt ausgeschlagen. Die Nummer wird funktionieren. Die Durchwahl hätte Wunder gewirkt.",
            d: ["Die Ticketnummer", "Denis von der Störungsstelle wollte mir seine Durchwahl geben, und ich habe nach der Ticketnummer gefragt. Kurz war es still. Er hat sie diktiert, zwölf Stellen, sehr korrekt. Bei der letzten seufzte er."]
        },
        {
            t: "Die Durchwahl notieren und hüten",
            m: 5, l: 0, a: -10, b: 0,
            r: "Du schreibst die Nummer auf einen Zettel, laminierst ihn gedanklich und legst ihn an einen Ort, den nicht mal Kevin findet. Eine direkte Durchwahl zur Störungsstelle. Es gibt Admins, die dafür töten würden. Du kennst welche.",
            d: ["Denis' Durchwahl", "Ich habe die Durchwahl von Denis. Störungsstelle. Er hat mich gebeten, sie NIEMANDEM zu geben. Sie steht jetzt auf einem Zettel, und der Zettel liegt in dem Handbuch, das hier keiner aufschlägt. Ich schreibe nicht hin, in welchem."]
        }
    ]
},
{
    id: "call_hotline_queue_2b",
    title: "Der Rückruf",
    reqStory: "path_queue_callback",
    text: "Es ist so weit: Dein Handy klingelt - exakt in dem Moment, in dem Dr. Wichtig neben deinem Schreibtisch steht und dir 'nur kurz etwas Strategisches' erklären will. Das Display zeigt die Provider-Nummer. Wartezeit-Rang: gerettet. Timing: katastrophal.",
    opts: [
        {
            t: "Wegdrücken, der Chef geht vor",
            m: 10, l: 10, a: 0, b: -5,
            r: "Du drückst den Rückruf weg und lauschst fünfzehn strategischen Minuten über 'Synergien im Digitalraum'. Danach rufst du die Hotline erneut an: 'Sie sind Anrufer Nummer... EINUNDVIERZIG.' Die Warteschleife kennt keine Gnade und kein Gestern.",
            d: ["Nummer einundvierzig", "Der Rückruf vom Provider kam, als Dr. Wichtig neben mir stand. Ich habe ihn weggedrückt. Fünfzehn Minuten Synergien im Digitalraum, mit Handbewegungen. Danach war ich in der Schleife wieder Nummer einundvierzig."]
        },
        {
            t: "Den Chef einbeziehen: 'Live-Eskalation!'",
            rep: { "Dr. Wichtig": 3 },
            m: 10, l: 0, a: 10, b: -10,
            r: "'Sehen Sie, Herr Doktor - ich eskaliere die Störung gerade PERSÖNLICH beim Anbieter.' Du stellst auf laut. Dr. Wichtig beobachtet fasziniert, wie du einen Techniker dirigierst, und flüstert: 'DAS ist Hands-on-Mentalität.' Die Leitung läuft, der Eindruck sitzt.",
            d: ["Live-Eskalation", "Der Provider rief zurück, mitten in einem Gespräch mit Dr. Wichtig. Ich eskaliere gerade persönlich, habe ich gesagt und auf laut gestellt. Er hat zugesehen und den Techniker gegrüßt. Der hieß Uwe und hat zurückgegrüßt."]
        },
        {
            t: "Rangehen, den Chef warten lassen",
            m: 15, l: -5, a: -5, b: 5,
            r: "'Entschuldigung, Störungsstelle, das MUSS ich nehmen.' Dr. Wichtig wartet mit der Miene eines Mannes, der noch nie gewartet hat. Aber die Leitung wird im Gespräch repariert. Du hast Internet gegen Chef-Wohlwollen getauscht. Vermutlich ein fairer Kurs.",
            d: ["Das muss ich nehmen", "Den Chef stehen lassen, weil der Provider zurückrief. Die Leitung geht wieder. Er stand die ganze Zeit neben dem Schreibtisch und hat meinen Tacker auf- und zugeklappt. Mir war nicht klar, wie laut der ist."]
        }
    ]
},
{
    id: "call_hotline_queue_2c",
    title: "Totalausfall",
    reqStory: "path_queue_aussitzen",
    text: "Mit einem Mal hört das Flackern auf. Nicht, weil es besser wird - die Leitung ist jetzt komplett tot. Die halbe Firma ist offline, im Treppenhaus brüllt Markus, dass er 'MITTEN im Abschluss' war, und die Ticketflut hat einen eigenen Rhythmus entwickelt.",
    opts: [
        {
            t: "Einen LTE-Notfall-Hotspot aufbauen",
            m: 15, l: -5, a: 5, b: -5,
            r: "Firmenhandy, Datenvolumen, ein strategisch platzierter Router: Die wichtigsten zehn Arbeitsplätze sind wieder online, priorisiert nach Lautstärke der Beschwerde. Es ist Behelf, es ist langsam, aber es ist DEIN Behelf. Improvisation ist auch Infrastruktur.",
            d: ["Zehn Plätze online", "Das Flackern, das ich {since} beobachtet hatte, hat aufgehört, weil jetzt alles aus ist. Aus dem Firmenhandy habe ich einen Hotspot gebaut, für zehn Plätze. Die Lautesten zuerst. Markus war Nummer eins, bevor ich fertig gefragt hatte."]
        },
        {
            t: "Eine Rundmail über 'geplante Wartung' schreiben",
            m: 5, l: 10, a: 0, b: 10,
            r: "Aus einer verschleppten Störung wird per Rundmail eine 'angekündigte Wartung'. Die Beschwerden verstummen - gegen Geplantes beschwert man sich nicht. Nur Frau Elster antwortet: 'Angekündigt? Wo?' Sie archiviert Ankündigungen. Alle.",
            d: ["Geplante Wartung", "Aus dem Totalausfall eine 'angekündigte Wartung' gemacht, per Rundmail. Danach war Ruhe. Nur Frau Elster schrieb zurück, ein Wort und ein Fragezeichen: 'Wo?' Sie hat einen Ordner mit Ankündigungen."]
        },
        {
            t: "Jetzt doch die Hotline - bei Vollausfall",
            m: 30, l: 0, a: 15, b: 5,
            r: "'Sie sind Anrufer Nummer... DREIUNDSECHZIG.' Der Vollausfall hat offenbar jeden Business-Kunden der Region an die Hotline getrieben. Als du endlich durchkommst, ist die Störung 'bekannt und in Bearbeitung'. Das hättest du vor einer Stunde auch haben können. Für weniger.",
            d: ["Nummer dreiundsechzig", "Jetzt doch bei der Hotline angerufen, ich war Nummer dreiundsechzig. Achtunddreißig wäre ich {since} gewesen. Als ich drankam, war die Störung 'bekannt und in Bearbeitung'. Ich habe mich trotzdem bedankt."]
        }
    ]
},

{
    id: "call_junior_2a",
    title: "Die Bot-Flut",
    reqStory: "path_junior_ports",
    text: "Das Firmennetz hat die Nacht nicht gut überstanden: Die offenen Ports haben Besuch aus aller Welt angezogen. Und während du noch aufräumst, ruft Junior wieder an: 'Ey! Mein Server LAGGT voll! Mach mal schneller das Internet!'",
    opts: [
        {
            t: "Ihm einen sauber isolierten Privat-Port bauen",
            rep: { "Dr. Wichtig": 5 },
            m: 15, l: 5, a: 5, b: 0,
            r: "Du baust Junior eine abgeschottete Lösung: ein Port, ein Server, null Kontakt zum Firmennetz. Er ist zufrieden, sein Vater hört davon ('Mein Sohn sagt, Sie sind der Einzige hier, der was kann') - und du fragst dich beiläufig, wo Juniors Server eigentlich physisch steht. Er kommt dir bekannt vor.",
            d: ["Ein Port für Junior", "Der Sohn vom Chef hat jetzt einen eigenen Port, ganz für sich, ohne unser Netz. Ich sei der Einzige hier, der was kann, soll er gesagt haben. Wo steht eigentlich sein Server? Das Lämpchen auf dem Foto kam mir bekannt vor."]
        },
        {
            t: "Das Problem an Kevin 'delegieren'",
            rep: { "Kevin": -5 },
            m: 5, l: 10, a: 0, b: 5,
            r: "'Kevin, kümmer dich mal um den Sohn vom Chef.' Zwei Stunden später haben Kevin und Junior gemeinsam einen zweiten Server aufgesetzt und streiten über Mods. Du hast das Problem nicht gelöst. Du hast es verdoppelt und ihm einen Freund gegeben.",
            d: ["Kevin und Junior", "Den Sohn vom Chef an Kevin weitergereicht, sein Server ruckelte. Zwei Stunden später gab es einen zweiten. Sie streiten jetzt über Mods, man hört es bis zum Aufzug. Kevin hat gefragt, ob Junior mal zum Spielen kommen darf."]
        },
        {
            t: "Ports dicht, Netz säubern, Wahrheit ertragen",
            m: 25, l: -10, a: 10, b: -5,
            r: "Du schließt alles, wirfst die Bots raus und härtest die Firewall. Juniors Server ist damit auch offline, und sein Wutschrei durchs Telefon erreicht Frequenzen, die nur Hunde vollständig würdigen können. Aber das Netz ist wieder sauber.",
            d: ["Wieder dicht", "Die Ports geschlossen, die ich {since} für den Sohn vom Chef geöffnet hatte, und eine Nacht lang Bots hinausgeworfen. Sein Server ist auch aus. Er hat ins Telefon geschrien, und im Hof fing ein Hund an."]
        }
    ]
},
{
    id: "call_junior_2b",
    title: "Das Vier-Augen-Gespräch",
    reqStory: "path_junior_eskal",
    text: "Dr. Wichtig bittet dich ins Büro und schließt die Tür. 'Mein Sohn behauptet, Sie hätten ihn geschlagen. Durch das Telefon.' Pause. 'Ich bin Vater, Müller, aber ich bin nicht verrückt. Was ist wirklich passiert?'",
    opts: [
        {
            t: "'Ihr Sohn erpresst Mitarbeiter.'",
            rep: { "Dr. Wichtig": -5 },
            m: 5, l: 0, a: -5, b: 10,
            r: "Das Wort 'erpresst' hängt schwer im Raum. Dr. Wichtig wird sehr still. 'Das ist eine ernste Anschuldigung gegen ein Kind, Müller.' Es ist auch eine wahre. Aber Wahrheit über den Erben trägt in diesem Büro keine Früchte. Du fühlst dich trotzdem großartig.",
            d: ["Ihr Sohn erpresst Mitarbeiter", "Dr. Wichtig hat die Tür zugemacht und gefragt, ob ich seinen Sohn durch das Telefon geschlagen habe. Ihr Sohn erpresst Mitarbeiter, habe ich gesagt. Er nahm das Foto vom Schreibtisch und stellte es wieder hin, einen Zentimeter weiter links."]
        },
        {
            t: "Die ungeschminkte Wahrheit erzählen",
            rep: { "Dr. Wichtig": 5 },
            m: 10, l: 0, a: 5, b: -5,
            r: "Du schilderst das Gespräch wortgetreu, inklusive Erpressungsversuch. Dr. Wichtig hört zu, nickt langsam und sagt dann etwas Erstaunliches: 'Der Junge braucht Grenzen. Nicht unbedingt von Ihnen. Aber Grenzen.' Ihr versteht euch kurz. Es ist irritierend.",
            d: ["Der Junge braucht Grenzen", "Dem Chef erzählt, was sein Sohn {since} am Telefon gesagt hat, Wort für Wort. Er hat genickt. 'Der Junge braucht Grenzen. Nicht unbedingt von Ihnen.' Dann haben wir beide auf das Foto gesehen, darauf hat Junior noch eine Zahnlücke."]
        },
        {
            t: "Sich winden und pauschal entschuldigen",
            rep: { "Dr. Wichtig": -5 },
            m: 5, l: 5, a: 5, b: 10,
            r: "Du entschuldigst dich für etwas, das du nicht getan hast. Dr. Wichtig registriert das mit dem Blick eines Mannes, der beruflich Schwäche wittert. 'Interessant. Mein Sohn übertreibt also NICHT.' Du hast gerade ein Schuldeingeständnis für ein Fantasiedelikt abgegeben.",
            d: ["Entschuldigt", "Mich bei Dr. Wichtig dafür entschuldigt, dass ich seinen Sohn durchs Telefon geschlagen habe. Ich habe ihn nicht geschlagen. 'Interessant', sagte er. Ich bin rückwärts hinausgegangen und habe dabei den Schirmständer mitgenommen."]
        }
    ]
},
{
    id: "call_junior_2c",
    title: "Negative Polarität",
    reqStory: "path_junior_matrix",
    text: "Dr. Wichtig fängt dich im Flur ab. 'Mein Sohn erzählt, unsere Firewall hätte eine NEGATIVE POLARITÄT. Warum erfahre ich sowas von einem Zwölfjährigen? Wie ernst ist es? Was kostet die Behebung?' Dein eigener Bluff steht vor dir und trägt einen Maßanzug.",
    opts: [
        {
            t: "Den Trick gegen Junior auflösen",
            rep: { "Dr. Wichtig": 3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "Du gestehst den Bluff. Dr. Wichtig schaut dich lange an - dann zuckt sein Mundwinkel. 'Sie haben meinen Sohn... verwaltet.' Er geht kopfschüttelnd, aber der Mundwinkel war da. Du hast ihn gesehen. Zeugen gibt es keine.",
            d: ["Der Mundwinkel", "Unsere Firewall habe eine negative Polarität, das weiß der Chef von seinem Sohn, und der hat es von mir. Ich habe es zugegeben. 'Sie haben meinen Sohn verwaltet.' Sein Mundwinkel ging nach oben, der linke, etwa eine Sekunde."]
        },
        {
            t: "'Bereits behoben. Keine Kosten entstanden.'",
            m: 5, l: 10, a: 0, b: 5,
            r: "Die Antwort, die Chefs am liebsten hören: erledigt und gratis. Dr. Wichtig nickt zufrieden. Allerdings gilt die Polarität damit als reales, gelöstes Problem - und wird in seiner nächsten Vorstandspräsentation als Beispiel für 'proaktive IT-Exzellenz' auftauchen. Mit deinem Namen.",
            d: ["Bereits behoben", "Dr. Wichtig fing mich im Flur ab, wegen der negativen Polarität, die ich {since} seinem Sohn erklärt hatte. Bereits behoben, habe ich gesagt, kostenlos. Er hat es sich notiert. Es kommt in eine Präsentation, mit Pfeil."]
        },
        {
            t: "Ein 'Projekt Polaritätsumkehr' aufsetzen",
            rep: { "Dr. Wichtig": 3 },
            m: 15, l: 10, a: 0, b: -5,
            r: "Du skizzierst mit ernster Miene einen Dreiphasenplan. Dr. Wichtig genehmigt Budget für Dinge, die du ohnehin kaufen wolltest: neue Switches, USV-Batterie, ordentliche Kabel. Die Polarität wird quartalsweise 'rekalibriert'. Es ist das ehrlichste unehrliche Projekt der Firmengeschichte.",
            d: ["Projekt Polaritätsumkehr", "Aus einer Ausrede für einen Zwölfjährigen ist ein Projekt geworden, drei Phasen, mit Budget. Dafür gibt es neue Switches und ordentliche Kabel. Rekalibriert wird vierteljährlich. Ich habe mir im Kalender einen Drehknopf dazugemalt."]
        }
    ]
},

{
    id: "call_boss_tunnel_2a",
    title: "Die Streichung",
    reqStory: "path_tunnel_ja",
    text: "Die Rundmail kommt zwei Stunden später: 'Auf Empfehlung der IT-Abteilung wird das IT-Budget zum Monatsende optimiert (-40%).' Auf Empfehlung. Der IT. Du hast im Tunnel 'Jawohl' zu deiner eigenen Kürzung gesagt.",
    opts: [
        {
            t: "Termin beim Chef: das Missverständnis aufklären",
            rep: { "Dr. Wichtig": -3 },
            m: 15, l: 0, a: 10, b: 5,
            r: "'Sie haben aber JAWOHL gesagt, Müller. Ich habe Zeugen. Den Tunnel.' Dr. Wichtig nimmt Rückzieher persönlich. Am Ende handelst du die Kürzung auf zwanzig Prozent herunter - offiziell 'nach konstruktivem Dialog'. Es fühlt sich an wie ein Sieg. Es ist keiner.",
            d: ["Ich habe Zeugen. Den Tunnel", "Beim Chef gewesen, weil das IT-Budget um vierzig Prozent sinkt, auf Empfehlung der IT. Ich hatte {since} im Tunnel 'Jawohl' gesagt. Jetzt sind es zwanzig, nach 'konstruktivem Dialog'. Ich habe im Flur nachgerechnet, was ein Dialog kostet."]
        },
        {
            t: "Stoisch mit dem Nichts arbeiten",
            m: 10, l: 5, a: 10, b: -5,
            r: "Kein neues Budget heißt: Egons Keller wird zur Beschaffungsabteilung, Kabel werden geflickt statt getauscht, und jede Anschaffung heißt jetzt 'Reparatur'. Es ist würdelos und funktioniert erschreckend gut. Das ist das Deprimierendste daran.",
            d: ["Alles heißt jetzt Reparatur", "Vierzig Prozent weniger Budget, und ich habe selbst 'Jawohl' dazu gesagt. Egon hat mir den Keller aufgeschlossen. Wir haben Kabel geflickt und ein Netzteil aus zweien gebaut. Es summt in einem Ton, den ich noch nicht kannte."]
        },
        {
            t: "Frau Elster nach Formfehlern suchen lassen",
            rep: { "Frau Elster": 5 },
            m: 15, l: 0, a: 5, b: 0,
            r: "Frau Elster liest die Streichungs-Mail zweimal und lächelt dünn: 'Budgetänderungen bedürfen der Schriftform nach Anlage 7. Eine Tunneldurchsage ist keine Schriftform.' Der Vorgang wird 'zur formalen Prüfung' eingefroren. Bürokratie, endlich einmal auf deiner Seite.",
            d: ["Anlage 7", "Frau Elster hat die Kürzung unseres Budgets angehalten. Eine Tunneldurchsage ist keine Schriftform, sagt Anlage 7. Sie hat dünn gelächelt und den Vorgang in eine Mappe gelegt, auf die Mappe ein Lineal und darauf ihre Hand."]
        }
    ]
},
{
    id: "call_boss_tunnel_2b",
    title: "Der nächste Tunnel",
    reqStory: "path_tunnel_klick",
    text: "Er ruft wieder an. Es rauscht wieder - der Mann findet Tunnel wie andere Leute Parkplätze. 'Müller! Endlich! Also, WIE BESPROCHEN: Sie kümmern sich um *KRRRK* ... bis Freitag! Sind wir *KCHHH* ...einig?!' Es wurde nie etwas besprochen. Es gibt kein Besprochen.",
    opts: [
        {
            t: "Raten und beherzt zustimmen",
            m: 5, l: 5, a: 15, b: 5,
            r: "'Jawohl, bis Freitag!' Du hast keine Ahnung, wozu. Bis Freitag wirst du präventiv alles erledigen, was er gemeint haben könnte: Berichte, Backups, den wackelnden Beamer im Vorstandsraum. Eine Woche Arbeit gegen einen Satz Rauschen. Der Tunnel gewinnt immer.",
            d: ["Bis Freitag", "WIE BESPROCHEN, rief der Chef aus dem nächsten Tunnel, bis Freitag, und was, war nicht zu verstehen. Jawohl, habe ich gesagt. Jetzt mache ich alles, was er gemeint haben könnte. Angefangen habe ich mit dem Beamer."]
        },
        {
            t: "'Schlechte Leitung - ich fasse per Mail zusammen'",
            m: 10, l: -5, a: 5, b: -5,
            r: "Der älteste Trick der Verwaltung: Verschriftlichung. Deine Mail ('Um sicherzugehen, dass ich Sie richtig verstanden habe...') zwingt ihn, den Auftrag selbst zu formulieren. Seine Antwort: 'Passt so.' Auf eine Mail mit drei Deutungsoffenheiten. Aber du hast es schriftlich.",
            d: ["Passt so", "Der Chef hat aus einem Tunnel etwas angeordnet. Ich habe ihm eine Mail geschrieben, ob ich ihn richtig verstanden habe, mit drei Möglichkeiten. Seine Antwort: 'Passt so.' Ich habe sie ausgedruckt und alle drei angekreuzt."]
        },
        {
            t: "Nochmal auflegen - der Tunnel war's",
            m: 2, l: 10, a: 0, b: 10,
            r: "Zweimal Funkloch am selben Tag strapaziert die Glaubwürdigkeit der Physik. Beim dritten Anruf ist der Tunnel zu Ende und die Stimme sehr klar: 'Müller. Ihr Telefon. Reparieren. SOFORT.' Dein Telefon ist in Ordnung. Das ist jetzt das Problem.",
            d: ["Ihr Telefon. Reparieren", "Zweimal habe ich beim Chef aufgelegt und es auf den Tunnel geschoben. Beim dritten Anruf war er draußen und gut zu hören. Ich soll mein Telefon reparieren. Ich habe es aufgeschraubt und wieder zugeschraubt, vor aller Augen."]
        }
    ]
},

{
    id: "call_elster_excel_2a",
    title: "Ticket #4711",
    reqStory: "path_excel_ticket",
    text: "Frau Elster hat geliefert: Ticket #4711, formvollendet. Vierzehn Anhänge, ein Fehlerprotokoll in Tabellenform, Zeugenliste, Eskalationsstufe 'hoch'. Im CC: Dr. Wichtig. Der letzte Satz: 'Um zeitnahe Bearbeitung gemäß Servicevereinbarung wird gebeten.' Es gibt keine Servicevereinbarung. Jetzt vielleicht schon.",
    opts: [
        {
            t: "Kevin als Ersthelfer hinschicken",
            rep: { "Kevin": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Kevin zieht mit dem Werkzeugkoffer los und kommt nach einer Stunde verändert zurück: ordentlich gekämmt, mit einem Stück Kuchen in Folie. 'Frau Elster ist voll nett?! Wir haben alles neu gestartet und über ihren Kater geredet.' Das Ticket ist zu. Kevin hat jetzt eine Verbündete.",
            d: ["Kevin kam gekämmt zurück", "Frau Elster hat ein Ticket geschrieben, vierzehn Anhänge und eine Zeugenliste. Ich habe Kevin geschickt. Er kam nach einer Stunde wieder, mit nassem Scheitel und Kuchen in Folie. Sie hätten über ihren Kater geredet."]
        },
        {
            t: "Das Ticket mustergültig abarbeiten",
            rep: { "Frau Elster": 3 },
            m: 20, l: -5, a: 10, b: -5,
            r: "Du beantwortest jeden Anhang, dokumentierst die Lösung und schließt formvollendet. Frau Elster antwortet mit einem Satz: 'So geht es also doch.' Es ist Tadel und Anerkennung in fünf Wörtern. Mehr Nähe lässt das Ticketsystem nicht zu.",
            d: ["So geht es also doch", "Ticket 4711 von Frau Elster beantwortet, alle vierzehn Anhänge, in ihrer Reihenfolge. 'So geht es also doch', schrieb sie zurück. Ich habe eine Weile überlegt, wo man das hinhängt."]
        },
        {
            t: "Das Ticket schließen: 'Nicht reproduzierbar'",
            rep: { "Frau Elster": -5 },
            m: 5, l: 10, a: 0, b: 10,
            r: "Der Klassiker der Ticketbestattung. Nur: Frau Elster reproduziert. Sie eröffnet #4712 mit Verweis auf #4711, Bildschirmfotos im Minutentakt und der neuen Eskalationsstufe 'kritisch'. Dr. Wichtig, weiterhin im CC, hat inzwischen eine Lesebestätigung gesendet.",
            d: ["Nicht reproduzierbar", "Frau Elsters Ticket geschlossen, 'Nicht reproduzierbar'. Dann kam das nächste. Bildschirmfotos, jede Minute eins, von 9:14 bis 9:52. Auf einem ist im Fenster ein Kater gespiegelt, als Foto auf ihrem Tisch."]
        }
    ]
},
{
    id: "call_elster_excel_2b",
    title: "Der Dankeskuchen",
    reqStory: "path_excel_retterin",
    text: "Frau Elster steht im Serverraum - mit einer Kuchenplatte. 'Marmorkuchen. Selbstgebacken. Sie haben meine Bilanzen gerettet, Herr Müller.' Sie stellt die Platte ab und bleibt dann einfach stehen, als hätte sie noch etwas zu sagen und wüsste nicht, wie.",
    opts: [
        {
            t: "Kuchen und Zeit annehmen",
            rep: { "Frau Elster": 5 },
            m: 15, l: 10, a: -10, b: 0,
            r: "Ihr esst Marmorkuchen zwischen den Racks, und Frau Elster erzählt: von Rüdiger, vom früheren Chef, davon, dass sie seit elf Jahren die Einzige ist, die die Bilanzen versteht. 'Sie sind der Erste aus der IT, der nicht seufzt, wenn ich anrufe.' Du seufzt innerlich. Aber nie wieder hörbar.",
            d: ["Marmorkuchen zwischen den Racks", "Frau Elster stand mit einer Kuchenplatte im Serverraum, weil ich {since} ihre Tabelle gefunden hatte. Wir haben im Stehen gegessen. Seit elf Jahren sei sie die Einzige, die die Bilanzen versteht. Ich habe die Krümel vom Rack gewischt, bevor der Lüfter sie bekam."]
        },
        {
            t: "Höflich abkürzen: viel zu tun",
            rep: { "Frau Elster": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Vielen Dank, Frau Elster, ich muss leider...' Sie nickt sofort, zu schnell, nimmt die Platte und lässt dir ein einzelnes Stück auf einem Zettel da. Der Zettel ist eine Serviette mit aufgedrucktem Kater. Der Kuchen schmeckt hervorragend. Das macht es nicht besser.",
            d: ["Die Serviette mit dem Kater", "Frau Elster hat mir einen Marmorkuchen gebacken, und ich hatte viel zu tun. Sie nickte sehr schnell und ging. Ein Stück hat sie dagelassen, auf einer Serviette mit einem Kater. Ich habe drum herum gegessen."]
        },
        {
            t: "Nach einem Foto von Rüdiger fragen",
            rep: { "Frau Elster": 5 },
            m: 10, l: 5, a: -5, b: 0,
            r: "Ihr Gesicht leuchtet auf wie ein frisch gepatchter Server. Es folgen: 34 Fotos, zwei Videos ('Da war er noch klein!') und die Information, dass Rüdiger Diabetiker ist, aber tapfer. Zehn Minuten deines Lebens, ein Verbündeter fürs Leben. In der Buchhaltung.",
            d: ["Vierunddreißig Fotos", "Frau Elster gefragt, ob sie ein Foto von Rüdiger hat. Sie hat vierunddreißig und zwei Videos. Er ist zuckerkrank, aber tapfer. Auf dem vorletzten liegt er in einem Aktenordner, Buchstabe R."]
        }
    ]
},

{
    id: "call_phish_2a",
    title: "Der Rückruf der Rache",
    reqStory: "path_phish_troll",
    text: "Sie haben nicht vergessen. 'Herr Müller' - sie kennen jetzt deinen Namen - 'Ihr Computer hat JETZT WIRKLICH Virus. Sehr schlimm.' Seit dem Vormittag klingeln reihum die Durchwahlen der Firma. Die Anruferin klingt persönlich gekränkt. 45 Minuten Any-Key-Taste hinterlassen Spuren.",
    opts: [
        {
            t: "Firmenweite Warnung plus Nummernsperre",
            m: 15, l: -5, a: 5, b: -5,
            r: "Rundmail mit Beispielsätzen der Masche, Sperrliste in der Telefonanlage, kurze Ansage an die üblichen Verdächtigen ('Chantal: NIEMANDEM Fernzugriff geben. Niemandem.'). Die Anrufwelle läuft ins Leere. Unspektakulär, wirksam, erwachsen. Fast schade.",
            d: ["Die Rundmail", "Die Dame vom falschen Microsoft hat das ganze Haus angerufen, weil ich sie {since} eine Dreiviertelstunde nach der Any-Key-Taste gefragt habe. Ich habe eine Warnung geschrieben. Chantal bekam sie noch einmal mündlich, mit Handbewegungen."]
        },
        {
            t: "Gabi briefen und übernehmen lassen",
            rep: { "Gabi": 5 },
            m: 10, l: 5, a: -10, b: 0,
            r: "Gabi hört sich die Masche an und lächelt das Lächeln einer Frau, die dreißig Jahre Empfang hinter sich hat. Ab sofort landen alle 'Microsoft'-Anrufe bei ihr. Ihr Rekord am Ende der Woche: 73 Minuten, inklusive erfundener Modemgeräusche mit dem Mund. Die Anrufe hören danach für immer auf.",
            d: ["Dreiundsiebzig Minuten", "Alle Anrufe vom falschen Microsoft landen jetzt bei Gabi. Dreiundsiebzig Minuten ist ihr Rekord, mit Modemgeräuschen, die sie selbst macht. Ich stand daneben. Sie hielt den Hörer weg, damit ich lachen konnte."]
        },
        {
            t: "Ignorieren, wird sich schon totlaufen",
            m: 2, l: 10, a: 0, b: 5,
            r: "Wird es vermutlich. Irgendwann. Bis dahin klingeln die Durchwahlen weiter, und irgendwo in diesem Gebäude sitzt garantiert jemand, der 'nur mal kurz helfen lassen' wollte. Du kennst dieses Gebäude. Du kennst diesen Jemand noch nicht. Aber ihr werdet euch treffen.",
            d: ["Es klingelt reihum", "Das falsche Microsoft ruft jetzt der Reihe nach alle Durchwahlen an, und ich habe es klingeln lassen. Man hört es wandern, von Tür zu Tür. Vor der Buchhaltung hörte es auf. Es hat jemand abgenommen."]
        }
    ]
},
{
    id: "call_phish_2b",
    title: "Der Schadensfall",
    reqStory: "path_phish_karte",
    text: "Die Firmenkarte ist leergeräumt, die Bank hat den Fall, und in deinem Kalender steht ein Termin, der nur 'Klärung' heißt. Teilnehmer: Dr. Wichtig, Frau Elster, du. Es gibt Meetings, aus denen kommt man kleiner heraus, als man hineingegangen ist.",
    opts: [
        {
            t: "Volle Offenlegung plus Strafanzeige",
            m: 25, l: -5, a: 15, b: -10,
            r: "Du legst alles auf den Tisch: Hergang, Zeitpunkte, eigene Schuld, erstattete Anzeige, eingeleitete Kartensperrung. Es ist das unangenehmste Meeting deines Jahres - und das einzige Vorgehen, das dich am Ende glaubwürdig zurücklässt. Dr. Wichtig sagt nur: 'Wenigstens vertuschen Sie nicht.' Das muss reichen.",
            d: ["Termin: Klärung", "Beim Chef alles erzählt, wie ich {since} am Telefon die Firmenkarte vorgelesen habe. Datum, Uhrzeit, Anzeige. Frau Elster saß dabei und hakte ab. 'Wenigstens vertuschen Sie nicht', sagte er. Der Stuhl war niedriger als sonst."]
        },
        {
            t: "Von einer 'unklaren Abbuchung' sprechen",
            m: 10, l: 10, a: 5, b: 15,
            r: "Du sprichst von 'ungeklärten Buchungsvorgängen' und hoffst auf Nebel. Aber am Tisch sitzt Frau Elster, und Frau Elster hat die Abbuchungen längst minutengenau mit deiner Anrufliste abgeglichen. Sie sagt nichts. Sie legt nur einen Ausdruck auf den Tisch. Der Nebel lichtet sich sehr schnell.",
            d: ["Ein Ausdruck auf dem Tisch", "Ungeklärte Buchungsvorgänge, habe ich im Termin gesagt, wegen der leeren Firmenkarte. Frau Elster hat nichts gesagt. Sie hat meine Anrufliste neben den Kontoauszug gelegt und beide Blätter so lange geschoben, bis die Zeilen auf einer Höhe waren."]
        },
        {
            t: "Frau Elster vorab um Hilfe bitten",
            rep: { "Frau Elster": 5 },
            m: 15, l: 0, a: 5, b: -5,
            r: "Frau Elster hört sich das Desaster an, seufzt einmal tief - und greift zum Hörer. Sie kennt bei der Bank eine Frau Krämer, persönlich, seit 2009. Acht Minuten später ist die Rückbuchung eingeleitet. 'Beim nächsten Mal', sagt sie beim Auflegen, 'rufen Sie ERST mich an.' Jawohl.",
            d: ["Frau Krämer", "Frau Elster hat bei der Bank angerufen, wegen der Firmenkarte, die ich am Telefon vorgelesen hatte. Dort sitzt eine Frau Krämer. Acht Minuten, dann war das Geld unterwegs zurück. Beim nächsten Mal rufe ich zuerst sie an. Es war keine Bitte."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): calls where a sense of duty is the most
   expensive reflex.
   ============================================================ */

{
    id: "call_falle_umfrage",
    title: "Die Mitarbeiterbefragung",
    text: "'Guten Tag, hier ist das Institut für Arbeitsklima im Auftrag Ihrer Konzernzentrale. Die Befragung dauert nur drei Minuten und ist selbstverständlich anonym.' Das Wort 'selbstverständlich' trägt dabei eine Betonung, die man nur als Warnung bezeichnen kann.",
    opts: [
        {
            t: "Ehrlich und ausführlich antworten",
            m: 10, l: 0, a: 5, b: 35,
            next: "path_umfrage_ehrlich",
            r: "Du sprichst offen über Budget, Personaldecke und die Kaffeemaschine. Drei Wochen später zitiert Dr. Wichtig in der Abteilungsrunde wörtlich aus 'einer anonymen Rückmeldung aus der IT'. Die IT besteht aus dir. Anonymität ist bei einer Stichprobengröße von eins ein mathematisch anspruchsvolles Konzept.",
            d: ["Selbstverständlich anonym", "Das Institut für Arbeitsklima hat mich befragt, drei Minuten, selbstverständlich anonym. Ich habe über das Budget geredet und über die Kaffeemaschine. In der IT bin ich der Einzige. Es fiel mir ein, als ich 'die Kollegen und ich' sagte."]
        },
        {
            t: "Höflich abwimmeln: keine Zeit",
            m: 2, l: 5, a: 5, b: 10,
            r: "Drei Minuten waren dir zu viel - dem Bericht ist das eine eigene Kategorie wert: 'Teilnahmeverweigerung: IT (100%)'. Die Zentrale interpretiert Schweigen erfahrungsgemäß nicht als Zeitmangel, sondern als Zustand. Es wird ein Folgegespräch 'zur Aktivierung' angeboten werden. Verpflichtend.",
            d: ["Teilnahmeverweigerung", "Eine anonyme Befragung abgewimmelt, drei Minuten hatte ich nicht. Ob ich meine Ablehnung begründen möchte. Auch dafür nicht. Ich hörte, wie sie etwas ankreuzte, und dann noch etwas."]
        },
        {
            t: "Überall Bestnoten vergeben, schnell fertig",
            m: 5, l: 10, a: 10, b: 0,
            r: "Fünf Sterne auf alles, keine Rückfragen, aufgelegt. Der Bericht attestiert der IT daraufhin 'herausragende Zufriedenheit trotz schlanker Ausstattung' - womit amtlich bewiesen ist, dass die schlanke Ausstattung reicht. Dein nächster Budgetantrag wird mit deiner eigenen Bestnote abgelehnt werden.",
            d: ["Fünf Sterne", "Bei der Mitarbeiterbefragung überall die Bestnote gegeben, dann ging es schneller. Ausstattung fünf, Personal fünf, Kaffee fünf. Beim Auflegen fiel hinter mir ein Lüfter aus."]
        }
    ]
},
{
    id: "call_falle_vorstand",
    title: "Verpasster Anruf",
    text: "Das Display zeigt: 1 verpasster Anruf, Vorstandssekretariat, vor sechs Minuten. Keine Nachricht, keine Mail, nur die nackte Nummer. Sechs Minuten. In Vorstandszeit sind das entweder drei Sekunden oder eine Ewigkeit, und du weißt nicht, welches von beidem.",
    opts: [
        {
            t: "Erst Gabi anrufen: Worum geht es?",
            m: 5, l: 5, a: 0, b: 5,
            r: "Gabi weiß es natürlich: 'Beamer für Raum 1, der flackert. Und sag nicht, dass du es von mir hast.' Der Rückruf verläuft dann souverän - aber die fünf Minuten Aufklärungsarbeit über zwei Ecken für einen Beamer sind auch eine Aussage über dieses Haus. Und über dich. Und über Beamer.",
            d: ["Raum 1 flackert", "Ein verpasster Anruf vom Vorstand, und ich habe zuerst Gabi gefragt. Es war ein Beamer. 'Und sag nicht, dass du es von mir hast.' Beim Rückruf habe ich mich sehr gewundert, dass er flackert."]
        },
        {
            t: "Pflichtbewusst sofort zurückrufen",
            m: 5, l: 0, a: 10, b: 30,
            r: "Du rufst zurück - mitten in die laufende Vorstandssitzung, in der das Sekretariatstelefon auf Lautsprecher liegt, weil gleich eine Konferenzschaltung ansteht. Acht Führungskräfte hören dein 'Ja hallo, hier Müller, Sie hatten versucht...?'. Es ging um einen Beamer. Es klang, als gingest du unter.",
            d: ["Acht Leute auf Lautsprecher", "Den Vorstand zurückgerufen, mitten in die Sitzung, auf Lautsprecher. 'Ja hallo, hier Müller, Sie hatten versucht?' Acht Leute haben zugehört. Es ging um einen Beamer. Man hörte jemanden den Stuhl zurechtrücken."]
        },
        {
            t: "Abwarten, bis die sich wieder melden",
            m: 5, l: 5, a: 10, b: 0,
            r: "Strategische Geduld - nur arbeitet dein Kopf nicht mit: Zwei Stunden lang komponierst du innerlich Szenarien von Kündigung bis Beförderung. Als das Sekretariat zwei Stunden später erneut anruft, geht es um einen Beamer. Der Puls der zwei Stunden steht in keiner Statistik. Er war trotzdem da.",
            d: ["Zwei Stunden", "Der Vorstand hatte mich angerufen, und ich habe abgewartet. In der ersten Stunde war ich entlassen, in der zweiten befördert. Dann klingelte es. Ob ich mir einmal den Beamer ansehen könne."]
        }
    ]
},

	{
		id: "call_kamera_schwarz",
		title: "Frau Brandt (Vertriebsinnendienst)",
		text: "'Herr Müller, ich bin seit zehn Minuten in der Videokonferenz und alle sehen nur ein schwarzes Bild. Der Kunde ist auch dabei. Können Sie das von da aus reparieren?'\n\nIm Hintergrund sagt jemand sehr deutlich: 'Wir sehen Sie immer noch nicht.'",
		opts: [
			{
				t: "Fragen, ob etwas auf der Linse klebt",
				m: 5, l: 0, a: 0, b: 0,
				r: "Kurze Pause. 'Da ist so ein kleiner Schieber... oh.' Sie hat die Kameraabdeckung zugeschoben, die ihr die IT vor zwei Jahren aus Datenschutzgründen selbst montiert hat. Fünf Minuten, ein Problem, kein Schaden.",
				d: ["Ein kleiner Schieber", "Frau Brandt saß in einer Videokonferenz, und alle sahen Schwarz. Ob etwas auf der Linse klebt, habe ich gefragt. 'Da ist so ein kleiner Schieber.' Den habe ich ihr vor zwei Jahren selbst montiert, wegen Datenschutz."]
			},
			{
				t: "'Videotechnik ist Sache des Herstellers.'",
				m: 2, l: 15, a: -5, b: 15,
				r: "Du schiebst es weiter und legst auf. Zwei Minuten gespart. Frau Brandt schreibt eine Mail an ihren Abteilungsleiter, der sie an deinen weiterleitet, mit dem Wort 'bedauerlich' darin.",
				d: ["Sache des Herstellers", "Frau Brandts Kamera zeigte ein schwarzes Bild, mitten beim Kunden, und ich habe sie an den Hersteller verwiesen. Danach lief eine Mail durchs Haus, von einem Chef zum nächsten. Bei mir kam sie mit dem Wort 'bedauerlich' an."]
			},
			{
				t: "Schritt für Schritt durch die Einstellungen führen",
				m: 15, l: -5, a: 10, b: 0,
				r: "Ihr fehlt jedes Vokabular für das, was sie sieht. 'Das blaue Ding? Nein, das andere blaue Ding.' Nach einer Viertelstunde läuft die Kamera, das Meeting ist vorbei und der Kunde hat aufgelegt.",
				d: ["Das andere blaue Ding", "Frau Brandt eine Viertelstunde durch die Kameraeinstellungen geführt. 'Das blaue Ding?' Das andere. Am Ende hatte sie ein Bild. Sie winkte, und der Kunde war weg."]
			},
			{
				t: "Selbst ins Meeting einwählen und übernehmen",
				m: 20, l: -10, a: 5, b: -5,
				next: "path_brandt_screenshare",
				r: "Du wählst dich ein und bittest sie, ihren Bildschirm zu teilen. Sie teilt ihn. Sie teilt den ganzen Bildschirm. Der Kunde sieht jetzt ihre Mails, ihren Kalender und einen Ordner mit dem Namen 'Bewerbung final'.",
				d: ["Bewerbung final", "Mich in Frau Brandts Videokonferenz eingewählt und sie gebeten, den Bildschirm zu teilen. Sie teilte alles. Ihre Mails, den Kalender und einen Ordner namens 'Bewerbung final'. Der Kunde hat gefragt, ob er kurz etwas notieren dürfe."],
				rep: { "Markus": 5 }
			}
		]
	},
	{
		id: "call_brandt_screenshare",
		reqStory: "path_brandt_screenshare",
		title: "Frau Brandt (noch einmal)",
		text: "'Herr Müller, wegen der Videokonferenz. Der Kunde hat den Ordner gesehen. Mein Chef hat den Kunden angerufen. Jetzt weiß mein Chef von dem Ordner.'\n\nSie klingt sehr ruhig. Das ist selten ein gutes Zeichen.",
		opts: [
			{
				t: "'Ich habe nichts gesehen.'",
				m: 5, l: 0, a: 0, b: 0,
				rep: { "Markus": 5 },
				r: "Mehr sagst du nicht. Sie bedankt sich und legt auf. Zwei Wochen später steht ein Schokoriegel auf deiner Tastatur, ohne Zettel.",
				d: ["Nichts gesehen", "Frau Brandts Chef weiß jetzt von dem Ordner, den {since} alle auf dem Bildschirm hatten. Ich habe nichts gesehen, habe ich gesagt. Man hörte sie ausatmen. Ihre Kamera hat sie seitdem wieder zugeschoben, mit Klebeband darüber."]
			},
			{
				t: "Nachfragen, was in dem Ordner war",
				m: 10, l: 5, a: 10, b: 5,
				r: "Sie legt kommentarlos auf. Der Ordner heißt weiterhin 'Bewerbung final', und wohin sie sich beworben hat, bleibt ihr Geheimnis. Vermutlich irgendwohin, wo es funktionierende Kameras gibt.",
				d: ["Was war darin?", "Frau Brandt gefragt, was in dem Ordner 'Bewerbung final' ist. Sie hat aufgelegt. Es ging mich auch nichts an. Ich habe danach meine eigenen Ordner durchgesehen und zwei umbenannt."]
			},
			{
				t: "Anbieten, die Freigabe technisch zu erklären",
				m: 10, l: -5, a: 5, b: -5,
				r: "Du schreibst ihrem Chef, dass beim Teilen des gesamten Bildschirms sämtliche geöffneten Fenster übertragen werden und das ein bekanntes Bedienrisiko sei. Es ist sogar wahr. Ob es hilft, erfährst du nicht.",
				d: ["Ein bekanntes Bedienrisiko", "Frau Brandts Chef geschrieben, dass beim Teilen des Bildschirms alle Fenster übertragen werden. Ein bekanntes Bedienrisiko. Er hat gefragt, wie man nachsieht, was andere geteilt haben. Ich habe die Mail sehr lange nicht beantwortet."]
			}
		]
	},
	{
		id: "call_zeiterfassung",
		title: "Herr Kunz (Lager)",
		text: "'Du, ich hab gestern vergessen auszustempeln. Steht jetzt 23:40 drin. Kannst du das eben ändern? Du kommst doch überall rein.'\n\nEr sagt das im selben Ton, in dem man jemanden bittet, ein Fenster zu schließen.",
		opts: [
			{
				t: "'Das macht die Personalabteilung, nicht ich.'",
				m: 5, l: 0, a: 5, b: 0,
				r: "Du verweist ihn an das Korrekturformular. Er findet das übertrieben bürokratisch und sagt das auch. Danach legt er auf und füllt es aus.",
				d: ["Das Korrekturformular", "Herr Kunz vom Lager hat vergessen auszustempeln, und ich soll das eben ändern. Dafür gibt es ein Formular. Er fand das bürokratisch, laut. Beim Ausfüllen rief er noch zweimal an, was bei 'Grund' hinkommt."]
			},
			{
				t: "Den Eintrag eben korrigieren",
				m: 10, l: -5, a: -5, b: 5,
				next: "path_zeit_manipuliert",
				r: "Zwei Klicks, Feierabendzeit auf 16:12 gesetzt, fertig. Er ist begeistert und kündigt an, das bei Gelegenheit wieder zu brauchen. Die Datenbank schreibt jede Änderung mit, aber das erwähnst du nicht.",
				d: ["16:12", "Die Zeit von Herrn Kunz auf 16:12 gestellt, zwei Klicks. Im System steht, wer es war. Er will jetzt öfter kommen, sagte er. Ich habe das Fenster geschlossen, dann noch einmal geöffnet und nachgesehen, ob mein Name wirklich dasteht."]
			},
			{
				t: "Anbieten, ihm das Formular zu zeigen",
				m: 20, l: -10, a: 0, b: -5,
				r: "Du gehst runter ins Lager und füllst es gemeinsam mit ihm aus. Es dauert länger als jede Korrektur, ist aber der einzige Weg, bei dem hinterher niemand etwas erklären muss.",
				d: ["Zusammen im Lager", "Mit Herrn Kunz das Korrekturformular ausgefüllt, unten im Lager, auf einem Paket. Bei 'Grund' haben wir lange überlegt. Es steht jetzt 'Kopf woanders' da. Das Paket war an mich adressiert, es lag dort seit März."]
			},
			{
				t: "'Kein Problem, kostet aber einen Kaffee.'",
				m: 10, l: 0, a: -10, b: 10,
				next: "path_zeit_manipuliert",
				loot: "donut",
				r: "Du änderst den Eintrag, er bringt dir zwanzig Minuten später einen Kaffee und einen Donut aus der Kantine vorbei. Der Donut ist von gestern. Der Eintrag jetzt auch.",
				d: ["Kostet einen Kaffee", "Für einen Kaffee habe ich Herrn Kunz' Stempelzeit geändert. Er brachte auch einen Donut mit, von gestern. Ich habe hineingebissen und dabei auf das Protokoll gesehen. Da stand mein Konto, mit Uhrzeit."]
			}
		]
	},
	{
		id: "call_zeit_revision",
		reqStory: "path_zeit_manipuliert",
		char: "Frau Elster",
		title: "Frau Elster (Buchhaltung)",
		text: "'Herr Müller. In der Zeiterfassung wurde ein Eintrag nachträglich geändert. Von einem Konto mit vollen Rechten. Es gibt genau ein solches Konto.'\n\nMan hört sie Papier umblättern. Sie hat den Vorgang ausgedruckt.",
		opts: [
			{
				t: "Fragen, warum sie die Protokolle liest",
				m: 5, l: 0, a: 15, b: 10,
				rep: { "Frau Elster": -5 },
				r: "'Weil sie da sind, Herr Müller.' Sie sagt es, als hätte sie die Frage seit Jahren erwartet und die Antwort auswendig gelernt.",
				d: ["Weil sie da sind", "Frau Elster hat gemerkt, dass eine Stempelzeit geändert wurde, von mir. Warum sie die Protokolle liest, habe ich gefragt. 'Weil sie da sind, Herr Müller.' Sie hat umgeblättert, und es kam noch eine Seite."]
			},
			{
				t: "Zugeben und den Vorgang aufnehmen",
				m: 15, l: -5, a: 5, b: 5,
				rep: { "Frau Elster": 5 },
				r: "Du erklärst, was passiert ist, und trägst es selbst ins Protokoll ein. Sie nickt hörbar. 'Dokumentiert ist es kein Fehler mehr, sondern ein Vorgang.' So funktioniert das hier offenbar.",
				d: ["Ein Vorgang", "Bei Frau Elster zugegeben, dass ich {since} die Zeit von Herrn Kunz geändert habe. Wir haben es zusammen eingetragen. Jetzt sei es kein Fehler mehr, sondern ein Vorgang. Sie hat mir die Nummer gegeben, ich solle sie mir merken."]
			},
			{
				t: "Auf einen Systemfehler schieben",
				m: 10, l: 10, a: 0, b: 20,
				rep: { "Frau Elster": -10 },
				r: "Du erfindest eine Synchronisationsstörung. Sie schweigt drei Sekunden zu lang und bedankt sich dann ausgesprochen freundlich. Der Ausdruck wandert in einen Ordner, den es offiziell nicht gibt.",
				d: ["Synchronisationsstörung", "Frau Elster erzählt, die geänderte Stempelzeit sei eine Synchronisationsstörung. Sie schwieg drei Sekunden. Dann hat sie sich sehr freundlich bedankt. Ich habe gehört, wie ein Ordner aufging, ein großer."]
			}
		]
	},
	{
		id: "call_headset_echo",
		title: "Herr Doblinger (Einkauf)",
		startNode: "root",
		nodes: {
			root: {
				text: "'Alle sagen, es hallt. Ich höre mich selbst. Ich höre mich SELBST, Herr Müller.'\n\nEr hört sich tatsächlich selbst. Man hört ihn auch. Zweimal.",
				opts: [
					{ t: "Fragen, ob noch ein Gerät im Meeting ist", next: "geraet" },
					{ t: "Neues Headset in Aussicht stellen", next: "headset" },
					{ t: "Kopfhörer aufsetzen und ruhig bleiben", req: "headphones", next: "ruhig" }
				]
			},
			geraet: {
				text: "'Nur mein Rechner. Und mein Handy. Aber das ist ja nur, damit ich mitbekomme, was gesagt wird, falls der Rechner ausfällt.'\n\nDas Handy ist im selben Meeting. Auf Lautsprecher. Neben dem Mikrofon.",
				opts: [
					{ t: "Ihn bitten, das Handy zu verlassen", next: "res_handy" },
					{ t: "Nichts sagen und zuhören", next: "res_zuhoeren" }
				]
			},
			headset: {
				text: "'Endlich! Können Sie eins mit Kabel bestellen? Diese Funkdinger stören ja bekanntlich das WLAN.'\n\nEr arbeitet im Einkauf. Er könnte es selbst bestellen. Er weiß das.",
				opts: [
					{ t: "Bestellung zusagen und Ticket anlegen", next: "res_bestellung" },
					{ t: "Ihn an den Einkauf verweisen", next: "res_einkauf" }
				]
			},
			ruhig: {
				text: "Du setzt die Kopfhörer auf, drehst das Rückkopplungsecho weg und hörst ihm zu, ohne dass dir dabei die Zähne wehtun. Nach zwanzig Sekunden sagt er von selbst: 'Moment, mein Handy ist auch drin.'",
				opts: [
					{ t: "Schweigend warten", next: "res_ruhig" }
				]
			}
		},
		results: {
			res_handy: { txt: "Er verlässt das Meeting am Handy, das Echo ist weg, und er erklärt der Runde, du hättest 'am Server was umgestellt'. Widersprechen bringt an dieser Stelle nichts mehr.", d: ["Das zweite Gerät", "Herr Doblinger hörte sich selbst, zweimal. Er saß mit dem Rechner und mit dem Handy im selben Meeting, eins neben dem anderen. Danach hat er der Runde erzählt, ich hätte am Server etwas umgestellt. Jemand hat sich dafür bei mir bedankt."], m: 10, l: -5, a: 5, b: -5 },
			res_zuhoeren: { txt: "Du bleibst stumm. Er redet elf Minuten mit seinem eigenen Echo und kommt zu dem Schluss, dass die Leitung überlastet ist. Du hast in der Zeit nichts getan und dich sehr dabei entspannt.", d: ["Elf Minuten Echo", "Herr Doblinger hat elf Minuten mit seinem eigenen Echo gesprochen, und ich habe zugehört. Sein Handy war mit im Meeting, das hatte er mir gerade gesagt. Er hat sich einmal selbst unterbrochen und sich dann entschuldigt."], m: 15, l: 15, a: -15, b: 5 },
			res_bestellung: { txt: "Du legst ein Ticket an, das im Einkauf landet, also bei ihm. Er wird es in zwei Wochen ablehnen, weil kein Budget da ist, und dich anrufen, um sich darüber zu beschweren.", d: ["Ein Headset mit Kabel", "Für Herrn Doblinger aus dem Einkauf ein Headset beantragt, mit Kabel. Der Antrag geht an den Einkauf. Er wird ihn prüfen. Ich habe unter 'Dringlichkeit' lange überlegt und dann 'hallt' geschrieben."], m: 10, l: 0, a: 5, b: 0 },
			res_einkauf: { txt: "'Ich soll mir das selbst bestellen?' Er sagt es, als hättest du ihn gebeten, den Kopierer zu reparieren. Aber er tut es, und es kommt sogar an.", d: ["Bestellen Sie es doch selbst", "Herr Doblinger wollte ein neues Headset, und ich habe ihn an den Einkauf verwiesen. Er ist der Einkauf. 'Ich soll mir das selbst bestellen?' Es kam nach drei Tagen, mit Lieferschein, unterschrieben von ihm, an ihn."], m: 5, l: 0, a: 10, b: 5 },
			res_ruhig: { txt: "Er löst sein Problem selbst, während du schweigst. Er bedankt sich überschwänglich für deine Hilfe. Du hast keine geleistet, und das ist heute das beste Ergebnis.", d: ["Moment, mein Handy", "Die Kopfhörer aufgesetzt und geschwiegen, während Herr Doblinger sein Echo beschrieb. Nach zwanzig Sekunden fand er selbst heraus, dass sein Handy mit im Meeting ist. Er hat mir überschwänglich gedankt. Ich habe 'gern' gesagt, mehr war es wirklich nicht."], m: 5, l: 5, a: -5, b: 0 }
		}
	},
	{
		id: "call_lizenz_admin",
		title: "Frau Özdemir (Projektbüro)",
		text: "'Ich brauche dieses Konvertierungsprogramm, aber der Rechner sagt, ich hätte keine Rechte. Können Sie mir schnell Ihr Passwort sagen? Dann mache ich das selbst und Sie haben Ruhe.'\n\nSie meint es freundlich. Besser wird es dadurch nicht.",
		opts: [
			{
				t: "'Installieren Sie einfach, was Sie finden.'",
				m: 2, l: 20, a: -5, b: 20,
				r: "Du legst auf. Sie findet etwas. Es funktioniert sogar, in gewisser Weise, und blendet dabei nur alle zwanzig Minuten Werbung für einen Datenrettungsdienst ein. Den Anruf deswegen bekommst du nächste Woche.",
				d: ["Was Sie finden", "Frau Özdemir brauchte ein Konvertierungsprogramm, und ich habe gesagt, sie soll installieren, was sie findet. Sie fand etwas. Durch die Wand hört man jetzt alle zwanzig Minuten eine Werbung für Datenrettung."]
			},
			{
				t: "Programm prüfen und selbst installieren",
				req: "admin_pw",
				m: 20, l: -10, a: 5, b: -10,
				r: "Du schaust dir an, was sie da gefunden hat: eine Freeware mit vier Werbebannern und einem Installationsassistenten, der ungefragt die Startseite ändert. Du installierst stattdessen das Programm, das die Firma längst lizenziert hat, und zeigst ihr, wo es liegt.",
				d: ["Längst lizenziert", "Frau Özdemir wollte eine Freeware mit vier Werbebannern installieren. Ich habe ihr das Programm gezeigt, das wir seit Jahren bezahlen. Es liegt im Startmenü, unter N. Sie fragte, wofür das N steht. Für 'Nicht löschen'."]
			},
			{
				t: "Das Passwort durchgeben, sie ist ja vertrauenswürdig",
				rem: "admin_pw",
				next: "path_pw_verraten",
				m: 5, l: 5, a: -5, b: 25,
				r: "Du sagst es ihr. Sie wiederholt es laut, buchstabiert es zur Sicherheit noch einmal und schreibt es auf einen Zettel. Der Zettel klebt ab morgen an ihrem Monitor. Ein Passwort, das im Großraumbüro hängt, ist keins mehr — du wirst es ändern müssen.",
				d: ["Laut buchstabiert", "Frau Özdemir mein Passwort gesagt, damit sie etwas installieren kann. Sie hat es wiederholt, laut, und dann buchstabiert. Im Großraumbüro war es so ruhig, dass jemand 'Moment, noch mal das dritte' sagte."]
			},
			{
				t: "Ablehnen und ein Ticket für die Freigabe anlegen",
				m: 10, l: 0, a: 5, b: 0,
				r: "Du erklärst, dass du kein Passwort herausgibst, und legst eine Anfrage für die Softwarefreigabe an. Sie findet das umständlich. Sie hat recht. Trotzdem bleibt es dabei.",
				d: ["Umständlich", "Frau Özdemir wollte mein Passwort, nur kurz. Ich habe ihr stattdessen ein Ticket für die Freigabe angelegt. Das sei umständlich, sagte sie. Ich habe es dann selbst freigegeben, es lag ja bei mir."]
			}
		]
	},

	{
		id: "call_ceo_sonnenwind",
		reqStory: "path_ceo_sonnenwind",
		char: "Dr. Wichtig",
		title: "CEO Dr. Wichtig",
		text: "'Müller, ich habe der Fachpresse von unserem Sonnenwind-Problem berichtet. Die fanden das hochspannend. Ich brauche bis Freitag ein Konzept, wie wir unsere Infrastruktur gegen Sonnenwinde härten.'\n\nEr hat es nicht vergessen. Er hat es ausgebaut.",
		opts: [
			{
				t: "Ein Konzept schreiben, das nichts kostet",
				m: 25, l: -10, a: 5, b: -10,
				rep: { "Dr. Wichtig": 5 },
				r: "Du verfasst zwei Seiten über Erdung, Überspannungsschutz und redundante Netzteile — alles Dinge, die es längst gibt. Er liest es nicht, leitet es aber weiter. Der Aufsichtsrat findet den Ansatz vorausschauend.",
				d: ["Zwei Seiten gegen die Sonne", "Ein Konzept gegen Sonnenwinde geschrieben, zwei Seiten, es besteht aus Dingen, die wir schon haben. Der Aufsichtsrat findet es vorausschauend. Ich habe im Anhang eine Steckdosenleiste abgebildet, mit Beschriftung."]
			},
			{
				t: "Zugeben, dass es keine Sonnenwinde waren",
				m: 10, l: 0, a: 10, b: 20,
				rep: { "Dr. Wichtig": -10 },
				r: "Du erklärst, dass sein iPad damals schlicht leer war. Er hört sich das an und sagt dann: 'Und warum haben Sie mich das der Presse erzählen lassen?' Darauf gibt es keine gute Antwort.",
				d: ["Es war der Akku", "Dr. Wichtig hat der Fachpresse von den Sonnenwinden erzählt, die ich {since} am Telefon erfunden habe. Es war Ihr Akku, habe ich gesagt. Warum ich ihn das habe erzählen lassen, fragte er. Auf seinem Tisch lag die Zeitschrift schon, aufgeschlagen."]
			},
			{
				t: "Kevin das Konzept schreiben lassen",
				m: 5, l: 15, a: -5, b: 10,
				rep: { "Kevin": 5 },
				r: "Kevin ist begeistert und liefert elf Seiten, davon sieben über Sonnenstürme im Allgemeinen und eine über einen Film, den er dazu gesehen hat. Der CEO druckt es und legt es in den Empfangsbereich.",
				d: ["Elf Seiten von Kevin", "Kevin hat das Konzept gegen Sonnenwinde geschrieben, elf Seiten, eine davon über einen Film. Der Chef hat es drucken und binden lassen. Es liegt am Empfang neben den Bonbons, und Gabi sagt, es wird mitgenommen."]
			}
		]
	},
	{
		id: "call_markus_papier",
		reqStory: "path_markus_papier",
		char: "Markus",
		title: "Vertriebsleiter Markus",
		text: "'Ihre PDF-Nummer hat mich zweiundvierzig Euro gekostet. Ich bin in den Copyshop gegenüber gefahren und habe das Angebot dort ausgedruckt. Mitsamt der internen Kalkulation auf Seite vier.'\n\nEr sagt das nicht als Beschwerde. Er sagt es als Rechnung.",
		opts: [
			{
				t: "Fragen, ob die Datei dort noch liegt",
				m: 15, l: -5, a: 10, b: -10,
				rep: { "Markus": 5 },
				r: "Sie liegt dort noch. Du rufst an, der Ladeninhaber löscht den Auftrag und findet die Aufregung übertrieben. Markus erwähnt den Vorfall nie wieder, was in seiner Sprache Dankbarkeit ist.",
				d: ["Der Copyshop gegenüber", "Markus hat sein Angebot im Copyshop gedruckt, mitsamt unserer Kalkulation. Ich habe dort angerufen und den Auftrag löschen lassen. Der Mann im Laden fand die Aufregung übertrieben. Unsere Marge sei ja nicht besonders, sagte er."]
			},
			{
				t: "Ihm zeigen, wie man beidseitig druckt",
				m: 20, l: -10, a: 15, b: -5,
				r: "Du gehst hoch und richtest ihm den Drucker ein. Er nennt dich dabei zweimal 'Kollege' und einmal 'jung', und du bist elf Jahre älter als er.",
				d: ["Beidseitig", "Markus gezeigt, wie sein Drucker beidseitig druckt, damit er nicht mehr in den Copyshop fährt. Er nannte mich 'junger Kollege'. Ich bin elf Jahre älter. Ich habe es ihm nicht gesagt, ich habe mich gefreut."]
			},
			{
				t: "Die zweiundvierzig Euro nicht kommentieren",
				m: 5, l: 5, a: 0, b: 5,
				r: "Du sagst nichts. Er reicht die Rechnung als Spesen ein, mit dem Vermerk 'IT nicht verfügbar'. Frau Elster wird das lesen. Frau Elster liest alles.",
				d: ["Zweiundvierzig Euro", "Zweiundvierzig Euro hat Markus im Copyshop gelassen, weil ich ihm ein PDF geschickt hatte. Ich habe nichts dazu gesagt. Auf der Spesenabrechnung steht 'IT nicht verfügbar'. Ich saß die ganze Zeit hier, ich habe sogar gelüftet."]
			},
			{
				t: "'Warum drucken Sie interne Kalkulationen extern?'",
				m: 10, l: 0, a: 5, b: 15,
				rep: { "Markus": -10 },
				r: "Die Frage ist berechtigt und trifft. Er wird laut, dann leise, dann sagt er: 'Melden Sie mich doch.' Ihr wisst beide, dass du das nicht tust. Aber gesagt ist es jetzt.",
				d: ["Melden Sie mich doch", "Markus gefragt, warum er unsere Kalkulation im Copyshop druckt. Erst wurde er laut, dann leise. 'Melden Sie mich doch.' Er hat mir einen Stuhl hingeschoben, und wir haben beide nichts gesagt, bis sein Telefon ging."]
			}
		]
	},
	{
		id: "call_egon_switch",
		reqStory: "path_egon_switch",
		char: "Egon",
		title: "Hausmeister Egon",
		text: "'Der Kasten, wo es reingetropft hat — ich hab den aufgeschraubt und trockengeföhnt. Läuft wieder. Kannst du mal gucken, ob das so richtig ist?'\n\nEr klingt stolz. Im Hintergrund läuft noch der Föhn.",
		opts: [
			{
				t: "Fragen, ob er ihn vorher stromlos gemacht hat",
				m: 10, l: 0, a: 15, b: 0,
				next: "path_switch_bleibt",
				r: "Lange Pause. 'Muss man das?' Ihr einigt euch darauf, dass die Frage rein akademisch ist, weil er ja noch lebt. Der Switch bleibt, wo er ist.",
				d: ["Muss man das?", "Egon hat den nassen Switch trockengeföhnt. Ob er ihn vorher vom Strom genommen hat, habe ich gefragt. 'Muss man das?' Der Föhn lief noch. Ich habe ihn gebeten, einen Schritt zurückzugehen, und dann waren wir beide still."]
			},
			{
				t: "'Wenn es läuft, läuft es.'",
				m: 5, l: 20, a: -5, b: 20,
				rep: { "Egon": 5 },
				next: "path_switch_bleibt",
				r: "Egon ist mit dieser Antwort außerordentlich zufrieden. Der Switch läuft noch drei Wochen und fällt dann an einem Freitagnachmittag aus, aus Gründen, die niemand mehr rekonstruieren kann.",
				d: ["Läuft", "Der Switch, in den es {since} hineingetropft hat, läuft wieder. Egon hatte einen Föhn. Wenn es läuft, läuft es, habe ich gesagt. Er war sehr zufrieden. Im Gehäuse riecht es nach Haarspray."]
			},
			{
				t: "Sofort hinrennen und den Switch tauschen",
				m: 30, l: -15, a: 10, b: -15,
				rep: { "Egon": 5 },
				r: "Der Switch läuft tatsächlich, auf eine Art, die man nicht empfehlen kann. Du tauschst ihn gegen ein Ersatzgerät und lässt Egon das alte behalten. Er stellt es sich in die Werkstatt, als Trophäe.",
				d: ["Eine Trophäe", "Egon den nassen Switch abgenommen, er hatte ihn aufgeschraubt und geföhnt. Den neuen habe ich selbst eingebaut. Der alte steht jetzt in seiner Werkstatt im Regal, zwischen einem Pokal und einem Thermostat."]
			}
		]
	},
	{
		id: "call_gabi_kollaps",
		reqStory: "path_gabi_kollaps",
		char: "Gabi",
		title: "Gabi (vom Handy)",
		text: "'Ich bin wieder da, alles halb so wild. Der Sanitäter meinte, ich soll regelmäßig essen.'\n\nPause.\n\n'Er hat mich gefragt, ob mir jemand geholfen hat. Ich habe gesagt, ich hätte niemanden erreicht.'",
		opts: [
			{
				t: "Sich entschuldigen",
				m: 10, l: -5, a: 5, b: -5,
				rep: { "Gabi": 10 },
				r: "Du sagst, dass du das falsch eingeschätzt hast, und meinst es. Sie nimmt es an, ohne es auszuwalzen. In ihrer Schublade liegt seitdem ein Notvorrat, den sie dir zeigt, als wäre es ein gemeinsames Geheimnis.",
				d: ["Falsch eingeschätzt", "Gabi war umgekippt, nachdem ich ihr Senf vorgeschlagen hatte. Ich habe mich entschuldigt. Sie hat ihre Schublade aufgezogen und mir gezeigt, was darin liegt, Traubenzucker, Riegel, eine ganze Tafel. Der Senf stand auch darin."]
			},
			{
				t: "Ihr eine Schokolade vorbeibringen",
				rem: "chocolate",
				m: 15, l: -5, a: -10, b: -5,
				rep: { "Gabi": 10 },
				r: "Du legst ihr die Tafel wortlos auf den Tresen. Sie sagt auch nichts. Es ist die eleganteste Entschuldigung, die dieses Gebäude je gesehen hat, und sie kostet dich eine Tafel Schokolade.",
				d: ["Eine Tafel", "Gabi eine Schokolade auf den Tresen gelegt, weil sie {since} umgekippt war. Ich habe nichts gesagt und sie auch nicht. Sie hat ein Stück abgebrochen und mir hingeschoben. Dann kam ein Kurier, und sie musste mit vollem Mund unterschreiben."]
			},
			{
				t: "Auf den Senf im Kühlschrank verweisen",
				m: 5, l: 5, a: 10, b: 5,
				rep: { "Gabi": -10 },
				r: "Du erklärst, dass du ja einen Vorschlag gemacht hättest. Sie legt auf. Anrufe von außen werden ab sofort ausnahmslos zu dir durchgestellt, auch die für den Vertrieb.",
				d: ["Ein Vorschlag", "Zu Gabi gesagt, ich hätte ihr doch den Senf empfohlen. Sie hat aufgelegt. Seitdem stellt sie alles zu mir durch. Heute zwei Vertreter, einen Mann für Markus und eine Dame, die einen Tisch für vier wollte."]
			}
		]
	},
	{
		id: "call_vpn_privat",
		title: "Herr Reinhardt (Controlling, Homeoffice)",
		text: "'Mein Internet ist weg. Ich komme nicht auf den Server, ich kann nicht arbeiten. Was machen Sie jetzt?'\n\nEs ist sein privater Anschluss, in seiner privaten Wohnung, bei seinem privaten Anbieter.",
		opts: [
			{
				t: "Ihm anbieten, ins Büro zu kommen",
				m: 5, l: 0, a: 5, b: -5,
				r: "Kurzes Schweigen. 'Ins Büro?' Er sagt, er versuche es erst noch einmal selbst. Zehn Minuten später ist er online und meldet sich nicht wieder.",
				d: ["Ins Büro?", "Herr Reinhardt hatte zu Hause kein Internet und wollte wissen, was ich jetzt mache. Kommen Sie doch her, habe ich gesagt. 'Ins Büro?' Zehn Minuten später war er online. Er hat nicht gesagt, woran es lag."]
			},
			{
				t: "Ihm deinen mobilen Hotspot anbieten",
				m: 10, l: 10, a: -5, b: 15,
				r: "Du diktierst ihm dein Hotspot-Passwort. Er ist gerührt, arbeitet den Tag darüber und lädt dabei ein Backup von vier Gigabyte hoch. Dein Datenvolumen ist am 14. des Monats aufgebraucht.",
				d: ["Mein Hotspot", "Herr Reinhardt arbeitet zu Hause mit meinem Datenvolumen, ich hatte Mitleid. Ich habe ihm das Passwort diktiert. Er hat vier Gigabyte hochgeladen. Mein Handy zeigt jetzt Bilder an, Zeile für Zeile, von oben."]
			},
			{
				t: "Erklären, dass der Anschluss privat ist",
				m: 10, l: 0, a: 10, b: 0,
				r: "Er hält das für eine Ausrede. 'Aber ich arbeite doch.' Ihr dreht euch zweimal im Kreis, bis er auflegt, um seinen Anbieter anzurufen. Dessen Hotline hat vierzig Minuten Wartezeit, sagt er später vorwurfsvoll.",
				d: ["Ein privater Anschluss", "Herrn Reinhardt erklärt, dass sein Internet zu Hause sein eigenes ist. Aber er arbeite doch. Ja. Aber er arbeite doch. Wir sind zweimal herumgegangen, dann rief er seinen Anbieter an und danach mich, um mir von der Warteschleife zu erzählen."]
			},
			{
				t: "Mit ihm den Router durchgehen",
				m: 25, l: -10, a: 15, b: -10,
				r: "Du lotst ihn durch Lampenfarben, Steckerpositionen und einen Neustart. Nach zwanzig Minuten stellt sich heraus, dass die Mehrfachsteckdose ausgeschaltet war, weil er gestern den Staubsauger angeschlossen hatte.",
				d: ["Der Staubsauger", "Mit Herrn Reinhardt zwanzig Minuten lang alle Lampen an seinem Router beschrieben, es brannte keine. Die Steckdosenleiste war aus. Er hatte gestern gesaugt. 'Das hängt zusammen?', fragte er."]
			}
		]
	},
	{
		id: "call_kevin_backup",
		char: "Kevin",
		title: "Kevin (Azubi)",
		text: "'Ich hab ein Backup gemacht! Von der ganzen Projektablage! Ganz allein! Es hat vier Stunden gedauert, aber jetzt ist alles doppelt da.'\n\nEr wartet hörbar auf Lob. Du hast noch nicht gefragt, wohin.",
		opts: [
			{
				t: "Fragen, auf welches Laufwerk",
				m: 10, l: 0, a: 10, b: -5,
				rep: { "Kevin": 5 },
				r: "'Na auf dieselbe Platte, wo es auch war. Damit man es leichter findet.' Ein Backup neben dem Original ist kein Backup, sondern ein Platzproblem. Du erklärst es ihm, und er versteht es sofort, was das Ärgerliche daran ist.",
				d: ["Auf derselben Platte", "Kevin hat vier Stunden lang ein Backup gemacht, ganz allein, auf dieselbe Platte. Damit man es leichter findet. Ich habe ihm erklärt, was passiert, wenn die Platte stirbt. Er wurde blass und hat sie leise vom Tischrand weggeschoben."]
			},
			{
				t: "Loben und weitermachen lassen",
				m: 5, l: 10, a: -10, b: 15,
				rep: { "Kevin": 10 },
				r: "Er blüht auf und kündigt an, ab jetzt jeden Tag ein Backup zu machen. Von allem. Auf dieselbe Platte. Die Platte ist 4 TB groß und wird nächste Woche zum ersten Mal volllaufen.",
				d: ["Jeden Tag von allem", "Kevin für sein Backup gelobt, bevor er sagen konnte, wo es liegt. Er macht jetzt jeden Tag eins, von allem. Es liegt neben dem Original. Er hat den Ordner 'Doppelt' genannt und den nächsten 'Doppelt doppelt'."]
			},
			{
				t: "Mit ihm zusammen ein echtes Backup einrichten",
				m: 30, l: -15, a: 0, b: -10,
				rep: { "Kevin": 10 },
				r: "Ihr richtet gemeinsam einen Auftrag auf das Netzlaufwerk ein, mit Versionierung und einer Meldung bei Fehlschlag. Es kostet dich eine halbe Stunde und ist die einzige Handlung des heutigen Tages mit einer Halbwertszeit über morgen hinaus.",
				d: ["Ein echtes Backup", "Mit Kevin ein richtiges Backup eingerichtet, auf ein anderes Laufwerk, mit Meldung, wenn es scheitert. Eine halbe Stunde. Er wollte die Meldung sehen, also haben wir das Kabel gezogen. Sie kam, und er hat 'Ja!' gerufen."]
			},
			{
				t: "'Backups sind nicht deine Aufgabe.'",
				m: 5, l: 5, a: 0, b: 5,
				rep: { "Kevin": -10 },
				r: "Er entschuldigt sich mehrfach und löscht die Kopie sofort wieder. Dabei löscht er versehentlich auch einen Ordner des Originals. Das erfährst du erst übermorgen.",
				d: ["Nicht deine Aufgabe", "Kevin war stolz auf sein Backup, und ich habe gesagt, das ist nicht seine Aufgabe. Er hat sich dreimal entschuldigt und es gelöscht. Den Rest des Nachmittags war es sehr ruhig an seinem Tisch. Einmal habe ich ihn murmeln hören: 'War das der richtige?'"]
			}
		]
	},
	{
		id: "call_falle_datenschutz",
		title: "Externe Nummer",
		text: "'Guten Tag, Bartels, externe Datenschutzkoordination. Wir prüfen im Auftrag Ihrer Geschäftsleitung die Zugriffsrechte. Bitte senden Sie mir eine Liste aller Benutzerkonten mit Rechtestufe an die Adresse, die ich Ihnen gleich durchgebe.'\n\nEr klingt ausgesprochen korrekt. Er kennt den Namen eures Geschäftsführers. Der steht auf der Website.",
		opts: [
			{
				t: "Ihn an die Geschäftsleitung verweisen",
				m: 5, l: 5, a: 0, b: 0,
				r: "Du gibst ihm die Nummer des Sekretariats. Gabi wimmelt ihn in vierzig Sekunden ab, weil sie grundsätzlich niemanden durchstellt, den sie nicht kennt. Manchmal ist Misstrauen ein Sicherheitskonzept.",
				d: ["Vierzig Sekunden Gabi", "Ein Herr Bartels wollte eine Liste aller Benutzerkonten, im Auftrag der Geschäftsleitung. Ich habe ihn zu Gabi durchgestellt. Vierzig Sekunden. Sie hat ihn gefragt, mit wem er spreche, und das wusste er schon nicht mehr."]
			},
			{
				t: "Rückruf über die Zentrale anbieten",
				m: 10, l: 0, a: 5, b: -10,
				r: "Du erklärst, dass du gerne zurückrufst, sobald du die Nummer über die Zentrale bestätigt hast. Eine Sekunde Pause. Dann: 'Selbstverständlich.' Er ruft nie wieder an, und die Zentrale kennt keinen Bartels.",
				d: ["Selbstverständlich", "Herrn Bartels vom Datenschutz einen Rückruf angeboten, über die Zentrale. 'Selbstverständlich', sagte er nach einer Sekunde. In der Zentrale gibt es keinen Bartels. Ich habe sicherheitshalber auch unter P nachsehen lassen."]
			},
			{
				t: "Nachfragen, wer den Auftrag erteilt hat",
				m: 15, l: 0, a: 10, b: -5,
				r: "Er nennt einen Namen aus dem Impressum, dann eine Vertragsnummer, dann wird er ungeduldig. Ungeduld ist bei einer echten Prüfung selten. Du legst höflich auf, und er versucht es nicht noch einmal.",
				d: ["Er wurde ungeduldig", "Wer hat Sie beauftragt, habe ich Herrn Bartels gefragt, er wollte unsere Kontenliste. Er las einen Namen vor, man hörte ihn scrollen. Dann wurde er ungeduldig. Unsere echte Prüferin hat noch nie die Stimme gehoben."]
			},
			{
				t: "Die Liste zusammenstellen und schicken",
				m: 20, l: -5, a: 0, b: 30,
				r: "Du exportierst die Benutzerliste und schickst sie an eine Adresse, deren Domain sich von eurer in genau einem Buchstaben unterscheidet. Aufgefallen ist dir das nicht. Auffallen wird es irgendwann jemandem.",
				d: ["Alle Konten, mit Rechten", "Einem Herrn Bartels die Liste aller Benutzer geschickt, für den Datenschutz. Seine Adresse kam mir vertraut vor. Er hat sich sofort bedankt, mit einem Smiley. Ich habe es noch einmal gelesen und weiß nicht, was mich stört."]
			}
		]
	},
	{
		id: "call_chantal_umfrage",
		char: "Chantal",
		title: "Chantal (Feel-Good-Management)",
		text: "'Ich brauche ein Umfrage-Tool für unsere Zufriedenheitsbefragung! Ganz wichtig: komplett anonym, damit alle ehrlich sind.'\n\nPause.\n\n'Aber ich muss natürlich sehen können, wer was geantwortet hat. Für die Nachbetreuung.'",
		opts: [
			{
				t: "Ein echtes anonymes Tool aufsetzen",
				m: 25, l: -10, a: 0, b: -10,
				rep: { "Chantal": 5 },
				r: "Du richtest es ein, ohne Rückverfolgung, und zeigst ihr die Auswertung. Die erste Antwort lautet: 'Die IT ist das Einzige, was hier funktioniert.' Sie liest sie dir vor, hörbar irritiert.",
				d: ["Wirklich anonym", "Für Chantal eine anonyme Umfrage eingerichtet, wirklich anonym, obwohl sie sehen wollte, wer was schreibt. Die erste Antwort hat sie mir vorgelesen: 'Die IT ist das Einzige, was hier funktioniert.' Sie sah mich lange an. Ich war es nicht."]
			},
			{
				t: "Namen mitspeichern, sie merkt es nicht",
				m: 10, l: 5, a: -5, b: 25,
				rep: { "Chantal": 10 },
				r: "Du legst ein Feld an, das die Anmeldung mitschreibt. Sie ist begeistert. Vier Wochen später fragt der Betriebsrat, wie die Zuordnung in der Auswertung zustande kam, und der einzige Name im Protokoll ist deiner.",
				d: ["Ein Feld mehr", "In Chantals anonymer Umfrage steht ein Feld, das den Namen mitschreibt. Sie wollte es so. Sie hat in die Hände geklatscht. Eingerichtet habe ich es unter meinem Konto, und in das Feld 'Zweck' habe ich nichts eingetragen."]
			},
			{
				t: "'Nehmt Zettel und eine Kiste.'",
				m: 5, l: 15, a: -5, b: 5,
				rep: { "Chantal": -5 },
				r: "Du schlägst Papier vor. Sie hält das für einen Rückschritt ins letzte Jahrhundert, macht es aber. Die Kiste steht drei Wochen im Foyer, und am Ende sind vier Zettel drin, davon zwei mit Zeichnungen.",
				d: ["Zettel und eine Kiste", "Chantal wollte ein Umfrage-Tool, und ich habe Zettel und eine Kiste vorgeschlagen. Sie hat die Kiste beklebt, mit Herzen. Vier Zettel waren darin. Auf einem ist ein Pferd."]
			},
			{
				t: "Erklären, dass beides zusammen nicht geht",
				m: 15, l: -5, a: 10, b: -5,
				rep: { "Chantal": -5 },
				r: "Du erklärst den Widerspruch dreimal in drei Varianten. Sie hört zu und sagt dann: 'Und wenn wir es trotzdem anonym nennen?' Ihr einigt euch auf wirklich anonym, aber sie ist enttäuscht von dir.",
				d: ["Beides geht nicht", "Chantal braucht eine anonyme Umfrage, bei der sie sieht, wer es war. Ich habe es dreimal erklärt, einmal mit Kaffeetassen. 'Und wenn wir es trotzdem anonym nennen?' Die Tassen standen dann noch eine Weile zwischen uns."]
			}
		]
	},

	{
		id: "call_chef_kaffeetrick",
		reqStory: "path_chef_kaffeetrick",
		char: "Chantal",
		title: "Chantal (Feel-Good-Management)",
		text: "'Herr Müller, ganz kurz: In der Teeküche steht eine Schlange. Angeblich gibt es einen Trick, wie man die Premium-Röstung umsonst bekommt. Wissen Sie was darüber?'\n\nDu weißt sehr genau etwas darüber. Du weißt sogar, von wem es kommt.",
		opts: [
			{
				t: "'Keine Ahnung, ich trinke den normalen.'",
				m: 5, l: 5, a: 0, b: 0,
				r: "Du lässt es unkommentiert. Der Trick verbreitet sich von allein durch drei Etagen, und die Maschine wird am Donnerstag von einem Techniker neu konfiguriert. Niemand fragt, wer angefangen hat.",
				d: ["Ich trinke den normalen", "Vor der Kaffeemaschine steht eine Schlange, es gibt da angeblich einen Trick. Chantal wollte wissen, ob ich ihn kenne. Ich trinke den normalen, habe ich gesagt. Alle in der Schlange hielten den Daumen schon bereit."]
			},
			{
				t: "Den Trick erklären, aber nicht die Quelle",
				m: 10, l: 0, a: -5, b: 10,
				rep: { "Chantal": 5 },
				r: "Sie probiert es sofort aus, ist begeistert und postet es ins Intranet. Innerhalb einer Stunde weiß es das ganze Haus. Der Chef liest den Beitrag und weiß nun, dass jemand mitgehört hat.",
				d: ["Drei Etagen", "Chantal erklärt, wie man die Gold-Röstung umsonst bekommt, aber nicht, von wem ich es habe. Sie hat es ins Intranet gestellt, mit Foto von ihrem Daumen. Eine Stunde später ging der Chef an der Teeküche vorbei und zählte die Leute."]
			},
			{
				t: "Sagen, von wem der Trick stammt",
				m: 10, l: 0, a: 5, b: 25,
				rep: { "Chantal": 10, "Dr. Wichtig": -10 },
				r: "Chantal ist elektrisiert und behandelt die Information wie ein Geschenk. Sie behält sie exakt vierzig Minuten für sich. Der Chef weiß am Nachmittag, wer gelauscht hat, und du weißt, dass er es weiß.",
				d: ["Vierzig Minuten", "Chantal verraten, dass der Trick mit der Kaffeemaschine vom Chef selbst kommt. Sie hat es vierzig Minuten für sich behalten. Dann kam er bei mir vorbei, mit einem Becher, und hat ihn sehr langsam ausgetrunken, während er mich ansah."]
			},
			{
				t: "'Der Kaffee ist auch mit Trick schlecht.'",
				m: 5, l: 0, a: -10, b: 5,
				r: "Sie lacht ehrlich, zum ersten Mal seit Wochen ohne Emoji im Tonfall. Das Thema ist damit erledigt, und die Schlange in der Teeküche löst sich von selbst auf, als die Röstung leer ist.",
				d: ["Auch mit Trick schlecht", "Angeblich bekommt man die gute Röstung umsonst. Schlecht ist der Kaffee trotzdem, habe ich zu Chantal gesagt. Sie hat gelacht, richtig, mit einem kleinen Grunzen. Danach hat sie sich umgesehen, ob es jemand gehört hat."]
			}
		]
	},
	{
		id: "call_puschel",
		reqStory: "path_puschel",
		title: "Praktikant Tobias",
		text: "'Ähm, Herr Müller? Ich komme nicht mehr in mein Konto. Es sagt, das Passwort sei abgelaufen. Ich habe es doch gerade erst geändert.'\n\nDu weißt, wie es lautet. Du weißt sogar, wie der Hamster heißt.",
		opts: [
			{
				t: "'Woher soll ich Ihr Passwort kennen?'",
				m: 5, l: 5, a: 5, b: 5,
				r: "Du stellst dich ahnungslos und setzt es kommentarlos zurück. Er glaubt dir. Zwei Wochen später erzählt er im Aufenthaltsraum, die IT könne Passwörter nicht sehen, und du widersprichst nicht.",
				d: ["Woher soll ich das wissen", "Der Praktikant kam nicht in sein Konto. Woher soll ich Ihr Passwort kennen, habe ich gesagt und es zurückgesetzt. Ich kenne es. Ich weiß auch, wie der Hamster heißt. Beim Auflegen hätte ich beinahe 'Grüß ihn' gesagt."]
			},
			{
				t: "Zurücksetzen, ohne etwas zu erwähnen",
				m: 10, l: -5, a: 0, b: -5,
				r: "Du setzt es zurück und lässt ihn ein neues vergeben. Er tippt es ein und sagt dabei laut mit: 'Pu-schel-eins-zwei-drei-vier.' Ihr habt beide dazugelernt, nur unterschiedlich viel.",
				d: ["Eins-zwei-drei-vier", "Das Passwort des Praktikanten war abgelaufen, ich habe es zurückgesetzt. Das neue sprach er beim Tippen mit. 'Pu-schel-eins-zwei-drei-vier.' Ich habe gehustet, aber da war er schon bei der Vier."]
			},
			{
				t: "Ihm erklären, warum man Passwörter nicht ausspricht",
				m: 20, l: -10, a: 5, b: -10,
				r: "Du erklärst ihm in fünf Minuten mehr über Sicherheit, als er in seiner Einführung gehört hat, und zwar ohne ihn bloßzustellen. Er nickt ernsthaft. Der Hamster kommt in keinem Passwort mehr vor.",
				d: ["Fünf Minuten über Passwörter", "Dem Praktikanten erklärt, warum man ein Passwort nicht laut sagt, auch nicht zur Mutter. Er hat ernst genickt. Dann fragte er, ob der Hamster jetzt in Gefahr sei. Ich habe gesagt, nein, der nicht."]
			},
			{
				t: "Mit 'Puschel123' anmelden und es ihm zeigen",
				m: 10, l: 0, a: -5, b: 20,
				r: "Du meldest dich vor seinen Augen mit seinem Passwort an. Der Schreck sitzt tief und die Lektion auch. Die Anmeldung steht allerdings mit deinem Rechnernamen im Protokoll, und Protokolle liest hier jemand.",
				d: ["Vor seinen Augen", "Mich mit dem Passwort des Praktikanten angemeldet, während er danebenstand. Puschel123. Er wurde weiß. Seine Mutter wird jetzt einen kurzen Anruf bekommen, bei dem er nichts sagt. Im Protokoll steht mein Rechner, mit Uhrzeit."]
			}
		]
	},
	{
		id: "call_lena_keller",
		reqStory: "path_lena_keller",
		title: "Praktikantin Lena",
		text: "'Ich wollte nur nochmal danke sagen. Und fragen: Woher wussten Sie den Code?'\n\nDu wusstest ihn nicht. Du hast geraten. Der Code lautet seit der Installation 0000.",
		opts: [
			{
				t: "Den Code melden, damit er geändert wird",
				m: 15, l: -5, a: 5, b: -10,
				rep: { "Egon": -5 },
				r: "Du schreibst eine Meldung an die Haustechnik. Egon ändert den Code auf 1234 und teilt ihn per Aushang mit, damit ihn niemand vergisst. Der Aushang hängt neben der Tür.",
				d: ["Der Aushang", "Den Kellercode gemeldet, viermal die Null, damit ihn jemand ändert. Egon hat ihn geändert. Er heißt jetzt 1234 und hängt neben der Tür, laminiert. Man kann ihn vom Aufzug aus lesen."]
			},
			{
				t: "Geheimnisvoll bleiben",
				m: 5, l: 10, a: -10, b: 5,
				r: "'Berufsgeheimnis.' Sie ist beeindruckt. Der Ruf, im Haus alle Codes zu kennen, ist einiges wert und kostet dich keine einzige Minute Arbeit.",
				d: ["Berufsgeheimnis", "Lena wollte wissen, woher ich den Kellercode hatte. Berufsgeheimnis, habe ich gesagt. Sie hat genickt und einen Schritt zurück gemacht. Bei Gabi heißt es jetzt, ich könne auch den Tresor."]
			},
			{
				t: "Die Wahrheit sagen",
				m: 5, l: 0, a: 0, b: -5,
				r: "Du gibst zu, dass du geraten hast. Sie findet das noch lustiger als die Rettung selbst und erzählt es weiter. Seitdem heißt der Kellercode im Haus 'die Müller-Methode'.",
				d: ["Die Müller-Methode", "Lena gestanden, dass ich den Kellercode {since} nur geraten habe. Vier Nullen. Sie musste sich am Türrahmen festhalten. In der Kantine rief dann einer 'null, null', und die anderen antworteten 'null, null'."]
			}
		]
	},
	{
		id: "call_maus_hof",
		reqStory: "path_maus_hof",
		char: "Egon",
		title: "Hausmeister Egon",
		text: "'Sag mal, hast du eine Maus im Hof ausgesetzt? Da sitzen jetzt drei. Eine davon kennt sich verdächtig gut mit dem Papierschacht aus.'\n\nEr klingt nicht vorwurfsvoll. Er klingt fachlich interessiert.",
		opts: [
			{
				t: "Fragen, ob man sie behalten kann",
				m: 10, l: 5, a: -10, b: 5,
				rep: { "Egon": 5 },
				r: "Egon überlegt ernsthaft. 'Als Bürotier?' Die Idee scheitert an Frau Elster, die Bürotiere für einen geldwerten Vorteil hält und das auch schriftlich festhält.",
				d: ["Ein Bürotier", "Im Hof sitzen jetzt drei Mäuse, eine davon habe ich {since} dort ausgesetzt. Ob wir sie behalten können, habe ich Egon gefragt. Er hat ernsthaft überlegt. Frau Elster schrieb zurück, ein Bürotier sei ein geldwerter Vorteil."]
			},
			{
				t: "Mit Egon eine Lebendfalle aufstellen",
				m: 25, l: -10, a: 0, b: -10,
				rep: { "Egon": 10 },
				r: "Ihr stellt gemeinsam zwei Kästen auf und Egon erzählt dabei vierzig Minuten von 1987. Am nächsten Morgen sind beide Fallen leer und der Köder weg. Egon nennt das 'Respekt vor dem Gegner'.",
				d: ["Respekt vor dem Gegner", "Mit Egon zwei Lebendfallen für die Mäuse aufgestellt. Er hat von 1987 erzählt, da gab es wohl eine besondere. Der Käse war am Ende weg und die Fallen leer. Egon hat seine Mütze abgenommen."]
			},
			{
				t: "Vorschlagen, den Papierschacht zu schließen",
				m: 10, l: 0, a: 5, b: -5,
				r: "Eine Klappe, die zugeht, löst das Problem an der Wurzel. Egon findet die Idee gut, setzt sie um, und der Drucker quiekt nie wieder. Dafür klemmt er jetzt beim Papiereinzug.",
				d: ["Eine Klappe", "Aus dem Hof kommen Mäuse in den Drucker, also hat Egon eine Klappe an den Papierschacht gebaut. Aus einer Keksdose. Es quiekt nicht mehr. Wenn man druckt, steht jetzt auf jedem Einzug 'Feinstes Buttergebäck'."]
			},
			{
				t: "'Nicht mein Zuständigkeitsbereich.'",
				m: 5, l: 10, a: 0, b: 5,
				rep: { "Egon": -5 },
				r: "Egon sagt nur: 'Ah.' und legt auf. Es ist ein sehr kurzes 'Ah', und du wirst noch monatelang daran denken, wenn du etwas von der Haustechnik brauchst.",
				d: ["Ah", "Egon rief an, im Hof säßen drei Mäuse, und eine kenne sich mit Druckern aus. Nicht mein Zuständigkeitsbereich, habe ich gesagt. 'Ah', sagte Egon. Mir ist noch am selben Tag das Licht über dem Schreibtisch ausgefallen."]
			}
		]
	},
	{
		id: "call_scanner_riesig",
		title: "Herr Petzold (Qualitätssicherung)",
		text: "'Ich scanne seit einer halben Stunde und es kommt keine Mail an. Der Scanner sagt aber, er hätte gesendet.'\n\nEr hat gesendet. Vierhundertzwölf Seiten, einzeln, in höchster Auflösung, in Farbe.",
		opts: [
			{
				t: "Die Warteschlange leeren und neu scannen lassen",
				m: 20, l: -10, a: 5, b: -10,
				r: "Du räumst 2,8 Gigabyte aus der Warteschlange und stellst den Scanner auf Graustufen. Der zweite Versuch dauert vier Minuten und kommt an. Er fragt, warum das nicht von Anfang an so eingestellt war.",
				d: ["Vierhundertzwölf Seiten", "Herr Petzold hat vierhundertzwölf Seiten gescannt, in Farbe, jede einzeln. Ich habe zwei Komma acht Gigabyte gelöscht und auf Grau gestellt. Vier Minuten. Warum das nicht gleich so eingestellt war, fragte er, und ich habe den Scanner angesehen."]
			},
			{
				t: "Fragen, was er da eigentlich scannt",
				m: 10, l: 0, a: 10, b: -5,
				next: "path_petzold_handbuch",
				r: "Es ist ein Qualitätshandbuch, das digital vorliegt. Er scannt den Ausdruck, um daraus eine digitale Version zu machen. Ihr steht beide kurz schweigend vor diesem Gedanken.",
				d: ["Ein Ausdruck, gescannt", "Was scannen Sie da, habe ich Herrn Petzold gefragt. Ein Handbuch, das es als Datei gibt. Er hat es ausgedruckt, damit er es scannen kann, dann hat man es als Datei. Wir standen beide vor dem Gerät und hörten ihm zu."]
			},
			{
				t: "Ihm das Postfachlimit erhöhen",
				m: 15, l: 0, a: 0, b: 10,
				r: "Du hebst das Limit an, die Mails kommen an, und das Postfach ist am Nachmittag wieder voll. Das Problem ist damit nicht gelöst, sondern nur umgezogen — in die Datensicherung.",
				d: ["Das Limit", "Herrn Petzold das Postfach vergrößert, seine Scans passten nicht hinein. Jetzt passen sie hinein. Am Nachmittag war es wieder voll. In der Nacht läuft die Sicherung, und ich habe ihr vorsichtshalber Bescheid gesagt."]
			},
			{
				t: "'Der Scanner arbeitet noch, bitte warten.'",
				m: 5, l: 15, a: -5, b: 5,
				r: "Du legst auf. Der Scanner arbeitet tatsächlich noch, und zwar eine ganze Weile. In der Zwischenzeit kann niemand im Haus etwas anderes drucken.",
				d: ["Bitte warten", "Der Scanner arbeitet noch, habe ich zu Herrn Petzold gesagt und aufgelegt. Er arbeitete wirklich, eine Stunde lang. Vor dem Drucker standen dann fünf Leute, und Herr Petzold hat allen erklärt, dass man warten muss."]
			}
		]
	},
	{
		id: "call_neuer_kollege",
		title: "Personalentwicklung",
		text: "'Der neue Kollege im Vertrieb fängt in zehn Minuten an. Er bräuchte einen Rechner, ein Konto, ein Postfach, ein Telefon und den Zugang zum Warenwirtschaftssystem.'\n\nDu hörst zum ersten Mal von ihm.",
		opts: [
			{
				t: "Ihn an den alten Rechner von Detlef setzen",
				m: 15, l: -5, a: 0, b: 15,
				next: "path_bernd_rechner",
				r: "Der Rechner steht noch da, mit allen Rechten und allen Daten seines Vorgängers. Es funktioniert sofort und ist gleichzeitig das Schlimmste, was du heute tun konntest. Aufgefallen ist es niemandem.",
				d: ["Detlefs Rechner", "Der neue Kollege im Vertrieb fing in zehn Minuten an, und niemand hatte es mir gesagt. Ich habe ihn an Detlefs Rechner gesetzt, mit allem, was Detlef durfte. Im Schreibtisch lag noch ein Apfel. Der Neue hat sich über das Hintergrundbild gefreut."]
			},
			{
				t: "Nachfragen, wer ihn eigentlich eingestellt hat",
				m: 10, l: 0, a: 15, b: 10,
				r: "Es stellt sich heraus, dass die Meldung an die IT seit drei Wochen in einem Postfach liegt, das seit der Umstrukturierung niemandem gehört. Das zu klären dauert länger als das Konto anzulegen.",
				d: ["Ein Postfach ohne Besitzer", "Seit drei Wochen steht in einem Postfach, dass heute jemand im Vertrieb anfängt. Das Postfach gehört niemandem. Ich habe es bis zum Mittag herausgefunden. Der Neue saß solange am Empfang, und Gabi hat ihn Briefe sortieren lassen."]
			},
			{
				t: "Erklären, dass so etwas Vorlauf braucht",
				m: 10, l: 0, a: 10, b: 5,
				r: "Du erklärst den Ablauf und die Vorlaufzeit. Sie hört geduldig zu. Dann: 'Aber er ist ja jetzt da.' Ihr habt beide recht und trotzdem sitzt gleich jemand vor einem leeren Tisch.",
				d: ["Er ist ja jetzt da", "Der Personalentwicklung erklärt, dass ein Arbeitsplatz Vorlauf braucht. Sie hat geduldig zugehört. 'Aber er ist ja jetzt da.' Er saß wirklich da, vor einem leeren Tisch, und hatte einen Kugelschreiber ausgepackt, seinen eigenen."]
			},
			{
				t: "Ein Konto anlegen, Rest kommt später",
				m: 25, l: -10, a: 5, b: -10,
				r: "Du legst in zwanzig Minuten das Nötigste an: Anmeldung, Postfach, ein Leihgerät aus dem Schrank. Er kann Mails lesen. Für einen ersten Arbeitstag im Vertrieb ist das mehr als genug.",
				d: ["Zwanzig Minuten", "Dem neuen Kollegen im Vertrieb in zwanzig Minuten das Nötigste gebaut, Anmeldung, Postfach, ein Leihgerät. Er kann Mails lesen. Seine erste war von mir und hieß 'Test', und er hat sie beantwortet, mit 'Sehr gern'."]
			}
		]
	},
	{
		id: "call_beamer_workshop",
		char: "Chantal",
		title: "Chantal (Schulungsraum)",
		text: "'Der Beamer zeigt nichts an! In vier Minuten fängt der Workshop an! Es geht um Digitalisierung!'\n\nIm Hintergrund sagt jemand mit sehr ruhiger Stimme: 'Bei mir zu Hause geht so was immer sofort.'",
		opts: [
			{
				t: "Hingehen und den Eingang umstellen",
				m: 20, l: -10, a: 10, b: -10,
				rep: { "Chantal": 10 },
				r: "Der Beamer stand auf dem falschen Eingang, weil vorgestern jemand einen Laptop angeschlossen und wieder mitgenommen hat. Zwei Tastendrücke. Chantal stellt dich der Runde als 'unseren Retter' vor, was schlimmer ist als das Problem.",
				d: ["Unser Retter", "Der Beamer im Schulungsraum stand auf dem falschen Eingang, vier Minuten vor Chantals Workshop. Zwei Tasten. 'Unser Retter!', rief sie, und zwölf Leute haben geklatscht. Ich bin rückwärts hinausgegangen und habe die Tür verfehlt."]
			},
			{
				t: "Am Telefon durch das Menü führen",
				m: 15, l: -5, a: 15, b: 0,
				r: "Du beschreibst Symbole, die sie nicht findet, auf einer Fernbedienung, deren Batterien leer sind. Nach zwölf Minuten schaltet sie den Beamer aus und wieder ein, und es geht. Warum, bleibt zwischen euch.",
				d: ["Aus und wieder ein", "Chantal am Telefon durch das Menü des Beamers geführt, zwölf Minuten. Die Batterien der Fernbedienung waren leer. Dann hat sie ihn ausgeschaltet und wieder ein. Im Hintergrund sagte einer: 'Mache ich zu Hause auch immer so.'"]
			},
			{
				t: "Das Ersatzkabel bringen",
				rem: "cable",
				m: 10, l: -5, a: 0, b: -10,
				rep: { "Chantal": 5 },
				r: "Du bringst das Kabel aus deiner Schublade, steckst es an und gehst wieder. Vier Minuten, kein Wort zu viel. Das Kabel bleibt dort und wird nie wieder auftauchen.",
				d: ["Vier Minuten, kein Wort", "Mein gutes Kabel in den Schulungsraum gebracht, angesteckt und gegangen, vier Minuten. Chantals Workshop über Digitalisierung konnte anfangen. In der Schublade ist jetzt eine Stelle, die genau die Form des Kabels hat."]
			},
			{
				t: "'Macht den Workshop analog, passt zum Thema.'",
				m: 5, l: 10, a: -10, b: 10,
				rep: { "Chantal": -5 },
				r: "Der Satz ist zu gut, um ihn nicht zu sagen, und du sagst ihn laut genug, dass es die Runde hört. Es lachen drei Leute. Chantal gehört nicht dazu.",
				d: ["Passt zum Thema", "Chantals Beamer ging nicht, vier Minuten vor dem Workshop über Digitalisierung. Macht ihn doch analog, habe ich gesagt, laut genug. Drei haben gelacht. Chantal hat mir das Flipchart hingeschoben und den Stift dazu."]
			}
		]
	},
	{
		id: "call_signatur_weg",
		title: "Frau Kirchner (Auftragsbearbeitung)",
		text: "'Meine Signatur ist weg. Einfach weg. Ich habe nichts gemacht.'\n\nSie hat sie gestern selbst gelöscht, weil sie ihr zu lang war. Das wird sie erst in vier Minuten sagen.",
		opts: [
			{
				t: "'Signaturen sind Sache der Anwender.'",
				m: 2, l: 15, a: -5, b: 10,
				r: "Du legst auf. Sie schreibt den ganzen Tag Mails ohne Absenderangabe, und zwei Kunden fragen zurück, mit wem sie es zu tun haben. Die Rückfragen landen im Postfach ihres Abteilungsleiters.",
				d: ["Sache der Anwender", "Frau Kirchner hatte ihre Signatur verloren, und ich habe gesagt, das ist Sache der Anwender. Sie schreibt jetzt ohne. Zwei Kunden haben gefragt, wer da schreibt. Einer hat mit 'Lieber Unbekannter' geantwortet."]
			},
			{
				t: "Die Vorlage neu einsetzen",
				m: 10, l: -5, a: 0, b: -5,
				r: "Du setzt die Firmenvorlage neu ein. Sie ist zufrieden, bis sie merkt, dass wieder der vollständige Haftungshinweis darunter steht. Der Hinweis ist neun Zeilen lang und rechtlich vorgeschrieben.",
				d: ["Neun Zeilen Haftung", "Frau Kirchners Signatur wieder eingesetzt, die offizielle. Sie war zufrieden, bis sie den Haftungshinweis sah. Neun Zeilen. Sie wollte nur schreiben, dass sie um zwölf Mittag macht."]
			},
			{
				t: "Fragen, wann sie zuletzt funktioniert hat",
				m: 15, l: -5, a: 5, b: -10,
				r: "Zwei Fragen später gibt sie zu, dass sie gestern 'ein bisschen aufgeräumt' hat. Ihr stellt es gemeinsam wieder her, und sie erwähnt den Haftungshinweis mit keinem Wort mehr.",
				d: ["Ein bisschen aufgeräumt", "Wann ging Ihre Signatur zuletzt, habe ich Frau Kirchner gefragt. Gestern. Und dann? Dann hatte sie 'ein bisschen aufgeräumt'. Wir haben den Papierkorb zusammen durchgesehen, da lag auch noch ein Vertrag."]
			},
			{
				t: "Ihr eine eigene Signatur bauen lassen",
				m: 20, l: 0, a: 5, b: 15,
				r: "Sie gestaltet sich eine Signatur mit einem Zitat, zwei Farben und einem Bild ihres Hundes. Der Haftungshinweis fehlt darin. Das wird auffallen, aber nicht heute und nicht dir.",
				d: ["Mit Hund", "Frau Kirchner durfte ihre Signatur selbst bauen, ich hatte keine Lust. Zwei Farben, ein Zitat, ein Bild von ihrem Hund. Er heißt Bruno, steht darunter, mit 'Stellvertretung'."]
			}
		]
	},
	{
		id: "call_falle_werkstudent",
		title: "Unbekannte Nummer",
		text: "'Hi, hier ist Jan, der neue Werkstudent in der IT. Ich soll heute anfangen, komme aber nicht ins System. Kannst du mir schnell einen Zugang einrichten? Frau Chantal hat gesagt, ich soll dich direkt anrufen.'\n\nEr duzt dich sofort. Er kennt Chantals Vornamen. Er kennt deinen auch.",
		opts: [
			{
				t: "Bei Chantal nachfragen",
				m: 10, l: 0, a: 5, b: -10,
				rep: { "Chantal": 5 },
				r: "Chantal weiß von keinem Jan. Sie weiß auch von keinem Werkstudenten. Als du zurückrufst, ist die Nummer nicht mehr vergeben. Du legst den Vorgang schriftlich ab, weil so etwas selten einmal vorkommt.",
				d: ["Kein Jan", "Ein Jan rief an, der neue Werkstudent, Chantal habe ihn geschickt. Ich habe Chantal gefragt. Sie kennt keinen Jan. Unter seiner Nummer sagt jetzt eine Stimme, dass es sie nicht gibt, auf Englisch."]
			},
			{
				t: "Ihn bitten, persönlich vorbeizukommen",
				m: 5, l: 0, a: 0, b: -5,
				r: "'Klar, ich bin nachmittags da.' Er ist nachmittags nicht da. Er ist auch am nächsten Tag nicht da. Der Empfang hat nie einen Jan gesehen.",
				d: ["Nachmittags", "Der neue Werkstudent brauchte einen Zugang, sofort, am Telefon. Kommen Sie vorbei, habe ich gesagt. 'Klar, nachmittags.' Ich hatte ihm einen Stuhl hingestellt. Später saß Kevin darauf und fragte, für wen der sei."]
			},
			{
				t: "Zugang einrichten, er fängt ja heute an",
				m: 20, l: -5, a: -5, b: 30,
				r: "Du legst ein Konto an und gibst die Zugangsdaten telefonisch durch. Er bedankt sich herzlich und meldet sich um 23:40 Uhr von einer Adresse an, die in keinem Netz liegt, das zu diesem Gebäude gehört.",
				d: ["Ein Konto für Jan", "Jan ist der neue Werkstudent, und ich habe ihm am Telefon ein Konto eingerichtet. Er war sehr nett. Er kannte sogar meinen Vornamen. Chantal habe ich in der Kantine davon erzählt, und sie fragte: 'Welcher Jan?'"]
			},
			{
				t: "Ihn nach seiner Personalnummer fragen",
				m: 10, l: 0, a: 5, b: -5,
				r: "Kurzes Zögern. Dann nennt er eine, die es geben könnte, aber nicht gibt. Als du das sagst, wird er unfreundlich und legt auf. Unfreundlichkeit am Telefon ist selten ein Beweis, aber fast immer ein Hinweis.",
				d: ["Die Personalnummer", "Einen angeblichen Werkstudenten nach seiner Personalnummer gefragt. Er hat gezögert und eine genannt, sie hatte zwei Stellen zu viel. Als ich es sagte, war er plötzlich gar nicht mehr per Du."]
			}
		]
	},
	{
		id: "call_heizluefter",
		char: "Egon",
		title: "Hausmeister Egon",
		text: "'Im Westflügel ist zum dritten Mal heute die Sicherung raus. Immer kurz nach neun. Ich hab nichts geändert. Ihr habt doch die ganzen Kisten da stehen.'\n\nDie ganzen Kisten stehen dort seit vier Jahren und haben noch nie eine Sicherung geworfen.",
		opts: [
			{
				t: "'Elektrik ist Haustechnik, nicht IT.'",
				m: 5, l: 10, a: 0, b: 10,
				rep: { "Egon": -10 },
				r: "Formal hast du recht. Egon legt wortlos auf und meldet den Vorfall schriftlich weiter, mit dem Zusatz, die IT habe eine Prüfung abgelehnt. Der Zusatz ist der eigentliche Punkt.",
				d: ["Elektrik ist Haustechnik", "Im Westflügel fliegt jeden Morgen die Sicherung, und Egon meint, das sind meine Kisten. Elektrik ist Haustechnik, habe ich gesagt. Später kam ein Bericht. Darin steht, die IT habe eine Prüfung abgelehnt, 'abgelehnt' mit Lineal unterstrichen."]
			},
			{
				t: "Fragen, ob jemand ein Heizgerät benutzt",
				m: 10, l: 0, a: 5, b: -10,
				rep: { "Egon": 5 },
				next: "path_heizluefter",
				r: "Egon geht nachsehen und findet drei Heizlüfter unter drei Schreibtischen, alle an derselben Leiste, alle seit Montag. Die Heizung im Westflügel läuft seit Montag nicht.",
				d: ["Drei Heizlüfter", "Kurz nach neun fliegt im Westflügel die Sicherung. Ob jemand heizt, habe ich Egon gefragt. Er fand drei Heizlüfter an einer Leiste. Die Heizung läuft dort seit Montag nicht. Eine der Damen hatte die Füße in einer Umlaufmappe."]
			},
			{
				t: "Hingehen und die Verteilung durchmessen",
				m: 30, l: -15, a: 5, b: -10,
				rep: { "Egon": 10 },
				r: "Du misst eine Stunde lang mit Egon zusammen und findest dieselben drei Heizlüfter, nur langsamer. Dafür weißt du jetzt, was hinter der Wand liegt, und Egon weiß, dass du zuhören kannst.",
				d: ["Eine Stunde mit Egon gemessen", "Mit Egon den Westflügel durchgemessen, bis wir vor drei Heizlüftern standen. Eine Stunde. Hinter der Wand läuft ein Kabel, das keiner angemeldet hat. Er hat mir die Taschenlampe gehalten und erzählt, wer es war."]
			}
		]
	},
	{
		id: "call_kalender_geist",
		title: "Frau Brandt (Vertriebsinnendienst)",
		text: "'In meinem Kalender steht jeden Dienstag um 14 Uhr ein Termin namens \"Abstimmung\". Ohne Ort, ohne Beschreibung, ohne Organisator. Ich kann ihn nicht löschen. Er ist einfach da.'\n\nEr steht bei siebzehn Personen im Kalender. Seit 2021.",
		opts: [
			{
				t: "Den Termin bei ihr allein ausblenden",
				m: 10, l: 0, a: 0, b: -5,
				r: "Ein Klick, das Problem ist für sie weg und für sechzehn andere nicht. Genau so entstehen Termine, die niemand mehr zuordnen kann, und du weißt das in dem Moment, in dem du es tust.",
				d: ["Dienstag, 14 Uhr", "In Frau Brandts Kalender steht seit Jahren ein Termin, den keiner kennt. Ich habe ihn bei ihr ausgeblendet. Sechzehn andere haben ihn noch. Einer davon bin ich, das habe ich beim Schließen gesehen."]
			},
			{
				t: "Die ganze Serie löschen",
				m: 15, l: -5, a: 0, b: 25,
				next: "path_geistertermin",
				r: "Du räumst auf. Am folgenden Dienstag um 14 Uhr sitzen vier Personen in einem Raum, weil sie den Termin nicht mehr im Kalender hatten, aber im Kopf. Zwei von ihnen halten diese Runde für das wichtigste Meeting der Woche.",
				d: ["Die ganze Serie", "Einen Termin gelöscht, der jeden Dienstag um 14 Uhr bei siebzehn Leuten steht. Er hieß 'Abstimmung' und hatte keinen Organisator. Der Kalender hat sofort gerechnet, es waren über zweihundert. Bei Frau Brandt hörte ich jemanden 'Endlich' sagen."]
			},
			{
				t: "'Gehen Sie einfach hin.'",
				m: 5, l: 10, a: -5, b: 5,
				r: "Sie geht hin. Der Raum ist leer. Sie bleibt zwanzig Minuten und schreibt anschließend ein Protokoll, weil sie Protokolle schreibt. Das Protokoll geht an siebzehn Personen.",
				d: ["Gehen Sie einfach hin", "Frau Brandt hat einen Termin im Kalender, den es nicht gibt. Gehen Sie hin, habe ich gesagt. Sie ging hin, blieb zwanzig Minuten und hat ein Protokoll geschrieben. 'Anwesend: Brandt.' Es ging an siebzehn Personen."]
			},
			{
				t: "Herausfinden, wer die Serie angelegt hat",
				m: 25, l: -10, a: 5, b: -5,
				r: "Der Organisator hat die Firma 2022 verlassen, sein Konto wurde deaktiviert, die Serie blieb. Du dokumentierst es und stellst fest, dass sich in vier Jahren niemand getraut hat zu fragen, worum es geht.",
				d: ["Der Organisator von 2022", "Herausgefunden, wer den Geistertermin am Dienstag angelegt hat. Er ist seit 2022 weg, der Termin blieb. Siebzehn Leute haben sich vier Jahre lang nicht getraut zu fragen. Auf seinem Profilbild winkt er."]
			}
		]
	},
	{
		id: "call_wlan_gast",
		char: "Gabi",
		title: "Gabi (Empfang)",
		text: "'Herr Müller, hier steht ein Besucher, der ins WLAN möchte. Ich habe ihm das Gästenetz genannt, aber er sagt, das sei zu langsam für seine Präsentation.'\n\nIm Hintergrund: 'Ich brauche nur kurz das richtige Netz.'",
		opts: [
			{
				t: "Ihm das interne Netz nennen, ist ja nur kurz",
				m: 5, l: 5, a: -5, b: 30,
				r: "Du gibst das interne Passwort durch. Er ist zufrieden, sein Rechner meldet sich brav im Firmennetz an, und danach hat ein Gerät, das dir niemals gehört hat, eine Adresse in deinem Netz. Für immer, denn er wird wiederkommen.",
				d: ["Nur ganz kurz", "Einem Besucher das interne WLAN gegeben, das Gästenetz war ihm zu langsam. Nur kurz. Sein Rechner heißt 'DESKTOP-GAST-ALT' und steht jetzt in meiner Liste zwischen dem Kopierer und dem Kühlschrank."]
			},
			{
				t: "Gabi entscheiden lassen",
				m: 5, l: 10, a: -5, b: 5,
				rep: { "Gabi": -5 },
				r: "Du sagst, sie solle machen, was sie für richtig hält. Sie hält es für richtig, ihn abzuweisen, und tut das mit einer Freundlichkeit, gegen die kein Argument ankommt. Beschweren wird er sich trotzdem — bei dir.",
				d: ["Gabi entscheidet", "Ein Besucher wollte ins richtige WLAN, und ich habe Gabi entscheiden lassen. Sie hat Nein gesagt, so freundlich, dass er sich bedankt hat. Erst im Aufzug fiel ihm auf, dass er sich beschweren wollte. Er rief dann mich an."]
			},
			{
				t: "Den Zettel mit den Gästedaten durchgeben",
				req: "wifi_note",
				m: 5, l: 0, a: 0, b: -5,
				rep: { "Gabi": 5 },
				r: "Du liest Gabi die Gästedaten vom Zettel vor, sie gibt sie weiter, fertig. Das Gästenetz ist genau so langsam, wie es sein soll, und die Präsentation läuft trotzdem.",
				d: ["So langsam, wie es soll", "Gabi am Telefon die Gästedaten vorgelesen, für einen Besucher mit einer Präsentation. Das Gästenetz ist langsam, das soll so. Die erste Folie kam in drei Teilen. Er hat jeden einzeln erläutert."]
			},
			{
				t: "Fragen, was er präsentieren will",
				m: 10, l: 0, a: 5, b: -5,
				r: "Er will ein Video aus einer Cloud abspielen, die niemand hier kennt. Ihr einigt euch auf den Beamer und eine Datei vom Stick. Es dauert zwei Minuten und funktioniert seit dreißig Jahren.",
				d: ["Vom Stick", "Ein Besucher wollte unser WLAN, um ein Video aus einer Cloud zu zeigen. Haben Sie es auf einem Stick, habe ich gefragt. Er hatte es auf einem Stick. Er sah ihn an, als hätte ich ihn ihm gerade geschenkt."]
			}
		]
	},

	{
		id: "call_werner_blind",
		reqStory: "path_werner_blind",
		title: "Privatanruf: Schwiegerpapa Werner",
		text: "'JÜRGEN! Es hat geklappt! Ich bin jetzt in dieser Gruppe!'\n\nEr ist in einer Gruppe. Sie heißt 'Nachbarschaft Ostweg – KEINE POLITIK'. Er hat sie selbst gegründet. Sie hat 214 Mitglieder.\n\n'Und die schreiben alle so schnell! Kannst du das langsamer stellen?'",
		opts: [
			{
				t: "'Verlass die Gruppe einfach.'",
				m: 5, l: 0, a: 10, b: 0,
				r: "'Verlassen? Die haben mich zum Verwalter gemacht!' Er sagt das wie einen Rang. Das Gespräch endet damit, dass er die Gruppe behält und du das Thema.",
				d: ["Verwalter", "Werner hat eine Nachbarschaftsgruppe mit 214 Leuten, das kommt von dem, was wir {since} installiert haben. Verlass sie doch, habe ich gesagt. 'Die haben mich zum Verwalter gemacht!' Er hat das Wort zweimal gesagt, beim zweiten Mal langsamer."]
			},
			{
				t: "Ehrlich sagen, dass du beim letzten Mal nicht zugehört hast",
				m: 15, l: -5, a: -10, b: 5,
				r: "Du gibst zu, dass du damals nur 'Mhm' gesagt hast. Werner ist kurz still und lacht dann so laut, dass es im Nachbarbüro zu hören ist. 'Das macht der Enkel auch immer.' Ihr telefoniert seitdem öfter.",
				d: ["Das macht der Enkel auch", "Werner gestanden, dass ich beim letzten Mal nur 'Mhm' gesagt habe. Er war kurz still und hat dann so gelacht, dass Holger herübersah. Der Enkel mache das auch immer. Wir haben noch eine halbe Stunde telefoniert, ohne Kopfhörer."]
			},
			{
				t: "Wieder die Kopfhörer aufsetzen",
				req: "headphones",
				m: 25, l: 20, a: -15, b: 10,
				r: "Du machst es genauso wie beim letzten Mal. Es funktioniert genauso gut. Am Ende ist er zufrieden, du bist entspannt, und irgendwo im Ostweg passiert etwas, wovon du nie erfahren wirst.",
				d: ["Wieder Mhm", "Werner war dran, wegen einer Gruppe im Ostweg, und ich hatte die Kopfhörer auf. Mhm. Mhm. Klick da mal drauf. Am Ende hat er sich herzlich bedankt und gesagt, er mache es dann genau so. Was, weiß ich nicht."]
			},
			{
				t: "Ihm zeigen, wie man Gruppen stummschaltet",
				m: 20, l: 5, a: -5, b: 15,
				r: "Zwanzig Minuten, in denen du dreimal erklärst, wo 'das Glöckchen mit dem Strich' ist. Danach ist Ruhe im Ostweg. Renate ruft am Abend an und bedankt sich bei dir, was Werner nie tun würde.",
				d: ["Das Glöckchen mit dem Strich", "Meinem Schwiegervater gezeigt, wie man eine Gruppe stummschaltet. Zwanzig Minuten, dreimal das Glöckchen mit dem Strich. Danach war Ruhe im Ostweg. Abends rief Renate an und sagte nur: 'Danke dir.'"]
			}
		]
	},
	{
		id: "call_plomp_tape",
		reqStory: "path_plomp_tape",
		title: "Frau Plomp (Kundenbetreuung)",
		text: "'Der Getränkehalter hält jetzt wunderbar, danke nochmal. Aber ich habe hier eine CD von der Schulung, die soll ich einlegen. Wo mache ich das?'\n\nDie einzige Öffnung dafür ist mit Panzertape zugeklebt. Von dir.",
		opts: [
			{
				t: "Das Tape abziehen und es ihr erklären",
				m: 15, l: -5, a: 5, b: -5,
				r: "Du ziehst das Tape ab, die Lade fährt heraus, und Frau Plomp betrachtet das Ganze mit dem Gesichtsausdruck eines Menschen, der gerade betrogen wurde. 'Das ist ja doch ein Loch.' Ihr sprecht nie wieder darüber.",
				d: ["Das ist ja doch ein Loch", "Bei Frau Plomp das Tape vom CD-Laufwerk abgezogen, das ich {since} daraufgeklebt hatte. Sie sollte eine CD einlegen. Die Lade fuhr heraus. Sie hat hineingesehen und dann zu mir, und ihre Tasse stand daneben und dampfte."]
			},
			{
				t: "Den Inhalt der CD auf ein Netzlaufwerk kopieren",
				m: 20, l: -10, a: 0, b: -10,
				r: "Du holst die CD, kopierst die Schulungsunterlagen auf das Laufwerk und schickst ihr den Link. Sie druckt die Unterlagen aus. Alle vierhundert Seiten. Der Drucker im dritten Stock hat den Rest des Tages zu tun.",
				d: ["Vierhundert Seiten", "Frau Plomps Schulungs-CD kopiert, weil ihr Laufwerk zugeklebt ist, von mir. Ich habe ihr den Link geschickt. Sie hat alles ausgedruckt, vierhundert Seiten. Auf der ersten steht: 'Papierloses Arbeiten'."]
			},
			{
				t: "'Legen Sie sie einfach oben drauf.'",
				m: 5, l: 15, a: -5, b: 10,
				r: "Sie legt die CD auf das Gehäuse. Es passiert nichts, was sie zu der Bemerkung veranlasst, moderne Technik sei eben nicht mehr das, was sie mal war. Widersprechen wäre in dieser Lage unklug.",
				d: ["Einfach oben drauf", "Frau Plomp sollte eine CD einlegen, und die Öffnung ist zugeklebt. Legen Sie sie oben drauf, habe ich gesagt. Es passierte nichts. Moderne Technik sei nicht mehr, was sie war, sagte sie. Die Tasse steht jetzt auf der CD, es passt genau."]
			}
		]
	},
	{
		id: "call_bernd_rechner",
		reqStory: "path_bernd_rechner",
		char: "Frau Elster",
		title: "Frau Elster (Buchhaltung)",
		text: "'Herr Müller. Auf einer frischen Rechnungsfreigabe steht als Bearbeiter ein Name, der seit Februar nicht mehr im Haus ist.'\n\nDer neue Kollege sitzt an Detlefs Rechner. Mit Detlefs Anmeldung. Mit Detlefs Freigaberechten.",
		opts: [
			{
				t: "Sofort ein eigenes Konto einrichten",
				m: 25, l: -10, a: 5, b: -15,
				rep: { "Frau Elster": 10 },
				r: "Du legst in einer halben Stunde nach, was du von Anfang an hättest anlegen sollen, und sperrst das alte Konto. Frau Elster vermerkt die Sperrung im Protokoll und schreibt daneben: 'Zeitnah behoben.' Das ist ihr höchstes Lob.",
				d: ["Zeitnah behoben", "Der neue Kollege gibt Rechnungen als Detlef frei, und Detlef ist seit Februar weg. Ich habe ihm ein eigenes Konto gebaut. 'Zeitnah behoben', schrieb Frau Elster daneben, mit Uhrzeit. Er hat gefragt, ob er das Hintergrundbild behalten darf."]
			},
			{
				t: "Die Freigaben aus dem alten Konto entfernen",
				m: 15, l: -5, a: 0, b: -5,
				r: "Du nimmst die Rechte weg, das Konto bleibt. Der neue Kollege arbeitet weiter unter Detlefs Namen, kann aber nichts mehr freigeben. Ein Zwischenzustand, der erfahrungsgemäß drei Jahre hält.",
				d: ["Halb Detlef", "Der Neue im Vertrieb arbeitet unter Detlefs Namen, ich habe ihm nur die Freigaben genommen. Frau Elster hatte es bemerkt. Heute hat jemand auf dem Flur 'Detlef!' gerufen, und er hat sich umgedreht."]
			},
			{
				t: "'Der Rechner war ja noch eingerichtet.'",
				m: 5, l: 10, a: 5, b: 25,
				rep: { "Frau Elster": -10 },
				r: "Du erklärst, dass es praktisch war. Sie wiederholt das Wort 'praktisch' einmal, sehr langsam. Der Vorgang liegt ab morgen als Ausdruck bei der Geschäftsleitung, ordentlich abgeheftet.",
				d: ["Praktisch", "Frau Elster wollte wissen, warum Detlef Rechnungen freigibt, der seit Februar nicht mehr hier ist. Es war praktisch, habe ich gesagt. 'Prak-tisch', wiederholte sie. Dann hörte ich den Locher."]
			},
			{
				t: "Fragen, warum Detlefs Konto noch aktiv ist",
				m: 10, l: 0, a: 10, b: 10,
				r: "Weil niemand die Abmeldung geschickt hat. Die Abmeldung schickt die Personalabteilung. Die Personalabteilung wartet auf die Bestätigung der IT. Auf die Bestätigung wartet sie seit Februar.",
				d: ["Seit Februar", "Warum ist Detlefs Konto noch aktiv, habe ich gefragt. Die Personalabteilung wartet auf die IT. Die IT wartet auf die Personalabteilung. Frau Elster hat es auf ein Blatt gemalt, zwei Kästchen und zwei Pfeile, und es mir herübergeschickt."]
			}
		]
	},
	{
		id: "call_geistertermin",
		reqStory: "path_geistertermin",
		title: "Frau Brandt (Vertriebsinnendienst)",
		text: "'Vier Leute aus der alten Verteilerliste haben gemerkt, dass der Termin weg ist, und einen neuen angelegt. Er heißt \"Abstimmung (neu)\" und geht an dreiundzwanzig Personen. Sie haben mich in cc gesetzt und schreiben, die IT habe den alten versehentlich gelöscht.'\n\nVersehentlich war es nicht.",
		opts: [
			{
				t: "Richtigstellen, dass die Serie verwaist war",
				m: 15, l: -5, a: 10, b: -5,
				r: "Du antwortest allen dreiundzwanzig sachlich, dass der Organisator die Firma 2022 verlassen hat. Zwei Leute bedanken sich, einer widerspricht, und der Termin bleibt trotzdem bestehen. Er hat jetzt eine Geschichte, und das reicht.",
				d: ["Er hat jetzt eine Geschichte", "Dreiundzwanzig Leuten geschrieben, dass ihr Dienstagstermin seit Jahren niemandem gehört, ich hatte ihn {since} gelöscht. Zwei haben sich bedankt. Einer schrieb, das sei Ansichtssache. Der neue heißt 'Abstimmung (neu)'."]
			},
			{
				t: "Anbieten, an der Runde teilzunehmen",
				m: 20, l: -5, a: 15, b: -10,
				r: "Du gehst einmal hin. Es geht vierzig Minuten um Zuständigkeiten, dann zwanzig Minuten um den Kaffee. Am Ende bittet man dich, künftig regelmäßig zu kommen, weil deine Anwesenheit die Runde aufgewertet habe.",
				d: ["Einmal hingegangen", "Weil ich ihren Termin gelöscht habe, bin ich zur 'Abstimmung (neu)' gegangen. Vierzig Minuten Zuständigkeiten, zwanzig Minuten Kaffee. Ich hätte die Runde aufgewertet. Ein Namensschild lag schon da, gedruckt."]
			},
			{
				t: "Nichts sagen, der Termin ist harmlos",
				m: 5, l: 10, a: -5, b: 5,
				r: "Du lässt es laufen. Die Runde tagt seitdem wieder jeden Dienstag um 14 Uhr, produziert Protokolle und wird im nächsten Jahr in der Organisationsübersicht auftauchen. Irgendwann wird jemand fragen, wer das eingeführt hat.",
				d: ["Abstimmung (neu)", "Den Geistertermin am Dienstag gibt es wieder, mit dreiundzwanzig Leuten, und in der Einladung steht, die IT habe sich vertan. Ich lasse es. Um vierzehn Uhr hörte man, wie viele Stühle gleichzeitig gerückt wurden."]
			}
		]
	},
	{
		id: "call_petzold_handbuch",
		reqStory: "path_petzold_handbuch",
		title: "Herr Petzold (Qualitätssicherung)",
		text: "'Wegen der Scannerei. Ich habe das digitale Handbuch gefunden, das Sie meinten. Es ist von 2019. Meins ist von 2023. Ich habe nämlich seitdem Änderungen von Hand eingetragen.'\n\nAuf Papier. In einem Ordner. Als einzige Fassung.",
		opts: [
			{
				t: "Ihm zeigen, wie man Änderungen digital nachverfolgt",
				m: 20, l: -10, a: 5, b: -10,
				r: "Er ist ehrlich beeindruckt, dass ein Dokument sich merkt, wer was wann geändert hat. Dass er das seit 2019 hätte haben können, sagst du nicht. Er kommt selbst darauf und wird sehr still.",
				d: ["Er wurde sehr still", "Herrn Petzold gezeigt, dass ein Dokument sich merkt, wer wann was geändert hat. Er trägt seit 2019 alles von Hand ein. Er hat 'Aha' gesagt, dann lange nichts. Dann hat er seinen Bleistift in die Hemdtasche gesteckt, tief hinein."]
			},
			{
				t: "Vorschlagen, den Ordner einzuscannen",
				m: 10, l: 5, a: 0, b: 10,
				r: "Du schlägst genau das vor, was die Warteschlange zum Überlaufen gebracht hat. Er tut es. Diesmal in Graustufen, immerhin. Die Datei liegt danach neben dem Dokument von 2019, und niemand weiß mehr, welche gilt.",
				d: ["In Graustufen", "Herr Petzold hat sein Handbuch mit den Randnotizen gescannt, der ganze Ordner, auf meinen Vorschlag. In Grau. Jetzt gibt es drei Fassungen. Er hat sie 'alt', 'neu' und 'wirklich' genannt, und ich musste an etwas denken."]
			},
			{
				t: "'Dann ist Ihre Fassung eben die gültige.'",
				m: 5, l: 15, a: -5, b: 5,
				r: "Du erklärst den Papierordner zur führenden Fassung. Das ist bequem, ehrlich und aus Sicht der nächsten Zertifizierung eine Katastrophe. Aber bis dahin ist es noch lang.",
				d: ["Die gültige Fassung", "Gültig ist ab jetzt der Papierordner von Herrn Petzold, habe ich gesagt. Es gibt ihn einmal. Er hat ihn mit beiden Händen genommen und getragen wie eine Torte. Dann kam er zurück und fragte, ob er ihn nachts mitnehmen soll."]
			},
			{
				t: "Anbieten, die Änderungen einzupflegen",
				m: 30, l: -15, a: 0, b: -15,
				r: "Ihr geht die Randnotizen von vier Jahren durch und übertragt sie ins Dokument. Es dauert ewig und ist die erste Handlung seit Monaten, die eine Fassung erzeugt hat, hinter der niemand mehr zurückmuss.",
				d: ["Die Randnotizen", "Mit Herrn Petzold vier Jahre Randnotizen ins Handbuch übertragen. Er las vor, ich tippte. Seite 211 hatte einen Kaffeefleck, und er wusste noch, von wann. Es war dunkel, als wir das Licht anmachten."]
			}
		]
	},
	{
		id: "call_bildschirm_gedreht",
		title: "Herr Adler (Einkauf)",
		text: "'Alles steht auf dem Kopf. Der ganze Bildschirm. Ich habe nur die Tastatur sauber gemacht.'\n\nEr hat beim Wischen eine Tastenkombination erwischt, die es seit zwanzig Jahren gibt und die niemand je gebraucht hat.",
		opts: [
			{
				t: "Nachfragen, womit er sauber gemacht hat",
				m: 10, l: 0, a: 10, b: -5,
				r: "Mit Glasreiniger. Direkt aufgesprüht. Auf die Tastatur. Das gedrehte Bild ist damit das kleinste der beiden Probleme, und das zweite meldet sich in etwa vier Tagen.",
				d: ["Glasreiniger", "Bei Herrn Adler steht das Bild auf dem Kopf, er hat die Tastatur geputzt. Womit, habe ich gefragt. Mit Glasreiniger, direkt darauf. Das Bild habe ich wieder umgedreht. Das L geht noch, sagte er, die anderen kommen und gehen."]
			},
			{
				t: "Die Tastenkombination durchsagen",
				m: 5, l: 0, a: 0, b: 0,
				r: "Strg, Alt, Pfeil nach oben. Ein Tastendruck, zwei Sekunden, erledigt. Er ist enttäuscht, dass es so einfach war, und du weißt genau, dass er das gleich jemandem vorführen wird.",
				d: ["Strg, Alt, Pfeil nach oben", "Herrn Adler das Bild wieder richtig herum gedreht, drei Tasten, durchs Telefon. Er war enttäuscht. Zehn Minuten später rief sein Nachbar an, bei dem stand es jetzt auf dem Kopf, und Herr Adler lachte im Hintergrund."]
			},
			{
				t: "Hingehen und es umstellen",
				m: 15, l: -10, a: 5, b: -5,
				r: "Du gehst hoch, drehst das Bild zurück und deaktivierst die Tastenkombination gleich mit. Auf dem Rückweg fragen dich zwei Leute, ob du bei ihnen auch mal schauen könntest.",
				d: ["Können Sie bei mir auch mal", "Zu Herrn Adler hinaufgegangen, sein Bild stand auf dem Kopf. Eine Minute. Zurück habe ich eine Stunde gebraucht. Einer hatte einen quietschenden Stuhl, und ich habe ihn geölt, ich weiß auch nicht."]
			},
			{
				t: "Ihn den Bildschirm drehen lassen",
				m: 10, l: 10, a: -10, b: 5,
				r: "Du schlägst vor, er könne den Monitor am Standfuß drehen. Er tut es tatsächlich. Er arbeitet zwei Stunden an einem hochkant stehenden, um 180 Grad gedrehten Bildschirm, bevor jemand vorbeikommt und fragt.",
				d: ["Am Standfuß", "Der Bildschirm von Herrn Adler zeigte alles verkehrt herum, und ich habe gesagt, er soll den Monitor umdrehen. Er hat ihn umgedreht. Zwei Stunden saß er davor, der Fuß ragte nach oben, und er hatte seinen Kalender daran gehängt."]
			}
		]
	},
	{
		id: "call_maus_akku",
		char: "Kevin",
		title: "Kevin (Azubi)",
		text: "'Ich hab hier fünf Mäuse aus dem Schrank, die alle nicht gehen. Die sind alle kaputt. Sollen wir neue bestellen?'\n\nEs sind Funkmäuse. Der Schrank ist die Fundgrube für Geräte, die jemand abgegeben hat, weil sie 'nicht mehr gingen'.",
		opts: [
			{
				t: "Nachbestellen, ist einfacher",
				m: 5, l: 15, a: -5, b: 15,
				r: "Du bestellst fünf neue Mäuse. Frau Elster fragt schriftlich nach, warum eine Abteilung mit zwei Personen im laufenden Jahr dreiundzwanzig Mäuse verbraucht hat. Eine gute Antwort darauf gibt es nicht.",
				d: ["Dreiundzwanzig Mäuse", "Kevin hatte fünf kaputte Mäuse, und ich habe fünf neue bestellt. Frau Elster fragte schriftlich, wie zwei Leute dreiundzwanzig Mäuse im Jahr verbrauchen. Ich habe unter den Tisch gesehen, da lagen noch zwei."]
			},
			{
				t: "Mit ihm den ganzen Schrank durchgehen",
				m: 35, l: -20, a: 5, b: -15,
				rep: { "Kevin": 10 },
				r: "Ihr braucht über eine halbe Stunde und findet dabei zwei funktionierende Tastaturen, ein Netzteil, das seit 2019 gesucht wird, und einen Karton mit Kabeln für Geräte, die es nicht mehr gibt. Der Schrank ist jetzt ein Lager statt eines Friedhofs.",
				d: ["Der ganze Schrank", "Mit Kevin den Schrank ausgeräumt, wegen fünf Mäusen, die nicht gingen. Es fehlten Batterien. Ganz hinten lag das Netzteil, das wir seit 2019 suchen, mit meinem eigenen Zettel: 'NICHT VERLEGEN'."]
			},
			{
				t: "'Kaputt ist kaputt, wegwerfen.'",
				m: 5, l: 5, a: 0, b: 10,
				rep: { "Kevin": -5 },
				r: "Kevin entsorgt fünf funktionierende Mäuse, weil du es gesagt hast. Er würde alles entsorgen, was du sagst, und genau darin liegt das Problem mit Sätzen, die man nebenbei sagt.",
				d: ["Kaputt ist kaputt", "Fünf Mäuse gingen nicht, und ich habe zu Kevin gesagt: wegwerfen. Er hat sie weggeworfen. Beim Hinausgehen fiel eine vom Stapel, das Fach ging auf, und es war leer. Kevin hat es nicht gesehen."]
			},
			{
				t: "Ihn Batterien einlegen lassen",
				m: 10, l: -5, a: 0, b: -5,
				rep: { "Kevin": 5 },
				r: "Vier von fünf Mäusen leben. Kevin ist so begeistert, als hätte er sie selbst gebaut, und schreibt die Erkenntnis in das Wiki, das er neuerdings führt. Der Eintrag heißt 'Batterien'.",
				d: ["Batterien", "Kevin hielt fünf Mäuse für kaputt, und ich habe ihm Batterien gegeben. Vier leben. Er hat es in sein Wiki geschrieben, Überschrift: 'Batterien'. Der Eintrag ist zwei Seiten lang und hat ein Fazit."]
			}
		]
	},
	{
		id: "call_teams_immer_gelb",
		title: "Frau Kirchner (Auftragsbearbeitung)",
		text: "'Mein Status springt ständig auf Gelb, obwohl ich am Platz bin. Mein Abteilungsleiter hat mich schon zweimal darauf angesprochen.'\n\nSie ist am Platz. Sie liest gerade Verträge auf Papier, weil das ihr Beruf ist.",
		opts: [
			{
				t: "Die Zeit bis zur Abwesenheit hochsetzen",
				m: 10, l: -5, a: 0, b: 5,
				r: "Du setzt die Schwelle von fünf auf dreißig Minuten. Das Problem ist weg, und die Frage, warum jemand seine Mitarbeiter an einem Farbpunkt misst, bleibt unbeantwortet im Raum stehen.",
				d: ["Dreißig Minuten", "Frau Kirchners Punkt wird gelb, wenn sie Verträge auf Papier liest, und ihr Chef fragt dann nach. Ich habe die Zeit auf dreißig Minuten gestellt. Sie liest jetzt mit der Uhr daneben. Das längste sind siebenundzwanzig Seiten."]
			},
			{
				t: "Ihr ein Programm einrichten, das Aktivität simuliert",
				m: 15, l: 5, a: -5, b: 20,
				r: "Du installierst ein winziges Werkzeug, das alle vier Minuten den Mauszeiger um einen Pixel bewegt. Sie ist ab sofort permanent grün, immer erreichbar und für ihren Abteilungsleiter ein Vorbild.",
				d: ["Ein Pixel", "Frau Kirchner ist jetzt immer grün, bei ihr läuft ein kleines Programm, alle vier Minuten ein Pixel. Ihr Chef hat sie in der Runde als Beispiel genannt. Sie war gerade beim Zahnarzt."]
			},
			{
				t: "Mit dem Abteilungsleiter sprechen",
				m: 20, l: -10, a: 15, b: 10,
				rep: { "Chantal": 5 },
				r: "Du erklärst ihm, dass der Punkt keine Anwesenheit misst, sondern Tastenanschläge. Er hört zu, nickt und sagt: 'Und wie mess ich es dann?' Auf diese Frage hat auch die IT keine Antwort.",
				d: ["Und wie mess ich es dann?", "Mit Frau Kirchners Chef über den gelben Punkt gesprochen. Er zeigt Tastenanschläge an, sonst nichts. 'Und wie mess ich es dann?' Durch die Glasscheibe sahen wir sie beide lesen, und sie blätterte um."]
			},
			{
				t: "'Bewegen Sie ab und zu die Maus.'",
				m: 5, l: 10, a: 0, b: 5,
				r: "Der Rat ist so praktisch wie entwürdigend, und ihr wisst das beide. Sie bedankt sich trotzdem und legt auf. Ab morgen liegt bei ihr ein Kugelschreiber quer unter der Maus, der langsam wegrollt.",
				d: ["Ab und zu die Maus", "Bewegen Sie ab und zu die Maus, habe ich Frau Kirchner geraten, damit ihr Punkt grün bleibt. Sie hat sich bedankt. Ich kam später vorbei. Sie las, und mit dem linken Fuß zog sie an einer Schnur."]
			}
		]
	},
	{
		id: "call_falle_rueckruf",
		title: "Ihre eigene Durchwahl",
		text: "'Guten Tag, hier ist noch einmal der Support. Wir hatten vorhin telefoniert wegen der Störung.'\n\nIhr hattet nicht telefoniert. Auf dem Display steht deine eigene Durchwahl.",
		opts: [
			{
				t: "Mitspielen und Zeit schinden",
				m: 25, l: 10, a: -10, b: 5,
				r: "Du hältst ihn zwanzig Minuten hin, erfindest Systemnamen und lässt ihn Wartezeiten aussitzen. Es macht großen Spaß und bringt keinerlei Erkenntnis, außer dass er sehr geduldig ist. Geduld ist bei diesen Leuten Berufsvoraussetzung.",
				d: ["Zwanzig Minuten Wartemusik", "Der 'Support' rief von meiner eigenen Durchwahl an, und ich habe ihn zwanzig Minuten beschäftigt. Einmal habe ich ihn in die Warteschleife gelegt, ich habe sie selbst gesungen. Er hat gewartet."]
			},
			{
				t: "Den Fernzugriff freigeben, klingt echt",
				m: 15, l: -5, a: -5, b: 35,
				r: "Du gibst die Sitzung frei. Er bedankt sich, arbeitet vier Minuten sichtbar an Einstellungen und zwei Minuten unsichtbar an etwas anderem. Was in diesen zwei Minuten passiert ist, wirst du erst nächste Woche verstehen.",
				d: ["Vier Minuten sichtbar", "Der Support wollte auf meinen Rechner, wegen der Störung, und ich habe ihn gelassen. Er war höflich und schnell. Zwei Minuten lang war das Bild schwarz. Danach stand der Mauszeiger nicht mehr da, wo ich ihn gelassen hatte."]
			},
			{
				t: "Fragen, um welche Störung es geht",
				m: 10, l: 0, a: 10, b: 0,
				r: "Er beschreibt eine Störung, die es überall geben könnte, in Worten, die überall passen. Als du nach einer Ticketnummer fragst, nennt er eine mit dem falschen Format. Danach ist die Leitung tot.",
				d: ["Welche Störung?", "Auf dem Display stand meine eigene Nummer, und eine Stimme sagte, es gehe um die Störung. Welche, habe ich gefragt. Die mit dem Netz. Seine Ticketnummer hatte Buchstaben, unsere haben nie welche. Dann hat er aufgelegt, als ich."]
			},
			{
				t: "Auflegen und die Zentrale informieren",
				m: 10, l: 0, a: 5, b: -10,
				rep: { "Gabi": 5 },
				r: "Du legst auf und sagst Gabi Bescheid. Sie hängt binnen zehn Minuten einen Zettel an die Empfangstheke, auf dem steht, wie eine gefälschte Rufnummer aussieht. Es ist der wirksamste Aushang in der Geschichte dieses Hauses.",
				d: ["Der Zettel an der Theke", "Ich habe mich selbst angerufen, laut Display, und mich als Support ausgegeben. Aufgelegt, dann Gabi Bescheid gesagt. An der Theke hängt jetzt ein Zettel: 'Wenn Sie sich selbst anrufen: nicht drangehen.' Drei Ausrufezeichen."]
			}
		]
	},
	{
		id: "call_drucker_konfetti",
		char: "Gabi",
		title: "Gabi (Empfang)",
		text: "'Der große Drucker wirft die Blätter nur noch in Schnipseln aus. Es sieht aus wie Konfetti. Soll ich das aufsammeln?'\n\nDer große Drucker hat keinen Schredder. Der Schredder steht daneben.",
		opts: [
			{
				t: "'Sammeln Sie es auf, ich komme später.'",
				m: 5, l: 15, a: 0, b: 5,
				rep: { "Gabi": -5 },
				r: "Gabi sammelt eine halbe Stunde lang Konfetti aus einem Gerät, das genau dafür gebaut wurde. Als du später kommst, ist der Behälter leer und das Missverständnis vollständig gefestigt.",
				d: ["Sammeln Sie es auf", "Der große Drucker wirft nur noch Schnipsel aus, sagte Gabi. Sammeln Sie es auf, habe ich gesagt. Eine halbe Stunde lang hat sie den Schredder ausgeleert. Sie hatte alles nach Farbe sortiert, als ich kam."]
			},
			{
				t: "Fragen, wo genau sie das Papier hineingelegt hat",
				m: 5, l: 0, a: 0, b: -5,
				rep: { "Gabi": 5 },
				r: "In den Schredder. Es sind zwei baugleiche graue Kästen nebeneinander, und der Aufkleber am Schredder ist vor Jahren abgefallen. Ihr lacht beide, und du bringst am Nachmittag einen neuen Aufkleber vorbei.",
				d: ["Zwei graue Kästen", "Gabi hat eine Stunde lang in den Schredder gedruckt, er steht neben dem Drucker und sieht genauso aus. Wo haben Sie das Papier hineingelegt, habe ich gefragt. Sie wurde still, und dann mussten wir beide lachen. Es war die Urlaubsliste."]
			},
			{
				t: "Hingehen und nachsehen",
				m: 15, l: -10, a: 5, b: -5,
				rep: { "Gabi": 5 },
				r: "Du läufst runter und stehst vor zwei grauen Kästen, von denen einer voller Papierschnipsel ist. Die Diagnose dauert vier Sekunden, der Weg dorthin vierzehn Minuten. So sieht dieser Beruf meistens aus.",
				d: ["Vier Sekunden", "Hinuntergegangen, weil der Drucker am Empfang Konfetti macht. Vierzehn Minuten Weg, der Aufzug war voll. Da standen zwei graue Kästen, und einer war der Schredder. Gabi hatte noch Schnipsel im Haar."]
			}
		]
	},
	{
		id: "call_lena_bewerbung",
		title: "Praktikantin Lena",
		text: "'Können Sie sich das kurz ansehen? Ich bewerbe mich für die Ausbildung hier und muss meinen Lebenslauf als PDF hochladen. Aber das Formular sagt immer, die Datei sei zu groß.'\n\nSie fragt dich, weil sie sonst niemanden fragen kann.",
		opts: [
			{
				t: "Fragen, warum sie sich hier bewirbt",
				m: 10, l: 0, a: 5, b: 0,
				r: "'Weil hier alle nett sind.' Sie sagt es ohne Ironie, und du stehst mit dem Hörer in der Hand da und überlegst, ob du widersprechen sollst. Du widersprichst nicht.",
				d: ["Weil hier alle nett sind", "Lena will hier eine Ausbildung machen, und ich habe sie gefragt, warum. 'Weil hier alle nett sind.' Ich hatte den Mund schon auf. Auf dem Flur schrie gerade jemand einen Kopierer an."]
			},
			{
				t: "'Dafür bin ich nicht zuständig.'",
				m: 2, l: 10, a: 0, b: 0,
				r: "Formal richtig. Sie entschuldigt sich für die Störung, legt auf und lädt am Abend von zu Hause hoch. Die Bewerbung kommt an. Angenommen wird sie trotzdem nicht, und du wirst nie erfahren, ob das zusammenhängt.",
				d: ["Nicht zuständig", "Lena hat mich gefragt, ob ich mir ihre Bewerbung ansehe, die Datei sei zu groß. Dafür bin ich nicht zuständig, habe ich gesagt. Sie hat sich entschuldigt. Ich habe das Ticketsystem geöffnet und wieder zugemacht, es war keins da."]
			},
			{
				t: "Die Datei verkleinern und hochladen",
				m: 15, l: -5, a: 0, b: -5,
				r: "Sie hat den Lebenslauf eingescannt statt exportiert, in 600 dpi, in Farbe. Zwei Minuten Arbeit, und die Bewerbung ist raus. Sie sagt dreimal danke und einmal 'ich schulde Ihnen was', was sie ernst meint.",
				d: ["Sechshundert dpi", "Lenas Bewerbung war zu groß fürs Formular, eingescannt, in Farbe, mit Schatten vom Daumen. Zwei Minuten. Jetzt ist sie abgeschickt. Unter 'Besondere Kenntnisse' stand: 'Ich weiß, wie man aus dem Keller kommt.'"]
			},
			{
				t: "Ihr zeigen, wie es geht, statt es zu machen",
				m: 25, l: -10, a: 5, b: -10,
				r: "Du erklärst Auflösung, Dateigrößen und warum ein Bild von Text kein Text ist. Sie versteht es beim zweiten Anlauf und lädt selbst hoch. Das ist die einzige Art von Hilfe, die beim nächsten Mal noch wirkt.",
				d: ["Beim zweiten Anlauf", "Lena erklärt, warum ein Bild von Text kein Text ist, für ihre Bewerbung. Beim zweiten Mal hatte sie es. Sie hat selbst auf 'Hochladen' gedrückt und dabei die Augen zugemacht."]
			}
		]
	},
	{
		id: "call_update_mittag",
		title: "Herr Kunz (Lager)",
		text: "'Der Rechner hier im Lager macht seit einer Stunde ein Update. \"Bitte nicht ausschalten.\" Ich kann nichts einbuchen. Die Lieferung steht auf dem Hof.'\n\nDer Rechner im Lager läuft rund um die Uhr und wurde deshalb seit vierzehn Monaten nicht neu gestartet.",
		opts: [
			{
				t: "Ihn auf Papier buchen lassen",
				m: 10, l: 0, a: 0, b: -5,
				r: "Er notiert die Lieferung auf einem Lieferschein und trägt sie nach. Es ist der einzige Vorgang des Tages, der ohne Strom auskommt, und er dauert elf Minuten statt einer Stunde.",
				d: ["Auf Papier", "Der Rechner im Lager macht ein Update, und auf dem Hof stand eine Lieferung. Schreiben Sie es auf, habe ich zu Herrn Kunz gesagt. Elf Minuten. Er hatte noch einen Block von früher, mit Durchschlag, und roch daran."]
			},
			{
				t: "Warten und alle zwanzig Minuten nachschauen",
				m: 30, l: 10, a: 10, b: 0,
				r: "Das Update braucht insgesamt zwei Stunden und siebzehn Minuten. Du hast in der Zeit dreimal nachgesehen und dabei jedes Mal denselben Balken bei 41 Prozent gefunden. Die Lieferung stand solange auf dem Hof.",
				d: ["Einundvierzig Prozent", "Das Update im Lager dauerte zwei Stunden und siebzehn Minuten. Dreimal war ich unten. Dreimal einundvierzig Prozent. Der Fahrer auf dem Hof hatte inzwischen einen Klappstuhl aufgestellt, er macht das öfter."]
			},
			{
				t: "Ihm das Ersatzgerät bringen",
				m: 25, l: -15, a: 0, b: -10,
				r: "Du schleppst ein Leihgerät ins Lager, meldest ihn an und die Buchungen laufen. Das Gerät bleibt dort. In vier Monaten wird jemand fragen, warum im Lager zwei Rechner stehen, und niemand wird es wissen.",
				d: ["Zwei Rechner im Lager", "Herrn Kunz ein Leihgerät ins Lager getragen, seiner hängt im Update. Er konnte sofort buchen. Als ich gehen wollte, stand auf dem Leihgerät schon ein Kaktus."]
			},
			{
				t: "'Einfach ausschalten, wird schon.'",
				m: 5, l: 10, a: -5, b: 20,
				r: "Er zieht den Stecker. Der Rechner startet nicht mehr. Was danach kommt, ist keine Störung mehr, sondern eine Neuinstallation, und die passiert nicht heute.",
				d: ["Einfach ausschalten", "Einfach ausschalten, habe ich zu Herrn Kunz gesagt, als sein Rechner ein Update machte. Bitte nicht ausschalten, stand da. Er hat den Stecker gezogen. Jetzt steht nichts mehr da, und er hält den Stecker noch in der Hand."]
			}
		]
	},

	{
		id: "call_kevin_formatiert",
		reqStory: "path_kevin_formatiert",
		char: "Kevin",
		title: "Kevin (Azubi)",
		text: "'Ich hab neu aufgesetzt, wie du gesagt hast! War gar nicht so schwer.'\n\nPause.\n\n'Ich hab nur die Treiber noch nicht gefunden. Und das Netzwerk. Und das Programm für die Zeiterfassung. Aber Fortnite läuft.'",
		opts: [
			{
				t: "Nachfragen, wie er an das Installationsmedium kam",
				m: 10, l: 0, a: 10, b: 10,
				next: "path_kevin_rack",
				r: "Von einer Seite, die er über eine Suchmaschine gefunden hat. Die Datei hieß 'Windows_Original_2024_FINAL.iso'. Ihr habt beide ein Problem, aber nur einer von euch weiß gerade, welches.",
				d: ["Windows_Original_2024_FINAL", "Kevin hat seinen Rechner neu aufgesetzt, wie ich {since} gesagt habe. Woher hast du das Windows, habe ich gefragt. Aus dem Internet. Die Datei heißt 'FINAL', hat er gesagt, dann wird sie wohl fertig sein."]
			},
			{
				t: "Selbst hingehen und es sauber neu machen",
				m: 45, l: -25, a: 5, b: -15,
				rep: { "Kevin": 10 },
				r: "Du setzt den Rechner mit dem Firmenabbild neu auf, richtig lizenziert und mit allem drauf. Es kostet dich den halben Vormittag. Kevin sitzt daneben und schaut zu, und diesmal fragt er nach jedem Schritt, warum.",
				d: ["Noch einmal, diesmal richtig", "Kevins Rechner selbst neu gemacht, den halben Vormittag, er saß daneben. Bei jedem Schritt fragte er, warum. Beim elften wusste ich es auch nicht mehr und musste nachschlagen. Das hat ihm am besten gefallen."]
			},
			{
				t: "'Hauptsache es läuft.'",
				m: 5, l: 15, a: -5, b: 15,
				rep: { "Kevin": 5 },
				next: "path_kevin_rack",
				r: "Der Rechner läuft ohne Virenschutz, ohne Verschlüsselung und mit einem Betriebssystem unklarer Herkunft im Firmennetz. Kevin ist glücklich. Der Auditor, falls er je anruft, wird es weniger sein.",
				d: ["Hauptsache", "Fortnite läuft wieder auf Kevins Rechner, sonst fehlt ungefähr alles, auch der Virenschutz. Hauptsache, es läuft, habe ich gesagt. In der Ecke steht jetzt, das Windows sei nicht echt. Kevin hat ein Post-it darübergeklebt."]
			},
			{
				t: "Ihm die Treiberliste schicken und selbst machen lassen",
				m: 15, l: -5, a: 5, b: -5,
				rep: { "Kevin": 5 },
				next: "path_kevin_rack",
				r: "Du schickst ihm eine Liste und lässt ihn arbeiten. Er braucht drei Stunden und meldet danach stolz, dass alles läuft. Es läuft tatsächlich. Der Ton am Rechner fehlt, aber das merkt er erst nächsten Monat.",
				d: ["Eine Liste", "Kevin die Liste mit allen Treibern geschickt, er hatte seinen Rechner neu aufgesetzt. Drei Stunden. Dann rief er an, alles laufe. Ich habe ihn gebeten, mir etwas vorzuspielen. 'Was meinst du mit Ton?', fragte er."]
			}
		]
	},
	{
		id: "call_kevin_gerettet",
		reqStory: "path_kevin_gerettet",
		char: "Kevin",
		title: "Kevin (Azubi)",
		text: "'Du kriegst ja alles wieder hin. Ich hab meiner Mutter erzählt, dass du Daten aus dem Nichts zurückholen kannst.'\n\nPause.\n\n'Sie ist gleich unten am Empfang. Mit ihrem Laptop. Da sind Fotos von 2009 drauf.'",
		opts: [
			{
				t: "Ihm zeigen, wie er es selbst macht",
				m: 30, l: -15, a: 0, b: -5,
				rep: { "Kevin": 10 },
				r: "Ihr geht gemeinsam runter und du lässt ihn machen, während du danebenstehst. Er findet das lose Kabel selbst. Seine Mutter bedankt sich bei ihm, nicht bei dir, und Kevin ist an diesem Tag um zwei Zentimeter gewachsen.",
				d: ["Kevins Mutter", "Kevins Mutter saß mit ihrem Laptop am Empfang, es ging um Fotos von 2009. Ich habe Kevin machen lassen. Er fand das lose Kabel allein. Sie hat ihn umarmt, vor Gabi, und er hat mich über ihre Schulter angesehen."]
			},
			{
				t: "'Sag ihr, ich bin in einem Meeting.'",
				m: 5, l: 10, a: 0, b: 0,
				rep: { "Kevin": -10 },
				r: "Kevin geht runter und sagt es ihr. Sie fährt wieder nach Hause. Er erwähnt es nie wieder, aber er fragt dich in den nächsten Wochen auch nichts mehr, was er nicht unbedingt fragen muss.",
				d: ["In einem Meeting", "Ich bin in einem Meeting, sollte Kevin seiner Mutter sagen, sie wartete unten mit ihrem Laptop. Vom Fenster aus sah ich sie zum Auto gehen. Den Laptop hatte sie in eine Decke gewickelt."]
			},
			{
				t: "Kurz runtergehen und nachsehen",
				m: 25, l: -10, a: 5, b: 10,
				rep: { "Kevin": 10 },
				r: "Es ist ein Kabel, das nicht steckt, und eine Festplatte, die noch läuft. Zehn Minuten, danach weint Kevins Mutter am Empfang vor Erleichterung. Gabi sieht das alles und wird es weitererzählen.",
				d: ["Fotos von 2009", "Der Laptop von Kevins Mutter war nicht kaputt, ein Kabel steckte nicht. Alle Fotos sind noch da. Sie hat geweint und mir jedes einzelne gezeigt. Auf den meisten hat Kevin keine Schneidezähne."]
			},
			{
				t: "Kevin erklären, warum das nicht geht",
				m: 15, l: -5, a: 5, b: -10,
				rep: { "Kevin": -5 },
				r: "Du erklärst ihm den Unterschied zwischen Firmengerät und Privatgerät, zwischen Arbeitszeit und Gefallen. Er versteht es und schämt sich. Es ist die richtige Entscheidung und fühlt sich trotzdem mies an.",
				d: ["Privatgerät", "Kevin erklärt, warum ich den Laptop seiner Mutter nicht reparieren darf. Er hat genickt und auf seine Schuhe gesehen. Sie saß da schon am Empfang. Ich habe die Treppe hinten genommen."]
			}
		]
	},
	{
		id: "call_chantal_schach",
		reqStory: "path_chantal_schach",
		char: "Chantal",
		title: "Chantal (Marketing)",
		text: "'Wegen der Sache mit dem Modeversand. Ich glaube, wir sind da falsch gestartet.'\n\nSie klingt vorsichtig. Sie weiß, dass du etwas weißt, und du weißt, dass sie das weiß.",
		opts: [
			{
				t: "Sagen, dass Erpressung im Haus nichts zu suchen hat",
				m: 15, l: -5, a: 5, b: -10,
				rep: { "Chantal": -10 },
				r: "Du sagst es ruhig und ohne Drohung. Sie schweigt lange und antwortet dann: 'Sie haben ja recht.' Sie meint es sogar. Trotzdem ist zwischen euch etwas, das sich nicht mehr auflöst.",
				d: ["Sie haben ja recht", "Chantal rief an, wegen der Spesen, die ich {since} erwähnt hatte. Drohungen haben hier nichts zu suchen, habe ich gesagt. 'Sie haben ja recht.' Hinterher habe ich überlegt, welche von uns beiden ich gemeint habe."]
			},
			{
				t: "Anbieten, die Sache zu vergessen",
				m: 10, l: 5, a: -5, b: 0,
				rep: { "Chantal": 10 },
				r: "Du sagst, du hättest ohnehin ein schlechtes Gedächtnis. Sie lacht erleichtert. Ab sofort bekommst du von ihr Termine im Kalender, bevor sie andere fragt, und in der Teeküche steht manchmal ein Kaffee für dich bereit.",
				d: ["Ein schlechtes Gedächtnis", "Zu Chantal gesagt, ich hätte ein schlechtes Gedächtnis, es ging um ihre Spesen. Sie hat gelacht, richtig erleichtert. Eine Stunde später stand ein Kaffee auf meinem Tisch, mit einem Herz im Schaum. Es sah aus wie ein Komma."]
			},
			{
				t: "Um eine Gegenleistung bitten",
				m: 10, l: 0, a: -15, b: 5,
				rep: { "Chantal": -5 },
				r: "Du schlägst vor, dass die IT künftig in ihren Rundmails nicht mehr vorkommt. Sie sagt sofort zu. Der Handel funktioniert, aber ihr behandelt euch ab jetzt wie zwei Leute, die etwas voneinander haben.",
				d: ["Ein Handel", "Mit Chantal ausgemacht, dass die IT in ihren Rundmails nicht mehr vorkommt. Dafür habe ich die Spesen vergessen. Sie hat mir am Telefon die Hand darauf gegeben, sie hat es wirklich gesagt: 'Hand drauf.'"]
			}
		]
	},
	{
		id: "call_chantal_offen",
		reqStory: "path_chantal_offen",
		title: "Vertrieb, Empfang, Buchhaltung (nacheinander)",
		text: "'Chantal hat gesagt, Sie schalten das frei, wenn man höflich fragt.'\n\nDas war der Wortlaut beim ersten Anruf. Beim vierten heißt es nur noch: 'Chantal hat gesagt, Sie machen das.'",
		opts: [
			{
				t: "Allen dasselbe freischalten, aus Gleichbehandlung",
				m: 20, l: 0, a: -5, b: 25,
				r: "Wenn eine Person es darf, dürfen es alle. Das ist gerecht, nachvollziehbar und öffnet die Firewall für sechzig Leute. Im Netzwerkbericht des nächsten Monats steht ein Modeversand auf Platz eins.",
				d: ["Sechzig Leute", "Chantal hatte allen erzählt, dass ich Zalando freischalte, wenn man höflich fragt. Sie haben höflich gefragt. Jetzt ist es für sechzig Leute offen. Am Empfang stapeln sich Pakete, und Gabi hat einen Stempel dafür."]
			},
			{
				t: "Jede Anfrage einzeln prüfen",
				m: 25, l: -10, a: 20, b: 0,
				r: "Du prüfst jede Anfrage, was formal korrekt ist und den halben Nachmittag frisst. Am Ende hast du dreimal ja und einmal nein gesagt, und das eine Nein wird derjenige nie vergessen.",
				d: ["Dreimal ja, einmal nein", "Den halben Nachmittag Anträge auf Zalando geprüft, Chantal hatte es herumerzählt. Dreimal ja, einmal nein. Der mit dem Nein sitzt in der Kantine jetzt so, dass er mich sehen kann."]
			},
			{
				t: "Chantal bitten, das richtigzustellen",
				m: 10, l: 0, a: 5, b: -5,
				rep: { "Chantal": -5 },
				r: "Sie stellt es richtig, in einem Beitrag, der mit 'Kleines Missverständnis' beginnt und die IT dabei zweimal als 'streng, aber fair' bezeichnet. Die Anrufe hören auf. Die Bezeichnung bleibt.",
				d: ["Kleines Missverständnis", "Chantal hat richtiggestellt, dass ich nicht jedem Zalando öffne. 'Streng, aber fair', steht im Beitrag, zweimal. Es rief niemand mehr an. In der Teeküche hat mir einer den Vortritt gelassen und genickt."]
			},
			{
				t: "Die Ausnahme zurücknehmen und alles begründen",
				m: 30, l: -15, a: 15, b: -10,
				r: "Du sperrst wieder, schreibst eine Rundmail mit der Begründung und hältst vier Beschwerden aus. Nach zwei Tagen ist Ruhe, und die Regel gilt wieder für alle, auch für Chantal.",
				d: ["Auch für Chantal", "Zalando wieder gesperrt, für alle, auch für Chantal, der ich es {since} geöffnet hatte. Vier Beschwerden. Die von Chantal war die kürzeste, sie bestand aus einem Foto von einem halb gefüllten Warenkorb."]
			}
		]
	},
	{
		id: "call_aluhut_folie",
		reqStory: "path_aluhut_folie",
		title: "Der Verschwörungstheoretiker",
		text: "'Es funktioniert! Seit der Folie ist Ruhe! Ich habe im Einkauf davon erzählt, und jetzt haben drei Kollegen auch Folie.'\n\nDrei Router im Einkauf sind in Alufolie gewickelt. Der Einkauf hat kein WLAN mehr.",
		opts: [
			{
				t: "Ihm eine offizielle Abschirmung versprechen",
				m: 10, l: 10, a: -5, b: 10,
				r: "Du kündigst eine 'zertifizierte Abschirmlösung' an, die du bestellen wirst. Er ist begeistert und entfernt die Folie freiwillig, um die Lieferung nicht zu gefährden. Die Lieferung kommt nie, und er fragt monatlich nach.",
				d: ["Zertifizierte Abschirmlösung", "Drei Router im Einkauf waren in Alufolie gewickelt. Ich habe Herrn Aluhut eine zertifizierte Abschirmlösung versprochen, wenn er sie abmacht. Er hat sofort angefangen. Die Folie hat er gefaltet und behalten, bis zur Lieferung."]
			},
			{
				t: "Ihm Kopfhörer schenken, damit Ruhe ist",
				rem: "headphones",
				m: 10, l: 0, a: -15, b: 5,
				next: "path_folie_bleibt",
				r: "Du gibst ihm deine Kopfhörer und erklärst, sie seien abhörsicher. Er trägt sie ab sofort den ganzen Tag, hört niemanden mehr und ruft entsprechend seltener an. Deine Kopfhörer sind weg und dein Nachmittag ruhig.",
				d: ["Abhörsicher", "Herrn Aluhut meine Kopfhörer geschenkt, sie seien abhörsicher. Seitdem hört er keinen mehr. Die Folie am Router ist geblieben. Er winkte mir durch die Scheibe und formte mit den Lippen ein Wort, es war wohl 'Danke'."]
			},
			{
				t: "Hingehen und die Folie kommentarlos entfernen",
				m: 20, l: -10, a: 10, b: -10,
				r: "Du wickelst drei Router aus und sagst dabei kein Wort. Herr Aluhut steht daneben und deutet dein Schweigen als Bestätigung, dass die Sache 'von oben' angeordnet wurde. Das WLAN läuft wieder.",
				d: ["Kein Wort gesagt", "Drei Router im Einkauf ausgepackt, ohne ein Wort. Herr Aluhut stand daneben und nickte langsam. Er hat es verstanden, glaube ich, nur etwas anderes. An der Tür legte er den Finger an die Lippen."]
			},
			{
				t: "Erklären, dass die Folie das Signal blockiert",
				m: 15, l: -5, a: 15, b: 0,
				next: "path_folie_bleibt",
				r: "'Genau! Deshalb funktioniert sie ja!' Du hast recht, er hat recht, und ihr redet über zwei verschiedene Dinge. Die Folie bleibt, bis der Abteilungsleiter fragt, warum niemand mehr Mails bekommt.",
				d: ["Genau! Deshalb!", "Die Folie blockiert das Signal, habe ich Herrn Aluhut erklärt. 'Genau! Deshalb funktioniert sie ja!' Er hat mir auf die Schulter geklopft. Der Einkauf hat kein WLAN mehr, und ich hatte Aluminium am Jackett."]
			}
		]
	},
	{
		id: "call_audit_testserver",
		reqStory: "path_audit_testserver",
		title: "Der externe Auditor",
		text: "'Ich habe Ihre Aussage vermerkt: Testsysteme. Dann senden Sie mir bitte bis heute Abend das Testprotokoll und die Abgrenzung zur Produktivumgebung.'\n\nEs gibt keine Abgrenzung. Es gibt auch kein Testprotokoll.",
		opts: [
			{
				t: "Frau Elster um die Beschaffungsunterlagen bitten",
				m: 30, l: -10, a: 5, b: -15,
				rep: { "Frau Elster": 10 },
				r: "Sie hat jede Rechnung seit 2016 abgeheftet und findet in vierzig Minuten heraus, dass zwölf Lizenzen tatsächlich bezahlt wurden. Aus 500 zu 2 wird 500 zu 12. Es ist immer noch schlimm, aber es ist belegt.",
				d: ["Zwölf statt zwei", "Frau Elster hat jede Rechnung seit 2016. Vierzig Minuten hat sie gesucht, dann waren es nicht mehr zwei bezahlte Lizenzen, sondern zwölf. Von fünfhundert. Sie hat die Zahl aufgeschrieben und mir das Blatt gereicht wie ein Zeugnis."]
			},
			{
				t: "Ein Protokoll zusammenschreiben",
				m: 45, l: -20, a: 15, b: 15,
				r: "Du baust eine Dreiviertelstunde lang ein Dokument, das nachträglich beschreibt, was nie geplant war. Es ist formal vollständig, inhaltlich hohl und wird vermutlich durchgehen.",
				d: ["Ein Testprotokoll", "Der Prüfer will bis heute Abend ein Testprotokoll, weil ich {since} 'Testserver' gesagt habe. Ich habe eins geschrieben. Es beschreibt sehr genau etwas, das nie passiert ist. Unter 'Ergebnis' steht: 'wie erwartet'."]
			},
			{
				t: "Die Aussage zurückziehen",
				m: 20, l: -5, a: 10, b: -10,
				r: "Du rufst zurück und sagst, die Einordnung als Testsystem sei falsch gewesen. Er notiert es ohne Häme. Ehrlichkeit macht den Bericht nicht besser, aber sie beendet die Spirale, in der du gerade steckst.",
				d: ["Zurückgenommen", "Den Prüfer angerufen und gesagt, dass die Testserver keine sind. Er hat es notiert, ohne ein Geräusch. 'Danke', sagte er dann. Ich habe aufgelegt und bin zum ersten Mal seit Tagen richtig in den Stuhl gerutscht."]
			},
			{
				t: "Nicht mehr antworten",
				m: 5, l: 20, a: -5, b: 30,
				r: "Du ignorierst die Frist. Der Bericht geht ohne deine Stellungnahme raus, mit dem Vermerk 'keine Rückmeldung trotz Aufforderung'. Von allen Formulierungen in diesem Bericht ist das die teuerste.",
				d: ["Keine Rückmeldung", "Der Prüfer wollte bis zum Abend ein Testprotokoll, und ich habe nicht geantwortet. Es klingelte noch dreimal. Beim dritten Mal habe ich so lange auf die Tastatur gesehen, bis der Bildschirmschoner kam."]
			}
		]
	},
	{
		id: "call_cnc_emulator",
		reqStory: "path_cnc_emulator",
		title: "Produktionsleitung",
		text: "'Der Trick mit dem Stick war großartig. Wir haben vier weitere Maschinen mit demselben Problem. Machen Sie das da auch?'\n\nEs gibt einen Stick. Er steckt in der Fräse und wird dort bleiben, solange die Produktion läuft.",
		opts: [
			{
				t: "Vier weitere Sticks beschaffen",
				m: 20, l: -5, a: 0, b: 5,
				r: "Du bestellst vier Sticks, richtest sie ein und beschriftest sie. Es ist eine saubere Lösung für ein Problem, das eigentlich 'Maschinenpark von 1998' heißt, aber die Produktion läuft, und darum geht es heute.",
				d: ["Vier Sticks", "Die Produktion hat noch vier Maschinen, die auf eine Diskette warten. Ich habe vier Sticks fertig gemacht und beschriftet. Einer der Männer hat mir gezeigt, wie seine heißt. Sie heißt Gerda, und das steht jetzt auch auf dem Stick."]
			},
			{
				t: "Die Abbilder zentral bereitstellen",
				m: 40, l: -20, a: 5, b: -20,
				r: "Du legst die Disketten-Abbilder auf ein Netzlaufwerk und dokumentierst den Weg dorthin. Beim nächsten Ausfall braucht es dich nicht mehr. So sieht Arbeit aus, die sich verzinst.",
				d: ["Auf dem Netzlaufwerk", "Die alten Disketten liegen jetzt als Datei auf dem Netzlaufwerk, mit Anleitung, für alle fünf Maschinen. Der Bediener hat sie ausgedruckt und an die Fräse geklebt. Schritt eins heißt: 'Müller nicht anrufen.'"]
			},
			{
				t: "Auf das Ersatzteilbudget verweisen",
				m: 10, l: 5, a: 5, b: 10,
				rep: { "Frau Elster": -5 },
				r: "Du erklärst, dass Maschinen aus dem letzten Jahrhundert eine Investitionsentscheidung sind und keine IT-Störung. Sachlich stimmt jedes Wort. Die Produktion hört trotzdem nur: 'Die IT will nicht.'",
				d: ["Investitionsentscheidung", "Maschinen von 1998 sind keine IT-Störung, habe ich der Produktion gesagt, sondern eine Investitionsentscheidung. Es stimmt. Am anderen Ende hat einer den Hörer in die Halle gehalten, und man hörte, wie dort alles stand."]
			},
			{
				t: "Den Stick wieder mitnehmen",
				m: 10, l: 10, a: 5, b: 15,
				r: "Du holst deinen Stick zurück. Die Fräse steht zwölf Minuten später wieder still, diesmal mitten in einem Werkstück. Du hast dein Werkzeug zurück und dafür einen Vorgang, der bis zur Geschäftsleitung wandert.",
				d: ["Mein Stick", "Meinen Stick aus der Fräse gezogen, ich hatte ihn {since} dort gelassen. Zwölf Minuten später stand sie, mitten im Werkstück. Es sah aus wie ein halber Aschenbecher. Den haben sie mir auf den Tisch gestellt."]
			}
		]
	},
	{
		id: "call_egon_blau",
		reqStory: "path_egon_blau",
		char: "Egon",
		title: "Hausmeister Egon",
		text: "'Du, ich hab den Kollegen von der Wartungsfirma erzählt, dass Blau bei uns warm macht. Der hat gelacht und gesagt, das sei falsch angeschlossen. Seit 2011.'\n\nPause.\n\n'Der will das jetzt richtig machen. Kostet zweitausend.'",
		opts: [
			{
				t: "Für die Reparatur argumentieren",
				m: 20, l: -10, a: 10, b: -15,
				rep: { "Egon": 10 },
				r: "Du schreibst eine Begründung, in der das Wort 'Serverausfall' dreimal vorkommt, und schickst sie an die Geschäftsleitung. Sie wird genehmigt. Egon erzählt monatelang, dass die IT einmal etwas durchbekommen hat.",
				d: ["Genehmigt, zweitausend", "Unsere Klimaanlage ist seit 2011 falsch herum angeschlossen. Ich habe eine Begründung geschrieben, dreimal 'Serverausfall', und sie wurde genehmigt. Egon hat den Zettel zweimal gelesen und mich gefragt, wen ich da kenne."]
			},
			{
				t: "Einen Aufkleber vorschlagen statt der Reparatur",
				m: 10, l: 5, a: 0, b: 0,
				rep: { "Egon": 5 },
				r: "Ihr klebt zwei Zettel an die Anlage: 'BLAU = WARM' und 'ROT = KALT'. Es kostet nichts, hält vermutlich zehn Jahre und ist genau die Art Lösung, für die dieses Gebäude gebaut wurde.",
				d: ["BLAU = WARM", "Statt die Klimaanlage für zweitausend Euro richtig anzuschließen, haben Egon und ich zwei Zettel geklebt. 'BLAU = WARM' und 'ROT = KALT'. Er hat mit dem Daumen glattgestrichen, von der Mitte nach außen, damit keine Blasen bleiben."]
			},
			{
				t: "Nichts tun, es funktioniert ja",
				m: 5, l: 10, a: 0, b: 10,
				r: "Ihr lasst alles, wie es ist. Beim nächsten Mal steht jemand anderes vor der Anlage, jemand ohne dieses Wissen, und der wird auf Rot drehen. Nur bist du dann vielleicht nicht am Telefon.",
				d: ["Alles, wie es ist", "Der Mann von der Wartung will Blau und Rot tauschen, für zweitausend. Wir lassen es, habe ich zu Egon gesagt. Er hat gefragt, ob wir es wenigstens jemandem erzählen sollen. Uns fiel keiner ein."]
			}
		]
	},
	{
		id: "call_umfrage_folge",
		reqStory: "path_umfrage_ehrlich",
		char: "Dr. Wichtig",
		title: "CEO Dr. Wichtig",
		text: "'Müller, mir liegt eine anonyme Rückmeldung aus der IT vor. Sehr kritisch, sehr ausführlich. Ich möchte darüber sprechen.'\n\nPause.\n\n'Nicht darüber, wer es war. Über den Inhalt. Ich finde ihn nämlich interessant.'",
		opts: [
			{
				t: "Zu der Rückmeldung stehen",
				m: 25, l: -10, a: 5, b: 10,
				rep: { "Dr. Wichtig": 10 },
				r: "Du sagst, dass die Rückmeldung von dir ist, und gehst die Punkte mit ihm durch. Er hört fünfzehn Minuten zu, unterbricht dreimal und sagt am Ende: 'Schreiben Sie das auf.' Es passiert danach nichts, aber er weiß es jetzt.",
				d: ["Schreiben Sie das auf", "Dr. Wichtig lag die anonyme Rückmeldung aus der IT vor, sie ist von mir, und ich habe es gesagt. Fünfzehn Minuten hat er zugehört. 'Schreiben Sie das auf.' Ich habe auf das Blatt in seiner Hand gezeigt."]
			},
			{
				t: "Über den Inhalt reden, ohne die Urheberschaft",
				m: 20, l: -5, a: 10, b: 0,
				r: "Ihr sprecht vierzig Minuten über Budgets, als ginge es um jemand anderen. Es ist ein gutes Gespräch, geführt von zwei Leuten, die beide wissen, dass sie sich verstellen. Ergebnisse gibt es keine.",
				d: ["Vierzig Minuten, ohne Namen", "Mit Dr. Wichtig über eine anonyme Rückmeldung gesprochen, sehr sachlich, wer immer sie geschrieben hat. Einmal sagte ich 'der Kollege'. 'Ein kluger Kollege', sagte er. Wir haben beide auf den Tisch gesehen."]
			},
			{
				t: "Bestreiten, dass sie aus der IT kommt",
				m: 10, l: 10, a: 5, b: 20,
				rep: { "Dr. Wichtig": -10 },
				r: "Die IT besteht aus einer Person. Das weiß er, das weißt du, und trotzdem sagst du es. Er lässt es durchgehen, ohne zu widersprechen, und genau das ist das Unangenehme daran.",
				d: ["Nicht aus der IT", "Die anonyme Kritik komme nicht aus der IT, habe ich zum Chef gesagt. Die IT bin ich. Er hat genickt, sehr langsam. Auf dem Blatt war das Wort 'Panzertape' gelb markiert."]
			},
			{
				t: "Zurückfragen, wie anonym die Befragung war",
				m: 15, l: 0, a: 15, b: 15,
				rep: { "Dr. Wichtig": -5 },
				r: "Er weicht aus und spricht von 'aggregierten Erkenntnissen'. Bei einer Abteilung mit einem Mitarbeiter ist die Aggregation eine überschaubare Rechenaufgabe. Er beendet das Gespräch kurz danach.",
				d: ["Aggregierte Erkenntnisse", "Den Chef gefragt, wie anonym die Befragung war. Es seien 'aggregierte Erkenntnisse', sagte er. Aus einer Person. Er hat dann auf die Uhr gesehen, die Batterie ist seit dem Sommer leer."]
			}
		]
	},

	/* Dreiteiler wave 1 (v5.0): cross-pool follow-up of srv_wlp_1 - the
	   ketchup travels through the ventilation into the calls pool. */
	{
		id: "call_wlp_geruch",
		reqStory: "srv_wlp_ketchup",
		reqStoryAge: 1,
		title: "Anruf: Geruchsbelästigung",
		text: "'Hier ist Frau Sonntag, Buchhaltung. Bei uns zieht seit heute früh ein Geruch durch die Lüftung. Wie von einer Imbissbude. Herr Blaschke sagt, der Strang läuft über Ihren Serverraum?'",
		opts: [
			{
				t: "'Wir arbeiten mit Hochdruck daran.'",
				m: 5, l: -5, a: 0, b: 0,
				r: "'Und woran genau?' — 'An der Ursache.' Sie notiert hörbar mit.",
				d: ["An der Ursache", "Frau Sonntag riecht seit heute früh eine Imbissbude in der Lüftung. Wir arbeiten daran, habe ich gesagt. Woran genau. An der Ursache. Sie schrieb mit, und ich habe das Fenster gekippt, mit dem Ketchup an den Fingern."]
			},
			{
				t: "'Das ist die neue Kühlflüssigkeit.'",
				m: 5, l: 0, a: -10, b: 5,
				r: "Pause. 'Die riecht nach Currywurst?' — 'Bio-basiert.' Klick.",
				d: ["Bio-basiert", "Es riecht in der Buchhaltung nach Currywurst, das kommt aus dem Serverraum, vom Ketchup. Das ist die neue Kühlflüssigkeit, habe ich zu Frau Sonntag gesagt. Bio-basiert. Mittags gab es in der Kantine keine Currywurst mehr."]
			},
			{
				t: "'Wir lassen das durch einen Fachbetrieb prüfen.'",
				m: 5, l: 5, a: 5, b: -5,
				r: "'Ein Fachbetrieb. Sehr gut.' Frau Sonntag klingt hörbar besänftigt — das Wort ordnet ihre Welt. Es gibt keinen Fachbetrieb, aber es gibt jetzt einen Vorgang, und das ist in der Buchhaltung fast dasselbe.",
				d: ["Ein Fachbetrieb", "Frau Sonntag rief an, die Lüftung rieche nach Imbiss. Wir lassen das prüfen, habe ich gesagt, durch einen Fachbetrieb. Das hat sie beruhigt. Kevin fragte, wer das ist, und ich habe ihm einen Lappen gegeben."]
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
		title: "Anruf vom Empfang",
		text: "'Sag mal', Gabi klingt gedämpft, als würde sie die Hand um den Hörer legen, 'ist bei euch auch alles so... langsam? Die halbe Buchhaltung telefoniert in Zeitlupe, und im zweiten Stock hat jemand den Aufzug genommen. Für ein Stockwerk. Nach unten.'",
		opts: [
			{
				t: "'Das ist der Koffein-Pilot. Wir sterben alle.'",
				m: 5, l: 0, a: -10, b: 5,
				r: "Gabi schweigt kurz. 'DAS ist das Projekt mit dem Aushang?' Sie legt auf. Zwei Minuten später hörst du es durchs Treppenhaus: Der Empfang hat eine eigene Maschine, und Gabi hat eine Durchsage-Stimme.",
				d: ["Gabis Durchsage", "Gabi fragte, warum heute alle so langsam sind. Der Koffein-Pilot, habe ich gesagt. Zwei Minuten später hat sie es durchs Treppenhaus gerufen, am Empfang steht eine eigene Maschine. Ich habe selten so viele Leute so schnell die Treppe hinuntergehen sehen."]
			},
			{
				t: "'Mir fällt nichts auf.' Langsam sprechen.",
				m: 5, l: 5, a: -5, b: 0,
				r: "Du dehnst jedes Wort wie Kaugummi. Gabi lacht, bis sie husten muss. Es ist der erste Ton von Freude, den dieses Haus heute produziert hat.",
				d: ["Mir fällt nichts auf", "Das ganze Haus ist ohne Koffein, und Gabi fragte, ob es bei uns auch so langsam ist. 'Mir. Fällt. Nichts. Auf.' Sie hat gelacht, bis sie husten musste. Danach war es wieder still, man hörte einen Löffel."]
			},
			{
				t: "'Führ Protokoll. Für die Nachwelt.'",
				m: 5, l: -5, a: 0, b: 0,
				r: "Gabi nimmt es ernster als gedacht. Im Laufe des Tages entsteht am Empfang eine Liste: 'Chronik der langsamen Tage', mit Uhrzeitspalte und Beobachtungen. Sie wird sie aufheben. Solche Dokumente überleben Firmen.",
				d: ["Chronik der langsamen Tage", "Gabi führt jetzt Protokoll darüber, wie ein Haus ohne Koffein aussieht. 10:40 Uhr, steht da, jemand grüßt die Drehtür. 11:15 Uhr, Holger noch auf der Treppe. Ich komme auch vor, dreimal, immer sitzend."]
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
		title: "Ein Freund der Firma",
		text: "Die Stimme ist gedämpft, aber gewohnt, dass man ihr zuhört. 'Hier spricht... sagen wir: ein Freund der Firma. Oberste Etage. Es geht um ein Bildschirm-Problem, und es darf dazu keine Akte geben. Keine Mail, kein Ticket, kein Flurgespräch. Verstehen wir uns?'",
		opts: [
			{
				t: "'Dafür gibt es das Ticketsystem. Für alle.'",
				m: 5, l: 0, a: -5, b: 10,
				r: "Eine sehr lange Pause. 'Interessant', sagt die Stimme, und das Wort fällt wie ein Aktenvermerk. Dann legt sie auf. Du hast das Richtige getan. Du wirst herausfinden, was es kostet.",
				d: ["Ein Freund der Firma", "Ein 'Freund der Firma' aus der obersten Etage hatte ein Problem mit dem Bildschirm und wollte kein Ticket. Es gibt ein Ticketsystem, habe ich gesagt, für alle. 'Interessant', sagte er. Ich habe danach nachgesehen, wo die Kündigungsfrist steht."]
			},
			{
				t: "Diskret hochgehen und nachsehen",
				m: 15, l: -5, a: -5, b: 0,
				next: "call_diskret_gefallen",
				r: "Eckbüro, Auszeichnungen an der Wand, und mittendrin ein Monitor, dessen Bild seitwärts steht. Strg, Alt, Pfeiltaste — drei Sekunden. Er nickt staatsmännisch, als hättet ihr gemeinsam eine Krise abgewendet. 'Das bleibt unter uns.'",
				d: ["Das bleibt unter uns", "Im Eckbüro ganz oben stand ein Bildschirm quer. Drei Tasten, drei Sekunden. Der Herr hat genickt wie nach einem Staatsbesuch. Im Aufzug fiel mir auf, dass ich beim Hinausgehen eine kleine Verbeugung gemacht habe."]
			},
			{
				t: "Die Lösung am Telefon durchflüstern",
				m: 15, l: 0, a: 10, b: 0,
				r: "'Strg... Alt... welcher Pfeil? Es gibt VIER.' Ihr braucht drei Anläufe, einmal steht das Bild kopfüber, und er atmet dabei wie ein Mann, der Schlimmes gesehen hat. Dann ist es gerade. Er legt ohne Gruß auf. Das war der Dank.",
				d: ["Es gibt VIER", "Einem gedämpften Herrn durchs Telefon geflüstert, wie er seinen Bildschirm gerade dreht. 'Welcher Pfeil? Es gibt VIER.' Einmal stand das Bild auf dem Kopf, da hat er scharf eingeatmet. Kevin hat mich gefragt, warum wir flüstern."]
			}
		]
	},
	{
		id: "call_diskret_2",
		reqStory: "call_diskret_gefallen",
		reqStoryAge: 1,
		title: "Der Freund ruft wieder an",
		text: "Dieselbe gedämpfte Stimme, diesmal ohne Vorrede: 'Das Symbol unten ist weg. Das für die... Tabellen. Und mein Kalender zeigt eine Woche an, die es nicht gibt.' Eine Pause, dann, beinahe freundlich: 'Sie sind jetzt meine Nummer.'",
		opts: [
			{
				t: "Wieder diskret hochgehen",
				m: 20, l: 5, a: 5, b: -5,
				r: "Taskleiste repariert, Kalenderansicht zurückgestellt. Er telefoniert währenddessen und deutet nur auf Dinge. Auf dem Rückweg begegnest du seiner Assistentin, die dich ansieht, als wüsste sie genau, was du jetzt bist: die Nummer.",
				d: ["Die Nummer", "Der Herr aus dem Eckbüro rief wieder an, ich sei jetzt seine Nummer. Ich habe ihm den Kalender gerichtet. Er telefonierte und zeigte nur. Seine Assistentin sah mir nach, und ich glaube, es war Mitleid."]
			},
			{
				t: "'Es gibt dafür ein ganzes Team. Es ist gut.'",
				m: 10, l: 0, a: -5, b: 5,
				r: "Wieder die lange Pause, aber diesmal hältst du sie aus. 'Wie Sie meinen.' Es klingt nicht nach Einverständnis. Es klingt nach einem Vermerk. Trotzdem: Auflegen fühlt sich heute an wie Feierabend.",
				d: ["Es gibt ein Team", "Dem Herrn aus dem Eckbüro gesagt, dass es für seinen Kalender ein ganzes Team gibt. Eine lange Pause. 'Wie Sie meinen.' Das Team saß neben mir und hat sich gerade mit dem Tacker am Ärmel festgemacht."]
			},
			{
				t: "Kevin schicken. Sollen die sich kennenlernen.",
				m: 10, l: 5, a: 0, b: 5,
				rep: { "Kevin": -5 },
				r: "Kevin kommt nach einer Stunde zurück, stiller als sonst. 'Er hat mich Justin genannt. Dreimal.' Mehr sagt er nicht. Er wird es dir nicht vergessen.",
				d: ["Justin", "Kevin ist statt meiner ins Eckbüro gegangen, der Kalender dort zeigte eine falsche Woche. Nach einer Stunde kam er wieder. 'Er hat mich Justin genannt. Dreimal.' Er hat sich dann seinen Ausweis angesehen, vorn und hinten."]
			}
		]
	},
	{
		id: "call_diskret_3",
		reqStory: "call_diskret_gefallen",
		reqStoryAge: 2,
		title: "Die Revanche",
		text: "In deinem Postfach liegt ein laminierter Parkausweis: 'Stellplatz 2 — auf Widerruf'. Kein Absender, kein Anschreiben. Stellplatz 2 liegt direkt neben Stellplatz 1, und auf Stellplatz 1 parkt jeden Morgen der Wagen der Geschäftsleitung. Das ist keine Parkkarte. Das ist eine Beförderung in Sichtweite.",
		opts: [
			{
				t: "Den Ausweis kommentarlos zurück ins Hauspostfach legen",
				m: 5, l: 0, a: 5, b: -5,
				r: "Manche Geschenke sind Leinen. Du legst ihn zurück, ohne Notiz, so wie er kam. Falls das jemand als Antwort versteht, ist es die richtige.",
				d: ["Auf Widerruf", "In meinem Fach lag ein Parkausweis für Stellplatz 2, neben dem vom Chef. Kein Absender. Ich weiß, von wem. Ich habe ihn zurückgelegt, ohne Zettel, und mein Auto steht wieder hinten bei den Glascontainern."]
			},
			{
				t: "Annehmen und ab jetzt vorne parken",
				m: 5, l: 0, a: -10, b: 5,
				r: "Kein Schneescharren mehr am hintersten Platz, kein Pfützen-Slalom. Der Preis: jeden Morgen dieselben vier Meter Smalltalk-Gefahr. Du übst auf dem Weg schon mal ein Nicken, das nach allem und nichts aussieht.",
				d: ["Stellplatz 2", "Ich parke jetzt vorn, neben dem Chef, auf Widerruf. Es sind vier Meter bis zur Tür. Ein Nicken habe ich im Rückspiegel geübt. Er kam heraus, als ich gerade beim dritten war."]
			},
			{
				t: "Den Ausweis Kevin schenken",
				m: 5, l: 0, a: -5, b: 5,
				rep: { "Kevin": 5 },
				r: "Kevin fragt nicht, woher. Er fragt nie. Anderntags steht sein Kleinwagen auf Stellplatz 2, frisch gewaschen, und die Geschäftsleitung grüßt ihn beim Aussteigen mit kleinem Zögern. Kevin grüßt zurück, würdevoll. Das Gleichgewicht des Hauses hat sich verschoben.",
				d: ["Kevins Kleinwagen", "Den Parkausweis für Stellplatz 2 habe ich Kevin geschenkt. Er hat nicht gefragt, woher. Danach war er eine Stunde weg und kam mit nassen Ärmeln zurück. Er hat den Wagen gewaschen, für morgen."]
			}
		]
	},
	{
		id: "call_kalt_1",
		title: "Digitalisierungslösungen",
		text: "'Guten Tag, Brandt mein Name, ich darf Ihnen ganz kurz unsere Digitalisierungslösung vorstellen—' Er redet ohne Punkt. Ganzheitlich, skalierbar, KI-gestützt. Er möchte 'am liebsten direkt mit der Entscheiderebene' sprechen, aber du gehst ihm auch. Jeder geht ihm.",
		opts: [
			{
				t: "'Kein Interesse. Wirklich nicht.'",
				m: 5, l: -5, a: 0, b: 0,
				r: "'Verstehe ich VOLL', sagt er und redet weiter. Du legst mitten in 'skalierbar' auf. Es fühlt sich unhöflich an und richtig.",
				d: ["Mitten in 'skalierbar'", "Ein Herr Brandt wollte mir seine Digitalisierungslösung vorstellen. Kein Interesse. 'Verstehe ich VOLL', sagte er und redete weiter. Ich habe mitten in 'skalierbar' aufgelegt, irgendwo beim L."]
			},
			{
				t: "'Kommen Sie doch einfach mal persönlich vorbei.'",
				m: 5, l: 5, a: -5, b: 0,
				next: "call_brandt_kommt",
				r: "Es ist der älteste Trick der Abwimmel-Kunst: eine Einladung, die keine ist. Brandt ist kurz still. 'Das... ja! Das machen wir!' Du legst zufrieden auf. Der Satz hat noch nie Konsequenzen gehabt.",
				d: ["Kommen Sie doch vorbei", "Um einen Herrn Brandt loszuwerden, habe ich gesagt, er soll einfach mal vorbeikommen. Das sagt man so. Er war kurz still. 'Das machen wir!' Ich habe beim Auflegen gehört, wie er nach einem Stift suchte."]
			},
			{
				t: "'Schicken Sie mir Unterlagen.'",
				m: 5, l: 0, a: 0, b: 0,
				r: "Die Mail kommt binnen Minuten: vierzig Megabyte, ein PDF namens 'Journey_final_v7_NEU'. Es wird ungeöffnet alt werden.",
				d: ["Journey_final_v7_NEU", "Schicken Sie mir Unterlagen, habe ich zu Herrn Brandt gesagt, er verkauft Digitalisierung. Vierzig Megabyte kamen. Das PDF heißt 'Journey_final_v7_NEU'. Es liegt jetzt neben dem von seinem Vorgänger, das hieß 'v6'."]
			}
		]
	},
	{
		id: "call_grabowski_1",
		title: "Ticket 108",
		text: "'Grabowski hier. Ich bin seit sieben Jahren in Rente, aber das tut nichts zur Sache.' Er klingt wie jemand, der Briefe mit Füller schreibt. 'Ihr Vorgänger hat mir zugesagt, dass Ticket 108 gelöst wird. Ich rufe seitdem einmal im Jahr an. Jetzt sind Sie dran, junger Mann.'",
		opts: [
			{
				t: "Das Ticket ernsthaft raussuchen",
				m: 20, l: -10, a: 5, b: 0,
				next: "call_grabowski_akte",
				r: "Es existiert. Ticket 108, angelegt vor deiner Zeit, Status: offen. Das älteste offene Ticket der Firma. Betreff: 'Umlaute im Etikettendruck fehlerhaft'. Du druckst es aus. So etwas druckt man aus.",
				d: ["Ticket 108", "Herr Grabowski ist seit sieben Jahren in Rente und ruft einmal im Jahr wegen Ticket 108 an. Ich habe es herausgesucht. Es gibt es wirklich, Umlaute im Etikettendruck, Status offen. Ausgedruckt ist es eine halbe Seite."]
			},
			{
				t: "'Das System kennt kein Ticket 108.'",
				m: 5, l: 5, a: 0, b: 5,
				r: "'Das hat Ihr Vorgänger auch gesagt. 2019.' Er klingt nicht einmal enttäuscht, nur geduldig. Das ist das Schlimmste daran. 'Bis nächstes Jahr dann.' Er legt zuerst auf.",
				d: ["Bis nächstes Jahr", "Das System kennt kein Ticket 108, habe ich zu Herrn Grabowski gesagt. Das hat mein Vorgänger auch gesagt, 2019. Er klang nicht böse. 'Bis nächstes Jahr dann.' Ich hatte gar nicht nachgesehen."]
			},
			{
				t: "'Erzählen Sie mir von damals.'",
				m: 15, l: 5, a: -10, b: 0,
				r: "Herr Grabowski erzählt: von Etiketten, vom Vorgänger, von einer Betriebsfeier, bei der der Drucker eine Rolle spielte. Zwanzig Minuten Firmengeschichte aus erster Hand. Das Ticket bleibt offen, doch ihr verabschiedet euch wie alte Bekannte. 'Bis nächstes Jahr', sagt er, und es klingt nach Vorfreude.",
				d: ["Als der Drucker eine Rolle spielte", "Zwanzig Minuten mit Herrn Grabowski telefoniert, er ist in Rente und wartet auf Ticket 108. Er erzählte von einer Betriebsfeier und einem Drucker und einer Bowle. Den Schluss kennt nur noch er und der Drucker."]
			}
		]
	},
	{
		id: "call_grabowski_2",
		reqStory: "call_grabowski_akte",
		reqStoryAge: 1,
		title: "Sieben Jahre, eine Checkbox",
		text: "Ticket 108 liegt ausgedruckt auf deinem Tisch, und die Lösung ist eine Demütigung für alle Beteiligten: Das Encoding-Problem von damals ist seit Jahren eine Checkbox in den Druckeinstellungen. Ein Haken. Sieben Jahre, drei Vorgänger, ein Haken.",
		opts: [
			{
				t: "Haken setzen, Ticket still schließen",
				m: 10, l: 0, a: -5, b: 0,
				r: "Status: gelöst. Keine Rückmeldung erforderlich. Das älteste Ticket der Firma stirbt lautlos in einem Dropdown. Herr Grabowski wird nächstes Jahr anrufen und es von einem Fremden erfahren. Du hast ein Ticket gelöst und einen Moment verschenkt.",
				d: ["Still geschlossen", "Ticket 108 geschlossen, das älteste der Firma. Es war ein Haken in den Druckeinstellungen. Ich habe ihn gesetzt und auf 'Gelöst' geklickt. Das System fragte, ob der Kunde benachrichtigt werden soll, und ich habe 'Nein' genommen, aus Gewohnheit."]
			},
			{
				t: "Haken setzen, testen, Herrn Grabowski anrufen",
				m: 25, l: -10, a: -15, b: -5,
				r: "Das Testetikett druckt 'Grüße aus Lübeck' mit allen Umlauten. Du rufst ihn an und sagst den Satz: 'Ticket 108 ist gelöst.' Herr Grabowski schweigt sehr lange. 'Sieben Jahre', sagt er dann, feierlich. 'Das werde ich dem Kegelverein erzählen.' Es ist das ehrlichste Lob deiner Laufbahn.",
				d: ["Grüße aus Lübeck", "Herrn Grabowski angerufen und gesagt: Ticket 108 ist gelöst. Er hat lange nichts gesagt. 'Sieben Jahre.' Er will es dem Kegelverein erzählen. Das Testetikett habe ich behalten, 'Grüße aus Lübeck', das Ü ist sehr schön geworden."]
			}
		]
	},
	{
		id: "call_tennis_1",
		title: "Bitte um Rückruf",
		text: "Auf deiner Tastatur klebt ein Zettel aus fremder Hand: 'Herr Leuchter, Niederlassung Süd, bittet um Rückruf. Wichtig.' Du rufst an. Es klingelt lange, dann eine Kollegin: 'Der Herr Leuchter ist gerade im Gespräch. Soll ich was ausrichten?'",
		opts: [
			{
				t: "Zettel zu den anderen Zetteln legen",
				m: 5, l: 10, a: 0, b: 5,
				r: "Wenn es wichtig ist, ruft er wieder an. So lautet das Gesetz, und das Gesetz hat dich selten enttäuscht. Der Zettel kommt auf den Stapel, und der Stapel sagt nichts dazu.",
				d: ["Auf dem Stapel", "Herr Leuchter aus Süd bittet um Rückruf, 'wichtig', stand auf einem Zettel an meiner Tastatur. Ich habe ihn zu den anderen gelegt. Der unterste ist auch von Herrn Leuchter, da steht 'dringend'."]
			},
			{
				t: "Nachricht hinterlassen: bittet um Rückruf",
				m: 5, l: 0, a: 0, b: 0,
				next: "call_tennis_laeuft",
				r: "'Richte ich aus.' Du legst auf und ahnst, was du gerade gestartet hast. Irgendwo in Süddeutschland klebt jetzt ein Zettel auf einer Tastatur, und er trägt deinen Namen.",
				d: ["Bittet um Rückruf", "Herr Leuchter hatte um Rückruf gebeten, und als ich anrief, war er im Gespräch. Ich habe um Rückruf gebeten. Die Kollegin in Süd schrieb es auf, man hörte sie einen Klebezettel abziehen."]
			},
			{
				t: "'Ich versuche es später wieder. Und wieder.'",
				m: 10, l: -5, a: 5, b: 0,
				next: "call_tennis_laeuft",
				r: "Zweiter Versuch: Besprechung. Dritter: Mittagspause. Beim vierten nimmt jemand ab, der nur vertretungsweise da ist und niemanden kennt, auch Herrn Leuchter nicht. Du gibst für heute auf, aber ehrenvoll.",
				d: ["Viermal versucht", "Viermal bei Herrn Leuchter in Süd angerufen. Besprechung, Besprechung, Mittag. Beim vierten Mal war einer dran, der nur aushilft und Herrn Leuchter nicht kennt. Er hat gefragt, ob ich ihm sagen kann, wo die Toilette ist."]
			}
		]
	},
	{
		id: "call_tennis_2",
		reqStory: "call_tennis_laeuft",
		reqStoryAge: 1,
		title: "Der Gegenzettel",
		text: "Ein neuer Zettel, andere Handschrift: 'Herr Leuchter hat zurückgerufen. Sie waren im Serverraum. Er bittet erneut um Rückruf.' Darunter, kleiner: 'Er sagt, es wird langsam absurd.' Du rufst an. 'Der Herr Leuchter ist gerade in ein Meeting gegangen.' Natürlich ist er das.",
		opts: [
			{
				t: "Per Mail einen festen Telefonmoment ausmachen",
				m: 10, l: -5, a: 5, b: 0,
				r: "Du schreibst: 'Vorschlag: morgen, gleich als Erstes, ich rufe an.' Die Antwort kommt prompt und aus einem Kalender-Automaten: Herr Leuchter ist morgen ganztägig im Workshop. Der Automat wünscht eine gute Restwoche.",
				d: ["Der Kalender-Automat", "Herrn Leuchter per Mail einen Zeitpunkt zum Telefonieren vorgeschlagen, morgen früh. Ein Automat hat abgesagt, Workshop, ganztägig. Er wünschte mir eine gute Restwoche. Ich habe ihm auch eine gewünscht."]
			},
			{
				t: "Zurückrufen lassen ausrichten lassen",
				m: 5, l: 5, a: 5, b: 0,
				r: "Die Kollegin in Süd notiert es mit hörbarem Vergnügen. 'Sie beide sind hier schon ein Begriff.' Ihr seid ein Running Gag einer Niederlassung, die du nie betreten hast. Auch eine Form von Bekanntheit.",
				d: ["Ein Begriff in Süd", "Herr Leuchter hat zurückgerufen, da war ich im Serverraum, und als ich anrief, war er im Meeting. Die Kollegin in Süd hat gekichert. Wir seien dort schon ein Begriff. Es gibt anscheinend eine Strichliste, ich liege vorn."]
			},
			{
				t: "Einen Brief schreiben. Papier, Umschlag, Marke.",
				m: 15, l: -5, a: -5, b: 0,
				r: "Drei Sätze mit Füller, Hauspost nach Süd. Ein Brief kann nicht in ein Meeting gehen — das ist seine Stärke. Die Antwort, hörst du später, hängt am schwarzen Brett der Niederlassung. Erreicht habt ihr euch immer noch nicht, doch ihr seid jetzt Brieffreunde.",
				d: ["Ein Brief nach Süd", "Weil wir uns am Telefon nie erreichen, habe ich Herrn Leuchter einen Brief geschrieben. Mit Füller, drei Sätze. Gabi hat ihn gegen das Licht gehalten. So einen hatte sie lange nicht mehr, und sie hat eine schöne Marke ausgesucht."]
			}
		]
	},
	{
		id: "call_tennis_3",
		reqStory: "call_tennis_laeuft",
		reqStoryAge: 2,
		title: "Durchgekommen",
		text: "Das Telefon klingelt, du hebst ab, und eine Stimme sagt: 'Leuchter.' Ihr schweigt beide einen Moment, wie zwei Bergsteiger auf dem Gipfel. Dann sagt er es: 'Ich weiß ehrlich gesagt nicht mehr, worum es ging.' Du siehst auf deinen Zettelstapel. Du weißt es auch nicht.",
		opts: [
			{
				t: "Gemeinsam rekonstruieren, was es gewesen sein könnte",
				m: 15, l: 0, a: -10, b: 0,
				r: "Ihr geht die Möglichkeiten durch: die Schnittstelle? Die Zugänge für den Neuen? Nach fünf Minuten einigt ihr euch darauf, dass es sich vermutlich von selbst erledigt hat — die stabilste Lösung, die diese Firma kennt. Ihr lacht. Es ist das erste Gespräch mit Süd seit Jahren, das beiden gefallen hat.",
				d: ["Vermutlich die Schnittstelle", "Herr Leuchter war am Telefon, wirklich er. Worum es ging, weiß er nicht mehr. Ich auch nicht. Wir haben es zusammen durchgeraten, fünf Minuten, und mussten beide lachen. Er klingt jünger, als ich dachte."]
			},
			{
				t: "'Wollen wir es dabei belassen?'",
				m: 5, l: 5, a: -10, b: 0,
				r: "'Gerne.' Ihr legt gleichzeitig auf. Sauberer hätte man es nicht lösen können.",
				d: ["Dabei belassen", "'Leuchter', sagte die Stimme, nach all den Zetteln. Er wusste nicht mehr, warum er angerufen hatte. Wollen wir es dabei belassen, habe ich gefragt. 'Gerne.' Ich habe die Zettel gezählt, es waren neun."]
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
		title: "Eine freie Minute",
		reqStory: "orgone_tray",
		startNode: "root",
		nodes: {
			root: {
				text: "Das Telefon ist einen Moment still, und Dr. Wichtig geht gerade hinter dir vorbei. Du greifst zum Hörer, als wäre etwas dringend, und wählst die Hotline vom Etikett in der Teeküche. Es klingelt zweimal.\n\n'Orgonwerk Sonnenhang, Sie sprechen mit Frau Sanftleben. Wie darf ich Ihre Energie unterstützen?'",
				opts: [
					{ t: "'Ich hätte gern so ein Tablett.'", next: "order" },
					{ t: "'Entstört das auch Kollegen?'", next: "mock" },
					{ t: "Auflegen.", next: "hangup" }
				]
			},
			order: {
				text: "'Eine wunderbare Entscheidung. Das Modell für den Arbeitsplatz entstört bis zu zwölf Äpfel gleichzeitig. Darf ich die Rechnung an Ihre Firma stellen?'",
				opts: [
					{ t: "'Gern. Abteilung IT.'", next: "res_order" },
					{ t: "'Was genau entstört es denn?'", next: "explain" },
					{ t: "'Doch nicht, danke.'", next: "res_hangup" }
				]
			},
			mock: {
				text: "Eine kurze Pause. Dann, unverändert sanft: 'Das Feld wirkt auf alles Lebendige. Bei manchen dauert es länger.' Im Hintergrund plätschert ein Zimmerbrunnen.",
				opts: [
					{ t: "'Dann nehme ich eins für mich.'", next: "res_order" },
					{ t: "'Ich melde mich.'", next: "res_mock" },
					{ t: "Auflegen.", next: "res_hangup" }
				]
			},
			hangup: {
				text: "Du legst auf, bevor sie den Satz beendet. Unter einer Nummer von einem Etikett hinter der Kaffeemaschine hat wirklich jemand abgenommen. Du siehst den Hörer eine Weile an.",
				opts: [
					{ t: "Weiterarbeiten.", next: "res_hangup" },
					{ t: "Noch einmal wählen.", next: "redial" }
				]
			},
			explain: {
				text: "'Alles, was einen Strichcode trägt. Obst, Akten, Netzteile.' Sie sagt es so, wie andere Leute Öffnungszeiten sagen. 'Der Strichcode speichert, was er gesehen hat. Das Tablett nimmt es ihm wieder ab.'",
				opts: [
					{ t: "'Überzeugt. Abteilung IT.'", next: "res_order" },
					{ t: "'Ich überlege es mir.'", next: "res_mock" }
				]
			},
			redial: {
				text: "Es klingelt einmal. 'Orgonwerk Sonnenhang, Frau Sanftleben. Wir wurden eben getrennt. Das passiert, wenn das Feld stark ist.'",
				opts: [
					{ t: "'Ich hätte gern so ein Tablett.'", next: "order" },
					{ t: "'Falsch verbunden.'", next: "res_hangup" }
				]
			}
		},
		results: {
			res_order: {
				txt: "Frau Sanftleben nimmt die Bestellung auf und fragt zum Schluss nach deinem Sternzeichen. Für die Lieferung, sagt sie. Hinter dir nickt Dr. Wichtig im Vorbeigehen.",
				d: ["Welches Sternzeichen?", "Beim Orgonwerk Sonnenhang angerufen und ein Tablett bestellt, das Äpfel entstört, auf Rechnung der Firma. Frau Sanftleben wollte mein Sternzeichen wissen, für die Lieferung. Dr. Wichtig ging vorbei und nickte. Ich habe 'Waage' gesagt."],
				m: 10, l: 0, a: -5, b: -5,
				next: "orgone_ordered"
			},
			res_mock: {
				txt: "'Ich sende Ihnen gern Unterlagen.' Du hast ihr weder Namen noch Adresse genannt.",
				d: ["Ohne Adresse", "Bei der Orgon-Hotline gefragt, ob das auch Kollegen entstört. Bei manchen dauere es länger, sagte Frau Sanftleben. Sie schickt mir Unterlagen. Beim Kaffee fiel mir auf, dass sie nicht nach meiner Adresse gefragt hat."],
				m: 5, l: 5, a: -10, b: -5,
				next: "orgone_mocked"
			},
			res_hangup: {
				txt: "Im Ticketsystem steht der Anruf als erledigt.",
				d: ["Eine Nummer vom Etikett", "Hinter der Kaffeemaschine klebt ein Etikett mit einer Nummer, und ich habe sie gewählt. Es nimmt wirklich jemand ab, eine sehr sanfte Frau. Ich habe aufgelegt. Im Hintergrund lief ein Zimmerbrunnen, den höre ich noch."],
				m: 5, l: 5, a: 0, b: -5
			}
		}
	},
	{
		id: "call_orgone_invoice",
		char: "Frau Elster",
		title: "Frau Elster (Buchhaltung)",
		reqStory: "orgone_invoice",
		reqStoryAge: 1,
		text: "'Herr Müller. Mir liegt eine Rechnung vor. Orgonwerk Sonnenhang, ein Akkumulator, 189 Euro, Kostenstelle Gesundheitsmanagement. Dr. Wichtig hat abgezeichnet, ohne sie zu lesen. Ich habe sie gelesen.'",
		opts: [
			{
				t: "'Es geht um die Gesundheit der Belegschaft.'",
				rep: { "Frau Elster": -5 },
				m: 10, l: 0, a: 0, b: 5,
				r: "'Dann hätte ich gern den Nachweis der Wirksamkeit. In Kopie.' Sie wartet. Später liegt die Rechnung wieder auf deinem Platz, mit einem gelben Klebezettel: 'Nachweis fehlt. F. Elster'",
				d: ["Nachweis fehlt", "Frau Elster hat die Rechnung für das Orgon-Tablett gelesen, 189 Euro. Es geht um die Gesundheit der Belegschaft, habe ich gesagt. Dann hätte sie gern den Nachweis. Der Zettel klebt jetzt auf dem Tablett, darunter liegt ein Apfel."]
			},
			{
				t: "'Ziehen Sie es von meinem Gehalt ab.'",
				rep: { "Frau Elster": 5 },
				m: 5, l: 0, a: 15, b: -5,
				r: "Sie schweigt einen Moment. 'Das ist ungewöhnlich korrekt, Herr Müller.' Du hörst, wie sie es einträgt, mit Lineal.",
				d: ["Von meinem Gehalt", "Das Orgon-Tablett hat 189 Euro gekostet, und ich habe Frau Elster gesagt, sie soll es von meinem Gehalt abziehen. 'Ungewöhnlich korrekt, Herr Müller.' Sie hat es eingetragen, mit Lineal, und hinter die Zahl einen Punkt gemacht, zweimal."]
			},
			{
				t: "'Welche Rechnung?'",
				rep: { "Frau Elster": -5 },
				m: 5, l: 5, a: -10, b: 10,
				r: "'Diese hier.' Du hörst Papier rascheln. 'Ich lege sie zur Innenrevision. Der Stapel ist nicht hoch. Sie wird auffallen.'",
				d: ["Welche Rechnung?", "Frau Elster fragte nach einer Rechnung vom Orgonwerk, 189 Euro. Welche Rechnung, habe ich gesagt. 'Diese hier.' Man hörte sie damit rascheln. Sie liegt jetzt bei der Innenrevision, obenauf, darunter ist nichts."]
			}
		]
	},
	{
		id: "call_orgone_callback",
		title: "Ein Rückruf",
		reqStory: "orgone_mocked",
		text: "'Herr Müller? Hier ist noch einmal Frau Sanftleben vom Orgonwerk Sonnenhang.' Du hast ihr deinen Namen nie genannt. 'Unser Gespräch hat mich nicht losgelassen. Ich habe Ihnen ein Angebot zusammengestellt: zwei Akkumulatoren zum Preis von einem. Einen für Sie und einen für den Kollegen, der Sie so belastet.'",
		opts: [
			{
				t: "'Woher haben Sie meinen Namen?'",
				m: 10, l: -5, a: 5, b: 0,
				r: "'Die Energie findet ihren Weg', sagt sie freundlich. Du fragst noch zweimal. Sie antwortet zweimal genauso.",
				d: ["Die Energie findet ihren Weg", "Frau Sanftleben vom Orgonwerk rief mich an und kannte meinen Namen. Den habe ich ihr {since} nicht gesagt. Die Energie finde ihren Weg. Ich habe dreimal gefragt. Danach habe ich mein Türschild angesehen, als wäre es das gewesen."]
			},
			{
				t: "'Schicken Sie den zweiten an den Einkauf.'",
				m: 5, l: 5, a: -10, b: 5,
				r: "Du nennst ihr nur die Abteilung. 'Das genügt', sagt sie. 'Die Richtigen finden wir immer.'",
				d: ["Das genügt", "Zwei Orgon-Tabletts zum Preis von einem, bot mir Frau Sanftleben an. Schicken Sie das zweite an den Einkauf, habe ich gesagt. An wen dort? Nur an den Einkauf. 'Das genügt.' Ich überlege, ob ich jemanden warnen muss."]
			},
			{
				t: "'Ich bin leider schon versorgt.'",
				m: 5, l: 0, a: 0, b: 0,
				r: "'Dann wünsche ich Ihnen weiterhin ein freies Feld.' Sie legt auf, ohne Abschied.",
				d: ["Ein freies Feld", "Frau Sanftleben vom Orgonwerk wollte mir zwei Akkumulatoren verkaufen, einen davon für einen Kollegen. Ich bin versorgt, habe ich gesagt. Sie wünschte mir ein freies Feld. Mein Tablett in der Teeküche war danach warm."]
			}
		]
	},
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "call_satz_2b",
        char: "Dr. Wichtig",
        title: "Etwas, das er nie benutzt hat",
        reqStory: "path_satz_chef",
        due: true,
        text: "'Müller. Mein Laptop ist weg.' Dr. Wichtig klingt, als hätte man ihm das Haus ausgeräumt. 'Der neue. Der dünne.' Du rufst die Gerätedaten auf. Ausgegeben vor einem halben Jahr, seitdem nie eingeschaltet, laut Inventar noch in der Schutzfolie. 'Den hat jemand genommen', sagt er. 'Ich spüre das.'",
        opts: [
            {
                t: "'Gabi hat das in Ihrer Tasse gesehen.'",
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -10, b: 10,
                r: "Stille in der Leitung. 'Im Satz', sagt Dr. Wichtig. 'In meinem Satz.' Du hörst, wie er sich setzt. Kurz darauf ordnet er an, dass Frau Gabi künftig vor jeder Vorstandssitzung mit dem Kännchen bei ihm erscheint. Der Laptop bleibt verschwunden. Er hat jetzt Wichtigeres.",
                d: ["Mit dem Kännchen zum Vorstand", "Dr. Wichtig suchte seinen Laptop. Ich habe ihm gesagt, dass Gabi es in seiner Tasse gesehen hat. Den Laptop hat er darüber vergessen. Gabi liest jetzt vor jeder Vorstandssitzung. Sie hat sich dafür eine zweite Bluse ins Büro gehängt."]
            },
            {
                t: "Das Gerät orten",
rep: { "Dr. Wichtig": 5 },
                m: 15, l: -5, a: 5, b: -10,
                r: "Am Netz war das Gerät nie, aber das Ortungsetikett am Karton sendet. Es sendet aus der Kantine. Du findest den Laptop unter dem kurzen Bein von Tisch 4, in der Folie, mit einem Bierdeckel obendrauf. Der Tisch hat seit einem halben Jahr nicht mehr gewackelt. Du tauschst den Laptop gegen drei Bierdeckel.",
                d: ["Unter Tisch 4", "Dr. Wichtig hat seinen neuen Laptop vermisst, den er nie ausgepackt hat. Die Ortung zeigte in die Kantine. Er lag unter dem kurzen Bein von Tisch 4, noch in der Folie. Ich habe drei Bierdeckel daruntergelegt. Jetzt wackelt der Tisch wieder ein bisschen."]
            },
            {
                t: "Einfach einen neuen bestellen",
                rep: { "Frau Elster": -5 },
                m: 5, l: 10, a: 0, b: -5,
                r: "Ein Formular, zwei Klicks, und Dr. Wichtig ist getröstet. Frau Elster bekommt die Bestellung zur Freigabe und ruft nicht einmal an. Sie schickt die Inventarliste. Das alte Gerät ist gelb markiert, dahinter steht ein Fragezeichen in Schriftgröße 28. Das neue kommt nächste Woche, in Folie.",
                d: ["Fragezeichen in Größe 28", "Statt den verschwundenen Laptop des Chefs zu suchen, habe ich einen neuen bestellt. Frau Elster hat mir die Inventarliste geschickt, das alte Gerät gelb markiert, dahinter ein sehr großes Fragezeichen. Ich habe die Datei geschlossen, ohne zu speichern."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "call_schatten_2b",
        char: "Gabi",
        title: "Dein Bruder",
        reqStory: "path_schatten_luft",
        due: true,
        text: "'Müller, dein Bruder ist ja ein Schatz.' Gabi klingt, als hätte sie Kuchen bekommen. 'Der stand vorhin bei mir, hat einmal auf die Maus geklopft, und sie geht wieder. Dann war er bei Markus. Vier Minuten. Markus hat sich bedankt. Markus!' Im Ticketsystem sind sechs Vorgänge geschlossen, die du nie gesehen hast. Bearbeiter: Möller (extern). Bei jedem steht dieselbe Lösung: 'War nur lose.'",
        opts: [
            {
                t: "Ihm die Tickets lassen",
                m: 2, l: 15, a: -15, b: 10,
                r: "'Grüß ihn von mir', sagst du und legst die Füße auf den Rollcontainer. Im Lauf des Tages schließt Möller elf weitere Vorgänge. Am Telefon fragen sie jetzt nach dem anderen Müller, dem schnellen. Einer will wissen, ob man ihn auch für zu Hause buchen kann. Du gibst die Durchwahl weiter. Es ist deine.",
                d: ["Der andere Müller", "Der Externe löst meine Tickets, und Gabi hält ihn für meinen Bruder. Ich habe ihn gelassen und die Füße hochgelegt. Am Telefon fragen sie jetzt nach dem anderen Müller, dem schnellen. Ich habe jedes Mal gesagt, er sei gerade im Gespräch."]
            },
            {
                t: "'Er ist nicht mein Bruder.'",
                m: 10, l: -10, a: 10, b: -5,
                r: "'Nicht?' Gabi denkt nach. 'Er hat aber dein Passwort gewusst.' Du hast es Möller nie gegeben. Dann fällt dir der gelbe Zettel unter deiner Tastatur ein, und wie gründlich einer mitläuft, wenn man so tut, als wäre er nicht da. Du änderst das Passwort. Danach den Zettel.",
                d: ["Der gelbe Zettel", "Gabi hielt den Externen für meinen Bruder, weil er mein Passwort kannte. Ich hatte ihn ignoriert, er mich nicht. Der Zettel unter meiner Tastatur ist jetzt ein neuer. Das alte Passwort habe ich durchgestrichen, sehr oft, bis das Papier durch war."]
            },
            {
                t: "Das Kabel bei Markus selbst noch einmal prüfen",
                rem: "cable",
                rep: { "Markus": 10 },
                m: 15, l: -5, a: 0, b: 0,
                r: "Markus' Drucker läuft. Auf dem Gehäuse klebt ein Fähnchen: 'Kabel war lose. M.' Du prüfst das Kabel von der anderen Seite und findest den Knick, der in drei Wochen den nächsten Ausfall gemacht hätte. Du tauschst es und klebst ein eigenes Fähnchen dazu. Markus sieht dich an, als gäbe es euch jetzt zweimal und als sei das ein Angebot.",
                d: ["Zwei Fähnchen am Drucker", "Der Externe hatte bei Markus den Drucker repariert, 'Kabel war lose'. Ich bin hinauf, habe den Knick gefunden, den er übersehen hat, und das Kabel getauscht. Am Drucker kleben jetzt zwei Fähnchen. Meins ist das untere, aber es ist größer."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "chor" (no best answer, lint-data 12g)
    {
        id: "call_chor_2a",
        char: "Markus",
        title: "Vierstimmig, mit Hall",
        reqStory: "path_chor_raus",
        due: true,
        text: "'Müller! Im Treppenhaus singt die Buchhaltung.' Markus ruft vom Handy an, und man hört es im Hintergrund, vierstimmig und mit Hall. 'Ich hab einen Kunden im Aufzug. Der hat gefragt, ob wir eine Sekte sind. Die sagen, du hast sie aus dem Keller geworfen. Also mach was. Zeit ist Geld!'",
        opts: [
            {
                t: "'Sag ihm, das ist unsere Warteschleife.'",
                rep: { "Markus": 5 },
                m: 2, l: 5, a: -10, b: 5,
                r: "Markus sagt es ihm. Der Kunde findet es großartig und will wissen, welche Agentur das macht. Markus nennt eine Zahl. Bis zum Erdgeschoss hat er dem Mann vier Stimmen und einen Hausmeister als 'akustisches Markenerlebnis' verkauft, lieferbar ab dem nächsten Quartal. Wer das liefern soll, steht noch nicht fest. Er wird dich deswegen noch einmal anrufen.",
                d: ["Akustisches Markenerlebnis", "Der Chor, den ich aus dem Serverraum geworfen habe, singt im Treppenhaus. Markus hatte einen Kunden im Aufzug. Ich habe gesagt, er solle es als Warteschleife ausgeben. Er hat es dem Kunden verkauft, mit Hausmeister, lieferbar ab dem nächsten Quartal."]
            },
            {
                t: "Ihnen einen Besprechungsraum buchen",
                m: 15, l: -10, a: 5, b: -5,
                r: "Du buchst ihnen Raum 3, wöchentlich, Betreff 'Abstimmung'. Dort gibt es Fenster, eine Glaswand und einen Vorstand, der vorbeigeht. Nach der ersten Probe weiß das ganze Haus von der Überraschung. Dr. Wichtig lässt ausrichten, er wünsche sich etwas von früher und werde dabei die Augen schließen. Egon hat sich abgemeldet. Er singt nicht hinter Glas.",
                d: ["Betreff: Abstimmung", "Der Chor sang im Treppenhaus, seit ich ihn aus dem Serverraum geworfen habe. Ich habe ihm Raum 3 gebucht, mit Glaswand. Jetzt weiß das ganze Haus von der Überraschung. Der Chef hat schon Wünsche. Egon singt nicht mehr mit, nicht hinter Glas."]
            },
            {
                t: "Die Kellertür wieder aufhalten",
                rep: { "Egon": 5 },
                m: 5, l: 5, a: 5, b: 0,
                r: "Du gehst ins Treppenhaus und hältst die Tür auf, ohne etwas zu sagen. Neun Leute ziehen an dir vorbei, die Mappen an die Brust gedrückt. Frau Sonntag bleibt kurz stehen. 'Brandschutz', sagt sie. Mehr nicht. Im Serverraum sind es wieder achtzehn Grad und vier Stimmen. Egon macht hinter sich das Licht an, für dich mit.",
                d: ["Die Tür aufgehalten", "Der Chor, den ich aus dem Serverraum geworfen hatte, sang im Treppenhaus, und Markus hatte Kundschaft. Ich habe ihnen die Kellertür wieder aufgehalten. 'Brandschutz', hat Frau Sonntag im Vorbeigehen gesagt. Egon hat das Licht angemacht."]
            }
        ]
    },
    // end of story "chor"
    // story of 8.2 "ideen" (no best answer, lint-data 12g)
    {
        id: "call_ideen_2a",
        char: "Dr. Wichtig",
        title: "Nummer dreißig",
        reqStory: "path_ideen_alles",
        due: true,
        text: "'Müller. Ich habe Ihre Liste gelesen. Alle einundvierzig.' Dr. Wichtig atmet hörbar. 'Nummer siebzehn. Der Luftballon. Und Nummer dreißig: Der Chef soll weniger Ideen haben. Ich will wissen, wer das war. Sie hatten die Zettel in der Hand. Sie kennen die Schriften.' Du kennst sie. Der Luftballon ist von Markus. Nummer dreißig ist in Druckbuchstaben, aber dieses E macht im Haus nur eine.",
        opts: [
            {
                t: "'Nummer dreißig war ich.'",
                rep: { "Frau Elster": 10 },
                m: 5, l: 0, a: -10, b: 10,
                r: "Es stimmt nicht, aber es ist heraus. Am anderen Ende wird es sehr still. 'Sie', sagt Dr. Wichtig. Dann, nach einer Weile: 'Das hat Mut gebraucht.' Er will darüber reden, in Ruhe, bei einem Mittagessen, das er bezahlt. Frau Elster stellt dir später wortlos einen Joghurt auf den Tisch. Der Löffel liegt schon dabei.",
                d: ["Ein Joghurt mit Löffel", "Der Chef wollte wissen, wer geschrieben hat, er solle weniger Ideen haben. Ich habe gesagt, das war ich. Es war Frau Elster, ich kenne ihr E. Er will mit mir essen gehen. Sie hat mir einen Joghurt hingestellt und den Löffel gerade daneben gelegt."]
            },
            {
                t: "'Der Kasten ist anonym. Sonst wirft keiner mehr etwas ein.'",
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 5, b: 0,
                r: "Man hört ihn denken. 'Das ist richtig', sagt Dr. Wichtig schließlich, und es klingt schon, als hätte er es selbst gesagt. Morgen steht es im Intranet, unter seinem Namen. Den Luftballon lässt er von Chantal 'grafisch einordnen'. Sie kommt zu dem Ergebnis, er wirke 'leicht und nahbar'. Markus hat seitdem ein Lächeln, das er nicht erklären kann.",
                d: ["Leicht und nahbar", "Der Chef wollte Namen zu zwei Zetteln aus dem Ideenkasten. Ich habe gesagt, der Kasten sei anonym. Das fand er richtig und hält es jetzt für seinen Satz. Den Luftballon hat Chantal begutachtet: leicht und nahbar. Markus hat mir im Flur zugenickt."]
            },
            {
                t: "Markus nennen",
                rep: { "Markus": -10 },
                m: 2, l: 5, a: 0, b: -5,
                r: "'Der Luftballon ist Vertrieb', sagst du. Mehr braucht es nicht. Dr. Wichtig bedankt sich mit der Wärme eines Mannes, der jetzt etwas vorhat. Bald hängt die Zeichnung gerahmt in Markus' Büro, mit einer Widmung des Chefs: 'Für Ihre Kreativität.' Markus weiß nicht, ob das eine Auszeichnung ist. Wer ihn verraten hat, weiß er dagegen genau.",
                d: ["Für Ihre Kreativität", "Der Chef wollte wissen, wer ihn im Ideenkasten als Luftballon gezeichnet hat. Ich habe Markus genannt. Die Zeichnung hängt jetzt gerahmt in seinem Büro, mit Widmung vom Chef. Markus hat mich durch die Glaswand angesehen und den Rahmen gerade gerückt."]
            }
        ]
    },
    // end of story "ideen"
    // story of 8.2 "gruppe" (no best answer, lint-data 12g)
    {
        id: "call_gruppe_2c",
        char: "Chantal",
        title: "Nur mal hören",
        reqStory: "path_gruppe_grau",
        due: true,
        text: "'Hi Müller, hier ist Chantal, ich wollte nur mal hören.' Sie hat dich noch nie angerufen, um nur mal zu hören. 'Dein Handy, das zeigt bei dir alles an, oder? Also Gruppen und so. Auch wenn man was löscht?' Im Hintergrund klickt ein Kugelschreiber, sehr schnell. 'Brauchst du eigentlich einen neuen Monitor? Ich hätte da Budget.'",
        opts: [
            {
                t: "'Ich habe es gelesen.'",
                rep: { "Chantal": 10 },
                m: 5, l: 0, a: 0, b: 0,
                r: "Stille. Dann, sehr klein: 'Okay.' Sie sagt nicht, dass es ein Versehen war. Sie sagt, dass es gemein war, und dass ihr das Hemd nur aufgefallen ist, weil sie auf Hemden achtet. Später liegt auf deinem Stuhl ein Reisebügeleisen, originalverpackt, ohne Karte. Ob das eine Entschuldigung ist oder ein zweiter Versuch, steht nicht dabei.",
                d: ["Ohne Karte", "Chantal rief an, um herauszufinden, ob ich ihre gelöschte Nachricht über mein Hemd gelesen habe. Ich habe Ja gesagt. Sie fand es selbst gemein. Später lag ein Reisebügeleisen auf meinem Stuhl, originalverpackt. Ich habe es in die Schublade zu den Kabeln gelegt."]
            },
            {
                t: "'Was hätte ich denn lesen sollen?'",
                m: 5, l: 0, a: -10, b: 0,
                r: "Der Kugelschreiber hört auf zu klicken. 'Nichts', sagt Chantal. 'Gar nichts. War nur so.' Danach redet sie über das Wetter, den Monitor und wie sehr sie die IT schätzt, das wolle sie einfach einmal sagen. Du lässt sie reden. Als sie auflegt, weiß sie weniger als vorher, und das Klicken fängt wieder an.",
                d: ["War nur so", "Chantal wollte am Telefon wissen, ob mein Handy gelöschte Nachrichten anzeigt. Ich habe gefragt, was ich denn hätte lesen sollen. Nichts, gar nichts. Dann hat sie die IT gelobt, ziemlich lange. Ich habe zugehört und dabei mein Hemd glatt gestrichen."]
            },
            {
                t: "'Schreib im Newsletter etwas Nettes über die IT.'",
                rep: { "Chantal": 5 },
                m: 5, l: 0, a: 0, b: -5,
                r: "'Mach ich. Sofort.' Sie klingt erleichtert, und das hätte dich warnen müssen. Der Newsletter erscheint noch am selben Tag. Die Überschrift lautet 'Der Mann hinter dem Ticket'. Darunter steht ein Interview, das du nie gegeben hast, mit Antworten, die besser sind als deine. Dr. Wichtig leitet es an alle weiter, mit 'Weiter so!'. Das Foto ist das vom Betriebsausweis. Du trägst darauf das Hemd.",
                d: ["Der Mann hinter dem Ticket", "Chantal wollte am Telefon herausfinden, ob ich ihre gelöschte Nachricht gelesen habe, und bot mir alles Mögliche an. Ich habe mir einen netten Text im Newsletter gewünscht. Er kam mit einem Interview, das ich nie gegeben habe. Auf dem Foto trage ich das Hemd."]
            }
        ]
    },
    // end of story "gruppe"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "call_mutter_1",
        title: "Die Mutter",
        text: "'Spreche ich mit der EDV? Hier ist Wichtig. Die Mutter.' Die Stimme ist klein und duldet keinen Widerspruch. 'Mein Sohn geht nicht ans Telefon. Die Dame am Empfang sagt, er ist in einer Besprechung, und das sagt sie seit drei Tagen. Und mein Tablet zeigt nur noch den Enkel, und der steht auf dem Kopf.' Sie holt Luft. 'Sagen Sie dem Bubi, die Jacke hängt immer noch bei mir im Flur.'",
        opts: [
            {
                t: "Sie zu ihm ins Meeting durchstellen",
                next: "path_mutter_durch",
                m: 2, l: 5, a: -15, b: 5,
                r: "Du drückst zwei Tasten. Im Konferenzraum klingelt die Spinne auf dem Tisch, mitten in den Quartalszahlen, und sie steht auf Lautsprecher. 'Bubi? Bist du das? Du klingst erkältet.' Du bleibst eine Sekunde zu lange in der Leitung. Du hörst, wie zwölf Leute gleichzeitig aufhören zu atmen. Dann legst du auf, sehr vorsichtig, als könnte er das Klicken zuordnen.",
                d: ["Du klingst erkältet", "Die Mutter des Chefs rief bei mir an, weil er nicht ans Telefon geht. Ich habe sie in sein Meeting durchgestellt, auf die Spinne, die auf Lautsprecher stand. 'Bubi? Bist du das?' Zwölf Leute haben es gehört. Ich habe aufgelegt, so leise ich konnte."]
            },
            {
                t: "Ihr mit dem Tablet helfen",
                next: "path_mutter_tablet",
                m: 20, l: -5, a: 5, b: 0,
                r: "'Oben rechts ist ein kleines Schloss mit einem Pfeil.' 'Ich sehe nur den Enkel.' Es dauert achtzehn Minuten. Ihr dreht erst das Tablet, dann den Enkel, und am Ende findet sie den Knopf ohne dich und möchte nicht, dass du es gemerkt hast. 'Sie sind ein geduldiger Mensch', sagt sie. 'Von mir hätte mein Sohn das haben können.' Dann fragt sie, wie groß der Computer im Keller eigentlich ist. Du sagst es ihr, ohne nachzudenken.",
                d: ["Der Enkel steht auf dem Kopf", "Die Mutter des Chefs rief an, ihr Tablet zeigte den Enkel verkehrt herum. Achtzehn Minuten, dann stand er richtig. Ich sei ein geduldiger Mensch, von ihr hätte ihr Sohn das haben können. Zum Schluss wollte sie wissen, wie groß der Server ist. Ich habe ihr die Maße gegeben."]
            },
            {
                t: "Sie erzählen lassen",
                next: "path_mutter_reden",
                m: 15, l: 5, a: -10, b: 0,
                r: "Du stellst den Hörer auf laut und arbeitest weiter. Sie erzählt. Dass er mit acht im Keller eine Firma gegründet hat, mit Briefkopf. Dass er seine Schwester nach zwei Wochen entlassen musste, 'betriebsbedingt'. Dass er bis heute keinen Rosenkohl isst. Nach einer Viertelstunde weißt du mehr über die Geschäftsführung als der Aufsichtsrat. 'Jetzt habe ich Sie aufgehalten', sagt sie und legt nicht auf.",
                d: ["Betriebsbedingt", "Die Mutter des Chefs hat mich angerufen, weil er nicht abnimmt. Ich habe sie erzählen lassen. Mit acht hat er im Keller eine Firma gegründet und nach zwei Wochen seine Schwester entlassen. Rosenkohl isst er bis heute nicht. Ich habe nebenbei drei Tickets geschlossen."]
            },
            {
                t: "'Dafür haben wir einen Spezialisten.'",
                next: "path_mutter_kevin",
                rep: { "Kevin": 5 },
                m: 2, l: 5, a: -5, b: 0,
                r: "Du reichst den Hörer weiter. Kevin nimmt ihn mit beiden Händen. 'Kevin, Support, was kann ich für Sie tun?' Er hat den Satz geübt, man hört es. Du gehst Kaffee holen. Als du zurückkommst, telefonieren sie immer noch. Kevin hat die Schuhe ausgezogen. Er sagt 'Ja, Frau Wichtig' und 'Nein, Frau Wichtig' und einmal, sehr leise: 'Das hat meine Oma auch immer gesagt.'",
                d: ["Ja, Frau Wichtig", "Die Mutter des Chefs rief an, wegen ihres Tablets und einer Jacke. Ich habe sie an Kevin weitergegeben, als Spezialisten. Als ich mit dem Kaffee zurückkam, telefonierten sie noch. Kevin hatte die Schuhe ausgezogen und sagte 'Ja, Frau Wichtig'."]
            }
        ]
    },
    {
        id: "call_mutter_2c",
        title: "Ja oder Nein",
        reqStory: "path_mutter_reden",
        due: true,
        text: "'Herr Müller? Wichtig. Die Mutter. Ich habe mir Ihre Durchwahl aufgeschrieben, neben der vom Arzt.' Sie will nichts Großes. Nur ob er zu Mittag gegessen hat. Ob er die Jacke trägt. Und ob es stimmt, dass er sich jetzt 'Sie-Eh-Oh' nennen lässt. 'Sie müssen mir nichts verraten. Sagen Sie einfach Ja oder Nein.'",
        opts: [
            {
                t: "'Es geht ihm gut. Er isst.'",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: -5,
                r: "'Jeden Tag warm', sagst du. 'Und die Jacke hängt bei ihm im Büro.' Sie atmet aus. 'Dann ist es eine andere Jacke.' Darauf sagst du nichts mehr. Zum Abschied bittet sie dich, ihm auszurichten, dass sie stolz ist. Du richtest es aus, im Flur, im Vorbeigehen. Dr. Wichtig bleibt stehen. Er fragt nicht, woher du es hast. Er sagt 'Danke, Müller', und es ist das erste Mal.",
                d: ["Eine andere Jacke", "Die Mutter des Chefs hat jetzt meine Durchwahl und wollte wissen, ob er isst. Ich habe gesagt, jeden Tag warm. Ich sollte ihm ausrichten, dass sie stolz ist. Das habe ich im Flur getan. Er ist stehen geblieben und hat sich bedankt."]
            },
            {
                t: "Ehrlich berichten",
                m: 10, l: 5, a: -10, b: 10,
                r: "'Mittagessen: nein. Jacke: nein. Und ja, er lässt sich so nennen.' Sie schreibt mit, man hört den Bleistift. Eine Stunde später hält ein Taxi vor dem Haus. Der Fahrer gibt bei Gabi eine Warmhaltebox ab, 'für den Herrn Doktor, von der Mutter, er weiß schon'. Dr. Wichtig isst Kohlrouladen am Schreibtisch, bei geschlossener Tür. Wer berichtet hat, hat sie ihm nicht gesagt. Bisher.",
                d: ["Kohlrouladen im Taxi", "Die Mutter des Chefs wollte wissen, ob er isst und die Jacke trägt. Ich habe ehrlich geantwortet, zweimal Nein. Eine Stunde später brachte ein Taxi eine Warmhaltebox. Er hat Kohlrouladen gegessen, bei geschlossener Tür. Man hat es bis in den Flur gerochen."]
            },
            {
                t: "Sie mit Gabi verbinden",
                rep: { "Gabi": 5 },
                m: 2, l: 5, a: -5, b: 0,
                r: "'Dafür gibt es bei uns eine Fachfrau.' Du stellst sie an den Empfang durch. Gabi und die Mutter des Chefs telefonieren vierzig Minuten. Danach weiß Gabi, was es mit der Jacke auf sich hat, und die Mutter weiß, wer im Haus mit wem. Gabi kommt eigens zu dir herunter. 'Rosenkohl', sagt sie nur und hält sich am Türrahmen fest.",
                d: ["Vierzig Minuten", "Die Mutter des Chefs wollte von mir wissen, ob er isst. Ich habe sie mit Gabi verbunden. Die beiden haben vierzig Minuten telefoniert. Gabi kam danach zu mir herunter, sagte nur 'Rosenkohl' und musste sich am Türrahmen festhalten."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "fehler" (no best answer, lint-data 12g)
    {
        id: "call_fehler_1",
        char: "Frau Elster",
        title: "Verteiler: Alle",
        text: "Frau Elster flüstert. Sie flüstert sonst nie, sie hat es nicht nötig. 'Herr Müller. Ich habe eine Datei verschickt. An den falschen Verteiler.' Papier raschelt. 'Es ist die Gehaltsliste. Alle Namen, alle Zahlen. Und der Verteiler heißt Alle.' Sie atmet einmal durch die Nase. 'Vor vier Minuten. Ich habe in diesem Haus noch keinen Fehler gemacht, den ich nicht als Erste gefunden hätte.'",
        opts: [
            {
                t: "Erst selbst in die Datei sehen",
                next: "path_fehler_blick",
                m: 5, l: 10, a: -10, b: 5,
                r: "'Ich muss die Datei prüfen, bevor ich etwas tue', sagst du. Das ist nicht gelogen. Du öffnest sie. Du suchst deinen Namen, dann die Namen daneben, und dann sitzt du eine Weile sehr still. Chantal. Markus. Die Spalte ganz rechts heißt 'Sonderzahlung' und ist bei genau einer Person nicht leer. Du schließt die Datei. Erst danach fängst du an zu löschen.",
                d: ["Die Spalte ganz rechts", "Frau Elster hat die Gehaltsliste an alle geschickt und mich flüsternd angerufen. Bevor ich sie gelöscht habe, habe ich hineingesehen. Vier Minuten. Die Spalte ganz rechts heißt 'Sonderzahlung' und ist bei einer einzigen Person nicht leer."]
            },
            {
                t: "Die Mail aus allen Postfächern löschen",
                next: "path_fehler_weg",
                rep: { "Frau Elster": 5 },
                m: 15, l: -10, a: 5, b: 0,
                r: "Du gehst mit dem Admin-Konto durch dreiundachtzig Postfächer und ziehst die Mail heraus, eine nach der anderen, wie Splitter. In Postfach einundsechzig steht sie nicht mehr auf 'ungelesen'. Geöffnet vor zwei Minuten, Anhang gespeichert. Du löschst sie trotzdem. Frau Elster sagst du 'erledigt', und das stimmt bei zweiundachtzig von dreiundachtzig.",
                d: ["Zweiundachtzig von dreiundachtzig", "Frau Elster hat die Gehaltsliste an alle geschickt. Ich habe die Mail aus dreiundachtzig Postfächern gezogen, ohne hineinzusehen. In einem war sie schon geöffnet, der Anhang gespeichert. Ihr habe ich 'erledigt' gesagt. Ich weiß, wessen Postfach es war."]
            },
            {
                t: "'Das müssen Sie melden.'",
                next: "path_fehler_melden",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: 0, b: -5,
                r: "Am anderen Ende wird es still. 'Melden', sagt Frau Elster, als hättest du ein Fremdwort benutzt. 'An wen?' 'An den Datenschutzbeauftragten.' Du hörst einen Ordner aufgehen und wieder zu. 'Gut', sagt sie dann, sehr ruhig. 'Ich melde es. Auf dem Dienstweg, mit Durchschlag.' Sie legt auf, ohne sich zu bedanken. Löschen musst du die Mail trotzdem, aber das ist jetzt eine andere Akte.",
                d: ["Mit Durchschlag", "Frau Elster hat die Gehaltsliste an alle geschickt und wollte, dass ich sie still verschwinden lasse. Ich habe gesagt, das müsse sie melden, an den Datenschutzbeauftragten. Sie hat einen Ordner aufgeschlagen und aufgelegt, ohne Dank."]
            }
        ]
    },
    {
        id: "call_fehler_2c",
        char: "Frau Elster",
        title: "Wie wir das verbuchen",
        reqStory: "path_fehler_blick",
        due: true,
        text: "Frau Elster flüstert nicht mehr. 'Herr Müller. Ich habe mir das Zugriffsprotokoll geben lassen. Von Kevin, der kann das inzwischen.' Papier raschelt. 'Die Datei wurde genau einmal geöffnet, bevor sie verschwand. Vier Minuten lang. Von Ihrem Konto.' Sie macht eine Pause, in der man einen Stempel fallen hören könnte. 'Ich habe einen Fehler gemacht. Sie haben einen gemacht. Die Frage ist, wie wir das verbuchen.'",
        opts: [
            {
                t: "'Wer bekommt eigentlich die Sonderzahlung?'",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -15, b: 10,
                r: "Die Leitung wird sehr kalt. 'Das haben Sie nicht gesehen.' 'Spalte ganz rechts.' Sie legt auf. Zehn Minuten später steht sie in deiner Tür, zum ersten Mal überhaupt, und schließt sie hinter sich. Sie nennt keinen Namen. Sie sagt nur, dass man manche Zahlen besser nicht versteht und dass sie selbst es seit Jahren so hält. Dann wischt sie mit dem Finger über deinen Monitor und sieht sich den Finger an.",
                d: ["Zahlen, die man nicht versteht", "Frau Elster weiß, dass ich in die Gehaltsliste gesehen habe. Ich habe nach der Sonderzahlung gefragt. Zehn Minuten später stand sie in meinem Büro und hat die Tür zugemacht. Einen Namen hat sie nicht genannt. Sie hat Staub von meinem Monitor gewischt und ihn angesehen."]
            },
            {
                t: "'Gegeneinander. Dann steht es null.'",
                rep: { "Frau Elster": 10 },
                m: 5, l: 5, a: 0, b: 0,
                r: "Frau Elster schweigt, und du hörst, wie sie rechnet. 'Aufrechnung', sagt sie schließlich. 'Das ist zulässig.' Sie verlangt keine Zusage, und du gibst keine. Aber als du später an der Buchhaltung vorbeikommst, hebt sie den Blick von der Rechenmaschine und nickt dir zu, wie man jemandem zunickt, mit dem man etwas vergraben hat. Auf deiner nächsten Reisekostenabrechnung fehlt die übliche Rückfrage.",
                d: ["Aufrechnung", "Frau Elster hat im Protokoll gesehen, dass ich in die Gehaltsliste geschaut habe. Ich habe vorgeschlagen, ihren Fehler gegen meinen zu rechnen. 'Aufrechnung, das ist zulässig', hat sie gesagt. Im Flur hat sie mir zugenickt, von der Rechenmaschine aus."]
            },
            {
                t: "Alles zugeben und sich entschuldigen",
                m: 10, l: -5, a: 5, b: -5,
                r: "'Ich habe hineingesehen. Vier Minuten. Es tut mir leid.' Stille. 'Das war mehr, als ich hören wollte', sagt Frau Elster. Sie hätte lieber verhandelt, mit einem Geständnis lässt sich nichts verrechnen. Sie lässt dich eine Verschwiegenheitserklärung unterschreiben, rückwirkend, mit einem Datum, das vor ihrem Fehler liegt. Den Durchschlag behält sie. Er kommt in einen Ordner, auf dessen Rücken nur dein Name steht.",
                d: ["Rückwirkend", "Frau Elster wusste aus dem Protokoll, dass ich in die Gehaltsliste gesehen habe. Ich habe alles zugegeben. Sie hätte lieber verhandelt. Ich habe eine Verschwiegenheitserklärung unterschrieben, rückwirkend. Es gibt jetzt einen Ordner mit meinem Namen auf dem Rücken."]
            }
        ]
    },
    // end of story "fehler"
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "call_tipp_2b",
        char: "Chantal",
        title: "Rein theoretisch",
        reqStory: "path_tipp_heute",
        due: true,
        text: "'Hi Müller! Ganz kurz.' Chantal klingt wie ein Gewinnspiel. 'Sag mal, der Server. Der klingt heute irgendwie müde, oder? Ich hab da so ein Gefühl.' Im Hintergrund raschelt ein Umschlag. 'Nur mal theoretisch: Wenn der jetzt zehn Minuten Pause machen würde. Für die Work-Life-Balance. Im Topf sind hundertzwanzig Euro. Ich würde teilen.'",
        opts: [
            {
                t: "'Der Server macht keine Pause.'",
                m: 5, l: -5, a: 5, b: -5,
                r: "'Schade', sagt Chantal, und es klingt, als hätte sie einen Plan B. Eine halbe Stunde später steht sie vor dem Serverraum, mit einer Gießkanne, 'für die Pflanze'. Im Serverraum steht keine Pflanze. Du nimmst ihr die Kanne ab und bringst sie zum Aufzug. Unterwegs fragt sie, ob Server eigentlich Wasser vertragen. Rein interessehalber.",
                d: ["Für die Pflanze", "Chantal hat auf einen Serverausfall heute gewettet und mir am Telefon die Hälfte vom Topf angeboten. Ich habe abgelehnt. Eine halbe Stunde später stand sie mit einer Gießkanne vor dem Serverraum. Dort gibt es keine Pflanze. Ich habe sie zum Aufzug gebracht, die Kanne habe ich behalten."]
            },
            {
                t: "'Sechzig für mich, und es heißt Wartungsfenster.'",
                rep: { "Chantal": 5, "Markus": -5 },
                m: 15, l: 10, a: -15, b: 10,
                r: "Du kündigst es sogar an, vier Minuten vorher. Zehn Minuten Stillstand. Chantal gewinnt, kreischt und bringt dir sechzig Euro in einem Umschlag mit Glitzer. Markus prüft die Ankündigung, die Uhrzeit und dein Gesicht. 'Wartungsfenster', sagt er. 'Am helllichten Tag.' Er schreibt etwas hinter deinen Namen auf der Liste. Es ist nur ein Wort, und er zeigt es keinem.",
                d: ["Wartungsfenster", "Chantal hatte auf einen Serverausfall heute gesetzt und mir die Hälfte angeboten. Ich habe den Server zehn Minuten heruntergefahren und es Wartungsfenster genannt. Sechzig Euro, in einem Umschlag mit Glitzer. Markus hat ein Wort hinter meinen Namen geschrieben. Ich konnte es nicht lesen."]
            },
            {
                t: "Es Markus stecken",
                rep: { "Markus": 5, "Chantal": -5 },
                m: 5, l: 0, a: -5, b: 0,
                r: "Markus hört zu und wird ernst. Ein Wettbüro lebt vom Vertrauen. Er streicht Chantal von der Liste, vor allen, mit Lineal. Ihr Einsatz bleibt im Topf, als 'Bearbeitungsgebühr'. Chantal nennt das total toxisch und setzt sich an einen anderen Tisch. Dich ernennt Markus zum 'Integritätsbeauftragten' des Tipp-Topfs. Tippen darfst du damit nicht mehr.",
                d: ["Mit Lineal", "Chantal wollte, dass ich den Server für ihre Wette ausfallen lasse, gegen die Hälfte vom Topf. Ich habe es Markus gesteckt. Er hat sie von der Liste gestrichen, mit Lineal, vor allen. Ich bin jetzt Integritätsbeauftragter des Tipp-Topfs und darf nicht mehr tippen."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "call_angebot_2c",
        title: "Die Referenz",
        reqStory: "path_angebot_zahl",
        due: true,
        text: "'NetzWerk Nord, Personalabteilung, Brinkmann. Herr Müller? Sie sind als Referenz angegeben.' Kevin hat dich angegeben, ohne zu fragen. 'Wir haben nur drei kurze Fragen zu Ihrem Auszubildenden. Erstens: Arbeitet er selbstständig? Zweitens: Wie geht er mit Fehlern um? Und drittens, das fragen wir immer.' Sie macht eine Pause. 'Würden Sie ihn wieder einstellen?'",
        opts: [
            {
                t: "'Brauchen Sie auch einen Senior?'",
                m: 5, l: 5, a: -10, b: 5,
                r: "Stille in der Leitung. Dann Tastaturklappern. 'Wir hätten da tatsächlich etwas', sagt Frau Brinkmann. 'Allerdings bräuchten wir dann auch von Ihnen eine Referenz. Wen dürfen wir anrufen?' Du denkst nach. Dr. Wichtig. Frau Elster. Markus. Du gehst das ganze Haus durch, Stockwerk für Stockwerk. Am Ende nennst du Kevin.",
                d: ["Wen dürfen wir anrufen?", "Die Konkurrenz rief an, ich sei Kevins Referenz. Ich habe gefragt, ob sie auch einen Senior brauchen. Brauchen sie. Aber dann wollen sie eine Referenz über mich. Ich bin das ganze Haus durchgegangen. Am Ende habe ich Kevin genannt."]
            },
            {
                t: "Ihn wegloben",
                rep: { "Kevin": 10 },
                m: 5, l: 0, a: -5, b: 0,
                r: "'Selbstständig? Der Mann arbeitet so selbstständig, dass ich oft erst hinterher davon erfahre.' Du lügst kein einziges Mal. Frau Brinkmann schreibt mit und ist begeistert. Die Zusage hat Kevin noch am selben Tag im Postfach. Er kommt damit zu dir und umarmt dich, bevor du ausweichen kannst. 'Du hast für mich gelogen', sagt er gerührt. Du lässt ihn in dem Glauben.",
                d: ["Kein einziges Mal gelogen", "NetzWerk Nord wollte von mir eine Referenz über Kevin. Ich habe gesagt, er arbeite so selbstständig, dass ich oft erst hinterher davon erfahre. Sie waren begeistert. Kevin hat die Zusage bekommen und mich umarmt. Er glaubt, ich hätte für ihn gelogen."]
            },
            {
                t: "Die Wahrheit sagen",
                rep: { "Kevin": -5 },
                m: 10, l: -10, a: 5, b: -10,
                r: "Du sagst es, wie es ist. Der Drucker. Das Etikett auf dem Notausschalter. Dass er das WLAN einmal umbenannt hat, in etwas, das du nicht wiederholen möchtest. Frau Brinkmann wird mit jedem Punkt stiller. 'Verstehe', sagt sie. Die Absage kommt schriftlich. Kevin zeigt sie dir. 'Die schreiben, meine Referenz sei sehr ausführlich gewesen.' Er sieht dich an, länger als sonst.",
                d: ["Sehr ausführlich", "Die Konkurrenz wollte von mir eine Referenz über Kevin. Ich habe die Wahrheit gesagt, mit Drucker und Notausschalter. Die Absage kam schriftlich. Seine Referenz sei sehr ausführlich gewesen, stand darin. Kevin hat mir das Blatt gezeigt und mich lange angesehen."]
            }
        ]
    },
    // end of story "angebot"
];
