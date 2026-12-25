/**
 * Favours and open accounts (8.1): the prose of both, by the colleague's id.
 * The rules and their numbers are engine/favours.js, the scenes are put on the
 * screen by engine/engine_favours.js.
 *
 *   can, catch, bad   what the favour does, its catch, and what they do to him
 *                     when they have had enough - on the hint and in the file.
 *                     The numbers are held against the rules by the week suite.
 *   vex               why the rival takes it badly
 *   use               the scene of a redeemed favour: `text` alone, `duo` with
 *                     the friend who came along, then `hook` (the catch) or
 *                     `free` (the two of them are accomplices)
 *   bill              the scene of an account settled in the morning
 *   peace             the line when this colleague settles somebody else's
 *
 * In braces what the engine fills in: {name} a colleague, {item}, {items}, and
 * {back}, {at}, {until} a time that may just as well read "Feierabend".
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
        use: {
            title: "Kevin übernimmt",
            text: "Kevin zieht sich deine Tickets auf den Schirm und knackt mit den Fingern. 'Easy, Bro.' Zehn Minuten später stehen sie auf 'gelöst'. Unter 'Lösung' steht jedes Mal 'lol'.",
            hook: "Eins hat er nur auf Wiedervorlage gelegt: {back}.",
            free: "Diesmal bleibt keins liegen. Er hat deine Doku gelesen, beide Seiten.",
            duo: { chantal: "Kevin tippt, Chantal liest ihm die Tickets vor, mit Betonung. 'Drucker weint wieder, trauriges Gesicht.' Nach einer Viertelstunde sind sie durch. Das Video davon hat schon vierzig Likes." }
        },
        bill: {
            title: "Kevin hat was ausprobiert",
            text: "Kevin wollte beweisen, dass er ohne dich klarkommt. Nachts um zwei hat er ein Update auf das Ticketsystem gespielt. Jetzt kann jeder im Haus mit einem einzigen Klick ein Ticket aufmachen. Der Knopf ist groß und rot.",
            opt: "'Zeig mal her.'",
            r: "Du baust den Knopf wieder aus. Bis dahin haben ihn {n} Leute gedrückt, einer davon nur, weil er so schön rot war."
        },
        peace: "'Hab {name} erzählt, dass ich das war.' Kevin zuckt mit den Schultern. 'Glaubt mir jeder, Bro.'"
    },
    chantal: {
        can: "Klangschale, Einhorn-Kuscheldecke, Aggro −20.",
        catch: "Der Chef sieht dich unter der Decke. Radar +8.",
        bad: "Lädt zur offenen Feedback-Runde. Aggro steigt 2 bis 4 Stunden lang schneller.",
        vex: "Gabi musste in der Zeit alle wegschicken.",
        use: {
            title: "Safe Space",
            text: "Chantal dimmt das Licht, legt dir eine Einhorn-Kuscheldecke um die Schultern und schlägt die Klangschale an. 'Einatmen. Und jetzt den Drucker loslassen.' Es ist dir furchtbar peinlich. Es hilft.",
            hook: "Der Chef kommt vorbei und sieht dich unter der Decke. Er sagt nichts. Er macht ein Foto.",
            free: "Solange du atmest, steht sie in der Tür und lässt keinen durch.",
            duo: { kevin: "Chantal bringt die Klangschale mit, Kevin die Lautsprecher. Eure Achtsamkeitsübung hat jetzt einen Bass. Der Boden vibriert, Egon klopft von unten mit dem Besenstiel, und du liegst zum ersten Mal seit Wochen mit geschlossenen Augen da." }
        },
        bill: {
            title: "Offene Feedback-Runde",
            text: "Chantal hat einen Stuhlkreis aufgebaut. In der Mitte steht ein einzelner Stuhl, daran klebt dein Name. 'Das ist ein Safe Space, Müller. Heute dürfen dir alle ganz ehrlich sagen, was du bei ihnen auslöst.' Es gibt ein Formular und eine Warteliste.",
            opt: "Dich auf den Stuhl setzen",
            r: "'Du atmest so passiv-aggressiv', sagt jemand, den du noch nie gesehen hast. Alle nicken, Chantal schreibt mit. Wer nicht drankam, darf es dir bis {until} am Schreibtisch sagen."
        },
        peace: "Chantal postet ein Bild von {name}, mit Weichzeichner und dem Text 'Vergeben ist das neue Detox'. Nach dem dreißigsten Like gibt es kein Zurück mehr."
    },
    egon: {
        can: "Hat dabei, was dir für eine Antwort fehlt. Auch im Notfall.",
        catch: "Dazu erzählt er von der Heizung. Aggro +8.",
        bad: "Macht Inventur. Bis 12 Uhr oder länger zählt kein Gegenstand.",
        vex: "Chantal sucht seitdem ihre Klangschale.",
        use: {
            title: "Egon hat das dabei",
            text: "Egon greift in den Blaumann: {item}. 'Hat man dabei.'",
            hook: "Dazu erzählt er dir von der Heizung. Er fängt 1980 an.",
            free: "Von der Heizung sagt er diesmal nichts.",
            duo: { elster: "Egon greift in den Blaumann: {item}. Frau Elster steht daneben und trägt es als Leihgabe ein, Rückgabe unbefristet." }
        },
        bill: {
            title: "Egon macht Inventur",
            text: "Vor deinem Schreibtisch kniet Egon mit einem Klemmbrett und einer Rolle roter Aufkleber. 'Hömma, hier fliegt Zeug rum, das ist nirgends eingetragen. Das wird jetzt gezählt.' Er klebt einen Punkt auf deinen Rucksack. Dann einen auf deine Tasse.",
            opt: "Ihn zählen lassen",
            r: "Egon zählt deine Kabelbinder einzeln und verzählt sich bei 43. 'Noch mal von vorne.' Bis {until} fasst du nichts an, was einen roten Punkt hat."
        },
        peace: "Egon hat {name} den Schlüssel zur geheizten Toilette im Keller geliehen. 'Damit ist das durch, hömma.'"
    },
    wichtig: {
        can: "Fährt für 1 Stunde zum Golf. So lange steigt das Radar nicht.",
        catch: "Auf dem Platz hat er Ideen. Danach liegt 1 Ticket mehr da.",
        bad: "Stellt seinen Stuhl neben deinen. Das Radar steigt 2 bis 4 Stunden lang schneller.",
        vex: "Kevin durfte die Schläger zum Auto tragen.",
        use: {
            title: "Strategischer Austausch",
            text: "'Müller, ich muss zu einem strategischen Austausch.' Den Handschuh hat er schon an. Zwei Minuten später rollt der rote Wagen vom Hof, die Schläger sitzen angeschnallt auf dem Beifahrersitz. Bis {at} ist er nicht zu erreichen.",
            hook: "Am siebten Loch kommen ihm die Ideen. Wiedervorlage bei dir: {back}.",
            free: "'Und Müller? Kein Wort zum Vorstand.' Er meint das als Beförderung.",
            duo: { markus: "Markus steigt hinten ein. 'Kundentermin', sagt er und hält einen Golfball hoch. Der rote Wagen rollt vom Hof, und bis {at} siehst du keinen von beiden. Auf dem Flur hört man auf einmal die Lüftung." }
        },
        bill: {
            title: "Der Stuhl neben deinem",
            text: "Neben deinem Schreibtisch steht ein zweiter Stuhl, Leder, mit Armlehnen. Dr. Wichtig sitzt schon drin und hat Kaffee dabei. 'Lassen Sie sich nicht stören, Müller. Ich schaue nur, wie Sie das machen.' Er schaut nicht. Er kommentiert.",
            opt: "Weiterarbeiten, als wäre nichts",
            r: "'Ach, das geht auch mit der Maus?' Du tippst langsamer, als du könntest, und er notiert es. Den Stuhl lässt er stehen, bis er genug gesehen hat. Das wird {until}."
        },
        peace: "'{name}? Das regele ich.' Dr. Wichtig verschickt eine Rundmail mit dem Betreff 'Wir sind eine Familie'. Darunter steht, wer ab sofort damit aufhört."
    },
    elster: {
        can: "Storniert eine Antwort. Aggro und Radar davon verschwinden.",
        catch: "Dafür streicht sie dir 1 Ausrede.",
        bad: "Prüft deine Ausreden. Danach hast du 1 bis 3 weniger.",
        vex: "Markus wartet seit Ostern auf dieselbe Unterschrift.",
        use: {
            title: "Storno",
            text: "Frau Elster nimmt den Vorgang mit spitzen Fingern entgegen. 'Den gibt es nicht, Herr Müller.' Sie stempelt.",
            hook: "'Dafür streiche ich Ihnen eine Ausrede. Irgendwo muss es ja fehlen.'",
            free: "Eine Ausrede will sie dafür nicht. 'Rüdiger mag Sie.'",
            duo: { egon: "Frau Elster stempelt, Egon nimmt das Original gleich mit in den Keller. 'Der Ofen zieht heute gut.'" }
        },
        bill: {
            title: "Belegprüfung",
            text: "Auf deinem Schreibtisch liegt ein Ordner mit deinem Namen. Frau Elster hat alle Ausreden des Quartals ausgedruckt, nach Datum geheftet und angestrichen. 'Ihre Großmutter ist in diesem Jahr dreimal verstorben, Herr Müller. Ich habe nur zwei Kränze gebucht.'",
            opt: "'Wir sind eine große Familie.'",
            r: "'Interessant.' Sie nimmt den Textmarker wieder auf. Was sie jetzt anstreicht, glaubt dir in diesem Haus keiner mehr.",
            r0: "Zu streichen gibt es bei dir nichts mehr. Also legt sie den Ordner dem Chef auf den Tisch, mit einem Lesezeichen bei der Großmutter."
        },
        peace: "Frau Elster rechnet {name} eine Nachzahlung für die Kaffeekasse aus, rückwirkend über sieben Jahre. Von dir ist danach keine Rede mehr."
    },
    markus: {
        can: "Öffnet den Schrank mit den Kundengeschenken. Du nimmst dir 1 von 2 Gegenständen.",
        catch: "Vorher zeigt er dir die Präsentation. Aggro +8.",
        bad: "Leiht sich 1 bis 3 Gegenstände aus deinem Rucksack. Für immer.",
        vex: "Egon hat den Schrank gebaut. Gefragt hat ihn keiner.",
        use: {
            title: "Der Schrank mit den Kundengeschenken",
            text: "Markus schließt den Schrank auf und stellt sich daneben wie ein Zauberer. 'Normalerweise nur für A-Kunden, Müller. Such dir eins aus.' Auf allem klebt noch der Rest von einem anderen Firmenlogo.",
            r: "'Gute Wahl. Das nehmen alle, die am Ende nicht unterschreiben.' In deinem Rucksack liegt jetzt: {item}.",
            hook: "Die Präsentation dazu hatte einundvierzig Folien. Auf jeder war er.",
            free: "Die Präsentation erlässt er dir. Das ist im Vertrieb noch nie vorgekommen.",
            duo: {
                gabi: "Gabi hält im Flur Wache, während Markus aufschließt. 'Wenn jemand fragt, seid ihr ein Meeting.' Er zeigt auf zwei Sachen. 'Eins davon. Das andere ist schon jemandem versprochen.'",
                wichtig: "Markus schließt den Schrank auf. Dr. Wichtig steht daneben und tut, als sähe er ihn zum ersten Mal. 'Wir haben Geschenke?' Markus nickt dir zu. Beeil dich."
            }
        },
        bill: {
            title: "Markus leiht sich was",
            text: "Dein Rucksack steht offen auf dem Tisch. Daneben steht Markus, schon im Mantel. 'Müller, großer Termin. Ich brauch was Haptisches für den Kunden. Kriegst du wieder.' Vom letzten Mal hat er noch deinen Kugelschreiber.",
            opt: "'Aber wirklich nur leihen.'",
            r: "'Ehrensache.' Mitgenommen hat er: {items}. Aus dem Treppenhaus hörst du ihn telefonieren. Er verkauft es gerade.",
            r0: "In deinem Rucksack ist nichts, was einen Kunden beeindruckt. Das sagt er dir auch, zwanzig Minuten lang, mit Beispielen aus der Branche."
        },
        peace: "'{name} hat jetzt ein Abo', sagt Markus. 'Worauf, weiß ich selbst noch nicht. Aber die Laune ist top.'"
    },
    gabi: {
        can: "Erzählt überall, wie nett du bist. Alle anderen mögen dich mehr (+6), und alte Rechnungen sind vergessen.",
        catch: "Bei einem verwechselt sie etwas. Der ist sauer (−8).",
        bad: "Hat etwas über dich gehört. Alle anderen mögen dich weniger (−3 bis −6).",
        vex: "Über Dr. Wichtig hat sie bei der Gelegenheit auch geredet.",
        use: {
            title: "Gabi telefoniert",
            text: "Gabi lehnt sich zurück und wählt die erste Nummer. 'Sag mal, hast du gehört, was der Müller für die Praktikantin gemacht hat?' Nach einer halben Stunde weiß es das ganze Haus. Du hast nichts für die Praktikantin gemacht.",
            hook: "Einmal ist sie in der Zeile verrutscht. {name} hat eine ganz andere Geschichte gehört.",
            free: "Diesmal stimmt sogar die Hälfte.",
            duo: { markus: "Gabi erzählt es am Empfang, Markus auf dem Raucherbalkon. Bei ihm sind es schon drei gerettete Praktikantinnen. Eine Stunde später bist du der netteste Mensch, den hier noch keiner getroffen hat." }
        },
        bill: {
            title: "Gabi hat was gehört",
            text: "Im Flur wird es still, sobald du kommst. In der Küche auch. Gabi poliert die Tresenglocke und sieht dich nicht an. 'Ich sag ja nichts. Ich sag nur, was man so hört.' Es geht um dich, den Kopierraum und eine Topfpflanze.",
            opt: "'Es war nicht so, wie es klingt.'",
            r: "'Das sagen sie alle.' Sie hat den Hörer schon am Ohr. Als du am Aufzug ankommst, ist aus der Topfpflanze eine Palme geworden."
        },
        peace: "'Ich hab {name} gesagt, es war der Praktikant.' Gabi legt auf. 'Wir haben doch einen Praktikanten?'"
    }
};
