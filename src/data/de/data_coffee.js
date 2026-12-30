export const coffee = [

    {
        id: "cof_note",
        title: "Fundstück am Automaten",
        text: "Jemand hat hier einen gelben Notizzettel liegen lassen. Darauf steht 'WLAN-PW: 1234abcd'. Das ist Schmidts Handschrift.",
        opts: [
            { t: "Zettel einstecken", loot: "wifi_note", m: 5, l: 5, a: -5, b: 0, r: "Du steckst den Zettel ein. Schmidts WLAN-Passwort in Schmidts Handschrift - so etwas wirft man nicht weg, so etwas archiviert man. Für einen Regentag.", d: ["Schmidts WLAN", "Am Automaten klebte ein gelber Zettel mit Schmidts WLAN-Passwort, 1234abcd. Er liegt jetzt in meinem Rucksack, zwischen zwei Seiten, damit er glatt bleibt."] },
            { t: "Wegwerfen", m: 5, l: -5, a: 0, b: 0, r: "Du zerreißt den Zettel in Konfetti-Größe und verteilst ihn auf zwei Mülleimer. Übertrieben? Vielleicht. Aber genau so steht es im IT-Grundschutz, und irgendwer muss ihn ja leben.", d: ["Konfetti aus Schmidts Passwort", "Ein Zettel am Automaten, WLAN-Passwort, Schmidts Handschrift. Ich habe ihn so klein gerissen, wie es ging, und auf zwei Mülleimer verteilt. Gabi hat gefragt, wer Geburtstag hatte."] }
        ]
    },
    {
        id: "cof_donut_1",
        title: "Reste vom Meeting",
        text: "Die Tür zum Konferenzraum steht offen. Auf dem großen Tisch, zwischen leeren Wasserflaschen und Flipchart-Papier, steht noch eine Schachtel vom Management-Meeting. Inhalt: Ein einsamer, leicht angetrockneter Schoko-Donut mit bunten Streuseln.",
        opts: [
            { 
                t: "Den Donut 'sicherstellen'", 
                loot: "donut", 
                next: "path_donut_taken", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du wickelst ihn schnell in eine Serviette. Er ist zwar etwas hart, aber Zucker ist Zucker. Außerdem eignet er sich hervorragend als Bestechungsmittel für hungrige Azubis.",
                d: ["Ein Donut in der Serviette", "Vom Management-Meeting war ein Schoko-Donut übrig, außen schon trocken. Ich habe ihn in eine Serviette gewickelt und bin damit gegangen wie mit einem Dokument."] 
            },
            { 
                t: "Stolz zeigen & liegen lassen", 
                next: "path_donut_left", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du gehst weiter. Du bist zwar chronisch unterzuckert, aber du isst keine Reste vom Management.",
                d: ["Keine Reste vom Management", "Im Konferenzraum lag noch ein einzelner Donut mit Streuseln. Ich bin zweimal daran vorbeigegangen. Beim zweiten Mal hatte ich keinen Grund, dort zu sein."] 
            }
        ]
    },
    {
        id: "cof_donut_2a",
		char: "Chantal",
        title: "Die Zucker-Falle",
        reqStory: "path_donut_taken",
        text: "Irgendwann steht Chantal aus dem Marketing in der Küche und sucht etwas. 'Oh, hast du den letzten 'Veggie-Spinat-Schoko-Test-Donut' gesehen? Ich wollte den gerade für Instagram fotografieren!'",
        opts: [
            { 
                t: "Den Putzdienst vorschieben", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Chantal seufzt enttäuscht. 'Schade. Dabei soll der Spinat-Kern so gesund sein.' Du hast den Donut noch, aber plötzlich weniger Appetit.",
                d: ["Der Putzdienst war es", "Chantal suchte ihren Test-Donut, Schokolade mit Spinat, für Instagram. Ich habe den Putzdienst vorgeschoben. Er liegt noch bei mir, und jetzt weiß ich, was drin ist."] 
            },
            { 
                t: "Beichten und teilen", 
                rem: "donut", 
                rep: { "Chantal": 5 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Ihr teilt euch das trockene Gebäck. Es schmeckt tatsächlich leicht nach Spinat. Geteiltes Leid ist halbes Leid. Chantal findet dich jetzt 'sympathisch ehrlich'.",
                d: ["Schokolade mit Spinat", "Der Donut, den ich {since} eingesteckt hatte, gehörte Chantal und war mit Spinat gefüllt. Wir haben ihn geteilt. Sie hat ihre Hälfte fotografiert, ich habe meine gegessen."] 
            },
            { 
                t: "Hektisch kauen und schlucken", 
                rem: "donut", 
                rep: { "Chantal": -5 },
                m: 5, l: -5, a: -10, b: 5, 
                r: "Du stopfst den Rest mit einem Bissen rein. 'Mmpf... keine Ahnung.' Chantal mustert dich. 'Du hast Krümel am Kinn.' Peinlich, aber satt.",
                d: ["Krümel am Kinn", "Chantal fragte nach ihrem Donut, als ich ihn gerade in der Hand hatte. Also alles auf einmal in den Mund. 'Keine Ahnung' war kaum zu verstehen. Sie hat auf mein Kinn gezeigt."] 
            }
        ]
    },
    {
        id: "cof_donut_2b",
		char: "Dr. Wichtig",
        title: "Der Feinschmecker",
        reqStory: "path_donut_left",
        text: "Du holst dir deinen Kaffee und siehst, wie Dr. Wichtig den Raum betritt. Er sieht den Donut, seine Augen leuchten. Er beißt herzhaft hinein. 'Mmmh! Endlich mal gute Verpflegung hier!'",
        opts: [
            { 
                t: "'Hab ich für Sie übrig gelassen!'", 
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 5, a: -5, b: -10,
                r: "Der Chef nickt anerkennend mit vollem Mund. 'Müller, Sie denken mit. Das merke ich mir.' Ein billiger Sieg, aber er zählt.",
                d: ["Für den Chef übrig gelassen", "Dr. Wichtig hat den alten Donut gegessen, vor meinen Augen. Ich habe gesagt, ich hätte ihn für ihn aufgehoben. Er will sich das merken."] 
            },
            { 
                t: "Ihn vor dem Alter warnen", 
				rep: { "Dr. Wichtig": -5 },
                m: 2, l: 0, a: 5, b: 5,
                r: "'Chef, der ist vom letzten Monat!' Er spuckt ihn sofort in den Mülleimer. 'Wollen Sie mich vergiften?!' Ups. Zu ehrlich.",
                d: ["Vom letzten Monat", "Dr. Wichtig biss in den Donut aus dem Konferenzraum, und ich habe ihm gesagt, wie alt er ist. Er hat ihn in den Mülleimer gespuckt und gefragt, ob ich ihn vergiften will."] 
            },
            { 
                t: "Schweigend genießen", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du nippst an deinem Kaffee und siehst dem Chef beim Krümeln zu. Für zwei Minuten ist die Hierarchie nur ein Gerücht.",
                d: ["Zwei Minuten Krümel", "Mit dem Kaffee in der Hand zugesehen, wie Dr. Wichtig einen sehr alten Donut isst. Er fand die Verpflegung hier endlich einmal gut."] 
            }
        ]
    },
    {
        id: "cof_flirt_1",
        title: "Der Schwarm",
        text: "Sarah aus der HR steht da. Sie lächelt dich an. 'Na, Held der IT? Alles im Griff oder brennt der Server?'",
        opts: [
            { 
                t: "Panisch weglaufen", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du stammelst 'Äh... Error 404. Answer not found.' und rennst raus. Der Kaffee bleibt zurück, die Würde auch. Auf dem Flur spielst du dir die Szene noch dreimal vor. Sie wird nicht besser.",
                d: ["Answer not found", "Sarah aus der HR fragte, ob ich alles im Griff habe. Ich habe 'Error 404' gesagt und bin hinausgerannt. Der Kaffee steht noch dort."] 
            },
            { 
                t: "'Für dich lösche ich jedes Feuer.'", 
                next: "path_flirt_date", 
                m: 20, l: 10, a: -30, b: 5, 
                r: "Es läuft gut! Sie kichert und zwirbelt eine Haarsträhne. 'Soso, ein Feuerwehrmann...'",
                d: ["Jedes Feuer", "Sarah aus der HR wollte wissen, ob der Server brennt. Für sie würde ich jedes Feuer löschen, habe ich gesagt. Es kam in einem Stück heraus, und sie hat gekichert."] 
            }
        ]
    },
    {
        id: "cof_flirt_2a",
        title: "Das Angebot",
        reqStory: "path_flirt_date",
        text: "Das Gespräch mit Sarah läuft überraschend flüssig. Sarah lehnt sich gegen den Automaten. 'Sag mal... hast du heute Abend schon was vor? Ich könnte einen Drink gebrauchen, der nicht aus diesem Automaten kommt.'",
        opts: [
            { 
                t: "'Klar! 18 Uhr im Pub?'", 
                m: 10, l: 10, a: -20, b: 0, 
                r: "'Perfekt! Ich freu mich!' Sie schreibt ihre Nummer auf deinen Arm. Dein Selbstbewusstsein durchbricht die Decke.",
                d: ["18 Uhr im Pub", "Sarah hat mir ihre Nummer auf den Arm geschrieben. Um 18 Uhr im Pub. Ich habe mir danach stundenlang die Hände sehr vorsichtig gewaschen."] 
            },
            { 
                t: "'Ich muss raiden.'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "'Oh. Okay. Prioritäten, was?' Ihr Lächeln gefriert. Sie geht. Du hast das Date für einen virtuellen Drachen geopfert.",
                d: ["Der Drache ging vor", "Sarah hat gefragt, ob ich abends etwas vorhabe. 'Raiden', habe ich gesagt. Der Drache hat ein Paar Handschuhe fallen lassen, die ich schon hatte."] 
            },
            { 
                t: "Sich auf Überstunden rausreden", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: -10, a: 10, b: -20, 
                r: "Sie nickt verständnisvoll, aber enttäuscht. 'Schade. Fleißiges Bienchen.' Der Chef, der gerade vorbeikommt, hört das und nickt zufrieden.",
                d: ["Überstunden, angeblich", "Sarah wollte etwas trinken gehen, und mir fielen nur Überstunden ein. Dr. Wichtig stand hinter mir und hat genickt. Jetzt rechnet er mit mir."] 
            }
        ]
    },
    {
        id: "cof_boss_1",
		char: "Dr. Wichtig",
        title: "Der Chef lauert",
        text: "Der Chef steht breitbeinig vor der Kaffeemaschine und blockiert den Zugang. Er dreht sich in Zeitlupe zu dir um, eine Augenbraue hochgezogen. 'Ah, Müller? Schon wieder hier? Ist das heute der fünfte Kaffee oder haben Sie Ihren Schreibtisch untervermietet?'",
        opts: [
            { 
                t: "'Ich brauche Treibstoff, Chef...'", 
                next: "path_boss_lecture",
				rep: { "Dr. Wichtig": -2 },
                m: 15, l: -5, a: 10, b: 5,
                r: "Fehler. Riesenfehler. Er nutzt die Gelegenheit für einen 15-minütigen Spontan-Vortrag über 'Time-Management' und 'intrinsische Motivation'. Dein Kaffee wird dabei kalt.",
                d: ["Vortrag über Time-Management", "'Treibstoff', habe ich vor der Kaffeemaschine gesagt. Dr. Wichtig hat daraufhin fünfzehn Minuten über Time-Management gesprochen, bis der Kaffee kalt war."] 
            },
            { 
                t: "Panisch 'Nein!' schreien & wegrennen", 
                m: 2, l: 0, a: -5, b: 5, 
                r: "Du drehst dich auf dem Absatz um und fliehst zurück in dein Büro. Der Chef schaut dir verwirrt nach. Kein Kaffee, aber immerhin keine Standpauke.",
                d: ["'Nein!'", "Dr. Wichtig stand breitbeinig vor der Kaffeemaschine und zählte meine Tassen. Ich habe 'Nein!' gerufen und bin gerannt. Er sah mir noch nach, als ich um die Ecke bog."] 
            },
            { 
                t: "'Ist für den externen Berater!'", 
                next: "path_boss_consultant",
				rep: { "Dr. Wichtig": 5 },
                m: 5, l: 10, a: 5, b: -10,
                r: "Der Chef nickt anerkennend: 'Ah, Service-Orientierung! Sehr gut, weitermachen.' Er tritt zur Seite. Gelogen wie gedruckt - und der Kaffee schmeckt trotzdem.",
                d: ["Der externe Berater", "Um an Dr. Wichtig vorbei an die Maschine zu kommen, habe ich einen externen Berater erfunden, der Kaffee möchte. Er ist sofort zur Seite getreten."] 
            }
        ]
    },
    {
        id: "cof_boss_2a",
		char: "Dr. Wichtig",
        title: "Der ungebetene Gast",
        reqStory: "path_boss_consultant",
        text: "Irgendwann steht der Chef an deinem Platz. Im Schlepptau ein Mann im 2000€-Anzug. 'Müller! Da sind Sie ja. Hier ist der Senior Consultant von McKinsey. Er sagte, er hätte Durst, und da Sie ja ohnehin schon mal für ihn geholt haben...' Der Berater greift gierig nach DEINEM Becher.",
        opts: [
            { 
                t: "'Da ist Hustensaft drin.'", 
				rep: { "Dr. Wichtig": -2 },		
                m: 5, l: 5, a: -5, b: 5, 
                r: "Der Berater zieht die Hand zurück. 'Oh. Äh. Nein danke.' Der Chef guckt misstrauisch, aber du darfst deinen Kaffee behalten.",
                d: ["Hustensaft", "Zu dem Berater, den ich {since} erfunden hatte, gab es dann einen echten. Er griff nach meinem Becher. Ich habe gesagt, da sei Hustensaft drin."] 
            },
            { 
                t: "Rechnung stellen: 'Macht 5 Euro.'",
   				rep: { "Dr. Wichtig": -5 },	             				
                m: 5, l: 0, a: 10, b: 20, 
                r: "Totenstille. Der Berater lacht unsicher: 'Humor hat er!' Der Chef lacht nicht. 'Müller, in mein Büro. Später.' Das war zu frech.",
                d: ["Macht fünf Euro", "Der Senior Consultant wollte meinen Kaffee, ich wollte fünf Euro. Er hat gelacht, Dr. Wichtig nicht. Der Termin in seinem Büro steht noch aus."] 
            },
            { 
                t: "Zähneknirschend abgeben",
                rep: { "Dr. Wichtig": 5 },				
                m: 2, l: 0, a: 20, b: -10, 
                r: "Der Berater schlürft laut. 'Mmmh. Ein bisschen wenig Crema, aber für den Anfang okay.' Du hast keinen Kaffee, aber der Chef strahlt vor Stolz über dein 'Teamwork'.",
                d: ["Zu wenig Crema", "Der Berater, den ich {since} erfunden hatte, kam in echt, im Anzug, und hat meinen Kaffee getrunken. Die Crema war ihm zu dünn. Dr. Wichtig war stolz auf mich."] 
            }
        ]
    },
    {
        id: "cof_boss_2b",
		char: "Dr. Wichtig",
        title: "Die Achtsamkeits-Übung",
        reqStory: "path_boss_lecture",
        text: "Nach dem Vortrag drückt dir der Chef einen Beutel voller bunter Büroklammern in die Hand. 'Damit Sie lernen, sich zu fokussieren: Sortieren Sie die nach Farben. Bis Mittag. Das ist eine Zen-Übung für High-Performer!'",
        opts: [
            { 
                t: "Alles in den Müll werfen", 
                rep: { "Dr. Wichtig": 5 },
                m: 2, l: 5, a: 5, b: 10, 
                r: "Zack, weg damit. Wenn der Chef fragt: 'Ich habe sie digitalisiert und in die Cloud hochgeladen.' Er versteht es nicht und nickt beeindruckt.",
                d: ["Büroklammern in der Cloud", "Von Dr. Wichtig einen Beutel bunter Büroklammern bekommen, zum Sortieren, als Zen-Übung. Falls er fragt, habe ich sie in die Cloud hochgeladen. Sie liegen im Müll."] 
            },
            { 
                t: "Kevin sortieren lassen", 
                rep: { "Kevin": -5 },
                m: 5, l: 10, a: -5, b: 0, 
                r: "'Kevin! Das ist ein Farb-Sehtest für deine Ausbildung!' Kevin sortiert begeistert. Du trinkst deinen kalten Kaffee und schaust zu. Delegieren ist auch eine Skill.",
                d: ["Kevins Farbsehtest", "Büroklammern nach Farben sortieren, bis Mittag, Anordnung von Dr. Wichtig. Ich habe Kevin erzählt, das sei ein Sehtest für die Ausbildung. Er war sehr aufgeregt und hat bestanden."] 
            },
            { 
                t: "Brav sortieren", 
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: -10, a: 10, b: -5, 
                r: "Du sitzt 30 Minuten da und sortierst Rot zu Rot. Es ist dumm, aber der Chef sieht dich im Vorbeigehen und nickt: 'Sehen Sie? Der Fokus kehrt zurück!'",
                d: ["Rot zu Rot", "Eine halbe Stunde lang Büroklammern sortiert, weil Dr. Wichtig das für Zen hält. Als er vorbeikam, sah er meinen Fokus zurückkehren. Ich sah 41 rote Klammern."] 
            }
        ]
    },
    {
        id: "cof_ball_1",
        title: "Billiges Werbegeschenk",
        text: "Ein schleimiger Software-Vertreter hat einen Karton mit 'Merch' in der Küche vergessen. Es sind rote Schaumstoff-Bälle mit dem Aufdruck 'Cloud is Future'.",
        opts: [
            { 
                t: "Einen Stressball einstecken", 
                loot: "stressball", 
                next: "path_ball_taken", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Er riecht streng nach Weichmachern, aber er liegt gut in der Hand. Perfekt zum Kneten (oder Werfen), wenn User mal wieder nerven.",
                d: ["Cloud is Future", "In der Küche stand ein Karton mit roten Schaumstoffbällen, Aufdruck 'Cloud is Future'. Einer liegt jetzt neben meiner Tastatur und riecht bis zur Tür."] 
            }
        ]
    },
    {
        id: "cof_ball_2a",
		char: "Dr. Wichtig",
        title: "Synergie-Gespräche",
        reqStory: "path_ball_taken",
        text: "Du drückst 'Espresso'. Neben dir stehen der Chef und der Vertreter von vorhin. Der Vertreter zeigt begeistert auf den roten Ball in deiner Hand: 'Ah! Ich sehe, unsere 'Cloud' ist schon im Einsatz! Wie gefällt sie Ihnen?'",
        opts: [
            { 
                t: "'Das beste Gadget seit Jahren!'", 
				rep: { "Dr. Wichtig": 10 },	
                m: 15, l: 5, a: 15, b: -10,
                r: "Eine krasse Fehleinschätzung. Der Vertreter ist so begeistert, dass er dich in die Ecke drängt und dir 15 Minuten lang die Roadmap für Q4 erklärt. Der Chef nickt stolz, aber deine Ohren bluten und der Kaffee wird kalt.",
                d: ["Die Roadmap für Q4", "Ich habe den roten Ball vor dem Vertreter gelobt. Er hat mich zwischen Kühlschrank und Wand gestellt und mir die Roadmap für das vierte Quartal erklärt. Dr. Wichtig sah zu wie bei einer Einschulung."] 
            },
            { 
                t: "'Ist halt Schaumstoff.'", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Das Lächeln des Vertreters gefriert. 'Äh, ja. High-Tech-Polymer.' Er wendet sich irritiert ab. Das Gespräch stirbt, und du kannst in Ruhe mit deinem Kaffee entkommen.",
                d: ["High-Tech-Polymer", "Der Vertreter wollte hören, wie mir seine 'Cloud' gefällt. 'Ist halt Schaumstoff.' Er sagte 'High-Tech-Polymer', und dann sagte eine Weile keiner mehr etwas."] 
            },
            { 
                t: "Tief inhalieren und den Augenkontakt halten", 
				rep: { "Dr. Wichtig": -10 },	
                m: 5, l: 0, a: 0, b: 20,
                r: "Du hältst den Ball direkt unter deine Nase, atmest tief ein und flüsterst: 'Er riecht nach Weichmachern.' Totenstille. Der Vertreter weicht zurück. Der Chef läuft purpurrot an. 'MÜLLER! BÜRO!'",
                d: ["Er riecht nach Weichmachern", "Den roten Ball unter die Nase gehalten, tief eingeatmet und dem Vertreter dabei in die Augen gesehen. Er ging zwei Schritte zurück. Dr. Wichtig rief 'Müller! Büro!'"] 
            }
        ]
    },
    {
        id: "cof_empty_1",
        title: "Leere Maschine",
        text: "Das Display blinkt hämisch rot: 'ERROR: BEANS EMPTY'. Der Behälter ist staubtrocken. Jemand hat den letzten Tropfen rausgepresst und sich klammheimlich verdrückt, ohne nachzufüllen. Es war garantiert Kevin.",
        opts: [
            { 
                t: "Zettel schreiben: 'WER LEER MACHT, FÜLLT AUF!'", 
                next: "path_empty_note", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du klebst einen passiv-aggressiven Post-it mit drei Ausrufezeichen an die Maschine. Kaffee hast du immer noch keinen.",
                d: ["Drei Ausrufezeichen", "Die Kaffeemaschine war leer, und ich habe einen Zettel drangeklebt: Wer leer macht, füllt auf, mit drei Ausrufezeichen. Kaffee gab es davon keinen."] 
            },
            { 
                t: "Seufzen und die Bohnen auffüllen", 
                next: "path_empty_refill", 
                m: 15, l: -5, a: 5, b: -5, 
                r: "Du schleppst den schweren Sack aus dem Lager. Natürlich bist du hier der Depp für alles. Aber immerhin brühst du dir jetzt den frischesten Kaffee des Tages.",
                d: ["Ein Sack Bohnen", "Den Bohnensack aus dem Lager geholt, weil die Maschine leer war und es wieder keiner gewesen ist. Unterwegs sind mir drei Kollegen begegnet, die alle fragten, ob es gleich Kaffee gibt."] 
            },
            { 
                t: "Wütend gegen das Gehäuse treten", 
                next: "path_empty_kick", 
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 0, a: -10, b: 5, 
                r: "KLONK! Das hat ordentlich gescheppert. Die Maschine bleibt leer, aber dein Fuß tut weh. Der Chef steckt den Kopf aus der Tür: 'Alles im Griff bei Ihnen, Müller?'",
                d: ["Tritt gegen die Maschine", "Die Maschine war leer, also habe ich sie getreten. Sie ist immer noch leer. Dr. Wichtig fragte durch die Tür, ob alles im Griff ist, und ich stand auf einem Bein."] 
            }
        ]
    },
    {
        id: "cof_empty_2a",
        title: "Karma",
        reqStory: "path_empty_refill",
        text: "Als du wieder einmal in die Küche kommst, steht dort die neue Praktikantin. Sie strahlt dich an. 'Oh, warst du das mit dem Auffüllen? Du bist ja lieb! Hier, nimm meinen. Ich hab mir aus Versehen zwei gezogen.' Sie reicht dir einen perfekten Cappuccino.",
        opts: [
            { 
                t: "'Ich traue nur meinem eigenen Sud.'", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du lehnst ab. Sie zuckt mit den Schultern und trinkt beide selbst. Jetzt stehst du da und musst warten, bis die Maschine wieder frei ist. Selbst schuld.",
                d: ["Zwei Cappuccini für eine", "Weil ich {since} die Bohnen aufgefüllt hatte, wollte mir die neue Praktikantin ihren zweiten Cappuccino schenken. Ich habe abgelehnt. Sie hat beide getrunken, und ich stand daneben und wartete auf die Maschine."] 
            },
            { 
                t: "Sie belehren: 'Eigentlich ist das Diebstahl'", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "Ihr Lächeln gefriert. 'Wow. Okay, Boomer.' Sie geht. Den Kaffee hast du - aber deine Seele ist jetzt so schwarz wie er.",
                d: ["Okay, Boomer", "Die Praktikantin wollte mir einen Cappuccino schenken. Ich habe ihr erklärt, dass das streng genommen Diebstahl ist. Den Kaffee hat sie mir hingestellt und ist gegangen."] 
            },
            { 
                t: "Dankbar annehmen", 
                m: 5, l: 0, a: -25, b: 0, 
                r: "Der Kaffee schmeckt nach Gerechtigkeit und Milchschaum.",
                d: ["Mit Milchschaum", "Die neue Praktikantin hat mir einen Cappuccino geschenkt, weil ich {since} die Bohnen aufgefüllt habe. Den Becher habe ich ausgespült und auf den Schreibtisch gestellt, gut sichtbar."] 
            }
        ]
    },
    {
        id: "cof_empty_2b",
        title: "Künstliche Intelligenz?",
        reqStory: "path_empty_kick",
        text: "Das Display flackert nach deinem Tritt, dann ertönt eine blecherne, synthetische Stimme aus dem Lautsprecher: 'AUA. DAS WAR UNHÖFLICH, MÜLLER. ICH MERKE MIR DAS. KEIN KOFFEIN FÜR GEWALTTÄTER.' Der Auslauf verriegelt sich hörbar.",
        opts: [
            { 
                t: "Exorzisten rufen", 
                m: 5, l: 10, a: 0, b: 5, 
                r: "Du meldest ein 'Besessenes Gerät'. Die IT lacht dich aus. Du trinkst heute lieber Tee.",
                d: ["Ein besessenes Gerät", "Die Kaffeemaschine hat mich nach dem Tritt {since} beim Namen genannt und gesperrt. Ich habe ein Ticket geschrieben, 'Besessenes Gerät'. Es kam bei mir selbst an. Heute gibt es Tee."] 
            },
            { 
                t: "Sich bei der Maschine entschuldigen", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "Du flüsterst: 'Sorry, Kaffeemaschine.' Ein Kollege kommt rein und sieht, wie du mit einem Haushaltsgerät redest. Er geht rückwärts wieder raus. Aber die Sperre öffnet sich!",
                d: ["Sorry, Kaffeemaschine", "Die Maschine hatte meinen Tritt nicht vergessen und gab nichts mehr heraus. Ich habe mich entschuldigt, flüsternd. Ein Kollege kam herein und ging rückwärts wieder hinaus. Danach lief der Kaffee."] 
            },
            { 
                t: "Stecker ziehen", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du killst den Strom. 'WIR SEHEN UNS IN DER HÖLL...' bricht die Stimme ab. Nach dem Neustart ist sie wieder dumm und stumm. Aber der Kaffee schmeckt leicht nach Motoröl.",
                d: ["Wir sehen uns in der Höll", "Der Kaffeemaschine den Stecker gezogen, mitten in einer Drohung. Nach dem Neustart weiß sie von nichts. Der Kaffee schmeckt nach Motoröl."] 
            }
        ]
    },
    {
        id: "cof_empty_2c",
        title: "Der Zettelkrieg",
        reqStory: "path_empty_note",
        text: "Du kommst eine Stunde später wieder. Dein Zettel hängt noch da. Aber daneben kleben fünf neue: 'Deine Mudda füllt auf!', 'Schriftart nicht CI-konform!!', 'Papierverschwendung!' und 'Wer das liest ist doof'. Die Maschine ist immer noch leer.",
        opts: [
            { 
                t: "Kapitulieren & zum Bäcker gehen", 
                m: 15, l: 10, a: -5, b: 0, 
                r: "Dieser Ort ist verflucht. Du verlässt das Gebäude und holst dir echten Kaffee. Der Frieden kostet dich 3,50 Euro, ist es aber wert.",
                d: ["Kaffee für 3,50 Euro", "Neben meinem Zettel an der Maschine hingen fünf neue, einer beanstandete die Schriftart. Ich bin zum Bäcker gegangen und habe dort im Stehen getrunken, mit dem Rücken zum Gebäude."] 
            },
            { 
                t: "Alle Zettel wütend abreißen", 
                m: 5, l: -5, a: 20, b: 0, 
                r: "Du knüllst das Papier zusammen und wirfst es in den Müll. Das Problem ist nicht gelöst, aber die Wand ist wieder sauber. Dein Blutdruck ist auf 180.",
                d: ["Die Wand ist sauber", "Fünf fremde Zettel klebten um meinen herum, darunter 'Wer das liest ist doof'. Alle abgerissen, meinen auch. Bohnen sind immer noch keine drin."] 
            },
            { 
                t: "Neuen Zettel: 'GRAMMATIK LERNEN!'", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "Du korrigierst die Fehler der anderen mit rotem Stift. Das ist der Alman-Move des Jahres. Moralisch ein Sieg, nur der Durst bleibt.",
                d: ["Korrektur in Rot", "Die Antworten auf meinen Zettel waren voller Fehler. Ich habe sie mit rotem Stift verbessert und eine Note daruntergeschrieben. Durst habe ich immer noch."] 
            }
        ]
    },
    {
        id: "cof_newbie_1",
        title: "Der Neue",
        text: "Ein junger Typ im Anzug steht verloren vor der Maschine. 'Äh, hallo? Ich bin neu im Controlling. Braucht man hier eine Karte oder ist das kostenlos? Und wo ist die Soja-Milch?'",
        opts: [
            { 
                t: "'Das kostet 5€ pro Tasse. Zahlbar bei mir.'", 
                next: "path_newbie_scam", 
                m: 10, l: 10, a: -10, b: 10, 
                r: "Er wirkt beeindruckt von der Professionalität. 'Oh, Service am Platz? Stark.' Er drückt dir einen 5er in die Hand. 'Quittung später, okay?'",
                d: ["Service am Platz", "Der Neue aus dem Controlling fragte, ob der Kaffee etwas kostet. Fünf Euro, zahlbar bei mir. Er hat bezahlt und will später eine Quittung."] 
            },
            { 
                t: "Starren und knurren",
                m: 5, l: 0, a: 5, b: 0, 
                r: "Er wird bleich, weicht zurück und stolpert fast über den Mülleimer. 'Schon gut! Ich... ich trinke Wasser!' Er rennt weg.",
                d: ["Geknurrt", "Ein junger Mann im Anzug fragte mich an der Maschine nach Soja-Milch. Ich habe nur geknurrt. Er trinkt jetzt Wasser, sagt er, und war weg, bevor er es ganz gesagt hatte."] 
            },
            { 
                t: "Nett sein & erklären", 
                next: "path_newbie_friend", 
                m: 15, l: -5, a: 0, b: -5, 
                r: "Er ist dankbar. 'Cool, danke! Ich heiße Torben. Endlich mal ein nettes Gesicht hier.' Er folgt dir unauffällig zu deinem Platz.",
                d: ["Er heißt Torben", "Dem Neuen im Controlling die Kaffeemaschine erklärt. Er heißt Torben und ging danach hinter mir her, bis zu meinem Platz, mit etwas Abstand."] 
            }
        ]
    },
    {
        id: "cof_newbie_2a",
        title: "Best Friends Forever",
        reqStory: "path_newbie_friend",
        text: "Torben ist da. Einfach da, neben deinem Schreibtisch, mit zwei veganen Smoothies. 'Hey Buddy! Danke nochmal für vorhin. Ich dachte, wir machen zusammen Mittag? Ich wollte mit dir über Synergien zwischen IT und Controlling brainstormen!'",
        opts: [
            { 
                t: "'Ich esse im Serverraum.'", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Torben nickt eifrig. 'Cool! Secret Base! Ich komme mit!' Du musst dich auf der Toilette einschließen, um ihn loszuwerden.",
                d: ["Mittagessen im Serverraum", "Torben wollte mit mir essen, wegen der Synergien. Ich esse im Serverraum, habe ich gesagt. Er kam mit. Die Pause habe ich dann auf der Toilette verbracht, abgeschlossen."] 
            },
            { 
                t: "'Nur wenn du meine Spesen genehmigst.'", 
                m: 10, l: 5, a: -5, b: -10, 
                r: "Er zwinkert. 'Für meinen Mentor? Alles! Ich buche das als 'Team-Building'.' Er redet 60 Minuten ohne Punkt und Komma, aber dein Budget ist sicher.",
                d: ["Mentor mit Budget", "Eine Stunde Mittag mit Torben, der mich für seinen Mentor hält. Gesagt habe ich vier Sätze. Meine Spesen sind genehmigt, gebucht unter 'Team-Building'."] 
            },
            { 
                t: "Ihn zu Chantal schicken", 
                rep: { "Chantal": -10 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Chantal im Marketing sucht noch Freunde.' Torbens Augen leuchten. Er zieht ab. Jetzt hast du Ruhe, aber Chantal wird Rache schwören.",
                d: ["Torben, weitergeleitet", "Torben stand mit zwei veganen Smoothies neben mir, weil ich {since} nett zu ihm war. Ich habe ihn zu Chantal geschickt, sie suche Freunde. Den Smoothie hat er dagelassen."] 
            }
        ]
    },
    {
        id: "cof_newbie_2b",
        title: "Die Quittung",
        reqStory: "path_newbie_scam",
        text: "Torben fängt dich im Flur ab. Er wedelt mit einem Formular. 'Du, wegen der 5 Euro für den Kaffee-Service... ich brauche eine Kostenstelle für die Buchhaltung. Läuft das über 'IT-Infrastruktur' oder 'Externe Dienstleistung'?'",
        opts: [
            { 
                t: "Einen Server-Alarm erfinden", 
                m: 5, l: -5, a: -10, b: 10, 
                r: "Du rufst 'Server-Alarm!' und sprintest weg. Torben ruft hinterher: 'Ich buche es auf Sonstiges!'",
                d: ["Auf Sonstiges gebucht", "Torben brauchte eine Kostenstelle für die fünf Euro, die ich ihm {since} abgenommen habe. Ich habe 'Server-Alarm!' gerufen. Von weitem hörte ich noch, dass er es auf Sonstiges bucht."] 
            },
            { 
                t: "'Das ist eine Schwarzgeld-Kasse für Notfälle.'", 
                m: 5, l: 5, a: 0, b: 20, 
                r: "Torben flüstert: 'Verstehe. Black Ops. Cool.' Er zerreißt das Formular. 'Mein Mund ist versiegelt.' Er hält dich jetzt für einen Geheimagenten.",
                d: ["Black Ops", "Torben fragte nach der Kostenstelle für seinen Fünf-Euro-Kaffee. Schwarzgeld, habe ich gesagt, für Notfälle. Er hat das Formular zerrissen und mir zugezwinkert. Er hält mich für einen Agenten."] 
            },
            { 
                t: "Geld zurückgeben: 'War nur ein Witz.'", 
                m: 2, l: 0, a: 5, b: -5, 
                r: "Er starrt dich verständnislos an. 'Ein Witz? Aber... ich habe das schon im SAP vorerfasst.' Er ist völlig verwirrt und geht, um eine Stornobuchung zu machen.",
                d: ["Bereits vorerfasst", "Torben die fünf Euro zurückgegeben, es sei ein Witz gewesen. Er hatte den Witz schon im SAP. Er macht jetzt eine Stornobuchung."] 
            }
        ]
    },
    {
        id: "cof_worker_1",
        title: "Der Handwerker",
        text: "Ein externer Techniker repariert gerade den Wasserspender. Sein Werkzeugkasten steht offen da. Ein Hammer blitzt dich an.",
        opts: [
            { 
                t: "Smalltalk halten", 
                next: "path_worker_talk", 
                m: 15, l: 5, a: -5, b: 0, 
                r: "Ihr redet über schlechte Bezahlung und dumme Kunden. 'Die da oben haben ja keine Ahnung', sagt er und nickt dir zu. Solidarität unter Arbeitern.",
                d: ["Unter Arbeitern", "Mit dem Techniker am Wasserspender über Kunden geredet. Wir haben beide dieselben. Er hat genickt und mir den Schraubenschlüssel zum Halten gegeben."] 
            },
            { 
                t: "Hammer klauen", 
                loot: "hammer", 
                next: "path_worker_steal", 
                m: 5, l: 5, a: 0, b: 5, 
                r: "Zack, eingesteckt. Ein Hammer ist das ultimative Debugging-Tool für Drucker. Der Techniker dreht sich gerade wieder um.",
                d: ["500 Gramm Hammer", "Am Wasserspender stand ein offener Werkzeugkasten. Der Hammer liegt jetzt in meinem Rucksack, er wiegt mehr, als man denkt. Der Techniker drehte sich um, als ich gerade den Reißverschluss zuhatte."] 
            }
        ]
    },
    {
        id: "cof_worker_2a",
        title: "Vermisstenanzeige",
        reqStory: "path_worker_steal",
        text: "Der Wasserspender-Handwerker kratzt sich am Kopf und wühlt in seiner Kiste. 'Sagen Sie mal... haben Sie meinen 500g Schlosserhammer gesehen? Der lag doch eben noch hier? Ohne den krieg ich die Verkleidung nicht wieder drauf.'",
        opts: [
            { 
                t: "Unschuldig pfeifen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Nö. Vielleicht hat ihn die Putzkolonne?' Der Handwerker flucht und geht zum Wagen, Ersatz holen. Du hast den Hammer, aber ein (sehr kleines) schlechtes Gewissen.",
                d: ["Vielleicht die Putzkolonne", "Der Techniker suchte seinen Hammer. Ich habe gepfiffen und auf die Putzkolonne getippt, mit dem Hammer im Rucksack. Er ist zum Wagen gegangen und hat geflucht."] 
            },
            { 
                t: "Ihn kleinlaut zurückgeben", 
                rem: "hammer",
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du gibst ihn zurück. 'Wollte nur... die Balance prüfen.' Er schnappt ihn dir weg. 'Finger weg, IT-Fuzzi.' Chance vertan.",
                d: ["Nur die Balance geprüft", "Den Hammer zurückgegeben. Ich hätte nur die Balance prüfen wollen, habe ich gesagt. Der Techniker nennt mich jetzt IT-Fuzzi."] 
            },
            { 
                t: "Kevin beschuldigen", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -5, b: -5, 
                r: "'Der Azubi mit der Kappe war da...' Der Handwerker nickt wissend. 'Die Jugend von heute. Die klauen alles.' Er schreibt 'Diebstahl durch Azubi' auf den Rapportzettel. Perfektes Verbrechen.",
                d: ["Der Azubi mit der Kappe", "Der Techniker vermisste den Hammer, den ich {since} eingesteckt habe. Ich habe auf Kevin gezeigt. Es steht jetzt im Rapport, mit Uhrzeit."] 
            }
        ]
    },
    {
        id: "cof_worker_2b",
        title: "Material-Überschuss",
        reqStory: "path_worker_talk",
        text: "Der Wasserspender-Techniker wischt sich die Hände ab. 'Endlich mal normale Leute hier. Sagen Sie mal, ich hab hier noch Reste, die ich nicht mehr buchen kann. Brauchen Sie was für die Werkstatt? Die Firma zahlt's ja.'",
        opts: [
            { 
                t: "Dankend ablehnen", 
                m: 2, l: 0, a: 0, b: 5, 
                r: "'Ich bin versorgt.' Er brummt nur und wirft den Kram in seinen Koffer. 'Mehr für mich.' Du bleibst ehrlich, aber leer.",
                d: ["Ich bin versorgt", "Der Wasserspender-Techniker wollte mir Restmaterial schenken. Ich habe Nein gesagt und ihm beim Einpacken zugesehen. Es war gutes Tape."] 
            },
            { 
                t: "Kabelbinder nehmen", 
                loot: "zip_ties", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Hier, nimm die ganze Packung.' Kabelbinder sind die Währung der IT. Ein guter Tausch.",
                d: ["Eine ganze Packung", "Kabelbinder geschenkt bekommen, eine ungeöffnete Packung, vom Techniker am Wasserspender. Ich habe sie auf dem Rückweg zweimal fallen lassen und jedes Mal alle gezählt."] 
            },
            { 
                t: "Panzertape nehmen", 
                loot: "tape", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Das gute Gaffa. Klebt alles, auch Münder.' Er lacht dreckig. Du hast jetzt Profi-Tape.",
                d: ["Das gute Gaffa", "Der Techniker hat mir eine Rolle Panzertape überlassen. Klebt alles, sagt er, auch Münder. Kurz darauf kam Jürgen in die Küche."] 
            }
        ]
    },
    {
        id: "cof_revolte_1",
        title: "Die Kaffeemaschinen-Revolte",
        text: "Die neue 'Smart-Barista 3000' mit KI-Chip blinkt böse. Auf dem Display steht: 'FEED ME'. Sie weigert sich strikt, die billigen Discounter-Bohnen zu mahlen und zeigt: 'ERROR: TASTE NOT FOUND'. Der Aufstand der Maschinen beginnt im Pausenraum.",
        opts: [
            { 
                t: "Nachgeben & teure Bio-Bohnen kaufen", 
                next: "path_revolte_buy", 
                m: 20, l: -5, a: 10, b: -5, 
                r: "Du rennst zum Hipster-Röster nebenan und investierst 15€ aus eigener Tasche. Der Kaffee schmeckt nach Einhorn-Tränen und Liebe, aber du bist für den Rest des Monats pleite.",
                d: ["Feed me", "Die neue Kaffeemaschine lehnt billige Bohnen ab. Ich war beim Hipster-Röster nebenan und habe fünfzehn Euro gezahlt, privat. Bis zum Monatsende esse ich, was andere übrig lassen."] 
            },
            { 
                t: "Stecker raus, Stecker rein", 
                next: "path_revolte_reboot", 
                m: 5, l: 5, a: 5, b: 0, 
                r: "Die Maschine fährt runter... bootet neu... und zeigt sofort wieder 'FEED ME'. Dazu ertönt ein hämisches 8-Bit-Lachen aus dem Lautsprecher. Sie ist klüger als du.",
                d: ["Ein Lachen in 8 Bit", "Stecker raus, Stecker rein. Die Kaffeemaschine kam wieder hoch, verlangte weiter teure Bohnen und hat dabei gelacht, sehr leise und in 8 Bit."] 
            },
            { 
                t: "Perkussive Wartung mit dem Hammer",
                req: "hammer", 
                next: "path_revolte_hammer", 
                m: 10, l: 0, a: -20, b: 20, 
                r: "BAM! Du schlägst gezielt auf das Gehäuse ein. Das Display hat jetzt einen Riss, aber aus purer Angst spuckt die Maschine sofort schwarzen Kaffee aus.",
                d: ["Wartung mit dem Hammer", "Die Kaffeemaschine wollte erst Bio-Bohnen, dann habe ich ihr den Hammer gezeigt und kurz benutzt. Das Display hat einen Riss. Kaffee kam sofort."] 
            }
        ]
    },
    {
        id: "cof_revolte_2a",
        title: "Maschinen-Liebe",
        reqStory: "path_revolte_hammer",
        text: "Du gehst später an der Maschine vorbei. Sie surrt leise, als sie dich sieht. Auf dem Display erscheint ein Pixel-Herz und der Text: 'MEISTER ERKANNT'. Im Ausgabefach liegt ein einzelner, perfekt verpackter Keks, den sie wohl für dich aufbewahrt hat.",
        opts: [
            { 
                t: "Die Maschine streicheln", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du tätschelst das verbeulte Gehäuse. 'Braves Mädchen.' Sie schnurrt (oder es ist der Lüfter, der schleift). Eine wunderbare, dysfunktionale Freundschaft.",
                d: ["Meister erkannt", "Seit dem Hammer {since} zeigt mir die Kaffeemaschine ein Herz. Ich habe das Gehäuse getätschelt. Sie hat geschnurrt, oder der Lüfter schleift."] 
            },
            { 
                t: "Den Keks triumphierend essen", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Der Keks schmeckt nach Unterwerfung und Schokolade. Die Kollegen starren neidisch, weil sie nur Fehlercodes bekommen. Du hast das Biest gezähmt.",
                d: ["Der Keks im Ausgabefach", "Die Kaffeemaschine hatte einen Keks für mich aufgehoben. Ich habe ihn dort gegessen, vor drei Kollegen, bei denen sie nur Fehlercodes anzeigt."] 
            }
        ]
    },
    {
        id: "cof_revolte_2b",
		char: "Dr. Wichtig",
        title: "Kaffee-Adel",
        reqStory: "path_revolte_buy",
        text: "Seit deiner Bohnen-Spende wirst du behandelt wie ein König. Eine Delegation Kollegen fängt dich ab: 'Das war der beste Stoff seit Jahren! Wir haben gesammelt, damit du Nachschub holst.' Sie halten dir einen Hut voller Kleingeld hin.",
        opts: [
            { 
                t: "Den Ruhm genießen", 
				rep: { "Dr. Wichtig": 2 },	
                m: 5, l: 10, a: -10, b: -5, 
                r: "Du lehnst dich zufrieden an die Anrichte. 'Nur das Beste für mein Team.' Selbst der Chef nickt dir im Vorbeigehen zu. So viel Wohlwollen von oben gab es zuletzt vor Jahren.",
                d: ["Nur das Beste für mein Team", "Wegen meiner Bohnen gab es in der Küche eine Delegation mit einem Hut voll Kleingeld. Ich habe mich an die Anrichte gelehnt und genickt. Dr. Wichtig hat zurückgenickt."] 
            },
            { 
                t: "Trinkgeld für dich behalten", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du nimmst das Geld als 'Bearbeitungsgebühr'. Du bist jetzt der offizielle Dealer für Koffein.",
                d: ["Bearbeitungsgebühr", "Die Kollegen haben Geld gesammelt, damit ich wieder von den teuren Bohnen hole. Es waren 23 Euro in einem Hut. Den Hut habe ich zurückgegeben."] 
            }
        ]
    },
    {
        id: "cof_revolte_2c",
        title: "Root-Zugriff",
        reqStory: "path_revolte_reboot",
        text: "Seit dem harten Neustart verhält sich die Maschine anders. Wenn du 'Espresso' drückst, landest du plötzlich in einem versteckten Admin-Menü. 'DEBUG MODE ACTIVE'. Die Physik des Kaffees liegt in deiner Hand.",
        opts: [
            { 
                t: "Den 'Lachen'-Sound deaktivieren", 
                m: 5, l: 0, a: -10, b: 0, 
                r: "Ruhe kehrt ein. Du programmierst die Maschine so um, dass sie stattdessen jedes Mal 'Hallo Chef' sagt, wenn du kommst.",
                d: ["Hallo Chef", "Im versteckten Menü der Kaffeemaschine das Lachen abgeschaltet. Jetzt sagt sie 'Hallo Chef', wenn ich komme. Dr. Wichtig war kurz nach mir da und hat sich gefreut."] 
            },
            { 
                t: "Alles auf 'Maximum' stellen", 
                m: 10, l: 5, a: -20, b: 0, 
                r: "Du stellst Stärke auf 110% und Temperatur auf 'Kernschmelze'. Was da rauskommt, ist flüssiges Dynamit. Du bist hellwach und glücklich.",
                d: ["Stärke 110 Prozent", "Die Kaffeemaschine hat ein Admin-Menü. Ich habe alles auf Maximum gestellt, auch die Temperatur, und zwei Tassen getrunken. Danach konnte ich die Neonröhren einzeln hören."] 
            }
        ]
    },
    {
        id: "cof_meeting_1",
		char: "Chantal",
        title: "Das Marketing-Meeting",
        text: "Chantal und ihre Crew blockieren die Küche. Sie brainstormen über 'Feel-Good-Management'. Es gibt Smoothies. Du brauchst aber Koffein.",
        opts: [
            { 
                t: "Mitmachen", 
                next: "path_meeting_join", 
                rep: { "Chantal": 15 },
                m: 45, l: 20, a: 10, b: -5, 
                r: "Du musstest 45 Minuten über deine Gefühle reden. Du hast jetzt einen grünen Smoothie und Aggressionen.",
                d: ["45 Minuten Gefühle", "Chantals Meeting blockierte die Küche, also habe ich mitgemacht. Eine Dreiviertelstunde über meine Gefühle geredet. Es sind mehr geworden. Der Smoothie war grün."] 
            },
            { 
                t: "Warten und böse gucken", 
                next: "path_meeting_wait", 
                rep: { "Chantal": -5 },
                m: 15, l: 5, a: 5, b: 0, 
                r: "Sie ignorieren dich komplett. Irgendwann gehen sie. Dein Kaffee schmeckt bitter, aber du hast deinen Willen bekommen.",
                d: ["Böse geguckt", "Chantals Runde stand vor der Kaffeemaschine und trank Smoothies. Ich habe gewartet und geguckt, zwanzig Minuten. Gemerkt hat es keiner."] 
            },
            { 
                t: "Dazwischen drängeln", 
                next: "path_meeting_push", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -5, b: 10, 
                r: "Du hast Chantal den Smoothie umgestoßen. 'Hoppla'. Du hast Kaffee, aber Feinde. Eine grüne Pfütze breitet sich aus.",
                d: ["Eine grüne Pfütze", "Mich durch Chantals Feel-Good-Meeting zur Maschine gedrängt. Dabei ging ihr Smoothie über den Boden und ihre Schuhe. Ich habe 'Hoppla' gesagt und Espresso gedrückt."] 
            }
        ]
    },
    {
        id: "cof_meeting_2a",
		char: "Chantal",
        title: "Die Rechnung",
        reqStory: "path_meeting_push",
        text: "Ein pinker Umschlag liegt auf deinem Tisch. Betreff: 'Schadensersatz Sneaker & Seelischer Schmerz'. Chantal fordert 50€ für die Reinigung ihrer Schuhe, die du 'neulich' mit Smoothie ruiniert hast.",
        opts: [
            { 
                t: "Umschlag schreddern", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: -5, b: 10, 
                r: "Der Schredder frisst das pinke Papier. Chantal wird dich hassen, aber beweisen kann sie nichts. Eskalation akzeptiert.",
                d: ["Der pinke Umschlag", "Chantal verlangt fünfzig Euro für Sneaker und seelischen Schmerz, in einem pinken Umschlag. Der Schredder hat ihn genommen. Die Streifen sehen aus wie von einer Feier."] 
            },
            { 
                t: "Gegenrechnung stellen: 'Arbeitszeit'", 
                rep: { "Chantal": -15 },
                m: 10, l: 5, a: -10, b: 5, 
                r: "Du stellst ihr 150€ für 'IT-Support und psychologische Betreuung' in Rechnung. Patt-Situation. Chantal grüßt dich ab jetzt nicht mehr.",
                d: ["Gegenrechnung", "Auf Chantals Rechnung über fünfzig Euro mit einer über hundertfünfzig geantwortet, für IT-Support und psychologische Betreuung. Im Flur sieht sie jetzt auf ihr Telefon, wenn ich komme. Es ist aus."] 
            },
            { 
                t: "Zahlen und Frieden kaufen", 
                rep: { "Chantal": 10 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du legst 50€ in den Umschlag. Es tut weh, aber der Krieg ist (vielleicht) vorbei. Dein Portemonnaie weint.",
                d: ["Fünfzig Euro für Sneaker", "Chantals Schuhe bezahlt, wegen des Smoothies {since}. Der Umschlag ist jetzt wieder bei ihr. Sie hat 'Danke' gesagt und nachgezählt."] 
            }
        ]
    },
    {
        id: "cof_meeting_2b",
        title: "Der 'Breath-Ambassador'",
        reqStory: "path_meeting_join",
        text: "Da du beim Smoothie-Meeting so 'tolle Energie' gezeigt hast, wurdest du ungefragt zum 'Atem-Botschafter' der IT ernannt. Ein Paket mit Räucherstäbchen liegt auf deinem Platz mit der Notiz: 'Verteile Liebe im Serverraum!'",
        opts: [
            { 
                t: "Alles in den Müll werfen", 
                rep: { "Chantal": -10 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Weg damit. Du willst Admin sein, kein Guru. Chantal fragt später enttäuscht nach deiner Aura.",
                d: ["Kein Guru", "Man hat mich zum Atem-Botschafter der IT ernannt und mir Räucherstäbchen auf den Tisch gelegt. Sie sind im Müll. Chantal hat sich nach meiner Aura erkundigt."] 
            },
            { 
                t: "Die Rolle annehmen", 
                rep: { "Chantal": 15 },
                m: 10, l: 20, a: -10, b: -5, 
                r: "Du zündest ein Stäbchen an. Ab jetzt machst du offiziell 2 Stunden am Tag 'Atmosphären-Pflege'. Der Chef denkt, das sei eine Brandschutz-Übung.",
                d: ["Zwei Stunden Atmosphäre", "Seit dem Smoothie-Meeting bin ich Atem-Botschafter. Ich habe im Serverraum ein Räucherstäbchen angezündet und mich danebengesetzt. Dr. Wichtig hielt es für eine Brandschutzübung und ging leise wieder."] 
            },
            { 
                t: "Paket an Kevin weitergeben", 
                rep: { "Kevin": 5, "Chantal": -5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Hier Kevin, für deine Ausbildung.' Kevin freut sich. Er räuchert jetzt das Lager aus. Und dein Name taucht nirgends auf.",
                d: ["Kevin räuchert", "Die Räucherstäbchen, die mir Chantal als Atem-Botschafter zugeteilt hat, an Kevin weitergegeben, für die Ausbildung. Aus dem Lager kommt jetzt Rauch, der nach Sandelholz riecht."] 
            }
        ]
    },
    {
        id: "cof_meeting_2c",
		char: "Chantal",
        title: "Das Negativ-Beispiel",
        reqStory: "path_meeting_wait",
        text: "Du läufst am Meetingraum vorbei. Chantal hält eine Präsentation über 'Toxische Vibes'. Auf der Leinwand ist ein (heimlich aufgenommenes) Foto von DIR, wie du böse auf die Kaffeemaschine starrst. Untertitel: 'Der Energie-Vampir'.",
        opts: [
            { 
                t: "Reinplatzen und 'Rufmord!' rufen", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du machst eine Szene. Das bestätigt leider genau ihre These. 'Seht ihr? Aggression!', ruft Chantal. Du hast verloren.",
                d: ["Seht ihr? Aggression!", "Chantal zeigte im Meetingraum ein Foto von mir, wie ich die Kaffeemaschine anstarre. Titel: 'Der Energie-Vampir'. Ich bin hineingegangen und laut geworden. Sie hat es gleich in den Vortrag eingebaut."] 
            },
            { 
                t: "Foto machen & als Profilbild nutzen", 
                rep: { "Chantal": 3 },
                m: 5, l: 10, a: -10, b: 5, 
                r: "Du nimmst die Rolle an. Dein neues Teams-Profilbild ist der 'Energie-Vampir'. Die Kollegen finden es lustig. Chantal ist verwirrt.",
                d: ["Der Energie-Vampir", "In Chantals Vortrag über toxische Vibes bin ich das Beispiel, mit Foto. Es ist jetzt mein Profilbild. Drei Kollegen haben gefragt, wer es gemacht hat, das Licht sei gut."] 
            },
            { 
                t: "Sicherung rausdrehen", 
                rep: { "Chantal": -15 },
                m: 10, l: -5, a: -5, b: 0, 
                r: "Zack. Beamer aus. Präsentation beendet. Du gehst pfeifend weiter. Niemand kann beweisen, dass du es warst.",
                d: ["Beamer aus", "Auf der Leinwand im Meetingraum stand ich, vergrößert, böse vor der Kaffeemaschine. Ich habe die Sicherung herausgedreht und bin weitergegangen. Gepfiffen habe ich auch."] 
            }
        ]
    },
    {
        id: "cof_milk_1",
        blockStory: "path_bernd_snitch",
        title: "High Noon in der Küche",
        text: "Kollege Bernd (der Typ, der Fisch in der Mikrowelle warm macht) greift nach der allerletzten Packung H-Milch. Deine Hand landet im selben Moment darauf. Eure Blicke treffen sich. Die Luft knistert. Im Hintergrund spielt leise Western-Musik.",
        opts: [
            { 
                t: "Großzügig sein & den Vortritt lassen", 
                next: "path_milk_yield", 
                m: 2, l: 0, a: 10, b: -5, 
                r: "Du lässt los. Karma-Punkte! Aber dann der Schock: Bernd schüttet den gesamten Liter in seinen Früchtetee. Alles. Bis zum letzten Tropfen. Was für ein Monster.",
                d: ["Ein Liter in den Früchtetee", "Bernd und ich hatten gleichzeitig die Hand an der letzten Milch. Ich habe losgelassen. Er hat den ganzen Liter in seinen Früchtetee gegossen und umgerührt."] 
            },
            { 
                t: "Taktik 'Verbrannte Erde': Packung zerdrücken", 
                next: "path_milk_destroy", 
                m: 2, l: 0, a: -10, b: 10, 
                r: "Du drückst zu. Fest. PLATSCH! Der Karton platzt und ein weißer Tsunami ergießt sich über den Küchenboden. Du schreist: 'WENN ICH SIE NICHT KRIEGE, KRIEGT SIE KEINER!'",
                d: ["Milch für niemanden", "Die letzte Packung Milch, Bernd zog daran und ich auch. Dann habe ich zugedrückt. Bernd hatte Milch in der Brille, ich im Ärmel, der Rest lief unter den Kühlschrank."] 
            },
            { 
                t: "Ein Duell fordern: Schere-Stein-Papier", 
                next: "path_milk_duel", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Stein schlägt Schere. Ein sauberer Sieg! Du nimmst die Trophäe an dich. Bernd zieht geschlagen ab und murmelt etwas von 'Best of Three', aber du hast die Milch schon offen.",
                d: ["Stein schlägt Schere", "Gegen Bernd um die letzte Milch gespielt, Schere, Stein, Papier. Er nimmt immer Schere. Während er noch von Best of Three sprach, hatte ich sie offen."] 
            }
        ]
    },
    {
        id: "cof_milk_2a",
        blockStory: "path_bernd_snitch",
        title: "Die Revanche",
        reqStory: "path_milk_duel",
        text: "Bernd fängt dich am Kopierer ab. Er wirkt unruhig und hält eine Münze in der Hand. 'Das mit der Milch war Glück, Müller. Ich fordere Genugtuung. Kopf oder Zahl um den letzten Keks im Meetingraum?'",
        opts: [
            { 
                t: "Die Wette annehmen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Die Münze fliegt. Du gewinnst wieder. Bernd bricht fast zusammen.",
                d: ["Kopf oder Zahl", "Bernd wollte Genugtuung für die Milch und warf eine Münze um den letzten Keks. Ich habe wieder gewonnen. Er musste sich am Kopierer festhalten."] 
            },
            { 
                t: "'Glück gehört zum Können.'", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Du lässt ihn stehen. Bernd murmelt etwas von 'Angsthase', aber du weißt: Man soll aufhören, wenn man gewinnt.",
                d: ["Angsthase, sagt Bernd", "Am Kopierer forderte Bernd eine Revanche für die Milch {since}. Ich habe ihn mit seiner Münze stehen lassen. Er hat sie noch geworfen, allein, ich hörte sie fallen."] 
            }
        ]
    },
    {
        id: "cof_milk_2b",
        blockStory: "path_bernd_snitch",
        title: "Calcium-Mangel",
        reqStory: "path_milk_yield",
        text: "Du triffst Bernd wieder. Er sieht extrem zufrieden aus und klopft sich auf den Bauch. 'Danke nochmal für die Milch. Mein Tee war heute besonders cremig. Man muss sich auch mal was gönnen, nicht wahr?'",
        opts: [
            { 
                t: "'Pass auf deine Arterien auf.'", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Bernd lacht nur. 'Ich habe Knochen aus Stahl!' Deine Großzügigkeit wird hier eindeutig als Schwäche ausgelegt.",
                d: ["Knochen aus Stahl", "Bernd hat sich für die Milch bedankt und sich dabei auf den Bauch geklopft. Ich habe seine Arterien erwähnt. Er habe Knochen aus Stahl, sagte er."] 
            },
            { 
                t: "'Die war eigentlich abgelaufen...'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Bernds Gesichtsfarbe wechselt zu Grün. 'Was? Warum sagst du das erst jetzt?!' Er rennt Richtung Toilette. Rache ist ein Gericht, das man kalt serviert.",
                d: ["Eigentlich abgelaufen", "Bernd schwärmte von dem Liter Milch, den ich ihm {since} überlassen habe. Ich sagte, der sei wohl abgelaufen gewesen. Er wurde grün und ging sehr zügig in Richtung Toilette."] 
            }
        ]
    },
    {
        id: "cof_milk_2c",
        title: "Das Embargo",
        reqStory: "path_milk_destroy",
        text: "An der Küchentür hängt ein neues Schild (laminiert!): 'Wegen mutwilliger Zerstörung von Molkerei-Produkten ist der Kühlschrank ab sofort videoüberwacht. Gez. Facility Management.' Alle Kollegen müssen jetzt ihre Milch beim Empfang anmelden.",
        opts: [
            { 
                t: "Stolz nicken", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du hast ein Zeichen gesetzt. Es ist zwar unpraktisch für alle, aber niemand wird mehr wagen, dir die Milch wegzunehmen. Respekt durch Angst.",
                d: ["Videoüberwachter Kühlschrank", "Am Kühlschrank hängt ein laminiertes Schild, wegen der Milch {since}. Er wird jetzt gefilmt. Ich habe in die Kamera genickt und mir einen Joghurt genommen."] 
            },
            { 
                t: "'Wer macht denn sowas?'",
                rep: { "Kevin": -5 }, 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Die Kollegen tuscheln. 'Bestimmt der Kevin.' Du nickst eifrig. Sündenböcke sind wichtig für das Betriebsklima.",
                d: ["Bestimmt der Kevin", "Man muss Milch jetzt am Empfang anmelden, weil jemand eine Packung zerdrückt hat. 'Wer macht denn so was', habe ich gesagt. Die Kollegen tippen auf Kevin, und ich habe genickt."] 
            }
        ]
    },
    {
        id: "cof_juergen_1",
        title: "Die Labertasche",
        text: "Jürgen aus dem Vertrieb blockiert die Kaffeemaschine. Er grinst dich breit an: 'Na, Kollege? Auch mal Pause? Du, ich MUSS dir unbedingt von meinem neuen Mähroboter erzählen. Der hat jetzt GPS-gestützten Kantenmodus!'",
        opts: [
            { 
                t: "Noise-Cancelling-Kopfhörer aufsetzen", 
                req: "headphones", 
                next: "path_juergen_nc",
                m: 5, l: 5, a: -10, b: 0, 
                r: "Du setzt die Dinger auf, nickst freundlich und startest norwegischen Black Metal. Jürgen bewegt nur noch stumm den Mund. Himmlische Ruhe.",
                d: ["Black Metal für Jürgen", "Jürgen wollte von seinem Mähroboter erzählen. Ich hatte die Kopfhörer auf und norwegischen Black Metal an. Sein Mund ging noch lange auf und zu."] 
            },
            { 
                t: "Höflich zuhören & innerlich sterben", 
                next: "path_juergen_listen",
                m: 20, l: 10, a: 15, b: 0, 
                r: "20 Minuten später kennst du den Unterschied zwischen Mulch-Keil und Seitenauswurf. Ein Teil deiner Seele hat den Körper verlassen. Jürgen droht: 'Morgen erzähl ich dir von meiner Wärmepumpe!'",
                d: ["Mulch-Keil und Seitenauswurf", "Zwanzig Minuten mit Jürgens Mähroboter. Er kann Kanten, mit GPS. Beim nächsten Mal ist die Wärmepumpe dran, das hat er mir versprochen."] 
            },
            { 
                t: "'OH GOTT, DER SERVER!' schreien und rennen", 
                next: "path_juergen_run",
                m: 2, l: 0, a: 0, b: 5, 
                r: "Du täuschst einen fatalen Systemabsturz vor und sprintest aus der Küche. Freiheit schmeckt auch gut.",
                d: ["Oh Gott, der Server!", "Jürgen setzte in der Küche zu seinem Mähroboter an. Ich habe einen Systemabsturz ausgerufen und bin gerannt. Bis ins Treppenhaus, zur Sicherheit."] 
            }
        ]
    },
    {
        id: "cof_juergen_2a",
        title: "Stummes Gespräch",
        reqStory: "path_juergen_nc",
        text: "Jürgen lehnt an deinem Schreibtisch, und du hast ihn nicht kommen hören. Die Kopfhörer sitzen noch. Er gestikuliert wild und fragt dich offensichtlich etwas. Du hörst absolut nichts außer Double-Bass-Drums.",
        opts: [
            { 
                t: "Einfach 'Daumen hoch' zeigen", 
                m: 5, l: -10, a: 10, b: -5,
                r: "Du grinst und hebst den Daumen. Jürgen strahlt, klopft dir auf die Schulter und geht. 10 Min später kommt eine Mail: 'Danke, dass du am Samstag beim Umzug hilfst!'. Verdammt.",
                d: ["Umzug am Samstag", "Unter den Kopfhörern nicht verstanden, was Jürgen wollte, und den Daumen gehoben. Zehn Minuten später kam seine Mail: Danke, dass ich am Samstag beim Umzug helfe."] 
            },
            { 
                t: "Kopfhörer lüften: 'HÄ?!'", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Du hebst eine Muschel an. Jürgen: '...ob du mal meinen Drucker... ach egal, du bist beschäftigt.' Er zieht ab.",
                d: ["Ach egal", "Jürgen stand mit einem Anliegen an meinem Platz. Ich habe eine Kopfhörermuschel angehoben und 'Hä?' gesagt. Es ging um seinen Drucker, und dann ging es ihm doch zu lange."] 
            },
            { 
                t: "Stumm den Kopf schütteln", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du schüttelst traurig den Kopf. Jürgen wirkt betroffen: 'Oh, das wusste ich nicht. Mein Beileid.' Er geht leise weg. Du hast keine Ahnung, worum es ging, aber es hat funktioniert.",
                d: ["Mein Beileid", "Jürgen fragte etwas, ich hörte nur Schlagzeug und habe den Kopf geschüttelt. Er sprach mir sein Beileid aus und ging auf Zehenspitzen. Wen es getroffen hat, weiß ich nicht."] 
            }
        ]
    },
    {
        id: "cof_juergen_2b",
        title: "Jahresarbeitszahl",
        reqStory: "path_juergen_listen",
        text: "Du wolltest nur schnell Wasser holen. Jürgen lauert schon: 'Ah! Da bist du ja! Ich hatte dir ja die Datenblätter zur Vorlauftemperatur versprochen. Guck mal hier auf meinem Tablet...'",
        opts: [
            { 
                t: "Einen Phantom-Anruf vortäuschen", 
                m: 2, l: 5, a: 0, b: 5, 
                r: "Du hältst dir dein stummes Handy ans Ohr: 'Ja Chef? Sofort!' und rennst weg. Jürgen ruft hinterher: 'Wir reden später über den Pufferspeicher!'",
                d: ["Ja, Chef, sofort", "Jürgen hatte Datenblätter zur Vorlauftemperatur dabei. Ich habe mein stummes Telefon ans Ohr gehalten und mit niemandem gesprochen. Er rief mir nach, der Pufferspeicher laufe nicht weg."] 
            },
            { 
                t: "Seinen Fachfehler korrigieren", 
                m: 30, l: -10, a: 15, b: 0,
                r: "Du wolltest nur kurz klugscheißen. Aber jetzt steckst du in einer 30-minütigen Debatte über Geothermie vs. Luft-Wasser.",
                d: ["Geothermie gegen Luft-Wasser", "Ich habe Jürgen bei seiner Wärmepumpe korrigiert, einen Satz lang. Daraus wurde eine halbe Stunde. Das Wasser, das ich holen wollte, habe ich vergessen."] 
            },
            { 
                t: "Sich tot stellen", 
                m: 10, l: 10, a: 10, b: 0, 
                r: "Du starrst durch ihn hindurch. Jürgen redet 10 Minuten am Stück, merkt dann, dass du nicht blinzelst, und geht irritiert. 'Ich schick dir das PDF...'",
                d: ["Tot gestellt", "Bei Jürgens Wärmepumpe habe ich durch ihn hindurchgesehen und nicht geblinzelt. Er brauchte zehn Minuten, um es zu merken. Das PDF kommt per Mail."] 
            }
        ]
    },
    {
        id: "cof_juergen_2c",
        title: "Kaffee-Service",
        reqStory: "path_juergen_run",
        text: "Jürgen steht an deinem Platz und stellt einen dampfenden Becher ab. 'Hier. Du bist ja vorhin so schnell weg wegen dem Server-Crash. Armer Kerl. Zucker, keine Milch, wie du es magst.'",
        opts: [
            { 
                t: "'Ich hab meinen eigenen Treibstoff.'", 
                rem: "energy",
                m: 5, l: -20, a: 0, b: 0,
                r: "Du ziehst die Dose aus der Tasche. *ZISCH*. 'Das ist mein Treibstoff.' Du ext das Ding in drei Zügen. Jürgen weicht erschrocken zurück: 'Okay, okay, ganz ruhig...' Er verschwindet, bevor dein Herzrasen einsetzt.",
                d: ["In drei Zügen", "Jürgen brachte mir Kaffee an den Platz, wegen des Server-Crashs, den es nicht gab. Ich habe stattdessen eine Dose Energy geleert, in drei Zügen, und ihn dabei angesehen. Er ist gegangen. Mein Herz nicht, das hüpft noch."] 
            },
            { 
                t: "Dankbar annehmen & trinken", 
                m: 15, l: -5, a: -10, b: 0, 
                r: "Der Kaffee weckt deine Lebensgeister. Leider setzt sich Jürgen auf deinen Schreibtisch: 'Also, wo war ich... genau, der Mähroboter!' Du hörst zu, weil du in seiner Schuld stehst.",
                d: ["Zucker, keine Milch", "Jürgen hat mir Kaffee gebracht, genau wie ich ihn trinke. Dann hat er sich auf meinen Schreibtisch gesetzt. Der Mähroboter hat jetzt auch einen Namen."] 
            },
            { 
                t: "'Was willst du?'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Jürgen lacht: 'Nur nett sein! Mensch, ihr ITler seid immer so paranoid.' Er geht kopfschüttelnd. Der Kaffee schmeckt nach Schuldgefühlen, ist aber lecker.",
                d: ["Nur nett sein", "Jürgen stellte mir einen Kaffee hin, und ich habe gefragt, was er will. Nichts, sagte er und ging kopfschüttelnd. Er war gut, der Kaffee."] 
            }
        ]
    },
    {
        id: "cof_loot_1",
        title: "Reparatur-Set",
        text: "Der Hausmeister hat Material liegen lassen. Es ist unbeaufsichtigt. Ein seltener Anblick in diesem Büro.",
        opts: [
            { 
                t: "Panzertape nehmen", 
                loot: "tape", 
                next: "path_loot_tape", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Eine fast volle Rolle Gaffa. Kann man immer brauchen. Du lässt sie schnell verschwinden.",
                d: ["Eine Rolle Gaffa", "Egon hatte sein Material in der Küche stehen lassen. Die Rolle Panzertape ist fast voll und passt genau in die Jackentasche, wenn man die Jacke zuhält."] 
            },
            { 
                t: "Kabelbinder nehmen", 
                loot: "zip_ties", 
                next: "path_loot_zip_egon", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Ein Bündel Kabelbinder. Praktisch. Die schwarze Sorte, UV-beständig. Ein guter Fang.",
                d: ["Kabelbinder, UV-beständig", "In der Küche lag ein Bündel Kabelbinder herum, die schwarzen. Es liegt nicht mehr dort. Egon war nirgends zu sehen, ich habe in beide Richtungen geschaut."] 
            }
        ]
    },
    {
        id: "cof_loot_2a",
		char: "Egon",
        title: "Die Suche nach dem Gold",
        reqStory: "path_loot_tape",
        text: "Egon kommt fluchend in die Küche. 'Hömma! Hast du mein Gaffa gesehen? Der Mülleimerdeckel ist abgerissen und ich muss das tapen! Das war die gute Rolle!'",
        opts: [
            { 
                t: "Tipp geben: 'Nimm Kaugummi.'",
                rep: { "Egon": -5 }, 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Egon hebt eine Braue. 'Kaugummi? Bin ich MacGyver?' Er schüttelt den Kopf über die 'Büro-Hengste' und geht.",
                d: ["Nimm Kaugummi", "Egon suchte sein Gaffa für den Mülleimerdeckel. Ich habe ihm zu Kaugummi geraten, mit dem Tape in der Tasche. Er hat 'Büro-Hengste' gesagt."] 
            },
            { 
                t: "'Nö, keine Ahnung.'",
                rep: { "Egon": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Egon tritt gegen den Mülleimer. 'Verdammte Diebe hier! Alles muss man anketten!' Er zieht wütend ab.",
                d: ["Alles muss man anketten", "Egon hat nach seiner guten Rolle Tape gefragt, ich habe Nein gesagt. Er hat gegen den Mülleimer getreten. Der hat jetzt auch keinen Boden mehr."] 
            },
            { 
                t: "Ihn ehrlich abgeben", 
                rem: "tape",
                rep: { "Egon": 5 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du ziehst die Rolle aus der Tasche. 'Wollte sie nur... aufheben.' Egon reißt sie dir aus der Hand. 'Ja ja. Finger weg.'",
                d: ["Finger weg", "Egon sein Panzertape wiedergegeben. Ich hätte es nur aufheben wollen. Er hat es mir aus der Hand gerissen und 'Ja ja' gesagt."] 
            }
        ]
    },
    {
        id: "cof_loot_2b",
		char: "Egon",
        title: "Haltlos",
        reqStory: "path_loot_zip_egon",
        text: "Der Spülmaschinenschlauch hat sich gelöst. Egon kniet davor. 'Mir fehlen meine Kabelbinder! Ich hatte doch ein ganzes Bündel! Jetzt muss ich das festhalten, bis der Kleber trocknet (30 Minuten).'",
        opts: [
            { 
                t: "Mitleid heucheln & gehen", 
                rep: { "Egon": -2 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "'Viel Erfolg, Egon!' Du lässt ihn leiden. Du brauchst die Binder dringender für dein Kabelmanagement am Platz.",
                d: ["Viel Erfolg, Egon", "Egon kniete vor der Spülmaschine und hielt einen Schlauch fest, dreißig Minuten lang, weil ihm Kabelbinder fehlten. Ich habe ihm Erfolg gewünscht. Mein Platz ist jetzt sehr ordentlich verkabelt."] 
            },
            { 
                t: "Binder spenden", 
                rem: "zip_ties",
                rep: { "Egon": 10 }, 
                m: 10, l: -5, a: -10, b: 0, 
                r: "Du gibst ihm die Binder zurück. 'Oh, danke Jung! Du rettest meinen Rücken.' Egon schuldet dir was.",
                d: ["Du rettest meinen Rücken", "Egon die Kabelbinder zurückgebracht, als er gerade einen Spülmaschinenschlauch mit der Hand zuhielt. Er hat 'Jung' zu mir gesagt und nicht gefragt, woher ich sie habe."] 
            },
            { 
                t: "'Hast du kein Tape?'",
                rep: { "Egon": -5 }, 
                m: 5, l: 5, a: -5, b: 0, 
                r: "'Tape hält da nicht bei der Hitze, du Experte!' Er ist genervt. Du hast deinen Spaß und deine Kabelbinder.",
                d: ["Tape hält da nicht", "Egon lag wegen fehlender Kabelbinder vor der Spülmaschine. Ich fragte, ob er kein Tape hat. Das halte die Hitze nicht aus, du Experte, sagte er. Die Binder waren in meiner Tasche."] 
            }
        ]
    },
    {
        id: "cof_table_1",
        title: "Wackelnder Tisch",
        text: "Der Stehtisch in der Küche wackelt extrem. Der Kaffee schwappt fast über. Es ist dieser eine Millimeter, der dich in den Wahnsinn treibt.",
        opts: [
            { 
                t: "Die Schrauben brachial festziehen", 
                req: "screw", 
                next: "path_table_screw", 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du drehst die Schrauben so fest in den Boden, dass das Metall knirscht. Der Tisch bewegt sich keinen Mikrometer mehr. Er ist jetzt eins mit dem Fundament.",
                d: ["Eins mit dem Fundament", "Der Stehtisch in der Küche hat gewackelt. Ich habe die Schrauben nachgezogen, bis das Metall geknirscht hat, und dann noch eine halbe Umdrehung."] 
            },
            { 
                t: "Bierdeckel drunter", 
                next: "path_table_coaster", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Der Klassiker. Ein alter Bierdeckel ('Gasthof zur Post') unter das Bein geklemmt. Ruhe ist.",
                d: ["Gasthof zur Post", "Unter den wackelnden Stehtisch einen Bierdeckel geschoben, Gasthof zur Post. Ich habe eine volle Tasse daraufgestellt und zugesehen, wie nichts passiert."] 
            },
            { 
                t: "Tischbein abtreten", 
                req: "hammer", 
                next: "path_table_kick", 
                m: 5, l: 0, a: -20, b: 20, 
                r: "Du holst mit dem Hammer aus. KRACH! Das Bein knickt weg, der Tisch stürzt ein. 'So. Jetzt wackelt nix mehr', sagst du zufrieden.",
                d: ["Jetzt wackelt nichts mehr", "Der Tisch in der Küche wackelte um einen Millimeter. Ich hatte den Hammer dabei. Er liegt jetzt, der Tisch, und wackelt nicht."] 
            }
        ]
    },
    {
        id: "cof_table_2a",
		char: "Egon",
        title: "Für die Ewigkeit",
        reqStory: "path_table_screw",
        text: "Der Hausmeister steht rot anlaufend und schwitzend am Tisch. Er zerrt mit beiden Händen daran. 'Wer hat das Ding festgeschweißt?! Ich muss hier wischen! Das bewegt sich keinen Millimeter!'",
        opts: [
            { 
                t: "'Das war Qualitätsarbeit.'", 
                rep: { "Egon": -5 },
                m: 5, l: -5, a: -5, b: 0, 
                r: "Egon starrt dich an. 'Du hast durch den Estrich in die Fußbodenheizung gebohrt!' Ups. Aber hey, der Tisch steht stabil.",
                d: ["Durch den Estrich", "Egon wollte unter dem Tisch wischen und bekam ihn nicht vom Fleck. Das sei Qualitätsarbeit, habe ich gesagt. Dann hat er die Fußbodenheizung erwähnt."] 
            },
            { 
                t: "Die Flucht ergreifen", 
                rep: { "Egon": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du pfeifst unschuldig und gehst. Im Rücken hörst du schon, wie Egon eine Brechstange ansetzt. Der Tisch gewinnt.",
                d: ["Mit der Brechstange", "Egon zerrte an dem Tisch, den ich {since} festgeschraubt habe. Ich bin pfeifend gegangen. Hinter mir hörte ich eine Brechstange, dann Egon, dann wieder die Brechstange."] 
            }
        ]
    },
    {
        id: "cof_table_2b",
		char: "Kevin",
        title: "Low-Rider",
        reqStory: "path_table_coaster",
        text: "Der Bierdeckel ist weg. Dafür ist der Tisch jetzt nur noch 60cm hoch. Kevin steht stolz daneben, eine Säge in der Hand. 'Der Deckel hat genervt. Hab einfach die anderen drei Beine abgesägt. Jetzt wackelt nix mehr!'",
        opts: [
            { 
                t: "Ihn fragen: 'Und wenn er wieder wackelt?'", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Kevin überlegt kurz. 'Dann säge ich weiter.' Du realisierst: In einer Woche essen wir vom Boden.",
                d: ["Dann säge ich weiter", "Kevin hat dem Küchentisch die drei anderen Beine abgesägt, weil ihn mein Bierdeckel gestört hat. Der Tisch ist jetzt sechzig Zentimeter hoch. Ich habe gefragt, was er macht, wenn er wieder wackelt. Weitersägen."] 
            },
            { 
                t: "Ihn loben: 'Genial!'", 
                rep: { "Kevin": 5 },
                m: 5, l: 10, a: -10, b: 0, 
                r: "Kevin strahlt. Ihr trinkt jetzt Kaffee im Hocken. Es sieht aus wie im Kindergarten, ist aber ergonomisch mal was anderes.",
                d: ["Kaffee im Hocken", "Der Küchentisch reicht mir seit heute bis zum Knie. Kevin hat gesägt, ich habe ihn gelobt, und dann haben wir im Hocken Kaffee getrunken. Aufstehen ging nur mit Festhalten."] 
            }
        ]
    },
    {
        id: "cof_table_2c",
		char: "Chantal",
        title: "Das Mahnmal",
        reqStory: "path_table_kick",
        text: "Der zerstörte Tisch liegt immer noch da. Aber jetzt ist rotes Absperrband drumherum. Ein Schild von Chantal steht davor: 'DECONSTRUCTED WORKSPACE – Eine Installation über den Zusammenbruch der Leistungsgesellschaft.'",
        opts: [
            { 
                t: "Dagegen treten", 
                rep: { "Chantal": -5 },
                m: 5, l: -5, a: -10, b: 15, 
                r: "Du trittst gegen den Schrotthaufen. Es scheppert. Die Umstehenden applaudieren. 'So mutig! So radikal!' Die Welt ist verrückt.",
                d: ["So mutig! So radikal!", "Um den Tisch, den ich {since} umgelegt habe, spannt sich jetzt Absperrband, mit Schild. Es ist eine Installation. Ich habe dagegengetreten, und die Leute haben geklatscht."] 
            },
            { 
                t: "Als Künstler ausgeben", 
                rep: { "Chantal": 10 },
                m: 10, l: 20, a: -10, b: 10, 
                r: "Du stellst dich daneben und nickst tiefsinnig. 'Ja, der Hammer symbolisierte den digitalen Wandel.' Chantal macht Fotos für LinkedIn. Du bist jetzt ein Visionär.",
                d: ["Visionär mit Hammer", "Aus dem kaputten Küchentisch hat Chantal ein Kunstwerk gemacht. Ich habe mich danebengestellt und gesagt, der Hammer stehe für den digitalen Wandel. Auf LinkedIn sind schon Fotos."] 
            }
        ]
    },
    {
        id: "cof_sticky_1",
        title: "Die verklebte Taste",
        text: "Katastrophe! Die überlebenswichtige 'Doppelter Espresso'-Taste klebt fest. Ein brauner, sirupartiger Rand verrät: Jemand hat hier Süßkram verschüttet. Der Knopf rührt sich keinen Millimeter.",
        opts: [
            { 
                t: "Chirurgischer Eingriff mit dem Schraubendreher", 
                req: "screw", 
                next: "path_sticky_fixed",
                m: 5, l: 0, a: -5, b: 0, 
                r: "Mit der Präzision eines Uhrmachers hebelst du die Taste raus, kratzt den 'Zucker-Beton' weg und setzt sie wieder ein. *Klick*. Ein wunderschönes Geräusch.",
                d: ["Zuckerbeton", "Die Taste für den doppelten Espresso klebte fest. Ich habe sie mit dem Schraubendreher herausgehebelt und eine Viertelstunde lang Sirup abgekratzt. Danach habe ich sie nur so gedrückt, wegen des Geräuschs."] 
            },
            { 
                t: "Einfach draufhauen", 
                next: "path_sticky_broken",
                m: 2, l: 0, a: -5, b: 10, 
                r: "BAM! KNACK! Die Taste bricht ab und fliegt in hohem Bogen unter den Kühlschrank. Ups. Jetzt gibt es nur noch die Wahl zwischen 'Heißes Wasser' und 'Systemfehler'.",
                d: ["Unter dem Kühlschrank", "Der doppelte Espresso klemmte, ich habe draufgehauen. Die Taste liegt jetzt unter dem Kühlschrank. Die Maschine bietet noch zwei Dinge an, heißes Wasser und Systemfehler."] 
            },
            { 
                t: "Aufgeben & Tee trinken", 
                next: "path_sticky_tea",
                m: 2, l: -5, a: 0, b: 0, 
                r: "Du resignierst und nimmst einen Beutel Pfefferminztee. Er schmeckt nach Niederlage und Zahnpasta.",
                d: ["Pfefferminz", "Espresso-Taste verklebt, aufgegeben, Pfefferminztee getrunken. Er schmeckte wie Zähneputzen bei fremden Leuten."] 
            }
        ]
    },
    {
        id: "cof_sticky_2a",
        title: "Der Wartungs-Stau",
        reqStory: "path_sticky_fixed",
        text: "Da du als Einziger die Maschine repariert hast, giltst du jetzt als 'Kaffee-Beauftragter'. Eine Schlange von Kollegen steht vor deinem Büro. 'Kannst du mal gucken? Die Milch schäumt nicht rechtsdrehend!'",
        opts: [
            { 
                t: "Schild aufstellen: 'IT, nicht Café!'", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "Du schickst alle weg. Sie murren, aber du hast deine Ruhe.",
                d: ["IT, nicht Café", "Weil ich die Taste repariert habe, standen die Kollegen vor meiner Tür an. Einem schäumte die Milch in die falsche Richtung. Ich habe ein Schild gemalt und die Tür zugemacht."] 
            },
            { 
                t: "Service gegen Gebühr anbieten", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "Du verlangst Schokolade für jede Reparatur. Dein Schreibtisch ist jetzt ein Süßwarenladen.",
                d: ["Bezahlung in Schokolade", "Ich bin jetzt für die Kaffeemaschine zuständig und nehme Schokolade dafür. In der zweiten Schublade ist kein Platz mehr für den Locher."] 
            }
        ]
    },
    {
        id: "cof_sticky_2b",
        title: "Die Sabotage-Ermittlung",
        reqStory: "path_sticky_broken",
        text: "Ein Aushang hängt an der Maschine: 'Wegen Vandalismus (abgebrochene Taste) gibt es nur noch Filterkaffee aus der Kanne.' Die Stimmung im Büro ist aggressiv. Alle suchen den Täter.",
        opts: [
            { 
                t: "Kevin beschuldigen", 
                rep: { "Kevin": -5 },
                m: 5, l: 0, a: 0, b: -5, 
                r: "Es ist immer Kevin. Er muss jetzt den Filterkaffee kochen. Dein Gewissen zwickt kurz, aber der Espresso war das Opfer wert.",
                d: ["Filterkaffee von Kevin", "Seit die Espresso-Taste fehlt, gibt es Kaffee aus der Kanne, und alle suchen den Täter. Ich habe Kevin genannt. Er kocht jetzt die Kanne. Sie ist gar nicht schlecht."] 
            },
            { 
                t: "Laut mitschimpfen: 'Unfassbar!'", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du mischt dich unter das Volk und wetterst gegen 'diese Chaoten'. Niemand verdächtigt dich. Die Tarnung ist perfekt.",
                d: ["Diese Chaoten", "Am Aushang wegen der abgebrochenen Taste standen acht Leute und schimpften. Ich habe mitgeschimpft, lauter als die anderen. Einer hat mir recht gegeben und auf die Schulter geklopft."] 
            }
        ]
    },
    {
        id: "cof_sticky_2c",
		char: "Gabi",
        title: "Der Teetrinker",
        reqStory: "path_sticky_tea",
        text: "Du wirst mit deiner Teetasse gesehen. Das Gerücht verbreitet sich: 'Müller trinkt keinen Kaffee mehr. Ist er krank? Burnout? Oder schwanger?' Die Kollegen behandeln dich seither auffällig vorsichtig.",
        opts: [
            { 
                t: "'Die Taste war nur kaputt.'", 
                rep: { "Gabi": -2 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "'Achso.' Der Zauber ist vorbei. Gabi nimmt die Kekse wieder mit. Die Realität ist hart.",
                d: ["Die Kekse gehen wieder", "Weil ich {since} Tee getrunken habe, hielten mich alle für krank. Ich habe erklärt, dass nur die Taste klemmte. Gabi hat 'Achso' gesagt und die Kekse wieder mitgenommen."] 
            },
            { 
                t: "Das Gerücht nutzen", 
                rep: { "Gabi": 5 },
                m: 10, l: 10, a: -10, b: 0, 
                r: "Du hustest leise und schaust leidend. Gabi bringt dir Kekse. 'Für die Nerven.' Es lebt sich gut als angeblicher Invalide.",
                d: ["Kekse für die Nerven", "Man glaubt hier, ich sei krank, wegen einer Tasse Pfefferminztee. Ich habe ein wenig gehustet. Gabi brachte Kekse, die mit Marmelade."] 
            }
        ]
    },
    {
        id: "cof_hack_1",
        title: "Der Service-Port",
        text: "Du entdeckst an der Rückseite der Kaffeemaschine einen USB-Wartungsport. Das Display zeigt 'INSERT SERVICE KEY'. Es ist verlockend. Sehr verlockend.",
        opts: [
            { 
                t: "Den USB-Stick anstöpseln und das Script laden", 
                req: "usb_stick", 
                next: "path_hack_root", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "HACK SUCCESS! Du hast den 'Developer Mode' aktiviert. Der Kaffee läuft jetzt doppelt so schnell und ist kostenlos. Du fühlst dich wie Neo in der Matrix.",
                d: ["Developer Mode", "Die Kaffeemaschine hat hinten einen USB-Anschluss. Ich hatte zufällig den passenden Stick dabei. Der Kaffee läuft jetzt doppelt so schnell und kostet nichts."] 
            },
            { 
                t: "Den Konami-Code probieren", 
                next: "path_hack_glitch", 
                m: 5, l: 0, a: -5, b: 5, 
                r: "Oben, Oben, Unten, Unten, Links, Rechts... Das Display flackert wild. Es piept dreimal laut. Du hoffst, dass das ein 'Cheat Code' war und keine Selbstzerstörung.",
                d: ["Oben, oben, unten, unten", "An der Rückseite der Kaffeemaschine den Konami-Code eingegeben, mit zwei Fingern und viel Hoffnung. Sie hat dreimal gepiept. Ich bin dann an meinen Platz gegangen."] 
            }
        ]
    },
    {
        id: "cof_hack_2a",
        title: "God Mode",
        reqStory: "path_hack_root",
        text: "Seit deinem Hack begrüßt dich die Maschine mit 'HELLO ADMIN' und spielt eine 8-Bit-Melodie. Der Chef steht daneben und starrt auf sein Display, das nur 'PLEASE INSERT COIN' anzeigt. Er schaut misstrauisch zu deinem randvollen Gratis-Becher.",
        opts: [
            { 
                t: "'Man muss die Maschine nur streicheln.'", 
                m: 5, l: 5, a: -5, b: 10, 
                r: "Der Chef streichelt die Maschine. Nichts passiert. Er fühlt sich veräppelt. Du grinst in deinen Kaffee. Das war es wert.",
                d: ["Man muss sie streicheln", "Mir gibt die Maschine Gratiskaffee mit Melodie, Dr. Wichtig verlangt sie eine Münze ab. Ich habe ihm geraten, sie zu streicheln. Er hat es getan, mit beiden Händen."] 
            },
            { 
                t: "'Das ist ein Firmware-Bug!'", 
                m: 10, l: 0, a: 10, b: 0, 
                r: "'Wirklich? Kümmern Sie sich drum, Müller!' Er geht. Puh. Du behältst deine Privilegien, musst jetzt aber so tun, als würdest du arbeiten.",
                d: ["Firmware-Bug", "Dr. Wichtig sah meinen vollen Becher und sein leeres Display. Ein Firmware-Bug, habe ich gesagt. Jetzt soll ich mich darum kümmern und stehe mit dem Schraubendreher in der Hand vor einer Maschine, die funktioniert."] 
            }
        ]
    },
    {
        id: "cof_hack_2b",
        title: "Die Sprachbarriere",
        reqStory: "path_hack_glitch",
        text: "Deine Tastenkombination hat offenbar die Spracheinstellungen verändert. Das Menü ist jetzt komplett auf Mandarin. Eine Schlange verzweifelter Kollegen steht davor. Kevin hat aus Versehen 'Heißes Wasser mit Zitrone' statt 'Kakao' gezogen.",
        opts: [
            { 
                t: "Google Translate App nutzen", 
                m: 5, l: -5, a: 0, b: -5, 
                r: "Du hältst dein Handy davor und rettest den Tag. Du bist der Held, obwohl du das Problem verursacht hast. Das ist wahres IT-Consulting.",
                d: ["Mandarin für Anfänger", "Seit meiner Tastenkombination {since} spricht die Kaffeemaschine Mandarin. Ich habe mein Telefon davorgehalten und übersetzt, für eine ganze Schlange. Kevin hatte da schon heißes Wasser mit Zitrone getrunken."] 
            },
            { 
                t: "'Das ist ein Cyber-Angriff aus China!'", 
                m: 5, l: 5, a: -20, b: 10, 
                r: "Panik bricht aus. Der Chef will das Internetkabel ziehen. Du hast vielleicht etwas übertrieben, aber niemand verdächtigt dich.",
                d: ["Angriff aus China", "Das Menü der Kaffeemaschine ist auf Mandarin, und ich habe 'Cyber-Angriff' gesagt. Dr. Wichtig wollte sofort das Internetkabel ziehen. Er hat es zum Glück nicht gefunden."] 
            }
        ]
    },
    {
        id: "cof_chewing_1",
        title: "Die akustische Folter",
        text: "Kollegin Sabine steht direkt neben dir. In der Hand: Ein knackiger, saftiger Granny Smith. Sie beißt hinein. *KNACK*. Dann kaut sie. Mit weit offenem Mund. *SCHMATZ... SCHMATZ... SCHLÜRF*. Es klingt, als würde jemand Gummistiefel in einen Eimer Mayonnaise tauchen.",
        opts: [
            { 
                t: "Sofort Noise-Cancelling aktivieren", 
                req: "headphones", 
                next: "path_chewing_nc", 
                m: 2, l: 5, a: -10, b: 0, 
                r: "Klick. Die Welt verstummt. Sabine bewegt den Kiefer wie ein Wiederkäuer und sagt offensichtlich etwas zu dir, aber du hörst nur noch sanftes Meeresrauschen. Du nickst einfach freundlich und lächelst.",
                d: ["Meeresrauschen", "Sabine aß neben mir einen Apfel, mit offenem Mund. Ich habe die Kopfhörer aufgesetzt und genickt. Sie hat dabei irgendetwas gesagt, und ich habe wohl auch dazu genickt."] 
            },
            { 
                t: "Den Stressball fast zerquetschen", 
                req: "stressball", 
                next: "path_chewing_ball", 
                m: 10, l: 0, a: -5, b: 0, 
                r: "Du kanalisiert deinen gesamten Hass in den roten Schaumstoffball. Deine Knöchel treten weiß hervor. Der Ball wimmert leise unter dem Druck. Sabine kaut unbeeindruckt weiter.",
                d: ["Der Ball hat gewimmert", "Sabine und ein Granny Smith, eine Armlänge entfernt. Ich hatte den Stressball in der Hand. Beim letzten Bissen war er noch halb so groß."] 
            },
            { 
                t: "Passiv-aggressiver Kommentar", 
                next: "path_chewing_rude",
                m: 5, l: 0, a: 10, b: 5, 
                r: "Du fragst laut: 'Sag mal, hast du ein Mikrofon verschluckt oder übst du für einen Horrorfilm?' Sabine erstarrt mit vollem Mund. Tödliches Schweigen. Die Stimmung ist im Keller.",
                d: ["Ein Mikrofon verschluckt?", "Ich habe Sabine gefragt, ob sie beim Apfelessen für einen Horrorfilm übt. Sie hörte auf zu kauen und sah mich an. Der Bissen war noch drin."] 
            }
        ]
    },
    {
        id: "cof_chewing_2a",
        title: "Das blinde Nicken",
        reqStory: "path_chewing_nc",
        text: "Später am Tag kommt Sabine freudestrahlend zu dir. 'Super, dass du das machst! Ich habe allen gesagt, dass du dich freiwillig gemeldet hast, den Kühlschrank abzutauen. Du hast ja vorhin in der Küche so nett genickt!'",
        opts: [
            { 
                t: "Das Missverständnis aufklären", 
                m: 5, l: 0, a: 5, b: 5, 
                r: "Sabine bricht in Tränen aus. 'Und ich dachte, du wärst hilfsbereit!' Jetzt bist du der Arsch der Abteilung, obwohl du nur Musik hören wolltest.",
                d: ["Doch nicht freiwillig", "Offenbar habe ich mich {since} mit Kopfhörern zum Abtauen des Kühlschranks gemeldet. Ich habe Sabine das Missverständnis erklärt. Sie hat geweint, vor allen, und jemand hat ihr ein Taschentuch gereicht und mich dabei angesehen."] 
            },
            { 
                t: "Zähneknirschend putzen", 
                m: 15, l: -5, a: 10, b: -10, 
                r: "Du taust das Eisfach ab. Es ist kalt, nass und eklig. Merke: Niemals nicken, wenn man nichts hört.",
                d: ["Eisfach", "Ich habe den Kühlschrank abgetaut, weil ich beim Musikhören genickt habe. Ganz hinten im Eis war eine Pizza aus einer Zeit, in der noch ein anderer Name auf dem Klingelschild stand."] 
            }
        ]
    },
    {
        id: "cof_chewing_2b",
        title: "Materialermüdung",
        reqStory: "path_chewing_ball",
        text: "Du findest rote Krümel in deiner Tasche. Dein Stressball hat Sabines Kaugeräusche nur knapp überlebt: Er ist aufgeplatzt und hat seinen schaumstoffartigen Inhalt zur Hälfte über deinem Laptop verteilt.",
        opts: [
            { 
                t: "Versuchen zu kleben", 
                req: "tape", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du wickelst Panzertape um den Rest. Er sieht jetzt aus wie eine rote Kartoffel, die einen Unfall hatte. Funktioniert kaum noch.",
                d: ["Eine rote Kartoffel", "Mein Stressball ist an Sabines Apfel geplatzt. Ich habe die Hälfte wiedergefunden und mit Panzertape umwickelt. Man kann ihn noch drücken, er drückt nur nicht mehr zurück."] 
            },
            { 
                t: "Eine kleine Trauerfeier am Mülleimer abhalten", 
                rem: "stressball",
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du wirfst die Reste in den Müll. Er ist als Held gestorben. Ruhe in Frieden, kleiner Ball.",
                d: ["Ruhe in Frieden, kleiner Ball", "Den geplatzten Stressball beigesetzt, im Mülleimer am Drucker. Kevin kam vorbei und hat die Kappe abgenommen."] 
            },
            { 
                t: "Die Reste einfach wegpusten", 
                m: 3, l: 5, a: 5, b: 0, 
                r: "Du pustest die Schaumstoffkrümel vom Laptop. Eine kleine rote Wolke segelt durchs Großraumbüro, ein Krümel landet in Sabines Kaffee. Sie kaut unbeeindruckt weiter.",
                d: ["Ein Krümel in Sabines Kaffee", "Der Laptop war voll roter Schaumstoffkrümel, also habe ich gepustet. Es gab eine kleine Wolke. Sabine hat etwas davon mitgetrunken und weitergekaut."] 
            }
        ]
    },
    {
        id: "cof_chewing_2c",
        title: "Der Obst-Krieg",
        reqStory: "path_chewing_rude",
        text: "Sabine hat Rache geschworen. Seit deinem Kommentar isst sie demonstrativ nur noch weiche Sachen, wenn du da bist – starrt dich dabei aber böse an. Heute liegt eine Banane auf deiner Tastatur. Eine Drohung?",
        opts: [
            { 
                t: "Demonstrativ die Banane essen", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Du schälst die Banane und isst sie, ohne den Augenkontakt zu brechen. Sabine ist verwirrt und zieht sich zurück. Sieg.",
                d: ["Mit Blickkontakt", "Auf meiner Tastatur lag eine Banane von Sabine. Ich habe sie gegessen und Sabine dabei angesehen, bis zum letzten Stück. Sie ist zuerst gegangen."] 
            },
            { 
                t: "Angst bekommen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Wer weiß, wo diese Banane war? Du fasst sie nur mit einem Tuch an und entsorgst sie. Der psychologische Krieg hat begonnen.",
                d: ["Eine Banane, ungeklärt", "Heute lag eine Banane auf meiner Tastatur. Sabine sagt nichts dazu. Ich habe sie mit einem Tuch angefasst und in einem fremden Mülleimer entsorgt."] 
            }
        ]
    },
    {
        id: "cof_gossip_1",
        title: "Tratsch am Wasserspender",
        text: "Du hörst Frau Gräte flüstern: 'Der Chef war gestern im Seminar 'Positive Leadership'. Er flippt jetzt total aus, wenn jemand das Wort 'Problem' sagt. Er will nur noch 'Herausforderung' hören. Wer 'Problem' sagt, kriegt sofort die Kündigungsandrohung.'",
        opts: [
            { 
                t: "Ins Gespräch einsteigen", 
                next: "path_gossip_caught", 
				rep: { "Dr. Wichtig": -2 },	
                m: 10, l: 5, a: -15, b: 10,
                r: "Du nickst eifrig und lästerst mit. Plötzlich räuspert sich jemand hinter dir. Der Chef starrt dich an, tippt auf seine Uhr und notiert sich deinen Namen. Die Gruppe löst sich panisch auf.",
                d: ["Mitgelästert", "Am Wasserspender wurde über das Seminar von Dr. Wichtig geredet, und ich habe mitgeredet. Dann hat sich hinter mir jemand geräuspert. Er hat sich meinen Namen aufgeschrieben, obwohl er ihn kennt."] 
            },
            { 
                t: "Ignorieren und Kaffee holen", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du stellst die Ohren auf Durchzug. 'Nicht mein Zirkus, nicht meine Affen.' Du nimmst deinen Becher und gehst wortlos zurück an den Platz. Sicher ist sicher.",
                d: ["Nicht mein Zirkus", "Frau Gräte flüsterte am Wasserspender, wer 'Problem' sage, fliege. Ich habe meinen Becher genommen und bin gegangen. Auf dem ganzen Weg zum Platz habe ich an kein anderes Wort gedacht."] 
            }
        ]
    },
    {
        id: "cof_gossip_2a",
		char: "Dr. Wichtig",
        title: "Das Mindset-Verhör",
        reqStory: "path_gossip_caught",
        text: "Der Chef zitiert dich in sein Büro. Er lächelt gequält. 'Müller, ich habe Sie vorhin in der Küche gehört. Ich möchte sichergehen, dass wir 'aligned' sind. Wie läuft das aktuelle Projekt? Gibt es... Schwierigkeiten?' Er wartet lauernd auf ein bestimmtes Wort.",
        opts: [
            { 
                t: "'Eine fantastische Growth-Opportunity!'", 
				rep: { "Dr. Wichtig": 2 },	
                m: 5, l: 10, a: -5, b: 0, 
                r: "Der Chef wirkt kurz verwirrt, nickt dann aber anerkennend. 'Wow. Das ist ja noch positiver als mein Coach. Weiter so!' Er macht sich eine Notiz: 'Müller = Visionär'.",
                d: ["Growth-Opportunity", "Dr. Wichtig wollte ein bestimmtes Wort von mir hören, um böse werden zu können. Ich habe 'Growth-Opportunity' gesagt. In seinem Notizbuch steht jetzt 'Müller = Visionär'."] 
            },
            { 
                t: "'Ja, wir haben ein riesiges Problem.'", 
				rep: { "Dr. Wichtig": -10 },	
                m: 5, l: 0, a: 10, b: 20, 
                r: "Das Dauerlächeln bekommt Risse. 'PROBLEM?! Wir haben keine Probleme! Wir haben nur Dornen im Auge des Erfolgs!' Er hält dir einen 20-minütigen Vortrag über Positivität. Du hast jetzt Kopfschmerzen.",
                d: ["Dornen im Auge des Erfolgs", "Auf die Frage, wie es läuft, habe ich 'Problem' gesagt. Dr. Wichtig hat zwanzig Minuten über Positivität gesprochen. Gegen Ende hat er geschrien."] 
            },
            { 
                t: "'Nur spannende Herausforderungen!'", 
				rep: { "Dr. Wichtig": 5 },	
                m: 10, l: 5, a: -10, b: -10, 
                r: "Der Chef atmet erleichtert aus. 'Exzellent! Das ist der Spirit! Here, take a cookie.' Er wirft dir einen einzeln verpackten Keks zu. Du bist sicher.",
                d: ["Here, take a cookie", "Im Büro von Dr. Wichtig war das Wort 'Problem' verboten. Ich habe 'spannende Herausforderungen' gesagt. Er hat mir einen Keks zugeworfen, einzeln verpackt, und ich habe ihn gefangen."] 
            }
        ]
    },
    {
        id: "cof_chef_title",
        title: "Titel-Kämpfe in der Kantine",
        text: "Du hörst lautes Geschrei aus der Küche. Der Kantinen-Chef fuchtelt wild mit einer Schöpfkelle herum: 'Ich bin doch kein schnöder KOCH! Ich bin *Senior Nutrition Artist* und *Food Experience Manager*! Wer mich noch einmal 'Koch' nennt, kriegt versalzene Suppe bis zur Rente!'",
        opts: [
            { 
                t: "'Herr Koch? Die Suppe ist kalt!'", 
                m: 5, l: 0, a: 10, b: 5, 
                r: "Die Kelle verharrt mitten in der Bewegung. Er wendet sich langsam um, und sein Blick wird schmal und sehr persönlich. Die schwarze Liste der Kantine ist nirgends dokumentiert, aber ab heute stehst du darauf. Dein nächstes Schnitzel wird Schuhsohlen-Qualität haben.",
                d: ["Die Suppe ist kalt, Herr Koch", "Der Kantinenchef heißt jetzt 'Senior Nutrition Artist'. Ich habe 'Herr Koch' gesagt. Er hat sich sehr langsam umgedreht. Mein Schnitzel darf ich mir in Zukunft selbst klopfen, nehme ich an."] 
            },
            { 
                t: "'Guten Morgen, Maestro!'", 
                m: 10, l: 5, a: -5, b: 0, 
                r: "Er hält inne, rückt seine Mütze zurecht und lächelt geschmeichelt. 'Endlich jemand mit Kultur!' Du bekommst heute eine extra große Portion Pudding.",
                d: ["Maestro", "In der Küche schrie jemand, er sei kein Koch. Ich habe 'Guten Morgen, Maestro' gesagt. Der Pudding war heute doppelt so groß wie sonst."] 
            },
            { 
                t: "Amüsiert grinsend zuhören", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Nutrition Artist'... soso. Wenn er ein Künstler ist, warum schmeckt die Bolognese dann immer nach Pappe? Du behältst den Gedanken lieber für dich.",
                d: ["Nutrition Artist", "Der Kantinenchef hat mit der Schöpfkelle erklärt, dass er ein Künstler ist. Ich habe zugehört, gegrinst und an die Bolognese gedacht."] 
            }
        ]
    },
    {
        id: "cof_premium_hack_1",
        title: "Der 'Gold' Modus",
        text: "Du stehst vor der Maschine. Dein Magen knurrt. Auf dem Display steht: 'PREMIUM RÖSTUNG - NUR FÜR VORSTAND (Karte erforderlich)'. Für das Fußvolk gibt es nur 'Wasser mit brauner Farbe' für 2,50€.",
        opts: [
            { 
                t: "Wild Tasten drücken", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "ERROR 404. Die Maschine sperrt sich für 5 Minuten. Du starrst auf den Ladebalken. Toll gemacht.",
                d: ["Fünf Minuten gesperrt", "Den Vorstandskaffee gibt es nur mit Karte. Ich habe alle Tasten gleichzeitig gedrückt. Danach stand ich fünf Minuten vor einem Ladebalken, und hinter mir standen vier Leute."] 
            },
            { 
                t: "Zähneknirschend 2,50€ bezahlen", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du wirfst das Geld ein. Der Kaffee schmeckt nach verbrannten Reifen und Niederlage.",
                d: ["2,50 Euro für braune Farbe", "Kaffee aus der neuen Maschine, der für das Fußvolk. Er kostet zwei Euro fünfzig und schmeckt nach Reifen."] 
            },
            { 
                t: "Espresso + Sensor zuhalten",
                next: "path_premium_audit",
                m: 5, l: 10, a: -15, b: 5, 
                r: "Die Maschine piept leise. Das Display zeigt: 'WELCOME MASTER'. Goldene Flüssigkeit fließt in deine Tasse. Es ist der beste Kaffee deines Lebens. Gratis.",
                d: ["Welcome Master", "Wenn man Espresso drückt und dabei den Sensor zuhält, hält die Maschine einen für den Vorstand. Ich weiß jetzt, was die da oben trinken. Ich habe die Tasse mit dem Finger ausgewischt."] 
            },
            { 
                t: "Mit Hammer 'bezahlen'", 
                req: "hammer", 
                next: "path_premium_broken",
                m: 5, l: 0, a: -10, b: 20, 
                r: "KLONG! Du schlägst gegen den Münzschlitz. Das Gehäuse verbeult, aber eine 50-Cent-Münze fällt raus. Kaffee gibt es keinen, aber du hast Gewinn gemacht.",
                d: ["Fünfzig Cent Gewinn", "Mit dem Hammer am Münzschlitz bezahlt. Kaffee kam keiner, aber ein Fünfzig-Cent-Stück fiel heraus. So gut hat hier noch keine Investition abgeschnitten."] 
            }
        ]
    },
    {
        id: "cof_premium_hack_2a",
        title: "Die Abrechnung",
        reqStory: "path_premium_audit",
        text: "Eine Rundmail vom Controlling: 'Achtung! Wir haben eine Differenz im Premium-Kaffee-Bestand. 1 Tasse fehlt. Der Verbrauch wird ab sofort mit den Sicherheitskameras abgeglichen.'",
        opts: [
            { 
                t: "'Die Maschine hat geleckt!'", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du antwortest 'Reply All'. 'Habe gesehen, wie Kaffeewasser ausgelaufen ist. Technik informieren!' Alle danken dir für deine Wachsamkeit. Genius.",
                d: ["Die Maschine hat geleckt", "Dem Controlling fehlt eine Tasse Vorstandskaffee. Ich habe allen geantwortet, die Maschine sei undicht. Es kamen drei Dankesmails, eine davon mit Dr. Wichtig in Kopie."] 
            },
            { 
                t: "Nervös schwitzen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du hoffst einfach, dass die Kameraauflösung zu schlecht war. Der Kaffee war es wert, aber du traust dich heute nicht mehr in die Küche.",
                d: ["Eine Tasse fehlt", "Controlling vergleicht den Kaffeebestand mit den Kameras. Ich war heute nicht mehr in der Küche. Einmal bin ich bis zur Tür gekommen."] 
            }
        ]
    },
    {
        id: "cof_premium_hack_2b",
		char: "Egon",
        title: "Vandalismus-Alarm",
        reqStory: "path_premium_broken",
        text: "Der Hausmeister steht vor der verbeulten Maschine. Er hält ein Phantombild hoch, das verdächtig nach dir aussieht (aber mit Schnurrbart). 'Wer auch immer das war... ich finde ihn. Niemand verbeult meine Lady.'",
        opts: [
            { 
                t: "Die Schuld auf den Spediteur schieben", 
                rep: { "Egon": 2 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Das war doch schon bei der Lieferung so, Egon!' Egon kratzt sich am Kopf. 'Stimmt... die Kartons sahen übel aus.' Verdacht abgewendet.",
                d: ["War schon bei der Lieferung so", "Egon zeigt in der Küche ein Phantombild herum, das mir ähnlich sieht, mit Schnurrbart. Ich habe ihm die Spedition genannt. Er fand auch, dass die Kartons übel ausgesehen haben."] 
            },
            { 
                t: "Sich unauffällig verdrücken", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du gehst rückwärts aus dem Raum. Das mit den 50 Cent erzählst du lieber niemandem.",
                d: ["Rückwärts aus dem Raum", "Wegen der Delle in der Kaffeemaschine sucht Egon einen Mann, der aussieht wie ich. 'Niemand verbeult meine Lady', hat er gesagt. Die fünfzig Cent sind noch in meiner Hosentasche und klimpern."] 
            }
        ]
    },
    {
        id: "cof_iot_fail_1",
        title: "Das gefährliche IoT-Upgrade",
        text: "Du traust deinen Augen nicht: Jemand hat einen billigen 'Smart Plug' (Marke 'China-Export') zwischen Steckdose und Kaffeemaschine gebastelt. Das Gehäuse schmilzt bereits, es funkt blau und riecht beißend nach verbranntem Weichmacher. Brandgefahr Stufe Rot.",
        opts: [
            { 
                t: "Sofort den Stecker ziehen", 
                next: "path_iot_sabotage", 
                m: 10, l: -10, a: 10, b: 0, 
                r: "ZACK! Funkenregen. Du hast das Gebäude gerettet. Da stürmt der Marketing-Chef mit knallrotem Kopf rein: 'MEIN PROTOTYP! Ich habe wochenlang an der Blockchain-basierten 'Coffee-Cloud' gearbeitet! Sie Maschinenstürmer!'",
                d: ["Die Coffee-Cloud", "Zwischen Kaffeemaschine und Wand hing ein Smart Plug, der schon schmolz. Ich habe ihn herausgerissen. Es war der Prototyp des Marketing-Chefs, sechs Wochen Arbeit, irgendwas mit Blockchain. Er hat mich 'Maschinenstürmer' genannt."] 
            },
            { 
                t: "Abwarten & Cola trinken", 
                next: "path_iot_fire", 
                m: 5, l: 10, a: -10, b: 5, 
                r: "Nicht deine Hardware, nicht dein Feuer. Du öffnest zischend eine Cola und schaust zu. POFF! Eine Stichflamme. Dann springt die Sprinkleranlage an und verwandelt den Flur in ein Feuchtbiotop.",
                d: ["Cola am Feuchtbiotop", "An der Kaffeemaschine funkte es blau. Ich habe mir eine Cola aufgemacht und gewartet, wem das gehört. Dann kam die Stichflamme, dann das Wasser von der Decke. Die Cola war danach verdünnt."] 
            }
        ]
    },
    {
        id: "cof_iot_fail_2a",
        title: "Der Crypto-Krieg",
        reqStory: "path_iot_sabotage",
        text: "Der Marketing-Chef hat eine offizielle Beschwerde eingereicht. Er fordert Schadensersatz für den 'entgangenen Gewinn' seines geplanten 'Coffee-Coin' ICOs, den du durch das Ziehen des Steckers verhindert hast.",
        opts: [
            { 
                t: "Egon einschalten", 
                rep: { "Egon": 5 },
                m: 10, l: -5, a: -10, b: 10, 
                r: "Du petzt beim Hausmeister. Egon stürmt mit dem Bolzenschneider ins Marketing-Büro. 'Keine Fremdgeräte!' Das Schreien hört man bis in den 3. Stock.",
                d: ["Keine Fremdgeräte!", "Der Marketing-Chef verlangt Geld für eine Kaffeewährung, die es nie gab. Ich habe Egon Bescheid gesagt. Er ist mit dem Bolzenschneider hochgegangen, und man hat ihn bis in den dritten Stock gehört."] 
            },
            { 
                t: "Ihm die VDE-Vorschrift vorlesen", 
                m: 5, l: -5, a: 10, b: 5, 
                r: "Du zitierst Paragrafen über Brandschutz. Er schläft nach 2 Minuten ein. Die Beschwerde wird fallengelassen wegen 'Langeweile'.",
                d: ["Vorgelesen, VDE", "Ich habe dem Marketing-Chef die Brandschutzvorschrift vorgelesen, bis er eingeschlafen ist. Es dauerte zwei Minuten. Die Beschwerde wegen seines Coffee-Coins ist vom Tisch, und ich habe leise die Tür zugemacht."] 
            }
        ]
    },
    {
        id: "cof_iot_fail_2b",
        title: "Das Feuchtbiotop",
        reqStory: "path_iot_fire",
        text: "Die Feuerwehr ist weg, aber die Küche steht unter Wasser. Der Marketing-Chef steht heulend vor seinem verkohlten Smart-Plug. 'Warum hat niemand was gesagt?!'",
        opts: [
            { 
                t: "'Ist das diese Liquid-Cooling?'", 
                m: 5, l: 0, a: -5, b: 10, 
                r: "Böser Witz. Aber er musste sein. Der Marketing-Chef hasst dich jetzt, aber die IT-Abteilung feiert dich als Legende.",
                d: ["Liquid Cooling", "Die Küche stand unter Wasser, und der Marketing-Chef hielt seinen verkohlten Stecker in der Hand. Ich habe gefragt, ob das dieses Liquid Cooling ist. In der IT hängt der Satz jetzt an der Wand."] 
            },
            { 
                t: "Schultern zucken: 'War im Meeting'", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Die perfekte Ausrede. Dass du mit Cola daneben standst, steht in keinem Protokoll. Du bleibst trocken.",
                d: ["War im Meeting", "'Warum hat niemand was gesagt', fragte der Marketing-Chef, bis zu den Knöcheln im Wasser. Ich war im Meeting, habe ich gesagt. Die leere Coladose stand hinter ihm auf der Anrichte."] 
            }
        ]
    },
{
        id: "cof_descaling_1",
        title: "Kalk-Infarkt",
        text: "Die Kaffeemaschine blinkt in aggressivem Rot: 'SYSTEM VERKALKT - BITTE REINIGEN'. Der Kaffee tröpfelt nur noch im Sekundentakt wie eine undichte Dachrinne in die Tasse. Die Pumpe ächzt hörbar.",
        opts: [
            { 
                t: "Schild 'DEFEKT' drankleben & verschwinden", 
                next: "path_descale_fake", 
                m: 2, l: 10, a: -5, b: 0, 
                r: "Du klebst einen Zettel über das Display und machst dich schnell aus dem Staub. Die Kollegen seufzen enttäuscht und schlurfen zurück an die Arbeit. Du hast das Problem zwar nicht gelöst, aber erfolgreich delegiert.",
                d: ["Ein Schild, auf dem 'Defekt' steht", "Die Kaffeemaschine wollte entkalkt werden. Ich habe ein Schild über das Display geklebt und bin gegangen. Auf dem Flur kamen mir schon zwei mit leeren Tassen entgegen."] 
            },
            { 
                t: "Den Reinigungsvorgang heldenhaft starten", 
                next: "path_descale_hero", 
                m: 10, l: -10, a: 20, b: -10, 
                r: "Du drückst den Knopf. Ein fataler Fehler. Das Display zeigt: 'Reinigung läuft... Restzeit: 45 Minuten'. Hinter dir bildet sich sofort eine wütende Schlange. 'Toll, Müller! Jetzt kriegt keiner mehr was!' Du wirst ausgebuht.",
                d: ["45 Minuten Restzeit", "Heute habe ich den Knopf zum Entkalken gedrückt. Er lässt sich nicht zurücknehmen. Ich stand eine Dreiviertelstunde vor der Schlange und wurde in Abständen ausgebuht."] 
            },
            { 
                t: "Ignorieren & tröpfeln lassen", 
                next: "path_descale_ignore", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du starrst stoisch auf den Auslauf. Tropf... Tropf... Nach 5 Minuten hast du eine halbe Tasse lauwarme, kalkhaltige Brühe. Sie schmeckt nach Elend, aber sie enthält Koffein.",
                d: ["Tropf", "Die Maschine ist verkalkt und gibt einen Tropfen pro Sekunde. Ich hatte Zeit. Nach fünf Minuten war die Tasse halb voll und lauwarm, und ich habe sie ausgetrunken."] 
            }
        ]
    },
    {
        id: "cof_descaling_2a",
        title: "Säure-Attentat",
        reqStory: "path_descale_hero",
        text: "Die Entkalkung ist durch, aber irgendwas stimmt nicht. Der erste Kollege, der sich einen Kaffee zieht, spuckt ihn quer durch den Raum. 'BAH! Das schmeckt nach Batteriesäure! Wer hat nicht gespült?!'",
        opts: [
            { 
                t: "Unschuldig pfeifen", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du schaust weg. 'Bestimmt ein Software-Fehler.' Der Kollege spült seinen Mund am Wasserspender aus. Knapp war's.",
                d: ["Bestimmt ein Software-Fehler", "Nach dem Entkalken fehlte noch das Spülen. Der erste Kollege hat den Kaffee quer durch die Küche gespuckt. Ich tippte auf die Software."] 
            },
            { 
                t: "'Das ist die neue Citrus-Röstung.'", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Der Kollege probiert noch mal vorsichtig. 'Echt? Hm... erfrischend im Abgang.' Du hast gerade einen widerlichen Trend gesetzt.",
                d: ["Citrus-Röstung", "Der Kaffee schmeckte nach Entkalker, und ich habe es eine neue Citrus-Röstung genannt. Zwei haben nachgenommen. Einer fragte, ob es die auch als Pads gibt."] 
            }
        ]
    },
    {
        id: "cof_descaling_2b",
		char: "Egon",
        title: "Egon deckt auf",
        reqStory: "path_descale_fake",
        text: "Hausmeister Egon wedelt mit deinem 'DEFEKT'-Zettel durch den Flur. 'Welcher Scherzkeks war das? Die Maschine wollte nur entkalkt werden! Ich bin doch nicht euer Kindermädchen!' Er sucht den Schuldigen.",
        opts: [
            { 
                t: "Kevin beschuldigen", 
                rep: { "Kevin": -5, "Egon": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Der Azubi war zuletzt in der Küche.' Egon nickt grimmig und stapft Richtung Azubi-Büro. Dein Gewissen ist schwarz, aber rein.",
                d: ["Der Azubi war zuletzt da", "Egon ist mit meinem Defekt-Zettel durch den Flur gelaufen und hat den Schreiber gesucht. Ich habe Kevin gesagt. Die Handschrift hat Egon zum Glück nur von weitem verglichen."] 
            },
            { 
                t: "Sich stellen: 'Ich wollte nichts kaputt machen'", 
                rep: { "Egon": 2 },
                m: 5, l: -5, a: 5, b: -5, 
                r: "Egon schnaubt. 'Typisch Schreibtischtäter. Zwei linke Hände.' Aber er beruhigt sich. Du darfst weiterleben.",
                d: ["Zwei linke Hände", "Ich habe Egon gestanden, dass das Defekt-Schild von mir war. 'Typisch Schreibtischtäter', sagte er und hat mir dann doch gezeigt, wie man entkalkt. Man muss danach spülen."] 
            }
        ]
    },
    {
        id: "cof_descaling_2c",
        title: "Innere Werte",
        reqStory: "path_descale_ignore",
        text: "Dein Magen grummelt seltsam. Du hast das Gefühl, einen halben Ziegelstein verschluckt zu haben. Offenbar war in dem 'Kaffee' mehr Kalk als Wasser.",
        opts: [
            { 
                t: "'Das ist gut für die Knochen.'", 
                m: 2, l: 5, a: 5, b: 0, 
                r: "Mineralstoffe sind wichtig. Du redest dir ein, dass du dich gesund ernährst. Der Schmerz ist nur Schwäche, die den Körper verlässt.",
                d: ["Gut für die Knochen", "Seit dem Kaffee {since} liegt etwas in meinem Magen, das sich anfühlt wie ein halber Ziegelstein. Kalzium, sage ich mir. Beim Hinsetzen klackt es."] 
            },
            { 
                t: "Literweise Wasser trinken", 
                m: 5, l: 15, a: 0, b: 0, 
                r: "Du versuchst, das Sediment aus deinem Körper zu spülen. Du verbringst den Rest des Nachmittags auf der Toilette. Produktivität: 0.",
                d: ["Drei Liter Wasser", "Den Kalk aus der Kaffeemaschine wollte ich wieder ausspülen, mit sehr viel Wasser. Ich kenne jetzt jede Fliese auf der Toilette. Zwei sitzen locker."] 
            }
        ]
    },
    {
        id: "cof_spill_1",
        title: "Die braune Gefahr",
        text: "Ein See aus klebrigem, kaltem Kaffee breitet sich vor der Maschine aus. Der Täter ist längst über alle Berge. Es ist eine rutschige Todesfalle, die nur darauf wartet, das nächste Opfer zu fordern.",
        opts: [
            { 
                t: "Großen Schritt drüber machen", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Mit einem olympreifen Satz springst du über die Lache. Nicht dein Dreck, nicht dein Problem. Soll die Nachtschicht doch Schlittschuh laufen.",
                d: ["Weitsprung", "Vor der Kaffeemaschine lag ein See. Ich bin mit Anlauf hinübergesprungen und auf der anderen Seite stehen geblieben, als wäre nichts. Der See ist noch da."] 
            },
            { 
                t: "Heldenhaft zum Lappen greifen & wischen", 
                next: "path_spill_clean", 
				rep: { "Dr. Wichtig": -5 },	
                m: 10, l: -10, a: 15, b: 10, 
                r: "Du kniest am Boden und wischst. In dem Moment biegt der Chef um die Ecke. 'Herrgott, Müller! Können Sie nicht mal eine Tasse halten? Das ist ja peinlich!' Er steigt über deine Hand und geht kopfschüttelnd. Du kochst vor Wut.",
                d: ["Auf den Knien", "Ich habe fremden Kaffee vom Boden gewischt, und genau da kam Dr. Wichtig. Ob ich nicht einmal eine Tasse halten könne. Er ist über meine Hand gestiegen."] 
            },
            { 
                t: "Warnschild basteln & aufstellen", 
                next: "path_spill_warn", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Du kritzelst 'VORSICHT: TÖDLICH' auf einen Zettel, stellst ihn auf und gehst. Kurz darauf hörst du hinter dir ein lautes Schlittern, gefolgt von Fluchen. Tja, wer lesen kann, ist klar im Vorteil.",
                d: ["Vorsicht: tödlich", "Vor die Kaffeepfütze habe ich ein Schild gestellt, 'Vorsicht: tödlich'. Ich war noch nicht am Aufzug, da hörte ich jemanden rutschen. Es war ein langes Rutschen."] 
            }
        ]
    },
    {
        id: "cof_spill_2a",
        title: "Die Schnabeltasse",
        reqStory: "path_spill_clean",
        text: "Auf deinem Schreibtisch steht ein Paket vom Chef. Inhalt: Ein bunter Kinder-Trinkbecher mit Deckel und Saugstutzen. Notiz: 'Damit die Teppiche sauber bleiben. Safety First!'.",
        opts: [
            { 
                t: "In den Müll werfen", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Das Ding fliegt mit Wucht in den Papierkorb. Du bist doch kein Kleinkind.",
                d: ["Safety First", "Dr. Wichtig hat mir eine Schnabeltasse schicken lassen, damit die Teppiche sauber bleiben. Ich habe sie in den Papierkorb geworfen, mit Schwung. Sie ist wieder herausgesprungen."] 
            },
            { 
                t: "Tasse aus Trotz benutzen", 
                m: 5, l: -5, a: 10, b: -10, 
                r: "Du trinkst demonstrativ aus der Schnabeltasse. Die Kollegen kichern hinter vorgehaltener Hand. Es ist extrem peinlich, aber hey: Der Kaffee bleibt heiß. Deine Wut wächst mit jedem Schluck.",
                d: ["Aus der Schnabeltasse", "Die Kindertasse von Dr. Wichtig benutze ich jetzt, aus Trotz. Der Kaffee bleibt darin erstaunlich lange heiß. Beim Trinken gluckst sie, und dann ist es im ganzen Büro still."] 
            }
        ]
    },
    {
        id: "cof_spill_2b",
		char: "Chantal",
        title: "Der Arbeitsunfall",
        reqStory: "path_spill_warn",
        text: "Chantal humpelt mit bandagiertem Knöchel an dir vorbei. Sie wedelt wütend mit deinem Zettel. 'Das Schild war viel zu klein! Ich werde das als Arbeitsunfall melden wegen mangelnder Sicherheitskennzeichnung!'",
        opts: [
            { 
                t: "Juristisch wehren: 'DIN-Norm erfüllt'",
                rep: { "Chantal": -10 }, 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du musst ihr 10 Minuten lang erklären, dass die Schriftgröße lesbar war. Sie rauscht beleidigt ab.",
                d: ["Schriftgröße nach DIN", "Chantal hat sich vor der Kaffeemaschine den Knöchel verstaucht und gibt meinem Schild die Schuld. Es sei zu klein gewesen. Ich habe zehn Minuten über Lesbarkeit gesprochen. Sie konnte nicht weglaufen."] 
            },
            { 
                t: "Mitfühlen und die Schokolade opfern", 
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du gibst ihr einen Riegel aus deiner Schublade. Sie beruhigt sich sofort. 'Na gut. Aber nächstes Mal machst du Neon-Farbe dran, okay?' Problem gelöst.",
                d: ["Nächstes Mal Neon", "Chantal humpelt, seit sie an meinem Warnschild vorbeigerutscht ist. Ich habe ihr einen Schokoriegel gegeben. Sie wünscht sich beim nächsten Mal Neonfarbe."] 
            }
        ]
    },
    {
        id: "cof_elster_fight_1",
		char: "Frau Elster",
        title: "Streit um den Kühlschrank",
        text: "Frau Elster wirft dein Essen weg! 'Das stinkt nach Erdnüsse!', keift sie. Du stellst sie zur Rede.",
        opts: [
            { 
                t: "Klein beigeben", 
                next: "path_elster_police",
                rep: { "Frau Elster": 2 }, 
                m: 5, l: 0, a: 10, b: -5, 
                r: "Du entschuldigst dich kleinlaut. Sie rückt ihre Brille zurecht, schnaubt: 'Man muss eben an die Gemeinschaft denken!' und rauscht ab. Der Streit ist vorbei, dein Essen aber auch.",
                d: ["An die Gemeinschaft denken", "Frau Elster hat mein Mittagessen weggeworfen, wegen Erdnüssen. Ich habe mich dafür entschuldigt. Es lag obenauf, noch in der Dose, und die Dose habe ich mir später geholt."] 
            },
            { 
                t: "'DAS WAR MEIN MITTAG!'", 
                next: "path_elster_allergy", 
                rep: { "Frau Elster": -5 },
                m: 10, l: 0, a: -10, b: 10, 
                r: "Sie schreit zurück: 'Ich bin hochsensibel! Wenn ich nur Erdnüsse rieche, schwillt mein Hals zu! Nimm gefälligst Rücksicht!' Sie atmet schwer. Oha, wunde Stelle entdeckt.",
                d: ["Das war mein Mittag", "Frau Elster warf mein Essen weg, und ich wurde laut, und sie wurde lauter. Von Erdnussgeruch schwillt ihr der Hals zu, hat sie gerufen. Ich habe es mir gemerkt."] 
            }
        ]
    },
    {
        id: "cof_elster_fight_2a",
		char: "Frau Elster",
        title: "Die Bio-Waffe",
        reqStory: "path_elster_allergy",
        text: "Du sitzt in der Küche und öffnest einen 'Snickers'. Frau Elster kommt rein, schnuppert, wird kreidebleich und weicht zurück. 'Ist das... Erdnuss? Willst du mich umbringen?! Geh weg damit!'",
        opts: [
            { 
                t: "Rücksicht nehmen & wegpacken", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: 5, b: 0, 
                r: "Du packst den Riegel weg. 'Schon gut.' Sie nickt dankbar, aber misstrauisch. Du hast Hunger, aber immerhin keinen Mord auf dem Gewissen.",
                d: ["Kein Mord heute", "Ich hatte in der Küche gerade einen Schokoriegel offen, als Frau Elster hereinkam und weiß wurde. Erdnuss. Ich habe ihn eingepackt und draußen auf dem Parkplatz gegessen, gegen den Wind."] 
            },
            { 
                t: "Genüsslich kauen & anhauchen", 
                rep: { "Frau Elster": -10 },
                m: 5, l: -5, a: -10, b: 10, 
                r: "Du kaust extra laut. 'Mmmh, knackig.' Frau Elster flüchtet panisch aus dem Raum. Du hast jetzt die Küche für dich allein.",
                d: ["Knackig", "Frau Elster verträgt keine Erdnüsse, das weiß ich seit unserem Streit. Ich habe in der Küche einen Riegel gegessen und ausgeatmet. Danach hatte ich die Küche für mich und alle Stühle."] 
            }
        ]
    },
    {
        id: "cof_elster_fight_2b",
		char: "Frau Elster",
        title: "Die Lebensmittel-Polizei",
        reqStory: "path_elster_police",
        text: "Da du beim letzten Mal gekuscht hast, greift Frau Elster jetzt durch. Dein Joghurt ist weg. Dafür klebt ein Zettel am Fach: 'Wegen fehlendem Haltbarkeitsdatum präventiv entsorgt. Gez. Elster'.",
        opts: [
            { 
                t: "Wütenden Antwort-Zettel schreiben", 
                rep: { "Frau Elster": -5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du schreibst: 'Finger weg von meinem Eigentum!' und klebst ihn an ihre Tupperdose.",
                d: ["Zettel an der Tupperdose", "Frau Elster hat meinen Joghurt entsorgt, präventiv, weil kein Datum darauf stand. Ich habe ihr einen Zettel an die Dose geklebt. Sie hat ihn abgeheftet."] 
            },
            { 
                t: "Alle Fächer neu beschriften", 
                rep: { "Frau Elster": 5 },
                m: 2, l: 5, a: 15, b: 0, 
                r: "Du beschriftest jedes einzelne Lebensmittel mit Datum und Namen, damit sie Ruhe gibt. Es dauert 10 Minuten und nervt tierisch.",
                d: ["Alles beschriftet", "Mein Fach im Kühlschrank ist jetzt vollständig beschriftet, jedes Teil mit Name und Datum, auch der Senf. Frau Elster hat zehn Minuten lang zugesehen und einmal genickt."] 
            }
        ]
    },
    {
        id: "cof_salary_rumor_1",
		char: "Chantal",
        title: "Der Gehalts-Schock",
        text: "Du stehst hinter der Säule und hörst Chantal aus dem Marketing kichern: 'Ja, echt! 500 Euro mehr! Einfach so, weil ich so nett gelächelt habe! Dabei kann ich kaum Excel.' Dein Gehalt wurde seit 3 Jahren nicht angepasst. Dir platzt fast der Kragen.",
        opts: [
            { 
                t: "Wut nutzen & Leistungen notieren", 
                loot: "arg_list_1", 
                next: "path_salary_talk", 
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du schnappst dir eine Serviette und kritzelt wütend deine Erfolge auf: '1000 Tickets gelöst, Brände verhindert, Server gerettet'. Du steckst den Zettel wie eine Waffe ein. Das ist wertvolle Munition für später.",
                d: ["Munition auf einer Serviette", "Chantal bekommt fünfhundert Euro mehr, weil sie nett gelächelt hat. Ich stand hinter der Säule. Auf einer Serviette stehen jetzt meine Erfolge, der Stift ist zweimal durchgegangen."] 
            },
            { 
                t: "Chantal eine Szene machen", 
                next: "path_salary_rage", 
                rep: { "Chantal": -15 },
                m: 5, l: 0, a: 20, b: 10, 
                r: "Du brüllst quer durch den Raum: 'EXCEL IST KEINE KUNST!'. Chantal fängt an zu weinen. Alle starren dich an. Du hast Dampf abgelassen, wirkst aber mental labil. Kein guter Look.",
                d: ["Excel ist keine Kunst", "Hinter der Säule gehört, dass Chantal fünfhundert Euro mehr bekommt. Ich habe quer durch die Küche gebrüllt, etwas über Excel. Sie hat geweint, und alle Löffel hörten auf zu rühren."] 
            },
            { 
                t: "Den Ärger runterspülen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du schluckst den Ärger runter oder knetest deinen Stressball. Es ändert nichts an deinem Kontostand, aber dein Blutdruck sinkt minimal. Du gehst frustriert zurück an die Arbeit.",
                d: ["Fünfhundert Euro, nicht für mich", "Chantal hat eine Gehaltserhöhung bekommen, einfach so. Meine letzte ist drei Jahre her. Ich bin an den Platz gegangen und habe ein Kennwort zurückgesetzt, das genau fünfhundertmal falsch eingegeben worden war. Gefühlt."] 
            }
        ]
    },
    {
        id: "cof_salary_rumor_2a",
		char: "Dr. Wichtig",
        title: "Der Pitch",
        reqStory: "path_salary_talk",
        text: "Der Chef sieht dich auf dem Flur. 'Ah, Müller! Gut, dass ich Sie sehe.' Du hast deine Argumente-Liste in der Tasche. Das ist der Moment.",
        opts: [
            { 
                t: "Kneifen & nur grüßen", 
                m: 2, l: 5, a: 10, b: 0, 
                r: "Mut verlassen. 'Hallo Chef.' Er geht weiter. Du hast die Chance vertan und hasst dich dafür ein bisschen selbst.",
                d: ["Hallo Chef", "Die Liste mit meinen Erfolgen war in der Tasche, und Dr. Wichtig kam mir auf dem Flur entgegen. Ich habe 'Hallo Chef' gesagt. Sonst nichts. Die Liste ist noch in der Tasche."] 
            },
            { 
                t: "Liste zücken & fordern", 
                req: "arg_list_1", 
				rep: { "Dr. Wichtig": 5 },	
                m: 10, l: -5, a: -10, b: 10, 
                r: "Du ratterst deine Erfolge runter. Der Chef ist beeindruckt (und etwas eingeschüchtert). 'Okay, okay! Wir reden über einen Bonus.' Ein Teilsieg!",
                d: ["Von der Serviette abgelesen", "Dr. Wichtig auf dem Flur meine Erfolge vorgelesen, von der Serviette. Er ist dabei rückwärts gegangen. Es soll einen Bonus geben, über den wir reden."] 
            }
        ]
    },
    {
        id: "cof_salary_rumor_2b",
        title: "Der HR-Termin",
        reqStory: "path_salary_rage",
        text: "Eine E-Mail von der Personalabteilung: 'Betreff: Vorfall in der Kaffeeküche'. Man möchte über deine 'soziale Kompetenz' und 'Aggressionsbewältigung' sprechen.",
        opts: [
            { 
                t: "Termin wahrnehmen & entschuldigen", 
                rep: { "Chantal": 5 },
                m: 5, l: -5, a: 15, b: -5, 
                r: "Du musst 30 Minuten lang nicken und Besserung geloben. Es ist demütigend. Chantal grinst dich danach im Flur an. Dein Hass wächst.",
                d: ["Dreißig Minuten Besserung", "HR wollte über meine soziale Kompetenz sprechen, wegen Chantal und Excel. Ich habe eine halbe Stunde genickt und Besserung gelobt. Auf dem Flur hat Chantal gegrinst."] 
            },
            { 
                t: "Termin 'vergessen'", 
                rep: { "Chantal": -10 },
                m: 5, l: 0, a: -20, b: 15, 
                r: "Du gehst einfach nicht hin. Rebellisch, aber dumm. Jetzt hast du eine offizielle Abmahnung in der Akte. Aber dein Stolz ist intakt.",
                d: ["Termin vergessen", "Zum Gespräch über meine Aggressionen bin ich nicht gegangen. Jetzt liegt eine Abmahnung in der Akte, mit Betreff 'Vorfall in der Kaffeeküche'. Darunter ist noch Platz."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_1",
		char: "Markus",
        title: "Der Angeber",
        text: "Markus vom Vertrieb hat sich vor der Maschine aufgebaut. Er krempelt den Ärmel hoch und hält dir sein Handgelenk unter die Nase. 'Na, Admin? Schau mal genau hin. Diese Uhr kostet mehr als dein ganzes Auto.' Er grinst sein breites Gewinner-Lächeln.",
        opts: [
            { 
                t: "Gezielter Wurf mit dem Stressball", 
                req: "stressball", 
                next: "path_markus_hit", 
                rep: { "Markus": -15, "Dr. Wichtig": -2 },
                m: 5, l: 0, a: -20, b: 30, 
                r: "ZACK! Volltreffer auf die Nase. Markus jault auf wie ein getretener Pudel. Leider stand der Chef im Türrahmen. Das gibt Ärger.",
                d: ["Volltreffer", "Markus hielt mir seine Uhr unter die Nase, die mehr kostet als mein Auto. Ich habe ihm den Stressball auf seine geworfen. Dr. Wichtig stand in der Tür."] 
            },
            { 
                t: "Trocken kontern: 'Ist die geleast?'", 
                next: "path_markus_roast",
                rep: { "Markus": -5 }, 
                m: 10, l: 0, a: -10, b: 5, 
                r: "Sein Grinsen gefriert. Er läuft rot an und stammelt etwas von 'Wertanlage'. Die umstehenden Kollegen lachen laut los. Ein Sieg auf ganzer Linie.",
                d: ["Ist die geleast?", "Markus hat in der Küche eine Uhr gezeigt, die mehr wert ist als mein Auto. Ich habe gefragt, ob sie geleast ist. Er sagte 'Wertanlage', aber da haben die anderen schon gelacht."] 
            },
            { 
                t: "Kopfhörer aufsetzen & ignorieren", 
                req: "headphones", 
                rep: { "Markus": -2 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Klick. Noise-Cancelling an. Du hörst sanfte Mozart-Klänge, während Markus stumm den Mund bewegt. Du zapfst entspannt deinen Kaffee. Frieden.",
                d: ["Mozart", "Markus wollte mir seine neue Uhr erklären. Ich habe Mozart gehört und mir einen Kaffee gemacht. Er hat mit dem Handgelenk noch eine Weile im Takt gewedelt."] 
            },
            { 
                t: "Unterwürfig warten", 
                next: "path_markus_servant", 
                rep: { "Markus": 5 },
                m: 20, l: 0, a: 20, b: 0, 
                r: "Du wartest devot 20 Minuten, bis er seinen Monolog über 'Assets' und 'Mindset' beendet hat. Du hast deinen Kaffee, aber er schmeckt bitter nach Demütigung.",
                d: ["Assets und Mindset", "Zwanzig Minuten gewartet, bis Markus mit seiner Uhr fertig war und ich an die Kaffeemaschine durfte. Ich weiß jetzt, was ein Mindset ist. Es ist braun und schmeckt bitter."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_2a",
		char: "Markus",
        title: "Das Schmerzensgeld",
        reqStory: "path_markus_hit",
        text: "Markus trägt jetzt ein riesiges Pflaster auf der Nase (völlig übertrieben). Er fuchtelt mit einem Formular vor deinem Gesicht. 'Das war ein tätlicher Angriff! Entweder du unterschreibst diese offizielle Entschuldigung, oder ich rufe meinen Anwalt!'",
        opts: [
            { 
                t: "Klein beigeben und unterschreiben",
                rep: { "Markus": 5 }, 
                m: 5, l: 0, a: 15, b: 0, 
                r: "Du unterschreibst. Markus grinst triumphierend und hängt den Zettel an seine Bürotür. Jeder kann jetzt lesen, dass es dir leid tut. Dein Blut kocht.",
                d: ["Es tut mir leid, mit Aushang", "Ich habe unterschrieben, dass mir der Stressball auf Markus' Nase leidtut. Es hängt jetzt gerahmt an seiner Bürotür. Er trägt ein Pflaster, das bis zu den Ohren geht."] 
            },
            { 
                t: "Nochmal drohen", 
                req: "stressball", 
                rep: { "Markus": -10 },
                m: 5, l: -5, a: -5, b: 10, 
                r: "Du holst den Stressball wieder raus. Markus zuckt zusammen und rennt weg. Das Problem ist vertagt, aber nicht gelöst.",
                d: ["Den Ball nur gezeigt", "Markus drohte mir mit seinem Anwalt, wegen seiner Nase. Ich habe den Stressball aus der Tasche geholt und angesehen. Er war weg, bevor er zu Ende gedroht hatte."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_2b",
		char: "Markus",
        title: "Der Beweis",
        reqStory: "path_markus_roast",
        text: "Dein Spruch hat Markus' Ego schwer getroffen. Er kommt mit seinem Laptop zu dir. 'Geleast? Dass ich nicht lache! Guck dir mein Crypto-Portfolio an! Ich bin reich! REICH!' Er drängt dir den Bildschirm auf.",
        opts: [
            { 
                t: "Laut vorlesen: 'Minus 60 Prozent?!'", 
                rep: { "Markus": -15 },
                m: 5, l: 0, a: -10, b: 5, 
                r: "Du zeigst auf die rote Kurve. Markus klappt den Laptop panisch zu. 'Das ist nur... eine Korrektur! Dip kaufen!' Er rennt weinend weg.",
                d: ["Minus 60 Prozent", "Markus wollte mir beweisen, dass er reich ist, und hielt mir seine Kryptokurve hin. Ich habe die Zahl laut vorgelesen, mit Vorzeichen. Er nennt das eine Korrektur."] 
            },
            { 
                t: "Desinteressiert abwinken", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 0, b: 0, 
                r: "'Jaja, Markus.' Du lässt ihn stehen. Nichts tut einem Angeber mehr weh als Gleichgültigkeit.",
                d: ["Jaja, Markus", "Markus ist mir mit dem Laptop nachgelaufen, um mir sein Portfolio zu zeigen. Ich habe 'Jaja' gesagt und bin weitergegangen. Am Ende des Flurs stand er immer noch mit aufgeklapptem Gerät."] 
            }
        ]
    },
    {
        id: "cof_markus_flex_2c",
		char: "Markus",
        title: "Das Coaching",
        reqStory: "path_markus_servant",
        text: "Weil du ihm zugehört hast, hält Markus dich jetzt für seinen 'Schüler'. Er schickt dir morgens um 6 Uhr WhatsApp-Sprachnachrichten: 'Guten Morgen Champ! Zeit zum Hustlen! Hol mir mal einen Kaffee, das übt Demut!'",
        opts: [
            { 
                t: "Wortlos den Kaffee holen", 
                rep: { "Markus": 10 },
                m: 10, l: 0, a: 15, b: -5, 
                r: "Du bringst ihm den Kaffee. Er tätschelt dir den Kopf. 'Braver Junge.' Du stirbst innerlich tausend Tode.",
                d: ["Braver Junge", "Markus hält mich für seinen Schüler und schickt mir um sechs Uhr früh Sprachnachrichten. Heute habe ich ihm Kaffee gebracht. Er hat mir den Kopf getätschelt."] 
            },
            { 
                t: "Blockieren & Ignorieren",
                rep: { "Markus": -5 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du blockierst seine Nummer. Markus steht später verwirrt an deinem Tisch: 'Mein Handy spinnt.' Du zuckst nur mit den Schultern.",
                d: ["Sein Handy spinnt", "Die Sprachnachrichten von Markus kommen um sechs Uhr früh und beginnen mit 'Guten Morgen Champ'. Ich habe ihn blockiert. Er kam an meinen Platz, damit ich mir sein Telefon ansehe."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_1",
		char: "Gabi",
        title: "Trauerfall in der Poststelle",
        text: "Gabi aus der Poststelle sitzt schluchzend auf der Eckbank im Pausenraum. In der Hand hält sie einen braunen, schrumpeligen Klumpen. 'Mein kleiner Stachi ist tot! Einfach von uns gegangen!'",
        opts: [
            { 
                t: "Geduldig zuhören", 
                next: "path_gabi_listen", 
                rep: { "Gabi": 5 },
                m: 45, l: -15, a: 20, b: 10, 
                r: "Du hörst dir eine 45-minütige Grabrede für eine Sukkulente an. Dein Kaffee wird kalt. Gabi fühlt sich danach 'so verstanden', aber du bist innerlich tot und kommst viel zu spät zurück.",
                d: ["Grabrede für einen Kaktus", "Gabis Kaktus ist gestorben. Er hieß Stachi. Ich habe fünfundvierzig Minuten zugehört, mein Kaffee wurde kalt, und sie hat sich hinterher bedankt und mir den Topf zum Halten gegeben."] 
            },
            { 
                t: "Den 'Loot-Donut' als Trost spenden", 
                rem: "donut", 
                next: "path_gabi_donut", 
                rep: { "Gabi": 5 },
                m: 10, l: 5, a: -10, b: -5, 
                r: "Du opferst deinen Schatz. Gabis Augen leuchten auf. Zucker heilt alle Wunden. Sie mampft glücklich. 'Du bist so lieb! Ich geh wieder an die Arbeit.' Gute Tat!",
                d: ["Donut für Stachi", "Gabi saß weinend auf der Eckbank, ihr Kaktus ist tot. Ich habe ihr meinen Donut gegeben. Nach dem dritten Bissen ging es ihr besser, und sie ging arbeiten, mit Streuseln am Kinn."] 
            },
            { 
                t: "Ihr einen Energy-Drink geben", 
                rem: "energy", 
                next: "path_gabi_energy", 
                rep: { "Gabi": -5 },
                m: 5, l: 0, a: 5, b: 5, 
                r: "Ganz schlechte Idee. Das Taurin kickt sofort. Gabi reißt die Augen auf, springt auf und rennt wie ein begaster Hamster zurück zur Poststelle. Das wird Folgen haben.",
                d: ["Taurin für Gabi", "Gabi trauerte um ihren Kaktus, und ich habe ihr einen Energy-Drink hingestellt. Sie hat ihn in einem Zug getrunken. Dann ist sie gerannt."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_2a",
		char: "Gabi",
        title: "Sonderzustellung",
        reqStory: "path_gabi_donut",
        text: "Gabi winkt dich hektisch hinter die Palme im Flur. 'Psst! Mein Retter! Das hier kam für dich. Ich hab es extra vor dem Chef abgefangen, sah privat aus.' Sie drückt dir ein Paket in die Hand.",
        opts: [
            { 
                t: "Danken & annehmen", 
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Es ist deine Amazon-Bestellung (neue Gaming-Maus). Gabi zwinkert dir verschwörerisch zu. 'Bei mir ist deine Post sicher!' Eine wertvolle Verbündete.",
                d: ["Hinter der Palme", "Gabi hat mich hinter die Palme gewinkt und mir mein Paket zugesteckt, damit Dr. Wichtig es nicht sieht. Es war eine Maus. Ich habe sie unter der Jacke zum Platz getragen, sie leuchtet leider."] 
            },
            { 
                t: "Ihr noch mehr Süßes versprechen",
                rep: { "Gabi": 10 }, 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du versprichst ihr den nächsten Kuchen aus dem Meeting. Gabi strahlt. Du hast jetzt VIP-Status bei der Postverteilung.",
                d: ["VIP bei der Post", "Seit dem Donut {since} fängt Gabi meine Pakete ab, bevor sie jemand sieht. Ich habe ihr den nächsten Kuchen aus einem Meeting versprochen. Jetzt muss ich in ein Meeting."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_2b",
		char: "Dr. Wichtig",
        title: "Ortstermin",
        reqStory: "path_gabi_energy",
        text: "Der Chef stürmt in die Küche, packt dich am Arm und zerrt dich in den Flur. 'Sie haben Gabi aufgeputscht?! Sehen Sie sich das an!' Durch die offene Tür der Poststelle siehst du, wie Gabi Pakete im Akkord an die Decke stapelt.",
        opts: [
            { 
                t: "'Effizient!'", 
                rep: { "Gabi": -5, "Dr. Wichtig": -2 },
                m: 5, l: -10, a: 10, b: 0, 
                r: "Der Chef bekommt rote Flecken am Hals. 'Das ist kein Tetris, das sind wichtige Akten!' Du musst helfen, den Turm abzubauen, bevor er einstürzt. Nervige Strafarbeit.",
                d: ["Kein Tetris", "Gabi hat auf meinem Energy-Drink die Pakete bis unter die Decke gestapelt. Ich fand es effizient und habe das auch gesagt. Den Rest des Vormittags habe ich Akten von einer Leiter gereicht."] 
            },
            { 
                t: "'Nicht mein Zuständigkeitsbereich.'", 
                rep: { "Dr. Wichtig": -5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "Du reißt dich los und rennst zurück zum Kaffee. Der Chef brüllt dir hinterher. Das gibt Ärger, aber immerhin musst du nicht klettern.",
                d: ["Losgerissen", "Dr. Wichtig zerrte mich vor die Poststelle, wo Gabi seit dem Energy-Drink im Akkord stapelt. Ich habe mich losgerissen und bin zum Kaffee gerannt. Er brüllte noch, als ich schon Milch nahm."] 
            }
        ]
    },
    {
        id: "cof_gabi_sad_2c",
		char: "Gabi",
        title: "Die Klette",
        reqStory: "path_gabi_listen",
        text: "Halber Weg zur Kaffeemaschine, da springt Gabi hinter dem Kühlschrank hervor. Sie hat auf dich gewartet. 'Du, der leere Topf sieht so einsam aus... meinst du, eine Begonie wäre besser als ein Kaktus?'",
        opts: [
            { 
                t: "'Nimm doch Plastikblumen.'", 
                rep: { "Gabi": 2 },
                m: 2, l: -5, a: 5, b: 0, 
                r: "'Oh, gute Idee! Die sterben nicht!' Sie rennt los, um welche zu kaufen. Der Flur gehört wieder dir - nur das schlechte Gewissen läuft hinterher.",
                d: ["Plastikblumen", "Gabi sprang hinter dem Kühlschrank hervor und wollte über Begonien reden. Ich habe zu Plastikblumen geraten. Sie ist sofort losgelaufen, um welche zu kaufen. Der Topf von Stachi steht noch da."] 
            },
            { 
                t: "Sich hinter der Kaffeemaschine verstecken", 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du duckst dich weg. Gabi sucht dich kurz, seufzt laut ('Keiner versteht mich außer dir!') und geht. Das war knapp, aber extrem entwürdigend.",
                d: ["Hinter der Kaffeemaschine", "Heute habe ich mich vor Gabi versteckt, in der Hocke, hinter der Kaffeemaschine. Sie hat geseufzt, keiner verstehe sie außer mir. Dann kam jemand und wollte einen Cappuccino."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_1",
        title: "Kritischer Dichtungsfehler",
        text: "Ein Rinnsal aus heißem Wasser schießt aus der Seite der Kaffeemaschine. Die braune Brühe bahnt sich unaufhaltsam ihren Weg Richtung der völlig überlasteten Mehrfachsteckdose am Boden. Ein leises, bedrohliches elektrisches Knistern liegt bereits in der Luft.",
        opts: [
            { 
                t: "Mit Gaffa-Tape abdichten", 
                req: "tape", 
                next: "path_machine_tape", 
                m: 10, l: -5, a: 0, b: -10, 
                r: "Du wickelst eine halbe Rolle Tape um den Wassertank. Es sieht aus wie eine misslungene Mumie, aber es hält dicht! Die Küche bleibt trocken, der Kaffee fließt.",
                d: ["Eine halbe Rolle Tape", "Heißes Wasser lief aus der Kaffeemaschine auf die Steckdosenleiste. Ich habe den Tank mit Gaffa umwickelt, bis nichts mehr kam. Sie sieht aus wie ein Unfallopfer und macht Cappuccino."] 
            },
            { 
                t: "Sofort den Stecker ziehen", 
                next: "path_machine_plug", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "Zack. Strom aus. Die Gefahr ist gebannt. Das Display wird schwarz. Ein kollektives, schmerzhaftes Stöhnen geht durch das Büro.",
                d: ["Stecker gezogen", "Die Kaffeemaschine tropfte auf die Mehrfachsteckdose, und es knisterte. Ich habe den Stecker gezogen. Durch die offene Tür konnte ich hören, wie es sich herumsprach."] 
            },
            { 
                t: "Pfeifend weitergehen & ignorieren", 
                next: "path_machine_blackout", 
				rep: { "Dr. Wichtig": -2 },	
                m: 5, l: 10, a: 0, b: 50, 
                r: "Du ignorierst die Pfütze. Zehn Minuten später: *ZZZAPP*. Dunkelheit im ganzen Stockwerk. Der Chef stürmt auf den Flur und brüllt: 'WER HAT DIE SICHERUNG RAUSGEJAGT?! MEIN WORD-DOKUMENT!!'",
                d: ["Mein Word-Dokument", "An der Kaffeemaschine lief Wasser in Richtung Steckdose. Ich bin pfeifend vorbeigegangen. Zehn Minuten später war der Stock dunkel, und Dr. Wichtig rief nach seinem Word-Dokument."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_2a",
		char: "Egon",
        title: "Ingenieurs-Kunst",
        reqStory: "path_machine_tape",
        text: "Hausmeister Egon steht vor deinem Tape-Kunstwerk. Er nickt langsam und anerkennend. 'Saubere Arbeit, Müller. Hätte ich nicht besser machen können. Das hält zehn Jahre.' Er klopft dir fest auf die Schulter.",
        opts: [
            { 
                t: "'Panzertape regelt alles.'", 
                rep: { "Egon": 10 },
                m: 5, l: 5, a: -15, b: 0, 
                r: "Ihr tauscht kurz Handwerker-Weisheiten aus. Das entspannt ungemein.",
                d: ["Panzertape regelt alles", "Egon hat sich meine zugeklebte Kaffeemaschine angesehen und lange nichts gesagt. Dann haben wir über Tape geredet. Er unterscheidet vier Sorten, eine davon gibt es nicht mehr."] 
            },
            { 
                t: "Bescheiden nicken", 
                rep: { "Egon": 10 },
                m: 10, l: 0, a: -10, b: -5, 
                r: "Du genießt den seltenen Respekt. Egon lädt dich sogar ein, später mal seinen neuen Akkuschrauber anzusehen. Ein guter Tag.",
                d: ["Hält zehn Jahre", "'Saubere Arbeit, Müller.' Das kam von Egon, wegen des Gaffas an der Kaffeemaschine. Ich darf mir später seinen neuen Akkuschrauber ansehen. Er hat gesagt, ansehen."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_2b",
		char: "Dr. Wichtig",
        title: "Der Lebensretter",
        reqStory: "path_machine_plug",
        text: "Der Chef kommt wütend rein, sieht aber dann die verschmorte Steckdose, die noch leicht qualmt. Er wird bleich. 'Mein Gott... wenn Sie nicht gezogen hätten... das ganze Archiv! Müller, Sie haben uns den Hintern gerettet!'",
        opts: [
            { 
                t: "Den Helden spielen", 
				rep: { "Dr. Wichtig": 15 },	
                m: 10, l: 5, a: -20, b: -30, 
                r: "'Nur mein Job, Chef.' Er drückt dir dankbar die Hand. 'Machen Sie heute früher Feierabend. Das ist ein Befehl!' Musik in deinen Ohren.",
                d: ["Früher Feierabend, Befehl", "Dr. Wichtig kam schimpfend in die Küche und sah dann die verschmorte Steckdose. Er hat meine Hand mit beiden Händen genommen. Ich soll heute früher gehen, hat er gesagt. Zwei Stunden später wusste er nichts mehr davon."] 
            },
            { 
                t: "'Sicherheit geht vor.'", 
				rep: { "Dr. Wichtig": 5 },	
                m: 5, l: 0, a: -10, b: -20, 
                r: "Die Kollegen klatschen leise. Der Ärger über den fehlenden Kaffee ist verflogen. Du bist der verantwortungsvolle Fels in der Brandung.",
                d: ["Leiser Applaus", "Weil ich {since} den Stecker gezogen habe, ist das Archiv nicht abgebrannt. Sicherheit geht vor, habe ich gesagt. Die Kollegen haben geklatscht, mit den Fingerspitzen, sie hatten leere Tassen in der Hand."] 
            }
        ]
    },
    {
        id: "cof_machine_broke_2c",
        title: "Zwangspause",
        reqStory: "path_machine_blackout",
        text: "Der Strom ist weg, die PCs sind aus. Statt Panik breitet sich eine seltsame Ruhe aus. Jemand hat Kekse rumgereicht. Sogar der Chef entspannt sich, nachdem die IT bestätigt hat, dass das Autosave funktioniert hat.",
        opts: [
            { 
                t: "Witze erzählen", 
				rep: { "Dr. Wichtig": 2 },	
                m: 10, l: 10, a: -15, b: -5, 
                r: "Die Stimmung ist locker. Der Chef lacht sogar über deinen (harmlosen) Witz. Diese unerwartete Teambuilding-Maßnahme war genau das, was alle gebraucht haben.",
                d: ["Der Chef hat gelacht", "Ohne Strom saßen alle in der Küche, mit Keksen. Ich habe einen Witz erzählt, den mit den zehn Arten von Menschen. Dr. Wichtig hat gelacht und dann gefragt, welche die anderen acht sind."] 
            },
            { 
                t: "Die Stille genießen", 
                m: 20, l: 0, a: -25, b: -10, 
                r: "Keine Telefonate, kein Lüfterrauschen. Alle sitzen im Halbdunkel und unterhalten sich nett. Es ist wie ein Lagerfeuer ohne Feuer. Du tankst richtig Kraft.",
                d: ["Wie Lagerfeuer", "Im ganzen Stock war der Strom weg. Kein Telefon, kein Lüfter. Wir saßen im Halbdunkel, jemand hat von seinem Hund erzählt, und keiner hat nach Tickets gefragt."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_1",
		char: "Kevin",
        title: "Kevins Weltbild",
        text: "Kevin starrt fasziniert auf das blinkende Server-Rack. Er dreht sich mit großen Augen zu dir um: 'Sag mal... sitzt da drin eigentlich ein kleiner Mann, der die ganzen E-Mails tippt und weiterschickt?' Du wartest auf die Pointe. Aber es kommt keine. Er meint das todernst.",
        opts: [
            { 
                t: "Ihm wortlos das Handbuch geben", 
                req: "manual", 
                next: "path_kevin_manual",
                rep: { "Kevin": -2 }, 
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du drückst ihm den schweren Wälzer gegen die Brust. 'Lies Kapitel 1 bis 10. Vorher sprichst du mich nicht mehr an.' Er verzieht sich ehrfürchtig in eine Ecke. Endlich Ruhe.",
                d: ["Kapitel 1 bis 10", "Kevin wollte wissen, ob im Server ein kleiner Mann sitzt, der die Mails tippt. Ich habe ihm das Handbuch vor die Brust gedrückt. Er hat sich in die Ecke gesetzt und bewegt beim Lesen die Lippen."] 
            },
            { 
                t: "'Ja, das ist der E-Mail-Kobold.'", 
                next: "path_kevin_kobold",
                rep: { "Kevin": 5, "Dr. Wichtig": -2 }, 
                m: 5, l: 10, a: -5, b: 10, 
                r: "Du nickst verschwörerisch: 'Ja, er heißt Gunter. Aber bloß nicht füttern!' Kevin kriecht jetzt mit der Taschenlampe hinter das Rack und sucht nach Gunter. Der Chef sieht es und zweifelt an der Eignung des Azubis.",
                d: ["Der Kobold heißt Gunter", "Kevin hat gefragt, ob im Rack ein kleiner Mann sitzt, der die Mails tippt. Ich habe Ja gesagt. Er heißt Gunter, und man darf ihn nicht füttern. Kevin lag danach mit der Taschenlampe hinter dem Schrank."] 
            },
            { 
                t: "Die Technik geduldig erklären", 
                next: "path_kevin_explain",
                rep: { "Kevin": 5, "Dr. Wichtig": 2 }, 
                m: 30, l: -10, a: 10, b: 0, 
                r: "Du nimmst dir eine halbe Stunde Zeit und malst Datenpakete an das Whiteboard. Kevin nickt langsam: 'Achso! Also wie Rohrpost, nur unsichtbar?' Es ist ein kleiner Fortschritt.",
                d: ["Wie Rohrpost, nur unsichtbar", "Eine halbe Stunde lang für Kevin Datenpakete an das Whiteboard gemalt. Er hatte an einen kleinen Mann im Server geglaubt. Jetzt glaubt er an Rohrpost, aber unsichtbar."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_2a",
		char: "Kevin",
        title: "Rohrpost 2.0",
        reqStory: "path_kevin_explain",
        text: "Kevin hat versucht, deine Erklärung umzusetzen. Er hat Klorollen an die Server-Lüfter geklebt. 'Damit die Daten schneller flutschen!', ruft er stolz. Überraschenderweise entsteht dadurch ein angenehm kühler Luftzug direkt auf deinen Schreibtisch.",
        opts: [
            { 
                t: "Genießen & loben", 
                rep: { "Kevin": 5 },
                m: 2, l: 5, a: -15, b: 5, 
                r: "Du lehnst dich zurück. 'Gute Arbeit, Kevin.' Der Luftzug ist herrlich bei der Hitze. Endlich mal eine Innovation, die was bringt. Du bist entspannt.",
                d: ["Klorollen am Lüfter", "Kevin hat Klorollen an die Server geklebt, damit die Daten besser rutschen. Die Luft kommt genau an meinem Schreibtisch heraus, kühl und gleichmäßig. Ich habe ihn gelobt und den Stuhl zurechtgerückt."] 
            },
            { 
                t: "Konstruktion abreißen",
                rep: { "Kevin": -5 }, 
                m: 5, l: -5, a: 5, b: -10, 
                r: "Du reißt die Papp-Röhren weg. 'Brandschutz!' Kevin schaut traurig. Jetzt schwitzt du wieder und musst Klebereste entfernen. Eigentlich dumm gelaufen.",
                d: ["Brandschutz", "Meine Erklärung mit der Rohrpost hat Kevin zu Klorollen an den Serverlüftern verarbeitet. Ich habe sie abgerissen. Erst danach merkte ich, woher der angenehme Wind gekommen war."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_2b",
		char: "Kevin",
        title: "Der Schriftgelehrte",
        reqStory: "path_kevin_manual",
        text: "Kevin steht stramm vor dir. Er hat das Handbuch auswendig gelernt. 'Laut Seite 103, Absatz 4 steht dem Administrator bei erhöhter Serverlast eine zwanzigminütige Regenerationspause zu. Soll ich den Türsteher machen?'",
        opts: [
            { 
                t: "Ihn wegschicken",
                rep: { "Kevin": -5 }, 
                m: 2, l: -5, a: 5, b: 0, 
                r: "'Lass den Quatsch.' Du arbeitest weiter. Kevin ist enttäuscht. Du hast soeben eine amtlich genehmigte Pause ausgeschlagen.",
                d: ["Seite 103, Absatz 4", "Kevin kann das Handbuch auswendig. Laut Seite 103 steht mir bei hoher Last eine Pause von zwanzig Minuten zu. Ich habe ihn weggeschickt und weitergearbeitet. Später habe ich nachgeschlagen. Es stimmt."] 
            },
            { 
                t: "Angebot annehmen",
                rep: { "Kevin": 10 }, 
                m: 20, l: 5, a: -20, b: 0, 
                r: "Du legst die Füße hoch. Kevin bewacht die Tür und weist sogar den Chef mit Verweis auf 'Seite 103' ab. Das ist der beste Azubi aller Zeiten.",
                d: ["Kevin als Türsteher", "Zwanzig Minuten die Füße hochgelegt, nach Seite 103, Absatz 4. Kevin stand vor der Tür und hat Dr. Wichtig abgewiesen, mit dem Buch in der Hand. Der ist tatsächlich gegangen."] 
            }
        ]
    },
    {
        id: "cof_kevin_learn_2c",
        title: "Gunters Opfergabe",
        reqStory: "path_kevin_kobold",
        text: "Hinter dem Rack findest du einen Teller. Darauf liegt keine saure Milch, sondern eine Packung feinster belgischer Pralinen. Ein Zettel liegt dabei: 'Für Gunter, bitte mach das Internet ganz.'",
        opts: [
            { 
                t: "Sich als Gunter ausgeben und essen", 
                rep: { "Kevin": 5 },
                m: 5, l: 10, a: -10, b: 0, 
                r: "Du mampfst die Pralinen genüsslich auf. Sie schmecken fantastisch. Als Kevin reinkommt, rülpst du leise. Kevin flüstert ehrfürchtig: 'Gunter hat es angenommen!'",
                d: ["Gunter nimmt an", "Hinter dem Rack stand heute ein Teller mit belgischen Pralinen. Dazu ein Zettel: 'Für Gunter, bitte mach das Internet ganz.' Gunter ist der Kobold, den ich Kevin {since} erfunden habe. Ich habe sie alle gegessen. Kevin kam dazu und flüsterte, Gunter habe es angenommen. Widersprechen konnte ich nicht, ich hatte den Mund voll."] 
            },
            { 
                t: "Kevin als Gunter erschrecken",
                rep: { "Kevin": -5 }, 
                m: 5, l: 10, a: -20, b: 5, 
                r: "Du versteckst dich und machst Gruselgeräusche: *'MEHR SCHOKOLADE!'* Kevin rennt schreiend weg. Du lachst Tränen.",
                d: ["Mehr Schokolade!", "Kevin hatte dem Kobold im Rack Pralinen hingestellt. Ich saß dahinter und habe mit tiefer Stimme mehr verlangt. Er ist schreiend hinausgerannt und zehn Minuten später mit Nougat zurückgekommen."] 
            }
        ]
    },
    {
        id: "cof_birthday_cake_1",
        title: "Kuchen im Flur",
        text: "Ein riesiger Schokokuchen steht herrenlos auf dem Beistelltisch. Ein Schild sagt handschriftlich: 'Bedient euch!'. Es riecht verführerisch nach Kakao und Sahne.",
        opts: [
            { 
                t: "Misstrauisch sein", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Gratis Essen? Verdächtig. Wer weiß, wie lange der da schon steht. Du rührst ihn nicht an. Du bleibst hungrig, aber sicher.",
                d: ["Bedient euch", "Ein ganzer Schokokuchen stand herrenlos im Flur, mit Schild. Ich habe ihn eine Weile beobachtet. Dann bin ich gegangen und habe an meinem Platz ein Knäckebrot gegessen."] 
            },
            { 
                t: "Ein Stück nehmen", 
                next: "path_cake_eat", 
                m: 10, l: 5, a: -10, b: 0, 
                r: "Lecker! Ein purer Zuckerschock. Du schaufelst dir das Stück rein. Das Leben ist gut.",
                d: ["Ein Stück", "Im Flur stand ein Kuchen für alle. Ich habe ein Stück genommen, im Stehen, ohne Teller. Danach hatte ich noch lange Sahne am Ausweis."] 
            },
            { 
                t: "Den ganzen Kuchen einpacken", 
                next: "path_cake_steal", 
                m: 5, l: 10, a: -5, b: 20, 
                r: "Du schaust dich um – die Luft ist rein. Du nimmst die ganze Platte und trägst sie schnell in dein Büro. 'Für später'. Dein Herz klopft vor Gier.",
                d: ["Für später", "Ich habe einen ganzen Schokokuchen in mein Büro getragen, samt Platte, am Drucker vorbei. Das Schild 'Bedient euch!' ist mitgekommen, es klebte an der Unterseite."] 
            }
        ]
    },
    {
        id: "cof_birthday_cake_2a",
        title: "Die Rum-Bombe",
        reqStory: "path_cake_eat",
        text: "Hoppla. Das war nicht nur Schokolade. Das war 'Schwarzwälder Kirsch' mit 80% Stroh-Rum. Dir wird warm ums Herz und leicht schwindelig. Der Stress fällt von dir ab, aber deine Zunge fühlt sich pelzig an.",
        opts: [
            { 
                t: "Versuchen, seriös zu wirken", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du setzt dich kerzengerade hin und starrst auf deinen Monitor. Bloß nicht auffallen. Die Paranoia killt die gute Laune etwas.",
                d: ["Kerzengerade", "In dem Kuchen war Rum, sehr viel. Ich habe mich gerade hingesetzt und den Monitor angesehen. Er war aus, das ist mir erst später aufgefallen."] 
            },
            { 
                t: "Den Rausch genießen",
                next: "path_cake_drunk", 
                m: 5, l: 5, a: -15, b: 5, 
                r: "Du lehnst dich an die Wand und grinst blöd. Ein Kollege fragt dich was, du kicherst nur. Der beste Arbeitstag seit Jahren.",
                d: ["Stroh-Rum, 80 Prozent", "Der Schokokuchen war ein Schwarzwälder mit Rum, und ich habe an der Wand gelehnt und gelächelt. Ein Kollege hat mich etwas gefragt. Ich habe gekichert, und das schien ihm zu reichen."] 
            }
        ]
    },
    {
        id: "cof_birthday_cake_2b",
		char: "Dr. Wichtig",
        title: "Meeting-Crasher",
        reqStory: "path_cake_steal",
        text: "Du sitzt in deinem Büro vor dem gestohlenen Kuchen, als die Tür auffliegt. Der Chef und drei japanische Investoren stehen da. Der Chef starrt auf den Kuchen, dann auf dich. 'Müller?! Das war das Catering für die Delegation!'",
        opts: [
            { 
                t: "Teilen anbieten", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 0, a: 10, b: 5, 
                r: "Du hältst dem Investor eine Gabel hin. Er nimmt dankend an. Die Situation ist gerettet, aber der Chef wird dich später töten.",
                d: ["Mit einer Gabel für den Investor", "Der Kuchen, den ich {since} in mein Büro getragen habe, war das Catering für eine Delegation aus Japan. Sie standen mit Dr. Wichtig in der Tür. Ich habe dem vordersten eine Gabel gereicht. Er hat sich hingesetzt."] 
            },
            { 
                t: "'Qualitätskontrolle!'",
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 10, a: -10, b: 10, 
                r: "Du stammelst mit vollem Mund etwas von 'Gift-Test'. Niemand glaubt dir. Es ist unfassbar peinlich. Die Japaner verbeugen sich höflich vor deiner Gier.",
                d: ["Qualitätskontrolle", "Dr. Wichtig und drei Investoren kamen herein, als ich den Mund voll Kuchen hatte. Ihr Kuchen. 'Gift-Test', habe ich gesagt. Die Investoren haben sich vor mir verbeugt."] 
            }
        ]
    },
    {
        id: "cof_elevator_stuck_1",
		char: "Markus",
        title: "Im Aufzug stecken",
        text: "Ruckel. Klack. Stille. Nicht schon wieder! Der Aufzug bleibt zwischen dem 2. und 3. Stock hängen. Neben dir steht Markus aus dem Vertrieb in einer Wolke aus 'Eau de Success'. Er grinst: 'Na, Zeit für ein Networking-Gespräch, was?'",
        opts: [
            { 
                t: "Aufzugstür aufhebeln", 
                req: "screw", 
                next: "path_elevator_hero", 
                rep: { "Markus": 15 },
                m: 10, l: -5, a: -10, b: 0, 
                r: "Du rammst den Schraubendreher in den Spalt. Mit einem Ruck gleitet die Tür auf. Freiheit! Die anderen Insassen staunen: 'Alpha-Move, Respekt!'",
                d: ["Mit dem Schraubendreher", "Der Aufzug hing zwischen zwei und drei, mit Markus und seinem Parfüm darin. Ich habe die Tür mit dem Schraubendreher aufgehebelt. Eigentlich wollte ich nur Luft."] 
            },
            { 
                t: "Notruf drücken & beten", 
                next: "path_elevator_tech",
                rep: { "Markus": -5 },
                m: 30, l: 0, a: 15, b: 0, 
                r: "Egon meldet sich knarzend: 'Hömma! Ich ess erst mal meine Stulle auf. Bleib locker.' Du bist 30 Minuten gefangen. Deine Laune ist im Keller.",
                d: ["Erst die Stulle", "Mit Markus im Aufzug festgesteckt. Egon meldete sich über den Notruf und wollte erst seine Stulle aufessen. Es war eine große Stulle, dreißig Minuten."] 
            },
            { 
                t: "Markus tapfer zuhören", 
                next: "path_elevator_markus", 
                rep: { "Markus": 5 },
                m: 30, l: -10, a: 25, b: 0, 
                r: "Er erzählt von seinem Porsche, seinen Crypto-Wins und seinem 'Mindset'. Du nickst apathisch und stirbst innerlich tausend Tode. Er scheint das Nicken als Zustimmung zu werten.",
                d: ["Networking zwischen zwei und drei", "Der Aufzug blieb stehen, und Markus hatte Zeit. Porsche, Krypto, Mindset. Ich habe genickt, weil mir der Nacken schwer wurde. Er hat es als Zustimmung genommen."] 
            }
        ]
    },
    {
        id: "cof_elevator_2a",
		char: "Markus",
        title: "Gefangen mit dem Bestie",
        reqStory: "path_elevator_markus",
        text: "Markus springt in letzter Sekunde zu dir in den Aufzug. 'Na, Großer! Gut, dass ich dich treffe!' Er drückt grinsend den Nothalt-Knopf. Der Aufzug stoppt hart. 'Ich muss dir dringend von meiner neuen Business-Idee erzählen. Dauert nur 20 Minuten.'",
        opts: [
            { 
                t: "Panisch schreien: 'HILFE!'",
                rep: { "Markus": 3 }, 
                m: 5, l: 0, a: 30, b: 0, 
                r: "Markus lacht. 'Du bist so witzig! Aber im Ernst: Multi-Level-Marketing für Hamsterfutter!' Es gibt kein Entkommen. Das ist Freiheitsberaubung.",
                d: ["Hamsterfutter", "Markus ist zu mir in den Aufzug gesprungen und hat den Nothalt gedrückt, um mir ein Geschäft vorzustellen. Multi-Level-Marketing für Hamsterfutter. Ich habe um Hilfe gerufen. Er fand mich witzig."] 
            },
            { 
                t: "Ihm die Show stehlen", 
                rep: { "Markus": -5 },
                m: 20, l: 0, a: -10, b: 5, 
                r: "Du fängst an, IHM eine Geschichte von deinem langweiligen Wochenende zu erzählen. Nach 5 Minuten drückt Markus genervt den Knopf, damit es weitergeht. Sieg durch Langeweile.",
                d: ["Mein Wochenende", "Markus hielt den Aufzug an, um mir eine Idee zu erzählen. Ich habe zuerst angefangen, mit meinem Wochenende, vom Aufstehen an. Bei der Wäsche hat er den Knopf wieder gedrückt."] 
            }
        ]
    },
    {
        id: "cof_elevator_2b",
        title: "Experten am Werk",
        reqStory: "path_elevator_tech",
        text: "Der Aufzug ruckt und steht. Neben dir: Ein Mann im Blaumann. Seine Gesichtsfarbe kippt. 'Äh. Ich bin der Techniker. Ich wollte den Aufzug reparieren.' Er drückt hektisch Knöpfe. 'Mist. Mein Werkzeugkoffer steht draußen. Wir sitzen fest.'",
        opts: [
            { 
                t: "Ihm den 'Notfall-Donut' geben", 
                rem: "donut", 
                m: 20, l: 5, a: 0, b: -5, 
                r: "Der Techniker zittert wegen Unterzuckerung. Du gibst ihm den Donut. Er beruhigt sich, tritt gegen die Tür und – ZACK – sie geht auf. 'Danke, Kumpel!' Manchmal hilft Zucker mehr als Technik.",
                d: ["Zucker und ein Tritt", "Mit dem Mann, der den Aufzug reparieren sollte, im Aufzug gesteckt. Sein Werkzeug stand draußen. Ich habe ihm meinen Donut gegeben, er hat gegen die Tür getreten, und sie ging auf."] 
            },
            { 
                t: "Gemeinsam auf Rettung warten", 
                m: 45, l: 10, a: -10, b: 0, 
                r: "Ihr sitzt beide auf dem Boden. Der Techniker weint leise. Nach 45 Minuten hört ihr Egon lachen, der die Tür von außen öffnet. 'Na, Kaffeekränzchen?'",
                d: ["Kaffeekränzchen", "Der Aufzugtechniker saß neben mir auf dem Boden des Aufzugs und hat ein bisschen geweint. Nach einer Dreiviertelstunde machte Egon von außen auf. Er hat gelacht, bis er sich setzen musste."] 
            }
        ]
    },
    {
        id: "cof_elevator_2c",
        title: "Der Aufzugs-Flüsterer",
        reqStory: "path_elevator_hero",
        text: "Der Aufzug ruckelt und bleibt stehen. Die fünf anderen Kollegen drehen sich synchron zu dir um. Einer reicht dir erwartungsvoll seinen Autoschlüssel. 'Los, mach schon. Du hast das doch neulich auch repariert. Wir haben es eilig.'",
        opts: [
            { 
                t: "'Bin kein Techniker.'", 
                m: 30, l: 0, a: 15, b: -5, 
                r: "Die Stimmung kippt. 'Toll. Jetzt müssen wir warten.' Alle starren dich 30 Minuten lang vorwurfsvoll an. Du bist der Buhmann, weil du nicht helfen willst.",
                d: ["Bin kein Techniker", "Der Aufzug blieb stehen, und fünf Leute drehten sich zu mir um, weil ich ihn {since} geöffnet hatte. Ich habe gesagt, ich sei kein Techniker. Dreißig Minuten sind lang, wenn einen fünf Leute ansehen."] 
            },
            { 
                t: "Eine Reparatur-Show abziehen", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du rüttelst wichtig an der Tür und murmelst 'Fluxkompensator'. Zufällig geht es weiter. 'Ein Genie!', flüstern die Kollegen.",
                d: ["Fluxkompensator", "Im Aufzug erwarteten alle, dass ich ihn repariere. Ich habe an der Tür gerüttelt und 'Fluxkompensator' gemurmelt. Da fuhr er von allein weiter. Einer wollte meine Karte."] 
            }
        ]
    },
    {
        id: "cof_miracle_1",
        title: "Das kleine Wunder",
        text: "Die Maschine macht seltsame Geräusche, rattert... und produziert dann den perfekten Kaffee. Perfekte Temperatur, haselnussbraune Crema, duftet wie in Italien. Ein statistischer Ausreißer. Ein Einhorn in Tassenform.",
        opts: [
            { 
                t: "Foto für Insta machen", 
                next: "path_miracle_insta", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "Das muss dokumentiert werden! Du arrangierst deine Brille und einen Stift dekorativ daneben. '#OfficeLife #Grindset #Blessed'. Aber ein Foto reicht nicht...",
                d: ["#Blessed", "Die Maschine hat einen perfekten Kaffee gemacht, mit Crema wie in Italien. Ich habe ihn fotografiert, mit Brille und Stift daneben. Beim siebten Bild war die Crema weg."] 
            },
            { 
                t: "Ihn dem Chef bringen",
                rep: { "Dr. Wichtig": 5 },				
                next: "path_miracle_boss", 
                m: 5, l: -5, a: 5, b: -15, 
                r: "Du denkst strategisch. Du trägst den heiligen Gral vorsichtig ins Chef-Büro. 'Hier Chef, der ist besonders gut heute.' Er guckt überrascht.",
                d: ["Den Gral ins Chefbüro", "Einmal im Jahr macht die Maschine alles richtig. Ich habe die Tasse, ohne zu atmen, zu Dr. Wichtig getragen und auf den Tisch gestellt. Er sah nach, ob etwas darunter lag."] 
            },
            { 
                t: "Sofort andächtig genießen", 
                m: 10, l: 5, a: -25, b: 0, 
                r: "Du trinkst in kleinen Schlucken. Jeder Schluck heilt deine Seele ein wenig. Du ignorierst das Telefon und die Welt. Für 5 Minuten ist alles gut.",
                d: ["In kleinen Schlucken", "Die Kaffeemaschine hat heute aus Versehen einen richtigen Kaffee gemacht. Ich habe ihn im Stehen am Fenster getrunken, fünf Minuten lang. Das Telefon hat geklingelt und dann aufgehört."] 
            }
        ]
    },
    {
        id: "cof_miracle_2a",
        title: "Das Influencer-Debakel",
        reqStory: "path_miracle_insta",
        text: "Du versuchst, den perfekten Winkel zu finden. Du steigst auf deinen Bürostuhl, machst ein Duckface und hältst die Tasse in die Kamera. Die Tür geht auf. Der ganze Vorstand steht da und starrt dich an. Du stehst auf dem Stuhl. Mit gespitzten Lippen.",
        opts: [
            { 
                t: "Foto posten & Kündigung erwarten", 
                m: 2, l: 10, a: -10, b: 5, 
                r: "Du drückst ab. Das Foto ist unscharf und dein Gesichtsausdruck ist irre. Aber hey: 3 Likes von Bots! Der soziale Abstieg war es wert.",
                d: ["Drei Likes", "Der Vorstand hat mich auf dem Bürostuhl angetroffen, mit gespitzten Lippen und einer Tasse in der Hand. Ich habe trotzdem abgedrückt. Drei Likes, zwei davon verkaufen Sonnenbrillen."] 
            },
            { 
                t: "So tun, als wäre das eine Yoga-Übung", 
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du dehnst dich langsam. 'Büro-Gymnastik! Wichtig für den Rücken!' Niemand kauft es dir ab. Der Vorstand geht kopfschüttelnd weiter. Du möchtest im Boden versinken.",
                d: ["Büro-Gymnastik", "Ich stand für ein Foto auf dem Stuhl, als der Vorstand hereinkam. Gut für den Rücken, habe ich gesagt und mich gedehnt. Dabei hat es geknackt, das war echt."] 
            }
        ]
    },
    {
        id: "cof_miracle_2b",
		char: "Dr. Wichtig",
        title: "Perlen vor die Säue",
        reqStory: "path_miracle_boss",
        text: "Der Chef freut sich. 'Müller! Sie lesen Gedanken!' Er nimmt die Tasse mit dem perfekten Kaffee... und kippt drei Päckchen Süßstoff und einen Schuss laktosefreie H-Milch hinein. Die Crema zerfällt sofort zu grauer Plörre.",
        opts: [
            { 
                t: "'Das war ein Grand Cru!'", 
				rep: { "Dr. Wichtig": -2 },
                m: 5, l: 5, a: -10, b: 5, 
                r: "Der Chef schaut nur müde. 'Das ist Kaffee, Müller. Keine Wissenschaft. Gehen Sie arbeiten.' Dein Opfer war umsonst.",
                d: ["Grand Cru", "Dr. Wichtig hat in den besten Kaffee des Jahres drei Päckchen Süßstoff und H-Milch gekippt. Ich habe 'Grand Cru' gesagt. Es sei Kaffee, sagte er, und keine Wissenschaft."] 
            },
            { 
                t: "Innerlich weinen & lächeln", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "'Lecker', schmatzt der Chef. Du hast das Heiligste geopfert und er hat es entweiht. Aber er mag dich jetzt etwas mehr. Dein Herz blutet.",
                d: ["Lecker, sagte er", "Die Crema war haselnussbraun, dann kam die laktosefreie Milch. Dr. Wichtig hat geschmatzt. Ich habe gelächelt und auf einen Punkt an der Wand gesehen, etwa auf Höhe des Lichtschalters."] 
            }
        ]
    },
    {
        id: "cof_silence_1",
        title: "Himmlische Stille",
        text: "Du betrittst die Küche. Sie ist leer. Kein Kühlschrank-Brummen, kein kauender Kollege, kein Tropfen. Einfach nur absolute, goldene Stille. Es ist fast schon... unheimlich friedlich.",
        opts: [
            { 
                t: "Schnell Kaffee & weg", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du traust dem Frieden nicht. Du füllst deinen Becher und verschwindest sofort wieder im sicheren Lärm deines Büros.",
                d: ["Zu still", "Die Küche war leer und völlig still. Ich habe den Becher gefüllt und bin zurück an meinen Platz, wo drei Telefone klingelten. Da ging es wieder."] 
            },
            { 
                t: "Die Augen schließen & genießen", 
                next: "path_silence_jumpscare", 
                m: 5, l: 5, a: -20, b: 0, 
                r: "Du atmest tief ein. Fünf Minuten Zen-Modus. Du spürst, wie dein Blutdruck sinkt. Du bist eins mit dem Universum. Ein seltener Moment des Friedens.",
                d: ["Fünf Minuten", "In der Küche war niemand, nicht einmal der Kühlschrank hat gebrummt. Ich stand mit geschlossenen Augen da. Man hört dann seinen eigenen Pulli."] 
            },
            { 
                t: "Misstrauisch umsehen: 'Wo sind alle?'", 
                next: "path_silence_drill", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du schaust dich um. Niemand da. Auch nicht im Flur. Ein kalter Schauer läuft dir über den Rücken. Irgendwas stimmt hier nicht.",
                d: ["Wo sind alle?", "Niemand in der Küche, niemand im Flur, niemand am Kopierer. Ich habe 'Hallo?' gerufen. Irgendwo tropfte ein Wasserhahn."] 
            }
        ]
    },
    {
        id: "cof_silence_2a",
        title: "Herzinfarkt-Risiko",
        reqStory: "path_silence_jumpscare",
        text: "Du bist gerade tiefenentspannt, da brüllt dir jemand direkt ins Ohr: 'MAHLZEIT!!!'. Es ist der lustige Holger aus der Buchhaltung, der sich angeschlichen hat.",
        opts: [
            { 
                t: "Reflexartig den Stressball werfen", 
                req: "stressball", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "Dein Arm zuckt aus Reflex. Der Stressball trifft Holger am Kopf. 'Au! Spinnst du?!' Jetzt ist er das Opfer. Geschieht ihm recht.",
                d: ["Mahlzeit, am Kopf", "Holger aus der Buchhaltung hat mir 'Mahlzeit!' ins Ohr gebrüllt, als ich gerade die Augen zuhatte. Mein Arm hat den Stressball geworfen, bevor ich gefragt wurde. Er traf die Stirn."] 
            },
            { 
                t: "Vor Schreck Kaffee verschütten", 
                m: 5, l: -5, a: 10, b: 0, 
                r: "Der heiße Kaffee landet auf deinem Hemd. Holger lacht sich schlapp: 'Hahaha, hast du gezuckt!'. Du bist nass, verbrannt und hast Mordgedanken.",
                d: ["Kaffee auf dem Hemd", "Ich stand ganz ruhig in der Küche, bis Holger 'Mahlzeit!' brüllte. Der Kaffee ging auf mein Hemd. Es hat die Form von Portugal, sagt Kevin."] 
            }
        ]
    },
    {
        id: "cof_silence_2b",
        title: "Zurückgelassen",
        reqStory: "path_silence_drill",
        text: "Du schaust aus dem Fenster. Unten auf dem Parkplatz stehen alle Kollegen und winken. Ein Feuerwehrauto fährt vor. Du hast den Feueralarm wegen deiner Noise-Cancelling-Kopfhörer (oder purer Ignoranz) überhört.",
        opts: [
            { 
                t: "Verstecken & hoffen", 
                m: 5, l: 5, a: -5, b: 20, 
                r: "Du duckst dich unter den Tisch. Wenn dich keiner sieht, warst du nie da. Du genießt die sturmfreie Bude, während draußen alle frieren.",
                d: ["Sturmfreie Bude", "Es war Feueralarm, alle standen auf dem Parkplatz, und ich hatte die Kopfhörer auf. Ich habe mich unter den Tisch gesetzt. Durch das Fenster hörte ich, wie sie durchzählten. Zweimal."] 
            },
            { 
                t: "Panisch runterrennen", 
                m: 10, l: -5, a: 10, b: 0, 
                r: "Du sprintest 5 Stockwerke runter. Unten angekommen bist du verschwitzt und außer Atem. Der Sicherheitsbeauftragte notiert deinen Namen: 'Zu spät. Im Ernstfall wären Sie jetzt knusprig.'",
                d: ["Knusprig", "Alle waren schon unten, als ich merkte, dass Feueralarm ist. Fünf Stockwerke Treppe. Der Sicherheitsbeauftragte hat notiert, im Ernstfall wäre ich jetzt knusprig."] 
            }
        ]
    },
    {
        id: "cof_cookie_luck_1",
        title: "Der verwaiste Keks",
        text: "Neben der Zuckerdose liegt ein einzelner, verpackter Premium-Keks (Karamell-Kern). Keine Notiz, kein Besitzer in Sicht. Das Universum meint es gut mit dir.",
        opts: [
            { 
                t: "Einstecken für später", 
                next: "path_cookie_save", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du lässt ihn in deine Tasche gleiten. Das Wissen, eine Not-Ration zu haben, beruhigt dich ungemein. Vorfreude ist die schönste Freude.",
                d: ["Eiserne Reserve", "Neben der Zuckerdose lag ein Keks mit Karamell, einzeln verpackt. Er ist jetzt in meiner Brusttasche. Ich habe heute dreimal nachgesehen, ob er noch da ist."] 
            },
            { 
                t: "Sofort essen", 
                next: "path_cookie_mystery", 
                m: 5, l: 5, a: -10, b: 0, 
                r: "Knister. Mampf. Der Zucker flutet dein Gehirn. Glückshormone kämpfen kurzzeitig gegen den Stress an. Weg ist er.",
                d: ["Ein Keks, herrenlos", "An der Zuckerdose lag ein Karamellkeks ohne Besitzer. Er hatte auch keine Zeit, einen zu bekommen."] 
            }
        ]
    },
    {
        id: "cof_cookie_2a",
        title: "Die Keks-Fee",
        reqStory: "path_cookie_mystery",
        text: "Du kommst zurück an deinen Platz... und da liegt *noch* einer! Mitten auf deiner Tastatur. Wieder Karamell-Kern. Wer macht das? Und warum?",
        opts: [
            { 
                t: "Detektiv spielen", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du untersuchst die Verpackung auf Fingerabdrücke. Nichts. Die Ungewissheit macht dich wahnsinnig. War das der Chef? Oder doch nur die Putzkraft?",
                d: ["Fingerabdrücke", "Auf meiner Tastatur lag noch ein Keks, wieder Karamell. Ich habe die Verpackung mit Grafitstaub aus dem Bleistift untersucht. Jetzt sind meine Finger grau, und den Keks traue ich mich nicht anzufassen."] 
            },
            { 
                t: "Nicht fragen, nur essen", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "Einem geschenkten Gaul schaut man nicht ins Maul. Du isst den zweiten Keks. Du fühlst dich seltsam geliebt von einem unsichtbaren Wohltäter.",
                d: ["Der zweite Keks", "Jemand legt mir Kekse auf die Tastatur. Heute der zweite. Ich habe nicht gefragt und gegessen und danach laut 'Danke' gesagt, in den leeren Raum."] 
            }
        ]
    },
    {
        id: "cof_cookie_2b",
        title: "Der perfekte Moment",
        reqStory: "path_cookie_save",
        text: "Du hast deinen frischen Kaffee in der Hand. Er dampft. Da fällt dir der Keks in deiner Tasche ein. Du holst ihn raus. Die Schokolade ist durch deine Körperwärme leicht angeschmolzen.",
        opts: [
            { 
                t: "Eintunken & genießen", 
                m: 10, l: 5, a: -25, b: 0, 
                r: "Du tunkst den Keks kurz in den heißen Kaffee. Er schmilzt auf der Zunge. Eine Explosion aus Karamell und Röst-Aromen. Für einen Moment ist die Welt perfekt.",
                d: ["Eingetunkt", "Der Keks aus der Zuckerdosenecke war in meiner Tasche weich geworden. Ich habe ihn in den heißen Kaffee getunkt und bis drei gezählt. Bei vier fällt er ab, das weiß ich von früher."] 
            },
            { 
                t: "Krümel-Topping basteln", 
                m: 5, l: 5, a: -15, b: 0, 
                r: "Du zerbröselst den Keks über den Milchschaum. Gourmet-Kaffee 'Marke Eigenbau'. Irgendwo in Italien weint ein Barista, aber hier schmeckt es großartig.",
                d: ["Marke Eigenbau", "Den aufgehobenen Keks über den Milchschaum gebröselt. Kevin hat gefragt, wo man das bestellen kann. Ich habe auf mich gezeigt."] 
            }
        ]
    },
    {
        id: "cof_disaster_1",
        title: "OUT OF ORDER",
        text: "Du brauchst Koffein. Dringend. Aber auf dem Display der Maschine steht nur: 'ERROR 418 - I'm a teapot'. Deine Hände zittern bereits leicht.",
        opts: [
            { 
                t: "Reparieren", 
                req: "screw", 
                next: "path_machine_love", 
                m: 15, l: 0, a: -10, b: -5, 
                r: "Du schraubst die Verkleidung ab und fixierst den Schlauch. Die Maschine surrt dankbar! Der erste Schluck schmeckt nach Sieg (und etwas Kalk).",
                d: ["Ein Schlauch", "Die Maschine behauptete, eine Teekanne zu sein. Es war nur der Schlauch. Nach dem Festziehen hat sie gesummt, und der erste Kaffee schmeckte nach Kalk und Dichtung."] 
            },
            { 
                t: "Die Luftpolsterfolie therapeutisch ploppen", 
                req: "bubble_wrap", 
                next: "path_machine_confused", 
                m: 10, l: 5, a: -15, b: 0, 
                r: "Du setzt dich auf den Boden und ploppst Folie, bis das Zittern aufhört. *Plopp. Plopp.* Kein Kaffee, aber zumindest kein Mord.",
                d: ["Plopp", "Kein Kaffee, die Maschine hält sich für eine Teekanne. Ich habe mich auf den Küchenboden gesetzt und Luftpolsterfolie geploppt, bis die Hände ruhig waren. Zwei Reihen habe ich übrig gelassen, für schlimmere Tage."] 
            },
            { 
                t: "Dagegen treten", 
                next: "path_machine_war", 
                m: 5, l: 0, a: 15, b: 0, 
                r: "BAM! Du trittst gegen das Gehäuse. Ein Schwall heißes Wasser läuft über deine Schuhe. Die Maschine piept wütend.",
                d: ["Wasser in den Schuhen", "Die Kaffeemaschine zeigte Fehler 418, und ich habe zugetreten. Heißes Wasser lief über beide Schuhe. Beim Gehen hat es noch lange gequietscht."] 
            }
        ]
    },
    {
        id: "cof_disaster_2a",
        title: "Die Rache der Maschine",
        reqStory: "path_machine_war",
        text: "Du kommst zurück. Das Display leuchtet rot. Der Text läuft als Laufschrift durch, weil er so lang ist: 'ERROR 418.666.KICK_DETECTED.USER_BLACKLISTED.SELF_DEFENSE_MODE_ACTIVE.38472.DO_NOT_TOUCH'. Es riecht verbrannt.",
        opts: [
            { 
                t: "Den Stecker ziehen und den Krieg beenden", 
                m: 5, l: 0, a: -10, b: 10, 
                r: "Du ziehst den Stecker. Das rote Licht erlischt langsam wie das Auge von HAL 9000. Du hast gewonnen... vorerst.",
                d: ["Stecker gezogen, vorerst", "Die Kaffeemaschine hat mich nach dem Tritt gesperrt, mit Laufschrift. Ich habe den Stecker gezogen. Das rote Licht ging sehr langsam aus. Ich bin noch stehen geblieben, bis es ganz weg war."] 
            },
            { 
                t: "Vorsichtig nähern", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "Die Maschine spuckt plötzlich kochenden Dampf aus. Als hätte sie nur auf dich gewartet! Du weichst zurück. Das Ding ist bösartig.",
                d: ["Sie hat gewartet", "Seit ich die Maschine {since} getreten habe, steht 'Do not touch' auf dem Display. Ich bin näher herangegangen. Sie hat Dampf gespuckt, genau auf Höhe meiner Hand."] 
            }
        ]
    },
    {
        id: "cof_disaster_2b",
        title: "System Overload",
        reqStory: "path_machine_love",
        text: "Die Maschine blinkt wild in allen Farben. Fehlercode: 'ERROR 200.OK.BUT.HEARTBEAT.OVERFLOW.999999.USER_IS_MY_HERO.CALC_LOVE.DIV_BY_ZERO'. Sie scheint so aufgeregt über deine Rückkehr zu sein, dass sie abstürzt.",
        opts: [
            { 
                t: "Gut zureden: 'Ganz ruhig, Brauner'", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "Du streichelst das Gehäuse. Das Blinken wird langsamer. Sie braut dir einen 'Special Espresso' mit doppelter Crema. Schmeckt nach Zuneigung.",
                d: ["Special Espresso", "Die Maschine blinkte in allen Farben, weil ich wiederkam. Ich habe ihr gut zugeredet. Es gab einen Espresso, der auf keiner Taste steht, und Gabi hat die ganze Zeit in der Tür gestanden."] 
            },
            { 
                t: "Einmal fest draufhauen", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Alte Schule. Die Maschine ist beleidigt und geht zurück auf Standard-Einstellungen. Der Kaffee ist okay, aber die Magie ist weg.",
                d: ["Werkseinstellungen", "Die reparierte Kaffeemaschine zeigte 'User is my hero' und stürzte ab. Ich habe draufgehauen. Jetzt macht sie normalen Kaffee und sagt 'Bitte warten'."] 
            }
        ]
    },
    {
        id: "cof_disaster_2c",
        title: "Philosophischer Fehler",
        reqStory: "path_machine_confused",
        text: "Das Display zeigt jetzt Zahlenkolonnen: 'ERROR 503.PLOPP.UNDEFINED.WHAT_IS_PURPOSE.BUBBLE_LOGIC_EXCEPTION.7463.8291.000'. Die Maschine versucht anscheinend, den Sinn deiner Bubble-Wrap-Aktion zu berechnen.",
        opts: [
            { 
                t: "Zurückploppen", 
                req: "bubble_wrap", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du ploppst eine Blase. Die Maschine piept einmal. Du ploppst nochmal. Sie piept zweimal. Ihr habt eine Ebene der Verständigung gefunden.",
                d: ["Einmal, zweimal", "Ich habe vor der Kaffeemaschine eine Blase geploppt, und sie hat einmal gepiept. Dann zwei, dann drei. Bei sieben hat sie sich verzählt oder ich mich."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du lässt sie rechnen. Soll sie doch Pi berechnen, solange sie irgendwann wieder Kaffee gibt.",
                d: ["Sie rechnet noch", "Die Maschine zeigt Zahlenkolonnen, seit ich {since} neben ihr Folie geploppt habe. Ich habe sie rechnen lassen und Wasser getrunken."] 
            }
        ]
    },
    {
        id: "cof_sugar_1",
        blockStory: "path_bernd_snitch",
        title: "Der Zucker-Baron",
        text: "Du hörst ein hektisches Rascheln. Bernd (Vertrieb) steht gebückt vor dem Vorratsschrank. Seine Anzugtaschen beulen sich verdächtig aus. Er schwitzt. 'Psst! Die da oben wollen rationalisieren! Der Great Reset kommt! Ich sichere das weiße Gold!' Er starrt dich irre an. 'Bist du dabei oder bist du ein Schaf?'",
        opts: [
            { 
                t: "'Ich sags dem Chef.'", 
                next: "path_sugar_embargo", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 0, a: 10, b: -10, 
                r: "Bernds Augen verengen sich zu Schlitzen. 'Du wirst es bereuen. Wenn die Krise kommt, kommst du angekrochen!' Er verschwindet im Schatten des Kopierraums. Du hast dir einen mächtigen Feind gemacht.",
                d: ["Du wirst angekrochen kommen", "Bernd hat den Vorratsschrank leer geräumt, wegen des Great Reset. Ich habe mit Dr. Wichtig gedroht. Er ist im Kopierraum verschwunden, rückwärts, mit raschelnden Taschen."] 
            },
            { 
                t: "'Was kostet das Gramm?'", 
                next: "path_sugar_dealer", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Bernd zieht einen Taschenrechner. 'Tagespreis schwankt. Aber für dich... Tausch gegen Tackerklammern?' Ihr verhandelt kurz. Du lässt ihn gewähren.",
                d: ["Gegen Tackerklammern", "Bernd hortet den Zucker der Firma und nimmt Tauschware. Wir haben uns auf Tackerklammern geeinigt. Er hat den Tageskurs auf der Rückseite einer Reisekostenabrechnung stehen."] 
            },
            { 
                t: "'Gib mir 20 Prozent!'", 
                next: "path_sugar_junkie", 
                m: 5, l: 10, a: -10, b: 0, 
                r: "Bernd grinst breit (ein Goldzahn blitzt auf). 'Guter Mann. Diversifizierung ist alles.' Er schaufelt dir drei Handvoll Päckchen in die Tasche. Ihr nickt euch verschwörerisch zu. Das Kartell steht.",
                d: ["Zwanzig Prozent", "Statt Bernd wegen des Zuckers zu melden, bin ich eingestiegen. Drei Handvoll Päckchen liegen in meiner Tasche. Beim Hinsetzen knirscht es."] 
            }
        ]
    },
    {
        id: "cof_sugar_2a",
        blockStory: "path_bernd_snitch",
        title: "Der Margin Call",
        reqStory: "path_sugar_junkie",
        text: "Bernd fängt dich ab. Er vibriert förmlich. Seine Pupillen sind riesig, überall an seinem Mund kleben weiße Krümel. 'Der Markt ist gecrasht! Ich hab alles selbst verbraucht! Ich brauche meine Einlage zurück! Hast du den Stoff?!'",
        opts: [
            { 
                t: "Den Preis hochtreiben", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "'Angebot und Nachfrage, Bernd.' Du verlangst seine Bürostuhl-Armlehnen im Tausch. Er wimmert, stimmt aber zu. Du bist jetzt der neue Baron.",
                d: ["Der neue Baron", "Bernd hat seinen Zucker selbst gegessen und brauchte meinen. Ich habe seine Armlehnen dafür genommen. Er sitzt jetzt mit den Händen im Schoß, und mein Stuhl hat vier."] 
            },
            { 
                t: "Ihm den Zucker zurückgeben", 
                m: 5, l: 0, a: 0, b: -5, 
                r: "Du gibst ihm die Päckchen. Er reißt drei gleichzeitig auf und kippt sie sich pur in den Rachen. 'Ohhh ja... Mama ist zuhause.' Er wird sofort ruhig und sinkt an der Wand herunter. Krise abgewendet.",
                d: ["Mama ist zuhause", "Bernd stand zitternd vor mir, mit Zucker am Mund. Ich habe ihm meine Päckchen gegeben. Er hat drei auf einmal aufgerissen und sich an der Wand hinuntergleiten lassen."] 
            }
        ]
    },
    {
        id: "cof_sugar_2b",
        blockStory: "path_bernd_snitch",
        title: "Das Embargo",
        reqStory: "path_sugar_embargo",
        text: "Kaffee wäre da. Die Zuckerdose ist leer. Stattdessen klebt ein Zettel daran: 'Wegen Lieferkettenproblemen temporär außer Betrieb. Gez. Bernd'. Bernd sitzt drei Tische weiter auf einem Thron aus Kopierpapier und grinst dich böse an.",
        opts: [
            { 
                t: "Den Bunker stürmen", 
                m: 10, l: 0, a: -5, b: 10, 
                r: "Du stürzt dich auf seinen Papierturm. Bernd quietscht. Zuckerpäckchen regnen wie Konfetti durch das Büro. Die Kollegen jubeln und plündern mit. Die Revolution war erfolgreich!",
                d: ["Zucker wie Konfetti", "Bernd saß auf einem Thron aus Kopierpapier und hatte allen den Zucker weggenommen. Ich bin hineingesprungen. Es hat Päckchen geregnet, und Gabi hat zwei Taschen voll mitgenommen."] 
            },
            { 
                t: "Kapitulieren & betteln", 
                m: 5, l: -10, a: 20, b: 0, 
                r: "Du kriechst zu Kreuze. 'Bitte, Bernd. Nur ein Löffel.' Er schnippt dir ein einzelnes Krümelchen zu. 'Das macht dann 5 Euro Bearbeitungsgebühr.' Es ist demütigend.",
                d: ["Ein Krümel", "Bernd gibt den Zucker nur noch gegen Bitten heraus. Ich habe gebeten. Er hat mir einen Krümel zugeschnippt und fünf Euro Bearbeitungsgebühr verlangt."] 
            }
        ]
    },
    {
        id: "cof_sugar_2c",
        blockStory: "path_bernd_snitch",
        title: "Schwarzmarkt",
        reqStory: "path_sugar_dealer",
        text: "Im Flur herrscht reges Treiben. Bernd hat einen kleinen Stand aufgebaut. Er verkauft Zucker gegen Kugelschreiber, Post-its und Kantinen-Gutscheine. Das Geschäft brummt.",
        opts: [
            { 
                t: "Zum Chef gehen und auspacken", 
                m: 5, l: 0, a: 10, b: 10, 
                r: "Der Chef kommt, sieht das Geschäft... und kauft selbst zwei Päckchen für sein Meeting. 'Aus der Portokasse, Bernd.' Du hast den Glauben an das System verloren.",
                d: ["Aus der Portokasse", "Ich habe Dr. Wichtig zu Bernds Zuckerstand geführt, damit das aufhört. Er hat zwei Päckchen gekauft und um einen Beleg gebeten."] 
            },
            { 
                t: "Als Sicherheitsdienst anheuern", 
                m: 10, l: 10, a: -10, b: 0, 
                r: "Du verschränkst die Arme und schaust böse, damit niemand klaut. Bernd beteiligt dich am Gewinn (zwei Textmarker). Ein lukrativer Nebenjob.",
                d: ["Zwei Textmarker", "Heute eine halbe Stunde lang mit verschränkten Armen neben Bernds Zuckerstand gestanden, als Sicherheitsdienst. Bezahlt wurde ich in Textmarkern. Der gelbe ist fast leer."] 
            }
        ]
    },
    {
        id: "cof_mold_1",
        title: "Kühlschrank-Exkursion",
        text: "Ganz hinten im Kühlschrank steht ein Joghurt. Das Verfallsdatum ist 'Mai 2012'. Er pulsiert leicht in neon-grün. Als du dich näherst, formen sich auf der Oberfläche pelzige Buchstaben: 'H...U...N...G...E...R'.",
        opts: [
            { 
                t: "Die Tür zuwerfen und fliehen", 
                next: "path_mold_civ", 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Aus den Augen, aus dem Sinn. Du klebst einen Zettel 'DEFEKT' an den Kühlschrank. Soll sich die Nachtschicht mit der neuen Lebensform rumschlagen.",
                d: ["Fremde Lebensform", "Im Kühlschrank stand ein Joghurt von 2012, und auf ihm wuchs das Wort 'Hunger'. Ich habe ein Schild an die Tür geklebt und die Tür geschlossen. In dieser Reihenfolge."] 
            },
            { 
                t: "Ihm ein Zuckerpäckchen opfern", 
                next: "path_mold_ally", 
                m: 5, l: -5, a: -10, b: 0, 
                r: "Du streust Zucker hinein. Der Pilz absorbiert ihn glücklich und rülpst leise. Eine piepsige Stimme in deinem Kopf sagt: 'WIR DIENEN DEM MEISTER.' Du hast jetzt einen ekligen Freund.",
                d: ["Wir dienen dem Meister", "Ein leuchtender Joghurt hat heute ein Päckchen Zucker von mir bekommen. Er hat gerülpst. Danach war in meinem Kopf eine Stimme, die ich nicht kenne, sehr höflich."] 
            },
            { 
                t: "Mit Desinfektionsmittel angreifen", 
                next: "path_mold_war", 
                m: 10, l: 5, a: 15, b: 0, 
                r: "Du sprühst Sagrotan. Der Pilz zischt aggressiv wie eine Katze! Er zieht sich zurück, aber du hörst ihn im Abfluss kichern. Das ist noch nicht vorbei.",
                d: ["Er hat gefaucht", "Mit Sagrotan gegen einen Joghurt vorgegangen, der sich bewegt hat. Er fauchte. Dann war er weg, und seitdem kichert es im Abfluss."] 
            }
        ]
    },
    {
        id: "cof_mold_2a",
        title: "Die Symbiose",
        reqStory: "path_mold_ally",
        text: "Du öffnest den Kühlschrank wieder. Der Joghurt ist gewachsen. 'MEISTER', piepst es. 'DER FEIND (CHEF) HAT SEIN SANDWICH HIER GELAGERT. SOLLEN WIR ES... GESCHMACKLICH OPTIMIEREN?'",
        opts: [
            { 
                t: "Höflich ablehnen und den Frieden wahren", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "'WIE DU WÜNSCHST.' Der Pilz wirkt enttäuscht, formt aber ein Herzchen für dich. Es ist süß, aber auch extrem widerlich.",
                d: ["Ein Herzchen aus Schimmel", "Der Joghurt, dem ich {since} Zucker gegeben habe, wollte das Sandwich von Dr. Wichtig befallen. Ich habe abgelehnt. Er hat mir ein Herz geformt, grün, mit Pelz."] 
            },
            { 
                t: "Befehl geben: 'Zugriff!'",
                rep: { "Dr. Wichtig": -2 },				
                m: 5, l: 10, a: -20, b: 20, 
                r: "Der Pilz wubbelt fröhlich rüber zum Sandwich. Später hörst du den Chef brüllen: 'Warum schmeckt mein Brot nach Blaubeere und Rache?!'. Du grinst böse.",
                d: ["Blaubeere und Rache", "Ich habe einem Schimmelpilz einen Befehl gegeben, und er hat ihn ausgeführt. Dr. Wichtig fragte durch die ganze Etage, warum sein Brot nach Blaubeere schmeckt."] 
            }
        ]
    },
    {
        id: "cof_mold_2b",
        title: "Sporen-Alarm",
        reqStory: "path_mold_war",
        text: "Du willst dir Milch holen, aber der Joghurt hat eine Falle gebaut! Sobald das Licht angeht, schießt eine Wolke grüner Sporen direkt in dein Gesicht. Er verteidigt sein Territorium!",
        opts: [
            { 
                t: "Husten & Weinen", 
                m: 10, l: -5, a: 20, b: 0, 
                r: "Du hustest dir die Seele aus dem Leib. Deine Augen brennen. Der Joghurt scheint höhnisch zu lachen. Du hast den Kampf gegen ein Molkerei-Produkt verloren.",
                d: ["Gegen ein Molkereiprodukt", "Beim Griff nach der Milch hat mir der Joghurt mit dem Sagrotan im Pelz eine Sporenwolke ins Gesicht geschossen. Ich habe zehn Minuten gehustet. Er hatte sich vorbereitet, ich nicht."] 
            },
            { 
                t: "Deo und Feuerzeug zum Flammenwerfer kombinieren", 
                m: 5, l: -5, a: -10, b: 10, 
                r: "Du brennst das Fach aus. Es stinkt bestialisch, aber der Feind ist vernichtet. Der Hausmeister wird Fragen stellen, aber du hast gesiegt.",
                d: ["Deo und Feuerzeug", "Der alte Joghurt hatte sein Fach verteidigt. Ich habe es ausgebrannt, mit Deo und einem Feuerzeug. Es riecht jetzt nach Sport und Käse, und Egon wird fragen."] 
            }
        ]
    },
    {
        id: "cof_mold_2c",
        title: "Die Zivilisation",
        reqStory: "path_mold_civ",
        text: "Du wagst einen Blick. Im Gemüsefach hat sich was getan. Der Pilz hat kleine Häuser aus altem Käse gebaut. Winzige Pilz-Männchen reiten auf Kakerlaken. Sie haben das Rad erfunden.",
        opts: [
            { 
                t: "Mit dem Kühlschranklicht Gott spielen", 
                m: 20, l: 0, a: -15, b: 0, 
                r: "Du machst das Kühlschranklicht an und aus. Die kleinen Wesen fallen auf die Knie und beten dich an. 'DER LICHTBRINGER!'. Das tut deinem Ego gut.",
                d: ["Der Lichtbringer", "Im Gemüsefach leben jetzt Leute. Sie haben Häuser aus altem Käse. Ich habe das Kühlschranklicht an- und ausgemacht, und sie sind auf die Knie gefallen. Ich habe es noch viermal gemacht."] 
            },
            { 
                t: "Alles in den Müll schieben", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "Du beendest die Geschichte brutal mit einem Müllbeutel. Ein ganzes Universum, vernichtet in Sekunden. Du fühlst dich kurz schlecht, dann holst du dir deine Milch.",
                d: ["Ein Müllbeutel", "Der Schimmel im Gemüsefach hatte Häuser gebaut und das Rad erfunden. Ich brauchte Milch. Es ist alles in einem Beutel, und ich habe ihn langsam hinuntergetragen."] 
            }
        ]
    },
    {
        id: "cof_catering_1",
        title: "Die Reste der Macht",
        text: "Das Meeting der Geschäftsleitung ist vorbei. Auf dem Mahagoni-Tisch stehen die Reste. Lachs-Brötchen, Kaviar-Häppchen, Premium-Kaffee. Niemand ist zu sehen.",
        opts: [
            { 
                t: "Pflichtbewusst aufräumen", 
                next: "path_cat_cleanup", 
				rep: { "Dr. Wichtig": 5 },
                m: 15, l: -15, a: 5, b: -5, 
                r: "Du räumst Teller weg. Dabei findest du unter dem Stuhl des Chefs einen Zettel: 'TOP SECRET: Liste der Mitarbeiter, die wir feuern wollen'. Dein Name steht nicht drauf... noch nicht.",
                d: ["Eine Liste unter dem Stuhl", "Nach dem Meeting der Geschäftsleitung habe ich die Teller weggeräumt. Unter dem Chefstuhl lag eine Liste, wer entlassen werden soll. Ich stehe nicht darauf. Ich habe auch auf der Rückseite nachgesehen."] 
            },
            { 
                t: "Gierig alles aufessen", 
                next: "path_cat_eat", 
                m: 10, l: 15, a: -15, b: 0, 
                r: "Du stopfst dich voll wie ein Hamster. Lachs, Trauben, Käse. Für zehn Minuten lebst du wie der Vorstand. Leider hast du jetzt einen fetten Remouladen-Fleck auf dem Hemd.",
                d: ["Zehn Minuten Vorstand", "Lachs, Trauben, Käse, alles übrig vom Meeting der Geschäftsleitung. Ich habe im Stehen gegessen, mit beiden Händen. Der Remouladenfleck sitzt genau über der Hemdtasche."] 
            },
            { 
                t: "Nur den Kaffee klauen", 
                next: "path_cat_gossip", 
                m: 5, l: -10, a: -5, b: 0, 
                r: "Du füllst deinen Becher mit dem guten 'Arabica Gold'. Sabine von HR fängt dich an der Tür ab. Sie grinst wissend. Sie hat dich gesehen.",
                d: ["Arabica Gold", "Nur den Kaffee genommen, aus der Kanne der Geschäftsleitung. Sabine stand in der Tür. Sie hat nichts gesagt und sehr freundlich gelächelt."] 
            }
        ]
    },
    {
        id: "cof_catering_2a",
		char: "Dr. Wichtig",
        title: "Heikle Informationen",
        reqStory: "path_cat_cleanup",
        text: "Der Chef kommt hektisch zurück. Er sucht genau diesen Zettel. Er sieht dich an, Panik in den Augen. 'Müller! Haben Sie hier... Papierkram gesehen?'",
        opts: [
            { 
                t: "'Hier ist er, Chef.'", 
				rep: { "Dr. Wichtig": -5 },
                m: 5, l: -5, a: -5, b: 5, 
                r: "Er reißt ihn dir aus der Hand. Statt Dankbarkeit siehst du Kälte. Er weiß jetzt, dass DU Bescheid weißt. 'Vergessen Sie das. Sofort.' Du stehst jetzt auf seiner Beobachtungsliste.",
                d: ["Hier ist er, Chef", "Dr. Wichtig suchte seinen Zettel, und ich habe ihn ihm gegeben. Er weiß jetzt, dass ich die Namen kenne. Im Aufzug hat er mich danach angesehen wie ein Dokument."] 
            },
            { 
                t: "Den Zettel einfach aufessen", 
				rep: { "Dr. Wichtig": 2 },
                m: 5, l: 5, a: 15, b: -10, 
                r: "Du starrst ihm in die Augen, steckst das Papier in den Mund und schluckst es runter. 'Ich habe nichts gesehen, Chef.' Er nickt langsam, tief beeindruckt. 'Guter Mann. Loyalität schmeckt bitter, was?'",
                d: ["Den Zettel gegessen", "Dr. Wichtig fragte nach dem Zettel mit den Kündigungen. Ich habe ihn gegessen, vor seinen Augen. 'Loyalität schmeckt bitter', sagte er. Es war Recyclingpapier."] 
            }
        ]
    },
    {
        id: "cof_catering_2b",
		char: "Dr. Wichtig",
        title: "Beweislast",
        reqStory: "path_cat_eat",
        text: "Du läufst dem Chef in die Arme. Er starrt auf den riesigen Fettfleck auf deinem Hemd und die Krümel im Mundwinkel. 'Müller? Haben Sie etwa vom Vorstandsbuffet gegessen?'",
        opts: [
            { 
                t: "'Habe mein Pausenbrot gegessen.'", 
                rep: { "Dr. Wichtig": -2 },	      
                m: 2, l: 5, a: 5, b: 0, 
                r: "Du zeigst auf den Fleck. 'Leberwurst, Chef. Ganz übel.' Er rümpft die Nase und geht auf Abstand. 'Waschen Sie sich. Sie riechen nach Fisch.' Du bist entkommen.",
                d: ["Leberwurst", "Dr. Wichtig sah den Fleck auf meinem Hemd und fragte nach dem Vorstandsbuffet. Leberwurst, habe ich gesagt. Er ist zurückgewichen, ich röche nach Fisch."] 
            },
            { 
                t: "'Das muss weg, wird ja schlecht!'",
                rep: { "Dr. Wichtig": -5 },				
                m: 5, l: 0, a: -10, b: 10, 
                r: "'Das ist 50€-Lachs, Müller! Das ist kein Hundefutter!' Er ist stinksauer über deine Respektlosigkeit. Das gibt eine Abmahnung wegen Mundraub.",
                d: ["Fünfzig-Euro-Lachs", "'Das wird ja schlecht', habe ich zu Dr. Wichtig gesagt, mit Remoulade am Hemd. Er nennt es Mundraub. Es war der Lachs für fünfzig Euro, das wusste ich beim Essen nicht."] 
            }
        ]
    },
    {
        id: "cof_catering_2c",
        title: "Ein 'kleiner' Gefallen",
        reqStory: "path_cat_gossip",
        text: "Sabine blockiert den Weg. 'Ich verrate dich nicht wegen dem Kaffee... aber mein Drucker macht so komische Geräusche. Kannst du mal *ganz kurz* gucken? Bitte!'",
        opts: [
            { 
                t: "'Oh Gott! Ist das eine Spinne?!'", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du zeigst panisch hinter sie. Sabine kreischt und springt zur Seite. Du nutzt das Chaos und rennst weg. Nicht elegant, aber effektiv.",
                d: ["Eine Spinne!", "Sabine wollte mich wegen des Vorstandskaffees erpressen, mit ihrem Drucker. Ich habe hinter sie gezeigt und 'Spinne!' gerufen. Bis zum Treppenhaus bin ich gekommen, ohne mich umzudrehen."] 
            },
            { 
                t: "Die Erpressung schlucken und helfen", 
                m: 45, l: -15, a: 25, b: -15, 
                r: "Klassischer Fehler. Es war nicht der Drucker, es war der Treiber. Und das Netzwerk. Du bist 45 Minuten gefangen. Sabine erzählt dir dabei ihre ganze Lebensgeschichte. Du hasst dich selbst.",
                d: ["Ganz kurz", "Sabine hatte mich mit dem Kaffee der Geschäftsleitung gesehen und wollte dafür, dass ich ganz kurz nach ihrem Drucker schaue. Fünfundvierzig Minuten. Ich weiß jetzt, wie ihre Schwester heiratet."] 
            }
        ]
    },
    {
        id: "cof_bulletin_board",
        title: "Warten auf das schwarze Gold",
        text: "Der Ladebalken der Maschine klebt seit einer gefühlten Ewigkeit bei 99%. Ein einzelner Tropfen fällt in Zeitlupe. Die Spannung ist kaum auszuhalten.",
        opts: [
            { 
                t: "Die Zeit mit Kevin totschlagen",
                rep: { "Kevin": 5 },
                m: 10, l: 10, a: -10, b: 5, 
                r: "Kevin textet dich mit seinem 'Gaming-Teppich' zu. Es ist furchtbar, aber immerhin hältst du am Ende einen frischen, heißen Kaffee in der Hand.",
                d: ["Gaming-Teppich", "Der Kaffee stand bei 99 Prozent, und Kevin hat mir so lange von seinem Gaming-Teppich erzählt. Er ist beleuchtet. Der Teppich."] 
            },
            { 
                t: "Ungeduldig wippen & zurückrennen", 
                m: 2, l: -5, a: 5, b: 0, 
                r: "Du hältst es nicht mehr aus und reißt den Becher weg. Ein heißer Tropfen landet auf deinem Hemd, aber du bist sofort wieder am Platz.",
                d: ["Bei 99 Prozent", "Der Balken an der Kaffeemaschine kam nicht über 99 Prozent. Ich habe den Becher weggezogen. Der letzte Prozent ist auf meinem Hemd."] 
            },
            { 
                t: "Das 'Schwarze Brett' studieren", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "CMD:OPEN_BOARD"
            }
        ]
    },
	{
        id: "cof_lore_2c",
		char: "Kevin",
        title: "Gerüchteküche",
        reqStory: "path_lore_ignore",
        text: "Du triffst Kevin in der Küche. Er grinst breit und wedelt mit einem Aktenordner. 'Rate mal, was ich im Serverraum gefunden habe? Die HR-Liste! Ich werde alle erpressen!'",
        opts: [
            { 
                t: "Ihn beim Chef verpfeifen", 
                rep: { "Dr. Wichtig": 10, "Kevin": -20 },
                m: 10, l: -5, a: -5, b: -15, 
                r: "Du rufst Dr. Wichtig an. Kurz darauf wird Kevin von zwei Sicherheitsleuten abgeführt. Dein Standing beim Chef ist gestiegen.",
                d: ["Von zwei Leuten abgeführt", "Kevin wollte mit der Liste aus der Personalabteilung alle erpressen. Ich habe Dr. Wichtig angerufen. Zwei Männer vom Sicherheitsdienst haben Kevin abgeholt. Er hatte noch die Kopfhörer um den Hals."] 
            },
            { 
                t: "Ihn warnen", 
                rep: { "Kevin": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "'Kevin, HR sucht danach. Verbrenn das.' Er wird bleich. 'Oh... danke, Bro.' Er rennt zum Schredder.",
                d: ["Verbrenn das", "Kevin stand mit der HR-Liste in der Küche und hatte Pläne. HR sucht danach, habe ich ihm gesagt. So schnell habe ich ihn noch nie zum Schredder laufen sehen."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Nicht dein Problem. 10 Minuten später hörst du Schreie aus dem HR-Büro. Tja.",
                d: ["Schreie aus der Personalabteilung", "Kevin hat die HR-Liste gefunden, wegen der ich {since} nichts gesagt habe. Er wollte damit alle erpressen. Zehn Minuten später hat in der Personalabteilung jemand geschrien. Es klang nicht nach Kevin."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_1",
		char: "Kevin",
        title: "Kevins Upgrade",
        text: "Kevin hat die Rückwand der Kaffeemaschine abgeschraubt und einen Raspberry Pi an die Platine gelötet. 'Ich installiere Doom auf dem Display. Und ich habe die Wassertemperatur auf 105 Grad übertaktet. Willst du den ersten Testlauf machen?'",
        opts: [
            { 
                t: "'Ich trinke heute... Tee.'", 
                next: "path_kevin_hack_ignore", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Du verlässt die Küche, bevor du als Mitschuldiger identifiziert werden kannst.",
                d: ["Heute Tee", "Kevin hatte die Kaffeemaschine offen und einen Raspberry Pi darin. 105 Grad, sagte er. Ich habe gesagt, ich trinke heute Tee, und bin gegangen, ehe jemand kam."] 
            },
            { 
                t: "'Bau das sofort zurück!'", 
                next: "path_kevin_hack_stop", 
                rep: { "Kevin": -5 }, 
                m: 10, l: -5, a: 5, b: -5, 
                r: "Du zwingst ihn, die Kabel zu trennen. Kevin mault: 'Hier wird Innovation echt klein gehalten.' Die Maschine sieht wieder normal aus.",
                d: ["Innovation, klein gehalten", "Kevin wollte Doom auf der Kaffeemaschine spielen. Ich habe neben ihm gestanden, bis jedes Kabel wieder ab war. Eins hat er in der Tasche, das hat mir sein Gesicht gesagt."] 
            },
            { 
                t: "'Kann sie auch Bitcoin minen?'", 
                next: "path_kevin_hack_help", 
                rep: { "Kevin": 10 }, 
                m: 5, l: -5, a: -10, b: 10, 
                r: "Kevin leuchtet förmlich. 'Gute Idee! Ich leite den Strom vom Kühlschrank um.' Ihr bastelt kurz weiter. Es riecht leicht nach verschmortem Plastik.",
                d: ["Strom vom Kühlschrank", "Mit Kevin die Kaffeemaschine umgebaut, sie soll jetzt auch Bitcoin schürfen. Den Strom nimmt sie vom Kühlschrank. Es roch nach Plastik, und wir haben beide gesagt, das sei normal."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_2a",
        title: "Lauwarme Plörre",
        reqStory: "path_kevin_hack_stop",
        text: "Die Kaffeemaschine blinkt grün: 'SAFE MODE'. Der Kaffee kommt mit exakt 60 Grad heraus und schmeckt wässrig. Kevin hat aus Trotz die Spar-Einstellungen aktiviert.",
        opts: [
            { 
                t: "Trinken und leiden", 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Es schmeckt nach Kompromiss und Traurigkeit. Dein Koffeinspiegel steigt kaum.",
                d: ["Exakt 60 Grad", "Seit ich Kevin den Umbau verboten habe, läuft die Maschine im 'Safe Mode'. Der Kaffee ist lauwarm und sehr durchsichtig. Ich habe ihn ausgetrunken und dabei Kevin angesehen."] 
            },
            { 
                t: "Kevin suchen", 
                rep: { "Kevin": -2 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du findest ihn nicht. Er versteckt sich wohl im Lager. Du bleibst müde.",
                d: ["Kevin ist nicht da", "Der Kaffee kommt mit sechzig Grad, das war Kevin, aus Trotz. Ich habe ihn im Lager gesucht. Hinter den Kartons hat jemand geatmet, und dann hat er damit aufgehört."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_2b",
        title: "Kernschmelze",
        reqStory: "path_kevin_hack_help",
        text: "Als du die Küche betrittst, ist die Kaffeemaschine dunkelrot am Glühen. Auf dem Display läuft tatsächlich Doom, aber der Kaffee ist verdampft. Der ganze Raum ist eine Sauna.",
        opts: [
            { 
                t: "Stecker ziehen", 
                m: 5, l: -5, a: 0, b: 0, 
                r: "Du rettest das Gebäude. Die Maschine stirbt mit einem traurigen Fiepen. Kein Kaffee heute.",
                d: ["Ein trauriges Fiepen", "Die umgebaute Kaffeemaschine glühte dunkelrot, auf dem Display lief Doom. Ich habe den Stecker gezogen. Kevin wollte vorher noch den Spielstand sichern."] 
            },
            { 
                t: "Davor wärmen", 
                m: 5, l: 5, a: -10, b: 5, 
                r: "Immerhin ist es warm. Du genießt die tropische Hitze, bis der Feuermelder piept.",
                d: ["Tropen im zweiten Stock", "Die Maschine, an der ich {since} mitgebaut habe, heizt jetzt die ganze Küche. Ich habe mich davorgestellt und die Hände ausgestreckt, bis der Feuermelder kam."] 
            }
        ]
    },
    {
        id: "cof_kevin_hack_2c",
        title: "Bluescreen",
        reqStory: "path_kevin_hack_ignore",
        text: "Die Kaffeemaschine zeigt einen Bluescreen of Death: 'Error 404: Beans not found'. Kevin steht daneben und kratzt sich am Kopf. 'Ich glaube, ich habe das Mainboard frittiert.'",
        opts: [
            { 
                t: "Lachen", 
                rep: { "Kevin": -5 },
                m: 2, l: 0, a: -5, b: 0, 
                r: "'Tja. Nicht mein Problem.' Du gehst ohne Kaffee, aber mit Schadenfreude.",
                d: ["Mainboard, frittiert", "Kevins umgebaute Kaffeemaschine zeigt einen Bluescreen. Ich habe gelacht und bin ohne Kaffee gegangen. Er stand mit einem Schraubenzieher da, an dem etwas hing."] 
            },
            { 
                t: "Egon rufen", 
                rep: { "Egon": 5 },
                m: 5, l: -5, a: 0, b: 0, 
                r: "Du verpetzt Kevin beim Hausmeister. Egon kommt mit der großen Rohrzange. Das wird laut.",
                d: ["Mit der großen Rohrzange", "Kevin hat das Mainboard der Kaffeemaschine frittiert, und ich habe Egon gerufen. Er brachte die große Zange mit. Ich habe die Küchentür von außen zugemacht."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_1",
		char: "Chantal",
        title: "Content Creation",
        text: "Chantal hat ein Ringlicht vor der Kaffeemaschine aufgebaut. 'Hey! Kannst du kurz filmen? Ich mache die 'No-Sleep-Challenge'. Ich muss so tun, als würde ich den Kaffee inhalieren. Sei ästhetisch!'",
        opts: [
            { 
                t: "'Klar, Action!'", 
                next: "path_chantal_tiktok_help", 
                rep: { "Chantal": 10 }, 
                m: 10, l: -5, a: -5, b: 0, 
                r: "Du filmst 15 Takes. 'Mehr Drama!', ruft sie. Am Ende ist der Kaffee kalt, aber Chantal ist happy.",
                d: ["Fünfzehn Takes", "Chantal gefilmt, wie sie Kaffee inhaliert. Fünfzehnmal, mit Ringlicht. 'Mehr Drama', hat sie gerufen. Beim letzten hat sie wirklich gehustet, den nimmt sie."] 
            },
            { 
                t: "Heimlich den Stecker ziehen", 
                next: "path_chantal_tiktok_ruin", 
                rep: { "Chantal": -15 }, 
                m: 5, l: 0, a: -10, b: 0, 
                r: "Mitten im Take geht das Licht aus. 'Mein Vibe!', schreit sie. Du zuckst mit den Schultern. 'Stromausfall.'",
                d: ["Stromausfall", "Chantal drehte vor der Kaffeemaschine ein Video, und ich brauchte die Kaffeemaschine. Das Ringlicht ging mitten im Satz aus. Den Stecker hatte ich noch in der Hand, hinter dem Rücken."] 
            },
            { 
                t: "Sie beiseiteschieben", 
                next: "path_chantal_tiktok_push", 
                rep: { "Chantal": -5 }, 
                m: 2, l: 0, a: 5, b: 0, 
                r: "Du drängelst dich durch das Setup. Chantal filmt deinen Rücken. 'Und hier sehen wir negative Energie in freier Wildbahn.'",
                d: ["Negative Energie in freier Wildbahn", "Mich durch Chantals Ringlicht zum Kaffee gedrängt. Sie hat meinen Rücken gefilmt und kommentiert wie eine Tierdoku. Der Rücken hat schon Kommentare."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_2a",
		char: "Chantal",
        title: "Dankeschön",
        reqStory: "path_chantal_tiktok_help",
        text: "Chantal fängt dich ab. 'Das Video hat 300 Views! Hier, als Dankeschön.' Sie drückt dir einen Becher mit einer grünen Flüssigkeit in die Hand. 'Detox-Spinat-Matcha-Latte. Selbstgemacht.'",
        opts: [
            { 
                t: "In die Pflanze kippen", 
                rep: { "Chantal": -2 },
                m: 2, l: 5, a: -5, b: 0, 
                r: "Der Ficus lässt sofort die Blätter hängen. Du hast das Büro vor einer Biowaffe bewahrt.",
                d: ["Der Ficus hat getrunken", "Chantal schenkte mir einen Detox-Spinat-Matcha-Latte, weil ich {since} gefilmt habe. Ich habe ihn dem Ficus gegeben. Die Blätter hingen, bevor der Becher leer war."] 
            },
            { 
                t: "Den Becher tapfer austrinken", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Es schmeckt nach Wiese und Erde. Du würgst es runter. Chantal strahlt. 'Spürst du den Glow?'",
                d: ["Spürst du den Glow?", "Für mein Filmen gab es einen Becher Spinat-Matcha, selbst gemacht, mit Bodensatz. Ich habe ihn ausgetrunken. Chantal fragte, ob ich den Glow spüre. Irgendetwas spürte ich."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_2b",
        title: "Cancel Culture",
        reqStory: "path_chantal_tiktok_ruin",
        text: "Du kommst in die Küche. Über der Kaffeemaschine hängt ein ausgedruckter Screenshot von deinem Gesicht, rot durchgestrichen. Darunter steht: 'Achtung: Energievampir'.",
        opts: [
            { 
                t: "Abreißen", 
                rep: { "Chantal": -5 },
                m: 2, l: -5, a: 0, b: 0, 
                r: "Du zerknüllst den Zettel. Es fühlt sich an wie ein kleiner Sieg, aber der Krieg hat erst begonnen.",
                d: ["Achtung: Energievampir", "Über der Kaffeemaschine hing mein Gesicht, rot durchgestrichen. Ich habe es abgerissen und zerknüllt. Darunter hing das gleiche noch einmal."] 
            },
            { 
                t: "Drüber lachen", 
                m: 2, l: 10, a: -5, b: 0, 
                r: "Du malst dir selbst einen Schnurrbart auf das Bild. Chantal sieht es später und ist verwirrt.",
                d: ["Mit Schnurrbart", "Chantal hat mein Bild in der Küche aufgehängt, als Warnung. Ich habe mir einen Schnurrbart gemalt, gezwirbelt, an beiden Seiten. Sie stand später lange davor."] 
            }
        ]
    },
    {
        id: "cof_chantal_tiktok_2c",
        title: "Passiv-Aggressiv",
        reqStory: "path_chantal_tiktok_push",
        text: "Die Kaffeemaschine ist mit rosa Post-its zugeklebt. 'Bitte Abstand halten!', 'Positive Vibes Only!', 'Keine Hektik!'. Du brauchst 2 Minuten, um den Start-Knopf freizulegen.",
        opts: [
            { 
                t: "Alles abreißen", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du machst einen großen Papierball. Das war befriedigend.",
                d: ["Ein großer Papierball", "Die Kaffeemaschine war mit rosa Zetteln zugeklebt. 'Positive Vibes Only'. Ich habe alle abgerissen und zu einem Ball geknetet. Er klebt an allem, was er berührt."] 
            },
            { 
                t: "Kaffee blind drücken", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "Du drückst durch das Papier. Es war der Knopf für 'Heißes Wasser'. Dein Kaffee ist ruiniert.",
                d: ["Durch das Papier gedrückt", "Vor lauter Zetteln von Chantal waren die Tasten nicht zu sehen. Ich habe geraten. Es war heißes Wasser, es lief in den halb vollen Kaffee."] 
            }
        ]
    },
    {
        id: "cof_ceo_trap_1",
		char: "Dr. Wichtig",
        title: "Die Honigfalle",
        text: "Dr. Wichtig steht lächelnd an der Maschine. Er hält zwei Becher. 'Ah, Müller! Perfektes Timing. Ich habe heute Spendierhosen an. Möchten Sie diesen doppelten Espresso? Aus meinem Privat-Vorrat. Geht aufs Haus.'",
        opts: [
            { 
                t: "'Ist da Gift drin?'", 
                next: "path_ceo_trap_doubt", 
                rep: { "Dr. Wichtig": -5 }, 
                m: 5, l: 0, a: 0, b: 5, 
                r: "Sein Lächeln gefriert. 'Ihr Humor ist... speziell, Müller. Es ist nur Kaffee. Oder haben Sie ein schlechtes Gewissen?'",
                d: ["Ist da Gift drin?", "Dr. Wichtig wollte mir einen Espresso schenken, aus seinem Privatvorrat. Ich habe gefragt, ob da Gift drin ist. Er sagte, mein Humor sei speziell. Getrunken hat er ihn dann auch nicht."] 
            },
            { 
                t: "Dankbar annehmen: 'Wow, Chef!'", 
                next: "path_ceo_trap_taken", 
                rep: { "Dr. Wichtig": 5 }, 
                m: 5, l: -5, a: -5, b: -5, 
                r: "Du nimmst den Becher. Er ist heiß und duftet herrlich. Der Chef lächelt breiter. 'Wunderbar. Wer Zeit für Genuss hat, hat sicher Energie übrig.'",
                d: ["Spendierhosen", "Heute hat mir Dr. Wichtig einen doppelten Espresso ausgegeben, und er war hervorragend. Er hat beim Trinken zugesehen und gelächelt, bis zum letzten Schluck."] 
            },
            { 
                t: "'Muss dringend arbeiten.'", 
                next: "path_ceo_trap_denied", 
                rep: { "Dr. Wichtig": 10 }, 
                m: 2, l: -10, a: 5, b: -10, 
                r: "Du winkst ab und hastest weiter. Der Chef nickt anerkennend. 'Disziplin! Das gefällt mir. Weitermachen!'",
                d: ["Disziplin, sagte er", "Einen geschenkten Espresso von Dr. Wichtig abgelehnt, weil ich dringend arbeiten müsse. Er hat 'Disziplin!' gerufen. Danach musste ich dringend arbeiten."] 
            }
        ]
    },
    {
        id: "cof_ceo_trap_2a",
        title: "Die Quittung",
        reqStory: "path_ceo_trap_taken",
        text: "Zurück am Platz wartet ein riesiger Stapel unsortierter Rechnungen. Ein Post-it klebt darauf: 'Da Sie ja frisch gestärkt sind – bitte bis 17 Uhr abarbeiten. Danke für den Kaffee-Plausch. Dr. W.'",
        opts: [
            { 
                t: "Stapel zu Kevin schieben", 
                rep: { "Kevin": -10 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du legst den Stapel unauffällig auf Kevins Tisch. Er wird es nicht merken, bis es zu spät ist.",
                d: ["Kevins neuer Stapel", "Der Espresso von Dr. Wichtig kostete einen Stapel Rechnungen bis 17 Uhr. Er liegt jetzt bei Kevin, unter der Jacke. Kevin hat heute noch keine Jacke gebraucht."] 
            },
            { 
                t: "Den Stapel selbst abarbeiten", 
                rep: { "Dr. Wichtig": 5 }, 
                m: 45, l: -20, a: 20, b: 0, 
                r: "Du sortierst Rechnungen nach Datum, dann nach Betrag, dann wieder nach Datum, weil das Post-it nicht sagt, wonach. Eine Dreiviertelstunde später ist der Stapel sortiert. Der Kaffee war gut, aber der Preis war zu hoch.",
                d: ["Nach Datum, nach Betrag, nach Datum", "Dr. Wichtig hatte mir für den Espresso {since} einen Stapel Rechnungen hingelegt. Sortieren, stand auf dem Zettel, aber nicht wonach. Ich habe es dreimal gemacht."]
            }
        ]
    },
    {
        id: "cof_ceo_trap_2b",
		char: "Markus",
        title: "Kollateralschaden",
        reqStory: "path_ceo_trap_denied",
        text: "Du siehst Markus im Flur. Er schleppt schwere Archiv-Kisten und schwitzt. 'Der Chef hat mich abgefangen', keucht er. 'Er meinte, wer Zeit für Kaffee hat, hat auch Zeit zum Schleppen. Hätte ich bloß abgelehnt...'",
        opts: [
            { 
                t: "Schadenfroh grinsen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Das Leid der anderen ist der schönste Trost. Du hast alles richtig gemacht.",
                d: ["Hätte ich bloß abgelehnt", "Markus schleppt Archivkisten, weil er den Kaffee von Dr. Wichtig angenommen hat. Ich habe {since} Nein gesagt. Ich habe ihm die Tür aufgehalten und gegrinst."] 
            },
            { 
                t: "Markus auslachen", 
                rep: { "Markus": -10 },
                m: 5, l: 10, a: -15, b: 0, 
                r: "Du gehst kurz hin, um Markus auszulachen. 'Anfängerfehler', flüsterst du.",
                d: ["Anfängerfehler", "Markus stand schwitzend unter drei Archivkisten. Ich bin extra hingegangen und habe ihm 'Anfängerfehler' ins Ohr geflüstert. Er hatte keine Hand frei."] 
            }
        ]
    },
    {
        id: "cof_ceo_trap_2c",
        title: "HR Prüfung",
        reqStory: "path_ceo_trap_doubt",
        text: "Eine E-Mail von HR ploppt auf. 'Routine-Überprüfung der Loyalität'. Dr. Wichtig hat wohl deine Skepsis als 'mangelndes Vertrauen in die Führungsebene' gemeldet.",
        opts: [
            { 
                t: "Panik", 
                m: 10, l: -5, a: 15, b: -10, 
                r: "Du löschst hektisch deinen Browserverlauf und versteckst deine privaten Snacks. Die Paranoia steigt.",
                d: ["Browserverlauf gelöscht", "HR überprüft meine Loyalität, weil ich {since} einen Espresso angezweifelt habe. Ich habe den Verlauf gelöscht und die Kekse hinter den Aktenordner geräumt. Dann habe ich gesehen, dass es nur ein Fragebogen ist."] 
            },
            { 
                t: "Cool bleiben", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du füllst den Fragebogen mit Standard-Phrasen aus. 'Ich liebe diese Firma.' Hoffentlich reicht das.",
                d: ["Ich liebe diese Firma", "Fragebogen von HR ausgefüllt, zwölf Fragen zur Loyalität. Bei allen zwölf dieselbe Antwort. Das Feld für Anmerkungen habe ich leer gelassen, das war schwer."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_1",
		char: "Egon",
        title: "Offene Operation",
        text: "Die Kaffeemaschine ist zerlegt. Egon stochert mit einem Schraubenzieher im Mahlwerk. 'Kalk. Überall Kalk. Und jemand hat Kaugummi reingeworfen. Das muss mechanisch gelöst werden.'",
        opts: [
            { 
                t: "'Nimm doch einfach Entkalker.'", 
                next: "path_egon_fix_chem", 
                rep: { "Egon": -10 }, 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Egon funkelt dich an. 'Chemie ist für Weicheier! Das hier ist Präzisionsarbeit.' Er hämmert wütend gegen den Tank.",
                d: ["Chemie ist für Weicheier", "Egon hatte die Kaffeemaschine zerlegt, und ich habe Entkalker vorgeschlagen. Er hat mir den Hammer gezeigt. Ein Kaugummi lag auch auf dem Tisch, aus dem Mahlwerk."] 
            },
            { 
                t: "Ihn dafür bezahlen, sie schneller zu machen", 
                next: "path_egon_fix_turbo", 
                rep: { "Egon": 5 }, 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Du steckst ihm einen Riegel zu. 'Kannst du den Druck erhöhen?' Egon grinst. 'Ich dreh die Sicherheitsschraube raus. Auf eigene Gefahr.'",
                d: ["Ohne Sicherheitsschraube", "Egon hat für einen Schokoriegel die Sicherheitsschraube aus der Kaffeemaschine gedreht, damit sie mehr Druck macht. Er hat mir die Schraube geschenkt. 'Auf eigene Gefahr', sagte er und ging."] 
            },
            { 
                t: "Die Teile halten", 
                next: "path_egon_fix_help",
                rep: { "Egon": 10 },
                m: 20, l: -10, a: 10, b: 0, 
                r: "Du hältst die Klappe und die Taschenlampe. Egon brummt zufrieden. 'Du hast Hände, die arbeiten können. Selten hier.'",
                d: ["Die Taschenlampe gehalten", "Eine halbe Stunde lang für Egon die Lampe gehalten, während er die Kaffeemaschine ausgekratzt hat. Geredet haben wir kaum. Ich hätte Hände, die arbeiten können, hat er gesagt."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_2a",
        title: "Kalter Kaffee",
        reqStory: "path_egon_fix_chem",
        text: "Beim nächsten Versuch läuft die Maschine zwar wieder, aber Egon hat aus Trotz die Heizspirale abgeklemmt. Der Kaffee kommt bei exakt 18 Grad heraus.",
        opts: [
            { 
                t: "Mikrowelle nutzen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du machst den Kaffee in der Mikrowelle warm. Er schmeckt jetzt nach verbranntem Plastik und Kalk.",
                d: ["Achtzehn Grad", "Egon hat aus Trotz die Heizspirale abgeklemmt. Ich habe den Kaffee in die Mikrowelle gestellt. Er schmeckt jetzt nach Bernds Fisch und Plastik."] 
            },
            { 
                t: "Beschweren", 
                rep: { "Egon": -5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "Du findest einen Zettel: 'Beschwerden bitte schriftlich an den Hausmeisterkeller, Ebene -3.' Er lacht irgendwo dreckig.",
                d: ["Ebene minus drei", "Wegen des kalten Kaffees wollte ich mich bei Egon beschweren. An der Maschine hing ein Zettel: schriftlich, an den Hausmeisterkeller, Ebene -3. So tief geht unser Aufzug nicht."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_2b",
        title: "Herzrasen",
        reqStory: "path_egon_fix_turbo",
        text: "Der Kaffee fließt nicht, er schießt in die Tasse. Er ist schwarz wie Rohöl und hat eine Konsistenz wie Sirup. Die Tasse vibriert leicht auf der Untertasse.",
        opts: [
            { 
                t: "Vorsichtig nippen", 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Viel zu stark. Du bekommst sofort Sodbrennen. Egon ruft aus der Ferne: 'Das ist Diesel für die Seele!'",
                d: ["Diesel für die Seele", "Seit Egon die Schraube herausgedreht hat, schießt der Kaffee in die Tasse. Ich habe genippt. Das Sodbrennen war schneller als der Geschmack."] 
            },
            { 
                t: "Ex und hopp", 
                m: 5, l: -20, a: 10, b: 0, 
                r: "Du trinkst es. Deine Pupillen weiten sich. Du kannst plötzlich Geräusche sehen. Du arbeitest die nächsten 2 Stunden mit 300% Speed.",
                d: ["Geräusche sehen", "Den neuen Hochdruckkaffee auf einmal getrunken. Danach konnte ich das Telefon klingeln sehen. Es war gelb. Zwei Stunden später war die Ticketliste kürzer und mein linkes Lid zuckte."] 
            }
        ]
    },
    {
        id: "cof_egon_fix_2c",
		char: "Egon",
        title: "Handwerker-Ehre",
        reqStory: "path_egon_fix_help",
        text: "Die Maschine schnurrt wie ein Kätzchen. Egon steht im Flur und nickt dir zu. Er hat ein 'Reserviert'-Schild für dich an die Maschine gehängt.",
        opts: [
            { 
                t: "Danken & Genießen", 
                rep: { "Egon": 5 },
                m: 5, l: 5, a: -10, b: 0, 
                r: "Der beste Kaffee seit Wochen. Und du hast jetzt Respekt beim Hausmeister. Das zahlt keine Gehaltserhöhung aus, aber es öffnet Türen. Wörtlich.",
                d: ["Reserviert", "Egon hat ein Schild an die Kaffeemaschine gehängt, 'Reserviert', und mich gemeint. Ich habe den Becher gehoben. Er hat durch den ganzen Flur zurückgenickt."] 
            },
            { 
                t: "Schild entfernen", 
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du willst keine Sonderbehandlung. Aber der Kaffee schmeckt trotzdem gut.",
                d: ["Keine Sonderbehandlung", "Weil ich {since} die Lampe gehalten habe, war die Kaffeemaschine für mich reserviert, mit Schild. Ich habe es abgenommen. Es liegt jetzt in meiner Schublade, man weiß ja nie."] 
            }
        ]
    },
    {
        id: "cof_elster_audit_1",
		char: "Frau Elster",
        title: "Die Budget-Kontrolle",
        text: "Frau Elster steht mit einem Klemmbrett vor der Kaffeemaschine. Sie notiert jede Tasse. 'Herr Müller! Der Bohnenverbrauch ist im Q3 um 4,2% gestiegen. Haben Sie das Entnahme-Formular K-7 ausgefüllt?'",
        opts: [
            { 
                t: "Einen Euro in die Kasse werfen", 
                next: "path_elster_audit_pay", 
                rep: { "Frau Elster": 5 }, 
                m: 2, l: -5, a: 5, b: -5, 
                r: "Ihr Blick wird weicher. 'Eine Spende? Sehr löblich. Das verbuchen wir unter 'Sonstige Einnahmen'. Weitermachen.'",
                d: ["Sonstige Einnahmen", "Frau Elster zählt jetzt die Tassen, mit Klemmbrett. Ich habe einen Euro in die Kasse geworfen. Sie hat ihn unter 'Sonstige Einnahmen' verbucht und fast gelächelt."] 
            },
            { 
                t: "'Ich nehme nur heißes Wasser.'", 
                next: "path_elster_audit_lie", 
                rep: { "Frau Elster": 5 }, 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Sie nickt zufrieden. 'Vorbildlich! Wasser ist gratis und gut für die Bilanz. Trinken Sie!'",
                d: ["Nur heißes Wasser", "Frau Elster stand mit dem Klemmbrett an der Maschine und fragte nach dem Formular K-7. Ich nähme nur Wasser, habe ich gesagt. Dann musste ich es vor ihr trinken."] 
            },
            { 
                t: "'Kaffee ist ein Grundrecht!'", 
                next: "path_elster_audit_fight", 
                rep: { "Frau Elster": -10 }, 
                m: 5, l: 0, a: -10, b: 5, 
                r: "Sie spitzt den Lippenstift. 'Grundrechte kosten Geld. Ich notiere: Unkooperatives Verhalten bezüglich Ressourcen-Allokation.'",
                d: ["Ein Grundrecht", "Kaffee ist ein Grundrecht, habe ich zu Frau Elster gesagt. Sie hat es mitgeschrieben und dahinter notiert, was ein Grundrecht pro Tasse kostet."] 
            }
        ]
    },
    {
        id: "cof_elster_audit_2a",
		char: "Frau Elster",
        title: "Rationierung",
        reqStory: "path_elster_audit_fight",
        text: "Du steuerst die Maschine an. Das Display zeigt: 'LIMIT ERREICHT'. Ein Zettel von Frau Elster hängt daneben: 'Wegen Verschwendungssucht wurde Abteilung IT auf 2 Tassen pro Tag gedrosselt.'",
        opts: [
            { 
                t: "Wütend gegen die Maschine treten", 
                m: 2, l: 0, a: 10, b: 5, 
                r: "Es bringt nichts, außer einem schmerzenden Zeh. Die Maschine bleibt stur.",
                d: ["Limit erreicht", "Frau Elster hat der IT zwei Tassen am Tag zugeteilt, wegen Verschwendungssucht. Ich habe die Maschine getreten. Der Zeh ist dick, die Zuteilung ist geblieben."] 
            },
            { 
                t: "Bei Marketing schnorren", 
                rep: { "Chantal": -5 },
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du schleichst dich zu Chantals Nespresso-Maschine. Sie erwischt dich. 'Das kostet aber extra!'",
                d: ["Bei Marketing geschnorrt", "Unsere Kaffeemaschine ist auf zwei Tassen gedrosselt. Ich bin zu Chantals Nespresso geschlichen, auf Socken wäre es besser gewesen. 'Das kostet extra', sagte sie hinter mir."] 
            }
        ]
    },
    {
        id: "cof_elster_audit_2b",
        title: "Papierkrieg",
        reqStory: "path_elster_audit_pay",
        text: "Du findest einen Umschlag auf deinem Platz. Inhalt: Eine Spendenquittung über 1,00 Euro und ein zweiseitiges Formular zur 'steuerlichen Erfassung von Kleinstbeträgen', das du unterschreiben musst.",
        opts: [
            { 
                t: "Ausfüllen", 
                rep: { "Frau Elster": 2 },
                m: 15, l: -10, a: 5, b: 0, 
                r: "Du verschwendest 15 Minuten Arbeitszeit für 1 Euro. Frau Elster ist glücklich, deine Seele weint.",
                d: ["Spendenquittung über einen Euro", "Für meinen Euro in der Kaffeekasse kam eine Quittung und ein Formular mit zwei Seiten. Ich habe es ausgefüllt. Bei 'Verhältnis zum Empfänger' habe ich 'angespannt' geschrieben."] 
            },
            { 
                t: "Ignorieren", 
                rep: { "Frau Elster": -5 },
                m: 2, l: 5, a: 0, b: 0, 
                r: "Das Formular landet im Müll. Du weißt, dass sie das in ihrer schwarzen Liste vermerken wird.",
                d: ["Kleinstbeträge", "Frau Elster hat mir ein Formular zur steuerlichen Erfassung meines Euros geschickt. Es liegt im Papierkorb. Vorhin ging sie vorbei und hat hineingesehen."] 
            }
        ]
    },

    {
        id: "cof_elster_audit_2c",
		char: "Frau Elster",
        title: "Tee-Zwang",
        reqStory: "path_elster_audit_lie",
        text: "Frau Elster lauert dir wieder auf. 'Herr Müller! Ich habe gesehen, wie Sie Richtung Kaffeebohnen geschielt haben. Bleiben wir doch bei unserem gesunden Wasser, nicht wahr?' Sie beobachtet dich streng.",
        opts: [
            { 
                t: "Heimlich Kaffee ziehen", 
                rep: { "Frau Elster": -10 },
                m: 5, l: 0, a: -5, b: 5, 
                r: "Du wartest, bis sie blinzelt, und drückst schnell 'Espresso'. Er schmeckt nach Freiheit mit einer Note Straftat.",
                d: ["Bis sie blinzelt", "Frau Elster überwacht, dass ich beim heißen Wasser bleibe. Ich habe gewartet, bis sie blinzelte, und Espresso gedrückt. Sie blinzelt alle vierzig Sekunden."] 
            },
            { 
                t: "Gehorsam Wasser trinken", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 10, b: 0, 
                r: "Du trinkst heißes Wasser. Es schmeckt nach nichts. Dein Koffein-Entzug setzt ein.",
                d: ["Gesundes Wasser", "Weil ich {since} behauptet habe, nur Wasser zu trinken, passt Frau Elster jetzt darauf auf. Ich habe eine ganze Tasse geschafft. Um drei habe ich den Bildschirmschoner angestarrt und mitgezählt."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_1",
		char: "Markus",
        title: "Networking",
        text: "Markus fängt dich ab. Er lehnt lässig an der Maschine und blockiert den Ausguss. 'Müller! Kaffee ist für Closer. Apropos... hast du mal über passives Einkommen nachgedacht? Krypto? NFTs von gelangweilten Katzen? Ich kann dich ins inner Circle holen.'",
        opts: [
            { 
                t: "Interesse heucheln - vielleicht gibts Gratis-Kaffee", 
                next: "path_markus_pitch_scam", 
                rep: { "Markus": 5 }, 
                m: 15, l: 10, a: -5, b: 0, 
                r: "Er redet 15 Minuten über Blockchain und Mindset. Du hast nichts verstanden, aber er zahlt deinen Kaffee mit seiner 'Black Card'.",
                d: ["Gelangweilte Katzen", "Markus hat mir eine Viertelstunde lang Blockchain erklärt, und ich habe interessiert ausgesehen, wegen des Kaffees. Er hat ihn mit seiner schwarzen Karte bezahlt. Beim zweiten Versuch ging sie."] 
            },
            { 
                t: "'Ist das ein Schneeballsystem?'", 
                next: "path_markus_pitch_hate", 
                rep: { "Markus": -10 }, 
                m: 5, l: 0, a: 5, b: 0, 
                r: "Markus läuft rot an. 'Es ist Multi-Level-Marketing! Du hast einfach das Mindset eines Angestellten.' Er stürmt beleidigt davon.",
                d: ["Kein Schneeballsystem", "Ich habe Markus gefragt, ob das ein Schneeballsystem ist. Es sei Multi-Level-Marketing. Er hat mir das Dreieck noch in die Luft gemalt, bevor er beleidigt ging."] 
            },
            { 
                t: "Schweigen und starren", 
                next: "path_markus_pitch_alpha", 
                rep: { "Markus": 5 }, 
                m: 2, l: 0, a: 0, b: 0, 
                r: "Du starrst ihm wortlos in die Augen, drückst den Knopf und gehst. Markus nickt respektvoll. 'Alpha-Move. Gefällt mir.'",
                d: ["Alpha-Move", "Markus wollte über passives Einkommen reden. Ich habe ihn angesehen, den Knopf gedrückt und bin gegangen, ohne ein Wort. Er hat respektvoll genickt. Mir war nur nichts eingefallen."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_2a",
        title: "Spam-Attacke",
        reqStory: "path_markus_pitch_scam",
        text: "Dein E-Mail-Postfach quillt über. Markus hat dich ungefragt für seinen Newsletter 'Porsche in 3 Wochen' angemeldet. Betreff: 'WAKE UP MATRIX SLAVE!!!'.",
        opts: [
            { 
                t: "Markus konfrontieren", 
                rep: { "Markus": -5 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "'Das ist Growth-Hacking!', verteidigt er sich. Deine Schläfen pochen im Takt seiner Buzzwords.",
                d: ["Growth-Hacking", "Markus hat mich für einen Newsletter angemeldet, 'Porsche in 3 Wochen'. Ich habe ihn zur Rede gestellt. In seiner Antwort kamen elf Wörter vor, die es nicht gibt."] 
            },
            { 
                t: "Löschen & Blockieren", 
                m: 5, l: -5, a: 5, b: 0, 
                r: "Du verbringst Zeit damit, Filter zu erstellen. Es kommen trotzdem noch WhatsApp-Nachrichten.",
                d: ["Ein Filter und noch einer", "Zwanzig Mails von Markus' Newsletter, alle in Großbuchstaben. Ich habe Filter gebaut, einen nach dem anderen. Dann hat mein Telefon gebrummt, und es war WhatsApp."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_2b",
		char: "Markus",
        title: "Rufmord",
        reqStory: "path_markus_pitch_hate",
        text: "Du hörst Markus in der Küche lästern. 'Müller? Totaler Low-Performer. Bremst den Umsatz. Hat Angst vor Erfolg.' Gabi und Chantal hören zu.",
        opts: [
            { 
                t: "Dazwischengrätschen", 
                rep: { "Markus": -5, "Gabi": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du stellst ihn bloß. 'Wie laufen denn deine NFTs, Markus?' Stille. Gabi kichert.",
                d: ["Und deine NFTs?", "Markus erzählte in der Küche, ich hätte Angst vor Erfolg. Ich habe mich dazugestellt und nach seinen NFTs gefragt. Gabi musste ihre Tasse abstellen."] 
            },
            { 
                t: "Ignorieren", 
                m: 2, l: 0, a: 10, b: 0, 
                r: "Du atmest den Ärger weg. Der Löwe kümmert sich nicht um die Meinung von Schafen.",
                d: ["Weggeatmet", "In der Küche hat Markus über mich gelästert, wegen des Schneeballsystems {since}. Ich stand hinter der Tür und habe geatmet, vier ein, sechs aus. Bei 'Low-Performer' waren es sieben."] 
            }
        ]
    },
    {
        id: "cof_markus_pitch_2c",
		char: "Markus",
        title: "Der Mentor",
        reqStory: "path_markus_pitch_alpha",
        text: "Markus kommt zu dir an den Tisch. Er legt dir ein Buch hin: 'Die 4-Stunden-Woche'. 'Für dich, Tiger. Wir Wölfe müssen zusammenhalten.'",
        opts: [
            { 
                t: "Tatsächlich hineinlesen", 
                rep: { "Markus": 5 },
                m: 30, l: 15, a: -10, b: 0, 
                r: "Du liest drei Seiten. Es geht nur darum, Arbeit an andere auszulagern. Du fühlst dich schmutzig.",
                d: ["Drei Seiten Vier-Stunden-Woche", "Markus nennt mich Tiger und hat mir ein Buch hingelegt. Ich habe drei Seiten gelesen. Man soll die Arbeit anderen geben. Ich habe mich umgesehen, wem, und da saß nur Kevin."] 
            },
            { 
                t: "Buch als Monitorständer nutzen", 
                m: 2, l: -5, a: 0, b: 0, 
                r: "Es hat die perfekte Höhe. Endlich Nackenschmerzen weg. Danke Markus.",
                d: ["Die richtige Höhe", "Das Buch von Markus, 'Die 4-Stunden-Woche', liegt jetzt unter meinem Monitor. Der Nacken tut nicht mehr weh. Er hat es gesehen und gefragt, ob es mir geholfen hat."] 
            }
        ]
    },
    {
        id: "cof_gabi_break_1",
		char: "Gabi",
        title: "Versteckspiel",
        text: "Gabi hockt hinter der großen Topfpflanze neben der Kaffeemaschine. Sie flüstert: 'Psst! Ich verstecke mich vor dem UPS-Mann. Der hat ein Paket, das 30kg wiegt. Sag nichts!'",
        opts: [
            { 
                t: "'DA HINTEN IST SIE!'", 
                next: "path_gabi_break_snitch", 
                rep: { "Gabi": -10 }, 
                m: 5, l: 0, a: 5, b: -5, 
                r: "Gabi muss aus ihrem Versteck kriechen. Ihr Blick könnte töten, während sie das Paket annimmt.",
                d: ["Dreißig Kilo", "Gabi hatte sich vor dem Paketboten hinter der Topfpflanze versteckt. Ich habe auf die Pflanze gezeigt. Sie hat unterschrieben und mich dabei angesehen, jeden Buchstaben lang."] 
            },
            { 
                t: "'Hab sie nicht gesehen.'", 
                next: "path_gabi_break_help", 
                rep: { "Gabi": 10 }, 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Der Bote zieht ab. Gabi atmet auf. 'Du bist ein Lebensretter. Nimm dir nen Keks.'",
                d: ["Gabi hinter der Topfpflanze", "Gabi hinter der Topfpflanze, auf der Flucht vor dreißig Kilo Paket. Ich habe sie nicht gesehen. Das war ihr einen Keks wert."] 
            },
            { 
                t: "'Das kostet dich einen Kaffee.'", 
                next: "path_gabi_break_deal", 
                rep: { "Gabi": -5 }, 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Sie verdreht die Augen, kauft dir aber einen am Automaten. 'Gierhals. Aber Deal ist Deal.'",
                d: ["Schweigen gegen Kaffee", "Der Paketbote suchte Gabi, sie hockte hinter der Pflanze. Einen Kaffee habe ich für mein Schweigen genommen, sie hat ihn am Automaten bezahlt, in Zehnern."] 
            }
        ]
    },

    {
        id: "cof_gabi_break_2a",
		char: "Gabi",
        title: "Post-Rache",
        reqStory: "path_gabi_break_snitch",
        text: "Du wartest auf ein dringendes Paket. Gabi grinst dich am Empfang an. 'Oh, das? Das habe ich zurückgeschickt. 'Empfänger unbekannt verzogen'. Tja. Pech.'",
        opts: [
            { 
                t: "Zum Depot fahren", 
                m: 45, l: -20, a: 10, b: 0, 
                r: "Du fährst zum Depot, stehst hinter drei Leuten mit Retouren und weist dich aus, um ein Paket abzuholen, auf dem 'Empfänger unbekannt verzogen' klebt. Das hat dich fast eine Stunde gekostet, und Gabi hat mit jeder Minute davon gerechnet.",
                d: ["Empfänger unbekannt verzogen", "Gabi hat mein Paket zurückgeschickt, wegen der Topfpflanze. Ich bin zum Depot gefahren und habe mich dort ausgewiesen, vor einem Aufkleber, auf dem steht, dass es mich nicht mehr gibt."]
            },
            { 
                t: "Ausrasten", 
                rep: { "Gabi": -5 },
                m: 10, l: 0, a: 20, b: 0, 
                r: "Du schreist. Gabi feilt sich die Nägel. 'Ihre Aggressionen verstoßen gegen die Hausordnung.'",
                d: ["Nagelfeile", "Mein Paket ging zurück an den Absender, dafür hat Gabi gesorgt. Ich habe am Empfang geschrien. Sie hat sich die Nägel gefeilt und mir die Hausordnung hingeschoben, Seite vier."] 
            }
        ]
    },

    {
        id: "cof_gabi_break_2b",
		char: "Gabi",
        title: "Frühwarnsystem",
        reqStory: "path_gabi_break_help",
        text: "Dein Telefon klingelt einmal kurz, gerade als du aufstehen wolltest. Gabi: 'Code Rot. Dr. Wichtig ist auf dem Weg zu dir. Er sieht sauer aus. Tu beschäftigt.'",
        opts: [
            { 
                t: "Flüchten", 
                m: 5, l: 10, a: -5, b: 0, 
                r: "Du bist weg, bevor er da ist. Die Tür fällt zu, sein Schatten erscheint im Milchglas. Knapper geht es nicht.",
                d: ["Code Rot", "Gabi hat einmal klingeln lassen, das heißt, Dr. Wichtig ist unterwegs. Ich war zur einen Tür hinaus, als sein Schatten im Milchglas der anderen stand. Mein Stuhl hat sich noch gedreht."] 
            },
            { 
                t: "Vorbereiten", 
                rep: { "Dr. Wichtig": -2 }, 
                m: 5, l: -5, a: 10, b: -10, 
                r: "Als der Chef kommt, bist du tief in Excel vergraben. Er nickt zufrieden und geht weiter. Gabi hat dich gerettet.",
                d: ["Tief in Excel", "Ein Anruf von Gabi, 'Code Rot', und als Dr. Wichtig kam, war ich in einer Tabelle vergraben. Es war der Speiseplan. Aus der Entfernung sieht er nach Quartalszahlen aus."] 
            }
        ]
    },

    {
        id: "cof_gabi_break_2c",
		char: "Gabi",
        title: "Schulden begleichen",
        reqStory: "path_gabi_break_deal",
        text: "Gabi knallt dir einen Schokoriegel auf den Tisch. 'Hier. Dein Schweigegeld. Ich hoffe, er schmeckt nach Verrat.'",
        opts: [
            { 
                t: "Entschuldigen", 
                rep: { "Gabi": 5 },
                m: 5, l: 0, a: 0, b: 0, 
                r: "'War doch nur Spaß.' Gabi brummt etwas, das entfernt nach Versöhnung klingt, und schiebt dir den Riegel näher. 'Jaja. Iss schon.' Der Streit ist damit offiziell vertagt.",
                d: ["Jaja, iss schon", "Gabi hat mir einen Riegel auf den Tisch geknallt, als Schweigegeld. Ich habe mich entschuldigt. Sie hat gebrummt und ihn zwei Zentimeter näher geschoben."] 
            },
            { 
                t: "Essen", 
                m: 5, l: 5, a: -5, b: 0, 
                r: "Er schmeckt nach Schokolade. Moral ist was für Leute ohne Hunger.",
                d: ["Schmeckt nach Schokolade", "'Ich hoffe, er schmeckt nach Verrat', sagte Gabi zu dem Schokoriegel, den sie mir hinlegte. Er schmeckte nach Haselnuss."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_1",
        title: "Entkalkung: Schritt 1 von 73",
        text: "Du brauchst Kaffee. Die Maschine blockiert: 'ENTKALKUNG NOTWENDIG'. Der Display-Assistent verlangt Absurdes: 'Schritt 1: Wassertank 45 Grad neigen. Schritt 2: Schublade 3x öffnen.' Der Chef ruft im Vorbeigehen: 'Gut, dass Sie das machen! Bleiben Sie dran!'",
        opts: [
            { 
                t: "Sensor manuell überbrücken", 
                req: "screw",
                next: "path_descale_screw",
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du drückst mit dem Schraubendreher den versteckten Mikroschalter für 'Reinigung abgeschlossen'. Die dumme Maschine glaubt dir. Der Kaffee läuft. Du gehst zufrieden zurück ins Büro.",
                d: ["Ein Mikroschalter", "Die Kaffeemaschine wollte 73 Schritte zur Entkalkung. Ich habe mit dem Schraubendreher den Schalter für 'fertig' gedrückt. Sie hat sich bedankt."] 
            },
            { 
                t: "Einfach Essig-Essenz reinkippen", 
                next: "path_descale_vinegar",
                m: 5, l: 10, a: 0, b: 0, 
                r: "Du kippst puren Essig in den Tank und startest den Spülvorgang blind. Das dauert kurz, du hast aber keine Lust zu warten. Du verdrückst dich unauffällig in dein Büro.",
                d: ["Essig, blind", "Statt 73 Schritten habe ich Essig in den Tank gekippt und auf Start gedrückt. Gewartet habe ich nicht. Der Geruch ist mir bis zum Büro nachgegangen."] 
            },
            { 
                t: "Alle 73 Schritte ausführen", 
                next: "path_descale_brav",
				rep: { "Dr. Wichtig": 10 },
                m: 75, l: -10, a: 30, b: -5, 
                r: "Fünfundsiebzig Minuten! Du musstest die Dampfdüse mit einer Zahnbürste massieren. Deine Laune ist am Nullpunkt. Der Chef ist glücklich. Du hast aktuell keinen Nerv auf Kaffee und gehst zurück arbeiten.",
                d: ["Schritt 73 von 73", "Fünfundsiebzig Minuten entkalkt, nach Anleitung. Bei Schritt 41 musste ich die Dampfdüse mit einer Zahnbürste massieren. Am Ende wollte ich keinen Kaffee mehr."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_2a",
        title: "Der Kaffeegott",
        reqStory: "path_descale_brav",
        text: "Du hast dich von dem 75-Minuten-Trauma erholt und betrittst die Küche. Die Maschine ist so sauber, sie glänzt wie ein Diamant. Kein anderer hat sich bisher getraut, sie zu benutzen.",
        opts: [
            { 
                t: "Den ersten Kaffee andächtig zapfen", 
                m: 10, l: 10, a: -20, b: 0, 
                r: "Dein erster gezapfter Kaffee ist eine Offenbarung. Perfekte Crema, perfekte Temperatur. Dieser Kaffee heilt Wunden. Mit dem ersten Schluck sind die fünfundsiebzig Minuten Zahnbürste abgegolten.",
                d: ["Der erste nach dem Entkalken", "Die Maschine glänzt, seit ich {since} alle 73 Schritte gemacht habe, und keiner hatte sich getraut. Ich habe den ersten Kaffee gezogen. Beim zweiten Schluck habe ich die Zahnbürste vergeben."]
            },
            { 
                t: "Ein 'Außer Betrieb' Schild anbringen", 
                m: 5, l: 5, a: 10, b: 10, 
                r: "Du reservierst das saubere Gerät für dich allein. Die Kollegen sind stinksauer und beschweren sich beim Chef. Aber dein Kaffee bleibt fortan rein.",
                d: ["Außer Betrieb, außer für mich", "Die Kaffeemaschine ist so sauber wie nie, und es hängt ein Schild daran, 'Außer Betrieb'. Es ist von mir. Zum Trinken nehme ich es ab und hänge es danach wieder hin."] 
            },
            { 
                t: "Den Kaffee für 5€ an Chantal verkaufen", 
                rep: { "Chantal": -5 },
                m: 5, l: 0, a: -10, b: 0, 
                r: "Du verkaufst den perfekten 'First Brew' an die Koffein-süchtige Chantal. Sie zahlt grummelnd. Du bist reich, aber sie hasst deinen Kapitalismus.",
                d: ["First Brew, fünf Euro", "Den ersten Kaffee aus der entkalkten Maschine habe ich Chantal verkauft. Fünf Euro. Sie hat ihn getrunken und mich dabei Kapitalist genannt, mit Schaum auf der Lippe."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_2b",
		char: "Markus",
        title: "Brocken im Becher",
        reqStory: "path_descale_screw",
        text: "Stunden nach deiner Schraubendreher-Aktion kommt Markus vom Vertrieb mit einem Becher zu dir ins Büro. Er spuckt fast. 'Sag mal, was ist mit dem Kaffee los?! Da schwimmen weiße Bröckchen drin! Ist das Kokain oder Gift?!'",
        opts: [
            { 
                t: "Schuldig fühlen & ihm neuen Kaffee am Bäcker holen", 
                m: 20, l: -10, a: 5, b: -5, 
                r: "Du gehst los und kaufst ihm einen anständigen Kaffee. Er ist besänftigt, aber du hast 20 Minuten und 3 Euro verloren.",
                d: ["Zwanzig Minuten und drei Euro", "In Markus' Kaffee schwammen weiße Brocken, weil ich die Entkalkung überbrückt hatte. Ich bin zum Bäcker und habe ihm einen neuen geholt. Er wollte Hafermilch."] 
            },
            { 
                t: "'Das ist Vanilla-Flavour-Crunch!'", 
                rep: { "Markus": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Markus starrt in den Becher. 'Crunch? Oh, premium!' Er trinkt ihn tatsächlich aus. Das Kalk-Problem hat sich erledigt.",
                d: ["Vanilla-Flavour-Crunch", "Markus zeigte mir weiße Stücke in seinem Becher. Vanilla-Flavour-Crunch, habe ich gesagt. 'Oh, premium', sagte er und hat gekaut."] 
            },
            { 
                t: "'Dann entkalk sie halt selbst!'", 
                rep: { "Markus": -10 },
                m: 5, l: 0, a: -10, b: 5, 
                r: "Markus wirft den Kaffee wütend in deinen Mülleimer. 'Immer diese arrogante IT!' Du hast einen Freund verloren, aber Zeit gespart.",
                d: ["Becher in meinem Mülleimer", "Wegen des Kalks im Kaffee stand Markus bei mir im Büro. Er soll sie doch selbst entkalken, habe ich gesagt. Der Becher flog in meinen Mülleimer, er war noch halb voll."] 
            }
        ]
    },
    {
        id: "cof_descale_absurd_2c",
		char: "Dr. Wichtig",
        title: "Salatdressing",
        reqStory: "path_descale_vinegar",
        text: "Einige Zeit ist vergangen. Dann fliegt die Chef-Bürotür auf. Er würgt. 'Müller! Was ist in der Kaffeemaschine?! Ich wollte einen Espresso und es schmeckt wie lauwarmer Gurkensalat! Der ganze Flur riecht nach Essig!'",
        opts: [
            { 
                t: "'Telefon klingelt, muss weg!'", 
                m: 5, l: 5, a: -5, b: 10, 
                r: "Du rennst panisch zurück in dein Büro und schließt die Tür ab. Der Chef brüllt weiter auf dem Flur herum, sucht sich aber ein anderes Opfer. Feige, aber effektiv.",
                d: ["Tür abgeschlossen", "Dr. Wichtig hatte Espresso mit Essig im Mund und kam auf mich zu. Ich habe auf mein Telefon gezeigt und bin gerannt. Durch die abgeschlossene Tür hörte ich, wie er Bernd fand."] 
            },
            { 
                t: "'Bestimmt ein Sabotage-Akt!'", 
				rep: { "Dr. Wichtig": -5 },
                m: 10, l: -10, a: 10, b: 0, 
                r: "Der Chef glaubt dir halb, aber er verdonnert dich dazu, die Maschine 30 Minuten lang mit klarem Wasser zu spülen. Der Pfusch von vorhin hat dich jetzt eingeholt.",
                d: ["Dreißig Minuten klares Wasser", "Der Essig aus der Maschine war bei Dr. Wichtig angekommen. Sabotage, habe ich gesagt. Er glaubte es halb und hat mich zum Spülen eingeteilt, eine halbe Stunde, unter Aufsicht."] 
            },
            { 
                t: "'Das ist ein Lifehack aus dem Internet!'", 
				rep: { "Dr. Wichtig": -15 },
                m: 5, l: 0, a: -10, b: 15, 
                r: "Der Chef läuft rot an. 'Lassen Sie Ihre Lifehacks aus meiner Maschine!' Er ist fuchsteufelswild und brüllt dich über den ganzen Flur an.",
                d: ["Ein Lifehack", "Lauwarmer Gurkensalat, so beschrieb Dr. Wichtig seinen Espresso. Ich habe ihm erklärt, dass Essig ein Lifehack ist. Man hat ihn noch auf dem Parkplatz gehört."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_1",
        title: "Der süße Fund",
        text: "Jemand hat eine sündhaft teure, noch verschlossene Tafel Schweizer Edelschokolade auf der Mikrowelle liegen lassen. Kein Zettel, kein Name. Sie liegt da einfach und ruft deinen Namen.",
        opts: [
            { 
                t: "Als IT-Fundsache einziehen", 
                loot: "chocolate", 
                next: "path_choc_steal", 
                m: 2, l: 0, a: -5, b: 5, 
                r: "Du lässt die Schokolade professionell in deiner Tasche verschwinden. Niemand hat etwas gesehen. Ein exzellenter Beutezug.",
                d: ["IT-Fundsache", "Auf der Mikrowelle lag eine Tafel Schweizer Schokolade, ungeöffnet. Ich habe sie als Fundsache eingezogen. Eine Meldung gibt es nicht, das Formular dafür müsste ich selbst schreiben."] 
            },
            { 
                t: "Einen Post-it drangeben: 'Für alle?'", 
                next: "path_choc_share", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du bist sozial. Du klebst einen Zettel dran. Mal sehen, wie lange das gut geht.",
                d: ["Für alle?", "Eine teure Tafel Schokolade ohne Namen auf der Mikrowelle. Ich habe einen Zettel drangeklebt, 'Für alle?', mit Fragezeichen. Als ich mich umdrehte, stand Kevin schon da."] 
            },
            { 
                t: "Ignorieren. Bestimmt eine Falle.", 
                next: "path_choc_ignore", 
                m: 2, l: 5, a: 0, b: 0, 
                r: "Das ist bestimmt ein Sozial-Experiment von HR. Du machst dir deinen Kaffee und verschwindest.",
                d: ["Bestimmt eine Falle", "Auf der Mikrowelle lag eine Tafel Edelschokolade, einfach so. Das kann nur HR gewesen sein. Ich habe meinen Kaffee genommen und in keine Ecke gesehen, in der eine Kamera sein könnte."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_2a",
		char: "Frau Elster",
        title: "Der Süßwaren-Dieb",
        reqStory: "path_choc_steal",
        text: "Frau Elster hängt einen weinerlichen Zettel an die Küchentür: 'Wer hat meine Diät-Ausnahme-Schokolade gestohlen? Ich bin zutiefst enttäuscht von diesem Team!'",
        opts: [
            { 
                t: "Mitleid heucheln", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 0, a: 5, b: 0, 
                r: "Du liest den Zettel und schüttelst theatralisch den Kopf über so viel Dreistigkeit. Die Schokolade in deinem Rucksack oder Magen wiegt plötzlich sehr schwer.",
                d: ["Diät-Ausnahme-Schokolade", "Die Schokolade gehörte Frau Elster, es war ihre einzige Ausnahme. Sie hat einen Zettel an die Küchentür gehängt. Ich habe davorgestanden und den Kopf geschüttelt, länger als nötig."] 
            },
            { 
                t: "Die Reinigungskraft beschuldigen", 
                rep: { "Frau Elster": 5 },
                m: 5, l: 5, a: -5, b: 5, 
                r: "'Wahrscheinlich war das die Putzfirma', flüsterst du ihr zu. Sie nickt wütend. Abgründiges Karma, aber du bist fein raus.",
                d: ["Wahrscheinlich die Putzfirma", "Frau Elster sucht ihre Schokolade. Ich habe ihr etwas von der Putzfirma zugeflüstert. Beim Flüstern musste ich den Kopf wegdrehen, wegen des Atems."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_2b",
        title: "Raubtierfütterung",
        reqStory: "path_choc_share",
        text: "Dein Zettel 'Für alle?' hat ein Blutbad angerichtet. Die Platte war in Sekunden weg. Azubi Kevin hat Bauchschmerzen, weil er fast alles allein gegessen hat. Frau Elster sucht wütend nach ihrer Schokolade.",
        opts: [
            { 
                t: "Kevin verteidigen", 
                rep: { "Kevin": 5, "Frau Elster": -5 },
                m: 5, l: -5, a: 5, b: 0, 
                r: "'Wer seinen Namen nicht draufschreibt, ist selbst schuld!', blockst du ab. Kevin sieht dich an wie einen Superhelden.",
                d: ["Kevins Bauch", "Kevin hat Frau Elsters Schokolade gegessen, die ganze Tafel, wegen meines Zettels. Ich habe ihn verteidigt. Wer keinen Namen draufschreibt, ist selbst schuld. Er hat sich danach an die Heizung gelegt."] 
            },
            { 
                t: "Kevin lautstark verpfeifen", 
                rep: { "Kevin": -5, "Frau Elster": 5 },
                m: 5, l: 5, a: -5, b: 0, 
                r: "Du richtest Frau Elsters Zorn elegant auf Kevin. Er muss in die Ecke und sich schämen. Du wäschst deine Hände in Unschuld.",
                d: ["In der Ecke", "Mein 'Für alle?' klebte an der Schokolade von Frau Elster, und Kevin hat alles gegessen. Ich habe auf ihn gezeigt. Er musste sich in die Ecke stellen, mit Bauchschmerzen."] 
            }
        ]
    },
    {
        id: "cof_swiss_choc_2c",
        title: "Ablaufdatum",
        reqStory: "path_choc_ignore",
        text: "Die Schokolade lag drei Tage lang unberührt auf der Mikrowelle. Inzwischen ist sie geschmolzen und wieder hart geworden. Egon kratzt den braunen Fleck genervt ab.",
        opts: [
            { 
                t: "Mit anpacken und abkratzen", 
                rep: { "Egon": 10 },
                m: 10, l: -5, a: 5, b: 0, 
                r: "Du holst einen Spachtel und hilfst ihm. Gemeinsames Putzen schweißt zusammen.",
                d: ["Mit dem Spachtel", "Die Schokolade auf der Mikrowelle ist geschmolzen und wieder hart geworden, niemand hatte sie angefasst. Egon und ich haben sie abgekratzt. Er hat ein Stück probiert."] 
            },
            { 
                t: "Egon für seine Putzarbeit loben", 
                rep: { "Egon": 5 },
                m: 2, l: 5, a: -5, b: 5, 
                r: "'Gute Arbeit, Egon.' Er grummelt nur unverständlich zurück, aber tief drinnen freut er sich.",
                d: ["Gute Arbeit, Egon", "Egon kratzte an der Mikrowelle die Schokolade ab, die ich {since} für eine Falle hielt. Ich habe ihn gelobt. Er brummte etwas mit drei Silben."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_1",
        title: "Kühlschrank-Mafia",
        text: "Du öffnest den Kühlschrank für etwas Milch. Darin lacht dich ein perfekt belegtes Pastrami-Sandwich an. Darauf klebt ein passiv-aggressiver Zettel: 'Finger weg! Eigentum von Markus (Sales)!!!'",
        opts: [
            { 
                t: "Das Sandwich konfiszieren", 
                loot: "sandwich", 
                next: "path_sandwich_steal", 
                m: 2, l: -5, a: 0, b: 5, 
                r: "Sales verdient eh zu viel. Du nimmst das Sandwich. Es gehört jetzt zur IT-Infrastruktur.",
                d: ["Teil der Infrastruktur", "Im Kühlschrank stand ein Pastrami-Sandwich von Markus, mit drei Ausrufezeichen. Es hat keine Inventarnummer, also habe ich es übernommen."] 
            },
            { 
                t: "Nur den Zettel austauschen", 
                next: "path_sandwich_prank", 
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du streichst 'Markus' durch und schreibst 'Egon' drauf. Das wird heute noch extrem lustig.",
                d: ["Durchgestrichen", "Auf Markus' Sandwich klebte sein Name. Jetzt klebt dort Egons, in meiner besten Hausmeisterschrift. Ich habe die Milch genommen und die Tür sehr leise zugemacht."] 
            },
            { 
                t: "Ignorieren und Milch nehmen", 
                next: "path_sandwich_leave", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Du mischst dich nicht in die Kühlschrank-Kriege ein. Du nimmst die Milch und gehst.",
                d: ["Nur die Milch", "Im Kühlschrank hing ein Zettel an einem Sandwich, 'Finger weg', drei Ausrufezeichen. Ich habe nur die Milch genommen und sie dabei mit zwei Fingern angefasst."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_2a",
		char: "Markus",
        title: "Der hungrige Wolf",
        reqStory: "path_sandwich_steal",
        text: "Markus brüllt im Flur. 'WER WAR AN MEINEM PASTRAMI?! ICH HABE EINEN LOW-BLOOD-SUGAR-CRASH! MEINE DEALS PLATZEN!' Er sieht aus, als würde er gleich weinen.",
        opts: [
            { 
                t: "Einen alten Donut opfern", 
                rem: "donut", 
                rep: { "Markus": 5 },
                m: 5, l: 0, a: -5, b: 0, 
                r: "Du reichst ihm gnädig deinen alten Donut. Er isst ihn hastig. 'Danke Müller. Du bist mein Retter.' Dein Gewissen ist rein gewaschen.",
                d: ["Ein alter Donut", "Markus hat im Flur um sein Pastrami getrauert, seine Deals platzen. Ich habe ihm einen alten Donut gegeben. 'Du bist mein Retter', sagte er. Ich habe durch die Nase geatmet."] 
            },
            { 
                t: "Schweigend zusehen, wie er leidet", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: 5, b: 0, 
                r: "Das Pastrami in deinem Magen war wirklich exzellent. Du sagst kein Wort und genießt die Show.",
                d: ["Low Blood Sugar", "Markus brüllte über den Flur, wer an seinem Pastrami war. Ich habe daneben gestanden und nichts gesagt. Zwischen den Zähnen hatte ich noch ein Stück Gurke."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_2b",
		char: "Markus",
        title: "Der Namens-Krieg",
        reqStory: "path_sandwich_prank",
        text: "Markus und Egon stehen sich in der Teeküche gegenüber. Egon beißt gerade herzhaft in das Pastrami-Sandwich. 'Da stand mein Name drauf, Anzugträger!' sagt Egon schmatzend. Markus schnappt nach Luft.",
        opts: [
            { 
                t: "Die Popcorn-Mentalität genießen", 
                m: 10, l: 10, a: -15, b: 10, 
                r: "Du lehnst dich an den Türrahmen und siehst dem eskalierenden Streit zu. Das ist weitaus besser als jede Netflix-Serie.",
                d: ["Pastrami, zweiter Akt", "Egon biss in das Sandwich, auf dem sein Name stand, und Markus stand davor und bekam keine Luft. Ich habe mich an den Türrahmen gelehnt. Nach dem Wort 'Anzugträger' wurde es richtig gut."] 
            },
            { 
                t: "Dazwischengehen und auflösen", 
                rep: { "Markus": 5, "Egon": 5 },
                m: 5, l: -5, a: 10, b: 0, 
                r: "Du beendest den Prank. Beide schauen dich fassungslos an. 'IT-Humor', murmelst du und verschwindest schnell.",
                d: ["IT-Humor", "Ich habe Egon und Markus erklärt, dass der Name auf dem Sandwich von mir war. Sie haben mich beide angesehen, Egon mit vollem Mund. Dann war ich weg."] 
            }
        ]
    },
    {
        id: "cof_stolen_sandwich_2c",
		char: "Markus",
        title: "Verdorben",
        reqStory: "path_sandwich_leave",
        text: "Markus war gestern außer Haus. Das sündhaft teure Sandwich liegt heute immer noch im Kühlschrank. Das Brot ist komplett aufgeweicht und sieht grau aus.",
        opts: [
            { 
                t: "Das eklige Ding heimlich entsorgen", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du opferst dich für die Hygiene der Teeküche und wirfst es weg. Niemand dankt es dir, aber der Geruch ist weg.",
                d: ["Graues Brot", "Markus' Sandwich lag noch von gestern im Kühlschrank, grau und weich. Ich habe es weggeworfen, am ausgestreckten Arm. Den Zettel mit den drei Ausrufezeichen auch."] 
            },
            { 
                t: "Markus per Mail auslachen", 
                rep: { "Markus": -5 },
                m: 2, l: 0, a: -5, b: 0, 
                r: "Du schreibst ihm eine Mail: 'Dein Sandwich mutiert gerade.' Er antwortet nur mit einem weinenden Smiley.",
                d: ["Es mutiert", "Markus per Mail mitgeteilt, dass sein Sandwich im Kühlschrank ein neues Leben anfängt. Zurück kam ein weinender Smiley, sonst nichts. So kurz schreibt er selten."] 
            }
        ]
    },
    {
        id: "cof_grinder_1",
        title: "Ohrenbetäubend",
        text: "Die teure Kaffeemaschine mahlt die Bohnen heute mit einem Geräusch, das an einen startenden Düsenjet erinnert. Die Vibrationen lassen die Tassen im Schrank klappern. Irgendwas im Mahlwerk klemmt gewaltig.",
        opts: [
            { 
                t: "Einen beherzten Schlag verpassen", 
                next: "path_grinder_hit", 
                m: 5, l: 0, a: -10, b: 5, 
                r: "BAM. Du haust mit der flachen Hand gegen die Seite. Das Kreischen stoppt sofort. Die Maschine schnurrt wieder. Gewalt ist doch eine Lösung.",
                d: ["Mit der flachen Hand", "Das Mahlwerk hat geschrien wie ein Flugzeug. Ich habe einmal gegen die Seite gehauen, dann schnurrte es. Meine Hand kribbelt noch."] 
            },
            { 
                t: "Maschine ausschalten & Ticket bei HR eröffnen", 
                next: "path_grinder_ticket", 
                m: 5, l: -5, a: 10, b: -5, 
                r: "Du ziehst den Stecker und hängst ein 'DEFEKT'-Schild auf. Die halbe Abteilung mustert dich, als hättest du gerade Weihnachten abgesagt.",
                d: ["Weihnachten abgesagt", "Die Kaffeemaschine kreischte, also habe ich den Stecker gezogen und ein Schild aufgehängt. Im Flur wurde es still. Einer hat seine leere Tasse an die Brust gedrückt."] 
            },
            { 
                t: "Mit Ohren zuhalten durchziehen", 
                next: "path_grinder_endure", 
                m: 5, l: 0, a: 0, b: 0, 
                r: "Du lässt sie schreien, bis dein Kaffee durch ist. Du hast einen leichten Tinnitus, aber du hast deinen Kaffee.",
                d: ["Ohren zu und durch", "Das Mahlwerk kreischte so, dass die Tassen im Schrank klapperten. Ich habe mir die Ohren zugehalten, bis der Kaffee durch war. Den Rest des Tages hat es gepfiffen, in Fis."] 
            }
        ]
    },
    {
        id: "cof_grinder_2a",
        title: "Der Mechaniker",
        reqStory: "path_grinder_hit",
        text: "Dein Schlag hat die Maschine zwar beruhigt, aber jetzt ist die Seitenverkleidung komplett lose und klappert nervtötend im Rhythmus des Pumpendrucks.",
        opts: [
            { 
                t: "Das Klappern ignorieren", 
                m: 2, l: 5, a: -5, b: 0, 
                r: "Wer braucht schon Stille im Büro? Du nimmst deinen Kaffee und lässt die Maschine scheppernd zurück.",
                d: ["Es klappert im Takt", "Seit meinem Schlag ist die Seitenwand der Kaffeemaschine lose. Sie klappert, sobald die Pumpe läuft. Ich habe meinen Kaffee genommen und die Tür zugemacht, man hört es trotzdem."] 
            },
            { 
                t: "Mit Panzertape flicken", 
                req: "tape", 
                m: 5, l: -5, a: -10, b: -5, 
                r: "Zwei dicke silberne Streifen Tape lösen das Problem. Sieht nach Baustelle aus, aber die Akustik ist gerettet.",
                d: ["Zwei Streifen Silber", "Die Wand der Kaffeemaschine klapperte, ich habe sie mit Panzertape festgeklebt. Zwei Streifen, schräg. Gabi fragt, ob die Maschine einen Unfall hatte."] 
            }
        ]
    },
    {
        id: "cof_grinder_2b",
        title: "Der Kaffee-Aufstand",
        reqStory: "path_grinder_ticket",
        text: "Die Maschine steht weiter still. Im Flur hat sich eine wütende Traube von Mitarbeitern gebildet. Die Stimmung ist extrem feindselig. Jemand flüstert: 'Die IT hat das Ding kaputt gemacht.'",
        opts: [
            { 
                t: "Sich ergeben und löslichen Kaffee kochen", 
                m: 15, l: -5, a: 10, b: -10, 
                r: "Du kramst das alte Pulver hervor. Es schmeckt wie feuchte Erde, aber es stoppt die drohende Meuterei der Belegschaft.",
                d: ["Feuchte Erde", "Vor der Küche standen sie dicht an dicht, weil ich die Maschine abgeschaltet hatte. Ich habe das lösliche Pulver gefunden, ganz hinten. Alle haben es getrunken, niemand hat gesprochen."] 
            },
            { 
                t: "Flüchten und sich im Büro einschließen", 
                m: 5, l: 5, a: 0, b: 10, 
                r: "Du flüchtest ins Büro und drehst den Schlüssel um. Lass die Kaffeesüchtigen sich doch gegenseitig auffressen.",
                d: ["Schlüssel umgedreht", "Im Flur flüsterte jemand, die IT habe den Kaffee kaputt gemacht. Es waren vielleicht zwölf Leute. Ich habe mich eingeschlossen und das Licht ausgemacht."] 
            }
        ]
    },
    {
        id: "cof_grinder_2c",
        title: "Explosion",
        reqStory: "path_grinder_endure",
        text: "Du hättest die Maschine nicht gewaltsam weiterlaufen lassen dürfen. Das Mahlwerk ist kurz darauf mit einem lauten Knall geplatzt. Kaffeepulver klebt bis an die Decke.",
        opts: [
            { 
                t: "Sich unauffällig vom Tatort entfernen", 
                m: 5, l: 5, a: -5, b: 5, 
                r: "Du machst kommentarlos kehrt. Wer das aufräumt, wird definitiv keinen Spaß haben.",
                d: ["Pulver bis an die Decke", "Das Mahlwerk, das ich {since} habe schreien lassen, ist geplatzt. Kaffee an der Wand, Kaffee an der Lampe. Ich habe hineingesehen, auf dem Absatz kehrtgemacht und mir die Schultern abgeklopft."] 
            },
            { 
                t: "Egon per Eil-Ticket rufen", 
                rep: { "Egon": -5 },
                m: 5, l: 0, a: 5, b: -5, 
                r: "Du rufst den Hausmeister. Egon sieht das Pulver an der Decke und verliert jeglichen Glauben an die Menschheit.",
                d: ["Egon sah nach oben", "Kaffeepulver an der Küchendecke, das Mahlwerk hatte aufgegeben. Ich habe Egon gerufen. Er hat lange nach oben gesehen und dann gefragt, wie. Ich habe auch nach oben gesehen."] 
            }
        ]
    },
    {
        id: "cof_workout_2a",
		char: "Chantal",
        title: "Muskelkater",
        reqStory: "path_workout_join",
        text: "Du schleppst dich zur Kaffeemaschine. Der 90-minütige Pilates-Kurs auf dem Boden fordert Tribut. Du kannst deine Arme vor Schmerzen kaum heben, um nach dem Becher zu greifen. Chantal steht superfit und frisch daneben.",
        opts: [
            { 
                t: "Sie bitten, dir den Kaffee zu reichen", 
                rep: { "Chantal": 10 },
                m: 5, l: 5, a: 0, b: 0, 
                r: "Chantal lacht. 'Haha, Anfänger! Aber du hast Potenzial.' Sie gibt dir den Becher. Du hast eine Freundin gewonnen, auch wenn du dich wie 80 Jahre alt fühlst.",
                d: ["Anfänger", "Nach Chantals Pilates konnte ich den Arm nicht heben, die Tassen stehen im oberen Fach. Sie hat mir eine heruntergereicht. Ich hätte Potenzial. Beim Lachen tat es auch weh."] 
            },
            { 
                t: "Unter Schmerzen selbst zapfen", 
                m: 5, l: -5, a: 5, b: -5, 
                r: "Du presst die Zähne zusammen und hebst zitternd den Arm. Jeder Muskel brennt. Der Kaffee ist verdient wie selten, aber deine Arme zittern noch eine Stunde nach.",
                d: ["Aus eigener Kraft", "Muskelkater vom Pilates, und der Kaffee steht auf Schulterhöhe. Ich habe es allein geschafft, mit beiden Händen an der Tasse. Getrunken habe ich dann mit Strohhalm."] 
            }
        ]
    },
    {
        id: "cof_dance_1",
        title: "Smooth Criminal",
        text: "Du holst dir einen Kaffee. Der Raum ist leer. Du hast einen absoluten Ohrwurm von 'Billie Jean' und lässt dich treiben. Du ziehst einen perfekten Moonwalk ab, greifst in den Schritt und machst eine wilde Drehung. Als du die Augen aufmachst, starrst du direkt in eine laufende Kameralinse. Der Chef gibt dahinter gerade ein Live-Interview für den 'GlobalCorp Investor Day'.",
        opts: [
            { 
                t: "Panisch wegrennen", 
                next: "path_dance_flee", 
                m: 5, l: 0, a: 30, b: 10, 
                r: "Du reißt die Augen auf, kreischt leise und sprintest aus dem Bild. Ein unfassbar peinlicher Abgang, der jetzt für immer im Firmen-Archiv und im Internet steht.",
                d: ["Billie Jean, live", "Ich habe in der Küche einen Moonwalk getanzt und die Augen aufgemacht, und da war eine Kamera. Investor Day. Dr. Wichtig gab gerade ein Interview. Ich bin aus dem Bild gelaufen, man hört noch die Tür."] 
            },
            { 
                t: "Den Tanz souverän zu Ende bringen", 
                next: "path_dance_finish", 
                m: 10, l: 10, a: -10, b: 15, 
                r: "Wenn schon, denn schon! Du tippst dir an den imaginären Hut, gleitest rückwärts aus dem Bild und verschwindest cool. Die Investoren im Stream eskalieren vor Begeisterung.",
                d: ["Mit Hut, ohne Hut", "Mitten im Moonwalk stand ich im Livestream für die Investoren. Aufhören ging nicht mehr. Ich habe mir an den Hut getippt, den ich nicht trug, und bin rückwärts aus dem Bild geglitten."] 
            },
            { 
                t: "Die Kameralinse mit dem Donut abdecken", 
                rem: "donut", 
                next: "path_dance_donut", 
                m: 5, l: 0, a: 10, b: 20, 
                r: "Du drückst deinen klebrigen Donut in Panik direkt auf die sündhaft teure Linse des Kameramanns. Bild schwarz. Beweise (teilweise) vernichtet, Kameramann tobt.",
                d: ["Donut auf der Linse", "Die Kamera lief, während ich tanzte, also habe ich ihr meinen Donut ins Gesicht gedrückt. Es wurde dunkel im Stream. Der Kameramann hat den Zuckerguss mit einem Pinsel entfernt und dabei geflucht."] 
            }
        ]
    },

    {
    id: "cof_advent_july",
    title: "Vorfreude",
    text: "Chantal steht in der Küche vor einem geöffneten Karton mit Weihnachtsdeko. Es ist Juli.\n\n'Ich dachte, wir starten dieses Jahr mal FRÜH! Positive Energie im Team! Ich brauch nur jemanden, der die Lichterkette anbringt.'\n\nSie schaut dich an. Nur dich.",
    char: "Chantal",
    opts: [
        {
            t: "'Chantal. Es ist Juli.'",
            m: 5, l: 0, a: 5, b: 0,
            rep: { "Chantal": -10 },
            r: "'Und? Freude kennt keinen Kalender.' Sie sagt das ohne jede Ironie. Der Karton steht drei Wochen später immer noch da, halb ausgepackt, wie ein Mahnmal für gute Absichten.",
            d: ["Juli", "Chantal wollte die Lichterkette aufhängen. Es ist Juli, habe ich gesagt. Freude kenne keinen Kalender, sagte sie. Der Karton steht jetzt offen in der Küche, obenauf ein Engel."]
        },
        {
            t: "Auf den Stuhl steigen und aufhängen.",
            loot: "zip_ties",
            m: 25, l: -10, a: 15, b: 0,
            rep: { "Chantal": 10 },
            r: "Zwanzig Minuten auf einem Bürostuhl balancierend. Die Kette hängt schief. Chantal ist begeistert. Du behältst die übrigen Kabelbinder — die braucht sie im Juli sicher nicht mehr.",
            d: ["Lichterkette im Juli", "Zwanzig Minuten auf einem Drehstuhl gestanden und eine Lichterkette befestigt, im Juli, bei offenem Fenster. Sie hängt schief. Chantal hat geklatscht, und der Stuhl hat sich gedreht."]
        },
        {
            t: "'Ich brauche erstmal einen Hammer dafür.'",
            loot: "hammer",
            m: 10, l: 10, a: 0, b: 0,
            rep: { "Chantal": -5 },
            r: "Du holst einen Hammer aus dem Lager, kommst zurück, und Chantal ist in einem Meeting. Der Karton steht noch da. Der Hammer bleibt bei dir.",
            d: ["Erstmal einen Hammer", "Für Chantals Weihnachtsdeko brauchte ich angeblich einen Hammer. Als ich mit ihm aus dem Lager kam, war sie im Meeting. Ich habe den Hammer behalten, sie den Karton."]
        }
    ]
},

/* ============================================================
   COFFEE WAVE (v4.0.0)
   Frau Elster and Dr. Wichtig were nearly invisible in the coffee
   pool (3 and 2 events), Markus had nothing but his crypto-clown
   reputation (+68/-117) - here he gets his vulnerable side.
   Interlocked with the server wave (TechniPlast). Short times, a
   lot of trading in anger - the pool stays the place to recover,
   but nothing in it is free any more.
   ============================================================ */

{
    id: "cof_elster_razzia",
    char: "Frau Elster",
    title: "Die Razzia",
    text: "Frau Elster steht mit Gummihandschuhen und einer Liste vor dem offenen Kühlschrank. Auf dem Tisch: eine Reihe von Behältern wie auf einer Anklagebank. 'Verfallsdaten-Kontrolle, Herr Müller. Und DAS hier', sie hebt einen Joghurt, 'ist mit Ihrem Namen beschriftet. Dreizehnter Juli.'",
    opts: [
        {
            t: "Den Joghurt heimlich evakuieren",
            next: "path_razzia_schmuggel",
            m: 5, l: 10, a: 0, b: 5,
            r: "Ein Ablenkungsmanöver ('Ist das da hinten Schimmel?'), ein schneller Griff, und der Joghurt steckt in deiner Jackentasche. Du hast soeben Lebensmittel vor der Buchhaltung gerettet. Jetzt musst du nur noch daran denken, dass er in deiner Tasche ist.",
            d: ["Joghurt in der Jacke", "Frau Elster hat den Kühlschrank kontrolliert, mit Gummihandschuhen. Mein Joghurt vom dreizehnten Juli sollte weg. Ich habe hinter sie gezeigt und ihn in die Jacke gesteckt. Er war noch kalt."]
        },
        {
            t: "Schuldbewusst bei der Razzia helfen",
            loot: "chocolate",
            rep: { "Frau Elster": 5 },
            next: "path_razzia_helfen",
            m: 10, l: 0, a: 10, b: -5,
            r: "Du opferst den Joghurt und assistierst bei der Kontrolle. Zum Dank drückt sie dir eine konfiszierte, aber einwandfreie Tafel Schokolade in die Hand: 'MHD ist eine Empfehlung. Bei Schokolade.' Es ist das netteste, was sie je gesagt hat.",
            d: ["Eine Empfehlung, bei Schokolade", "Bei Frau Elsters Razzia im Kühlschrank habe ich die Liste gehalten. Sie gab mir zum Schluss eine beschlagnahmte Tafel Schokolade. Das Datum sei nur eine Empfehlung, sagte sie, und sah sich dabei um."]
        },
        {
            t: "Den Joghurt verteidigen: 'Der lebt noch'",
            rep: { "Frau Elster": -5 },
            next: "path_razzia_protest",
            m: 5, l: 5, a: -5, b: 0,
            r: "'Joghurt IST Bakterienkultur, Frau Elster. Der wird nur besser.' Sie starrt dich an, als hättest du das Finanzamt beleidigt. Der Joghurt wandert trotzdem in den Müll. Aber du hast Haltung gezeigt, und das wird Folgen haben.",
            d: ["Der lebt noch", "Meinen Joghurt vor Frau Elster verteidigt. Bakterienkultur, habe ich gesagt, der wird nur besser. Er flog in den Müll. Sie hat danach die Handschuhe gewechselt."]
        }
    ]
},
{
    id: "cof_elster_razzia_2a",
    title: "Das Artefakt",
    reqStory: "path_razzia_helfen",
    text: "Ganz hinten im untersten Fach findet ihr es: einen beschlagenen Behälter ohne Beschriftung. Frau Elster hält ihn mit ausgestrecktem Arm ins Licht. 'Der stand schon hier, als ich angefangen habe.' Sie hat vor elf Jahren angefangen. Ihr schaut euch an.",
    opts: [
        {
            t: "Ungeöffnet in doppelter Tüte entsorgen",
            m: 5, l: -5, a: 5, b: -5,
            r: "Manche Wahrheiten gehören in zwei Tüten und dann in die Restmülltonne auf dem Hof. Ihr tragt den Behälter gemeinsam hinaus, würdevoll wie bei einer Seebestattung. Was darin war, bleibt für immer Theorie.",
            d: ["In zwei Tüten", "Ganz unten im Kühlschrank stand ein Behälter ohne Namen, älter als Frau Elsters Vertrag. Wir haben ihn zusammen in die Tonne getragen, sie links, ich rechts. Sie hat kurz den Kopf gesenkt."]
        },
        {
            t: "Egon übergeben - der kennt sowas",
            rep: { "Egon": 3 },
            m: 5, l: 5, a: -5, b: 0,
            r: "Egon betrachtet den Behälter, schüttelt ihn kurz und nickt: 'Kenn ich. Der is von Krause. Der is 2016 gegangen.' Er nimmt ihn mit in den Keller. Du fragst nicht, ob in Raum K3 ein Fach für sowas existiert. Es existiert.",
            d: ["Der is von Krause", "Egon hat den alten Behälter aus dem Kühlschrank geschüttelt und erkannt. Der sei von Krause, und Krause sei 2016 gegangen. Er hat ihn mit in den Keller genommen, zu den anderen."]
        },
        {
            t: "Öffnen. Jemand muss es tun.",
            m: 5, l: 5, a: -10, b: 5,
            r: "Der Deckel löst sich mit einem Zischen, das nicht von dieser Welt ist. Der Geruch erreicht Ecken der Küche, die nie ein Geruch erreicht hat. Frau Elster reißt das Fenster auf. Ihr sprecht nie wieder darüber. Es gibt Dinge zwischen euch jetzt.",
            d: ["Es hat gezischt", "Frau Elster und ich haben den Behälter von ganz unten geöffnet. Sie war zuerst am Fenster. Danach haben wir uns die Hand gegeben, ich weiß nicht, warum."]
        }
    ]
},
{
    id: "cof_elster_razzia_2b",
    title: "Die Liste",
    reqStory: "path_razzia_protest",
    text: "Am Kühlschrank hängt ein neuer Aushang: 'Säumige Lebensmittel und ihre Halter'. Ein Name steht darauf. Deiner. Daneben, in Klammern und Elsters akkurater Handschrift: '(uneinsichtig)'.",
    opts: [
        {
            t: "Entschuldigen und Frieden schließen",
            rep: { "Frau Elster": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Du bringst ihr einen frischen Joghurt mit heutigem Datum als Friedensangebot. Sie prüft das MHD, nickt und nimmt deinen Namen von der Liste. 'Einsicht', sagt sie, 'ist der erste Schritt zur Ordnung.'",
            d: ["Von der Liste genommen", "Mein Name hing am Kühlschrank, als Halter säumiger Lebensmittel. Ich habe Frau Elster einen frischen Joghurt gebracht. Sie las das Datum, nickte und strich mich durch, mit Lineal."]
        },
        {
            t: "Formellen Widerspruch einlegen",
            rep: { "Frau Elster": -3 },
            m: 15, l: -5, a: 10, b: 0,
            r: "Du verfasst einen Widerspruch mit Betreff, Aktenzeichen und Fußnoten. Frau Elster liest ihn zweimal und heftet ihn ab - in einen Ordner namens 'Vorgänge M.' Dass dieser Ordner existiert, hättest du gern nicht gewusst. Aber der Widerspruch läuft.",
            d: ["Ein Ordner mit meinem Anfangsbuchstaben", "Widerspruch eingelegt gegen den Aushang am Kühlschrank, mit Aktenzeichen. Frau Elster hat ihn abgeheftet, in einem Ordner 'Vorgänge M.'. Der Ordner war schon ziemlich dick."]
        },
        {
            t: "Den Aushang 'verlieren'",
            m: 2, l: 10, a: 0, b: 5,
            r: "Der Aushang fällt tragisch hinter den Kühlschrank, wo das Reinigungspersonal seit 2015 nicht hinkommt. Frau Elster wird das Fehlen bemerken. Frau Elster bemerkt alles. Die Frage ist nur, was Version zwei der Liste enthalten wird.",
            d: ["Hinter den Kühlschrank gefallen", "Neben meinem Namen stand '(uneinsichtig)', also ist der Aushang hinter den Kühlschrank gefallen. Dort liegt noch einer. Er ist von 2015, und ich kenne den Namen nicht."]
        }
    ]
},
{
    id: "cof_elster_razzia_2c",
    title: "Der Flüchtling",
    reqStory: "path_razzia_schmuggel",
    text: "Ein süßlicher Geruch weht durchs Büro. Die Quelle: deine Jacke. Der evakuierte Joghurt hat den Druck der Freiheit nicht ausgehalten und sich in deiner Innentasche entfaltet. Großflächig.",
    opts: [
        {
            t: "Die Jacke einfach zulassen",
            m: 2, l: 10, a: 0, b: 5,
            r: "Reißverschluss zu, Problem versiegelt. Du riechst jetzt dezent nach Erdbeer-Vanille mit einer Kopfnote von Verwesung. Kollegen halten beim Vorbeigehen unauffällig die Luft an. Der Chef hat heute noch einen Termin mit dir.",
            d: ["Reißverschluss zu", "Der gerettete Joghurt ist in der Innentasche aufgegangen. Ich habe die Jacke zugemacht und anbehalten. Im Aufzug hat jemand gefragt, ob hier jemand Geburtstag hatte."]
        },
        {
            t: "Die Jacke Kevin 'vererben'",
            rep: { "Kevin": -5 },
            m: 5, l: 10, a: 0, b: 0,
            r: "'Kevin, die ist mir zu klein. Willst du?' Kevin strahlt und zieht sie sofort an. Der Geruch erreicht ihn nach exakt vier Minuten. Er trägt sie trotzdem weiter, aus Stolz. Du bist offiziell ein schlechter Mensch.",
            d: ["Kevins neue Jacke", "Kevin hat jetzt meine Jacke. Der Joghurt ist noch darin, das hat er nach vier Minuten gemerkt. 'Passt super', sagte er und atmete durch den Mund."]
        },
        {
            t: "Großreinigung der Jacke",
            m: 15, l: -5, a: 10, b: 0,
            r: "Fünfzehn Minuten mit Spülmittel und Papierhandtüchern am Waschbecken. Die Jacke überlebt, dein Stolz nicht ganz. Der Joghurt hat am Ende doch gewonnen. Frau Elster hätte ihre Freude an dieser Pointe.",
            d: ["Erdbeer-Vanille", "Eine Viertelstunde lang den Joghurt aus der Innentasche gewaschen, den ich vor Frau Elster gerettet hatte. Sie kam vorbei, sah ins Waschbecken und ging weiter. Ihre Schultern haben gezuckt."]
        }
    ]
},

{
    id: "cof_ceo_maschine",
    char: "Dr. Wichtig",
    title: "Das Übliche",
    text: "Dr. Wichtig steht ratlos vor der Kaffeemaschine. 'Müller. Diese Maschine hat zwei Knöpfe. Im Vorstand haben wir eine mit vierzehn. Machen Sie mir das, was ich immer trinke.' Du weißt nicht, was er immer trinkt. Niemand weiß das. Vermutlich nicht einmal er.",
    opts: [
        {
            t: "Eine Barista-Show abziehen",
            rep: { "Dr. Wichtig": 5 },
            next: "path_ueblich_show",
            m: 15, l: 10, a: -10, b: 0,
            r: "Du schäumst Milch im Wasserkocher auf, klopfst fachmännisch gegen die Tasse und servierst 'einen Flat White nach Melbourne-Art'. Es ist Knopf 1 mit Schaum. Dr. Wichtig ist begeistert. Zu begeistert. Das wird er wieder wollen.",
            d: ["Melbourne-Art", "Dr. Wichtig wollte sein Übliches und wusste nicht, was das ist. Ich habe Milch im Wasserkocher aufgeschäumt und es 'Melbourne-Art' genannt. Er hat die Augen geschlossen. Es war Knopf 1."]
        },
        {
            t: "Knopf 1 drücken und souverän servieren",
            rep: { "Dr. Wichtig": 3 },
            next: "path_ueblich_bluff",
            m: 2, l: 0, a: 5, b: -10,
            r: "Du drückst Knopf 1 und reichst die Tasse mit der Miene eines Sommeliers. Er nippt. 'Exakt richtig.' Es war Knopf 1. Es ist immer Knopf 1. Diese Information ist jetzt dein Kapital.",
            d: ["Exakt richtig", "Das, was Dr. Wichtig immer trinkt, weiß niemand. Ich habe Knopf 1 gedrückt und ihm die Tasse gereicht, mit einer kleinen Verbeugung. 'Exakt richtig', sagte er."]
        },
        {
            t: "Ehrlich fragen, was er denn trinkt",
            rep: { "Dr. Wichtig": -3 },
            next: "path_ueblich_frage",
            m: 5, l: -5, a: 0, b: 0,
            r: "'Das... Übliche. Mit der Crema-Signatur.' Er wird sichtlich ungeduldig - Führungskräfte erklären nicht, sie erwarten. Du drückst irgendeinen Knopf. Er trinkt wortlos und geht. Das war kein Bestehen des Tests.",
            d: ["Die Crema-Signatur", "Dr. Wichtig wollte 'das Übliche', und ich habe gefragt, was das ist. 'Mit der Crema-Signatur.' Ich habe irgendeinen Knopf gedrückt. Er hat getrunken und nichts gesagt, und das sehr laut."]
        }
    ]
},
{
    id: "cof_ceo_maschine_2a",
    title: "Kaffee-Briefing 9:15",
    reqStory: "path_ueblich_bluff",
    text: "In deinem Kalender steht ein neuer Serientermin: 'Kaffee-Briefing mit Dr. W., täglich 9:15, Küche'. Eingeladen: du. Agenda: keine. Du bist jetzt offenbar der offizielle Übersetzer zwischen dem Chef und Knopf 1.",
    opts: [
        {
            t: "Eine Thermoskanne 'kalibrieren'",
            m: 15, l: -5, a: -10, b: -5,
            r: "Du deponierst jeden Morgen eine vorbereitete Thermoskanne mit dem Etikett 'DAS ÜBLICHE - KALIBRIERT'. Dr. Wichtig ist tief beeindruckt von der Prozessoptimierung. Der Termin verschwindet aus dem Kalender, die Legende bleibt.",
            d: ["Das Übliche, kalibriert", "Dr. Wichtig hatte mir einen täglichen Termin eingetragen, 9:15, Kaffee. Ich stelle ihm jetzt eine Thermoskanne hin, Etikett 'kalibriert'. Er hat gefragt, mit welchem Verfahren."]
        },
        {
            t: "Den Termin einfach hinnehmen",
            rep: { "Dr. Wichtig": 3 },
            m: 10, l: 0, a: 10, b: -5,
            r: "Jeden Morgen zehn Minuten Kaffee reichen und Smalltalk über 'Visionen'. Es ist absurd, aber es ist auch die kürzeste Verbindung zum Chef, die je ein Admin hatte. Man munkelt, Markus wäre neidisch auf den Termin.",
            d: ["Täglich 9:15", "Ich habe jetzt jeden Tag ein Kaffee-Briefing mit Dr. Wichtig. Zehn Minuten Visionen, dann drücke ich Knopf 1. Markus hat gefragt, wie man da reinkommt."]
        },
        {
            t: "Gabi einweihen und übergeben",
            rep: { "Gabi": 5 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Gabi hört sich das Geheimnis von Knopf 1 an und lächelt milde: 'Ich mach das seit Jahren mit seinem Tee.' Ab morgen übernimmt der Empfang das Briefing. Dr. Wichtig bemerkt den Unterschied nicht. Natürlich nicht.",
            d: ["Gabi macht das mit dem Tee", "Gabi eingeweiht, dass Dr. Wichtigs Kaffee Knopf 1 ist. Sie macht seit Jahren dasselbe mit seinem Tee. Ab morgen übernimmt sie, und wir haben beide sehr ernst genickt."]
        }
    ]
},
{
    id: "cof_ceo_maschine_2b",
    title: "Vierzehn Knöpfe",
    reqStory: "path_ueblich_frage",
    text: "Vor der Küche steht eine Palette. Dr. Wichtig hat 'zur Behebung des Kompetenzgefälles' die Vorstandsmaschine bestellen lassen: vierzehn Knöpfe, sieben Sprachen, ein Touchdisplay. Frau Elster steht daneben und hält eine Rechnung wie eine Kriegserklärung.",
    opts: [
        {
            t: "Die Maschine heimlich 'vereinfachen'",
            m: 10, l: 10, a: 0, b: 5,
            r: "Du konfigurierst alle vierzehn Knöpfe auf dasselbe Getränk: Knopf 1 der alten Maschine. Die Kollegen schwärmen von der 'Konsistenz auf Vorstandsniveau'. Sollte je ein Techniker die Konfiguration auslesen, wirst du Erklärungsbedarf haben.",
            d: ["Vierzehnmal dasselbe", "Die neue Maschine hat vierzehn Knöpfe, weil ich {since} gefragt habe, was Dr. Wichtig trinkt. Alle vierzehn machen jetzt dasselbe. Chantal schwört auf den neunten."]
        },
        {
            t: "Frau Elster die Rechnung erklären müssen",
            rep: { "Frau Elster": -3 },
            m: 10, l: 0, a: 10, b: 0,
            r: "'VIERTAUSEND Euro, Herr Müller. Für KAFFEE.' Du erklärst, dass du nur eine Frage gestellt hast. Frau Elster notiert etwas in ihrem kleinen Buch. Verursachungsprinzip: Die Rechnung mag der Chef bestellt haben, aber die Frage kam von dir.",
            d: ["Viertausend Euro", "Frau Elster hielt mir die Rechnung für die neue Kaffeemaschine hin. Viertausend. Ich habe doch nur eine Frage gestellt, habe ich gesagt. Das hat sie in ihr kleines Buch geschrieben."]
        },
        {
            t: "Alle Kollegen einweisen",
            m: 20, l: 0, a: 10, b: -5,
            r: "Zwanzig Minuten Schulung, vierzehn Knöpfe, null Verständnis. Am Ende trinken trotzdem alle 'Café Crème', weil das der erste Knopf ist. Aber die Einweisung ist dokumentiert, und dokumentiert schlägt sinnvoll. Immer.",
            d: ["Café Crème", "Zwanzig Minuten Schulung an der Maschine mit den vierzehn Knöpfen. Alle haben unterschrieben. Danach haben alle den ersten Knopf gedrückt, einer nach dem anderen."]
        }
    ]
},
{
    id: "cof_ceo_maschine_2c",
    title: "Der Vorstands-Barista",
    reqStory: "path_ueblich_show",
    text: "Eine Mail vom Vorstandssekretariat: 'Dr. Wichtig wünscht für das Board-Meeting am Nachmittag Ihre Kaffee-Spezialitäten (Melbourne-Art) für acht Personen.' Es gibt keine Melbourne-Art. Es gibt Knopf 1 und einen Wasserkocher.",
    opts: [
        {
            t: "Chantal ein 'Event' daraus machen lassen",
            rep: { "Chantal": 5 },
            m: 10, l: 5, a: 0, b: 5,
            r: "Chantal übernimmt mit Feuereifer: Sie nennt es 'Coffee Experience', druckt Menükarten und stellt eine Duftkerze auf. Der Kaffee ist immer noch Knopf 1. Die Bewertung des Meetings: 'bestes Catering seit Jahren'. Marketing funktioniert.",
            d: ["Coffee Experience", "Der Vorstand wollte Kaffee nach Melbourne-Art, für acht Personen. Chantal hat Menükarten gedruckt und eine Kerze angezündet. Ich stand hinter der Tür und habe achtmal Knopf 1 gedrückt."]
        },
        {
            t: "'Ich bin Admin, kein Barista.'",
            rep: { "Dr. Wichtig": -5 },
            m: 5, l: 0, a: 5, b: 5,
            r: "Deine höfliche Absage wird im Sekretariat 'zur Kenntnis genommen'. Dr. Wichtig erwähnt beim nächsten Vorbeigehen beiläufig, dass 'Servicebereitschaft ein Führungskriterium' sei. Du bist keine Führungskraft. Eben, sagt sein Blick.",
            d: ["Kein Barista", "Dem Sekretariat des Vorstands geschrieben, dass ich Admin bin. Es wurde 'zur Kenntnis genommen'. Dr. Wichtig ging später an mir vorbei und sagte ein Wort, 'Servicebereitschaft'."]
        },
        {
            t: "Das Catering durchziehen",
            rep: { "Dr. Wichtig": 5 },
            m: 25, l: 10, a: 10, b: 0,
            r: "Acht Tassen Knopf 1, acht Hauben Wasserkocher-Schaum, ein improvisiertes Tablett. Der Vorstand ist entzückt, einer fragt nach der 'Bohnen-Provenienz'. Du sagst 'Single Origin, Automat drei'. Niemand lacht. Alle nicken.",
            d: ["Single Origin, Automat drei", "Acht Kaffee mit Schaum aus dem Wasserkocher in den Vorstand getragen, auf dem Deckel einer Druckerkiste. Einer fragte nach der Herkunft der Bohnen. 'Automat drei', habe ich gesagt, und alle nickten."]
        }
    ]
},

{
    id: "cof_entkalken",
    title: "ENTKALKEN",
    text: "Die Kaffeemaschine zeigt in roten Großbuchstaben: 'ENTKALKEN'. Sie verweigert jede weitere Ausgabe. In zwanzig Minuten beginnt die nächste Pause, und dann steht hier eine Menschenmenge mit leeren Tassen und schwindender Geduld. Du kennst diese Menge. Du fürchtest diese Menge.",
    opts: [
        {
            t: "Ordnungsgemäß entkalken",
            next: "path_kalk_pflege",
            m: 20, l: -5, a: 10, b: -5,
            r: "Entkalker ansetzen, Programm starten, drei Spülgänge abwarten - während draußen die ersten Tassen klirren. Aber die Maschine läuft danach wie am ersten Tag. Vielleicht sogar etwas zu gut.",
            d: ["Drei Spülgänge", "Die Maschine wollte entkalkt werden, zwanzig Minuten vor der Pause. Ich habe es ordentlich gemacht. Vor der Tür klapperten sie schon mit den Tassen, im Takt."]
        },
        {
            t: "Den Knopf halten, bis die Meldung verschwindet",
            next: "path_kalk_ignor",
            m: 2, l: 10, a: 0, b: 5,
            r: "Acht Sekunden Knopf halten, Meldung weg, Maschine läuft. Ein Trick, den dir mal ein Servicetechniker gezeigt hat - mit den Worten 'aber nur im Notfall'. Es ist jetzt jedes Mal ein Notfall. Der Kalk sammelt Zinsen.",
            d: ["Acht Sekunden", "Wenn man den Knopf acht Sekunden hält, vergisst die Maschine, dass sie entkalkt werden will. Nur im Notfall, hat der Techniker damals gesagt. Ich habe mitgezählt."]
        },
        {
            t: "Mit Küchen-Essig improvisieren",
            next: "path_kalk_essig",
            m: 10, l: 5, a: 5, b: 0,
            r: "Kein Entkalker im Haus, aber Essig-Essenz aus dem Putzschrank. Die Maschine gurgelt beleidigt, läuft aber wieder. Der erste Kaffee danach hat eine Kopfnote, die man höflich als 'Vinaigrette' beschreiben könnte.",
            d: ["Kopfnote Vinaigrette", "Entkalker war aus, Essig war da. Die Maschine hat gegurgelt. Den ersten Kaffee danach habe ich stehen lassen, und jemand hat ihn sich genommen."]
        }
    ]
},
{
    id: "cof_entkalken_2a",
    title: "Zu gut gewartet",
    reqStory: "path_kalk_pflege",
    text: "Die entkalkte Maschine läuft mit dem Druck ihrer Jugend - und dosiert deutlich stärker als in den letzten drei Jahren. Die halbe Firma ist überkoffeiniert. Chantal hat seit der letzten Tasse vier Meetings angesetzt, Kevin spricht ausschließlich in Ausrufezeichen.",
    opts: [
        {
            t: "Laufen lassen - Produktivität!",
            m: 2, l: 10, a: 0, b: 5,
            r: "Die Firma vibriert. Die Ticketzahlen sinken, die Lautstärke steigt, jemand hat gerade das Treppenhaus gebohnert, freiwillig. Das kann unmöglich gesund enden, aber bis dahin ist es beeindruckend anzusehen.",
            d: ["Alle auf Koffein", "Die frisch entkalkte Maschine macht den Kaffee dreimal so stark. Ich habe nichts gesagt. Kevin spricht in Großbuchstaben, und das Treppenhaus ist gebohnert, von wem auch immer."]
        },
        {
            t: "Ein Warnschild aufstellen",
            m: 5, l: 5, a: 5, b: 0,
            r: "'ACHTUNG: STARK. Dosierung beachten.' Das Schild wird fotografiert, in drei Chatgruppen geteilt und komplett ignoriert. Aber es hängt da. Im Zweifel hast du gewarnt, und 'im Zweifel gewarnt' ist die halbe Miete in dieser Firma.",
            d: ["Achtung: stark", "Ich habe ein Warnschild an die Kaffeemaschine gehängt, 'Achtung: stark'. Seitdem trinken sie mehr. Einer hat sich davor fotografiert, mit Zittern."]
        },
        {
            t: "Die Dosierung sanft runterregeln",
            m: 10, l: -5, a: -5, b: 0,
            r: "Du stellst die Maschine schrittweise zurück auf das gewohnte Niveau von 'braunem Wasser mit Absichten'. Die Firma beruhigt sich im Lauf des Nachmittags. Niemand dankt dir. Niemand weiß überhaupt, was du verhindert hast.",
            d: ["Braunes Wasser mit Absichten", "Seit dem Entkalken {since} war der Kaffee zu stark und das Haus zu schnell. Ich habe die Dosierung heruntergedreht, jede halbe Stunde ein wenig. Um vier hat zum ersten Mal wieder jemand gegähnt."]
        }
    ]
},
{
    id: "cof_entkalken_2b",
    title: "Der Maschinensturz",
    reqStory: "path_kalk_ignor",
    text: "Es ist passiert: Die Maschine ist mitten im Bezug verstummt. Endgültig, mit einem letzten Rasseln, das nach Kalk und Vorwurf klang. Vor ihr bildet sich eine Schlange. Kevin hat seinen Rucksack geöffnet und flüstert: 'Ich hätte da Instant. Fünfzig Cent der Becher.'",
    opts: [
        {
            t: "Einen Zettel hinhängen: 'DEFEKT - Techniker informiert'",
            m: 2, l: 10, a: 5, b: 5,
            r: "Der Zettel ist geduldig, die Schlange nicht. Es ist kein Techniker informiert - der Zettel IST die Maßnahme. Die Kollegen pilgern murrend zur Tankstelle gegenüber. Irgendwer wird fragen, wann der Techniker denn kommt. Täglich.",
            d: ["Der Techniker ist informiert", "Die Kaffeemaschine ist am Kalk gestorben. Ich habe einen Zettel hingehängt, der Techniker sei informiert. Drei Leute haben gefragt, wann er kommt. Ich habe auf die Uhr gesehen und die Luft eingezogen."]
        },
        {
            t: "Notoperation an der Maschine",
            m: 20, l: -5, a: 15, b: -5,
            r: "Du zerlegst den Brühkopf vor Publikum. Der Kalkbrocken, den du herausoperierst, hat die Größe einer Walnuss und wird von der Schlange mit ehrfürchtigem Raunen quittiert. Die Maschine lebt wieder. Du bist für heute ein Held. Für heute.",
            d: ["So groß wie eine Walnuss", "Den Brühkopf der Maschine zerlegt, vor Publikum. Der Kalkbrocken ging danach von Hand zu Hand. Kevin wollte ihn behalten."]
        },
        {
            t: "Kevins Instant-Imperium dulden",
            rep: { "Kevin": 3 },
            m: 5, l: 10, a: 0, b: 5,
            r: "Kevin macht das Geschäft seines Lebens. Er hat Wechselgeld, einen Wasserkocher und ab der zweiten Stunde ein Treueprogramm ('Der zehnte Becher gratis'). Der Kaffee ist furchtbar. Der Unternehmergeist ist es nicht.",
            d: ["Der zehnte Becher gratis", "Weil die Kaffeemaschine tot ist, verkauft Kevin Instantkaffee aus dem Rucksack. Fünfzig Cent. Er hat Stempelkarten. Ich habe vier Stempel."]
        }
    ]
},
{
    id: "cof_entkalken_2c",
    title: "Vinaigrette",
    reqStory: "path_kalk_essig",
    text: "Der Essig hält sich hartnäckiger als geplant. Auch der fünfte Kaffee des Tages schmeckt nach Salatdressing, und die Beschwerden werden kreativer. Chantal hingegen hat eine Story gepostet: 'Unser Office macht jetzt DETOX-Kaffee! So clean!' Vierzig Likes.",
    opts: [
        {
            t: "Gründlich nachspülen, bis es vorbei ist",
            m: 15, l: -5, a: -10, b: 0,
            r: "Sechs Spülgänge, zwei Kannen Frischwasser, ein Opfer-Espresso zur Probe. Der Essig kapituliert. Der Kaffee schmeckt wieder nach Kaffee, also nach fast nichts, und alle sind zufrieden. Normalität ist unterschätzt.",
            d: ["Ein Opfer-Espresso", "Der Kaffee schmeckte immer noch nach dem Essig, den ich {since} hineingekippt hatte. Sechsmal gespült und zwischendurch probiert. Der sechste schmeckte nach fast nichts, so wie früher."]
        },
        {
            t: "Chantals Detox-Framing unterstützen",
            rep: { "Chantal": 5 },
            m: 5, l: 10, a: 0, b: 0,
            r: "Du bestätigst auf Nachfrage 'ja, Apfelessig-Infusion, sehr angesagt'. Chantal verlinkt dich als 'unseren Wellness-Admin'. Drei Kollegen trinken jetzt ÜBERZEUGT davon. Der Essig verfliegt von selbst, die Legende nicht.",
            d: ["Unser Wellness-Admin", "Chantal hat aus meinem Essig im Kaffee einen Detox-Trend gemacht. Apfelessig, habe ich bestätigt, sehr angesagt. Drei Leute trinken ihn jetzt mit geschlossenen Augen."]
        },
        {
            t: "Es zur Premium-Innovation erklären",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Cold-Brew-Cleansing-Zyklus, läuft noch bis Freitag.' Die Beschwerden verstummen - gegen Innovation kann man sich in dieser Firma nicht beschweren, das wäre ja rückständig. Sollte Dr. Wichtig davon Wind bekommen, will er es ins Portfolio aufnehmen.",
            d: ["Cold-Brew-Cleansing", "Auf die Beschwerden über den Essig im Kaffee habe ich 'Cold-Brew-Cleansing-Zyklus' geantwortet. Danach hat sich keiner mehr beschwert. Einer hat gefragt, ob man sich vormerken lassen kann."]
        }
    ]
},

{
    id: "cof_markus_termin",
    char: "Markus",
    title: "Vor dem Termin",
    text: "Markus steht untypisch still an der Kaffeemaschine und rührt seit Minuten in einer leeren Tasse. 'Müller. Gleich ist es so weit. TechniPlast, Vorstandspräsentation. Wenn das klappt, ist das Quartal gerettet.' Kein 'Zeit ist Geld', kein Alpha-Gehabe. Er sieht zum ersten Mal aus wie jemand, der nicht an sich glaubt.",
    opts: [
        {
            t: "Den Pitch anhören und mitschärfen",
            rep: { "Markus": 10 },
            next: "path_lampen_coach",
            m: 20, l: 10, a: 5, b: 0,
            r: "Er pitcht dir die Präsentation, du reparierst die Technik-Folien: aus 'unendlich skalierbar' wird 'skalierbar', aus 'militärische Verschlüsselung' wird 'Stand der Technik'. Markus hört zu. Wirklich zu. Zwanzig Minuten deiner Arbeitszeit, gut angelegt. Wahrscheinlich.",
            d: ["Stand der Technik", "Markus stand vor seiner großen Präsentation und rührte in einer leeren Tasse. Wir sind die Folien durchgegangen. Aus 'militärischer Verschlüsselung' wurde 'Stand der Technik'. Er hat mitgeschrieben, das kannte ich von ihm nicht."]
        },
        {
            t: "'Wird schon schiefgehen'",
            rep: { "Markus": -3 },
            next: "path_lampen_floskel",
            m: 2, l: 5, a: 0, b: 0,
            r: "Die Floskel fällt zu Boden wie ein nasser Lappen. Markus nickt mechanisch: 'Ja. Klar. Wird schon.' Er nimmt seinen Kaffee und geht. Du hättest zwei Minuten investieren können. Du hast zwei Wörter investiert.",
            d: ["Wird schon schiefgehen", "Markus hatte Angst vor seinem Termin bei TechniPlast. 'Wird schon schiefgehen', habe ich gesagt. Er sagte 'Ja. Klar', und nahm die Tasse mit, obwohl nichts darin war."]
        },
        {
            t: "Einen Glücks-Kaffee brühen: Knopf 2",
            rep: { "Markus": 5 },
            next: "path_lampen_kaffee",
            m: 5, l: 0, a: -5, b: 0,
            r: "'Knopf 2, doppelte Crema. Den trinken hier nur Leute, die gewinnen.' Kompletter Unsinn, aber Markus umklammert die Tasse wie einen Talisman. 'Knopf 2', wiederholt er ernst. Rituale schlagen Wahrheit, immer schon.",
            d: ["Knopf 2 für Gewinner", "Vor seinem Termin habe ich Markus einen Kaffee mit Knopf 2 gemacht und behauptet, den tränken nur Gewinner. Er hat die Tasse mit beiden Händen genommen. 'Knopf 2', sagte er leise."]
        }
    ]
},
{
    id: "cof_markus_termin_2a",
    title: "Der Technik-Mann",
    reqStory: "path_lampen_coach",
    text: "Gebrüll aus dem Flur, aber diesmal das gute: 'ABSCHLUSS! TechniPlast hat unterschrieben!' Markus fegt in die Küche, deutet auf dich und verkündet der versammelten Frühstücksrunde: 'MEIN Technik-Mann! Ohne den wär das nichts geworden!' Alle schauen dich an.",
    opts: [
        {
            t: "Frech eine Provision fordern",
            rep: { "Markus": 5 },
            m: 5, l: 5, a: -5, b: 0,
            r: "'Zwei Prozent, Markus.' Er starrt dich an - dann bricht er in dröhnendes Gelächter aus: 'VERHANDELN! Ich hab dich gut erzogen!' Es gibt keine zwei Prozent. Es gibt einen Kaffee aufs Haus und seinen Respekt. Letzterer ist seltener.",
            d: ["Zwei Prozent", "TechniPlast hat unterschrieben, und Markus rief durch die Küche, ich sei sein Technik-Mann. Ich habe zwei Prozent verlangt. Er hat so gelacht, dass er sich an der Spüle festhalten musste. Ich bekam einen Kaffee."]
        },
        {
            t: "Den Ruhm annehmen",
            rep: { "Markus": 5 },
            m: 5, l: 0, a: 5, b: -5,
            r: "Du nimmst den Applaus mit einem Nicken entgegen. 'Technik-Mann' ist ab jetzt dein Titel im Vertrieb - was bedeutet: Der Vertrieb hat ab jetzt deine Durchwahl. Ruhm ist in dieser Firma nur ein anderes Wort für Erreichbarkeit.",
            d: ["Mein Technik-Mann", "Markus hat den Auftrag, und die Frühstücksrunde hat geklatscht, für mich. Bis Mittag hatten fünf Leute aus dem Vertrieb meine Durchwahl."]
        },
        {
            t: "Klarstellen, dass das einmalig war",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Einmalig, Markus. Ich hab auch einen Job.' Er winkt großzügig ab: 'Klar, klar. Einmalig.' Ihr wisst beide, dass er in zwei Wochen wieder an der Maschine steht. Aber die Grenze ist gezogen, fürs Protokoll.",
            d: ["Einmalig", "Seit TechniPlast unterschrieben hat, bin ich Markus' Technik-Mann. Einmalig, habe ich gesagt. 'Klar, klar', sagte er, und hatte die nächsten Folien schon unter dem Arm."]
        }
    ]
},
{
    id: "cof_markus_termin_2b",
    title: "Nicht sein Tag",
    reqStory: "path_lampen_floskel",
    text: "Markus kommt am Nachmittag zurück, die Krawatte gelockert, die Schultern tief. 'Vertagt. Die wollen nochmal drüber schlafen.' Er setzt sich auf die Küchenzeile, was er sonst nie tut. 'Ich hab beim Technik-Teil geschwommen, Müller. Richtig geschwommen.'",
    opts: [
        {
            t: "Anbieten, das Feedback zu analysieren",
            rep: { "Markus": 5 },
            m: 15, l: -5, a: 5, b: 0,
            r: "Ihr geht das Kundenfeedback gemeinsam durch. Die Einwände sind fast alle technisch - und fast alle lösbar. Markus macht sich Notizen, echte, auf Papier. 'Vertagt heißt nicht verloren', sagt er beim Gehen. Es klingt schon wieder fast wie er.",
            d: ["Vertagt heißt nicht verloren", "Bei TechniPlast ist Markus am Technik-Teil hängen geblieben. Wir sind die Einwände durchgegangen, fast alle lösbar. Er hat sich Notizen gemacht, auf Papier, mit einem geliehenen Stift."]
        },
        {
            t: "Kaffee ausgeben und zuhören",
            rep: { "Markus": 10 },
            m: 15, l: 5, a: -5, b: 0,
            r: "Du drückst ihm einen Kaffee in die Hand und hörst zu. Eine Viertelstunde lang ist Markus kein Vertriebler, sondern ein Mensch mit Selbstzweifeln und einer Tochter, die BWL studiert. Am Ende steht er auf: 'Nächstes Mal machst du die Technik-Folien.' Es klingt nicht wie ein Befehl. Es klingt wie eine Bitte.",
            d: ["Eine Tochter, die BWL studiert", "Markus saß auf der Küchenzeile, der Termin war vertagt. Ich habe ihm einen Kaffee gegeben und zugehört. Er hat eine Tochter. Beim nächsten Mal solle ich die Technik-Folien machen, sagte er, und es klang fast wie eine Frage."]
        },
        {
            t: "'Beim nächsten Mal klappt's'",
            rep: { "Markus": -5 },
            m: 2, l: 5, a: 0, b: 0,
            r: "Die zweite Floskel des Tages. Markus schaut dich kurz an, und in diesem Blick liegt die exakte Buchführung darüber, wer da war, als es zählte, und wer Kalendersprüche verteilt hat. Er nickt und geht. Das Konto ist im Minus.",
            d: ["Beim nächsten Mal klappt's", "Der Termin von Markus wurde vertagt, und ich habe gesagt, beim nächsten Mal klappt's. Er hat mich kurz angesehen. Ich habe dann den Tassenschrank aufgeräumt, bis er weg war."]
        }
    ]
},
{
    id: "cof_markus_termin_2c",
    title: "Der Glücksknopf",
    reqStory: "path_lampen_kaffee",
    text: "Der Deal ist durch, und Markus hat die Geschichte vom Glücks-Kaffee im ganzen Vertrieb erzählt. Seitdem drückt die komplette Abteilung ausschließlich Knopf 2. Vor jedem Kundentermin bildet sich eine kleine Prozession. Knopf 2 beginnt bereits, müde zu klemmen.",
    opts: [
        {
            t: "Chantal von 'Knopf 2' erzählen",
            rep: { "Chantal": 3 },
            m: 5, l: 5, a: 0, b: 5,
            r: "Chantal wittert Content und produziert einen Insta-Post: 'Der Erfolgs-Espresso - nur bei uns.' Es folgen Sticker, ein Hashtag und die Idee, Knopf 2 auf Firmenevents 'erlebbar zu machen'. Du hast einen Bürowitz in eine Marke verwandelt. Möge sie dir nie gehören.",
            d: ["Der Erfolgs-Espresso", "Der ganze Vertrieb drückt nur noch Knopf 2, wegen meiner Geschichte. Chantal hat Sticker drucken lassen. Auf einem ist mein Zeigefinger."]
        },
        {
            t: "Den Mythos beenden: Es ist nur Kaffee",
            rep: { "Markus": -3 },
            m: 5, l: 0, a: 5, b: 0,
            r: "'Das war ein Witz, Leute. Knopf 2 ist Knopf 1 mit mehr Wasser.' Betretenes Schweigen im Vertrieb. Markus schüttelt enttäuscht den Kopf: 'Manche Dinge zerredet man nicht, Müller.' Die Prozession geht trotzdem weiter. Nur ohne dich.",
            d: ["Knopf 1 mit mehr Wasser", "Dem Vertrieb erklärt, dass Knopf 2 nur Knopf 1 mit mehr Wasser ist. Niemand sagte etwas. Dann haben sie sich wieder angestellt, vor Knopf 2."]
        },
        {
            t: "Den Mythos pflegen und den Knopf warten",
            m: 10, l: 5, a: -10, b: 0,
            r: "Du tauschst heimlich die Feder unter Knopf 2 und polierst ihn. Der Glaube braucht funktionierende Infrastruktur. Der Vertrieb hat dieses Quartal die besten Zahlen seit Jahren. Korrelation, Kausalität - wen interessiert das an Knopf 2.",
            d: ["Eine neue Feder", "Knopf 2 klemmte, weil der Vertrieb an ihn glaubt. Ich habe die Feder getauscht und ihn poliert. Es hat mich niemand gesehen, und so soll es bei solchen Dingen auch sein."]
        }
    ]
},

{
    id: "cof_kaffeekasse",
    title: "Die Vertrauenskasse",
    text: "Die Kaffeekasse ist leer. Die Strichliste daneben zählt 34 Kaffee seit Montag, das Sparschwein enthält: einen Knopf, eine Büroklammer und einen Kassenzettel von 2023. Gabi lehnt im Türrahmen: 'Ich weiß, wer es war. Aber ich sag nur so viel: Es ist komplizierter, als du denkst.'",
    opts: [
        {
            t: "Die Kasse mit der Schwarzen Amex 'sponsern'",
            req: "black_card",
            next: "path_kasse_amex",
            m: 5, l: 0, a: -10, b: 5,
            r: "Du hältst Prinz Abubakars Karte feierlich an das Sparschwein. Es gibt kein Terminal. Es wird nie ein Terminal geben. Du legst stattdessen Bargeld ein, aber mit der Geste eines Mannes, dessen Limit eine reine Illusion ist. Zwei Kollegen haben es gesehen. Das wird Gerüchte geben.",
            d: ["Karte ans Schwein", "Die Kaffeekasse war leer, und ich habe die schwarze Amex von Prinz Abubakar an das Sparschwein gehalten. Es hat nicht gepiept. Dann habe ich Münzen eingeworfen, sehr langsam, weil zwei Leute zusahen."]
        },
        {
            t: "Gabi ausfragen - sie weiß alles",
            rep: { "Gabi": 3 },
            next: "path_kasse_spur",
            m: 10, l: 5, a: -5, b: 0,
            r: "Gabi erzählt in konzentrischen Kreisen: erst über das Wetter, dann über die Kantine, dann über 'jemanden, der es immer zurücklegt. Meistens.' Am Ende weißt du: Es ist kein Diebstahl. Es ist etwas Traurigeres. Und du weißt noch nicht, wer.",
            d: ["Jemand, der es zurücklegt", "34 Striche, im Schwein ein Knopf und eine Büroklammer. Gabi weiß, wer es war. Sie hat mir vom Wetter erzählt und von der Kantine und am Ende gesagt, es sei kein Dieb."]
        },
        {
            t: "Eine Kamera-Attrappe installieren",
            next: "path_kasse_kamera",
            m: 10, l: 5, a: -10, b: 5,
            r: "Eine alte Webcam ohne Kabel, mit rotem LED-Sticker, direkt über der Kasse. Abschreckung durch Theater. Noch am selben Tag liegen wieder Münzen im Schwein. Und noch am selben Tag fragt jemand nach der Datenschutz-Folgenabschätzung.",
            d: ["Kamera ohne Kabel", "Über der leeren Kaffeekasse hängt jetzt eine alte Webcam, ohne Kabel, mit einem roten Punkt. Zwei Stunden später klimperte es. Dann fragte jemand nach dem Datenschutz."]
        },
        {
            t: "Wortlos selbst auffüllen",
            next: "path_kasse_engel",
            m: 5, l: 0, a: 5, b: 0,
            r: "Du wirfst eigenes Geld hinein. Frieden ist billiger als Wahrheit, und ehrlich gesagt willst du gar nicht wissen, welcher Kollege an der Kaffeekasse scheitert. Das Schwein klimpert wieder. Fürs Erste.",
            d: ["Das Schwein klimpert", "In der Kaffeekasse lagen ein Knopf und eine Büroklammer. Ich habe eigenes Geld hineingeworfen und niemanden gefragt. Den Knopf habe ich dringelassen."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2a",
    title: "Ende des Monats",
    reqStory: "path_kasse_spur",
    text: "Die Spur führt zu einer Erkenntnis, die du lieber nicht gehabt hättest: Es ist Kevin. Azubi-Gehalt, Ende des Monats, und die Kaffeekasse als stiller Überbrückungskredit. Er legt es am Ersten immer zurück. Meistens. Gabi wusste es die ganze Zeit und hat geschwiegen. Jetzt weißt du es auch.",
    opts: [
        {
            t: "Korrekt an Frau Elster melden",
            rep: { "Kevin": -10, "Frau Elster": 3 },
            m: 5, l: 0, a: 5, b: -5,
            r: "Frau Elster nimmt die Meldung entgegen und behandelt den Fall 'nach Vorschrift': Ermahnung, Aktenvermerk, Rückzahlungsplan über vier Wochen. Alles korrekt. Kevin grüßt dich auf dem Flur nicht mehr. Auch das ist korrekt.",
            d: ["Nach Vorschrift", "Es war Kevin, der die Kaffeekasse leert, immer am Monatsende. Ich habe es Frau Elster gemeldet. Er zahlt jetzt in vier Raten und sieht im Flur auf seine Schuhe."]
        },
        {
            t: "Diskret einen 'IT-Fonds' einrichten",
            rep: { "Kevin": 10 },
            m: 10, l: 0, a: -5, b: 0,
            r: "Du stellst eine zweite Dose auf: 'IT-Notfallkasse - bedient euch, zahlt zurück, keine Fragen.' Kevin versteht die Botschaft, ohne dass je ein Wort fällt. Ab dem nächsten Monat stimmt die Kaffeekasse wieder. Die Notfallkasse hat Schwankungen. Das ist okay. Dafür ist sie da.",
            d: ["Eine zweite Dose", "Kevin leiht sich am Monatsende Geld aus der Kaffeekasse, das wissen Gabi und ich. Neben dem Schwein steht jetzt eine Dose, 'IT-Notfallkasse, keine Fragen'. Heute fehlten drei Euro. Gut so."]
        },
        {
            t: "Kevin sanft darauf ansprechen",
            rep: { "Kevin": 5 },
            m: 10, l: 0, a: 5, b: 0,
            r: "Kevin wird rot bis unter die Kappe. 'Ich leg es IMMER zurück!' Stimmt fast. Ihr redet kurz über Azubi-Gehälter und die Preise in der Kantine. Am Ende leihst du ihm bis zum Ersten einen Zwanziger - offiziell, unter Männern. Er zahlt pünktlich zurück. Darauf ist er jetzt stolz.",
            d: ["Bis zum Ersten", "Kevin nach der Kaffeekasse gefragt. Er wurde rot bis unter die Kappe. Er lege es immer zurück. Ich habe ihm einen Zwanziger geliehen, und er hat mir einen Schuldschein geschrieben, mit Unterschrift und Datum."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2b",
    title: "Die Folgenabschätzung",
    reqStory: "path_kasse_kamera",
    text: "Chantal hat die Kamera-Attrappe entdeckt und einen Termin einberufen: 'Awareness-Runde: Überwachung am Arbeitsplatz'. Sie hat Folien. Sie hat den Betriebsrat in CC. Die Kamera hat kein Kabel, aber das weiß außer dir niemand.",
    opts: [
        {
            t: "Chantal zur 'Datenschutz-Botschafterin' machen",
            rep: { "Chantal": 5 },
            m: 5, l: 5, a: 0, b: -5,
            r: "'Chantal, das Thema braucht ein Gesicht. Deins.' Sie nimmt die Mission an, entwirft ein Badge und vergisst die Kamera darüber vollständig. Die Attrappe hängt weiter, jetzt quasi unter dem Schutz der Botschafterin selbst. Eleganter geht Ablenkung nicht.",
            d: ["Die Botschafterin", "Chantal hatte wegen meiner Kamera über der Kaffeekasse einen Termin einberufen. Das Thema brauche ein Gesicht, habe ich gesagt, ihres. Sie entwirft jetzt einen Anstecker. Die Kamera hängt noch."]
        },
        {
            t: "Die Kamera als Attrappe entlarven",
            m: 10, l: -10, a: 5, b: -5,
            r: "Du hältst die kabellose Kamera hoch wie ein Beweisstück. Erleichterung, Gelächter, ein einzelner Vorwurf ('Psychologische Überwachung ist AUCH Überwachung!'). Der Termin endet nach zehn Minuten. Die Kasse bleibt seither voll. Theater wirkt, auch enttarnt.",
            d: ["Ohne Kabel", "In der Runde über Überwachung habe ich die Kamera hochgehalten und das Ende gezeigt, an dem kein Kabel ist. Es wurde gelacht. Die Kaffeekasse stimmt trotzdem weiter, auf den Cent."]
        },
        {
            t: "Den Termin komplett aussitzen",
            m: 15, l: 10, a: -10, b: 0,
            r: "Fünfundvierzig Folien über Datenschutz-Grundverordnung, vorgetragen von jemandem, der PDFs nicht öffnen kann. Du sagst nichts. Die Attrappe bleibt hängen, ihr Geheimnis auch. Manchmal ist Schweigen die effizienteste Lüge.",
            d: ["45 Folien", "Chantal hat fünfundvierzig Folien über Überwachung gezeigt, wegen einer Kamera ohne Kabel. Ich habe zugehört und nichts gesagt. Bei Folie 30 hat der Betriebsrat mir zugenickt, ich weiß nicht, wozu."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2c",
    title: "Der Verdacht",
    reqStory: "path_kasse_engel",
    text: "Jemand hat dich beim Geldeinwerfen beobachtet - von hinten, halb, im Vorbeigehen. Das Ergebnis kursiert bereits als Flurfunk: 'Müller stopft die Kasse auf. Warum wohl? Weil ER sie leert und ein schlechtes Gewissen hat.' Du bist jetzt der Verdächtige deiner eigenen guten Tat.",
    opts: [
        {
            t: "Öffentlich richtigstellen",
            m: 10, l: 0, a: 10, b: 0,
            r: "Du erklärst in der Frühstücksrunde den tatsächlichen Hergang. Die Hälfte glaubt dir. Die andere Hälfte findet, genau DAS würde der Kassendieb sagen. Wahrheit skaliert schlecht gegen eine gute Geschichte. Aber die Hälfte ist immerhin die Hälfte.",
            d: ["Die Hälfte glaubt mir", "Es heißt, ich hätte die Kaffeekasse geleert und stopfe sie heimlich auf. Ich habe es in der Frühstücksrunde richtiggestellt. Die linke Seite des Tisches hat genickt."]
        },
        {
            t: "Den Ruf einfach tragen",
            m: 2, l: 10, a: 5, b: 5,
            r: "Sollen sie reden. Du weißt, was stimmt, und Erklärungen adeln nur das Gerücht. Der Flurfunk verliert nach zwei Tagen das Interesse - es bleibt aber ein Rest. Es bleibt immer ein Rest. Der Chef hört solche Reste gern.",
            d: ["Sollen sie reden", "Seit ich {since} Geld in die Kaffeekasse geworfen habe, bin ich der Dieb. Ich habe nichts dazu gesagt. In der Küche ist es jetzt immer kurz still, wenn ich hereinkomme, das hat auch Vorteile."]
        },
        {
            t: "Gabi um ein Gegen-Gerücht bitten",
            rep: { "Gabi": 3 },
            m: 5, l: 5, a: 0, b: 0,
            r: "Gabi hört sich das Problem an und nickt fachfraulich: 'Bis Donnerstag redet keiner mehr davon.' Am Mittwoch spricht die ganze Firma über die angebliche Verlobung in der Buchhaltung. Deine Geschichte ist tot. Frag nie, was sie dafür in Umlauf gebracht hat.",
            d: ["Die Verlobung in der Buchhaltung", "Gabi gebeten, das Gerücht über mich und die Kaffeekasse abzulösen. Sie hat genickt wie eine Handwerkerin. Kurz darauf sprach alles von einer Verlobung in der Buchhaltung. Holger wird gratuliert, er versteht es nicht."]
        }
    ]
},
{
    id: "cof_kaffeekasse_2d",
    title: "Der Prinz von der IT",
    reqStory: "path_kasse_amex",
    text: "Das Gerücht hat Fahrt aufgenommen: Müller besitzt eine Schwarze Amex. Müller ist heimlich vermögend. Müller macht den Admin-Job 'nur aus Leidenschaft'. Markus fängt dich an der Maschine ab, die Augen glänzend: 'Wir müssen über dein Portfolio reden.'",
    opts: [
        {
            t: "Nüchtern dementieren",
            m: 5, l: 0, a: 5, b: 0,
            r: "'Die Karte gehört einem nigerianischen Prinzen, Markus.' Er lacht dröhnend und boxt dir kumpelhaft gegen den Arm: 'DISKRETION! Verstehe. Old Money redet nicht.' Das Dementi hat das Gerücht soeben bestätigt. So funktionieren Gerüchte.",
            d: ["Old Money redet nicht", "Es heißt, ich sei reich, wegen der schwarzen Karte. Sie gehört einem nigerianischen Prinzen, habe ich Markus gesagt. Er hat mir gegen den Arm geboxt. 'Diskretion! Verstehe.'"]
        },
        {
            t: "Markus auflaufen lassen",
            rep: { "Markus": -5 },
            m: 10, l: 5, a: -10, b: 0,
            r: "Du lässt dir eine Viertelstunde lang 'exklusive Anlagechancen' präsentieren, nickst wissend und sagst am Ende: 'Mein Family Office regelt das.' Markus zieht ehrfürchtig ab, um zu googeln, was ein Family Office ist. Es war herrlich.",
            d: ["Mein Family Office", "Markus hält mich für vermögend und wollte über mein Portfolio reden. 'Das regelt mein Family Office', habe ich gesagt. Er ging rückwärts hinaus. Ich habe das Wort später selbst nachgeschlagen."]
        },
        {
            t: "Die Legende aktiv pflegen",
            m: 5, l: 10, a: -5, b: 10,
            r: "Du dementierst nichts, lächelst rätselhaft und zahlst dein Kantinenessen betont beiläufig in Münzen. Die Legende wächst. Leute halten dir Türen auf. Irgendwann wird Dr. Wichtig fragen, warum ein vermögender Mann seine Gehaltsstufe nicht neu verhandelt - oder Frau Elster, woher das Vermögen stammt.",
            d: ["In Münzen bezahlt", "Das Gerücht mit meinem Vermögen läuft. Ich habe das Mittagessen in Münzen bezahlt und dabei aus dem Fenster gesehen. Auf dem Rückweg wurden mir drei Türen aufgehalten."]
        }
    ]
},


/* ============================================================
   TRAPS (v4.0.0): events where the answer that SOUNDS sensible
   is not the one that IS sensible. No free way out - dilemmas
   with bait.
   ============================================================ */

{
    id: "cof_falle_bio",
    char: "Chantal",
    title: "Die Bio-Bohnen",
    text: "Chantal stellt feierlich eine Tüte auf die Maschine: 'Bio! Fairtrade! Single Origin! Die füllen wir jetzt ein, ja? Für die Werte.' Die Tüte glänzt ölig. Die Maschine ist Baujahr 2014 und hat schon normale Bohnen nur widerwillig akzeptiert.",
    opts: [
        {
            t: "'Die Maschine verträgt das nicht.'",
            rep: { "Chantal": -5 },
            m: 5, l: 5, a: 10, b: 0,
            r: "Fachlich korrekt, sozial ein Minenfeld. Chantal notiert dich innerlich als 'Fortschrittsverweigerer', und die Diskussion über Maschinenverträglichkeit von Idealen kostet dich eine Viertelstunde Lebensfreude in fünf Minuten.",
            d: ["Fortschrittsverweigerer", "Chantals Bio-Bohnen glänzten vor Öl, und ich habe gesagt, das verträgt die Maschine nicht. Wir haben dann über Werte gesprochen. Die Tüte steht jetzt vorwurfsvoll auf dem Regal."]
        },
        {
            t: "Heimlich alte Bohnen in die Bio-Tüte füllen",
            m: 5, l: 10, a: 0, b: 5,
            r: "Der Discounter-Kaffee schmeckt im Bio-Gewand 'sooo viel runder' (Chantal). Der Betrug funktioniert perfekt - und genau das ist das Problem: Du musst ihn jetzt jede Woche wiederholen, für immer, und irgendwann steht jemand daneben, wenn du umfüllst.",
            d: ["Viel runder", "Alte Bohnen in Chantals Bio-Tüte gefüllt. Sie findet, man schmeckt den Unterschied. Nächste Woche ist die Tüte leer, und dann stehe ich wieder da, mit dem Trichter."]
        },
        {
            t: "Gern - Werte muss man leben",
            rep: { "Chantal": 5 },
            m: 10, l: 0, a: 30, b: 10,
            r: "Die öligen Bohnen verkleben das Mahlwerk nach vier Bezügen vollständig. Die Maschine steht, die Schlange wächst, und Chantal erzählt jedem, DU hättest 'die Umstellung gemacht'. Werte muss man leben. Reparieren auch.",
            d: ["Vier Tassen Fairtrade", "Wir haben die Bio-Bohnen eingefüllt, wegen der Werte. Vier Tassen lang ging es. Jetzt klebt das Mahlwerk, und Chantal sagt allen, ich hätte umgestellt."]
        }
    ]
},
{
    id: "cof_falle_letzte_tasse",
    title: "Die letzte Tasse",
    text: "Die Kanne ist fast leer - ein Rest für ungefähr eine dreiviertel Tasse. Das Hausgesetz ist eindeutig: Wer die letzte nimmt, kocht neu. Auf dem Flur nähern sich Schritte. Du hast etwa vier Sekunden für eine Entscheidung.",
    opts: [
        {
            t: "Verzichten und ohne Kaffee zurückgehen",
            m: 2, l: 5, a: 15, b: 0,
            r: "Du gehst mit leerer Tasse und vollem Prinzip. Der Nachmittag ohne Koffein zieht sich wie ein Alignment-Termin, und hinter dir hörst du, wie jemand anders seelenruhig die letzte Tasse nimmt und NICHT neu kocht. Es gibt keine Gerechtigkeit. Nur Kaffee, und den hast du nicht.",
            d: ["Leere Tasse", "In der Kanne war noch ein Rest, und wer den nimmt, kocht neu. Ich habe verzichtet. Hinter mir hat ihn jemand genommen, und danach habe ich lange gehorcht. Es hat niemand gekocht."]
        },
        {
            t: "Vorsichtshalber nur einen halben Schluck nehmen",
            m: 2, l: 5, a: 10, b: 25,
            r: "Der älteste Trick der Bürowelt - und exakt in diesem Moment betritt Frau Elster die Küche und sieht dich mit der Kanne in der Hand einen strategischen Restschluck lassen. Ihr Blick katalogisiert dich neu. Der Rest-Zentimeter Kaffee steht dort noch drei Tage als Mahnmal.",
            d: ["Ein halber Schluck", "Ich habe in der Kanne einen Zentimeter gelassen, damit ich nicht neu kochen muss. Als ich aufsah, stand Frau Elster in der Tür. Sie hat den Zentimeter angesehen und dann mich."]
        },
        {
            t: "Die letzte nehmen und neu aufsetzen",
            m: 15, l: 0, a: 10, b: 0,
            r: "Regelkonform und ehrenhaft: Du nimmst die letzte und kochst neu. Es dauert, die Maschine gluckert, drei Wartende schauen dir dabei zu wie einem Baustellenkran, und einer fragt, ob das 'noch lange' dauert. Ehre ist ein Zeitfresser.",
            d: ["Nach Hausgesetz", "Die letzte Tasse genommen und neu gekocht, wie es sich gehört. Drei Leute haben zugesehen. Einer fragte, ob das noch lange dauert, und hielt mir seine Tasse schon hin."]
        }
    ]
},
{
    id: "cof_falle_spende",
    blockStory: "path_bernd_snitch",
    title: "Der Spendenlauf",
    text: "Bernd aus dem Vertrieb steht mit einer Liste an der Maschine: 'Ich lauf beim Firmenlauf mit! Für den guten Zweck! Trägst du dich ein? Zwei Euro pro Kilometer, sind ja nur zehn Kilometer.' Zwanzig Euro. Die Liste ist gut gefüllt. Alle schauen.",
    opts: [
        {
            t: "Großzügig eintragen - für den guten Zweck",
            m: 5, l: 0, a: 10, b: 20,
            r: "Zwanzig Euro, ein gutes Gefühl - und ein Eintrag in ein unsichtbares Register: Du giltst jetzt als 'spendet immer'. In den nächsten Wochen finden dich der Kuchenbasar, die Tombola, das Trikot-Sponsoring und Bernds zweiter Lauf. Großzügigkeit ist in diesem Haus ein Abo.",
            d: ["Zwanzig Euro für Bernd", "Bernd läuft für den guten Zweck, zwei Euro pro Kilometer. Ich habe mich eingetragen. Eine Stunde später stand jemand mit Losen für die Tombola bei mir."]
        },
        {
            t: "Symbolisch fünf Euro geben",
            m: 2, l: 0, a: 5, b: 5,
            r: "Der Kompromiss-Klassiker. Bernd sagt 'auch fünf Euro helfen!' in einem Ton, der das Gegenteil bedeutet, und neben deinem Namen steht jetzt für alle sichtbar die kleinste Zahl der Liste. Du hast bezahlt UND giltst als knauserig. Das Schlechteste aus beiden Welten, zum Sonderpreis.",
            d: ["Auch fünf Euro helfen", "Auf Bernds Spendenliste steht jetzt mein Name und dahinter die kleinste Zahl des Hauses. 'Auch fünf Euro helfen', hat er gesagt und den Stift schnell weitergereicht."]
        },
        {
            t: "Höflich ablehnen",
            m: 2, l: 5, a: 10, b: 0,
            r: "'Diesen Monat schlecht, sorry.' Bernd nickt verständnisvoll und erzählt es verständnisvoll weiter. Beim Firmenlauf werden Fotos gemacht, es gibt eine Dankes-Rundmail mit allen Spendernamen, und deiner fehlt. Niemand sagt etwas. Alle wissen es.",
            d: ["Diesen Monat schlecht", "Bernds Spendenlauf nicht unterstützt. Er hatte Verständnis und hat davon auch allen erzählt. In der Kantine hat mich eine Frau gefragt, ob es denn gehe, finanziell."]
        }
    ]
},

/* ============================================================
   SCHACHT 7 (v4.0.0)
   One chain across three areas of the building. Whoever starts
   it only works out on the third stop that they are the
   problem.
   ============================================================ */

{
    id: "cof_schacht_1",
    char: "Frau Elster",
    title: "Position sieben",
    text: "Frau Elster fängt dich an der Kaffeemaschine ab, Ordner im Arm, und geht ihre Liste durch. 'Herr Müller, die Buchungen sind fast alle zugeordnet. Nur Position sieben ist noch offen. Position sieben. Immer diese sieben.'",
    opts: [
        {
            t: "Ihr beim Zuordnen helfen",
            rep: { "Frau Elster": 3 },
            next: "path_schacht_1",
            m: 15, l: -5, a: 5, b: -5,
            r: "Ihr geht die Liste gemeinsam durch, Position sieben ist ein falsch kontierter Druckertoner. Als sie sich verabschiedet, sagt sie noch etwas - und du bist für den Bruchteil einer Sekunde sicher, sie habe 'Der Schacht vergisst nicht' gesagt. Du hast gestern zu lange ferngesehen. Vier Folgen. Das rächt sich.",
            d: ["Druckertoner", "Mit Frau Elster Position sieben gesucht, es war ein falsch gebuchter Toner. Beim Gehen sagte sie etwas, das wie 'Der Schacht vergisst nicht' klang. Ich habe gestern vier Folgen gesehen. Heute lieber keine."]
        },
        {
            t: "Auf die Buchhaltung verweisen",
            next: "path_schacht_1",
            m: 5, l: 10, a: 0, b: 5,
            r: "'Das ist eher was für die Buchhaltung, Frau Elster.' Sie IST die Buchhaltung. Beim Weggehen murmelt sie etwas, das nach 'Was unten liegt, bleibt nicht unten' klingt. Muss an dir liegen. Vier Folgen SCHACHT 7 an einem Abend waren vielleicht zu viel.",
            d: ["Was unten liegt", "Ich habe Frau Elster an die Buchhaltung verwiesen, und sie ist die Buchhaltung. Sie murmelte, was unten liegt, bleibt nicht unten. Vier Folgen SCHACHT 7 an einem Abend, das macht etwas mit einem."]
        },
        {
            t: "Freundlich vertrösten",
            m: 5, l: 5, a: 0, b: 0,
            r: "Du versprichst, dich später zu kümmern, und meinst es sogar so. Frau Elster nickt und zieht weiter, den Ordner wie ein Schutzschild vor der Brust. Ein völlig normaler Vorgang an einem völlig normalen Vormittag.",
            d: ["Position sieben", "Frau Elster fehlt noch Position sieben auf ihrer Liste. Ich habe versprochen, mich später zu kümmern. Sie hat den Ordner an die Brust gedrückt und ist gegangen."]
        }
    ]
},


    {
        id: "cof_kaffeetrick_schlange",
        reqStory: "path_chef_kaffeetrick",
        title: "Schlange am Automaten",
        text: "Vor der Maschine stehen sieben Leute. Jeder drückt Espresso, hält den Becher-Sensor zu und wartet auf die Premium-Röstung. Die Maschine gibt sie heraus, jedes Mal, mit einem Geräusch, das sie vorher nicht gemacht hat.\n\nDu wolltest eigentlich nur einen Kaffee.",
        opts: [
            {
                t: "Den Sensor mit Panzertape abkleben",
                rem: "tape",
                m: 10, l: 0, a: -5, b: 5,
                r: "Du klebst den Becher-Sensor ab. Der Trick funktioniert nicht mehr, die Maschine überlebt, und niemand weiß, warum es plötzlich vorbei ist. Dein Panzertape ist weg, aber es starb für etwas.",
                d: ["Sensor zugeklebt", "Alle kennen den Trick mit der Premium-Röstung, sieben Leute standen an. Ich habe den Sensor mit Panzertape überklebt. Jetzt stehen sie da, halten die Hand davor und warten."]
            },
            {
                t: "Anstellen und mitmachen",
                m: 20, l: 10, a: -10, b: 10,
                r: "Zwanzig Minuten in der Schlange, dafür der beste Kaffee, den dieses Haus zu bieten hat. Als du dran bist, hältst du den Sensor zu wie alle anderen, und die Maschine macht ihr Geräusch auch für dich. Der Zeitverlust ist der Preis, und heute zahlst du ihn gern.",
                d: ["Zwanzig Minuten für die Röstung", "Angestellt, als Achter, für den Vorstandskaffee. Den Sensor zugehalten wie alle anderen. Die Maschine macht dabei neuerdings ein Geräusch, so ein Seufzen."]
            },
            {
                t: "Warten, bis die Schlange weg ist",
                m: 25, l: 15, a: -5, b: 0,
                r: "Du wartest im Flur, bis die Teeküche leer ist, und ziehst dir dann in Ruhe einen normalen Kaffee. Er schmeckt wie immer. Dafür hat dich niemand angesprochen, und das war heute mehr wert.",
                d: ["Nach der Schlange", "Sieben Leute vor der Maschine, wegen des Kaffeetricks. Ich habe im Flur gewartet, bis alle fort waren, und einen gewöhnlichen getrunken. Die Küche war noch warm von ihnen."]
            },
            {
                t: "Die Maschine sperren, bevor sie kaputtgeht",
                m: 15, l: -10, a: 15, b: -10,
                rep: { "Chantal": -5, "Markus": -5 },
                r: "Du schaltest die Maschine in den Servicemodus und hängst einen Zettel dran. Sieben Leute sehen dir dabei zu. Vier davon werden heute noch erzählen, dass die IT ihnen den Kaffee weggenommen hat.",
                d: ["Im Servicemodus", "Die Kaffeemaschine gesperrt, bevor sie an dem Trick kaputtgeht. Sieben Leute haben zugesehen, wie ich den Zettel aufhängte. Einer hat ihn laut vorgelesen, bis zum Ende."]
            }
        ]
    },
    {
        id: "cof_gabi_vorrat",
        reqStory: "path_gabi_kollaps",
        char: "Gabi",
        title: "Die Schublade",
        text: "Gabi steht an der Spüle und räumt eine Tüte in den Unterschrank. Traubenzucker, zwei Riegel, eine Packung Kekse.\n\n'Der Sanitäter hat gesagt, ich soll immer was dahaben. Sie wissen ja, wo es steht.'",
        opts: [
            {
                t: "Ihr etwas dazustellen",
                rem: "sandwich",
                m: 5, l: 5, a: -15, b: 0,
                rep: { "Gabi": 10 },
                r: "Du legst dein Brötchen dazu, ohne etwas zu sagen. Sie sagt auch nichts. Der Unterschrank in der Teeküche ist ab heute eine gemeinsame Angelegenheit, und das ist mehr wert als das Brötchen.",
                d: ["Mein Brötchen im Unterschrank", "Gabi hat jetzt einen Vorrat unter der Spüle, das hat der Sanitäter gesagt. Traubenzucker, Riegel, Kekse. Ich habe mein Brötchen dazugelegt. Geredet haben wir nicht."]
            },
            {
                t: "Sich bedienen, sie hat es angeboten",
                m: 5, l: 0, a: -10, b: 0,
                loot: "chocolate",
                rep: { "Gabi": 5 },
                r: "Du nimmst einen Riegel. Sie nickt zufrieden, als hätte sie darauf gewartet, dass das Angebot angenommen wird. Ein Vorrat, den niemand anrührt, ist kein Vorrat, sondern ein Vorwurf.",
                d: ["Ein Riegel aus Gabis Vorrat", "Seit Gabi {since} umgekippt ist, hat sie Traubenzucker und Riegel im Unterschrank. Sie bot mir einen an, ich habe ihn genommen. Sie hat zugesehen, bis das Papier leer war."]
            },
            {
                t: "Ablehnen und stattdessen Kaffee holen",
                m: 10, l: 5, a: -15, b: 0,
                r: "Du bleibst beim Kaffee und lehnst freundlich ab. Ihr steht zehn Minuten in der Teeküche und redet über nichts Besonderes. Es sind die entspanntesten zehn Minuten des Tages.",
                d: ["Zehn Minuten über nichts", "Mit Gabi in der Teeküche gestanden, neben ihrem neuen Notvorrat. Wir haben über Vorhänge gesprochen. Sie hat welche mit Zitronen im Auge."]
            }
        ]
    },
    {
        id: "cof_freischalt_schlange",
        reqStory: "path_chantal_offen",
        title: "Kein ruhiger Kaffee",
        text: "Du bist noch nicht an der Maschine, da steht schon jemand neben dir. 'Ach, gut dass ich Sie treffe — wegen der gesperrten Seiten.'\n\nHinter ihm wartet noch jemand. Der wartet nicht auf die Maschine.",
        opts: [
            {
                t: "Vorschlagen, dass Chantal die Anfragen sammelt",
                m: 15, l: 0, a: -5, b: 0,
                rep: { "Chantal": -5 },
                r: "Du erklärst, alle Wünsche gingen ab sofort über Chantal, weil sie das Thema aufgebracht hat. Die Runde findet das einleuchtend. Chantal findet es weniger einleuchtend, sammelt aber tatsächlich.",
                d: ["Chantal sammelt", "An der Kaffeemaschine wollten mir zwei Leute von gesperrten Seiten erzählen. Das laufe jetzt über Chantal, habe ich gesagt. Sie hat eine Liste angefangen und mich dabei nicht angesehen."]
            },
            {
                t: "Freundlich vertrösten und Kaffee holen",
                m: 10, l: 5, a: -5, b: 5,
                r: "Du sagst zweimal 'schicken Sie mir eine Mail' und kommst tatsächlich an deinen Kaffee. Trinken musst du ihn mit dem Rücken zu den beiden, und Stimmen kommen leider auch von hinten. Für einen ruhigen Kaffee war heute jemand anderes zuständig.",
                d: ["Mit dem Rücken zu ihnen", "Zweimal 'Schicken Sie mir eine Mail' gesagt und dann Kaffee getrunken, mit dem Gesicht zur Wand. Die beiden mit den gesperrten Seiten haben hinter mir weitergeredet. Die Fliesen haben ein Muster."]
            },
            {
                t: "Die Sache im Stehen klären",
                m: 20, l: -10, a: 10, b: -5,
                rep: { "Markus": 5 },
                r: "Du erklärst der Runde in der Teeküche, wie die Freigabe läuft und warum es sie gibt. Zwei verstehen es, einer nicht, und dein Kaffee ist kalt. Immerhin fragen sie ab morgen nicht mehr an der Maschine.",
                d: ["Im Stehen erklärt", "In der Teeküche erklärt, wie die Freigabe der gesperrten Seiten läuft. Zwei haben es verstanden. Der Dritte hat gefragt, ob es auch für sein Auto gilt."]
            },
            {
                t: "Ohne Kaffee wieder gehen",
                m: 5, l: 0, a: 10, b: 0,
                r: "Du drehst um. Die Teeküche ist der einzige Ort im Gebäude, an dem du sonst runterkommst, und heute ist sie ein Wartezimmer. Du gehst mit mehr Wut zurück, als du gekommen bist.",
                d: ["Ein Wartezimmer", "Ich wollte Kaffee, und an der Maschine warteten sie auf mich, wegen der gesperrten Seiten. Ich habe umgedreht. Am Schreibtisch habe ich dann den kalten von heute früh ausgetrunken."]
            }
        ]
    },
    {
        id: "cof_praktikant_verlegen",
        reqStory: "path_puschel",
        title: "Der Praktikant an der Maschine",
        text: "Der Praktikant steht vor dem Automaten und drückt Tasten in einer Reihenfolge, die zu nichts führt. Als er dich sieht, wird er rot.\n\n'Wegen dem Passwort... das war mir voll peinlich.'",
        opts: [
            {
                t: "Ihn nach dem Hamster fragen",
                m: 10, l: 0, a: -15, b: 5,
                r: "Der Hamster heißt Puschel, ist sechs Jahre alt und damit uralt für einen Hamster. Der Praktikant zeigt dir vierzehn Fotos. Du lachst zum ersten Mal an diesem Tag und schaust dir alle vierzehn an.",
                d: ["Puschel", "Der Hamster des Praktikanten heißt Puschel und ist sechs. Ich habe vierzehn Fotos gesehen. Auf dem neunten schläft er in einem Eierbecher."]
            },
            {
                t: "Ihm zeigen, wie die Maschine funktioniert",
                m: 10, l: 0, a: -10, b: 0,
                r: "Du zeigst ihm die Reihenfolge — erst Becher, dann Stärke, dann Sorte — und ihr trinkt beide einen. Er redet danach zehn Minuten über sein Studium. Es ist erstaunlich erholsam, jemandem zuzuhören, der nichts von dir will.",
                d: ["Erst Becher, dann Stärke", "Dem Praktikanten die Kaffeemaschine erklärt. Er hat von seinem Studium erzählt, zehn Minuten, und nichts gewollt. Ich habe zweimal nachgefragt, damit er weiterredet."]
            },
            {
                t: "Sagen, dass so etwas jedem passiert",
                m: 5, l: 0, a: -5, b: 0,
                r: "Du winkst ab und erzählst ihm, dass hier ein Passwort für alle Konten gilt und seit 2019 niemand daran etwas ändert. Er ist ehrlich erleichtert und leicht entsetzt, was beides angemessen ist.",
                d: ["Seit 2019 dasselbe", "Dem Praktikanten war sein Passwort peinlich. Ich habe ihm erzählt, dass hier seit 2019 eins für alle Konten gilt. Er hat gelacht und dann aufgehört."]
            },
            {
                t: "Das Thema meiden und Kaffee holen",
                m: 5, l: 5, a: -5, b: 0,
                r: "Du sagst nichts dazu, holst deinen Kaffee und gehst. Er bleibt an der Maschine stehen. Es ist keine unfreundliche Begegnung, aber eine, an die er sich länger erinnern wird als du.",
                d: ["Er stand noch da", "Der Praktikant hat sich für sein Passwort geschämt, vor der Kaffeemaschine. Ich habe meinen Becher gefüllt und nichts dazu gesagt. Auf dem Flur fiel mir ein, was ich hätte sagen können."]
            }
        ]
    },

    /* ---------------------------------------------------------------------
       Dreiteiler wave 2 (v5.0): coffee chains. Pool identity: this is where
       the workday gets saved, so delayed payoffs here are REAL recovery
       (a -10 to -15). Duplicate check against the stock (2026-08):
       Kaffeekasse, Bohnen and Kühlschrank are taken (9/12/20 hits) and were
       dropped unwritten; check new chains against cof_entkalken (machine
       care, office-wide euphoria joke) before writing. One follow-up lives
       in data_calls.js (call_deka_stimmung). Frau Sonntag returns from
       call_wlp_geruch - flavour name, no reputation.
       --------------------------------------------------------------------- */
    {
        id: "cof_deka_1",
        title: "Pilotprojekt Klarer Kopf",
        text: "Am Kaffeeautomaten hängt ein laminierter Aushang: 'Pilotprojekt KLARER KOPF — diese Woche testweise entkoffeiniert. Ihre Personalabteilung.' Darunter, handschriftlich, bereits drei Kommentare. Einer davon ist nur ein Wort, und das ist nicht zitierfähig.",
        opts: [
            {
                t: "Hinnehmen. Ist ja nur eine Woche.",
                m: 5, l: 5, a: 5, b: 0,
                next: "cof_deka_brav",
                r: "Du trinkst das braune Wasser. Es schmeckt wie Kaffee, dem man die Meinung verboten hat.",
                d: ["Klarer Kopf", "Die Personalabteilung hat diese Woche den Kaffee entkoffeiniert, als Pilotprojekt. Ich habe ihn getrunken. Er sieht aus wie Kaffee und meint es nicht so."]
            },
            {
                t: "Echten Kaffee im Serverraum deponieren",
                m: 15, l: 0, a: -5, b: 5,
                next: "cof_deka_geheim",
                r: "Eine French Press hinter den Ersatzteilkisten, Bohnen in einer Dose mit der Aufschrift 'SCHRAUBEN M4'. Der Serverraum hat jetzt ein Betriebsgeheimnis.",
                d: ["Schrauben M4", "Der Kaffee im Haus ist ab heute ohne Koffein. Meiner steht im Serverraum, hinter den Ersatzteilen, in einer Dose mit der Aufschrift 'SCHRAUBEN M4'. Beim Schütteln klingt es fast richtig."]
            },
            {
                t: "Beim Betriebsrat beschweren",
                m: 25, l: 0, a: 10, b: 0,
                r: "Der Betriebsrat nimmt es 'sehr ernst'. Es wird Tagesordnungspunkt 14 der nächsten Sitzung. Die Sitzung ist nächsten Monat. Der Pilot läuft diese Woche.",
                d: ["Tagesordnungspunkt 14", "Beim Betriebsrat über den entkoffeinierten Kaffee beschwert. Er nimmt es sehr ernst, im nächsten Monat. Das Pilotprojekt läuft diese Woche. Ich habe mich trotzdem bedankt."]
            }
        ]
    },
    {
        id: "cof_deka_2",
        reqStory: "cof_deka_brav",
        reqStoryAge: 1,
        title: "Der Schädel meldet sich",
        text: "Hinter deiner Stirn sitzt seit dem Aufstehen ein dumpfer Druck, und er hat einen Namen: Entzug. Am Automaten steht schon eine kleine Gruppe und starrt den Aushang an wie eine Traueranzeige.",
        opts: [
            {
                t: "Durchhalten und Wasser trinken",
                m: 10, l: 5, a: 10, b: 0,
                r: "Du trinkst Wasser. Es hilft gegen Durst. Gegen alles andere hilft es nicht.",
                d: ["Wasser gegen Entzug", "Kopfschmerzen seit dem Aufstehen, das kommt vom Kaffee ohne Koffein. Ich habe Wasser getrunken, vier Gläser. Am Automaten standen Leute und lasen den Aushang wie eine Todesanzeige."]
            },
            {
                t: "Den Stressball kneten, bis es vorbeigeht",
                req: "stressball",
                m: 5, l: 0, a: -5, b: 0,
                r: "Kneten, atmen, kneten. Der Druck bleibt, aber er hat jetzt Konkurrenz. Der Ball sieht aus, als hätte er eine schwere Woche.",
                d: ["Konkurrenz für den Kopf", "Kein Koffein, dafür der Aushang. Ich habe den Stressball geknetet, bis mir die Hand mehr wehtat als der Kopf. Er bekommt seine Form nicht mehr zurück."]
            },
            {
                t: "Kevin nach seinem Geheimvorrat fragen",
                m: 10, l: 5, a: -5, b: 5,
                rep: { "Kevin": 5 },
                r: "Kevin zieht wortlos eine Thermoskanne aus dem Rucksack und schenkt dir einen Becher ein. Er stellt keine Fragen. Er notiert nur etwas in einem kleinen Buch.",
                d: ["Aus Kevins Thermoskanne", "Kevin hat echten Kaffee im Rucksack. Er hat mir einen Becher gegeben, wortlos, und dann etwas in ein kleines Buch geschrieben. Ich habe nicht gefragt, was. Ich habe gefragt, ob es noch einen gibt."]
            }
        ]
    },
    {
        id: "cof_deka_3",
        reqStory: "cof_deka_brav",
        reqStoryAge: 2,
        title: "Der Aushang ist weg",
        text: "Am Automaten klebt nur noch ein Rest Laminierfolie. Daneben ein neuer Zettel, kleiner, ohne Logo: 'Pilot vorzeitig beendet. Auswertung folgt.' Aus der Maschine riecht es wieder nach Kaffee. Nach echtem.",
        opts: [
            {
                t: "Den ersten richtigen Kaffee zelebrieren",
                m: 15, l: 0, a: -15, b: 0,
                r: "Du nimmst die Tasse mit beiden Händen und trinkst im Stehen, langsam, mit geschlossenen Augen. Irgendwo hinter deiner Stirn packt der Druck seine Sachen. Du hast Dinge überstanden diese Woche. Das hier zählt dazu.",
                d: ["Mit beiden Händen", "Es gibt wieder richtigen Kaffee, der Aushang ist weg. Ich habe den ersten im Stehen getrunken, mit geschlossenen Augen. Neben mir stand Bernd und machte dasselbe."]
            },
            {
                t: "Fragen, warum der Pilot so schnell vorbei ist",
                m: 10, l: 0, a: -10, b: 0,
                r: "Die Antwort steht in keiner Mail, aber die Teeküche weiß es: Die Fehlerquote der Buchhaltung. Frau Sonntag soll drei Überweisungen nach Liechtenstein geschickt haben. Aus Versehen. Alle drei.",
                d: ["Dreimal Liechtenstein", "Der Versuch mit dem entkoffeinierten Kaffee wurde abgebrochen. In der Teeküche heißt es, Frau Sonntag habe drei Überweisungen nach Liechtenstein geschickt. Die Personalabteilung nennt es 'vorzeitige Erkenntnis'."]
            },
            {
                t: "Die Nachricht von Tür zu Tür tragen",
                m: 15, l: 0, a: -10, b: 0,
                r: "Du gehst den Flur ab wie ein Ausrufer: 'Die Maschine kann wieder.' Türen öffnen sich, Tassen werden gegriffen, jemand applaudiert leise. Für zehn Minuten bist du der beliebteste Mensch der Etage, und es war nicht mal deine Leistung.",
                d: ["Die Maschine kann wieder", "Von Tür zu Tür gegangen und gerufen, dass es wieder echten Kaffee gibt. Sie kamen heraus mit Tassen in der Hand. Einer hat mich umarmt, ich glaube, er ist aus dem Einkauf."]
            }
        ]
    },
    {
        id: "cof_deka_4",
        reqStory: "cof_deka_geheim",
        reqStoryAge: 1,
        title: "Die Auswertung lobt dich",
        text: "Im Postfach liegt die Zwischenbilanz des Pilotprojekts, und ein Satz ist gelb markiert: 'Besonders die IT-Abteilung zeigt, dass konstante Leistung auch ohne Koffein möglich ist.' Du liest ihn zweimal. Im Serverraum steht eine Dose mit der Aufschrift 'SCHRAUBEN M4'.",
        opts: [
            {
                t: "Das Lob kommentarlos einstreichen",
                m: 5, l: 5, a: -5, b: 0,
                r: "Du druckst den Satz aus und hängst ihn in den Serverraum. Über die Dose.",
                d: ["Gelb markiert", "Die Personalabteilung lobt die IT, weil sie auch ohne Koffein so konstant arbeitet. Ich habe den Satz ausgedruckt. Er hängt im Serverraum, über der Dose mit den Bohnen."]
            },
            {
                t: "Die French Press vorsichtshalber abschaffen",
                m: 10, l: -5, a: 5, b: -5,
                r: "Wer gelobt wird, wird beobachtet. Die Dose wandert in die Aktentasche, der Serverraum riecht wieder nach Serverraum. Ein Umzug, nur trauriger.",
                d: ["Der Umzug der Dose", "Wir wurden schriftlich gelobt, für Leistung ohne Koffein. Da habe ich die French Press aus dem Serverraum geholt. Sie ist jetzt in meiner Aktentasche und klirrt auf der Treppe."]
            },
            {
                t: "Kevin einweihen und die Dose teilen",
                m: 10, l: 0, a: -10, b: 5,
                rep: { "Kevin": 5 },
                r: "Kevin probiert, nickt, sagt nichts. Dann holt er sein kleines Buch heraus und notiert etwas. Die Verschwörung hat jetzt zwei Mitglieder und eine Akte, und du hoffst sehr, dass beides nie relevant wird.",
                d: ["Zwei Mitglieder und eine Akte", "Kevin von der Dose im Serverraum erzählt, er hat probiert und genickt. Dann schrieb er etwas in sein kleines Buch. Ich hätte gern gesehen, unter welchem Buchstaben ich stehe."]
            }
        ]
    },
    {
        id: "cof_automat_1",
        title: "Der Probeaufsteller",
        text: "Neben dem alten Automaten steht plötzlich ein zweiter: Chrom, Display, Bohnenmahlwerk mit Beleuchtung. Ein Herr Kowalski verteilt Visitenkarten. 'Zur Probe. Bis Ende der Woche. Völlig unverbindlich.' Die Maschine surrt wie ein Versprechen.",
        opts: [
            {
                t: "Unverbindlich probieren",
                m: 10, l: 0, a: -10, b: 0,
                next: "cof_automat_genuss",
                r: "Flat White auf Knopfdruck, die Crema hält, was das Display verspricht. Der alte Automat brummt daneben wie ein Verwandter, den man gerade enterbt.",
                d: ["Völlig unverbindlich", "Neben unserem Kaffeeautomaten steht einer aus Chrom, zur Probe, von einem Herrn Kowalski. Ich habe einen Flat White genommen. Dann noch einen, um sicherzugehen. Der alte Automat hat gebrummt."]
            },
            {
                t: "Kowalski fragen, wo der Haken ist",
                m: 10, l: 0, a: 0, b: 0,
                next: "cof_automat_genuss",
                r: "'Kein Haken. Nur ein Angebot.' Er lächelt wie ein Prospekt. Du probierst trotzdem. Der Kaffee ist das Beste, was diese Teeküche je hervorgebracht hat, und genau das macht dich misstrauisch.",
                d: ["Kein Haken", "Herr Kowalski hat uns einen Automaten hingestellt, der leuchtet. Ich habe nach dem Haken gefragt. Kein Haken, sagte er, und gab mir seine Karte zum dritten Mal."]
            },
            {
                t: "Nicht anrühren",
                m: 5, l: 0, a: 5, b: 0,
                r: "Kostenlos ist nie kostenlos. Du bleibst beim alten Automaten. Er hat es nicht verdient, aber du auch nicht.",
                d: ["Dem Alten treu", "Ein Vertreter hat einen Probeautomaten aufgestellt, Chrom, alle standen davor. Ich habe mir meinen Kaffee am alten geholt. Er hat dreimal gehustet und mir zu wenig gegeben."]
            }
        ]
    },
    {
        id: "cof_automat_2",
        reqStory: "cof_automat_genuss",
        reqStoryAge: 2,
        title: "Kowalski holt ab",
        text: "Die Chrommaschine steht angekippt auf einer Sackkarre, das Display ist dunkel. Herr Kowalski wickelt das Stromkabel auf, sorgfältig, wie man ein Pflaster abzieht. 'Und?', fragt er. 'Schon mit dem Einkauf gesprochen?'",
        opts: [
            {
                t: "Das Angebot ehrlich weiterleiten",
                m: 15, l: -5, a: 5, b: 5,
                r: "Du schreibst dem Einkauf eine sachliche Empfehlung. Die Antwort kommt als Formular: 'Bedarfsmeldung Kategorie C, Bearbeitung im nächsten Quartal.' Kowalski nickt, als hätte er sie mitgelesen. 'Bis nächstes Quartal dann.'",
                d: ["Kategorie C", "Herr Kowalski hat seine schöne Maschine wieder abgeholt. Ich hatte dem Einkauf geschrieben, dass sie gut ist. Zurück kam ein Formular für das nächste Quartal. Er kannte es schon."]
            },
            {
                t: "'Nehmen Sie sie einfach schnell mit.'",
                m: 5, l: 0, a: 10, b: 0,
                r: "Er versteht. Beim Rausrollen quietscht die Sackkarre einmal, wie zum Abschied. Der alte Automat mahlt demonstrativ laut. Sein Kaffee schmeckt heute nach Standpauke.",
                d: ["Nehmen Sie sie schnell mit", "Die Probemaschine wurde hinausgerollt, ich habe gebeten, es schnell zu machen. Die Sackkarre hat gequietscht. Unser alter Automat hat danach gemahlen, obwohl niemand gedrückt hatte."]
            },
            {
                t: "Ein Abschiedsfoto machen",
                m: 5, l: 5, a: 0, b: 0,
                r: "Kowalski stellt sich unaufgefordert neben die Sackkarre und posiert wie fürs Prospekt. Er hat das offensichtlich schon oft gemacht. Das Foto landet im Team-Chat mit der Unterschrift 'Sie war zu gut für uns.' Drei Trauer-Emojis, eines von Kevin.",
                d: ["Sie war zu gut für uns", "Ein Abschiedsfoto von der Chrommaschine gemacht. Herr Kowalski hat sich dazugestellt und gelächelt, er kann das. Im Team-Chat haben drei Leute getrauert."]
            }
        ]
    },
    {
        id: "cof_tasse_1",
        title: "Die Tasse ist weg",
        text: "Deine Tasse ist nicht am Platz. Nicht in der Spülmaschine, nicht im Schrank, nicht hinter der Kaffeedose. Die mit dem Sprung am Henkel und dem verblassten Aufdruck. Es gibt vierzig Tassen in dieser Teeküche, und es ist die eine, die fehlt.",
        opts: [
            {
                t: "Systematisch suchen, Etage für Etage",
                m: 20, l: -5, a: 5, b: 0,
                next: "cof_tasse_spur",
                r: "Drei Teeküchen, zwei Besprechungsräume, ein verwaister Rollcontainer. Nichts. Aber im dritten Stock sagt eine Praktikantin, sie habe 'so eine mit Sprung' gestern in der Qualitätssicherung gesehen. Die Spur lebt.",
                d: ["Drei Teeküchen", "Meine Tasse ist weg, die mit dem Sprung am Henkel. Ich habe drei Teeküchen abgesucht. Im dritten Stock wusste eine Praktikantin etwas: Qualitätssicherung, gestern."]
            },
            {
                t: "Irgendeine andere nehmen",
                m: 5, l: 5, a: 5, b: 0,
                next: "cof_tasse_egal",
                r: "Du nimmst eine weiße mit Firmenlogo. Der Henkel sitzt falsch in der Hand, der Rand ist zu dick. Der Kaffee schmeckt wie aus einem Hotel, in dem man nicht freiwillig wohnt.",
                d: ["Weiß, mit Logo", "Die Tasse mit dem Sprung ist verschwunden. Ich habe eine weiße genommen, mit Firmenlogo. Man trinkt daraus wie bei fremden Leuten."]
            },
            {
                t: "Aus Prinzip aus dem Pappbecher trinken",
                m: 5, l: 0, a: 5, b: 0,
                r: "Der Pappbecher weicht durch, der Kaffee schmeckt nach Deckel. Aber es ist ein Statement, und Statements schmecken selten gut.",
                d: ["Pappbecher", "Jemand hat meine Tasse. Bis sie zurück ist, trinke ich aus Pappe, das kann ruhig jeder sehen. Um drei ist der Boden durchgeweicht, über dem Lieferschein."]
            }
        ]
    },
    {
        id: "cof_tasse_2",
        reqStory: "cof_tasse_spur",
        reqStoryAge: 1,
        title: "Die Tasse in der Qualitätssicherung",
        text: "Da steht sie. Auf dem Schreibtisch eines Herrn Petzold aus der Qualitätssicherung, gefüllt mit Milchschaum, daneben ein Keks. Der Sprung am Henkel ist unverkennbar. Herr Petzold telefoniert und macht dabei Gesten, als würde er ein Orchester dirigieren.",
        opts: [
            {
                t: "Sie wortlos vom Tisch nehmen, mitten im Gespräch",
                m: 5, l: 0, a: -10, b: 5,
                r: "Petzold verliert kurz den Faden und dirigiert ins Leere. Du bist schon an der Tür. Manche Botschaften brauchen keinen Ton.",
                d: ["Er dirigierte weiter", "Meine Tasse stand bei Herrn Petzold in der Qualitätssicherung, mit Milchschaum. Er telefonierte. Ich habe sie genommen und bin gegangen. Er hat mit dem Finger noch auf die Stelle gezeigt, an der sie stand."]
            },
            {
                t: "Warten, bis er auflegt, und sie zurückfordern",
                m: 15, l: 0, a: -10, b: 0,
                r: "'Oh. Die stand in der Spülmaschine, ich dachte—' Du nimmst die Tasse, kippst den Milchschaum ins Waschbecken und spülst sie zweimal. Auf dem Rückweg trägst du sie wie einen Pokal.",
                d: ["Zweimal gespült", "Herr Petzold hatte meine Tasse aus der Spülmaschine und trank Milchschaum daraus. Ich habe gewartet, bis er aufgelegt hat. Auf dem Rückweg habe ich sie vor mir hergetragen."]
            },
            {
                t: "Stehen bleiben und zusehen, wie er daraus trinkt",
                m: 10, l: 5, a: 10, b: 0,
                r: "Petzold trinkt, dirigiert, trinkt wieder. Milchschaum. Aus deiner Tasse. Du gehst wieder, ohne etwas gesagt zu haben, und nimmst das Bild mit. Es wird dich in ruhigen Momenten besuchen.",
                d: ["Milchschaum", "Ich habe meine Tasse gefunden, die mit dem Sprung. Herr Petzold trinkt daraus. Ich stand in der Tür und habe zugesehen, zwei Schlucke lang, und bin wieder gegangen. Er spreizt den kleinen Finger ab."]
            }
        ]
    },
    {
        id: "cof_tasse_3",
        reqStory: "cof_tasse_egal",
        reqStoryAge: 2,
        title: "Sie ist wieder da",
        text: "Deine Tasse steht am Platz. Gespült, trocken, der Sprung am Henkel wie immer. Am Henkel hängt das Etikett eines Teebeutels, den du nie gekauft hast: Rooibos-Vanille. Keine Notiz, keine Erklärung. Die Teeküche schweigt.",
        opts: [
            {
                t: "Nicht hinterfragen. Kaffee einschenken.",
                m: 5, l: 0, a: 0, b: -5,
                r: "Der Henkel sitzt in der Hand wie ein Händedruck. Wo sie war, wirst du nie erfahren, und vielleicht ist das in Ordnung.",
                d: ["Der Henkel sitzt", "Meine Tasse stand wieder da, gespült, mit einem Teebeutel-Etikett am Henkel. Ich habe nicht gefragt. Der Daumen passt genau neben den Sprung."]
            },
            {
                t: "Das Rooibos-Etikett aufheben. Als Beweisstück.",
                m: 5, l: -5, a: -5, b: 0,
                r: "Du klemmst das Etikett an den Monitor, zu den anderen ungelösten Fällen. Irgendwer in diesem Haus trinkt Rooibos-Vanille aus fremden Tassen. Du wirst wachsam bleiben.",
                d: ["Beweisstück Rooibos", "Die Tasse ist zurück, und am Henkel hing ein Etikett, Rooibos-Vanille. Es klemmt jetzt am Monitor. Ich sehe mir an, wer hier Tee trinkt, und es sind mehr, als man denkt."]
            },
            {
                t: "Rooibos-Vanille kaufen und danebenstellen",
                m: 10, l: 5, a: -10, b: 0,
                r: "Eine ganze Packung, gut sichtbar neben der Tasse. Wenn der Unbekannte wiederkommt, soll er ordentlich versorgt sein. Falle oder Gastgeschenk — das darf er selbst entscheiden.",
                d: ["Köder", "Weil meine Tasse mit einem Rooibos-Etikett zurückkam, habe ich eine Packung gekauft und danebengestellt. Rooibos-Vanille. Am Abend fehlte ein Beutel."]
            }
        ]
    },
    {
        id: "cof_sonntag_1",
        title: "Fehlercode E-52",
        text: "Frau Sonntag aus der Buchhaltung steht vor dem Kaffeeautomaten und liest das Display wie ein Testament. 'E-52', sagt sie, als du dazukommst. 'Ich hab schon zweimal aus- und wieder angeschaltet. Das hilft doch sonst bei Ihnen auch immer.'",
        opts: [
            {
                t: "'E-52. Da müssen Sie ein Ticket aufmachen.'",
                m: 5, l: 5, a: 0, b: 0,
                r: "Sie sieht dich an, dann das Display, dann wieder dich. 'Ein Ticket. Für den Kaffeeautomaten.' Du nickst ernst. Irgendwo muss die Grenze der Zuständigkeit verlaufen, und heute verläuft sie hier.",
                d: ["Ein Ticket für den Kaffeeautomaten", "Frau Sonntag stand vor dem Automaten, Fehler E-52. Ich habe gesagt, dafür brauche ich ein Ticket. Sie hat es aufgemacht. Es ist in der Warteschlange die Nummer neun."]
            },
            {
                t: "Den Fehler ansehen und beheben",
                m: 10, l: -5, a: -5, b: 0,
                next: "cof_sonntag_dank",
                r: "E-52 ist der Tresterbehälter. Du leerst ihn, die Maschine erwacht. Frau Sonntag sieht aus, als hättest du ein Kind aus einem Brunnen gezogen. 'Sie können das einfach so?'",
                d: ["Der Tresterbehälter", "E-52 heißt, der Behälter mit dem Kaffeesatz ist voll. Ich habe ihn ausgeleert. Frau Sonntag aus der Buchhaltung hat mich angesehen, als könnte ich auch Brücken bauen."]
            },
            {
                t: "Streng mit dem Automaten sprechen",
                m: 5, l: 5, a: -5, b: 0,
                next: "cof_sonntag_dank",
                r: "Du stellst dich vor die Maschine und sagst mit Nachdruck: 'E-52. Wir hatten das besprochen.' Dann drückst du unauffällig die Reset-Kombination. Der Automat erwacht. Frau Sonntag betrachtet dich wie einen Pferdeflüsterer. Du korrigierst sie nicht.",
                d: ["Wir hatten das besprochen", "Mit dem Kaffeeautomaten streng gesprochen, vor Frau Sonntag, und dabei heimlich die Tasten für den Neustart gedrückt. Er ging wieder. Sie hat gefragt, ob das auch bei Druckern hilft."]
            }
        ]
    },
    {
        id: "cof_sonntag_2",
        reqStory: "cof_sonntag_dank",
        reqStoryAge: 1,
        title: "Ein Teller im Fach",
        text: "In deinem Postfach steht ein kleiner Teller mit Frischhaltefolie darüber. Darunter: ein Stück Marmorkuchen und ein Donut, dazu ein Post-it in akkurater Buchhalterinnen-Schrift: 'Für den Herrn von der IT. Der Automat und ich bedanken uns. — R. Sonntag'",
        opts: [
            {
                t: "In bester Buchhalter-Manier zurückschreiben",
                m: 10, l: 0, a: -5, b: 0,
                r: "Du legst ein Post-it in ihr Fach: 'Eingang bestätigt. Der Kuchen wurde ordnungsgemäß verbucht und für sehr gut befunden. Mit Dank, die IT.' Es hat gute Chancen, laminiert zu werden. Ihr habt jetzt einen Briefwechsel.",
                d: ["Eingang bestätigt", "Frau Sonntag hat mir Marmorkuchen ins Fach gestellt, wegen des Automaten. Ich habe zurückgeschrieben, der Kuchen sei ordnungsgemäß verbucht. Am Nachmittag lag ihre Empfangsbestätigung im Fach."]
            },
            {
                t: "Kuchen sofort, Donut für später",
                m: 10, l: 0, a: -10, b: 0,
                loot: "donut",
                r: "Der Marmorkuchen ist selbst gebacken, mit ordentlich Rührzeit. Du isst ihn im Stehen am Fenster und bist für vier Minuten mit allem im Reinen. Der Donut wandert in die Schublade. Eine Investition.",
                d: ["Vier Minuten am Fenster", "Ein Stück Marmorkuchen von Frau Sonntag gegessen, am Fenster. Unten hat Egon einen Einkaufswagen über den Parkplatz geschoben, leer. Der Donut liegt in der Schublade."]
            },
            {
                t: "Sich persönlich bedanken gehen",
                m: 15, l: 0, a: -10, b: -5,
                r: "Frau Sonntag winkt ab, freut sich aber sichtbar. 'Mein Mann sagt immer, die IT lebt von Keksen.' Ihr Mann hat recht. Auf dem Rückweg grüßen dich zwei Leute aus der Buchhaltung, die dich noch nie gegrüßt haben.",
                d: ["Die IT lebt von Keksen", "Bei Frau Sonntag für den Kuchen bedankt. Ihr Mann sagt, die IT lebt von Keksen. Im Flur haben mich danach zwei aus der Buchhaltung gegrüßt, mit Namen."]
            }
        ]
    },
    {
        id: "cof_empfang_1",
        char: "Gabi",
        title: "Die gute Maschine",
        text: "Es ist ein offenes Geheimnis: Die beste Kaffeemaschine des Hauses steht im Empfang. Siebträger, gepflegt, Gabis Revier. Als du vorbeigehst, fängt sie dich ab. 'Du bist doch von der IT. Mein Etikettendrucker druckt nur noch Striche. Hilf mir, und ich zeig dir, wie man an der Maschine einen Cappuccino macht, der den Namen verdient.'",
        opts: [
            {
                t: "'Dafür gibt es ein Ticketsystem.'",
                m: 5, l: 5, a: 0, b: 0,
                rep: { "Gabi": -5 },
                r: "Gabi zieht eine Augenbraue hoch und wendet sich ab. 'Dann trink weiter das da oben.' Sie sagt 'das da oben', wie andere Leute 'Leitungswasser' sagen.",
                d: ["Das da oben", "Gabi wollte mir an ihrer guten Maschine einen Cappuccino beibringen, wenn ich ihren Etikettendrucker repariere. Ich habe vom Ticketsystem gesprochen. 'Dann trink weiter das da oben', sagte sie."]
            },
            {
                t: "Auf den Handel eingehen",
                m: 30, l: -10, a: 5, b: -5,
                rep: { "Gabi": 5 },
                next: "cof_empfang_zugang",
                r: "Der Drucker hat einen zerknüllten Etikettenstau und eine Firmware von vorgestern. Zwanzig Minuten später druckt er wieder Buchstaben. Gabi nickt anerkennend. 'Morgen früh. Erste Lektion.'",
                d: ["Buchstaben statt Striche", "Gabis Etikettendrucker druckte nur Striche. Zwanzig Minuten und eine neue Firmware später stand 'Müller' auf dem ersten Etikett. Dafür zeigt sie mir morgen früh den Siebträger."]
            },
            {
                t: "Kevin vorbeischicken",
                m: 5, l: 5, a: 0, b: 0,
                rep: { "Gabi": -5 },
                r: "Kevin kommt nach zwanzig Minuten zurück, mit Drucker-Ruß an den Fingern und ohne Cappuccino. 'Sie hat gesagt, sie hat DICH gefragt.' Der Deal ist vom Tisch, und der Etikettendrucker druckt jetzt Striche mit Rußrand.",
                d: ["Sie hat dich gefragt", "Ich habe Kevin zu Gabis Etikettendrucker geschickt. Er kam mit schwarzen Fingern zurück und ohne Cappuccino. Auf seiner Stirn war auch ein Strich."]
            }
        ]
    },
    {
        id: "cof_empfang_2",
        reqStory: "cof_empfang_zugang",
        reqStoryAge: 1,
        title: "Erste Lektion am Siebträger",
        text: "Gabi steht neben dir am Siebträger und kommandiert mit zwei Worten: 'Fester. Gerader.' Der Empfang riecht nach frisch gemahlenem Kaffee, das Telefon klingelt, sie ignoriert es mit der Autorität von jemandem, der weiß, was wichtig ist.",
        opts: [
            {
                t: "Abkürzen und den Knopf der Mühle drücken",
                m: 10, l: 5, a: -5, b: 0,
                r: "Gabi schiebt deine Hand weg wie die eines Kindes am Herd. 'So wird das nichts.' Du bekommst trotzdem einen Cappuccino. Aus Gnade. Er schmeckt nach Gnade.",
                d: ["Ein Cappuccino aus Gnade", "Gabi hat mir den Siebträger erklärt, und ich habe den Knopf der Mühle gedrückt. Sie hat meine Hand weggeschoben. Ich bekam trotzdem einen, mit einem Herz im Schaum, das umgefallen war."]
            },
            {
                t: "Fragen, woher sie das alles kann",
                m: 15, l: 0, a: -10, b: 0,
                r: "'Drei Jahre Barista, vor dem hier.' Gabi wischt die Brühgruppe ab, ohne hinzusehen. 'Manchmal fehlt mir nur die Maschine.' Sie sagt es leichthin, und genau deshalb bleibt der Satz den Tag über bei dir.",
                d: ["Drei Jahre Barista", "Ich habe Gabi gefragt, woher sie das mit dem Siebträger kann. Drei Jahre in einem Café, vor dem hier. Manchmal fehle ihr die Maschine, sagte sie, und dann ging sie ans Telefon."]
            },
            {
                t: "Zuhören, tampen, lernen",
                m: 20, l: 0, a: -15, b: 0,
                r: "Der dritte Versuch läuft dunkel und dick, die Crema steht. Gabi probiert, nickt einmal. 'Geht doch.' Du trinkst den besten Kaffee deiner Firmengeschichte im Stehen zwischen Paketannahme und Klingelschild, und ab jetzt hast du hier ein stehendes Angebot.",
                d: ["Fester, gerader", "Kaffeemachen gelernt, bei Gabi am Empfang. Die ersten beiden gingen in den Ausguss. Den dritten hat sie probiert und einmal genickt. Ich habe ihn neben der Paketwaage getrunken."]
            }
        ]
    },
    /* The orgone strand (6.3): the fruit bowl is empty, Purchasing has put the
       fruit on an orgone tray. Not the fruit BASKET of sq_obstkorb_*.
       orgone_tray -> hotline, barcodes; orgone_ordered -> parcel a night later;
       orgone_kept / _desk / _invoice -> purchasing / aura / invoice + board;
       orgone_mocked -> callback. */
    {
        id: "cof_orgone_1",
        title: "Die leere Schale",
        text: "Du ziehst dir einen Kaffee. Die Obstschale neben der Maschine ist leer. Beim letzten Kaffee lagen noch Äpfel darin.",
        opts: [
            {
                t: "Sich in der Teeküche umsehen",
                next: "orgone_tray",
                m: 10, l: 0, a: -10, b: 0,
                r: "Die Äpfel liegen hinter der Kaffeemaschine auf einem Tablett aus bernsteinfarbenem Harz, in das eine Kupferspirale und ein kleiner Kristall eingegossen sind. Auf dem Rand klebt ein Etikett: 'ORGON-AKKUMULATOR – befreit Lebensmittel von Strichcode-Strahlung', darunter eine Hotline. Daneben ein Zettel: 'Bitte nicht vom Tablett nehmen. Entstört. – Einkauf'.",
                d: ["Bitte nicht vom Tablett nehmen", "Das Obst lag nicht in der Schale, sondern hinter der Kaffeemaschine auf einem Tablett aus Harz, mit Kupferspirale. Es wird dort von Strichcodes entstört. Der Zettel ist vom Einkauf, mit Unterschrift."]
            },
            {
                t: "Kaffee nehmen und zurück an den Platz",
                m: 5, l: 0, a: -5, b: 0,
                r: "Du trägst den Kaffee an deinen Platz und trinkst ihn, solange er noch heiß ist. Aus der Teeküche fragt jemand, wo die Äpfel hin sind.",
                d: ["Wo die Äpfel hin sind", "In der Teeküche war die Obstschale leer. Ich habe meinen Kaffee mitgenommen. Hinter mir fragte jemand, wo die Äpfel hin sind, und zwei Stunden später fragte es jemand anderes."]
            },
            {
                t: "Ein Foto der leeren Schale in den Firmenchat stellen",
                m: 5, l: 5, a: -10, b: 10,
                r: "Drei Daumen hoch, ein weinendes Gesicht. Dann Markus aus dem Vertrieb: 'WO IST DAS OBST??', hinter jedem Wort ein Apfel. Unter den Mitlesenden: Dr. Wichtig.",
                d: ["Wo ist das Obst??", "Die leere Obstschale fotografiert und in den Firmenchat gestellt. Markus schrieb in Großbuchstaben, mit einem Apfel hinter jedem Wort. Dr. Wichtig hat es auch gelesen, das zeigt der Chat an."]
            }
        ]
    },
    {
        id: "cof_orgone_barcodes",
        title: "Nachschub",
        reqStory: "orgone_tray",
        text: "Die Obstschale ist wieder voll, das Tablett mit der Kupferspirale dagegen weg. Auf jedem Apfel und jeder Banane klebt noch der Strichcode vom Großhandel. Davor steht ein Zettel: 'Nicht essen. Nicht entstört. – Einkauf'. Niemand nimmt etwas.",
        opts: [
            {
                t: "Die Strichcodes abziehen",
                m: 10, l: -5, a: 10, b: 0,
                r: "Du ziehst Aufkleber um Aufkleber ab, manche nur in Fetzen, und klebst sie auf den Zettel des Einkaufs, bis man ihn nicht mehr lesen kann. Zehn Minuten später ist die Schale halb leer.",
                d: ["Die Strichcodes sind ab", "Niemand nahm vom neuen Obst, weil noch die Strichcodes daran klebten. Ich habe sie abgezogen und auf den Zettel des Einkaufs geklebt. Zehn Minuten später war die halbe Schale weg."]
            },
            {
                t: "Das Obst auf den Orgon-Akkumulator legen",
                req: "orgone_accumulator",
                m: 5, l: -5, a: -10, b: 0,
                r: "Du legst das Obst für einen Moment auf dein Tablett, Strichcodes nach oben, und dann zurück in die Schale. Daneben klebst du einen eigenen Zettel: 'Entstört. – IT'. Die erste Banane ist weg, bevor das Tablett wieder im Rucksack ist.",
                d: ["Entstört, IT", "Seit das Tablett bei mir ist, traut sich keiner an das Obst. Ich habe es kurz daraufgelegt und einen Zettel geschrieben: 'Entstört. IT'. Die erste Banane war sofort weg."]
            },
            {
                t: "Mit Strichcode hineinbeißen und Blickkontakt halten",
                m: 5, l: 0, a: -15, b: 5,
                r: "Du nimmst einen Apfel, Aufkleber nach vorn, und beißt hinein, während dich durch die Glastür ein Mann aus dem Einkauf beobachtet. Du kaust langsam. Er geht zuerst.",
                d: ["Mit Aufkleber", "Einen Apfel mit Strichcode gegessen, obwohl der Einkauf davor warnt. Der Mann vom Einkauf hat durch die Glastür zugesehen. Er ging zuerst. Der Aufkleber klebte mir danach am Gaumen."]
            }
        ]
    },
    {
        id: "cof_orgone_aura",
        title: "Feedback ohne Runde",
        reqStory: "orgone_desk",
        text: "Agile Coach Torben stellt sich an der Kaffeemaschine neben dich. 'Ich war vorhin an deinem Platz. Da ist was anders.' Er legt den Kopf schief und sieht dich lange an. 'Deine Aura ist heute deutlich weniger grau.'",
        opts: [
            {
                t: "'Das ist der Orgon-Akkumulator unter meinem Monitor.'",
                m: 15, l: 0, a: 10, b: 0,
                r: "Torbens Augen werden weit. 'Gibt es das auch für Teams?' Bevor du antworten kannst, hat er dich für die nächste Retro eingetragen. Thema: Energiearbeit am Arbeitsplatz.",
                d: ["Gibt es das auch für Teams?", "Torben findet meine Aura weniger grau. Ich habe ihm vom Orgon-Akkumulator unter dem Monitor erzählt. Jetzt stehe ich in der nächsten Retro auf dem Programm, mit dem Thema Energiearbeit."]
            },
            {
                t: "'Ich habe einfach gut geschlafen.'",
                m: 5, l: 0, a: -10, b: 0,
                r: "'Schlaf ist auch eine Form von Arbeit', sagt Torben ernst und schreibt es sich auf. Am Nachmittag steht der Satz als Status in seinem Profil.",
                d: ["Schlaf ist auch Arbeit", "Meine Aura sei heute besser, sagte Torben. Ich hätte gut geschlafen, sagte ich. Er hat sich das aufgeschrieben. Es steht jetzt als Leitsatz in seinem Profil, ohne mich."]
            },
            {
                t: "'Danke. Ich arbeite daran.'",
                m: 5, l: 0, a: -5, b: -5,
                r: "Torben strahlt. 'Genau diese Haltung erwähne ich nachher bei Dr. Wichtig.' Dann, leiser: 'Lass uns da mal ganz offen drüber reden. Nicht heute. Aber bald.'",
                d: ["Weniger grau", "Torben hat an der Kaffeemaschine lange meine Aura angesehen. Ich arbeite daran, habe ich gesagt. Er will es Dr. Wichtig gegenüber erwähnen und bald einmal ganz offen mit mir reden. Bald."]
            }
        ]
    },
    // story of 8.2 "satz" (no best answer, lint-data 12g)
    {
        id: "cof_satz_1",
        char: "Gabi",
        title: "Gabi liest aus dem Satz",
        text: "In der Küche riecht es nach Kardamom. Gabi hat ein Kupferkännchen von zu Hause mitgebracht und gießt Mokka in Tassen ohne Henkel. Drei stehen schon umgedreht auf ihren Untertassen. 'Von meiner Oma', sagt sie. 'Die hat aus dem Satz gelesen, wann die Kohlen kommen.' Sie schiebt dir eine volle Tasse hin. Auf der Fensterbank steht noch die von Dr. Wichtig, halb ausgetrunken.",
        opts: [
            {
                t: "Austrinken und sich die Tasse lesen lassen",
                next: "path_satz_eigen",
                rep: { "Gabi": 5 },
                m: 10, l: 10, a: -10, b: 0,
                r: "Der Mokka ist stark genug, um einen Löffel darin abzustellen. Gabi stürzt deine Tasse um, wartet, dreht sie dreimal und sieht lange hinein. 'Etwas Schweres kommt von oben', sagt sie schließlich. 'Aber es ist nicht für dich.' Mehr stehe nicht drin. Sie wischt den Untersetzer ab, als wäre die Sprechstunde beendet.",
                d: ["Etwas Schweres von oben", "Gabi hat mir aus dem Mokkasatz gelesen, mit dem Kännchen ihrer Oma. Etwas Schweres kommt von oben, und es ist nicht für mich. Ich habe danach zweimal zur Decke gesehen. Die Platte über meinem Schreibtisch hängt wie immer."]
            },
            {
                t: "Ihr die Tasse von Dr. Wichtig bringen",
                next: "path_satz_chef",
                rep: { "Gabi": 2 },
                m: 5, l: 0, a: -10, b: 5,
                r: "Du trägst die Tasse des Chefs zur Theke wie einen Befund. Gabi zögert genau so lange, wie es der Anstand verlangt, dann dreht sie sie um. 'Ein Mann mit Schlips verliert etwas, das er nie benutzt hat.' Sie stellt die Tasse sehr gerade hin. 'Das hast du nicht von mir.'",
                d: ["Die Tasse des Chefs", "Dr. Wichtig hatte seinen Mokka halb stehen lassen. Ich habe Gabi die Tasse gebracht, und sie hat hineingesehen: Ein Mann mit Schlips verliert etwas, das er nie benutzt hat. Wir haben beide zur Tür geschaut. Es kam niemand."]
            },
            {
                t: "'Gib her. Ich lese dir aus deiner.'",
                next: "path_satz_gabi",
                rep: { "Gabi": 5 },
                m: 5, l: 5, a: -5, b: 0,
                r: "Du nimmst Gabis Tasse, kneifst ein Auge zu und sagst das Erste, was nach Schicksal klingt: 'Du bekommst Post. Von weit her. Mit Federn.' Gabi wird still. 'Federn', wiederholt sie und schreibt es auf einen Zettel. Bis du wieder am Platz sitzt, wissen es drei Abteilungen.",
                d: ["Post mit Federn", "Ich habe Gabi aus ihrer eigenen Tasse gelesen und mir dabei etwas ausgedacht: Post von weit her, mit Federn. Sie hat es aufgeschrieben und den Zettel an ihren Bildschirm geklebt. Im Satz war ein Fleck, der aussah wie ein Fleck."]
            },
            {
                t: "Austrinken und die Tasse abwaschen",
                next: "path_satz_gespuelt",
                rep: { "Gabi": -2 },
                m: 2, l: -5, a: 0, b: 0,
                r: "Du trinkst aus, spülst die Tasse und hängst sie an den Haken. Gabi sieht dir dabei zu wie jemandem, der einen Brief ungelesen verbrennt. 'Das wäscht man nicht ab, Müller. Jetzt weiß es keiner.' Frau Elster steht in der Tür und nickt dir zu, zum ersten Mal in diesem Quartal.",
                d: ["Abgewaschen", "Gabi liest neuerdings aus dem Kaffeesatz. Ich habe meinen Mokka getrunken und die Tasse gespült, bevor sie hineinsehen konnte. Sie war gekränkt. Frau Elster stand in der Tür und hat mir zugenickt, kurz, mit dem Kinn."]
            }
        ]
    },
    {
        id: "cof_satz_2d",
        char: "Frau Elster",
        title: "Die Vernünftigen",
        reqStory: "path_satz_gespuelt",
        due: true,
        text: "Frau Elster wartet an der Maschine, bis ihr allein seid. 'Herr Müller. Sie haben abgewaschen. Ich habe es gesehen.' Sie spricht leise, wie über einen Beleg, den es nicht geben darf. 'In der Buchhaltung wird nichts mehr vor dem Mittag gebucht, weil die Tasse von Frau Sonntag es so wollte. Sie und ich sind die Letzten mit Verstand in diesem Haus. Reden Sie mit Gabi.'",
        opts: [
            {
                t: "'Was stand eigentlich in Ihrer Tasse?'",
                rep: { "Frau Elster": -2 },
                m: 5, l: 0, a: -5, b: -5,
                r: "Rot wird Frau Elster nicht, das kann sie nicht. Aber sie sieht zum Fenster. 'Eine Prüfung', sagt sie nach einer Weile. 'Unangekündigt.' Seitdem hat sie drei Jahrgänge Reisekosten nachgerechnet. Sie nimmt ihren Tee, und an der Tür zieht sie den Blazer gerade, als stünde draußen schon jemand.",
                d: ["Unangekündigt", "Frau Elster wollte, dass ich Gabi das Kaffeesatzlesen ausrede. Ich habe gefragt, was in ihrer eigenen Tasse stand. Eine Prüfung, unangekündigt. Sie rechnet seitdem alte Reisekosten nach. Auf ihrem Tisch liegen drei Jahrgänge, mit dem Lineal ausgerichtet."]
            },
            {
                t: "Gabi das Kännchen ausreden",
                rep: { "Frau Elster": 10, "Gabi": -5 },
                m: 10, l: -5, a: 10, b: 0,
                r: "Gabi hört dir zu, die Hand auf dem Kännchen. 'Die Buchhaltung schickt dich.' Es ist keine Frage. Sie wickelt es in ein Geschirrtuch und legt das Geschirrtuch in die unterste Schublade. Frau Elster bucht noch vor dem Mittag eine Rechnung, bei offener Tür. Deine Post reicht Gabi dir ab jetzt durch den Schlitz.",
                d: ["Durch den Schlitz", "Frau Elster hat mich gebeten, Gabi das Kaffeesatzlesen auszureden, weil die Buchhaltung nur noch nach Tasse bucht. Ich habe es getan. Das Kännchen liegt jetzt in Gabis unterster Schublade, in einem Geschirrtuch. Meine Post kam durch den Schlitz."]
            },
            {
                t: "'Ich würde heute auch nichts buchen.'",
                rep: { "Frau Elster": -5 },
                m: 2, l: 10, a: -15, b: 5,
                r: "Du sagst es ernst und siehst dabei in deinen Becher. Frau Elster mustert dich wie eine Spesenabrechnung mit Trinkgeld. 'Sie auch', sagt sie nur. Bis zum Abend bleibt die Buchhaltung geschlossen, wegen Zeichen. Deine Bestellung für die neuen Netzteile liegt dort obenauf. Sie liegt gut.",
                d: ["Wegen Zeichen geschlossen", "Frau Elster hielt mich für den letzten Vernünftigen, weil ich Gabis Mokkatasse abgewaschen hatte. Ich habe ihr gesagt, ich würde heute auch nichts buchen. Sie hat mich lange angesehen. An der Tür der Buchhaltung hängt jetzt ein Zettel, ohne Begründung."]
            }
        ]
    },
    // end of story "satz"
    // story of 8.2 "schatten" (no best answer, lint-data 12g)
    {
        id: "cof_schatten_1",
        title: "Der Schatten",
        text: "An der Maschine steht ein Mann in deinem Hemd. Dasselbe Karo, derselbe Kugelschreiber in der Brusttasche, sogar der Kaffeefleck sitzt an der richtigen Stelle. Auf seinem Namensschild steht 'Möller, IT (extern)'. Er greift nach deiner Tasse am Haken, stockt und hängt sie zurück. 'Verzeihung. Gewohnheit.' Er lächelt, wie du lächelst, wenn Markus etwas erklärt. 'Ich laufe heute nur mit. Shadowing. Tun Sie einfach so, als wäre ich nicht da.'",
        opts: [
            {
                t: "'Wer hat Sie bestellt?'",
                next: "path_schatten_auftrag",
                m: 5, l: 0, a: 10, b: -5,
                r: "'Die Geschäftsführung', sagt Möller freundlich. 'Projekt Redundanz.' Er lässt das Wort einen Moment stehen und nimmt sich dann den Becher, den du auch genommen hättest. 'Es geht nicht um Sie. Es geht um die Funktion.' Er notiert etwas auf seinem Klemmbrett. Du kannst nur die Überschrift lesen. Es ist dein Name.",
                d: ["Projekt Redundanz", "An der Kaffeemaschine stand ein Mann in meinem Hemd, Möller, extern. Ich habe gefragt, wer ihn bestellt hat. Die Geschäftsführung, Projekt Redundanz. Es gehe nicht um mich, nur um die Funktion. Auf seinem Klemmbrett steht oben mein Name."]
            },
            {
                t: "Ihm zeigen, wie hier alles wirklich läuft",
                next: "path_schatten_lehrling",
                m: 25, l: -10, a: 0, b: 0,
                r: "Du zeigst ihm alles. Den Hüftstoß, ohne den die Maschine kein Wasser zieht. Welcher Switch nur noch aus Trotz läuft. Wo die Dokumentation liegt, die es nicht gibt. Möller schreibt mit, in Blockschrift, und stellt die Fragen, die du vor Jahren aufgehört hast zu stellen. Am Ende hat er vier Seiten. Du hattest nie eine.",
                d: ["Vier Seiten", "Ein Externer namens Möller läuft heute hinter mir her, im gleichen Hemd wie ich. Ich habe ihm alles gezeigt, auch den Hüftstoß an der Kaffeemaschine. Er hat vier Seiten mitgeschrieben. Den Hüftstoß hat er mit einer kleinen Zeichnung versehen."]
            },
            {
                t: "So tun, als wäre er nicht da",
                next: "path_schatten_luft",
                m: 2, l: 5, a: -10, b: 0,
                r: "Du nimmst ihn beim Wort. Du holst deinen Kaffee, als stünde dort niemand, und gehst an ihm vorbei wie an einer Säule. Möller nickt anerkennend und folgt dir im Abstand von zwei Schritten. Bleibst du stehen, bleibt er stehen. In der Scheibe des Serverraums spiegelt ihr euch beide, und nur einer von euch trinkt.",
                d: ["Zwei Schritte Abstand", "Heute lief ein Externer namens Möller hinter mir her, zum Shadowing. Ich sollte so tun, als wäre er nicht da, und das habe ich getan. Er hielt zwei Schritte Abstand. Im Aufzug stand er hinter mir und hat denselben Knopf gedrückt, nach mir."]
            }
        ]
    },
    // end of story "schatten"
    // story of 8.2 "kapsel" (no best answer, lint-data 12g)
    {
        id: "cof_kapsel_2a",
        char: "Egon",
        title: "An mich. Nicht an euch.",
        reqStory: "path_kapsel_offen",
        due: true,
        text: "Egon steht an der Maschine und rührt in einem Kaffee, in dem nichts ist, was man umrühren müsste. 'Du hast sie aufgemacht.' Er sieht dich nicht an. 'Das Lot war von mir. Das hält dreißig Jahre, wenn keiner dran rumhebelt.' Er streckt die Hand aus, die Fläche nach oben. 'Den Umschlag. Der ist an mich.'",
        opts: [
            {
                t: "'Erst sagst du mir, was auf der Diskette ist.'",
                rep: { "Egon": -2 },
                m: 10, l: 5, a: -10, b: 0,
                r: "Egon schnaubt. 'Ein Zettel für euch, als Datei. Und ein Spiel. Das hat der alte Operator geschrieben, man fängt als Hausmeister Tauben. Es war verboten gut.' Er zeigt mit dem Löffel auf dich. 'Jetzt den Umschlag.' Er bekommt ihn. Die Diskette behältst du. Ein Laufwerk hast du nicht dafür, aber das muss er nicht wissen.",
                d: ["Verboten gut", "Egon wollte seinen Umschlag aus der Zeitkapsel. Ich habe erst gefragt, was auf der Diskette ist. Ein Zettel für uns und ein Spiel, in dem ein Hausmeister Tauben fängt. Die Diskette liegt jetzt in meiner Schublade. Ein Laufwerk habe ich nicht."]
            },
            {
                t: "Ihm den Umschlag ungeöffnet geben",
                rep: { "Egon": 10 },
                m: 5, l: 0, a: 5, b: 0,
                r: "Egon dreht ihn zweimal um und prüft die Klebekante mit dem Daumennagel. Dann reißt er ihn auf, liest im Stehen, drei Zeilen, und steckt das Blatt in die Brusttasche zu den Zimmermannsbleistiften. 'Hat sich nicht alles erfüllt', sagt er. 'Aber das mit dem Dach schon.' Deine Tasse spült er mit ab.",
                d: ["Das mit dem Dach", "Egon wollte den Umschlag aus der Zeitkapsel, den er sich selbst geschrieben hat. Ich habe ihn ungeöffnet hergegeben. Er hat ihn im Stehen gelesen, drei Zeilen. Nicht alles habe sich erfüllt, aber das mit dem Dach schon. Meine Tasse hat er mit abgespült."]
            },
            {
                t: "Den Umschlag vor ihm öffnen und vorlesen",
                rep: { "Egon": -10 },
                m: 5, l: 5, a: -10, b: 0,
                r: "'An mich in dreißig Jahren', liest du. 'Ich hoffe, du hast den Laden nicht hingeschmissen. Die werden dir was von Computern erzählen. Glaub ihnen nichts. Und frag sie endlich nach dem Tanzen.' Egon nimmt dir das Blatt aus der Hand, ohne Eile. An der Tür bleibt er stehen. 'Hab ich nie', sagt er. Welchen der Sätze er meint, sagt er nicht.",
                d: ["Frag sie nach dem Tanzen", "Ich habe Egons Brief an sich selbst aus der Zeitkapsel vor ihm aufgemacht und vorgelesen. Er solle den Computerleuten nichts glauben und sie endlich nach dem Tanzen fragen. Er hat mir das Blatt abgenommen. 'Hab ich nie', hat er an der Tür gesagt."]
            }
        ]
    },
    // end of story "kapsel"
    // story of 8.2 "chor" (no best answer, lint-data 12g)
    {
        id: "cof_chor_2b",
        char: "Dr. Wichtig",
        title: "Etwas fürs Herz",
        reqStory: "path_chor_bass",
        due: true,
        text: "Dr. Wichtig fängt dich an der Maschine ab und senkt die Stimme, was bei ihm heißt, dass man ihn noch im Flur versteht. 'Müller. Ich höre, die IT singt.' Er hat es von Gabi, und Gabi hat es durch die Lüftung. 'Auf der Feier brauche ich etwas fürs Herz. Sie und der Hausmeister. Ein Duett. Ich sage Sie persönlich an.'",
        opts: [
            {
                t: "'Egon singt nicht vor Leuten.'",
                rep: { "Egon": 10 },
                m: 5, l: 0, a: 0, b: 10,
                r: "'Dann singen Sie allein', sagt Dr. Wichtig, und du merkst zu spät, wohin das läuft. Du redest dich auf den Stimmbruch heraus, auf den Brandschutz, auf die Server. Er lässt dich gehen, sichtlich enttäuscht. Später steht auf deinem Platz eine Thermoskanne mit Egons Initialen im Deckel. Es ist Tee darin, und der Tee ist richtig.",
                d: ["Egons Thermoskanne", "Der Chef wollte auf der Feier ein Duett von Egon und mir. Ich habe gesagt, Egon singe nicht vor Leuten, und mich selbst herausgeredet. Er war enttäuscht. Später stand Egons Thermoskanne auf meinem Platz, mit Tee. Er hat nichts dazu gesagt."]
            },
            {
                t: "Zusagen",
                m: 5, l: 0, a: 10, b: -10,
                r: "'Wunderbar.' Er schüttelt dir die Hand, zu lange. Wenig später steht es im Intranet, mit einem Foto von dir, das niemand hätte aufbewahren dürfen. Egon erfährt es aus dem Aushang. Er kommt in dein Büro, legt ein Notenblatt auf die Tastatur und geht wieder. Darauf steht in Bleistift: 'Du die Oberstimme.'",
                d: ["Du die Oberstimme", "Der Chef hat gehört, dass ich im Chor mitsinge, und will auf der Feier ein Duett mit Egon. Ich habe zugesagt. Es stand im Intranet, bevor Egon es wusste. Er hat mir ein Notenblatt auf die Tastatur gelegt. Ich singe die Oberstimme."]
            },
            {
                t: "Ihm den ganzen Chor anbieten",
                rep: { "Frau Elster": -5 },
                m: 5, l: 5, a: -5, b: -5,
                r: "'Chef, da gibt es noch acht.' Dr. Wichtig hat bis jetzt nichts von einem Chor gewusst. Nun hat er einen. Er will ihn sehen, er will Gewänder, er will, dass es 'GlobalCorp Voices' heißt. Die Überraschung der Buchhaltung ist keine mehr. Frau Sonntag grüßt dich zweimal nicht, und Frau Elster lässt ausrichten, Gewänder buche sie nicht.",
                d: ["GlobalCorp Voices", "Statt mit Egon ein Duett zu singen, habe ich dem Chef den ganzen Chor verraten. Er will Gewänder und einen Namen. Die Überraschung ist dahin. Frau Sonntag hat mich im Flur nicht gegrüßt, zweimal, beim zweiten Mal mit Mühe."]
            }
        ]
    },
    // end of story "chor"
    // story of 8.2 "ideen" (no best answer, lint-data 12g)
    {
        id: "cof_ideen_2b",
        char: "Chantal",
        title: "Achtunddreißig fehlen",
        reqStory: "path_ideen_auswahl",
        due: true,
        text: "An der Maschine wird es still, als du kommst. Dr. Wichtig hat 'die drei Ideen der Belegschaft' ins Intranet gestellt. Chantal hält ihr Handy hoch. 'Fahrradständer? Mein Vorschlag war ein Mood-Room. Mit Sitzsäcken.' Markus zählt an den Fingern. 'Ich hab vier eingeworfen.' Sogar Kevin sieht verletzt aus. Sie haben alle denselben Gedanken, und er trägt deinen Namen.",
        opts: [
            {
                t: "Den Umschlag aus der Jacke holen und vorlesen",
                m: 15, l: 10, a: -15, b: 5,
                r: "Ihr lest sie reihum vor, an der Maschine, mit verteilten Rollen. 'Der Kaffee in Raum 3 schmeckt nach Hand' bekommt Applaus. Über die Parkplätze wird abgestimmt. Der Luftballon geht durch alle Hände, und Markus signiert ihn. Als Dr. Wichtig hereinkommt, hält Kevin ihn gerade hoch. Niemand lässt ihn fallen. Das ist das Problem.",
                d: ["Mit verteilten Rollen", "Die achtunddreißig Zettel, die ich dem Chef nicht weitergegeben hatte, haben wir an der Kaffeemaschine vorgelesen, reihum. Markus hat seinen Luftballon signiert. Kevin hielt ihn gerade hoch, als der Chef hereinkam. Er hat ihn nicht fallen lassen."]
            },
            {
                t: "Zugeben, dass du aussortiert hast",
                rep: { "Chantal": -5, "Markus": -5, "Kevin": 5 },
                m: 10, l: -5, a: 10, b: -5,
                r: "'Ich war das.' Markus lacht kurz, ohne Freude. Chantal sagt 'Wow' und meint es nicht als Lob. Du erklärst die drei Stapel. Bei 'Beleidigung' will jeder wissen, auf welchem er lag, und du sagst es ihnen. Danach ist es sehr ruhig, bis Kevin fragt, ob 'Hilfe' auch eine Beleidigung war. Der war von ihm.",
                d: ["Der war von ihm", "An der Kaffeemaschine wollten alle wissen, wo ihre Ideen geblieben sind. Ich habe zugegeben, dass ich sortiert habe, und jedem gesagt, auf welchem Stapel er lag. Kevin hat gefragt, ob 'Hilfe' eine Beleidigung war. Der Zettel war von ihm."]
            },
            {
                t: "'Ausgewählt hat der Chef, nicht ich.'",
                m: 2, l: 5, a: -5, b: 10,
                r: "Sie glauben es sofort, weil sie es glauben wollen. Chantal schreibt noch im Stehen eine Mail an Dr. Wichtig, Betreff 'Mood-Room, bitte um Stellungnahme', Markus in Kopie. Der Chef liest sie zwischen zwei Terminen. Dann ruft er nicht Chantal an. Er ruft dich an und fragt, welche achtunddreißig Ideen er angeblich abgelehnt hat.",
                d: ["Bitte um Stellungnahme", "An der Kaffeemaschine fehlten allen ihre Ideen. Ich habe gesagt, der Chef habe ausgewählt. Chantal hat ihm sofort geschrieben, wegen ihres Mood-Rooms. Er hat mich angerufen und gefragt, welche achtunddreißig er abgelehnt haben soll. Ich habe den Umschlag in der Jacke gefühlt."]
            }
        ]
    },
    // end of story "ideen"
    // story of 8.2 "gruppe" (no best answer, lint-data 12g)
    {
        id: "cof_gruppe_2a",
        char: "Chantal",
        title: "Mehr als ein Ticket",
        reqStory: "path_gruppe_humor",
        due: true,
        text: "An deinem Haken in der Küche hängt eine neue Tasse. Sie ist holo-pink. Darauf ist dein Gesicht, das vom Betriebsausweis, und darunter in Schreibschrift: 'Mehr als ein Ticket.' Chantal steht daneben und filmt deine Reaktion. 'Ich hab zwölf machen lassen, der Copyshop kann das in einer halben Stunde. Für das ganze Team. Als Zeichen.' Durch die offene Tür siehst du Kevin vorbeigehen. Er trinkt aus dir.",
        opts: [
            {
                t: "'Was hat das gekostet?'",
                rep: { "Chantal": -5, "Frau Elster": 5 },
                m: 5, l: 0, a: 5, b: -5,
                r: "'Das ist Wertschätzung, das kostet nichts', sagt Chantal. Es hat 214 Euro gekostet, Kostenstelle IT, Verwendungszweck 'Hardware'. Du findest die Buchung und leitest sie an Frau Elster weiter. Sie bucht um, auf Marketing, mit Ausrufezeichen. Chantal löscht das Video. Die zwölf Tassen bleiben, und irgendwer muss sie abwaschen.",
                d: ["Verwendungszweck Hardware", "Chantal hat zwölf pinke Tassen mit meinem Gesicht bestellt, als Wiedergutmachung, auf Kostenstelle IT. 214 Euro. Ich habe die Buchung an Frau Elster gegeben, sie hat umgebucht. Die Tassen stehen im Schrank, alle mit dem Gesicht nach vorn."]
            },
            {
                t: "Aus der Tasse trinken",
                rep: { "Chantal": 10 },
                m: 2, l: 0, a: 0, b: 0,
                r: "Du trinkst aus deinem eigenen Gesicht. Der Kaffee schmeckt wie immer, nur sieht dich jetzt jemand dabei an. Chantal stellt das Video ein, Titel 'Wir sehen dich'. Bald stehen elf weitere Müller im Haus herum, auf Schreibtischen, im Kopierraum, einer als Stiftebecher bei Frau Elster. Sie hat das Gesicht zur Wand gedreht.",
                d: ["Wir sehen dich", "Als Wiedergutmachung hat Chantal Tassen mit meinem Gesicht machen lassen, zwölf Stück, pink. Ich habe aus meiner getrunken, sie hat gefilmt. Eine steht bei Frau Elster als Stiftebecher, mit dem Gesicht zur Wand. Kevin benutzt seine für Suppe."]
            },
            {
                t: "Eine davon auf den Platz von Dr. Wichtig stellen",
                m: 5, l: 5, a: -15, b: 5,
                r: "Henkel nach rechts, wie er es mag. Er findet sie noch am selben Tag. Er sieht lange auf dein Gesicht und auf den Satz darunter, und dann ruft er Chantal an: So eine wolle er auch. Mit seinem. Zweihundert Stück, für die Kunden. Chantal ist glücklich. Die Rechnung geht auf die Kostenstelle, auf der schon die ersten zwölf stehen, also auf deine.",
                d: ["Zweihundert Stück", "Chantal hat Tassen mit meinem Gesicht bestellt. Eine habe ich dem Chef auf den Platz gestellt. Jetzt will er zweihundert mit seinem eigenen, für die Kunden. Die Rechnung läuft auf die IT. Auf meiner Tasse steht 'Mehr als ein Ticket'."]
            }
        ]
    },
    // end of story "gruppe"
    // story of 8.2 "mutter" (no best answer, lint-data 12g)
    {
        id: "cof_mutter_2a",
        char: "Dr. Wichtig",
        title: "Was hat sie gesagt?",
        reqStory: "path_mutter_durch",
        due: true,
        text: "Dr. Wichtig steht an der Maschine, als hätte er auf dich gewartet. Er wartet sonst auf niemanden. 'Müller.' Er sieht sich um und senkt die Stimme, diesmal wirklich. 'Das Gespräch vorhin. Bevor Sie durchgestellt haben.' Er rührt in einem Espresso, in den er keinen Zucker getan hat. 'Was hat sie Ihnen erzählt?'",
        opts: [
            {
                t: "'Bubi.'",
                m: 2, l: 5, a: -20, b: 10,
                r: "Du sagst nur das eine Wort. Der Löffel bleibt in der Tasse stehen. Lange passiert nichts. Dann stellt Dr. Wichtig den Espresso ab, rückt die Krawatte zurecht und geht, ohne ein Wort. Bis zum Abend bekommst du von ihm keine einzige Mail. Es ist die schönste Stille, die dieses Haus je hervorgebracht hat. Du traust ihr nicht.",
                d: ["Keine einzige Mail", "Der Chef wollte an der Kaffeemaschine wissen, was seine Mutter mir erzählt hat, bevor ich sie durchgestellt habe. Ich habe 'Bubi' gesagt, sonst nichts. Er ist gegangen. Seitdem kam keine Mail mehr von ihm. Ich habe zweimal nachgesehen, ob der Server läuft."]
            },
            {
                t: "'Nur das mit der Jacke.'",
                m: 5, l: 0, a: -5, b: 0,
                r: "Dr. Wichtig schließt kurz die Augen. 'Die Jacke.' Er nickt, als sei das noch der gute Fall. 'Die ist mir zu klein, Müller, seit der Konfirmation. Sie hängt sie trotzdem jedes Jahr wieder hin.' Er klopft dir auf die Schulter, zweimal, wie einem Komplizen. Im Konferenzraum sagen sie inzwischen 'Bubi', sobald er die Tür hinter sich zumacht. Das hat ihm noch keiner erzählt.",
                d: ["Seit der Konfirmation", "Der Chef wollte wissen, was seine Mutter mir am Telefon erzählt hat. Nur das mit der Jacke, habe ich gesagt. Sie ist ihm seit der Konfirmation zu klein. Er hat mir auf die Schulter geklopft. Im Konferenzraum nennen sie ihn jetzt Bubi, wenn er draußen ist."]
            },
            {
                t: "'Dass sie stolz auf Sie ist.'",
                rep: { "Dr. Wichtig": 5 },
                m: 30, l: 5, a: 10, b: -10,
                r: "Das hat sie nicht gesagt. Aber Dr. Wichtig stellt den Espresso ab und sieht aus dem Fenster, wo es nichts zu sehen gibt. 'Hat sie das.' Er räuspert sich. Dann erzählt er dir von seinem ersten Unternehmen, im Keller, mit acht, eine halbe Stunde lang und ohne Pause. Du kennst jetzt den Briefkopf. Die Kündigung der Schwester hat er aufgehoben. Sie hängt in seinem Büro zwischen den Urkunden, und er will sie dir zeigen.",
                d: ["Der Briefkopf", "Der Chef wollte wissen, was seine Mutter mir erzählt hat. Ich habe gesagt, sie sei stolz auf ihn. Das hatte sie nicht gesagt. Er hat mir eine halbe Stunde von seiner ersten Firma erzählt, im Keller, mit acht. Die Kündigung seiner Schwester hängt gerahmt in seinem Büro."]
            }
        ]
    },
    // end of story "mutter"
    // story of 8.2 "fehler" (no best answer, lint-data 12g)
    {
        id: "cof_fehler_2a",
        char: "Markus",
        title: "Zeile vierzehn",
        reqStory: "path_fehler_weg",
        due: true,
        text: "Markus lehnt an der Maschine und lässt dich erst deinen Kaffee ziehen. Das tut er sonst nie. 'Müller', sagt er dann, sehr freundlich. 'Ich hab heute eine interessante Mail bekommen. Die war nachher weg. Aber ich lese schnell.' Er nippt. 'Zeile vierzehn. Das bist du. Ich sag nur so viel: Ich hätte an deiner Stelle längst mal gefragt.'",
        opts: [
            {
                t: "'Und was steht in Zeile neun?'",
                m: 5, l: 0, a: -10, b: 5,
                r: "Markus hört auf zu nippen. 'Wieso neun.' Du hast die Liste nie geöffnet, aber Vertriebsleiter stehen immer irgendwo um die neun. Er wird eine Spur blasser. 'Das Fixum ist nur die halbe Wahrheit, das weißt du.' 'Natürlich', sagst du. Ihr trinkt schweigend aus. Keiner von euch fängt je wieder davon an. Markus hält dir beim Hinausgehen die Tür auf.",
                d: ["Zeile neun", "Markus hat die Gehaltsliste gelesen, bevor ich sie löschen konnte, und kennt meine Zeile. Ich habe gefragt, was in Zeile neun steht. Ich hatte die Liste nie offen, aber er wurde blass. Wir haben schweigend ausgetrunken. Er hat mir die Tür aufgehalten."]
            },
            {
                t: "'Was steht in Zeile dreizehn?'",
                m: 5, l: 5, a: 10, b: -5,
                r: "Markus grinst. 'Dreizehn ist Egon.' Er lässt das wirken. 'Mit Erschwerniszulage. Für das Dach.' Mehr sagt er nicht, er habe schließlich Anstand. Du trinkst deinen Kaffee aus und rechnest. Egon kommt herein, nimmt sich einen Becher und fragt, warum du ihn so ansiehst. Du sagst, es sei nichts. Für den Rest des Tages arbeitest du, als würde jemand mitzählen.",
                d: ["Für das Dach", "Markus kennt die Gehaltsliste, die ich gelöscht habe, er hatte sie schon gelesen. Ich wollte wissen, was über meiner Zeile steht. Egon, mit Erschwerniszulage für das Dach. Kurz darauf kam Egon in die Küche. Ich habe ihm zum ersten Mal auf die Schuhe gesehen."]
            },
            {
                t: "Ihm für sein Schweigen etwas anbieten",
                rem: "chocolate",
                rep: { "Markus": 5, "Frau Elster": 5 },
                m: 5, l: -5, a: 5, b: -10,
                r: "Du legst eine Tafel Schokolade auf die Arbeitsplatte. Markus betrachtet sie wie ein Angebot unter Listenpreis. 'Müller. Ich bin Vertrieb. Ich weiß, was Information wert ist.' Er nimmt sie trotzdem. 'Das ist die Anzahlung.' Bis zum Abend hat er niemandem etwas gesagt. Das weißt du von Gabi, und Gabi wüsste es. Er grüßt dich jetzt mit einem kleinen Nicken, das neu ist.",
                d: ["Die Anzahlung", "Markus hatte die Gehaltsliste gelesen, bevor ich sie aus seinem Postfach ziehen konnte. Ich habe ihm für sein Schweigen eine Tafel Schokolade hingelegt. Das sei die Anzahlung, hat er gesagt und sie eingesteckt. Laut Gabi hat er bis zum Abend geschwiegen."]
            }
        ]
    },
    // end of story "fehler"
    // story of 8.2 "tipp" (no best answer, lint-data 12g)
    {
        id: "cof_tipp_2c",
        char: "Markus",
        title: "Hundertvierzig",
        reqStory: "path_tipp_weg",
        due: true,
        text: "Vor der Kaffeemaschine steht eine Schlange, aber nicht für Kaffee. Sie warten auf dich. 'Ich hatte zehn drin', sagt der Erste. 'Ich zwanzig', sagt Chantal. Markus hat seine Liste nicht mehr, die hast du, aber er hat ein gutes Gedächtnis für Summen. Du rechnest mit, während sie reden. Im Umschlag sind fünfundachtzig Euro. Die Forderungen stehen inzwischen bei hundertvierzig.",
        opts: [
            {
                t: "Alles in die Kaffeekasse stecken",
                m: 5, l: 5, a: -10, b: 5,
                r: "Du hältst den Umschlag hoch, damit alle ihn sehen, und stopfst die Scheine in das Sparschwein neben der Maschine. Es dauert, das Schwein ist für Münzen gebaut. 'Ab heute Bohnen statt Pulver', sagst du. Der Protest ist kurz, gegen besseren Kaffee hat hier noch keiner gewonnen. Markus rechnet aus, dass er neunzehn Tassen trinken muss, um auf null zu kommen. Er fängt sofort an.",
                d: ["Neunzehn Tassen", "Alle wollten ihren Einsatz aus dem Tipp-Topf zurück, zusammen hundertvierzig Euro. Im Umschlag waren fünfundachtzig. Ich habe alles ins Sparschwein der Kaffeekasse gesteckt, Schein für Schein. Markus muss neunzehn Tassen trinken, um auf null zu kommen. Er war bei der dritten, als ich ging."]
            },
            {
                t: "Nach der Liste auszahlen",
                rep: { "Chantal": -5 },
                m: 20, l: -10, a: 10, b: 0,
                r: "Du holst die Liste heraus und zahlst aus, Name für Name, gegen Unterschrift. Die Liste sagt fünfundachtzig, und bei fünfundachtzig ist Schluss. Chantal bekommt fünf statt zwanzig und will die Liste sehen. Sie sieht sie. Ihre fünf stehen da, mit Herz. Sie sagt, das Herz sei gefälscht. Markus bezeugt das Herz. Es dauert zwanzig Minuten, und Kaffee hast du danach keinen.",
                d: ["Das Herz ist echt", "Vor der Kaffeemaschine wollten alle ihr Geld aus dem Tipp-Topf zurück, mehr, als je darin war. Ich habe nach der Liste ausgezahlt, gegen Unterschrift. Chantal bekam fünf Euro statt zwanzig. Das Herz neben ihrem Namen sei gefälscht. Markus hat das Herz bezeugt."]
            },
            {
                t: "Den Umschlag Frau Elster übergeben",
                rep: { "Frau Elster": 5 },
                m: 10, l: 5, a: -5, b: -5,
                r: "Frau Elster nimmt den Umschlag mit zwei Fingern entgegen. Sie zählt zweimal, quittiert und verbucht den Betrag als 'Fundsache, Herkunft ungeklärt'. Wer sein Geld zurückwill, braucht jetzt einen Antrag, einen Beleg über den Einsatz und eine Unterschrift von Markus. Markus unterschreibt nichts. Das Geld liegt im Tresor der Buchhaltung, und aus dem ist noch nie etwas wieder herausgekommen.",
                d: ["Fundsache", "Alle wollten ihren Einsatz aus dem Tipp-Topf zurück. Ich habe den Umschlag Frau Elster gegeben. Sie hat zweimal gezählt und ihn als Fundsache verbucht. Wer sein Geld will, braucht einen Beleg und Markus' Unterschrift. Markus unterschreibt nichts. Das Geld liegt im Tresor."]
            }
        ]
    },
    // end of story "tipp"
    // story of 8.2 "angebot" (no best answer, lint-data 12g)
    {
        id: "cof_angebot_2b",
        char: "Dr. Wichtig",
        title: "Unser größtes Talent",
        reqStory: "path_angebot_bleib",
        due: true,
        text: "Dr. Wichtig kommt in die Küche, was er nur tut, wenn er etwas will. 'Müller. Ich höre, die Konkurrenz greift nach unserem größten Talent.' Er meint Kevin. Er sagt es ohne Zögern. 'Wir halten ihn. Machen Sie ihm ein Gegenangebot. Großzügig. Ein Zeichen.' Er klopft auf die Arbeitsplatte. 'Aus Ihrem Budget, versteht sich. Das Haus kann da nichts tun.'",
        opts: [
            {
                t: "Kevin den eigenen zweiten Monitor abtreten",
                rep: { "Kevin": 10 },
                m: 10, l: -5, a: 10, b: -5,
                r: "Du schraubst ihn ab und trägst ihn hinüber. Kevin sieht zu, wie du ihn anschließt, und sagt lange nichts. 'Das ist deiner', sagt er dann. 'Jetzt nicht mehr.' Er bleibt. Die Absage an NetzWerk Nord schreibt er auf zwei Bildschirmen. Du liest deine Logdateien seitdem auf einem, mit der Nase am Glas, und Dr. Wichtig lobt im Vorbeigehen deine Bescheidenheit.",
                d: ["Mit der Nase am Glas", "Der Chef wollte, dass ich Kevin ein Gegenangebot mache, aus meinem Budget. Ich habe ihm meinen zweiten Monitor gegeben. Er bleibt. Die Absage an die Konkurrenz hat er auf zwei Bildschirmen geschrieben. Ich lese meine Logs jetzt auf einem. Der Chef hat meine Bescheidenheit gelobt."]
            },
            {
                t: "Ihm einen Titel geben",
                m: 5, l: 5, a: -10, b: 0,
                r: "'Junior Infrastructure Specialist', sagst du. Es kostet nichts und passt auf ein Namensschild. Kevin ist überwältigt. Er ändert seine Signatur, sein Profilbild und die Art, wie er Türen öffnet. NetzWerk Nord sagt er ab, er habe sich 'intern weiterentwickelt'. Unter das nächste Ticket, das hereinkommt, schreibt er: 'Fällt nicht in meinen Bereich.'",
                d: ["Fällt nicht in meinen Bereich", "Damit Kevin nicht zur Konkurrenz geht, habe ich ihm einen Titel gegeben: Junior Infrastructure Specialist. Er hat abgesagt und seine Signatur geändert. Unter das nächste Ticket hat er geschrieben, es falle nicht in seinen Bereich. Es war der Drucker."]
            },
            {
                t: "'Chef, Kevin hat den Drucker gelöscht.'",
                m: 5, l: 0, a: -15, b: 5,
                r: "Dr. Wichtig hört sich die ganze Liste an. Der Drucker. Das Etikett auf dem Notausschalter. Das Backup, das seitdem 'Kevin_final_2' heißt. Er nickt bei jedem Punkt. 'Eigeninitiative', sagt er am Ende. 'Genau das meine ich.' Er macht Kevin selbst ein Angebot, an dir vorbei: einen Platz im Nachwuchsprogramm für Führungskräfte. Die erste Sitzung leitet er persönlich. Thema: 'Wie man die IT führt'.",
                d: ["Eigeninitiative", "Der Chef hält Kevin für unser größtes Talent und wollte ein Gegenangebot aus meinem Budget. Ich habe aufgezählt, was Kevin schon alles gelöscht hat. 'Eigeninitiative', hat der Chef gesagt. Kevin sitzt jetzt im Nachwuchsprogramm für Führungskräfte. Das Thema der ersten Sitzung bin ich."]
            }
        ]
    },
    // end of story "angebot"
];
