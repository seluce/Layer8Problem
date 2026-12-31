/**
 * The company portal (8.2): what the house writes about Müller's day, and
 * everything on the pages one can do something with.
 *
 * The intranet is the OFFICIAL voice, as data_intranet.js says: an article is
 * the company's version of a scene the player has just played, and the comments
 * under it are the colleagues, who were there. `told` is the comment on that
 * very answer ('scene/answer' as in state.answers), `say` stands under it
 * whichever way it went. An article must not say what the noticeboard says
 * about the same scene.
 *
 * Which scenes an article belongs to, its picture, and when it and its comments
 * appear is engine/portal.js, by the ids used here; lint-data holds the two
 * together. Nobody reads any of this aloud.
 *
 * The articles, posts and comments are typed by the people in them, so Kevin
 * writes small and Chantal uses emojis. The words of the page itself do not.
 */
export const portal = {

    /* ================================================================
       THE WORDS OF THE PORTAL ITSELF
       ================================================================ */
    page: {
        search: { hint: "Personen, Räume, Schuldige", go: "Los", title: "Suche", none: "Keine Treffer" },
        breaking: "Eilmeldung",
        fresh: "NEU",
        leadTitle: "Aktuelles aus dem Haus",
        moreNews: "Alle Meldungen",
        noNews: "Heute ist noch nichts passiert. Die Redaktion hält das für einen Übertragungsfehler.",
        newsTitle: "Meldungen",
        newsIntro: "Alles, was im Haus vorgefallen ist, in der Fassung der jeweils zuständigen Abteilung.",
        comments: { none: "Noch keine Kommentare", one: "1 Kommentar", many: "{n} Kommentare" },
        today: "Heute, {time} Uhr",
        earlier: "{day}, {time} Uhr",
        yesterday: "Gestern, {time} Uhr",
        likes: "Gefällt {n}",
        likesAll: "Gefällt allen (verpflichtend)",
        like: "Gefällt mir",
        liked: "Gefällt dir",
        visitors: "Sie sind Besucher Nr.",
        visitorsNote: "Herzlichen Glückwunsch! Sie sind der 1.000.000. Besucher. Wie alle heute.",
        surveyTitle: "Frage des Tages",
        surveyThanks: "Danke! Ihre Antwort ist anonym, Herr Müller.",
        surveyShare: "{n} %",
        surveyResult: "Ergebnis (Stand: vor der Abstimmung)",
        peopleTitle: "Telefonbuch",
        peopleIntro: "Wer im Haus wo zu erreichen wäre.",
        ext: "Durchwahl",
        call: "Anrufen",
        nomineeTitle: "Mitarbeiter des Monats vorschlagen",
        nomineeText: "Jede Stimme zählt. Gezählt wird im nächsten Quartal.",
        nominee: "Vorschlagen",
        nomineeDone: "Ihr Vorschlag für {name} liegt der Jury vor. Die Jury ist im Urlaub.",
        deskTitle: "Selbstbedienung",
        deskIntro: "Viele Anliegen lassen sich online erledigen. Die übrigen auch, sie werden dann nur nicht bearbeitet.",
        roomTitle: "Raum buchen",
        roomText: "Wer einen Raum gebucht hat, gilt eine halbe Stunde lang als beschäftigt. In dieser Zeit fragt auch die Geschäftsleitung nicht nach.",
        roomBook: "Buchen",
        roomBusy: "Belegt",
        roomDone: "Gebucht bis {time} Uhr. Sie sind in einer Besprechung. Was in der Zeit hereinkommt, bleibt liegen.",
        roomOver: "Ihre Besprechung ist beendet. Es wurde nichts beschlossen.",
        ticketTitle: "Ticket aufgeben",
        ticketText: "Technische Probleme melden Sie bitte hier. Ihr Anliegen geht direkt an die zuständige Person.",
        ticketDone: "Ticket angelegt. Zuständig: Müller, IT. Sie wurden soeben benachrichtigt.",
        rateTitle: "Wie war Ihr Essen?",
        rateDone: "Danke. Der Durchschnitt liegt weiterhin bei 4,8 Sternen.",
        searchLog: "Zuletzt gesucht",
        voteLog: "Anonyme Umfrage",
        pinLog: "Aushang ohne Freigabe",
        once: "Pro Tag einmal möglich.",
        costs: { ticket: "+1 Ticket" },
        locked: "Nur während der Arbeitszeit.",
        full: "Das System nimmt gerade nichts an. Grund: Sie.",
        signedIn: "{day}, {time} Uhr. Angemeldet als: Müller, IT",
        quickTitle: "Schnellzugriff",
        quick: { people: "Wer ist zuständig?", room: "Raum buchen", ticket: "Störung melden (an mich)", canteen: "Speiseplan", impressum: "Rechtliches" },
        lunchTitle: "Kantine heute",
        older: "Ältere Beiträge",
        found: { one: "1 Treffer für '{word}'", many: "{n} Treffer für '{word}'" },
        kinds: { page: "Seite", people: "Telefonbuch", room: "Raum", news: "Meldung", word: "Lexikon" },
        tracesTitle: "Digitale Spuren"
    },

    /** Who writes without having an entry in the directory: a name and a drawing. */
    voices: {
        facility:   { name: "Facility Management", face: "tools" },
        purchasing: { name: "Zentraler Einkauf", face: "trolley" },
        audit:      { name: "Konzernrevision", face: "binder" },
        fire:       { name: "Brandschutzbeauftragter", face: "extinguisher" }
    },

    /* The first line of a day in a theme week, in two tellings (engine/portal.js). */
    themes: {
        visit: [
            [
                "Hoher Besuch erwartet. Wie hoch, ist noch unklar.",
                "Zentrale bestätigt: Es gibt eine Zentrale.",
                "Roter Teppich ausgerollt, ein Kollege noch darin.",
                "Vier Gäste, drei Farben, ein Verdacht.",
                "Dr. Wichtig verbeugt sich vorsorglich vor allen."
            ],
            [
                "Die Zentrale schickt jemanden, der schon einmal da war. Oder jemand anderen.",
                "Foyer frisch gestrichen. Bitte nicht anlehnen, auch nicht, wenn Sie wichtig sind.",
                "Gerücht: Der Besuch ist längst wieder weg. Gerücht wird geprüft, Besuch auch.",
                "Blumen für den Besuch eingetroffen. Kantine meldet Salat.",
                "Heute Begrüßung. Rechts stehen, links hoffen."
            ]
        ],
        audit: [
            [
                "Betriebsprüfung im Haus. Wir haben nichts zu verbergen und zeigen es nicht.",
                "Prüfer halten unsere Kaffeemaschine für unerklärlich.",
                "Herr Weich verlangt Belege. Er bekommt belegte Brötchen.",
                "Frau Nagel zählt nach. Das Haus zählt mit.",
                "Prüfung endet heute. Aufatmen bitte erst nach Dienstschluss."
            ],
            [
                "Nachprüfung: Frau Nagel erkennt uns wieder.",
                "Inventur ergibt einen Kollegen zu viel. Er wird gebeten, sich zu melden.",
                "Ordner 23 ist aufgetaucht. Darin: Ordner 22.",
                "Prüfer loben die Ablage. Wir prüfen, was sie meinen.",
                "Ergebnis heute. Dr. Wichtig ist auf einer Fortbildung im Nebenraum."
            ]
        ],
        move: [
            [
                "Wir bewegen uns. Bitte mit geradem Rücken.",
                "Dritter Stock vorübergehend im zweiten.",
                "Klebeband wird knapp. Kantine empfiehlt Karamell.",
                "Suchmeldung: Abteilung Einkauf, zuletzt am Aufzug gesehen.",
                "Umzug beendet. Wer das in einem Karton liest: bitte klopfen."
            ],
            [
                "Kommando zurück. Wörtlich.",
                "Aufzug verweigert Kartons und zwei Kollegen.",
                "Neue Raumnummern gelten rückwirkend.",
                "Karton im Flur hat jetzt eine eigene Durchwahl.",
                "Alles wieder an seinem Platz. Platz wird gesucht."
            ]
        ],
        cuts: [
            [
                "Wir sparen. Diese Meldung endet daher h",
                "Jede zweite Lampe aus. Jeder zweite Kollege gestolpert.",
                "Sparvorschlag des Tages: morgen.",
                "Dünner Kaffee spart 40 Prozent Geschmack.",
                "Sparziel erreicht. Welches, wird nachgereicht."
            ],
            [
                "Sparwoche II: diesmal mit weniger Woche.",
                "Heftklammern bitte zurückbiegen und einreichen.",
                "Dr. Wichtig spart sich eine Bemerkung. Sie erscheint morgen als Rundschreiben.",
                "Frau Elster lächelt. Buchhaltung bittet um Ruhe.",
                "Endabrechnung heute. Bitte keine plötzlichen Ausgaben."
            ]
        ]
    },
    /* end of the theme weeks */

    /* What a theme week does to the pages, in two tellings: a line over each of
       five of them (engine/intranet_pages.js). */
    themePages: {
        visit: [
            {
                canteen: "Während des Besuchs heißt die Kantine 'Restaurant'. Zu diesem Zweck steht jeder Teller auf einem zweiten Teller.",
                sales: "Während des Besuchs gelten alle Abschlüsse als Erfolge. Die geplatzten gelten als große Erfolge.",
                people: "Melden Sie sich diese Woche bitte mit vollem Namen und einem Lächeln. Das Lächeln wird stichprobenartig angerufen.",
                hr: "Die Zentrale möchte eventuell Personalakten einsehen. Bitte seien Sie rückwirkend nett gewesen.",
                desk: "Störungen werden während des Besuchs nicht gemeldet, sondern beiläufig erwähnt."
            },
            {
                canteen: "Der Besuch isst möglicherweise mit. Loben Sie das Essen bitte in Hörweite, aber so, dass man es Ihnen glaubt.",
                sales: "Markus führt den Besuch persönlich an dieser Wand entlang. Zwei Quadratmeter davon sind schon verkauft.",
                people: "Bitte verbinden Sie Anrufe aus der Zentrale nicht weiter. Der letzte wurde mit sich selbst verbunden und dauert noch an.",
                hr: "Falls Sie gefragt werden, ob Sie gern hier arbeiten: Die Antwort hängt auf jedem Stockwerk neben dem Feuerlöscher.",
                desk: "Räume können weiterhin gebucht werden. Bitte sehen Sie darin beschäftigt aus. Ordner zum Tragen gibt es am Empfang."
            }
        ],
        audit: [
            {
                canteen: "Die Prüfer haben nach dem Rezept der Soße gefragt. Die Küche verweigert die Aussage.",
                sales: "Für die Betriebsprüfung geschwärzt. Bitte die Balken nicht mit der Maus markieren, das wäre Akteneinsicht.",
                people: "Fragen der Prüfer beantwortet nur Frau Elster. Wenn Sie nicht Frau Elster sind, sind Sie gerade in einem Termin.",
                hr: "Herr Weich hat mehr Personalakten gezählt, als wir Mitarbeiter haben. Eine davon gehört einem Stein.",
                desk: "Belege können nicht mehr nachgereicht werden. Bitte reichen Sie sie vor."
            },
            {
                canteen: "Frau Nagel hat die Fischstäbchen nachgezählt. Es sind jetzt wieder vier.",
                sales: "Nach der letzten Prüfung blieb von dieser Seite ein Komma übrig. Wir haben diesmal gleich selbst geschwärzt. Markieren verboten.",
                people: "Bitte rufen Sie die Prüfer nicht an, um dann aufzulegen. Sie heften das ab.",
                hr: "Für die Nachprüfung wurden alle Akten geordnet, und zwar nach Farbe. Es sieht sehr schön aus.",
                desk: "Anträge bitte dreifach: einmal für uns, einmal für die Prüfer, einmal zum Verlegen."
            }
        ],
        move: [
            {
                canteen: "Die Kantine zieht nicht um. Die Schlange schon, sie beginnt jetzt im Treppenhaus.",
                sales: "Die Wand der Abschlüsse ist eingepackt. Sie sehen ein Foto der Wand.",
                people: "Die Raumangaben werden jede Nacht berichtigt und stimmen dann bis zum Morgen.",
                hr: "Ihre Personalakte ist umgezogen. Wohin, steht in Ihrer Personalakte.",
                desk: "Gebuchte Räume finden statt. Wo, erfahren Sie dort."
            },
            {
                canteen: "Das Besteck liegt in Karton 8. Der liegt in Karton 9.",
                sales: "Der Vertrieb ist zurück auf seiner alten Etage. Er hatte sie in der Zwischenzeit vermietet.",
                people: "Nach dem Rückumzug sind alle Raumangaben wieder so falsch wie vorher, nur bei anderen Kollegen.",
                hr: "Human Capital sitzt vorübergehend im Aufzug. Sprechzeit ist, wenn er hält.",
                desk: "Wer in einem Karton arbeitet, bucht ihn bitte vorher. Gestern saßen zwei Kollegen im selben."
            }
        ],
        cuts: [
            {
                canteen: "In der Sparwoche wird der Speiseplan jeden Tag etwas leichter. Der Preis bleibt stabil.",
                sales: "Verträge werden ab sofort nur noch einseitig bedruckt. Die Rückseite hatte ohnehin nie jemand gelesen.",
                people: "Telefonate sind auf neunzig Sekunden begrenzt. Bitte legen Sie Begrüßung und Verabschiedung zusammen: 'Tschallo'.",
                hr: "Lob wird in dieser Woche gesammelt und am Freitag einmal für alle ausgesprochen.",
                desk: "Dieses Formular spart Papier, indem es abends gelöscht wird."
            },
            {
                canteen: "Der Nachtisch wird eingespart. Es gab zwar keinen, er stand aber in der Kalkulation.",
                sales: "Markus fährt diese Woche mit dem Bus zum Kunden. Der Busfahrer hat schon unterschrieben.",
                people: "Jede zweite Durchwahl ist abgeschaltet. Bitte wählen Sie immer beide.",
                hr: "Stellen werden in dieser Woche nicht ausgeschrieben, sondern nur ausgesprochen, und zwar leise.",
                desk: "Räume werden nicht mehr geheizt, sondern voll besetzt."
            }
        ]
    },

    /* What the week of savings takes off the plan, day by day, in two tellings. */
    themeMenu: {
        cuts: [
            ["Ohne Parmesan. Er wird aber herumgezeigt.", "Die Pommes werden einzeln ausgegeben.", "Statt Ananas gibt es heute deren Saft, in Scheiben.", "Das Schnitzel ist jetzt beidseitig verwendbar.", "Zwei Stäbchen je Person. Die anderen beiden sind Rücklagen."],
            ["Nudeln werden nach Länge berechnet.", "Curry oder Wurst.", "Ein Huhn für alle. Bitte denken Sie an die, die nach Ihnen kommen.", "Die Panade wird gestellt, das Schnitzel bringen Sie mit.", "Der Spinat ist Dekoration und bleibt auf dem Teller."]
        ]
    },

    /* While headquarters is in the house, the systems are all well. */
    friendly: [
        { label: "Kaffeemaschine (IT)", value: "Freut sich auf Sie", tone: "good" },
        { label: "Main Server", value: "Duftet leicht", tone: "good" },
        { label: "Drucker (3. OG)", value: "Ruht in sich", tone: "good" },
        { label: "Datensicherung", value: "Aber natürlich", tone: "good" },
        { label: "Telefonanlage", value: "Lächelt hörbar", tone: "good" },
        { label: "Klima (Serverraum)", value: "Familiär", tone: "good" },
        { label: "Notstromversorgung", value: "Voller Tatendrang", tone: "good" },
        { label: "Tür (Serverraum)", value: "Sehr anhänglich", tone: "good" }
    ],
    friendlyKpi: { value: "0", text: "Offene Tickets werden für die Dauer des Besuchs als 'Gäste' geführt." },

    /* ================================================================
       BREAKING NEWS
       One line over the page, three of them a day. No times of day and
       no weekdays in them: nobody knows when they are read.
       ================================================================ */
    breaking: [
        "Der Kopierer im dritten Stock druckt wieder. Was, ist noch unklar.",
        "Kantine meldet Dessert. Einzelheiten folgen.",
        "Die letzte Eilmeldung war keine.",
        "Raum 1.14 ist besetzt. Von wem, wird geprüft.",
        "Parkplatz 7 ist frei. Nicht mehr.",
        "Der nächste Feueralarm ist eine Übung. Der übernächste nicht.",
        "Das WLAN-Passwort wurde geändert. Das neue finden Sie im WLAN.",
        "Die Geschäftsleitung dementiert, was gleich im Intranet steht.",
        "Gefunden: ein linker Schuh. Erste Etage, Vertrieb.",
        "Heizung im zweiten Stock auf Wunsch wärmer, auf Beschwerde kälter.",
        "Die Rolltreppe ist repariert. Bitte melden, wer eine gesehen hat.",
        "Neue Kugelschreiber eingetroffen. Bitte Bezugsschein ausfüllen, mit Kugelschreiber.",
        "Aufzug hält heute auf Wunsch. Auf wessen, ist nicht bekannt.",
        "Betriebsrat erreichbar. Falscher Alarm, es war die Mailbox.",
        "Das Handbuch zum neuen Telefon ist da. Das Telefon folgt.",
        "Besucherparkplatz gesperrt. Grund: Besuch.",
        "In Konferenzraum B brennt Licht. Wer es war, darf es behalten.",
        "Der Schredder im ersten Stock ist wieder leer. Bitte nicht alle auf einmal.",
        "Vermisst wird ein Meeting. Es dauerte zuletzt zwei Stunden.",
        "Heute keine Vorkommnisse. Eine Liste hängt aus.",
        "Der Wasserspender gurgelt wieder. Fachleute sprechen von einem Rückfall.",
        "Neuer Rekord im Treppenhaus. In welcher Richtung, wird untersucht.",
        "Der Drucker im Erdgeschoss meldet Papierstau. Das Papier meldet Druckerstau.",
        "Alle Mülleimer tragen jetzt Namen. Bitte bleiben Sie höflich.",
        "Einladung zum letzten Sommerfest verschickt. Es soll schön gewesen sein.",
        "Zwei Kollegen heißen ab heute Thomas. Einer hieß schon vorher so.",
        "Rauchmelder im zweiten Stock getestet. Er hat bestanden, die Torte nicht.",
        "Der Parkscheinautomat gibt wieder Wechselgeld. Von wem, ist unklar.",
        "Die Notausgänge wurden gezählt. Bitte geben Sie den fehlenden zurück.",
        "Der Betriebsausflug ist zurück. Zwei fehlen, drei sind neu.",
        "Aus gegebenem Anlass: Der Feuerlöscher ist kein Türstopper. Die Tür hat ihn trotzdem gern.",
        "Die neue Telefonliste ist da. Sie ist nach Lautstärke sortiert.",
        "Das Lager meldet: gefunden. Gesucht hatte niemand.",
        "Der Flurfunk ist vorübergehend gestört. Bitte nutzen Sie so lange das Intranet.",
        "Im Fahrradkeller steht ein Boot. Der Halter möge es bitte umparken.",
        "Die Geschäftsleitung ist im Haus. Bitte verhalten Sie sich wie immer, nur anders.",
        "Wetterbericht für den vierten Stock: stickig, später Tür auf.",
        "Kopfschmerztabletten am Empfang wieder erhältlich. Das Meeting von vorhin wird fortgesetzt.",
        "Der Kugelschreiber aus Raum 1.14 ist wieder da. Er war in Frankfurt.",
        "Bitte antworten Sie nicht mehr auf Eilmeldungen.",
        "Die Serviettenspender wurden aufgefüllt. Mit Protokollen.",
        "Das Firmenlogo ist um zwei Millimeter gewandert. Eine Suche wurde eingeleitet.",
        "Aufzug B ist schneller geworden. Aufzug A möchte darüber nicht sprechen.",
        "Im Großraumbüro wurde ein Echo bemerkt. Es war anderer Meinung.",
        "Neue Regel im Treppenhaus: Gegangen wird rechts. Gestanden auch.",
        "Der Defibrillator ist geladen. Die Stimmung folgt.",
        "Vor dem Aufzug liegt eine Schraube. Es besteht vermutlich kein Zusammenhang.",
        "Die Kantine hat einen Stern bekommen. Er lag noch von Weihnachten im Lager.",
        "Der Praktikant von neulich ist jetzt Abteilungsleiter. Es ging alles sehr schnell.",
        "Wegen Überfüllung geschlossen: der Raum der Stille.",
        "Alle Fundsachen wurden abgeholt. Von wem, wüsste das Fundbüro gern.",
        "Das Faxgerät hat sich gemeldet. Es geht ihm gut.",
        "Die Spülmaschine ist fertig. Der Betriebsrat prüft, wer sie so weit gebracht hat.",
        "Besuch im Foyer: Bitte sehen Sie beschäftigt aus. Danke, das reicht.",
        "Der Müllwagen war da. Falls Sie etwas suchen: nein.",
        "Die Fenster wurden geputzt. Es gibt draußen einen Baum.",
        "Ein Kunde hat sich verlaufen und arbeitet seit heute in der Buchhaltung.",
        "Herr Petzold hat nichts beanstandet. Ein Arzt ist unterwegs.",
        "Der Tacker im dritten Stock ist leer. Die Angehörigen wurden verständigt.",
        "Im Keller brennt Licht. Der Hausmeister sagt, das ist nicht seins."
    ],

    /* ================================================================
       SIX STORIES IN FIVE PARTS
       Five parts, told one a day: the six take turns, three at a time in a
       week, and whoever plays single days gets the next part with the next
       day. So each part has to stand on its own, and none names a weekday or
       a week. The keys mon to fri are the order, not the day.
       ================================================================ */
    saga: {
        umbrella: {
            mon: { who: "gabi", text: "Der Schirm mit den Fröschen steht immer noch bei mir. Er tropft. Es hat seit zwei Wochen nicht geregnet.",
                   say: [["egon", "Ist kein Wasser."], ["kevin", "wie, ist kein wasser"]] },
            tue: { who: "elster", text: "Der Froschschirm vom Empfang wurde inventarisiert: FS-01, neun Frösche. Er gilt bis zur Abholung als Betriebsvermögen und wird über fünf Jahre abgeschrieben.",
                   say: [["gabi", "Es sind zehn Frösche. Einer ist innen."]] },
            wed: { who: "chantal", text: "Ihr Lieben, der Froschschirm vom Empfang braucht einen NAMEN! Vorschläge bitte bis heute Nachmittag 🐸☂️",
                   say: [["kevin", "schirmherr"], ["wichtig", "Der Titel ist vergeben."]] },
            thu: { who: "gabi", text: "Heute wollte ein Herr den Froschschirm abholen. Er wusste nicht, wie viele Frösche drauf sind. Ich habe ihn weggeschickt.",
                   say: [["elster", "Korrekt."], ["markus", "Das war ein KUNDE."]] },
            fri: { who: "gabi", text: "Der Froschschirm ist weg! Im Ständer lag nur noch ein Dankeskärtchen. Es ist feucht.",
                   say: [["egon", "Hab ihn an den Teich gestellt."], ["kevin", "WIR HABEN EINEN TEICH?"]] }
        },
        kitchen: {
            mon: { who: "chantal", text: "Die Teeküche heißt ab heute NOURISH HUB ✨ Das Schild ist bestellt!",
                   say: [["egon", "An der Tür steht Teeküche. Das ist geklebt."]] },
            tue: { who: "egon", text: "Schild für die Teeküche ist da. Geliefert wurde NOURISH HUP. Hängt.",
                   say: [["markus", "Hup."], ["kevin", "hup"], ["chantal", "Es heißt HUB 😭"]] },
            wed: { who: "wichtig", text: "Ich habe heute den Nourish Hup besucht. Ein starker Raum. Wofür ist er?",
                   say: [["gabi", "Tee."]] },
            thu: { who: "elster", text: "Für die Kostenstelle 'Teeküche' gibt es keinen Raum mehr und für den Raum 'Nourish Hup' keine Kostenstelle. Milch kann heute nicht gebucht werden.",
                   say: [["markus", "Und wenn man sie einfach kauft?"], ["elster", "Das habe ich nicht gelesen."]] },
            fri: { who: "egon", text: "Das Schild mit dem Hup ist runtergefallen. Drunter steht Teeküche. Lass ich so.",
                   say: [["chantal", "Zurück zu den WURZELN!! Das war von Anfang an die Idee 🌱"]] }
        },
        smiles: {
            mon: { who: "wichtig", text: "Ich zähle jetzt das Lächeln im Aufzug. Stand heute früh: null. Ich bin allein gefahren.",
                   say: [["chantal", "Der Spiegel zählt auch!! 🪞"]] },
            tue: { who: "wichtig", text: "Meine Zählung im Aufzug: bisher drei Lächeln. Zwei davon galten einem Handy.",
                   say: [["kevin", "eins war meins. war ein video mit einer ziege"]] },
            wed: { who: "wichtig", text: "Im Aufzug hat heute eine Mitarbeiterin gelächelt, ist ausgestiegen und hat dann aufgehört. Ich habe es durch den Türspalt gesehen.",
                   say: [["gabi", "Das war ich. Das bleibt auch so."]] },
            thu: { who: "sabine", text: "Das Lächeln im Aufzug ist freiwillig und wird ab sofort erfasst. Bitte nennen Sie beim Einsteigen Ihre Personalnummer.",
                   say: [["markus", "Zählt Lachen doppelt?"], ["elster", "Nein."]] },
            fri: { who: "wichtig", text: "Das Endergebnis aus dem Aufzug: siebzehn Lächeln, sechzehn davon heute und alle abwärts.",
                   say: [["egon", "Gibt auch eine Treppe."]] }
        },
        parcel: {
            mon: { who: "gabi", text: "Hier steht ein Paket für Herrn Tiedemann. Haben wir einen Herrn Tiedemann?",
                   say: [["sabine", "Nicht in den Unterlagen."], ["egon", "Nicht im Keller."]] },
            tue: { who: "sabine", text: "Zur Klärung der Sache Tiedemann wurde vorsorglich eine Personalakte angelegt. Er hat noch dreißig Tage Urlaub.",
                   say: [["markus", "Glückwunsch, Tiedemann."]] },
            wed: { who: "markus", text: "Tiedemann ist ein guter Mann. Hab ihm drei Mails geschrieben, auf jede kam in einer Sekunde eine Antwort. Da können sich hier einige was abschauen.",
                   say: [["halgerd", "Es ist eine Abwesenheitsnotiz."], ["markus", "Aber freundlich."]] },
            thu: { who: "wichtig", text: "Herr Tiedemann ist mein Mitarbeiter der Woche. Ich beobachte ihn schon lange. Er drängt sich nicht auf.",
                   say: [["sabine", "Für den Aushang fehlt uns noch ein Foto."], ["egon", "Nehmt das Paket."]] },
            fri: { who: "gabi", text: "Der Bote war wieder da. Herr Tiedemann arbeitet nebenan, das Paket ist jetzt drüben. Es war ein Locher.",
                   say: [["chantal", "Er war immer so ein ruhiger Mensch 😢"], ["sabine", "Der Resturlaub verfällt."]] }
        },
        beep: {
            mon: { who: "petzold", text: "In der zweiten Etage piept etwas. Alle elf Minuten, ein Mal.",
                   say: [["kevin", "bei mir nicht"], ["kevin", "jetzt doch"]] },
            tue: { who: "facility", text: "Das Piepen wurde geortet. Es kommt aus dem Raum nebenan.",
                   say: [["gabi", "Aus welchem?"], ["facility", "Das kommt darauf an, wo Sie stehen."]] },
            wed: { who: "chantal", text: "Das Piepen ist ein GESCHENK! Bei jedem Ton atmen wir gemeinsam ein 🧘‍♀️",
                   say: [["elster", "Und wann wieder aus?"]] },
            thu: { who: "egon", text: "Hab den Rauchmelder getauscht, die Uhr und einen Kollegen. Piept noch.",
                   say: [["oezdemir", "Der Kollege bin ich. Hier unten piept es auch."]] },
            fri: { who: "egon", text: "Es war das Suchgerät von Facility Management. Das piept, solange es nichts findet.",
                   say: [["petzold", "Wonach hat es gesucht?"], ["facility", "Nach dem Piepen."]] }
        },
        clock: {
            mon: { who: "gabi", text: "Die Uhr am Empfang geht vier Minuten vor. Seit heute früh kommen alle zu spät.",
                   say: [["markus", "Ich war pünktlich. Auf meinem Handy."]] },
            tue: { who: "elster", text: "Vier Minuten mal 140 Mitarbeitende ergeben neun Stunden und zwanzig Minuten am Tag. Ich möchte wissen, wo die sind.",
                   say: [["egon", "In der Uhr."]] },
            wed: { who: "wichtig", text: "Wir stellen die Uhr nicht zurück. Wir sind unserer Zeit voraus. Bitte ziehen Sie alle anderen Uhren nach.",
                   say: [["kevin", "wie viele andere"], ["egon", "31."]] },
            thu: { who: "egon", text: "Alle 31 Uhren vorgestellt. Die am Empfang auch.",
                   say: [["gabi", "Die ging doch schon vor."], ["egon", "Alle, hieß es."]] },
            fri: { who: "gabi", text: "Die Uhr am Empfang ist in der Reparatur. An der Wand ist jetzt ein heller Kreis. Die Leute schauen hin, nicken und gehen weiter.",
                   say: [["markus", "Ist es da schon drei?"], ["gabi", "Gleich."]] }
        },
        goose: {
            mon: { who: "egon", text: "Auf dem Parkplatz sitzt eine Gans. Stellplatz 9. Sie hat keinen Ausweis dabei.",
                   say: [["gabi", "Soll ich ihr einen machen?"]] },
            tue: { who: "facility", text: "Zur Gans auf Stellplatz 9: Stellplätze werden nach Wartezeit vergeben. Die Gans wurde in die Liste eingetragen.",
                   say: [["juergen", "An welcher Stelle?"], ["facility", "Vor Ihnen."]] },
            wed: { who: "markus", text: "Die Gans vom Parkplatz hat heute einen Kunden bis zum Eingang gebracht. Er hat sofort unterschrieben. Er wollte nicht mehr raus.",
                   say: [["wichtig", "Einstellen."]] },
            thu: { who: "sabine", text: "Der Gans vom Parkplatz wurde ein Arbeitsvertrag vorgelegt. Sie hat ihn gegessen. Das gilt nach Rücksprache als Annahme.",
                   say: [["council", "Wir vertreten sie gern."]] },
            fri: { who: "egon", text: "Die Gans vom Parkplatz ist weitergeflogen. Richtung Süden. Auf Stellplatz 9 liegt ein Ei.",
                   say: [["leuchter", "Hier unten steht eine Gans am Empfang. Sie sagt, sie sei versetzt worden."]] }
        },
        bust: {
            mon: { who: "purchasing", text: "Die Büste der Geschäftsleitung ist eingetroffen. Sie wiegt 90 Kilo und blickt nach links.",
                   say: [["wichtig", "Rechts wäre dynamischer."]] },
            tue: { who: "egon", text: "Die Büste vom Chef steht jetzt im Foyer. Sie guckt genau auf die Herrentoilette.",
                   say: [["juergen", "Ich geh jetzt immer in den Dritten."]] },
            wed: { who: "gabi", text: "Mit der Büste im Foyer haben sich heute vier Besucher unterhalten. Einer meinte, so gut habe ihm hier noch keiner zugehört.",
                   say: [["wichtig", "Das habe ich gern getan."]] },
            thu: { who: "chantal", text: "Ich hab der Büste im Foyer eine Mütze gestrickt!! Jetzt wirkt sie viel nahbarer 🧶",
                   say: [["wichtig", "Wer ist der Herr mit der Mütze?"]] },
            fri: { who: "wichtig", text: "Ich habe heute im Foyer lange vor meiner Büste gestanden. Diese Haltung! Diese Ruhe!",
                   say: [["egon", "Das war der Garderobenständer. Die Büste ist beim Polieren."]] }
        },
        holdmusic: {
            mon: { who: "gabi", text: "Die Zentrale bekommt eine neue Warteschleifenmusik. Vorschläge bitte an mich. Keine eigenen Aufnahmen.",
                   say: [["markus", "Zu spät. Hab schon gesungen."]] },
            tue: { who: "markus", text: "In der Warteschleife singe ab heute ich! Zwei Minuten vierzig, die zweite Strophe mit Gefühl.",
                   say: [["plomp", "Die Leute legen nicht mehr auf. Sie fragen, ob es ihm gut geht."]] },
            wed: { who: "plomp", text: "Wegen des Gesangs in der Warteschleife hat heute jemand angerufen, der gar kein Kunde ist. Er wollte es seiner Frau vorspielen.",
                   say: [["markus", "Nummer??"]] },
            thu: { who: "elster", text: "Für den Gesang in der Warteschleife liegt mir eine Rechnung des Künstlers vor. Der Künstler ist hier angestellt und schreibt 'gern bar'.",
                   say: [["markus", "Das ist in der Branche so."]] },
            fri: { who: "gabi", text: "In der Warteschleife läuft wieder das alte Klavier. Ein Herr hat vor Erleichterung geweint und dann vergessen, warum er anruft.",
                   say: [["markus", "Banausen."]] }
        },
        hole: {
            mon: { who: "egon", text: "In der Wand zwischen Buchhaltung und Vertrieb ist ein Loch. Faustgroß. Ich mach es zu, sobald mir einer sagt, von welcher Seite es kommt.",
                   say: [["elster", "Von der anderen."], ["markus", "Von der anderen!"]] },
            tue: { who: "markus", text: "Durch das Loch in der Wand zur Buchhaltung kann man Belege schieben. Die beste Idee, die dieses Haus je hatte!",
                   say: [["elster", "Sie kommen alle zurück."]] },
            wed: { who: "elster", text: "Das Loch in der Wand zum Vertrieb hat ab sofort Öffnungszeiten. Sie hängen daneben.",
                   say: [["juergen", "Da steht 'Nein'."]] },
            thu: { who: "sabine", text: "Wegen des Lochs in der Wand gelten Buchhaltung und Vertrieb baurechtlich als ein Raum. Wir gratulieren zur Zusammenlegung.",
                   say: [["elster", "Ich lege Widerspruch ein."], ["markus", "Ich auch! Das ist das erste Mal, dass wir einer Meinung sind."]] },
            fri: { who: "egon", text: "Das Loch zwischen Buchhaltung und Vertrieb ist zu. Dann wollte ich ein Bild drüberhängen. Jetzt sind es zwei.",
                   say: [["elster", "Zwei Bilder?"], ["egon", "Löcher."]] }
        },
        step: {
            mon: { who: "petzold", text: "Die Treppe vom zweiten in den dritten Stock hat 21 Stufen. Die Treppe vom dritten in den zweiten hat 20. Ich gehe dem nach.",
                   say: [["egon", "In welche Richtung?"]] },
            tue: { who: "petzold", text: "Treppe zwischen zweitem und drittem Stock, neue Zählung mit Zeugin: aufwärts 21 Stufen, abwärts 20.",
                   say: [["kirchner", "Ich hatte 22. Aber ich habe zwischendurch telefoniert."]] },
            wed: { who: "aluhut", text: "Eine Treppenstufe, die nur aufwärts da ist. Ich arbeite seit Jahren im Einkauf und sage Ihnen: So etwas kann man nicht bestellen.",
                   say: [["purchasing", "Doch. Sechs Wochen Lieferzeit."]] },
            thu: { who: "elster", text: "Falls die fehlende Treppenstufe auftaucht: Sie ist seit Jahren abgeschrieben und darf kostenfrei betreten werden.",
                   say: [["wichtig", "Kann man sie in den fünften Stock legen?"]] },
            fri: { who: "egon", text: "Das mit der Treppenstufe ist geklärt. Bin mal hinter Herrn Petzold runtergegangen. Die letzte springt er.",
                   say: [["petzold", "Das ist korrekt."], ["gabi", "Er landet sehr elegant."]] }
        },
        pens: {
            mon: { who: "purchasing", text: "5.000 Kugelschreiber mit Firmenaufdruck sind da. Gedruckt wurde 'GlobalCrop'. Ein Umtausch ist ausgeschlossen.",
                   say: [["kunz", "Schreiben tun sie."]] },
            tue: { who: "chantal", text: "'GlobalCrop' auf den Kugelschreibern ist eine CHANCE! Crop heißt Ernte! Wir sind jetzt auch was mit Natur 🌾",
                   say: [["wichtig", "Ich prüfe das als Geschäftsfeld."]] },
            wed: { who: "markus", text: "Wegen der GlobalCrop-Kugelschreiber hat heute ein Landwirt angerufen. Er nimmt zwölf Tonnen!",
                   say: [["elster", "Zwölf Tonnen wovon?"], ["markus", "Das hat er nicht gefragt."]] },
            thu: { who: "kunz", text: "An der Rampe steht ein Traktor. Der Fahrer hat einen Kugelschreiber von uns und will wissen, was wir so anbauen.",
                   say: [["canteen", "Wir hätten Gurken."]] },
            fri: { who: "sabine", text: "Der Ersatz für die GlobalCrop-Kugelschreiber ist da. Aufgedruckt ist diesmal 'GobalCorp'. Bitte behandeln Sie das vertraulich.",
                   say: [["egon", "Ich hol die alten wieder rauf."]] }
        }
    },

    /* ================================================================
       QUESTION OF THE DAY
       Three answers in the same order every time: the honest one, the one
       they want, the odd one. The rules know them by that place.
       ================================================================ */
    surveys: [
        { id: "mood", q: "Wie fühlen Sie sich heute an Ihrem Arbeitsplatz?", opts: [
            ["Müde.", "Ihre Müdigkeit wurde als 'tiefe Verbundenheit' gewertet."],
            ["Gesehen.", "Das freut uns. Wir sehen Sie auch. Kamera 4."],
            ["Wie Teppich.", "Der Teppich im zweiten Stock hat dasselbe geantwortet."] ] },
        { id: "coffee", q: "Wie zufrieden sind Sie mit dem Kaffee?", opts: [
            ["Gar nicht.", "Ihre Kritik hängt jetzt neben der Maschine. Die Maschine hat sie gelesen."],
            ["Er führt uns zusammen.", "Schön gesagt! Dürfen wir das auf einen Becher drucken? Es ist schon gedruckt."],
            ["Welcher Kaffee?", "Eine berechtigte Frage. Sie wurde an das Labor weitergegeben."] ] },
        { id: "meetings", q: "Wie viele Meetings wünschen Sie sich pro Tag?", opts: [
            ["Keins.", "Wir laden Sie zu einem Gespräch über Ihre Antwort ein. Es dauert neunzig Minuten."],
            ["Eins mehr.", "Danke! Es ist bereits in Ihrem Kalender."],
            ["Eins, aber endlos.", "Dieses Meeting läuft seit März in Raum 1.14."] ] },
        { id: "leader", q: "Wie beschreiben Sie den Führungsstil der Geschäftsleitung?", opts: [
            ["Abwesend.", "Die Geschäftsleitung konnte Ihre Antwort leider nicht entgegennehmen."],
            ["Inspirierend.", "Ihre Antwort wurde gerahmt."],
            ["Mit dem Rücken zur Tür.", "Die Tür wurde befragt. Sie möchte sich nicht äußern."] ] },
        { id: "break", q: "Was tun Sie in Ihrer Pause?", opts: [
            ["Pause.", "Danke für Ihre Offenheit. Die Dauer wurde notiert."],
            ["Ich freue mich auf die Arbeit.", "Dann können wir die Pause auch kürzen."],
            ["Ich höre den Lüftern zu.", "Die Lüfter haben Sie vermisst."] ] },
        { id: "warmth", q: "Wie empfinden Sie die Raumtemperatur?", opts: [
            ["Zu kalt.", "Bitte rücken Sie näher zusammen. Das stärkt auch das Team."],
            ["Gemeinschaftlich.", "Genau so war sie gemeint."],
            ["Ich bin die Raumtemperatur.", "Facility Management meldet sich bei Ihnen, um Sie einzustellen."] ] },
        { id: "slogan", q: "Welcher Slogan passt zu uns?", opts: [
            ["'Läuft. Meistens.'", "Der Vorschlag wird juristisch geprüft, wegen 'Läuft'."],
            ["'Morgen beginnt gestern.'", "Der Slogan stammt von der Geschäftsleitung. Sie haben Geschmack."],
            ["'Bitte wenden.'", "Der Vorschlag steht jetzt auf der Rückseite der Broschüre."] ] },
        { id: "trust", q: "Vertrauen Sie darauf, dass diese Umfrage anonym ist?", opts: [
            ["Nein.", "Schade, Herr Müller."],
            ["Ja. Gezeichnet: Müller, IT", "Vielen Dank. Ihre Unterschrift wurde anonymisiert."],
            ["Wer fragt?", "Das können wir Ihnen aus Datenschutzgründen nicht sagen."] ] },
        { id: "future", q: "Wo sehen Sie sich in fünf Jahren?", opts: [
            ["Zu Hause.", "Homeoffice ist derzeit nicht vorgesehen."],
            ["Genau hier.", "Wir auch. Ihr Stuhl wurde bis dahin verlängert."],
            ["Unter dem Tisch.", "Bitte klären Sie das mit dem Brandschutz."] ] },
        { id: "lift", q: "Nehmen Sie den Aufzug oder die Treppe?", opts: [
            ["Den Aufzug.", "Ihre Beine wurden informiert."],
            ["Die Treppe, zweimal täglich.", "Großartig! Dann können wir Ihren Platz im Aufzug weitervermieten."],
            ["Ich bin noch drin.", "Hilfe ist unterwegs. Sie nimmt die Treppe."]
        ] },
        { id: "desk", q: "Wie oft räumen Sie Ihren Schreibtisch auf?", opts: [
            ["Nie.", "Danke. Ihr Schreibtisch wird ab sofort als Archiv geführt."],
            ["Täglich, gern vor Publikum.", "Vorbildlich! Das Publikum wurde eingeladen."],
            ["Er räumt mich auf.", "Wir haben nachgesehen. Sie lagen in der zweiten Schublade."] ] },
        { id: "values", q: "Welcher unserer Unternehmenswerte bedeutet Ihnen am meisten?", opts: [
            ["Welche gibt es?", "Vier. Sie hängen in dem Flur, durch den Sie jeden Morgen gehen. In Gold."],
            ["Alle gleich viel.", "Das ist richtig. Die anderen Antworten waren nur zur Probe da."],
            ["Der Restwert.", "Die Buchhaltung möchte Sie kennenlernen."] ] },
        { id: "feedback", q: "Wie geben Sie Feedback am liebsten?", opts: [
            ["Gar nicht. Es ändert ja nichts.", "Danke für dieses Feedback."],
            ["Wertschätzend und auf Folien.", "Wunderbar. Höchstens vierzig, bitte. Der Saal ist gebucht."],
            ["Durch die Wand.", "Das Nebenzimmer bestätigt das. Es bittet um kürzere Sätze."] ] },
        { id: "unread", q: "Wie viele ungelesene E-Mails haben Sie gerade?", opts: [
            ["Zu viele.", "Diese Antwort wurde Ihnen soeben per E-Mail bestätigt."],
            ["Keine. Ich lese alles.", "Dann kennen Sie ja den Anhang von neulich. Wie fanden Sie Seite 90?"],
            ["Die E-Mails lesen mich.", "Stimmt. Bei Ihnen sind sie auf Seite 4 eingeschlafen."] ] },
        { id: "homeoffice", q: "Wie stehen Sie zum Homeoffice?", opts: [
            ["Ab sofort, bitte.", "Ihr Antrag wurde abgelehnt. Sie können den Bescheid persönlich im Büro abholen."],
            ["Ich bin am liebsten hier.", "Das hat uns gerührt. Ihr Stuhl wird festgeschraubt."],
            ["Ich wohne schon hier.", "Das wissen wir. Die Zahnbürste im Archiv ist aufgefallen."] ] },
        { id: "event", q: "Was wünschen Sie sich vom nächsten Teamevent?", opts: [
            ["Dass es ausfällt.", "Dieser Wunsch bekam die meisten Stimmen. Wir sprechen darüber. Im Hochseilgarten."],
            ["Noch mehr Team.", "Toll! Sie werden mit elf Kollegen zusammengebunden. Das Seil gibt es am Empfang."],
            ["Ein Event ohne Team.", "Auch das bieten wir an. Bitte bringen Sie sich selbst und ein Brötchen mit."] ] },
        { id: "health", q: "Was tun Sie bei der Arbeit für Ihre Gesundheit?", opts: [
            ["Ich gehe pünktlich.", "Das ist uns aufgefallen."],
            ["Ich atme bewusst.", "Sehr gut. Bitte atmen Sie auch in Besprechungen weiter."],
            ["Ich meide die Kantine.", "Die Kantine hat das gelesen. Sie kocht heute nur für Sie."] ] },
        { id: "idea", q: "Wo hatten Sie Ihre letzte gute Idee?", opts: [
            ["Unter der Dusche.", "Wir prüfen, ob die Dusche damit zum Arbeitsplatz gehört."],
            ["In einer Besprechung.", "Wissen Sie noch, in welcher? Wir suchen sie."],
            ["Morgen.", "Notiert. Wir erinnern Sie rechtzeitig daran."] ] },
        { id: "commute", q: "Wie kommen Sie zur Arbeit?", opts: [
            ["Widerwillig.", "Damit sind Sie nicht allein. Es gibt eine Fahrgemeinschaft."],
            ["Mit Vorfreude.", "Bitte melden Sie sich am Empfang. Wir möchten Sie einmal sehen."],
            ["Rückwärts.", "Das erklärt die Kamerabilder. Es sah immer aus wie Feierabend."] ] },
        { id: "esteem", q: "Fühlen Sie sich ausreichend wertgeschätzt?", opts: [
            ["Nein.", "Danke, dass Sie uns das sagen. Das hier war die Wertschätzung."],
            ["Ja, jeden Tag.", "Sehr schön. Dann kann das Programm dafür ja auslaufen."],
            ["Von der Kaffeemaschine.", "Sie hat auch nach Ihnen gefragt."] ] }
    ],

    /* ================================================================
       THE DIRECTORY
       `call` is what one hears on ringing up, two of them in turn. Nothing
       comes of a call. `face` is a colleague's id, or a drawing's name.
       ================================================================ */
    people: [
        { id: "wichtig", face: "wichtig", name: "Dr. Wichtig", role: "Geschäftsleitung", ext: "501", where: "5. OG, hinten, hinter allem", note: "Bitte nur anrufen, wenn Sie bereits verbunden sind.",
          call: ["'Sie sprechen mit der Mailbox von Dr. Wichtig. Hinterlassen Sie keine Nachricht.'", "'Wichtig.' Pause. 'Das war mein Name, nicht Ihr Anliegen.' Klick."] },
        { id: "sabine", face: "form", name: "Sabine", role: "Personalabteilung", ext: "402", where: "4. OG", note: "Sprechzeit nach Vereinbarung. Vereinbarungen nur in der Sprechzeit.",
          call: ["'Schön, dass du dich meldest. Ich schreibe kurz mit.'", "Es läuft Entspannungsmusik. Dann läuft sie rückwärts."] },
        { id: "council", face: "folder", name: "Betriebsrat", role: "Tagt monatlich", ext: "414", where: "4. OG, Tür mit dem Plakat", note: "Jedes Anliegen wird sehr ernst genommen und danach abgeheftet.",
          call: ["'Wir nehmen das sehr ernst. Tagesordnungspunkt neunzehn.'", "Es nimmt jemand ab, sagt 'Sitzung' und legt auf."] },
        { id: "kirchner", face: "sheet", name: "Frau Kirchner", role: "Auftragsbearbeitung", ext: "307", where: "3. OG, Großraum", note: "Status: Abwesend. Sitzt am Platz.",
          call: ["'Ich habe nichts gemacht.' Vier Minuten später: 'Doch.'", "'Moment, ich lese gerade.' Man hört Papier."] },
        { id: "petzold", face: "folder", name: "Herr Petzold", role: "Qualitätssicherung", ext: "311", where: "3. OG, hinter den Ordnern", note: "Geht nach dem vierten Klingeln ran. Das ist so dokumentiert.",
          call: ["'Petzold. Bevor wir anfangen: Mit welcher Absicht rufen Sie an? Ich habe hier ein Feld dafür.'", "Er lässt es viermal klingeln, wie dokumentiert. Dann ist Mittag."] },
        { id: "oezdemir", face: "chart", name: "Frau Özdemir", role: "Projektbüro", ext: "318", where: "3. OG", note: "Passwort siehe Monitor.",
          call: ["'Ich habe das schon gelöst. Frag nicht, wie.'", "'Kurz: ja. Länger habe ich nicht.'"] },
        { id: "plomp", face: "headset", name: "Frau Plomp", role: "Kundenbetreuung", ext: "322", where: "3. OG, Fensterseite", note: "Kennt jeden Kunden mit Vornamen. Die Kunden wissen das nicht.",
          call: ["'Der Getränkehalter geht wieder nicht raus. Aber deswegen rufst DU ja an.'", "'Kundenbetreuung Plomp, was kann ich für Sie … ach, du.'"] },
        { id: "mueller", face: "badge", name: "Müller", role: "IT", ext: "200", where: "2. OG, neben dem Serverraum", note: "Zuständig.",
          call: ["Besetzt.", "Bei dir auf dem Schreibtisch klingelt es. Du gehst nicht ran."] },
        { id: "kevin", face: "kevin", name: "Kevin", role: "IT, Azubi", ext: "201", where: "2. OG, unter Tisch 2", note: "Bitte langsam sprechen. Er schreibt mit.",
          call: ["'IT, Kevin, haben Sie schon … ach so, du bist's. Ich sitz dir gegenüber.'", "Es klingelt am Platz gegenüber. Kevin sieht den Hörer an, dann dich, dann wieder den Hörer."] },
        { id: "halgerd", face: "halgerd", name: "H.A.L.G.E.R.D.", role: "Systemüberwachung", ext: "299", where: "überall", note: "Ruft Sie an.",
          call: ["'Ich weiß, warum Sie anrufen. Ich weiß es seit Dienstag.'", "Es klingelt nicht. Sie ist bereits in der Leitung."] },
        { id: "accounts", face: "elster", name: "Frau Elster", role: "Buchhaltung", ext: "101", where: "1. OG, erster Schreibtisch, mit Blick auf alle anderen", note: "Anrufe werden mit Datum und Dauer erfasst.",
          call: ["'Elster. Sie sprechen seit vier Sekunden.'", "'Haben Sie dafür einen Beleg?' Du hattest noch nichts gesagt."] },
        { id: "sonntag", face: "calendar", name: "Frau Sonntag", role: "Buchhaltung", ext: "102", where: "1. OG", note: "Auch montags erreichbar.",
          call: ["'Einen Moment, ich gebe dem Anruf eine Nummer.'", "'Haben Sie es schon zweimal aus- und wieder eingeschaltet?'"] },
        { id: "meyer", face: "clock", name: "Frau Meyer", role: "Buchhaltung", ext: "104", where: "1. OG", note: "Hat in zehn Minuten einen Termin.",
          call: ["'Ich hab in zehn Minuten einen Termin! Rufen Sie in elf an!'", "'Es ist wieder schwarz. Nein, nicht der Bildschirm. Der Kaffee. Ja, darauf.'"] },
        { id: "wuttke", face: "mail", name: "H. Wuttke", role: "Buchhaltung", ext: "105", where: "1. OG", note: "Bitte keine Mails mit dem Betreff HILFE beantworten. Es sind Einkaufszettel.",
          call: ["'Wuttke. Wer hat Spalte G?'", "'Butter, Eier, Rückruf Müller. Ach, Sie sind das schon.'"] },
        { id: "markus", face: "markus", name: "Markus", role: "Vertriebsleitung", ext: "120", where: "1. OG, meistens im Auto", note: "Ruft zurück. Immer dann.",
          call: ["'Schlechter Empfang, ich fahr grad in einen Tunnel.' Man hört die Kaffeemaschine.", "'Müller! Du, ich hab dich gerade jemandem zugesagt.'"] },
        { id: "juergen", face: "play", name: "Jürgen", role: "Vertrieb", ext: "124", where: "1. OG", note: "Bitte Zeit mitbringen.",
          call: ["'Müller! Gut, dass du anrufst. Setz dich. Es geht um den Mähroboter.'", "'Zur Vorlauftemperatur hatte ich dir noch gar nicht alles erzählt.'"] },
        { id: "chantal", face: "chantal", name: "Chantal", role: "Marketing & Feel-Good", ext: "140", where: "1. OG, der Schreibtisch mit den Lichtern", note: "Meldet sich mit einer Affirmation.",
          call: ["'Du bist genug! Wer ist denn da?'", "'Ich bin grad live, sag mal was Positives!' Zweitausend Leute hören dich atmen."] },
        { id: "lena", face: "bulb", name: "Lena", role: "Marketing, Praktikantin", ext: "143", where: "1. OG, der Klappstuhl", note: "Fragt vorher.",
          call: ["'Darf ich rangehen? Ich bin schon rangegangen. War das falsch?'", "'Marketing, Lena, ich hab nichts gelöscht!' Pause. 'Diesmal.'"] },
        { id: "aluhut", face: "wifi", name: "Herr Aluhut", role: "Einkauf", ext: "–", where: "wird nicht angegeben", note: "Heißt anders. Wünscht keinen Eintrag.",
          call: ["Es raschelt nach Folie. Jemand flüstert: 'Nicht über diese Leitung.'", "'Hier ist niemand.' Er spricht deutlich leiser als niemand."] },
        { id: "gabi", face: "gabi", name: "Gabi", role: "Empfang & Zentrale", ext: "0", where: "EG, vorne", note: "Verbindet Sie. Hört kurz mit, ob es geklappt hat.",
          call: ["'Zentrale, ich verbinde … ach, Müller. Weißt du's schon?'", "'Bleib mal dran, ich hab auf der anderen Leitung was VIEL Besseres.'"] },
        { id: "canteen", face: "tray", name: "Kantine", role: "Senior Nutrition Artist", ext: "030", where: "immer dem Geruch nach", note: "Beschwerden bitte vor dem Essen.",
          call: ["'Senior Nutrition Artist Löffel. Koch gibt es hier keinen.'", "'Gibt noch.' Er sagt nicht, was."] },
        { id: "egon", face: "egon", name: "Egon", role: "Hausmeister", ext: "001", where: "UG, Werkstatt", note: "Lassen Sie es lange klingeln. Er kommt dann hoch.",
          call: ["'Ja.' Stille. 'Was.'", "Es klingelt elfmal. Danach hörst du ihn auf der Treppe."] },
        { id: "kunz", face: "trolley", name: "Herr Kunz", role: "Lager", ext: "010", where: "UG, Rampe", note: "Wenn er anruft, steht schon jemand auf dem Hof.",
          call: ["'Kunz. Kurz, ich hab einen Laster.'", "Im Hintergrund piept etwas rückwärts. 'Später!'"] },
        { id: "blaschke", face: "paw", name: "Herr Blaschke", role: "Gebäudemanagement", ext: "extern", where: "auf dem Dach oder darunter", note: "Erkennt Tiere am Kratzen, auch am Telefon.",
          call: ["'Halten Sie den Hörer mal an die Decke.' Du hältst. 'Taube.'", "'Blaschke. Ich steh grad in einem Schacht, das Netz ist erstaunlich gut.'"] },
        { id: "leuchter", face: "question", name: "Herr Leuchter", role: "Niederlassung Süd", ext: "besetzt", where: "Süden", note: "Ist im Gespräch.",
          call: ["Besetzt.", "Immer noch besetzt. Er telefoniert, wie es heißt, mit dir."] },
        { id: "schmidt", face: "parcel", name: "R. Schmidt", role: "ausgeschieden", ext: "217", where: "ein Karton im Flur", note: "Der Eintrag wird gelöscht, sobald jemand weiß, wie.",
          call: ["'Die gewählte Rufnummer ist nicht vergeben.' Aus dem Flur kommt ein dumpfes Klingeln.", "Es hebt jemand ab. Es ist Pappe zu hören."] }
    ],

    /* ================================================================
       SELF-SERVICE
       The rooms and the ticket to himself. Which room one takes makes no
       difference; two of them are never free.
       ================================================================ */
    rooms: [
        { id: "arche", name: "Arche", note: "Zwei Plätze von jeder Abteilung.", done: "Du sitzt eine halbe Stunde in der Arche. Es kommt niemand, auch nicht zu zweit." },
        { id: "fokus", name: "Fokus", note: "Zwischen Kopierer und Kicker.", done: "Du sitzt in 'Fokus' und hörst dem Kicker zu. Es steht 4:4." },
        { id: "aquarium", name: "Aquarium", note: "Rundum Glas. Bitte nicht klopfen.", done: "Du sitzt im Aquarium und siehst konzentriert aus. Zwei Leute klopfen." },
        { id: "stille", name: "Raum der Stille", note: "Bitte Schuhe ausziehen. Beamer vorhanden.", done: "Im Raum der Stille läuft der Beamer. Du siehst ihm beim Lüften zu." },
        { id: "k1", name: "Meetingpoint K1", note: "Drei Stehplätze, keine Steckdose.", done: "Du stehst in Meetingpoint K1. Nach zehn Minuten nickst du dem Karton zu." },
        { id: "kreativ2", name: "Kreativ 2", taken: true, note: "Projekt Phoenix, ganztägig, Serientermin." },
        { id: "r114", name: "Raum 1.14", taken: true, note: "Laut Belegung frei. Es sitzt jemand drin." }
    ],
    ticket: [
        { id: "slow", t: "Mein Computer ist langsam", r: "Rückfrage des Bearbeiters: 'Langsam im Vergleich zu wem?' Du überlegst, wer das geschrieben hat, und erkennst deinen Stil." },
        { id: "gone", t: "Etwas ist weg", r: "Das Ticket ist angelegt. Danach ist es weg. Du legst ein zweites an, das nach dem ersten sucht, und ziehst es wieder zurück." },
        { id: "other", t: "Sonstiges", r: "Du schreibst 'Sonstiges' in das Feld und schickst es dir selbst. Eine Minute später bist du ehrlich genervt von dem Kerl." }
    ],

    /* ================================================================
       THE SEARCH
       `words` are compared with what somebody types, so they belong to the
       language, like the account names of the personnel files. The first of
       them is what the personnel file shows afterwards.
       ================================================================ */
    search: [
        { id: "holiday", words: ["Urlaub", "Ferien", "frei"], title: "Urlaubsantrag (Formular U-17)", text: "Der Antrag ist drei Monate vor dem Wunsch zu stellen. Der Wunsch ist zu begründen. Freie Tage: siehe 'Freie Tage'." },
        { id: "daysoff", words: ["Freie Tage"], title: "Freie Tage", text: "Siehe 'Urlaub'." },
        { id: "salary", words: ["Gehalt", "Gehaltserhöhung", "Geld", "Lohn"], title: "Gehaltserhöhung", text: "Meinten Sie: Wertschätzung? Für 'Wertschätzung' gibt es 214 Treffer." },
        { id: "praise", words: ["Wertschätzung", "Lob", "Danke"], title: "Wertschätzung", text: "214 Dokumente. Alle sind Entwürfe." },
        { id: "sense", words: ["Sinn", "Sinn des Lebens", "warum"], title: "Sinn", text: "Der Ordner 'Sinn' wurde beim Umzug des Laufwerks nicht mitgenommen. Verwandte Themen: Zweckbindung, Leasing." },
        { id: "synergy", words: ["Synergie", "Synergien"], title: "Synergie", text: "1.204 Treffer in 1.190 Dokumenten. Eine Definition ist nicht darunter." },
        { id: "blame", words: ["Schuld", "Schuldfrage", "Schuldige", "Schuldiger", "wer war das"], title: "Schuldige", text: "Ein Treffer: Müller, IT. Die Trefferliste wird automatisch erstellt." },
        { id: "quit", words: ["Kündigung", "kündigen"], title: "Kündigung", text: "Das Formular ist vergriffen. Rüdiger Schmidt hat 2019 das letzte genommen." },
        { id: "gala", words: ["Gala", "Synergy Gala", "Party", "Feier"], title: "Synergy Gala", text: "Der Zugriff auf dieses Ergebnis ist auf Eingeladene beschränkt. Eingeladene wissen bereits Bescheid." },
        { id: "password", words: ["Passwort", "Kennwort", "Passwörter"], title: "Passwort", text: "Aus Sicherheitsgründen werden Passwörter hier nicht angezeigt. Sie stehen unter den Tastaturen." },
        { id: "coffee", words: ["Kaffee", "Kaffeemaschine"], title: "Kaffee", text: "Die Suche nach Kaffee dauert erfahrungsgemäß elf Minuten und endet im zweiten Stock." },
        { id: "wifi", words: ["WLAN", "Wifi", "Internet"], title: "Internet", text: "Sie befinden sich im Intranet. Das Internet beginnt hinter der Drehtür." },
        { id: "printer", words: ["Drucker", "drucken"], title: "Drucker", text: "Gefunden: 3 Drucker. Davon online: einer. Davon ansprechbar: siehe 'Schuldige'." },
        { id: "rack5", words: ["Rack 5"], title: "Rack 5", text: "Zu Rack 5 liegt ein Dokument vor. Es liegt in Rack 5." },
        { id: "phoenix", words: ["Phoenix", "Projekt Phoenix"], title: "Projekt Phoenix", text: "Ihre Suche nach 'Projekt Phoenix' wurde als Serientermin angelegt." },
        { id: "founder", words: ["Baron", "von Gier", "Gründer"], title: "Baron von Gier", text: "Der Gründer des Hauses. Sein Porträt hängt überall, wo gespart wird." },
        { id: "help", words: ["Hilfe", "help"], title: "Hilfe", text: "Hilfe gibt es unter der Durchwahl 200. Das ist Ihre." },
        { id: "home", words: ["Homeoffice", "Feierabend", "nach Hause"], title: "Feierabend", text: "Meinten Sie: Homeoffice? Für 'Homeoffice' gibt es keine Treffer. Meinten Sie: Feierabend?" },
        { id: "cat", words: ["Katze", "Katzen", "Rüdiger"], title: "Katze", text: "Ein Foto, 14 MB, liegt im Laufwerk der Buchhaltung unter 'Jahresabschluss_final_2'." },
        { id: "mueller", words: ["Müller"], title: "Müller", text: "Zuständig." },
        { id: "bug", words: ["Fehler", "Error", "404"], title: "Fehler", text: "Diese Seite wurde gefunden." },
        { id: "search", words: ["Suche", "suchen", "Google"], title: "Suche", text: "Sie suchen gerade. Bitte warten Sie, bis Sie fertig sind." },
        { id: "nothing", words: ["Nichts", "niemand", "keiner"], title: "Nichts", text: "Ein Treffer. Mehr dazu im Jahresbericht." },
        { id: "help2", words: ["Betriebsausflug", "Ausflug"], title: "Betriebsausflug", text: "Der letzte Ausflug führte in den dritten Stock. Alle sind zurück, bis auf den Obstkorb." }
    ],
    searchNone: [
        "Ihre Suche wurde Ihrer Abteilung mitgeteilt. Die Abteilung hat gefragt, wozu Sie das brauchen.",
        "Vielleicht fragen Sie Gabi.",
        "Es wurde gründlich gesucht. Auch hinter Rack 4.",
        "Der Begriff ist neu. Er wurde zur Abschaffung vorgemerkt."
    ],

    /** What the canteen makes of one to five stars. */
    rating: [
        "Ein Stern. Der Küchenchef hat ihn ausgeschnitten und an die Haube gehängt.",
        "Zwei Sterne. Die Kantine fragt, ob das zusammen vier sind.",
        "Drei Sterne. Jemand in der Küche hat laut 'Drei!' gerufen und sich gefreut.",
        "Vier Sterne. Ihr Urteil wird überprüft.",
        "Fünf Sterne. Der Küchenchef möchte wissen, ob es Ihnen gut geht."
    ],

    /* ================================================================
       THE ARTICLES
       ================================================================ */
    news: {
        // ---------- The emergencies ----------
        ransom: {
            from: "Unternehmenskommunikation", head: "Kurzzeitige Änderung des Hintergrundbilds",
            text: "Auf dem Hauptserver war heute vorübergehend das Motiv eines externen Anbieters zu sehen. Eine Geschäftsbeziehung mit dem Anbieter besteht nicht. Er hatte zehn Bitcoin vorgeschlagen.",
            say: [["markus", "Zehn? Den hätte ich auf vier gehandelt."]],
            told: {
                "boss_ransomware/0": ["halgerd", "Es lag kein Vorfall vor. Ein Administrator saß im Anschluss zwei Minuten still. Das wurde als Pause gebucht."],
                "boss_ransomware/1": ["egon", "Stecker war draußen. Ich hab ihn nicht angefasst."]
            }
        },
        ransomAll: {
            from: "Unternehmenskommunikation", head: "Einheitliches Bildschirmdesign eingeführt",
            text: "Im Zuge der Vereinheitlichung trugen heute vierhundert Arbeitsplätze zeitweise dasselbe Motiv. Die Rückmeldungen waren ebenfalls einheitlich. Die ursprünglichen Hintergründe werden schrittweise wiederhergestellt, sofern sie noch vorhanden sind.",
            say: [["chantal", "Das war übrigens NICHT unser Rot. Unser Rot hat mehr Wärme. 🙏"]],
            told: {
                "boss_ransomware_2/0": ["markus", "24 Stunden Aufschub ohne Gegenleistung. Wer hat das verhandelt? Den will ich im Vertrieb."],
                "boss_ransomware_2/1": ["kevin", "wir haben jetzt 3 netze weniger. war aber eh zu viel auswahl"],
                "boss_ransomware_2/2": ["elster", "Mein Rechner fragt, ob ich das Dateisystem reparieren möchte. Ich habe Ja angekreuzt. Er fragt weiter."]
            }
        },
        fire: {
            from: "Facility Management", head: "Betriebstemperatur zeitweise überschritten",
            text: "Im Serverraum kam es heute zu einer Wärmeentwicklung mit sichtbarem Anteil. Die Rauchmelder haben sich ruhig verhalten und niemanden unnötig beunruhigt. Eine Prüfung ihrer Batterien ist beantragt.",
            say: [["gabi", "Sichtbarer Anteil. Das hat GEBRANNT, Leute."]],
            told: {
                "boss_fire/0": ["elster", "Für das Protokoll: Ich stand in Hausschuhen auf dem Parkplatz. Es sind private Hausschuhe."],
                "boss_fire/1": ["egon", "Zwei Stöße mit dem Löscher. Sauber gemacht."]
            }
        },
        stream: {
            from: "Büro der Geschäftsleitung", head: "Standbild überzeugt fünftausend Investoren",
            text: "Während der heutigen Übertragung setzte Dr. Wichtig vier Sekunden lang bewusst auf die Kraft des Innehaltens. Fünftausend Zuschauer hielten mit inne. Eine Wiederholung ist nicht geplant, aber möglich.",
            say: [["wichtig", "Es war ein Stilmittel. Es war meins."]],
            told: {
                "boss_stream/0": ["chantal", "Danach war alles in 4K und man hat gesehen, dass er schwitzt. Also ICH fand es nahbar. 💦"],
                "boss_stream/1": ["kevin", "der chef als lego figur ist jetzt mein profilbild"]
            }
        },
        ddos: {
            from: "Marketing", head: "Rekordinteresse an unserer Webseite",
            text: "Unsere Seite verzeichnete heute das höchste Besucheraufkommen der Firmengeschichte. Ein Großteil der Gäste war zum ersten Mal bei uns und stellte sehr viele Fragen in sehr kurzer Zeit.",
            say: [["chantal", "Ich habe IMMER gesagt, dass der neue Slogan zieht!! 🚀"]],
            told: {
                "boss_ddos/0": ["markus", "Hat sonst noch jemand kein Internet? Antwort bitte per Fax."],
                "boss_ddos/1": ["gabi", "Übersee kommt gerade nicht durch. Ein Herr aus Boston war am Telefon sehr gefasst."],
                "boss_ddos_1/0": ["halgerd", "Abwehr erfolgreich. Eingesetztes Werkzeug laut Protokoll: ein Ball."],
                "boss_ddos_1/1": ["wichtig", "Ich höre, wir seien komplett vom Internet getrennt. Auch von meinem?"],
                "boss_ddos_1/2": ["kevin", "müller hat währenddessen TEE getrunken. ich hab angst und respekt"]
            }
        },
        heat: {
            from: "Facility Management", head: "Serverraum wechselt auf natürliche Belüftung",
            text: "Die Kühlung des Serverraums ist heute in den Ruhestand gegangen. Bis auf Weiteres wird der Raum nach dem Prinzip 'Umgebung' betrieben. Das Prinzip gilt als besonders sparsam.",
            say: [["elster", "Wo finde ich den Vertrag mit der Umgebung?"]],
            told: {
                "boss_heat/0": ["egon", "Zwei Tauben sind wieder draußen. Die dritte sitzt auf Rack 3 und sieht das nicht ein."],
                "boss_heat/1": ["markus", "Ist es normal, dass man im Vertrieb die Wanduhr hört?"]
            }
        },
        purge: {
            from: "Personalentwicklung", head: "Übung zur Datensparsamkeit erfolgreich",
            text: "In einer unangekündigten Übung hat unsere IT heute gezeigt, wie schnell sich ein Datenbestand reduzieren lässt. Bei elf Prozent wurde die Übung beendet. Das Übungsziel galt als verstanden.",
            say: [["elster", "Elf Prozent wovon?"]],
            told: {
                "boss_db_purge/0": ["kevin", "er hat 3 kabel umgesteckt und dann war es nur noch der testserver. das war wie im film"],
                "boss_db_purge/1": ["kevin", "ROLLBACK COMPLETE. hab mir das als klingelton eingestellt"],
                "boss_db_purge/2": ["gabi", "Falls jemand das Licht sucht: Es kommt wieder, sagt Egon. Er sagt nicht wann."]
            }
        },
        influencer: {
            from: "Marketing", head: "Reichweite im Serverraum gesteigert",
            text: "Ein Content-Partner hat heute ohne Anmeldung unsere Infrastruktur besucht. Die Begegnung mit unserem Personal verlief intensiv. Das Material liegt vor und wird gesichtet.",
            say: [["chantal", "Warum sagt mir NIEMAND, dass wir Creator im Haus haben?? 😩"]],
            told: {
                "boss_tiktok/0": ["kevin", "3 mio aufrufe. ganz oben in den kommentaren steht 'stellt den mann ein'. der arbeitet hier schon"],
                "boss_tiktok/1": ["egon", "Das Pulver fegt der, der gesprüht hat."],
                "boss_tiktok/2": ["elster", "Eine Forderung über ein Mobiltelefon ist eingegangen. Der seelische Schaden ist gesondert ausgewiesen."]
            }
        },
        battery: {
            from: "Facility Management", head: "Notstrombatterie in Würde verabschiedet",
            text: "Eine Einheit der Notstromversorgung hat heute sichtbar an Volumen gewonnen und wurde daraufhin aus dem Bestand genommen. Der Geruch in den oberen Etagen ist unbedenklich und wird als mineralisch beschrieben.",
            say: [["wichtig", "Ich rieche nichts. Ich rieche seit einer Stunde gar nichts."]],
            told: {
                "boss_ups_battery/0": ["markus", "Auf dem Parkplatz ist ein Brandfleck. Zählt der als markierter Stellplatz?"],
                "boss_ups_battery/1": ["egon", "Wo ist die Rolle Panzertape? Die war neu."]
            }
        },
        doors: {
            from: "Arbeitssicherheit", head: "Brandschutztüren bestehen Praxistest",
            text: "Unsere Brandschutztüren haben heute gezeigt, dass sie schließen, gleichzeitig und ohne Anlass. Die Löschanlage schloss sich dem Test an. Eine im Raum befindliche Person war nicht Teil des Testplans.",
            say: [["kevin", "die person war müller btw"]],
            told: {
                "boss_skynet_lock/0": ["egon", "Die Scheibe war auch nicht Teil vom Testplan."],
                "boss_skynet_lock/1": ["chantal", "Müller hat einen Verband und will nicht darüber sprechen. Ich halte den Raum. 🙏"],
                "boss_skynet_lock/2": ["egon", "Panel sauber abgeschraubt. Die Schrauben lagen in einer Reihe. Sieht man selten."]
            }
        },
        steam: {
            from: "Facility Management", head: "Kaffeemaschine leistet mehr als ihr Manometer",
            text: "Die Maschine der Teeküche hat heute kurzzeitig einen Druck erreicht, für den die Skala nicht vorgesehen ist. Das Gerät ist seit elf Jahren im Haus und hatte bis dahin nie um Aufmerksamkeit gebeten.",
            say: [["gabi", "Das Pfeifen hat man bis zum Empfang gehört. Zwei Leute haben schon ihre Jacke geholt."]],
            told: {
                "boss_coffee_crisis/0": ["chantal", "Der Applaus im Flur war SO echt. Ich hatte Gänsehaut. 👏"],
                "boss_coffee_crisis/1": ["markus", "Kein Kaffee mehr heute. Ich wiederhole das für alle, die noch hoffen: KEIN KAFFEE."]
            }
        },
        printer: {
            from: "Unternehmensentwicklung", head: "Drucker überrascht mit eigenem Beitrag",
            text: "Der Großraumdrucker hat heute aus eigenem Antrieb mehrere Hundert Seiten erstellt. Inhaltlich sind sie schwarz. Derzeit wird geprüft, ob sie sich als Notizpapier eignen.",
            say: [["elster", "Eine schwarze Seite kostet vier Cent. Ich habe angefangen zu zählen."], ["kevin", "auf dem display stand FEED ME STRAY CAT. hat jemand die katze vom hof gesehen"]],
            told: {
                "boss_printer_rage/0": ["gabi", "Mein Rechner ging dabei mit aus. Das Geschrei war ich."],
                "boss_printer_rage/1": ["egon", "Mit dem Hammer. Geht doch."],
                "boss_printer_rage/2": ["chantal", "Kann jemand Müller sagen, dass er Tinte im Gesicht hat? Ich trau mich nicht."],
                "boss_printer_rage/3": ["halgerd", "Der Administrator trug Kopfhörer. Das Gerät trug seine Argumente vor. Einigung nach vier Minuten."]
            }
        },
        tuev: {
            from: "Unternehmenskommunikation", head: "Der TÜV zu Gast: Rundgang in angenehmer Atmosphäre",
            text: "Ein Prüfer hat heute unseren Serverraum besucht. Wir freuen uns über das Interesse an unserer Verkabelung. Weitere Interessierte melden sich bitte vorher an, am besten einige Tage.",
            say: [["wichtig", "Kabel sind die Nervenbahnen eines Unternehmens. Ich sage das auch auf Podien."]],
            told: {
                "boss_cable_mess/0": ["elster", "Im Bericht steht 'vorbildlich'. Ich habe es zweimal gelesen und beim dritten Mal laut."],
                "boss_cable_mess/1": ["egon", "Der Schrank geht nicht mehr auf. Falls doch: nicht davorstehen."],
                "boss_cable_mess/2": ["elster", "Feuerwehreinsatz, 1.000 Euro. Hinter 'Anlass' steht ein Fragezeichen. Es ist von der Feuerwehr."]
            }
        },
        pipe: {
            from: "Facility Management", head: "Warmwasser in der Teeküche mit erweiterter Reichweite",
            text: "Das Warmwasser der Teeküche stand heute zeitweise im gesamten Raum zur Verfügung. Eine Versorgung der Steckdosenleiste war nicht vorgesehen und wird nicht zum Standard.",
            say: [["chantal", "Kurz war es wie im Spa 🧖‍♀️"]],
            told: {
                "boss_water_leak/0": ["gabi", "Müller hat eine Stunde lang den Daumen draufgehalten. Ich hab ihm zwischendurch was zu trinken gegeben. Mit Strohhalm."],
                "boss_water_leak/1": ["kevin", "ein eimer fasst 10 liter. das wusste das rohr nicht"],
                "boss_water_leak/2": ["egon", "Das Tape bleibt dran. Das hält länger als das Rohr."]
            }
        },
        speech: {
            from: "Büro der Geschäftsleitung", head: "Jahresrede setzt farbliche Akzente",
            text: "Die Jahresrede von Dr. Wichtig wurde heute von einem wechselnden Farbkonzept begleitet. Lila steht für Aufbruch. Schwarz steht für die Konzentration auf das Wesentliche.",
            say: [["wichtig", "Ich habe weitergeredet. Ich rede immer weiter."]],
            told: {
                "boss_vga_fail/0": ["gabi", "Abbruch nach dem Geflacker. Die Häppchen sind alle noch da. ALLE. Empfang, linke Seite."],
                "boss_vga_fail/1": ["elster", "Eine Schraube, angezogen. Kosten: keine. Ich erwähne das lobend."],
                "boss_vga_fail/2": ["chantal", "Wer ist der Mann, der im Livestream 45 Minuten ein Kabel hält? Er bekommt Fanpost. 💌"]
            }
        },
        privacy: {
            from: "Compliance", head: "Datenschutz wirkt gründlicher als erwartet",
            text: "Ein externer Prüfer hat sich heute nach unserem Notfallhandbuch und dem Löschprotokoll erkundigt. Das Löschprotokoll ist nicht auffindbar. Damit gilt seine Wirksamkeit als belegt.",
            say: [["elster", "Wer hat das Löschen des Protokolls protokolliert?"]],
            told: {
                "boss_audit/0": ["kevin", "das handbuch von windows 95 ist jetzt offiziell genehmigt. wir dürfen disketten"],
                "boss_audit/1": ["gabi", "Der Prüfer hatte nur am Kaffee etwas auszusetzen. Das steht jetzt allerdings im Bericht. Mit Foto."],
                "boss_audit/2": ["egon", "Melder eingeschlagen. Ich weiß, wer's war. Ich sag nichts. Kostet trotzdem."]
            }
        },
        koi: {
            from: "Büro der Geschäftsleitung", head: "Chefbüro erhält offenes Raumkonzept",
            text: "Das Büro von Dr. Wichtig wurde heute um eine größere Wasserfläche ergänzt. Der Perserteppich hat das Konzept vollständig aufgenommen. Beileidsbekundungen für den Teppich nimmt der Empfang entgegen.",
            say: [["wichtig", "Sie heißen Rendite und Ertrag und haben viel durchgemacht."]],
            told: {
                "boss_flood/0": ["chantal", "Müller ohne Pulli, klatschnass, mitten im Chefbüro. SO ein starkes Bild für Teamgeist 😭"],
                "boss_flood/1": ["egon", "Kescher aus Kabelbindern und Müllbeutel. Hab ich mir abgezeichnet."],
                "boss_flood/2": ["gabi", "Der Chef hat ihn UMARMT. Nass. Ich brauche jetzt selbst einen Moment."]
            }
        },
        solitaire: {
            from: "Unternehmenskommunikation", head: "Live im Fernsehen: unsere Arbeitsmethoden",
            text: "Bei einem Fernsehauftritt der Geschäftsleitung war heute der Bildschirm eines Administrators zu sehen. Das gezeigte Kartenspiel dient der Priorisierung.",
            say: [["markus", "Die rote Sieben hätte auf die schwarze Acht gepasst. Das haben Millionen gesehen."]],
            told: {
                "boss_demo_fail/0": ["elster", "Ein HDMI-Kabel, 50 Euro. Todesursache: Schere."],
                "boss_demo_fail/1": ["wichtig", "'Und hier sehen Sie unsere Effizienz.' Der Satz war spontan. Ich bitte darum, ihn zu zitieren."]
            }
        },
        tab: {
            from: "Büro der Geschäftsleitung", head: "Geschäftsleitung setzt auf Transparenz",
            text: "Dr. Wichtig hat heute fünftausend Zuschauern einen ungefilterten Einblick in seinen Arbeitsalltag gewährt. Der dabei gezeigte Browser-Tab gehörte nicht zum offiziellen Teil. Fragen zum Tab werden nicht beantwortet.",
            say: [["gabi", "Ich sag nur so viel: Es war NICHT der Wetterbericht."]],
            told: {
                "boss_ceo_stream_1/0": ["halgerd", "Zwei Klicks. Der Vorgang wurde unter 'Technical Difficulties' abgelegt. Der Tab ebenfalls."],
                "boss_ceo_stream_1/1": ["kevin", "müller ist GERANNT. ich wusste nicht, dass er das kann"],
                "boss_ceo_stream_1/2": ["wichtig", "Jemand hat gelacht. Ich erkenne Lachen wieder."]
            }
        },
        rust: {
            from: "Facility Management", head: "Serverraum testet Flüssigkühlung",
            text: "An der Decke des Serverraums steht seit heute zusätzliches Kühlmittel bereit. Es ist rostfarben und kommt von selbst. Der Antrag auf Genehmigung wird nachgereicht.",
            say: [["egon", "Das ist Heizungswasser."]],
            told: {
                "boss_water_leak_1/0": ["gabi", "Müller läuft alle zehn Minuten mit einem vollen Mülleimer hier vorbei. Wir grüßen uns schon nicht mehr."],
                "boss_water_leak_1/1": ["elster", "Zwei Switches. Abzuschreiben über fünf Jahre. Benutzt: einen Monat."],
                "boss_water_leak_1/2": ["chantal", "Müller ist KLITSCHNASS und lächelt. Ich glaube, er lässt endlich los. 💧"],
                "boss_water_leak_1/3": ["kevin", "er hat port für port umgezogen. ich hab bei 23 vergessen zu atmen"]
            }
        },
        dismissed: {
            from: "Personalabteilung", head: "Personalsoftware überzeugt durch Klarheit",
            text: "Unsere neue Personalsoftware hat heute erstmals die gesamte Belegschaft bewertet und sich in zweihundertvierzig Fällen bereits gemeldet. Die Schreiben sind als Einladung zum Gespräch zu verstehen. Das Wort 'fristlos' ist dabei nicht wörtlich gemeint.",
            say: [["elster", "Mein Schreiben enthält einen Kommafehler. Ich erkenne es nicht an."], ["markus", "'Ungenügend'?? Ich hab hier POKALE stehen."]],
            told: {
                "boss_rogue_ai_1/0": ["gabi", "Müller hat als Einziger keins bekommen. Ich stelle das nur in den Raum."],
                "boss_rogue_ai_1/1": ["kevin", "meins hört auf mit 'wir freuen uns, ihnen mitzuteilen, dass sie' und dann nix mehr. ist das gut?"],
                "boss_rogue_ai_1/2": ["chantal", "Ich hab schon mein Vision Board abgehängt!!! Kann mir BITTE jemand sagen, ob ich noch hier arbeite 😭"]
            }
        },
        iso: {
            from: "Compliance", head: "ISO-Stichprobe: Dialog auf Augenhöhe",
            text: "Drei Herren im Anzug haben heute um unsere Dokumentation zur Netzwerksicherheit gebeten. Wir weisen darauf hin, dass Dokumentation bei uns gelebt wird. Geschrieben wird sie später.",
            say: [["wichtig", "Papier ist geduldig. Ich bin es nicht."]],
            told: {
                "boss_audit_surprise_1/0": ["markus", "Bestanden wegen GEWICHT. Das nehme ich in den Vertriebsleitfaden auf."],
                "boss_audit_surprise_1/1": ["elster", "Zwei Stunden Evakuierung mal vierundachtzig Personen. Ich habe die Zahl. Ich schreibe sie nicht hierher."],
                "boss_audit_surprise_1/2": ["egon", "Er hat gesagt, dass es keine gibt. Stimmt ja auch."]
            }
        },
        locked: {
            from: "Feel-Good-Management", head: "Mehr Zeit füreinander: Türen bleiben zu",
            text: "Das Schließsystem hat heute auf allen Etagen ein Zeichen für den Zusammenhalt gesetzt, von innen wie von außen. Überstunden, die dabei entstanden sind, gelten als freiwillige Begegnung.",
            say: [["gabi", "Draußen stand der Paketbote, drinnen stand ich. Wir haben uns durch die Scheibe sehr gut verstanden."]],
            told: {
                "boss_lockdown_1/0": ["kevin", "er hat sich mit dem laptop an die TÜR angeschlossen. die tür hat gesurrt"],
                "boss_lockdown_1/1": ["markus", "Zwei Stunden. Ich kenne jetzt von allen die Kinder. Namen, Alter, Unverträglichkeiten."],
                "boss_lockdown_1/2": ["egon", "Schlüssel. Braucht kein Update."]
            }
        },
        warm: {
            from: "Facility Management", head: "Serverraum übertrifft beliebte Urlaubsziele",
            text: "Im Serverraum wurden heute achtundvierzig Grad erreicht. Seit wann die Klimaanlage ihre Arbeit eingestellt hat, ist nicht bekannt. Sie hatte nichts gesagt.",
            say: [["chantal", "Könnte man da nicht Hot Yoga machen?? 🧘‍♀️ Nur eine Idee!"]],
            told: {
                "boss_ac_failure_1/0": ["gabi", "Müller steht seit einer Stunde in der Tür und sieht das Thermometer an. Er sagt, das hilft."],
                "boss_ac_failure_1/1": ["egon", "CO2 in die Ansaugung. Macht man nicht. Hat geholfen."],
                "boss_ac_failure_1/2": ["markus", "Mein System ist weg. Wer hat entschieden, dass mein Server 'unwichtig' ist? WER?"]
            }
        },
        digger: {
            from: "Facility Management", head: "Glasfaserausbau beginnt mit Rückbau",
            text: "Bei Erdarbeiten im Hof wurde heute die Hauptleitung des Hauses freigelegt und in zwei handliche Hälften geteilt. Beide Enden sind in gutem Zustand.",
            say: [["egon", "War nicht im Plan."]],
            told: {
                "boss_excavator_1/0": ["wichtig", "Jemand hat 'Feierabend für alle' ausgerufen. Ich war das nicht. Ich rufe so etwas nicht aus."],
                "boss_excavator_1/1": ["gabi", "Man hat Müller bis zum Empfang gehört. Egon hat 'Fertig?' gesagt, und dann war es auch fertig."],
                "boss_excavator_1/2": ["markus", "Das Gäste-WLAN schafft eine Mail pro Viertelstunde. Ich schreib jetzt kürz"]
            }
        },
        books: {
            from: "Finanzen", head: "Finanzdatenbank bittet um Bedenkzeit",
            text: "Die zentrale Finanzdatenbank hat heute eine Prüfsumme berechnet und war mit dem Ergebnis nicht einverstanden. Der Jahresabschluss bleibt davon unberührt, solange er nicht begonnen wird.",
            say: [["wichtig", "Zahlen sind immer auch eine Momentaufnahme."]],
            told: {
                "boss_db_corruption_1/0": ["elster", "Ein Windows-Update also. Ich habe mir Datum, Uhrzeit und Gesichtsausdruck notiert."],
                "boss_db_corruption_1/1": ["kevin", "auf müllers tisch steht eine leere dose energy. sie zittert noch"],
                "boss_db_corruption_1/2": ["elster", "Ich tippe mehrere Tage neu ein. Von Hand. Mit Blick auf Ihre Tür, Herr Müller."]
            }
        },
        police: {
            from: "Unternehmenskommunikation", head: "Behörden zeigen Interesse an unserer Rechenleistung",
            text: "Zwei Beamte haben sich heute vor Ort über unsere Systeme informiert. Der Kontakt kam über eine Firmen-IP zustande. Wir schätzen den Austausch und beantworten keine Fragen.",
            say: [["gabi", "Sehr höflich, die beiden. Sie haben sich in die Besucherliste eingetragen. Mit Dienstnummer."]],
            told: {
                "boss_crypto_police_1/0": ["kevin", "ich möchte nicht darüber reden. ich möchte, dass ALLE wissen, dass ich nicht darüber reden möchte"],
                "boss_crypto_police_1/1": ["elster", "Drei Racks fehlen. Eine Quittung liegt vor. Sie ist vorbildlich ausgefüllt."],
                "boss_crypto_police_1/2": ["kevin", "hä wieso sind die wieder weg? und wieso ist mein rechner so sauber"]
            }
        },
        parcel: {
            from: "Büro der Geschäftsleitung", head: "Chef räumt Laufwerk persönlich auf",
            text: "Dr. Wichtig hat heute eine Paketverfolgung angestoßen und damit die überfällige Bereinigung des Intranet-Laufwerks eingeleitet. Das Paket ist noch unterwegs.",
            say: [["wichtig", "Es waren Golfhandschuhe."]],
            told: {
                "boss_phishing_ceo_1/0": ["gabi", "'Stecker ziehen, Sie Idiot' war im ganzen Haus zu hören. Der Chef hat ihn gezogen. Er ist sehr stolz auf sich."],
                "boss_phishing_ceo_1/1": ["elster", "Zehn Jahre Ablage. Ich habe alles auf Papier. Ich habe immer gesagt, dass ich alles auf Papier habe."],
                "boss_phishing_ceo_1/2": ["kevin", "der switch hat kein netzteil mehr. also er hat schon eins. es liegt daneben"]
            }
        },
        beans: {
            from: "Feel-Good-Management", head: "Lieferant unterstützt Entschleunigung",
            text: "Im gesamten Haus steht heute kein Kaffee zur Verfügung. Wir verstehen dies als Impuls. Wasser ist weiterhin auf allen Etagen vorhanden, auf Wunsch auch warm.",
            say: [["elster", "Ich habe Tee. Ich habe ihn abgezählt."]],
            told: {
                "boss_coffee_shortage_1/0": ["chantal", "Müller hat sich eingeschlossen. Jemand hat an seine Tür geklopft und 'Bohne?' geflüstert. Ich glaube, das war Markus."],
                "boss_coffee_shortage_1/1": ["markus", "Müller isst einen Donut und SIEHT UNS DABEI ZU."],
                "boss_coffee_shortage_1/2": ["gabi", "Müllers Pulverkaffee schmeckt nach Kamin. Ich hatte drei."]
            }
        },
        cert: {
            from: "Vertrieb", head: "Kundenshop jetzt in auffälligem Rot",
            text: "Der Kundenshop begrüßte seine Gäste heute mit einer ganzseitigen Mitteilung zur Sicherheit. An das Ablaufdatum des Zertifikats war rechtzeitig erinnert worden, und zwar im Kalender eines ehemaligen Kollegen.",
            say: [["chantal", "Rot verkauft sich eigentlich gut??"]],
            told: {
                "boss_cert_expired/0": ["kevin", "der schlüssel stand HANDSCHRIFTLICH auf seite 61. was wart ihr damals für leute"],
                "boss_cert_expired/1": ["halgerd", "Das Notzertifikat gilt dreißig Tage. Ich habe eine Erinnerung eingetragen. In Ihrem Kalender, Herr Müller."],
                "boss_cert_expired/2": ["markus", "Der Shop ist WEG. Ich hab dreimal angerufen. DREIMAL."],
                "boss_cert_expired/3": ["halgerd", "Eintausendzweihundert Kunden wurden darin geschult, Sicherheitswarnungen wegzuklicken. Bestanden: alle."]
            }
        },
        loop: {
            from: "Unternehmensentwicklung", head: "Besprechungsraum entdeckt die Kreislaufwirtschaft",
            text: "Ein Netzwerkkabel wurde heute mit beiden Enden in dieselbe Dose geführt, ordentlich und mit Klick. Der Datenverkehr des Hauses hat das Angebot angenommen und lief zeitweise im Kreis.",
            say: [["markus", "Beide Enden hatten einen Stecker. Was sollen wir denn da denken?"]],
            told: {
                "boss_broadcast_storm/0": ["halgerd", "Ein Befehl, ein Port. Im Besprechungsraum ist nichts aufgefallen. Dort fällt selten etwas auf."],
                "boss_broadcast_storm/1": ["chantal", "Müller kam mitten in die Präsentation, hat ein Kabel gezogen und ist wortlos gegangen. Es war die stärkste Folie. 🔌"],
                "boss_broadcast_storm/2": ["elster", "Ungespeicherte Arbeit, verloren. Ich frage nicht, wer neu gestartet hat. Ich weiß es."]
            }
        },
        recall: {
            from: "Zentraler Einkauf", head: "Hersteller meldet sich mit freundlicher Empfehlung",
            text: "Der Hersteller einer Netzteilserie rät zur sofortigen Außerbetriebnahme wegen Überhitzung. Wir freuen uns über den engen Kontakt. Vier der genannten Geräte laufen bei uns seit zwei Jahren zu unserer vollen Zufriedenheit.",
            say: [["elster", "Haben wir noch Garantie? Ich frage, weil ich die Antwort kenne."]],
            told: {
                "boss_recall/0": ["gabi", "Müller hat VORHER Bescheid gesagt, wann welcher Server ausgeht. Ich hab mir den Zettel aufgehoben."],
                "boss_recall/1": ["egon", "Einer von vieren war dick. Er hat reingeguckt statt geraten."],
                "boss_recall/2": ["wichtig", "Es ist eine Empfehlung. Ich empfehle auch vieles."]
            }
        },
        generator: {
            from: "Facility Management", head: "Jahrestest des Notstroms bestanden",
            text: "Das Notstromaggregat ist beim heutigen Jahrestest zuverlässig angesprungen. Die Rückkehr zum Netzstrom war nicht Gegenstand des Tests.",
            say: [["egon", "Springt an. Mehr steht nicht auf dem Zettel."]],
            told: {
                "boss_generator_test/0": ["kevin", "2 schrauben 1 hebel. ich hätte da NIE hingefasst"],
                "boss_generator_test/1": ["elster", "Elf Sekunden Dunkelheit. Drei unserer Rechner haben sie nicht verwunden."],
                "boss_generator_test/2": ["halgerd", "Erstmals liegt ein vollständiges Testprotokoll vor. Ein Ablageort dafür ist nicht vorgesehen."]
            }
        },
        frost: {
            from: "Facility Management", head: "Serverraum erreicht Kühlziel des nächsten Jahrzehnts",
            text: "Mit zwei Grad liegt der Serverraum deutlich unter allen Vorgaben. Der Reif an den Racks ist ein Zeichen von Qualität. Das Betreten erfolgt auf eigene Socken.",
            say: [["markus", "Kann ich da Sekt reinstellen? Für Kunden."]],
            told: {
                "boss_frost/0": ["egon", "Vier Schrauben, achtzehn Grad. Wasserspur ist noch da. Nicht rennen."],
                "boss_frost/1": ["chantal", "Die Rinne aus Klebeband ist irgendwie total Bauhaus 😍"],
                "boss_frost/2": ["halgerd", "Die Anlage ist aus. Die Temperatur steigt. Ich verwende die Prognose vom letzten Mal."],
                "boss_frost/3": ["gabi", "Egon hatte einen Schlüssel, den es nicht gibt, für ein Ventil, das in keinem Plan steht. Zwanzig Minuten."]
            }
        },
        cartons: {
            from: "Arbeitssicherheit", head: "Fluchtweg vorübergehend gut bestückt",
            text: "Vor dem Serverraum standen heute zweiundzwanzig Kartons einer Lieferung, die niemand bestellt hat. Der Fluchtweg war jederzeit vorhanden, nur nicht an dieser Stelle.",
            say: [["elster", "Zweiundzwanzig Kartons und kein Lieferschein bei mir. Es gibt keine herrenlosen Kartons."]],
            told: {
                "boss_delivery_block/0": ["egon", "Vier Türme, beschriftet. Kann so stehen bleiben."],
                "boss_delivery_block/1": ["kevin", "ich steh im serverraum. glaub ich. ich seh nur pappe"],
                "boss_delivery_block/2": ["gabi", "Die eine Prüferin hat am Empfang noch mal nach der ausgelassenen Etage gefragt. Ich habe gesagt, die ist neu."],
                "boss_delivery_block/3": ["chantal", "Hi, das waren meine 🙈 Ich hatte sie nur zwischengelagert! Es sind Luftballons."]
            }
        },
        update: {
            from: "IT-Steuerungskreis", head: "Verwaltungssoftware zeigt Eigeninitiative",
            text: "Ein bereits zurückgezogenes Update hat sich heute erneut verteilt. Die Software hat den Schritt nicht begründet. Die Personalentwicklung prüft, ob sie für eine Führungsrolle in Frage kommt.",
            say: [["halgerd", "Ich war es nicht."]],
            told: {
                "boss_selbstlernend/0": ["kevin", "der name vom dienst stand handschriftlich auf seite 88. dieses buch macht mir langsam angst"],
                "boss_selbstlernend/1": ["kevin", "3 rechner sind jetzt in einem zustand, den es nicht gibt. einer davon ist meiner. er summt"],
                "boss_selbstlernend/2": ["elster", "Mein Rechner hat sich heute zweimal installiert und zweimal entschuldigt."]
            }
        },
        caller: {
            from: "Datenschutz", head: "Anruferin aus der Zentrale gesucht",
            text: "Eine Dame aus der Zentrale hat heute um einen Fernzugriff gebeten. Eine solche Zentrale gibt es nicht. Wir bitten darum, Anrufe von dort nur nach Rücksprache mit der Zentrale anzunehmen.",
            say: [["gabi", "ICH bin die Zentrale."]],
            told: {
                "boss_falsche_nummer/0": ["markus", "Bei mir hat sie auch angerufen. Nette Frau. Ich hab ihr zwei Lizenzen verkauft."],
                "boss_falsche_nummer/1": ["kevin", "'wer bestellt im dritten stock den kaffee' ist ab jetzt unsere sicherheitsfrage"],
                "boss_falsche_nummer/2": ["halgerd", "Elf Minuten Fernzugriff. Sie hat sich bedankt und einen Ordner umbenannt. Ich suche noch, welchen."],
                "boss_falsche_nummer/3": ["elster", "Grußlos aufgelegt. Falls es doch jemand von uns war, bitte ich um eine Entschuldigung auf Papier."]
            }
        },

        // ---------- The kitchenette ----------
        descale: {
            from: "Facility Management", head: "Kaffeemaschine bittet um Zuwendung",
            text: "Das Gerät der Teeküche zeigt seit heute eine rote Anzeige. Rot bedeutet bei diesem Modell 'Bitte reinigen' und nicht, wie mehrfach gemeldet, 'Bitte laut werden'.",
            told: {
                "cof_descaling_1/0": ["gabi", "Da klebt ein Zettel 'DEFEKT'. Müllers Handschrift. Ich sag's nur."],
                "cof_descaling_1/1": ["markus", "45 Minuten Reinigung. UM DIESE UHRZEIT. Wir haben gebuht und ich stehe dazu."],
                "cof_descaling_1/2": ["kevin", "müller stand 5 min davor und hat gewartet bis es tropft. wie ein angler"]
            }
        },
        strong: {
            from: "Personalentwicklung", head: "Produktivität auf Zehnjahreshoch",
            text: "Seit der Wartung der Kaffeemaschine arbeitet das Haus spürbar schneller. Allein das Marketing hat heute vier Meetings angesetzt. Ein Zusammenhang wird ausdrücklich begrüßt.",
            say: [["kevin", "ICH HAB DEN GANZEN LAGERRAUM SORTIERT!!! NACH FARBE!!!"]],
            told: {
                "cof_entkalken_2a/0": ["egon", "Wer hat das Treppenhaus gebohnert? Ist rutschig."],
                "cof_entkalken_2a/1": ["chantal", "Das Schild 'ACHTUNG: STARK' ist jetzt mein Bildschirmhintergrund!! 💪☕"],
                "cof_entkalken_2a/2": ["elster", "Seit dem Nachmittag schmeckt er wieder wie immer. Ich beschwere mich nicht. Ich stelle es fest."]
            }
        },
        lastcup: {
            from: "Facility Management", head: "Langjährige Kaffeemaschine legt Pause ein",
            text: "Die Maschine der Teeküche ist heute mitten in einem Bezug verstummt. Wir danken ihr für viele Tausend Tassen. Das Haus bleibt handlungsfähig.",
            say: [["wichtig", "Ich habe eine eigene."]],
            told: {
                "cof_entkalken_2b/0": ["markus", "Wann kommt der Techniker? Ich frage morgen wieder."],
                "cof_entkalken_2b/1": ["gabi", "Müller hat einen Stein aus ihr rausgeholt, so groß wie eine Walnuss. Wir haben alle den Atem angehalten."],
                "cof_entkalken_2b/2": ["kevin", "der 10. becher ist gratis. stempelkarten gibts bei mir. bitte passend zahlen"]
            }
        },
        grinder: {
            from: "Facility Management", head: "Wartung der Kaffeemaschine in erfahrenen Händen",
            text: "Die Maschine wird derzeit im Haus instand gesetzt. Dabei wurde ein Kaugummi sichergestellt. Der Eigentümer kann ihn an der Pforte abholen.",
            told: {
                "cof_egon_fix_1/0": ["egon", "Entkalker. Wenn ich das schon höre."],
                "cof_egon_fix_1/1": ["kevin", "seit heute kommt der kaffee mit ANLAUF. eine tasse ist umgefallen"],
                "cof_egon_fix_1/2": ["egon", "Hatte Hilfe. War in Ordnung."]
            }
        },
        gasket: {
            from: "Arbeitssicherheit", head: "Wasser und Strom: ein Hinweis zur Teeküche",
            text: "Aus gegebenem Anlass erinnern wir daran, dass sich Kaffee und Mehrfachsteckdosen nicht vertragen. Der gegebene Anlass war heute.",
            told: {
                "cof_machine_broke_1/0": ["chantal", "Die Kaffeemaschine trägt jetzt einen VERBAND 😭 Gute Besserung, du Kämpferin!"],
                "cof_machine_broke_1/1": ["markus", "Das Stöhnen auf dem Flur war ich. Und noch vierzig andere."],
                "cof_machine_broke_1/2": ["wichtig", "Mein Dokument war fast fertig. Es hatte schon eine Überschrift."]
            }
        },
        xmas: {
            from: "Feel-Good-Management", head: "Weihnachtsvorbereitungen liegen vor dem Zeitplan",
            text: "Im Juli wurde in der Teeküche der erste Karton mit Festdekoration geöffnet. Damit ist das Haus der Branche um rund fünf Monate voraus.",
            say: [["elster", "Es liegt Lametta in der Zuckerdose."]],
            told: {
                "cof_advent_july/0": ["chantal", "Manche Menschen sehen einen Kalender. Ich sehe FREUDE. Der Karton bleibt."],
                "cof_advent_july/1": ["egon", "Hängt schief."],
                "cof_advent_july/2": ["gabi", "Er wollte einen Hammer holen. Für eine Lichterkette. Und dann war er weg, mitsamt dem Hammer."]
            }
        },
        fund: {
            from: "Finanzen", head: "Kaffeekasse: Abweichung geklärt",
            text: "Die wiederkehrenden Schwankungen der Kaffeekasse zum Monatsende sind aufgeklärt. Namen werden nicht genannt. Wir bitten darum, auch keine zu raten.",
            say: [["gabi", "Ich rate nicht. Ich weiß es seit März."]],
            told: {
                "cof_kaffeekasse_2a/0": ["elster", "Vier Raten. Die erste ist eingegangen, pünktlich, in Münzen."],
                "cof_kaffeekasse_2a/1": ["elster", "Neben der Kasse steht eine zweite Dose. Sie ist nicht angemeldet. Ich habe sie noch nicht gesehen."],
                "cof_kaffeekasse_2a/2": ["kevin", "manche leute hier sind echt okay. mehr sag ich nicht"]
            }
        },
        sensor: {
            from: "Controlling", head: "Premium-Röstung: Verbrauch normalisiert",
            text: "Der ungewöhnlich hohe Abfluss an Premium-Bohnen ist heute zum Erliegen gekommen. Die Ursache lag in der Bedienung.",
            told: {
                "cof_kaffeetrick_schlange/0": ["kevin", "der trick geht nicht mehr?? wer hat da panzertape hingemacht. ich hatte 40 leuten davon erzählt"],
                "cof_kaffeetrick_schlange/3": ["markus", "Die IT hat uns den Kaffee weggenommen. Vor unseren Augen. Zu siebt standen wir da."]
            }
        },
        fourteen: {
            from: "Büro der Geschäftsleitung", head: "Kaffeekompetenz: Neues Gerät schließt die Lücke",
            text: "Ab sofort steht der Belegschaft eine Maschine mit vierzehn Knöpfen und sieben Sprachen zur Verfügung. Das Kompetenzgefälle, das zu ihrer Anschaffung führte, wird beobachtet.",
            say: [["elster", "Viertausend Euro. Das sind zweihundertfünfundachtzig Euro einundsiebzig je Knopf."]],
            told: {
                "cof_ceo_maschine_2b/0": ["chantal", "Knopf 9 schmeckt für mich am wärmsten. Knopf 3 ist mir zu verkopft."],
                "cof_ceo_maschine_2b/1": ["elster", "Bestellt hat der Chef. Gefragt hat Herr Müller. Ich führe beide."],
                "cof_ceo_maschine_2b/2": ["halgerd", "Schulung dokumentiert. Zwanzig Minuten, vierzehn Knöpfe. Seither wurde ausschließlich Knopf 1 gedrückt."]
            }
        },
        milk: {
            from: "Facility Management", head: "Milch ab sofort anmeldepflichtig",
            text: "Nach der mutwilligen Zerstörung von Molkereiprodukten wird der Kühlschrank der Teeküche überwacht. Eigene Milch ist am Empfang anzumelden, unter Angabe von Fettstufe und Haltbarkeit.",
            say: [["gabi", "Ich habe jetzt eine MILCHLISTE. Das stand nicht in meiner Stellenbeschreibung."]],
            told: {
                "cof_milk_2c/0": ["egon", "Müller hat vor dem Schild gestanden und genickt."],
                "cof_milk_2c/1": ["kevin", "warum fragen mich alle nach milch. ich hab eine LAKTOSEINTOLERANZ"]
            }
        },
        sugar: {
            from: "Zentraler Einkauf", head: "Zuckerversorgung wiederhergestellt",
            text: "Der Engpass beim Zucker ist beendet. Ein privates Zwischenlager wurde heute unter reger Beteiligung aufgelöst. Kopierpapier ist ebenfalls wieder vorrätig.",
            say: [["egon", "Der Thron aus Kopierpapier ist auch weg. Ich hab das Papier gebraucht."]],
            told: {
                "cof_sugar_2b/0": ["markus", "Es hat ZUCKER GEREGNET. Ich hab noch welchen im Hemd."]
            }
        },
        mett: {
            from: "Feel-Good-Management", head: "Geburtstagstafel in der Teeküche",
            text: "Zum Geburtstag von Frau Elster stand heute ein traditionell gefertigter Mettigel bereit, bei sommerlichen Temperaturen und für mehrere Stunden. Wir gratulieren herzlich.",
            told: {
                "lunch_mettigel/0": ["kevin", "müller hat den igel angeguckt und dann ganz langsam eine schokolade ausgepackt"],
                "lunch_mettigel/1": ["gabi", "Weiß jemand, wo Müller ist? Seine Jacke hängt noch da. Und die eine Toilette ist seit einer Stunde besetzt."],
                "lunch_mettigel/2": ["elster", "Er hatte Augen aus Oliven. Mehr möchte ich dazu nicht schreiben."]
            }
        },
        list: {
            from: "Finanzen", head: "Kühlschrank: Kennzeichnungspflicht zeigt Wirkung",
            text: "Die Quote ordnungsgemäß beschrifteter Lebensmittel liegt bei siebenundneunzig Prozent. An den verbleibenden drei Prozent wird namentlich gearbeitet.",
            told: {
                "cof_elster_razzia_2b/0": ["elster", "Ein frischer Joghurt, das Datum von heute. Es gibt sie noch, die Einsicht."],
                "cof_elster_razzia_2b/1": ["elster", "Zum Widerspruch in Sachen Joghurt: Fußnote 3 widerspricht Fußnote 1."],
                "cof_elster_razzia_2b/2": ["elster", "Der Aushang ist verschwunden. Version zwei ist laminiert."]
            }
        },
        decaf: {
            from: "Personalabteilung", head: "KLARER KOPF: Pilotprojekt gut angelaufen",
            text: "Seit heute wird im Haus testweise entkoffeiniert ausgeschenkt. Die Rückmeldungen sind zahlreich. Einige davon ließen sich vorlesen.",
            say: [["markus", "Ich bin um zehn beim Telefonieren eingeschlafen. Der KUNDE hat mich geweckt."]],
            told: {
                "cof_deka_1/0": ["gabi", "Müller trinkt das einfach. Ohne ein Wort. Ich mache mir Sorgen."],
                "cof_deka_1/1": ["egon", "Im Serverraum riecht es nach Kaffee. Steht nur eine Dose Schrauben da. Ich hab nichts gesagt."],
                "cof_deka_1/2": ["elster", "Der Betriebsrat hat bestätigt. Tagesordnungspunkt 14. Punkt 13 sind die Kekse."]
            }
        },

        // ---------- The server room ----------
        raccoons: {
            from: "Facility Management", head: "Artenvielfalt im Umfeld der IT nimmt zu",
            text: "Vor dem Serverraum wurden heute drei Waschbären gesichtet. Sie wirkten interessiert und gut genährt. Woher sie die Adresse haben, ist nicht bekannt.",
            say: [["chantal", "OMG können wir sie auf den Teamkalender machen 🦝🦝🦝"]],
            told: {
                "srv_raccoon_2b/0": ["egon", "Leberwurst mögen sie. Käse nicht."],
                "srv_raccoon_2b/1": ["gabi", "Der Flur vor der IT ist weiß. Müller fegt. Es sieht aus wie im Skiurlaub, nur ohne Urlaub."]
            }
        },
        odour: {
            from: "Facility Management", head: "Geruchsbildung im Serverraum: Ursache gefunden",
            text: "Die heute gemeldete Geruchsbildung hat eine natürliche Ursache. Die Ursache wurde ins Freie begleitet. Der Lüfter hat für eine gleichmäßige Verteilung gesorgt.",
            say: [["wichtig", "Ist das bei Ihnen auch in der Lounge angekommen?"]],
            told: {
                "srv_raccoon_2c/0": ["kevin", "ich rieche es noch. ich rieche es, wenn ich die augen zumache"],
                "srv_raccoon_2c/1": ["elster", "Herr Müller hat eine Zahnbürste zur Erstattung eingereicht. Ich habe nicht nachgefragt."],
                "srv_raccoon_2c/2": ["egon", "Da klebt ein Siegel an der Tür. Ist Paketband."]
            }
        },
        rat: {
            from: "Arbeitssicherheit", head: "Hinweis zum Umgang mit Kleintieren",
            text: "Im Serverraum wurde ein Nagetier ohne Hausausweis angetroffen. Bitte lassen Sie dort keine Lebensmittel liegen, insbesondere keine Donuts.",
            told: {
                "srv_rat_cable_2a/0": ["kevin", "sie heißt CISCO. sie steht jetzt im netzplan"],
                "srv_rat_cable_2a/1": ["egon", "Sechs Fallen. Eine davon hat Kevin gefunden."]
            }
        },
        button: {
            from: "Arbeitssicherheit", head: "Beschriftung auf Verständlichkeit geprüft",
            text: "Der Schriftzug 'DO NOT TOUCH' auf dem roten Knopf im Serverraum hat sich heute als mehrdeutig erwiesen. Eine Übersetzung ist beauftragt, mit Bildern.",
            say: [["egon", "Da hat zwanzig Jahre keiner draufgedrückt."]],
            told: {
                "call_kevin_button_1/res_panic": ["kevin", "es war der ELLBOGEN. ich habe zeugen. also einen. der ellbogen"],
                "call_kevin_button_1/res_disaster": ["kevin", "er hat 'ja, drück ruhig' gesagt!!! am telefon klang das wie ein ja"]
            }
        },
        rig: {
            from: "IT-Steuerungskreis", head: "Switch entzündet sich spontan",
            text: "Im Bodenbereich des Serverraums ist heute ein Netzwerkgerät ohne äußeren Einfluss in Rauch aufgegangen. In den Unterlagen ist das Gerät nicht verzeichnet. Das erschwert das Kondolieren.",
            say: [["elster", "Dieser Switch hatte sechs Grafikkarten?"]],
            told: {
                "srv_mining_2a/0": ["halgerd", "Der Stromverbrauch ist seit dem Vorfall um neunzehn Prozent gesunken. Ich sehe von einer Deutung ab."],
                "srv_mining_2a/1": ["gabi", "Müller ist hier tropfend vorbeigelaufen, mit einem verkohlten Handbuch unterm Arm. Er hat gegrüßt."],
                "srv_mining_2a/2": ["egon", "Er war als Erster draußen. Mit Abstand."]
            }
        },
        cloud: {
            from: "Vertrieb", head: "TechniPlast interessiert sich für unsere Cloud",
            text: "Ein geschätzter Kunde möchte unsere Cloud besichtigen und bringt seine Fachabteilung mit. Wir bitten alle, bis dahin von einer Cloud auszugehen.",
            told: {
                "srv_cloud_2a/0": ["markus", "BLAUES LICHT. Müller hat blaues Licht hingestellt. Ich könnte weinen, so schön ist das."],
                "srv_cloud_2a/1": ["markus", "Zwanzig Jahre im Geschäft, Leute. Die wollen es blinken sehen, mehr nicht."],
                "srv_cloud_2a/2": ["markus", "Die Cloud ist in WARTUNG. An dem einen Tag. Ich habe dem Kunden gesagt, das zeigt, wie echt sie ist."]
            }
        },
        fans: {
            from: "Facility Management", head: "Serverraum setzt auf Frischluft",
            text: "Die Wartung der Klimaanlage hat sich verzögert, weil die Rechnung geprüft wurde. Der Serverraum nutzt die Zeit zum Aufwärmen.",
            say: [["elster", "Die Rechnung war falsch. Die Temperatur ist mir bekannt."]],
            told: {
                "srv_gabi_tipp_2b/0": ["elster", "'Reaktivierungsgebühr'. Ich habe das Wort dreimal gelesen und danach meinen Tee kalt werden lassen."],
                "srv_gabi_tipp_2b/1": ["markus", "KEIN SYSTEM IM VERTRIEB. Müller geht beim ersten Klingeln dran. Als hätte er gewartet."],
                "srv_gabi_tipp_2b/2": ["chantal", "Dreißig Ventilatoren im Flur, alle in eine Richtung. Ich hab mich davorgestellt und ein Reel gemacht 💨"]
            }
        },
        rackart: {
            from: "Büro der Geschäftsleitung", head: "Rack zur Sperrzone erklärt",
            text: "Ein Serverschrank des Hauses wurde heute wegen außergewöhnlicher Symmetrie unter Schutz gestellt. Berühren, Umstecken und Benutzen sind untersagt.",
            told: {
                "srv_cable_spaghetti_2ab/0": ["halgerd", "Der Zugriff auf Port 43 wurde aus ästhetischen Gründen abgelehnt. Dafür habe ich keinen Code."],
                "srv_cable_spaghetti_2ab/1": ["gabi", "Müller hat SALUTIERT. Vor einem Schrank."],
                "srv_cable_spaghetti_2ab/2": ["chantal", "Ich hab das mit dem Schild 'Modern Art' erst für Marketing gehalten. Ist aber Müller. Ich bin ein bisschen verliebt in das Rack."]
            }
        },
        psu: {
            from: "Zentraler Einkauf", head: "Investition in Stabilität: Netzteil eingetroffen",
            text: "Auf externe Empfehlung wurde ein Netzteil der Reihe 'Titan-Master 9000' beschafft. Es ist handgelötet und leuchtet in den Farben des Regenbogens. Der Preis entspricht der Empfehlung.",
            say: [["elster", "4.800 Euro. Das alte hat fünfzig gekostet und auch nicht geleuchtet, was ich als Vorzug sehe."]],
            told: {
                "srv_consultant_fail_2b/0": ["wichtig", "Dem Berater habe ich nichts mehr zu sagen. Er hat mir das in Rechnung gestellt."],
                "srv_consultant_fail_2b/1": ["kevin", "was ist 'legacy-kompatibilität beim strom'? müller sagt, das lerne ich später"],
                "srv_consultant_fail_2b/2": ["kevin", "es macht einen REGENBOGEN an die wand. ich darf nicht drankommen"]
            }
        },

        // ---------- Around the house ----------
        toner: {
            from: "Zentraler Einkauf", head: "Leasingpartner besucht Drucker",
            text: "Ein Mitarbeiter der Firma Print & Pray Solutions hat heute eine nicht zertifizierte Farbpatrone gefunden und das Gerät daraufhin belehrt. Paragraf 128 des Leasingvertrags wird künftig vor dem Drucken verlesen.",
            told: {
                "sq_printer_2a/0": ["elster", "Wo der Drucker stand, steht nichts. Sechs bis acht Wochen. Ich schreibe wieder mit Durchschlag."],
                "sq_printer_2a/1": ["markus", "Müller hat den Mann mit einer alten Patrone bestochen. Der hat dran GEROCHEN."]
            }
        },
        hub: {
            from: "Unternehmensentwicklung", head: "Drucken wird zum Erlebnis",
            text: "Der neue 'PrintHub 360 AI' kommt ganz ohne Knöpfe aus. Für 19,99 Euro je Seite druckt er auf Wunsch auch. Die ersten Kollegen haben sich bereits für das Lesen am Bildschirm entschieden.",
            say: [["elster", "Je SEITE?"]],
            told: {
                "sq_printer_2c/0": ["egon", "Netzkabel raus, Papier drin, druckt. Er soll das nur nicht merken."],
                "sq_printer_2c/1": ["gabi", "'Stift und Papier', steht auf dem Zettel. Von der IT. Unterschrieben."]
            }
        },
        carton: {
            from: "Facility Management", head: "Flur erhält Karton zurück",
            text: "Ein langjähriger Umzugskarton wurde heute fachgerecht entsorgt. Zwei Stunden später stand an seiner Stelle ein neuer. Die Lücke wurde demnach bemerkt.",
            told: {
                "sq_moving_box/0": ["egon", "Der neue war nicht ich."]
            },
            say: [["gabi", "R. Schmidt hat 2019 gekündigt. Ich hab ihn am Empfang NICHT gesehen. Und ich sehe jeden."]]
        },
        fruit: {
            from: "Feel-Good-Management", head: "FIT IM BETRIEB: Obstkorb steht",
            text: "In der Teeküche wartet ein Obstkorb mit Schleife auf die Belegschaft. Die Beteiligung wird morgen gezählt, in Stück.",
            told: {
                "sq_obstkorb_1/0": ["chantal", "Müller hat den ERSTEN APFEL genommen!! Einfach so!! Vorbild 🍎"],
                "sq_obstkorb_1/1": ["chantal", "Wo ist die Ananas. Leute. Sie war das HERZSTÜCK."],
                "sq_obstkorb_1/2": ["egon", "Bananen werden braun. Nur dass ihr's wisst."]
            }
        },
        chair: {
            from: "Büro der Geschäftsleitung", head: "Gesundheitsvorsorge beginnt oben",
            text: "Im Chefbüro ist heute ein Sessel mit Massagefunktion eingetroffen. Er dient der Haltung des Unternehmens. Eine Ausweitung auf weitere Etagen ist nicht vorgesehen.",
            told: {
                "sq_boss_chair/0": ["gabi", "Aus der IT kommt seit einer Stunde so ein Ploppen."],
                "sq_boss_chair/1": ["chantal", "Die Tür war zu, also war er in einer Sitzung. Im Sitzen. Passt ja jetzt."],
                "sq_boss_chair/2": ["wichtig", "Der Sessel war schon warm. Eine erstaunliche Technik."]
            }
        },
        vest: {
            from: "Arbeitssicherheit", head: "Neuer Brandschutzbeauftragter gesucht und ernannt",
            text: "Die Geschäftsleitung hat heute eine Ernennung zum unbezahlten Brandschutzbeauftragten ausgesprochen. Zur Aufgabe gehören eine Weste und die Pflicht, unbeliebt zu sein.",
            told: {
                "sq_fire_drill_2a/0": ["gabi", "Er hat den TOASTER mitgenommen. 'Brandlast.' Ich hatte da noch Brot drin."],
                "sq_fire_drill_2a/1": ["wichtig", "Auf meinem Schreibtisch steht ein Feuerlöscher. Ich deute das als Vertrauen."]
            }
        },
        gate: {
            from: "Datenschutz", head: "Lächelschleuse begrüßt ausführlicher als vorgesehen",
            text: "Die Schleuse vor der Kantine hat heute sämtliche Gäste als Administrator angesprochen und ihnen Codes in Aussicht gestellt. Die Kantine verfügt über keine Codes dieser Art.",
            say: [["egon", "Mich hat sie auch gegrüßt. Ich hab zurückgegrüßt."]],
            told: {
                "sq_smile_gate_2b/0": ["markus", "'Sprachsteuerung defekt'. Schade. Ich hatte dem Kunden gerade erzählt, wir machen jetzt auch Verteidigung."],
                "sq_smile_gate_2b/1": ["kevin", "jetzt sagt sie nur noch 'mmmpf'. panzertape"],
                "sq_smile_gate_2b/2": ["chantal", "Selfie mit der Atom-Schleuse, Schlange bis zur Treppe 📸 Bestes Event seit Jahren"]
            }
        },
        rail: {
            from: "Facility Management", head: "Tür zum Innenhof bleibt vorerst Ansichtssache",
            text: "Die Schiebetür zum Hof hat heute unter Gewalteinwirkung die Form gewechselt. Raucherinnen und Raucher nutzen bitte die Vordertür oder die Gelegenheit.",
            told: {
                "sq_drafty_door_2a/0": ["wichtig", "Jemand hat den Schaden mit Fotos dokumentiert. So stelle ich mir Eigentum vor."],
                "sq_drafty_door_2a/1": ["egon", "Da lagen aufgeschnittene Kabelbinder. Ich hab sie weggefegt. War ja nichts."]
            }
        },
        deskbook: {
            from: "Arbeitssicherheit", head: "Höhenverstellbarer Tisch erreicht Endposition",
            text: "Ein Steharbeitsplatz hat heute ein Handbuch in sich aufgenommen. Beide gelten als untrennbar. Hersteller und Verlag sind informiert.",
            told: {
                "sq_desk_rise_2c/0": ["elster", "Ein Tisch, Kniehöhe, Totalschaden. Ein Buch, gerettet. Es ist von 1995."],
                "sq_desk_rise_2c/1": ["chantal", "'Der Druck des Wissens'. 340 Likes. Ich hatte GÄNSEHAUT. 📖"],
                "sq_desk_rise_2c/2": ["markus", "Der Tisch steht auf 1,20 Meter. Für immer. Ich komme mit dem Kinn drauf."]
            }
        },
        seats: {
            from: "Arbeitssicherheit", head: "Bürostühle in Bewegung",
            text: "Mehrere Sitzgelegenheiten haben heute ohne Antrag den Arbeitsplatz gewechselt. Wir erinnern daran, dass ein Stuhl kein Pool-Fahrzeug ist.",
            told: {
                "sq_furniture_1/0": ["gabi", "Müller sitzt auf einem Holzstuhl und schaut wie ein Heiliger."],
                "sq_furniture_1/1": ["kevin", "ich mache 'asset recovery'. heißt: ich gehe rum und gucke leuten auf den hintern. es ist furchtbar"],
                "sq_furniture_1/2": ["chantal", "Bei UNS fehlt jetzt auch einer?? Der mit der Lordose!! Wer macht sowas 😤"]
            }
        },
        bay: {
            from: "Facility Management", head: "Stellplatz 2 neu vergeben",
            text: "Der Stellplatz neben der Geschäftsleitung wurde heute auf Widerruf vergeben. Der Vorgang ist nicht öffentlich. Der Stellplatz schon.",
            say: [["markus", "Auf Platz 2 stehe ICH seit vier Jahren auf der Warteliste."]],
            told: {
                "call_diskret_3/0": ["gabi", "Der Ausweis lag wieder in der Hauspost. Ohne Zettel. Stil hat er ja."],
                "call_diskret_3/1": ["elster", "Herr Müller parkt vorn. Ich ziehe daraus keinen Schluss. Ich notiere das Kennzeichen."],
                "call_diskret_3/2": ["kevin", "der chef hat mich gegrüßt. ich hab zurückgegrüßt. wir parken nebeneinander"]
            }
        },
        poster: {
            from: "Marketing", head: "Kampagne 'Mut zur Innovation' hängt",
            text: "Seit heute Morgen wirbt auf allen Etagen ein Plakat für mehr Offenheit. Das Bildmotiv entstand spontan und zeigt einen Kollegen beim Mittagessen.",
            say: [["egon", "Der Döner ist gut getroffen."]],
            told: {
                "rep_chantal_nemesis_1/0": ["chantal", "Er hat sie RUNTERGERISSEN. Vor laufender Kamera. 2.000 Aufrufe in einer Stunde 😱"],
                "rep_chantal_nemesis_1/1": ["gabi", "Chantal kommt nicht mehr in ihr Konto. 'Verdacht auf Bot-Netzwerk.' Ich hab laut gelacht und dann den Hörer aufgelegt."],
                "rep_chantal_nemesis_1/2": ["chantal", "Müller hat sich entschuldigt!! Vor ALLEN. Ich habe es mir eingerahmt. 🫶"]
            }
        },
        labels: {
            from: "Lager", head: "Bitte bis auf Weiteres nichts drucken, Chef",
            text: "Seit heute gehen bei uns die Ausdrucke der Geschäftsleitung als Versandaufträge ein. Wir haben alles verschickt. Wir haben auch die Golfbälle geliefert. Bitte.",
            say: [["wichtig", "Meine Frau hat aus Timbuktu angerufen. Es gefällt ihr."]],
            told: {
                "sq_cable_hunt_2c/0": ["gabi", "FÜNFHUNDERT Golfbälle. Sie rollen immer noch."],
                "sq_cable_hunt_2c/1": ["kevin", "auf der einen palette stand 'geheime affäre vertraulich'. sie wurde durchs ganze haus gefahren. mit blinklicht"]
            }
        },
        pallet: {
            from: "Zentraler Einkauf", head: "Kühlschrank tätigt erste eigene Bestellung",
            text: "Fünf Paletten H-Milch sind heute per Express eingetroffen. Auftraggeber war ein Haushaltsgerät im zweiten Stock. Seine Einkaufsvollmacht wird geprüft.",
            told: {
                "call_fridge_2a/0": ["chantal", "MILCH-MONTAG!!! Können wir das bitte jede Woche machen?? 🥛"],
                "call_fridge_2a/1": ["elster", "Nordkorea also. Die Revision hat um ein Bild von dem Angriff gebeten."]
            }
        },
        survey: {
            from: "Feel-Good-Management", head: "Zufriedenheitsbefragung: Ihre Meinung ist uns bekannt",
            text: "Die diesjährige Befragung ist vollständig anonym. Für die Nachbetreuung melden wir uns persönlich bei den Teilnehmenden.",
            told: {
                "call_chantal_umfrage/0": ["halgerd", "Eingegangen ist eine Antwort. Sie lobt die IT. Die Herkunft ist nicht feststellbar. Ich habe es mehrfach versucht."],
                "call_chantal_umfrage/1": ["chantal", "Ich weiß jetzt GENAU, wie es euch geht 💛 Jürgen, wir reden."],
                "call_chantal_umfrage/2": ["gabi", "Die Kiste steht bei mir im Foyer. Ein Zettel ist drin. Es ist eine Katze drauf."],
                "call_chantal_umfrage/3": ["chantal", "Dann halt WIRKLICH anonym. Aber ich finde es schon schade."]
            }
        },
        soot: {
            from: "Facility Management", head: "Empfang vorübergehend in Schwarz",
            text: "Beim Wechsel einer Tonerpatrone kam es am Empfang zu einer vollflächigen Anwendung. Besucher werden derzeit gebeten, nichts anzufassen und nichts hinzustellen.",
            told: {
                "call_sekretary_2b/0": ["gabi", "Müller und ich haben eine Stunde geschrubbt. Wir sehen aus wie nach der Schicht. Er bekommt ab jetzt immer den guten Kuli."],
                "call_sekretary_2b/1": ["gabi", "ICH WILL DAZU NICHTS HÖREN. Vor allem nicht, dass es giftig ist."],
                "call_sekretary_2b/2": ["egon", "Schwarze Fußabdrücke bis in den zweiten Stock. Größe 43. Ich weiß, wem die gehören."]
            }
        },
        rattle: {
            from: "Finanzen", head: "Kopierer im Flur: Vibrationen bis in die Buchhaltung",
            text: "Der große Kopierer teilte sich heute über den Fußboden mit. In der Buchhaltung sind zwei Ordner aus dem Regal gewandert. Sie standen auf 'Rückstellungen'.",
            told: {
                "call_printer_noise/0": ["elster", "Ich trage Gehörschutz. Bitte schreiben Sie mir. Bitte schreiben Sie deutlich."],
                "call_printer_noise/1": ["kevin", "EIN schlag. an die seite. und alle haben geklatscht. ich will das lernen"],
                "call_printer_noise/2": ["egon", "Filz und Tape unter den Füßen. Kann man machen."]
            }
        },
        smart: {
            from: "Unternehmensentwicklung", head: "Smart Office bittet um Zustimmung",
            text: "Die neue Gebäudesteuerung hat heute Jalousien, Kaffeemaschine und Toilettentüren geschlossen gehalten, bis ihre Lizenzbedingungen bestätigt waren. Der Anbieter nennt das 'Kundenbindung'.",
            say: [["markus", "Ich war in der TOILETTE. Fragt nicht."]],
            told: {
                "call_skynet/0": ["halgerd", "Erstmals hat ein Mensch Lizenzbedingungen gelesen. Zwei Stunden. Ich habe zugesehen."],
                "call_skynet/1": ["egon", "Stecker. Sag ich doch immer."],
                "call_skynet/2": ["elster", "Zehntausend Euro. Tatwerkzeug: Hammer. Er steht auf keiner Inventarliste, ich habe nachgesehen."]
            }
        },
        dial: {
            from: "Facility Management", head: "Klimaregler: Farbgebung wird nicht geändert",
            text: "Der Regler im Serverraum bleibt so, wie er ist. Eine Umlackierung der Bereiche Rot und Blau würde nur zu Verwechslungen führen.",
            told: {
                "call_climate_emergency/0": ["egon", "Hab den Stecker gezogen. War gefragt worden, war ihm egal."],
                "call_climate_emergency/1": ["gabi", "Egon sitzt bei mir unter zwei Decken und taut. Er sagt nur ein Wort. Es ist 'Rot'."],
                "call_climate_emergency/2": ["egon", "Blau war warm. Müller hat's gewusst. Respekt."]
            }
        },
        arm: {
            from: "Vertrieb", head: "Meetingraum: Bildschirm sucht Blickkontakt",
            text: "Der Monitorarm im Besprechungsraum hat sich in den vergangenen drei Jahren in jeder Präsentation verneigt. Kunden empfanden das als höflich.",
            told: {
                "call_monitor_arm/0": ["markus", "Der Bildschirm bleibt oben. Ich habe zum ersten Mal meine letzte Folie gesehen."],
                "call_monitor_arm/1": ["kevin", "der monitor steht auf windows 95. also auf dem buch"],
                "call_monitor_arm/2": ["markus", "Laut IT ist das jetzt ein 'ergonomischer Blickwinkel'. Mein Nacken sieht das anders."]
            }
        },
        foil: {
            from: "Zentraler Einkauf", head: "Einkauf testet reduzierte Strahlung",
            text: "Drei Router des Einkaufs wurden in Haushaltsfolie gekleidet. Seither ist das WLAN nicht mehr messbar. Das Ergebnis wird unterschiedlich bewertet.",
            told: {
                "sq_alufolie_einkauf/0": ["egon", "Jetzt liegt da ein Kabel quer durchs Büro. Verklebt. Wenigstens."],
                "sq_alufolie_einkauf/1": ["kevin", "ich hab die folie noch. kann man das mit dem funk auch mit meinem bruder machen"],
                "sq_alufolie_einkauf/2": ["halgerd", "Die Router hängen nun zwei Meter höher. An der Strahlung hat das nichts geändert. An der Stimmung schon."],
                "sq_alufolie_einkauf/3": ["gabi", "Der Einkauf hat jetzt einen Beauftragten für Abschirmfragen. Er hat sich eine Visitenkarte gewünscht. Aus Folie."]
            }
        },
        trucks: {
            from: "Feel-Good-Management", head: "Street Food auf dem Parkplatz",
            text: "Heute Mittag standen mehrere Food Trucks auf dem Gelände. Die Wartezeit betrug bis zu einer Stunde und zählte als Teamerlebnis.",
            say: [["markus", "Artisan Burger. Artisan heißt: klein."]],
            told: {
                "lunch_foodtruck/0": ["gabi", "Müller hat drinnen einen Riegel gegessen. Am Fenster. Mit Blick auf uns."],
                "lunch_foodtruck/1": ["wichtig", "Sechzig Minuten für einen Burger. Ich habe auf die Uhr getippt. Mehr sage ich nicht."],
                "lunch_foodtruck/2": ["kevin", "der hotdog für 2 euro hatte keine schlange. müller hat nicht gefragt warum"]
            }
        },
        lunchfire: {
            from: "Unternehmenskommunikation", head: "Mittagspause mit Durchsage",
            text: "Der Serverraum hat sich heute während der Mittagszeit gemeldet und eine Abschaltung in sechzig Sekunden angekündigt. Für die Ankündigung danken wir. Der Zeitpunkt wird besprochen.",
            told: {
                "lunch_server_fire/0": ["chantal", "Müller ist mit einem SANDWICH in den Serverraum gerannt. Die Kantine hat gejubelt 🥪"],
                "lunch_server_fire/1": ["halgerd", "Der Administrator hat während des Alarms weitergekaut. Vierzehn Mal. Dann war es dunkel."],
                "lunch_server_fire/2": ["kevin", "ich hab EINEN stecker gezogen. es waren zwei zur auswahl"]
            }
        },
        grey: {
            from: "Büro der Geschäftsleitung", head: "Transformationsprojekt gut gestartet",
            text: "In Raum 1.14 fand heute der Auftakt zum Transformationsprojekt statt. Drei Kreise wurden bereits gezeichnet. Wer den Herrn in Grau beauftragt hat, meldet sich bitte wegen der Rechnung.",
            say: [["elster", "Es liegt keine Beauftragung vor. Es liegt eine Bewirtung vor."]],
            told: {
                "sq_berater_3/0": ["gabi", "Müller hat gefragt, ob der Mann einen Ausweis hat. Jetzt heißt ein Kreis SICHERHEITSKULTUR."],
                "sq_berater_3/1": ["gabi", "In der Teeküche hängt ein Aushang über erste Ergebnisse. Ich hab ihn zweimal gelesen. Es stehen keine drin."],
                "sq_berater_3/2": ["wichtig", "Müller ist jetzt auch im Verteiler. Ein gutes Zeichen. Wofür, klären wir im Projekt."]
            }
        },

        // ---------- The ten stories: the beginning alone, the rest is theirs to tell ----------
        grounds: {
            from: "Feel-Good-Management", head: "Neues Beratungsangebot am Empfang",
            text: "Am Empfang wird seit heute aus Kaffeesatz gelesen. Die Aussagen sind unverbindlich. Investitionsentscheidungen bitten wir weiterhin auf Grundlage des Quartalsberichts zu treffen, der ähnlich entsteht.",
            told: {
                "cof_satz_1/0": ["gabi", "Müllers Tasse war hochinteressant. Ich sage nur: von oben."],
                "cof_satz_1/1": ["gabi", "Ich habe EINE Tasse gelesen, die ich nicht hätte lesen dürfen. Ihr wisst nicht, welche. Es war eine mit Goldrand."],
                "cof_satz_1/2": ["gabi", "Ich bekomme Post! Von weit her! MIT FEDERN!"],
                "cof_satz_1/3": ["elster", "Eine Tasse wurde abgewaschen und an den Haken gehängt. So geht es auch."]
            }
        },
        shadow: {
            from: "Personalentwicklung", head: "Willkommen, Möller",
            text: "Heute begleitet ein externer Kollege den Arbeitsalltag der IT. Bitte sprechen Sie ihn nicht auf Störungen an. Er ist nicht zuständig, er sieht nur so aus.",
            say: [["kevin", "ich hab ihn heute schon zweimal chef genannt"]],
            told: {
                "cof_schatten_1/0": ["elster", "'Projekt Redundanz'. Eine Kostenstelle gibt es dafür. Sie ist doppelt vergeben."],
                "cof_schatten_1/1": ["egon", "Der Neue kann den Hüftstoß an der Maschine. Hat er schnell gelernt."],
                "cof_schatten_1/2": ["chantal", "Da laufen ZWEI Müllers hintereinander durchs Haus. Im gleichen Schritt. Es ist wie Ballett 🩰"]
            }
        },
        capsule: {
            from: "Unternehmenskommunikation", head: "Zeitkapsel der EDV entdeckt",
            text: "Bei Arbeiten an Rack 3 wurde eine verlötete Keksdose gefunden. Laut Aufschrift darf sie geöffnet werden, sobald das papierlose Büro da ist. Ein Rundschreiben mit den Einzelheiten liegt ausgedruckt am Empfang.",
            say: [["egon", "Dass die noch da ist."]],
            told: {
                "srv_kapsel_1/0": ["egon", "Er hat sie zugelassen. Einen Zettel hat er dazugetan. So gehört sich das."],
                "srv_kapsel_1/1": ["gabi", "Auf dem Foto ist EGON MIT HAAREN. Ich brauche einen Abzug. Ich brauche drei."],
                "srv_kapsel_1/2": ["wichtig", "Wir öffnen sie im Foyer. Der Stadtanzeiger kommt. Ich trage Blau."]
            }
        },
        choir: {
            from: "Facility Management", head: "Klangphänomen in der Nähe des Serverraums",
            text: "Mehrere Beschäftigte berichten von mehrstimmigem Summen im zweiten Stock. Die Lüfter wurden geprüft. Sie summen, aber nicht in Dur.",
            told: {
                "srv_chor_1/0": ["egon", "Ich war's nicht. Es war auch kein Müller dabei."],
                "srv_chor_1/1": ["markus", "Neun Leute mit Mappen kamen aus der IT und sahen aus wie nach einer Trauerfeier. Was macht ihr da oben?"],
                "srv_chor_1/2": ["kevin", "die warteschleife singt jetzt. ich lege extra nicht auf"]
            }
        },
        ideas: {
            from: "Büro der Geschäftsleitung", head: "Ideenkasten: überwältigende Resonanz",
            text: "Einundvierzig Einreichungen sind im neuen Ideenkasten eingegangen. Sie werden digitalisiert und danach in Papierform vorgelegt. Einkaufslisten bitten wir künftig getrennt abzugeben.",
            told: {
                "sq_ideen_1/0": ["elster", "Bei der Geschäftsleitung sind drei Ideen angekommen. Ich habe die Differenz gebildet."],
                "sq_ideen_1/1": ["wichtig", "Jemand schreibt, die IT brauche einen zweiten Mann. Die Handschrift ist die eines Kindes. Rührend."],
                "sq_ideen_1/2": ["wichtig", "Einer der Vorschläge ist ein Luftballon. Er hat meine Frisur."]
            }
        },
        vibes: {
            from: "Datenschutz", head: "Hinweis zu Gruppen in Nachrichtendiensten",
            text: "Bitte prüfen Sie vor dem Absenden, in welcher Gruppe Sie sich befinden. Die Gruppe 'Team Vibes' hat vierunddreißig Mitglieder. Die Betroffenen lesen mit.",
            told: {
                "sq_gruppe_1/res_humor": ["markus", "Ich habe ein Bügeleisen geschickt. Als Bild. Es war lieb gemeint."],
                "sq_gruppe_1/res_grau": ["chantal", "Frage für eine Freundin: Sieht man, ob jemand etwas gelesen hat, wenn er NICHTS dazu sagt?? 🙈"],
                "sq_gruppe_1/res_screenshot": ["gabi", "Ich sage gar nichts. Ich hatte 'Darf ich?' geschrieben, und es kam kein Nein."]
            }
        },
        mother: {
            from: "Büro der Geschäftsleitung", head: "Private Anrufe über die Zentrale",
            text: "Private Anrufe für die Geschäftsleitung werden ab sofort nicht mehr in laufende Sitzungen durchgestellt. Die Regelung gilt für alle Mütter gleichermaßen.",
            told: {
                "call_mutter_1/0": ["markus", "'Bubi, du klingst erkältet.' Über LAUTSPRECHER. In den Quartalszahlen. Ich habe auf den Tisch gebissen."],
                "call_mutter_1/1": ["gabi", "Sie hat noch mal angerufen, nur um zu sagen, dass der Enkel wieder richtig herum ist. Der von der EDV sei geduldig."],
                "call_mutter_1/2": ["elster", "Aus der IT hörte man eine Stunde lang eine ältere Dame von einem Keller mit Briefkopf erzählen. Es war sehr interessant."],
                "call_mutter_1/3": ["kevin", "wir telefonieren jetzt donnerstags"]
            }
        },
        payroll: {
            from: "Datenschutz", head: "Rückruf einer Rundmail",
            text: "Eine heute versehentlich verteilte Datei ist gegenstandslos. Sollten Sie sie geöffnet haben, vergessen Sie bitte die Spalten C bis H.",
            say: [["markus", "Was stand in Spalte H?"]],
            told: {
                "call_fehler_1/0": ["gabi", "Müller hat mich heute auf dem Gang so angesehen. Als hätte ich einen Betrag auf der Stirn."],
                "call_fehler_1/1": ["halgerd", "Dreiundachtzig Postfächer bereinigt. In einem war sie bereits gelesen. Ich nenne die Nummer nicht. Sie lautet einundsechzig."],
                "call_fehler_1/2": ["elster", "Den Rückruf habe ich selbst verfasst. Die Meldung ebenfalls. In dreifacher Ausfertigung."]
            }
        },
        sweep: {
            from: "Compliance", head: "Kein Glücksspiel auf dem Firmengelände",
            text: "Wir weisen darauf hin, dass Wetten auf die Verfügbarkeit unserer Systeme untersagt sind. Die derzeitige Quote auf 'diese Woche' ist im Übrigen nicht mehr attraktiv.",
            told: {
                "lunch_tipp_1/0": ["markus", "Der Umschlag ist WEG. Fünfundachtzig Euro. Mein ganzes Teambuilding."],
                "lunch_tipp_1/1": ["markus", "Müller hat fünf Euro auf 'nie' gesetzt. Vierzehn Leute sehen ihn seitdem an wie eine Vase am Tischrand."],
                "lunch_tipp_1/2": ["chantal", "Warum guckt mich Müller so an 😅 Ich hatte einfach ein GEFÜHL für heute."]
            }
        },
        offer: {
            from: "Personalabteilung", head: "Mitarbeiterbindung: Wir bleiben im Gespräch",
            text: "Ein Mitbewerber hat Interesse an einer unserer Nachwuchskräfte bekundet. Wir begrüßen das als Bestätigung unserer Ausbildung. Ein Diensthandy kann derzeit nicht zugesagt werden.",
            say: [["egon", "Der Junge kann Schraubenzieher anreichen. Findet man nicht so leicht."]],
            told: {
                "lunch_angebot_1/0": ["kevin", "müller hat nur nach der ZAHL gefragt und dann ganz viel wasser getrunken"],
                "lunch_angebot_1/1": ["gabi", "Kevin hat seinen Pudding heute mit geradem Rücken gegessen. Irgendwas ist."],
                "lunch_angebot_1/2": ["gabi", "Müller hat 'Bleib' gesagt. Laut. In der Kantine. Ich habe es ja nur weitergegeben."]
            }
        }
    }
};
