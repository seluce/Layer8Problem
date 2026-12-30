export const emails = [

	{
		id: "mail_cake_1",
		sender: "HR (Sabine)",
		senderId: "hr_sabine",
		subj: "Kuchen in der Küche! 🍰",
		body: "Liebe alle,\n\nIch habe veganen, glutenfreien Zucchini-Kuchen gebacken! Bedient euch!\n\n(Bitte nur 1 Stück pro Person!)",
		opts: [
			{ t: "Allen antworten: 'Wo ist das Mett?'", r: "Deine Antwort geht an dreihundert Empfänger. Die ersten Lach-Emojis treffen ein, dann eine Lesebestätigung von HR - ohne Emoji. Der Witz war es vermutlich wert. Die Abrechnung folgt.", d: ["Wo ist das Mett", "Sabine von HR hat veganen Zucchini-Kuchen gebacken und es allen geschrieben, und ich habe allen geantwortet, wo das Mett ist. Dreihundert Leute. Es kamen viele lachende Gesichter. Von HR kam eine Lesebestätigung."], m: 2, l: 5, a: -5, b: 5, nextEmail: "mail_cake_2" },
			{ t: "Ein Stück nehmen", r: "Du nimmst höflich ein Stück. Es hat die Konsistenz von feuchtem Karton und schmeckt nach guten Absichten. Du isst es vollständig auf, während Sabine zusieht. Eine Investition in den Betriebsfrieden.", d: ["Feuchter Karton", "Ein Stück von Sabines Zucchini-Kuchen gegessen, vegan, ohne Gluten, sie stand daneben und sah zu. Es war wie feuchter Karton. Ich habe 'Mhm' gesagt, und da hat sie mir noch eines für zu Hause eingepackt."], m: 2, l: 0, a: 5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_cake_2",
		linked: true,
		sender: "HR (Sabine)",
		senderId: "hr_sabine",
		subj: "Re: Kuchen in der Küche! 🍰",
		body: "Das finde ich überhaupt nicht lustig, Herr Müller!\n\nWir versuchen hier, eine inklusive Atmosphäre zu schaffen! Ich habe Ihren Namen auf die 'Kein-Weihnachtsgeld'-Liste gesetzt.",
		opts: [
			{ t: "Das war es wert.", r: "Du gehst zum Bäcker um die Ecke und holst dir demonstrativ ein Mettbrötchen mit Zwiebeln. Es ist das teuerste Mettbrötchen deines Lebens - es kostet ein Weihnachtsgeld - und es schmeckt genau danach.", d: ["Ein teures Mettbrötchen", "Kein Weihnachtsgeld für mich, weil ich unter Sabines Kuchen-Mail nach Mett gefragt habe. Ich bin zum Bäcker gegangen und habe mir ein Mettbrötchen geholt, mit Zwiebeln. Langsam gegessen. Es waren ungefähr neunzig Euro pro Bissen."], m: 5, l: -5, a: -5, b: 5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_ticket_fire",
		sender: "Ticketsystem", 
		senderId: "ticket_system",
		subj: "TICKET #9942: Maus brennt.",
		body: "PRIORITY: CRITICAL \nUSER: Gabi (Empfang) \nDESCRIPTION: 'Hilfe, aus meiner Maus kommt Rauch und es riecht nach verbranntem Plastik. Ich habe versucht, sie mit Kaffee zu löschen, jetzt funkt es blau.' \nSTATUS: OPEN",
		opts: [
			{ t: "Ticket löschen", r: "Ticket geschlossen, Begründung: 'Fehler nicht reproduzierbar.' Dass es bei Gabi noch raucht, fällt ab jetzt in die Kategorie 'Hardware, physisch' - und die hat bekanntlich keinen Zuständigen.", d: ["Nicht reproduzierbar", "Ticket geschlossen: Gabis Maus brennt. Nicht reproduzierbar. Ich habe meine eigene geprüft, die raucht nicht. Aus dem Treppenhaus roch es später nach Kaffee und Plastik."], m: 2, l: 5, a: 0, b: 5 },
			{ t: "Feuerwehr rufen", r: "Zwei Löschzüge, sechs Mann, ein abgesperrtes Foyer. Der Einsatzleiter hält die qualmende Maus hoch wie ein gerettetes Kätzchen. Es war der Kaffee in der Elektronik. Gabi winkt den Feuerwehrleuten begeistert zu.", d: ["Zwei Löschzüge", "Die Feuerwehr gerufen, weil Gabis Maus brannte, sie hatte schon Kaffee darübergegossen. Es kamen zwei Löschzüge. Einer trug die Maus hinaus, mit beiden Händen. Gabi hat gewinkt, bis sie um die Ecke waren, und dann ihre Frisur gerichtet."], m: 2, l: -5, a: -5, b: 10 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_workshop_breathing",
		sender: "Betriebsrat", 
		senderId: "works_council",
		subj: "Einladung: 'Richtig Atmen am Arbeitsplatz'",
		body: "Namaste liebe Mit-Sklaven... äh Mitarbeiter. \n\nWir laden ein zum Workshop 'Atmen gegen den Burnout'. Wir lernen gemeinsam, wie man Wut in CO2 umwandelt. Es gibt vegane Dinkel-Kekse (glutenfrei, zuckerfrei, geschmacksneutral). Anwesenheit wird empfohlen.",
		opts: [
			{ t: "Als Spam markieren", r: "Du markierst den Betriebsrat als Spam-Quelle. Der Filter wird künftig still erledigen, wofür du heute noch einen Klick gebraucht hast. Automatisierung ist auch eine Form von Selbstfürsorge.", d: ["Luft angehalten", "Der Betriebsrat ist jetzt Spam, er wollte mit uns atmen, gegen den Burnout. Nun kommt nichts mehr von ihm durch. Beim Klicken habe ich die Luft angehalten, das fiel mir erst danach auf."], m: 2, l: 0, a: 5, b: 0 },
			{ t: "Teilnehmen", r: "Du sitzt eine halbe Stunde im Stuhlkreis und atmest auf Kommando. Es ist erstaunlich schwer, dabei nicht an offene Tickets zu denken. Die Dinkel-Kekse schmecken exakt so, wie sie klingen.", d: ["Atmen auf Kommando", "Eine halbe Stunde im Stuhlkreis gesessen und geatmet, wenn der Betriebsrat es sagte. Ich dachte dabei an elf Tickets. Die Dinkel-Kekse staubten, und als einer beim Ausatmen husten musste, lag auf uns allen ein feiner Belag."], m: 30, l: 15, a: -10, b: 5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_toilet_1",
		sender: "Facility Mgt",
		senderId: "facilities",
		subj: "Toiletten im 3. Stock gesperrt (Rohrbruch).",
		body: "ACHTUNG: Aufgrund eines... Vorfalls... mit einem nicht näher genannten Mitarbeiter und einer halben Rolle Papierhandtücher ist der Sanitärbereich im 3. OG gesperrt. Das Wasser steht 5cm hoch.\n\nBitte Gummistiefel tragen oder einhalten.",
		opts: [
			{ t: "Allen antworten: 'Das kommt vom Sparzwang!'", r: "Dein Sparzwang-Kommentar trifft einen Nerv. Binnen Minuten antworten vierzig Leute, drei davon in Großbuchstaben, einer mit einer Grafik. Das eigentliche Rohr interessiert niemanden mehr.", d: ["Ein Balkendiagramm", "'Das kommt vom Sparzwang', an alle, es ging um das Wasser in den Toiletten im dritten Stock. Vierzig Antworten, eine mit Balkendiagramm. Um das Rohr kümmert sich keiner mehr. Unten im Erdgeschoss stand eine Schlange, ich auch."], m: 2, l: 5, a: 10, b: 5, nextEmail: "mail_toilet_revolution" },
			{ t: "Allen antworten: 'Früher wäre das nicht passiert!!!11'", r: "Sechs Wörter, ein Ausrufezeichen zu viel, und der Thread explodiert in sämtliche Richtungen gleichzeitig. Nach einer Stunde diskutieren zweihundert Leute über alles außer Toiletten.", d: ["Früher", "Unter die Mail vom Rohrbruch im dritten Stock geschrieben, dass das früher nicht passiert wäre. An alle. Bald stritten zweihundert Leute, über alles, nur nicht über Toiletten. Einer hat gefragt, wann dieses Früher war. Er bekam keine Antwort."], m: 2, l: 5, a: 10, b: 5, nextEmail: "mail_toilet_politics" },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_toilet_revolution",
		linked: true,
		sender: "Betriebsrat (Uwe)",
		senderId: "works_council_uwe",
		subj: "AW: Toiletten im 3. Stock gesperrt",
		body: "KAMERADEN! Müller hat Recht!\n\nDas 1-lagige Papier ist ein Verbrechen an der Menschlichkeit! Das Management nutzt wahrscheinlich Seide!\n\nWir fordern: 4 Lagen für alle! Ab morgen: GENERALSTREIK vor dem Klo!",
		opts: [
			{ t: "Solidarität bekunden.", r: "Du antwortest mit einer geballten Faust als Emoji. Uwe druckt Plakate, jemand summt am Kopierer die Internationale. Du wolltest nur weicheres Papier - jetzt bist du Galionsfigur einer Bewegung.", d: ["Vier Lagen für alle", "Generalstreik, ruft Uwe vom Betriebsrat, vier Lagen Klopapier für alle! Von mir kam eine Faust. Jetzt hängen Plakate. Auf einem bin ich, von der Seite, und halte eine Rolle hoch wie eine Fackel."], m: 2, l: 10, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_toilet_politics",
		linked: true,
		sender: "Alle Mitarbeiter",
		senderId: "all_employees",
		subj: "AW: AW: AW: Toiletten im 3. Stock gesperrt",
		body: "System-Nachricht: Dieser E-Mail-Thread hat 400 neue Antworten.\n\nBetreffs enthalten: 'Klimawandel', 'Flache Erde', 'Tempolimit', 'Schnitzel-Verbot'.\n\nDer Mail-Server raucht. Niemand arbeitet mehr.",
		opts: [
			{ t: "Popcorn holen.", r: "Du liest mit, ohne dich zu beteiligen, und holst dir tatsächlich etwas aus dem Automaten. Antwort 401 vergleicht Papierhandtücher mit dem Untergang Roms. Bestes Programm seit Jahren.", d: ["Antwort 401", "Aus dem Rohrbruch im dritten Stock sind vierhundert Mails geworden, über das Klima und die flache Erde. Ich habe mir etwas aus dem Automaten geholt und mitgelesen. Bei 401 ging es um Rom. Holger kam dazu, mit einem eigenen Stuhl."], m: 2, l: 15, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_phish_test_bonus",
		sender: "IT-Sec", 
		senderId: "it_sec",
		subj: "Phishing-Test: Bitte hier klicken für Bonus!",
		body: "Lieber Mitarbeiter. \n\nWir haben festgestellt, dass Ihr Gehalt zu niedrig ist. Um Ihren sofortigen Bonus von 5.000 EUR zu erhalten, geben Sie bitte Ihr Windows-Passwort und den Namen Ihres ersten Haustiers auf der folgenden Seite ein: \n[Change-MyPassword.ru]",
		opts: [
			{ t: "Als Phishing melden", r: "Vorbildlich. Die IT schickt dir einen Daumen-hoch-Smiley zurück.", d: ["Das erste Haustier", "5.000 Euro sollte ich bekommen, für mein Passwort und den Namen vom ersten Haustier. Ich habe es gemeldet, es war ein Test. Als Dank kam ein Daumen. Das Haustier war übrigens ein Hamster, und er hieß Modem."], m: 5, l: 0, a: 0, b: -10 },
			{ t: "Sofort klicken!", r: "TEST NICHT BESTANDEN! Ein rotes Fenster poppt auf: 'SIEHST DU NICHT, DASS DAS FAKE IST?!' Meldung an Chef ging raus.", d: ["5.000 Euro", "Auf einen Bonus geklickt, man brauchte nur das Passwort und den Namen vom ersten Haustier. Es war ein Test, alles wurde rot. Dem Chef haben sie es auch gemeldet. Er hat mich im Flur gefragt, wie es dem Hamster geht."], m: 2, l: 0, a: 10, b: 20 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_kevin_noise",
		sender: "Kevin (Azubi)", 
		senderId: "kevin_apprentice",
		subj: "Hilfe!! Mein PC macht komische Geräusche",
		body: "Duuu? Mein PC macht so 'Krrrrtzzz Krrrrtzz' Geräusche und riecht komisch nach Strom. Ich hab mal fest dagegen getreten, jetzt raucht er ein bisschen. Ist das ein neues Feature? Soll ich Wasser drüberkippen?",
		opts: [
			{ t: "'Lauf weg!'", r: "Deine Antwort besteht aus zwei Wörtern und einem Ausrufezeichen. Man hört Kevins Stuhl durch zwei Wände kippen. Immerhin: Seine Reaktionszeit im Ernstfall ist hervorragend.", d: ["Bis zum Parkplatz", "'Lauf weg!', mehr habe ich Kevin nicht geschrieben, sein PC machte 'Krrrrtzzz' und rauchte, und er wollte Wasser nehmen. Sein Stuhl fiel um, das hörte ich durch zwei Wände. Er kam bis zum Parkplatz. Dort hat er angerufen und gefragt, wie weit."], m: 2, l: 5, a: 0, b: 5 },
			{ t: "Hingehen", r: "Ein Kabelbinder hatte sich in den Lüfter verirrt, der Tritt hat ihn nur tiefer hineingearbeitet. Du entfernst ihn mit zwei Fingern und trägst den Fall als 'mechanische Fremdeinwirkung' ein. Kevin nennt dich Zauberer.", d: ["Mit zwei Fingern", "In Kevins Lüfter steckte ein Kabelbinder, und weil er dagegengetreten hatte, saß er noch fester. Ich habe ihn mit zwei Fingern herausgezogen. Zauberer, sagt Kevin. Der Kabelbinder liegt jetzt auf seinem Monitor, auf einem Taschentuch."], m: 5, l: -5, a: -5, b: -5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_leak_1",
		sender: "Dr. Wichtig",
		senderId: "boss",
		subj: "WG: Kündigungswelle Q4 (VERTRAULICH)",
		body: "An: Vorstand\nCc: (Versehentlich) Alle Mitarbeiter\n\nMeine Herren, anbei die Liste der 50 Mitarbeiter, die wir nächsten Montag feuern. Bitte diskret behandeln.\n\n[Anhang: Liste_FINAL_v3.pdf]",
		opts: [
			{ t: "Allen antworten: 'BIN ICH AUCH DRAUF?!'", r: "Du hast an den gesamten Verteiler geantwortet. Panik bricht aus.", d: ["Bin ich auch drauf", "Eine Liste mit fünfzig Kündigungen, vom Chef, aus Versehen an das ganze Haus. Ob ich auch darauf bin, habe ich gefragt. An alle. Dann ging es los. Sämtliche Drucker liefen heiß, es waren Lebensläufe."], m: 2, l: -10, a: 10, b: 5, nextEmail: "mail_leak_2" },
			{ t: "Löschen & Ignorieren", r: "Du klickst auf Löschen und starrst danach zwei Minuten durch den Monitor hindurch. Fünfzig Namen. Du hast keinen einzigen gelesen und trotzdem zu viele gesehen.", m: 2, l: 0, a: 5, b: -5, ignoreEmail: true }
		]
	},
	{
		id: "mail_leak_2",
		linked: true,
		sender: "Dr. Wichtig",
		senderId: "boss",
		subj: "AW: WG: Kündigungswelle Q4 (VERTRAULICH)",
		body: "MÜLLER?! \n\nWie können Sie es wagen?! Das war ein Test! Um... die Loyalität zu prüfen! Kommen Sie SOFORT in mein Büro!\n\n(Das wird ein langes Gespräch...)",
		opts: [
			{ t: "Ups...", r: "Zwanzig Minuten Anschiss, in denen das Wort 'Loyalität' öfter fällt als in jedem Mafia-Film. Die Liste erwähnt er mit keinem Wort mehr. Du auch nicht. Ihr habt ein Gleichgewicht des Schweigens.", d: ["Siebzehnmal Loyalität", "Zwanzig Minuten beim Chef gestanden, die Liste mit den Kündigungen war angeblich ein Test, ob wir loyal sind. Das Wort fiel siebzehnmal. Auf seinem Schreibtisch lag ein Blatt, mit der Schrift nach unten, und er hatte die ganze Zeit die Hand darauf."], m: 20, l: 0, a: 20, b: 10 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 20, ignoreEmail: true }
		]
	},
	{
		id: "mail_chantal_affair_1",
		sender: "Chantal (Privat)",
		senderId: "chantal_private",
		subj: "Re: Wochenende",
		body: "Hey Hasi 🐰, der Chef nervt so hart. Treffen wir uns in 5 Min im Archiv? Ich habe Kaffee und diese geilen Schoko-Cookies geschmuggelt. Niemand findet uns zwischen den Akten von 1990. 😘",
		opts: [
			{ t: "'Ich weiß alles. Schweigegeld?'", r: "Du schickst genau einen Satz zurück und lässt ihn wirken. Drei Minuten lang zeigt Outlook 'Chantal schreibt...'. Dann nichts. Dann wieder 'schreibt...'. Du hast Zeit.", d: ["Chantal schreibt", "Nach Schweigegeld gefragt, Chantal hatte mir eine Mail geschickt, die für jemand anderen war, es ging um Kaffee und Kekse im Archiv. Drei Minuten lang stand da 'Chantal schreibt...'. Dann nichts. Dann wieder. Ich habe dabei einen Apfel gegessen."], m: 2, l: 5, a: 0, b: 0, nextEmail: "mail_chantal_panic" },
			{ t: "Weiterleiten an: Dr. Wichtig", r: "Du klickst auf Weiterleiten, trägst den Chef ein und schickst die Mail ohne ein Wort auf die Reise. Manche Nachrichten sprechen am lautesten, wenn man ihnen nichts hinzufügt.", d: ["Ohne ein Wort", "Eine Mail an den Chef weitergeleitet, Chantal wollte sich mit jemandem im Archiv treffen, statt zu arbeiten. Dazugeschrieben habe ich nichts. Die Maus hat beim Klicken sehr laut geklungen."], m: 2, l: 0, a: 5, b: -20, nextEmail: "mail_chantal_boss_reply" },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_chantal_boss_reply",
		linked: true,
		sender: "Dr. Wichtig",
		senderId: "boss",
		subj: "AW: WG: Re: Wochenende",
		body: "Herr Müller,\n\nExzellente Wachsamkeit. Faulheit ist ein Geschwür in dieser Firma.\n\nIch habe Frau Chantal soeben 'zum Gespräch' gebeten. Nehmen Sie sich einen Keks aus ihrem Büro, solange sie weg ist.\n\nWeitermachen.",
		opts: [
			{ t: "Der Keks schmeckt nach Verrat.", r: "Du isst den Keks in Chantals leerem Büro, im Stehen, wie ein Einbrecher. Er schmeckt hervorragend, und genau das macht es schlimmer. Der Chef ist auf deiner Seite - zum ersten Mal beunruhigt dich das.", d: ["Ein Keks im Stehen", "Der Chef lobt meine Wachsamkeit und hat Chantal zum Gespräch geholt, ich durfte mir einen Keks aus ihrem Büro nehmen. Er war hervorragend. Ein Krümel ist auf den Boden gefallen, den habe ich lange gesucht, auf Knien, und dann die Tür leise zugemacht."], m: 2, l: 0, a: 5, b: -15 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_chantal_panic",
		linked: true,
		sender: "Chantal (Privat)",
		senderId: "chantal_private",
		subj: "Re: Re: Wochenende",
		body: "OMG MÜLLER?! 😱😱😱\n\nBitte sag nix!! Das war für... äh... meine Oma! Wenn du die Klappe hältst, mach ich deine PowerPoint für morgen hübsch! Und du kriegst alle Cookies! DEAL?!",
		opts: [
			{ t: "Deal.", r: "Der Deal steht. Deine Präsentationen sehen ab morgen aus wie von einer Agentur, und auf deinem Tisch liegen Cookies. Du fragst dich kurz, ob das Erpressung ist. Formal: ja. Aber mit Keksen.", d: ["Für die Oma", "Die Mail über das Treffen im Archiv war für ihre Oma, sagt Chantal, und ich sage niemandem etwas. Dafür macht sie meine PowerPoint hübsch. Und ich bekomme die Cookies, es sind vierzehn. Meine Überschriften drehen sich jetzt beim Hereinkommen."], m: 2, l: 15, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_compliance_sitting",
		sender: "HR Compliance Bot", 
		senderId: "hr_compliance_bot",
		subj: "DRINGEND: E-Learning 'Richtiges Sitzen' überfällig",
		body: "Sehr geehrter Mitarbeiter, unser System zeigt an, dass Sie das Pflichtmodul 'Ergonomie am Arbeitsplatz Teil 4b: Der perfekte 90-Grad-Winkel' noch nicht absolviert haben. Das Video dauert 45 Minuten und kann nicht übersprungen werden. Bitte erledigen Sie dies bis EOB, andernfalls wird Ihr Zugang gesperrt.",
		opts: [
			{ t: "Als 'Erledigt' markieren", r: "Du setzt das Häkchen direkt in der Kurstabelle, Abschlussdatum gestern, Punktzahl 100. Zwei Minuten später bedankt sich der Bot für deine 'vorbildliche Teilnahme'. Solche Tabellen liest sonst niemand. Meistens.", d: ["100 Punkte", "Das E-Learning 'Richtiges Sitzen' erledigt, ich habe das Häkchen direkt in die Tabelle gesetzt. 100 Punkte. Der Bot dankt mir für die vorbildliche Teilnahme. Ich saß dabei auf einem Bein, und es war eingeschlafen."], m: 2, l: 0, a: -5, b: 5 },
			{ t: "Video laufen lassen", r: "Du lässt das Video im Hintergrund laufen. Der Ton nervt, aber du bist compliant.", d: ["Und nun das Becken", "45 Minuten 'Richtiges Sitzen' im Hintergrund laufen lassen, man kann es nicht überspringen. Eine Stimme sagte immer wieder: 'Und nun das Becken.' Als es vorbei war und ich mich umdrehte, saß Kevin hinter mir, sehr gerade."], m: 5, l: 10, a: 5, b: -5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Die nächste Mahnung kommt bestimmt.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_replyall_cat",            
		sender: "Verteiler: ALLE (Re: Re: Re: Katze)", 
		senderId: "distribution_all_cat",
		subj: "AW: AW: AW: Wer vermisst 'Mimi'?",
		body: "BITTE NEHMEN SIE MICH AUS DIESEM VERTEILER!!!! ICH HABE KEINE KATZE!!! DAS IST EINE ARBEITSE-MAIL!!! (Vorherige Nachricht von Gabi: 'Oh wie süß, ist die flauschig!'). (Vorherige Nachricht von Klaus: 'Mimi ist wieder da, danke an alle!').",
		opts: [
			{ t: "Reply-All: 'RUHE!'", r: "Du hast zur Eskalation beigetragen. Jetzt antworten 50 Leute 'Hör auf, an alle zu antworten!'. Der Mailserver raucht.", d: ["Ruhe", "Mimi ist wieder da, das ist eine Katze, und das ganze Haus schreibt sich, man solle aufhören, allen zu schreiben. Ich habe allen geschrieben: 'RUHE!' Danach kamen noch fünfzig. Eine war von Mimi, jemand hat ihr ein Postfach eingerichtet."], m: 2, l: 0, a: 20, b: 10 },
			{ t: "Filter-Regel erstellen", r: "Du filterst 'Mimi' direkt in den Papierkorb. Himmlische Ruhe.", d: ["Mimi im Papierkorb", "Einen Filter gebaut, alles mit 'Mimi' geht gleich in den Papierkorb, das ist eine Katze, über die sich das ganze Haus schreibt. Himmlisch ruhig ist es. Eine Kollegin im Einkauf heißt allerdings auch so, das ist mir vorhin eingefallen."], m: 5, l: -5, a: -10, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_chantal_wording",
		sender: "Chantal (Marketing)", 
		senderId: "chantal_marketing",
		subj: "Wording Check - ASAP!!!",
		body: "Hiiii! 👋 Wir drucken gleich die Flyer für die Messe. Kannst du kurz drüberschauen? Da steht: 'Unsere Cloud-Lösung synergiert mit der Blockchain-KI, um das WLAN-Kabel zu optimieren.' Klingt das techy genug? Brauche das GO in 2 Minuten!!! 😘",
		opts: [
			{ t: "Den Text korrigieren", r: "Du erklärst ihr mühsam, dass es keine WLAN-Kabel gibt. Sie versteht es nicht. 'Aber das klingt doch gut!'", d: ["Das WLAN-Kabel", "Auf Chantals Flyern für die Messe wird ein WLAN-Kabel optimiert, und ich habe ihr erklärt, dass es das nicht gibt. Aber es klingt doch gut. Dann hat sie auf das Kabel an meinem Rechner gezeigt und gefragt, was denn das ist."], m: 5, l: -10, a: 10, b: 0 },
			{ t: "'Perfekt!'", r: "Du hast den Unsinn durchgewunken. Die IT-Community wird uns auslachen, aber Chantal ist glücklich.", d: ["Fachlich geprüft", "Zwei Minuten hatte ich für Chantals Flyer, darin kommen die Cloud, die Blockchain, KI und ein WLAN-Kabel vor. Perfekt, habe ich geschrieben. Sie schickte ein Herz. Unten auf dem Flyer steht jetzt klein: 'Fachlich geprüft: Müller, IT'."], m: 2, l: 10, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_krause_fridge",
		sender: "Hausmeister Egon", 
		senderId: "egon_caretaker",
		subj: "Kühlschrank Etage 3",
		body: "Moin. Ich habe im Kühlschrank eine Tupperdose gefunden, auf der steht 'Mittagessen 2019'. Der Inhalt hat mittlerweile Pelz und knurrt mich an, wenn ich das Licht anmache. Der Besitzer möge sich bitte mit einem Flammenwerfer bei mir melden, sonst entsorge ich das samt Kühlschrank.",
		opts: [
			{ t: "Das ist meins!", r: "Du rettest dein... was auch immer das war. Es riecht übel.", d: ["Mittagessen 2019", "Egon hat im Kühlschrank eine Dose gefunden, mit Pelz, auf der 'Mittagessen 2019' steht, und es war meines. Ich habe sie abgeholt. Sie war wärmer als der Kühlschrank. Ich meine mich zu erinnern, dass es Nudelsalat gab."], m: 2, l: 0, a: 5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Was im Kühlschrank lebt, bleibt im Kühlschrank.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_ceo_vision",
		sender: "Dr. Wichtig", 
		senderId: "boss",
		subj: "Vision 20XX - Ihre Ideen!",
		body: "Liebes Team, ich hatte heute Nacht im Wellness-Retreat eine Vision. Wir müssen 'Agiler' werden. Ich möchte, dass jeder von Ihnen mir bis heute Abend ein 10-seitiges Konzept schickt, wie wir KI nutzen können, um Kaffee zu sparen. Denken Sie 'Out of the Box'! Go, Go, Go!",
		opts: [
			{ t: "Ehrlich antworten", r: "Du schreibst: 'Das ist Unsinn.' Der Chef merkt sich deinen Namen und war nicht begeistert.", d: ["Drei Wörter", "Der Chef hatte eine Vision und wollte von jedem zehn Seiten, wie man mit KI Kaffee spart. Ich habe ihm drei Wörter geschickt. Das ist Unsinn. Er hat sich meinen Namen notiert und vorher noch gefragt, wie man ihn schreibt."], m: 5, l: 0, a: 10, b: 20 },
			{ t: "ChatGPT nutzen", r: "Du lässt eine KI das Bullshit-Konzept schreiben. Der Chef ist begeistert: 'Visionär!'", d: ["Auf Seite sieben", "Eine KI hat für mich zehn Seiten geschrieben, wie man mit KI Kaffee spart, der Chef wollte sie bis zum Abend. 'Visionär!' Auf Seite sieben steht, man könnte einfach weniger davon trinken. Bis dorthin ist er wohl nicht gekommen."], m: 5, l: 10, a: -5, b: -10 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Hoffentlich vergisst er es wieder.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_wuttke_excel",
		sender: "H. Wuttke (Buchhaltung)", 
		senderId: "wuttke_accounts",
		subj: "HILFE! EXCEL IST ROT!",
		body: "Herr IT!!! Ich habe nichts gemacht, ehrlich! Ich wollte nur die Spalte G löschen und jetzt ist alles rot und blinkt! Die Bilanz muss in 10 Minuten raus! Wenn das weg ist, bin ich tot! Kommen Sie sofort her! Warum passiert das immer mir?!",
		opts: [
			{ t: "Hingehen", r: "Wuttke lag mit dem Ellbogen auf der Entf-Taste, die Bilanz war nie in Gefahr. Zwei Tastendrücke, alles wieder da. Er nennt dich einen Lebensretter und erzählt es noch beim Mittagessen weiter.", d: ["Der Ellbogen", "Bei Wuttke in der Buchhaltung war Excel rot, und er sah sich schon tot, die Bilanz musste hinaus. Sein Ellbogen lag auf der Entf-Taste. Ich habe ihn angehoben. Lebensretter nennt er mich, und er sitzt jetzt mit angelegten Armen da."], m: 5, l: -10, a: 10, b: -5 },
			{ t: "Ticket verlangen", r: "Du bestehst auf dem Dienstweg. Wuttkes Ticket trifft zwölf Minuten später ein, offenbar diktiert, vollständig in Großbuchstaben, Kategorie 'NOTFALL ROT'. Die Bilanz hat Zeit. Prinzipien nicht.", d: ["NOTFALL ROT", "Zehn Minuten vor der Bilanz wurde bei Wuttke Excel rot. Ich wollte ein Ticket. Es kam nach zwölf, ganz in Großbuchstaben. Die Kategorie heißt 'NOTFALL ROT', die gab es bei uns nicht. Ich wüsste gern, wie er die angelegt hat."], m: 2, l: 5, a: -5, b: 5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_circle_mindfulness",
		sender: "Betriebsrat", 
		senderId: "works_council",
		subj: "Einladung: Stuhlkreis 'Achtsamkeit'",
		body: "Liebe Kollegen, aufgrund des hohen Stresslevels bieten wir heute einen Stuhlkreis an. Wir werden gemeinsam schweigen und unsere Namen tanzen. Es gibt Kräutertee aus der Großpackung. Teilnahme ist freiwillig (aber wird notiert).",
		opts: [
			{ t: "Hingehen", r: "Du tanzt deinen Namen. Bei 'Müller' ist das im Wesentlichen ein Ausfallschritt. Der Kräutertee schmeckt nach Heuboden, aber die halbe Stunde zählt als Arbeitszeit, und das versöhnt.", d: ["Meinen Namen getanzt", "Im Stuhlkreis vom Betriebsrat meinen Namen getanzt. Müller ist kurz, ein Ausfallschritt, und für die Punkte über dem U habe ich zweimal geschnippt. Danach gab es Kräutertee. Herr Wuttke war länger dran, wegen der beiden T."], m: 30, l: 20, a: -10, b: 5 },
			{ t: "Als Spam markieren", r: "Der Filter lernt: Betreffzeilen mit 'Achtsamkeit' landen künftig ungelesen im Ordner 'Betriebsklima'. Dort liegen inzwischen einige. Der Ordner ist dein achtsamster Ort.", d: ["Betriebsklima", "Ein Stuhlkreis zum gemeinsamen Schweigen, freiwillig, aber es wird notiert: als Spam markiert. Der Ordner heißt 'Betriebsklima'. Dort liegen jetzt neunzehn Mails, alle ungelesen, alle sehr still."], m: 2, l: 0, a: 5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_phish_1",
		sender: "Sicherheits-Dienst",
		senderId: "security_guards",
		subj: "Dringend: Ihr Passwort läuft ab!",
		body: "Hallo User,\n\nihr Passwort ist zu alt. Klicken Sie HIER um es zu ändern und erhalten Sie 500€ Amazon-Gutschein als Belohnung!\n\nLink: http://bit.ly/hacker-klaus",
		opts: [
			{ t: "Als Phishing melden", r: "Du meldest die Mail und bekommst eine automatische Dankesantwort mit drei Rechtschreibfehlern. Kurz prüfst du, ob auch die ein Phishing-Test ist. Man weiß es in diesem Haus nie.", d: ["Drei Rechtschreibfehler", "Eine Mail gemeldet, die mein Passwort wollte und dafür 500 Euro versprach. Zum Dank kam eine zweite, mit drei Rechtschreibfehlern. Die habe ich dann auch gemeldet. Das war die echte."], m: 5, l: 0, a: 0, b: -5 },
			{ t: "Link anklicken", r: "Der Link öffnet eine Seite, die aussieht wie das Intranet nach drei Bier. Während du noch das Passwortfeld anstarrst, legt die IT dein Konto still. Zu deinem eigenen Schutz, heißt es.", d: ["Bei der IT war besetzt", "500 Euro hätte es gegeben, ich musste nur mein Passwort ändern, es sei zu alt, stand in der Mail. Die Seite sah aus wie das Intranet nach drei Bier. Dann war mein Konto gesperrt. Ich habe bei der IT angerufen, es war besetzt, ich hatte ja den Hörer in der Hand."], m: 2, l: 10, a: -5, b: 5, nextEmail: "mail_phish_2" },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_phish_2",
		linked: true,
		sender: "IT-Security Bot",
		senderId: "it_security_bot",
		subj: "ALERT: SIE HABEN VERSAGT",
		body: "Dies war ein interner Sicherheitstest.\nSie sind durchgefallen.\n\nKonsequenz: Ihr Internet-Zugang wurde auf 'Modem-Geschwindigkeit' gedrosselt, bis Sie die Schulung 'Maus-Bedienung für Anfänger' absolviert haben.",
		opts: [
			{ t: "Verdammt.", r: "Jede Seite lädt jetzt in Gedenkgeschwindigkeit, Bild für Bild, wie 1997. Du siehst dem Fortschrittsbalken beim Nachdenken zu und spürst, wie irgendwo in dir ein Lüfter hochdreht.", d: ["Wie 1997", "Durch einen Sicherheitstest gefallen, und nun habe ich Internet wie 1997, bis ich 'Maus-Bedienung für Anfänger' gemacht habe. Ein Bild kam herunter, Zeile für Zeile, ein Gesicht. Bei der Nase bin ich Kaffee holen gegangen, danach hatte es einen Mund."], m: 2, l: -5, a: 10, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_erna_virus",
		sender: "Tante Erna (Privat)", 
		senderId: "aunt_erna",
		subj: "FWD: FWD: FWD: Lustig!!!!",
		body: "Schau mal Junge, das musst du sehen! 😂😂😂 Die Katze fällt vom Stuhl! Ich habe mich so weggeschmissen! Zeig das mal deinen Kollegen! LG Tante Erna. PS: Wie geht das Internet an? (Anhang: lustig.ppt.exe - 50MB)",
		opts: [
			{ t: "Anhang öffnen", r: "Der Anhang heißt 'lustig.ppt.exe', und du klickst trotzdem. Der Virenscanner geht in Vollalarm, der Rechner fährt sicherheitshalber alles herunter. Die Katze war übrigens nicht einmal im Anhang.", d: ["lustig.ppt.exe", "Einen Anhang von Tante Erna geöffnet, 'lustig.ppt.exe', es sollte eine Katze sein, die vom Stuhl fällt. Alles fuhr herunter. Die Katze war gar nicht dabei. Ich saß vor dem schwarzen Bildschirm und habe sie mir vorgestellt."], m: 10, l: -20, a: 20, b: 20 },
			{ t: "Nett antworten und lügen", r: "Du schreibst 'Sehr lustig, Tante Erna!', ohne den Anhang anzurühren. Sie antwortet binnen Minuten mit vier weiteren Weiterleitungen. Freundlichkeit hat bei Tante Erna einen Preis, und er wird in Anhängen bezahlt.", d: ["Vier neue", "Sehr lustig, habe ich Tante Erna geschrieben, über einen Virus mit Katze, den ich nicht aufgemacht habe. Gleich kamen vier neue. In einem fragt sie, wie das Internet angeht. Ich weiß nicht, womit sie mir schreibt."], m: 2, l: 0, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_scam_package",
		sender: "Unbekannt", 
		senderId: "unknown",
		subj: "Ihr Paket konnte nicht zugestellt werden",
		body: "Hallo Kunde. Ihr Paket liegt im Zoll. Bitte überweisen Sie 2,50€ Gebühr über diesen Link, sonst verbrennen wir ihr Paket. Link: www.totally-legit-dhl-scam.ru",
		opts: [
			{ t: "'Behaltet es.'", r: "Du antwortest 'Behaltet es, ich brauche nichts.' Die Zustellung schlägt fehl, die Absenderadresse existiert gar nicht. Irgendwo verbrennt jetzt vermutlich ein imaginäres Paket.", d: ["Behaltet es", "2,50 Euro soll ich zahlen, sonst wird mein Paket im Zoll verbrannt. 'Behaltet es.' Die Adresse gab es gar nicht. Ich warte aber wirklich auf eines. Bei jedem Klingeln habe ich danach zur Tür gesehen."], m: 2, l: 5, a: -5, b: 0 },
			{ t: "Webseite öffnen", r: "Phishing-Seite! Du hast fast deine Daten eingegeben. IT-Sec hat es gemerkt.", d: ["2,50 Euro", "Damit ein Paket im Zoll nicht verbrannt wird, sollte ich 2,50 Euro zahlen, und ich hatte die Karte schon in der Hand. Dann rief die IT-Sicherheit an. Was denn in dem Paket sei, haben sie gefragt. Ich habe die Karte sehr langsam eingesteckt."], m: 2, l: 0, a: 10, b: 15 },
			{ t: "Als Spam markieren", r: "Gemeldet, gefiltert, erledigt. Der Zoll verlangt keine Gebühren über Links mit .ru-Endung - dieses Wissen trennt in dieser Firma die Überlebenden von den Schulungsteilnehmern.", d: ["In Raten", "Ein Paket im Zoll, 2,50 Euro Gebühr, der Link endet auf .ru, und ich habe es als Spam markiert. Kevin hatte dieselbe Mail. Er wollte wissen, ob man das auch in Raten zahlen kann."], m: 2, l: 0, a: 0, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_wuttke_1",
		sender: "H. Wuttke (Buchhaltung)",
		senderId: "wuttke_accounts",
		subj: "(Kein Betreff)",
		body: "Gulasch Rezept einfach schnell ohne Paprika",
		opts: [
			{ t: "Weiterleiten an: Dr. Wichtig", r: "Du leitest das Gulasch-Rezept kommentarlos nach oben weiter. Was der Chef daraus macht, liegt nicht mehr in deiner Hand. Ein kleiner, gemeiner Teil von dir freut sich auf die Antwort.", d: ["Gulasch ohne Paprika", "Wuttke aus der Buchhaltung hält Outlook für eine Suchmaschine, bei mir kam an: 'Gulasch Rezept einfach schnell ohne Paprika'. Ich habe es an den Chef weitergeleitet, ohne Kommentar. Danach habe ich dreimal nachgesehen, ob er schon geantwortet hat."], m: 2, l: 5, a: -10, b: 5, nextEmail: "mail_wuttke_boss" },
			{ t: "'Horst, das ist Outlook.'", r: "Du erklärst Wuttke den Unterschied zwischen Outlook und einer Suchmaschine. Er bedankt sich höflich. An seiner nächsten Mail wirst du ablesen können, wie viel davon angekommen ist.", d: ["Horst, das ist Outlook", "Herr Wuttke hat in Outlook nach einem Gulasch-Rezept gesucht, die Suche landete bei mir. Ich habe ihm den Unterschied erklärt. Er dankt sehr höflich. Ein Rezept habe ich ihm dann auch noch herausgesucht, ohne Paprika, die verträgt er nicht."], m: 2, l: 0, a: 5, b: 0, nextEmail: "mail_wuttke_ai" },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_wuttke_ai",
		linked: true,
		sender: "H. Wuttke (Buchhaltung)",
		senderId: "wuttke_accounts",
		subj: "AW: (Kein Betreff)",
		body: "Danke Outlook.\n\nBestell bitte auch 2 Becher Sahne und Nudeln. Aber nicht die Spiralnudeln, die mag meine Frau nicht.\n\nSenden.",
		opts: [
			{ t: "Du willst es nicht verstehen, oder?", r: "Du starrst auf den Bildschirm. Gegen diese Dummheit gibt es keinen Patch.", d: ["Keine Spiralnudeln", "Herr Wuttke dankt Outlook und bestellt zwei Becher Sahne und Nudeln. Outlook bin ich. Ich habe lange auf den Bildschirm gesehen. Nicht die Spiralnudeln, die mag seine Frau nicht, das weiß ich jetzt auch."], m: 2, l: 5, a: 10, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{
		id: "mail_wuttke_boss",
		linked: true,
		sender: "Dr. Wichtig",
		senderId: "boss",
		subj: "WG: (Kein Betreff)",
		body: "Müller,\n\ndanke für die Weiterleitung.\n\nSagen Sie Wuttke, er soll Paprika reinmachen, sonst schmeckt das nicht. Und wenn er schon kocht, soll er mir eine Portion in den 5. Stock bringen.\n\n(Sie kriegen nichts, Verräter mag niemand.)",
		opts: [
			{ t: "Na toll...", r: "Wuttke kocht am Wochenende für den 5. Stock, der Chef lobt öffentlich die 'gelebte Firmenkultur'. Dein Name fällt in der ganzen Geschichte kein einziges Mal. Du warst nur der Postbote des Schicksals.", d: ["Eine Portion für den Chef", "Der Chef will Paprika in Wuttkes Gulasch und eine Portion in den 5. Stock, das hat er davon, dass ich ihm das Rezept geschickt habe. Ich bekomme nichts. Wuttke hat mir die Hand geschüttelt. Er glaubt, ich hätte ein gutes Wort für ihn eingelegt."], m: 2, l: 0, a: 15, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_sabine_tupper",
		sender: "HR (Sabine)", 
		senderId: "hr_sabine",
		subj: "WER HAT MEINE TUPPERDOSE?!",
		body: "Das ist jetzt das dritte Mal! Meine rote Dose mit dem Aufkleber 'SABINE' ist weg! Ich durchsuche jetzt alle Schreibtische! Wenn ich sie finde, gnade euch Gott! Ich rufe die Polizei!",
		opts: [
			{ t: "Reply-All: 'Chill mal'", r: "Fehler! Sabine rastet aus. Sie wirft einen Tacker durchs Büro. Du musst dich unter dem Tisch verstecken.", d: ["Chill mal", "Sabine sucht ihre rote Tupperdose, sie will alle Schreibtische durchsuchen, und ich habe an alle geschrieben: 'Chill mal'. Da flog ein Tacker. Ich habe mich unter dem Tisch versteckt. Dort stand eine rote Dose."], m: 2, l: 10, a: -5, b: 20 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Nicht dein Problem. Sollen sie sich doch prügeln.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_alert_login",
		sender: "SYSTEM ALERT (Automated)", 
		senderId: "system_alert_automated",
		subj: "CRITICAL: Suspicious Login (CEO Account)",
		body: "Detected Login attempt for user 'CEO' from IP Address: 192.168.x.x (Location: Pyongyang, North Korea). Success: TRUE. \nAction required immediately!",
		opts: [
			{ t: "Als VPN-Fehler abtun", r: "Es war kein VPN. Alle Firmendaten sind jetzt im Darknet. Der Aktienkurs fällt schlagartig auf 0.", d: ["Es war kein VPN", "Das VPN, habe ich gesagt, als die Warnung kam, der Chef melde sich gerade in Pjöngjang an. War es nicht. Alle Daten sind im Darknet. Der Chef kam in dem Moment an der Glastür vorbei und hat mir zugewinkt."], m: 2, l: 0, a: 50, b: 100 },
			{ t: "Account sofort sperren", r: "Du hast den CEO mitten in einer Videokonferenz rausgeworfen. Er ist sauer, aber du hast die Firma vor Nordkorea gerettet. Held!", d: ["Aus Nordkorea", "Das Konto vom Chef gesperrt, jemand hatte sich aus Nordkorea damit angemeldet. Er saß gerade in einer Videokonferenz. Auf dem letzten Bild hat er den Mund offen und einen Finger in der Luft. Die anderen haben noch zehn Minuten gewartet, was kommt."], m: 5, l: -10, a: 0, b: -20 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_juergen_admin",
		sender: "Jürgen (Vertrieb)", 
		senderId: "juergen_sales",
		subj: "Brauche Admin-Rechte GANZ SCHNELL",
		body: "Ich muss dieses PDF für den Kunden umwandeln. Hab da so ein Tool gefunden 'Free_PDF_Converter_Pro_Cracked.exe'. Windows meckert rum wegen Virus, aber das ist Fehlalarm. Gib mal Passwort, Kunde wartet!!!",
		opts: [
			{ t: "Hingehen & 'Nein' sagen", r: "Du erklärst ihm Sicherheit. Er hört zwar nicht zu, aber du hast die Installation verhindert.", d: ["Nein, Jürgen", "Jürgen vom Vertrieb wollte Admin-Rechte für einen geknackten PDF-Umwandler, ganz schnell, und ich bin hingegangen und habe Nein gesagt. Er hörte nicht zu. Er hat auf 'OK' geklickt, wieder und wieder, bis ich sein Netzwerkkabel in der Hand hatte."], m: 5, l: -10, a: 10, b: 0 },
			{ t: "Einfach das Passwort eingeben", r: "ZACK. Ransomware. Alles verschlüsselt. Ein Totenkopf lacht auf deinem Monitor. Das war wohl kein Fehlalarm.", d: ["Ein Totenkopf", "Für Jürgen das Admin-Passwort eingetippt, er wollte ein PDF umwandeln, Windows hatte gewarnt. Jetzt ist alles verschlüsselt, und auf jedem Monitor lacht ein Totenkopf. Jürgen hat gefragt, ob sein PDF trotzdem noch fertig wird."], m: 2, l: 0, a: 30, b: 50 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_yoga_laugh",
		sender: "HR Feel Good Management", 
		senderId: "hr_feelgood_management",
		subj: "PFLICHT-TEILNAHME: Die 'Lach-Yoga' Pause",
		body: "Um die Moral zu heben, treffen wir uns alle im Flur zum synchronen Lachen! 'Hahaha hihihi'! Wer nicht lacht, kriegt einen Eintrag in die Akte wegen negativer Einstellung! 😊😊😊",
		opts: [
			{ t: "Hingehen & mitmachen", r: "Du stehst im Flur und produzierst auf Kommando ein 'Hahaha', das klingt wie aus der Konserve. HR nickt zufrieden und hakt dich auf einer Liste ab. Gelacht hat niemand. Gezählt hat es trotzdem.", d: ["Hahaha hihihi", "Auf dem Flur gestanden und gelacht, alle zusammen, auf Kommando, es war Pflicht. HR hat uns abgehakt. Wirklich gelacht hat keiner. Außer Egon, der kam mit dem Eimer um die Ecke und hat uns dort stehen sehen."], m: 10, l: 10, a: 20, b: -5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Du arbeitest weiter. Später fragt HR, warum du so negativ bist.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_chantal_mac",
		sender: "Chantal (Marketing)", 
		senderId: "chantal_marketing",
		subj: "Mein Mac ist zu laaangsam!!! 😭",
		body: "Ich kann so nicht arbeiten! Wenn ich Spotify, Photoshop, 50 Chrome-Tabs und mein Aufbauspiel gleichzeitig offen habe, ruckelt die Maus! Ich brauche das größte MacBook, das es gibt! Das mit ALLEM drin! SOFORT! Sonst sag ich's dem CEO!",
		opts: [
			{ t: "Einfach bestellen", r: "Fünftausend Euro Budget für eine Maschine, die Filmstudios rendern könnte. Chantal wird damit Bilder verkleinern. Aus dem Controlling kommt eine Mail mit deinem Namen in der Betreffzeile.", d: ["Mit allem drin", "Chantal das größte MacBook bestellt, das es gibt, fünftausend Euro, ihre Maus hat geruckelt. Sie macht damit Bilder kleiner. Vom Controlling kam eine Mail. In der Betreffzeile steht mein Name, sonst nichts, nur ein Fragezeichen."], m: 5, l: 10, a: -10, b: 20 },
			{ t: "Task-Manager aufräumen", r: "Du schließt das Aufbauspiel und 48 Chrome-Tabs. Der Rechner läuft wieder flüssig. Chantal schmollt, als hättest du ihr ein Haustier weggenommen.", d: ["Die kleine Stadt", "Auf Chantals Mac 48 Tabs geschlossen und ein Aufbauspiel, jetzt läuft er wieder. Sie schmollt. In dem Spiel hatte sie eine Stadt, mit Krankenhaus. Ich habe sie noch gesehen, bevor das Fenster zuging, dort war gerade Abend."], m: 5, l: -5, a: 5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_legal_warning",
		sender: "Kanzlei Abmahn & Söhne", 
		senderId: "law_firm",
		subj: "ABMAHNUNG: Urheberrechtsverletzung",
		body: "Sehr geehrte Damen und Herren, über Ihren Anschluss wurde gestern der Film 'Explosionen 7 - Diesmal wird es persönlich' illegal getauscht. Wir fordern 900€ oder wir verklagen Sie auf Millionen.",
		opts: [
			{ t: "Die Logs prüfen", r: "Es war der Azubi Kevin. Du lässt ihn die 900€ vom Taschengeld zahlen. Lektion gelernt.", d: ["Explosionen 7", "Eine Kanzlei will 900 Euro, jemand hat über unseren Anschluss 'Explosionen 7' getauscht, und in den Logs steht Kevin. Er zahlt es vom Taschengeld. Er hat dann noch gefragt, ob er mir wenigstens das Ende erzählen darf."], m: 10, l: -10, a: 0, b: -5 },
			{ t: "Sofort alle Spuren löschen", r: "Du löscht die Beweise. Jetzt haftet die Firma, weil kein Täter ermittelt werden kann. Der Chef muss zahlen und tobt.", d: ["Im Papierkorb", "Alle Spuren gelöscht, eine Kanzlei hatte wegen eines Films geschrieben, 'Explosionen 7', getauscht über unseren Anschluss. Jetzt haftet die Firma. Der Chef tobt. Im Papierkorb lag noch ein Ordner, 'Spuren', den habe ich auch geleert."], m: 5, l: 0, a: 10, b: 30 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_heating_war",
		sender: "Alle (Verteiler)", 
		senderId: "all_staff_list",
		subj: "HEIZUNG AUF 5!!!",
		body: "Mir ist kalt! Ich habe die Heizung jetzt auf 5 gedreht und den Knauf abgebrochen, damit es so bleibt! Wer das Fenster aufmacht, fängt sich eine! LG, Frau Frost (aus der Buchhaltung)",
		opts: [
			{ t: "In Badehose arbeiten", r: "Du erscheinst in Badehose. Bei 35 Grad Innentemperatur ist das kein Stilbruch mehr, sondern Notwehr. Frau Frost würdigt dich keines Blickes, die Kollegen keines Kommentars. Man hat sich hier an vieles gewöhnt.", d: ["In Badehose", "Frau Frost aus der Buchhaltung hat die Heizung auf fünf gedreht und den Knauf abgebrochen, da habe ich in Badehose gearbeitet. Es waren 35 Grad. Niemand hat etwas gesagt. Mein Hausausweis hing an der Kordel."], m: 2, l: 10, a: 10, b: 5 },
			{ t: "Fenster heimlich öffnen", r: "Du öffnest das Fenster einen Spalt, wenn Frau Frost am Kopierer steht, und schließt es, bevor sie zurück ist. Ein Guerilla-Lüftungsprogramm. Sie ahnt etwas - ihr Nies-Timing ist zu präzise.", d: ["Einen Spalt", "Immer wenn Frau Frost am Kopierer stand, habe ich das Fenster einen Spalt aufgemacht, sie hat die Heizung auf fünf gedreht und den Knauf abgebrochen. Sie ahnt etwas. Beim letzten Mal stand sie dort, und der Kopierer war gar nicht an."], m: 5, l: 5, a: 5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_chain_letter",
		blockStory: "path_bernd_snitch",
		sender: "Bernd (Vertrieb)", 
		senderId: "bernd_sales",
		subj: "FWD: FWD: Unbedingt lesen sonst Unglück!!!",
		body: "Das ist der Geist des toten Servers! 👻 Schicke diese Mail an 10 Kollegen, oder dein WLAN wird für immer langsam sein! Ignorier das nicht, meinem Cousin ist das passiert!!!",
		opts: [
			{ t: "Bernd sperren", r: "Du sperrst Bernds Weiterleitungen mit einer Filterregel, die du 'Geisteraustreibung' nennst. Sein Cousin mit dem langsamen WLAN wird als Warnung in Erinnerung bleiben. Als Warnung wovor, weiß niemand.", d: ["Geisteraustreibung", "Von Bernd aus dem Vertrieb kam wieder ein Kettenbrief, diesmal mit dem Geist eines toten Servers. Seine Weiterleitungen sind jetzt gesperrt. Die Regel heißt 'Geisteraustreibung'. Gleich darauf ging auf dem Flur das Licht aus. Es war Egon, mit einer Leiter."], m: 5, l: 0, a: 0, b: 0 },
			{ t: "An Alle weiterleiten", r: "Du leitest den Fluch pflichtschuldig an alle weiter. Fünfhundert Postfächer, ein ächzender Mailserver, drei Abwesenheitsnotizen, die einander in Endlosschleife antworten. Der Geist des toten Servers ist real geworden.", d: ["Der tote Server", "Den Kettenbrief von Bernd an alle weitergeleitet, sonst wird mein WLAN für immer langsam. Jetzt ist es langsam. Drei Abwesenheitsnotizen antworten einander, seit Stunden, und zwei davon klingen schon ganz vertraut miteinander."], m: 2, l: 0, a: 20, b: 20 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_bonus_fail",
		sender: "Der Vorstand", 
		senderId: "the_board",
		subj: "WICHTIG: Ihr diesjähriger Bonus",
		body: "Liebe Mitarbeiter, aufgrund des Rekordumsatzes haben wir beschlossen, Ihnen etwas zurückzugeben! Statt einer langweiligen Geldprämie erhält jeder von Ihnen... einen Gutschein für 5% Rabatt in der Kantine (gültig nur Montags)! Danke für Ihren Einsatz!",
		opts: [
			{ t: "Mail ausdrucken & verbrennen", r: "Das kleine Feuer im Mülleimer wärmt dein kaltes Herz. Der Rauchmelder schweigt solidarisch. Manche Mails kann man nur so beantworten.", d: ["Fünf Prozent, nur montags", "Der Bonus vom Vorstand ist ein Gutschein für die Kantine, fünf Prozent, gültig montags. Ich habe die Mail ausgedruckt und im Mülleimer verbrannt. Es war ein kleines Feuer. Holger hat die Hände darübergehalten und ist dann seine holen gegangen."], m: 5, l: 5, a: -5, b: 0 },
			{ t: "Dankesmail schreiben", r: "Du schleimst dich ein. Die Kollegen nennen dich 'Verräter', aber der Chef merkt es sich positiv.", d: ["Danke für den Gutschein", "Dem Vorstand für den Bonus gedankt, das ist ein Gutschein für die Kantine, fünf Prozent, nur montags. Verräter, sagen die Kollegen. Der Chef hat es sich gemerkt. Auf meinem Stuhl lag dann eine Serviette, gefaltet wie ein Orden."], m: 2, l: 0, a: 10, b: -10 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_phish_iphone",
		sender: "Amaz0n-Gewinnspiel-Official", 
		senderId: "prize_draw_scam",
		subj: "HERZLICHEN GLÜCKWUNSCH! Neues iPhone PRO MAX gewonnnen!!!",
		body: "Sehr geehrter Kunde. Du wurdest ausgewählt! Klicke HIER um dein brandneues iPhone PRO MAX (Titan-Edition) sofort zu erhalten! Nur noch 5 Minuten gültig! 📱🎁",
		opts: [
			{ t: "Als Phishing melden", r: "Die IT antwortet: 'Gut gemacht, Müller. Sie haben als einziger nicht geklickt.' Ein Fleißsternchen im System.", d: ["Als Einziger", "Ich bin der Einzige im Haus, der nicht auf das iPhone geklickt hat, es war ein Phishing-Test. 'Gut gemacht, Müller', schreibt die IT. Ich habe eine Weile überlegt, wer das gewesen sein kann. Die IT bin ja ich, und Kevin schreibt nicht so."], m: 2, l: 0, a: -5, b: -10 },
			{ t: "KLICKEN! Her damit!", r: "Ein Fenster poppt auf: 'DIES WAR EIN PHISHING-TEST DER IT! SIE SIND DURCHGEFALLEN!' Du musst jetzt ein 20 Minuten langes Security-Video gucken. Dein Tag ist gelaufen.", d: ["Titan-Edition", "Ein iPhone aus Titan, nur noch fünf Minuten gültig, und ich habe geklickt. Es war ein Phishing-Test. Dafür gab es ein Video über Sicherheit, zwanzig Minuten, darin klickt ein Mann auf alles. An einer Stelle konnte ich ihn verstehen."], m: 20, l: -10, a: 50, b: 20 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_cleaner_fridge",
		sender: "Reinigungs-Team", 
		senderId: "cleaning_team",
		subj: "Kühlschrank Ebene 3 (DRINGEND)",
		body: "Wir weigern uns, den Kühlschrank im 3. Stock zu öffnen. Da drin ist eine Tupperdose, die... atmet. Es wachsen bereits Pilze aus der Dichtung. Wenn das heute niemand entfernt, rufen wir den Kammerjäger (auf Kosten der Abteilung)!",
		opts: [
			{ t: "Mutig entsorgen", r: "Du öffnest die Dose. Der Gestank ist so bestialisch, dass du dich fast übergeben musst. Du bist für den Rest des Tages grün im Gesicht. Aber die Gefahr ist gebannt.", d: ["Die Dose, die atmet", "Eine Dose aufgemacht, die im Kühlschrank im dritten Stock geatmet hat, das Reinigungs-Team wollte nicht. Ich bin noch immer grün. Frau Elster stand schon im Aufzug, sah mich kommen und ist zu Fuß gegangen."], m: 5, l: -5, a: 20, b: 0 },
			{ t: "Kühlschranktür versiegeln", r: "Du klebst die Tür einfach zu und schreibst 'DEFEKT' drauf. Problem für die Ewigkeit konserviert.", d: ["Defekt", "Den Kühlschrank im dritten Stock zugeklebt, laut Reinigungs-Team atmet dort eine Tupperdose. 'DEFEKT' steht jetzt auf der Tür. Ich habe noch kurz das Ohr darangehalten. Ich nehme an, das war der Kompressor."], m: 5, l: 5, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Nicht dein Essen, nicht dein Pilz.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_thought_parking",
		sender: "Du (Gedanken)", 
		senderId: "your_own_thoughts",
		subj: "Falschparker auf Parkplatz 42",
		body: "Du schaust aus dem Fenster. Ein fetter, neuer Porsche SUV steht quer auf DEINEM Parkplatz! Dreistigkeit siegt?!",
		opts: [
			{ t: "Scheibenwischer hochklappen", r: "Ein kleiner, passiv-aggressiver Racheakt. Fühlt sich gut an und keiner hat's gesehen.", d: ["Auch den hinten", "Auf meinem Parkplatz stand ein Porsche, quer, und ich bin hinuntergegangen und habe ihm die Scheibenwischer hochgeklappt. Auch den hinten. Gesehen hat es keiner. Ich habe dann noch so getan, als suchte ich meinen Schlüssel."], m: 5, l: 0, a: -10, b: 0 },
			{ t: "Abschleppdienst rufen!", r: "Der Abschlepper kommt und zieht den Porsche weg. Du fühlst Genugtuung. 10 Min später brüllt der CEO: 'WER HAT MEINEN LEIHWAGEN ABSCHLEPPEN LASSEN?!' Oh Mist...", d: ["Parkplatz 42", "Einen Porsche abschleppen lassen, er stand quer auf meinem Parkplatz. Er hing sehr schön am Haken. Zehn Minuten später brüllte der Chef, wer das war, es ist sein Leihwagen. Ich habe bei der Suche geholfen, mit Block und Stift."], m: 10, l: 0, a: 50, b: 80 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_chantal_printername",
		sender: "Chantal (Marketing)", 
		senderId: "chantal_marketing",
		subj: "Brainstorming: Name für den Drucker 🖨️✨",
		body: "Heeey Team! Wir wollen den Druckern 'Persönlichkeit' geben! Bitte kommt alle in den Meetingraum 'Unicorn' und bringt Ideen mit! Es gibt vegane Kekse (aus Sägemehl)!",
		opts: [
			{ t: "Hingehen & 'Drucki McDruckface' vorschlagen", r: "Alle starren dich an. Chantal findet es 'uninspiriert'. Du hast 15 Minuten Lebenszeit verschwendet.", d: ["Vegane Kekse", "'Drucki McDruckface' war mein Vorschlag, Chantal will, dass die Drucker Persönlichkeit bekommen. Alle haben mich angestarrt. Zu essen gab es vegane Kekse, und beim Hineinbeißen roch es nach Regal."], m: 15, l: 10, a: 15, b: 0 },
			{ t: "'Papierstau-Paulus' vorschlagen", r: "Deine E-Mail wird ignoriert, aber du musstest wenigstens nicht aufstehen.", d: ["Papierstau-Paulus", "Chantal sucht einen Namen für den Drucker, und ich habe ihr 'Papierstau-Paulus' geschickt. Es kam nichts zurück. Ich habe ihn dann selbst so angesprochen, im Vorbeigehen. Er hat sofort Papier gestaut."], m: 2, l: 5, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_gdpr_request",
		sender: "Ehemaliger Mitarbeiter (via Anwalt)", 
		senderId: "former_employee",
		subj: "DSGVO Auskunft Art. 15",
		body: "Hiermit fordere ich Sie auf, mir binnen Frist ALLE Daten zu senden, die Sie über mich gespeichert haben. Auch Chat-Logs und interne Notizen!",
		opts: [
			{ t: "Standard-Textbaustein senden", r: "Du schickst ein nichtssagendes PDF: 'Wir haben leider keine relevanten Daten mehr'. Er gibt Ruhe. Bürokratie besiegt.", d: ["Ein PDF mit einem Satz", "Da ist leider nichts mehr, habe ich einem früheren Kollegen geschrieben, er wollte per Anwalt alles, was wir über ihn gespeichert haben. Er gibt Ruhe. In der Teeküche steht noch sein Becher, mit seinem Namen darauf."], m: 2, l: 5, a: -5, b: -5 },
			{ t: "Wirklich alles senden, auch die Chat-Logs", r: "Du schickst ihm wirklich alles. Auch die Logs, wo der Chef ihn 'Niete' nennt. Er verklagt die Firma wegen Mobbing. Der Chef tobt.", d: ["Auch die Chat-Logs", "Einem Ehemaligen alles geschickt, was wir über ihn haben, so wollte es sein Anwalt, auch die Chats, in denen der Chef ihn 'Niete' nennt. Er verklagt uns. Der Chef tobt. Ich habe nachgesehen, was in den Chats über mich steht, und das Fenster wieder geschlossen."], m: 10, l: -10, a: 20, b: 60 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_xmas_vote",
		sender: "Betriebsrat (Umfrage)", 
		senderId: "works_council_survey",
		subj: "Weihnachtsfeier: Bowling oder Oper?",
		body: "Liebe Kollegen, für die diesjährige Feier haben wir zwei Optionen: \n1. 'Cosmic Bowling' (mit Schwarzlicht und Dosenbier) \n2. 'Die Zauberflöte' (3,5 Stunden, Anzugpflicht). \nBitte abstimmen!",
		opts: [
			{ t: "Reply-All: 'Saufen!'", r: "Egon antwortet: 'Mein Mann!'. Der Chef mahnt dich ab wegen 'unprofessioneller Kommunikation'.", d: ["Mein Mann", "'Saufen!' An alle, der Betriebsrat hatte gefragt, ob wir zur Weihnachtsfeier zum Bowling gehen oder in die Oper. Vom Chef kam eine Abmahnung. Von Egon kam 'Mein Mann!'. Er hat sich die Abmahnung kopiert, sie hängt jetzt in seiner Werkstatt."], m: 2, l: 0, a: 10, b: 15 },
			{ t: "Team 'Bowling'", r: "Du stimmst für Bowling. Die IT jubelt geschlossen, während Chantal vorrechnet, was Leihschuhe mit ihrem Sozialleben anrichten. Der Abend verspricht Dosenbier und Drama - die verlässlichste Kombination des Firmenkalenders.", d: ["Dosenbier und Schwarzlicht", "Für die Weihnachtsfeier auf Bowling gestimmt. Die IT hat gejubelt, das sind Kevin und ich. Chantal hat Bedenken, in den Leihschuhen waren schon andere Leute. Ich habe sie gefragt, wie das in der Oper mit den Sesseln ist."], m: 2, l: 5, a: -5, b: 0 },
			{ t: "Team 'Oper'", r: "Du stimmst für Kultur. Niemand mag dich mehr. Kevin nennt dich 'Streber'.", d: ["Die Zauberflöte", "Dreieinhalb Stunden Oper, dafür habe ich gestimmt, es ging um die Weihnachtsfeier. Kevin nennt mich Streber. Am Kopierer hat hinter mir jemand die Königin der Nacht gepfiffen, jeder Ton saß, und als ich mich umdrehte, wollte es keiner gewesen sein."], m: 2, l: 0, a: 5, b: 5 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Dir egal. Hauptsache es gibt Essen.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_egon_ball",
		sender: "Hausmeister Egon", 
		senderId: "egon_caretaker",
		subj: "Fundsache: Roter Ball",
		body: "Moin. Hab beim Fegen so nen roten Knet-Ball gefunden. Klebt unterm Heizkörper im Flur. Vermisst den wer? Wenn nicht, kriegt ihn mein Dackel.",
		opts: [
			{ t: "'Gönn ihn dem Dackel.'", r: "Egon freut sich: 'Der Waldi dankt!'. Du hast ein gutes Werk getan. Der Dackel liebt dich jetzt.", d: ["Der Waldi dankt", "Egon hat beim Fegen einen roten Knetball gefunden, unter einem Heizkörper, es war meiner. Ich habe ihn dem Dackel gegönnt. Der kam später selbst vorbei und hat ihn mir gezeigt. Er ist jetzt etwas kleiner, der Ball."], m: 2, l: 5, a: 0, b: 0 },
			{ t: "'MEINER! Ich hol ihn ab!'", loot: "stressball", r: "Du rennst schnell runter zu Egon, bevor der Hund zuschnappt. Der Ball ist voller Staub, aber noch gut.", d: ["Schneller als der Dackel", "Zu Egon hinuntergerannt, er hatte meinen roten Stressball gefunden und wollte ihn seinem Dackel geben. Ich war zuerst da. Er ist voller Staub. Der Dackel hat mir nachgesehen, bis zur Treppe, und ich habe den Ball in die Tasche gesteckt."], m: 5, l: 0, a: -5, b: 0, },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Der Ball verschwindet im Dackel. Chance vertan.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_vacation_denied",
		sender: "HR (Automated)", 
		senderId: "hr_automated",
		subj: "Ihr Urlaubsantrag für übernächsten Sommer",
		body: "Status-Update zu Ihrem Antrag 'Sommerurlaub': ABGELEHNT. \nBegründung: 'Zu dieser Zeit könnte theoretisch ein Server ausfallen. Wir brauchen Sie stand-by.'",
		opts: [
			{ t: "Krankenschein planen", r: "Wenn du nicht frei kriegst, bist du halt 'krank'. Du grinst böse und planst deinen 'Husten'.", d: ["Schon einmal geübt", "Mein Urlaub im übernächsten Sommer ist abgelehnt, da könnte theoretisch ein Server ausfallen. Also werde ich dann krank. Den Husten habe ich schon einmal geübt, in der Teeküche, und Gabi hat mir ein Bonbon gegeben."], m: 5, l: 10, a: -10, b: 0 },
			{ t: "Stillschweigend hinnehmen", r: "Du starrst die Wand an. Die Wand starrt zurück. Deine Seele stirbt ein wenig.", d: ["Eine Insel an der Wand", "Kein Urlaub im übernächsten Sommer, theoretisch könnte da ein Server ausfallen. Ich habe die Wand angesehen. Neben dem Lichtschalter ist ein Fleck, der hat die Form einer Insel, und links hat sie eine kleine Bucht."], m: 2, l: 0, a: 10, b: -5, },
			{ t: "Widerspruch einlegen", r: "Du schreibst eine zweiseitige Mail mit Gesetzes-Auszügen. HR antwortet nicht, aber du fühlst dich im Recht.", d: ["Absatz drei", "Zwei Seiten an HR geschrieben, mit Paragrafen, sie lehnen meinen Urlaub im übernächsten Sommer ab. Es kam nichts. Ich habe es mir dann selbst vorgelesen, laut, und bei Absatz drei mit der Hand auf den Tisch geschlagen."], m: 15, l: -10, a: 20, b: 10 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_chantal_cat",
		sender: "Chantal (Marketing)", 
		senderId: "chantal_marketing",
		subj: "Katzen-Content für die Website? 😻",
		body: "Heeeey! Ich habe meine Katze 'Prinzessin' als Firmen-Maskottchen fotografiert! Sie sitzt auf einem Server im Rack! Ist das nicht cute?! Soll ich das live stellen?",
		opts: [
			{ t: "NEIN! Statische Aufladung!", r: "Du rennst hin. Katze weg, aber Server voller Haare. Chantal schmollt: 'Du hasst Tiere!'", d: ["Prinzessin im Rack", "Chantals Katze saß auf einem Server, im Rack, für ein Foto, und ich bin gerannt. Statische Aufladung. Ich hasse Tiere, sagt Chantal. Prinzessin ging sehr langsam hinaus, und der Server hat jetzt ein Fell."], m: 5, l: 0, a: 10, b: 0 },
			{ t: "'Klar, sieht super aus!'", r: "Das Bild geht viral. 'Firma setzt auf Cat-Content'. Kunden finden es unprofessionell, aber der Traffic steigt massiv. Der Chef ist verwirrt.", d: ["Cat-Content", "Auf der Website der Firma ist jetzt Chantals Katze, sie sitzt auf einem Server, und ich fand, das sieht super aus. Es geht viral. Die Kunden sind irritiert. Der Chef hat mich gefragt, was das Tier bei uns verdient."], m: 2, l: 10, a: -5, b: 20 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Sie lädt es einfach hoch. Der Server überhitzt kurz darauf wegen Katzenhaaren im Lüfter. Du musst es später fixen.", m: 2, l: 0, a: 0, b: 20, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_ticket_rating",
		sender: "IT-Support (Ticket-Bot)", 
		senderId: "ticket_bot",
		subj: "Bitte bewerten Sie Ihre Lösung",
		body: "Sie haben das Ticket 'PC brennt' geschlossen. Wie zufrieden waren Sie mit Ihrer eigenen Leistung? \n(Stern 1-5)",
		opts: [
			{ t: "Mir selbst 1 Stern geben", r: "Du bist ehrlich zu dir selbst. Das war ziemlicher Pfusch. Aber immerhin brennt es nicht mehr.", d: ["Ein Stern", "Wie zufrieden ich mit mir bin, wollte das System wissen, es ging um einen PC, der gebrannt hat. Einen Stern. Dann öffnete sich ein Feld, was man besser machen könnte. Ich habe hineingeschrieben: 'Früher kommen.'"], m: 2, l: 0, a: 5, b: 0 },
			{ t: "Mir selbst 5 Sterne geben", r: "Du klopfst dir selbst auf die Schulter. 'Guter Mann, dieser Müller.' Das System speichert: 'Exzellenter Mitarbeiter'.", d: ["Fünf Sterne", "Mir selbst fünf Sterne gegeben, für das Ticket 'PC brennt', das System hatte gefragt. Es war begeistert. Ob ich mich weiterempfehlen würde, wollte es dann noch wissen, von null bis zehn, und da habe ich eine Sieben genommen."], m: 2, l: 5, a: -5, b: 0 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_ceo_blockchain",
		sender: "Dr. Wichtig", 
		senderId: "boss",
		subj: "Idee: Blockchain-Kaffeemaschine",
		body: "Müller! Ich habe gelesen, Blockchain ist die Zukunft. Bauen Sie das in die Kaffeemaschine ein! Jeder Espresso soll als NFT gemintet werden! Deadline: Morgen!",
		opts: [
			{ t: "'Geniale Idee, wird umgesetzt!'", r: "Du klebst einfach einen Sticker 'Blockchain Certified' auf den Wassertank. Er merkt den Unterschied nicht, findet den Kaffee aber plötzlich 'dezentraler'.", d: ["Dezentraler Kaffee", "Auf dem Wassertank der Kaffeemaschine klebt jetzt 'Blockchain Certified', der Chef hatte davon gelesen und wollte es bis morgen. Er trank mit geschlossenen Augen. Dezentraler, sagt er. Den zweiten Aufkleber hat er für seinen Füller mitgenommen."], m: 2, l: 10, a: 0, b: 0 },
			{ t: "'Das ist technisch unmöglich.'", r: "Er nennt dich enttäuscht eine 'Innovationsbremse'. Das Wort setzt sich fest, und er wird es wieder benutzen.", d: ["Innovationsbremse", "Jeder Espresso ein NFT, das will der Chef, und ich habe ihm geschrieben, es ist technisch unmöglich. Ich bin eine Innovationsbremse. Im Aufzug sagte er es noch einmal, zu einem Mann, den ich nicht kenne, und der hat mich angesehen und genickt."],  m: 2, l: 0, a: 10, b: 10 },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Du tust so, als hättest du die Mail nie bekommen. Riskant. Wenn er morgen nachfragt, hast du ein echtes Problem.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
	{ 
		id: "mail_canteen_menu",
		sender: "Kantine (Newsletter)", 
		senderId: "canteen_newsletter",
		subj: "Speiseplan: 'Woche der Experimente'",
		body: "Mo: Grünkohl mit Nutella \nDi: Pizza 'Hawaii' (nur Ananas, kein Schinken) \nMi: Überraschungseintopf (Reste von Mo+Di) \nDo: Schnitzel (vegan, aus Pappe) \nFr: Fischstäbchen-Auflauf",
		opts: [
			{ t: "Fastenwoche planen", r: "Du beschließt, diese Woche nichts zu essen. Dein Magen knurrt alleine an diesem Gedanken.", d: ["Woche der Experimente", "Diese Woche faste ich, in der Kantine gibt es Grünkohl mit Nutella und danach Eintopf aus den Resten. Mein Magen knurrt schon vom Lesen. Holger ist aufgestanden und hat nachgesehen, ob der Server Geräusche macht."], m: 2, l: 0, a: 5, b: 0 },
			{ t: "Ausdrucken & Warnen", r: "Du hängst den Plan als Warnung im Flur auf. Du hast Leben gerettet.", d: ["Als Warnung", "Den Speiseplan der Kantine im Flur aufgehängt, als Warnung, es ist die 'Woche der Experimente': Grünkohl mit Nutella, Schnitzel aus Pappe. Viele blieben stehen. Kevin hat ein Foto gemacht und gefragt, ob man sich dafür anmelden muss."], m: 2, l: 0, a: 5, b: 0,  },
			{ t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
		]
	},
    {
        id: "mail_yogurt_1",
        sender: "Sandra (Buchhaltung)",
        senderId: "sandra_accounts",
        subj: "WER WAR DAS?!",
        body: "In meinem Joghurt ('Der Große Bauer', Erdbeer) steckt ein Löffel. Er ist halb leer. Wer macht sowas?! Ich rufe gleich die Polizei!",
        opts: [
            { t: "'Ich hatte Unterzucker.'", r: "Dein Geständnis hallt durch die Buchhaltung, Sandras Antwort ebenfalls. Aber irgendwo unter der Empörung registriert sie, dass du wenigstens dazu stehst. Das rettet dich vor der Polizei. Nicht vor der Rechnung.", d: ["Unterzucker", "Ich war es, habe ich Sandra geschrieben, in ihrem Joghurt steckte ein Löffel, und er war halb leer. Ich hatte Unterzucker. Man hörte sie durch die ganze Buchhaltung. Die Polizei ruft sie nun doch nicht. Den Löffel hat sie eingetütet."], m: 2, l: 0, a: 5, b: 0, nextEmail: "mail_yogurt_2" },
            { t: "'Das war der Putzmann.'", r: "Du beschuldigst den Putzdienst. Sandra glaubt es sofort und kündigt eine offizielle Beschwerde an. Jetzt hängt jemand Unschuldiges drin, und du musst das aufklären oder sehr gut verdrängen.", d: ["Der Putzmann", "Sandra aus der Buchhaltung sucht den, der ihren Joghurt gegessen hat, und ich habe gesagt, das war der Putzmann. Sie hat es sofort geglaubt. Er kam später mit dem Wagen vorbei und hat gegrüßt wie immer, und ich habe lange in eine Schublade gesehen."], m: 2, l: 0, a: -5, b: 10 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_yogurt_2",
        linked: true,
        sender: "Sandra (Buchhaltung)",
        senderId: "sandra_accounts",
        subj: "Re: WER WAR DAS?!",
        body: "Unterzucker?! Das war mein Mittagessen! Du schuldest mir einen Döner. Mit Schafskäse. Sofort.",
        opts: [
            { t: "Einen Döner anbieten", r: "Du sagst den Döner zu, mit Schafskäse, wie gefordert. Sandra bestätigt den Deal schriftlich und setzt eine Frist. Die Buchhaltung vergisst nichts, am wenigsten offene Forderungen.", d: ["Mit Schafskäse", "Sandra bekommt von mir einen Döner, mit Schafskäse, weil ich ihren Joghurt gegessen habe. Es war ein Erdbeerjoghurt. Sie hat es schriftlich bestätigt, mit Frist. Unten auf dem Blatt ist ein Feld für meine Unterschrift und eines für die Soße."], m: 2, l: 0, a: 5, b: -5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_noise_1",
        blockStory: "path_bernd_snitch",
        sender: "Bernd (Vertrieb)",
        senderId: "bernd_sales",
        subj: "Deine Musik...",
        body: "Moin, wir hören alle deinen 'Death Metal'-Mix durch die Kopfhörer. Könntest du das leiser machen? Meine Pflanzen gehen schon ein.",
        opts: [
            { t: "Die Musik lauter drehen", r: "Du drehst auf. Wenn schon alle mithören müssen, dann wenigstens mit anständigem Bass. Bernds Pflanzen lassen sichtbar die Blätter hängen. Vielleicht ist es Respekt.", d: ["Mehr Bass", "Bernd hört meinen Death Metal durch die Kopfhörer mit, und seine Pflanzen auch, und er wollte es leiser. Ich habe aufgedreht. Die Blätter hängen jetzt. Eine nickt ein wenig, aber nur bei den langsamen Stücken."], m: 2, l: 5, a: -10, b: 5, nextEmail: "mail_noise_2" },
            { t: "Die Musik leiser machen", r: "Du regelst runter und hörst ab jetzt in Zimmerlautstärke. Bernd bedankt sich mit einem Daumen über die Trennwand, seine Pflanzen erholen sich zusehends. Zufall, sicher.", d: ["Zimmerlautstärke", "Death Metal leiser gemacht, für Bernds Pflanzen, die sind davon eingegangen, sagt er. Es kam ein Daumen über die Trennwand. In Zimmerlautstärke klingt der Sänger wie jemand, der seinen Schlüssel sucht."], m: 2, l: 0, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_noise_2",
        blockStory: "path_bernd_snitch",
        linked: true,
        sender: "Bernd (Vertrieb)",
        senderId: "bernd_sales",
        subj: "Re: Deine Musik...",
        body: "Okay, das reicht. Ich habe gerade dein LAN-Kabel durchgeschnitten. Genieße die Stille.",
        opts: [
            { t: "Mist.", r: "Du sitzt vor einem Rechner ohne Netz und gibst dich betont gelassen. Bernd beobachtet dich über die Trennwand. Wer zuerst eine Regung zeigt, hat verloren. Du öffnest Solitär. Offline-Klassiker.", d: ["Solitär", "Bernd hat mein LAN-Kabel durchgeschnitten, wegen der Musik, und dann hat er mich über die Trennwand beobachtet. Ich habe mir nichts anmerken lassen. Drei Partien Solitär. Die Schere lag noch neben seiner Gießkanne."], m: 2, l: -5, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_bet_1",
        sender: "Kevin (Privat)",
        senderId: "kevin_private",
        subj: "Wettbüro eröffnet! 💰",
        body: "Hey Chef, wir wetten gerade, wann der neue Projektleiter seinen ersten Nervenzusammenbruch hat. Einsatz: 5€. Machst du mit?",
        opts: [
            { t: "Ich setze auf 'Niemals'", r: "Du setzt fünf Euro auf die seelische Stabilität eines Mannes, der Projektpläne nach Bauchgefühl einfärbt. Kevin antwortet nur mit einem einzelnen Fragezeichen. Notiert hat er den Einsatz trotzdem.", d: ["Fünf Euro auf Niemals", "Kevin nimmt Wetten an, wann der neue Projektleiter zusammenbricht, und ich habe fünf Euro auf 'Niemals' gesetzt. Von Kevin kam ein Fragezeichen. Der Mann färbt seine Pläne nach Gefühl ein, heute war alles lila."], m: 2, l: 0, a: 0, b: -5 },
            { t: "Ich setze auf 'Heute'", r: "Fünf Euro auf 'heute'. Der Mann hatte um neun Uhr bereits zwei Eskalationsmeetings und ein Zucken unter dem linken Auge. Das ist keine Wette mehr, das ist Insiderhandel.", d: ["Fünf Euro auf Heute", "Bei Kevin fünf Euro darauf gesetzt, dass der neue Projektleiter noch heute zusammenbricht. Er hatte schon zwei Eskalationsmeetings hinter sich. Unter dem linken Auge zuckt es. Ich habe ihn auf dem Flur gegrüßt, da zuckte es rechts."], m: 2, l: 5, a: -10, b: 5, nextEmail: "mail_bet_win" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_bet_win",
        linked: true,
        sender: "Kevin (Privat)",
        senderId: "kevin_private",
        subj: "GEWONNEN!",
        body: "Alter! Er hat gerade im Meeting geweint, weil der Beamer nicht ging! Du hast den Pott gewonnen! Hier sind 20€ (in Kantinen-Gutscheinen).",
        opts: [
            { t: "Das war leichter als gedacht.", r: "Zwanzig Euro in Kantinen-Gutscheinen, überreicht mit dem Respekt der gesamten Belegschaft. Du hast nicht geraten, du hast Berufserfahrung zu Geld gemacht. Der Unterschied ist wichtig.", d: ["Der Pott", "Die Wette gewonnen, der neue Projektleiter hat im Meeting geweint, weil der Beamer nicht ging. Zwanzig Euro, in Kantinen-Gutscheinen. Den Beamer habe ich ihm danach noch eingesteckt."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_plant_1",
        sender: "Gabi (Empfang)",
        senderId: "gabi_reception",
        subj: "Mein Bonsai 🌳",
        body: "Hat jemand meinen Bonsai gegossen? Er sieht so... braun aus. Und er riecht nach Kaffee.",
        opts: [
            { t: "Ich wollte nur helfen!", r: "Du gestehst und berufst dich auf den Nährstoffgehalt von Filterkaffee. Gabi hört sich das an, nickt sehr langsam und stellt den Bonsai demonstrativ außer deine Reichweite. Verhandlung beendet.", d: ["Filterkaffee", "Gestanden, dass Gabis Bonsai braun ist, weil ich ihn mit Kaffee gegossen habe. Darin sind Nährstoffe. Sie nickte sehr langsam. Der Bonsai steht jetzt auf dem Aktenschrank, und die Trittleiter hat sie in ihr Auto gelegt."], m: 2, l: 0, a: 0, b: 5, nextEmail: "mail_plant_2" },
            { t: "Ich war's nicht.", r: "Du bestreitest alles. Neben dem Bonsai steht dein Becher, mit deinem Namen darauf, in deiner Handschrift. Gabi schickt das Beweisfoto kommentarlos an den Empfangs-Verteiler.", d: ["Mein Becher daneben", "Jemand hat Gabis Bonsai mit Kaffee gegossen, und ich habe gesagt, ich war es nicht. Daneben stand mein Becher. Mit meinem Namen. Das Foto ging an den ganzen Empfang, und das ist zwar nur Gabi, aber sie hat es sich zweimal geschickt."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_plant_2",
        linked: true,
        sender: "Gabi (Empfang)",
        senderId: "gabi_reception",
        subj: "Re: Mein Bonsai 🌳",
        body: "Du hast ihn umgebracht! Das war ein Erbstück! Er war 40 Jahre alt! Du Monster!",
        opts: [
            { t: "Ups.", r: "Gabi spricht nicht mehr mit dir. Der Empfang, sonst deine verlässlichste Nachrichtenquelle, hat für dich ab sofort Sendepause. Du wirst den Flurfunk vermissen. Gabi vermisst den Bonsai mehr.", d: ["Vierzig Jahre", "Der Bonsai am Empfang war ein Erbstück und vierzig Jahre alt, bis ich ihm Kaffee gegeben habe. Gabi spricht nicht mehr mit mir. Ich ging viermal vorbei. Beim vierten Mal hat sie den Hörer abgenommen, es hatte gar nicht geklingelt."], m: 2, l: 5, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_cc_fail_1",
        sender: "Vertriebsleiter Markus",
        senderId: "markus_head_of_sales",
        subj: "Q3 Strategie (Top Secret)",
        body: "Hallo Team, hier ist der Plan, wie wir die Kunden über den Tisch ziehen. Bitte NICHT weiterleiten!",
        opts: [
            { t: "Reply All: 'Klingt illegal.'", r: "Du drückst auf 'Allen antworten'. Erst danach siehst du, wer alles in diesem Verteiler steckt: sämtliche Kunden, zwei Anwälte und eine Adresse, die mit 'presse@' beginnt. Markus ruft bereits an.", d: ["Streng geheim", "'Klingt illegal', an alle, Markus hatte seinen Plan verschickt, wie man die Kunden über den Tisch zieht. Im Verteiler waren die Kunden. Und zwei Anwälte. Und eine Adresse, die mit presse@ anfängt."], m: 2, l: 0, a: -5, b: 25, nextEmail: "mail_cc_fail_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 5, ignoreEmail: true }
        ]
    },
    {
        id: "mail_cc_fail_2",
        linked: true,
        sender: "Rechtsabteilung",
        senderId: "legal_department",
        subj: "SOFORTIGE VORLADUNG",
        body: "Herr Müller, erscheinen Sie sofort im Büro. Bringen Sie Ihren Anwalt mit. Und einen Karton für Ihre Sachen.",
        opts: [
            { t: "War schön mit euch.", r: "Du schreibst zurück, dass es schön war mit ihnen, und drückst auf Senden, bevor die Vernunft eingreifen kann. Die nächsten zwanzig Minuten starrst du auf das Postfach und wartest auf eine Antwort, die nicht kommt.", d: ["Nur welche mit Toner", "Vorladung in die Rechtsabteilung, mit Anwalt und einem Karton für meine Sachen. Es war schön mit euch, habe ich geantwortet. Zwanzig Minuten auf Antwort gewartet. Dann einen Karton gesucht. Im ganzen Haus gibt es nur welche mit Toner."], m: 5, l: -20, a: 30, b: 40 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_survey_1",
        sender: "HR Survey Bot",
        senderId: "hr_survey_bot",
        subj: "Mitarbeiterzufriedenheit",
        body: "Wie glücklich sind Sie auf einer Skala von 1 (Sehr) bis 10 (Extrem)?",
        opts: [
            { t: "Ich bin der glücklichste Mitarbeiter hier. 10!", r: "Du klickst die Zehn an und spürst dabei nichts. Der Bot bedankt sich mit einem animierten Konfettiregen. Ihr habt beide eure Rolle in diesem Theater verstanden.", d: ["Eine Zehn", "Wie glücklich ich bin, wollte ein Bot wissen, von sehr bis extrem, und ich habe die Zehn genommen. Es regnete Konfetti. Ich sah zu, bis es unten am Bildschirm angekommen war, und dann hatte ich noch elf offene Tickets."], l: 5, a: -5, b: 0, nextEmail: "mail_survey_2" },
            { t: "Ich warte immer noch auf den Termin des Betriebs-Therapeuten. 1!", r: "Das Formular lehnt deine Eingabe ab: 'Bitte wählen Sie einen Wert zwischen 1 (Sehr) und 10 (Extrem).' Unzufriedenheit ist in diesem System schlicht nicht vorgesehen. Das ist keine Panne, das ist Design.", d: ["Von sehr bis extrem", "Unzufrieden sein geht nicht, das Formular von HR nimmt nur Werte von sehr bis extrem glücklich. Ich habe es mit null versucht. Ich habe es mit einem Minus versucht. Auf den Termin beim Betriebs-Therapeuten warte ich weiter."], l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_survey_2",
        linked: true,
        sender: "HR Survey Bot",
        senderId: "hr_survey_bot",
        subj: "Danke!",
        body: "Toll! Da Sie so glücklich sind, haben wir Ihre Gehaltserhöhung gestrichen. Glückliche Mitarbeiter brauchen kein Geld!",
        opts: [
            { t: "Ich hasse euch.", r: "Du tippst die Antwort, liest sie zweimal und löschst sie wieder. Der Bot würde deinen Hass ohnehin nur als 'engagiertes Feedback' verbuchen. Fehlende Antworten wertet er übrigens als Zustimmung, das steht irgendwo im Kleingedruckten.", d: ["Zweimal gelesen", "Weil ich in der Umfrage so glücklich war, ist meine Gehaltserhöhung gestrichen. Ich habe eine Antwort geschrieben, drei Wörter, zweimal gelesen, gelöscht. Der Bot fragte dann, ob ich noch da bin."], m: 2, l: 0, a: 15, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_coffee_1",
        sender: "Küche",
        senderId: "kitchen",
        subj: "Kaffeemaschine DEFEKT",
        body: "Jemand hat Milch in den Wassertank gefüllt. Die Maschine macht jetzt Käse.",
        opts: [
            { t: "Ich trinke Tee.", r: "Du antwortest, dass du sowieso Tee trinkst. Drei Kollegen lesen das und schauen zu dir rüber, als hättest du gestanden, den Kaffee persönlich vergiftet zu haben. Dieses Misstrauen wird bleiben.", d: ["Ich trinke Tee", "Die Kaffeemaschine macht Käse, jemand hat Milch in den Wassertank gefüllt. Ich trinke ohnehin Tee, schrieb ich. Drei haben mich angesehen. Danach habe ich mir einen gemacht, aus Vorsicht. Er schmeckte nach Käse."], m: 2, l: 5, a: 5, b: 0 },
            { t: "Ich repariere das.", r: "Du zerlegst die Maschine, spülst den Tank dreimal durch und opferst zwei Küchenrollen. Nach zwanzig Minuten riecht es wieder nach Kaffee statt nach Frischkäse. Vor der Küche wartet bereits eine stille, dankbare Schlange.", d: ["Dreimal gespült", "Die Kaffeemaschine zerlegt, in ihrem Wassertank war Milch, und sie machte Käse. Dreimal gespült, zwei Küchenrollen. Als ich die Tür öffnete, standen sie auf dem Flur Schlange, elf Leute, ganz still, jeder mit einer Tasse."], m: 10, l: -10, a: -10, b: 0, nextEmail: "mail_coffee_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_coffee_2",
        linked: true,
        sender: "Alle Kollegen",
        senderId: "all_colleagues",
        subj: "DANKE!!",
        body: "Du bist unser Held! Der Kaffee fließt wieder! Wir würden dir ein Denkmal bauen, haben aber kein Budget.",
        opts: [
            { t: "Gern geschehen.", r: "Du winkst bescheiden ab und nimmst den Dank mit einer Gelassenheit entgegen, die du nicht ganz empfindest. Für ungefähr eine Stunde bist du der beliebteste Mensch im Gebäude. Das Hoch hält bis zum nächsten Ticket.", d: ["Eine Stunde beliebt", "Weil die Kaffeemaschine keinen Käse mehr macht, bin ich ein Held, das stand in der Mail, an alle, für ein Denkmal fehlt das Geld. Ich habe abgewinkt. Das ging ungefähr eine Stunde. Dann war das Papier im Drucker aus."], m: 2, l: 10, a: -20, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_lottery_1",
        sender: "Tippgemeinschaft",
        senderId: "lottery_syndicate",
        subj: "Jackpot 90 Millionen!",
        body: "Wir sammeln für den Eurojackpot. 10€ Einsatz. Wenn wir gewinnen, kündigen wir alle!",
        opts: [
            { t: "Mit 10€ einsteigen", r: "Du legst zehn Euro in die Kaffeekasse der Träume. Einen Nachmittag lang gehört dir ein Neuntel von neunzig Millionen samt der Fantasie, die Kündigung per Konfettikanone einzureichen. Günstiger ist Hoffnung nicht zu haben.", d: ["Ein Neuntel", "Zehn Euro in die Tippgemeinschaft eingezahlt, neunzig Millionen, wir sind zu neunt. Ich habe ausgerechnet, was die Konfettikanone kosten darf, mit der ich kündige. Holger will ein Boot. Er wird schon auf der Drehtür seekrank."], m: 2, l: 5, a: 0, b: 0, nextEmail: "mail_lottery_2" },
            { t: "Glücksspiel ist Sünde.", r: "Du lehnst ab und behältst deine zehn Euro. Statistisch die einzig vernünftige Entscheidung. Die Kollegen nennen dich dafür bis auf Weiteres 'Herr Sparkasse'.", d: ["Herr Sparkasse", "Nicht mitgetippt, es ging um neunzig Millionen, und ich habe meine zehn Euro behalten. Herr Sparkasse nennen sie mich jetzt. In der Kaffeekasse fand ich dann einen Zettel, ob ich dort auch Zinsen zahle."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_lottery_2",
        linked: true,
        sender: "Tippgemeinschaft",
        senderId: "lottery_syndicate",
        subj: "Ergebnis...",
        body: "Wir haben gewonnen! Und zwar... 12,50€. Jeder bekommt 40 Cent zurück. Wir bleiben wohl doch alle hier. Arbeitet weiter.",
        opts: [
            { t: "Na toll.", r: "Vierzig Cent Gewinn. Du spendest sie der Tippgemeinschaft als Startkapital für nächste Woche. Im Flur hängt noch der Zettel mit der Aufteilung der Millionen, jemand hatte schon Umzugskartons organisiert. Montag spielt ihr wieder.", d: ["Vierzig Cent", "Wir haben im Lotto gewonnen, 12,50 Euro, das sind vierzig Cent für jeden. Ich habe meine gleich wieder eingezahlt. Auf dem Flur hängt noch der Zettel, wer wie viele Millionen bekommt, und davor stehen drei Umzugskartons, einer schon beschriftet."], m: 2, l: -5, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_borrow_1",
        sender: "Chantal (Marketing)",
        senderId: "chantal_marketing",
        subj: "Tacker ausgeliehen",
        body: "Hii, hab mir kurz deinen Tacker geborgt. Meiner ist... irgendwie explodiert. Bringe ihn gleich zurück!",
        opts: [
            { t: "Das war gestern!", r: "Du korrigierst den Zeitrahmen: 'Kurz' war gestern Vormittag. Chantal schickt drei zerknirschte Emojis und verspricht die Rückgabe 'gleich nach dem Meeting'. Welches Meeting, bleibt offen.", d: ["Nach dem Meeting", "'Kurz' war gestern, habe ich Chantal geschrieben, sie hat sich meinen Tacker geborgt. Drei zerknirschte Gesichter kamen zurück. Nach dem Meeting bringt sie ihn. Sie saß dabei am Fenster und lackierte sich die Nägel."], m: 2, l: 0, a: 5, b: 0, nextEmail: "mail_borrow_2" },
            { t: "Behalt ihn.", r: "Du schenkst ihr den Tacker offiziell. Er war ein Werbegeschenk, du hast ihn nie benutzt, und Großzügigkeit ist günstiger als jede weitere Mail in diesem Thread.", d: ["Den Tacker verschenkt", "Meinen Tacker Chantal geschenkt, ihrer ist explodiert, und ich habe ihn nie benutzt. Er war von einer Messe. Danach hatte ich drei Seiten, die zusammengehören, und habe sie mit einem Kabelbinder verbunden."], m: 2, l: 5, a: 0, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_borrow_2",
        linked: true,
        sender: "Chantal (Marketing)",
        senderId: "chantal_marketing",
        subj: "Re: Tacker ausgeliehen",
        body: "Ups... 😬 Er ist mir ins Klo gefallen. Sorryyy! Ich kauf dir einen neuen! (Irgendwann)",
        opts: [
            { t: "Atmen...", r: "Du atmest ein und zählst bis zehn. Es war nur ein Tacker, sagst du dir. Es geht ums Prinzip, sagt etwas anderes in dir. Auf deiner inneren Liste rückt Chantal einen Platz nach oben.", d: ["Bis zehn", "Chantal ist mein Tacker ins Klo gefallen, sie schreibt es mit einem Smiley. Ich habe bis zehn gezählt. Sie kauft mir einen neuen, irgendwann. Egon kam gegen Abend mit einer Zange vom WC und fragte, wem das gehört."], m: 2, l: 0, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_cleaner_1",
        sender: "Olga (Reinigung)",
        senderId: "olga_cleaning",
        subj: "Stecker gezogen",
        body: "Hallo, ich musste Staubsaugen. Habe den Stecker von dem lauten Kasten mit den vielen Lichtern gezogen. Ist jetzt schön leise. Hoffe okay?",
        opts: [
            { t: "Lauf zum Serverraum!", r: "Du rennst los. Auf halber Strecke rechnest du durch, was alles an diesem 'lauten Kasten mit den vielen Lichtern' hängt. Die Antwort lautet: alles. Olga grüßt freundlich, als du vorbeistürmst.", d: ["Schön leise", "Olga hat gesaugt und dafür den lauten Kasten mit den vielen Lichtern ausgesteckt, und ich bin gerannt. An dem Kasten hängt alles. Sie grüßte freundlich. In der Steckdose war dann ein Staubsauger, und er lief einwandfrei."], m: 5, l: -10, a: 20, b: 10, nextEmail: "mail_cleaner_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Wahrscheinlich war es nur die Kaffeemaschine.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_cleaner_2",
        linked: true,
        sender: "System Alert",
        senderId: "system_alert",
        subj: "CRITICAL FAILURE",
        body: "Server 'BACKUP_MASTER' nicht erreichbar. Uptime: 0 Sekunden. Datenverlust droht.",
        opts: [
            { t: "Weinen.", r: "Du sitzt einen Moment ganz still. Dann beginnt die Routine: Backup einspielen, Dienste hochfahren, beten. Olga saugt derweil seelenruhig den Flur. Sie hat von allen Beteiligten den besten Tag.", d: ["Olga saugt", "Der Server mit den Backups war aus, Olga hatte die Steckdose gebraucht. Ich saß einen Moment ganz still. Dann habe ich alles wieder hochgefahren, Dienst für Dienst. Um mich herum wurde gesaugt, einmal hob ich die Füße."], m: 5, l: -20, a: 20, b: 20 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_ceo_scam_1",
        sender: "Dr. Wlchtig (CEO)",
        senderId: "ceo_impostor",
        subj: "Dringende Überweisung",
        body: "Hallo Herr Müller, ich sitze in einem geheimen Meeting. Bitte kaufen Sie sofort 10x 100€ Apple Gift Cards und schicken Sie mir die Codes. Sagen Sie niemandem etwas!",
        opts: [
            { t: "'Netter Versuch.'", r: "Ein CEO, der im 'geheimen Meeting' sitzt, Geschenkkarten bestellt und dabei den eigenen Namen falsch schreibt. Du tippst zwei Wörter und drückst Senden. Manche Antworten schreiben sich von selbst.", d: ["Dr. Wlchtig", "Der Chef sitzt in einem geheimen Meeting und braucht Geschenkkarten für tausend Euro, schreibt er, unterschrieben mit 'Dr. Wlchtig'. Netter Versuch, habe ich geantwortet. Der echte ging gerade über den Flur und suchte die Toilette."], m: 2, l: 0, a: -5, b: 5, nextEmail: "mail_ceo_scam_win" },
            { t: "Alles klar, Chef! Die Codes kommen gleich", r: "Du stehst zwanzig Minuten an der Tankstelle und kaufst Geschenkkarten für tausend Euro. Der Verkäufer schaut dich an, als wolle er etwas sagen, sagt dann aber nichts. Hätte er mal.", d: ["An der Tankstelle", "Zehn Geschenkkarten an der Tankstelle gekauft, für tausend Euro, der Chef brauchte die Codes, streng geheim. Der Verkäufer wollte etwas sagen. Er hat es dann gelassen und mir einen Kaugummi dazugelegt."], m: 5, l: 0, a: 5, b: 5, nextEmail: "mail_ceo_scam_fail" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 0, ignoreEmail: true }
        ]
    },
    {
        id: "mail_ceo_scam_fail",
        linked: true,
        sender: "Dr. Wichtig",
        senderId: "boss",
        subj: "FWD: Dringende Überweisung",
        body: "Warum bucht die Buchhaltung 1000€ von Ihrer Kostenstelle ab?! Kommen Sie in mein Büro. Sofort.",
        opts: [
            { t: "Oh nein.", r: "Die Gutschein-Codes sind längst eingelöst, das Geld arbeitet jetzt in einem Callcenter am anderen Ende der Welt. Im Büro des Chefs liegt bereits ein Formular mit dem Titel 'Regressvereinbarung' bereit. Es wirkt beunruhigend gut vorbereitet.", d: ["Regressvereinbarung", "Die Mail mit den Geschenkkarten war gar nicht vom Chef, und die tausend Euro sind weg. Bei ihm lag schon ein Formular bereit, 'Regressvereinbarung'. Mein Name war gedruckt. Der Kugelschreiber lag auch schon da, mit der Spitze zu mir."], m: 2, l: 0, a: 20, b: 20 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 25, ignoreEmail: true }
        ]
    },
    {
        id: "mail_ceo_scam_win",
        linked: true,
        sender: "Dr. Wlchtig (CEO)",
        senderId: "ceo_impostor",
        subj: "Re: Dringende Überweisung",
        body: "F*** dich du kleiner IT-Nerd! Ich finde dich!",
        opts: [
            { t: "Zufrieden lächeln und Daumen Hoch antworten.", r: "Du schickst einen einzelnen Daumen nach oben zurück. Irgendwo klappt ein sehr wütender Mann seinen Laptop zu. Die Firma wird nie erfahren, was du heute verhindert hast, und das ist in Ordnung. Fast.", d: ["Ein Daumen", "Der falsche Chef mit den Geschenkkarten hat mich beschimpft, weil ich nicht darauf hereingefallen bin. Er findet mich, schreibt er. Ich habe ihm einen Daumen geschickt. Danach habe ich trotzdem kurz unter den Schreibtisch gesehen."], m: 2, l: 5, a: -5, b: -5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_meeting_1",
        sender: "Agile Coach Torben",
        senderId: "torben_agile_coach",
        subj: "Meeting: 'Feel Good Management'",
        body: "Einladung: Wir wollen 20 Minuten lang über unsere Gefühle tanzen. Anwesenheitspflicht für alle!",
        opts: [
            { t: "Die Gefühle mittanzen", r: "Du tanzt zwanzig Minuten lang deine Gefühle, hauptsächlich das Gefühl, beobachtet zu werden. Torben nennt dich 'mutig'. Der Chef hat dich währenddessen zweimal vergeblich gesucht. Das wird noch Thema.", d: ["Zwanzig Minuten Gefühle", "Bei Torben meine Gefühle getanzt, zwanzig Minuten, es war Pflicht. Mutig, sagt er. Der Chef hat mich in der Zeit zweimal gesucht. Beim zweiten Mal stand er in der Tür, und ich war gerade die Sehnsucht."], m: 20, l: 20, a: -10, b: 20, nextEmail: "mail_meeting_2" },
            { t: "Mit 'Server brennt' absagen", r: "Die Ausrede 'Server brennt' funktioniert bei Torben immer, weil er nicht weiß, was ein Server ist. Du verbringst die zwanzig Minuten mit echter Arbeit. Es fühlt sich beinahe subversiv an.", d: ["Gute Besserung", "Der Server brennt, damit habe ich Torben abgesagt, er wollte zwanzig Minuten lang Gefühle tanzen. Er weiß nicht, was das ist. Er hat mir gute Besserung für ihn gewünscht, und ich habe in Ruhe zwei Tickets geschafft."], m: 2, l: 0, a: 0, b: 5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_meeting_2",
        linked: true,
        sender: "Agile Coach Torben",
        senderId: "torben_agile_coach",
        subj: "Feedback Runde",
        body: "Toll, wie du dich geöffnet hast! Deine Aura war sehr... grau. Wir müssen an deinem Chakra arbeiten.",
        opts: [
            { t: "Lass mich in Ruhe.", r: "Du formulierst eine höfliche, endgültige Absage für alle künftigen Gefühlsrunden, Aura-Analysen und Chakra-Sprechstunden. Torben antwortet mit drei Herz-Emojis. Er hat nichts verstanden. Er wird nie etwas verstehen.", d: ["Drei Herzen", "Meine Aura ist grau, sagt Torben, er will an meinem Chakra arbeiten, und ich habe ihm höflich abgesagt, für immer und für alles. Drei Herzen kamen zurück. Und ein Termin, er heißt 'Müller öffnet sich, Teil 2'."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_video_1",
        sender: "Verteiler: Alle",
        senderId: "distribution_all",
        subj: "FWD: FWD: Lustiges Video!! 😂",
        body: "Schaut euch das an! Die Katze fällt vom Tisch! (Anhang: lustig.mp4 - 450 MB)",
        opts: [
            { t: "Ansehen", r: "450 MB Katzenvideo, von achtzig Kollegen gleichzeitig geöffnet. Die Katze fällt wirklich ausgesprochen komisch vom Tisch. Das Netzwerk fällt mit.", d: ["450 MB Katze", "Ein Katzenvideo angesehen, zusammen mit achtzig Kollegen, 450 MB. Sie fällt sehr komisch vom Tisch. Dann stand das Netz. Bei allen war sie genau in der Luft stehen geblieben, auf achtzig Bildschirmen."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Absender sperren", r: "Du sperrst den Absender und setzt die Anhang-Obergrenze, die du schon vor Jahren hättest setzen sollen. Im Flur wird gemault, im Serverraum bleibt es ruhig. Der Tausch geht in Ordnung.", d: ["Kein Katzenvideo", "Den Absender eines Katzenvideos gesperrt, 450 MB, und die Größe für Anhänge begrenzt. Auf dem Flur wurde gemault. Im Serverraum war es ruhig. Ich habe es mir dort allein angesehen, sie fällt nach links."], m: 2, l: 0, a: 5, b: 0, nextEmail: "mail_video_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_video_2",
        blockStory: "path_bernd_snitch",
        linked: true,
        sender: "Bernd (Vertrieb)",
        senderId: "bernd_sales",
        subj: "Mein Account geht nicht?!",
        body: "Ich kann keine Mails mehr senden! Hast du was gemacht? Ich wollte nur Freude verbreiten!",
        opts: [
            { t: "Freude ist verboten. Wie schreibst du mir überhaupt, wenn du geblockt bist?", r: "Du erklärst Bernd, dass sein Konto jetzt einen 'Freude-Filter' hat und nur noch dienstliche Gefühle durchlässt. Er glaubt es. Du notierst dir den Satz für künftige Fälle.", d: ["Der Freude-Filter", "Es gibt jetzt einen Freude-Filter, habe ich Bernd erzählt, sein Konto ist gesperrt, er hatte allen ein Katzenvideo geschickt. Er glaubt es. Nur dienstliche Gefühle kommen durch. Er hat gefragt, ob Hunger geht."], m: 2, l: 5, a: -10, b: 5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_ac_1",
        sender: "Facility Mgt",
        senderId: "facilities",
        subj: "Klimaanlage defekt",
        body: "Die Klimaanlage kühlt nicht mehr. Sie heizt jetzt. Raumtemperatur: 38 Grad. Viel Erfolg.",
        opts: [
            { t: "Hose ausziehen", r: "Du arbeitest ab sofort nach dem Prinzip: obenrum Meeting, untenrum Freibad. Unter dem Tisch sieht es keiner - solange niemand eine Besprechung einberuft. Du betest, dass niemand eine Besprechung einberuft.", d: ["Unten Freibad", "Ohne Hose gearbeitet, die Klimaanlage heizt, es sind 38 Grad. Unter dem Tisch sieht das keiner. Kevin hat etwas fallen lassen, ist hinuntergetaucht, kam wieder hoch und hat dann sehr lange auf seinen Bildschirm geschaut."], m: 2, l: 10, a: -5, b: 10, nextEmail: "mail_ac_pants" },
            { t: "Leiden", r: "Du bleibst vollständig bekleidet und tropfst still vor dich hin. Zwischen den Tasten sammelt sich ein kleines Biotop. Die Tastatur wird diesen Sommer nicht überleben.", d: ["38 Grad", "Bei 38 Grad gearbeitet, vollständig angezogen, die Klimaanlage heizt jetzt. Es tropfte auf die Tastatur. Das E klebt. Gegen Mittag habe ich nur noch Wörter geschrieben, in denen keines vorkommt, das sind wenige."], m: 2, l: -10, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_ac_pants",
        linked: true,
        sender: "HR (Sabine)",
        senderId: "hr_sabine",
        subj: "Kleiderordnung",
        body: "Herr Müller, wir haben Beschwerden erhalten. Bitte ziehen Sie Ihre Hose wieder an. Das hier ist kein FKK-Strand.",
        opts: [
            { t: "Schade.", r: "Die Hose ist wieder an, geschwitzt wird fortan vorschriftsmäßig. Zwischen Hitzekollaps und Abmahnung hat sich das Haus klar positioniert. Die Beschwerdeführer bleiben anonym, aber du hast einen sehr konkreten Verdacht.", d: ["Kein FKK-Strand", "HR bittet mich, meine Hose wieder anzuziehen, es gab Beschwerden. 38 Grad hat es im Büro. Ich habe sie angezogen, sie klebte schon beim linken Bein. Holger lag auf dem Fliesenboden und wollte nichts gesehen haben."], m: 2, l: -5, a: 5, b: 5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_key_1",
        sender: "Empfang",
        senderId: "reception",
        subj: "Schlüssel gefunden",
        body: "Ein Schlüsselbund mit einem 'My Little Pony' Anhänger wurde gefunden. Wem gehört der?",
        opts: [
            { t: "Das ist meiner!", r: "Du meldest dich beim Empfang und bekennst dich zu 'My Little Pony'. Auf dem Weg dorthin übst du einen Gesichtsausdruck, der Souveränität ausstrahlen soll. Er wird nicht halten.", d: ["My Little Pony", "Zum Empfang gegangen und gesagt, der Schlüssel mit dem Pony gehört mir. Ich hatte unterwegs ein Gesicht dafür geübt. Es hielt bis zur Glastür. Es ist das blaue, falls jemand fragt, mit dem Regenbogen."], m: 2, l: 0, a: 5, b: 0, nextEmail: "mail_key_2" },
            { t: "Schweigen", r: "Du schweigst und lässt den Bund am Empfang liegen. Die Würde ist gerettet, der Abend wird teuer: Vor deiner Wohnungstür wartet später ein sehr einsilbiges Gespräch mit dem Schlüsseldienst.", d: ["Der Schlüsseldienst", "Am Empfang liegt ein Schlüsselbund mit einem Pony, und ich habe nicht gesagt, dass er mir gehört. Dann stand ich vor meiner Wohnung. Der Mann vom Schlüsseldienst fragte, wo ich ihn verloren habe. Ich sagte, das weiß ich nicht."], m: 2, l: 0, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_key_2",
        linked: true,
        sender: "Gabi (Empfang)",
        senderId: "gabi_reception",
        subj: "Re: Schlüssel gefunden",
        body: "Hier ist er. Süßer Anhänger. Passt zu dir. *kicher*",
        opts: [
            { t: "Er gehört meiner Nichte!", r: "Gabi sagt 'Natüürlich' mit zwei Silben zu viel und lässt den Anhänger bei der Übergabe demonstrativ baumeln. Diese Geschichte wird am Empfang noch Wochen erzählt werden, mit jeder Woche etwas ausgeschmückter.", d: ["Natüürlich", "Das Pony an meinem Schlüssel ist von meiner Nichte, habe ich Gabi gesagt, als sie ihn mir gab. 'Natüürlich.' Sie hat es noch etwas baumeln lassen. Ich habe zwei Neffen, das weiß sie auch."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_print_color_1",
        sender: "Controlling",
        senderId: "financial_control",
        subj: "Farb-Druck Verbot",
        body: "Ab sofort sind Farbdrucke verboten! Jede farbige Seite kostet 5 Cent und wird vom Gehalt abgezogen.",
        opts: [
            { t: "Trotzdem Farbe drucken", r: "Du druckst aus Prinzip ein vollflächiges Regenbogen-Testbild in höchster Qualität. Fünf Cent für zivilen Ungehorsam. Das Controlling wird es finden, aber genau das ist der Punkt.", d: ["Fünf Cent die Seite", "Einen Regenbogen gedruckt, ganzes Blatt, beste Qualität, Farbe ist ab sofort verboten. Er war noch warm. Ich habe ihn einmal über den Flur getragen, langsam, am Controlling vorbei."], m: 2, l: 5, a: -5, b: 5, nextEmail: "mail_print_color_2" },
            { t: "Alles in S/W drucken", r: "Du stellst alles auf Graustufen. Die Diagramme verlieren ihre Farben, die Präsentationen ihren letzten Charme. Irgendwie passt es zum Gebäude.", d: ["Graustufen", "Alle Drucker im Haus auf Graustufen gestellt, das Controlling will es so. Die Tortendiagramme haben jetzt fünf Stücke in derselben Farbe. In der Besprechung zeigte jemand auf das graue und sagte, da müssen wir hin."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_print_color_2",
        linked: true,
        sender: "Controlling",
        senderId: "financial_control",
        subj: "Gehaltsabrechnung Korrektur",
        body: "Abzug für private Farbdrucke (Motiv: Regenbogen): 0,05€. Wir haben Sie im Auge.",
        opts: [
            { t: "Das war es wert.", r: "Fünf Cent Abzug, ordnungsgemäß verbucht. Du hängst den Regenbogen gerahmt neben den Monitor und beschriftest ihn mit 'Kunst am Arbeitsplatz'. Das Controlling hat jetzt einen Vorgang, du hast ein Statement.", d: ["0,05 Euro", "Auf meiner Gehaltsabrechnung stehen fünf Cent Abzug, Motiv: Regenbogen. Ich habe ihn gerahmt und neben den Monitor gehängt. 'Kunst am Arbeitsplatz' steht darunter. Der Rahmen hat vierzehn Euro gekostet."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_dog_1",
        sender: "Chantal (Marketing)",
        senderId: "chantal_marketing",
        subj: "Darf Bello mitkommen? 🐶",
        body: "Mein Hundesitter ist krank. Darf Bello heute ins Büro? Er beißt nur, wenn er Angst riecht.",
        opts: [
            { t: "Ja, ich liebe Hunde!", r: "Bello zieht unter deinem Schreibtisch ein und riecht, als hätte er den Sommer in einem Teich verbracht. Er fixiert dich mit einem Blick, der sich zwischen 'Freund' und 'Beute' noch nicht entschieden hat.", d: ["Freund oder Beute", "Chantals Hund war heute bei mir, Bello, er lag unter dem Schreibtisch und roch nach Teich. Er beißt nur, wenn man Angst hat. Ich habe also keine gehabt. Vier Stunden lang, mit angezogenen Beinen."], m: 2, l: 5, a: -5, b: 0, nextEmail: "mail_dog_bite" },
            { t: "Nein, Allergie.", r: "Du erfindest eine Hundehaarallergie mit beachtlicher medizinischer Detailtiefe. Chantal antwortet mit einem einzelnen 'Okay.' Der Punkt hinter dem Wort trägt mehr Vorwurf als jede Eskalationsmail.", d: ["Okay mit Punkt", "Eine Hundehaarallergie erfunden, damit Chantals Bello nicht ins Büro kommt, mit zwei lateinischen Wörtern. Sie schrieb: 'Okay.' Mit Punkt. Dann musste ich wirklich niesen, und es war niemand da, der es gesehen hat."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_dog_bite",
        linked: true,
        sender: "Chantal (Marketing)",
        senderId: "chantal_marketing",
        subj: "Ups...",
        body: "Sorry, dass er dein LAN-Kabel gefressen und dich gebissen hat. Er hat wohl deine Angst (vor Arbeit) gerochen!",
        opts: [
            { t: "Arzt rufen.", r: "Der Betriebsarzt versorgt die Bisswunde und stellt keine weiteren Fragen, was du ihm hoch anrechnest. Das LAN-Kabel ist Totalschaden. Bello wirkt kein bisschen zerknirscht.", d: ["Bello", "Chantals Hund hat mein LAN-Kabel gefressen und mich dann gebissen, in dieser Reihenfolge. Der Betriebsarzt hat nichts gefragt. Bello lag dabei und sah zu. Ein Ende vom Kabel hing noch aus ihm heraus, und die Lampe am Stecker war grün."], m: 2, l: -10, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_fridge_1",
        sender: "Küche",
        senderId: "kitchen",
        subj: "Schimmel-Alarm",
        body: "Im Kühlschrank lebt etwas. Es hat Fell und atmet. Wer seine Tupperdose gleich nicht holt, wird gefeuert.",
        opts: [
            { t: "Nicht mein Problem", r: "Du scrollst weiter und hoffst still, dass es nicht deine Dose ist. Ganz sicher bist du nicht. Da war dieser Eintopf im Frühjahr, von dem du nie wieder gehört hast.", d: ["Der Eintopf", "Im Kühlschrank lebt etwas, mit Fell, und wer seine Dose nicht holt, fliegt. Ich habe weitergelesen. Es kann meine sein, im Frühjahr hatte ich einen Eintopf. Beim Kaffeeholen habe ich dem Kühlschrank nicht den Rücken zugedreht."], m: 2, l: 0, a: 0, b: 5 },
            { t: "Meine Dose holen", r: "Es ist deine Dose. Du trägst sie mit ausgestreckten Armen und angehaltenem Atem zur Tonne im Hof - samt Inhalt, samt Deckel, samt guter Vorsätze von damals.", d: ["Mit gestreckten Armen", "Meine Dose aus dem Kühlschrank geholt, sie hatte Fell und atmete. Ich trug sie bis zur Tonne im Hof, mit gestreckten Armen. Auf dem Flur machten alle Platz. Einer hat die Mütze abgenommen."], m: 5, l: -5, a: 0, b: 0, nextEmail: "mail_fridge_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_fridge_2",
        linked: true,
        sender: "Küche",
        senderId: "kitchen",
        subj: "Danke",
        body: "Danke fürs Entsorgen. Wir dachten kurz, es greift uns an. Der Kühlschrank ist wieder sicher.",
        opts: [
            { t: "Held der Arbeit.", r: "Du nimmst den Dank entgegen, als wäre nichts gewesen. In Wahrheit hast du danach dreimal geduscht und wirst den Geruch trotzdem nicht ganz los. Die Küche muss nie erfahren, was du gesehen hast.", d: ["Dreimal geduscht", "Die Küche dankt mir für das Entsorgen der Dose, sie dachten kurz, sie greift an. Gern, habe ich geschrieben. Dreimal habe ich geduscht. Im Aufzug stieg jemand ein, sah mich an und stieg wieder aus."], m: 2, l: 5, a: -5, b: -5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_software_1",
        sender: "H. Wuttke (Buchhaltung)",
        senderId: "wuttke_accounts",
        subj: "Tolle Gratis-Software!",
        body: "Hab mir 'SpeedUpMyPC_Free.exe' installiert. Mein PC ist jetzt viel bunter! Soll ich dir den Link schicken?",
        opts: [
            { t: "PC sofort vom Netz nehmen!", r: "Du sprintest quer durchs Gebäude und ziehst den Stecker, während der Installer bei 87 Prozent steht. Wuttke beschwert sich, dass sein PC jetzt wieder so langweilig aussieht.", d: ["87 Prozent", "Wuttke hat sich etwas installiert, das den PC schneller macht, und ich bin durch das Gebäude gerannt und habe den Stecker gezogen. Es stand bei 87 Prozent. Jetzt ist alles wieder grau, sagt er. Er hatte einen Papagei als Mauszeiger."], m: 5, l: -10, a: 10, b: -10, nextEmail: "mail_software_2" },
            { t: "Mach nur...", r: "Du antwortest 'Mach nur' und beobachtest ab jetzt wie ein Dokumentarfilmer: nicht eingreifen, nur festhalten. Was jetzt passiert, ist Forschung.", d: ["Mach nur", "Herr Wuttke hat 'SpeedUpMyPC_Free.exe' gefunden, sein PC ist jetzt viel bunter, und ich habe geschrieben: 'Mach nur.' Dann habe ich mir einen Stuhl geholt. Es kamen Fenster, und aus den Fenstern kamen Fenster, und eines hat gesungen."], m: 2, l: 5, a: -10, b: 20 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_software_2",
        linked: true,
        sender: "System",
        senderId: "system",
        subj: "Bedrohungs-Abwehr",
        body: "145 Viren, 20 Trojaner und 1 Krypto-Miner entfernt. Horst hat Schreibverbot für 24 Stunden.",
        opts: [
            { t: "Gut so.", r: "Du überfliegst den Bericht mit der Zufriedenheit eines Kammerjägers nach Großeinsatz. 145 Schädlinge, sauber dokumentiert. Horst wird die 24 Stunden nutzen, um telefonisch nach seinem Passwort zu fragen.", d: ["145 Viren", "Von Horst Wuttkes PC 145 Viren entfernt, 20 Trojaner und einen Krypto-Miner. Er darf 24 Stunden nicht schreiben. Er rief dann an, wie sein Passwort heißt, und buchstabierte es mir zur Sicherheit vor, auf dem Flur."], m: 2, l: 5, a: -10, b: -5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_canteen_1",
        sender: "Kantine",
        senderId: "canteen",
        subj: "Heute: 'Topf der Überraschung'",
        body: "Liebe Esser, wir haben alle Reste der Woche in einen Topf geworfen. Es ist grau und blubbert. Preis: 2,50€.",
        opts: [
            { t: "Mutig sein und es essen", r: "Der erste Löffel schmeckt nach Fisch, der zweite nach Pudding, der dritte nach beidem gleichzeitig. Du isst trotzdem auf. Nicht aus Hunger - aus wissenschaftlicher Neugier, wie tief das noch geht.", d: ["Fisch und Pudding", "In der Kantine den 'Topf der Überraschung' gegessen, alle Reste der Woche, grau, er blubberte. Erst Fisch, dann Pudding, dann beides. Ich habe aufgegessen. Der Koch kam aus der Küche und wollte mich sehen."], m: 5, l: 0, a: 10, b: 0, nextEmail: "mail_canteen_2" },
            { t: "Ich faste lieber.", r: "Du verzichtest und lebst heute von Automatenkeksen und Prinzipien. Dein Magen protestiert im Vier-Minuten-Takt, aber er protestiert als freier Magen.", d: ["Automatenkekse", "Die Kantine hat alle Reste in einen Topf geworfen, und ich lebe von Automatenkeksen. Mein Magen meldet sich alle vier Minuten. Im Gespräch mit dem Chef war es dreimal so weit, und beim dritten Mal hat er 'Bitte?' gesagt."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_canteen_2",
        linked: true,
        sender: "Kantine",
        senderId: "canteen",
        subj: "Re: Heute: 'Topf der Überraschung'",
        body: "Kleine Warnung: Falls Sie Halluzinationen bekommen, das ist normal. Das liegt am Pilz-Risotto vom Montag.",
        opts: [
            { t: "Die Wände schmelzen...", r: "Du hältst dich an der Tischkante fest und beobachtest, wie das Ticketsystem Farben bekommt, die es nicht hat. Nach einer halben Stunde ist alles wieder grau, was du einen Moment lang bedauerst.", d: ["Violette Tickets", "Vom Pilz-Risotto der Kantine habe ich halluziniert, das sei normal, schreiben sie. Die Tickets waren violett, eines hat geatmet. Ich hielt mich am Tisch fest. Nach einer halben Stunde war alles wieder grau, und ich habe noch kurz gewartet."], m: 30, l: 15, a: -5, b: 5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_tiktok_1",
        sender: "Chantal (Marketing)",
        senderId: "chantal_marketing",
        subj: "Wir sind jetzt auf TikTok! 💃",
        body: "Heyy! Wir müssen 'jung und dynamisch' wirken! Kommt alle in den Flur für die 'Corporate Dance Challenge'!",
        opts: [
            { t: "Verstecken", r: "Du verschanzt dich in der Kabine und wartest, bis der Bass im Flur verstummt. Durch die Tür hörst du Chantal 'Noch mal von vorne, mit Gefühl!' rufen. Du bleibst sitzen, bis auch die Zugabe vorbei ist.", d: ["In der Kabine", "Chantal wollte uns im Flur tanzen lassen, für das Internet, und ich habe mich in der Kabine eingeschlossen. 'Noch mal von vorne, mit Gefühl!' In der Nachbarkabine waren die Schuhe vom Chef. Wir haben beide nichts gesagt."], m: 10, l: 0, a: 0, b: 5 },
            { t: "Mitmachen und tanzen", r: "Du tanzt. Es gibt dafür kein anderes Wort, auch wenn dein Körper mehrere Vorschläge macht. Chantal filmt aus drei Winkeln und flüstert 'viral'. Das Material existiert jetzt für immer.", d: ["Aus drei Winkeln", "Im Flur getanzt, Chantal hat gefilmt, wir sind jetzt auf TikTok. Drei Winkel hatte sie. Ich weiß nicht, was mein linker Arm da gemacht hat. Beim dritten Durchgang hat Egon seinen Mopp in Sicherheit gebracht."], m: 10, l: 5, a: 5, b: 0, nextEmail: "mail_tiktok_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_tiktok_2",
        linked: true,
        sender: "Chantal (Marketing)",
        senderId: "chantal_marketing",
        subj: "VIRAL!!!",
        body: "OMG! Dein 'Roboter-Tanz' hat 1 Million Views! Die Kommentare fragen, ob wir Hilfe brauchen. Aber: Fame ist Fame!",
        opts: [
            { t: "Ich will Tantiemen.", r: "Chantal erklärt dir, dass 'Exposure' die Währung der Zukunft ist. Bezahlt wird trotzdem in der alten. Dein Roboter-Tanz läuft jetzt in Endlosschleife auf dem Bildschirm am Empfang.", d: ["Eine Million", "Mein Tanz im Flur hat eine Million Aufrufe, die Leute fragen, ob wir Hilfe brauchen. Tantiemen gibt es keine. Er läuft jetzt am Empfang, in Schleife. Ein Besucher sah erst den Bildschirm an und dann mich und ging einen Schritt zurück."], m: 2, l: 0, a: -10, b: 10 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 0, ignoreEmail: true }
        ]
    },

    {
        id: "mail_salary_1",
        sender: "HR System",
        senderId: "hr_system",
        subj: "Gehaltsabrechnung KORREKTUR",
        body: "Durch einen Fehler haben wir Ihnen diesen Monat 5.000€ zu viel überwiesen. Bitte nicht ausgeben!",
        opts: [
            { t: "Sofort zurücküberweisen", r: "Du überweist zurück, bevor die Versuchung ein eigenes Konto eröffnet. Die Buchhaltung bestätigt den Eingang ohne ein Wort des Dankes. Anstand gilt hier als Bringschuld.", d: ["Zurücküberwiesen", "5.000 Euro zu viel auf dem Konto gehabt, ein Fehler, und ich habe sie sofort zurücküberwiesen. Bedankt hat sich keiner. Es waren ungefähr vier Minuten. Ich habe den Kontostand vorher ausgedruckt, nur für mich."], m: 2, l: 0, a: 0, b: -5, nextEmail: "mail_salary_honest" },
            { t: "Geld behalten & schweigen", r: "Du öffnest ein Reiseportal, konfigurierst zwei Wochen Strand und schließt den Tab wieder. Das Geld bleibt auf dem Konto liegen und starrt dich an. Ihr wisst beide, dass das nicht gutgeht.", d: ["Zwei Wochen Strand", "Es sind 5.000 Euro zu viel auf meinem Konto, HR hat sich vertan, und ich habe nichts gesagt. Zwei Wochen Strand habe ich mir zusammengestellt, mit Meerblick, dann den Tab geschlossen. Jedes Mal, wenn das Telefon ging, war es wegen Druckern."], m: 2, l: 10, a: -10, b: 20, nextEmail: "mail_salary_fraud" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_salary_honest",
        linked: true,
        sender: "HR System",
        senderId: "hr_system",
        subj: "Vielen Dank für Ihre Meldung",
        body: "Danke für die Ehrlichkeit. Als Belohnung bekommen Sie einen Firmen-Kugelschreiber (sobald ausreichend Budget da ist).",
        opts: [
            { t: "Juhu...", r: "Fünftausend Euro zurücküberwiesen, ein Kugelschreiber in Aussicht gestellt. Moral hat einen Wechselkurs, und er ist miserabel. Aber du kannst nachts ruhig schlafen, und das war einkalkuliert.", d: ["Ein Kugelschreiber", "Für die 5.000 Euro, die ich zurückgegeben habe, bekomme ich einen Kugelschreiber, sobald das Budget da ist. Holger wollte wissen, ob mit Farbwahl. Ich habe nachgefragt. Das wird geprüft."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_salary_fraud",
        linked: true,
        sender: "Rechtsabteilung",
        senderId: "legal_department",
        subj: "LETZTE MAHNUNG",
        body: "Wir wissen, dass Sie das Geld haben. Wir pfänden jetzt Ihren Bürostuhl und Ihre Kaffeetasse.",
        opts: [
            { t: "Mist.", r: "Zwei Herren in schlecht sitzenden Anzügen tragen deinen Stuhl davon und versiegeln die Kaffeetasse in einem Beutel. Du arbeitest jetzt im Stehen, wie die Menschen in den LinkedIn-Beiträgen. Nur unfreiwilliger.", d: ["Im Stehen", "Zwei Herren haben meinen Stuhl hinausgetragen und die Kaffeetasse versiegelt, weil ich die 5.000 Euro behalten habe. In der Tasse war noch Kaffee. Er ist jetzt mit im Beutel. Ich habe den Rest vom Tag im Stehen gearbeitet."], m: 2, l: -5, a: 15, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_charging_1",
        sender: "Facility Mgt",
        senderId: "facilities",
        subj: "E-Ladesäule blockiert",
        body: "Ein alter Diesel-Golf blockiert die einzige Ladesäule für E-Autos. Kennzeichen: DU-MM 123.",
        opts: [
            { t: "Abschleppdienst rufen", r: "Der Abschleppwagen ist schneller da als jeder Techniker, den du je bestellt hast. Der Golf hängt bereits am Haken, als der Fahrer aus dem Gebäude gerannt kommt - es ist Egon, mit einer Brötchentüte in der Hand. Er weiß jetzt, dass die Ladesäule kein Brötchenparkplatz ist. Wer den Wagen bestellt hat, weiß er noch nicht.", d: ["Egons Golf", "Einen alten Diesel abschleppen lassen, er stand an der Ladesäule, es ging sehr schnell. Dann kam Egon gelaufen, mit einer Brötchentüte. Es war seiner. Ich stand am Fenster und bin langsam in die Hocke gegangen."], m: 5, l: -5, a: -5, b: 0, nextEmail: "mail_charging_tow" },
            { t: "Zettel dran: 'Idiot'", r: "Du klemmst den Zettel unter den Scheibenwischer, direkt über das Kennzeichen, das eigentlich schon alles sagt. Am Nachmittag steckt einer unter deinem Scheibenwischer. Er ist länger.", d: ["Der längere Zettel", "Einem Golf an der Ladesäule einen Zettel unter den Wischer geklemmt, darauf stand 'Idiot'. Später hatte ich selbst einen. Er war länger, zwei Seiten, und unten stand: 'Bitte wenden.' Es gab auch eine Zeichnung."], m: 5, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_charging_tow",
        linked: true,
        sender: "Hausmeister Egon",
        senderId: "egon_caretaker",
        subj: "Mein Auto!!!",
        body: "Hömma! Wer hat meine Karre abschleppen lassen?! Ich wollte doch nur kurz Brötchen holen! Komm du mir nach unten!",
        opts: [
            { t: "Verstecken.", r: "Du duckst dich hinter den Monitor und stellst den Status auf 'Beschäftigt'. Egon kennt jeden Raum dieses Gebäudes und jede Ausrede dieser Welt. Es ist keine Frage, ob er dich findet. Nur wann.", d: ["Status: Beschäftigt", "Egon sucht den, der sein Auto abschleppen ließ, und ich habe mich hinter den Monitor geduckt. Er kennt hier jeden Raum. Man hörte ihn die Treppe heraufkommen, und auf jedem Absatz biss er von einem Brötchen ab."], m: 10, l: 5, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },

    {
        id: "mail_lights_1",
        blockStory: "path_bernd_snitch",
        sender: "Smart Office App",
        senderId: "smart_office_app",
        subj: "Lichtsteuerung: Beta Test",
        body: "Sie haben nun Zugriff auf die Lampen in Ihrer Abteilung. Bitte verantwortungsvoll nutzen.",
        opts: [
            { t: "Den Modus 'Dunkelkammer' wählen", r: "Du dimmst die Abteilung auf null. Aus dem Halbdunkel erklingt erst Protest, dann Tastaturklappern, dann verdächtig gleichmäßiges Atmen. Produktivität ist auch eine Lichtfrage.", d: ["Dunkelkammer", "Eine App hat mir die Lampen der Abteilung gegeben, und ich habe sie ausgemacht. Erst wurde protestiert. Dann getippt. Dann atmete es ganz gleichmäßig, aus vier Richtungen, und ich habe auch kurz die Augen zugemacht."], m: 2, l: 15, a: 0, b: 5, nextEmail: "mail_lights_dark" },
            { t: "Den Modus 'Disco Strobe' wählen", r: "Die Abteilung flackert im Takt von 120 Schlägen pro Minute. Petra hält sich am Schreibtisch fest, Bernd wippt unironisch mit. Aus dem Treppenhaus nähern sich energische Schritte.", d: ["120 Schläge", "'Disco Strobe', das kann unser Licht jetzt, per App, zur verantwortungsvollen Nutzung. Petra hielt sich am Tisch fest. Bernd wippte. Er konnte jeden Text, dabei gab es gar keine Musik."], m: 2, l: 10, a: -5, b: 0, nextEmail: "mail_lights_disco" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_lights_disco",
        linked: true,
        sender: "Dr. Wichtig",
        senderId: "boss",
        subj: "AUGENKREBS",
        body: "Wer macht hier Party?! Ich versuche zu telefonieren! Schalten Sie das sofort aus, oder ich schalte SIE aus!",
        opts: [
            { t: "Sorry, Finger abgerutscht.", r: "Du stellst auf Neutralweiß zurück, bevor der Chef aus dem Aufzug ist. Als er ankommt, blinzelt er misstrauisch in völlig unauffälliges Bürolicht. Beweislage: dünn. Sein Blick: lang.", d: ["Neutralweiß", "Der Chef kam wegen der Disco-Beleuchtung aus dem Aufzug, und da war das Licht schon wieder neutralweiß. Er blinzelte. Er hat jeden angesehen. Bernd hatte noch die Hand oben und tat, als wollte er sich melden."], m: 2, l: 0, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_lights_dark",
        blockStory: "path_bernd_snitch",
        linked: true,
        sender: "Bernd (Vertrieb)",
        senderId: "bernd_sales",
        subj: "Stromausfall?",
        body: "Es ist stockdunkel. Ich bin gerade gegen den Kopierer gelaufen. Bist du noch da?",
        opts: [
            { t: "Pscht, ich schlafe.", r: "Du lässt die Mail unbeantwortet. Im Dunkeln ist jeder Schreibtisch gleich leer, und deiner ganz besonders. Irgendwo flucht Bernd gegen ein Möbelstück. Es ist erstaunlich friedlich.", d: ["Pscht", "Im ganzen Büro war das Licht aus, das war ich, und Bernd lief gegen den Kopierer. Er schrieb mir, ob ich noch da bin. Ich habe nicht geantwortet. Der Kopierer hat ihm eine Seite gemacht, man hörte ihn danach fragen."], m: 2, l: 10, a: 0, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_intern_db_1",
        sender: "Kevin (Azubi)",
        senderId: "kevin_apprentice",
        subj: "Frage zu 'DELETE ALL'",
        body: "Chef? Wenn da steht 'Wollen Sie wirklich die Kundendatenbank löschen?', muss ich da auf 'Ja' klicken, damit das Fenster weggeht? Es nervt.",
        opts: [
            { t: "'Klar, mach mal.'", r: "Du denkst, er versteht den Witz.", d: ["Klar, mach mal", "Kevin wollte wissen, ob er auf Ja klicken muss, wenn da steht, ob er die Kundendatenbank löschen will. Klar, mach mal. Das war ein Witz. Ich habe es mir danach noch dreimal durchgelesen, und es steht dort nirgends."], m: 2, l: 5, a: 0, b: 0, nextEmail: "mail_intern_db_fail" },
            { t: "NEIN!!! UM GOTTES WILLEN!", r: "Du tippst drei Zeilen Großbuchstaben und rennst gleichzeitig los. Zwei Stockwerke, ein Flur, eine Tür - Kevin sitzt vor dem Dialog, den Mauszeiger schwebend über dem Ja-Knopf, und dreht sich fragend um.", d: ["Der Mauszeiger", "Gerannt, zwei Stockwerke, weil Kevin die Kundendatenbank löschen wollte, ihn störte das Fenster mit der Frage. Der Mauszeiger war über dem Ja. Kevin drehte sich um, und seine Hand drehte sich ein bisschen mit."], m: 5, l: -10, a: 20, b: 10, nextEmail: "mail_intern_db_panic" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_intern_db_panic",
        linked: true,
        sender: "Kevin (Azubi)",
        senderId: "kevin_apprentice",
        subj: "Re: Frage zu 'DELETE ALL'",
        body: "Puh, okay. Hab auf 'Abbrechen' geklickt. Aber jetzt ist der Bildschirm blau. Ist das gut?",
        opts: [
            { t: "Besser als gelöscht.", r: "Ein Bluescreen ist in diesem Fall das Beste, was passieren konnte: Der Rechner hat sich schlicht geweigert, weiter mit Kevin zu arbeiten. Du schreibst zurück: 'Nicht bewegen. Nichts anfassen. Ich komme.'", d: ["Nichts anfassen", "Kevin hat die Kundendatenbank doch nicht gelöscht, dafür ist sein Bildschirm blau. 'Nicht bewegen. Nichts anfassen.' Als ich kam, saß er mit erhobenen Händen da. Neben ihm klingelte das Telefon, er sah mich an, und ich habe genickt."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_intern_db_fail",
        linked: true,
        sender: "System Alert",
        senderId: "system_alert",
        subj: "DATABASE EMPTY",
        body: "Tabelle 'Customers' enthält 0 Einträge. Letztes Backup: 1999.",
        opts: [
            { t: "Ich kündige.", r: "Du schreibst die kürzeste Mail deiner Laufbahn: zwei Wörter, kein Betreff. Das letzte Backup ist von 1999, die Kundendatenbank ist leer, und irgendwo im Haus erklärt gerade ein Azubi, dass da ja auch eine Sicherheitsabfrage stand.", d: ["Zwei Wörter", "Die Kundendatenbank ist leer, Kevin hat auf Ja geklickt, und das letzte Backup ist von 1999. 'Ich kündige.' Mehr stand nicht in der Mail. Dann habe ich das Backup eingelegt. Es sind sieben Kunden, und einer davon sind wir."], m: 10, l: 0, a: 50, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_coffee_decaf_1",
        sender: "Gesundheits-AG",
        senderId: "health_committee",
        subj: "Woche der Herzgesundheit",
        body: "Zu Ihrem Besten gibt es diese Woche nur koffeinfreien Kaffee (aus Dinkel). Bleiben Sie gesund!",
        opts: [
            { t: "Akzeptieren", r: "Der Dinkelkaffee schmeckt wie die Erinnerung an ein Getränk. Gegen elf klappt dir erstmals seit Jahren am Schreibtisch das Kinn auf die Brust. Die Gesundheits-AG würde das als Erfolg verbuchen.", d: ["Das Kinn auf der Brust", "Kaffee aus Dinkel getrunken, koffeinfrei, eine Woche lang gibt es keinen anderen, der Gesundheits-AG zuliebe. Am Vormittag fiel mir das Kinn auf die Brust. Ich bin aufgewacht, weil neben mir jemand schnarchte, es war Holger."], m: 15, l: 10, a: 0, b: 0 },
            { t: "Schmuggelware organisieren", r: "Du organisierst einen Kasten Energydrinks und richtest auf dem Herrenklo eine diskrete Ausgabestelle ein. Zahlung in bar, keine Fragen, Klopfzeichen zweimal kurz.", d: ["Zweimal kurz", "Es gibt nur Kaffee aus Dinkel, und ich verkaufe Energydrinks auf dem Herrenklo. In bar, zweimal kurz klopfen. Der Dritte klopfte dreimal, da habe ich ganz still gesessen. Er musste einfach nur."], m: 5, l: -5, a: -5, b: 10, nextEmail: "mail_coffee_decaf_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_coffee_decaf_2",
        blockStory: "path_bernd_snitch",
        linked: true,
        sender: "Bernd (Vertrieb)",
        senderId: "bernd_sales",
        subj: "Hast du Stoff?",
        body: "Ich hab gehört, du hast echtes Koffein? Ich zahle jeden Preis! Meine Hände zittern schon!",
        opts: [
            { t: "5€ pro Dose.", r: "Du nennst deinen Preis, Bernd zahlt ohne zu verhandeln. Bis Feierabend spricht sich die Quelle herum, und du entwickelst ein Rabattsystem für Stammkunden. Die Gesundheits-AG ahnt nichts. Noch.", d: ["Fünf Euro die Dose", "Bernd brauchte Koffein, im Haus gibt es nur noch Dinkelkaffee, und ich hatte welches, fünf Euro die Dose. Seine Hände zitterten beim Zahlen. Es sprach sich herum. Für Stammkunden habe ich Karten gemacht, zehn Stempel, dann eine umsonst."], m: 2, l: 0, a: -10, b: 15 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_dsgvo_1",
        sender: "Datenschutzbeauftragter",
        senderId: "data_protection_officer",
        subj: "DSGVO Verstoß: Post-It",
        body: "An Ihrem Monitor klebt ein Zettel mit 'Passwort123'. Das ist ein Sicherheitsrisiko der Stufe Rot.",
        opts: [
            { t: "Zettel essen", r: "Du kaust den Zettel vor seinen Augen und schluckst. Der Datenschutzbeauftragte macht eine Notiz, deren Inhalt du nie erfahren wirst. Das Passwort ist jetzt im Wortsinn verinnerlicht.", d: ["Den Zettel gegessen", "An meinem Monitor klebte 'Passwort123', und der Datenschutzbeauftragte stand davor, da habe ich den Zettel gegessen. Er hat sich eine Notiz gemacht. Der Klebestreifen hält noch, irgendwo hinter dem Backenzahn."], m: 2, l: 0, a: 5, b: -5, nextEmail: "mail_dsgvo_eaten" },
            { t: "'Das ist nur ein WLAN-Code.'", r: "Ihr seht einander an und wisst beide, dass kein WLAN der Welt 'Passwort123' heißt. Er notiert 'Hinweis erteilt' und geht. Die Bürokratie kennt einen Zustand zwischen Wahrheit und Lüge: abgehakt.", d: ["Nur ein WLAN-Code", "Dem Datenschutzbeauftragten gesagt, 'Passwort123' an meinem Monitor ist nur ein WLAN-Code. Wir haben einander angesehen. 'Hinweis erteilt', schrieb er. Beim Hinausgehen hat er sein Handy gezückt und nachgesehen, ob es dieses WLAN gibt."], m: 2, l: 0, a: 0, b: 5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_dsgvo_eaten",
        linked: true,
        sender: "Datenschutzbeauftragter",
        senderId: "data_protection_officer",
        subj: "Re: DSGVO Verstoß",
        body: "Haben Sie den Zettel gerade... verschluckt? Ich bin beeindruckt von Ihrer Hingabe. Fall geschlossen.",
        opts: [
            { t: "*Rülps*", r: "Der Datenschutzbeauftragte trägt den Fall als 'physisch unwiederbringlich vernichtet' ein und gibt dir ungefragt die Hand. Der Zettel liegt dir noch Stunden im Magen. Compliance schmeckt nach Tinte.", d: ["Schmeckt nach Tinte", "Fall geschlossen, schreibt der Datenschutzbeauftragte, er ist beeindruckt, dass ich den Zettel mit dem Passwort gegessen habe. Er gab mir die Hand. Ich musste aufstoßen. Es roch nach Kugelschreiber, und er hat kurz genickt."], m: 2, l: 0, a: 5, b: -10 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_buzzword_1",
        sender: "Projektleiter",
        senderId: "project_manager",
        subj: "Quick Sync bzgl. Low Hanging Fruits",
        body: "Lass uns mal schnell brainstormen, wie wir das Mindset shiften können. Wir brauchen mehr Agilität im Backend!",
        opts: [
            { t: "'Bullshit-Bingo!'", r: "Du antwortest mit einer sauber ausgefüllten Bingokarte: 'Mindset', 'shiften', 'Agilität' - drei in einer Reihe. Es bleibt verdächtig lange still. Die Antwort kommt später, und sie klingt nicht amüsiert.", d: ["Drei in einer Reihe", "Der Projektleiter will das Mindset shiften, für mehr Agilität. Bingo, ich habe ihm die Karte geschickt. Es kam lange nichts. Kevin hat gefragt, was man da gewinnt. Bisher einen Termin."], m: 2, l: 5, a: -5, b: 5, nextEmail: "mail_buzzword_fail" },
            { t: "'Bin total committed.'", r: "Du schreibst 'Bin total committed' und spürst, wie der Satz beim Tippen ein Stück von dir mitnimmt. Der Projektleiter antwortet mit einer Rakete und drei neuen Terminen. Das Commitment beginnt sofort.", d: ["Total committed", "'Bin total committed', habe ich dem Projektleiter geschrieben, es ging um das Mindset. Meine Finger wollten erst nicht. Er schickte eine Rakete und drei Termine. Der erste heißt 'Sync', der zweite 'Sync zum Sync'."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_buzzword_fail",
        linked: true,
        sender: "Projektleiter",
        senderId: "project_manager",
        subj: "Re: Quick Sync",
        body: "Sehr witzig. Deine Attitude ist nicht gerade 'Customer Centric'. Wir sprechen uns im Jahresgespräch.",
        opts: [
            { t: "Whatever.", r: "Du hakst die Drohung ab. Bis zum Jahresgespräch sind es Monate, bis zu seinem nächsten 'Alignment-Workshop' nur Tage - er wird dich vergessen haben, sobald das nächste Framework erscheint.", d: ["Nicht customer centric", "Meine Attitude ist nicht customer centric, schreibt der Projektleiter, wegen der Bingokarte, er spricht es im Jahresgespräch an. Bis dahin sind es Monate. Ich habe es mir trotzdem auf eine neue Karte geschrieben, in die Mitte."], m: 2, l: 0, a: -5, b: 10 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 5, ignoreEmail: true }
        ]
    },
    {
        id: "mail_birthday_wrong_1",
        sender: "HR System",
        senderId: "hr_system",
        subj: "Happy Birthday! 🎉",
        body: "Lieber Mitarbeiter, alles Gute zum 50. Geburtstag! Holen Sie sich Ihren Gratis-Apfel in der Kantine ab!",
        opts: [
            { t: "Apfel holen", r: "Du holst dir den Apfel ab. Die Kantinenkraft gratuliert dir herzlich zum Fünfzigsten, und du bedankst dich brav, weil Widerspruch mehr kosten würde, als der Apfel wert ist.", d: ["Zum Fünfzigsten", "In der Kantine lag ein Apfel für mich bereit, zum fünfzigsten Geburtstag, den habe ich noch gar nicht. Sie haben mir gratuliert. Ich habe mich bedankt. Eine Kollegin sagte, man sieht es mir nicht an, und dann sah sie noch einmal hin."], m: 5, l: 5, a: -5, b: 0 },
            { t: "Ich bin noch keine 50?!", r: "Du korrigierst höflich per Mail. Die Antwort kommt automatisch: Für Stammdatenänderungen sei ein Formular nötig. Du ahnst bereits, welches.", d: ["Gut erhalten", "Ich bin noch keine fünfzig, habe ich HR geschrieben, sie hatten mir zum Geburtstag gratuliert. Die Antwort kam sofort und von einer Maschine. Man braucht ein Formular. Bis dahin gelte ich als gut erhalten."], m: 2, l: 0, a: 10, b: 0, nextEmail: "mail_birthday_fix" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_birthday_fix",
        linked: true,
        sender: "HR System",
        senderId: "hr_system",
        subj: "Ticket #9921",
        body: "Änderung des Geburtsdatums erfordert Formular A38, notariell beglaubigt. Bearbeitungszeit: 6 Monate.",
        opts: [
            { t: "Ich hasse euch.", r: "Formular A38, notariell beglaubigt, sechs Monate Bearbeitungszeit - für die Korrektur eines Alters, das dir die HR selbst angedichtet hat. Du gibst den Kampf gegen die Bürokratie verloren, bist jetzt amtlich 50 und holst dir wenigstens den Gratis-Apfel ab.", d: ["Formular A38", "Um wieder jünger zu werden, brauche ich Formular A38, vom Notar beglaubigt, das dauert sechs Monate. Ich habe aufgegeben. Laut HR bin ich fünfzig. Den Gratis-Apfel habe ich mir geholt und auf der Treppe zweimal Pause gemacht."], m: 2, l: 0, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_mouse_1",
        sender: "Kevin (Azubi)",
        senderId: "kevin_apprentice",
        subj: "Maus geht nicht",
        body: "Chef, meine Maus ist kaputt. Wenn ich sie hochhebe, bewegt sich der Zeiger nicht mehr. Hä?",
        opts: [
            { t: "Kauf dir eine neue.", r: "Du verweist auf das Bestellformular und die zuständige Kostenstelle. Der Dienstweg wird Kevin Wochen kosten und dich keine Minute. Genau dafür wurde er erfunden.", d: ["Der Dienstweg", "Kevins Maus geht nicht, wenn er sie hochhebt, und ich habe ihm das Bestellformular genannt. Drei Unterschriften braucht er dafür. Die erste hatte er schnell. Für die zweite musste er unterschreiben, und dafür hat er die Maus hingelegt."], m: 2, l: 5, a: 0, b: 5 },
            { t: "Ernsthaft? 'Leg sie hin.'", r: "Du erklärst in einfachen Worten, dass eine optische Maus ihre Unterlage sehen muss. Am anderen Ende entsteht eine Stille, in der hörbar ein Weltbild neu sortiert wird.", d: ["Leg sie hin", "Eine Maus muss ihre Unterlage sehen, das habe ich Kevin erklärt, er hob sie hoch, und der Zeiger blieb stehen. Es war sehr lange still in der Leitung. Dann hörte ich, wie etwas ganz vorsichtig auf Holz gestellt wurde."], m: 5, l: 0, a: 5, b: 0, nextEmail: "mail_mouse_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_mouse_2",
        linked: true,
        sender: "Kevin (Azubi)",
        senderId: "kevin_apprentice",
        subj: "WOW!",
        body: "Es geht!! Sie sind ein Magier! Ich dachte, das ist wie bei der Fernbedienung!",
        opts: [
            { t: "Stirn auf Tischplatte", r: "Du legst die Stirn kurz und kontrolliert auf die Tischplatte. Irgendwo da draußen hält Kevin dich jetzt für einen Magier, und das Schlimmste daran: In seiner Welt ist das eine Beförderung.", d: ["Ein Magier", "Kevins Maus geht wieder, er hat sie hingelegt, und jetzt bin ich ein Magier. Ich habe die Stirn auf den Tisch gelegt. Er hatte gedacht, das ist wie bei der Fernbedienung. Beim Fernseher hat er es dann auch umgekehrt versucht."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_temperature_1",
        sender: "Kollegin Petra",
        senderId: "petra_colleague",
        subj: "Es zieht!",
        body: "Kannst du das Fenster zumachen? Ich bekomme einen steifen Nacken! Es sind nur 28 Grad draußen!",
        opts: [
            { t: "Fenster bleibt auf!", r: "Du berufst dich auf Arbeitsstättenrichtlinie und Grundbedürfnisse. Petra wickelt sich demonstrativ in ihre Notfall-Strickjacke und beginnt, hörbar zu frösteln. Bei 28 Grad.", d: ["Bei 28 Grad", "Das Fenster bleibt auf, draußen sind 28 Grad, und Petra zieht es. Sie hat ihre Notfall-Strickjacke angezogen. Man hört sie frösteln. Sie macht es mit den Zähnen, immer wenn ich in ihre Richtung sehe."], m: 2, l: 0, a: -5, b: 5, nextEmail: "mail_temperature_war" },
            { t: "Das Fenster zumachen, Luft wird überbewertet", r: "Du machst das Fenster zu. Die Luft wird zäh wie im Wartezimmer, gegen drei gähnt die halbe Abteilung synchron. Petra hingegen blüht sichtlich auf. Einer muss ja.", d: ["Fenster zu", "Das Fenster zugemacht, weil es Petra zieht, bei 28 Grad. Die Luft wurde dick. Irgendwann gähnten alle gleichzeitig, wie im Chor. Petra saß in der Mitte und erzählte sehr munter von ihrem Balkon."], m: 10, l: 10, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_temperature_war",
        linked: true,
        sender: "Kollegin Petra",
        senderId: "petra_colleague",
        subj: "Re: Es zieht!",
        body: "Dann drehe ich die Heizung auf 5! Das hast du davon!",
        opts: [
            { t: "Sauna-Krieg.", r: "Petra dreht auf, du öffnest das Fenster weiter, jemand holt heimlich einen Ventilator aus dem Lager. Die Abteilung zerfällt in Klimazonen. Gearbeitet wird in keiner davon.", d: ["Vier Klimazonen", "Petra hat die Heizung auf fünf gedreht, ich habe das Fenster weiter aufgemacht, und dann holte jemand einen Ventilator aus dem Lager. Bei mir war Herbst. Auf dem Weg zum Drucker musste man sich zweimal umziehen."], m: 2, l: 5, a: 15, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_printer_name_1",
        sender: "Office Management",
        senderId: "office_management",
        subj: "Name für neuen Drucker",
        body: "Vorschläge: 1. Drucki McPrintface, 2. Papierstau-Paulus, 3. The Beast. Bitte abstimmen.",
        opts: [
            { t: "The Beast", r: "Du stimmst für 'The Beast'. Das Gerät hat vier Techniker verschlissen und druckt gelegentlich Dokumente, die ihm niemand geschickt hat. Namen sollten Respekt ausdrücken. Oder Angst.", d: ["Vier Techniker", "Für 'The Beast' gestimmt, der neue Drucker bekommt einen Namen. Vier Techniker hat er schon verbraucht. Er druckt Dinge, die ihm keiner geschickt hat. Vorhin kam ein Blatt heraus, auf dem stand nur: 'Ja'."], m: 2, l: 0, a: 0, b: 0, nextEmail: "mail_printer_beast" },
            { t: "Drucki McPrintface", r: "Du stimmst für den Klassiker der Internet-Demokratie. Im Verteiler wird gekichert, und das Office Management begreift in Echtzeit, warum man offene Abstimmungen nie hätte zulassen dürfen.", d: ["Der Klassiker", "Bei der Abstimmung über den Druckernamen 'Drucki McPrintface' genommen, wie fast alle. Im Verteiler wurde gekichert. Das Office Management hat gefragt, ob das ernst gemeint ist. Darüber wird jetzt auch abgestimmt."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_printer_beast",
        linked: true,
        sender: "Office Management",
        senderId: "office_management",
        subj: "Taufe: The Beast",
        body: "Der Drucker heißt jetzt 'The Beast'. Er hat zur Feier des Tages sofort Toner auf den Teppich gespuckt.",
        opts: [
            { t: "Passender Name.", r: "Du nickst dem Gerät im Vorbeigehen zu, wie man einem Raubtier im Gehege zunickt. Der Tonerfleck bleibt im Teppich. Niemand traut sich mit dem Reinigungsgerät in seine Reichweite.", d: ["Taufe mit Toner", "Den Drucker haben wir 'The Beast' genannt, und er hat Toner auf den Teppich gespuckt. Ich nicke ihm jetzt zu, wenn ich vorbeigehe. Der Fleck bleibt. Olga war mit dem Sauger da, sah ihn an und hat am anderen Ende angefangen."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_darkmode_1",
        sender: "Design Team",
        senderId: "design_team",
        subj: "Dark Mode Pflicht?",
        body: "Wir überlegen, alles auf Schwarz umzustellen. Spart Strom und sieht cool aus. Meinung?",
        opts: [
            { t: "JA! MEINE AUGEN!", r: "Du antwortest in Großbuchstaben und mit medizinischer Dringlichkeit. Acht Jahre weißer Hintergrund bei voller Helligkeit - deine Netzhaut hat diese Abstimmung verdient.", d: ["Meine Augen", "'JA!' Das Design-Team denkt über schwarze Hintergründe nach. Acht Jahre habe ich in Weiß gesehen. Wenn ich die Augen zumache, ist da immer noch ein Rechteck, mit einer Taskleiste unten."], m: 2, l: 5, a: -5, b: 0, nextEmail: "mail_darkmode_win" },
            { t: "Nein, ich mag Weiß.", r: "Deine Antwort löst im Entwickler-Kanal eine Schweigeminute aus. Jemand ändert deinen Anzeigenamen im Chat zu 'Tageslicht-Müller'. Das wird hängenbleiben.", d: ["Tageslicht-Müller", "Mir gefällt Weiß, habe ich dem Design-Team geschrieben, sie wollen alles schwarz machen. Eine Minute lang schrieb niemand etwas. Im Chat heiße ich jetzt 'Tageslicht-Müller'. Kevin hat mir seine Sonnenbrille angeboten."], m: 2, l: 0, a: 5, b: 5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_darkmode_win",
        linked: true,
        sender: "Design Team",
        senderId: "design_team",
        subj: "Welcome to the Dark Side",
        body: "Alles ist jetzt schwarz. Leider auch die Schriftfarbe. Wir arbeiten dran.",
        opts: [
            { t: "Ich sehe nichts...", r: "Schwarze Schrift auf schwarzem Grund. Zum Lesen markierst du jetzt jeden Text mit der Maus, wie 1998. Das Design-Team nennt es 'immersiv', du nennst es Blindflug. Aber elegant sieht es aus, das muss man lassen.", d: ["Schwarz auf schwarz", "Alles ist jetzt schwarz, auch die Schrift, das Design-Team arbeitet daran. Zum Lesen markiere ich jeden Satz mit der Maus. Eine Mail habe ich beantwortet, ohne sie zu sehen. Es kam ein Dankeschön, soweit ich das erkennen konnte."], m: 2, l: 10, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_secret_santa_1",
        sender: "Orga Komitee",
        senderId: "party_committee",
        subj: "Wichteln im Juli",
        body: "Wir wollen die Stimmung heben! Zwangswichteln! Du musst ein Geschenk für 'Dr. Wichtig' besorgen. Budget: 5€.",
        opts: [
            { t: "Klopapier einpacken", r: "Du verpackst eine Rolle Klopapier in Geschenkfolie und legst eine Karte bei: 'Für den täglichen Bedarf.' Beim Einpacken fühlt es sich noch wie Satire an. Beim Abgeben schon wie ein Abschiedsbrief.", d: ["Für den täglichen Bedarf", "Wichteln im Juli, ich hatte den Chef gezogen, fünf Euro, und ich habe ihm eine Rolle Klopapier eingepackt. Mit Schleife. 'Für den täglichen Bedarf' steht auf der Karte. Beim Abgeben wurde mir dann doch etwas warm."], m: 5, l: 0, a: -5, b: 10, nextEmail: "mail_santa_fail" },
            { t: "Schokolade kaufen", r: "Du kaufst die Fünf-Euro-Packung Pralinen von der Tankstelle. Niemand wird sich an dieses Geschenk erinnern, und genau das ist der Plan. Unauffälligkeit ist auch eine Strategie.", d: ["Von der Tankstelle", "Beim Wichteln im Juli hatte ich den Chef und habe ihm Pralinen von der Tankstelle geholt, fünf Euro. Niemand wird sich daran erinnern. Es lagen vier gleiche Schachteln auf dem Tisch, und die Kassiererin hatte mir noch zugezwinkert."], m: 5, l: -5, a: 0, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_santa_fail",
        linked: true,
        sender: "Dr. Wichtig",
        senderId: "boss",
        subj: "Ihr Geschenk",
        body: "Müller? War das eine Anspielung auf meine Arbeitsweise? Ich erwarte Sie in meinem Büro. Bringen Sie die Karte mit.",
        opts: [
            { t: "Ups.", r: "Auf dem Weg nach oben formulierst du drei Erklärungen und verwirfst alle. Die Karte liegt bereits auf seinem Schreibtisch, in einer Klarsichthülle. Wie ein Beweisstück. Es ist ein Beweisstück.", d: ["In einer Klarsichthülle", "Ob das eine Anspielung war, wollte der Chef wissen, es ging um das Klopapier vom Wichteln. Drei Erklärungen hatte ich mir auf der Treppe überlegt. Die Karte lag in einer Klarsichthülle vor ihm. Die Rolle stand im Regal, zwischen zwei Pokalen."], m: 5, l: 0, a: 20, b: 10 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 25, ignoreEmail: true }
        ]
    },
    {
        id: "mail_scam_prince_1",
        sender: "Prinz Zamunda",
        senderId: "prince_scam",
        subj: "GOLD GESCHENKT",
        body: "Hallo mein Freund. Ich habe 50 Millionen Goldbarren. Ich brauche dein Konto. 50/50 Split?",
        opts: [
            { t: "'Schick erst eine Probe!'", r: "Du forderst höflich einen Goldbarren als Warenprobe an, Versand bitte frei Haus. Irgendwo auf der Welt seufzt ein Scammer, öffnet aber trotzdem die Vorlage für Stufe 2. Ihr habt beide Zeit.", d: ["Eine Warenprobe", "Um einen Goldbarren gebeten, als Probe, Prinz Zamunda hat fünfzig Millionen davon und braucht mein Konto. Frei Haus. Dann habe ich beim Empfang gefragt, ob etwas Schweres für mich gekommen ist. Man weiß es ja nicht."], m: 2, l: 5, a: 0, b: 0, nextEmail: "mail_scam_prince_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_scam_prince_2",
        linked: true,
        sender: "Prinz Zamunda",
        senderId: "prince_scam",
        subj: "Re: GOLD GESCHENKT",
        body: "Okay, ich habe dir 1 Cent überwiesen. Vertraust du mir jetzt? Bitte Sende Passwort.",
        opts: [
            { t: "Er hat wirklich überwiesen!", r: "Tatsächlich: ein Cent, Verwendungszweck 'Vertrauensbeweis'. Du druckst den Kontoauszug aus und heftest ihn ab, Kategorie 'Beste Investition des Monats'. Das Passwort bekommt er trotzdem nicht.", d: ["Ein Cent", "Der Prinz mit den Goldbarren hat mir wirklich etwas überwiesen, einen Cent, Verwendungszweck 'Vertrauensbeweis'. Ich habe den Auszug abgeheftet. Mein Passwort bekommt er nicht. Holger will jetzt auch einen Prinzen."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_parking_scooter_1",
        sender: "Hausmeister Egon",
        senderId: "egon_caretaker",
        subj: "E-Roller im Flur",
        body: "Wer hat seinen 'Lime-Scooter' im Serverraum geparkt? Er piept alle 30 Sekunden.",
        opts: [
            { t: "Den Roller aus dem Fenster werfen", r: "Du wirfst den Roller in hohem Bogen aus dem Fenster. Er landet weich im Gebüsch und piept dort tapfer weiter, aber gedämpft. Egon schickt dir wortlos ein Foto: Daumen hoch vor Gebüsch.", d: ["Im Gebüsch", "Einen E-Roller aus dem Fenster geworfen, er stand im Serverraum und piepte alle dreißig Sekunden. Er liegt im Gebüsch. Dort piept er weiter, nur leiser. Eine Amsel hat das Geräusch schon nach einer Stunde gekonnt."], m: 5, l: 0, a: -5, b: 0 },
            { t: "Das ist mein Dienstwagen.", r: "Du bekennst dich zum Roller und nennst ihn 'Flottenfahrzeug'. Egon antwortet mit einem Scan der Hausordnung, in dem das Wort 'Flur' viermal unterstrichen ist. Den Serverraum erwähnt er gar nicht erst.", d: ["Ein Flottenfahrzeug", "Egon gesagt, der E-Roller im Serverraum ist mein Dienstwagen. Er schickte mir die Hausordnung, das Wort 'Flur' viermal unterstrichen. Ich habe dann ein Fahrtenbuch angelegt. Es hat einen Eintrag, von hier bis zur Teeküche."], m: 2, l: 5, a: 0, b: 5, nextEmail: "mail_parking_scooter_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_parking_scooter_2",
        linked: true,
        sender: "Hausmeister Egon",
        senderId: "egon_caretaker",
        subj: "Re: E-Roller",
        body: "Hab ihn ans WLAN angeschlossen. Er lädt jetzt Updates runter und blockiert die Leitung. Dein Problem.",
        opts: [
            { t: "Mist.", r: "Der Roller zieht Firmware-Updates und hat sich im WLAN als 'Drucker' angemeldet. Niemand kommt mehr ins Netz. Egon hat aus einer Ordnungswidrigkeit eine Infrastrukturkrise gemacht.", d: ["Als Drucker angemeldet", "Egon hat den E-Roller ins WLAN gehängt, und der lädt jetzt Updates, und niemand kommt mehr ins Netz. Angemeldet hat er sich als Drucker. Es waren schon neun Aufträge in der Warteschlange, und bei jedem hat er geklingelt."], m: 2, l: -5, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_vegan_war_1",
        sender: "Kantinen-Ausschuss",
        senderId: "canteen_committee",
        subj: "Schnitzel-Verbot?",
        body: "Diskussion: Sollen wir den 'Schnitzel-Donnerstag' durch den 'Tofu-Tornado-Tag' ersetzen?",
        opts: [
            { t: "Ja, Tofu ist super.", r: "Deine Zustimmung wird im Protokoll vermerkt. Am nächsten Schnitzel-Donnerstag setzt sich demonstrativ niemand zu dir, und auf deiner Kaffeetasse steht plötzlich 'Verräter'. In Edding. Wasserfest.", d: ["Für den Tofu", "Der Schnitzel-Donnerstag soll weg, dafür kommt Tofu, und ich habe zugestimmt. Es steht im Protokoll. Auf meiner Tasse steht jetzt etwas anderes, 'Verräter', in wasserfest. Ich habe zehn Minuten geschrubbt, sie ist sehr sauber."], m: 2, l: 0, a: 15, b: 0 },
            { t: "'NIEMALS!' - für das Schnitzel kämpfen", r: "Du verfasst ein flammendes Plädoyer für den Schnitzel-Donnerstag. Die IT schließt sich geschlossen an, der Betriebsrat ebenfalls. Selten hat dieses Haus so schnell eine Mehrheit gefunden.", d: ["Für das Schnitzel", "Zwei Seiten für den Schnitzel-Donnerstag geschrieben, er soll durch einen Tag mit Tofu ersetzt werden. Der Betriebsrat ist auf meiner Seite. Egon hat es laut in der Kantine vorgelesen, und an einer Stelle wurde seine Stimme brüchig."], m: 5, l: 5, a: -10, b: 5, nextEmail: "mail_vegan_schnitzel" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_vegan_schnitzel",
        linked: true,
        sender: "Kantinen-Ausschuss",
        senderId: "canteen_committee",
        subj: "Abstimmungsergebnis",
        body: "Das Schnitzel bleibt! Aber es kostet jetzt 9,50€ (Klimazuschlag).",
        opts: [
            { t: "Ein teurer Sieg.", r: "Du überschlägst kurz die Rechnung: 9,50 Euro, davon gefühlt acht für das Wort 'Klimazuschlag'. Du wirst es trotzdem bestellen, und der Ausschuss hat genau damit kalkuliert.", d: ["9,50 Euro", "Wir haben gewonnen, das Schnitzel bleibt, und es kostet jetzt 9,50 Euro, wegen des Klimas. Ich habe nachgerechnet, wie viel Klima das ist. Egon hat seines vorhin schon in sechs Teile geschnitten und jedes davon einzeln angesehen."], m: 2, l: 5, a: 0, b: -5 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_pen_thief_1",
        sender: "Sekretariat",
        senderId: "secretariat",
        subj: "Kugelschreiber Schwund",
        body: "Es fehlen 500 Kugelschreiber. Wer welche hat, bitte zurückgeben. Anonyme Box steht bereit.",
        opts: [
            { t: "Ich weiß von nichts.", r: "Du bestreitest jede Kenntnis und schiebst dabei unauffällig die Schublade zu, in der es verdächtig klappert. Vierzig Stück sind kein Diebstahl. Das ist eine Sammlung.", d: ["Eine Sammlung", "Im Haus fehlen fünfhundert Kugelschreiber, und ich habe geschrieben, ich weiß von nichts. Dabei habe ich mit dem Knie die Schublade zugeschoben. Es klapperte trotzdem. Es sind vierzig, und vier davon schreiben sogar."], m: 2, l: 5, a: 0, b: 0 },
            { t: "Meine 40 Stück zurückgeben", r: "Du kippst deine Schublade über der anonymen Box aus. Es klappert dreißig Sekunden lang, und alle im Flur wissen jetzt sehr genau, wer 'anonym' ist.", d: ["Vierzig Stück", "Alle meine Kugelschreiber in die anonyme Box gekippt, vierzig Stück, das Sekretariat vermisst welche. Es klapperte eine halbe Minute. Auf dem Flur gingen die Türen auf. Den Eingang der Spende wollte ich dann noch quittieren und hatte keinen Stift."], m: 5, l: 0, a: 0, b: 5, nextEmail: "mail_pen_thief_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_pen_thief_2",
        linked: true,
        sender: "Sekretariat",
        senderId: "secretariat",
        subj: "Danke...",
        body: "Danke für die Rückgabe. Warum waren die alle angekaut?! Wir werfen sie weg.",
        opts: [
            { t: "Ich war nervös.", r: "Du antwortest wahrheitsgemäß, dass du nervös warst. Eine Antwort kommt nicht mehr. Stattdessen steht am nächsten Morgen eine ungeöffnete Packung Kugelschreiber auf deinem Schreibtisch, mit einem Post-it: Für Sie. Bitte behalten.", d: ["Ich war nervös", "Das Sekretariat fragt, warum die vierzig Kugelschreiber alle angekaut waren, die ich zurückgegeben habe. Ich war nervös. Eine Antwort kam keine mehr. In der Teeküche hat man mir später den Löffel aus der Hand genommen, sehr freundlich."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_fire_alarm_1",
        sender: "Sicherheit",
        senderId: "security_office",
        subj: "ANGEKÜNDIGTER FEUERALARM",
        body: "Heute um 14:00 testen wir die Sirene. Bitte NICHT in Panik geraten und NICHT aus dem Fenster springen.",
        opts: [
            { t: "Um 14:00 'FEUER!' schreien", r: "Um Punkt 14:00 lieferst du die Begleitstimme zur Sirene. Die Übung bekommt dadurch eine Authentizität, die im Protokoll später als 'unkontrollierte Eigendynamik' auftauchen wird.", d: ["Knietief", "'FEUER!' Um 14:00 war Probealarm, angekündigt, und jemand musste es ja sagen. Es ging alles viel schneller als sonst. Drei Leute sind in den Brunnen gesprungen. Der ist knietief, und der Dritte hat vorher noch die Uhr abgenommen."], m: 5, l: 0, a: 0, b: 10, nextEmail: "mail_fire_chaos" },
            { t: "Ohrstöpsel rein", r: "Du steckst die Ohrstöpsel rein und arbeitest durch den Alarm hindurch wie durch ein schlechtes Meeting. Um dich herum Evakuierung, bei dir: Inbox Zero in Reichweite.", d: ["Ohrstöpsel", "Beim Probealarm die Ohrstöpsel hineingetan und weitergearbeitet. Es war ein stiller, sehr schneller Film, alle liefen nach links. Dann kamen sie von rechts zurück. Holger trug einen Kaktus, ich weiß nicht, wem der gehört."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_fire_chaos",
        linked: true,
        sender: "Sicherheit",
        senderId: "security_office",
        subj: "Manöverkritik",
        body: "Dank Herrn Müller sind 3 Kollegen in den Brunnen gesprungen. Die Übung war ein 'voller Erfolg'.",
        opts: [
            { t: "Gern geschehen.", r: "Du antwortest mit einem Daumen-hoch. Die drei Brunnenspringer sind wohlauf und um eine Geschichte reicher, die auf jeder Weihnachtsfeier der nächsten zehn Jahre erzählt wird. Gelernt hat aus der Übung wie immer: niemand.", d: ["Ein voller Erfolg", "Drei Kollegen sind bei der Feuerübung in den Brunnen gesprungen, weil ich gerufen hatte, und in der Manöverkritik steht das nun mit meinem Namen. Ich habe einen Daumen geschickt. Auf der Heizung am Empfang trocknen sechs Schuhe."], m: 2, l: 0, a: -10, b: 10 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 5, ignoreEmail: true }
        ]
    },
    {
        id: "mail_meme_1",
        sender: "Der lustige Günther",
        senderId: "funny_guenther",
        subj: "Wochenende!!! 🍺🍺",
        body: "Hier ein lustiges Bild von einem Minion, der Bier trinkt! Hahaha! Versteht ihr? Weil Arbeit doof ist!",
        opts: [
            { t: "Günther blockieren", r: "Du richtest eine Regel ein: Alles von Günther wandert ab sofort ungelesen ins Archiv. Irgendwo da drin lachen seine Minions weiter, für immer, ohne Publikum. Ein würdiges Ende.", d: ["Günther im Archiv", "Alles vom lustigen Günther geht jetzt ungelesen ins Archiv, er hatte einen Minion mit Bier geschickt. Später stand er in der Tür. Ob ich es gesehen habe. Er hatte es ausgedruckt dabei."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Fake-Lachen antworten", r: "Du schreibst 'Haha, guter Günther!' und drückst Senden. Ein kleiner Teil von dir kündigt innerlich. Günther wird diese Antwort als Freibrief für die nächsten zweihundert Bilder verstehen.", d: ["Haha, guter Günther", "Vom lustigen Günther kam ein Minion mit Bier, weil Arbeit doof ist, und ich habe geantwortet: 'Haha, guter Günther!' Bis Feierabend hatte ich elf weitere. Auf einem trägt der Minion eine Krawatte, und den fand ich fast gut."], m: 2, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_consultant_1",
        sender: "McKinsey & Partner",
        senderId: "consultants",
        subj: "Effizienz-Analyse",
        body: "Wir prüfen Ihre Abteilung. Bitte protokollieren Sie jeden Toilettengang in Excel.",
        opts: [
            { t: "Excel fälschen", r: "Du trägst für die ganze Woche 'keine Unterbrechungen' ein. Die Berater vermerken dich als 'bemerkenswert effizient' und empfehlen, deine Methode zum Abteilungsstandard zu machen. Die Kollegen wissen noch nichts von ihrem Glück.", d: ["Bemerkenswert effizient", "'Keine Unterbrechungen', die ganze Woche, die Berater wollen jeden Toilettengang in Excel haben. Bemerkenswert effizient, sagen sie. Ich habe drei Stunden gewartet, bis der Flur leer war."], m: 2, l: 5, a: 0, b: 5 },
            { t: "Excel ausfüllen", r: "Du füllst die Tabelle wahrheitsgemäß aus, Spalte für Spalte. Bei der dritten Zeile fragst du dich, was die Beratung kostet, die das später liest. Die Antwort würde dich wütender machen als die Tabelle.", d: ["Spalte für Spalte", "Meine Toilettengänge in eine Excel-Tabelle geschrieben, für die Berater, Spalte für Spalte. Es gibt auch eine für Anmerkungen. Bei der dritten Zeile habe ich überlegt, was der Mensch wohl verdient, der das liest."], m: 5, l: -10, a: 15, b: 0, nextEmail: "mail_consultant_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_consultant_2",
        linked: true,
        sender: "McKinsey & Partner",
        senderId: "consultants",
        subj: "Ergebnis",
        body: "Sie gehen zu oft. Wir empfehlen einen Katheter am Arbeitsplatz, um die Effizienz um 2% zu steigern.",
        opts: [
            { t: "Ich kündige gleich.", r: "Du beginnst drei Antworten und löschst alle drei. Die vierte besteht nur aus dem Wort Katheter und einem Fragezeichen. Auch die löschst du. Der Berater wird nie erfahren, wie knapp er davongekommen ist.", d: ["Mit Fragezeichen", "Die Berater empfehlen mir einen Katheter, für zwei Prozent mehr Effizienz. Vier Antworten angefangen, alle gelöscht. Die letzte war ein einziges Wort mit Fragezeichen. Danach bin ich gegangen, wohin, das steht in der Tabelle."], m: 2, l: 0, a: 20, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_lottery_win_fake",
        sender: "Notar Dr. Fake",
        senderId: "notary_scam",
        subj: "Erbschaft aus Nigeria",
        body: "Ihr ferner Onkel ist gestorben. Er hinterlässt Ihnen eine Diamantenmine. Bitte überweisen Sie 500€ Gebühr.",
        opts: [
            { t: "Seems legit - zahlen", r: "Fünfhundert Euro, überwiesen an einen Prinzen mit Diamantenmine. Die Bestätigungsmail kommt binnen Sekunden, die Diamanten nie. Immerhin hast du jetzt eine Anekdote, die du niemandem erzählen wirst.", d: ["Eine Diamantenmine", "Fünfhundert Euro Gebühr überwiesen, für eine Diamantenmine, von einem Onkel in Nigeria. Die Bestätigung war sofort da. Ich habe dann doch einmal bei meiner Mutter angerufen, wegen des Onkels. Es war ein kurzes Gespräch."], m: 2, l: 0, a: 20, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht. Du bist ja nicht blöd.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_smell_1",
        sender: "Anonym",
        senderId: "anonymous",
        subj: "Geruchsbelästigung",
        body: "Jemand in diesem Büro riecht nach altem Käse und Verzweiflung. Bitte duschen.",
        opts: [
            { t: "Das ist Kevin.", r: "Du antwortest mit einem einzigen Wort: 'Kevin.' Binnen Minuten treffen zwei zustimmende Mails aus anderen Abteilungen ein. Der Fall gilt damit als geklärt. Beweise wurden zu keinem Zeitpunkt erhoben.", d: ["Ein Wort", "'Kevin', mehr habe ich nicht geantwortet, jemand beschwert sich anonym, dass es im Büro nach altem Käse riecht. Zwei Abteilungen gaben mir recht. Er selbst hat auch zugestimmt, er dachte, es geht um das Mittagessen."], m: 2, l: 5, a: -5, b: 0 },
            { t: "Rieche ich das?", r: "Du schnupperst unauffällig an deinem eigenen Ärmel. Das Ergebnis ist nicht eindeutig, und genau das macht dich nervös. Du beschließt, vorsichtshalber gekränkt zu sein.", d: ["Am Ärmel", "Nach Käse und Verzweiflung riecht jemand im Büro, das kam anonym, und ich habe an meinem Ärmel gerochen. Es war nicht eindeutig. Ich habe am anderen gerochen. Dann stand Frau Elster da, und ich tat, als hätte ich mich gekratzt."], m: 2, l: 0, a: 5, b: 5, nextEmail: "mail_smell_2" },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_smell_2",
        linked: true,
        sender: "Anonym",
        senderId: "anonymous",
        subj: "Re: Geruchsbelästigung",
        body: "Ja, Sie sind es. Deo hilft. Danke.",
        opts: [
            { t: "Autsch.", r: "Du liest die Mail dreimal und riechst dann doch noch einmal am Ärmel. Auf dem Heimweg kaufst du Deo, Duschgel und aus Trotz ein Parfüm. Anonym bleibt anonym - aber recht hatte die Person.", d: ["Ja, Sie sind es", "Der Geruch im Büro bin ich, steht in der zweiten anonymen Mail, Deo hilft. Dreimal gelesen. Ich habe welches gekauft, und Duschgel, und ein Parfüm, das heißt 'Titan'. Die Frau an der Kasse hat nichts gesagt und den Beutel zugeknotet."], m: 2, l: 0, a: 10, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_teambuilding_1",
        sender: "HR (Sabine)",
        senderId: "hr_sabine",
        subj: "Teamevent: Wald-Survival",
        body: "Wir setzen euch im Wald aus. Ohne Handys. Wer zuerst zurück ist, wird nicht gefeuert.",
        opts: [
            { t: "Ich nehme ein Messer mit.", r: "Du bestätigst die Teilnahme und beginnst eine Packliste: Messer, Kompass, Müsliriegel, Ersatzsocken. Wenn die Firma Survival will, bekommt sie jemanden, der den Ernstfall wörtlich nimmt.", d: ["Eine Packliste", "HR will uns im Wald aussetzen, ohne Handys, als Teamevent, und ich habe zugesagt. Messer, Kompass, Müsliriegel, Ersatzsocken. Kevin packt auch. Er hat gefragt, ob es im Wald Steckdosen gibt oder ob man das vorher anmelden muss."], m: 2, l: 0, a: 5, b: 5 },
            { t: "Sich rechtzeitig krankmelden", r: "Dein Rücken meldet sich mit tadellosem Timing. Die Beschwerden sind nicht nachweisbar, nicht widerlegbar und halten exakt bis zum Ende des Teamevents an. Ein Klassiker der Arbeitsmedizin.", d: ["Der Rücken", "Zum Teamevent im Wald kann ich leider nicht, mein Rücken hat sich gemeldet. Er macht das sehr zuverlässig. Sabine wünscht gute Besserung und fragt, wie lange. Ich habe im Programm nachgesehen, wann der Bus zurückkommt."], m: 2, l: 10, a: -5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },
    {
        id: "mail_printer_color_cyan",
        sender: "Drucker",
        senderId: "printer",
        subj: "TONER LEER",
        body: "Cyan ist leer. Ich kann dieses Schwarz-Weiß-Dokument nicht drucken, weil ich Cyan brauche um Schwarz zu mischen.",
        opts: [
            { t: "Mit Kugelschreiber abschreiben", r: "Du schreibst das Dokument von Hand ab wie ein Mönch im Skriptorium, nur mit schlechterer Handschrift. Nach der zweiten Seite krampft die Hand. Der Drucker sieht dir dabei zu. Du meinst, ein leises Summen zu hören.", d: ["Wie ein Mönch", "Ein ganzes Dokument mit der Hand abgeschrieben, der Drucker kann kein Schwarz ohne Cyan. Nach zwei Seiten hatte ich einen Krampf. Auf der dritten habe ich den ersten Buchstaben ausgemalt, mit einem kleinen Vogel darin."], m: 10, l: -10, a: 10, b: 0 },
            { t: "Drucker schlagen", r: "Der Schlag ändert nichts am Tonerstand, aber einiges an deinem Innenleben. Der Drucker quittiert ihn mit einer Fehlermeldung, die vorher nicht da war. Ihr versteht euch.", d: ["Cyan", "Den Drucker geschlagen, weil er für ein schwarzes Blatt Cyan braucht. Davon wurde es nicht mehr. Er zeigt jetzt eine Meldung, die ich nicht kannte: 'WHY'. Ich habe ihm danach das Papierfach gerade gerückt."], m: 5, l: 0, a: 5, b: 0 },
            { t: "Löschen & Ignorieren", r: "E-Mail kommentarlos gelöscht.", m: 2, l: 0, a: 0, b: 10, ignoreEmail: true }
        ]
    },


/* ============================================================
   MAIL WAVE (v4.0.0)
   Frau Elster gets her first mails at all (the receipt saga and
   the stocktake with control item 87), Markus his Siri dictations
   and the CC loop, Kevin the attachment classic. Plus office post
   without a character attached: the reply-all lasagne, head
   office's phishing test, the 14-level forward and the
   out-of-office loop. Six chains via nextEmail. For the first
   time mails carry small reputation values (±3-5).
   ============================================================ */

{
    id: "mail_markus_siri",
    sender: "Vertriebsleiter Markus",
    senderId: "markus_head_of_sales",
    subj: "WICHTIG AUS DEM AUTO",
    body: "HALLO MÜLLER AUSRUFEZEICHEN ich brauche DRINGEND die zahlen für Techni Plast KOMMA die vom letzten Quartal PUNKT neuer Absatz\n\nnicht die alten zahlen sondern die NEUEN alten PUNKT\n\ngesendet von meinem iPhone während der Fahrt Siri du kannst jetzt aufhören Siri STOP",
    opts: [
        {
            t: "Präzise nachfragen: WELCHE Zahlen?",
            nextEmail: "mail_markus_siri_2",
            m: 2, l: 0, a: 5, b: 0,
            r: "Du formulierst eine glasklare Rückfrage mit drei Auswahlmöglichkeiten. Die Antwort wird wieder aus dem Auto kommen. Du weißt das. Du fragst trotzdem. Hoffnung ist ein Arbeitsprinzip.",
            d: ["Drei Möglichkeiten", "Markus diktiert aus dem Auto, er braucht Zahlen, die neuen alten, KOMMA. Welche, habe ich gefragt. Drei Möglichkeiten zum Ankreuzen. Siri hat sie ihm vermutlich vorgelesen. Ich hoffe, er stand dabei."]
        },
        {
            t: "Die wahrscheinlichsten Zahlen einfach schicken",
            rep: { "Markus": 3 },
            m: 10, l: 5, a: 0, b: 0,
            r: "Du rätst dich durch den Vertriebs-Dschungel und schickst die Quartalsauswertung TechniPlast. Zwanzig Minuten später: 'PERFEKT DANKE AUSRUFEZEICHEN'. Es waren die richtigen. Diesmal.",
            d: ["Richtig geraten", "Aus dem Auto wollte Markus Zahlen, von TechniPlast, die neuen alten, und ich habe geraten. 'PERFEKT DANKE AUSRUFEZEICHEN'. Ich habe mir aufgeschrieben, welche es waren. Auf dem Zettel steht jetzt: die neuen alten."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 0, a: 0, b: 10,
            r: "Was aus dem Auto kommt, kann im Auto bleiben. Die Mail verschwindet. Markus wird sich melden, sobald er parkt. Also nie."
        }
    ]
},
{
    id: "mail_markus_siri_2",
    linked: true,
    sender: "Vertriebsleiter Markus",
    senderId: "markus_head_of_sales",
    subj: "Re: WICHTIG AUS DEM AUTO",
    body: "NA DIE ZAHLEN HALT AUSRUFEZEICHEN die wo der kunde meinte dass die komisch sind PUNKT\n\nfrag GABI die weiß sowas\n\nSiri sende an Müller nein NICHT an Müller Berger an MÜLLER",
    opts: [
        {
            t: "'Ruf mich an, wenn du geparkt hast'",
            m: 2, l: 5, a: -5, b: 0,
            r: "Die Antwort kommt vier Stunden später: 'BIN GEPARKT wer bist du nochmal FRAGEZEICHEN'. Siri hat den Verlauf gefressen. Das Thema hat sich, wie so vieles bei Markus, unterwegs von selbst erledigt.",
            d: ["Bin geparkt", "Markus soll mich anrufen, wenn er geparkt hat, das hatte ich ihm wegen der Zahlen geschrieben. Es kam nach vier Stunden etwas. 'BIN GEPARKT wer bist du nochmal FRAGEZEICHEN'. Ich habe ihm geschrieben: Müller, PUNKT."]
        },
        {
            t: "Gabi fragen - natürlich weiß sie es",
            rep: { "Gabi": 3 },
            m: 5, l: 0, a: 0, b: -5,
            r: "Gabi weiß es sofort: 'Die Rabattstaffel. Die ist seit März falsch verlinkt, das meint er.' Du schickst die korrigierte Datei. Zwei Menschen in diesem Haus verstehen den Vertrieb: Gabi und niemand sonst.",
            d: ["Seit März", "Welche Zahlen Markus meint, wusste Gabi sofort, es ist die Rabattstaffel, die ist seit März falsch verlinkt. Ich habe die Datei geschickt. Sie hat das neben einem Telefonat gesagt und dabei jemandem den Weg zur Toilette gezeigt."]
        }
    ]
},

{
    id: "mail_markus_loop",
    sender: "Vertriebsleiter Markus",
    senderId: "markus_head_of_sales",
    subj: "WG: WG: Kundenbeschwerde TechniPlast - NUR DAMIT ALLE IM LOOP SIND",
    body: "Team,\n\nich leite das mal an ALLE weiter, volle Transparenz.\n\n@IT: Bitte kurz erklären, warum das System 'langsam' ist.\n@Chef: FYI.\n@Buchhaltung: FYI.\n@Empfang: FYI.\n\nZeit ist Geld!\nM.\n\n[CC: 74 Empfänger, darunter Dr. Wichtig]",
    opts: [
        {
            t: "Allen antworten, sachlich und endgültig",
            m: 10, l: 0, a: 10, b: -5,
            r: "Du erklärst dem gesamten Verteiler in drei nüchternen Sätzen die Ursache (der Kunde nutzt den Client von 2019). Es ist korrekt, transparent und wird von exakt niemandem gelesen. Aber es steht im Loop, und der Loop ist heilig.",
            d: ["74 Empfänger", "Allen 74 Leuten die Ursache erklärt, Markus hatte eine Kundenbeschwerde weitergeleitet, damit jeder im Loop ist. Drei Sätze. Der Kunde benutzt das Programm von 2019. Eine Antwort kam, eine Abwesenheitsnotiz."]
        },
        {
            t: "Nur Markus antworten: 'Sowas klären wir zu zweit'",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: -5, b: 0,
            r: "Er antwortet - selbstverständlich an alle: 'Die IT möchte das bilateral klären AUSRUFEZEICHEN Transparenz sieht anders aus.' Du hast verloren, indem du vernünftig warst. Der Klassiker dieses Hauses.",
            d: ["Zu zweit klären", "Markus geschrieben, dass wir das mit der Beschwerde zu zweit klären, und nur ihm. Er antwortete an alle. 'Transparenz sieht anders aus.' In der Teeküche hat mich dann jemand aus dem Lager gefragt, was ich denn zu verbergen habe."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 0, a: 0, b: 10,
            r: "Der Loop rauscht ohne dich weiter. In Mail vierzehn der Kette wird jemand vorschlagen, 'das in einem Termin zu besprechen'. Du wirst eingeladen werden. Man entkommt dem Loop nicht. Man vertagt ihn."
        }
    ]
},

{
    id: "mail_elster_349",
    sender: "Frau Elster (Buchhaltung)",
    senderId: "elster_accounts",
    subj: "Fehlender Beleg: 3,49 EUR (USB-Kabel) - 3. Erinnerung",
    body: "Sehr geehrter Herr Müller,\n\nzum dritten Mal erinnere ich an den fehlenden Originalbeleg zur Barauslage vom 12.06. (USB-Kabel, 3,49 EUR).\n\nOhne Beleg keine Erstattung. Ohne Klärung kein sauberer Jahresabschluss.\n\nFristsetzung: Freitag, 12:00 Uhr.\n\nMit freundlichen Grüßen\nE. Elster\n\n(Diese E-Mail wurde vor dem Versand auf Rechtschreibung geprüft.)",
    opts: [
        {
            t: "Die Schreibtisch-Archäologie beginnen",
            nextEmail: "mail_elster_349_2",
            m: 15, l: -5, a: 10, b: 0,
            r: "Nach einer Viertelstunde Grabung durch drei Schubladen-Schichten: Der Beleg klebt an einem Hustenbonbon. Er ist verknittert, aber lesbar. Du scannst ihn mit der Sorgfalt eines Restaurators und reichst ihn ein.",
            d: ["Am Hustenbonbon", "Den Beleg für das USB-Kabel gefunden, 3,49 Euro, Frau Elster hatte zum dritten Mal gemahnt. Er klebte an einem Hustenbonbon. Eine Viertelstunde habe ich gegraben, durch drei Schichten. In der untersten lag ein Kalender mit Dinosauriern."]
        },
        {
            t: "'Vergessen wir die 3,49 einfach'",
            rep: { "Frau Elster": -5 },
            m: 2, l: 5, a: 0, b: 5,
            r: "Fataler Irrtum. Es geht nicht um 3,49 Euro. Es ging NIE um 3,49 Euro. Es geht um das Prinzip, und das Prinzip führt jetzt einen offenen Posten mit deinem Namen. Ihre Antwort: 'Verzicht ist buchhalterisch KEINE Klärung.'",
            d: ["Verzicht ist keine Klärung", "Frau Elster vorgeschlagen, dass wir die 3,49 Euro für das USB-Kabel vergessen. Das geht nicht. 'Verzicht ist buchhalterisch KEINE Klärung.' Ich bin jetzt ein offener Posten. Sie hat mir die Nummer gesagt, unter der ich geführt werde."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 0, a: 0, b: 10,
            r: "Die vierte Erinnerung wird per Hauspost kommen. Ausgedruckt. Mit beigelegtem Lesebestätigungs-Formular. Es gibt Gegner, gegen die Ignorieren keine Strategie ist, sondern nur eine Fristverlängerung."
        }
    ]
},
{
    id: "mail_elster_349_2",
    linked: true,
    sender: "Frau Elster (Buchhaltung)",
    senderId: "elster_accounts",
    subj: "Re: Fehlender Beleg - ERLEDIGT",
    body: "Sehr geehrter Herr Müller,\n\nder Beleg ist eingegangen und verbucht. Der Vorgang ist geschlossen.\n\nAnbei zur Kenntnis: Ihre Erstattung (3,49 EUR) sowie 0,12 EUR Verzugsausgleich, den Sie nicht beantragt haben, der Ihnen jedoch zusteht.\n\nOrdnung ist keine Schikane.\nE. Elster",
    opts: [
        {
            t: "Die 12 Cent gebührend würdigen",
            rep: { "Frau Elster": 5 },
            m: 2, l: 0, a: -5, b: 0,
            r: "Du antwortest: 'Die 12 Cent haben meinen Tag gerettet.' Ihre Antwort kommt nach neunzig Sekunden: 'Das war der Zweck.' Irgendwo hinter den Aktenbergen hat Frau Elster gelächelt. Davon ist auszugehen.",
            d: ["Zwölf Cent", "Frau Elster hat mir zwölf Cent Verzugsausgleich überwiesen, die stehen mir zu, wegen des USB-Kabels. Ich habe geschrieben, dass sie meinen Tag gerettet haben. 'Das war der Zweck.' Es hat neunzig Sekunden gedauert, ich habe mitgezählt."]
        },
        {
            t: "Kommentarlos abheften",
            m: 2, l: -5, a: 0, b: 0,
            r: "Vorgang geschlossen, Ablage, fertig. Die 12 Cent bleiben unkommentiert. Es war eine ausgestreckte Hand in Centbeträgen, und du hast sie übersehen. Buchhalterisch korrekt. Menschlich verbesserungsfähig.",
            d: ["Abgeheftet", "Der Beleg für das USB-Kabel ist verbucht, es gab 3,49 Euro und zwölf Cent dazu, um die ich nicht gebeten hatte. Ich habe es abgeheftet. Frau Elster sah kurz auf, als ich an ihrer Tür vorbeiging, und dann wieder auf ihr Blatt."]
        }
    ]
},

{
    id: "mail_elster_inventur",
    sender: "Frau Elster (Buchhaltung)",
    senderId: "elster_accounts",
    subj: "Jahresinventur IT: Bestätigung Anlagennummern (214 Positionen)",
    body: "Sehr geehrter Herr Müller,\n\nanbei die Anlagenliste der IT (214 Positionen). Bitte prüfen Sie JEDE Position auf tatsächliches Vorhandensein und bestätigen Sie bis Monatsende.\n\nStichprobenkontrollen behalte ich mir vor.\n\nMit freundlichen Grüßen\nE. Elster",
    opts: [
        {
            t: "Alle 214 blind bestätigen",
            nextEmail: "mail_elster_inventur_2b",
            m: 5, l: 10, a: 0, b: 0,
            r: "Zweihundertvierzehn Häkchen in vier Minuten - ein neuer Hausrekord. Die Liste geht bestätigt zurück an die Buchhaltung, wo Frau Elster sie mit einem ganz bestimmten Blick öffnen wird.",
            d: ["Vier Minuten", "214 Geräte bestätigt, für die Inventur, in vier Minuten, gesehen habe ich davon den Monitor. Frau Elster will Stichproben machen. Beim Absenden war mir, als hätte irgendwo in der Liste ein Jahr gestanden, das nicht passt."]
        },
        {
            t: "An Kevin delegieren: Inventur-Praxis!",
            rep: { "Kevin": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Kevin zieht begeistert mit Klemmbrett los. Rückmeldung nach drei Stunden: '213 gefunden! Und was ist ein Quantenrechner?' Der Junge hat die Kontrollposition entdeckt, ohne zu ahnen, dass es eine war. Instinkt kann man nicht lehren.",
            d: ["Mit Klemmbrett", "Kevin macht für mich die Inventur, 214 Positionen, er ging mit einem Klemmbrett los und hatte sich gekämmt. Nach drei Stunden kam er wieder. '213 gefunden! Und was ist ein Quantenrechner?' Er hat sogar unter Holger nachgesehen."]
        },
        {
            t: "Gewissenhaft prüfen, Auffälligkeiten melden",
            nextEmail: "mail_elster_inventur_2a",
            m: 25, l: -10, a: 15, b: 0,
            r: "Ein Nachmittag zwischen Racks, Schränken und Egons Kellerregalen. 209 Positionen: vorhanden. Vier: verschollen. Und Position 87, 'Quantenrechner QX-1, Anschaffung 1997', kann unmöglich existieren. Du meldest exakt das - samt der Frage, was ein Quantenrechner 1997 gekostet haben soll.",
            d: ["Position 87", "Alle 214 Geräte der Inventur gesucht, in Racks, Schränken und in Egons Keller, vier sind weg. Und ein Quantenrechner von 1997 kann nicht sein. Ich habe es Frau Elster gemeldet und gefragt, was er gekostet hat."]
        }
    ]
},
{
    id: "mail_elster_inventur_2a",
    linked: true,
    sender: "Frau Elster (Buchhaltung)",
    senderId: "elster_accounts",
    subj: "Re: Jahresinventur - Position 87",
    body: "Sehr geehrter Herr Müller,\n\nPosition 87 war eine Kontrollposition.\n\nSie sind der Erste seit Einführung dieser Praxis (2011), der sie beanstandet hat.\n\nIch habe Sie auf die Liste der prüfungssicheren Ansprechpartner gesetzt. Diese Liste umfasst nunmehr zwei Namen.\n\nE. Elster",
    opts: [
        {
            t: "Still stolz sein",
            rep: { "Frau Elster": 3 },
            m: 2, l: 5, a: -10, b: 0,
            r: "Manche Auszeichnungen brauchen keine Antwort. Du bist jetzt prüfungssicher - ein Adelstitel, den es offiziell nicht gibt und der in diesem Haus trotzdem mehr wiegt als jede Beförderung.",
            d: ["Prüfungssicher", "Den Quantenrechner in der Inventur hatte Frau Elster erfunden, zur Kontrolle, seit 2011 ist es keinem aufgefallen. Mir schon. Ich stehe jetzt auf einer Liste mit zwei Namen. Ich bin danach etwas gerader über den Flur gegangen."]
        },
        {
            t: "'Wer ist der andere Name?'",
            rep: { "Frau Elster": 5 },
            m: 2, l: 0, a: 0, b: 0,
            r: "Die Antwort kommt umgehend und besteht aus einem Wort: 'Ich.' Mehr Ehre passt in dieser Firma nicht in eine Zeile. Du druckst die Mail nicht aus. Aber es war knapp.",
            d: ["Der andere Name", "Auf Frau Elsters Liste der Prüfungssicheren stehen zwei, weil ich den falschen Quantenrechner bemerkt habe, und ich wollte wissen, wer der andere ist. 'Ich.' Der Cursor stand dann schon auf Drucken. Ich habe die Hand wieder weggenommen."]
        }
    ]
},
{
    id: "mail_elster_inventur_2b",
    linked: true,
    sender: "Frau Elster (Buchhaltung)",
    senderId: "elster_accounts",
    subj: "Re: Jahresinventur - Rückfrage zu Position 87",
    body: "Sehr geehrter Herr Müller,\n\nSie bestätigen das Vorhandensein von Position 87: 'Quantenrechner QX-1, Anschaffung 1997'.\n\nDiese Position habe ich zu Kontrollzwecken erfunden.\n\nIch schlage vor, Sie prüfen die Liste erneut. Diesmal mit den Augen.\n\nE. Elster",
    opts: [
        {
            t: "Zerknirscht wirklich prüfen",
            rep: { "Frau Elster": 3 },
            m: 25, l: -5, a: 15, b: 0,
            r: "Die zweite Runde machst du richtig: jede Position, jeder Raum, Egons Keller inklusive. Vier Geräte bleiben verschollen, der Rest stimmt. Ihre Antwort auf deine korrigierte Liste: 'Sehen Sie. Ging doch.' Es klingt fast mütterlich. Fast.",
            d: ["Diesmal mit den Augen", "Frau Elster hatte einen Quantenrechner in die Inventur geschrieben, zur Kontrolle, und ich hatte ihn bestätigt. Also noch einmal, alle 214, mit Egons Keller. 'Sehen Sie. Ging doch.' Ich hatte Spinnweben im Haar, und sie hat mir eines weggenommen."]
        },
        {
            t: "'Der Quantenrechner steht bei Egon im Keller'",
            rep: { "Frau Elster": -5 },
            m: 2, l: 10, a: 0, b: 5,
            r: "Humor ist bei Kontrollpositionen nicht vorgesehen. Ihre Antwort besteht aus einem Satz: 'Ich habe Egon gefragt.' Du hast verloren. Egon übrigens auch - er hat gesagt: 'Kann sein.' Jetzt sucht die Buchhaltung einen Quantenrechner von 1997.",
            d: ["Kann sein", "Den Quantenrechner in der Inventur hatte Frau Elster erfunden, und ich habe geschrieben, er steht bei Egon im Keller. Sie hat Egon gefragt. 'Kann sein', sagt er. Jetzt suchen sie. Ich habe sie vorhin mit einer Taschenlampe hinuntergehen sehen."]
        }
    ]
},

{
    id: "mail_kevin_anhang",
    sender: "Kevin (Azubi)",
    senderId: "kevin_apprentice",
    subj: "die datei",
    body: "hier die datei die du wolltest\n\nlg kevin",
    opts: [
        {
            t: "Selbst per Fernwartung nachsehen",
            m: 10, l: 5, a: 5, b: 0,
            r: "Du findest die Datei auf seinem Desktop. Sie heißt 'endgültig_final_NEU(3).xlsx' und liegt direkt neben 'endgültig_final_NEU(2).xlsx' und 'endgültig_final.xlsx'. Du nimmst die mit der höchsten Zahl. Hoffentlich zählt Kevin so wie der Rest der Menschheit.",
            d: ["Die höchste Zahl", "Kevin wollte mir eine Datei schicken und hat sie vergessen, da habe ich auf seinem Rechner nachgesehen. Es gab drei. Eine heißt 'endgültig_final_NEU(3).xlsx', die habe ich genommen. Daneben lag ein Ordner, 'wirklich', der war leer."]
        },
        {
            t: "'Kevin. Der Anhang.'",
            nextEmail: "mail_kevin_anhang_2",
            m: 2, l: 0, a: 5, b: 0,
            r: "Du antwortest mit drei Wörtern. Mehr braucht es nicht. Mehr würde auch nichts ändern.",
            d: ["Der Anhang", "In Kevins Mail stand, hier ist die Datei, und es war keine da. Ich habe geschrieben: 'Kevin. Der Anhang.' Durch die Wand hörte ich ein 'Oh'. Dann Tippen. Dann noch eines."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 0, a: 0, b: 5,
            r: "Wenn es wichtig ist, kommt es wieder. Bei Kevin kommt es immer wieder. Meistens dreifach und mit Emoji."
        }
    ]
},
{
    id: "mail_kevin_anhang_2",
    linked: true,
    sender: "Kevin (Azubi)",
    senderId: "kevin_apprentice",
    subj: "Re: die datei",
    body: "omg sorry 🙈 jetzt aber wirklich\n\nlg kevin",
    opts: [
        {
            t: "Anrufen und es beenden",
            m: 5, l: 0, a: 5, b: 0,
            r: "'Ach DESHALB ging die Mail so schnell raus!' Vierzig Sekunden Telefon lösen, was zwei Mails nicht konnten. Die Datei kommt an. Als Download-Link. Immerhin.",
            d: ["Vierzig Sekunden", "Kevin angerufen, seine zweite Mail kam auch ohne Datei. 'Ach DESHALB ging die Mail so schnell raus!' Dann war sie da, als Link. Er hatte sie irgendwo hochgeladen, wo man vorher ein Quiz über Hunderassen machen muss."]
        },
        {
            t: "Schweigend warten - er merkt es selbst",
            nextEmail: "mail_kevin_anhang_3",
            m: 2, l: 5, a: 0, b: 0,
            r: "Wieder kein Anhang. Du antwortest nicht. Kevin wird es selbst bemerken - erfahrungsgemäß nach elf Minuten, wenn die Scham durch die Kopfhörer sickert.",
            d: ["Nach elf Minuten", "Geschwiegen, auch in Kevins zweiter Mail war keine Datei. Nach elf Minuten merkt er es meistens. Ich habe auf die Uhr gesehen. Bei zehn hörte die Musik in seinen Kopfhörern auf, bei elf rollte sein Stuhl zurück."]
        }
    ]
},
{
    id: "mail_kevin_anhang_3",
    linked: true,
    sender: "Kevin (Azubi)",
    senderId: "kevin_apprentice",
    subj: "Re: Re: die datei",
    body: "ok JETZT hab ichs gecheckt 😅 anbei!!\n\nlg kevin\n\n[Anhang: IMG_20260801_1337.jpg, 4,2 MB]",
    opts: [
        {
            t: "Hingehen und die Anhang-Schulung halten",
            rep: { "Kevin": 5 },
            m: 10, l: -5, a: 5, b: 0,
            r: "Du zeigst ihm das Büroklammer-Symbol. Kevin: 'DA ist das!' Er notiert es sich - als Sprachnachricht an sich selbst, aber er notiert es. Die Datei kommt zwei Minuten später an. Als echter Anhang. Es ist Wachstum. Irgendeine Form davon.",
            d: ["Die Büroklammer", "Kevin gezeigt, wo man eine Datei anhängt, er hatte mir ein Foto von seinem Bildschirm geschickt. 'DA ist das!' Er hat es sich als Sprachnachricht notiert. Zwei Minuten später war die Datei da. Und kurz darauf die Sprachnachricht."]
        },
        {
            t: "Das Foto für die Ewigkeit sichern",
            m: 2, l: 5, a: -5, b: 0,
            r: "Der Anhang ist ein Foto seines Bildschirms, auf dem die geöffnete Datei zu sehen ist. Scharf fotografiert immerhin. Das Bild wandert in deinen Ordner 'Beweise'. Bei seiner Abschlussfeier wird es eine Diashow geben. Du sammelst bereits.",
            d: ["Scharf fotografiert", "Statt der Datei hat mir Kevin ein Foto von seinem Bildschirm geschickt, darauf ist sie zu sehen. Es ist scharf. In der Scheibe spiegelt er sich, mit Daumen hoch. Es liegt jetzt in meinem Ordner 'Beweise', für die Abschlussfeier."]
        }
    ]
},

{
    id: "mail_allhands_lasagne",
    blockStory: "path_bernd_snitch",
    sender: "Bernd (Vertrieb)",
    senderId: "bernd_sales",
    subj: "WER hat meine Lasagne aus dem Kühlschrank genommen???",
    body: "Liebe 'Kollegen',\n\nmeine Lasagne (BESCHRIFTET!) ist aus dem Kühlschrank verschwunden. Die Tupperdose war ein Geschenk meiner Mutter.\n\nIch erwarte Aufklärung.\n\n- Bernd (1. OG)\n\n[An: Alle. Es liegen bereits 23 Antworten an alle vor.]",
    opts: [
        {
            t: "Die 23 Antworten genüsslich lesen",
            m: 10, l: 10, a: -10, b: 0,
            r: "Die Kette enthält: zwei gegenseitige Verdächtigungen, eine Grundsatzdebatte über Kühlschrank-Ethik, ein Meme und Frau Elsters trockenen Verweis auf die Kühlschrankordnung. Beste Unterhaltung des Tages, völlig kostenlos. Also fast: Es war Arbeitszeit.",
            d: ["23 Antworten", "Bernds Lasagne ist weg, sie war beschriftet, und dazu gab es 23 Antworten an alle. Ich habe jede gelesen. Zwei verdächtigen einander. Frau Elster verweist auf die Kühlschrankordnung, Absatz vier, den hat sie auch selbst geschrieben."]
        },
        {
            t: "Die IT-Karte spielen: 'Ich kann die Küchen-Logs prüfen'",
            nextEmail: "mail_allhands_lasagne_2",
            m: 5, l: 5, a: -5, b: 5,
            r: "Es gibt keine Küchen-Logs. Aber das weiß der Verteiler nicht. Deine Mail erzeugt im Thread eine sofortige, fast hörbare Stille. Macht fühlt sich exakt so an.",
            d: ["Küchen-Logs", "Bernd sucht seine Lasagne, und ich habe allen geschrieben, dass ich die Küchen-Logs prüfen kann. Die gibt es nicht. Es wurde sofort still. Beim Kaffeeholen haben danach drei Leute dem Kühlschrank zugewinkt."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 0, a: 0, b: 5,
            r: "Die Lawine rollt auch ohne dich. Morgen ist Bernds Lasagne Flurfolklore, übermorgen Legende, und in einem Jahr schwören drei Zeugen, es sei eine Königsberger-Klopse-Affäre gewesen."
        }
    ]
},
{
    id: "mail_allhands_lasagne_2",
    blockStory: "path_bernd_snitch",
    linked: true,
    sender: "Jürgen (Vertrieb)",
    senderId: "juergen_sales",
    subj: "Re: WER hat meine Lasagne... (PRIVAT)",
    body: "Herr Müller,\n\nkurze private Nachfrage unter uns: Diese 'Küchen-Logs'... was genau loggen die? Und seit wann?\n\nRein interessehalber.\n\n- Jürgen (1. OG)",
    opts: [
        {
            t: "'Jürgen. Wir beide wissen es.'",
            m: 5, l: 0, a: -5, b: 0,
            r: "Jürgen antwortet nicht. Muss er auch nicht. In der Kantine stellt er dir fortan wortlos den Nachtisch mit aufs Tablett. Schweigegeld in Puddingform. Du nimmst es an. Man muss auch nehmen können.",
            d: ["Vanille", "'Wir beide wissen es', habe ich Jürgen geschrieben, er hatte gefragt, was die Küchen-Logs genau loggen. Er hat nicht geantwortet. In der Kantine stellte er mir seinen Pudding aufs Tablett, ohne mich anzusehen. Vanille."]
        },
        {
            t: "'Alles. Seit 2019.'",
            m: 2, l: 5, a: -10, b: 0,
            r: "Eine Stunde später steht eine neue, versiegelte Lasagne im Kühlschrank. Daneben ein Zettel: 'Für Bernd. Von einem Freund.' Fall geschlossen - ohne Urteil, ohne Beweis, ohne ein einziges echtes Log. Justiz durch Bluff. Die günstigste Form.",
            d: ["Alles, seit 2019", "Die Küchen-Logs loggen alles, seit 2019, habe ich Jürgen geschrieben, es gibt sie gar nicht. Eine Stunde später stand eine neue Lasagne im Kühlschrank. 'Für Bernd. Von einem Freund.' Und meine Milch war aufgefüllt."]
        }
    ]
},

{
    id: "mail_security_test",
    sender: "IT-Security (Konzernzentrale)",
    senderId: "group_it_security",
    subj: "Ihre Paketzustellung wartet! Jetzt Zustellgebühr zahlen (1,99 EUR)",
    body: "Sehr geehrter Kunde,\n\nIhr Paket Nr. DE-8471-B kann nicht zugestellt werden. Bitte bestätigen Sie die Zustellgebühr über den folgenden Link.\n\n[Klassische Phishing-Optik in schlechtem Deutsch. Aber der Mail-Header verrät dem geübten Auge: Absender ist die eigene Konzern-Security. Es ist der jährliche Phishing-TEST.]",
    opts: [
        {
            t: "Die halbe Firma vorwarnen",
            m: 5, l: 5, a: -5, b: 5,
            r: "Deine Flurfunk-Warnung lotst Dutzende Kollegen sicher durch den Test. Die Konzern-Security staunt über die beste Quote der Firmengeschichte - 98 Prozent - und kündigt an, 'die Testmethodik zu überprüfen'. Du hast eine Statistik geheilt und sie dadurch verdächtig gemacht.",
            d: ["98 Prozent", "Überall herumerzählt, dass ein falsches Paket kommt, es war der Test der Konzern-Security. 98 Prozent haben bestanden. Das ist ihnen nicht geheuer. Sie prüfen jetzt den Test, und mich haben sie gefragt, ob mir etwas aufgefallen ist."]
        },
        {
            t: "Vorbildlich als Phishing melden",
            m: 2, l: 0, a: 0, b: -5,
            r: "Der Musterknaben-Klick. Sekunden später: 'Glückwunsch! Sie haben den Test bestanden.' Du bist jetzt Teil einer Statistik, die in einer Vorstandsfolie enden wird. Immerhin auf der grünen Balkenseite.",
            d: ["Bestanden", "Eine Mail über ein Paket gemeldet, 1,99 Euro, es war der jährliche Test von der Konzern-Security. 'Glückwunsch!' Ich bin jetzt ein Stück von einem grünen Balken. Ich habe mir vorgestellt, welches, eher unten links."]
        },
        {
            t: "Absichtlich klicken - Forschungszwecke",
            nextEmail: "mail_security_test_2",
            m: 5, l: 10, a: 0, b: 0,
            r: "Wissenschaftliche Neugier: Was passiert bei Klick? Der Link führt auf eine Belehrungsseite mit trauriger Schild-Grafik ('Das hätte ein echter Angriff sein können!') - und einer automatischen Konsequenz, die du eine Sekunde zu spät liest.",
            d: ["Zu Forschungszwecken", "Mit Absicht auf den Phishing-Test geklickt, ich wollte sehen, was dann kommt. Ein trauriges Schild. Darunter stand noch etwas, klein, mit einem Datum. Ich hatte das Fenster schon halb geschlossen, da las ich 'automatisch angemeldet'."]
        }
    ]
},
{
    id: "mail_security_test_2",
    linked: true,
    sender: "IT-Security (Konzernzentrale)",
    senderId: "group_it_security",
    subj: "Pflichtschulung: Phishing erkennen - Grundlagen (45 Min.)",
    body: "Sehr geehrter Herr Müller,\n\naufgrund Ihres Klickverhaltens wurden Sie automatisch für die Schulung 'Phishing erkennen - Grundlagen' angemeldet.\n\nDie Teilnahme ist verpflichtend und wird protokolliert.\n\nIhre IT-Security",
    opts: [
        {
            t: "'Ich BIN die IT.'",
            m: 10, l: 0, a: 10, b: 5,
            r: "Die Antwort der Konzern-Security kommt formvollendet: 'Gerade Administratoren sind ein Hochrisiko-Ziel. Die Teilnahme bleibt verpflichtend.' Sie haben recht, und das ist das Ärgerlichste daran. Die Schulung wartet. Sie wartet geduldig.",
            d: ["Beginnen", "Ich BIN die IT, habe ich geschrieben, sie schicken mich in eine Schulung, 'Phishing erkennen - Grundlagen', wegen eines Klicks. Gerade dann, sagen sie. Da ist etwas dran. Ich habe noch eine Weile auf den Knopf 'Beginnen' gesehen."]
        },
        {
            t: "Die 45 Minuten würdevoll absitzen",
            m: 30, l: 10, a: 15, b: 0,
            r: "Du - hauptberuflich der Mensch, der diese Schulung halten könnte - klickst dich durch Module wie 'Was ist ein Link?'. Das Abschlusszertifikat druckst du aus und hängst es ins Büro. Als Mahnung. Oder Trophäe. Die Grenze ist fließend.",
            d: ["Was ist ein Link", "45 Minuten Schulung abgesessen, 'Phishing erkennen - Grundlagen', das erste Kapitel hieß 'Was ist ein Link?'. Man musste auf einen klicken. Das Zertifikat hängt jetzt im Büro. Kevin wollte wissen, ob das schwer war."]
        }
    ]
},

{
    id: "mail_treiber_kette",
    sender: "Kollegin Petra",
    senderId: "petra_colleague",
    subj: "WG: WG: AW: WG: Re: AW: Drucker 3. OG",
    body: "Hallo IT,\n\nkönnen Sie da mal draufschauen? Kam gerade so rein, keiner weiß mehr, worum es ursprünglich ging.\n\nVG Petra\n\n[Darunter: vierzehn Weiterleitungsebenen aus drei Wochen, sieben Signaturen, zwei automatische Abwesenheitsnotizen]",
    opts: [
        {
            t: "Mail-Archäologie: bis zur Urfrage graben",
            m: 15, l: -5, a: 10, b: 0,
            r: "Vierzehn Ebenen tiefer, datiert vor drei Wochen, findest du die Urfrage: 'Ist der Drucker im 3. OG eigentlich neu?' Er war neu. Er ist es nicht mehr. Die Frage hat sich durch reine Weiterleitungsdauer selbst beantwortet. Du dokumentierst den Fund wie ein Höhlenforscher.",
            d: ["Vierzehn Ebenen", "Petra hat mir eine Mail weitergeleitet, von der keiner mehr weiß, worum es ging, und ich habe mich bis unten durchgegraben. Vierzehn Ebenen, drei Wochen. Ganz unten stand: 'Ist der Drucker im 3. OG eigentlich neu?'"]
        },
        {
            t: "Ganz oben antworten: 'Was ist die Frage?'",
            m: 2, l: 0, a: 5, b: 0,
            r: "Deine Gegenfrage wird umgehend an vier Personen weitergeleitet, von denen zwei abwesend sind. Die Kette wächst um drei Ebenen. Du bist jetzt Teil des Problems, das du lösen wolltest. So vermehrt sich Bürokratie: durch Berührung.",
            d: ["Was ist die Frage", "Auf eine Mail mit vierzehn Weiterleitungen geantwortet, was denn die Frage ist. Petra hat das an vier Leute weitergeleitet. Zwei davon sind im Urlaub. Am Ende bekam ich sie selbst wieder, mit der Bitte, einmal draufzuschauen."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 0, a: 0, b: 5,
            r: "Die Kette wird auch ohne dich weiterwachsen. Irgendwann erreicht sie kritische Masse und kollabiert unter ihrem eigenen Gewicht zu einem Meeting. So enden sie alle."
        }
    ]
},

{
    id: "mail_ooo_loop",
    sender: "Systembenachrichtigung",
    senderId: "system_notification",
    subj: "[WARNUNG] Postfach-Volumen: 3.412 neue Nachrichten seit 11:02 Uhr",
    body: "Automatische Meldung:\n\nZwei Abwesenheitsnotizen (H. Bergmann / K. Winter) beantworten einander seit 11:02 Uhr.\n\nSie sind als Postmaster im CC jeder einzelnen Nachricht.\n\nAktuelle Rate: 14 Mails/Minute. Tendenz: steigend.",
    opts: [
        {
            t: "Die Schleife serverseitig töten",
            m: 10, l: -5, a: 5, b: -5,
            r: "Zwei Mail-Regeln, ein Neustart des Auto-Responders: Stille. Danach löschst du 3.412 Systemmails mit einem einzigen, zutiefst befriedigenden Klick. Bergmann und Winter kehren irgendwann aus dem Urlaub zurück und werden nie erfahren, welchen Sturm ihre Höflichkeit entfacht hat.",
            d: ["Stille", "Zwei Abwesenheitsnotizen haben einander geantwortet, 3.412 Mal, und ich habe sie getrennt. Dann alles gelöscht, mit einem Klick. Bergmann und Winter sind beide am Meer. In der letzten stand noch, sie freuen sich auf meine Nachricht."]
        },
        {
            t: "Erst noch zuschauen, wie weit es geht",
            m: 5, l: 10, a: -5, b: 5,
            r: "Es hat etwas Meditatives: zwei Maschinen, die einander unermüdlich versichern, gerade nicht da zu sein. Bei fünftausend greifst du ein. Der Screenshot des Zählers bei 4.999 hängt jetzt in deinem Ordner für besondere Momente.",
            d: ["Bei 4.999", "Zwei Leute im Urlaub, und ihre Postfächer versichern einander, dass sie nicht da sind. Ich habe zugesehen. Bei 4.999 habe ich ein Bild gemacht und bei fünftausend abgeschaltet. Holger war beim Zusehen eingenickt, er sagte noch 'Tor'."]
        },
        {
            t: "Physik entscheiden lassen: Speicher ist endlich",
            m: 2, l: 10, a: 0, b: 10,
            r: "Irgendwann ist jeder Speicher voll, das regelt sich also von selbst. Leider gehört der Speicher der Firma, und das Monitoring der Konzernzentrale sieht ihn in Echtzeit volllaufen. Die Nachfrage von oben ist schneller als der Überlauf. Deutlich schneller.",
            d: ["Speicher ist endlich", "Zwei Abwesenheitsnotizen schreiben sich, vierzehn Mails in der Minute, und ich dachte, irgendwann ist der Speicher eben voll. Dann rief die Konzernzentrale an. Sie sahen ihm beim Volllaufen zu, live, und ich sollte raten, bei wie viel Prozent wir sind."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): inbox bait - the dutiful reply is the
   expensive one.
   ============================================================ */

{
    id: "mail_falle_fuenf_minuten",
    sender: "Dr. Wichtig",
    senderId: "boss",
    subj: "Kurze Frage",
    body: "Herr Müller,\n\nhaben Sie nachher fünf Minuten für mich?\n\nW.",
    opts: [
        {
            t: "'Worum geht es denn?'",
            m: 2, l: 0, a: 5, b: 15,
            r: "Eine völlig vernünftige Rückfrage - nur liest sie sich auf Vorstandsebene anders: Wer nach dem Thema fragt, verhandelt über seine Verfügbarkeit. Die Antwort kommt nach vier Stunden und besteht aus einem einzigen Satz: 'Um fünf Minuten, Herr Müller.' Der Termin steht jetzt trotzdem. Die Verstimmung auch.",
            d: ["Um fünf Minuten", "Worum es geht, habe ich den Chef gefragt, er wollte fünf Minuten von mir. Vier Stunden später kam die Antwort. 'Um fünf Minuten, Herr Müller.' Ich habe es dreimal gelesen, erst laut, dann leiser."]
        },
        {
            t: "'Selbstverständlich, jederzeit!'",
            m: 25, l: 5, a: 25, b: 0,
            r: "Die fünf Minuten beginnen pünktlich und enden als Projektskizze: Dr. Wichtig möchte 'die Digitalisierung nochmal ganz neu denken', und weil du so bereitwillig Zeit hattest, denkst du sie jetzt mit. Erste Arbeitsfassung: bis Freitag. Fünf Minuten sind in Chefzeit eine Währung mit sehr eigenem Wechselkurs.",
            d: ["Jederzeit", "Fünf Minuten für den Chef gehabt, selbstverständlich, und jetzt soll ich mit ihm die Digitalisierung neu denken, bis Freitag, erste Fassung. Er hat einen Kreis auf ein Blatt gemalt und es mir mitgegeben. Der Kreis ist nicht ganz zu."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 5, a: 0, b: 15,
            r: "Man ignoriert keine Zweizeiler vom CEO - Zweizeiler vom CEO sind keine Mails, sie sind Vorladungen in Zivilkleidung. Irgendwann steht er persönlich an deinem Schreibtisch: 'Sie haben meine Mail sicher übersehen.' Das Wort 'sicher' trägt die gesamte Beweislast des Satzes."
        }
    ]
},
{
    id: "mail_falle_richtlinie",
    sender: "IT-Compliance (Konzernzentrale)",
    senderId: "group_it_compliance",
    subj: "Aktualisierte IT-Richtlinie - Bestätigung erforderlich (1 Klick)",
    body: "Sehr geehrte Mitarbeitende,\n\ndie IT-Nutzungsrichtlinie wurde aktualisiert (Anhang, 14 Seiten). Bitte bestätigen Sie die Kenntnisnahme mit einem Klick.\n\nDie Bestätigung ist bis Freitag verpflichtend.\n\nIhre Konzern-Compliance",
    opts: [
        {
            t: "Sofort bestätigen - ist ja nur ein Klick",
            m: 2, l: 5, a: 30, b: 5,
            r: "Ein Klick, erledigt, brav. Drei Wochen später beruft sich die Zentrale auf Ziffer 14b der von dir bestätigten Fassung: 'Administratoren stellen die Erreichbarkeit an Wochenenden im Rahmen des Zumutbaren sicher.' Du hast das gelesen. Steht ja in deiner Bestätigung. Das Zumutbare definiert übrigens nicht der Zumutende.",
            d: ["Nur ein Klick", "Bestätigt, dass ich die neue IT-Richtlinie gelesen habe, vierzehn Seiten, ein Klick. Es kam sofort ein grüner Haken. Darunter stand: 'Vielen Dank, auch an Ihre Familie.' Ich habe überlegt, ob ich doch noch hineinsehe."]
        },
        {
            t: "Erst die 14 Seiten wirklich lesen",
            m: 20, l: 0, a: 10, b: 0,
            r: "Zwanzig Minuten Verwaltungsprosa, und du findest sie: Ziffer 14b, Wochenend-Erreichbarkeit, geschickt zwischen Passwortregeln und Druckerrichtlinie versteckt. Dein formeller Widerspruch geht noch am selben Tag raus. Ob er etwas ändert, ist offen - aber niemand kann je behaupten, du hättest zugestimmt. Lesen: unbezahlbar. Und unbezahlt.",
            d: ["Ziffer 14b", "Zwanzig Minuten in der neuen IT-Richtlinie gelesen, und zwischen Passwörtern und Druckern stand, dass ich am Wochenende erreichbar bin. Ziffer 14b. Ich habe widersprochen, schriftlich. Bei Ziffer 9 steht übrigens etwas über Zimmerpflanzen."]
        },
        {
            t: "Löschen & Ignorieren",
            ignoreEmail: true,
            m: 2, l: 5, a: 5, b: 10,
            r: "Ab Montag kommt die Erinnerung täglich um 8:01 Uhr, ab Mittwoch mit deinem Vorgesetzten in Kopie, und die Betreffzeile wächst mit jedem Tag um ein weiteres 'ERINNERUNG:'. Compliance-Systeme kennen keine Müdigkeit. Nur Eskalationsstufen."
        }
    ]
},
{
    id: "mail_falle_mentor",
    sender: "Personalabteilung",
    senderId: "hr_department",
    subj: "Herzlichen Glückwunsch - Sie wurden nominiert!",
    body: "Sehr geehrter Herr Müller,\n\nwir freuen uns, Ihnen mitzuteilen, dass Sie für das neue MENTOREN-PROGRAMM nominiert wurden! Sie begleiten künftig drei Nachwuchskräfte auf ihrem Weg.\n\nDas Programm startet nächste Woche. Wir gratulieren herzlich!\n\nIhre Personalabteilung",
    opts: [
        {
            t: "'Wer hat mich denn nominiert?'",
            m: 5, l: 5, a: 5, b: 5,
            r: "Die Antwort kommt strahlend: 'Herr Markus aus dem Vertrieb - als Dank für Ihre großartige Unterstützung!' Markus wollte dir etwas Gutes tun und hat dir drei Auszubildende geschenkt. Die Nominierung zurückzuziehen würde ihn kränken und die Personalabteilung verwirren. Du bist jetzt Mentor. Aus Dankbarkeit. Seiner.",
            d: ["Von Markus", "Für das Mentoren-Programm hat mich Markus nominiert, das hat HR mir auf Nachfrage geschrieben, als Dank. Drei Auszubildende bekomme ich. Er hat mir auf dem Flur zugezwinkert, mit beiden Augen, und ich habe Danke gesagt."]
        },
        {
            t: "Geehrt annehmen - eine Auszeichnung!",
            m: 10, l: 10, a: 25, b: 0,
            r: "Die Auszeichnung entpuppt sich als Stundenplan: drei Nachwuchskräfte, wöchentliche 'Sparring-Sessions', Entwicklungsbögen in dreifacher Ausfertigung - alles zusätzlich zur eigentlichen Arbeit, versteht sich, denn 'Mentoring ist ja eine Ehre'. Ehren sind in diesem Haus grundsätzlich unbezahlt und terminiert.",
            d: ["Sparring-Sessions", "Eine Auszeichnung angenommen, ich bin jetzt Mentor, für drei Nachwuchskräfte. Es ist ein Stundenplan. Jede Woche eine 'Sparring-Session' und Bögen in dreifacher Ausfertigung. In einem Feld soll ich eintragen, was für ein Baum sie wären."]
        },
        {
            t: "Höflich ablehnen: keine Kapazität",
            m: 5, l: 0, a: 5, b: 10,
            r: "Deine sachliche Absage wird 'mit Bedauern zur Kenntnis genommen' und wandert als Vermerk in die Personalakte: 'Entwicklungsbereitschaft: eingeschränkt.' Beim nächsten Gehaltsgespräch wird genau dieses Wort auf dem Tisch liegen. Man kann in diesem Haus Ehren ablehnen. Aber nicht kostenlos.",
            d: ["Eingeschränkt", "Keine Kapazität, habe ich geschrieben, ich sollte Mentor werden, für drei Nachwuchskräfte. HR bedauert das. In meiner Akte steht jetzt: 'Entwicklungsbereitschaft: eingeschränkt.' Kevin hat gefragt, ob er sich dann woanders entwickeln muss."]
        }
    ]
},

{
    id: "mail_onboarding_wrong",
    sender: "Personalentwicklung",
    senderId: "staff_development",
    subj: "Zugangsdaten für unseren neuen Kollegen (bitte weiterleiten)",
    body: "Guten Morgen Herr Müller,\n\nda Frau Müller aus dem Onboarding weiterhin ausfällt und Sie in unserer Verteilerliste direkt über ihr stehen, senden wir Ihnen die Zugangsdaten für unseren neuen Junior Assistant. Sie arbeiten ja ohnehin den ganzen Tag mit Computern.\n\nLogin: j_schnoesel\nPasswort: Synergy123!\n\nHinweis der IT: Das Initialpasswort ist für sämtliche Konten im Haus identisch und darf nicht geändert werden, das verwirrt die Datenbank.\n\nBitte leiten Sie die Mail an ihn weiter. Ein Postfach hat er noch nicht.",
    opts: [
        {
            t: "Ausdrucken und Schnösel auf den Tisch legen",
            r: "Du druckst die Zugangsdaten aus und legst den Zettel auf Schnösels Tastatur. Der Ausdruck bleibt dort drei Wochen liegen, mit dem Passwort nach oben. Immerhin hat er ihn dann.",
            d: ["Für Schnösel ausgedruckt", "Die Zugangsdaten für den neuen Junior Assistant kamen zu mir, und ich habe sie ausgedruckt und ihm auf die Tastatur gelegt. Mit dem Passwort nach oben. Als ich noch einmal vorbeikam, hatte er seinen Kaffee darauf abgestellt."],
            m: 10, l: 0, a: -5, b: 0
        },
        {
            t: "'Falscher Empfänger, mein Konto heißt mueller.'",
            r: "Du erklärst in zwei Sätzen, dass du nicht Schnösel bist, dass dein Konto schlicht 'mueller' heißt und dass Zugangsdaten nicht per Mail durchs Haus wandern sollten. Absenden. Niemand wird das lesen.",
            d: ["Falscher Empfänger", "HR hat mir die Zugangsdaten für den neuen Junior Assistant geschickt, und ich habe geschrieben, dass ich das nicht bin. Zwei Sätze. Mein Konto heißt mueller. Beim Absenden habe ich noch gesehen, an wie viele so etwas dort geht."],
            m: 5, l: 0, a: 5, b: 0,
            nextEmail: "mail_onboarding_reply"
        },
        {
            t: "Löschen & Ignorieren",
            r: "E-Mail kommentarlos gelöscht.",
            m: 2, l: 0, a: 0, b: 10,
            ignoreEmail: true
        }
    ]
},
{
    id: "mail_onboarding_reply",
    linked: true,
    sender: "Personalentwicklung",
    senderId: "staff_development",
    subj: "Re: Zugangsdaten für unseren neuen Kollegen (bitte weiterleiten)",
    body: "Sehr geehrter Herr Müller,\n\nvielen Dank für Ihren Hinweis. Sie waren tatsächlich nicht der vorgesehene Empfänger.\n\nWir bitten Sie daher, die vorangegangene E-Mail aus datenschutzrechtlichen Gründen unverzüglich und vollständig zu löschen. Eine schriftliche Bestätigung der Löschung ist erforderlich.\n\nIhr Konto mueller ist von dem Vorgang selbstverständlich nicht betroffen. Es verwendet dasselbe Passwort.",
    opts: [
        {
            t: "Löschung schriftlich bestätigen",
            r: "Du bestätigst schriftlich die Löschung einer E-Mail, die noch offen vor dir liegt. Der Vorgang gilt damit als abgeschlossen. Die Datenschutzquote des Hauses steigt.",
            d: ["Vollständig gelöscht", "Schriftlich bestätigt, dass ich die Mail mit den falschen Zugangsdaten gelöscht habe. Sie war noch offen. Ich habe sie dann ein Stück zur Seite geschoben, damit das Feld für die Unterschrift frei war."],
            m: 5, l: 5, a: 0, b: 0
        },
        {
            t: "Den letzten Satz zweimal lesen",
            r: "Es verwendet dasselbe Passwort. Alle Konten verwenden dasselbe Passwort. Ticket #4711, offen seit 2019, zuständig: du.",
            d: ["Der letzte Satz", "HR dankt für den Hinweis, dass die Zugangsdaten nicht für mich waren, und im letzten Satz steht, mein Konto hat dasselbe Passwort. Alle haben dasselbe. Es gibt ein Ticket dazu, #4711, seit 2019. Es gehört mir."],
            m: 2, l: 0, a: 5, b: 0
        },
        {
            t: "Löschen & Ignorieren",
            r: "E-Mail kommentarlos gelöscht.",
            m: 2, l: 0, a: 0, b: 10,
            ignoreEmail: true
        }
    ]
},
];
