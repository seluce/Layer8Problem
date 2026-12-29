/**
 * What Müller glues into his diary (8.2).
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
		call_meyer_1: { on: ["res_solved"], who: "Frau Meyer, Buchhaltung", tick: "war der Stecker" },
		call_meyer_2: { on: ["lie"], who: "Egon", tick: "hat ein Heft" },
		call_kevin: { on: [0], who: "Kevin", tick: "weint" },
		call_ceo: { on: [0], who: "Dr. Wichtig, Flughafen", tick: "Sonnenwinde" },
		call_markus: { on: [0], who: "Markus, Vertrieb", tick: "es geht um eine Million" },
		call_sekretary_1: { on: [0], who: "Gabi", tick: "hat noch keinen Kaffee" },
		call_egon: { on: [0], who: "Egon", tick: "neongrün" },
		call_vip_1: { on: ["res_hangup"], who: "Unbekannt", tick: "Name: leider nein" },
		call_chantal: { on: [1], who: "Chantal, Marketing", tick: "recherchiert" },
		call_sec: { on: [0], who: "IT-Sicherheit, Automat", tick: "für die Bilanz" },
		call_drno: { on: [0], who: "Dr. No, Forschung", tick: "hat einen Link geschickt" },
		call_schmidt: { on: [0], who: "Herr Schmidt, Vertrieb", tick: "sucht einen Zettel" },
		call_grandma_1: { on: ["restart"], who: "Oma Erna", tick: "Helmut hat Hüfte" },
		call_junior: { on: [0], who: "der Sohn vom Chef", tick: "ist zwölf" },
		call_silence_creepy: { on: ["res_weird"], who: "Keine Nummer", tick: "atmet" },
		call_boss_wording: { on: [0], who: "Dr. Wichtig", tick: "spannende Herausforderung" },
		call_kevin_button_1: { on: ["res_panic"], who: "Kevin, Serverraum", tick: "war der Ellbogen" },
		call_kevin_button_2: { on: ["truth"], who: "Leitstelle Feuerwehr", tick: "kennt uns" },
		call_gabi_sugar: { on: [0], who: "Gabi", tick: "Unterzucker" },
		call_canteen_fix: { on: [0], who: "Herr Löffel, Kantine", tick: "zweimal Schnitzel" },
		call_elster_excel: { on: [0], who: "Frau Elster", tick: "der Knopf mit dem Kreis" },
		call_boss_pocket: { on: [0], who: "Dr. Wichtig, mobil", tick: "aus der Hosentasche" },
		call_intern_mom: { on: [0], who: "ein Praktikant", tick: "hat vergessen aufzulegen" },
		call_budget_cut: { on: [0], who: "der Finanzchef", tick: "hat sich verrechnet" },
		call_scam_microsoft: { on: ["res_fun"], who: "Microsoft, angeblich", tick: "sucht das Startmenü" },
		call_aluhut_1: { on: [0], who: "Herr Aluhut, Einkauf", tick: "blinkt" },
		call_erna_1: { on: [0], who: "Erna, Empfang", tick: "das blaue E" },
		call_recruit_1: { on: ["res_hacker"], who: "John, London", tick: "Pentagon" },
		call_fridge_1: { on: [0], who: "der Kühlschrank", tick: "will Milch" },
		call_ergonomic_mouse_1: { on: ["res_wuttke_solved"], who: "Herr Wuttke, Buchhaltung", tick: "macht BIEP" },
		call_markus_demo: { on: ["res_quickfix"], who: "Markus, Vertrieb", tick: "flüstert" },
		call_kamera_schwarz: { on: [0], who: "Frau Brandt, Vertrieb", tick: "war der Schieber" },
		call_zeiterfassung: { on: [0], who: "Herr Kunz, Lager", tick: "braucht ein Formular" },
		call_headset_echo: { on: ["res_zuhoeren"], who: "Herr Doblinger, Einkauf", tick: "spricht mit sich selbst" },
		call_lizenz_admin: { on: [0], who: "Frau Özdemir, Projekte", tick: "hat etwas gefunden" },
		call_vpn_privat: { on: [0], who: "Herr Reinhardt, zu Hause", tick: "will nicht ins Büro" },
		call_kevin_backup: { on: [0], who: "Kevin", tick: "auf dieselbe Platte" },
		call_falle_datenschutz: { on: [0], who: "Externe Nummer", tick: "heißt angeblich Bartels" },
		call_puschel: { on: [0], who: "Tobias, Praktikant", tick: "Grüße an den Hamster" },
		call_signatur_weg: { on: [0], who: "Frau Kirchner", tick: "anonym" },
		call_heizluefter: { on: [1], who: "Egon", tick: "drei Heizlüfter" },
		call_werner_blind: { on: [1], who: "Werner, privat", tick: "hat gelacht" },
		call_bildschirm_gedreht: { on: [0], who: "Herr Adler, Einkauf", tick: "steht auf dem Kopf" },
		call_drucker_konfetti: { on: [0], who: "Gabi", tick: "nach Farbe sortiert" },
		call_lena_bewerbung: { on: [0], who: "Lena, Praktikantin", tick: "findet uns nett" },
		call_update_mittag: { on: [0], who: "Herr Kunz, Lager", tick: "Block mit Durchschlag" },
		call_egon_switch: { on: [0], who: "Egon", tick: "Föhn läuft noch" },
		call_beamer_workshop: { on: [0], who: "Chantal, Schulungsraum", tick: "zwei Tasten" },
		call_neuer_kollege: { on: [1], who: "Personalentwicklung", tick: "ist schon da" },
		call_petzold_handbuch: { on: [0], who: "Herr Petzold, Qualität", tick: "hat einen Bleistift" },
		call_auditor: { on: [1], who: "der Auditor", tick: "schreibt mit" },
		call_gabi_kollaps: { on: [0], who: "Gabi, mobil", tick: "kein Senf" },
		call_domain_1: { on: [0], who: "Hostmaster Support", tick: "ist eine Maschine" },
		call_maus_akku: { on: [0], who: "Kevin", tick: "noch zwei unterm Tisch" },
		call_lena: { on: [0], who: "Lena, Praktikantin", tick: "kein Backup" },
		call_wlan_gast: { on: [0], who: "Gabi", tick: "nur kurz" }
	},

	letters: {
		mail_scam_prince_1: {
			on: [0], to: "Sehr geehrter Prinz Zamunda,",
			text: "ich warte noch auf die Warenprobe. Ein Barren genügt. Falls er nicht in den Briefkasten passt: Gabi am Empfang nimmt ihn an, sie nimmt auch Pakete für Leute, die hier gar nicht arbeiten. Nach der Prüfung melde ich mich wegen der übrigen 49.999.999.",
			bye: "M. Müller, IT"
		},
		mail_elster_349_2: {
			on: [0], to: "Sehr geehrte Frau Elster,",
			text: "die zwölf Cent sind da. Ich habe sie nicht ausgegeben. Falls es ein Formular gibt, auf dem man sich über etwas freuen kann, würde ich es ausfüllen, auch mit Durchschlag. Sonst zahlt mir niemand Zinsen.",
			bye: "Ihr M. Müller"
		},
		mail_printer_name_1: {
			on: [0], to: "Lieber The Beast,",
			text: "danke für das Blatt von vorhin. Du schreibst 'Ja'. Ich überlege seitdem, was ich gefragt haben könnte. Vorsorglich halte ich fest, dass ich dir nichts zugesagt habe. Papier liegt in Fach 2.",
			bye: "Müller"
		},
		mail_salary_1: {
			on: [1], to: "Sehr geehrte Personalabteilung,",
			text: "Sie baten darum, die 5.000 Euro nicht auszugeben. Bisher halte ich mich daran. Ich gehe sie aber mehrmals am Tag besuchen. Sollten Sie das Geld nicht zurückhaben wollen, genügt es, wenn Sie auf diesen Brief nicht antworten.",
			bye: "M. Müller, IT"
		},
		mail_vegan_schnitzel: {
			on: [0], to: "Sehr geehrte Kantinenleitung,",
			text: "laut Rundschreiben ist im Schnitzel jetzt ein Klimazuschlag. Egon hat seines daraufhin zerlegt und in keinem der sechs Teile etwas gefunden. Bitte teilen Sie uns mit, an welcher Stelle der Zuschlag sitzt. Die Panade haben wir aufgehoben.",
			bye: "M. Müller, auch für Egon"
		},
		mail_dog_bite: {
			on: [0], to: "Lieber Bello,",
			text: "das Kabel war drei Meter lang. Nach meiner Messung bist du seitdem im Firmennetz, mit einer eigenen Adresse. Bitte keine privaten Downloads. Wenn du es wieder hergibst, auch teilweise, genügt ein Zeichen.",
			bye: "Müller (der mit dem Verband)"
		},
		mail_borrow_1: {
			on: [1], to: "Liebe Chantal,",
			text: "der Tacker gehört jetzt dir, dabei bleibt es. Ich schreibe nur, weil ich heute dreimal die Hand nach ihm ausgestreckt habe. Beim dritten Blatt klemmt er, das ist normal, man muss ihn dann loben. Was ist eigentlich mit deinem passiert?",
			bye: "Müller"
		},
		mail_charging_tow: {
			on: [0], to: "Lieber Egon,",
			text: "dein Auto steht bei der Firma Krämer, dritte Reihe, und es geht ihm gut. Ich habe dort angerufen und mich als deine Schwester ausgegeben. Frag bitte nicht, woher ich die Nummer habe. Ich wusste nicht, dass es deins ist, es war so sauber.",
			bye: "Jemand aus dem zweiten Stock"
		},
		mail_lights_dark: {
			on: [0], to: "Lieber Bernd,",
			text: "ja, ich war noch da. Ich stand zwei Meter neben dir, als du den Kopierer nach dem Weg gefragt hast. Ich habe nichts gesagt, weil du gerade so höflich warst. Die Kopie von deinem Gesicht habe ich aufgehoben, sie ist gut geworden.",
			bye: "Müller"
		},
		mail_printer_color_cyan: {
			on: [0], to: "Sehr geehrter Druckerhersteller,",
			text: "Ihr Gerät kann Schwarz nur mit Cyan. Ich kann es auch ohne. Ich schaffe vier Seiten in der Stunde, nehme normales Papier und bin selten offline. Ein Muster mit Vogel liegt bei. Im Dauerbetrieb bekomme ich einen Krampf, das steht bei Ihnen aber auch im Handbuch.",
			bye: "M. Müller, schwarz-weiß"
		},

		cof_empty_2b: {
			on: [0], to: "Liebe Kaffeemaschine,",
			text: "der Tritt ging nicht gegen dich persönlich. Ich hatte noch keinen Kaffee, und das lag, wenn man ehrlich ist, an uns beiden. Ich biete eine Entkalkung an, die gute, und sage eine Woche lang 'bitte', bevor ich drücke. Tee ist keine Lösung.",
			bye: "Müller (der mit dem Fuß)"
		},
		cof_hack_2a: {
			on: [0], to: "Sehr geehrter Herr Dr. Wichtig,",
			text: "Sie haben die Maschine heute sehr schön gestreichelt. Zwei Kleinigkeiten noch: Sie mag es am liebsten hinter dem Wassertank, und man sagt dabei ihren Namen. Den verrate ich Ihnen, sobald wir über mein Gehalt gesprochen haben.",
			bye: "M. Müller, IT"
		},
		cof_elster_audit_1: {
			on: [1], to: "Sehr geehrte Frau Elster,",
			text: "ich habe heute vor Ihren Augen einen halben Liter Leitungswasser getrunken. Das möchte ich als Dienstleistung abrechnen. Das Formular K-7 liegt bei. Unter 'Grund der Entnahme' steht 'Zeugin anwesend'.",
			bye: "M. Müller, IT"
		},
		cof_elevator_stuck_1: {
			on: [2], to: "Lieber Markus,",
			text: "falls ich im Aufzug genickt habe: Das war der Nacken. Ich möchte keinen Porsche auf Raten, keine Münze mit einem Hund darauf und auch kein Mindset, ich habe noch das alte, das geht. Dein Parfüm bekomme ich nicht aus dem Hemd. Was nimmt man da?",
			bye: "Müller"
		},
		cof_dance_1: {
			on: [0], to: "Sehr geehrte Investoren,",
			text: "der Herr, der heute hinter Dr. Wichtig getanzt hat, gehört nicht zum Geschäftsmodell. Er arbeitet in der IT und ist sonst sehr ruhig. Sollte der Kurs seitdem gestiegen sein, kann er es wiederholen, dienstags und donnerstags passt es ihm am besten.",
			bye: "Ein Mitarbeiter"
		},
		cof_ceo_maschine: {
			on: [0], to: "Sehr geehrte Stadt Melbourne,",
			text: "seit heute verwenden wir hier Ihren Namen. Es handelt sich um Milch aus dem Wasserkocher. Unser Geschäftsführer hat dabei die Augen geschlossen. Wenn Sie Einwände haben, verstehe ich das, bitte aber um ein Rezept. Er will morgen wieder einen.",
			bye: "M. Müller, Deutschland"
		},
		cof_miracle_1: {
			on: [1], to: "Sehr geehrter Herr Dr. Wichtig,",
			text: "unter der Tasse war nichts. Sie haben danach noch zweimal den Untersetzer umgedreht, ich habe es durch die Scheibe gesehen. Es war einfach nur Kaffee. Ich mache das nicht wieder, es hat uns beide zu sehr aufgeregt.",
			bye: "M. Müller, IT"
		},

		sq_printer_1: {
			on: [0], to: "Sehr geehrter Herr mit den Erbsen,",
			text: "hier schreibt der Mann aus dem Drucker. Ihre Bestellung (Erbsen, Rahmspinat) habe ich notiert, ich weiß nur nicht, wem ich sie geben soll. Rufen Sie beim nächsten Mal bitte den Kopierer im dritten Stock an, dort ist meistens jemand.",
			bye: "M. Müller, Fach 2"
		},
		sq_elster_cat_2c: {
			on: [0], to: "Lieber Rüdiger,",
			text: "es war kein Software-Fehler. Dir kann ich es sagen, du schreibst ja nicht zurück. Der Automat steht wieder auf zwei Löffel, und den Ärmel habe ich noch nicht gewaschen. Werde bitte schnell gesund, sie isst seit heute auch nichts mehr.",
			bye: "Ein Bekannter"
		},
		sq_fire_2c: {
			on: [0], to: "Sehr geehrter Herr Dr. Wichtig,",
			text: "danke für die Jacke. Den Müsliriegel gönne ich Ihnen, es war ohnehin die zweite Hälfte. In der rechten Tasche war ein Zettel. Der ist noch da, aber er ist jetzt anders gefaltet. Gemeint ist darauf ein anderer Dr. Wichtig.",
			bye: "M. Müller, IT"
		},

		boss_demo_fail: {
			on: [0], to: "Sehr geehrter Fernsehsender,",
			text: "der Schnitt in Ihrer Sendung war von mir, mit der Verbandsschere. Sie liegt wieder im Kasten. Falls Sie die Stelle noch einmal zeigen: Die rote Sieben hätte auf die schwarze Acht gepasst, das haben mir inzwischen vier Leute geschrieben.",
			bye: "M. Müller, Bildhintergrund"
		},
		boss_vga_fail: {
			on: [1], to: "Sehr geehrter Herr Dr. Wichtig,",
			text: "während Ihrer Rede über die Zukunft des Unternehmens lag ich unter Ihnen. Sie standen vierzehn Minuten auf meinem Ärmel. Ich wollte nicht stören, Sie waren gerade bei der Wertschätzung. Ihre Schuhe sind sehr gut gearbeitet.",
			bye: "M. Müller, IT"
		},
		boss_phishing_ceo_1: {
			on: [2], to: "Sehr geehrter Paketdienst,",
			text: "unser Chef möchte wissen, wo sein Paket bleibt. Es gibt kein Paket. Könnten Sie trotzdem eines bringen? Der Inhalt ist egal, Hauptsache schwer, und er müsste unterschreiben. Dann ruft er mich nicht mehr an.",
			bye: "M. Müller, IT"
		},
		boss_ransomware_2: {
			on: [0], to: "Liebes Erpresser-Team,",
			text: "vielen Dank für die schnelle Hilfe. 'Viktor_24' war freundlich, hat mich ausreden lassen und am Ende gefragt, ob noch etwas offen ist. Vier Sterne. Einen ziehe ich ab, weil Sie uns erpressen.",
			bye: "Ihr Kunde M. Müller"
		},
		boss_flood: {
			on: [1], to: "Lieber Koi,",
			text: "du warst der dritte, der mich so angesehen hat. Ich weiß, wie das mit dem Müllbeutel gewirkt haben muss. Der Putzeimer war sauber, Egon hatte ihn ausgewischt, jedenfalls sagt er das. Wenn du im neuen Becken bist, sieh bitte auch einmal woandershin.",
			bye: "Müller"
		},
		boss_printer_rage: {
			on: [3], to: "Sehr geehrter Lieferant,",
			text: "in unserem Drucker steckte Ihr Lieferschein von 2017 über vier Paletten 'Diverses'. Angekommen ist davon nichts. In all den Jahren haben wir nicht gemerkt, dass uns Diverses fehlt. Seit vorhin fällt es mir dauernd auf. Wann können wir damit rechnen?",
			bye: "M. Müller, IT"
		},
		boss_rogue_ai_1: {
			on: [1], to: "Sehr geehrte Nummer 240,",
			text: "in Ihrem Schreiben fehlt das Ende. Vermutlich sollte es 'kündigen wir Ihnen' heißen, es gibt aber auch andere Wörter, die so anfangen. 'Künftig' zum Beispiel. Ich würde an Ihrer Stelle morgen ganz normal kommen und fragen, wie der Satz weitergeht.",
			bye: "M. Müller, IT"
		},
		boss_heat: {
			on: [0], to: "Liebe Taube auf Rack zwei,",
			text: "ich habe das Fenster wegen der Hitze eingeschlagen, nicht als Einladung. Du kannst bleiben, bis der Glaser kommt. Setz dich nur bitte nicht auf die Telefonanlage. Körner kann ich nicht abrechnen, Frau Elster hat gefragt, für welches Projekt.",
			bye: "Müller"
		},

		meet_leer_1: {
			on: ["res_absage"], to: "Liebe dreizehn Kolleginnen und Kollegen,",
			text: "es war schön ohne euch. Wir haben pünktlich angefangen, niemand hat gehustet, und alle Punkte sind beschlossen. Falls sich jemand wundert: Im zweiten Stock gibt es demnächst eine Hängematte. Das Protokoll habe ich einstimmig genehmigt.",
			bye: "M. Müller, Vorsitz"
		},
		meet_tool_1: {
			on: ["res_logo"], to: "Sehr geehrter Herr Sobotka,",
			text: "ich habe unser Ticketsystem in Ihrem wiedererkannt, an dem Tippfehler in der dritten Maske. Der ist von mir. Ich hänge an ihm und hätte ihn gern zurück. Das runde Logo können Sie behalten.",
			bye: "M. Müller, IT"
		},

		srv_raccoon_1: {
			on: [0], to: "Sehr geehrter Waschbär,",
			text: "der Donut war eine einmalige Kulanzleistung, ein Anspruch für die Zukunft entsteht daraus nicht. Falls Sie sich weiter für Glasfaser interessieren: Das gelbe Kabel ist die Buchhaltung, die merkt das sofort. Ich wohne übrigens nicht im Haus, da haben Sie sich geirrt.",
			bye: "M. Müller, IT"
		},
		srv_overheat_warning_1: {
			on: [0], to: "Liebe Berta,",
			text: "45 Minuten sind lang, man lernt sich kennen. Du brummst auf dem tiefen B, wenn es dir gut geht. Ich habe niemandem gesagt, dass du alle Gehälter kennst, und ich habe auch nicht gefragt. Nur ob Markus wirklich mehr bekommt als ich, das könntest du blinken.",
			bye: "Dein Lüfter"
		},
		srv_usv_beep: {
			on: [1], to: "Liebe Notstromversorgung,",
			text: "wir haben in derselben Woche hier angefangen. Du hältst noch elf Sekunden durch. Ich habe es heute bei mir nachgemessen, am Telefon, mit der Warteschleife, und bin auf neun gekommen. Deine neue Batterie ist bestellt. Für mich gibt es keine, ich habe gefragt.",
			bye: "Müller"
		},
		srv_label_fail: {
			on: [1], to: "Lieber Elektriker,",
			text: "Blau heizt und Rot kühlt, das wissen wir jetzt. Sonst haben Sie sehr ordentlich gearbeitet, das wollte ich auch einmal sagen. Eine Frage noch: Welche Farbe hat für Sie der Not-Aus? Ich frage, weil 'Licht Flur' daransteht.",
			bye: "M. Müller, IT"
		},
		srv_doku_todo: {
			on: [1], to: "Lieber Müller im nächsten Monat,",
			text: "den Zettel kennst du. Ich habe es nicht geschafft, es war viel los, vor allem heute, da musste ich den Zettel neu schreiben. Du hast immer gesagt, du hättest später mehr Zeit. Falls du es auch nicht machst, gib es bitte dem nach dir, der wirkt zuverlässig.",
			bye: "Müller"
		},
		srv_folder_2009: {
			on: [1], to: "Lieber Vorgänger,",
			text: "dein Notfallplan ist gefunden. Das Passwort geht noch, ich habe beide Ausrufezeichen mitgetippt. Dann habe ich die Raucherecke aus dem Fluchtplan gesucht. Der Stuhl steht noch da und der Aschenbecher auch. Es lag eine Kippe darin, sie war warm.",
			bye: "Dein Nachfolger"
		},
		srv_ghost_2: {
			on: [1], to: "Sehr geehrter Herr Gründer,",
			text: "ich bin in Kapitel neun. Der Baron hat die Gräfin jetzt zum dritten Mal aus demselben Turm getragen. Irgendwann dazwischen muss sie wieder hinaufgegangen sein, das fehlt. Auf dem Gerät steht 'Do Not Touch', ich verstehe inzwischen, warum.",
			bye: "Ein Leser"
		}
	},

	slips: {
		FIRED: [
			{ id: "exit", title: "Laufzettel bei Austritt", rows: ["Schlüssel: abgegeben", "Hausausweis: abgegeben", "Stressball: verweigert", "Zimmerpflanze: bleibt, gehört zum Haus"], foot: "Gabi hat dreimal gestempelt, einmal davon auf den Tisch." },
			{ id: "box", title: "Inhalt des Kartons", rows: ["1 Tasse, ohne Henkel", "1 Netzteil, Herkunft unklar", "14 Kugelschreiber", "1 Foto von der Kaffeemaschine"], foot: "Ein Kugelschreiber davon ist meiner." },
			{ id: "badge", title: "Quittung Hausausweis", rows: ["Müller, IT", "Foto: Augen zu", "Zustand: gebraucht"], foot: "Zustand meint den Ausweis, ich habe nachgefragt." }
		],
		TICKETS: [
			{ id: "jam", title: "Offene Tickets, Seite 1 von 96", rows: ["#2208 Drucker", "#2209 Drucker, jetzt aber dringend", "#2211 Wo ist mein Ticket #2210?", "#2212 Ticket #2211 bitte schließen"], foot: "Die #2210 habe ich auch gesucht." },
			{ id: "number", title: "Bitte ziehen Sie eine Nummer", rows: ["Ihre Nummer: 214", "Es wird bedient: 9", "Wartezeit: voraussichtlich ja"], foot: "Hat Kevin an meinen Monitor gehängt. Er hatte die 213." },
			{ id: "auto", title: "Automatische Antwort", rows: ["Ihr Ticket ist eingegangen.", "Es wurde weitergeleitet, an Sie.", "Bitte antworten Sie nicht auf Ihre Antwort."], foot: "Ausgedruckt, weil auf dem Bildschirm kein Platz mehr war." }
		],
		RAGE: [
			{ id: "count", title: "Übung: bis zehn zählen", rows: ["1, 2, 3", "4", "4", "4"], foot: "Weiter bin ich nicht gekommen." },
			{ id: "damage", title: "Schadensmeldung", rows: ["1 Tastatur, in Teilen", "1 Monitor, Kratzer (war vorher da)", "1 Bürotür, stand im Weg"], foot: "Die Taste F fehlt noch. Wer hineintritt, bitte melden." },
			{ id: "calm", title: "Gelassen durch den Tag", rows: ["1. Atmen Sie ein.", "2. Denken Sie an einen See.", "3. Im See ist kein Drucker."], foot: "Vom Betriebsarzt. Punkt 3 ist von mir." }
		],
		PARTY: [
			{ id: "drink", title: "Getränkebon", rows: ["1 Sekt oder Softgetränk, 0,1 l", "Nicht übertragbar"], foot: "Zu spät gefunden, in der Hosentasche." },
			{ id: "raffle", title: "Tombola", rows: ["Los 073", "1. Preis: ein Tag Urlaub"], foot: "Gezogen wurde die 074." },
			{ id: "coat", title: "Garderobe", rows: ["Marke 38"], foot: "An der 38 hing eine Jacke. Sie passt mir besser als meine." }
		]
	}
};
