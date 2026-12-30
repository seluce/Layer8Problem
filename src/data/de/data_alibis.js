/**
 * What comes of an excuse (8.2). The sentence he says is data_excuses.js, which
 * is recorded and never changed; everything in here is only read on the screen.
 *
 *   tales    by the id of the excuse (engine/excuses.js):
 *              name   on its card, and where somebody quotes it back at him
 *              done   what he really does then, on the result card. The house
 *                     plays it (stage/src/staging/acts-excuses.js): what
 *                     changes here changes there.
 *              echo   what the house reports of it later, in the ticker
 *              d      his line in the diary that evening
 *   who      by the colleague he says it to: two lines for each sort of excuse,
 *            two for one they have had from him before (`again`), one for when
 *            the scene comes back (`back`, with {name}), `own` for the excuses
 *            that are their business, and `call` for the same on the telephone,
 *            by how they take it
 *   nobody   by the pool, when the scene has no colleague in it
 *   back     the line over a scene he has already run from
 *   tells    what the diary says about how it was taken
 */
export const alibis = {
    tales: {
        lasagne: {
            name: "Lasagne sichern",
            done: "Du drückst den Deckel fest, bis er knackt. Dann noch die vier Dosen daneben. Aus einer kommt ein Geräusch zurück.",
            echo: "Die Kühlschrank-Verordnung wird ergänzt: Deckel sind ab sofort zweimal zu drücken. Die Kontrolle übernimmt Herr Müller aus der IT.",
            d: "Im Kühlschrank fünf Deckel festgedrückt. Vier davon gehören mir nicht."
        },
        sockets: {
            name: "Steckdosen zählen",
            done: "Du gehst in den Kicker-Raum und zählst. Es sind vierzehn. Die neunte ist aufgemalt, und jemand hat ein Ladegerät davorgelegt.",
            echo: "Der Brandschutz meldet Vollzug: vierzehn Steckdosen im Kicker-Raum, eine davon aufgemalt. Das Ladegerät kann am Empfang abgeholt werden.",
            d: "Vierzehn Steckdosen im Kicker-Raum. Eine ist aufgemalt, ziemlich gut sogar."
        },
        microwave: {
            name: "Mikrowelle aufrüsten",
            done: "Du drehst die Mikrowelle um und suchst den Schalter für 800 Watt. Hinten klebt ein Zettel in Egons Schrift: 'Nein.'",
            echo: "Aus gegebenem Anlass: Die Mikrowelle in der Küche leistet 600 Watt. Anträge auf 800 Watt werden nicht mehr angenommen.",
            d: "Hinter der Mikrowelle klebt ein Zettel von Egon. Es steht nur 'Nein' darauf, und ich wusste sofort, dass ich gemeint bin."
        },
        desk: {
            name: "Auf den Mess-Dienst warten",
            done: "Du stehst neben deinem Schreibtisch, eine Hand auf der Kante, damit er nicht noch weiter nach links wandert. Vom Mess-Dienst keine Spur.",
            echo: "Neu im Haus: ein Mess-Dienst für Schreibtische. Die Stelle wurde heute geschaffen, weil jemand auf ihn gewartet hat.",
            d: "Eine Viertelstunde auf den Mess-Dienst gewartet, den ich erfunden habe. Am Ende war ich richtig sauer auf ihn."
        },
        windows: {
            name: "Fenster putzen",
            done: "In Raum 104 putzt du ein Fenster, von innen, mit dem Ärmel. Der Ausblick wird klar. Es sind die Müllcontainer.",
            echo: "Raum 104 hat wieder einen Ausblick. Die Abteilungsleitung bittet darum, den vorherigen Zustand wiederherzustellen.",
            d: "In Raum 104 ein Fenster geputzt. Man sieht jetzt die Müllcontainer in allen Einzelheiten."
        },
        soymilk: {
            name: "Sojamilch schlichten",
            done: "Du öffnest den Kühlschrank und hörst dir beide Seiten an. Die Sojamilch fordert Tageslicht. Du vertagst auf Donnerstag und machst die Tür sehr leise zu.",
            echo: "Tarifkonflikt im Kühlschrank: Die Parteien haben sich auf Donnerstag vertagt. Bis dahin gilt in Fach zwei Friedenspflicht.",
            d: "Zwischen der Sojamilch und dem Rest des Kühlschranks vermittelt. Sie hat gute Argumente."
        },
        decaf: {
            name: "Auf Notstrom laufen",
            done: "Du trinkst zwei doppelte Espresso gegen die eine Tasse ohne alles. Beim zweiten hörst du kurz die Leuchtstoffröhren denken.",
            echo: "Verwechslungsgefahr in der Küche: Die Kanne mit dem koffeinfreien Kaffee trägt ab morgen einen Trauerflor.",
            d: "Aus der falschen Kanne getrunken, habe ich gesagt. Danach zwei doppelte Espresso hinterher, damit es glaubwürdig bleibt. Es ist jetzt spät und ich bin sehr wach."
        },
        pigeon: {
            name: "Der Taube standhalten",
            done: "Du stellst dich ans Fenster und hältst dem Blick stand. Nach sechs Minuten legt die Taube den Kopf schief. Du auch.",
            echo: "Tierwelt: Am Fenster der IT sitzt eine Taube mit auffallend festem Blick. Bitte nicht zurückstarren.",
            d: "Sechs Minuten gegen eine Taube gestarrt. Dann kam eine zweite und hat sie abgelöst."
        },
        wastepaper: {
            name: "Eine Notiz entziffern",
            done: "Du hältst den Zettel vom Altpapier ins Licht. Die erste Zeile könnte 'Zwiebeln' heißen. Die dritte heißt 'sie anrufen', und da hörst du auf zu lesen.",
            echo: "Die Notiz am Altpapier-Container ist entziffert. Es handelt sich um eine Einkaufsliste. Die Zwiebeln werden noch gesucht.",
            d: "Einen Zettel am Altpapier entziffert. Zwiebeln, Klebeband, 'sie anrufen'. Ich habe ihn wieder hingehängt."
        },
        sunburn: {
            name: "Erste Hilfe für die Pflanze",
            done: "Du sprühst die Pflanze ein, Blatt für Blatt. Sie ist aus Plastik. Der Staub löst sich, und darunter ist sie viel grüner, als du dachtest.",
            echo: "Grünpflege: In der IT wurde eine Pflanze erfolgreich behandelt. Das Facility Management weist darauf hin, dass sie aus Plastik ist.",
            d: "Eine Plastikpflanze gegen Sonnenbrand behandelt. Sie sah danach wirklich besser aus."
        },
        rissole: {
            name: "Die Frikadelle verdauen",
            done: "Du sitzt auf der Bank am Empfang, eine Hand auf dem Bauch, und lässt tagen. Tagesordnungspunkt eins meldet sich sofort zu Wort.",
            echo: "Kantine: Das Rezept der Frikadelle bleibt unverändert. Beschwerden werden wie immer als Nachbestellung erfasst.",
            d: "Mit der Frikadelle ein Gespräch unter vier Augen geführt. Eine Viertelstunde, auf der Bank am Empfang. Sie hatte das letzte Wort."
        },
        throat: {
            name: "Quarantäne",
            done: "Du stellst dich in die hinterste Ecke und ziehst den Kragen über die Nase. Zwei Kollegen machen einen Bogen um dich. Einer legt dir von Weitem Halsbonbons hin.",
            echo: "Gesundheit: Der neue Teppichreiniger ist unbedenklich. Die Ecke hinten in der IT bleibt vorsorglich frei.",
            d: "Eine Viertelstunde Quarantäne in der Ecke. Jemand hat mir Halsbonbons hingelegt und ist weggerannt."
        },
        fengshui: {
            name: "Das Erdmagnetfeld abwarten",
            done: "Du drehst dich langsam auf der Stelle, bis die Strömung stimmt. Sie stimmt am Kopierer. Dort bleibst du stehen und entscheidest nichts.",
            echo: "Die Feng-Shui-Beratung empfiehlt, den Kopierer im 2. Stock um elf Grad zu drehen. Er druckt seitdem schräg.",
            d: "Zehn Minuten neben dem Kopierer gestanden und nichts entschieden, auf Anraten meiner Feng-Shui-Beraterin. Ich sollte mir eine zulegen."
        },
        hello: {
            name: "Den Praktikanten suchen",
            done: "Du gehst auf den Flur und rufst 'Hallo?'. Vom anderen Ende ruft jemand 'Hallo?' zurück. So geht das eine Weile.",
            echo: "Im Flur des 2. Stocks wird gerufen. Wer einen Praktikanten vermisst, meldet sich bitte am Empfang.",
            d: "Auf dem Flur 'Hallo?' gerufen. Es hat jemand geantwortet. Wir haben uns nicht gefunden."
        },
        blind: {
            name: "Rollo auf Halbmast",
            done: "Du ziehst am Rollo. Es geht nicht hoch, es geht nicht runter, es geht schräg. Du legst den Kopf so weit zur Seite, bis es wieder gerade hängt.",
            echo: "Das Rollo in der IT hängt auf Halbmast. Es ist niemand gestorben. Von Kränzen bitten wir abzusehen.",
            d: "Das Rollo hängt jetzt schräg statt halb. Drei Leute haben mir ihr Beileid ausgesprochen."
        },
        scissors: {
            name: "Papierschere kalibrieren",
            done: "Du schneidest ein Blatt A4 gerade. Dann die andere Kante. Dann wieder die erste. Am Ende liegt eine Briefmarke vor dir, exakt neunzig Grad an jeder Ecke.",
            echo: "Arbeitssicherheit: Scheren sind ab sofort einmal im Quartal zu kalibrieren. Ein Muster liegt in der IT aus. Es ist sehr klein.",
            d: "Ein Blatt A4 so lange begradigt, bis es eine Briefmarke war. Alle vier Winkel stimmen."
        },
        noodles: {
            name: "Den Nudelsalat einweisen",
            done: "Du stehst vor dem Eingang und winkst einen Lieferwagen ein. Es ist der falsche. Er parkt trotzdem sehr gut.",
            echo: "Am Haupteingang wurde heute vorbildlich eingeparkt. Der Dank gilt einem Mitarbeiter ohne Warnweste.",
            d: "Einen Lieferwagen eingewiesen, der gar nicht zu uns wollte. Der Fahrer hat sich bedankt, ich mich auch."
        },
        static: {
            name: "Elektrostatisch geladen",
            done: "Du tastest dich mit gesenktem Blick den Flur entlang. Am Kopierer knallt es. Du bist entladen, und der Kopierer druckt eine Testseite.",
            echo: "Kurze Spannungsspitze im 2. Stock. Die IT hat den Vorfall geprüft. Die IT war es auch.",
            d: "Mich am Kopierer entladen. Er hat eine Seite gedruckt, auf der nur 'Testseite' stand. Ich habe sie behalten."
        },
        spelling: {
            name: "Den Spühlen-Täter finden",
            done: "Du vergleichst die Schrift auf dem Zettel mit den Namen auf den Joghurts. Nach drei Fächern hast du einen Verdacht und einen Löffel in der Hand.",
            echo: "Zum Zettel in der Küche: Es heißt 'spülen'. Wir danken für einundzwanzig Hinweise, acht davon mit eigenen Fehlern.",
            d: "Schriftproben von Joghurtdeckeln genommen. 'Spühlen' mit h, 'Kefier' mit ie. Das ist dieselbe Hand."
        },
        clock: {
            name: "Die Uhr kontrollieren",
            done: "Im großen Besprechungsraum geht die Uhr immer noch zwei Minuten vor. Du stellst dich darunter und wartest, bis sie recht hat.",
            echo: "Die Uhr im großen Besprechungsraum geht zwei Minuten vor. Alle Termine dort beginnen ab sofort früher und enden wie immer später.",
            d: "Unter der Uhr im Besprechungsraum gewartet, bis sie recht hatte. Da war sie schon wieder zwei Minuten weiter."
        },
        bless: {
            name: "Gesundheit nachreichen",
            done: "Du fragst dich den Flur entlang, wer geniest hat. Keiner will es gewesen sein. Du sagst vorsichtshalber allen 'Gesundheit', auch dem Kopierer.",
            echo: "Der 2. Stock bedankt sich für die zahlreichen Gesundheitswünsche. Geniest hat niemand.",
            d: "Dem halben Flur 'Gesundheit' gewünscht. Kurz darauf hat wirklich einer geniest, da war ich schon weg."
        },
        tube: {
            name: "Die Neonröhre dirigieren",
            done: "Einen Taktstock hast du nicht, nur ein Lineal. Die Röhre hält das Tempo. Du kommst beim zweiten Refrain raus.",
            echo: "Kultur: Die Neonröhre in der IT gibt heute eine Zugabe. Ihr Austausch wurde auf Wunsch eines einzelnen Herrn verschoben.",
            d: "Mit einem Lineal eine Neonröhre dirigiert. Sie war sicherer im Text als ich."
        },
        notepad: {
            name: "Leere Seiten beantragen",
            done: "In der Materialausgabe füllst du ein Formular aus, um leere Seiten zu bekommen. Das Formular ist dicker als der Block.",
            echo: "Materialausgabe: Leere Seiten gibt es nur gegen Rückgabe der vollen. Bitte vorher ausradieren.",
            d: "Leere Seiten beantragt. Das Formular dafür war dicker als der Block. Ich habe es mitgenommen und schreibe hinten drauf."
        },
        water: {
            name: "Das Restwasser suchen",
            done: "Du leuchtest hinter den Kaffeeautomaten. Da steht kein Wasser. Da steht eine halb volle Tasse mit einem Namen, den hier keiner mehr kennt.",
            echo: "Das vermisste Restwasser des Kaffeeautomaten ist gefunden. Es war die ganze Zeit im Kaffee.",
            d: "Hinter dem Kaffeeautomaten stand eine halb volle Tasse, auf der 'Heinz' steht. Wir hatten nie einen Heinz."
        },
        earlobe: {
            name: "Stille fürs Ohrläppchen",
            done: "Du setzt Kopfhörer auf, ohne Musik, und hältst dir das Ohrläppchen. Es ist sehr still. Dann fragt jemand, was du da hörst.",
            echo: "Die Ruhezone der IT ist heute belegt. Rückfragen zum Ohrläppchen bitte schriftlich.",
            d: "Zehn Minuten absolute Stille gehört. Im Hintergrund sagt jemand dauernd 'Jour fixe'."
        },
        cushion: {
            name: "Das Stuhlkissen richten",
            done: "Du trägst das Kissen unter dem Hemd in einen leeren Raum, zupfst es zurecht und trägst es zurück. Auf dem Flur hält dir jemand die Tür auf und fragt, wann es so weit ist.",
            echo: "Raumbelegung: Zum Richten von Sitzkissen steht ab sofort der Schulungsraum zur Verfügung. Bitte anklopfen.",
            d: "Mein Stuhlkissen unter dem Hemd durchs Haus getragen. Zwei Leute haben mir gratuliert."
        },
        signature: {
            name: "Die Unterschrift üben",
            done: "Du unterschreibst achtzehnmal auf einem Schmierblatt. Die zwölfte ist richtig gut. Es ist die von Dr. Wichtig.",
            echo: "In der IT wurde ein Schmierblatt mit achtzehn Unterschriften gefunden. Eine davon hat bereits einen Urlaub genehmigt.",
            d: "Achtzehnmal unterschrieben, keine zwei sind gleich. Eine ist von Dr. Wichtig, und zwar besser als seine."
        },
        iron: {
            name: "Den Bügeleisen-Schock verarbeiten",
            done: "Du setzt dich auf den Boden und atmest, bis der Schreck über das Bügeleisen vorbei ist. Dann fällt dir der Herd ein.",
            echo: "Sicherheitshinweis: Auch nicht vorhandene Bügeleisen sind vor Dienstbeginn auszuschalten.",
            d: "Mich vom Schreck über ein Bügeleisen erholt, das ich nicht besitze. Beim Herd bin ich mir wirklich nicht sicher."
        },
        cooler: {
            name: "Den Wasserspender beobachten",
            done: "Du stehst mit einer Strichliste neben dem Wasserspender. Vier Becher, neunmal Blubbern. Der vierte Becher war deiner, das musst du vermerken.",
            echo: "Ergebnis der Beobachtung am Wasserspender: 2,25 Blubber je Becher. Die Norm erlaubt zwei.",
            d: "Strichliste am Wasserspender geführt, neun Striche für vier Becher. Als Zeuge war ich neutral, als Trinker nicht."
        },
        jacket: {
            name: "Die Jacke umhängen",
            done: "Du hängst deine Jacke drei Haken weiter. Dann zwei zurück. An dem Haken, der sich richtig anfühlt, hängt schon Egons Kittel.",
            echo: "Garderobe: Haken sieben ist wieder frei von Dissonanz. Haken vier bitte vorerst meiden.",
            d: "Meine Jacke dreimal umgehängt. Jetzt hängt sie, wo sie am Morgen hing, aber anders."
        },
        punch: {
            name: "Den Locher trösten",
            done: "Du klopfst den Locher aus. Es kommt Konfetti aus mehreren Geschäftsjahren. Du sagst ihm, dass er das gut gemacht hat, und lochst einmal zur Probe.",
            echo: "Sauberkeit: Das Konfetti in der IT stammt nicht von einer Feier. Es gab keinen Anlass.",
            d: "Den Locher gereinigt und ihm gut zugeredet. Das Konfetti ist jetzt in meiner Tastatur, es reicht für zwei Jubiläen."
        },
        eye: {
            name: "Die Warnung des Universums",
            done: "Du hältst dir das linke Auge zu und liest mit dem rechten die Ticketliste. Jetzt zuckt das rechte auch.",
            echo: "Arbeitsmedizin: Zuckende Augen sind kein Morsecode. Zwei Kollegen haben trotzdem geantwortet.",
            d: "Mein linkes Auge zuckt nur beim Arbeiten. Ich habe es mehrfach überprüft, mit langen Pausen dazwischen."
        },
        radiator: {
            name: "Der Heizung zureden",
            done: "Du kniest dich vor die Heizung und versprichst ihr, dass nächste Woche jemand kommt. Sie gluckert. Es klingt, als hätte sie das schon öfter gehört.",
            echo: "Haustechnik: Der Klempner kommt nächste Woche. Die Heizung in der IT wurde persönlich informiert.",
            d: "Vor der Heizung gekniet und sie beruhigt. Sie wird jetzt warm, wenn ich komme, und kalt, wenn ich gehe."
        },
        clips: {
            name: "Büroklammern sortieren",
            done: "Du sortierst nach Größe, dann nach Biegewinkel. Eine bleibt übrig, die in keine Reihe passt. Du steckst sie ein.",
            echo: "Inventur: In der IT liegen 214 Büroklammern, sortiert nach Größe und Winkel. Eine gilt als vermisst.",
            d: "214 Büroklammern sortiert. Die letzte hat einen Winkel, für den es kein Wort gibt. Sie liegt hier als Lesezeichen."
        },
        roll: {
            name: "Das Toilettenpapier klären",
            done: "Du hängst die Rolle richtig herum auf und wäschst dir die Hände. Als du dich umdrehst, hängt sie wieder falsch. Außer dir ist niemand da.",
            echo: "Zur Hängung des Toilettenpapiers im 2. Stock wird es eine Abstimmung geben. Beide Lager haben Plakate angekündigt.",
            d: "Das Toilettenpapier hing falsch, dann richtig, dann falsch. Es war die ganze Zeit keiner da außer mir."
        },
        mug: {
            name: "Den Tassenverrat verarbeiten",
            done: "Du spülst deine Lieblingstasse, langsam, mit dem Rücken zur Tür. Am Rand klebt Lippenstift. Es engt den Kreis auf elf Leute ein.",
            echo: "Die Spülmaschine in der Küche ist nicht voll. Sie war es auch gestern nicht. Der Täter weiß, dass er gemeint ist.",
            d: "Jemand hat aus meiner Tasse getrunken und sie stehen lassen. Lippenstift am Rand, Farbe Koralle. Ich achte jetzt auf Münder."
        },
        shredder: {
            name: "Den Aktenvernichter bewachen",
            done: "Du setzt dich zum Aktenvernichter und behältst ihn im Auge. Zur Probe schiebst du ein Blatt hinein. Er schnurrt. Es war ein Urlaubsantrag.",
            echo: "Der Aktenvernichter ist außer Gefahr. Wer heute einen Urlaubsantrag abgegeben hat, gibt ihn bitte noch einmal ab.",
            d: "Beim Aktenvernichter Wache gehalten. Ihm geht es gut. Einem Urlaubsantrag nicht."
        },
        soap: {
            name: "Den Seifenspender prüfen",
            done: "Du drückst dreimal, dann zur Kontrolle noch dreimal. Beim elften Mal kommt nichts mehr, und du stehst bis zu den Ellbogen im Schaum.",
            echo: "Der Seifenspender in der Herrentoilette liefert elf Sprühstöße. Danach ist er leer. Die Prüfung ist abgeschlossen.",
            d: "Der Seifenspender schafft elf Sprühstöße. Ich rieche bis zu den Ellbogen nach Pfirsich."
        },
        shoe: {
            name: "Den Schuh entlasten",
            done: "Du ziehst den linken Schuh aus und schüttelst ihn. Eine Büroklammer fällt heraus. Der Schuh bleibt trotzdem noch eine Weile aus.",
            echo: "Aus gegebenem Anlass: Auf den Fluren besteht Schuhpflicht. Sie gilt für beide Füße.",
            d: "Im linken Schuh war eine Büroklammer. Kevin sagt, er habe meinen Gang immer für Absicht gehalten."
        },
        pens: {
            name: "Stifte parallel stellen",
            done: "Du richtest die Stifte mit dem Geodreieck aus, auf ein halbes Grad genau. Dann kommt jemand vorbei und leiht sich einen.",
            echo: "In der IT steht ein Köcher mit vollkommen parallelen Stiften. Besichtigung nach Anmeldung, bitte nichts entnehmen.",
            d: "Alle Stifte parallel gestellt, auf ein halbes Grad. Einer fehlt jetzt. Ich weiß, wer ihn hat, und ich weiß, in welchem Winkel."
        }
    },

    who: {
        kevin: {
            house: ["Kevin zieht einen Kopfhörer vom Ohr. 'Brauchst du Werkzeug, Chef?' Da bist du schon im Flur.", "'Klar, geh', sagt Kevin. 'Haus ist Haus.' Er kaut weiter."],
            office: ["Kevin sieht auf deinen Schreibtisch, dann auf dich. 'Bro. Du hast da noch nie aufgeräumt.'", "'Aha', sagt Kevin. Er zieht es sehr in die Länge."],
            food: ["'Alter, geh!', sagt Kevin sofort. Bei Essen macht er keine Witze.", "Kevin springt auf und hält dir die Tür auf. 'Da geht es um was, Chef.'"],
            body: ["Kevin mustert dich von oben bis unten. 'Das hatte ich auch. Montag, kurz vor dem Stand-up.'", "'Google das bloß nicht', sagt Kevin und grinst. Er googelt es."],
            odd: ["Kevin denkt kurz darüber nach. Es scheint ihm einzuleuchten.", "'Krass', sagt Kevin. Er will nachher Fotos sehen."],
            again: ["Kevin bewegt die Lippen mit, während du redest. Er kann es auswendig.", "'Bro, das war schon beim letzten Mal dein Text', sagt Kevin."],
            back: "'{name}', sagt Kevin. 'Und, Chef? Wie war's?'",
            own: { mug: "Kevin nimmt sehr langsam seine Tasse hinter den Rücken. 'Krass, Chef. Wer macht denn so was.'" },
            call: {
                likes: "'Alter, leg auf und renn!', ruft Kevin in den Hörer.",
                buys: "'Kein Ding, Chef', sagt Kevin. Er kaut. Dann klickt es.",
                doubts: "'Ist klar, Chef', sagt Kevin. Bis es klickt, hörst du ihn grinsen.",
                again: "'Chef, den Text hab ich schon', sagt Kevin. 'Letztes Mal war er besser betont.'",
                back: "Kevin ist wieder dran. '{name}', sagt er. 'Erledigt, Chef?'"
            }
        },
        chantal: {
            house: ["Chantal legt den Kopf schief. 'Dafür haben wir doch Egon?'", "'Klingt total nach Facility', sagt Chantal und schreibt jemandem. Vermutlich Facility."],
            office: ["'Süß', sagt Chantal. 'Das ist deine Ausrede?'", "Chantal macht ein Foto von deinem Schreibtisch. Auf dem Foto sieht alles völlig in Ordnung aus."],
            food: ["'Geh, geh', sagt Chantal. 'Hungrig bin ich auch ein anderer Mensch.'", "Chantal nickt verständnisvoll und fragt nur, ob es vegan ist."],
            body: ["Chantal legt sich die Hand aufs Herz. 'Hör auf deinen Körper. Ich schirme dich ab.'", "'Selfcare', haucht Chantal und macht dir den Weg frei."],
            odd: ["Chantal macht große Augen. 'Das ist ein Zeichen', sagt sie.", "'Energetisch voll nachvollziehbar', sagt Chantal."],
            again: ["'Süßer', sagt Chantal, 'das ist ein Repost.'", "Chantal hat die Ausrede vom letzten Mal schon verarbeitet, in drei Slides."],
            back: "Chantal hat aus deiner Flucht eine Story gemacht. Sie heißt '{name}'.",
            call: {
                likes: "'Oh nein, du Armer!', ruft Chantal. 'Leg auf, trink was, atme!'",
                buys: "'Voll okay', sagt Chantal. Im Hintergrund tippt sie schon weiter.",
                doubts: "'Aha', sagt Chantal. 'Warte, ich stelle dich mal auf laut.'",
                again: "'Süßer', sagt Chantal, 'die Story lief schon.'",
                back: "Chantal ruft zurück. '{name}', liest sie vor. 'Mein Gott, war es schlimm?'"
            }
        },
        wichtig: {
            house: ["Dr. Wichtig blickt zur Decke, als gehöre sie ihm. 'Gut. Das Gebäude geht vor.'", "'Dann kümmern Sie sich, Müller', sagt Dr. Wichtig und wischt sich etwas vom Ärmel."],
            office: ["Dr. Wichtig nickt knapp. 'Ordnung am Arbeitsplatz. Sehr richtig.'", "'Machen Sie das', sagt Dr. Wichtig. 'Und schicken Sie mir eine Folie dazu.'"],
            food: ["'Essen', wiederholt Dr. Wichtig. Er sieht auf die Uhr, dann auf deinen Bauch.", "Dr. Wichtig schweigt so lange, dass man es protokollieren könnte."],
            body: ["'Ich war seit elf Jahren nicht krank, Müller', sagt Dr. Wichtig.", "Dr. Wichtig tritt einen Schritt zurück und notiert sich etwas."],
            odd: ["Dr. Wichtig senkt die Stimme. 'So etwas hatten wir in Davos. Gehen Sie. Ich will einen Bericht.'", "'Disruptiv', sagt Dr. Wichtig und sieht dir beinahe mit Respekt nach."],
            again: ["'Müller', sagt Dr. Wichtig, 'das haben Sie mir schon einmal erzählt.'", "Dr. Wichtig hebt eine Augenbraue. Die andere folgt."],
            back: "'Sie waren ja beschäftigt', sagt Dr. Wichtig und liest vom Handy ab: '{name}.'",
            own: {
                signature: "'Meine war von Anfang an vollkommen', sagt Dr. Wichtig. Er unterschreibt es in die Luft.",
                windows: "'Milchig', wiederholt Dr. Wichtig. 'Ich dachte, das sei Nebel.' Er will, dass du sofort anfängst."
            },
            call: {
                likes: "'So etwas duldet keinen Aufschub', sagt Dr. Wichtig und legt vor dir auf.",
                buys: "'Gut. Fassen Sie sich kurz, Müller', sagt Dr. Wichtig. Es klickt.",
                doubts: "Dr. Wichtig atmet in den Hörer. Er atmet sehr deutlich.",
                again: "'Müller, ich lasse mitschreiben', sagt Dr. Wichtig. Aus dem Hintergrund bestätigt das jemand.",
                back: "Dr. Wichtig ist wieder dran. 'Sie waren ja beschäftigt', sagt er. '{name}.'"
            }
        },
        egon: {
            house: ["Egon nimmt die Mütze ab. 'Endlich sieht das mal einer.' Er würde am liebsten mitkommen.", "Egon drückt dir einen Zollstock in die Hand. 'Nimm den guten, Jung.'"],
            office: ["Egon schnaubt. 'Und dafür kriegst du Geld?'", "'Papierkram', sagt Egon. Es klingt, als hätte er auf den Boden gespuckt."],
            food: ["'Essen ist Essen', sagt Egon und packt sein Brot aus.", "Egon winkt dich weg. 'Geh schon. Kalt wird's von allein.'"],
            body: ["Egon klopft dir auf den Rücken, genau da, wo es bis eben nicht wehtat.", "'Schnaps drauf', sagt Egon. Er meint es medizinisch."],
            odd: ["Egon sieht dich lange an. 'Hast du was getrunken?' Er fragt es freundlich.", "'So', sagt Egon. 'Und wer macht das hier dann? Der Hausmeister?'"],
            again: ["Egon zählt an den Fingern ab, wie oft er das schon gehört hat. Er nimmt die zweite Hand dazu.", "'Da warst du doch gestern erst dran', sagt Egon. Oder vorhin. Er weiß es noch."],
            back: "'{name}', sagt Egon. 'Hat ja gedauert.'",
            own: {
                wastepaper: "'Am Altpapier', sagt Egon. 'Das ist mein Zettel. Den kann ich lesen.'",
                microwave: "'Achthundert', sagt Egon und lacht, bis er sich festhalten muss. 'Guck mal hinten drauf.'",
                radiator: "'Sag ihr einen Gruß von mir', sagt Egon. Er meint die Heizung."
            },
            call: {
                likes: "'Endlich kümmert sich mal einer', sagt Egon. 'Ruf an, wenn du Werkzeug brauchst.'",
                buys: "'Jo', sagt Egon und legt auf.",
                doubts: "Egon schnaubt in den Hörer. Es dauert eine Weile, bis er fertig ist und auflegt.",
                again: "'Das hattest du letztes Mal schon', sagt Egon. 'Ich bin alt, Jung, nicht vergesslich.'",
                back: "Egon ruft noch mal an. '{name}', brummt er. 'Und, läuft's wieder?'"
            }
        },
        elster: {
            house: ["Frau Elster zückt den Block. 'Und den Beleg dafür bringen Sie mir wann?'", "'Das ist nicht Ihre Kostenstelle, Herr Müller', sagt Frau Elster."],
            office: ["Frau Elsters Gesicht wird weich. 'Dass hier noch jemand Wert darauf legt.'", "'Nehmen Sie sich die Zeit', sagt Frau Elster. 'Ich vermerke es als Dienstgang.'"],
            food: ["'Die Mittagspause hat eine Uhrzeit, Herr Müller', sagt Frau Elster.", "Frau Elster rechnet kurz nach, was dich das kostet. Sie sagt es dir nicht."],
            body: ["Frau Elster reicht dir ein Taschentuch, einzeln gefaltet. 'Werden Sie nicht krank. Das Formular ist aus.'", "'Das hatte meine Vorgängerin auch', sagt Frau Elster. Mehr sagt sie nicht."],
            odd: ["Frau Elster nickt langsam. 'Dafür gibt es ein Konto', sagt sie. 'Sonstiges.'", "'Das erklärt einiges', sagt Frau Elster und schreibt es auf."],
            again: ["Frau Elster blättert zurück. 'Das haben Sie schon einmal abgerechnet.'", "'Doppelbuchung', sagt Frau Elster."],
            back: "Frau Elster hat den Vorgang offen gelassen. Auf ihrem Block steht: '{name}.' Dahinter ist Platz für eine Unterschrift.",
            own: {
                signature: "'Gefälscht?' Frau Elster nimmt deinen Urlaubsantrag fast zärtlich wieder aus der Mappe. 'Üben Sie. Ich warte.'",
                notepad: "'Leere Seiten', sagt Frau Elster und lächelt. Man sieht es selten. 'Haben Sie die vollen dabei?'"
            },
            call: {
                likes: "'Vorbildlich, Herr Müller', sagt Frau Elster. Sie legt den Hörer ganz leise auf.",
                buys: "'Ich notiere: verhindert', sagt Frau Elster.",
                doubts: "Du hörst, wie Frau Elster die Uhrzeit aufschreibt. Mit Sekunden.",
                again: "'Diesen Grund hatten Sie schon, Herr Müller', sagt Frau Elster. 'Wählen Sie bitte einen anderen.'",
                back: "Frau Elster ist wieder dran. 'Wir wurden unterbrochen, Herr Müller', sagt sie. '{name}.'"
            }
        },
        markus: {
            house: ["'Läuft, Müller', sagt Markus, schon wieder halb am Telefon.", "Markus nickt, ohne hinzuhören. 'Machen Sie das. Location ist alles.'"],
            office: ["'Struktur!', sagt Markus und zeigt mit beiden Zeigefingern auf dich.", "'Gutes Werkzeug, guter Abschluss', sagt Markus und richtet seinen Kugelschreiber."],
            food: ["'Essen ist Networking, Müller!', ruft Markus dir nach. 'Bringen Sie mir was mit!'", "Markus klopft dir auf die Schulter. 'Den besten Deal meines Lebens habe ich beim Schnitzel gemacht.'"],
            body: ["Markus lächelt sein Verkäuferlächeln. 'Der war gut, Müller. Und jetzt die Wahrheit.'", "'Einwandbehandlung, Folie eins', sagt Markus. 'Körperliche Beschwerden vorschieben.'"],
            odd: ["'Müller', sagt Markus, 'ich verkaufe beruflich Luft. Ich erkenne sie.'", "Markus wartet auf die Pointe. Sie kommt nicht. Er sieht enttäuscht aus."],
            again: ["'Zweimal dasselbe Argument', sagt Markus. 'Anfängerfehler, Müller.'", "Markus hebt den Finger. 'Den Pitch kenne ich.'"],
            back: "'Müller! Der Mann mit dem Termin!', ruft Markus. '{name}, richtig?'",
            call: {
                likes: "'Mahlzeit, Müller!', ruft Markus. 'Geben Sie beim Nachtisch alles!'",
                buys: "'Kein Stress, ich habe eh einen auf der anderen Leitung', sagt Markus.",
                doubts: "'Müller, ich telefoniere beruflich', sagt Markus. 'So legt keiner auf, der wirklich losmuss.'",
                again: "'Ihr Standard-Einwand', sagt Markus. 'Der steht inzwischen in meiner Datenbank.'",
                back: "'Müller! Ich bleibe dran, das ist mein Erfolgsgeheimnis!' Markus lacht. '{name}, richtig?'"
            }
        },
        gabi: {
            house: ["Gabi sieht in ihre Liste. 'Komisch. Bei mir ist da keiner angemeldet.'", "'Aha', sagt Gabi und kaut langsamer. 'Und das hat nicht zufällig Zeit?'"],
            office: ["'Mach du mal', sagt Gabi und feilt weiter.", "Gabi sieht von ihren Nägeln auf. 'Klingt todlangweilig. Glaub ich dir sofort.'"],
            food: ["'Iss was, du siehst furchtbar aus', sagt Gabi.", "Gabi schiebt dir einen Keks über den Tresen. 'Für unterwegs.'"],
            body: ["Gabi hat schon die Schublade auf. Tropfen, Salbe, Globuli. 'Setz dich gar nicht erst wieder hin.'", "'Ach du Armer', sagt Gabi, und dann erzählt sie dir von ihrer Tante. Zum Glück im Gehen."],
            odd: ["'Müller', sagt Gabi, 'ich sitze am Empfang. Ich höre hier alles. Das noch nicht.'", "Gabi lässt den Kaugummi platzen. 'Sonst noch was?'"],
            again: ["'Weißt du, dass ich mir so was aufschreibe?', fragt Gabi und blättert.", "Gabi hält zwei Finger hoch. Zum zweiten Mal, heißt das."],
            back: "Gabi hat es allen erzählt. Du wirst seitdem auf dem Flur gefragt: '{name}, was?'",
            call: {
                likes: "'Oje', sagt Gabi. 'Leg dich hin. Ich schick dir Tropfen hoch.'",
                buys: "'Is gut', sagt Gabi und hat schon den Nächsten in der Leitung.",
                doubts: "'Ich stell dich mal zu Egon durch, der kennt sich aus', sagt Gabi. Du legst schneller auf.",
                again: "'Nummer zwei', sagt Gabi. Du hörst, wie sie einen Strich macht.",
                back: "Gabi ist wieder dran. '{name}?', fragt sie. 'Am Empfang wissen es schon alle.'"
            }
        }
    },

    nobody: {
        coffee: ["Es ist kurz still in der Küche. Dann geht es hinter dir ohne dich weiter.", "Du sagst es zu niemand Bestimmtem und bist aus der Küche.", "Der Kaffeeautomat piept. Das kann alles heißen."],
        server: ["Du sagst es ins Rauschen der Lüfter und ziehst die Tür hinter dir zu.", "Ein Rack blinkt dir hinterher.", "Das Problem leuchtet weiter. Du nicht."],
        calls: ["Am anderen Ende ist es kurz still. Du legst auf, solange es so bleibt.", "'Wie bitte?', fragt der Hörer. Da liegt er schon.", "Du sagst es schnell und deutlich und legst auf."],
        sidequest: ["Die Sache bleibt liegen, wo sie ist. Du bist weg.", "Bevor jemand 'Moment mal' sagen kann, bist du um die Ecke.", "Niemand widerspricht. Du gehst, bevor sich das ändert."]
    },
    // Nobody stood in front of him, but somebody was within earshot: this line
    // comes ahead of what they say to it (`who`, never `call`).
    earshot: [
        "{who} kam gerade vorbei und hat jedes Wort gehört.",
        "In der Tür steht {who}. Seit wann, ist nicht klar.",
        "Du bist nicht allein. {who} hat zugehört."
    ],
    back: [
        "Das hattest du schon einmal vor dir. Damals hieß es: {name}.",
        "Von allein hat sich nichts erledigt. Du hattest ja zu tun: {name}.",
        "Es hat auf dich gewartet. Deine Ausrede von neulich: {name}.",
        "Da ist es wieder, genau da, wo du es gelassen hast. Stichwort: {name}."
    ],
    tells: {
        likes: ["{who} hätte mir am liebsten geholfen.", "{who} hat mich gehen lassen, fast gerührt."],
        buys: ["{who} hat es geglaubt.", "{who} hat genickt und nicht weiter gefragt."],
        doubts: ["{who} hat kein Wort davon geglaubt.", "{who} hat mir sehr lange nachgesehen."],
        again: ["{who} kannte die Nummer schon.", "Bei {who} zieht das nicht mehr."]
    }
};
