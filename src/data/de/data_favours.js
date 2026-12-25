/**
 * Favours and open accounts (8.1): the prose of both, by the colleague's id.
 * The rules and their numbers are engine/favours.js, the scenes are put on the
 * screen by engine/engine_favours.js.
 *
 *   can, catch, bad   what the favour does, its catch, and what they do to him
 *                     when they have had enough - on the hint and in the file.
 *                     The numbers are held against the rules by the week suite.
 *   vex               why the rival takes it badly
 *   use               a redeemed favour: `text` alone, `duo` with the friend
 *                     who came along, then `hook` (the catch) or `free` (the
 *                     two of them are accomplices); `r` once he has chosen
 *   bill              an account settled in the morning; `r0` when there is
 *                     nothing left to take
 *   peace             the line when this colleague settles somebody else's
 *
 * EACH OF THE THREE IS TOLD TWO WAYS, turn and turn about (engine_favours
 * tellOf). A version is a story of its own, with a scene of its own in the
 * house (stage/src/staging/acts-favours.js): what changes here changes there.
 *
 * NO BRACES. The narrator reads all of it, and a hole cannot be recorded: until
 * when, how many and which things stand on the card beside the text. The one
 * exception is Egon's {item}, which goes to the log and is not read.
 */
export const favours = {
    // What he has written on the cork board himself (TeamView.svelte).
    board: {
        me: "ich",
        notes: [
            "WER war am\nJoghurt?",
            "reden die\nüber mich??",
            "Rüdiger: Kater\noder Deckname?",
            "Kevin wars.\n(vorläufig)",
            "Drucker\nhört mit!",
            "Wer isst das\nganze Obst?",
            "Mi 14 Uhr:\nAlibi besorgen",
            "Kaffee seit Mo\nentkoffeiniert?!",
            "Schlüssel 47:\nwofür??",
            "NICHT den\nroten Knopf"
        ]
    },
    kevin: {
        can: "Nimmt dir 2 Tickets ab. Frag nicht, was er damit macht.",
        catch: "Eins davon kommt nach 2 Stunden zurück. Mit Rückfragen.",
        bad: "Probiert über Nacht etwas aus. Du startest mit 2 bis 3 Tickets mehr.",
        vex: "Frau Elster muss die Überstunden buchen.",
        use: [
            {
                title: "Kevin übernimmt",
                text: "Kevin zieht sich deine Tickets auf den Schirm und knackt mit den Fingern. 'Easy, Bro.' Zehn Minuten später stehen sie auf 'gelöst'. Unter 'Lösung' steht jedes Mal 'lol'.",
                hook: "Eins hat er nur auf Wiedervorlage gelegt.",
                free: "Diesmal bleibt keins liegen. Er hat deine Doku gelesen, beide Seiten.",
                duo: { chantal: "Kevin tippt, Chantal liest ihm die Tickets vor, mit Betonung. 'Drucker weint wieder, trauriges Gesicht.' Nach einer Viertelstunde sind sie durch. Das Video davon hat schon vierzig Likes." }
            },
            {
                title: "Müller, Version 2",
                text: "'Ich hab dich nachgebaut.' Auf Kevins Schirm blinkt ein Chatfenster mit deinem Foto. Egal, was jemand schreibt, der Bot antwortet: 'Haben Sie es schon mal aus- und wieder eingeschaltet?' Die Tickets gehen eins nach dem anderen zu. Zwei Leute schreiben zurück, so freundlich wärst du noch nie gewesen.",
                hook: "Einer hat es ausgeschaltet. Jetzt möchte er wissen, wie man es wieder einschaltet.",
                free: "Auf Rückfragen schickt der Bot ein Achselzucken. Es ist dein eigenes, Kevin hat es heimlich gefilmt.",
                duo: { chantal: "Chantal geht live. 'Heute reparieren wir was, ihr Lieben!' Kevin hält zwei Kabel in die Kamera, ein rotes und ein graues, und die Zuschauer stimmen ab, welches er zieht. Es wird das rote, mit einer Stimme Vorsprung. Irgendwo im Haus hört ein Drucker auf zu piepen." }
            }
        ],
        bill: [
            {
                title: "Kevin hat was ausprobiert",
                text: "Kevin wollte beweisen, dass er ohne dich klarkommt. Nachts um zwei hat er ein Update auf das Ticketsystem gespielt. Jetzt kann jeder im Haus mit einem einzigen Klick ein Ticket aufmachen. Der Knopf ist groß und rot.",
                opt: "'Zeig mal her.'",
                r: "Du baust den Knopf wieder aus. Bis dahin haben ihn mehrere Leute gedrückt, einer davon nur, weil er so schön rot war."
            },
            {
                title: "Die Geräte melden sich selbst",
                text: "Seit heute Nacht schreiben die Geräte im Haus ihre Tickets allein. Kevin nennt das 'smart'. Die Kaffeemaschine meldet: 'NEED BEANS.' Der Kopierer meldet: 'PAPER JAM. AGAIN. WHY ME.' Der Aufzug hat nachts um drei geschrieben: 'ARE YOU AWAKE?'",
                opt: "Den Geräten den Zugang sperren",
                r: "Du nimmst einem nach dem anderen das Konto weg. Der Aufzug hat sich da schon über dich beschwert, auf allen Etagen. Was bis dahin angekommen ist, musst du trotzdem bearbeiten."
            }
        ],
        peace: [
            "'Hab einfach gesagt, dass ich das war.' Kevin zuckt mit den Schultern. 'Glaubt mir jeder, Bro.'",
            "Kevin stellt zwei Energydrinks auf den Tisch und setzt sich daneben. Eine Viertelstunde sagt keiner was. Dann ist es gut."
        ]
    },
    chantal: {
        can: "Eine Auszeit mit Zubehör. Aggro −20.",
        catch: "Der Chef sieht dich dabei. Radar +8.",
        bad: "Lässt alle offen sagen, was sie von dir halten. Aggro steigt 2 bis 4 Stunden lang schneller.",
        vex: "Gabi musste in der Zeit alle wegschicken.",
        use: [
            {
                title: "Safe Space",
                text: "Chantal dimmt das Licht, legt dir eine Einhorn-Kuscheldecke um die Schultern und schlägt die Klangschale an. 'Einatmen. Und jetzt den Drucker loslassen.' Es ist dir furchtbar peinlich. Es hilft.",
                hook: "Der Chef kommt vorbei und sieht dich unter der Decke. Er sagt nichts. Er macht ein Foto.",
                free: "Solange du atmest, steht sie in der Tür und lässt keinen durch.",
                duo: { kevin: "Chantal bringt die Klangschale mit, Kevin die Lautsprecher. Eure Achtsamkeitsübung hat jetzt einen Bass. Der Boden vibriert, Egon klopft von unten mit dem Besenstiel, und du liegst zum ersten Mal seit Wochen mit geschlossenen Augen da." }
            },
            {
                title: "Sigrid hört zu",
                text: "Chantal stellt dir einen Kaktus auf den Tisch. 'Das ist Sigrid. Erzähl ihr einfach alles.' Du kommst dir albern vor und fängst mit dem Drucker an. Zwanzig Minuten später bist du bei deiner Schulzeit. Sigrid hat dich kein einziges Mal unterbrochen.",
                hook: "Der Chef kommt herein, als du ihr gerade von ihm erzählst. Er wartet höflich, bis du fertig bist.",
                free: "Chantal hat ein Schild an die Tür gehängt: 'Müller öffnet sich.' Sogar der Chef dreht davor um.",
                duo: { kevin: "Kevin setzt dir eine Brille auf, Chantal hält dir einen Föhn ins Gesicht. 'Du bist am Meer.' Die Wellen ruckeln ein bisschen, und im Sand steht ein Drucker, den hat Kevin vergessen herauszunehmen. Du vergräbst ihn." }
            }
        ],
        bill: [
            {
                title: "Offene Feedback-Runde",
                text: "Chantal hat einen Stuhlkreis aufgebaut. In der Mitte steht ein einzelner Stuhl, daran klebt dein Name. 'Das ist ein Safe Space, Müller. Heute dürfen dir alle ganz ehrlich sagen, was du bei ihnen auslöst.' Es gibt ein Formular und eine Warteliste.",
                opt: "Dich auf den Stuhl setzen",
                r: "'Du atmest so passiv-aggressiv', sagt jemand, den du noch nie gesehen hast. Alle nicken, Chantal schreibt mit. Wer nicht drankam, darf es dir nachher am Schreibtisch sagen."
            },
            {
                title: "Die Müller-Wand",
                text: "Chantal hat eine Pinnwand neben deinen Tisch geschoben. Oben steht: 'Was ich Müller schon immer sagen wollte.' Stifte liegen bereit, Reißzwecken auch. Drei Karten hängen schon. 'Lächelt falsch.' 'Grüßt nur zurück.' 'Welcher ist Müller?'",
                opt: "Die Karten lesen",
                r: "Auf den Rückseiten geht es weiter. 'Lass es arbeiten', sagt Chantal und stellt dir ein Glas Wasser hin. Alle paar Minuten kommt jemand vorbei, nimmt sich einen Stift und sieht dich nachdenklich an."
            }
        ],
        peace: [
            "Chantal postet ein Bild von euch beiden, mit Weichzeichner und dem Text 'Vergeben ist das neue Detox'. Nach dem dreißigsten Like gibt es kein Zurück mehr.",
            "'Das lassen wir jetzt los.' Chantal schreibt den Streit auf einen Zettel und zündet ihn an. Kurz darauf steht das ganze Haus im Hof und hat ein anderes Thema."
        ]
    },
    egon: {
        can: "Hat dabei, was dir für eine Antwort fehlt. Auch im Notfall.",
        catch: "Dazu erzählt er von der Heizung. Aggro +8.",
        bad: "Macht Inventur. Bis 12 Uhr oder länger zählt kein Gegenstand.",
        vex: "Chantal sucht seitdem ihre Klangschale.",
        use: [
            {
                title: "Egon hat das dabei",
                text: "Egon greift in den Blaumann: {item}. 'Hat man dabei.'",
                hook: "Dazu erzählt er dir von der Heizung. Er fängt 1980 an.",
                free: "Von der Heizung sagt er diesmal nichts.",
                duo: { elster: "Egon greift in den Blaumann: {item}. Frau Elster steht daneben und trägt es als Leihgabe ein, Rückgabe unbefristet." }
            },
            {
                title: "Egon räumt die Taschen aus",
                text: "Egon räumt seine Taschen aus: ein Zollstock, eine halbe Stulle und ganz unten: {item}. 'Das brauchst du nötiger als ich.'",
                hook: "Die Stulle behält er. Die Geschichte von der Vorlaufpumpe kriegst du, mit Geräuschen.",
                free: "Den Rest packt er wieder ein und geht. Kein Wort über die Heizung.",
                duo: { elster: "Egon hat es dabei: {item}. Frau Elster hat die Quittung dazu dabei. Sie ist von gestern." }
            }
        ],
        bill: [
            {
                title: "Egon macht Inventur",
                text: "Vor deinem Schreibtisch kniet Egon mit einem Klemmbrett und einer Rolle roter Aufkleber. 'Hömma, hier fliegt Zeug rum, das ist nirgends eingetragen. Das wird jetzt gezählt.' Er klebt einen Punkt auf deinen Rucksack. Dann einen auf deine Tasse.",
                opt: "Ihn zählen lassen",
                r: "Egon zählt deine Kabelbinder einzeln und verzählt sich bei 43. 'Noch mal von vorne.' Bis er durch ist, fasst du nichts an, was einen roten Punkt hat."
            },
            {
                title: "Egon hat jetzt ein Lesegerät",
                text: "Egon hat ein Lesegerät bekommen, und das muss ausprobiert werden. Er hält es an deinen Rucksack. 'UNKNOWN ITEM.' Roter Aufkleber. Er hält es an deine Tasse. 'UNKNOWN ITEM.' Roter Aufkleber. Dann hält er es an dich. 'FURNITURE, USED.'",
                opt: "'Das Gerät spinnt.'",
                r: "'Hömma, was der Kasten sagt, das steht.' Jetzt muss er alles von Hand nachtragen, mit Durchschlag. So lange bleibt liegen, was einen Aufkleber hat. Auf dich passt keiner, sagt er, du hältst nicht still."
            }
        ],
        peace: [
            "Egon verleiht dafür den Schlüssel zur geheizten Toilette im Keller. 'Damit ist das durch, hömma.'",
            "'Kommt mal mit.' Egon lässt euch zu dritt einen Schrank in den Keller tragen. Unten weiß keiner mehr, worum es ging. Dann muss der Schrank wieder rauf."
        ]
    },
    wichtig: {
        can: "Fährt für 1 Stunde zum Golf. So lange steigt das Radar nicht.",
        catch: "Auf dem Platz hat er Ideen. Danach liegt 1 Ticket mehr da.",
        bad: "Stellt seinen Stuhl neben deinen. Das Radar steigt 2 bis 4 Stunden lang schneller.",
        vex: "Kevin durfte die Schläger zum Auto tragen.",
        use: [
            {
                title: "Strategischer Austausch",
                text: "'Müller, ich muss zu einem strategischen Austausch.' Den Handschuh hat er schon an. Zwei Minuten später rollt der rote Wagen vom Hof, die Schläger sitzen angeschnallt auf dem Beifahrersitz. Eine Stunde lang ist er nicht zu erreichen.",
                hook: "Am siebten Loch kommen ihm die Ideen. Die erste davon landet bei dir.",
                free: "'Und Müller? Kein Wort zum Vorstand.' Er meint das als Beförderung.",
                duo: { markus: "Markus steigt hinten ein. 'Kundentermin', sagt er und hält einen Golfball hoch. Der rote Wagen rollt vom Hof, und eine Stunde lang siehst du keinen von beiden. Auf dem Flur hört man auf einmal die Lüftung." }
            },
            {
                title: "Ein dringender Anruf",
                text: "Dr. Wichtig läuft mit dem Telefon am Ohr durch dein Büro. 'Natürlich, Herr Vorstand! Sofort, Herr Vorstand!' Da klingelt es ihm ins Ohr. Er sieht das Telefon kurz an, sagt 'Zweitgerät' und geht weiter. Unter dem Mantel trägt er karierte Hosen. Kurz darauf rollt der rote Wagen vom Hof.",
                hook: "Zurück kommt er mit einer Idee. Er hat sie auf die Spielkarte geschrieben, direkt unter sein Ergebnis. Beides ist zu hoch.",
                free: "An der Tür dreht er sich noch mal um. 'Sie halten die Stellung, Müller. Ich arbeite am Handicap.'",
                duo: { markus: "'Wir prüfen eine Kooperation mit einer Grünanlage', sagt Markus. Dr. Wichtig nickt so ernst, dass man es fast glaubt. Einen Golfschuh hat er schon an, den zweiten zieht er im Auto über. Eine Stunde lang fragt dich keiner, wo du bist." }
            }
        ],
        bill: [
            {
                title: "Der Stuhl neben deinem",
                text: "Neben deinem Schreibtisch steht ein zweiter Stuhl, Leder, mit Armlehnen. Dr. Wichtig sitzt schon drin und hat Kaffee dabei. 'Lassen Sie sich nicht stören, Müller. Ich schaue nur, wie Sie das machen.' Er schaut nicht. Er kommentiert.",
                opt: "Weiterarbeiten, als wäre nichts",
                r: "'Ach, das geht auch mit der Maus?' Du tippst langsamer, als du könntest, und er notiert es. Den Stuhl lässt er stehen, bis er genug gesehen hat. Das kann dauern."
            },
            {
                title: "Der neue Praktikant",
                text: "Dr. Wichtig hat seinen Ledersessel neben deinen Schreibtisch gerollt. An seinem Sakko klemmt ein Schild: 'Praktikant'. 'Vergessen Sie, wer ich bin, Müller. Ich will das hier von Grund auf verstehen.' Er zeigt auf die Wand. 'Was ist das?'",
                opt: "'Eine Steckdose, Herr Doktor.'",
                r: "'Faszinierend.' Er schreibt es auf und malt etwas daneben. Als Nächstes ist das Kabel dran, danach der Stuhl, auf dem du sitzt. Er hat einen frischen Block dabei."
            }
        ],
        peace: [
            "'Das regele ich.' Dr. Wichtig verschickt eine Rundmail mit dem Betreff 'Wir sind eine Familie'. Darunter steht, wer ab sofort damit aufhört.",
            "Dr. Wichtig macht aus dem Streit ein Projekt, mit eigenem Namen und einem Lenkungskreis. Gestritten werden darf erst wieder nach dem ersten Termin. Den findet er nicht."
        ]
    },
    elster: {
        can: "Storniert eine Antwort. Aggro und Radar davon verschwinden.",
        catch: "Dafür streicht sie dir 1 Ausrede.",
        bad: "Prüft deine Ausreden. Danach hast du 1 bis 3 weniger.",
        vex: "Markus wartet seit Ostern auf dieselbe Unterschrift.",
        use: [
            {
                title: "Storno",
                text: "Frau Elster nimmt den Vorgang mit spitzen Fingern entgegen. 'Den gibt es nicht, Herr Müller.' Sie stempelt.",
                hook: "'Dafür streiche ich Ihnen eine Ausrede. Irgendwo muss es ja fehlen.'",
                free: "Eine Ausrede will sie dafür nicht. 'Rüdiger mag Sie.'",
                duo: { egon: "Frau Elster stempelt, Egon nimmt das Original gleich mit in den Keller. 'Der Ofen zieht heute gut.'" }
            },
            {
                title: "Unleserlich",
                text: "Frau Elster nimmt die Brille ab. 'Ohne Brille kann ich das leider nicht lesen, Herr Müller. Und was ich nicht lesen kann, kann ich nicht buchen.' Der Vorgang verschwindet im Schlitz für unleserliche Post. Darunter summt der Aktenvernichter.",
                hook: "'Da ist mir eine Ihrer Ausreden mit hineingeraten. So etwas passiert.'",
                free: "Auf dem Durchschlag schläft Rüdiger. 'Dann gibt es wohl keinen', sagt sie leise.",
                duo: { egon: "'Dafür bräuchte ich das Original', sagt Frau Elster. Egon kaut. 'Welches Original?'" }
            }
        ],
        bill: [
            {
                title: "Belegprüfung",
                text: "Auf deinem Schreibtisch liegt ein Ordner mit deinem Namen. Frau Elster hat alle Ausreden des Quartals ausgedruckt, nach Datum geheftet und angestrichen. 'Ihre Großmutter ist in diesem Jahr dreimal verstorben, Herr Müller. Ich habe nur zwei Kränze gebucht.'",
                opt: "'Wir sind eine große Familie.'",
                r: "'Interessant.' Sie nimmt den Textmarker wieder auf. Was sie jetzt anstreicht, glaubt dir in diesem Haus keiner mehr.",
                r0: "Zu streichen gibt es bei dir nichts mehr. Also legt sie den Ordner dem Chef auf den Tisch, mit einem Lesezeichen bei der Großmutter."
            },
            {
                title: "Frau Elster hat nachgesehen",
                text: "Frau Elster legt dir ein Foto auf den Schreibtisch. Darauf ist ein leerer Garten. 'Ich war am Wochenende bei Ihrem Hund, Herr Müller. Dem, der die Reisekosten gefressen hat. Ihre Nachbarin sagt, Sie haben einen Goldfisch.'",
                opt: "'Es ist ein großer Goldfisch.'",
                r: "Sie lässt sich die Größe zeigen, mit den Händen, und misst nach. Danach möchte sie auch die übrigen Ausreden sehen, einzeln und im Original.",
                r0: "Andere Ausreden zum Prüfen hast du keine mehr. Also bekommt der Chef das Foto. Auf der Rückseite steht: 'Goldfisch, angeblich groß.'"
            }
        ],
        peace: [
            "Frau Elster rechnet der Gegenseite eine Nachzahlung für die Kaffeekasse aus, rückwirkend über sieben Jahre. Von dir ist danach keine Rede mehr.",
            "'Für einen Groll brauche ich das Formular in dreifacher Ausfertigung.' Frau Elster schiebt es über den Tisch. Beim Feld 'Zeugen' wird der Stift langsamer. Bei 'Anlagen' liegt er wieder da."
        ]
    },
    markus: {
        can: "Öffnet den Schrank mit den Kundengeschenken. Du nimmst dir 1 von 2 Gegenständen.",
        catch: "Vorher zeigt er dir die Präsentation. Aggro +8.",
        bad: "Leiht sich 1 bis 3 Gegenstände aus deinem Rucksack. Für immer.",
        vex: "Egon hat den Schrank gebaut. Gefragt hat ihn keiner.",
        use: [
            {
                title: "Der Schrank mit den Kundengeschenken",
                text: "Markus schließt den Schrank auf und stellt sich daneben wie ein Zauberer. 'Normalerweise nur für A-Kunden, Müller. Such dir eins aus.' Auf allem klebt noch der Rest von einem anderen Firmenlogo.",
                r: "'Gute Wahl. Das nehmen alle, die am Ende nicht unterschreiben.'",
                hook: "Die Präsentation dazu hatte einundvierzig Folien. Auf jeder war er.",
                free: "Die Präsentation erlässt er dir. Das ist im Vertrieb noch nie vorgekommen.",
                duo: {
                    gabi: "Gabi hält im Flur Wache, während Markus aufschließt. 'Wenn jemand fragt, seid ihr ein Meeting.' Er zeigt auf zwei Sachen. 'Eins davon. Das andere ist schon jemandem versprochen.'",
                    wichtig: "Markus schließt den Schrank auf. Dr. Wichtig steht daneben und tut, als sähe er ihn zum ersten Mal. 'Wir haben Geschenke?' Markus nickt dir zu. Beeil dich."
                }
            },
            {
                title: "Tor eins oder Tor zwei",
                text: "Der Schrank mit den Kundengeschenken hat zwei Türen, und Markus macht eine Show daraus. 'Tor eins oder Tor zwei, Müller?' Die Musik summt er selbst. Dann reißt er beide auf, und mit dem Handy strahlt er an, was dahintersteht.",
                r: "'Eine fantastische Wahl!' Er schüttelt dir die Hand, dreht dich zur Überwachungskamera und lächelt für euch beide.",
                hook: "Davor kam die Werbepause, siebenundzwanzig Folien lang. Beworben wurde Markus.",
                free: "Die Werbepause schenkt er sich. 'Du kaufst ja eh nichts, Müller. Das mag ich an dir.'",
                duo: {
                    gabi: "Gabi hat den Schlüssel zum Schrank. Woher, sagt sie nicht, und Markus wird rot. 'Nimm dir ruhig was. Er merkt doch nie, wenn was fehlt.' 'Ich stehe daneben, Gabi', sagt Markus. 'Eben.'",
                    wichtig: "Dr. Wichtig hat den Schrank persönlich freigegeben und hält dir die Tür auf. Markus macht das Foto dazu, für den Jahresbericht. 'Und jetzt noch mal, Müller', sagt der Chef. 'Als würden Sie sich freuen.' Beim vierten Mal sitzt es. Dann darfst du dir etwas nehmen."
                }
            }
        ],
        bill: [
            {
                title: "Markus leiht sich was",
                text: "Dein Rucksack steht offen auf dem Tisch. Daneben steht Markus, schon im Mantel. 'Müller, großer Termin. Ich brauch was Haptisches für den Kunden. Kriegst du wieder.' Vom letzten Mal hat er noch deinen Kugelschreiber.",
                opt: "'Aber wirklich nur leihen.'",
                r: "'Ehrensache.' Kurz darauf hörst du ihn im Treppenhaus telefonieren. Er verkauft es gerade.",
                r0: "In deinem Rucksack ist nichts, was einen Kunden beeindruckt. Das sagt er dir auch, zwanzig Minuten lang, mit Beispielen aus der Branche."
            },
            {
                title: "Nur heute, nur hier",
                text: "Im Flur steht ein Klapptisch mit weißer Decke. Dahinter steht Markus, darauf steht dein Rucksack. 'Original IT, kaum gebraucht, alles muss raus!' Es hat sich schon eine Schlange gebildet. Eine Dame aus der Buchhaltung prüft gerade die Reißverschlüsse.",
                opt: "'Das sind meine Sachen.'",
                r: "'Geliehen, Müller, nur geliehen. Von dir an mich, und von mir für immer.' Er drückt dir einen Gutschein in die Hand, zehn Prozent auf deinen nächsten Einkauf bei ihm.",
                r0: "Im Rucksack ist nichts, was jemand haben will. Das sagt Markus der ganzen Schlange, und dann erklärt er ihr, an wem es liegt. Er holt dafür ein Flipchart."
            }
        ],
        peace: [
            "'Ich hab da ein Abo verkauft', sagt Markus. 'Worauf, weiß ich selbst noch nicht. Aber die Laune ist top.'",
            "Markus handelt einen Vergleich aus: zwanzig Prozent weniger Ärger, wenn sofort unterschrieben wird. Das Angebot gilt nur heute. Es wird unterschrieben."
        ]
    },
    gabi: {
        can: "Erzählt überall, wie nett du bist. Alle anderen mögen dich mehr (+6), und alte Rechnungen sind vergessen.",
        catch: "Bei einem verwechselt sie etwas. Der ist sauer (−8).",
        bad: "Hat etwas über dich gehört. Alle anderen mögen dich weniger (−3 bis −6).",
        vex: "Über Dr. Wichtig hat sie bei der Gelegenheit auch geredet.",
        use: [
            {
                title: "Gabi telefoniert",
                text: "Gabi lehnt sich zurück und wählt die erste Nummer. 'Sag mal, hast du gehört, was der Müller für die Praktikantin gemacht hat?' Nach einer halben Stunde weiß es das ganze Haus. Du hast nichts für die Praktikantin gemacht.",
                hook: "Einmal ist sie in der Zeile verrutscht. Da kam eine ganz andere Geschichte an.",
                free: "Diesmal stimmt sogar die Hälfte.",
                duo: { markus: "Gabi erzählt es am Empfang, Markus auf dem Raucherbalkon. Bei ihm sind es schon drei gerettete Praktikantinnen. Eine Stunde später bist du der netteste Mensch, den hier noch keiner getroffen hat." }
            },
            {
                title: "Gabi macht eine Durchsage",
                text: "'Liebe Kolleginnen und Kollegen, unser Müller hat heute Geburtstag!' Das ganze Haus kommt vorbei. Jemand singt, jemand hat Kuchen dabei, und auf der Karte haben Leute unterschrieben, die du nie gegrüßt hast. Du hast heute nicht Geburtstag. Der Kuchen ist gut.",
                hook: "Bei einer Person kam die Durchsage verkehrt herum an. Die glaubt jetzt, du hättest ihren vergessen.",
                free: "Bei den Kerzen hat sie sich zu deinen Gunsten verzählt.",
                duo: { markus: "Gabi sammelt für dich, und Markus sammelt auch. Worum es geht, haben sie nicht abgesprochen. Bei ihr ist es der Blinddarm, bei ihm das Firmenjubiläum. Am Ende hast du einen Teddybären, vierzig Euro und ein Haus voller Leute, die dir die Tür aufhalten." }
            }
        ],
        bill: [
            {
                title: "Gabi hat was gehört",
                text: "Im Flur wird es still, sobald du kommst. In der Küche auch. Gabi poliert die Tresenglocke und sieht dich nicht an. 'Ich sag ja nichts. Ich sag nur, was man so hört.' Es geht um dich, den Kopierraum und eine Topfpflanze.",
                opt: "'Es war nicht so, wie es klingt.'",
                r: "'Das sagen sie alle.' Sie hat den Hörer schon am Ohr. Als du am Aufzug ankommst, ist aus der Topfpflanze eine Palme geworden."
            },
            {
                title: "Unter vier Augen",
                text: "Gabi erzählt es nur einer einzigen Kollegin. Das Mikrofon für die Durchsagen ist noch an. So erfährt das ganze Haus, dass du im Serverraum wohnst, beim Chef geweint hast und heimlich Akkordeon spielst. Nur das mit dem Akkordeon stimmt nicht.",
                opt: "Das Mikrofon ausschalten",
                r: "Es knackt, dann ist es still. Für alle anderen klingt das wie ein Geständnis. Im zweiten Stock sucht schon jemand das Akkordeon."
            }
        ],
        peace: [
            "'Ich hab gesagt, es war der Praktikant.' Gabi legt auf. 'Wir haben doch einen Praktikanten?'",
            "Gabi kocht Kaffee, macht die Tür zu und erzählt vierzig Minuten von ihrer Schwester. Als die Tür wieder aufgeht, will sich niemand mehr mit irgendwem streiten."
        ]
    }
};
