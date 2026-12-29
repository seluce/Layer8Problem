export const party = [

	{
		id: "party_start",
		title: "SYSTEM OVERRIDE: Synergy-Gala",
		text: "16:30 Uhr. Du fährst gerade den Rechner runter und willst unauffällig durch den Hinterausgang verschwinden. Chantal fängt dich ab und klebt dir im Vorbeigehen einen grellen 'Hello my name is'-Sticker direkt auf die Stirn. Du bist gefangen: Willkommen auf der GlobalCorp Sommerfeier.\n\nDas Event beginnt im großen Saal. Der CEO, Dr. Wichtig, hält gerade eine unfassbar zähe, 45-minütige Präsentation über 'Agiles Feiern im Zeitalter der KI'. Der Beamer ist unscharf, jemand hat den Laserpointer geklaut und die Klimaanlage ist offensichtlich ausgefallen.",
		opts: [
			{ t: "Klatschend ertragen", a: 25, r: "Du stehst in der Menge und klatschst brav im Takt der Floskeln. Es ist furchtbar peinlich, dir läuft der Schweiß den Rücken hinunter und deine Aggression steigt mit jedem weiteren Buzzword ins Unermessliche.", d: ["Agiles Feiern", "Auf dem Weg zum Hinterausgang hat Chantal mir ein Namensschild auf die Stirn geklebt. Dann fünfundvierzig Minuten Rede von Dr. Wichtig, unscharf. Ich habe geklatscht, wenn die anderen klatschten."], next: "party_hub" },
			{ t: "Stecker vom Beamer ziehen", l: 10, a: -15, r: "Du tust so, als würdest du stolpern. Ein 'technischer Defekt' beendet die Rede vorzeitig. Ein kollektives, leises Aufatmen geht durch den Saal. Du bist der stille Held der ersten Stunde.", d: ["Technischer Defekt", "Die Sommerfeier begann mit einer Rede über agiles Feiern. Ich bin über das Kabel vom Beamer gestolpert, mit Anlauf. Der ganze Saal hat ausgeatmet."], next: "party_hub" },
			{ t: "Aufs Handy starren und abdriften", l: 20, a: 5, r: "Du scrollst völlig apathisch durch Reddit. Der CEO redet und redet, aber du bist geistig längst im Feierabend-Modus. Sehr entspannend, auch wenn das Stehen nervt.", d: ["Hello my name is", "Während der Rede von Dr. Wichtig habe ich im Telefon gelesen, fünfundvierzig Minuten lang. Den Aufkleber hatte ich da noch auf der Stirn. Das hat mir erst später jemand gesagt."], next: "party_hub" }
		]
	},
	{
		id: "party_hub",
		title: "Der Party-Hub",
		// The hub comes up twelve times. Three versions by progress give the
		// evening an arc: arrival, peak, last hour. The engine picks by
		// partyProgress and divides the stations by however many versions are
		// listed here - more of them need no code change (engine_core.reset).
		textByProgress: [
			"Das Neonlicht flackert ungesund und aus den Boxen dröhnt der Bass.\n\nDu stehst im Vorraum. Noch riecht es nach Bohnerwachs statt nach Bier. Die Leute stehen in Grüppchen und halten ihre Gläser wie Schutzschilde. Wohin jetzt?",
			"Der Bass ist lauter geworden, oder du bist es gewohnt.\n\nIm Vorraum ist kein Durchkommen mehr. Jemand hat den Sticker von deiner Stirn abgezogen und an die Wand geklebt, gleich neben drei andere. Du siehst Kollegen, die sich heute Dinge erlauben, für die sie sich am Montag in Grund und Boden schämen werden. Wohin jetzt?",
			"Die Krawatten sind gelockert und die Gespräche eine Spur zu laut.\n\nIm Vorraum übt ein Kollege halblaut eine Rede, die er nie halten wird. Jemand fragt dich zum dritten Mal, ob du 'der von der IT' bist. Wohin jetzt?",
			"Die Musik läuft weiter, aber es tanzt niemand mehr.\n\nIm Vorraum stehen halbleere Gläser auf jeder Fläche, die nicht senkrecht ist. Zwei Kollegen suchen ihre Jacken, ein dritter erklärt jemandem sehr ausführlich das Ticketsystem. Wohin noch?"
		],
		text: "Das Neonlicht flackert ungesund und aus den Boxen dröhnt der Bass.\n\nDu stehst im Vorraum. Die Luft ist stickig, der Lärm ohrenbetäubend. Du siehst Kollegen, die sich heute Dinge erlauben, für die sie sich am Montag in Grund und Boden schämen werden. Wohin jetzt?",
		opts: [
			{ t: "Zur Bar - Markus, Kevin & Co.", action: { fn: "goToPartyStation", args: ["bar"] }, checkPool: "bar" },
			{ t: "Zum Buffet - essen und überleben", action: { fn: "goToPartyStation", args: ["buffet"] }, checkPool: "buffet" },
			{ t: "Zur Tanzfläche - Lärm und Peinlichkeiten", action: { fn: "goToPartyStation", args: ["dance"] }, checkPool: "dance" },
			{ t: "In die Lounge - Gabi und Gerüchte", action: { fn: "goToPartyStation", args: ["lounge"] }, checkPool: "lounge" },
			{ t: "Vor die Tür - zur Raucher-Ecke", action: { fn: "goToPartyStation", args: ["outside"] }, checkPool: "outside" },
			{ t: "Auf die Toilette flüchten", action: { fn: "goToPartyStation", args: ["toilet"] }, checkPool: "toilet" }
		]
	},
        
	// --- BAR EVENTS (7) ---
	{
		id: "party_bar_1", loc: "bar",
		char: "Markus",
		title: "Die Krypto-Predigt",
		text: "Du näherst dich der Bar. Markus aus dem Vertrieb hat Azubi Kevin in die Ecke gedrängt. Markus hat offensichtlich schon den dritten Scotch intus und erklärt dem völlig überforderten Azubi lautstark, wie man 'High-Ticket-Synergien' in neue Krypto-Coins investiert. Kevin sieht aus, als würde er gleich anfangen zu weinen oder sich übergeben.",
		opts: [
			{ t: "Markus direkt beleidigen", a: -10, l: -10, r: "'Markus, das ist ein glorifiziertes Schneeballsystem für BWL-Justusse', sagst du eiskalt. Die Musik scheint kurz zu stoppen. Markus läuft hochrot an, schnaubt verächtlich und stürmt beleidigt zur Toilette. Kevin haucht dir ein leises 'Danke' zu.", d: ["Ein Schneeballsystem", "Markus hat an der Bar dem Azubi Krypto verkauft. Ich habe es beim Namen genannt. Er ist rot angelaufen und zur Toilette gestürmt, und Kevin hat 'Danke' gehaucht."], next: "party_hub" },
			{ t: "Kevin mit Server-Notfall retten", a: -15, r: "Du drängst dich mit hochwichtiger Miene dazwischen und tippst hektisch auf dein Handy. 'Kevin! Das Rechenzentrum brennt, wir müssen los!' Du zerrst ihn weg. Markus merkt es nicht einmal und erklärt der leeren Wand weiter das Prinzip von Proof-of-Work.", d: ["Das Rechenzentrum brennt", "Kevin stand mit dem Rücken zur Wand, und Markus erklärte ihm Coins. 'Das Rechenzentrum brennt', habe ich gerufen und ihn weggezogen. Markus hat es der Wand zu Ende erklärt."], next: "party_hub" },
			{ t: "Markus eine eigene Blockchain pitchen", a: 30, l: 15, r: "Du erfindest spontan die 'GlobalCoin', gedeckt durch die Kaffeebohnen der Kantine. Es ist unfassbar peinlich, aber Markus holt sofort begeistert seinen Notizblock raus. Du spürst, wie deine eigene Seele vor Fremdscham ein wenig zusammenschrumpft.", d: ["GlobalCoin", "An der Bar eine Währung erfunden, gedeckt durch die Kaffeebohnen der Kantine. Markus hat mitgeschrieben. Er wollte wissen, wie viele Bohnen es insgesamt gibt."], next: "party_hub" },
			{ t: "Popcorn holen und das Schauspiel genießen", l: 25, a: 10, r: "Du holst dir genüsslich ein kühles Bier, lehnst dich bequem an den Tresen und beobachtest das Schauspiel. Kevins stummer Hilfeschrei in seinen Augen ist heute Abend deine persönliche, hochklassige Unterhaltungsshow.", d: ["Bier und Vorstellung", "Markus hatte Kevin in der Ecke und redete über Synergien. Ich habe mir ein Bier geholt und mich an den Tresen gelehnt. Kevin hat mir mit den Augen Zeichen gegeben, sehr deutliche."], next: "party_hub" }
		]
	},
	{
		id: "party_bar_2", loc: "bar",
		title: "Shots mit dem Vertrieb",
		text: "Ein Pulk von Vertrieblern hat die Theke gekapert. Der Abteilungsleiter bestellt eine Runde extrem billigen Tequila für alle Umstehenden – auch für dich. 'Auf die Keller-Kinder aus der IT!', brüllt er. Alle starren dich erwartungsvoll an.",
		opts: [
			{ t: "Den Shot eiskalt exen", l: 35, a: -20, r: "Das Zeug brennt wie 90-prozentiges Desinfektionsmittel und schmeckt nach Reue. Aber die Vertriebler johlen und klopfen dir auf die Schultern! Die Anspannung des Tages verschwindet schlagartig.", d: ["Auf die Kellerkinder", "Der Vertrieb hat Tequila bestellt, auf die Kellerkinder aus der IT. Ich habe ihn getrunken. Sie haben mir auf die Schulter geschlagen, alle auf dieselbe."], next: "party_hub" },
			{ t: "Den Shot heimlich in den Ficus kippen", l: 15, a: 0, r: "Während die Meute brüllt und die Köpfe in den Nacken wirft, kippst du das Gift in einer fließenden Bewegung in den armen Ficus neben dir. Der Baum wird das Wochenende wohl nicht überleben, aber du behältst einen klaren Kopf.", d: ["Der Ficus trinkt mit", "Der Tequila vom Vertrieb ging in den Ficus neben mir, in einer Bewegung. Niemand hat etwas gemerkt. Ein Blatt fiel ab, das kann auch Zufall sein."], next: "party_hub" },
			{ t: "Lautstark und genervt ablehnen", a: 25, r: "'Ich trinke nicht mit Leuten, die nicht mal ein PDF drehen können', verkündest du lautstark. Die feuchtfröhliche Stimmung kippt in Sekundenbruchteilen auf den Nullpunkt. Du stehst stolz, aber völlig isoliert an der Bar.", d: ["Kein PDF drehen", "Dem Vertrieb erklärt, warum ich nicht mit ihm trinke: Er kann kein PDF drehen. Es wurde sehr ruhig an der Bar. Einer hat leise gefragt, wie das denn geht."], next: "party_hub" },
			{ t: "Wasser im Shotglas vortäuschen", l: 10, a: -5, r: "Du tauschst das Glas unauffällig gegen Leitungswasser aus, reißt die Arme hoch und machst mit. Maximale Integration bei minimalem Hirnschwund.", d: ["Wasser im Schnapsglas", "Mit dem Vertrieb angestoßen, in meinem Glas war Leitungswasser. Ich habe das Gesicht dazu gemacht. Beim dritten Mal wurde ich dafür gelobt, wie viel ich vertrage."], next: "party_hub" }
		]
	},
	{
		id: "party_bar_3", loc: "bar",
		char: "Kevin",
		title: "Der zapfende Azubi",
		text: "Der externe Barkeeper ist rauchen gegangen. Kevin versucht heimlich, ein Bier zu zapfen. Er reißt den Hahn auf. Das Glas besteht zu 95% aus Schaum, das Fass spuckt und das teure Pils droht überzulaufen.",
		opts: [
			{ t: "Die Zapfanlage fachgerecht bedienen", l: -15, a: -10, r: "Du schiebst Kevin sanft, aber bestimmt beiseite und zeigst ihm den heiligen 45-Grad-Winkel der Schankkunst. Das goldene Nass fließt perfekt ins Glas.", d: ["45 Grad", "Kevin hat heimlich gezapft, und es kam nur Schaum. Ich habe ihm den Winkel gezeigt. Das Bier wurde schön, und er hielt es hoch wie ein Zeugnis."], next: "party_hub" },
			{ t: "Ihn lauthals auslachen", a: 20, r: "Du lachst so laut und dreckig, dass Kevin panisch zusammenzuckt. Er lässt das Glas fallen und eine klebrige, schaumige Sauerei ergießt sich über seine neuen Sneaker. Fies, aber für dich extrem befriedigend.", d: ["Schaum auf den Sneakern", "Kevin am Zapfhahn, das Glas voller Schaum. Ich habe so laut gelacht, dass er es fallen ließ. Seine neuen Schuhe haben danach bei jedem Schritt geschmatzt."], next: "party_hub" },
			{ t: "Fass übernehmen und ausschenken", l: 40, a: -20, r: "Du legst dein Sakko ab und ernennst dich selbst zum inoffiziellen Schankwart der Gala. Innerhalb von Minuten hast du eine Schlange glücklicher, durstiger Kollegen vor dir. Du arbeitest zwar wieder, aber du bist der unangefochtene König der Bar.", d: ["Schankwart Müller", "Der Barkeeper war rauchen, und ich habe das Zapfen übernommen, ohne Sakko. Es gab eine Schlange. Ich habe Nummern vergeben wollen, das hat aber niemand verstanden."], next: "party_hub" }
		]
	},
	{
		id: "party_bar_4", loc: "bar",
		title: "Cocktail-Roulette",
		text: "Ein Kollege aus der Buchhaltung mischt sich einen Cocktail: Blauer Pfefferminz-Sirup, Wodka und Weizenbier. Es sieht aus wie giftiges Spülwasser. 'Willste auch mal nippen?'",
		opts: [
			{ t: "Mutig einen winzigen Schluck nehmen", l: 20, a: 20, r: "Du opferst dich für die Wissenschaft. Es schmeckt nach abgelaufener Zahnpasta, abgestandener Hefe und purem Schmerz. Dein Magen rebelliert sofort. Eine der schlechtesten Entscheidungen deines Lebens.", d: ["Blau mit Weizen", "Für die Wissenschaft an einem Cocktail genippt, Minzsirup, Wodka und Weizenbier. Er war blau. Meine Zunge ist es auch."], next: "party_hub" },
			{ t: "Ihn probieren lassen und zuschauen", a: 15, l: 10, r: "Der Buchhalter nimmt einen großen Schluck, seine Augen weiten sich in panischer Reue. Er würgt, schlägt sich die Hand vor den Mund und sprintet im Vollsprint Richtung Herrentoilette.", d: ["Der Buchhalter und sein Cocktail", "Ein Kollege aus der Buchhaltung hat Minzsirup mit Weizenbier gemischt, und ich habe ihn zuerst trinken lassen. Er sah mich noch an. Dann ist er gerannt."], next: "party_hub" },
			{ t: "Den Becher aus der Hand schlagen", a: 10, l: -5, r: "'Das ist ein Verbrechen gegen den guten Geschmack und die Leber!', rufst du und schlägst ihm den Becher aus der Hand. Er guckt traurig auf die klebrige Pfütze, aber du hast gerade Schlimmeres verhindert.", d: ["Aus der Hand geschlagen", "Jemand wollte ein blaues Getränk mit Weizenbier trinken, das habe ich verhindert, mit der flachen Hand. Er hat die Pfütze lange angesehen. Eine Fliege ist gelandet und liegen geblieben."], next: "party_hub" }
		]
	},
	{
		id: "party_bar_5", loc: "bar",
		title: "Die goldene Firmenkarte",
		text: "Du bemerkst, dass Dr. Wichtig seine schwarze Firmen-Kreditkarte auf dem klebrigen Tresen vergessen hat. Der Barkeeper fragt gerade: 'Auf wessen Deckel gehen die fünf Flaschen Champagner dort drüben?'",
		opts: [
			{ t: "Auf die Firmenkarte zeigen", l: 20, a: -10, r: "'Geht alles auf den Chef!', brüllst du durch die Bar und zeigst auf die Karte. Die Umstehenden jubeln ekstatisch. Der Barkeeper fängt an auszuschenken. Der Chef wird morgen beim Blick auf die Abrechnung bitterlich weinen.", d: ["Geht auf den Chef", "Die Kreditkarte von Dr. Wichtig lag auf dem Tresen. Fünf Flaschen Champagner, ich habe auf die Karte gezeigt. Es wurde gejubelt, und er hat mitgejubelt, ohne zu wissen, worüber."], next: "party_hub" },
			{ t: "Die Karte dem Chef zurückbringen", l: -10, a: -5, r: "Du suchst den CEO in der Menge und drückst ihm die Karte in die Hand. Er grunzt nur ein knappes 'Danke' und wendet sich wieder ab.", d: ["Die Karte zurückgebracht", "Dr. Wichtig hatte seine Firmenkarte an der Bar liegen lassen. Ich habe sie ihm gebracht, quer durch den Saal. 'Danke', sagte er und nahm mich dabei für einen Kellner."], next: "party_hub" },
			{ t: "Dir selbst noch 3 Cocktails bestellen", l: 30, a: -15, r: "Du nutzt die Gunst der Stunde eiskalt aus. Der Champagner war dir zu riskant, aber drei edle Mojitos fallen auf der Rechnung sicher nicht ins Gewicht. Du fühlst dich wie ein kriminelles Genie.", d: ["Drei Mojitos", "Auf die Firmenkarte von Dr. Wichtig drei Mojitos bestellt. Nur drei. Ich habe sie nebeneinandergestellt, die Minze nach links, und mich sehr gerissen gefühlt."], next: "party_hub" }
		]
	},
	{
		id: "party_bar_6", loc: "bar",
		title: "Der Gesundheits-Apostel",
		text: "Zwischen dir und einem kühlen Bier steht das 'Feel-Good-Management' und blockiert den Kühlschrank. 'Alkohol ist Gift für die Synergien! Trink dieses energetisierte Ingwer-Wasser!'",
		opts: [
			{ t: "Ihn wegschieben: 'Ich brauche Hopfen!'", a: -10, l: 0, r: "Du schiebst ihn bestimmt zur Seite, reißt den Kühlschrank auf und greifst dir das eisgekühlte Pils. 'Toxische Männlichkeit!', flüstert er entsetzt, während du zischend den Kronkorken abhebelst.", d: ["Ich brauche Hopfen", "Zwischen mir und dem Kühlschrank stand das Feel-Good-Management mit Ingwerwasser. Ich habe es zur Seite geschoben. 'Toxisch', flüsterte es, und dann zischte der Kronkorken."], next: "party_hub" },
			{ t: "'Bier ist auch nur Getreidesmoothie.'", l: 15, a: 5, r: "Du verwickelst ihn in eine hochgradig absurde, pseudowissenschaftliche Diskussion über die isotonischen Vorteile von Weizenbier, bis er entnervt die Augen verdreht und aufgibt. Sieg durch Nervtötung.", d: ["Getreidesmoothie", "Jemand vom Feel-Good-Management wollte mir das Bier ausreden. Ich habe zehn Minuten lang isotonisch argumentiert. Am Ende hat er selbst den Kühlschrank aufgemacht."], next: "party_hub" },
			{ t: "Sich fügen und Ingwer-Wasser trinken", l: 5, a: 15, r: "Du fügst dich deinem Schicksal und nimmst einen Schluck. Es schmeckt wie scharfe Seife gemischt mit Spülwasser. Du ärgerst dich maßlos über deine eigene Schwäche und Rückgratlosigkeit.", d: ["Energetisiert", "Ingwerwasser getrunken, weil einer vom Feel-Good-Management davorstand. Es schmeckt nach scharfer Seife. Ich habe 'interessant' gesagt und dabei das Bier hinter ihm angesehen."], next: "party_hub" }
		]
	},
	{
		id: "party_bar_7", loc: "bar",
		title: "Der Pink Drink",
		text: "Der gestresste Barkeeper drückt dir kommentarlos ein riesiges, knallpinkes Getränk mit drei Schirmchen und einer Wunderkerze in die Hand. 'Für Chantal, bring ihr das mal!'",
		opts: [
			{ t: "Das Glas einfach stehen lassen", l: 10, a: 0, r: "Du bist Systemadministrator und kein Butler. Du drehst dich einfach um und gehst. Irgendein armer Praktikant wird sich dem flammenden Glas schon annehmen müssen.", d: ["Kein Butler", "Der Barkeeper gab mir einen rosa Drink mit Wunderkerze, für Chantal. Ich habe ihn hingestellt und bin gegangen. Von Weitem sah man ihn noch eine Weile sprühen."], next: "party_hub" },
			{ t: "Selbst trinken", l: 25, a: -10, r: "Du ziehst den Strohhalm durch. Eine Geschmacksexplosion aus purem Sirup-Zucker und billigem Wodka! Du fühlst dich fantastisch, auch wenn du mit dem leuchtenden Drink und der Wunderkerze völlig albern aussiehst.", d: ["Drei Schirmchen", "Chantals Getränk selbst getrunken, es war rosa und brannte oben. Zucker und Wodka. Die Schirmchen habe ich in der Brusttasche."], next: "party_hub" },
			{ t: "Es brav zu Chantal bringen", l: -10, a: 5, r: "Du spielst den gehorsamen Kellner und balancierst das Ungetüm durch die Menge. Chantal nimmt es ohne ein einziges 'Danke' entgegen und dreht sich sofort wieder weg.", d: ["Durch die Menge balanciert", "Einen brennenden rosa Drink quer durch den Saal getragen, für Chantal. Sie hat ihn genommen und weitergeredet. An meinem Ärmel ist ein kleines Loch."], next: "party_hub" }
		]
	},

	// --- BUFFET EVENTS (7) ---
	{
		id: "party_buffet_1", loc: "buffet",
		char: "Egon",
		title: "Der Mett-Wächter",
		text: "Hausmeister Egon bewacht das Buffet. Er hat ein wachsames Auge auf den gigantischen Mett-Igel. 'Halt! Jeder nur ein Brötchen! Die Geschäftsführung hat noch nicht gegessen!', knurrt er.",
		opts: [
			{ t: "Diskutieren und Rechte einfordern", a: 25, l: -5, r: "Du beginnst eine hitzige, 10-minütige Debatte über Arbeitnehmerrechte am Buffet. Egon verschränkt die Arme und bleibt stur wie eine Betonmauer. Du gehst hungrig, gestresst und mit viel zu hohem Blutdruck.", d: ["Jeder nur ein Brötchen", "Egon hat den Mett-Igel bewacht. Ich habe zehn Minuten über Arbeitnehmerrechte gesprochen, mit Paragrafen. Er hat zugehört, die Arme verschränkt. Gegessen habe ich dann Salzstangen."], next: "party_hub" },
			{ t: "Aggressiv zugreifen", a: -10, l: -10, r: "Du schiebst Egon resolut zur Seite. 'Ich arbeite 60 Stunden die Woche, ich nehme mir jetzt, was ich will!' Egon ist von deiner plötzlichen Alpha-Energie so perplex, dass er dich mit offenem Mund gewähren lässt.", d: ["Sechzig Stunden", "Egon am Mett-Igel beiseitegeschoben. Ich arbeite sechzig Stunden, habe ich gesagt. Er stand mit offenem Mund da, und ich hatte das Mett schon im Mund."], next: "party_hub" },
			{ t: "Mit einem Fachbegriff verwirren", l: 15, r: "Du rufst mit gespielter Panik: 'Egon, schnell! Hinten am Verteilerkasten im Flur leckt das Siphon!' Egon reißt die Augen auf und rennt los. Du lachst leise und schaufelst dir ungestört einen massiven Berg Mett auf den Teller.", d: ["Der Siphon leckt", "Egon weggelockt vom Mett-Igel, mit einem undichten Siphon im Verteilerkasten. So etwas gibt es nicht. Er war trotzdem zehn Minuten weg, und mein Teller war sehr hoch."], next: "party_hub" }
		]
	},
	{
		id: "party_buffet_2", loc: "buffet",
		char: "Frau Elster",
		title: "Die Tupper-Mafia",
		text: "Frau Elster hockt halb hinter einer Tischdecke und schaufelt heimlich, aber extrem schnell, Unmengen an teuren Scampi in eine riesige Plastikdose. Als sie dich bemerkt, erstarrt sie.",
		opts: [
			{ t: "Wortlos eine eigene Dose rausholen", l: 30, a: -15, r: "Ihr nickt euch schweigend und mit tiefem Verständnis zu. Wie ein gut geöltes Syndikat plündert ihr das Buffet und stopft die feinsten Stücke in eure Tupperdosen. Eine unheilige, aber extrem leckere Allianz.", d: ["Zwei Dosen", "Frau Elster hat hinter der Tischdecke Scampi in eine Dose geschaufelt. Ich hatte auch eine dabei. Wir haben nicht gesprochen. Sie hat mir den Lachs gezeigt."], next: "party_hub" },
			{ t: "Laut räuspern und missbilligend gucken", a: 20, r: "Sie wird knallrot im Gesicht, packt die halbvolle Dose panisch in ihre Handtasche und zischt beim Weggehen: 'Petze!'. Du stehst als moralischer Sieger vor den vollen Platten und grinst.", d: ["Petze", "Frau Elster mit einer Plastikdose voller Scampi überrascht. Ich habe mich geräuspert. 'Petze', sagte sie und ging, und aus ihrer Handtasche tropfte es ein wenig."], next: "party_hub" },
			{ t: "'Das kostet einen Teller für mich.'", a: 0, l: 20, r: "Sie seufzt extrem genervt, legt dir aber ordentlich von dem teuren Roastbeef auf deinen eigenen Teller. 'Dafür halten Sie den Mund, Müller!' Deal akzeptiert. Schweigen schmeckt köstlich.", d: ["Ein Teller Roastbeef", "Für mein Schweigen über die Scampi in Frau Elsters Dose gab es Roastbeef. Sie hat selbst aufgelegt, fünf Scheiben. Die sechste hat sie wieder zurückgenommen."], next: "party_hub" }
		]
	},
	{
		id: "party_buffet_3", loc: "buffet",
		title: "Veganer Krieg",
		text: "Der 'High-Protein-Tofu-Salat' steht gefährlich nah an der bayerischen Wurstplatte. Irgendjemand hat die Vorlege-Löffel vertauscht. Die Stimmung unter den Gästen ist angespannt.",
		opts: [
			{ t: "Öl ins Feuer gießen", a: 40, l: 15, r: "Du stellst dich mitten in die Menge und rufst theatralisch: 'Sagt mal, ist in dem Bio-Tofu eigentlich Schweinespeck für den Geschmack?!' Das laute Chaos und die Empörung, die daraufhin ausbrechen, sind absolut filmreif.", d: ["Schweinespeck im Tofu", "Am Buffet laut gefragt, ob im Tofu Speck ist. Danach flog ein Löffel. Jemand rief nach dem Betriebsrat, und der stand mit einer Wurst daneben."], next: "party_hub" },
			{ t: "Einfach Salat nehmen und gehen", l: 10, a: 5, r: "Du mischst dich gar nicht erst ein, schnappst dir hastig ein bisschen Grünzeug und verlässt die Gefahrenzone, bevor die ersten Fetzen und Beleidigungen fliegen. Gut für die Nerven.", d: ["Ein bisschen Grünzeug", "Am Buffet stritten sie über vertauschte Löffel. Ich habe etwas Grünes genommen und bin gegangen. Später habe ich gesehen, dass es Petersilie war."], next: "party_hub" },
			{ t: "Löffel heimlich reinigen und sortieren", l: -15, a: -10, r: "Du putzt die Löffel penibel mit einer Serviette ab und legst sie exakt an ihren richtigen Platz zurück. Du hast soeben einen blutigen Bürgerkrieg am Buffet verhindert. Niemand merkt es, aber du weißt es.", d: ["Die Löffel sortiert", "Zwischen Tofu und Wurstplatte waren die Löffel vertauscht. Ich habe sie abgewischt und zurückgelegt, während alle stritten. Danach haben alle weitergestritten, aber mit den richtigen."], next: "party_hub" }
		]
	},
	{
		id: "party_buffet_4", loc: "buffet",
		char: "Kevin",
		title: "Das Schokobrunnen-Drama",
		text: "Der Schokobrunnen läuft über! Kevin hat ein gigantisches Stück Melone reingeworfen, das den Abfluss blockiert. Die klebrige Flut nähert sich dem weißen Teppich.",
		opts: [
			{ t: "Den Stecker der Pumpe ziehen", l: 0, a: 10, r: "Du kriechst unter den Tisch und ziehst gnadenlos den Stromstecker. Der Brunnen versiegt röchelnd. Die Umstehenden buhen dich lautstark aus, weil das Dessert gestrichen ist, aber du hast einen Wasserschaden verhindert.", d: ["Stecker unter dem Tisch", "Der Schokobrunnen lief über, und ich bin unter den Tisch gekrochen und habe den Stecker gezogen. Von unten hörte ich, wie sie buhten. Es ist ganz gemütlich dort."], next: "party_hub" },
			{ t: "Die Melone mutig rausfischen", l: -20, a: 15, r: "Du greifst todesmutig in die kochend warme, braune Masse und ziehst den verklebten Melonenklotz heraus. Dein Hemdärmel ist ruiniert und klebt fürchterlich, aber der weiße Teppich ist gerettet. Ein stummer Opfertod.", d: ["Bis zum Ellbogen", "Kevin hatte ein Stück Melone in den Schokobrunnen geworfen. Ich habe es herausgeholt, mit der Hand. Der Ärmel ist steif geworden und riecht nach Geburtstag."], next: "party_hub" },
			{ t: "Einen Erdbeer-Spieß reinhalten", l: 25, a: -10, r: "Nach uns die Sintflut! Du nutzt die wilde Fontäne aus flüssiger Schokolade gnadenlos aus. Als der Teppich endgültig ruiniert ist, bist du schon lange satt und weit weg.", d: ["Ein Erdbeerspieß", "Der Schokobrunnen war nicht mehr aufzuhalten, also habe ich einen Spieß hineingehalten. Noch einen. Als die Schokolade den Teppich erreichte, war ich bei der Ananas."], next: "party_hub" }
		]
	},
	{
		id: "party_buffet_5", loc: "buffet",
		title: "Die VIP-Zone",
		text: "Am Ende des Buffets gibt es eine Schale mit echtem Kaviar und Austern. Ein Schild sagt: 'Nur für Management'. Dir tropft der Zahn.",
		opts: [
			{ t: "Vorschriften einhalten", a: 15, l: -5, r: "Du begnügst dich brav mit dem wässrigen Kartoffelsalat. Während du kaust, musst du zusehen, wie Dr. Wichtig drüben eine teure Auster nach der anderen wegschlürft. Die Klassengesellschaft tut weh.", d: ["Nur für Management", "Es gab Austern, aber nicht für uns. Ich habe wässrigen Kartoffelsalat gegessen und Dr. Wichtig beim Schlürfen zugehört. Er macht es mit geschlossenen Augen."], next: "party_hub" },
			{ t: "Schild unauffällig vertauschen", a: 10, l: 15, r: "Du tauschst flink das VIP-Schild mit dem vom 'Veganen Soja-Eintopf'. Die Verwirrung der Manager, die sich plötzlich über den Matsch beugen, ist schlichtweg unbezahlbar.", d: ["Schilder getauscht", "Das Schild 'Nur für Management' steht seit heute Abend vor dem Soja-Eintopf. Vier Abteilungsleiter haben sich einen Teller geholt. Einer hat nachgenommen."], next: "party_hub" },
			{ t: "Skrupellos zugreifen", a: -5, l: 20, r: "Du schaufelst dir den absoluten Luxus auf deinen Pappteller. Ein Abteilungsleiter starrt dich fassungslos an, ist aber so schockiert von deiner Dreistigkeit, dass er kein Wort herausbringt. Du isst wie ein Kaiser.", d: ["Kaviar auf Pappe", "Mir Kaviar auf den Pappteller geschaufelt, vor den Augen eines Abteilungsleiters. Er hat nichts gesagt. Ich habe ihm zugeprostet, mit einer Auster."], next: "party_hub" }
		]
	},
	{
		id: "party_buffet_6", loc: "buffet",
		title: "Der Saucen-Unfall",
		text: "Jemand vor dir hat gekleckert. Auf dem Boden liegt ein dicker Flatschen Ketchup. Die HR-Chefin stöckelt in ihren teuren Prada-Schuhen genau darauf zu.",
		opts: [
			{ t: "Schweigen und zusehen", l: 15, a: 25, r: "*Pflatsch*. Sie rutscht voll aus, rudert wild mit den Armen und Ketchup spritzt großflächig auf ihr weißes Kleid. Du siehst still grinsend zu.", d: ["Ketchup auf Weiß", "Vor dem Buffet lag Ketchup, und Sabines Chefin kam in weißen Sachen darauf zu. Ich habe es gesehen und nichts gesagt. Es ging sehr langsam."], next: "party_hub" },
			{ t: "Schnell selbst durchlaufen", l: 5, a: 5, r: "Du trittst absichtlich voll rein und verwischst die rote Pfütze auf dem Boden. Jetzt klebt zwar dein linker Schuh bei jedem Schritt, aber die tückische Falle für die Kollegin ist entschärft.", d: ["Der linke Schuh", "In eine Ketchup-Pfütze getreten, absichtlich, damit die Personalchefin nicht darauf ausrutscht. Mein linker Schuh klebt. Man hört, wo ich bin."], next: "party_hub" },
			{ t: "'Achtung, Ketchup!'", l: -5, a: -10, r: "Sie stoppt im letzten Moment, wankt kurz auf den hohen Hacken und atmet auf. 'Puh, danke Müller! Das Kleid war teuer! Sie sind mein Held!' Dein Karma-Konto füllt sich.", d: ["Achtung, Ketchup!", "Die Personalchefin vor einer Ketchup-Pfütze gewarnt, eine Handbreit vor dem Kleid. Ich sei ihr Held. Sie hat sich dann den Namen auf meiner Stirn notiert."], next: "party_hub" }
		]
	},
	{
		id: "party_buffet_7", loc: "buffet",
		char: "Kevin",
		title: "Deko-Fresser",
		text: "Du siehst, wie Kevin verzweifelt auf einem Stück Deko-Zitrone mit Schale herumkaut, weil er denkt, es gehöre zum Hauptgericht. Er wirkt den Tränen nahe.",
		opts: [
			{ t: "Ihn loben: 'Iss die Schale mit, da sind Vitamine!'", l: 10, a: 15, r: "Kevin würgt das harte, bittere Stück Schale tapfer runter und versucht dabei zu lächeln. 'Sehr... gesund!', krächzt er.", d: ["Mit Schale", "Kevin kaute auf der Deko-Zitrone, und ich habe gesagt, die Schale sei gesund. Er hat sie geschluckt. 'Sehr gesund', sagte er mit Tränen in den Augen."], next: "party_hub" },
			{ t: "Ihn erlösen: 'Das ist Deko, Kevin.'", l: -5, a: -5, r: "Kevin spuckt das bittere Stück sofort in eine Serviette. 'Bah! Ich dachte, das ist diese angesagte Molekular-Küche...' Er ist dir unendlich dankbar, dass du seine Geschmacksnerven gerettet hast.", d: ["Das ist Deko, Kevin", "Kevin hatte ein Stück Deko-Zitrone im Mund und hielt es für Molekularküche. Ich habe ihn aufgeklärt. Er hat dann auch gefragt, was mit den Blumen ist."], next: "party_hub" },
			{ t: "Ignorieren", l: 5, a: 0, r: "Du schaust genüsslich zu. Er wird schon irgendwann von selbst merken, dass Zitronenschalen keine Delikatesse sind. Man lernt im Leben eben nur durch Schmerz und bittere Erfahrungen.", d: ["Lernen durch Zitrone", "Kevin eine Weile dabei zugesehen, wie er Deko isst. Zitrone, mit Schale. Er hat sich nichts anmerken lassen, und ich mir auch nicht."], next: "party_hub" }
		]
	},

	// --- DANCEFLOOR EVENTS (7) ---
	{
		id: "party_dance_1", loc: "dance",
		char: "Chantal",
		title: "Der Agile Flashmob",
		text: "Chantal hat das Mikrofon gekapert und versucht, einen einstudierten 'Corporate-Tanz' zur Förderung der Synergien zu starten. Sie winkt dich aggressiv auf die Tanzfläche.",
		opts: [
			{ t: "Starr stehen bleiben", a: 15, l: 10, r: "Du bewegst keinen einzigen Muskel und starrst sie nur emotionslos an. Chantal gibt irgendwann peinlich berührt auf, bricht den Tanz ab und die Musik läuft unangenehm weiter.", d: ["Kein Muskel", "Chantal hat mich zum Firmentanz auf die Fläche gewinkt. Ich habe mich nicht bewegt. Nach dem zweiten Refrain hat sie das Mikrofon auf den Boden gelegt."], next: "party_hub" },
			{ t: "Strom der Anlage ziehen", l: 10, a: -30, r: "Du reißt den Hauptstecker der PA-Anlage aus der Wand. Die Musik stirbt mit einem hässlichen Kratzen. 'Oh, Stromausfall', rufst du unschuldig in die Stille. Die gesamte Belegschaft atmet heimlich auf.", d: ["Stromausfall, sagte ich", "Chantal wollte einen Flashmob, und ich stand neben dem Hauptstecker der Anlage. Es gab ein hässliches Kratzen und dann Ruhe. Mehrere Leute haben mir unauffällig zugenickt."], next: "party_hub" },
			{ t: "Mitmachen und Macarena tanzen", a: 60, l: -15, r: "Du gehst auf die Fläche und opferst deinen allerletzten Rest Würde. Die Fremdscham ist physisch im ganzen Raum spürbar. Aber Chantal jubelt, klatscht im Takt und liebt dich dafür abgöttisch.", d: ["Macarena", "Mit Chantal Macarena getanzt, vor allen. Die Arme wusste ich noch. Bei der Drehung stand ich dann falsch herum und sah als Einziger das ganze Publikum."], next: "party_hub" }
		]
	},
	{
		id: "party_dance_2", loc: "dance",
		char: "Dr. Wichtig",
		title: "Der Chef eskaliert",
		text: "Dr. Wichtig hat sich seine Krawatte wie Rambo um den Kopf gebunden und versucht sich in der Mitte des Kreises an Breakdance. Es sieht gefährlich nach Bandscheibenvorfall aus.",
		opts: [
			{ t: "Ihn aus Mitleid von der Fläche holen", l: -10, a: 10, r: "Du gehst hin, fasst ihn am Arm und flüsterst: 'Chef, die wichtigen Investoren schauen zu.' Er stoppt abrupt, wird kreidebleich und rückt sich die Krawatte zurecht. Du hast ihn vor dem totalen Ruin gerettet.", d: ["Die Investoren schauen zu", "Dr. Wichtig hatte die Krawatte um den Kopf und machte Breakdance. Ich habe ihm etwas von Investoren zugeflüstert. Er stand sofort auf und war wieder Dr. Wichtig, bis auf die Krawatte."], next: "party_hub" },
			{ t: "Heimlich Erpressungsmaterial filmen", a: 25, l: 10, r: "Du hältst voll drauf. Der Chef wälzt sich unkoordiniert auf dem Boden. Das ist feinstes, hochauflösendes Erpressungsmaterial für die nächste Gehaltsverhandlung. Du grinst böse.", d: ["Hochauflösend", "Den Breakdance von Dr. Wichtig gefilmt, vier Minuten, scharf. Die Datei heißt 'Gehaltsgespräch'. Er hat einmal in die Kamera gewunken."], next: "party_hub" },
			{ t: "Anfeuern und klatschen", l: 20, a: -5, r: "Der Chef fühlt sich durch dein Klatschen bestärkt, macht einen krachenden 'Worm' und reißt sich dabei gut hörbar die Anzughose auf.", d: ["Der Wurm", "Dr. Wichtig beim Breakdance angefeuert. Er hat den Wurm gemacht. Man hörte erst die Musik und dann die Hose."], next: "party_hub" }
		]
	},
	{
		id: "party_dance_3", loc: "dance",
		title: "Musikwünsche beim DJ",
		text: "Der DJ spielt seit einer Stunde unerträglichen Ballermann-Schlager. Das Publikum leidet sichtlich. Der DJ grinst mit einer billigen Sonnenbrille.",
		opts: [
			{ t: "Ihn zwingen, 90er Eurodance zu spielen", l: 15, a: -10, r: "'Spiel Rhythm is a Dancer, oder ich kappe hier sofort das Gast-WLAN', drohst du. Der DJ gehorcht verängstigt. Der Beat droppt und die Stimmung auf der Fläche explodiert in pure 90er-Jahre-Ekstase.", d: ["Rhythm is a Dancer", "Dem DJ mit dem Abschalten des Gäste-WLANs gedroht, falls er keinen Eurodance spielt. Er hat gespielt. Holger aus der Buchhaltung kann alle Texte, auch die Bläser."], next: "party_hub" },
			{ t: "Mit dem Kopf auf den Tisch schlagen", a: 30, l: 0, r: "Du erträgst den dritten Helene-Fischer-Song nicht mehr. Du haust dir den Kopf wiederholt leicht gegen die Tischplatte. Der dumpfe physische Schmerz lenkt wunderbar vom auditiven Leid ab.", d: ["Kopf auf Tischplatte", "Der DJ spielte Schlager, seit einer Stunde. Ich habe den Kopf auf den Tisch geschlagen, leicht, im Takt. Jemand hat sich dazugesetzt und mitgemacht."], next: "party_hub" },
			{ t: "Das Aux-Kabel kapern", a: -20, l: 5, r: "Du reißt sein Aux-Kabel gnadenlos raus und machst harten, dunklen Synthwave auf deinem Handy an. Der DJ weint fast, aber die versammelte IT-Abteilung feiert dich als Gott.", d: ["Aux-Kabel", "Dem DJ das Kabel herausgezogen und mein Telefon angeschlossen. Dunkler Synthwave. Bei uns hinten wurde genickt, und er saß auf seiner Kiste und hielt die Sonnenbrille."], next: "party_hub" }
		]
	},
	{
		id: "party_dance_4", loc: "dance",
		title: "Die drohende Polonaise",
		text: "Eine Polonaise schlängelt sich durch den Raum. Angeführt vom Controller mit Trillerpfeife. Der Zug steuert direkt auf dich zu!",
		opts: [
			{ t: "Den Zug blockieren", a: 20, l: 5, r: "Du stellst dich breitbeinig und mit verschränkten Armen mitten in den Weg. 'Hier endet die Fahrt!', brüllst du. Der Controller pfeift dich wütend an, aber die Kette bricht auf. Revolution!", d: ["Hier endet die Fahrt", "Mich einer Polonaise in den Weg gestellt. Der Controller vorn hat gepfiffen, mit der Trillerpfeife. Dann ist die Kette gerissen, und hinten liefen noch welche weiter, ohne es zu merken."], next: "party_hub" },
			{ t: "Hechtsprung in die Sicherheit", l: 10, a: -10, r: "Mit einem geschickten Hechtsprung tauchst du unter einem Stehtisch durch und kriechst hinter eine Säule. Du bist dem absoluten Corporate-Wahnsinn in letzter Sekunde entkommen.", d: ["Unter dem Stehtisch", "Eine Polonaise kam auf mich zu, und ich bin unter einen Stehtisch gehechtet. Hinter der Säule saß schon jemand. Wir haben uns zugenickt."], next: "party_hub" },
			{ t: "Sich widerwillig einfädeln", a: 40, l: -15, r: "Du fasst deinem stark schwitzenden Vordermann an die Schultern und reihst dich ein. Während du im Takt wippst, spürst du buchstäblich, wie dein Lebenswille deinen Körper verlässt.", d: ["Hände auf fremden Schultern", "In die Polonaise geraten. Die Schultern vor mir waren feucht. Zweimal durch den Saal, einmal durch die Küche, und hinter mir hat jemand mitgesungen, sehr nah am Ohr."], next: "party_hub" }
		]
	},
	{
		id: "party_dance_5", loc: "dance",
		title: "Der Kuschelsong",
		text: "Das Licht wird gedimmt. Die ersten Takte von 'Careless Whisper'. Eine leicht angetrunkene Kollegin aus der Buchhaltung steuert zielstrebig und mit schmachtendem Blick auf dich zu.",
		opts: [
			{ t: "Kevin als Ersatzopfer vorschieben", l: 10, a: -5, r: "Du packst den Azubi am Kragen und stellst ihn exakt zwischen dich und die Kollegin. Sie umschlingt sofort Kevin. Er blickt panisch drein, aber du bist frei und holst dir ein Bier.", d: ["Careless Whisper", "Eine Kollegin aus der Buchhaltung kam zum Engtanz auf mich zu, und ich habe Kevin dazwischengestellt. Sie hat ihn genommen. Über ihre Schulter hinweg hat er mich angesehen, das ganze Lied."], next: "party_hub" },
			{ t: "Auf die Toilette flüchten", l: 15, a: 5, r: "Du drehst dich auf dem Absatz um und sprintest im Dauerlauf Richtung Herrentoilette. Die Kollegin ist verwirrt und krallt sich stattdessen den völlig perplexen Hausmeister Egon für den Engtanz.", d: ["Egon beim Engtanz", "Vor dem Kuschelsong zur Toilette gerannt. Als ich zurückkam, tanzte die Kollegin aus der Buchhaltung mit Egon. Er hielt sie fest wie eine Leiter."], next: "party_hub" },
			{ t: "Mit ihr tanzen", a: 40, l: -10, r: "Du wiegst dich eine gefühlte Ewigkeit lang steif wie ein Brett mit ihr hin und her. Sie lallt dir ins Ohr und tritt dir dabei dreimal schmerzhaft auf den Fuß. Die reinste Folter.", d: ["Dreimal auf den Fuß", "Zu 'Careless Whisper' mit einer Kollegin aus der Buchhaltung hin- und hergewogen, sehr aufrecht. Dreimal der rechte Fuß. Sie hat mir von ihrem Drucker erzählt."], next: "party_hub" }
		]
	},
	{
		id: "party_dance_6", loc: "dance",
		title: "Der Rempel-Tänzer",
		text: "Ein völlig euphorischer Typ aus der Logistik tanzt wie ein Flummi. Er hüpft wild im Kreis und rammt dir schmerzhaft seinen Ellbogen in die Rippen.",
		opts: [
			{ t: "Zurückrempeln und den Moshpit eröffnen", a: 20, l: -15, r: "Du drückst die Schulter rein und rammst ihn hart zurück. Er lacht laut auf und schubst wieder. Ihr habt einen kleinen IT-Moshpit mitten auf der Tanzfläche gestartet.", d: ["Moshpit", "Einer aus der Logistik hat mich gerempelt, und ich habe zurückgerempelt. Er hat gelacht, und dann ging es eine Weile so weiter. Wir kennen uns nicht. Er hat jetzt meinen Knopf."], next: "party_hub" },
			{ t: "Erbost weichen", a: 15, l: 5, r: "Du reibst dir die schmerzenden Rippen und ziehst dich verärgert an den ruhigen Rand zurück. Wilde, extrovertierte Menschen sind einfach schrecklich anstrengend.", d: ["Die Rippen", "Auf der Tanzfläche hüpfte einer aus der Logistik und traf mich mit dem Ellbogen. Ich stand danach am Rand und hielt mir die Seite. Er hat gewunken und ist weitergehüpft."], next: "party_hub" },
			{ t: "Ihm diskret das Bein stellen", a: -10, l: 0, r: "Du fährst unauffällig den Fuß aus. Er stolpert unelegant und schlägt der Länge nach auf dem Parkett auf. Danach tanzt er deutlich ruhiger und respektvoller. Gefahr diskret gebannt.", d: ["Ein Fuß im Weg", "Einem hüpfenden Kollegen aus der Logistik das Bein gestellt, ganz ruhig. Er lag da und lachte. Danach tanzte er kleiner."], next: "party_hub" }
		]
	},
	{
		id: "party_dance_7", loc: "dance",
		title: "Die Wandblümchen",
		text: "Du stehst am Rand der Tanzfläche. Neben dir stehen drei andere ITler. Alle halten ihr Bier vor der Brust und nicken millimetergenau synchron im Takt.",
		opts: [
			{ t: "Einfach mitnicken", l: 20, a: -5, r: "Du integrierst dich nahtlos in das Rudel. Ihr seid eine stumme, nickende Brüderschaft der Rhythmus-Legastheniker. Keine Worte nötig, nur der Takt und das Bier.", d: ["Synchron", "Am Rand der Tanzfläche standen drei aus der IT und nickten. Ich habe mich dazugestellt. Bier auf Brusthöhe, vier Köpfe, ein Takt. Eine halbe Stunde ohne ein Wort."], next: "party_hub" },
			{ t: "Die Gruppe zum Tanzen zwingen", a: 15, l: -10, r: "Du zerrst die armen Kerle erbarmungslos auf die beleuchtete Fläche. Sie sehen aus wie verängstigte Rehe im Scheinwerferlicht und hassen dich ab sofort von ganzem Herzen.", d: ["Rehe im Licht", "Drei von uns auf die Tanzfläche gezogen, in das helle Licht. Sie haben die Arme an den Körper gelegt und gewartet. Einer hat mir später den Zugang zum Drucker entzogen."], next: "party_hub" },
			{ t: "Ironisch den Roboter tanzen", l: 5, a: 10, r: "Du fängst an, extrem steife, ironische Roboter-Moves zu machen. Die anderen ITler lachen leise und prosten dir zu. Die Nerds haben einen neuen Anführer, und er tanzt wie eine Waschmaschine.", d: ["Der Roboter", "Am Rand der Tanzfläche den Roboter gemacht, aus Spaß. Die anderen aus der IT haben mir zugeprostet. Beim Schleudergang bin ich gegen die Lautsprecherbox gekommen."], next: "party_hub" }
		]
	},

	// --- LOUNGE EVENTS (7) ---
	{
		id: "party_lounge_1", loc: "lounge",
		char: "Gabi",
		title: "Gabis Gossip-Ecke",
		text: "Gabi sitzt in einem Ohrensessel. 'Weißt du eigentlich, warum der Vertriebsleiter heute so schwitzt? Er hat sein Firmenauto geschrottet und es noch nicht gemeldet.'",
		opts: [
			{ t: "Moralisch überlegen ablehnen", a: 15, l: -5, r: "'Ich beteilige mich nicht an so etwas', sagst du erhaben. 'Spielverderber', zischt Gabi und verdreht die Augen. Du gehst zu den Langweilern an die Bar.", d: ["Spielverderber", "Gabi wusste etwas über den Vertriebsleiter und einen Firmenwagen. Ich beteilige mich nicht an so etwas, habe ich gesagt. An der Bar habe ich dann gemerkt, dass ich gern gewusst hätte, wie es weitergeht."], next: "party_hub" },
			{ t: "Informationen für später abspeichern", l: 15, a: 5, r: "Wissen ist Macht, besonders in der IT. Du nickst nur leicht, aber merkst dir das Detail mit dem kaputten Firmenauto ganz genau. Das könnte nochmal ein exzellenter Hebel sein.", d: ["Ein Firmenwagen weniger", "Gabi sagt, der Vertriebsleiter hat seinen Wagen zerlegt und nicht gemeldet. Ich habe nur genickt. Das Kennzeichen steht auf der Innenseite meines Handgelenks."], next: "party_hub" },
			{ t: "Dazusetzen und mitlästern", l: 40, a: -20, r: "Ihr tauscht eine halbe Stunde lang Gift, Galle und die bösartigsten Gerüchte der Firma aus. Ein absolutes Fest für die Seele.", d: ["Eine halbe Stunde mit Gabi", "Bei Gabi in der Lounge gesessen und gelästert, über alle, von oben nach unten. Bei der Buchhaltung mussten wir eine Pause machen, wegen des Zwerchfells."], next: "party_hub" }
		]
	},
	{
		id: "party_lounge_2", loc: "lounge",
		title: "Das Power-Nickerchen",
		text: "Du findest ein abgelegenes Sofa. Keine Musik, keine Kollegen. Die Kissen sehen unfassbar weich aus. Dein Körper sehnt sich nach Schlaf.",
		opts: [
			{ t: "Aus zwei Kissen eine Festung bauen", l: 30, a: -10, r: "Es ist völlig absurd, aber du baust dir einen blickdichten Wall aus weichen Sofakissen. Du bist nun in deiner Festung absolut sicher vor jeglicher sozialer Interaktion. Herrlich.", d: ["Festung aus Kissen", "In der Lounge aus Sofakissen eine Mauer gebaut und mich dahintergesetzt. Jemand hat angeklopft. Ich habe nicht geantwortet, und er hat ein Kissen zurechtgerückt und ist gegangen."], next: "party_hub" },
			{ t: "Augen für 5 Minuten schließen", l: 60, a: -40, r: "Du fällst in einen komaartigen Tiefschlaf. Als du aufwachst, hat dir jemand ein gelbes Post-it mit einem Smiley auf die Stirn geklebt, aber du bist tiefenentspannt und fühlst dich neugeboren.", d: ["Fünf Minuten Augen zu", "Auf dem Sofa eingeschlafen, mitten auf der Sommerfeier. Beim Aufwachen klebte ein Post-it auf meiner Stirn, mit einem Smiley. Direkt neben dem Namensschild."], next: "party_hub" },
			{ t: "Wachsam bleiben", a: 20, l: -10, r: "Die innere Admin-Paranoia lässt dir keine Ruhe. Du sitzt steif da und scannst den Halbschatten kontinuierlich nach Feinden oder lauernden Vorgesetzten ab. Echte Erholung sieht anders aus.", d: ["Wachsam geblieben", "Ich hatte ein ganzes Sofa für mich und habe darauf Wache gehalten. Niemand kam. Einmal hat sich ein Vorhang bewegt, ich habe ihn zwanzig Minuten beobachtet."], next: "party_hub" }
		]
	},
	{
		id: "party_lounge_3", loc: "lounge",
		title: "Die versteckte Flasche",
		text: "Du greifst hinter das Kissen eines Sofas. Deine Hand stößt auf etwas Kaltes aus Glas. Eine halb volle, entkorkte Flasche unfassbar teuren Rotwein.",
		opts: [
			{ t: "Einen ordentlichen Schluck nehmen", l: 35, a: -25, r: "Du setzt an und trinkst wie ein Barbar direkt aus der Flasche. Der Tropfen ist edel und schmeckt hervorragend. Die grellen Lichter und der Lärm der Party werden plötzlich viel weicher und erträglicher.", d: ["Hinter dem Kissen", "Im Sofa steckte eine halbe Flasche sehr guter Rotwein. Ich habe daraus getrunken. Danach war die Musik weicher und die Lampen hatten Ränder."], next: "party_hub" },
			{ t: "Flasche ins Klo schütten", a: 20, l: 0, r: "Klassenkampf! Du nimmst die sündhaft teure Flasche mit zur Toilette und versenkst genüsslich 300 Euro im Ausguss. Du kommst dir vor wie ein moderner Robin Hood, nur ein bisschen dümmer.", d: ["300 Euro im Ausguss", "Eine teure Flasche Rotwein im Sofa gefunden und in die Toilette gegossen, wegen der Klassenverhältnisse. Es hat sehr gut gerochen. Der Klassenfeind hat davon nichts bemerkt."], next: "party_hub" },
			{ t: "Ignorieren und liegen lassen", l: 5, a: 10, r: "Du bist schließlich immer noch im Dienst... irgendwie. Du ärgerst dich ein wenig über deine eigene spießige Korrektheit und holst dir stattdessen ein stilles Wasser an der Bar.", d: ["Stilles Wasser", "Hinter einem Kissen lag Rotwein für dreihundert Euro. Ich habe ihn liegen lassen und mir ein Wasser geholt. Auf dem Rückweg war er fort, und zwei Praktikanten sangen."], next: "party_hub" }
		]
	},
	{
		id: "party_lounge_4", loc: "lounge",
		title: "Deep Talk im Halbdunkel",
		text: "Ein Kollege aus der Logistik sitzt weinend in der Ecke. Er greift nach deinem Ärmel und erzählt von seiner Scheidung und seinen Schulden.",
		opts: [
			{ t: "Kalt abwimmeln", a: 25, l: 5, r: "'Tut mir leid Kumpel, ich bin in der IT, kein Therapeut.' Der Kollege starrt dich an und weint noch lauter. Du hast deine Ruhe.", d: ["Kein Therapeut", "Ein Kollege aus der Logistik hat in der Lounge geweint, und ich habe gesagt, ich bin in der IT. Er weinte dann lauter. Ich habe mich auf ein anderes Sofa gesetzt, von dort hört man es auch."], next: "party_hub" },
			{ t: "Ihn trösten und zuhören", l: -15, a: -15, r: "Du lässt ihn eine halbe Stunde lang auf dein Hemd weinen und hörst dir die Tragödie an. Es kostet immens viel emotionale Kraft, aber du warst heute Abend wirklich ein guter, empathischer Mensch.", d: ["Das nasse Hemd", "Eine halbe Stunde lang hat mir einer aus der Logistik von seiner Scheidung erzählt, an meiner Schulter. Ich habe vor allem genickt. Zum Schluss hat er mein Hemd glattgestrichen."], next: "party_hub" },
			{ t: "Ihm ein Bier holen und verschwinden", l: 15, a: 0, r: "Du drückst ihm wortlos eine kalte Dose in die Hand, murmelst etwas von 'Kopf hoch' und flüchtest rückwärts in die rettende Dunkelheit der lauten Tanzfläche.", d: ["Kopf hoch", "Einem weinenden Kollegen aus der Logistik ein Bier in die Hand gedrückt und rückwärts gegangen. 'Kopf hoch', habe ich gesagt. Er hat das Bier angesehen und den Kopf hochgenommen."], next: "party_hub" }
		]
	},
	{
		id: "party_lounge_5", loc: "lounge",
		title: "Die Couch-Blockade",
		text: "Drei Praktikanten haben die größte, gemütlichste Couch komplett besetzt. Sie starren stumm auf ihre Handys und schauen TikToks mit Ton an.",
		opts: [
			{ t: "Sich in die Mitte quetschen", l: 15, a: -5, r: "Du setzt dich mit purer Ignoranz exakt in die Mitte der Gruppe. Die Praktikanten weichen peinlich berührt zur Seite und schweigen. Du hast dir den besten Platz der Lounge erobert.", d: ["In der Mitte", "Drei Praktikanten hatten das große Sofa besetzt, und ich habe mich dazwischengesetzt. Sie sind zusammengerückt, immer weiter. Am Ende hatte ich zwei Drittel und ein Kissen."], next: "party_hub" },
			{ t: "WLAN am Router drosseln", a: 5, l: 20, r: "Du zückst dein Admin-Handy, greifst remote auf den Router zu und killst den Speed. Die Videos puffern. Die Praktikanten fluchen, stehen auf und gehen.", d: ["Es puffert", "Den Praktikanten auf dem Sofa das WLAN gedrosselt, vom Telefon aus. Die Videos blieben stehen. Sie haben die Geräte hochgehalten, dann sind sie dem Netz hinterhergegangen, und das Sofa war frei."], next: "party_hub" },
			{ t: "Seufzen und stehenbleiben", a: 15, l: 5, r: "Du bleibst trotzig daneben stehen, starrst sie böse an und spürst, wie deine chronischen Rückenschmerzen langsam wieder einsetzen.", d: ["Daneben gestanden", "Auf dem Sofa saßen drei Praktikanten mit ihren Telefonen. Ich habe mich danebengestellt und böse gesehen. Zwanzig Minuten. Jetzt tut mir der Rücken weh, und einer hat mich gefilmt."], next: "party_hub" }
		]
	},
	{
		id: "party_lounge_6", loc: "lounge",
		title: "Das verlorene Smartphone",
		text: "Auf dem kleinen Beistelltisch blinkt ein verwaistes iPhone. Eine Nachricht von 'Hasi' ploppt auf, ein rotes Herz hinter dem Namen: 'Wann kommst du endlich heim?!'",
		opts: [
			{ t: "'Bin noch auf der Afterparty!'", a: 20, l: 0, r: "Du tippst schnell die Antwort und schickst die Nachricht ab. Das gibt heute Nacht zu Hause garantiert ein kolossales Beziehungs-Drama für den Besitzer.", d: ["Bin noch auf der Afterparty", "Ein fremdes Telefon lag auf dem Tisch, und 'Hasi' wollte wissen, wann er endlich heimkommt. Ich habe geantwortet. Es hat danach noch lange geblinkt, in immer kürzeren Abständen."], next: "party_hub" },
			{ t: "Handy am Empfang abgeben", l: -5, a: 5, r: "Du bringst das klingelnde Gerät artig zu Gabi an den Empfang. Irgendjemand wird sich morgen sehr freuen.", d: ["Am Empfang abgegeben", "In der Lounge lag ein Telefon, auf dem sich 'Hasi' Sorgen machte. Ich habe es Gabi gebracht. Sie hat die Nachricht gelesen und gesagt, das sei aber nicht seine Frau."], next: "party_hub" },
			{ t: "Ignorieren", l: 10, a: 0, r: "Einfach wegsehen. Fremdes Handy, fremdes Drama. Du schlenderst weiter und lässt das Ding fröhlich in der Dunkelheit vor sich hin blinken.", d: ["Es blinkte", "Auf dem Beistelltisch blinkte ein fremdes Telefon, 'Hasi' mit Herz. Ich habe weggesehen und bin weitergegangen. Vom anderen Ende des Raums sah man es auch."], next: "party_hub" }
		]
	},
	{
		id: "party_lounge_7", loc: "lounge",
		char: "Dr. Wichtig",
		title: "Awkward Silence",
		text: "Du setzt dich erschöpft in einen Sessel. Erst dann merkst du, dass im Sessel direkt daneben der CEO sitzt. Er starrt stumm in sein Whiskey-Glas. Er sieht dich an. Du ihn. Stille.",
		opts: [
			{ t: "Nicken und schweigend sitzenbleiben", l: 20, a: -10, r: "Ihr nickt euch knapp zu und sitzt dann 10 Minuten in absoluter, respektvoller Stille nebeneinander. Ohne ein Wort zu wechseln, ist eine starke, männliche Bindung zwischen euch entstanden.", d: ["Zehn Minuten Schweigen", "In der Lounge saß neben mir Dr. Wichtig mit einem Whiskey. Wir haben genickt. Zehn Minuten lang hat keiner etwas gesagt, und es war das beste Gespräch, das wir je hatten."], next: "party_hub" },
			{ t: "Panisch aufspringen und gehen", a: 15, l: 5, r: "Du stammelst ein unartikuliertes 'Huch!', springst auf und rennst förmlich aus der Lounge. Der CEO schaut dir nach und schüttelt nur sehr langsam und enttäuscht den Kopf.", d: ["Huch!", "Mich in einen Sessel fallen lassen, und im nächsten saß Dr. Wichtig. 'Huch', habe ich gesagt und bin hinausgerannt. Der Sessel hat sich hinter mir noch gedreht."], next: "party_hub" },
			{ t: "Das Schweigen brechen: 'Harte Woche, was?'", l: 5, a: 5, r: "Er seufzt extrem tief und blickt in sein Glas. 'Sie haben ja keine Ahnung vom Druck da oben, Müller.' Danach herrscht wieder dieselbe beklemmende Stille wie zuvor.", d: ["Harte Woche, was?", "Dr. Wichtig saß allein mit seinem Glas in der Lounge. Ich habe nach seiner Woche gefragt. Man habe ja keine Ahnung vom Druck da oben, sagte er, und sah weiter in den Whiskey."], next: "party_hub" }
		]
	},

	// --- OUTSIDE EVENTS (7) ---
	{
		id: "party_outside_1", loc: "outside",
		title: "Kaltluft und Nikotin",
		text: "Du trittst nach draußen. Es nieselt leicht. Ein paar frierende Kollegen aus der Buchhaltung stehen unter dem Vordach und rauchen schweigend. Die Stimmung ist angenehm melancholisch.",
		opts: [
			{ t: "Sich stumm dazustellen", l: 20, a: -15, r: "Du lehnst dich an die kalte, feuchte Hauswand. Niemand sagt ein Wort, man hört nur das leise Knistern der Zigaretten.", d: ["Unter dem Vordach", "Draußen bei den Rauchern gestanden, im Nieselregen. Niemand hat geredet. Man hörte die Zigaretten und durch die Wand sehr leise den Bass."], next: "party_hub" },
			{ t: "Nach Feuer fragen, obwohl du nicht rauchst", l: 5, a: 5, r: "Du versuchst krampfhaft, dazuzugehören. Die älteste Buchhalterin mustert dich lange, reicht dir dann wortlos eine Zigarette und gibt dir Feuer. 'Sie sehen aus, als hätten Sie es nötig, Müller.' Du rauchst zum ersten Mal seit dem Abi. Es ist furchtbar. Es ist großartig.", d: ["Feuer", "Die Raucher um Feuer gebeten, obwohl ich nicht rauche. Die älteste Buchhalterin gab mir eine Zigarette, ich sähe aus, als hätte ich es nötig. Sie hat mir auf den Rücken geklopft, bis der Husten vorbei war."], next: "party_hub" },
			{ t: "'Schöner Abend.'", l: 15, a: -5, r: "Die Raucher lachen trocken, wie auf ein Stichwort. 'Sie hätten 2019 dabei sein müssen', sagt einer und zieht an seiner Zigarette. 'Als der Alte auf die Bühne...' Drinnen wechselt die Musik, und er verstummt, als hätte jemand einen Schalter umgelegt. Mehr kriegst du an diesem Abend nicht aus ihm heraus.", d: ["Als der Alte auf die Bühne", "Draußen bei den Rauchern. Einer fing an von 2019 zu erzählen, als der Alte auf die Bühne ging. Dann wechselte drinnen das Lied, und er sprach nicht weiter. Die anderen haben auf ihre Schuhe gesehen."], next: "party_hub" }
		]
	},
	{
		id: "party_outside_2", loc: "outside",
		title: "Das Taxi-Drama",
		text: "Ein völlig unbekannter Kollege aus der IT-Infrastruktur flucht lautstark in sein Handy. Sein Uber hat ihn versetzt. Er hat offensichtlich Schlagseite.",
		opts: [
			{ t: "Ihn ignorieren", a: 10, l: 5, r: "Du zuckst mit den Schultern. Sollen ihn doch die Wölfe im Industriegebiet holen. Du drehst dich um und gehst wieder rein ins Warme.", d: ["Wölfe im Industriegebiet", "Ein betrunkener Kollege aus der Infrastruktur wartete auf ein Auto, das nicht kam. Ich bin wieder hineingegangen. Durch die Scheibe sah ich, wie er dem Zigarettenautomaten sein Ziel nannte."], next: "party_hub" },
			{ t: "Ihm helfen, ein Taxi zu rufen", l: -10, a: -10, r: "Du besorgst ihm über deine App einen Wagen. Er fällt dir lallend um den Hals. 'Du bist der Einzige hier, der weiß, was ein Subnetz ist!', schluchzt er. Am Montag steht ein Kaffee auf deinem Schreibtisch, daneben ein Post-it: 'Schulde dir was. R.'", d: ["Er weiß, was ein Subnetz ist", "Einem Kollegen aus der Infrastruktur ein Taxi gerufen, seins hatte ihn vergessen. Er hing an meinem Hals. Ich sei der Einzige hier, der wisse, was ein Subnetz ist. Der Fahrer wollte es auch wissen."], next: "party_hub" },
			{ t: "Egon als Fahrdienst organisieren", l: 10, a: -5, r: "Du kennst den einen Mann, der um diese Zeit noch nüchtern und motorisiert ist. Fünf Minuten später verfrachtet Egon den Kollegen zwischen Leiter und Werkzeugkisten auf die Ladefläche des Hausmeister-Transporters. 'Aber nicht auf die Sicherungen kotzen', knurrt er und fährt los.", d: ["Zwischen Leiter und Werkzeug", "Für den gestrandeten Kollegen aus der Infrastruktur habe ich Egon geholt. Er hat ihn hinten in den Transporter gelegt, neben die Leiter. 'Aber nicht auf die Sicherungen', sagte er und fuhr los, sehr vorsichtig."], next: "party_hub" }
		]
	},
	{
		id: "party_outside_3", loc: "outside",
		title: "Der Ausgesperrte",
		text: "Die Hintertür ist ins Schloss gefallen. Jemand hat den Pappbecher weggeschoben. Du und drei andere steht jetzt im Regen und kommt nicht mehr rein.",
		opts: [
			{ t: "An die Scheibe hämmern", a: 20, l: -5, r: "Du schlägst wie ein Verrückter gegen die dicke Scheibe. Nach ewig langen Minuten macht Kevin grinsend auf und lacht euch aus. Du bist klitschnass und deine Laune ist im Keller.", d: ["An die Scheibe gehämmert", "Die Hintertür war zu, und wir standen zu viert im Regen. Ich habe gegen das Glas geschlagen. Kevin stand drinnen und hat erst zurückgewunken."], next: "party_hub" },
			{ t: "Die Gunst nutzen und heimgehen", l: 40, a: -10, r: "Das Universum hat ein klares Zeichen gesetzt. Du bist schon halb über den Parkplatz, die Autoschlüssel in der Hand, die Freiheit zum Greifen nah — da steht Chantal am Tor, als hätte sie auf dich gewartet. 'Müüüller! Die Tombola!' Sie hakt dich unter und schleift dich zurück in den Saal. Es gibt keine Tombola. Es gab nie eine Tombola. Aber die zwei Minuten Parkplatz waren die reinste Erholung.", d: ["Die Tombola", "Ausgesperrt, im Regen, den Autoschlüssel in der Hand. Ich war schon halb über den Parkplatz, da stand Chantal am Tor. Die Tombola, rief sie. Es gibt keine Tombola."], next: "party_hub" }
		]
	},
	{
		id: "party_outside_4", loc: "outside",
		title: "Markus' Meisterstück",
		text: "Ein Mann im teuren Anzug raucht Zigarre. Er lallt: 'Genialer Typ, dieser Markus! Hat mir gerade eure Quanten-Blockchain verkauft. Live-Migration bis Montag!' Wir haben nicht mal genug RAM für den Mail-Server.",
		opts: [
			{ t: "Mitspielen und lächeln", l: 20, a: 15, r: "'Klar, Montag läuft das alles reibungslos!' Du lügst ihn eiskalt an und grinst. Soll Markus am Montag doch selbst sehen, wie er das Desaster erklärt. Nicht dein Zirkus, nicht deine Affen.", d: ["Bis Montag", "Ein Kunde mit Zigarre hat mir erzählt, Markus habe ihm unsere Quanten-Blockchain verkauft. 'Montag läuft das', habe ich gesagt. Er hat mir eine Zigarre geschenkt. Wir haben nicht einmal genug Speicher für die Mails."], next: "party_hub" },
			{ t: "Panik bekommen", a: 30, l: -10, r: "Du rechnest im Kopf sofort die Nächte und Überstunden aus, die dieser Unsinn kosten wird. Dir bricht der kalte Schweiß aus. Du rennst an die Bar und brauchst dringend einen doppelten Schnaps.", d: ["Nächte im Kopf gerechnet", "Markus hat einem Kunden eine Quanten-Blockchain verkauft, fertig bis Montag. Ich habe im Regen die Stunden überschlagen und bin dann an die Bar gegangen, wo mir jemand unaufgefordert einen Doppelten hinstellte."], next: "party_hub" },
			{ t: "Die Wahrheit sagen", a: 40, l: -10, r: "'Das ist technisch völlig unmöglich und völliger Schwachsinn', stellst du klar. Der Kunde wird schlagartig nüchtern, wirft die Zigarre weg und stürmt rein, um Markus den Kopf abzureißen. Das gibt ein massives Nachspiel!", d: ["Technisch unmöglich", "Dem Kunden vor der Tür gesagt, dass es unsere Quanten-Blockchain nicht gibt. Er war sofort nüchtern. Seine Zigarre hat auf dem Pflaster noch geraucht, da hörte man ihn drinnen schon nach Markus rufen."], next: "party_hub" }
		]
	},
	{
		id: "party_outside_5", loc: "outside",
		title: "Die Frostbeule",
		text: "Die neue Praktikantin steht im dünnen Partykleid im Wind und zittert wie Espenlaub, während sie auf ihr Uber wartet. Sie sieht erbärmlich aus.",
		opts: [
			{ t: "Ritterlich dein Sakko/Pulli anbieten", l: -10, a: -15, r: "Sie nimmt dein wärmendes Sakko extrem dankbar an und wickelt sich ein. Du stehst jetzt im kalten Wind und frierst dir den Hintern ab.", d: ["Mein Sakko", "Die neue Praktikantin stand im dünnen Kleid im Wind und wartete auf ihren Wagen. Sie hat jetzt mein Sakko. In der Tasche sind noch mein Pausenbrot und zwei Kabelbinder."], next: "party_hub" },
			{ t: "Tipps geben: 'Beweg dich, dann wird dir warm!'", a: 15, l: 5, r: "Du klatschst in die Hände und feuerst sie an. Sie starrt dich fassungslos und hasserfüllt an. 'Danke für nichts, Arschloch.' Mission vergeigt.", d: ["Beweg dich, dann wird dir warm", "Einer frierenden Praktikantin Bewegung empfohlen, mit Klatschen. Sie hat mir einen Namen gegeben, den ich hier nicht aufschreibe. Er war berechtigt."], next: "party_hub" },
			{ t: "Wieder reingehen - zu kalt hier", l: 15, a: 0, r: "Du hast absolut keine Lust, dir für jemand anderen eine Lungenentzündung zu holen. Du murmelst ein 'Viel Glück noch' und flüchtest schnell zurück in die beheizte Lobby.", d: ["Viel Glück noch", "Draußen fror die neue Praktikantin, und ich fror auch. Ich habe ihr Glück gewünscht und bin hineingegangen. Durch die Scheibe hat sie mich noch lange angesehen, bis der Wagen kam."], next: "party_hub" }
		]
	},
	{
		id: "party_outside_6", loc: "outside",
		title: "Der Parkplatz-Crash",
		text: "Du siehst, wie ein Auto beim Ausparken rückwärts extrem hart gegen den teuren SUV des Finanzchefs dotzt. Das Glas splittert. Der Fahrer steigt aus: Es ist der Leiter der Rechtsabteilung. Er sieht dich.",
		opts: [
			{ t: "Augen zuhalten: 'Ich hab nichts gesehen!'", l: 10, a: 5, r: "Du drehst dich blitzschnell weg und pfeifst. Der flüchtende Anwalt gibt Gas. Das kommende Büro-Drama überlässt du genüsslich den anderen. Du hast nichts gesehen.", d: ["Ich hab nichts gesehen", "Der Leiter der Rechtsabteilung hat rückwärts den Wagen des Finanzchefs getroffen. Ich habe mir die Augen zugehalten und gepfiffen. Es war nur nicht die richtige Reihenfolge."], next: "party_hub" },
			{ t: "'Das bleibt unter uns. Gegen einen Gefallen.'", l: 20, a: -10, r: "Er nickt hektisch, wischt sich den Schweiß von der Stirn und braust mit quietschenden Reifen davon. Du hast jetzt einen massiven, illegalen Gefallen bei der mächtigsten Abteilung der Firma frei.", d: ["Ein Gefallen bei der Rechtsabteilung", "Auf dem Parkplatz hat der Rechts-Chef den SUV des Finanzchefs angefahren, und ich stand daneben. Wir haben uns geeinigt. Er schuldet mir etwas, und ein Stück Rücklicht habe ich eingesteckt."], next: "party_hub" },
			{ t: "Brav ein Foto für den Finanzchef machen", a: 10, l: -5, r: "Du zückst das Handy und sicherst Beweise. Der Rechts-Chef rastet völlig aus und brüllt dich über den halben Parkplatz an. Aber am Ende siegt die Gerechtigkeit.", d: ["Beweisfoto", "Den Unfall auf dem Parkplatz fotografiert, mit Kennzeichen. Der Leiter der Rechtsabteilung hat mich angebrüllt, juristisch einwandfrei. Auf dem zweiten Bild sieht man seinen Zeigefinger."], next: "party_hub" }
		]
	},
	{
		id: "party_outside_7", loc: "outside",
		title: "Die Lärmbeschwerde",
		text: "Ein wütender Typ im Bademantel steht am Zaun des Geländes. 'MACHT DIESE DRECKSMUSIK LEISER ODER ICH RUFE DIE COPS! ICH WILL SCHLAFEN!'",
		opts: [
			{ t: "'DANN ZIEH DOCH WEG!'", a: 30, l: -5, r: "'DANN ZIEH DOCH IN DEN WALD, DU RENTNER!', brüllst du zurück. Ihr liefert euch ein episches Wortgefecht über den Zaun. Es tut unfassbar gut, den aufgestauten Frust mal richtig rauszubrüllen.", d: ["Über den Zaun", "Ein Mann im Bademantel wollte schlafen, und ich habe über den Zaun zurückgebrüllt. Zehn Minuten lang. Am Ende waren wir beide heiser und haben uns gute Nacht gesagt, laut."], next: "party_hub" },
			{ t: "'Ich sage dem DJ Bescheid.'", l: 5, a: -10, r: "Du nickst verständnisvoll. 'Sie haben völlig recht, ich kümmere mich darum.' Du gehst rein und sagst dem DJ natürlich absolut NICHT Bescheid, aber der Nachbar ist erstmal ruhiggestellt.", d: ["Der Mann im Bademantel", "Dem Nachbarn im Bademantel versprochen, mit dem DJ zu reden. Er hat sich bedankt. Ich habe mit dem DJ geredet, über Eurodance."], next: "party_hub" },
			{ t: "Polizei provozieren: 'Ruf sie doch!'", a: 40, l: 10, r: "'Dann ruf sie doch, du Feigling!', stachelst du ihn an. Dein genial-böser Plan: Wenn die Polizei gleich anrückt und die Party beendet, kannst du endlich legal nach Hause gehen.", d: ["Ruf sie doch!", "Den Nachbarn ermutigt, die Polizei zu rufen, dann wäre die Feier vorbei. Er stand am Zaun, das Telefon in der Hand. Dann kam ein Lied, das er kannte, und er blieb noch."], next: "party_hub" }
		]
	},

	// --- TOILET EVENTS (7) ---
	{
		id: "party_toilet_1", loc: "toilet",
		title: "Die stöhnende Kabine",
		text: "Du betrittst den Waschraum. Aus der mittleren Kabine hörst du ein rhythmisches Quietschen und gedämpftes Stöhnen. Unter der Tür siehst du die roten Pumps der HR-Chefin.",
		opts: [
			{ t: "Handy zücken und Füße filmen", l: 25, a: -10, r: "Du hältst das Handy flach über den Boden und machst lautlos ein hochauflösendes Foto der roten Schuhe in verfänglicher Position.", d: ["Rote Schuhe", "In der mittleren Kabine waren zwei Leute und die roten Schuhe der Personalchefin. Ich habe unter der Tür ein Foto gemacht. Es ist scharf. Ich weiß noch nicht, ob ich es gern hätte."], next: "party_hub" },
			{ t: "Hände laut waschen und gehen", l: 15, a: 10, r: "Du willst mit diesem HR-Skandal absolut nichts zu tun haben. Du machst den Wasserhahn extrem laut an, wäschst dir die Hände und verschwindest fast fluchtartig aus dem Raum.", d: ["Wasserhahn, volle Stärke", "Auf der Toilette gab es in der mittleren Kabine Geräusche und rote Schuhe. Ich habe das Wasser aufgedreht, so weit es ging. Meine Hände waren noch nie so sauber."], next: "party_hub" },
			{ t: "Laut gegen die Tür hämmern: 'Putzdienst!'", a: 30, l: -5, r: "Du schlägst mit der flachen Hand gegen die Tür und brüllst. Drinnen bricht pure, nackte Panik aus. Jemand rutscht klatschend ab und flucht. Du lachst dir ins Fäustchen.", d: ["Putzdienst!", "Gegen die besetzte Kabine geschlagen und 'Putzdienst!' gerufen. Drinnen rutschte jemand ab. Danach kam unter der Tür ein roter Schuh heraus, ohne Fuß."], next: "party_hub" }
		]
	},
	{
		id: "party_toilet_2", loc: "toilet",
		title: "Spiegel-Gespräche",
		text: "Du stehst am Waschbecken. Ein Vertriebler wäscht sich die Hände, starrt sich tief in den Spiegel und murmelt: 'Du bist ein Tiger. Du bist ein Macher.' Er bereitet sich auf den Flirt vor.",
		opts: [
			{ t: "'Gib's ihnen, Tiger!'", l: 5, a: -5, r: "Er schaut dich erst völlig überrascht an, grinst dann breit und zeigt dir mit beiden Händen die Finger-Pistolen.", d: ["Finger-Pistolen", "Ein Vertriebler hat dem Spiegel gesagt, er sei ein Tiger. 'Gib's ihnen', habe ich gerufen. Er hat mit beiden Händen auf mich geschossen und dazu geschnalzt."], next: "party_hub" },
			{ t: "Kommentarlos die Hände trocknen", a: 10, l: 0, r: "Du schüttelst nur leicht den Kopf über so viel aufgesetzte Verkäufer-Psyche, ziehst dir stumm ein Papiertuch und verlässt den Raum. Leute gibt's, die gibt's gar nicht.", d: ["Ein Papiertuch", "Neben mir hat sich einer aus dem Vertrieb vor dem Spiegel Mut zugesprochen. Ich habe mir die Hände abgetrocknet. 'Du bist ein Macher', sagte er, und kurz dachte ich, er meint mich."], next: "party_hub" },
			{ t: "Sich danebenstellen und mitmachen", l: 10, a: -10, r: "Du stellst dich ans Becken daneben, starrst in den Spiegel und murmelst: 'Du bist ein Hypervisor. Du verteilst Ressourcen.' Der Vertriebler nickt ernst und wiederholt es. Ihr steht zwei Minuten schweigend nebeneinander und motiviert euch vor dem Spiegel. Es ist das ehrlichste Gespräch des Abends.", d: ["Du bist ein Hypervisor", "Mit einem Vertriebler vor dem Spiegel gestanden. Er sei ein Tiger, sagte er. Ich sei ein Hypervisor, sagte ich, ich verteile Ressourcen. Er hat es mitgesprochen, beim zweiten Mal mit Gefühl."], next: "party_hub" }
		]
	},
	{
		id: "party_toilet_3", loc: "toilet",
		title: "Der Kabinen-Tratsch",
		text: "Du hast dich in einer Kabine eingeschlossen, um durchzuatmen. Zwei Leute kommen herein. Sie lästern am Waschbecken lautstark: 'Hast du Müllers Pulli gesehen? Die IT kriegt echt nichts mehr mit.' Sie reden über DICH!",
		opts: [
			{ t: "Still lauschen", l: 20, a: 15, r: "Du bewegst dich keinen Millimeter und hörst dir die ganze Läster-Tirade an. Es macht dich extrem wütend, aber du weißt jetzt ganz genau, wer die hinterhältigen Schlangen im Büro sind.", d: ["Mein Pulli", "In der Kabine gesessen und gehört, wie zwei Leute über meinen Pulli sprachen. Ich habe mich nicht bewegt. Beide Stimmen kenne ich, eine hat mir vorhin noch zugeprostet."], next: "party_hub" },
			{ t: "Die Spülung ziehen und raustreten", a: 25, l: -5, r: "Du betätigst lautstark die Spülung, reißt die Tür auf und baust dich vor ihnen auf. Die beiden erstarren augenblicklich zur Salzsäule. Du gehst wortlos und erhaben an ihnen vorbei.", d: ["Die Spülung", "Zwei Leute lästerten am Waschbecken über meinen Pulli, während ich in der Kabine saß. Ich habe gespült und die Tür aufgemacht. Einer hat sich so erschrocken, dass er sich die Hände noch einmal gewaschen hat."], next: "party_hub" }
		]
	},
	{
		id: "party_toilet_4", loc: "toilet",
		title: "Das Klopapier-Monopol",
		text: "Aus der Kabine neben dir klopft jemand verzweifelt an die Trennwand. 'Hallo? Ist da jemand? Mein Papier ist leer. Haben Sie noch was?' Du blickst auf deine eigene, volle Rolle.",
		opts: [
			{ t: "'Was ist es Ihnen wert?'", l: 10, a: 20, r: "'Fünf Euro?', fragt die zittrige Stimme. Ein zerknitterter Schein taucht unter der Tür auf. Du nimmst das Geld und reichst das Papier rüber. Purer, schmutziger Kapitalismus in Reinkultur.", d: ["Fünf Euro", "Jemand in der Kabine nebenan hatte kein Papier mehr. Ich habe gefragt, was es ihm wert ist. Der Schein kam unter der Trennwand durch, und er war feucht. Ich habe nicht gefragt, wovon."], next: "party_hub" },
			{ t: "Schweigen und lautlos gehen", l: 25, a: 5, r: "Du tust so, als wärst du gar nicht da. Du schleichst lautlos aus der Kabine und verlässt den Raum. Der arme Kerl sitzt da wahrscheinlich noch bis zum Morgengrauen fest.", d: ["Leise hinausgegangen", "Nebenan klopfte es, jemand brauchte Papier. Ich hatte eine volle Rolle und habe geschwiegen und bin auf den Außenkanten der Schuhe hinausgegangen. Im Flur hörte man ihn noch klopfen."], next: "party_hub" },
			{ t: "Ein Blatt unter der Tür durchschieben", l: -5, a: -10, r: "Du reißt ein großzügiges Stück ab und schiebst es unter der Trennwand durch. 'Oh mein Gott, danke! Ich werde Ihnen das nie vergessen!', wimmert es von drüben. Du bist der Retter in höchster Not.", d: ["Unter der Trennwand", "Einem Unbekannten in der Nachbarkabine Papier durchgeschoben, ein ordentliches Stück. 'Das werde ich Ihnen nie vergessen', sagte er. Ich weiß nicht, wer es war. Er trug Socken mit Enten."], next: "party_hub" }
		]
	},
	{
		id: "party_toilet_5", loc: "toilet",
		title: "Das fehlende Schloss",
		text: "Du willst die Kabine abschließen, aber der Riegel fehlt. Irgendwer hat ihn abgetreten. Du musst auf der Schüssel sitzen und gleichzeitig mit dem Fuß die Tür zuhalten.",
		opts: [
			{ t: "Genervt aufgeben und gehen", a: 15, l: 5, r: "Du ziehst die Hose wieder hoch und verlässt fluchend die Kabine. Diese Firma kriegt nicht mal einfache Türschlösser auf die Reihe. Wie soll da das Netzwerk funktionieren?", d: ["Kein Riegel", "An der Kabinentür fehlte der Riegel, und ich habe es aufgegeben. Den nächsten Mann in der Schlange habe ich gewarnt. Er sagte, das sei seit März so, und ging hinein."], next: "party_hub" },
			{ t: "Den Akrobatik-Akt durchziehen", l: 10, a: 10, r: "Du verkrampfst dein Bein und stemmst den Fuß gegen die Tür, während du versuchst, dein Geschäft zu erledigen. Es funktioniert irgendwie. Dein Bein zittert noch beim Händewaschen.", d: ["Fuß gegen die Tür", "Die Kabinentür mit dem Fuß zugehalten, weil der Riegel fehlt. Es ging. Beim Händewaschen hat das Bein noch gezittert, im Takt der Musik."], next: "party_hub" },
			{ t: "Die Tür einfach offen lassen", a: 30, l: 0, r: "Wer reinguckt, ist selber schuld! Ein ahnungsloser Kollege stößt die Tür auf, starrt dich fassungslos an und flüchtet sofort mit einem lauten 'Sorry!'.", d: ["Bei offener Tür", "Der Riegel war ab, also habe ich die Tür offen gelassen. Ein Kollege kam herein, sagte 'Sorry!' und war weg. Er begegnet mir den ganzen Abend, und jedes Mal sieht er zur Decke."], next: "party_hub" }
		]
	},
	{
		id: "party_toilet_6", loc: "toilet",
		char: "Kevin",
		title: "Der Axe-Effekt",
		text: "Zwei Azubis (darunter Kevin) haben sich vor dem Spiegel offenbar mit einer kompletten Dose Bodyspray eingenebelt. Die Luft flimmert. Es riecht nach Moschus und Erstickungstod.",
		opts: [
			{ t: "Fenster aufreißen", a: 10, l: -10, r: "Du reißt das Fenster sperrangelweit auf. Es ist eiskalt draußen, aber der giftige Moschus-Nebel zieht endlich ab. Die leicht bekleideten Azubis frieren erbärmlich, aber du kannst wieder atmen.", d: ["Fenster auf", "Kevin und ein anderer Azubi hatten eine ganze Dose Bodyspray geleert. Ich habe das Fenster aufgerissen. Man sah es hinausziehen. Draußen hat jemand gehustet."], next: "party_hub" },
			{ t: "Hustend schimpfen: 'Seid ihr irre?!'", a: 20, l: -5, r: "Du röchelst und wedelst mit den Armen. Kevin grinst dumm: 'Das zieht die Mädels an, Boss!' Du verlierst endgültig den letzten Rest Glauben an die Jugend von heute.", d: ["Das zieht die Mädels an", "Im Waschraum stand der Nebel, Moschus, und mittendrin Kevin. 'Das zieht die Mädels an, Boss', sagte er. Ich konnte nicht antworten, ich hatte es in der Lunge."], next: "party_hub" },
			{ t: "Tief einatmen: 'Riecht wie 2005!'", l: 10, a: -10, r: "Du erträgst den beißenden Gestank mit Humor und klatscht mit den Jungs ab. Dein Lungenvolumen sinkt zwar schlagartig um 5 Prozent, aber du bist ein cooler Vorgesetzter.", d: ["Riecht wie 2005", "Zwei Azubis hatten sich vor dem Spiegel eingenebelt. Ich habe tief eingeatmet und sie abgeklatscht. Es riecht wie meine Schulzeit, sagte ich, und sie haben gefragt, wann das war."], next: "party_hub" }
		]
	},
	{
		id: "party_toilet_7", loc: "toilet",
		title: "Verstopfung Stufe Rot",
		text: "Du öffnest eine Kabine. Das Wasser in der Schüssel steht bis zum Rand. Obenauf schwimmt eine ungeheure Menge Klopapier. Ein Tropfen mehr und das Desaster nimmt seinen Lauf.",
		opts: [
			{ t: "Spülen drücken", a: 30, l: 20, r: "Das Wasser steigt rasant... und ergießt sich wie ein Wasserfall über den Rand auf die Fliesen! Du springst panisch zurück, rennst aus dem Raum und überlässt das Desaster dem nächsten Besucher.", d: ["Bis über den Rand", "Die Schüssel war voll, und ich habe trotzdem gespült. Es kam über den Rand, ganz gleichmäßig. Ich bin gerannt. An der Tür habe ich noch jemandem aufgehalten."], next: "party_hub" },
			{ t: "Schild 'DEFEKT' schreiben", l: 10, a: -5, r: "Sehr verantwortungsvoll. Du klebst ein Papiertuch mit der fetten Warnung 'DEFEKT!' an die Tür. Hausmeister Egon wird morgen früh einen gewaltigen Tobsuchtsanfall bekommen.", d: ["Defekt, mit Papiertuch", "Eine Kabine stand kurz vor dem Überlaufen. Ich habe 'DEFEKT!' auf ein Papiertuch geschrieben und es an die Tür geklebt. Egon findet es morgen früh, die Handschrift kennt er."], next: "party_hub" },
			{ t: "Dem Pömpel eine Chance geben", l: -10, a: -15, r: "Du leistest harte, eklige Handarbeit. Nach ein paar kräftigen Stößen läuft das Wasser mit einem lauten *Schlürf* endlich ab. Du bist der unbesungene, heldenhafte Retter der Sanitäranlagen.", d: ["Der Pömpel", "Mit dem Pömpel eine Toilette freigelegt, auf der Sommerfeier, im guten Hemd. Es hat geschlürft und war weg. Niemand hat es gesehen, bis auf Egon, der in der Tür salutierte."], next: "party_hub" }
		]
	},

	// ===============================================
	// THE 5 ENDINGS (picked by the engine)
	// ===============================================
	{
		id: "party_finale_rage",
		title: "FINALE: BOFH MELTDOWN",
		text: "23:00 Uhr. Die Musik ist furchtbar, die Kollegen nerven, die Fremdscham des heutigen Abends hat jede einzelne deiner verbliebenen Gehirnzellen zerstört. Dein Blutdruck ist im kritischen Bereich.\n\nPlötzlich ein lauter Knall! Jemand ist übers Stromkabel gestolpert. Die Musik stirbt. Das Licht geht aus. Aus der totalen Dunkelheit ruft Dr. Wichtig panisch: 'MÜLLER! SIND SIE NOCH DA?! TUN SIE WAS!'",
		opts: [
			{ 
				t: "Die epische Tirade - der Rage-Quit", 
				action: { fn: "finishParty", args: ["LEGENDE", "Dein Puls ist auf 180. Das Maß ist voll. Du schnappst dir das batteriebetriebene Notstrom-Mikrofon des DJs. Du brüllst eine dreiminütige, epische Tirade in die absolute Dunkelheit. Du erzählst von der geballten Inkompetenz der Belegschaft, rezitierst die absurdesten Browser-Verläufe aus dem Kopf und nennst den CEO einen glorifizierten Krawattenständer. Du lässt das Mikrofon fallen und verlässt wortlos durch den Notausgang die Halle. Niemand wird diesen Abend je vergessen. Eine Legende ward geboren."] },
				d: ["Drei Minuten ins Mikrofon", "Um elf fiel der Strom aus, und Dr. Wichtig rief nach mir. Ich habe das Mikrofon genommen, das mit der Batterie. Drei Minuten lang habe ich gesagt, was ich weiß, auch die Browserverläufe, auswendig. Dann habe ich es fallen lassen und bin durch den Notausgang. Draußen war es sehr ruhig."]
			}
		]
	},
	{
		id: "party_finale_houdini",
		title: "FINALE: DER PHANTOM-EXIT",
		text: "23:00 Uhr. Du hast den Abend größtenteils extrem entspannt verbracht. Du hast dich weggeduckt, geschlafen, Leute ignoriert und das Buffet geplündert. Du bist extrem faul, leise und praktisch unsichtbar geworden.\n\nEin lauter Knall! Das Hauptkabel wurde aus der Wand gerissen. Die Halle ist stockfinster. Die Kollegen schreien in Panik durcheinander.",
		opts: [
			{ 
				t: "Im Dunkeln verschwinden wie Houdini", 
				action: { fn: "finishParty", args: ["HOUDINI", "Während alle im Dunkeln übereinander stolpern, schreien und den Notausgang suchen, nutzt du das Chaos meisterhaft aus. Du ziehst die Schultern hoch, robbst lautlos unter dem Catering-Buffet durch, schnappst dir im Vorbeigehen blind eine volle Flasche Sekt und gleitest wie ein Schatten durch die Nebentür. Um 23:15 Uhr liegst du bereits mit Jogginghose auf deiner Couch. Perfekte Flucht. Niemand wird je beweisen können, wann genau du gegangen bist."] },
				d: ["Um 23:15 Uhr auf der Couch", "Als auf der Sommerfeier das Licht ausging, bin ich unter dem Buffet hindurchgekrochen und durch die Nebentür. In der Hand hatte ich eine Flasche Sekt, ich weiß nicht, wessen. Jetzt liege ich auf der Couch, und das Telefon zeigt, dass sie mich suchen."]
			}
		]
	},
	{
		id: "party_finale_hero",
		title: "FINALE: DER RETTER",
		text: "23:00 Uhr. Der Abend ist längst entgleist, und du hast trotz allem Wahnsinn einen kühlen Kopf bewahrt. Deine Werte sind absolut im grünen Bereich.\n\nFunken sprühen! Das Licht geht aus. Stille. Dann bricht pure Panik aus. Chantal kreischt. Jemand wirft ein Glas um. Als Einziger im Raum weißt du genau, wo der Haupt-Sicherungskasten ist.",
		opts: [
			{ 
				t: "Die Sicherung blind überbrücken", 
				action: { fn: "finishParty", args: ["HELD DER ARBEIT", "Du tastest dich blind und zielsicher durch die schreiende Menge zum Verteilerkasten an der Rückwand. Du fühlst die Kontakte, biegst eine Büroklammer aus deiner Tasche zurecht und brückst die Sicherung. Ein Klicken. Das Licht flackert und springt wieder an. Die Menge verstummt. Dann bricht ohrenbetäubender Jubel aus. Selbst Dr. Wichtig steht auf einem Stuhl und klatscht. Du hast die Party gerettet. Du kriegst zwar kein Geld dafür, aber an diesem Abend bist du der absolute Held der Firma."] },
				d: ["Mit einer Büroklammer", "Um elf war der Saal dunkel, und alle schrien. Ich bin an der Wand entlang zum Sicherungskasten und habe eine Büroklammer hineingebogen. Es wurde hell. Dr. Wichtig stand auf einem Stuhl und klatschte, und Kevin hat gepfiffen. Mein Daumen riecht noch ein wenig verbrannt."]
			}
		]
	},
	{
		id: "party_finale_gossip",
		title: "FINALE: DER GOSSIP-KÖNIG",
		text: "23:00 Uhr. Du hast dich durch den Abend treiben lassen, den anderen zugesehen und überall ein bisschen mitgehört. Du fühlst dich extrem locker und bist voller schmutziger Geheimnisse.\n\nDas Licht fällt aus. Der DJ flucht laut. Im Dunkeln hörst du, wie zwei Leute direkt neben dir leise tuscheln. Es sind der Chef und Frau Elster! Sie besprechen offensichtlich die geplanten Kündigungen für nächstes Jahr.",
		opts: [
			{ 
				t: "Die VIP-Ecke kapern", 
				action: { fn: "finishParty", args: ["INSIDER", "Du räusperst dich leise im Dunkeln. Der Chef erstarrt. 'Wer ist da?' Du antwortest extrem gelassen: 'Nur die IT, Chef. Keine Sorge, mein Schweigen kann man kaufen.' Ein leises Lachen ertönt von Frau Elster. Du gesellst dich im Dunkeln einfach in den inneren Zirkel der Macht. Ihr tauscht im Schutz der Finsternis Intrigen und Geheimnisse aus, bis der Strom wieder da ist. Du bist jetzt unangreifbar."] },
				d: ["Nur die IT, Chef", "Der Strom war weg, und neben mir flüsterten Dr. Wichtig und Frau Elster über die Kündigungen im nächsten Jahr. Ich habe mich geräuspert. Mein Schweigen kann man kaufen, habe ich gesagt. Frau Elster hat im Dunkeln gelacht. Als das Licht wiederkam, standen wir zu dritt da, und sie hatte mir ein Glas in die Hand gegeben."]
			}
		]
	},
	{
		id: "party_finale_standard",
		title: "FINALE: DIE ESKALATION",
		text: "23:00 Uhr. Du hast von allem etwas mitgenommen. Du hast mitgetanzt, dich geschämt, getrunken und den ganzen Wahnsinn dieser Firma voll in dich aufgesogen. Es war laut, es war peinlich, es war völlig verrückt.\n\nDas Licht geht plötzlich aus. Der Strom ist tot. Absolute Finsternis. Aus dem Nichts ruft ein angetrunkener Kollege aus der Logistik laut: 'Kumbaya, my Lord!'",
		opts: [
			{ 
				t: "Im Dunkeln mitsingen", 
				action: { fn: "finishParty", args: ["TEAMPLAYER", "Eigentlich willst du schreien, aber irgendwie hat dich der Wahnsinn angesteckt. Du fängst leise an mitzusingen. Nach und nach stimmt die ganze Belegschaft im Dunkeln ein. Ein bizarrer, fast schon magischer Teambuilding-Moment in der stockfinsteren Halle entsteht. Du stehst zwischen Kevin und Chantal, ihr wiegt euch im Takt und du merkst: Irgendwie magst du diese Vollidioten doch. Ein fast schon versöhnliches Ende eines furchtbaren Arbeitstages."] },
				d: ["Kumbaya", "Um elf ging das Licht aus, und einer aus der Logistik fing an zu singen. Ich habe erst leise mitgesungen. Dann alle. Rechts stand Kevin, links Chantal, und es war so dunkel, dass keiner gesehen hat, wer den Text kann. Bei der dritten Strophe war es wieder hell, und wir haben sie noch zu Ende gesungen."]
			}
		]
	}
	
];
