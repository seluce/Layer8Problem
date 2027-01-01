/**
 * The development talk (8.3): what Dr Wichtig asks and writes down.
 *
 * Every few weeks he puts three of the portal's articles in front of Müller
 * (engine/talk.js), and Müller stands by his own version, confirms the
 * company's or names somebody else. `cases` is keyed like the portal's
 * articles (NEWS in engine/portal.js): his question, and what he writes on
 * the form for each of the three. It answers the ARTICLE and never one answer
 * of the scene, because nobody knows which one was given. The remarks are his,
 * so 'I' is Dr Wichtig.
 *
 * What he SAYS is read aloud, and what the terminal says after it: `ask`,
 * `open`, `aims`, `first`, `back`, `praise`, `verdicts`, `pay` and `after`
 * (talkPieces in tools/voice-text.mjs). Rewrite one, and it is silent until it
 * is recorded again. His notes are read on the form, and so are the targets.
 * {n} and {d} are the count and the days since the last talk.
 */
export const talk = {
    cases: {
        ransom: {
            skill: "Umgang mit Geschäftspartnern",
            ask: "Zehn Bitcoin. Haben wir wenigstens nach Skonto gefragt?",
            own: "Nennt den Partner einen Erpresser. Im Kundenkontakt vorerst nicht einsetzen.",
            house: "Hat nur ein Bild gesehen. Fand es auch nicht schön.",
            other: "Kevin habe den Anhang geöffnet. Kevin öffnet alles. Das nenne ich Offenheit."
        },
        ransomAll: {
            skill: "Einheitliches Auftreten",
            ask: "Vierhundert gleiche Bildschirme. So geschlossen waren wir noch nie. Warum wurde das beendet?",
            own: "Hat Geschlossenheit als Schaden gemeldet. Versteht Marke nicht.",
            house: "Vermisst das rote Bild ebenfalls. Hat es sich ausgedruckt.",
            other: "Chantal habe das Rot ausgesucht. Chantal bestreitet alles, am meisten den Farbton."
        },
        fire: {
            skill: "Umgang mit Wärme",
            ask: "Hier steht 'mit sichtbarem Anteil'. War das nun Feuer, oder war das Leistung?",
            own: "Sagt 'Feuer'. Das Wort ist seit dem Frühjahr nicht mehr vorgesehen.",
            house: "Hat Wärme festgestellt und niemanden damit belastet. Vorbildlich.",
            other: "Egon hätte die Rauchmelder prüfen müssen. Egon hat daran gerochen. Das zählt."
        },
        stream: {
            skill: "Auftreten vor Publikum",
            ask: "Vier Sekunden Stille vor fünftausend Menschen. Wie haben Sie mich da erlebt?",
            own: "Behauptet, das Bild sei eingefroren. Ich war ganz ruhig. Das ist ein Unterschied.",
            house: "War ergriffen. Erkennt ein Stilmittel, wenn er eines sieht.",
            other: "Das sei ich gewesen. Richtig. Endlich spricht es jemand aus."
        },
        ddos: {
            skill: "Gastfreundschaft",
            ask: "Das höchste Besucheraufkommen der Firmengeschichte, und Sie machen die Tür zu?",
            own: "Hält Besucher für einen Angriff. Am Empfang nicht einsetzbar.",
            house: "Hat sich über jeden einzelnen Gast gefreut. Konnte keinen beim Namen nennen.",
            other: "Chantals Slogan sei schuld. Chantal hat das sofort bestätigt und möchte es schriftlich."
        },
        heat: {
            skill: "Sparsamkeit",
            ask: "Das Prinzip 'Umgebung' kostet nichts. Warum haben wir das nicht überall?",
            own: "Verlangt eine Klimaanlage. Hat den Preis gesagt, ohne rot zu werden.",
            house: "Lobt die Umgebung. Hat sich dabei die Stirn abgewischt, mit meiner Tischdecke.",
            other: "Frau Elster habe den Wartungsvertrag gekündigt. Sie hatte die Kündigung dabei. Sehr schöne Schrift."
        },
        purge: {
            skill: "Loslassen können",
            ask: "Bei elf Prozent war Schluss. Was hat Sie gebremst?",
            own: "Sagt, es sei gar keine Übung gewesen. Dann war es Talent.",
            house: "Bestätigt die Übung. Weiß nicht mehr, was in den elf Prozent war. Ziel erreicht.",
            other: "Kevin habe die falsche Taste gedrückt. Elf Prozent falsch sind neunundachtzig richtig."
        },
        influencer: {
            skill: "Wirkung auf andere",
            ask: "Ich habe das Material gesehen. Sie kommen gut heraus. Er weniger. War das abgesprochen?",
            own: "Hat einen Eindringling gesehen, ich einen Multiplikator. Wir haben beide recht, ich etwas mehr.",
            house: "Spricht von Partnerschaft. Der Partner spricht über einen Anwalt.",
            other: "Gabi habe ihn hereingelassen. Gabi sagt, er habe gegrüßt. Mehr verlangen wir von niemandem."
        },
        battery: {
            skill: "Abschied nehmen",
            ask: "Sie hat sichtbar an Volumen gewonnen. Das wünsche ich mir von jedem hier.",
            own: "Sagt 'aufgebläht'. So spricht man nicht über Kollegen, die gehen.",
            house: "Hat die Batterie würdig verabschiedet. Trägt den Geruch noch mit sich. Treue Seele.",
            other: "Egon hätte sie tauschen müssen. Egon hatte es sich notiert. Der Zettel klebte auf der Batterie."
        },
        doors: {
            skill: "Ruhe in geschlossenen Räumen",
            ask: "Sie waren nicht Teil des Testplans. Warum waren Sie dann im Raum?",
            own: "Will eingesperrt gewesen sein. Andere hätten das Konzentration genannt.",
            house: "Hat den Test von innen begleitet. So nah am Produkt war lange keiner.",
            other: "Kevin habe auf 'Alle schließen' geklickt. Das stand da ja auch."
        },
        steam: {
            skill: "Arbeiten unter Druck",
            ask: "Die Maschine hat mehr geleistet als vorgesehen. Wann darf ich das von Ihnen erwarten?",
            own: "Sprach von Lebensgefahr. Unter Druck neigt er zur Genauigkeit.",
            house: "Bewundert die Maschine. Liegt selbst noch gut innerhalb der Skala.",
            other: "Gabi habe sie zu lange laufen lassen. Gabi möchte wissen, wer sie sonst laufen lässt. Ich auch."
        },
        printer: {
            skill: "Aktives Zuhören",
            ask: "Der Drucker hatte etwas beizutragen. Haben Sie ihn ausreden lassen?",
            own: "Hält den Beitrag für eine Störung. Er war schwarz, aber er war ausführlich.",
            house: "Nutzt die Seiten bereits als Notizpapier. Hat einen weißen Stift beantragt.",
            other: "Kevin habe dem Gerät eine Katze versprochen. Das Gerät wartet. Die Katze weiß Bescheid."
        },
        tuev: {
            skill: "Gäste durchs Haus führen",
            ask: "Der Herr vom TÜV hat vier Seiten über uns geschrieben. So viel schreibt sonst keiner.",
            own: "Nennt den Bericht eine Mängelliste. Ich hatte schon einen Rahmen bestellt.",
            house: "Bestätigt die angenehme Atmosphäre. Der Prüfer hat sie vergessen zu erwähnen.",
            other: "Egon habe die Kabel so verlegt. Egon sagt, sie hätten sich so hingelegt."
        },
        pipe: {
            skill: "Großzügigkeit",
            ask: "Warmwasser im ganzen Raum. Das haben sonst nur gute Hotels. Warum haben Sie das abgestellt?",
            own: "Meldet einen Wasserschaden. Kein Wort darüber, wie angenehm es war.",
            house: "Lobt die Reichweite des Warmwassers. Seine Schuhe quietschen noch.",
            other: "Chantal habe daraus ein Spa gemacht. Chantal hat Termine vergeben. Meiner ist am Donnerstag."
        },
        speech: {
            skill: "Technische Begleitung",
            ask: "Man sagt mir, Lila und Schwarz seien gar nicht geplant gewesen. Stimmt das?",
            own: "Es war das Kabel. Das hätte er mir vor den drei Interviews zur Symbolik sagen können.",
            house: "Hat das Schwarz verstanden. Das ist im Saal nicht jedem gelungen.",
            other: "Ich hätte am Kabel gestanden. Ich stehe immer irgendwo."
        },
        privacy: {
            skill: "Vergessen können",
            ask: "Das Löschprotokoll wurde gelöscht. Ist das nun gut oder sehr gut?",
            own: "Sagt, es habe nie ein Protokoll gegeben. Das ist noch gründlicher.",
            house: "Kann sich an kein Protokoll erinnern. Musste dafür nicht einmal nachdenken.",
            other: "Frau Elster habe es abgeheftet. Das hat sie. Es liegt unter 'Nicht auffindbar'."
        },
        koi: {
            skill: "Fürsorge für die Geschäftsleitung",
            ask: "Rendite frisst wieder. Ertrag sieht mich nicht mehr an. Was sagen Sie den beiden?",
            own: "Sagt 'Wasserschaden'. Rendite und Ertrag waren darin zu Hause.",
            house: "Findet das offene Raumkonzept gelungen. Hat beim Teppich kurz geschwiegen. Das vergesse ich ihm nicht.",
            other: "Ich hätte das Becken zu voll gemacht. Ich habe es voll gemacht. 'Zu' war das Becken."
        },
        solitaire: {
            skill: "Prioritäten setzen",
            ask: "Millionen haben Ihren Bildschirm gesehen. Warum lag die rote Sieben da noch?",
            own: "Gibt zu, gespielt zu haben. Ehrlich. Und dann auch noch verloren.",
            house: "Hat vor laufender Kamera priorisiert. Die schwarze Acht war ihm nicht wichtig genug.",
            other: "Markus habe ihm das Spiel gezeigt. Markus hält den Hausrekord. Man hört sich um."
        },
        tab: {
            skill: "Diskretion",
            ask: "Fragen zu dem Tab werden nicht beantwortet. Haben Sie Fragen zu dem Tab?",
            own: "Weiß, was darauf zu sehen war. Hat es mir gesagt. Ich wusste es schon.",
            house: "Hat keinen Tab gesehen. Auch auf Nachfrage nicht. Auch auf die dritte nicht. Gut.",
            other: "Das sei meiner gewesen. Das Gespräch wurde an dieser Stelle für vier Minuten unterbrochen."
        },
        rust: {
            skill: "Verbesserungsvorschläge",
            ask: "Kühlung von oben, ganz ohne Strom. Von wem kam die Idee?",
            own: "Sagt 'undicht'. Ich hatte in das Feld schon 'innovativ' geschrieben.",
            house: "Unterstützt das Verfahren. Hat Eimer für die Ergebnisse aufgestellt.",
            other: "Egon sagt, das sei Heizungswasser. Dann heizen und kühlen wir zugleich. Das kann sonst keiner."
        },
        dismissed: {
            skill: "Umgang mit Kritik",
            ask: "Sie wurden fristlos entlassen. Wie sind Sie damit umgegangen?",
            own: "Hat das Schreiben für einen Fehler gehalten und ist geblieben. Zählt als Fleiß.",
            house: "Hat 'fristlos' als Einladung verstanden und war pünktlich. Als Einziger.",
            other: "Ohne Frau Elster wären die Schreiben gültig. Ein Kommafehler. Zweihundertvierzigmal derselbe."
        },
        iso: {
            skill: "Dokumentation",
            ask: "Die drei Herren wollten etwas Schriftliches sehen. Was haben Sie denen gezeigt?",
            own: "Sagt, wir haben keine Dokumentation. Hat das auch noch aufgeschrieben.",
            house: "Lebt die Dokumentation. Hat sie mir auf Wunsch vorgelebt, etwa vier Minuten lang.",
            other: "Gabi habe die Herren durchgelassen. Sie trugen Anzüge. So bin ich hier auch hereingekommen."
        },
        locked: {
            skill: "Zusammenhalt",
            ask: "Das ganze Haus war füreinander da, stundenlang. Warum haben Sie das beendet?",
            own: "Nennt es eine Panne. Ich habe an dem Tag erfahren, wie mein Vorzimmer heißt.",
            house: "Hat die Begegnung genutzt. Kennt jetzt zwei Kollegen mehr und möchte sie nicht wiedersehen.",
            other: "Gabi hätte den Schlüssel gehabt. Er hängt am Empfang, damit ihn jeder findet. Von außen."
        },
        warm: {
            skill: "Klimabewusstsein",
            ask: "Achtundvierzig Grad. Andere zahlen dafür. Was haben Sie daraus gemacht?",
            own: "Spricht von einem Ausfall. War dabei schlecht rasiert und sehr rot. Nicht prospekttauglich.",
            house: "Schwärmt vom Klima im Serverraum. Riecht nach Sonnenmilch.",
            other: "Chantal habe dort Matten ausgerollt. Elf Anmeldungen. Ich stehe auf der Warteliste."
        },
        digger: {
            skill: "Ausbau der Infrastruktur",
            ask: "Aus einer Leitung wurden zwei. Das nenne ich Ausbau. Sie sahen das kritisch?",
            own: "Besteht auf einer Leitung am Stück. Denkt in alten Strukturen.",
            house: "Lobt beide Hälften. Konnte sich nicht entscheiden, welche die bessere ist.",
            other: "Egon hätte den Plan gehabt. Auf dem Plan war dort ein Kaffeefleck. Den hat der Bagger genau getroffen."
        },
        books: {
            skill: "Zahlenverständnis",
            ask: "Die Datenbank war mit dem Ergebnis nicht einverstanden. Ich auch nicht. Wer von uns hat recht?",
            own: "Sagt, die Daten seien beschädigt. Das erklärt mein ganzes letztes Jahr.",
            house: "Gibt der Datenbank Bedenkzeit. Sie bedenkt sich seit dem ersten Quartal.",
            other: "Frau Elster habe zu genau gebucht. Sie hat den Vorwurf abgeheftet. Unter 'Lob'."
        },
        police: {
            skill: "Kontakt zu Behörden",
            ask: "Zwei Beamte im Haus, und mir sagt keiner Bescheid. Was wollten sie, und haben sie nach mir gefragt?",
            own: "Spricht von einer Ermittlung. Sie haben nicht nach mir gefragt. Ich musste kurz lüften.",
            house: "Schätzt den Austausch. Hat keine Fragen beantwortet, auch meine nicht.",
            other: "Bei Kevin sei da etwas gelaufen. Kevin läuft seitdem auch."
        },
        parcel: {
            skill: "Vertrauen in die Führung",
            ask: "Ich habe das Laufwerk aufgeräumt. Persönlich. Wo bleibt der Dank?",
            own: "Sagt, der Link sei falsch gewesen. Er war blau und unterstrichen. Richtiger geht es nicht.",
            house: "Dankt mir für die Bereinigung. Hat dabei auf seine Schuhe gesehen, vor Rührung.",
            other: "Das sei ich gewesen. So steht es ja auch da. Er hat den Artikel also gelesen."
        },
        beans: {
            skill: "Belastbarkeit",
            ask: "Ein Tag ohne Kaffee. Wie viele Kollegen haben Sie angeschrien?",
            own: "Nennt den Tag eine Katastrophe. Hat die Zahl genannt. Sie ist zweistellig.",
            house: "Hat den Impuls angenommen. Seine Hände haben gezittert, aber im Takt.",
            other: "Gabi habe die Bestellung vergessen. Das habe ich Gabi ausgerichtet. Wir bestellen jetzt gemeinsam."
        },
        cert: {
            skill: "Gefühl für Farben",
            ask: "Der Shop war rot. Die Zahlen waren auch rot. Erkennen Sie da ein Konzept?",
            own: "Es war ein abgelaufenes Zertifikat. Er habe mich erinnert. Ich erinnere mich nicht.",
            house: "Lobt das Rot. Es habe niemanden kaltgelassen, der noch etwas bestellen wollte.",
            other: "Chantal wolle das Rot behalten. Chantal hat schon Tassen bestellt."
        },
        loop: {
            skill: "Kreislaufwirtschaft",
            ask: "Nichts ging verloren, alles kam wieder. Warum haben Sie das Kabel gezogen?",
            own: "Nennt es eine Schleife. Ich hatte es für Kundenbindung gehalten.",
            house: "Ist dem Kabel zweimal gefolgt und wieder hier angekommen. Hat das Prinzip verstanden.",
            other: "Markus habe beide Enden eingesteckt. Markus macht eben keine halben Sachen."
        },
        recall: {
            skill: "Pflege von Lieferanten",
            ask: "Der Hersteller meldet sich von selbst. Das macht sonst keiner. Haben Sie zurückgegrüßt?",
            own: "Will die Geräte ersetzen, weil sie heiß werden. Ich werde auch manchmal heiß.",
            house: "Ist mit den vier Geräten sehr zufrieden. Hält zwei Meter Abstand, aus Respekt.",
            other: "Frau Elster habe sie gekauft, weil sie billig waren. Sie waren nicht billig. Sie waren herabgesetzt."
        },
        generator: {
            skill: "Zuverlässigkeit",
            ask: "Er sprang an. Das kann ich nicht von jedem hier sagen. Wo ist also das Problem?",
            own: "Bemängelt, dass der Strom danach nicht zurückkam. Das hatte auch keiner bestellt.",
            house: "Hält den Test für bestanden. Hat das im Dunkeln unterschrieben, daher die Tischkante.",
            other: "Egon habe nur das Anspringen geprüft. Auf Egons Zettel steht 'springt an'. Mehr passte nicht drauf."
        },
        frost: {
            skill: "Kühler Kopf",
            ask: "Zwei Grad. Das war das Ziel für das nächste Jahrzehnt. Was machen wir jetzt bis dahin?",
            own: "Beschwert sich über Eis an den Geräten. Ich fand es festlich.",
            house: "Steht zum Kühlziel. Kam zum Gespräch mit zwei Paar Socken, eines davon an den Händen.",
            other: "Markus habe den Regler für seinen Sekt verstellt. Der Sekt war sehr gut."
        },
        cartons: {
            skill: "Beweglichkeit",
            ask: "Der Fluchtweg war da, nur woanders. Sind Sie beweglich genug für so etwas?",
            own: "Nennt zweiundzwanzig Kartons ein Hindernis. Ich nenne sie Vorrat.",
            house: "Hat den Fluchtweg jederzeit gefunden. Er führte in die Teeküche.",
            other: "Markus habe die Kartons bestellt. Markus sagt, er habe nur 'Ja' gesagt. Am Telefon. Sehr oft."
        },
        update: {
            skill: "Eigeninitiative",
            ask: "Diese Software handelt, ohne zu fragen. Sie ist für eine Führungsrolle im Gespräch. Und Sie?",
            own: "Wollte das Update aufhalten. Bremst Talente aus.",
            house: "Hat der Software gratuliert. Sie hat sich nicht bedankt, sondern neu gestartet. Souverän.",
            other: "Kevin habe auf 'Später erinnern' gedrückt. Später war dann eben heute."
        },
        caller: {
            skill: "Erreichbarkeit",
            ask: "Eine Dame aus der Zentrale, die es nicht gibt. Hat sie etwas für mich ausrichten lassen?",
            own: "Hält die Anruferin für eine Betrügerin. Sie klang aber sehr nach Zentrale.",
            house: "Fragt künftig bei der Zentrale nach, ob es die Zentrale gibt. Es war besetzt.",
            other: "Gabi habe sie durchgestellt. Gabi ist die Zentrale. Damit wäre der Anruf echt gewesen."
        },
        descale: {
            skill: "Zuwendung",
            ask: "Sie hat Rot gezeigt. Haben Sie mit ihr gesprochen oder nur gedrückt?",
            own: "Sagt 'verkalkt'. So spricht man nicht über jemanden, der jeden Morgen da ist.",
            house: "Hat ihr gut zugeredet. Seitdem macht sie ihm Schaum. Mir nicht.",
            other: "Chantal habe ein Herz über die Anzeige geklebt. Dann war das gar keine Zuneigung."
        },
        strong: {
            skill: "Antrieb",
            ask: "Zehnjahreshoch. Was war in dem Kaffee, und können wir das öfter haben?",
            own: "Nennt es eine Überdosis. Ich hatte es als Quartalsziel eingetragen.",
            house: "Arbeitet seitdem spürbar schneller. Hat diesen Bogen vor mir ausgefüllt.",
            other: "Kevin habe die Maschine eingestellt. Kevin hat das in einem Satz bestätigt, ohne Luft zu holen."
        },
        lastcup: {
            skill: "Würdigung langjähriger Kräfte",
            ask: "Das Haus blieb handlungsfähig. Ich habe gar nichts bemerkt. Haben Sie etwas bemerkt?",
            own: "Sagt, sie sei tot. Im Artikel steht 'Pause'. Einer von beiden muss sich entschuldigen.",
            house: "Respektiert die Pause der Maschine. Hat dafür auf seine verzichtet. Merken wir uns.",
            other: "Egon habe sie noch einmal aufgeschraubt. Danach waren es mehr Teile als vorher. Das ist Wachstum."
        },
        grinder: {
            skill: "Achtung vor fremdem Eigentum",
            ask: "An der Pforte liegt ein Kaugummi. Ist das Ihrer?",
            own: "Sagt, es sei nicht seiner. Hat ihn aber sehr genau beschrieben.",
            house: "Lobt die erfahrenen Hände. Hat seine dabei in den Taschen gelassen.",
            other: "Kevin habe ihn verloren. Kevin hat ihn abgeholt. Er kaut."
        },
        gasket: {
            skill: "Vermittlung in Konflikten",
            ask: "Kaffee und Strom vertragen sich nicht, steht hier. Haben Sie versucht zu vermitteln?",
            own: "Sagt 'Lebensgefahr'. Vermitteln kann er also nicht.",
            house: "Dankt für den Hinweis. Fragt, wer der gegebene Anlass war. Ich habe ihn angesehen.",
            other: "Egon habe die Steckdose dort hingelegt. Dort war nie Kaffee. Dann kam der Kaffee."
        },
        xmas: {
            skill: "Vorausschauendes Planen",
            ask: "Fünf Monate vor der Branche. Wann fangen wir mit Ostern an?",
            own: "Findet Juli zu früh. Hatte Lametta am Ärmel.",
            house: "Hat mir ein frohes Fest gewünscht. Es waren dreißig Grad. Ich habe es angenommen.",
            other: "Chantal habe den Karton geöffnet. Darauf stand 'Nicht vor Dezember'. Das Jahr stand nicht dabei."
        },
        fund: {
            skill: "Verschwiegenheit",
            ask: "Der Fall ist geklärt, und keiner sagt mir den Namen. Kennen Sie den Namen?",
            own: "Kennt den Namen und nennt ihn nicht. Ich habe trotzdem mitgeschrieben.",
            house: "Will keinen Namen kennen. Hat dabei lange aus dem Fenster gesehen. Da ist eine Wand.",
            other: "Gabi wisse es seit März. Gabi sagt, es fehlten noch drei Euro vierzig, und hat mich angesehen."
        },
        sensor: {
            skill: "Fingerspitzengefühl",
            ask: "Vorstandskaffee für alle, man musste nur die Hand davorhalten. Seit wann wissen Sie das?",
            own: "Hat mir den Trick erklärt. Ausführlich. Ich habe ihn danach zweimal geübt.",
            house: "Bedauert die Fehlbedienung. Hat dabei die Hand gehoben, ganz von selbst.",
            other: "Markus habe den Trick weitererzählt. An vierzig Leute. Im Vertrieb nennt man das Abschluss."
        },
        fourteen: {
            skill: "Kaffeekompetenz",
            ask: "Vierzehn Knöpfe. Wie viele davon beherrschen Sie?",
            own: "Beherrscht einen Knopf. Es ist der zum Ausschalten.",
            house: "Beherrscht alle vierzehn. Hat sie mir aufgesagt, auf Finnisch.",
            other: "Frau Elster gönne dem Haus die Maschine nicht. Sie hat mir ausgerechnet, was mich mein Cappuccino kostet. Einzeln."
        },
        milk: {
            skill: "Meldewesen",
            ask: "'Mutwillige Zerstörung von Molkereiprodukten.' Ich lese das und denke an Sie. Warum?",
            own: "Hat gestanden. Es sei eine Packung gewesen. Ich hatte mit einer Kuh gerechnet.",
            house: "Hat seine Milch angemeldet. Eineinhalb Prozent, haltbar bis Donnerstag. Mustergültig.",
            other: "Kevin sei es gewesen. Kevin trinkt gar keine Milch. Das macht es verdächtiger."
        },
        sugar: {
            skill: "Verteilungsgerechtigkeit",
            ask: "Ein privates Zuckerlager in meinem Haus. Reden wir über Gramm oder über Charakter?",
            own: "Hat von einem Sprung in den Zucker berichtet. Mit Anlauf. Sportliche Seite war mir neu.",
            house: "Lobt die rege Beteiligung. Aus seinem Ärmel rieselt es noch.",
            other: "Egon habe den Thron weggeräumt, bevor ich ihn sehen konnte. Ich hätte nur kurz gesessen."
        },
        mett: {
            skill: "Teilnahme am Betriebsleben",
            ask: "Ein Igel aus Mett, mehrere Stunden in der Sonne. Und wie geht es dem Rest der Abteilung?",
            own: "Rät von dem Igel ab. Spät. Ich hatte zwei Augen gegessen.",
            house: "Fand die Tafel gelungen. Wurde beim Wort 'Zwiebel' etwas blass.",
            other: "Frau Elster habe ihn nicht gekühlt. Sie sagt, früher habe man das auch nicht gemacht. Früher ist sie allein."
        },
        list: {
            skill: "Ordnungssinn",
            ask: "Siebenundneunzig Prozent beschriftet. Wer sind die drei Prozent, und sitzt einer davon vor mir?",
            own: "Bekennt sich zu einem Joghurt. Hatte ihn dabei. Beschriftet war er immer noch nicht.",
            house: "Lobt die Quote. Trägt seit dem Aushang ein Namensschild am Brot.",
            other: "Frau Elster habe etwas gegen ihn. Hat sie. Es füllt einen Ordner, und der Ordner ist beschriftet."
        },
        decaf: {
            skill: "Klarer Kopf",
            ask: "Hier steht, einige Rückmeldungen ließen sich vorlesen. War Ihre dabei?",
            own: "Hat mir seine Rückmeldung vorgelesen. Mein Vorzimmer hat die Tür geschlossen.",
            house: "Fühlt sich klar wie nie. Hat mich zweimal 'Mama' genannt.",
            other: "Gabi habe den echten Kaffee versteckt. Gabi verkauft ihn. Ich weiß nur, was er kostet."
        },
        grounds: {
            skill: "Vorausschau",
            ask: "Gabi hat mir gelesen, ich verliere etwas, das ich nie benutzt habe. Wissen Sie, was sie meint?",
            own: "Hält nichts vom Kaffeesatz. Wusste aber schon, was heute auf diesem Bogen steht.",
            house: "Findet das Angebot unverbindlich. Der Quartalsbericht sei es auch. Das war nicht gefragt.",
            other: "Gabi rate nur. Das tue ich auch. Gabi liegt öfter richtig. Sie bekommt meinen Quartalsbericht."
        },
        shadow: {
            skill: "Unverwechselbarkeit",
            ask: "Sind Sie Müller? Ich frage alle, seit dieser Möller hier war.",
            own: "Hat glaubhaft gemacht, dass er Müller ist. Der andere war freundlicher.",
            house: "Hat den Kollegen willkommen geheißen. Oder der Kollege ihn. Einer von beiden hat unterschrieben.",
            other: "Frau Elster habe den Externen abgerechnet, als Müller. Dann hätte ich diesen Bogen zweimal."
        },
        raccoons: {
            skill: "Nachwuchsgewinnung",
            ask: "Drei Bewerber vor der Tür, und Sie haben sie nicht hereingebeten?",
            own: "Hat den ersten selbst gefüttert. Damit sei es losgegangen. So fing es bei mir auch an.",
            house: "Findet die drei gut genährt. Mehr habe er nicht beizutragen, er habe Hunger.",
            other: "Egon habe ihnen sein Pausenbrot gegeben. Mir hat er nie eins angeboten."
        },
        odour: {
            skill: "Raumklima",
            ask: "Der Lüfter hat für gleichmäßige Verteilung gesorgt. Das nenne ich gerecht. Sie auch?",
            own: "Hat beim Namen genannt, was da verteilt wurde. Ich hatte gerade den Keks im Mund.",
            house: "Spricht von einer natürlichen Ursache. Ist dabei nicht näher gekommen. Dafür danke ich ihm.",
            other: "Kevin habe sauber gemacht. Kevin riecht das anders. Kevin riecht insgesamt anders."
        },
        rat: {
            skill: "Umgang mit Kleintieren",
            ask: "Ein Nagetier ohne Hausausweis. Haben Sie ihm einen angeboten?",
            own: "Hat ihr einen Donut gegeben und einen Namen. Ich warte auf beides seit Jahren.",
            house: "Lässt im Serverraum nichts mehr liegen. Er isst es jetzt vorher.",
            other: "Egon habe Fallen aufgestellt. Eine davon hat Egon gefunden. Er trägt den Schuh weiter."
        },
        rig: {
            skill: "Vermögensbildung",
            ask: "Ein Switch mit sechs Grafikkarten ist ohne äußeren Einfluss verbrannt. Was hat er verdient?",
            own: "Sagt, das sei kein Switch gewesen. Hat mir den Kurs genannt. Ich musste mich setzen.",
            house: "Trauert um den Switch. Hat ein sehr teures Foto von ihm.",
            other: "Der Switch sei von Kevin. Kevin hat gefragt, ob er den Schaden in Bitcoin begleichen kann."
        },
        cloud: {
            skill: "Glaubwürdigkeit",
            ask: "Ich habe diese Cloud dreimal öffentlich gelobt. Man sagt mir jetzt, ich hätte sie nie gesehen.",
            own: "Sagt, es gebe keine Cloud. Das hätte er vor meinem Vortrag 'Wir sind die Cloud' sagen dürfen.",
            house: "Geht weiterhin von einer Cloud aus. Hat dabei nach oben gezeigt. Überzeugend.",
            other: "Markus habe sie verkauft. Zweimal. An denselben Kunden. Das nenne ich Vertrieb."
        },
        fans: {
            skill: "Durchhalten in warmen Zeiten",
            ask: "Der Serverraum hat sich aufgewärmt. Sportler machen das auch. Wofür war das?",
            own: "Hatte die Wartung selbst verschoben. Gibt das zu. Man wird ja nicht mehr oft überrascht.",
            house: "Lobt die Frischluft. Neun Ventilatoren, und meiner war auch dabei. Ich hatte ihn vermisst.",
            other: "Frau Elster habe die Rechnung geprüft. Sie war um vier Cent falsch. Die Reparatur kostet mehr als vier Cent."
        },
        rackart: {
            skill: "Künstlerischer Ausdruck",
            ask: "Ein Serverschrank unter Denkmalschutz. Darf ich die Einweihung machen?",
            own: "Möchte das Rack benutzen. Manche Künstler haben kein Verhältnis zum eigenen Werk.",
            house: "Berührt nichts, steckt nichts um, benutzt nichts. Hat damit den ruhigsten Bereich des Hauses.",
            other: "Egon habe die Kabelbinder gespendet. Egon möchte auf der Plakette genannt werden, aber klein."
        },
        psu: {
            skill: "Investitionsbereitschaft",
            ask: "Viertausendachthundert Euro, und es leuchtet. Leuchtet es auch bei Gewinn?",
            own: "Gibt zu, dass eins für fünfzig gereicht hätte. Das steht jetzt hier. Ich wollte es nicht wissen.",
            house: "Steht zu der Anschaffung. Hat sich davor fotografieren lassen, im grünen Licht.",
            other: "Markus habe den Berater empfohlen. Der Berater hat Markus empfohlen. Ich empfehle eine Pause."
        },
        capsule: {
            skill: "Bewahren und Erneuern",
            ask: "Das papierlose Büro ist auf Papier angekündigt worden. Haben Sie eine Kopie für mich?",
            own: "Sagt, das papierlose Büro komme nie. Hat dafür drei Seiten gebraucht.",
            house: "Freut sich auf das papierlose Büro. Hat es sich in den Kalender geschrieben. Mit Bleistift.",
            other: "Egon habe die Dose damals zugelötet. Egon weiß, was drin ist. Er sagt, es habe Zeit."
        },
        choir: {
            skill: "Einklang im Team",
            ask: "Der Serverraum summt in Dur. Stimmt es, dass jemand den Bass übernommen hat?",
            own: "Sagt, da singen Leute. In meinem Serverraum. Ich habe gefragt, ob sie Weihnachtslieder können.",
            house: "Es seien die Lüfter. Hat mir die zweite Stimme vorgemacht. Von den Lüftern.",
            other: "Egon brumme. Egon brummt schon immer. Neu ist nur, dass jemand mitsingt."
        },
        toner: {
            skill: "Vertragstreue",
            ask: "Paragraf 128. Ich lese nie weiter als vier. Was steht in den anderen?",
            own: "Hat die fremde Tinte selbst eingesetzt. Sie war günstiger. Das hat hier noch niemandem genützt.",
            house: "Hat den Paragrafen gelesen. Laut. Mein Vorzimmer kann ihn jetzt mitsprechen.",
            other: "Frau Elster habe die billige Patrone bestellt. Sie nennt es nicht billig, sie nennt es Cyan."
        },
        hub: {
            skill: "Digitale Offenheit",
            ask: "Keine Knöpfe mehr. Ich habe die Knöpfe gemocht. Mochten Sie die Knöpfe?",
            own: "Hat den alten Drucker geschlagen. Danach kam der neue. Bei Vorgesetzten geht es ähnlich.",
            house: "Druckt nicht mehr. Hat seine Selbsteinschätzung am Bildschirm hochgehalten.",
            other: "Markus habe das Abo abgeschlossen. Er bekommt je Seite etwas ab. Er druckt sehr viel."
        },
        carton: {
            skill: "Umgang mit Vergangenem",
            ask: "R. Schmidt ist seit 2019 fort, und sein Karton war fleißiger als mancher hier. Warum musste er gehen?",
            own: "Hat den Karton entsorgt. Es stand 'NICHT WEGWERFEN' darauf. Liest nicht zu Ende.",
            house: "Hat die Lücke bemerkt und den neuen Karton gegrüßt. Der neue hat nicht zurückgegrüßt.",
            other: "Gabi müsse gesehen haben, wer den neuen gebracht hat. Gabi sieht jeden. Gabi hat niemanden gesehen."
        },
        fruit: {
            skill: "Gesundheitsbewusstsein",
            ask: "Die Beteiligung wird in Stück gezählt. Bei Ihnen steht ein Fragezeichen. Was heißt das?",
            own: "Hat sich zu der Sache mit dem Obst geäußert. Ausführlich. Ich wollte nur eine Zahl.",
            house: "Findet Obst gut. Hat dabei auf einen Donut gesehen. Es war meiner.",
            other: "Chantal habe den Korb nur für das Foto aufgestellt. Die Kiwis sind aus Wachs. Ich habe eine gegessen."
        },
        chair: {
            skill: "Haltung",
            ask: "Mein Sessel war schon warm, als ich mich zum ersten Mal hineingesetzt habe. Wie erklären Sie das?",
            own: "Hat mir gesagt, wo er war. Kannte die Stufe drei. Stufe drei steht nicht in der Anleitung.",
            house: "Begrüßt die Vorsorge von oben. Hat dabei sehr gerade gesessen. Auffällig gerade.",
            other: "Ich hätte die Tür offen gelassen. Ich lasse immer alle Türen offen. Die Leute gehen trotzdem vorbei."
        },
        vest: {
            skill: "Bereitschaft zum Ehrenamt",
            ask: "Eine Weste und die Pflicht, unbeliebt zu sein. Wie läuft es mit der Weste?",
            own: "Wollte das Amt nicht. Das wollen die Besten nie. Ich wollte meins auch nicht, sagen alle.",
            house: "Trägt die Pflicht mit Fassung. Die zweite Hälfte beherrschte er schon vorher.",
            other: "Egon sei viel unbeliebter. Egon hat sich dafür bedankt und will jetzt auch eine Weste."
        },
        gate: {
            skill: "Begrüßungskultur",
            ask: "Mich hat die Schleuse mit 'Administrator' angesprochen. Ich habe die Codes angenommen. Wo gebe ich sie ab?",
            own: "Hat an der Schleuse etwas umgestellt. Kann es nicht zurückstellen. Ehrlich bis zur Kantinentür.",
            house: "Fühlt sich willkommen. Geht seit der Umstellung viermal täglich essen.",
            other: "Kevin habe der Schleuse das Sprechen beigebracht. Sie grüßt zurück. Kevin hat jetzt jemanden."
        },
        rail: {
            skill: "Offene Türen",
            ask: "Die Tür hat unter Gewalteinwirkung die Form gewechselt. Wer von beiden hat angefangen?",
            own: "Hatte die Tür mit Kabelbindern verschlossen. Zwölf Stück. Er macht ungern halbe Sachen auf.",
            house: "Nutzt die Gelegenheit. Raucht gar nicht. Steht nur gern dort, wo es zieht.",
            other: "Egon hätte die Schiene längst richten sollen. Egon sagt, sie sei gerade. Das Haus sei schief."
        },
        deskbook: {
            skill: "Verbundenheit mit dem Arbeitsplatz",
            ask: "Ein Tisch und ein Handbuch gelten als untrennbar. Bei mir und meiner Frau hat das länger gedauert.",
            own: "Hat das Handbuch auf die Taste geschlagen, bis es blieb. So prägt man sich Dinge ein.",
            house: "Arbeitet weiter an dem Tisch. Weiß jetzt, was auf Seite 40 steht. Nur nicht, was auf 41 steht.",
            other: "Chantal habe es zur Kunst erklärt. Es liegt ein Gebot vor. Der Tisch bleibt, der Kollege steht zur Verfügung."
        },
        seats: {
            skill: "Mobiles Arbeiten",
            ask: "Ein Stuhl ist kein Pool-Fahrzeug. Wie viele Stühle fahren Sie zurzeit?",
            own: "Seiner sei gestohlen worden. Beschreibt ihn wie einen Angehörigen. Ich habe ihm ein Tuch gereicht.",
            house: "Hat keinen Stuhl bewegt. Ist auf einem ins Gespräch gerollt.",
            other: "Chantal habe jetzt zwei. Chantal sagt, der zweite sei für ihre Reichweite."
        },
        poster: {
            skill: "Fotogenität",
            ask: "Das Motiv entstand spontan. Sie essen darauf sehr mutig. War das der ganze Döner?",
            own: "Möchte die Plakate abhängen. Dabei ist es das einzige Bild, auf dem er innovativ aussieht.",
            house: "Steht zu der Kampagne. Hat mir eines signiert. Mit Soße.",
            other: "Chantal habe ohne zu fragen fotografiert. Chantal hat das Gespräch fotografiert. Ich sehe gut aus."
        },
        labels: {
            skill: "Logistisches Denken",
            ask: "Alles, was ich drucke, wird verschickt. Meine Frau war in Timbuktu. Was haben Sie dazu zu sagen?",
            own: "Hat die Umleitung selbst gelegt. Bietet an, sie rückgängig zu machen. Meine Frau ist dagegen.",
            house: "Lobt die Laufzeiten. Drei Tage bis Timbuktu. Die Hauspost braucht fünf.",
            other: "Kevin habe die Drucker verwechselt. Ich habe Kevins Namen ausgedruckt. Er wurde gegen elf abgeholt."
        },
        foil: {
            skill: "Abschirmung",
            ask: "Drei Router in Haushaltsfolie. Wie lange bleiben sie frisch?",
            own: "Sagt, durch Folie gehe kein Funk. Mein Butterbrot hat bestätigt, dass es nie etwas empfangen hat.",
            house: "Hält die Bewertung für offen. Trug beim Gespräch eine Mütze. Sie knisterte.",
            other: "Frau Elster habe die Folie bewilligt. Eine Rolle, Haushaltsgröße, dem WLAN belastet."
        },
        grey: {
            skill: "Wandlungsfähigkeit",
            ask: "Der Herr in Grau hat mich 'Kreis zwei' genannt. Steht das über oder unter 'Kreis eins'?",
            own: "Sagt, der Mann gehöre nicht zu uns. Ich habe ihm gestern mein Du angeboten.",
            house: "Fühlt sich transformiert. Konnte nicht sagen, wovon. Wohin auch nicht.",
            other: "Gabi habe ihn eingelassen. Er habe 'Kick-off' gesagt. Das Wort öffnet hier jede Tür."
        },
        ideas: {
            skill: "Ideenreichtum",
            ask: "Einundvierzig Ideen, und auf einer bin ich als Luftballon zu sehen. Haben Sie die ausgewertet?",
            own: "Drei Ideen seien brauchbar. Der Ballon sei nicht dabei. Ich finde ihn gut getroffen.",
            house: "Überwältigt von der Resonanz. Konnte zu keinem der Zettel etwas sagen. Auch überwältigt.",
            other: "Der Ballon sei von Chantal. Chantal sagt, sie zeichnet nie ohne Glitzer. Der Fall bleibt offen."
        },
        vibes: {
            skill: "Schriftlicher Ausdruck",
            ask: "Vierunddreißig Kollegen haben mitgelesen. Ich bin nicht in dieser Gruppe. Warum bin ich nicht in dieser Gruppe?",
            own: "Hat mir vorgelesen, was da über ihn stand. Es war treffend. Ich habe es übernommen.",
            house: "Es sei nichts gewesen, und außerdem gelöscht. Zwei gute Gründe. Einer hätte gereicht.",
            other: "Chantal habe die falsche Gruppe erwischt. Chantal hat das in einer dritten Gruppe erklärt."
        },
        button: {
            skill: "Verständliche Sprache",
            ask: "'DO NOT TOUCH' sei mehrdeutig. Was haben Sie darunter verstanden?",
            own: "Hält die Aufschrift für eindeutig. Es wurde trotzdem gedrückt. Also hat er unrecht.",
            house: "Begrüßt die Übersetzung mit Bildern. Hat eines gezeichnet. Ich hätte darauf gedrückt.",
            other: "Kevin sei es gewesen. Kevin sagt, der Knopf habe so schön geleuchtet. Das will ich mir ansehen."
        },
        bay: {
            skill: "Nähe zur Geschäftsleitung",
            ask: "Seit Neuestem parkt jemand neben mir. Auf Widerruf. Wissen Sie, wer das bewilligt hat? Ich nicht.",
            own: "Hat mir gesagt, wofür er den Platz bekommen hat. Ich habe gebeten, das nicht aufzuschreiben.",
            house: "Weiß von keinem Vorgang. Hat dabei mit einem Autoschlüssel gespielt.",
            other: "Markus stehe seit vier Jahren auf der Warteliste. Markus steht auch jetzt dort. Ich sehe ihn von hier."
        },
        pallet: {
            skill: "Einkaufsvollmacht",
            ask: "Fünf Paletten Milch, bestellt von einem Kühlschrank. Hat er nach einem Rabatt gefragt?",
            own: "Hat dem Kühlschrank das Passwort vorgelesen. Er hat zugehört. Das kann ich von keinem Kollegen sagen.",
            house: "Trägt die Entscheidung des Kühlschranks mit. Trinkt seitdem gegen Paletten an.",
            other: "Egon habe die Lieferung angenommen. Egon hat unterschrieben, mit 'Kühlschrank'. Das ist rechtlich interessant."
        },
        survey: {
            skill: "Offenes Feedback",
            ask: "Eine anonyme Antwort lautete: 'Ich bin es, Müller.' Möchten Sie dazu etwas sagen?",
            own: "Hält die Befragung nicht für anonym. Hat das in der Befragung geschrieben, daher weiß ich es.",
            house: "Lobt die Anonymität. Hat vorher gefragt, ob das Mikrofon an ist.",
            other: "Chantal lese alles mit. Chantal hat 'Stimmt nicht' geantwortet, bevor er fertig war."
        },
        soot: {
            skill: "Deckkraft",
            ask: "Der Empfang war einen Tag lang schwarz. Stand jemandem davon etwas gut?",
            own: "Hatte einen Vortrag über Toner gehalten, dann kam der Toner. Didaktisch stark.",
            house: "Spricht von einer Anwendung. Zeigt auf dem Hemd, wo sie endet. Sie endet nicht.",
            other: "Gabi habe geschüttelt. Gabi sagt, auf der Packung stehe 'Vor Gebrauch schütteln'. Das war der Orangensaft."
        },
        rattle: {
            skill: "Bodenhaftung",
            ask: "Zwei Ordner sind gewandert. Sie standen auf 'Rückstellungen'. Wo stehen sie jetzt?",
            own: "Sagt, der Kopierer sei hinüber. Er hat mir einmal kräftig die Hand geschüttelt. Der Kopierer.",
            house: "Hat die Schwingungen genossen. Seine Kaffeetasse ist währenddessen ins Nebenzimmer gelangt.",
            other: "Frau Elster kopiere zu viel. Sie kopiert jede Kopie noch einmal, falls die Kopie verloren geht."
        },
        smart: {
            skill: "Zustimmungsfähigkeit",
            ask: "Alle Türen blieben zu, bis jemand zustimmt. So stelle ich mir Führung vor. Haben Sie zugestimmt?",
            own: "Spricht von Freiheitsberaubung. Markus sprach von einer Toilette. Man muss sich einigen.",
            house: "Hat zugestimmt, ohne zu lesen. Wir gehören jetzt vermutlich jemandem.",
            other: "Markus habe das System empfohlen. Von innen. Durch die Tür."
        },
        dial: {
            skill: "Klare Ansagen",
            ask: "Rot oder Blau. Es gibt nur zwei Möglichkeiten. Wie kamen Sie auf die dritte?",
            own: "Sagt, der Regler sei falsch beschriftet. Der Regler ist gar nicht beschriftet. Das meinte er.",
            house: "Lässt die Farben, wie sie sind. Verwechselt sie dafür jetzt zuverlässig.",
            other: "Egon habe gedreht. Egon hat gefragt, dann gedreht, dann gefroren. Die Reihenfolge stimmt."
        },
        arm: {
            skill: "Höflichkeit",
            ask: "Drei Jahre lang hat sich der Bildschirm verneigt. Ich dachte, vor mir. Vor wem?",
            own: "Es war eine lockere Schraube. Das hätte ich gern vor meinem Dankeswort gewusst.",
            house: "Hält die Verneigung für angemessen. Hat sich selbst auch verneigt. Kam schwer wieder hoch.",
            other: "Markus habe sich an dem Arm festgehalten. Beim Abschluss. Es war ein großer Abschluss."
        },
        mother: {
            skill: "Familienfreundlichkeit",
            ask: "Sie haben mit meiner Mutter gesprochen. Hat sie etwas über mich gesagt?",
            own: "Hat mir ausgerichtet, was sie gesagt hat. Ich trage jetzt eine Jacke.",
            house: "Unterstützt die Regelung für alle Mütter. Meine hat ihm trotzdem einen Kuchen geschickt. Ihm.",
            other: "Ich ginge nie ans Telefon. In diesem Moment klingelte es. Wir haben beide das Telefon angesehen."
        },
        payroll: {
            skill: "Vertraulichkeit",
            ask: "Haben Sie die Spalten C bis H vergessen? Alle? Auch G?",
            own: "Wusste noch, was in G steht. Fragt, wofür. Das frage ich mich auch jeden Monat.",
            house: "Hat alles vergessen. Auch, dass wir einen Termin hatten. Musste geholt werden.",
            other: "Frau Elster habe sie verschickt. Frau Elster hat in dem Haus noch nie einen Fehler gemacht. Das ist jetzt mein Problem."
        },
        trucks: {
            skill: "Teamerlebnis",
            ask: "Eine Stunde in der Schlange zählt als Teamerlebnis. Mit wem haben Sie es erlebt?",
            own: "Hat mir vorgerechnet, was die Stunde gekostet hat. Der Burger war günstiger. Der Burger war klein.",
            house: "Schwärmt vom Zusammenhalt in der Schlange. Hat den Vordermann inzwischen geduzt.",
            other: "Markus habe sich vorgedrängt. Markus nennt das 'Pipeline'."
        },
        lunchfire: {
            skill: "Pausenkultur",
            ask: "Der Serverraum hat sich in der Mittagspause gemeldet. Wer hat ihm die Nummer gegeben?",
            own: "Sagt, der Serverraum kenne keine Pausen. Dann soll er sich an die Personalabteilung wenden.",
            house: "Dankt für die Ankündigung. Sechzig Sekunden seien viel. Er hat dabei weitergekaut.",
            other: "Kevin sei gerade am nächsten gewesen. Kevin war in der Kantine. Dann war er sehr schnell."
        },
        sweep: {
            skill: "Risikofreude",
            ask: "Man wettet auf Ihre Ausfälle. Ich habe auf Freitag gesetzt. Kann man da etwas machen?",
            own: "Weiß von den Wetten und kennt die Quote. Er kennt sie besser als den Server.",
            house: "Verurteilt das Glücksspiel. Der Server lief die ganze Zeit. Vierzehn Leute sind verstimmt.",
            other: "Markus führe die Liste. Das weiß ich. Er schuldet mir fünfundachtzig Euro."
        },
        offer: {
            skill: "Mitarbeiterbindung",
            ask: "Ein Mitbewerber wollte eine Nachwuchskraft. Hat er auch nach mir gefragt?",
            own: "Hat dem Jungen gesagt, was er denkt. Mir auch. Es war nicht dasselbe.",
            house: "Bestätigt unsere Ausbildung. Hat gefragt, was das Diensthandy kostet. Ich habe das Thema gewechselt.",
            other: "Kevin habe die Mail herumgezeigt. Unter dem Tisch. An jedem Tisch. Fleißiger Junge."
        }
    },
    open: [
        "Setzen Sie sich, Müller. Wir machen das schriftlich. Ich habe gelesen, dass man einander dann besser zuhört.",
        "Da sind Sie ja wieder. Ich habe Ihre Akte gelesen. Sie ist dünner als beim letzten Mal. Haben Sie etwas herausgenommen?",
        "Nehmen Sie Platz. Nicht der Sessel. Der Sessel ist für Gespräche, die gut ausgehen.",
        "Ich habe mir eine halbe Stunde für Sie freigehalten. Sie sind vier Minuten zu früh. Wir sitzen jetzt beide einen Moment hier.",
        "Dieses Gespräch ist ergebnisoffen. Das Ergebnis habe ich schon eingetragen, aber mit Bleistift.",
        "Fangen wir mit etwas Positivem an. Ich warte. Gut, dann nehmen wir die Artikel.",
        "Mein Berater sagt, ich soll Sie heute nur spiegeln. Also: Guten Tag, Müller. Jetzt Sie.",
        "Ich führe heute vier solcher Gespräche. Zwei sind vorbei. In einem wurde geweint. Ich sage nicht, auf welcher Seite des Tisches."
    ],
    aims: [
        "Kommen wir zu Ihrer Zukunft. Ich habe drei ausgedruckt. Nehmen Sie eine, die anderen brauche ich für die Kollegen.",
        "Ein Ziel ist nur ein Ziel, wenn man es aufschreibt. Ich habe es aufgeschrieben. Sie müssen es nur noch wollen.",
        "Suchen Sie sich etwas aus. Es gibt kein falsches Ziel. Es gibt nur das, das Sie nicht erreichen.",
        "Drei Ziele, eines davon ist erreichbar. Welches, sagt mein Berater, soll ich Ihnen nicht verraten. Er weiß es auch nicht.",
        "Ich glaube an Sie, Müller. Aber ich messe lieber nach."
    ],
    after: [
        "Der Bogen kommt in eine Schublade, in der schon viele liegen. Dr. Wichtig drückt sie mit dem Knie zu.",
        "Du unterschreibst. Der Stift gehört Dr. Wichtig, der ihn nicht loslässt, und so unterschreibt ihr beide ein wenig.",
        "Im Vorzimmer sitzt schon der Nächste. Er sieht dich an, als kämst du vom Zahnarzt.",
        "Dr. Wichtig steht auf und gibt dir die Hand. Dann fällt ihm ein, dass das Gespräch schriftlich ist, und er schreibt 'Händedruck' auf den Bogen.",
        "Du bekommst einen Durchschlag. Man kann nur lesen, was der Vorletzte geantwortet hat.",
        "Auf dem Flur fällt dir die richtige Antwort auf die erste Frage ein. Du sagst sie dem Aufzug."
    ],
    first: "Laut Akte ist das Ihr erstes Entwicklungsgespräch. Laut einer anderen Akte hatten Sie schon elf und waren mit allen zufrieden.",
    back: {
        kevin: [
            "Kevin war auch schon hier. Auf die Frage nach seinen Schwächen hat er Ihren Namen gesagt. Dann hat er gefragt, ob das zählt.",
            "Kevin hatte eine Liste dabei: 'Dinge, die in Wahrheit Müller war'. Zwei Seiten. Eine davon mit Zeichnungen.",
            "Kevin hat zu seinem Gespräch seine Mutter mitgebracht. Sie hat sehr gute Fragen gestellt. Ich habe jetzt auch ein Ziel.",
            "Kevin redet nicht mehr mit Ihnen. Er hat mich gebeten, Ihnen das auszurichten. Und ob Sie ihm nachher mit dem Drucker helfen."
        ],
        chantal: [
            "Chantal hat Ihr letztes Gespräch nachgestellt, als Kurzvideo. Sie spielt Sie. Sie hat sich dafür ein Hemd gekauft.",
            "Chantal sagt, von Ihnen gingen schlechte Schwingungen aus. Ich habe seitdem den Stuhl weiter weggestellt.",
            "Chantal hat Sie aus einem Foto geschnitten. Ihre Hand liegt noch auf Egons Schulter.",
            "Chantal plant eine Kampagne für mehr Vertrauen unter Kollegen. Auf dem Entwurf tragen Sie einen schwarzen Balken über den Augen."
        ],
        egon: [
            "Egon hat in seinem Gespräch einen einzigen Satz gesagt: 'Der Müller.' Auf Nachfrage hat er ihn wiederholt.",
            "Egon war an Ihrem Heizkörper. Er sagt, der sei ab sofort kaputt. Er wusste auch schon, wie lange.",
            "Egon hat mir den Schlüssel zu Ihrem Büro gezeigt. Er wollte nichts damit. Ich sollte nur wissen, dass er ihn hat.",
            "Egon hat in seinem Gespräch acht Minuten lang geschwiegen. Ich habe noch nie so viel über Sie erfahren."
        ],
        gabi: [
            "Gabi hat mir erzählt, was Sie in der Teeküche gesagt haben, als Sie dachten, sie sei schon weg. Gabi ist nie weg.",
            "Gabi stellt seit Ihrem letzten Gespräch jedes Umfrageinstitut zu Ihnen durch. Sie führt das unter 'Service'.",
            "Gabi buchstabiert Ihren Namen am Telefon jetzt anders. Ihre Pakete gehen seitdem an einen Herrn Mühlner in Bremen. Er hat sich bedankt.",
            "Gabi sagt, sie sei Ihnen nicht böse. Sie hat es viermal gesagt und wurde dabei immer leiser."
        ],
        markus: [
            "Markus hat Sie einem Kunden als Zugabe angeboten. Der Kunde überlegt noch.",
            "Markus sagt, er habe Ihretwegen einen Abschluss verloren. Er hat mir die Stelle gezeigt, an der er gestanden hat.",
            "Markus hatte für sein Gespräch eine Präsentation dabei. Vierzehn Folien. Auf dreizehn sind Sie das Problem, auf der letzten ist er die Lösung.",
            "Markus verlangt von Ihnen eine Entschuldigung. Ersatzweise nimmt er Ihren Bürostuhl. Ich glaube, es ging von Anfang an um den Stuhl."
        ],
        elster: [
            "Frau Elster hat eine alte Reisekostenabrechnung von Ihnen noch einmal geprüft. Es ging um ein Brötchen. Es geht jetzt wieder darum.",
            "Frau Elster hat über Sie nichts gesagt. Sie hat einen Ordner auf den Tisch gelegt und ist gegangen.",
            "Frau Elster hat mir Ihren Urlaubsantrag gezeigt. Er liegt noch bei ihr. Ich sollte sehen, wie gut er dort liegt.",
            "Frau Elster hat ausgerechnet, was Sie das Unternehmen pro Satz kosten. Ich bitte Sie heute um kurze Antworten."
        ],
        wichtig: [
            "Sie haben beim letzten Mal gesagt, das sei ich gewesen. Ich habe darüber nachgedacht. Es steht jetzt in meinem Lebenslauf.",
            "Meine Mutter hat gefragt, wie der Herr heißt, der mir die Wahrheit sagt. Sie möchte Sie zum Essen einladen. Mich nicht.",
            "Sie haben mich beim letzten Mal beschuldigt. Ich habe mich daraufhin selbst zum Gespräch gebeten. Es lief gut. Ich habe mich befördert.",
            "Neulich haben Sie gesagt, das sei ich gewesen. Ich habe den Stuhl ausgetauscht, auf dem ich dabei saß. Seitdem ist Ruhe."
        ]
    },
    praise: {
        kevin: [
            "Kevin hat gesagt, er habe alles von Ihnen gelernt. Ich habe mir daraufhin den Serverraum angesehen.",
            "Kevin hat Sie als sein Vorbild angegeben, vor einem Kater aus dem Internet. Es war knapp.",
            "Kevin hat ein Bild von Ihnen mitgebracht, selbst gemalt. Sie tragen darauf einen Umhang. Ich stehe im Hintergrund und bin sehr klein.",
            "Kevin möchte einmal werden wie Sie. Ich habe ihm geraten, in Ruhe darüber nachzudenken. Er hat genickt und weitergegessen."
        ],
        chantal: [
            "Chantal hat Sie 'authentisch' genannt. Ich wusste nicht, dass wir das hier dürfen.",
            "Chantal möchte Sie auf dem nächsten Plakat haben. Diesmal mit geschlossenem Mund.",
            "Chantal hat Ihnen fünf von fünf Sternen gegeben. Ich habe gefragt, was ich bekomme. Sie musste dann dringend weg.",
            "Chantal sagt, bei Ihnen wisse man, woran man ist. Ich habe gefragt, woran. Sie sagte, das sei nur so ein Gefühl."
        ],
        egon: [
            "Egon hat genickt, als Ihr Name fiel. Er hat danach noch einmal genickt. Ich habe das protokolliert.",
            "Egon sagt, Sie können bleiben. Ich hatte ihn gar nicht gefragt.",
            "Egon leiht Ihnen den guten Schraubenzieher. Ich wusste nicht, dass es einen guten gibt. Mir hat er das nie gesagt.",
            "Ich habe Egon nach Ihnen gefragt. Er hat die Mütze abgenommen, überlegt und sie wieder aufgesetzt. Ich habe 'sehr gut' eingetragen."
        ],
        gabi: [
            "Gabi hat über Sie nur Gutes erzählt. Vierzig Minuten lang. Es war auch viel Gutes über andere dabei, das ich nicht wissen wollte.",
            "Gabi sagt, Sie grüßen. Das stand bei keinem der anderen in der Akte.",
            "Gabi stellt Anrufe erst zu Ihnen durch, wenn Sie aufgegessen haben. Mich hat sie diese Woche zweimal in die Suppe verbunden.",
            "Gabi hat Ihren Geburtstag im Kalender, mit einem Herz. Meiner steht auch darin, unter 'Lieferungen'."
        ],
        markus: [
            "Markus würde Sie jederzeit weiterverkaufen. Das ist aus seinem Mund das Höchste.",
            "Markus sagt, mit Ihnen könne man arbeiten. Er hat dabei auf die Uhr gesehen, aber es war eine teure Uhr.",
            "Markus gibt Ihnen Mitarbeiterrabatt. Ich habe gefragt, warum ich keinen bekomme. Er sagt, ich hätte nie gehandelt.",
            "Markus hat Sie vor einem Kunden 'mein Freund' genannt. Die Rechnung dafür ging an mich."
        ],
        elster: [
            "Frau Elster hat an Ihrer letzten Abrechnung nichts gefunden. Sie hat zweimal gesucht. Ihr war nicht wohl dabei.",
            "Frau Elster hat gesagt: 'Der Herr Müller ist in Ordnung.' Sie hat mir auch gesagt, in welchem.",
            "Frau Elster hat Ihnen einen Kugelschreiber gegeben, ohne Formular. Ich habe ihr einen Arzt angeboten.",
            "Frau Elster hat Ihren Namen gesagt und dabei nicht geseufzt. Bei mir seufzt sie schon, wenn ich anklopfe."
        ],
        wichtig: [
            "Niemand hat etwas über Sie gesagt. Ich schon. Ich habe Sie in einer Rede erwähnt. Es war die Rede über Ausgaben.",
            "Ich habe über Sie nachgedacht, unter der Dusche. Bitte messen Sie dem nichts bei.",
            "Ich habe herumgefragt, wer etwas Gutes über Sie weiß. Zum Schluss habe ich mich selbst gefragt. Ich brauche noch etwas Zeit.",
            "Ich habe Ihren Namen in mein Telefon eingetragen. Bisher hießen Sie dort 'Mann mit Kabel'."
        ]
    },
    goals: {
        coffee: {
            name: "Kaffee: im Schnitt höchstens sechs Tassen am Tag",
            why: "Kaffee ist eine Ausgabe, die man riecht.",
            done: "{n} Tassen in {d} Tagen, wie vereinbart. Frau Elster hat trotzdem nachgemessen, an den Rändern.",
            missed: "{n} Tassen in {d} Tagen. Das Ziel wurde übertroffen, nur in die andere Richtung."
        },
        server: {
            name: "Serverraum: im Schnitt mindestens sechs Besuche am Tag",
            why: "Ich möchte, dass man Sie bei der Arbeit sieht. Dort sieht Sie keiner. Das ist mein Entgegenkommen.",
            done: "{n} Besuche in {d} Tagen. Der Serverraum hat sich nicht beschwert. Er hat auch nicht gedankt.",
            missed: "{n} Besuche in {d} Tagen. Der Serverraum sagt, er habe es gemerkt."
        },
        calls: {
            name: "Telefon: im Schnitt mindestens zwölf Gespräche am Tag",
            why: "Die Anlage hat viel gekostet. Ich möchte, dass sie klingelt.",
            done: "{n} Gespräche in {d} Tagen. Die Anlage hat sich damit in achtzig Jahren bezahlt gemacht.",
            missed: "{n} Gespräche in {d} Tagen. Ich habe selbst einmal angerufen. Es war niemand da. Ich war sehr freundlich."
        },
        walks: {
            name: "Dienstgänge: im Schnitt höchstens vier am Tag",
            why: "Wer durchs Haus geht, wird gesehen. Wer gesehen wird, wird etwas gefragt. Dann kommt es zu mir.",
            done: "{n} Gänge in {d} Tagen. Im vierten Stock hält man Sie inzwischen für ein Gerücht. So war es gedacht.",
            missed: "{n} Gänge in {d} Tagen. Ich bin Ihnen auf dem Weg hierher dreimal begegnet. Ich saß dabei."
        },
        excuses: {
            name: "Ausreden: im Schnitt höchstens eine am Tag",
            why: "Ich kenne sie jetzt alle. Der Zahnarzt hat mich zurückgerufen.",
            done: "{n} Ausreden in {d} Tagen. Sie haben also fast immer gesagt, warum Sie nicht wollten. Das war auch nicht schön.",
            missed: "{n} Ausreden in {d} Tagen. Ich habe sie gesammelt. Zwei davon benutze ich jetzt zu Hause."
        },
        tickets: {
            name: "Tickets: im Schnitt höchstens fünf offene am Abend",
            why: "Null wirkt verdächtig. Sechs wirkt menschlich. Fünf ist ein Kompromiss.",
            done: "Im Schnitt {n} am Abend, über {d} Tage. Ich habe in der Zeit selbst welche geschrieben, damit es nicht auffällt.",
            missed: "Im Schnitt {n} am Abend, über {d} Tage. Eines davon ist von mir. Es ist das mit den Ausrufezeichen."
        },
        stays: {
            name: "Anwesenheit: an vier von fünf Tagen bis 16:30 Uhr",
            why: "Um halb fünf sehe ich aus dem Fenster und zähle. Es ist mein liebster Teil des Tages.",
            done: "Bis zum Schluss geblieben an {n} von {d} Tagen. Ich habe Ihnen zugewinkt. Sie hatten es eilig.",
            missed: "Bis zum Schluss geblieben an {n} von {d} Tagen. An den anderen hat man Sie bis hier oben gehört."
        },
        mails: {
            name: "Post: höchstens an jedem dritten Tag eine Mail ungelesen lassen",
            why: "Ich schreibe diese Mails nachts. Es wäre schön, wenn sie jemand läse.",
            done: "Ungelesen in {d} Tagen: {n}. Sie haben also den Newsletter gelesen. Freiwillig. Ich hatte mich das bei keinem getraut zu fragen.",
            missed: "Ungelesen in {d} Tagen: {n}. In einer davon stand, dass dieses Gespräch ausfällt."
        },
        finds: {
            name: "Fundsachen: im Schnitt mindestens ein Gegenstand am Tag",
            why: "Sie finden ständig etwas. Ich suche seit März meinen Füller.",
            done: "{n} Gegenstände in {d} Tagen. Der Füller war nicht dabei. Suchen Sie bitte weiter, unauffällig.",
            missed: "{n} Gegenstände in {d} Tagen. Den Füller habe ich inzwischen selbst gefunden. Er war in meiner Hand."
        },
        lazy: {
            name: "Einsatz: abends im Schnitt höchstens 45 Prozent Faulheit",
            why: "Null Prozent wären unnatürlich. Ich selbst liege bei vierundvierzig, das ist ärztlich bestätigt.",
            done: "Im Schnitt {n} Prozent, über {d} Tage. Damit sind Sie fleißiger als ich. Das bleibt unter uns und in der Akte.",
            missed: "Im Schnitt {n} Prozent, über {d} Tage. Der Bewegungsmelder in Ihrem Büro hat uns als Störung gemeldet, dass er nichts zu tun hat."
        },
        radar: {
            name: "Abstand: abends im Schnitt höchstens 35 Prozent Chef-Radar",
            why: "Ich denke abends zu oft an Sie. Das muss aufhören, und zwar bei Ihnen.",
            done: "Im Schnitt {n} Prozent, über {d} Tage. Ich musste heute früh nachsehen, wer Sie sind.",
            missed: "Im Schnitt {n} Prozent, über {d} Tage. Ich habe sogar von Ihnen geträumt. Sie hatten gekündigt. Dann kam der Wecker."
        },
        calm: {
            name: "Gelassenheit: an jedem zweiten Abend höchstens 50 Prozent Aggro",
            why: "Mein Berater zählt mit, wie oft Ihre Tür knallt. Er hat mich um einen zweiten Stift gebeten.",
            done: "Ruhig geblieben an {n} von {d} Abenden. Zwei Kollegen haben gefragt, ob Sie krank sind.",
            missed: "Ruhig geblieben an {n} von {d} Abenden. An den übrigen ist hier oben mein Porträt von der Wand gefallen."
        }
    },
    verdicts: {
        own3: [
            "Herr Müller sagt stets, was war. Er hat damit zur Klärung vieler Fragen beigetragen, die wir nicht gestellt hatten.",
            "Herr Müller verfügt über ein ausgezeichnetes Gedächtnis. Im Umgang damit zeigte er keine Rücksicht.",
            "Herr Müller hat drei Artikel richtiggestellt. Die Pressestelle bittet darum, ihn künftig vor Erscheinen zu fragen. Wir haben die Bitte abgelehnt.",
            "Herr Müller hat dreimal widersprochen, ohne die Stimme zu heben. Das wurde als bedrohlich empfunden. Empfunden hat es Dr. Wichtig.",
            "Auf die Angaben von Herrn Müller ist Verlass. Das Haus prüft, ob es sich das leisten kann."
        ],
        own2: [
            "Herr Müller war im Wesentlichen ehrlich. An der anderen Stelle war das Gespräch am angenehmsten.",
            "Herr Müller hat sich bemüht, uns die Wahrheit schonend beizubringen. Es ist ihm zweimal nicht gelungen.",
            "Herr Müller unterscheidet sicher zwischen dem, was war, und dem, was im Portal steht. In einem Fall hat er sich von uns überzeugen lassen.",
            "Herr Müller hat zwei Angaben des Portals berichtigt. Das Portal wurde dazu befragt und bleibt bei seiner Darstellung.",
            "Herr Müller kann auch anders als ehrlich. In zwei von drei Fällen hat er darauf verzichtet."
        ],
        house3: [
            "Herr Müller hat alle Fassungen des Hauses bestätigt. Er war dabei so überzeugend, dass wir sie jetzt selbst glauben.",
            "Herr Müller und das Unternehmen sind in allen Punkten einer Meinung. Es ist die des Unternehmens. Sie steht ihm.",
            "Herr Müller hat das Gespräch bereichert, indem er es nicht verlängert hat.",
            "Herr Müller hat allen drei Punkten zugestimmt, dem ersten noch im Stehen.",
            "Die Angaben von Herrn Müller decken sich Wort für Wort mit dem Portal, einschließlich des Tippfehlers. Den hatten wir bisher übersehen."
        ],
        house2: [
            "Herr Müller hat sich den Gegebenheiten weitgehend angepasst. Einmal hat er sich erinnert. Das führen wir als Restrisiko.",
            "Herr Müller ist beweglich. Seine Erinnerung ist es zu zwei Dritteln auch.",
            "Herr Müller trägt die Linie des Hauses mit und stolpert nur an einer Stelle darüber.",
            "Herr Müller hat zwei Artikel bestätigt und zu einem geseufzt. Der Seufzer wurde zu den Akten genommen.",
            "Herr Müller steht hinter dem Unternehmen. Der Abstand wurde gemessen und ist zulässig."
        ],
        other3: [
            "Herr Müller war an keinem der Vorfälle beteiligt. Er war nur bei allen dabei.",
            "Herr Müller kennt seine Kollegen genau und spricht offen über sie. Sie grüßen ihn auf eigenen Wunsch nicht mehr.",
            "Herr Müller hat uns drei Namen genannt. Wir haben sie notiert und eingeladen. Es wird eng im Vorzimmer.",
            "Herr Müller denkt bei jeder Frage zuerst an andere. Die anderen wurden schriftlich benachrichtigt.",
            "Nach eigener Darstellung war Herr Müller in der fraglichen Zeit gar nicht im Haus. Die Stempeluhr sieht das anders. Sie wird überprüft."
        ],
        other2: [
            "Herr Müller hat einen ausgeprägten Blick für Zuständigkeiten. Seine eigene hat er einmal gefunden.",
            "Herr Müller gibt vieles an das Team weiter. Das Team hat darum gebeten, weniger zu bekommen.",
            "Herr Müller arbeitet gern im Team, vor allem, wenn etwas schiefgeht.",
            "Herr Müller lobt niemanden, aber er vergisst auch keinen.",
            "Zu zwei Vorfällen fiel Herrn Müller sofort ein Name ein. Er hat ihn jeweils unaufgefordert buchstabiert."
        ],
        mixed: [
            "Herr Müller hat auf drei Fragen drei Arten von Antworten gegeben. Wir haben damit ein vollständiges Bild und wissen nicht, von wem.",
            "Herr Müller ist vielseitig. Je nach Frage sitzt ein anderer vor einem. Mit dem zweiten würden wir gern weiterarbeiten.",
            "Herr Müller lässt sich nicht einordnen. Wir haben es mit drei Ordnern versucht. Er liegt jetzt oben auf dem Schrank.",
            "Herr Müller hat die Wahrheit gesagt, das Haus bestätigt und jemanden belastet. Mehr sieht der Bogen nicht vor.",
            "Aus den Antworten von Herrn Müller hat der Berater ein Diagramm gemacht. Es ist ein Kreis geworden."
        ]
    },
    titles: {
        own: [
            "Beauftragter für unbequeme Einzelheiten",
            "Leiter Klartext (ohne Team)",
            "Fachkraft für das, was wirklich war",
            "Senior-Zeuge",
            "Zuständiger für 'Ich hatte es gesagt'",
            "Chefermittler in eigener Sache"
        ],
        house: [
            "Erster Bestätiger",
            "Leiter Einverständnis",
            "Beauftragter für die offizielle Fassung",
            "Hauptamtlicher Nicker",
            "Echo des Vorstands",
            "Leiter Zustimmung (kommissarisch)"
        ],
        other: [
            "Leiter Weiterleitung",
            "Koordinator für fremde Fehler",
            "Beauftragter für Zuständigkeiten anderer",
            "Senior-Fingerzeiger",
            "Fachkraft für Herkunftsnachweise",
            "Verteiler von Verdiensten"
        ],
        mixed: [
            "Senior Müller",
            "Stellvertreter seiner selbst",
            "Allgemeiner Spezialist",
            "Müller vom Dienst",
            "Müller (verschiedene)",
            "Fachkraft für alles Weitere"
        ]
    },
    pay: [
        "Die Gehaltserhöhung beträgt 0,3 Prozent. Sie gilt rückwirkend, sobald sie beschlossen ist.",
        "Statt einer Gehaltserhöhung gibt es einen neuen Titel. Der alte ist bis Freitag abzugeben.",
        "Eine Erhöhung ist möglich. Gemeint ist der Schreibtisch.",
        "Die Erhöhung wurde bewilligt und auf alle verteilt. Es blieb je Kopf ein Cent. Er liegt am Empfang.",
        "Über Geld wurde gesprochen. Dr. Wichtig hat gesprochen. Es war seines.",
        "Die Prämie entspricht einem Monatsgehalt. Es ist das eines Azubis und wird an Kevin ausgezahlt.",
        "Das Budget für Erhöhungen ist aufgebraucht. Es hat jetzt eine Massagefunktion.",
        "Statt Geld erhält Müller Vertrauen. Es ist nicht übertragbar und verfällt zum Quartalsende.",
        "Das Gehalt wird der Leistung angepasst, sobald ein Verfahren gefunden ist, bei dem beide es nicht merken.",
        "Als Anerkennung darf Müller an einem Freitag seiner Wahl pünktlich gehen. Freitage sind derzeit vergriffen."
    ],
    evening: [
        {
            id: "talk_day",
            t: "Im Entwicklungsgespräch den Namen genannt.",
            results: {
                own3_0: {
                    d: [
                        "Dreimal die Wahrheit",
                        "Entwicklungsgespräch bei Dr. Wichtig, schriftlich, damit wir uns besser zuhören. Ich habe dreimal gesagt, wie es wirklich war. Er hat dreimal den Stift gewechselt. Zuletzt schrieb er mit dem Textmarker."
                    ]
                },
                own3_1: {
                    d: [
                        "Ich habe ein Gedächtnis",
                        "Entwicklungsgespräch. Zu jedem Artikel aus dem Portal habe ich ihm erzählt, was da eigentlich los war. Beim dritten hat er aus dem Fenster gesehen und gefragt, ob ich Hobbys habe."
                    ]
                },
                own3_2: {
                    d: [
                        "Er hat gefragt",
                        "Dr. Wichtig wollte wissen, wie es zu den drei Artikeln kam, und ich habe es ihm erzählt, der Reihe nach. Er sagte: 'So genau wollte ich es nicht wissen' und schrieb es genau so auf."
                    ]
                },
                own3_3: {
                    d: [
                        "Leise widersprochen",
                        "Entwicklungsgespräch. Ich habe zu allen drei Artikeln gesagt, wie es war, in normaler Lautstärke. Dr. Wichtig ist jedes Mal ein Stück mit dem Stuhl zurückgerollt. Beim letzten musste ich rufen."
                    ]
                },
                own3_4: {
                    d: [
                        "Mein Anteil",
                        "Dr. Wichtig hat mich zu drei Artikeln befragt, und ich habe nichts beschönigt, auch nicht, was davon an mir lag. Ab da hat er mitgeschrieben."
                    ]
                },
                own2_0: {
                    d: [
                        "Fast ehrlich",
                        "Entwicklungsgespräch, drei Artikel, drei Fragen. Zweimal habe ich gesagt, wie es war. Beim anderen Mal hat er gelächelt, und jetzt weiß ich nicht, ob ich mich ärgern soll."
                    ]
                },
                own2_1: {
                    d: [
                        "Bogen 12/B",
                        "Beim Entwicklungsgespräch gewesen. Der Bogen hat für 'So war es wirklich' ein sehr kleines Feld. Ich habe es zweimal gebraucht und beim zweiten Mal am Rand weitergeschrieben."
                    ]
                },
                own2_2: {
                    d: [
                        "Zwei von drei",
                        "Entwicklungsgespräch. Bei zwei Artikeln habe ich widersprochen, beim übrigen war ich müde. Er hat sich nur den übrigen angestrichen und 'Potenzial' danebengeschrieben."
                    ]
                },
                own2_3: {
                    d: [
                        "Die kürzere Fassung",
                        "Im Entwicklungsgespräch habe ich zwei Artikel aus dem Portal richtiggestellt. Er hat meine Fassung neben die gedruckte gelegt und die Zeilen gezählt. Genommen wird die kürzere."
                    ]
                },
                own2_4: {
                    d: [
                        "Zweimal Nein",
                        "Entwicklungsgespräch bei Dr. Wichtig, drei Artikel. Zweimal habe ich Nein gesagt und erklärt, warum. Einmal hatte ich Hunger und habe abgekürzt."
                    ]
                },
                house3_0: {
                    d: [
                        "Alles bestens",
                        "Entwicklungsgespräch. Dr. Wichtig hat mir drei Artikel vorgelegt, und ich habe dreimal gesagt: Genau so war es. Auf dem Rückweg im Aufzug fiel mir ein, dass ich dabei gewesen bin."
                    ]
                },
                house3_1: {
                    d: [
                        "Einer Meinung",
                        "Beim Entwicklungsgespräch habe ich allem zugestimmt. Es ging sehr schnell. Wir hatten danach noch elf Minuten und haben sie schweigend abgesessen."
                    ]
                },
                house3_2: {
                    d: [
                        "Genickt",
                        "Entwicklungsgespräch bei Dr. Wichtig. Ich habe dreimal genickt. Beim dritten Mal war noch gar keine Frage gestellt. Er hat es trotzdem gelten lassen."
                    ]
                },
                house3_3: {
                    d: [
                        "Noch warm",
                        "Für das Entwicklungsgespräch hatte ich mir drei Antworten zurechtgelegt. Gebraucht habe ich eine, dreimal. Als ich ging, war der Stuhl noch warm von dem vor mir."
                    ]
                },
                house3_4: {
                    d: [
                        "Schönes Bild",
                        "Entwicklungsgespräch. Drei Artikel, dreimal 'stimmt'. Dr. Wichtig wollte wissen, ob mir beim Lesen gar nichts aufgefallen ist. Ich habe gesagt, das Bild sei schön."
                    ]
                },
                house2_0: {
                    d: [
                        "Nach Aktenlage",
                        "Entwicklungsgespräch. Zweimal habe ich die Fassung aus dem Portal bestätigt, sie war kürzer als meine. Beim dritten Mal ist mir etwas anderes herausgerutscht. Er hat es mit Bleistift notiert."
                    ]
                },
                house2_1: {
                    d: [
                        "Zu zwei Dritteln",
                        "Dr. Wichtig wollte wissen, ob die Artikel im Portal stimmen. Zwei davon habe ich stimmen lassen. Er hat 'Danke' gesagt. Ich glaube, es galt den zweien."
                    ]
                },
                house2_2: {
                    d: [
                        "Zwei Häkchen",
                        "Beim Entwicklungsgespräch habe ich zwei Artikel abgehakt, als wären sie wahr. Beim letzten konnte ich nicht. Das Häkchen sieht jetzt aus wie ein Fragezeichen, und so hat er es auch vorgelesen."
                    ]
                },
                house2_3: {
                    d: [
                        "Ausgeatmet",
                        "Entwicklungsgespräch. Zweimal habe ich dem Portal recht gegeben. Bei einem Artikel habe ich erst einmal lange ausgeatmet. 'Wie schreibt man das?', hat Dr. Wichtig gefragt."
                    ]
                },
                house2_4: {
                    d: [
                        "Ein Blatt mehr",
                        "Beim Entwicklungsgespräch gewesen. Zwei der drei Artikel habe ich so stehen lassen, sie tun ja keinem mehr weh. Für den anderen musste er ein Blatt nachlegen."
                    ]
                },
                other3_0: {
                    d: [
                        "Ich war es nicht",
                        "Entwicklungsgespräch. Auf drei Fragen habe ich drei Namen gesagt. Es war erstaunlich leicht. Auf dem Weg zurück haben mich alle drei gegrüßt, einer nach dem anderen."
                    ]
                },
                other3_1: {
                    d: [
                        "Drei Namen",
                        "Im Entwicklungsgespräch habe ich dreimal auf andere gezeigt. Dr. Wichtig hat mitgeschrieben, ohne aufzusehen. Heute Nachmittag war die Küche leer, als ich hereinkam. Sie war eben noch voll."
                    ]
                },
                other3_2: {
                    d: [
                        "Kollegial",
                        "Dr. Wichtig hat gefragt, und ich habe dreimal jemand anderen genannt. Er sagte, das sei die kürzeste Beurteilung seit Jahren. Auf meinem Bogen stehen jetzt drei Namen, und meiner steht nur oben."
                    ]
                },
                other3_3: {
                    d: [
                        "Immer die anderen",
                        "Dr. Wichtig hat dreimal gefragt, wer das war, und ich wusste es dreimal. Ich habe dabei auf meine Schuhe gesehen. Sie müssten mal wieder geputzt werden."
                    ]
                },
                other3_4: {
                    d: [
                        "Unterwegs",
                        "Im Entwicklungsgespräch ging es um drei Vorfälle, und für jeden hatte ich jemanden. Als er fragte, wo ich denn gewesen sei, habe ich 'unterwegs' gesagt. Er hat 'Dienstreise' notiert."
                    ]
                },
                other2_0: {
                    d: [
                        "Weitergeleitet",
                        "Entwicklungsgespräch. Zweimal habe ich gesagt, wer es sonst gewesen sein könnte. Beim ersten Mal stimmte es ein wenig. Ich trinke meinen Kaffee heute am Platz."
                    ]
                },
                other2_1: {
                    d: [
                        "Zuständigkeiten",
                        "Dr. Wichtig hat drei Artikel vorgelesen, und bei zweien fiel mir ein Kollege ein. Er hat beide Namen unterstrichen. Mit einem Lineal, das war das Unangenehme."
                    ]
                },
                other2_2: {
                    d: [
                        "Zwei Vorladungen",
                        "Entwicklungsgespräch. Wegen meiner Antworten müssen jetzt zwei andere hin. Ich habe ihnen gesagt, es dauert nicht lange und die Kekse sind für den Vorstand."
                    ]
                },
                other2_3: {
                    d: [
                        "Zwei Nettigkeiten",
                        "Entwicklungsgespräch. Zwei Namen habe ich gesagt und beide Male sofort etwas Nettes hinterhergeschoben. Auf dem Bogen stehen nur die Namen."
                    ]
                },
                other2_4: {
                    d: [
                        "Diktat",
                        "Dr. Wichtig hat mich im Entwicklungsgespräch gebeten, langsamer zu sprechen, er komme nicht mit. Ich war gerade beim zweiten Namen. Also habe ich ihn noch einmal gesagt, deutlich."
                    ]
                },
                mixed_0: {
                    d: [
                        "Von jedem etwas",
                        "Entwicklungsgespräch. Einmal habe ich die Wahrheit gesagt, einmal zugestimmt und einmal auf jemand anderen gezeigt. Dr. Wichtig fand das ausgewogen. Ich habe jetzt einen Titel und eine Zielvereinbarung."
                    ]
                },
                mixed_1: {
                    d: [
                        "Drei Fragen, drei Müllers",
                        "Beim Entwicklungsgespräch gewesen. Der erste Müller war ehrlich, der zweite war müde und der dritte wollte zurück an seinen Platz. Unterschrieben hat der dritte."
                    ]
                },
                mixed_2: {
                    d: [
                        "Ausgewogen",
                        "Dr. Wichtig hat meinen Bogen zweimal gelesen und gefragt, ob mir jemand geholfen habe. Drei Antworten, und keine passte zur anderen. Er will ihn als Muster verwenden."
                    ]
                },
                mixed_3: {
                    d: [
                        "Ein Kreuz in jeder Spalte",
                        "Entwicklungsgespräch. Auf meinem Bogen hat jetzt jede Spalte ein Kreuz. Dr. Wichtig hat ihn schräg gegen das Licht gehalten und gesagt, das sehe aus wie ein Sternbild."
                    ]
                },
                mixed_4: {
                    d: [
                        "Mit Pfeilen",
                        "Dr. Wichtig hat meine drei Antworten nebeneinandergelegt und mit Pfeilen verbunden. Ich sollte ihm sagen, wo man anfängt. Wir haben das Blatt dann gedreht."
                    ]
                }
            }
        }
    ]
};
