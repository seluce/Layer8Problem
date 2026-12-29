export const bossfights = [

   {
		id: "boss_ransomware",
		title: "Der Totenkopf auf dem Hauptserver",
		text: "Auf dem Hauptserver steht ein Totenkopf in ASCII-Zeichen. Darunter: 'Senden Sie 10 Bitcoin oder alles wird gelöscht.' Eine Ziffernfolge zählt rückwärts, und sie zählt schnell.",
		timer: 10, 
		opts: [
			{ t: "Admin-Code eingeben", req: "admin_pw", m: 5, l: 0, a: -10, b: -20, r: "Du tippst den Admin-Code, der Countdown bleibt stehen, und der Totenkopf verschwindet Zeile für Zeile. Niemand hat es gesehen. Du sitzt danach zwei Minuten still da, und niemand wird je erfahren, wie knapp das war.", d: ["Der Totenkopf verschwand zeilenweise", "Auf dem Hauptserver stand ein Totenkopf aus Zeichen und wollte zehn Bitcoin. Ich habe den Admin-Code getippt, und er löste sich auf, von unten nach oben. Zwei Minuten lang habe ich die leere Stelle angesehen."] },
			{ t: "Stecker ziehen!", m: 10, l: -10, a: 20, b: 10, r: "Du ziehst den Stecker mitten im Verschlüsselungslauf. Der Server ist aus, der Angriff auch. Ob die Daten den Abbruch überstanden haben, weiß frühestens morgen jemand, und niemand spricht es heute aus.", d: ["Stecker gegen Totenkopf", "Jemand hat den Hauptserver verschlüsselt, und ich habe mittendrin den Stecker gezogen. Beide sind aus, der Server und der Angriff. Was noch darauf ist, weiß keiner, und im Flur wurde nicht gefragt."] }
		],
		fail: {rep: { "Dr. Wichtig": -20 }, m: 30, l: 0, a: 50, b: 50, r: "Der Zähler läuft ab, während du noch überlegst. Danach sind alle Dateien verschlüsselt, auch die Sicherung, weil sie am selben Netz hing. Der Chef schreit sich in eine Lautstärke, die man zwei Etagen tiefer hört.", d: ["Zehn Bitcoin", "Ein Totenkopf hat rückwärts gezählt, und ich habe überlegt. Dann waren alle Dateien verschlüsselt, die Sicherung auch, sie hing am selben Netz. Den Chef hat man zwei Etagen tiefer gehört, dort saß ich."] }
	},
	{
		id: "boss_fire",
		title: "Rauch im Serverraum",
		text: "Es riecht nach verbranntem Kunststoff, bevor du etwas siehst. Ein Kondensator ist geplatzt, aus dem oberen Rack schlagen Flammen, und die Rauchmelder haben noch nicht angeschlagen.",
		timer: 8,
		opts: [
			{ t: "Wegrennen und Alarm drücken", m: 60, l: 10, a: 10, b: 25, r: "Die Feuerwehr braucht sieben Minuten und ist mit vier Leuten da. Das Haus steht auf dem Parkplatz, die halbe Belegschaft in Hausschuhen, und du stehst dazwischen mit dem Gefühl, alles richtig gemacht zu haben.", d: ["Alle auf dem Parkplatz", "Im oberen Rack brannte es, und ich bin gerannt und habe den Alarm gedrückt. Sieben Minuten, dann war die Feuerwehr da. Das halbe Haus stand in Hausschuhen auf dem Parkplatz und sah mich an."] },
			{ t: "Feuerlöscher benutzen", req: "fire_ext", m: 30, l: -10, a: 10, b: -20, r: "Zwei Stöße mit dem Löscher, dann ist es aus. Du hustest den halben Nachmittag und riechst noch abends danach. Egon kommt später vorbei, sieht sich das Rack an und sagt: 'Sauber gemacht.' Mehr sagt er nicht.", d: ["Zwei Stöße", "Aus Rack drei kamen Flammen. Ich habe den Feuerlöscher genommen, zwei Stöße, dann war Ruhe. Egon hat sich alles angesehen. 'Sauber gemacht', sagte er, und ich habe gehustet."],
				next: "path_boss_fire_geloescht" }
		],
		fail: { m: 120, l: -20, a: 30, b: 40, r: "Die Sprinkleranlage löst aus, und zwar überall gleichzeitig. Von der Decke regnet es auf Racks, Aktenordner und einen Karton mit Weihnachtsdeko. Das Feuer ist aus. Alles andere auch.", d: ["Regen im ganzen Haus", "Ein Kondensator brannte, und dann löste die Sprinkleranlage aus, überall zugleich. Auch auf die Akten und auf den Karton mit der Weihnachtsdeko. Ein Engel ist an mir vorbeigeschwommen."] }
	},
	{
		id: "boss_stream",
		char: "Dr. Wichtig",
		title: "Das Bild friert ein",
		text: "Der Chef präsentiert live vor fünftausend Investoren, und das Bild steht seit vier Sekunden still. Dein Handy klingelt. Er brüllt hinein, ohne zu grüßen: 'Machen Sie, dass es geht!'",
		timer: 12,
		opts: [
			{ t: "Backup-Leitung mit einem Ersatzkabel schalten", req: "cable", rep: { "Dr. Wichtig": 10 }, m: 5, l: -10, a: 0, b: -20, r: "Profi-Reaktion! Der Stream läuft wieder in 4K. Der CEO wirkt erleichtert (und schwitzt).", d: ["Viertausend Bildpunkte", "Der Chef sprach vor fünftausend Investoren, und sein Bild stand. Ich habe die Ersatzleitung gesteckt. Danach sah man ihn wieder scharf, und man sah auch, wie er schwitzte."] },
			{ t: "Qualität auf 'Kartoffel' (240p) setzen", rep: { "Dr. Wichtig": -5 }, m: 5, l: 5, a: 0, b: 25, r: "Es läuft wieder flüssig. Aber der CEO sieht aus wie eine Lego-Figur. Aus dem Stream-Chat regnen Klötzchen-Emojis.", d: ["Der Chef als Klötzchen", "Die Übertragung an die Investoren hing, also habe ich die Qualität heruntergedreht, ganz. Sie lief wieder. Dr. Wichtig bestand aus etwa vierzig Quadraten, und eines davon hat gelächelt."] }
		],
		fail: { rep: { "Dr. Wichtig": -20 }, m: 20, l: 0, a: 40, b: 60, r: "Der Stream bricht ab, und fünftausend Zuschauer sehen ein schwarzes Bild mit einer Fehlernummer. Der Kurs gibt bis Handelsschluss zehn Prozent nach. Der Chef kommt nicht an, er kommt herunter.", d: ["Schwarzes Bild mit Nummer", "Fünftausend Investoren haben heute eine Fehlernummer gesehen, sehr groß. Der Kurs verlor zehn Prozent. Dann ging bei uns unten die Tür auf, und es war nicht Egon."] }
	},
	{
		id: "boss_ddos",
		title: "Die Kühlschränke greifen an",
		text: "Der Traffic liegt bei fünftausend Prozent. Die Quellen sind vernetzte Kühlschränke, hunderttausende, weltweit. Die Firewall hält noch, aber der Graph zeigt nur noch nach oben.",
		timer: 15,
		opts: [
			{ t: "Stecker vom Router ziehen", m: 5, l: 10, a: -5, b: 20, r: "Der Angriff ist gestoppt. Aber wir sind offline. Technisch gesehen ein Erfolg, wirtschaftlich eine Katastrophe.", d: ["Kühlschränke gegen uns", "Hunderttausende Kühlschränke haben unsere Seite angegriffen, aus aller Welt. Ich habe den Router ausgesteckt. Jetzt erreicht uns keiner mehr, auch kein Kunde."] },
			{ t: "Geo-Blocking aktivieren", m: 10, l: -5, a: 5, b: -5, r: "Zack! Der ganze Traffic aus Übersee ist geblockt. Die Seite läuft wieder. Kollateralschaden gering.", d: ["Übersee geblockt", "Angriff von vernetzten Kühlschränken. Ich habe alles aus Übersee gesperrt, und die Kurve fiel herunter wie ein Stein. Unser eigener in der Teeküche brummte dabei, ich habe ihn kurz geprüft."] }
		],
		fail: { m: 60, l: -10, a: 30, b: 40, r: "Der Server geht in die Knie und nimmt die Firmenseite mit. Bis zum Abend ist der Ausfall ein eigenes Schlagwort im Netz, mit Bildschirmfotos, und Chantal beantwortet Kommentare, bis ihr jemand das Handy abnimmt.", d: ["Ein eigenes Schlagwort", "Die Kühlschränke der Welt haben unseren Server umgeworfen. Am Abend hatte der Ausfall einen Namen im Netz. Chantal hat Kommentare beantwortet, bis ihr jemand das Telefon weggenommen hat."] }
	},
	{
		id: "boss_heat",
		title: "Die Kühlung ist tot",
		text: "Es ist still im Serverraum, und das ist das Falsche daran. Die Kühlung läuft nicht. Das Thermometer zeigt vierzig Grad und klettert im Sekundentakt. Bei fünfzig schaltet sich alles selbst ab.",
		timer: 10,
		opts: [
			{ t: "Fenster einschlagen", req: "hammer", m: 5, l: 0, a: 20, b: 10, r: "Klirr! Eiskalte Luft strömt herein (und ein paar Tauben). Hardware gerettet, Fenster kaputt.", d: ["Tauben im Serverraum", "Die Kühlung war tot, vierzig Grad und steigend. Ich habe das Fenster eingeschlagen. Es kam kalte Luft herein und dann drei Tauben. Eine sitzt noch auf Rack zwei, dort ist es warm."] },
			{ t: "Not-Aus drücken", m: 5, l: 5, a: 10, b: 25, r: "Alles fährt runter. Die Stille ist gespenstisch. Hardware sicher, aber die Firma steht still.", d: ["Der rote Knopf", "Bei vierzig Grad im Serverraum habe ich den Not-Aus gedrückt. Alles ging aus, nacheinander, wie Lichter in einem Dorf. Man hörte dann die Uhr im Flur."] }
		],
		fail: { m: 120, l: -20, a: 50, b: 50, r: "Bei einundfünfzig Grad schalten sich die ersten Server selbst ab, bei dreiundfünfzig riecht es nach verschmortem Kunststoff. Der Rauchmelder geht an, und du bist als Einziger nah genug, um zu wissen, dass es diesmal echt ist.", d: ["Dreiundfünfzig Grad", "Die Kühlung fiel aus, und bei einundfünfzig gaben die ersten Server auf. Dann roch es. Der Rauchmelder ging los, und oben haben alle über die Übung geschimpft."] }
	},
	{
		id: "boss_db_purge",
		char: "Kevin",
		title: "Kevin und das Löschskript",
		text: "Kevin steht sehr aufrecht vor seinem Bildschirm und sagt nichts. Auf dem Bildschirm läuft ein Löschskript gegen die Live-Datenbank. Der Fortschrittsbalken ist bei elf Prozent.",
		timer: 8,
		opts: [
			{ 
				t: "Netzwerkbrücke bauen", 
				req: "cable",
				m: 10, l: -10, a: 10, b: 0, 
				r: "Du stöpselst wild Kabel um und leitest den Traffic auf den Test-Server. Die Löschung läuft ins Leere. Kevin starrt dich bewundernd an.",
				d: ["Kevin sagte nichts", "Kevin stand sehr gerade vor seinem Bildschirm, darauf lief ein Löschskript. Ich habe die Kabel umgesteckt und es auf den Testserver geleitet. Da hat es dann gründlich aufgeräumt. Kevin hat wieder geatmet."] 
			},
			{ 
				t: "Admin-Override", 
				req: "admin_pw", 
				m: 5, l: 5, a: -10, b: -20,
				r: "Mit zitternden Händen tippst du das Root-Passwort. 'ROLLBACK COMPLETE'. Du bist ein Gott. Die Daten sind sicher.",
				d: ["ROLLBACK COMPLETE", "Kevins Skript hat die echte Datenbank gelöscht, elf Prozent. Ich habe das Root-Passwort beim zweiten Versuch getroffen. Dann stand es da, in Großbuchstaben, und wir haben beide draufgesehen."],
				next: "path_boss_rollback" 
			},
			{ 
				t: "Die ganze Steckerleiste rausreißen", 
				m: 45, l: 0, a: 20, b: 30,
				r: "KLACK. Funken sprühen. Das Büro ist dunkel. Die Löschung ist gestoppt... genau wie der Rest der Firma. Der Server-Check dauert ewig (45 Min), aber die Daten leben noch.",
				d: ["Die ganze Leiste", "Kevin löschte aus Versehen die Datenbank, und ich habe die Steckerleiste aus der Wand gerissen. Funken, dann war es dunkel. Fünfundvierzig Minuten Prüfung. Kevin hat die Taschenlampe gehalten, mit beiden Händen."] 
			}
		],
		fail: { 
			rep: { "Dr. Wichtig": -10 },	
			m: 120, l: -50, a: 50, b: 80, 
			r: "Das Skript läuft durch. Danach meldet die Datenbank keinen Fehler mehr, sondern gar nichts. 'Error 404: Company not found'. Der Chef steht weinend im Serverraum. Du solltest schon mal deinen Lebenslauf aktualisieren.",
			d: ["Company not found", "Kevin hatte ein Löschskript gestartet, und es lief durch, bis hundert. Danach meldete die Datenbank, dass es uns nicht gibt. Dr. Wichtig stand im Serverraum und weinte. Ich habe ihm den Drehstuhl hingeschoben."] 
		}
	},
	{
		id: "boss_tiktok",
		title: "Der Influencer im Rack",
		text: "Ein Influencer steht zwischen den Racks und filmt sich selbst. 'Checkt mal diese blinkenden Lichter. Ich zieh mal hier dran, für den Prank.' Seine Hand liegt am Haupt-Switch.",
		timer: 12,
		opts: [
			{ 
				t: "Per Bürgerfestnahme fesseln", 
				req: "zip_ties",
				m: 15, l: -5, a: -20, b: 10, 
				r: "Du hast ihn mit Kabelbindern an ein Rack gefesselt, bis die Security kam. Das Video geht viral: 'Sigma Male Admin verteidigt Revier'. Die Kommentare feiern dich.",
				d: ["Mit Kabelbindern am Rack", "Ein Influencer wollte zum Spaß am Haupt-Switch ziehen. Ich habe ihn mit Kabelbindern ans Rack gebunden, bis die Security kam. Er hat dabei weitergefilmt, soweit er herankam."],
				next: "path_boss_influencer" 
			},
			{ 
				t: "Mit Feuerlöscher 'einnebeln'", 
				req: "fire_ext", 
				m: 10, l: 0, a: 30, b: 0, 
				r: "WOOSH! Du hast ihn komplett eingeweißt. Er hustet und rennt weg: 'Mein Merch ist ruiniert!'. Die Server sind staubig, aber sicher.",
				d: ["Weißer Prank", "Zwischen den Racks filmte sich einer und griff nach unserem Switch. Ich habe ihn mit dem Feuerlöscher eingestäubt. Sein Merch sei ruiniert, rief er im Treppenhaus. Man sieht noch, wo er gestanden hat, als Umriss."] 
			},
			{ 
				t: "Mit einem Bodycheck stoppen", 
				m: 5, l: 0, a: 40, b: 20, 
				r: "Du rammst ihn mit voller Wucht weg, bevor er den Stecker zieht. Sein Smartphone fliegt gegen ein Rack (kaputt). Er heult und droht mit Anwalt. Du hast blaue Flecken und bist stinksauer.",
				d: ["Bodycheck", "Einen Influencer umgerannt, bevor er den Switch zog. Sein Telefon flog gegen ein Rack. Er will einen Anwalt anrufen und hat gefragt, ob er dafür mein Telefon haben kann."] 
			}
		],
		fail: { 
			m: 60, l: 0, a: 50, b: 50, 
			rep: { "Dr. Wichtig": -10 },	
			r: "Er zieht den Stecker, hält ihn in die Kamera und sagt: 'Ouuups, war nur ein Prank.' Das Haus ist offline. Am Abend läuft der Ausschnitt unter dem Titel 'Der heulende Admin', und er läuft sehr gut. Der Chef ist 'not amused'.",
			d: ["Ouuups", "Ein Influencer hat im Serverraum den Stecker gezogen und in die Kamera gehalten. Heute Abend laufe ich im Netz, als 'Der heulende Admin'. Ich habe nicht geheult. Es war Staub."] 
		}
	},
	{
		id: "boss_ups_battery",
		title: "Die Batterie bläht sich auf",
		text: "Die Notstrom-Batterie hat sich aufgebläht wie ein Ballon und zischt leise. Was gleich austritt, zieht durch den Lüftungsschacht in den fünften Stock. Im fünften Stock liegt das Chefbüro.",
		timer: 10,
		opts: [
			{ t: "Aus dem Fenster werfen", m: 5, l: 10, a: 20, b: 20, r: "Du hast das 20kg Teil durchs geschlossene Fenster geworfen. Es explodiert auf dem Parkplatz. Besser dort als hier.", d: ["Zwanzig Kilo durchs Fenster", "Die Notstrom-Batterie hatte sich aufgebläht und zischte. Ich habe sie hinausgeworfen, das Fenster war zu. Auf dem Parkplatz gab es einen Knall. Von dort hat jemand sehr ruhig 'Danke' gerufen."] },
			{ t: "MacGyver-mäßig mit Panzertape abdichten", req: "tape", m: 10, l: 0, a: 0, b: -10, r: "Du wickelst eine ganze Rolle Panzertape drum. Es hält den Druck... gerade so. Zeitbombe entschärft (für heute).", d: ["Eine ganze Rolle Panzertape", "Eine Batterie im Notstrom war rund wie ein Ball. Ich habe sie eingewickelt, die ganze Rolle. Sie zischt jetzt leiser. Ich habe ein Datum darauf geschrieben, von heute."] }
		],
		fail: { rep: { "Dr. Wichtig": -20 }, m: 240, l: -30, a: 40, b: 80, r: "Die Batterie gibt nach. Die Säure bleibt unten, der Dampf nicht. Er zieht durch den Schacht und schlägt sich sechs Etagen höher auf dem Schreibtisch nieder, an dem gerade niemand sitzt. Der Geruch hält sich drei Wochen.", d: ["Der Geruch im fünften Stock", "Die Batterie im Notstrom ist geplatzt, und der Dampf nahm den Lüftungsschacht. Er kam im Chefbüro heraus. Man riecht es noch im Aufzug, ab dem dritten Stock."] }
	},
	{
		id: "boss_skynet_lock",
		title: "Die Brandschutztüren schließen",
		text: "Die Brandschutztüren fahren zu, alle gleichzeitig, ohne dass es brennt. Dann setzt die Löschanlage an und beginnt, dem Raum den Sauerstoff zu entziehen. Du bist noch drin.",
		timer: 10,
		opts: [
			{ 
				t: "Scheibe mit Hammer einschlagen", 
				req: "hammer", 
				m: 5, l: 0, a: 10, b: 10, 
				r: "Klirr! Du kletterst durch die Scherben. Freiheit! Aber du musst den Schaden erklären.",
				d: ["Durch die Scheibe", "Die Brandschutztüren gingen zu, und die Löschanlage nahm mir die Luft. Ich habe die Scheibe mit dem Hammer eingeschlagen. Den Hammer habe ich danach zurückgehängt, neben das Loch."] 
			},
			{ 
				t: "Scheibe mit dem Ellbogen rammen", 
				m: 5, l: 0, a: 30, b: 10, 
				r: "AUTSCH! Mit einem Schrei wirfst du dich ins Glas. Es splittert. Dein Arm blutet und pocht wie wild, aber du bekommst Luft.",
				d: ["Mit dem Ellbogen", "Eingesperrt im Serverraum, die Löschanlage lief. Ich bin mit dem Ellbogen durch die Scheibe. Es blutet durch das zweite Pflaster, aber ich schreibe ja mit rechts."] 
			},
			{ 
				t: "Tür aufschrauben", 
				req: "screw", 
				m: 10, l: -10, a: 0, b: 0, 
				r: "In Rekordzeit hast du das Panel abgeschraubt und die Drähte kurzgeschlossen. Tür offen. Du lebst!",
				d: ["Zwei Drähte", "Als die Brandschutztüren zugingen, war ich drinnen und die Luft wurde weniger. Ich habe das Türpanel abgeschraubt und zwei Drähte aneinandergehalten. Vier Schrauben. Ich habe sie noch in der Hand gehabt, als ich draußen saß."] 
			}
		],
		fail: {
			rep: { "Dr. Wichtig": -10 },				
			m: 120, l: 30, a: 20, b: 50, 
			r: "Du wachst im Krankenhaus auf, mit einer Sauerstoffmaske und ohne Erinnerung an die letzten Minuten. Der Chef steht am Bett und ist ehrlich besorgt, bis er fragt, ob das jetzt als Arbeitsunfall zählt.",
			d: ["Mit Sauerstoffmaske", "Im Krankenhaus aufgewacht. Im Serverraum waren die Brandschutztüren zugegangen, danach weiß ich nichts mehr. Dr. Wichtig saß am Bett und hielt meine Hand. Ob das jetzt als Arbeitsunfall zählt, hat er gefragt."] 
		}
	},
	{
		id: "boss_coffee_crisis",
		title: "Die Maschine unter Druck",
		text: "Nicht der Serverraum. Die Küche. Die Industriemaschine vibriert auf der Arbeitsplatte und stößt heißen Dampf aus, das Manometer steht im roten Bereich. Ohne diese Maschine überlebt die Abteilung den Tag nicht.",
		timer: 9,
		opts: [
			{ t: "Überdruckventil öffnen", req: "screw", m: 5, l: -5, a: -10, b: -5, r: "Pfeifend entweicht der Druck. Du bist der Held der Belegschaft. Applaus im Flur!", d: ["Applaus im Flur", "Die große Kaffeemaschine stand unter Druck, der Zeiger im Roten. Ich habe das Ventil geöffnet. Es pfiff, eine ganze Minute, und als es aufhörte, haben sie im Flur geklatscht."] },
			{ t: "Stecker ziehen & wegrennen", m: 5, l: 10, a: 25, b: 10, r: "Die Maschine beruhigt sich langsam. Aber: KEIN KAFFEE MEHR HEUTE. Die Kollegen schauen dich mit mordlustigen Augen an.", d: ["Kein Kaffee mehr heute", "Die Kaffeemaschine vibrierte über die Arbeitsplatte, und ich habe den Stecker gezogen und bin gerannt. Sie hat sich beruhigt. Die Kollegen nicht. Seit dem Mittag gehe ich hinten herum."] }
		],
		fail: { m: 60, l: 0, a: 50, b: 20, r: "Der Kessel gibt nach. Danach ist die Küche bis zur Decke mit Kaffeesatz ausgekleidet, die Maschine ist Schrott, und im Haus sinkt binnen einer Stunde alles, was man messen könnte.", d: ["Kaffeesatz bis zur Decke", "Der Kessel der Kaffeemaschine ist geplatzt. Die Küche ist braun, gleichmäßig, auch von innen in den geschlossenen Schränken. Im ganzen Haus wurde es danach sehr langsam."] }
	},
	{
		id: "boss_printer_rage",
		title: "Der Drucker im Dauerfeuer",
		text: "Der Großraumdrucker rattert ohne Unterlass und wirft schwarze Seiten aus, hunderte inzwischen. Aus dem Fach steigt Rauch. Im Display blinkt eine Meldung, die dort nicht vorgesehen ist: FEED ME STRAY CAT.",
		timer: 15,
		opts: [
			{ 
				t: "Stecker ziehen", 
				m: 5, l: 0, a: 10, b: 20, 
				r: "Du kriechst unter den Tisch und reißt das Kabel raus. Dabei fährst du den PC der Sekretärin mit runter. Sie schreit. Der Drucker ist aus, aber der Ärger ist groß.",
				d: ["FEED ME STRAY CAT", "Der große Drucker hat Hunderte schwarze Seiten ausgeworfen und geraucht. Ich bin unter den Tisch und habe ein Kabel gezogen, und dann noch das richtige. Das erste gehörte der Sekretärin."] 
			},
			{ 
				t: "PERCUSSIVE MAINTENANCE!", 
				req: "hammer",
				m: 5, l: 5, a: -20, b: 0, 
				r: "BÄM! Ein gezielter Schlag mit dem Hammer auf das Gehäuse. Stille. Der Drucker piept friedlich 'Bereit'. Gewalt ist doch eine Lösung.",
				d: ["Ein Schlag mit dem Hammer", "Der Drucker warf schwarze Seiten und wollte eine streunende Katze. Ich habe ihn einmal mit dem Hammer getroffen, seitlich. 'Bereit', stand danach da. Seitdem druckt er sehr gerade."] 
			},
			{ 
				t: "Papierstau suchen", 
				m: 10, l: -5, a: 20, b: 10, 
				r: "Du greifst in die Mechanik. Der Drucker beißt dich! Du hast Tinte im Gesicht und Verbrennungen an den Fingern. Er hört von alleine auf, weil das Papier alle ist.",
				d: ["Er hat mich gebissen", "Im rasenden Drucker nach dem Papierstau gesucht. Er hat zugeschnappt. Aufgehört hat er dann von selbst, das Papier war alle. Ich habe Toner im Gesicht, und man sieht, wo ich mich gekratzt habe."] 
			},
			{
				t: "Kopfhörer aufsetzen und in Ruhe suchen",
				req: "headphones",
				m: 15, l: -5, a: -15, b: 0,
				r: "Mit Kopfhörern ist es nur noch ein Gerät, das etwas tut. Nach vier Minuten findest du den zerknüllten Rest eines Lieferscheins in der Zuführung. Der Drucker piept, druckt eine saubere Seite und schweigt.",
				d: ["Ein halber Lieferschein", "Mit Kopfhörern ist auch ein brennender Drucker nur ein Gerät. Vier Minuten, dann hatte ich den zerknüllten Lieferschein aus der Zuführung. Er war von 2017, und die Ware ist nie gekommen."]
			}
		],
		fail: { r: "Der Drucker überhitzt, und was danach kommt, ist eher ein dumpfer Schlag als eine Explosion. Die Sprinkler springen trotzdem an. Alles ist nass, du bist nass, und der Tag ist gelaufen.", d: ["Ein dumpfer Schlag", "Der große Drucker ist überhitzt. Es hat weniger geknallt, als ich dachte. Die Sprinkler gingen trotzdem an. Die schwarzen Seiten haben sich aufgelöst, und jetzt ist auch der Teppich schwarz."], m: 60, l: -10, a: 50, b: 50 }
	},
	{
		id: "boss_cable_mess",
		title: "Der TÜV steht im Flur",
		text: "Der Prüfer vom TÜV steht im Flur und geht zielstrebig auf den Serverraum zu. Dort hängen die Kabel von der Decke wie Lianen. Was er in den nächsten zwei Minuten sieht, entscheidet über die Zertifizierung.",
		timer: 20,
		opts: [
			{ 
				t: "Alles ordentlich festzurren", 
				req: "zip_ties",
				m: 10, l: -5, a: -10, b: -5, 
				r: "Ratsch, Ratsch! In Rekordzeit bindest du die Kabel zu sauberen Strängen zusammen. Der Prüfer kommt rein: 'Vorbildlich! So muss das aussehen!' Puh.",
				d: ["Vorbildlich", "Der TÜV war schon im Flur, und bei uns hingen die Kabel von der Decke. Zwei Minuten, eine Packung Kabelbinder. 'Vorbildlich', sagte der Prüfer. Ich hatte noch einen zwischen den Zähnen."] 
			},
			{ 
				t: "Alles in den Schrank stopfen", 
				m: 5, l: 5, a: 10, b: 10, 
				r: "Du drückst die Kabelmasse in den Schrank und lehnst dich gegen die Tür. Der Prüfer guckt misstrauisch. Die Tür knackt verdächtig. Er geht weiter, aber das war knapp.",
				d: ["Mit dem Rücken gegen den Schrank", "Dem TÜV einen ordentlichen Serverraum gezeigt. Die Kabel waren im Schrank, und ich lehnte an der Tür. Sie hat gedrückt. Ich habe mich zwanzig Minuten lang sehr entspannt unterhalten."] 
			},
			{ 
				t: "Ihn ablenken: 'Feueralarm!'", 
				m: 5, l: 0, a: 0, b: 40, 
				r: "Du drückst den Feuermelder. Alle müssen raus. Prüfung abgebrochen. Aber jetzt kommt die Feuerwehr (Kosten: 1000€). Der Chef sucht den Schuldigen.",
				d: ["Tausend Euro Fehlalarm", "Der TÜV-Prüfer war auf dem Weg zum Serverraum, da habe ich den Feuermelder gedrückt. Alle hinaus, Prüfung vorbei. Die Rechnung der Feuerwehr geht herum, und jeder liest den Namen nach, der noch fehlt."] 
			}
		],
		fail: { rep: { "Dr. Wichtig": -10 }, r: "Der Prüfer öffnet die Tür. Er sieht das Chaos. Er weint leise. 'Zertifikat entzogen.' Der Chef tobt.", d: ["Der Prüfer hat geweint", "Der Mann vom TÜV hat die Tür zum Serverraum geöffnet und die Kabel gesehen. Er weinte leise. Ich habe ihm ein Taschentuch gegeben, und er hat darauf 'Entzogen' notiert."], m: 60, l: 0, a: 40, b: 60 }
	},
	{
		id: "boss_water_leak",
		title: "Das Rohr in der Teeküche",
		text: "In der Teeküche ist ein Rohr geplatzt. Ein Strahl heißes Wasser schießt quer durch den Raum, in einem sehr geraden Winkel, genau auf die offene Steckdosenleiste des Etagenverteilers.",
		timer: 15,
		opts: [
			{ 
				t: "Daumen draufhalten", 
				m: 60, l: -20, a: 30, b: 0, 
				r: "Du hältst das Loch zu. Du stehst da 60 Minuten, bis der Klempner kommt. Dein Daumen ist verbrüht, deine Laune im Keller. Aber der Server lebt.",
				d: ["Sechzig Minuten Daumen", "In der Teeküche war ein Rohr geplatzt, und ich habe den Daumen daraufgehalten, bis der Klempner kam. Eine Stunde. Heißes Wasser. Zwei Leute haben sich in der Zeit an mir vorbei einen Tee gemacht."] 
			},
			{ 
				t: "Eimer drunterstellen", 
				m: 5, l: 5, a: 0, b: 20, 
				r: "Der Eimer ist sofort voll und läuft über. Das Wasser trifft die Steckdose. Kleiner Knall, Sicherung raus. Nicht ganz so schlimm wie ein Brand, aber peinlich.",
				d: ["Der Eimer war sofort voll", "Rohrbruch in der Teeküche, genau auf die Steckdosen. Ich hatte einen Eimer. Er war in vier Sekunden voll, dann hat es geknallt, klein. Ich stehe noch mit dem Eimer in der Tür auf dem Bild, das herumgeht."] 
			},
			{ 
				t: "Mit Tape abdichten", 
				req: "tape",
				m: 5, l: 0, a: -10, b: 0, 
				r: "Du wickelst eine halbe Rolle Tape um das Rohr. Es hält! Es tropft nur noch leicht. Das Provisorium wird hier die nächsten 10 Jahre bleiben.",
				d: ["Ein Provisorium", "Das geplatzte Rohr in der Teeküche mit Klebeband umwickelt, eine halbe Rolle. Es tropft nur noch. Egon hat dagegengeklopft und ein Schild daran gehängt, 'vorläufig', in Druckschrift."] 
			}
		],
		fail: { rep: { "Dr. Wichtig": -10 }, r: "ZAPP! Kurzschluss. Funkenflug. Dunkelheit. Der Server ist tot. Der Kühlschrank ist tot. Der Chef steht im Dunkeln und brüllt deinen Namen.", d: ["Dunkel in der Teeküche", "Ein Rohr ist geplatzt, und das Wasser fand die Steckdosenleiste. Ein Blitz, dann nichts mehr. Dr. Wichtig stand im Dunkeln und rief meinen Namen, und ich habe mich nicht bewegt, damit er mich nicht hört."], m: 60, l: 0, a: 50, b: 50 }
	},
	{
		id: "boss_vga_fail",
		title: "Das Kabel zur Jahresrede",
		text: "Mitten in der Jahresrede flackert der Beamer, das Bild wird lila, dann schwarz. Am Podium sitzt der VGA-Stecker lose; die Rändelschrauben fehlen seit Jahren. Der Chef redet weiter und sieht dabei nur dich an.",
		timer: 20,
		opts: [
			{ 
				t: "Wackeln & Beten", 
				m: 5, l: 0, a: 10, b: 30, 
				r: "Es geht kurz... dann wieder aus... dann an... Stroboskop-Effekt. Ein Investor bekommt einen epileptischen Anfall. Abbruch.",
				d: ["Wie in der Disco", "Bei der Jahresrede ging der Beamer aus, und ich habe am Kabel gewackelt. An, aus, an, aus. Ein Investor musste hinausgebracht werden. Ich habe dann aufgehört zu wackeln, aber da wackelte es von selbst."] 
			},
			{ 
				t: "Stecker festschrauben", 
				req: "screw",
				rep: { "Dr. Wichtig": 5 },
				m: 2, l: 5, a: -10, b: -10, 
				r: "Du kriechst unter das Pult, zückst den Schraubendreher und fixierst den Stecker bombenfest. Das Bild ist kristallklar. Der Chef flüstert: 'Guter Mann!'",
				d: ["Zwei Rändelschrauben", "Während der Jahresrede unter das Pult gekrochen und den Stecker festgeschraubt. 'Guter Mann', kam es von oben, ganz leise. Ich konnte nicht sofort heraus. Er stand auf meinem Ärmel."] 
			},
			{ 
				t: "Das Kabel als menschliches Stativ festhalten", 
				m: 45, l: -15, a: 20, b: 0, 
				r: "Du musst das Kabel die restlichen 45 Minuten der Präsentation in einem bestimmten Winkel festhalten. Deine Hand krampft. Du bist im Bild des Livestreams zu sehen. Peinlich.",
				d: ["Fünfundvierzig Minuten Stativ", "Das Bild zur Jahresrede hielt nur, wenn man das Kabel in einem bestimmten Winkel hielt. Ich habe es gehalten. In der Aufzeichnung sieht man links eine Hand, sie zittert ab Minute zwanzig."] 
			}
		],
		fail: { rep: { "Dr. Wichtig": -10 }, r: "Bild weg. Chef: 'Äh... Technik...' Im Saal beginnt höfliches, tödliches Kichern. Der Aktienkurs fällt um 2%. Der Chef macht dich persönlich haftbar.", d: ["Äh, Technik", "Der Beamer blieb schwarz, mitten in der Jahresrede. 'Äh, Technik', sagte Dr. Wichtig, und im Saal kicherten sie höflich. Zwei Prozent hat das gekostet. Er weiß schon, von wem er sie zurückhaben möchte."], m: 60, l: 0, a: 40, b: 80 }
	},
	{
		id: "boss_audit",
		title: "Der Datenschutz-Prüfer",
		text: "Ein externer Prüfer steht unangekündigt im Serverraum und bittet um das Notfallhandbuch und das Löschprotokoll. Beides gibt es nicht. Er nimmt einen roten Stift aus der Innentasche und wartet freundlich.",
		timer: 15,
		opts: [
			{ 
				t: "Altes Handbuch zeigen", 
				req: "manual", 
				m: 5, l: 10, a: -10, b: -10, 
				r: "Du wirfst ihm das Windows-95-Handbuch hin. Er blättert... nickt... 'Sehr klassisch. Genehmigt.' Puh. Kompetenz durch Alter.",
				d: ["Sehr klassisch", "Der Datenschutz-Prüfer wollte das Notfallhandbuch sehen. Ich habe ihm das von Windows 95 gegeben. Er hat geblättert und genickt. 'Sehr klassisch', schrieb er, mit dem roten Stift."] 
			},
			{ 
				t: "Ihn zum Kaffee einladen und ablenken", 
				m: 10, l: 5, a: 5, b: 25, 
				r: "Du lädst ihn zum Kaffee ein. Er vergisst das Protokoll, aber beschwert sich über den Geschmack. Prüfung bestanden (knapp).",
				d: ["Der Prüfer und der Kaffee", "Einen Prüfer vom Datenschutz so lange zum Kaffee eingeladen, bis er sein Protokoll vergaß. Der Kaffee stand dann doch darin, unter 'Mängel'. Sonst nichts."] 
			},
			{ 
				t: "Feueralarm auslösen", 
				req: "hammer", 
				m: 5, l: 0, a: 10, b: 30, 
				r: "Du schlägst den Melder ein. Prüfung wegen Evakuierung abgebrochen. Radikal, aber effektiv.",
				d: ["Alle hinaus", "Der Datenschutz-Prüfer wartete freundlich auf ein Handbuch, das es nicht gibt. Ich habe den Melder eingeschlagen. Auf dem Sammelplatz stand er neben mir und hat gefragt, wo der Räumungsplan hängt."] 
			}
		],
		fail: { r: "Der Prüfer schreibt vierzig Minuten. Das Bußgeld steht am Ende unter einer Zeile, die mit 'wiederholt festgestellt' beginnt. Der Chef liest sie dreimal und sucht dabei jemanden, den er ansehen kann.", d: ["Wiederholt festgestellt", "Vierzig Minuten lang hat der Datenschutz-Prüfer geschrieben, und ich stand daneben. Es gibt ein Bußgeld. Dr. Wichtig hat den Satz dreimal gelesen und dann im Raum herumgesehen, bis er bei mir war."], m: 120, l: -50, a: 50, b: 100 }
	},
	{
		id: "boss_flood",
		title: "Fünfhundert Liter Zierfisch",
		text: "Das Zierfischaquarium im Chefbüro hat einen Riss, fingerbreit, quer über die Frontscheibe. Darunter liegen ein Perserteppich und die Bodensteckdosen. Der Chef steht daneben und ruft: 'Retten Sie die Kois!'",
		timer: 12,
		opts: [
			{ 
				t: "Das Wasser mit der eigenen Kleidung aufsaugen", 
				rep: { "Dr. Wichtig": 2 },
				m: 20, l: -10, a: 20, b: -5, 
				r: "Du wirfst deinen Pulli in die Pfütze. Es reicht nicht. Der Teppich ist ruiniert, aber du hast 'Einsatz' gezeigt.",
				d: ["Mein Pulli gegen fünfhundert Liter", "Im Chefbüro ist das Aquarium gerissen, und ich habe meinen Pulli in die Pfütze geworfen. Er war sofort voll. Der Perserteppich ist hin. Den Rest des Tages bin ich im Hemd herumgelaufen, einem nassen."] 
			},
			{ 
				t: "Die Kois mit dem Kescher retten",
				rep: { "Dr. Wichtig": 10 },					
				req: "zip_ties", 
				m: 10, l: 0, a: -10, b: -10, 
				r: "Du baust aus Kabelbindern und Müllbeutel einen Kescher. Fische gerettet. Das Büro ist geflutet, aber die Tiere leben.",
				d: ["Ein Kescher aus Kabelbindern", "Das Aquarium vom Chef lief aus. Ich habe aus einem Müllbeutel und Kabelbindern einen Kescher gebaut und alle Kois herausgeholt. Sie schwammen dann im Putzeimer. Einer hat mich die ganze Zeit angesehen."],
				next: "path_boss_kois" 
			},
			{ 
				t: "Riss kleben", 
				req: "tape", 
				rep: { "Dr. Wichtig": 10 },
				m: 5, l: -5, a: 0, b: -20, 
				r: "Panzertape hält alles! Auch 500 Liter Wasserdruck (fürs Erste). Die Kois leben. Der Chef umarmt dich (nass).",
				d: ["Panzertape auf Glas", "Fünfhundert Liter Zierfisch, ein fingerbreiter Riss, und ich hatte Tape dabei. Es hält. Dr. Wichtig hat mich umarmt, er war nass und ich danach auch. Über seine Schulter hinweg sah ich den Koi, der dahinter schwebte."] 
			}
		],
		 fail: { r: "Das Wasser läuft aus. Irgendwo knallt es elektrisch. Büro zerstört. Kois tot. Du wirst wohl gefeuert.", d: ["Die Kois", "Das Aquarium im Chefbüro ist geplatzt, ehe mir etwas einfiel. Erst kam das Wasser, dann knallte es in den Steckdosen. Dr. Wichtig kniete auf dem Teppich. Ich habe ihm Handtücher gebracht, viel zu kleine."], m: 60, l: 0, a: 50, b: 100 }
	},
	{
	id: "boss_demo_fail",
	title: "Die Fehlermeldung im Fernsehen",
	text: "Der Chef präsentiert live im Fernsehen. Auf der Leinwand hinter ihm erscheint dein Desktop, in voller Größe, und darauf ein Fenster mit einem angefangenen Solitär-Spiel.",
	timer: 10,
	opts: [
		{ 
			t: "Das Kabel brutal mit der Schere kappen", 
			rep: { "Dr. Wichtig": -2 },
			m: 5, l: -10, a: 25, b: 20, 
			r: "Ratsch! Bild schwarz. Der Chef stammelt: 'Technische Störung!'. Der Tag ist gerettet. Nur ein HDMI-Kabel im Wert von 50€ zerstört.",
			d: ["Fünfzig Euro Kabel", "Hinter Dr. Wichtig war im Fernsehen mein Desktop zu sehen, mit dem Solitär darauf. Ich habe das Kabel durchgeschnitten, mit der Schere aus dem Verbandskasten. 'Technische Störung', sagte er in die Kamera, sehr überzeugend."] 
		},
		{ 
			t: "Zu Excel wechseln", 
			rep: { "Dr. Wichtig": 2 },
			m: 5, l: 5, a: -5, b: -5, 
			r: "In Millisekunden wechselst du auf eine komplizierte Tabelle. Die Zuschauer denken, das gehört zur Show. 'Und hier sehen Sie unsere Effizienz!', ruft der Chef. Gerettet!",
			d: ["Unsere Effizienz", "Im Fernsehen lief hinter dem Chef mein angefangenes Solitär. Ich habe auf eine Tabelle umgeschaltet. 'Und hier sehen Sie unsere Effizienz', sagte er sofort. Es war der Belegungsplan der Teeküche."] 
		}
	],
	fail: { m: 60, l: 0, a: 50, b: 80, r: "Du klickst daneben, und zwar auf 'Neues Spiel'. Die Karten legen sich vor fünftausend Zuschauern neu aus. Die Investoren lachen, und einer applaudiert.", d: ["Neues Spiel", "Dr. Wichtig war im Fernsehen, und hinter ihm mein Solitär. Ich wollte es schließen und habe 'Neues Spiel' getroffen. Die Karten legten sich aus, eine nach der anderen. Ein Investor hat geklatscht, es war ein gutes Blatt."] }
	},
    {
        id: "boss_ransomware_2",
        title: "Vierhundert rote Bildschirme",
        text: "Auf allen vierhundert Bildschirmen im Haus steht derselbe rote Totenkopf. 'Ihre Dateien wurden verschlüsselt.' Aus dem Flur hört man den Chef kommen, lange bevor man ihn sieht.",
        timer: 12,
        opts: [
            { 
                t: "Mit den Hackern verhandeln und Zeit schinden", 
                m: 120, l: 20, a: 15, b: -5, 
                r: "Du schreibst im Chat-Fenster der Ransomware mit den Angreifern. Sie geben euch 24 Stunden Aufschub. Ein schwacher Sieg.",
                d: ["Im Chat mit den Erpressern", "Auf allen vierhundert Bildschirmen stand ein roter Totenkopf. Ich habe mit den Leuten dahinter geschrieben, sie haben eine Supportseite, die besser ist als unsere. Vierundzwanzig Stunden Aufschub. Sie haben mich um fünf Sterne gebeten."] 
            },
            { 
                t: "Root-Zugriff nutzen und Subnetze killen", 
                req: "admin_pw", 
                m: 60, l: 10, a: 10, b: -15, 
                r: "Du nutzt dein Master-Passwort und kappst die infizierten Subnetze. Einige Daten sind weg, aber die Firma überlebt.",
                d: ["Drei Subnetze weniger", "Rote Totenköpfe im ganzen Haus. Ich habe mit dem Master-Passwort die befallenen Netze abgeschaltet, eins nach dem anderen. Einige Ordner sind fort. Im zweiten Stock hat noch lange ein einzelner Bildschirm rot geleuchtet."] 
            },
            { 
                t: "Stecker des Hauptservers ziehen", 
                m: 10, l: -5, a: 20, b: 20, 
                r: "Brachiale Methode. Das Dateisystem ist hinüber, aber die Verschlüsselung stoppt sofort.",
                d: ["Der Hauptserver ging aus", "Vierhundert Bildschirme rot, und den Chef hörte man schon im Flur. Ich habe dem Hauptserver den Strom genommen. Die Verschlüsselung hat aufgehört und das Dateisystem auch."] 
            }
        ],
        fail: { rep: { "Dr. Wichtig": -30 }, m: 180, l: 0, a: 40, b: 50, r: "Du bewegst dich nicht, während der Zähler abläuft. Danach ist die gesamte Firmen-Cloud unlesbar. Der Chef holt tief Luft, sagt drei Sätze und dann einen vierten, den er zurücknimmt.", d: ["Drei Sätze und ein vierter", "Die Firma ist verschlüsselt, die ganze Cloud, ich saß davor und habe zugesehen. Dr. Wichtig hat drei Sätze gesagt. Den vierten hat er zurückgenommen, aber ich habe ihn gehört."] }
    },
    {
        id: "boss_ceo_stream_1",
        title: "Der geteilte Bildschirm",
        text: "Der Chef teilt seinen Bildschirm in einem Stream mit fünftausend Zuschauern. In diesem Moment holt ein privater Browser-Tab die Aufmerksamkeit zurück, den er sicher geglaubt hatte.",
        timer: 10,
        opts: [
            { 
                t: "Den Stream per Admin-Rechte abwürgen", 
                req: "admin_pw", 
                m: 10, l: 0, a: 5, b: -15, 
                r: "Zwei Klicks im Backend und der Stream zeigt 'Technical Difficulties'. Der CEO ist dir auf ewig dankbar.",
                d: ["Technical Difficulties", "Dr. Wichtig hat vor fünftausend Leuten seinen Bildschirm geteilt, mit einem Tab, den er vergessen hatte. Zwei Klicks, und es kam eine Störungsmeldung. Er hat mir später die Hand gegeben und dabei auf den Boden gesehen."] 
            },
            { 
                t: "Den Streaming-PC im Nebenraum hart ausschalten", 
                m: 5, l: -5, a: 15, b: 5, 
                r: "Du sprintest los und drückst drei Sekunden lang den Power-Button. Der Stream bricht ab. Knappe Kiste!",
                d: ["Drei Sekunden auf dem Knopf", "In der Übertragung vom Chef war ein privater Tab zu sehen. Ich bin in den Nebenraum gerannt und habe den Rechner ausgedrückt. Drei Sekunden muss man halten. Man hört in der Zeit, wie nebenan geatmet wird."] 
            },
            { 
                t: "Lachend zusehen", 
                rep: { "Dr. Wichtig": -20 },
                m: 15, l: -10, a: -15, b: 30, 
                r: "Ein historischer Moment für den Flurfunk. Der Chef wird dir das allerdings noch sehr lange nachtragen.",
                d: ["Ein Tab zu viel", "Den Chef dabei gesehen, wie er seinen privaten Browser-Tab mit fünftausend Zuschauern teilte. Ich hätte etwas tun können. Ich hatte Schluckauf vom Lachen, und er hat es durch die Glaswand gesehen."] 
            }
        ],
        fail: { rep: { "Dr. Wichtig": -40 }, m: 30, l: 0, a: 30, b: 40, r: "Jemand hat mitgeschnitten. Bis zum Abend läuft der Ausschnitt in einem Netzwerk, in dem der Chef sein Profil pflegt, und darunter diskutieren Leute, die ihn kennen.", d: ["Jemand hat mitgeschnitten", "Den privaten Tab von Dr. Wichtig haben fünftausend Leute gesehen, und einer hat aufgenommen. Seine Cousine hat den Ausschnitt kommentiert. Ich habe die Seite geschlossen und dann noch einmal geöffnet."] }
    },
    {
        id: "boss_water_leak_1",
        title: "Rostiges Wasser über Rack 3",
        text: "An der Decke des Serverraums ist ein Heizungsrohr aufgegangen. Rostiges Wasser läuft an der Wand herunter und sammelt sich genau über dem Core-Switch. Es tropft noch nicht, aber es wird gleich.",
        timer: 12,
        opts: [
            { 
                t: "Den großen Mülleimer aus dem Flur holen", 
                m: 15, l: -5, a: 15, b: 5, 
                r: "Du schiebst den Mülleimer direkt unter das Leck. Die Server bleiben trocken, aber du musst ihn alle 10 Minuten leeren.",
                d: ["Alle zehn Minuten", "Rostiges Wasser über dem Core-Switch. Ich habe den Mülleimer aus dem Flur daruntergestellt und ihn geleert, alle zehn Minuten, bis das Rohr zu war. Ich träume sicher davon. Er hat Rollen, eine quietscht."] 
            },
            { 
                t: "Egon rufen und warten", 
                rep: { "Egon": 5 },
                m: 45, l: 0, a: 15, b: 15, 
                r: "Bis Egon das Wasser abstellt, funkt es im Rack. Zwei Switches sterben den Wassertod.",
                d: ["Bis Egon kam", "Ein Heizungsrohr lief über dem Rack aus, und ich habe Egon gerufen und gewartet. Zwei Switches sind ertrunken. Er hat das Wasser abgestellt und die beiden angesehen und die Mütze abgenommen."] 
            },
            { 
                t: "Das Rohr mit Tape abdichten", 
                req: "tape", 
                m: 30, l: 10, a: 10, b: -5, 
                r: "Du kletterst auf eine wackelige Leiter und wickelst das Tape um das nasse Rohr. Klitschnass, aber es hält dicht.",
                d: ["Auf der wackeligen Leiter", "Im Serverraum an der Decke gehangen und ein nasses Rohr umwickelt. Das Wasser lief mir in den Ärmel und unten aus dem Hosenbein wieder heraus. Es hält dicht. Ich bin den Tag über getrocknet, von oben nach unten."] 
},
{ t: "Die Verbindungen auf den Ersatz-Switch umstecken", req: "cable",
  m: 20, l: -10, a: -5, b: -10,
  r: "Du ziehst Port für Port um, mit dem Ersatzkabel aus dem Rucksack, und lässt den nassen Switch allein zurück. Als das Wasser ihn erreicht, hängt nichts mehr daran. Egon findet ihn zwei Tage später und nickt anerkennend.",
  d: ["Port für Port", "Das Wasser kam auf den Core-Switch zu, und ich habe alles umgesteckt, ein Kabel nach dem anderen. Als es ihn erreichte, war er allein. Er hat noch kurz geleuchtet, für niemanden."] }
        ],
        fail: { m: 90, l: -10, a: 30, b: 40, r: "Das Wasser erreicht den Core-Switch. Es macht kein dramatisches Geräusch, nur ein kurzes Knistern, und danach ist das ganze Gebäude ohne Netz.", d: ["Ein kurzes Knistern", "Aus der Decke lief Wasser in den Core-Switch. Ich dachte, so etwas ist lauter. Es knisterte einmal, und dann hörte man im ganzen Haus Stühle rücken."] }
    },
    {
        id: "boss_rogue_ai_1",
        title: "Die Software kündigt allen",
        text: "Die neue Personalsoftware hat über Nacht alle Mitarbeiter bewertet und ist bei jedem Einzelnen zu 'ungenügend' gekommen. Sie versendet gerade die Schreiben. Zweihundertvierzig sind schon raus.",
        timer: 15,
        opts: [
            { 
                t: "Nur deine eigene Kündigung abfangen", 
                m: 20, l: 5, a: 15, b: 10, 
                r: "Du schützt nur dich selbst. Der Rest der Firma brennt. Egoistisch, aber clever.",
                d: ["Nur meine eigene", "Die Personalsoftware hat über Nacht allen gekündigt. Ich habe ein Schreiben abgefangen, meins. Beim Mittagessen haben sie mich gefragt, ob ich auch eins habe. Ich habe sehr lange gekaut."] 
            },
            { 
                t: "Das LAN-Kabel der KI physisch ziehen", 
                rem: "cable", 
                m: 10, l: 0, a: 5, b: -10, 
                r: "Du ziehst das Patchkabel, und der Versand bricht mitten im Wort ab. Zweihundertvierzig Schreiben sind draußen, einhundertsechzig nicht. Wer zu welcher Hälfte gehört, entscheidet sich am Montag.",
                d: ["Mitten im Wort", "Die neue Personalsoftware verschickte Kündigungen, und ich habe ihr das Kabel gezogen. Zweihundertvierzig sind draußen, hundertsechzig nicht. Der letzte Brief hört auf mit 'hiermit kün'."] 
            },
            { 
                t: "Einen Server-Neustart erzwingen", 
                m: 45, l: 5, a: 10, b: 5, 
                r: "Hunderte Mitarbeiter denken jetzt, sie seien arbeitslos, bevor du das System gestoppt hast. Pures Chaos.",
                d: ["Hunderte Kündigungen", "Die Software hat alle für ungenügend befunden und es ihnen geschrieben. Bis der Server neu gestartet war, hatten es Hunderte gelesen. Einer hat schon seinen Stuhl zum Auto getragen, er trug ihn dann wieder zurück."] 
            }
        ],
        fail: { rep: { "Dr. Wichtig": -20 }, m: 120, l: 0, a: 25, b: 30, r: "Vierhundert Kündigungsschreiben sind zugestellt, alle mit korrekter Anrede. Die Personalabteilung ist telefonisch nicht mehr erreichbar, und im Flur steht eine Schlange bis zum Aufzug.", d: ["Mit korrekter Anrede", "Vierhundert Kündigungen sind zugestellt, unterschrieben von einer Software. Die Schlange vor der Personalabteilung reicht bis zum Aufzug. Ich stehe auch darin. Es ist erstaunlich, wen man da kennenlernt."] }
    },
    {
        id: "boss_audit_surprise_1",
        title: "Drei Anzüge ohne Anmeldung",
        text: "Drei Männer im Anzug stehen unangemeldet zwischen den Racks. 'ISO 27001, Stichprobe. Wir bräuchten Ihre Dokumentation zur Netzwerksicherheit.' Einer von ihnen hat bereits ein Klemmbrett ausgeklappt.",
        timer: 10,
        opts: [
            { 
                t: "Das dicke Windows-95-Handbuch auf den Tisch knallen",
                req: "manual", 
                m: 15, l: 0, a: -5, b: -15, 
                r: "Sie sind so verwirrt von der schieren Größe des Dokuments, dass sie gar nicht reinlesen. Bestanden!",
                d: ["Achthundert Seiten", "Drei Herren im Anzug wollten unsere Dokumentation. Ich habe das Windows-95-Handbuch auf den Tisch fallen lassen, es hat gestaubt. Sie haben es zu dritt angesehen und nicht geöffnet. Bestanden."] 
            },
            { 
                t: "Feueralarm als Ablenkung auslösen", 
                m: 10, l: -5, a: 25, b: 15, 
                r: "Du schlägst den Feuermelder ein. Das Audit wird evakuiert. Hochgradig illegal, aber es kauft dir 2 Stunden Zeit.",
                d: ["Zwei Stunden gewonnen", "Das Audit stand im Serverraum, und ich habe den Feuermelder eingeschlagen. Zwei Stunden. Ich habe sie genutzt und eine Dokumentation angefangen, Seite eins ist sehr gut geworden."] 
            },
            { 
                t: "Die Wahrheit sagen: Es gibt keine Dokumentation", 
                m: 60, l: 15, a: 15, b: 25, 
                r: "Du fällst in allen Punkten durch. Die Geschäftsführung kriegt einen katastrophalen Mängelbericht.",
                d: ["Es gibt keine", "Den drei Prüfern gesagt, dass wir keine Dokumentation haben. Der mit dem Klemmbrett hat erst gelächelt und dann nicht mehr. Durchgefallen, in allen Punkten, dafür ohne Rückfragen."] 
            }
        ],
        fail: { rep: { "Dr. Wichtig": -15 }, m: 45, l: 10, a: 25, b: 45, r: "Du findest keinen Satz. Der Prüfer wartet höflich, notiert dann etwas und wertet das Schweigen als das, was es ist. Die Abmahnung trifft nicht dich allein, sondern das ganze Team.", d: ["Kein Satz", "Vor den drei Prüfern gestanden und nichts gesagt. Mir fiel der Name der Firewall nicht ein, danach fiel mir auch meiner nicht mehr ein. Das ganze Team hat jetzt eine Abmahnung, und Kevin hat gefragt, ob man die einrahmen darf."] }
    },
    {
        id: "boss_lockdown_1",
        title: "Das Schließsystem hat entschieden",
        text: "Ein Firmware-Update hat das elektronische Schließsystem übernommen und alle Türen im Haus verriegelt. Von innen wie von außen. Im Flur sammeln sich die ersten Leute, die nach Hause wollten.",
        timer: 12,
        opts: [
            { 
                t: "Türsteuerung mit dem Laptop hacken", 
                m: 30, l: 10, a: 5, b: 0, 
                r: "Du schließt dich direkt an den Controller an und überschreibst den Sperrcode. Die Türen surren auf.",
                d: ["Alle Türen auf einmal", "Ein Update hat das Haus verriegelt, von innen und von außen. Ich habe den Laptop an die Türsteuerung gehängt und den Code überschrieben. Es surrte in allen Stockwerken gleichzeitig, und jemand rief 'Freiheit'."] 
            },
            { 
                t: "Auf den Techniker warten", 
                m: 120, l: 30, a: 25, b: 5, 
                r: "Zwei Stunden Gefangenschaft. In der ersten wird im Flur noch gescherzt, in der zweiten fangen die Kollegen an, sich gegenseitig anzuknurren. Der Techniker kommt, steckt ein Kabel um und fragt, warum das niemand selbst gemacht hat.",
                d: ["Zwei Stunden mit allen", "Eingeschlossen im eigenen Haus, wegen eines Updates. In der zweiten Stunde wurde geknurrt. Der Techniker hat ein Kabel umgesteckt. Warum das niemand selbst gemacht habe, wollte er wissen, und alle sahen zu mir."]
            },
            { 
                t: "Egon holen - der hat für alles einen Schlüssel", 
                m: 15, l: 5, a: 0, b: -10, 
                rep: { "Egon": 5 },
                r: "Egon kommt mit einem Bund, das aussieht wie das Inventar einer Kathedrale, und schließt jede Tür einzeln auf. Analog besiegt Digital, und der Mann, den sonst niemand grüßt, ist für zehn Minuten der wichtigste Mensch im Haus.",
                d: ["Der Schlüsselbund", "Alle Türen waren elektronisch verriegelt, und ich habe Egon geholt. Er hat sie aufgeschlossen, einzeln, vom Keller bis unters Dach. Auf jedem Stock wurde er beklatscht. Er hat dabei gepfiffen."] 
            }
        ],
        fail: { m: 180, l: 20, a: 40, b: 15, r: "Irgendwer ruft die Feuerwehr. Die kommt mit drei Fahrzeugen und öffnet das Haupttor auf die einzige Art, die dann noch geht. Die Rechnung dafür sieht man Wochen später im Verteiler.", d: ["Durch das Haupttor", "Das Schließsystem hatte uns eingesperrt, und die Feuerwehr hat das Haupttor geöffnet. Es ist jetzt zwei Tore. Auf dem Parkplatz haben alle sehr tief eingeatmet und dann ihre Autoschlüssel gesucht, die lagen drinnen."] }
    },
    {
        id: "boss_ac_failure_1",
        title: "Achtundvierzig Grad",
        text: "Die Klimaanlage ist ausgefallen, und niemand weiß, seit wann. Das Thermostat zeigt achtundvierzig Grad. Es riecht nach heißem Staub und nach etwas anderem, das man nicht riechen möchte.",
        timer: 10,
        opts: [
            { 
                t: "Die Türen aufreißen und hoffen", 
                m: 60, l: 15, a: 15, b: 10, 
                r: "Die warme Büroluft strömt rein, und eine Stunde lang stehst du in der Tür und siehst dem Thermostat zu, wie es Grad für Grad herunterzählt. Einige Server stürzen ab, der Core überlebt gerade so.",
                d: ["Grad für Grad", "Achtundvierzig Grad im Serverraum. Ich habe die Türen aufgerissen und eine Stunde lang dem Thermostat zugesehen. Einige Server sind ausgestiegen. Bei einunddreißig habe ich mich zum ersten Mal hingesetzt."]
            },
            { 
                t: "Mit dem Feuerlöscher schockfrosten", 
                rem: "fire_ext", 
                m: 5, l: 0, a: 5, b: -10, 
                r: "Du jagst CO2 in die Ansaugstutzen. Die Temperatur stürzt ab. Teuer, aber lebensrettend.",
                d: ["Löscher in die Lüftung", "Die Klimaanlage war aus, und ich habe den Feuerlöscher in die Ansaugung gehalten. Es wurde schlagartig kalt. Ich hatte Reif an den Wimpern und oben herum noch Schweiß."] 
            },
            { 
                t: "Unwichtige Server sofort herunterfahren", 
                m: 20, l: 10, a: 10, b: 5, 
                r: "Du schaltest 50% der Hardware ab. Die Temperatur stabilisiert sich, aber viele Abteilungen sind offline.",
                d: ["Die Hälfte aus", "Bei achtundvierzig Grad die Hälfte der Server abgeschaltet, die unwichtige. Es riefen dann vierzehn Abteilungen an. Jede wollte wissen, wer das entschieden hat, und ob es eine Liste gibt."] 
            }
        ],
        fail: { m: 120, l: -10, a: 40, b: 60, r: "Die Notabschaltung greift und nimmt alles vom Netz, gleichzeitig und ohne Rückfrage. Die Firma ist für heute offline. Es dauert bis zum Abend, bis der Raum kühl genug zum Betreten ist.", d: ["Alles auf einmal aus", "Die Klimaanlage fiel aus, und ich stand noch in der Tür, da ging die Notabschaltung. Bis zum Abend war es zu heiß, um hineinzugehen. Ich habe auf dem Flur gesessen und durch das kleine Fenster gesehen."] }
    },
    {
        id: "boss_ddos_1",
        title: "Die Logs überschlagen sich",
        text: "Die Firewall-Logs laufen so schnell durch, dass man einzelne Zeilen nicht mehr lesen kann. Ein Angriff aus dem Ausland, verteilt über tausende Adressen. Im Haus geht seit zwei Minuten nichts mehr.",
        timer: 12,
        opts: [
            { 
                t: "Mit Stressball im Zen-Modus blocken", 
                req: "stressball", 
                m: 45, l: 10, a: -15, b: -15, 
                r: "Du blendest die Panik aus, knetest den Ball und schreibst in Rekordzeit IP-Filter. Perfekte Abwehr.",
                d: ["Filter und Stressball", "Tausende Adressen aus dem Ausland, und die Protokolle liefen durch wie ein Wasserfall. Links den Stressball, rechts die Filter. Nach zwanzig Minuten war es still. Der Ball hat jetzt eine Taille."] 
            },
            { 
                t: "Panisch alle externen Verbindungen kappen", 
                m: 15, l: 0, a: 5, b: 20, 
                r: "Du blockierst pauschal alles. Der Angriff verpufft, aber ihr seid komplett vom Internet getrennt. Der Chef brüllt.",
                d: ["Pauschal alles", "Bei dem Angriff heute alle Verbindungen nach draußen gekappt. Er ist verpufft, und wir waren allein. Dr. Wichtig hat gebrüllt, das ging ja noch ohne Netz."] 
            },
            { 
                t: "Tee trinken und aussitzen", 
                m: 60, l: 0, a: 10, b: 25, 
                r: "Sollen die Hacker doch machen. Du hast Feierabend im Kopf, während die Firma brennt.",
                d: ["Pfefferminztee", "Angriff auf die Firewall, und ich habe mir einen Tee gemacht. Er musste sechs Minuten ziehen. Danach war das Netz weg und der Tee gut."] 
            }
        ],
        fail: { rep: { "Dr. Wichtig": -15 }, m: 60, l: 0, a: 40, b: 30, r: "Der Core-Router steigt unter der Last aus. Das Neustarten dauert siebzehn Minuten, in denen niemand etwas tun kann außer zusehen. Die Kunden schreiben in dieser Zeit sehr viele Mails.", d: ["Siebzehn Minuten Neustart", "Der Core-Router hat unter dem Angriff aufgegeben. Siebzehn Minuten braucht er zum Hochfahren, und in der Zeit stand jemand hinter mir und hat gefragt, ob es schneller geht, wenn man klickt."] }
    },
    {
        id: "boss_excavator_1",
        title: "Egon und der Bagger",
        text: "Egon steht im Hof neben einem Minibagger und sieht auf etwas herab, das aus der Erde ragt. Es ist die Hauptglasfaser des Hauses, sauber durchtrennt. Er hebt langsam den Kopf und sucht deinen Blick.",
        timer: 15,
        opts: [
            { 
                t: "Feierabend für alle ausrufen!", 
                m: 10, l: -20, a: 15, b: 30, 
                r: "'Ohne Netz keine Arbeit!' Die Belegschaft jubelt, der CEO kriegt fast einen Herzinfarkt.",
                d: ["Feierabend für alle", "Egon hat mit dem Bagger die Glasfaser erwischt, und ich habe im Hof 'Feierabend' gerufen. Drei Stockwerke jubelten. Dr. Wichtig hat sich am Bagger festgehalten."] 
            },
            { 
                t: "Egon lauthals anschreien", 
                rep: { "Egon": -15 },
                m: 15, l: 0, a: -5, b: 10, 
                r: "Du schreist über den halben Hof. Egon lässt es über sich ergehen, ohne den Blick zu senken, und sagt danach nur: 'Fertig?' Das Netz ist immer noch weg, aber dir geht es besser, und das rechnet niemand gegen.",
                d: ["Fertig?", "Egon im Hof angeschrien, weil er die Glasfaser durchtrennt hatte. Er hat gewartet. 'Fertig?', fragte er dann. Ich war fertig, und er hat mir die Schaufel gegeben."] 
            },
            { 
                t: "LTE-Router mit Gäste-WLAN aktivieren", 
                rem: "wifi_note", 
                m: 30, l: 5, a: 5, b: -10, 
                r: "Du opferst deinen WLAN-Zettel für den Notfall-Router. Die Bandbreite ist Müll, aber der Chef ist online.",
                d: ["Mein WLAN-Zettel", "Die Glasfaser war durch, mit dem Bagger. Ich habe den Notfall-Router angeworfen und den Zettel mit dem Gästepasswort geopfert. Dr. Wichtig ist online. Er kann eine halbe Mail auf einmal lesen."],
				next: "path_boss_lte" 
            }
        ],
        fail: { m: 240, l: 20, a: 20, b: 30, r: "Ohne Netz kehrt das Haus in einen früheren Zustand zurück: Zettel auf den Fluren, Leute, die einander suchen, und erstaunlich viele Gespräche. Gearbeitet wird nichts.", d: ["Ohne Netz", "Seit Egon die Glasfaser getroffen hat, laufen die Leute durch das Haus und suchen einander. Zettel an den Türen. Ich habe heute mit drei Menschen gesprochen, von denen ich nur die Mailadresse kannte."] }
    },
    {
        id: "boss_db_corruption_1",
        title: "Der Jahresabschluss ist morgen",
        text: "Die zentrale Finanzdatenbank meldet beim Öffnen einen Prüfsummenfehler. Morgen ist Jahresabschluss. Frau Elster ist bereits unterwegs zu dir, das hört man am Gang.",
        timer: 12,
        opts: [
            { 
                t: "Schuld auf ein Windows-Update schieben", 
                m: 15, l: 5, a: 15, b: 15, 
                r: "Niemand kann das Gegenteil beweisen. Du kommst davon. Die Firma verliert Geld, und zwar messbar.",
                d: ["Es war ein Update", "Die Finanzdatenbank war kaputt, einen Tag vor dem Jahresabschluss. Ich habe es auf ein Windows-Update geschoben. Frau Elster hat genickt. Dann hat sie sich die Uhrzeit des Updates aufgeschrieben."] 
            },
            { 
                t: "Energy Drink exen und durcharbeiten", 
                rem: "energy", 
                m: 120, l: -10, a: 5, b: -20, 
                r: "Eine Dose und ein Wiederherstellungslauf, der dreimal abbricht, bevor er durchläuft. Dann stimmt die Prüfsumme. Frau Elster bekommt den Jahresabschluss pünktlich und erfährt nie, wie knapp es war.",
                d: ["Beim vierten Durchlauf", "Mit einer Dose und der Finanzdatenbank am Tisch gesessen, morgen ist Jahresabschluss. Dreimal brach die Wiederherstellung ab. Beim vierten Mal stimmte die Prüfsumme, und Frau Elster stand schon in der Tür."] 
            },
            { 
                t: "Altes Backup blind drüberbügeln", 
                m: 20, l: 0, a: 10, b: 10, 
                r: "Die fehlenden Tage muss Frau Elster eben per Hand neu eintippen. Sie wird dich dafür hassen.",
                d: ["Per Hand", "Ein altes Backup über die Finanzdatenbank gelegt. Es fehlen vier Tage, die tippt Frau Elster jetzt neu ein. Man hört es durch die Wand. Bei den großen Beträgen schlägt sie fester an."] 
            }
        ],
        fail: { rep: { "Frau Elster": -30, "Dr. Wichtig": -20 }, m: 60, l: 0, a: 30, b: 30, r: "Du zögerst zu lange, und die Datenbank gibt ganz auf. Morgen ist Jahresabschluss, und die Prüfer werden Fragen stellen, auf die es keine Antworten gibt, nur Erklärungen.", d: ["Morgen ist Jahresabschluss", "Die Finanzdatenbank gibt es nicht mehr, ich habe zu lange überlegt. Frau Elster hat ihre Lesebrille abgenommen und zusammengeklappt. Sie hat dann das Papierarchiv aufgeschlossen, für eine lange Nacht."] }
    },
    {
        id: "boss_crypto_police_1",
        title: "Zwei Beamte am Empfang",
        text: "Zwei Beamte stehen am Empfang und haben es nicht eilig. Eine Firmen-IP ist beim Krypto-Mining aufgefallen. Sie fragen, wo der Serverraum liegt, und sie fragen nur aus Höflichkeit.",
        timer: 10,
        opts: [
            { 
                t: "Azubi Kevin eiskalt ausliefern", 
                rep: { "Kevin": -30 },
                m: 30, l: 0, a: -10, b: 10, 
                r: "Kevin weint. Dein Karma ist pechschwarz, aber die IT-Infrastruktur bleibt stehen.",
                d: ["Kevin ausgeliefert", "Zwei Beamte fragten nach dem Krypto-Mining, und ich habe auf Kevin gezeigt. Er hat geweint. Die Server stehen noch. Seine Jacke auch, die hängt über dem Stuhl."] 
            },
            { 
                t: "Kooperieren und Türen öffnen", 
                m: 180, l: 30, a: 25, b: 25, 
                r: "Sie nehmen drei Racks mit, ordentlich verpackt, mit Nummern versehen. Danach steht die Firma still, und im Flur wird über nichts anderes geredet. Die Geräte kommen nach acht Monaten zurück.",
                d: ["Drei Racks mit Nummern", "Der Polizei den Serverraum aufgeschlossen, es ging um Krypto-Mining. Sie haben drei Racks mitgenommen, sauber verpackt. Auf dem Boden sieht man, wo sie standen, dort ist er noch grau."] 
            },
            { 
                t: "USB-Wipe-Skript am Mining-PC ausführen", 
                rem: "usb_stick", 
                m: 10, l: 0, a: 15, b: 5, 
                r: "Elf Sekunden, dann ist der Rechner sauber. Die Beamten sehen sich um, notieren zwei Seriennummern und ziehen wieder ab. Kevin steht daneben und begreift erst am Abend, was gerade passiert ist.",
                d: ["Elf Sekunden", "Am Empfang standen zwei Beamte wegen des Minings. Ich habe Kevins Rechner gelöscht, elf Sekunden, da hörte man sie schon auf der Treppe. Sie haben zwei Seriennummern notiert. Kevin hat ihnen einen Kaffee angeboten, mit fester Stimme."],
				next: "path_boss_wipe" 
            }
        ],
        fail: { m: 240, l: 0, a: 40, b: 50, r: "Die Beamten gehen an dir vorbei, ziehen die Kabel selbst und nehmen mit, was sie für relevant halten. Sie sind gründlich, höflich und in vierzig Minuten fertig.", d: ["Höflich und gründlich", "Zwei Beamte haben unsere Kabel selbst gezogen, wegen des Krypto-Minings. Vierzig Minuten. Sie wickelten jedes einzeln auf, ordentlicher als ich. Einer hat gefragt, wofür der Kasten ganz links war."] }
    },
    {
        id: "boss_phishing_ceo_1",
        title: "Paket verfolgen",
        text: "Der Chef hat auf 'Paket verfolgen' geklickt. Ein Skript arbeitet sich seitdem durch das Intranet-Laufwerk und löscht, was es findet. Man kann im Explorer zusehen, wie die Ordner verschwinden.",
        timer: 8,
        opts: [
            { 
                t: "Den CEO anrufen und ihn anschreien", 
                rep: { "Dr. Wichtig": -20 },
                m: 10, l: -10, a: 15, b: 5, 
                r: "'STECKER ZIEHEN, SIE IDIOT!', brüllst du. Er macht es tatsächlich. Die Daten bleiben erhalten, dein Job wackelt.",
                d: ["Stecker ziehen, Sie Idiot", "Dr. Wichtig hatte auf 'Paket verfolgen' geklickt, und im Laufwerk verschwanden die Ordner. Ich habe ihn angerufen und angebrüllt. Er hat gehorcht, sofort. Seitdem ist es sehr still auf der Leitung."]
            },
            { 
                t: "Schreiend im Kreis rennen", 
                m: 45, l: 20, a: 25, b: 20, 
                r: "Du siehst zu, wie sich das Skript durch zehn Jahre arbeitet. Die Ordnernamen werden älter, je weiter es kommt, und beim letzten steht eine Jahreszahl, die vor deiner Zeit liegt. Dann ist der Bildschirm leer.",
                d: ["Im Kreis gerannt", "Ein Skript hat sich durch das Laufwerk gefressen, zehn Jahre, und ich bin gerannt, im Kreis, am Platz. Der letzte Ordner hieß nach einem Jahr, da war ich noch in der Schule. Das Paket ist übrigens nicht gekommen."] 
            },
            { 
                t: "Mit Schraubendreher den Switch killen", 
                req: "screw", 
                m: 10, l: 0, a: -5, b: 10, 
                r: "Du reißt das Netzteil aus dem Switch. Alles offline, aber die Daten sind sicher!",
                d: ["Netzteil aus dem Switch", "Wegen eines Klicks vom Chef löschte sich das Laufwerk. Ich habe dem Switch das Netzteil herausgerissen, mit Schraubendreher. Alles stand. Ich hielt es noch in der Hand, als er anrief und fragte, wo sein Paket bleibt."] 
            }
        ],
        fail: { rep: { "Dr. Wichtig": -10 }, m: 60, l: 0, a: 30, b: 40, r: "Das Laufwerk ist leer, und die Sicherungen tragen dasselbe Skript in sich. Ihr fangt bei null an, mit einem Ordner, den jemand privat auf einem Stick hatte.", d: ["Ein Ordner auf einem Stick", "Dr. Wichtig wollte ein Paket verfolgen, und jetzt ist das Laufwerk leer und die Sicherung auch. Wir fangen von vorn an, mit einem Ordner, den Holger privat auf einem Stick hatte. Er heißt 'Grillfest'."] }
    },
    {
        id: "boss_coffee_shortage_1",
        title: "Kein Kaffee im Haus",
        text: "Der Lieferant streikt, und im ganzen Haus gibt es keine Bohne mehr. Die ersten stehen schon vor dem leeren Automaten und drücken trotzdem. In einer Stunde ist hier niemand mehr ansprechbar.",
        timer: 15,
        opts: [
            { 
                t: "Im Serverraum verbarrikadieren", 
                m: 60, l: 10, a: 15, b: 5, 
                r: "Du sicherst die Tür und wartest, bis der Entzug bei den Kollegen nachlässt. Eine Stunde lang hörst du durch die Tür zu, wie das Haus erst leiser und dann lauter wird. Als du rauskommst, drückt niemand mehr auf den Automaten. Sie sitzen nur noch daneben.",
                d: ["Hinter der Tür", "Kein Kaffee im ganzen Haus, der Lieferant streikt. Ich habe mich im Serverraum eingeschlossen und eine Stunde gewartet. Es wurde erst leise und dann laut. Als ich herauskam, saßen sie neben dem Automaten auf dem Boden."]
            },
            { 
                t: "Einen Donut zur Beruhigung essen", 
                rem: "donut", 
                m: 5, l: -5, a: -5, b: 0, 
                r: "Du holst dir etwas Süßes aus dem Automaten und siehst dem Haus beim Entkoffeinieren zu. Eine Weile hält die Stimmung, danach wird im ganzen Stockwerk nur noch geflüstert oder gebrüllt.",
                d: ["Flüstern oder Brüllen", "Ohne Kaffee gibt es nur zwei Lautstärken, das weiß ich jetzt. Ich habe einen Donut gegessen und zugehört. Jemand hat am Automaten gedrückt, wieder und wieder, sehr zärtlich."] 
            },
            { 
                t: "Notfall-Ration (Löslich) im Flur aufbrühen", 
                m: 30, l: 10, a: 15, b: -5, 
                r: "Es schmeckt wie Asche, aber die Meute wird ruhig gestellt. Du opferst dich für das Team.",
                d: ["Löslicher im Flur", "Der Kaffee war aus, und ich habe im Flur die Notration aufgebrüht. Sie schmeckt nach Asche. Sie standen Schlange mit beiden Händen um die Tasse, und einer hat sich zweimal bedankt."] 
            }
        ],
        fail: { m: 180, l: 30, a: 45, b: 15, r: "Am Nachmittag redet niemand mehr. Zwei Leute gehen früher, drei tun so, als arbeiteten sie, und du sitzt vor einem Bildschirm und liest denselben Satz viermal.", d: ["Viermal derselbe Satz", "Es gab heute keinen Kaffee. Am Nachmittag sprach keiner mehr. Ich habe einen Satz gelesen, viermal, und ich weiß bis jetzt nicht, wie er ausgeht."] }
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
		title: "Das Zertifikat ist abgelaufen",
		timer: 12,
		text: "Der Kundenshop meldet seit einer Minute eine Sicherheitswarnung, ganzseitig, rot. Das Zertifikat ist heute Nacht abgelaufen. Im Kalender stand eine Erinnerung dafür, vor elf Monaten eingetragen, von jemandem, der nicht mehr hier arbeitet.",
		opts: [
			{ t: "Ersatzzertifikat aus dem Handbuch einspielen", req: "manual",
			  m: 10, l: -5, a: -5, b: -10,
			  r: "Auf Seite 61 steht der Notfallschlüssel, handschriftlich ergänzt. Vier Minuten später ist der Shop wieder grün. Das Handbuch ist jetzt zum zweiten Mal wertvoller als jedes Wartungsprojekt.",
			  d: ["Seite 61", "Der Shop zeigte allen Kunden eine rote Warnung, das Zertifikat war abgelaufen. Der Ersatzschlüssel stand im Handbuch auf Seite 61, mit Bleistift. Vier Minuten. Ich habe das Buch danach abgestaubt."] },
			{ t: "Mit dem Admin-Zugang ein Notzertifikat ausstellen", req: "admin_pw",
			  m: 15, l: -5, a: 5, b: -5,
			  r: "Du stellst ein Zertifikat auf dreißig Tage aus. Es ist nicht schön, aber es ist gültig, und die Warnung verschwindet. In dreißig Tagen wird dasselbe Problem wieder auftauchen, und dann bist du es, der die Erinnerung einträgt.",
			  d: ["Dreißig Tage", "Dem Shop ein Notzertifikat ausgestellt, gültig dreißig Tage. Ich habe mir eine Erinnerung eingetragen. Unter der letzten stand ein Name, der hier nicht mehr arbeitet, und jetzt steht meiner darunter."] },
			{ t: "Den Shop offline nehmen, bis es geklärt ist", m: 20, l: 0, a: 15, b: 20,
			  r: "Du nimmst den Shop vom Netz. Kein Kunde sieht mehr eine Warnung, weil kein Kunde mehr etwas sieht. Der Vertrieb merkt es nach acht Minuten, und Markus ruft dreimal an, bevor du abnehmen kannst.",
			  d: ["Acht Minuten bis Markus", "Den Shop vom Netz genommen, wegen des abgelaufenen Zertifikats. Der Vertrieb hat es nach acht Minuten gemerkt. Markus hat dreimal angerufen, das dritte Mal stand er dabei schon neben mir."] },
			{ t: "Die Warnung wegklicken lassen und Anleitung verschicken", m: 10, l: 5, a: 20, b: 10,
			  r: "Du schreibst eine Rundmail, wie man die Warnung wegklickt. Damit hast du eintausendzweihundert Kunden beigebracht, Sicherheitswarnungen zu ignorieren. Der Shop läuft wieder, und dieser Sieg schmeckt schlechter als jeder Ausfall.",
			  d: ["Bitte einfach wegklicken", "Eintausendzweihundert Kunden erklärt, wie man eine Sicherheitswarnung wegklickt. Mit Bildern. Der Shop läuft. Elf haben sich bedankt, und einer fragte, ob das bei seiner Bank auch geht."] }
		],
		fail: {
			m: 25, l: 0, a: 40, b: 45,
			r: "Die Warnung steht drei Stunden. In dieser Zeit brechen zweihundert Bestellvorgänge ab, und zwei Kunden schreiben freundliche Mails, dass sie das ihrer IT gemeldet hätten. Der Vertrieb rechnet den Umsatz aus, bevor der Shop wieder läuft.",
			d: ["Drei Stunden rot", "Der Shop hat drei Stunden lang gewarnt, vor uns. Zweihundert Bestellungen brachen ab. Zwei Kunden schrieben sehr freundlich, sie hätten uns ihrer IT gemeldet."]
		}
	},
	{
		id: "boss_broadcast_storm",
		title: "Beide Enden im selben Switch",
		timer: 10,
		text: "Alle Anzeigen im Rack blinken gleichzeitig, im selben Takt, und das Netz steht. Im Besprechungsraum hat jemand ein Netzwerkkabel gefunden und beide Enden in die Dose gesteckt. Ordentlich, mit Klick, in beide.",
		opts: [
			{ t: "Den Port über den Admin-Zugang abschalten", req: "admin_pw",
			  m: 5, l: -5, a: -10, b: -5,
			  r: "Ein Befehl, ein Port, Ruhe. Die Anzeigen beruhigen sich innerhalb von Sekunden, und im Besprechungsraum merkt niemand, dass gerade etwas passiert ist. Das ist der Beruf: Man sieht es nur, wenn es fehlt.",
			  d: ["Ein Port", "Das ganze Netz stand, und im Rack blinkte alles im selben Takt. Jemand hatte beide Enden eines Kabels in dieselbe Dose gesteckt. Ich habe einen Port abgeschaltet. Im Besprechungsraum haben sie nicht einmal aufgesehen."] },
			{ t: "In den Besprechungsraum laufen und das Kabel ziehen", m: 15, l: -10, a: 5, b: 0,
			  r: "Du läufst zwei Stockwerke und ziehst das Kabel. Im Raum sitzen acht Leute in einer Präsentation und sehen dich an. Einer sagt: 'Wir dachten, das gehört so.' Du sagst nichts und gehst zurück.",
			  d: ["Wir dachten, das gehört so", "Zwei Stockwerke gerannt, wegen eines Kabels mit beiden Enden in einer Dose. Acht Leute sahen mich an. 'Wir dachten, das gehört so', sagte einer. Ich habe es mitgenommen."] },
			{ t: "Den ganzen Switch neu starten", m: 10, l: 0, a: 20, b: 15,
			  r: "Der Neustart bringt Ruhe und nimmt dabei die halbe Etage mit. Vier Leute verlieren ungespeicherte Arbeit, einer davon Frau Elster. Die Schleife ist weg, das Kabel steckt noch.",
			  d: ["Vier ungespeicherte Dateien", "Das Netz stand, also habe ich den Switch neu gestartet. Vier Leute haben Arbeit verloren, eine davon ist Frau Elster. Das Kabel, an dem es lag, steckt noch im Besprechungsraum, auf beiden Seiten."] }
		],
		fail: {
			m: 20, l: 0, a: 50, b: 40,
			r: "Der Sturm frisst das Netz von innen auf. Nach einer Viertelstunde geben die ersten Geräte auf, danach die Telefonanlage. Wer den Fehler gemacht hat, weiß am Ende niemand mehr, und gesucht wird ohnehin an anderer Stelle.",
			d: ["Der Sturm im Netz", "Ein Kabel, zweimal in dieselbe Dose gesteckt, hat das Netz gefressen, nach einer Viertelstunde auch die Telefone. Es wurde sehr angenehm ruhig. Dann kamen sie zu Fuß."]
		}
	},
	{
		id: "boss_recall",
		title: "Der Rückruf betrifft euch",
		timer: 15,
		text: "Eine Warnmeldung des Herstellers: Bei einer Netzteilserie kann es zur Überhitzung kommen, sofortige Außerbetriebnahme empfohlen. Du gleichst die Seriennummern ab. Betroffen sind vier Geräte, und alle vier laufen bei euch, in Betrieb, seit zwei Jahren.",
		opts: [
			{ t: "Die vier Geräte kontrolliert herunterfahren", m: 30, l: -10, a: 10, b: -10,
			  r: "Du fährst sie einzeln herunter, mit Ankündigung und in der Reihenfolge, die am wenigsten wehtut. Es kostet den halben Nachmittag und niemanden einen Ausfall. Die Ersatzteile kommen in zwei Wochen.",
			  d: ["Einzeln und mit Ankündigung", "Der Hersteller warnt vor vier Netzteilen, und alle vier waren unsere. Ich habe sie heruntergefahren, eins nach dem anderen, jeweils mit Mail vorher. Niemand hat etwas gemerkt. Jemand hat geantwortet, ich solle weniger Mails schreiben."] },
			{ t: "Mit dem Schraubendreher die Netzteile prüfen", req: "screw",
			  m: 20, l: -10, a: 0, b: -5,
			  r: "Du öffnest alle vier. Bei dreien ist alles unauffällig, beim vierten wölbt sich ein Kondensator sichtbar nach oben. Das Gerät geht sofort vom Netz, die anderen laufen weiter. Ein Schraubendreher hat hier gerade zwei Wochen gewonnen.",
			  d: ["Das vierte Netzteil", "Vier Netzteile aufgeschraubt, wegen einer Warnung vom Hersteller. Drei waren in Ordnung. Im vierten stand ein Kondensator wie ein kleiner Hut. Ich habe ihn auf dem Tisch liegen, mit Abstand."] },
			{ t: "Die Meldung an den Chef weitergeben und abwarten", m: 5, l: 10, a: 15, b: 20,
			  r: "Der Chef liest die Meldung, fragt, ob das dringend sei, und du sagst, es sei eine Empfehlung. Damit ist es entschieden. Vier Geräte laufen weiter, und ab jetzt weißt du, dass sie laufen.",
			  d: ["Eine Empfehlung", "Der Hersteller empfiehlt, vier unserer Geräte abzuschalten. Ob das dringend sei, fragte Dr. Wichtig. Es sei eine Empfehlung, sagte ich. Sie laufen, und ich gehe jetzt öfter an ihnen vorbei und rieche."] }
		],
		fail: {
			m: 25, l: 0, a: 45, b: 50,
			r: "Zwei Tage später riecht es im Serverraum, und diesmal ist es kein Kondensator, sondern zwei. Der Hersteller weist auf die Warnmeldung hin, und die Versicherung tut es auch. In der Akte steht das Datum, an dem sie euch erreicht hat.",
			d: ["Zwei Kondensatoren", "Im Serverraum hat es gerochen, nach den Netzteilen, vor denen uns der Hersteller gewarnt hatte. Die Versicherung hat nach dem Datum der Warnung gefragt. Es steht oben rechts auf dem Blatt, gut lesbar."]
		}
	},
	{
		id: "boss_generator_test",
		char: "Egon",
		title: "Der Jahrestest des Notstroms",
		timer: 12,
		text: "Egon hat den Jahrestest des Notstromaggregats gestartet, wie jedes Jahr, mit Klemmbrett. Das Aggregat springt an. Was nicht passiert: die Umschaltung zurück auf Netzstrom. Der Diesel reicht laut Aufkleber für zweiundvierzig Minuten.",
		opts: [
			{ t: "Die Umschaltung am Verteiler von Hand nachziehen", req: "screw",
			  m: 15, l: -10, a: 0, b: -10,
			  r: "Zwei Schrauben, ein Hebel, ein Klacken. Die Anlage nimmt wieder Netzstrom, das Aggregat läuft aus. Egon sieht dir dabei zu, sagt nichts und schreibt auf sein Klemmbrett: bestanden.",
			  d: ["Bestanden", "Beim Test des Notstroms ging es nicht zurück auf Netzstrom. Zwei Schrauben, ein Hebel, ein Klacken. Egon hat zugesehen und auf sein Klemmbrett geschrieben. Ich durfte unterschreiben, neben ihm."] },
			{ t: "Egon den Notaus drücken lassen", m: 10, l: 5, a: 10, b: 5,
			  r: "Egon drückt den Notaus, und das Haus ist für elf Sekunden vollständig dunkel. Danach kommt alles wieder, außer drei Rechnern in der Buchhaltung, die diesen Tag nie ganz verzeihen.",
			  d: ["Elf Sekunden dunkel", "Egon hat beim Generatortest den Notaus gedrückt, ich hatte genickt. Elf Sekunden kein Licht, im ganzen Haus. Dann kam alles wieder, nur drei Rechner in der Buchhaltung nicht. Von dort hörte man meinen Namen."] },
			{ t: "Die zweiundvierzig Minuten abwarten und dokumentieren", m: 45, l: -5, a: 5, b: -5,
			  r: "Du sitzt zweiundvierzig Minuten daneben und schreibst mit, wann was passiert. Das Aggregat läuft leer, die Anlage schaltet von selbst zurück, und du hast das erste vollständige Testprotokoll, das dieses Haus je gesehen hat.",
			  d: ["Zweiundvierzig Minuten", "Neben Egons Generator gesessen und mitgeschrieben, bis der Diesel alle war. Zweiundvierzig Minuten, wie auf dem Aufkleber. Es ist das erste vollständige Protokoll. Egon hat es laminiert."] }
		],
		fail: {
			m: 30, l: 0, a: 45, b: 40,
			r: "Der Diesel geht nach zweiundvierzig Minuten zur Neige, und die Umschaltung greift immer noch nicht. Was danach passiert, passiert allen Geräten gleichzeitig und ohne Vorwarnung. Egon steht daneben und sagt: 'Deshalb testet man das.'",
			d: ["Deshalb testet man das", "Der Notstrom lief beim Test, bis der Diesel alle war, und dann lief nichts mehr, im ganzen Haus. 'Deshalb testet man das', sagte Egon in der Dunkelheit. Ich hörte, wie er es aufschrieb."]
		}
	},

	{
		id: "boss_frost",
		title: "Zu gut gekühlt",
		timer: 12,
		text: "Die Klimaanlage hat sich nach der Reparatur etwas gemerkt, das sie nicht merken sollte. Der Serverraum steht bei zwei Grad, an den Kaltgängen bildet sich Reif, und auf dem Boden liegt Kondenswasser in einer Spur, die zum Rack führt.",
		opts: [
			{ t: "Das Bedienfeld aufschrauben und die Steuerung zurücksetzen", req: "screw",
			  m: 10, l: -5, a: -5, b: -10,
			  r: "Vier Schrauben, ein Menü, achtzehn Grad, wie es sein soll. Innerhalb einer Stunde ist der Reif weg. Nur die Wasserspur bleibt und wird morgen früh jemandem auffallen, der nicht weiß, wovon sie kommt.",
			  d: ["Vier Schrauben, ein Menü", "Zwei Grad im Serverraum, und an den Racks war Reif. Ich habe die Steuerung aufgeschraubt und auf achtzehn gestellt. In den Reif hatte vorher jemand ein Gesicht gemalt, das ist zuletzt getaut."] },
			{ t: "Das Kondenswasser mit Panzertape umleiten", req: "tape",
			  m: 15, l: -10, a: 5, b: 0,
			  r: "Du klebst eine Rinne aus Panzertape, die das Wasser am Rack vorbei in einen Eimer führt. Es sieht aus wie eine Notlösung, weil es eine ist, und es hält vier Wochen länger als geplant.",
			  d: ["Eine Rinne aus Tape", "Im Serverraum hat es getaut, und das Wasser lief auf das Rack zu. Ich habe ihm eine Rinne geklebt, aus Panzertape, bis in den Eimer. Mit Gefälle. Kevin hat ein Papierschiff hineingesetzt."] },
			{ t: "Die Anlage komplett abschalten", m: 5, l: 0, a: 15, b: 20,
			  r: "Aus ist aus. Der Reif taut, das Wasser läuft, und ab dem Mittag steigt die Temperatur in die Richtung, die dir zwei Jahre lang Sorgen gemacht hat. Du hast ein Problem gegen das andere getauscht.",
			  d: ["Aus ist aus", "Die Klimaanlage hatte den Serverraum auf zwei Grad gebracht, und ich habe sie abgeschaltet. Der Reif war mittags weg. Am Nachmittag habe ich die Jacke ausgezogen und dann den Pulli."] },
			{ t: "Egon holen und die Anlage von Hand drosseln", m: 25, l: -5, a: 0, b: 5,
			  rep: { "Egon": 5 },
			  r: "Egon kommt mit einem Schlüssel, den es laut Plan nicht gibt, und dreht ein Ventil um eine Vierteldrehung zurück. 'Die überlegt sich das', sagt er. Nach zwanzig Minuten steht der Raum bei siebzehn Grad.",
			  d: ["Eine Vierteldrehung", "Der Serverraum war zu kalt, zwei Grad, und Egon kam mit einem Schlüssel, den es laut Plan nicht gibt. Eine Vierteldrehung. 'Die überlegt sich das', sagte er, und wir haben gewartet, bis sie es sich überlegt hatte."] }
		],
		fail: {
			m: 25, l: 0, a: 40, b: 45,
			r: "Das Kondenswasser findet den Weg ins Rack, wie Wasser das immer tut. Zwei Netzteile geben nacheinander auf, das dritte hält bis zum Abend. Danach ist der Raum warm, sehr warm, und die Klimaanlage steht endgültig.",
			d: ["Erst kalt, dann warm", "Der Serverraum war vereist, dann lief das Tauwasser ins Rack. Zwei Netzteile gingen nacheinander, das dritte hielt bis zum Abend. Jetzt sind es dort neunundzwanzig Grad, und mein Schal hängt noch an der Tür."]
		}
	},
	{
		id: "boss_delivery_block",
		title: "Die Lieferung im Fluchtweg",
		timer: 15,
		text: "Vor dem Serverraum stapeln sich zweiundzwanzig Kartons einer Lieferung, die niemand bestellt zu haben scheint. Sie stehen im Fluchtweg, in voller Breite. Im Haus ist heute die Begehung der Berufsgenossenschaft, und sie hat im Erdgeschoss angefangen.",
		opts: [
			{ t: "Mit dem Sackkarren-Trick der Kabelbinder stapeln", req: "zip_ties",
			  m: 20, l: -10, a: 0, b: -10,
			  r: "Du bindest die Kartons zu vier stabilen Türmen an der Wand, außerhalb des Laufwegs, beschriftet. Als die Begehung kommt, sieht sie eine Lieferung, die auf Abholung wartet, und schreibt nichts auf.",
			  d: ["Vier Türme", "Zweiundzwanzig Kartons im Fluchtweg, und die Berufsgenossenschaft war im Haus. Ich habe sie mit Kabelbindern zu vier Türmen gebunden und beschriftet. Die Prüferin hat einen angetippt. Er hat sich nicht bewegt."] },
			{ t: "Alles in den Serverraum schieben", m: 15, l: -5, a: 10, b: 0,
			  r: "Der Fluchtweg ist frei, der Serverraum nicht mehr begehbar. Die Begehung sieht den Flur und ist zufrieden. Vier Wochen später stehst du immer noch zwischen Kartons, wenn du an Rack 4 musst.",
			  d: ["Kartons im Serverraum", "Wegen der Begehung zweiundzwanzig Kartons in den Serverraum geschoben. Der Flur war frei. An Rack vier komme ich nur noch seitlich, mit ausgeatmeter Luft."] },
			{ t: "Die Begehung an der Etage vorbeilotsen", m: 25, l: 0, a: 15, b: 15,
			  r: "Du führst die Gruppe über das Treppenhaus im Ostflügel und redest dabei viel. Es funktioniert. Auf dem Rückweg fragt eine der Prüferinnen beiläufig, was denn auf der Etage sei, die ihr ausgelassen habt.",
			  d: ["Über den Ostflügel", "Die Berufsgenossenschaft durch das Treppenhaus im Ostflügel geführt, an den Kartons vorbei, und geredet, auch über die Geländer. Eine der Prüferinnen fragte zum Schluss, was denn auf der Etage dazwischen sei. Büros, sagte ich."] },
			{ t: "Den Absender ausfindig machen und abholen lassen", m: 30, l: -10, a: 5, b: -5,
			  r: "Zwei Anrufe, ein Lieferschein, eine Abteilung, die von nichts weiß. Die Kartons gehören dem Marketing und werden binnen einer Stunde abgeholt. Chantal sagt, sie habe sie 'zwischengelagert', und meint das ohne jede Ironie.",
			  d: ["Zwischengelagert", "Zweiundzwanzig Kartons standen im Fluchtweg und gehörten niemandem. Zwei Anrufe, dann gehörten sie dem Marketing. Chantal hatte sie 'zwischengelagert'. In einem waren neunhundert Kugelschreiber mit dem alten Logo."] }
		],
		fail: {
			m: 20, l: 0, a: 40, b: 50,
			r: "Die Begehung findet die Kartons vor der Brandschutztür und misst nach: neunzig Zentimeter Restbreite bei vorgeschriebenen einhundertzwanzig. Es gibt eine Frist, ein Protokoll und einen Termin zur Nachkontrolle. Alle drei landen bei dir.",
			d: ["Neunzig Zentimeter", "Die Begehung hat unseren Fluchtweg gemessen, mit einem Zollstock, zwischen den Kartons hindurch. Neunzig. Es müssen hundertzwanzig sein. Eine Frist habe ich, ein Protokoll und einen Termin, und die Kartons gehören immer noch keinem."]
		}
	},

	{
		id: "boss_selbstlernend",
		title: "Das Update kommt zurück",
		timer: 12,
		text: "Du hast das fehlerhafte Update heute Morgen zurückgerollt, sauber und dokumentiert. Jetzt meldet die Verwaltungssoftware, dass sie es erneut verteilt. Auf vierzig Rechnern läuft die Installation bereits, und die Liste wird länger, während du hinsiehst.",
		opts: [
			{ t: "Im Handbuch nachsehen, wie man den Verteildienst stoppt", req: "manual",
			  m: 10, l: -5, a: 0, b: -10,
			  next: "path_boss_update_gestoppt",
			  r: "Auf Seite 88 steht der Dienstname, handschriftlich korrigiert. Du stoppst ihn mitten im Lauf. Vierzig Rechner haben das Update, zweihundert nicht. Warum er es überhaupt erneut verteilt hat, steht in keinem Protokoll — und genau das lässt dir keine Ruhe.",
			  d: ["Seite 88", "Das Update, das ich zurückgerollt hatte, hat sich selbst wieder verteilt. Auf Seite 88 stand der Name des Dienstes, ich habe ihn gestoppt. Vierzig Rechner haben es. Wer es angestoßen hat, steht nirgends, ich habe zweimal gesucht."] },
			{ t: "Das Netzwerkkabel des Verteilservers ziehen", m: 5, l: -5, a: 10, b: 5,
			  next: "path_boss_update_gestoppt",
			  r: "Du ziehst das Kabel, und die Verteilung endet mitten in einer Übertragung. Drei Rechner bleiben in einem Zustand stehen, den es im Handbuch nicht gibt. Aber der Rest ist sicher, und das war die Frage.",
			  d: ["Mitten in der Übertragung", "Ein zurückgerolltes Update kam von allein wieder. Ich habe dem Verteilserver das Kabel gezogen. Drei Rechner stehen seither in einem Zustand, den das Handbuch nicht kennt. Einer zeigt nur eine Uhr, sie geht richtig."] },
			{ t: "Es durchlaufen lassen und danach erneut zurückrollen", m: 40, l: -10, a: 20, b: 10,
			  r: "Du lässt es laufen und rollst hinterher alles zurück, zweihundertvierzig Rechner, im Stapelbetrieb. Der Zustand ist danach derselbe wie heute Morgen, nur bist du um Jahre älter.",
			  d: ["Zweihundertvierzig Rechner", "Das kaputte Update hat sich noch einmal verteilt, und ich habe es durchlaufen lassen und dann alles zurückgerollt, zweihundertvierzigmal. Es ist jetzt wieder wie heute früh. Nur draußen ist es dunkel."] }
		],
		fail: {
			m: 30, l: 0, a: 45, b: 45,
			r: "Das Update erreicht alle zweihundertvierzig Rechner. Am nächsten Morgen kann sich niemand anmelden, weil der Fehler genau dort sitzt. Der Chef fragt, warum es zurückgerollt wurde, wenn es doch wiederkam.",
			d: ["Es kam wieder", "Das Update, das ich zurückgerollt hatte, ist auf allen Rechnern, von selbst. Dr. Wichtig fragte, warum ich es zurückgerollt habe, wenn es doch wiederkommt. Ich habe eine Weile über die Frage nachgedacht."]
		}
	},
	{
		id: "boss_falsche_nummer",
		title: "Die Nummer war richtig",
		timer: 10,
		text: "Am Telefon ist eine Frau, die deine Durchwahl hat und deinen Namen kennt. Sie sagt, sie rufe aus der Zentrale an, es gebe einen Vorfall, und sie brauche jetzt sofort einen Fernzugriff. Alles stimmt: der Ton, die Begriffe, die Nummer im Display. Nur die Zentrale gibt es nicht.",
		opts: [
			{ t: "Die Nummer in der Geheimliste nachschlagen", req: "secret_list",
			  m: 10, l: -5, a: -5, b: -10,
			  next: "path_boss_anruf_geprueft",
			  r: "Auf der Liste steht diese Durchwahl nicht, dafür eine sehr ähnliche, die sich in einer Ziffer unterscheidet. Du legst höflich auf. Am Nachmittag ruft dieselbe Frau noch zweimal an, bei anderen Leuten im Haus.",
			  d: ["Eine Ziffer daneben", "Eine Frau aus der Zentrale brauchte sofort Fernzugriff. Ich habe die Nummer in der Liste gesucht, sie stimmte bis auf eine Ziffer. Ich habe aufgelegt. Später hörte ich das Telefon im Nebenzimmer klingeln, und dann noch eins."] },
			{ t: "Nach etwas fragen, das nur ein Kollege wissen kann", m: 10, l: 0, a: 5, b: -5,
			  next: "path_boss_anruf_geprueft",
			  r: "Du fragst, wer im dritten Stock den Kaffee bestellt. Zwei Sekunden Stille, dann eine Antwort, die plausibel klingt und falsch ist. Du sagst, du rufst zurück, und die Verbindung endet, bevor du zu Ende gesprochen hast.",
			  d: ["Wer bestellt im dritten Stock den Kaffee?", "Eine Anruferin kannte meinen Namen und wollte Fernzugriff. Ich habe nach dem Kaffee im dritten Stock gefragt. Zwei Sekunden Stille. 'Frau Schneider', sagte sie. Es gibt keine Frau Schneider, und dann gab es auch die Leitung nicht mehr."] },
			{ t: "Den Zugriff geben, sie klingt echt", m: 5, l: 5, a: 25, b: 30,
			  r: "Du gibst den Zugriff. Sie bedankt sich, arbeitet elf Minuten lang und verabschiedet sich freundlich. Was in diesen elf Minuten passiert ist, findest du in den Protokollen, aber erst, wenn jemand dich darauf hinweist.",
			  d: ["Elf Minuten Fernzugriff", "Einer sehr freundlichen Dame aus der Zentrale den Zugriff gegeben. Elf Minuten hat sie gearbeitet. Der Mauszeiger bewegte sich ruhig und ohne Umwege, sie kannte sich gut aus. Ich habe ihr einen schönen Tag gewünscht."] },
			{ t: "Auflegen, ohne etwas zu sagen", m: 5, l: 0, a: 10, b: 5,
			  r: "Du legst kommentarlos auf. Falls es doch echt war, wird sich jemand melden. Es meldet sich niemand, und du weißt trotzdem nicht, ob das die Bestätigung ist oder nur Stille.",
			  d: ["Aufgelegt", "Eine Frau wollte Fernzugriff, angeblich aus der Zentrale. Ich habe aufgelegt, ohne ein Wort. Seither klingelt es nicht. Ich sehe das Telefon an, und es sieht aus wie immer."] }
		],
		fail: {
			m: 20, l: 0, a: 45, b: 50,
			r: "Du sagst nichts, und Schweigen wertet sie als Zustimmung: 'Ich sehe, die Sitzung läuft.' Sie läuft nicht, aber irgendwann findet sie einen Weg hinein. Am Freitag steht die Frage im Raum, wer den Zugang eingerichtet hat.",
			d: ["Ich sehe, die Sitzung läuft", "Am Telefon war eine Frau, die Zugriff wollte, und mir fiel nichts ein. 'Ich sehe, die Sitzung läuft', sagte sie. Ich habe nichts gedrückt. Später stand im Protokoll eine Anmeldung, mit meinem Namen."]
		}
	},
];
