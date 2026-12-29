export const reputation = [

    // === KEVIN: THE APPRENTICE ===
	{
        id: "rep_kevin_story_1",
	    char: "Kevin",
        title: "Kevins Geheimnis",
        reqRep: { "Kevin": 60 },
        text: "Kevin zieht dich nervös in eine Ecke. 'Bro, ich muss dir was zeigen. Ich hab aus Langeweile ein Skript geschrieben, das die Firewall-Logs automatisch bereinigt und optimiert. Ist das... illegal? Oder gut?' Er zeigt dir den Code. Es ist chaotisch, aber im Kern genial.",
        opts: [
            { 
                t: "'Das ist ein Sicherheitsrisiko! Lösch das!'", 
                next: "path_kevin_strict",
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Kevin wirkt enttäuscht, nickt aber gehorsam. 'Verstanden. Security First.' Er löscht sein Meisterwerk. Du hast einen guten Soldaten, aber keinen Hacker erschaffen.",
                d: ["Security First", "Kevin gebeten, sein Skript zu löschen, er hat es aus Langeweile geschrieben, es räumt die Firewall-Logs auf. Er hat es sofort getan. Vorher hat er noch einmal ganz nach unten gescrollt, da stand ein Kommentar, den ich nicht lesen durfte."] 
            },
            { 
                t: "'Das ist gut. Lass es uns zusammen verbessern.'", 
                next: "path_kevin_mentor",
                rep: { "Kevin": 15 },
                m: 20, l: -10, a: -10, b: 0, 
                r: "Ihr geht den Code Zeile für Zeile durch. Kevin saugt dein Wissen auf wie ein Schwamm. 'Krass. Danke, Sensei.' Er sieht dich jetzt als sein Vorbild.",
                d: ["Zeile für Zeile", "Mit Kevin sein Skript für die Firewall-Logs durchgesehen, er hatte es aus Langeweile gebaut. Im Kern ist es besser als meins. Er sagt jetzt Sensei zu mir. Bei Zeile vierzig habe ich etwas nachgeschlagen und so getan, als müsste ich husten."] 
            },
            { 
                t: "'Installier das sofort bei mir, ich will früher heim.'", 
                next: "path_kevin_lazy",
                rep: { "Kevin": 10 },
                m: 5, l: 20, a: 0, b: 0, 
                r: "Kevin grinst. 'Easy, Bro. Ich hab dir auch gleich noch einen Aimbot für Solitär eingebaut.' Du hast weniger Arbeit, aber er lernt keine Verantwortung.",
                d: ["Aimbot für Solitär", "Kevins Skript räumt mir jetzt die Firewall-Logs auf, ich muss nichts mehr tun. Einen Aimbot für Solitär hat er gleich mit eingebaut. Ich habe siebenmal gewonnen und mich beim achten Mal gefragt, wer hier eigentlich spielt."] 
            }
        ]
    },
    {
        id: "rep_kevin_story_2a",
		char: "Kevin",
        title: "Finale: Der Cyber-Angriff",
        reqRep: { "Kevin": 80 },
        reqStory: "path_kevin_mentor",
        text: "ALARM! Ein massiver DDoS-Angriff aus Übersee! Die Firewall brennt (metaphorisch). Du kommst mit dem Tippen nicht hinterher. Kevin steht plötzlich neben dir, seinen Laptop im Anschlag. 'Ich hab das Skript von neulich zur Abwehr umgebaut! Lass mich ran, ich mach die platt!'",
        opts: [
            { 
                t: "Blindes Vertrauen: 'Mach es, Kevin!'", 
                loot: "kevin_ram", 
                rep: { "Kevin": 20, "Dr. Wichtig": 10 },
                m: 5, l: -5, a: -40, b: -20, 
                r: "Kevin tippt wie ein junger Gott. Enter. Stille. Der Angriff ist gestoppt. Er grinst breit: 'Hab ich von dir gelernt, Bro.' Er schenkt dir seinen alten RAM-Riegel als Glücksbringer.",
                d: ["Kevin tippt", "Kevin an die Tastatur gelassen, es war ein Angriff aus Übersee, die Firewall kam nicht mehr mit. Eine Taste, und es war still. Er hat mir seinen alten RAM-Riegel geschenkt, als Glücksbringer, er war noch warm von der Hosentasche."] 
            },
            { 
                t: "'Okay, aber ich gucke zu!'", 
                rep: { "Kevin": -5, "Dr. Wichtig": 5 },
                m: 15, l: -10, a: 10, b: -10, 
                r: "Du stehst hinter ihm und korrigierst jeden Tippfehler. 'Nicht so schnell! Syntax!' Der Angriff wird gestoppt, aber Kevin ist genervt. 'Ich hätte das auch alleine geschafft, Chef...'",
                d: ["Syntax", "Kevin wollte den Angriff auf die Firewall allein abwehren, und ich stand hinter ihm und habe jedes Semikolon angesagt. Es hat geklappt. Er hat danach sehr lange seinen Laptop zugeklappt, Millimeter für Millimeter."] 
            },
            { 
                t: "'Weg da, zu gefährlich!'", 
                rep: { "Kevin": -20, "Dr. Wichtig": -5 },
                m: 60, l: -10, a: 20, b: 10, 
                r: "Du schubst ihn weg und machst es selbst. Es dauert eine Stunde. Der Schaden ist da. Kevin schaut dich verletzt an. 'Du vertraust mir null.' Die Chance auf Ruhm ist vertan.",
                d: ["Eine Stunde", "Den Angriff aus Übersee selbst abgewehrt, Kevin habe ich vom Stuhl geschoben, er hatte ein fertiges Skript dabei. Bei mir hat es eine Stunde gedauert. Er saß daneben, den Laptop auf den Knien, und hat ihn nach zehn Minuten ausgemacht."] 
            }
        ]
    },
    {
        id: "rep_kevin_story_2b",
		char: "Kevin",
        title: "Finale: Die Endlosschleife",
        reqRep: { "Kevin": 80 },
        reqStory: "path_kevin_lazy",
        text: "Kevin stürmt bleich in dein Büro. 'Chef! Das Skript, das ich dir gegeben habe... ich hab da was 'optimiert'. Es antwortet jetzt automatisch auf ALLE Mails.' Dein Postfach spielt verrückt. Es hat gerade dem CEO einen Heiratsantrag geschickt.",
        opts: [
            { 
                t: "Schuld auf Virus schieben", 
                rep: { "Kevin": 5, "Dr. Wichtig": -5 },
                m: 5, l: 15, a: -5, b: 20, 
                r: "Du meldest einen 'KI-Virus'. Kevin spielt mit: 'Ja, voll der krasse Trojaner!' Der Chef glaubt es, lässt aber alle PCs formatieren. Ihr habt frei, aber die IT brennt.",
                d: ["Der KI-Virus", "Das Skript, das Kevin mir {since} eingebaut hat, beantwortet inzwischen alle Mails, dem Chef hat es einen Heiratsantrag gemacht. Ein KI-Virus, haben wir gesagt. Jetzt werden alle Rechner formatiert. Der Chef hat trotzdem gefragt, wer den Antrag formuliert hat, er war gut."] 
            },
            { 
                t: "'ZIEH DEN STECKER!'", 
                rep: { "Kevin": -10, "Dr. Wichtig": -10 },
                m: 10, l: -5, a: 10, b: 10, 
                r: "Ihr reißt gemeinsam das Netzwerkkabel aus der Wand. Ruhe. Das war knapp. Kevin atmet schwer: 'War aber effizient, oder?' Der Chef fragt später, warum das Internet kurz weg war.",
                d: ["Beide am Kabel", "Kevins Skript hat aus meinem Postfach dem Chef einen Heiratsantrag geschickt, da haben wir das Netzwerkkabel aus der Wand gerissen, er links, ich rechts. Der Putz kam mit. Das Loch sieht aus wie Italien, nur ohne Sizilien."] 
            },
            { 
                t: "Gemeinsam fixen & Energy trinken", 
                loot: "energy",
                rep: { "Kevin": 10 },
                m: 30, l: -15, a: -10, b: 0, 
                r: "Ihr setzt euch zusammen und debuggt den Wahnsinn bei einer Dose Energy. Ihr lacht Tränen über die generierten Mails. 'Wenigstens haben wir jetzt keine offenen Tickets mehr.'",
                d: ["Keine offenen Tickets", "Mein Postfach hat den ganzen Tag allein geantwortet, das war Kevins Skript, und wir haben es bei einer Dose Energy repariert. Vorher haben wir alles gelesen. Frau Elster hat es herzliche Grüße an ihre Unterlagen ausgerichtet. Wir mussten zweimal unterbrechen, wegen Kevins Bauch."] 
            }
        ]
    },
    {
        id: "rep_kevin_story_2c",
		char: "Kevin",
        title: "Finale: Die Prüfung",
        reqRep: { "Kevin": 80 },
        reqStory: "path_kevin_strict",
        text: "Ein externer Sicherheits-Auditor versucht, sich als 'Telekom-Techniker' ins Gebäude zu schleichen (Social Engineering). Niemand schöpft Verdacht... außer Kevin. Er blockiert den Weg und verlangt Passierschein A38, genau wie du es ihm beigebracht hast.",
        opts: [
            { 
                t: "Stolz eingreifen: 'Er hat Recht.'", 
                rep: { "Dr. Wichtig": 15, "Kevin": 10 },
                m: 10, l: 0, a: -5, b: -10, 
                r: "Der Auditor nimmt die Maske ab. 'Test bestanden! Hervorragende Schulung des Personals.' Der Chef klopft dir auf die Schulter. Kevin salutiert stramm. Du hast einen Wachhund erschaffen.",
                d: ["Passierschein A38", "Ein Mann von der Telekom wollte ins Haus, und Kevin hat ihn nicht gelassen, nicht ohne Passierschein A38. Es war ein Prüfer. Bestanden. Kevin hat salutiert und sich dabei die Kappe vom Kopf geschlagen."] 
            },
            { 
                t: "Kevin das Feld überlassen", 
                rep: { "Kevin": 20, "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -10, b: -10, 
                r: "Du lehnst dich zurück und schaust zu, wie Kevin den Auditor mit Vorschriften zermürbt. Der Mann geht fast weinend. Kevin kommt zu dir: 'Hab ich das gut gemacht?' Ja, hat er.",
                d: ["Den Tränen nahe", "Zugesehen, wie Kevin einen falschen Telekom-Techniker mit Vorschriften müde macht, er hat sie alle von mir. Nach einer Viertelstunde wollte der Mann nur noch nach Hause. Ob er das gut gemacht hat, wollte Kevin wissen. Ich habe ihm meinen Pudding gegeben."] 
            },
            { 
                t: "Einschreiten & selbst übernehmen", 
                rep: { "Kevin": -15, "Dr. Wichtig": 5 },
                m: 5, l: -10, a: 10, b: -5, 
                r: "Du schiebst Kevin zur Seite. 'Lass die Profis ran.' Du entlarvst den Auditor selbst. Der Chef lobt dich, aber Kevin murmelt: 'Toll, ich hatte ihn doch schon...' Er fühlt sich nutzlos.",
                d: ["Lass die Profis ran", "Kevin hatte einen verkleideten Prüfer schon am Haken, da habe ich ihn zur Seite geschoben und ihn selbst enttarnt. Der Chef hat mich gelobt, laut, über Kevins Kopf hinweg. Kevin stand noch da, den Finger auf Paragraf vier."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_1",
		char: "Kevin",
        title: "Der Twitch-Tipp",
        reqRep: { "Kevin": 20 },
        text: "Kevin lehnt sich verschwörerisch zu dir rüber. 'Du, Chef? Ich will meinen Stream professionalisieren. Meinst du, das Shure SM7B Mikrofon lohnt sich, oder reicht mein altes Headset? Du hast doch Ahnung von Technik.'",
        opts: [
            { 
                t: "'Nimm das Shure, Qualität ist alles.'", 
                next: "path_kevin_tech_tip",
                rep: { "Kevin": 10 },
                m: 10, l: 0, a: -10, b: 0, 
                r: "Kevin strahlt. 'Wusste ich's doch! Danke für den Tipp.' Er bestellt es sofort auf dem Firmen-Laptop. Ein kleiner Bonding-Moment.",
                d: ["Qualität ist alles", "Kevin wollte wissen, ob er für seinen Stream ein teures Mikrofon braucht, und ich habe Ja gesagt. Er hat es sofort bestellt, auf dem Firmenlaptop. Danach hat er zur Probe mit einem Tacker gesprochen, sehr tief."] 
            },
            { 
                t: "'Lass uns lieber eine Runde zocken.'", 
                next: "path_kevin_game_night",
                rep: { "Kevin": 5 },
                m: 20, l: 10, a: -10, b: 15, 
                r: "Seine Augen leuchten. 'Echt? Jetzt? Okay, nur eine Runde!' Ihr spielt 20 Minuten lang heimlich 'Minesweeper Battle Royale'. Produktivität runter, Moral hoch.",
                d: ["Battle Royale", "Zwanzig Minuten Minesweeper gegen Kevin gespielt, während im System drei Tickets blinkten. Es gibt davon jetzt eine Fassung für hundert Leute. Ich bin neunundachtzigster geworden, eine Dame aus Korea hat mir ihr Beileid geschickt."] 
            },
            { 
                t: "'Google das.'", 
                next: "path_kevin_tech_fail",
				rep: { "Kevin": -2 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Okay, sorry...' Er dreht sich weg und wirkt enttäuscht. Er öffnet AliExpress.",
                d: ["Google das", "Er soll es googeln, habe ich Kevin gesagt, es ging um ein Mikrofon. Er hat sich umgedreht. Man hörte ihn tippen, erst schnell, dann lange nicht, und dann hat er leise 'Oha, 3,50' gesagt."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_2a",
		char: "Kevin",
        title: "Loot Sharing",
        reqRep: { "Kevin": 40 },
        reqStory: "path_kevin_tech_tip",
        text: "Kevin kommt grinsend aus der Küche. 'Hey! Mein erster Stream hatte 3 Zuschauer! Das Mikro macht echt einen Unterschied. Hier, als Dankeschön hab ich dir was vom Catering 'gerettet'.'",
        opts: [
            { 
                t: "'Ehrenmann!'", 
                loot: "donut", 
                rep: { "Kevin": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Ein frischer Donut! Kevin nickt dir zu. 'Wir Techies müssen zusammenhalten.'",
                d: ["Drei Zuschauer", "Kevin hatte bei seinem ersten Stream drei Zuschauer, wegen des Mikrofons, das ich ihm {since} empfohlen habe. Dafür gab es einen Donut vom Catering. Einer der drei war seine Oma. Sie hat bis zum Schluss ausgehalten."] 
            },
            { 
                t: "'Bin auf Diät.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Kevin zuckt mit den Schultern und beißt selbst rein. 'Mehr Loot für mich.' Er wirkt trotzdem zufrieden.",
                d: ["Auf Diät", "Ein Donut von Kevin, als Dank für einen Rat. Ich bin auf Diät, habe ich gesagt. Er hat ihn vor mir gegessen. Es war der mit Füllung. Ich habe eine Reiswaffel aus der Schublade geholt, sie ist vom Vormieter."] 
            },
            { 
                t: "'Hast du das geklaut?'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "'Boah, sei doch nicht so spießig.' Er steckt den Donut weg. Die gute Stimmung ist dahin.",
                d: ["Spießig", "Gefragt, ob der Donut geklaut ist, den Kevin mir hinhielt. Er hat ihn wieder eingesteckt, in die Jackentasche, ohne Serviette. Später stand er am Drucker und hat Zucker verloren, bei jedem Schritt ein bisschen."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_2b",
		char: "Kevin",
        title: "Der Energy-Deal",
        reqRep: { "Kevin": 40 },
        reqStory: "path_kevin_game_night",
        text: "Kevin rollt auf seinem Stuhl zu dir. 'Yo, Pro-Gamer. Ich hab gesehen, deine APM (Actions Per Minute) sinken. Du brauchst Treibstoff.' Er hält dir eine Dose entgegen.",
        opts: [
            { 
                t: "Gegenleistung anbieten: 'Ich übernehm ein Ticket'", 
                rep: { "Kevin": 10 },
                m: 15, l: -5, a: 10, b: -10, 
                r: "Du löst schnell ein Drucker-Problem für ihn. Kevin ist begeistert: 'Bestes Team ever!' Wahre Freundschaft.",
                d: ["Ein Ticket gegen eine Dose", "Kevin hat mir eine Dose Energy gebracht, und ich habe ihm dafür einen Drucker abgenommen, der nur noch Hälften druckt. Bestes Team, hat er gesagt. Es war die Dose mit Mangogeschmack. Mango kam darin nicht vor."] 
            },
            { 
                t: "'Gaming während der Arbeit ist verboten.'", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Kevin starrt dich an. 'Du hast doch angefangen?!' Er rollt kopfschüttelnd zurück. Das hast du dir selbst zuzuschreiben.",
                d: ["Du hast doch angefangen", "Kevin gesagt, dass Spielen während der Arbeit verboten ist, dabei haben wir {since} zwanzig Minuten Minesweeper gespielt, und die Idee war von mir. Er ist zurückgerollt, sehr langsam, und hat mich dabei nicht aus den Augen gelassen, bis er gegen den Schrank fuhr."] 
            },
            { 
                t: "Dankend annehmen", 
                loot: "energy",
                rep: { "Kevin": 5 }, 
                m: 2, l: 0, a: -5, b: 0, 
                r: "ZISCH. 'Das ist der gute Stoff', flüstert Kevin. Du fühlst dich wieder bereit für den Kampf gegen die Tickets.",
                d: ["Der gute Stoff", "Meine Klicks pro Minute lassen nach, sagt Kevin, er hat das gemessen, und dann hat er mir eine Dose gegeben. Es hat gezischt. Danach habe ich vier Tickets hintereinander geschlossen und erst beim fünften gemerkt, dass ich stehe."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_good_2c",
		char: "Kevin",
        title: "AliExpress-Desaster",
        reqRep: { "Kevin": 40 },
        reqStory: "path_kevin_tech_fail",
        text: "Kevin hält dir stolz ein pinkes Plastikteil hin, das nach Chemieunfall riecht. 'Hab auf dich gehört und gegoogelt! Das 'Super-Studio-Mic 9000' für 3,50€ aus China! Aber... die Anleitung sagt 'Do not eat' und es empfängt russisches Radio.'",
        opts: [
            { 
                t: "'Das ist Lo-Fi-Ästhetik! Voll im Trend!'", 
                rep: { "Kevin": 10 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Kevin guckt unsicher, dann strahlt er. 'Stimmt! Vintage-Vibes! Ich nenne meinen Kanal 'Radio Moskau'.' Er ist glücklich mit seinem Schrott. Du bist ein guter (lügender) Freund.",
                d: ["Radio Moskau", "Kevins neues Mikrofon hat 3,50 gekostet, riecht nach Unfall und empfängt russisches Radio. Das ist Lo-Fi, habe ich gesagt, das gehört so. Er hat seinen Kanal danach benannt. Wir haben dann noch eine Weile zugehört, es ging um Kartoffeln, glaube ich."] 
            },
            { 
                t: "'Wer billig kauft...'", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "'Ja ja, lach nur.' Kevin wirkt gekränkt. Er wirft das Ding in den Müll. 'Nächstes Mal frag ich wen anders.' Chance vertan.",
                d: ["Wer billig kauft", "Kevin hat auf mich gehört und gegoogelt, jetzt hat er ein rosa Mikrofon, auf dem 'Do not eat' steht. Ich habe gelacht. Er hat es in den Müll geworfen, und aus dem Eimer sang noch bis zum Feierabend leise ein Männerchor."] 
            },
            { 
                t: "'Ich versuch mal, das zu löten.'", 
				rep: { "Kevin": 2 },
                m: 30, l: -10, a: 10, b: 0, 
                r: "Du bastelst 30 Minuten an dem Ding rum. Es zerfällt zu Staub. Kevin seufzt: 'War wohl nix. Aber danke für den Versuch.'",
                d: ["Zu Staub", "Eine halbe Stunde an Kevins Mikrofon gelötet, es kam für 3,50 aus China. Dann ist es zerfallen, einfach so, in der Hand. Er hat sich trotzdem bedankt. Den Lötkolben musste ich lüften, und mich auch."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_1",
		char: "Kevin",
        title: "TikTok im Serverraum",
        reqRep: { "Kevin": -20 },
        text: "Du kommst in den Serverraum. Kevin tanzt vor den blinkenden Lichtern. Er hält sein Handy hoch und filmt. Als er dich sieht, schwenkt er die Kamera voll auf dein genervtes Gesicht. 'Und hier ist der Griesgram-Admin in seinem natürlichen Habitat! Say Hi!'",
        opts: [
            { 
                t: "Versuchen, cool zu wirken - es wird eine Grimasse", 
                next: "path_kevin_viral",
                rep: { "Kevin": -5 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du schneidest eine 'lustige' Grimasse und machst Peace-Zeichen. Kevin senkt das Handy langsam. 'Cringe. Einfach nur Cringe, Alter.' Er geht kopfschüttelnd. Du fühlst dich alt.",
                d: ["Cringe", "Für Kevins Kamera eine Grimasse geschnitten und zwei Finger gehoben, er filmte mich im Serverraum. Er ließ das Handy sinken. Ich habe das Gesicht danach auf der Toilette noch einmal gemacht. Er hat recht."] 
            },
            { 
                t: "'RAUS HIER! SOFORT!'", 
                next: "path_kevin_war",
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 20, b: 0, 
                r: "Kevin zuckt zusammen, verdreht aber die Augen. 'Boah, chill mal deine Base. Du ruinierst meinen Vibe.' Er schlurft raus, aber du weißt: Das hat ein Nachspiel.",
                d: ["Griesgram in freier Wildbahn", "Kevin tanzt im Serverraum vor den Lämpchen und filmt es, und als er mich ins Bild nahm, habe ich ihn hinausgeworfen. Ich ruiniere ihm die Stimmung. Seine Musik lief noch auf dem Lautsprecher, und ich wusste nicht, wo man ihn ausmacht."] 
            },
            { 
                t: "Handy wegnehmen & Video löschen", 
                next: "path_kevin_troll",
                rep: { "Kevin": -15 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "Du reißt ihm das Handy aus der Hand. Kevin wird blass. 'Hey! Das ist mein Eigentum! Datenschutz!' Du löschst das Video. Er starrt dich hasserfüllt an. 'Das wirst du bereuen.'",
                d: ["Sein Eigentum", "Kevin das Handy abgenommen, er hat mich im Serverraum gefilmt, und das Video gelöscht. 'Das wirst du bereuen.' Ich habe es ihm zurückgegeben, und da war mein Daumenabdruck darauf, sehr groß, mitten auf seinem Gesicht."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_2a",
		char: "Kevin",
        title: "Der Kabel-Dieb",
        reqRep: { "Kevin": -40 },
        reqStory: "path_kevin_war",
        text: "Dein zweiter Monitor bleibt schwarz. Das HDMI-Kabel fehlt. Du blickst rüber zu Kevin. Er hat jetzt drei Monitore aufgebaut und zockt 'Fortnite'. Dein Kabel steckt offensichtlich in seiner Konsole.",
        opts: [
            { 
                t: "Das Kabel wortlos zurückholen", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du gehst hin, ziehst den Stecker mitten im Match (sein Bild wird schwarz) und nimmst dein Kabel. Kevin schreit auf: 'EY! Ich war Top 3! Du Boomer!' Ein kleiner, dreckiger Sieg.",
                d: ["Top 3", "Mein Kabel steckte in Kevins Konsole, da habe ich es herausgezogen, mitten im Spiel. Er war unter den letzten drei. Er hat mich einen Boomer genannt. Mein zweiter Monitor geht wieder, darauf steht jetzt seit einer Stunde mein Kalender."] 
            },
            { 
                t: "Zum Chef gehen und petzen", 
                rep: { "Kevin": -20, "Dr. Wichtig": 5 },
                m: 15, l: 0, a: -5, b: 0, 
                r: "Der Chef kommt und faltet Kevin zusammen. Kevin muss das Kabel zurückbringen und sich entschuldigen. Er flüstert dir beim Rausgehen zu: 'Snitch.'",
                d: ["Snitch", "Dem Chef gesagt, dass Kevin mein Monitorkabel genommen hat. Es gab eine Ansprache. Kevin musste es mir überreichen und sich entschuldigen, vor allen, wie im Kindergarten, und ich habe 'Schon gut' gesagt und den Stecker verkehrt herum gehalten."] 
            },
            { 
                t: "Sein WLAN-Passwort ändern", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du sperrst seine MAC-Adresse. Er behält das Kabel, aber ohne Internet bringt ihm das nichts. Er flucht lautstark. Gerechtigkeit.",
                d: ["Ohne WLAN", "Kevin hat mir das Monitorkabel geklaut, da habe ich ihm das WLAN gesperrt. Er flucht seither, man versteht jedes Wort. Einmal kam er vorbei und hielt sein Handy an verschiedene Stellen der Decke. Das Kabel hat er noch."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_2b",
		char: "Kevin",
        title: "Desktop-Terror",
        reqRep: { "Kevin": -40 },
        reqStory: "path_kevin_troll",
        text: "Die Pause ist vorbei, und dein Desktop ist voller Icons, aber nichts lässt sich anklicken. Kevin hat einen Screenshot deines Desktops als Hintergrundbild gesetzt und die echten Icons ausgeblendet. Er sitzt mit Kopfhörern da und grinst.",
        opts: [
            { 
                t: "Den PC hart neustarten und aufgeben", 
                m: 15, l: 0, a: 20, b: 0, 
                r: "Du brauchst 15 Minuten, um alles rückgängig zu machen. Kevin tippt dir im Chat: 'Problem, Officer? Dachte, du kennst dich mit Technik aus?' Du kochst vor Wut.",
                d: ["Problem, Officer?", "Kein Symbol auf meinem Bildschirm ließ sich anklicken, es war ein Foto davon, das war Kevin. Eine Viertelstunde habe ich gebraucht. Bis dahin hatte ich den Papierkorb achtundvierzigmal doppelt angeklickt, einmal auch gestreichelt."] 
            },
            { 
                t: "Zum Gegenangriff seine Maus abkleben", 
                rep: { "Kevin": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du klebst ein Stück Post-It unter seinen Maussensor. Als er das nächste Mal die Maus bewegt, passiert nichts. Er hämmert wütend auf den Tisch. Unentschieden, vorerst.",
                d: ["Unter dem Sensor", "Kevin hat mir den Desktop durch ein Foto ersetzt, und ich habe ihm dafür einen Zettel unter die Maus geklebt. Er hat auf den Tisch gehauen. Auf dem Zettel stand 'Unentschieden', er hat ihn erst gefunden, als er die Maus auseinandergeschraubt hatte."] 
            },
            { 
                t: "Ihn abmahnen lassen", 
                m: 20, l: 0, a: 10, b: 5, 
                r: "Du rennst zu HR. Aber da es 'nur ein Scherz' war, passiert nichts, außer dass du als humorlos giltst. Kevin hat gewonnen.",
                d: ["Nur ein Scherz", "Bei HR gewesen, weil Kevin mir den Desktop mit einem Foto überklebt hat. Die Dame wollte es sehen. Sie hat gelacht. Dann hat sie gefragt, wie man das macht, und ich habe es ihr erklärt, Schritt für Schritt."] 
            }
        ]
    },
    {
        id: "rep_kevin_simple_bad_2c",
		char: "Kevin",
        title: "Das Meme",
        reqRep: { "Kevin": -40 },
        reqStory: "path_kevin_viral",
        text: "Im Gruppenchat der Firma taucht ein neues GIF auf. Es zeigt dich, wie du versuchst, 'cool' zu sein, mit einem Filter, der dich wie einen Clown aussehen lässt. Titel: 'Wenn der Admin versucht, jung zu wirken'. Chantal und Markus haben schon Lach-Emojis geschickt.",
        opts: [
            { 
                t: "Kevins Internet auf 'Modem' drosseln", 
                rep: { "Kevin": -15 },
                m: 5, l: 0, a: -10, b: 0, 
                r: "Sein Upload bricht ab. Sein Spotify stoppt. Er schaut panisch auf. Du lächelst ihm böse zu und winkst. Er weiß genau, wer das war.",
                d: ["Modem", "Im Firmenchat gibt es ein Bild von mir als Clown, das ist die Grimasse, bei der Kevin mich {since} gefilmt hat. Ich habe seine Leitung gedrosselt. Er sah auf. Ich winkte. Sein nächstes Bild lädt noch, von oben nach unten, man erkennt schon Haare."] 
            },
            { 
                t: "Den Chat kurzerhand löschen", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: 20, b: 0, 
                r: "Du löschst die Nachricht als Admin. Kevin postet sofort: 'Zensurstaat!'. Jetzt lachen alle noch mehr. Streisand-Effekt.",
                d: ["Zensurstaat", "Das Clownsbild von mir aus dem Firmenchat gelöscht, als Admin geht das. Kevin hat 'Zensurstaat' geschrieben. Jetzt fragen Leute danach, die es gar nicht kannten. Zwei haben es sich beschreiben lassen, und eine hat es nachgezeichnet."] 
            },
            { 
                t: "'Clown ist mein Zweitjob.'", 
                rep: { "Kevin": 5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du spielst mit. Kevin ist verwirrt. 'Hä? Ich dachte, du rastest aus.' Der Witz verpufft, weil du ihn nicht fütterst. Souverän gelöst.",
                d: ["Mein Zweitjob", "Das ist mein Zweitjob, habe ich geschrieben, Kevin hatte mich als Clown in den Firmenchat gestellt. Er war ratlos. Am Drucker hat mich jemand aus dem Controlling gefragt, ob ich auch Kindergeburtstage mache, im März."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_1",
		char: "Kevin",
        title: "Der Putschversuch",
        reqRep: { "Kevin": -60 },
        text: "Du kommst ins Büro. Kevin hat seinen Schreibtisch in den Flur geschoben. Darüber hängt ein Schild: 'BESSERE IT-HILFE (Ohne Boomer-Laune)'. Eine Schlange von Kollegen steht bei ihm an. Er verteilt Admin-Passwörter wie Bonbons.",
        opts: [
            { 
                t: "Physische Gewalt: Schild abreißen", 
                next: "path_kevin_glue",
                rep: { "Kevin": -15 },
                m: 5, l: 0, a: 20, b: 5, 
                r: "Du stürmst hin, reißt das Schild runter und zerknüllst es. Kevin grinst böse. 'Aggressionsprobleme? Das kommt in die Akte.' Die Kollegen buhen dich aus.",
                d: ["Ohne Boomer-Laune", "Kevin hat im Flur einen eigenen IT-Schalter aufgemacht, mit Schild und Schlange, und verteilt dort Admin-Passwörter. Ich habe das Schild abgerissen. Alle haben gebuht. Hinter mir hat sich trotzdem einer angestellt, er dachte, es geht jetzt bei mir weiter."] 
            },
            { 
                t: "Digitale Sperre: Seinen Account deaktivieren", 
                next: "path_kevin_ddos_kid",
                rep: { "Kevin": -15 },
                m: 10, l: -5, a: -10, b: 15, 
                r: "Du gehst an deinen Platz und sperrst seinen User im AD. Kevin ruft: 'Och nö, jetzt muss ich meine Hacker-Tools auspacken.' Das klingt nach einer Drohung.",
                d: ["Konto gesperrt", "Kevin verteilte im Flur Admin-Passwörter, unter einem Schild, auf dem ich ein Boomer bin. Ich habe sein Konto abgeschaltet. Dann müsse er wohl seine Hacker-Tools auspacken, rief er. Er hat dabei die Fingergelenke geknackt, eines ging nicht."] 
            },
            { 
                t: "'Respekt. Willst du Kaffee?'",
                rep: { "Kevin": 10 },
                m: 10, l: 5, a: -20, b: 0, 
                r: "Du stellst dich dazu. 'Guter Service, Kevin. Hier, ein Kaffee für den Chef der Schatten-IT.' Kevin ist völlig perplex. 'Äh... danke?' Er nimmt das Schild später selbst ab.",
                d: ["Chef der Schatten-IT", "Im Flur steht eine zweite IT-Hilfe, die ist von Kevin, 'ohne Boomer-Laune'. Ich habe ihm einen Kaffee gebracht. Damit hat er nicht gerechnet. Später hat er das Schild selbst abgenommen und mich gefragt, wo bei uns der Locher liegt."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_2a",
		char: "Kevin",
        title: "Die Klebstoff-Falle",
        reqRep: { "Kevin": -80 },
        reqStory: "path_kevin_glue",
        text: "Du setzt dich schwungvoll auf deinen Bürostuhl... und bleibst kleben. Kevin hat Sekundenkleber auf die Sitzfläche geschmiert. Er lehnt im Türrahmen und filmt. 'Na, klebt der Hintern an der Verantwortung?'",
        opts: [
            { 
                t: "Hose opfern & Kevin jagen", 
                rep: { "Kevin": -15 },
                m: 10, l: -10, a: 30, b: 0, 
                r: "Ratsch. Deine Hose reißt am Hintern auf. Du sprintest in Unterwäsche hinter Kevin her. Er entkommt lachend ins Treppenhaus. Der Krieg geht weiter.",
                d: ["Ratsch", "Auf meinem Stuhl war Sekundenkleber, wegen des Schilds, das ich Kevin {since} abgerissen habe. Ich bin aufgestanden, die Hose nicht. Dann bin ich ihm nachgelaufen, bis ins Treppenhaus. Dort kam mir der Betriebsrat entgegen, zu dritt."] 
            },
            { 
                t: "Lachen & Applaudieren: 'Der war gut!'",
                rep: { "Kevin": 15 },
                m: 5, l: 0, a: -15, b: 0, 
                r: "Du lachst laut los. '1:0 für dich, Kleiner. Respekt.' Kevin senkt das Handy. 'Echt jetzt? Du rastest nicht aus?' Er hilft dir sogar mit Lösungsmittel. Waffenstillstand?",
                d: ["1:0 für dich", "An meinem Stuhl festgeklebt, das war Kevin, er hat gefilmt. Ich habe gelacht. Damit konnte er nichts anfangen. Er hat dann Lösungsmittel geholt, und wir haben eine halbe Stunde an mir gearbeitet, er mit einem Spachtel, sehr rücksichtsvoll."] 
            },
            { 
                t: "Rache planen: Sein Handy verstecken", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du bleibst sitzen und wartest, bis er sein Handy liegen lässt. Dann wandert es in den Schredder-Korb. Auge um Auge.",
                d: ["Der Schredder-Korb", "Auf einem Stuhl voll Sekundenkleber sitzen geblieben und gewartet, bis Kevin sein Handy liegen lässt. Es liegt jetzt im Korb vom Schredder. Es hat dort noch dreimal geklingelt, 'Oma', stand darauf, und da habe ich weggesehen."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_2b",
		char: "Kevin",
        title: "Skript-Kiddie Rache",
        reqRep: { "Kevin": -80 },
        reqStory: "path_kevin_ddos_kid",
        text: "Alle Drucker im Gebäude springen gleichzeitig an. Sie drucken tausende Seiten mit einem Bild: Dein Gesicht auf dem Körper eines Clowns. Kevin hat ein 'Low Orbit Ion Cannon' Tool auf den Printserver losgelassen. Der Chef kommt den Flur entlang!",
        opts: [
            { 
                t: "Kevin verpfeifen: 'ER WAR DAS!'", 
                next: "path_kevin_trap", 
                rep: { "Kevin": -20, "Dr. Wichtig": 10 },
                m: 5, l: 5, a: 15, b: -20, 
                r: "Der Chef sieht Kevin am Laptop. Kevin wird gefeuert (oder fast). Er wird dich dafür richtig hassen. Das war der Point of no Return.",
                d: ["Er war das", "Alle Drucker im Haus haben mein Gesicht auf einem Clown gedruckt, das war Kevins Antwort auf die Kontosperre, und ich habe es dem Chef gesagt. Es war sehr laut in dem Zimmer. Kevin kam heraus und hat mich angesehen, und ein Drucker lief noch."] 
            },
            { 
                t: "Ihn decken: 'Das ist ein Virus, Chef!'",
                rep: { "Kevin": 25 },
                m: 10, l: -5, a: 0, b: 10, 
                r: "Du lügst den Chef an und nimmst die Schuld auf die 'Sicherheit'. Kevin starrt dich mit offenem Mund an. Später flüstert er: 'Warum hast du das getan? Danke...' Er löscht seine Tools.",
                d: ["Ein Virus, Chef", "Tausende Clowns mit meinem Gesicht, aus jedem Drucker im Haus, und Kevin saß daneben. Ein Virus, habe ich zum Chef gesagt. Kevin fragte später, warum. Mir fiel nichts ein. Er hat dann alle Clowns eingesammelt, auch die unter der Heizung."] 
            },
            { 
                t: "Kapitulieren und den Stecker ziehen", 
                m: 10, l: -5, a: 20, b: 10, 
                r: "Du rennst rum und ziehst Stecker. Der Boden ist voller Clown-Bilder. Kevin steht auf dem Flur und applaudiert langsam.",
                d: ["Langsamer Applaus", "Durch das ganze Haus gelaufen und Druckern den Stecker gezogen, sie druckten mich als Clown, seitenweise. Kevin stand im Flur und klatschte. Auf dem Rückweg bin ich auf mir ausgerutscht, in der Teeküche, auf etwa vierzig Stück von mir."] 
            }
        ]
    },
    {
        id: "rep_kevin_nemesis_2c",
		char: "Kevin",
        title: "Die Petition",
        reqRep: { "Kevin": -80 },
        reqStory: "path_kevin_trap",
        text: "Kevin hat eine Online-Petition gestartet: 'Müller muss weg!'. 80% der Belegschaft hat unterschrieben (viele dachten, es geht um Freibier). Der Zettel hängt am Schwarzen Brett.",
        opts: [
            { 
                t: "Kevin konfrontieren: 'Du kleiner...'", 
                rep: { "Kevin": -20 },
                m: 10, l: 5, a: 30, b: 20, 
                r: "Es kommt fast zur Schlägerei. HR muss dazwischengehen. Ihr bekommt beide eine letzte Abmahnung. Der Krieg ist eskaliert.",
                d: ["Du kleiner", "Am Schwarzen Brett hängt 'Müller muss weg', achtzig Prozent haben unterschrieben, und ich habe Kevin am Kragen gehabt. HR ging dazwischen. Jetzt haben wir beide eine letzte Abmahnung. Es war nur noch ein Kugelschreiber da, wir haben ihn uns gereicht."] 
            },
            { 
                t: "Zettel wütend abreißen", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du reißt das Papier in Fetzen. Die Kollegen gucken betreten zu Boden. Du wirkst wie ein Diktator kurz vor dem Sturz.",
                d: ["In Fetzen", "Kevins Petition gegen mich vom Brett gerissen, vor allen Leuten. Keiner sagte etwas, sie sahen auf ihre Schuhe. Ein Fetzen blieb an meinem Ärmel hängen, darauf stand 'Holger, wegen Freibier'."] 
            },
            { 
                t: "'Bin dabei!'",
                rep: { "Kevin": 15 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du nimmst einen Stift und unterschreibst deine eigene Kündigungspetition. Kevin fängt an zu lachen. 'Okay, du bist doch cool.' Er nimmt den Zettel ab.",
                d: ["Unterschrift Nummer 214", "Meine eigene Kündigung unterschrieben, Kevin sammelt dafür Stimmen, und ich habe mir einen Stift geliehen. Da musste er lachen. Er hat den Zettel abgenommen. Viele dachten wohl, es geht um Freibier, die sind jetzt etwas enttäuscht."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_good_1",
		char: "Kevin",
        title: "Energy-Experiment",
        reqRep: { "Kevin": 10 }, 
        text: "Kevin kommt mit einer knallgrünen, unbeschrifteten Dose in dein Büro. 'Bro, ich hab diesen Energy-Drink im Darknet bestellt. Er heißt 'Nuclear Sludge'. Willst du mal probieren? Ich trau mich nicht als Erster.'",
        opts: [
            { 
                t: "'Klar, gib her.'", 
                rep: { "Kevin": 5 },
                m: 10, l: -15, a: 10, b: 0, 
                r: "Du nimmst einen Schluck. Es schmeckt nach Batterie und saurem Apfel. Dein Herzschlag verdoppelt sich sofort. Kevin staunt: 'Krass, du lebst noch!'",
                d: ["Nuclear Sludge", "Etwas Grünes getrunken, Kevin hatte es im Darknet bestellt und traute sich nicht. Es schmeckt nach Batterie und Apfel. Mein Herz machte sofort zwei Takte auf einmal. Ich habe danach das Lager alphabetisch geordnet, auch die Schrauben."] 
            },
            { 
                t: "'Willst du mich vergiften?'", 
                rep: { "Kevin": -2 },
                m: 2, l: 0, a: -5, b: 0, 
                r: "Kevin schnaubt. 'Feigling.' Er trinkt ihn selbst und zittert danach für 2 Stunden unkontrolliert am Schreibtisch.",
                d: ["Feigling", "Eine grüne Dose ohne Etikett, von Kevin, ich sollte als Erster trinken. Danke, nein. Er hat sie selbst geleert. Zwei Stunden hat er gezittert. In der Zeit hat er alles unterschrieben, was auf seinem Tisch lag, es sieht aus wie ein EKG."] 
            },
            { 
                t: "'Stell ihn dem Chef auf den Tisch.'", 
                rep: { "Kevin": 10, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 5, b: 10, 
                r: "Ihr schleicht euch ins Chefbüro und lasst die Dose dort. Eine Stunde später brüllt der Chef auf dem Flur irgendwas von 'Synergie-Explosion'. Ihr kichert im Serverraum.",
                d: ["Synergie-Explosion", "Mit Kevin eine grüne Dose auf den Schreibtisch vom Chef gestellt, aus dem Darknet, ohne Etikett. Nach einer Stunde hörte man ihn, erst im Flur, dann im Treppenhaus, dann auf dem Dach. Wir saßen im Serverraum und haben uns die Ärmel in den Mund gesteckt."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_good_2",
		char: "Kevin",
        title: "Tinder-Support",
        reqRep: { "Kevin": 30 }, 
        text: "Kevin wirkt verzweifelt. 'Du bist doch weise und so. Mein Tinder-Profil läuft nicht. Ich habe ein Foto von meinem PC-Setup und als Bio: 'Suche Player 2'. Was mache ich falsch?'",
        opts: [
            { 
                t: "'Alles. Du machst alles falsch.'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Kevin ist beleidigt. 'Du verstehst meine Zielgruppe einfach nicht. Echte Gamer-Girls stehen auf sowas!' Er wischt weiter frustriert nach rechts.",
                d: ["Suche Player 2", "Kevins Profil bei Tinder besteht aus einem Foto von seinem Rechner. Er wollte wissen, was er falsch macht. Alles, habe ich gesagt. Ich verstehe seine Zielgruppe nicht. Er wischt jetzt weiter, mit dem Daumen, und der andere hält ein Pflaster."] 
            },
            { 
                t: "'Wir machen ein Profil draus!'", 
                rep: { "Kevin": 15 },
                m: 15, l: 10, a: -10, b: 0, 
                r: "Du nutzt 15 Minuten Arbeitszeit, um ihn im Flur vor einer Pflanze zu fotografieren. 'Schreib rein, dass du gerne kochst', rätst du. Er hat sofort ein Match.",
                d: ["Vor einer Pflanze", "Kevin fotografiert, im Flur, vor dem Ficus, für sein Profil. Er soll schreiben, dass er gerne kocht. Nach vier Minuten hatte er ein Match. Er hat mich dann gefragt, wie man Nudeln macht, und es sich auf den Unterarm geschrieben."] 
            },
            { 
                t: "'Kauf dir Tinder Gold.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Er seufzt. 'Das kostet 30 Euro! Dafür krieg ich einen neuen Skin in Valorant...' Er überlegt ernsthaft. Prioritäten.",
                d: ["30 Euro", "Kevin geraten, für seine Partnersuche Geld auszugeben, 30 Euro, dann sehen ihn mehr Leute. Dafür bekommt er in seinem Spiel ein neues Kostüm. Er hat lange überlegt. Das Kostüm hat einen Umhang."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_bad_1",
		char: "Kevin",
        title: "Die Höllen-Tastatur",
        reqRep: { "Kevin": -10 }, 
        text: "Kevin hat sich eine neue mechanische Tastatur mit blauen Switches gekauft. Jeder Tastenanschlag klingt wie ein Schuss aus einer Kleinkaliberwaffe. *KLACK KLACK KLACK*. Du kannst dich nicht konzentrieren.",
        opts: [
            { 
                t: "Heimlich die Tasten vertauschen", 
                rep: { "Kevin": -10 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "Als er auf Toilette ist, tauschst du 'N' und 'M'. Es dauert 15 Minuten, bis er schreiend aufgibt, weil sein Passwort nicht mehr geht. Wunderschön.",
                d: ["N und M", "Kevins neue Tastatur klingt wie ein Schießstand, da habe ich zwei Tasten vertauscht, als er draußen war. Eine Viertelstunde lang ging sein Passwort nicht. Er hat es am Ende laut vorgelesen, Buchstabe für Buchstabe, es ist 'mama'."] 
            },
            { 
                t: "Aushalten & Kopfhörer aufsetzen", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du versuchst es zu ignorieren, aber das *KLACK KLACK* bohrt sich in dein Gehirn.",
                d: ["KLACK", "Kevin hat eine Tastatur mit blauen Schaltern, und ich habe Kopfhörer aufgesetzt. Man hört sie trotzdem, durch den Tisch. Irgendwann habe ich im Takt getippt. Dann hörte er auf, und ich habe allein weitergemacht."] 
            },
            { 
                t: "'Wirf das Ding weg!'", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Kevin verdreht die Augen. 'Das ist taktisches Feedback! Du hast einfach kein Gefühl für gute Hardware.' Er tippt demonstrativ noch lauter.",
                d: ["Taktisches Feedback", "Kevin gesagt, er soll seine laute Tastatur wegwerfen. Ich habe kein Gefühl für gute Hardware. Er tippt seitdem mit allen zehn Fingern, das konnte er vorher nicht, und bei jedem Satzende sieht er herüber."] 
            }
        ]
    },
    {
        id: "rep_kevin_filler_bad_2",
		char: "Kevin",
        title: "Müll-Abladeplatz",
        reqRep: { "Kevin": -30 }, 
        text: "Du kommst vom Kaffeeholen zurück. Auf deinem Schreibtisch steht ein leerer, klebriger Joghurtbecher und eine Bananenschale. Kevin sitzt zwei Tische weiter, pfeift unschuldig und starrt auf seinen Monitor.",
        opts: [
            { 
                t: "Direkte Konfrontation: Anschreien", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 15, b: 5, 
                r: "Du wirfst ihm den Becher auf den Tisch. 'Ist dein Mülleimer kaputt?!' Der Chef hört es und ermahnt DICH wegen des lauten Tons im Büro.",
                d: ["Wegen des Tons", "Auf meinem Tisch standen ein Joghurtbecher und eine Bananenschale, beides von Kevin, und ich habe es ihm laut zurückgegeben. Ermahnt wurde ich. Der Chef sprach sehr leise mit mir, um es vorzumachen, ich habe nur die Hälfte verstanden."] 
            },
            { 
                t: "Alles wortlos wegräumen", 
                rep: { "Kevin": 5 },
                m: 5, l: -5, a: 10, b: 0, 
                r: "Du wirfst es selbst weg. Kevin feixt im Hintergrund: 'Danke für den Zimmerservice!' Du hast gerade den Rest deines Respekts verloren.",
                d: ["Zimmerservice", "Kevins Joghurtbecher von meinem Schreibtisch geräumt, ohne ein Wort. Er hat sich für den Zimmerservice bedankt. An der Unterseite klebte mein Notizzettel, ich habe die Aufgaben für heute dann aus Kirschresten abgelesen."] 
            },
            { 
                t: "Kommentarlos in seinen Rucksack stecken", 
                rep: { "Kevin": -10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du lässt den Müll heimlich in seiner Tasche verschwinden. Das wird morgen früh beim Auspacken ein sehr böses Erwachen für ihn geben. Perfekte Rache.",
                d: ["In seinen Rucksack", "Kevins Müll liegt jetzt in seinem Rucksack, der Becher und die Schale, er hatte ihn mir auf den Tisch gestellt. Er merkt es erst zu Hause. Ich habe die Schale nach unten getan, unter sein Pausenbrot, und das Brot dann doch daneben."] 
            }
        ]
    },
    // === CHANTAL: THE MARKETING QUEEN  ===
    {
        id: "rep_chantal_story_1",
		char: "Chantal",
        title: "Chantal ohne Filter",
        reqRep: { "Chantal": 60 },
        text: "Chantal steht an der Maschine. Sie sieht fertig aus. Die Maske fällt. 'Boah, diese ganze Fake-Welt hier... alle lächeln, alle lügen. Manchmal will ich einfach schreien. Der Chef will, dass ich seine dumme 'Blockchain-Klobrillen'-Idee als 'Innovation' verkaufe. Ich kann nicht mehr.'",
        opts: [
            { 
                t: "'Nicht mein Problem, Chantal.'", 
                next: "path_chantal_enemy",
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie wird sofort wieder zur eiskalten Marketing-Tante. 'Vergiss, dass ich was gesagt habe. Geh arbeiten, Nerd.' Die Chance auf Freundschaft ist vorbei.",
                d: ["Geh arbeiten, Nerd", "Chantal stand an der Kaffeemaschine und war fertig, der Chef will Klobrillen mit Blockchain, und sie soll das verkaufen. Nicht mein Problem, habe ich gesagt. Sie hat sofort wieder gelächelt. Es ging an wie eine Lampe."] 
            },
            { 
                t: "'Ich helfe dir, die Idee zu killen.'", 
                next: "path_chantal_ally",
                rep: { "Chantal": 15 },
                m: 15, l: 5, a: -10, b: 5, 
                r: "Sie sieht dich überrascht an. 'Echt? Du würdest mir helfen, den Chef auflaufen zu lassen?' Ein böses Grinsen breitet sich auf ihrem Gesicht aus. 'Okay, Partner. Lass uns Krieg spielen.'",
                d: ["Lass uns Krieg spielen", "Der Chef will Klobrillen mit Blockchain, Chantal soll sie bewerben, und ich helfe ihr, das zu verhindern. Sie nannte mich Partner. Dann hat sie böse gegrinst und ihren Kaffee in den Ausguss geschüttet, meinen auch."] 
            },
            { 
                t: "'Ich mache es, dann schuldest du mir was.'", 
                next: "path_chantal_user",
                rep: { "Chantal": 5 },
                m: 5, l: 10, a: 0, b: 5, 
                r: "Chantal schnaubt. 'Typisch. Nichts ist umsonst, was? Na gut. Wenn du mir den Rücken freihältst, sorge ich für dein Budget.' Ein Geschäft unter Wölfen.",
                d: ["Unter Wölfen", "Mit Chantal ein Geschäft gemacht, ich halte ihr den Rücken frei, wegen der Klobrillen mit Blockchain, und sie sorgt für mein Budget. Wir haben uns die Hand gegeben. Ihre war kalt, und in meiner blieb ein bisschen Goldstaub."] 
            }
        ]
    },
    {
        id: "rep_chantal_story_2a",
		char: "Chantal",
        title: "Finale: Die Sabotage",
        reqRep: { "Chantal": 80 },
        reqStory: "path_chantal_ally",
        text: "Chantal kommt in dein Büro. Sie hält ein goldenes Päckchen. 'Es ist vollbracht. Dank deiner technischen 'Expertise' glaubt der Chef, die Klobrillen sind unmöglich zu bauen. Das Projekt ist tot. Wir haben gewonnen.'",
        opts: [
            { 
                t: "Das Geschenk öffnen und den Pakt besiegeln", 
                loot: "golden_stapler", 
                rep: { "Chantal": 20, "Dr. Wichtig": -5 },
                m: 5, l: -20, a: -30, b: -10, 
                r: "Es ist ein massiv vergoldeter Tacker. 'Vom Marketing-Budget abgezweigt', zwinkert sie. 'Niemand legt sich mit uns an.' Du hast jetzt die mächtigste Verbündete der Firma.",
                d: ["Der goldene Tacker", "Die Klobrillen mit Blockchain sind tot, ich habe {since} technische Gründe dafür gefunden. Chantal hat mir einen vergoldeten Tacker gebracht, vom Marketing-Budget. Er ist schwer. Ich habe zur Probe zwei leere Blätter geheftet und sie aufgehoben."] 
            },
            { 
                t: "'War mir ein Vergnügen.'", 
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Chantal nickt. 'Du bist okay, Müller. Echt okay.' Sie behält den Tacker, aber du hast ihren ewigen Respekt.",
                d: ["Echt okay", "Chantal und ich haben dem Chef die Klobrillen ausgeredet. Sie hatte einen goldenen Tacker dabei und hat ihn dann doch behalten. Ich sei okay, sagte sie, echt okay. Man hörte sie im Flur noch tackern, einfach in die Luft."] 
            },
            { 
                t: "'Ich sag dem Chef, dass du gelogen hast.'", 
                rep: { "Chantal": -40, "Dr. Wichtig": 20 },
                m: 10, l: 0, a: 20, b: -30, 
                r: "Chantals Gesicht gefriert. 'Das würdest du nicht wagen.' Doch, würdest du. Der Chef liebt dich dafür, aber du hast dir gerade einen Feind fürs Leben gemacht.",
                d: ["Das würdest du nicht wagen", "Dem Chef verraten, dass Chantal gelogen hat, die Klobrillen hätte man bauen können. Er hat mir die Hand geschüttelt. Mitgelogen hatte ich {since} auch, das fiel ihm nicht ein. Ihr Päckchen mit der goldenen Schleife hat sie wieder mitgenommen."] 
            }
        ]
    },
    {
        id: "rep_chantal_story_2b",
		char: "Chantal",
        title: "Finale: Eine Hand wäscht die andere",
        reqRep: { "Chantal": 70 },
        reqStory: "path_chantal_user",
        text: "Chantal lehnt lässig in deinem Türrahmen. 'So. Die Klobrillen-Kampagne läuft. Es ist peinlich, aber der Chef ist glücklich. Und wie versprochen: Ich habe dein IT-Budget etwas... optimiert.'",
        opts: [
            { 
                t: "Mehr fordern: 'Ich will auch den neuen Bürostuhl.'", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Chantal verdreht die Augen. 'Gierhals. Mal sehen.' Sie geht genervt. Du hast den Bogen vielleicht überspannt.",
                d: ["Gierhals", "Chantal hat mir mein Budget besorgt, wie {since} abgemacht, und ich wollte auch noch den neuen Bürostuhl. Sie hat die Augen verdreht. Im Hinausgehen hat sie meinen alten angesehen, ihn einmal gedreht und gesagt, der sei doch noch gut."] 
            },
            { 
                t: "'Ich will kein schmutziges Geld.'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Dein Pech. Dann kauf ich mir halt neue Schuhe davon.' Sie geht achselzuckend. Deine Integrität ist intakt, der Serverschrank bleibt leer.",
                d: ["Neue Schuhe", "Kein schmutziges Geld genommen, Chantal hätte mein Budget aus der Klobrillen-Kampagne aufgebessert. Sie kauft sich nun Schuhe davon. Im Serverschrank sind vier Fächer leer. Ich habe meine Brotdose in eines gestellt, sie blieb schön kühl."] 
            },
            { 
                t: "'Gute Geschäfte.'", 
                loot: "energy",
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: -5, 
                r: "Sie wirft dir einen Energy Drinks zu. 'Auf die Firma. Wir verstehen uns.' Keine Freundschaft, aber eine solide Partnerschaft.",
                d: ["Auf die Firma", "Chantal wirbt für Klobrillen mit Blockchain, und ich habe dafür Geld im IT-Budget. Darauf haben wir mit einem Energydrink angestoßen. Freunde sind wir nicht. Die Dose hat sie danach abgewischt, wegen der Fingerabdrücke, meine gleich mit."] 
            }
        ]
    },
    {
        id: "rep_chantal_story_2c",
		char: "Chantal",
        title: "Finale: Das Bauernopfer",
        reqRep: { "Chantal": 60 },
        reqStory: "path_chantal_enemy",
        text: "Der Chef poltert herein. 'Müller! Chantal sagt, SIE sind schuld, dass die Klobrillen nicht 'smart' sind! Sie hätten die Schnittstelle blockiert!' Chantal steht grinsend hinter ihm.",
        opts: [
            { 
                t: "'Das Projekt ist Schwachsinn!'", 
                rep: { "Dr. Wichtig": -20 },
                m: 5, l: 0, a: 50, b: 50, 
                r: "Du gehst 'All In'. Der Chef läuft rot an. 'SIE SIND GEFEUERT... fast!' Das war zu viel Wahrheit. Chantal lacht laut.",
                d: ["Sie sind gefeuert, fast", "Der Chef hat mir seine dummen Klobrillen vorgeworfen, Chantal hatte mich angeschwärzt, und ich habe gesagt, was ich davon halte. Er lief rot an. Gefeuert, brüllte er, und dann, nach einer langen Pause, fast. Chantal hat so gelacht, dass sie sich setzen musste."] 
            },
            { 
                t: "'Chantal hat keine Ahnung von Technik.'", 
                rep: { "Dr. Wichtig": 5, "Chantal": -20 },
                m: 15, l: 0, a: 10, b: -10, 
                r: "Du erklärst dem Chef mit Fachbegriffen, warum Chantal lügt. Er nickt verwirrt. 'Hm. Na gut.' Chantal funkelt dich hasserfüllt an. Kriegserklärung angenommen.",
                d: ["Mit Fachbegriffen", "Chantal hat behauptet, ich blockiere die Klobrillen vom Chef. Ich habe ihm erklärt, warum das nicht stimmt, mit elf Abkürzungen. Zwei davon gibt es. Er hat genickt, und sie hat mich angesehen, als würde sie sich mein Gesicht einprägen."] 
            },
            { 
                t: "'Ja, tut mir leid.'", 
                rep: { "Dr. Wichtig": -10, "Chantal": 10 },
                m: 5, l: 5, a: 15, b: 20, 
                r: "Du lässt es auf dich sitzen, um Ruhe zu haben. Chantal zwinkert dir zu: 'Brav.' Du hasst dich selbst dafür.",
                d: ["Brav", "Die Schuld an den Klobrillen auf mich genommen, Chantal hatte es dem Chef so erzählt, und ich wollte meine Ruhe. 'Brav', hat sie gesagt und gezwinkert. Ich habe Ruhe. Es ist eine sehr stille Art von Ruhe."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_1",
		char: "Chantal",
        title: "Der Filter-Notfall",
        reqRep: { "Chantal": 20 },
        text: "Chantal stürmt an deinen Schreibtisch. Sie hält ihr Tablet wie einen Spiegel. 'Müller! Notfall! Mein Bild im Teams-Meeting sieht total fahl aus. Das Licht hier ist Neon-Hölle! Kannst du mir einen 'Glow-Up'-Filter fest in die Webcam programmieren? Ich hab gleich Call mit New York!'",
        opts: [
            { 
                t: "'Du brauchst keinen Filter.'", 
                next: "path_chantal_flatter",
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Sie hält inne und prüft ihr Spiegelbild. 'Echt? Meinst du? ... Stimmt, eigentlich hast du Recht. Natural Beauty und so.' Sie geht strahlend weg. Problem durch Schmeichelei gelöst.",
                d: ["Natural Beauty", "Chantal wollte einen Glow-Up-Filter in die Webcam, vor einem Call mit New York. Sie braucht keinen, habe ich gesagt. Sie hat im dunklen Tablet nachgesehen und fand das auch. Ich habe danach selbst hineingesehen. Mit mir hat es nichts gemacht."] 
            },
            { 
                t: "'Ich installiere Snap Camera.'", 
                next: "path_chantal_gadget",
                rep: { "Chantal": 5 },
                m: 15, l: -5, a: 5, b: 5, 
                r: "Du richtest ihr eine virtuelle Kamera ein. Sie kann jetzt als Kartoffel oder mit Hundeohren ins Meeting. 'OMG! Du bist ein Zauberer!' Sie kichert und rennt los.",
                d: ["Als Kartoffel", "Chantal hat jetzt eine Kamera, mit der sie als Kartoffel in ein Meeting gehen kann. Oder mit Hundeohren. Sie nannte mich einen Zauberer. In New York saßen gleich neun ernste Leute, und man hörte durch die Wand, wie die Kartoffel sie begrüßt hat."] 
            },
            { 
                t: "'Kleb einen Post-it über die Linse.'", 
                next: "path_chantal_tape",
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: -5, b: 10, 
                r: "'Hä? Dann sieht man mich doch gar nicht?' Sie guckt verwirrt. 'Du hast ja keine Ahnung von Personal Branding.' Sie zieht beleidigt ab.",
                d: ["Personal Branding", "Einen Zettel über die Linse kleben, das war mein Rat, Chantal fand sich in der Kamera zu blass. Dann sehe man sie ja nicht. Ich habe keine Ahnung von Personal Branding. Den Zettel hat sie trotzdem mitgenommen, den ganzen Block."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_2a",
		char: "Chantal",
        title: "Health Food",
        reqRep: { "Chantal": 40 },
        reqStory: "path_chantal_flatter",
        text: "Chantal kommt mit zwei Bechern vorbei. 'Hey! Hier ist ein 'Green-Detox-Matcha-Latte' für dich. Wegen neulich. Du hattest Recht, mein Teint war super im Call. New York war begeistert.'",
        opts: [
            { 
                t: "'Ist das Bio?'", 
                rep: { "Chantal": 5 },
                m: 10, l: 10, a: -10, b: 5, 
                r: "'Natürlich! Handgepflückt bei Mondschein!' Ihr redet 10 Minuten über Superfoods. Du arbeitest nicht, aber dein Social-Score steigt.",
                d: ["Bei Mondschein", "Zehn Minuten mit Chantal über grünes Pulver geredet, es wird mit der Hand gepflückt, nachts. Ob es Bio ist, hatte ich gefragt. Mehr war es nicht. Sie hat mir am Ende eine Liste mit Samen geschickt, der dritte ist für Kanarienvögel."] 
            },
            { 
                t: "Annehmen & tapfer trinken", 
                loot: "energy",
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Es schmeckt nach Wiese und Algen. Aber Chantal lächelt erwartungsvoll. 'Mmmh, gesund!', lügst du. Du fühlst dich seltsam energiegeladen.",
                d: ["Nach Wiese", "Chantal hat mir einen grünen Latte gebracht, weil ich {since} gesagt habe, sie brauche keinen Filter. Er schmeckt nach Wiese, mit Algen. 'Gesund', habe ich gesagt. Ich bin danach sehr wach gewesen und habe an meinem Unterarm nachgesehen, ob er grün wird."] 
            },
            { 
                t: "'Lieber Kaffee.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Chantal winkt beleidigt ab. 'Selbst schuld. Dann kriegt ihn der Hund.' Sie geht weiter. Du bleibst bei deiner schwarzen Plörre.",
                d: ["Der Hund kriegt ihn", "Chantals Matcha-Latte abgelehnt und bei meinem Kaffee geblieben. Dann bekommt ihn eben der Hund, hat sie gesagt. Ich wusste nicht, dass sie einen hat. Er heißt Kurkuma, sie hat mir vier Fotos gezeigt."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_2b",
		char: "Chantal",
        title: "Das Unboxing",
        reqRep: { "Chantal": 40 },
        reqStory: "path_chantal_gadget",
        text: "Chantal wirft dir ein Paket auf den Tisch. 'Du bist doch so ein Tech-Nerd. Ich hab mir diese 'Smart-Water-Bottle' bestellt, die leuchtet, wenn ich trinken muss. Aber die App nervt. Willst du sie haben? Ich trink einfach wieder aus dem Glas.'",
        opts: [
            { 
                t: "'Hast du auch Donuts?'", 
                loot: "donut",
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Die Flasche behalt mal, aber ich nehme den Donut, den du da hast.' Chantal lacht. 'Deal. Du bist echt verfressen.'",
                d: ["Verfressen", "Chantal wollte mir eine Trinkflasche schenken, die leuchtet, wenn man Durst haben soll. Ich habe um ihren Donut gebeten. Den bekam ich. Die Flasche leuchtete in ihrer Handtasche noch, als sie den Flur hinunterging, sie hat sie angezischt."] 
            },
            { 
                t: "Geschenk annehmen", 
                rep: { "Chantal": 5 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Cool, danke.' Es ist eine 80€ Wasserflasche. Du hackst die Firmware und stellst das Leuchten auf 'Matrix-Grün'. Ein nettes Spielzeug, was nach wenigen Minuten kaputt gegangen ist...",
                d: ["Matrix-Grün", "Chantals smarte Wasserflasche geschenkt bekommen, 80 Euro, und die Firmware geändert, sie leuchtete dann grün. Schön war das. Nach ein paar Minuten ging sie aus. Es war Wasser hineingelaufen, damit hatten sie nicht gerechnet."] 
            },
            { 
                t: "'Elektroschrott.'", 
                rep: { "Chantal": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Pff. Dann werf ich sie halt weg.' Sie geht. Du hast gerade 80€ Hardware verschmäht, aber deinen Stolz gewahrt.",
                d: ["Elektroschrott", "Eine leuchtende Wasserflasche abgelehnt, von Chantal, sie hat 80 Euro gekostet. Elektroschrott, habe ich gesagt. Sie hat sie weggeworfen. Aus dem Papierkorb im Flur blinkt es nun alle zwanzig Minuten, und zwei Leute haben daraufhin etwas getrunken."] 
            }
        ]
    },
    {
        id: "rep_chantal_simple_good_2c",
		char: "Chantal",
        title: "Der Klebeband-Fail",
        reqRep: { "Chantal": 30 },
        reqStory: "path_chantal_tape",
        text: "Chantal steht wieder da. Auf ihrer Webcam klebt ein riesiges Stück Panzertape. 'Also ich hab das gemacht, was du gesagt hast. Aber jetzt sagen die im Meeting, mein Bild ist schwarz. Verarschen die mich? Ist das Mobbing?'",
        opts: [
            { 
                t: "Ihr ins Gesicht lachen", 
                rep: { "Chantal": -15 },
                m: 2, l: 0, a: -10, b: 0, 
                r: "Du lachst ihr ins Gesicht. 'Ich hasse die IT', murmelt sie und geht. Das war's mit der Freundschaft.",
                d: ["Ins Gesicht gelacht", "Chantal hatte Panzertape über der Webcam, weil ich ihr {since} einen Zettel empfohlen habe, und wunderte sich, dass man sie nicht sieht. Ich habe gelacht. Zu lange. Sie hasst die IT, sagte sie, und das Tape klebte ihr dabei am Ellbogen."] 
            },
            { 
                t: "Aufklären & Tape entfernen", 
                rep: { "Chantal": 5 },
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du ziehst das Tape ab. Das Bild ist wieder da. Chantal staunt: 'Oh! Es lag am Licht, oder? Danke Müller!' Sie kapiert es einfach nicht.",
                d: ["Es lag am Licht", "Das Panzertape von Chantals Kamera gezogen, da war das Bild wieder da. Es habe am Licht gelegen, meint sie. Ich habe genickt. Am Rand der Linse klebt noch etwas, sie hat jetzt in jedem Meeting einen kleinen Bart."] 
            },
            { 
                t: "'Die Leitung ist kaputt.'", 
                rep: { "Chantal": -5 },
                m: 5, l: 10, a: -5, b: 10, 
                r: "'Wusste ich es doch! Scheiß Internet!' Sie rennt raus, um den Provider anzuschreien. Du hast deine Ruhe, aber ein Monster geschaffen.",
                d: ["Die Leitung ist kaputt", "Es liegt an der Leitung, habe ich Chantal gesagt, ihre Kamera war mit Panzertape zugeklebt. Sie hat beim Anbieter angerufen und geschrien. Eine Stunde. Der Mann hat sich entschuldigt und ihr drei Monate gutgeschrieben."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_1",
		char: "Chantal",
        title: "Die Insta-Story",
        reqRep: { "Chantal": -20 },
        text: "Chantal steht unangekündigt in deinem Büro und filmt mit dem Handy. 'Und hier, meine Lieben, ist die Höhle der IT-Goblins! Es riecht hier nach Verzweiflung und kaltem Pizza-Rand. Sag mal Hallo zu meinen Followern!' Sie hält dir die Kamera direkt ins Gesicht.",
        opts: [
            { 
                t: "'Peace, Leute!'", 
                next: "path_chantal_sellout",
                rep: { "Chantal": 15, "Dr. Wichtig": -10 },
                m: 5, l: 10, a: 15, b: 10, 
                r: "Du zwingst dich zu einem Grinsen und machst das Peace-Zeichen. Chantal quietscht: 'OMG, der Goblin ist zahm! #OfficePet'. Du stirbst innerlich.",
                d: ["Der Goblin ist zahm", "Chantal hat in meinem Büro gefilmt, es riecht dort nach Pizza, sagt sie ihren Leuten, und ich habe gegrinst und zwei Finger gehoben. Jetzt bin ich ein zahmer Goblin. Ich habe am Pullover gerochen. Es war Salami."] 
            },
            { 
                t: "Handy wegschlagen", 
                next: "path_chantal_glitter",
                rep: { "Chantal": -15 },
                m: 5, l: -5, a: 20, b: 5, 
                r: "Du schlägst reflexartig nach dem Handy. Sie zieht es weg. 'HILFE! GEWALT!' Das Video bricht ab, aber sie funkelt dich böse an. 'Das wirst du bereuen, du Freak.'",
                d: ["Hilfe, Gewalt", "Nach Chantals Handy geschlagen, sie hielt es mir ins Gesicht, für ihre Follower. Getroffen habe ich die Lampe. Das Video hört mittendrin auf, man sieht nur noch meine Hand, sie ist sehr groß und kommt näher."] 
            },
            { 
                t: "WLAN für ihr Handy sperren", 
                next: "path_chantal_offline",
                rep: { "Chantal": -10 },
                m: 5, l: 5, a: -15, b: 0, 
                r: "Du tippst schnell einen Befehl. Ihr Live-Stream friert ein. 'Hä? Kein Netz? MÜLLER?!' Du grinst nur zufrieden und drehst dich weg. Das Grinsen hält bis Feierabend.",
                d: ["Kein Netz", "Chantal das WLAN genommen, mit einer Zeile, sie sendete gerade live aus meinem Büro. Ihr Bild blieb stehen, mit offenem Mund. Sie rief nach mir, dabei saß ich davor. Ich habe mich zum Monitor gedreht und mein Spiegelbild angegrinst."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_2a",
		char: "Chantal",
        title: "Der Glitzer-Anschlag",
        reqRep: { "Chantal": -40 },
        reqStory: "path_chantal_glitter",
        text: "Nach der Pause glitzert dein Arbeitsplatz: Tastatur, Maus, Stuhl... alles bedeckt mit feinem, pinkem Glitzerstaub. Ein Zettel mit Kussmund liegt dabei: 'Für mehr Sparkle in deinem tristen Leben! xoxo'.",
        opts: [
            { 
                t: "Beim Chef melden", 
                rep: { "Chantal": -2 , "Dr. Wichtig": -2 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "Der Chef lacht nur. 'Ach komm, ein bisschen Farbe tut hier gut!' Er nimmt Chantal in Schutz. Du stehst als humorlose Spaßbremse da.",
                d: ["Ein bisschen Farbe", "Auf meinem ganzen Arbeitsplatz liegt rosa Glitzer, das war Chantal, und ich habe es dem Chef gemeldet. Er fand es freundlich. Auf seinem Ärmel war dann auch etwas davon. Ich habe nichts gesagt, er hatte gleich eine Beerdigung."] 
            },
            { 
                t: "Rache mit Panzertape", 
                req: "tape", 
                rep: { "Chantal": -15 },
                m: 10, l: -5, a: -20, b: 0, 
                r: "Gleiches mit Gleichem. Du schleichst zu ihrem Büro und klebst ihren Tacker und ihre Kaffeetasse am Tisch fest. Der Glitzer geht nie wieder weg, aber das Tape auch nicht.",
                d: ["Für immer verklebt", "Chantal hat mir Glitzer auf den Tisch gestreut, da habe ich ihren Tacker und ihre Tasse mit Panzertape am Tisch befestigt. In der Tasse war noch Tee. Sie muss ihn jetzt mit dem Strohhalm trinken, und auf dem Tape glitzert es, das war ich."] 
            },
            { 
                t: "Alles in den Müll werfen", 
                rep: { "Chantal": -5 },
                m: 15, l: -10, a: 30, b: 0, 
                r: "Du wirfst Tastatur und Maus weg und holst Ersatz aus dem Lager. Du findest noch Wochen später Glitzer in deinen Augenbrauen. Deine Wut ist grenzenlos.",
                d: ["In den Augenbrauen", "Tastatur und Maus weggeworfen, sie waren rosa von Chantals Glitzer, und neue aus dem Lager geholt. Den Zettel mit dem Kussmund auch. Ich habe mir das Gesicht gewaschen, dreimal. Beim Stirnrunzeln rieselt es noch."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_2b",
		char: "Chantal",
        title: "Digitaler Gegenangriff",
        reqRep: { "Chantal": -40 },
        reqStory: "path_chantal_offline",
        text: "Chantal hat Rache genommen. Sie hat deine E-Mail beim Newsletter 'Tägliche Katzen-Fakten' und 'Yoga für Senioren' angemeldet. Dein Postfach quillt über. Außerdem hat sie im Intranet gepostet, dass du PC-Probleme heute nur gegen Schokolade löst.",
        opts: [
            { 
                t: "Zur Vergeltung ihre E-Mails umleiten", 
                rep: { "Chantal": -20 },
                m: 10, l: 0, a: -10, b: -10, 
                r: "Du leitest alle Mails von 'Zalando' und 'Douglas' an den Chef weiter. Das ist böse. Chantal wird bald ein sehr unangenehmes Gespräch haben.",
                d: ["Umgeleitet", "Ich bekomme jetzt tägliche Katzen-Fakten, das war Chantal, wegen des WLANs, das ich ihr {since} gesperrt habe. Dafür gehen ihre Schuhbestellungen an den Chef. Er hat schon auf eine geantwortet und um eine Größe kleiner gebeten."] 
            },
            { 
                t: "Schild aufstellen: 'KEINE SCHOKOLADE!'", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du schreibst ein wütendes Schild an deine Tür. Die Kollegen sind enttäuscht. Dein Ruf als Griesgram ist zementiert.",
                d: ["Keine Schokolade", "Chantal hat im Intranet geschrieben, dass ich heute nur gegen Schokolade helfe. Ich habe ein Schild an die Tür gehängt. Drei Leute standen schon davor, mit Tafeln, und haben sie wieder eingesteckt, eine davon war Nougat."] 
            },
            { 
                t: "Spam-Filter konfigurieren", 
                m: 20, l: -5, a: 20, b: 0, 
                r: "Du brauchst 20 Minuten, um die Newsletter zu blockieren. Nervig, aber machbar. Chantal grinst dich im Flur an.",
                d: ["Yoga für Senioren", "Zwanzig Minuten lang Newsletter blockiert, Chantal hat mich überall angemeldet, bei den Katzen und beim Yoga für Senioren. Eine Übung habe ich vorher noch gemacht, die mit dem Nacken. Den Kopf habe ich seitdem nicht mehr ganz zurückgedreht."] 
            }
        ]
    },
    {
        id: "rep_chantal_bad_2c",
		char: "Chantal",
        title: "Der virale Cringe",
        reqStory: "path_chantal_sellout",
        text: "Chantal stürmt begeistert rein. 'Müller! Dein Peace-Zeichen hat 500 Likes! Die Leute lieben den 'Grumpy Cat'-Vibe! Komm, wir machen jetzt einen TikTok-Tanz zu 'Savage Love'! Der Chef guckt auch zu!'",
        opts: [
            { 
                t: "'Nur gegen Budget-Erhöhung.'", 
                rep: { "Chantal": 5, "Dr. Wichtig": 5 },
                m: 10, l: 5, a: 10, b: 5, 
                r: "Du verhandelst hart. Ein Tanz gegen einen neuen Monitor. Chantal zahlt aus ihrem Budget. Du hast deine Seele verkauft, aber der neue Monitor hat 4K.",
                d: ["Ein Tanz, ein Monitor", "Mein Peace-Zeichen hat 500 Likes, und Chantal wollte tanzen. Nur gegen einen Monitor, habe ich gesagt. Sie zahlt. Ich habe jetzt 4K und sehe darauf sehr genau, wie ich tanze, es läuft in einer Schleife, 15 Sekunden."] 
            },
            { 
                t: "Mitmachen und tanzen, Würde ade", 
                rep: { "Chantal": 20, "Dr. Wichtig": -15 },
                m: 15, l: 10, a: 30, b: 20, 
                r: "Du tanzt steif wie ein Roboter. Chantal jubelt. Der Chef schüttelt im Hintergrund den Kopf: 'Ich zahle Sie nicht fürs Wackeln, Müller.' Dein Ruf als seriöser Admin ist vernichtet, aber Chantal liebt dich.",
                d: ["Fürs Wackeln", "Mit Chantal einen TikTok-Tanz gemacht, wegen eines Goblins, der ich bin. Sie hat gejubelt. Der Chef sah zu und sagte, er bezahle mich nicht fürs Wackeln. Meine Hüfte knackt seither, man hört es auf dem Video, sie hält es für den Beat."] 
            },
            { 
                t: "'Genug ist genug.'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Och nööö, sei kein Spielverderber!' Sie schmollt und geht. Dein Internet-Fame war nur von kurzer Dauer.",
                d: ["Kein Tanz", "Nein, habe ich gesagt, Chantal wollte mit mir tanzen, für das Internet. 500 Leute mochten mich. Nach einer Stunde waren es 480. Ich habe mich dabei erwischt, wie ich auf 'aktualisieren' drücke."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_1",
		char: "Chantal",
        title: "Der Shitstorm",
        reqRep: { "Chantal": -60 },
        text: "Am Morgen hängen überall Plakate mit einem unvorteilhaften Foto von dir (du isst Döner mit offenem Mund). Darunter steht in pinker Schrift: 'IT blockiert Innovation! #Bremser #Boomer #SadVibes'. Chantal steht daneben und filmt deine Reaktion live für Insta.",
        opts: [
            { 
                t: "Die Plakate wutentbrannt abreißen", 
                next: "path_chantal_war",
                rep: { "Chantal": -15 },
                m: 5, l: -5, a: 20, b: 5, 
                r: "Du reißt die Zettel wütend von der Wand. Chantal zoomt auf dein rotes Gesicht. 'Seht ihr die Gewalt? Die toxische Männlichkeit?' Sie hat Content. Du hast Wut.",
                d: ["Mit offenem Mund", "Plakate abgerissen, vor Chantals Kamera, sie hingen im ganzen Haus, darauf esse ich Döner. Sie wollte mein rotes Gesicht. Eines hing in der Kantine über der Theke, dort hat jemand 'Heute mit Soße' daruntergeschrieben."] 
            },
            { 
                t: "Ihren Account 'versehentlich' sperren", 
                next: "path_chantal_ban",
                req: "admin_pw", 
                rep: { "Chantal": -20 },
                m: 10, l: -5, a: -5, b: 10, 
                r: "Zurück am Platz deaktivierst du ihren AD-User wegen 'Verdacht auf Bot-Netzwerk'. Chantal kreischt im Flur auf: 'Mein Zugriff?!'. Der Krieg verlagert sich ins Digitale.",
                d: ["Verdacht auf Bot-Netzwerk", "Chantal plakatiert gegen mich, mit Döner und rosa Schrift, und ich habe ihr Konto gesperrt, aus Versehen. Ihren Schrei hat man in zwei Stockwerken gehört. Ich habe den Vorgang ordentlich begründet, das Formular hatte dafür ein Feld."] 
            },
            { 
                t: "Eine Live-Entschuldigung streamen", 
                next: "path_chantal_makeover",
                rep: { "Chantal": 15, "Dr. Wichtig": -5 }, 
                m: 5, l: 5, a: 20, b: 5, 
                r: "Du schaust in ihre Kamera und sagst: 'Ich war ein Bremser. Chantal hat Recht.' Chantal ist perplex, dann begeistert. 'Oh wow! Einsicht! #CharacterArc'.",
                d: ["Ich war ein Bremser", "Mich live bei Chantals Followern entschuldigt, hinter mir ein Plakat, auf dem ich Döner esse. Sie war so überrascht, dass sie vergaß, böse zu sein. Einsicht, hat sie gesagt. Ich habe dann noch gewinkt, da war die Übertragung schon aus."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_2a",
		char: "Chantal",
        title: "Das Tribunal",
        reqRep: { "Chantal": -70 },
        reqStory: "path_chantal_war",
        text: "Die Kantine ist voll. Chantal steht auf einem Tisch und hält eine Brandrede gegen dich. Genau in diesem Moment betritt Dr. Wichtig den Raum. Er sieht Chantal auf dem Tisch und läuft rot an. 'FRAU CHANTAL! RUNTER DA! SIND WIR HIER IM ZOO?!'",
        opts: [
            { 
                t: "'Jawohl, Chef! Sag es ihr!'", 
                rep: { "Chantal": -30, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -20, b: 0, 
                r: "Du bleibst sitzen und genießt die Show. Der Chef faltet Chantal zusammen. Sie rennt weinend raus und wirft dir einen Blick zu, der töten könnte. Das war der totale Krieg.",
                d: ["Sind wir hier im Zoo", "Chantal hielt in der Kantine eine Rede gegen mich, auf einem Tisch, und dann kam der Chef herein. Ich habe ihm recht gegeben. Sie ist weinend hinaus. Auf dem Tisch waren noch ihre Abdrücke, zwei Absätze, genau in meinem Kartoffelbrei."] 
            },
            { 
                t: "Den Chef anlügen und sie decken", 
                rep: { "Chantal": 40, "Dr. Wichtig": -20 },
                m: 10, l: 0, a: 10, b: 20, 
                r: "Du springst auf: 'Halt, Chef! Das war meine Idee! Eine... äh... agile Stand-Up-Übung!' Der Chef starrt dich an. 'Müller, Sie sind ein Idiot.' Er geht kopfschüttelnd. Chantal bekommt den Mund nicht mehr zu. 'Du hast mich gerettet? Warum?'",
                d: ["Agile Stand-Up-Übung", "Chantal stand auf einem Kantinentisch und redete gegen mich, und als der Chef sie anschrie, habe ich gesagt, das sei meine Idee. Eine Stand-Up-Übung. Ich bin ein Idiot, sagt er. Ich habe ihr dann die Hand gereicht, der Tisch hat gewackelt."] 
            },
            { 
                t: "Einfach gehen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du verlässt den Raum. Nicht dein Zirkus, nicht deine Affen.",
                d: ["Nicht mein Zirkus", "Aus der Kantine gegangen, Chantal hielt dort auf einem Tisch eine Rede gegen mich, und der Chef brüllte sie an. Mein Tablett habe ich mitgenommen. Ich habe auf der Treppe gegessen, man verstand auch dort noch fast alles."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_2b",
		char: "Chantal",
        title: "Der Marketing-Blackout",
        reqRep: { "Chantal": -70 },
        reqStory: "path_chantal_ban",
        text: "Chantal steht heulend vor dem Chefbüro. 'Ich kann nicht posten! Unsere Kampagne stirbt!' Der Chef kommt zu dir: 'Müller! Warum geht das Marketing-Netz nicht? Wenn das Ihr Fehler ist, rollen Köpfe!'",
        opts: [
            { 
                t: "'Mein Fehler, Chef. Falsche Config.'", 
                rep: { "Chantal": 35, "Dr. Wichtig": -15 },
                m: 5, l: -5, a: 10, b: 30, 
                r: "Du nimmst die Schuld auf dich. Der Chef brüllt: 'Unfähig!'. Du entsperrst ihren Account. Chantal kommt später zu dir, mit verweinten Augen: 'Danke. Ich dachte, ich fliege raus.' Frieden.",
                d: ["Falsche Config", "Chantal konnte nichts mehr posten, weil ich {since} ihr Konto gesperrt habe, und stand heulend vor dem Chef. Mein Fehler, habe ich gesagt. Er hat gebrüllt. Später kam sie zu mir und hat sich bedankt. Ich habe ihr ein Taschentuch gegeben, es war das Brillenputztuch."] 
            },
            { 
                t: "Mit technischem Bla-Bla ablenken", 
                m: 10, l: 0, a: 0, b: 10, 
                r: "Du redest über DNS-Propagation. Keiner versteht was. Der Account 'geht plötzlich wieder'. Der Konflikt schwelt weiter.",
                d: ["DNS-Propagation", "Dem Chef erklärt, warum im Marketing nichts geht, es sind die DNS-Server, das breitet sich aus. Dabei habe ich unter dem Tisch Chantals Konto freigeschaltet. Es ging dann plötzlich wieder. Sie hat auf meine Hand gesehen, nicht auf mein Gesicht."] 
            },
            { 
                t: "'Chantal hat wohl einen Virus geladen.'", 
                rep: { "Chantal": -30, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -10, b: -5, 
                r: "Du schiebst ihr die Schuld in die Schuhe. 'User Error.' Der Chef glaubt dir. Chantal bekommt Schreibverbot. Sie sieht dich lange an. Du öffnest dein Ticket-System.",
                d: ["User Error", "Chantals Konto war gesperrt, von mir, und dem Chef habe ich gesagt, sie habe sich einen Virus geladen. Sie darf jetzt nichts mehr posten. Sie sah mich lange an. Ich habe ein Ticket geöffnet, irgendeins, und eine Weile die Überschrift gelesen."] 
            }
        ]
    },
    {
        id: "rep_chantal_nemesis_2c",
		char: "Chantal",
        title: "Projekt: Glow-Up",
        reqRep: { "Chantal": -50 },
        reqStory: "path_chantal_makeover",
        text: "Chantal taucht in deinem Büro auf. Sie ist nicht mehr feindselig, sondern... mitleidig. 'Okay, da du dich benimmst... wir müssen an deinem Image arbeiten. Zieh das an.' Sie wirft dir ein pinkes Polo-Shirt mit der Aufschrift 'Team Love' zu.",
        opts: [
            { 
                t: "'Das geht zu weit.'", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Pff. Dann bleib halt hässlich.' Sie nimmt das Shirt und geht. Der Waffenstillstand ist brüchig.",
                d: ["Bleib halt hässlich", "Chantal wollte an meinem Image arbeiten, mit einem rosa Polohemd, 'Team Love' steht vorn darauf. Das ging mir zu weit. Dann soll ich eben hässlich bleiben. Sie hat das Hemd sehr ordentlich zusammengelegt, die Schrift nach oben."] 
            },
            { 
                t: "'Nur freitags.'", 
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Ein Kompromiss. Sie akzeptiert huldvoll. 'Okay. Casual Friday gehört mir.' Du hast Zeit gewonnen.",
                d: ["Casual Friday", "Mit Chantal ausgehandelt, dass ich das rosa Hemd nur freitags trage. 'Team Love'. Sie hat gnädig genickt und es mir über die Stuhllehne gehängt. Jetzt sitzt da den ganzen Tag jemand hinter mir, in Rosa, ohne Kopf."] 
            },
            { 
                t: "Das Ding widerstandslos anziehen", 
                rep: { "Chantal": 25 },
                m: 5, l: 10, a: 30, b: 0, 
                r: "Du ziehst es an. Es spannt am Bauch. Chantal klatscht: 'Slay! Du bist jetzt unser Maskottchen!' Sie postet ein Selfie mit euch beiden. #BFF",
                d: ["Wir haben ein Maskottchen", "Ein rosa Polohemd angezogen, 'Team Love', Chantal arbeitet an meinem Image. Am Bauch spannt es. Sie hat ein Selfie von uns beiden gemacht. Beim Ausziehen bin ich steckengeblieben, und Holger hat gefragt, wer da drin ist."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_good_1",
		char: "Chantal",
        title: "Excel für Influencer",
        reqRep: { "Chantal": 10 }, 
        text: "Chantal steht mit ihrem MacBook vor dir. 'Müller, du sprichst doch fließend Nerd. Wie mache ich, dass diese Zelle hier rot wird, wenn das Budget für vegane Snacks überschritten ist? Das muss poppen!'",
        opts: [
            { 
                t: "Bedingte Formatierung einrichten", 
                rep: { "Chantal": 10 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du stellst die Formatierung ein. Chantal klatscht in die Hände. 'OMG, es ist Magic! Du hast meinen Tag gerettet!' Sie geht glücklich davon.",
                d: ["Es muss poppen", "Chantal in ihrer Tabelle eine Zelle rot werden lassen, sobald das Geld für vegane Snacks überschritten ist. Sie hat geklatscht. Die Zelle war sofort rot. Sie hat dann den Betrag geändert, bis sie wieder weiß war, und ist zufrieden gegangen."] 
            },
            { 
                t: "'Kauf dir einen roten Stift.'", 
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie zieht eine Schnute. 'Immer so hilfsbereit, die IT. Dann frage ich halt den Werkstudenten.' Chance auf Pluspunkte verpasst.",
                d: ["Ein roter Stift", "Eine Zelle, die von allein rot wird, das wollte Chantal. Dafür gibt es Stifte, habe ich gesagt. Jetzt fragt sie den Werkstudenten. Man hört die beiden lachen. Der Werkstudent war einmal meiner."] 
            },
            { 
                t: "'Schau her, so geht das...'", 
                rep: { "Chantal": 5 },
                m: 15, l: -5, a: 5, b: 0, 
                r: "Du versuchst, es ihr zu erklären. Sie schaltet nach 10 Sekunden mental ab und nickt nur noch. 'Ja, ja, mach einfach.' Immerhin hat sie sich bedankt.",
                d: ["Bedingte Formatierung", "Chantal bedingte Formatierung erklärt, von vorn, mit Beispielen. Nach zehn Sekunden war sie weg, nur ihr Kopf hat noch genickt. Ich habe zu Ende erklärt. Holger hat es sich mitgeschrieben, er sagt, endlich habe er es verstanden."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_good_2",
		char: "Chantal",
        title: "Der Outfit-Check",
        reqRep: { "Chantal": 30 }, 
        text: "Chantal mustert dich von oben bis unten. 'Wir haben gleich Kundentermin im Haus. Das T-Shirt mit dem 'There is no Place like 127.0.0.1'-Spruch... ist das Ironie oder dein Ernst? Du brauchst ein Upgrade.'",
        opts: [
            { 
                t: "'Hast du was Besseres?'", 
                rep: { "Chantal": 15 },
                m: 10, l: 5, a: 5, b: 5, 
                r: "Sie strahlt, wühlt in einer Kiste und wirft dir ein viel zu enges 'GlobalCorp Innovator'-Polo zu. Du siehst schrecklich aus, aber sie ist glücklich.",
                d: ["GlobalCorp Innovator", "Mein T-Shirt war Chantal für den Kundentermin nicht fein genug, und ich habe ein Polohemd bekommen, 'GlobalCorp Innovator', viel zu eng. Ich atme oben. Die Kunden haben mich gegrüßt. Einer wollte wissen, was ich innoviere, und da ging ein Knopf ab."] 
            },
            { 
                t: "'Meine Kleidung, meine Sache.'", 
                rep: { "Chantal": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie hebt abwehrend die Hände. 'War ja nur ein Tipp. Don't shoot the messenger.' Sie trippelt kopfschüttelnd davon.",
                d: ["Meine Kleidung", "Auf meinem T-Shirt steht, dass es nirgends so schön ist wie auf 127.0.0.1, und Chantal wollte, dass ich es wechsle. Ich habe es anbehalten. Vom Kunden hat es einer verstanden. Er hat die Jacke aufgemacht, er trug dasselbe."] 
            },
            { 
                t: "'Das ist High-Fashion!'", 
                rep: { "Chantal": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Sie lacht. 'Okay, wenigstens stehst du zu deinem Cringe. Bleib einfach hinter dem Server-Schrank, wenn die Kunden kommen.'",
                d: ["Hinter dem Server-Schrank", "Chantal erklärt, mein T-Shirt sei High Fashion. Sie hat gelacht. Ich soll hinter dem Server-Schrank bleiben, solange die Kunden da sind. Das ist mein Platz, ich wäre sowieso dort gewesen, aber jetzt habe ich dabei die Luft angehalten."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_bad_1",
		char: "Chantal",
        title: "Hardware-Ästhetik",
        reqRep: { "Chantal": -10 }, 
        text: "Chantal steht genervt vor deinem Tisch. 'Dieser schwarze Kasten unter meinem Schreibtisch... der Rechner. Der ruiniert das Feng-Shui. Kannst du den nicht weiß ansprühen? Oder gegen einen iMac tauschen?'",
        opts: [
            { 
                t: "Den PC untern Tisch schieben", 
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du kriechst unter ihren Tisch und schiebst den Tower ganz nach hinten ins Eck. 'Aus den Augen, aus dem Sinn.' Sie ist mäßig zufrieden.",
                d: ["Aus den Augen", "Chantals Rechner verdirbt ihr das Feng-Shui, da habe ich ihn ganz hinten in die Ecke geschoben, auf Knien. Dort lag ein Salzstein. Sie sagt, der muss da sein. Ich habe ihn wieder zurückgelegt, mit der Spitze nach Osten, so wie er lag."] 
            },
            { 
                t: "'Das ist ein Firmen-PC, kein Deko-Objekt.'", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Boah, bist du unkreativ', mault sie. 'Dann kleb ich da halt Glitzersteine drauf.' (Bitte nicht...)",
                d: ["Glitzersteine", "Ein Firmenrechner in Weiß, oder gleich ein iMac: Nein, habe ich Chantal gesagt. Dann klebt sie eben Glitzersteine darauf. Sie hat auch schon welche. Sie kleben auf den Lüftungsschlitzen, in Form eines Herzens."] 
            },
            { 
                t: "Ignorieren und weiterarbeiten", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du tust so, als hättest du sie nicht gehört. Sie steht noch eine Minute schnaubend da und stöckelt dann wütend davon.",
                d: ["Nichts gehört", "Chantal stand vor meinem Tisch, es ging um die Farbe von ihrem Rechner, und ich habe so getan, als hörte ich nichts. Eine ganze Minute. Ich tippte dabei. Was ich getippt habe, war 'geh weg geh weg', es stand in der Betreffzeile an den Einkauf."] 
            }
        ]
    },
    {
        id: "rep_chantal_filler_bad_2",
		char: "Chantal",
        title: "Das Prioritäten-Problem",
        reqRep: { "Chantal": -30 }, 
        text: "Ein Ticket von Chantal ploppt auf, Priorität KRITISCH: 'Mein zweiter Monitor hat die falsche Farbtemperatur! Das Blau ist zu kühl!' Du hast eigentlich gerade einen echten Server-Ausfall zu bearbeiten.",
        opts: [
            { 
                t: "Hingehen und Alibi-Klicks machen", 
                rep: { "Chantal": 5 },
                m: 15, l: -5, a: 10, b: -5, 
                r: "Du unterbrichst deine wichtige Arbeit, gehst hin und stellst den Monitor 2% wärmer. 'Viel besser!', sagt sie. Du möchtest weinen.",
                d: ["Zwei Prozent wärmer", "Mitten in einem Serverausfall zu Chantal gegangen, ihr zweiter Monitor war zu blau. Ich habe ihn wärmer gestellt, um zwei Prozent. 'Viel besser!' Auf dem Rückweg klingelten in jedem Büro die Telefone, ich ging im Takt dazu."] 
            },
            { 
                t: "Chef ins CC setzen: 'Prio anpassen'", 
                rep: { "Chantal": -10, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 0, b: -5, 
                r: "Du meldest die Ressourcen-Verschwendung dem Chef. Er gibt dir recht, aber Chantal schreibt dir eine hasserfüllte Teams-Nachricht.",
                d: ["Prio anpassen", "Den Chef in Kopie gesetzt, weil Chantals Monitor zu blau ist, Priorität KRITISCH, während bei mir ein Server lag. Er gab mir recht. Sie hat mir dann geschrieben. Die Nachricht war so lang, dass Teams sie in drei Teile geschnitten hat."] 
            },
            { 
                t: "Ticket schließen: 'Kein technischer Defekt.'", 
                rep: { "Chantal": -15 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "Du schließt das Ticket erbarmungslos. Zwei Minuten später brüllt Chantal durch den Flur, dass die IT die Abteilung Marketing absichtlich sabotiert.",
                d: ["Kein technischer Defekt", "Ein Ticket von Chantal geschlossen, ihr Blau war ihr zu kühl. Kein technischer Defekt. Dann schrie sie durch den Flur, die IT sabotiere das Marketing. Zwei Türen gingen auf. Eine ging wieder zu, und aus der anderen hat jemand genickt."] 
            }
        ]
    },
    // === EGON: THE KEEPER OF THE KEYS  ===
    {
        id: "rep_egon_story_1",
		char: "Egon",
        title: "Land unter",
        reqRep: { "Egon": 60 },
        text: "Du kommst in die Teeküche. Egon liegt rücklings unter der Spüle im Dreckwasser. Er flucht leise. Die Kaffeemaschine ist durch seine Beine blockiert. Er schaut dich prüfend an.",
        opts: [
            { 
                t: "'Gib her die Zange!'", 
                next: "path_egon_handyman",
                rep: { "Egon": 15 },
                m: 20, l: -10, a: 5, b: 0, 
                r: "Du wirfst dein Sakko weg und greifst ins Schmutzwasser. Egon grinst breit. 'Endlich mal einer, der arbeitet!' Ihr repariert das Leck gemeinsam. Ein Männer-Moment.",
                d: ["Gib her die Zange", "Mit Egon im Dreckwasser gelegen, unter der Spüle, im Hemd. Zusammen war das Leck nach einer halben Stunde dicht. Er hat gegrinst. Wir haben dann noch kurz liegen gelassen, was wir hatten, es war gar nicht unbequem."] 
            },
            { 
                t: "'Ich rufe den Notdienst.'", 
                next: "path_egon_official",
                rep: { "Egon": -5, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "Egon rollt mit den Augen. 'Typisch Bürokrat. Bloß keine Verantwortung übernehmen.' Er packt genervt zusammen. Der Chef lobt später deine 'Prozess-Treue'.",
                d: ["Notdienst", "In der Teeküche stand das Wasser, Egon lag darin, und ich habe einen Notdienst gerufen, wie es sich gehört. Er hat seine Zange eingepackt. Der Chef lobt meine Prozess-Treue. Der Notdienst hieß dann auch Egon, es ist ein Vetter."] 
            },
            { 
                t: "'Igitt, ich wollte nur Tee.'", 
                next: "path_egon_snob",
                rep: { "Egon": -15 },
                m: 2, l: 5, a: 0, b: 5, 
                r: "Du steigst vorsichtig über seine Beine. Egon spuckt verächtlich in den Eimer. 'Geh mir aus der Sonne, Prinzessin.' Das kam nicht gut an.",
                d: ["Prinzessin", "Über Egons Beine gestiegen, er lag unter der Spüle, es war alles voll Wasser, und ich wollte Tee. Er hat Prinzessin zu mir gesagt. Der Tee war dann auch nicht heiß. Meine Socken sind nass geworden, die linke mehr."] 
            }
        ]
    },
    {
        id: "rep_egon_story_2a",
		char: "Egon",
        title: "Finale: Vertrauenssache",
        reqRep: { "Egon": 80 },
        reqStory: "path_egon_handyman",
        text: "Egon winkt dich in sein Kämmerchen. Es riecht nach Putzmittel und kaltem Rauch. 'Hör zu. Ich gehe bald in Rente. Du bist der Einzige hier, der kein kompletter Vollidiot ist.' Er hält dir einen schweren, alten Schlüsselbund hin. 'Für Notfälle. Offiziell hast du den nicht.'",
        opts: [
            { 
                t: "'Zu viel Verantwortung.'", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Egon zuckt mit den Schultern. 'Wie du willst. Dann kriegt ihn halt der Azubi, wenn er alt genug ist.' Er steckt ihn weg. Meint er Kevin?",
                d: ["Wenn er alt genug ist", "Egon geht bald in Rente und wollte mir seinen Schlüsselbund geben, für Notfälle. Zu viel Verantwortung, habe ich gesagt. Dann bekommt ihn der Azubi. Kevin hat sich heute im Aufzug eingeschlossen, ich weiß nicht, wie das gegangen ist."] 
            },
            { 
                t: "'Ist das überhaupt erlaubt?'", 
                rep: { "Egon": -20, "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 5, b: -10, 
                r: "Egon wird eisig. 'Vergiss es. Du bist doch nur einer von denen.' Er wirft dich raus. Das Vertrauen ist weg.",
                d: ["Einer von denen", "Gefragt, ob das erlaubt ist, als Egon mir seinen alten Schlüsselbund hinhielt. Er hat ihn wieder eingesteckt. Dabei haben wir {since} noch zusammen unter der Spüle gelegen. Er hat mich hinausgeschickt und von innen abgeschlossen, mit drei verschiedenen Schlüsseln."] 
            },
            { 
                t: "Wortlos einstecken & nicken", 
                loot: "master_key", 
                rep: { "Egon": 20 },
                m: 5, l: -20, a: -30, b: 0, 
                r: "Du nimmst den Bund. Egon klopft dir fest auf die Schulter. 'Pass gut auf den Laden auf.' Du hast jetzt Zugang zu ALLEM.",
                d: ["Pass gut auf den Laden auf", "Egon hat mir seinen Schlüsselbund gegeben, er geht bald in Rente, offiziell weiß ich nichts davon. Er wiegt fast ein Kilo. Ich habe zwei Türen ausprobiert. Hinter der ersten war ein Besen, hinter der zweiten noch ein Flur."] 
            }
        ]
    },
    {
        id: "rep_egon_story_2b",
		char: "Egon",
        title: "Finale: Egon und das Tablet",
        reqRep: { "Egon": 60 },
        reqStory: "path_egon_official",
        text: "Du triffst Egon im Flur. Er hämmert mit seinem wurstigen Zeigefinger auf das neue 'Smart-Heating'-Panel an der Wand ein. 'Drecksteil! Es sind 12 Grad, aber das Ding will erst ein Firmware-Update machen! Ich friere! Mach du das, du bist doch IT!'",
        opts: [
            { 
                t: "'Hau mit dem Hammer drauf.'", 
                req: "hammer",
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Egon grinst kurz, schüttelt aber den Kopf. 'Zu teuer. Der Chef zieht mir das vom Lohn ab.' Ein kurzer Moment der Verbundenheit.",
                d: ["Zu teuer", "Mit dem Hammer, habe ich Egon geraten, die neue Heizung wollte bei zwölf Grad erst ein Update machen. Er hat kurz gegrinst. Das ziehe ihm der Chef vom Lohn ab. Wir standen dann beide davor und haben zugesehen, wie es drei Prozent wurden."] 
            },
            { 
                t: "'Ich umgehe die Sperre.'", 
                rep: { "Egon": 15 },
                m: 10, l: -5, a: -5, b: 5, 
                r: "Du tippst einen Admin-Override ein. Die Heizung springt sofort an. Egon strahlt: 'Du bist ein Zauberer! Scheiß auf die Vorschriften, warm muss es sein!' Respekt verdient.",
                d: ["Warm muss es sein", "Die neue Heizung wollte ein Update, Egon fror, und ich habe die Sperre umgangen. Es wurde sofort warm. Ein Zauberer bin ich. Er hat die Hände an das Display gehalten, und das Display hat gefragt, wie viele Sterne wir ihm geben."] 
            },
            { 
                t: "'Update läuft... dauert 2 Stunden.'", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 10, b: -5, 
                r: "Egon stöhnt. 'Dann geh ich halt in den Heizungskeller.' Er stapft wütend davon. Du hast korrekt gehandelt, aber niemandem geholfen.",
                d: ["Zwei Stunden", "Das Update der Heizung dauert zwei Stunden, habe ich Egon gesagt, er wollte es warm haben. Er ist in den Heizungskeller gegangen. So ist es Vorschrift. Ich habe vor dem Panel gewartet, im Mantel, bei 98 Prozent fing es von vorn an."] 
            }
        ]
    },
    {
        id: "rep_egon_story_2c",
		char: "Egon",
        title: "Finale: Das 'defekte' Ventil",
        reqRep: { "Egon": 50 },
        reqStory: "path_egon_snob",
        text: "In deinem Büro sind es seit heute 14 Grad. Du zitterst. Egon lehnt im Flur an seinem Besen und sieht sehr zufrieden aus. 'Tja. Heizung bei dir scheint kaputt zu sein. Ersatzteil kommt... naja... wenn der LKW kommt. Kann dauern.' Er grinst fies.",
        opts: [
            { 
                t: "Selbst reparieren", 
                req: "screw",
                m: 30, l: -10, a: -10, b: 0, 
                r: "Du kriechst unter den Heizkörper und entlüftest ihn selbst. Du machst dich dreckig, aber es wird warm. Egon guckt enttäuscht, dass du dir helfen konntest.",
                d: ["Selbst entlüftet", "In meinem Büro waren es 14 Grad, die Heizung sei kaputt, sagt Egon, seit ich {since} über seine Beine gestiegen bin. Ich habe sie selbst entlüftet. Schwarze Hände, warmes Zimmer. Er hat sich den Heizkörper lange angesehen und dann den Lappen, das war mein Schal."] 
            },
            { 
                t: "'Nimm diesen Donut.'",
                rem: "donut", 
                rep: { "Egon": 10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du opferst dein Essen. Egon nimmt es. 'Oh, guck mal! Ich hab das Ventil doch noch in der Tasche gefunden!' Die Heizung geht wieder. Korruption siegt.",
                d: ["Das Ventil in der Tasche", "Egon für einen Donut die Heizung reparieren lassen, das Ersatzteil sollte mit dem LKW kommen. Er hatte es in der Hosentasche. Die ganze Zeit. Es war noch warm, als er es einschraubte, und am Ventil klebt jetzt Puderzucker."] 
            },
            { 
                t: "'Ich sag's dem Chef!'", 
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 10, b: -5, 
                r: "'Mach doch.' Egon ist unbeeindruckt. Er dreht die Heizung im Flur voll auf, damit du merkst, was dir fehlt. Du frierst weiter.",
                d: ["Mach doch", "Gedroht, dem Chef zu sagen, dass Egon meine Heizung nicht repariert. Da hat er sie im Flur aufgedreht, bis zum Anschlag. Ich habe mit offener Tür gearbeitet, so weit wie das Kabel reichte. Vorne war mir heiß."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_1",
		char: "Egon",
        title: "Das Kreuzworträtsel",
        reqRep: { "Egon": 20 },
        text: "Egon sitzt im Heizungskeller auf einer Kiste und kaut an einem Bleistift. 'Hömma, du bist doch studiert. 6 Waagerecht: 'Antiker Rechenschieber'. 6 Buchstaben. Ich hab 'HANDY' versucht, passt aber nicht.'",
        opts: [
            { 
                t: "'SYSTEM' versuchen", 
                next: "path_egon_joke",
                rep: { "Egon": 15 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Egon lacht dreckig. 'System... ja, das ist antik und rechnet auch nicht richtig.' Er schreibt es tatsächlich rein. 'Passt nicht, aber stimmt trotzdem.'",
                d: ["Passt nicht, stimmt trotzdem", "Egon saß im Heizungskeller über einem Kreuzworträtsel, antiker Rechenschieber, sechs Buchstaben, und ich habe 'SYSTEM' vorgeschlagen. Er hat es hineingeschrieben. Damit heißt der griechische Gott des Weins jetzt 'Dionysom', aber wir haben beide dazu gestanden."] 
            },
            { 
                t: "'ABAKUS' versuchen", 
                next: "path_egon_smart",
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Egon schlägt sich vor die Stirn. 'Abakus! Natürlich! Diese Griechen. Danke Jung, du hast was im Köpfchen.' Er kritzelt es rein.",
                d: ["Abakus", "Egon fehlte ein antiker Rechenschieber, sechs Buchstaben, und ich wusste ihn. Er hat sich an die Stirn geschlagen. Mit dem Bleistift in der Hand. Er hat jetzt einen Strich über dem Auge und meint, ich hätte etwas im Köpfchen."] 
            },
            { 
                t: "'Google es doch.'", 
                next: "path_egon_google",
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Google... pff. Früher hat man noch nachgedacht.' Egon wirkt enttäuscht von deiner Denkfaulheit.",
                d: ["Früher", "Googeln, habe ich Egon geraten, ihm fehlte ein Wort mit sechs Buchstaben, für sein Rätsel. Früher habe man noch nachgedacht. Er hat seinen Bleistift angesehen, als wäre der jetzt auch bald dran."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_2a",
		char: "Egon",
        title: "Der Gewinn",
        reqRep: { "Egon": 40 },
        reqStory: "path_egon_smart",
        text: "Egon fängt dich im Flur ab. Er wedelt mit einer Zeitschrift. 'Ich hab das Rätsel eingeschickt! Und gewonnen! Zwar nur den Trostpreis, aber geteiltes Glück ist doppeltes Glück.'",
        opts: [
            { 
                t: "'Behalt es ruhig.'", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Wie du willst. Dann tape ich damit den Besen.' Er geht pfeifend weiter.",
                d: ["Dann tape ich den Besen", "Egon hat mit meinem Abakus den Trostpreis gewonnen, eine Rolle Panzertape, und ich habe gesagt, er soll es behalten. Jetzt ist es am Besen. Er hat mir gezeigt, wo der gebrochen war, und dann, wo er noch brechen könnte."] 
            },
            { 
                t: "'Siehste!'", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "'Ja ja, Herr Professor.' Er steckt das Tape weg. Arroganz kommt bei Egon nicht gut an.",
                d: ["Herr Professor", "'Siehste', habe ich gesagt, als Egon mir erzählte, dass er mit dem Rätsel gewonnen hat. Das Tape hat er wieder eingesteckt. Er sagt jetzt Herr Professor zu mir und hält mir die Tür auf, aber nur halb."] 
            },
            { 
                t: "Preis annehmen", 
                loot: "tape",
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Er drückt dir eine Rolle Premium-Panzertape in die Hand. 'War im Heimwerker-Set. Ich hab genug davon. Nimm.'",
                d: ["Geteiltes Glück", "Egon hat das Rätsel eingeschickt, bei dem ich ihm {since} geholfen habe, und den Trostpreis gewonnen. Die Hälfte davon gehört mir. Es war eine Rolle Panzertape, er hat sie nicht geteilt, sondern mir gegeben, die andere Hälfte hatte er schon."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_2b",
		char: "Egon",
        title: "Geheimes Wissen",
        reqRep: { "Egon": 40 },
        reqStory: "path_egon_joke",
        text: "Egon winkt dich hinter einen Pfeiler. 'Weil du so schön lästern kannst... ich hab da was entdeckt. Im 3. Stock, Herrenklo, die mittlere Kabine. Die Spülung klemmt, aber dahinter ist ein Hohlraum. Perfekt für... Pausen.'",
        opts: [
            { 
                t: "'Die Kammer des Schreckens?'", 
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Egon grinst. 'Genau. Nur für Eingeweihte.' Ihr habt jetzt ein Geheimnis.",
                d: ["Nur für Eingeweihte", "Egon kennt einen Hohlraum hinter der mittleren Kabine im dritten Stock, für Pausen, und hat ihn mir verraten. Ich habe gefragt, ob dort eine Schlange wohnt. Er hat den Witz nicht gekannt und gesagt, nein, aber einmal ein Praktikant."] 
            },
            { 
                t: "Es trotzdem melden", 
                rep: { "Egon": -20 },
                m: 5, l: 0, a: 5, b: -15, 
                r: "Du meldest den Hohlraum dem Facility Management. Sie mauern es zu. Egon redet nie wieder mit dir.",
                d: ["Zugemauert", "Dem Facility Management einen Hohlraum gemeldet, den Egon mir gezeigt hat, hinter der Toilette im dritten Stock. Sie haben ihn sofort zugemauert. Egon musste die Steine tragen. Er hat mich dabei nicht angesehen, bei keinem einzigen."] 
            },
            { 
                t: "Danken & Nutzen", 
                m: 30, l: 20, a: -20, b: 0, 
                r: "Du findest das Versteck. Ein Klappstuhl, alte Comics und absolute Ruhe. Du machst 30 Minuten blau. Niemand findet dich. Herrlich.",
                d: ["Ein Klappstuhl und Comics", "Eine halbe Stunde hinter einer Toilettenkabine im dritten Stock gesessen, Egon hat dort einen Klappstuhl und alte Comics. Kein Mensch hat mich gefunden. In einem der Hefte hat jemand 1987 das Rätsel gelöst, mit Kugelschreiber, und alles richtig."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_good_2c",
		char: "Egon",
        title: "Neuland",
        reqRep: { "Egon": 30 },
        reqStory: "path_egon_google",
        text: "Egon hält dir sein uraltes Tasten-Handy hin. 'Hab versucht zu googeln, wie du gesagt hast. Jetzt blinkt da was und es piept komisch. Hab ich das Internet kaputt gemacht?'",
        opts: [
            { 
                t: "'Nur der Wecker.'", 
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Du drückst zwei Tasten. Das Piepen hört auf. Egon atmet auf. 'Teufelszeug. Danke.' Er vertraut dir wieder etwas mehr.",
                d: ["Nur der Wecker", "Egon dachte, er habe das Internet kaputt gemacht, sein Handy piepte, weil ich ihn {since} zum Googeln geschickt habe. Es war der Wecker. Er war auf 1999 gestellt. Egon hat ausgeatmet und das Handy danach wieder in ein Taschentuch gewickelt."] 
            },
            { 
                t: "'Selbstzerstörung!'", 
                rep: { "Egon": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Egon wirft das Handy fast weg. 'Idiot!' Er merkt, dass du ihn veräppelst. Schlechte Stimmung.",
                d: ["Selbstzerstörung", "'Selbstzerstörung', habe ich gerufen, als Egons Handy piepte. Er hat es fast geworfen. Dann hat er mein Gesicht gesehen. Er sagt, ich sei ein Idiot, und das Handy hat gepiept, als wäre es seiner Meinung."] 
            },
            { 
                t: "Erklären, dass er WAP nutzt", 
                m: 10, l: 0, a: 5, b: 5, 
                r: "Du erklärst ihm mobile Daten von 2005. Er schaltet ab. 'Mach einfach, dass es aufhört.' Du fixst es, aber er ist genervt von der Technik.",
                d: ["Mobile Daten von 2005", "Egon hatte gegoogelt, mit einem Tastenhandy, und ich habe ihm erklärt, was WAP ist. Mit Zeichnung. Er wollte nur, dass es aufhört. Ich habe es ausgemacht, es hat noch ein kleines Lied gespielt."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_1",
		char: "Egon",
        title: "Frisch gewischt",
        reqRep: { "Egon": -20 },
        text: "Du hast es eilig zum Serverraum. Aber Egon versperrt den Gang mit seinem Wischmopp. Der Boden ist trocken, aber das gelbe Warnschild steht da. 'Kein Durchgang. Trocknungszeit: 20 Minuten.' Er grinst fies.",
        opts: [
            { 
                t: "Drüber springen", 
                next: "path_egon_fail",
                rep: { "Egon": -5 },
                m: 2, l: 5, a: 10, b: 5, 
                r: "Du nimmst Anlauf... und rutschst auf dem einzigen nassen Fleck aus. Du landest auf dem Hintern. Egon lacht dreckig. 'Hals- und Beinbruch, Sportler!'",
                d: ["Der einzige nasse Fleck", "Über Egons gewischten Flur gesprungen, er war trocken, bis auf eine Stelle. Auf der bin ich gelandet. 'Hals- und Beinbruch, Sportler.' Ich habe noch im Liegen gesagt, es gehe mir gut, und ein Vertreter ist über mich gestiegen."] 
            },
            { 
                t: "Einfach durchlaufen", 
                next: "path_egon_mess",
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Du ignorierst ihn und latschst drüber. Egon brüllt: 'HÖMMA! Das gibt Striemen!' Du hinterlässt dreckige Abdrücke. Der Krieg hat begonnen.",
                d: ["Das gibt Striemen", "Egon hatte den Flur gesperrt, zwanzig Minuten Trocknungszeit, und ich bin hindurchgegangen. Er hat gebrüllt. Hinter mir waren Abdrücke, von der Tür bis zum Serverraum, man hätte mich daran finden können. Er hat es auch getan."] 
            },
            { 
                t: "'Das ist trocken!'" , 
                next: "path_egon_lecture",
                m: 10, l: -5, a: 10, b: 0, 
                r: "'Vorschrift ist Vorschrift DIN 1234.' Egon hält dir einen 10-minütigen Vortrag über Haftpflichtversicherung. Du kommst zu spät und bist genervt.",
                d: ["DIN 1234", "Der Boden war trocken, das habe ich Egon gesagt, und dann hat er mir zehn Minuten lang die Haftpflicht erklärt. Es gibt dazu Fälle. Einer handelt von einem Mann mit Torte. Ich wollte in den Serverraum und kann jetzt drei Paragrafen auswendig."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_2a",
		char: "Egon",
        title: "Müll-Streik",
        reqRep: { "Egon": -40 },
        reqStory: "path_egon_mess",
        text: "Dein Mülleimer quillt über. Es riecht nach alter Banane. Alle anderen Eimer im Büro sind leer, nur deiner nicht. Egon lehnt im Türrahmen. 'Tja. Dein Eimer stand 2cm zu weit links. Da komm ich mit dem Wagen nicht ran. Arbeitsschutz.'",
        opts: [
            { 
                t: "Müll in den Flur kippen", 
                rep: { "Egon": -10, "Dr. Wichtig": -5 },
                m: 5, l: -5, a: 10, b: 10, 
                r: "Eskalation. Jetzt liegt der Müll im Flur. 'Huch, umgefallen.' Egon wird rot vor Wut. Das gibt Ärger mit der Hausverwaltung.",
                d: ["Huch, umgefallen", "Egon leert meinen Mülleimer nicht mehr, er stehe zwei Zentimeter zu weit links, da habe ich ihn in den Flur gekippt. Egon wurde rot. Die Bananenschale lag so, dass man sie von drei Büros aus sehen konnte, und alle drei haben die Tür zugemacht."] 
            },
            { 
                t: "Egon anschreien", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du brüllst. Egon dreht sein Hörgerät leiser. 'Ich hör nix, die Lüftung ist so laut.' Sinnlos.",
                d: ["Hörgerät", "Egon angebrüllt, weil mein Mülleimer als einziger voll ist. Er hat sein Hörgerät leiser gedreht. Ich habe weitergebrüllt, ein ganzes Stück, und dann hat er es wieder lauter gedreht und gefragt: 'War noch was?'"] 
            },
            { 
                t: "Müll selbst wegbringen", 
                m: 15, l: -10, a: 10, b: 10, 
                r: "Du trägst deinen Müll demonstrativ am Chef vorbei zum Container. Egon winkt dir fröhlich hinterher.",
                d: ["Zum Container", "Mein Müll wird nicht mehr abgeholt, seit ich {since} über Egons Flur gelaufen bin, also habe ich ihn selbst hinuntergebracht. Am Chef vorbei, langsam. Er hat mir die Tür aufgehalten. Er hielt es, glaube ich, für eine Lieferung."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_2b",
		char: "Egon",
        title: "Strom-Spar-Maßnahme",
        reqRep: { "Egon": -40 },
        reqStory: "path_egon_lecture",
        text: "Dein zweiter Monitor ist schwarz. Der Stecker wurde gezogen und mit einem Kabelbinder gesichert. Daran klebt ein Zettel von Egon: 'Nicht genehmigter Verbraucher. Siehe Hausordnung §9.'",
        opts: [
            { 
                t: "Beschwerde beim Chef", 
                rep: { "Egon": -5 },
                m: 15, l: 0, a: 5, b: -5, 
                r: "Der Chef seufzt. 'Klären Sie das unter Männern, Müller. Belästigen Sie mich nicht mit Steckdosen.' Keine Hilfe von oben.",
                d: ["Unter Männern", "Egon hat meinem Monitor den Stecker gezogen und mit einem Kabelbinder gesichert, Hausordnung, Paragraf neun. Ich war beim Chef. Der möchte mit Steckdosen nicht belästigt werden. Ich habe die Hausordnung dann gelesen. Der Paragraf neun handelt von Fahrrädern."] 
            },
            { 
                t: "Kabelbinder aufschneiden", 
                m: 10, l: 0, a: 10, b: 0, 
                r: "Du fummelst 10 Minuten mit der Schere rum. Du hast den Monitor wieder, aber Egon hat erreicht, was er wollte.",
                d: ["Zehn Minuten Schere", "Mit der Bastelschere einen Kabelbinder aufgeschnitten, Egon hatte damit meinen Monitorstecker gesichert. Es war ein guter Kabelbinder. Nach zehn Minuten gab er nach und die Schere auch. Den Zettel von ihm habe ich behalten, 'Nicht genehmigter Verbraucher'."] 
            },
            { 
                t: "Verlängerungskabel aus dem Flur holen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du legst eine fliegende Leitung quer durch den Flur. Jetzt ist es eine Stolperfalle. Egon wird toben, aber du hast Strom.",
                d: ["Fliegende Leitung", "Meinem Monitor fehlt der Strom, wegen Egon, und jetzt liegt ein Kabel quer durch den Flur. Vier Leute sind bisher darüber gestiegen. Einer hat dabei seinen Hut gezogen. Der fünfte war Egon, ich habe das Licht flackern sehen."] 
            }
        ]
    },
    {
        id: "rep_egon_simple_bad_2c",
		char: "Egon",
        title: "Das Warnschild",
        reqRep: { "Egon": -30 }, 
        reqStory: "path_egon_fail",
        text: "Vor deinem Büro steht jetzt permanent ein gelbes Warnschild 'Vorsicht Rutschgefahr'. Egon hat zusätzlich ein Strichmännchen draufgemalt, das auf die Nase fällt. Es sieht dir ähnlich.",
        opts: [
            { 
                t: "Schild verstecken",
                rep: { "Egon": -2 }, 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du stellst es in die Besenkammer. 5 Minuten später steht es wieder da. Egon hat mehr Ausdauer als du.",
                d: ["In der Besenkammer", "Das gelbe Warnschild vor meinem Büro versteckt, Egon hat ein Strichmännchen darauf gemalt, das fällt, und es soll ich sein. Nach fünf Minuten stand es wieder da. Ich habe es noch zweimal weggebracht. Beim dritten Mal hatte es einen Bruder."] 
            },
            { 
                t: "Bild übermalen", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du malst dem Strichmännchen einen Blaumann und einen Besen. Jetzt fällt Egon hin. Ein kleiner, kindischer Sieg.",
                d: ["Mit Besen und Blaumann", "Auf dem Warnschild vor meiner Tür fällt ein Strichmännchen hin, das bin ich, seit ich {since} auf Egons Boden ausgerutscht bin. Ich habe ihm einen Blaumann gemalt und einen Besen. Der Besen ist mir gut gelungen, er fliegt sehr schön."] 
            },
            { 
                t: "Drüber lachen", 
                rep: { "Egon": 5 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du grinst Egon an: 'Gut getroffen.' Er brummt überrascht: 'Humor hat er zumindest.' Das Eis taut minimal.",
                d: ["Gut getroffen", "Auf Egons neuem Warnschild falle ich hin, er hat mich selbst gemalt. Gut getroffen, habe ich gesagt. Humor habe ich, brummte er. Später hatte das Männchen einen Hut auf. Ich trage keinen, aber er stand mir."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_1",
		char: "Egon",
        title: "Eiszeit",
        reqRep: { "Egon": -60 },
        text: "Es sind 8 Grad in deinem Büro. Die Heizung wurde physisch abmontiert. Auf dem Boden liegt nur ein Zettel: 'Wartungsarbeiten. Dauer: Unbekannt.' Egon steht im Flur, löffelt eine heiße Suppe und grinst dich an.",
        opts: [
            { 
                t: "Seine Stechuhr manipulieren", 
                next: "path_egon_sabotage",
                req: "admin_pw", 
                rep: { "Egon": -15 },
                m: 15, l: -5, a: 10, b: 10, 
                r: "Du loggst dich ins HR-System ein und löschst seine Überstunden der letzten Woche. 'Systemfehler', murmelst du. Egon wird toben, wenn er seinen Lohnzettel sieht.",
                d: ["Systemfehler", "Egon im HR-System die Überstunden gelöscht, er hat meine Heizung abmontiert, es waren acht Grad. Mit klammen Fingern, eine nach der anderen. Es waren neun. Er stand draußen und aß Suppe, der Dampf kam bis an meine Scheibe."] 
            },
            { 
                t: "'Ich putze den Flur für dich!'", 
                next: "path_egon_slave",
                rep: { "Egon": 15 }, 
                m: 30, l: -20, a: 10, b: 0, 
                r: "Du bietest ihm an, seinen Job zu machen. Egon hört auf zu grinsen. 'Den ganzen Flur? Mit der Zahnbürste?' Du nickst verzweifelt. Er wirft dir eine Bürste zu. 'Fang an.'",
                d: ["Mit der Zahnbürste", "Meine Heizung ist abgeschraubt, da habe ich Egon angeboten, den Flur für ihn zu putzen. Den ganzen, mit der Zahnbürste. Ich bin bis zum Kopierer gekommen. Auf Knien sieht man, dass der Teppich einmal blau war."] 
            },
            { 
                t: "Seinen Generalschlüssel klauen", 
                next: "path_egon_war",
                rep: { "Egon": -20 },
                m: 10, l: -5, a: 20, b: 10, 
                r: "Du wartest einen Moment ab und stibitzt seinen Schlüsselbund vom Putzwagen. Jetzt hast du die Macht! Egon merkt es sofort und brüllt durchs Gebäude. Das wird hässlich.",
                d: ["Vom Putzwagen", "Acht Grad im Büro, Egon hat die Heizung mitgenommen, und ich habe ihm dafür den Generalschlüssel vom Putzwagen geklaut. Er hat es gleich gemerkt. Er brüllte durch drei Stockwerke, und bei jedem Schritt habe ich in der Tasche geklingelt."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_2a",
		char: "Egon",
        title: "Eingemauert",
        reqRep: { "Egon": -80 },
        reqStory: "path_egon_war",
        text: "Du willst aus dem Serverraum, aber die Tür klemmt. Von außen wurde ein Holzbalken dagegen genagelt. Egon ruft gedämpft durch die Tür: 'Schlüssel her, oder du bleibst da drin bis Weihnachten!' Draußen die Stimme des Chefs: 'Nanu? Warum ist die Tür verrammelt?'",
        opts: [
            { 
                t: "Egon anschwärzen: 'ER HAT MICH EINGESPERRT!'", 
                rep: { "Egon": -30, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: 20, b: -20, 
                r: "Der Chef lässt die Tür aufbrechen. Egon kriegt eine Abmahnung. Er flüstert dir beim Gehen zu: 'Pass gut auf deine Bremsleitungen auf...' Der Krieg ist total.",
                d: ["Bremsleitungen", "Egon hat mich im Serverraum eingesperrt, mit einem Balken, wegen des Schlüssels, den ich ihm {since} geklaut habe, und ich habe es dem Chef zugerufen. Abmahnung. Ich soll auf meine Bremsleitungen aufpassen. Ich bin mit dem Bus gekommen, das weiß er nicht."] 
            },
            { 
                t: "'Ich repariere die Tür!'", 
                rep: { "Egon": 35, "Dr. Wichtig": -15 },
                m: 10, l: 0, a: -5, b: 15, 
                r: "Du deckst Egon. 'Alles gut Chef! Ich teste die... Statik!' Der Chef hält dich für bescheuert und geht. Egon entfernt den Balken. 'Okay. Du bist in Ordnung. Schlüssel her, wir sind quitt.'",
                d: ["Die Statik", "Vor der Tür zum Serverraum war ein Balken, ich saß dahinter, und dem Chef habe ich gesagt, ich prüfe die Statik. Er ging. Egon hat den Balken abgenommen und bekam seinen Schlüssel. Wir sind quitt. Der Balken ist aus Buche, er hat ihn mir gezeigt."] 
            },
            { 
                t: "Schlüssel unter der Tür durchschieben", 
                rep: { "Egon": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du gibst auf. Egon öffnet die Tür, lacht dich aus und nimmt den Schlüssel. Du bist frei.",
                d: ["Unter der Tür durch", "Egon seinen Schlüsselbund zurückgegeben, durch den Türspalt, er hatte mich im Serverraum eingenagelt. Der Bund passte nicht durch. Wir mussten jeden Schlüssel einzeln abmachen, ich habe geschoben, er hat gezählt. 43."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_2b",
		char: "Egon",
        title: "Müll-Lawine",
        reqRep: { "Egon": -80 },
        reqStory: "path_egon_sabotage",
        text: "Du öffnest dein Büro. Es ist voll. Bis zur Decke. Egon hat den gesamten Papiermüll der letzten 3 Jahre in dein Büro gekippt. Er lehnt am Türrahmen. 'Tja. Mein Chip für die Müllpresse ging heute nicht. Komisch, oder?'",
        opts: [
            { 
                t: "'Ich stelle deine Stunden wieder her!'", 
                rep: { "Egon": 25 },
                m: 10, l: -5, a: 10, b: 20, 
                r: "Du knickst ein. 'Und ich leg noch 10 Stunden drauf!' Egon nickt. 'Gut. Dann räum ich das mal weg. War eh nur Altpapier.' Frieden erkauft.",
                d: ["Zehn Stunden obendrauf", "Mein Büro war bis zur Decke voll Altpapier, drei Jahrgänge, weil ich Egon {since} die Überstunden gelöscht habe. Er hat sie wieder, und zehn dazu. Dann hat er geräumt. Ganz unten lag mein Stuhl, und auf dem Stuhl saß noch meine Jacke."] 
            },
            { 
                t: "Müll anzünden", 
                rep: { "Egon": 5, "Dr. Wichtig": -20 },
                m: 5, l: 0, a: 20, b: 40, 
                r: "Du hältst ein Feuerzeug dran. Egon wird blass. 'Bist du irre?!' Ihr löscht es gemeinsam. Das geht zu weit. Waffenstillstand aus purer Angst vor dir.",
                d: ["Ein Feuerzeug", "Ein Feuerzeug an das Altpapier gehalten, mit dem Egon mir das Büro gefüllt hat. Wir haben es zusammen gelöscht, mit seinem Kaffee und meinem. Er sagt nichts mehr. Meine Augenbrauen sind auf der einen Seite kürzer."] 
            },
            { 
                t: "Im Müll arbeiten", 
                m: 60, l: -30, a: 30, b: 0, 
                r: "Du schaufelst dir einen Weg zum PC frei und arbeitest im Müllhaufen. Egon macht Fotos für die WhatsApp-Gruppe der Hausmeister. Du hast verloren.",
                d: ["Im Haufen", "Mir einen Weg durch drei Jahre Altpapier zum Rechner gegraben, das hat Egon in mein Büro gekippt. Er macht Fotos für die Gruppe der Hausmeister. Ich habe gewinkt. Neben mir lag das Protokoll von einer Sitzung, in der es um weniger Papier ging."] 
            }
        ]
    },
    {
        id: "rep_egon_nemesis_2c",
		char: "Egon",
        title: "Mülltrennung 2.0",
        reqRep: { "Egon": -50 },
        reqStory: "path_egon_slave",
        text: "Egon kommt mit einem Karton voller Batterien, Kabel und Bananenschalen. 'Da du so gerne aufräumst: Hier. Trenn das. Aber richtig! Wehe, eine Batterie landet im Bio-Müll.' Er verschränkt die Arme und wartet.",
        opts: [
            { 
                t: "'Komm, wir trinken erst mal Kaffee.'", 
                rep: { "Egon": 15 }, 
                m: 20, l: 10, a: -10, b: 5, 
                r: "Du ignorierst den Müll und holst zwei Becher. Egon zögert, dann nimmt er an. 'Na gut. Aber danach wird sortiert.' Das Eis ist gebrochen, der Müll bleibt aber dein Problem.",
                d: ["Danach wird sortiert", "Erst einmal zwei Kaffee geholt, Egon stand mit einem Karton Müll da, Batterien, Kabel, Bananenschalen. Er hat ihn genommen. Danach wird sortiert, sagt er. Wir haben beide den Karton angesehen und sehr langsam getrunken."] 
            },
            { 
                t: "Brav und gehorsam sortieren", 
                rep: { "Egon": 20 },
                m: 30, l: -15, a: 15, b: 0, 
                r: "Du sitzt 30 Minuten da und sortierst Müll. Egon guckt ab und zu rein und nickt. 'Der Junge ist lernfähig.' Du bist rehabilitiert, aber deine Hände riechen komisch.",
                d: ["Der Junge ist lernfähig", "Eine halbe Stunde lang Müll für Egon getrennt, eine Batterie war unter einer Bananenschale, das war der Test. Ich habe sie gefunden. Er hat genickt. Meine Hände riechen nach etwas, das es so nicht gibt, Frucht und Strom."] 
            },
            { 
                t: "'Bin kein Müllmann.'", 
                rep: { "Egon": -10 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Schade. Gerade dachte ich, du bist okay.' Egon kippt den Karton auf deinen Schreibtisch aus und geht. Zurück auf Los.",
                d: ["Zurück auf Los", "Ich bin kein Müllmann, das habe ich Egon gesagt, dabei habe ich {since} noch den Flur für ihn putzen wollen. Er hat den Karton auf meinem Tisch ausgekippt. Eine Batterie rollte bis an die Kante, blieb liegen, und wir haben beide gewartet."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_good_1",
		char: "Egon",
        title: "Übersetzungshilfe",
        reqRep: { "Egon": 10 }, 
        text: "Egon kratzt sich am Kopf und starrt auf das Display der neuen Klima-Anlage. 'Hömma. Da steht 'Filter Maintenance Required'. Heißt das, das Ding explodiert gleich oder will es nur Aufmerksamkeit?'",
        opts: [
            { 
                t: "'Du musst den Filter wechseln.'", 
                rep: { "Egon": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Egon brummt zustimmend. 'Dacht ich's mir. Teufelszeug, dieses Denglisch. Danke dir.' Er zieht mit seinem Werkzeugkoffer ab.",
                d: ["Der Filter", "Egon stand vor der neuen Klima-Anlage, sie wollte etwas auf Englisch, und ich habe übersetzt, es ist der Filter. Er zog mit dem Werkzeugkoffer ab. Der alte Filter lag später auf meinem Tisch, auf Zeitung. Ich glaube, er ist ein Geschenk."] 
            },
            { 
                t: "'Es entwickelt Bewusstsein.'", 
                rep: { "Egon": -5 },
                m: 2, l: 5, a: 5, b: 0, 
                r: "Egon guckt dich grimmig an. 'Ich bin alt, nicht bescheuert.' Er dreht sich um und versucht es mit roher Gewalt.",
                d: ["Es entwickelt Bewusstsein", "Sie entwickelt ein Bewusstsein, habe ich Egon über die neue Klima-Anlage gesagt. Er ist alt, nicht bescheuert. Dann hat er mit der Faust dagegengeschlagen. Auf dem Display stand 'Thank you', und da haben wir beide einen Schritt zurück gemacht."] 
            },
            { 
                t: "'Bin kein Handwerker.'", 
                rep: { "Egon": -5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Einander helfen ist hier wohl aus der Mode gekommen', murmelt er und drückt wahllos Knöpfe.",
                d: ["Kein Handwerker", "Ich bin kein Handwerker, habe ich Egon gesagt, er wollte wissen, was auf der Klima-Anlage steht. Er hat dann Knöpfe gedrückt, alle. Im ersten Stock wurde es sehr warm. Eine Tür weiter schneite es, sagt Gabi, aber nur kurz."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_good_2",
		char: "Egon",
        title: "Weiches Gold",
        reqRep: { "Egon": 30 }, 
        text: "Egon fegt vor deinem Büro. Als niemand guckt, schiebt er dir eine Rolle dreilagiges Klopapier über den Tisch. 'Aus dem Vorstands-Klo. Die Belegschaft kriegt ja nur Schmirgelpapier. Behalts für dich.'",
        opts: [
            { 
                t: "Dankend annehmen", 
                rep: { "Egon": 10 },
                m: 2, l: 0, a: -10, b: 0, 
                r: "Du versteckst die Rolle schnell in deiner Schublade. 'Du bist ein wahrer Held der Arbeiterklasse, Egon', flüsterst du. Er grinst stolz.",
                d: ["Dreilagig", "Egon hat mir eine Rolle Klopapier zugesteckt, dreilagig, vom Vorstand. Sie liegt in der Schublade, hinter den Kabeln. Ich habe ihn einen Helden genannt. Einmal habe ich die Schublade aufgemacht, nur um mit dem Finger darüberzustreichen."] 
            },
            { 
                t: "'Das ist Diebstahl!'", 
                rep: { "Egon": -15 },
                m: 2, l: 0, a: 5, b: 5, 
                r: "Egon schnaubt. 'Dann kratz dir halt den Hintern blutig, Herr Saubermann.' Er nimmt die Rolle wütend wieder mit.",
                d: ["Herr Saubermann", "Eine Rolle vom weichen Papier aus dem Vorstands-Klo, Egon wollte sie mir schenken. Diebstahl, habe ich gesagt. Er hat sie wieder mitgenommen. Eine Stunde später war ich auf der Toilette. Ich habe dort sehr lange an ihn gedacht."] 
            },
            { 
                t: "'Willst du einen Donut dafür?'", 
                rem: "donut",
                rep: { "Egon": 15 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Ein fairer Tausch auf dem Büro-Schwarzmarkt. Egon nimmt den Donut, du das weiche Papier. Win-Win.",
                d: ["Ein fairer Tausch", "Egon einen Donut gegeben und dafür eine Rolle dreilagiges Klopapier bekommen, vom Vorstand. Beide haben nach links und rechts gesehen. Er hat in den Donut gebissen, um zu prüfen, ob er echt ist, und ich habe eine Lage abgezogen."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_bad_1",
		char: "Egon",
        title: "Klima-Diktatur",
        reqRep: { "Egon": -10 }, 
        text: "Du schwitzt im Büro, weil die Sonne reinknallt. Du hast deinen privaten Tisch-Ventilator angemacht. Egon marschiert rein und zieht einfach den Stecker. 'Brandgefahr! Privatgeräte ohne TÜV-Siegel sind strengstens verboten!'",
        opts: [
            { 
                t: "Wieder einstecken, sobald er weg ist", 
                rep: { "Egon": -10 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "Sobald er aus der Tür ist, steckst du ihn wieder ein. Eine halbe Stunde später haut dir Egon von außen die Sicherung für den Raum raus.",
                d: ["Die Sicherung", "Egon hat mir den Ventilator ausgesteckt, kein TÜV-Siegel, und ich habe gewartet, bis er weg war. Dann ging er wieder. Eine halbe Stunde. Danach war im ganzen Zimmer der Strom aus, und auf dem Flur hat jemand ein Lied gepfiffen."] 
            },
            { 
                t: "'Der ist brandneu!'", 
                rep: { "Egon": -5 },
                m: 10, l: 0, a: 10, b: 0, 
                r: "Ihr streitet 10 Minuten über Brandschutz-Normen. Am Ende nimmt er den Ventilator gnadenlos mit. Du schwitzt weiter.",
                d: ["Brandneu", "Zehn Minuten mit Egon über Brandschutz gestritten, es ging um meinen Ventilator, und er hat ihn trotzdem mitgenommen. Ich schwitze. Durch die Tür seiner Werkstatt habe ich gesehen, wie sich dort ein Kalender bewegt, Blatt für Blatt."] 
            },
            { 
                t: "Klein beigeben: 'Na gut...'", 
                rep: { "Egon": 5 },
                m: 5, l: -5, a: 5, b: 0, 
                r: "Du lässt ihn das Ding mitnehmen, um Stress zu vermeiden. Egon nickt herablassend. 'Brav. Sicherheit geht vor.'",
                d: ["Sicherheit geht vor", "Egon meinen Tischventilator überlassen, es war einfacher so. Er hat genickt wie zu einem Hund. Ich habe mir aus einer Rechnung einen Fächer gefaltet. Sie ist über 1.200 Euro, das hat man beim Fächeln immer kurz gesehen."] 
            }
        ]
    },
    {
        id: "rep_egon_filler_bad_2",
		char: "Egon",
        title: "Der Stolperdraht",
        reqRep: { "Egon": -30 }, 
        text: "Egon hat genau vor deiner Bürotür ein loses LAN-Kabel mit drei Rollen signalrotem Warnklebeband am Boden fixiert. Die Tür geht jetzt nur noch zur Hälfte auf. Er grinst dich von Weitem an.",
        opts: [
            { 
                t: "Mit dem Teppichmesser entfernen", 
                rep: { "Egon": -10 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "Du schneidest das Tape mühsam weg. Egon ruft aus der Ferne: 'Sachbeschädigung! Das melde ich!' Du hast Feierabend, aber den Krieg eskaliert.",
                d: ["Sachbeschädigung", "Drei Rollen Warnband aufgeschnitten, mit dem Teppichmesser, sie klebten vor meiner Tür, damit sie nur halb aufgeht. Egon meldet das. Die Tür geht wieder ganz auf. Am Schuh hatte ich noch einen Meter davon, bis in die Kantine."] 
            },
            { 
                t: "Chef holen: 'Das ist ein Fluchtweg!'", 
                rep: { "Egon": -15, "Dr. Wichtig": 5 },
                m: 15, l: 0, a: -5, b: -5, 
                r: "Der Chef zwingt Egon, das Band zu entfernen (Arbeitsschutz). Egon kocht vor Wut, weil er vor dem Chef bloßgestellt wurde.",
                d: ["Ein Fluchtweg", "Den Chef geholt, Egon hatte meine Tür mit Warnband halb zugeklebt. Das ist ein Fluchtweg. Egon musste es selbst abziehen, auf Knien, und wir standen daneben. Er hat es zu einer Kugel gerollt, einer sehr festen."] 
            },
            { 
                t: "Sich jeden Tag durchquetschen", 
                m: 2, l: 5, a: 15, b: 0, 
                r: "Du ignorierst es und quetschst dich jeden Tag durch den Spalt. Es nervt gewaltig, aber du gibst ihm nicht die Genugtuung einer Reaktion.",
                d: ["Durch den Spalt", "Meine Bürotür geht nur noch halb auf, Egon hat sie mit Warnband gebremst, und ich quetsche mich hindurch, ohne ein Wort. Seitwärts, erst der Bauch. Einmal hing ich fest. Ich habe dann im Türrahmen telefoniert, als wäre das so gedacht."] 
            }
        ]
    },
    // === DR. WICHTIG: THE VISIONARY ===
    {
        id: "rep_ceo_story_1",
		char: "Dr. Wichtig",
        title: "Vision & Panik",
        reqRep: { "Dr. Wichtig": 60 },
        text: "Dr. Wichtig winkt dich in sein Büro. 'Müller! Ich habe eine Vision: Walking-Meetings auf Laufbändern!' Mitten im Satz wird er blass und starrt auf sein Tablet. 'Oh Gott... Das Internet! Da ist ein Video... ich singe 'Barbie Girl'?! Das ist ein Deepfake-Angriff der Konkurrenz! Müller, tun Sie was!'",
        opts: [
            { 
                t: "'Ich lösche das. Niemand hat es gesehen.'", 
                next: "path_ceo_saved",
                rep: { "Dr. Wichtig": 15 },
                m: 10, l: -5, a: 5, b: -10, 
                r: "Du nimmst ihm das Tablet ab. 'Nur Cache-Fehler, Chef. Ich bereinige die Matrix.' Du löschst den Verlauf. Er atmet tief durch. 'Müller, Sie sind ein Fels in der Brandung. Das vergesse ich Ihnen nicht.'",
                d: ["Nur Cache-Fehler", "Ein Video gelöscht, auf dem der Chef 'Barbie Girl' singt, er hält es für einen Angriff. Ich bin ein Fels in der Brandung. Beim Hinausgehen habe ich das Lied gesummt. Er hat dann auch gesummt, die zweite Stimme."] 
            },
            { 
                t: "'Das war die Weihnachtsfeier 2018...'", 
                next: "path_ceo_shame",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Er läuft rot an. 'RAUS! Und vergessen Sie, was Sie gesehen haben!' Du hast die Wahrheit gesagt, aber sein Ego verletzt. Jetzt will er Beweise vernichten.",
                d: ["Weihnachtsfeier 2018", "Dr. Wichtig hält das Video für gefälscht, in dem er 'Barbie Girl' singt, und ich habe ihn an die Weihnachtsfeier 2018 erinnert. Er lief rot an. Raus, hat er gerufen. Auf dem Regal hinter ihm stand noch die Perücke, sie war gekämmt."] 
            },
            { 
                t: "'Die Laufbänder sind eine geniale Idee!'", 
                next: "path_ceo_treadmill",
                rep: { "Dr. Wichtig": 5 },
                m: 20, l: -10, a: 10, b: 5, 
                r: "Er vergisst das Video sofort. 'Ja, oder?! Bestellen Sie drei Stück! Sofort! Wir werden die fitteste Firma der Welt!' Du hast das Video ignoriert, aber jetzt hast du ein Hardware-Problem.",
                d: ["Drei Laufbänder", "Der Chef hatte eine Vision, Besprechungen auf Laufbändern, und im selben Moment fand er sich singend im Internet. Ich habe die Laufbänder gelobt. Damit war das Video vergessen. Drei soll ich bestellen. Der Verkäufer fragte, ob es für ein Fitnessstudio ist."] 
            }
        ]
    },
    {
        id: "rep_ceo_story_2a",
		char: "Dr. Wichtig",
        title: "Finale: Das Jahresgespräch",
        reqRep: { "Dr. Wichtig": 80 },
        reqStory: "path_ceo_saved",
        text: "Der Chef hat gute Laune. 'Müller! Seit Sie die 'Cyber-Attacke' (das Video) diskret abgewehrt haben, schlafe ich besser. Sie sind ein High-Performer. Aber Sie wissen ja... die Wirtschaftslage. Ich kann Ihnen leider keine Gehaltserhöhung geben.' Er lächelt entschuldigend.",
        opts: [
            { 
                t: "Die Leistungsbilanz vorlegen", 
                req: "arg_list_1",
                loot: "contract", 
                rep: { "Dr. Wichtig": 20 },
                m: 15, l: -5, a: -10, b: 20, 
                r: "Du präsentierst die Liste: Überstunden, gerettete Server, Diskretion. Der Chef nickt anerkennend. 'Zahlen lügen nicht, Müller. Ich gebe Ihnen 6% und den Parkplatz direkt am Eingang.' Ein ehrlicher Sieg.",
                d: ["Sechs Prozent", "Dem Chef eine Liste hingelegt, mit Überstunden und geretteten Servern, er wollte mir gerade kein Geld geben. Jetzt sind es sechs Prozent und der Parkplatz am Eingang. Ich habe mich gleich hineingestellt, zu Fuß, das Auto war noch hinten."] 
            },
            { 
                t: "Ohne Beweise verhandeln", 
                rep: { "Dr. Wichtig": -2 },
                m: 15, l: -5, a: 10, b: 0, 
                r: "Er seufzt theatralisch. 'Ich würde ja gerne, aber meine Hände sind gebunden. Nehmen Sie sich einen Keks.' Du gehst leer aus.",
                d: ["Ein Keks", "Um mehr Geld gebeten, ohne etwas in der Hand, und der Chef hat geseufzt, ihm seien die Hände gebunden. Dabei hat er mir den Teller hingehalten. Es war ein Butterkeks. Eine Ecke fehlte, die hatte schon jemand vor mir ausgehandelt."] 
            },
            { 
                t: "Die 'Geheime Liste' vorlegen", 
                req: "arg_list_2",
                loot: "contract", 
                rep: { "Dr. Wichtig": -10 },
                m: 10, l: 5, a: -50, b: 15, 
                r: "Du legst das PDF vor, das zeigt, dass der Azubi mehr verdient als du. Der Chef wird kreidebleich. 'Äh. Das... Systemfehler! Natürlich korrigieren wir das! Sagen wir... 20% mehr? Sofort?' Er unterschreibt zitternd.",
                d: ["Zwanzig Prozent", "Dem Chef eine Liste gezeigt, auf der Kevin mehr verdient als ich, da wurde er weiß. Ein Systemfehler. Ich bekomme zwanzig Prozent mehr. Seine Unterschrift ging bis über den Rand und noch ein Stück auf den Tisch."] 
            }
        ]
    },
    {
        id: "rep_ceo_story_2b",
		char: "Dr. Wichtig",
        title: "Finale: Operation 'Men in Black'",
        reqRep: { "Dr. Wichtig": 50 },
        reqStory: "path_ceo_shame",
        text: "Dr. Wichtig trägt eine Sonnenbrille im Büro. 'Müller. Die Sache von neulich. Ich traue der Cloud nicht mehr. Ich will, dass wir das Internet löschen. Zumindest alle Bilder von 2018. Fangen Sie an.'",
        opts: [
            { 
                t: "'Das geht nicht.'", 
                rep: { "Dr. Wichtig": -20 },
                m: 5, l: 0, a: 10, b: 20, 
                r: "'Sie sind gefeuert! ... Nein, warten Sie, Sie wissen zu viel. Sie sind degradiert zum Toner-Wechsler!' Der Chef ist jetzt dein Feind.",
                d: ["Zum Toner-Wechsler", "Dr. Wichtig will, dass ich das Internet lösche, wenigstens das von 2018. Das geht nicht, habe ich gesagt. Gefeuert, dann doch nicht, ich weiß zu viel. Ich bin jetzt Toner-Wechsler. Das war ich bisher auch, aber ohne Titel."] 
            },
            { 
                t: "'Schauen Sie, ein neuer Chart!'", 
                m: 2, l: 5, a: 0, b: -5, 
                r: "Du zeigst ihm eine bunte Grafik. Er vergisst das Internet kurzzeitig. 'Oh, die Kurve geht nach oben! Das gefällt mir.' Gefahr vertagt.",
                d: ["Die Kurve geht nach oben", "Der Chef saß mit Sonnenbrille da und wollte das Internet gelöscht haben, und ich habe ihm ein buntes Diagramm gezeigt. Es geht nach oben. Das gefiel ihm. Es waren die Ausfälle, aber er hat nur nach der Farbe gefragt."] 
            },
            { 
                t: "'Ich starte den Lösch-Algorithmus.'", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 10, a: 5, b: -10, 
                r: "Du öffnest ein Terminal und pingst Google an. 'Sehen Sie, Chef? Alles weg.' Er nickt zufrieden. 'Gut. Niemand darf meine... äh... die Firmengeheimnisse sehen.' Du hast Ruhe, aber er ist irre.",
                d: ["Alles weg", "Das Internet gelöscht, für Dr. Wichtig, er schämt sich, seit ich ihn {since} an eine Feier erinnert habe. Ich habe Google angepingt. Er sah die Zeilen laufen. Dann hat er sein Handy genommen, um es seiner Frau zu erzählen, im Chat, und es ging hinaus."] 
            }
        ]
    },
    {
        id: "rep_ceo_story_2c",
		char: "Dr. Wichtig",
        title: "Finale: Der Unfall",
        reqRep: { "Dr. Wichtig": 60 },
        reqStory: "path_ceo_treadmill",
        text: "Drei Laufbänder stehen im Serverraum. 'Müller! Testlauf! Schließen Sie Ihren Laptop an und programmieren Sie im Gehen! Tempo 10! Agilität beginnt in den Beinen!' Der Chef drückt den Startknopf.",
        opts: [
            { 
                t: "Ernsthaft versuchen zu arbeiten", 
                m: 30, l: -20, a: 30, b: -10, 
                r: "Du versuchst zu tippen, während du joggst. Dein Code sieht aus wie 'akhjdf874'. Du schwitzt auf die Tastatur. Der Chef ist begeistert: 'Sehen Sie diese Energie!' Dein Leben ist jetzt die Hölle.",
                d: ["akhjdf874", "Im Serverraum stehen drei Laufbänder, ich habe sie {since} selbst gelobt, und jetzt sollte ich im Laufen programmieren. Tempo zehn. Ich habe 'akhjdf874' geschrieben. Der Chef war begeistert. Es ist auch ohne Fehler durchgelaufen, ich weiß nicht, was es tut."] 
            },
            { 
                t: "Kevin draufstellen", 
                rep: { "Kevin": -10, "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: 10, 
                r: "'Kevin ist jung, der schafft das.' Kevin joggt jetzt 8 Stunden am Tag. Er ist fit, aber er hasst dich. Du hast deine Ruhe.",
                d: ["Kevin ist jung", "Auf dem neuen Laufband programmiert jetzt Kevin, der Chef wollte jemanden dabei sehen. Er läuft noch. Wenn man ihm etwas zuruft, antwortet er in halben Sätzen. Ich habe ihm Wasser hingestellt, er kommt immer knapp nicht heran."] 
            },
            { 
                t: "Mitmachen und absichtlich hinfallen", 
                m: 10, l: -5, a: 10, b: 5, 
                r: "Du lässt dich theatralisch vom Band schleudern. Du landest weich in einem Haufen Kabel. 'Arbeitsunfall, Chef!' Er stoppt die Maschine. 'Okay, vielleicht doch zu gefährlich. Projekt gestoppt.' Du hast die IT gerettet.",
                d: ["Arbeitsunfall", "Mich vom Laufband schleudern lassen, mit Absicht, in einen Haufen Kabel. Der Chef hat das Projekt gestoppt. Zu gefährlich. Ich lag noch etwas länger als nötig, wegen der Wirkung, und dann, weil sich ein Netzwerkkabel um mein Knie gewickelt hatte."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_1",
		char: "Dr. Wichtig",
        title: "Das Big Picture",
        reqRep: { "Dr. Wichtig": 20 },
        text: "Dr. Wichtig fängt dich ab. 'Müller! Ich brauche ein Dashboard für den Vorstand. One-Pager. High Level. Ampel-System. Ich will sehen, dass alles grün ist. Verstehen Sie? Alles. Grün.' Seine Augen zucken leicht.",
        opts: [
            { 
                t: "Die echten, roten Live-Daten zeigen", 
                next: "path_ceo_real_panic",
                rep: { "Dr. Wichtig": -5 },
                m: 15, l: -5, a: -5, b: 10,
                r: "Du baust ihm einen Link zum Monitoring. Es blinkt rot (Serverlast) und gelb (Speicher). Der Chef wird blass. 'Oh Gott... sind wir am Ende?' Er wirkt verstört.",
                d: ["Sind wir am Ende", "Dr. Wichtig wollte eine Übersicht für den Vorstand, in der alles grün ist, und ich habe ihm die echten Zahlen gezeigt. Rot und Gelb. Er hat sich hingesetzt. Er hielt sich am Monitor fest, mit beiden Händen, und das Rot schien ihm ins Gesicht."] 
            },
            { 
                t: "Matrix-Code als Bildschirmschoner", 
                next: "path_ceo_cyber",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: 5, a: 5, b: -15,
                r: "Du installierst ein Terminal, auf dem grüner Code runterläuft. Es hat null Funktion. Der Chef starrt fasziniert drauf. 'Das ist es. Das ist die Cloud. Ich kann sie spüren.'",
                d: ["Das ist die Cloud", "Dem Chef einen Bildschirm hingestellt, auf dem grüner Code herunterläuft, er hat keine Funktion. Er könne sie spüren, die Cloud. Er stand sehr nah davor. Als ich ging, bewegte er die Lippen, ich glaube, er hat mitgelesen."] 
            },
            { 
                t: "Ein statisches grünes Bild basteln", 
                next: "path_ceo_fake_green",
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: -5, a: -5, b: -10,
                r: "Du öffnest Paint und malst einen riesigen grünen Punkt. Darunter schreibst du 'ALL SYSTEMS: GO'. Der Chef schaut drauf. 'Perfekt. Das ist die Klarheit, die ich brauche.'",
                d: ["Alles. Grün", "In Paint einen großen grünen Punkt gemalt, für den Vorstand, darunter steht 'ALL SYSTEMS: GO'. Das sei die Klarheit, die er braucht, sagt Dr. Wichtig. Er ist nicht ganz rund. Links hat er eine Beule, da kam Holger herein."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_2a",
		char: "Dr. Wichtig",
        title: "Die Präsentation",
        reqRep: { "Dr. Wichtig": 40 },
        reqStory: "path_ceo_fake_green",
        text: "Der Chef kommt strahlend aus dem Board-Meeting. 'Müller! Ihr grüner Punkt kam super an! Aber der Aufsichtsrat fragt, ob wir den Punkt... dynamischer machen können? Vielleicht blinkend? Für die Synergie?'",
        opts: [
            { 
                t: "'Das frisst zu viel Performance.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: -5, b: -5,
                r: "'Verstehe. Ressourceneffizienz. Guter Punkt, Müller.' Er nickt überzeugt. Der bequeme Weg siegt.",
                d: ["Ressourceneffizienz", "Mein grüner Punkt hat dem Aufsichtsrat gefallen, nun soll er blinken. Das kostet Leistung, habe ich gesagt. Der Chef hat es sich notiert. Ich bin zurück an meinen Platz und habe die Beine hochgelegt, das spart auch."] 
            },
            { 
                t: "Ihm einen Laserpointer geben", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 0, a: -5, b: -10,
                r: "'Wackeln Sie damit auf der Leinwand, Chef. Das ist Interaktivität.' Er probiert es aus und kichert wie ein Kind. 'Genial!'",
                d: ["Interaktivität", "Dem Chef einen Laserpointer gegeben, damit sich der grüne Punkt bewegt, den ich {since} gemalt habe. Er kicherte. Er hat ihn über die Leinwand geschickt, dann über den Flur, und dort saß der Hund. Der Hund wollte dann nicht mehr gehen."] 
            },
            { 
                t: "Animiertes GIF einbauen", 
                rep: { "Dr. Wichtig": 15 },
                m: 10, l: 5, a: 10, b: -15,
                r: "Du tauschst das Bild gegen ein blinkendes GIF. Der Chef nickt ehrfürchtig. 'Jetzt lebt es. Das ist Digitalisierung 4.0.' Du stirbst innerlich ein wenig.",
                d: ["Jetzt lebt es", "Der grüne Punkt für den Vorstand blinkt, ich habe ein GIF daraus gemacht. Digitalisierung 4.0, sagt der Chef. Er hat davor die Brille abgenommen. Ich habe es auf eine Sekunde gestellt, und nach einer Weile haben wir beide im selben Takt geblinzelt."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_2b",
		char: "Dr. Wichtig",
        title: "Panikraum",
        reqRep: { "Dr. Wichtig": 40 },
        reqStory: "path_ceo_real_panic",
        text: "Der Chef steht zitternd in deinem Büro. 'Ich habe auf das Dashboard geschaut. Da war ein gelber Balken bei 'Drucker-Toner'. Müssen wir Insolvenz anmelden? Ich habe schon meine Frau angerufen!'",
        opts: [
            { 
                t: "Das Dashboard auf komplett Grün manipulieren", 
                rep: { "Dr. Wichtig": 20 },
                m: 5, l: -5, a: 5, b: -20,
                r: "Du schaltest die Warnschwelle hoch. Alles wird grün. 'Sehen Sie? Problem gelöst.' Der Chef strahlt: 'Sie sind ein Magier, Müller!'",
                d: ["Sie sind ein Magier", "Dr. Wichtig dachte an Insolvenz, weil auf seiner Übersicht ein gelber Balken war, der Toner. Ich habe die Warnschwelle hochgesetzt. Alles grün. Der Drucker im ersten Stock druckt seit heute in Hellgrau, aber das steht nirgends."] 
            },
            { 
                t: "'Das ist nur eine Warnung.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: 10, b: -5,
                r: "Du erklärst ihm das Ampelsystem wie einem Kleinkind. 'Gelb heißt nur: Achtung.' Er atmet aus. 'Puh. Ich dachte, das wäre wie bei der Kernschmelze. Danke, Müller.'",
                d: ["Gelb heißt Achtung", "Dem Chef erklärt, was Gelb bedeutet, er hatte wegen des Toners schon seine Frau angerufen. Ich habe es mit einer Ampel gemacht, aus drei Kaffeedeckeln. Er hat ausgeatmet. Die Ampel hat er mitgenommen, sie steht bei ihm auf dem Schreibtisch, auf Gelb."] 
            },
            { 
                t: "Kaffee anbieten & lügen", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 5, a: -5, b: -10, 
                r: "Du gibst ihm einen Kaffee. 'Alles okay, Chef. Das ist... äh... der Sonnenstand.' Er entspannt sich sofort. 'Ach so. Na dann.'",
                d: ["Der Sonnenstand", "Ein gelber Balken auf der Übersicht, die ich dem Chef {since} gezeigt habe, und er zitterte. Ich habe ihm Kaffee gegeben. Das ist der Sonnenstand, habe ich gesagt. 'Ach so.' Er ist zum Fenster gegangen und hat kurz hinausgesehen, zur Kontrolle."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_good_2c",
		char: "Dr. Wichtig",
        title: "Der Auserwählte",
        reqRep: { "Dr. Wichtig": 40 },
        reqStory: "path_ceo_cyber",
        text: "Dr. Wichtig trägt jetzt eine Sonnenbrille. Im Büro. 'Müller. Seit ich den Code sehe, verstehe ich alles. Wir müssen tiefer rein. Hacken Sie die Konkurrenz! Oder bestellen Sie Pizza. Aber digital!'",
        opts: [
            { 
                t: "'Bin drin.'", 
                loot: "energy",
                rep: { "Dr. Wichtig": 15 },
                m: 5, l: 10, a: 10, b: -15,
                r: "Du tippst `ping google.de`. Er staunt. 'Wahnsinn.' Er wirft dir eine Dose Energy zu. 'Treibstoff für den Mainframe.'",
                d: ["Bin drin", "Der Chef trägt jetzt Sonnenbrille, seit er grünen Code gesehen hat, und wollte die Konkurrenz hacken. Ich habe Google angepingt. 'Wahnsinn.' Er hat mir eine Dose Energy zugeworfen. Er sieht mit der Brille wenig, sie traf das Fenster."] 
            },
            { 
                t: "'Nehmen Sie die Brille ab.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 2, l: 0, a: -5, b: 10,
                r: "Er schiebt die Brille hoch. 'Spielverderber. Sie haben keine Vision.' Der Zauber ist verflogen.",
                d: ["Keine Vision", "Dr. Wichtig gebeten, die Sonnenbrille abzunehmen, es war im Büro. Er hat sie hochgeschoben und geblinzelt. Ich habe keine Vision, sagt er. Danach sah er sich um, als hätte jemand umgeräumt."] 
            },
            { 
                t: "Pizza per App bestellen", 
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: 5, a: -10, b: -10,
                r: "Du bestellst Pizza. Der Chef hält das für Hacking. 'Wie haben Sie das Essen materialisiert?!' Er zahlt vor lauter Begeisterung.",
                d: ["Pizza, digital", "Dem Chef eine Pizza bestellt, mit der App, er hält es für Hacking. Wie ich das Essen materialisiert habe, wollte er wissen. Er hat bezahlt. Der Bote stand noch in der Tür, und der Chef hat vorsichtig seinen Ärmel berührt."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_1",
		char: "Dr. Wichtig",
        title: "Die Zeitstudie",
        reqRep: { "Dr. Wichtig": -20 },
        text: "Dr. Wichtig steht mit einer Stoppuhr direkt hinter deinem Bürostuhl. Er atmet dir in den Nacken. 'Müller, ich habe gelesen, dass ein Mausklick nur 0,4 Sekunden dauern darf. Sie brauchten gerade 1,2 Sekunden. Wir müssen an Ihrer Effizienz arbeiten.'",
        opts: [
            { 
                t: "'Die Maus ist veraltet.'", 
                next: "path_ceo_mouse",
                m: 10, l: 5, a: 0, b: 0,
                r: "'Das ist die Latenz, Chef. Alte Hardware.' Der Chef runzelt die Stirn. 'Materialfehler? In meiner Firma? Das dulde ich nicht! Ich kümmere mich drum.'",
                d: ["Die Latenz", "Der Chef stand mit einer Stoppuhr hinter mir, 1,2 Sekunden für einen Mausklick, erlaubt sind 0,4. Es liegt an der Maus, habe ich gesagt. Das duldet er nicht. Er hat ihr in den Sensor gesehen und 'Schämen Sie sich' gesagt, ich war nicht sicher, zu wem."] 
            },
            { 
                t: "'Ich klicke schneller, Chef!'", 
                next: "path_ceo_log",
                rep: { "Dr. Wichtig": 5 },
                m: 5, l: -10, a: 15, b: -10,
                r: "Du hämmerst wie ein Specht auf die Maus. Klick-Klick-Klick. Der Chef nickt zufrieden. 'Sehen Sie? Geht doch. Motivation ist alles.'",
                d: ["Wie ein Specht", "Dr. Wichtig hat meine Mausklicks gestoppt, sie sind zu langsam, da habe ich gehämmert. Er war sehr zufrieden. Ich habe dabei zwölf Fenster geöffnet und einen Rasenmäher bestellt, ich habe es an der Bestätigung gemerkt."] 
            },
            { 
                t: "'Ich bin kein Roboter!'", 
                next: "path_ceo_poster",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 15,
                r: "Du drehst dich um. 'Wollen Sie mal klicken?!' Der Chef weicht zurück. 'Oho, Temperament! Das ist unprofessionell, Müller. Ganz schlecht für das Chi des Büros.'",
                d: ["Temperament", "Den Chef gefragt, ob er selbst einmal klicken will, er stand mit einer Stoppuhr hinter mir und atmete. Er ist zurückgewichen. Schlecht für das Chi des Büros. Die Stoppuhr lief noch, er hat sie im Flur angehalten und den Kopf geschüttelt."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_2a",
		char: "Dr. Wichtig",
        title: "Motivations-Offensive",
        reqRep: { "Dr. Wichtig": -40 },
        reqStory: "path_ceo_poster",
        text: "Der Chef kommt zurück. Er trägt ein riesiges Poster unter dem Arm. 'Müller, Ihre negative Aura bremst den Server. Wir hängen das hier auf.' Er klebt ein Bild von einer Katze, die an einem Ast hängt ('Hang in there!'), direkt über deinen Monitor.",
        opts: [
            { 
                t: "Abreißen, sobald er weg ist", 
                m: 5, l: 0, a: -15, b: 5,
                r: "Ratsch. Das Poster landet im Müll. Du fühlst dich sofort besser. Aber wehe, er merkt es.",
                d: ["Ratsch", "Eine Katze am Ast über meinem Monitor, 'Hang in there!', der Chef hat sie aufgehängt, wegen meiner Aura. Als er weg war, kam sie in den Müll. Vier Klebestreifen sind geblieben. Ich sehe jetzt immer auf das Rechteck dazwischen."] 
            },
            { 
                t: "'Danke, ich bin geheilt.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -5, b: 10,
                r: "'Inspirierend, Chef. Wirklich.' Er schaut dich misstrauisch an. 'Ich spüre Ihren Zynismus, Müller. Zynismus ist der Rost am Getriebe des Erfolgs.'",
                d: ["Rost am Getriebe", "Dem Chef für das Katzenposter gedankt, ich sei geheilt. Er hat meinen Zynismus gespürt. Zynismus sei der Rost am Getriebe des Erfolgs, sagte er, und das hat ihm so gut gefallen, dass er es sich auf die Hand geschrieben hat."] 
            },
            { 
                t: "Hängen lassen & Leiden", 
                m: 2, l: 0, a: 20, b: -10,
                r: "Die Katze starrt dich an. Jeden Tag. Jede Stunde. Deine Wut wächst ins Unermessliche, aber der Chef ist zufrieden mit der Deko.",
                d: ["Hang in there", "Über meinem Monitor hängt eine Katze an einem Ast, das ist ein Motivationsposter vom Chef, weil ich {since} gesagt habe, ich sei kein Roboter. Ich habe sie hängen lassen. Sie sieht mich an. Links hat sie eine Kralle mehr als rechts."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_2b",
		char: "Dr. Wichtig",
        title: "Das Upgrade",
        reqRep: { "Dr. Wichtig": -30 },
        reqStory: "path_ceo_mouse",
        text: "Dr. Wichtig knallt eine Verpackung auf deinen Tisch. 'Hier! Die schnellste Maus der Welt! RGB-Beleuchtung, 12.000 DPI. Damit erwarte ich doppelte Produktivität!' Es ist ein billiges China-Modell in Form eines Rennwagens, das extrem hell blinkt.",
        opts: [
            { 
                t: "Es trotz Augenkrebs benutzen", 
                rep: { "Dr. Wichtig": 10 },
                m: 10, l: 0, a: 20, b: -15,
                r: "Das Ding ist unergonomisch und blendet dich. Deine Hand verkrampft nach 5 Minuten. Der Chef nickt im Vorbeigehen: 'Schnittig!'",
                d: ["Schnittig", "Der Chef hat mir die schnellste Maus der Welt gekauft, sie hat die Form eines Rennwagens und blinkt. Ich habe sie benutzt. Nach fünf Minuten hatte ich einen Krampf in der Hand und überall helle Flecken. Sie hupt nicht, das habe ich probiert."] 
            },
            { 
                t: "'Ist leider defekt.'", 
                m: 5, l: 5, a: -5, b: 5,
                r: "Du schneidest heimlich das Kabel an. 'Oje, Chef. Billigware.' Er seufzt. 'Man kann sich auf nichts mehr verlassen. Nehmen Sie die alte.'",
                d: ["Billigware", "Der neuen Maus vom Chef das Kabel angeschnitten, sie blinkte so hell, dass ich die Tasten nicht mehr sah. Billigware, habe ich gesagt. Er hat geseufzt, es sei auf nichts mehr Verlass. In der Schublade hat sie dann noch einmal geblinkt."] 
            },
            { 
                t: "Kevin schenken", 
                rep: { "Kevin": 5, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Kevin flippt aus: 'Boah! RGB!' Der Chef sieht es später. 'Müller? Warum hat der Azubi Ihre High-Performance-Hardware?!' Erklärungsnot.",
                d: ["12.000 DPI", "Die Rennwagen-Maus vom Chef an Kevin verschenkt, sie leuchtet in allen Farben. Er hat 'Boah' gesagt. Dann hat der Chef sie bei ihm stehen sehen. Sie sei nur zur Inspektion dort, habe ich erklärt, und Kevin hat ein Motorgeräusch dazu gemacht."] 
            }
        ]
    },
    {
        id: "rep_ceo_simple_bad_2c",
		char: "Dr. Wichtig",
        title: "Das Klick-Protokoll",
        reqRep: { "Dr. Wichtig": -30 },
        reqStory: "path_ceo_log",
        text: "Der Chef reicht dir einen Stapel Formulare. 'Da Sie ja jetzt schneller klicken, Müller, möchte ich das messen. Bitte tragen Sie jeden Mausklick in diese Liste ein. Mit Uhrzeit und Grund. Für die Transparenz.'",
        opts: [
            { 
                t: "'Das kostet mehr Zeit, als es bringt!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 0, b: 20,
                r: "'Widerworte? Ich sehe schon, Sie blockieren den Fortschritt.' Er nimmt die Zettel wütend wieder mit. Das gibt Minuspunkte im Jahresgespräch.",
                d: ["Für die Transparenz", "Jeden Mausklick sollte ich in eine Liste eintragen, mit Uhrzeit und Grund, weil ich {since} so schnell geklickt habe. Das kostet mehr, als es bringt, habe ich gesagt. Der Chef hat die Zettel wieder mitgenommen, wütend, bis auf einen, der klebte an meinem Ellbogen."] 
            },
            { 
                t: "Gehorsam ausfüllen", 
                m: 60, l: -30, a: 30, b: -20,
                r: "Du verbringst eine Stunde damit, Striche zu machen. 'Klick (Fenster schließen)'. 'Klick (Mail öffnen)'. Du spürst, wie dein Lebenswille schwindet. Der Chef heftet es glücklich ab.",
                d: ["Klick, Fenster schließen", "Eine Stunde lang jeden Mausklick aufgeschrieben, mit Uhrzeit und Grund, der Chef möchte das so. Zum Aufschreiben muss man das Fenster wechseln. Das ist wieder ein Klick. Er hat alles abgeheftet und dabei gesummt."] 
            },
            { 
                t: "Fantasie-Daten eintragen", 
                m: 10, l: 10, a: -5, b: -10,
                r: "Du schreibst einfach '1000 Klicks' und 'Grund: Weltherrschaft'. Der Chef überfliegt es nur. 'Sehr gut. Zahlen sind wichtig.' Hoffentlich liest er es nie genau.",
                d: ["Grund: Weltherrschaft", "'1000 Klicks', Grund: Weltherrschaft, so steht es auf der Liste, die der Chef von mir wollte. Zahlen sind wichtig, sagt er. Er hat das Blatt gelocht und abgeheftet. Auf dem Ordner steht 'Motivation'."] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_1",
		char: "Dr. Wichtig",
        title: "Die Kündigung",
        reqRep: { "Dr. Wichtig": -60 },
        text: "Dr. Wichtig legt ein Blatt Papier auf deinen Tisch. 'Die fristlose Kündigung. Schon unterschrieben. Ich muss nur noch das Datum eintragen. Nennen Sie mir einen EINZIGEN Grund, warum ich das nicht jetzt sofort tun sollte. Und kommen Sie mir nicht mit 'Kompetenz'.' Er zückt seinen Füller.",
        opts: [
            { 
                t: "'Ich mache alles! Auch den Abwasch!'", 
                next: "path_ceo_slave",
                rep: { "Dr. Wichtig": 15 },
                m: 5, l: -10, a: 20, b: -20,
                r: "Du kriechst zu Kreuze. 'Ich werde mich ändern!' Der Chef hält inne. Ein grausames Lächeln erscheint. 'Alles? Soso. Na, das ist doch mal ein Angebot.'",
                d: ["Auch den Abwasch", "Die Kündigung lag schon unterschrieben auf meinem Tisch, es fehlte nur das Datum, und ich habe versprochen, alles zu machen. Auch den Abwasch. Da hat der Chef gelächelt. In der Teeküche standen 19 Tassen, ich habe dann schon einmal angefangen."] 
            },
            { 
                t: "'Ich kenne Ihre Browser-History.'", 
                next: "path_ceo_blackmail",
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 5, a: -5, b: 5,
                r: "Er erstarrt. Der Füller schwebt über dem Papier. 'Das... ist ein Bluff.' Du schweigst und lächelst vielsagend. Er steckt den Füller langsam weg. 'Wir müssen reden.'",
                d: ["Der Füller in der Luft", "Dr. Wichtig wollte mich fristlos hinauswerfen, und ich habe gesagt, ich kenne seine Browser-History. Ich kenne sie nicht. Der Füller blieb in der Luft. Wir müssen reden, sagt er. Auf dem Papier ist ein Klecks, genau dort, wo das Datum hingehört."] 
            },
            { 
                t: "'Ohne mich brennt der Laden.'", 
                next: "path_ceo_sabotage",
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 15,
                r: "Du lachst ihm ins Gesicht. 'Wer fixt denn das WLAN? Kevin? Viel Glück.' Der Chef wird rot. 'Drohen Sie mir?! Das wollen wir doch mal sehen!'",
                d: ["Viel Glück", "Dem Chef ins Gesicht gelacht, er wollte mich fristlos entlassen. Wer dann das WLAN macht, habe ich gefragt, Kevin vielleicht? Er wurde rot. Kevin stand in der Tür, er hatte alles gehört und sagte: 'Stimmt aber.'"] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_2a",
		char: "Dr. Wichtig",
        title: "Der Belastungstest",
        reqRep: { "Dr. Wichtig": -80 },
        reqStory: "path_ceo_sabotage",
        text: "Der Chef kommt wie ein Gewitter rein und reißt das Haupt-Netzwerkkabel aus der Wand. Funken sprühen. 'So, Herr Super-Admin! Wenn Sie so unverzichtbar sind: Reparieren Sie das in 5 Minuten! Sonst fliegen Sie!' Er stoppt die Zeit.",
        opts: [
            { 
                t: "'Ups, kaputt.'", 
                rep: { "Dr. Wichtig": -20 },
                m: 2, l: 0, a: -20, b: 30,
                r: "Du schneidest das Kabel einfach durch. 'Tja. Totalschaden. Brauchen wir wohl externe Hilfe.' Der Chef schreit: 'RAUS!' Aber er kann dich nicht feuern, solange das System steht. Ein gefährliches Spiel.",
                d: ["Durchgeschnitten", "Der Chef hat das Hauptkabel aus der Wand gerissen, in fünf Minuten sollte ich es reparieren, und ich habe es durchgeschnitten. Er schrie. Hinauswerfen kann er mich nicht, solange nichts geht. Ich saß dann zwischen zwei Kabelenden und hielt beide fest."] 
            },
            { 
                t: "Kevin rufen", 
                rep: { "Kevin": -10, "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: -5,
                r: "'Kevin! Lehrstunde!' Kevin flickt das Kabel. Du stehst daneben und nickst wichtig. Der Chef murmelt: 'Delegieren kann er zumindest.' Du bist gerettet.",
                d: ["Lehrstunde", "Fünf Minuten gab mir der Chef für das Kabel, das er selbst aus der Wand gerissen hat, weil ich ihn {since} ausgelacht habe. Ich habe Kevin gerufen. Er flickte, ich nickte. Delegieren könne ich, murmelt der Chef, und Kevin hat sich das Wort aufgeschrieben."] 
            },
            { 
                t: "Unter Hochdruck reparieren", 
                m: 10, l: -20, a: 10, b: -10,
                r: "Du crimpst das Kabel mit zitternden Händen neu. 'Fertig!' Der Chef prüft das Internet. Es geht. 'Hm. Glück gehabt. Weitermachen.' Du hast deinen Job noch, aber deine Nerven sind am Ende.",
                d: ["Fünf Minuten", "Ein Netzwerkkabel neu gecrimpt, der Chef stand mit der Uhr daneben, er hatte es aus der Wand gerissen. Es geht wieder. Glück gehabt, sagt er. Meine Hände haben danach noch eine Weile weitergecrimpt, erst einen Kugelschreiber, dann die Schokolade."] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_2b",
		char: "Dr. Wichtig",
        title: "Der Lakai",
        reqRep: { "Dr. Wichtig": -50 },
        reqStory: "path_ceo_slave",
        text: "Dr. Wichtig ruft dich per Klingel (er hat jetzt eine Klingel für dich). 'Müller! Meine Schuhe sind staubig. Und danach sortieren Sie meine Visitenkarten nach Postleitzahl. Hopp hopp! Dankbarkeit zeigen!'",
        opts: [
            { 
                t: "'Aus Versehen' draufspucken", 
                rep: { "Dr. Wichtig": -30 },
                m: 5, l: 0, a: -20, b: 40,
                r: "Du spuckst auf seinen teuren Leder-Slipper. 'Oh! Wollte nur polieren!' Der Chef tritt nach dir. 'RAUS!'",
                d: ["Nur poliert", "Dem Chef auf den Schuh gespuckt, wie aus Versehen, ich sollte ihn putzen. Er hat jetzt eine Klingel für mich. Er trat nach mir und verlor dabei den Slipper. Der flog mitten in die Visitenkarten, die ich danach sortieren sollte."] 
            },
            { 
                t: "Schuhe putzen & Lächeln", 
                rep: { "Dr. Wichtig": 20 },
                m: 30, l: -10, a: 30, b: -30,
                r: "Du kniest dich hin. Es ist der Tiefpunkt deiner Karriere. Aber der Chef tätschelt dir den Kopf. 'Braver Müller. Kündigung ist vorerst vom Tisch.' Der Job ist gerettet. Vom Stolz ist nichts übrig.",
                d: ["Braver Müller", "Auf Knien die Schuhe vom Chef geputzt, weil ich {since} versprochen habe, alles zu machen. Er hat mir den Kopf getätschelt. Von der Kündigung redet er nicht mehr. Im linken Schuh habe ich mich gesehen, ziemlich deutlich, es ist gute Creme."] 
            },
            { 
                t: "'Ich bin IT-Admin!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 20,
                r: "Du wirfst den Lappen weg. 'Soweit kommt's noch!' Der Chef wird eisig. 'Dann zurück an den PC. Aber ich beobachte Sie!'",
                d: ["Hopp hopp", "Den Lappen weggeworfen, der Chef hatte nach mir geklingelt, wegen seiner staubigen Schuhe. Ich bin IT-Admin. Er beobachtet mich jetzt. Später hat es wieder geklingelt, ich blieb sitzen, und Kevin ist aufgestanden."] 
            }
        ]
    },
    {
        id: "rep_ceo_nemesis_2c",
		char: "Dr. Wichtig",
        title: "Das Schweigegeld",
        reqRep: { "Dr. Wichtig": -70 },
        reqStory: "path_ceo_blackmail",
        text: "Der Chef kommt in dein Büro und schließt die Tür. Er legt einen Umschlag auf den Tisch. 'Müller. Ich weiß nicht, was Sie zu wissen glauben. Aber hier sind 50 Euro Essensgeld. Wir vergessen die Sache mit der Kündigung, und Sie vergessen... die History.'",
        opts: [
            { 
                t: "Das Geld als Waffenstillstand nehmen", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: 5, a: -15, b: -10,
                r: "Du nimmst den Umschlag. 'Welche History, Chef?' Er atmet auf. 'Gut. Weitermachen.' Ihr habt ein schmutziges Geheimnis. (Krise abgewendet).",
                d: ["Essensgeld", "Fünfzig Euro in einem Umschlag, vom Chef, damit ich seine Browser-History vergesse. Ich habe sie genommen. Welche History, habe ich gefragt. Das stimmt sogar, ich habe nie eine gesehen. Außen auf dem Umschlag stand 'Essen', mit einem Smiley."] 
            },
            { 
                t: "'Ich will einen neuen Stuhl.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 10, l: 0, a: -5, b: 10,
                r: "'Sie sind gierig, Müller.' Er notiert es. 'Stuhl ist bestellt. Aber wehe, Sie reden!'",
                d: ["Welche Farbe", "Der Chef wollte mir fünfzig Euro geben, damit ich schweige, und ich habe einen neuen Stuhl verlangt. Ich sei gierig. Notiert hat er ihn trotzdem. Er fragte noch nach der Farbe, und ich war so überrascht, dass ich 'egal' gesagt habe."] 
            },
            { 
                t: "Bluff erhöhen: 'Das reicht nicht.'", 
                rep: { "Dr. Wichtig": -15 },
                m: 5, l: 0, a: -5, b: 30,
                r: "Er knallt die Faust auf den Tisch. 'Jetzt reicht's! Erpressung lasse ich mir nicht bieten! Ich lasse die IT durchleuchten!' Ups. Bogen überspannt.",
                d: ["Das reicht nicht", "Dem Chef gesagt, fünfzig Euro sind zu wenig, dabei weiß ich gar nichts über seine Browser-History, ich habe das {since} nur behauptet. Faust auf den Tisch. Er lässt jetzt die IT durchleuchten. Den Umschlag hat er wieder eingesteckt."] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_good_1",
		char: "Dr. Wichtig",
        title: "Buzzword Bingo",
        reqRep: { "Dr. Wichtig": 10 }, 
        text: "Der Chef stoppt dich auf dem Flur. 'Müller! Ich habe in einem Magazin von 'Hyper-Agilem Cloud-Synergieren' gelesen. Das brauchen wir auch! Sind unsere Server schon hyper-agil?'",
        opts: [
            { 
                t: "'Das ergibt technisch keinen Sinn.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Sein Lächeln verschwindet. 'Sie denken einfach nicht visionär genug, Müller. Immer diese Bedenkenträger.' Er wendet sich ab.",
                d: ["Hyper-agil", "Ob unsere Server hyper-agil sind, wollte der Chef wissen, das hat er aus einem Magazin, und ich habe gesagt, es ergibt keinen Sinn. Ich denke nicht visionär. Das Magazin lag später im Altpapier, es war die Kundenzeitschrift einer Apotheke."] 
            },
            { 
                t: "'Nur, wenn wir die Blockchain nutzen.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "Seine Augen weiten sich. 'Blockchain! Genial! Notieren Sie das für das nächste All-Hands-Meeting!' Er ist begeistert, aber du hast dir potenziell Mehrarbeit eingebrockt.",
                d: ["Für das All-Hands", "Dem Chef geraten, hyper-agil nur mit Blockchain zu machen, es war ein Witz. 'Genial!' Jetzt ist es ein Punkt für das All-Hands-Meeting, mit meinem Namen dahinter. Ich habe das Wort dann nachgeschlagen, und die Seite wollte mir etwas verkaufen."] 
            },
            { 
                t: "'Natürlich, Chef. Voll synergistisch.'", 
                rep: { "Dr. Wichtig": 10 },
                m: 5, l: -5, a: -5, b: -5, 
                r: "Er nickt gravitätisch. 'Hervorragend. Ich wusste, auf Sie ist Verlass. Weitermachen!' Er geht zufrieden weiter. Du hast nichts getan, aber gepunktet.",
                d: ["Voll synergistisch", "Voll synergistisch, habe ich dem Chef gesagt, er wollte im Flur wissen, ob unsere Server hyper-agil sind. Er ging zufrieden weiter. Hinter mir stand Holger mit einem Lieferschein und wollte wissen, ob wir das im Lager haben."] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_good_2",
		char: "Dr. Wichtig",
        title: "Privater IT-Support",
        reqRep: { "Dr. Wichtig": 30 }, 
        text: "Dr. Wichtig ruft dich in sein Büro. Er wirkt verzweifelt. 'Müller, höchste Diskretion. Meine Golf-App auf dem Privat-iPad synct nicht mehr mit meiner Rolex. Das ist ein Notfall!'",
        opts: [
            { 
                t: "Gegenleistung fordern: 'Das kostet aber.'", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: 5, a: 0, b: 0, 
                r: "Du forderst einen extra Pausen-Tag. Er brummt. 'Unverschämt. Aber na gut.' Er hat Respekt vor deinem Verhandlungsgeschick.",
                d: ["Ein freier Tag", "Für die Golf-App vom Chef einen freien Tag verlangt, sie sprach nicht mehr mit seiner Rolex. Er hat gebrummt und dann zugestimmt. Den Tag darf ich mir aussuchen, sagt er, nur keinen, an dem er golft, da könnte ja wieder etwas sein."] 
            },
            { 
                t: "'Einmal Neustart, Chef.'", 
                rep: { "Dr. Wichtig": 15 },
                m: 15, l: -10, a: -5, b: -10, 
                r: "Du löst das Problem in zwei Minuten. Der Chef atmet auf. 'Sie sind mein Retter. Mein Handicap war in Gefahr!' Du bist sein heimlicher Held.",
                d: ["Das Handicap", "Das iPad vom Chef neu gestartet, seine Golf-App wollte nicht mit der Uhr. Zwei Minuten. Ich bin sein Retter. Er hat mir dann gezeigt, wie er abschlägt, ohne Schläger, und dabei die Lampe getroffen, sie pendelte noch, als ich ging."] 
            },
            { 
                t: "'Ich bin nur für Firmen-Hardware zuständig.'", 
                rep: { "Dr. Wichtig": -10 },
                m: 2, l: 0, a: 5, b: 15, 
                r: "Er starrt dich an. 'Ich BIN die Firma, Müller!' Er tippt wütend selbst auf dem iPad herum. Keine gute Idee.",
                d: ["Er ist die Firma", "Nur für Firmengeräte zuständig, habe ich dem Chef gesagt, es ging um Golf auf seinem privaten iPad. Er sei die Firma. Dann hat er selbst getippt. Durch die Tür hörte man es lange klicken, und am Ende sagte eine Frauenstimme: 'Bitte wählen Sie eine Sprache.'"] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_bad_1",
		char: "Dr. Wichtig",
        title: "Mikromanagement",
        reqRep: { "Dr. Wichtig": -10 }, 
        text: "Der Chef steht stumm hinter deinem Stuhl und beobachtet dich beim Tippen. Nach zwei Minuten räuspert er sich. 'Sie nutzen den kleinen Finger gar nicht für die Shift-Taste. Das ist ineffizient.'",
        opts: [
            { 
                t: "'Ich arbeite so am besten.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Beratungsresistent!', schnaubt er. 'Deshalb kommen wir in Deutschland nicht voran.' Er notiert sich etwas auf seinem Klemmbrett.",
                d: ["Der kleine Finger", "Der Chef stand hinter mir und sah mir beim Tippen zu, ich nehme den kleinen Finger nicht für die Shift-Taste. So arbeite ich am besten, habe ich gesagt. Das kam auf sein Klemmbrett. Er schreibt übrigens mit der ganzen Faust."] 
            },
            { 
                t: "Demonstrativ das 10-Finger-System googeln", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du öffnest ein Tipp-Tutorial. Er schaut kurz zu. 'Sehen Sie? Weiterbildung on the job.' Er ist zufrieden, du verlierst Zeit.",
                d: ["asdf jklö", "Vor den Augen vom Chef einen Tippkurs gestartet, weil ihm mein kleiner Finger zu faul war. Weiterbildung, sagt er. Es dauerte, 'asdf jklö', immer wieder. Am Ende bekam ich eine Urkunde mit einem Frosch darauf, er hat sie sich zeigen lassen."] 
            },
            { 
                t: "Aushalten & Nicken", 
                rep: { "Dr. Wichtig": 5 },
                m: 10, l: -5, a: 15, b: 0, 
                r: "Du presst ein Lächeln hervor. 'Werde ich üben, Chef.' Er klopft dir gönnerhaft auf die Schulter und geht. Du kochst innerlich.",
                d: ["Werde ich üben", "Dem Chef versprochen, den kleinen Finger zu üben, er hatte mir zwei Minuten lang beim Tippen zugesehen. Er hat mir auf die Schulter geklopft. Ich habe den Finger dann auch benutzt, für die Escape-Taste, sehr oft und sehr fest."] 
            }
        ]
    },
    {
        id: "rep_ceo_filler_bad_2",
		char: "Dr. Wichtig",
        title: "Die Spontan-Rede",
        reqRep: { "Dr. Wichtig": -30 }, 
        text: "Du bist auf dem Weg zur Toilette. Der Chef fängt dich ab. 'Müller! Gut, dass ich Sie treffe. Ich brauche ein Sounding-Board.' Er hält einen 20-minütigen Monolog über die 'Philosophie des agilen Heißgetränks'.",
        opts: [
            { 
                t: "Wortlos wegschleichen", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: -10, b: 10, 
                r: "Während er die Augen schließt, um einen Gedanken zu formen, biegst du leise in den Flur ab. Er merkt es erst später, ist aber zu stolz, es zuzugeben.",
                d: ["Leise in den Flur", "Der Chef hielt mir eine Rede über Heißgetränke, ich war auf dem Weg zur Toilette, und als er die Augen zumachte, bin ich abgebogen. Auf Zehenspitzen. Als ich zurückkam, sprach er noch. An meiner Stelle stand jetzt ein Paketbote."] 
            },
            { 
                t: "Zuhören & Applaudieren", 
                rep: { "Dr. Wichtig": 10 },
                m: 25, l: 10, a: 5, b: -5, 
                r: "Du verlierst eine halbe Stunde Arbeitszeit, aber der Chef fühlt sich wie Steve Jobs. 'Gutes Gespräch, Müller!'",
                d: ["Sounding-Board", "Zwanzig Minuten die Philosophie des agilen Heißgetränks, vom Chef, ich wollte eigentlich zur Toilette. Am Ende habe ich geklatscht. 'Gutes Gespräch, Müller!' Ich hatte kein Wort gesagt. Danach bin ich gerannt."] 
            },
            { 
                t: "'Mein Server brennt!'", 
                rep: { "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -5, b: 15, 
                r: "Du lügst, um zu entkommen. 'Immer diese Ausreden', murmelt er beleidigt und lässt dich gehen. Er sagt es leise genug, dass du es hören sollst.",
                d: ["In die falsche Richtung", "'Mein Server brennt', habe ich gerufen, damit der Chef mit seinem Vortrag über Kaffee aufhört. Er war beleidigt. Der Serverraum liegt links. Ich bin nach rechts gelaufen, zur Toilette, und er hat mir nachgesehen."] 
            }
        ]
    },
    // === FRAU ELSTER: THE KEEPER OF THE NUMBERS ===
    {
        id: "rep_elster_story_1",
		char: "Frau Elster",
        title: "Die Inventur",
        reqRep: { "Frau Elster": 60 },
        text: "Frau Elster steht mit einer Lupe an der Kaffeemaschine. 'Die Kaffeebohnen-Ratio entspricht nicht der Norm DIN-404. Das ist Verschwendung!' Sie zückt ihr schwarzes Notizbuch. Du bemerkst feine weiße Haare auf ihrem sonst perfekten Blazer.",
        opts: [
            { 
                t: "'Haben Sie keine Hobbys?'", 
                next: "path_elster_audit",
                rep: { "Frau Elster": -15 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Sie blickt dich eisig an. 'Mein Hobby ist Effizienz. Und ich glaube, ich habe gerade eine Ineffizienz in Ihrer Personalakte gefunden.' Sie notiert deinen Namen rot.",
                d: ["In Rot", "Ob sie keine Hobbys hat, habe ich Frau Elster gefragt, sie prüfte mit der Lupe die Kaffeebohnen, nach DIN-404. Jetzt steht mein Name in ihrem schwarzen Buch. In Rot. Sie hat ihn unterstrichen, mit Lineal, und dann noch einmal nachgemessen."] 
            },
            { 
                t: "'Sind das Katzenhaare?'", 
                next: "path_elster_cat",
                rep: { "Frau Elster": 15 },
                m: 15, l: 5, a: 5, b: 0, 
                r: "Sie erstarrt. Ihr Gesicht wird weich. 'Das ist Rüdiger. Er haart im Winter so sehr.' Sie zeigt dir sofort 50 Fotos auf ihrem Handy. Du hörst geduldig zu. Eis gebrochen.",
                d: ["Rüdiger haart", "Auf Frau Elsters Blazer waren weiße Haare, und ich habe gefragt, ob die von einer Katze sind. Rüdiger heißt er. Fünfzig Fotos. Auf dem einundzwanzigsten schläft er auf einem Aktenordner, da hat sie mir die Lupe gegeben, damit ich die Pfoten sehe."] 
            },
            { 
                t: "'Ich fülle Formular 7B aus.'", 
                next: "path_elster_frame",
                rep: { "Frau Elster": 5 },
                m: 10, l: -5, a: 10, b: -5, 
                r: "Sie nickt anerkennend. 'Gut. Endlich jemand, der Prozesse versteht. Kommen Sie später in mein Büro, ich habe da einen... technischen Vorgang.'",
                d: ["Formular 7B", "Die Kaffeebohnen-Ratio entspricht nicht der Norm, sagt Frau Elster, und ich habe angeboten, Formular 7B auszufüllen. So hat mich hier noch niemand angesehen. Ich soll später zu ihr kommen. Das Formular gibt es wirklich, es hat ein Feld für Sonstiges."] 
            }
        ]
    },
    {
        id: "rep_elster_story_2a",
		char: "Frau Elster",
        title: "Finale: Der Rotstift",
        reqRep: { "Frau Elster": 80 },
        reqStory: "path_elster_cat",
        text: "Große Budget-Sitzung. Frau Elster sitzt wie eine Richterin am Tisch. Sie hält ihren roten Stift drohend über der Zeile 'IT-Abteilung'. Sie sieht dich an. Es geht um deine Existenz (und deinen neuen Server).",
        opts: [
            { 
                t: "'Wir brauchen das Geld!'", 
                rep: { "Frau Elster": -5 },
                m: 10, l: 0, a: 10, b: 0, 
                r: "Sie zuckt mit den Schultern. 'Zahlen lügen nicht. Und Ihre Zahlen sind schwach.' Sie kürzt um 20%. Tja.",
                d: ["Minus zwanzig Prozent", "Wir brauchen das Geld, habe ich in der Budget-Sitzung gesagt, Frau Elster hatte den roten Stift über der IT. Minus zwanzig Prozent. Nach Rüdiger habe ich nicht gefragt. Beim Aufstehen fiel mir ein Katzenhaar vom Ärmel, genau auf unsere Zeile."] 
            },
            { 
                t: "Nach Rüdiger fragen", 
                loot: "cat_pic", 
                rep: { "Frau Elster": 20, "Dr. Wichtig": 5 },
                m: 5, l: 0, a: -20, b: -10, 
                r: "Du fragst laut: 'Hat Rüdiger die Diät vertragen?' Sie seufzt theatralisch. 'Ach, er leidet so!' Sie streicht stattdessen das Marketing-Budget. 'Die IT ist essenziell.' Sie schiebt dir heimlich ein Foto von Rüdiger zu.",
                d: ["Er leidet so", "In der Budget-Sitzung laut gefragt, ob Rüdiger die Diät verträgt. Er leidet. Frau Elster hat dann beim Marketing gestrichen statt bei uns. Unter dem Tisch kam ein Foto zu mir herüber, er sitzt darauf vor einer leeren Schüssel und sieht einen an."] 
            },
            { 
                t: "'Ich weiß von Ihren Privat-Telefonaten!'", 
                rep: { "Frau Elster": -30, "Dr. Wichtig": -10 },
                m: 10, l: 0, a: 30, b: 20, 
                r: "Ihr Blick wird tödlich. 'Unterstellungen? Ich leite sofort ein Compliance-Verfahren ein.' Sie streicht dein Budget komplett. Der Chef nickt ihr zu. Das ging nach hinten los.",
                d: ["Unterstellungen", "Frau Elster in der Budget-Sitzung mit ihren Privat-Telefonaten gedroht, es sollte helfen. Sie hat die ganze Zeile IT gestrichen, mit Lineal. Der Chef nickte. Der neue Server stand auch in der Zeile, man konnte ihn unter dem Rot noch lesen."] 
            }
        ]
    },
    {
        id: "rep_elster_story_2b",
		char: "Frau Elster",
        title: "Finale: Vertrauliche Angelegenheit",
        reqRep: { "Frau Elster": 70 },
        reqStory: "path_elster_frame",
        text: "Frau Elster winkt dich in ihr Büro und schließt die Jalousien. 'Das bleibt unter uns. Mein digitaler Bilderrahmen... er zeigt Rüdiger nicht mehr an. Wenn ich Rüdiger nicht sehe, werde ich... ungemütlich. Das ist ein nicht-autorisiertes Privatgerät. Helfen Sie mir.'",
        opts: [
            { 
                t: "'Private Hardware ist verboten.'", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "Sie wird rot. 'Raus! Und vergessen Sie das Budget für den neuen Drucker.' Du hast dich an die Regeln gehalten, aber eine mächtige Feindin geschaffen.",
                d: ["Private Hardware", "Frau Elster hatte die Jalousien geschlossen, ihr Bilderrahmen zeigt Rüdiger nicht mehr an, das ist ihr Kater. Private Geräte sind verboten, habe ich gesagt. Raus. Den neuen Drucker kann ich auch vergessen. Der alte hat später 'Paper empty' gemeldet, er war voll."] 
            },
            { 
                t: "'Ist der Kater etwas... dick?'", 
                rep: { "Frau Elster": -20 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Totenstille. 'Rüdiger ist flauschig, nicht dick!' Sie wirft dich raus. Das war ein fataler Fehler.",
                d: ["Flauschig, nicht dick", "In Frau Elsters Büro gefragt, ob ihr Kater nicht etwas dick ist. Es wurde sehr still. Dabei hatte sie mich {since} eigens zu sich bestellt. Ich stand dann draußen, den Schraubenzieher noch in der Hand, und drinnen redete sie dem Bilderrahmen gut zu."] 
            },
            { 
                t: "'Formatierung gefixt. Da ist er wieder.'", 
                rep: { "Frau Elster": 15 },
                m: 20, l: -5, a: 10, b: -5, 
                r: "Rüdiger erscheint in HD. Frau Elster lächelt (es sieht gruselig aus). 'Er ist so majestätisch. Danke. Ich werde Ihre nächste Spesenabrechnung... wohlwollend prüfen.'",
                d: ["Majestätisch", "Bei geschlossenen Jalousien Frau Elsters Bilderrahmen formatiert, jetzt zeigt er Rüdiger wieder, in HD. Sie hat gelächelt. Man sieht dabei einen Eckzahn. Meine nächste Spesenabrechnung will sie wohlwollend prüfen, das hat sie sich notiert, mit Bleistift."] 
            }
        ]
    },
    {
        id: "rep_elster_story_2c",
		char: "Frau Elster",
        title: "Finale: Die Sonderprüfung",
        reqRep: { "Frau Elster": 50 },
        reqStory: "path_elster_audit",
        text: "Frau Elster sitzt auf DEINEM Stuhl, als du reinkommst. 'Guten Morgen. Aufgrund Ihres respektlosen Verhaltens führe ich eine spontane Inventur Ihres Büromaterials durch. Wo sind die 3 Kugelschreiber aus Q1 2023?'",
        opts: [
            { 
                t: "'Haben Sie keinen Friseur-Termin?'", 
                rep: { "Frau Elster": -20, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 30, b: 20, 
                r: "Das war zu viel. Sie schreibt einen Bericht wegen 'Insurbordination'. Der Chef zitiert dich später zu sich. Du hast jetzt Krieg an zwei Fronten.",
                d: ["Kein Friseur-Termin", "Frau Elster saß auf meinem Stuhl und zählte meine Kugelschreiber, und ich habe gefragt, ob sie keinen Friseur-Termin hat. Sie schrieb einen Bericht, und ich musste zum Chef. Als ich zurückkam, war mein Stuhl ganz hoch gestellt, ich finde den Hebel nicht."] 
            },
            { 
                t: "'Feueralarm!' rufen und den Knopf drücken", 
                m: 5, l: 5, a: 0, b: 30, 
                r: "Du löst den Alarm aus, um der Situation zu entkommen. Teuer, dumm, aber effektiv. Frau Elster rennt raus (mit dem Aktenordner).",
                d: ["Der rote Knopf", "Den Feueralarm gedrückt, weil Frau Elster auf meinem Stuhl saß und drei Kugelschreiber von 2023 suchte. Das ganze Haus stand auf dem Parkplatz. Sie hatte den Ordner dabei. Quer über alle Köpfe hat sie mich angesehen und weitergezählt."] 
            },
            { 
                t: "Sich entschuldigen & Kaffee holen", 
                rep: { "Frau Elster": 5 },
                m: 15, l: -5, a: 10, b: 0, 
                r: "Du gibst klein bei. 'Es tut mir aufrichtig leid.' Sie nippt am Kaffee. 'Na gut. Ich belasse es bei einer Verwarnung. Aber meine Augen sind überall.'",
                d: ["Drei Kugelschreiber", "Mir fehlen drei Kugelschreiber aus dem ersten Quartal 2023, Frau Elster hat meinen Tisch geprüft, weil ich {since} nach ihren Hobbys gefragt habe. Ich habe mich entschuldigt und Kaffee geholt. Eine Verwarnung. Unterschrieben habe ich sie mit einem der drei."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_1",
		char: "Frau Elster",
        title: "Der Cent-Krimi",
        reqRep: { "Frau Elster": 20 },
        text: "Frau Elster steht völlig aufgelöst im Flur. Sie rauft sich die Haare (eine Strähne hat sich gelöst!). 'Müller! Die Portokasse! Es fehlen 0,02 Euro! Ich habe schon dreimal nachgezählt. Wenn die Bilanz nicht stimmt, kann ich nicht schlafen!'",
        opts: [
            { 
                t: "'Hier sind 2 Cent.'", 
                next: "path_elster_coin",
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du kramst in deiner Hosentasche und hältst ihr eine Münze hin. Sie starrt das Geldstück an, als wäre es radioaktiv. 'Sie wollen das... einfach so ausgleichen? Ohne Beleg?'",
                d: ["Ohne Beleg", "In Frau Elsters Portokasse fehlten zwei Cent, sie war ganz aufgelöst, und ich habe ihr welche hingehalten. Einfach so, ohne Beleg. Sie hat die Münze nicht angefasst. Wir standen da, und irgendwann ist mir der Arm schwer geworden, von zwei Cent."] 
            },
            { 
                t: "'Was würde Rüdiger tun?'", 
                next: "path_elster_chill",
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Ihr Blick wird weich. 'Rüdiger? Der würde die Münze unter das Sofa kicken.' Sie lächelt verträumt. 'Er ist so ein kleiner Rebell.'",
                d: ["Unter das Sofa", "Frau Elster suchte zwei Cent und raufte sich die Haare, da habe ich gefragt, was Rüdiger tun würde. Er würde sie unter das Sofa kicken. Sie hat gelächelt. Dann hat sie eine Strähne wieder festgesteckt, und auf der anderen Seite fiel eine heraus."] 
            },
            { 
                t: "'Ich schreibe ein Such-Skript.'", 
                next: "path_elster_excel",
                rep: { "Frau Elster": 10 },
                m: 15, l: -5, a: 10, b: -5,
                r: "Du öffnest Excel. 'Lassen Sie mich mal ran.' Sie schaut dir über die Schulter und atmet schwer. 'Seien Sie vorsichtig mit den Makros!'",
                d: ["Vorsicht mit den Makros", "Für Frau Elster ein Skript geschrieben, das in der Portokasse nach zwei Cent sucht. Sie stand hinter mir und atmete. Bei jedem Enter hat sie meine Schulter festgehalten. Es liefen 1.400 Zeilen durch, und sie hat jede einzeln mitgelesen."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_2a",
		char: "Frau Elster",
        title: "Excel-Magie",
        reqRep: { "Frau Elster": 40 },
        reqStory: "path_elster_excel",
        text: "Frau Elster strahlt dich an. 'Sie haben es gefunden! Ein Rundungsfehler in Zelle Z99! Das ist... wunderschön. Ich habe noch nie jemanden gesehen, der SVERWEIS so elegant nutzt.'",
        opts: [
            { 
                t: "'Daten lügen nie.'", 
                loot: "energy",
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "'Hier, nehmen Sie diesen Energy Drink. Den habe ich von Kevin konfisziert. Sie brauchen Treibstoff für dieses Gehirn.'",
                d: ["Treibstoff", "Ein Rundungsfehler in Zelle Z99, das waren die zwei Cent von Frau Elster, mein Skript hat ihn gefunden. Sie hat mir einen Energy Drink gegeben, konfisziert, von Kevin. Er kam vorbei, als ich trank, und hat die Dose erkannt, an einer Delle."] 
            },
            { 
                t: "'Nennen Sie mich den Zahlen-Flüsterer.'", 
                rep: { "Frau Elster": 10 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "Sie kichert (!). 'Übertreiben Sie nicht. Aber ja, Sie haben Talent. Vielleicht sollten Sie ins Controlling wechseln?' Um Gottes Willen, nein.",
                d: ["Zahlen-Flüsterer", "Frau Elster hat gekichert, weil ich mich Zahlen-Flüsterer genannt habe, die zwei Cent waren in Zelle Z99. Dann wollte sie mich ins Controlling holen. Ich bin dort einmal an der Tür vorbeigegangen. Es war nichts zu hören, gar nichts, dabei waren alle da."] 
            },
            { 
                t: "Rechnung stellen: 'Macht 50 Euro Consultant-Gebühr.'", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 5, b: 10, 
                r: "Ihr Lächeln verschwindet. 'Humor ist im Kassenwesen unangebracht.' Sie geht zurück an die Arbeit. Stimmung gekillt.",
                d: ["Netto oder brutto", "Zwei Cent für Frau Elster gefunden und ihr dafür fünfzig Euro berechnet, als Scherz. Humor ist im Kassenwesen unangebracht. Sie war schon an der Tür, da kam sie noch einmal zurück und fragte, ob das netto oder brutto war."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_2b",
		char: "Frau Elster",
        title: "Buchungssatz",
        reqRep: { "Frau Elster": 30 },
        reqStory: "path_elster_coin",
        text: "Frau Elster kommt mit einem Formular zu dir. 'Ich habe Ihre 2 Cent als 'Außerordentlichen Ertrag durch Mitarbeiter-Spende' verbucht. Hier ist die Quittung. Danke. Aber machen Sie das nie wieder, das bringt meine Tabellen durcheinander.'",
        opts: [
            { 
                t: "'Setzen Sie es von der Steuer ab.'", 
                rep: { "Frau Elster": 2 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "Sie seufzt. 'Steuerrecht ist kein Witz, Müller.' Aber sie lächelt dabei leicht. Sie weiß deine pragmatische Art heimlich zu schätzen.",
                d: ["Mitarbeiter-Spende", "Meine zwei Cent sind verbucht, als außerordentlicher Ertrag, Frau Elster hat mir eine Quittung gebracht. Sie soll es von der Steuer absetzen, habe ich gesagt. Kein Witz, sagt sie. Der Mundwinkel ging trotzdem hoch, sie hat ihn mit dem Formular verdeckt."] 
            },
            { 
                t: "Quittung essen", 
                rep: { "Frau Elster": -10 },
                m: 2, l: -5, a: -10, b: 10, 
                r: "Du steckst den Zettel in den Mund. Elster schreit auf: 'DAS WAR EIN DOKUMENT!' Sie rennt weg, um ein Duplikat zu erstellen. Du Freak.",
                d: ["Nicht zum Verzehr", "Die Quittung für meine zwei Cent gegessen, vor Frau Elster. Es schmeckt nach Stempel. Sie schrie und lief los, um ein Duplikat zu machen. Auf dem steht jetzt oben 'Nicht zum Verzehr', mit Datum und Unterschrift."] 
            },
            { 
                t: "'Wird nicht wieder vorkommen.'", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: -5, b: -5, 
                r: "Sie nickt streng. 'Gut. Ordnung muss sein. Auch im Chaos.' Sie heftet den Beleg ab. Du fühlst dich seltsam gemaßregelt, aber sie mag dich.",
                d: ["Ein sehr breiter Rücken", "Frau Elster hat die zwei Cent verbucht, die ich ihr {since} hingehalten habe, und ich soll das nie wieder tun. Ich habe es versprochen. Den Beleg hat sie in einen neuen Ordner geheftet. Mein Name steht darauf, und der Rücken ist sehr breit."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_good_2c",
		char: "Frau Elster",
        title: "Katzen-Content",
        reqRep: { "Frau Elster": 40 },
        reqStory: "path_elster_chill",
        text: "Frau Elster hat die 2 Cent vergessen. Stattdessen zeigt sie dir auf ihrem Handy ein Video. 'Schauen Sie mal. Rüdiger hat gestern einen Karton zerfetzt. Ist das nicht pure Lebensfreude? Ich wünschte, ich wäre auch so wild.'",
        opts: [
            { 
                t: "'Besser als Kevin bei der Arbeit.'", 
                rep: { "Frau Elster": 5, "Kevin": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Sie lacht tatsächlich. 'Oh ja! Rüdiger ist viel kompetenter.' Ihr lästert 5 Minuten über Azubis. Das verbindet.",
                d: ["Viel kompetenter", "Frau Elster hat mir ein Video gezeigt, Rüdiger zerfetzt einen Karton, und ich fand ihn besser als Kevin bei der Arbeit. Sie hat laut gelacht. Fünf Minuten über Azubis. Dann kam Kevin herein, mit einem Karton, und wusste nicht, warum wir beide aufhörten."] 
            },
            { 
                t: "Zurück zur Arbeit: 'Ich muss los.'", 
                m: 2, l: -5, a: 5, b: -5, 
                r: "Sie wirkt enttäuscht. 'Ach so. Ja natürlich. Die Pflicht ruft.' Der magische Moment ist vorbei.",
                d: ["Ach so", "Frau Elster wollte mir ihren Kater mit einem Karton zeigen, und ich habe gesagt, ich muss los. 'Ach so.' Sie hat das Handy eingesteckt. Ich musste gar nicht los. An meinem Platz habe ich dann einen Karton flach gefaltet und an ihn gedacht."] 
            },
            { 
                t: "'Ein Prachtkater.'", 
                rep: { "Frau Elster": 10 },
                m: 10, l: 10, a: 5, b: 0, 
                r: "Sie strahlt. 'Ja, nicht wahr? Danke, dass Sie zugehört haben. Die anderen verstehen das nicht.' Du hast jetzt einen Stein im Brett bei der Buchhaltung.",
                d: ["Prachtkater", "Ein Video von Rüdiger gesehen, er zerfetzt einen Karton, mit Ton. Ein Prachtkater, habe ich gesagt. Frau Elster strahlte. Sie wäre auch gern so wild, sagt sie. Auf ihrem Tisch lag später ein Umschlag, der war nicht geöffnet, sondern aufgerissen."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_1",
		char: "Frau Elster",
        title: "Der fehlende Beleg",
        reqRep: { "Frau Elster": -20 },
        text: "Frau Elster blockiert deinen Weg. Sie wedelt mit einem Aktenordner. 'Müller! In Ihrer Reisekostenabrechnung von 2019 fehlt ein Parkschein über 1,50 Euro! Das ist Steuerbetrug! Wenn Sie den nicht bis Mittag beibringen, leite ich eine Sonderprüfung ein!'",
        opts: [
            { 
                t: "Ihr das Kleingeld vor die Füße werfen", 
                next: "path_elster_coins",
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: -5, b: 5,
                r: "Du kramst in der Tasche und wirfst ihr 2 Euro vor die Füße. 'Da! Stimmt so!' Sie starrt entsetzt auf die Münzen am Boden. 'Das... ist Bestechung! Und Respektlosigkeit!'",
                d: ["Stimmt so", "Frau Elster Kleingeld vor die Füße geworfen, ihr fehlte ein Parkschein von 2019, über 1,50 Euro. Bestechung, sagt sie. Bücken wollte sich keiner von uns. Eine der Münzen ist unter den Kopierer gerollt, das hat sie auch notiert."] 
            },
            { 
                t: "Einen neuen Beleg basteln", 
                next: "path_elster_fake",
                m: 10, l: 5, a: 5, b: 0, 
                r: "Du gehst an den PC, öffnest Photoshop und bastelst in 5 Minuten einen täuschend echten Parkschein. 'Hier, per Mail.'",
                d: ["Mit Knick", "In fünf Minuten einen Parkschein gebastelt, von 2019, über 1,50 Euro, Frau Elster hatte eine Sonderprüfung angedroht. Er ist sehr schön geworden. Nur die Uhrzeit war schwierig, ich weiß nicht mehr, wann ich 2019 geparkt habe."] 
            },
            { 
                t: "'Ich suche im Keller-Archiv!'", 
                next: "path_elster_dust",
                rep: { "Frau Elster": 5 },
                m: 30, l: -10, a: 20, b: 0,
                r: "Du verbringst 30 Minuten im staubigen Archiv. Du hustest, schwitzt und suchst nach einem Schnipsel Papier von vor 5 Jahren. Frau Elster wartet oben mit verschränkten Armen.",
                d: ["Eine halbe Stunde Staub", "Im Archiv einen Parkschein gesucht, 1,50 Euro, von 2019, Frau Elster nennt es Steuerbetrug. Eine halbe Stunde. Ich habe dabei auch meinen Arbeitsvertrag gefunden und ein Stück darin gelesen. Sie wartete oben an der Treppe, mit verschränkten Armen."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_2a",
		char: "Frau Elster",
        title: "Die Abmahnung",
        reqRep: { "Frau Elster": -40 },
        reqStory: "path_elster_coins",
        text: "Ein offizieller Brief liegt auf deinem Tisch. 'Verweis wegen unsachgemäßer Übergabe von Geldmitteln und Gefährdung des Betriebsfriedens.' Frau Elster lächelt kühl von der Tür herüber. 'Ordnung muss sein, Herr Müller.'",
        opts: [
            { 
                t: "Entschuldigung heucheln", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Es tut mir leid.' Sie nickt gnädig. 'Einsicht ist der erste Weg zur Besserung.' Du ballst die Faust in der Tasche.",
                d: ["Einsicht", "Wegen des Kleingelds, das ich Frau Elster {since} vor die Füße geworfen habe, lag ein Verweis auf meinem Tisch. Es tut mir leid, habe ich gesagt. Sie hat gnädig genickt. In der Hosentasche hatte ich die Faust und in der Faust ein altes Bonbon."] 
            },
            { 
                t: "Brief zerreißen", 
                m: 2, l: 0, a: 5, b: 5,
                r: "Du zerreißt das Papier. Elster zuckt nicht mal. 'Das Original liegt sicher im Safe. Das war nur die Kopie für Ihre Akte.' Sie hat gewonnen.",
                d: ["Nur die Kopie", "Einen Verweis von Frau Elster zerrissen, vor ihren Augen, in acht Teile. Das Original liegt im Safe. Dann hat sie mir das Klebeband hingestellt, ich musste den Empfang noch bestätigen, und das Feld dafür war auf Teil sieben."] 
            },
            { 
                t: "Aus Rache ihren Tacker verstecken", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du schleichst in ihr Büro und legst ihren Tacker ganz oben auf den Schrank. Sie ist klein. Sie wird ihn nie erreichen. Ein kindischer, aber süßer Sieg.",
                d: ["Oben auf dem Schrank", "Frau Elsters Tacker liegt jetzt ganz oben auf dem Schrank, sie hat mir einen Verweis geschrieben. Sie ist klein. Ich musste selbst auf einen Stuhl steigen. Dort oben lagen schon eine Lochzange und ein Lineal, ich bin wohl nicht der Erste."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_2b",
		char: "Frau Elster",
        title: "CSI: Buchhaltung",
        reqRep: { "Frau Elster": -30 },
        reqStory: "path_elster_fake",
        text: "Frau Elster kommt mit einer Lupe an deinen Platz. Sie hat deinen ausgedruckten Fake-Beleg dabei. 'Merkwürdig. Das Papier fühlt sich zu neu an für 2019. Und die Schriftart... ist das Arial 11 oder 11.5? Ich werde das im Labor prüfen lassen.'",
        opts: [
            { 
                t: "Panisch Kaffee drüberkippen", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 10, b: 5,
                r: "Du stößt 'versehentlich' deine Tasse um. Der Beleg ist ruiniert. 'Huch!' Elster kreischt: 'Beweisvernichtung!' Aber sie kann nichts mehr nachweisen.",
                d: ["Beweisvernichtung", "Frau Elster kam mit der Lupe, wegen des Parkscheins, den ich {since} gebastelt habe, und ich habe Kaffee darübergekippt. Sie kreischte. Den Rest hat sie zum Trocknen ans Fenster gehängt. Er sieht jetzt wirklich aus wie von 2019."] 
            },
            { 
                t: "'Sie brauchen eine neue Brille.'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Das ist Standard-Thermopapier, Frau Elster. Werden Ihre Augen schlechter?' Sie blinzelt verunsichert. 'Vielleicht...'",
                d: ["Arial 11,5", "Frau Elster gefragt, ob ihre Augen schlechter werden, sie hatte meinen selbst gemachten Parkschein unter der Lupe. Sie hat geblinzelt und lange die Brille geputzt. Ich habe auf den Boden gesehen. Es ist 11,5, das erkennt man sofort."] 
            },
            { 
                t: "Geständnis vermeiden & fliehen",
                m: 2, l: 5, a: 0, b: 0, 
                r: "'Server-Notfall!' Du rennst weg. Sie steht da und analysiert weiter die Pixel. Knapp entkommen.",
                d: ["Server-Notfall", "Vor Frau Elster weggelaufen, sie prüfte die Schriftart auf einem Parkschein, den ich gebastelt hatte. Server-Notfall, habe ich gerufen. Dann stand ich im Serverraum, und es lief alles. Ich habe eine Weile gewartet und ein Kabel gerade gezogen."] 
            }
        ]
    },
    {
        id: "rep_elster_simple_bad_2c",
		char: "Frau Elster",
        title: "Papierkram",
        reqRep: { "Frau Elster": -30 },
        reqStory: "path_elster_dust",
        text: "Du legst den verknitterten, staubigen Parkschein triumphierend auf ihren Tisch. 'Hier! 1,50 Euro! Sind Sie jetzt zufrieden?' Frau Elster nimmt ihn mit spitzen Fingern. 'Er ist geknickt. Und da ist ein Kaffeefleck. Den muss ich erst bügeln, bevor ich ihn abhefte.'",
        opts: [
            { 
                t: "'Rüdiger würde ihn fressen.'", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du spielst die Katzen-Karte. Sie lächelt kurz. 'Ja... Rüdiger liebt Papier.' Die Situation ist entschärft.",
                d: ["Rüdiger liebt Papier", "Der Parkschein aus dem Archiv war Frau Elster zu geknickt, sie wollte ihn erst bügeln, und ich habe gesagt, Rüdiger würde ihn fressen. Sie hat gelächelt. Kurz. Auf dem Foto, das sie mir dann gezeigt hat, sitzt er auf einem Locher."] 
            },
            { 
                t: "'Soll ich ihn auch noch bügeln?'", 
                rep: { "Frau Elster": 10 },
                m: 10, l: -10, a: 15, b: 0,
                r: "Du stehst im Pausenraum und bügelst einen Kassenzettel. Die Kollegen lachen dich aus. Elster nickt zufrieden: 'Sehr ordentlich, Müller.'",
                d: ["Ohne Dampf", "Im Pausenraum einen Parkschein gebügelt, von 2019, über 1,50 Euro. Die Leute haben gelacht. Frau Elster war zufrieden. Einer hat mir dann noch seine Krawatte hingelegt, wo das Eisen schon heiß war, und die habe ich auch gemacht."] 
            },
            { 
                t: "'HEFTEN SIE IHN EINFACH AB!'", 
                rep: { "Frau Elster": -5, "Dr. Wichtig": -2 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du verlierst die Nerven. Sie zuckt zusammen. 'Kein Grund für diesen Ton.' Sie locht ihn ein (schief). Rache im Kleinen.",
                d: ["Schief gelocht", "Frau Elster angeschrien, sie soll den Parkschein einfach abheften, ich hatte ihn {since} eine halbe Stunde lang gesucht. Sie ist zusammengezuckt. Dann hat sie ihn gelocht, schief, und mich dabei angesehen. Das eine Loch geht genau durch die 1,50."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_1",
		char: "Frau Elster",
        title: "Das Budget-Embargo",
        reqRep: { "Frau Elster": -60 },
        text: "Eine E-Mail von Frau Elster (CC: Chef, HR, Hausmeister): 'Aufgrund chaotischer Zustände in der IT ist das Budget bis auf Weiteres gesperrt. Jeder Bleistift muss einzeln bei mir beantragt werden (Formular 12-B, dreifache Ausfertigung).'",
        opts: [
            { 
                t: "'Dann klauen wir eben Büromaterial.'", 
                next: "path_elster_theft",
                rep: { "Frau Elster": -20 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "Du organisierst einen Raubzug im Materiallager. Toner, Papier, Tacker. 'Selbstbedienung!', rufst du. Das ist Anarchie.",
                d: ["Selbstbedienung", "Frau Elster hat das Budget gesperrt, jeder Bleistift braucht ein Formular, da haben wir das Materiallager geräumt. Toner, Papier, Tacker. Es war ein großes Durcheinander. Ich habe jetzt vier Tacker und keine einzige Klammer."] 
            },
            { 
                t: "'Ich fülle die Anträge aus...'", 
                next: "path_elster_forms",
                rep: { "Frau Elster": 15 }, 
                m: 30, l: -20, a: 20, b: 0,
                r: "Eine halbe Stunde lang füllst du Formulare für einen Radiergummi aus. Frau Elster steht daneben und stoppt die Zeit. 'Schreiben Sie leserlicher!'",
                d: ["Ein Radiergummi", "Eine halbe Stunde lang Formulare für einen Radiergummi ausgefüllt, 12-B, dreifach, das Budget ist gesperrt. Frau Elster hat die Zeit gestoppt. Auf dem dritten Blatt habe ich mich verschrieben, und dafür hätte ich den Radiergummi gebraucht."] 
            },
            { 
                t: "Malicious Compliance: 'Ich schicke ihr ALLE Logs!'", 
                next: "path_elster_spam",
                rep: { "Frau Elster": -10 },
                m: 20, l: -10, a: -5, b: 5,
                r: "Du druckst die Server-Logs der letzten 10 Jahre aus. 5000 Seiten. 'Hier, für Ihre Prüfung.' Sie wird unter Papier begraben. Das ist eine Kriegserklärung.",
                d: ["5000 Seiten", "Für Frau Elster die Server-Logs von zehn Jahren ausgedruckt, 5000 Seiten, zur Prüfung, weil sie uns das Geld gesperrt hat. Ich kam mit der Sackkarre. Danach sah man von ihr nur noch die Stirn, und die bewegte sich langsam von links nach rechts."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_2a",
		char: "Frau Elster",
        title: "Die Nadel im Heuhaufen",
        reqRep: { "Frau Elster": -80 },
        reqStory: "path_elster_spam",
        text: "Frau Elster betritt ohne Anklopfen dein Büro. Sie sieht müde aus, aber triumphiert. 'Ich habe Ihre 5000 Seiten gelesen. Auf Seite 4021, Zeile 12, haben Sie 2018 eine Maus bestellt, aber nie inventarisiert. Das ist Unterschlagung. Ich rufe die Revision.'",
        opts: [
            { 
                t: "'Druckfehler.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 20, b: 30, 
                r: "Sie glaubt dir nicht. Der Vorgang landet beim Chef. Das wird noch ewig in deiner Akte stehen.",
                d: ["Seite 4021", "Frau Elster hat die 5000 Seiten gelesen, die ich ihr {since} gebracht habe, und auf Seite 4021 fehlt eine Maus von 2018. Druckfehler, habe ich gesagt. Nun liegt es beim Chef. Im Stapel steckte ein Lesezeichen, aus Stoff, mit einer Katze darauf."] 
            },
            { 
                t: "'Sie haben meine Logs gelesen? Datenschutz!'", 
                m: 10, l: 0, a: 0, b: 10, 
                r: "Patt-Situation. Sie zögert. 'Wir beobachten uns gegenseitig, Müller.' Der Kalte Krieg geht weiter.",
                d: ["Patt", "Eine Maus von 2018 habe ich nie inventarisiert, das steht in meinen Logs, und Frau Elster hat sie gelesen. Datenschutz, habe ich gerufen. Sie hat gezögert. Jetzt beobachten wir uns. In der Teeküche haben wir später gleichzeitig umgerührt."] 
            },
            { 
                t: "'Ich bin ein Idiot! Mein Fehler!'", 
                rep: { "Frau Elster": 30, "Dr. Wichtig": -10 }, 
                m: 10, l: 0, a: 10, b: 20, 
                r: "Du senkst das Haupt. 'Ich habe sie verloren! Ich bin unwürdig!' Du zahlst die Maus privat. Sie nickt milde. 'Immerhin stehen Sie dazu.' Anzeige abgewendet.",
                d: ["Unwürdig", "Vor Frau Elster das Haupt gesenkt, wegen einer Maus, die ich 2018 bestellt und nie eingetragen habe. Ich zahle sie privat. Sie hat milde genickt und eine Quittung geschrieben. Ich glaube, die Maus liegt bei mir zu Hause, an ihr hängt ein Radiowecker."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_2b",
		char: "Frau Elster",
        title: "Taschenkontrolle",
        reqRep: { "Frau Elster": -80 },
        reqStory: "path_elster_theft",
        text: "Frau Elster und der Sicherheitsdienst stehen am Ausgang. 'Taschenkontrolle! Wir vermissen 5 Packungen Kopierpapier.' Deine Tasche ist verdächtig eckig.",
        opts: [
            { 
                t: "Kevin beschuldigen", 
                rep: { "Kevin": -20 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "'Kevin hat mir das untergeschoben!' Sie glauben dir nicht wirklich, aber Kevin wird verhört. Du bist ein furchtbarer Kollege.",
                d: ["Die Sache mit dem Drehstuhl", "Am Ausgang hat man fünf Packungen Kopierpapier in meiner Tasche gefunden, und ich habe gesagt, das war Kevin. Sie haben ihn verhört. Er hat alles zugegeben, auch eine Sache mit einem Drehstuhl, von der niemand etwas wusste."] 
            },
            { 
                t: "Alles zurückgeben und einen Donut drauflegen", 
                rem: "donut",
                rep: { "Frau Elster": 25 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du packst aus. Und legst deinen Pausen-Snack als 'Zinsen' dazu. 'Ich hatte... einen schwachen Moment.' Sie nimmt den Donut. 'Na gut. Ich vergesse das. Einmal.'",
                d: ["Zinsen", "Fünf Packungen Kopierpapier zurückgegeben, am Ausgang, vor dem Sicherheitsdienst, und einen Donut daraufgelegt, als Zinsen. Einmal vergisst sie es, sagt Frau Elster. Den Donut hat sie kurz in der Hand gewogen und dann in ein Formular gewickelt."] 
            },
            { 
                t: "Einfach rennen!", 
                m: 2, l: 10, a: -5, b: 50, 
                r: "Du sprintest am Pförtner vorbei. Du entkommst, aber du bist jetzt offiziell ein Krimineller im eigenen Haus.",
                d: ["2500 Blatt", "Mit fünf Packungen Kopierpapier am Pförtner vorbeigerannt, Frau Elster wollte in meine Tasche sehen, weil ich {since} das Materiallager geplündert habe. Papier ist schwer. Ich saß dann hinter den Containern und musste wieder hinein, meine Jacke hing noch oben."] 
            }
        ]
    },
    {
        id: "rep_elster_nemesis_2c",
		char: "Frau Elster",
        title: "Formfehler",
        reqRep: { "Frau Elster": -50 },
        reqStory: "path_elster_forms",
        text: "Frau Elster kommt mit deinen Anträgen zurück. Alle sind rot markiert. 'Sie haben mit blauem Kuli unterschrieben. Vorschrift ist schwarz (Dokumentenechtheit). Alles nochmal. Und tackern Sie diesmal gerade.'",
        opts: [
            { 
                t: "Durchdrehen und das Papier essen", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: -10, b: 20, 
                r: "Du stopfst dir den Antrag in den Mund. Sie starrt dich entsetzt an. 'Sie sind ja ein Tier.' Sie geht rückwärts raus. Du hast Ruhe, aber einen Papiergeschmack im Mund.",
                d: ["Wie ein Tier", "Meine Anträge kamen zurück, alle rot, weil ich {since} mit blauem Kuli unterschrieben habe, und ich habe einen davon gegessen. Frau Elster ging rückwärts hinaus. Der Durchschlag schmeckt anders als das Original."] 
            },
            { 
                t: "In Tränen ausbrechen", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du brichst zusammen. 'Ich kann nicht mehr!' Sie wirkt betreten. 'Na gut. Ich... ich drücke ein Auge zu. Nehmen Sie den blauen Kuli.' Mitleid funktioniert.",
                d: ["Ein Taschentuch", "Vor Frau Elster geweint, weil auf meinen Anträgen Blau ist und Schwarz sein muss. Sie drückt ein Auge zu. Den blauen Kuli darf ich behalten. Sie hat mir ein Taschentuch gegeben, ein einzelnes, und es auf einer kleinen Liste abgestrichen."] 
            },
            { 
                t: "'Jawohl, Frau Elster.'", 
                rep: { "Frau Elster": 20 },
                m: 45, l: -20, a: 30, b: -10,
                r: "Du schreibst alles neu. 45 Minuten Lebenszeit verschwendet. Sie prüft es. 'Besser. Budget für einen Bleistift ist freigegeben.'",
                d: ["Ein Bleistift", "Eine Dreiviertelstunde lang Anträge abgeschrieben, in Schwarz, und gerade getackert, wie Frau Elster es will. Genehmigt ist ein Bleistift. Er kam mit der Hauspost. Er ist nicht gespitzt, für den Spitzer gibt es ein eigenes Formular."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_good_1",
		char: "Frau Elster",
        title: "Der Sparfuchs",
        reqRep: { "Frau Elster": 10 }, 
        text: "Frau Elster mustert dich am Drucker. 'Ich habe in den Logs gesehen, dass Sie Ihre Handbücher standardmäßig beidseitig und in Graustufen drucken. Vorbildlich.'",
        opts: [
            { 
                t: "'Ich nutze auch nur halbe Blätter.'", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie zieht eine Augenbraue hoch. 'Sarkasmus. Wie bedauerlich.' Du hast die gute Stimmung ruiniert.",
                d: ["Halbe Blätter", "Frau Elster hat mich am Drucker gelobt, weil ich beidseitig und in Grau drucke. Ich nehme auch nur halbe Blätter, habe ich gesagt. Wie bedauerlich. Sie ging, und in dem Moment hat der Drucker ein Blatt eingezogen und es genau in der Mitte zerrissen."] 
            },
            { 
                t: "'Umweltschutz und Kostenkontrolle.'", 
                rep: { "Frau Elster": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Ein seltenes, echtes Lächeln huscht über ihr Gesicht. 'Wenn nur das Marketing auch so denken würde. Weiter so.' Du bist auf einem guten Weg.",
                d: ["Ein seltenes Lächeln", "Ich drucke beidseitig und in Graustufen, das hat Frau Elster in den Logs gefunden, und ich habe etwas von Kostenkontrolle gesagt. Sie hat gelächelt. Hinter ihr holte jemand vom Marketing ein Plakat aus dem Fach, ganz in Pink, und hielt es sich vor den Bauch."] 
            },
            { 
                t: "'Farbe ist eh leer.'", 
                rep: { "Frau Elster": 2 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Pragmatismus aus der Not heraus. Akzeptabel.' Sie widmet sich wieder ihren Akten.",
                d: ["Aus der Not heraus", "Die Farbe ist leer, das war die Wahrheit, als Frau Elster mich lobte, weil ich in Graustufen drucke. Akzeptabel. Sie hat die Patrone herausgenommen, neben dem Ohr geschüttelt und sie mir dann zurückgegeben."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_good_2",
		char: "Frau Elster",
        title: "Neues Spielzeug",
        reqRep: { "Frau Elster": 30 }, 
        text: "Frau Elster hält ein kleines, glitzerndes Objekt in der Hand. 'Herr Müller. Schauen Sie mal. Ein neues Halsband für Rüdiger. Mit GPS-Tracker. Können Sie die App auf meinem Handy einrichten?'",
        opts: [
            { 
                t: "'Klar, zeig her.'", 
                rep: { "Frau Elster": 15 },
                m: 15, l: -5, a: -5, b: 0, 
                r: "Du richtest die App ein. Rüdiger ist gerade in der Küche. Frau Elster ist verzückt. 'Sie sind ein Schatz, Herr Müller.'",
                d: ["Rüdiger ist in der Küche", "Die App für Rüdigers neues Halsband eingerichtet, mit GPS, Frau Elster war verzückt. Er war in der Küche. Wir haben dem Punkt eine Weile zugesehen. Dann bewegte er sich sehr schnell in den Flur, und sie hat 'Nein!' gerufen."] 
            },
            { 
                t: "Datenschutz-Bedenken äußern", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'Die Server stehen in China, Frau Elster.' Sie schnappt das Halsband weg. 'Rüdiger hat nichts zu verbergen!' Thema beendet.",
                d: ["Nichts zu verbergen", "Frau Elster gesagt, dass die Server von Rüdigers neuem Halsband in China stehen. Er hat nichts zu verbergen. Damit war das Thema beendet. An der Tür hat sie sich noch einmal umgedreht und gefragt, ob die dort auch sein Gewicht sehen."] 
            },
            { 
                t: "'Kevin macht das.'", 
                rep: { "Frau Elster": -2 },
                m: 2, l: 10, a: 0, b: 0, 
                r: "Sie rümpft die Nase. 'Diesem Azubi vertraue ich Rüdigers Daten nicht an. Dann eben nicht.' Du hast dir Arbeit gespart, aber keine Pluspunkte gesammelt.",
                d: ["Rüdigers Daten", "Rüdiger hat ein Halsband mit GPS bekommen, und die App soll Kevin einrichten, habe ich Frau Elster gesagt. Dem gibt sie die Daten nicht. Kevin stand daneben. Er wollte wissen, wer Rüdiger ist und ob er selbst auch so ein Halsband haben kann."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_bad_1",
		char: "Frau Elster",
        title: "Tacker-Inspektion",
        reqRep: { "Frau Elster": -10 }, 
        text: "Frau Elster steht vor deinem Schreibtisch und hält deinen Tacker hoch. 'Inventarnummer 402-A. Der gehört in Raum 12. Warum befindet er sich auf Ihrem Schreibtisch?'",
        opts: [
            { 
                t: "Entschuldigen & zurückbringen", 
                rep: { "Frau Elster": 5 },
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du stehst auf und trägst den Tacker persönlich zwei Räume weiter. Frau Elster nickt. 'Ordnung muss sein.' Deine Geduld wird auf die Probe gestellt.",
                d: ["Nummer 402-A", "Einen Tacker zwei Räume weiter getragen, Inventarnummer 402-A, Frau Elster ging mit. In Raum 12 steht ein Tisch, sonst nichts. Ich habe ihn daraufgestellt. Sie hat ihn noch gerade gerückt und dann das Licht ausgemacht."] 
            },
            { 
                t: "'Ich habe den schon immer!'", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "'Gewohnheitsrecht existiert hier nicht!' Sie konfisziert den Tacker rigoros. Du musst deine Papiere jetzt knicken.",
                d: ["Gewohnheitsrecht", "Frau Elster hat mir den Tacker weggenommen, er gehört in Raum 12, dabei habe ich ihn schon immer. Ich knicke meine Papiere jetzt an der Ecke. Zweimal, dann halten sie. Eines sah am Ende aus wie ein Schwan, das habe ich so abgegeben."] 
            },
            { 
                t: "Einfach ignorieren", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du tippst einfach weiter. Sie schnaubt, nimmt den Tacker und trägt dich in ihre schwarze Liste ein.",
                d: ["Raum 12", "Weitergetippt, während Frau Elster neben mir meinen Tacker hochhielt, er gehöre in Raum 12. Sie hat geschnaubt und ihn mitgenommen. Ich stehe jetzt auf ihrer schwarzen Liste. Getippt hatte ich nur Leerzeichen, vier Zeilen."] 
            }
        ]
    },
    {
        id: "rep_elster_filler_bad_2",
		char: "Frau Elster",
        title: "Die Stoppuhr",
        reqRep: { "Frau Elster": -30 }, 
        text: "Du kommst mit einem Kaffee zurück an den Platz. Frau Elster drückt demonstrativ auf eine Stoppuhr. '7 Minuten und 43 Sekunden für ein Heißgetränk. Die Vorgabe für Bildschirmpausen sind 5 Minuten.'",
        opts: [
            { 
                t: "'ICH ARBEITE AUCH NACH 16:30 UHR!'", 
                rep: { "Frau Elster": -10, "Dr. Wichtig": 5 },
                m: 5, l: -5, a: 20, b: 5, 
                r: "Du wirst laut. Sie zuckt nicht mal mit der Wimper. 'Unbezahlte Überstunden sind ein Compliance-Risiko. Ich melde das HR.'",
                d: ["7 Minuten 43", "Gebrüllt, dass ich auch nach halb fünf noch arbeite, Frau Elster hat gestoppt, wie lange ich für einen Kaffee brauche. Das meldet sie jetzt auch. Die Stoppuhr lief dabei weiter, sie hat das Brüllen mitgemessen."] 
            },
            { 
                t: "Kaffee exen und sofort arbeiten", 
                rep: { "Frau Elster": 10 },
                m: 2, l: -10, a: 15, b: -5, 
                r: "Du schluckst den heißen Kaffee in einem Zug runter. Es verbrennt dir die Zunge, aber sie ist befriedigt. 'Vorbildlich.'",
                d: ["In einem Zug", "Für einen Kaffee brauche ich sieben Minuten und 43 Sekunden, das hat Frau Elster gestoppt, da habe ich ihn in einem Zug getrunken. Er war heiß. 'Vorbildlich.' Ich wollte etwas antworten, aber mit der Zunge ging kein S."] 
            },
            { 
                t: "'Die Maschine musste heizen.'", 
                rep: { "Frau Elster": 2 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Sie notiert es sich. 'Technisches Versagen. Akzeptabel, aber grenzwertig.'",
                d: ["Die Maschine musste heizen", "Frau Elster stand mit der Stoppuhr an meinem Platz, fünf Minuten sind erlaubt, ich hatte fast acht. Die Maschine musste heizen, habe ich gesagt. Grenzwertig. Später stand sie vor der Kaffeemaschine und drückte wieder auf die Uhr."] 
            }
        ]
    },
    // === MARKUS: THE CLOSER ===
    {
        id: "rep_markus_story_1",
		char: "Markus",
        title: "Markus im Angriffsmodus",
        reqRep: { "Markus": 60 },
        text: "Markus fängt dich ab und rückt seine Krawatte zurecht. 'Müller! Gut, dass ich Sie sehe. Ich muss gleich zum Großkunden. Ich brauche Admin-Rechte, um die Firewall zu umgehen. Der Kunde will unsere 'Cloud-KI' sehen (die wir gar nicht haben). Bauen Sie mir was!'",
        opts: [
            { 
                t: "'Ich baue dir einen HTML-Dummy.'", 
                next: "path_markus_success",
                rep: { "Markus": 15 },
                m: 20, l: -10, a: -10, b: 10, 
                r: "Du hackst schnell eine Webseite zusammen, die blinkt und 'Lade Daten...' anzeigt. Markus klopft dir hart auf den Rücken. 'Guter Mann! Das ist Mindset! Wir sehen uns auf der Yacht!'",
                d: ["Lade Daten", "Für Markus eine Webseite gebaut, die blinkt und 'Lade Daten...' anzeigt, er will sie einem Großkunden als KI zeigen. Er hat mir hart auf den Rücken geklopft. Wir sehen uns auf der Yacht. Bei mir ist das Fenster noch offen, es lädt."] 
            },
            { 
                t: "'Sicherheitsrisiko. Nein.'", 
                next: "path_markus_failure",
                rep: { "Markus": -10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Markus schnaubt verächtlich. 'Typisch IT. Bedenkenträger! Wegen Leuten wie Ihnen macht Deutschland keinen Umsatz!' Er stürmt wütend davon.",
                d: ["Cloud-KI", "Keine Admin-Rechte für Markus, er wollte an der Firewall vorbei, für eine KI, die wir nicht haben. Wegen mir macht Deutschland keinen Umsatz. Er stürmte um die Ecke, seine Krawatte kam ein wenig später nach."] 
            },
            { 
                t: "'Verkauf ihm doch Excel als KI.'", 
                next: "path_markus_joke",
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus hält inne. Seine Augen leuchten auf. 'Excel... mit Makros? Das ist genial! 'Quantum Sheets'! Danke, Müller!' Er rennt los. Oh nein.",
                d: ["Quantum Sheets", "Er soll ihm doch Excel verkaufen, habe ich Markus geraten, ein Kunde wollte eine KI. Seine Augen haben geleuchtet. Dann ist er losgerannt. Ich rief ihm nach, dass das ein Witz war, aber er hatte schon das Handy am Ohr."] 
            }
        ]
    },
    {
        id: "rep_markus_story_2a",
		char: "Markus",
        title: "Finale: Provision",
        reqRep: { "Markus": 80 },
        reqStory: "path_markus_success",
        text: "Markus kommt in dein Büro. Er trägt eine Sonnenbrille (drinnen). 'Müller. Sie haben unterschrieben. 10 Millionen Volumen. Der Kunde war begeistert von dem Ladebalken. Ich kriege einen Bonus, von dem Sie sich ein Haus kaufen könnten.' Er stellt eine schwere Flasche auf den Tisch.",
        opts: [
            { 
                t: "Nach Anteil fragen: 'Ich will 10%.'", 
                rep: { "Markus": -10 },
                m: 10, l: 0, a: 20, b: 10, 
                r: "Markus lacht kalt. 'Übertreiben Sie es nicht, Tippse. Seien Sie froh, dass Sie hier arbeiten dürfen.' Er nimmt die Flasche wieder mit. Gier wird bestraft.",
                d: ["Zehn Prozent", "Zehn Millionen, der Kunde hat unterschrieben, wegen der Webseite, die ich Markus {since} gebaut habe. Ich wollte zehn Prozent. Da hat er die Flasche wieder mitgenommen. Er trug drinnen eine Sonnenbrille und ist damit noch an den Türrahmen gestoßen."] 
            },
            { 
                t: "'Ich mache nur meinen Job.'", 
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "Markus hebt die Schultern. 'Ihr Verlust. Mehr für mich.' Er geht kopfschüttelnd. Du hast deine Integrität, aber keinen Whisky.",
                d: ["Mehr für ihn", "Markus hat für zehn Millionen einen Ladebalken von mir verkauft und wollte mir eine schwere Flasche geben. Ich mache nur meinen Job, habe ich gesagt. Mehr für ihn. Auf meinem Tisch ist noch ein runder Abdruck davon."] 
            },
            { 
                t: "Die Flasche annehmen", 
                loot: "scotch_bottle", 
                rep: { "Markus": 20 },
                m: 5, l: -20, a: -30, b: -20, 
                r: "Es ist ein 30 Jahre alter Single Malt. 'Für die Nerven', zwinkert Markus. 'Wir verstehen uns.' Du bist jetzt Teil des 'Inner Circle'.",
                d: ["Für die Nerven", "Von Markus eine Flasche Whisky bekommen, dreißig Jahre alt, der Kunde hat den Ladebalken für eine KI gehalten. Ich bin jetzt im 'Inner Circle'. Soweit ich es sehe, sind das Markus und ich und die Flasche, und die steht hinter dem Toner."] 
            }
        ]
    },
    {
        id: "rep_markus_story_2b",
		char: "Markus",
        title: "Finale: Entgangener Gewinn",
        reqRep: { "Markus": 50 },
        reqStory: "path_markus_failure",
        text: "Markus knallt erst die Tür auf, dann seine Mappe auf deinen Tisch. 'Der Kunde hat abgesagt. Er wollte Innovation sehen, ich konnte ihm nur Sicherheitsprotokolle zeigen. Wissen Sie, was Sie der Firma gerade gekostet haben?!'",
        opts: [
            { 
                t: "'Tja, kein Skill, kein Deal.'", 
                rep: { "Markus": -20 },
                m: 5, l: 5, a: -10, b: 10, 
                r: "Ein Wort zu weit. 'Passen Sie auf, Müller. Der Wind kann sich drehen.' Du hast jetzt einen Feind im Vertrieb.",
                d: ["Kein Skill, kein Deal", "Markus ist der Großkunde abgesprungen, weil ich ihm {since} keine Admin-Rechte gegeben habe, und dann habe ich auch noch gelacht. Der Wind kann sich drehen, sagt er. Seine Mappe lag noch da. Drin waren Sicherheitsprotokolle und ein Golfhandschuh."] 
            },
            { 
                t: "'Vorschrift ist Vorschrift.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus wedelt das Thema weg. 'Langweiler.' Er geht, um jemanden beim Golfspielen zu bestechen.",
                d: ["Langweiler", "Markus hat seinen Kunden verloren, er konnte ihm nur Sicherheitsprotokolle zeigen. Vorschrift ist Vorschrift, habe ich gesagt. Er hat gewedelt und ist Golf spielen gegangen. Die Tür stand noch offen, ich habe sie zugemacht, leise."] 
            },
            { 
                t: "'Ich habe uns vor einer Klage bewahrt.'", 
                rep: { "Dr. Wichtig": 5, "Markus": -5 },
                m: 10, l: 0, a: 10, b: -5, 
                r: "'Pff. Juristen-Geschwätz. Erfolg braucht Risiko!' Er ist immer noch sauer, aber dein Argument sitzt.",
                d: ["Juristen-Geschwätz", "Markus hat die Tür aufgeknallt, der Kunde will nicht mehr, und ich habe gesagt, ich habe uns vor einer Klage bewahrt. Er war noch sauer, als er ging. Draußen hörte ich ihn dann jemanden fragen, was so eine Klage eigentlich kostet."] 
            }
        ]
    },
    {
        id: "rep_markus_story_2c",
		char: "Markus",
        title: "Finale: Quantum Sheets",
        reqRep: { "Markus": 65 },
        reqStory: "path_markus_joke",
        text: "Markus lehnt an der Tür. 'Müller! Excel war der Hammer! Der Kunde dachte, die bunten Zellen sind neuronale Netze. Wir haben den Vertrag! Aber jetzt müssen wir das wirklich bauen. Können Sie Excel KI beibringen?'",
        opts: [
            { 
                t: "Kevin beauftragen", 
                rep: { "Kevin": -10, "Markus": 5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Kevin macht das.' Kevin sitzt jetzt weinend vor einer Tabelle mit 10.000 Zeilen. Markus ist zufrieden.",
                d: ["10.000 Zeilen", "Markus hat Excel als KI verkauft, und jetzt muss sie jemand bauen. Kevin macht das. Er saß weinend vor einer Tabelle mit 10.000 Zeilen. Ich habe ihm gezeigt, wie man eine Zelle gelb macht, danach ging es kurz besser."] 
            },
            { 
                t: "'Klar, dauert aber 2 Jahre.'", 
                rep: { "Markus": 10 },
                m: 5, l: 10, a: -5, b: 0, 
                r: "'Gut. Bis dahin bin ich längst befördert.' Er zwinkert. Das Problem ist auf die Zukunft verschoben.",
                d: ["Zwei Jahre", "Markus hat einen Vertrag für 'Quantum Sheets', das ist Excel, und ich soll ihm KI beibringen. Zwei Jahre, habe ich gesagt. Bis dahin ist er befördert. Ich habe es in den Kalender eingetragen, mit einer Erinnerung eine Woche vorher."] 
            },
            { 
                t: "'Das war ein Witz!'", 
                rep: { "Markus": -5 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "'Nicht witzig. Jetzt muss ich dem Kunden erklären, warum die KI abstürzt, wenn man durch Null teilt.' Er geht gestresst.",
                d: ["Durch Null", "Markus gesagt, dass Excel als KI ein Witz war, ich hatte ihn {since} gemacht, und er hat ihn verkauft. Nicht witzig. Jetzt muss er dem Kunden erklären, warum man nicht durch Null teilen darf. Er kam noch einmal zurück und hat gefragt, warum."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_1",
		char: "Markus",
        title: "Der Laser-Notfall",
        reqRep: { "Markus": 20 },
        text: "Markus steht hektisch klickend vor dir. 'Müller! Mein Presenter ist tot! In 5 Minuten pitche ich vor dem Vorstand! Ohne den Laserpointer bin ich nackt! Mach, dass es leuchtet!'",
        opts: [
            { 
                t: "'Nur die Batterien.'", 
                next: "path_markus_battery",
                rep: { "Markus": 10 },
                m: 5, l: -5, a: 5, b: 0, 
                r: "Du tauschst die Batterien aus deiner Schublade. Markus drückt den Knopf. Ein roter Punkt erscheint an deiner Stirn. 'Boom! Headshot! Danke, Müller! Du bist mein Lebensretter!'",
                d: ["Headshot", "Markus musste in fünf Minuten zum Vorstand, und sein Laserpointer war tot. Ich habe ihm Batterien aus der Schublade gegeben. Der erste rote Punkt saß auf meiner Stirn. Holger, der gerade hereinkam, ist sofort hinter den Drucker gegangen."] 
            },
            { 
                t: "'Nimm die Handy-App.'", 
                next: "path_markus_app",
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du zeigst ihm die Remote-App. 'Modern und nachhaltig.' Markus starrt auf sein Handy. 'Wow. Tech-Voodoo. Das beeindruckt die Alten. Guter Call!'",
                d: ["Tech-Voodoo", "Markus' Laserpointer ging nicht, da habe ich ihm gezeigt, dass er seine Folien mit dem Handy weiterschalten kann. Er hat es gleich geübt, am Bildschirm im Flur. Dort lief dann der Speiseplan vor und zurück, bis jemand 'Halt!' rief, bei Lasagne."] 
            },
            { 
                t: "'Macht 5 Euro Express-Gebühr.'", 
                next: "path_markus_cash",
                rep: { "Markus": 5 },
                m: 2, l: 5, a: -10, b: 0,
                r: "Markus hält inne und grinst. 'Ah! Ein Kapitalist! Gefällt mir.' Er knallt dir einen 5er auf den Tisch. 'Batterien. Sofort.'",
                d: ["Express-Gebühr", "Fünf Euro von Markus bekommen, für zwei Batterien, er musste in fünf Minuten zum Vorstand. Ich bin ein Kapitalist, das gefällt ihm. Die Batterien waren aus der Fernbedienung vom Besprechungsraum, dort sieht man jetzt immer denselben Sender."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_2a",
		char: "Markus",
        title: "Die VIP-Lounge",
        reqRep: { "Markus": 40 },
        reqStory: "path_markus_battery",
        text: "Markus lotst dich in sein Büro (das mit dem Teppich). 'Der Pitch war ein Homerun! Und das nur wegen deiner Batterien. Setz dich. Willst du einen Espresso aus meiner privaten Maschine? Kein Kantinen-Dreck.'",
        opts: [
            { 
                t: "Nach Gadgets fragen", 
                loot: "stressball",
                rep: { "Markus": 5 },
                m: 10, l: 5, a: -5, b: 0, 
                r: "'Klar! Hier, nimm den Stressball vom letzten Messe-Auftritt. 'Squeeze the Deal'. Passt zu dir.'",
                d: ["Squeeze the Deal", "Bei Markus im Büro liegt Teppich, und ich habe ihn dort nach Gadgets gefragt, er war {since} mit meinen Batterien beim Vorstand. Es gab einen Stressball. Ich habe ihn auf dem Rückweg gedrückt, die ganze Zeit, bei jedem zweiten Mal quietscht er."] 
            },
            { 
                t: "Annehmen & Chillen", 
                m: 20, l: 15, a: -20, b: 0, 
                r: "Der Espresso ist stark und gut. Ihr redet 20 Minuten über Autos. Das ist das gute Leben.",
                d: ["Drehmoment", "Zwanzig Minuten bei Markus gesessen, mit Espresso aus seiner eigenen Maschine, als Dank für die Batterien. Er redet gern über Autos. Ich habe immer 'Drehmoment' gesagt. Einmal zu oft, da wollte er wissen, wie viel meiner hat."] 
            },
            { 
                t: "'Muss arbeiten.'", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Markus schüttelt den Kopf. 'Du hast das Mindset eines Angestellten, Müller. Schade.' Du gehst zurück in dein graues Büro.",
                d: ["Das falsche Mindset", "Markus wollte mir einen Espresso machen, in seinem Büro, dem mit dem Teppich, und ich habe gesagt, ich muss arbeiten. Ich hätte das Mindset eines Angestellten. Das bin ich auch. Mein Kaffee war dann schon kalt und hatte eine Haut."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_2b",
		char: "Markus",
        title: "Digital Native",
        reqRep: { "Markus": 40 },
        reqStory: "path_markus_app",
        text: "Markus kommt mit seinem Tablet zu dir. 'Die App war der Hammer! Der Vorstand dachte, ich hätte das programmiert. Aber jetzt... wie kriege ich Netflix da drauf? Für... äh... Marktforschung?'",
        opts: [
            { 
                t: "Es kommentarlos installieren", 
                m: 10, l: -5, a: 5, b: -5, 
                r: "Du richtest es ein. Markus nickt zufrieden. 'Diskretion, Müller. Wir verstehen uns.' Er zwinkert.",
                d: ["Marktforschung", "Auf Markus' Tablet Netflix eingerichtet, für Marktforschung, wie er sagt. Ich habe nichts dazu gesagt. Er hat gezwinkert. Man hört die Marktforschung jetzt durch die Wand, es wird viel geschossen, und einmal hat er sich die Nase geputzt."] 
            },
            { 
                t: "'Firmenrichtlinie.'", 
                rep: { "Markus": -2 },
                m: 5, l: 0, a: 0, b: 5, 
                r: "'Ach komm, sei kein Spießer.' Er geht enttäuscht. Dein Ruf als 'Cooler IT-Typ' bröckelt.",
                d: ["Firmenrichtlinie", "Netflix kommt nicht auf ein Firmentablet, das habe ich Markus gesagt, und schon war ich ein Spießer. Dabei fand er mich {since} noch modern, wegen der App. Auf dem Flur sprachen später drei Leute über eine Serie. Als ich dazukam, wurde es leise."] 
            },
            { 
                t: "Ihm dein Passwort 'leihen'", 
                rep: { "Markus": 15 },
                m: 5, l: 5, a: 0, b: 10,
                r: "Du gibst ihm deinen Netflix-Login. 'Beste Mann! Ich schulde dir was.' Er geht Filme gucken. Du hoffst, er loggt sich wieder aus.",
                d: ["Mein Profil", "Markus hat jetzt mein Passwort für Netflix, es war leichter, als Nein zu sagen. Er schuldet mir etwas. Auf meinem Konto gibt es ein neues Profil, 'Der Boss', und mir selbst werden plötzlich Filme über Yachten empfohlen."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_good_2c",
		char: "Markus",
        title: "Der Side-Hustle",
        reqRep: { "Markus": 40 },
        reqStory: "path_markus_cash",
        text: "Markus lehnt an deinem Tisch. 'Du hast den richtigen Riecher, Müller. Ich habe hier eine Kiste mit 'defekten' Headsets. Die Firma hat sie abgeschrieben. Wenn du die... reparierst... könnten wir sie auf eBay verticken. 50/50?'",
        opts: [
            { 
                t: "Ablehnen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Zu heiß für mich.' Markus zuckt mit den Schultern. 'Dein Verlust. Risiko ist Geld.' Er nimmt die Kiste wieder mit.",
                d: ["Eine Kiste Headsets", "Markus wollte mit mir abgeschriebene Headsets auf eBay verkaufen, halbe-halbe, und mir war das zu heiß. Risiko ist Geld, sagt er. Als er mit der Kiste ging, kam leise Musik heraus, eines davon war noch an."] 
            },
            { 
                t: "Ihn melden", 
                rep: { "Markus": -20, "Dr. Wichtig": 5 },
                m: 10, l: 0, a: 10, b: 5, 
                r: "Du gehst zum Chef. Der ist... mäßig interessiert. 'Markus macht Umsatz, Müller. Lassen Sie ihn spielen.' Markus erfährt es und ist stinksauer.",
                d: ["Lassen Sie ihn spielen", "Dem Chef gemeldet, dass Markus Headsets von der Firma auf eBay verkaufen will. Er macht Umsatz, sagt der Chef. Markus wusste es schon, bevor ich wieder an meinem Platz saß. Er kam mit der Kiste vorbei, sehr dicht, und hat mich damit gestreift."] 
            },
            { 
                t: "Einsteigen", 
                loot: "headphones",
                rep: { "Markus": 2 },
                m: 30, l: -10, a: -10, b: -10, 
                r: "Du nimmst die Kiste. 'Ich schau mal rein.' Markus grinst. 'Mein Partner.' Du behältst das beste Headset für dich selbst.",
                d: ["Halbe-halbe", "Mit Markus im Geschäft, seit ich {since} fünf Euro für Batterien verlangt habe, wir verkaufen 'defekte' Headsets. Ich habe hineingesehen, elf davon gehen. Das beste trage ich selbst. Es dämpft so gut, dass ich nicht gehört habe, was er noch wollte."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_1",
		char: "Markus",
        title: "Das Phantom-Feature",
        reqRep: { "Markus": -20 },
        text: "Markus platzt herein. Er schwitzt. 'Müller! Ich habe dem Kunden gerade 'Voice Control 3000' verkauft. Für die alte Datenbank. Der Vertrag ist unterschrieben. Du hast bis morgen früh Zeit, das zu programmieren. Sonst sind wir beide dran.'",
        opts: [
            { 
                t: "Ein Soundboard basteln", 
                next: "path_markus_demo",
                m: 15, l: 5, a: 5, b: 0, 
                r: "Du programmierst ein Skript, das bei 'Hallo' einfach eine MP3 abspielt. 'Hier. Besser geht's nicht.' Markus greift es sich. 'Reicht! Hauptsache es blinkt!'",
                d: ["Hallo", "Markus hat einem Kunden eine Sprachsteuerung verkauft, die es nicht gibt, und ich habe ein Skript gebaut, das bei 'Hallo' eine MP3 abspielt. Es blinkt auch. Das reicht ihm. Zum Testen habe ich sehr oft 'Hallo' gesagt, Holger hat jedes Mal zurückgegrüßt."] 
            },
            { 
                t: "Sich sofort dransetzen", 
                next: "path_markus_more",
                rep: { "Markus": 5 },
                m: 30, l: -20, a: 20, b: -10,
                r: "Du lässt alles liegen und codest einen Wrapper, für den man eigentlich eine Nacht bräuchte. Dir flimmern die Augen. Markus nickt nur. 'Na also. Warum nicht gleich so?'",
                d: ["Voice Control 3000", "'Voice Control 3000' gebaut, für die alte Datenbank, Markus hatte es verkauft, bevor es das gab. Mir flimmern die Augen. Er hat nur genickt. Sie versteht jetzt 'Suche' und 'Stopp', und wenn jemand niest, sortiert sie nach Postleitzahl."] 
            },
            { 
                t: "'Bist du bescheuert?!'", 
                next: "path_markus_bus",
                rep: { "Markus": -10 },
                m: 5, l: 0, a: -10, b: 10,
                r: "Du schreist ihn an. 'Das geht technisch nicht!' Markus wird kalt. 'Deine Einstellung kotzt mich an. Dann muss ich dem Kunden wohl sagen, wer hier versagt hat.'",
                d: ["Einer hat hier versagt", "Markus angeschrien, bis morgen früh soll ich etwas programmieren, das er schon verkauft hat und das es nicht gibt. Er wurde ganz kalt. Er wird dem Kunden sagen, wer versagt hat. Dafür hat er sich noch meinen Nachnamen buchstabieren lassen."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_2a",
		char: "Markus",
        title: "Der Sündenbock",
        reqRep: { "Markus": -40 },
        reqStory: "path_markus_bus",
        text: "Das Telefon schrillt. Markus hat den Hörer auf Laut gestellt. Der Kunde brüllt. Markus sagt ruhig: 'Ja, Herr Kunde. Es tut mir leid. Mein Admin, Herr Müller... er ist leider kognitiv überfordert. Er sabotiert das Projekt.' Er grinst dich dabei an.",
        opts: [
            { 
                t: "Das Telefonkabel ziehen", 
                m: 2, l: 5, a: -5, b: 5, 
                r: "Stille. Markus starrt auf das tote Telefon. 'Technischer Defekt? Glück gehabt, Müller. Aber das nächste Mal hänge ich dich auf.'",
                d: ["Stille", "Markus erzählte einem Kunden am Telefon, ich sabotiere das Projekt, auf Laut, da habe ich das Kabel gezogen. Beim nächsten Mal hängt er mich auf, sagt er. Den Stecker hatte ich noch in der Hand und hielt ihn hinter den Rücken."] 
            },
            { 
                t: "'ER LÜGT!'", 
                rep: { "Dr. Wichtig": -10, "Markus": -20 },
                m: 5, l: 0, a: -5, b: 20,
                r: "Du brüllst ins Telefon. Der Kunde legt auf. Markus seufzt theatralisch. 'Tja. Deal geplatzt wegen cholerischem Admin. Das melde ich HR.'",
                d: ["Er lügt", "In Markus' Telefon gebrüllt, er hatte dem Kunden gerade erklärt, ich sei überfordert. Der Kunde hat aufgelegt. Jetzt geht das zu HR. Auf dem Hörer waren danach lauter kleine Tropfen, ich habe sie mit dem Ärmel abgewischt."] 
            },
            { 
                t: "Schlucken & Schweigen", 
                m: 5, l: 0, a: 20, b: -5,
                r: "Du lässt dich beleidigen. Markus legt auf. 'Siehst du, Müller? So managt man Erwartungen. Du bist jetzt der Böse, ich bin der Retter. Lern draus.'",
                d: ["Kognitiv überfordert", "Danebengestanden, während Markus einem Kunden sagte, ich sei kognitiv überfordert. Er hat mich dabei angegrinst. Daraus soll ich lernen. Ich habe 'kognitiv' später nachgeschlagen, nur zur Sicherheit, und musste den Satz zweimal lesen."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_2b",
		char: "Markus",
        title: "Der Vorführeffekt",
        reqRep: { "Markus": -30 },
        reqStory: "path_markus_demo",
        text: "Markus stürmt kreidebleich rein. 'Was hast du getan?! Ich habe 'Computer, Analyse!' gesagt, und dein Skript hat 'Atemlos durch die Nacht' abgespielt! Vor dem Vorstand! Die denken, wir sind ein Karnevalsverein!'",
        opts: [
            { 
                t: "Verstecken", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du kriechst unter den Tisch. Markus schreit den leeren Stuhl an und geht. Problem vertagt.",
                d: ["Unter dem Tisch", "Vor dem Vorstand hat mein Skript Schlager gespielt statt einer Analyse, und als Markus hereinkam, lag ich schon unter dem Tisch. Er hat meinen Stuhl angeschrien. Der Stuhl hat sich dabei ein wenig gedreht, das war mein Knie."] 
            },
            { 
                t: "'Feature, kein Bug.'", 
                rep: { "Markus": -10 },
                m: 2, l: 10, a: -10, b: 5, 
                r: "Du lachst tränen. Markus bebt vor Wut. 'Du findest das witzig? Ich verliere meine Provision! Du bist tot für mich!'",
                d: ["Atemlos", "'Computer, Analyse!', hat Markus vor dem Vorstand gerufen, und das Skript, das ich ihm {since} gebaut habe, spielte 'Atemlos durch die Nacht'. Ich habe Tränen gelacht. Für ihn bin ich tot. Man hört ihn auf dem Flur, er summt es."] 
            },
            { 
                t: "'Virus im System.'", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "'Ein russischer Hacker-Angriff!' Markus überlegt. 'Das... klingt gut. Das verkauft sich. Okay, Müller. Spiel mit, dann leben wir beide noch.'",
                d: ["Drei Hacker und ein U-Boot", "Warum Markus' Sprachsteuerung beim Vorstand Schlager spielt: ein russischer Hacker-Angriff. Das ist mir so eingefallen. Es verkauft sich, findet er. Beim zweiten Erzählen waren es schon drei Hacker und ein U-Boot."] 
            }
        ]
    },
    {
        id: "rep_markus_simple_bad_2c",
		char: "Markus",
        title: "Scope Creep",
        reqRep: { "Markus": -30 },
        reqStory: "path_markus_more",
        text: "Markus kommt mit einem Kaffee (für sich selbst). 'Müller. Die Sprachsteuerung läuft. Aber der Kunde will jetzt auch VR-Brillen-Support. Heute noch. Du machst das schon, du bist ja im Flow.'",
        opts: [
            { 
                t: "Seinen Rechner abstürzen lassen", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Ups. Bluescreen. Tut mir leid, Markus. Alles weg.' Markus starrt auf den schwarzen Bildschirm. 'Du... du Stümper!' Er zieht ab.",
                d: ["Bluescreen", "Markus wollte zu seiner Sprachsteuerung noch VR-Brillen, am selben Tag, da habe ich seinen Rechner abstürzen lassen. Erst blau, dann schwarz. Ein Stümper bin ich. In dem schwarzen Bildschirm hat er sich noch schnell die Haare gerichtet."] 
            },
            { 
                t: "'Ich versuche es...'", 
                rep: { "Markus": 10 },
                m: 40, l: -20, a: 30, b: -10,
                r: "Du arbeitest bis zum Umfallen. Markus verkauft es als seinen Erfolg. Du bist jetzt offiziell sein technischer Leibeigener.",
                d: ["Im Flow", "Nach der Sprachsteuerung, die ich {since} gebaut habe, wollte Markus auch VR-Brillen, und ich habe es versucht. Es geht. Er verkauft es als seines. Ich hatte die Brille noch auf, als er ging, und habe mich bei einem Garderobenständer beschwert."] 
            },
            { 
                t: "'Jetzt reicht es!'", 
                rep: { "Markus": -15 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "'Arbeitsverweigerung?' Markus tippt auf seinem Handy. 'Schade. Ich dachte, wir wären ein Team. Dann muss ich wohl outsourcen.'",
                d: ["Angebot", "VR-Brillen auch noch, da hat es mir gereicht, und das habe ich Markus gesagt. Dann muss er outsourcen. Er tippte auf seinem Handy, und gleich darauf vibrierte meines. Es war seine Anfrage, ich stehe bei ihm noch unter 'IT extern'."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_1",
		char: "Markus",
        title: "Die Ablösung",
        reqRep: { "Markus": -60 },
        text: "Markus kommt nicht allein. Er hat einen jungen Mann im Slim-Fit-Anzug dabei. 'Müller. Das ist Kai-Uwe von 'Cloud-Force'. Er wird deine Aufgaben übernehmen. Er ist agil. Du bist... Legacy-Code. Pack deine Sachen.'",
        opts: [
            { 
                t: "'Ich kann dir die Konkurrenz hacken.'", 
                next: "path_markus_blackhat",
                rep: { "Markus": 10 },
                m: 10, l: -10, a: -5, b: 0, 
                r: "Markus stutzt. Er schickt Kai-Uwe raus. 'Hacken? Du meinst... Industriespionage? Erzähl mir mehr. Wenn das stimmt, bleibt Kai-Uwe draußen.'",
                d: ["Kai-Uwe wartet draußen", "Ein junger Mann im Slim-Fit-Anzug sollte meine Arbeit übernehmen, und ich habe Markus angeboten, die Konkurrenz zu hacken. Da musste Kai-Uwe hinaus. Er stand vor der Glastür und winkte. Ich soll mehr erzählen, sagt Markus. Mir fällt noch nichts ein."] 
            },
            { 
                t: "Kai-Uwe 'versehentlich' mit Kaffee übergießen", 
                next: "path_markus_coffee", 
                rep: { "Markus": -20 },
                m: 2, l: 5, a: -20, b: 20, 
                r: "'Huch! Ausgerutscht!' Der braune Fleck breitet sich auf dem beigen Anzug aus. Kai-Uwe wimmert. Markus tobt: 'Das ist italienische Seide! Das wirst du büßen!'",
                d: ["Italienische Seide", "Über den Mann, der meine Stelle bekommen soll, Kaffee geschüttet, als wäre ich ausgerutscht. Er heißt Kai-Uwe und hat gewimmert. Das war Seide, tobt Markus. Es war auch der gute Kaffee, der aus der Kanne für Gäste."] 
            },
            { 
                t: "'Der Typ hat keine Ahnung!'", 
                next: "path_markus_outsourcing",
                rep: { "Markus": -10 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du stellst Kai-Uwe eine Fangfrage zu DNS. Er stammelt. Markus winkt ab. 'Details! Kai-Uwe hat Visionen! Du bist ein Dinosaurier. Ich sorge dafür, dass dein Budget gestrichen wird.'",
                d: ["Ein Dinosaurier", "Nach DNS habe ich Kai-Uwe gefragt, von 'Cloud-Force', er soll meine Aufgaben übernehmen. Er stammelte. Details, sagt Markus, Kai-Uwe habe Visionen. Der wollte dann noch wissen, wo man hier ein Tablet laden kann, und ich habe es ihm gezeigt."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_2a",
		char: "Markus",
        title: "Budget-Kürzung",
        reqRep: { "Markus": -80 },
        reqStory: "path_markus_outsourcing",
        text: "Markus hat beim Chef durchgesetzt, dass die interne IT 'unwirtschaftlich' ist. Dein Monitor wurde abgeholt. 'Sparmaßnahmen, Müller. Kai-Uwe macht das jetzt per iPad. Sie können ja... Ablage machen.'",
        opts: [
            { 
                t: "Seine Spesenabrechnung leaken", 
                rep: { "Markus": -50, "Dr. Wichtig": -20 },
                m: 10, l: -5, a: -30, b: 50,
                r: "Du schickst die Belege vom 'Club Velvet' an den Chef. Markus stürmt rein, rot vor Wut. 'Du bist tot! Hörst du?! Ich vernichte dich!' (Kriegszustand).",
                d: ["Club Velvet", "Meinen Monitor haben sie abgeholt, die interne IT ist zu teuer, da habe ich dem Chef Markus' Spesen geschickt, vom 'Club Velvet'. Markus war rot vor Wut. Er vernichtet mich. Vom Chef kam nur eine Zeile, ob das der mit den Samtsesseln ist."] 
            },
            { 
                t: "Kai-Uwe brav Kaffee bringen", 
                rep: { "Markus": 10 },
                m: 5, l: -5, a: 30, b: -10, 
                r: "Du bedienst den Consultant. Markus grinst. 'Siehst du? Jeder hat seinen Platz in der Nahrungskette.'",
                d: ["Mit Hafermilch", "Kai-Uwe Kaffee gebracht, er macht jetzt meine Arbeit, auf einem iPad, und mein Monitor ist weg. Jeder hat seinen Platz in der Nahrungskette, sagt Markus. Als er draußen war, hat Kai-Uwe mich leise gefragt, was ein Server ist."] 
            },
            { 
                t: "Kai-Uwes iPad sperren", 
                m: 5, l: 0, a: 0, b: 10, 
                r: "'Passwort falsch?' Du zuckst mit den Schultern. Kai-Uwe weint fast. Markus tobt, kann aber nichts beweisen.",
                d: ["Passwort falsch", "Kai-Uwes iPad gesperrt, mehr hat er nicht, um meine Arbeit zu machen. Er hat fast geweint. Markus tobt und kann nichts beweisen. Auf dem Sperrbildschirm ist ein Hund mit Sonnenbrille, den haben wir dann eine Weile zusammen angesehen."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_2b",
		char: "Markus",
        title: "Black Hat Ops",
        reqRep: { "Markus": -50 },
        reqStory: "path_markus_blackhat",
        text: "Markus schließt dein Büro ab. Er flüstert: 'Okay, Müller. Butter bei die Fische. Besorg mir die Kundenliste von 'Konkurrenz AG'. Wenn du das machst, sind wir Partner. Wenn nicht... kommt Kai-Uwe zurück.'",
        opts: [
            { 
                t: "Fake-Daten liefern und Zeit schinden", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du gibst ihm eine Liste mit generierten Namen. Er merkt es erst beim Anrufen. Das gibt später richtig Ärger, aber für heute hast du Ruhe und Kai-Uwe ist weg.",
                d: ["Lauter neue Kunden", "Für Markus eine Kundenliste der Konkurrenz geschrieben, jeder Name erfunden. Kai-Uwe ist weg. Es war ein ruhiger Tag, bis Markus zu telefonieren anfing. Durch die Tür hörte ich ihn fragen: 'Spreche ich mit Herrn Mustermann?'"] 
            },
            { 
                t: "Durchziehen und die Daten liefern - illegal", 
                rep: { "Markus": 30 }, 
                m: 20, l: -10, a: -20, b: 20,
                r: "Du nutzt einen Exploit und ziehst die CSV. Markus küsst fast den Monitor. 'JA! Das sind Millionen! Müller, du bist ein Genie! Vergiss Kai-Uwe. Wir teilen uns den Ruhm!' (Du bist rehabilitiert, aber erpressbar).",
                d: ["Konkurrenz AG", "Für Markus die Kundenliste der 'Konkurrenz AG' gezogen, ich hatte es ihm {since} angeboten, und es ist illegal. Er hat fast den Monitor geküsst. Danach habe ich den Verlauf gelöscht und den Papierkorb hinausgetragen, er war leer."] 
            },
            { 
                t: "'Zu gefährlich.'", 
                rep: { "Markus": -20 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus Gesicht versteinert. 'Feigling. Ich wusste es. Du hast keinen Biss.' Er ruft Kai-Uwe an. Du bist erledigt.",
                d: ["Kein Biss", "Zu gefährlich, die Konkurrenz zu hacken, habe ich Markus gesagt, dabei war es {since} meine Idee. Feigling. Er hat sofort Kai-Uwe angerufen. Da war die Mailbox voll, und wir standen beide da und wussten nicht, ob ich nun gehen soll."] 
            }
        ]
    },
    {
        id: "rep_markus_nemesis_2c",
		char: "Markus",
        title: "Die Rechnung",
        reqRep: { "Markus": -70 },
        reqStory: "path_markus_coffee",
        text: "Markus knallt einen Zettel auf deinen Tisch. Kai-Uwe steht frierend im Hintergrund im Müllsack-Poncho. 'Reinigung: 250 Euro. Anfahrt: 50 Euro. Seelischer Schaden: Unbezahlbar. Zahlen Sie. Bar. Jetzt.'",
        opts: [
            { 
                t: "Ersatzkleidung anbieten: 'Firmen-Hoodie XL'", 
                rep: { "Markus": 10 }, 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Du wirfst Kai-Uwe einen 'IT-Support'-Hoodie zu. Markus lacht: 'Mein Gott, Kai-Uwe, du siehst aus wie ein Sack Kartoffeln. Okay Müller, wir sind quitt. Der Anblick war es wert.'",
                d: ["Hoodie, XL", "300 Euro wollte Markus für den Kaffee auf Kai-Uwes Anzug, und ich habe dem armen Kerl einen Hoodie zugeworfen, 'IT-Support'. Markus hat so gelacht, dass wir quitt sind. Auf dem Flur ist Kai-Uwe sofort nach einem Passwort gefragt worden."] 
            },
            { 
                t: "Privat bezahlen - der Urlaub fällt aus", 
                rep: { "Markus": 5 },
                m: 5, l: 0, a: 20, b: 0, 
                r: "Du plünderst dein Notfall-Versteck. Es tut weh. Markus zählt die Scheine zufrieden. 'Na also. Kai-Uwe, hör auf zu heulen, wir gehen shoppen.' Du bist pleite, aber das Problem ist weg.",
                d: ["Bar", "Einen Anzug bezahlt, über den ich {since} Kaffee geschüttet habe, 300 Euro, bar. Das war der Urlaub. Markus ging mit Kai-Uwe einkaufen. Der trug einen Poncho aus einem Müllsack und hat ihn an der Tür noch einmal glatt gestrichen."] 
            },
            { 
                t: "'Betriebsrisiko!'", 
                rep: { "Markus": -10, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: 10, b: 10, 
                r: "'Verklag mich doch!' Markus läuft rot an. 'Das werde ich, Müller! Mein Anwalt frisst Leute wie dich zum Frühstück!' Er stürmt raus.",
                d: ["Zum Frühstück", "Nur zu, habe ich gesagt, Markus will mich verklagen, wegen Kaffee auf italienischer Seide. Sein Anwalt frisst Leute wie mich zum Frühstück. Kai-Uwe stand dabei, in einem Müllsack, und hat gefragt, ob wir das Fenster zumachen können."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_good_1",
		char: "Markus",
        title: "Der Dongle-Retter",
        reqRep: { "Markus": 10 }, 
        text: "Markus stürmt rein, Krawatte leicht gelockert. 'Müller! Kunden-Pitch in 2 Minuten! Das verdammte Beamer-Kabel passt nicht in meinen Mac. Hast du so einen... Dongle-Dingsbums?'",
        opts: [
            { 
                t: "'Man sollte sein Setup kennen.'", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Klugscheißer!' ruft er und stürmt weiter, um jemand anderen zu nerven. Du hast ihn auflaufen lassen.",
                d: ["Klugscheißer", "Markus brauchte in zwei Minuten einen Adapter für den Beamer. Man sollte sein Setup kennen, habe ich gesagt, und er ist weitergestürmt. Den Adapter hatte ich die ganze Zeit in der Hand. Er hat einen kleinen Deckel, auf, zu, auf, zu."] 
            },
            { 
                t: "'Hol mir nachher ein Eis.'", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Er lacht. 'Deal!' Er nimmt den Adapter. Du bekommst später tatsächlich ein Magnum-Eis auf den Tisch gelegt.",
                d: ["Ein Magnum", "Einen Adapter an Markus verliehen, für ein Eis, das war mehr so dahingesagt. Später lag wirklich ein Magnum auf meinem Tisch, genauer gesagt auf der Tastatur, und ich war gerade nicht da. Die Leertaste klebt."] 
            },
            { 
                t: "'Hier, nimm den Adapter.'", 
                rep: { "Markus": 10 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Du wirfst ihm den USB-C Adapter zu. Er fängt ihn lässig. 'Müller, du bist der MVP! Ich erwähne dich bei der Provision!' (Wird er nicht, aber er mag dich).",
                d: ["Mit links gefangen", "Den Adapter habe ich Markus zugeworfen, quer durch das Büro, und er hat ihn gefangen, mit links. Der MVP bin ich. Kevin und ich haben es danach nachgestellt, mit einer Maus. Wir brauchen eine neue Maus."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_good_2",
		char: "Markus",
        title: "High-Class Reste",
        reqRep: { "Markus": 30 }, 
        text: "Markus betritt dein Büro und stellt einen edlen Pappkarton auf den Tisch. 'Der Termin mit den Investoren ist durch. Hier sind noch drei Premium-Trüffel-Sandwiches übrig. Für die Elite-IT.'",
        opts: [
            { 
                t: "Mit Kevin teilen", 
                rep: { "Kevin": 10, "Markus": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du rufst Kevin dazu. Markus verdreht die Augen. 'Perlen vor die Säue', murmelt er und geht.",
                d: ["Perlen vor die Säue", "Mit Kevin Trüffel-Sandwiches gegessen, drei waren übrig, von den Investoren. Perlen vor die Säue, murmelte Markus. Kevin hat gefragt, ob das Schwarze Schimmel ist. Das dritte haben wir ausgelost, er hat es mit Ketchup gegessen."] 
            },
            { 
                t: "Dankend essen", 
                rep: { "Markus": 5 },
                m: 15, l: 10, a: -15, b: 0, 
                r: "Du isst Trüffel. Es ist unglaublich. Markus lehnt sich an den Türrahmen und erzählt dir von seinem neuen Porsche. Ein gutes Leben.",
                d: ["Trüffel", "Trüffel gegessen, auf drei Sandwiches, die waren bei Markus' Investoren übrig geblieben. Er lehnte am Türrahmen und erzählte von seinem neuen Porsche. Die Becherhalter sind beheizt. Ich habe mit vollem Mund genickt, das ging erstaunlich lange gut."] 
            },
            { 
                t: "'Bin Vegetarier.'", 
                rep: { "Markus": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Er zieht eine Augenbraue hoch. 'Schwach. Sehr schwach, Müller.' Er nimmt den Karton wieder mit.",
                d: ["Vegetarier", "Ich bin Vegetarier, habe ich Markus gesagt, er stellte mir einen Karton Trüffel-Sandwiches hin. Schwach, sagt er und nahm ihn wieder mit. Trüffel sind Pilze. Das ist mir eingefallen, da war er schon im Aufzug."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_bad_1",
		char: "Markus",
        title: "Prio 1: Maus-Akku",
        reqRep: { "Markus": -10 }, 
        text: "Dein Telefon klingelt Sturm. Es ist Markus. 'Müller! Totalausfall! Meine Wireless-Maus ist leer. Ich kann so nicht akquirieren! Bring sofort Batterien! Prio 1!'",
        opts: [
            { 
                t: "'Hol sie dir am Empfang.'", 
                rep: { "Markus": -10 },
                m: 2, l: 0, a: 0, b: 5, 
                r: "'Service-Wüste!', blafft er und legt auf. Ruhe kehrt ein, aber die Beschwerde ist unterwegs.",
                d: ["Service-Wüste", "Markus' Maus ist leer, Totalausfall, und ich habe ihn an den Empfang verwiesen. Er blaffte und legte auf. Es wurde schön still. Dann kam die Beschwerde, zwei Seiten, und ich wusste gar nicht, dass er ohne Maus so schnell schreiben kann."] 
            },
            { 
                t: "'Nimm das Touchpad.'", 
                rep: { "Markus": -5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Touchpad? Sehe ich aus wie ein Student im Starbucks?' Er ist empört.",
                d: ["Ohne Maus", "Nimm das Touchpad, habe ich zu Markus gesagt, seine Maus war leer. Ob er aussehe wie ein Student. Er hat dann im Stehen telefoniert, sehr laut, und dabei mit der leeren Maus Kreise auf den Tisch gemalt."] 
            },
            { 
                t: "Widerwillig hinlaufen", 
                rep: { "Markus": 5 },
                m: 15, l: -5, a: 15, b: 0, 
                r: "Du unterbrichst deine Arbeit und wechselst ihm die Batterien wie ein Butler. Er tippt derweil auf dem Handy. 'Wurde auch Zeit.'",
                d: ["Wie ein Butler", "Alles liegen gelassen, um bei Markus die Batterien in der Maus zu wechseln, Prio 1. Er sah nicht vom Handy auf. Wurde auch Zeit, sagt er. Die alten waren noch fast voll, an der Unterseite ist ein Schalter, und der stand auf 'OFF'."] 
            }
        ]
    },
    {
        id: "rep_markus_filler_bad_2",
		char: "Markus",
        title: "Die Feature-Lüge",
        reqRep: { "Markus": -30 }, 
        text: "Markus klopft dir im Vorbeigehen hart auf die Schulter. 'Hab den Deal gelandet! Hab dem Kunden versprochen, dass unsere Software jetzt auch Blockchain und KI-Kaffee kochen kann. Bau das bis Freitag ein. Ciao!'",
        opts: [
            { 
                t: "Einfach ignorieren", 
                rep: { "Markus": 5 },
                m: 2, l: 10, a: 5, b: 10, 
                r: "Du tust gar nichts. Wenn der Kunde am Freitag anruft, wird es brennen. Aber das ist ein Problem für Zukunfts-Müller.",
                d: ["Bis Freitag", "KI-Kaffee und Blockchain kann unsere Software ab Freitag, das hat Markus einem Kunden versprochen. Ich mache gar nichts. Eine Weile habe ich mir dabei zugesehen, dann bin ich Kaffee holen gegangen, der wird hier noch von Hand gedrückt."] 
            },
            { 
                t: "'Das existiert nicht!' hinterherrufen", 
                rep: { "Markus": -5 },
                m: 5, l: 0, a: 15, b: 0, 
                r: "Er dreht sich nicht mal um. 'Machen Sie es möglich, Müller! Mindset!' Du reibst dir fassungslos die Schläfen.",
                d: ["Das existiert nicht", "Markus hat einem Kunden KI verkauft, die Kaffee kocht, bis Freitag soll sie fertig sein. 'Das existiert nicht!', habe ich ihm nachgerufen, den ganzen Flur entlang. Er hat die Hand gehoben, ohne sich umzudrehen, als hätte ich ihm gratuliert."] 
            },
            { 
                t: "Sofort den Chef ins CC setzen", 
                rep: { "Markus": -15, "Dr. Wichtig": 10 },
                m: 10, l: -5, a: 5, b: -10, 
                r: "Du schreibst eine formelle Mail, dass das nicht umsetzbar ist. Markus kommt später wütend rein. 'Du kleine Ratte...' Der Krieg tobt.",
                d: ["Warum nicht", "Eine förmliche Mail geschrieben, mit dem Chef in Kopie, dass unsere Software keinen KI-Kaffee kochen kann. Kleine Ratte, hat Markus zu mir gesagt. Vom Chef kam auch eine Antwort. Er wollte wissen, warum nicht."] 
            }
        ]
    },
    // === GABI: THE SOUL OF THE COMPANY ===
    {
        id: "rep_gabi_story_1",
		char: "Gabi",
        title: "Notruf vom Empfang",
        reqRep: { "Gabi": 60 },
        text: "Das Telefon klingelt. Gabi ist dran, ihre Stimme zittert gefährlich. 'Hier stehen fünf Kuriere, das Telefon klingelt ununterbrochen und mein Outlook hängt. Wenn jetzt noch einer fragt, wo die Toilette ist, fange ich an zu schreien.'",
        opts: [
            { 
                t: "'Ich leite dein Telefon auf mich um.'", 
                next: "path_gabi_rocker",
                rep: { "Gabi": 10 },
                m: 10, l: -10, a: -5, b: -5, 
                r: "Du hörst sie tief ausatmen. 'Stille... Danke. Du bist meine Rettung.' Du nimmst für 10 Minuten Anrufe an.",
                d: ["Zehn Minuten Empfang", "Fünf Kuriere standen bei Gabi, und sie war kurz vor dem Schreien, also habe ich ihr Telefon auf meines umgeleitet. Zehn Minuten lang war ich der Empfang. Neun Leute wollten Gabi sprechen. Der zehnte wollte wissen, wo die Toilette ist."] 
            },
            { 
                t: "Remote-Neustart erzwingen", 
                next: "path_gabi_anger",
                rep: { "Gabi": -10 },
                m: 2, l: 5, a: 5, b: 10, 
                r: "Du klickst. Ihr PC geht aus. Gabi schreit im Hintergrund: 'NEIN! Ich hatte eine Mail offen!' *Klick*. Sie legt auf.",
                d: ["Sie hatte eine Mail offen", "Gabis Rechner aus der Ferne neu gestartet, ihr Outlook hing, am Tresen standen fünf Kuriere. Sie hatte eine Mail offen. Das 'NEIN!' habe ich zweimal gehört, erst im Telefon und gleich darauf durch das Treppenhaus."] 
            },
            { 
                t: "'Schreib ein Ticket.'", 
                next: "path_gabi_ticket",
                rep: { "Gabi": -5 },
                m: 2, l: 10, a: 0, b: 5, 
                r: "Sie atmet scharf ein. 'Alles klar. Danke für nichts.' Sie legt ruhig auf. Zu ruhig.",
                d: ["Zu ruhig", "Bei Gabi ging nichts mehr, fünf Kuriere am Tresen, und ich habe ihr gesagt, sie soll ein Ticket schreiben. Sie hat ganz ruhig aufgelegt. Ein Ticket kam keines. Ich habe mehrmals nachgesehen, auch im Spam."] 
            }
        ]
    },
    {
        id: "rep_gabi_story_2a",
		char: "Gabi",
        title: "Finale: Lärmschutz",
        reqRep: { "Gabi": 75 },
        reqStory: "path_gabi_rocker",
        text: "Gabi hat Kopfhörer auf und trommelt aggressiv mit zwei Stiften auf dem Tresen. Sie bemerkt dich, grinst und macht die 'Pommesgabel'. Dr. Wichtig schießt aus seinem Büro auf den Flur: 'Wer macht hier diesen Höllenlärm?!'",
        opts: [
            { 
                t: "'Gabi ist schuld.'", 
                rep: { "Gabi": -30, "Dr. Wichtig": 5 },
                m: 2, l: 0, a: 0, b: -10,
                r: "Der Chef faltet Gabi zusammen. Sie sieht dich mit einem Blick an, der dein Blut gefrieren lässt. Das war das Ende eurer Freundschaft.",
                d: ["Zwei Stifte", "Gabi spielte Schlagzeug auf dem Tresen, mit zwei Stiften, und als der Chef kam, habe ich gesagt, sie war es. Er hat sie zusammengefaltet. Sie sah mich nur an. Die Stifte lagen danach genau nebeneinander, mit der Spitze zu mir."] 
            },
            { 
                t: "Mitrocken und headbangen", 
                loot: "mixtape",
                rep: { "Gabi": 15, "Dr. Wichtig": -10 },
                m: 5, l: 5, a: -30, b: 15,
                r: "Du schüttelst deine Mähne. Der Chef starrt euch entsetzt an. 'Ein Irrenhaus...', murmelt er und flüchtet. Gabi lacht dreckig: 'Soulmate! Hier, nimm das Tape. Das versteht nur die Elite.'",
                d: ["Soulmate", "Mit Gabi am Empfang geheadbangt, die Musik lief nur in ihren Kopfhörern, ich hatte das Trommeln. Der Chef nannte es ein Irrenhaus und floh. Sie hat mir ihr Tape geschenkt. Ich besitze nichts, womit man es abspielt, ich trage es in der Brusttasche."] 
            },
            { 
                t: "'Das war mein Server-Test!'", 
                rep: { "Gabi": 10, "Dr. Wichtig": -2 },
                m: 5, l: -5, a: -10, b: 5, 
                r: "Du deckst sie professionell. Der Chef wirkt verwirrt. 'Akustik-Test? Naja. Weitermachen.' Gabi wischt sich den Schweiß ab. 'Puh. Danke für die Deckung, Partner.'",
                d: ["Akustik-Test", "Ein Server-Test, habe ich gesagt, der Chef war aus seinem Büro geschossen, weil Gabi auf dem Tresen trommelte. Für die Akustik. Weitermachen, sagt er. Also haben wir weitergemacht, ich mit dem Lineal, und er ist im Takt davongegangen."] 
            }
        ]
    },
    {
        id: "rep_gabi_story_2b",
		char: "Gabi",
        title: "Finale: Passierschein A38",
        reqRep: { "Gabi": 55 },
        reqStory: "path_gabi_ticket",
        text: "Kurzer Döner-Run, dachtest du. Gabi versperrt den Ausgang. 'Hast du ein Ticket für den Gebäudeaustritt? Nein? Tja. Vorschrift ist Vorschrift. Schreib eins an HR, Bearbeitungszeit 3 Werktage.'",
        opts: [
            { 
                t: "'Ich war ein Idiot.'", 
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Gabi seufzt. 'Okay. Ausnahmsweise.' Sie öffnet die Schranke. 'Aber nächste Woche will ich Schokolade sehen.'",
                d: ["Ausnahmsweise", "Ich wollte nur einen Döner holen, aber Gabi ließ mich nicht hinaus, weil ich sie {since} mit einem Ticket abgespeist habe. Ein Idiot sei ich gewesen, habe ich gesagt. Die Schranke ging auf. Ich habe ihr eine Peperoni mitgebracht, als Anzahlung."] 
            },
            { 
                t: "Hinterausgang nehmen", 
                rep: { "Gabi": -5 },
                m: 10, l: -5, a: 10, b: 5, 
                r: "Du schleichst durch den Keller. Es ist dunkel und riecht nach Egon. Du kommst raus, aber du fühlst dich besiegt.",
                d: ["Hinten hinaus", "Durch den Keller geschlichen, um einen Döner zu holen, vorne steht Gabi und will ein Ticket für den Gebäudeaustritt. Es ist dunkel dort. Ich kam bei den Containern heraus, mit Spinnweben im Haar. Zurück musste ich dann doch an ihr vorbei."] 
            },
            { 
                t: "Kapitulieren und ein Ticket schreiben", 
                rep: { "Gabi": 5 },
                m: 15, l: -10, a: 20, b: 0, 
                r: "Du tippst das Ticket am Handy. Gabi prüft es langsam. 'Tippfehler in Zeile 3. Abgelehnt.' Du kriegst keinen Döner.",
                d: ["Tippfehler in Zeile 3", "Ohne Ticket lässt Gabi mich nicht mehr aus dem Haus, also habe ich eines geschrieben, am Handy, vor ihren Augen. Abgelehnt. Ich hatte 'Döenr' getippt. Hinter mir stand ein Kurier, der hatte einen dabei, mit alles, das roch man."] 
            }
        ]
    },
    {
        id: "rep_gabi_story_2c",
		char: "Gabi",
        title: "Finale: Unerreichbar",
        reqRep: { "Gabi": 45 },
        reqStory: "path_gabi_anger",
        text: "Ein wichtiger Anruf vom Support kommt nicht durch. Du gehst zum Empfang. Gabi feilt sich die Nägel. Das Telefon blinkt stumm. 'Oh, war das für dich? Ups. Mein PC spinnt seit deinem Neustart immer noch.'",
        opts: [
            { 
                t: "Den Hörer anbrüllen", 
                rep: { "Gabi": -5 },
                m: 2, l: 0, a: -10, b: 10, 
                r: "Du brüllst den Hörer an. Gabi ist unbeeindruckt. 'Schlechte Vibes, Müller. Ganz schlechte Vibes.'",
                d: ["Schlechte Vibes", "Mein wichtiger Anruf kam nicht durch, Gabi sagt, ihr PC spinnt, weil ich ihn {since} neu gestartet habe. Ich habe den Hörer angebrüllt. Sie hat weiter ihre Nägel gefeilt. Im Hörer war noch jemand, der hat sich entschuldigt."] 
            },
            { 
                t: "Den PC als Buße reparieren", 
                rep: { "Gabi": 10 },
                m: 30, l: -20, a: 20, b: 0, 
                r: "Du checkst ihren PC. Er ist völlig in Ordnung. Du tust so, als würdest du was fixen. 'Geht wieder.' Gabi grinst: 'Danke. War sicher ein Layer-8-Problem.'",
                d: ["Geht wieder", "Gabis PC repariert, er war völlig in Ordnung, aber ich hatte etwas gutzumachen. Ein Fenster auf, ein Fenster zu. Sicher ein Layer-8-Problem, sagt sie und grinst. Kaum war ich oben, klingelte mein Telefon, und dann klingelte es immer weiter."] 
            },
            { 
                t: "Chef rufen", 
                rep: { "Gabi": -15, "Dr. Wichtig": 5 },
                m: 10, l: 0, a: -5, b: -5, 
                r: "Der Chef kommt. 'Frau Gabi! Stellen Sie durch!' Sie gehorcht zähneknirschend, aber dein Ruf ist ruiniert.",
                d: ["Für Sie, Herr Müller", "Den Chef geholt, weil Gabi mir keine Anrufe mehr durchstellt. Sie gehorcht jetzt. Sie stellt alles durch, eine Umfrage, einen Mann mit Treppenliften, jemanden, der sich verwählt hat, und jedes Mal sagt sie vorher meinen vollen Namen."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_1",
		char: "Gabi",
        title: "Das Privat-Paket",
        reqRep: { "Gabi": 20 },
        text: "Gabi winkt dich heran. Sie schaut sich verschwörerisch um. 'Psst. Hier ist ein Amazon-Paket für dich. Eigentlich ist private Post verboten und ich müsste es zurückschicken oder verbrennen. Aber es rasselt so interessant.'",
        opts: [
            { 
                t: "'Ist Schokolade drin.'", 
                next: "path_gabi_candy",
                rep: { "Gabi": 10 },
                m: 10, l: 5, a: -10, b: 5, 
                r: "Du machst es auf und gibst ihr was ab. 'Oh, Nougat!' Sie ist begeistert. 'Warte, ich hab hier noch einen Keks vom Meeting übrig. Tauschgeschäft!'",
                d: ["Nougat", "Private Pakete sind verboten, meines hätte Gabi eigentlich verbrennen müssen, aber es war Schokolade darin. Wir haben geteilt. Dafür bekam ich einen Keks vom Meeting. Im Eingangsbuch steht nun 'Inhalt beschädigt', das hat sie mit vollem Mund geschrieben."] 
            },
            { 
                t: "'Zurück an Absender.'", 
                next: "path_gabi_rule",
                m: 5, l: 0, a: 5, b: -5,
                r: "Gabi rollt mit den Augen. 'Langweiler. Dann fülle ich eben das Retouren-Formular aus.' Sie stempelt es aggressiv ab.",
                d: ["Zurück an Absender", "Mein eigenes Paket zurückgehen lassen, private Post ist verboten. Langweiler, sagt Gabi und hat es gestempelt, dass der Tresen wackelte. Es hat so schön gerasselt. Ich komme nicht darauf, was ich bestellt hatte."] 
            },
            { 
                t: "Annehmen & Danken", 
                next: "path_gabi_secret",
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -5, b: 5,
                r: "'Danke Gabi!' Du lässt es schnell verschwinden. Gabi zwinkert. 'Ich habe nichts gesehen.'",
                d: ["Nichts gesehen", "Gabi hat mir mein Paket zugesteckt, obwohl private Post verboten ist, und gesehen hat sie nichts. Ich trug es unter dem Pullover an meinen Platz. Es rasselte bei jedem Schritt. Der Chef hat mich gefragt, ob ich damit schon beim Arzt war."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_2a",
		char: "Gabi",
        title: "Der Flurfunk",
        reqRep: { "Gabi": 40 },
        reqStory: "path_gabi_secret",
        text: "Gabi lehnt sich weit über den Tresen. 'Da du ja dichthalten kannst... Ich habe gerade ein Fax gesehen. Dr. Wichtig hat eine 'Stress-Management-Coachin' bestellt. Für sich selbst. Und er hat 'dringend' draufgeschrieben.'",
        opts: [
            { 
                t: "Info nutzen: Chef darauf ansprechen", 
                rep: { "Gabi": -10, "Dr. Wichtig": -10 },
                m: 5, l: 0, a: 10, b: 15,
                r: "Du fragst den Chef nach seinem Stress. Er wird bleich. 'Woher?! GABI!' Das gibt Ärger für alle.",
                d: ["Woher", "Von Gabi weiß ich, dass Dr. Wichtig eine Stress-Management-Coachin bestellt hat, und ich habe ihn auf seinen Stress angesprochen. Er wurde bleich. Dann brüllte er nach Gabi. Mitten in das Gebrüll kam das Fax ein zweites Mal, mit 'dringend' darauf."] 
            },
            { 
                t: "'Der braucht eher Urlaub.'", 
                rep: { "Gabi": 5 },
                m: 10, l: 10, a: -10, b: 0,
                r: "Ihr kichert 10 Minuten lang über den Chef. Es tut gut, nicht allein zu sein mit dem Wahnsinn.",
                d: ["Dringend", "Zehn Minuten mit Gabi gekichert, der Chef hat sich per Fax eine Coachin gegen Stress bestellt, 'dringend'. Dann kam er vorbei. Wir haben sehr aufmerksam in einen leeren Umschlag gesehen. Er hat auch hineingesehen."] 
            },
            { 
                t: "'Keine Zeit, muss arbeiten.'", 
                m: 2, l: -5, a: 5, b: 0, 
                r: "Gabi wirkt enttäuscht. 'Du bist ja gar nicht neugierig.' Sie wendet sich wieder ihrem Kreuzworträtsel zu.",
                d: ["Was für ein Fax", "Gabi wollte mir etwas erzählen, weil ich {since} so gut dichtgehalten habe, es ging um den Chef und ein Fax. Keine Zeit, habe ich gesagt. Sie nahm ihr Kreuzworträtsel. Auf der Treppe habe ich angehalten und eine ganze Weile dort gestanden."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_2b",
		char: "Gabi",
        title: "Die Reste-Verwertung",
        reqRep: { "Gabi": 40 },
        reqStory: "path_gabi_candy",
        text: "Gabi ruft dich an. 'Alarmstufe Lecker. Im Konferenzraum B sind die Kunden weg. Die haben die Schnittchen kaum angerührt. Lachs, Brie, alles. Ich gebe dir 2 Minuten Vorsprung vor den Vertrieblern.'",
        opts: [
            { 
                t: "Hinrennen & Plündern", 
                m: 10, l: 5, a: -20, b: 0,
                r: "Du rennst. Gabi hält Wache. Du stopfst dir den Bauch voll. 'Guten Appetit', flüstert sie, als du satt und zufrieden rauskommst.",
                d: ["Alarmstufe Lecker", "Im Konferenzraum B waren die Kunden weg und die Schnittchen noch da, und ich bin gerannt. Gabi stand Wache. Lachs, Brie, alles. Zum Schluss habe ich die Petersilie neu verteilt, damit die Platte nicht so leer aussieht."] 
            },
            { 
                t: "Gabi was mitbringen", 
                rep: { "Gabi": 10 },
                m: 15, l: 5, a: -15, b: 0, 
                r: "Du sicherst einen Teller 'Best of' für Gabi. Sie ist gerührt. 'Du bist mein Lieblings-Kollege. Wirklich.'",
                d: ["Ein Teller für Gabi", "Von den Schnittchen in Konferenzraum B habe ich Gabi einen Teller gerettet, von allem das Beste. Ich bin ihr Lieblings-Kollege. Dann kam der Vertrieb um die Ecke, und sie hat unter dem Tresen weitergegessen und von dort einen Anruf angenommen."] 
            },
            { 
                t: "Kein Hunger", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du bleibst am Platz. Später hörst du Markus brüllen: 'Wer hat den Lachs gegessen?!' Chance vertan.",
                d: ["Kein Hunger", "Gabi rief an, in Konferenzraum B stehe noch Lachs, und ich hatte keinen Hunger. Kurz darauf schon. Da hörte ich Markus brüllen, wer den Lachs gegessen hat. Auf der Platte lag nur noch eine Scheibe Zitrone, mit einem Biss darin."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_good_2c",
		char: "Gabi",
        title: "Der VIP-Besuch",
        reqRep: { "Gabi": 30 },
        reqStory: "path_gabi_rule",
        text: "Ein wichtiger Kunde steht am Empfang und hat seinen Ausweis vergessen. Er tobt. Gabi sieht dich kommen. 'Ah, Herr Müller! Sie sind doch so penibel. Können Sie bezeugen, dass dieser Herr KEINE Zutrittsberechtigung hat?'",
        opts: [
            { 
                t: "Den Kunden trotzdem reinlassen", 
                rep: { "Gabi": -10, "Markus": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du winkst ihn durch. Gabi schnaubt. 'Toll. Jetzt stehe ich als Zicke da.' Markus dankt dir, Gabi ist sauer.",
                d: ["Durchgewinkt", "Ein Kunde ohne Ausweis tobte am Empfang, und ich habe ihn durchgewinkt. Markus bedankt sich, Gabi steht als Zicke da. Später fand der Kunde nicht mehr hinaus. Er kam dreimal am Tresen vorbei, und Gabi hat ihm dreimal freundlich zugenickt."] 
            },
            { 
                t: "'Sieht aus wie ein Spion.'", 
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Gabi lacht. Der Kunde nicht. Aber ihr habt Spaß auf seine Kosten.",
                d: ["Wie ein Spion", "Gabi wollte eine Bestätigung von mir, dass ein Kunde ohne Ausweis nicht hineindarf, und ich fand, er sieht aus wie ein Spion. Sie hat gelacht. Er nicht. Er trug allerdings drinnen Handschuhe und eine Zeitung, die war von letzter Woche."] 
            },
            { 
                t: "'Tut mir leid, Vorschrift.'", 
                rep: { "Gabi": 10 },
                m: 5, l: -5, a: 5, b: -5,
                r: "Gabi grinst triumphierend. 'Na bitte. Selbst die IT sagt Nein.' Der Kunde muss draußen warten. Gabi liebt es, wenn du der Bad Cop bist.",
                d: ["Auch die IT sagt Nein", "Einem Kunden ohne Ausweis gesagt, dass er draußen warten muss. Gabi war stolz auf mich. Er stand vor der Glastür und hauchte sie an. Dann schrieb er mit dem Finger etwas hinein, von uns aus war es spiegelverkehrt, drei Wörter."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_1",
		char: "Gabi",
        title: "Die Paket-Geisel",
        reqRep: { "Gabi": -20 },
        text: "Du siehst ein Amazon-Paket mit deinem Namen hinter dem Tresen. Gabi legt schützend die Hand darauf. 'Tja, Herr Müller. Laut Hausordnung §4 ist private Post untersagt. Ich werde das wohl... thermisch verwerten müssen. Oder an 'Bedürftige' spenden.'",
        opts: [
            { 
                t: "Warten, bis sie auf Toilette geht", 
                next: "path_gabi_cam",
                m: 15, l: 10, a: 0, b: 0, 
                r: "Du lauerst 15 Minuten hinter einer Pflanze. Als sie weg ist, schnappst du das Paket und rennst. Der perfekte Raub. Denkst du.",
                d: ["Der perfekte Raub", "Eine Viertelstunde hinter einer Pflanze gehockt, weil Gabi mein Paket nicht herausgibt, private Post ist verboten. Als sie zur Toilette ging, bin ich gesprungen. Keiner hat etwas gemerkt. Nur Holger wollte wissen, warum ich ein Blatt im Haar habe."] 
            },
            { 
                t: "'Gib es her, oder es knallt!'", 
                next: "path_gabi_denied",
                rep: { "Gabi": -10 },
                m: 5, l: 0, a: -5, b: 5,
                r: "Du hebst die Stimme. Gabi lächelt eiskalt. 'Drohungen? Vermerkt. Das Paket bleibt hier. Zur Beweissicherung.'",
                d: ["Zur Beweissicherung", "Mein Paket liegt bei Gabi hinter dem Tresen, und ich bin laut geworden. Vermerkt, sagt sie. Jetzt ist es ein Beweisstück. Sie hat einen Anhänger darangebunden, mit Nummer, und ich habe ihr beim Knoten den Finger auf die Schnur gelegt."] 
            },
            { 
                t: "'Bitte! Es sind Medikamente!' - gelogen", 
                next: "path_gabi_beg",
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Sie mustert dich. 'Sie sehen auch ganz schlecht aus. Na gut. Aber Sie füllen das Formular 'Sondergenehmigung A' aus. Jetzt sofort.'",
                d: ["Es sind Medikamente", "Gelogen, damit Gabi mein Paket nicht thermisch verwertet, es seien Medikamente darin. Ich sehe auch ganz schlecht aus, sagt sie. Dafür gibt es ein Formular. Beim Ausfüllen habe ich ein paarmal gehustet. Es ist eine Lichterkette."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_2a",
		char: "Gabi",
        title: "Annahme verweigert",
        reqRep: { "Gabi": -40 },
        reqStory: "path_gabi_denied",
        text: "Du wartest dringend auf Ersatzteile für den Server. Du fragst am Empfang nach. Gabi feilt sich die Nägel. 'Ach, der UPS-Mann? Den habe ich weggeschickt. 'Empfänger unbekannt'. Sie sind hier ja kaum am Platz, da dachte ich, Sie arbeiten gar nicht mehr hier.'",
        opts: [
            { 
                t: "Selbst zum Depot fahren", 
                m: 60, l: -20, a: 20, b: 0,
                r: "Du fährst 1 Stunde durch die Stadt, um das Paket zu holen. Du hast das Teil. Dein Tag ist gelaufen.",
                d: ["Empfänger unbekannt", "Eine Stunde durch die Stadt gefahren, zum Depot, Gabi hatte den Boten mit meinem Ersatzteil weggeschickt. Ich sei ja kaum noch am Platz. Im Depot wollten sie meinen Ausweis sehen, und der Mann hat das Foto sehr lange mit mir verglichen."] 
            },
            { 
                t: "Toben & Schreien", 
                rep: { "Gabi": -5, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10,
                r: "Du verlierst die Fassung. Gabi summt eine Melodie. 'Soll ich den Sicherheitsdienst rufen? Sie wirken hysterisch.'",
                d: ["Eine Melodie", "Das Ersatzteil für den Server ist wieder unterwegs, aber in die falsche Richtung, Gabi hat es nicht angenommen. Ich habe geschrien. Sie summte. Nach einer Weile fiel mir auf, dass ich im Takt dazu schrie."] 
            },
            { 
                t: "Beim Chef beschweren", 
                m: 10, l: 0, a: 5, b: 0, 
                r: "Der Chef zuckt mit den Schultern. 'Gabi macht nur ihren Job. Klären Sie das. Ich brauche Harmonie im Foyer.'",
                d: ["Harmonie im Foyer", "Mich beim Chef beschwert, Gabi schickt meine Lieferungen weg, seit ich {since} am Tresen laut geworden bin. Er braucht Harmonie im Foyer. Er hat mir einen Prospekt für Zimmerbrunnen mitgegeben, ich soll sie fragen, welcher ihr gefällt."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_2b",
		char: "Gabi",
        title: "Passierschein A38",
        reqRep: { "Gabi": -30 },
        reqStory: "path_gabi_beg",
        text: "Gabi hält dir das Formular hin. 'Sie haben Feld 4b (Geburtsname der Mutter) und Feld 9 (Schuhgröße) vergessen. Ohne vollständige Daten kann ich das Paket nicht aushändigen. Datenschutzgrundverordnung.'",
        opts: [
            { 
                t: "Gehorsam alles ausfüllen", 
                rep: { "Gabi": 5 },
                m: 20, l: -10, a: 15, b: 0, 
                r: "Du trägst deine Schuhgröße ein. Gabi prüft es kritisch. '43? Sieht mir eher nach 44 aus. Na gut.' Sie wirft dir das Paket zu.",
                d: ["Größe 43", "Für mein Paket wollte Gabi auch noch den Geburtsnamen der Mutter und meine Schuhgröße. Ich habe alles eingetragen. Sieht eher nach 44 aus, sagt sie. Ich habe es danach nachgemessen, auf der Toilette, mit einem Lineal. Es sind 44."] 
            },
            { 
                t: "'Das ist Schikane!'", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "'Das ist Qualitätssicherung.' Sie schreddert das Formular. 'Neuer Versuch. Hier ist ein frisches Blatt.'",
                d: ["Ein frisches Blatt", "Das ist Schikane, habe ich gesagt, Gabi will für ein Paket meine Schuhgröße wissen. Qualitätssicherung heißt es. Dann hat sie das Formular geschreddert, ganz langsam. Ich konnte mich noch einmal lesen, in Streifen, und bekam ein neues."] 
            },
            { 
                t: "Fantasie-Daten eintragen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Mutter: 'Godzilla'. Schuhgröße: 'Clown'. Gabi merkt es nicht und stempelt es ab. Ein kleiner Sieg gegen das System.",
                d: ["Godzilla", "Meine Mutter heißt 'Godzilla', und meine Schuhgröße ist 'Clown', so steht es auf dem Formular, und Gabi hat es gestempelt. Ich habe mein Paket. Ganz unten stand klein: 'Aufbewahrungsfrist zehn Jahre'."] 
            }
        ]
    },
    {
        id: "rep_gabi_simple_bad_2c",
		char: "Gabi",
        title: "Candid Camera",
        reqRep: { "Gabi": -30 },
        reqStory: "path_gabi_cam",
        text: "Eine E-Mail von Gabi: Betreff: 'Dieb im Foyer'. Im Anhang ein körniges Überwachungsvideo, wie du hinter der Pflanze hervorspringst und das Paket nimmst. Text: 'Soll ich das an HR weiterleiten oder bringen Sie mir Schokolade?'",
        opts: [
            { 
                t: "Die geforderte Schokolade bringen", 
                rep: { "Gabi": 5 },
                m: 10, l: 0, a: 10, b: 0, 
                r: "Du kaufst ihr einen Riegel am Automaten. Sie löscht die Mail vor deinen Augen. 'Geht doch. Ehrlichkeit währt am längsten.'",
                d: ["Ein Riegel", "Es gibt ein Video, auf dem ich hinter einer Pflanze hervorspringe und mein Paket raube, Gabi wollte dafür Schokolade. Sie hat einen Riegel bekommen. Bevor sie es löschte, haben wir es noch einmal angesehen. Sie findet, ich lande gut."] 
            },
            { 
                t: "'Das ist mein Zwillingsbruder.'", 
                rep: { "Gabi": -5 },
                m: 5, l: 5, a: 0, b: 5, 
                r: "'Netter Versuch.' Sie behält das Video. Du bist jetzt erpressbar.",
                d: ["Mein Zwillingsbruder", "Der Mann im Video, der ein Paket vom Empfang holt, ist mein Zwillingsbruder, das habe ich Gabi gesagt, dabei war ich das {since} selbst. Netter Versuch. Sie wollte wissen, wie er heißt. Mir fiel nur 'Rolf' ein, sie hat es sich notiert."] 
            },
            { 
                t: "'Filmen ist illegal!'", 
                rep: { "Gabi": -10, "Dr. Wichtig": -5 },
                m: 10, l: 0, a: 5, b: 10, 
                r: "Du drohst mit dem Betriebsrat. Gabi wird blass, aber sie hasst dich jetzt abgrundtief. 'Passen Sie bloß auf, Müller...'",
                d: ["Die Pflanze", "Gabi mit dem Betriebsrat gedroht, sie hat mich gefilmt, wie ich hinter der Pflanze mein Paket hole. Sie wurde blass. Ich soll bloß aufpassen. Die Pflanze steht nun auf der anderen Seite vom Foyer, ganz dicht an der Wand."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_1",
		char: "Gabi",
        title: "Kommunikations-Sperre",
        reqRep: { "Gabi": -60 },
        text: "Du wunderst dich, warum dein Telefon tot ist. Gabi hat deine Durchwahl auf 'Nummer nicht vergeben' umgeleitet. Auch Besucher für die IT werden abgewimmelt mit: 'Herr Müller? Der ist leider verstorben.'",
        opts: [
            { 
                t: "'Ich weiß, wer die Milch klaut.'", 
                next: "path_gabi_spy",
                rep: { "Gabi": 10 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Gabi hält inne. Ihre Augen blitzen. 'Informationen? Interessant. Komm in mein Büro. Wir müssen reden.'",
                d: ["Leider verstorben", "Mein Telefon war tot, und den Besuchern sagt Gabi, ich sei es auch. Da habe ich ihr erzählt, dass ich weiß, wer die Milch klaut. Ich soll in ihr Büro kommen. Auf dem Tresen lag schon eine Beileidskarte, vier Leute hatten unterschrieben."] 
            },
            { 
                t: "Ihre Telefonanlage hacken", 
                next: "path_gabi_war",
                rep: { "Gabi": -10 },
                m: 10, l: -5, a: -10, b: 10,
                r: "Du leitest alle Anrufe vom Empfang auf ihr privates Handy um. Gabi stürmt rot anlaufend in den Flur. 'Das ist Krieg, Müller!'",
                d: ["Rufumleitung", "Meine Durchwahl gibt es nicht mehr, das war Gabi, und nun landen alle Anrufe vom Empfang auf ihrem Handy, das war ich. Krieg, rief sie, rot im Gesicht. Da klingelte es in ihrer Hand, und sie meldete sich, sehr freundlich, mit dem Firmennamen."] 
            },
            { 
                t: "Zerknirscht Blumen bringen", 
                next: "path_gabi_sub",
                rep: { "Gabi": 5 },
                m: 15, l: 0, a: 10, b: 0, 
                r: "Du kaufst einen Strauß an der Tanke. Gabi rümpft die Nase. 'Nelken? Bin ich tot? Aber gut, ich schalte die Leitung wieder frei. Zur Probe.'",
                d: ["Nelken", "Einen Strauß von der Tankstelle geholt, für Gabi, sie hatte mein Telefon abgestellt und mich für tot erklärt. Nelken. Ob sie tot sei, hat sie gefragt. Die Leitung geht wieder, zur Probe. Am Papier hing noch der Preis."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_2a",
		char: "Gabi",
        title: "Durchsage für Herrn Müller",
        reqRep: { "Gabi": -80 },
        reqStory: "path_gabi_war",
        text: "Die Lautsprecheranlage knackt. Gabis Stimme hallt durch das ganze Gebäude: 'Achtung! Herr Müller aus der IT lädt alle Kollegen zu Freibier und Pizza ein! Jetzt sofort in seinem Büro! Danke, Herr Müller!'",
        opts: [
            { 
                t: "Tür verbarrikadieren", 
                m: 10, l: 5, a: 20, b: 0, 
                r: "Die Horde rüttelt an deiner Tür. 'Bier! Bier!' Du sitzt im Dunkeln und schwitzt. Gabi hat gewonnen.",
                d: ["Bier, Bier", "Freibier und Pizza bei Müller, hat Gabi durchgesagt, im ganzen Haus, wegen der Anrufe, die ich ihr {since} aufs Handy gelegt habe. Ich saß im Dunkeln, die Tür verrammelt. Sie rüttelten daran. Eine der Stimmen war der Chef."] 
            },
            { 
                t: "Per Durchsage kontern: 'Gabi zahlt!'", 
                rep: { "Gabi": -20, "Dr. Wichtig": -10 },
                m: 5, l: 0, a: -10, b: 20,
                r: "Du hackst dich ins PA-System. 'Korrektur! Gabi feiert ihren Lotto-Gewinn am Empfang!' Jetzt rennen alle zu ihr. Chaos pur.",
                d: ["Korrektur", "Alle waren auf dem Weg zu mir, Gabi hatte Freibier versprochen, da habe ich mich in die Durchsage gehackt. Gabi feiert ihren Lotto-Gewinn, habe ich gesagt. Man hörte sie auf der Treppe wenden. Zwei kamen trotzdem und hatten Becher dabei."] 
            },
            { 
                t: "Flucht durchs Fenster", 
                m: 5, l: 10, a: 0, b: 0, 
                r: "Du kletterst raus. Feierabend. Sollen die doch suchen.",
                d: ["Durchs Fenster", "Aus dem Fenster geklettert, weil Gabi per Durchsage das ganze Haus zu mir eingeladen hat, auf Bier und Pizza. Sollen sie suchen. Ich hing noch am Sims, da kam unten die Buchhaltung über den Parkplatz und hat heraufgewinkt."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_2b",
		char: "Gabi",
        title: "Empfangsdame Müller",
        reqRep: { "Gabi": -50 },
        reqStory: "path_gabi_sub",
        text: "Gabi nimmt die Blumen, stellt sie aber in den Müll. 'Nett. Aber ich muss jetzt dringend zur Maniküre. Du übernimmst den Empfang. Wehe, du bist unfreundlich zu den Gästen.'",
        opts: [
            { 
                t: "Telefonkabel ziehen & gehen", 
                rep: { "Gabi": -5 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du sabotierst den Platz und gehst. Gabi muss Überstunden machen. Du hast keinerlei Gewissensbisse, und das beunruhigt dich kein bisschen.",
                d: ["Die Blumen", "Den Empfang sollte ich machen, Gabi musste zur Maniküre, und ich habe das Telefonkabel gezogen und bin gegangen. Die Blumen, die ich ihr {since} gebracht habe, lagen im Mülleimer. Ich habe sie wieder mitgenommen, sie stehen jetzt bei mir."] 
            },
            { 
                t: "Den Job zähneknirschend machen", 
                rep: { "Gabi": 10 },
                m: 60, l: -30, a: 30, b: -10,
                r: "Du sitzt eine Stunde da und lächelst Paketboten an. 'Bitte hier unterschreiben.' Gabi kommt zurück und prüft deine Arbeit. 'Geht doch.'",
                d: ["Bitte hier unterschreiben", "Eine Stunde lang Empfangsdame gewesen, Gabi war bei der Maniküre. Ich habe jeden Paketboten angelächelt. Einer hat gefragt, ob mir etwas weh tut. Gabi kam zurück, roch nach Lack und hat die Kugelschreiber gezählt."] 
            },
            { 
                t: "Gäste vergraulen", 
                rep: { "Gabi": -10, "Dr. Wichtig": -5 },
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du sagst jedem Besucher: 'Firma ist pleite.' Gabi kommt zurück und kriegt einen Anfall. 'Was hast du getan?!'",
                d: ["Firma ist pleite", "Gabi war bei der Maniküre, ich saß am Empfang und habe jedem gesagt, die Firma ist pleite. Sie bekam einen Anfall, mit nassen Nägeln, die Finger weit gespreizt. Ein Besucher hatte mir da schon zwanzig Euro für den Kaffeeautomaten geboten."] 
            }
        ]
    },
    {
        id: "rep_gabi_nemesis_2c",
		char: "Gabi",
        title: "Das Schwarze Buch",
        reqRep: { "Gabi": -50 },
        reqStory: "path_gabi_spy",
        text: "Gabi schließt die Tür. Sie holt ein Notizbuch raus. 'Okay, Vögelchen. Sing. Ich brauche die Chat-Logs von der Buchhaltung. Wer lästert über wen? Wenn du mir das gibst, sind wir quitt. Wenn nicht...'",
        opts: [
            { 
                t: "Logs fälschen: 'Alle lieben Gabi.'", 
                rep: { "Gabi": -5 },
                m: 15, l: -5, a: 5, b: 0, 
                r: "Du fälschst Chats. Gabi liest es und runzelt die Stirn. 'Das klingt zu nett. Du lügst doch.' Sie ist misstrauisch, aber der Krieg pausiert.",
                d: ["Alle lieben Gabi", "Chats aus der Buchhaltung erfunden, von Hand, weil Gabi welche haben wollte. Alle lieben sie darin. Das klinge zu nett, sagt sie, ich lüge. Dann hat sie es noch einmal gelesen, langsamer, und das Blatt eingesteckt."] 
            },
            { 
                t: "Moralischer Rückzieher", 
                rep: { "Gabi": -20 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "'Ich bin kein Spitzel.' Gabi klappt das Buch zu. 'Dann bist du nutzlos. Raus.' Die Blockade geht weiter.",
                d: ["Kein Spitzel", "Angeboten habe ich es Gabi {since} selbst, und als sie dann das schwarze Notizbuch aufschlug, konnte ich nicht. Ich bin kein Spitzel. Raus. Mein Telefon bleibt tot. Ich habe es noch einmal abgehoben und hineingehorcht."] 
            },
            { 
                t: "Die echten Logs liefern", 
                rep: { "Gabi": 35 }, 
                m: 10, l: -5, a: -10, b: 30,
                r: "Du gibst ihr den Stick. Gabi liest und kichert böse. 'Oh... Frau Elster hat was mit dem Hausmeister?! Das ist Gold wert, Müller! Du bist mein neuer Liebling.' (Frieden geschlossen, aber du bist ein Schwein).",
                d: ["Gold wert", "Gabi die Chats aus der Buchhaltung gegeben, auf einem Stick, nun bin ich ihr Liebling. Frau Elster hat etwas mit dem Hausmeister. Kurz darauf kamen mir die beiden im Flur entgegen, weit auseinander, und er trug ihren Aktenordner."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_good_1",
		char: "Gabi",
        title: "Der Türsteher",
        reqRep: { "Gabi": 10 }, 
        text: "Gabi ruft an. 'Müller, hier steht ein sehr aufdringlicher Vertreter für Drucker-Leasing. Er will direkt zu dir durch. Soll ich ihn abwimmeln oder hast du Langeweile?'",
        opts: [
            { 
                t: "'Lass ihn rein, ich brauch Freunde.'", 
                rep: { "Gabi": -2 },
                m: 15, l: 0, a: 15, b: 0, 
                r: "'Wie du willst, Masochist.' Der Vertreter kommt rein und stiehlt dir 15 Minuten Lebenszeit mit Hochglanz-Broschüren.",
                d: ["Gesellschaft", "Den Vertreter für Drucker-Leasing hereingelassen, Gabi hätte ihn abgewimmelt, aber mir war langweilig. Eine Viertelstunde Hochglanz. Danach kannte ich vier Tarife und wusste, dass sein Jüngster gerade zahnt."] 
            },
            { 
                t: "'Schick ihn zu Markus.'", 
                rep: { "Gabi": 5, "Markus": -5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Gabi kichert. 'Böse. Gefällt mir.' Der Vertriebler nervt den Vertriebler. Ein poetisches Ende.",
                d: ["Böse", "Den aufdringlichen Vertreter für Drucker-Leasing hat Gabi auf meinen Rat zu Markus geschickt. Sie hat gekichert. Als ich später vorbeikam, saßen sie noch beisammen, redeten beide gleichzeitig, und jeder schob dem anderen etwas zum Unterschreiben hin."] 
            },
            { 
                t: "'Schick ihn in die Wüste!'", 
                rep: { "Gabi": 10 },
                m: 5, l: -5, a: -10, b: 0, 
                r: "Gabi lacht auf. 'Alles klar, ich sag ihm, du bist auf unbestimmte Zeit im Exil.' Du hörst sie im Hintergrund autoritär werden. Perfekte Assistenz.",
                d: ["Im Exil", "Auf unbestimmte Zeit im Exil, so hat Gabi mich vor einem Vertreter entschuldigt, es ging um Drucker-Leasing. Man hörte sie bis zu mir herauf. Er hat eine Karte dagelassen, er wünscht mir viel Kraft, und auf der Rückseite sind die Tarife."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_good_2",
		char: "Gabi",
        title: "Gossip-Update",
        reqRep: { "Gabi": 30 }, 
        text: "Du holst Post am Empfang. Gabi beugt sich über den Tresen und flüstert: 'Hast du gehört? Chantal vom Marketing hat heute Morgen heimlich auf dem Klo geweint, weil ihr Smoothie ausverkauft war.'",
        opts: [
            { 
                t: "'Oh, die Arme.'", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "Gabi schnaubt kurz. 'Pff, Mitleid? Das ist die natürliche Auslese im Büro.' Du bist nicht toxisch genug für ihren Flurfunk.",
                d: ["Die Arme", "Chantal hat auf der Toilette geweint, weil ihr Smoothie ausverkauft war, und als Gabi mir das erzählte, tat sie mir leid. Gabi hat geschnaubt. Auf dem Rückweg kam mir Chantal entgegen, mit einem Karottensaft, sie trug ihn wie eine Urne."] 
            },
            { 
                t: "Zuhören & Mitlästern", 
                rep: { "Gabi": 10 },
                m: 15, l: 10, a: -10, b: 0, 
                r: "Ihr analysiert die psychologische Stabilität der Marketing-Abteilung. Es ist völlig unproduktiv, aber ungemein befriedigend.",
                d: ["Eine Kurve", "Bei Gabi am Tresen die Marketing-Abteilung durchgesprochen, eigentlich wollte ich nur die Post holen. Es ging um Tränen und einen Smoothie. Sie hat auf einem Lieferschein eine Kurve gezeichnet, die zeigt nach unten. Die Post liegt noch dort."] 
            },
            { 
                t: "'Gerüchte interessieren mich nicht.'", 
                rep: { "Gabi": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Sie verengt die Augen. 'Na gut, Herr Spießer. Dann eben keine Insider-Infos mehr für dich.' Spaßbremse.",
                d: ["Herr Spießer", "Gerüchte interessieren mich nicht, habe ich zu Gabi gesagt, es wäre um Chantal gegangen und um etwas auf der Toilette. Also bekomme ich keine mehr. Ich habe meine Post genommen und bin gegangen, langsam, falls sie es sich noch überlegt."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_bad_1",
		char: "Gabi",
        title: "Spam-Schleuse",
        reqRep: { "Gabi": -10 }, 
        text: "Dein Telefon klingelt. Wieder. Es ist das fünfte Mal heute, dass Gabi einen offensichtlichen Spam-Call ('Gewinnen Sie ein iPhone') an deine Durchwahl durchstellt, statt ihn abzuwürgen.",
        opts: [
            { 
                t: "Einfach nicht mehr rangehen", 
                rep: { "Dr. Wichtig": -5 },
                m: 10, l: 5, a: 5, b: 10, 
                r: "Du ignorierst das Telefon. Später beschwert sich der Chef, dass die IT telefonisch nicht erreichbar ist. Punktsieg für den Empfang.",
                d: ["Nicht erreichbar", "Fünfmal hätte ich ein iPhone gewonnen, Gabi stellt mir jeden Spam-Anruf durch, da bin ich nicht mehr ans Telefon gegangen. Der Chef hat sich beschwert. Er habe es dreimal versucht, sagt er, es sei um ein iPhone gegangen."] 
            },
            { 
                t: "Den Spammer in ein Gespräch verwickeln", 
                m: 20, l: -10, a: -5, b: 0, 
                r: "Du erklärst dem Callcenter-Mitarbeiter ausführlich die Serverarchitektur. Er legt irgendwann weinend auf. Zeit verschwendet, aber lustig.",
                d: ["Beim Backup", "Einem Mann vom Callcenter unsere Serverarchitektur erklärt, er wollte mir ein iPhone schenken, Gabi hatte ihn durchgestellt. Beim Storage wurde er still. Beim Backup hat er geweint. Als er auflegte, war ich noch nicht einmal beim Keller."] 
            },
            { 
                t: "Gabi anrufen & anschnauzen", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 15, b: 0, 
                r: "'Warum leitest du das durch?!' Gabi antwortet süßlich: 'Oh, klang nach IT-Themen. Entschuldigung.' Sie macht es absichtlich.",
                d: ["Klang nach IT", "Gabi angeschnauzt, warum sie mir den ganzen Spam durchstellt. Sie dachte, es sei etwas für die IT, ganz süß hat sie das gesagt. Ich legte auf, und es klingelte sofort wieder. Eine Stimme vom Band hat mir gratuliert."] 
            }
        ]
    },
    {
        id: "rep_gabi_filler_bad_2",
		char: "Gabi",
        title: "Dienst nach Vorschrift",
        reqRep: { "Gabi": -30 }, 
        text: "Eine Mail von Gabi: 'Sehr geehrter Herr Müller, ein Paket für Sie wurde verweigert, da Ihr Name auf dem Etikett als 'Muller' (ohne Umlaut) stand. Gemäß Protokoll 7B unzulässig. Es geht zurück ans Depot.'",
        opts: [
            { 
                t: "Mail an den Chef: 'Das ist Sabotage!'", 
                rep: { "Gabi": -5, "Dr. Wichtig": -5 },
                m: 10, l: 0, a: 10, b: 10, 
                r: "Der Chef antwortet genervt: 'Lösen Sie Ihre Privatangelegenheiten in der Freizeit, Müller.' Niemand hilft dir.",
                d: ["Lieber Herr Muller", "Dem Chef geschrieben, das sei Sabotage, Gabi hat ein Paket für mich abgewiesen, weil auf dem Etikett die Punkte über dem U fehlten. Ich soll das in der Freizeit klären. Seine Antwort begann mit 'Lieber Herr Muller'."] 
            },
            { 
                t: "Resignieren und das Paket neu bestellen", 
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: 15, b: 0, 
                r: "Du gibst auf und klickst auf 'Erneut senden'. Gabi beobachtet deine Resignation durch die Glastür und lächelt dünn.",
                d: ["Mit Umlaut", "'Muller' stand auf meinem Paket, ohne Umlaut, da hat Gabi es zurückgeschickt, und ich habe es neu bestellt. Sie sah mir durch die Glastür zu. Diesmal habe ich das Ü ordentlich eingetippt, und die Seite schrieb: 'Invalid character'."] 
            },
            { 
                t: "Wütend zum Empfang stürmen", 
                rep: { "Gabi": -10 },
                m: 10, l: 0, a: 20, b: 5, 
                r: "Du stehst zeternd vor ihr. Gabi feilt unbeeindruckt ihre Nägel. 'Fehlerhafte Adressierung. Mein Beileid.' Sie genießt ihre Macht.",
                d: ["Mein Beileid", "Am Empfang gezetert, ein Paket für mich ging zurück, weil im Namen zwei Punkte fehlten. Gabi hat ihre Nägel gefeilt. Auf ihrem Schild steht übrigens 'Gaby', mit Y, das ist mir dabei zum ersten Mal aufgefallen."] 
            }
        ]
    }
    
];
