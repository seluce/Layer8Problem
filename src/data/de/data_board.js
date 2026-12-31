/**
 * The community board (8.2): its papers.
 *
 * Which note hangs when is decided in engine/board.js by id: `HUNG` ties the
 * reactions to a scene and its answer, `OWN` names Müller's own notes, `LISTS`
 * the sheets with an empty line, `SAGAS` the quarrels that grow over a week,
 * `SLIPS` the notes with slips to tear off. Whatever is on none of these lists
 * is a general note and hangs on some days of a run.
 *
 * `kind` picks the layout in components/board/Paper.svelte:
 *   note      pin, heading, text, signature (the workhorse, and the default)
 *   quote     a letter from a customer
 *   official  letterhead, optional bullet list, footer
 *   tearoff   an ad with slips to tear off: `tabs`, `torn` is what he did,
 *             and its one reply comes when he has torn one
 *   press     a newspaper clipping with a stamped remark
 *   alert     a warning with a coloured edge
 *   list      a sheet with names and an empty line: `opts` are three ways to
 *             fill it, `line` what then stands there, `after` who minds
 *   own       a note of Müller's: `t` is what the choice is called
 *
 * `tone` is the paper (components/board/tones.js), `pic` a drawing of
 * assets/img/motifs, `scrawl` what somebody has written across it, `replies`
 * what is taped over it, each [text, signature]. How many of them are up is
 * the board's business: a colleague's note has its answers from the late
 * morning on, a quarrel one more every day.
 *
 * Nothing here is read aloud. The fields carry <strong>, <em> and <br>; they
 * are authored here and never player input.
 */
export const board = [

    // ---------- Everyday life at GlobalCorp ----------
    {
        id: "board_gala_rumour", tone: "pink",
        title: "Frage an die Runde",
        body: "War von euch eigentlich schon mal jemand auf dieser <strong>Synergy-Gala</strong>? <br>Ich arbeite hier seit vier Jahren und habe noch nie eine Einladung gesehen. Angeblich kriegt die nicht jeder. <br>Angeblich muss man sich das verdienen. Von wem denn?",
        sign: "- (kein Name)"
    },
    {
        id: "board_yoghurt", tone: "yellow", pic: "sandwich",
        title: "An den Joghurt-Dieb!!!",
        body: "Wer auch immer meinen <strong>Bi-Fi Roll</strong> aus dem Kühlschrank genommen hat: <br>Ich habe die Überwachungskameras der Kantine gehackt. Ich weiß, dass du rote Sneaker trägst. <br>Leg ihn zurück. Du hast 24h.",
        sign: "- Kevin (IT)",
        replies: [["Lieber Kevin,<br>1. Das war kein Bi-Fi, das war ein Experiment der Biologie-Abteilung (Schimmelpilz-Kultur 'Delta-9').<br>2. Wenn du das gegessen hast, solltest du dringend zum Arzt, statt Drohbriefe zu schreiben.", "LG, Dr. Brinkmann"]]
    },
    {
        id: "board_quantum", kind: "quote", tone: "yellow",
        title: "Betr: Projekt 'Quanten-Cloud'",
        body: "'Sehr geehrtes Sales-Team,<br>vielen Dank für die Implementierung der \"KI-gesteuerten Echtzeit-Datenbank\".<br><br>Wir wissen zwar nicht, warum sie aussieht wie eine Excel-Tabelle von 1998 und warum einer ihrer Mitarbeiter jeden Morgen manuell Daten eingeben muss, aber die Performance ist beeindruckend!<br>Gerne wieder!'",
        sign: "- MegaCorp Industries CEO"
    },
    {
        id: "board_sleep", kind: "official", tone: "white", pic: "sleep",
        dept: "HR Management",
        title: "Initiative: 'Work-Life-Integration'",
        body: "Um Stress zu reduzieren, führen wir das 'Schlaf-am-Platz'-Konzept ein. <br><strong>Die Regeln:</strong>",
        items: ["Maximal 3 Minuten pro Auge.", "Dabei muss die Maus bewegt werden (nutzen Sie Ihre Reflexe).", "Träumen von der Konkurrenz ist untersagt (NDA-Verstoß)."],
        foot: "'Wer schläft, sündigt nicht. Aber er arbeitet auch nicht. Also sündigen Sie lieber.' - Dr. Wichtig"
    },
    {
        id: "board_shredder", kind: "tearoff", tone: "white", pic: "shredder",
        title: "Zu verschenken", sub: "Aktenvernichter 'ShredMaster 3000'",
        body: "Er funktioniert technisch noch, aber die Messer sind stumpf. <br>Er schneidet das Papier nicht, er <strong>kaut</strong> es nur. Die Dokumente kommen warm, feucht und als Klumpen wieder raus.<br>Zudem macht er Geräusche, die klingen, als würde er leise weinen.",
        note: "Nur an Bastler oder Exorzisten abzugeben. Ich halte das emotional nicht mehr aus.",
        tabs: ["Nimm ihn!", "Gratis", "Bitte", "Hilfe", "Mutprobe"],
        torn: "Du reißt einen Streifen ab. Nicht, weil du das Gerät willst. Es sollte nur einmal jemand Interesse gezeigt haben.",
        replies: [["Ein Streifen fehlt!! Ich habe ihn Ihnen schon vor die Tür gestellt. Er freut sich. Sie hören es, wenn Sie näher kommen.", "- Buchhaltung, 1. OG"]]
    },
    {
        id: "board_paperless", kind: "press", tone: "grey",
        title: "Weser-Kurier (Archiv 1998)",
        sub: "'GlobalCorp verspricht: Das papierlose Büro kommt!'",
        body: "Der visionäre Gründer Dr. Wichtig erklärte heute, dass Drucker bald nur noch im Museum zu finden sein werden. 'Wir setzen voll auf Disketten und Gedankenübertragung', so der CEO bei der Eröffnung der neuen Zentrale im Moor.",
        stamp: "Gut gealtert. - Kevin"
    },
    {
        id: "board_biohazard", kind: "alert", tone: "red", pic: "fridge",
        title: "Sicherheitswarnung Stufe Rot",
        sub: "Betr: Biologische Gefahr in Kühlschrank 2",
        body: "Aufgrund des 'Bi-Fi-Vorfalls' ist die Teeküche im 2. Stock bis auf Weiteres eine <strong>Sperrzone</strong>. Ein Team in Schutzanzügen ist unterwegs.<br><br>Bitte atmen Sie im Flur nur flach.",
        sign: "- Facility Management (Egon)"
    },
    {
        id: "board_parking", tone: "yellow", pic: "parking",
        title: "Parkplatz 14",
        body: "An den Kollegen mit dem silbernen Kombi: Parkplatz 14 ist <strong>mein</strong> Parkplatz. Seit elf Jahren. Es gibt kein Schild, weil es keines braucht.<br>Das Haus weiß das. Sie wissen es jetzt auch.",
        sign: "- Ein Kollege aus dem 3. Stock",
        replies: [["Es gibt kein Schild, weil Parkplatz 14 ein <strong>Behindertenparkplatz</strong> ist. Seit vier Jahren. Wir haben Sie zweimal angeschrieben.", "Freundliche Grüße, Facility Management"]]
    },
    {
        id: "board_band", tone: "lilac", pic: "music",
        title: "Bandprobe: Wir suchen dich",
        body: "Die Firmenband <strong>'Die Kostenstellen'</strong> sucht einen Bassisten. Wir proben donnerstags im Lagerraum K3.<br>Erfahrung nicht nötig. Ehrlich gesagt hat niemand von uns Erfahrung. Das hört man.",
        sign: "- Ronny (Vertrieb)",
        scrawl: "Bis in den 2. OG. Gruß, 2. OG"
    },
    {
        id: "board_plant", tone: "green", pic: "plant",
        title: "Gesucht: Pflanzenpate",
        body: "Der Ficus im Flur 2. OG braucht ab Montag jemanden. Ich gehe in Rente.<br>Er heißt Hubert. Er mag kein direktes Sonnenlicht und keine Menschen, die über ihn reden, während er zuhört.",
        sign: "- Frau Kowalski (37 Jahre GlobalCorp)"
    },
    {
        id: "board_printer_poem", tone: "white",
        title: "Ode an den Drucker im 3. OG",
        body: "<em>Du stehst da, grau und ohne Ton,<br>ich schickte dir mein Dokument.<br>Das war im Mai. Jetzt ist es Herbst.<br>Ich habe aufgehört zu hoffen.</em><br><br>Wer den Drucker repariert bekommt einen Kuchen. Ich meine das ernst.",
        sign: "- Anonym (2. OG, Sie wissen schon)",
        scrawl: "Welcher Kuchen? - Egon"
    },
    {
        id: "board_lost_mug", tone: "blue", pic: "mug",
        title: "Vermisst: Tasse",
        body: "Weiße Tasse, Aufdruck <strong>World's Okayest Employee</strong>, kleiner Sprung am Henkel.<br>Zuletzt gesehen am Dienstag in der Spülmaschine. Die Spülmaschine bestreitet alles.<br>Keine Fragen, keine Anzeige. Ich will sie einfach zurück.",
        sign: "- Buchhaltung, 1. OG"
    },
    {
        id: "board_ergonomics", kind: "official", tone: "white", pic: "chair",
        dept: "Arbeitssicherheit",
        title: "Neue Sitzhaltungs-Richtlinie",
        body: "Nach der Begehung durch den externen Gutachter gelten ab sofort:",
        items: ["Der Rücken bildet mit dem Oberschenkel exakt 100 Grad.", "Beide Füße stehen flach am Boden (gilt auch bei Videokonferenzen).", "Der Bildschirm steht eine Armlänge entfernt. Ihre Armlänge, nicht die des Gutachters."],
        foot: "Verstöße werden nicht sanktioniert, aber notiert. - Arbeitssicherheit"
    },
    {
        id: "board_chair", kind: "tearoff", tone: "cream", pic: "chair",
        title: "Zu verschenken", sub: "Bürostuhl, höhenverstellbar (angeblich)",
        body: "Der Stuhl senkt sich während des Sitzens langsam ab. Nach etwa vierzig Minuten sitzt man auf Kniehöhe und schaut zum Bildschirm hoch.<br>Man gewöhnt sich daran. Man gewöhnt sich an alles.",
        note: "Abholung nur mit zweiter Person. Er ist schwerer, als er aussieht.",
        tabs: ["Ja", "Warum nicht", "Notfall", "Egal", "Nein"],
        torn: "Du reißt einen Streifen ab. Auf der Rückseite steht eine Telefonnummer mit einer Stelle zu wenig.",
        replies: [["Danke für Ihr Interesse. Er war heute schon bei zwei Kollegen zur Probe. Beide sitzen noch. Wir hören sie rufen.", "- Kundenbetreuung, 3. OG"]]
    },
    {
        id: "board_press_moor", kind: "press", tone: "grey",
        title: "Regional-Anzeiger (Archiv 2009)",
        sub: "'GlobalCorp eröffnet modernstes Rechenzentrum der Region'",
        body: "Der Serverraum sei 'auf Jahrzehnte hinaus zukunftssicher ausgelegt', betonte die Geschäftsleitung bei der Einweihung. Besonders stolz zeigte man sich über die 'großzügige Klimatisierung'.",
        stamp: "Rack 3 klingt anders. - IT"
    },
    {
        id: "board_survey", kind: "official", tone: "white", pic: "chart",
        dept: "Unternehmensentwicklung",
        title: "Ergebnis der Mitarbeiterbefragung",
        body: "Wir bedanken uns für Ihre Teilnahme. Die wichtigsten Erkenntnisse:",
        items: ["94% wünschen sich mehr Wertschätzung.", "91% wünschen sich weniger Meetings.", "Wir haben daraufhin ein Meeting zur Wertschätzung eingeführt."],
        foot: "Die Befragung wird im nächsten Quartal wiederholt. - Unternehmensentwicklung"
    },
    {
        id: "board_microwave", kind: "alert", tone: "red", pic: "microwave",
        title: "Letzte Warnung: Mikrowelle",
        sub: "Betr: Fisch",
        body: "Es gab eine Ansage. Es gab eine zweite Ansage. Es gab eine Rundmail mit Lesebestätigung.<br>Wer am Dienstag um 12:40 Uhr <strong>Lachs</strong> erhitzt hat, weiß, dass er gemeint ist.",
        sign: "- Die gesamte 2. Etage",
        replies: [["Es war Forelle.", "- B."]]
    },
    {
        id: "board_carpool", tone: "yellow", pic: "car",
        title: "Fahrgemeinschaft ab Bremen-Nord",
        body: "Suche noch zwei Mitfahrer. Abfahrt 7:10 Uhr.<br><strong>Bedingungen:</strong> kein Radio, keine Gespräche vor 8 Uhr, keine Diskussionen über die Route.<br>Ansonsten sehr angenehmes Klima.",
        sign: "- H. Bergmann (Controlling)"
    },
    {
        id: "board_language", kind: "official", tone: "white", pic: "shout",
        dept: "Interne Kommunikation",
        title: "Sprachleitfaden, Fassung 4",
        body: "Zur Schärfung unserer gemeinsamen Kommunikationskultur ersetzen wir ab sofort:",
        items: ["'Problem' durch 'Herausforderung'", "'Fehler' durch 'Lernkurve'", "'Wir haben kein Budget' durch 'Wir priorisieren anders'"],
        foot: "Der Leitfaden ist verbindlich. Rückfragen sind eine Herausforderung. - Interne Kommunikation"
    },
    {
        id: "board_found_key", tone: "yellow", pic: "key",
        title: "Gefunden: ein Schlüssel",
        body: "Klein, silbern, lag vor dem Aufzug. Er passt in kein Schloss im Haus. <strong>Ich hab alle probiert. Es sind 212.</strong>",
        sign: "- Egon",
        replies: [["Das ist mein Fahrradschlüssel.", "- Torben (Controlling)"], ["Das Fahrrad steht seit April bei mir unten. Der Reifen ist platt. Es wartet.", "- Egon"]]
    },
    {
        id: "board_quiet", tone: "white",
        title: "Bitte Ruhe",
        body: "Hier wird gearbeitet.",
        sign: "- 3. OG",
        replies: [["Wo?", "- 1. OG"]]
    },
    {
        id: "board_cactus", tone: "green",
        title: "An die Person, die den Kaktus gießt",
        body: "Der Kaktus neben dem Kopierer ist aus <strong>Plastik</strong>. Ich habe ihn jetzt dreimal ausgeleert. Beim letzten Mal schwamm etwas.",
        sign: "- Frau Kirchner (Auftragsabwicklung)",
        replies: [["Er sah durstig aus.", ""]]
    },
    {
        id: "board_door_button", tone: "blue", pic: "elevator",
        title: "Der Knopf 'Tür zu'",
        body: "Der Knopf 'Tür zu' im Aufzug ist seit dem Einbau nicht angeschlossen. Ich sag das nur, weil ihn heute jemand vierzigmal gedrückt hat. <br>Die Tür geht von allein zu. <strong>Sie wartet, bis Sie aufhören.</strong>",
        sign: "- Egon"
    },
    {
        id: "board_guest_wifi", tone: "white", pic: "wifi",
        title: "Gäste-WLAN",
        body: "Das Passwort erfragen Sie bitte am Empfang. Der Empfang fragt die IT. Die IT fragt, wer das wissen will.",
        sign: "- Gabi (Empfang)",
        scrawl: "Ich warte seit März. - ein Gast"
    },
    {
        id: "board_collection", tone: "pink", pic: "piggy",
        title: "Geburtstagskarte für Sabine",
        body: "Es haben 41 Leute unterschrieben und zwölf etwas in den Umschlag getan. In einem Fall war es ein <strong>Pfandbon</strong>. <br>Die Karte ist sehr schön geworden. Dazu gibt es ein Stück Seife.",
        sign: "- Frau Kirchner"
    },
    {
        id: "board_silence_room", kind: "official", tone: "white", pic: "calendar",
        dept: "Raumplanung",
        title: "Belegung Raum der Stille",
        body: "Im Raum der Stille tagt ab sofort die <strong>Arbeitsgruppe Raum der Stille</strong>.",
        items: ["Montag bis Donnerstag, ganztägig.", "Freitag Nachbesprechung.", "Wer Stille braucht, weicht bitte auf den Kopierraum aus."],
        foot: "Die Tür bleibt offen, damit man hört, dass es still ist. - Raumplanung"
    },
    {
        id: "board_back_course", kind: "official", tone: "white", pic: "dumbbell",
        dept: "Betriebliche Gesundheit",
        title: "Der Rückenkurs entfällt",
        body: "Die Kursleiterin hat Rücken. Wir wünschen gute Besserung und empfehlen bis dahin:",
        items: ["Aufrecht sitzen.", "Aufrecht stehen.", "Aufrecht zugeben, dass man die Übungen nicht gemacht hat."],
        foot: "Die Teilnahmegebühr wird in Dehnbändern erstattet. - Betriebliche Gesundheit"
    },
    {
        id: "board_english", kind: "tearoff", tone: "blue", pic: "globe",
        title: "Englisch für Meetings", sub: "In fünf Wörtern verhandlungssicher",
        body: "Ich war zwei Jahre in der Zentrale in Rotterdam und habe dort nur diesen einen Satz gebraucht. Ich gebe ihn weiter, <strong>ein Wort pro Person</strong>. Zusammen seid ihr unschlagbar.",
        note: "Bitte in der richtigen Reihenfolge ins Meeting setzen.",
        tabs: ["Let's", "circle", "back", "to", "that"],
        torn: "Du reißt dein Wort ab und steckst es ein. Allein klingt es nach nichts. Im nächsten Meeting wartest du auf deinen Einsatz.",
        replies: [["Der Satz ist jetzt vollständig vergeben. Wir haben ihn heute in der Budgetrunde ausprobiert. Das Budget ist vertagt.", "- Projektbüro"]]
    },
    {
        id: "board_desk", kind: "tearoff", tone: "cream", pic: "desk",
        title: "Nachmieter gesucht", sub: "Schreibtisch, Fensterseite, 3. OG",
        body: "Ruhige Lage, Blick auf Parkplatz 14, gelegentlich Unterhaltung. Ich ziehe ins Homeoffice, offiziell bis Freitag.<br><strong>Ablöse:</strong> eine Topfpflanze, ein Kabel ohne Gerät, eine Schublade, die klemmt, seit etwas darin liegt.",
        note: "Keine Makler. Keine Projektleiter.",
        tabs: ["Fenster!", "Blick", "Ruhe", "Pflanze", "Schublade"],
        torn: "Du reißt einen Streifen ab und stellst dir für einen Moment ein Fenster vor. Dann fällt dir ein, dass jemand die Server hören muss.",
        replies: [["Besichtigung heute war sehr schön. Vierzehn Interessenten. Der Tisch hat das nicht überlebt.", "- 3. OG"]]
    },
    {
        id: "board_fax", kind: "tearoff", tone: "lilac", pic: "phone",
        title: "Selbsthilfegruppe Fax", sub: "Für Betroffene und Angehörige",
        body: "Sie haben ein Fax bekommen und wissen nicht, wohin damit? Sie faxen selbst, aber nur abends? <br><strong>Bei uns wird nicht geurteilt.</strong> Bei uns wird der Empfang bestätigt.",
        note: "Anmeldung bitte per Fax.",
        tabs: ["Ich auch", "Nur einmal", "Für Oma", "Piiiep", "Papier?"],
        torn: "Du reißt einen Streifen ab. Er ist auf Thermopapier gedruckt und wird in deiner Hand langsam schwarz.",
        replies: [["Willkommen! Wir haben Ihnen den Termin gefaxt. Dreimal. Seite 2 fehlt noch.", "- Die Gruppe"]]
    },
    {
        id: "board_lift_music", tone: "lilac", pic: "music",
        title: "Musik im Aufzug",
        body: "Wer hat die Musik im Aufzug ausgestellt? Jetzt hört man, was die Leute <strong>denken</strong>.",
        sign: "- 3. OG",
        replies: [["Da war nie Musik.", "- Egon"]]
    },
    {
        id: "board_silent_lunch", tone: "yellow", pic: "sandwich",
        title: "Mittagsrunde sucht Mitglieder",
        body: "Wir treffen uns täglich um zwölf zum gemeinsamen Schweigen. Ein Platz ist frei, seit letzte Woche jemand <strong>'Mahlzeit'</strong> gesagt hat.",
        sign: "- Der Tisch am Fenster",
        replies: [["Wie meldet man sich an?", "- Auftragsabwicklung"], ["Nicken genügt.", "- Der Tisch am Fenster"]]
    },
    {
        id: "board_stairs_light", kind: "official", tone: "white", pic: "bulb",
        dept: "Facility Management",
        title: "Licht im Treppenhaus",
        body: "Das Licht im Treppenhaus reagiert auf Bewegung. Wer stehen bleibt, steht im Dunkeln. Das ist <strong>kein Defekt</strong>, sondern ein Anreiz.",
        foot: "Wer schon länger dort steht: bitte winken."
    },
    {
        id: "board_whiteboard", tone: "blue", pic: "chart",
        title: "Whiteboard in Raum 1.14",
        body: "Wer hat letzte Woche das Whiteboard in Raum 1.14 beschrieben? Wir halten es für eine <strong>Strategie</strong> und arbeiten seitdem danach.",
        sign: "- Projektbüro",
        replies: [["Das ist die Einkaufsliste für den Grillabend.", "- Vertrieb"], ["Das erklärt Phase 3 (Kohle).", "- Projektbüro"]]
    },
    {
        id: "board_third_chair", kind: "alert", tone: "red", pic: "chair",
        title: "Warnung: Raum 2.07", sub: "Betr: dritter Stuhl von links",
        body: "Der Stuhl macht beim Hinsetzen ein Geräusch. Es klingt, als wäre man es <strong>selbst</strong> gewesen. Bitte setzen Sie Kunden woandershin.",
        sign: "- Kundenbetreuung"
    },
    {
        id: "board_bicycle", tone: "green", pic: "key",
        title: "An das blaue Damenrad",
        body: "Du stehst seit sieben Jahren im Fahrradkeller. Wir haben dich aufgepumpt und die Kette geölt. <strong>Es wäre jetzt an dir.</strong>",
        sign: "- Die Fahrradgruppe"
    },
    {
        id: "board_speech", tone: "cream", pic: "sheet",
        title: "Gefunden: eine Rede",
        body: "Lag im Kopierer, neun Seiten. Sie beginnt mit <strong>'Ich mache es kurz'</strong>. Abzuholen am Empfang.",
        sign: "- Gabi (Empfang)",
        replies: [["Ich spreche grundsätzlich frei.", "- Dr. Wichtig"], ["Seite 4: 'Ich spreche grundsätzlich frei.'", "- Gabi"]]
    },
    {
        id: "board_the_data", tone: "pink", pic: "question",
        title: "Kurze Sprachfrage",
        body: "Heißt es 'das Excel' oder 'die Excel'? Wir haben im 1. OG abgestimmt. Es steht <strong>7 zu 7</strong>, und zwei reden nicht mehr miteinander.",
        sign: "- Buchhaltung, 1. OG",
        replies: [["Es heißt 'die Tabelle'.", "- Petzold (QS)"], ["Das hilft jetzt auch nicht mehr.", "- Buchhaltung"]]
    },

    // ---------- More of everyday life ----------
    {
        id: "board_ladder", tone: "yellow", pic: "tools",
        title: "An den, der meine Leiter hat",
        body: "Die Leiter ist weg. Ich steh auf dem Vordach. <br>Den Zettel hab ich runtergeworfen, <strong>bitte aufhängen</strong>.",
        sign: "- Egon",
        replies: [["Auf welchem Vordach?", "- Gabi (Empfang)"], ["Guck mal hoch.", "- Egon"]]
    },
    {
        id: "board_teeth", tone: "blue",
        title: "Gefunden: ein Gebiss",
        body: "Lag in Konferenzraum B, neben den Keksen. Der Besitzer möge sich bitte melden. <strong>Er muss nichts sagen.</strong>",
        sign: "- Gabi (Empfang)",
        replies: [["Dath itht meinth.", "- 4. OG"]]
    },
    {
        id: "board_pen_chain", tone: "white", pic: "pen",
        title: "Der Stift an der Kette",
        body: "Am Empfang hing ein Kugelschreiber an einer Kette, damit er nicht wegkommt. Der Kugelschreiber ist noch da. <strong>Die Kette ist weg.</strong>",
        sign: "- Gabi",
        replies: [["Ich brauchte eine Kette.", "- (kein Name)"]]
    },
    {
        id: "board_headlights", tone: "yellow", pic: "car",
        title: "Blauer Kombi, Licht an",
        body: "Am blauen Kombi auf Platz 31 brennt seit gestern das Licht.",
        sign: "- Wachdienst",
        replies: [["Danke, hab es ausgemacht.", "- Ronny (Vertrieb)"], ["Das ist nicht mein Auto.", "- auch Ronny"], ["Wie sind Sie reingekommen?", "- Platz 31"]]
    },
    {
        id: "board_revolving", kind: "press", tone: "grey", pic: "door",
        title: "Weser-Kurier (Archiv 2003)",
        sub: "'Moderne Drehtür feierlich eröffnet'",
        body: "Der Bürgermeister durchschritt die neue Drehtür der GlobalCorp als Erster. Nach Angaben der Feuerwehr auch als Zweiter bis Neunter.",
        stamp: "Seitdem klemmt sie. - Egon"
    },
    {
        id: "board_cheesecake", tone: "cream", pic: "cake",
        title: "Rezept: mein Käsekuchen",
        body: "Weil so viele gefragt haben: vier Eier, etwas Zucker, 500 Gramm Quark. Den Quark finden Sie im Kühlschrank, zweites Fach, <strong>da, wo 'Meyer' draufsteht</strong>.",
        sign: "- R. Sonntag (Buchhaltung)",
        replies: [["DA ist er also.", "- Frau Meyer"], ["War er gut?", "- R. Sonntag"], ["Ja.", "- Frau Meyer"]]
    },
    {
        id: "board_haircut", kind: "tearoff", tone: "green", pic: "scissors",
        title: "Haarschnitt in der Mittagspause", sub: "Hinter dem Kopierer, 3. OG",
        body: "Ich lerne noch, dafür kostet es nichts. Bisher waren alle Kunden <strong>sprachlos</strong>.",
        note: "Bitte eine Mütze mitbringen. Für danach.",
        tabs: ["Nur Spitzen", "Überrasch mich", "Links kürzer", "Wie früher", "Bart?"],
        torn: "Du reißt einen Streifen ab. Er ist schief geschnitten.",
        replies: [["Danke für Ihr Vertrauen! Es dauert zehn Minuten und wächst in acht Wochen wieder nach.", "- der Frisör"]]
    },
    {
        id: "board_crossword", tone: "white", pic: "question",
        title: "Kreuzworträtsel im Pausenraum",
        body: "Wer trägt da mit <strong>Kugelschreiber</strong> ein? 7 waagerecht, 'Südfrucht mit fünf Buchstaben'. Da steht jetzt RONNY.",
        sign: "- H. Wuttke (Buchhaltung)",
        replies: [["Passt doch.", "- Ronny (Vertrieb)"]]
    },
    {
        id: "board_same_to_you", tone: "pink", pic: "elevator",
        title: "Entschuldigung",
        body: "Liebe Kollegin aus dem Aufzug, Sie sagten: 'Vierter Stock, bitte.' Ich sagte: '<strong>Danke, gleichfalls.</strong>' <br>Ich denke seit elf Tagen daran.",
        sign: "- J.",
        replies: [["Ich fand es nett.", "- vierter Stock"]]
    },
    {
        id: "board_stools", kind: "official", tone: "white", pic: "chair",
        dept: "Arbeitssicherheit",
        title: "Drehstühle sind keine Leitern",
        body: "Das Stehen auf Drehstühlen ist untersagt. Zur Klarstellung:",
        items: ["Das gilt auch für 'nur kurz'.", "Das gilt auch, wenn jemand festhält.", "Das gilt auch für Herrn Petzold, der überprüfen wollte, ob es gefährlich ist."],
        foot: "Herrn Petzold geht es gut. Es ist gefährlich. - Arbeitssicherheit"
    },
    {
        id: "board_wet_paint", kind: "alert", tone: "red",
        title: "Vorsicht, frisch gestrichen",
        sub: "Wand im 1. OG, gegenüber vom Kopierer",
        body: "Bitte <strong>nicht anfassen</strong>.",
        sign: "- Egon",
        replies: [["Stimmt.", "- Ronny (Vertrieb)"], ["Stimmt.", "- Björn (Marketing)"], ["Aufhören.", "- Egon"]]
    },
    {
        id: "board_bet", tone: "green", pic: "clock",
        title: "Wette zur Betriebsversammlung",
        body: "Wie lange redet der Chef? Einsatz: ein Keks. Der höchste Tipp liegt bisher bei <strong>drei Stunden</strong>.",
        sign: "- 1. OG",
        replies: [["Ich setze zwei Kekse auf drei Stunden zehn.", "- Dr. Wichtig"], ["Zählt das?", "- 1. OG"]]
    },
    {
        id: "board_walkies", kind: "tearoff", tone: "cream", pic: "dog",
        title: "Gassi-Runde ohne Hund", sub: "Mittags, einmal um den Block",
        body: "Mein Dackel ist jetzt in Rente und wohnt bei meiner Schwester. <strong>Ich gehe die Runde trotzdem.</strong> Wer mag, kommt mit.",
        note: "Leine vorhanden. Muss aber nicht.",
        tabs: ["Komme mit", "Nur bei Sonne", "Werfe was", "Hole es auch", "Wuff"],
        torn: "Du reißt einen Streifen ab. Hinten klebt ein Hundehaar dran.",
        replies: [["Schön, dass Sie dabei sind! Wir bleiben an jeder Laterne kurz stehen. Man sieht viel mehr.", "- H. Bergmann (Controlling)"]]
    },
    {
        id: "board_typewriter", kind: "quote", tone: "grey",
        title: "Schr ibmaschin  zu v rkauf n",
        body: "Funktioni&nbsp;rt tad&nbsp;llos, bis auf &nbsp;in&nbsp;n Buchstab&nbsp;n. <strong>Pr&nbsp;is ist V&nbsp;rhandlungssach&nbsp;.</strong>",
        sign: "- P t r W b r, Archiv",
        replies: [["Welcher Buchstabe?", "- 3. OG"], ["D r fünft .", "- P t r W b r"]]
    },
    {
        id: "board_robot", tone: "yellow", pic: "robot",
        title: "Entlaufen: Saugroboter",
        body: "Rund, grau, hört auf keinen Namen. Zuletzt gesehen am Aufzug, <strong>als die Tür aufging</strong>. Er ist freundlich, stößt aber an.",
        sign: "- 2. OG",
        replies: [["War bei uns. Hat unter allen Tischen nachgesehen und ist weitergezogen.", "- 4. OG"], ["Bei uns hängt er vor der Terrassentür und sieht raus.", "- 5. OG"]]
    },
    {
        id: "board_manfred", tone: "lilac",
        title: "Mein letzter Tag",
        body: "Liebe Kollegen, nach 22 Jahren sage ich auf Wiedersehen. Im Pausenraum steht Sekt.",
        sign: "- Manfred (3. OG)",
        replies: [["Wer ist Manfred?", "- 3. OG"], ["Der, der immer die Milch gekauft hat.", "- Gabi"], ["Oh nein.", "- 3. OG"]]
    },
    {
        id: "board_cleaning", tone: "white", pic: "note",
        title: "An die Reinigung",
        body: "Bitte werfen Sie den Zettel auf meinem Schreibtisch nicht weg. <strong>Er ist wichtig.</strong>",
        sign: "- Projektbüro, Fensterplatz",
        replies: [["Es lagen zwei da. Einer ist weg. Auf dem stand: 'Bitte alles wegwerfen.'", "- Ihre Reinigung"]]
    },
    {
        id: "board_accident", kind: "official", tone: "green", pic: "firstaid",
        dept: "Arbeitssicherheit",
        title: "Tage ohne Arbeitsunfall: 41",
        body: "Wir sind stolz auf diese Zahl und haben ihr ein eigenes Schild gewidmet. Es hängt über der Tür zur Kantine.",
        replies: [["Es ist mir auf den Fuß gefallen.", "- Petzold (QS)"], ["Tage ohne Arbeitsunfall: 0", "- Arbeitssicherheit"]]
    },
    {
        id: "board_teabag", tone: "green", pic: "mug",
        title: "Teebeutel",
        body: "Jemand benutzt hier Teebeutel zweimal und hängt sie dann <strong>zurück in die Packung</strong>. Ich habe heute einen erwischt. Er schmeckte nach warmem Wasser und einem anderen Leben.",
        sign: "- Frau Özdemir (Projektbüro)",
        replies: [["Dreimal.", "- E. Elster (Buchhaltung)"]]
    },
    {
        id: "board_font", tone: "blue", pic: "printer",
        title: "Wer war das?",
        body: "Unsere Mahnungen gehen seit heute früh in <strong>Comic Sans</strong> raus. Zwölf Stück sind schon beim Kunden.",
        sign: "- R. Sonntag (Buchhaltung)",
        replies: [["Elf haben sofort bezahlt.", "- E. Elster"], ["Und der zwölfte?", "- 4. OG"], ["Hat ein Bild gemalt.", "- E. Elster"]]
    },
    {
        id: "board_quince", tone: "yellow", pic: "fruit",
        title: "Zu verschenken: Quittengelee",
        body: "64 Gläser. Es stehen immer welche auf der Fensterbank im 3. OG. <strong>Meine Schwiegermutter hat wieder angerufen.</strong> Es werden mehr.",
        sign: "- Frau Kirchner",
        replies: [["Was macht man damit?", "- 1. OG"], ["Weiterverschenken.", "- Frau Kirchner"]]
    },
    {
        id: "board_finnish", tone: "blue", pic: "book",
        title: "Suche jemanden, der Finnisch kann",
        body: "Das Handbuch zum neuen Telefon ist da. Ich kann inzwischen 'Hörer', 'bitte' und '<strong>Vorsicht, heiß</strong>'.",
        sign: "- Gabi (Empfang)",
        replies: [["Heiß?", "- Egon"], ["Seite 4. Mit Zeichnung.", "- Gabi"]]
    },
    {
        id: "board_noon_person", kind: "quote", tone: "lilac",
        title: "Zitat der Woche",
        body: "'Ich bin kein Morgenmensch. Ein Abendmensch bin ich auch nicht. <strong>Mittags hätte ich ein kleines Fenster.</strong>'",
        sign: "- Björn (Marketing), auf die Frage, wann er Zeit hat"
    },
    {
        id: "board_night_shift", tone: "grey", pic: "moon",
        title: "An den, der nachts an meinem Platz sitzt",
        body: "Mein Stuhl ist morgens immer <strong>besser</strong> eingestellt als am Abend davor. Wie machen Sie das?",
        sign: "- Frau Plomp (Kundenbetreuung)",
        replies: [["Das Rad links unter dem Sitz, eine halbe Umdrehung. Ihre Pralinen sind übrigens alle.", "- Wachdienst"]]
    },
    {
        id: "board_inventor", tone: "white", pic: "bulb",
        title: "Suche Mitstreiter",
        body: "Ich habe etwas erfunden, das Kabel in Ordnung hält. Leider ist es selbst <strong>ein Kabel</strong>.",
        sign: "- Torben (Controlling)",
        replies: [["hab das auch erfunden. meins ist länger", "- kevin"], ["Meins ist aus Draht und heißt Draht.", "- Egon"]]
    },
    {
        id: "board_compliments", kind: "tearoff", tone: "pink", pic: "heart",
        title: "Komplimente zum Mitnehmen", sub: "Bitte nur eins pro Person",
        body: "Es sind alle ernst gemeint. <strong>Es wurde nur nicht dazugeschrieben, für wen.</strong>",
        note: "Bei Bedarf wird nachgefüllt.",
        tabs: ["Schöne Schrift", "Leise am Telefon", "Riecht nach Kuchen", "Steht gut im Flur", "Fehlte gestern"],
        torn: "Du reißt eins ab, liest es zweimal, faltest es klein und steckst es in die Hemdtasche.",
        replies: [["Wer hat 'Steht gut im Flur' genommen? Das war meins!", "- Bernd (Vertrieb)"]]
    },
    {
        id: "board_bell", tone: "yellow", pic: "shout",
        title: "Die Klingel am Empfang",
        body: "Bitte nur <strong>einmal</strong> klingeln. Ich sitze direkt dahinter. Ich sehe Sie.",
        sign: "- Gabi",
        replies: [["Ding.", "- Björn (Marketing)"]]
    },
    {
        id: "board_time_course", kind: "official", tone: "white", pic: "calendar",
        dept: "Weiterbildung",
        title: "Vortragsreihe 'Zeitmanagement'",
        body: "Bitte beachten Sie die folgenden Änderungen:",
        items: ["Teil 1 verschiebt sich, der Referent ist spät dran.", "Teil 2 findet deshalb vor Teil 1 statt.", "Teil 3 war gestern."],
        foot: "Teilnehmer von Teil 3 werden gebeten, uns zu sagen, wie es war. - Weiterbildung"
    },
    {
        id: "board_tie", tone: "blue", pic: "shredder",
        title: "Gefunden: eine halbe Krawatte",
        body: "Steckte im Schredder, 1. OG. Dunkelblau mit Streifen. <strong>Die Streifen waren vorher vermutlich breiter.</strong>",
        sign: "- R. Sonntag",
        replies: [["Meine! Ich hatte mich schon gewundert, warum mich alle so ansehen.", "- Jürgen (Vertrieb)"]]
    },
    {
        id: "board_fractions", kind: "tearoff", tone: "white", pic: "chart",
        title: "Bruchrechnen für Erwachsene", sub: "Diskret, in kleinen Gruppen",
        body: "Drei Viertel unserer Teilnehmer sind sehr zufrieden. <strong>Die andere Hälfte kommt noch mal.</strong>",
        note: "Bitte Ihren Anteil abreißen.",
        tabs: ["1/5", "1/5", "1/5", "1/5", "2/5"],
        torn: "Du reißt einen Streifen ab. Auf der Rückseite steht: 'Falls Ihnen etwas aufgefallen ist, brauchen Sie den Kurs nicht.'",
        replies: [["Mir ist nichts aufgefallen. Wann geht es los?", "- Markus (Vertriebsleitung)"]]
    },
    {
        id: "board_open_door", tone: "cream", pic: "door",
        title: "Meine Tür steht immer offen",
        body: "Kommen Sie einfach vorbei.",
        sign: "- Dr. Wichtig",
        replies: [["Davor ist noch eine Tür.", "- 1. OG"], ["Und davor ein Aufzug, der da oben nicht hält.", "- 2. OG"], ["Eben. Dahinter steht sie offen.", "- Dr. Wichtig"]]
    },
    {
        id: "board_kind_soul", tone: "pink", pic: "mug",
        title: "An die nette Person mit dem Kaffee",
        body: "Seit zwei Jahren steht jeden Morgen ein Kaffee auf meinem Tisch. <strong>Ich trinke keinen Kaffee.</strong> Ich gieße damit die Pflanze. Sie schläft nicht mehr.",
        sign: "- Petzold (QS)",
        replies: [["Der war immer für mich.", "- Frau Özdemir, Tisch daneben"]]
    },
    {
        id: "board_computer", kind: "press", tone: "grey", pic: "screen",
        title: "Weser-Kurier (Archiv 1987)",
        sub: "'Traditionsbetrieb schafft Computer an'",
        body: "'Das ist eine einmalige Anschaffung', erklärte der Direktor. 'Danach haben wir einen und brauchen keinen mehr.'",
        stamp: "Er läuft noch. Keiner weiß, was er macht. - IT"
    },
    {
        id: "board_twins", tone: "lilac", pic: "heart",
        title: "Herzlichen Glückwunsch!",
        body: "Wir haben gehört, Frau Kirchner erwartet <strong>zwei</strong>. Alles Gute für die aufregende Zeit!",
        sign: "- Ihr 4. OG",
        replies: [["Ich erwarte zwei Stühle.", "- Frau Kirchner"], ["Haben sie schon Namen?", "- 4. OG"]]
    },
    {
        id: "board_canteen_hours", kind: "official", tone: "cream", pic: "pot",
        dept: "Kantine",
        title: "Unsere neuen Öffnungszeiten",
        items: ["11:30 Uhr: warmes Essen.", "13:00 Uhr: Essen.", "14:00 Uhr: Sie können es versuchen."],
        body: "Wir haben den Tag für Sie übersichtlicher gestaltet:",
        foot: "Der Salat hat durchgehend geöffnet. - Kantine"
    },
    {
        id: "board_fire_test", kind: "alert", tone: "red", pic: "fire",
        title: "Probealarm",
        sub: "Demnächst, unangekündigt",
        body: "Wir testen die Sirene. Bitte bleiben Sie sitzen. <br>Sollte es zur selben Zeit <strong>wirklich</strong> brennen, rufen wir das dazu.",
        sign: "- Brandschutz"
    },
    {
        id: "board_password_dog", tone: "white", pic: "lock",
        title: "Namen für einen Welpen gesucht",
        body: "Wir haben jetzt einen kleinen Hund! Er braucht einen Namen mit mindestens acht Zeichen, einer Zahl und einem Sonderzeichen. <strong>Ich will ihn danach überall verwenden.</strong>",
        sign: "- Bernd (Vertrieb)",
        replies: [["'Bello123!' ist im Haus bereits viermal vergeben.", "- H.A.L.G.E.R.D."]]
    },
    {
        id: "board_long_corridor", tone: "green", pic: "compass",
        title: "Der Weg zum Archiv",
        body: "Vom Kopierer aus links, an der Pflanze vorbei, dann immer geradeaus. <strong>Wenn Sie diesen Zettel ein zweites Mal sehen, war etwas falsch.</strong>",
        sign: "- 1. OG",
        replies: [["Viertes Mal.", "- Lena (Praktikum)"], ["Ich bringe sie hin.", "- Egon"]]
    },

    // ---------- Because of him: engine/board.js, HUNG ----------
    // The kitchen
    {
        id: "board_vinegar", tone: "cream", pic: "mug",
        title: "Wer hat den Kaffee 'optimiert'?",
        body: "Der Kaffee schmeckt seit Neuestem nach <strong>Salat</strong>. Nicht nach schlechtem Kaffee. Nach Salat.<br>Wir ermitteln nicht, wir wollen nur, dass es aufhört.",
        sign: "- Die gesamte 2. Etage"
    },
    {
        id: "board_instant", tone: "white", pic: "mug",
        title: "Verkaufe Kaffee",
        body: "Instant, heiß, sofort verfügbar. <strong>50 Cent</strong> der Becher, jeder zehnte gratis.<br>Wasserkocher steht bereit. Barzahlung. Keine Rückgabe.",
        sign: "- K. (Azubi-Büro, hinten rechts)"
    },
    {
        id: "board_dancer", tone: "pink", pic: "play",
        title: "Der Tänzer vom Investor Day",
        body: "Wir haben das Video jetzt elfmal gesehen. <strong>Bitte melden Sie sich.</strong> Wir sind zu viert, proben mittwochs nach Kassenschluss und hatten noch nie jemanden, der rückwärts kann.",
        sign: "- Die Tanzgruppe der Buchhaltung",
        replies: [["Er kann auch vorwärts. Ich habe es gesehen, als er weggelaufen ist.", "- Gabi"]]
    },
    {
        id: "board_sprinkles", tone: "white", pic: "camera",
        title: "An den Herrn mit dem Donut",
        body: "Ich bin Ihnen nicht böse. Ich bin extern. Ich schreibe eine Rechnung, und auf der Rechnung steht: <strong>Objektivreinigung, Streusel, bunt.</strong>",
        sign: "- Kamera 2"
    },
    {
        id: "board_beans", tone: "yellow", pic: "beans",
        title: "Heute waren Bohnen drin",
        body: "Einfach so. Wir haben auf der ganzen Etage gefragt, und niemand will es gewesen sein. <strong>Herr Petzold hat vorsorglich eine Probe genommen.</strong>",
        sign: "- 2. OG",
        replies: [["Befund: Kaffee.", "- Petzold (QS)"]]
    },
    {
        id: "board_kick", tone: "white", pic: "shoe",
        title: "Fußabdruck an der Kaffeemaschine",
        body: "Rechts, unten, Profil 'Wandern', schätzungsweise Größe 43. Der Winkel spricht für jemanden, der <strong>lange gewartet</strong> hat. Ich habe ihn abgepaust. Es ist ein schöner Abdruck.",
        sign: "- Petzold (QS)"
    },
    {
        id: "board_milk_gone", tone: "blue", pic: "milk",
        title: "Zur Milch",
        body: "Die H-Milch ist alle. Sie ist vollständig in <strong>einer</strong> Tasse. Es war Früchtetee. Wir haben zugesehen, und keiner hat etwas gesagt. Wir arbeiten das jetzt auf.",
        sign: "- Auftragsabwicklung, 3. OG"
    },
    {
        id: "board_milk_floor", tone: "cream", pic: "milk",
        title: "Milch auf dem Boden",
        body: "Ich wisch hier seit neunzehn Jahren. Kaffee, Suppe, einmal ein Aquarium. <strong>Milch mit Ansage</strong> hatte ich noch nicht. <br>Der Satz war laut, Müller. Den hat man bis in den Keller gehört.",
        sign: "- Egon"
    },
    {
        id: "board_table_fixed", tone: "white",
        title: "Der Stehtisch",
        body: "Er lässt sich nicht mehr schieben. Er lässt sich auch nicht mehr anheben. Wir wollten nur kurz darunter saugen. <strong>Wir saugen jetzt außen herum, vermutlich für immer.</strong>",
        sign: "- Die Reinigung"
    },
    {
        id: "board_coaster", tone: "cream",
        title: "Gesucht: Bierdeckel",
        body: "Beige, 'Gasthof zur Post', Fettfleck oben links. Er stammt vom Abend meiner Verlobung und lag in der Teeküche nur zum Trocknen. <br>Ich höre, er war unter einem Tisch. <strong>Ich möchte ihn zurück. Ich möchte nicht wissen, wie er dahin kam.</strong>",
        sign: "- H. Bergmann (Controlling)"
    },
    {
        id: "board_table_down", tone: "yellow", pic: "tools",
        title: "Der Tisch wackelt nicht mehr",
        body: "Stimmt. Er liegt. <br>Wer hier 'repariert' hat, soll sich bei mir melden. Es gibt keinen Ärger. <strong>Es gibt noch drei Beine.</strong>",
        sign: "- Egon"
    },
    {
        id: "board_cake_all", tone: "pink", pic: "cake",
        title: "Der Kuchen",
        body: "'Bedient euch' stand da. <strong>Euch.</strong> Mehrzahl. <br>Wir waren zu acht. Wir hatten schon Teller geholt.",
        sign: "- 2. Etage"
    },
    {
        id: "board_choc_gone", tone: "white", pic: "microwave",
        title: "Auf der Mikrowelle",
        body: "Auf der Mikrowelle ist ein <strong>rechteckiger Fleck ohne Staub</strong>. Da lag etwas. Es war flach, es war teuer, und es ist an uns vorbeigegangen. Wir sind enttäuscht, vor allem von uns.",
        sign: "- 3. OG"
    },
    {
        id: "board_choc_all", tone: "yellow", pic: "chocolate",
        title: "'Für alle?'",
        body: "Das Fragezeichen hat uns verunsichert. Wir haben eine Runde einberufen, zwei Argumente dagegen gehört und nach vierzig Minuten abgestimmt: <strong>ja, für alle.</strong><br>Da war sie weg.",
        sign: "- Auftragsabwicklung, 3. OG"
    },
    {
        id: "board_pastrami", tone: "blue", pic: "sandwich",
        title: "Mein Pastrami",
        body: "Das Sandwich hatte 38 Gramm Protein und einen <strong>Business Case</strong>. Wer es hat, meldet sich bis 14 Uhr. Kein Drama. Ich will nur verstehen, wie du an meinem Zettel vorbeigekommen bist. Da waren drei Ausrufezeichen.",
        sign: "- Markus (Sales)"
    },
    {
        id: "board_bread", tone: "cream", pic: "sandwich",
        title: "Danke",
        body: "Im Kühlschrank liegt ein Brot mit meinem Namen. Ich hab keins mitgebracht. <strong>Ich nehm's trotzdem.</strong> <br>Wer immer das war: Nächstes Mal ohne die Gurke.",
        sign: "- Egon"
    },
    {
        id: "board_fridge", tone: "white", pic: "fridge",
        title: "Kühlschrank 'defekt'",
        body: "Er kühlt. Er leuchtet. Er macht alles, was ein Kühlschrank macht. Dann hab ich hinten ins Gemüsefach geguckt. <strong>Das Schild bleibt.</strong>",
        sign: "- Egon"
    },
    {
        id: "board_feeding", kind: "alert", tone: "red", pic: "mould",
        title: "Bitte nicht füttern",
        sub: "Betr: Joghurt, hintere Reihe",
        body: "Irgendjemand gibt ihm <strong>Zucker</strong>. Er hat sich verdoppelt. Seit heute fragt er nach Marmelade.",
        sign: "- Teeküche 2. OG"
    },
    {
        id: "board_confession", tone: "white", pic: "spill",
        title: "Zu dem Kaffee auf dem Boden",
        body: "Das war ich. Ich stand hinter der Tür, als der Kollege gewischt hat und der Chef vorbeikam. Ich habe gehört, was er zu ihm gesagt hat. <br><strong>Ich hätte rauskommen sollen.</strong> Ich habe stattdessen sehr leise umgerührt.",
        sign: "- (kein Name)"
    },
    {
        id: "board_warning", tone: "yellow", pic: "warning",
        title: "Zu dem Warnschild",
        body: "'VORSICHT: TÖDLICH' ist gut gemeint. Es stand aber <strong>in</strong> der Pfütze. Um es zu lesen, musste man rein.",
        sign: "- Der Kollege mit dem nassen Knie"
    },
    {
        id: "board_camera", kind: "official", tone: "white", pic: "webcam",
        dept: "Datenschutz",
        title: "Kamera über der Kaffeekasse",
        body: "Die Kamera erfasst Personen beim Nichtbezahlen. Personen beim Nichtbezahlen sind <strong>besonders schützenswert</strong>. Bis zur Klärung gilt:",
        items: ["Bezahlt wird nur mit schriftlicher Einwilligung.", "Wer nicht bezahlt, dreht der Kamera bitte den Rücken zu.", "Das Schwein hat ein Recht am eigenen Bild."],
        foot: "Rückfragen bitte in einem verschlossenen Umschlag. - Datenschutz"
    },
    {
        id: "board_piggy", tone: "pink", pic: "piggy",
        title: "Das Schwein klimpert wieder",
        body: "Jemand hat die Kaffeekasse aufgefüllt. Ohne ein Wort. <br>Ich würde mich gern bedanken. Und ich hätte da noch die Kasse vom Sommerfest, die vom Lauftreff und eine, von der keiner weiß, <strong>wofür sie ist</strong>.",
        sign: "- Gabi (Empfang)"
    },
    {
        id: "board_last_sip", kind: "official", tone: "white", pic: "pot",
        dept: "Buchhaltung",
        title: "Restmenge in der Kanne",
        body: "Der Rest wurde gemessen: <strong>14 Milliliter.</strong> Zur Einordnung:",
        items: ["Ab 125 Milliliter gilt eine Kanne als voll.", "Darunter gilt sie als leer und ist neu aufzusetzen.", "Bei 14 Millilitern spricht man von Absicht."],
        foot: "Der Vorgang ist verbucht. Der Name auch. - E. Elster"
    },
    {
        id: "board_my_mug", tone: "blue", pic: "mug",
        title: "Meine Tasse",
        body: "Weiß, Firmenlogo, dicker Rand. Ja, davon gibt es vierzig. <strong>Meine war die dritte von links.</strong><br>Ich weiß, wer sie hat. Er hält sie falsch.",
        sign: "- Frau Kirchner, 3. OG"
    },
    {
        id: "board_canapes", kind: "alert", tone: "red", pic: "tray",
        title: "Nach der Sitzung",
        sub: "Betr: 14 Lachsbrötchen",
        body: "Die Reste vom Vorstandsbuffet waren bereits verplant. Es sollte der Lunch der <strong>nächsten</strong> Sitzung werden. <br>Gesucht wird ein Hemd mit Remoulade.",
        sign: "- Vorzimmer, 5. OG"
    },
    {
        id: "board_lift_dent", tone: "cream", pic: "elevator",
        title: "Aufzug",
        body: "Die Tür hat jetzt eine Kerbe. <strong>Schlitz, sechs Millimeter.</strong> So einen hab ich auch, der ist aber noch im Kasten. <br>Ich war unterwegs. Ich hatte noch eine halbe Stulle.",
        sign: "- Egon"
    },
    {
        id: "board_lift_lunch", tone: "cream", pic: "elevator",
        title: "An die beiden im Aufzug",
        body: "Ich hab mich beeilt. Die Stulle war mit Ei, da schlingt man nicht.<br>Der Notruf geht übrigens <strong>direkt an mich</strong>. Ich hab alles gehört, auch das mit dem Porsche.",
        sign: "- Egon"
    },
    {
        id: "board_lift_pitch", tone: "blue", pic: "elevator",
        title: "Eine Kabine, ein Kunde, kein Exit",
        body: "Heute das beste Gespräch des Quartals geführt. Er hat die ganze Zeit <strong>genickt</strong>. Ich fahre ab jetzt öfter. Wer dabei sein will: Ich steige zu.",
        sign: "- Markus (Sales)",
        replies: [["Die Treppe ist wieder frei. Alle sind auf der Treppe.", "- Gabi"]]
    },
    {
        id: "board_slapped", tone: "white", pic: "beans",
        title: "Zur Kaffeemaschine",
        body: "Jemand hat sie geschlagen. Wir sind als Team gegen Gewalt. <strong>Es hat funktioniert.</strong> Wir sind jetzt unsicher und bitten um einen Workshop.",
        sign: "- 2. Etage"
    },
    {
        id: "board_queue", tone: "yellow", pic: "crowd",
        title: "Vor dem Schild 'Defekt'",
        body: "Wir stehen seit zwanzig Minuten hier. Keiner möchte der Erste sein, der <strong>Tee</strong> trinkt.",
        sign: "- Mehrere",
        replies: [["Ich hatte einen Tee. Es war genau, wie man es sich vorstellt.", "- (kein Name)"]]
    },
    // The corridors
    {
        id: "board_meetingpoint", tone: "blue", pic: "parcel",
        title: "Reservierung Meetingpoint K1",
        body: "Donnerstag, 14 Uhr, Geburtstagsrunde Buchhaltung. <strong>Bitte Karton freihalten.</strong><br>Die Topfpflanze bleibt oben stehen, sie gehört inzwischen dazu.",
        sign: "- Gabi (Empfang)"
    },
    {
        id: "board_vibes", tone: "pink", pic: "lights",
        title: "RIP Achtsamkeits-Ecke",
        body: "Manche Menschen haben Angst vor Energie. <br>Die Ecke im 3. OG war ein <strong>Safe Space</strong>. Jetzt ist sie wieder ein Flur mit einem Netzwerkschrank.<br>#officevibes #rip",
        sign: "- Marketing"
    },
    {
        id: "board_phoenix", tone: "white",
        title: "Raum Kreativ 2",
        body: "Die Dauerbuchung wurde ohne Rücksprache aufgelöst.<br><strong>Das war ein Fehler.</strong> Nicht formal. Aber ein Fehler.",
        sign: "- P."
    },
    {
        id: "board_audit", kind: "alert", tone: "red", pic: "eye",
        title: "Hinweis der Revision",
        sub: "Betr: Beobachtete Arbeitsweisen",
        body: "Im Rahmen der letzten Begehung wurde in der IT eine <strong>bemerkenswerte Fokus-Technik</strong> dokumentiert.<br>Wir bitten um Übermittlung der Methodik zur konzernweiten Bewertung.",
        sign: "- Konzernrevision"
    },
    {
        id: "board_wiki", tone: "green", pic: "book",
        title: "Neu: Das IT-Wiki",
        body: "Es gibt jetzt eine <strong>Anleitung zur Bildschirmhelligkeit</strong>. Mit Bildern.<br>Weitere Artikel folgen, sobald weitere Probleme auftreten. Sie werden auftreten.",
        sign: "- Kevin von der IT"
    },
    {
        // The orgone strand (6.3): the tray that went in with the others.
        id: "board_orgone_tray", tone: "cream", pic: "tray",
        title: "Wem gehört das Tablett mit der Spirale?",
        body: "Unter den Tabletts in der Teeküche ist eins mit <strong>Kupferspirale</strong>. Mein Marmorkuchen hat darauf nach Münzen geschmeckt.<br>Bitte abholen oder beschriften.",
        sign: "- R. Sonntag (Buchhaltung)"
    },
    {
        id: "board_emergency", tone: "lilac", pic: "walk",
        title: "Danke für die Ehrlichkeit",
        body: "Heute hat mich jemand im Flur mit dem Wort <strong>'BIO-NOTFALL'</strong> beiseitegeschoben. Erst war ich verletzt. Dann dachte ich: Das ist eine Kampagne.<br>Wir launchen im Frühjahr.",
        sign: "- Björn (Marketing)"
    },
    {
        id: "board_sighting", tone: "lilac", pic: "question",
        title: "Wer hat ihn noch gesehen?",
        body: "Zweiter Stock, heute, nur von hinten. Er war sehr schnell und ging Richtung Herrentoilette. <strong>Ich habe eine Visitenkarte unter der Tür durchgeschoben.</strong> Er hat sie genommen. Er hat nichts gesagt.",
        sign: "- Björn (Marketing)"
    },
    {
        id: "board_last_piece", tone: "yellow", pic: "cake",
        title: "Zum letzten Stück Torte",
        body: "Einer von uns hat es gegessen, während <strong>der Chef danach griff</strong>. <br>Wir haben zusammengelegt. Er bekommt am Freitag eine ganze.",
        sign: "- (elf Unterschriften, alle unleserlich)"
    },
    {
        id: "board_cream", kind: "official", tone: "white", pic: "cake",
        dept: "Qualitätssicherung",
        title: "Sahnespur Teeküche bis Serverraum",
        body: "Dokumentiert wurden elf Kleckse:",
        items: ["Abstand der ersten drei: 70 Zentimeter. Der Täter ging.", "Abstand der übrigen: 1,40 Meter. Der Täter rannte.", "Klecks 9 weist einen Biss auf."],
        foot: "Die Spur endet an einer Tür mit Zahlenschloss. - Petzold (QS)"
    },
    {
        id: "board_locusts", tone: "pink", pic: "cake",
        title: "An den Vertrieb",
        body: "Ich war noch nicht FERTIG. Ich war erst bei den <strong>Kohlenhydraten</strong>!! Und dann dreh ich mich um, und das Blech ist sauber. Nicht leer. SAUBER.",
        sign: "- Chantal (Marketing)",
        replies: [["War ein guter Vortrag. Wir hatten ihn in Stücken.", "- Vertrieb"]]
    },
    {
        id: "board_lucky_mouse", tone: "green", pic: "mouse",
        title: "Die Glücksmaus ist wieder da",
        body: "Sie war zweimal in der Wäsche und riecht noch nach Bello. <strong>Sie bringt trotzdem Glück.</strong> Ich habe heute einen Knopf gefunden, und er passt.",
        sign: "- Erna (Empfang)"
    },
    {
        id: "board_barking", tone: "white", pic: "dog",
        title: "Lärm im Erdgeschoss",
        body: "Heute wurde am Empfang gebellt. Es waren zwei Stimmen. <strong>Eine davon hat Fragen gestellt.</strong>",
        sign: "- Poststelle"
    },
    {
        id: "board_crate", tone: "cream", pic: "parcel",
        title: "'Zu verschenken'",
        body: "Das stand auf der Kiste, weil ich die <strong>Kiste</strong> verschenken wollte. Die Kiste. <br>Der Inhalt war mein Umzug.",
        sign: "- Ein Kollege aus dem Lager"
    },
    {
        id: "board_scrap", tone: "cream", pic: "chair",
        title: "Sperrmüll",
        body: "Der alte Sessel vom Chef ist weg. Angemeldet war die Abholung aber mit Sessel. Der Mann vom Sperrmüll nimmt nichts mit, was nicht auf dem Zettel steht, und er <strong>fährt nicht ohne</strong>. <br>Ich hab meinen hingestellt.",
        sign: "- Egon"
    },
    {
        id: "board_wheels", tone: "cream", pic: "chair",
        title: "Sessel ohne Rollen",
        body: "Ich wollte den alten Chefsessel zum Container rollen. <strong>Das ging nicht.</strong> Ich hab ihn getragen. Jetzt hab ich Rücken, und der Kurs fällt aus.",
        sign: "- Egon"
    },
    {
        id: "board_tango", kind: "tearoff", tone: "pink", pic: "music",
        title: "Tango für Anfänger", sub: "Donnerstags, 19 Uhr, Kantine",
        body: "Ich stand heute vor einer Wand. Jemand ging vorbei und sagte fünf Wörter. <strong>Jetzt stehe ich vor einem Kurs.</strong><br>Keine Vorkenntnisse. Bitte keine Gantt-Diagramme mehr.",
        note: "Der Projektleiter führt. Zum ersten Mal gern.",
        tabs: ["Ein", "Schritt", "vor,", "zwei", "zurück"],
        torn: "Du reißt einen Streifen ab. Im Flur geht der Projektleiter vorbei, und zwar seitwärts.",
        replies: [["Wir sind jetzt neun. Die Kantine hat die Tische zur Seite gestellt. Frau Elster kann das <strong>erschreckend</strong> gut.", "- Der Projektleiter"]]
    },
    {
        id: "board_wasp", kind: "alert", tone: "red", pic: "wasp",
        title: "Aquarium: Fenster geschlossen halten",
        sub: "Betr: Wespe",
        body: "Das Fenster war offen und ist jetzt zu. Die Wespe war zu diesem Zeitpunkt <strong>innen</strong>.<br>Der Vertriebsleiter spricht bis auf Weiteres ohne M. Wer 'Barkt' hört, weiß Bescheid.",
        sign: "- Arbeitssicherheit"
    },
    {
        id: "board_dog", kind: "official", tone: "white", pic: "dog",
        dept: "Personalabteilung",
        title: "Unser neuer Feel-Good-Manager",
        body: "Er ist kostenlos, er hört zu, und er hat noch nie eine Umfrage verschickt. <strong>Sprechzeiten:</strong>",
        items: ["Vormittags: ja.", "Nachmittags: auch.", "Wenn der Kühlschrank aufgeht: sofort."],
        foot: "Bitte nichts vom Tisch geben. Er hat einen Vertrag. - Personalabteilung"
    },
    {
        id: "board_taped_car", tone: "cream", pic: "tape",
        title: "Panzertape",
        body: "Ich pack gerade auf dem Parkplatz ein Auto aus. Türgriffe, Wischer, Auspuff. <strong>Saubere Arbeit, keine einzige Blase.</strong><br>Ich hätt's nur gern vor dem Regen gewusst.",
        sign: "- Egon"
    },
    {
        id: "board_not_nice", tone: "white", pic: "car",
        title: "Rückmeldung",
        body: "Unter meinem Scheibenwischer steckte heute ein Zettel: 'Nicht nett!' <br>Ich leite dieses Haus. <strong>'Nett'</strong> stand in keiner Zielvereinbarung. Die Handschrift geht an die Personalabteilung, die Ausrufezeichen nehme ich persönlich.",
        sign: "- Dr. Wichtig"
    },
    {
        id: "board_mouse", tone: "yellow", pic: "parcel",
        title: "Suche Herrn M. Mouse",
        body: "Laut Unterschrift hat er am Hintereingang ein Paket angenommen. Er steht nicht im Telefonbuch, und das Lohnbüro kennt ihn auch nicht. <br>Bitte am Empfang melden, <strong>es fehlt noch sein Geburtsdatum.</strong>",
        sign: "- Gabi (Empfang)",
        replies: [["18. November.", "- Kevin"]]
    },
    {
        id: "board_which_alarm", tone: "white", pic: "warning",
        title: "An den Kollegen, der 'Alarm' ruft",
        body: "Wer 'ALARM' schreit, muss auch sagen, <strong>welcher</strong>. Ich habe vier Listen. Auf keiner steht 'aufwachen'.",
        sign: "- Wachdienst, Hintereingang"
    },
    {
        id: "board_carried", tone: "green", pic: "parcel",
        title: "Tschakka",
        body: "Ich habe heute ein Paket durchs Haus getragen, und ein Kollege hat mir zugerufen, ich soll an mich glauben. Ich habe an mich geglaubt. Es waren <strong>vierzig Minuten</strong>. <br>Das Paket war storniert.",
        sign: "- Die Praktikantin"
    },
    {
        id: "board_other_end", tone: "blue", pic: "headset",
        title: "Graues Kabel, lag im Flur",
        body: "Es lag da nicht herum. Am anderen Ende war <strong>ich</strong>. Ich hatte gerade einen Kunden, und er hatte gerade angefangen zu weinen.",
        sign: "- Frau Plomp (Kundenbetreuung)"
    },
    {
        id: "board_carpet", tone: "yellow", pic: "tape",
        title: "Kabel im Flur",
        body: "das war mein kabel. ich hab es nur kurz hingelegt. das tape hält echt gut. <strong>das kabel ist jetzt boden</strong>",
        sign: "- kevin (IT)"
    },
    // The server room
    {
        id: "board_egon_deal", tone: "cream", pic: "extinguisher",
        title: "An die IT",
        body: "Der Bestand in <strong>K3</strong> ist wieder aufgefüllt.<br>Zwei Feuerlöscher, frisch geprüft.<br>Ich sage nichts, wenn Sie nichts sagen.",
        sign: "- E."
    },
    {
        id: "board_deputy", kind: "official", tone: "white", pic: "form",
        dept: "Werkzeugausgabe",
        title: "Vertretung Herr Brunner",
        body: "Der Werkzeugbeauftragte ist bis Monatsende im Sabbatical. Formulare WZ-4 legen Sie bitte ab:",
        items: ["links, wenn es eilt", "rechts, wenn es nicht eilt", "Es ist ein und dasselbe Fach."],
        foot: "Der Kasten ist offen. Bitte behandeln Sie das vertraulich. - Werkzeugausgabe"
    },
    {
        id: "board_shoe", tone: "white", pic: "shoe",
        title: "Der Schuh im Werkzeugkasten",
        body: "Einzelner Herrenschuh, braun, Größe 43. Er gehört mir. Man hat mir geschrieben, dass ihn jemand angesehen hat. <strong>Bitte nicht bewegen.</strong> Er hält etwas.",
        sign: "- H. Brunner, zurzeit Portugal"
    },
    {
        id: "board_beep", tone: "white", pic: "ear",
        title: "Hört das noch jemand?",
        body: "Alle dreißig Sekunden. Ein Piep. Seit drei Tagen. Meine Kollegen sagen, da sei nichts. Mein Mann sagt, ich <strong>nicke im Schlaf</strong>.",
        sign: "- Frau Kirchner, 3. OG",
        replies: [["Ich hör's auch. Ich dachte, ich bin das.", "- Herr Petzold"]]
    },
    {
        id: "board_silence", tone: "white", pic: "ear",
        title: "Das Piepen ist weg",
        body: "Drei Tage lang alle dreißig Sekunden, und jetzt: nichts. Ich kann so nicht arbeiten. <strong>Ich zähle trotzdem mit.</strong>",
        sign: "- Frau Kirchner, 3. OG"
    },
    {
        id: "board_raccoon", tone: "green", pic: "raccoon",
        title: "Der Waschbär im Flur",
        body: "Er hat einen Donut gegessen, saß dabei ganz ruhig und hat sich danach <strong>die Hände gewaschen</strong>. Ich nenne keine Namen, aber das machen hier nicht alle.",
        sign: "- Die Reinigung"
    },
    {
        id: "board_cave", tone: "yellow", pic: "parcel",
        title: "Belegungsplan Höhle",
        body: "vormittags: kevin<br>mittags: kevin (wartung)<br>nachmittags: <strong>frei</strong>, bitte anklopfen (pappe)<br><br>wer fragt, welche höhle, kommt nicht rein",
        sign: "- die verwaltung"
    },
    {
        id: "board_techno", kind: "official", tone: "white", pic: "firstaid",
        dept: "Betriebsarzt",
        title: "Notfall oder Techno?",
        body: "Auf Wunsch der Geschäftsleitung eine Hilfe zur Unterscheidung:",
        items: ["Bitten Sie die Person, beide Arme zu heben. Bei Techno sind sie schon oben.", "Bitten Sie die Person zu lächeln. Bei Techno lächelt sie nicht.", "Schalten Sie die Musik aus und fragen Sie noch einmal."],
        foot: "Im Zweifel immer 112. Danach die Musik aus. - Betriebsarzt"
    },
    {
        id: "board_bucket", tone: "green", pic: "drip",
        title: "Der Mülleimer aus der Teeküche",
        body: "Er ist weg. Wir haben heute alles in den <strong>Blumenkübel</strong> getan. Hubert nimmt nur Kaffeesatz. Den Rest hat er uns zurückgegeben.",
        sign: "- 2. OG"
    },
    // The lunch hour
    {
        id: "board_sample", kind: "official", tone: "white", pic: "fridge",
        dept: "Vorzimmer der Geschäftsleitung",
        title: "Richtigstellung",
        body: "Im Kühlschrank der Teeküche stand ein Becher mit der Aufschrift 'Medizinische Stuhlprobe - Dr. Wichtig'. Dazu stellen wir fest:",
        items: ["Es handelt sich nicht um seine.", "Er wurde gefragt. Er hat lange überlegt.", "Er möchte den Befund trotzdem haben."],
        foot: "Von Genesungswünschen bitten wir abzusehen. - Vorzimmer"
    },
    {
        id: "board_culture", tone: "blue", pic: "tupper",
        title: "Meine Dose fehlt",
        body: "In der Teeküche standen fünf gleiche Dosen. In einer war ein <strong>Zuchtversuch</strong>, vier Jahre alt. Jemand hat ihn geöffnet. <br>Falls Sie seither Appetit auf Dunkelheit haben, rufen Sie mich bitte an.",
        sign: "- Dr. Brinkmann"
    },
    {
        id: "board_cod", kind: "official", tone: "white", pic: "extinguisher",
        dept: "Arbeitssicherheit",
        title: "Löschmittel in der Teeküche",
        body: "Der CO2-Löscher ist für brennende Flüssigkeiten und elektrische Anlagen zugelassen. <strong>Kabeljau</strong> steht nicht in der Norm.",
        items: ["Wir haben beim Institut nachgefragt.", "Das Institut hat nachgefragt, ob wir das ernst meinen.", "Kevin geht es gut. Er riecht noch."],
        foot: "Der Löscher ist leer, die Küche ist kalt. - Arbeitssicherheit"
    },
    {
        id: "board_chicken", tone: "yellow", pic: "microwave",
        title: "Zum Hähnchen",
        body: "Ich habe heute vier Kollegen warten lassen, um ein Hähnchen aufzutauen. Es ist jetzt aufgetaut. <strong>Es ist für Sonntag.</strong> Hat jemand ein Gefrierfach?",
        sign: "- Vertriebsleitung"
    },
    {
        id: "board_chili", tone: "cream", pic: "pot",
        title: "Der Chilitopf",
        body: "Wir haben ihn gespült. Zweimal. Dann haben wir ihn rausgestellt, und dann hat ihn jemand <strong>noch einmal</strong> rausgestellt, weiter weg.<br>Morgen gibt es etwas mit Deckel.",
        sign: "- Die Kantine"
    },
    {
        id: "board_gym", tone: "lilac", pic: "heat",
        title: "Pop-Up Gym: Danke fürs Mitmachen",
        body: "Bei 30 Grad haben elf Teilnehmende aufgegeben und zwei geweint. Der Trainer spricht von einem Durchbruch. <strong>Nächstes Mal 32.</strong>",
        sign: "- Sabine (Personalabteilung)"
    },
    {
        id: "board_page_214", tone: "white", pic: "book",
        title: "Gefunden: Seite 214",
        body: "Seite 214 eines Handbuchs, zu einem Flugzeug gefaltet, auf meiner Motorhaube. Darauf steht, wie man das Gerät <strong>ausschaltet</strong>. <br>Welches Gerät? Ich frage das nicht zum ersten Mal.",
        sign: "- Dr. Wichtig"
    },
    {
        id: "board_garage", tone: "white", pic: "sleep",
        title: "Tiefgarage, Mittag",
        body: "In einem Corsa lag ein Mann. Ich habe geklopft. Er hat <strong>'Ticket?'</strong> gesagt und weitergeschlafen. <br>Es geht ihm gut. Ich habe ihm die Handbremse angezogen.",
        sign: "- Wachdienst"
    },
    {
        id: "board_walnut", tone: "blue", pic: "kicker",
        title: "Der Kickerball",
        body: "Er wurde uns mitten im Spiel aus dem Feld genommen, ohne ein Wort. Wir spielen jetzt mit einer <strong>Walnuss</strong>. Sie zieht nach links. Wir haben das ins Training aufgenommen.",
        sign: "- Vertrieb"
    },
    {
        id: "board_ten_nil", tone: "blue", pic: "kicker",
        title: "Zum Ergebnis vom Kicker",
        body: "Es war ein Testspiel. Es gab keine Zeugen. <strong>Dieser Zettel ist kein Zeuge.</strong>",
        sign: "- Vertrieb",
        replies: [["10:0", "- Alle anderen"]]
    },
    {
        id: "board_low_e", tone: "lilac", pic: "music",
        title: "Mitbrummer gesucht",
        body: "Nach dem Diversity Lunch hat sich eine Gruppe gefunden. Wir treffen uns im Treppenhaus, wegen des Klangs. <br>Ein Herr aus der IT hat ein <strong>tiefes E</strong>. Vielleicht weiß er es nicht.",
        sign: "- Die Obertöne"
    },

    // ---------- What he can pin up himself: engine/board.js, OWN ----------
    {
        id: "own_passwords", kind: "own", t: "Etwas über Passwörter",
        title: "Passwörter",
        body: "Unter 31 Tastaturen in diesem Haus klebt ein Zettel. Ich habe nicht gesucht. <strong>Ich habe eine Tastatur getauscht und dann nicht mehr aufhören können.</strong>",
        replies: [["Meiner klebt nicht unter der Tastatur.", "- Frau Özdemir"], ["Nein. Er klebt am Monitor.", "- M."]]
    },
    {
        id: "own_restart", kind: "own", t: "Eine Frage zum Neustart",
        title: "Haben Sie es neu gestartet?",
        body: "Bitte beantworten Sie diese Frage ehrlich. Ich sehe es ohnehin. <strong>Der Rechner weiß, wann er geboren wurde.</strong>",
        replies: [["Ja.", "- Bernd (Vertrieb)"], ["Nein.", "- Bernd (Vertrieb), nach Rücksprache"]]
    },
    {
        id: "own_printer", kind: "own", t: "Die Wahrheit über den Drucker",
        title: "Der Drucker",
        body: "Er ist nicht kaputt. Er ist nicht beleidigt. Er ist <strong>leer</strong>. <br>Papier ist das Weiße aus dem Schrank, vor dem Sie gerade stehen.",
        replies: [["Welcher Schrank?", "- 2. OG"], ["Hab ihn aufgemacht. Da ist eine Kanne drin.", "- Egon"]]
    },
    {
        id: "own_corridor", kind: "own", t: "'Nur ganz kurz'",
        title: "'Nur ganz kurz'",
        body: "Wer mich im Flur mit <strong>'Nur ganz kurz'</strong> anspricht, bekommt eine Antwort. Nur ganz kurz: nein.",
        replies: [["Gilt das auch vor der Herrentoilette?", "- Björn (Marketing)"], ["Vor allem da.", "- M."]]
    },
    {
        id: "own_ticket", kind: "own", t: "Was ein Ticket ist",
        title: "Was ein Ticket ist",
        body: "Ein Zuruf ist kein Ticket. Eine Mail ist kein Ticket. Eine Tafel Schokolade ist kein Ticket, <strong>wird aber angenommen</strong>.",
        replies: [["Ist dieser Zettel ein Ticket?", "- R. Sonntag (Buchhaltung)"], ["Falls ja, bitte schließen. Er hängt über meinem.", "- Ronny (Vertrieb)"]]
    },
    {
        id: "own_window", kind: "own", t: "Ein Wartungsfenster ankündigen",
        title: "Wartungsfenster",
        body: "Heute zwischen 12 und 16 Uhr wird gewartet. In dieser Zeit kann es zu <strong>Einschränkungen meiner Erreichbarkeit</strong> kommen.",
        replies: [["Worauf wird gewartet?", "- 3. OG"], ["Auf Müller.", "- auch 3. OG"]]
    },
    {
        id: "own_figures", kind: "own", t: "Die IT in Zahlen",
        title: "Die IT in Zahlen",
        body: "Verfügbarkeit: 99,9 %<br>Zufriedenheit: 100 %<br><strong>Befragte: 1</strong>",
        replies: [["Stark. Bitte als Folie.", "- Dr. Wichtig"], ["Wer wurde befragt?", "- Betriebsrat"]]
    },
    {
        id: "own_tip", kind: "own", t: "Einen Sicherheitstipp",
        title: "Sicherheitstipp der Woche",
        body: "Sperren Sie Ihren Bildschirm, wenn Sie den Platz verlassen. <strong>Den Platz dürfen Sie weiterhin verlassen.</strong>",
        replies: [["Danke! Habe gesperrt. Wie geht er wieder auf?", "- Frau Plomp"], ["Hat sich erledigt. Es war der Bildschirm von Frau Kirchner.", "- Frau Plomp"]]
    },
    {
        id: "own_green", kind: "own", t: "Alles im Plan",
        title: "Status: grün",
        body: "Alle Systeme laufen. Alle Projekte sind im Plan. <strong>Der Plan wurde angepasst.</strong>",
        replies: [["Vorbildlich.", "- Dr. Wichtig"], ["Welcher Plan? Ich habe hier vier.", "- Projektbüro"]]
    },
    {
        id: "own_patience", kind: "own", t: "Ein Dankeschön",
        title: "Danke",
        body: "Die IT bedankt sich für Ihre Geduld. <strong>Weitere Geduld ist bestellt.</strong>",
        replies: [["Lieferzeit?", "- Einkauf"], ["Sechs bis acht Wochen. Farbe grau.", "- M."]]
    },
    {
        id: "own_enter", kind: "own", t: "Eine gefundene Taste",
        title: "Gefunden: eine Enter-Taste",
        body: "Lag vor dem Kopierer. Wer sie vermisst, erkennt es daran, dass seine Sätze <strong>nicht mehr aufhören</strong>",
        replies: [["ich glaube das ist meine ich hatte mich schon gewundert warum seit gestern alles in einer zeile steht und der kunde nicht mehr antwortet", "- ronny"], ["Danke.<br>Sie sitzt<br>wieder.", "- Ronny"]]
    },
    {
        id: "own_evening", kind: "own", t: "Eine Vermisstenanzeige",
        title: "Vermisst: Feierabend",
        body: "Zuletzt gesehen gegen 16:30 Uhr am Ausgang. <strong>Hört auf keinen Namen.</strong> Hinweise bitte an Tisch 1, 2. OG.",
        replies: [["Bei uns war er dieses Jahr einmal.", "- Kundenbetreuung"], ["Steht unten und raucht.", "- Egon"]]
    },
    {
        id: "own_swap", kind: "own", t: "Ein Tauschgeschäft",
        title: "Tausche",
        body: "Biete drei Videokonferenzen, eine davon mit Kamerapflicht. Suche <strong>ein belegtes Brötchen</strong>. Auch einzeln.",
        replies: [["Hätte eins. Fisch.", "- Bernd"], ["Ich behalte die Konferenzen.", "- M."]]
    },
    {
        id: "own_haiku", kind: "own", t: "Ein Gedicht",
        title: "Haiku, zweiter Stock",
        body: "<em>Kabel unterm Tisch.<br>Niemand weiß, wohin es führt.<br>Bitte nicht dran ziehn.</em>",
        replies: [["hab gezogen", "- kevin"], ["Ach, <strong>deshalb</strong>.", "- Buchhaltung"]]
    },
    {
        id: "own_hubert", kind: "own", t: "Etwas über den Ficus",
        title: "Hubert",
        body: "Der Ficus im 2. OG bekommt mehr Zuspruch als ich. Er wird gegrüßt. Er wird gegossen. <strong>Ich bitte um Gleichbehandlung.</strong>",
        replies: [["Er hört besser zu.", "- Chantal"], ["Habe Müller heute gegrüßt und gegossen. Er hat nur eins davon gut aufgenommen.", "- Gabi"]]
    },
    {
        id: "own_under_desk", kind: "own", t: "Etwas über Kabel",
        title: "Unter Ihrem Tisch",
        body: "Ich war heute unter vierzehn Schreibtischen. Da unten wird gelebt. <strong>Wer seinen Keks vermisst: Er gehört jetzt jemand anderem.</strong>",
        replies: [["War er noch gut?", "- Ronny (Vertrieb)"], ["Er hat Familie.", "- M."]]
    },
    {
        id: "own_take_back", kind: "own", t: "Eine Richtigstellung",
        title: "Richtigstellung",
        body: "Ich habe neulich gesagt: 'Das haben wir gleich.' <strong>Das 'gleich' nehme ich zurück.</strong>",
        replies: [["Und das 'wir'?", "- Frau Plomp"], ["Das auch.", "- M."]]
    },
    {
        id: "own_update", kind: "own", t: "Zum nächsten Update",
        title: "Das Update",
        body: "Ja, schon wieder eins. Nein, ich denke mir das nicht aus. <strong>Ich erfahre es aus demselben Fenster wie Sie.</strong>",
        replies: [["Ich klicke immer auf 'Später'.", "- 3. OG"], ["Ich weiß. 411-mal.", "- M."]]
    },
    {
        id: "own_shared_screen", kind: "own", t: "Was alle sehen können",
        title: "Bildschirm teilen",
        body: "Wenn Sie Ihren Bildschirm teilen, sehen wir ihn. Den ganzen. Auch den Reiter ganz links. <strong>Viel Freude mit dem Wohnmobil.</strong>",
        replies: [["Das ist für einen Freund.", "- Markus"], ["Wir haben abgestimmt. Nimm das mit der Markise.", "- Vertrieb"]]
    },
    {
        id: "own_lunch", kind: "own", t: "Über die Mittagspause",
        title: "Mittagspause",
        body: "Ich esse gerade. <strong>Das Brot ist kein Headset.</strong> Sie können mich darüber nicht erreichen.",
        replies: [["Und wenn es dringend ist?", "- Björn (Marketing)"], ["Dann kaue ich schneller.", "- M."]]
    },
    {
        id: "own_walk_by", kind: "own", t: "Einen neuen Service",
        title: "Neu: Beratung im Vorbeigehen",
        body: "Die IT berät Sie ab sofort im Vorbeigehen. <strong>Bitte bleiben Sie dabei nicht stehen.</strong>",
        replies: [["Bin dreimal vorbeigegangen. Sehr hilfreich.", "- Dr. Wichtig"], ["Ich war gar nicht da.", "- M."]]
    },
    {
        id: "own_report", kind: "own", t: "Den Monatsbericht",
        title: "Monatsbericht der IT",
        body: "Eingegangene Anfragen: 212.<br>Erledigte Anfragen: 212.<br><strong>Davon durch uns: einige.</strong>",
        replies: [["Klare Zahlen. Weiter so.", "- Dr. Wichtig"], ["Was ist 'einige' in Stück?", "- E. Elster"]]
    },
    {
        id: "own_welcome", kind: "own", t: "Einen Gruß an die Neuen",
        title: "Willkommen im Haus!",
        body: "Ihr Zugang ist beantragt, Ihr Rechner ist bestellt, und Ihr Stuhl ist unterwegs. <strong>Fühlen Sie sich wie zu Hause.</strong>",
        replies: [["Ich stehe seit acht Tagen.", "- der Neue"], ["Das ist unser STEHKONZEPT! 💕", "- Chantal"]]
    },
    {
        id: "own_vision", kind: "own", t: "Unsere Vision",
        title: "Die Vision der IT",
        body: "Unsichtbar sein. <strong>Auf dem Weg dorthin bitten wir um weniger Anrufe.</strong>",
        replies: [["Stark. Das gehört auf ein Plakat.", "- Dr. Wichtig"], ["Hängt schon. Man sieht es nur nicht.", "- M."]]
    },
    {
        id: "own_praise", kind: "own", t: "Ein Lob an alle",
        title: "Ein Lob",
        body: "Seit neun Tagen hat niemand ein Heißgetränk in eine Tastatur gegossen. <strong>Das ist Hausrekord.</strong>",
        replies: [["Zählt Suppe?", "- 1. OG"], ["Seit null Tagen.", "- M."]]
    },
    {
        id: "own_lonely_plug", kind: "own", t: "Eine Kontaktanzeige",
        title: "Einsames Netzteil sucht",
        body: "19 Volt, gepflegt, langes Kabel, sucht passendes Gerät. <strong>Frühere Verbindungen unbekannt.</strong>",
        replies: [["Hätte ein Gerät ohne Netzteil. Es ist etwas schüchtern.", "- H. Kunz (Lager)"], ["Treffen war heute. Es hat gefunkt. Ich habe gelöscht.", "- M."]]
    },
    {
        id: "own_riddle", kind: "own", t: "Ein Rätsel",
        title: "Rätsel",
        body: "Ich bin an, wenn ich aus sein soll. Kommt der Chef herein, gehe ich aus. <strong>Was bin ich?</strong>",
        replies: [["Der Beamer!", "- Frau Özdemir"], ["ich", "- kevin"]]
    },
    {
        id: "own_forecast", kind: "own", t: "Einen Blick in die Zukunft",
        title: "Horoskop der IT",
        body: "<strong>Drucker:</strong> Meiden Sie heute Papier.<br><strong>Router:</strong> Eine alte Verbindung meldet sich.<br><strong>Müller:</strong> Sie werden gleich angesprochen.",
        replies: [["Du, Müller, stimmt das?", "- 2. OG"], ["Ja.", "- M."]]
    },
    {
        id: "own_museum", kind: "own", t: "Eine Ausstellung",
        title: "Neu in meiner Schublade",
        body: "Sieben Generationen Ladekabel, eine Kugel aus einer Maus und ein Stecker, zu dem es nie eine Dose gab. <strong>Eintritt: ein Keks.</strong>",
        replies: [["Sehr bewegend. Besonders die Kugel.", "- Frau Kirchner"], ["Elf Kekse. Nächste Woche öffnet der Museumsshop.", "- M."]]
    },
    {
        id: "own_dictionary", kind: "own", t: "Ein kleines Wörterbuch",
        title: "IT für Anfänger",
        body: "'Geht nicht': nicht eingesteckt.<br>'Ging gestern noch': ging nie.<br>'Ich hab nichts gemacht': <strong>Kevin.</strong>",
        replies: [["ey", "- kevin"], ["Was heißt 'dringend'?", "- 1. OG"]]
    },

    // ---------- The lists: engine/board.js, LISTS ----------
    {
        id: "list_cake", kind: "list", tone: "white", pic: "cake",
        title: "Kuchenliste",
        body: "Wer bringt was mit? Bitte leserlich.",
        names: ["Gabi: Marmorkuchen", "Ronny: Cola", "Frau Elster: eine Quittung", "Markus: gute Energie"],
        opts: [
            { t: "Dich eintragen", line: "Müller: Kuchen (gekauft)", after: ["Gekauft ist kein Kuchen. Gekauft ist ein Beleg. Bitte einreichen.", "- E. Elster"] },
            { t: "Kevin eintragen", line: "Kevin: Torte, dreistöckig", after: ["dreistöckig??? ich hab einen wasserkocher", "- kevin"] },
            { t: "Den Chef eintragen", line: "Dr. Wichtig: macht den Abwasch", after: ["Er hat gefragt, wo die Küche ist. Er meint es ernst.", "- Gabi"] }
        ]
    },
    {
        id: "list_move", kind: "list", tone: "yellow", pic: "sofa",
        title: "Umzugshilfe gesucht",
        body: "Samstag, vierter Stock, kein Aufzug. Es gibt ein Klavier. Es gibt auch Pizza.",
        names: ["Ronny (nur Pizza)", "Torben (nur moralisch)"],
        opts: [
            { t: "Dich eintragen", line: "Müller (bis das Klavier kommt)", after: ["Das Klavier kommt zuerst.", "- H. Bergmann (Controlling)"] },
            { t: "Markus eintragen", line: "Markus (kann heben, sagt er täglich)", after: ["Bro, ich hab Schulter. Seit gerade eben.", "- Markus"] },
            { t: "Das Klavier eintragen", line: "Das Klavier (kommt allein)", after: ["Es ist jetzt die einzige feste Zusage. Danke dafür.", "- H. Bergmann"] }
        ]
    },
    {
        id: "list_tennis", kind: "list", tone: "green", pic: "ball",
        title: "Tischtennis-Turnier",
        body: "Einzel, im Keller, zwischen den Feuerlöschern. Setzliste:",
        names: ["1. Frau Sonntag", "2. Frau Sonntag (linke Hand)", "3. Bernd", "4. Der Kollege vom Wachdienst (schläft im Stehen)"],
        opts: [
            { t: "Dich eintragen", line: "5. Müller", after: ["Erste Runde: Sonntag gegen Müller. 11:0. Er hat sich sehr nett bedankt.", "- Turnierleitung"] },
            { t: "Dr. Brinkmann eintragen", line: "5. Dr. Brinkmann", after: ["Ich habe zugesagt. Ich bringe meinen eigenen Ball. Er ist vier Jahre alt und <strong>wächst</strong>.", "- Dr. Brinkmann"] },
            { t: "Den Chef eintragen", line: "5. Dr. Wichtig (gewinnt)", after: ["Er hat gewonnen. Gespielt hat er nicht.", "- Turnierleitung"] }
        ]
    },
    {
        id: "list_firstaid", kind: "list", tone: "white", pic: "firstaid",
        title: "Ersthelfer gesucht",
        body: "Pro Etage brauchen wir jemanden. Der Kurs dauert zwei Tage und enthält eine Puppe.",
        names: ["EG: Gabi", "1. OG: Frau Sonntag", "3. OG: Herr Petzold (kann kein Blut sehen)"],
        opts: [
            { t: "Dich eintragen", line: "2. OG: Müller", after: ["Sehr gut! Sie wissen ja schon: aus, warten, wieder an.", "- Arbeitssicherheit"] },
            { t: "Kevin eintragen", line: "2. OG: Kevin (fällt oft um, kennt den Ablauf)", after: ["ich hab die puppe mit nach hause genommen. sie hat jetzt einen namen", "- kevin"] },
            { t: "Die Bedingungen nennen", line: "2. OG: Hilfe nur mit Ticketnummer", after: ["Wer hat das geschrieben? Ich habe hier jemanden liegen, der sucht seine Nummer.", "- Arbeitssicherheit"] }
        ]
    },
    {
        id: "list_lottery", kind: "list", tone: "cream", pic: "coin",
        title: "Tippgemeinschaft",
        body: "Jeden Freitag, Einsatz 5 Euro. Elf Jahre, kein Gewinn. Aber die Vorstellung, an einem Montag geschlossen zu kündigen, hält uns am Leben.",
        names: ["Zwölf Kollegen, siehe Rückseite"],
        opts: [
            { t: "Dich eintragen", line: "Müller, 5 Euro", after: ["Wir sind jetzt dreizehn. Das war's dann mit dem Glück.", "- Die Zwölf"] },
            { t: "Frau Elster eintragen", line: "Frau Elster, 5 Euro, gegen Beleg", after: ["Ich habe die Wahrscheinlichkeit ausgerechnet. Drei Kollegen haben geweint.", "- E. Elster"] },
            { t: "Die Server eintragen", line: "Rack 3 (tippt seine Fehlercodes)", after: ["Vier Richtige!!! ELF JAHRE, und dann ein <strong>Schrank</strong>.", "- Die Zwölf"] }
        ]
    },
    {
        id: "list_outing", kind: "list", tone: "blue", pic: "compass",
        title: "Betriebsausflug: Ihre Vorschläge",
        body: "Bitte tragen Sie sich ein. Es wird demokratisch entschieden.",
        names: ["Kegeln: 3 Stimmen", "Kletterpark: 1 Stimme (Markus)", "Zu Hause bleiben: 28 Stimmen"],
        opts: [
            { t: "Für zu Hause stimmen", line: "Zu Hause bleiben: 29 Stimmen", after: ["Das Ergebnis steht fest: Kletterpark.", "- Personalabteilung"] },
            { t: "Den Serverraum vorschlagen", line: "Serverraum, Führung durch Kevin", after: ["Elf Anmeldungen. Alle fragen, ob es dort kühl ist.", "- Personalabteilung"] },
            { t: "'Ohne den Chef' schreiben", line: "Egal wohin, aber ohne den Chef", after: ["Verstehe ich gut. Ich habe auch zugestimmt. Wen meinen Sie?", "- Dr. Wichtig"] }
        ]
    },
    {
        id: "list_coffee_duty", kind: "list", tone: "cream", pic: "beans",
        title: "Kaffeedienst",
        body: "Wer kocht wann? Bitte eintragen, nicht nur lesen.",
        names: ["Frühschicht: Gabi", "Spätschicht: auch Gabi"],
        opts: [
            { t: "Dich eintragen", line: "Dazwischen: Müller", after: ["Er ist sehr stark geworden. Im dritten Stock blinzelt keiner mehr.", "- Gabi"] },
            { t: "Egon eintragen", line: "Dazwischen: Egon (im Eimer)", after: ["Passt mehr rein.", "- Egon"] },
            { t: "Den Automaten eintragen", line: "Dazwischen: der Automat", after: ["Wir haben ihn gefragt. Er zeigt: 'MAYBE'.", "- 2. OG"] }
        ]
    },
    {
        id: "list_room_name", kind: "list", tone: "blue", pic: "door",
        title: "Konferenzraum C braucht einen Namen",
        body: "Ihre Vorschläge bitte hier. Der schönste gewinnt.",
        names: ["Synergia (Chantal)", "Raum C (Petzold)", "Besenkammer, war's ja mal (Egon)"],
        opts: [
            { t: "'Raum Müller' vorschlagen", line: "Raum Müller", after: ["Angenommen. Sie sind ab sofort ausgebucht.", "- Raumplanung"] },
            { t: "'Raum Kevin' vorschlagen", line: "Raum Kevin", after: ["in raum kevin gibts keinen empfang. passt also", "- kevin"] },
            { t: "'Raum ohne Meetings' vorschlagen", line: "Raum ohne Meetings", after: ["Ein wunderbarer Gedanke. Wir besprechen ihn dort in großer Runde.", "- Dr. Wichtig"] }
        ]
    },
    {
        id: "list_blood", kind: "list", tone: "white", pic: "drip",
        title: "Blutspende im Foyer",
        body: "Es dauert zehn Minuten, und es gibt danach ein Käsebrötchen.",
        names: ["Frau Sonntag (zweimal)", "Ronny (nur Brötchen)", "Herr Petzold (zählt mit)"],
        opts: [
            { t: "Dich eintragen", line: "Müller", after: ["Ihr Blut ist in Ordnung. Das ganze Labor ist seitdem hellwach.", "- Ihr Blutspendedienst"] },
            { t: "Den Chef eintragen", line: "Dr. Wichtig (blau)", after: ["Er möchte wissen, ob er es mit Zinsen zurückbekommt.", "- Gabi"] },
            { t: "Rack 3 eintragen", line: "Rack 3 (Kühlflüssigkeit)", after: ["Der Spender 'Rack 3' möge sich bitte <strong>dringend</strong> bei uns melden.", "- Ihr Blutspendedienst"] }
        ]
    },
    {
        id: "list_chess", kind: "list", tone: "grey", pic: "chart",
        title: "Schachpartie, öffentlich",
        body: "Weiß ist am Zug. Jeder darf einmal.",
        names: ["1. e4 (Torben)", "1. ... e5 (Frau Elster)", "Springer fehlt (Pausenraum)"],
        opts: [
            { t: "Einen ordentlichen Zug machen", line: "2. Sf3 (Müller)", after: ["Mit welchem Springer? Der ist doch weg.", "- Torben (Controlling)"] },
            { t: "Für Kevin ziehen", line: "2. Turm auf Kühlschrank (Kevin)", after: ["schach", "- kevin"] },
            { t: "Für Weiß aufgeben", line: "Weiß gibt auf.", after: ["Zur Kenntnis genommen. Ich buche den König aus.", "- E. Elster"] }
        ]
    },
    {
        id: "list_talent", kind: "list", tone: "lilac", pic: "mic",
        title: "Talentabend im Pausenraum",
        body: "Jeder kann etwas. Bitte eintragen, was.",
        names: ["Frau Sonntag: Kopfrechnen", "Gabi: erkennt jeden am Niesen", "Björn: er selbst"],
        opts: [
            { t: "Dich eintragen", line: "Müller: repariert Dinge durch Danebenstehen", after: ["Zugabe! Mein Drucker geht seitdem auch.", "- Frau Plomp"] },
            { t: "Frau Elster eintragen", line: "Frau Elster: liest Mahnungen vor", after: ["Nach der zweiten Strophe haben drei Zuschauer bezahlt.", "- das Publikum"] },
            { t: "Den Kopierer eintragen", line: "Kopierer 3. OG: Schlagzeug", after: ["Stehender Applaus. Er klemmt seitdem vor Rührung.", "- 3. OG"] }
        ]
    },
    {
        id: "list_station", kind: "list", tone: "green", pic: "car",
        title: "Wer nimmt wen mit zum Bahnhof?",
        body: "Bitte dazuschreiben, wie viele Plätze frei sind.",
        names: ["Markus: 3 Plätze, redet", "Frau Plomp: 2 Plätze, redet nicht"],
        opts: [
            { t: "Dich eintragen", line: "Müller: fährt mit, schläft", after: ["Er ist die Runde dreimal mitgefahren. Wir wollten ihn nicht wecken.", "- Frau Plomp"] },
            { t: "Den Chef eintragen", line: "Dr. Wichtig: 1 Platz", after: ["Gern. Er ist für meine Tasche.", "- Dr. Wichtig"] },
            { t: "Eine Schubkarre anbieten", line: "Schubkarre: 2 Plätze, offen", after: ["Abfahrt war pünktlich. Das hatte ich seit Jahren nicht.", "- Frau Kirchner"] }
        ]
    },
    {
        id: "list_dish", kind: "list", tone: "yellow", pic: "pot",
        title: "Wunschgerichte für die Kantine",
        body: "Wir hören zu. Wir kochen dann, was da ist.",
        names: ["Schnitzel (27 Stimmen)", "Weniger Gurke (41 Stimmen)"],
        opts: [
            { t: "Deinen Wunsch eintragen", line: "Pizza (Müller)", after: ["Steht auf der Karte! Der Boden ist aus Gurke.", "- Kantine"] },
            { t: "Für Markus eintragen", line: "Eiweiß (Markus)", after: ["Endlich denkt hier mal einer mit, Bro.", "- Markus"] },
            { t: "'Etwas Warmes' wünschen", line: "Etwas Warmes", after: ["Ihr Zettel hängt jetzt über dem Herd. Er ist schon ganz warm.", "- Kantine"] }
        ]
    },
    {
        id: "list_bike", kind: "list", tone: "white", pic: "key",
        title: "Dienstfahrrad: Ausleihe",
        body: "Bitte Name und Ziel eintragen. Es hat wieder zwei Reifen.",
        names: ["Ronny: Kundentermin (geschoben)", "Herr Kunz: Probefahrt im Lager (Regal 7)"],
        opts: [
            { t: "Dich eintragen", line: "Müller: Außendienst", after: ["Kilometerstand: 0,4. Im Korb: Krümel. Bitte benennen Sie den Außendienst.", "- E. Elster"] },
            { t: "Den Chef eintragen", line: "Dr. Wichtig: repräsentativ", after: ["Er hat sich hinten draufgesetzt und wartet.", "- Gabi"] },
            { t: "Dem Fahrrad freigeben", line: "Das Fahrrad hat heute frei", after: ["Das unterstützen wir ausdrücklich.", "- Betriebsrat"] }
        ]
    },
    {
        id: "list_film", kind: "list", tone: "grey", pic: "camera",
        title: "Filmabend im Schulungsraum",
        body: "Was wollen wir sehen? Popcorn bringt jeder selbst mit.",
        names: ["Etwas mit Pferden (Frau Kirchner)", "Sicherheitsunterweisung, Langfassung (Petzold)"],
        opts: [
            { t: "Deinen Wunsch eintragen", line: "Etwas ohne Computer (Müller)", after: ["Geht leider nicht. Der Beamer hängt an einem.", "- Schulungsraum"] },
            { t: "Für Markus eintragen", line: "'Der Abschluss', mit Markus in der Hauptrolle", after: ["Den gibt es wirklich. Vier Stunden. Hab ihn auf dem Handy.", "- Markus"] },
            { t: "Die Aufzugskamera vorschlagen", line: "Aufzugskamera, das Beste aus einem Jahr", after: ["Volles Haus. Viele haben sich selbst erkannt und sind früher gegangen.", "- Schulungsraum"] }
        ]
    },
    {
        id: "list_drill", kind: "list", tone: "pink", pic: "extinguisher",
        title: "Darsteller für die Räumungsübung",
        body: "Wir möchten es diesmal lebensnah.",
        names: ["Verletzter: Ronny (muss dann nicht laufen)", "Sammelstelle: Frau Elster (mit Liste)"],
        opts: [
            { t: "Dich eintragen", line: "Retter: Müller", after: ["Zuerst hat er einen Server rausgetragen. Wir üben das noch mal.", "- Brandschutz"] },
            { t: "Kevin eintragen", line: "Rauch: Kevin", after: ["hab schon geübt. ihr könnt die fenster wieder zumachen", "- kevin"] },
            { t: "Den Chef eintragen", line: "Feuer: Dr. Wichtig", after: ["Endlich eine Rolle mit Ausstrahlung. Ich sage zu.", "- Dr. Wichtig"] }
        ]
    },
    {
        id: "list_jubilee", kind: "list", tone: "cream", pic: "trophy",
        title: "Geschenk für Frau Sonntag (25 Jahre)",
        body: "Ideen bitte hier. Sie liest hier nicht mit.",
        names: ["Blumen", "Ein Taschenrechner", "Bitte keinen Taschenrechner. - R. Sonntag"],
        opts: [
            { t: "Eine Karte vorschlagen", line: "Eine Karte mit allen Unterschriften", after: ["Das ist lieb. Es sind 139. Eine fehlt.", "- R. Sonntag"] },
            { t: "Etwas von Kevin vorschlagen", line: "Ein Telefon, von Kevin selbst gebaut", after: ["es kann schon klingeln. aufhören übt es noch", "- kevin"] },
            { t: "Einen freien Tag vorschlagen", line: "Einen freien Tag", after: ["Oh. Das wäre schön.", "- R. Sonntag"] }
        ]
    },
    {
        id: "list_tools", kind: "list", tone: "yellow", pic: "tools",
        title: "Wer hat was von mir?",
        body: "Ich frag nur. Es passiert keinem was. Egon.",
        names: ["Säge: Kantine", "Wasserwaage: Petzold (täglich)", "Brecheisen: Vertrieb (kein Kommentar)"],
        opts: [
            { t: "Dich eintragen", line: "Seitenschneider: Müller", after: ["Den such ich seit drei Jahren. Behalt ihn, Jung. Bist der Erste, der es zugibt.", "- Egon"] },
            { t: "Frau Elster eintragen", line: "Hammer: Frau Elster", after: ["Er liegt neben dem Locher. Der Locher gibt sich seitdem mehr Mühe.", "- E. Elster"] },
            { t: "Egon selbst eintragen", line: "Egon: wird von allen gebraucht", after: ["Jo.", "- Egon"] }
        ]
    },
    {
        id: "list_chair_race", kind: "list", tone: "blue", pic: "chair",
        title: "Großer Preis vom dritten Stock",
        body: "Bürostuhlrennen. Start am Kopierer, Ziel ist die Wand.",
        names: ["Bahn 1: Björn", "Bahn 2: Torben (mit Rückspiegel)"],
        opts: [
            { t: "Dich eintragen", line: "Bahn 3: Müller", after: ["Zweiter Platz. Er hat unterwegs zwei Tickets angenommen.", "- Rennleitung"] },
            { t: "Frau Elster eintragen", line: "Bahn 3: Frau Elster", after: ["Leider disqualifiziert. Sie ist gegangen. Und war schneller.", "- Rennleitung"] },
            { t: "Einen leeren Stuhl eintragen", line: "Bahn 3: ein leerer Stuhl", after: ["Er hat gewonnen. Wir möchten nicht darüber sprechen.", "- Rennleitung"] }
        ]
    },
    {
        id: "list_first_names", kind: "list", tone: "pink", pic: "handshake",
        title: "Wir duzen uns!",
        body: "Wer mitmacht, trägt sich ein. Ab dann gilt es.",
        names: ["Gabi", "Egon (hab ich nie anders gemacht)", "Nein. - E. Elster"],
        opts: [
            { t: "Dich eintragen", line: "Müller", after: ["Schön! Wie heißt du eigentlich mit Vornamen?", "- Gabi"] },
            { t: "Den Chef eintragen", line: "Dr. Wichtig", after: ["Einverstanden. Es heißt dann: Du, Herr Doktor.", "- Dr. Wichtig"] },
            { t: "H.A.L.G.E.R.D. eintragen", line: "H.A.L.G.E.R.D.", after: ["Anrede geändert. Hallo, Nutzer 4. Du hast 31 offene Fenster.", "- H.A.L.G.E.R.D."] }
        ]
    },

    // ---------- The quarrels of a week: engine/board.js, SAGAS ----------
    {
        id: "saga_ban", kind: "official", tone: "white",
        dept: "Facility Management",
        title: "Zettelverbot",
        body: "Das Anbringen von Zetteln an diesem Brett ist <strong>untersagt</strong>. Ausgenommen sind genehmigte Zettel.",
        foot: "Aushang Nr. 1",
        replies: [
            ["Ist dieser Zettel genehmigt?", "- Petzold (QS)"],
            ["Ja. Die Genehmigung hängt darunter.", "- Facility Management"],
            ["Darunter hängt nichts. Wir haben ihn abgenommen und nachgesehen. Jetzt ist da ein <strong>Loch</strong>.", "- 3. OG"],
            ["Das Loch ist auch nicht genehmigt.", "- Facility Management"]
        ]
    },
    {
        id: "saga_heating", tone: "yellow", pic: "thermostat",
        title: "Heizung 3. OG",
        body: "Bitte auf <strong>3</strong> lassen. Danke!",
        sign: "- Fensterplatz",
        replies: [
            ["5.", "- Türplatz"],
            ["Wir sind hier nicht in den Tropen. 3!!", "- Fensterplatz"],
            ["Hab mir den Regler mal angeguckt. Der ist nirgends angeschlossen. War er nie.", "- Egon"],
            ["Seit ich das weiß, ist mir kalt.", "- Türplatz"]
        ]
    },
    {
        id: "saga_spoons", tone: "blue",
        title: "Kaffeelöffel",
        body: "Bei der letzten Zählung waren es 24. Heute sind es <strong>drei</strong>. Bitte zurückbringen, es wird nicht gefragt.",
        sign: "- Gabi (Empfang)",
        replies: [
            ["Heute: zwei.", "- Gabi"],
            ["Heute: fünf. Einer davon hat ein <strong>Wappen</strong>. Der gehört uns nicht.", "- Gabi"],
            ["Das ist meiner. Ein Erbstück. Bitte diskret behandeln.", "- 5. OG"],
            ["Heute: null. Dafür 31 Gabeln. Ich höre auf zu zählen.", "- Gabi"]
        ]
    },
    {
        id: "saga_chair", tone: "green", pic: "chair",
        title: "Mein Stuhl",
        body: "Jemand hat meinen Stuhl verstellt. Er war <strong>genau richtig</strong>. Bitte so zurückstellen, wie er war.",
        sign: "- Frau Kirchner (3. OG)",
        replies: [
            ["Wie war er denn?", "- 3. OG, hinten"],
            ["Genau richtig.", "- Frau Kirchner"],
            ["Hab nachgeguckt. Der Hebel hat drei Stellungen: hoch, runter und kaputt. Er steht auf kaputt.", "- Egon"],
            ["Dann war es das. Bitte so lassen.", "- Frau Kirchner"]
        ]
    },
    {
        id: "saga_biscuits", kind: "official", tone: "cream", pic: "cookie",
        dept: "Raumplanung",
        title: "Kekse in Konferenzraum B",
        body: "Die Kekse auf dem Tisch sind <strong>nur für Besucher</strong>.",
        foot: "Besucher ist, wer sich am Empfang einträgt.",
        replies: [
            ["bin zu besuch. aus dem zweiten", "- kevin"],
            ["Heute 64 Einträge im Besucherbuch. Alle arbeiten hier. Grund des Besuchs: 'Keks'.", "- Gabi (Empfang)"],
            ["Die Kekse sind ab sofort nur noch für Kunden.", "- Raumplanung"],
            ["Heute wollte wirklich mal ein Kunde einen. Der Teller war leer, und daneben saß Kevin.", "- Markus"]
        ]
    },
    {
        id: "saga_quietly", tone: "white", pic: "door",
        title: "Bitte!",
        body: "Bitte die Tür <strong>liese</strong> schließen.",
        sign: "- 3. OG",
        replies: [
            ["leise.", "- Petzold (QS)"],
            ["Wer ist Liese?", "- 1. OG"],
            ["Ich. Und ich schließe sie immer.", "- Liese (Archiv)"],
            ["Danke, Liese. Dann war der Zettel ja richtig.", "- 3. OG"]
        ]
    },

    // ---------- The theme weeks: three of six a week (engine/board.js THEMED) ----------
    {
        id: "theme_visit_greeting", tone: "yellow",
        title: "Statistik",
        body: "Ich habe heute <strong>47 Personen</strong> gegrüßt. Zurückgegrüßt haben neun. Eine davon war ein Aufsteller.",
        sign: "- Frau Kirchner, 3. OG",
        replies: [["Der Aufsteller war ich. Ich stand nur still.", "- Vertrieb"]]
    },
    {
        id: "theme_visit_bet", tone: "green", pic: "coin",
        title: "Wer ist die Zentrale?",
        body: "Einsatz ein Euro, die Kasse steht am Empfang. Bitte nicht auf Dr. Wichtig setzen. Er hat schon <strong>auf sich selbst</strong> gesetzt.",
        sign: "- Kevin (IT)",
        replies: [["Ich setze auf den Briefträger. Er kommt jeden Tag und sagt nie, warum.", "- 2. OG"], ["Zwei Euro auf die Zimmerpflanze. Die ist neu.", "- Egon"]]
    },
    {
        id: "theme_visit_card", tone: "pink",
        title: "Die Karte",
        body: "Wer hat die <strong>Karte</strong> aus dem Blumenstrauß genommen? Da stand drauf, für wen er ist.",
        sign: "- Gabi (Empfang)",
        replies: [["Da stand 'Für'. Mehr nicht. Ich habe sie geschrieben.", "- Vorzimmer, 5. OG"]]
    },
    {
        id: "theme_visit_wording", kind: "official", tone: "white",
        dept: "Büro der Geschäftsleitung",
        title: "Sprachregelung",
        body: "Auf die Frage, was GlobalCorp herstellt, antworten Sie bitte:",
        items: ["'Eine ganze Menge.'", "'Das würde jetzt zu weit führen.'", "'Fragen Sie gern im dritten Stock.'"],
        foot: "Der dritte Stock antwortet bitte: 'Fragen Sie gern im Vertrieb.'"
    },
    {
        id: "theme_visit_badge", tone: "blue", pic: "badge",
        title: "Besucherschild",
        body: "Ich habe versehentlich zwei Stunden lang ein <strong>Besucherschild</strong> getragen. Kaffee am Platz, Tür aufgehalten, dreimal 'Schön, dass Sie da sind'. Ich arbeite hier seit vierzehn Jahren. Ich behalte das Schild.",
        sign: "- 1. OG",
        replies: [["Welche Farbe?", "- Die gesamte 2. Etage"]]
    },
    {
        id: "theme_visit_handshake", tone: "yellow", pic: "handshake",
        title: "Händeschütteln",
        body: "Dr. Wichtig hat heute früh beim Üben auch dem Kleiderständer die Hand gegeben. Sie haben sich <strong>gut verstanden</strong>.",
        sign: "- Vorzimmer, 5. OG",
        replies: [["Auf der Weihnachtsfeier haben die zwei auch schon getanzt.", "- Gabi"]]
    },
    {
        id: "theme_audit_punch", tone: "white", pic: "punch",
        title: "Locher",
        body: "An die Prüfer: Der Locher ist <strong>privat</strong>. Die Löcher gehören der Firma.",
        sign: "- Buchhaltung, 1. OG",
        replies: [["Vermerkt.", "- N. (Bleistift, sehr gerade)"]]
    },
    {
        id: "theme_audit_weich", tone: "yellow",
        title: "Frage zu Herrn Weich",
        body: "Herr Weich hat sich gestern bei mir <strong>entschuldigt</strong>, bevor er die Schublade aufgemacht hat. Da habe ich ihm gesagt, wo der Rest liegt. Ist das seine Methode?",
        sign: "- Frau Kirchner, 3. OG",
        replies: [["Ja.", "- 3. OG"], ["Nein, ich bin so. Es tut mir leid.", "- W."]]
    },
    {
        id: "theme_audit_gift", tone: "green", pic: "piggy",
        title: "Abschiedsgeschenk",
        body: "Wir sammeln für ein Geschenk an die Prüfer. Obergrenze <strong>fünf Euro</strong>, sonst ist es Bestechung. Untergrenze auch fünf Euro, sonst ist es beleidigend.",
        sign: "- Gabi (Empfang)",
        replies: [["Bitte mit Quittung.", "- N."]]
    },
    {
        id: "theme_audit_leaflet", kind: "official", tone: "white",
        dept: "Büro der Geschäftsleitung",
        title: "Merkblatt: Prüfer im Haus",
        body: "Im Gespräch bitte vermeiden:",
        items: ["'Eigentlich.'", "'Das machen wir schon immer so.'", "'Das war vor meiner Zeit', sofern Sie Dr. Wichtig sind."],
        foot: "Nach dem Lesen hängen lassen. Herr Weich hat es schon gelesen."
    },
    {
        id: "theme_audit_pencil", tone: "blue", pic: "pen",
        title: "Mein Bleistift",
        body: "Frau Nagel hat sich meinen Bleistift geliehen und ihn <strong>gespitzt</strong> zurückgegeben. Dazu ein Zettel: 'Geht doch.' Seitdem räume ich auf.",
        sign: "- Projektbüro",
        replies: [["Meinen hat sie behalten. Er war kürzer als angegeben.", "- Vertrieb"]]
    },
    {
        id: "theme_audit_wanted", tone: "pink",
        title: "Suche",
        body: "Suche jemanden, der sich <strong>an nichts erinnert</strong>. Gern auch halbtags. Nur heute.",
        sign: "- 5. OG",
        replies: [["Worum ging es?", "- Egon"], ["Sie haben die Stelle.", "- 5. OG"]]
    },
    {
        id: "theme_move_kitchen", tone: "yellow", pic: "desk",
        title: "Mein Schreibtisch",
        body: "Mein Schreibtisch steht seit heute in der <strong>Teeküche</strong>. Ich beschwere mich nicht. Ich bitte nur, vor dem Abwasch anzuklopfen.",
        sign: "- Frau Kirchner, 3. OG",
        replies: [["Hätten Sie noch Milch?", "- Elf Leute, seit acht"]]
    },
    {
        id: "theme_move_found", tone: "white", pic: "door",
        title: "Gefunden",
        body: "Hinter dem Schrank, der seit <strong>1997</strong> da stand, war eine Tür. Dahinter ein Kollege mit Kaffee. Er fragt, ob die Besprechung schon vorbei ist.",
        sign: "- Egon",
        replies: [["Welche Besprechung?", "- 5. OG"], ["Das haben wir ihn auch gefragt. Er sagt, wir sollen das ins Protokoll nehmen.", "- Egon"]]
    },
    {
        id: "theme_move_swap", tone: "green",
        title: "Tausch",
        body: "Biete: Fensterplatz mit Blick auf einen anderen Fensterplatz. Suche: <strong>meine Abteilung</strong>.",
        sign: "- Einkauf",
        replies: [["Wir sind im Keller. Bring Lampen mit.", "- Einkauf (der Rest)"]]
    },
    {
        id: "theme_move_labels", tone: "blue", pic: "box",
        title: "Beschriftung",
        body: "Bitte schreiben Sie auf die Kartons, was <strong>drin</strong> ist. Nicht, wie es Ihnen damit geht.",
        sign: "- Umzugsteam",
        replies: [["'Vorsicht, alte Hoffnungen' war mein Taschenrechner.", "- Buchhaltung, 1. OG"]]
    },
    {
        id: "theme_move_man", tone: "pink", pic: "chair",
        title: "Auf meinem Stuhl",
        body: "Auf meinem Stuhl sitzt seit gestern ein <strong>anderer Herr</strong>. Er ist freundlich und hat meine Mails schon beantwortet. Muss ich etwas unternehmen?",
        sign: "- Auftragsabwicklung, 3. OG",
        replies: [["Nein. Ihre Mails waren noch nie so nett.", "- Vertrieb"]]
    },
    {
        id: "theme_move_clock", tone: "yellow", pic: "clock",
        title: "Die Uhr",
        body: "Alles ist wieder an seinem Platz, nur die <strong>Uhr</strong> im Flur hängt jetzt richtig herum. Ich bin seitdem unpünktlich.",
        sign: "- 1. OG",
        replies: [["Kann ich wieder ändern.", "- Egon"]]
    },
    {
        id: "theme_cuts_light", tone: "yellow", pic: "bulb",
        title: "Licht",
        body: "Es brennt nur noch <strong>jede zweite Lampe</strong>. Ich sitze unter der ersten. Wer Licht braucht: Ich vermiete.",
        sign: "- Kevin (IT)",
        replies: [["Was kostet ein Vormittag?", "- Frau Kirchner, 3. OG"]]
    },
    {
        id: "theme_cuts_coffee", tone: "white", pic: "mug",
        title: "Der Kaffee",
        body: "Der Kaffee wird jetzt aus dem <strong>Satz von gestern</strong> gemacht. Ich habe durch die Tasse hindurch eine Mail gelesen. Sie war über Kaffee.",
        sign: "- Vertrieb",
        replies: [["Das ist Tee.", "- 1. OG"], ["Das ist Wasser mit Erinnerungen.", "- Egon"]]
    },
    {
        id: "theme_cuts_piggy", tone: "pink", pic: "piggy",
        title: "Sparschwein",
        body: "Das Sparschwein vom Empfang ist weg. Es war <strong>leer</strong>, aber es hat immer so freundlich geguckt.",
        sign: "- Gabi (Empfang)",
        replies: [["Es wurde verkauft. Der Erlös liegt im neuen Sparschwein.", "- Buchhaltung, 1. OG"]]
    },
    {
        id: "theme_cuts_leaflet", kind: "official", tone: "white",
        dept: "Büro der Geschäftsleitung",
        title: "Merkblatt: Sparen am Platz",
        body: "Jeder kann etwas beitragen:",
        items: ["Gedanken zu Ende denken, bevor ein neuer begonnen wird.", "Seufzer gleichmäßig auf die Pausen verteilen.", "Stempel nur halb aufdrücken. Die andere Hälfte glaubt man uns."],
        foot: "Dieses Merkblatt ist beidseitig. Auf der Rückseite steht die Gehaltsabrechnung von Herrn Olschewski."
    },
    {
        id: "theme_cuts_mouse", tone: "blue", pic: "mouse",
        title: "Beitrag",
        body: "Ich habe heute <strong>meine Maus</strong> zurückgegeben, ohne dass mich jemand darum gebeten hat. Kriege ich etwas dafür?",
        sign: "- Auftragsabwicklung, 3. OG",
        replies: [["Eine Urkunde. Sie wird im Dunkeln überreicht.", "- Kevin (IT)"]]
    },
    {
        id: "theme_cuts_answer", tone: "green",
        title: "Meine Woche",
        body: "Ich habe gespart: zwei Stifte, ein Frühstück und <strong>eine Antwort</strong>.",
        sign: "- Frau Kirchner, 3. OG",
        replies: [["Auf welche Frage?", "- 5. OG"], ["Eben.", "- Frau Kirchner"]]
    }
    // ---------- end of the theme weeks ----------
];
