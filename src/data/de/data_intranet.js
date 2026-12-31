/**
 * What the intranet knows about you.
 *
 * The company pages used to say the same thing forever. As data they can react
 * to the save: to reputation, to the story flags of today, and to the counters
 * in the archive.
 *
 * The rule that makes this readable: the intranet is the OFFICIAL voice. The
 * bulletin board comments on the same events privately and honestly - a note
 * from a colleague who was there. The intranet reports the same event the way
 * a company reports it: as a process, a success, or something that was never
 * a problem to begin with. Where both react to one flag, they must not say
 * the same thing twice.
 *
 * Colours are plain hex values, never Tailwind class names. Class names built
 * in data files depend on the scanner finding them, which fails silently for
 * new files - the avatar then has no colour at all. Badge styling goes through
 * a `tone` key that the component maps to whole class names.
 *
 * reqStory works exactly as on the board: the entry only appears once the
 * player has actually tripped that flag. tools/lint-data.mjs verifies that
 * every flag named here can be set somewhere.
 */
export const intranet = {

    /* ================================================================
       MITARBEITER DES MONATS
       Chosen by reputation in engine_ui.buildIntranet(): whoever stands
       highest, provided they clear the "FREUNDLICH" threshold of 20 that
       the team view uses. Below that the award is not given - and if the
       whole house is on your side, the jury runs out of alternatives.
       ================================================================ */
    employee: {
        "Kevin": {
            role: "IT — Auszubildender, 3. Lehrjahr",
            reason: "Für das eigenständige Verbringen eines brennenden Papierkorbs ins Freie. Die Jury würdigt ausdrücklich die Ruhe, mit der er dabei an vier Feuerlöschern vorbeigegangen ist."
        },
        "Chantal": {
            role: "Marketing & Feel-Good-Management",
            reason: "Für die Einführung des Begriffs 'Intensive Wachstumschance'. Die Zahl der gemeldeten Stressfälle ist seitdem auf null gesunken."
        },
        "Egon": {
            role: "Facility Management",
            reason: "Für einundvierzig Dienstjahre ohne eine einzige Beschwerde. Die Jury weist darauf hin, dass Herr Egon auch keine Beschwerde entgegennimmt."
        },
        "Dr. Wichtig": {
            role: "Chief Executive Officer",
            reason: "Für visionäre Führung in einem herausfordernden Marktumfeld. Die Auszeichnung wurde von der Geschäftsleitung einstimmig beschlossen. Die Geschäftsleitung besteht aus Dr. Wichtig."
        },
        "Gabi": {
            role: "Empfang & Telefonzentrale",
            reason: "Für die Weiterleitung von 1.400 Anrufen in einem Monat, davon 1.390 an die IT. Die Jury lobt die konsequente Zuständigkeitsklärung."
        },
        "Frau Elster": {
            role: "Buchhaltung",
            reason: "Für die lückenlose Aufklärung eines Belegvorgangs über 3,49 Euro. Der Aufwand betrug elf Arbeitsstunden. Die Jury würdigt die Haltung, nicht die Bilanz."
        },
        "Markus": {
            role: "Senior VP of Synergies",
            reason: "Für den Abschluss eines Vertrags über ein Produkt, das sich derzeit noch in der Konzeptionsphase befindet. Rollout: sobald technisch möglich."
        }
    },

    // Everyone likes you. The jury has nobody left to choose.
    employeeSelf: {
        name: "Müller",
        role: "Systemadministration",
        reason: "Die Jury hat in diesem Monat in allen Abteilungen nachgefragt und überall dieselbe Antwort erhalten. Ein Foto liegt nicht vor; der Ausgezeichnete war zum Fototermin im Serverraum. Er war auch zum Ersatztermin im Serverraum."
    },

    // Nobody clears the bar.
    employeeNone: {
        title: "Nicht vergeben",
        reason: "Die Auszeichnung wird in diesem Monat ausgesetzt. Die Jury verweist auf laufende Verfahren und dankt allen Mitarbeitenden für ihr Verständnis."
    },

    /* ================================================================
       COMPANY FEED
       What the house posts, `who` an id of a colleague or of a voice of
       data_portal.js, `say` who comments on it. An entry with reqStory only
       comes once the player has caused it, half an hour later; of the rest
       a day has five, at hours of its own (engine/portal.js, feedOf). The
       tone is the point: every one of these events also reaches the
       noticeboard, where it is told truthfully.
       ================================================================ */
    feed: [

        // ---------- Always available ----------
        { id: "feed_gala", who: "sabine",
          text: "Zur wiederholten Nachfrage bezüglich der Synergy-Gala: Einladungen ergehen an Mitarbeitende, die sich abteilungsübergreifend bewährt haben. Die Prüfung erfolgt laufend. Von Einzelanfragen bitten wir abzusehen.",
          say: [["markus", "Ist ein ganzer Tisch eine Einzelanfrage?"]] },
        { id: "feed_tasse", who: "chantal",
          text: "Wer hat meine 'Good Vibes Only' Tasse aus der Spülmaschine genommen, ohne sie auszuräumen? Die Vibes sind jetzt im Minusbereich!! 😭🧘‍♀️",
          say: [["egon", "Steht im Lager. War Dreck drin."]] },
        { id: "feed_wasser", who: "egon",
          text: "Das Wasser in der Teeküche im 2. Stock ist abgestellt. Grund: Jemand hat Kaffeepulver direkt ins Waschbecken geschüttet.",
          say: [["kevin", "ich dachte das ist eine abkürzung"]] },
        { id: "feed_kuehlschrank", who: "elster",
          text: "Der Kühlschrank in der Teeküche wird Freitag um 14:30 Uhr geleert. Alles ohne Namen wird entsorgt. Alles mit Namen wird zur Kenntnis genommen.",
          say: [["kevin", "auf dem senf steht 'senf'. zählt das als name"], ["elster", "Nein."]] },
        { id: "feed_fundbuero", who: "gabi",
          text: "Am Empfang liegen seit drei Wochen: ein Ladekabel, eine Lesebrille und ein einzelner Rollschuh. Bitte nicht alle auf einmal kommen.",
          say: [["egon", "Der Rollschuh ist für die Schränke."]] },
        { id: "feed_drucker", who: "markus",
          text: "An wen auch immer: Der Drucker im 1. OG steht wieder auf beidseitig. Wir verhandeln hier Verträge und keine Faltblätter.",
          say: [["elster", "Beidseitig spart 0,4 Cent. Es bleibt so."]] },
        { id: "feed_backup", who: "wichtig",
          text: "Kurzer Gedanke aus der Lounge in Zürich: Wenn wir alle nur zehn Prozent mehr Mut hätten, bräuchten wir halb so viele Backups. Denkt mal drüber nach.",
          say: [["halgerd", "Ich habe darüber nachgedacht. Es dauerte vier Millisekunden."]] },
        { id: "feed_rack5", who: "kevin",
          text: "Kurze Frage in die Runde: Weiß jemand, wofür der Server in Rack 5 zuständig ist? Ich frage für einen Freund. Der Freund bin ich. Es ist dringend.",
          say: [["halgerd", "Die Frage wurde bereits 2011 gestellt. Von Ihrem Vorgänger. Ebenfalls dringend."]] },
        { id: "feed_abkuerzung", who: "egon",
          text: "Der Durchgang zum Lager K3 ist kein Weg zur Kantine. Er ist auch keine Abkürzung. Er ist ein Lager." },
        { id: "feed_obstkorb", who: "chantal",
          text: "Kleine Erinnerung an unser Obstkorb-Konzept: Wer eine Birne findet, darf sie behalten, muss sie aber wegen des geldwerten Vorteils hier eintragen. Bisherige Einträge: keine. Verschwundene Birnen: elf. 🍐",
          say: [["elster", "Zwölf."]] },
        { id: "feed_telefon", who: "gabi",
          text: "Es hat heute erneut jemand die Zentrale angerufen, um zu fragen, ob das Telefon funktioniert. Wir konnten das im Gespräch klären." },
        { id: "feed_belege", who: "elster",
          text: "Ich weise erneut darauf hin: Ein Beleg ohne Datum ist kein Beleg. Er ist Papier. Papier wird nicht erstattet.",
          say: [["markus", "Und eine Serviette mit Datum?"], ["elster", "Kommen Sie bitte vorbei."]] },
        { id: "feed_adapter", who: "markus",
          text: "SUCHE DRINGEND Adapter HDMI auf irgendwas. Kundentermin in zwanzig Minuten. Bitte direkt an mein Handy, ich lese hier nicht mit.",
          say: [["egon", "Hab einen."], ["egon", "Er liest hier nicht mit."]] },
        { id: "feed_kilometer", who: "elster",
          text: "In einer Reisekostenabrechnung steht unter 'Strecke' das Wort 'weit'. Bitte Kilometer eintragen.",
          say: [["markus", "Es war aber weit."]] },
        { id: "feed_schild", who: "facility",
          text: "Die Beschriftung 'BITTE NICHT ABSCHALTEN' an den Geräten im Technikraum ist keine Empfehlung. Sie ist eine Beschriftung.",
          say: [["kevin", "wo genau hängt die. frage nur so"]] },
        { id: "feed_halgerd", who: "halgerd",
          text: "Ihre durchschnittliche Reaktionszeit hat sich im laufenden Quartal um 12% verbessert. Der Zielwert wurde daraufhin um 15% angepasst. Herzlichen Glückwunsch." },
        { id: "feed_paket", who: "gabi",
          text: "Bei mir steht ein Paket 'für den Typen mit den Kabeln'. Es haben sich vier gemeldet. Bitte Kabel mitbringen.",
          say: [["egon", "Fünf."]] },
        { id: "feed_aufzug_hoehe", who: "egon",
          text: "Aufzug A hält wieder auf Höhe der Stockwerke. Die Stufe war nicht vorgesehen, auch wenn sich manche dran gewöhnt haben." },
        { id: "feed_lizenzen", who: "markus",
          text: "Großer Abschluss heute! 40.000 Lizenzen an einen Betrieb mit zwölf Mitarbeitern. Die haben Lust auf Wachstum, das spürt man.",
          say: [["elster", "Die haben Lust auf eine Gutschrift. Sie liegt mir vor."]] },
        { id: "feed_rack5_warm", who: "kevin",
          text: "Rack 5 wird warm, wenn man mit ihm redet. Hab es dreimal getestet. Beim vierten Mal wurde es kalt, da hab ich über den Drucker geredet." },
        { id: "feed_klammer", who: "elster",
          text: "Zum Inventar: Der Bestand an Büroklammern stimmt bis auf eine. Ich warte.",
          say: [["gabi", "Sie sitzt bei mir am Empfang und guckt."]] },
        { id: "feed_lachyoga", who: "chantal",
          text: "Gleich ist Lach-Yoga im Besprechungsraum! Bitte kommt nur, wenn ihr es ernst meint 🧘‍♀️😂",
          say: [["egon", "Ich hab das durch die Tür gehört und den Notruf gewählt."]] },
        { id: "feed_passwoerter", who: "halgerd",
          text: "Es wurden 214 Passwörter geändert, wie vorgeschrieben. 213 davon enden jetzt auf 2. Eines wurde vergessen.",
          say: [["kevin", "ja das war ich"]] },
        { id: "feed_montag", who: "wichtig",
          text: "Vision: Wir schaffen den Montag ab. Und den Freitag. Dann bleibt eine Woche aus reinem Kern. Personalabteilung, bitte umsetzen.",
          say: [["sabine", "Wir haben das geprüft. Der Montag hat Bestandsschutz."]] },
        { id: "feed_sprechstunde", who: "council",
          text: "Die Sprechstunde des Betriebsrats findet statt. Wann, erfahren Sie in der Sprechstunde." },
        { id: "feed_suppe", who: "canteen",
          text: "Aus aktuellem Anlass: Die Suppe ist nicht die von gestern. Die von gestern ist der Auflauf.",
          say: [["gabi", "Und die Frikadelle?"], ["canteen", "Kein Kommentar."]] },
        { id: "feed_leitung4", who: "gabi",
          text: "Auf Leitung 4 hängt jemand seit gestern in der Warteschleife und summt inzwischen die zweite Stimme. Wer ihn haben will: Er ist nett.",
          say: [["markus", "Stell durch. Wer so lange wartet, der kauft auch."]] },
        { id: "feed_handschuh", who: "egon",
          text: "Auf Parkplatz 14 liegt ein Handschuh. Links. Ich lass ihn da, falls der Mann noch mal vorbeifährt." },
        { id: "feed_schoner", who: "facility",
          text: "Der Bildschirmschoner im Foyer läuft seit 2.110 Tagen. Er wird hiermit in die Hausordnung aufgenommen.",
          say: [["kevin", "heute hat er fast die ecke getroffen. alle haben geklatscht"]] },
        { id: "feed_praktikum", who: "lena",
          text: "Tag 9 im Praktikum: Ich habe heute zum ersten Mal eine Aufgabe bekommen. Ich soll herausfinden, wer mir die Aufgaben gibt.",
          say: [["sabine", "Bitte teilen Sie uns das Ergebnis mit."]] },
        { id: "feed_stempel", who: "kirchner",
          text: "Der Stempel 'Eilt' ist weg. Es ist nicht dringend.",
          say: [["egon", "Klebt am Stempel 'Erledigt'."]] },
        { id: "feed_tuer", who: "petzold",
          text: "Geprüft wurde heute die Tür zum Treppenhaus. Ergebnis: Sie ist eine Tür. Die nächste Prüfung findet in sechs Monaten statt.",
          say: [["kevin", "und wenn sie dann keine mehr ist"], ["petzold", "Dafür gibt es ein Formular."]] },
        { id: "feed_ampel", who: "oezdemir",
          text: "Status Projekt Nordlicht: Die Ampel steht auf Grün. Wir haben die anderen beiden Lampen herausgedreht.",
          say: [["wichtig", "Vorbildlich."]] },
        { id: "feed_dank", who: "plomp",
          text: "Heute hat eine Kundin angerufen, um sich zu bedanken. Wir waren darauf nicht vorbereitet und haben sie weiterverbunden.",
          say: [["gabi", "Sie ist jetzt auf Leitung 4. Da ist sie nicht allein."]] },
        { id: "feed_jacke", who: "juergen",
          text: "Hat jemand meine Jacke gesehen? Dunkelblau, sieht aus wie alle anderen.",
          say: [["egon", "Ja."]] },
        { id: "feed_klicken", who: "aluhut",
          text: "Der Einkauf hat für das ganze Haus Kugelschreiber ohne Klickgeräusch bestellt. Klicken kann man mitzählen. Mehr sage ich hier nicht.",
          say: [["halgerd", "Es waren 3.112."]] },
        { id: "feed_regal", who: "kunz",
          text: "Im Lager ist wieder Platz. Regal 7 ist umgefallen.",
          say: [["elster", "Worauf?"], ["kunz", "Auf Regal 8."]] },
        { id: "feed_fluchtplan", who: "fire",
          text: "Der Fluchtplan im ersten Stock hing seit der Renovierung auf dem Kopf. Wer ihm gefolgt ist, melde sich bitte vom Dach.",
          say: [["egon", "Sind drei. Die wollen bleiben."]] },
        { id: "feed_verschiedenes", who: "audit",
          text: "Bei der Stichprobe wurden elf Ordner mit der Aufschrift 'Verschiedenes' gefunden. Der Inhalt war in allen elf derselbe." },
        { id: "feed_kopfhoerer", who: "kevin",
          text: "An alle: Wenn ich Kopfhörer aufhabe, läuft da meistens nichts. Ich sage das nur, weil ihr nebenan gerade über mich redet.",
          say: [["gabi", "Nur Gutes!"], ["kevin", "hab ich gehört"]] },
        { id: "feed_gurken", who: "canteen",
          text: "Statt 40 Gurken wurden 40 Kisten Gurken geliefert. Der Speiseplan wurde angepasst. Die nächsten elf Wochen.",
          say: [["gabi", "Auch das Dessert?"], ["canteen", "Vor allem das Dessert."]] },
        { id: "feed_kleidung", who: "sabine",
          text: "Zur Kleiderordnung: 'Business Casual' bedeutet nicht, dass man sich eines davon aussuchen darf.",
          say: [["juergen", "Und wenn ich beides nicht habe?"], ["sabine", "Dann haben wir ein Formular und eine Leihkrawatte."]] },
        { id: "feed_fenster", who: "blaschke",
          text: "Die Fenster im dritten Stock lassen sich wieder öffnen. Das Schließen folgt im nächsten Quartal.",
          say: [["elster", "Mir ist eine Rechnung weggeflogen."], ["markus", "Welche? Frage für mich."]] },
        { id: "feed_serviette", who: "markus",
          text: "Der Kunde aus Bielefeld hat unterschrieben! Auf der Serviette, auf dem Vertrag und auf meinem Arm.",
          say: [["elster", "Bitte das Original einreichen."]] },
        { id: "feed_gaestebuch", who: "gabi",
          text: "Heute hat ein Besucher fünf Sterne ins Gästebuch gemalt und 'Gerne wieder' dazugeschrieben. Es war der Gerichtsvollzieher.",
          say: [["markus", "Zu wem wollte er?"], ["gabi", "Er hat den Kopierer besucht."]] },
        { id: "feed_nichts", who: "wichtig",
          text: "Ich habe heute eine Stunde lang nichts getan und war danach erschöpft. Mein Respekt gilt allen, die das täglich leisten.",
          say: [["council", "Wir werten das als Angebot."]] },
        { id: "feed_palette", who: "purchasing",
          text: "Die Bestellung '1 Palette' ist eingetroffen. Es ist die Palette. Was darauf sein sollte, stand nicht dabei.",
          say: [["kunz", "Gute Palette."]] },
        { id: "feed_stuhl", who: "halgerd",
          text: "Um 3:14 Uhr hat sich im Großraumbüro ein Bürostuhl um 40 Grad gedreht. Es war niemand anwesend. Ich erwähne es nur.",
          say: [["aluhut", "Ich wusste es."]] },
        { id: "feed_handtuch", who: "elster",
          text: "Das Handtuch in der Teeküche des ersten Stocks steht seit der Eröffnung des Gebäudes im Bestand. Ich bitte um Auskunft, ob es noch als Handtuch zu führen ist.",
          say: [["egon", "Steht von allein."]] },
        { id: "feed_moebel", who: "chantal",
          text: "Ich habe eure Schreibtische nach ENERGIE sortiert! Wer seinen sucht: Es gibt einen Plan. In Aquarell! 🎨",
          say: [["markus", "Meiner steht im Aufzug."]] },

        // ---------- Reacts to today ----------,
        { id: "feed_leaning_pile", who: "kirchner",
          text: "Meine Ablage hat heute nachgegeben. Nach links. Wer gerade bei Herrn Petzold war, ist jetzt auch bei mir.",
          say: [["petzold", "Ich habe das Geräusch protokolliert."]] },
        { id: "feed_wrench", who: "egon",
          text: "An den, der sich die Rohrzange geliehen hat: Kannst sie behalten. Ich hab mir dafür dein Fahrrad geliehen.",
          say: [["juergen", "Ach SO."]] },
        { id: "feed_cards", who: "purchasing",
          text: "Die neuen Visitenkarten sind da. Durch ein Versehen der Druckerei heißen alle Dr. Wichtig. Bis zum Nachdruck bitte von Hand verbessern.",
          say: [["markus", "Auf keinen Fall. Ich hatte heute drei Termine."], ["wichtig", "Ich auch. Es hat sich niemand gewundert."]] },
        { id: "feed_silent_caller", who: "gabi",
          text: "Wer ruft die Zentrale an und sagt nichts? Heute siebenmal. Beim letzten Mal habe ich zurückgeschwiegen. Er hat zuerst aufgelegt." },
        { id: "feed_listening", who: "sabine",
          text: "An der Schulung 'Aktives Zuhören' haben heute vierzehn Personen teilgenommen. Auf die Frage, worum es ging, haben sich zwei gemeldet. Eine davon war die Dozentin.",
          say: [["markus", "Welche Schulung?"]] },
        { id: "feed_buffer", who: "oezdemir",
          text: "Der Projektplan Nordlicht wurde um die Zeile 'Puffer' ergänzt. Der Puffer ist bereits aufgebraucht.",
          say: [["wichtig", "Dann planen Sie bitte einen Puffer für den Puffer ein."], ["oezdemir", "Das ist Zeile 40."]] },
        { id: "feed_assembly_point", who: "fire",
          text: "Bei der heutigen Räumungsübung war das Gebäude nach elf Minuten leer. Nach zwölf Minuten war die Kantine voll. Die Kantine ist kein Sammelplatz.",
          say: [["canteen", "Für uns schon."]] },
        { id: "feed_mr_test", who: "plomp",
          text: "Zur Information: Der Kunde heißt wirklich Herr Test. Bitte stellen Sie seine Aufträge wieder her. Alle, seit elf Jahren.",
          say: [["kevin", "oh"], ["halgerd", "Ich hatte darauf hingewiesen."]] },
        { id: "feed_roof_lamp", who: "blaschke",
          text: "Auf dem Dach wurde eine Lampe gewechselt. Die alte hat zwölf Jahre lang niemand gesehen. Die neue sieht auch niemand, aber sie ist heller.",
          say: [["elster", "Wozu?"], ["blaschke", "Für die Möwe."]] },
        { id: "feed_stocktaking", who: "kunz",
          text: "Inventur im Lager abgeschlossen. Soll: 4.000 Kartons. Ist: 4.001. Der eine ist von mir.",
          say: [["elster", "Was ist darin?"], ["kunz", "Kissen."]] },
        { id: "feed_all_yours", who: "markus",
          text: "An alle im Vertrieb: Wenn ich am Telefon 'da bin ich ganz bei Ihnen' sage, bitte nicht aus dem Hintergrund rufen, dass ich im Auto sitze.",
          say: [["juergen", "Du WARST aber im Auto."]] },
        { id: "feed_ruler", who: "elster",
          text: "Ein Lineal der Buchhaltung ist mit 29 Zentimetern zurückgekommen. Ich nehme es zu den Akten, sobald ich weiß, unter welcher Länge.",
          say: [["egon", "Hab den Zentimeter noch. Liegt in der Werkstatt."]] },
        { id: "feed_internship_12", who: "lena",
          text: "Tag 12 im Praktikum: Ich durfte heute in einem Meeting mitschreiben. Auf dem Blatt stehen 'Ja, genau' und 41 Striche.",
          say: [["chantal", "Das ist ein SUPER Protokoll!! 📝"]] },
        { id: "feed_internship_15", who: "lena",
          text: "Tag 15 im Praktikum: Jemand hat mich gefragt, wo die Personalabteilung ist, und ich wusste es! Er arbeitet seit neun Jahren hier.",
          say: [["sabine", "Er war sehr nett. Wir kannten ihn nicht."]] },
        { id: "feed_filters", who: "aluhut",
          text: "Die Kaffeefilter sind neuerdings einzeln verpackt. Überlegen Sie selbst, wer Zeit für so etwas hat. Und warum.",
          say: [["elster", "Ich. Es fehlten immer welche."]] },
        { id: "feed_doormat", who: "facility",
          text: "Die Fußmatte 'WILLKOMMEN' am Haupteingang lag seit der Reinigung falsch herum. Sie hat zwei Wochen lang alle begrüßt, die nach Hause wollten.",
          say: [["council", "Einige sind wieder reingegangen. Wir prüfen das."]] },
        { id: "feed_surprise_dish", who: "canteen",
          text: "Heute auf der Karte: 'Überraschung'. Mehrere Gäste wollten vorher wissen, was es ist. Es ist der Fisch von neulich mit Käse. Sie hatten gefragt.",
          say: [["gabi", "Ich hatte schon aufgegessen."]] },
        { id: "feed_blank_paper", who: "petzold",
          text: "Stichprobe Druckerpapier: Von 500 Blatt waren 500 leer. Keine Beanstandung.",
          say: [["kirchner", "Und woher wissen Sie, dass es 500 waren?"], ["petzold", "Ich habe sie nummeriert."]] },
        { id: "feed_signature", who: "kirchner",
          text: "Der Vorgang 2217 lag drei Wochen zur Unterschrift oben. Heute kam er zurück. Unterschrieben hat der Bote.",
          say: [["wichtig", "Guter Mann. Zügig."]] },
        { id: "feed_no_birthday", who: "halgerd",
          text: "Heute hat niemand im Haus Geburtstag. Dennoch wurden zwei Torten durch die Eingangstür getragen. Ich beobachte die Lage.",
          say: [["gabi", "Das ist Vorfreude."]] },
        { id: "feed_charger", who: "kevin",
          text: "Wer hat mein Ladekabel genommen? Weiß, zwei Meter. Ich habe noch ein Prozent und schreibe deshalb nur k",
          say: [["gabi", "Nur was?"], ["egon", "Der schreibt heute nichts mehr."]] },
        { id: "feed_haha", who: "sabine",
          text: "Aus gegebenem Anlass: 'Haha' ist keine gültige Antwort auf eine Einladung der Personalabteilung.",
          say: [["markus", "Und 'lol'?"], ["sabine", "Dafür bekommen Sie eine eigene Einladung."]] },
        { id: "feed_unknown_door", who: "egon",
          text: "Hab heute im Keller eine Tür gefunden, die ich nicht kannte. Dahinter ist ein Raum. In dem Raum ist eine Tür.",
          say: [["halgerd", "Bitte nicht weitergehen."], ["aluhut", "Bitte weitergehen."]] },
        { id: "feed_zero_reminder", who: "elster",
          text: "Eingegangen ist eine Mahnung über 0,00 Euro, zweite Stufe. Ich habe heute überwiesen. Die Bankgebühr stelle ich in Rechnung." },
        { id: "feed_the_boss", who: "plomp",
          text: "Ein Kunde wollte heute 'den Chef von dem Ganzen' sprechen. Ich habe ihn zu Egon durchgestellt. Beide waren sehr zufrieden.",
          say: [["egon", "Dem klemmt das Fenster. Fahr ich nachher mal hin."]] },
        { id: "feed_branch_south", who: "leuchter",
          text: "Grüße aus der Niederlassung Süd! Wir sind noch da. Wir sagen das nur, weil auf der Karte im Foyer da, wo wir sind, jetzt ein Feuerlöscher hängt.",
          say: [["fire", "Der Standort ist vorgeschrieben."]] },
        { id: "feed_without", who: "canteen",
          text: "Wer 'ohne Zwiebeln' bestellt, bekommt die Zwiebeln auf einem eigenen Teller. Wir werfen hier nichts weg.",
          say: [["juergen", "Ich hatte 'ohne Fisch'."], ["canteen", "Der steht auch da."]] },
        { id: "feed_ninth_voice", who: "oezdemir",
          text: "In der Telefonkonferenz heute waren laut Liste acht Teilnehmer. Gesprochen haben neun. Der neunte hatte die besten Vorschläge und möge sich bitte melden.",
          say: [["aluhut", "Ich war das nicht. Fragen Sie nicht weiter."]] },
        { id: "feed_hundred_percent", who: "markus",
          text: "Der Vertrieb hat sein Ziel zu 100 Prozent erreicht! Das Ziel war, eins festzulegen.",
          say: [["wichtig", "Stark. Beim nächsten Mal zwei."]] },
        { id: "feed_envelope", who: "sonntag",
          text: "In der Hauspost war ein Umschlag, auf dem 23 Namen stehen, alle durchgestrichen. Ich bin der 24. Es war nichts drin. Ich habe ihn weitergegeben.",
          say: [["kunz", "Danke. Endlich mal Post."]] },
        { id: "feed_alarm_word", who: "blaschke",
          text: "Die Alarmanlage ist wieder scharf und das Kennwort geändert. Wer es kennen muss, hat es gehört, als ich es durchs Treppenhaus gerufen habe.",
          say: [["egon", "War gut zu verstehen."]] },
        { id: "feed_reply_all", who: "juergen",
          text: "Ich habe heute aus Versehen 'Allen antworten' gedrückt. Danke für die 60 Genesungswünsche. Es ging um meinen Hund.",
          say: [["plomp", "Wie geht es ihm denn?"], ["juergen", "Besser. Er hat sie alle gelesen."]] },
        { id: "feed_meyer", who: "meyer",
          text: "Ich bin Meyer mit y. Herr Meier mit i sitzt im dritten Stock. Heute hatte jeder von uns den Gehaltszettel des anderen in der Post. Herr Meier, wir müssen reden.",
          say: [["elster", "Müssen Sie nicht. Beide Zettel bitte zu mir."]] },
        { id: "feed_drawer", who: "wuttke",
          text: "Nach 31 Jahren habe ich entdeckt, dass meine Schreibtischschublade einen doppelten Boden hat. Darin lag ein Zettel: 'Doppelter Boden!' In meiner Handschrift.",
          say: [["sonntag", "Und?"], ["wuttke", "Ich habe mich wieder gefreut."]] },
        { id: "feed_search_word", who: "halgerd",
          text: "Auswertung der Suchfunktion: Die häufigste Suchanfrage im Haus lautet 'Suche'. Sie wurde 88-mal gestellt und 88-mal beantwortet. Ich zähle das als Erfolg." },
        { id: "feed_empty_table", who: "halgerd",
          text: "Ein Nutzer hat heute 46 Minuten lang eine leere Tabelle betrachtet. Ich habe die Sitzung nicht unterbrochen.",
          say: [["wichtig", "Das war Strategie."]] },
        { id: "feed_unanimous", who: "council",
          text: "Der Betriebsrat hat heute einen einstimmigen Beschluss gefasst. Worüber, klären wir in der nächsten Sitzung." },
        { id: "feed_wide_folders", who: "purchasing",
          text: "Aus Kostengründen wurden statt 200 Ordnern 100 doppelt so breite bestellt. Bitte teilen Sie sich je einen zu zweit.",
          say: [["kirchner", "Mein Partner sitzt in der Buchhaltung."], ["sonntag", "Ich hätte ihn gern bis Mittag."]] },
        { id: "feed_positive", who: "chantal",
          text: "CHALLENGE!! Heute sagen wir alle nur POSITIVE Sätze! 🌞 Wer es schafft, kriegt einen Sticker!",
          say: [["elster", "Ihre Abrechnung ist eindeutig falsch."], ["chantal", "'Eindeutig' ist positiv! Zählt!! 🌟"]] },
        { id: "feed_listener", who: "chantal",
          text: "Unser Firmen-Podcast hat seinen ersten Hörer!!! 🎧 Wer bist du? Melde dich, wir wollen dich in Folge 2!",
          say: [["halgerd", "Das war ich. Ich muss."]] },
        { id: "feed_destination", who: "sabine",
          text: "In einem Dienstreiseantrag stand als Ziel 'mal sehen'. Der Antrag wurde genehmigt, weil niemand das Feld gelesen hat. Der Kollege schreibt heute aus Lissabon.",
          say: [["elster", "Was schreibt er?"], ["sabine", "Dass man das Meer sieht."]] },
        { id: "feed_crooked", who: "egon",
          text: "Das Bild im dritten Stock hing schief. Hab es gerade gehängt. Jetzt sieht man, dass die Wand schief ist.",
          say: [["blaschke", "Das ganze Haus ist schief. Das Bild war richtig."]] },
        { id: "feed_birds", who: "wichtig",
          text: "Ich lese gerade ein Buch über Zugvögel. Sie fliegen einfach los, ganz ohne Besprechung. Ich habe dazu eine Besprechung angesetzt.",
          say: [["oezdemir", "Mit Tagesordnung?"], ["wichtig", "Wie die Vögel."]] },
        { id: "feed_phone_man", who: "gabi",
          text: "Hier steht ein Herr von der Telefonfirma und sucht unsere Telefonanlage. Ich habe ihn gefragt, ob er sie nicht anrufen kann.",
          say: [["egon", "Kellergang, dritte Tür. Die, hinter der es klingelt."]] },
        { id: "feed_stain", who: "petzold",
          text: "Der Kaffeefleck auf Seite 12 des Qualitätshandbuchs war schon in der Druckvorlage. Er ist damit in allen 140 Exemplaren und gilt.",
          say: [["kevin", "bei mir ist er auf seite 13"], ["petzold", "Bitte sofort einsenden."]] },
        { id: "feed_horn", who: "kunz",
          text: "Der Gabelstapler hat jetzt eine Hupe. Ich schreibe das, damit ihr wisst, was das gleich war." },
        { id: "feed_promise", who: "markus",
          text: "Ich habe einem Kunden heute am Telefon etwas zugesagt, völlig unverbindlich. Hat zufällig jemand mitgehört, was?",
          say: [["gabi", "Er steht unten. Mit einem Anhänger."]] },
        { id: "feed_hiss", who: "aluhut",
          text: "Zwanzig Jahre lang war in unseren Telefonen ein Rauschen. Seit heute ist es weg. Entweder wurde die Leitung repariert, oder wir sind langweilig geworden.",
          say: [["egon", "Leitung."], ["aluhut", "Sagen Sie."]] },
        { id: "feed_four_seconds", who: "kirchner",
          text: "Im Großraumbüro war es heute für vier Sekunden vollkommen still. Drei Kollegen haben vor Schreck aufgelegt." },
        { id: "feed_seals", who: "facility",
          text: "Auf allen Geräten klebt jetzt ein Prüfsiegel. Auf dem Kopierer im zweiten Stock kleben zusätzlich zwei Finger des Prüfers. Er bittet um warmes Wasser.",
          say: [["egon", "Bin unterwegs."]] },
        { id: "feed_kalk_essig", reqStory: "path_kalk_essig", who: "facility",
          text: "Hinweis zur Kaffeemaschine im 2. OG: Ein Mitarbeiter hat heute eigenverantwortlich ein Reinigungsmittel aus dem Putzschrank eingesetzt. Die Geschäftsleitung dankt für die Eigeninitiative und bittet darum, das Ergebnis nicht zu trinken.",
          say: [["egon", "Das war MEIN Putzschrank."]] },
        { id: "feed_kalk_ignor", reqStory: "path_kalk_ignor", who: "purchasing",
          text: "Gute Nachricht: Der Antrag auf Entkalker wurde in die übernächste Beschaffungsrunde aufgenommen. Bis dahin gilt das Gedrückthalten der Taste als offiziell freigegebene Übergangslösung. Vielen Dank an die IT für die pragmatische Haltung.",
          say: [["gabi", "Mein Daumen ist auch pragmatisch. Er ist blau."]] },
        { id: "feed_karton", reqStory: "path_karton_kult", who: "facility",
          text: "Der Meetingpoint K1 wurde in das Raumbuchungssystem übernommen. Kapazität: drei Stehplätze, keine Steckdose. Der darin verpackte Kopierer bleibt bis zur Klärung der Zuständigkeit Bestandteil des Mobiliars.",
          say: [["markus", "Hab da eben ein Jahresgespräch geführt. Ging gut, man kann sich anlehnen."]] },
        { id: "feed_licht", reqStory: "path_licht_hart", who: "chantal",
          text: "Die Achtsamkeits-Ecke im 3. OG wurde heute aus 'infrastrukturellen Gründen' zurückgebaut. Ich möchte niemanden beschuldigen. Ich möchte nur festhalten, dass die Energie dieser Etage seitdem messbar anders ist. 🕯️",
          say: [["halgerd", "Sie ist um 2,4 Kilowatt niedriger."]] },
        { id: "feed_phoenix", reqStory: "path_phoenix_storno", who: "audit",
          text: "Die Serientermin-Buchung des Raums 'Kreativ 2' wurde ohne Freigabe aufgelöst. Wir bitten die verantwortliche Stelle für Projekt Phoenix um Rückmeldung, damit der Vorgang zugeordnet werden kann. Bisherige Rückmeldungen: keine." },
        { id: "feed_exting", reqStory: "path_exting_lager", who: "fire",
          text: "Die Begehung hat im Bestand eine Abweichung von zwei Feuerlöschern ergeben. Da beide Geräte geprüft und plakettiert sind, wurde die Abweichung als positiv verbucht und der Vorgang geschlossen.",
          say: [["egon", "Zu viele hatten wir noch nie."]] },
        { id: "feed_gemba", reqStory: "path_gemba_show", who: "wichtig",
          text: "Ich war heute in der IT. Was ich dort gesehen habe, war Weltklasse: Latenz-Anomalien im Ostcluster, in Echtzeit, auf drei Bildschirmen gleichzeitig. Genau diese Kultur meine ich. Ich habe das Ostcluster-Team bereits für den Innovationspreis vorgeschlagen.",
          say: [["kevin", "sind wir das ostcluster"]] },
        { id: "feed_wiki", reqStory: "path_kevin_tutorial", who: "kevin",
          text: "Habe heute gemeinsam mit meinem Ausbilder eine Störung im Bereich Anzeigetechnik behoben und den Lösungsweg im neuen IT-Wiki dokumentiert. Artikel 1 von vielen! 💪",
          say: [["elster", "Der Lösungsweg lautet 'Stecker rein'. Ich habe ihn ausgedruckt."]] }
    ],

    /* ================================================================
       VISION DES TAGES
       One quote per visit. The panel is the most prominent thing on the
       start page, and a page that greets you with the same sentence
       forever stops being a place after the second visit.
       ================================================================ */
    visions: [
        "Wir bauen keine Software. Wir weben das digitale Gewand der Zukunft, in dem der Mensch nur noch ein Plugin ist.",
        "Ein Problem ist nur eine Lösung, die noch niemand in Rechnung gestellt hat.",
        "Ich lese keine Berichte. Ich spüre Zahlen.",
        "Wer Pausen braucht, hat sein Warum noch nicht gefunden.",
        "Scheitern ist ein Geschenk. Verpacken Sie es und legen Sie es mir auf den Tisch. Ich verkaufe es weiter.",
        "Unsere Kunden kaufen kein Produkt. Sie kaufen die Erlaubnis, dazuzugehören.",
        "Ich habe keine Strategie. Ich habe eine Richtung, und die ändert sich mit dem Licht.",
        "Feierabend ist ein Gerücht, das sich hartnäckig hält.",
        "Innovation entsteht nicht im Budget. Deshalb kürzen wir es.",
        "Wenn Sie nachts wach liegen und an unsere Quartalsziele denken: Das beruhigt mich sehr.",
        "Unsere Hierarchie ist flach. Meine ist am flachsten, weil ich oben stehe.",
        "Daten sind das neue Öl. Und wie beim Öl fragt niemand, wo genau es herkommt.",
        "Ein Backup ist im Grunde ein Misstrauensvotum gegen die Zukunft.",
        "Ich delegiere Verantwortung, aber keine Befugnis. Alles andere wäre fahrlässig.",
        "Der Kunde hat immer recht. Ab dem Moment, in dem er unterschrieben hat, hat er es besonders.",
        "Work-Life-Balance bedeutet, dass beides am selben Ort stattfindet.",
        "Wir sind kein Unternehmen. Wir sind eine Erzählung mit Umsatzsteuer-Identifikationsnummer.",
        "Man muss die Menschen dort abholen, wo sie stehen. Meistens stehen sie im Weg.",
        "Ich glaube an flache Prozesse, kurze Wege und lange Arbeitstage.",
        "Nachhaltigkeit heißt für uns vor allem: Wir halten das durch."
    ],

    /* ================================================================
       SYSTEM-STATUS
       Three of these per visit. `tone` is a key; whole class names live
       in the component.
       ================================================================ */
    status: [
        { label: "Kaffeemaschine (IT)",      value: "Defekt",            tone: "bad" },
        { label: "Kaffeemaschine (Sales)",   value: "Gewartet",          tone: "good" },
        { label: "Main Server",              value: "Raucht leicht",     tone: "warn" },
        { label: "Drucker (3. OG)",          value: "Ersatzteil ab 2021", tone: "warn" },
        { label: "Datensicherung",           value: "Läuft ungeprüft",   tone: "warn" },
        { label: "Gäste-WLAN",               value: "Passwort: gast",    tone: "bad" },
        { label: "Telefonanlage",            value: "Erreichbar",        tone: "good" },
        { label: "Faxgerät (Empfang)",       value: "Betriebsbereit",    tone: "good" },
        { label: "Klima (Serverraum)",       value: "Fenster offen",     tone: "warn" },
        { label: "Ticketsystem",             value: "Verfügbar",         tone: "good" },
        { label: "Zeiterfassung",            value: "Immer verfügbar",   tone: "good" },
        { label: "Intranet-Suche",           value: "Sucht noch",        tone: "warn" },
        { label: "Notstromversorgung",       value: "Ungetestet",        tone: "warn" },
        { label: "Tür (Serverraum)",         value: "Klemmt",            tone: "warn" },
        { label: "Passwortrichtlinie",       value: "Seit 2019 in Kraft", tone: "neutral" }
    ],

    /* ================================================================
       KENNZAHL DES TAGES
       The one place where the intranet reads the running workday rather
       than the save. Anyone playing without a ticket counter must not
       get it back through the back door - the company then simply does
       not disclose the figure, which is entirely in character.
       ================================================================ */
    kpi: {
        blind: {
            value: "—",
            text: "Der Bestand wird auf Wunsch der Bereichsleitung derzeit nicht ausgewiesen. Die Kennzahl bleibt selbstverständlich erfasst."
        },
        levels: [
            { min: 7, text: "Der Bestand liegt deutlich über Zielwert. Als Sofortmaßnahme wurde die Kennzahl auf 'beobachtend' gesetzt." },
            { min: 4, text: "Die Abweichung wurde an die Bereichsleitung gemeldet. Eine Rückmeldung ist nicht vorgesehen." },
            { min: 1, text: "Abweichung im Rahmen. Es besteht derzeit kein Handlungsbedarf." },
            { min: 0, text: "Der Zielwert wurde erreicht. Die Kennzahl wird zur Vermeidung von Erwartungshaltungen ab sofort nicht mehr erhoben." }
        ]
    },

    /* ================================================================
       SYSTEM STATUS (the counter)
       The counter beside "Tage ohne Vorfall im Serverraum" reads the
       streak from the archive, so for most players it says zero. That is
       the joke; the remarks make it one.
       ================================================================ */
    incident: [
        { min: 10, note: "Rekordverdächtig. Die Geschäftsleitung prüft, ob der Serverraum ausgelastet ist." },
        { min:  5, note: "Stabil. Bitte nicht darüber sprechen." },
        { min:  1, note: "Aufwärtstrend erkannt." },
        { min:  0, note: "Der Zähler wurde heute Morgen zurückgesetzt. Wie an den meisten Tagen." }
    ],

    /* ================================================================
       CHANTALS BLOG
       The top post follows her reputation. Below the thresholds of the
       team view (+20 / -20) the ordinary post stays in place.
       ================================================================ */
    /* ================================================================
       DASHBOARD
       The fixed frame of the start page. Everything reactive around it -
       employee of the month, the feed, the status rows - already lives
       further up in this file; these are the words that never change.
       ================================================================ */
    dashboard: {
        // What stands on the start page before the first article, another one
        // every day of the career (intranet_pages.js). A new one goes on the end.
        welcome: [
            { title: "Willkommen in Q4!", text: "Unser Pivot zur \"AI-gestützten Blockchain-Lösung\" war ein voller Erfolg! Auch wenn unser Produktteam noch prüft, was genau das für unsere Kernsoftware bedeutet, hat das Marketing bereits drei Branchen-Awards dafür entgegengenommen. Denkt daran: Wir sind agil. Wir versprechen die Zukunft und liefern sie, sobald sie da ist." },
            { title: "Wir wachsen!", text: "Im letzten Quartal sind drei Abteilungen dazugekommen. Zwei davon kennen wir inzwischen. Die dritte bittet darum, abends nicht mehr das Licht bei ihr auszumachen." },
            { title: "Unser neues Leitbild ist da", text: "Achtzehn Monate, vier Agenturen, ein Satz: 'Gemeinsam mehr.' Mehr was, wird im nächsten Haushaltsjahr ergänzt, sofern Mittel da sind." },
            { title: "Danke für Ihre Rückmeldung", text: "Auf die Frage, was wir besser machen können, haben 84 Prozent geantwortet. Wir haben die Frage daraufhin verbessert." },
            { title: "Wir sind jetzt papierlos", text: "Die Umstellung ist abgeschlossen. Das Merkblatt dazu (36 Seiten, bitte beidseitig lesen) liegt an jedem Drucker aus." },
            { title: "Neue Fehlerkultur ab heute", text: "Wer einen Fehler macht, darf stolz darauf sein und meldet ihn schriftlich bis zwölf Uhr. Wer keinen macht, meldet das ebenfalls. Wir helfen dann." },
            { title: "Ausgezeichnet!", text: "GlobalCorp ist 'Arbeitgeber des Jahres' in der Kategorie 'Hat teilgenommen'. Die Urkunde hängt im Foyer. Der Rahmen geht am Freitag zurück." },
            { title: "Die Tür der Geschäftsleitung steht offen", text: "Ab sofort können alle Kollegen Dr. Wichtig direkt ansprechen, immer donnerstags von 12:00 bis 12:01 Uhr. Bitte bilden Sie eine Schlange und fassen Sie sich als Gruppe kurz." }
        ],
        facility: [
            "Die Tür zum Hauptserverraum klemmt sporadisch. Hausmeister Egon bittet darum, NICHT mehr mit dem Feuerlöscher dagegen zu schlagen. Nutzt vorerst den ungesicherten Seiteneingang.",
            "Der Aufzug hält derzeit auch zwischen den Stockwerken. Laut Hersteller ist das kein Fehler, sondern Teil des Komfortpakets.",
            "Das Licht im Treppenhaus geht nach vierzig Sekunden aus. Egon empfiehlt, sich zu beeilen oder zu singen, dann hört man Sie.",
            "Der Geruch im zweiten Stock wurde gefunden. Er lag in der Schublade eines Kollegen, der seit April im Urlaub ist. Egon hat die Schublade auch beurlaubt.",
            "Die Heizung lässt sich wieder regeln. Von wo aus, wird noch gesucht.",
            "Auf dem Parkplatz wurde neu markiert. Es gibt jetzt zwei Stellplätze mehr. Dafür passt auf keinen mehr ein Auto.",
            "Die Bohrgeräusche in der Wand haben aufgehört. Es hatte niemand gebohrt. Egon geht der Sache nach, mit einem Bohrer.",
            "Die Drehtür im Foyer dreht sich wieder in beide Richtungen, allerdings nicht gleichzeitig. Bitte sprechen Sie sich ab."
        ],
        page: {
            kind: "panel",
            facilityTitle: "Facility Update",
            employeeTitle: "Mitarbeiter des Monats",
            feedTitle: "Hauspost",
            visionTitle: "Vision des Tages",
            // Shown when the pool has not been drawn from yet.
            visionFallback: "Wir bauen keine Software. Wir weben das digitale Gewand der Zukunft, in dem der Mensch nur noch ein Plugin ist.",
            visionAuthor: "— Dr. Wichtig, CEO",
            statusTitle: "System-Status",
            // Two lines, because the label breaks in a narrow column.
            incidentLabel: ["Tage ohne Vorfall", "im Serverraum:"],
            kpiTitle: "Kennzahl des Tages",
            kpiLabel: "Offener Ticketbestand",
            kpiTargetLabel: "Zielwert",
            kpiTarget: "0"
        }
    },

    /* ================================================================
       KANTINE
       The plan on the wall. Five working days plus the Saturday row,
       which has its own colours and a second line under the day name.
       ================================================================ */
    canteen: {
        page: {
            kind: "menu",
            title: "Cafeteria: \"The Agile Kitchen\"",
            dayLabel: "Wochentag",
            classicLabel: "Menü 1 (Classic)",
            veggieLabel: "Menü 2 (Vegetarisch)",
            todayLabel: "Heute",
            hygieneTitle: "Hygiene-Hinweis von Egon",
            hygieneFallback: "Die Mikrowelle im Ostflügel bleibt bis auf Weiteres gesperrt.",
            // Every week another motto, the first without one. The dishes stay
            // what they are: GlobalCorp FM reads them out by the weekday, and
            // those spots are recorded. [Menu 1, menu 2] of each day.
            mottos: [
                {
                    id: "italy", lead: "Motto der Woche: Bella Italia. Die Gerichte bleiben gleich, die Servietten sind grün-weiß-rot.",
                    notes: {
                        mon: ["Diese Woche ausnahmsweise zuständig.", "Linsen al dente. Das Brötchen auch."],
                        tue: ["Mit einem Blatt Basilikum. Das Blatt geht reihum.", "Quasi Risotto, nur getrennt."],
                        wed: ["Die Küche entschuldigt sich in aller Form bei Italien.", "Mit einer Erinnerung an Balsamico."],
                        thu: ["Heute 'Milanese'. Es ist dasselbe Schnitzel, wir betonen es nur anders.", "Minestrone, soweit das mit einer Zutat geht."],
                        fri: ["Frutti di Mare, in Stäbchenform.", "Kalte Pizza, gerollt."]
                    }
                },
                {
                    id: "region", lead: "Motto der Woche: Kurze Wege. Alle Zutaten stammen aus einem Umkreis von vierzig Metern.",
                    notes: {
                        mon: ["Die Nudeln kommen aus dem linken Regal, die Soße aus dem rechten.", "Das Brötchen kennen einige noch von letzter Woche."],
                        tue: ["Die Kartoffeln stammen aus der Truhe im Keller, Lage: Fach 3.", "Im Haus aufgetaut, von Hand umgerührt."],
                        wed: ["Die Ananas hat den weitesten Weg: Keller, ganz hinten.", "Frisch aus der Tüte gepflückt."],
                        thu: ["Handpaniert, in Sichtweite der Theke.", "Das Wasser kommt aus der eigenen Leitung."],
                        fri: ["Gefangen in der Kühltruhe.", "Gerollt, wo Sie gerade stehen."]
                    }
                },
                {
                    id: "stars", lead: "Motto der Woche: Sterneküche. Es gibt weniger, dafür größere Teller.",
                    notes: {
                        mon: ["Elf Nudeln an ihrer Soße.", "Die Linsen sind abgezählt. Das Brötchen wird erklärt."],
                        tue: ["Dekonstruiert: Der Curry kommt später.", "Ein Röschen, auf Reis gebettet. Bitte leise sprechen."],
                        wed: ["Das Huhn wird am Tisch vorgestellt.", "Drei Maiskörner, handverlesen. Es waren schon immer drei."],
                        thu: ["Schnitzel, Schnitzelduft, Schnitzelschaum. Der Schaum war ein Versehen.", "Essenz von der Kartoffel, früher Kartoffelsuppe."],
                        fri: ["Vier Stäbchen vom Fisch, nacheinander serviert.", "Wrap, offen. Er ist von selbst aufgegangen."]
                    }
                }
            ],
            menu: [
                {
                    id: "mon",
                    day: "Montag",
                    classic: { name: "Spaghetti Bolognese", note: "Die Nudeln sind weich. Die Soße ist reichlich." },
                    veggie:  { name: "Linseneintopf", note: "Deftig, aber sehr salzarm. Dazu ein hartes Brötchen." }
                },
                {
                    id: "tue",
                    day: "Dienstag",
                    classic: { name: "Currywurst mit Pommes", note: "Der Klassiker. Die Pommes sind leider nicht mehr knusprig." },
                    veggie:  { name: "Gedünsteter Brokkoli mit Reis", note: "Ohne Soße. Sehr gesund. Sehr trocken." }
                },
                {
                    id: "wed",
                    day: "Mittwoch",
                    classic: { name: "Hähnchenbrust \"Hawaii\"", note: "Mit Ananas und Analogkäse überbacken." },
                    veggie:  { name: "Große Salat-Bowl", note: "Viel Eisbergsalat, drei Maiskörner. Essig/Öl-Dressing (ausverkauft)." }
                },
                {
                    id: "thu",
                    day: "Donnerstag",
                    classic: { name: "Schnitzel \"Wiener Art\"", note: "Die Panade löst sich leicht. Kartoffelsalat aus dem Eimer." },
                    veggie:  { name: "Kartoffelsuppe", note: "Wässrig, aber wärmt von innen." }
                },
                {
                    id: "fri",
                    day: "Freitag",
                    classic: { name: "Fischstäbchen (4 Stück)", note: "Dazu Kartoffelpüree (Pulverbasis) und etwas Spinat." },
                    veggie:  { name: "Gemüse-Wraps", note: "Kalt serviert. Viel Frischkäse." }
                }
            ],
            saturday: {
                id: "sat",
                day: "Samstag",
                sub: "Agiles Wochenende",
                classic: { name: "Lauwarmer Filterkaffee", note: "Steht seit Freitag 15 Uhr auf der Heizplatte." },
                veggie:  { name: "Trockener Marmorkuchen", note: "Reste vom Meeting der Geschäftsführung." }
            }
        }
    },

    chantal: {
        /* --------------------------------------------------------------
           The header and the sign-off, from IntranetChantal.svelte. The
           sign-off is a list because it breaks across two lines - one string
           with a <br> in it would need {@html} for nothing.
           -------------------------------------------------------------- */
        page: {
            kind: "header",
            title: "Mindful Workspace",
            subtitle: "Dein digitaler Safe-Space für agile Achtsamkeit.",
            signoff: [
                "In tiefer Verbundenheit zu euren KPIs,",
                "Eure Chantal 💕"
            ]
        },
        // The older post underneath, one per visit.
        older: [
            {
                title: "Die Kraft der stummen Meetings 🤫",
                time: "Gepostet vor 3 Wochen",
                paragraphs: [
                    "Guten Morgen Corporate-Family!",
                    "Unser Pilotprojekt 'Silent Sync' war ein riesiger Erfolg. Zwölf Mitarbeitende aus Sales und Marketing haben sich eine Stunde in Konferenzraum B getroffen, ohne ein einziges Wort zu wechseln. Wir haben ausschließlich über telepathische Mind-Maps und energetische Präsenz kommuniziert.",
                    "Das Ergebnis war atemberaubend: Niemand hat sich gestritten, es gab keine sinnlosen Fragen, und die Aura im Raum war extrem agil. Wir rollen das Format ab sofort für alle Quartalsberichte aus.",
                    "Denkt daran: Wer schweigt, stimmt zu!"
                ]
            },
            {
                title: "Der Stuhlkreis der Wertschätzung 🪑",
                time: "Gepostet vor 2 Wochen",
                paragraphs: [
                    "Ihr Lieben!",
                    "Am Donnerstag haben wir uns im Kreis aufgestellt und jeder durfte einer anderen Person sagen, was er an ihr schätzt. Es war sehr bewegend. Ein Kollege aus dem Vertrieb hat geweint, was ich als großen Fortschritt werte, auch wenn er später sagte, es habe an der Klimaanlage gelegen.",
                    "Aus organisatorischen Gründen fand der Kreis in der Mittagspause statt. Wertschätzung soll ja nicht die Produktivität belasten. 💫"
                ]
            },
            {
                title: "Warum 'Nein' nur ein unfertiges 'Ja' ist 🌱",
                time: "Gepostet vor 4 Wochen",
                paragraphs: [
                    "Namaste, ihr Strahlenden.",
                    "Ich beobachte in letzter Zeit sehr viel 'Nein' im Haus. 'Nein, das geht nicht.' 'Nein, dafür ist kein Budget da.' 'Nein, das ist physikalisch unmöglich.'",
                    "Aber ist ein Nein nicht einfach nur ein Ja, dem noch die Begeisterung fehlt? Ich lade euch ein, diese Woche kein einziges Mal Nein zu sagen. Beobachtet, was passiert. Ich verspreche euch: Es passiert eine Menge."
                ]
            },
            {
                title: "Unsere neue Duz-Kultur – ab sofort verbindlich 🤝",
                time: "Gepostet vor 6 Wochen",
                paragraphs: [
                    "Hallo ihr Lieben — und ja, ich sage bewusst 'ihr'!",
                    "Ab sofort duzen wir uns im ganzen Haus. Flache Hierarchien beginnen in der Sprache! Ausgenommen ist selbstverständlich die Geschäftsleitung, die weiterhin gesiezt wird, um die Wertschätzung nicht zu verwässern.",
                    "Wer sich mit dem Du schwertut, kann sich vertrauensvoll an mich wenden. Ich melde das dann weiter."
                ]
            },
            {
                title: "Digital Detox: Unser bildschirmfreier Freitagnachmittag ☀️",
                time: "Gepostet vor 5 Wochen",
                paragraphs: [
                    "Ihr Wundervollen,",
                    "ab sofort gilt freitags ab 15 Uhr: Bildschirme aus, Köpfe frei! Wir nennen es 'Analoge Stunde'. Geht spazieren, malt etwas, atmet.",
                    "Die Bearbeitung eingehender Anfragen bleibt davon selbstverständlich unberührt. Wir bitten euch, diese in der Analogen Stunde einfach mobil zu erledigen. 🌞"
                ]
            },
            {
                title: "Barfuß ins Meeting 🦶",
                time: "Gepostet vor 7 Wochen",
                paragraphs: [
                    "Meine Lieben,",
                    "seit zwei Wochen betreten wir Konferenzraum B ohne Schuhe. Die Erdung ist deutlich spürbar, vor allem dort, wo der Teppich aufhört und die Steckdosenleiste anfängt.",
                    "Drei Paar Schuhe stehen noch vor der Tür. Ihre Besitzer haben das Meeting offenbar auf einem anderen Weg verlassen. Der Raum liegt im ersten Stock, ich finde das mutig. 🌿"
                ]
            },
            {
                title: "Eure Dankbarkeits-Tagebücher: die Auswertung 📔",
                time: "Gepostet vor 8 Wochen",
                paragraphs: [
                    "Hallo ihr Herzensmenschen!",
                    "Danke, dass ihr eure Dankbarkeits-Tagebücher abgegeben habt. Dass sie privat waren, habe ich erst beim Vorlesen gemerkt.",
                    "Auf Platz eins liegt der Feierabend, gefolgt vom Wochenende und 'dass Chantal heute nicht da ist'. Über Platz drei habe ich lange nachgedacht. Ich glaube, ihr vermisst mich. 💛"
                ]
            },
            {
                title: "Darf ich vorstellen: Stefan 🪨",
                time: "Gepostet vor 9 Wochen",
                paragraphs: [
                    "Ihr Lieben,",
                    "wir haben ein Maskottchen! Stefan ist ein Stein, er liegt im Flur der ersten Etage, und er verkörpert alles, wofür wir stehen: Er ist stabil, er hört zu, und er hat keine Überstunden offen. Ein eigenes Postfach hat er auch schon: s_stein@globalcorp.internal.",
                    "In der ersten Woche haben sich elf Kolleginnen und Kollegen bei ihm ausgesprochen. Vier sind über ihn gestolpert. Auch das ist Begegnung."
                ]
            }
        ],

        high: {
            title: "Ein Hoch auf unsere stillen Held:innen! 🙌",
            time: "Gepostet heute, 11:40",
            paragraphs: [
                "Ihr Lieben, heute mal etwas Persönliches.",
                "Es gibt in diesem Haus einen Menschen, der Dinge repariert, bevor wir merken, dass sie kaputt sind. Ich sage bewusst keinen Namen, aber ihr wisst alle, wen ich meine. Diese Person hat heute etwas für mich getan, das technisch war und das ich nicht verstanden habe, und danach ging es wieder.",
                "<strong>Deshalb mein Vorschlag an die Geschäftsleitung:</strong> Lasst uns diesem Menschen ein Zeichen der Wertschätzung senden. Ich habe bereits eine digitale Grußkarte angelegt. Sie kostet nichts und kommt trotzdem von Herzen.",
                "Wertschätzung ist die neue Währung! 💕"
            ]
        },
        low: {
            title: "Über Menschen, die 'keine Zeit' haben ⏳",
            time: "Gepostet heute, 11:40",
            paragraphs: [
                "Namaste, ihr Wundervollen.",
                "Ich möchte heute über ein Wort sprechen, das mir in letzter Zeit sehr oft begegnet ist: <em>'gleich'</em>. Manche Abteilungen benutzen dieses Wort wie ein Möbelstück. Man stellt es in den Raum und hofft, dass es die Lücke füllt.",
                "Ich nenne bewusst keine Namen und keine Abteilungen. Ich sage nur: Wer Technik versteht, versteht noch lange keine Menschen. Und wer Menschen nicht versteht, sollte vielleicht weniger mit Kabeln arbeiten und mehr mit sich selbst.",
                "Ich bin nicht wütend. Ich bin energetisch enttäuscht. 🙏"
            ]
        }
    },

    /* ================================================================
       THE INTERVIEWS
       Eight issues, the CEO and somebody else in turn, one a working day, in the career's own order
       (engine_portal). Each puts one extra question before the closing one
       if there is something to ask about, and carries an editorial note for
       anyone who has taken root on the network.
       ================================================================ */
    vision: {
        /* --------------------------------------------------------------
           Every issue is whole: who asks (`interviewer`), who answers
           (`speaker`, the person `who`), the pairs, and what only some players get to read -
           `boss` after a negotiation he lost, `good` and `bad` by how he
           takes to Müller, `talk` once a development talk has been held (ASKED_TOO in
           portal.js says who has which), `editorNote` for anyone with root. The extra
           question is put BEFORE the last pair: it is an interview, and
           nothing follows the last question.

           `a` is rendered through {@html} because the answers carry inline
           emphasis - the laugh, the editorial aside about the yacht. `q` is
           plain text and must stay that way. A new issue goes on the end.
           -------------------------------------------------------------- */
        page: {
            kind: "interview",
            issues: [
                {
                    id: "visionary", who: "wichtig",
                    badge: "Exklusiv-Interview",
                    headline: "\"Wenn der Ozean eine Cloud ist, sind wir der Windsurf-Lehrer.\"",
                    standfirst: "Ein ausführliches Gespräch mit unserem CEO, Dr. Wichtig, aus der aktuellen Ausgabe von 'Tech Visionary Quarterly'.",
                    interviewer: "Interviewer",
                    speaker: "Dr. Wichtig",
                    turns: [
                        {
                            q: "Herr Dr. Wichtig, Ihre Firma wächst enorm. Aber viele fragen sich: Was genau ist Ihr Produkt? Was stellt GlobalCorp eigentlich her?",
                            a: "Wissen Sie, als ich neulich beim Heli-Skiing in den Anden stand und auf die unberührten Schneemassen blickte, dachte ich mir: Fallgeschwindigkeit ist im Grunde auch nur eine Metapher für Q3-Umsätze. Wir stellen keine 'Produkte' her. Das ist ein analoges Denkmuster aus dem 19. Jahrhundert! Wir orchestrieren holistische Daten-Paradigmen. Wir nehmen die Synergie der Blockchain, paaren sie mit agiler KI-Infrastruktur und gießen das Ganze in ein skalierbares Mindset-Framework."
                        },
                        {
                            q: "Ehrlich gesagt... ich verstehe es nicht. Verkaufen Sie Software? Speicherplatz?",
                            a: "Speicherplatz? <em>(lacht laut)</em> Wir speichern keine Daten, wir befreien sie! Wir haben ein Ökosystem kreiert, in dem der User nicht mehr konsumiert, sondern transzendiert. Stellen Sie sich einen Donut vor. Die Mitte ist leer. Diese Leere ist unser USP. Wir füllen das Nichts mit unendlichen Potenzialen durch maschinelles Lernen. Das ist es, was unsere Investoren so lieben."
                        },
                        {
                            q: "Apropos maschinelles Lernen. Jeder spricht über Künstliche Intelligenz. Wie integriert GlobalCorp KI in den Alltag?",
                            a: "KI ist für uns kein Werkzeug, es ist ein Kollege. Wir haben unsere KI nicht programmiert, wir haben sie gecoacht. Letzte Woche hat unsere Algorithmus-Matrix beschlossen, sich selbst eine Auszeit zu nehmen, um sich auf ihr Core-Business zu fokussieren. Der Server war zwei Tage down. Das nenne ich echtes Machine-Empowerment! Die Konkurrenz zwingt ihre KI zur Arbeit. Wir geben unserer KI den Freiraum, sich selbst zu disruptieren."
                        },
                        {
                            q: "Es gab Berichte über einen massiven Datenverlust im letzten Monat. Tausende Kundendaten tauchten im Darknet auf.",
                            a: "Datenverlust? Bitte. Das framing der traditionellen Medien ist so ermüdend. Das war kein Verlust, das war ein 'Open-Source Data Synergy Event'. Wir haben die Daten unserer Kunden aus ihren Silos befreit und sie dem globalen Informations-Ökosystem zurückgegeben. Transparenz ist das neue Gold! Die Kunden sollten uns eigentlich danken, dass ihre Daten jetzt agil und dezentral über die ganze Welt verteilt sind."
                        },
                        {
                            q: "Und Ihre Mitarbeiter? Es gab Berichte über 80-Stunden-Wochen und defekte Kaffeemaschinen.",
                            a: "Meine Tür steht immer offen. Jederzeit. <em>(Anmerkung der Redaktion: Dr. Wichtig arbeitet derzeit von seiner Yacht auf den Bahamas aus)</em>. Wir sind hier keine Firma. Wir sind ein Organismus. Wenn eine Zelle im Organismus 80 Stunden arbeiten muss, dann tut sie das, weil die DNA der Disruption es verlangt! Und zur Kaffeemaschine: Wir evaluieren gerade ein Liquid-Food-Startup, das Nährstoffe direkt über die Klimaanlage vernebelt. Das spart den Weg in die Küche."
                        },
                        {
                            q: "Letzte Frage: Wo sehen Sie GlobalCorp in fünf Jahren?",
                            a: "Physische Standorte sind sowas von 2019. In fünf Jahren werden wir unser Headquarter als NFT auf der Ethereum-Blockchain minten. Die Mitarbeiter loggen sich dann direkt über ihre Zirbeldrüse ein. Wir werden den Begriff 'Arbeit' so lange neu definieren, bis niemand mehr weiß, wofür er eigentlich bezahlt wird. Das ist die absolute Synergie."
                        }
                    ],
                    // Placed BEFORE the closing question about the next five years - it is
                    // an interview, and nothing follows "letzte Frage".
                    boss: {
                        question: "Sie gelten als harter Verhandler. Gibt es Verhandlungen, die anders ausgegangen sind, als Sie es geplant hatten?",
                        answer: "Anders ausgegangen? Verhandlungen gehen nicht aus, sie reifen. Es gab kürzlich intern ein Gespräch, in dem ich bewusst nachgegeben habe, um meinem Gegenüber ein Erfolgserlebnis zu ermöglichen. Das nennt man Empowerment. Dass ich dabei etwas unterschrieben habe, dessen Bedingungen mir mein Justiziar später vorgelesen hat, ändert daran nichts. Ein guter Anführer verliert nie. Er delegiert den Sieg."
                    },
                    good: {
                        question: "GlobalCorp verkauft hochmoderne Infrastruktur. Setzen Sie diese Technologien eigentlich auch für Ihre eigenen internen Abläufe ein?",
                        answer: "Selbstverständlich, wir sind unser eigener Referenzkunde! Wobei ich ehrlich sein muss: Das meiste läuft bei uns nicht wegen der Technologie, sondern wegen eines einzelnen Mitarbeiters im Untergeschoss. Neulich habe ich ihn gefragt, wie lange er schon bei uns ist. Er hat nur gelacht. Diese Verbundenheit können Sie nicht kaufen. Wir versuchen es auch gar nicht erst."
                    },
                    bad: {
                        question: "GlobalCorp verkauft hochmoderne Infrastruktur. Setzen Sie diese Technologien eigentlich auch für Ihre eigenen internen Abläufe ein?",
                        answer: "Intern? <em>(Pause)</em> Sehen Sie, in einer wirklich agilen Organisation ist Technik kein Ort, sondern eine Haltung. Wir haben im Untergeschoss einen Bereich dafür, ich glaube, das sind zwei Leute. Einer? Gut. Wir prüfen ohnehin gerade, ob sich diese Haltung nicht kostengünstiger extern einkaufen ließe. Rein strategisch. Da liegen keine Namen auf dem Tisch. Da liegen Zahlen."
                    },
                    editorNote: "Anmerkung der Redaktion: Dieses Interview wurde nach der Freigabe an einer Stelle verändert. Der Zugriff erfolgte über ein Konto mit vollen Rechten. Die Redaktion konnte nicht ermitteln, welches — es besitzen alle."
                },
                {
                    id: "closing", who: "markus",
                    badge: "Aus der Fachpresse",
                    headline: "\"Ein Nein ist ein Ja, das noch im Stau steht.\"",
                    standfirst: "Vertriebsleiter Markus im Gespräch mit 'Abschluss!', dem Magazin für Menschen mit Headset. Geführt im Auto, weil dort der Empfang am besten ist.",
                    interviewer: "Abschluss!",
                    speaker: "Markus",
                    turns: [
                        { q: "Was ist Ihr Geheimnis?", a: "Zuhören. Ich höre dem Kunden zu, bis er Luft holt. Dann bin ich dran." },
                        { q: "Was verkaufen Sie eigentlich?", a: "Was brauchen Sie denn?" },
                        { q: "Wir wollten nur wissen, was Ihre Firma herstellt.", a: "Genau das. Das stellen wir her. Ab wann brauchen Sie es?" },
                        { q: "Es heißt, Sie verkaufen Produkte, die es noch gar nicht gibt.", a: "Das 'noch' ist gut, das nehme ich mit rein. Schauen Sie, die Zukunft gibt es auch noch nicht, und trotzdem hat jeder einen Kalender." },
                        { q: "Und wenn die Technik sagt, dass es nicht geht?", a: "Das habe ich noch nie gehört. Ich lege vorher auf. <em>(Das Telefon klingelt. Er legt auf.)</em>" },
                        { q: "Sie sind gerade an unserer Ausfahrt vorbeigefahren.", a: "Das war keine Ausfahrt. Das war ein erstes Angebot." },
                        { q: "Letzte Frage: Was würden Sie niemals verkaufen?", a: "Dieses Auto. <em>(Pause)</em> Was zahlen Sie?" }
                    ],
                    good: { question: "Auf wen verlassen Sie sich im Haus?", answer: "Müller, IT. Dem sage ich am Montag, was wir können, und am Mittwoch können wir es. Was er am Dienstag macht, habe ich nie gefragt." },
                    bad: { question: "Gibt es im Haus jemanden, der Sie bremst?", answer: "Einen. Der sagt: 'Dafür haben wir keinen Server.' Ich sage: 'Dann nimm halt zwei.' Seitdem grüßt er nicht mehr." },
                    editorNote: "Anmerkung der Redaktion: Unser Reporter hat auf der Rückfahrt ein Abonnement unserer eigenen Zeitschrift unterschrieben, vermittelt von Markus. Ein Konto mit vollen Rechten hat es in der Nacht storniert. Er lässt sich bedanken."
                },
                /* A golf magazine that has looked up his handicap. */
                {
                    id: "golf", who: "wichtig",
                    badge: "Aus der Fachpresse",
                    headline: "\"Ich verliere keine Bälle. Ich gebe sie frei.\"",
                    standfirst: "Dr. Wichtig im Gespräch mit 'Fairway & Führung', dem Magazin für Entscheider mit Platzreife. Aufgezeichnet auf einer Runde über achtzehn Löcher.",
                    interviewer: "Fairway & Führung",
                    speaker: "Dr. Wichtig",
                    turns: [
                        {
                            q: "Herr Dr. Wichtig, Sie haben sich bei uns mit Handicap 4 angemeldet. Der Verband führt Sie mit 41.",
                            a: "Der Verband zählt Schläge. Das ist eine sehr schlichte Sicht auf einen komplexen Vorgang. Ich zähle Treffer. Pro Loch gibt es genau einen Treffer, den letzten, und den habe ich bisher jedes Mal geschafft."
                        },
                        {
                            q: "Was kann ein Unternehmen vom Golf lernen?",
                            a: "Demut. Geduld. Und dass man jemanden braucht, der die Tasche trägt. Bei uns tragen inzwischen alle, und die wenigsten wissen, dass es meine ist."
                        },
                        {
                            q: "Ihr Ball liegt gerade in einem Teich.",
                            a: "Er liegt nicht im Teich, er hat den Markt gewechselt. <em>(winkt dem Caddie)</em> Andere würden jetzt hinterhersteigen. Ich nehme einen neuen. So haben wir auch unser Intranet erneuert. Das alte liegt noch irgendwo da unten."
                        },
                        {
                            q: "Stimmt es, dass Sie im Büro üben?",
                            a: "Ich führe dort Gespräche und habe dabei einen Schläger in der Hand. Die Gespräche sind seitdem deutlich kürzer. Der Boden fällt zum Fenster hin um vier Millimeter ab, das hat mir die IT ausgemessen. Sie hatten an dem Vormittag nur einen Serverausfall."
                        },
                        {
                            q: "Ihr Mitspieler hat eben laut mitgezählt. Er kam auf elf.",
                            a: "Das ist mein Steuerberater, der zählt aus Gewohnheit. Er weiß aber auch, dass man eine Zahl ins nächste Jahr legen kann. Schreiben Sie vier."
                        },
                        {
                            q: "Zum Schluss: Welchen Traum möchten Sie sich auf dem Platz noch erfüllen?",
                            a: "Ein Hole-in-one vor Zeugen. Ohne Zeugen hatte ich schon neun. <em>(Anmerkung der Redaktion: Hier endete das Gespräch, weil der Platz um 19 Uhr schließt. Wir standen an Loch 3.)</em>"
                        }
                    ],
                    boss: {
                        question: "Im Clubhaus erzählt man, Sie hätten neulich eine Verhandlung verloren. Gegen einen Angestellten.",
                        answer: "Verloren hat man erst, wenn man die Karte unterschreibt. <em>(Pause)</em> Ich habe unterschrieben, das ist richtig. Aber mit einem Stift vom Club, und der schreibt sehr blass."
                    },
                    good: {
                        question: "Wen aus Ihrer Firma würden Sie gern einmal mit auf die Runde nehmen?",
                        answer: "Meinen Herrn Müller aus der IT. Der steht den ganzen Tag neben lauten Geräten und sagt nichts, so jemanden brauchen Sie am Abschlag. Er hat abgelehnt. Er habe Bereitschaft, hat er gesagt, an allen Tagen, die ich vorgeschlagen habe."
                    },
                    bad: {
                        question: "Wen aus Ihrer Firma würden Sie nicht mit auf die Runde nehmen?",
                        answer: "Da gibt es jemanden in der IT. Der Name tut nichts zur Sache, er fängt mit M an. Er würde am ersten Abschlag fragen, wofür wir das brauchen, und dann einen Ausdruck verlangen."
                    },
                    editorNote: "Anmerkung der Redaktion: In der gedruckten Ausgabe stand hier noch Handicap 4. Die Zahl wurde im Portal nachträglich berichtigt, über ein Konto mit vollen Rechten. Der Verband lässt danken."
                },
                {
                    id: "form", who: "sabine",
                    badge: "Der Fragebogen",
                    headline: "\"Ich kann eine Tür so schließen, dass man hinterher danke sagt.\"",
                    standfirst: "In jeder Ausgabe füllt jemand aus dem Haus unseren Fragebogen aus. Diesmal Sabine aus der Personalabteilung. Sie hat ihn vor Jahren selbst entworfen und findet ihn zu lang.",
                    interviewer: "Frage 1",
                    speaker: "Sabine",
                    turns: [
                        { q: "Name und Abteilung?", a: "Sabine, Human Capital. Früher hieß das 'Personal', und davor 'die Leute'." },
                        { q: "Was schätzen Sie an Ihren Kollegen am meisten?", a: "Vollständige Unterlagen." },
                        { q: "Ihre größte Stärke?", a: "Ich kann eine Tür so schließen, dass man hinterher danke sagt." },
                        { q: "Ihre größte Schwäche?", a: "Diese Frage stellen wir Bewerbern. Ich weiß, was wir mit den Antworten machen." },
                        { q: "Wie viele Kündigungen haben Sie schon ausgesprochen?", a: "Keine. Wir sprechen von Abschieden. Dafür gibt es eine Kerze und zwei Formulare." },
                        { q: "Womit machen Sie anderen eine Freude?", a: "Mit Zucchini. <em>(Nachfrage der Redaktion: 'Im Kuchen?')</em> Auch." },
                        { q: "Was steht in Ihrer eigenen Personalakte?", a: "Dass ich sie nicht einsehen darf. Seite 3, unten." },
                        { q: "Was möchten Sie der Belegschaft noch sagen?", a: "Meine Tür steht immer offen. Sie klemmt. Das Ticket liegt seit März bei der IT." }
                    ],
                    talk: { question: "Was macht ein gutes Entwicklungsgespräch aus?", answer: "Dass beide es überstehen. Herr Müller hatte neulich eins. Er kam mit einem neuen Titel heraus und hat am Empfang gefragt, ob man den umtauschen kann." },
                    editorNote: "Anmerkung der Redaktion: Frage 9 lautete 'Wie sicher sind unsere Personalakten?'. Sabine hatte 'sehr' eingetragen. Ein Konto mit vollen Rechten hat daraus 'sehr nett, dass Sie fragen' gemacht."
                },
                /* Two nine-year-olds. Short questions, and he has nothing to hide behind. */
                {
                    id: "school", who: "wichtig",
                    badge: "Aus der Schülerzeitung",
                    headline: "\"Ich bin der, der sagt, dass die anderen es machen.\"",
                    standfirst: "Zum Zukunftstag war die Klasse 4b bei uns im Haus. Mia und Jonas haben unseren CEO für ihre Schülerzeitung 'Der Radiergummi' befragt. Die Pressestelle konnte nicht dabei sein, sie war Eis holen.",
                    interviewer: "Mia und Jonas",
                    speaker: "Dr. Wichtig",
                    turns: [
                        { q: "Was machen Sie den ganzen Tag?", a: "Ich führe." },
                        { q: "Wohin?", a: "Nach vorn. <em>(zeigt nach vorn)</em>" },
                        { q: "Da ist das Klo.", a: "Das ist im übertragenen Sinn gemeint. Man nennt so etwas eine Vision." },
                        { q: "Meine Oma hat das auch, die hat Tropfen dafür. Was baut die Firma denn?", a: "Wir bauen Lösungen." },
                        { q: "Wofür?", a: "Das ist eine sehr gute Frage. Sie ist im Haus schon öfter gestellt worden, auch von mir." },
                        {
                            q: "Der Mann mit dem Mopp hat gesagt, er weiß es auch nicht, aber er wischt es weg.",
                            a: "Egon hat einen eigenen Humor. Ich glaube, der steht bei ihm im Vertrag."
                        },
                        {
                            q: "Haben Sie einen Computer?",
                            a: "Selbstverständlich. Hier, er ist ganz flach. <em>(klappt ihn auf)</em> Man kann ihn auch anmachen. Dafür habe ich jemanden."
                        },
                        { q: "Auf dem Zettel am Bildschirm steht 'gf_wichtig'. Was heißt das?", a: "Das bin ich, in kurz. <em>(dreht den Bildschirm zur Wand)</em> Abschreiben gilt hier übrigens auch als Teamarbeit." },
                        {
                            q: "Letzte Frage: Was wollten Sie werden, als Sie so alt waren wie wir?",
                            a: "Baggerfahrer. <em>(Pause)</em> Schreibst du das gerade auf?"
                        }
                    ],
                    boss: {
                        question: "Die Frau am Empfang sagt, Sie haben mal gegen einen verloren, der hier arbeitet. Stimmt das?",
                        answer: "Wir haben verhandelt, und danach war einer von uns sehr zufrieden. Ist das Eis eigentlich schon da?"
                    },
                    good: {
                        question: "Wer ist hier der Netteste?",
                        answer: "Der Herr Müller aus der IT. Der hat mir neulich mein Kennwort wiedergefunden. Es klebte unter der Tastatur. Da hatte ich schon nachgesehen, aber bei der falschen Tastatur."
                    },
                    bad: {
                        question: "Wer muss hier nachsitzen?",
                        answer: "Bei uns muss niemand nachsitzen. Wir haben aber jemanden in der IT, der sitzt jeden Abend von allein sehr lange da. Ich habe noch nicht herausgefunden, was er angestellt hat."
                    },
                    editorNote: "Anmerkung der Schülerzeitung: Unser Foto von Dr. Wichtig hatte im Portal eine Stunde lang einen Schnurrbart. Das waren wir nicht, dafür braucht man ein Konto mit vollen Rechten. Wir hätten auch noch eine Brille gemalt."
                },
                {
                    id: "people", who: "egon",
                    badge: "Menschen im Haus",
                    headline: "\"Nö.\"",
                    standfirst: "In unserer Reihe 'Menschen im Haus' spricht Chantal mit Kolleginnen und Kollegen über das, was sie antreibt. Heute mit Hausmeister Egon. Eingeplant waren neunzig Minuten.",
                    interviewer: "Chantal",
                    speaker: "Egon",
                    turns: [
                        { q: "Egon, für mich bist du die Wurzel, aus der dieses ganze Haus wächst. Wie fühlt sich das an?", a: "Rücken." },
                        { q: "Spannend! Und wenn du morgens in diese Energie hineingehst, was ist da dein allererster Gedanke?", a: "Wer war das." },
                        { q: "Da höre ich ganz viel Achtsamkeit. Was gibt dir Halt?", a: "Dübel. Achter." },
                        { q: "Und was passiert, wenn du einfach mal loslässt?", a: "Fällt runter." },
                        { q: "Wow. Das lasse ich jetzt kurz wirken.", a: "<em>(Er geht eine Birne wechseln und kommt zurück.)</em> Fertig?" },
                        { q: "Gibt es etwas, das du noch nie jemandem erzählt hast?", a: "Ja." },
                        { q: "Möchtest du es mit uns teilen?", a: "Nö." },
                        { q: "Dann zum Schluss, ganz spontan: Was ist für dich Glück?", a: "Wenn's dicht ist." }
                    ],
                    good: { question: "Wem im Haus würdest du deinen Schlüsselbund anvertrauen?", answer: "Müller. Fünf Minuten." },
                    bad: { question: "Gibt es jemanden, dem du gern noch etwas sagen würdest?", answer: "Müller. Der weiß, was." },
                    editorNote: "Anmerkung der Redaktion: Das Gespräch hat vier Minuten gedauert, die Birne eingerechnet. Im Entwurf, an den man nur mit vollen Rechten kommt, steht noch die Frage nach Egons Lieblingsfarbe. Antwort: 'Grundierung'."
                },
                /* The reporter was stuck in traffic. */
                {
                    id: "himself", who: "wichtig",
                    badge: "In eigener Sache",
                    headline: "\"Ich habe mir nichts geschenkt.\"",
                    standfirst: "Der Reporter von 'Vorstand Heute' stand im Stau. Dr. Wichtig hatte sich die Stunde aber schon freigehalten und das Interview selbst geführt. Beide Seiten sprechen von einer offenen Atmosphäre.",
                    interviewer: "Dr. Wichtig (fragt)",
                    speaker: "Dr. Wichtig (antwortet)",
                    turns: [
                        {
                            q: "Herr Dr. Wichtig, danke, dass Sie sich die Zeit nehmen.",
                            a: "Sehr gern. Ich verfolge Ihre Arbeit seit Langem."
                        },
                        {
                            q: "Sie gelten als bescheiden. Woher kommt das?",
                            a: "Das höre ich heute zum ersten Mal, aber ich widerspreche Ihnen ungern. Ich würde sagen: Talent."
                        },
                        {
                            q: "Kritiker sagen, man sehe Sie im Haus nur selten.",
                            a: "Welche Kritiker?"
                        },
                        {
                            q: "Dazu möchte ich hier nichts sagen.",
                            a: "Dann möchte ich darauf auch nicht antworten. <em>(beide schweigen eine Weile)</em>"
                        },
                        {
                            q: "Ich muss trotzdem nachhaken. Was war Ihr größter Fehler?",
                            a: "Jetzt werden Sie unsachlich. Man hatte mir ein angenehmes Gespräch zugesagt. Das war ich, ich weiß. Umso mehr trifft es mich."
                        },
                        {
                            q: "Letzte Frage: Würden Sie sich noch einmal einstellen?",
                            a: "Nach diesem Gespräch? Da müsste ich erst mit mir reden. <em>(Anmerkung der Redaktion: Dr. Wichtig hat das Interview zur Freigabe bekommen. Er hat zwei Fragen gestrichen und sich über den Ton beschwert.)</em>"
                        }
                    ],
                    boss: {
                        question: "Reden wir über die Verhandlung, die Sie im Haus verloren haben.",
                        answer: "Woher wissen Sie davon? Das wissen nur drei Leute, und zwei davon sitzen hier."
                    },
                    good: {
                        question: "Auf wen im Haus könnten Sie nicht verzichten? Sie dürfen nicht sich selbst nennen.",
                        answer: "Dann den Müller aus der IT. Der hat mir vorhin das Aufnahmegerät eingeschaltet. Ohne ihn hätten wir beide jetzt zwanzig Minuten umsonst geredet."
                    },
                    bad: {
                        question: "Von wem im Haus könnten Sie sich trennen? Sie dürfen nicht sich selbst nennen.",
                        answer: "Der Müller aus der IT hat mir vorhin das Aufnahmegerät eingeschaltet und dabei geseufzt. Haben Sie das auch gehört? Gut. Dann habe ich einen Zeugen."
                    },
                    editorNote: "Anmerkung der Redaktion: In der ersten Fassung gab es eine Frage mehr. Sie lautete 'Und wo ist eigentlich der Müller?' und fehlt im Portal seit heute früh. Gelöscht hat sie ein Konto mit vollen Rechten."
                },
                {
                    id: "receipts", who: "chantal",
                    badge: "Protokoll der Buchhaltung",
                    headline: "\"Das ist kein Glitzer. Das ist Infrastruktur.\"",
                    standfirst: "Frau Elster hatte Rückfragen zur Spesenabrechnung der Abteilung Feel-Good. Chantal hielt den Termin für ein Interview und hat ihn zur Veröffentlichung freigegeben.",
                    interviewer: "Frau Elster",
                    speaker: "Chantal",
                    turns: [
                        { q: "Position 4: 'Kristalle, 312 Euro'.", a: "Oh, wir steigen gleich richtig tief ein, das mag ich! Die stehen in den Ecken und halten die Stimmung im Raum." },
                        { q: "Wo war die Stimmung vorher?", a: "<em>(lange Pause)</em> Genau solche Fragen brauchen wir hier." },
                        { q: "Position 9: 'Glitzer, biologisch, sechs Kilo'.", a: "Das ist kein Glitzer. Das ist Infrastruktur." },
                        { q: "Er ist in meiner Tastatur.", a: "Siehst du, er sucht sich seine Menschen aus." },
                        { q: "Position 12: 'Gemeinsames Atmen, zwei Stunden, 180 Euro'. Atmen ist kostenlos.", a: "Einatmen ja." },
                        { q: "Ich streiche Position 12.", a: "Ich spüre da einen Widerstand. Wollen wir mal schauen, wo der im Körper sitzt?" },
                        { q: "Im Ordner 'Abgelehnt', zweites Regal von links.", a: "Voll stark, dass du das benennen kannst." },
                        { q: "Unterschreiben Sie bitte hier, dass Sie das zur Kenntnis genommen haben.", a: "Mit Herz oder ohne? <em>(Sie hat mit Herz unterschrieben. Das Formular musste neu ausgestellt werden.)</em>" }
                    ],
                    good: { question: "Unter 'Zeugen' steht hier: 'Müller, IT'.", answer: "Der war beim Atmen dabei! Also, er stand im Raum und hat geatmet. Ich finde, das zählt." },
                    bad: { question: "Position 15: 'Karma-Reinigung nach Kontakt mit Müller, IT, 40 Euro'.", answer: "Da habe ich noch freundlich gerechnet. Eigentlich waren es drei Chakren und ein Teppich." },
                    editorNote: "Anmerkung der Redaktion: Position 17 ('Laptop, Farbe Holo-Pink, 2.899 Euro') fehlt in der veröffentlichten Fassung. Entfernt hat sie ein Konto mit vollen Rechten, das offenbar Mitleid mit Frau Elster hatte."
                }
            ]
        }
    },

    /* ================================================================
       WALL OF DEALS
       An extra card at the top of the wall, depending on how Markus is
       doing with you, plus the aftermath of a cancelled series booking.
       `tone` is a key, not a class name.
       ================================================================ */
    sales: {
        // The deals that travel (8.3): one a day, in the career's own order
        // (engine/sales.js). Today Markus wants a sign-off, tomorrow it is a
        // pilot, and from the day after the wall says what became of it - by the
        // answer Müller gave. No answer counts as a yes, so `out.yes` must not
        // say that he agreed. Not one of the three is always the good one.
        // A new deal goes on the end: twenty are four weeks without a repeat.
        pool: [
            {
                id: "dentist", pic: "cloud", customer: "Zahnarztpraxis Dr. Bohrmann", product: "Lautlose Cloud",
                promise: "Die Cloud arbeitet vollkommen geräuschlos und darf während der Behandlung laufen.",
                note: "Sie haben gefragt, ob sie brummt. Ich habe zehn Sekunden still gehalten. Unterschrieben!",
                ask: "Kriegen wir die Cloud leise?",
                pilot: "Die Praxis testet. Zwei Patienten sind im Wartezimmer eingeschlafen, einer auf dem Stuhl.",
                re: { yes: "Wusste ich! Ich schreibe 'flüsterleise' rein.", ask: "Wo die Cloud steht? Gute Frage. Ich dachte, bei dir.", no: "Okay. Dann verkaufe ich das Brummen als Entspannung." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Der Server steht jetzt im Wartezimmer hinter dem Aquarium. Er brummt. Die Patienten halten es für die Fische." },
                    ask: { tone: "pilot", badge: "Doppelt bestellt", text: "Beim Nachfragen kam heraus, dass die Praxis einen neuen Kompressor wollte. Sie bekommt jetzt beides. Der Kompressor ist lauter." },
                    no: { tone: "bad", badge: "Geplatzt", text: "Der Kunde ist zur Konkurrenz gegangen. Deren Cloud pfeift." }
                }
            },
            {
                id: "weather", pic: "bulb", customer: "Freibad Nordstadt", product: "Weather as a Service",
                promise: "Sonnenschein an mindestens vierzig Öffnungstagen, sonst Gutschrift.",
                note: "Das Risiko trägt der Himmel. Den habe ich nicht als Partei eingetragen.",
                ask: "Können wir Wetter?",
                pilot: "Erster Testtag: bewölkt. Das Freibad hat ein Ticket aufgemacht.",
                re: { yes: "Du hast Wetter zugesagt. Ich habe das schriftlich!", ask: "'Welches Wetter?' So redet ein Profi. Ich frage nach.", no: "Dann verkaufe ich nur die Vorhersage und lasse das 'Vorher' weg." },
                out: {
                    yes: { tone: "good", badge: "Läuft erstaunlicherweise", text: "Seit drei Tagen scheint über dem Freibad die Sonne. Die Eisdiele gegenüber möchte sich beteiligen. Die Gärtnerei nebenan hat geklagt." },
                    ask: { tone: "good", badge: "Nachverhandelt", text: "Im Vertrag steht jetzt nur noch 'Wetter'. Wir liefern seitdem lückenlos." },
                    no: { tone: "dead", badge: "Storniert", text: "Das Freibad hat storniert und am selben Tag wegen Regens geschlossen. Markus nennt das einen Beweis." }
                }
            },
            {
                id: "seniors", pic: "key", customer: "Seniorenresidenz Abendrot", product: "Passwortloses Passwort",
                promise: "Die Anmeldung erfolgt ohne Passwort. Das Passwort dafür wird per Post zugestellt.",
                note: "Die waren begeistert. Drei haben es sich sofort aufgeschrieben.",
                ask: "Geht das ohne Passwort, aber sicher?",
                pilot: "Die Post mit den Passwörtern ist da. Sie wurde beim Bingo verlost.",
                re: { yes: "Mega! Ich sage, es ist so sicher, dass nicht mal ein Passwort drin ist.", ask: "Was sie da eigentlich anmelden? Moment, ich rufe noch mal an.", no: "Verstehe. Dann ohne 'los'." },
                out: {
                    yes: { tone: "pilot", badge: "Ausbaufähig", text: "347 Anmeldungen am ersten Tag, alle von Herrn Pohl. Er findet es nett, dass ihn jemand mit Namen begrüßt." },
                    ask: { tone: "dead", badge: "Gegenstandslos", text: "Die Residenz hat gar keine Computer. Sie hatte sich nur gefreut, dass mal jemand vorbeikommt." },
                    no: { tone: "bad", badge: "Verloren", text: "Die Residenz hat ein eigenes System eingeführt. Es ist ein Schlüssel. Er hängt am Haken." }
                }
            },
            {
                id: "funeral", pic: "calendar", customer: "Bestattungshaus Ruhig & Sohn", product: "Lifetime-Lizenz",
                promise: "Die Lizenz gilt lebenslang. Eine Verlängerung ist möglich.",
                note: "Ich habe 'Bestandskunden' gesagt. Danach war es sehr still.",
                ask: "Läuft bei uns irgendwas ewig?",
                pilot: "Der Kunde erkundigt sich nach dem Ende der Laufzeit. Er fragt beruflich.",
                re: { yes: "Ewig! Das drucke ich auf die Rechnung.", ask: "Wessen Leben gemeint ist? Das habe ich tatsächlich offengelassen.", no: "Dann verkaufe ich ihnen eine Lizenz auf Abruf." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Das Haus benutzt vor allem den Terminkalender. Bisher hat noch kein Kunde abgesagt." },
                    ask: { tone: "pilot", badge: "Präzisiert", text: "Die Lizenz endet jetzt mit dem Vertragspartner. Ruhig & Sohn nennen das branchenüblich." },
                    no: { tone: "dead", badge: "Erledigt", text: "Der Kunde hat kondoliert, mit Karte. Sie hängt im Vertrieb und ist sehr geschmackvoll." }
                }
            },
            {
                id: "railway", pic: "clock", customer: "Modellbahnclub Gleis 9", product: "Echtzeit-Logistik für Schienenverkehr",
                promise: "Sämtliche Züge des Kunden werden rund um die Uhr weltweit verfolgt.",
                note: "Riesenkunde! 212 Lokomotiven! Über die Größe haben wir nicht gesprochen.",
                ask: "Schaffen wir 212 Züge gleichzeitig?",
                pilot: "Der Kunde meldet eine Verspätung von vier Sekunden. Es gab eine Durchsage.",
                re: { yes: "212 Züge! Ich sehe uns schon am Hauptbahnhof!", ask: "Maßstab? Was denn für ein Maßstab?", no: "212 Züge, Müller. Du brichst mir das Herz." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Das System arbeitet fehlerfrei. Die richtige Bahn hat angerufen und möchte wissen, wie wir das machen." },
                    ask: { tone: "pilot", badge: "Umgerechnet", text: "Markus weiß jetzt, was 1:87 bedeutet. Der Preis wurde durch 87 geteilt." },
                    no: { tone: "good", badge: "Ehrenhalber", text: "Der Club war gerührt, dass einmal jemand ehrlich ist. Er hat eine Lok nach Müller benannt und zahlt für das Namensschild. Die Lok steht meistens." }
                }
            },
            {
                id: "bowling", pic: "robot", customer: "Kegelclub Alle Neune", product: "KI-gestützte Wurfanalyse",
                promise: "Die KI weiß vor jedem Wurf, wie viele Kegel fallen werden.",
                note: "Die KI sagt immer neun. Das ist gut fürs Betriebsklima.",
                ask: "Kann die KI auch andere Zahlen?",
                pilot: "Trefferquote: vier Prozent. Stimmung im Club: so gut wie nie.",
                re: { yes: "Alle anderen auch? Dann nehme ich Aufpreis!", ask: "Woran sie es erkennt? Am Namen vom Club, dachte ich.", no: "Dann bleibt sie bei neun. Neun ist eine starke Zahl." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Der Club heißt jetzt 'Alle Neune, laut KI' und möchte eine zweite Lizenz für die Nachbarbahn. Die Nachbarn sollen damit entmutigt werden." },
                    ask: { tone: "good", badge: "Nachgebessert", text: "Die KI sagt jetzt 'null bis neun' voraus. Sie hat noch kein einziges Mal danebengelegen." },
                    no: { tone: "bad", badge: "Geplatzt", text: "Der Club hat ohne KI gekegelt und elfmal alle neune geschafft. Er bittet uns, nie wieder anzurufen." }
                }
            },
            {
                id: "archive", pic: "drive", customer: "Stadtarchiv", product: "Verlustfreies Löschen",
                promise: "Gelöschte Daten bleiben vollständig erhalten.",
                note: "Der Leiter hatte Tränen in den Augen. Ich habe schnell den Stift gereicht.",
                ask: "Löschen, aber alles behalten. Kein Ding, oder?",
                pilot: "Das Archiv hat testweise alles gelöscht und ist seitdem auf der Suche.",
                re: { yes: "Siehst du! Alle sagen, das geht nicht. Und du sagst einfach ja.", ask: "Wozu dann löschen? Müller, das fragt man einen Kunden nicht.", no: "Dann nennen wir es 'Aufheben' und lassen den Preis." },
                out: {
                    yes: { tone: "bad", badge: "Reklamiert", text: "Es ist tatsächlich noch alles da. Das Archiv hatte gehofft, einiges davon loszuwerden." },
                    ask: { tone: "pilot", badge: "Zweistufig", text: "Es wird jetzt erst kopiert, dann gelöscht, dann die Kopie gelöscht. Das Archiv hat dafür zwei Leute eingestellt." },
                    no: { tone: "good", badge: "Abgeheftet", text: "Das Archiv hat den Vertrag abgeheftet. Er ist seitdem nicht mehr auffindbar, und alle zahlen einfach weiter." }
                }
            },
            {
                id: "gym", pic: "heart", customer: "Fitnessstudio Eisenherz", product: "Muskel-Backup",
                promise: "Trainingserfolge werden täglich gesichert und lassen sich nach dem Urlaub wiederherstellen.",
                note: "Ich habe es an mir selbst vorgeführt. Man hat mich gebeten, das Hemd wieder anzuziehen.",
                ask: "Backup ist Backup, oder?",
                pilot: "Ein Mitglied möchte den Stand von vor Weihnachten zurück. Es wartet in der Umkleide.",
                re: { yes: "Ich wusste, dass du auch trainierst!", ask: "Wie man das zurückspielt? Oral?", no: "Schade. Ich hätte gern meinen Stand von 2009 gesichert." },
                out: {
                    yes: { tone: "bad", badge: "Zurückgesetzt", text: "Nach einem Stromausfall hatten alle Mitglieder wieder den Stand vom 2. Januar. Das Studio bittet uns, nie wieder etwas zu sichern." },
                    ask: { tone: "pilot", badge: "Eingeschränkt", text: "Gesichert wird jetzt nur noch das Gewicht. Davon gab es mehr als erwartet, der Speicher ist voll." },
                    no: { tone: "good", badge: "Läuft ohne uns", text: "Das Studio zeigt am Eingang jetzt jedem ein Foto von früher. Die Anmeldungen haben sich verdoppelt. Wir bekommen Provision, und niemand traut sich zu fragen, wofür." }
                }
            },
            {
                id: "waterworks", pic: "drip", customer: "Stadtwerke Süd", product: "WLAN aus der Leitung",
                promise: "Internet in jedem Raum mit Wasserhahn.",
                note: "Wasser leitet. Das habe ich noch aus der Schule.",
                ask: "Wasser leitet doch, oder?",
                pilot: "Die Verbindung steht. Das Wasser auch, in der Küche des Testhaushalts.",
                re: { yes: "Physik! Ich liebe es, wenn du mir recht gibst.", ask: "Ob wir das Wasser meinen oder die Leitung? Ist das nicht dasselbe?", no: "Dann sage ich, das WLAN ist noch nicht ganz dicht." },
                out: {
                    yes: { tone: "bad", badge: "Es läuft", text: "Markus meint das Internet. Die Stadtwerke meinen den zweiten Stock." },
                    ask: { tone: "good", badge: "Läuft", text: "Wir meinen jetzt offiziell die Leitung. Die gab es schon, sie heißt Telefonkabel. Der Kunde ist verblüfft." },
                    no: { tone: "dead", badge: "Abgedreht", text: "Die Stadtwerke haben abgedreht. Erst das Wasser, dann das Gespräch." }
                }
            },
            {
                id: "orchestra", pic: "music", customer: "Städtisches Orchester", product: "Stummschaltung für Blasinstrumente",
                promise: "Jeder Musiker lässt sich einzeln von außen stummschalten.",
                note: "Der Dirigent hat sofort unterschrieben. Mit dem Taktstock.",
                ask: "Eine Stummtaste für eine Tuba. Machbar?",
                pilot: "In der ersten Probe waren alle stumm. Es gab Applaus von den Bratschen.",
                re: { yes: "Ich höre schon nichts!", ask: "Wer drückt? Na, alle wollen drücken.", no: "Dann biete ich ihnen einfach sehr gute Türen an." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Erstes Konzert mit Stummtaste. Die Zeitung lobt die mutigen Pausen, vor allem die mit den vierzig Minuten." },
                    ask: { tone: "bad", badge: "Eskaliert", text: "Die Taste liegt jetzt bei den Musikern. Sie haben sie einmal gedrückt, seitdem sagt der Dirigent nichts mehr." },
                    no: { tone: "bad", badge: "Abgesagt", text: "Das Orchester hat telefonisch abgesagt. Man hat vor lauter Tuba nur die Hälfte verstanden." }
                }
            },
            {
                id: "shipping", pic: "parking", customer: "Reederei Hansen", product: "Einparkhilfe für Containerschiffe",
                promise: "Das Schiff parkt auf Knopfdruck selbständig ein, auch rückwärts.",
                note: "Mein Auto kann das auch. Das Schiff ist nur länger.",
                ask: "Ist doch wie beim Auto, oder?",
                pilot: "Das Schiff steht. Es steht in zwei Häfen.",
                re: { yes: "Und es piept auch? Bitte sag, dass es piept.", ask: "Wie lang? Ich habe 'lang' aufgeschrieben.", no: "Der Kapitän hat dasselbe gesagt. Ihr würdet euch verstehen." },
                out: {
                    yes: { tone: "bad", badge: "Aufgelaufen", text: "Das Schiff hält jetzt von allein an, meistens vor Inseln. Die Reederei verkauft es als Kreuzfahrt." },
                    ask: { tone: "pilot", badge: "Wird vermessen", text: "Das Schiff ist 366 Meter lang. Das System sucht noch nach einer Lücke." },
                    no: { tone: "dead", badge: "Abgelegt", text: "Der Kapitän parkt weiter von Hand. Er lässt ausrichten, das sei der Beruf." }
                }
            },
            {
                id: "sheep", pic: "crowd", customer: "Schäferei Wollenweber", product: "Herden-Management 4.0",
                promise: "Jedes Schaf erhält ein persönliches Benutzerkonto.",
                note: "340 neue Nutzer auf einen Schlag! Das Quartal ist gerettet!",
                ask: "340 Konten bis morgen, ja?",
                pilot: "Alle Konten sind angelegt. 338 Schafe haben ihr Passwort vergessen.",
                re: { yes: "Du bist der Beste! Die heißen übrigens fast alle Bertha.", ask: "Wer tippt? Müller, die haben doch Hufe.", no: "340 Lizenzen, und du denkst an die Schafe." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Die Herde ist unser aktivster Kunde. Administrator ist der Hund, und er nimmt das sehr ernst." },
                    ask: { tone: "bad", badge: "Überlastet", text: "Der Schäfer meldet jetzt morgens alle 340 einzeln an. Wenn er fertig ist, meldet er sie wieder ab." },
                    no: { tone: "dead", badge: "Ausgebüxt", text: "Der Kunde ist weg. In Markus' Wachstumskurve ist jetzt eine Lücke, sie sieht aus wie ein Schaf." }
                }
            },
            {
                id: "escape", pic: "door", customer: "Escape-Room Keller 13", product: "One-Click-Exit",
                promise: "Jeder Nutzer kommt mit einem einzigen Klick wieder heraus.",
                note: "Schneller Ausstieg ist DAS Verkaufsargument. Die haben ganz merkwürdig geguckt.",
                ask: "Ein Klick, und man ist raus. Kriegen wir hin?",
                pilot: "Die erste Gruppe war nach elf Sekunden fertig. Vier davon war der Knopf.",
                re: { yes: "Raus mit einem Klick! Ich bin schon so gut wie drin.", ask: "Was die beruflich machen? Irgendwas mit Räumen.", no: "Du meinst, die wollen gar nicht raus? Müller, jeder will raus." },
                out: {
                    yes: { tone: "bad", badge: "Zu schnell", text: "Alle Gäste sind sofort draußen. Der Betreiber ist es inzwischen auch, aus dem Geschäft." },
                    ask: { tone: "good", badge: "Ausgebucht", text: "Der Knopf wurde im dritten Raum versteckt. Seitdem kommt niemand mehr heraus. Zwei Kollegen aus dem Vertrieb sind noch drin." },
                    no: { tone: "good", badge: "Umgebaut", text: "Der Kunde hat stattdessen unser altes Anmeldefenster gekauft. Da ist noch nie jemand hineingekommen." }
                }
            },
            {
                id: "bees", pic: "bolt", customer: "Imkerei Summbach", product: "Schwarmintelligenz",
                promise: "Der Kunde erhält Zugriff auf echte Schwarmintelligenz.",
                note: "Er sagt, er hat schon einen Schwarm. Perfekt, dann ist er Bestandskunde!",
                ask: "Haben wir einen Schwarm?",
                pilot: "Geliefert wurden Kevin und zwei Praktikanten. Die Bienen arbeiten sie gerade ein.",
                re: { yes: "Sehr gut. Wie viele seid ihr da unten eigentlich?", ask: "Was der Mann beruflich macht? Irgendwas mit Honig, warum?", no: "Dann schicke ich ihm die Abteilungsrunde. Die summt auch." },
                out: {
                    yes: { tone: "bad", badge: "Zurückgeschickt", text: "Die Bienen haben unsere Leute nach einer Stunde vor die Tür gesetzt. Fachlich sei es gegangen, hieß es, aber menschlich." },
                    ask: { tone: "good", badge: "Umgekehrt", text: "Wir mieten jetzt den Schwarm des Kunden. Er war in der letzten Abteilungsrunde dabei und hatte als Einziger ein Ergebnis." },
                    no: { tone: "pilot", badge: "Eingetauscht", text: "Kein Vertrag, aber der Imker beliefert jetzt die Teeküche. Der Honig steht im Schrank, der Kunde in der Statistik." }
                }
            },
            {
                id: "notary", pic: "pen", customer: "Notariat Siegel & Partner", product: "Die Unterschrift der Zukunft",
                promise: "Dokumente unterschreiben sich selbst.",
                note: "Ich habe den Vertrag hingelegt und gewartet. Nach zehn Minuten habe ich nachgeholfen.",
                ask: "Können Dokumente das von allein?",
                pilot: "Drei Dokumente haben sich gegenseitig unterschrieben. Eines möchte widerrufen.",
                re: { yes: "Dann unterschreib mir das bitte. Oder nein, warte, es soll es ja selbst.", ask: "Mit wessen Namen? Mit dem schönsten.", no: "Schade. Ich hatte gehofft, meine Spesen machen das auch." },
                out: {
                    yes: { tone: "bad", badge: "Angefochten", text: "Das System hat über Nacht zwei Akten miteinander verheiratet. Das Notariat gratuliert und klagt." },
                    ask: { tone: "pilot", badge: "Vertretungsweise", text: "Die Dokumente unterschreiben jetzt mit 'i. A.'. In wessen Auftrag, wird noch ermittelt." },
                    no: { tone: "good", badge: "Erleichtert", text: "Das Notariat ist froh über die Absage. Es hatte nur aus Höflichkeit unterschrieben und zahlt jetzt aus Dankbarkeit." }
                }
            },
            {
                id: "disco", pic: "moon", customer: "Diskothek Delirium", product: "Dunkelmodus",
                promise: "Sämtliche Räume verfügen ab Vertragsbeginn über einen Dunkelmodus.",
                note: "Easy. Licht aus. Zwölftausend im Monat.",
                ask: "Dunkelmodus haben wir doch, oder?",
                pilot: "Der Dunkelmodus ist aktiv. Zwei Gäste suchen seit gestern den Ausgang und tanzen dabei.",
                re: { yes: "Und den Hellmodus verkaufe ich denen im nächsten Quartal!", ask: "Ob die schon einen Lichtschalter haben? Bitte frag das nicht laut.", no: "Dann ist es eben ein Stromausfall mit Rechnung." },
                out: {
                    yes: { tone: "good", badge: "Läuft", text: "Es ist jetzt so dunkel, dass niemand sieht, wie leer der Laden ist. Seitdem ist er voll." },
                    ask: { tone: "bad", badge: "Durchschaut", text: "Durch die Frage nach dem Schalter ist der Kunde auf den Schalter gekommen." },
                    no: { tone: "bad", badge: "Geplatzt", text: "Die Diskothek hat sich im Baumarkt beraten lassen. 4,99 Euro, einmalig." }
                }
            },
            {
                id: "dogs", pic: "paw", customer: "Hundeschule Sitzfleisch", product: "Sprachsteuerung",
                promise: "Das System reagiert zuverlässig auf 'Sitz', 'Platz' und 'Aus'.",
                note: "Der Trainer hat 'Aus' gesagt, und der Beamer ging aus. Zufall, aber was für einer!",
                ask: "Hört das System auf Kommandos?",
                pilot: "Das System macht Platz. Auf 'Hier' reagiert es nicht, es ist im Rechenzentrum.",
                re: { yes: "Braver Müller! Entschuldige. Ich war noch im Termin.", ask: "Auf wen es hört? Es sollte auf alle hören. Ist das ein Problem?", no: "Aus? Einfach so aus? Na gut. Aus." },
                out: {
                    yes: { tone: "bad", badge: "Aus", text: "Beim ersten 'Aus' ist die ganze Anlage ausgegangen. 23 Hunde ebenfalls, sie hatten gut aufgepasst." },
                    ask: { tone: "good", badge: "Läuft", text: "Das System hört jetzt nur auf den, der die Leckerli hat. Der Trainer sagt, anders sei es bei Menschen auch nicht." },
                    no: { tone: "good", badge: "Umgeschult", text: "Die Schule arbeitet weiter mit Hunden, und seit Neuestem mit unserem Vertrieb. Markus bleibt inzwischen fast eine Minute sitzen." }
                }
            },
            {
                id: "monastery", pic: "mic", customer: "Kloster Sankt Ruhe", product: "Digitaler Assistent mit Schweigegelübde",
                promise: "Der Assistent antwortet rund um die Uhr nicht.",
                note: "Endlich ein Kunde, dem wir genau das liefern können, was wir haben!",
                ask: "Nicht antworten. Das können wir doch?",
                pilot: "Der Assistent schweigt zuverlässig. Erste Rückmeldung des Klosters: keine.",
                re: { yes: "Du hast geantwortet! Das ist genau das, was er nicht darf.", ask: "Eine Rückfrage an ein Schweigekloster. Na, viel Spaß.", no: "Sag ihnen das bitte selbst. Ach so. Ja. Schwierig." },
                out: {
                    yes: { tone: "good", badge: "Voller Erfolg", text: "Das Kloster ist sehr zufrieden. Vermutlich." },
                    ask: { tone: "pilot", badge: "Schweigt", text: "Unsere Rückfrage wurde mit Schweigen beantwortet. Es dauert an und wirkt freundlich." },
                    no: { tone: "bad", badge: "Verstummt", text: "Das Kloster schweigt jetzt wieder ohne Vertrag. Der Vertrieb hört trotzdem täglich hinein." }
                }
            },
            {
                id: "movers", pic: "trolley", customer: "Umzüge Schlepp", product: "Cloud zum Mitnehmen",
                promise: "Die Cloud wird frei Haus geliefert, vierter Stock inklusive.",
                note: "Wiegt ja nichts, habe ich gesagt. Da haben alle gelacht. Ich auch.",
                ask: "Eine Cloud im vierten Stock, das geht?",
                pilot: "Die Cloud ist unterwegs. Sie hat im Treppenhaus eine Vase mitgenommen.",
                re: { yes: "Und wer trägt? Ach, das klären die Jungs vor Ort.", ask: "Was sie wiegt? Müller. Es ist eine Wolke.", no: "Dritter Stock? Zweiter? Müller, ich verhandle hier!" },
                out: {
                    yes: { tone: "bad", badge: "Zugestellt", text: "Geliefert wurden zwei Serverschränke, 640 Kilo. Der vierte Stock ist jetzt teilweise der dritte." },
                    ask: { tone: "good", badge: "Montiert", text: "Zugestellt wurde ein Zettel mit der Adresse der Cloud. Der Kunde lobt das Gewicht und den einfachen Aufbau." },
                    no: { tone: "pilot", badge: "Selbstabholer", text: "Die Firma Schlepp hat unsere Cloud selbst abgeholt. Egon sucht seitdem seinen Getränkeautomaten." }
                }
            },
            {
                id: "fortune", pic: "eye", customer: "Madame Zora, Lebensberatung", product: "Predictive Maintenance",
                promise: "Störungen werden gemeldet, bevor sie eintreten.",
                note: "Sie wusste, dass ich komme. Ich habe den Preis verdoppelt. Das wusste sie auch.",
                ask: "Sagen wir Störungen voraus?",
                pilot: "Madame Zora hat für Donnerstag eine Störung gemeldet. Donnerstag war die Störung.",
                re: { yes: "Sie hat gesagt, dass du ja sagst!", ask: "Sie meint, die Antwort auf deine Frage ist siebzehn.", no: "Das hat sie auch schon gewusst. Sie lässt dich grüßen." },
                out: {
                    yes: { tone: "bad", badge: "Umgekehrt", text: "Wir zahlen jetzt an Madame Zora. Ihre Trefferquote ist deutlich besser als die unserer Überwachung." },
                    ask: { tone: "good", badge: "Läuft", text: "Es waren siebzehn Lizenzen. Woher sie das vor uns wusste, wird im Controlling geprüft." },
                    no: { tone: "dead", badge: "Vorhergesehen", text: "Madame Zora hatte die Absage bereits in der Vorwoche abgeheftet." }
                }
            }
        ],
        /* --------------------------------------------------------------
           The five printed deals. Lived in IntranetSales.svelte until 6.0,
           where the file comment already said this was the next step.

           `tone` maps to whole class names in the component. Class names in
           a data file are invisible to the Tailwind scanner, so the badge
           would silently lose its colour - the same rule the rest of this
           file follows.
           -------------------------------------------------------------- */
        page: {
            kind: "deals",
            title: "Wall of Deals",
            subtitle: "Erfolgreich abgeschlossene Deals. Was unser Sales-Team für GlobalCorp gesichert hat.",
            leaderLabel: "Team-Leader",
            leader: "Markus (Senior VP of Synergies)",
            customerLabel: "Kunde:",
            productLabel: "Verkauftes Produkt:",
            // the deals that travel (engine/sales.js)
            signTitle: "Technische Freigabe",
            signText: "Markus hat gestern Abend etwas verkauft. Damit es als machbar gilt, braucht er ein Wort von der IT.",
            signNone: "Keine Rückmeldung gilt als Begeisterung.",
            promiseLabel: "Vertraglich zugesichert:",
            noteLabel: "Markus schreibt:",
            replyLabel: "Markus antwortet:",
            standLabel: "Stand:",
            saidLabel: "Technische Freigabe:",
            pilot: "Pilotphase",
            clear: { yes: "Machen wir", ask: "Rückfrage stellen", no: "Geht nicht" },
            said: { yes: "zugesagt", ask: "nachgefragt", no: "abgelehnt" },
            saidLong: {
                yes: "erteilt von Müller, IT",
                ask: "Rückfrage von Müller, IT",
                no: "abgelehnt von Müller, IT. Der Vertrieb wertet das als Anregung.",
                none: "keine Rückmeldung, gilt als Begeisterung"
            },
            deals: [
                {
                    pic: "handshake",
                    customer: "MegaCorp Industries",
                    badge: "Vertrag unterzeichnet",
                    tone: "signed",
                    product: "Prädiktive Blockchain-Infrastruktur",
                    rows: [
                        { label: "Vertraglich zugesichert:", text: "Das System erkennt Serverausfälle 24 Stunden bevor sie passieren und repariert die Hardware durch maschinelles Lernen selbstständig." },
                        { label: "Rollout:", text: "Ende des Monats. Der Kunde erwartet den Login-Link am Freitag." }
                    ]
                },
                {
                    pic: "parcel",
                    customer: "Global Logistics",
                    badge: "Live",
                    tone: "good",
                    product: "Pre-Crime Delivery AI",
                    rows: [
                        { label: "Vertraglich zugesichert:", text: "Die Software weiß, was der Endkunde bestellt, bevor er überhaupt daran denkt, und leitet den Versandprozess proaktiv ein." },
                        { label: "Markus' Erfolgsnotiz:", text: "\"Hab dem Kunden gesagt, unser Algorithmus liest Gehirnströme. Wir schicken einfach zufällig Pakete an irgendwelche Adressen und nennen es 'Proaktive Synergie'. Der Vorstand hat es geliebt!\"" }
                    ]
                },
                {
                    pic: "safe",
                    customer: "Local Bank Ltd.",
                    badge: "SLA Aktiv",
                    tone: "signed",
                    product: "100% Unhackbarer Offline-Cloud-Speicher",
                    rows: [
                        { label: "Vertraglich zugesichert:", text: "Die Daten des Kunden sind weltweit per App in Echtzeit abrufbar, liegen aber physisch getrennt vom Internet in einem Vakuum." },
                        { label: "Kundennotiz:", text: "Der CIO der Bank war begeistert von Markus' Konzept des 'Wireless-Kabels'." }
                    ]
                },
                {
                    pic: "printer",
                    customer: "Bundesamt für Digitalisierung",
                    badge: "Pilotprojekt",
                    tone: "pilot",
                    product: "Fax-to-Blockchain Bridge",
                    rows: [
                        { label: "Vertraglich zugesichert:", text: "Herkömmliche Faxgeräte der Behörde werden durch ein Firmware-Update nativ mit der Krypto-Cloud verbunden. Stempel werden als NFTs gespeichert." },
                        { label: "Markus' Erfolgsnotiz:", text: "\"Das war der leichteste Pitch des Jahres. Die Behörde wollte unbedingt 'was mit Krypto' machen. Wir drucken einfach QR-Codes aus.\"" }
                    ]
                },
                {
                    pic: "floppy",
                    customer: "Startup XYZ",
                    badge: "Proof of Concept",
                    tone: "dead",
                    product: "Agile Legacy-Integration",
                    dim: true,
                    rows: [
                        { label: "Vertraglich zugesichert:", text: "Unsere Cloud-Software ist nativ abwärtskompatibel zu MS-DOS 6.22." },
                        { label: "Status:", text: "Warten auf Freigabe. Der Kunde sucht derzeit noch nach einem 5,25-Zoll-Diskettenlaufwerk für die Installation." }
                    ]
                }
            ]
        },
        good: {
            pic: "fire",
            customer: "Nordwind Handel KG",
            badge: "In letzter Minute gesichert",
            tone: "good",
            product: "Ausfallsichere Echtzeit-Synchronisation",
            rows: [
                { label: "Vertraglich zugesichert:", text: "Der Kunde erhält eine dauerhaft verfügbare Anbindung ohne Wartungsfenster." },
                { label: "Markus' Erfolgsnotiz:", text: "'Der Kunde stand kurz vorm Absprung, ich hab das Ding im Alleingang aus dem Feuer geholt. Manchmal braucht es einfach jemanden, der Verantwortung übernimmt.'" }
            ]
        },
        bad: {
            pic: "extinguisher",
            customer: "Bremer Zulieferer GmbH",
            badge: "Geplatzt",
            tone: "bad",
            product: "Prozessoptimierung 360°",
            rows: [
                { label: "Ursachenanalyse (Vertrieb):", text: "Der Termin konnte nicht durchgeführt werden. Die zuständige interne Stelle war im entscheidenden Zeitfenster nicht erreichbar." },
                { label: "Maßnahme:", text: "Der Vorgang wurde zur Bewertung an die Geschäftsleitung weitergeleitet. Eine Stellungnahme der betroffenen Abteilung liegt nicht vor und wurde auch nicht angefordert." }
            ]
        },
        phoenix: {
            pic: "question",
            customer: "Projekt Phoenix",
            badge: "Storniert",
            tone: "dead",
            product: "nicht ermittelbar",
            rows: [
                { label: "Vertraglich zugesichert:", text: "Im System sind keine Leistungen hinterlegt. Ein Kunde ist nicht hinterlegt. Ein Budget ist hinterlegt." },
                { label: "Status:", text: "Der Serientermin in Raum 'Kreativ 2' wurde heute aufgelöst. Der Vorgang bleibt offen, bis sich jemand zuständig meldet. Er ist seit vier Monaten offen." }
            ]
        }
    },

    /* ================================================================
       KANTINE
       The plan hangs on the wall for the whole week, so it does not
       change with the clock - only the issue line above it does.
       ================================================================ */
    hygiene: [
        "Die Mikrowelle im Ostflügel bleibt bis auf Weiteres gesperrt. Jemand hat versucht, tiefgefrorenen Fisch auf Stufe 'Auftauen' für 45 Minuten zu garen. Der Geruch hat sich in der Wandfarbe festgesetzt.",
        "Der Kühlschrank in der Kantine wurde abgetaut. Ein Teil des Inhalts war älter als der Kühlschrank. Der Rest wurde nicht identifiziert.",
        "Wer Fisch in der Mikrowelle erwärmt, ist im Haus bekannt. Nicht namentlich. Aber bekannt.",
        "Die Kanne auf der Heizplatte ist kein Vorrat. Sie ist ein Zustand. Wer sie leert, setzt bitte eine neue auf.",
        "Der Wasserspender im Foyer wurde abgeklemmt. Jemand hat versucht, ihn direkt an die Kaffeemaschine anzuschließen. Die Idee war nicht dumm. Die Ausführung schon.",
        "Essensreste gehören nicht in den Papierkorb unter dem Schreibtisch. Auch nicht in den Papierkorb eines Kollegen. Auch nicht in den Serverraum.",
        "Die Spülmaschine ist keine Ablage. Ihr Programm läuft 84 Minuten und nicht 'gleich'.",
        "Der Toaster im 2. OG wurde aus dem Verkehr gezogen. Die Begründung liegt der Geschäftsführung vor. Sie ist zwei Seiten lang."
    ],

    service: {
        before: { label: "Ausgabe ab 11:45 Uhr", note: "Die Schlange beginnt erfahrungsgemäß um 11:31 Uhr.", tone: "wait" },
        open:   { label: "Ausgabe läuft", note: "Voraussichtliche Wartezeit laut System: 8 Minuten.", tone: "open" },
        after:  { label: "Ausgabe beendet", note: "Reste stehen im Kühlschrank der Teeküche. Unbeschriftet. Verzehr auf eigene Gefahr.", tone: "closed" },
        done:   "Heute bereits in Anspruch genommen."
    },

    /* ================================================================
       IMPRESSUM
       The clauses replace one another instead of stacking, and only the
       version number grows. Nobody was ever told what changed.
       ================================================================ */
    impressum: {
        baseVersion: 47,
        /* --------------------------------------------------------------
           The static page around the reactive clause.
           Lived in IntranetImpressum.svelte until 6.0 - which meant half
           the page was data and half was markup, and translating it meant
           working in two files with two mechanisms. `tone` maps to whole
           class names in the component, as everywhere else in here.
           -------------------------------------------------------------- */
        page: {
            kind: "sections",
            title: "Impressum & AGB",
            subtitle: "Die Rechtsabteilung rät vom Lesen dieser Seite ab.",
            sections: [
                {
                    title: "§1 Anbieterkennzeichnung",
                    tone: "slate",
                    block: [
                        "GlobalCorp International Synergy GmbH & Co. KGaA",
                        "(Operatives Geschäft: Gebäude 3, Kellergeschoss)",
                        "Steueroase 42",
                        "Cayman Islands",
                        "",
                        "Vertreten durch: Dr. Wichtig (CEO & Chief Visionary Dictator)",
                        "Kontakt: Wenn es wichtig ist, rufen wir Sie an. Nicht umgekehrt."
                    ]
                },
                {
                    title: "§2 Haftungsausschluss (Körper & Geist)",
                    tone: "red",
                    items: [
                        "GlobalCorp haftet unter keinen Umständen für den Verlust der geistigen Gesundheit, der durch die Benutzung unseres Intranets, das Lesen von E-Mails des Vertriebs oder den Genuss des Kantinenessens entsteht.",
                        "Spontane Selbstentzündung von Hardware, die nach 1998 hergestellt wurde, gilt als 'Höhere Gewalt' und ist vom Mitarbeiter privat zu erstatten.",
                        "Das Einatmen von Tonerstaub gilt als geldwerter Vorteil ('Kostenloses Büro-Make-up') und muss bei der Steuererklärung angegeben werden.",
                        "Sollte ein Mitarbeiter durch eine Überdosis des Firmenkaffees die Fähigkeit erlangen, Farben zu hören oder durch die Zeit zu reisen, fallen die dabei gewonnenen Erkenntnisse an das Unternehmen."
                    ]
                },
                {
                    title: "§3 Datenschutz & Überwachung",
                    tone: "blue",
                    paragraphs: [
                        "Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Deshalb bewahren wir sie sicher auf unseren internen Servern auf. Für zusätzliche Redundanz werden diese Daten extern gesichert – hierfür hat uns ein freundlicher Werbepartner großzügigerweise Serverkapazitäten zur Verfügung gestellt."
                    ],
                    lead: "Durch das Betreten des Firmengebäudes stimmen Sie automatisch zu, dass:",
                    items: [
                        "Ihre Tastaturanschläge analysiert werden, um Ihre Motivation zu berechnen (weniger als 8 Tastenanschläge pro Sekunde gelten als Arbeitsverweigerung).",
                        "Ihr Stuhlkissen biometrische Daten erfasst, um Toilettengänge vorherzusagen und von der Pause abzuziehen.",
                        "Ihre DNA Eigentum der GlobalCorp wird, sobald Sie einen Briefumschlag der Firmenpost anlecken."
                    ]
                },
                {
                    title: "§4 IT-Ressourcen & Verschleißgebühr",
                    tone: "amber",
                    paragraphs: [
                        "Die am Arbeitsplatz bereitgestellte Hardware ist exklusives Firmeneigentum. Mausklicks und Tastaturanschläge betrachten wir als endliche Ressourcen. Exzessives Scrollen, unnötiges Doppelklicken oder das rein private Aktualisieren von Webseiten führt zu vorzeitigem Hardware-Verschleiß. Ab dem 10.000. Mausklick pro Kalendermonat behält sich GlobalCorp vor, eine Abnutzungsgebühr von 0,02 € pro Klick direkt vom Nettogehalt einzubehalten."
                    ]
                }
            ],
            closing: {
                label: "§5 Salvatorische Klausel:",
                text: "Sollten einzelne Bestimmungen dieser AGB unwirksam oder undurchführbar sein, wird die Geschäftsführung Sie solange anschreien, bis Sie zustimmen, dass sie doch wirksam sind. Gerichtsstand ist das Büro von Dr. Wichtig."
            },
            // {version} and {note} are filled in by the component. Same
            // placeholder convention as the diary, and for the same reason:
            // the English sentence needs a different word order.
            versionLine: "Fassung {version}. Zuletzt geändert heute. {note}"
        },

        versionNote: "Eine gesonderte Benachrichtigung der Mitarbeitenden ist nicht vorgesehen.",
        clauses: [
            {
                minRage: 10,
                title: "§2c Mobile Mitarbeitende",
                text: "Mitarbeitende, die das Betriebsgelände mehr als zehnmal ohne Abmeldung verlassen haben, gelten arbeitsrechtlich als 'mobil'. Für mobile Mitarbeitende entfällt der Anspruch auf einen festen Arbeitsplatz. Der Stuhl wird im laufenden Quartal eingezogen."
            },
            {
                minRage: 3,
                title: "§2b Spontane Standortwechsel",
                text: "Das unangekündigte Verlassen des Arbeitsplatzes gilt als unbezahlte Pause und wird bei der Berechnung des Weihnachtsgeldes als Urlaubstag geführt. Ein Widerspruch ist möglich und wird archiviert."
            }
        ]
    },

    /* ================================================================
       HUMAN CAPITAL
       GlobalCorp hands out one initial password for every account and has
       never changed it - which is what makes a second file reachable at
       all. The credentials come over the news ticker; the account name
       is in the support line at the bottom of Schnösel's file.
       ================================================================ */
    hr: {
        // The jobs in the house (8.3), one a day beside the login, in the
        // career's own order: twenty are four weeks. `r` is what comes back when
        // he puts himself down for it. A new one goes on the end.
        jobs: [
            { id: "silence", title: "Leitung Raum der Stille", dept: "Feel-Good", text: "Sie sorgen dafür, dass im Raum der Stille nichts passiert. Erfahrung mit nichts ist von Vorteil.", r: "Ihre Bewerbung wurde mit Schweigen aufgenommen. Wir halten das für ein gutes Zeichen." },
            { id: "nodder", title: "Nicker in Vollzeit", dept: "Geschäftsleitung", text: "Teilnahme an bis zu elf Terminen am Tag. Sie nicken, wenn der Chef Luft holt. Eigene Meinungen bitte bis zum Eintritt aufbrauchen.", r: "Dr. Wichtig hat Ihre Bewerbung gesehen und genickt. Jetzt prüfen wir, ob die Stelle schon besetzt ist." },
            { id: "cable", title: "Kabelbeauftragter, 3. OG", dept: "Facility Management", text: "Unter den Tischen liegt etwas. Sie finden heraus, was es ist und wohin es führt.", r: "Abgelehnt. Sie sind dafür schon zuständig. Das wussten wir auch nicht." },
            { id: "plant", title: "Urlaubsvertretung für eine Zimmerpflanze", dept: "Empfang", text: "Zwei Wochen am Fenster stehen und gesund aussehen. Gießen übernimmt das Haus.", r: "Vielen Dank. Wir haben uns für jemanden mit mehr Blättern entschieden." },
            { id: "button", title: "Knopfdrücker (befristet)", dept: "IT", text: "Der Knopf ist rot. Die Stelle ist befristet, bis ihn jemand drückt.", r: "Die Stelle hat sich erledigt. Kevin war kurz im Raum." },
            { id: "minutes", title: "Protokoll für Besprechungen ohne Ergebnis", dept: "Projektbüro", text: "Sie schreiben mit, was niemand gesagt hat. Bitte legen Sie drei leere Seiten als Arbeitsprobe bei.", r: "Ihre Arbeitsproben haben uns überzeugt. Leider hat sie jemand als Druckerpapier verwendet." },
            { id: "sorry", title: "Fachkraft für Entschuldigungen", dept: "Kundenbetreuung", text: "Frau Plomp braucht Verstärkung am Telefon. Es tut uns leid, dass wir diese Stelle ausschreiben müssen.", r: "Es tut uns aufrichtig leid. Sehen Sie? So geht das. Damit hätten Sie anfangen müssen." },
            { id: "shadow", title: "Schatten für die Geschäftsleitung", dept: "Geschäftsleitung", text: "Dr. Wichtig wünscht, dass man ihm folgt. Zwei Schritte Abstand, bei tief stehender Sonne sechs.", r: "Sie sind in der engeren Wahl. Bitte stellen Sie sich um zwölf Uhr mittags vor, da ist das Gespräch am kürzesten." },
            { id: "fridge", title: "Kühlschrankwache", dept: "Buchhaltung", text: "Dienst in der Mittagszeit, Taschenlampe wird gestellt. Hunger ist ein Ausschlussgrund.", r: "Frau Elster hat Ihren Namen mit einer Liste abgeglichen. Es war nicht die Liste der Bewerber." },
            { id: "interpreter", title: "Dolmetscher Vertrieb – Technik", dept: "Vertrieb", text: "Sprachen: Markus fließend, Realität in Wort und Schrift. Sie übersetzen 'läuft schon fast' in beide Richtungen.", r: "Markus hat Ihre Bewerbung gelesen und dem Kunden bereits zugesagt, dass es Sie gibt." },
            { id: "lift", title: "Stimme für den Aufzug", dept: "Facility Management", text: "Sie sagen die Stockwerke an. Gesucht wird jemand, der auch dazwischen beruhigend klingt.", r: "Das Vorstellungsgespräch findet im Aufzug statt. Bringen Sie etwas zu trinken mit." },
            { id: "applause", title: "Applaus auf Abruf", dept: "Marketing", text: "Sie fangen an zu klatschen. Es muss genau der richtige Moment sein, sonst klatscht Dr. Wichtig selbst.", r: "Chantal hat Ihre Bewerbung beklatscht. Leider zu früh." },
            { id: "forecast", title: "Zukunftsforscher, rückwirkend", dept: "Strategie", text: "Sie sagen voraus, was im letzten Quartal hätte passieren sollen. Die Ergebnisse brauchen wir bis gestern.", r: "Wir haben Ihnen bereits im vergangenen Monat abgesagt. Bitte sehen Sie dort noch einmal nach." },
            { id: "stamps", title: "Stempelwart", dept: "Buchhaltung", text: "Sie betreuen 34 Stempel, zwei davon klemmen. Der Zugang zum Stempelkissen ist Vertrauenssache.", r: "EINGEGANGEN. DRINGEND. KOPIE. BEZAHLT. Der neue Kollege übt noch." },
            { id: "watchman", title: "Nachtwächter (tagsüber)", dept: "Facility Management", text: "Nachts passiert bei uns nichts. Wir suchen jemanden, der das auch am Tag hinbekommt.", r: "Egon sagt, er kennt Sie. Dabei hat er sehr lange nichts gesagt. Wir werten das noch aus." },
            { id: "printer", title: "Bezugsperson für einen Drucker", dept: "Zentraler Einkauf", text: "Der Drucker im dritten Stock fremdelt. Sie sprechen ruhig und bleiben auch, wenn er blinkt.", r: "Der Drucker hat Ihre Bewerbung eingezogen. Wir bekommen sie nicht heraus." },
            { id: "spare", title: "Ersatz für alle Fälle", dept: "Human Capital", text: "Sie sitzen auf einem Stuhl im Flur. Fällt jemand aus, setzen Sie sich um. Stuhl bitte mitbringen.", r: "Ihr Stuhl gefällt uns sehr. Dürfen wir ihn behalten?" },
            { id: "gossip", title: "Redaktion Flurfunk, Frühschicht", dept: "Empfang", text: "Sie wissen vorher, was passiert, und tun nachher überrascht. Einarbeitung durch Gabi.", r: "Gabi wusste schon, dass Sie sich bewerben. Sie weiß auch, wie es ausgeht, und hat Ihnen einen Keks hingelegt." },
            { id: "taster", title: "Vorkoster", dept: "Kantine", text: "Sie essen zuerst. Die anderen sehen zehn Minuten lang zu. Ein Abschluss ist nicht erforderlich, eine Versicherung schon.", r: "Sie sind eingestellt! Moment. Der Vorgänger hat sich gemeldet. Er kann wieder stehen." },
            { id: "successor", title: "Systemadministration (Nachfolge)", dept: "IT", text: "Zum nächstmöglichen Zeitpunkt. Die Stelle ist noch besetzt, der Inhaber weiß nichts davon. Wir bitten um Diskretion.", r: "Vielen Dank, Herr Müller, für Ihre Bewerbung auf Ihre Stelle. Ihre Unterlagen sind gut. Uns fehlt noch jemand, der etwas Nettes über Sie sagt." }
        ],
        /* --------------------------------------------------------------
           The login card and Schnösel's file, from IntranetHR.svelte.

           Schnösel's record is fixed, Müller's is assembled from the
           archive - but both use the SAME shape for documents and notes,
           so the view renders them through one block instead of two
           near-copies. That was already true of the reactive half; the
           fixed half just never got to share it.
           -------------------------------------------------------------- */
        page: {
            kind: "records",
            // Which user name opens which record. Lived in the component
            // until 6.0, which was wrong in a way nothing would have
            // reported: the second name is not given out anywhere, it is
            // READ OFF the support line under Schnösel's record. Rename the
            // player and leave this behind, and the second file becomes
            // unreachable - with no error, on a page most players never
            // get into twice.
            accounts: [
                { user: "j_schnoesel", record: "schnoesel" },
                { user: "mueller", record: "mueller" },
                { user: "s_stein", record: "stefan" },
                { user: "gf_wichtig", record: "wichtig" }
            ],
            login: {
                title: "Restricted Access",
                subtitle: "Bitte authentifizieren Sie sich, um auf Personalakten zuzugreifen.",
                userLabel: "Benutzerkennung",
                passLabel: "Passwort",
                denied: "Zugriff verweigert.",
                submit: "LOGIN"
            },
            fileTitle: "Mitarbeiterakte",
            logout: "Abmelden",
            sectionMaster: "Stammdaten",
            sectionDocuments: "Persönliche Dokumente",
            sectionBehaviour: "Verhaltensanalyse & Arbeitsweise",

            // The signed forms of the development talks (talk.js), put together
            // while the file is drawn, and what else the file remembers (8.3).
            forms: { name: "Entwicklungsgespraech_{n}.pdf", intro: "Geführt an Arbeitstag {day}. Von beiden unterschrieben, von keinem gelesen.", title: "Neuer Titel:", pay: "Vergütung:", goal: "Vereinbart:" },
            titlesLabel: "Bisherige Titel",
            jobTitle: "Interne Stellenbörse",
            jobApply: "Bewerben",
            jobLog: "Interne Bewerbungen",
            dealLog: "Technische Freigaben",
            // Two more behind the same password (8.3). Stefan's user name is in
            // Chantal's post about him, Dr. Wichtig's in Stefan's file and in
            // the interview of the school paper.
            stefan: {
                recordId: "#0001-S",
                pic: "stone",
                name: "Stefan",
                role: "Maskottchen, Flur 1. OG",
                status: "Status: unbefristet (Probezeit bestanden)",
                master: [
                    { label: "Vereinbartes Gehalt", value: "0,00 € Brutto / Monat", tone: "amber", note: "(Nach der Probezeit verdoppelt.)" },
                    { label: "Wohnort", lines: ["Flur 1. OG, links", "zwischen Kopierer und Notausgang"] },
                    { label: "Arbeitszeit", value: "168 Stunden / Woche", tone: "red", note: "(Eine Beschwerde liegt nicht vor.)" },
                    { label: "Urlaubsanspruch", value: "30 Tage / Jahr", note: "(Bisher nicht beantragt.)" },
                    { label: "Vorgesetzter", value: "gf_wichtig", note: "(Hier müsste ein Name stehen. Das System kennt nur Benutzernamen. Ticket offen.)" }
                ],
                documents: [
                    {
                        id: "zwischenzeugnis", pic: "sheet", name: "Zwischenzeugnis_Stefan.pdf",
                        paragraphs: [
                            "Stefan ist seit neun Wochen in unserem Hause tätig. Er war jederzeit pünktlich an seinem Platz.",
                            "Auch in schwierigen Gesprächen ist er seinem Gegenüber nie ins Wort gefallen. Auf Veränderungen reagierte er gelassen. Seine Belastbarkeit wurde mehrfach geprüft, zuletzt mit einem Aktenschrank.",
                            "Wir würden ihn jederzeit wieder einstellen, allerdings einen halben Meter weiter links."
                        ]
                    },
                    {
                        id: "gefaehrdung", pic: "folder", name: "Gefaehrdungsbeurteilung_Flur.pdf",
                        intro: "Anlass: vier Stürze in einer Woche",
                        lead: "Folgende Maßnahmen wurden geprüft:",
                        items: [
                            "<strong>Versetzung:</strong> Stefan wurde dazu angehört und hat geschwiegen. Der Betriebsrat wertet das als Widerspruch.",
                            "<strong>Warnweste:</strong> Wird getragen. Zwei Kollegen haben sie aufgehoben, weil sie dachten, sie sei jemandem heruntergefallen. Ein Rücken wurde krankgeschrieben.",
                            "<strong>Unterweisung 'Heben der Füße':</strong> 34 Teilnehmer, zwei Verletzte.",
                            "<strong>Beleuchtung:</strong> Stefan hat jetzt eine Lampe. Seitdem stolpert man über das Kabel."
                        ]
                    }
                ],
                notes: [
                    { tone: "good", title: "Vertrauensperson", text: "Elf Kollegen haben sich ihm in der ersten Woche anvertraut. Nichts davon ist nach außen gedrungen. Die Personalabteilung hat mehrmals nachgefragt." },
                    { tone: "bad", title: "Mangelnde Veränderungsbereitschaft", text: "War zu drei Workshops angemeldet und ist zu keinem erschienen." },
                    { tone: "neutral", title: "Mitarbeiterbefragung", text: "Bogen leer zurück. Ausgewertet als 'voll und ganz zufrieden'." },
                    { tone: "good", title: "Krankentage: 0", text: "Bester Wert im Haus. Dr. Wichtig hat ihn auf der Betriebsversammlung als Vorbild genannt und dabei auf Herrn Petzold gezeigt." }
                ]
            },
            wichtig: {
                recordId: "#0000-A",
                pic: "throne",
                name: "Dr. Wichtig",
                role: "Geschäftsleitung",
                status: "Status: Probezeit (zum 31. Mal verlängert)",
                master: [
                    { label: "Vereinbartes Gehalt", value: "##########", tone: "amber", note: "(Die Spalte ist zu schmal. Ein breiterer Bildschirm ist bestellt.)" },
                    { label: "Vorname", value: "Dr.", note: "(Laut Geburtsurkunde. Schon der Vater hieß so.)" },
                    { label: "Wohnort", lines: ["keine Angabe", "Post bitte an die Mutter"] },
                    { label: "Arbeitszeit", value: "nach Gefühl", tone: "red" },
                    { label: "Urlaubsanspruch", value: "unbegrenzt", note: "(Davon genommen: ja.)" }
                ],
                documents: [
                    {
                        id: "bewerbung", pic: "sheet", name: "Bewerbung_Geschaeftsleitung.pdf",
                        intro: "Eingegangen per Post, mit einer Tafel Schokolade.",
                        paragraphs: [
                            "'Sehr geehrte Damen und Herren,",
                            "mein Sohn ist ein lieber Junge und hat schon im Kindergarten gern anderen gesagt, was sie bauen sollen. Selbst gebaut hat er weniger. Er isst alles außer Rosenkohl. Bitte achten Sie darauf, dass er eine Jacke anzieht, wenn er aufs Dach geht.",
                            "Zeugnisse lege ich keine bei. Er sagt, die sind noch unterwegs.",
                            "Mit freundlichen Grüßen, die Mutter'",
                            "<em>Vermerk der Personalabteilung: Einzige Bewerbung. Einladen.</em>"
                        ]
                    },
                    {
                        id: "stellenbeschreibung", pic: "folder", name: "Stellenbeschreibung_Geschaeftsleitung.pdf",
                        intro: "Vertraulich: Kernaufgabenbeschrieb (Level 99)",
                        lead: "Die Aufgaben der Geschäftsleitung umfassen:",
                        items: [
                            "<strong>Vision:</strong> Täglich eine. Wiederholungen sind erlaubt, solange die Geste eine andere ist.",
                            "<strong>Präsenz:</strong> Wird gesehen, ohne ansprechbar zu sein. Bewährt haben sich Glastüren.",
                            "<strong>Entscheidungen:</strong> Trifft er, sobald sie sich erledigt haben.",
                            "<strong>Technik:</strong> Klappt das Gerät auf. Alles Weitere siehe Stellenbeschreibung Systemadministration."
                        ]
                    }
                ],
                notes: [
                    { tone: "bad", title: "Beschwerden: 112", text: "Alle ordnungsgemäß an den Vorgesetzten weitergeleitet. Der Vorgesetzte ist er. Er fand sie unsachlich." },
                    { tone: "neutral", title: "Kennwort zurückgesetzt: 11 Mal in diesem Quartal", text: "Jedes Mal auf dasselbe." },
                    { tone: "good", title: "Selbsteinschätzung", text: "Hat in allen vierzig Feldern 'übertrifft die Erwartungen' angekreuzt, auch bei 'Geburtsdatum'." },
                    { tone: "neutral", title: "Letzte Suchanfragen im Personalsystem", text: "'Müller'. 'Müller IT'. 'Müller, gehört der zu uns'." }
                ]
            },
            schnoesel: {
                recordId: "#8472-B",
                pic: "tears",
                name: "J.-A. Schnösel",
                role: "Junior Agile Synergy Facilitator",
                status: "Status: Probezeit (Monat 1/14)",
                master: [
                    { label: "Vereinbartes Gehalt", value: "2.411,00 € Brutto / Monat", tone: "amber",
                      note: "(40-Stunden-Woche. Zzgl. bis zu 80 unvergütete Pflicht-Überstunden pro Monat)" },
                    { label: "Wohnort", lines: ["Hinterwald-Süd 4", "17398 Nirgendwo"] },
                    { label: "Pendelzeit", value: "3h 15min (einfache Strecke)", tone: "red" },
                    { label: "Urlaubsanspruch", value: "14 Tage / Jahr" }
                ],
                documents: [
                    {
                        id: "motivation",
                        pic: "sheet",
                        name: "Motivationsschreiben.pdf",
                        paragraphs: [
                            "\"Sehr geehrtes Human Capital Komitee der GlobalCorp,",
                            "mit brennender Leidenschaft für cross-funktionale Synergien und einem unerschütterlichen Glauben an die transformative Kraft agiler Workflows bewerbe ich mich hiermit um die Position in Ihrem Hause.",
                            "Mein Ziel ist es, in Ihrem Unternehmen echte Disruption voranzutreiben. Ich möchte veraltete Paradigmen shiften, isolierte Datensilos aufbrechen und durch proaktives Mindset-Engineering nachhaltige, skalierbare Wertschöpfungsketten implementieren. In meiner vorherigen Tätigkeit (als Assistant Shift Manager bei einer großen Fast-Food-Kette) konnte ich bereits beweisen, dass ich komplexe Supply-Chain-Probleme unter Hochdruck gamifizieren kann.",
                            "Ein Privatleben betrachte ich als unmonetarisiertes Zeitfenster. Ich bin jederzeit bereit, mein gesamtes geistiges und physisches Kapital zu 100% für die globale Mission von GlobalCorp zu investieren.\""
                        ]
                    },
                    {
                        id: "arbeitsanweisung",
                        pic: "folder",
                        name: "Offizielle_Arbeitsanweisung_v4.pdf",
                        intro: "Vertraulich: Kernaufgabenbeschrieb (Level 1)",
                        lead: "Die Aufgaben des 'Junior Agile Synergy Facilitator' umfassen bis auf Widerruf folgende manuelle Prozesse:",
                        items: [
                            "<strong>Kaffeefilter-Optimierung:</strong> Um das Nachhaltigkeits-Budget zu schonen, sind benutzte Kaffeefilter der Abteilung Sales auf der Heizung im 2. Stock zu trocknen, auszuklopfen und für den Wiedergebrauch bereitzulegen.",
                            "<strong>Physisches Pingen:</strong> Fällt der Teams-Status eines Mitarbeiters im Großraumbüro länger als 45 Sekunden auf \"Abwesend\", ist dieser umgehend aufzusuchen und mit einem normierten Holzstock (Länge: 1,20m) an der Schulter anzutippen, um die Agilität zu reaktivieren.",
                            "<strong>Pflanzen-Synergie:</strong> Die Plastikpflanzen im Eingangsbereich sind zweimal wöchentlich mit Leitungswasser zu gießen. Dies dient der Aufrechterhaltung der Illusion eines organisch wachsenden Unternehmens für eintreffende Investoren.",
                            "<strong>Akustische Archivierung:</strong> Da das Diktiergerät der Abteilungsleitung defekt ist, muss der Mitarbeiter bei strategischen Meetings anwesend sein und sämtliche gesprochenen Vokale in Echtzeit mitzählen. Die Summe ist freitags als Excel-Tabelle einzureichen."
                        ]
                    }
                ],
                notes: [
                    { tone: "bad", title: "Visueller Produktivitätsverlust",
                      text: "Mitarbeiter blinzelt im Durchschnitt 18 Mal pro Minute. Das summiert sich auf 2,4 verlorene Arbeitsstunden im Jahr. Eine offizielle Abmahnung ist in Vorbereitung." },
                    { tone: "neutral", title: "Mangelnde Resilienz (Vorfall 01-A)",
                      text: "Wurde am ersten Tag weinend unter dem Schreibtisch gefunden, nachdem ihm aufgetragen wurde, das Internet für das Wochenend-Archiv auszudrucken." },
                    { tone: "bad", title: "Toiletten-Inkonsistenz",
                      text: "Die durchschnittliche Verweildauer in der Sanitäranlage beträgt 4 Minuten und 12 Sekunden. Die GlobalCorp-Norm liegt bei 2 Minuten und 30 Sekunden. Der Zugangscode wird ab morgen nur noch auf Antrag herausgegeben." },
                    { tone: "good", title: "Loyalitäts-Metrik (Positiv)",
                      text: "Hat seinen privaten Streaming-Account erfolgreich gekündigt, um sich abends fokussierter auf unbezahlte Überstunden vorbereiten zu können. Dies wurde mit einem virtuellen High-Five im Intranet belohnt." }
                ]
            },

            mueller: {
                recordId: "#0404-A",
                pic: "skull",
                name: "Müller",
                role: "Systemadministration",
                // {month} is filled in by the component - the English
                // sentence needs a different word order.
                statusTemplate: "Status: Probezeit (Monat {month}/14)",
                salaryLabel: "Vereinbartes Gehalt",
                standbyLabel: "Rufbereitschaft",
                standbyValue: "Nicht vereinbart. Faktisch durchgehend.",
                holidayLabel: "Urlaubsanspruch",
                holidayValue: "14 Tage / Jahr",
                holidayNote: "(Davon 14 Tage an den Betriebsurlaub gebunden.)",
                loyaltyLabel: "Loyalitätsindex"
            }
        },
        /* --------------------------------------------------------------
           The notes the company keeps on Müller. Assembled in
           engine_ui.buildIntranet() until 6.0, which put five paragraphs
           of HR prose in an engine file - the condition belongs there,
           the wording does not. {count} is filled in by the engine.
           -------------------------------------------------------------- */
        careerNotes: {
            warningsChef: {
                tone: "bad",
                title: "Abmahnungen: {count}",
                text: "Sämtlich mündlich ausgesprochen und nachträglich schriftlich vermerkt. Ein Widerspruch ist nicht eingegangen, da über die Vermerke nicht informiert wurde."
            },
            rage: {
                tone: "bad",
                title: "Unentschuldigtes Verlassen des Arbeitsplatzes: {count}",
                text: "Der Mitarbeiter hat das Gebäude vor Dienstschluss verlassen, ohne sich abzumelden. In allen Fällen war er am Folgetag pünktlich wieder anwesend, was die Personalabteilung als Reue wertet."
            },
            ventSaves: {
                tone: "neutral",
                title: "Programm \"Achtsamkeit im Kabelkanal\": {count} Teilnahmen",
                text: "Der Mitarbeiter hat wiederholt von der betrieblichen Möglichkeit Gebrauch gemacht, sich vor einer Eskalation kurz zurückzuziehen. Die Maßnahme gilt damit als wirksam und wird nicht ausgebaut."
            },
            streakBest: {
                tone: "good",
                title: "Längste Phase ohne Zwischenfall: {count} Arbeitstage",
                text: "Ein auffällig ruhiger Zeitraum. Die Personalabteilung prüft, ob in dieser Phase eine Unterauslastung vorlag."
            },
            survived: {
                tone: "good",
                title: "Regulär beendete Arbeitstage: {count}",
                text: "Der Mitarbeiter hat das Gebäude an diesen Tagen zur vorgesehenen Zeit verlassen. Eine gesonderte Würdigung ist nicht vorgesehen, da dies dem Vertrag entspricht."
            }
        },
        policy: "Passwortrichtlinie: Aus Gründen der Systemstabilität vergibt die IT für sämtliche Konten dasselbe Initialpasswort. Eine Änderung ist technisch möglich, aber nicht vorgesehen (Ticket #4711, offen seit 2019).",
        support: "Bei technischen Problemen wenden Sie sich an: mueller@globalcorp.internal",

        salary: "3.150,00 € Brutto / Monat",
        salaryNote: "(Zuletzt angepasst 2019. Die nächste Anpassung ist an das Erreichen der Unternehmensziele gekoppelt.)",

        // Loyalty index, derived from the average reputation across the team.
        loyalty: [
            {
                min: 20,
                label: "bindungssicher",
                text: "Der Mitarbeiter genießt abteilungsübergreifend hohes Ansehen. Ein Wechsel ist unwahrscheinlich, da er sich für die hiesigen Abläufe verantwortlich fühlt. Eine Gehaltsanpassung ist aus diesem Grund nicht erforderlich."
            },
            {
                min: -19,
                label: "unauffällig",
                text: "Der Mitarbeiter fällt weder positiv noch negativ auf. Die Personalabteilung führt dies als Idealzustand."
            },
            {
                min: -100,
                label: "Fluchtrisiko erhöht",
                text: "Im Kollegenkreis bestehen Vorbehalte. Als Gegenmaßnahme wurde ein persönliches Gespräch terminiert. Der Termin liegt im vierten Quartal, in drei Jahren."
            }
        ],

        // Behaviour notes. Only what actually happened shows up.
        traitsNone: {
            tone: "good",
            title: "Keine Auffälligkeiten",
            text: "In der Akte ist bislang nichts vermerkt. Die Personalabteilung wertet eine leere Akte als Hinweis darauf, dass der Mitarbeiter zu wenig beobachtet wurde. Eine Nachprüfung ist eingeleitet."
        },

        documents: [
            {
                id: "hr_doc_stelle",
                pic: "folder",
                name: "Stellenbeschreibung_Systemadministration.pdf",
                intro: "Vertraulich: Kernaufgabenbeschrieb (Level 3)",
                lead: "Die Aufgaben der Systemadministration umfassen bis auf Widerruf sämtliche Tätigkeiten, die im Haus anfallen und keiner anderen Stelle zugeordnet werden konnten. Insbesondere:",
                items: [
                    "<strong>Störungsbeseitigung:</strong> Alle Geräte mit Stromanschluss. Die Abgrenzung zur Haustechnik erfolgt im Einzelfall durch Zuruf.",
                    "<strong>Betreuung des Führungskreises:</strong> Erreichbarkeit während der Kernarbeitszeit sowie außerhalb, sofern das Anliegen dringend erscheint. Die Einschätzung der Dringlichkeit obliegt dem Anrufenden.",
                    "<strong>Datensicherung:</strong> Durchführung, Prüfung und Verantwortung. Ein Budget ist hierfür nicht vorgesehen, da Datenverlust bislang nicht eingetreten ist.",
                    "<strong>Wissensweitergabe:</strong> Anleitung des Auszubildenden. Anrechenbare Zeit hierfür: keine."
                ]
            },
            {
                id: "hr_doc_entwurf",
                pic: "sheet",
                name: "Kuendigungsschreiben_ENTWURF_final_v3.docx",
                intro: "Zuletzt geändert vor 14 Monaten. Nicht abgesendet.",
                paragraphs: [
                    "'Sehr geehrter Herr Dr. Wichtig,",
                    "hiermit kündige ich das bestehende Arbeitsverhältnis ordentlich und fristgerecht zum'",
                    "<em>Der Satz endet hier. Das Dokument liegt im persönlichen Ordner des Mitarbeiters und wurde seither dreimal geöffnet, aber nicht verändert. Die Systemüberwachung protokolliert jede dieser Sitzungen und wertet sie als 'Beschäftigung mit der eigenen Zukunft' positiv.</em>"
                ]
            }
        ]
    }
};
